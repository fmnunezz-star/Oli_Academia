import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import {
  computeDamperReleaseSec,
  computePianoPan,
  computePlaybackRate,
  findNearestSampleMidi,
  PIANO_SAMPLE_DEFS
} from './pianoSynth';

describe('Acoustic Grand Piano Sampler (Salamander Yamaha C5)', () => {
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
});
