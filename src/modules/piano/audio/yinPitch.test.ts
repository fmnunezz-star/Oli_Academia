import { describe, expect, it } from 'vitest';
import {
  computeAttackRatio,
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
      const result = detectPitchYin(frame, 48000, { minRms: 0.0075 });
      expect(result, `Expected to detect MIDI ${midi}`).not.toBeNull();
      expect(result!.midi).toBe(midi);
      expect(Math.abs(result!.cents)).toBeLessThanOrEqual(8);
      expect(result!.confidence).toBeGreaterThan(0.85);
    }
  });

  it('accurately detects soft real-piano touches on un-boosted tablet microphones', () => {
    const softFrame = makePianoFrame(60, 48000, 4096, 0.022, 0.001);
    const rms = computeRms(softFrame);
    expect(rms).toBeGreaterThan(0.0075);
    expect(rms).toBeLessThan(0.014);
    const result = detectPitchYin(softFrame, 48000, { minRms: 0.0075 });
    expect(result).not.toBeNull();
    expect(result!.midi).toBe(60);
  });

  it('accurately detects piano notes at 44.1kHz too', () => {
    const testNotes = [50, 60, 66, 74];
    for (const midi of testNotes) {
      const frame = makePianoFrame(midi, 44100, 4096, 0.2, 0.003);
      const result = detectPitchYin(frame, 44100, { minRms: 0.0075 });
      expect(result).not.toBeNull();
      expect(result!.midi).toBe(midi);
    }
  });

  it('returns null on silence or quiet room noise', () => {
    const quiet = new Float32Array(4096);
    for (let i = 0; i < quiet.length; i++) {
      quiet[i] = 0.002 * Math.sin(i * 1.7);
    }
    expect(detectPitchYin(quiet, 48000, { minRms: 0.0075 })).toBeNull();
  });

  it('detects C Major chord (C4-E4-G4) and rejects wrong chords', () => {
    const cMajor = makeChordFrame([60, 64, 67], 48000, 4096);
    const match = detectChordPresent(cMajor, 48000, [60, 64, 67], 0.008);
    expect(match.matched).toBe(true);
    expect(match.matchedNotes).toEqual([60, 64, 67]);

    const wrong = detectChordPresent(cMajor, 48000, [62, 66, 69], 0.008); // D major
    expect(wrong.matched).toBe(false);
  });

  it('handles sustained notes without double-triggering, and detects fresh repeated strikes', () => {
    const tracker = new PianoNoteTracker();
    const c4Strong = makePianoFrame(60, 48000, 4096, 0.25, 0.002);
    const c4Decay = makePianoFrame(60, 48000, 4096, 0.12, 0.002);
    const yinStrong = detectPitchYin(c4Strong, 48000)!;
    const yinDecay = detectPitchYin(c4Decay, 48000)!;

    // First strike stabilized over 2 frames
    const f1 = tracker.update(yinStrong, computeRms(c4Strong), 0, { minRms: 0.0075 });
    expect(f1.triggeredMidi).toBeNull();
    const f2 = tracker.update(yinStrong, computeRms(c4Strong), 20, { minRms: 0.0075 });
    expect(f2.triggeredMidi).toBe(60);

    // Sustained decay should NOT re-trigger
    const f3 = tracker.update(yinDecay, computeRms(c4Decay), 100, { minRms: 0.0075 });
    expect(f3.triggeredMidi).toBeNull();
    const f4 = tracker.update(yinDecay, computeRms(c4Decay), 240, { minRms: 0.0075 });
    expect(f4.triggeredMidi).toBeNull();

    // Fresh louder hammer strike after refractory period MUST trigger the repeated Do!
    const f5 = tracker.update(yinStrong, computeRms(c4Strong), 300, { minRms: 0.0075 });
    expect(f5.triggeredMidi).toBe(60);
  });

  it('triggers repeated Do -> Do strikes across 60fps overlapping 4096-sample frames even with a noisy hammer transient', () => {
    const tracker = new PianoNoteTracker();
    const c4Steady = makePianoFrame(60, 48000, 4096, 0.18, 0.002);
    const c4Sustain = makePianoFrame(60, 48000, 4096, 0.09, 0.002);
    const yinSteady = detectPitchYin(c4Steady, 48000)!;
    const yinSustain = detectPitchYin(c4Sustain, 48000)!;

    // 1. Initial strike
    tracker.update(yinSteady, computeRms(c4Steady), 0, {
      minRms: 0.0075,
      attackRatio: computeAttackRatio(c4Steady)
    });
    const firstTrigger = tracker.update(yinSteady, computeRms(c4Steady), 16, {
      minRms: 0.0075,
      attackRatio: computeAttackRatio(c4Steady)
    });
    expect(firstTrigger.triggeredMidi).toBe(60);

    // 2. Smooth 60fps sustain decay for ~250ms: must NEVER double-trigger
    for (let step = 1; step <= 14; step++) {
      const res = tracker.update(yinSustain, computeRms(c4Sustain) * (1 - step * 0.02), 16 + step * 16, {
        minRms: 0.0075,
        attackRatio: computeAttackRatio(c4Sustain)
      });
      expect(res.triggeredMidi).toBeNull();
    }

    // 3. New hammer strike enters the newest 512 samples of the 4096-sample buffer!
    // During the attack frame, hammer noise momentarily drops YIN to null.
    const attackBuf = new Float32Array(c4Sustain);
    for (let i = attackBuf.length - 512; i < attackBuf.length; i++) {
      attackBuf[i] = c4Steady[i] * 1.4;
    }
    const attackRatio = computeAttackRatio(attackBuf);
    expect(attackRatio).toBeGreaterThan(1.45);

    // Frame A (t=272ms): hammer transient hits -> YIN momentarily null, onset is latched!
    const fAttack = tracker.update(null, computeRms(attackBuf), 272, {
      minRms: 0.0075,
      attackRatio
    });
    expect(fAttack.triggeredMidi).toBeNull();

    // Frame B (t=288ms): YIN locks onto C4 (frame 1 of 2), RMS now steady
    const fLock1 = tracker.update(yinSteady, computeRms(c4Steady), 288, {
      minRms: 0.0075,
      attackRatio: 1.0
    });
    expect(fLock1.triggeredMidi).toBeNull();

    // Frame C (t=304ms): YIN stable (frame 2 of 2) -> latched onset MUST trigger repeated Do!
    const fLock2 = tracker.update(yinSteady, computeRms(c4Steady), 304, {
      minRms: 0.0075,
      attackRatio: 1.0
    });
    expect(fLock2.triggeredMidi).toBe(60);
  });

  it('recovers true fundamentals on small-speaker electronic keyboards with dominant 2nd or 3rd harmonics without false drops on genuine high notes', () => {
    const synthCustom = (midi: number, harmonics: number[], inharm = 0.002) => {
      const buf = new Float32Array(4096);
      const f0 = midiToFrequency(midi);
      for (let i = 0; i < buf.length; i++) {
        const t = i / 48000;
        let s = 0;
        for (let h = 0; h < harmonics.length; h++) {
          const n = h + 1;
          const fn = f0 * n * Math.sqrt(1 + inharm * n * n);
          s += harmonics[h] * Math.sin(2 * Math.PI * fn * t + h * 0.4);
        }
        buf[i] = s * 0.2 + 0.005 * Math.sin(i * 12.9898) * Math.cos(i * 78.233);
      }
      return buf;
    };

    // Dominant 2nd harmonic (octave-up speaker rolloff)
    for (const midi of [48, 52, 60, 64, 67, 72, 76]) {
      const res = detectPitchYin(synthCustom(midi, [0.15, 0.85, 0.1, 0.08]), 48000, {
        minRms: 0.005
      });
      expect(res, `2nd-harmonic MIDI ${midi}`).not.toBeNull();
      expect(res!.midi).toBe(midi);
    }

    // Dominant 3rd harmonic (e.g. Mi4 -> Si5 or Mi3 -> Si4 on cheap keyboard speakers!)
    for (const midi of [48, 52, 60, 64, 67, 72, 76]) {
      const res = detectPitchYin(synthCustom(midi, [0.1, 0.15, 0.85, 0.05]), 48000, {
        minRms: 0.005
      });
      expect(res, `3rd-harmonic MIDI ${midi}`).not.toBeNull();
      expect(res!.midi).toBe(midi);
    }

    // Genuine pure high notes must NEVER falsely drop an octave or fifth
    for (const midi of [64, 71, 76, 84, 88, 96]) {
      const res = detectPitchYin(synthCustom(midi, [1.0, 0, 0, 0], 0), 48000, { minRms: 0.005 });
      expect(res, `Pure high MIDI ${midi}`).not.toBeNull();
      expect(res!.midi).toBe(midi);
    }
  });
});
