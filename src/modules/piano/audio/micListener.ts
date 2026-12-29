import { PitchDetection, SensitivityPreset } from '../types/music';
import { DEFAULT_NOISE_FLOOR } from '../data/storage';
import { computeRms } from './yinPitch';
import {
  consumePrimedAudioContext,
  createLowLatencyAudioContext,
  isAudioContextInactive as isContextInactive,
  registerActiveMicContextResumer,
  resumePrimedAudioContextIfInactive
} from './micGesturePrimer';
import { PolyphonicPianoTracker, PolyphonicPitchEngine } from './pianoPitchEngine';
import { pianoSynth } from './pianoSynth';

export type MicStatus = 'idle' | 'starting' | 'listening' | 'denied' | 'unsupported' | 'error';

export interface MicDiagnostics {
  sampleRate: number;
  baseLatencyMs: number | null;
  contextState: AudioContextState | 'interrupted' | 'none';
  echoCancellation: boolean | null;
  noiseSuppression: boolean | null;
  autoGainControl: boolean | null;
  usingByteFallback: boolean;
  effectiveMinRms: number;
  effectiveSnrScale: number;
  noiseFloor: number;
}

export interface MicListenerCallbacks {
  onStatusChange?: (status: MicStatus, errorMessage?: string) => void;
  onPitchFrame?: (detection: PitchDetection | null, rms: number) => void;
  onNoteTriggered?: (midi: number, source: 'mic' | 'midi', confidence: number) => void;
  onNotesTriggered?: (midis: number[], source: 'mic' | 'midi', confidence: number) => void;
  onChordCheck?: (matched: boolean, matchedNotes: number[]) => void;
}

/**
 * Ultra-low thermal silence floors so Volume-1 raw iPad MEMS signals (0.0003..0.0018, -70..-55 dBFS)
 * ALWAYS enter the FFT; local spectral SNR & per-bin adaptive floor separate piano from room noise.
 */
export const SENSITIVITY_RMS: Record<SensitivityPreset, number> = {
  suave: 0.00012,
  normal: 0.00018,
  ruidoso: 0.00045
};

/**
 * Spectral SNR sensitivity multiplier passed to PolyphonicPitchEngine
 * (< 1 = more sensitive for whisper-quiet Volume-1 pianos, > 1 = stricter for noisy rooms).
 */
export const SENSITIVITY_SNR_SCALE: Record<SensitivityPreset, number> = {
  suave: 0.88,
  normal: 1.0,
  ruidoso: 1.25
};

/**
 * Hard ceiling on broadband RMS gating so a saved/calibrated room noiseFloor can NEVER create
 * a broadband wall that locks out quiet Volume-1 tonal notes (0.0004 RMS = -68 dBFS).
 */
export const BROADBAND_GATE_CAP: Record<SensitivityPreset, number> = {
  suave: 0.00024,
  normal: 0.00032,
  ruidoso: 0.0009
};

const BROADBAND_FLOOR_FACTOR: Record<SensitivityPreset, number> = {
  suave: 0.3,
  normal: 0.35,
  ruidoso: 0.45
};

/** Preamp gain applied ONLY on legacy devices lacking AnalyserNode.getFloatTimeDomainData (8-bit fallback). */
const BYTE_FALLBACK_PREAMP_GAIN = 6.0;

/**
 * Minimum interval (ms) between DSP analysis frames in the rAF loop so 120Hz iPad ProMotion
 * runs at the exact same ~60Hz hop cadence as 60Hz iPads (~16.67ms) without skipping 60Hz frames.
 */
export const MIN_ANALYSIS_INTERVAL_MS = 14.5;

export function shouldRunAnalysisFrame(
  nowMs: number,
  lastAnalysisMs: number,
  minIntervalMs = MIN_ANALYSIS_INTERVAL_MS
): boolean {
  if (!Number.isFinite(lastAnalysisMs) || lastAnalysisMs < 0 || nowMs < lastAnalysisMs) {
    return true;
  }
  return nowMs - lastAnalysisMs >= minIntervalMs;
}

/**
 * Compute the ultra-low thermal silence floor passed to PolyphonicPitchEngine.
 * Strictly capped below Volume-1 signal levels for `suave` and `normal` even if a legacy or
 * high room noiseFloor was stored, letting the per-bin adaptive spectral floor handle room noise.
 */
export function computeEffectiveMinRms(preset: SensitivityPreset, noiseFloor: number): number {
  const safePreset: SensitivityPreset = preset in SENSITIVITY_RMS ? preset : 'normal';
  const presetBase = SENSITIVITY_RMS[safePreset];
  const presetCap = BROADBAND_GATE_CAP[safePreset];
  const floorFactor = BROADBAND_FLOOR_FACTOR[safePreset];
  const safeFloor = Number.isFinite(noiseFloor) && noiseFloor > 0 ? noiseFloor : 0;
  return Math.min(presetCap, Math.max(presetBase, safeFloor * floorFactor));
}

export function getEffectiveSnrScale(preset: SensitivityPreset): number {
  return preset in SENSITIVITY_SNR_SCALE ? SENSITIVITY_SNR_SCALE[preset] : SENSITIVITY_SNR_SCALE.normal;
}

/**
 * Compute a safe quiet-baseline room noise estimate using the 35th percentile (p35)
 * so brief coughs, taps, or speech during calibration cannot inflate the saved baseline.
 */
export function computeCalibratedNoiseFloor(samples: number[]): number {
  const valid = samples.filter((v) => Number.isFinite(v) && v >= 0);
  if (valid.length === 0) return DEFAULT_NOISE_FLOOR;
  valid.sort((a, b) => a - b);
  const p35 = valid[Math.floor((valid.length - 1) * 0.35)];
  return Math.max(0.0001, Math.min(0.004, p35));
}

/**
 * Build iPadOS/Safari-safe getUserMedia audio constraints using `{ ideal: false }` so Safari never
 * throws OverconstrainedError and falls back to voice-processing (VPIO) `{ audio: true }`.
 */
export function buildRawMicConstraints(): MediaStreamConstraints {
  return {
    audio: {
      echoCancellation: { ideal: false },
      noiseSuppression: { ideal: false },
      autoGainControl: { ideal: false }
    },
    video: false
  };
}

/**
 * Ultra-Low-Latency Polyphonic Microphone + Web MIDI Listener optimized for iPad Safari & Android tablets.
 * - Captures raw un-processed audio (`ideal: false` for AEC/NS/AGC) routed through a linear
 *   band-limiting chain: 50Hz mains notch -> 55Hz rumble HPF -> 7500Hz hiss LPF -> 4096-pt AnalyserNode.
 * - Uses PolyphonicPitchEngine (N=4096 right-weighted FFT + flanking CFAR + adaptive per-bin
 *   noise floor) so both whisper-quiet Volume-1 and loud Volume-6 keyboards work automatically.
 * - Keeps all Web Audio nodes referenced on `this` and disconnects cleanly in `stop()` (prevents
 *   Safari/WebKit mid-session garbage-collection dropouts).
 * - Never triggers React re-renders on RMS meter ticks (`subscribeRms` drives direct DOM updates).
 * - Also listens to Web MIDI (USB/Bluetooth keyboards) automatically if supported!
 */
export class PianoMicListener {
  private ctx: AudioContext | null = null;
  private primedCtx: AudioContext | null = null;
  private stream: MediaStream | null = null;
  private sourceNode: MediaStreamAudioSourceNode | null = null;
  private notchFilter: BiquadFilterNode | null = null;
  private highPassFilter: BiquadFilterNode | null = null;
  private lowPassFilter: BiquadFilterNode | null = null;
  private preampNode: GainNode | null = null;
  private silentSinkNode: GainNode | null = null;
  private analyser: AnalyserNode | null = null;
  private usingByteFallback = false;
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
  private noiseFloor = DEFAULT_NOISE_FLOOR;
  private transposeSemitones = 0;
  private voiceFilter = true;
  private expectedNotes: number[] | null = null;
  private midiAccess: MIDIAccess | null = null;
  private isPaused = false;
  private lastEmittedKey = '';
  private lastRmsEmitTime = 0;
  private lastAnalysisTime = -Infinity;
  private wasSynthBlanking = false;
  private gestureResumeHandler: (() => void) | null = null;
  private visibilityHandler: (() => void) | null = null;
  private trackSettings: MediaTrackSettings | null = null;
  private calibrationSamples: number[] | null = null;
  private calibrationEndTime = 0;
  private calibrationResolve: ((floor: number) => void) | null = null;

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
      autoGainControl: typeof s?.autoGainControl === 'boolean' ? s.autoGainControl : null,
      usingByteFallback: this.usingByteFallback,
      effectiveMinRms: this.getEffectiveMinRms(),
      effectiveSnrScale: this.getEffectiveSnrScale(),
      noiseFloor: this.noiseFloor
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
    const wasPaused = this.isPaused;
    this.isPaused = paused;
    if (paused) {
      this.tracker.reset();
      if (!wasPaused && this.calibrationSamples === null) {
        if (this.rafId !== null) {
          cancelAnimationFrame(this.rafId);
          this.rafId = null;
        }
        this.lastEmittedKey = 'none';
        this.callbacks.onPitchFrame?.(null, 0);
        for (const sub of this.rmsSubscribers) sub(0);
        for (const sub of this.detailSubscribers) sub(null, 0);
      }
    } else if (wasPaused && this.status === 'listening' && this.rafId === null) {
      this.lastAnalysisTime = -Infinity;
      this.startLoop();
    }
  }

  public resetTracker() {
    this.tracker.reset();
  }

  /**
   * Reset the engine's adaptive per-bin temporal noise floor and restore default quiet baseline.
   */
  public resetAdaptiveFloor(): number {
    this.resetEngineAndTracker();
    this.noiseFloor = DEFAULT_NOISE_FLOOR;
    return this.noiseFloor;
  }

  public getStatus(): MicStatus {
    return this.status;
  }

  public isAudioContextSuspended(): boolean {
    return isContextInactive(this.ctx);
  }

  /**
   * Call synchronously inside any top-level user click/tap (such as tapping "Oli Piano"
   * in the Academy Hub) so iPadOS Safari unlocks the AudioContext before lazy chunks mount.
   */
  public primeFromGesture() {
    if (typeof window === 'undefined') return;
    if (this.ctx) {
      if (isContextInactive(this.ctx)) {
        this.ctx.resume().catch(() => {});
      }
      return;
    }
    if (!this.primedCtx || this.primedCtx.state === 'closed') {
      this.primedCtx = consumePrimedAudioContext() ?? createLowLatencyAudioContext();
    }
    if (isContextInactive(this.primedCtx)) {
      this.primedCtx!.resume().catch(() => {});
    }
  }

  private setStatus(status: MicStatus, errorMessage?: string) {
    this.status = status;
    this.callbacks.onStatusChange?.(status, errorMessage);
  }

  private resetEngineAndTracker() {
    this.engine.reset();
    this.tracker.reset();
    this.lastAnalysisTime = -Infinity;
    this.wasSynthBlanking = false;
  }

  public getEffectiveMinRms(): number {
    return computeEffectiveMinRms(this.sensitivity, this.noiseFloor);
  }

  public getEffectiveSnrScale(): number {
    return getEffectiveSnrScale(this.sensitivity);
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
    if (!this.usingByteFallback && typeof this.analyser.getFloatTimeDomainData === 'function') {
      this.analyser.getFloatTimeDomainData(this.buffer);
      return;
    }
    if (!this.byteBuffer || this.byteBuffer.length !== this.buffer.length) {
      this.byteBuffer = new Uint8Array(this.buffer.length);
    }
    this.analyser.getByteTimeDomainData(this.byteBuffer);
    const invGain = this.preampNode ? 1 / BYTE_FALLBACK_PREAMP_GAIN : 1;
    for (let i = 0; i < this.byteBuffer.length; i++) {
      this.buffer[i] = ((this.byteBuffer[i] - 128) / 128) * invGain;
    }
  }

  private disconnectAudioGraph() {
    const nodes: Array<AudioNode | null> = [
      this.sourceNode,
      this.notchFilter,
      this.highPassFilter,
      this.lowPassFilter,
      this.preampNode,
      this.analyser,
      this.silentSinkNode
    ];
    for (const node of nodes) {
      if (node) {
        try {
          node.disconnect();
        } catch {
          // ignore already-disconnected node
        }
      }
    }
    this.sourceNode = null;
    this.notchFilter = null;
    this.highPassFilter = null;
    this.lowPassFilter = null;
    this.preampNode = null;
    this.analyser = null;
    this.silentSinkNode = null;
    this.usingByteFallback = false;
  }

  private finishCalibration(resultFloor?: number) {
    const resolve = this.calibrationResolve;
    this.calibrationSamples = null;
    this.calibrationEndTime = 0;
    this.calibrationResolve = null;
    if (resolve) {
      resolve(resultFloor ?? this.noiseFloor);
    }
  }

  private attachLifecycleResume() {
    if (typeof window === 'undefined') return;
    if (!this.gestureResumeHandler) {
      this.gestureResumeHandler = () => {
        if (isContextInactive(this.ctx)) {
          this.ctx!.resume().catch(() => {});
        }
        if (isContextInactive(this.primedCtx)) {
          this.primedCtx!.resume().catch(() => {});
        }
        resumePrimedAudioContextIfInactive();
      };
      window.addEventListener('pointerdown', this.gestureResumeHandler, { passive: true });
      window.addEventListener('touchstart', this.gestureResumeHandler, { passive: true });
      window.addEventListener('click', this.gestureResumeHandler, { passive: true });
    }
    if (!this.visibilityHandler && typeof document !== 'undefined') {
      this.visibilityHandler = () => {
        if (document.visibilityState === 'visible' && isContextInactive(this.ctx)) {
          this.ctx!.resume().catch(() => {});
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
      if (isContextInactive(this.ctx)) {
        this.ctx!.resume().catch(() => {});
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
      ctx = consumePrimedAudioContext() ?? createLowLatencyAudioContext();
    }
    if (isContextInactive(ctx)) {
      ctx!.resume().catch(() => {});
    }

    try {
      // Request raw musical audio with `{ ideal: false }` so Safari never throws OverconstrainedError
      // and accidentally falls back to voice-processing (VPIO) mode.
      const rawConstraints = buildRawMicConstraints();

      try {
        this.stream = await navigator.mediaDevices.getUserMedia(rawConstraints);
      } catch (constraintErr: unknown) {
        const cname = constraintErr instanceof Error ? constraintErr.name : '';
        if (cname === 'NotAllowedError' || cname === 'PermissionDeniedError') {
          throw constraintErr;
        }
        // Last-resort fallback for tablets/browsers that reject structured audio constraints
        this.stream = await navigator.mediaDevices.getUserMedia({ audio: true, video: false });
      }

      if (!ctx || ctx.state === 'closed') {
        ctx = createLowLatencyAudioContext();
      }
      if (!ctx) {
        throw new Error('No se pudo inicializar el motor de audio del navegador.');
      }
      this.ctx = ctx;
      this.ctx.onstatechange = () => {
        if (this.status === 'listening' && isContextInactive(this.ctx)) {
          this.ctx!.resume().catch(() => {});
        }
      };

      if (isContextInactive(this.ctx)) {
        // Non-blocking: on iPad Safari, awaiting resume() without a gesture can hang forever;
        // attachLifecycleResume + primeFromGesture + onstatechange + startLoop unlock it cleanly.
        void this.ctx.resume().catch(() => {});
      }

      this.disconnectAudioGraph();

      const source = this.ctx.createMediaStreamSource(this.stream);

      // 1. Tight 50 Hz mains-hum notch (Argentina 50 Hz power grid, <0.1 dB impact at C2=65.4 Hz)
      const notch50 = this.ctx.createBiquadFilter();
      notch50.type = 'notch';
      notch50.frequency.value = 50;
      notch50.Q.value = 10;

      // 2. 42 Hz high-pass removes sub-40 Hz table rumble & DC while preserving C2 (65.4 Hz, -0.7 dB)
      const highPass = this.ctx.createBiquadFilter();
      highPass.type = 'highpass';
      highPass.frequency.value = 42;
      highPass.Q.value = 0.707;

      // 3. 7500 Hz low-pass trims >8 kHz hiss while preserving all C2..C6 piano harmonics
      const lowPass = this.ctx.createBiquadFilter();
      lowPass.type = 'lowpass';
      lowPass.frequency.value = 7500;
      lowPass.Q.value = 0.707;

      const analyser = this.ctx.createAnalyser();
      try {
        analyser.fftSize = 8192;
      } catch {
        analyser.fftSize = 4096;
      }
      analyser.smoothingTimeConstant = 0;

      const usingByteFallback = typeof analyser.getFloatTimeDomainData !== 'function';
      let preamp: GainNode | null = null;
      if (usingByteFallback) {
        // Only boost on legacy 8-bit fallback so quiet Volume-1 signals don't quantize to zero;
        // float32 path stays at unity gain (1.0) so Volume-6 never clips and Volume-1 keeps full precision.
        preamp = this.ctx.createGain();
        preamp.gain.value = BYTE_FALLBACK_PREAMP_GAIN;
      }

      // Silent zero-gain sink keeps the Web Audio graph actively pulling frames on iOS Safari & Chrome
      const silentSink = this.ctx.createGain();
      silentSink.gain.value = 0;

      source.connect(notch50);
      notch50.connect(highPass);
      highPass.connect(lowPass);
      if (preamp) {
        lowPass.connect(preamp);
        preamp.connect(analyser);
      } else {
        lowPass.connect(analyser);
      }
      analyser.connect(silentSink);
      silentSink.connect(this.ctx.destination);

      // Retain strong references to every node on `this` so Safari/WebKit never GCs them mid-session
      this.sourceNode = source;
      this.notchFilter = notch50;
      this.highPassFilter = highPass;
      this.lowPassFilter = lowPass;
      this.preampNode = preamp;
      this.analyser = analyser;
      this.silentSinkNode = silentSink;
      this.usingByteFallback = usingByteFallback;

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
      this.resetEngineAndTracker();
      this.lastEmittedKey = '';
      this.lastRmsEmitTime = 0;
      this.setStatus('listening');
      this.startLoop();
      this.tryAttachWebMidi();
      return true;
    } catch (err: unknown) {
      this.disconnectAudioGraph();
      if (ctx) {
        ctx.onstatechange = null;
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
    this.finishCalibration(this.noiseFloor);
    this.detachLifecycleResume();
    if (this.rafId !== null) {
      cancelAnimationFrame(this.rafId);
      this.rafId = null;
    }
    this.disconnectAudioGraph();
    if (this.stream) {
      this.stream.getTracks().forEach((t) => t.stop());
      this.stream = null;
    }
    if (this.ctx) {
      this.ctx.onstatechange = null;
      this.ctx.close().catch(() => {});
      this.ctx = null;
    }
    if (this.midiAccess) {
      this.midiAccess.onstatechange = null;
      this.midiAccess.inputs.forEach((input) => {
        input.onmidimessage = null;
      });
      this.midiAccess = null;
    }
    this.trackSettings = null;
    this.buffer = null;
    this.byteBuffer = null;
    this.lastEmittedKey = '';
    this.resetEngineAndTracker();
    this.setStatus('idle');
    this.callbacks.onPitchFrame?.(null, 0);
    for (const sub of this.rmsSubscribers) sub(0);
    for (const sub of this.detailSubscribers) sub(null, 0);
  }

  /**
   * Measure ambient room noise over ~1.4 seconds inside the main rAF loop (no competing reads),
   * resetting & training the engine's adaptive per-bin spectral floor without locking out Volume 1.
   */
  public async calibrateNoiseFloor(durationMs = 1400): Promise<number> {
    if (!this.analyser || !this.buffer) {
      const ok = await this.start();
      if (!ok || !this.analyser || !this.buffer) return this.noiseFloor;
    }

    // Finish any in-flight calibration cleanly before starting a new one
    this.finishCalibration(this.noiseFloor);
    this.resetEngineAndTracker();

    return new Promise<number>((resolve) => {
      this.calibrationSamples = [];
      this.calibrationEndTime = performance.now() + Math.max(250, durationMs);
      this.calibrationResolve = resolve;
      if (this.status === 'listening' && this.rafId === null) {
        this.startLoop();
      }
    });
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

      if (isContextInactive(this.ctx)) {
        this.ctx.resume().catch(() => {});
      }

      const now = performance.now();

      // Skip all 8192-sample reads, RMS math, and rAF ticks while paused (e.g. Demo playback)
      if (this.isPaused && this.calibrationSamples === null) {
        this.rafId = null;
        this.emitPitchFrame(null, 0, now);
        return;
      }

      const synthBlanking = pianoSynth.isRecentlyPlayingSound();

      if (this.isPaused || synthBlanking) {
        if (synthBlanking && !this.wasSynthBlanking) {
          // Reset tracker once when entering synth-blanking so stale isHeld/prevEnergy never bridge the gap
          this.tracker.reset();
          this.lastAnalysisTime = -Infinity;
        }
        this.wasSynthBlanking = synthBlanking;
        this.readTimeDomainData();
        const rms = computeRms(this.buffer);
        if (this.calibrationSamples !== null && now >= this.calibrationEndTime) {
          this.noiseFloor = computeCalibratedNoiseFloor(this.calibrationSamples);
          this.finishCalibration(this.noiseFloor);
        }
        this.emitPitchFrame(null, rms, now);
        this.rafId = requestAnimationFrame(tick);
        return;
      }
      this.wasSynthBlanking = false;

      // Pace DSP analysis to ~60Hz so 120Hz iPad ProMotion matches 60Hz hop/hold timings
      const calibrationFinishing =
        this.calibrationSamples !== null && now >= this.calibrationEndTime;
      if (!calibrationFinishing && !shouldRunAnalysisFrame(now, this.lastAnalysisTime)) {
        this.rafId = requestAnimationFrame(tick);
        return;
      }
      this.lastAnalysisTime = now;

      this.readTimeDomainData();

      const minRms = this.getEffectiveMinRms();
      const snrScale = this.getEffectiveSnrScale();

      // Single-loop room calibration: train the adaptive spectral noise floor & sample p35 quiet baseline
      if (this.calibrationSamples !== null) {
        const calFrame = this.engine.analyzeFrame(this.buffer, this.ctx.sampleRate, {
          minRms: SENSITIVITY_RMS.suave,
          maxPolyphony: 4,
          snrScale
        });
        this.calibrationSamples.push(calFrame.rms);
        this.emitPitchFrame(null, calFrame.rms, now);

        if (now >= this.calibrationEndTime) {
          this.noiseFloor = computeCalibratedNoiseFloor(this.calibrationSamples);
          this.finishCalibration(this.noiseFloor);
        }

        this.rafId = requestAnimationFrame(tick);
        return;
      }

      // Run dual-resolution polyphonic Real-FFT (8192 high-res + 2048 fast onset flux) + joint NNLS
      const frame = this.engine.analyzeFrame(this.buffer, this.ctx.sampleRate, {
        minRms,
        maxPolyphony: 4,
        expectedMidis: this.expectedNotes,
        transposeSemitones: this.transposeSemitones,
        snrScale
      });

      const tracked = this.tracker.update(frame, now, {
        minRms,
        requiredStableFrames: 2,
        repeatRefractoryMs: 165,
        transposeSemitones: this.transposeSemitones,
        rejectVoice: this.voiceFilter,
        expectedMidis: this.expectedNotes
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
      if (this.status !== 'listening') return;
      this.midiAccess = access;
      const bindInputs = () => {
        access.inputs.forEach((input) => {
          input.onmidimessage = (e: MIDIMessageEvent) => {
            if (this.isPaused || this.status !== 'listening') return;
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

  public hasActiveAudioContextForPrimer(): boolean {
    if (!this.ctx) return false;
    if (isContextInactive(this.ctx)) {
      this.ctx.resume().catch(() => {});
    }
    return true;
  }
}

export const micListener = new PianoMicListener();
registerActiveMicContextResumer(() => micListener.hasActiveAudioContextForPrimer());
