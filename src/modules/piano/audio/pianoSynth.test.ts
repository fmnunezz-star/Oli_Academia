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

  it('schedules lookahead chords/clicks on exact AudioContext timestamps, cancels only future voices, damps repeats at incoming strike, and disconnects panner on end', () => {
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
      pan: makeParam(),
      threshold: makeParam(),
      knee: makeParam(),
      ratio: makeParam(),
      attack: makeParam(),
      release: makeParam(),
      type: ''
    });

    const bufferSources: Array<{
      startedAt: number | null;
      stoppedAt: number | null;
      disconnected: boolean;
      onended: (() => void) | null;
    }> = [];
    const panners: Array<ReturnType<typeof makeNode>> = [];
    const gainNodes: Array<ReturnType<typeof makeNode>> = [];

    class MockLookaheadCtx {
      public currentTime = 2.0;
      public sampleRate = 48000;
      public state: AudioContextState = 'running';
      public destination = makeNode();
      public onstatechange: (() => void) | null = null;
      resume = vi.fn(async () => {});
      createDynamicsCompressor = () => makeNode();
      createGain = () => {
        const g = makeNode();
        gainNodes.push(g);
        return g;
      };
      createStereoPanner = () => {
        const p = makeNode();
        panners.push(p);
        return p;
      };
      createConvolver = () => ({ ...makeNode(), buffer: null });
      createBiquadFilter = () => makeNode();
      createBuffer = (_ch: number, len: number, sr: number) => ({
        sampleRate: sr,
        length: len,
        duration: len / sr,
        getChannelData: () => new Float32Array(len)
      });
      createBufferSource = () => {
        const rec = {
          startedAt: null as number | null,
          stoppedAt: null as number | null,
          disconnected: false,
          onended: null as (() => void) | null
        };
        bufferSources.push(rec);
        return {
          buffer: null,
          playbackRate: makeParam(),
          connect: vi.fn(),
          disconnect: vi.fn(() => {
            rec.disconnected = true;
          }),
          start: vi.fn((when?: number) => {
            rec.startedAt = when ?? 0;
          }),
          stop: vi.fn((when?: number) => {
            rec.stoppedAt = when ?? 0;
          }),
          set onended(fn: (() => void) | null) {
            rec.onended = fn;
          },
          get onended() {
            return rec.onended;
          }
        };
      };
      createOscillator = () => ({
        type: 'sine',
        frequency: makeParam(),
        detune: makeParam(),
        connect: vi.fn(),
        disconnect: vi.fn(),
        start: vi.fn(),
        stop: vi.fn(),
        onended: null as (() => void) | null
      });
    }

    Object.defineProperty(globalThis, 'window', {
      value: { AudioContext: MockLookaheadCtx },
      configurable: true,
      writable: true
    });

    const synthInternals = pianoSynth as unknown as {
      ctx: MockLookaheadCtx | null;
      decodedSamples: Map<number, { midi: number; buffer: AudioBuffer; attackOffsetSec: number }>;
      activeVoiceOrder: unknown[];
      activeVoicesByMidi: Map<number, unknown>;
      scheduledClicks: unknown[];
    };
    const origDecoded = synthInternals.decodedSamples;
    synthInternals.ctx = null;
    synthInternals.activeVoiceOrder = [];
    synthInternals.activeVoicesByMidi = new Map();
    synthInternals.scheduledClicks = [];

    const mockBuf = {
      sampleRate: 48000,
      length: 48000 * 3,
      duration: 3,
      getChannelData: () => new Float32Array(128)
    } as unknown as AudioBuffer;
    synthInternals.decodedSamples = new Map([[60, { midi: 60, buffer: mockBuf, attackOffsetSec: 0 }]]);

    // 1. Trigger a running note at t=2.0 and a future lookahead chord on C4+E4 at t=2.10
    pianoSynth.playNote(60, 0.5, 0.75, false, 0, 1, 2.0);
    expect(pianoSynth.getRunningAudioTime()).toBe(2.0);
    // Repeat C4 at t=2.10 should damp first C4 at 2.10 (NOT prematurely at 2.0!)
    pianoSynth.playChord([60, 64], 0.4, 0.8, false, { startAt: 2.1 });
    pianoSynth.playMetronomeClick(true, 2.1);

    // Source 0 = first C4 (startedAt 2.0, damped at 2.10 + 0.045 + 0.015 = 2.16)
    expect(bufferSources[0].startedAt).toBeCloseTo(2.0, 5);
    expect(bufferSources[0].stoppedAt).toBeCloseTo(2.16, 4);
    // Sources 1 & 2 = lookahead chord C4 (2.10) and E4 (2.10 + 0.0055 microRoll)
    expect(bufferSources[1].startedAt).toBeCloseTo(2.1, 5);
    expect(bufferSources[2].startedAt).toBeCloseTo(2.1055, 5);

    // 2. Cancel future scheduled notes at cutoff=2.05 -> cancels lookahead C4, E4, and future click, keeps first C4
    pianoSynth.cancelScheduledNotes(2.05);
    expect(bufferSources[1].disconnected).toBe(true);
    expect(bufferSources[2].disconnected).toBe(true);
    expect(panners[1].disconnect).toHaveBeenCalled();
    expect(panners[2].disconnect).toHaveBeenCalled();
    expect(synthInternals.scheduledClicks).toHaveLength(0);

    // 3. When first voice ends naturally, its StereoPanner is disconnected too (zero leak)
    bufferSources[0].onended?.();
    expect(panners[0].disconnect).toHaveBeenCalled();

    // 4. stopAllNotes clears any active voices cleanly
    pianoSynth.playNote(60, 0.5, 0.75, false, 0, 1, 2.0);
    expect(synthInternals.activeVoiceOrder).toHaveLength(1);
    pianoSynth.stopAllNotes();
    expect(synthInternals.activeVoiceOrder).toHaveLength(0);

    // 5. Lookahead blankMic note adds startAtOverride delay (2.25 - 2.0 = 250ms) to markAudioOutput
    const markSpy = vi.spyOn(pianoSynth, 'markAudioOutput');
    pianoSynth.playNote(60, 0.5, 0.75, true, 0, 1, 2.25);
    const expectedBlankMs = 250 + computeBlankMicDurationMs(60, 0.5, 0.72);
    expect(markSpy).toHaveBeenCalledWith(expectedBlankMs);

    synthInternals.decodedSamples = origDecoded;
    synthInternals.ctx = null;
  });

  it('does not trigger 30 MP3 fetches on Hub/Oli Dibuja cat-pet unlock, and prefetches on demand for Piano', () => {
    const fetchSpy = vi.fn(async () => ({ ok: false, arrayBuffer: async () => new ArrayBuffer(0) }));
    const origFetch = globalThis.fetch;
    Object.defineProperty(globalThis, 'fetch', {
      value: fetchSpy,
      configurable: true,
      writable: true
    });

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

    class MockHubCtx {
      public currentTime = 0;
      public sampleRate = 48000;
      public state: AudioContextState = 'running';
      public destination = makeNode();
      public onstatechange: (() => void) | null = null;
      resume = vi.fn(async () => {});
      createDynamicsCompressor = () => makeNode();
      createGain = () => makeNode();
      createConvolver = () => ({ ...makeNode(), buffer: null });
      createBiquadFilter = () => makeNode();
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
      createOscillator = () => ({
        type: 'sine',
        frequency: makeParam(),
        connect: vi.fn(),
        start: vi.fn(),
        stop: vi.fn()
      });
    }

    Object.defineProperty(globalThis, 'window', {
      value: { AudioContext: MockHubCtx },
      configurable: true,
      writable: true
    });

    const internals = pianoSynth as unknown as {
      ctx: unknown;
      fetchStarted: boolean;
    };
    const prevFetchStarted = internals.fetchStarted;
    internals.ctx = null;
    internals.fetchStarted = false;

    try {
      // Unlocking & playing oscillator cat purrs on Hub / Oli Dibuja must NOT download 30 piano MP3s
      pianoSynth.unlock();
      pianoSynth.playCatPurrOrMeow('purr', true);
      expect(fetchSpy).not.toHaveBeenCalled();

      // Entering/preloading Piano explicitly triggers prioritized MP3 prefetch
      pianoSynth.prefetchSamples();
      expect(fetchSpy).toHaveBeenCalled();
      expect(String((fetchSpy.mock.calls[0] as unknown[])[0])).toContain('/samples/piano/C4.mp3');
    } finally {
      internals.ctx = null;
      internals.fetchStarted = prevFetchStarted;
      Object.defineProperty(globalThis, 'fetch', {
        value: origFetch,
        configurable: true,
        writable: true
      });
    }
  });
});
