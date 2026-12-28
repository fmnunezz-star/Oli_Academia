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
  opts: { hpfHz?: number; hpfOrder?: number; reverb?: boolean; noiseRms?: number; sat?: number } = {}
): void {
  const hpfHz = opts.hpfHz ?? 220;
  const hpfOrder = opts.hpfOrder ?? 1;
  if (hpfHz > 0) {
    for (let s = 0; s < hpfOrder; s++) applyBiquad(buf, sr, 'hp', hpfHz, 0.707);
  }
  if (opts.reverb !== false) {
    const dry = new Float32Array(buf);
    for (const [delayMs, gain] of [
      [4.5, 0.42],
      [11.2, 0.3],
      [19.7, 0.22],
      [33.4, 0.16],
      [51.8, 0.11]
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
    let seed = 1337;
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
});
