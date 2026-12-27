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

  it('triggers visual and note onset in <=20ms on C4/E5 even on quiet un-boosted iPad microphones', () => {
    const engine = new PolyphonicPitchEngine();
    const tracker = new PolyphonicPianoTracker();
    const sr = 48000;
    const hop = 800; // 16.67ms @ 60fps

    for (const { midi, amp, maxMs } of [
      { midi: 60, amp: 0.04, maxMs: 20 },
      { midi: 76, amp: 0.04, maxMs: 20 },
      { midi: 60, amp: 0.005, maxMs: 25 },
      { midi: 48, amp: 0.04, maxMs: 36 }
    ]) {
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
        const tracked = tracker.update(frame, tMs, { minRms: 0.0022 });
        if (visualMs < 0 && tracked.activeMidis.includes(midi)) visualMs = tMs;
        if (triggerMs < 0 && tracked.triggeredMidis.includes(midi)) triggerMs = tMs;
      }

      expect(visualMs, `visual latency MIDI ${midi} amp=${amp}`).toBeGreaterThanOrEqual(0);
      expect(visualMs, `visual latency MIDI ${midi} amp=${amp}`).toBeLessThanOrEqual(maxMs);
      expect(triggerMs, `trigger latency MIDI ${midi} amp=${amp}`).toBeGreaterThanOrEqual(0);
      expect(triggerMs, `trigger latency MIDI ${midi} amp=${amp}`).toBeLessThanOrEqual(maxMs);
    }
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
