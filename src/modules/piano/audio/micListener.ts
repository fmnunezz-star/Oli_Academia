import { PitchDetection, SensitivityPreset } from '../types/music';
import {
  computeAttackRatio,
  computeRms,
  detectChordPresent,
  detectPitchYin,
  PianoNoteTracker
} from './yinPitch';
import { pianoSynth } from './pianoSynth';

export type MicStatus = 'idle' | 'starting' | 'listening' | 'denied' | 'unsupported' | 'error';

export interface MicListenerCallbacks {
  onStatusChange?: (status: MicStatus, errorMessage?: string) => void;
  onPitchFrame?: (detection: PitchDetection | null, rms: number) => void;
  onNoteTriggered?: (midi: number, source: 'mic' | 'midi', confidence: number) => void;
  onNotesTriggered?: (midis: number[], source: 'mic' | 'midi', confidence: number) => void;
  onChordCheck?: (matched: boolean, matchedNotes: number[]) => void;
}

// Tuned for raw un-boosted tablet/iPad microphones listening to acoustic & digital pianos
const SENSITIVITY_RMS: Record<SensitivityPreset, number> = {
  suave: 0.0035,
  normal: 0.0075,
  ruidoso: 0.018
};

/**
 * Real-time Microphone + Web MIDI Listener optimized for iPad Safari & Android tablets.
 * - Creates & resumes AudioContext synchronously inside the user tap gesture before getUserMedia.
 * - Requests raw un-processed audio (echoCancellation/noiseSuppression/autoGainControl = false)
 *   with automatic fallback to `{ audio: true }` on stricter devices.
 * - Routes mic -> 55Hz high-pass rumble filter -> 4096-sample AnalyserNode -> zero-gain sink
 *   so WebKit/Chromium always keeps pulling live audio frames.
 * - Supports monophonic YIN pitch + short-window onset tracking for repeated notes
 *   AND polyphonic chord verification via Goertzel narrow-band probes.
 * - Also listens to Web MIDI (USB/Bluetooth keyboards) automatically if supported!
 */
export class PianoMicListener {
  private ctx: AudioContext | null = null;
  private stream: MediaStream | null = null;
  private analyser: AnalyserNode | null = null;
  private buffer: Float32Array<ArrayBuffer> | null = null;
  private byteBuffer: Uint8Array<ArrayBuffer> | null = null;
  private rafId: number | null = null;
  private status: MicStatus = 'idle';
  private callbacks: MicListenerCallbacks = {};
  private tracker = new PianoNoteTracker();
  private sensitivity: SensitivityPreset = 'normal';
  private noiseFloor = 0.003;
  private expectedNotes: number[] | null = null;
  private expectedChord: number[] | null = null;
  private lastChordTriggerTime = 0;
  private expectedAssistFrames = 0;
  private lastExpectedAssistTime = 0;
  private midiAccess: MIDIAccess | null = null;
  private isPaused = false;
  private lastEmittedMidi: number | null = null;
  private lastFrameEmitTime = 0;
  private gestureResumeHandler: (() => void) | null = null;

  public setCallbacks(callbacks: MicListenerCallbacks) {
    this.callbacks = callbacks;
  }

  public setSensitivity(preset: SensitivityPreset, noiseFloor?: number) {
    this.sensitivity = preset;
    if (typeof noiseFloor === 'number' && Number.isFinite(noiseFloor)) {
      this.noiseFloor = noiseFloor;
    }
  }

  public setExpectedNotes(midis: number[] | null) {
    this.expectedNotes = midis && midis.length > 0 ? midis : null;
    this.expectedChord = midis && midis.length > 1 ? midis : null;
    this.expectedAssistFrames = 0;
  }

  public setExpectedChord(midis: number[] | null) {
    this.setExpectedNotes(midis);
  }

  public setPaused(paused: boolean) {
    this.isPaused = paused;
    if (paused) {
      this.tracker.reset();
      this.expectedAssistFrames = 0;
    }
  }

  public resetTracker() {
    this.tracker.reset();
    this.expectedAssistFrames = 0;
  }

  public getStatus(): MicStatus {
    return this.status;
  }

  private setStatus(status: MicStatus, errorMessage?: string) {
    this.status = status;
    this.callbacks.onStatusChange?.(status, errorMessage);
  }

  private getEffectiveMinRms(): number {
    const presetBase = SENSITIVITY_RMS[this.sensitivity];
    const floorFactor =
      this.sensitivity === 'suave' ? 1.35 : this.sensitivity === 'normal' ? 1.75 : 2.2;
    return Math.max(presetBase, this.noiseFloor * floorFactor);
  }

  private emitTriggeredNotes(midis: number[], source: 'mic' | 'midi', confidence: number) {
    if (midis.length === 0) return;
    this.callbacks.onNotesTriggered?.(midis, source, confidence);
    for (const m of midis) {
      this.callbacks.onNoteTriggered?.(m, source, confidence);
    }
  }

  private readTimeDomainData() {
    if (!this.analyser || !this.buffer) return;
    if (typeof this.analyser.getFloatTimeDomainData === 'function') {
      this.analyser.getFloatTimeDomainData(this.buffer);
      return;
    }
    if (!this.byteBuffer || this.byteBuffer.length !== this.buffer.length) {
      this.byteBuffer = new Uint8Array(this.buffer.length);
    }
    this.analyser.getByteTimeDomainData(this.byteBuffer);
    for (let i = 0; i < this.byteBuffer.length; i++) {
      this.buffer[i] = (this.byteBuffer[i] - 128) / 128;
    }
  }

  private attachGestureResume() {
    if (typeof window === 'undefined' || this.gestureResumeHandler) return;
    this.gestureResumeHandler = () => {
      if (this.ctx && this.ctx.state === 'suspended') {
        this.ctx.resume().catch(() => {});
      }
    };
    window.addEventListener('pointerdown', this.gestureResumeHandler, { passive: true });
    window.addEventListener('touchstart', this.gestureResumeHandler, { passive: true });
  }

  private detachGestureResume() {
    if (typeof window === 'undefined' || !this.gestureResumeHandler) return;
    window.removeEventListener('pointerdown', this.gestureResumeHandler);
    window.removeEventListener('touchstart', this.gestureResumeHandler);
    this.gestureResumeHandler = null;
  }

  public async start(): Promise<boolean> {
    if (this.status === 'listening') {
      if (this.ctx && this.ctx.state === 'suspended') {
        this.ctx.resume().catch(() => {});
      }
      return true;
    }
    this.setStatus('starting');

    if (typeof navigator === 'undefined' || !navigator.mediaDevices?.getUserMedia) {
      const isSecure = typeof window !== 'undefined' && window.isSecureContext;
      const msg = !isSecure
        ? 'La tablet requiere abrir la app con dirección segura HTTPS (https://...) para usar el micrófono.'
        : 'Este navegador no soporta acceso al micrófono.';
      this.setStatus('unsupported', msg);
      return false;
    }

    // Create & unlock AudioContext SYNCHRONOUSLY inside the user tap gesture (critical on iPad Safari!)
    let ctx: AudioContext | null = null;
    try {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      ctx = new AudioCtx();
      if (ctx.state === 'suspended') {
        ctx.resume().catch(() => {});
      }
    } catch {
      ctx = null;
    }

    try {
      // Request raw musical audio without voice-call DSP filters (crucial on iPad & Android tablets!)
      const rawConstraints: MediaStreamConstraints = {
        audio: {
          echoCancellation: false,
          noiseSuppression: false,
          autoGainControl: false
        },
        video: false
      };

      try {
        this.stream = await navigator.mediaDevices.getUserMedia(rawConstraints);
      } catch (constraintErr: unknown) {
        const cname = constraintErr instanceof Error ? constraintErr.name : '';
        if (cname === 'NotAllowedError' || cname === 'PermissionDeniedError') {
          throw constraintErr;
        }
        // Fallback for tablets/browsers that reject advanced audio constraints
        this.stream = await navigator.mediaDevices.getUserMedia({ audio: true, video: false });
      }

      if (!ctx) {
        const AudioCtx =
          window.AudioContext ||
          (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
        ctx = new AudioCtx();
      }
      this.ctx = ctx;

      if (this.ctx.state === 'suspended') {
        await this.ctx.resume().catch(() => {});
      }

      const source = this.ctx.createMediaStreamSource(this.stream);

      // Gentle 55 Hz high-pass filter removes table rumble/AC hum while preserving piano bass (A1=55Hz+)
      const highPass = this.ctx.createBiquadFilter();
      highPass.type = 'highpass';
      highPass.frequency.value = 55;
      highPass.Q.value = 0.707;

      this.analyser = this.ctx.createAnalyser();
      this.analyser.fftSize = 4096;
      this.analyser.smoothingTimeConstant = 0;

      // Silent zero-gain sink keeps the Web Audio graph actively pulling frames on iOS Safari & Chrome
      const silentSink = this.ctx.createGain();
      silentSink.gain.value = 0;

      source.connect(highPass);
      highPass.connect(this.analyser);
      this.analyser.connect(silentSink);
      silentSink.connect(this.ctx.destination);

      this.buffer = new Float32Array(this.analyser.fftSize);
      this.byteBuffer = null;
      this.tracker.reset();
      this.lastEmittedMidi = null;
      this.lastFrameEmitTime = 0;
      this.attachGestureResume();
      this.setStatus('listening');
      this.startLoop();
      this.tryAttachWebMidi();
      return true;
    } catch (err: unknown) {
      if (ctx) {
        ctx.close().catch(() => {});
      }
      this.ctx = null;
      if (this.stream) {
        this.stream.getTracks().forEach((t) => t.stop());
        this.stream = null;
      }
      const name = err instanceof Error ? err.name : '';
      if (name === 'NotAllowedError' || name === 'PermissionDeniedError') {
        this.setStatus(
          'denied',
          'Permiso de micrófono denegado. En la tablet, tocá el ícono de configuración en la barra del navegador → Micrófono → Permitir.'
        );
      } else {
        this.setStatus(
          'error',
          err instanceof Error ? err.message : 'No se pudo iniciar el micrófono.'
        );
      }
      return false;
    }
  }

  public stop() {
    this.detachGestureResume();
    if (this.rafId !== null) {
      cancelAnimationFrame(this.rafId);
      this.rafId = null;
    }
    if (this.stream) {
      this.stream.getTracks().forEach((t) => t.stop());
      this.stream = null;
    }
    if (this.ctx) {
      this.ctx.close().catch(() => {});
      this.ctx = null;
    }
    this.analyser = null;
    this.buffer = null;
    this.byteBuffer = null;
    this.lastEmittedMidi = null;
    this.tracker.reset();
    this.setStatus('idle');
    this.callbacks.onPitchFrame?.(null, 0);
  }

  /**
   * Measure ambient room noise over ~1.5 seconds to auto-calibrate the RMS gate.
   */
  public async calibrateNoiseFloor(durationMs = 1400): Promise<number> {
    if (!this.analyser || !this.buffer) {
      const ok = await this.start();
      if (!ok || !this.analyser || !this.buffer) return this.noiseFloor;
    }
    const samples: number[] = [];
    const endAt = performance.now() + durationMs;

    await new Promise<void>((resolve) => {
      const sampleLoop = () => {
        if (this.analyser && this.buffer) {
          this.readTimeDomainData();
          samples.push(computeRms(this.buffer));
        }
        if (performance.now() < endAt) {
          requestAnimationFrame(sampleLoop);
        } else {
          resolve();
        }
      };
      requestAnimationFrame(sampleLoop);
    });

    if (samples.length > 0) {
      samples.sort((a, b) => a - b);
      // 80th percentile ignores a single accidental click while capturing steady room noise
      const p80 = samples[Math.floor(samples.length * 0.8)];
      this.noiseFloor = Math.max(0.0015, Math.min(0.025, p80));
    }
    return this.noiseFloor;
  }

  private emitPitchFrame(detection: PitchDetection | null, rms: number, now: number) {
    const nextMidi = detection?.midi ?? null;
    const midiChanged = nextMidi !== this.lastEmittedMidi;
    if (midiChanged || now - this.lastFrameEmitTime >= 65) {
      this.lastEmittedMidi = nextMidi;
      this.lastFrameEmitTime = now;
      this.callbacks.onPitchFrame?.(detection, rms);
    }
  }

  private startLoop() {
    const tick = () => {
      if (this.status !== 'listening' || !this.analyser || !this.buffer || !this.ctx) {
        return;
      }

      if (this.ctx.state === 'suspended') {
        this.ctx.resume().catch(() => {});
      }

      this.readTimeDomainData();
      const rms = computeRms(this.buffer);
      const now = performance.now();

      if (this.isPaused || pianoSynth.isRecentlyPlayingSound()) {
        this.emitPitchFrame(null, rms, now);
        this.rafId = requestAnimationFrame(tick);
        return;
      }

      const minRms = this.getEffectiveMinRms();

      // 1. If expecting a multi-note chord, run narrow-band Goertzel polyphonic probe
      if (this.expectedChord && this.expectedChord.length > 1 && rms >= minRms) {
        const chordResult = detectChordPresent(
          this.buffer,
          this.ctx.sampleRate,
          this.expectedChord,
          minRms
        );
        this.callbacks.onChordCheck?.(chordResult.matched, chordResult.matchedNotes);
        if (chordResult.matched && now - this.lastChordTriggerTime > 420) {
          this.lastChordTriggerTime = now;
          this.emitTriggeredNotes([...this.expectedChord], 'mic', chordResult.score);
        }
      }

      // 2. YIN monophonic pitch detection + short-window onset tracking for melodies & live mirror
      const yin = detectPitchYin(this.buffer, this.ctx.sampleRate, {
        minRms,
        threshold: 0.2
      });

      const attackRatio = computeAttackRatio(this.buffer);
      const tracked = this.tracker.update(yin, rms, now, {
        minRms,
        requiredStableFrames: 2,
        repeatRefractoryMs: 160,
        minConfidence: 0.62,
        attackRatio
      });

      if (yin && tracked.activeMidi !== null) {
        this.expectedAssistFrames = 0;
        this.emitPitchFrame(
          {
            midi: yin.midi,
            frequency: yin.frequency,
            cents: yin.cents,
            confidence: yin.confidence,
            rms,
            isOnset: tracked.isOnset,
            timestamp: now
          },
          rms,
          now
        );
      } else {
        this.emitPitchFrame(null, rms, now);
      }

      if (tracked.triggeredMidi !== null && yin) {
        this.expectedAssistFrames = 0;
        this.emitTriggeredNotes([tracked.triggeredMidi], 'mic', yin.confidence);
      } else if (
        !yin &&
        this.expectedNotes &&
        this.expectedNotes.length === 1 &&
        rms >= minRms * 1.35 &&
        now - this.lastExpectedAssistTime > 260
      ) {
        // Overlap assist: when a previous piano note is still sustaining while the child strikes
        // the next key (e.g. Mi5 -> Re#5 in Para Elisa), YIN can briefly return null; verify the
        // expected note's narrow-band harmonics over 2 consecutive frames so legato never stalls.
        const probe = detectChordPresent(
          this.buffer,
          this.ctx.sampleRate,
          this.expectedNotes,
          minRms
        );
        if (probe.matched && probe.score >= 0.58) {
          this.expectedAssistFrames += 1;
          if (this.expectedAssistFrames >= 2) {
            this.expectedAssistFrames = 0;
            this.lastExpectedAssistTime = now;
            this.emitTriggeredNotes([...this.expectedNotes], 'mic', probe.score);
          }
        } else {
          this.expectedAssistFrames = 0;
        }
      } else {
        this.expectedAssistFrames = 0;
      }

      this.rafId = requestAnimationFrame(tick);
    };

    this.rafId = requestAnimationFrame(tick);
  }

  /**
   * Bonus: Automatically connect USB/Bluetooth MIDI keyboards if supported by the browser.
   */
  private async tryAttachWebMidi() {
    if (this.midiAccess || typeof navigator === 'undefined' || !('requestMIDIAccess' in navigator)) {
      return;
    }
    try {
      const access = await navigator.requestMIDIAccess();
      this.midiAccess = access;
      const bindInputs = () => {
        access.inputs.forEach((input) => {
          input.onmidimessage = (e: MIDIMessageEvent) => {
            if (!e.data || e.data.length < 3) return;
            const status = e.data[0] & 0xf0;
            const note = e.data[1];
            const velocity = e.data[2];
            if (status === 0x90 && velocity > 0) {
              this.emitTriggeredNotes([note], 'midi', 1);
            }
          };
        });
      };
      bindInputs();
      access.onstatechange = bindInputs;
    } catch {
      // Web MIDI is optional (iPad Safari doesn't require it since we use Microphone!)
    }
  }
}

export const micListener = new PianoMicListener();
