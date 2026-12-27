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
const MAX_POLYPHONY = 32;

interface DecodedSample {
  midi: number;
  buffer: AudioBuffer;
  attackOffsetSec: number;
}

interface ActiveVoice {
  midi: number;
  startedAt: number;
  stopEarly: (fadeSec?: number) => void;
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
 * Build a warm stereo wooden-room / piano-soundboard impulse response for subtle acoustic space.
 */
function createAcousticRoomImpulse(ctx: AudioContext, durationSec = 1.25): AudioBuffer {
  const sampleRate = ctx.sampleRate;
  const length = Math.floor(sampleRate * durationSec);
  const impulse = ctx.createBuffer(2, length, sampleRate);

  const preDelaySamples = Math.floor(sampleRate * 0.008);
  const earlyReflections = [
    { ms: 12, gain: 0.34, pan: -0.25 },
    { ms: 19, gain: 0.28, pan: 0.3 },
    { ms: 29, gain: 0.22, pan: -0.35 },
    { ms: 41, gain: 0.16, pan: 0.22 },
    { ms: 56, gain: 0.11, pan: -0.15 }
  ];

  // Deterministic PRNG so reverb sounds identical and clean every session
  let seed = 0x51a90c5;
  const nextRand = () => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return (seed / 0xffffffff) * 2 - 1;
  };

  for (let ch = 0; ch < 2; ch++) {
    const out = impulse.getChannelData(ch);

    // Subtle early wooden-room reflections
    for (const tap of earlyReflections) {
      const idx = Math.floor((tap.ms / 1000) * sampleRate);
      if (idx < length) {
        const chWeight = ch === 0 ? 1 - Math.max(0, tap.pan) : 1 + Math.min(0, tap.pan);
        out[idx] += tap.gain * chWeight * 0.45;
      }
    }

    // Warm low-passed diffuse tail (exponential decay, progressively darker like wood/carpet)
    let lpState = 0;
    for (let i = preDelaySamples; i < length; i++) {
      const t = (i - preDelaySamples) / (length - preDelaySamples);
      const decay = Math.pow(1 - t, 3.1) * Math.exp(-3.4 * t);
      const white = nextRand();
      // Gently darken as tail decays so it never sounds metallic or hissy
      const cutoffAlpha = 0.28 - 0.16 * t;
      lpState = lpState + cutoffAlpha * (white - lpState);
      out[i] += lpState * decay * 0.24;
    }
  }

  return impulse;
}

/**
 * Real Acoustic Grand Piano Engine (Salamander Yamaha C5 Samples)
 * + Acoustic Room Reverb + Velocity Timbre Modeling + Stereo Key Panning
 * + Upgraded Physical-Modeling Fallback (used only in the first milliseconds before samples finish loading)
 * + Crisp Metronome + Kid-Friendly Feedback Chimes.
 *
 * Carefully designed for iPad Safari:
 * - Supports webkitAudioContext fallback & legacy decodeAudioData callbacks
 * - Prefetches real samples in priority order (middle teaching octaves first)
 * - Unlocks AudioContext cleanly inside any touch/click gesture
 * - Tracks `lastOutputTime` so the microphone listener can briefly blank self-sound
 */
class PianoSynthEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private pianoBus: GainNode | null = null;
  private lastOutputUntil = 0;

  private rawBuffers = new Map<number, ArrayBuffer>();
  private decodedSamples = new Map<number, DecodedSample>();
  private fetchStarted = false;
  private decodingMidis = new Set<number>();
  private sampleByMidi = new Map<number, PianoSampleDef>();

  private activeVoicesByMidi = new Map<number, ActiveVoice>();
  private activeVoiceOrder: ActiveVoice[] = [];
  private noiseBuffer: AudioBuffer | null = null;

  constructor() {
    for (const def of PIANO_SAMPLE_DEFS) {
      this.sampleByMidi.set(def.midi, def);
    }

    // Start non-blocking background prefetch of real Yamaha C5 samples in the browser
    if (typeof window !== 'undefined' && typeof fetch === 'function') {
      // Defer slightly so first render isn't delayed
      setTimeout(() => {
        this.prefetchAllSamples();
      }, 60);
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
      compressor.threshold.setValueAtTime(-12, this.ctx.currentTime);
      compressor.knee.setValueAtTime(18, this.ctx.currentTime);
      compressor.ratio.setValueAtTime(3.2, this.ctx.currentTime);
      compressor.attack.setValueAtTime(0.004, this.ctx.currentTime);
      compressor.release.setValueAtTime(0.18, this.ctx.currentTime);

      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = 0.88;

      compressor.connect(this.masterGain);
      this.masterGain.connect(this.ctx.destination);

      // Piano acoustic bus: subtle warmth EQ + dry/reverb blend
      this.pianoBus = this.ctx.createGain();
      this.pianoBus.gain.value = 1.0;

      // Subtle soundboard warmth shelf (+1.8 dB around 220 Hz)
      const warmthShelf = this.ctx.createBiquadFilter();
      warmthShelf.type = 'lowshelf';
      warmthShelf.frequency.setValueAtTime(220, this.ctx.currentTime);
      warmthShelf.gain.setValueAtTime(1.8, this.ctx.currentTime);

      // Dry path
      const dryGain = this.ctx.createGain();
      dryGain.gain.value = 0.96;

      this.pianoBus.connect(warmthShelf);
      warmthShelf.connect(dryGain);
      dryGain.connect(compressor);

      // Subtle acoustic concert-room reverb send
      try {
        const convolver = this.ctx.createConvolver();
        convolver.buffer = createAcousticRoomImpulse(this.ctx, 1.25);

        const reverbTone = this.ctx.createBiquadFilter();
        reverbTone.type = 'lowpass';
        reverbTone.frequency.setValueAtTime(3400, this.ctx.currentTime);

        const wetGain = this.ctx.createGain();
        wetGain.gain.value = 0.2;

        warmthShelf.connect(convolver);
        convolver.connect(reverbTone);
        reverbTone.connect(wetGain);
        wetGain.connect(compressor);
      } catch {
        // Fallback cleanly to dry path if ConvolverNode is unavailable
      }
    }

    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }

    // Ensure samples are fetched and decoded into this AudioContext
    this.prefetchAllSamples();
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
            void this.decodeSingleMidi(midi);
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
    for (const midi of PRIORITY_LOAD_ORDER) {
      if (this.rawBuffers.has(midi) && !this.decodedSamples.has(midi)) {
        void this.decodeSingleMidi(midi);
      }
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
    // Gently damp any previous ringing instance of the exact same key (like a real damper resetting)
    const prevSame = this.activeVoicesByMidi.get(voice.midi);
    if (prevSame) {
      prevSame.stopEarly(0.045);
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
    velocity = 0.65,
    blankMic = false,
    startDelaySec = 0
  ) {
    const ctx = this.ensureContext();
    if (!this.pianoBus) return;

    const clampedMidi = Math.max(21, Math.min(108, Math.round(midi)));
    const clampedVel = Math.max(0.05, Math.min(1, velocity));
    const startAt = ctx.currentTime + Math.max(0, startDelaySec);

    const nearestMidi = findNearestSampleMidi(clampedMidi, this.decodedSamples.keys(), 7);
    const sample = nearestMidi !== null ? this.decodedSamples.get(nearestMidi) : undefined;

    if (sample) {
      this.playSampledNote(ctx, sample, clampedMidi, durationSec, clampedVel, startAt);
    } else {
      this.playAcousticSynthFallback(ctx, clampedMidi, durationSec, clampedVel, startAt);
    }

    if (blankMic) {
      this.markAudioOutput(Math.min(500, durationSec * 1000));
    }
  }

  private playSampledNote(
    ctx: AudioContext,
    sample: DecodedSample,
    midi: number,
    durationSec: number,
    velocity: number,
    startAt: number
  ) {
    if (!this.pianoBus) return;

    const source = ctx.createBufferSource();
    source.buffer = sample.buffer;
    const playbackRate = computePlaybackRate(midi, sample.midi);
    source.playbackRate.setValueAtTime(playbackRate, startAt);

    // Velocity-to-timbre filter: soft touches are warmer/darker, strong hits are bright & open
    const freq = midiToFrequency(midi);
    const toneFilter = ctx.createBiquadFilter();
    toneFilter.type = 'lowpass';
    toneFilter.Q.setValueAtTime(0.55, startAt);
    const velCutoff = Math.min(17500, Math.max(1400, 1800 + Math.pow(velocity, 1.45) * 14000));
    toneFilter.frequency.setValueAtTime(velCutoff, startAt);

    // Acoustic amplitude envelope: clean attack -> natural hold -> realistic felt-damper release
    const noteGain = ctx.createGain();
    const targetGain = Math.pow(velocity, 1.35) * 0.92;
    const holdSec = Math.max(0.32, durationSec);
    const releaseSec = computeDamperReleaseSec(midi);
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

    if (typeof ctx.createStereoPanner === 'function') {
      const panner = ctx.createStereoPanner();
      panner.pan.setValueAtTime(computePianoPan(midi), startAt);
      noteGain.connect(panner);
      panner.connect(this.pianoBus);
    } else {
      noteGain.connect(this.pianoBus);
    }

    let stopped = false;
    const voice: ActiveVoice = {
      midi,
      startedAt: startAt,
      stopEarly: (fadeSec = 0.045) => {
        if (stopped) return;
        stopped = true;
        const t = Math.max(ctx.currentTime, startAt);
        try {
          noteGain.gain.cancelScheduledValues(t);
          noteGain.gain.setValueAtTime(Math.max(0.0004, noteGain.gain.value), t);
          noteGain.gain.exponentialRampToValueAtTime(0.0003, t + fadeSec);
          source.stop(t + fadeSec + 0.015);
        } catch {
          // Already stopped
        }
      }
    };

    source.onended = () => {
      stopped = true;
      this.removeVoice(voice);
      try {
        source.disconnect();
        toneFilter.disconnect();
        noteGain.disconnect();
      } catch {
        // ignore
      }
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
    startAt: number
  ) {
    if (!this.pianoBus) return;

    const freq = midiToFrequency(midi);
    const holdSec = Math.max(0.32, durationSec);
    const releaseSec = computeDamperReleaseSec(midi);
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
    noteGain.gain.exponentialRampToValueAtTime(peak * 0.52, startAt + 0.16);
    noteGain.gain.exponentialRampToValueAtTime(peak * 0.34, releaseStart);
    noteGain.gain.exponentialRampToValueAtTime(0.0004, releaseStart + releaseSec);

    filter.connect(noteGain);
    if (typeof ctx.createStereoPanner === 'function') {
      const panner = ctx.createStereoPanner();
      panner.pan.setValueAtTime(computePianoPan(midi), startAt);
      noteGain.connect(panner);
      panner.connect(this.pianoBus);
    } else {
      noteGain.connect(this.pianoBus);
    }

    let stopped = false;
    const voice: ActiveVoice = {
      midi,
      startedAt: startAt,
      stopEarly: (fadeSec = 0.045) => {
        if (stopped) return;
        stopped = true;
        const t = ctx.currentTime;
        try {
          noteGain.gain.cancelScheduledValues(t);
          noteGain.gain.setValueAtTime(Math.max(0.0004, noteGain.gain.value), t);
          noteGain.gain.exponentialRampToValueAtTime(0.0003, t + fadeSec);
          for (const osc of oscs) {
            osc.stop(t + fadeSec + 0.015);
          }
        } catch {
          // ignore
        }
      }
    };

    if (oscs.length > 0) {
      oscs[0].onended = () => {
        stopped = true;
        this.removeVoice(voice);
      };
    }
    this.registerVoice(voice);
  }

  /**
   * Play a piano chord with natural pianist micro-voicing (subtle 0-12ms roll & top-note clarity).
   */
  public playChord(midis: number[], durationSec = 0.9, velocity = 0.58, blankMic = false) {
    if (midis.length === 0) return;
    if (midis.length === 1) {
      this.playNote(midis[0], durationSec, velocity, blankMic);
      return;
    }

    const sorted = [...midis].sort((a, b) => a - b);
    const baseVel = velocity / Math.pow(sorted.length, 0.32);

    sorted.forEach((m, idx) => {
      // Gentle pianist voicing: melody note on top slightly clearer, subtle 5ms natural spread
      const isTop = idx === sorted.length - 1;
      const isBass = idx === 0;
      const voiceVel = Math.min(
        1,
        baseVel * (isTop ? 1.07 : isBass ? 0.94 : 0.96)
      );
      const microRollSec = idx * 0.0055;
      this.playNote(m, durationSec, voiceVel, blankMic && idx === 0, microRollSec);
    });
  }

  /**
   * Subtle crisp woodblock metronome click (accented on beat 1).
   */
  public playMetronomeClick(accent = false) {
    const ctx = this.ensureContext();
    if (!this.masterGain) return;
    const now = ctx.currentTime;

    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(accent ? 1320 : 880, now);
    osc.frequency.exponentialRampToValueAtTime(accent ? 700 : 520, now + 0.035);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(accent ? 0.24 : 0.14, now + 0.004);
    gain.gain.exponentialRampToValueAtTime(0.0008, now + 0.05);

    osc.connect(gain);
    gain.connect(this.masterGain);
    osc.start(now);
    osc.stop(now + 0.06);
  }

  /**
   * Very gentle sparkle sound when hitting a note in Wait Mode (high freq so it won't confuse piano bass/mid).
   */
  public playSuccessSparkle() {
    const ctx = this.ensureContext();
    if (!this.masterGain) return;
    const now = ctx.currentTime;

    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(2637, now); // E7 (above detectPitch maxFreq 2200Hz!)
    osc.frequency.exponentialRampToValueAtTime(3136, now + 0.09);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(0.11, now + 0.008);
    gain.gain.exponentialRampToValueAtTime(0.0008, now + 0.12);

    osc.connect(gain);
    gain.connect(this.masterGain);
    osc.start(now);
    osc.stop(now + 0.14);
  }

  /**
   * Celebratory grand piano arpeggio fanfare when Olivia finishes a lesson!
   */
  public playCelebrationFanfare() {
    const notes = [60, 64, 67, 72, 76]; // C4 E4 G4 C5 E5
    notes.forEach((m, idx) => {
      const isLast = idx === notes.length - 1;
      this.playNote(m, isLast ? 1.35 : 0.7, isLast ? 0.72 : 0.6, false, idx * 0.095);
    });
  }
}

export const pianoSynth = new PianoSynthEngine();
