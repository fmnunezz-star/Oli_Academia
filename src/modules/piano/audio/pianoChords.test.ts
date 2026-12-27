import { describe, expect, it } from 'vitest';
import { midiToFrequency } from '../music/noteUtils';
import { PolyphonicPianoTracker, PolyphonicPitchEngine } from './pianoPitchEngine';

type Strike = [midi: number, amplitude: number, startMs?: number];

// Slide the same 4096-sample window as the tablet over a continuous signal. Resetting
// phase each frame hides the beating of nearby notes and the decay of the last chord.
function listen(strikes: Strike[], sampleRate = 48000, expectedMidis?: number[], transposeSemitones = 0) {
  const leadMs = 100;
  const durationMs = Math.max(...strikes.map(([, , ms]) => ms ?? 0)) + leadMs + 410;
  const audio = new Float32Array(Math.round(sampleRate * durationMs / 1000));
  let seed = 14729;
  for (let i = 0; i < audio.length; i++) {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    audio[i] = 0.0002 * (2 * seed / 0xffffffff - 1);
  }
  for (const [midi, amplitude, startMs = 0] of strikes) {
    const start = Math.round((leadMs + startMs) * sampleRate / 1000);
    const f0 = midiToFrequency(midi);
    // Slightly stretched piano partials, an 8 ms attack and key release after 250 ms.
    for (const [i, gain] of [0.55, 0.30, 0.16, 0.08, 0.04].entries()) {
      const n = i + 1;
      const omega = 2 * Math.PI * f0 * n * Math.sqrt(1 + 0.0003 * n * n);
      for (let j = start; j < audio.length; j++) {
        const t = (j - start) / sampleRate;
        const env = Math.min(1, t / 0.008) * Math.exp(-2.5 * t - 40 * Math.max(0, t - 0.25));
        audio[j] += amplitude * gain * Math.sin(omega * t + i * 0.37) * env;
      }
    }
  }

  const engine = new PolyphonicPitchEngine();
  const tracker = new PolyphonicPianoTracker();
  const frames = [];
  for (let pos = 4096; pos <= audio.length; pos += sampleRate / 60) {
    const now = pos * 1000 / sampleRate;
    const frame = engine.analyzeFrame(audio.subarray(pos - 4096, pos), sampleRate, {
      expectedMidis, transposeSemitones
    });
    const { activeMidis, triggeredMidis } = tracker.update(frame, now, {
      requiredStableFrames: 2,
      repeatRefractoryMs: 165,
      rejectVoice: true,
      transposeSemitones
    });
    frames.push({ ms: now - leadMs, activeMidis, triggeredMidis });
  }
  return frames;
}

function expectChord(frames: ReturnType<typeof listen>, midis: number[], startMs = 0) {
  const first150ms = frames.filter(({ ms }) => ms >= startMs && ms < startMs + 150);
  expect(first150ms.flatMap(f => f.triggeredMidis).sort((a, b) => a - b)).toEqual(midis);
  expect(first150ms.some(f => midis.every(m => f.activeMidis.includes(m)))).toBe(true);
}

describe('Tablet microphone chord attacks', () => {
  it.each([
    { name: 'C4 + softer E4', upper: 64, amplitude: 0.018 },
    { name: 'C4 + D4 with overlapping fundamentals', upper: 62, amplitude: 0.06 }
  ])('recognizes $name together without delayed repeats', ({ upper, amplitude }) => {
    const frames = listen([[60, 0.06], [upper, amplitude]]);
    expectChord(frames, [60, upper]);
    expect(frames.flatMap(f => f.triggeredMidis)).toHaveLength(2);
  });

  it.each([44100, 48000])('separates consecutive fifths at %i Hz as the first pair fades', sr => {
    const frames = listen([[60, 0.06], [67, 0.03], [62, 0.06, 250], [69, 0.03, 280]], sr);
    expectChord(frames, [60, 67]);
    expectChord(frames, [62, 69], 250);
    expect(frames.flatMap(f => f.triggeredMidis)).toHaveLength(4);
  });

  it('does not turn the partials or release of a single C4 into a chord', () => {
    const frames = listen([[60, 0.06]]);
    expect(frames.flatMap(f => f.triggeredMidis)).toEqual([60]);
  });

  it.each([60, 67, 72])('hears a softer upper key %i sharing harmonics with C3', upper => {
    const chord = [48, upper];
    const frames = listen([[48, 0.06], [upper, 0.03]], 48000, chord);
    expectChord(frames, chord);
    expect(frames.flatMap(f => f.triggeredMidis)).toHaveLength(2);
  });

  it('applies the keyboard calibration once when checking an expected chord', () => {
    const frames = listen([[48, 0.06], [72, 0.03]], 44100, [84, 60], 12);
    expectChord(frames, [60, 84]);
  });

  it('counts both keys again when an octave is repeated over its fading tail', () => {
    const frames = listen([[48, 0.06], [60, 0.06], [48, 0.06, 370], [60, 0.06, 370]], 48000, [48, 60]);
    expectChord(frames, [48, 60]);
    expectChord(frames, [48, 60], 370);
    expect(frames.flatMap(f => f.triggeredMidis)).toHaveLength(4);
  });

  it.each([52, 55, 60, 67, 72, 76, 79])('does not award a missing key of C3 + %i', upper => {
    for (const midi of [48, upper]) {
      const frames = listen([[midi, 0.06]], 48000, [48, upper]);
      expect(frames.flatMap(f => f.triggeredMidis)).toEqual([midi]);
    }
  });

  it.each([[60, 72], [60, 67], [60, 79], [67, 79]])(
    'keeps the played interval when expecting C3 + %i but hearing C3 + %i',
    (target, played) => {
      const frames = listen([[48, 0.06], [played, 0.06]], 48000, [48, target]);
      expect(frames.flatMap(f => f.triggeredMidis).sort((a, b) => a - b)).toEqual([48, played]);
    }
  );
});
