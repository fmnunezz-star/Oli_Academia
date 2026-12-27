import { describe, expect, it } from 'vitest';
import {
  computeRms,
  detectChordPresent,
  detectPitchYin,
  PianoNoteTracker
} from './yinPitch';
import { midiToFrequency } from '../music/noteUtils';

/**
 * Synthesize a realistic acoustic-piano-like waveform (fundamental + strong 2nd/3rd/4th harmonics + noise).
 */
function makePianoFrame(
  midi: number,
  sampleRate = 48000,
  length = 4096,
  amplitude = 0.25,
  noiseLevel = 0.005
): Float32Array {
  const buf = new Float32Array(length);
  const f0 = midiToFrequency(midi);
  for (let i = 0; i < length; i++) {
    const t = i / sampleRate;
    const sample =
      amplitude *
      (0.55 * Math.sin(2 * Math.PI * f0 * t) +
        0.3 * Math.sin(2 * Math.PI * f0 * 2 * t + 0.3) +
        0.12 * Math.sin(2 * Math.PI * f0 * 3 * t + 0.7) +
        0.05 * Math.sin(2 * Math.PI * f0 * 4 * t));
    // deterministic pseudo-noise
    const noise = noiseLevel * Math.sin(i * 12.9898) * Math.cos(i * 78.233);
    buf[i] = sample + noise;
  }
  return buf;
}

function makeChordFrame(midis: number[], sampleRate = 48000, length = 4096): Float32Array {
  const buf = new Float32Array(length);
  const amp = 0.25 / midis.length;
  for (const m of midis) {
    const single = makePianoFrame(m, sampleRate, length, amp, 0.001);
    for (let i = 0; i < length; i++) {
      buf[i] += single[i];
    }
  }
  return buf;
}

describe('YIN Piano Pitch Detection Engine', () => {
  it('accurately detects piano notes across C3 to C6 at 48kHz (iPad Safari sample rate)', () => {
    const testNotes = [48, 52, 55, 60, 62, 64, 65, 67, 69, 71, 72, 76, 79, 84];
    for (const midi of testNotes) {
      const frame = makePianoFrame(midi, 48000, 4096, 0.22, 0.004);
      const result = detectPitchYin(frame, 48000, { minRms: 0.01 });
      expect(result, `Expected to detect MIDI ${midi}`).not.toBeNull();
      expect(result!.midi).toBe(midi);
      expect(Math.abs(result!.cents)).toBeLessThanOrEqual(8);
      expect(result!.confidence).toBeGreaterThan(0.85);
    }
  });

  it('accurately detects piano notes at 44.1kHz too', () => {
    const testNotes = [50, 60, 66, 74];
    for (const midi of testNotes) {
      const frame = makePianoFrame(midi, 44100, 4096, 0.2, 0.003);
      const result = detectPitchYin(frame, 44100, { minRms: 0.01 });
      expect(result).not.toBeNull();
      expect(result!.midi).toBe(midi);
    }
  });

  it('returns null on silence or quiet room noise', () => {
    const quiet = new Float32Array(4096);
    for (let i = 0; i < quiet.length; i++) {
      quiet[i] = 0.002 * Math.sin(i * 1.7);
    }
    expect(detectPitchYin(quiet, 48000, { minRms: 0.01 })).toBeNull();
  });

  it('detects C Major chord (C4-E4-G4) and rejects wrong chords', () => {
    const cMajor = makeChordFrame([60, 64, 67], 48000, 4096);
    const match = detectChordPresent(cMajor, 48000, [60, 64, 67], 0.01);
    expect(match.matched).toBe(true);
    expect(match.matchedNotes).toEqual([60, 64, 67]);

    const wrong = detectChordPresent(cMajor, 48000, [62, 66, 69], 0.01); // D major
    expect(wrong.matched).toBe(false);
  });

  it('handles sustained notes without double-triggering, and detects fresh repeated strikes', () => {
    const tracker = new PianoNoteTracker();
    const c4Strong = makePianoFrame(60, 48000, 4096, 0.25, 0.002);
    const c4Decay = makePianoFrame(60, 48000, 4096, 0.12, 0.002);
    const yinStrong = detectPitchYin(c4Strong, 48000)!;
    const yinDecay = detectPitchYin(c4Decay, 48000)!;

    // First strike stabilized over 2 frames
    const f1 = tracker.update(yinStrong, computeRms(c4Strong), 0, { minRms: 0.01 });
    expect(f1.triggeredMidi).toBeNull();
    const f2 = tracker.update(yinStrong, computeRms(c4Strong), 20, { minRms: 0.01 });
    expect(f2.triggeredMidi).toBe(60);

    // Sustained decay should NOT re-trigger
    const f3 = tracker.update(yinDecay, computeRms(c4Decay), 100, { minRms: 0.01 });
    expect(f3.triggeredMidi).toBeNull();
    const f4 = tracker.update(yinDecay, computeRms(c4Decay), 240, { minRms: 0.01 });
    expect(f4.triggeredMidi).toBeNull();

    // Fresh louder hammer strike after refractory period (>170ms) MUST trigger the repeated Do!
    const f5 = tracker.update(yinStrong, computeRms(c4Strong), 300, { minRms: 0.01 });
    expect(f5.triggeredMidi).toBe(60);
  });
});
