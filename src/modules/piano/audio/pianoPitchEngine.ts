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
  /** Two overlapping harmonic series verified before subtracting the louder key. */
  verifiedPair?: boolean;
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
  /** Per-note continuous cliff-free harmonic excess energy indexed by (midi - PIANO_MIN_MIDI) */
  noteEnergies: Float32Array;
  /** Per-note matching local spectral noise-floor energy in the same units as noteEnergies */
  noteBgEnergies?: Float32Array;
  /** Per-note continuous fundamental (h1) excess energy (for polyphonic upper-harmonic bleed guard) */
  noteFundEnergies?: Float32Array;
  /** Per-note continuous upper-harmonic (h2..h5) excess energy (for legato hammer-brightness onset) */
  noteUpperEnergies?: Float32Array;
}

export type PolyphonicFrame = PolyphonicFrameResult;

export interface SpectralEngineOptions {
  minRms?: number;
  maxPolyphony?: number;
  /** Chord in lesson pitch, used to rank independently audible secondary notes. */
  expectedMidis?: readonly number[] | null;
  /** Pitch calibration shift in semitones (default 0, e.g. -12 or +12 if a keyboard is shifted) */
  transposeSemitones?: number;
  /** Spectral SNR threshold multiplier (default 1.0; <1 more sensitive, >1 stricter for noisy rooms) */
  snrScale?: number;
}

const HARMONIC_WEIGHTS = [1.0, 0.88, 0.72, 0.52, 0.38, 0.28, 0.2, 0.14] as const;

// An octave or higher partial can be explained by one key. Never use the
// looser two-key thresholds when the two fundamentals have that relationship.
function independentPitches(a: number, b: number): boolean {
  const ratio = Math.max(a, b) / Math.min(a, b);
  return Math.abs(ratio - Math.round(ratio)) > ratio * 0.035;
}

// Block length (in frames @ ~60fps) for stationary AC mains hum minimum-statistics tracking
const HUM_BLOCK_FRAMES = 28; // ~460ms
// Narrowband AC mains harmonic frequencies (50 Hz & 60 Hz grids) safely clear of all piano keys C2..C6
const AC_MAINS_HARMONICS = [50, 60, 100, 120, 150, 180, 200, 240, 250] as const;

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
 *    and steady room rumble without attenuating fresh or held piano keys).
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
  private noteBgEnergies = new Float32Array(NUM_NOTES);
  private noteFundEnergies = new Float32Array(NUM_NOTES);
  private noteUpperEnergies = new Float32Array(NUM_NOTES);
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
    this.noteEnergies.fill(0);
    this.noteBgEnergies.fill(0);
    this.noteFundEnergies.fill(0);
    this.noteUpperEnergies.fill(0);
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
    this.noteBgEnergies.fill(0);
    this.noteFundEnergies.fill(0);
    this.noteUpperEnergies.fill(0);
    if (n < 512) {
      return {
        notes: [],
        primary: null,
        rms: 0,
        rmsWin: 0,
        dominantPeakFreq: 0,
        dominantPeakSnr: 0,
        noteEnergies: this.noteEnergies,
        noteBgEnergies: this.noteBgEnergies,
        noteFundEnergies: this.noteFundEnergies,
        noteUpperEnergies: this.noteUpperEnergies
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

    // Thermal silence gate: skip FFT only below 0.35*minRms so continuous noteEnergies decay
    // smoothly across the minRms boundary without binary 1->0->1 cliffs on quiet Volume-1 tails!
    const belowMinRms = rms < minRms || rmsWin < minRms * 0.25;
    if (rms < minRms * 0.35 || rmsWin < minRms * 0.1) {
      return {
        notes: [],
        primary: null,
        rms,
        rmsWin,
        dominantPeakFreq: 0,
        dominantPeakSnr: 0,
        noteEnergies: this.noteEnergies,
        noteBgEnergies: this.noteBgEnergies,
        noteFundEnergies: this.noteFundEnergies,
        noteUpperEnergies: this.noteUpperEnergies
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

    const mainsBinPreTolHz = df * 0.75 + 1.5;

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

      // Track stationary narrowband AC mains hum ONLY at exact 50/60 Hz harmonic frequencies
      // (±1.25 Hz refined peak frequency — safely clear of all piano keys C2..C#4 including G2=98,
      // B2=123.5, G3=196, B3=246.9, and C4=261.6 Hz!) with a smooth stationarity ramp (0.80..0.90)
      // so held keyboard notes NEVER self-erase or fire phantom triggers on hold or key release.
      let humFloor = 0;
      const m = mag[b];
      if (b <= humTrackMaxBin) {
        const binFreq = b * df;
        let nearMainsTarget = 0;
        for (let k = 0; k < AC_MAINS_HARMONICS.length; k++) {
          const mh = AC_MAINS_HARMONICS[k];
          if (Math.abs(binFreq - mh) <= mainsBinPreTolHz) {
            nearMainsTarget = mh;
            break;
          }
        }
        if (nearMainsTarget > 0) {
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

            if (
              this.frameCount >= HUM_BLOCK_FRAMES + 4 &&
              humMaxPrev[b] > 0 &&
              m >= mag[b - 1] &&
              m >= mag[b + 1]
            ) {
              const refinedHz = refineBinLogParabolic(b) * df;
              if (Math.abs(refinedHz - nearMainsTarget) <= 1.25) {
                const steadyMin = humMinCurr[b] < humMinPrev[b] ? humMinCurr[b] : humMinPrev[b];
                const steadyMax = humMaxCurr[b] > humMaxPrev[b] ? humMaxCurr[b] : humMaxPrev[b];
                if (steadyMax > 0) {
                  const ratio = steadyMin / steadyMax;
                  if (ratio > 0.62) {
                    const ramp = ratio >= 0.78 ? 1.0 : (ratio - 0.62) / 0.16;
                    humFloor = steadyMin * 1.08 * ramp;
                  }
                }
              }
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

    const extracted: DetectedNote[] = [];
    let firstScore = 0;
    const expected = options.expectedMidis;
    const inChord = (midi: number) =>
      expected && expected.length > 1 && expected.includes(midi + (options.transposeSemitones ?? 0));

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
        let rawExcessSum = 0;
        let rawBgSum = 0;
        let fundExcess = 0;
        let upperExcessSum = 0;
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
            if (storeRawEnergy) {
              rawExcessSum += w * amp;
              const bgBin =
                amp > 0
                  ? pk.bin
                  : Math.min(maxBin - 1, Math.max(minValidBin, Math.round(hFreq * invDf)));
              rawBgSum += w * localBg[bgBin];
              if (h === 1) {
                fundExcess = amp;
              } else {
                upperExcessSum += w * amp;
              }
            }
          }

          // Smooth SNR reliability ramp (1.25 -> 2.0) eliminates step discontinuities in ampScore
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
          if (storeRawEnergy) {
            const normDiv = weightNorm > 0 ? Math.pow(weightNorm, 0.46) : 1;
            this.noteEnergies[idx] = rawExcessSum / normDiv;
            this.noteBgEnergies[idx] = rawBgSum / normDiv;
            this.noteFundEnergies[idx] = fundExcess;
            this.noteUpperEnergies[idx] = upperExcessSum / normDiv;
          }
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
          const normDiv = Math.pow(weightNorm, 0.46);
          this.noteEnergies[idx] = rawExcessSum / normDiv;
          this.noteBgEnergies[idx] = rawBgSum / normDiv;
          this.noteFundEnergies[idx] = fundExcess;
          this.noteUpperEnergies[idx] = upperExcessSum / normDiv;
        }
        if (finalValid) {
          // Subtracting a loud key removes shared partials too (e.g. C4 h3
          // overlaps G4 h2). A quieter key can still have a distinct fundamental
          // and aligned partials. Judge those on the remaining spectrum, without
          // reducing the noise or overtone thresholds for single notes.
          const guided = !storeRawEnergy && inChord(PIANO_MIN_MIDI + idx) && extracted.some(n => inChord(n.midi));
          let rank = rankScore;
          if (ampScore < firstScore * 0.24 || guided) {
            const quietPartner =
              ampScore >= firstScore * (guided ? 0.045 : 0.07) &&
              cleanHarmonics >= 2 && maxHarmonicSnr >= 7 * snrScale &&
              (r1 >= 0.25 || cleanHarmonics >= 3) && spread <= 9 &&
              (guided || estF < extracted[0].frequency * 2) &&
              extracted.every(note => independentPitches(estF, note.frequency));
            if (quietPartner) {
              // When an overtone competes with a weaker chord tone, prefer
              // the latter only if its own harmonic series survived subtraction.
              if (guided) rank *= 2;
            } else if (ampScore < firstScore * 0.24) continue;
          }
          if (rank > topRankScore) {
            topRankScore = rank;
            topIdx = idx;
          }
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
      const h4Peak = sampleHarmonicPeak(residual, estF0 * 4).amp;
      const h6Peak = sampleHarmonicPeak(residual, estF0 * 6).amp;
      // Odd-FM / dominant-3rd patch when fundamental AND 2nd harmonic are genuinely weak
      const isOddOrThirdDom = h3Peak > 0 && fundPeak < h3Peak * 0.28 && h2Peak < h3Peak * 0.45;
      // Healthy-fundamental piano (normal acoustic/digital piano): require fundPeak >= 0.50 * h2Peak,
      // OR a genuine louder octave partner M+12 sitting on 2*f0 over decayed M (confirmed by
      // fundPeak >= 1.15 * h3Peak AND strong M+12 second harmonic h4Peak >= 0.35 * h2Peak),
      // while small-speaker/unison-trough single notes cleanly subtract h2!
      const hasRealOctavePartner =
        fundPeak >= h2Peak * 0.25 && fundPeak >= h3Peak * 1.15 && h4Peak >= h2Peak * 0.35;
      const hasHealthyFund = !isOddOrThirdDom && (fundPeak >= h2Peak * 0.5 || hasRealOctavePartner);
      // Dominant-3rd single note without independent 6th harmonic (real simultaneous M+19 has strong h6!)
      const isSingleNoteStrongH3 =
        !isOddOrThirdDom && h3Peak > fundPeak * 1.4 && h6Peak < h3Peak * 0.22;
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
          let expectedOvertone = hasHealthyFund
            ? refAmp * (HEALTHY_FUND_SUB_WEIGHTS[h - 1] ?? 0.1)
            : refAmp * (HARMONIC_WEIGHTS[h - 1] ?? 0.14) * (h === 2 ? 1.2 : h >= 4 ? 0.9 : 1.05);
          if (h === 3 && isSingleNoteStrongH3) {
            expectedOvertone = Math.max(expectedOvertone, h3Peak * 0.88);
          }
          for (let b = lo; b <= hi; b++) {
            residual[b] = Math.max(0, residual[b] - expectedOvertone);
          }
        }
      }
    };

    // For octaves and twelfths the upper key lies on a harmonic of the bass.
    // Subtracting the bass first can erase the entire second key. Check both
    // series on the original spectrum, only for a requested two-key interval.
    const overlappingPartner = (primaryIdx: number): number => {
      if (!expected || expected.length !== 2 || !inChord(primaryIdx + PIANO_MIN_MIDI)) return -1;
      const offset = PIANO_MIN_MIDI + (options.transposeSemitones ?? 0);
      const lo = Math.min(...expected) - offset;
      const hi = Math.max(...expected) - offset;
      if (lo < 0 || hi >= NUM_NOTES || hi - lo < 12) return -1;
      const ratio = noteF0Table[hi] / noteF0Table[lo];
      const multiple = Math.round(ratio);
      if (multiple > 6 || Math.abs(ratio - multiple) > ratio * 0.015) return -1;
      for (const i of [lo, hi]) {
        if (!this.noteSnrValid[i] || this.noteCleanHarmonics[i] < 3 ||
            this.notePeakSnr[i] < 8 * snrScale || this.noteHarmSpread[i] > 10) return -1;
      }

      const bass = this.notePeakFreq[lo];
      const treble = this.notePeakFreq[hi];
      const ref = Math.max(this.noteScores[lo], this.noteScores[hi]);
      // The lower key needs partials the upper one cannot produce.
      let unshared = 0;
      for (let h = 1; h <= 7; h++) {
        if (h % multiple === 0) continue;
        const peak = sampleHarmonicPeak(sal, bass * h);
        if (peak.snr >= 4 && peak.amp > ref * 0.035) {
          unshared += h === 1 && peak.amp > ref * 0.25 ? 2 : 1;
        }
      }
      if (unshared < 2) return -1;

      // A loud second harmonic alone is common on small speakers. Require
      // additional peaks standing out from the surrounding bass partials.
      let prominent = 0;
      let strongest = 0;
      let strongestOdd = 0;
      let strongestNonThird = 0;
      for (let h = 2; h <= 7; h++) {
        const peak = sampleHarmonicPeak(sal, treble * h);
        if (peak.snr < 5 || peak.amp < ref * 0.025) continue;
        const left = sampleHarmonicPeak(sal, bass * (h * multiple - 1)).amp;
        const right = sampleHarmonicPeak(sal, bass * (h * multiple + 1)).amp;
        if (peak.amp > (left + right) * 0.75) {
          strongest = Math.max(strongest, peak.amp);
          prominent++;
          if (h % 2 !== 0) strongestOdd = Math.max(strongestOdd, peak.amp);
          if (h % 3 !== 0) strongestNonThird = Math.max(strongestNonThird, peak.amp);
        }
      }
      // Check for a competing key one octave below the target. Its odd
      // harmonics fall between treble harmonics and survive in the raw mix.
      if (multiple > 2 && this.noteScores[hi - 12] > this.noteScores[hi] * 0.75) {
        const oddBelow = Math.max(
          sampleHarmonicPeak(sal, treble * 1.5).amp,
          sampleHarmonicPeak(sal, treble * 2.5).amp
        );
        if (oddBelow > strongest || (multiple === 3 && this.noteFundEnergies[hi - 12] > ref * 0.03)) return -1;
      }
      // On widely spaced keys, a treble fundamental can stand well above
      // both adjacent bass partials while its own overtones decay quickly.
      if (multiple >= 4 && prominent >= 1 && strongest >= ref * 0.04) {
        const left = sampleHarmonicPeak(sal, bass * (multiple - 1)).amp;
        const right = sampleHarmonicPeak(sal, bass * (multiple + 1)).amp;
        if (this.noteFundEnergies[hi] > Math.max(0.18 * ref, 1.4 * (left + right))) {
          return primaryIdx === lo ? hi : lo;
        }
      }
      // If all prominent peaks are multiples of two or three, the actual
      // second key can be an octave or a twelfth above the requested one.
      const strongFundamental = this.noteFundEnergies[hi] >= strongest * 0.65;
      const minSupport = strongest * (strongFundamental ? 0.07 : 0.16);
      if (prominent < 2 || strongest < ref * 0.085 || Math.min(strongestOdd, strongestNonThird) < minSupport) {
        return -1;
      }
      return primaryIdx === lo ? hi : lo;
    };

    // 5. Iterative Polyphonic Extraction (up to maxPolyphony simultaneous notes)
    const extractedSet = new Set<number>();
    let partnerIdx = -1;

    if (belowMinRms) {
      // Populate continuous noteEnergies & noteBgEnergies smoothly across the minRms floor
      // without emitting any notes below minRms.
      scoreCandidates(residual, true);
      return {
        notes: [],
        primary: null,
        rms,
        rmsWin,
        dominantPeakFreq: 0,
        dominantPeakSnr: 0,
        noteEnergies: this.noteEnergies,
        noteBgEnergies: this.noteBgEnergies,
        noteFundEnergies: this.noteFundEnergies,
        noteUpperEnergies: this.noteUpperEnergies
      };
    }

    for (let p = 0; p < maxPolyphony; p++) {
      const usePartner = p === 1 && partnerIdx >= 0;
      const { topScore, topIdx } = usePartner
        ? { topScore: this.noteScores[partnerIdx], topIdx: partnerIdx }
        : scoreCandidates(residual, p === 0);
      if (topIdx === -1 || topScore <= 0) break;

      if (p === 0) {
        firstScore = topScore;
        if (maxPolyphony > 1) partnerIdx = overlappingPartner(topIdx);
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
        // phantom octaves (e.g. A3 ghost between A2 and A4), single-partial weak-f0 +7 fifth
        // ghosts, or missing-f0 -12 Tartini sub-octave ghosts under major triads!
        const hasIndependentHarmonics = candCleanH >= 2 && candFundRatio >= 0.25;
        const isSinglePartialWeakFifth = diff === 7 && candCleanH <= 1 && candFundRatio < 0.12;
        const isMissingFundSubOctave = diff === -12 && candFundRatio < 0.14;
        const ghostRatio =
          diff === 19
            ? hasIndependentHarmonics
              ? 0.38
              : 0.78
            : diff === 12
              ? hasIndependentHarmonics
                ? 0.38
                : 0.56
              : isSinglePartialWeakFifth
                ? 0.55
                : isMissingFundSubOctave
                  ? 0.85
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
      if (isLikelyOvertoneGhost && !usePartner) {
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
        cleanHarmonics: candCleanH,
        verifiedPair: partnerIdx >= 0 && p <= 1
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
      noteEnergies: this.noteEnergies,
      noteBgEnergies: this.noteBgEnergies,
      noteFundEnergies: this.noteFundEnergies,
      noteUpperEnergies: this.noteUpperEnergies
    };
  }
}

const TRACKER_HIST_LEN = 16; // >= 133ms even at 120Hz ProMotion, >= 266ms at 60Hz

/**
 * Low-Latency Polyphonic Piano Tracker with SNR-Aware Crystal Pitch-Lock Voice Rejection
 * and Time-Aware Rise-Sharpness Re-Attack Detection.
 *
 * Key acoustic discriminators:
 * 1. Piano vs human speech: real piano keys sit at a fixed frequency (Crystal Pitch-Lock +
 *    zero-mean anchor lock), whereas human speech glides coherently across 8–100+ cents.
 * 2. Held sustain vs genuine repeat strike: real piano/keyboard strikes produce a sharp
 *    noise-floored energy jump within 50–67ms (and phase-complementary fundamental/upper-harmonic
 *    surge on legato re-strikes), whereas unison/chorus beating, ROM sample loop bumps, room noise
 *    wiggles, and noise-burst recoveries either rise slowly or merely return to the decayed
 *    pre-dip sustain envelope.
 * 3. All envelope decays, lookbacks, and release timers are time-aware (`dtMs`) so 60Hz and
 *    120Hz iPad ProMotion behave identically.
 */
export class PolyphonicPianoTracker {
  private prevEnergy = new Float32Array(NUM_NOTES);
  private smoothE = new Float32Array(NUM_NOTES);
  private smoothBgE = new Float32Array(NUM_NOTES);
  private baselineBgE = new Float32Array(NUM_NOTES);
  private smoothFundE = new Float32Array(NUM_NOTES);
  private smoothUpperE = new Float32Array(NUM_NOTES);
  private histTime = new Float64Array(TRACKER_HIST_LEN);
  private histE = new Float32Array(NUM_NOTES * TRACKER_HIST_LEN);
  private histFund = new Float32Array(NUM_NOTES * TRACKER_HIST_LEN);
  private histUpper = new Float32Array(NUM_NOTES * TRACKER_HIST_LEN);
  private histWriteIdx = 0;
  private histCount = 0;
  private lastUpdateMs = -10000;

  // Scratch per-frame Pass-1 metrics (zero allocations)
  private fastRiseE = new Float32Array(NUM_NOTES);
  private fastRise35 = new Float32Array(NUM_NOTES);
  private rise100E = new Float32Array(NUM_NOTES);
  private fastRiseFund = new Float32Array(NUM_NOTES);
  private fastRiseUpper = new Float32Array(NUM_NOTES);
  private localMin55 = new Float32Array(NUM_NOTES);
  private bgRefArr = new Float32Array(NUM_NOTES);
  private prevRecentPeakArr = new Float32Array(NUM_NOTES);

  private peakSinceTrigger = new Float32Array(NUM_NOTES);
  private peakFundSinceTrigger = new Float32Array(NUM_NOTES);
  private minAfterPeak = new Float32Array(NUM_NOTES);
  private hasDippedAfterPeak = new Uint8Array(NUM_NOTES);
  private dipMs = new Float32Array(NUM_NOTES);
  private reattackConfirmMs = new Float32Array(NUM_NOTES);
  private peakFast35InSurge = new Float32Array(NUM_NOTES);
  private preDipSustainE = new Float32Array(NUM_NOTES);
  private preDipFundE = new Float32Array(NUM_NOTES);
  private preDropoutE = new Float32Array(NUM_NOTES);
  private bgSpikeMs = new Float32Array(NUM_NOTES);
  private bgBurstUntil = new Float64Array(NUM_NOTES);

  private candidateFrames = new Uint8Array(NUM_NOTES);
  private absentMs = new Float32Array(NUM_NOTES);
  private isHeld = new Uint8Array(NUM_NOTES);
  private lastTriggerTime = new Float64Array(NUM_NOTES);
  private lastActiveTime = new Float64Array(NUM_NOTES);
  private pendingReattackUntil = new Float64Array(NUM_NOTES);
  private pendingPeakE = new Float32Array(NUM_NOTES);
  private freshAttackUntil = new Float64Array(NUM_NOTES);
  private overtoneShadowUntil = new Float64Array(NUM_NOTES);
  private shadowPeakE = new Float32Array(NUM_NOTES);
  private recentPeakEnergy = new Float32Array(NUM_NOTES);
  private lastReleaseTime = new Float64Array(NUM_NOTES);
  private lastReleasePeak = new Float32Array(NUM_NOTES);
  private lastReleaseEnergy = new Float32Array(NUM_NOTES);
  private lastReleaseWasBurst = new Uint8Array(NUM_NOTES);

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
    this.smoothE.fill(0);
    this.smoothBgE.fill(0);
    this.baselineBgE.fill(0);
    this.smoothFundE.fill(0);
    this.smoothUpperE.fill(0);
    this.histTime.fill(-10000);
    this.histE.fill(0);
    this.histFund.fill(0);
    this.histUpper.fill(0);
    this.histWriteIdx = 0;
    this.histCount = 0;
    this.lastUpdateMs = -10000;

    this.peakSinceTrigger.fill(0);
    this.peakFundSinceTrigger.fill(0);
    this.minAfterPeak.fill(0);
    this.hasDippedAfterPeak.fill(0);
    this.dipMs.fill(0);
    this.reattackConfirmMs.fill(0);
    this.peakFast35InSurge.fill(0);
    this.preDipSustainE.fill(0);
    this.preDipFundE.fill(0);
    this.preDropoutE.fill(0);
    this.bgSpikeMs.fill(0);
    this.bgBurstUntil.fill(-10000);

    this.candidateFrames.fill(0);
    this.absentMs.fill(9999);
    this.isHeld.fill(0);
    this.lastTriggerTime.fill(-10000);
    this.lastActiveTime.fill(-10000);
    this.pendingReattackUntil.fill(-10000);
    this.pendingPeakE.fill(0);
    this.freshAttackUntil.fill(-10000);
    this.overtoneShadowUntil.fill(-10000);
    this.shadowPeakE.fill(0);
    this.recentPeakEnergy.fill(0);
    this.lastReleaseTime.fill(-10000);
    this.lastReleasePeak.fill(0);
    this.lastReleaseEnergy.fill(0);
    this.lastReleaseWasBurst.fill(0);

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

    const rawDt = this.lastUpdateMs > -5000 ? nowMs - this.lastUpdateMs : 16.67;
    const dtMs = rawDt > 0 ? Math.max(4, Math.min(60, rawDt)) : 16.67;
    this.lastUpdateMs = nowMs;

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

    // 1. Global monophonic vocal-glide detector (runs ONLY on genuinely tonal whitened peaks —
    // ignores phase-splice frequency wiggles sitting right on an already-held crystal-locked piano
    // key so legato re-strikes NEVER self-poison speechCooldownUntil!)
    const isMonophonicOrOctave =
      frame.notes.length <= 1 ||
      (frame.notes.length === 2 && Math.abs(frame.notes[0].midi - frame.notes[1].midi) === 12);

    // Interference between two nearby keys can move a spectral peak back
    // and forth by several cents. Require two distinct harmonic series before
    // permitting this jitter, so a gliding voice still uses the strict lock.
    const clearPair = frame.notes.length === 2 &&
      (frame.notes[0].verifiedPair || independentPitches(frame.notes[0].frequency, frame.notes[1].frequency)) &&
      frame.notes.every(n => {
        const i = n.midi - PIANO_MIN_MIDI;
        const harmonics = n.cleanHarmonics ?? 0;
        return (this.isHeld[i] === 0 || nowMs - this.lastTriggerTime[i] < 100) &&
          harmonics >= 2 && ((n.fundRatio ?? 0) >= 0.25 || harmonics >= 3) &&
          (n.peakSnr ?? 0) >= 7 && n.harmonicSpreadCents <= 9;
      });

    let domNearHeldPiano = false;
    const domStepCents =
      this.prevDomFreq > 80 && frame.dominantPeakFreq > 80
        ? Math.abs(1200 * Math.log2(frame.dominantPeakFreq / this.prevDomFreq))
        : 0;
    if (anyHeldPiano && frame.dominantPeakFreq > 80 && domStepCents < 16) {
      const dfreq = frame.dominantPeakFreq;
      for (let i = 0; i < NUM_NOTES; i++) {
        if (this.isHeld[i] !== 1) continue;
        const f0 = noteF0Table[i];
        for (let h = 1; h <= 3; h++) {
          const target = f0 * h;
          const rel = Math.abs(dfreq - target) / target;
          if (rel <= 0.03) {
            domNearHeldPiano = true;
            break;
          }
        }
        if (domNearHeldPiano) break;
      }
    }

    const hasTonalDomPeak =
      frame.rms >= minRms &&
      frame.dominantPeakFreq > 80 &&
      (frame.dominantPeakSnr === undefined || frame.dominantPeakSnr >= 4.2);

    if (rejectVoice && hasTonalDomPeak) {
      if (domNearHeldPiano) {
        this.domGlideCount = Math.max(0, this.domGlideCount - 1);
        this.prevDomSigned = 0;
      } else if (isMonophonicOrOctave && this.prevDomFreq > 80) {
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

    // Pass 1: Update time-aware smoothed energy/bg/fundamental/upper envelopes & compute
    // 55–65ms fast-rise ratios across all 61 notes before Pass 2 (eliminates loop-order asymmetry
    // between lower bass parents and upper harmonic partners).
    const alphaUp = 1 - Math.exp(-dtMs / 10);
    const alphaDown = 1 - Math.exp(-dtMs / 16);
    const alphaBg = 1 - Math.exp(-dtMs / 22);
    const alphaBaseBgDown = 1 - Math.exp(-dtMs / 55);
    const alphaBaseBgUp = 1 - Math.exp(-dtMs / 650);
    const recentPeakDecay = Math.exp(-dtMs / 1080);
    const preDipDecay = Math.exp(-dtMs / 1900);
    const alphaPreDipUp = 1 - Math.exp(-dtMs / 45);
    const bgArr = frame.noteBgEnergies;
    const fundArr = frame.noteFundEnergies;
    const upperArr = frame.noteUpperEnergies;
    const fallbackBg = Math.max(1e-7, frame.rmsWin * 0.002);
    const histLen = Math.min(this.histCount, TRACKER_HIST_LEN);

    let bgElevatedCount = 0;
    let hasNewForeignNote = false;
    for (const n of frame.notes) {
      const ni = n.midi - PIANO_MIN_MIDI;
      if (ni >= 0 && ni < NUM_NOTES && this.isHeld[ni] === 0 && (n.peakSnr ?? 0) >= 6) {
        hasNewForeignNote = true;
        break;
      }
    }

    for (let idx = 0; idx < NUM_NOTES; idx++) {
      const rawE = frame.noteEnergies[idx];
      const rawBg = bgArr ? bgArr[idx] : fallbackBg;
      const rawFund = fundArr ? fundArr[idx] : rawE;
      const rawUpper = upperArr ? upperArr[idx] : rawE;

      const prevSmE = this.smoothE[idx];
      const smE = prevSmE + (rawE >= prevSmE ? alphaUp : alphaDown) * (rawE - prevSmE);
      this.smoothE[idx] = smE;

      const prevSmFund = this.smoothFundE[idx];
      const smFund = prevSmFund + (rawFund >= prevSmFund ? alphaUp : alphaDown) * (rawFund - prevSmFund);
      this.smoothFundE[idx] = smFund;

      const prevSmUpper = this.smoothUpperE[idx];
      const smUpper =
        prevSmUpper + (rawUpper >= prevSmUpper ? alphaUp : alphaDown) * (rawUpper - prevSmUpper);
      this.smoothUpperE[idx] = smUpper;

      const prevSmBg = this.smoothBgE[idx];
      const smBg = prevSmBg === 0 ? rawBg : prevSmBg + alphaBg * (rawBg - prevSmBg);
      this.smoothBgE[idx] = smBg;

      const prevBaseBg = this.baselineBgE[idx];
      let baseBg: number;
      if (prevBaseBg === 0) {
        baseBg = rawBg;
      } else if (smBg < prevBaseBg) {
        baseBg = prevBaseBg + alphaBaseBgDown * (smBg - prevBaseBg);
      } else {
        baseBg = prevBaseBg + alphaBaseBgUp * (smBg - prevBaseBg);
      }
      this.baselineBgE[idx] = baseBg;

      if (baseBg > 0 && smBg > Math.max(baseBg * 1.65, 1e-6)) {
        bgElevatedCount++;
      }

      // Slowly decaying recent energy envelope (~0.75s half-life, time-aware)
      this.recentPeakEnergy[idx] *= recentPeakDecay;
      this.prevRecentPeakArr[idx] = this.recentPeakEnergy[idx];
      if (smE > this.recentPeakEnergy[idx]) {
        this.recentPeakEnergy[idx] = smE;
      }

      // Maintain pre-dip sustain trajectory while held (paused during room noise bursts)
      if (this.isHeld[idx] === 1) {
        this.preDipSustainE[idx] *= preDipDecay;
        this.preDipFundE[idx] *= preDipDecay;
        const notInBgSpike = baseBg <= 0 || smBg <= baseBg * 1.45;
        if (notInBgSpike) {
          if (smE > this.preDipSustainE[idx]) {
            this.preDipSustainE[idx] += alphaPreDipUp * (smE - this.preDipSustainE[idx]);
          }
          if (smFund > this.preDipFundE[idx]) {
            this.preDipFundE[idx] += alphaPreDipUp * (smFund - this.preDipFundE[idx]);
          }
        }
      }

      // Scan circular history buffer for 35ms, fast (14..68ms), and broader (14..115ms) pre-attack troughs
      const baseOff = idx * TRACKER_HIST_LEN;
      let min35 = prevSmE;
      let has35 = false;
      let min55 = prevSmE;
      let has55 = false;
      let min100 = prevSmE;
      let has100 = false;
      let minFund65 = prevSmFund;
      let hasFund65 = false;
      let minUpper65 = prevSmUpper;
      let hasUpper65 = false;

      for (let h = 0; h < histLen; h++) {
        const age = nowMs - this.histTime[h];
        if (age < 13 || age > 115) continue;
        const he = this.histE[baseOff + h];
        if (!has100 || he < min100) {
          min100 = he;
          has100 = true;
        }
        if (age <= 68) {
          if (age <= 38 && (!has35 || he < min35)) {
            min35 = he;
            has35 = true;
          }
          if (!has55 || he < min55) {
            min55 = he;
            has55 = true;
          }
          const hf = this.histFund[baseOff + h];
          if (!hasFund65 || hf < minFund65) {
            minFund65 = hf;
            hasFund65 = true;
          }
          const hu = this.histUpper[baseOff + h];
          if (!hasUpper65 || hu < minUpper65) {
            minUpper65 = hu;
            hasUpper65 = true;
          }
        }
      }

      const bgRef = Math.max(1e-7, smBg * 0.65, baseBg * 0.65);
      this.bgRefArr[idx] = bgRef;
      this.localMin55[idx] = min55;
      const fastR = (smE + bgRef) / (min55 + bgRef);
      this.fastRiseE[idx] = fastR;
      this.fastRise35[idx] = (smE + bgRef) / (min35 + bgRef);
      this.rise100E[idx] = (smE + bgRef) / (min100 + bgRef);
      this.fastRiseFund[idx] = (smFund + bgRef * 0.45) / (minFund65 + bgRef * 0.45);
      this.fastRiseUpper[idx] = (smUpper + bgRef * 0.55) / (minUpper65 + bgRef * 0.55);
    }

    // Only arm noise-burst masking guard on genuinely BROADBAND noise bursts (>= 18 of 61 notes
    // experiencing elevated bg with NO clean tonal piano key sounding) — NEVER when an adjacent
    // piano key (e.g. D4 next to C4 in fast alternating melodies) lifts local sidelobes!
    let hasStrongTonalNote = false;
    for (const n of frame.notes) {
      if ((n.peakSnr ?? 0) >= 12) {
        hasStrongTonalNote = true;
        break;
      }
    }
    const isBroadbandBurst = bgElevatedCount >= 18 && !hasNewForeignNote && !hasStrongTonalNote;
    for (let idx = 0; idx < NUM_NOTES; idx++) {
      const baseBg = this.baselineBgE[idx];
      const smBg = this.smoothBgE[idx];
      const smE = this.smoothE[idx];
      if (
        isBroadbandBurst &&
        this.isHeld[idx] === 1 &&
        baseBg > 0 &&
        smBg > Math.max(baseBg * 1.85, 1e-6) &&
        this.fastRiseE[idx] < 1.15 &&
        smE < smBg * 3.8 &&
        smE < this.preDipSustainE[idx] * 0.72
      ) {
        this.bgSpikeMs[idx] += dtMs;
        if (this.bgSpikeMs[idx] >= 42) {
          this.bgBurstUntil[idx] = Math.max(this.bgBurstUntil[idx], nowMs + 420);
        }
      } else {
        this.bgSpikeMs[idx] = 0;
      }
    }

    // Commit current frame smoothed values into circular history buffer
    const wSlot = this.histWriteIdx;
    this.histTime[wSlot] = nowMs;
    for (let idx = 0; idx < NUM_NOTES; idx++) {
      const baseOff = idx * TRACKER_HIST_LEN;
      this.histE[baseOff + wSlot] = this.smoothE[idx];
      this.histFund[baseOff + wSlot] = this.smoothFundE[idx];
      this.histUpper[baseOff + wSlot] = this.smoothUpperE[idx];
    }
    this.histWriteIdx = (wSlot + 1) % TRACKER_HIST_LEN;
    if (this.histCount < TRACKER_HIST_LEN) this.histCount++;

    const activeMidis: number[] = [];
    const triggeredMidis: number[] = [];
    let anyOnset = false;

    // Pass 2: Pitch-lock, overtone shadow guard, rise-sharpness re-attack, and time-aware release
    for (let idx = 0; idx < NUM_NOTES; idx++) {
      const midi = PIANO_MIN_MIDI + idx;
      const rawEnergy = frame.noteEnergies[idx];
      const smE = this.smoothE[idx];
      const bgRef = this.bgRefArr[idx];
      const smBg = this.smoothBgE[idx];
      const fastRise = this.fastRiseE[idx];
      const rise100 = this.rise100E[idx];
      const fastFund = this.fastRiseFund[idx];
      const fastUpper = this.fastRiseUpper[idx];
      const locMin55 = this.localMin55[idx];
      const prevRecentPeak = this.prevRecentPeakArr[idx];
      const det = frame.rms >= minRms ? detectedByMidi.get(midi) : undefined;
      const isPresent = det !== undefined;

      const lowerOctIdx = idx - 12;
      const lowerFifthIdx = idx - 19;
      const lowerTwoOctIdx = idx - 24;
      const lowerP5Idx = idx - 7;
      const lowerOctDet = lowerOctIdx >= 0 ? detectedByMidi.get(midi - 12) : undefined;
      const lowerFifthDet = lowerFifthIdx >= 0 ? detectedByMidi.get(midi - 19) : undefined;

      // Check whether an ACTUAL detected or held lower octave/twelfth parent is genuinely attacking
      // on its own fundamental (prevents non-existent subharmonics & RH C4/G4 bleed from self-blocking!)
      const isLowerParentFundRising = (pIdx: number): boolean => {
        if (pIdx < 0) return false;
        const pMidi = PIANO_MIN_MIDI + pIdx;
        if (this.isHeld[pIdx] !== 1 && !detectedByMidi.has(pMidi)) return false;
        const pBg = this.bgRefArr[pIdx];
        const hasRealFund = this.smoothFundE[pIdx] > pBg * 0.25;
        if (hasRealFund) {
          return this.fastRiseFund[pIdx] >= 1.45 && this.smoothFundE[pIdx] > pBg * 0.6;
        }
        return this.fastRiseE[pIdx] >= 1.45 && this.smoothE[pIdx] > pBg * 0.6;
      };

      const lowerOctEnergyRising = isLowerParentFundRising(lowerOctIdx);
      const lowerFifthEnergyRising = isLowerParentFundRising(lowerFifthIdx);

      // Genuine simultaneous octave (M+12) or twelfth (M+19) chord partner: BOTH notes must retain
      // healthy fundamentals AND upper note >= 2 clean harmonics AND arrive alongside a fresh lower note.
      const detFundOk = (det?.fundRatio ?? 1) >= 0.28 && (det?.cleanHarmonics ?? 2) >= 2;
      const lowerOctFresh =
        lowerOctIdx >= 0 &&
        (this.isHeld[lowerOctIdx] === 0 || nowMs - this.lastTriggerTime[lowerOctIdx] < 160);
      const lowerFifthFresh =
        lowerFifthIdx >= 0 &&
        (this.isHeld[lowerFifthIdx] === 0 || nowMs - this.lastTriggerTime[lowerFifthIdx] < 160);
      // On a repeated chord the old pair may still be ringing. The new
      // energy rise must still pass the normal per-key reattack checks below.
      const verifiedAttack = det?.verifiedPair &&
        ((clearPair && (this.histCount < 6 || rise100 >= 1.4)) || fastRise >= 1.7);
      const isSimultaneousStrongPartner = verifiedAttack || (
        det !== undefined && !det.verifiedPair &&
        detFundOk &&
        ((lowerOctDet !== undefined &&
          (lowerOctDet.fundRatio ?? 0) >= 0.42 &&
          lowerOctFresh &&
          det.score >= lowerOctDet.score * 0.38) ||
          (lowerFifthDet !== undefined &&
            (lowerFifthDet.fundRatio ?? 0) >= 0.42 &&
            lowerFifthFresh &&
            det.score >= lowerFifthDet.score * 0.38)));

      // Long-sustain overtone shadow: if a lower harmonic parent (M-12, M-19, M-24) is held or
      // recently active while `idx` ALREADY carries continuous overtone energy, keep `idx` marked
      // as an overtone shadow so parent decay/blink never falsely triggers `idx`!
      const anyHarmonicParentHeldOrRecent =
        (lowerOctIdx >= 0 &&
          (this.isHeld[lowerOctIdx] === 1 ||
            this.candidateFrames[lowerOctIdx] >= 2 ||
            nowMs - this.lastActiveTime[lowerOctIdx] < 320)) ||
        (lowerFifthIdx >= 0 &&
          (this.isHeld[lowerFifthIdx] === 1 ||
            this.candidateFrames[lowerFifthIdx] >= 2 ||
            nowMs - this.lastActiveTime[lowerFifthIdx] < 320)) ||
        (lowerTwoOctIdx >= 0 &&
          (this.isHeld[lowerTwoOctIdx] === 1 || nowMs - this.lastActiveTime[lowerTwoOctIdx] < 320));

      if (this.isHeld[idx] === 0) {
        if (anyHarmonicParentHeldOrRecent && smE > smBg * 0.65) {
          this.overtoneShadowUntil[idx] = Math.max(this.overtoneShadowUntil[idx], nowMs + 1650);
          if (nowMs > this.freshAttackUntil[idx] && smE > this.shadowPeakE[idx]) {
            this.shadowPeakE[idx] = smE;
          }
        } else if (smE <= smBg * 0.35 && this.overtoneShadowUntil[idx] > nowMs + 160) {
          // Energy genuinely died out to silence -> clear shadow quickly for clean next note
          this.overtoneShadowUntil[idx] = nowMs + 160;
          this.shadowPeakE[idx] = 0;
        } else if (nowMs > this.overtoneShadowUntil[idx]) {
          this.shadowPeakE[idx] = 0;
        }
      }

      // Latch a genuine sharp independent onset surge on non-held notes (using cliff-free smoothE!)
      // ONLY when a lower harmonic parent already exists (or shadowed), so sequential octave (C4->C5),
      // twelfth (C3->G4), and RH repeats over held LH bass (C3+C4x3) trigger cleanly while premature
      // dominant-3rd attack frames (notes=[]) and unison-beating / loop-bumping overtones NEVER latch!
      const shadowed = nowMs <= this.overtoneShadowUntil[idx];
      if (this.isHeld[idx] === 0 && smE > 0 && (anyHarmonicParentHeldOrRecent || shadowed)) {
        const lowerParentAttacking =
          lowerOctEnergyRising ||
          lowerFifthEnergyRising ||
          (lowerOctIdx >= 0 &&
            (nowMs - this.lastTriggerTime[lowerOctIdx] < 110 ||
              (this.candidateFrames[lowerOctIdx] > 0 && this.candidateFrames[lowerOctIdx] <= 4))) ||
          (lowerFifthIdx >= 0 &&
            (nowMs - this.lastTriggerTime[lowerFifthIdx] < 110 ||
              (this.candidateFrames[lowerFifthIdx] > 0 && this.candidateFrames[lowerFifthIdx] <= 8)));
        const minIndepRise = shadowed ? 2.15 : 1.68;
        const minEnvRatio = shadowed ? 0.86 : 0.65;
        const envRef = shadowed
          ? Math.max(prevRecentPeak, this.shadowPeakE[idx] * 0.9)
          : prevRecentPeak;
        const exceedsDecayEnvelope = envRef <= 0 || smE >= envRef * minEnvRatio;
        const surgedIndependently =
          fastRise >= minIndepRise &&
          smE - locMin55 >= bgRef * (shadowed ? 1.4 : 0.9) &&
          exceedsDecayEnvelope &&
          !lowerParentAttacking;
        if (surgedIndependently) {
          this.freshAttackUntil[idx] = Math.max(this.freshAttackUntil[idx], nowMs + 240);
        }
      }

      const lowerFifthDominates =
        lowerFifthIdx >= 0 &&
        (smE < this.smoothE[lowerFifthIdx] * 0.72 ||
          (lowerFifthDet !== undefined &&
            det !== undefined &&
            det.score < lowerFifthDet.score * 0.78) ||
          (det !== undefined &&
            (det.cleanHarmonics ?? 2) <= 1 &&
            this.candidateFrames[lowerFifthIdx] > 0 &&
            this.candidateFrames[lowerFifthIdx] <= 9));
      const lowerOctJustSurged =
        !isSimultaneousStrongPartner &&
        ((lowerOctIdx >= 0 &&
          (nowMs - this.lastTriggerTime[lowerOctIdx] < 140 ||
            (lowerOctDet !== undefined && lowerOctEnergyRising))) ||
          (lowerFifthDominates &&
            (nowMs - this.lastTriggerTime[lowerFifthIdx] < 140 ||
              (lowerFifthDet !== undefined && lowerFifthEnergyRising))));

      // Held-key re-attack detection (time-aware, noise-floored, rise-sharpness gated!)
      if (this.isHeld[idx] === 1) {
        if (this.smoothFundE[idx] > this.peakFundSinceTrigger[idx]) {
          this.peakFundSinceTrigger[idx] = this.smoothFundE[idx];
        }
        if (this.hasDippedAfterPeak[idx] === 0) {
          if (smE >= this.peakSinceTrigger[idx]) {
            this.peakSinceTrigger[idx] = smE;
            this.dipMs[idx] = 0;
          } else if (smE < this.peakSinceTrigger[idx] * 0.78) {
            this.dipMs[idx] += dtMs;
            if (this.dipMs[idx] >= 28) {
              this.hasDippedAfterPeak[idx] = 1;
              this.minAfterPeak[idx] = smE;
              this.reattackConfirmMs[idx] = 0;
            }
          } else {
            this.dipMs[idx] = 0;
          }
        } else {
          // NEVER overwrite minAfterPeak when it hits 0 (fixes detached-repeat swallowing!)
          if (smE < this.minAfterPeak[idx]) {
            this.minAfterPeak[idx] = smE;
          }

          // Polyphonic upper-harmonic bleed guard: ONLY engage when an upper partner (M+7/12/19/24)
          // is actually detected or just triggered — NEVER on a monophonic note's own overtones!
          // (M+7's h2 = 3*f0(M) = M's h3, so RH G4 over held LH C4 surges C4's upper harmonics!)
          let upperPartnerBleed = false;
          for (const upOff of [7, 12, 19, 24]) {
            const uIdx = idx + upOff;
            if (uIdx >= NUM_NOTES) continue;
            const uDetected = detectedByMidi.has(midi + upOff);
            const uAttacking =
              nowMs - this.lastTriggerTime[uIdx] < 110 ||
              (uDetected && (this.isHeld[uIdx] === 0 || this.fastRiseE[uIdx] >= 1.55));
            if (uAttacking) {
              upperPartnerBleed = true;
              break;
            }
          }
          const fundSurgeOk =
            !upperPartnerBleed ||
            this.preDipFundE[idx] <= bgRef * 0.25 ||
            fastFund >= 1.52;

          // Decaying-fundamental guard: if the initial strike had a strong fundamental (h1) that
          // has since decayed away (< 35% of peakFund) and h1 is NOT rising on this beat crest
          // (fastFund < 1.18), an h2/h3-only unison+loop swell (e.g. C6 at 4.2 Hz beating) is
          // NOT a fresh hammer strike! (For detached returns, only gate after >=650ms so noisy
          // bass detached repeats at 180-250ms are never affected.)
          const holdElapsed = nowMs - this.lastTriggerTime[idx];
          const deadFundNow =
            this.peakFundSinceTrigger[idx] > bgRef * 1.5 &&
            this.smoothFundE[idx] < this.peakFundSinceTrigger[idx] * 0.65 &&
            fastFund < 1.28;

          // Noise-burst masking guard: if broadband bg spiked while note was masked and energy merely resumes decayed sustain
          const inBgBurstRecovery =
            nowMs <= this.bgBurstUntil[idx] && smE <= this.preDipSustainE[idx] * 1.18;

          // Multi-harmonic upper-partial confirmation: rejects single-partial h1 beating (e.g. G2=98Hz
          // beating against 100Hz AC mains hum where h2..h6 stay completely flat at ~1.0x!)
          const hasAudibleUpper = this.smoothUpperE[idx] > bgRef * 0.45;
          const upperMovesWithStrike = !hasAudibleUpper || fastUpper >= 1.26;

          // Regime A: Detached / deep-trough return while still held (brief 40–140ms key lift)
          const minA = this.minAfterPeak[idx];
          const detSnr = det?.peakSnr ?? 20;
          const deepTrough = minA < Math.max(this.peakSinceTrigger[idx] * 0.24, bgRef * 1.15);
          const detachedRiseOk =
            detSnr >= 10
              ? (rise100 >= 2.05 || fastRise >= 1.85) && smE >= minA + bgRef * 1.15
              : (rise100 >= 2.35 || fastRise >= 2.2) && smE >= minA + bgRef * 2.2;
          const detachedReturn =
            !(holdElapsed >= 650 && deadFundNow) &&
            deepTrough &&
            upperMovesWithStrike &&
            detachedRiseOk &&
            (smE + bgRef) / (minA + bgRef) >= (detSnr >= 10 ? 2.1 : 2.5);

          // Regime B: Sharp legato / overlap re-strike (35–50% overlap & loud->soft legato)
          // Strictly gated on 50–68ms fast rise + sustain floor so comb-notch chorus & unison
          // valleys well below sustain never trip!
          const noisyPenalty = detSnr < 9 ? 0.55 : detSnr < 14 ? 0.28 : 0;
          const longHoldChorusFloor =
            holdElapsed < 900 || smE >= this.peakSinceTrigger[idx] * 0.44 || detachedReturn;
          const totalLegatoRise =
            !deadFundNow &&
            longHoldChorusFloor &&
            upperMovesWithStrike &&
            fastRise >= 1.52 + noisyPenalty &&
            (smE + bgRef) / (minA + bgRef) >= 1.52 + noisyPenalty &&
            smE - locMin55 >= bgRef * 1.2;
          const phaseCompFloor = this.peakSinceTrigger[idx] * 0.44;
          const phaseCompLegatoRise =
            !deadFundNow &&
            holdElapsed < 950 &&
            detSnr >= 16 &&
            smE >= phaseCompFloor &&
            (fastUpper >= 1.75 || (fastFund >= 1.78 && upperMovesWithStrike)) &&
            fastRise >= 1.38 &&
            (smE + bgRef) / (minA + bgRef) >= 1.38 &&
            smE - locMin55 >= bgRef * 1.05;

          const surgeActive =
            !lowerOctJustSurged &&
            !inBgBurstRecovery &&
            fundSurgeOk &&
            smE > 0 &&
            (detachedReturn || totalLegatoRise || phaseCompLegatoRise);

          if (surgeActive) {
            this.reattackConfirmMs[idx] += dtMs;
            if (this.fastRise35[idx] > this.peakFast35InSurge[idx]) {
              this.peakFast35InSurge[idx] = this.fastRise35[idx];
            }
            const sharp35Ok = detachedReturn || this.peakFast35InSurge[idx] >= 1.32;
            if (this.reattackConfirmMs[idx] >= 24 && sharp35Ok) {
              const latchMs = detachedReturn ? 155 : 130;
              this.pendingReattackUntil[idx] = Math.max(
                this.pendingReattackUntil[idx],
                nowMs + latchMs
              );
              if (smE > this.pendingPeakE[idx]) {
                this.pendingPeakE[idx] = smE;
              }
            }
          } else {
            this.reattackConfirmMs[idx] = 0;
            this.peakFast35InSurge[idx] = 0;
            // Invalidate stale pendingReattackUntil if a transient speech spike already collapsed
            // back down below its latched peak or back into the held sustain tail!
            if (
              nowMs <= this.pendingReattackUntil[idx] &&
              (smE < this.pendingPeakE[idx] * 0.78 ||
                (fastRise < 1.15 && smE < this.preDipSustainE[idx] * 0.92))
            ) {
              this.pendingReattackUntil[idx] = -10000;
              this.pendingPeakE[idx] = 0;
            }
          }
        }
      }

      if (isPresent) {
        this.candidateFrames[idx] = Math.min(255, this.candidateFrames[idx] + 1);
        this.lastActiveTime[idx] = nowMs;
        if (smE > 0) {
          this.preDropoutE[idx] = smE;
        }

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
            // Only arm speechCooldown on NON-HELD notes so legato phase-splice re-strikes
            // on already-held piano keys NEVER poison speech rejection!
            const isCleanGlide =
              rejectVoice &&
              this.isHeld[idx] === 0 &&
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
          const isConfidentAttack = det.confidence >= 0.66 && rawEnergy > 0;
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
          const highNoteNoiseGuard =
            !inSpeechBand ? (midi >= 80 && peakSnr < 7.5 ? 2 : peakSnr < 9.0 ? 1 : 0) : 0;

          let strictLocked = false;
          if (!inSpeechBand || fastChordPartner) {
            strictLocked =
              this.stablePitchFrames[idx] >= Math.max(2, requiredFrames) + highNoteNoiseGuard;
          } else if ((voiceActive || noteGlided) && this.isHeld[idx] === 0) {
            strictLocked = this.stablePitchFrames[idx] >= 5;
          } else if (this.isHeld[idx] === 1 && nowMs <= this.pendingReattackUntil[idx]) {
            // Re-strike on an already crystal-locked held piano key: only needs 2 stable post-transient frames!
            strictLocked = this.stablePitchFrames[idx] >= 2;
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
          const chordLocked = clearPair &&
            this.anchorFrames[idx] >= Math.max(3, requiredFrames) &&
            f2 > 0 && d1Now <= 9 && Math.abs(1200 * Math.log2(fNow / f2)) <= 6;
          const pitchLocked =
            (strictLocked || zeroMeanLocked || chordLocked) && det.harmonicSpreadCents <= maxSpread;

          isVisuallyReady = this.isHeld[idx] === 1 || pitchLocked;
          isTriggerReady = pitchLocked;
        }

        const lowerOvertoneParentRecent =
          (lowerOctIdx >= 0 && nowMs - this.lastActiveTime[lowerOctIdx] < 320) ||
          (lowerFifthIdx >= 0 && nowMs - this.lastActiveTime[lowerFifthIdx] < 320) ||
          (lowerTwoOctIdx >= 0 && nowMs - this.lastActiveTime[lowerTwoOctIdx] < 320);
        const inOvertoneShadow = nowMs <= this.overtoneShadowUntil[idx];
        const isWeakFifthGhost =
          lowerP5Idx >= 0 &&
          ((this.isHeld[lowerP5Idx] === 1 && nowMs - this.lastTriggerTime[lowerP5Idx] >= 180) ||
            (this.isHeld[lowerP5Idx] === 0 && nowMs - this.lastActiveTime[lowerP5Idx] < 1200)) &&
          (det.fundRatio ?? 1) < 0.12 &&
          (det.cleanHarmonics ?? 2) <= 2;
        const upperOctIdx = idx + 12;
        const upperFifthIdx = idx + 19;
        const upperOctTriggered =
          upperOctIdx < NUM_NOTES && this.lastTriggerTime[upperOctIdx] > -5000;
        const upperOctHeld = upperOctTriggered && this.isHeld[upperOctIdx] === 1;
        const upperOctRecent =
          upperOctTriggered &&
          (upperOctHeld || nowMs - this.lastActiveTime[upperOctIdx] < 2400);
        const upperTriadHeld =
          upperOctRecent &&
          upperFifthIdx < NUM_NOTES &&
          this.lastTriggerTime[upperFifthIdx] > -5000 &&
          (this.isHeld[upperFifthIdx] === 1 || nowMs - this.lastActiveTime[upperFifthIdx] < 600);
        const isSubOctaveGhost =
          !verifiedAttack &&
          this.isHeld[idx] === 0 &&
          upperOctRecent &&
          (upperOctHeld || fastRise < 2.2) &&
          (((upperTriadHeld || nowMs - this.lastTriggerTime[upperOctIdx] >= 60) &&
            (det.fundRatio ?? 1) < 0.15) ||
            (nowMs - this.lastTriggerTime[upperOctIdx] >= 150 &&
              (det.peakSnr ?? 20) < 11 &&
              fastRise < 1.85 &&
              fastFund < 1.85));
        const hasLatchedFreshAttack = nowMs <= this.freshAttackUntil[idx];
        const isDyingOvertone =
          isSubOctaveGhost ||
          (this.isHeld[idx] === 0 &&
            !hasLatchedFreshAttack &&
            !isSimultaneousStrongPartner &&
            (lowerOvertoneParentRecent || inOvertoneShadow || isWeakFifthGhost));

        if (isVisuallyReady && !isDyingOvertone) {
          const outMidi = Math.max(21, Math.min(108, midi + transpose));
          activeMidis.push(outMidi);
          this.absentMs[idx] = 0;

          if (isTriggerReady) {
            const elapsed = nowMs - this.lastTriggerTime[idx];
            const sinceRelease = nowMs - this.lastReleaseTime[idx];
            const firstEver = this.lastTriggerTime[idx] < -5000;

            // Suppress dying-sustain-tail, broadband noise-burst-dropout, and octave-masked flat
            // returns across long holds! Uses time since DROPOUT and non-zero pre-dropout energy!
            const isBurstReturn =
              this.isHeld[idx] === 0 &&
              sinceRelease < 1500 &&
              this.lastReleaseWasBurst[idx] === 1 &&
              nowMs <= this.bgBurstUntil[idx] + 350 &&
              smE <= this.preDipSustainE[idx] * 1.05;
            const isFlatMaskedReturn =
              this.isHeld[idx] === 0 &&
              sinceRelease < 1500 &&
              this.lastReleaseEnergy[idx] > 0 &&
              smE <= this.lastReleaseEnergy[idx] * 1.22 &&
              fastRise < 1.32 &&
              rise100 < 1.42;
            const isDeepTail =
              this.lastReleasePeak[idx] > 0 &&
              smE < this.lastReleasePeak[idx] * 0.35 &&
              smE <= this.lastReleaseEnergy[idx] * 1.35;
            const isTailSputter =
              this.isHeld[idx] === 0 &&
              sinceRelease < 1500 &&
              this.lastReleasePeak[idx] > 0 &&
              smE < this.lastReleasePeak[idx] * 0.45 &&
              smE <= Math.max(this.lastReleaseEnergy[idx] * 1.35, smBg * 3.2) &&
              fastRise < (isDeepTail ? 2.15 : 2.0) &&
              rise100 < (isDeepTail ? 2.8 : 2.2);
            const isDyingTailReturn = isBurstReturn || isFlatMaskedReturn || isTailSputter;

            const wasReleased =
              this.isHeld[idx] === 0 &&
              rawEnergy > 0 &&
              (firstEver || elapsed >= refractoryMs) &&
              !lowerOctJustSurged &&
              !isDyingTailReturn;
            const hasReattack =
              this.isHeld[idx] === 1 &&
              this.hasDippedAfterPeak[idx] === 1 &&
              elapsed >= refractoryMs &&
              nowMs <= this.pendingReattackUntil[idx] &&
              det.confidence >= 0.52 &&
              !lowerOctJustSurged;

            if (wasReleased || hasReattack) {
              this.isHeld[idx] = 1;
              this.absentMs[idx] = 0;
              this.lastTriggerTime[idx] = nowMs;
              this.peakSinceTrigger[idx] = smE;
              this.peakFundSinceTrigger[idx] = this.smoothFundE[idx];
              this.minAfterPeak[idx] = smE;
              this.hasDippedAfterPeak[idx] = 0;
              this.dipMs[idx] = 0;
              this.reattackConfirmMs[idx] = 0;
              this.peakFast35InSurge[idx] = 0;
              this.preDipSustainE[idx] = smE;
              this.preDipFundE[idx] = this.smoothFundE[idx];
              this.pendingReattackUntil[idx] = -10000;
              this.pendingPeakE[idx] = 0;
              this.freshAttackUntil[idx] = -10000;
              this.overtoneShadowUntil[idx] = -10000;
              this.shadowPeakE[idx] = 0;
              this.lastReleasePeak[idx] = 0;
              this.lastReleaseEnergy[idx] = 0;
              this.lastReleaseWasBurst[idx] = 0;
              // Clear any premature freshAttack latched on upper overtones during this note's own attack
              for (const upOff of [12, 19, 24]) {
                const uIdx = idx + upOff;
                if (uIdx < NUM_NOTES && this.isHeld[uIdx] === 0) {
                  this.freshAttackUntil[uIdx] = -10000;
                }
              }
              triggeredMidis.push(outMidi);
              anyOnset = true;
            } else if (isDyingTailReturn) {
              this.isHeld[idx] = 1;
              this.absentMs[idx] = 0;
              this.hasDippedAfterPeak[idx] = 1;
              this.peakSinceTrigger[idx] = this.lastReleasePeak[idx] || smE;
              this.minAfterPeak[idx] = smE;
              this.reattackConfirmMs[idx] = 0;
              this.peakFast35InSurge[idx] = 0;
              this.pendingReattackUntil[idx] = -10000;
              this.pendingPeakE[idx] = 0;
            }
          }
        }
      } else {
        this.candidateFrames[idx] = Math.max(0, this.candidateFrames[idx] - 1);
        this.absentMs[idx] = Math.min(9999, this.absentMs[idx] + dtMs);
        if (this.absentMs[idx] >= 45) {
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
        const cleanKeyUp =
          this.absentMs[idx] >= 75 &&
          smE < Math.max(this.peakSinceTrigger[idx] * 0.14, smBg * 1.2);
        if (this.absentMs[idx] >= 150 || cleanKeyUp) {
          if (this.isHeld[idx] === 1) {
            this.lastReleaseTime[idx] = nowMs;
            this.lastReleasePeak[idx] = this.peakSinceTrigger[idx];
            this.lastReleaseEnergy[idx] = Math.max(this.preDropoutE[idx], smE);
            this.lastReleaseWasBurst[idx] = nowMs <= this.bgBurstUntil[idx] ? 1 : 0;
          }
          this.isHeld[idx] = 0;
          this.peakSinceTrigger[idx] = 0;
          this.peakFundSinceTrigger[idx] = 0;
          this.minAfterPeak[idx] = 0;
          this.hasDippedAfterPeak[idx] = 0;
          this.dipMs[idx] = 0;
          this.reattackConfirmMs[idx] = 0;
          this.peakFast35InSurge[idx] = 0;
          this.pendingReattackUntil[idx] = -10000;
          this.pendingPeakE[idx] = 0;
        }
      }

      this.prevEnergy[idx] = rawEnergy;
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
