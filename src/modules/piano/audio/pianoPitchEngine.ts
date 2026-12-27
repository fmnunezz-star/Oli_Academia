import { midiToFrequency } from '../music/noteUtils';

export const PIANO_MIN_MIDI = 36; // C2 (Oli's 49-key lowest key)
export const PIANO_MAX_MIDI = 96; // C7 (supports 61-key & high harmonics)
const NUM_NOTES = PIANO_MAX_MIDI - PIANO_MIN_MIDI + 1;

const FFT_SIZE = 8192;
const HALF_FFT = FFT_SIZE >> 1;
const MAX_ANALYSIS_BIN = 2200; // ~12.9 kHz at 48kHz, plenty for C7 + harmonics

// Precomputed Radix-2 FFT tables (zero per-frame allocations)
const bitRev = new Uint16Array(FFT_SIZE);
const cosTable = new Float32Array(HALF_FFT);
const sinTable = new Float32Array(HALF_FFT);

(function initFftTables() {
  const bits = Math.log2(FFT_SIZE);
  for (let i = 0; i < FFT_SIZE; i++) {
    let x = i;
    let rev = 0;
    for (let b = 0; b < bits; b++) {
      rev = (rev << 1) | (x & 1);
      x >>= 1;
    }
    bitRev[i] = rev;
  }
  for (let i = 0; i < HALF_FFT; i++) {
    const angle = (-2 * Math.PI * i) / FFT_SIZE;
    cosTable[i] = Math.cos(angle);
    sinTable[i] = Math.sin(angle);
  }
})();

// Cache asymmetric Hann-like windows by frame length
const windowCache = new Map<number, Float32Array>();

function getAnalysisWindow(length: number): Float32Array {
  const cached = windowCache.get(length);
  if (cached) return cached;
  // Slightly right-weighted smooth cosine window:
  // Keeps full 4096-sample frequency resolution while giving strong weight to the newest ~30ms
  // so fresh key strikes trigger with low latency.
  const win = new Float32Array(length);
  const peakIdx = Math.floor(length * 0.62);
  for (let i = 0; i < length; i++) {
    if (i <= peakIdx) {
      win[i] = 0.5 * (1 - Math.cos((Math.PI * i) / peakIdx));
    } else {
      const t = (i - peakIdx) / Math.max(1, length - 1 - peakIdx);
      win[i] = 0.5 * (1 + Math.cos(Math.PI * t));
    }
  }
  windowCache.set(length, win);
  return win;
}

export interface DetectedNote {
  midi: number;
  frequency: number;
  cents: number;
  score: number;
  confidence: number; // 0..1
  energy: number;
}

export interface PolyphonicFrameResult {
  notes: DetectedNote[];
  primary: DetectedNote | null;
  rms: number;
  /** Per-note raw harmonic energy indexed by (midi - PIANO_MIN_MIDI) */
  noteEnergies: Float32Array;
}

export interface SpectralEngineOptions {
  minRms?: number;
  maxPolyphony?: number;
  /** Pitch calibration shift in semitones (default 0, e.g. -12 or +12 if a keyboard is shifted) */
  transposeSemitones?: number;
}

const HARMONIC_WEIGHTS = [1.0, 0.88, 0.72, 0.52, 0.36, 0.24] as const;

/**
 * Reusable zero-allocation Polyphonic Spectral Piano Pitch Engine.
 *
 * Inspired by acoustic piano transcription (Klapuri harmonic summation + iterative
 * spectral cancellation + local spectral whitening):
 * 1. Zero-pads 4096-sample frames into an 8192-point Radix-2 FFT (~5.86 Hz/bin at 48kHz, <0.5ms).
 * 2. Subtracts local spectral background (whitening) to reject room noise, AC hum, voices, and key clacks.
 * 3. Scores all piano keys MIDI 36..96 using harmonics 1..6 with ±38 cent tolerance (handles detuned
 *    inexpensive keyboards and piano string inharmonicity) and odd/even harmonic verification
 *    (eliminates octave-up and 3rd-harmonic Mi->Si errors on small plastic keyboard speakers!).
 * 4. Iteratively extracts up to 4 simultaneous active notes and cancels each note's harmonics
 *    so chords, two-hand playing, and legato overlap (E5 ringing while D#5 is struck) all work cleanly.
 */
export class PolyphonicPitchEngine {
  private re = new Float32Array(FFT_SIZE);
  private im = new Float32Array(FFT_SIZE);
  private mag = new Float32Array(MAX_ANALYSIS_BIN + 2);
  private prefixMag = new Float32Array(MAX_ANALYSIS_BIN + 3);
  private salience = new Float32Array(MAX_ANALYSIS_BIN + 2);
  private residual = new Float32Array(MAX_ANALYSIS_BIN + 2);
  private noteEnergies = new Float32Array(NUM_NOTES);
  private noteScores = new Float32Array(NUM_NOTES);
  private notePeakFreq = new Float32Array(NUM_NOTES);

  public analyzeFrame(
    buffer: Float32Array,
    sampleRate: number,
    options: SpectralEngineOptions = {}
  ): PolyphonicFrameResult {
    const minRms = options.minRms ?? 0.005;
    const maxPolyphony = options.maxPolyphony ?? 4;

    // 1. Compute RMS
    let sumSq = 0;
    const n = Math.min(buffer.length, FFT_SIZE);
    for (let i = 0; i < n; i++) {
      const v = buffer[i];
      sumSq += v * v;
    }
    const rms = Math.sqrt(sumSq / Math.max(1, n));

    this.noteEnergies.fill(0);
    if (rms < minRms || n < 512) {
      return { notes: [], primary: null, rms, noteEnergies: this.noteEnergies };
    }

    // 2. Window & zero-pad into FFT buffers
    const win = getAnalysisWindow(n);
    const re = this.re;
    const im = this.im;
    re.fill(0);
    im.fill(0);
    // Use newest n samples if buffer > FFT_SIZE
    const offset = buffer.length - n;
    for (let i = 0; i < n; i++) {
      re[bitRev[i]] = buffer[offset + i] * win[i];
    }

    // 3. Iterative Radix-2 Cooley-Tukey FFT
    for (let size = 2; size <= FFT_SIZE; size <<= 1) {
      const halfSize = size >> 1;
      const tableStep = FFT_SIZE / size;
      for (let i = 0; i < FFT_SIZE; i += size) {
        let k = 0;
        for (let j = i; j < i + halfSize; j++) {
          const wr = cosTable[k];
          const wi = sinTable[k];
          const idx2 = j + halfSize;
          const tr = wr * re[idx2] - wi * im[idx2];
          const ti = wr * im[idx2] + wi * re[idx2];
          re[idx2] = re[j] - tr;
          im[idx2] = im[j] - ti;
          re[j] += tr;
          im[j] += ti;
          k += tableStep;
        }
      }
    }

    // 4. Magnitude spectrum & prefix sum for O(1) local noise-floor whitening
    const df = sampleRate / FFT_SIZE;
    const maxBin = Math.min(MAX_ANALYSIS_BIN, Math.floor(Math.min(sampleRate * 0.45, 9500) / df));
    const normScale = 2 / n;
    const mag = this.mag;
    const prefix = this.prefixMag;
    prefix[0] = 0;
    let totalSpecEnergy = 0;

    for (let b = 0; b <= maxBin; b++) {
      const m = Math.hypot(re[b], im[b]) * normScale;
      mag[b] = m;
      prefix[b + 1] = prefix[b] + m;
      if (b >= 8) totalSpecEnergy += m;
    }

    // Local background subtraction: kills flat broadband noise, AC hum, & percussive clicks
    const sal = this.salience;
    const residual = this.residual;
    sal.fill(0);
    const minValidBin = Math.max(4, Math.floor(55 / df));
    const globalFloor = (totalSpecEnergy / Math.max(1, maxBin - 8)) * 0.45;

    for (let b = minValidBin; b < maxBin; b++) {
      // Narrower local window at low freqs so closely-spaced bass harmonics don't raise bg too much
      const halfWin = b < 60 ? 5 : b < 180 ? 8 : 12;
      const lo = Math.max(minValidBin, b - halfWin);
      const hi = Math.min(maxBin, b + halfWin);
      const localAvg = (prefix[hi + 1] - prefix[lo]) / (hi - lo + 1);
      const floor = Math.max(localAvg * 1.18, globalFloor);
      const peak = mag[b] - floor;
      // Keep local maxima (plus immediate shoulder bins) to sharpen semitone separation
      if (peak > 0 && mag[b] >= mag[b - 1] * 0.85 && mag[b] >= mag[b + 1] * 0.85) {
        sal[b] = peak;
      }
    }
    residual.set(sal);

    // Helper: peak value & parabolic-refined frequency around targetFreq with strict ±45c semitone fence
    const sampleHarmonicPeak = (
      spec: Float32Array,
      targetFreq: number
    ): { amp: number; bin: number; refinedFreq: number } => {
      if (targetFreq >= maxBin * df || targetFreq < 58) {
        return { amp: 0, bin: 0, refinedFreq: targetFreq };
      }
      const center = targetFreq / df;
      // Search ±2.6% (~±44 cents) around expected bin, at least ±1 bin for low notes
      const tolBins = Math.max(1, Math.min(5, Math.ceil(center * 0.026)));
      const lo = Math.max(minValidBin, Math.floor(center - tolBins));
      const hi = Math.min(maxBin - 1, Math.ceil(center + tolBins));
      let bestWeightedAmp = 0;
      let bestBin = Math.round(center);
      let bestRefinedFreq = targetFreq;

      for (let b = lo; b <= hi; b++) {
        const v = spec[b];
        if (v <= 0) continue;

        // Parabolic interpolation on raw mag around b for sub-cent frequency accuracy
        let refinedBin = b;
        if (b > 1 && b < maxBin - 1) {
          const y0 = mag[b - 1];
          const y1 = mag[b];
          const y2 = mag[b + 1];
          const denom = 2 * (2 * y1 - y2 - y0);
          if (Math.abs(denom) > 1e-9) {
            const shift = (y2 - y0) / denom;
            if (Math.abs(shift) < 0.75) {
              refinedBin = b + shift;
            }
          }
        }

        const refinedFreq = refinedBin * df;
        const distCents = Math.abs(1200 * Math.log2(Math.max(1, refinedFreq) / targetFreq));
        // Strict fence at ±46 cents so neighboring semitones (±100c) can NEVER bleed into each other
        if (distCents > 46) continue;
        // Smooth proximity weight: 0c -> 1.0, 28c -> ~0.73, 46c -> ~0.25
        const proxWeight = 1 - 0.75 * (distCents / 46) * (distCents / 46);
        const weighted = v * proxWeight;
        if (weighted > bestWeightedAmp) {
          bestWeightedAmp = weighted;
          bestBin = b;
          bestRefinedFreq = refinedFreq;
        }
      }

      return { amp: bestWeightedAmp, bin: bestBin, refinedFreq: bestRefinedFreq };
    };

    // Helper: score every candidate MIDI 36..96 against a salience spectrum
    const scoreCandidates = (spec: Float32Array, storeRawEnergy: boolean) => {
      let topScore = 0;
      let topIdx = -1;

      for (let idx = 0; idx < NUM_NOTES; idx++) {
        const midi = PIANO_MIN_MIDI + idx;
        const f0 = midiToFrequency(midi);
        const maxH = f0 < 200 ? 6 : f0 < 800 ? 5 : f0 < 1800 ? 4 : 3;

        let weightedSum = 0;
        let weightNorm = 0;
        let h1 = 0;
        let h2 = 0;
        let h3 = 0;
        let h4 = 0;
        let h5 = 0;
        let activeHarmonics = 0;
        let maxHarmonicAmp = 0;
        let bestEstF0 = f0;
        let bestEstWeight = 0;

        for (let h = 1; h <= maxH; h++) {
          const hFreq = f0 * h;
          if (hFreq > maxBin * df * 0.98) break;
          const w = HARMONIC_WEIGHTS[h - 1];
          const pk = sampleHarmonicPeak(spec, hFreq);
          const amp = pk.amp;
          weightedSum += w * amp;
          weightNorm += w;
          if (amp > maxHarmonicAmp) maxHarmonicAmp = amp;
          if (h === 1) h1 = amp;
          else if (h === 2) h2 = amp;
          else if (h === 3) h3 = amp;
          else if (h === 4) h4 = amp;
          else if (h === 5) h5 = amp;

          if (amp > rms * 0.018) {
            activeHarmonics++;
            if (h <= 3 && amp * w > bestEstWeight) {
              bestEstWeight = amp * w;
              bestEstF0 = pk.refinedFreq / h;
            }
          }
        }

        if (maxHarmonicAmp <= rms * 0.025 || weightNorm === 0) {
          this.noteScores[idx] = 0;
          if (storeRawEnergy) this.noteEnergies[idx] = 0;
          continue;
        }

        // Anti-subharmonic & anti-octave-halving validation:
        // - If a genuine high note M+12 is played, candidate M has ONLY even harmonics (h2, h4, h6)
        //   and ZERO odd harmonics (h1, h3, h5) -> heavily penalize M so M+12 wins!
        // - If a genuine high note M+19 (octave+5th, e.g. Si5) is played, candidate M (Mi4) has ONLY
        //   h3 (and h6) and ZERO h1, h2, h4 -> heavily penalize M so M+19 wins!
        // - Conversely, if M IS genuinely played on a cheap tiny speaker with weak h1 (e.g. Mi4 with
        //   weak 330Hz, strong 659Hz [h2], 989Hz [h3], 1318Hz [h4]), it HAS both even (h2/h4) AND
        //   odd (h3/h5) harmonics -> full score + multi-harmonic bonus -> M wins over Mi5 and Si5!
        const peakRef = Math.max(maxHarmonicAmp, 1e-7);
        const r1 = h1 / peakRef;
        const r2 = h2 / peakRef;
        const r3 = h3 / peakRef;
        const r4 = h4 / peakRef;
        const r5 = h5 / peakRef;

        const oddSupport = Math.max(r1, r3 * 0.9, r5 * 0.7);
        const nonThirdSupport = Math.max(r1, r2 * 0.9, r4 * 0.75);

        let harmonicValidity = 1.0;

        // Guard 1: Prevent dropping an octave down when only even harmonics exist (true note is M+12)
        if (r1 < 0.06 && r3 < 0.08 && r5 < 0.1) {
          harmonicValidity *= 0.12;
        } else if (r1 < 0.05 && r3 < 0.15 && h2 > 0) {
          harmonicValidity *= r5 > 0.12 ? 0.82 : 0.25;
        }

        // Guard 2: Prevent dropping an octave+fifth down when only 3rd harmonic exists (true note is M+19)
        if (r1 < 0.06 && r2 < 0.08 && r4 < 0.1) {
          harmonicValidity *= 0.12;
        }

        // Multi-harmonic comb bonus rewards true fundamentals over isolated upper harmonics
        const harmonicBonus = 0.85 + Math.min(0.5, activeHarmonics * 0.11);

        // Slight edge when fundamental itself is clearly present
        const fundBonus = r1 > 0.15 ? 1.12 : r1 > 0.06 ? 1.06 : 0.96;

        // Require non-trivial odd + non-third support for missing-fundamental notes
        const balanceFactor =
          oddSupport > 0.08 && nonThirdSupport > 0.08 ? 1.0 : 0.35;

        const score =
          (weightedSum / Math.pow(weightNorm, 0.52)) *
          harmonicValidity *
          harmonicBonus *
          fundBonus *
          balanceFactor;

        this.noteScores[idx] = score;
        this.notePeakFreq[idx] = bestEstF0;
        if (storeRawEnergy) {
          this.noteEnergies[idx] = score;
        }
        if (score > topScore) {
          topScore = score;
          topIdx = idx;
        }
      }

      return { topScore, topIdx };
    };

    // Helper: subtract extracted note's harmonics proportionally from residual spectrum
    // so genuine notes sharing an upper harmonic (e.g. A2 + A4 in two-hand play) survive intact!
    const subtractNoteHarmonics = (midi: number) => {
      const f0 = midiToFrequency(midi);
      const fundPeak = sampleHarmonicPeak(residual, f0).amp;
      const h2Peak = sampleHarmonicPeak(residual, f0 * 2).amp;
      const refAmp = Math.max(fundPeak, h2Peak * 0.85);

      for (let h = 1; h <= 6; h++) {
        const hFreq = f0 * h;
        if (hFreq > maxBin * df) break;
        const center = hFreq / df;
        const tolBins = Math.max(2, Math.min(5, Math.round(center * 0.025)));
        const lo = Math.max(minValidBin, Math.floor(center - tolBins));
        const hi = Math.min(maxBin - 1, Math.ceil(center + tolBins));

        if (h === 1) {
          for (let b = lo; b <= hi; b++) residual[b] *= 0.04;
        } else {
          // Proportional subtraction based on expected harmonic rolloff of this note
          const expectedOvertone = refAmp * (HARMONIC_WEIGHTS[h - 1] ?? 0.2) * 1.15;
          for (let b = lo; b <= hi; b++) {
            residual[b] = Math.max(0, residual[b] - expectedOvertone);
          }
        }
      }
    };

    // 5. Iterative Polyphonic Extraction (up to maxPolyphony simultaneous notes)
    const extracted: DetectedNote[] = [];
    const extractedSet = new Set<number>();
    let firstScore = 0;

    // Minimum spectral prominence relative to overall RMS so pure broadband noise never triggers
    const minPrimaryScore = rms * 0.11;

    for (let p = 0; p < maxPolyphony; p++) {
      const { topScore, topIdx } = scoreCandidates(residual, p === 0);
      if (topIdx === -1) break;

      if (p === 0) {
        if (topScore < minPrimaryScore) break;
        firstScore = topScore;
      } else {
        // Secondary polyphonic notes must still be substantial relative to both RMS and primary note
        if (topScore < Math.max(minPrimaryScore * 0.85, firstScore * 0.28)) break;
      }

      const midi = PIANO_MIN_MIDI + topIdx;
      if (extractedSet.has(midi)) break;

      // Reject phantom octave/fifth overtone of an already-extracted lower note unless it's very strong
      let isLikelyOvertoneGhost = false;
      for (const prev of extracted) {
        const diff = midi - prev.midi;
        if ((diff === 12 || diff === 19 || diff === 24) && topScore < firstScore * 0.55) {
          isLikelyOvertoneGhost = true;
          break;
        }
      }
      if (isLikelyOvertoneGhost) {
        // Zero out this ghost's fundamental so we can still check other genuine notes
        const gf = midiToFrequency(midi);
        const gb = Math.round(gf / df);
        for (let b = Math.max(minValidBin, gb - 2); b <= Math.min(maxBin - 1, gb + 2); b++) {
          residual[b] *= 0.1;
        }
        continue;
      }

      extractedSet.add(midi);
      const exactF0 = midiToFrequency(midi);
      const estFreq = this.notePeakFreq[topIdx] || exactF0;
      const cents = Math.round(1200 * Math.log2(Math.max(1, estFreq) / exactF0));
      const confidence = Math.max(0.5, Math.min(1, topScore / (rms * 0.45)));

      extracted.push({
        midi,
        frequency: estFreq,
        cents: Math.max(-50, Math.min(50, cents)),
        score: topScore,
        confidence,
        energy: this.noteEnergies[topIdx]
      });

      subtractNoteHarmonics(midi);
    }

    return {
      notes: extracted,
      primary: extracted[0] ?? null,
      rms,
      noteEnergies: this.noteEnergies
    };
  }
}

/**
 * Polyphonic Per-Note Onset & Sustain Tracker (Simply Piano style).
 *
 * Tracks every piano key MIDI 36..96 independently:
 * - New keys trigger cleanly after `requiredStableFrames` (2 frames ≈ 32ms) EVEN WHILE
 *   other notes from previous steps or the other hand are still ringing out!
 * - Repeated strikes of the SAME key (`Do -> Do -> Do`) trigger cleanly on per-note
 *   spectral energy re-attack without double-triggering on smooth sustain decay.
 * - Exposes `activeMidis` (all keys currently held/sounding on the real piano) for live
 *   mirroring on PianoKeyboard, plus `triggeredMidis` (fresh key presses in this frame).
 */
export class PolyphonicPianoTracker {
  private prevEnergy = new Float32Array(NUM_NOTES);
  private peakSinceTrigger = new Float32Array(NUM_NOTES);
  private minAfterPeak = new Float32Array(NUM_NOTES);
  private hasDippedAfterPeak = new Uint8Array(NUM_NOTES);
  private candidateFrames = new Uint8Array(NUM_NOTES);
  private absentFrames = new Uint16Array(NUM_NOTES);
  private isHeld = new Uint8Array(NUM_NOTES);
  private lastTriggerTime = new Float64Array(NUM_NOTES);
  private lastActiveTime = new Float64Array(NUM_NOTES);
  private pendingReattackUntil = new Float64Array(NUM_NOTES);

  constructor() {
    this.reset();
  }

  public reset() {
    this.prevEnergy.fill(0);
    this.peakSinceTrigger.fill(0);
    this.minAfterPeak.fill(0);
    this.hasDippedAfterPeak.fill(0);
    this.candidateFrames.fill(0);
    this.absentFrames.fill(99);
    this.isHeld.fill(0);
    this.lastTriggerTime.fill(0);
    this.lastActiveTime.fill(-10000);
    this.pendingReattackUntil.fill(0);
  }

  public update(
    frame: PolyphonicFrameResult,
    nowMs: number,
    options: {
      minRms: number;
      requiredStableFrames?: number;
      repeatRefractoryMs?: number;
      transposeSemitones?: number;
    }
  ): {
    activeMidis: number[];
    triggeredMidis: number[];
    primary: DetectedNote | null;
    isOnset: boolean;
  } {
    const requiredFrames = options.requiredStableFrames ?? 2;
    const refractoryMs = options.repeatRefractoryMs ?? 175;
    const transpose = options.transposeSemitones ?? 0;

    const detectedInFrame = new Set<number>();
    for (const n of frame.notes) {
      detectedInFrame.add(n.midi);
    }

    const activeMidis: number[] = [];
    const triggeredMidis: number[] = [];
    let anyOnset = false;
    const minTriggerEnergy = options.minRms * 0.22;

    for (let idx = 0; idx < NUM_NOTES; idx++) {
      const midi = PIANO_MIN_MIDI + idx;
      const energy = frame.noteEnergies[idx];
      const prev = this.prevEnergy[idx];
      const isPresent = frame.rms >= options.minRms && detectedInFrame.has(midi);

      if (this.isHeld[idx] === 1) {
        if (this.hasDippedAfterPeak[idx] === 0) {
          // Track rising initial peak after trigger so continuing attack never double-triggers
          if (energy >= this.peakSinceTrigger[idx]) {
            this.peakSinceTrigger[idx] = energy;
          } else if (energy < this.peakSinceTrigger[idx] * 0.78) {
            this.hasDippedAfterPeak[idx] = 1;
            this.minAfterPeak[idx] = energy;
          }
        } else {
          // Note has decayed past peak: track lowest point and watch for a fresh hammer re-attack
          if (energy < this.minAfterPeak[idx] || this.minAfterPeak[idx] === 0) {
            this.minAfterPeak[idx] = energy;
          }
          const surgedAfterDip =
            energy > minTriggerEnergy &&
            ((this.minAfterPeak[idx] > 0 && energy > this.minAfterPeak[idx] * 1.48) ||
              (prev > 0 && energy > prev * 1.42));
          if (surgedAfterDip) {
            this.pendingReattackUntil[idx] = Math.max(this.pendingReattackUntil[idx], nowMs + 160);
          }
        }
      }

      if (isPresent) {
        this.candidateFrames[idx] = Math.min(255, this.candidateFrames[idx] + 1);
        this.lastActiveTime[idx] = nowMs;

        if (this.candidateFrames[idx] >= requiredFrames) {
          const outMidi = Math.max(21, Math.min(108, midi + transpose));
          activeMidis.push(outMidi);

          // Dying-overtone guard: when a lower note (octave below) fades out on a weak-f0 speaker,
          // its 2nd harmonic can briefly appear as M+12 even though its energy is strictly decaying.
          const lowerOctIdx = idx - 12;
          const lowerOctWasRecent =
            lowerOctIdx >= 0 && nowMs - this.lastActiveTime[lowerOctIdx] < 280;
          const isDyingOvertone =
            lowerOctWasRecent && this.isHeld[idx] === 0 && !(prev > 0 && energy > prev * 1.25);

          const elapsed = nowMs - this.lastTriggerTime[idx];
          const wasReleased =
            this.isHeld[idx] === 0 && energy >= minTriggerEnergy && !isDyingOvertone;
          const hasReattack =
            this.isHeld[idx] === 1 &&
            this.hasDippedAfterPeak[idx] === 1 &&
            elapsed >= refractoryMs &&
            nowMs <= this.pendingReattackUntil[idx];

          if (wasReleased || hasReattack) {
            this.isHeld[idx] = 1;
            this.absentFrames[idx] = 0;
            this.lastTriggerTime[idx] = nowMs;
            this.peakSinceTrigger[idx] = energy;
            this.minAfterPeak[idx] = 0;
            this.hasDippedAfterPeak[idx] = 0;
            this.pendingReattackUntil[idx] = 0;
            triggeredMidis.push(outMidi);
            anyOnset = true;
          } else {
            this.absentFrames[idx] = 0;
          }
        }
      } else {
        this.candidateFrames[idx] = 0;
        this.absentFrames[idx] = Math.min(999, this.absentFrames[idx] + 1);
        // Schmitt release hysteresis (~80ms / 5 frames) prevents decaying tails from flicker-retriggering
        if (this.absentFrames[idx] >= 5) {
          this.isHeld[idx] = 0;
          this.peakSinceTrigger[idx] = 0;
          this.minAfterPeak[idx] = 0;
          this.hasDippedAfterPeak[idx] = 0;
          this.pendingReattackUntil[idx] = 0;
        }
      }

      this.prevEnergy[idx] = energy;
    }

    let primary: DetectedNote | null = null;
    if (frame.primary) {
      const shifted = Math.max(21, Math.min(108, frame.primary.midi + transpose));
      if (activeMidis.includes(shifted)) {
        primary = {
          ...frame.primary,
          midi: shifted
        };
      }
    }

    return {
      activeMidis,
      triggeredMidis,
      primary,
      isOnset: anyOnset
    };
  }
}
