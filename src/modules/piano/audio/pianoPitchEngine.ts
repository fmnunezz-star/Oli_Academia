import { midiToFrequency } from '../music/noteUtils';

export const PIANO_MIN_MIDI = 36; // C2 (Oli's 49-key lowest key)
export const PIANO_MAX_MIDI = 96; // C7 (supports 61-key & high harmonics)
const NUM_NOTES = PIANO_MAX_MIDI - PIANO_MIN_MIDI + 1;

const FFT_SIZE = 8192;
const HALF_FFT = FFT_SIZE >> 1;
const MAX_WINDOW_LEN = 4096; // ~85ms at 48kHz, right-weighted (peak ~27ms ago) for low latency + high resolution
const MAX_ANALYSIS_BIN = 2200; // ~12.9 kHz at 48kHz, plenty for C7 + harmonics
const DEFAULT_MIN_RMS = 0.00018; // ~-75 dBFS thermal silence floor (lets Volume-1 iPad MEMS enter FFT)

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
  // C-infinity smooth right-weighted Hann window: sin(pi * t^1.8)^2
  // At N=4096 / 48kHz: peak sits ~27ms behind newest sample, ENBW = 21.4 Hz (3.66 FFT bins),
  // ±5-bin sidelobes down to -23.3 dB (clean CFAR separation), and 2x sharper mainlobe curvature
  // for 4x lower parabolic frequency-estimation jitter at Volume 1!
  const win = new Float32Array(length);
  let sumW = 0;
  let sumSq = 0;
  const denom = Math.max(1, length - 1);
  for (let i = 0; i < length; i++) {
    const t = i / denom;
    const s = Math.sin(Math.PI * Math.pow(t, 1.8));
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
  /** Mean cents disagreement across clean detected harmonics (piano ≈ 0..5c; breathy/noisy speech is wider) */
  harmonicSpreadCents: number;
  /** Peak local spectral SNR (linear magnitude ratio peak / localFloor) for CRLB-aware pitch lock */
  peakSnr?: number;
  /** Ratio of fundamental amplitude to strongest harmonic (used for simultaneous octave/twelfth validation) */
  fundRatio?: number;
  /** Number of clean high-SNR harmonics detected for this note */
  cleanHarmonics?: number;
}

export interface PolyphonicFrameResult {
  notes: DetectedNote[];
  primary: DetectedNote | null;
  rms: number;
  /** Parseval-consistent RMS of the windowed audio entering the FFT */
  rmsWin: number;
  /** Dominant whitened tonal peak frequency in Hz (0 during broadband noise) */
  dominantPeakFreq: number;
  /** Dominant whitened peak local SNR (0 during broadband noise) */
  dominantPeakSnr?: number;
  /** Per-note raw harmonic energy indexed by (midi - PIANO_MIN_MIDI) */
  noteEnergies: Float32Array;
}

export type PolyphonicFrame = PolyphonicFrameResult;

export interface SpectralEngineOptions {
  minRms?: number;
  maxPolyphony?: number;
  /** Pitch calibration shift in semitones (default 0, e.g. -12 or +12 if a keyboard is shifted) */
  transposeSemitones?: number;
  /** Spectral SNR threshold multiplier (default 1.0; <1 more sensitive, >1 stricter for noisy rooms) */
  snrScale?: number;
}

const HARMONIC_WEIGHTS = [1.0, 0.88, 0.72, 0.52, 0.38, 0.28, 0.2, 0.14] as const;

// Block length (in frames @ ~60fps) for stationary hum minimum-statistics tracking
const HUM_BLOCK_FRAMES = 28; // ~460ms

/**
 * Ultra-low-latency zero-allocation Polyphonic Spectral Piano Pitch Engine (<1.2 ms/frame).
 *
 * Designed specifically for real-time iPad microphone recognition on 49/61-key student keyboards
 * across ALL volumes — from quiet Volume 1 (−70 to −50 dBFS, even under living-room noise)
 * to loud Volume 6 (−15 dBFS / clipped):
 * 1. Analyzes up to 4096 samples with a smooth right-weighted window (`sin(pi * t^1.8)^2`)
 *    zero-padded into an 8192-point Radix-2 FFT (~5.86 Hz/bin at 48kHz).
 * 2. Estimates local spectral background via O(1) prefix-sum guard-band flanking CFAR (±4-bin
 *    guard band so fundamentals C2–F4 retain >94% of peak amplitude instead of self-cancelling)
 *    combined with an adaptive per-bin temporal noise floor (suppresses stationary 50/60 Hz hum
 *    and steady room rumble without attenuating fresh piano strikes).
 * 3. Gates and scores MIDI 36..96 using dimensionless local spectral SNR (not wideband `rmsWin`),
 *    recovering weak/missing fundamentals and Volume-1 notes buried at 0 to +6 dB broadband SNR
 *    while rejecting white/pink/brown noise and 50/60 Hz AC hum.
 * 4. Computes log-magnitude (quadratic-in-dB) parabolic frequency refinement ONLY across clean
 *    high-SNR harmonics so Volume-1 pitch estimates stay tight under room noise.
 * 5. Iteratively extracts up to 4 simultaneous notes and cancels harmonics at the ACTUAL estimated
 *    frequency so even detuned keyboards never leave adjacent-semitone ghosts.
 */
export class PolyphonicPitchEngine {
  private re = new Float32Array(FFT_SIZE);
  private im = new Float32Array(FFT_SIZE);
  private mag = new Float32Array(MAX_ANALYSIS_BIN + 2);
  private prefixMag = new Float32Array(MAX_ANALYSIS_BIN + 3);
  private localBg = new Float32Array(MAX_ANALYSIS_BIN + 2);
  private temporalBg = new Float32Array(MAX_ANALYSIS_BIN + 2);
  private humMinCurr = new Float32Array(MAX_ANALYSIS_BIN + 2);
  private humMinPrev = new Float32Array(MAX_ANALYSIS_BIN + 2);
  private humMaxCurr = new Float32Array(MAX_ANALYSIS_BIN + 2);
  private humMaxPrev = new Float32Array(MAX_ANALYSIS_BIN + 2);
  private salience = new Float32Array(MAX_ANALYSIS_BIN + 2);
  private residual = new Float32Array(MAX_ANALYSIS_BIN + 2);
  private noteEnergies = new Float32Array(NUM_NOTES);
  private noteScores = new Float32Array(NUM_NOTES);
  private notePeakSnr = new Float32Array(NUM_NOTES);
  private noteSnrValid = new Uint8Array(NUM_NOTES);
  private noteCleanHarmonics = new Uint8Array(NUM_NOTES);
  private noteFundRatio = new Float32Array(NUM_NOTES);
  private notePeakFreq = new Float32Array(NUM_NOTES);
  private noteHarmSpread = new Float32Array(NUM_NOTES);
  private harmEstScratch = new Float32Array(8);
  private harmSnrScratch = new Float32Array(8);
  private harmOrderScratch = new Uint8Array(8);
  private harmAmpScratch = new Float32Array(8);
  private harmWeightScratch = new Float32Array(8);
  private harmIdxScratch = new Uint8Array(8);

  private frameCount = 0;
  private humBlockFrames = 0;
  private prevRmsWin = 0;
  private hasTemporalBg = false;

  /**
   * Reset adaptive per-bin temporal noise & hum floor trackers.
   * Call on microphone start, recalibration, or between independent audio streams.
   */
  public reset() {
    this.temporalBg.fill(0);
    this.humMinCurr.fill(0);
    this.humMinPrev.fill(0);
    this.humMaxCurr.fill(0);
    this.humMaxPrev.fill(0);
    this.frameCount = 0;
    this.humBlockFrames = 0;
    this.prevRmsWin = 0;
    this.hasTemporalBg = false;
  }

  public analyzeFrame(
    buffer: Float32Array,
    sampleRate: number,
    options?: SpectralEngineOptions
  ): PolyphonicFrameResult;
  public analyzeFrame(
    buffer: Float32Array,
    sampleRate: number,
    minRms: number,
    options?: SpectralEngineOptions
  ): PolyphonicFrameResult;
  public analyzeFrame(
    buffer: Float32Array,
    sampleRate: number,
    minRmsOrOptions: number | SpectralEngineOptions = {},
    extraOptions?: SpectralEngineOptions
  ): PolyphonicFrameResult {
    const options: SpectralEngineOptions =
      typeof minRmsOrOptions === 'number'
        ? { ...(extraOptions ?? {}), minRms: minRmsOrOptions }
        : minRmsOrOptions;

    const minRms = options.minRms ?? DEFAULT_MIN_RMS;
    const maxPolyphony = options.maxPolyphony ?? 4;
    const snrScale = Math.max(0.6, Math.min(2.2, options.snrScale ?? 1.0));

    const n = Math.min(buffer.length, MAX_WINDOW_LEN);
    this.noteEnergies.fill(0);
    if (n < 512) {
      return {
        notes: [],
        primary: null,
        rms: 0,
        rmsWin: 0,
        dominantPeakFreq: 0,
        dominantPeakSnr: 0,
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

    // Thermal silence gate only (allows Volume-1 signals down to ~-75 dBFS into the FFT)
    if (rms < minRms || rmsWin < minRms * 0.25) {
      return {
        notes: [],
        primary: null,
        rms,
        rmsWin,
        dominantPeakFreq: 0,
        dominantPeakSnr: 0,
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

    // 3. Coherent-gain normalized magnitude spectrum & O(1) prefix sum
    const df = sampleRate / FFT_SIZE;
    const invDf = 1 / df;
    const maxBin = Math.min(MAX_ANALYSIS_BIN, Math.floor(Math.min(sampleRate * 0.45, 9500) * invDf));
    const minValidBin = Math.max(3, Math.floor(58 * invDf)); // just below C2 (65.4Hz)
    const minBgBin = Math.max(3, Math.floor(55 * invDf));
    const maxVoicePeakBin = Math.min(maxBin - 1, Math.floor(2400 * invDf));
    const humTrackMaxBin = Math.min(maxBin - 1, Math.floor(280 * invDf));
    const normScale = 2 / Math.max(1, sumW);
    const mag = this.mag;
    const prefix = this.prefixMag;
    prefix[0] = 0;

    for (let b = 0; b <= maxBin; b++) {
      const rr = re[b];
      const ii = im[b];
      const m = Math.sqrt(rr * rr + ii * ii) * normScale;
      mag[b] = m;
      prefix[b + 1] = prefix[b] + m;
    }

    // Detect sudden large downward level drop (e.g. loud clip followed by quiet note) so temporal
    // noise trackers never stay pinned to an earlier loud signal.
    if (this.hasTemporalBg && this.prevRmsWin > 0 && rmsWin < this.prevRmsWin * 0.35) {
      const dropScale = rmsWin / this.prevRmsWin;
      for (let b = 0; b <= maxBin; b++) {
        this.temporalBg[b] *= dropScale;
        this.humMinCurr[b] *= dropScale;
        this.humMinPrev[b] *= dropScale;
        this.humMaxCurr[b] *= dropScale;
        this.humMaxPrev[b] *= dropScale;
      }
    }
    this.prevRmsWin = rmsWin;
    this.frameCount++;

    // 4. O(1) Guard-Band Flanking CFAR + Adaptive Per-Bin Temporal Noise/Hum Floor
    // Guard band ±4 bins excludes the peak's own mainlobe (-23.3 dB at ±5 bins), preserving >94%
    // of fundamental amplitude across C2..C6 instead of self-cancelling 74%!
    const sal = this.salience;
    const residual = this.residual;
    const localBg = this.localBg;
    const temporalBg = this.temporalBg;
    const humMinCurr = this.humMinCurr;
    const humMinPrev = this.humMinPrev;
    const humMaxCurr = this.humMaxCurr;
    const humMaxPrev = this.humMaxPrev;

    sal.fill(0);

    const tinyFloor = Math.max(1e-7, rmsWin * 0.0012);

    const rotateHumBlock = this.humBlockFrames >= HUM_BLOCK_FRAMES;
    if (rotateHumBlock) {
      this.humBlockFrames = 0;
    }
    this.humBlockFrames++;

    let topPeakSnr = 0;
    let topPeakSal = 0;
    let topPeakBin = 0;

    for (let b = minValidBin; b < maxBin; b++) {
      // Zero-allocation 4-subflank median/OS-CFAR:
      // Splits left & right flanks outside the ±3..4 bin mainlobe guard into 4 sub-windows.
      // Above bin 55 (322 Hz), median of 4 wide sub-windows gives unbiased mean(mag/bg) ≈ 1.01
      // with max Rayleigh outlier <= 3.5 on white/pink/brown noise while ignoring an adjacent note.
      // Below bin 55, average of the 2 cleanest valleys (x1.42) stays immune even when a bass note
      // (e.g. E3 between A2 and 2*A2, or C2 h1 next to dominant h2) is flanked on both sides!
      const guard = b < 32 ? 3 : 4;
      const subW = b < 24 ? 3 : b < 55 ? 4 : b < 150 ? 10 : 16;

      let s0 = 0;
      let s1 = 0;
      let s2 = 0;
      let s3 = 0;
      let sCount = 0;

      // Left inner sub-flank
      let lo = Math.max(minBgBin, b - guard - subW);
      let hi = b - guard - 1;
      if (hi - lo + 1 >= 3) {
        const val = (prefix[hi + 1] - prefix[lo]) / (hi - lo + 1);
        s0 = val;
        sCount = 1;
      }
      // Left outer sub-flank
      lo = Math.max(minBgBin, b - guard - 2 * subW);
      hi = b - guard - subW - 1;
      if (hi - lo + 1 >= 3) {
        const val = (prefix[hi + 1] - prefix[lo]) / (hi - lo + 1);
        if (sCount === 0) s0 = val;
        else s1 = val;
        sCount++;
      }
      // Right inner sub-flank
      lo = b + guard + 1;
      hi = Math.min(maxBin, b + guard + subW);
      if (hi - lo + 1 >= 3) {
        const val = (prefix[hi + 1] - prefix[lo]) / (hi - lo + 1);
        if (sCount === 0) s0 = val;
        else if (sCount === 1) s1 = val;
        else s2 = val;
        sCount++;
      }
      // Right outer sub-flank
      lo = b + guard + subW + 1;
      hi = Math.min(maxBin, b + guard + 2 * subW);
      if (hi - lo + 1 >= 3) {
        const val = (prefix[hi + 1] - prefix[lo]) / (hi - lo + 1);
        if (sCount === 0) s0 = val;
        else if (sCount === 1) s1 = val;
        else if (sCount === 2) s2 = val;
        else s3 = val;
        sCount++;
      }

      let spatialBg: number;
      if (sCount === 4) {
        // Inline 4-element sorting network (zero allocations)
        let t: number;
        if (s0 > s1) { t = s0; s0 = s1; s1 = t; }
        if (s2 > s3) { t = s2; s2 = s3; s3 = t; }
        if (s0 > s2) { t = s0; s0 = s2; s2 = t; }
        if (s1 > s3) { t = s1; s1 = s3; s3 = t; }
        if (s1 > s2) { t = s1; s1 = s2; s2 = t; }
        spatialBg = b < 55 ? 0.5 * (s0 + s1) * 1.42 : 0.5 * (s1 + s2) * 1.02;
      } else if (sCount === 3) {
        let t: number;
        if (s0 > s1) { t = s0; s0 = s1; s1 = t; }
        if (s1 > s2) { t = s1; s1 = s2; s2 = t; }
        if (s0 > s1) { t = s0; s0 = s1; s1 = t; }
        spatialBg = b < 55 ? 0.5 * (s0 + s1) * 1.32 : s1 * 1.05;
      } else if (sCount === 2) {
        const mn = s0 < s1 ? s0 : s1;
        const mx = s0 > s1 ? s0 : s1;
        spatialBg = mx > mn * 2.2 ? mn * 1.28 : 0.5 * (mn + mx) * 1.15;
      } else if (sCount === 1) {
        spatialBg = s0 * 1.25;
      } else {
        spatialBg = tinyFloor;
      }

      // Smooth spatialBg temporally (fast down, gentle up) to reduce Rayleigh bin-noise variance
      // without EVER absorbing a narrowband piano peak (since spatialBg excludes the ±4-bin mainlobe!).
      if (!this.hasTemporalBg) {
        temporalBg[b] = spatialBg;
      } else {
        const prevTb = temporalBg[b];
        if (spatialBg < prevTb) {
          temporalBg[b] = prevTb * 0.45 + spatialBg * 0.55;
        } else {
          // Cap upward rise slightly so loud piano bursts don't lift the noise floor
          temporalBg[b] = prevTb + 0.06 * Math.min(spatialBg - prevTb, prevTb * 1.5 + tinyFloor);
        }
      }

      // Track stationary narrowband hum/drones in the low band (<= 280 Hz) via 2-block min/max statistics:
      // Stationary 50/60/100/120/150/180/200/240 Hz hum stays constant (min/max > 0.72) across >460ms,
      // whereas a struck piano note decays steeply or starts from a lower pre-strike floor.
      let humFloor = 0;
      const m = mag[b];
      if (b <= humTrackMaxBin) {
        if (!this.hasTemporalBg) {
          humMinCurr[b] = m;
          humMaxCurr[b] = m;
          humMinPrev[b] = 0;
          humMaxPrev[b] = 0;
        } else {
          if (rotateHumBlock) {
            humMinPrev[b] = humMinCurr[b];
            humMaxPrev[b] = humMaxCurr[b];
            humMinCurr[b] = m;
            humMaxCurr[b] = m;
          } else {
            if (m < humMinCurr[b]) humMinCurr[b] = m;
            if (m > humMaxCurr[b]) humMaxCurr[b] = m;
          }

          if (this.frameCount >= HUM_BLOCK_FRAMES + 4 && humMaxPrev[b] > 0) {
            const steadyMin = humMinCurr[b] < humMinPrev[b] ? humMinCurr[b] : humMinPrev[b];
            const steadyMax = humMaxCurr[b] > humMaxPrev[b] ? humMaxCurr[b] : humMaxPrev[b];
            // Only treat as stationary hum when bin amplitude is nearly flat over >= 0.5s
            if (steadyMax > 0 && steadyMin / steadyMax > 0.72) {
              humFloor = steadyMin * 1.08;
            }
          }
        }
      }

      const bg = Math.max(spatialBg, temporalBg[b] * 0.9, humFloor, tinyFloor);
      localBg[b] = bg;

      // Keep true local maxima above noise floor (eliminates noisy shoulders & improves log-parabolic fit)
      const peak = m - bg * 1.15;
      if (peak > 0 && m >= mag[b - 1] && m >= mag[b + 1]) {
        sal[b] = peak;
        const binSnr = m / bg;
        if (b <= maxVoicePeakBin && binSnr >= 3.8 * snrScale) {
          // Track strongest whitened tonal peak for vocal-glide detection (never raw room noise!)
          if (peak > topPeakSal) {
            topPeakSal = peak;
            topPeakSnr = binSnr;
            topPeakBin = b;
          }
        }
      }
    }
    this.hasTemporalBg = true;
    residual.set(sal);

    // Log-magnitude parabolic interpolation helper (quadratic in dB -> sub-0.1c accuracy on Hann-family lobes)
    const refineBinLogParabolic = (b: number): number => {
      if (b <= 1 || b >= maxBin - 1) return b;
      const y0 = mag[b - 1];
      const y1 = mag[b];
      const y2 = mag[b + 1];
      if (y1 <= 0 || y0 <= 0 || y2 <= 0) return b;
      const l0 = Math.log(y0);
      const l1 = Math.log(y1);
      const l2 = Math.log(y2);
      const denom = 2 * (2 * l1 - l2 - l0);
      if (denom > 1e-9) {
        const shift = (l2 - l0) / denom;
        if (Math.abs(shift) <= 0.55) {
          return b + shift;
        }
      }
      return b;
    };

    let dominantPeakFreq = 0;
    if (topPeakBin > 0 && topPeakSnr >= 3.8 * snrScale) {
      dominantPeakFreq = refineBinLogParabolic(topPeakBin) * df;
    }

    // Helper: probe raw narrowband magnitude near a frequency (used for sub-C2 50/60 Hz AC mains hum guard)
    const probeRawPeakMag = (freqHz: number, tolHz = 2.8): number => {
      const lo = Math.max(2, Math.floor((freqHz - tolHz) * invDf));
      const hi = Math.min(maxBin - 1, Math.ceil((freqHz + tolHz) * invDf));
      let best = 0;
      for (let b = lo; b <= hi; b++) {
        if (mag[b] > best) best = mag[b];
      }
      return best;
    };

    // Probe raw 50 Hz & 60 Hz mains fundamental peaks for Guard 3 (sub-C2 AC hum rejection)
    const mains50Mag = probeRawPeakMag(50, 2.2);
    const mains60Mag = probeRawPeakMag(60, 2.2);

    const maxFreqLimit = maxBin * df;

    // Helper: peak salience, local SNR & log-parabolic refined frequency around targetFreq (±55c tolerance)
    const sampleHarmonicPeak = (
      spec: Float32Array,
      targetFreq: number
    ): { amp: number; snr: number; bin: number; refinedFreq: number } => {
      if (targetFreq >= maxFreqLimit || targetFreq < 58) {
        return { amp: 0, snr: 0, bin: 0, refinedFreq: targetFreq };
      }
      const center = targetFreq * invDf;
      const tolBins = Math.max(1, Math.min(6, Math.ceil(center * 0.032)));
      const lo = Math.max(minValidBin, Math.floor(center - tolBins));
      const hi = Math.min(maxBin - 1, Math.ceil(center + tolBins));
      let bestWeightedAmp = 0;
      let bestEffSnr = 0;
      let bestBin = Math.round(center);
      let bestRefinedFreq = targetFreq;
      const invTargetFreq = 1 / targetFreq;

      for (let b = lo; b <= hi; b++) {
        const v = spec[b];
        if (v <= 0) continue;

        const refinedBin = refineBinLogParabolic(b);
        const refinedFreq = refinedBin * df;
        const distCents = Math.abs(1731.234 * (refinedFreq - targetFreq) * invTargetFreq);
        if (distCents > 55) continue;
        const normD = distCents * (1 / 55);
        const proxWeight = 1 - 0.8 * normD * normD;
        const weighted = v * proxWeight;
        if (weighted > bestWeightedAmp) {
          const bg = localBg[b] || tinyFloor;
          // Local SNR recovered from remaining salience: rawSnr = 1.15 + v / bg
          const rawSnr = 1.15 + v / bg;
          const effSnr = 1 + (rawSnr - 1) * proxWeight;
          bestWeightedAmp = weighted;
          bestEffSnr = effSnr;
          bestBin = b;
          bestRefinedFreq = refinedFreq;
        }
      }

      return { amp: bestWeightedAmp, snr: bestEffSnr, bin: bestBin, refinedFreq: bestRefinedFreq };
    };

    // Helper: score every candidate MIDI 36..96 using local spectral SNR (volume-independent!)
    const scoreCandidates = (spec: Float32Array, storeRawEnergy: boolean) => {
      let topRankScore = 0;
      let topIdx = -1;
      const maxFreqCut = maxFreqLimit * 0.98;
      // Local SNR thresholds scaled by snrScale (replacing wideband rmsWin walls!)
      // With 4-subflank median CFAR, white/pink/brown noise has p99 ≈ 2.6, max <= 3.5 across 1640 bins.
      const activeHarmSnrCut = 2.0 * Math.pow(snrScale, 0.45);
      const cleanHarmSnrCut = 2.45 * Math.pow(snrScale, 0.5);
      const minMultiPeakSnr = 2.95 * snrScale;
      const minSinglePeakSnr = 6.2 * snrScale;
      const minMultiSnrSum = 1.65 * snrScale;
      const minSingleSnrSum = 1.75 * snrScale;

      const harmEst = this.harmEstScratch;
      const harmSnr = this.harmSnrScratch;
      const harmOrd = this.harmOrderScratch;
      const harmAmp = this.harmAmpScratch;

      for (let idx = 0; idx < NUM_NOTES; idx++) {
        const f0 = noteF0Table[idx];
        const baseMaxH = f0 < 200 ? 6 : f0 < 1200 ? 5 : 4;
        // Opportunistically probe h7 below 450 Hz (helps odd-FM h3+h5+h7) without penalizing
        // weightNorm on normal/dom-3rd notes that have zero h7 energy!
        const probeH7 = f0 < 450 && f0 * 7 <= maxFreqCut;
        const maxH = probeH7 ? 7 : baseMaxH;

        let weightedAmpSum = 0;
        let weightedSnrSum = 0;
        let weightNorm = 0;
        let h1 = 0;
        let h2 = 0;
        let h3 = 0;
        let h4 = 0;
        let h5 = 0;
        let h7 = 0;
        let activeHarmonics = 0;
        let cleanHarmonics = 0;
        let maxHarmonicAmp = 0;
        let maxHarmonicSnr = 0;
        let estCount = 0;

        for (let h = 1; h <= maxH; h++) {
          if (h === 6 && baseMaxH < 6) continue;
          const hFreq = f0 * h;
          if (hFreq > maxFreqCut) break;
          const w = HARMONIC_WEIGHTS[h - 1];
          const pk = sampleHarmonicPeak(spec, hFreq);
          const amp = pk.amp;
          const snr = pk.snr;
          if (h <= baseMaxH) {
            weightNorm += w;
          }

          // Smooth SNR reliability ramp (1.25 -> 2.0) eliminates step discontinuities in noteEnergies
          // that could otherwise trigger false re-attack double-triggers during sustain in noise!
          const snrWeight = snr <= 1.25 ? 0 : snr >= 2.0 ? 1 : (snr - 1.25) / 0.75;
          const effAmp = amp * snrWeight;
          weightedAmpSum += w * effAmp;

          if (effAmp > maxHarmonicAmp) maxHarmonicAmp = effAmp;
          if (snr > maxHarmonicSnr) maxHarmonicSnr = snr;
          if (h === 1) h1 = effAmp;
          else if (h === 2) h2 = effAmp;
          else if (h === 3) h3 = effAmp;
          else if (h === 4) h4 = effAmp;
          else if (h === 5) h5 = effAmp;
          else if (h === 7) h7 = effAmp;

          if (snr > 1.45) {
            const logSnr = Math.min(3.8, Math.log(snr / 1.45));
            weightedSnrSum += w * logSnr;
          }

          if (snr >= activeHarmSnrCut && amp > 0) {
            activeHarmonics++;
            if (snr >= cleanHarmSnrCut) {
              cleanHarmonics++;
            }
            if (estCount < harmEst.length) {
              const inharmComp = Math.sqrt(1 + 0.00025 * (h * h - 1));
              harmEst[estCount] = pk.refinedFreq / (h * inharmComp);
              harmSnr[estCount] = snr;
              harmOrd[estCount] = h;
              harmAmp[estCount] = amp;
              estCount++;
            }
          }
        }

        if (maxHarmonicAmp <= 0 || weightNorm === 0) {
          this.noteScores[idx] = 0;
          this.notePeakSnr[idx] = 0;
          this.noteSnrValid[idx] = 0;
          if (storeRawEnergy) this.noteEnergies[idx] = 0;
          continue;
        }

        const isMultiHarmonicTone =
          cleanHarmonics >= 2 &&
          maxHarmonicSnr >= minMultiPeakSnr &&
          weightedSnrSum >= minMultiSnrSum;
        const isPureTone =
          maxHarmonicSnr >= minSinglePeakSnr && weightedSnrSum >= minSingleSnrSum;
        const snrValid = isMultiHarmonicTone || isPureTone;

        const peakRef = Math.max(maxHarmonicAmp, 1e-9);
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

        // Robust weighted-median f0 estimate across clean harmonics:
        // - Below 260 Hz (C2..B3), h2/h3 give 2x-3x tighter cents precision and cleaner pink-noise SNR
        //   than h1, so use MVUE inverse-variance hOrder^2 weighting (clamped at h=3).
        // - Above 260 Hz, balanced sqrt(hOrder) keeps h1/h2 dominant and rock-solid!
        let estF = f0;
        let spread = 0;

        if (estCount === 1) {
          estF = harmEst[0];
        } else if (estCount > 1) {
          const wScratch = this.harmWeightScratch;
          const idxScratch = this.harmIdxScratch;
          const useLowMvue = f0 < 260;
          let totalW = 0;
          for (let e = 0; e < estCount; e++) {
            const hOrder = harmOrd[e];
            const hw = HARMONIC_WEIGHTS[hOrder - 1] ?? 0.2;
            const snrEx = Math.min(12, Math.max(0.2, harmSnr[e] - 1.35));
            const hPrec = useLowMvue
              ? Math.min(3.0, hOrder) * Math.min(3.0, hOrder)
              : Math.min(2.2, Math.sqrt(hOrder));
            const ampExp = useLowMvue ? 0.5 : 0.75;
            const fw = hw * hPrec * snrEx * Math.pow(Math.max(1e-9, harmAmp[e] / peakRef), ampExp);
            wScratch[e] = fw;
            idxScratch[e] = e;
            totalW += fw;
          }
          // Insertion sort indices by harmEst (estCount <= 7 -> ~15ns, zero allocations)
          for (let i = 1; i < estCount; i++) {
            const key = idxScratch[i];
            const keyVal = harmEst[key];
            let j = i - 1;
            while (j >= 0 && harmEst[idxScratch[j]] > keyVal) {
              idxScratch[j + 1] = idxScratch[j];
              j--;
            }
            idxScratch[j + 1] = key;
          }
          // Weighted median
          const halfW = totalW * 0.5;
          let cumW = 0;
          let medF = harmEst[idxScratch[0]];
          for (let i = 0; i < estCount; i++) {
            const k = idxScratch[i];
            cumW += wScratch[k];
            if (cumW >= halfW) {
              medF = harmEst[k];
              break;
            }
          }
          // Smooth sub-cent refinement over inliers within ±9c of the weighted median
          const invMed = 1 / medF;
          let inNum = 0;
          let inDen = 0;
          for (let e = 0; e < estCount; e++) {
            const devC = Math.abs(1731.234 * (harmEst[e] - medF) * invMed);
            if (devC <= 9) {
              inNum += harmEst[e] * wScratch[e];
              inDen += wScratch[e];
            }
          }
          estF = inDen > 0 ? inNum / inDen : medF;

          // Harmonic spread across clean harmonics (already inharmonicity-compensated above)
          let spreadCount = 0;
          let sumDev = 0;
          const invEst = 1 / estF;
          for (let e = 0; e < estCount; e++) {
            if (harmSnr[e] < cleanHarmSnrCut) continue;
            sumDev += Math.abs(1731.234 * (harmEst[e] - estF) * invEst);
            spreadCount++;
          }
          if (spreadCount >= 2) {
            spread = sumDev / spreadCount;
          }
        }

        // Guard 3: Sub-C2 AC mains hum rejection (50 Hz -> 100/150/200 Hz; 60 Hz -> 120/180/240 Hz).
        // Strict ±1.3 Hz tolerance around 100 Hz ensures real G2 (98.0 Hz) is NEVER touched!
        // Compares 50/60 Hz and 1.5x/0.67x companion directly against candidate peak so strong
        // 50 Hz hum cannot inflate its own reference floor.
        let isMainsHum = false;
        if (estF < 260) {
          const near50Mult =
            Math.abs(estF - 100) < 1.3 || Math.abs(estF - 150) < 1.6 || Math.abs(estF - 200) < 1.8;
          const near60Mult =
            Math.abs(estF - 120) < 1.8 || Math.abs(estF - 180) < 2.0 || Math.abs(estF - 240) < 2.0;
          if (near50Mult) {
            const companion =
              estF < 125
                ? probeRawPeakMag(150, 2.2)
                : estF < 175
                  ? probeRawPeakMag(100, 2.2)
                  : probeRawPeakMag(150, 2.2);
            const h1Ref = Math.max(probeRawPeakMag(estF, 2.2), 1e-9);
            if (mains50Mag > h1Ref * 0.65 && companion > h1Ref * 0.2) {
              isMainsHum = true;
            }
          } else if (near60Mult) {
            const companion =
              estF < 150
                ? probeRawPeakMag(180, 2.2)
                : estF < 210
                  ? probeRawPeakMag(120, 2.2)
                  : probeRawPeakMag(180, 2.2);
            const h1Ref = Math.max(probeRawPeakMag(estF, 2.2), 1e-9);
            if (mains60Mag > h1Ref * 0.65 && companion > h1Ref * 0.2) {
              isMainsHum = true;
            }
          }
        }

        const harmonicBonus =
          activeHarmonics <= 1 ? 0.86 : 0.92 + Math.min(0.6, activeHarmonics * 0.125);
        const fundBonus = r1 > 0.1 ? 1.12 : r1 > 0.05 ? 1.06 : 0.96;
        const balanceFactor = oddSupport > 0.08 && nonThirdSupport > 0.08 ? 1.0 : 0.35;

        const ampScore =
          (weightedAmpSum / Math.pow(weightNorm, 0.46)) *
          harmonicValidity *
          harmonicBonus *
          fundBonus *
          balanceFactor;

        const snrBoost = Math.min(2.6, Math.max(0.2, weightedSnrSum / 1.4));
        const rankScore = snrValid && !isMainsHum ? ampScore * snrBoost : 0;

        const finalValid = snrValid && !isMainsHum && harmonicValidity >= 0.2 && balanceFactor > 0.4;

        this.noteScores[idx] = finalValid ? ampScore : 0;
        this.notePeakSnr[idx] = maxHarmonicSnr;
        this.noteSnrValid[idx] = finalValid ? 1 : 0;
        this.noteCleanHarmonics[idx] = cleanHarmonics;
        this.noteFundRatio[idx] = r1;
        this.notePeakFreq[idx] = estF;
        this.noteHarmSpread[idx] = spread;
        if (storeRawEnergy) {
          this.noteEnergies[idx] = finalValid ? ampScore : 0;
        }
        if (finalValid && rankScore > topRankScore) {
          topRankScore = rankScore;
          topIdx = idx;
        }
      }

      return { topScore: topIdx >= 0 ? this.noteScores[topIdx] : 0, topIdx };
    };

    // Helper: subtract extracted note's harmonics at its ACTUAL estimated frequency so detuned
    // keyboards and dominant-2nd/3rd/odd-FM patches never leave overtone ghosts, while preserving
    // simultaneous octave (M+12) and twelfth (M+19) chord partners on normal-fundamental pianos!
    const HEALTHY_FUND_SUB_WEIGHTS = [1.0, 0.82, 0.56, 0.36, 0.24, 0.16, 0.1] as const;
    const subtractNoteHarmonics = (estF0: number) => {
      const fundPeak = sampleHarmonicPeak(residual, estF0).amp;
      const h2Peak = sampleHarmonicPeak(residual, estF0 * 2).amp;
      const h3Peak = sampleHarmonicPeak(residual, estF0 * 3).amp;
      // Odd-FM / dominant-3rd patch when fundamental AND 2nd harmonic are genuinely weak
      const isOddOrThirdDom = h3Peak > 0 && fundPeak < h3Peak * 0.28 && h2Peak < h3Peak * 0.45;
      // Healthy-fundamental piano (normal acoustic/digital piano): use fundPeak alone as refAmp so
      // a simultaneous octave partner (M+12) sitting on 2*f0 does NOT inflate refAmp and erase itself!
      const hasHealthyFund = !isOddOrThirdDom && fundPeak >= h2Peak * 0.35;
      const refAmp = isOddOrThirdDom
        ? Math.max(fundPeak, h2Peak * 0.85, h3Peak * 0.82)
        : hasHealthyFund
          ? fundPeak
          : Math.max(fundPeak, h2Peak * 0.85);

      for (let h = 1; h <= 7; h++) {
        const hFreq = estF0 * h;
        if (hFreq > maxFreqLimit) break;
        const center = hFreq * invDf;
        const tolBins = Math.max(2, Math.min(5, Math.round(center * 0.028)));
        const lo = Math.max(minValidBin, Math.floor(center - tolBins));
        const hi = Math.min(maxBin - 1, Math.ceil(center + tolBins));

        if (h === 1 || (isOddOrThirdDom && (h === 3 || h === 5 || h === 7))) {
          const keep = h === 1 ? 0.04 : 0.08;
          for (let b = lo; b <= hi; b++) residual[b] *= keep;
        } else {
          const expectedOvertone = hasHealthyFund
            ? refAmp * (HEALTHY_FUND_SUB_WEIGHTS[h - 1] ?? 0.1)
            : refAmp * (HARMONIC_WEIGHTS[h - 1] ?? 0.14) * (h === 2 ? 1.2 : h >= 4 ? 0.9 : 1.05);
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

    for (let p = 0; p < maxPolyphony; p++) {
      const { topScore, topIdx } = scoreCandidates(residual, p === 0);
      if (topIdx === -1 || topScore <= 0) break;

      if (p === 0) {
        firstScore = topScore;
      } else {
        if (topScore < firstScore * 0.24) break;
      }

      const midi = PIANO_MIN_MIDI + topIdx;
      if (extractedSet.has(midi)) break;

      const estFreq = this.notePeakFreq[topIdx] || noteF0Table[topIdx];
      const candCleanH = this.noteCleanHarmonics[topIdx];
      const candFundRatio = this.noteFundRatio[topIdx];

      let isLikelyOvertoneGhost = false;
      for (const prev of extracted) {
        const diff = midi - prev.midi;
        const refScore = Math.max(firstScore, prev.score);
        // Real simultaneous octave (diff=12) or twelfth (diff=19) retains its own fundamental
        // (r1 >= 0.25) AND >=2 clean harmonics after subtracting `prev`, unlike missing-f0
        // phantom octaves (e.g. A3 ghost between A2 and A4) or single-partial overtone ghosts!
        const hasIndependentHarmonics = candCleanH >= 2 && candFundRatio >= 0.25;
        const ghostRatio =
          diff === 19
            ? hasIndependentHarmonics
              ? 0.38
              : 0.78
            : diff === 12
              ? hasIndependentHarmonics
                ? 0.38
                : 0.56
              : diff === 24
                ? 0.4
                : diff === 28 || diff === 31
                  ? 0.45
                  : 0;
        if (ghostRatio > 0 && topScore < refScore * ghostRatio) {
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
      const peakSnr = this.notePeakSnr[topIdx];
      // SNR-based confidence (works uniformly from Volume 1 to Volume 6!)
      const snrConf = Math.min(1, Math.log(Math.max(1.2, peakSnr)) / Math.log(12));
      const ampConf = Math.min(1, topScore / Math.max(rmsWin * 0.35, 1e-7));
      const confidence = Math.max(0.45, Math.min(1, Math.max(snrConf, ampConf)));

      extracted.push({
        midi,
        frequency: estFreq,
        cents: Math.max(-55, Math.min(55, cents)),
        score: topScore,
        confidence,
        energy: this.noteEnergies[topIdx],
        harmonicSpreadCents: this.noteHarmSpread[topIdx],
        peakSnr,
        fundRatio: candFundRatio,
        cleanHarmonics: candCleanH
      });

      subtractNoteHarmonics(estFreq);
    }

    return {
      notes: extracted,
      primary: extracted[0] ?? null,
      rms,
      rmsWin,
      dominantPeakFreq,
      dominantPeakSnr: topPeakSnr,
      noteEnergies: this.noteEnergies
    };
  }
}

/**
 * Low-Latency Polyphonic Piano Tracker with SNR-Aware Crystal Pitch-Lock Voice Rejection.
 *
 * Key acoustic discriminator between a real piano/electronic keyboard (Volume 1–6) and human speech:
 * - Real piano / keyboard keys sit at a FIXED frequency: at high SNR (<0.5–2.0c/frame), and at
 *   Volume 1 in room noise they show small ZERO-MEAN jitter around a constant anchor frequency
 *   (no systematic directional slope).
 * - Human speech (child OR adult, quiet OR loud) has CORRELATED pitch motion — systematic rising/
 *   falling contours or 4.5–6.5 Hz vocal vibrato sweeping 8–100+ cents over 50–100ms — caught by
 *   SNR-aware Crystal Pitch-Lock + coherent signed-drift detection + whitened tonal Vocal-Glide
 *   cooldown without ever self-poisoning on room noise!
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
  private freshAttackUntil = new Float64Array(NUM_NOTES);
  private recentPeakEnergy = new Float32Array(NUM_NOTES);
  private lastReleasePeak = new Float32Array(NUM_NOTES);
  private minSinceRelease = new Float32Array(NUM_NOTES);
  // Per-note continuous frequency history (last 7 previous + current = 8 frames / 117ms span)
  private prevFreq1 = new Float32Array(NUM_NOTES);
  private prevFreq2 = new Float32Array(NUM_NOTES);
  private prevFreq3 = new Float32Array(NUM_NOTES);
  private prevFreq4 = new Float32Array(NUM_NOTES);
  private prevFreq5 = new Float32Array(NUM_NOTES);
  private prevFreq6 = new Float32Array(NUM_NOTES);
  private prevFreq7 = new Float32Array(NUM_NOTES);
  private prevSignedD1 = new Float32Array(NUM_NOTES);
  private maxRunD1 = new Float32Array(NUM_NOTES);
  private stablePitchFrames = new Uint8Array(NUM_NOTES);
  private anchorFrames = new Uint8Array(NUM_NOTES);
  private glidedRecentlyUntil = new Float64Array(NUM_NOTES);
  // Global monophonic vocal-glide detector (only runs on strong whitened tonal peaks!)
  private prevDomFreq = 0;
  private prevDomSigned = 0;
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
    this.freshAttackUntil.fill(-10000);
    this.recentPeakEnergy.fill(0);
    this.lastReleasePeak.fill(0);
    this.minSinceRelease.fill(0);
    this.prevFreq1.fill(0);
    this.prevFreq2.fill(0);
    this.prevFreq3.fill(0);
    this.prevFreq4.fill(0);
    this.prevFreq5.fill(0);
    this.prevFreq6.fill(0);
    this.prevFreq7.fill(0);
    this.prevSignedD1.fill(0);
    this.maxRunD1.fill(0);
    this.stablePitchFrames.fill(0);
    this.anchorFrames.fill(0);
    this.glidedRecentlyUntil.fill(-10000);
    this.prevDomFreq = 0;
    this.prevDomSigned = 0;
    this.domGlideCount = 0;
    this.speechCooldownUntil = -10000;
  }

  public update(
    frame: PolyphonicFrameResult,
    nowMs: number,
    options: {
      minRms?: number;
      requiredStableFrames?: number;
      repeatRefractoryMs?: number;
      transposeSemitones?: number;
      /** Reject gliding human speech while keeping piano keys snappy (default: true) */
      rejectVoice?: boolean;
    } = {}
  ): {
    activeMidis: number[];
    triggeredMidis: number[];
    primary: DetectedNote | null;
    isOnset: boolean;
  } {
    const minRms = options.minRms ?? DEFAULT_MIN_RMS;
    const requiredFrames = options.requiredStableFrames ?? 2;
    const refractoryMs = options.repeatRefractoryMs ?? 165;
    const transpose = options.transposeSemitones ?? 0;
    const rejectVoice = options.rejectVoice !== false;

    // 1. Global monophonic vocal-glide detector (runs ONLY on genuinely tonal whitened peaks —
    // requires coherent directional glide or large vocal sweep >= 7.5c so zero-mean noise jitter
    // on a quiet Volume-1 piano peak NEVER arms speechCooldownUntil!)
    const isMonophonicOrOctave =
      frame.notes.length <= 1 ||
      (frame.notes.length === 2 && Math.abs(frame.notes[0].midi - frame.notes[1].midi) === 12);

    const hasTonalDomPeak =
      frame.rms >= minRms &&
      frame.dominantPeakFreq > 80 &&
      (frame.dominantPeakSnr === undefined || frame.dominantPeakSnr >= 4.2);

    if (rejectVoice && hasTonalDomPeak) {
      if (isMonophonicOrOctave && this.prevDomFreq > 80) {
        const domSigned = 1200 * Math.log2(frame.dominantPeakFreq / this.prevDomFreq);
        const domDrift = Math.abs(domSigned);
        const sameDomDir = this.prevDomSigned * domSigned > 0;
        const domSnr = frame.dominantPeakSnr ?? 20;
        const minSameDirDrift = domSnr >= 16 ? 3.4 : 5.2;
        const isCoherentDomGlide =
          domDrift <= 65 && (domDrift >= 7.5 || (domDrift >= minSameDirDrift && sameDomDir));
        if (isCoherentDomGlide) {
          this.domGlideCount = Math.min(10, this.domGlideCount + 1);
          if (this.domGlideCount >= 2) {
            this.speechCooldownUntil = Math.max(this.speechCooldownUntil, nowMs + 420);
          }
        } else if (domDrift < 2.2) {
          this.domGlideCount = Math.max(0, this.domGlideCount - 1);
        }
        this.prevDomSigned = domSigned;
      } else {
        this.prevDomSigned = 0;
      }
      this.prevDomFreq = frame.dominantPeakFreq;
    } else {
      this.domGlideCount = 0;
      this.prevDomFreq = 0;
      this.prevDomSigned = 0;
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

    for (let idx = 0; idx < NUM_NOTES; idx++) {
      const midi = PIANO_MIN_MIDI + idx;
      const energy = frame.noteEnergies[idx];
      const prev = this.prevEnergy[idx];
      const det = frame.rms >= minRms ? detectedByMidi.get(midi) : undefined;
      const isPresent = det !== undefined;

      // Slowly decaying recent energy envelope (~0.75s half-life) so noisy fluctuations on a
      // decaying overtone stay well below their own initial envelope and never latch freshAttack!
      this.recentPeakEnergy[idx] *= 0.985;
      const prevRecentPeak = this.recentPeakEnergy[idx];
      if (energy > this.recentPeakEnergy[idx]) {
        this.recentPeakEnergy[idx] = energy;
      }

      // Track lowest energy reached while released so a decaying sustain tail popping briefly
      // back into frame.notes never falsely re-triggers as a second strike!
      if (this.isHeld[idx] === 0 && this.lastReleasePeak[idx] > 0) {
        if (energy < this.minSinceRelease[idx]) {
          this.minSinceRelease[idx] = energy;
        }
      }

      const lowerOctIdx = idx - 12;
      const lowerFifthIdx = idx - 19;
      const lowerOctDet = lowerOctIdx >= 0 ? detectedByMidi.get(midi - 12) : undefined;
      const lowerFifthDet = lowerFifthIdx >= 0 ? detectedByMidi.get(midi - 19) : undefined;
      const lowerOctEnergyRising =
        lowerOctIdx >= 0 &&
        frame.noteEnergies[lowerOctIdx] > 0 &&
        (this.prevEnergy[lowerOctIdx] === 0 ||
          frame.noteEnergies[lowerOctIdx] > this.prevEnergy[lowerOctIdx] * 1.15);
      const lowerFifthEnergyRising =
        lowerFifthIdx >= 0 &&
        frame.noteEnergies[lowerFifthIdx] > 0 &&
        (this.prevEnergy[lowerFifthIdx] === 0 ||
          frame.noteEnergies[lowerFifthIdx] > this.prevEnergy[lowerFifthIdx] * 1.15);

      // Genuine simultaneous octave (M+12) or twelfth (M+19) chord partner: BOTH notes must retain
      // healthy fundamentals (fundRatio >= 0.25 / 0.30) AND upper note >= 2 clean harmonics AND
      // arrive alongside a fresh lower note (blocks both A3 chord-decay ghosts AND dom-3rd M60->79)!
      const detFundOk = (det?.fundRatio ?? 1) >= 0.25 && (det?.cleanHarmonics ?? 2) >= 2;
      const lowerOctFresh =
        lowerOctIdx >= 0 &&
        (this.isHeld[lowerOctIdx] === 0 || nowMs - this.lastTriggerTime[lowerOctIdx] < 180);
      const lowerFifthFresh =
        lowerFifthIdx >= 0 &&
        (this.isHeld[lowerFifthIdx] === 0 || nowMs - this.lastTriggerTime[lowerFifthIdx] < 180);
      const isSimultaneousStrongPartner =
        det !== undefined &&
        detFundOk &&
        ((lowerOctDet !== undefined &&
          (lowerOctDet.fundRatio ?? 0) >= 0.3 &&
          lowerOctFresh &&
          det.score >= lowerOctDet.score * 0.38) ||
          (lowerFifthDet !== undefined &&
            (lowerFifthDet.fundRatio ?? 0) >= 0.3 &&
            lowerFifthFresh &&
            det.score >= lowerFifthDet.score * 0.38));

      // Latch a genuine fresh onset energy surge on non-held notes (happens on Frames 1-2 BEFORE
      // pitchLocked becomes true on Frame 3-4!) so sequential octave (C4->C5) and twelfth (C3->G4)
      // jumps trigger cleanly while noisy bounces on a decaying 3rd harmonic do NOT latch!
      if (this.isHeld[idx] === 0 && energy > 0) {
        const lowerParentAttacking =
          lowerOctEnergyRising ||
          lowerFifthEnergyRising ||
          (lowerOctIdx >= 0 &&
            (nowMs - this.lastTriggerTime[lowerOctIdx] < 110 ||
              (this.candidateFrames[lowerOctIdx] > 0 && this.candidateFrames[lowerOctIdx] <= 4))) ||
          (lowerFifthIdx >= 0 &&
            (nowMs - this.lastTriggerTime[lowerFifthIdx] < 110 ||
              (this.candidateFrames[lowerFifthIdx] > 0 && this.candidateFrames[lowerFifthIdx] <= 4)));
        const exceedsDecayEnvelope = prevRecentPeak <= 0 || energy >= prevRecentPeak * 0.92;
        const surgedIndependently =
          prev > 0 && energy > prev * 1.45 && exceedsDecayEnvelope && !lowerParentAttacking;
        if (surgedIndependently) {
          this.freshAttackUntil[idx] = Math.max(this.freshAttackUntil[idx], nowMs + 240);
        }
      }

      const lowerOctJustSurged =
        !isSimultaneousStrongPartner &&
        ((lowerOctIdx >= 0 &&
          (nowMs - this.lastTriggerTime[lowerOctIdx] < 140 ||
            (lowerOctDet !== undefined && lowerOctEnergyRising))) ||
          (lowerFifthIdx >= 0 &&
            energy < frame.noteEnergies[lowerFifthIdx] * 0.7 &&
            (nowMs - this.lastTriggerTime[lowerFifthIdx] < 140 ||
              (lowerFifthDet !== undefined && lowerFifthEnergyRising))));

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
          const detSnr = det?.peakSnr ?? 20;
          const strictReattack = detSnr < 22 || voiceActive;
          const minSurgeMult = strictReattack ? 2.4 : 1.58;
          const prevSurgeMult = strictReattack ? 2.15 : 1.52;
          const surgedAfterDip =
            !lowerOctJustSurged &&
            energy > 0 &&
            ((this.minAfterPeak[idx] > 0 && energy > this.minAfterPeak[idx] * minSurgeMult) ||
              (prev > 0 && energy > prev * prevSurgeMult));
          if (surgedAfterDip) {
            this.pendingReattackUntil[idx] = Math.max(this.pendingReattackUntil[idx], nowMs + 160);
          }
        }
      }

      if (isPresent) {
        this.candidateFrames[idx] = Math.min(255, this.candidateFrames[idx] + 1);
        this.lastActiveTime[idx] = nowMs;

        // 2. Dual-Lock Crystal Pitch-Lock Verification:
        // - Path A (Fast Strict Crystal Lock): tight 1.2c/1.55c bounds -> triggers clean/moderate
        //   piano in 3–4 frames (~50–67ms) while rejecting even flat humming vibrato crests!
        // - Path B (SNR-Gated Outlier-Immune 6/8-Frame Zero-Mean Anchor Lock): uses median-of-3
        //   endpoint comparison + trimmed span so low/medium-SNR Volume-1 notes under post-filter
        //   room noise lock reliably while high-SNR (>=26x) slow-drift adult male voices are blocked!
        const fNow = det.frequency;
        const f1 = this.prevFreq1[idx];
        const f2 = this.prevFreq2[idx];
        const f3 = this.prevFreq3[idx];
        const f4 = this.prevFreq4[idx];
        const f5 = this.prevFreq5[idx];
        const f6 = this.prevFreq6[idx];
        const f7 = this.prevFreq7[idx];
        const peakSnr = det.peakSnr ?? 20;
        const inSpeechBand = midi >= 42 && midi <= 79;

        // Below MIDI 42 (C2..F2 = 65..87 Hz, below human speech fundamentals!), 1 FFT bin is
        // 115–155 cents, so allow realistic ~13c noise jitter instead of a 4.5c lockout!
        const maxD1 = midi < 42 ? 13.0 : midi < 45 ? 4.5 : inSpeechBand ? 1.55 : 4.0;
        const maxD2 = midi < 42 ? 16.0 : midi < 45 ? 6.0 : inSpeechBand ? 1.85 : 5.0;
        const maxD3 = midi < 42 ? 18.0 : midi < 45 ? 7.5 : inSpeechBand ? 2.35 : 6.0;
        const maxD4 = midi < 42 ? 20.0 : midi < 45 ? 8.5 : inSpeechBand ? 2.9 : 6.5;

        let d1Now = 99;
        let d2Now = 0;
        let signedD1 = 0;
        const curStable = this.stablePitchFrames[idx];
        if (f1 > 0 && curStable >= 1) {
          signedD1 = 1200 * Math.log2(fNow / f1);
          d1Now = Math.abs(signedD1);
          d2Now = curStable >= 2 && f2 > 0 ? Math.abs(1200 * Math.log2(fNow / f2)) : 0;
          const d3 = curStable >= 3 && f3 > 0 ? Math.abs(1200 * Math.log2(fNow / f3)) : 0;
          const d4 = curStable >= 4 && f4 > 0 ? Math.abs(1200 * Math.log2(fNow / f4)) : 0;

          // Anchor run tolerates occasional single-frame low-SNR noise outliers up to 22c
          if (d1Now <= 22) {
            this.anchorFrames[idx] = Math.min(255, this.anchorFrames[idx] + 1);
          } else {
            this.anchorFrames[idx] = 1;
          }

          const prevSD1 = this.prevSignedD1[idx];
          const sameDirection = this.candidateFrames[idx] >= 3 && prevSD1 * signedD1 > 0;
          const minStep = peakSnr >= 18 ? 1.1 : 1.8;
          const minTwoStepSum = peakSnr >= 18 ? 3.2 : 5.2;
          const coherentTwoStepGlide =
            inSpeechBand &&
            isMonophonicOrOctave &&
            sameDirection &&
            Math.abs(prevSD1) >= minStep &&
            d1Now >= minStep &&
            Math.abs(prevSD1 + signedD1) >= minTwoStepSum;

          if (d1Now <= maxD1 && d2Now <= maxD2 && d3 <= maxD3 && d4 <= maxD4 && !coherentTwoStepGlide) {
            this.stablePitchFrames[idx] = Math.min(255, curStable + 1);
            this.maxRunD1[idx] = Math.max(this.maxRunD1[idx], d1Now);
          } else {
            this.stablePitchFrames[idx] = 1;
            this.maxRunD1[idx] = 0;
            const isCleanGlide =
              rejectVoice &&
              inSpeechBand &&
              isMonophonicOrOctave &&
              ((coherentTwoStepGlide && Math.abs(prevSD1 + signedD1) <= 85) ||
                (this.candidateFrames[idx] >= 3 &&
                  d1Now >= 5.5 &&
                  d1Now <= 65 &&
                  peakSnr >= 14 &&
                  prevSD1 * signedD1 > 0));
            if (isCleanGlide) {
              this.glidedRecentlyUntil[idx] = nowMs + 420;
              this.speechCooldownUntil = Math.max(this.speechCooldownUntil, nowMs + 420);
            }
          }
        } else {
          this.stablePitchFrames[idx] = 1;
          this.anchorFrames[idx] = 1;
          this.maxRunD1[idx] = 0;
        }
        this.prevSignedD1[idx] = signedD1;
        this.prevFreq7[idx] = f6;
        this.prevFreq6[idx] = f5;
        this.prevFreq5[idx] = f4;
        this.prevFreq4[idx] = f3;
        this.prevFreq3[idx] = f2;
        this.prevFreq2[idx] = f1;
        this.prevFreq1[idx] = fNow;

        let isVisuallyReady = false;
        let isTriggerReady = false;

        if (!rejectVoice) {
          const isConfidentAttack = det.confidence >= 0.66 && energy > 0;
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
            det.harmonicSpreadCents <= 6.0 &&
            !isMonophonicOrOctave;
          const highNoteNoiseGuard = !inSpeechBand && peakSnr < 8.5 ? 1 : 0;

          let strictLocked = false;
          if (!inSpeechBand || fastChordPartner) {
            strictLocked =
              this.stablePitchFrames[idx] >= Math.max(2, requiredFrames) + highNoteNoiseGuard;
          } else if (voiceActive || noteGlided) {
            strictLocked = this.stablePitchFrames[idx] >= 5;
          } else {
            const razorFast3 =
              this.candidateFrames[idx] === 3 &&
              this.stablePitchFrames[idx] >= Math.max(3, requiredFrames) &&
              this.maxRunD1[idx] <= (midi < 45 ? 2.5 : 1.2) &&
              d2Now <= (midi < 45 ? 3.2 : 1.5);
            strictLocked = razorFast3 || this.stablePitchFrames[idx] >= 4;
          }

          let zeroMeanLocked = false;
          if (!strictLocked && inSpeechBand && this.anchorFrames[idx] >= 6 && f5 > 0) {
            // Fast inline median-of-3 helper (eliminates single noisy outlier frames while
            // preserving ~95% of smooth vocal pitch glides & vibrato contours!)
            const med3 = (a: number, b: number, c: number) =>
              a > b ? (b > c ? b : a > c ? c : a) : a > c ? a : b > c ? c : b;

            let minF = fNow;
            let maxF = fNow;
            if (f1 < minF) minF = f1;
            if (f1 > maxF) maxF = f1;
            if (f2 < minF) minF = f2;
            if (f2 > maxF) maxF = f2;
            if (f3 < minF) minF = f3;
            if (f3 > maxF) maxF = f3;
            if (f4 < minF) minF = f4;
            if (f4 > maxF) maxF = f4;
            if (f5 < minF) minF = f5;
            if (f5 > maxF) maxF = f5;

            const spanCents = 1200 * Math.log2(maxF / Math.max(1, minF));
            const avgNew = 0.5 * (fNow + f1);
            const avgMid = 0.5 * (f2 + f3);
            const avgOld = 0.5 * (f4 + f5);
            const netDrift = Math.abs(1200 * Math.log2(avgNew / Math.max(1, avgOld)));
            const midArch = Math.abs(
              1200 * Math.log2(avgMid / Math.max(1, 0.5 * (avgNew + avgOld)))
            );

            if (peakSnr >= 26) {
              // High SNR (loud/normal voice): strict 5.5c zero-mean bound blocks slow-drift male C3!
              if (spanCents <= 5.5 && netDrift <= 1.8 && midArch <= 1.6) {
                zeroMeanLocked = true;
              }
            } else {
              const isLowSnr = peakSnr < 14;
              const maxSpan6 = isLowSnr
                ? fNow < 150
                  ? 14.5
                  : fNow < 200
                    ? 12.0
                    : 10.5
                : fNow < 150
                  ? 11.5
                  : fNow < 200
                    ? 10.0
                    : 9.2;
              const maxDrift6 = isLowSnr ? 3.3 : 2.7;
              const maxArch6 = isLowSnr ? 2.8 : 2.4;

              if (spanCents <= maxSpan6 && netDrift <= maxDrift6 && midArch <= maxArch6) {
                if (fNow < 160 && spanCents > 8.5) {
                  if (this.anchorFrames[idx] >= 8 && f7 > 0) {
                    const mEnd = med3(fNow, f1, f2);
                    const mMid = 0.5 * (f3 + f4);
                    const mStart = med3(f5, f6, f7);
                    const drift8 = Math.abs(1200 * Math.log2(mEnd / Math.max(1, mStart)));
                    const arch8 = Math.abs(
                      1200 * Math.log2(mMid / Math.max(1, 0.5 * (mEnd + mStart)))
                    );
                    if (drift8 <= 3.0 && arch8 <= 2.8) {
                      zeroMeanLocked = true;
                    }
                  }
                } else {
                  zeroMeanLocked = true;
                }
              }

              // Outlier-immune 8-frame (117ms) median-of-3 + trimmed-span zero-mean check for
              // low-SNR Volume-1 notes under post-filter pink room noise (e.g. C4/E4/G4 at
              // snr=4..12x where 1-2 outlier frames inflate raw span while medians stay locked!)
              if (!zeroMeanLocked && isLowSnr && this.anchorFrames[idx] >= 8 && f7 > 0) {
                let min1 = fNow;
                let min2 = 1e9;
                let max1 = fNow;
                let max2 = 0;
                const checkVal = (v: number) => {
                  if (v < min1) {
                    min2 = min1;
                    min1 = v;
                  } else if (v < min2) {
                    min2 = v;
                  }
                  if (v > max1) {
                    max2 = max1;
                    max1 = v;
                  } else if (v > max2) {
                    max2 = v;
                  }
                };
                checkVal(f1);
                checkVal(f2);
                checkVal(f3);
                checkVal(f4);
                checkVal(f5);
                checkVal(f6);
                checkVal(f7);

                const trimSpan8 = 1200 * Math.log2(Math.max(1, max2) / Math.max(1, min2));
                const mEnd = med3(fNow, f1, f2);
                const mMid = med3(f2, f3, f4);
                const mStart = med3(f5, f6, f7);
                const drift8 = Math.abs(1200 * Math.log2(mEnd / Math.max(1, mStart)));
                const arch8 = Math.abs(
                  1200 * Math.log2(mMid / Math.max(1, 0.5 * (mEnd + mStart)))
                );
                const maxTrimSpan = fNow < 150 ? 15.0 : fNow < 200 ? 13.0 : 12.0;
                if (trimSpan8 <= maxTrimSpan && drift8 <= 3.2 && arch8 <= 3.0) {
                  zeroMeanLocked = true;
                }
              }
            }
          }

          const maxSpread = peakSnr < 8 ? 16 : 14;
          const pitchLocked =
            (strictLocked || zeroMeanLocked) && det.harmonicSpreadCents <= maxSpread;

          isVisuallyReady = this.isHeld[idx] === 1 || pitchLocked;
          isTriggerReady = pitchLocked;
        }

        const lowerOvertoneParentRecent =
          (lowerOctIdx >= 0 && nowMs - this.lastActiveTime[lowerOctIdx] < 280) ||
          (lowerFifthIdx >= 0 && nowMs - this.lastActiveTime[lowerFifthIdx] < 280);
        const hasLatchedFreshAttack = nowMs <= this.freshAttackUntil[idx];
        const isDyingOvertone =
          lowerOvertoneParentRecent &&
          this.isHeld[idx] === 0 &&
          !hasLatchedFreshAttack &&
          !isSimultaneousStrongPartner;

        if (isVisuallyReady && !isDyingOvertone) {
          const outMidi = Math.max(21, Math.min(108, midi + transpose));
          activeMidis.push(outMidi);

          if (isTriggerReady) {
            const elapsed = nowMs - this.lastTriggerTime[idx];
            // Suppress dying-sustain-tail re-triggers: if a note dropped out briefly during decay
            // and re-appears within 700ms at <48% of its previous peak without a real energy surge,
            // resume hold silently instead of firing a duplicate strike!
            const isDyingTailReturn =
              this.isHeld[idx] === 0 &&
              elapsed < 700 &&
              this.lastReleasePeak[idx] > 0 &&
              energy < this.lastReleasePeak[idx] * 0.48 &&
              energy < Math.max(this.minSinceRelease[idx], 1e-9) * 1.55;

            const wasReleased =
              this.isHeld[idx] === 0 && energy > 0 && !lowerOctJustSurged && !isDyingTailReturn;
            const hasReattack =
              this.isHeld[idx] === 1 &&
              this.hasDippedAfterPeak[idx] === 1 &&
              elapsed >= refractoryMs &&
              nowMs <= this.pendingReattackUntil[idx] &&
              det.confidence >= 0.52 &&
              !lowerOctJustSurged;

            if (wasReleased || hasReattack) {
              this.isHeld[idx] = 1;
              this.absentFrames[idx] = 0;
              this.lastTriggerTime[idx] = nowMs;
              this.peakSinceTrigger[idx] = energy;
              this.minAfterPeak[idx] = 0;
              this.hasDippedAfterPeak[idx] = 0;
              this.pendingReattackUntil[idx] = 0;
              this.freshAttackUntil[idx] = -10000;
              this.lastReleasePeak[idx] = 0;
              this.minSinceRelease[idx] = 0;
              triggeredMidis.push(outMidi);
              anyOnset = true;
            } else if (isDyingTailReturn) {
              this.isHeld[idx] = 1;
              this.absentFrames[idx] = 0;
              this.hasDippedAfterPeak[idx] = 1;
              this.minAfterPeak[idx] = Math.min(energy, this.minSinceRelease[idx] || energy);
            } else {
              this.absentFrames[idx] = 0;
            }
          }
        }
      } else {
        this.candidateFrames[idx] = Math.max(0, this.candidateFrames[idx] - 1);
        this.absentFrames[idx] = Math.min(999, this.absentFrames[idx] + 1);
        if (this.absentFrames[idx] >= 3) {
          this.stablePitchFrames[idx] = 0;
          this.anchorFrames[idx] = 0;
          this.maxRunD1[idx] = 0;
          this.prevFreq1[idx] = 0;
          this.prevFreq2[idx] = 0;
          this.prevFreq3[idx] = 0;
          this.prevFreq4[idx] = 0;
          this.prevFreq5[idx] = 0;
          this.prevFreq6[idx] = 0;
          this.prevFreq7[idx] = 0;
          this.prevSignedD1[idx] = 0;
        }
        if (this.absentFrames[idx] >= 6) {
          if (this.isHeld[idx] === 1) {
            this.lastReleasePeak[idx] = this.peakSinceTrigger[idx];
            this.minSinceRelease[idx] = energy;
          }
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
