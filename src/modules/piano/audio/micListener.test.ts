import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { DEFAULT_NOISE_FLOOR } from '../data/storage';
import { formatDbfsLabel, rmsToDbfs, rmsToMeterPercent } from '../components/MicLevelMeter';
import {
  consumePrimedAudioContext,
  primeLowLatencyAudioContext
} from './micGesturePrimer';
import {
  BROADBAND_GATE_CAP,
  MIN_ANALYSIS_INTERVAL_MS,
  PianoMicListener,
  SENSITIVITY_RMS,
  SENSITIVITY_SNR_SCALE,
  buildRawMicConstraints,
  computeCalibratedNoiseFloor,
  computeEffectiveMinRms,
  getEffectiveSnrScale,
  shouldRunAnalysisFrame
} from './micListener';
import { pianoSynth } from './pianoSynth';
import { midiToFrequency } from '../music/noteUtils';

describe('micListener sensitivity, calibration & Volume-1 guarantees', () => {
  it('exposes ultra-low thermal silence floors and SNR scales per preset', () => {
    expect(SENSITIVITY_RMS.suave).toBe(0.00012);
    expect(SENSITIVITY_RMS.normal).toBe(0.00018);
    expect(SENSITIVITY_RMS.ruidoso).toBe(0.00045);

    expect(getEffectiveSnrScale('suave')).toBe(0.88);
    expect(getEffectiveSnrScale('normal')).toBe(1.0);
    expect(getEffectiveSnrScale('ruidoso')).toBe(1.25);
    expect(SENSITIVITY_SNR_SCALE).toEqual({ suave: 0.88, normal: 1.0, ruidoso: 1.25 });
  });

  it('guarantees Volume-1 raw iPad signals (0.0004 RMS / -68 dBFS) are NEVER locked out by legacy or calibrated noiseFloor', () => {
    const vol1Rms = 0.0004;
    const legacyFloors = [0, 0.0002, DEFAULT_NOISE_FLOOR, 0.0012, 0.0025, 0.005, 0.02, 0.1, Number.NaN, -1];

    for (const floor of legacyFloors) {
      const normalMin = computeEffectiveMinRms('normal', floor);
      const suaveMin = computeEffectiveMinRms('suave', floor);
      expect(normalMin).toBeLessThan(vol1Rms);
      expect(suaveMin).toBeLessThan(vol1Rms);
      expect(normalMin).toBeGreaterThanOrEqual(SENSITIVITY_RMS.normal);
      expect(normalMin).toBeLessThanOrEqual(BROADBAND_GATE_CAP.normal);
      expect(suaveMin).toBeGreaterThanOrEqual(SENSITIVITY_RMS.suave);
      expect(suaveMin).toBeLessThanOrEqual(BROADBAND_GATE_CAP.suave);
    }

    // Even 'ruidoso' remains capped tightly below 0.001 so soft notes in noisy rooms still enter FFT
    expect(computeEffectiveMinRms('ruidoso', 0.02)).toBe(BROADBAND_GATE_CAP.ruidoso);
    expect(BROADBAND_GATE_CAP.ruidoso).toBeLessThan(0.001);
  });

  it('computes p35 quiet-baseline noiseFloor immune to brief coughs/spikes during calibration', () => {
    // 80 quiet room frames (~0.0006) + 20 loud cough/talk frames (~0.05)
    const samples = [
      ...Array.from({ length: 80 }, () => 0.0006),
      ...Array.from({ length: 20 }, () => 0.05)
    ];
    const calibrated = computeCalibratedNoiseFloor(samples);
    expect(calibrated).toBeCloseTo(0.0006, 6);

    // Lower and upper safety clamps
    expect(computeCalibratedNoiseFloor([0.00001, 0.00002])).toBe(0.0001);
    expect(computeCalibratedNoiseFloor([0.05, 0.08, 0.12])).toBe(0.004);
    expect(computeCalibratedNoiseFloor([])).toBe(DEFAULT_NOISE_FLOOR);
  });

  it('requests Safari-safe `{ ideal: false }` raw audio constraints to prevent VPIO fallback', () => {
    const constraints = buildRawMicConstraints();
    expect(constraints.video).toBe(false);
    expect(constraints.audio).toEqual({
      echoCancellation: { ideal: false },
      noiseSuppression: { ideal: false },
      autoGainControl: { ideal: false }
    });
  });

  it('scales MicLevelMeter logarithmically in dBFS (-72..-12 dBFS) so Volume 1 visibly animates', () => {
    expect(rmsToMeterPercent(0)).toBe(0);
    expect(formatDbfsLabel(0)).toBe('Silencio');

    // Volume-1 range: 0.0005 (-66 dB) .. 0.0018 (-55 dB) should clearly show 10%..29% instead of 2%..7%
    expect(rmsToDbfs(0.001)).toBeCloseTo(-60, 1);
    expect(rmsToMeterPercent(0.0005)).toBe(10);
    expect(rmsToMeterPercent(0.001)).toBe(20);
    expect(rmsToMeterPercent(0.0018)).toBe(29);
    expect(formatDbfsLabel(0.001)).toBe('-60 dB');

    // Volume-6 loud signal (~0.05 = -26 dB) stays well below clipping
    expect(rmsToMeterPercent(0.05)).toBe(77);
    expect(rmsToMeterPercent(0.25)).toBe(100);
  });
});

describe('PianoMicListener Web Audio graph, diagnostics & teardown', () => {
  const originalWindow = globalThis.window;
  const originalNavigator = globalThis.navigator;
  const originalRaf = globalThis.requestAnimationFrame;
  const originalCancelRaf = globalThis.cancelAnimationFrame;

  interface MockNode {
    kind: string;
    type?: string;
    frequency?: { value: number };
    Q?: { value: number };
    gain?: { value: number };
    fftSize?: number;
    smoothingTimeConstant?: number;
    connections: MockNode[];
    disconnected: boolean;
    connect: (dest: MockNode) => void;
    disconnect: () => void;
    getFloatTimeDomainData?: (buf: Float32Array) => void;
    getByteTimeDomainData?: (buf: Uint8Array) => void;
  }

  function setupAudioMocks(options: {
    supportsFloatTimeDomain?: boolean;
    trackSettings?: MediaTrackSettings;
    frameValue?: number;
    rejectFft8192?: boolean;
  } = {}) {
    const createdNodes: MockNode[] = [];
    const supportsFloat = options.supportsFloatTimeDomain ?? true;
    const frameValue = options.frameValue ?? 0.0008;
    const makeNode = (kind: string): MockNode => {
      const node: MockNode = {
        kind,
        connections: [],
        disconnected: false,
        connect(dest: MockNode) {
          this.connections.push(dest);
        },
        disconnect() {
          this.disconnected = true;
        }
      };
      createdNodes.push(node);
      return node;
    };

    const destination = makeNode('destination');
    const ctxState: { state: AudioContextState | 'interrupted'; closed: boolean } = {
      state: 'running',
      closed: false
    };
    let lastContext: MockAudioContext | null = null;

    class MockAudioContext {
      public sampleRate = 48000;
      public baseLatency = 0.005;
      public destination = destination;
      public onstatechange: (() => void) | null = null;
      constructor() {
        lastContext = this;
      }
      get state() {
        return ctxState.state as AudioContextState;
      }
      resume = vi.fn(async () => {
        ctxState.state = 'running';
      });
      close = vi.fn(async () => {
        ctxState.closed = true;
        ctxState.state = 'closed';
      });
      createMediaStreamSource = vi.fn(() => makeNode('source'));
      createBiquadFilter = vi.fn(() => {
        const n = makeNode('biquad');
        n.type = 'lowpass';
        n.frequency = { value: 0 };
        n.Q = { value: 0 };
        return n;
      });
      createGain = vi.fn(() => {
        const n = makeNode('gain');
        n.gain = { value: 1 };
        return n;
      });
      createAnalyser = vi.fn(() => {
        const n = makeNode('analyser');
        let currentFftSize = 2048;
        Object.defineProperty(n, 'fftSize', {
          get: () => currentFftSize,
          set: (val: number) => {
            if (options.rejectFft8192 && val > 4096) {
              throw new RangeError('fftSize unsupported');
            }
            currentFftSize = val;
          },
          configurable: true,
          enumerable: true
        });
        n.smoothingTimeConstant = 0.8;
        if (supportsFloat) {
          n.getFloatTimeDomainData = vi.fn((buf: Float32Array) => {
            buf.fill(frameValue);
          });
        }
        n.getByteTimeDomainData = vi.fn((buf: Uint8Array) => {
          buf.fill(128 + Math.round(frameValue * 128));
        });
        return n;
      });
    }

    const track = {
      stop: vi.fn(),
      onended: null as (() => void) | null,
      getSettings: vi.fn(
        () =>
          options.trackSettings ?? {
            echoCancellation: false,
            noiseSuppression: false,
            autoGainControl: false
          }
      )
    };
    const mockStream = {
      getAudioTracks: () => [track],
      getTracks: () => [track]
    };
    const getUserMedia = vi.fn(async () => mockStream);

    const rafQueue: Array<{ id: number; cb: FrameRequestCallback }> = [];
    let nextRafId = 1;
    const raf = vi.fn((cb: FrameRequestCallback) => {
      const id = nextRafId++;
      rafQueue.push({ id, cb });
      return id;
    });
    const cancelRaf = vi.fn((id: number) => {
      const idx = rafQueue.findIndex((item) => item.id === id);
      if (idx !== -1) rafQueue.splice(idx, 1);
    });

    Object.defineProperty(globalThis, 'window', {
      value: {
        isSecureContext: true,
        AudioContext: MockAudioContext,
        addEventListener: vi.fn(),
        removeEventListener: vi.fn()
      },
      configurable: true,
      writable: true
    });
    Object.defineProperty(globalThis, 'navigator', {
      value: {
        mediaDevices: { getUserMedia }
      },
      configurable: true,
      writable: true
    });
    globalThis.requestAnimationFrame = raf;
    globalThis.cancelAnimationFrame = cancelRaf;

    return {
      createdNodes,
      destination,
      getUserMedia,
      track,
      rafQueue,
      ctxState,
      getContext: () => lastContext,
      flushFrame: () => {
        const next = rafQueue.shift();
        if (next) next.cb(performance.now());
      }
    };
  }

  beforeEach(() => {
    vi.restoreAllMocks();
  });

  afterEach(() => {
    Object.defineProperty(globalThis, 'window', {
      value: originalWindow,
      configurable: true,
      writable: true
    });
    Object.defineProperty(globalThis, 'navigator', {
      value: originalNavigator,
      configurable: true,
      writable: true
    });
    globalThis.requestAnimationFrame = originalRaf;
    globalThis.cancelAnimationFrame = originalCancelRaf;
  });

  it('builds 50Hz Q10 notch -> 42Hz HPF -> 7500Hz LPF -> 8192 analyser -> silent sink chain and disconnects all nodes on stop()', async () => {
    const mocks = setupAudioMocks({
      supportsFloatTimeDomain: true,
      trackSettings: {
        echoCancellation: false,
        noiseSuppression: true,
        autoGainControl: false
      }
    });

    const listener = new PianoMicListener();
    const ok = await listener.start();
    expect(ok).toBe(true);
    expect(mocks.getUserMedia).toHaveBeenCalledWith(buildRawMicConstraints());

    const biquads = mocks.createdNodes.filter((n) => n.kind === 'biquad');
    expect(biquads).toHaveLength(3);
    expect(biquads[0]).toMatchObject({ type: 'notch', frequency: { value: 50 }, Q: { value: 10 } });
    expect(biquads[1]).toMatchObject({
      type: 'highpass',
      frequency: { value: 42 },
      Q: { value: 0.707 }
    });
    expect(biquads[2]).toMatchObject({
      type: 'lowpass',
      frequency: { value: 7500 },
      Q: { value: 0.707 }
    });

    const gains = mocks.createdNodes.filter((n) => n.kind === 'gain');
    // Float32 path must NOT insert a preamp GainNode — only the zero-gain silent sink
    expect(gains).toHaveLength(1);
    expect(gains[0].gain?.value).toBe(0);

    const analyser = mocks.createdNodes.find((n) => n.kind === 'analyser')!;
    expect(analyser.fftSize).toBe(8192);
    expect(analyser.smoothingTimeConstant).toBe(0);

    const diag = listener.getDiagnostics();
    expect(diag.sampleRate).toBe(48000);
    expect(diag.echoCancellation).toBe(false);
    expect(diag.noiseSuppression).toBe(true);
    expect(diag.autoGainControl).toBe(false);
    expect(diag.usingByteFallback).toBe(false);
    expect(diag.effectiveMinRms).toBe(SENSITIVITY_RMS.normal);
    expect(diag.effectiveSnrScale).toBe(1.0);

    listener.stop();
    const graphNodes = mocks.createdNodes.filter((n) => n.kind !== 'destination');
    expect(graphNodes.every((n) => n.disconnected)).toBe(true);
    expect(mocks.track.stop).toHaveBeenCalledTimes(1);
  });

  it('inserts a linear preamp ONLY on legacy 8-bit byte-fallback devices', async () => {
    const mocks = setupAudioMocks({ supportsFloatTimeDomain: false });
    const listener = new PianoMicListener();
    await listener.start();

    const gains = mocks.createdNodes.filter((n) => n.kind === 'gain');
    expect(gains).toHaveLength(2);
    expect(gains[0].gain?.value).toBe(6);
    expect(gains[1].gain?.value).toBe(0);
    expect(listener.getDiagnostics().usingByteFallback).toBe(true);

    listener.stop();
  });

  it('emits each key of a calibrated lesson chord once through the microphone loop', async () => {
    const mocks = setupAudioMocks();
    const listener = new PianoMicListener();
    const strikes: number[] = [];
    const onChordCheck = vi.fn();
    listener.setCallbacks({
      onChordCheck,
      onNotesTriggered: midis => strikes.push(...midis)
    });
    listener.setTransposeSemitones(12);
    listener.setExpectedNotes([60, 84]);
    await listener.start();
    const analyser = mocks.createdNodes.find(node => node.kind === 'analyser')!;
    const now = vi.spyOn(performance, 'now');
    let end = 0;
    // A quiet upper C shares the fourth harmonic of the lower C.
    const key = (phase: number) =>
      Math.sin(phase) + 0.5 * Math.sin(2 * phase) + 0.3 * Math.sin(3 * phase) + 0.16 * Math.sin(4 * phase);
    const omega = 2 * Math.PI * midiToFrequency(48) / 48000;
    analyser.getFloatTimeDomainData = buf => {
      for (let i = 0; i < buf.length; i++) {
        const sample = end - buf.length + i;
        const phase = omega * sample;
        buf[i] = sample < 0 ? 0 : 0.05 * key(phase) + 0.02 * key(4 * phase);
      }
    };
    for (; end <= 14400; end += 800) {
      now.mockReturnValue(1000 + end / 48);
      mocks.flushFrame();
    }
    listener.stop();
    expect(strikes.sort((a, b) => a - b)).toEqual([60, 84]);
    expect(onChordCheck).toHaveBeenCalledWith(true, [60, 84]);
  });

  it('runs calibrateNoiseFloor inside the single main rAF loop without competing reads and supports resetAdaptiveFloor()', async () => {
    const mocks = setupAudioMocks({ supportsFloatTimeDomain: true, frameValue: 0.0009 });
    const listener = new PianoMicListener();
    await listener.start();

    // Only 1 active rAF callback should exist during calibration (no second competing loop!)
    const calPromise = listener.calibrateNoiseFloor(250);
    expect(mocks.rafQueue).toHaveLength(1);

    // Advance mock clock past calibration window
    const nowSpy = vi.spyOn(performance, 'now');
    const base = performance.now();
    nowSpy.mockReturnValue(base + 50);
    mocks.flushFrame();
    expect(mocks.rafQueue).toHaveLength(1);

    nowSpy.mockReturnValue(base + 400);
    mocks.flushFrame();

    const calibrated = await calPromise;
    expect(calibrated).toBeCloseTo(0.0009, 4);
    expect(listener.getEffectiveMinRms()).toBeLessThan(0.0004);

    const resetFloor = listener.resetAdaptiveFloor();
    expect(resetFloor).toBe(DEFAULT_NOISE_FLOOR);

    listener.stop();
  });

  it('paces 120Hz ProMotion rAF ticks down to ~60Hz DSP analysis cadence while running every 60Hz frame', async () => {
    expect(MIN_ANALYSIS_INTERVAL_MS).toBeGreaterThanOrEqual(14);
    expect(MIN_ANALYSIS_INTERVAL_MS).toBeLessThan(16);
    expect(shouldRunAnalysisFrame(0, -Infinity)).toBe(true);
    expect(shouldRunAnalysisFrame(8.33, 0)).toBe(false);
    expect(shouldRunAnalysisFrame(16.67, 0)).toBe(true);
    expect(shouldRunAnalysisFrame(10, 50)).toBe(true); // handles clock reset cleanly

    // Simulate 120Hz ProMotion (12 rAF ticks @ 8.33ms = 100ms) -> should analyze ~6 frames
    const mocks120 = setupAudioMocks({ supportsFloatTimeDomain: true, frameValue: 0.0008 });
    const listener120 = new PianoMicListener();
    await listener120.start();

    const analyser120 = mocks120.createdNodes.find((n) => n.kind === 'analyser')!;
    const nowSpy = vi.spyOn(performance, 'now');
    const t0 = 1000;
    for (let i = 0; i < 12; i++) {
      nowSpy.mockReturnValue(t0 + i * (1000 / 120));
      mocks120.flushFrame();
    }
    expect(analyser120.getFloatTimeDomainData).toHaveBeenCalledTimes(6);
    listener120.stop();

    // Simulate standard 60Hz iPad (6 rAF ticks @ 16.67ms = 100ms) -> should analyze all 6 frames
    const mocks60 = setupAudioMocks({ supportsFloatTimeDomain: true, frameValue: 0.0008 });
    const listener60 = new PianoMicListener();
    await listener60.start();

    const analyser60 = mocks60.createdNodes.find((n) => n.kind === 'analyser')!;
    for (let i = 0; i < 6; i++) {
      nowSpy.mockReturnValue(t0 + 2000 + i * (1000 / 60));
      mocks60.flushFrame();
    }
    expect(analyser60.getFloatTimeDomainData).toHaveBeenCalledTimes(6);
    listener60.stop();
  });

  it('resets the pitch tracker once on transitioning into synth-blanking so stale held state never bridges the gap', async () => {
    const mocks = setupAudioMocks({ supportsFloatTimeDomain: true, frameValue: 0.0008 });
    const listener = new PianoMicListener();
    await listener.start();

    const trackerResetSpy = vi.spyOn(
      (listener as unknown as { tracker: { reset: () => void } }).tracker,
      'reset'
    );
    const blankSpy = vi.spyOn(pianoSynth, 'isRecentlyPlayingSound');
    const nowSpy = vi.spyOn(performance, 'now');

    // Frame 1: normal listening (not blanking)
    blankSpy.mockReturnValue(false);
    nowSpy.mockReturnValue(5000);
    mocks.flushFrame();
    expect(trackerResetSpy).toHaveBeenCalledTimes(0);

    // Frames 2-4: synth starts playing -> reset tracker ONCE on entry, not on every blanked frame
    blankSpy.mockReturnValue(true);
    nowSpy.mockReturnValue(5017);
    mocks.flushFrame();
    nowSpy.mockReturnValue(5034);
    mocks.flushFrame();
    nowSpy.mockReturnValue(5051);
    mocks.flushFrame();
    expect(trackerResetSpy).toHaveBeenCalledTimes(1);

    // Frame 5: synth finishes -> normal listening resumes cleanly
    blankSpy.mockReturnValue(false);
    nowSpy.mockReturnValue(5550);
    mocks.flushFrame();
    expect(trackerResetSpy).toHaveBeenCalledTimes(1);

    // Frame 6: second synth event -> resets once again
    blankSpy.mockReturnValue(true);
    nowSpy.mockReturnValue(5600);
    mocks.flushFrame();
    expect(trackerResetSpy).toHaveBeenCalledTimes(2);

    listener.stop();
  });

  it('falls back cleanly from fftSize=8192 to 4096 on browsers that reject 8192', async () => {
    const mocks = setupAudioMocks({ rejectFft8192: true });
    const listener = new PianoMicListener();
    const ok = await listener.start();
    expect(ok).toBe(true);
    const analyser = mocks.createdNodes.find((n) => n.kind === 'analyser')!;
    expect(analyser.fftSize).toBe(4096);
    listener.stop();
  });

  it('recovers automatically when iPadOS Safari transitions AudioContext to interrupted state', async () => {
    const mocks = setupAudioMocks();
    const listener = new PianoMicListener();
    const ok = await listener.start();
    expect(ok).toBe(true);

    const ctx = mocks.getContext()!;
    expect(ctx.onstatechange).toBeTypeOf('function');

    // Simulate iPadOS interruption (e.g. notification / Control Center / Lock screen)
    mocks.ctxState.state = 'interrupted';
    expect(listener.isAudioContextSuspended()).toBe(true);
    expect(listener.getDiagnostics().contextState).toBe('interrupted');

    // onstatechange should immediately attempt resume()
    ctx.onstatechange!();
    expect(ctx.resume).toHaveBeenCalledTimes(1);
    expect(mocks.ctxState.state).toBe('running');

    // Even if still interrupted on next rAF tick, tick() also resumes
    mocks.ctxState.state = 'interrupted';
    mocks.flushFrame();
    expect(ctx.resume).toHaveBeenCalledTimes(2);

    // stop() detaches onstatechange cleanly
    listener.stop();
    expect(ctx.onstatechange).toBeNull();
  });

  it('halts rAF polling and skips 8192-sample reads while paused (Demo mode) and resumes cleanly on unpause', async () => {
    const mocks = setupAudioMocks({ supportsFloatTimeDomain: true, frameValue: 0.002 });
    const listener = new PianoMicListener();
    const rmsEvents: number[] = [];
    listener.subscribeRms((rms) => rmsEvents.push(rms));

    await listener.start();
    const analyser = mocks.createdNodes.find((n) => n.kind === 'analyser')!;
    expect(mocks.rafQueue).toHaveLength(1);

    // Pause during Demo -> cancels rAF loop immediately and resets RMS meter to 0 once
    listener.setPaused(true);
    expect(mocks.rafQueue).toHaveLength(0);
    expect(analyser.getFloatTimeDomainData).not.toHaveBeenCalled();
    expect(rmsEvents[rmsEvents.length - 1]).toBe(0);

    // Unpause -> restarts rAF loop and resumes analysis normally
    listener.setPaused(false);
    expect(mocks.rafQueue).toHaveLength(1);
    mocks.flushFrame();
    expect(analyser.getFloatTimeDomainData).toHaveBeenCalledTimes(1);

    listener.stop();
  });

  it('hands off a Hub-primed AudioContext from micGesturePrimer into PianoMicListener.start() without creating a duplicate context', async () => {
    const mocks = setupAudioMocks();
    mocks.ctxState.state = 'suspended';

    // Simulate user tapping "Piano" in AcademyHub (App.tsx calls primeLowLatencyAudioContext())
    primeLowLatencyAudioContext();
    const primed = mocks.getContext();
    expect(primed).not.toBeNull();
    expect(primed!.resume).toHaveBeenCalledTimes(1);

    // When PianoModule mounts and calls listener.start(), it consumes the exact primed context
    const listener = new PianoMicListener();
    const ok = await listener.start();
    expect(ok).toBe(true);
    expect(mocks.getContext()).toBe(primed);
    expect(consumePrimedAudioContext()).toBeNull();

    listener.stop();
  });

  it('suppresses Web MIDI NoteOn events while paused and detaches Web MIDI handlers cleanly on stop()', async () => {
    const mocks = setupAudioMocks();
    const midiInput = {
      onmidimessage: null as ((e: MIDIMessageEvent) => void) | null
    };
    const midiAccess = {
      inputs: new Map([['in-1', midiInput]]),
      onstatechange: null as (() => void) | null
    };
    Object.assign(globalThis.navigator, {
      requestMIDIAccess: vi.fn(async () => midiAccess)
    });

    const listener = new PianoMicListener();
    const triggered: number[] = [];
    listener.setCallbacks({
      onNotesTriggered: (midis) => triggered.push(...midis)
    });

    await listener.start();
    // Flush microtask for async tryAttachWebMidi()
    await Promise.resolve();
    expect(midiInput.onmidimessage).toBeTypeOf('function');

    // Active NoteOn (0x90, C4=60, vel=100) triggers normally
    midiInput.onmidimessage!({ data: new Uint8Array([0x90, 60, 100]) } as MIDIMessageEvent);
    expect(triggered).toEqual([60]);

    // Paused (e.g. Demo mode) -> Web MIDI NoteOn must be ignored
    listener.setPaused(true);
    midiInput.onmidimessage!({ data: new Uint8Array([0x90, 64, 100]) } as MIDIMessageEvent);
    expect(triggered).toEqual([60]);

    // stop() detaches Web MIDI handlers cleanly
    listener.stop();
    expect(midiInput.onmidimessage).toBeNull();
    expect(midiAccess.onstatechange).toBeNull();
    expect(mocks.track.stop).toHaveBeenCalledTimes(1);
  });
});
