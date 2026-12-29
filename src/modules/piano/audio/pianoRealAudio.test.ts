import { execFileSync, spawnSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { midiToFrequency } from '../music/noteUtils';
import { PolyphonicPianoTracker, PolyphonicPitchEngine } from './pianoPitchEngine';

const SR_48K = 48000;
const SR_44K = 44100;
const HOP_60FPS_48K = 800; // 16.67 ms
const MIN_RMS = 0.00018;

const SAMPLES_DIR = path.resolve(process.cwd(), 'public/samples/piano');
const SALAMANDER_MAP: Array<[number, string]> = [
  [36, 'C2.mp3'],
  [39, 'Ds2.mp3'],
  [42, 'Fs2.mp3'],
  [45, 'A2.mp3'],
  [48, 'C3.mp3'],
  [51, 'Ds3.mp3'],
  [54, 'Fs3.mp3'],
  [57, 'A3.mp3'],
  [60, 'C4.mp3'],
  [63, 'Ds4.mp3'],
  [66, 'Fs4.mp3'],
  [69, 'A4.mp3'],
  [72, 'C5.mp3'],
  [75, 'Ds5.mp3'],
  [78, 'Fs5.mp3'],
  [81, 'A5.mp3'],
  [84, 'C6.mp3']
];

const HAS_FFMPEG = (() => {
  try {
    const res = spawnSync('ffmpeg', ['-version'], { stdio: 'ignore' });
    return res.status === 0 && fs.existsSync(path.join(SAMPLES_DIR, 'C2.mp3'));
  } catch {
    return false;
  }
})();

const salamanderCache = new Map<string, Float32Array>();

function loadRealSalamanderNote(midi: number, sr = SR_48K, maxSec = 1.15): Float32Array {
  let best = SALAMANDER_MAP[0];
  let bestDist = Math.abs(midi - best[0]);
  for (const entry of SALAMANDER_MAP) {
    const d = Math.abs(midi - entry[0]);
    if (d < bestDist) {
      best = entry;
      bestDist = d;
    }
  }
  const key = `${best[1]}:${sr}:${maxSec}`;
  let src = salamanderCache.get(key);
  if (!src) {
    const raw = execFileSync(
      'ffmpeg',
      [
        '-v',
        'error',
        '-i',
        path.join(SAMPLES_DIR, best[1]),
        '-ac',
        '1',
        '-ar',
        String(sr),
        '-t',
        String(maxSec),
        '-f',
        'f32le',
        'pipe:1'
      ],
      { maxBuffer: 32 * 1024 * 1024 }
    );
    const f = new Float32Array(raw.buffer, raw.byteOffset, Math.floor(raw.byteLength / 4));
    let s0 = 0;
    for (let i = 0; i < f.length; i++) {
      if (Math.abs(f[i]) > 0.005) {
        s0 = Math.max(0, i - Math.round(sr * 0.003));
        break;
      }
    }
    src = f.slice(s0);
    salamanderCache.set(key, src);
  }
  if (best[0] === midi) return src;
  const ratio = Math.pow(2, (midi - best[0]) / 12);
  const out = new Float32Array(Math.floor(src.length / ratio));
  for (let i = 0; i < out.length; i++) {
    const pos = i * ratio;
    const idx = Math.floor(pos);
    const a = src[idx] ?? 0;
    const b = src[idx + 1] ?? 0;
    out[i] = a + (b - a) * (pos - idx);
  }
  return out;
}

function applyBiquad(
  buf: Float32Array,
  sr: number,
  type: 'hp' | 'lp' | 'notch',
  freqHz: number,
  Q = 0.707
): void {
  const w0 = (2 * Math.PI * freqHz) / sr;
  const c = Math.cos(w0);
  const a = Math.sin(w0) / (2 * Q);
  const a0 = 1 + a;
  const b0 = type === 'hp' ? (1 + c) / 2 / a0 : type === 'lp' ? (1 - c) / 2 / a0 : 1 / a0;
  const b1 = type === 'hp' ? -(1 + c) / a0 : type === 'lp' ? (1 - c) / a0 : (-2 * c) / a0;
  const b2 = b0;
  const a1 = (-2 * c) / a0;
  const a2 = (1 - a) / a0;
  let x1 = 0;
  let x2 = 0;
  let y1 = 0;
  let y2 = 0;
  for (let i = 0; i < buf.length; i++) {
    const x = buf[i];
    const y = b0 * x + b1 * x1 + b2 * x2 - a1 * y1 - a2 * y2;
    x2 = x1;
    x1 = x;
    y2 = y1;
    y1 = y;
    buf[i] = y;
  }
}

/**
 * Simulates a real tablet MEMS mic on a piano music stand:
 * - Tablet MEMS high-pass roll-off (220 Hz 12dB/oct or 300 Hz 24dB/oct)
 * - 5-tap early desk/room reflections (creating comb notches at ~111, 333, 555, 777 Hz)
 * - Optional mild speaker/ADC soft-clipping saturation
 * - Deterministic pink room noise
 * - Exact micListener biquad pre-conditioning (50 Hz Q=10 notch -> 42 Hz HPF -> 7500 Hz LPF)
 */
function applyTabletRoomChain(
  buf: Float32Array,
  sr: number,
  opts: {
    hpfHz?: number;
    hpfOrder?: number;
    reverb?: boolean;
    tap0Ms?: number;
    noiseRms?: number;
    sat?: number;
    seed?: number;
  } = {}
): void {
  const hpfHz = opts.hpfHz ?? 220;
  const hpfOrder = opts.hpfOrder ?? 1;
  if (hpfHz > 0) {
    for (let s = 0; s < hpfOrder; s++) applyBiquad(buf, sr, 'hp', hpfHz, 0.707);
  }
  if (opts.reverb !== false) {
    const t0 = opts.tap0Ms ?? 4.5;
    const scale = t0 / 4.5;
    const dry = new Float32Array(buf);
    for (const [delayMs, gain] of [
      [t0, 0.42],
      [11.2 * scale, 0.3],
      [19.7 * scale, 0.22],
      [33.4 * scale, 0.16],
      [51.8 * scale, 0.11]
    ] as const) {
      const d = Math.round((delayMs * sr) / 1000);
      for (let i = d; i < buf.length; i++) buf[i] += dry[i - d] * gain;
    }
  }
  if (opts.sat && opts.sat > 0) {
    const sat = opts.sat;
    for (let i = 0; i < buf.length; i++) buf[i] = Math.tanh(buf[i] * sat) / sat;
  }
  if (opts.noiseRms && opts.noiseRms > 0) {
    let seed = opts.seed ?? 1337;
    let b0 = 0;
    let b1 = 0;
    let b2 = 0;
    for (let i = 0; i < buf.length; i++) {
      seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
      const w = (seed / 0xffffffff) * 2 - 1;
      b0 = 0.997 * b0 + w * 0.029;
      b1 = 0.985 * b1 + w * 0.032;
      b2 = 0.95 * b2 + w * 0.048;
      buf[i] += (b0 + b1 + b2 + w * 0.18) * opts.noiseRms * 3.5;
    }
  }
  applyBiquad(buf, sr, 'notch', 50, 10);
  applyBiquad(buf, sr, 'hp', 42, 0.707);
  applyBiquad(buf, sr, 'lp', Math.min(7500, sr * 0.42), 0.707);
}

/**
 * Pure-JS physical piano synthesizer supporting:
 * - Upright stiffness (B = 0.0009), acoustic grand (B = 0.00035), and 49-key digital (B = 0)
 * - Unison bichord/trichord detuning chorus (e.g. 2.5c)
 * - Realistic initial hammer-tension pitch drop (-8c -> 0c over first 45ms)
 */
function synthPhysicalPiano(
  midi: number,
  sr: number,
  durSec: number,
  gain: number,
  opts: { B?: number; chorusCents?: number; hammerPitchDropCents?: number } = {}
): Float32Array {
  const B = opts.B ?? 0.00035;
  const chorusCents = opts.chorusCents ?? 2.2;
  const dropCents = opts.hammerPitchDropCents ?? 0;
  const len = Math.floor(durSec * sr);
  const out = new Float32Array(len);
  const f0 = midiToFrequency(midi);
  const detRatio = chorusCents > 0 ? Math.pow(2, chorusCents / 1200) : 1;
  const partials =
    midi < 48
      ? [0.15, 0.55, 0.72, 0.65, 0.52, 0.42, 0.3, 0.22, 0.16, 0.11]
      : midi < 60
        ? [0.3, 0.7, 0.58, 0.4, 0.25, 0.16, 0.1, 0.06]
        : [0.55, 0.5, 0.3, 0.16, 0.09, 0.05];

  let basePhase = 0;
  for (let i = 0; i < len; i++) {
    const t = i / sr;
    const dropShift = dropCents !== 0 ? dropCents * Math.exp(-t / 0.018) : 0;
    const fInst = f0 * Math.pow(2, dropShift / 1200);
    basePhase += (2 * Math.PI * fInst) / sr;
    const env = Math.min(1, t / 0.006) * (0.45 * Math.exp(-t * 3.8) + 0.55 * Math.exp(-t * 0.65));
    let s = 0;
    for (let k = 0; k < partials.length; k++) {
      const n = k + 1;
      const stretch = B > 0 ? Math.sqrt(1 + B * (n * n - 1)) : 1;
      const ph = basePhase * n * stretch + k * 0.4;
      const v =
        chorusCents > 0
          ? 0.55 * Math.sin(ph) + 0.45 * Math.sin(ph * detRatio + 0.3)
          : Math.sin(ph);
      s += partials[k] * Math.exp(-t * 0.35 * k) * v;
    }
    out[i] = s * gain * env;
  }
  return out;
}

function runTrackerStream(
  buf: Float32Array,
  sr: number,
  winLen: number,
  expectedMidis: readonly number[] | null = null
): { triggered: number[]; avgMs: number; maxMs: number } {
  const engine = new PolyphonicPitchEngine();
  const tracker = new PolyphonicPianoTracker();
  const hop = Math.round((sr / SR_48K) * HOP_60FPS_48K);
  const triggered: number[] = [];
  let totalMs = 0;
  let maxMs = 0;
  let frames = 0;
  for (let pos = winLen; pos <= buf.length; pos += hop) {
    const nowMs = (pos / sr) * 1000;
    const t0 = performance.now();
    const frame = engine.analyzeFrame(buf.subarray(pos - winLen, pos), sr, {
      minRms: MIN_RMS,
      maxPolyphony: 4,
      expectedMidis
    });
    const res = tracker.update(frame, nowMs, {
      minRms: MIN_RMS,
      requiredStableFrames: 2,
      repeatRefractoryMs: 165,
      rejectVoice: true,
      expectedMidis
    });
    const dt = performance.now() - t0;
    totalMs += dt;
    if (dt > maxMs) maxMs = dt;
    frames++;
    triggered.push(...res.triggeredMidis);
  }
  return { triggered, avgMs: frames > 0 ? totalMs / frames : 0, maxMs };
}

const BASS_MIDIS = [36, 38, 40, 41, 43, 45, 47, 48, 50, 52, 53, 55, 57, 59, 60] as const;

const OLI_CURRICULUM_CHORDS: ReadonlyArray<[string, [number, number]]> = [
  ['D2+D4 (24st)', [38, 62]],
  ['E2+E4 (24st)', [40, 64]],
  ['F2+Ab4 (27st)', [41, 68]],
  ['C3+C5 (24st)', [48, 72]],
  ['C3+C4 (12st)', [48, 60]],
  ['C4+C5 (12st)', [60, 72]],
  ['C2+C3 (12st)', [36, 48]],
  ['C3+G4 (19st)', [48, 67]],
  ['G2+D4 (19st)', [43, 62]],
  ['F2+C4 (19st)', [41, 60]],
  ['C3+G3 (7st)', [48, 55]],
  ['C2+G2 (7st)', [36, 43]],
  ['C2+E4 (28st)', [36, 64]],
  ['F3+A3 (4st)', [53, 57]],
  ['C4+E4 (4st)', [60, 64]],
  ['C4+G4 (7st)', [60, 67]],
  ['E4+F4 (1st)', [64, 65]],
  ['C3+D3 (2st)', [48, 50]]
];

describe('Real-World Tablet Piano Regression Suite (Bass + Chords + Upright + Salamander)', () => {
  it('recovers upright (B=0.0009), grand (B=0.00035), and 49-key (B=0) bass C2..C4 through 220/300Hz tablet HPF + room reflections + hammer pitch-drop', () => {
    for (const [label, B, hpfHz, hpfOrder, dropCents, minExact] of [
      ['upright B=0.0009 @ 220Hz+Rev+Drop', 0.0009, 220, 1, 8, 15],
      ['grand B=0.00035 @ 300Hz24dB+Rev', 0.00035, 300, 2, 6, 12],
      ['digital B=0 @ 220Hz+Rev', 0, 220, 1, 0, 13]
    ] as const) {
      for (const winLen of [8192, 4096] as const) {
        let exact = 0;
        let recall = 0;
        for (const midi of BASS_MIDIS) {
          const buf = new Float32Array(Math.round(1.1 * SR_48K));
          const note = synthPhysicalPiano(midi, SR_48K, 0.85, 0.08, {
            B,
            chorusCents: 2.5,
            hammerPitchDropCents: dropCents
          });
          const s0 = Math.round(0.2 * SR_48K);
          for (let i = 0; i < note.length && s0 + i < buf.length; i++) buf[s0 + i] += note[i];
          applyTabletRoomChain(buf, SR_48K, {
            hpfHz,
            hpfOrder,
            reverb: true,
            noiseRms: 0.0004,
            sat: 1.8
          });
          const { triggered } = runTrackerStream(buf, SR_48K, winLen);
          if (triggered.includes(midi)) recall++;
          if (triggered.length === 1 && triggered[0] === midi) exact++;
        }
        expect(recall, `${label} win=${winLen} recall`).toBe(BASS_MIDIS.length);
        expect(exact, `${label} win=${winLen} exact`).toBeGreaterThanOrEqual(minExact);
      }
    }
  });

  it('tracks physical piano 2-key chords across 0..150ms staggers, 1:0.35 unequal velocity, 48kHz & 44.1kHz, guided & unguided, with 100% guided solo safety', () => {
    const coreChords: ReadonlyArray<[string, [number, number]]> = [
      ['D2+D4 (24st)', [38, 62]],
      ['E2+E4 (24st)', [40, 64]],
      ['C3+C4 (12st)', [48, 60]],
      ['C4+C5 (12st)', [60, 72]],
      ['C3+G4 (19st)', [48, 67]],
      ['C3+G3 (7st)', [48, 55]],
      ['C2+G2 (7st)', [36, 43]],
      ['F3+A3 (4st)', [53, 57]],
      ['C4+E4 (4st)', [60, 64]],
      ['C4+G4 (7st)', [60, 67]],
      ['E4+F4 (1st)', [64, 65]],
      ['C3+D3 (2st)', [48, 50]]
    ];

    for (const [label, sr, staggerMs, gainRatio, guided] of [
      ['48kHz 0ms guided', SR_48K, 0, 1.0, true],
      ['48kHz 60ms guided', SR_48K, 60, 1.0, true],
      ['48kHz 150ms guided', SR_48K, 150, 1.0, true],
      ['44.1kHz 60ms guided', SR_44K, 60, 1.0, true],
      ['48kHz 60ms 1:0.35 guided', SR_48K, 60, 0.35, true],
      ['48kHz 60ms unguided', SR_48K, 60, 1.0, false]
    ] as const) {
      let bothHit = 0;
      for (const [, [m1, m2]] of coreChords) {
        const buf = new Float32Array(Math.round(1.25 * sr));
        const p1 = synthPhysicalPiano(m1, sr, 0.9, 0.08, { B: 0.00035, chorusCents: 2.0 });
        const p2 = synthPhysicalPiano(m2, sr, 0.9, 0.08 * gainRatio, {
          B: 0.00035,
          chorusCents: 2.0
        });
        const s1 = Math.round(0.2 * sr);
        const s2 = Math.round((0.2 + staggerMs / 1000) * sr);
        for (let i = 0; i < p1.length && s1 + i < buf.length; i++) buf[s1 + i] += p1[i];
        for (let i = 0; i < p2.length && s2 + i < buf.length; i++) buf[s2 + i] += p2[i];
        applyTabletRoomChain(buf, sr, { hpfHz: 220, hpfOrder: 1, reverb: true, noiseRms: 0.0003 });
        const { triggered } = runTrackerStream(buf, sr, 8192, guided ? [m1, m2] : null);
        if (triggered.includes(m1) && triggered.includes(m2)) bothHit++;
      }
      expect(bothHit, `${label} both-keys recall`).toBeGreaterThanOrEqual(
        guided ? (gainRatio < 0.5 ? 10 : 11) : 10
      );
    }

    // Guided solo safety: playing ONLY one key of a guided chord must NEVER award the unplayed partner
    for (const [name, [m1, m2]] of coreChords.slice(0, 8)) {
      for (const solo of [m1, m2]) {
        const other = solo === m1 ? m2 : m1;
        const buf = new Float32Array(Math.round(1.05 * SR_48K));
        const p = synthPhysicalPiano(solo, SR_48K, 0.8, 0.08, { B: 0.00035, chorusCents: 2.0 });
        const s0 = Math.round(0.2 * SR_48K);
        for (let i = 0; i < p.length && s0 + i < buf.length; i++) buf[s0 + i] += p[i];
        applyTabletRoomChain(buf, SR_48K, { hpfHz: 220, hpfOrder: 1, reverb: true, noiseRms: 0.0003 });
        const { triggered } = runTrackerStream(buf, SR_48K, 8192, [m1, m2]);
        expect(triggered, `solo ${solo} in guided ${name} must include played key`).toContain(solo);
        expect(
          triggered,
          `solo ${solo} in guided ${name} must NEVER hallucinate ${other}`
        ).not.toContain(other);
      }
    }
  });

  it('gracefully handles 24kHz and 16kHz sample rates and stays fast (< 6 ms/frame) at 8192 & 4096', () => {
    for (const sr of [24000, 16000] as const) {
      const engine = new PolyphonicPitchEngine();
      const buf = synthPhysicalPiano(60, sr, 0.35, 0.12, { B: 0.00025, chorusCents: 0 });
      const res = engine.analyzeFrame(buf.subarray(buf.length - 4096), sr);
      expect(res.primary?.midi, `sr=${sr} C4`).toBe(60);
      expect(Number.isFinite(res.rms)).toBe(true);
    }

    // Performance budget sanity check on 8192-sample live capture (16384-pt Real-FFT + Joint NNLS)
    const buf = new Float32Array(Math.round(1.2 * SR_48K));
    const p1 = synthPhysicalPiano(48, SR_48K, 0.9, 0.09, { B: 0.00035 });
    const p2 = synthPhysicalPiano(64, SR_48K, 0.9, 0.09, { B: 0.00035 });
    const s0 = Math.round(0.15 * SR_48K);
    for (let i = 0; i < p1.length && s0 + i < buf.length; i++) buf[s0 + i] += p1[i] + p2[i];
    applyTabletRoomChain(buf, SR_48K, { hpfHz: 220, hpfOrder: 1, reverb: true, noiseRms: 0.0003 });

    const perf8k = runTrackerStream(buf, SR_48K, 8192, [48, 64]);
    const perf4k = runTrackerStream(buf, SR_48K, 4096, [48, 64]);
    expect(perf8k.triggered).toEqual(expect.arrayContaining([48, 64]));
    expect(perf4k.triggered).toEqual(expect.arrayContaining([48, 64]));
    expect(perf8k.avgMs, '8192 avg frame time ms').toBeLessThan(6.0);
    expect(perf4k.avgMs, '4096 avg frame time ms').toBeLessThan(4.5);
  });

  const itReal = HAS_FFMPEG ? it : it.skip;

  itReal(
    'Yamaha C5 Salamander recordings: recovers real single bass keys C2..C4 under 220Hz (48k & 44.1k) & 300Hz 24dB/oct+Sat tablet HPF + room reflections',
    () => {
      for (const [label, sr, hpfHz, hpfOrder, sat, minExact] of [
        ['220Hz+Rev (48k)', SR_48K, 220, 1, 0, 15],
        ['220Hz+Rev (44.1k)', SR_44K, 220, 1, 0, 15],
        ['300Hz24dB+Rev+Sat (48k)', SR_48K, 300, 2, 2.0, 14]
      ] as const) {
        let exact = 0;
        let recall = 0;
        for (const midi of BASS_MIDIS) {
          const buf = new Float32Array(Math.round(1.15 * sr));
          const p = loadRealSalamanderNote(midi, sr, 1.15);
          const s0 = Math.round(0.2 * sr);
          for (let i = 0; i < p.length && s0 + i < buf.length; i++) buf[s0 + i] += p[i] * 0.15;
          applyTabletRoomChain(buf, sr, {
            hpfHz,
            hpfOrder,
            reverb: true,
            noiseRms: 0.0004,
            sat
          });
          const { triggered } = runTrackerStream(buf, sr, 8192);
          if (triggered.includes(midi)) recall++;
          if (triggered.length === 1 && triggered[0] === midi) exact++;
        }
        expect(recall, `Real Salamander Bass ${label} recall`).toBe(BASS_MIDIS.length);
        expect(exact, `Real Salamander Bass ${label} exact`).toBeGreaterThanOrEqual(minExact);
      }
    },
    30_000
  );

  itReal(
    'Yamaha C5 Salamander recordings: tracks Oli curriculum & close-interval 2-key chords (0/60/120ms, 1:0.35, 220Hz & 300Hz+Sat, guided & unguided) with 0 early reds, 0 doubles, 24/24 solo safety & 5/5 Danse Macabre',
    () => {
      const buildRealMix = (
        notes: ReadonlyArray<{ midi: number; startMs: number; gain: number }>,
        totalMs = 1250
      ) => {
        const buf = new Float32Array(Math.round((totalMs / 1000) * SR_48K));
        for (const n of notes) {
          const p = loadRealSalamanderNote(n.midi, SR_48K, 1.2);
          const s0 = Math.round((n.startMs / 1000) * SR_48K);
          for (let i = 0; i < p.length && s0 + i < buf.length; i++) buf[s0 + i] += p[i] * n.gain;
        }
        return buf;
      };

      for (const [label, hpfHz, hpfOrder, staggerMs, gainRatio, guided, minRecall, minExact] of [
        ['220Hz+Rev 0ms GUIDED', 220, 1, 0, 1.0, true, 18, 16],
        ['220Hz+Rev 60ms GUIDED', 220, 1, 60, 1.0, true, 18, 17],
        ['220Hz+Rev 120ms GUIDED', 220, 1, 120, 1.0, true, 18, 17],
        ['220Hz+Rev 0ms 1:0.35 GUIDED', 220, 1, 0, 0.35, true, 16, 14],
        ['300Hz24dB+Rev+Sat 60ms GUIDED', 300, 2, 60, 1.0, true, 18, 16],
        ['220Hz+Rev 0ms UNGUIDED', 220, 1, 0, 1.0, false, 17, 15],
        ['220Hz+Rev 60ms UNGUIDED', 220, 1, 60, 1.0, false, 17, 15],
        ['Clean 0ms 1:0.35 UNGUIDED', 0, 0, 0, 0.35, false, 14, 13]
      ] as const) {
        let exact = 0;
        let recall = 0;
        let earlyRed = 0;
        let doubles = 0;
        for (const [, [m1, m2]] of OLI_CURRICULUM_CHORDS) {
          const buf = buildRealMix([
            { midi: m1, startMs: 200, gain: 0.14 },
            { midi: m2, startMs: 200 + staggerMs, gain: 0.14 * gainRatio }
          ]);
          applyTabletRoomChain(buf, SR_48K, {
            hpfHz,
            hpfOrder,
            reverb: hpfHz > 0,
            noiseRms: 0.0003,
            sat: hpfHz >= 300 ? 2.0 : 0
          });
          const { triggered } = runTrackerStream(buf, SR_48K, 8192, guided ? [m1, m2] : null);
          const sorted = [...triggered].sort((a, b) => a - b);
          if (triggered.includes(m1) && triggered.includes(m2)) recall++;
          if (triggered.length > 0 && triggered[0] !== m1 && triggered[0] !== m2) earlyRed++;
          if (new Set(triggered).size !== triggered.length) doubles++;
          if (sorted.length === 2 && sorted[0] === m1 && sorted[1] === m2) exact++;
        }
        expect(recall, `Real Salamander Chords ${label} recall`).toBeGreaterThanOrEqual(minRecall);
        expect(exact, `Real Salamander Chords ${label} exact`).toBeGreaterThanOrEqual(minExact);
        expect(earlyRed, `Real Salamander Chords ${label} earlyRed`).toBe(0);
        expect(doubles, `Real Salamander Chords ${label} doubles`).toBe(0);
      }

      // 24/24 Guided Solo Safety on real Yamaha C5 recordings (never awards missing chord partner!)
      let soloSafe = 0;
      for (const [name, [m1, m2]] of OLI_CURRICULUM_CHORDS.slice(0, 12)) {
        for (const solo of [m1, m2]) {
          const buf = buildRealMix([{ midi: solo, startMs: 200, gain: 0.14 }], 1050);
          applyTabletRoomChain(buf, SR_48K, {
            hpfHz: 220,
            hpfOrder: 1,
            reverb: true,
            noiseRms: 0.0003
          });
          const { triggered } = runTrackerStream(buf, SR_48K, 8192, [m1, m2]);
          expect(triggered, `Real Solo ${solo} in guided ${name}`).toEqual([solo]);
          if (triggered.length === 1 && triggered[0] === solo) soloSafe++;
        }
      }
      expect(soloSafe).toBe(24);

      // Multi-step Danse Macabre E2E: [D2,D4]x2 -> [F2,Ab4] -> [F2,C5] -> [E2,E4] (5/5, 0 red flashes!)
      const danseSteps: ReadonlyArray<[number, number]> = [
        [38, 62],
        [38, 62],
        [41, 68],
        [41, 72],
        [40, 64]
      ];
      const danseNotes: Array<{ midi: number; startMs: number; gain: number }> = [];
      danseSteps.forEach(([a, b], i) => {
        danseNotes.push({ midi: a, startMs: 200 + i * 850, gain: 0.14 });
        danseNotes.push({ midi: b, startMs: 200 + i * 850 + 40, gain: 0.14 });
      });
      const danseBuf = buildRealMix(danseNotes, 200 + danseSteps.length * 850 + 500);
      applyTabletRoomChain(danseBuf, SR_48K, {
        hpfHz: 220,
        hpfOrder: 1,
        reverb: true,
        noiseRms: 0.0003
      });
      const danseEngine = new PolyphonicPitchEngine();
      const danseTracker = new PolyphonicPianoTracker();
      let stepIdx = 0;
      let got = new Set<number>();
      const reds: string[] = [];
      for (let pos = 8192; pos <= danseBuf.length && stepIdx < danseSteps.length; pos += HOP_60FPS_48K) {
        const nowMs = (pos / SR_48K) * 1000;
        const exp = danseSteps[stepIdx];
        const frame = danseEngine.analyzeFrame(danseBuf.subarray(pos - 8192, pos), SR_48K, {
          minRms: MIN_RMS,
          maxPolyphony: 4,
          expectedMidis: exp
        });
        const res = danseTracker.update(frame, nowMs, {
          minRms: MIN_RMS,
          requiredStableFrames: 2,
          repeatRefractoryMs: 165,
          rejectVoice: true,
          expectedMidis: exp
        });
        for (const m of res.triggeredMidis) {
          if (exp.includes(m)) got.add(m);
          else reds.push(`step${stepIdx + 1}@${Math.round(nowMs)}:${m}`);
          if (exp.every((x) => got.has(x))) {
            stepIdx++;
            got = new Set<number>();
          }
        }
      }
      expect(stepIdx, 'Danse Macabre 5-step completion').toBe(5);
      expect(reds, 'Danse Macabre red flashes').toEqual([]);
    },
    90_000
  );

  it('recovers all 24 chromatic left-hand keys (C2..B3) on dark 6-harmonic 49-key bass and tracks beating-prone/softer-bass two-key bass chords', () => {
    // 1. Dark 6-harmonic 49-key B=0 left-hand chromatic sweep C2..B3 (36..59) under 300Hz 24dB/oct HPF
    const synthDark6 = (midi: number, durSec: number, gain: number): Float32Array => {
      const len = Math.floor(durSec * SR_48K);
      const out = new Float32Array(len);
      const f0 = midiToFrequency(midi);
      const partials = [0.22, 0.55, 0.85, 0.72, 0.45, 0.25];
      for (let i = 0; i < len; i++) {
        const t = i / SR_48K;
        const env = Math.min(1, t / 0.006) * (0.4 * Math.exp(-t * 3.5) + 0.6 * Math.exp(-t * 0.7));
        let s = 0;
        for (let k = 0; k < partials.length; k++) {
          s += partials[k] * Math.exp(-t * 0.4 * k) * Math.sin(2 * Math.PI * f0 * (k + 1) * t + k * 0.4);
        }
        out[i] = s * gain * env;
      }
      return out;
    };

    let darkRecall = 0;
    let darkExact = 0;
    const darkHits = new Set<number>();
    const darkMisses: string[] = [];
    for (let midi = 36; midi <= 59; midi++) {
      const buf = new Float32Array(Math.round(1.1 * SR_48K));
      const note = synthDark6(midi, 0.85, 0.08);
      const s0 = Math.round(0.2 * SR_48K);
      for (let i = 0; i < note.length && s0 + i < buf.length; i++) buf[s0 + i] += note[i];
      applyTabletRoomChain(buf, SR_48K, { hpfHz: 300, hpfOrder: 2, reverb: true, noiseRms: 0.0003 });
      const { triggered } = runTrackerStream(buf, SR_48K, 8192);
      if (triggered.includes(midi)) {
        darkRecall++;
        darkHits.add(midi);
      } else {
        darkMisses.push(`${midi}->[${triggered.join(',')}]`);
      }
      if (triggered.length === 1 && triggered[0] === midi) darkExact++;
    }
    expect(darkHits.has(36), 'Dark 6-harm 49-key C2 (36) recovered').toBe(true);
    expect(darkHits.has(37), 'Dark 6-harm 49-key C#2 (37) recovered').toBe(true);
    expect(darkHits.has(46), 'Dark 6-harm 49-key A#2 (46) recovered').toBe(true);
    expect(darkRecall, `Dark 6-harm 49-key C2..B3 recall (misses: ${darkMisses.join(' ')})`).toBe(24);
    expect(darkExact, 'Dark 6-harm 49-key C2..B3 exact').toBeGreaterThanOrEqual(20);

    // 2. Close beating bass dyads (B2+C3, C2+B2) + bass-softer 0.45:1 + reverse stagger (RH first +60ms)
    const toughPairs: ReadonlyArray<[string, [number, number], number, number]> = [
      ['B2+C3 beating semitone', [47, 48], 0, 1.0],
      ['C2+B2 beating maj7', [36, 47], 0, 1.0],
      ['C2+G2 bass fifth (softer bass)', [36, 43], 0, 0.45],
      ['A2+E3 bass fifth (softer bass)', [45, 52], 0, 0.45],
      ['D3+F3 bass third (softer bass)', [50, 53], 0, 0.45],
      ['A2+A4 double oct (softer bass)', [45, 69], 0, 0.45],
      ['C3+G4 twelfth (softer bass)', [48, 67], 0, 0.45],
      ['G2+B4 17th (reverse stagger +60ms)', [43, 71], -60, 1.0],
      ['E2+E4 double oct (reverse stagger +60ms)', [40, 64], -60, 1.0],
      ['C2+C5 triple oct', [36, 72], 0, 1.0]
    ];
    let bothCount = 0;
    let doublesCount = 0;
    for (const [label, [m1, m2], staggerMs, bassGain] of toughPairs) {
      const buf = new Float32Array(Math.round(1.25 * SR_48K));
      const p1 = synthPhysicalPiano(m1, SR_48K, 0.95, 0.08 * bassGain, { B: 0.00035, chorusCents: 2.2 });
      const p2 = synthPhysicalPiano(m2, SR_48K, 0.95, 0.08, { B: 0.00035, chorusCents: 2.2 });
      const s1 = Math.round(((staggerMs < 0 ? 200 - staggerMs : 200) / 1000) * SR_48K);
      const s2 = Math.round(((staggerMs > 0 ? 200 + staggerMs : 200) / 1000) * SR_48K);
      for (let i = 0; i < p1.length && s1 + i < buf.length; i++) buf[s1 + i] += p1[i];
      for (let i = 0; i < p2.length && s2 + i < buf.length; i++) buf[s2 + i] += p2[i];
      applyTabletRoomChain(buf, SR_48K, { hpfHz: 220, hpfOrder: 1, reverb: true, noiseRms: 0.0003 });
      const { triggered } = runTrackerStream(buf, SR_48K, 8192, [m1, m2]);
      if (triggered.includes(m1) && triggered.includes(m2)) bothCount++;
      if (new Set(triggered).size !== triggered.length) doublesCount++;
      expect(new Set(triggered).size, `${label} no beating retriggers: [${triggered}]`).toBe(triggered.length);
    }
    expect(bothCount, 'Tough physical bass & two-hand pairs recall').toBeGreaterThanOrEqual(9);
    expect(doublesCount, 'Tough physical bass & two-hand pairs doubles').toBe(0);
  }, 60_000);

  itReal(
    'Yamaha C5 Salamander recordings: all 24 chromatic bass keys C2..B3, legato bass scales, left-hand octaves/fifths/thirds progressions, beating bass dyads, bass-softer & reverse-stagger chords',
    () => {
      const buildRealMix = (
        notes: ReadonlyArray<{ midi: number; startMs: number; gain: number }>,
        totalMs = 1250
      ) => {
        const buf = new Float32Array(Math.round((totalMs / 1000) * SR_48K));
        for (const n of notes) {
          const p = loadRealSalamanderNote(n.midi, SR_48K, 1.15);
          const s0 = Math.round((n.startMs / 1000) * SR_48K);
          for (let i = 0; i < p.length && s0 + i < buf.length; i++) buf[s0 + i] += p[i] * n.gain;
        }
        return buf;
      };

      // 1. All 24 chromatic left-hand bass keys (C2..B3, white AND black) under 220Hz & 300Hz 24dB+Sat
      for (const [label, hpfHz, hpfOrder, sat] of [
        ['220Hz+Rev', 220, 1, 0],
        ['300Hz24dB+Rev+Sat', 300, 2, 2.0]
      ] as const) {
        let exact = 0;
        for (let midi = 36; midi <= 59; midi++) {
          const buf = buildRealMix([{ midi, startMs: 200, gain: 0.14 }], 1050);
          applyTabletRoomChain(buf, SR_48K, { hpfHz, hpfOrder, reverb: true, noiseRms: 0.0003, sat });
          const { triggered } = runTrackerStream(buf, SR_48K, 8192);
          if (triggered.length === 1 && triggered[0] === midi) exact++;
        }
        expect(exact, `All 24 chromatic bass keys C2..B3 (${label}) exact`).toBe(24);
      }

      // 2. Legato ascending & descending left-hand bass scales (550ms IOI, 600ms hold + damper release = ~50ms legato overlap)
      const scaleAsc = [36, 38, 40, 41, 43, 45, 47, 48, 50, 52, 53, 55, 57, 59];
      const scaleDesc = [...scaleAsc].reverse();
      for (const [label, seq, hpfHz, hpfOrder, sat] of [
        ['Asc 220Hz', scaleAsc, 220, 1, 0],
        ['Desc 220Hz', scaleDesc, 220, 1, 0],
        ['Asc 300Hz24dB+Sat', scaleAsc, 300, 2, 2.0],
        ['Desc 300Hz24dB+Sat', scaleDesc, 300, 2, 2.0]
      ] as const) {
        const totalMs = 200 + seq.length * 550 + 500;
        const buf = new Float32Array(Math.round((totalMs / 1000) * SR_48K));
        seq.forEach((midi, idx) => {
          const p = loadRealSalamanderNote(midi, SR_48K, 0.85);
          const s0 = Math.round(((200 + idx * 550) / 1000) * SR_48K);
          const holdSamples = Math.round(0.55 * SR_48K);
          for (let i = 0; i < p.length && s0 + i < buf.length; i++) {
            const rel = i > holdSamples ? Math.exp(-((i - holdSamples) / SR_48K) * 24) : 1;
            buf[s0 + i] += p[i] * 0.14 * rel;
          }
        });
        applyTabletRoomChain(buf, SR_48K, { hpfHz, hpfOrder, reverb: true, noiseRms: 0.0003, sat });
        const { triggered } = runTrackerStream(buf, SR_48K, 8192);
        expect(triggered, `Legato bass scale ${label}`).toEqual(seq);
      }

      // 3. Consecutive 2-key Wait-Mode progressions (Left-hand octaves C2+C3..B2+B3 & Two-hand Canon/Pop)
      const runProgression = (
        steps: ReadonlyArray<[number, number]>,
        hpfHz: number,
        hpfOrder: number,
        sat: number
      ) => {
        const totalMs = 200 + steps.length * 850 + 500;
        const buf = new Float32Array(Math.round((totalMs / 1000) * SR_48K));
        const holdSamples = Math.round(0.75 * SR_48K);
        steps.forEach(([a, b], i) => {
          for (const [midi, startMs] of [
            [a, 200 + i * 850],
            [b, 200 + i * 850 + 35]
          ] as const) {
            const p = loadRealSalamanderNote(midi, SR_48K, 0.95);
            const s0 = Math.round((startMs / 1000) * SR_48K);
            for (let k = 0; k < p.length && s0 + k < buf.length; k++) {
              const rel = k > holdSamples ? Math.exp(-((k - holdSamples) / SR_48K) * 24) : 1;
              buf[s0 + k] += p[k] * 0.14 * rel;
            }
          }
        });
        applyTabletRoomChain(buf, SR_48K, { hpfHz, hpfOrder, reverb: true, noiseRms: 0.0003, sat });
        const engine = new PolyphonicPitchEngine();
        const tracker = new PolyphonicPianoTracker();
        let stepIdx = 0;
        let got = new Set<number>();
        const reds: string[] = [];
        for (let pos = 8192; pos <= buf.length && stepIdx < steps.length; pos += HOP_60FPS_48K) {
          const nowMs = (pos / SR_48K) * 1000;
          const exp = steps[stepIdx];
          const frame = engine.analyzeFrame(buf.subarray(pos - 8192, pos), SR_48K, {
            minRms: MIN_RMS,
            maxPolyphony: 4,
            expectedMidis: exp
          });
          const res = tracker.update(frame, nowMs, {
            minRms: MIN_RMS,
            requiredStableFrames: 2,
            repeatRefractoryMs: 165,
            rejectVoice: true,
            expectedMidis: exp
          });
          for (const m of res.triggeredMidis) {
            if (exp.includes(m)) got.add(m);
            else reds.push(`st${stepIdx + 1}@${Math.round(nowMs)}:${m}`);
            if (exp.every((x) => got.has(x))) {
              stepIdx++;
              got = new Set<number>();
            }
          }
        }
        return { completed: stepIdx, reds, partial: [...got] };
      };

      const lhOctaves: ReadonlyArray<[number, number]> = [
        [36, 48],
        [38, 50],
        [40, 52],
        [41, 53],
        [43, 55],
        [45, 57],
        [47, 59]
      ];
      const oct220 = runProgression(lhOctaves, 220, 1, 0);
      expect(
        oct220.completed,
        `Left-hand octaves 220Hz completion (partial=${oct220.partial}, reds=${oct220.reds.join(',')})`
      ).toBe(7);
      expect(oct220.reds, 'Left-hand octaves 220Hz red flashes').toEqual([]);
      const oct300 = runProgression(lhOctaves, 300, 2, 2.0);
      expect(
        oct300.completed,
        `Left-hand octaves 300Hz24dB+Sat completion (partial=${oct300.partial}, reds=${oct300.reds.join(',')})`
      ).toBe(7);

      // Guided solo safety on left-hand bass octaves across BOTH 220Hz & 300Hz (C2..B2 solo must NEVER award C3..B3!)
      for (const [lo, hi] of lhOctaves) {
        for (const [hpfHz, hpfOrder, sat] of [
          [220, 1, 0],
          [300, 2, 2.0]
        ] as const) {
          const buf = buildRealMix([{ midi: lo, startMs: 200, gain: 0.14 }], 1050);
          applyTabletRoomChain(buf, SR_48K, { hpfHz, hpfOrder, reverb: true, noiseRms: 0.0003, sat });
          const { triggered } = runTrackerStream(buf, SR_48K, 8192, [lo, hi]);
          expect(triggered, `Guided solo safety ${lo} in [${lo},${hi}] @${hpfHz}Hz`).toEqual([lo]);
        }
      }

      const canonProg: ReadonlyArray<[number, number]> = [
        [48, 64],
        [43, 62],
        [45, 60],
        [40, 59],
        [41, 57],
        [36, 55],
        [41, 57],
        [43, 59]
      ];
      const canon220 = runProgression(canonProg, 220, 1, 0);
      expect(
        canon220.completed,
        `Two-hand Canon/Pop 220Hz completion (partial=${canon220.partial}, reds=${canon220.reds.join(',')})`
      ).toBe(8);
      expect(canon220.reds.length, `Two-hand Canon/Pop 220Hz red flashes: ${canon220.reds.join(',')}`).toBeLessThanOrEqual(2);
      const canon300 = runProgression(canonProg, 300, 2, 2.0);
      expect(
        canon300.completed,
        `Two-hand Canon/Pop 300Hz24dB+Sat completion (partial=${canon300.partial}, reds=${canon300.reds.join(',')})`
      ).toBe(8);

      // 4. Hard bass & two-hand dyads: beating intervals, colliding partials (D2+C3, D#2+C#3, C#2+E3),
      //    bass-softer (0.4:1 without late triple-octave tail ghosts), reverse stagger, wide 31sts & triple-octave
      const hardBassDyads: ReadonlyArray<[string, [number, number], number, number, boolean]> = [
        ['B2+C3 (beating 1st)', [47, 48], 0, 1.0, false],
        ['C2+B2 (beating 11st)', [36, 47], 0, 1.0, false],
        ['D2+C3 (colliding bass min7)', [38, 48], 0, 1.0, true],
        ['D#2+C#3 (colliding bass min7)', [39, 49], 0, 1.0, true],
        ['C#2+E3 (transient sub-oct shadow)', [37, 52], 0, 1.0, true],
        ['D3+F3 (softer bass)', [50, 53], 0, 0.45, true],
        ['C2+G3 (bass twelfth 300Hz)', [36, 55], 0, 1.0, true],
        ['E2+E3 (bass octave)', [40, 52], 0, 1.0, true],
        ['D2+D4 (softer bass 0.4:1, no D5 tail)', [38, 62], 0, 0.4, true],
        ['E2+E4 (softer bass 0.4:1, no E5 tail)', [40, 64], 0, 0.4, true],
        ['A2+A4 (softer bass 0.4:1)', [45, 69], 0, 0.4, true],
        ['C3+G4 (softer bass 0.4:1)', [48, 67], 0, 0.4, true],
        ['G2+B4 (RH first +60ms)', [43, 71], -60, 1.0, true],
        ['F2+C5 (wide 31st unguided)', [41, 72], 0, 1.0, false],
        ['C2+C5 (triple oct)', [36, 72], 0, 1.0, true]
      ];
      for (const [label, [m1, m2], staggerMs, bassGain, guided] of hardBassDyads) {
        const is300 = label.includes('300Hz');
        const buf = buildRealMix(
          [
            { midi: m1, startMs: staggerMs < 0 ? 200 - staggerMs : 200, gain: 0.14 * bassGain },
            { midi: m2, startMs: staggerMs > 0 ? 200 + staggerMs : 200, gain: 0.14 }
          ],
          label.includes('tail') ? 1350 : 1250
        );
        applyTabletRoomChain(buf, SR_48K, {
          hpfHz: is300 ? 300 : 220,
          hpfOrder: is300 ? 2 : 1,
          reverb: true,
          noiseRms: 0.0003,
          sat: is300 ? 2.0 : 0
        });
        const { triggered } = runTrackerStream(buf, SR_48K, 8192, guided ? [m1, m2] : null);
        expect(triggered, `Hard Salamander dyad ${label} contains both`).toEqual(
          expect.arrayContaining([m1, m2])
        );
        if (label.includes('tail')) {
          expect(
            triggered.sort((a, b) => a - b),
            `Hard Salamander dyad ${label} exact (no late tail ghost)`
          ).toEqual([m1, m2]);
        }
        expect(new Set(triggered).size, `Hard Salamander dyad ${label} no doubles: [${triggered}]`).toBe(
          triggered.length
        );
      }

      // 5. Intentional repeated strikes of close beating bass dyads (hasBeatingBassNeighbor must NEVER block repeats!)
      const repeatBeatingCases: ReadonlyArray<[string, Array<{ midi: number; startMs: number; holdMs: number }>, Record<number, number>]> = [
        [
          'B2+C3 staccato repeat 450ms',
          [
            { midi: 47, startMs: 200, holdMs: 320 },
            { midi: 48, startMs: 200, holdMs: 320 },
            { midi: 47, startMs: 650, holdMs: 320 },
            { midi: 48, startMs: 650, holdMs: 320 }
          ],
          { 47: 2, 48: 2 }
        ],
        [
          'C3+D3 legato repeat 350ms',
          [
            { midi: 48, startMs: 200, holdMs: 340 },
            { midi: 50, startMs: 200, holdMs: 340 },
            { midi: 48, startMs: 550, holdMs: 340 },
            { midi: 50, startMs: 550, holdMs: 340 }
          ],
          { 48: 2, 50: 2 }
        ],
        [
          'C2+B2 legato repeat 450ms',
          [
            { midi: 36, startMs: 200, holdMs: 440 },
            { midi: 47, startMs: 200, holdMs: 440 },
            { midi: 36, startMs: 650, holdMs: 440 },
            { midi: 47, startMs: 650, holdMs: 440 }
          ],
          { 36: 2, 47: 2 }
        ],
        [
          'Hold C3 while repeating D3 twice',
          [
            { midi: 48, startMs: 200, holdMs: 1100 },
            { midi: 50, startMs: 200, holdMs: 420 },
            { midi: 50, startMs: 650, holdMs: 420 }
          ],
          { 48: 1, 50: 2 }
        ]
      ];
      for (const [label, notes, expectedCounts] of repeatBeatingCases) {
        const buf = new Float32Array(Math.round(1.35 * SR_48K));
        for (const n of notes) {
          const p = loadRealSalamanderNote(n.midi, SR_48K, 1.15);
          const s0 = Math.round((n.startMs / 1000) * SR_48K);
          const holdSamples = Math.round((n.holdMs / 1000) * SR_48K);
          for (let i = 0; i < p.length && s0 + i < buf.length; i++) {
            const rel = i > holdSamples ? Math.exp(-((i - holdSamples) / SR_48K) * 24) : 1;
            buf[s0 + i] += p[i] * 0.14 * rel;
          }
        }
        applyTabletRoomChain(buf, SR_48K, { hpfHz: 220, hpfOrder: 1, reverb: true, noiseRms: 0.0003 });
        const { triggered } = runTrackerStream(buf, SR_48K, 8192);
        for (const [mStr, minCount] of Object.entries(expectedCounts)) {
          const m = Number(mStr);
          const count = triggered.filter((x) => x === m).length;
          expect(count, `${label}: MIDI ${m} count (triggered=[${triggered}])`).toBe(minCount);
        }
      }

      // 6. Unguided anechoic double-octave impersonator safety (A2+A4 & F2+F4 must NEVER be stolen by A3/F3)
      for (const [label, [m1, m2]] of [
        ['A2+A4 unguided anechoic', [45, 69]],
        ['F2+F4 unguided anechoic', [41, 65]]
      ] as const) {
        const buf = buildRealMix(
          [
            { midi: m1, startMs: 200, gain: 0.14 },
            { midi: m2, startMs: 200, gain: 0.14 }
          ],
          1150
        );
        applyTabletRoomChain(buf, SR_48K, { hpfHz: 220, hpfOrder: 1, reverb: false, noiseRms: 0.0003 });
        const { triggered } = runTrackerStream(buf, SR_48K, 8192);
        expect(triggered.sort((a, b) => a - b), label).toEqual([m1, m2]);
      }
    },
    90_000
  );

  it(
    'generalizes across 49-key digital (B=0) timbres (Bright-10/12/14 without h8 notch, Dark-6, Mellow-5, Mellow-4) for guided solo bass-octave safety across rooms and 2-key bass chords',
    () => {
      const synthDigitalPatch = (
        midi: number,
        partials: readonly number[],
        durSec = 0.85,
        decaySlope = 0.3
      ): Float32Array => {
        const len = Math.floor(durSec * SR_48K);
        const out = new Float32Array(len);
        const f0 = midiToFrequency(midi);
        for (let i = 0; i < len; i++) {
          const t = i / SR_48K;
          const env = Math.min(1, t / 0.005) * (0.45 * Math.exp(-t * 3.5) + 0.55 * Math.exp(-t * 0.65));
          let s = 0;
          for (let k = 0; k < partials.length; k++) {
            const n = k + 1;
            const fh = f0 * n;
            if (fh >= SR_48K * 0.42) break;
            s += partials[k] * Math.exp(-t * decaySlope * k) * Math.sin(2 * Math.PI * fh * t + k * 0.4);
          }
          out[i] = s * 0.08 * env;
        }
        return out;
      };

      const timbres: ReadonlyArray<{
        name: string;
        partials: readonly number[];
        decaySlope?: number;
        minSoloSafe: number;
        minGuidedChords: number;
        minUnguidedChords: number;
      }> = [
        {
          name: 'Bright-10 (no h8 strike-point notch)',
          partials: [0.16, 0.58, 0.72, 0.65, 0.52, 0.42, 0.32, 0.24, 0.16, 0.11],
          minSoloSafe: 60,
          minGuidedChords: 20,
          minUnguidedChords: 20
        },
        {
          name: 'Bright-12 (no h8 notch, extended highs)',
          partials: [0.16, 0.55, 0.7, 0.64, 0.54, 0.45, 0.36, 0.28, 0.22, 0.17, 0.13, 0.1],
          decaySlope: 0.25,
          minSoloSafe: 58,
          minGuidedChords: 19,
          minUnguidedChords: 19
        },
        {
          name: 'Bright-14 Saw-ish (no h8 notch, 14 harmonics)',
          partials: [0.2, 0.6, 0.65, 0.55, 0.48, 0.42, 0.36, 0.31, 0.26, 0.22, 0.18, 0.15, 0.12, 0.1],
          decaySlope: 0.2,
          minSoloSafe: 58,
          minGuidedChords: 18,
          minUnguidedChords: 18
        },
        {
          name: 'Dark-6',
          partials: [0.22, 0.65, 0.75, 0.52, 0.32, 0.18],
          minSoloSafe: 60,
          minGuidedChords: 18,
          minUnguidedChords: 18
        },
        {
          name: 'Mellow-5',
          partials: [0.25, 0.7, 0.62, 0.35, 0.16],
          minSoloSafe: 60,
          minGuidedChords: 18,
          minUnguidedChords: 18
        },
        {
          name: 'Mellow-4',
          partials: [0.3, 0.72, 0.55, 0.24],
          minSoloSafe: 60,
          minGuidedChords: 17,
          minUnguidedChords: 15
        }
      ];

      const bassChords: ReadonlyArray<[number, number]> = [
        // Octaves
        [36, 48], [38, 50], [40, 52], [41, 53], [43, 55], [45, 57], [47, 59], [48, 60],
        // Fifths
        [36, 43], [38, 45], [40, 47], [41, 48],
        // Thirds
        [36, 40], [38, 41], [45, 48], [48, 52],
        // Close seconds & sevenths
        [36, 38], [47, 48], [38, 48], [36, 47]
      ];
      const roomDelays = [0, 3.0, 4.5, 6.5, 9.0] as const;

      for (const patch of timbres) {
        const dec = patch.decaySlope ?? 0.3;
        let soloSafe = 0;
        for (const tap0Ms of roomDelays) {
          for (let m = 36; m <= 47; m++) {
            const buf = new Float32Array(Math.round(1.05 * SR_48K));
            const s = synthDigitalPatch(m, patch.partials, 0.8, dec);
            const s0 = Math.round(0.2 * SR_48K);
            for (let i = 0; i < s.length && s0 + i < buf.length; i++) buf[s0 + i] = s[i];
            applyTabletRoomChain(buf, SR_48K, {
              hpfHz: 220,
              hpfOrder: 1,
              reverb: tap0Ms > 0,
              tap0Ms: tap0Ms > 0 ? tap0Ms : 4.5,
              noiseRms: 0.0003
            });
            const { triggered } = runTrackerStream(buf, SR_48K, 8192, [m, m + 12]);
            if (triggered.includes(m) && !triggered.includes(m + 12)) soloSafe++;
          }
        }
        expect(soloSafe, `${patch.name} guided solo bass-octave safety`).toBeGreaterThanOrEqual(
          patch.minSoloSafe
        );

        let guidedOk = 0;
        let unguidedOk = 0;
        for (const [m1, m2] of bassChords) {
          const buf = new Float32Array(Math.round(1.05 * SR_48K));
          const p1 = synthDigitalPatch(m1, patch.partials, 0.8, dec);
          const p2 = synthDigitalPatch(m2, patch.partials, 0.8, dec);
          const s0 = Math.round(0.2 * SR_48K);
          for (let i = 0; i < p1.length && s0 + i < buf.length; i++) buf[s0 + i] = p1[i] + p2[i];
          applyTabletRoomChain(buf, SR_48K, {
            hpfHz: 220,
            hpfOrder: 1,
            reverb: true,
            tap0Ms: 4.5,
            noiseRms: 0.0003
          });
          const gRes = runTrackerStream(buf, SR_48K, 8192, [m1, m2]);
          if (gRes.triggered.includes(m1) && gRes.triggered.includes(m2)) guidedOk++;
          const uRes = runTrackerStream(buf, SR_48K, 8192, null);
          if (uRes.triggered.includes(m1) && uRes.triggered.includes(m2)) unguidedOk++;
        }
        expect(guidedOk, `${patch.name} 2-key bass chords guided`).toBeGreaterThanOrEqual(
          patch.minGuidedChords
        );
        expect(unguidedOk, `${patch.name} 2-key bass chords unguided`).toBeGreaterThanOrEqual(
          patch.minUnguidedChords
        );
      }
    },
    90_000
  );

  itReal(
    'Yamaha C5 Salamander recordings: multi-room unguided overlapping bass intervals (3/4.5/6.5/9ms), 300Hz+Sat solo safety, B2+C3 legato & Vol-1/noisy beating repeats, quiet dying-tail silence, hard bass pairs, and 3-note overlapping bass chords',
    () => {
      const buildRealMix = (
        notes: ReadonlyArray<{ midi: number; startMs: number; gain: number; holdMs?: number }>,
        totalMs = 1150
      ) => {
        const buf = new Float32Array(Math.round((totalMs / 1000) * SR_48K));
        for (const n of notes) {
          const p = loadRealSalamanderNote(n.midi, SR_48K, Math.min(2.8, totalMs / 1000));
          const s0 = Math.round((n.startMs / 1000) * SR_48K);
          const holdSamples = n.holdMs ? Math.round((n.holdMs / 1000) * SR_48K) : p.length;
          for (let i = 0; i < p.length && s0 + i < buf.length; i++) {
            const rel = i > holdSamples ? Math.exp(-((i - holdSamples) / SR_48K) * 24) : 1;
            buf[s0 + i] += p[i] * n.gain * rel;
          }
        }
        return buf;
      };

      // 1. Unguided (FreePlay) simultaneous overlapping bass intervals across non-4.5ms room reflection delays
      const overlapBassIntervals: ReadonlyArray<[number, number]> = [
        [36, 48], [37, 49], [38, 50], [39, 51], [40, 52], [41, 53],
        [42, 54], [43, 55], [44, 56], [45, 57], [46, 58], [47, 59],
        [48, 60], [50, 62], [52, 64], [53, 65], [55, 67],
        [36, 55], [38, 57], [40, 59], [41, 60], [45, 69], [48, 72], [41, 72]
      ];
      for (const [tap0Ms, minRecall, sr] of [
        [3.0, 21, SR_48K],
        [4.5, 23, SR_48K],
        [6.5, 20, SR_48K],
        [9.0, 18, SR_48K],
        [4.5, 23, SR_44K],
        [6.5, 20, SR_44K]
      ] as const) {
        let recall = 0;
        for (const [m1, m2] of overlapBassIntervals) {
          const buf = new Float32Array(Math.round(1.15 * sr));
          for (const midi of [m1, m2]) {
            const p = loadRealSalamanderNote(midi, sr, 1.15);
            const s0 = Math.round(0.2 * sr);
            for (let i = 0; i < p.length && s0 + i < buf.length; i++) buf[s0 + i] += p[i] * 0.14;
          }
          applyTabletRoomChain(buf, sr, {
            hpfHz: 220,
            hpfOrder: 1,
            reverb: true,
            tap0Ms,
            noiseRms: 0.0003
          });
          const { triggered } = runTrackerStream(buf, sr, 8192, null);
          if (triggered.includes(m1) && triggered.includes(m2)) recall++;
        }
        expect(
          recall,
          `Unguided overlapping bass intervals sr=${sr} tap0=${tap0Ms}ms recall`
        ).toBeGreaterThanOrEqual(minRecall);
      }

      // 2. Guided solo bass-octave & non-octave ghost safety (C2..B2 in [m, m+12]) across 220Hz & 300Hz 24dB+Sat rooms
      //    (must be EXACT [m] across 3/4.5/6.5/9ms rooms, covering D#2@6.5ms, A2@4.5ms, D2/E2@9ms, C2/D2 300Hz@9ms!)
      for (const [label, hpfHz, hpfOrder, sat, tap0Ms] of [
        ['220Hz tap0=3ms', 220, 1, 0, 3.0],
        ['220Hz tap0=6.5ms', 220, 1, 0, 6.5],
        ['220Hz tap0=9ms', 220, 1, 0, 9.0],
        ['300Hz24dB+Sat tap0=0ms', 300, 2, 2.0, 0],
        ['300Hz24dB+Sat tap0=3ms', 300, 2, 2.0, 3.0],
        ['300Hz24dB+Sat tap0=4.5ms', 300, 2, 2.0, 4.5],
        ['300Hz24dB+Sat tap0=6.5ms', 300, 2, 2.0, 6.5],
        ['300Hz24dB+Sat tap0=9ms', 300, 2, 2.0, 9.0]
      ] as const) {
        for (let m = 36; m <= 47; m++) {
          const buf = buildRealMix([{ midi: m, startMs: 200, gain: 0.14 }], 1050);
          applyTabletRoomChain(buf, SR_48K, {
            hpfHz,
            hpfOrder,
            reverb: tap0Ms > 0,
            tap0Ms: tap0Ms > 0 ? tap0Ms : 4.5,
            sat,
            noiseRms: 0.0003
          });
          const { triggered } = runTrackerStream(buf, SR_48K, 8192, [m, m + 12]);
          expect(triggered, `Guided solo safety ${label} MIDI ${m}`).toEqual([m]);
        }
      }

      // 3. B2+C3 legato repeats (normal + Vol-1 SNR), elevated-noise beating repeats, and single-hold stability
      const beatingCases: ReadonlyArray<{
        label: string;
        notes: Array<{ midi: number; startMs: number; gain: number; holdMs: number }>;
        totalMs: number;
        noiseRms: number;
        expected: Record<number, number>;
      }> = [
        {
          label: 'B2+C3 legato 450ms (norm)',
          notes: [
            { midi: 47, startMs: 200, gain: 0.14, holdMs: 440 },
            { midi: 48, startMs: 200, gain: 0.14, holdMs: 440 },
            { midi: 47, startMs: 650, gain: 0.14, holdMs: 440 },
            { midi: 48, startMs: 650, gain: 0.14, holdMs: 440 }
          ],
          totalMs: 1350,
          noiseRms: 0.0003,
          expected: { 47: 2, 48: 2 }
        },
        {
          label: 'B2+C3 legato 350ms (norm)',
          notes: [
            { midi: 47, startMs: 200, gain: 0.14, holdMs: 340 },
            { midi: 48, startMs: 200, gain: 0.14, holdMs: 340 },
            { midi: 47, startMs: 550, gain: 0.14, holdMs: 340 },
            { midi: 48, startMs: 550, gain: 0.14, holdMs: 340 }
          ],
          totalMs: 1250,
          noiseRms: 0.0003,
          expected: { 47: 2, 48: 2 }
        },
        {
          label: 'B2+C3 legato Vol-1 (gain=0.012, noise=0.0005)',
          notes: [
            { midi: 47, startMs: 200, gain: 0.012, holdMs: 440 },
            { midi: 48, startMs: 200, gain: 0.012, holdMs: 440 },
            { midi: 47, startMs: 650, gain: 0.012, holdMs: 440 },
            { midi: 48, startMs: 650, gain: 0.012, holdMs: 440 }
          ],
          totalMs: 1350,
          noiseRms: 0.0005,
          expected: { 47: 2, 48: 2 }
        },
        {
          label: 'C3+D3 legato elevated noise (noise=0.0025)',
          notes: [
            { midi: 48, startMs: 200, gain: 0.14, holdMs: 340 },
            { midi: 50, startMs: 200, gain: 0.14, holdMs: 340 },
            { midi: 48, startMs: 550, gain: 0.14, holdMs: 340 },
            { midi: 50, startMs: 550, gain: 0.14, holdMs: 340 }
          ],
          totalMs: 1250,
          noiseRms: 0.0025,
          expected: { 48: 2, 50: 2 }
        },
        {
          label: 'C2+B2 legato elevated noise (noise=0.0025)',
          notes: [
            { midi: 36, startMs: 200, gain: 0.14, holdMs: 440 },
            { midi: 47, startMs: 200, gain: 0.14, holdMs: 440 },
            { midi: 36, startMs: 650, gain: 0.14, holdMs: 440 },
            { midi: 47, startMs: 650, gain: 0.14, holdMs: 440 }
          ],
          totalMs: 1350,
          noiseRms: 0.0025,
          expected: { 36: 2, 47: 2 }
        },
        {
          label: 'B2+C3 single hold 1.4s (no beating re-trigger)',
          notes: [
            { midi: 47, startMs: 200, gain: 0.14, holdMs: 1300 },
            { midi: 48, startMs: 200, gain: 0.14, holdMs: 1300 }
          ],
          totalMs: 1650,
          noiseRms: 0.0003,
          expected: { 47: 1, 48: 1 }
        },
        {
          label: 'C2+B3 single hold 1.4s (no +23 beating re-trigger)',
          notes: [
            { midi: 36, startMs: 200, gain: 0.14, holdMs: 1300 },
            { midi: 59, startMs: 200, gain: 0.14, holdMs: 1300 }
          ],
          totalMs: 1650,
          noiseRms: 0.0003,
          expected: { 36: 1, 59: 1 }
        },
        {
          label: 'Vol-1 F#2+G2 single hold (no low-SNR semitone beating double)',
          notes: [
            { midi: 42, startMs: 200, gain: 0.012, holdMs: 1000 },
            { midi: 43, startMs: 200, gain: 0.012, holdMs: 1000 }
          ],
          totalMs: 1150,
          noiseRms: 0.0004,
          expected: { 42: 1, 43: 1 }
        },
        {
          label: 'Vol-1 G#2+A2 single hold (no low-SNR semitone beating double)',
          notes: [
            { midi: 44, startMs: 200, gain: 0.012, holdMs: 1000 },
            { midi: 45, startMs: 200, gain: 0.012, holdMs: 1000 }
          ],
          totalMs: 1150,
          noiseRms: 0.0004,
          expected: { 44: 1, 45: 1 }
        }
      ];
      for (const tc of beatingCases) {
        const buf = buildRealMix(tc.notes, tc.totalMs);
        applyTabletRoomChain(buf, SR_48K, {
          hpfHz: 220,
          hpfOrder: 1,
          reverb: true,
          noiseRms: tc.noiseRms
        });
        const { triggered } = runTrackerStream(buf, SR_48K, 8192);
        for (const [mStr, count] of Object.entries(tc.expected)) {
          const m = Number(mStr);
          expect(
            triggered.filter((x) => x === m).length,
            `${tc.label}: MIDI ${m} (got=[${triggered}])`
          ).toBe(count);
        }
      }

      // 4. Hard left-hand bass pairs (must be exact with 0 phantom +12 octaves, 0 D3+F3->F2 steals, 0 doubles)
      const exactHardPairs: ReadonlyArray<[string, [number, number], number, number, number]> = [
        ['D3+F3 (equal gain, no F2 steal)', [50, 53], 220, 1, 0],
        ['C2+E2 (no C3 octave ghost)', [36, 40], 220, 1, 0],
        ['F2+A2 (no A3 via 10*F2==8*A2)', [41, 45], 220, 1, 0],
        ['G2+A2 (no A3 via 9*G2==8*A2)', [43, 45], 220, 1, 0],
        ['D#2+A2 (no A3 via high D#2 partials)', [39, 45], 220, 1, 0],
        ['A2+D3 (no A3 via 6*D3==8*A2)', [45, 50], 220, 1, 0],
        ['A#2+C3 (no A#3 comb false-latch)', [46, 48], 220, 1, 0],
        ['G#2+C3 (no C4 via 10*G#2==8*C3)', [44, 48], 220, 1, 0],
        ['A2+C#3 (no C#4 via 10*A2==8*C#3)', [45, 49], 220, 1, 0],
        ['B2+C#3 (no C#4 via 9*B2==8*C#3)', [47, 49], 220, 1, 0],
        ['A3+B3 (no A4 via 7*B3==8*A3)', [57, 59], 220, 1, 0],
        ['C2+G#2 (C2 preserved via h7, no early C3)', [36, 44], 220, 1, 0],
        ['C#2+E3 (no E2 composite sub-octave steal)', [37, 52], 220, 1, 0],
        ['C#2+B3 (C#2 preserved, no G2 ghost)', [37, 59], 220, 1, 0],
        ['D2+C3 300Hz24dB+Sat', [38, 48], 300, 2, 2.0],
        ['C2+B3 300Hz24dB+Sat (no C2 double)', [36, 59], 300, 2, 2.0],
        ['E2+G#3 300Hz24dB+Sat (no -16 beating double)', [40, 56], 300, 2, 2.0]
      ];
      for (const [label, [m1, m2], hpfHz, hpfOrder, sat] of exactHardPairs) {
        const buf = buildRealMix(
          [
            { midi: m1, startMs: 200, gain: 0.14 },
            { midi: m2, startMs: 200, gain: 0.14 }
          ],
          1150
        );
        applyTabletRoomChain(buf, SR_48K, { hpfHz, hpfOrder, reverb: true, sat, noiseRms: 0.0003 });
        const { triggered } = runTrackerStream(buf, SR_48K, 8192, [m1, m2]);
        expect([...triggered].sort((a, b) => a - b), `Hard bass pair ${label}`).toEqual([m1, m2]);
      }

      // Vol-1 tail-ghost immunity on bass pairs (blocks F#2+B2->A#2, C2+A2->F2, D3+A3->D2)
      for (const [label, [m1, m2]] of [
        ['Vol-1 F#2+B2 (no A#2@1054 tail ghost)', [42, 47]],
        ['Vol-1 C2+A2 (no F2@504 tail ghost)', [36, 45]],
        ['Vol-1 D3+A3 (no D2@604 Tartini+noise-h1 ghost)', [50, 57]]
      ] as const) {
        const buf = buildRealMix(
          [
            { midi: m1, startMs: 200, gain: 0.012 },
            { midi: m2, startMs: 200, gain: 0.012 }
          ],
          1150
        );
        applyTabletRoomChain(buf, SR_48K, { hpfHz: 220, hpfOrder: 1, reverb: true, noiseRms: 0.0004 });
        const { triggered } = runTrackerStream(buf, SR_48K, 8192, [m1, m2]);
        expect([...triggered].sort((a, b) => a - b), label).toEqual([m1, m2]);
      }

      // 5. Quiet dying reverb tail & 8192-sample pink-noise silence (0 low-SNR noise blip ghosts like F5/F2/D2)
      for (const m of [36, 38, 40, 41, 43, 45, 47]) {
        const buf = buildRealMix([{ midi: m, startMs: 200, gain: 0.012, holdMs: 420 }], 2900);
        applyTabletRoomChain(buf, SR_48K, { hpfHz: 220, hpfOrder: 1, reverb: true, noiseRms: 0.00022 });
        const { triggered } = runTrackerStream(buf, SR_48K, 8192);
        expect(
          triggered.filter((x) => x !== m),
          `Quiet dying tail MIDI ${m} must emit 0 tail ghosts (got=[${triggered}])`
        ).toEqual([]);
      }
      for (const seed of [101, 202, 303, 404, 505]) {
        const buf = new Float32Array(Math.round(2.0 * SR_48K));
        applyTabletRoomChain(buf, SR_48K, {
          hpfHz: 220,
          hpfOrder: 1,
          reverb: false,
          noiseRms: 0.00035,
          seed
        });
        const { triggered } = runTrackerStream(buf, SR_48K, 8192);
        expect(triggered, `8192-sample pink noise silence seed=${seed}`).toEqual([]);
      }

      // 6. Overlapping 3-note bass chords where the bass root can sit at activeSet[1] (guided & unguided)
      const threeNoteBassChords: ReadonlyArray<[string, [number, number, number], boolean]> = [
        ['C2+G2+C3', [36, 43, 48], true],
        ['D2+A2+D3', [38, 45, 50], true],
        ['E2+B2+E3', [40, 47, 52], true],
        ['F2+C3+F3', [41, 48, 53], true],
        ['G2+D3+G3', [43, 50, 55], true],
        ['A2+E3+A3', [45, 52, 57], true],
        ['C3+G3+C4', [48, 55, 60], true],
        ['C2+E2+C3', [36, 40, 48], true],
        ['C2+F2+C3', [36, 41, 48], true],
        ['C2+G2+E3', [36, 43, 52], true],
        ['A2+E3+A4', [45, 52, 69], false]
      ];
      for (const [label, chord, exactUnguided] of threeNoteBassChords) {
        const buf = buildRealMix(
          chord.map((midi) => ({ midi, startMs: 200, gain: 0.14 })),
          1150
        );
        applyTabletRoomChain(buf, SR_48K, { hpfHz: 220, hpfOrder: 1, reverb: true, noiseRms: 0.0003 });
        const gRes = runTrackerStream(buf, SR_48K, 8192, chord);
        expect([...gRes.triggered].sort((a, b) => a - b), `3-note bass chord ${label} guided exact`).toEqual(
          [...chord].sort((a, b) => a - b)
        );
        const uRes = runTrackerStream(buf, SR_48K, 8192, null);
        if (exactUnguided) {
          expect([...uRes.triggered].sort((a, b) => a - b), `3-note bass chord ${label} unguided exact`).toEqual(
            [...chord].sort((a, b) => a - b)
          );
        } else {
          expect(uRes.triggered, `3-note bass chord ${label} unguided`).toEqual(
            expect.arrayContaining([...chord])
          );
        }
      }
    },
    120_000
  );
});
