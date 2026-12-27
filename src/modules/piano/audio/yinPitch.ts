import { frequencyToMidi, midiToFrequency } from '../music/noteUtils';

export interface YinResult {
  frequency: number;
  midi: number;
  cents: number;
  confidence: number; // 0..1 (higher is better)
  rms: number;
}

export interface YinOptions {
  minFrequency?: number; // default 60 Hz (~B1)
  maxFrequency?: number; // default 2200 Hz (~C#7)
  threshold?: number;    // YIN CMNDF threshold, default 0.15
  minRms?: number;       // silence gate, default 0.008
}

/**
 * Compute Root Mean Square amplitude of a time-domain frame.
 */
export function computeRms(buffer: Float32Array): number {
  let sum = 0;
  for (let i = 0; i < buffer.length; i++) {
    const v = buffer[i];
    sum += v * v;
  }
  return Math.sqrt(sum / buffer.length);
}

/**
 * Compare RMS energy of the newest ~10ms slice of an AnalyserNode frame against
 * the immediately preceding ~20ms slice. Catches fresh piano hammer strikes
 * even when consecutive 60fps 4096-sample buffers overlap by >80%.
 */
export function computeAttackRatio(buffer: Float32Array, recentSamples = 512): number {
  const n = buffer.length;
  if (n < recentSamples * 3) return 1;

  let recentSum = 0;
  const recentStart = n - recentSamples;
  for (let i = recentStart; i < n; i++) {
    const v = buffer[i];
    recentSum += v * v;
  }
  const recentRms = Math.sqrt(recentSum / recentSamples);

  const prevCount = recentSamples * 2;
  const prevStart = recentStart - prevCount;
  let prevSum = 0;
  for (let i = prevStart; i < recentStart; i++) {
    const v = buffer[i];
    prevSum += v * v;
  }
  const prevRms = Math.sqrt(prevSum / prevCount);

  return recentRms / Math.max(prevRms, 1e-4);
}

/**
 * YIN Pitch Detection Algorithm (de Cheveigné & Kawahara, 2002)
 * Tuned specifically for acoustic & digital pianos captured via iPad/tablet microphones.
 *
 * Improvements over vanilla autocorrelation:
 * 1. Cumulative Mean Normalized Difference Function (CMNDF) prevents octave-doubling errors.
 * 2. Parabolic interpolation around the minimum lag achieves sub-cent frequency accuracy.
 * 3. Lightweight octave sanity check validates whether half-frequency (octave below) is genuinely stronger.
 */
export function detectPitchYin(
  buffer: Float32Array,
  sampleRate: number,
  options: YinOptions = {}
): YinResult | null {
  const minFreq = options.minFrequency ?? 60;
  const maxFreq = options.maxFrequency ?? 2200;
  const threshold = options.threshold ?? 0.2;
  const minRms = options.minRms ?? 0.005;

  const rms = computeRms(buffer);
  if (rms < minRms) return null;

  const halfLen = Math.floor(buffer.length / 2);
  const minTau = Math.max(2, Math.floor(sampleRate / maxFreq));
  const maxTau = Math.min(halfLen - 2, Math.ceil(sampleRate / minFreq));

  if (maxTau <= minTau) return null;

  // Step 1: Difference function d(tau) from 1..maxTau (exact YIN specification)
  const diff = new Float32Array(maxTau + 1);
  // Use a capped integration window (up to 1536 samples) for fast 60fps mobile performance
  const windowSize = Math.min(halfLen, 1536);

  for (let tau = 1; tau <= maxTau; tau++) {
    let sum = 0;
    for (let j = 0; j < windowSize; j++) {
      const delta = buffer[j] - buffer[j + tau];
      sum += delta * delta;
    }
    diff[tau] = sum;
  }

  // Step 2: Cumulative Mean Normalized Difference Function (CMNDF)
  const cmndf = new Float32Array(maxTau + 1);
  cmndf[0] = 1;
  let runningSum = 0;
  for (let tau = 1; tau <= maxTau; tau++) {
    runningSum += diff[tau];
    cmndf[tau] = runningSum > 0 ? (diff[tau] * tau) / runningSum : 1;
  }

  // Step 3: Absolute threshold search (find FIRST valley below threshold -> prevents octave-halving)
  let bestTau = -1;
  for (let tau = minTau; tau <= maxTau; tau++) {
    if (cmndf[tau] < threshold) {
      while (tau + 1 <= maxTau && cmndf[tau + 1] < cmndf[tau]) {
        tau++;
      }
      bestTau = tau;
      break;
    }
  }

  // Fallback: global minimum if no valley crossed threshold (handles real-room reverb & hammer attack)
  if (bestTau === -1) {
    let minVal = 1;
    for (let tau = minTau; tau <= maxTau; tau++) {
      if (cmndf[tau] < minVal) {
        minVal = cmndf[tau];
        bestTau = tau;
      }
    }
    if (minVal > 0.36 || bestTau === -1) {
      return null;
    }
  }

  // Missing-fundamental guard (rare on small mics for very low notes C2-C3):
  // Only drop down an octave if spectral energy actually exists at f0/2.
  const doubleTau = bestTau * 2;
  if (doubleTau + 2 <= maxTau) {
    const fCandidate = sampleRate / bestTau;
    const fHalf = fCandidate / 2;
    if (fHalf >= minFreq) {
      const magFund = goertzelMagnitude(buffer, sampleRate, fCandidate);
      const magHalf = goertzelMagnitude(buffer, sampleRate, fHalf);
      if (magHalf > magFund * 0.35 && cmndf[doubleTau] < Math.max(threshold, 0.24)) {
        let localMinTau = doubleTau;
        let localMinVal = cmndf[doubleTau];
        for (let t = Math.max(minTau, doubleTau - 2); t <= Math.min(maxTau, doubleTau + 2); t++) {
          if (cmndf[t] < localMinVal) {
            localMinVal = cmndf[t];
            localMinTau = t;
          }
        }
        bestTau = localMinTau;
      }
    }
  }

  // Step 4: Parabolic interpolation for sub-sample precision
  let refinedTau = bestTau;
  if (bestTau > minTau && bestTau < maxTau) {
    const s0 = cmndf[bestTau - 1];
    const s1 = cmndf[bestTau];
    const s2 = cmndf[bestTau + 1];
    const denom = 2 * (2 * s1 - s2 - s0);
    if (Math.abs(denom) > 1e-9) {
      const shift = (s2 - s0) / denom;
      if (Math.abs(shift) < 1) {
        refinedTau = bestTau + shift;
      }
    }
  }

  const frequency = sampleRate / refinedTau;
  if (!Number.isFinite(frequency) || frequency < minFreq || frequency > maxFreq) {
    return null;
  }

  const { midi, cents } = frequencyToMidi(frequency);
  const confidence = Math.max(0, Math.min(1, 1 - cmndf[bestTau]));

  return {
    frequency,
    midi,
    cents,
    confidence,
    rms
  };
}

/**
 * Goertzel narrow-band energy probe at an exact frequency.
 * Ideal for verifying polyphonic piano chords (e.g. C4 + E4 + G4) from a microphone
 * without needing a massive FFT, because it measures exact note fundamental + 2nd harmonic energy!
 */
export function goertzelMagnitude(buffer: Float32Array, sampleRate: number, targetFreq: number): number {
  const n = buffer.length;
  const k = Math.round((n * targetFreq) / sampleRate);
  const omega = (2 * Math.PI * k) / n;
  const coeff = 2 * Math.cos(omega);

  let q0 = 0;
  let q1 = 0;
  let q2 = 0;
  for (let i = 0; i < n; i++) {
    // Apply Hann window to minimize spectral leakage between adjacent semitones
    const win = 0.5 * (1 - Math.cos((2 * Math.PI * i) / (n - 1)));
    q0 = coeff * q1 - q2 + buffer[i] * win;
    q2 = q1;
    q1 = q0;
  }
  const power = q1 * q1 + q2 * q2 - q1 * q2 * coeff;
  return Math.sqrt(Math.max(0, power)) / n;
}

/**
 * Check if all expected MIDI notes of a chord are simultaneously present in the audio frame.
 * Compares each target note's fundamental + 2nd harmonic energy against its immediate
 * semitone neighbors (midi-1, midi+1) to prevent false positives from broadband noise.
 */
export function detectChordPresent(
  buffer: Float32Array,
  sampleRate: number,
  expectedMidis: number[],
  minRms = 0.008
): { matched: boolean; matchedNotes: number[]; score: number } {
  const rms = computeRms(buffer);
  if (rms < minRms || expectedMidis.length === 0) {
    return { matched: false, matchedNotes: [], score: 0 };
  }

  const uniqueMidis = Array.from(new Set(expectedMidis));
  const matchedNotes: number[] = [];
  let totalRatio = 0;

  for (const midi of uniqueMidis) {
    const f1 = midiToFrequency(midi);
    const f2 = f1 * 2;
    const fPrev = midiToFrequency(midi - 1);
    const fNext = midiToFrequency(midi + 1);

    const energyTarget =
      goertzelMagnitude(buffer, sampleRate, f1) + 0.5 * goertzelMagnitude(buffer, sampleRate, f2);
    const energyNeighbors =
      0.5 *
      (goertzelMagnitude(buffer, sampleRate, fPrev) + goertzelMagnitude(buffer, sampleRate, fNext));

    const relativeEnergy = energyTarget / Math.max(rms, 1e-6);
    const snr = energyTarget / Math.max(energyNeighbors, 1e-6);

    if (relativeEnergy > 0.065 && snr > 1.28) {
      matchedNotes.push(midi);
      totalRatio += Math.min(1, snr / 3);
    }
  }

  const score = totalRatio / uniqueMidis.length;
  return {
    matched: matchedNotes.length === uniqueMidis.length,
    matchedNotes,
    score
  };
}

/**
 * Onset & Repeated-Note Tracker:
 * Tracks pitch stability and detects fresh piano hammer strikes so repeated notes
 * (like Do -> Do -> Do in Lesson 1 or Do -> Do -> Sol -> Sol in Estrellita)
 * never double-trigger on sustain and always trigger cleanly on a fresh key press,
 * even with overlapping 60fps 4096-sample frames.
 */
export class PianoNoteTracker {
  private prevRms = 0;
  private emaRms = 0;
  private recentMinRms = 0;
  private pendingOnsetUntil = 0;
  private candidateMidi: number | null = null;
  private candidateFrames = 0;
  private lastTriggeredMidi: number | null = null;
  private lastTriggeredTime = 0;
  private silentFramesSinceTrigger = 0;

  public reset() {
    this.prevRms = 0;
    this.emaRms = 0;
    this.recentMinRms = 0;
    this.pendingOnsetUntil = 0;
    this.candidateMidi = null;
    this.candidateFrames = 0;
    this.lastTriggeredMidi = null;
    this.lastTriggeredTime = 0;
    this.silentFramesSinceTrigger = 0;
  }

  public update(
    yin: YinResult | null,
    rms: number,
    nowMs: number,
    options: {
      minRms: number;
      requiredStableFrames?: number;
      repeatRefractoryMs?: number;
      minConfidence?: number;
      attackRatio?: number;
    }
  ): {
    activeMidi: number | null;
    triggeredMidi: number | null;
    isOnset: boolean;
  } {
    const requiredFrames = options.requiredStableFrames ?? 2;
    const refractoryMs = options.repeatRefractoryMs ?? 160;
    const minConfidence = options.minConfidence ?? 0.62;

    // Detect fresh piano hammer strike via short-window attack ratio, frame jump, EMA rise, or dip-then-rise
    const isAttack =
      rms > options.minRms * 1.25 &&
      ((options.attackRatio !== undefined && options.attackRatio >= 1.45) ||
        (this.prevRms > 0 && rms > this.prevRms * 1.3) ||
        (this.emaRms > 0 && rms > this.emaRms * 1.42) ||
        (this.recentMinRms > 0 && rms > this.recentMinRms * 1.38));

    if (isAttack) {
      // Latch the onset briefly so a 1-2 frame noisy hammer transient doesn't lose the repeated strike
      this.pendingOnsetUntil = Math.max(this.pendingOnsetUntil, nowMs + 180);
    }

    this.prevRms = rms;
    this.emaRms = this.emaRms === 0 ? rms : this.emaRms * 0.84 + rms * 0.16;
    if (this.recentMinRms === 0 || rms < this.recentMinRms) {
      this.recentMinRms = rms;
    }

    if (!yin || rms < options.minRms || yin.confidence < minConfidence) {
      this.candidateMidi = null;
      this.candidateFrames = 0;
      this.silentFramesSinceTrigger++;
      return { activeMidi: null, triggeredMidi: null, isOnset: false };
    }

    if (this.candidateMidi === yin.midi) {
      this.candidateFrames++;
    } else {
      this.candidateMidi = yin.midi;
      this.candidateFrames = 1;
    }

    if (this.candidateFrames < requiredFrames) {
      return { activeMidi: yin.midi, triggeredMidi: null, isOnset: isAttack };
    }

    // Decide whether this counts as a NEW note event
    const elapsed = nowMs - this.lastTriggeredTime;
    const isDifferentNote = yin.midi !== this.lastTriggeredMidi;
    const hadSilenceGap = this.silentFramesSinceTrigger >= 3;
    const hasLatchedOnset = nowMs <= this.pendingOnsetUntil;
    const isRepeatedStrike =
      !isDifferentNote &&
      elapsed >= refractoryMs &&
      (hadSilenceGap || isAttack || hasLatchedOnset);

    if (isDifferentNote || isRepeatedStrike) {
      this.lastTriggeredMidi = yin.midi;
      this.lastTriggeredTime = nowMs;
      this.silentFramesSinceTrigger = 0;
      this.recentMinRms = rms;
      this.pendingOnsetUntil = 0;
      return { activeMidi: yin.midi, triggeredMidi: yin.midi, isOnset: true };
    }

    return { activeMidi: yin.midi, triggeredMidi: null, isOnset: isAttack };
  }
}
