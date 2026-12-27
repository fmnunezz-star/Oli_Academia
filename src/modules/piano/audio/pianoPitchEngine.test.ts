import { describe, expect, it } from 'vitest';
import { PolyphonicPianoTracker, PolyphonicPitchEngine } from './pianoPitchEngine';
import { midiToFrequency } from '../music/noteUtils';
import { buildKeyboardLayout, OLI_49_KEY_RANGE, resolveKeyboardRange } from '../music/keyboardLayout';

function synthTone(
  midi: number,
  harmonics: number[],
  opts: {
    sr?: number;
    len?: number;
    amp?: number;
    noise?: number;
    detuneCents?: number;
    clip?: number;
    inharm?: number;
  } = {}
): Float32Array {
  const sr = opts.sr ?? 48000;
  const len = opts.len ?? 4096;
  const amp = opts.amp ?? 0.2;
  const noise = opts.noise ?? 0.004;
  const detuneCents = opts.detuneCents ?? 0;
  const clip = opts.clip ?? 1.0;
  const inharm = opts.inharm ?? 0.0005;
  const buf = new Float32Array(len);
  const f0 = midiToFrequency(midi) * Math.pow(2, detuneCents / 1200);

  for (let i = 0; i < len; i++) {
    const t = i / sr;
    let s = 0;
    for (let h = 0; h < harmonics.length; h++) {
      const n = h + 1;
      const fn = f0 * n * Math.sqrt(1 + inharm * n * n);
      s += harmonics[h] * Math.sin(2 * Math.PI * fn * t + h * 0.4);
    }
    const nVal = noise * Math.sin(i * 12.9898) * Math.cos(i * 78.233);
    buf[i] = Math.max(-clip, Math.min(clip, s * amp + nVal));
  }
  return buf;
}

function mixFrames(...bufs: Float32Array[]): Float32Array {
  const out = new Float32Array(bufs[0].length);
  for (const b of bufs) {
    for (let i = 0; i < out.length; i++) {
      out[i] += b[i];
    }
  }
  return out;
}

describe('PolyphonicPitchEngine & Oli 49-key Piano Adaptation', () => {
  it('accurately detects every note across Oli 49-key range (C2..C6) on grand piano and cheap small-speaker keyboards', () => {
    const engine = new PolyphonicPitchEngine();
    const testMidis = [36, 40, 43, 48, 52, 55, 60, 62, 64, 65, 67, 69, 71, 72, 75, 76, 79, 84];

    const profiles: Array<{ name: string; h: number[]; opts?: Parameters<typeof synthTone>[2] }> = [
      { name: 'acoustic grand', h: [0.55, 0.3, 0.16, 0.08, 0.04] },
      { name: '49-key weak fundamental', h: [0.06, 0.7, 0.55, 0.35, 0.2, 0.1] },
      { name: 'dominant 2nd harmonic', h: [0.12, 0.85, 0.15, 0.1, 0.05] },
      { name: 'dominant 3rd harmonic (Mi->Si guard)', h: [0.08, 0.22, 0.85, 0.1, 0.08] },
      { name: 'pure sine', h: [1.0], opts: { inharm: 0 } },
      { name: 'clipped close-mic speaker', h: [0.4, 0.55, 0.45, 0.3, 0.2], opts: { amp: 0.5, clip: 0.18 } },
      { name: 'detuned +28c keyboard', h: [0.45, 0.35, 0.2, 0.1], opts: { detuneCents: 28 } },
      { name: 'detuned -28c keyboard', h: [0.45, 0.35, 0.2, 0.1], opts: { detuneCents: -28 } }
    ];

    for (const p of profiles) {
      for (const midi of testMidis) {
        const res = engine.analyzeFrame(synthTone(midi, p.h, p.opts), 48000, { minRms: 0.004 });
        expect(res.primary, `${p.name} MIDI ${midi}`).not.toBeNull();
        expect(res.primary!.midi, `${p.name} MIDI ${midi}`).toBe(midi);
      }
    }
  });

  it('extracts simultaneous polyphonic notes: legato semitones (Para Elisa E5+D#5), triads, and two-hand chords', () => {
    const engine = new PolyphonicPitchEngine();
    const cases: Array<{ label: string; midis: number[] }> = [
      { label: 'Para Elisa legato overlap E5+D#5', midis: [76, 75] },
      { label: 'C Major triad C4+E4+G4', midis: [60, 64, 67] },
      { label: 'Bass fifth A2+E3', midis: [45, 52] },
      { label: 'Two hands A2+E3+A4', midis: [45, 52, 69] },
      { label: 'Two hands A2+E5', midis: [45, 76] }
    ];

    for (const c of cases) {
      const frame = mixFrames(
        ...c.midis.map((m, idx) =>
          synthTone(m, [0.45, 0.35, 0.22, 0.12], { amp: idx === 0 ? 0.14 : 0.12 })
        )
      );
      const res = engine.analyzeFrame(frame, 48000, { minRms: 0.004 });
      const detected = res.notes.map((n) => n.midi);
      for (const expected of c.midis) {
        expect(detected, `${c.label} missing ${expected}`).toContain(expected);
      }
    }
  });

  it('rejects broadband white noise cleanly without phantom notes', () => {
    const engine = new PolyphonicPitchEngine();
    const white = new Float32Array(4096);
    let s = 12345;
    for (let i = 0; i < white.length; i++) {
      s = (s * 1664525 + 1013904223) >>> 0;
      white[i] = ((s / 0xffffffff) * 2 - 1) * 0.08;
    }
    const res = engine.analyzeFrame(white, 48000, { minRms: 0.004 });
    expect(res.notes).toEqual([]);
  });

  it('tracks real-time 60fps Para Elisa legato, repeated strikes, and chords without double-triggering or tail ghosts', () => {
    const engine = new PolyphonicPitchEngine();
    const tracker = new PolyphonicPianoTracker();
    const sr = 48000;
    const totalSamples = Math.floor(sr * 2.2);
    const stream = new Float32Array(totalSamples);

    const addStrike = (midi: number, startSec: number, durSec: number, amp = 0.22) => {
      const start = Math.floor(startSec * sr);
      const len = Math.floor(durSec * sr);
      const f0 = midiToFrequency(midi);
      const h = [0.12, 0.72, 0.55, 0.3, 0.18];
      for (let i = 0; i < len && start + i < totalSamples; i++) {
        const t = i / sr;
        const env = Math.min(1, t / 0.008) * Math.exp(-t * 3.2);
        let s = 0;
        for (let k = 0; k < h.length; k++) s += h[k] * Math.sin(2 * Math.PI * f0 * (k + 1) * t);
        stream[start + i] += s * amp * env;
      }
    };

    addStrike(76, 0.1, 0.7);
    addStrike(75, 0.42, 0.65);
    addStrike(76, 0.75, 0.55);
    addStrike(76, 1.15, 0.55);
    addStrike(60, 1.55, 0.55, 0.15);
    addStrike(64, 1.55, 0.55, 0.15);
    addStrike(67, 1.55, 0.55, 0.15);

    const triggeredSequence: number[] = [];
    for (let pos = 4096; pos < totalSamples; pos += 800) {
      const frame = engine.analyzeFrame(stream.subarray(pos - 4096, pos), sr, { minRms: 0.004 });
      const tracked = tracker.update(frame, (pos / sr) * 1000, { minRms: 0.004 });
      triggeredSequence.push(...tracked.triggeredMidis);
    }

    // First 4 melody notes: E5 -> D#5 -> E5 -> E5 (exact, zero double triggers)
    expect(triggeredSequence.slice(0, 4)).toEqual([76, 75, 76, 76]);
    // Remaining 3 triggers must be the C4+E4+G4 chord (in any simultaneous arrival order), with zero dying tail ghosts
    expect(triggeredSequence.slice(4).sort((a, b) => a - b)).toEqual([60, 64, 67]);
  });

  it('triggers visual and note onset in <=52ms with voice filter ON (and <=20ms when OFF) even on quiet un-boosted iPad microphones', () => {
    const engine = new PolyphonicPitchEngine();
    const tracker = new PolyphonicPianoTracker();
    const sr = 48000;
    const hop = 800; // 16.67ms @ 60fps

    const runLatencyCase = (midi: number, amp: number, rejectVoice: boolean) => {
      tracker.reset();
      const ring = new Float32Array(4096);
      const f = midiToFrequency(midi);
      let visualMs = -1;
      let triggerMs = -1;

      for (let fr = 0; fr < 12; fr++) {
        const tMs = fr * (1000 / 60);
        ring.copyWithin(0, hop);
        for (let i = 4096 - hop; i < 4096; i++) {
          const st = (fr * hop + (i - (4096 - hop))) / sr;
          const env = Math.min(1, st / 0.008) * Math.exp(-st * 2.5);
          ring[i] =
            env *
            amp *
            (0.3 * Math.sin(2 * Math.PI * f * st) +
              0.85 * Math.sin(2 * Math.PI * 2 * f * st) +
              0.65 * Math.sin(2 * Math.PI * 3 * f * st));
        }
        const frame = engine.analyzeFrame(ring, sr, { minRms: 0.0022 });
        const tracked = tracker.update(frame, tMs, { minRms: 0.0022, rejectVoice });
        if (visualMs < 0 && tracked.activeMidis.includes(midi)) visualMs = tMs;
        if (triggerMs < 0 && tracked.triggeredMidis.includes(midi)) triggerMs = tMs;
      }
      return { visualMs, triggerMs };
    };

    for (const { midi, amp, maxMs } of [
      { midi: 60, amp: 0.04, maxMs: 52 },
      { midi: 76, amp: 0.04, maxMs: 52 },
      { midi: 60, amp: 0.005, maxMs: 52 },
      { midi: 48, amp: 0.04, maxMs: 68 }
    ]) {
      const { visualMs, triggerMs } = runLatencyCase(midi, amp, true);
      expect(visualMs, `visual latency (voice filter ON) MIDI ${midi} amp=${amp}`).toBeGreaterThanOrEqual(0);
      expect(visualMs, `visual latency (voice filter ON) MIDI ${midi} amp=${amp}`).toBeLessThanOrEqual(maxMs);
      expect(triggerMs, `trigger latency (voice filter ON) MIDI ${midi} amp=${amp}`).toBeGreaterThanOrEqual(0);
      expect(triggerMs, `trigger latency (voice filter ON) MIDI ${midi} amp=${amp}`).toBeLessThanOrEqual(maxMs);
    }

    // With voice filter explicitly OFF, Frame-1 instant trigger remains <= 20ms
    const instant = runLatencyCase(60, 0.04, false);
    expect(instant.visualMs).toBeGreaterThanOrEqual(0);
    expect(instant.visualMs).toBeLessThanOrEqual(20);
    expect(instant.triggerMs).toBeGreaterThanOrEqual(0);
    expect(instant.triggerMs).toBeLessThanOrEqual(20);
  });

  it('rejects child and adult speaking voices while still detecting real piano keys played simultaneously', () => {
    const engine = new PolyphonicPitchEngine();
    const tracker = new PolyphonicPianoTracker();
    const sr = 48000;
    const hop = 800;

    // Formant-shaped synthetic human voice (glottal harmonics + vocal tract resonances + pitch contour + breath)
    const synthSpeechStream = (opts: {
      durSec: number;
      padSec?: number;
      f0At: (t: number) => number;
      formants?: [number, number, number];
      amp?: number;
      breath?: number;
      jitterCents?: number;
    }): Float32Array => {
      const pad = Math.floor(sr * (opts.padSec ?? 0));
      const total = Math.floor(sr * opts.durSec);
      const out = new Float32Array(pad + total);
      const [F1, F2, F3] = opts.formants ?? [720, 1850, 2950];
      const amp = opts.amp ?? 0.22;
      const breath = opts.breath ?? 0.018;
      const jitter = opts.jitterCents ?? 8;
      let phase = 0;
      let rng = 98765;
      const formantGain = (freq: number) => {
        const g1 = 1 / (1 + Math.pow((freq - F1) / 140, 2));
        const g2 = 0.75 / (1 + Math.pow((freq - F2) / 210, 2));
        const g3 = 0.45 / (1 + Math.pow((freq - F3) / 280, 2));
        return 0.18 + g1 + g2 + g3;
      };

      for (let i = 0; i < total; i++) {
        const t = i / sr;
        const env =
          Math.min(1, t / 0.035) * Math.min(1, Math.max(0, (opts.durSec - t) / 0.04));
        const microJitter =
          Math.sin(2 * Math.PI * 19 * t) * (jitter * 0.55) +
          Math.sin(2 * Math.PI * 31 * t) * (jitter * 0.45);
        const f0 = opts.f0At(t) * Math.pow(2, microJitter / 1200);
        phase += (2 * Math.PI * f0) / sr;

        let s = 0;
        for (let h = 1; h <= 12; h++) {
          const fh = f0 * h;
          if (fh > 4200) break;
          s += (formantGain(fh) / Math.pow(h, 0.75)) * Math.sin(phase * h);
        }
        rng = (rng * 1664525 + 1013904223) >>> 0;
        const nVal = ((rng / 0xffffffff) * 2 - 1) * breath;
        out[pad + i] = (s * 0.32 * amp + nVal) * env;
      }
      return out;
    };

    const runStream = (stream: Float32Array) => {
      tracker.reset();
      const triggered: number[] = [];
      const highlighted = new Set<number>();
      const primaryHighlighted = new Set<number>();
      for (let pos = 4096; pos <= stream.length; pos += hop) {
        const frame = engine.analyzeFrame(stream.subarray(pos - 4096, pos), sr, {
          minRms: 0.0022
        });
        const tracked = tracker.update(frame, (pos / sr) * 1000, {
          minRms: 0.0022,
          rejectVoice: true
        });
        triggered.push(...tracked.triggeredMidis);
        for (const m of tracked.activeMidis) highlighted.add(m);
        if (tracked.primary) primaryHighlighted.add(tracked.primary.midi);
      }
      return { triggered, highlighted: [...highlighted], primaryHighlighted: [...primaryHighlighted] };
    };

    // 8 realistic child (Oli) & adult speech cases tested both cold-started and after silence -> ZERO triggers & ZERO highlights!
    const speechSpecs: Array<{
      label: string;
      opts: Omit<Parameters<typeof synthSpeechStream>[0], 'padSec'>;
    }> = [
      {
        label: 'child fast phrase ("Mirá papá")',
        opts: {
          durSec: 0.7,
          f0At: (t) => 270 + 115 * Math.sin(Math.PI * (t / 0.7)) + 25 * Math.sin(2 * Math.PI * 4.5 * t)
        }
      },
      {
        label: 'child rising question ("¿Cuál era?")',
        opts: {
          durSec: 0.6,
          f0At: (t) => 255 + 150 * (t / 0.6) + 12 * Math.sin(2 * Math.PI * 5.2 * t)
        }
      },
      {
        label: 'child falling phrase ("Ya está")',
        opts: {
          durSec: 0.6,
          f0At: (t) => 365 - 125 * (t / 0.6) + 10 * Math.sin(2 * Math.PI * 5 * t)
        }
      },
      {
        label: 'child held breathy vowel ("Eeeeh")',
        opts: {
          durSec: 0.65,
          f0At: (t) => 310 * Math.pow(2, (24 * Math.sin(2 * Math.PI * 5.4 * t)) / 1200),
          breath: 0.025
        }
      },
      {
        label: 'child close low-breath vowel right on E4 ("Maaa")',
        opts: {
          durSec: 0.65,
          f0At: (t) => 329.63 * Math.pow(2, (19 * Math.sin(2 * Math.PI * 5.6 * t)) / 1200),
          amp: 0.3,
          breath: 0.008
        }
      },
      {
        label: 'child short monotone word ("Sí")',
        opts: {
          durSec: 0.22,
          f0At: (t) => 293.66 * Math.pow(2, (26 * (t / 0.22)) / 1200),
          amp: 0.24
        }
      },
      {
        label: 'child flat humming near C4',
        opts: {
          durSec: 0.45,
          f0At: (t) => 261.63 * Math.pow(2, (14 * Math.sin(2 * Math.PI * 5.5 * t) + 8 * (t / 0.45)) / 1200),
          amp: 0.25,
          breath: 0.01
        }
      },
      {
        label: 'adult dad coaching ("Muy bien Oli")',
        opts: {
          durSec: 0.75,
          f0At: (t) => 142 + 38 * Math.sin(2 * Math.PI * 2.2 * t) + 8 * Math.sin(2 * Math.PI * 5.5 * t),
          formants: [520, 1350, 2450],
          amp: 0.26
        }
      }
    ];

    for (const padSec of [0, 0.12]) {
      for (const sc of speechSpecs) {
        const res = runStream(synthSpeechStream({ ...sc.opts, padSec }));
        expect(res.triggered, `${sc.label} (pad=${padSec}) must not trigger keys`).toEqual([]);
        expect(res.highlighted, `${sc.label} (pad=${padSec}) must not highlight keys`).toEqual([]);
      }
    }

    // Talking + striking a real piano C4 (MIDI 60) simultaneously -> detects ONLY C4 (and highlights it!)
    const talkAndPlay = synthSpeechStream({
      durSec: 0.9,
      f0At: (t) => 315 + 75 * Math.sin(2 * Math.PI * 2.1 * t) + 12 * Math.sin(2 * Math.PI * 5.3 * t),
      amp: 0.16
    });
    const c4Start = Math.floor(0.28 * sr);
    const c4Len = Math.floor(0.45 * sr);
    const c4Freq = midiToFrequency(60);
    const pianoHarm = [0.22, 0.72, 0.55, 0.32, 0.18];
    for (let i = 0; i < c4Len && c4Start + i < talkAndPlay.length; i++) {
      const t = i / sr;
      const env = Math.min(1, t / 0.008) * Math.exp(-t * 2.6);
      let s = 0;
      for (let k = 0; k < pianoHarm.length; k++) {
        s += pianoHarm[k] * Math.sin(2 * Math.PI * c4Freq * (k + 1) * t);
      }
      talkAndPlay[c4Start + i] += s * 0.22 * env;
    }
    const mixedRes = runStream(talkAndPlay);
    expect(mixedRes.triggered).toEqual([60]);
    expect(mixedRes.primaryHighlighted).toContain(60);

    // Detuned +35c C4 must trigger ONLY 60 with zero adjacent-semitone 61 ghost
    const detunedStream = new Float32Array(Math.floor(sr * 0.65));
    const detF0 = midiToFrequency(60) * Math.pow(2, 35 / 1200);
    const dStart = Math.floor(0.1 * sr);
    for (let i = 0; i < Math.floor(0.45 * sr); i++) {
      const t = i / sr;
      const env = Math.min(1, t / 0.008) * Math.exp(-t * 2.8);
      let s = 0;
      for (let k = 0; k < pianoHarm.length; k++) {
        s += pianoHarm[k] * Math.sin(2 * Math.PI * detF0 * (k + 1) * t);
      }
      detunedStream[dStart + i] = s * 0.22 * env;
    }
    const detRes = runStream(detunedStream);
    expect(detRes.triggered).toEqual([60]);
  });

  it('handles odd-harmonic FM/square cheap keyboard tones and ±45c detuning without dead zones', () => {
    const engine = new PolyphonicPitchEngine();
    for (const midi of [48, 52, 55, 60, 64, 67, 72, 76, 84]) {
      const fmBuf = synthTone(midi, [0.04, 0.05, 1.0, 0.04, 0.75, 0.03, 0.45], { inharm: 0 });
      const fmRes = engine.analyzeFrame(fmBuf, 48000, { minRms: 0.0022 });
      expect(fmRes.primary?.midi, `FM odd harmonics MIDI ${midi}`).toBe(midi);

      const detunedBuf = synthTone(midi, [0.45, 0.7, 0.45, 0.25], { detuneCents: 42 });
      const detRes = engine.analyzeFrame(detunedBuf, 48000, { minRms: 0.0022 });
      expect(detRes.primary?.midi, `Detuned +42c MIDI ${midi}`).toBe(midi);
    }
  });

  it('builds Oli exact 49-key layout (29 white + 20 black = 49 keys, Do2..Do6)', () => {
    const range = resolveKeyboardRange([55, 79], 'oli-49');
    expect(range).toEqual(OLI_49_KEY_RANGE);
    const layout = buildKeyboardLayout(range[0], range[1]);
    expect(layout.length).toBe(49);
    expect(layout.filter((k) => !k.isBlack).length).toBe(29);
    expect(layout.filter((k) => k.isBlack).length).toBe(20);
  });
});

// Genuine PRNG room-noise generators (true broadband spectrum, NOT 2-sine pseudo-noise)
function makePrng(seed = 1234567) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return (s / 0xffffffff) * 2 - 1;
  };
}

function generateRealNoise(
  len: number,
  targetRms: number,
  kind: 'white' | 'pink' | 'brown',
  sr = 48000,
  seed = 42
): Float32Array {
  const out = new Float32Array(len);
  if (targetRms <= 0) return out;
  const rng = makePrng(seed);

  if (kind === 'white') {
    for (let i = 0; i < len; i++) out[i] = rng();
  } else if (kind === 'pink') {
    let b0 = 0;
    let b1 = 0;
    let b2 = 0;
    let b3 = 0;
    let b4 = 0;
    let b5 = 0;
    let b6 = 0;
    for (let i = 0; i < len; i++) {
      const w = rng();
      b0 = 0.99886 * b0 + w * 0.0555179;
      b1 = 0.99332 * b1 + w * 0.0750759;
      b2 = 0.969 * b2 + w * 0.153852;
      b3 = 0.8665 * b3 + w * 0.3104856;
      b4 = 0.55 * b4 + w * 0.5329522;
      b5 = -0.7616 * b5 - w * 0.016898;
      out[i] = b0 + b1 + b2 + b3 + b4 + b5 + b6 + w * 0.5362;
      b6 = w * 0.115926;
    }
  } else {
    let br = 0;
    for (let i = 0; i < len; i++) {
      br = 0.985 * br + rng() * 0.1;
      out[i] = br;
    }
  }

  // Apply realistic 55 Hz 2nd-order HPF (matching micListener capture chain) on pink/brown room noise
  if (kind !== 'white') {
    const w0 = (2 * Math.PI * 55) / sr;
    const cosW = Math.cos(w0);
    const alpha = Math.sin(w0) / (2 * 0.707);
    const a0 = 1 + alpha;
    const hb0 = (1 + cosW) / 2 / a0;
    const hb1 = -(1 + cosW) / a0;
    const hb2 = (1 + cosW) / 2 / a0;
    const ha1 = (-2 * cosW) / a0;
    const ha2 = (1 - alpha) / a0;
    let x1 = 0;
    let x2 = 0;
    let y1 = 0;
    let y2 = 0;
    for (let i = 0; i < len; i++) {
      const x0 = out[i];
      const y0 = hb0 * x0 + hb1 * x1 + hb2 * x2 - ha1 * y1 - ha2 * y2;
      x2 = x1;
      x1 = x0;
      y2 = y1;
      y1 = y0;
      out[i] = y0;
    }
  }

  let sumSq = 0;
  const start = Math.min(4000, len >> 2);
  for (let i = start; i < len; i++) sumSq += out[i] * out[i];
  const rms = Math.sqrt(sumSq / Math.max(1, len - start));
  const scale = rms > 0 ? targetRms / rms : 0;
  for (let i = 0; i < len; i++) out[i] *= scale;
  return out;
}

function synthDecayPianoStream(
  len: number,
  startSample: number,
  midi: number,
  amp: number,
  harmonics: number[],
  sr = 48000,
  inharm = 0.0003
): Float32Array {
  const out = new Float32Array(len);
  const f0 = midiToFrequency(midi);
  for (let i = startSample; i < len; i++) {
    const t = (i - startSample) / sr;
    const env = Math.min(1, t / 0.008) * Math.exp(-t * 2.5);
    let s = 0;
    for (let k = 0; k < harmonics.length; k++) {
      const n = k + 1;
      const fn = f0 * n * Math.sqrt(1 + inharm * n * n);
      s += harmonics[k] * Math.sin(2 * Math.PI * fn * t + k * 0.37);
    }
    out[i] = s * amp * env;
  }
  return out;
}

function measureRmsSlice(buf: Float32Array, from: number, to: number): number {
  let sum = 0;
  for (let i = from; i < to; i++) sum += buf[i] * buf[i];
  return Math.sqrt(sum / Math.max(1, to - from));
}

describe('Volume-1 Quiet Piano Sensitivity, Real-Noise Robustness & API Contract (M1-M5)', () => {
  const SR = 48000;
  const HOP = 800; // 16.67ms @ 60fps
  const M1_MIDIS = [36, 40, 43, 48, 52, 55, 60, 64, 67, 72, 76, 84];
  const PIANO_H = [0.55, 0.3, 0.16, 0.08, 0.04];

  it('supports overloaded analyzeFrame(buf, sr, minRms, { snrScale }), engine.reset(), and short <4096 buffers', () => {
    const engine = new PolyphonicPitchEngine();
    const shortBuf = synthTone(60, PIANO_H, { len: 2048, amp: 0.004, noise: 0 });
    const res4Arg = engine.analyzeFrame(shortBuf, SR, 0.00018, { snrScale: 1.0 });
    expect(res4Arg.primary?.midi).toBe(60);

    const res3ArgNum = engine.analyzeFrame(shortBuf, SR, 0.00018);
    expect(res3ArgNum.primary?.midi).toBe(60);

    // Calling reset() clears adaptive temporal noise floor cleanly between loud and quiet sessions
    const loudBuf = synthTone(69, PIANO_H, { len: 4096, amp: 0.4, noise: 0 });
    engine.analyzeFrame(loudBuf, SR, 0.00018);
    engine.reset();
    const quietBuf = synthTone(60, PIANO_H, { len: 4096, amp: 0.0008, noise: 0 });
    const resAfterReset = engine.analyzeFrame(quietBuf, SR, 0.00018, { snrScale: 0.9 });
    expect(resAfterReset.primary?.midi).toBe(60);
  });

  it('M1: detects Volume-1 single notes (C2..C6) at amp=0.0005..0.01 clean and under real pink/white/brown noise with voice filter ON', () => {
    const runSingleNote = (
      midi: number,
      amp: number,
      noiseKind: 'none' | 'pink' | 'white' | 'brown',
      snrDb: number,
      minRms = 0.00018,
      snrScale = 1.0
    ) => {
      const engine = new PolyphonicPitchEngine();
      const tracker = new PolyphonicPianoTracker();
      const len = Math.floor(SR * 0.8);
      const start = 4096 + 7 * HOP; // aligned with 800-sample hop grid (~202ms warmup)
      const piano = synthDecayPianoStream(len, start, midi, amp, PIANO_H, SR);
      const sigRms = measureRmsSlice(piano, start, start + Math.floor(SR * 0.25));
      const mix = new Float32Array(len);
      if (noiseKind === 'none') {
        mix.set(piano);
      } else {
        const noiseRms = sigRms / Math.pow(10, snrDb / 20);
        const noise = generateRealNoise(len, noiseRms, noiseKind, SR, midi * 37 + 11);
        for (let i = 0; i < len; i++) mix[i] = piano[i] + noise[i];
      }

      const triggered: number[] = [];
      let onsetMs = -1;
      for (let pos = 4096; pos <= len; pos += HOP) {
        const nowMs = (pos / SR) * 1000;
        const frame = engine.analyzeFrame(mix.subarray(pos - 4096, pos), SR, minRms, {
          snrScale
        });
        const tracked = tracker.update(frame, nowMs, { minRms, rejectVoice: true });
        for (const m of tracked.triggeredMidis) {
          triggered.push(m);
          if (m === midi && onsetMs < 0) onsetMs = nowMs - (start / SR) * 1000;
        }
      }
      return { triggered, onsetMs };
    };

    // 100% accuracy & low latency across C2..C6 for clean amp = 0.001, 0.002, 0.005, 0.01 (normal preset)
    for (const amp of [0.001, 0.002, 0.005, 0.01]) {
      for (const midi of M1_MIDIS) {
        const { triggered, onsetMs } = runSingleNote(midi, amp, 'none', 99);
        expect(triggered, `clean amp=${amp} MIDI ${midi}`).toEqual([midi]);
        const maxLat = midi >= 48 ? 85 : 105;
        expect(onsetMs, `clean latency amp=${amp} MIDI ${midi}`).toBeLessThanOrEqual(maxLat);
      }
    }

    // 100% accuracy across C2..C6 at amp = 0.001 under +15 dB pink, +10 dB pink, and +10 dB white noise
    for (const [kind, snrDb] of [
      ['pink', 15],
      ['pink', 10],
      ['white', 10]
    ] as const) {
      for (const midi of M1_MIDIS) {
        const { triggered } = runSingleNote(midi, 0.001, kind, snrDb);
        expect(triggered, `amp=0.001 ${kind} +${snrDb}dB MIDI ${midi}`).toEqual([midi]);
      }
    }

    // Ultra-quiet amp = 0.0005 (~-75 dBFS RMS, suave preset): 100% clean, >= 10/12 under +6 dB pink noise, 0 false MIDIs
    for (const midi of M1_MIDIS) {
      const clean = runSingleNote(midi, 0.0005, 'none', 99, 0.00012, 0.88);
      expect(clean.triggered, `clean amp=0.0005 MIDI ${midi}`).toEqual([midi]);
    }
    let ultraQuietPink6Hits = 0;
    for (const midi of M1_MIDIS) {
      const res = runSingleNote(midi, 0.0005, 'pink', 6, 0.00012, 0.88);
      expect(
        res.triggered.every((m) => m === midi),
        `amp=0.0005 pink +6dB MIDI ${midi} false MIDI`
      ).toBe(true);
      if (res.triggered.includes(midi)) ultraQuietPink6Hits++;
    }
    expect(ultraQuietPink6Hits).toBeGreaterThanOrEqual(10);

    // amp = 0.001 under +6 dB pink noise (normal preset): >= 10/12 (0 false MIDIs)
    let vol1Pink6Hits = 0;
    for (const midi of M1_MIDIS) {
      const res = runSingleNote(midi, 0.001, 'pink', 6);
      expect(
        res.triggered.every((m) => m === midi),
        `amp=0.001 pink +6dB MIDI ${midi} false MIDI`
      ).toBe(true);
      if (res.triggered.includes(midi)) vol1Pink6Hits++;
    }
    expect(vol1Pink6Hits).toBeGreaterThanOrEqual(10);
  });

  it('M2: recovers quiet weak & missing fundamentals across C2..C6 at Volume 1 under real pink noise (voice filter ON)', () => {
    const testMidis = [36, 48, 52, 60, 64, 67, 72, 76, 84];
    const profiles = [
      { name: 'missing f0', h: [0, 0.8, 0.6, 0.35, 0.2], snrs: [99, 10, 6] },
      { name: 'weak f0', h: [0.06, 0.7, 0.55, 0.35, 0.2], snrs: [99, 10, 6] },
      { name: 'dominant 2nd', h: [0.12, 0.85, 0.15, 0.1, 0.05], snrs: [99] },
      { name: 'dominant 3rd', h: [0.08, 0.22, 0.85, 0.1, 0.08], snrs: [99, 6] },
      { name: 'odd FM', h: [0.04, 0.05, 1.0, 0.04, 0.75, 0.03, 0.45], snrs: [99] }
    ];

    for (const prof of profiles) {
      for (const snrDb of prof.snrs) {
        for (const midi of testMidis) {
          const engine = new PolyphonicPitchEngine();
          const tracker = new PolyphonicPianoTracker();
          const len = Math.floor(SR * 0.8);
          const start = Math.floor(SR * 0.2);
          const piano = synthDecayPianoStream(
            len,
            start,
            midi,
            0.0015,
            prof.h,
            SR,
            prof.name === 'odd FM' ? 0 : 0.0003
          );
          const mix = new Float32Array(len);
          if (snrDb === 99) {
            mix.set(piano);
          } else {
            const sigRms = measureRmsSlice(piano, start, start + Math.floor(SR * 0.25));
            const noise = generateRealNoise(
              len,
              sigRms / Math.pow(10, snrDb / 20),
              'pink',
              SR,
              midi * 19 + 5
            );
            for (let i = 0; i < len; i++) mix[i] = piano[i] + noise[i];
          }
          const triggered: number[] = [];
          for (let pos = 4096; pos <= len; pos += HOP) {
            const frame = engine.analyzeFrame(mix.subarray(pos - 4096, pos), SR, 0.00018);
            const tracked = tracker.update(frame, (pos / SR) * 1000, {
              minRms: 0.00018,
              rejectVoice: true
            });
            triggered.push(...tracked.triggeredMidis);
          }
          expect(triggered, `${prof.name} snr=${snrDb} MIDI ${midi}`).toEqual([midi]);
        }
      }
    }
  });

  it('M3: tracks quiet Volume-1 polyphonic chords and repeated strikes under +10 dB real pink noise with zero double triggers', () => {
    const chords = [
      [76, 75],
      [45, 52],
      [45, 76],
      [60, 64, 67],
      [45, 52, 69]
    ];
    for (const chord of chords) {
      for (const [amp, snrDb] of [
        [0.0015, 99],
        [0.0015, 10],
        [0.003, 10]
      ] as const) {
        const engine = new PolyphonicPitchEngine();
        const tracker = new PolyphonicPianoTracker();
        const len = Math.floor(SR * 0.85);
        const start = Math.floor(SR * 0.2);
        const mix = new Float32Array(len);
        for (const m of chord) {
          const p = synthDecayPianoStream(len, start, m, amp, [0.45, 0.35, 0.22, 0.12], SR);
          for (let i = 0; i < len; i++) mix[i] += p[i];
        }
        if (snrDb < 99) {
          const sigRms = measureRmsSlice(mix, start, start + Math.floor(SR * 0.25));
          const noise = generateRealNoise(len, sigRms / Math.pow(10, snrDb / 20), 'pink', SR, 701);
          for (let i = 0; i < len; i++) mix[i] += noise[i];
        }
        const triggered: number[] = [];
        for (let pos = 4096; pos <= len; pos += HOP) {
          const frame = engine.analyzeFrame(mix.subarray(pos - 4096, pos), SR, 0.00018);
          const tracked = tracker.update(frame, (pos / SR) * 1000, {
            minRms: 0.00018,
            rejectVoice: true
          });
          triggered.push(...tracked.triggeredMidis);
        }
        const sortedGot = [...triggered].sort((a, b) => a - b);
        const sortedExpected = [...chord].sort((a, b) => a - b);
        expect(sortedGot, `Chord [${chord}] amp=${amp} snr=${snrDb}`).toEqual(sortedExpected);
      }
    }

    // Quiet Volume-1 Para Elisa repeated strikes + legato (amp = 0.002 + room pink noise)
    const engine = new PolyphonicPitchEngine();
    const tracker = new PolyphonicPianoTracker();
    const totalSamples = Math.floor(SR * 2.1);
    const stream = generateRealNoise(totalSamples, 0.00025, 'pink', SR, 909);
    const addQuietStrike = (midi: number, startSec: number, durSec: number, amp = 0.0025) => {
      const start = Math.floor(startSec * SR);
      const len = Math.floor(durSec * SR);
      const f0 = midiToFrequency(midi);
      const h = [0.15, 0.72, 0.55, 0.3, 0.18];
      for (let i = 0; i < len && start + i < totalSamples; i++) {
        const t = i / SR;
        const env = Math.min(1, t / 0.008) * Math.exp(-t * 3.2);
        let s = 0;
        for (let k = 0; k < h.length; k++) s += h[k] * Math.sin(2 * Math.PI * f0 * (k + 1) * t);
        stream[start + i] += s * amp * env;
      }
    };
    addQuietStrike(76, 0.15, 0.6);
    addQuietStrike(75, 0.48, 0.55);
    addQuietStrike(76, 0.82, 0.5);
    addQuietStrike(76, 1.25, 0.5);

    const seq: number[] = [];
    for (let pos = 4096; pos < totalSamples; pos += HOP) {
      const frame = engine.analyzeFrame(stream.subarray(pos - 4096, pos), SR, 0.00018);
      const tracked = tracker.update(frame, (pos / SR) * 1000, {
        minRms: 0.00018,
        rejectVoice: true
      });
      seq.push(...tracked.triggeredMidis);
    }
    expect(seq).toEqual([76, 75, 76, 76]);
  });

  it('M4: rejects quiet and noisy child/adult speech at amp=0.02..0.08 with zero triggers or highlights', () => {
    const synthSpeech = (
      durSec: number,
      padSec: number,
      f0At: (t: number) => number,
      amp: number,
      formants: [number, number, number] = [720, 1850, 2950]
    ) => {
      const pad = Math.floor(SR * padSec);
      const total = Math.floor(SR * durSec);
      const out = new Float32Array(pad + total);
      const [F1, F2, F3] = formants;
      let phase = 0;
      let rng = 98765;
      const formantGain = (freq: number) =>
        0.18 +
        1 / (1 + Math.pow((freq - F1) / 140, 2)) +
        0.75 / (1 + Math.pow((freq - F2) / 210, 2)) +
        0.45 / (1 + Math.pow((freq - F3) / 280, 2));

      for (let i = 0; i < total; i++) {
        const t = i / SR;
        const env = Math.min(1, t / 0.035) * Math.min(1, Math.max(0, (durSec - t) / 0.04));
        const mj = Math.sin(2 * Math.PI * 19 * t) * 4.4 + Math.sin(2 * Math.PI * 31 * t) * 3.6;
        const f0 = f0At(t) * Math.pow(2, mj / 1200);
        phase += (2 * Math.PI * f0) / SR;
        let s = 0;
        for (let h = 1; h <= 12; h++) {
          if (f0 * h > 4200) break;
          s += (formantGain(f0 * h) / Math.pow(h, 0.75)) * Math.sin(phase * h);
        }
        rng = (rng * 1664525 + 1013904223) >>> 0;
        const breath = ((rng / 0xffffffff) * 2 - 1) * 0.015 * (amp / 0.22);
        out[pad + i] = (s * 0.32 * amp + breath) * env;
      }
      return out;
    };

    const specs = [
      {
        label: 'child phrase',
        dur: 0.7,
        f0At: (t: number) => 270 + 115 * Math.sin(Math.PI * (t / 0.7)) + 25 * Math.sin(2 * Math.PI * 4.5 * t)
      },
      {
        label: 'child held vowel',
        dur: 0.65,
        f0At: (t: number) => 329.63 * Math.pow(2, (19 * Math.sin(2 * Math.PI * 5.6 * t)) / 1200)
      },
      {
        label: 'child flat hum',
        dur: 0.45,
        f0At: (t: number) =>
          261.63 * Math.pow(2, (14 * Math.sin(2 * Math.PI * 5.5 * t) + 8 * (t / 0.45)) / 1200)
      },
      {
        label: 'adult dad',
        dur: 0.75,
        f0At: (t: number) => 142 + 38 * Math.sin(2 * Math.PI * 2.2 * t) + 8 * Math.sin(2 * Math.PI * 5.5 * t),
        formants: [520, 1350, 2450] as [number, number, number]
      }
    ];

    for (const amp of [0.02, 0.05, 0.08]) {
      for (const noiseRms of [0, 0.002]) {
        for (const sp of specs) {
          const engine = new PolyphonicPitchEngine();
          const tracker = new PolyphonicPianoTracker();
          const stream = synthSpeech(sp.dur, 0.12, sp.f0At, amp, sp.formants);
          if (noiseRms > 0) {
            const n = generateRealNoise(stream.length, noiseRms, 'pink', SR, 888);
            for (let i = 0; i < stream.length; i++) stream[i] += n[i];
          }
          const triggered: number[] = [];
          const highlighted = new Set<number>();
          for (let pos = 4096; pos <= stream.length; pos += HOP) {
            const frame = engine.analyzeFrame(stream.subarray(pos - 4096, pos), SR, 0.00018);
            const tracked = tracker.update(frame, (pos / SR) * 1000, {
              minRms: 0.00018,
              rejectVoice: true
            });
            triggered.push(...tracked.triggeredMidis);
            for (const m of tracked.activeMidis) highlighted.add(m);
          }
          expect(triggered, `${sp.label} amp=${amp} noise=${noiseRms} triggers`).toEqual([]);
          expect([...highlighted], `${sp.label} amp=${amp} noise=${noiseRms} highlights`).toEqual([]);
        }
      }
    }
  });

  it('M5: produces zero false triggers on multi-second silence, white/pink/brown noise, 50/60 Hz AC hum, and key clacks', () => {
    const len = Math.floor(SR * 2.4);
    const scenarios: Array<{ name: string; buf: Float32Array }> = [
      { name: 'silence', buf: new Float32Array(len) },
      { name: 'white 0.002', buf: generateRealNoise(len, 0.002, 'white', SR, 1) },
      { name: 'white 0.04', buf: generateRealNoise(len, 0.04, 'white', SR, 2) },
      { name: 'pink 0.001', buf: generateRealNoise(len, 0.001, 'pink', SR, 3) },
      { name: 'pink 0.01', buf: generateRealNoise(len, 0.01, 'pink', SR, 4) },
      { name: 'brown 0.003', buf: generateRealNoise(len, 0.003, 'brown', SR, 5) },
      { name: 'brown 0.02', buf: generateRealNoise(len, 0.02, 'brown', SR, 6) }
    ];

    // 50 Hz (Argentina) & 60 Hz AC mains hum + harmonics
    for (const base of [50, 60]) {
      const hum = generateRealNoise(len, 0.0005, 'pink', SR, base);
      for (let i = 0; i < len; i++) {
        const t = i / SR;
        hum[i] +=
          0.008 * Math.sin(2 * Math.PI * base * t) +
          0.004 * Math.sin(2 * Math.PI * base * 2 * t) +
          0.002 * Math.sin(2 * Math.PI * base * 3 * t) +
          0.001 * Math.sin(2 * Math.PI * base * 4 * t);
      }
      scenarios.push({ name: `${base}Hz AC hum`, buf: hum });
    }

    // Percussive plastic key clacks (short 8ms broadband transients every 300ms)
    const clacks = generateRealNoise(len, 0.0006, 'pink', SR, 77);
    const clackRng = makePrng(31415);
    for (let k = 0; k < 6; k++) {
      const start = Math.floor((0.25 + k * 0.35) * SR);
      const clackLen = Math.floor(0.012 * SR);
      for (let i = 0; i < clackLen && start + i < len; i++) {
        const env = Math.exp(-(i / SR) * 350);
        clacks[start + i] += clackRng() * 0.05 * env;
      }
    }
    scenarios.push({ name: 'plastic key clacks', buf: clacks });

    for (const sc of scenarios) {
      const engine = new PolyphonicPitchEngine();
      const tracker = new PolyphonicPianoTracker();
      const triggered: number[] = [];
      for (let pos = 4096; pos <= len; pos += HOP) {
        const frame = engine.analyzeFrame(sc.buf.subarray(pos - 4096, pos), SR, 0.00018);
        const tracked = tracker.update(frame, (pos / SR) * 1000, {
          minRms: 0.00018,
          rejectVoice: true
        });
        triggered.push(...tracked.triggeredMidis);
      }
      expect(triggered, `${sc.name} must produce 0 false triggers`).toEqual([]);
    }
  });

  it('tracks sequential & simultaneous octave (C4->C5) and twelfth (C3->G4) jumps/chords at loud and quiet volumes', () => {
    const addNote = (buf: Float32Array, midi: number, startSec: number, durSec: number, amp: number) => {
      const start = Math.floor(startSec * SR);
      const len = Math.floor(durSec * SR);
      const f0 = midiToFrequency(midi);
      for (let i = 0; i < len && start + i < buf.length; i++) {
        const t = i / SR;
        const env = Math.min(1, t / 0.008) * Math.exp(-t * 2.5);
        let s = 0;
        for (let k = 0; k < PIANO_H.length; k++) {
          const n = k + 1;
          s += PIANO_H[k] * Math.sin(2 * Math.PI * f0 * n * Math.sqrt(1 + 0.0003 * n * n) * t + k * 0.37);
        }
        buf[start + i] += s * amp * env;
      }
    };

    const run = (buf: Float32Array) => {
      const engine = new PolyphonicPitchEngine();
      const tracker = new PolyphonicPianoTracker();
      const triggered: number[] = [];
      for (let pos = 4096; pos <= buf.length; pos += HOP) {
        const frame = engine.analyzeFrame(buf.subarray(pos - 4096, pos), SR, 0.00018);
        const tracked = tracker.update(frame, (pos / SR) * 1000, {
          minRms: 0.00018,
          rejectVoice: true
        });
        triggered.push(...tracked.triggeredMidis);
      }
      return triggered;
    };

    for (const amp of [0.15, 0.003]) {
      // Sequential octave (60 -> 72) and twelfth (48 -> 67)
      const seq = new Float32Array(Math.floor(SR * 1.4));
      addNote(seq, 60, 0.1, 0.55, amp);
      addNote(seq, 72, 0.28, 0.45, amp);
      addNote(seq, 48, 0.75, 0.55, amp);
      addNote(seq, 67, 0.93, 0.45, amp);
      expect(run(seq), `Sequential octave & twelfth amp=${amp}`).toEqual([60, 72, 48, 67]);

      // Simultaneous octave [60+72] and twelfth [48+67]
      const sim = new Float32Array(Math.floor(SR * 1.3));
      addNote(sim, 60, 0.15, 0.5, amp);
      addNote(sim, 72, 0.15, 0.5, amp);
      addNote(sim, 48, 0.75, 0.5, amp);
      addNote(sim, 67, 0.75, 0.5, amp);
      const simGot = run(sim);
      expect([...simGot].sort((a, b) => a - b), `Simultaneous octave & twelfth amp=${amp}`).toEqual([
        48, 60, 67, 72
      ]);
    }
  });

  it('tracks Volume-1 notes under post-micListener filtered room noise + hum and Vol-6 -> Vol-1 transitions', () => {
    const applyBiquad = (
      buf: Float32Array,
      b0: number,
      b1: number,
      b2: number,
      a1: number,
      a2: number
    ) => {
      let x1 = 0;
      let x2 = 0;
      let y1 = 0;
      let y2 = 0;
      for (let i = 0; i < buf.length; i++) {
        const x0 = buf[i];
        const y0 = b0 * x0 + b1 * x1 + b2 * x2 - a1 * y1 - a2 * y2;
        x2 = x1;
        x1 = x0;
        y2 = y1;
        y1 = y0;
        buf[i] = y0;
      }
    };

    const genFilteredRoom = (len: number, rmsTarget: number, withHum: boolean, seed: number) => {
      const rng = makePrng(seed);
      const base = new Float32Array(len);
      let b0 = 0;
      let b1 = 0;
      let b2 = 0;
      let b3 = 0;
      let b4 = 0;
      let b5 = 0;
      let b6 = 0;
      for (let i = 0; i < len; i++) {
        const w = rng();
        b0 = 0.99886 * b0 + w * 0.0555179;
        b1 = 0.99332 * b1 + w * 0.0750759;
        b2 = 0.969 * b2 + w * 0.153852;
        b3 = 0.8665 * b3 + w * 0.3104856;
        b4 = 0.55 * b4 + w * 0.5329522;
        b5 = -0.7616 * b5 - w * 0.016898;
        let v = b0 + b1 + b2 + b3 + b4 + b5 + b6 + w * 0.5362;
        b6 = w * 0.115926;
        if (withHum) {
          const t = i / SR;
          v +=
            0.8 * Math.sin(2 * Math.PI * 50 * t) +
            0.3 * Math.sin(2 * Math.PI * 100 * t) +
            0.15 * Math.sin(2 * Math.PI * 150 * t);
        }
        base[i] = v;
      }
      // Exact micListener biquad chain: 50Hz notch Q=8 -> 55Hz HPF Q=0.707 -> 7500Hz LPF Q=0.707
      {
        const w0 = (2 * Math.PI * 50) / SR;
        const c = Math.cos(w0);
        const a = Math.sin(w0) / 16;
        const a0 = 1 + a;
        applyBiquad(base, 1 / a0, (-2 * c) / a0, 1 / a0, (-2 * c) / a0, (1 - a) / a0);
      }
      {
        const w0 = (2 * Math.PI * 55) / SR;
        const c = Math.cos(w0);
        const a = Math.sin(w0) / (2 * 0.707);
        const a0 = 1 + a;
        applyBiquad(base, (1 + c) / 2 / a0, -(1 + c) / a0, (1 + c) / 2 / a0, (-2 * c) / a0, (1 - a) / a0);
      }
      {
        const w0 = (2 * Math.PI * 7500) / SR;
        const c = Math.cos(w0);
        const a = Math.sin(w0) / (2 * 0.707);
        const a0 = 1 + a;
        applyBiquad(base, (1 - c) / 2 / a0, (1 - c) / a0, (1 - c) / 2 / a0, (-2 * c) / a0, (1 - a) / a0);
      }
      const rms = measureRmsSlice(base, 4000, len);
      const sc = rmsTarget / Math.max(1e-9, rms);
      for (let i = 0; i < len; i++) base[i] *= sc;
      return base;
    };

    // 1. Post-micListener filtered room noise (RMS=0.001 + 50/100/150Hz hum), amp=0.005: >= 11/12 (100% E2..C6)
    let roomHits = 0;
    for (const midi of M1_MIDIS) {
      const mix = genFilteredRoom(Math.floor(SR * 0.9), 0.001, true, midi * 31 + 7);
      const piano = synthDecayPianoStream(mix.length, Math.floor(SR * 0.25), midi, 0.005, PIANO_H, SR);
      for (let i = 0; i < mix.length; i++) mix[i] += piano[i];
      const engine = new PolyphonicPitchEngine();
      const tracker = new PolyphonicPianoTracker();
      const trigs: number[] = [];
      for (let pos = 4096; pos <= mix.length; pos += HOP) {
        const f = engine.analyzeFrame(mix.subarray(pos - 4096, pos), SR, 0.00018);
        const t = tracker.update(f, (pos / SR) * 1000, { minRms: 0.00018, rejectVoice: true });
        trigs.push(...t.triggeredMidis);
      }
      expect(trigs.every((m) => m === midi), `filtered room MIDI ${midi} no false MIDI`).toBe(true);
      if (trigs.length === 1 && trigs[0] === midi) roomHits++;
      if (midi >= 40) {
        expect(trigs, `filtered room amp=0.005 E2..C6 MIDI ${midi}`).toEqual([midi]);
      }
    }
    expect(roomHits).toBeGreaterThanOrEqual(11);

    // 2. Vol-6 C4 (0.35, 0.5s) -> Vol-1 E4 (0.001, 0.5s) -> Vol-1 G4 (0.0008, 0.5s) in post-filter pink 0.0005
    const seqMix = genFilteredRoom(Math.floor(SR * 2.2), 0.0005, false, 77);
    for (const [m, st, a] of [
      [60, 0.15, 0.35],
      [64, 0.95, 0.001],
      [67, 1.55, 0.0008]
    ] as const) {
      const start = Math.floor(st * SR);
      const dur = Math.floor(0.5 * SR);
      const f0 = midiToFrequency(m);
      for (let i = 0; i < dur && start + i < seqMix.length; i++) {
        const t = i / SR;
        const env = Math.min(1, t / 0.008) * Math.exp(-t * 2.5);
        let s = 0;
        for (let k = 0; k < PIANO_H.length; k++) {
          const n = k + 1;
          s += PIANO_H[k] * Math.sin(2 * Math.PI * f0 * n * Math.sqrt(1 + 0.0003 * n * n) * t + k * 0.37);
        }
        seqMix[start + i] += s * a * env;
      }
    }
    const engine = new PolyphonicPitchEngine();
    const tracker = new PolyphonicPianoTracker();
    const seqTrigs: number[] = [];
    for (let pos = 4096; pos <= seqMix.length; pos += HOP) {
      const f = engine.analyzeFrame(seqMix.subarray(pos - 4096, pos), SR, 0.00018);
      const t = tracker.update(f, (pos / SR) * 1000, { minRms: 0.00018, rejectVoice: true });
      seqTrigs.push(...t.triggeredMidis);
    }
    expect(seqTrigs).toEqual([60, 64, 67]);
  });

  it('rejects slow-drift adult male voice near C3 under both normal and suave presets, and avoids speech+piano double-triggers', () => {
    // Slow-drift male C3: 130.8 * 2^((18*t + 7*sin(2*pi*5.2*t))/1200)
    const durSec = 0.85;
    const pad = Math.floor(SR * 0.12);
    const total = Math.floor(SR * durSec);
    const maleStream = new Float32Array(pad + total);
    const [F1, F2, F3] = [500, 1250, 2400];
    let phase = 0;
    let rng = 98765;
    const fg = (freq: number) =>
      0.18 +
      1 / (1 + Math.pow((freq - F1) / 140, 2)) +
      0.75 / (1 + Math.pow((freq - F2) / 210, 2)) +
      0.45 / (1 + Math.pow((freq - F3) / 280, 2));
    for (let i = 0; i < total; i++) {
      const t = i / SR;
      const env = Math.min(1, t / 0.035) * Math.min(1, Math.max(0, (durSec - t) / 0.04));
      const f0 = 130.8 * Math.pow(2, (18 * t + 7 * Math.sin(2 * Math.PI * 5.2 * t)) / 1200);
      phase += (2 * Math.PI * f0) / SR;
      let s = 0;
      for (let h = 1; h <= 12; h++) {
        if (f0 * h > 4200) break;
        s += (fg(f0 * h) / Math.pow(h, 0.75)) * Math.sin(phase * h);
      }
      rng = (rng * 1664525 + 1013904223) >>> 0;
      maleStream[pad + i] = (s * 0.32 * 0.15 + ((rng / 0xffffffff) * 2 - 1) * 0.015) * env;
    }

    for (const [label, minRms, snrScale] of [
      ['normal', 0.00018, 1.0],
      ['suave', 0.00012, 0.88]
    ] as const) {
      const engine = new PolyphonicPitchEngine();
      const tracker = new PolyphonicPianoTracker();
      const trigs: number[] = [];
      const hl = new Set<number>();
      for (let pos = 4096; pos <= maleStream.length; pos += HOP) {
        const f = engine.analyzeFrame(maleStream.subarray(pos - 4096, pos), SR, minRms, { snrScale });
        const t = tracker.update(f, (pos / SR) * 1000, { minRms, rejectVoice: true });
        trigs.push(...t.triggeredMidis);
        for (const m of t.activeMidis) hl.add(m);
      }
      expect(trigs, `slow-drift male C3 (${label}) triggers`).toEqual([]);
      expect([...hl], `slow-drift male C3 (${label}) highlights`).toEqual([]);
    }

    // Speech(0.08) + C4(0.015): single clean trigger [60], no duplicate
    const mixLen = Math.floor(SR * 0.9);
    const mixed = new Float32Array(mixLen);
    const [cF1, cF2, cF3] = [720, 1850, 2950];
    const cfg = (freq: number) =>
      0.18 +
      1 / (1 + Math.pow((freq - cF1) / 140, 2)) +
      0.75 / (1 + Math.pow((freq - cF2) / 210, 2)) +
      0.45 / (1 + Math.pow((freq - cF3) / 280, 2));
    phase = 0;
    rng = 98765;
    for (let i = 0; i < mixLen; i++) {
      const t = i / SR;
      const env = Math.min(1, t / 0.035) * Math.min(1, Math.max(0, (0.9 - t) / 0.04));
      const mj = Math.sin(2 * Math.PI * 19 * t) * 4.4 + Math.sin(2 * Math.PI * 31 * t) * 3.6;
      const f0 =
        (315 + 75 * Math.sin(2 * Math.PI * 2.1 * t) + 12 * Math.sin(2 * Math.PI * 5.3 * t)) *
        Math.pow(2, mj / 1200);
      phase += (2 * Math.PI * f0) / SR;
      let s = 0;
      for (let h = 1; h <= 12; h++) {
        if (f0 * h > 4200) break;
        s += (cfg(f0 * h) / Math.pow(h, 0.75)) * Math.sin(phase * h);
      }
      rng = (rng * 1664525 + 1013904223) >>> 0;
      mixed[i] = (s * 0.32 * 0.08 + ((rng / 0xffffffff) * 2 - 1) * 0.008) * env;
    }
    const c4 = synthDecayPianoStream(
      mixLen,
      Math.floor(0.28 * SR),
      60,
      0.015,
      [0.22, 0.72, 0.55, 0.32, 0.18],
      SR,
      0.0003
    );
    for (let i = 0; i < mixLen; i++) mixed[i] += c4[i];

    const eng = new PolyphonicPitchEngine();
    const tr = new PolyphonicPianoTracker();
    const mixedTrigs: number[] = [];
    for (let pos = 4096; pos <= mixLen; pos += HOP) {
      const f = eng.analyzeFrame(mixed.subarray(pos - 4096, pos), SR, 0.00018);
      const t = tr.update(f, (pos / SR) * 1000, { minRms: 0.00018, rejectVoice: true });
      mixedTrigs.push(...t.triggeredMidis);
    }
    expect(mixedTrigs).toEqual([60]);
  });
});


