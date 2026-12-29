import { midiToFrequency } from '../music/noteUtils';

export interface PianoSampleDef {
  midi: number;
  file: string;
}

/**
 * Salamander Grand Piano V2 (Yamaha C5, CC-BY 3.0 Alexander Holm).
 * 30 real acoustic stereo recordings sampled every minor third across all 88 keys (A0..C8),
 * so every single piano key is at most +/- 1 semitone from a real recorded string.
 */
export const PIANO_SAMPLE_DEFS: readonly PianoSampleDef[] = [
  { midi: 21, file: 'A0.mp3' },
  { midi: 24, file: 'C1.mp3' },
  { midi: 27, file: 'Ds1.mp3' },
  { midi: 30, file: 'Fs1.mp3' },
  { midi: 33, file: 'A1.mp3' },
  { midi: 36, file: 'C2.mp3' },
  { midi: 39, file: 'Ds2.mp3' },
  { midi: 42, file: 'Fs2.mp3' },
  { midi: 45, file: 'A2.mp3' },
  { midi: 48, file: 'C3.mp3' },
  { midi: 51, file: 'Ds3.mp3' },
  { midi: 54, file: 'Fs3.mp3' },
  { midi: 57, file: 'A3.mp3' },
  { midi: 60, file: 'C4.mp3' },
  { midi: 63, file: 'Ds4.mp3' },
  { midi: 66, file: 'Fs4.mp3' },
  { midi: 69, file: 'A4.mp3' },
  { midi: 72, file: 'C5.mp3' },
  { midi: 75, file: 'Ds5.mp3' },
  { midi: 78, file: 'Fs5.mp3' },
  { midi: 81, file: 'A5.mp3' },
  { midi: 84, file: 'C6.mp3' },
  { midi: 87, file: 'Ds6.mp3' },
  { midi: 90, file: 'Fs6.mp3' },
  { midi: 93, file: 'A6.mp3' },
  { midi: 96, file: 'C7.mp3' },
  { midi: 99, file: 'Ds7.mp3' },
  { midi: 102, file: 'Fs7.mp3' },
  { midi: 105, file: 'A7.mp3' },
  { midi: 108, file: 'C8.mp3' }
] as const;

/**
 * Load middle teaching octaves (C3..C6) first so keys sound acoustic almost instantaneously.
 */
const PRIORITY_LOAD_ORDER: readonly number[] = [
  60, 63, 66, 69, 72, 75, 78, 81, // C4..A5
  48, 51, 54, 57, 84,             // C3..A3, C6
  36, 39, 42, 45, 87, 90, 93,     // C2..A2, Ds6..A6
  24, 27, 30, 33, 21, 96, 99, 102, 105, 108 // extremes
];

const SAMPLE_BASE_URL = './samples/piano/';
const MAX_POLYPHONY = 48;
const MAX_DECODE_CONCURRENCY = 2;

interface DecodedSample {
  midi: number;
  buffer: AudioBuffer;
  attackOffsetSec: number;
}

interface ActiveVoice {
  midi: number;
  startedAt: number;
  stopEarly: (fadeSec?: number, atTime?: number) => void;
  cancelIfFuture: (fromTime: number) => boolean;
}

interface ScheduledClick {
  startedAt: number;
  cancel: () => void;
}

/**
 * Find the closest available decoded sample to `targetMidi`, respecting `maxSemitoneShift`.
 */
export function findNearestSampleMidi(
  targetMidi: number,
  availableMidis: Iterable<number>,
  maxSemitoneShift = 7
): number | null {
  let bestMidi: number | null = null;
  let bestDist = Infinity;
  for (const candidate of availableMidis) {
    const dist = Math.abs(targetMidi - candidate);
    if (dist < bestDist || (dist === bestDist && candidate < (bestMidi ?? Infinity))) {
      bestDist = dist;
      bestMidi = candidate;
    }
  }
  if (bestMidi === null || bestDist > maxSemitoneShift) {
    return null;
  }
  return bestMidi;
}

/**
 * Compute playbackRate to transpose a recorded sample from `sampleMidi` to `targetMidi`.
 */
export function computePlaybackRate(targetMidi: number, sampleMidi: number): number {
  return Math.pow(2, (targetMidi - sampleMidi) / 12);
}

/**
 * Compute natural stereo pan from the pianist's seat (bass gently left, treble gently right).
 */
export function computePianoPan(midi: number): number {
  const normalized = (midi - 60) / 36; // 0 at Middle C (60)
  return Math.max(-0.36, Math.min(0.36, normalized * 0.34));
}

export const METRONOME_ACCENT_FREQ_HZ = 4400;
export const METRONOME_BEAT_FREQ_HZ = 3650;
export const METRONOME_CLICK_DURATION_SEC = 0.014;

/**
 * Safari/iPadOS adds a non-standard `'interrupted'` AudioContextState alongside `'suspended'`.
 */
export function isAudioContextResumable(state: string): boolean {
  return state === 'suspended' || state === 'interrupted';
}

/**
 * Compute realistic microphone blanking duration (ms) for a dry (`blankMic=true`) self-sound note
 * so the tablet speaker's damper tail never leaks back into the pitch detector after 500 ms.
 */
export function computeBlankMicDurationMs(
  midi: number,
  durationSec: number,
  sustainScale = 1
): number {
  const holdSec = Math.max(0.14, durationSec);
  const clampedSustain = Math.max(0.35, Math.min(2.6, sustainScale));
  const damperSec = computeDamperReleaseSec(midi) * clampedSustain;
  // Cover full hold + audible damper tail (~75%) + 140ms room-settle margin, capped reasonably
  const totalMs = Math.round((holdSec + damperSec * 0.75) * 1000) + 140;
  return Math.max(320, Math.min(1800, totalMs));
}

/**
 * Compute realistic felt-damper release duration in seconds by piano register.
 * Bass strings vibrate longer; top treble notes above F6 (MIDI 89) have no dampers on a real grand.
 */
export function computeDamperReleaseSec(midi: number): number {
  if (midi >= 89) return 1.15;
  if (midi <= 45) return 0.72;
  if (midi <= 60) return 0.58;
  if (midi <= 76) return 0.48;
  return 0.40;
}

/**
 * Trim MP3 encoder leading silence while preserving 2ms before the initial hammer transient.
 */
function detectAttackOffsetSec(buffer: AudioBuffer): number {
  const ch0 = buffer.getChannelData(0);
  const threshold = 0.008; // ~ -42 dBFS
  const maxScan = Math.min(ch0.length, Math.floor(buffer.sampleRate * 0.12));
  for (let i = 0; i < maxScan; i++) {
    if (Math.abs(ch0[i]) >= threshold) {
      return Math.max(0, i / buffer.sampleRate - 0.002);
    }
  }
  return 0;
}

/**
 * Cross-browser decodeAudioData helper (supports both Promise and legacy Safari callback API).
 */
function decodeAudioDataCompat(ctx: AudioContext, raw: ArrayBuffer): Promise<AudioBuffer> {
  // Copy buffer because decodeAudioData detaches the passed ArrayBuffer
  const copy = raw.slice(0);
  return new Promise<AudioBuffer>((resolve, reject) => {
    let settled = false;
    const onSuccess = (buf: AudioBuffer) => {
      if (!settled) {
        settled = true;
        resolve(buf);
      }
    };
    const onError = (err: unknown) => {
      if (!settled) {
        settled = true;
        reject(err);
      }
    };
    try {
      const maybePromise = ctx.decodeAudioData(copy, onSuccess, onError);
      if (maybePromise && typeof maybePromise.then === 'function') {
        maybePromise.then(onSuccess, onError);
      }
    } catch (err) {
      onError(err);
    }
  });
}

/**
 * Build a lush stereo concert-hall impulse response for warm, crystalline grand-piano resonance.
 */
function createAcousticRoomImpulse(ctx: AudioContext, durationSec = 1.9): AudioBuffer {
  const sampleRate = ctx.sampleRate;
  const length = Math.floor(sampleRate * durationSec);
  const impulse = ctx.createBuffer(2, length, sampleRate);

  const preDelaySamples = Math.floor(sampleRate * 0.011);
  const earlyReflections = [
    { ms: 14, gain: 0.36, pan: -0.28 },
    { ms: 23, gain: 0.30, pan: 0.32 },
    { ms: 35, gain: 0.24, pan: -0.38 },
    { ms: 49, gain: 0.18, pan: 0.26 },
    { ms: 67, gain: 0.13, pan: -0.18 }
  ];

  // Deterministic PRNG so reverb sounds identical and clean every session
  let seed = 0x51a90c5;
  const nextRand = () => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return (seed / 0xffffffff) * 2 - 1;
  };

  for (let ch = 0; ch < 2; ch++) {
    const out = impulse.getChannelData(ch);

    // Subtle early concert-hall wood reflections
    for (const tap of earlyReflections) {
      const idx = Math.floor((tap.ms / 1000) * sampleRate);
      if (idx < length) {
        const chWeight = ch === 0 ? 1 - Math.max(0, tap.pan) : 1 + Math.min(0, tap.pan);
        out[idx] += tap.gain * chWeight * 0.48;
      }
    }

    // Warm silky diffuse hall tail (fast incremental exponential decay, gently darkening over time)
    const tailLen = Math.max(1, length - preDelaySamples);
    const invTailLen = 1 / tailLen;
    const expStep = Math.exp(-2.85 * invTailLen);
    let expVal = 1;
    let lpState = 0;
    for (let i = preDelaySamples; i < length; i++) {
      const t = (i - preDelaySamples) * invTailLen;
      const u = 1 - t;
      const decay = u * u * u * expVal;
      expVal *= expStep;
      const white = nextRand();
      const cutoffAlpha = 0.34 - 0.18 * t;
      lpState = lpState + cutoffAlpha * (white - lpState);
      out[i] += lpState * decay * 0.27;
    }
  }

  return impulse;
}

/**
 * Real Acoustic Grand Piano Engine (Salamander Yamaha C5 Samples)
 * + Concert-Hall Reverb + Velocity Timbre Modeling + Expressive Pedal/Staccato + Stereo Key Panning
 * + Upgraded Physical-Modeling Fallback (used only in the first milliseconds before samples finish loading)
 * + Crisp Metronome + Kid-Friendly Festive & Cat Chimes.
 *
 * Carefully designed for iPad Safari:
 * - Supports webkitAudioContext fallback & legacy decodeAudioData callbacks
 * - Prefetches real samples in priority order (middle teaching octaves first)
 * - Unlocks AudioContext cleanly inside any touch/click gesture
 * - Tracks `lastOutputTime` so the microphone listener can briefly blank self-sound
 * - Live hit sparkles stay strictly > 2500 Hz (above detectPitch maxFreq 2200 Hz)
 *   so they never trigger false pitch detections while the mic is active.
 */
class PianoSynthEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private pianoBus: GainNode | null = null;
  private dryPianoBus: GainNode | null = null;
  private lastOutputUntil = 0;
  private festiveTimers: Set<number> = new Set();

  private scheduleFestive(fn: () => void, delayMs: number): void {
    const id = window.setTimeout(() => {
      this.festiveTimers.delete(id);
      fn();
    }, delayMs);
    this.festiveTimers.add(id);
  }

  /**
   * Cancels any pending scheduled festive arpeggio/meow timeouts (e.g. when user taps
   * Replay or Next quickly so pending sounds never fire after the mic resumes).
   */
  public stopFestiveEffects(): void {
    for (const id of this.festiveTimers) {
      window.clearTimeout(id);
    }
    this.festiveTimers.clear();
  }

  private rawBuffers = new Map<number, ArrayBuffer>();
  private decodedSamples = new Map<number, DecodedSample>();
  private fetchStarted = false;
  private decodingMidis = new Set<number>();
  private activeDecodes = 0;
  private sampleByMidi = new Map<number, PianoSampleDef>();

  private activeVoicesByMidi = new Map<number, ActiveVoice>();
  private activeVoiceOrder: ActiveVoice[] = [];
  private scheduledClicks: ScheduledClick[] = [];
  private noiseBuffer: AudioBuffer | null = null;

  constructor() {
    for (const def of PIANO_SAMPLE_DEFS) {
      this.sampleByMidi.set(def.midi, def);
    }
  }

  /**
   * Begin prioritized background prefetch (and decode if AudioContext is open) of the
   * 30 Salamander Grand Piano MP3 samples. Called when entering/preloading Oli Piano
   * or playing any piano note so Hub / Oli Dibuja boot never fires 30 MP3 downloads.
   */
  public prefetchSamples(): void {
    this.prefetchAllSamples();
    if (this.ctx) {
      this.decodePendingBuffers();
    }
  }

  private ensureContext(): AudioContext {
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      this.ctx = new AudioCtx();

      // Master output bus with gentle acoustic compressor to prevent chord clipping
      const compressor = this.ctx.createDynamicsCompressor();
      compressor.threshold.setValueAtTime(-10, this.ctx.currentTime);
      compressor.knee.setValueAtTime(16, this.ctx.currentTime);
      compressor.ratio.setValueAtTime(3.0, this.ctx.currentTime);
      compressor.attack.setValueAtTime(0.004, this.ctx.currentTime);
      compressor.release.setValueAtTime(0.18, this.ctx.currentTime);

      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = 0.92;

      compressor.connect(this.masterGain);
      this.masterGain.connect(this.ctx.destination);

      // Piano acoustic bus: concert-grand warmth + crystalline treble clarity + hall reverb blend
      this.pianoBus = this.ctx.createGain();
      this.pianoBus.gain.value = 1.0;

      // Rich concert soundboard warmth (+2.4 dB below 195 Hz)
      const warmthShelf = this.ctx.createBiquadFilter();
      warmthShelf.type = 'lowshelf';
      warmthShelf.frequency.setValueAtTime(195, this.ctx.currentTime);
      warmthShelf.gain.setValueAtTime(2.4, this.ctx.currentTime);

      // Crystalline concert-grand sparkle (+1.8 dB above 2800 Hz)
      const presenceShelf = this.ctx.createBiquadFilter();
      presenceShelf.type = 'highshelf';
      presenceShelf.frequency.setValueAtTime(2800, this.ctx.currentTime);
      presenceShelf.gain.setValueAtTime(1.8, this.ctx.currentTime);

      // Dry path (also shared by `dryPianoBus` so `blankMic=true` guide/touch notes bypass the 1.9s hall reverb)
      const dryGain = this.ctx.createGain();
      dryGain.gain.value = 0.95;

      this.dryPianoBus = this.ctx.createGain();
      this.dryPianoBus.gain.value = 0.92;
      this.dryPianoBus.connect(dryGain);

      this.pianoBus.connect(warmthShelf);
      warmthShelf.connect(presenceShelf);
      presenceShelf.connect(dryGain);
      dryGain.connect(compressor);

      // Lush acoustic concert-hall reverb send (Demo / festive playback only)
      try {
        const convolver = this.ctx.createConvolver();
        convolver.buffer = createAcousticRoomImpulse(this.ctx, 1.9);

        const reverbTone = this.ctx.createBiquadFilter();
        reverbTone.type = 'lowpass';
        reverbTone.frequency.setValueAtTime(4600, this.ctx.currentTime);

        const wetGain = this.ctx.createGain();
        wetGain.gain.value = 0.27;

        presenceShelf.connect(convolver);
        convolver.connect(reverbTone);
        reverbTone.connect(wetGain);
        wetGain.connect(compressor);
      } catch {
        // Fallback cleanly to dry path if ConvolverNode is unavailable
      }

      this.ctx.onstatechange = () => {
        if (this.ctx && isAudioContextResumable(this.ctx.state)) {
          this.ctx.resume().catch(() => {});
        }
      };
    }

    if (isAudioContextResumable(this.ctx.state)) {
      this.ctx.resume().catch(() => {});
    }

    // Decode any already-prefetched piano buffers into this AudioContext without forcing
    // 30 MP3 downloads when ensureContext() is unlocked by Hub/Oli Dibuja cat-pet oscillator chimes
    this.decodePendingBuffers();

    return this.ctx;
  }

  /**
   * Fetch all Salamander Grand Piano MP3 files in priority order (teaching range first)
   * using bounded concurrency so iPad Safari stays smooth.
   */
  private prefetchAllSamples() {
    if (this.fetchStarted || typeof fetch !== 'function') return;
    this.fetchStarted = true;

    const queue = [...PRIORITY_LOAD_ORDER];
    const concurrency = 4;

    const worker = async () => {
      while (queue.length > 0) {
        const midi = queue.shift();
        if (midi === undefined) break;
        const def = this.sampleByMidi.get(midi);
        if (!def) continue;
        try {
          const res = await fetch(`${SAMPLE_BASE_URL}${def.file}`);
          if (!res.ok) continue;
          const raw = await res.arrayBuffer();
          this.rawBuffers.set(midi, raw);
          if (this.ctx) {
            this.decodePendingBuffers();
          }
        } catch {
          // Offline or interrupted fetch: fallback synth still works seamlessly
        }
      }
    };

    for (let i = 0; i < concurrency; i++) {
      void worker();
    }
  }

  private decodePendingBuffers() {
    if (!this.ctx) return;
    while (this.activeDecodes < MAX_DECODE_CONCURRENCY) {
      let nextMidi: number | null = null;
      for (const midi of PRIORITY_LOAD_ORDER) {
        if (
          this.rawBuffers.has(midi) &&
          !this.decodedSamples.has(midi) &&
          !this.decodingMidis.has(midi)
        ) {
          nextMidi = midi;
          break;
        }
      }
      if (nextMidi === null) break;
      this.activeDecodes += 1;
      void this.decodeSingleMidi(nextMidi).finally(() => {
        this.activeDecodes = Math.max(0, this.activeDecodes - 1);
        this.decodePendingBuffers();
      });
    }
  }

  private async decodeSingleMidi(midi: number): Promise<void> {
    if (!this.ctx || this.decodedSamples.has(midi) || this.decodingMidis.has(midi)) return;
    const raw = this.rawBuffers.get(midi);
    if (!raw) return;

    this.decodingMidis.add(midi);
    try {
      const buffer = await decodeAudioDataCompat(this.ctx, raw);
      const attackOffsetSec = detectAttackOffsetSec(buffer);
      this.decodedSamples.set(midi, { midi, buffer, attackOffsetSec });
      // Free raw MP3 bytes once decoded to save iPad RAM
      this.rawBuffers.delete(midi);
    } catch {
      // Ignore individual decode failure; nearest neighbor or fallback synth handles it
    } finally {
      this.decodingMidis.delete(midi);
    }
  }

  public getLoadProgress(): { loaded: number; total: number; ready: boolean } {
    const loaded = this.decodedSamples.size;
    const total = PIANO_SAMPLE_DEFS.length;
    return { loaded, total, ready: loaded >= 6 };
  }

  /** Current AudioContext hardware clock (seconds), or null before AudioContext exists. */
  public getCurrentTime(): number | null {
    return this.ctx ? this.ctx.currentTime : null;
  }

  /** Current AudioContext clock ONLY when actively running (guards against suspended/autoplay lock). */
  public getRunningAudioTime(): number | null {
    return this.ctx && this.ctx.state === 'running' ? this.ctx.currentTime : null;
  }

  /**
   * Cancel only not-yet-started future voices & metronome ticks (e.g. live tempo change mid-Demo)
   * without cutting off currently sounding notes.
   */
  public cancelScheduledNotes(fromTime?: number): void {
    if (!this.ctx) return;
    const cutoff = fromTime ?? this.ctx.currentTime;
    const snapshot = [...this.activeVoiceOrder];
    for (const voice of snapshot) {
      if (voice.cancelIfFuture(cutoff)) {
        this.removeVoice(voice);
      }
    }
    const remainingClicks: ScheduledClick[] = [];
    for (const click of this.scheduledClicks) {
      if (click.startedAt >= cutoff) {
        click.cancel();
      } else {
        remainingClicks.push(click);
      }
    }
    this.scheduledClicks = remainingClicks;
  }

  /**
   * Smoothly fade out and stop all active & scheduled piano voices and pending metronome clicks
   * (e.g. when stopping Demo, switching modes, or exiting LessonPlayer).
   */
  public stopAllNotes(fadeSec = 0.04): void {
    const snapshot = [...this.activeVoiceOrder];
    this.activeVoiceOrder = [];
    this.activeVoicesByMidi.clear();
    for (const voice of snapshot) {
      voice.stopEarly(fadeSec);
    }
    const clicks = this.scheduledClicks;
    this.scheduledClicks = [];
    for (const click of clicks) {
      click.cancel();
    }
  }

  public unlock(): AudioContext {
    const ctx = this.ensureContext();
    // Silent 1-sample buffer unlock trick for older iOS/iPadOS Safari
    try {
      const buf = ctx.createBuffer(1, 1, ctx.sampleRate);
      const src = ctx.createBufferSource();
      src.buffer = buf;
      src.connect(ctx.destination);
      src.start(0);
    } catch {
      // ignore
    }
    return ctx;
  }

  public isRecentlyPlayingSound(): boolean {
    return performance.now() < this.lastOutputUntil;
  }

  public markAudioOutput(durationMs: number) {
    this.lastOutputUntil = Math.max(this.lastOutputUntil, performance.now() + durationMs);
  }

  private registerVoice(voice: ActiveVoice) {
    // Gently damp any previous ringing instance of the exact same key right as the new strike lands
    const prevSame = this.activeVoicesByMidi.get(voice.midi);
    if (prevSame) {
      prevSame.stopEarly(0.045, voice.startedAt);
      this.removeVoice(prevSame);
    }

    this.activeVoicesByMidi.set(voice.midi, voice);
    this.activeVoiceOrder.push(voice);

    // Cap maximum simultaneous voices for smooth performance on iPad
    while (this.activeVoiceOrder.length > MAX_POLYPHONY) {
      const oldest = this.activeVoiceOrder.shift();
      if (oldest) {
        oldest.stopEarly(0.05);
        if (this.activeVoicesByMidi.get(oldest.midi) === oldest) {
          this.activeVoicesByMidi.delete(oldest.midi);
        }
      }
    }
  }

  private removeVoice(voice: ActiveVoice) {
    if (this.activeVoicesByMidi.get(voice.midi) === voice) {
      this.activeVoicesByMidi.delete(voice.midi);
    }
    const idx = this.activeVoiceOrder.indexOf(voice);
    if (idx !== -1) {
      this.activeVoiceOrder.splice(idx, 1);
    }
  }

  /**
   * Play a real acoustic grand piano note (Yamaha C5 Salamander sample when loaded,
   * with an upgraded acoustic physical-modeling fallback while loading).
   */
  public playNote(
    midi: number,
    durationSec = 0.85,
    velocity = 0.72,
    blankMic = false,
    startDelaySec = 0,
    sustainScale = 1,
    startAtOverride?: number
  ) {
    const ctx = this.ensureContext();
    this.prefetchAllSamples();
    this.decodePendingBuffers();
    if (!this.pianoBus) return;

    const clampedMidi = Math.max(21, Math.min(108, Math.round(midi)));
    const clampedVel = Math.max(0.05, Math.min(1, velocity));
    const clampedSustain = Math.max(0.35, Math.min(2.6, sustainScale));
    const startAt =
      startAtOverride !== undefined
        ? Math.max(ctx.currentTime, startAtOverride)
        : ctx.currentTime + Math.max(0, startDelaySec);

    const nearestMidi = findNearestSampleMidi(clampedMidi, this.decodedSamples.keys(), 7);
    const sample = nearestMidi !== null ? this.decodedSamples.get(nearestMidi) : undefined;
    const outputBus = blankMic && this.dryPianoBus ? this.dryPianoBus : this.pianoBus;
    const effectiveSustain = blankMic ? Math.min(clampedSustain, 0.72) : clampedSustain;

    if (sample) {
      this.playSampledNote(
        ctx,
        sample,
        clampedMidi,
        durationSec,
        clampedVel,
        startAt,
        effectiveSustain,
        outputBus
      );
    } else {
      this.playAcousticSynthFallback(
        ctx,
        clampedMidi,
        durationSec,
        clampedVel,
        startAt,
        effectiveSustain,
        outputBus
      );
    }

    if (blankMic) {
      const delayMs = Math.round(Math.max(0, startAt - ctx.currentTime) * 1000);
      this.markAudioOutput(
        delayMs + computeBlankMicDurationMs(clampedMidi, durationSec, effectiveSustain)
      );
    }
  }

  private playSampledNote(
    ctx: AudioContext,
    sample: DecodedSample,
    midi: number,
    durationSec: number,
    velocity: number,
    startAt: number,
    sustainScale = 1,
    outputBus: AudioNode = this.pianoBus!
  ) {
    if (!outputBus) return;

    const source = ctx.createBufferSource();
    source.buffer = sample.buffer;
    const playbackRate = computePlaybackRate(midi, sample.midi);
    source.playbackRate.setValueAtTime(playbackRate, startAt);

    // Velocity-to-timbre filter: soft touches are velvety, forte hits ring with concert brilliance
    const freq = midiToFrequency(midi);
    const toneFilter = ctx.createBiquadFilter();
    toneFilter.type = 'lowpass';
    toneFilter.Q.setValueAtTime(0.55, startAt);
    const velCutoff = Math.min(18500, Math.max(1800, 2200 + Math.pow(velocity, 1.25) * 15500));
    toneFilter.frequency.setValueAtTime(velCutoff, startAt);

    // Acoustic amplitude envelope: clean attack -> responsive hold (staccato or pedal) -> damper release
    const noteGain = ctx.createGain();
    const targetGain = Math.pow(velocity, 1.2) * 0.98;
    const holdSec = Math.max(0.05, durationSec);
    const releaseSec = computeDamperReleaseSec(midi) * sustainScale;
    const releaseStart = startAt + holdSec;
    const stopAt = releaseStart + releaseSec + 0.04;

    noteGain.gain.setValueAtTime(0.0001, startAt);
    noteGain.gain.linearRampToValueAtTime(targetGain, startAt + 0.003);
    // Keep full natural recorded decay of the Yamaha C5 string during hold
    noteGain.gain.setValueAtTime(targetGain, releaseStart);
    noteGain.gain.exponentialRampToValueAtTime(0.0004, releaseStart + releaseSec);

    // Felt damper absorbs upper harmonics faster than the fundamental on key release
    const dampedCutoff = Math.min(velCutoff, Math.max(700, freq * 2.8));
    toneFilter.frequency.setValueAtTime(velCutoff, releaseStart);
    toneFilter.frequency.exponentialRampToValueAtTime(dampedCutoff, releaseStart + releaseSec);

    // Subtle pianist-perspective stereo pan (bass slightly left, treble slightly right)
    source.connect(toneFilter);
    toneFilter.connect(noteGain);

    let panner: StereoPannerNode | null = null;
    if (typeof ctx.createStereoPanner === 'function') {
      panner = ctx.createStereoPanner();
      panner.pan.setValueAtTime(computePianoPan(midi), startAt);
      noteGain.connect(panner);
      panner.connect(outputBus);
    } else {
      noteGain.connect(outputBus);
    }

    const disconnectAll = () => {
      try {
        source.disconnect();
        toneFilter.disconnect();
        noteGain.disconnect();
        panner?.disconnect();
      } catch {
        // ignore
      }
    };

    const estimateGainAt = (t: number): number => {
      if (t <= startAt) return 0.0004;
      if (t < startAt + 0.003) {
        return Math.max(0.0004, targetGain * ((t - startAt) / 0.003));
      }
      if (t <= releaseStart) return targetGain;
      const frac = Math.min(1, (t - releaseStart) / Math.max(0.001, releaseSec));
      return Math.max(0.0004, targetGain * Math.pow(0.0004 / Math.max(0.0005, targetGain), frac));
    };

    let stopped = false;
    const voice: ActiveVoice = {
      midi,
      startedAt: startAt,
      stopEarly: (fadeSec = 0.045, atTime?: number) => {
        if (stopped) return;
        stopped = true;
        const now = ctx.currentTime;
        const t = atTime !== undefined ? Math.max(now, atTime) : now;
        try {
          if (startAt >= t - 0.002) {
            // Not started yet (or starting right now): silence cleanly before start
            noteGain.gain.cancelScheduledValues(0);
            noteGain.gain.setValueAtTime(0.0001, now);
            source.stop(Math.max(now, startAt));
            return;
          }
          const level = t <= now + 0.005 ? Math.max(0.0004, noteGain.gain.value || estimateGainAt(t)) : estimateGainAt(t);
          noteGain.gain.cancelScheduledValues(t);
          noteGain.gain.setValueAtTime(level, t);
          noteGain.gain.exponentialRampToValueAtTime(0.0003, t + fadeSec);
          source.stop(t + fadeSec + 0.015);
        } catch {
          // Already stopped
        }
      },
      cancelIfFuture: (fromTime: number) => {
        if (stopped || startAt < fromTime) return false;
        stopped = true;
        const stopAtTime = Math.max(ctx.currentTime, startAt);
        try {
          noteGain.gain.cancelScheduledValues(0);
          noteGain.gain.setValueAtTime(0.0001, ctx.currentTime);
          source.stop(stopAtTime);
        } catch {
          // ignore
        }
        disconnectAll();
        return true;
      }
    };

    source.onended = () => {
      stopped = true;
      this.removeVoice(voice);
      disconnectAll();
    };

    this.registerVoice(voice);

    const maxPlayable = Math.max(
      0.1,
      (sample.buffer.duration - sample.attackOffsetSec) / playbackRate
    );
    const actualStop = Math.min(stopAt, startAt + maxPlayable);
    source.start(startAt, sample.attackOffsetSec);
    source.stop(actualStop);
  }

  private getNoiseBuffer(ctx: AudioContext): AudioBuffer {
    if (this.noiseBuffer && this.noiseBuffer.sampleRate === ctx.sampleRate) {
      return this.noiseBuffer;
    }
    const len = Math.floor(ctx.sampleRate * 0.06);
    const buf = ctx.createBuffer(1, len, ctx.sampleRate);
    const data = buf.getChannelData(0);
    for (let i = 0; i < len; i++) {
      data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (ctx.sampleRate * 0.009));
    }
    this.noiseBuffer = buf;
    return buf;
  }

  /**
   * Upgraded acoustic-piano physical-modeling fallback (only heard if played during the first
   * ~200ms before Salamander Grand Piano samples finish decoding).
   * Features stretched inharmonic partials, dual-detuned unison strings, and felt hammer thump.
   */
  private playAcousticSynthFallback(
    ctx: AudioContext,
    midi: number,
    durationSec: number,
    velocity: number,
    startAt: number,
    sustainScale = 1,
    outputBus: AudioNode = this.pianoBus!
  ) {
    if (!outputBus) return;

    const freq = midiToFrequency(midi);
    const holdSec = Math.max(0.05, durationSec);
    const releaseSec = computeDamperReleaseSec(midi) * sustainScale;
    const releaseStart = startAt + holdSec;
    const stopAt = releaseStart + releaseSec + 0.06;

    const noteGain = ctx.createGain();
    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    const brightCutoff = Math.min(9000, freq * (3.5 + velocity * 5.5));
    filter.frequency.setValueAtTime(brightCutoff, startAt);
    filter.frequency.exponentialRampToValueAtTime(
      Math.max(420, freq * 2.2),
      startAt + holdSec * 0.85
    );
    filter.frequency.exponentialRampToValueAtTime(
      Math.max(300, freq * 1.4),
      releaseStart + releaseSec
    );

    // Piano string stiffness inharmonicity factor B
    const B = midi < 48 ? 0.00018 : midi < 72 ? 0.00038 : 0.00075;
    const partials: Array<{ n: number; amp: number; detuneCents?: number }> = [
      { n: 1, amp: 0.52, detuneCents: -0.7 },
      { n: 1, amp: 0.5, detuneCents: 0.7 },
      { n: 2, amp: 0.34 },
      { n: 3, amp: 0.16 },
      { n: 4, amp: 0.085 },
      { n: 5, amp: 0.042 },
      { n: 6, amp: 0.02 }
    ];

    const oscs: OscillatorNode[] = [];
    const partialGains: GainNode[] = [];
    for (const p of partials) {
      const partialFreq = p.n * freq * Math.sqrt(1 + B * p.n * p.n);
      if (partialFreq >= ctx.sampleRate * 0.45) continue;
      const osc = ctx.createOscillator();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(partialFreq, startAt);
      if (p.detuneCents) {
        osc.detune.setValueAtTime(p.detuneCents, startAt);
      }
      const g = ctx.createGain();
      // Higher partials decay noticeably faster than the fundamental on real piano strings
      const partialDecay = Math.max(0.18, (holdSec + releaseSec) / Math.pow(p.n, 0.72));
      g.gain.setValueAtTime(p.amp, startAt);
      g.gain.exponentialRampToValueAtTime(0.0005, startAt + partialDecay);
      osc.connect(g);
      g.connect(filter);
      osc.start(startAt);
      osc.stop(stopAt);
      oscs.push(osc);
      partialGains.push(g);
    }

    // Soft felt hammer transient
    const hammer = ctx.createBufferSource();
    hammer.buffer = this.getNoiseBuffer(ctx);
    const hammerFilter = ctx.createBiquadFilter();
    hammerFilter.type = 'bandpass';
    hammerFilter.frequency.setValueAtTime(Math.min(3200, Math.max(600, freq * 3.2)), startAt);
    hammerFilter.Q.setValueAtTime(1.4, startAt);
    const hammerGain = ctx.createGain();
    hammerGain.gain.setValueAtTime(0.16 * velocity, startAt);
    hammerGain.gain.exponentialRampToValueAtTime(0.0005, startAt + 0.032);
    hammer.connect(hammerFilter);
    hammerFilter.connect(hammerGain);
    hammerGain.connect(noteGain);
    hammer.start(startAt);
    hammer.stop(startAt + 0.05);

    // Two-stage acoustic piano envelope (prompt attack -> warm body decay -> damper release)
    const peak = Math.pow(velocity, 1.3) * 0.56;
    noteGain.gain.setValueAtTime(0.0001, startAt);
    noteGain.gain.linearRampToValueAtTime(peak, startAt + 0.005);
    noteGain.gain.exponentialRampToValueAtTime(peak * 0.52, startAt + Math.min(0.16, holdSec * 0.6));
    noteGain.gain.exponentialRampToValueAtTime(peak * 0.34, releaseStart);
    noteGain.gain.exponentialRampToValueAtTime(0.0004, releaseStart + releaseSec);

    filter.connect(noteGain);
    let panner: StereoPannerNode | null = null;
    if (typeof ctx.createStereoPanner === 'function') {
      panner = ctx.createStereoPanner();
      panner.pan.setValueAtTime(computePianoPan(midi), startAt);
      noteGain.connect(panner);
      panner.connect(outputBus);
    } else {
      noteGain.connect(outputBus);
    }

    const disconnectAll = () => {
      try {
        for (const osc of oscs) osc.disconnect();
        for (const g of partialGains) g.disconnect();
        hammer.disconnect();
        hammerFilter.disconnect();
        hammerGain.disconnect();
        filter.disconnect();
        noteGain.disconnect();
        panner?.disconnect();
      } catch {
        // ignore
      }
    };

    let stopped = false;
    const voice: ActiveVoice = {
      midi,
      startedAt: startAt,
      stopEarly: (fadeSec = 0.045, atTime?: number) => {
        if (stopped) return;
        stopped = true;
        const now = ctx.currentTime;
        const t = atTime !== undefined ? Math.max(now, atTime) : now;
        try {
          if (startAt >= t - 0.002) {
            noteGain.gain.cancelScheduledValues(0);
            noteGain.gain.setValueAtTime(0.0001, now);
            const stopT = Math.max(now, startAt);
            for (const osc of oscs) osc.stop(stopT);
            hammer.stop(stopT);
            return;
          }
          const level = t <= now + 0.005 ? Math.max(0.0004, noteGain.gain.value || peak * 0.34) : Math.max(0.0004, peak * 0.34);
          noteGain.gain.cancelScheduledValues(t);
          noteGain.gain.setValueAtTime(level, t);
          noteGain.gain.exponentialRampToValueAtTime(0.0003, t + fadeSec);
          for (const osc of oscs) {
            osc.stop(t + fadeSec + 0.015);
          }
        } catch {
          // ignore
        }
      },
      cancelIfFuture: (fromTime: number) => {
        if (stopped || startAt < fromTime) return false;
        stopped = true;
        const stopAtTime = Math.max(ctx.currentTime, startAt);
        try {
          noteGain.gain.cancelScheduledValues(0);
          noteGain.gain.setValueAtTime(0.0001, ctx.currentTime);
          for (const osc of oscs) osc.stop(stopAtTime);
          hammer.stop(stopAtTime);
        } catch {
          // ignore
        }
        disconnectAll();
        return true;
      }
    };

    if (oscs.length > 0) {
      oscs[0].onended = () => {
        stopped = true;
        this.removeVoice(voice);
        disconnectAll();
      };
    }
    this.registerVoice(voice);
  }

  /**
   * Play a piano chord with natural pianist micro-voicing (subtle 0-12ms roll, top-note clarity,
   * concert sustain-pedal bloom on pedaled/bass notes, and crisp staccato when requested).
   */
  public playChord(
    midis: number[],
    durationSec = 0.9,
    velocity = 0.72,
    blankMic = false,
    expr?: { pedal?: boolean; staccato?: boolean; barDurSec?: number; startAt?: number }
  ) {
    if (midis.length === 0) return;

    const isPedal = Boolean(expr?.pedal);
    const isStaccato = Boolean(expr?.staccato) && !isPedal;
    const barDurSec = expr?.barDurSec ?? durationSec;
    const baseStartAt = expr?.startAt;

    if (midis.length === 1) {
      const m = midis[0];
      const isBass = m < 57;
      const noteDur = isStaccato
        ? Math.max(0.05, durationSec * 0.52)
        : isPedal
          ? Math.max(durationSec * 1.15, isBass ? barDurSec * 0.94 : durationSec * 1.15)
          : durationSec;
      const sustainScale = isStaccato ? 0.52 : isPedal ? 1.85 : 1.05;
      this.playNote(m, noteDur, velocity, blankMic, 0, sustainScale, baseStartAt);
      return;
    }

    const sorted = [...midis].sort((a, b) => a - b);
    const baseVel = velocity / Math.pow(sorted.length, 0.28);

    sorted.forEach((m, idx) => {
      // Concert pianist voicing: melody note on top sings clearly, warm bass anchor, subtle natural roll
      const isTop = idx === sorted.length - 1;
      const isBass = m < 57;
      const voiceVel = Math.min(
        1,
        baseVel * (isTop ? 1.1 : isBass ? 0.92 : 0.96)
      );
      const microRollSec = idx * (isStaccato ? 0.0025 : 0.0055);
      const noteDur = isStaccato
        ? Math.max(0.05, durationSec * 0.52)
        : isPedal
          ? isBass
            ? Math.max(durationSec * 1.25, barDurSec * 0.94)
            : Math.max(durationSec * 1.12, barDurSec * 0.72)
          : durationSec;
      const sustainScale = isStaccato ? 0.52 : isPedal ? (isBass ? 1.95 : 1.7) : 1.05;
      const voiceStartAt = baseStartAt !== undefined ? baseStartAt + microRollSec : undefined;
      this.playNote(m, noteDur, voiceVel, blankMic, microRollSec, sustainScale, voiceStartAt);
    });
  }

  /**
   * Ultra-short high-frequency percussive metronome tick (> 3500 Hz, ~12 ms, zero pitch glide)
   * so tablet-speaker metronome clicks sit cleanly above the piano/voice-glide tracking band
   * (<= 2400 Hz) and never poison chord/pitch detection in Rhythm mode.
   */
  public playMetronomeClick(accent = false, startAtOverride?: number) {
    const ctx = this.ensureContext();
    if (!this.masterGain) return;
    const now =
      startAtOverride !== undefined
        ? Math.max(ctx.currentTime, startAtOverride)
        : ctx.currentTime;
    const freq = accent ? METRONOME_ACCENT_FREQ_HZ : METRONOME_BEAT_FREQ_HZ;
    const clickDur = METRONOME_CLICK_DURATION_SEC;

    // 1. Crisp fixed-frequency high-band click transient (no descending pitch glide!)
    const osc = ctx.createOscillator();
    const oscGain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, now);

    oscGain.gain.setValueAtTime(0.0001, now);
    oscGain.gain.linearRampToValueAtTime(accent ? 0.16 : 0.1, now + 0.0015);
    oscGain.gain.exponentialRampToValueAtTime(0.0006, now + clickDur);

    osc.connect(oscGain);
    oscGain.connect(this.masterGain);
    osc.start(now);
    osc.stop(now + clickDur + 0.004);

    // 2. Band-passed (> 3.8 kHz) percussive wood-tick transient for natural clarity
    let noise: AudioBufferSourceNode | null = null;
    let bp: BiquadFilterNode | null = null;
    let nGain: GainNode | null = null;
    try {
      noise = ctx.createBufferSource();
      noise.buffer = this.getNoiseBuffer(ctx);
      bp = ctx.createBiquadFilter();
      bp.type = 'bandpass';
      bp.frequency.setValueAtTime(accent ? 4900 : 4100, now);
      bp.Q.setValueAtTime(3.2, now);
      nGain = ctx.createGain();
      nGain.gain.setValueAtTime(accent ? 0.18 : 0.11, now);
      nGain.gain.exponentialRampToValueAtTime(0.0006, now + clickDur);
      noise.connect(bp);
      bp.connect(nGain);
      nGain.connect(this.masterGain);
      noise.start(now);
      noise.stop(now + clickDur + 0.004);
    } catch {
      noise = null;
      bp = null;
      nGain = null;
    }

    const cleanupOsc = () => {
      try {
        osc.disconnect();
        oscGain.disconnect();
      } catch {
        // ignore
      }
    };
    const cleanupNoise = () => {
      try {
        noise?.disconnect();
        bp?.disconnect();
        nGain?.disconnect();
      } catch {
        // ignore
      }
    };

    const clickHandle: ScheduledClick = {
      startedAt: now,
      cancel: () => {
        const cur = ctx.currentTime;
        const stopAt = Math.max(cur, now);
        try {
          oscGain.gain.cancelScheduledValues(0);
          oscGain.gain.setValueAtTime(0.0001, cur);
          osc.stop(stopAt);
        } catch {
          // ignore
        }
        if (noise && nGain) {
          try {
            nGain.gain.cancelScheduledValues(0);
            nGain.gain.setValueAtTime(0.0001, cur);
            noise.stop(stopAt);
          } catch {
            // ignore
          }
        }
        cleanupOsc();
        cleanupNoise();
      }
    };

    if (now > ctx.currentTime + 0.002) {
      this.scheduledClicks.push(clickHandle);
    }

    osc.onended = () => {
      const idx = this.scheduledClicks.indexOf(clickHandle);
      if (idx !== -1) this.scheduledClicks.splice(idx, 1);
      cleanupOsc();
    };
    if (noise) {
      noise.onended = cleanupNoise;
    }
  }

  /**
   * Very gentle sparkle sound when hitting a note in live play.
   * Strictly > 2500 Hz (above detectPitch maxFreq 2200 Hz), <= 140 ms, soft gain,
   * and NO blankMic so it never interrupts real-piano pitch tracking.
   */
  public playSuccessSparkle(streak = 1, enabled = true) {
    if (!enabled) return;
    const ctx = this.ensureContext();
    if (!this.masterGain) return;
    const now = ctx.currentTime;

    // Gentle upward shimmer with streak, always staying in 2637 Hz .. 3520 Hz range
    const streakStep = Math.min(6, Math.max(0, streak - 1));
    const startFreq = 2637 + streakStep * 85; // E7 upward (>2500 Hz)
    const endFreq = Math.min(3951, startFreq * 1.18);

    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(startFreq, now);
    osc.frequency.exponentialRampToValueAtTime(endFreq, now + 0.085);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(0.1, now + 0.008);
    gain.gain.exponentialRampToValueAtTime(0.0008, now + 0.115);

    osc.connect(gain);
    gain.connect(this.masterGain);
    osc.start(now);
    osc.stop(now + 0.125);

    // Extra tiny crystalline ping on streak milestones (x5, x10, x15...), still >3100 Hz & <=140ms total
    if (streak >= 5 && streak % 5 === 0) {
      const osc2 = ctx.createOscillator();
      const gain2 = ctx.createGain();
      osc2.type = 'sine';
      osc2.frequency.setValueAtTime(3136, now + 0.055); // G7
      osc2.frequency.exponentialRampToValueAtTime(3951, now + 0.13); // B7

      gain2.gain.setValueAtTime(0.0001, now + 0.055);
      gain2.gain.linearRampToValueAtTime(0.085, now + 0.065);
      gain2.gain.exponentialRampToValueAtTime(0.0008, now + 0.138);

      osc2.connect(gain2);
      gain2.connect(this.masterGain);
      osc2.start(now + 0.055);
      osc2.stop(now + 0.14);
    }
  }

  /**
   * Ascending bell ding synchronized with sequential star pops in CelebrationOverlay.
   * NOTE: Call only outside active microphone note listening.
   */
  public playStarDing(star: 1 | 2 | 3, enabled = true) {
    if (!enabled) return;
    const ctx = this.ensureContext();
    if (!this.masterGain) return;
    const now = ctx.currentTime;

    const baseFreqs: Record<1 | 2 | 3, number> = {
      1: 1046.5, // C6
      2: 1318.5, // E6
      3: 1568.0 // G6
    };
    const freq = baseFreqs[star];

    const osc = ctx.createOscillator();
    const harmonic = ctx.createOscillator();
    const gain = ctx.createGain();
    const hGain = ctx.createGain();

    osc.type = 'triangle';
    osc.frequency.setValueAtTime(freq, now);

    harmonic.type = 'sine';
    harmonic.frequency.setValueAtTime(freq * 2, now);
    hGain.gain.value = star === 3 ? 0.28 : 0.18;

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(0.24, now + 0.01);
    gain.gain.exponentialRampToValueAtTime(0.0008, now + (star === 3 ? 0.55 : 0.38));

    osc.connect(gain);
    harmonic.connect(hGain);
    hGain.connect(gain);
    gain.connect(this.masterGain);

    osc.start(now);
    harmonic.start(now);
    osc.stop(now + 0.58);
    harmonic.stop(now + 0.58);
  }

  /**
   * Cheerful two-note chime for earning Pescaditos (coins).
   * NOTE: Call only outside active microphone note listening.
   */
  public playCoinChime(enabled = true) {
    if (!enabled) return;
    const ctx = this.ensureContext();
    if (!this.masterGain) return;
    const now = ctx.currentTime;

    const tones = [
      { freq: 987.77, start: 0, dur: 0.11 }, // B5
      { freq: 1318.51, start: 0.085, dur: 0.24 } // E6
    ];

    for (const t of tones) {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(t.freq, now + t.start);

      gain.gain.setValueAtTime(0.0001, now + t.start);
      gain.gain.linearRampToValueAtTime(0.2, now + t.start + 0.008);
      gain.gain.exponentialRampToValueAtTime(0.0008, now + t.start + t.dur);

      osc.connect(gain);
      gain.connect(this.masterGain);
      osc.start(now + t.start);
      osc.stop(now + t.start + t.dur + 0.02);
    }
  }

  /**
   * Magical ascending sparkle flourish when adopting a cat or unlocking a reward.
   * NOTE: Call only outside active microphone note listening.
   */
  public playUnlockSparkle(enabled = true) {
    if (!enabled) return;
    const notes = [79, 83, 86, 91, 95]; // G5 B5 D6 G6 B6
    notes.forEach((midi, idx) => {
      this.scheduleFestive(() => {
        this.playNote(midi, 0.42, 0.42, false);
      }, idx * 55);
    });
  }

  /**
   * Cute 100% Web Audio synthesized cat meow-chime or cozy purr (zero external MP3s).
   * Marks audio output duration so the microphone listener briefly blanks self-sound
   * if petted while the mic is active (e.g. in FreePlayStage).
   */
  public playCatPurrOrMeow(kind: 'meow' | 'purr' = 'meow', enabled = true) {
    if (!enabled) return;
    const ctx = this.ensureContext();
    if (!this.masterGain) return;
    this.markAudioOutput(kind === 'purr' ? 520 : 380);
    const now = ctx.currentTime;

    if (kind === 'purr') {
      const carrier = ctx.createOscillator();
      const lfo = ctx.createOscillator();
      const lfoDepth = ctx.createGain();
      const purrGain = ctx.createGain();
      const filter = ctx.createBiquadFilter();

      carrier.type = 'sine';
      carrier.frequency.setValueAtTime(112, now);

      lfo.type = 'sine';
      lfo.frequency.setValueAtTime(24, now);
      lfoDepth.gain.value = 0.065;

      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(320, now);

      purrGain.gain.setValueAtTime(0.0001, now);
      purrGain.gain.linearRampToValueAtTime(0.14, now + 0.08);
      purrGain.gain.setValueAtTime(0.14, now + 0.3);
      purrGain.gain.exponentialRampToValueAtTime(0.0008, now + 0.46);

      lfo.connect(lfoDepth);
      lfoDepth.connect(purrGain.gain);

      carrier.connect(filter);
      filter.connect(purrGain);
      purrGain.connect(this.masterGain);

      carrier.start(now);
      lfo.start(now);
      carrier.stop(now + 0.48);
      lfo.stop(now + 0.48);
      return;
    }

    // Sweet musical kitten "meow-chime" with smooth pitch contour + formant filter
    const osc = ctx.createOscillator();
    const overtone = ctx.createOscillator();
    const overtoneGain = ctx.createGain();
    const formant = ctx.createBiquadFilter();
    const env = ctx.createGain();

    osc.type = 'triangle';
    osc.frequency.setValueAtTime(640, now);
    osc.frequency.exponentialRampToValueAtTime(980, now + 0.11);
    osc.frequency.exponentialRampToValueAtTime(760, now + 0.27);

    overtone.type = 'sine';
    overtone.frequency.setValueAtTime(1280, now);
    overtone.frequency.exponentialRampToValueAtTime(1960, now + 0.11);
    overtone.frequency.exponentialRampToValueAtTime(1520, now + 0.27);
    overtoneGain.gain.value = 0.22;

    formant.type = 'bandpass';
    formant.frequency.setValueAtTime(1250, now);
    formant.Q.value = 1.6;

    env.gain.setValueAtTime(0.0001, now);
    env.gain.linearRampToValueAtTime(0.26, now + 0.04);
    env.gain.exponentialRampToValueAtTime(0.16, now + 0.16);
    env.gain.exponentialRampToValueAtTime(0.0008, now + 0.3);

    osc.connect(formant);
    overtone.connect(overtoneGain);
    overtoneGain.connect(formant);
    formant.connect(env);
    env.connect(this.masterGain);

    osc.start(now);
    overtone.start(now);
    osc.stop(now + 0.32);
    overtone.stop(now + 0.32);
  }

  /**
   * Celebratory arpeggio fanfare scaled to 1, 2, or 3 stars when Olivia finishes a lesson!
   * NOTE: Call only outside active microphone note listening.
   */
  public playCelebrationFanfare(stars: 1 | 2 | 3 = 3, enabled = true) {
    if (!enabled) return;
    this.stopFestiveEffects();

    if (stars === 1) {
      // Warm, encouraging cadence
      const notes = [60, 64, 67, 72]; // C4 E4 G4 C5
      notes.forEach((m, idx) => {
        this.scheduleFestive(() => {
          this.playNote(m, idx === notes.length - 1 ? 0.75 : 0.45, 0.5, false);
        }, idx * 110);
      });
      return;
    }

    if (stars === 2) {
      // Bright fanfare with resolving chord
      const notes = [60, 64, 67, 72, 76]; // C4 E4 G4 C5 E5
      notes.forEach((m, idx) => {
        this.scheduleFestive(() => {
          this.playNote(m, 0.52, 0.55, false);
        }, idx * 90);
      });
      this.scheduleFestive(() => {
        this.playChord([60, 64, 67, 72], 0.9, 0.55, false);
      }, 480);
      return;
    }

    // 3 stars: Grand festive fanfare + bright chord + crystal bells + cute meow-chime!
    const notes = [60, 64, 67, 71, 72, 76, 79]; // C4 E4 G4 B4 C5 E5 G5
    notes.forEach((m, idx) => {
      this.scheduleFestive(() => {
        this.playNote(m, 0.55, 0.56, false);
      }, idx * 78);
    });
    this.scheduleFestive(() => {
      this.playChord([60, 64, 67, 72, 76], 1.05, 0.62, false);
      this.playStarDing(3, true);
    }, 570);
    this.scheduleFestive(() => {
      this.playCatPurrOrMeow('meow', true);
    }, 920);
  }
}

export const pianoSynth = new PianoSynthEngine();
