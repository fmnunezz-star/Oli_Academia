import { PitchDetection, SensitivityPreset } from '../types/music';
import { computeRms } from './yinPitch';
import { PolyphonicPianoTracker, PolyphonicPitchEngine } from './pianoPitchEngine';
import { pianoSynth } from './pianoSynth';

export type MicStatus = 'idle' | 'starting' | 'listening' | 'denied' | 'unsupported' | 'error';

export interface MicDiagnostics {
  sampleRate: number;
  baseLatencyMs: number | null;
  contextState: AudioContextState | 'none';
  echoCancellation: boolean | null;
  noiseSuppression: boolean | null;
  autoGainControl: boolean | null;
}

export interface MicListenerCallbacks {
  onStatusChange?: (status: MicStatus, errorMessage?: string) => void;
  onPitchFrame?: (detection: PitchDetection | null, rms: number) => void;
  onNoteTriggered?: (midi: number, source: 'mic' | 'midi', confidence: number) => void;
  onNotesTriggered?: (midis: number[], source: 'mic' | 'midi', confidence: number) => void;
  onChordCheck?: (matched: boolean, matchedNotes: number[]) => void;
}

// Tuned for un-boosted iPad/tablet microphones (autoGainControl: false) listening to student keyboards
const SENSITIVITY_RMS: Record<SensitivityPreset, number> = {
  suave: 0.001,
  normal: 0.0022,
  ruidoso: 0.008
};

function createLowLatencyAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  const AudioCtx =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
  if (!AudioCtx) return null;
  try {
    return new AudioCtx({ latencyHint: 'interactive' });
  } catch {
    try {
      return new AudioCtx();
    } catch {
      return null;
    }
  }
}

/**
 * Ultra-Low-Latency Polyphonic Microphone + Web MIDI Listener optimized for iPad Safari & Android tablets.
 * - Uses PolyphonicPitchEngine (smooth right-weighted 3072-sample window -> 8192-pt Radix-2 FFT,
 *   ~17ms onset latency, <1ms/frame) and instant Frame-1 visual/onset PolyphonicPianoTracker.
 * - Requests `AudioContext({ latencyHint: 'interactive' })` and never triggers React re-renders on
 *   RMS meter ticks (`subscribeRms` updates meter bars directly in DOM with zero React churn!).
 * - Emits `onPitchFrame` ONLY when the active detected note set actually changes (0 React renders/sec
 *   during silence or steady holds instead of 17 full-app renders/sec).
 * - Also listens to Web MIDI (USB/Bluetooth keyboards) automatically if supported!
 */
export class PianoMicListener {
  private ctx: AudioContext | null = null;
  private primedCtx: AudioContext | null = null;
  private stream: MediaStream | null = null;
  private analyser: AnalyserNode | null = null;
  private buffer: Float32Array<ArrayBuffer> | null = null;
  private byteBuffer: Uint8Array<ArrayBuffer> | null = null;
  private rafId: number | null = null;
  private status: MicStatus = 'idle';
  private callbacks: MicListenerCallbacks = {};
  private rmsSubscribers = new Set<(rms: number) => void>();
  private detailSubscribers = new Set<(detection: PitchDetection | null, rms: number) => void>();
  private engine = new PolyphonicPitchEngine();
  private tracker = new PolyphonicPianoTracker();
  private sensitivity: SensitivityPreset = 'normal';
  private noiseFloor = 0.0015;
  private transposeSemitones = 0;
  private voiceFilter = true;
  private expectedNotes: number[] | null = null;
  private midiAccess: MIDIAccess | null = null;
  private isPaused = false;
  private lastEmittedKey = '';
  private lastRmsEmitTime = 0;
  private gestureResumeHandler: (() => void) | null = null;
  private visibilityHandler: (() => void) | null = null;
  private trackSettings: MediaTrackSettings | null = null;

  public setCallbacks(callbacks: MicListenerCallbacks) {
    this.callbacks = callbacks;
  }

  /**
   * Subscribe to lightweight RMS level ticks (~20fps) for direct DOM meter bars (zero React re-renders!).
   */
  public subscribeRms(listener: (rms: number) => void): () => void {
    this.rmsSubscribers.add(listener);
    return () => {
      this.rmsSubscribers.delete(listener);
    };
  }

  /**
   * Subscribe to high-detail tuner frames (Hz + cents + RMS) used ONLY when MicCalibrationModal is open.
   */
  public subscribeDetail(listener: (detection: PitchDetection | null, rms: number) => void): () => void {
    this.detailSubscribers.add(listener);
    return () => {
      this.detailSubscribers.delete(listener);
    };
  }

  public getDiagnostics(): MicDiagnostics {
    const s = this.trackSettings;
    return {
      sampleRate: this.ctx?.sampleRate ?? 0,
      baseLatencyMs:
        this.ctx && typeof this.ctx.baseLatency === 'number'
          ? Math.round(this.ctx.baseLatency * 1000)
          : null,
      contextState: this.ctx?.state ?? 'none',
      echoCancellation: typeof s?.echoCancellation === 'boolean' ? s.echoCancellation : null,
      noiseSuppression: typeof s?.noiseSuppression === 'boolean' ? s.noiseSuppression : null,
      autoGainControl: typeof s?.autoGainControl === 'boolean' ? s.autoGainControl : null
    };
  }

  public setSensitivity(preset: SensitivityPreset, noiseFloor?: number) {
    this.sensitivity = preset;
    if (typeof noiseFloor === 'number' && Number.isFinite(noiseFloor)) {
      this.noiseFloor = noiseFloor;
    }
  }

  public setTransposeSemitones(semitones: number) {
    if (Number.isFinite(semitones)) {
      this.transposeSemitones = Math.max(-24, Math.min(24, Math.round(semitones)));
    }
  }

  public setVoiceFilter(enabled: boolean) {
    this.voiceFilter = enabled;
  }

  public setExpectedNotes(midis: number[] | null) {
    this.expectedNotes = midis && midis.length > 0 ? midis : null;
  }

  public setExpectedChord(midis: number[] | null) {
    this.setExpectedNotes(midis);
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

  public isAudioContextSuspended(): boolean {
    return this.ctx !== null && this.ctx.state === 'suspended';
  }

  /**
   * Call synchronously inside any top-level user click/tap (such as tapping "Oli Piano"
   * in the Academy Hub) so iPadOS Safari unlocks the AudioContext before lazy chunks mount.
   */
  public primeFromGesture() {
    if (typeof window === 'undefined') return;
    if (this.ctx) {
      if (this.ctx.state === 'suspended') {
        this.ctx.resume().catch(() => {});
      }
      return;
    }
    if (!this.primedCtx || this.primedCtx.state === 'closed') {
      this.primedCtx = createLowLatencyAudioContext();
    }
    if (this.primedCtx && this.primedCtx.state === 'suspended') {
      this.primedCtx.resume().catch(() => {});
    }
  }

  private setStatus(status: MicStatus, errorMessage?: string) {
    this.status = status;
    this.callbacks.onStatusChange?.(status, errorMessage);
  }

  private getEffectiveMinRms(): number {
    const presetBase = SENSITIVITY_RMS[this.sensitivity];
    const presetCap =
      this.sensitivity === 'suave' ? 0.0035 : this.sensitivity === 'normal' ? 0.0055 : 0.022;
    const floorFactor =
      this.sensitivity === 'suave' ? 1.15 : this.sensitivity === 'normal' ? 1.35 : 1.9;
    return Math.min(presetCap, Math.max(presetBase, this.noiseFloor * floorFactor));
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

  private attachLifecycleResume() {
    if (typeof window === 'undefined') return;
    if (!this.gestureResumeHandler) {
      this.gestureResumeHandler = () => {
        if (this.ctx && this.ctx.state === 'suspended') {
          this.ctx.resume().catch(() => {});
        }
        if (this.primedCtx && this.primedCtx.state === 'suspended') {
          this.primedCtx.resume().catch(() => {});
        }
      };
      window.addEventListener('pointerdown', this.gestureResumeHandler, { passive: true });
      window.addEventListener('touchstart', this.gestureResumeHandler, { passive: true });
      window.addEventListener('click', this.gestureResumeHandler, { passive: true });
    }
    if (!this.visibilityHandler && typeof document !== 'undefined') {
      this.visibilityHandler = () => {
        if (document.visibilityState === 'visible' && this.ctx && this.ctx.state === 'suspended') {
          this.ctx.resume().catch(() => {});
        }
      };
      document.addEventListener('visibilitychange', this.visibilityHandler);
    }
  }

  private detachLifecycleResume() {
    if (typeof window !== 'undefined' && this.gestureResumeHandler) {
      window.removeEventListener('pointerdown', this.gestureResumeHandler);
      window.removeEventListener('touchstart', this.gestureResumeHandler);
      window.removeEventListener('click', this.gestureResumeHandler);
      this.gestureResumeHandler = null;
    }
    if (typeof document !== 'undefined' && this.visibilityHandler) {
      document.removeEventListener('visibilitychange', this.visibilityHandler);
      this.visibilityHandler = null;
    }
  }

  public async start(): Promise<boolean> {
    if (this.status === 'listening') {
      if (this.ctx && this.ctx.state === 'suspended') {
        this.ctx.resume().catch(() => {});
      }
      return true;
    }
    if (this.status === 'starting') {
      this.primeFromGesture();
      return false;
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

    // Reuse primed AudioContext or create/unlock SYNCHRONOUSLY inside the tap gesture
    this.attachLifecycleResume();
    let ctx: AudioContext | null = null;
    if (this.primedCtx && this.primedCtx.state !== 'closed') {
      ctx = this.primedCtx;
      this.primedCtx = null;
    } else {
      ctx = createLowLatencyAudioContext();
    }
    if (ctx && ctx.state === 'suspended') {
      ctx.resume().catch(() => {});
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

      if (!ctx || ctx.state === 'closed') {
        ctx = createLowLatencyAudioContext();
      }
      if (!ctx) {
        throw new Error('No se pudo inicializar el motor de audio del navegador.');
      }
      this.ctx = ctx;

      if (this.ctx.state === 'suspended') {
        // Non-blocking: on iPad Safari, awaiting resume() without a gesture can hang forever;
        // attachLifecycleResume + primeFromGesture + startLoop will unlock it cleanly on tap.
        void this.ctx.resume().catch(() => {});
      }

      const source = this.ctx.createMediaStreamSource(this.stream);

      // Gentle 50 Hz high-pass filter removes table rumble/AC hum while preserving piano bass (C2=65Hz+)
      const highPass = this.ctx.createBiquadFilter();
      highPass.type = 'highpass';
      highPass.frequency.value = 50;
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

      // Capture real audio track settings for iPad diagnostics & handle OS interruptions cleanly
      const audioTrack = this.stream.getAudioTracks()[0];
      if (audioTrack) {
        try {
          this.trackSettings =
            typeof audioTrack.getSettings === 'function' ? audioTrack.getSettings() : null;
        } catch {
          this.trackSettings = null;
        }
        audioTrack.onended = () => {
          if (this.status === 'listening') {
            this.stop();
          }
        };
      }

      this.buffer = new Float32Array(this.analyser.fftSize);
      this.byteBuffer = null;
      this.tracker.reset();
      this.lastEmittedKey = '';
      this.lastRmsEmitTime = 0;
      this.setStatus('listening');
      this.startLoop();
      this.tryAttachWebMidi();
      return true;
    } catch (err: unknown) {
      if (ctx) {
        ctx.close().catch(() => {});
      }
      this.ctx = null;
      this.trackSettings = null;
      if (this.stream) {
        this.stream.getTracks().forEach((t) => t.stop());
        this.stream = null;
      }
      this.detachLifecycleResume();
      const name = err instanceof Error ? err.name : '';
      if (name === 'NotAllowedError' || name === 'PermissionDeniedError') {
        this.setStatus(
          'denied',
          'Permiso de micrófono denegado. En el iPad, tocá "aA" o el ícono de configuración en la barra de Safari → Micrófono → Permitir.'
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
    this.detachLifecycleResume();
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
    this.trackSettings = null;
    this.analyser = null;
    this.buffer = null;
    this.byteBuffer = null;
    this.lastEmittedKey = '';
    this.tracker.reset();
    this.setStatus('idle');
    this.callbacks.onPitchFrame?.(null, 0);
    for (const sub of this.rmsSubscribers) sub(0);
    for (const sub of this.detailSubscribers) sub(null, 0);
  }

  /**
   * Measure ambient room noise over ~1.4 seconds to auto-calibrate the RMS gate.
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
      const p80 = samples[Math.floor(samples.length * 0.8)];
      this.noiseFloor = Math.max(0.0008, Math.min(0.02, p80));
    }
    return this.noiseFloor;
  }

  private emitPitchFrame(detection: PitchDetection | null, rms: number, now: number) {
    // 1. Direct DOM RMS subscribers & modal detail subscribers (~20fps, zero root React re-renders!)
    if (now - this.lastRmsEmitTime >= 48) {
      this.lastRmsEmitTime = now;
      if (this.rmsSubscribers.size > 0) {
        for (const sub of this.rmsSubscribers) sub(rms);
      }
      if (this.detailSubscribers.size > 0) {
        for (const sub of this.detailSubscribers) sub(detection, rms);
      }
    }

    // 2. React app state ONLY updates when the active detected note set ACTUALLY CHANGES!
    const key = detection
      ? `${detection.midi}:${(detection.activeMidis ?? []).join(',')}`
      : 'none';
    if (key !== this.lastEmittedKey) {
      this.lastEmittedKey = key;
      this.callbacks.onPitchFrame?.(detection, rms);
      // Also notify modal immediately on note change (no 48ms wait)
      if (this.detailSubscribers.size > 0) {
        for (const sub of this.detailSubscribers) sub(detection, rms);
      }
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
      const now = performance.now();

      if (this.isPaused || pianoSynth.isRecentlyPlayingSound()) {
        const rms = computeRms(this.buffer);
        this.emitPitchFrame(null, rms, now);
        this.rafId = requestAnimationFrame(tick);
        return;
      }

      const minRms = this.getEffectiveMinRms();

      // Run ultra-fast right-weighted Parseval polyphonic FFT (<1ms/frame, ~17ms onset latency)
      const frame = this.engine.analyzeFrame(this.buffer, this.ctx.sampleRate, {
        minRms,
        maxPolyphony: 4
      });

      const tracked = this.tracker.update(frame, now, {
        minRms,
        requiredStableFrames: 2,
        repeatRefractoryMs: 165,
        transposeSemitones: this.transposeSemitones,
        rejectVoice: this.voiceFilter
      });

      // Notify optional chord watcher if expecting multi-note chord
      if (this.expectedNotes && this.expectedNotes.length > 1 && tracked.activeMidis.length > 0) {
        const matched = this.expectedNotes.filter((m) => tracked.activeMidis.includes(m));
        this.callbacks.onChordCheck?.(matched.length === this.expectedNotes.length, matched);
      }

      if (tracked.primary && tracked.activeMidis.length > 0) {
        this.emitPitchFrame(
          {
            midi: tracked.primary.midi,
            activeMidis: tracked.activeMidis,
            frequency: tracked.primary.frequency,
            cents: tracked.primary.cents,
            confidence: tracked.primary.confidence,
            rms: frame.rms,
            isOnset: tracked.isOnset,
            timestamp: now
          },
          frame.rms,
          now
        );
      } else {
        this.emitPitchFrame(null, frame.rms, now);
      }

      if (tracked.triggeredMidis.length > 0) {
        const conf = tracked.primary?.confidence ?? 0.85;
        this.emitTriggeredNotes(tracked.triggeredMidis, 'mic', conf);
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
