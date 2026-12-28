import fs from 'node:fs';
import path from 'node:path';
import { afterEach, describe, expect, it, vi } from 'vitest';
import {
  METRONOME_ACCENT_FREQ_HZ,
  METRONOME_BEAT_FREQ_HZ,
  METRONOME_CLICK_DURATION_SEC,
  computeBlankMicDurationMs,
  computeDamperReleaseSec,
  computePianoPan,
  computePlaybackRate,
  findNearestSampleMidi,
  isAudioContextResumable,
  PIANO_SAMPLE_DEFS,
  pianoSynth
} from './pianoSynth';

describe('Acoustic Grand Piano Sampler (Salamander Yamaha C5)', () => {
  const originalWindow = globalThis.window;

  afterEach(() => {
    vi.restoreAllMocks();
    Object.defineProperty(globalThis, 'window', {
      value: originalWindow,
      configurable: true,
      writable: true
    });
  });

  it('bundles all 30 Salamander MP3 sample files on disk', () => {
    const samplesDir = path.resolve(process.cwd(), 'public/samples/piano');
    expect(PIANO_SAMPLE_DEFS.length).toBe(30);

    for (const def of PIANO_SAMPLE_DEFS) {
      const filePath = path.join(samplesDir, def.file);
      expect(fs.existsSync(filePath), `Missing sample file: ${def.file}`).toBe(true);
      const stat = fs.statSync(filePath);
      expect(stat.size).toBeGreaterThan(5000);
    }
  });

  it('covers all 88 piano keys (A0..C8) within at most +/- 1 semitone of a real sample', () => {
    const allSampleMidis = PIANO_SAMPLE_DEFS.map((s) => s.midi);
    for (let midi = 21; midi <= 108; midi++) {
      const nearest = findNearestSampleMidi(midi, allSampleMidis, 7);
      expect(nearest).not.toBeNull();
      expect(Math.abs(midi - (nearest as number))).toBeLessThanOrEqual(1);
    }
  });

  it('returns null if no decoded sample is within maxSemitoneShift', () => {
    expect(findNearestSampleMidi(60, [], 7)).toBeNull();
    expect(findNearestSampleMidi(60, [48], 7)).toBeNull();
    expect(findNearestSampleMidi(60, [54], 7)).toBe(54);
  });

  it('computes accurate equal-temperament playbackRate ratios', () => {
    expect(computePlaybackRate(60, 60)).toBeCloseTo(1.0, 6);
    expect(computePlaybackRate(72, 60)).toBeCloseTo(2.0, 6);
    expect(computePlaybackRate(48, 60)).toBeCloseTo(0.5, 6);
    expect(computePlaybackRate(61, 60)).toBeCloseTo(Math.pow(2, 1 / 12), 6);
  });

  it('pans bass gently left, middle C centered, and treble gently right', () => {
    expect(computePianoPan(60)).toBeCloseTo(0, 5);
    expect(computePianoPan(36)).toBeLessThan(0);
    expect(computePianoPan(84)).toBeGreaterThan(0);
    expect(computePianoPan(21)).toBeGreaterThanOrEqual(-0.36);
    expect(computePianoPan(108)).toBeLessThanOrEqual(0.36);
  });

  it('models longer damper release in bass and undamped top treble', () => {
    expect(computeDamperReleaseSec(36)).toBeGreaterThan(computeDamperReleaseSec(72));
    expect(computeDamperReleaseSec(96)).toBeGreaterThan(computeDamperReleaseSec(72));
  });

  it('recognizes both Safari interrupted and suspended AudioContext states as resumable', () => {
    expect(isAudioContextResumable('suspended')).toBe(true);
    expect(isAudioContextResumable('interrupted')).toBe(true);
    expect(isAudioContextResumable('running')).toBe(false);
    expect(isAudioContextResumable('closed')).toBe(false);
  });

  it('keeps metronome click strictly above 3500 Hz with ultra-short percussive duration (no pitch glide)', () => {
    expect(METRONOME_ACCENT_FREQ_HZ).toBeGreaterThanOrEqual(3500);
    expect(METRONOME_BEAT_FREQ_HZ).toBeGreaterThanOrEqual(3500);
    expect(METRONOME_CLICK_DURATION_SEC).toBeLessThanOrEqual(0.02);

    const oscCalls: Array<{ setFreqs: number[]; expRamps: number[]; stopAt: number }> = [];
    const bpFreqs: number[] = [];
    const resumeSpy = vi.fn(async () => {});

    const makeParam = () => ({
      value: 0,
      setValueAtTime: vi.fn(),
      linearRampToValueAtTime: vi.fn(),
      exponentialRampToValueAtTime: vi.fn(),
      cancelScheduledValues: vi.fn()
    });
    const makeNode = () => ({
      connect: vi.fn(),
      disconnect: vi.fn(),
      gain: makeParam(),
      frequency: makeParam(),
      Q: makeParam(),
      threshold: makeParam(),
      knee: makeParam(),
      ratio: makeParam(),
      attack: makeParam(),
      release: makeParam(),
      type: ''
    });

    class MockAudioCtx {
      public currentTime = 1.0;
      public sampleRate = 48000;
      public state: string = 'interrupted';
      public destination = makeNode();
      public onstatechange: (() => void) | null = null;
      resume = resumeSpy;
      createDynamicsCompressor = () => makeNode();
      createGain = () => makeNode();
      createConvolver = () => ({ ...makeNode(), buffer: null });
      createBiquadFilter = () => {
        const node = makeNode();
        const origSet = node.frequency.setValueAtTime;
        node.frequency.setValueAtTime = vi.fn((val: number, t: number) => {
          if (node.type === 'bandpass') bpFreqs.push(val);
          origSet(val, t);
        });
        return node;
      };
      createBuffer = (_ch: number, len: number, sr: number) => ({
        sampleRate: sr,
        length: len,
        duration: len / sr,
        getChannelData: () => new Float32Array(len)
      });
      createBufferSource = () => ({
        buffer: null,
        connect: vi.fn(),
        start: vi.fn(),
        stop: vi.fn()
      });
      createOscillator = () => {
        const record = { setFreqs: [] as number[], expRamps: [] as number[], stopAt: 0 };
        oscCalls.push(record);
        return {
          type: 'sine',
          frequency: {
            setValueAtTime: vi.fn((val: number) => record.setFreqs.push(val)),
            exponentialRampToValueAtTime: vi.fn((val: number) => record.expRamps.push(val))
          },
          connect: vi.fn(),
          start: vi.fn(),
          stop: vi.fn((t: number) => {
            record.stopAt = t;
          })
        };
      };
    }

    Object.defineProperty(globalThis, 'window', {
      value: { AudioContext: MockAudioCtx },
      configurable: true,
      writable: true
    });

    // Reset internal singleton ctx for clean isolated mock test
    (pianoSynth as unknown as { ctx: unknown }).ctx = null;
    pianoSynth.playMetronomeClick(true);
    pianoSynth.playMetronomeClick(false);

    // Resumed even though Safari state was 'interrupted'
    expect(resumeSpy).toHaveBeenCalled();
    // Both metronome clicks stayed >= 3500 Hz with ZERO frequency glide ramps and <= 20ms duration
    expect(oscCalls).toHaveLength(2);
    for (const call of oscCalls) {
      expect(call.setFreqs[0]).toBeGreaterThanOrEqual(3500);
      expect(call.expRamps).toHaveLength(0);
      expect(call.stopAt - 1.0).toBeLessThanOrEqual(0.025);
    }
    expect(bpFreqs.every((f) => f >= 3500)).toBe(true);
    // Clean up mocked ctx so other tests don't retain it
    (pianoSynth as unknown as { ctx: unknown }).ctx = null;
  });

  it('computes blankMic duration covering full hold + damper tail (never prematurely capped at 500ms)', () => {
    const c4Blank = computeBlankMicDurationMs(60, 0.9, 0.72);
    expect(c4Blank).toBeGreaterThan(1100);
    expect(c4Blank).toBeLessThanOrEqual(1800);

    const bassBlank = computeBlankMicDurationMs(40, 0.9, 0.72);
    expect(bassBlank).toBeGreaterThan(c4Blank);
  });
});
