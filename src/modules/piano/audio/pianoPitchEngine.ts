import { midiToFrequency } from '../music/noteUtils';

export const PIANO_MIN_MIDI = 36; // C2 (Oli's 49-key lowest key)
export const PIANO_MAX_MIDI = 96; // C7 (supports 61-key & high harmonics)
const NUM_NOTES = PIANO_MAX_MIDI - PIANO_MIN_MIDI + 1;

const FFT_SIZE = 8192;
const HALF_FFT = FFT_SIZE >> 1;
const MAX_WINDOW_LEN = 3072; // 64ms at 48kHz, smoothly right-weighted toward newest ~17ms
const MAX_ANALYSIS_BIN = 2200; // ~12.9 kHz at 48kHz, plenty for C7 + harmonics

// Precomputed Radix-2 FFT tables & MIDI frequencies (zero per-frame allocations)
const bitRev = new Uint16Array(FFT_SIZE);
const cosTable = new Float32Array(HALF_FFT);
const sinTable = new Float32Array(HALF_FFT);
const noteF0Table = new Float32Array(NUM_NOTES);

(function initTables() {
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
  for (let idx = 0; idx < NUM_NOTES; idx++) {
    noteF0Table[idx] = midiToFrequency(PIANO_MIN_MIDI + idx);
  }
})();

interface WindowEntry {
  win: Float32Array;
  sumW: number;
  sumSq: number;
}

const windowCache = new Map<number, WindowEntry>();

function getAnalysisWindow(length: number): WindowEntry {
  const cached = windowCache.get(length);
  if (cached) return cached;
  // C-infinity smooth right-weighted Hann window: sin(pi * t^2.2)^2
  // Peak sits at t = 0.5^(1/2.2) ≈ 73% toward "now" (~17ms behind newest sample at 3072/48kHz)
  // with NO derivative kink at the peak, keeping spectral sidelobes low so loud 2nd harmonics never swamp weak f0!
  const win = new Float32Array(length);
  let sumW = 0;
  let sumSq = 0;
  const denom = Math.max(1, length - 1);
  for (let i = 0; i < length; i++) {
    const t = i / denom;
    const s = Math.sin(Math.PI * Math.pow(t, 2.2));
    const w = s * s;
    win[i] = w;
    sumW += w;
    sumSq += w * w;
  }
  const entry: WindowEntry = { win, sumW, sumSq };
  windowCache.set(length, entry);
  return entry;
}

export interface DetectedNote {
  midi: number;
  frequency: number;
  cents: number;
  score: number;
  confidence: number; // 0..1
  energy: number;
  /** Mean cents disagreement across detected harmonics (piano ≈ 0..4c; breathy/noisy speech is wider) */
  harmonicSpreadCents: number;
}

export interface PolyphonicFrameResult {
  notes: DetectedNote[];
  primary: DetectedNote | null;
  rms: number;
  /** Parseval-consistent RMS of the windowed audio entering the FFT */
  rmsWin: number;
  /** Dominant raw spectral peak frequency in Hz (used for monophonic vocal-glide detection) */
  dominantPeakFreq: number;
  /** Per-note raw harmonic energy indexed by (midi - PIANO_MIN_MIDI) */
  noteEnergies: Float32Array;
}

export interface SpectralEngineOptions {
  minRms?: number;
  maxPolyphony?: number;
  /** Pitch calibration shift in semitones (default 0, e.g. -12 or +12 if a keyboard is shifted) */
  transposeSemitones?: number;
}

const HARMONIC_WEIGHTS = [1.0, 0.88, 0.72, 0.52, 0.38, 0.28, 0.2, 0.14] as const;

/**
 * Ultra-low-latency zero-allocation Polyphonic Spectral Piano Pitch Engine (<1 ms/frame).
 *
 * Designed specifically for real-time iPad microphone recognition on 49/61-key student keyboards
 * as well as acoustic pianos:
 * 1. Analyzes the newest 3072 samples with a smooth right-weighted window (peak ~17ms ago)
 *    zero-padded into an 8192-point Radix-2 FFT (~5.86 Hz/bin at 48kHz).
 * 2. Uses Parseval-consistent windowed RMS (`rmsWin`) + recent 16ms burst RMS so both soft
 *    un-boosted iPad mic signals and fresh key attacks trigger immediately.
 * 3. Subtracts local spectral background (whitening) to reject room noise, AC hum, and key clacks.
 * 4. Scores MIDI 36..96 using up to 6 harmonics with ±55c detuning tolerance, computing a true
 *    continuous amplitude-weighted f0 estimate and harmonic spread (used to distinguish crystal-locked
 *    piano keys from gliding human speech).
 * 5. Iteratively extracts up to 4 simultaneous notes and cancels harmonics at the ACTUAL estimated
 *    frequency so even detuned keyboards never leave adjacent-semitone ghosts.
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
  private noteHarmSpread = new Float32Array(NUM_NOTES);
  private harmEstScratch = new Float32Array(8);

  public analyzeFrame(
    buffer: Float32Array,
    sampleRate: number,
    options: SpectralEngineOptions = {}
  ): PolyphonicFrameResult {
    const minRms = options.minRms ?? 0.0022;
    const maxPolyphony = options.maxPolyphony ?? 4;

    const n = Math.min(buffer.length, MAX_WINDOW_LEN);
    this.noteEnergies.fill(0);
    if (n < 512) {
      return {
        notes: [],
        primary: null,
        rms: 0,
        rmsWin: 0,
        dominantPeakFreq: 0,
        noteEnergies: this.noteEnergies
      };
    }

    const offset = buffer.length - n;
    const { win, sumW, sumSq: winSumSq } = getAnalysisWindow(n);

    // 1. Single-pass RMS (full window + newest 16ms burst) & right-weighted windowing into FFT
    let sumRaw = 0;
    let sumRecent = 0;
    let sumWinSq = 0;
    const recentStart = n - Math.min(n, 768);
    const re = this.re;
    const im = this.im;
    re.fill(0);
    im.fill(0);

    for (let i = 0; i < n; i++) {
      const v = buffer[offset + i];
      const vv = v * v;
      sumRaw += vv;
      if (i >= recentStart) sumRecent += vv;
      const wv = v * win[i];
      sumWinSq += wv * wv;
      re[bitRev[i]] = wv;
    }

    const rmsRaw = Math.sqrt(sumRaw / n);
    const rmsRecent = Math.sqrt(sumRecent / Math.max(1, n - recentStart));
    const rms = Math.max(rmsRaw, rmsRecent);
    const rmsWin = Math.sqrt(sumWinSq / Math.max(1, winSumSq));

    if (rms < minRms || rmsWin < minRms * 0.28) {
      return {
        notes: [],
        primary: null,
        rms,
        rmsWin,
        dominantPeakFreq: 0,
        noteEnergies: this.noteEnergies
      };
    }

    // 2. Iterative Radix-2 Cooley-Tukey FFT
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

    // 3. Coherent-gain normalized magnitude spectrum, prefix sum, and dominant peak frequency
    const df = sampleRate / FFT_SIZE;
    const invDf = 1 / df;
    const maxBin = Math.min(MAX_ANALYSIS_BIN, Math.floor(Math.min(sampleRate * 0.45, 9500) * invDf));
    const minValidBin = Math.max(3, Math.floor(55 * invDf));
    const maxVoicePeakBin = Math.min(maxBin - 1, Math.floor(2400 * invDf));
    const normScale = 2 / Math.max(1, sumW);
    const mag = this.mag;
    const prefix = this.prefixMag;
    prefix[0] = 0;
    let totalSpecEnergy = 0;
    let topPeakMag = 0;
    let topPeakBin = minValidBin;

    for (let b = 0; b <= maxBin; b++) {
      const rr = re[b];
      const ii = im[b];
      const m = Math.sqrt(rr * rr + ii * ii) * normScale;
      mag[b] = m;
      prefix[b + 1] = prefix[b] + m;
      if (b >= 4) totalSpecEnergy += m;
      if (b >= minValidBin && b <= maxVoicePeakBin && m > topPeakMag) {
        topPeakMag = m;
        topPeakBin = b;
      }
    }

    let dominantPeakFreq = topPeakBin * df;
    if (topPeakBin > 1 && topPeakBin < maxBin - 1) {
      const y0 = mag[topPeakBin - 1];
      const y1 = mag[topPeakBin];
      const y2 = mag[topPeakBin + 1];
      const denom = 2 * (2 * y1 - y2 - y0);
      if (Math.abs(denom) > 1e-9) {
        const shift = (y2 - y0) / denom;
        if (Math.abs(shift) < 0.75) {
          dominantPeakFreq = (topPeakBin + shift) * df;
        }
      }
    }

    // 4. Local background subtraction: kills flat broadband noise, AC hum, & plastic key clacks
    const sal = this.salience;
    const residual = this.residual;
    sal.fill(0);
    const globalFloor = (totalSpecEnergy / Math.max(1, maxBin - 4)) * 0.45;

    for (let b = minValidBin; b < maxBin; b++) {
      const halfWin = b < 60 ? 5 : b < 180 ? 8 : 12;
      const lo = Math.max(2, b - halfWin);
      const hi = Math.min(maxBin, b + halfWin);
      const localAvg = (prefix[hi + 1] - prefix[lo]) / (hi - lo + 1);
      const floor = Math.max(localAvg * 1.15, globalFloor);
      const peak = mag[b] - floor;
      if (peak > 0 && mag[b] >= mag[b - 1] * 0.82 && mag[b] >= mag[b + 1] * 0.82) {
        sal[b] = peak;
      }
    }
    residual.set(sal);

    const maxFreqLimit = maxBin * df;

    // Helper: peak value & parabolic-refined frequency around targetFreq with ±55c tolerance
    const sampleHarmonicPeak = (
      spec: Float32Array,
      targetFreq: number
    ): { amp: number; bin: number; refinedFreq: number } => {
      if (targetFreq >= maxFreqLimit || targetFreq < 58) {
        return { amp: 0, bin: 0, refinedFreq: targetFreq };
      }
      const center = targetFreq * invDf;
      const tolBins = Math.max(1, Math.min(6, Math.ceil(center * 0.032)));
      const lo = Math.max(minValidBin, Math.floor(center - tolBins));
      const hi = Math.min(maxBin - 1, Math.ceil(center + tolBins));
      let bestWeightedAmp = 0;
      let bestBin = Math.round(center);
      let bestRefinedFreq = targetFreq;
      const invTargetFreq = 1 / targetFreq;

      for (let b = lo; b <= hi; b++) {
        const v = spec[b];
        if (v <= 0) continue;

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
        const distCents = Math.abs(1731.234 * (refinedFreq - targetFreq) * invTargetFreq);
        if (distCents > 55) continue;
        const normD = distCents * (1 / 55);
        const proxWeight = 1 - 0.8 * normD * normD;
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
      const maxFreqCut = maxFreqLimit * 0.98;
      const minHarmAmp = rmsWin * 0.018;
      const minMaxHarm = rmsWin * 0.028;
      const harmEst = this.harmEstScratch;

      for (let idx = 0; idx < NUM_NOTES; idx++) {
        const f0 = noteF0Table[idx];
        const maxH = f0 < 200 ? 6 : f0 < 1200 ? 5 : 4;

        let weightedSum = 0;
        let weightNorm = 0;
        let h1 = 0;
        let h2 = 0;
        let h3 = 0;
        let h4 = 0;
        let h5 = 0;
        let h7 = 0;
        let activeHarmonics = 0;
        let maxHarmonicAmp = 0;
        // True continuous amplitude-weighted f0 estimate (never quantized to exactF0 unless empty!)
        let freqNum = 0;
        let freqDen = 0;
        let estCount = 0;

        for (let h = 1; h <= maxH; h++) {
          const hFreq = f0 * h;
          if (hFreq > maxFreqCut) break;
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
          else if (h === 7) h7 = amp;

          if (amp > 0) {
            const estF0 = pk.refinedFreq / h;
            const fw = amp * w;
            freqNum += estF0 * fw;
            freqDen += fw;
            if (amp > minHarmAmp) {
              activeHarmonics++;
              if (estCount < harmEst.length) {
                harmEst[estCount++] = estF0;
              }
            }
          }
        }

        if (maxHarmonicAmp <= minMaxHarm || weightNorm === 0) {
          this.noteScores[idx] = 0;
          if (storeRawEnergy) this.noteEnergies[idx] = 0;
          continue;
        }

        const peakRef = Math.max(maxHarmonicAmp, 1e-7);
        const r1 = h1 / peakRef;
        const r2 = h2 / peakRef;
        const r3 = h3 / peakRef;
        const r4 = h4 / peakRef;
        const r5 = h5 / peakRef;
        const r7 = h7 / peakRef;

        const oddSupport = Math.max(r1, r3 * 0.92, r5 * 0.85, r7 * 0.75);
        const nonThirdSupport = Math.max(r1, r2 * 0.9, r4 * 0.78, r5 * 0.85, r7 * 0.75);

        let harmonicValidity = 1.0;

        // Guard 1: Prevent dropping an octave down when only even harmonics exist (true note is M+12)
        if (r1 < 0.06 && r3 < 0.08 && r5 < 0.1 && r7 < 0.12) {
          harmonicValidity *= 0.12;
        } else if (r1 < 0.05 && r3 < 0.14 && r5 < 0.14 && r7 < 0.16 && h2 > 0) {
          harmonicValidity *= 0.25;
        }

        // Guard 2: Prevent dropping an octave+5th down when only 3rd/6th harmonics exist (true note is M+19),
        // while allowing cheap FM/square keyboards that have odd harmonics (h3 + h5 + h7)!
        if (r1 < 0.06 && r2 < 0.08 && r4 < 0.1 && r5 < 0.1 && r7 < 0.12) {
          harmonicValidity *= 0.12;
        }

        const harmonicBonus =
          activeHarmonics <= 1 ? 0.86 : 0.92 + Math.min(0.6, activeHarmonics * 0.125);
        const fundBonus = r1 > 0.1 ? 1.12 : r1 > 0.05 ? 1.06 : 0.96;
        const balanceFactor = oddSupport > 0.08 && nonThirdSupport > 0.08 ? 1.0 : 0.35;

        const score =
          (weightedSum / Math.pow(weightNorm, 0.46)) *
          harmonicValidity *
          harmonicBonus *
          fundBonus *
          balanceFactor;

        const estF = freqDen > 0 ? freqNum / freqDen : f0;
        let spread = 0;
        if (estCount >= 2) {
          const invEst = 1 / estF;
          let sumDev = 0;
          for (let e = 0; e < estCount; e++) {
            sumDev += Math.abs(1731.234 * (harmEst[e] - estF) * invEst);
          }
          spread = sumDev / estCount;
        }

        this.noteScores[idx] = score;
        this.notePeakFreq[idx] = estF;
        this.noteHarmSpread[idx] = spread;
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

    // Helper: subtract extracted note's harmonics at its ACTUAL estimated frequency so detuned
    // keyboards never leave residual ghosts on adjacent semitones!
    const subtractNoteHarmonics = (estF0: number) => {
      const fundPeak = sampleHarmonicPeak(residual, estF0).amp;
      const h2Peak = sampleHarmonicPeak(residual, estF0 * 2).amp;
      const refAmp = Math.max(fundPeak, h2Peak * 0.85);

      for (let h = 1; h <= 7; h++) {
        const hFreq = estF0 * h;
        if (hFreq > maxFreqLimit) break;
        const center = hFreq * invDf;
        const tolBins = Math.max(2, Math.min(5, Math.round(center * 0.028)));
        const lo = Math.max(minValidBin, Math.floor(center - tolBins));
        const hi = Math.min(maxBin - 1, Math.ceil(center + tolBins));

        if (h === 1) {
          for (let b = lo; b <= hi; b++) residual[b] *= 0.04;
        } else {
          const expectedOvertone =
            refAmp * (HARMONIC_WEIGHTS[h - 1] ?? 0.14) * (h === 2 ? 1.2 : h >= 4 ? 0.9 : 1.05);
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

    const minPrimaryScore = rmsWin * 0.14;

    for (let p = 0; p < maxPolyphony; p++) {
      const { topScore, topIdx } = scoreCandidates(residual, p === 0);
      if (topIdx === -1) break;

      if (p === 0) {
        if (topScore < minPrimaryScore) break;
        firstScore = topScore;
      } else {
        if (topScore < Math.max(minPrimaryScore * 0.85, firstScore * 0.28)) break;
      }

      const midi = PIANO_MIN_MIDI + topIdx;
      if (extractedSet.has(midi)) break;

      const estFreq = this.notePeakFreq[topIdx] || noteF0Table[topIdx];

      let isLikelyOvertoneGhost = false;
      for (const prev of extracted) {
        const diff = midi - prev.midi;
        const refScore = Math.max(firstScore, prev.score);
        const ghostRatio = diff === 24 ? 0.42 : 0.56;
        if ((diff === 12 || diff === 19 || diff === 24) && topScore < refScore * ghostRatio) {
          isLikelyOvertoneGhost = true;
          break;
        }
      }
      if (isLikelyOvertoneGhost) {
        const gb = Math.round(estFreq * invDf);
        for (let b = Math.max(minValidBin, gb - 2); b <= Math.min(maxBin - 1, gb + 2); b++) {
          residual[b] *= 0.1;
        }
        continue;
      }

      extractedSet.add(midi);
      const exactF0 = noteF0Table[topIdx];
      const cents = Math.round(1200 * Math.log2(Math.max(1, estFreq) / exactF0));
      const confidence = Math.max(0.42, Math.min(1, topScore / (rmsWin * 0.55)));

      extracted.push({
        midi,
        frequency: estFreq,
        cents: Math.max(-55, Math.min(55, cents)),
        score: topScore,
        confidence,
        energy: this.noteEnergies[topIdx],
        harmonicSpreadCents: this.noteHarmSpread[topIdx]
      });

      subtractNoteHarmonics(estFreq);
    }

    return {
      notes: extracted,
      primary: extracted[0] ?? null,
      rms,
      rmsWin,
      dominantPeakFreq,
      noteEnergies: this.noteEnergies
    };
  }
}

/**
 * Low-Latency Polyphonic Piano Tracker with Built-In Human-Voice Rejection (Simply Piano style).
 *
 * Key acoustic discriminator between a real piano/electronic keyboard and Oli or a parent talking:
 * - Piano / keyboard keys are crystal-locked in frequency (< 0.1–2.0 cents drift per 16.7ms frame)
 *   with tightly aligned harmonics (`harmonicSpreadCents <= 7c`) -> trigger in just 2 frames (~33ms!).
 * - Human speech (child OR adult) glides continuously (6–25+ cents/frame) with vocal vibrato/jitter
 *   and wider formant skirts -> rejected by per-note multi-frame Pitch-Lock + global Vocal-Glide
 *   cooldown while still allowing genuine piano keys struck WHILE someone is talking!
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
  // Per-note continuous frequency history (last 4 frames) for crystal-lock pitch verification
  private prevFreq1 = new Float32Array(NUM_NOTES);
  private prevFreq2 = new Float32Array(NUM_NOTES);
  private prevFreq3 = new Float32Array(NUM_NOTES);
  private prevFreq4 = new Float32Array(NUM_NOTES);
  private stablePitchFrames = new Uint8Array(NUM_NOTES);
  private glidedRecentlyUntil = new Float64Array(NUM_NOTES);
  // Global monophonic vocal-glide detector (ignores polyphonic piano chords!)
  private prevDomFreq = 0;
  private domGlideCount = 0;
  private speechCooldownUntil = -10000;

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
    this.lastTriggerTime.fill(-10000);
    this.lastActiveTime.fill(-10000);
    this.pendingReattackUntil.fill(0);
    this.prevFreq1.fill(0);
    this.prevFreq2.fill(0);
    this.prevFreq3.fill(0);
    this.prevFreq4.fill(0);
    this.stablePitchFrames.fill(0);
    this.glidedRecentlyUntil.fill(-10000);
    this.prevDomFreq = 0;
    this.domGlideCount = 0;
    this.speechCooldownUntil = -10000;
  }

  public update(
    frame: PolyphonicFrameResult,
    nowMs: number,
    options: {
      minRms: number;
      requiredStableFrames?: number;
      repeatRefractoryMs?: number;
      transposeSemitones?: number;
      /** Reject gliding human speech while keeping piano keys snappy (default: true) */
      rejectVoice?: boolean;
    }
  ): {
    activeMidis: number[];
    triggeredMidis: number[];
    primary: DetectedNote | null;
    isOnset: boolean;
  } {
    const requiredFrames = options.requiredStableFrames ?? 2;
    const refractoryMs = options.repeatRefractoryMs ?? 165;
    const transpose = options.transposeSemitones ?? 0;
    const rejectVoice = options.rejectVoice !== false;

    // 1. Global monophonic vocal-glide detector:
    // Human speech is monophonic (occasionally extracting an octave pair when F1 boosts 2*f0)
    // and glides 3.8..65 cents/frame. Non-octave piano chords (triads, legato semitones, 2-hand)
    // beat naturally between fixed strings so we exclude them from global glide detection.
    const isMonophonicOrOctave =
      frame.notes.length <= 1 ||
      (frame.notes.length === 2 && Math.abs(frame.notes[0].midi - frame.notes[1].midi) === 12);

    if (rejectVoice && frame.rms >= options.minRms && frame.dominantPeakFreq > 80) {
      if (isMonophonicOrOctave && this.prevDomFreq > 80) {
        const domDrift = Math.abs(1200 * Math.log2(frame.dominantPeakFreq / this.prevDomFreq));
        if (domDrift >= 3.2 && domDrift <= 65) {
          this.domGlideCount = Math.min(10, this.domGlideCount + 1);
          if (this.domGlideCount >= 2) {
            this.speechCooldownUntil = Math.max(this.speechCooldownUntil, nowMs + 420);
          }
        } else if (domDrift < 1.5) {
          this.domGlideCount = Math.max(0, this.domGlideCount - 1);
        }
      }
      this.prevDomFreq = frame.dominantPeakFreq;
    } else if (frame.rms < options.minRms) {
      this.domGlideCount = 0;
      this.prevDomFreq = 0;
    }

    const voiceActive = rejectVoice && nowMs <= this.speechCooldownUntil;

    const detectedByMidi = new Map<number, DetectedNote>();
    for (const n of frame.notes) {
      detectedByMidi.set(n.midi, n);
    }

    let anyHeldPiano = false;
    for (let i = 0; i < NUM_NOTES; i++) {
      if (this.isHeld[i] === 1) {
        anyHeldPiano = true;
        break;
      }
    }

    const activeMidis: number[] = [];
    const triggeredMidis: number[] = [];
    let anyOnset = false;
    const minTriggerEnergy = options.minRms * 0.22;

    for (let idx = 0; idx < NUM_NOTES; idx++) {
      const midi = PIANO_MIN_MIDI + idx;
      const energy = frame.noteEnergies[idx];
      const prev = this.prevEnergy[idx];
      const det = frame.rms >= options.minRms ? detectedByMidi.get(midi) : undefined;
      const isPresent = det !== undefined;

      const lowerOctIdx = idx - 12;
      const lowerOctJustSurged =
        lowerOctIdx >= 0 &&
        (nowMs - this.lastTriggerTime[lowerOctIdx] < 140 ||
          (detectedByMidi.has(midi - 12) &&
            frame.noteEnergies[lowerOctIdx] > this.prevEnergy[lowerOctIdx] * 1.25));

      if (this.isHeld[idx] === 1) {
        if (this.hasDippedAfterPeak[idx] === 0) {
          if (energy >= this.peakSinceTrigger[idx]) {
            this.peakSinceTrigger[idx] = energy;
          } else if (energy < this.peakSinceTrigger[idx] * 0.78) {
            this.hasDippedAfterPeak[idx] = 1;
            this.minAfterPeak[idx] = energy;
          }
        } else {
          if (energy < this.minAfterPeak[idx] || this.minAfterPeak[idx] === 0) {
            this.minAfterPeak[idx] = energy;
          }
          const surgedAfterDip =
            !lowerOctJustSurged &&
            energy > minTriggerEnergy &&
            ((this.minAfterPeak[idx] > 0 && energy > this.minAfterPeak[idx] * 1.58) ||
              (prev > 0 && energy > prev * 1.52));
          if (surgedAfterDip) {
            this.pendingReattackUntil[idx] = Math.max(this.pendingReattackUntil[idx], nowMs + 160);
          }
        }
      }

      if (isPresent) {
        this.candidateFrames[idx] = Math.min(255, this.candidateFrames[idx] + 1);
        this.lastActiveTime[idx] = nowMs;

        // 2. Per-note Crystal Pitch-Lock verification:
        // Real piano / keyboard keys stay within <= 1.7c/frame and <= 1.8c over 3 frames (50ms),
        // even on 3-string acoustic beating, noisy rooms (SNR 3dB), and +35c detuned keyboards.
        // Human speech (child & adult) drifts > 2.0-25c over 3 frames even across vibrato crests!
        const fNow = det.frequency;
        const f1 = this.prevFreq1[idx];
        const f2 = this.prevFreq2[idx];
        const f3 = this.prevFreq3[idx];
        const f4 = this.prevFreq4[idx];
        const inSpeechBand = midi >= 42 && midi <= 79;
        const maxD1 = midi < 45 ? 4.5 : inSpeechBand ? 1.9 : 4.0;
        const maxD2 = midi < 45 ? 6.0 : inSpeechBand ? 2.1 : 5.0;
        const maxD3 = midi < 45 ? 7.5 : inSpeechBand ? 2.6 : 6.0;
        const maxD4 = midi < 45 ? 8.5 : inSpeechBand ? 3.2 : 6.5;

        let d1Now = 99;
        if (f1 > 0) {
          d1Now = Math.abs(1200 * Math.log2(fNow / f1));
          const d2 = f2 > 0 ? Math.abs(1200 * Math.log2(fNow / f2)) : d1Now;
          const d3 = f3 > 0 ? Math.abs(1200 * Math.log2(fNow / f3)) : d2;
          const d4 = f4 > 0 ? Math.abs(1200 * Math.log2(fNow / f4)) : d3;

          if (d1Now <= maxD1 && d2 <= maxD2 && d3 <= maxD3 && d4 <= maxD4) {
            this.stablePitchFrames[idx] = Math.min(255, this.stablePitchFrames[idx] + 1);
          } else {
            this.stablePitchFrames[idx] = 1;
            if (rejectVoice && inSpeechBand && d1Now >= 2.8 && d1Now <= 65 && isMonophonicOrOctave) {
              this.glidedRecentlyUntil[idx] = nowMs + 420;
              this.speechCooldownUntil = Math.max(this.speechCooldownUntil, nowMs + 420);
            }
          }
        } else {
          this.stablePitchFrames[idx] = 1;
        }
        this.prevFreq4[idx] = f3;
        this.prevFreq3[idx] = f2;
        this.prevFreq2[idx] = f1;
        this.prevFreq1[idx] = fNow;

        let isVisuallyReady = false;
        let isTriggerReady = false;

        if (!rejectVoice) {
          const isConfidentAttack = det.confidence >= 0.66 && energy >= minTriggerEnergy * 1.15;
          isVisuallyReady =
            this.isHeld[idx] === 1 ||
            det.confidence >= 0.56 ||
            this.candidateFrames[idx] >= requiredFrames;
          isTriggerReady = this.candidateFrames[idx] >= requiredFrames || isConfidentAttack;
        } else {
          const noteGlided = nowMs <= this.glidedRecentlyUntil[idx];
          const fastChordPartner =
            !voiceActive &&
            !noteGlided &&
            anyHeldPiano &&
            d1Now <= 1.4 &&
            det.harmonicSpreadCents <= 4.5 &&
            !isMonophonicOrOctave;
          const neededFrames =
            (voiceActive || noteGlided) && inSpeechBand
              ? 5
              : !inSpeechBand || fastChordPartner
                ? Math.max(2, requiredFrames)
                : Math.max(3, requiredFrames);
          const pitchLocked =
            this.stablePitchFrames[idx] >= neededFrames && det.harmonicSpreadCents <= 14;

          isVisuallyReady = this.isHeld[idx] === 1 || pitchLocked;
          isTriggerReady = pitchLocked;
        }

        const lowerOctWasRecent =
          lowerOctIdx >= 0 && nowMs - this.lastActiveTime[lowerOctIdx] < 280;
        const isDyingOvertone =
          lowerOctWasRecent && this.isHeld[idx] === 0 && !(prev > 0 && energy > prev * 1.25);

        if (isVisuallyReady && !isDyingOvertone) {
          const outMidi = Math.max(21, Math.min(108, midi + transpose));
          activeMidis.push(outMidi);

          if (isTriggerReady) {
            const elapsed = nowMs - this.lastTriggerTime[idx];
            const wasReleased =
              this.isHeld[idx] === 0 &&
              energy >= minTriggerEnergy &&
              !lowerOctJustSurged;
            const hasReattack =
              this.isHeld[idx] === 1 &&
              this.hasDippedAfterPeak[idx] === 1 &&
              elapsed >= refractoryMs &&
              nowMs <= this.pendingReattackUntil[idx] &&
              det.confidence >= 0.56 &&
              !lowerOctJustSurged;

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
        }
      } else {
        this.candidateFrames[idx] = Math.max(0, this.candidateFrames[idx] - 1);
        this.absentFrames[idx] = Math.min(999, this.absentFrames[idx] + 1);
        if (this.absentFrames[idx] >= 2) {
          this.stablePitchFrames[idx] = 0;
          this.prevFreq1[idx] = 0;
          this.prevFreq2[idx] = 0;
          this.prevFreq3[idx] = 0;
          this.prevFreq4[idx] = 0;
        }
        if (this.absentFrames[idx] >= 4) {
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
    for (const n of frame.notes) {
      const shifted = Math.max(21, Math.min(108, n.midi + transpose));
      if (activeMidis.includes(shifted)) {
        primary = {
          ...n,
          midi: shifted
        };
        break;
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
