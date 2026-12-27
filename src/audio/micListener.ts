import { PitchDetection, SensitivityPreset } from '../types/music';
import {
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
  onChordCheck?: (matched: boolean, matchedNotes: number[]) => void;
}

const SENSITIVITY_RMS: Record<SensitivityPreset, number> = {
  suave: 0.007,
  normal: 0.014,
  ruidoso: 0.028
};

/**
 * Real-time Microphone + Web MIDI Listener optimized for iPad Safari.
 * - Requests raw un-processed audio (echoCancellation/noiseSuppression/autoGainControl = false)
 *   so piano harmonics and sustain aren't destroyed by iOS voice filters.
 * - Uses 4096-sample AnalyserNode (~85ms at 48kHz) for accurate C2-C7 piano detection.
 * - Supports polyphonic chord verification via Goertzel narrow-band probes.
 * - Also listens to Web MIDI (USB/Bluetooth keyboards) automatically if supported!
 */
export class PianoMicListener {
  private ctx: AudioContext | null = null;
  private stream: MediaStream | null = null;
  private analyser: AnalyserNode | null = null;
  private buffer: Float32Array<ArrayBuffer> | null = null;
  private rafId: number | null = null;
  private status: MicStatus = 'idle';
  private callbacks: MicListenerCallbacks = {};
  private tracker = new PianoNoteTracker();
  private sensitivity: SensitivityPreset = 'normal';
  private noiseFloor = 0.005;
  private expectedChord: number[] | null = null;
  private lastChordTriggerTime = 0;
  private midiAccess: MIDIAccess | null = null;
  private isPaused = false;

  public setCallbacks(callbacks: MicListenerCallbacks) {
    this.callbacks = callbacks;
  }

  public setSensitivity(preset: SensitivityPreset, noiseFloor?: number) {
    this.sensitivity = preset;
    if (typeof noiseFloor === 'number' && Number.isFinite(noiseFloor)) {
      this.noiseFloor = noiseFloor;
    }
  }

  public setExpectedChord(midis: number[] | null) {
    this.expectedChord = midis && midis.length > 1 ? midis : null;
  }

  public setPaused(paused: boolean) {
    this.isPaused = paused;
    if (paused) {
      this.tracker.reset();
    }
  }

  public resetTracker() {
    this.tracker.reset();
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
    return Math.max(presetBase, this.noiseFloor * 2.4);
  }

  public async start(): Promise<boolean> {
    if (this.status === 'listening') return true;
    this.setStatus('starting');

    if (typeof navigator === 'undefined' || !navigator.mediaDevices?.getUserMedia) {
      const isSecure = typeof window !== 'undefined' && window.isSecureContext;
      const msg = !isSecure
        ? 'Safari en el iPad requiere abrir la dirección segura HTTPS (https://...) para usar el micrófono.'
        : 'Este navegador no soporta acceso al micrófono.';
      this.setStatus('unsupported', msg);
      return false;
    }

    try {
      // Request raw musical audio without voice-call DSP filters (crucial on iPad!)
      const constraints: MediaStreamConstraints = {
        audio: {
          echoCancellation: false,
          noiseSuppression: false,
          autoGainControl: false,
          channelCount: 1
        },
        video: false
      };

      this.stream = await navigator.mediaDevices.getUserMedia(constraints);
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      this.ctx = new AudioCtx();
      if (this.ctx.state === 'suspended') {
        await this.ctx.resume();
      }

      const source = this.ctx.createMediaStreamSource(this.stream);
      this.analyser = this.ctx.createAnalyser();
      this.analyser.fftSize = 4096;
      this.analyser.smoothingTimeConstant = 0;
      source.connect(this.analyser);

      this.buffer = new Float32Array(this.analyser.fftSize);
      this.tracker.reset();
      this.setStatus('listening');
      this.startLoop();
      this.tryAttachWebMidi();
      return true;
    } catch (err: unknown) {
      const name = err instanceof Error ? err.name : '';
      if (name === 'NotAllowedError' || name === 'PermissionDeniedError') {
        this.setStatus(
          'denied',
          'Permiso de micrófono denegado. En el iPad, tocá "aA" en la barra de Safari → Configuración del sitio → Micrófono → Permitir.'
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
    this.tracker.reset();
    this.setStatus('idle');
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
          this.analyser.getFloatTimeDomainData(this.buffer);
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
      // 85th percentile ignores a single accidental click while capturing room noise
      const p85 = samples[Math.floor(samples.length * 0.85)];
      this.noiseFloor = Math.max(0.002, Math.min(0.04, p85));
    }
    return this.noiseFloor;
  }

  private startLoop() {
    const tick = () => {
      if (this.status !== 'listening' || !this.analyser || !this.buffer || !this.ctx) {
        return;
      }

      if (this.ctx.state === 'suspended') {
        this.ctx.resume().catch(() => {});
      }

      this.analyser.getFloatTimeDomainData(this.buffer);
      const rms = computeRms(this.buffer);
      const now = performance.now();

      if (this.isPaused || pianoSynth.isRecentlyPlayingSound()) {
        this.callbacks.onPitchFrame?.(null, rms);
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
        if (chordResult.matched && now - this.lastChordTriggerTime > 450) {
          this.lastChordTriggerTime = now;
          for (const m of this.expectedChord) {
            this.callbacks.onNoteTriggered?.(m, 'mic', chordResult.score);
          }
        }
      }

      // 2. Standard YIN monophonic pitch detection for melodies & live tuner
      const yin = detectPitchYin(this.buffer, this.ctx.sampleRate, {
        minRms,
        threshold: 0.16
      });

      const tracked = this.tracker.update(yin, rms, now, {
        minRms,
        requiredStableFrames: 2,
        repeatRefractoryMs: 175
      });

      if (yin && tracked.activeMidi !== null) {
        this.callbacks.onPitchFrame?.(
          {
            midi: yin.midi,
            frequency: yin.frequency,
            cents: yin.cents,
            confidence: yin.confidence,
            rms,
            isOnset: tracked.isOnset,
            timestamp: now
          },
          rms
        );
      } else {
        this.callbacks.onPitchFrame?.(null, rms);
      }

      if (tracked.triggeredMidi !== null && yin) {
        this.callbacks.onNoteTriggered?.(tracked.triggeredMidi, 'mic', yin.confidence);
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
              this.callbacks.onNoteTriggered?.(note, 'midi', 1);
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
