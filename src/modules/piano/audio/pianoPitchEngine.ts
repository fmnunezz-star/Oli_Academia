import { midiToFrequency } from '../music/noteUtils';

export const PIANO_MIN_MIDI = 36; // C2 (Oli's 49-key lowest key)
export const PIANO_MAX_MIDI = 96; // C7 (supports 61-key & high harmonics)
const NUM_NOTES = PIANO_MAX_MIDI - PIANO_MIN_MIDI + 1;

const HI_FFT_16K = 16384;
const HI_FFT_8K = 8192;
const FAST_FFT_4K = 4096;
const MAX_HI_WINDOW_LEN = 8192;
const MAX_MED_WINDOW_LEN = 4096;
const MAX_FAST_WINDOW_LEN = 2048;
const MAX_ANALYSIS_BIN = 4200; // ~12.3 kHz @ 48kHz / 16384-pt FFT
const MAX_FAST_BIN = 1024; // ~12.0 kHz @ 48kHz / 4096-pt FFT
const MAX_HARMONICS = 14;
const MAX_PEAKS = 160;
const MAX_SHORTLIST = 18;
const DEFAULT_MIN_RMS = 0.00018; // ~-75 dBFS thermal silence floor (lets Volume-1 iPad MEMS enter FFT)

const noteF0Table = new Float32Array(NUM_NOTES);
for (let idx = 0; idx < NUM_NOTES; idx++) {
  noteF0Table[idx] = midiToFrequency(PIANO_MIN_MIDI + idx);
}

const HARMONIC_WEIGHTS = [
  1.0, 0.88, 0.72, 0.56, 0.44, 0.35, 0.28, 0.23, 0.19, 0.16, 0.13, 0.11, 0.09, 0.08
] as const;

const INHARMONICITY_GRID = [0.00025, 0, 0.00055, 0.00105] as const;

// Block length (in frames @ ~60fps) for stationary AC mains hum minimum-statistics tracking
const HUM_BLOCK_FRAMES = 28; // ~460ms
// Narrowband AC mains harmonic frequencies (50 Hz & 60 Hz grids) safely clear of all piano keys C2..C6
const AC_MAINS_HARMONICS = [50, 60, 100, 120, 150, 180, 200, 240, 250] as const;

// Precomputed zero-allocation Real-FFT (computes N-point real FFT via N/2-point complex Radix-2 FFT)
interface RealFftTables {
  fftSize: number;
  halfSize: number;
  bitRev: Uint16Array;
  cosC: Float32Array;
  sinC: Float32Array;
  cosU: Float32Array;
  sinU: Float32Array;
}

const realFftTableCache = new Map<number, RealFftTables>();

function getRealFftTables(fftSize: number): RealFftTables {
  const cached = realFftTableCache.get(fftSize);
  if (cached) return cached;
  const halfSize = fftSize >> 1;
  const quarterSize = halfSize >> 1;
  const bits = Math.log2(halfSize);
  const bitRev = new Uint16Array(halfSize);
  for (let i = 0; i < halfSize; i++) {
    let x = i;
    let rev = 0;
    for (let b = 0; b < bits; b++) {
      rev = (rev << 1) | (x & 1);
      x >>= 1;
    }
    bitRev[i] = rev;
  }
  const cosC = new Float32Array(quarterSize);
  const sinC = new Float32Array(quarterSize);
  for (let i = 0; i < quarterSize; i++) {
    const angle = (-2 * Math.PI * i) / halfSize;
    cosC[i] = Math.cos(angle);
    sinC[i] = Math.sin(angle);
  }
  const cosU = new Float32Array(halfSize);
  const sinU = new Float32Array(halfSize);
  for (let i = 0; i < halfSize; i++) {
    const angle = (-2 * Math.PI * i) / fftSize;
    cosU[i] = Math.cos(angle);
    sinU[i] = Math.sin(angle);
  }
  const tables: RealFftTables = { fftSize, halfSize, bitRev, cosC, sinC, cosU, sinU };
  realFftTableCache.set(fftSize, tables);
  return tables;
}

class RealFftRunner {
  private tables: RealFftTables;
  private re: Float32Array;
  private im: Float32Array;

  constructor(fftSize: number) {
    this.tables = getRealFftTables(fftSize);
    this.re = new Float32Array(this.tables.halfSize);
    this.im = new Float32Array(this.tables.halfSize);
  }

  public computeMagnitude(
    input: Float32Array,
    offset: number,
    len: number,
    win: Float32Array,
    normScale: number,
    maxBin: number,
    magOut: Float32Array
  ): void {
    const { halfSize, bitRev, cosC, sinC, cosU, sinU } = this.tables;
    const re = this.re;
    const im = this.im;
    re.fill(0);
    im.fill(0);

    const pairs = len >> 1;
    for (let k = 0; k < pairs; k++) {
      const i2 = k << 1;
      const rev = bitRev[k];
      re[rev] = input[offset + i2] * win[i2];
      im[rev] = input[offset + i2 + 1] * win[i2 + 1];
    }
    if ((len & 1) === 1) {
      const rev = bitRev[pairs];
      re[rev] = input[offset + len - 1] * win[len - 1];
    }

    // Iterative Radix-2 Cooley-Tukey FFT on halfSize complex points
    for (let size = 2; size <= halfSize; size <<= 1) {
      const half = size >> 1;
      const tableStep = halfSize / size;
      for (let i = 0; i < halfSize; i += size) {
        let k = 0;
        for (let j = i; j < i + half; j++) {
          const wr = cosC[k];
          const wi = sinC[k];
          const idx2 = j + half;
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

    // Unpack real spectrum 0..maxBin
    magOut[0] = Math.abs(re[0] + im[0]) * normScale;
    const limit = Math.min(maxBin, halfSize - 1);
    for (let k = 1; k <= limit; k++) {
      const mk = halfSize - k;
      const zkr = re[k];
      const zki = im[k];
      const zmkr = re[mk];
      const zmki = im[mk];
      const er = 0.5 * (zkr + zmkr);
      const ei = 0.5 * (zki - zmki);
      const or_ = 0.5 * (zki + zmki);
      const oi = 0.5 * (zmkr - zkr);
      const wr = cosU[k];
      const wi = sinU[k];
      const xr = er + (wr * or_ - wi * oi);
      const xi = ei + (wr * oi + wi * or_);
      magOut[k] = Math.sqrt(xr * xr + xi * xi) * normScale;
    }
    if (maxBin >= halfSize) {
      magOut[halfSize] = Math.abs(re[0] - im[0]) * normScale;
    }
  }
}

interface WindowEntry {
  win: Float32Array;
  sumW: number;
  sumSq: number;
}

const windowCache = new Map<string, WindowEntry>();

function getAnalysisWindow(length: number, power: number): WindowEntry {
  const key = `${length}:${power}`;
  const cached = windowCache.get(key);
  if (cached) return cached;
  const win = new Float32Array(length);
  let sumW = 0;
  let sumSq = 0;
  const denom = Math.max(1, length - 1);
  for (let i = 0; i < length; i++) {
    const t = i / denom;
    const s = Math.sin(Math.PI * (power === 1 ? t : Math.pow(t, power)));
    const w = s * s;
    win[i] = w;
    sumW += w;
    sumSq += w * w;
  }
  const entry: WindowEntry = { win, sumW, sumSq };
  windowCache.set(key, entry);
  return entry;
}

// An octave or higher integer partial can be explained by one key.
function independentPitches(a: number, b: number): boolean {
  const ratio = Math.max(a, b) / Math.min(a, b);
  return Math.abs(ratio - Math.round(ratio)) > ratio * 0.035;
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
  /** Two overlapping harmonic series verified via joint smooth-envelope excess or onset-delta flux. */
  verifiedPair?: boolean;
  /** Bass note verified via unshared odd/coprime-to-6 partials (survives rolled-off h1 under octaves). */
  verifiedRealBass?: boolean;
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
  /** Per-note fast-branch positive onset spectral flux ΔS (isolates staggered chord attacks) */
  noteFluxEnergies?: Float32Array;
}

export type PolyphonicFrame = PolyphonicFrameResult;

export interface SpectralEngineOptions {
  minRms?: number;
  maxPolyphony?: number;
  /** Chord in lesson pitch, used to evaluate guided overlapping hypotheses without hallucinating missing keys. */
  expectedMidis?: readonly number[] | null;
  /** Pitch calibration shift in semitones (default 0, e.g. -12 or +12 if a keyboard is shifted) */
  transposeSemitones?: number;
  /** Spectral SNR threshold multiplier (default 1.0; <1 more sensitive, >1 stricter for noisy rooms) */
  snrScale?: number;
}

/**
 * Dual-Resolution Zero-Allocation Polyphonic Piano Pitch Engine (~1.0-1.5 ms/frame).
 *
 * Architecture:
 * 1. High-Res Harmonic Branch:
 *    - When buffer >= 6144 (8192-sample live tablet capture): N=8192 gentle Hann (`sin(pi*t^1.25)^2`)
 *      -> 16384-pt Real-FFT (`2.93 Hz/bin`, `ENBW ~9.2 Hz`, `-6dB ~12.5 Hz`), cleanly separating bass
 *      semitones C2..B3 and close intervals (E4+F4, C3+D3, C2+E2).
 *    - When buffer < 6144 (4096-sample legacy/test mode): N=4096 (`sin(pi*t^1.45)^2`) -> 8192-pt Real-FFT.
 * 2. Fast Onset/Flux Branch:
 *    - N=2048 (`sin(pi*t^1.3)^2`) -> 4096-pt Real-FFT computing per-bin positive spectral flux ΔS(f)
 *      for staggered-chord separation (C4->C5, C3->C4, D2->D4) and crisp fast-repeat energy troughs.
 * 3. Bass-Safe Wide-Window Lower-Percentile Spectral Floor (<600 Hz: 6 sub-blocks spanning ~180 Hz,
 *    average of lowest 2 valleys) + 4-sub-flank median (>=600 Hz) + stationary 50/60 Hz AC hum tracker.
 * 4. Adaptive Piano Inharmonicity B in {0, 0.00025, 0.00055, 0.00095} across up to 14 bass partials
 *    with coprime-to-6 ({h1, h5, h7, h11, h13}) support (immune to small-speaker rolloff, desk comb
 *    notches, upright stiffness, AND Tartini sub-octave chord ghosts).
 * 5. Sparse Joint Harmonic Decomposition (Active-Set NNLS over extracted spectral peaks + parsimony
 *    root preference + smooth-envelope & onset-delta ΔS overlapping-interval verification).
 */
export class PolyphonicPitchEngine {
  private fft16k = new RealFftRunner(HI_FFT_16K);
  private fft8k = new RealFftRunner(HI_FFT_8K);
  private fft4k = new RealFftRunner(FAST_FFT_4K);

  // High-res spectrum & noise-floor buffers
  private mag = new Float32Array(MAX_ANALYSIS_BIN + 2);
  private prefixMag = new Float32Array(MAX_ANALYSIS_BIN + 3);
  private localBg = new Float32Array(MAX_ANALYSIS_BIN + 2);
  private temporalBg = new Float32Array(MAX_ANALYSIS_BIN + 2);
  private humMinCurr = new Float32Array(MAX_ANALYSIS_BIN + 2);
  private humMinPrev = new Float32Array(MAX_ANALYSIS_BIN + 2);
  private humMaxCurr = new Float32Array(MAX_ANALYSIS_BIN + 2);
  private humMaxPrev = new Float32Array(MAX_ANALYSIS_BIN + 2);
  private sal = new Float32Array(MAX_ANALYSIS_BIN + 2);
  private binToPeak = new Int16Array(MAX_ANALYSIS_BIN + 2);

  // Fast onset/flux branch buffers
  private magFast = new Float32Array(MAX_FAST_BIN + 2);
  private fastEma = new Float32Array(MAX_FAST_BIN + 2);
  private fastPeak = new Float32Array(MAX_FAST_BIN + 2);
  private prevFastPeak = new Float32Array(MAX_FAST_BIN + 2);
  private fluxFast = new Float32Array(MAX_FAST_BIN + 2);
  private hasFastEma = false;

  // Spectral peak table (SoA, zero allocations)
  private pkFreq = new Float32Array(MAX_PEAKS);
  private pkSal = new Float32Array(MAX_PEAKS);
  private pkY = new Float32Array(MAX_PEAKS);
  private pkSnr = new Float32Array(MAX_PEAKS);
  private pkBin = new Int32Array(MAX_PEAKS);

  // Per-note outputs & candidate tables
  private noteEnergies = new Float32Array(NUM_NOTES);
  private noteBgEnergies = new Float32Array(NUM_NOTES);
  private noteFundEnergies = new Float32Array(NUM_NOTES);
  private noteUpperEnergies = new Float32Array(NUM_NOTES);
  private noteFluxEnergies = new Float32Array(NUM_NOTES);

  private noteScores = new Float32Array(NUM_NOTES);
  private noteRankScores = new Float32Array(NUM_NOTES);
  private notePeakSnr = new Float32Array(NUM_NOTES);
  private noteSnrValid = new Uint8Array(NUM_NOTES);
  private noteCleanHarmonics = new Uint8Array(NUM_NOTES);
  private noteOddClean = new Uint8Array(NUM_NOTES);
  private noteNonThirdClean = new Uint8Array(NUM_NOTES);
  private noteCoprime6Clean = new Uint8Array(NUM_NOTES);
  private noteCoprime6Max = new Float32Array(NUM_NOTES);
  private noteCoprime6Sum = new Float32Array(NUM_NOTES);
  private noteOddRatio = new Float32Array(NUM_NOTES);
  private noteInharmB = new Float32Array(NUM_NOTES);
  private noteFundRatio = new Float32Array(NUM_NOTES);
  private notePeakFreq = new Float32Array(NUM_NOTES);
  private noteHarmSpread = new Float32Array(NUM_NOTES);
  private noteAlignedSpread = new Float32Array(NUM_NOTES);
  private noteAlignedClean = new Uint8Array(NUM_NOTES);
  private noteMaxH = new Uint8Array(NUM_NOTES);
  private notePeakRef = new Float32Array(NUM_NOTES);
  private noteVerifiedRealBass = new Uint8Array(NUM_NOTES);

  // Per-note × 14-harmonic matched partial tables (flat SoA, 3.4 KB each)
  private partAmp = new Float32Array(NUM_NOTES * MAX_HARMONICS);
  private partFreq = new Float32Array(NUM_NOTES * MAX_HARMONICS);
  private partSnr = new Float32Array(NUM_NOTES * MAX_HARMONICS);
  private partPeakIdx = new Int16Array(NUM_NOTES * MAX_HARMONICS);
  private partAligned = new Uint8Array(NUM_NOTES * MAX_HARMONICS);

  // Fit scratch buffers
  private harmRawFreqScratch = new Float32Array(16);
  private harmEstScratch = new Float32Array(16);
  private harmEstAltScratch = new Float32Array(16);
  private harmSnrScratch = new Float32Array(16);
  private harmOrderScratch = new Uint8Array(16);
  private harmAmpScratch = new Float32Array(16);
  private harmWeightScratch = new Float32Array(16);
  private harmIdxScratch = new Uint8Array(16);
  private flankScratch = new Float32Array(6);
  private octRatios = new Float32Array(8);
  private octObs = new Float32Array(8);

  // Joint NNLS sparse dictionary scratch (up to MAX_SHORTLIST candidates × MAX_HARMONICS peaks)
  private shortlist = new Int16Array(MAX_SHORTLIST);
  private dictPeakIdx = new Int16Array(MAX_SHORTLIST * MAX_HARMONICS);
  private dictWeight = new Float32Array(MAX_SHORTLIST * MAX_HARMONICS);
  private dictLen = new Uint8Array(MAX_SHORTLIST);
  private dictDotY = new Float32Array(MAX_SHORTLIST);
  private dictGram = new Float32Array(MAX_SHORTLIST * MAX_SHORTLIST);
  private trialX = new Float32Array(6);
  private trialSet = new Int16Array(6);
  private activeSet = new Int16Array(6);
  private activeX = new Float32Array(6);
  private activeVerified = new Uint8Array(6);
  // Zero-alloc scratch outputs for sampleHarmonicPeak & fitHarmonicSeries
  private pkOutAmp = 0;
  private pkOutSnr = 0;
  private pkOutBin = 0;
  private pkOutFreq = 0;
  private pkOutIdx = -1;
  private fitOutEstF = 0;
  private fitOutSpread = 0;
  // Short 6-frame latch when fast-branch onset-delta ΔS proves an overlapping chord partner
  private fluxPairLatch = new Uint8Array(NUM_NOTES);

  private frameCount = 0;
  private humBlockFrames = 0;
  private prevRmsWin = 0;
  private hasTemporalBg = false;
  private lastHiFftSize = 0;

  public reset() {
    this.temporalBg.fill(0);
    this.humMinCurr.fill(0);
    this.humMinPrev.fill(0);
    this.humMaxCurr.fill(0);
    this.humMaxPrev.fill(0);
    this.fastEma.fill(0);
    this.fastPeak.fill(0);
    this.prevFastPeak.fill(0);
    this.fluxFast.fill(0);
    this.fluxPairLatch.fill(0);
    this.noteEnergies.fill(0);
    this.noteBgEnergies.fill(0);
    this.noteFundEnergies.fill(0);
    this.noteUpperEnergies.fill(0);
    this.noteFluxEnergies.fill(0);
    this.frameCount = 0;
    this.humBlockFrames = 0;
    this.prevRmsWin = 0;
    this.hasTemporalBg = false;
    this.hasFastEma = false;
    this.lastHiFftSize = 0;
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
    const maxPolyphony = Math.min(4, Math.max(1, options.maxPolyphony ?? 4));
    const snrScale = Math.max(0.6, Math.min(2.2, options.snrScale ?? 1.0));

    this.noteEnergies.fill(0);
    this.noteBgEnergies.fill(0);
    this.noteFundEnergies.fill(0);
    this.noteUpperEnergies.fill(0);
    this.noteFluxEnergies.fill(0);

    if (buffer.length < 512) {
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
        noteUpperEnergies: this.noteUpperEnergies,
        noteFluxEnergies: this.noteFluxEnergies
      };
    }

    const useHiRes16k = buffer.length >= 6144;
    const hiFftSize = useHiRes16k ? HI_FFT_16K : HI_FFT_8K;
    const nHi = Math.min(buffer.length, useHiRes16k ? MAX_HI_WINDOW_LEN : MAX_MED_WINDOW_LEN);
    const offsetHi = buffer.length - nHi;
    const winPowHi = useHiRes16k ? 1.48 : 1.8;
    const { win: winHi, sumW: sumWHi, sumSq: winSumSqHi } = getAnalysisWindow(nHi, winPowHi);

    if (this.lastHiFftSize !== 0 && this.lastHiFftSize !== hiFftSize) {
      this.temporalBg.fill(0);
      this.humMinCurr.fill(0);
      this.humMinPrev.fill(0);
      this.humMaxCurr.fill(0);
      this.humMaxPrev.fill(0);
      this.hasTemporalBg = false;
      this.frameCount = 0;
      this.humBlockFrames = 0;
    }
    this.lastHiFftSize = hiFftSize;

    // 1. Single-pass RMS (full window + newest 16ms burst + windowed RMS)
    let sumRaw = 0;
    let sumRecent = 0;
    let sumWinSq = 0;
    const recentCount = Math.min(nHi, Math.max(512, Math.round(sampleRate * 0.016)));
    const recentStart = nHi - recentCount;

    for (let i = 0; i < nHi; i++) {
      const v = buffer[offsetHi + i];
      const vv = v * v;
      sumRaw += vv;
      if (i >= recentStart) sumRecent += vv;
      const wv = v * winHi[i];
      sumWinSq += wv * wv;
    }

    const rmsRaw = Math.sqrt(sumRaw / nHi);
    const rmsRecent = Math.sqrt(sumRecent / Math.max(1, recentCount));
    const rms = Math.max(rmsRaw, rmsRecent);
    const rmsWin = Math.sqrt(sumWinSq / Math.max(1, winSumSqHi));

    const belowMinRms = rms < minRms || rmsWin < minRms * 0.25;
    if (rms < minRms * 0.35 || rmsWin < minRms * 0.1) {
      // Decay fast-branch EMA gently during silence so next strike starts clean
      this.fluxPairLatch.fill(0);
      if (this.hasFastEma) {
        for (let b = 0; b <= MAX_FAST_BIN; b++) {
          this.fastEma[b] *= 0.65;
          this.prevFastPeak[b] = this.fastPeak[b];
          this.fastPeak[b] *= 0.85;
        }
      }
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
        noteUpperEnergies: this.noteUpperEnergies,
        noteFluxEnergies: this.noteFluxEnergies
      };
    }

    for (let i = 0; i < NUM_NOTES; i++) {
      if (this.fluxPairLatch[i] > 0) this.fluxPairLatch[i]--;
    }

    // 2. Dual-Branch Real-FFT:
    //    (A) High-Res Harmonic Branch (16384-pt when N>=6144, 8192-pt when N<=4096)
    const df = sampleRate / hiFftSize;
    const invDf = 1 / df;
    const maxBin = Math.min(
      MAX_ANALYSIS_BIN,
      (hiFftSize >> 1) - 2,
      Math.floor(Math.min(sampleRate * 0.45, 9500) * invDf)
    );
    const minValidBin = Math.max(3, Math.floor(58 * invDf));
    const minBgBin = Math.max(3, Math.floor(52 * invDf));
    const maxVoicePeakBin = Math.min(maxBin - 1, Math.floor(2400 * invDf));
    const humTrackMaxBin = Math.min(maxBin - 1, Math.floor(280 * invDf));
    const normScaleHi = 2 / Math.max(1, sumWHi);

    const hiRunner = useHiRes16k ? this.fft16k : this.fft8k;
    hiRunner.computeMagnitude(buffer, offsetHi, nHi, winHi, normScaleHi, maxBin, this.mag);

    //    (B) Fast Onset/Flux Branch (newest 2048 samples -> 4096-pt Real-FFT)
    const nFast = Math.min(buffer.length, MAX_FAST_WINDOW_LEN);
    const offsetFast = buffer.length - nFast;
    const { win: winFast, sumW: sumWFast } = getAnalysisWindow(nFast, 1.3);
    const dfFast = sampleRate / FAST_FFT_4K;
    const invDfFast = 1 / dfFast;
    const maxFastBin = Math.min(
      MAX_FAST_BIN,
      (FAST_FFT_4K >> 1) - 2,
      Math.floor(Math.min(sampleRate * 0.45, 8500) * invDfFast)
    );
    this.fft4k.computeMagnitude(
      buffer,
      offsetFast,
      nFast,
      winFast,
      2 / Math.max(1, sumWFast),
      maxFastBin,
      this.magFast
    );

    const fastTinyFloor = Math.max(1e-7, rmsWin * 0.008);
    const magFast = this.magFast;
    const fastEma = this.fastEma;
    const fastPeak = this.fastPeak;
    const prevFastPeak = this.prevFastPeak;
    const fluxFast = this.fluxFast;
    if (!this.hasFastEma) {
      for (let b = 0; b <= maxFastBin; b++) {
        fluxFast[b] = Math.max(0, magFast[b] - fastTinyFloor);
        fastEma[b] = magFast[b] * 0.45;
        prevFastPeak[b] = 0;
        fastPeak[b] = magFast[b];
      }
      this.hasFastEma = true;
    } else {
      for (let b = 0; b <= maxFastBin; b++) {
        const mf = magFast[b];
        const ref = fastEma[b];
        const excess = mf - Math.max(ref * 1.24, fastTinyFloor);
        fluxFast[b] = excess > 0 ? excess : 0;
        fastEma[b] = mf >= ref ? ref * 0.78 + mf * 0.22 : ref * 0.58 + mf * 0.42;
        // Capture prior peak BEFORE updating so staggered strikes compare strictly against prior envelope!
        const prevPk = fastPeak[b];
        prevFastPeak[b] = prevPk;
        fastPeak[b] = Math.max(mf, prevPk * 0.972);
      }
    }

    // Helper: probe Fast-Branch spectrum or flux near freqHz
    const probeFast = (arr: Float32Array, freqHz: number): number => {
      if (freqHz < 55 || freqHz >= maxFastBin * dfFast) return 0;
      const c = Math.round(freqHz * invDfFast);
      const lo = Math.max(2, c - 1);
      const hi = Math.min(maxFastBin, c + 1);
      let best = 0;
      for (let b = lo; b <= hi; b++) {
        if (arr[b] > best) best = arr[b];
      }
      return best;
    };

    // 3. Prefix sum of high-res magnitude spectrum
    const mag = this.mag;
    const prefix = this.prefixMag;
    prefix[0] = 0;
    for (let b = 0; b <= maxBin; b++) {
      prefix[b + 1] = prefix[b] + mag[b];
    }

    // Rescale temporal noise floor immediately after sudden downward volume drop (Vol-6 -> Vol-1)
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

    // 4. Bass-Safe Wide-Window Lower-Percentile Floor (<600 Hz) + 4-Sub-Flank Median (>=600 Hz)
    //    + Adaptive Temporal Smoothing + Stationary 50/60 Hz AC Mains Hum Tracker
    const sal = this.sal;
    const localBg = this.localBg;
    const temporalBg = this.temporalBg;
    const humMinCurr = this.humMinCurr;
    const humMinPrev = this.humMinPrev;
    const humMaxCurr = this.humMaxCurr;
    const humMaxPrev = this.humMaxPrev;
    const flank = this.flankScratch;

    sal.fill(0, 0, maxBin + 2);
    this.binToPeak.fill(-1, 0, maxBin + 2);

    const tinyFloor = Math.max(1e-7, rmsWin * 0.0012);
    const rotateHumBlock = this.humBlockFrames >= HUM_BLOCK_FRAMES;
    if (rotateHumBlock) this.humBlockFrames = 0;
    this.humBlockFrames++;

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

    const mainsBinPreTolHz = df * 0.8 + 1.5;
    let topPeakSnr = 0;
    let topPeakSal = 0;
    let topPeakBin = 0;
    let peakCount = 0;

    for (let b = minValidBin; b < maxBin; b++) {
      const binFreq = b * df;
      let spatialBg: number;

      if (binFreq < 600) {
        // Wide-window 6-sub-block lower-percentile floor below 600 Hz (C2..D5):
        // dodges adjacent bass harmonics & close chord neighbors (e.g. C4+E4+G4) without self-contamination.
        const guardHz = useHiRes16k ? (binFreq < 260 ? 14 : 18) : binFreq < 190 ? 16 : 21;
        const guard = Math.max(3, Math.round(guardHz * invDf));
        const subW = Math.max(
          3,
          Math.round((binFreq < 150 ? 16 : binFreq < 240 ? 22 : 30) * invDf)
        );
        let sc = 0;

        for (let k = 0; k < 3; k++) {
          const hi = b - guard - k * subW - 1;
          const lo = Math.max(minBgBin, hi - subW + 1);
          if (hi - lo + 1 >= 3) {
            flank[sc++] = (prefix[hi + 1] - prefix[lo]) / (hi - lo + 1);
          }
        }
        for (let k = 0; k < 3; k++) {
          const lo = b + guard + k * subW + 1;
          const hi = Math.min(maxBin, lo + subW - 1);
          if (hi - lo + 1 >= 3) {
            flank[sc++] = (prefix[hi + 1] - prefix[lo]) / (hi - lo + 1);
          }
        }

        // Inline insertion sort on <=6 elements (zero allocations)
        for (let i = 1; i < sc; i++) {
          const key = flank[i];
          let j = i - 1;
          while (j >= 0 && flank[j] > key) {
            flank[j + 1] = flank[j];
            j--;
          }
          flank[j + 1] = key;
        }

        const lowScale = useHiRes16k ? 1.38 : 1.44;
        if (sc >= 5) {
          spatialBg = 0.5 * (flank[0] + flank[1]) * lowScale;
        } else if (sc === 4) {
          spatialBg = 0.5 * (flank[0] + flank[1]) * (lowScale - 0.02);
        } else if (sc === 3) {
          spatialBg = 0.5 * (flank[0] + flank[1]) * (lowScale - 0.05);
        } else if (sc === 2) {
          spatialBg =
            flank[1] > flank[0] * 2.2 ? flank[0] * 1.24 : 0.5 * (flank[0] + flank[1]) * 1.16;
        } else if (sc === 1) {
          spatialBg = flank[0] * 1.22;
        } else {
          spatialBg = tinyFloor;
        }
      } else {
        // Above 600 Hz: 4 wide sub-flank median (unbiased on white/pink/brown noise)
        const guard = Math.max(4, Math.round(22 * invDf));
        const subW = Math.max(6, Math.round((binFreq < 1000 ? 58 : 94) * invDf));
        let sc = 0;

        let lo = Math.max(minBgBin, b - guard - subW);
        let hi = b - guard - 1;
        if (hi - lo + 1 >= 3) flank[sc++] = (prefix[hi + 1] - prefix[lo]) / (hi - lo + 1);

        lo = Math.max(minBgBin, b - guard - 2 * subW);
        hi = b - guard - subW - 1;
        if (hi - lo + 1 >= 3) flank[sc++] = (prefix[hi + 1] - prefix[lo]) / (hi - lo + 1);

        lo = b + guard + 1;
        hi = Math.min(maxBin, b + guard + subW);
        if (hi - lo + 1 >= 3) flank[sc++] = (prefix[hi + 1] - prefix[lo]) / (hi - lo + 1);

        lo = b + guard + subW + 1;
        hi = Math.min(maxBin, b + guard + 2 * subW);
        if (hi - lo + 1 >= 3) flank[sc++] = (prefix[hi + 1] - prefix[lo]) / (hi - lo + 1);

        for (let i = 1; i < sc; i++) {
          const key = flank[i];
          let j = i - 1;
          while (j >= 0 && flank[j] > key) {
            flank[j + 1] = flank[j];
            j--;
          }
          flank[j + 1] = key;
        }

        if (sc === 4) spatialBg = 0.5 * (flank[1] + flank[2]) * 1.02;
        else if (sc === 3) spatialBg = flank[1] * 1.05;
        else if (sc === 2) spatialBg = 0.5 * (flank[0] + flank[1]) * 1.12;
        else if (sc === 1) spatialBg = flank[0] * 1.2;
        else spatialBg = tinyFloor;
      }

      // Temporal smoothing of spatialBg (never absorbs narrowband peaks)
      if (!this.hasTemporalBg) {
        temporalBg[b] = spatialBg;
      } else {
        const prevTb = temporalBg[b];
        if (spatialBg < prevTb) {
          temporalBg[b] = prevTb * 0.45 + spatialBg * 0.55;
        } else {
          temporalBg[b] = prevTb + 0.06 * Math.min(spatialBg - prevTb, prevTb * 1.5 + tinyFloor);
        }
      }

      // Stationary AC mains hum tracker at exact 50/60 Hz harmonics (±1.25 Hz)
      let humFloor = 0;
      const m = mag[b];
      if (b <= humTrackMaxBin) {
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

      const peak = m - bg * 1.15;
      if (peak > 0 && m >= mag[b - 1] && m >= mag[b + 1]) {
        sal[b] = peak;
        const binSnr = m / bg;
        if (b <= maxVoicePeakBin && binSnr >= 3.8 * snrScale && peak > topPeakSal) {
          topPeakSal = peak;
          topPeakSnr = binSnr;
          topPeakBin = b;
        }
        if (binSnr >= 1.55) {
          const refFreq = refineBinLogParabolic(b) * df;
          if (peakCount < MAX_PEAKS) {
            this.pkFreq[peakCount] = refFreq;
            this.pkSal[peakCount] = peak;
            this.pkY[peakCount] = Math.pow(peak, 0.7);
            this.pkSnr[peakCount] = binSnr;
            this.pkBin[peakCount] = b;
            this.binToPeak[b] = peakCount;
            peakCount++;
          } else {
            // Replace weakest peak if this peak is stronger
            let minIdx = 0;
            let minSal = this.pkSal[0];
            for (let p = 1; p < MAX_PEAKS; p++) {
              if (this.pkSal[p] < minSal) {
                minSal = this.pkSal[p];
                minIdx = p;
              }
            }
            if (peak > minSal) {
              const oldBin = this.pkBin[minIdx];
              if (this.binToPeak[oldBin] === minIdx) this.binToPeak[oldBin] = -1;
              this.pkFreq[minIdx] = refFreq;
              this.pkSal[minIdx] = peak;
              this.pkY[minIdx] = Math.pow(peak, 0.7);
              this.pkSnr[minIdx] = binSnr;
              this.pkBin[minIdx] = b;
              this.binToPeak[b] = minIdx;
            }
          }
        }
      }
    }
    this.hasTemporalBg = true;

    let dominantPeakFreq = 0;
    if (topPeakBin > 0 && topPeakSnr >= 3.8 * snrScale) {
      dominantPeakFreq = refineBinLogParabolic(topPeakBin) * df;
    }

    const probeRawPeakMag = (freqHz: number, tolHz = 2.8): number => {
      const lo = Math.max(2, Math.floor((freqHz - tolHz) * invDf));
      const hi = Math.min(maxBin - 1, Math.ceil((freqHz + tolHz) * invDf));
      let best = 0;
      for (let b = lo; b <= hi; b++) {
        if (mag[b] > best) best = mag[b];
      }
      return best;
    };

    const mains50Mag = probeRawPeakMag(50, 2.2);
    const mains60Mag = probeRawPeakMag(60, 2.2);
    const maxFreqLimit = maxBin * df;

    // Sample strongest peak around targetFreq within tolCents (writes to class scratch fields; 0 allocs)
    const sampleHarmonicPeak = (targetFreq: number, tolCents = 55): void => {
      if (targetFreq >= maxFreqLimit || targetFreq < 58) {
        this.pkOutAmp = 0;
        this.pkOutSnr = 0;
        this.pkOutBin = 0;
        this.pkOutFreq = targetFreq;
        this.pkOutIdx = -1;
        return;
      }
      const center = targetFreq * invDf;
      const fracTol = tolCents * (1 / 1700);
      const tolBins = Math.max(1, Math.min(12, Math.ceil(center * fracTol + 1)));
      const lo = Math.max(minValidBin, Math.floor(center - tolBins));
      const hi = Math.min(maxBin - 1, Math.ceil(center + tolBins));
      let bestWeightedAmp = 0;
      let bestEffSnr = 0;
      let bestBin = Math.round(center);
      let bestRefinedFreq = targetFreq;
      let bestPeakIdx = -1;
      const invTargetFreq = 1 / targetFreq;
      const invTol = 1 / tolCents;

      for (let b = lo; b <= hi; b++) {
        const v = sal[b];
        if (v <= 0) continue;

        const pIdx = this.binToPeak[b];
        const refinedFreq = pIdx >= 0 ? this.pkFreq[pIdx] : refineBinLogParabolic(b) * df;
        const distCents = Math.abs(1731.234 * (refinedFreq - targetFreq) * invTargetFreq);
        if (distCents > tolCents) continue;
        const normD = distCents * invTol;
        const proxWeight = 1 - 0.72 * normD * normD;
        const weighted = v * proxWeight;
        if (weighted > bestWeightedAmp) {
          const bg = localBg[b] || tinyFloor;
          const rawSnr = 1.15 + v / bg;
          const effSnr = 1 + (rawSnr - 1) * proxWeight;
          bestWeightedAmp = weighted;
          bestEffSnr = effSnr;
          bestBin = b;
          bestRefinedFreq = refinedFreq;
          bestPeakIdx = pIdx;
        }
      }

      this.pkOutAmp = bestWeightedAmp;
      this.pkOutSnr = bestEffSnr;
      this.pkOutBin = bestBin;
      this.pkOutFreq = bestRefinedFreq;
      this.pkOutIdx = bestPeakIdx;
    };

    // Weighted-median f0 + clean-harmonic cents spread fitter for candidate inharmonicity B (0 allocs)
    const fitHarmonicSeries = (
      rawFreqs: Float32Array,
      estOut: Float32Array,
      estCount: number,
      candB: number,
      useLowMvue: boolean,
      peakRef: number,
      cleanHarmSnrCut: number
    ): void => {
      const harmSnr = this.harmSnrScratch;
      const harmOrd = this.harmOrderScratch;
      const harmAmp = this.harmAmpScratch;
      const wScratch = this.harmWeightScratch;
      const idxScratch = this.harmIdxScratch;

      for (let e = 0; e < estCount; e++) {
        const h = harmOrd[e];
        const comp = candB > 0 ? Math.sqrt(1 + candB * (h * h - 1)) : 1;
        estOut[e] = rawFreqs[e] / (h * comp);
      }
      if (estCount === 1) {
        this.fitOutEstF = estOut[0];
        this.fitOutSpread = 0;
        return;
      }

      let totalW = 0;
      for (let e = 0; e < estCount; e++) {
        const hOrder = harmOrd[e];
        const hw = HARMONIC_WEIGHTS[hOrder - 1] ?? 0.08;
        const snrEx = Math.min(12, Math.max(0.2, harmSnr[e] - 1.35));
        const hPrec = useLowMvue
          ? Math.min(3.2, hOrder) * Math.min(3.2, hOrder)
          : Math.min(2.2, Math.sqrt(hOrder));
        const ampExp = useLowMvue ? 0.5 : 0.75;
        const fw = hw * hPrec * snrEx * Math.pow(Math.max(1e-9, harmAmp[e] / peakRef), ampExp);
        wScratch[e] = fw;
        idxScratch[e] = e;
        totalW += fw;
      }

      for (let i = 1; i < estCount; i++) {
        const key = idxScratch[i];
        const keyVal = estOut[key];
        let j = i - 1;
        while (j >= 0 && estOut[idxScratch[j]] > keyVal) {
          idxScratch[j + 1] = idxScratch[j];
          j--;
        }
        idxScratch[j + 1] = key;
      }

      const halfW = totalW * 0.5;
      let cumW = 0;
      let medF = estOut[idxScratch[0]];
      for (let i = 0; i < estCount; i++) {
        const k = idxScratch[i];
        cumW += wScratch[k];
        if (cumW >= halfW) {
          medF = estOut[k];
          break;
        }
      }

      const invMed = 1 / medF;
      let inNum = 0;
      let inDen = 0;
      for (let e = 0; e < estCount; e++) {
        const devC = Math.abs(1731.234 * (estOut[e] - medF) * invMed);
        if (devC <= 10) {
          inNum += estOut[e] * wScratch[e];
          inDen += wScratch[e];
        }
      }
      const estF = inDen > 0 ? inNum / inDen : medF;

      let spreadCount = 0;
      let sumDev = 0;
      const invEst = 1 / estF;
      for (let e = 0; e < estCount; e++) {
        if (harmSnr[e] < cleanHarmSnrCut) continue;
        sumDev += Math.abs(1731.234 * (estOut[e] - estF) * invEst);
        spreadCount++;
      }
      this.fitOutEstF = estF;
      this.fitOutSpread = spreadCount >= 2 ? sumDev / spreadCount : 0;
    };

    // 5. Score all 61 candidates (MIDI 36..96) with adaptive inharmonicity B & coprime-to-6 bass support
    const maxFreqCut = maxFreqLimit * 0.98;
    const activeHarmSnrCut = 2.0 * Math.pow(snrScale, 0.45);
    const cleanHarmSnrCut = 2.45 * Math.pow(snrScale, 0.5);
    const minMultiPeakSnr = 2.95 * snrScale;
    const minSinglePeakSnr = 6.2 * snrScale;
    const minMultiSnrSum = 1.65 * snrScale;
    const minSingleSnrSum = 1.75 * snrScale;

    const harmRawFreq = this.harmRawFreqScratch;
    const harmEst = this.harmEstScratch;
    const harmEstAlt = this.harmEstAltScratch;
    const harmSnr = this.harmSnrScratch;
    const harmOrd = this.harmOrderScratch;
    const harmAmp = this.harmAmpScratch;

    this.noteScores.fill(0);
    this.noteRankScores.fill(0);
    this.noteSnrValid.fill(0);
    this.noteVerifiedRealBass.fill(0);

    for (let idx = 0; idx < NUM_NOTES; idx++) {
      const f0 = noteF0Table[idx];
      const normMaxH = f0 < 1200 ? 5 : 4;
      const energyMaxH = f0 < 200 ? 6 : normMaxH;
      const maxH =
        f0 < 100 ? 14 : f0 < 165 ? 12 : f0 < 270 ? 9 : f0 < 600 ? 7 : normMaxH;
      this.noteMaxH[idx] = maxH;
      const baseOff = idx * MAX_HARMONICS;

      const probeB = f0 < 140 ? 0.00042 : f0 < 270 ? 0.00032 : 0.00025;

      let weightedAmpSum = 0;
      let weightedSnrSum = 0;
      let weightNorm = 0;
      let energyWeightNorm = 0;
      let rawExcessSum = 0;
      let rawBgSum = 0;
      let fundExcess = 0;
      let upperExcessSum = 0;
      let fastEnergySum = 0;
      let fastFundE = 0;
      let fastUpperSum = 0;
      let fluxSum = 0;

      let activeHarmonics = 0;
      let cleanHarmonics = 0;
      let maxHarmonicAmp = 0;
      let secondMaxHarmonicAmp = 0;
      let maxHarmonicSnr = 0;
      let estCount = 0;

      for (let h = 1; h <= maxH; h++) {
        const probeStretch = h >= 6 ? Math.sqrt(1 + probeB * (h * h - 1)) : 1;
        const hFreq = f0 * h * probeStretch;
        if (hFreq > maxFreqCut) {
          this.partAmp[baseOff + h - 1] = 0;
          this.partSnr[baseOff + h - 1] = 0;
          this.partPeakIdx[baseOff + h - 1] = -1;
          this.partAligned[baseOff + h - 1] = 0;
          continue;
        }
        const w = HARMONIC_WEIGHTS[h - 1] ?? 0.08;
        const tolC = h >= 8 ? 68 : 55;
        sampleHarmonicPeak(hFreq, tolC);
        const amp = this.pkOutAmp;
        const snr = this.pkOutSnr;
        const pkBin = this.pkOutBin;
        const pkRefinedFreq = this.pkOutFreq;
        const pkPeakIdx = this.pkOutIdx;

        if (h <= normMaxH) weightNorm += w;
        if (h <= energyMaxH) {
          energyWeightNorm += w;
          rawExcessSum += w * amp;
          const bgBin =
            amp > 0
              ? pkBin
              : Math.min(maxBin - 1, Math.max(minValidBin, Math.round(hFreq * invDf)));
          rawBgSum += w * localBg[bgBin];
          if (h === 1) fundExcess = amp;
          else upperExcessSum += w * amp;

          // Fast-branch spectral flux & crisp envelope energy (for staggered chords & 8192 repeats)
          const fFlux = probeFast(fluxFast, hFreq);
          fluxSum += w * fFlux;
          if (useHiRes16k) {
            const fMag = probeFast(magFast, hFreq);
            const fExc = Math.max(0, fMag - localBg[bgBin] * 1.15);
            fastEnergySum += w * fExc;
            if (h === 1) fastFundE = fExc;
            else fastUpperSum += w * fExc;
          }
        }

        const snrWeight =
          h >= 8
            ? snr <= 2.1
              ? 0
              : snr >= 2.8
                ? 1
                : (snr - 2.1) / 0.7
            : snr <= 1.25
              ? 0
              : snr >= 2.0
                ? 1
                : (snr - 1.25) / 0.75;
        const effAmp = amp * snrWeight;

        this.partAmp[baseOff + h - 1] = effAmp;
        this.partFreq[baseOff + h - 1] = pkRefinedFreq;
        this.partSnr[baseOff + h - 1] = snr;
        this.partPeakIdx[baseOff + h - 1] = effAmp > 0 ? pkPeakIdx : -1;
        this.partAligned[baseOff + h - 1] = 0;

        weightedAmpSum += w * effAmp;
        if (h > normMaxH && effAmp > 0) {
          weightNorm += w * 0.65;
        }
        if (effAmp > maxHarmonicAmp) {
          secondMaxHarmonicAmp = maxHarmonicAmp;
          maxHarmonicAmp = effAmp;
        } else if (effAmp > secondMaxHarmonicAmp) {
          secondMaxHarmonicAmp = effAmp;
        }
        if (snr > maxHarmonicSnr) maxHarmonicSnr = snr;

        // Accumulate noise-gating SNR sum up to h<=7 (or genuinely clean h>=8) so noise stays at 0 FP
        if (snr > 1.45 && (h <= 7 || snr >= cleanHarmSnrCut)) {
          const logSnr = Math.min(3.8, Math.log(snr / 1.45));
          weightedSnrSum += w * logSnr;
        }

        if (snr >= activeHarmSnrCut && amp > 0) {
          activeHarmonics++;
          if (snr >= cleanHarmSnrCut) cleanHarmonics++;
          if (h <= 12 && estCount < 12) {
            harmRawFreq[estCount] = pkRefinedFreq;
            harmSnr[estCount] = snr;
            harmOrd[estCount] = h;
            harmAmp[estCount] = amp;
            estCount++;
          }
        }
      }

      // Store cliff-free noteEnergies (blending fast-branch trough on 8192-sample live mic so
      // 180ms repeated strikes & key-ups never blur across the 170ms window!)
      const normDiv = energyWeightNorm > 0 ? Math.pow(energyWeightNorm, 0.46) : 1;
      const hiE = rawExcessSum / normDiv;
      const hiBg = rawBgSum / normDiv;
      const hiUpper = upperExcessSum / normDiv;
      if (useHiRes16k) {
        const fastE = fastEnergySum / normDiv;
        const fastUpper = fastUpperSum / normDiv;
        this.noteEnergies[idx] = fastE < hiE * 0.78 ? Math.min(hiE, fastE * 1.28) : hiE;
        this.noteFundEnergies[idx] =
          fastFundE < fundExcess * 0.78 ? Math.min(fundExcess, fastFundE * 1.28) : fundExcess;
        this.noteUpperEnergies[idx] =
          fastUpper < hiUpper * 0.78 ? Math.min(hiUpper, fastUpper * 1.28) : hiUpper;
      } else {
        this.noteEnergies[idx] = hiE;
        this.noteFundEnergies[idx] = fundExcess;
        this.noteUpperEnergies[idx] = hiUpper;
      }
      this.noteBgEnergies[idx] = hiBg;
      this.noteFluxEnergies[idx] = fluxSum / normDiv;

      if (maxHarmonicAmp <= 0 || weightNorm === 0) {
        this.notePeakSnr[idx] = 0;
        this.noteCleanHarmonics[idx] = 0;
        this.noteOddClean[idx] = 0;
        this.noteNonThirdClean[idx] = 0;
        this.noteCoprime6Clean[idx] = 0;
        this.noteCoprime6Max[idx] = 0;
        this.noteCoprime6Sum[idx] = 0;
        this.noteOddRatio[idx] = 0;
        this.noteFundRatio[idx] = 0;
        this.notePeakFreq[idx] = f0;
        this.noteHarmSpread[idx] = 0;
        this.noteAlignedSpread[idx] = 0;
        this.noteAlignedClean[idx] = 0;
        this.notePeakRef[idx] = 0;
        continue;
      }

      const hiResNoiseSnrFloor = useHiRes16k
        ? cleanHarmonics <= 2
          ? (idx >= 44 ? 4.3 : 3.7) * snrScale
          : minMultiPeakSnr
        : minMultiPeakSnr;
      const isMultiHarmonicTone =
        cleanHarmonics >= 2 &&
        maxHarmonicSnr >= hiResNoiseSnrFloor &&
        weightedSnrSum >= minMultiSnrSum;
      const isPureTone =
        maxHarmonicSnr >= minSinglePeakSnr && weightedSnrSum >= minSingleSnrSum;
      const snrValid = isMultiHarmonicTone || isPureTone;

      const peakRef = Math.max(maxHarmonicAmp, 1e-9);
      this.notePeakRef[idx] = peakRef;

      // Adaptive Inharmonicity B fitting across {0.00025, 0, 0.00055, 0.00105}:
      // - Keep deterministic B=0.00025 (h<=7) for pitch-tracking estF/spread in the speech band (>=200 Hz)
      //   so B=0 human humming NEVER gets artificially smoothed frequency/spread!
      // - Select bestB (with matching alignEstF) for partial alignment (supports B=0 digital,
      //   B~0.0003 grand, and B~0.0010 upright pianos!) and for deep bass (<200 Hz) spread precision.
      let estF = f0;
      let alignEstF = f0;
      let spread = 0;
      let bestB = 0.00025;

      if (estCount >= 1) {
        const useLowMvue = f0 < 260;
        const maxEstH = f0 >= 200 ? 7 : 6;
        let baseEstCount = 0;
        for (let e = 0; e < estCount; e++) {
          if (harmOrd[e] <= maxEstH) baseEstCount++;
          else break;
        }
        if (baseEstCount === 0) baseEstCount = estCount;
        fitHarmonicSeries(
          harmRawFreq,
          harmEst,
          baseEstCount,
          INHARMONICITY_GRID[0],
          useLowMvue,
          peakRef,
          cleanHarmSnrCut
        );
        // Keep estF ALWAYS deterministic at B=0.00025 so noisy bass frames never jitter ±20c by flipping B!
        estF = this.fitOutEstF;
        alignEstF = estF;
        spread = this.fitOutSpread;
        bestB = INHARMONICITY_GRID[0];

        if (estCount >= 2 && (f0 < 280 || spread > 1.8)) {
          let bestSpread = spread;
          if (baseEstCount !== estCount) {
            fitHarmonicSeries(
              harmRawFreq,
              harmEstAlt,
              estCount,
              INHARMONICITY_GRID[0],
              useLowMvue,
              peakRef,
              cleanHarmSnrCut
            );
            bestSpread = this.fitOutSpread;
          }
          for (let bi = 1; bi < INHARMONICITY_GRID.length; bi++) {
            const candB = INHARMONICITY_GRID[bi];
            if (candB > 0.0005 && estCount < 3) continue;
            fitHarmonicSeries(
              harmRawFreq,
              harmEstAlt,
              estCount,
              candB,
              useLowMvue,
              peakRef,
              cleanHarmSnrCut
            );
            if (this.fitOutSpread + 0.75 < bestSpread) {
              bestSpread = this.fitOutSpread;
              bestB = candB;
              if (candB > 0.0004) {
                alignEstF = this.fitOutEstF;
              }
            }
          }
          // For real upright pianos (B ~ 0.0009-0.0012) with >=4 clean bass partials, reflect improved partial alignment in spread
          if (f0 < 200 && estCount >= 4 && bestSpread + 2.5 < spread) {
            spread = bestSpread;
          }
        }
      }

      // Outlier-resistant reference for rich multi-partial bass notes in chords:
      // when a louder partner note shares ONE partial with this bass note (e.g. A4=4*A2 in A2+A4,
      // G4=3*C3 in C3+G4, 5*Eb2≈6*C2 in C2+Eb2), normalizing by maxHarmonicAmp alone crushes the
      // bass note's own odd/coprime partials by 3-5x. Requiring cleanHarmonics>=6 prevents weak
      // 4-peak coincidences (e.g. A3 on 44.1kHz C2) from being boosted, while Tartini ghosts stay at coprime6Clean=0.
      const ownPeakRef =
        f0 < 260 &&
        cleanHarmonics >= 6 &&
        secondMaxHarmonicAmp >= peakRef * 0.1 &&
        maxHarmonicAmp > secondMaxHarmonicAmp * 1.65
          ? Math.max(secondMaxHarmonicAmp, peakRef * 0.25)
          : peakRef;

      // Re-verify alignment of all partials h=1..maxH against fitted (alignEstF, bestB)
      let oddAmpSum = 0;
      let evenAmpSum = 0;
      let oddClean = 0;
      let nonThirdClean = 0;
      let coprime6Clean = 0;
      let coprime6Max = 0;
      let coprime6Sum = 0;
      let alignedCleanCount = 0;
      let alignedSpreadSum = 0;
      let oddMax = 0;
      let nonThirdMax = 0;
      let h5StrictHarm = false;

      const r1 = this.partAmp[baseOff] / peakRef;
      const r2 = maxH >= 2 ? this.partAmp[baseOff + 1] / peakRef : 0;
      const r3 = maxH >= 3 ? this.partAmp[baseOff + 2] / peakRef : 0;
      const r6 = maxH >= 6 ? this.partAmp[baseOff + 5] / peakRef : 0;
      const r1Own = this.partAmp[baseOff] / ownPeakRef;
      const r2Own = maxH >= 2 ? this.partAmp[baseOff + 1] / ownPeakRef : 0;
      const r3Own = maxH >= 3 ? this.partAmp[baseOff + 2] / ownPeakRef : 0;
      const r4Own = maxH >= 4 ? this.partAmp[baseOff + 3] / ownPeakRef : 0;
      const r5Own = maxH >= 5 ? this.partAmp[baseOff + 4] / ownPeakRef : 0;
      const r6Own = maxH >= 6 ? this.partAmp[baseOff + 5] / ownPeakRef : 0;
      const r7Own = maxH >= 7 ? this.partAmp[baseOff + 6] / ownPeakRef : 0;
      const r8Own = maxH >= 8 ? this.partAmp[baseOff + 7] / ownPeakRef : 0;

      for (let h = 1; h <= maxH; h++) {
        const a = this.partAmp[baseOff + h - 1];
        if (a <= 0) continue;
        const rf = this.partFreq[baseOff + h - 1];
        const snr = this.partSnr[baseOff + h - 1];
        const w = HARMONIC_WEIGHTS[h - 1] ?? 0.08;
        const r = a / ownPeakRef;

        let aligned = true;
        let devC = 0;
        let rawCents5 = 0;
        if (estCount >= 2 && rf > 0) {
          const expH = alignEstF * h * (bestB > 0 ? Math.sqrt(1 + bestB * (h * h - 1)) : 1);
          devC = Math.abs(1731.234 * (rf - expH) / expH);
          // Equal-tempered chord tones sit +13.7c (5x), -31.2c (7x), +51c (11x), +41c (13x) off!
          const maxDev =
            h === 1
              ? 35
              : h <= 4
                ? 24
                : h === 5
                  ? 10.2
                  : h === 7 || h === 11 || h === 13
                    ? 14.0
                    : 18;
          if (devC > maxDev) aligned = false;
          // Extra guard on h=5: reject equal-tempered major-3rd (+13.7c) when B=0 OR when adaptive B>0
          // was fitted on a sub-octave Tartini triad ghost (r1=0, r6>=0.25, no h7, e.g. F3+A3+C4 -> F2)!
          // Always measure rawCents5 against deterministic low-order `estF` so high triad partials
          // (e.g. h10=4*A3) never shift the anchor upward and hide +13.7c ET thirds!
          const h7Present = maxH >= 7 && this.partAmp[baseOff + 6] >= ownPeakRef * 0.04;
          if (h === 5) {
            rawCents5 = (1731.234 * (rf - estF * 5)) / Math.max(1, estF * 5);
            if (
              aligned &&
              (bestB === 0 || (f0 < 240 && r1Own < 0.06 && !h7Present && r6Own >= 0.25)) &&
              rawCents5 > 10.8
            ) {
              aligned = false;
            }
          }
        }
        this.partAligned[baseOff + h - 1] = aligned ? 1 : 0;

        if (!aligned) continue;
        if (snr >= cleanHarmSnrCut) {
          alignedCleanCount++;
          alignedSpreadSum += devC;
        }
        // Strictly harmonic h5 (|devC|<=6c & rawCents5<=5.5c) — impossible for ET major-3rd (+13.7c) even with ±2c unison!
        if (h === 5 && snr >= cleanHarmSnrCut && devC <= 6.0 && rawCents5 <= 5.5) {
          h5StrictHarm = true;
        }

        if (h % 2 === 1) {
          oddAmpSum += w * a;
          const ow = h === 1 ? 1.0 : h === 3 ? 0.92 : h === 5 ? 0.88 : h === 7 ? 0.84 : 0.78;
          if (r * ow > oddMax) oddMax = r * ow;
          if (snr >= cleanHarmSnrCut) oddClean++;
        } else {
          evenAmpSum += w * a;
        }

        if (h % 3 !== 0) {
          const nw = h === 1 ? 1.0 : h === 2 ? 0.9 : h === 4 ? 0.82 : 0.8;
          if (r * nw > nonThirdMax) nonThirdMax = r * nw;
          if (snr >= cleanHarmSnrCut) nonThirdClean++;
        }

        if (h % 2 !== 0 && h % 3 !== 0) {
          // Coprime-to-6 partials: h = 1, 5, 7, 11, 13 (impossible for 2:3 / 3:4 / 4:5 ET chords to fake!)
          const cw = h === 1 ? 1.0 : h === 5 ? 0.92 : h === 7 ? 0.88 : h === 11 ? 0.82 : 0.78;
          if (r * cw > coprime6Max) coprime6Max = r * cw;
          coprime6Sum += r;
          if (snr >= cleanHarmSnrCut) coprime6Clean++;
        }
      }

      let harmonicValidity = 1.0;

      // Guard 1: Reject even-only sub-octave aliases (true note is M+12)
      if (oddMax < 0.06 || (oddClean === 0 && r1 < 0.12 && r2 >= 0.45)) {
        harmonicValidity *= 0.12;
      } else if (r1Own < 0.05 && oddMax < 0.12 && r2Own > 0.4) {
        harmonicValidity *= 0.25;
      }

      const h7Clean =
        maxH >= 7 &&
        this.partAligned[baseOff + 6] === 1 &&
        this.partSnr[baseOff + 6] >= cleanHarmSnrCut &&
        this.partAmp[baseOff + 6] >= ownPeakRef * 0.06;
      const r9Own = maxH >= 9 ? this.partAmp[baseOff + 8] / ownPeakRef : 0;
      const r10Own = maxH >= 10 ? this.partAmp[baseOff + 9] / ownPeakRef : 0;

      // Guard 2: Reject 3k-only sub-twelfth aliases (true note is M+19) or empty-low-band sub-aliases
      // (blocks E2->G#2, D2->B2, E2->C#3, C2+G2->F2/F#2, and V6->V1 pink-noise C3->G4 where h2,h4,h5 are all zero!)
      const r4 = maxH >= 4 ? this.partAmp[baseOff + 3] / peakRef : 0;
      if (
        nonThirdMax < 0.06 ||
        (r3Own >= 0.45 && (r6Own >= 0.25 || r9Own >= 0.2) && r2Own < 0.06 && r4Own < 0.06 && r5Own < 0.06)
      ) {
        harmonicValidity *= 0.12;
      } else if (f0 < 250 && r1Own < 0.06 && r2Own < 0.06 && r3Own < 0.06) {
        if (
          !(
            f0 < 125 &&
            alignedCleanCount >= 4 &&
            nonThirdClean >= 3 &&
            ((coprime6Clean >= 2 && coprime6Sum >= 0.25) ||
              (h7Clean && r7Own >= 0.22 && this.partSnr[baseOff + 6] >= 6.0 * snrScale))
          )
        ) {
          harmonicValidity *= 0.08;
        }
      } else if (f0 < 250 && r1Own < 0.75 && r2Own < 0.08 && r3Own < 0.08 && r4Own < 0.08) {
        harmonicValidity *= 0.08;
      }

      // Guard 1B/1C unified (Coprime-to-6 Tartini Immunity + Rolled-Off Bass Preservation!):
      // Real rolled-off bass (even through 300-400Hz HPF + desk comb notch wiping h5 + upright B=0.001,
      // dark 6-harmonic & mellow 4-5 harmonic 49-key bass patches, or in C2+E4 / A2+A4 / C2+G#2 / C#2+G2
      // where a partner note masks/collides with one partial!) retains genuine coprime/odd/finite-harmonic
      // proof, whereas Tartini ghosts (C4+F4->F3, C4+G4->C3, F3+A3+C4->F2) fail!
      const combNotchedH7Bass =
        f0 < 145 &&
        h7Clean &&
        oddClean >= 2 &&
        nonThirdClean >= 3 &&
        alignedCleanCount >= 5 &&
        (alignedCleanCount >= 2 ? alignedSpreadSum / alignedCleanCount : spread) <= 7.5 &&
        (r2Own >= 0.25 || r3Own >= 0.14);
      // A single strong aligned h7 (-31.2c off ET!) or strictly harmonic h5 (<=5.5c, impossible for +13.7c ET maj3)
      // proves a deep rolled-off bass string even when room notches or chord collisions wipe its other odd partials.
      const strongSingleCoprimeBass =
        f0 < 130 &&
        alignedCleanCount >= 4 &&
        nonThirdClean >= 3 &&
        (r2Own >= 0.35 || r4Own >= 0.5) &&
        spread <= 10.5 &&
        ((h7Clean && r7Own >= 0.22 && this.partSnr[baseOff + 6] >= 6.0 * snrScale) ||
          (h5StrictHarm &&
            r5Own >= 0.24 &&
            this.partSnr[baseOff + 4] >= 6.5 * snrScale &&
            (r2Own >= 0.4 || r3Own >= 0.15)));
      const mellow4HarmBass =
        f0 < 240 &&
        r7Own < 0.04 &&
        r9Own < 0.04 &&
        r10Own < 0.04 &&
        ((r2Own >= 0.3 &&
          r3Own >= 0.12 &&
          r4Own >= 0.06 &&
          r5Own < 0.04 &&
          ((r6Own < 0.04 && r8Own < 0.04) ||
            (r4Own >= 0.1 && r6Own < 0.35 && r8Own < 0.025) ||
            (f0 < 145 && r1Own >= 0.015 && r3Own >= 0.16 && r3Own <= 0.65 && r4Own >= 0.35))) ||
          (f0 < 145 &&
            r2Own >= 0.08 &&
            r3Own >= 0.5 &&
            r4Own >= 0.25 &&
            h5StrictHarm &&
            r5Own >= 0.08 &&
            r5Own <= 0.45 &&
            r6Own < 0.04 &&
            r8Own < 0.04 &&
            spread <= 6.5));
      const missingH1AndH2 = r1Own < 0.05 && r2Own < 0.08;
      // Dark 6-harmonic rolled-off bass ONLY triggers when h1 is rolled off & h2 is rolled off (<0.35)
      // and h7/h8 are absent (closes the 0.08..0.35 gap for C#2/D2/A#2 while never matching triads like
      // F3+A3+C4 where r2=1.00, h8 is strong, and ET h5 sits at +13.7c >> h5StrictHarm's 5.5c limit!).
      const dark6HarmBass =
        r1Own < 0.05 &&
        r2Own < 0.35 &&
        f0 < 130 &&
        h5StrictHarm &&
        r3Own >= 0.14 &&
        r4Own >= 0.2 &&
        r5Own >= 0.055 &&
        this.partSnr[baseOff + 4] >= 6.0 * snrScale &&
        r6Own >= 0.08 &&
        r7Own < 0.08 &&
        r8Own < 0.08 &&
        oddClean >= 2 &&
        nonThirdClean >= 3 &&
        spread <= 8.5;
      const hasRealRolledOffBass = missingH1AndH2
        ? (coprime6Clean >= 2 && coprime6Sum >= 0.18 && nonThirdClean >= 3 && alignedCleanCount >= 4) ||
          (f0 < 140 && r3Own >= 0.16 && h7Clean && oddClean >= 3 && nonThirdClean >= 4) ||
          combNotchedH7Bass ||
          strongSingleCoprimeBass ||
          dark6HarmBass
        : (coprime6Clean >= 2 && coprime6Sum >= 0.18) ||
          (f0 < 140 && r3Own >= 0.16 && h7Clean && oddClean >= 3 && nonThirdClean >= 4) ||
          combNotchedH7Bass ||
          strongSingleCoprimeBass ||
          dark6HarmBass ||
          mellow4HarmBass ||
          (f0 < 250 && r3Own >= 0.18 && coprime6Max >= 0.13 && (r2Own >= 0.12 || coprime6Clean >= 2)) ||
          (r1Own >= 0.035 && coprime6Max >= 0.055) ||
          (f0 < 95 && r2Own >= 0.45 && r3Own >= 0.14 && r6Own < 0.04) ||
          (f0 < 500 &&
            r3 >= 0.82 &&
            r2 >= 0.11 &&
            r2 <= 0.48 &&
            r6 < 0.035 &&
            this.partSnr[baseOff + 2] >= 8.0 * snrScale &&
            this.partSnr[baseOff + 1] >= (f0 < 125 ? 2.0 : 3.0) * snrScale) ||
          (r2Own >= 0.4 && r3Own >= 0.24 && coprime6Max >= 0.085 && r6Own < 0.28);
      const hasUpperCoprime6 =
        r5Own >= 0.04 ||
        r7Own >= 0.04 ||
        (maxH >= 11 && this.partAmp[baseOff + 10] >= ownPeakRef * 0.04) ||
        (maxH >= 13 && this.partAmp[baseOff + 12] >= ownPeakRef * 0.04);
      const isNoisyFakeH1 =
        f0 < 250 &&
        r1Own > 0 &&
        r1Own < 0.32 &&
        this.partSnr[baseOff] < 4.5 * snrScale &&
        maxHarmonicSnr >= 10 * snrScale &&
        !hasUpperCoprime6 &&
        r2Own >= 0.5 &&
        r4Own >= 0.5;
      const emptyLowOddComposite =
        f0 >= 78 &&
        f0 < 260 &&
        r1Own < 0.04 &&
        r3Own < 0.04 &&
        r7Own < 0.04 &&
        r9Own < 0.04;
      if (
        emptyLowOddComposite ||
        (f0 < 500 && r1Own < 0.075 && !hasRealRolledOffBass) ||
        (isNoisyFakeH1 && !mellow4HarmBass)
      ) {
        harmonicValidity *= 0.1;
      }

      // Guard: Off-pitch h1 hum/IMD line posing as sub-octave (e.g. 100 Hz hum at +35c under G3=196 Hz,
      // or 150 Hz hum at +37c pairing with h8=3*G4 under D3=146.8 Hz)
      const h1RawFreq = this.partFreq[baseOff];
      if (
        maxHarmonicSnr >= 5.0 * snrScale &&
        r1 > 0 &&
        (r1 < 0.75 || (oddClean <= 1 && (r2 >= 0.25 || r4 >= 0.25))) &&
        r3 < 0.12 &&
        coprime6Clean <= 1 &&
        h1RawFreq > 0 &&
        estCount >= 2
      ) {
        const h1DevCents = Math.abs(1731.234 * (h1RawFreq - estF) / Math.max(1, estF));
        const h1NomCents = Math.abs(1731.234 * (h1RawFreq - f0) / Math.max(1, f0));
        if (
          (h1DevCents > 18 && h1NomCents > 18) ||
          (r2 >= 0.82 && r1 < 0.24 && h1DevCents > 10 && h1NomCents > 10)
        ) {
          harmonicValidity *= 0.12;
        }
      }

      // Guard 3: Sub-C2 AC mains hum rejection (50 Hz -> 100/150/200 Hz; 60 Hz -> 120/180/240 Hz)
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
          // Even when the 50Hz biquad notch suppresses mains50Mag, 100Hz+150Hz remain paired
          // with empty piano harmonics r2..r4 (< 0.12)!
          const sparseHarmonics = r2 < 0.08 && r3 < 0.12 && r4 < 0.12;
          if (
            (mains50Mag > h1Ref * 0.65 && companion > h1Ref * 0.2) ||
            (sparseHarmonics && companion > h1Ref * (estF > 125 ? 0.65 : 0.28))
          ) {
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
          if (mains60Mag > h1Ref * 0.65 && companion > h1Ref * 0.2) isMainsHum = true;
        }
      }

      const harmonicBonus =
        activeHarmonics <= 1 ? 0.86 : 0.92 + Math.min(0.68, activeHarmonics * 0.12);
      const fundBonus =
        r1 > 0.1 ? 1.12 : r1 > 0.05 ? 1.06 : f0 < 260 && oddClean >= 2 ? 1.05 : 0.96;
      const balanceFactor = oddMax > 0.08 && nonThirdMax > 0.08 ? 1.0 : 0.35;

      const ampScore =
        (weightedAmpSum / Math.pow(weightNorm, 0.46)) *
        harmonicValidity *
        harmonicBonus *
        fundBonus *
        balanceFactor;
      const snrBoost = Math.min(3.1, Math.max(0.2, weightedSnrSum / 1.4));
      const finalValid = snrValid && !isMainsHum && harmonicValidity >= 0.2 && balanceFactor > 0.4;

      const alignedSpread = alignedCleanCount >= 2 ? alignedSpreadSum / alignedCleanCount : spread;
      const alignedR1 = this.partAligned[baseOff] === 1 ? r1 : 0;
      const bassSpreadOk =
        spread <= 11.5 ||
        (alignedCleanCount >= 4 &&
          alignedCleanCount * 2 >= cleanHarmonics &&
          alignedSpread <= 7.0 &&
          oddClean >= 3);

      this.noteScores[idx] = finalValid ? ampScore : 0;
      this.noteRankScores[idx] = finalValid ? ampScore * snrBoost : 0;
      this.notePeakSnr[idx] = maxHarmonicSnr;
      this.noteSnrValid[idx] = finalValid ? 1 : 0;
      this.noteCleanHarmonics[idx] = cleanHarmonics;
      this.noteOddClean[idx] = oddClean;
      this.noteNonThirdClean[idx] = nonThirdClean;
      this.noteCoprime6Clean[idx] = coprime6Clean;
      this.noteCoprime6Max[idx] = coprime6Max;
      this.noteCoprime6Sum[idx] = coprime6Sum;
      this.noteOddRatio[idx] = oddAmpSum / Math.max(evenAmpSum, 1e-9);
      this.noteInharmB[idx] = bestB;
      this.noteFundRatio[idx] = alignedR1;
      this.notePeakFreq[idx] = estF;
      this.noteHarmSpread[idx] = spread;
      this.noteAlignedSpread[idx] = alignedSpread;
      this.noteAlignedClean[idx] = alignedCleanCount;
      this.noteVerifiedRealBass[idx] =
        finalValid &&
        f0 < 280 &&
        bassSpreadOk &&
        ((r1Own >= 0.16 && this.partSnr[baseOff] >= 4.5 * snrScale && oddClean >= 2) ||
          (oddClean >= 2 && coprime6Clean >= 2 && coprime6Sum >= 0.18) ||
          (oddClean >= 2 && coprime6Max * (ownPeakRef / peakRef) >= 0.12 && r3 >= 0.16) ||
          dark6HarmBass)
          ? 1
          : 0;
    }

    if (belowMinRms || peakCount === 0) {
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
        noteUpperEnergies: this.noteUpperEnergies,
        noteFluxEnergies: this.noteFluxEnergies
      };
    }

    // 6. Sparse Joint Harmonic Decomposition (Active-Set NNLS + Smooth-Envelope & Onset-Delta ΔS)
    const expected = options.expectedMidis;
    const transpose = options.transposeSemitones ?? 0;
    const isExpectedNote = (noteIdx: number): boolean =>
      Boolean(expected && expected.length > 1 && expected.includes(PIANO_MIN_MIDI + noteIdx + transpose));

    // Build candidate shortlist (top MAX_SHORTLIST valid candidates by rankScore + any valid expectedMidis)
    let shortLen = 0;
    for (let idx = 0; idx < NUM_NOTES; idx++) {
      if (this.noteSnrValid[idx] === 0) continue;
      const rs = this.noteRankScores[idx];
      if (shortLen < MAX_SHORTLIST) {
        this.shortlist[shortLen++] = idx;
      } else {
        // Find weakest non-expected entry
        let weakPos = -1;
        let weakScore = rs;
        for (let s = 0; s < shortLen; s++) {
          const si = this.shortlist[s];
          if (isExpectedNote(si)) continue;
          if (this.noteRankScores[si] < weakScore) {
            weakScore = this.noteRankScores[si];
            weakPos = s;
          }
        }
        if (weakPos >= 0) {
          this.shortlist[weakPos] = idx;
        } else if (isExpectedNote(idx)) {
          // Force expected note in by replacing overall weakest non-expected
          let minPos = -1;
          let minSc = Infinity;
          for (let s = 0; s < shortLen; s++) {
            const si = this.shortlist[s];
            if (!isExpectedNote(si) && this.noteRankScores[si] < minSc) {
              minSc = this.noteRankScores[si];
              minPos = s;
            }
          }
          if (minPos >= 0) this.shortlist[minPos] = idx;
        }
      }
    }

    if (shortLen === 0) {
      return {
        notes: [],
        primary: null,
        rms,
        rmsWin,
        dominantPeakFreq,
        dominantPeakSnr: topPeakSnr,
        noteEnergies: this.noteEnergies,
        noteBgEnergies: this.noteBgEnergies,
        noteFundEnergies: this.noteFundEnergies,
        noteUpperEnergies: this.noteUpperEnergies,
        noteFluxEnergies: this.noteFluxEnergies
      };
    }

    // Total compressed peak energy E0
    let E0 = 0;
    for (let p = 0; p < peakCount; p++) {
      const yp = this.pkY[p];
      E0 += yp * yp;
    }
    if (E0 <= 1e-18) {
      return {
        notes: [],
        primary: null,
        rms,
        rmsWin,
        dominantPeakFreq,
        dominantPeakSnr: topPeakSnr,
        noteEnergies: this.noteEnergies,
        noteBgEnergies: this.noteBgEnergies,
        noteFundEnergies: this.noteFundEnergies,
        noteUpperEnergies: this.noteUpperEnergies,
        noteFluxEnergies: this.noteFluxEnergies
      };
    }

    // Build HPF-aware smooth sparse dictionary columns for shortlisted candidates
    for (let s = 0; s < shortLen; s++) {
      const idx = this.shortlist[s];
      const baseOff = idx * MAX_HARMONICS;
      const maxH = this.noteMaxH[idx];
      const estF = this.notePeakFreq[idx];
      const bestB = this.noteInharmB[idx];

      // Estimate smooth low-end rolloff corner fCut from where this note's partials reach peak
      let hMaxAmp = 0;
      let hPeakOrd = 1;
      for (let h = 1; h <= maxH; h++) {
        const a = this.partAmp[baseOff + h - 1];
        if (a > hMaxAmp) {
          hMaxAmp = a;
          hPeakOrd = h;
        }
      }
      const fCut =
        hPeakOrd >= 2 && this.noteFundRatio[idx] < 0.55
          ? Math.min(420, estF * hPeakOrd * 0.68)
          : 0;

      const dOff = s * MAX_HARMONICS;
      let dCount = 0;
      let normSq = 0;

      for (let h = 1; h <= maxH; h++) {
        const pIdx = this.partPeakIdx[baseOff + h - 1];
        if (pIdx < 0 || this.partAligned[baseOff + h - 1] === 0) continue;
        // Deduplicate peakIdx within same candidate
        let dup = false;
        for (let k = 0; k < dCount; k++) {
          if (this.dictPeakIdx[dOff + k] === pIdx) {
            dup = true;
            break;
          }
        }
        if (dup) continue;

        const fh = estF * h * (bestB > 0 ? Math.sqrt(1 + bestB * (h * h - 1)) : 1);
        const baseW = Math.pow(h, -0.52);
        const hpfW = fCut > 0 ? (fh * fh) / (fh * fh + fCut * fCut) : 1.0;
        const devC = Math.abs(1731.234 * (this.pkFreq[pIdx] - fh) / Math.max(1, fh));
        const prox = Math.max(0.25, 1 - (devC / 45) * (devC / 45) * 0.65);
        const w = baseW * hpfW * prox;

        this.dictPeakIdx[dOff + dCount] = pIdx;
        this.dictWeight[dOff + dCount] = w;
        normSq += w * w;
        dCount++;
      }

      this.dictLen[s] = dCount;
      if (normSq > 1e-12) {
        const invNorm = 1 / Math.sqrt(normSq);
        let dotY = 0;
        for (let k = 0; k < dCount; k++) {
          const nw = this.dictWeight[dOff + k] * invNorm;
          this.dictWeight[dOff + k] = nw;
          dotY += nw * this.pkY[this.dictPeakIdx[dOff + k]];
        }
        this.dictDotY[s] = dotY;
      } else {
        this.dictDotY[s] = 0;
      }
    }

    // Precompute tiny shortLen × shortLen Gram matrix G[i,j] = d_i · d_j
    for (let i = 0; i < shortLen; i++) {
      this.dictGram[i * MAX_SHORTLIST + i] = 1.0;
      const lenI = this.dictLen[i];
      const offI = i * MAX_HARMONICS;
      for (let j = i + 1; j < shortLen; j++) {
        const lenJ = this.dictLen[j];
        const offJ = j * MAX_HARMONICS;
        let dot = 0;
        for (let a = 0; a < lenI; a++) {
          const pa = this.dictPeakIdx[offI + a];
          for (let b = 0; b < lenJ; b++) {
            if (this.dictPeakIdx[offJ + b] === pa) {
              dot += this.dictWeight[offI + a] * this.dictWeight[offJ + b];
              break;
            }
          }
        }
        this.dictGram[i * MAX_SHORTLIST + j] = dot;
        this.dictGram[j * MAX_SHORTLIST + i] = dot;
      }
    }

    // Fast exact/projected NNLS solver for |set| <= 4 using Gram matrix
    const solveNNLS = (set: Int16Array, len: number, xOut: Float32Array): number => {
      if (len === 1) {
        const s0 = set[0];
        const x0 = Math.max(0, this.dictDotY[s0]);
        xOut[0] = x0;
        return Math.max(0, E0 - x0 * x0);
      }
      if (len === 2) {
        const s0 = set[0];
        const s1 = set[1];
        const b0 = this.dictDotY[s0];
        const b1 = this.dictDotY[s1];
        const g01 = this.dictGram[s0 * MAX_SHORTLIST + s1];
        const det = 1 - g01 * g01;
        let x0 = 0;
        let x1 = 0;
        if (det > 1e-6) {
          x0 = (b0 - g01 * b1) / det;
          x1 = (b1 - g01 * b0) / det;
        }
        if (x0 < 0 || x1 < 0 || det <= 1e-6) {
          // Boundary solution: project onto positive axes
          const e0Only = b0 > 0 ? b0 * b0 : 0;
          const e1Only = b1 > 0 ? b1 * b1 : 0;
          if (e0Only >= e1Only) {
            x0 = Math.max(0, b0);
            x1 = 0;
          } else {
            x0 = 0;
            x1 = Math.max(0, b1);
          }
        }
        xOut[0] = x0;
        xOut[1] = x1;
        const explained = 2 * (x0 * b0 + x1 * b1) - (x0 * x0 + x1 * x1 + 2 * g01 * x0 * x1);
        return Math.max(0, E0 - explained);
      }

      // General len = 3..4: projected Gauss-Seidel on positive definite Gram matrix
      for (let i = 0; i < len; i++) {
        xOut[i] = Math.max(0, this.dictDotY[set[i]]);
      }
      for (let iter = 0; iter < 10; iter++) {
        for (let i = 0; i < len; i++) {
          const si = set[i];
          let rhs = this.dictDotY[si];
          for (let j = 0; j < len; j++) {
            if (j === i) continue;
            rhs -= this.dictGram[si * MAX_SHORTLIST + set[j]] * xOut[j];
          }
          xOut[i] = rhs > 0 ? rhs : 0;
        }
      }
      let xb = 0;
      let xGx = 0;
      for (let i = 0; i < len; i++) {
        const xi = xOut[i];
        const si = set[i];
        xb += xi * this.dictDotY[si];
        xGx += xi * xi;
        for (let j = i + 1; j < len; j++) {
          xGx += 2 * xi * xOut[j] * this.dictGram[si * MAX_SHORTLIST + set[j]];
        }
      }
      return Math.max(0, E0 - (2 * xb - xGx));
    };

    // Helper: check if candidate `hiIdx` is an integer harmonic multiple of `loIdx` (m in 2..32)
    const getOverlapMultiple = (loIdx: number, hiIdx: number): number => {
      if (hiIdx - loIdx < 11) return 0;
      const ratio = noteF0Table[hiIdx] / noteF0Table[loIdx];
      const m = Math.round(ratio);
      if (m < 2 || m > 32) return 0;
      const tol = m <= 5 ? 0.03 : 0.025;
      return Math.abs(ratio - m) <= ratio * tol ? m : 0;
    };

    // Smooth-Envelope (comb-notch-immune arithmetic mean) + Peak-Gated Onset-Delta ΔS verifier
    const verifyOverlappingInterval = (
      loIdx: number,
      hiIdx: number,
      isGuided: boolean,
      curActiveLen: number
    ): boolean => {
      const m = getOverlapMultiple(loIdx, hiIdx);
      if (m === 0) return false;
      if (this.noteSnrValid[loIdx] === 0 || this.noteSnrValid[hiIdx] === 0) return false;

      const minClean = isGuided ? 2 : 3;
      const minSnr = (isGuided ? 5.8 : 10.5) * snrScale;
      if (
        this.noteCleanHarmonics[loIdx] < 2 ||
        this.noteCleanHarmonics[hiIdx] < minClean ||
        this.notePeakSnr[loIdx] < (isGuided ? 5.5 : 10.5) * snrScale ||
        this.notePeakSnr[hiIdx] < minSnr ||
        this.noteHarmSpread[loIdx] > 11.0 ||
        this.noteHarmSpread[hiIdx] > 15.5
      ) {
        return false;
      }
      const hiSpreadStrictOk = this.noteHarmSpread[hiIdx] <= 10.5;

      const loOff = loIdx * MAX_HARMONICS;
      const hiOff = hiIdx * MAX_HARMONICS;
      const loMaxH = this.noteMaxH[loIdx];
      const hiMaxH = this.noteMaxH[hiIdx];
      const loF0 = this.notePeakFreq[loIdx];
      const loB = this.noteInharmB[loIdx];
      const hiF0 = this.notePeakFreq[hiIdx];
      const hiB = this.noteInharmB[hiIdx];
      const refAmp = Math.max(this.notePeakRef[loIdx], this.notePeakRef[hiIdx], 1e-9);

      // Helper: check if freqHz is ALREADY explained by a strong primary partial of another active note
      // (up to h<=7 for bass notes <C4 whose 6th/7th partials remain strong <1kHz, h<=5 above C4;
      // keeping h<=7 for k<=3 avoids masking 3*A4 == 8*E3 in A2+E3+A4 while blocking 7*B2 -> 4*A3 in A2+B2!).
      // When `checkHighBass` is true (used ONLY for octave upper-partial slots k>=4, i.e. 8*lo..14*lo),
      // check ALL harmonics up to noteMaxH (and up to h=24 for a lower bass note otherIdx < loIdx)
      // so dense high partials of a 2nd bass note (e.g. 10*F2==8*A2, 9*G2==8*A2, 6*D3==8*A2, 14*D#2==10*A2)
      // never falsely fill `lo`'s hammer strike-point notch and trigger a phantom octave!
      // For an active fifth above `lo` (e.g. G2 in C2+G2+C3 or A2 in D2+A2+D3), if `obsAmp` at 4*fifth
      // (=6*lo=3*hi) strongly exceeds the fifth's own smooth-envelope flank prediction (>=1.65x), it is
      // genuine excess from `hi`, not explained away by the fifth!
      const explainedByOtherActive = (
        freqHz: number,
        obsAmp = 0,
        checkHighBass = false
      ): boolean => {
        for (let a = 0; a < curActiveLen; a++) {
          const otherIdx = this.shortlist[this.activeSet[a]];
          if (otherIdx === loIdx || otherIdx === hiIdx) continue;
          const oOff = otherIdx * MAX_HARMONICS;
          const oMax = checkHighBass
            ? this.noteMaxH[otherIdx]
            : Math.min(otherIdx < 24 ? 7 : 5, this.noteMaxH[otherIdx]);
          const oRef = Math.max(1e-9, this.notePeakRef[otherIdx]);
          const tolCents = checkHighBass ? 45 : 42;
          for (let oh = 1; oh <= oMax; oh++) {
            const oa = this.partAmp[oOff + oh - 1];
            const minOa = checkHighBass
              ? Math.min(oRef * 0.03, obsAmp > 0 ? obsAmp * 0.25 : oRef * 0.03)
              : oRef * (oh <= 5 ? 0.1 : 0.14);
            if (oa < minOa) continue;
            const ofreq = this.partFreq[oOff + oh - 1];
            if (
              ofreq > 0 &&
              Math.abs((1731.234 * (ofreq - freqHz)) / Math.max(1, freqHz)) <= tolCents
            ) {
              if (
                loF0 < 204 &&
                obsAmp > 0 &&
                ((otherIdx === loIdx + 7 && oh === 4 && oMax >= 5) ||
                  (otherIdx === loIdx + 5 && oh === 3 && oMax >= 4))
              ) {
                const oPrev = this.partAmp[oOff + oh - 2];
                const oNext = this.partAmp[oOff + oh];
                const oPred =
                  oPrev > 0 && oNext > 0
                    ? 0.5 * (oPrev + oNext)
                    : Math.max(oPrev, oNext) * 0.92;
                if (oPred > 0 && obsAmp >= oPred * 1.65) {
                  continue;
                }
              }
              return true;
            }
          }
          if (checkHighBass && otherIdx < 24 && otherIdx < loIdx) {
            const oF0 = this.notePeakFreq[otherIdx];
            const oB = this.noteInharmB[otherIdx];
            const estH = Math.round(freqHz / Math.max(1, oF0));
            if (estH > oMax && estH <= 24) {
              const predF = oF0 * estH * (oB > 0 ? Math.sqrt(1 + oB * (estH * estH - 1)) : 1);
              if (Math.abs((1731.234 * (predF - freqHz)) / Math.max(1, freqHz)) <= 45) {
                return true;
              }
            }
          }
        }
        return false;
      };

      // Helper: check if a flank partial of `lo` is genuinely contaminated by a primary partial (h<=2,
      // or h=2,6 for an active bass fifth `lo+7` whose partials land on 3*lo & 9*lo in C2+G2+C3!)
      // of an INDEPENDENT (non-overlapping) active note, WITHOUT letting 4*E4==5*C4 in C4+E4 fake C5!
      const explainedByIndependentPrimaryFlank = (freqHz: number): boolean => {
        for (let a = 0; a < curActiveLen; a++) {
          const otherIdx = this.shortlist[this.activeSet[a]];
          if (otherIdx === loIdx || otherIdx === hiIdx) continue;
          if (getOverlapMultiple(loIdx, otherIdx) > 0 || getOverlapMultiple(otherIdx, loIdx) > 0) {
            continue;
          }
          const oOff = otherIdx * MAX_HARMONICS;
          const isActiveBassFifthAboveLo = loF0 < 204 && otherIdx === loIdx + 7;
          const oMax = Math.min(isActiveBassFifthAboveLo ? 6 : 2, this.noteMaxH[otherIdx]);
          const oRef = Math.max(1e-9, this.notePeakRef[otherIdx]);
          for (let oh = 1; oh <= oMax; oh++) {
            if (isActiveBassFifthAboveLo && oh !== 2 && oh !== 6) continue;
            const oa = this.partAmp[oOff + oh - 1];
            if (oa < oRef * 0.1) continue;
            const ofreq = this.partFreq[oOff + oh - 1];
            if (ofreq > 0 && Math.abs((1731.234 * (ofreq - freqHz)) / Math.max(1, freqHz)) <= 42) {
              return true;
            }
          }
        }
        return false;
      };

      // High-order upper harmonics m >= 7 (e.g. 7*C2=A#4, 8*C2=C5 triple-octave, 10*C2=E5, 15*C2=B5):
      // Reject single-note upper-partial ghosts while allowing verified triple-octaves (m=8) & guided targets!
      if (m >= 7) {
        if (!hiSpreadStrictOk) return false;
        const expMLo = loF0 * m * (loB > 0 ? Math.sqrt(1 + loB * (m * m - 1)) : 1);
        const shiftC = Math.abs((1731.234 * (hiF0 - expMLo)) / Math.max(1, expMLo));
        const h1Hi = this.partAmp[hiOff];
        if (isGuided && isExpectedNote(hiIdx) && h1Hi >= refAmp * 0.16 && this.noteFundRatio[hiIdx] >= 0.4) {
          return true;
        }
        // Triple-octave (m === 8, e.g. C2+C5, D2+D5, E2+E5, C3+C6): verify 8*lo + 16*lo + 24*lo surge
        // or reverse-stagger (hi was already ringing before lo struck), while never stealing from a
        // valid lower octave (m=4 or m=2, e.g. E4 in E2+E4 or E3 in E2+E3)!
        if (
          m === 8 &&
          !explainedByOtherActive(hiF0) &&
          this.noteHarmSpread[hiIdx] <= 8.5 &&
          this.noteFundRatio[hiIdx] >= 0.6 &&
          h1Hi >= refAmp * (isGuided ? 0.16 : 0.22)
        ) {
          if (this.fluxPairLatch[hiIdx] > 0) {
            return true;
          }
          // Reverse-stagger (RH-first, e.g. C5 sounding before C2 arrives): hi was strong in fastEma/prevFastPeak
          // while lo's unshared partials were absent right before lo struck!
          let loUnshMag8 = 0;
          let loUnshFlux8 = 0;
          let loUnshPrev8 = 0;
          for (let h = 1; h <= Math.min(loMaxH, 7); h++) {
            const fhl = loF0 * h;
            if (fhl < 130 && this.noteFundRatio[loIdx] < 0.18) continue;
            const fm = probeFast(magFast, fhl);
            const fl = probeFast(fluxFast, fhl);
            const pp = probeFast(prevFastPeak, fhl);
            if (fm > loUnshMag8) loUnshMag8 = fm;
            if (fl > loUnshFlux8) loUnshFlux8 = fl;
            if (pp > loUnshPrev8) loUnshPrev8 = pp;
          }
          const hiPrev8 = probeFast(prevFastPeak, hiF0);
          const hiEma8 = probeFast(fastEma, hiF0);
          const hiMag8 = probeFast(magFast, hiF0);
          const hiFlux8 = probeFast(fluxFast, hiF0);
          if (
            loUnshMag8 > fastTinyFloor * 4 &&
            loUnshFlux8 > loUnshMag8 * 0.32 &&
            hiMag8 > fastTinyFloor * 4 &&
            hiFlux8 < hiMag8 * 0.14 &&
            hiEma8 >= hiMag8 * 0.55 &&
            hiPrev8 > fastTinyFloor * 5 &&
            loUnshPrev8 < Math.max(hiPrev8 * 0.14, fastTinyFloor * 2.5) &&
            loUnshMag8 > loUnshPrev8 * 3.0
          ) {
            this.fluxPairLatch[hiIdx] = 10;
            return true;
          }
          const mid4 = hiIdx - 12;
          const mid2 = hiIdx - 24;
          const mid4Guided = mid4 >= 0 && isExpectedNote(mid4);
          const mid2Guided = mid2 >= 0 && isExpectedNote(mid2);
          const mid4HasOdd3 =
            mid4 >= 0 &&
            this.noteSnrValid[mid4] === 1 &&
            this.partAmp[mid4 * MAX_HARMONICS] > h1Hi * 0.14 &&
            this.noteMaxH[mid4] >= 3 &&
            this.partAmp[mid4 * MAX_HARMONICS + 2] >= Math.max(refAmp * 0.1, h1Hi * 0.18);
          const lowerOctaveExplains =
            (!isGuided || !isExpectedNote(hiIdx)) &&
            ((mid4 >= 0 &&
              (this.partAmp[mid4 * MAX_HARMONICS] > h1Hi * (mid4Guided ? 0.14 : 0.35) ||
                mid4HasOdd3 ||
                verifyOverlappingInterval(loIdx, mid4, isGuided || mid4Guided, curActiveLen))) ||
              (mid2 >= 0 &&
                verifyOverlappingInterval(loIdx, mid2, isGuided || mid2Guided, curActiveLen)));
          const h2Hi = hiMaxH >= 2 ? this.partAmp[hiOff + 1] : 0;
          const h3Hi = hiMaxH >= 3 ? this.partAmp[hiOff + 2] : 0;
          const a7 = loMaxH >= 7 ? this.partAmp[loOff + 6] : 0;
          const a9 = loMaxH >= 9 ? this.partAmp[loOff + 8] : 0;
          const pred8 = a7 > 0 && a9 > 0 ? 0.5 * (a7 + a9) : Math.max(a7, a9) * 0.92;
          const r1m8 = h1Hi / Math.max(pred8, refAmp * 0.008);
          if (
            !lowerOctaveExplains &&
            r1m8 >= (isGuided ? 1.8 : 2.6) &&
            h2Hi >= Math.max(refAmp * 0.08, h1Hi * 0.16) &&
            (h3Hi >= refAmp * 0.06 || this.noteCleanHarmonics[hiIdx] >= 4)
          ) {
            return true;
          }
        }
        // Never let an even high harmonic (e.g. E5=10*C2) steal from its valid lower octave (E4=5*C2)!
        if (m % 2 === 0 && hiIdx - 12 >= 0 && this.noteSnrValid[hiIdx - 12] === 1) {
          return false;
        }
        return (
          m <= 12 &&
          shiftC >= 26 &&
          this.noteFundRatio[hiIdx] >= 0.7 &&
          h1Hi >= refAmp * 0.4 &&
          this.noteCleanHarmonics[hiIdx] >= 4
        );
      }

      // 1. Lower key MUST have genuine unshared partials that upper key cannot produce
      let unsharedClean = 0;
      let unsharedCoprime = 0;
      for (let h = 1; h <= loMaxH; h++) {
        if (h % m === 0) continue;
        if (this.partAligned[loOff + h - 1] === 0) continue;
        const a = this.partAmp[loOff + h - 1];
        const snr = this.partSnr[loOff + h - 1];
        if (snr >= 3.8 * snrScale && a >= refAmp * 0.025) {
          unsharedClean += h === 1 && a >= refAmp * 0.2 ? 2 : 1;
          if (h % 2 !== 0 && h % 3 !== 0) unsharedCoprime++;
        }
      }
      const mellow4BassLo =
        m === 2 &&
        loF0 < 240 &&
        loMaxH >= 3 &&
        this.partAmp[loOff + 2] >= refAmp * 0.12 &&
        this.partSnr[loOff + 2] >= 5.0 * snrScale &&
        (loMaxH < 5 || this.partAmp[loOff + 4] < refAmp * 0.035) &&
        (loMaxH < 7 || this.partAmp[loOff + 6] < refAmp * 0.035);
      if (unsharedClean < 2 && !mellow4BassLo) return false;
      if (m === 2 && this.noteFundRatio[loIdx] < 0.08 && unsharedCoprime === 0 && !mellow4BassLo) {
        return false;
      }

      // 2. Peak-Gated Fast-Branch Onset-Delta ΔS Proof (compares strictly against prevFastPeak!):
      //    Symmetric for BOTH LH-first (lo steady, hi surges) AND RH-first reverse-stagger (hi already
      //    ringing in fastEma/prevFastPeak while lo's unshared partials were absent right before lo struck!),
      //    while staying immune to single-note attacks, comb-notched simultaneous bass attacks, and beating!
      if (m <= 4 && !explainedByOtherActive(hiF0)) {
        let loMaxUnsharedMag = 0;
        let loMaxUnsharedFlux = 0;
        let loMaxUnsharedPrevPk = 0;
        for (let h = 1; h <= Math.min(loMaxH, 7); h++) {
          if (h % m === 0) continue;
          const fhl = loF0 * h;
          if (fhl < 130 && this.noteFundRatio[loIdx] < 0.18) continue;
          const fm = probeFast(magFast, fhl);
          const fl = probeFast(fluxFast, fhl);
          const pp = probeFast(prevFastPeak, fhl);
          if (fm > loMaxUnsharedMag) loMaxUnsharedMag = fm;
          if (fl > loMaxUnsharedFlux) loMaxUnsharedFlux = fl;
          if (pp > loMaxUnsharedPrevPk) loMaxUnsharedPrevPk = pp;
        }
        const loStrongStrike =
          loMaxUnsharedMag > fastTinyFloor * 4 && loMaxUnsharedFlux > loMaxUnsharedMag * 0.45;
        const loIsSteadyOrDecaying =
          loMaxUnsharedMag > fastTinyFloor * 4 && loMaxUnsharedFlux < loMaxUnsharedMag * 0.16;
        const hiPrevFund = probeFast(prevFastPeak, hiF0);
        const hiEmaFund = probeFast(fastEma, hiF0);
        const hiMagFund = probeFast(magFast, hiF0);
        const hiFluxFund = probeFast(fluxFast, hiF0);
        const hiPrev2 = hiMaxH >= 2 ? probeFast(prevFastPeak, hiF0 * 2) : 0;
        // True RH-first reverse-stagger: hi is ALREADY steady/decaying (very low flux, mature EMA) while
        // lo's unshared partials jump >=4.5x from near-silence (<6% of hiPrevFund), so simultaneous
        // comb-notched bass attacks (e.g. A#2+C3 -> A#3) where lo's unshared partials are already ringing
        // NEVER false-latch as reverse-stagger!
        const hiWasPriorNote =
          loMaxUnsharedMag > fastTinyFloor * 4 &&
          loMaxUnsharedFlux > loMaxUnsharedMag * 0.34 &&
          hiMagFund > fastTinyFloor * 4 &&
          hiFluxFund < hiMagFund * 0.09 &&
          hiEmaFund >= hiMagFund * 0.6 &&
          hiPrevFund > fastTinyFloor * 6 &&
          loMaxUnsharedPrevPk < Math.max(hiPrevFund * 0.06, fastTinyFloor * 2.5) &&
          loMaxUnsharedMag > loMaxUnsharedPrevPk * 4.5 &&
          (hiPrev2 > fastTinyFloor * 2.5 || hiPrevFund > loMaxUnsharedPrevPk * 6.0) &&
          this.noteFundRatio[hiIdx] >= 0.48 &&
          this.noteCleanHarmonics[hiIdx] >= 3;
        if (hiWasPriorNote) {
          this.fluxPairLatch[hiIdx] = 10;
          return hiSpreadStrictOk;
        } else if (loStrongStrike) {
          this.fluxPairLatch[hiIdx] = 0;
        } else if (this.fluxPairLatch[hiIdx] > 0) {
          return hiSpreadStrictOk;
        } else if (loIsSteadyOrDecaying) {
          const surgeMult = isGuided ? 1.12 : 1.2;
          let hiSurgeAbovePriorPeak = 0;
          let hiFluxCount = 0;
          let maxInBandFlux = 0;
          let maxInBandEma = 0;
          const hiLowBand = hiF0 < 220;
          const kEnd = hiLowBand ? Math.min(5, hiMaxH) : Math.min(4, hiMaxH);
          for (let k = 1; k <= kEnd; k++) {
            const fk = hiF0 * k;
            if (hiLowBand && fk < 200) continue;
            if (explainedByOtherActive(fk)) continue;
            const fm = probeFast(magFast, fk);
            const fl = probeFast(fluxFast, fk);
            const em = probeFast(fastEma, fk);
            const pkPrev = probeFast(prevFastPeak, fk);
            const flStrong = fl > Math.max(fastTinyFloor * 3, em * 0.62);
            if (flStrong) {
              hiFluxCount++;
              if (fl > maxInBandFlux) {
                maxInBandFlux = fl;
                maxInBandEma = em;
              }
              if (pkPrev > 0 && fm > pkPrev * surgeMult) {
                hiSurgeAbovePriorPeak++;
              }
            }
          }
          if (hiLowBand) {
            // Rolled-off bass partner (e.g. C3=130.8Hz in C2+C3 under 300Hz HPF): use in-band partials >= 200Hz!
            if (
              hiSurgeAbovePriorPeak >= 2 &&
              hiFluxCount >= 2 &&
              maxInBandFlux > Math.max(maxInBandEma * 0.68, loMaxUnsharedFlux * 4.0, fastTinyFloor * 4.5)
            ) {
              this.fluxPairLatch[hiIdx] = 8;
              return hiSpreadStrictOk;
            }
          } else {
            const hiFundMag = probeFast(magFast, hiF0);
            const hiFundFlux = probeFast(fluxFast, hiF0);
            const hiFundEma = probeFast(fastEma, hiF0);
            const hiPrevPk = probeFast(prevFastPeak, hiF0);
            if (
              hiSurgeAbovePriorPeak >= 1 &&
              hiFluxCount >= 2 &&
              hiPrevPk > 0 &&
              hiFundMag > hiPrevPk * surgeMult &&
              hiFundFlux > Math.max(hiFundEma * 0.68, loMaxUnsharedFlux * 4.2, fastTinyFloor * 4.5) &&
              this.noteFundRatio[hiIdx] >= 0.3
            ) {
              this.fluxPairLatch[hiIdx] = 8;
              return hiSpreadStrictOk;
            }
          }
        }
      }

      if (!hiSpreadStrictOk) return false;

      // 3. m === 5 (28 semitones = 2 oct + maj3, e.g. C2 + E4 vs solo A2->C#5 / D4->F#6 / C3->E5):
      //    Uses arithmetic mean for pred5 so comb notches never cause solo false triggers!
      if (m === 5) {
        if (explainedByOtherActive(hiF0)) return false;
        const effLoB5 = loF0 < 220 ? Math.max(loB, 0.00025) : loB;
        const exp5Lo = loF0 * 5 * (effLoB5 > 0 ? Math.sqrt(1 + effLoB5 * 24) : 1);
        const hiShiftCents = (1731.234 * (hiF0 - exp5Lo)) / Math.max(1, exp5Lo);
        const loCents5 = 1200 * Math.log2(Math.max(1, loF0) / noteF0Table[loIdx]);
        const hiCents5 = 1200 * Math.log2(Math.max(1, hiF0) / noteF0Table[hiIdx]);
        // Solo 5th harmonic sits ~-13.7c (+inharmonicity = -6..-12c) flatter than lo; a real ET 17th
        // played on the same piano sits near lo's own tuning (hiCents5 - loCents5 >= -3.5c)!
        if (!isGuided && hiCents5 - loCents5 < -3.5) return false;
        const h1Hi = this.partAmp[hiOff];
        const h2Hi = hiMaxH >= 2 ? this.partAmp[hiOff + 1] : 0;
        const h3Hi = hiMaxH >= 3 ? this.partAmp[hiOff + 2] : 0;
        const a4 = loMaxH >= 4 ? this.partAmp[loOff + 3] : 0;
        const a6 = loMaxH >= 6 ? this.partAmp[loOff + 5] : 0;
        const pred5 = a4 > 0 && a6 > 0 ? 0.5 * (a4 + a6) : Math.max(a4, a6) * 0.92;
        if (
          h1Hi >= refAmp * (isGuided ? 0.12 : 0.2) &&
          this.noteFundRatio[hiIdx] >= (isGuided ? 0.35 : 0.48) &&
          (isGuided
            ? (hiShiftCents >= 5.5 && h1Hi >= pred5 * 1.15) || h1Hi >= pred5 * 1.85
            : hiShiftCents >= 7.0 && h1Hi >= pred5 * 2.25 && h3Hi >= refAmp * 0.04)
        ) {
          return true;
        }
        // Desk comb-notched h1 on m=5 (e.g. 333Hz notch on E4 in 1:0.35 C2+E4): verify h2/h3 excess + ET shift!
        if (hiShiftCents >= 6.5 && h1Hi >= refAmp * 0.1 && h2Hi >= refAmp * 0.18 && h3Hi >= refAmp * 0.05) {
          const a9 = loMaxH >= 9 ? this.partAmp[loOff + 8] : 0;
          const a11 = loMaxH >= 11 ? this.partAmp[loOff + 10] : 0;
          const pred10 = a9 > 0 && a11 > 0 ? 0.5 * (a9 + a11) : Math.max(a9, a11) * 0.92;
          const a14 = loMaxH >= 14 ? this.partAmp[loOff + 13] : 0;
          const pred15 = a14 > 0 ? a14 * 0.92 : refAmp * 0.015;
          const r2m5 = h2Hi / Math.max(pred10, refAmp * 0.008);
          const r3m5 = h3Hi / Math.max(pred15, refAmp * 0.008);
          if (r2m5 >= (isGuided ? 3.5 : 4.5) && r3m5 >= (isGuided ? 2.2 : 2.8)) {
            return true;
          }
        }
        return false;
      }

      // 4. Steady-State Joint Smooth-Envelope Excess Test (m = 2, 3, 4, 6)
      //    Uses ARITHMETIC MEAN 0.5*(aL + aR) so single-flank room comb notches NEVER collapse pred!
      const probeLoPartial = (h: number): number => {
        if (h < 1) return 0;
        if (h <= loMaxH) return this.partAmp[loOff + h - 1];
        const fh = loF0 * h * (loB > 0 ? Math.sqrt(1 + loB * (h * h - 1)) : 1);
        if (fh >= maxFreqCut) return -1;
        sampleHarmonicPeak(fh, 45);
        return this.pkOutAmp;
      };

      const h1T = this.partAmp[hiOff];
      const h1TSnr = this.partSnr[hiOff];
      const bassRolledOffFund =
        ((m === 2 && hiF0 < 200) || (m === 3 && hiF0 < 210)) &&
        hiMaxH >= 3 &&
        Math.max(this.partAmp[hiOff + 1], this.partAmp[hiOff + 2]) >= refAmp * 0.4 &&
        Math.max(this.partSnr[hiOff + 1], this.partSnr[hiOff + 2]) >= (isGuided ? 6.5 : 8.5) * snrScale;
      if (!bassRolledOffFund && (h1T <= 0 || h1TSnr < (isGuided ? 4.8 : 6.5) * snrScale)) {
        return false;
      }
      if (explainedByOtherActive(hiF0)) return false;

      const ratios = this.octRatios;
      const obsAmps = this.octObs;
      ratios.fill(0);
      obsAmps.fill(0);
      let surgedCount = 0;
      const ratioCut = isGuided
        ? m === 2
          ? 1.44
          : m === 3
            ? 1.72
            : 1.68
        : m === 2
          ? 1.86
          : m === 3
            ? 2.25
            : 2.15;
      const maxK = m === 2 && loF0 < 240 ? 7 : Math.min(5, hiMaxH);
      let o3MaskedByActiveFifth = false;

      for (let k = 1; k <= maxK; k++) {
        const slotH = k * m;
        let obsSnr = 0;
        let obsRaw = 0;
        let obsFreq = hiF0 * k * (hiB > 0 ? Math.sqrt(1 + hiB * (k * k - 1)) : 1);
        if (k <= hiMaxH) {
          obsSnr = this.partSnr[hiOff + k - 1];
          obsRaw =
            obsSnr >= (isGuided ? 4.2 : 5.2) * snrScale ? this.partAmp[hiOff + k - 1] : 0;
        } else {
          // Upper octave partials k=6,7 (12*lo, 14*lo) for bass/low-mid octave ceiling-extension proof
          const fhExt = loF0 * slotH * (loB > 0 ? Math.sqrt(1 + loB * (slotH * slotH - 1)) : 1);
          obsFreq = fhExt;
          if (fhExt < maxFreqCut) {
            sampleHarmonicPeak(fhExt, 45);
            obsSnr = this.pkOutSnr;
            obsRaw = obsSnr >= (isGuided ? 4.2 : 5.2) * snrScale ? this.pkOutAmp : 0;
          }
        }
        // Exclude partials already owned by another active chord note (e.g. E3's h4 in A2+E3+A4, G5's h1 in C3+G5;
        // for octave upper slots k>=4, check all bass harmonics so 10*F2/9*G2/6*D3 never fill A2's h8 notch!)
        const maskedByOther =
          obsRaw > 0 && explainedByOtherActive(obsFreq, obsRaw, m === 2 && k >= 4);
        if (m === 2 && k === 3 && maskedByOther) {
          for (let a = 0; a < curActiveLen; a++) {
            if (this.shortlist[this.activeSet[a]] === loIdx + 7) {
              o3MaskedByActiveFifth = true;
              break;
            }
          }
        }
        const obs = obsRaw > 0 && !maskedByOther ? obsRaw : 0;
        obsAmps[k] = obs;
        if (obs < refAmp * (isGuided ? 0.02 : 0.028)) {
          ratios[k] = 0;
          continue;
        }

        const aLRaw = probeLoPartial(slotH - 1);
        const aRRaw = probeLoPartial(slotH + 1);
        if (aLRaw < 0 || aRRaw < 0) {
          ratios[k] = 0;
          continue;
        }
        // If a flank partial of `lo` is contaminated by a primary partial (h<=2, or h=2,6 of active fifth lo+7)
        // of an INDEPENDENT active note, don't let that inflate `pred` and hide `hi`!
        const flFreqL = (slotH - 1) * loF0;
        const flFreqR = (slotH + 1) * loF0;
        const aL = aLRaw > 0 && explainedByIndependentPrimaryFlank(flFreqL) ? 0 : aLRaw;
        const aR = aRRaw > 0 && explainedByIndependentPrimaryFlank(flFreqR) ? 0 : aRRaw;

        let pred: number;
        if (aL > 0 && aR > 0) {
          const arith = 0.5 * (aL + aR);
          if (k === 1 && m === 2 && aL < aR * 0.45) {
            pred = Math.max(arith, aR * 0.9);
          } else {
            pred = arith;
          }
        } else if (k === 1 && m === 2 && aL === 0 && aR > 0) {
          pred = aR * 0.94;
        } else if (aL > 0 || aR > 0) {
          pred = Math.max(aL, aR) * 0.92;
        } else {
          // Both flanking unshared partials of lo are IN-BAND and genuinely absent in `sal`,
          // while obs is a clean high-SNR peak -> genuine evidence of upper key (e.g. C3+C4, C3+C5)!
          pred = obsSnr >= 5.5 * snrScale && obs >= refAmp * 0.04 ? refAmp * 0.015 : obs;
        }

        const rk = obs / Math.max(pred, refAmp * 0.008);
        ratios[k] = rk;
        if (k <= 5 && rk >= ratioCut) surgedCount++;
      }

      if (m === 2) {
        const r1 = ratios[1];
        const r2 = ratios[2];
        const r3 = ratios[3];
        const r4 = ratios[4];
        const r5 = ratios[5];
        const r6 = ratios[6];
        const r7 = ratios[7];
        const o1 = obsAmps[1];
        const o2 = obsAmps[2];
        const o3 = obsAmps[3];
        const o4 = obsAmps[4];
        const o5 = obsAmps[5];
        const o6 = obsAmps[6];
        const o7 = obsAmps[7];
        const b1 = this.partAmp[loOff];
        const b3 = loMaxH >= 3 ? this.partAmp[loOff + 2] : 0;

        // Even-to-odd energy balance across h=2..12 vs h=3..13 (skipping HPF-attenuated h1 and any
        // odd partial contaminated by an independent active fifth lo+7 such as 3*lo=2*G2 in C2+G2+C3!):
        let evenSum = 0;
        let oddSum = 0;
        for (let k = 1; k <= 6; k++) evenSum += obsAmps[k];
        for (let h = 3; h <= 13; h += 2) {
          const oddA = probeLoPartial(h);
          if (oddA > 0 && !explainedByIndependentPrimaryFlank(h * loF0)) {
            oddSum += oddA;
          }
        }
        const evenOddRatio = evenSum / Math.max(oddSum, refAmp * 0.02);

        // Double-octave (M+24) & twelfth/31st (M+19 / M+31 -> 6*lo) impersonator guards:
        // - M+24 boosts 4*lo, 8*lo, 12*lo while leaving odd multiples of hi (3*hi=6*lo, 5*hi=10*lo,
        //   7*hi=14*lo) flat! Gate r3/r5/r7 on meaningful amplitude relative to o2 so tiny decaying o5
        //   never defeats doubleOctImpersonator, while comb-notched octaves (e.g. F2+F3@3ms where 7*hi=14*lo
        //   is strong) and 3-note bass chords (C2+G2+C3 where G2 masks 6*C2) are NOT falsely blocked!
        const effR3 = o3 >= Math.max(refAmp * 0.12, o2 * 0.16) ? r3 : 0;
        const effR5 = o5 >= Math.max(refAmp * 0.095, o2 * 0.1) ? r5 : 0;
        const effR7 = o7 >= Math.max(refAmp * 0.14, o2 * 0.18) ? r7 : 0;
        const maxOddHiR = Math.max(effR3, effR5, effR7);
        const hasStrongThirdOctPartial =
          (r3 >= 1.32 && o3 >= Math.max(refAmp * 0.25, o2 * 0.45)) ||
          (o3MaskedByActiveFifth && (effR5 >= 1.8 || (r2 >= 3.0 && o2 >= refAmp * 0.5)));
        // Strong 7th partial of hi (7*hi = 14*lo, e.g. F2+F3@3ms / F#2+F#3@3ms) is impossible for M+24!
        const hasStrongSeventhOctPartial =
          o7 >= Math.max(refAmp * 0.25, o2 * 0.25) && r7 >= 2.0;
        const hasRealUpperEvenE3E4 =
          loF0 >= 140 &&
          r1 >= (isGuided ? 1.55 : 1.75) &&
          r3 >= 0.95 &&
          r4 >= 0.75 &&
          o4 >= refAmp * 0.12;
        const hasValidDoubleOct =
          loIdx + 24 < NUM_NOTES &&
          this.noteSnrValid[loIdx + 24] === 1 &&
          this.noteFundRatio[loIdx + 24] >= 0.52;
        const doubleOctImpersonator =
          !hasStrongThirdOctPartial &&
          !hasStrongSeventhOctPartial &&
          !hasRealUpperEvenE3E4 &&
          ((o2 > o1 * 0.72 &&
            maxOddHiR < (isGuided ? 1.25 : 1.45) &&
            o1 < Math.max(b1 * 0.95, b3 * 2.15)) ||
            (hasValidDoubleOct &&
              o2 >= o1 * 0.48 &&
              maxOddHiR < 1.15 &&
              r1 < 2.4) ||
            (hasValidDoubleOct &&
              o2 >= o1 * 0.42 &&
              o3 < o2 * 0.22 &&
              o4 >= refAmp * 0.06 &&
              o6 >= refAmp * 0.1 &&
              maxOddHiR < 1.15) ||
            (hasValidDoubleOct &&
              o2 >= o1 * 0.85 &&
              effR3 < 1.35 &&
              effR5 < 1.6 &&
              effR7 < 4.0 &&
              r1 < 2.4 &&
              o1 < o2 * 0.85) ||
            (hasValidDoubleOct &&
              o2 >= o1 * 0.72 &&
              o3 < o2 * 0.38 &&
              o4 >= Math.max(refAmp * 0.14, o3 * 0.48) &&
              o6 >= Math.max(refAmp * 0.075, o5 * 0.95) &&
              o7 < Math.max(refAmp * 0.08, o6 * 0.8) &&
              (effR5 < 2.0 || o3 < o2 * 0.15) &&
              r1 < 2.4));
        const hasTwelfthOr31st =
          (loIdx + 31 < NUM_NOTES &&
            this.noteSnrValid[loIdx + 31] === 1 &&
            this.noteFundRatio[loIdx + 31] >= 0.5) ||
          (loIdx + 19 < NUM_NOTES &&
            this.noteSnrValid[loIdx + 19] === 1 &&
            this.noteFundRatio[loIdx + 19] >= 0.42 &&
            this.partAmp[(loIdx + 19) * MAX_HARMONICS] > Math.max(b1 * 0.7, b3 * 0.85));
        const sixthHarmImpersonator =
          !(r4 >= 0.85 && o4 >= refAmp * 0.09) &&
          o3 > o1 * 0.36 &&
          r1 < 1.95 &&
          r2 < 1.38 &&
          hasTwelfthOr31st;
        if (doubleOctImpersonator || sixthHarmImpersonator) return false;

        // Avoid unguided false octave when fifth below lo is active or lo is too high for 7*lo check
        if (!isGuided) {
          if (loF0 * 7 >= maxFreqLimit * 0.75) return false;
          if (
            loIdx - 7 >= 0 &&
            this.noteSnrValid[loIdx - 7] === 1 &&
            this.noteScores[loIdx - 7] >= this.noteScores[loIdx] * 0.24
          ) {
            return false;
          }
        }

        // Clean quiet 1:0.35 deep-bass octave (e.g. anechoic C2+C3 where b1 is not HPF-wiped)
        const cleanBass135Oct =
          !isGuided &&
          loF0 < 100 &&
          b1 >= refAmp * 0.025 &&
          b3 >= refAmp * 0.35 &&
          o1 >= refAmp * 0.7 &&
          o2 >= o1 * 0.55 &&
          o3 >= o1 * 0.22 &&
          r1 >= 1.55 &&
          r2 >= 1.45 &&
          r3 >= 1.22;

        // Unified Physics-Based Bass/Low-Mid Octave Verifier (loF0 < 204Hz, C2..G3):
        // Acoustic piano strings below ~204Hz (C2..G3) have their hammer strike-point node near 8*lo;
        // above 204Hz (G#3..C6) the strike-point shifts and h8 is no longer notched, so G#3+ uses the
        // treble/mid-range octave rules below!
        if (loF0 < 204) {
          if (cleanBass135Oct) return true;
          const o1n = o1 / refAmp;
          const o2n = o2 / refAmp;
          const o3n = o3 / refAmp;
          const o4n = o4 / refAmp;
          const o5n = o5 / refAmp;
          const o6n = o6 / refAmp;
          const o7n = o7 / refAmp;

          const bandCut = isGuided ? 1.55 : 1.75;
          let surgedLow = 0;
          let surgedHigh = 0;
          if (o1n >= 0.12 && r1 >= bandCut) surgedLow++;
          if (o2n >= 0.14 && r2 >= bandCut) surgedLow++;
          if (o3n >= 0.08 && r3 >= bandCut) surgedLow++;
          if (o4n >= 0.04 && r4 >= bandCut) surgedHigh++;
          if (o5n >= 0.04 && r5 >= bandCut) surgedHigh++;
          if (o6n >= 0.05 && r6 >= bandCut) surgedHigh++;
          if (o7n >= 0.045 && r7 >= bandCut) surgedHigh++;

          let loMaxR = 1.0;
          if (o1n >= 0.1 && r1 > loMaxR) loMaxR = r1;
          if (o2n >= 0.14 && r2 > loMaxR) loMaxR = r2;
          if (o3n >= 0.08 && r3 > loMaxR) loMaxR = r3;

          const isStrikePointNotchV =
            o4n < 0.115 && o4n < o3n * 0.14 && o4n < o5n * 0.32 && r4 < 1.15;
          const hasH8 =
            !isStrikePointNotchV &&
            o4n >= (isGuided ? 0.055 : 0.06) &&
            r4 >= (isGuided ? 0.62 : 0.68);
          // Harmonic-count-independent un-notched digital solo envelope detector (works across Bright-8/10/12/14+):
          // A smooth un-notched digital patch has strong h4, h6, h8 (o2n>=0.50, o3n>=0.30, o4n>=0.14, o4n<=o3n*1.15)
          // without a hammer strike-point notch; under any room comb delay, its upper ratios r4 & r6 stay bounded by
          // the low-band comb baseline loMaxR (while real digital octaves trigger ceilBright / progUpper above).
          const unnotchedSoloLike =
            o4n >= 0.14 &&
            o3n >= 0.3 &&
            o2n >= 0.5 &&
            o4n <= o3n * 1.15 &&
            !(o7n >= 0.1 && o7n > o5n * 1.35) &&
            r4 < Math.max(4.0, loMaxR * 1.45) &&
            r6 < Math.max(6.0, loMaxR * 1.65) &&
            !(surgedLow >= 1 && o5n >= 0.25 && r5 >= 8.0) &&
            !(o3n >= o2n * 1.35 && r3 >= 4.0);

          // 1. Finite-harmonic ceiling extension (Mellow-4/5 & Dark-6)
          const ceilMellow =
            (o3n >= 0.085 &&
              r3 >= (isGuided ? 2.4 : 2.5) &&
              o4n >= 0.038 &&
              r4 >= 2.0 &&
              evenOddRatio >= 3.5 &&
              o6n < 0.05) ||
            (o3n >= 0.085 && r3 >= (isGuided ? 4.2 : 5.0) && o4n >= 0.03 && r4 >= 1.0 && evenOddRatio >= 2.2) ||
            (o4n >= 0.05 && r4 >= 3.5 && o5n >= 0.035 && r5 >= 2.2 && o6n < 0.03 && evenOddRatio >= 4.0) ||
            (o4n >= 0.08 && r4 >= (isGuided ? 6.5 : 8.0) && (o5n >= 0.04 || o3n >= 0.12) && evenOddRatio >= 1.25);

          // 2. Bright / multi-harmonic ceiling extension (12*lo beats comb baseline with non-notched h8)
          const ceilBright =
            hasH8 &&
            ((o6n >= 0.12 &&
              r6 >= Math.max(isGuided ? 6.5 : 7.0, loMaxR * 1.75) &&
              evenOddRatio >= (isGuided ? 1.55 : 1.65) &&
              (surgedLow >= 1 || (o4n >= 0.15 && r4 >= 2.2 && o5n >= 0.12 && r5 >= 3.0))) ||
              (o6n >= 0.25 && r6 >= 14.0 && evenOddRatio >= 1.25));

          // 3. Progressive multi-upper growth (2+ of k=4..7 beat comb baseline + non-notched h8)
          let upHighCount = 0;
          const upCut = Math.max(isGuided ? 3.8 : 4.2, loMaxR * 1.5);
          if (o4n >= 0.075 && r4 >= upCut) upHighCount++;
          if (o5n >= 0.075 && r5 >= upCut) upHighCount++;
          if (o6n >= 0.075 && r6 >= upCut) upHighCount++;
          if (o7n >= 0.075 && r7 >= upCut) upHighCount++;
          const progUpper =
            hasH8 &&
            upHighCount >= 2 &&
            evenOddRatio >= (isGuided ? 1.65 : 1.75) &&
            (surgedLow >= 1 || (r4 >= 4.0 && o4n >= 0.15 && evenOddRatio >= 2.0));

          if (ceilMellow || ceilBright || progUpper) return true;

          // 4. Acoustic h8-fill & upper-harmonic tower (skipped for un-notched digital solo envelopes)
          if (!unnotchedSoloLike) {
            if (
              hasH8 &&
              evenOddRatio >= (isGuided ? 1.18 : 1.25) &&
              ((surgedLow >= 1 && surgedHigh >= 2) ||
                (surgedLow >= 2 && evenOddRatio >= 1.45) ||
                (r4 >= (isGuided ? 0.85 : 0.95) &&
                  (o4n >= 0.065 || r5 >= 2.4 || r7 >= 3.8) &&
                  evenOddRatio >= 1.32) ||
                (r2 >= 1.45 && o2n >= 0.35 && (r5 >= 4.0 || r7 >= 10.0) && (o5n >= 0.08 || o7n >= 0.12)) ||
                (r1 >= 2.2 && r2 >= 1.05 && o4n >= 0.06 && r4 >= 0.85 && evenOddRatio >= 1.5) ||
                (o3n >= o2n * 1.35 && r3 >= 4.0 && r4 >= 1.5))
            ) {
              return true;
            }
            // Low-mid octave (C3..G3) when 8*lo sits on a room comb notch or soft 4th partial (e.g. G3+G4@4.5ms,
            // C3+C4@9ms, D3+D4@9ms) while un-rolled-off b1 + strong r1/r2 + upper partials & eo prove hi!
            if (
              (loF0 >= 165 &&
                o1n >= 0.85 &&
                r1 >= 6.0 &&
                r2 >= 2.2 &&
                o2n >= 0.2 &&
                evenOddRatio >= 2.5) ||
              (loF0 >= 140 &&
                r1 >= (isGuided ? 3.0 : 3.2) &&
                r2 >= (isGuided ? 1.55 : 1.65) &&
                evenOddRatio >= 2.6 &&
                o7n >= 0.06 &&
                r7 >= 4.0) ||
              (loF0 >= 125 &&
                b1 >= refAmp * 0.25 &&
                o1n >= 0.6 &&
                o2n >= 0.8 &&
                r2 >= 2.4 &&
                o5n >= 0.1 &&
                r5 >= 2.0 &&
                evenOddRatio >= 2.2 &&
                ((r1 >= 2.5 && r2 >= 5.0 && r5 >= 4.5 && evenOddRatio >= 4.0) ||
                  (o3n >= 0.22 && r3 >= 2.1 && o6n >= 0.1 && r6 >= 5.5)))
            ) {
              return true;
            }
            // Deep-bass rolled-off h1 (C2..D#2) when 8*lo is comb-notched or stagger-cancelled while 4*lo & 6*lo dominate,
            // comb-notched F2+F3/F#2+F#3@3ms where 1*hi is comb-notched (<0.28) while 7*hi=14*lo (>=0.36) & 2*hi=4*lo dominate,
            // OR 3-note root+fifth+octave chords (C2+G2+C3, G2+D3+G3) where active fifth lo+7 masks 6*lo!
            if (
              (loF0 < 100 &&
                o1n < 0.32 &&
                o2n >= 0.7 &&
                ((r2 >= (isGuided ? 2.6 : 3.2) &&
                  r3 >= (isGuided ? 1.85 : 2.3) &&
                  o3n >= 0.25 &&
                  evenOddRatio >= 1.65) ||
                  (o2n >= 0.85 &&
                    r2 >= (isGuided ? 3.8 : 4.0) &&
                    o3n >= 0.18 &&
                    r3 >= (isGuided ? 1.22 : 1.32) &&
                    evenOddRatio >= 1.55) ||
                  (isGuided &&
                    o2n >= 0.85 &&
                    r2 >= 2.6 &&
                    o3n >= 0.22 &&
                    r3 >= 1.2 &&
                    o5n >= 0.18 &&
                    r5 >= 1.9 &&
                    this.noteHarmSpread[hiIdx] <= 4.5))) ||
              (o1n < 0.28 && o7n >= 0.36 && r7 >= 4.0 && o2n >= 0.7 && r2 >= 2.2 && evenOddRatio >= 1.35) ||
              (o3MaskedByActiveFifth &&
                o2n >= 0.55 &&
                r2 >= 3.0 &&
                r5 >= 2.0 &&
                o5n >= 0.1 &&
                evenOddRatio >= 1.65)
            ) {
              return true;
            }
            // Clean un-rolled-off quiet 1:0.5 guided/unguided 5-harmonic bass octaves (e.g. C3+C4 in synth tests
            // where b1 is NOT HPF-wiped and 8*lo=4*hi is NOT strike-point-notched!)
            if (
              (hasH8 || (r4 >= 1.0 && o4n >= 0.04)) &&
              b1 >= refAmp * 0.25 &&
              o1n >= 0.7 &&
              o2n >= 0.3 &&
              r1 >= (isGuided ? 1.55 : 1.85) &&
              r2 >= (isGuided ? 1.65 : 1.95) &&
              r3 >= (isGuided ? 1.75 : 2.15) &&
              evenOddRatio >= 1.45
            ) {
              return true;
            }
          }
          // Guided 1:0.35 quiet bass octave fallback (only with clear non-notched h8 + strong r1/r2/eo)
          if (
            isGuided &&
            !unnotchedSoloLike &&
            o1n >= 0.65 &&
            r1 >= 2.4 &&
            r2 >= 1.35 &&
            evenOddRatio >= 1.75 &&
            (hasH8 ||
              (o4n >= 0.04 &&
                r4 >= 0.62 &&
                r1 >= 3.2 &&
                r2 >= 1.8 &&
                r5 >= 3.5 &&
                evenOddRatio >= 2.4))
          ) {
            return true;
          }
          return false;
        }

        // Treble / mid-range octaves (loF0 >= 204Hz, e.g. G#3+G#4, A3+A4, C4+C5):
        const deepRolledOffMid = loF0 < 245 && (b1 < o1 * 0.35 || b1 < refAmp * 0.25);
        const mellowUpperOctConfirmed =
          loF0 >= 230 &&
          o1 >= b1 * (isGuided && isExpectedNote(hiIdx) ? 1.05 : 1.12) &&
          o2 >= o1 * 0.15 &&
          (isGuided && isExpectedNote(hiIdx)
            ? (surgedCount >= 2 && r1 >= 2.05 && r2 >= 1.42) ||
              (r1 >= 2.1 && r2 >= 1.1 && this.noteFundRatio[hiIdx] >= 0.45)
            : (!expected || expected.length <= 1) &&
              o1 >= b1 * 1.22 &&
              r1 >= 2.25 &&
              r2 >= 1.35 &&
              r3 >= 1.25);
        const nonMonotoneUpper =
          o2 >= o1 * (isGuided ? 0.39 : 0.54) ||
          o3 >= o1 * (isGuided ? 0.22 : 0.28) ||
          Math.max(r3, r4) >= (isGuided ? 2.1 : 2.65);
        const r2ShortcutOk =
          !deepRolledOffMid &&
          r2 >= (isGuided ? 2.25 : 2.95) &&
          o2 >= o1 * (isGuided ? 0.52 : 0.68);
        const overtoneConfirmed =
          (surgedCount >= (deepRolledOffMid && !isGuided ? 3 : 2) &&
            nonMonotoneUpper &&
            (!deepRolledOffMid || isGuided || r2 >= 2.25 || r4 >= 2.0)) ||
          mellowUpperOctConfirmed ||
          r2ShortcutOk;
        const fundTowerConfirmed =
          !deepRolledOffMid &&
          o1 >= Math.max(b1 * (isGuided ? 4.2 : 5.2), b3 * (isGuided ? 2.8 : 3.45), refAmp * 0.34) &&
          (r3 >= (isGuided ? 1.55 : 1.95) || (r4 >= 0.5 && b3 >= b1 * 0.8));

        return overtoneConfirmed || fundTowerConfirmed;
      }

      // m === 3 (twelfth M+19), m === 4 (double-octave M+24), or m === 6 (31st M+31)
      const r1 = ratios[1];
      const o1 = obsAmps[1];
      const r2 = maxK >= 2 ? ratios[2] : 0;
      const o2 = maxK >= 2 ? obsAmps[2] : 0;
      const r3 = maxK >= 3 ? ratios[3] : 0;
      const o3 = maxK >= 3 ? obsAmps[3] : 0;
      const r4 = maxK >= 4 ? ratios[4] : 0;
      const o4 = maxK >= 4 ? obsAmps[4] : 0;
      const r5 = maxK >= 5 ? ratios[5] : 0;
      const o5 = maxK >= 5 ? obsAmps[5] : 0;
      const combNotchedBassTwelfth =
        m === 3 &&
        hiF0 < 210 &&
        o2 >= refAmp * 0.4 &&
        o3 >= refAmp * 0.25 &&
        r2 >= 2.8 &&
        r3 >= 3.5 &&
        this.noteHarmSpread[hiIdx] <= 4.5;
      const minFundHi = isGuided
        ? m === 6
          ? 0.45
          : m === 4
            ? 0.24
            : m === 3 && hiF0 < 290
              ? 0.14
              : 0.34
        : m === 6
          ? 0.58
          : m === 3 && hiF0 < 290
            ? 0.18
            : 0.46;
      if (!combNotchedBassTwelfth && this.noteFundRatio[hiIdx] < minFundHi) {
        return false;
      }
      // Prevent M+12+M+24 confusion when M+12 is already active OR when M+12's unshared odd partials
      // (3*midOct = 6*lo and 5*midOct = 10*lo, which M+24 CANNOT produce!) strongly surge (e.g. E2+E3, D2+D3, F2+F3)!
      if (m === 4 && hiIdx - 12 >= 0) {
        const midOct = hiIdx - 12;
        let midOctActive = false;
        for (let a = 0; a < curActiveLen; a++) {
          if (this.shortlist[this.activeSet[a]] === midOct) {
            midOctActive = true;
            break;
          }
        }
        if (this.noteSnrValid[midOct] === 1 && (!isGuided || !isExpectedNote(hiIdx))) {
          const midH3 = loMaxH >= 6 ? this.partAmp[loOff + 5] : 0;
          const midH5 = loMaxH >= 10 ? this.partAmp[loOff + 9] : 0;
          const a5Lo = loMaxH >= 5 ? this.partAmp[loOff + 4] : 0;
          const a7Lo = loMaxH >= 7 ? this.partAmp[loOff + 6] : 0;
          const pred6Lo = a5Lo > 0 && a7Lo > 0 ? 0.5 * (a5Lo + a7Lo) : Math.max(a5Lo, a7Lo) * 0.92;
          const r3Mid = midH3 / Math.max(pred6Lo, refAmp * 0.008);
          const midOctHasOddSurge =
            (r3Mid >= 1.48 && midH3 >= Math.max(refAmp * 0.28, o1 * 0.75)) ||
            (r3Mid >= 1.32 && midH3 >= Math.max(refAmp * 0.32, o1 * 0.75) && midH5 >= refAmp * 0.08) ||
            (isExpectedNote(midOct) && r3Mid >= 1.15 && midH3 >= Math.max(refAmp * 0.14, o1 * 0.55));
          if (
            midOctActive ||
            midOctHasOddSurge ||
            (this.noteFundRatio[midOct] >= 0.4 &&
              this.partAmp[midOct * MAX_HARMONICS] > o1 * 1.6 &&
              r1 < 1.9)
          ) {
            return false;
          }
        }
      }
      // Prevent M+19 when hi-12 (M+7 fifth) is actually playing, OR when hi+12 (M+31 = 6*lo) is
      // actually playing and impersonates M+19 via 2*hi (=6*lo) with tiny 3*hi (=9*lo)!
      if (m === 3) {
        if (hiIdx - 12 >= 0 && this.noteScores[hiIdx - 12] > this.noteScores[hiIdx] * 0.75) {
          sampleHarmonicPeak(hiF0 * 1.5, 40);
          const odd15 = this.pkOutAmp;
          sampleHarmonicPeak(hiF0 * 2.5, 40);
          const odd25 = this.pkOutAmp;
          const oddBelow = Math.max(odd15, odd25);
          if (oddBelow > o1 * 0.6 || this.noteFundEnergies[hiIdx - 12] > refAmp * 0.035) {
            return false;
          }
        }
        if (
          hiIdx + 12 < NUM_NOTES &&
          this.noteSnrValid[hiIdx + 12] === 1 &&
          this.noteFundRatio[hiIdx + 12] >= 0.65 &&
          o2 >= refAmp * 0.65 &&
          (o2 > o1 * 2.5 || (o2 >= o1 * 1.15 && o4 >= Math.max(refAmp * 0.08, o3 * 2.5))) &&
          o3 < o2 * 0.08 &&
          (!isGuided || !isExpectedNote(hiIdx))
        ) {
          return false;
        }
      }

      // Count upper surging partials (k >= 2) with meaningful amplitude relative to o1 (blocks tiny solo overtones!)
      let upperStrongSurged = 0;
      const minUpperRel = m === 3 ? 0.2 : 0.125;
      for (let k = 2; k <= maxK; k++) {
        if (ratios[k] >= ratioCut && obsAmps[k] >= Math.max(refAmp * 0.04, o1 * minUpperRel)) {
          upperStrongSurged++;
        }
      }

      if (m === 6) {
        const m6Ok =
          (r1 >= (isGuided ? 1.9 : 3.8) &&
            o1 >= refAmp * (isGuided ? 0.16 : 0.28) &&
            upperStrongSurged >= (isGuided ? 1 : 2)) ||
          (o1 >= refAmp * 0.6 &&
            this.noteHarmSpread[hiIdx] <= 7.5 &&
            ((r1 >= 1.35 && r2 >= 3.2 && o2 >= Math.max(refAmp * 0.14, o1 * 0.14) && r3 >= 4.0 && o3 >= refAmp * 0.07) ||
              (r1 >= 1.85 && r2 >= 1.9 && o2 >= Math.max(refAmp * 0.1, o1 * 0.11) && r3 >= 3.2) ||
              (r1 >= 2.2 && r2 >= 1.35 && r3 >= 4.5 && o3 >= refAmp * 0.075)));
        if (!m6Ok) return false;
        // Scratch buffers are done being read: defer to lower twelfth (M+19, 2*midTw=6*lo) OR
        // lower octave (M+12, 3*midOct=6*lo, e.g. G2+G3 tail impersonating D5=6*G2=3*G3!) whenever
        // either lower parent owns strong unshared partials or itself verifies!
        const midTwelfth = hiIdx - 12;
        const midOct6 = loIdx + 12;
        if (!isGuided || !isExpectedNote(hiIdx)) {
          if (midTwelfth >= 0) {
            const midOff = midTwelfth * MAX_HARMONICS;
            const midH1 = this.partAmp[midOff];
            const midH3 = this.noteMaxH[midTwelfth] >= 3 ? this.partAmp[midOff + 2] : 0;
            const a8Lo = probeLoPartial(8);
            const a10Lo = probeLoPartial(10);
            const pred9Lo =
              a8Lo > 0 && a10Lo > 0 ? 0.5 * (a8Lo + a10Lo) : Math.max(a8Lo, a10Lo, 0) * 0.92;
            const r3MidTw = midH3 / Math.max(pred9Lo, refAmp * 0.008);
            const midTwHasOddSurge =
              this.noteSnrValid[midTwelfth] === 1 &&
              midH1 >= o1 * 0.2 &&
              midH3 >= Math.max(refAmp * 0.14, o1 * 0.16) &&
              r3MidTw >= 2.2;
            if (
              midTwHasOddSurge ||
              verifyOverlappingInterval(
                loIdx,
                midTwelfth,
                isGuided || isExpectedNote(midTwelfth),
                curActiveLen
              )
            ) {
              return false;
            }
          }
          if (midOct6 < NUM_NOTES && this.noteSnrValid[midOct6] === 1) {
            const octOff = midOct6 * MAX_HARMONICS;
            const octH1 = this.partAmp[octOff];
            const octH2 = this.noteMaxH[midOct6] >= 2 ? this.partAmp[octOff + 1] : 0;
            const octH4 = this.noteMaxH[midOct6] >= 4 ? this.partAmp[octOff + 3] : 0;
            const a3Lo = probeLoPartial(3);
            const a5Lo = probeLoPartial(5);
            const pred4Lo =
              a3Lo > 0 && a5Lo > 0 ? 0.5 * (a3Lo + a5Lo) : Math.max(a3Lo, a5Lo, 0) * 0.92;
            const r2MidOct = octH2 / Math.max(pred4Lo, refAmp * 0.008);
            const midOctHasUnshared =
              octH1 >= Math.max(refAmp * 0.45, o1 * 0.55) &&
              octH2 >= Math.max(refAmp * 0.35, o1 * 0.45) &&
              octH4 >= refAmp * 0.12 &&
              r2MidOct >= 1.15;
            if (
              midOctHasUnshared ||
              verifyOverlappingInterval(
                loIdx,
                midOct6,
                isGuided || isExpectedNote(midOct6),
                curActiveLen
              )
            ) {
              return false;
            }
          }
        }
        return true;
      }
      if (m === 3) {
        // Reject odd-order saturation/comb twelfth aliases (e.g. Solo 300Hz 9ms D2->A3 where tanh x^3 boosts
        // 3*A3=9*D2 and 5*A3=15*D2 while even multiples 2*A3 & 4*A3 stay flat and spread > 5c).
        const oddOnlySatTwelfth =
          !isGuided &&
          r2 < 2.15 &&
          r4 < 1.4 &&
          this.noteHarmSpread[hiIdx] > 5.0 &&
          upperStrongSurged <= 2;
        if (
          !oddOnlySatTwelfth &&
          o1 >= refAmp * (isGuided ? 0.14 : 0.22) &&
          ((r1 >= (isGuided ? 1.72 : 2.2) && upperStrongSurged >= (isGuided ? 1 : 2)) ||
            (r1 >= 1.85 && upperStrongSurged >= 3))
        ) {
          return true;
        }
        // Bass/low-mid twelfths across room comb delays (C2+G3, C#2+G#3, D2+A3, E2+B3, F2+C4):
        // A real twelfth has razor-tight harmonic alignment (sp <= 4.5c vs solo lo's 3k-shifted sp >= 5..7.5c)
        // alongside multi-partial 6*lo/9*lo/12*lo surge even when a room comb notches 3*lo (h1 of hi)!
        const tightTwelfth = this.noteHarmSpread[hiIdx] <= 4.5;
        if (
          r1 >= (hiF0 < 230 ? (isGuided ? 0.68 : 0.95) : isGuided ? 1.05 : 1.3) &&
          r2 >= (isGuided ? 2.1 : 2.35) &&
          r3 >= (isGuided ? 1.55 : 2.0) &&
          o1 >= refAmp * 0.12 &&
          o2 >= refAmp * 0.25 &&
          o3 >= refAmp * 0.14
        ) {
          return true;
        }
        if (
          tightTwelfth &&
          ((r1 >= 2.5 && o1 >= refAmp * 0.45 && r2 >= 1.45 && o2 >= o1 * 0.25 && (r3 >= 3.0 || r4 >= 2.0)) ||
            (hiF0 < 290 &&
              o2 >= refAmp * 0.3 &&
              ((r2 >= 2.3 && r3 >= 1.45 && o3 >= refAmp * 0.08 && (r4 >= 1.1 || r3 >= 2.5)) ||
                (r2 >= 1.5 && r3 >= 3.5 && o3 >= refAmp * 0.35 && r4 >= 2.0 && o4 >= refAmp * 0.2) ||
                (r2 >= 1.5 && r3 >= 6.0 && r4 >= 2.2 && o3 >= refAmp * 0.28) ||
                (o3 >= refAmp * 0.5 && r3 >= 6.0 && r4 >= 2.2 && o4 >= refAmp * 0.25))))
        ) {
          return true;
        }
        // Comb-notched o3 bass twelfth (e.g. C#2+G#3 at 220Hz/300Hz where 9*lo hits a room comb notch while
        // 3*lo, 6*lo, and 15*lo=5*hi surge strongly!):
        if (
          hiF0 < 230 &&
          o1 >= refAmp * 0.28 &&
          o2 >= refAmp * 0.65 &&
          r1 >= 1.55 &&
          r2 >= 2.8 &&
          r5 >= 6.0 &&
          o5 >= refAmp * 0.08
        ) {
          return true;
        }
        // Quiet 1:0.35 twelfths (C3+G4, F2+C4, G2+D4): guided allows strong h1+h2 or upper-partial tower;
        // unguided requires high-confidence h1+h2+h4 surge so 3*D2=A3 never ghosts on D2+D4!
        if (
          isGuided &&
          o1 >= refAmp * 0.1 &&
          ((r1 >= 2.3 && r2 >= 1.5 && o2 >= o1 * 0.5) ||
            (r2 >= 2.1 && r3 >= 3.5 && o2 >= o1 * 0.3 && o3 >= o1 * 0.2) ||
            (r1 >= (hiF0 < 230 ? 1.15 : 1.65) && r2 >= 2.2 && r4 >= 2.5 && o2 >= o1 * 0.3) ||
            (r3 >= 3.5 && r4 >= 4.0 && o3 >= o1 * 0.22 && o4 >= o1 * 0.16))
        ) {
          return true;
        }
        if (
          !isGuided &&
          o1 >= refAmp * 0.18 &&
          ((r2 >= 2.3 && r3 >= 3.8 && o2 >= o1 * 0.35 && o3 >= o1 * 0.22) ||
            (r1 >= 1.55 && r2 >= 2.3 && r4 >= 2.6 && o2 >= o1 * 0.32) ||
            (hiF0 < 230 &&
              o1 >= refAmp * 0.65 &&
              o2 >= o1 * 0.6 &&
              r1 >= 1.55 &&
              r2 >= 2.3 &&
              r5 >= 3.5 &&
              o5 >= o1 * 0.18))
        ) {
          return true;
        }
        return false;
      }
      // m === 4 (double-octave M+24, e.g. D2+D4, E2+E4, C3+C5, A2+E3+A4):
      // A genuine double-octave key hi ALWAYS has a visible 2nd partial (2*hi = 8*lo), whereas a solo
      // bass string's 8*lo is strike-point-notched to ~0 (blocks D#2 -> D#4 @ 300Hz 6.5ms where o2=0)!
      if (o2 < Math.max(refAmp * 0.035, o1 * 0.07)) {
        return false;
      }
      if (
        r1 >= (isGuided ? 1.65 : 2.15) &&
        o1 >= refAmp * (isGuided ? 0.15 : 0.22) &&
        upperStrongSurged >= (isGuided ? 1 : 2)
      ) {
        return true;
      }
      if (
        o1 >= refAmp * (isGuided ? 0.14 : 0.2) &&
        r2 >= (isGuided ? 3.2 : 4.2) &&
        o2 >= refAmp * (isGuided ? 0.22 : 0.3) &&
        upperStrongSurged >= 2
      ) {
        return true;
      }
      // Quiet 1:0.35 & mellow double-octaves (D2+D4, E2+E4, F2+F4, A2+A4, C3+C5):
      // Warm piano treble notes (>=F4) often have gentle h3 (0.05..0.10*o1) alongside strong h1 & h2 (4*lo & 8*lo);
      // solo bass has strike-point-suppressed 8*lo (r2<=0.41, o2<=0.04), so strong r1+r2+o2 cleanly separates them!
      if (
        !isGuided &&
        ((o1 >= refAmp * 0.3 &&
          r1 >= 2.15 &&
          r2 >= 1.45 &&
          r3 >= 4.0 &&
          o2 >= o1 * 0.2 &&
          o3 >= o1 * 0.18) ||
          (o1 >= refAmp * 0.5 &&
            r1 >= 2.2 &&
            r2 >= 1.95 &&
            o2 >= o1 * 0.2 &&
            ((o3 >= o1 * 0.05 && r3 >= 1.4) || (r5 >= 3.2 && o5 >= refAmp * 0.045))) ||
          (o1 >= refAmp * 0.35 &&
            r1 >= 1.42 &&
            r2 >= 1.72 &&
            r3 >= 1.45 &&
            o2 >= o1 * 0.28 &&
            o3 >= o1 * 0.14))
      ) {
        return true;
      }
      if (
        isGuided &&
        o1 >= refAmp * 0.18 &&
        ((r1 >= 1.38 && r2 >= 1.18 && r3 >= 1.4 && o2 >= o1 * 0.25 && o3 >= o1 * 0.14) ||
          (r1 >= 0.9 && r3 >= 2.8 && o2 >= o1 * 0.18 && o3 >= o1 * 0.12))
      ) {
        return true;
      }
      return false;
    };

    // Helper: count unshared clean peaks of candidate `candShortIdx` not already explained by `set`
    const countUnsharedEvidence = (
      candShortIdx: number,
      set: Int16Array,
      setLen: number
    ): { unsharedClean: number; maxUnsharedSnr: number; unsharedYRatio: number } => {
      const cOff = candShortIdx * MAX_HARMONICS;
      const cLen = this.dictLen[candShortIdx];
      let unsharedClean = 0;
      let maxUnsharedSnr = 0;
      let totalY2 = 0;
      let unsharedY2 = 0;

      for (let k = 0; k < cLen; k++) {
        const pIdx = this.dictPeakIdx[cOff + k];
        const y = this.pkY[pIdx];
        totalY2 += y * y;
        let shared = false;
        for (let a = 0; a < setLen && !shared; a++) {
          const sIdx = set[a];
          const sOff = sIdx * MAX_HARMONICS;
          const sLen = this.dictLen[sIdx];
          for (let j = 0; j < sLen; j++) {
            if (this.dictPeakIdx[sOff + j] === pIdx) {
              shared = true;
              break;
            }
          }
        }
        if (!shared) {
          unsharedY2 += y * y;
          const snr = this.pkSnr[pIdx];
          if (snr > maxUnsharedSnr) maxUnsharedSnr = snr;
          if (snr >= cleanHarmSnrCut) unsharedClean++;
        }
      }
      return {
        unsharedClean,
        maxUnsharedSnr,
        unsharedYRatio: totalY2 > 0 ? unsharedY2 / totalY2 : 0
      };
    };

    // ---- STEP 0: Select Primary Note with Bass-Root Parsimony ----
    let bestS0 = -1;
    let bestScore0 = 0;
    for (let s = 0; s < shortLen; s++) {
      const idx = this.shortlist[s];
      const b0 = Math.max(0, this.dictDotY[s]);
      if (b0 <= 0) continue;
      const explained = b0 * b0;
      const snrFactor = 0.8 + 0.2 * Math.min(1, this.noteCleanHarmonics[idx] / 4);
      const sc = explained * snrFactor;
      if (sc > bestScore0) {
        bestScore0 = sc;
        bestS0 = s;
      }
    }

    if (bestS0 < 0) {
      return {
        notes: [],
        primary: null,
        rms,
        rmsWin,
        dominantPeakFreq,
        dominantPeakSnr: topPeakSnr,
        noteEnergies: this.noteEnergies,
        noteBgEnergies: this.noteBgEnergies,
        noteFundEnergies: this.noteFundEnergies,
        noteUpperEnergies: this.noteUpperEnergies,
        noteFluxEnergies: this.noteFluxEnergies
      };
    }

    // Helper: total compressed peak energy explained by candidate's aligned matched peaks
    const matchedPeakEnergy = (shortIdx: number): number => {
      const off = shortIdx * MAX_HARMONICS;
      const len = this.dictLen[shortIdx];
      let sum = 0;
      for (let k = 0; k < len; k++) {
        const y = this.pkY[this.dictPeakIdx[off + k]];
        sum += y * y;
      }
      return sum;
    };

    // Parsimony root promotion: if a valid lower harmonic parent (-12, -19, -24) explains strictly
    // more aligned spectral peaks (even with dominant 2nd/3rd harmonic!) AND owns genuine unshared
    // coprime/odd partials, promote it over its overtone alias!
    for (let pass = 0; pass < 2; pass++) {
      const curIdx = this.shortlist[bestS0];
      const curExplained = this.dictDotY[bestS0] * this.dictDotY[bestS0];
      const curMatched = matchedPeakEnergy(bestS0);
      let promotedS = -1;
      let promotedScore = 0;

      for (let s = 0; s < shortLen; s++) {
        if (s === bestS0) continue;
        const candIdx = this.shortlist[s];
        const m = getOverlapMultiple(candIdx, curIdx);
        if (m < 2 || m > 4) continue;
        if (this.noteHarmSpread[candIdx] > (candIdx < 24 ? 15.0 : 11.5)) continue;
        // Never let a messy zero-fundamental composite sub-octave (e.g. D3+F3 -> F2 at sp=13.9c, fR=0.02)
        // steal Step 0 from a crisp real bass note (F3 at sp=4.8c, fR=0.26)!
        if (
          this.noteFundRatio[candIdx] < 0.15 &&
          this.noteHarmSpread[candIdx] > Math.max(10.5, this.noteHarmSpread[curIdx] + 4.5)
        ) {
          continue;
        }

        const candExpl = this.dictDotY[s] * this.dictDotY[s];
        const candMatched = matchedPeakEnergy(s);
        const matchesMoreSpectrum =
          candMatched > curMatched * 1.03 && candExpl >= curExplained * 0.36;
        const matchesComparable = candExpl >= curExplained * (m === 2 ? 0.65 : 0.6);
        // When a loud upper chord note (e.g. A4=2*A3=4*A2 in 0.4:1 A2+A4) inflates curIdx's dictDotY,
        // still allow Step 0 octave root promotion if candIdx owns >=3 strong odd & >=2 coprime-to-6 partials!
        const strongOddBassRoot =
          m === 2 &&
          candIdx < 24 &&
          this.noteHarmSpread[candIdx] <= 9.0 &&
          this.noteOddClean[candIdx] >= 3 &&
          this.noteCoprime6Clean[candIdx] >= 2 &&
          candExpl >= curExplained * 0.2 &&
          candMatched >= curMatched * 0.92;
        if (!matchesMoreSpectrum && !matchesComparable && !strongOddBassRoot) continue;

        // Count genuinely strong, aligned unshared partials of candIdx (prevents pink-noise sub-twelfths
        // like F2->C4 or C3->G4 and sub-double-octaves like G2->G4 from stealing Step 0!)
        const cOff = candIdx * MAX_HARMONICS;
        const cMaxH = this.noteMaxH[candIdx];
        const cRef = Math.max(1e-9, this.notePeakRef[candIdx]);
        const minUnshSnr = (m === 2 ? 3.8 : 4.0) * snrScale;
        const minUnshRel = m === 2 ? 0.08 : 0.075;
        let unshStrong = 0;
        for (let h = 1; h <= cMaxH; h++) {
          if (h % m === 0) continue;
          if (this.partAligned[cOff + h - 1] === 0) continue;
          if (
            this.partSnr[cOff + h - 1] >= minUnshSnr &&
            this.partAmp[cOff + h - 1] >= cRef * minUnshRel
          ) {
            unshStrong++;
          }
        }
        // Never let a composite sub-octave with ZERO h1, h3, h7, and h9 (e.g. C#2+E3 -> E2 where
        // E3 supplies even partials and C#2 supplies colliding h5/h11!) steal Step 0 from E3!
        if (
          m === 2 &&
          candIdx >= 4 &&
          this.partAmp[cOff] < cRef * 0.04 &&
          this.partAmp[cOff + 2] < cRef * 0.04 &&
          (cMaxH < 7 || this.partAmp[cOff + 6] < cRef * 0.04) &&
          (cMaxH < 9 || this.partAmp[cOff + 8] < cRef * 0.04)
        ) {
          continue;
        }
        if (this.noteHarmSpread[candIdx] > 11.5 && unshStrong < 2) continue;
        const isDom3Bass =
          m === 3 &&
          candIdx < 36 &&
          this.partAmp[cOff + 2] >= cRef * 0.8 &&
          this.partAmp[cOff + 1] >= cRef * 0.11 &&
          this.partAmp[cOff + 1] <= cRef * 0.48 &&
          this.partSnr[cOff + 2] >= 8.0 * snrScale &&
          this.partSnr[cOff + 1] >= (candIdx < 12 ? 2.0 : 3.0) * snrScale &&
          this.partAmp[cOff + 5] < cRef * 0.035;
        const minNeededUnsh = m === 2 || isDom3Bass ? 1 : 2;
        if (unshStrong < minNeededUnsh && !isDom3Bass) continue;
        if (m >= 3 && candExpl < curExplained * 0.42 && this.noteFundRatio[candIdx] < 0.12) {
          if (!isDom3Bass) continue;
        }

        const hasRootProof =
          this.noteVerifiedRealBass[candIdx] === 1 ||
          (this.noteFundRatio[candIdx] >= 0.07 &&
            (this.noteOddClean[candIdx] >= 2 || this.noteNonThirdClean[candIdx] >= 3)) ||
          (candIdx < 24 &&
            this.noteOddClean[candIdx] >= 2 &&
            this.noteCoprime6Clean[candIdx] >= 2 &&
            this.noteCoprime6Sum[candIdx] >= 0.16) ||
          isDom3Bass ||
          (candIdx < 12 &&
            this.noteCleanHarmonics[candIdx] >= 3 &&
            this.noteOddClean[candIdx] >= 1 &&
            this.partAmp[cOff + 2] / cRef >= 0.11 &&
            this.noteOddRatio[candIdx] >= 0.09 &&
            this.partAmp[cOff + 5] / cRef < 0.035);

        if (hasRootProof && candMatched > promotedScore) {
          promotedScore = candMatched;
          promotedS = s;
        }
      }
      if (promotedS >= 0) {
        bestS0 = promotedS;
      } else {
        break;
      }
    }

    let activeLen = 1;
    this.activeSet[0] = bestS0;
    this.activeVerified.fill(0);
    let currentRes = solveNNLS(this.activeSet, 1, this.activeX);

    const primaryMidiIdx = this.shortlist[bestS0];
    const primaryCents = 1200 * Math.log2(Math.max(1, this.notePeakFreq[primaryMidiIdx]) / noteF0Table[primaryMidiIdx]);

    // ---- STEPS 1..maxPolyphony-1: Joint NNLS Polyphonic Extraction ----
    for (let step = 1; step < maxPolyphony; step++) {
      let bestCandS = -1;
      let bestCandRank = 0;
      let bestCandRes = currentRes;
      let bestCandVerified = false;
      let bestCandOverlapPos = -1;

      const xMax = (() => {
        let mx = 0;
        for (let i = 0; i < activeLen; i++) if (this.activeX[i] > mx) mx = this.activeX[i];
        return Math.max(mx, 1e-9);
      })();

      for (let s = 0; s < shortLen; s++) {
        let alreadyIn = false;
        for (let a = 0; a < activeLen; a++) {
          if (this.activeSet[a] === s) {
            alreadyIn = true;
            break;
          }
        }
        if (alreadyIn) continue;

        const candIdx = this.shortlist[s];
        const candF0 = this.notePeakFreq[candIdx];
        const candGuided =
          isExpectedNote(candIdx) &&
          (() => {
            for (let a = 0; a < activeLen; a++) {
              if (isExpectedNote(this.shortlist[this.activeSet[a]])) return true;
            }
            return false;
          })();

        // Classify harmonic relationship to all active notes — prefer the SMALLEST overlap multiple m
        // (e.g. in C2+E4, B5=3*E4=15*C2 matches E4 with m=3 instead of slipping past C2 with m=15!)
        let overlapPos = -1;
        let overlapKind: 'none' | 'upper' | 'lower' = 'none';
        let bestOverlapM = 99;
        for (let a = 0; a < activeLen; a++) {
          const actIdx = this.shortlist[this.activeSet[a]];
          const mUp = getOverlapMultiple(actIdx, candIdx);
          if (mUp > 0 && mUp < bestOverlapM) {
            bestOverlapM = mUp;
            overlapPos = a;
            overlapKind = 'upper';
          }
          const mLo = getOverlapMultiple(candIdx, actIdx);
          if (mLo > 0 && mLo < bestOverlapM) {
            bestOverlapM = mLo;
            overlapPos = a;
            overlapKind = 'lower';
          }
        }

        // Check if cand is a 7th-harmonic / 7/2-harmonic / upper-comb ghost (diff = 34, 22)
        let isUpperNonIntegerGhost = false;
        for (let a = 0; a < activeLen; a++) {
          const actIdx = this.shortlist[this.activeSet[a]];
          const diff = candIdx - actIdx;
          const candC = 1200 * Math.log2(Math.max(1, candF0) / noteF0Table[candIdx]);
          const actC = 1200 * Math.log2(Math.max(1, this.notePeakFreq[actIdx]) / noteF0Table[actIdx]);
          if (
            (diff === 34 && (candC <= -15 || this.noteCleanHarmonics[candIdx] < 3)) ||
            (diff === 22 &&
              candC <= -18 &&
              candC - actC <= -15 &&
              this.noteCleanHarmonics[candIdx] <= 3) ||
            (actIdx < 20 && candIdx >= 24 && this.noteFundRatio[candIdx] < 0.12)
          ) {
            isUpperNonIntegerGhost = true;
            break;
          }
        }
        if (isUpperNonIntegerGhost && !candGuided) continue;

        let verifiedOverlap = false;
        if (overlapKind === 'upper') {
          // Prevent cascading unguided overtone chains (e.g. C3->C4->C5, [C4,E4,G4]->C5, G3->D5):
          // block unguided overlaps from non-primary active notes EXCEPT when `loIdx` is the lowest
          // active bass root (<G#3) forming an octave (m=2), e.g. C2 in [G2, C2] -> C2+G2+C3!
          const loIdx = this.shortlist[this.activeSet[overlapPos]];
          let isLowestBassRootOctave = bestOverlapM === 2 && loIdx < 20;
          if (isLowestBassRootOctave) {
            for (let a = 0; a < activeLen; a++) {
              if (a !== overlapPos && this.shortlist[this.activeSet[a]] < loIdx) {
                isLowestBassRootOctave = false;
                break;
              }
            }
          }
          if (!candGuided && overlapPos > 0 && !isLowestBassRootOctave) continue;
          if (!verifyOverlappingInterval(loIdx, candIdx, candGuided, activeLen)) continue;
          verifiedOverlap = true;
        } else if (overlapKind === 'lower') {
          const hiIdx = this.shortlist[this.activeSet[overlapPos]];
          // Lower sub-harmonic candidate MUST have genuine high-SNR unshared peaks across ALL active notes
          // and genuine bass support (prevents [C4,E4]->C2, [C4,E4,G4]->F2, weakF0 C3->C2!)
          const evAll = countUnsharedEvidence(s, this.activeSet, activeLen);
          if (evAll.unsharedClean < 2 || evAll.maxUnsharedSnr < 4.8 * snrScale) continue;
          if (
            !candGuided &&
            activeLen >= 2 &&
            (evAll.maxUnsharedSnr < 6.5 * snrScale ||
              (this.noteFundRatio[candIdx] < 0.35 && this.noteCoprime6Clean[candIdx] < 2))
          ) {
            continue;
          }
          if (
            this.noteFundRatio[candIdx] < 0.12 &&
            !(candGuided && evAll.unsharedClean >= 2 && this.noteOddClean[candIdx] >= 2) &&
            (this.noteCoprime6Clean[candIdx] < 2 || this.noteNonThirdClean[candIdx] < 3)
          ) {
            continue;
          }
          // When hiIdx (e.g. E4) is ALREADY active primary and candIdx (e.g. C2, m=5 below E4) owns >=4
          // clean unshared bass partials including odd & coprime-to-6 partials, C2 is unambiguously real
          // even if E4's h1 is desk-comb-notched (stops C3+G3 from splitting C2 in C2+E4!).
          const strongLowerM5 =
            bestOverlapM === 5 &&
            evAll.unsharedClean >= 4 &&
            evAll.maxUnsharedSnr >= 6.0 * snrScale &&
            this.noteOddClean[candIdx] >= 3 &&
            this.noteCoprime6Clean[candIdx] >= 2 &&
            this.noteNonThirdClean[candIdx] >= 3 &&
            this.noteHarmSpread[candIdx] <= 11.0;
          if (!strongLowerM5 && !verifyOverlappingInterval(candIdx, hiIdx, candGuided, activeLen)) {
            continue;
          }
          verifiedOverlap = true;
        }

        // Solve Joint NNLS with trial set S' = S ∪ {s}
        for (let a = 0; a < activeLen; a++) this.trialSet[a] = this.activeSet[a];
        this.trialSet[activeLen] = s;
        const trialRes = solveNNLS(this.trialSet, activeLen + 1, this.trialX);
        const xCand = this.trialX[activeLen];
        const gain = currentRes - trialRes;
        const gainFrac = gain / E0;
        const xRatio = xCand / xMax;

        if (!verifiedOverlap) {
          // Independent pitch validation: requires genuine unshared spectral evidence + residual reduction
          const ev = countUnsharedEvidence(s, this.activeSet, activeLen);
          const candCents = 1200 * Math.log2(Math.max(1, candF0) / noteF0Table[candIdx]);
          // Any cleanly in-tune piano key (|candCents|<=18c) passes even alongside gliding speech;
          // off-pitch speaker IMD lines (-31c) and 2-harmonic noise blips (e.g. F5@-29c) fail!
          const tuningOk =
            candGuided ||
            Math.abs(candCents) <= 18 ||
            (Math.abs(candCents - primaryCents) <= 23 &&
              !(
                this.noteCleanHarmonics[candIdx] <= 2 &&
                Math.abs(candCents) > 22 &&
                Math.abs(candCents - primaryCents) > 18
              ));
          if (!tuningOk) continue;

          // Collision-resistant spread for bass keys in polyphonic chords (e.g. C3 in D2+C3 or -20c C3+E3
          // where 1-3 upper partials collide within 35c of the other played note while 5+ aligned partials
          // sit razor-tight!). Monophonic Step 0 / speech always keeps raw noteHarmSpread untouched.
          const candChordSpread =
            candIdx < 24 &&
            this.noteAlignedClean[candIdx] >= 4 &&
            this.noteAlignedClean[candIdx] * 2 >= this.noteCleanHarmonics[candIdx] &&
            this.noteOddClean[candIdx] >= 2 &&
            this.noteAlignedSpread[candIdx] <= 8.8
              ? this.noteAlignedSpread[candIdx]
              : this.noteHarmSpread[candIdx];

          const isBass = noteF0Table[candIdx] < 265;
          const hasGuidedQuietMulti =
            candGuided && ev.unsharedClean >= 2 && ev.maxUnsharedSnr >= 5.5 * snrScale;
          const minGain = candGuided ? (hasGuidedQuietMulti ? 0.004 : 0.01) : 0.022;
          const minXRatio = candGuided ? (hasGuidedQuietMulti ? 0.055 : 0.09) : 0.13;
          const minUnsharedSnr = (candGuided ? 3.8 : isBass ? 4.6 : 5.2) * snrScale;
          const minCleanH = candGuided ? 2 : ev.unsharedClean >= 2 ? 2 : 3;
          const maxCandSpread =
            candGuided && ev.unsharedClean >= 3 && ev.maxUnsharedSnr >= 10.0 * snrScale
              ? 15.5
              : candGuided
                ? 11.5
                : 10.0;

          if (
            xCand <= 0 ||
            xRatio < minXRatio ||
            gainFrac < minGain ||
            ev.unsharedClean < 1 ||
            ev.maxUnsharedSnr < minUnsharedSnr ||
            this.noteCleanHarmonics[candIdx] < minCleanH ||
            candChordSpread > maxCandSpread ||
            (this.noteFundRatio[candIdx] < 0.18 && this.noteCleanHarmonics[candIdx] < 3 && !isBass)
          ) {
            continue;
          }

          // Truly-unshared peak verification against ALL active notes (including high-order partials h<=28..30
          // of active bass notes < C4 that exceed noteMaxH, e.g. 14*F#2==11*A#2, 15*D2==9*B2, 15*C2==6*E3!):
          // Blocks solo sub-multiple ghosts, 300Hz composite ghosts, and Vol-1 decaying-tail noise-assisted ghosts!
          if (!candGuided) {
            let hasActiveBass = false;
            for (let a = 0; a < activeLen; a++) {
              if (this.shortlist[this.activeSet[a]] < 24) {
                hasActiveBass = true;
                break;
              }
            }
            if (hasActiveBass || activeLen >= 2) {
              let trulyUnsharedClean = 0;
              let trulyUnsharedLowClean = 0;
              let trulyUnsharedMaxSnr = 0;
              const cOffH = s * MAX_HARMONICS;
              const cLenH = this.dictLen[s];
              for (let k = 0; k < cLenH; k++) {
                const pIdx = this.dictPeakIdx[cOffH + k];
                const pSnr = this.pkSnr[pIdx];
                if (pSnr < cleanHarmSnrCut) continue;
                const pf = this.pkFreq[pIdx];
                let explainedByActive = false;
                for (let a = 0; a < activeLen && !explainedByActive; a++) {
                  const actShort = this.activeSet[a];
                  const actIdx = this.shortlist[actShort];
                  const aOffD = actShort * MAX_HARMONICS;
                  const aLenD = this.dictLen[actShort];
                  for (let j = 0; j < aLenD; j++) {
                    if (this.dictPeakIdx[aOffD + j] === pIdx) {
                      explainedByActive = true;
                      break;
                    }
                  }
                  if (explainedByActive || actIdx >= 24) continue;
                  const aF0 = this.notePeakFreq[actIdx];
                  const aB = this.noteInharmB[actIdx];
                  const maxCheckH = candIdx - actIdx >= 12 ? 30 : candIdx > actIdx ? 28 : 16;
                  const estH = Math.round(pf / Math.max(1, aF0));
                  if (estH >= 1 && estH <= maxCheckH) {
                    for (let dh = -1; dh <= 1; dh++) {
                      const hh = estH + dh;
                      if (hh < 1 || hh > maxCheckH) continue;
                      const predF = aF0 * hh * (aB > 0 ? Math.sqrt(1 + aB * (hh * hh - 1)) : 1);
                      if (Math.abs((1731.234 * (pf - predF)) / Math.max(1, predF)) <= 38) {
                        explainedByActive = true;
                        break;
                      }
                    }
                  }
                }
                if (!explainedByActive) {
                  trulyUnsharedClean++;
                  if (pf <= candF0 * 8.5) trulyUnsharedLowClean++;
                  if (pSnr > trulyUnsharedMaxSnr) trulyUnsharedMaxSnr = pSnr;
                }
              }

              const lowFundOrSparse =
                this.noteFundRatio[candIdx] < 0.08 || this.noteCleanHarmonics[candIdx] <= 2;
              if (
                trulyUnsharedClean < 1 ||
                trulyUnsharedMaxSnr < minUnsharedSnr ||
                (lowFundOrSparse &&
                  (trulyUnsharedClean < (this.noteFundRatio[candIdx] < 0.08 ? 2 : 1) ||
                    trulyUnsharedLowClean < 1))
              ) {
                continue;
              }
              if (activeLen >= 2) {
                const centsGap = Math.abs(candCents - primaryCents);
                if (
                  trulyUnsharedLowClean < 1 ||
                  trulyUnsharedMaxSnr < (isBass ? 5.8 : 6.0) * snrScale ||
                  (this.noteFundRatio[candIdx] < 0.08 &&
                    (trulyUnsharedClean < 2 || trulyUnsharedMaxSnr < 7.5 * snrScale || centsGap > 16)) ||
                  (trulyUnsharedClean === 1 &&
                    (this.noteFundRatio[candIdx] < 0.35 ||
                      trulyUnsharedMaxSnr < 7.5 * snrScale ||
                      centsGap > 14)) ||
                  (centsGap > 14 && (trulyUnsharedClean < 2 || trulyUnsharedMaxSnr < 6.5 * snrScale))
                ) {
                  continue;
                }
              }
            }
          }

          // Reject single-partial weak fifth ghosts (diff=7) when 0 independent fundamental/harmonics
          let weakFifthGhost = false;
          for (let a = 0; a < activeLen; a++) {
            const actIdx = this.shortlist[this.activeSet[a]];
            if (candIdx - actIdx === 7 && this.noteFundRatio[candIdx] < 0.12 && ev.unsharedClean <= 1) {
              weakFifthGhost = true;
              break;
            }
          }
          if (weakFifthGhost) continue;
        } else {
          // Verified overlapping interval (octave / twelfth / 2-octave / 17th)
          // Note: for verified overlapping pairs, xCand can be smaller due to collinearity with lo,
          // so use verified smooth-envelope / flux proof + non-trivial score ratio!
          if (this.noteScores[candIdx] < this.noteScores[primaryMidiIdx] * (candGuided ? 0.03 : 0.06)) {
            continue;
          }
        }

        const lowerRootBonus = verifiedOverlap && overlapKind === 'lower' ? 1.35 : 1.0;
        const rank =
          (verifiedOverlap ? Math.max(gain, E0 * 0.06) : gain) *
          lowerRootBonus *
          (candGuided ? 1.65 : 1.0);
        if (rank > bestCandRank) {
          bestCandRank = rank;
          bestCandS = s;
          bestCandRes = trialRes;
          bestCandVerified = verifiedOverlap;
          bestCandOverlapPos = overlapPos;
        }
      }

      if (bestCandS < 0) break;

      // Root-parsimony promotion for secondary notes (both independent like C2+G2->C3, A2+E3->A3,
      // C3+E3->C4 AND lower overlaps like A2+A4->A3, C3+G4->C4!):
      // Checks unshared odd partials of candIdx strictly outside `activeSet ∪ {bestCandS}`, which is
      // immune to upper-octave maxH reach asymmetries AND 100% Tartini-proof (e.g. C4+G4 has 0 peaks outside {C4,G4})!
      const isUpperOfActive =
        bestCandVerified &&
        bestCandOverlapPos >= 0 &&
        getOverlapMultiple(this.shortlist[this.activeSet[bestCandOverlapPos]], this.shortlist[bestCandS]) > 0;
      if (!isUpperOfActive) {
        const curIdx = this.shortlist[bestCandS];
        const curSpread = this.noteHarmSpread[curIdx];
        const curEv = countUnsharedEvidence(bestCandS, this.activeSet, activeLen);
        for (let a = 0; a < activeLen; a++) this.trialSet[a] = this.activeSet[a];
        this.trialSet[activeLen] = bestCandS;

        let promS = -1;
        let promScore = 0;
        let promVerified = bestCandVerified;
        let promOverlapPos = bestCandOverlapPos;

        for (let s = 0; s < shortLen; s++) {
          if (s === bestCandS) continue;
          let inAct = false;
          for (let a = 0; a < activeLen; a++) {
            if (this.activeSet[a] === s) {
              inAct = true;
              break;
            }
          }
          if (inAct) continue;
          const candIdx = this.shortlist[s];
          const m = getOverlapMultiple(candIdx, curIdx);
          if (m < 2 || m > 3) continue;
          const candPromSpread =
            candIdx < 24 &&
            this.noteAlignedClean[candIdx] >= 4 &&
            this.noteAlignedClean[candIdx] * 2 >= this.noteCleanHarmonics[candIdx] &&
            this.noteOddClean[candIdx] >= 2 &&
            this.noteAlignedSpread[candIdx] <= 8.8
              ? this.noteAlignedSpread[candIdx]
              : this.noteHarmSpread[candIdx];
          if (candPromSpread > Math.min(11.5, Math.max(9.0, curSpread + 4.5))) continue;

          // Check relationship to already-active notes:
          // - Never promote if candIdx is an UPPER harmonic of an active note
          // - If candIdx is a LOWER harmonic of an active note (e.g. A2 under A4 in A2+A4, C3 under G4 in C3+G4),
          //   only allow m===2 (octave root promotion) and verify candIdx has strong unshared partials!
          let invalidOverlap = false;
          let lowerActPos = -1;
          for (let a = 0; a < activeLen; a++) {
            const ai = this.shortlist[this.activeSet[a]];
            if (getOverlapMultiple(ai, candIdx) > 0) {
              invalidOverlap = true;
              break;
            }
            const mLoAct = getOverlapMultiple(candIdx, ai);
            if (mLoAct > 0) {
              if (m !== 2) {
                invalidOverlap = true;
                break;
              }
              if (lowerActPos < 0) lowerActPos = a;
            }
          }
          if (invalidOverlap) continue;

          const extraVsCur = countUnsharedEvidence(s, this.trialSet, activeLen + 1);
          const subEv = countUnsharedEvidence(s, this.activeSet, activeLen);
          const subMatched = matchedPeakEnergy(s);
          const hasSubRoot =
            this.noteVerifiedRealBass[candIdx] === 1 ||
            (this.noteFundRatio[candIdx] >= 0.08 && this.noteOddClean[candIdx] >= 2) ||
            (candIdx < 24 && this.noteOddClean[candIdx] >= 2 && this.noteCoprime6Clean[candIdx] >= 2);
          const ownsTrueOddPartials =
            ((m === 2 &&
              extraVsCur.unsharedClean >= 2 &&
              extraVsCur.maxUnsharedSnr >= 4.5 * snrScale &&
              (lowerActPos < 0 ||
                (extraVsCur.unsharedClean >= 3 &&
                  this.noteOddClean[candIdx] >= 3 &&
                  this.noteCoprime6Clean[candIdx] >= 2))) ||
              (m === 3 &&
                lowerActPos < 0 &&
                candIdx < 24 &&
                extraVsCur.unsharedClean >= 2 &&
                extraVsCur.maxUnsharedSnr >= 4.5 * snrScale &&
                this.noteNonThirdClean[candIdx] >= 3));
          const classicProm =
            lowerActPos < 0 &&
            subEv.unsharedClean > curEv.unsharedClean &&
            subMatched > matchedPeakEnergy(bestCandS) * 1.03;

          if (hasSubRoot && (ownsTrueOddPartials || classicProm)) {
            const sc = extraVsCur.unsharedClean * 100 + subMatched;
            if (sc > promScore) {
              promScore = sc;
              promS = s;
              if (lowerActPos >= 0) {
                promVerified = true;
                promOverlapPos = lowerActPos;
              }
            }
          }
        }
        if (promS >= 0) {
          bestCandS = promS;
          bestCandVerified = promVerified;
          bestCandOverlapPos = promOverlapPos;
        }
      }

      this.activeSet[activeLen] = bestCandS;
      if (bestCandVerified) {
        this.activeVerified[activeLen] = 1;
        if (bestCandOverlapPos >= 0) this.activeVerified[bestCandOverlapPos] = 1;
      }
      activeLen++;
      currentRes = solveNNLS(this.activeSet, activeLen, this.activeX);
      if (currentRes > bestCandRes) currentRes = bestCandRes;
    }

    // Build DetectedNote[] ordered by strongest NNLS contribution (keep primary stable)
    const extracted: DetectedNote[] = [];
    for (let a = 0; a < activeLen; a++) {
      const s = this.activeSet[a];
      const idx = this.shortlist[s];
      const midi = PIANO_MIN_MIDI + idx;
      const estFreq = this.notePeakFreq[idx] || noteF0Table[idx];
      const exactF0 = noteF0Table[idx];
      const cents = Math.round(1200 * Math.log2(Math.max(1, estFreq) / exactF0));
      const peakSnr = this.notePeakSnr[idx];
      const score = this.noteScores[idx];
      const snrConf = Math.min(1, Math.log(Math.max(1.2, peakSnr)) / Math.log(12));
      const ampConf = Math.min(1, score / Math.max(rmsWin * 0.35, 1e-7));
      const confidence = Math.max(0.45, Math.min(1, Math.max(snrConf, ampConf)));

      const outSpread =
        activeLen >= 2 &&
        idx < 24 &&
        this.noteAlignedClean[idx] >= 4 &&
        this.noteAlignedClean[idx] * 2 >= this.noteCleanHarmonics[idx] &&
        this.noteOddClean[idx] >= 2 &&
        this.noteAlignedSpread[idx] <= 8.8 &&
        (idx >= 6 || this.noteFundRatio[idx] >= 0.08 || this.noteHarmSpread[idx] <= 12.5)
          ? this.noteAlignedSpread[idx]
          : this.noteHarmSpread[idx];

      extracted.push({
        midi,
        frequency: estFreq,
        cents: Math.max(-55, Math.min(55, cents)),
        score,
        confidence,
        energy: this.noteEnergies[idx],
        harmonicSpreadCents: outSpread,
        peakSnr,
        fundRatio: this.noteFundRatio[idx],
        cleanHarmonics: this.noteCleanHarmonics[idx],
        verifiedPair: this.activeVerified[a] === 1,
        verifiedRealBass: this.noteVerifiedRealBass[idx] === 1
      });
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
      noteUpperEnergies: this.noteUpperEnergies,
      noteFluxEnergies: this.noteFluxEnergies
    };
  }
}

const TRACKER_HIST_LEN = 16; // >= 133ms even at 120Hz ProMotion, >= 266ms at 60Hz

/**
 * Low-Latency Polyphonic Piano Tracker with Attack-Aware Pitch-Lock Voice Rejection,
 * Onset-Delta Staggered Chord Support, and Time-Aware Rise-Sharpness Re-Attack Detection.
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
  private prevFrameRms = 0;
  private domActiveFrames = 0;

  // Scratch per-frame Pass-1 metrics (zero allocations)
  private fastRiseE = new Float32Array(NUM_NOTES);
  private fastRise35 = new Float32Array(NUM_NOTES);
  private rise100E = new Float32Array(NUM_NOTES);
  private fastRiseFund = new Float32Array(NUM_NOTES);
  private fastRiseUpper = new Float32Array(NUM_NOTES);
  private localMin55 = new Float32Array(NUM_NOTES);
  private bgRefArr = new Float32Array(NUM_NOTES);
  private prevRecentPeakArr = new Float32Array(NUM_NOTES);
  private prevSmoothEArr = new Float32Array(NUM_NOTES);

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
  private preParentSeenTime = new Float64Array(NUM_NOTES);
  private earlyVerifiedPairTime = new Float64Array(NUM_NOTES);
  private recentReattackFluxUntil = new Float64Array(NUM_NOTES);
  private lastHoldDurationMs = new Float32Array(NUM_NOTES);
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

  // Global monophonic vocal-glide detector (only runs on steady tonal peaks, never during piano attacks)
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
    this.prevFrameRms = 0;
    this.domActiveFrames = 0;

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
    this.preParentSeenTime.fill(-10000);
    this.earlyVerifiedPairTime.fill(-10000);
    this.recentReattackFluxUntil.fill(-10000);
    this.lastHoldDurationMs.fill(0);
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
      /** Optional expected lesson chord hints (never auto-awards missing keys) */
      expectedMidis?: readonly number[] | null;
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

    const isCleanChordMember = (n: DetectedNote) => {
      const harmonics = n.cleanHarmonics ?? 0;
      const isBass = n.midi < 60;
      return (
        harmonics >= 2 &&
        ((n.fundRatio ?? 0) >= (isBass ? 0.1 : 0.2) || harmonics >= 3 || Boolean(n.verifiedRealBass)) &&
        (n.peakSnr ?? 0) >= 5.5 &&
        n.harmonicSpreadCents <= 11.5
      );
    };

    let clearPolyChord = false;
    if (frame.notes.length >= 2) {
      for (let a = 0; a < frame.notes.length && !clearPolyChord; a++) {
        const na = frame.notes[a];
        if (!isCleanChordMember(na)) continue;
        for (let b = a + 1; b < frame.notes.length; b++) {
          const nb = frame.notes[b];
          if (!isCleanChordMember(nb)) continue;
          // ONLY independent (non-harmonic-multiple) pitches relax monophonic voice-glide checks;
          // octaves/twelfths keep full strict pitch-lock so formant-rich human vowels can never spoof a chord!
          if (independentPitches(na.frequency, nb.frequency)) {
            clearPolyChord = true;
            break;
          }
        }
      }
    }

    const isMonophonicOrOctave =
      !clearPolyChord &&
      (frame.notes.length <= 1 ||
        (!frame.notes.some((n) => n.verifiedPair) &&
          frame.notes.every((n) => !independentPitches(n.frequency, frame.notes[0].frequency))));

    // 1. Global monophonic vocal-glide detector:
    //    NEVER arms during sharp rising piano hammer attacks (first ~3 frames or rms jumping >1.18x)
    //    or while a multi-note chord / held piano key is active!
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
        for (let h = 1; h <= 4; h++) {
          const target = f0 * h;
          if (Math.abs(dfreq - target) / target <= 0.03) {
            domNearHeldPiano = true;
            break;
          }
        }
        if (domNearHeldPiano) break;
      }
    }

    const rmsSurging = this.prevFrameRms > 0 && frame.rms > this.prevFrameRms * 1.18;
    this.prevFrameRms = frame.rms;

    const hasTonalDomPeak =
      frame.rms >= minRms &&
      frame.dominantPeakFreq > 80 &&
      (frame.dominantPeakSnr === undefined || frame.dominantPeakSnr >= 4.2);

    if (rejectVoice && hasTonalDomPeak) {
      this.domActiveFrames = Math.min(255, this.domActiveFrames + 1);
      // Skip ONLY initial rising-energy hammer impact (first 2 frames while RMS surges >1.22x)
      const inPianoAttackPhase = this.domActiveFrames <= 2 && rmsSurging;
      if (domNearHeldPiano || inPianoAttackPhase) {
        if (domNearHeldPiano) {
          this.domGlideCount = Math.max(0, this.domGlideCount - 1);
        }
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
      this.domActiveFrames = 0;
      this.domGlideCount = 0;
      this.prevDomFreq = 0;
      this.prevDomSigned = 0;
    }

    const voiceActive = rejectVoice && nowMs <= this.speechCooldownUntil;

    // Pass 1: Update time-aware smoothed envelopes & compute 35/55/100ms fast-rise ratios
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
    const fluxArr = frame.noteFluxEnergies;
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
      this.prevSmoothEArr[idx] = prevSmE;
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

      this.recentPeakEnergy[idx] *= recentPeakDecay;
      this.prevRecentPeakArr[idx] = this.recentPeakEnergy[idx];
      if (smE > this.recentPeakEnergy[idx]) {
        this.recentPeakEnergy[idx] = smE;
      }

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
      this.fastRiseE[idx] = (smE + bgRef) / (min55 + bgRef);
      this.fastRise35[idx] = (smE + bgRef) / (min35 + bgRef);
      this.rise100E[idx] = (smE + bgRef) / (min100 + bgRef);
      this.fastRiseFund[idx] = (smFund + bgRef * 0.45) / (minFund65 + bgRef * 0.45);
      this.fastRiseUpper[idx] = (smUpper + bgRef * 0.55) / (minUpper65 + bgRef * 0.55);
    }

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
    const primaryScore = frame.primary?.score ?? 0;

    // Pass 2: Attack-aware pitch-lock, onset-delta chord support, re-attack, and release
    for (let idx = 0; idx < NUM_NOTES; idx++) {
      const midi = PIANO_MIN_MIDI + idx;
      const rawEnergy = frame.noteEnergies[idx];
      const smE = this.smoothE[idx];
      const prevSmE = this.prevSmoothEArr[idx];
      const bgRef = this.bgRefArr[idx];
      const smBg = this.smoothBgE[idx];
      const fastRise = this.fastRiseE[idx];
      const rise100 = this.rise100E[idx];
      const fastFund = this.fastRiseFund[idx];
      const fastUpper = this.fastRiseUpper[idx];
      const fluxE = fluxArr ? fluxArr[idx] : 0;
      const locMin55 = this.localMin55[idx];
      const prevRecentPeak = this.prevRecentPeakArr[idx];
      const det = frame.rms >= minRms ? detectedByMidi.get(midi) : undefined;
      const isPresent = det !== undefined;

      const lowerOctIdx = idx - 12;
      const lowerFifthIdx = idx - 19;
      const lowerTwoOctIdx = idx - 24;
      const lower17thIdx = idx - 28;
      const lower31stIdx = idx - 31;
      const lower7thHarmIdx = idx - 34;
      const lowerTripleOctIdx = idx - 36;
      const lowerP5Idx = idx - 7;
      const lowerOctDet = lowerOctIdx >= 0 ? detectedByMidi.get(midi - 12) : undefined;
      const lowerFifthDet = lowerFifthIdx >= 0 ? detectedByMidi.get(midi - 19) : undefined;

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

      const lowerOctFresh =
        lowerOctIdx >= 0 &&
        (this.isHeld[lowerOctIdx] === 0 || nowMs - this.lastTriggerTime[lowerOctIdx] < 165);
      const lowerFifthFresh =
        lowerFifthIdx >= 0 &&
        (this.isHeld[lowerFifthIdx] === 0 || nowMs - this.lastTriggerTime[lowerFifthIdx] < 165);
      const lowerTwoOctFresh =
        lowerTwoOctIdx >= 0 &&
        (this.isHeld[lowerTwoOctIdx] === 0 || nowMs - this.lastTriggerTime[lowerTwoOctIdx] < 165);
      const lower17thFresh =
        lower17thIdx >= 0 &&
        (this.isHeld[lower17thIdx] === 0 || nowMs - this.lastTriggerTime[lower17thIdx] < 165);
      const lower31stFresh =
        lower31stIdx >= 0 &&
        (this.isHeld[lower31stIdx] === 0 || nowMs - this.lastTriggerTime[lower31stIdx] < 165);
      const lowerTripleOctFresh =
        lowerTripleOctIdx >= 0 &&
        (this.isHeld[lowerTripleOctIdx] === 0 || nowMs - this.lastTriggerTime[lowerTripleOctIdx] < 165);

      const lowerParentHeldLong =
        (lowerOctIdx >= 0 && this.isHeld[lowerOctIdx] === 1 && !lowerOctFresh) ||
        (lowerFifthIdx >= 0 && this.isHeld[lowerFifthIdx] === 1 && !lowerFifthFresh) ||
        (lowerTwoOctIdx >= 0 && this.isHeld[lowerTwoOctIdx] === 1 && !lowerTwoOctFresh) ||
        (lower17thIdx >= 0 && this.isHeld[lower17thIdx] === 1 && !lower17thFresh) ||
        (lower31stIdx >= 0 && this.isHeld[lower31stIdx] === 1 && !lower31stFresh) ||
        (lowerTripleOctIdx >= 0 && this.isHeld[lowerTripleOctIdx] === 1 && !lowerTripleOctFresh);

      const anyFreshLowerParent =
        (lowerOctIdx >= 0 && this.isHeld[lowerOctIdx] === 1 && lowerOctFresh) ||
        (lowerFifthIdx >= 0 && this.isHeld[lowerFifthIdx] === 1 && lowerFifthFresh) ||
        (lowerTwoOctIdx >= 0 && this.isHeld[lowerTwoOctIdx] === 1 && lowerTwoOctFresh) ||
        (lower17thIdx >= 0 && this.isHeld[lower17thIdx] === 1 && lower17thFresh) ||
        (lower31stIdx >= 0 && this.isHeld[lower31stIdx] === 1 && lower31stFresh) ||
        (lowerTripleOctIdx >= 0 && this.isHeld[lowerTripleOctIdx] === 1 && lowerTripleOctFresh);

      const parentRecentlyReleased =
        (lowerOctIdx >= 0 &&
          this.isHeld[lowerOctIdx] === 0 &&
          nowMs - this.lastReleaseTime[lowerOctIdx] < 1650) ||
        (lowerFifthIdx >= 0 &&
          this.isHeld[lowerFifthIdx] === 0 &&
          nowMs - this.lastReleaseTime[lowerFifthIdx] < 1650) ||
        (lowerTwoOctIdx >= 0 &&
          this.isHeld[lowerTwoOctIdx] === 0 &&
          nowMs - this.lastReleaseTime[lowerTwoOctIdx] < 1650) ||
        (lower17thIdx >= 0 &&
          this.isHeld[lower17thIdx] === 0 &&
          nowMs - this.lastReleaseTime[lower17thIdx] < 1650) ||
        (lower31stIdx >= 0 &&
          this.isHeld[lower31stIdx] === 0 &&
          nowMs - this.lastReleaseTime[lower31stIdx] < 1650) ||
        (lowerTripleOctIdx >= 0 &&
          this.isHeld[lowerTripleOctIdx] === 0 &&
          nowMs - this.lastReleaseTime[lowerTripleOctIdx] < 1650);

      // Joint-NNLS verified overlapping pair:
      // - If this note is a LOWER bass partner, lower parent triggered <165ms ago, OR this upper note
      //   was ALREADY cleanly seen right before the lower parent arrived (reverse-stagger RH-before-LH!),
      //   unlock immediately without requiring a new rising attack edge.
      // - Once a lower harmonic parent has been held >=165ms OR was recently released (without pre-parent
      //   presence or a fresh parent), require an actual energy/flux rise so late decaying harmonics
      //   (e.g. D2+D4 -> D5@1300ms) NEVER pop mid-sustain or post-release!
      const wasSeenBeforeLowerParent =
        this.isHeld[idx] === 0 && nowMs - this.preParentSeenTime[idx] <= 260;
      const shadowedAfterRelease = parentRecentlyReleased && !anyFreshLowerParent;
      if (
        this.isHeld[idx] === 0 &&
        det?.verifiedPair &&
        this.candidateFrames[idx] >= 2 &&
        !lowerParentHeldLong &&
        !shadowedAfterRelease
      ) {
        this.earlyVerifiedPairTime[idx] = nowMs;
      }
      const hadEarlyVerifiedPair =
        this.isHeld[idx] === 0 &&
        !shadowedAfterRelease &&
        nowMs - this.earlyVerifiedPairTime[idx] <= 280;
      const verifiedAttack = Boolean(
        det?.verifiedPair &&
          ((((!lowerParentHeldLong && !shadowedAfterRelease) ||
            wasSeenBeforeLowerParent ||
            hadEarlyVerifiedPair) &&
            this.isHeld[idx] === 0) ||
            fastRise >= 1.35 ||
            rise100 >= 1.24 ||
            (fluxE > bgRef * 1.5 && (fastRise >= 1.12 || rise100 >= 1.12)))
      );

      const detFundOk = (det?.fundRatio ?? 1) >= 0.26 && (det?.cleanHarmonics ?? 2) >= 2;
      const detMultiHarmOk = (det?.fundRatio ?? 1) >= 0.32 && (det?.cleanHarmonics ?? 2) >= 3;

      const isSimultaneousStrongPartner =
        verifiedAttack ||
        (det !== undefined &&
          !det.verifiedPair &&
          detFundOk &&
          ((lowerOctDet !== undefined &&
            lowerOctFresh &&
            (((lowerOctDet.fundRatio ?? 0) >= 0.38 && det.score >= lowerOctDet.score * 0.34) ||
              (detMultiHarmOk &&
                (lowerOctDet.cleanHarmonics ?? 0) >= 3 &&
                det.score >= lowerOctDet.score * 0.28))) ||
            (lowerFifthDet !== undefined &&
              lowerFifthFresh &&
              (((lowerFifthDet.fundRatio ?? 0) >= 0.38 && det.score >= lowerFifthDet.score * 0.34) ||
                (detMultiHarmOk &&
                  (lowerFifthDet.cleanHarmonics ?? 0) >= 3 &&
                  det.score >= lowerFifthDet.score * 0.28)))));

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
          (this.isHeld[lowerTwoOctIdx] === 1 || nowMs - this.lastActiveTime[lowerTwoOctIdx] < 320)) ||
        (lower17thIdx >= 0 &&
          (this.isHeld[lower17thIdx] === 1 || nowMs - this.lastActiveTime[lower17thIdx] < 320)) ||
        (lower31stIdx >= 0 &&
          (this.isHeld[lower31stIdx] === 1 || nowMs - this.lastActiveTime[lower31stIdx] < 320)) ||
        (lower7thHarmIdx >= 0 &&
          (this.isHeld[lower7thHarmIdx] === 1 || nowMs - this.lastActiveTime[lower7thHarmIdx] < 320)) ||
        (lowerTripleOctIdx >= 0 &&
          (this.isHeld[lowerTripleOctIdx] === 1 || nowMs - this.lastActiveTime[lowerTripleOctIdx] < 320));

      if (this.isHeld[idx] === 0) {
        if (
          isPresent &&
          !anyHarmonicParentHeldOrRecent &&
          this.candidateFrames[idx] >= 2 &&
          (det.peakSnr ?? 0) >= 10
        ) {
          this.preParentSeenTime[idx] = nowMs;
        }
        // If a brief transient attack ghost (held < 95ms, e.g. 1-frame E2 in C#2+E3) vanished and left
        // an overtoneShadow on a strong, clean primary note (E3: snr>=35, fR>=0.72, ch>=7), clear the shadow!
        if (
          isPresent &&
          nowMs <= this.overtoneShadowUntil[idx] &&
          this.candidateFrames[idx] >= 3 &&
          det.score >= primaryScore * 0.85 &&
          (det.fundRatio ?? 0) >= 0.72 &&
          (det.cleanHarmonics ?? 0) >= 7 &&
          (det.peakSnr ?? 0) >= 35
        ) {
          let anyRealParentActiveOrHeldLong = false;
          for (const pIdx of [
            lowerOctIdx,
            lowerFifthIdx,
            lowerTwoOctIdx,
            lower17thIdx,
            lower31stIdx,
            lower7thHarmIdx,
            lowerTripleOctIdx
          ]) {
            if (pIdx < 0) continue;
            if (
              this.isHeld[pIdx] === 1 ||
              this.absentMs[pIdx] < 50 ||
              this.lastHoldDurationMs[pIdx] >= 95
            ) {
              anyRealParentActiveOrHeldLong = true;
              break;
            }
          }
          if (!anyRealParentActiveOrHeldLong) {
            this.overtoneShadowUntil[idx] = -10000;
            this.shadowPeakE[idx] = 0;
          }
        }
        if (anyHarmonicParentHeldOrRecent && smE > smBg * 0.65 && !verifiedAttack) {
          this.overtoneShadowUntil[idx] = Math.max(this.overtoneShadowUntil[idx], nowMs + 1650);
          if (nowMs > this.freshAttackUntil[idx] && smE > this.shadowPeakE[idx]) {
            this.shadowPeakE[idx] = smE;
          }
        } else if (smE <= smBg * 0.35 && this.overtoneShadowUntil[idx] > nowMs + 160) {
          this.overtoneShadowUntil[idx] = nowMs + 160;
          this.shadowPeakE[idx] = 0;
        } else if (nowMs > this.overtoneShadowUntil[idx]) {
          this.shadowPeakE[idx] = 0;
        }
      }

      // Latch genuine independent onset surge (using BOTH smoothE rise AND Fast-Branch onset flux ΔS!)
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

        // Fast-branch onset-delta flux ΔS check: if this upper key surges strongly while lower parent
        // is NOT surging in flux, allow latching even during a 40-100ms staggered two-hand chord!
        const parentFlux = Math.max(
          lowerOctIdx >= 0 && fluxArr ? fluxArr[lowerOctIdx] : 0,
          lowerFifthIdx >= 0 && fluxArr ? fluxArr[lowerFifthIdx] : 0,
          lowerTwoOctIdx >= 0 && fluxArr ? fluxArr[lowerTwoOctIdx] : 0
        );
        const minIndepRise = shadowed ? 2.1 : 1.65;
        const minEnvRatio = shadowed ? 0.84 : 0.65;
        const envRef = shadowed
          ? Math.max(prevRecentPeak, this.shadowPeakE[idx] * 0.9)
          : prevRecentPeak;
        const exceedsDecayEnvelope = envRef <= 0 || smE >= envRef * minEnvRatio;
        const independentFluxBurst =
          exceedsDecayEnvelope &&
          (isPresent || fluxE > bgRef * 4.5) &&
          fluxE > Math.max(bgRef * 2.2, parentFlux * 2.15) &&
          fastRise >= 1.55;
        const surgedIndependently =
          independentFluxBurst ||
          (fastRise >= minIndepRise &&
            smE - locMin55 >= bgRef * (shadowed ? 1.35 : 0.9) &&
            exceedsDecayEnvelope &&
            !lowerParentAttacking);
        if (surgedIndependently) {
          this.freshAttackUntil[idx] = Math.max(this.freshAttackUntil[idx], nowMs + 260);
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
          if (smE < this.minAfterPeak[idx]) {
            this.minAfterPeak[idx] = smE;
          }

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

          const holdElapsed = nowMs - this.lastTriggerTime[idx];
          const deadFundNow =
            this.peakFundSinceTrigger[idx] > bgRef * 1.5 &&
            this.smoothFundE[idx] < this.peakFundSinceTrigger[idx] * 0.65 &&
            fastFund < 1.28;

          const inBgBurstRecovery =
            nowMs <= this.bgBurstUntil[idx] && smE <= this.preDipSustainE[idx] * 1.18;

          const hasAudibleUpper = this.smoothUpperE[idx] > bgRef * 0.45;
          const upperMovesWithStrike = !hasAudibleUpper || fastUpper >= 1.26;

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

          // Close bass intervals (semitones ±1, major-7th/minor-9th ±11/±13 below C4, whole-tones ±2
          // below G#2, +23/+25 below C3 where 4*bass beats against upper h1, and -16 on E3..B3 where
          // 5*bass beats against 2*hi) beat inside the 2048-pt fast branch. Require a real scale-invariant
          // hammer-impact flux burst (fluxE relative to smE and bgRef) so intentional legato & staccato
          // repeats work across Vol-6, Vol-1, and noisy rooms while single-hold beating stays at 0 doubles!
          let hasBeatingBassNeighbor = false;
          if (midi < 60) {
            const beatOffsets =
              midi < 44
                ? [-13, -11, -2, -1, 1, 2, 11, 13, 23, 25]
                : midi < 48
                  ? [-13, -11, -1, 1, 11, 13, 23, 25]
                  : midi < 52
                    ? [-13, -11, -1, 1, 11, 13]
                    : [-16, -13, -11, -1, 1, 11, 13];
            for (const bOff of beatOffsets) {
              const bIdx = idx + bOff;
              if (bIdx >= 0 && bIdx < NUM_NOTES && this.isHeld[bIdx] === 1) {
                hasBeatingBassNeighbor = true;
                break;
              }
            }
          }
          const beatingFluxBurst =
            fluxE > Math.max(bgRef * 4.2, smE * 0.92) ||
            (fluxE > Math.max(bgRef * 4.2, smE * 0.78) && fastFund >= 2.0) ||
            (fluxE > Math.max(bgRef * 4.2, smE * 0.7) && fastFund >= 3.2);
          if (hasBeatingBassNeighbor && beatingFluxBurst) {
            this.recentReattackFluxUntil[idx] = Math.max(
              this.recentReattackFluxUntil[idx],
              nowMs + 200
            );
          }
          const beatingMinARatio = smE >= this.peakSinceTrigger[idx] * 0.92 ? 1.36 : 1.44;
          const beatingFluxHit =
            hasBeatingBassNeighbor &&
            nowMs <= this.recentReattackFluxUntil[idx] &&
            smE >= this.peakSinceTrigger[idx] * 0.62 &&
            (smE + bgRef) / (minA + bgRef) >= beatingMinARatio &&
            (fastRise >= 1.34 ||
              rise100 >= 1.46 ||
              (smE >= this.peakSinceTrigger[idx] * 0.84 && (fastRise >= 1.22 || rise100 >= 1.28)));
          const beatingReattackOk =
            !hasBeatingBassNeighbor ||
            beatingFluxHit ||
            (fastRise >= 1.95 && (smE + bgRef) / (minA + bgRef) >= 1.95);
          const beatingUpperOk =
            !hasAudibleUpper ||
            fastUpper >= (smE >= this.peakSinceTrigger[idx] * 0.84 ? 1.18 : 1.26);
          const beatingFluxLegatoRise =
            beatingFluxHit &&
            (!deadFundNow || midi < 52) &&
            beatingUpperOk &&
            smE - minA >= bgRef * 0.9;

          const surgeActive =
            !lowerOctJustSurged &&
            !inBgBurstRecovery &&
            fundSurgeOk &&
            beatingReattackOk &&
            smE > 0 &&
            (detachedReturn || totalLegatoRise || phaseCompLegatoRise || beatingFluxLegatoRise);

          if (surgeActive) {
            this.reattackConfirmMs[idx] += dtMs;
            if (this.fastRise35[idx] > this.peakFast35InSurge[idx]) {
              this.peakFast35InSurge[idx] = this.fastRise35[idx];
            }
            const sharp35Ok =
              detachedReturn || beatingFluxLegatoRise || this.peakFast35InSurge[idx] >= 1.32;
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

        // 2. Attack-Aware Crystal Pitch-Lock Verification:
        //    Skips glide-penalty arming during the initial rising-energy hammer impact (first 3 frames
        //    or sharply rising energy) so real piano tension drop never triggers a 420ms speech lockout,
        //    while keeping continuous-glide speech rejection 100% airtight!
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

        const subBassSingleHarmBlip =
          midi < 42 &&
          (det.cleanHarmonics ?? 0) <= 1 &&
          peakSnr < 8.5 &&
          frame.rms < minRms * 3.0;
        const maxD1 = subBassSingleHarmBlip
          ? 6.0
          : midi < 42
            ? 13.0
            : midi < 45
              ? 4.5
              : inSpeechBand
                ? 1.55
                : 4.0;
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

          if (d1Now <= 22) {
            this.anchorFrames[idx] = Math.min(255, this.anchorFrames[idx] + 1);
          } else {
            this.anchorFrames[idx] = 1;
          }

          const prevSD1 = this.prevSignedD1[idx];
          const sameDirection = this.candidateFrames[idx] >= 3 && prevSD1 * signedD1 > 0;
          const minStep = midi < 45 ? 3.2 : peakSnr >= 18 ? 1.1 : peakSnr >= 12 ? 1.8 : 2.8;
          const minTwoStepSum = midi < 45 ? 7.5 : peakSnr >= 18 ? 3.2 : peakSnr >= 12 ? 5.2 : 7.0;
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

            // Skip arming speechCooldown ONLY during initial percussive piano hammer-attack transient
            // (on 8192-sample windows the attack ramp spans ~4-5 frames with >1.24x energy rise while
            // pitch settles gently <=4.5c/frame; vocal ramps rise gently or glide wide during steady/decay!)
            const inNoteAttack =
              (this.candidateFrames[idx] <= 3 && prevSmE > 0 && smE > prevSmE * 1.38) ||
              (this.candidateFrames[idx] <= 5 &&
                prevSmE > 0 &&
                smE > prevSmE * 1.24 &&
                d1Now <= 4.5 &&
                Math.abs(det.cents) <= 28);
            const isCleanGlide =
              rejectVoice &&
              !inNoteAttack &&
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
            d1Now <= 1.6 &&
            det.harmonicSpreadCents <= (det.verifiedPair ? 8.5 : 6.5) &&
            (Math.abs(det.cents) <= 28 || (det.fundRatio ?? 0) >= 0.12) &&
            ((det.cleanHarmonics ?? 0) >= 3 || (det.fundRatio ?? 0) >= 0.25) &&
            (!isMonophonicOrOctave || Boolean(det.verifiedPair));
          const isSecondaryHigh = midi >= 80 && primaryScore > 0 && det.score < primaryScore * 0.7;
          const isWeakSubBassTailBlip =
            midi < 42 &&
            frame.rms < minRms * 3.5 &&
            (subBassSingleHarmBlip ||
              (peakSnr < 7.5 && (det.fundRatio ?? 0) < 0.05 && det.harmonicSpreadCents > 8.5));
          const isTransientSubBass =
            midi < 42 &&
            (det.harmonicSpreadCents > 8.5 ||
              (det.cleanHarmonics ?? 0) <= 2 ||
              Math.abs(det.cents) > 15 ||
              (frame.rms < minRms * 3.5 && (det.fundRatio ?? 0) < 0.25));
          const highNoteNoiseGuard = !inSpeechBand
            ? isSecondaryHigh || isWeakSubBassTailBlip
              ? 2
              : isTransientSubBass
                ? 1
                : midi >= 80 && peakSnr < 7.5
                  ? 2
                  : peakSnr < 9.0
                    ? 1
                    : 0
            : 0;

          const razorFast3 =
            this.candidateFrames[idx] === 3 &&
            this.stablePitchFrames[idx] >= Math.max(3, requiredFrames) &&
            peakSnr >= 5.5 &&
            ((det.cleanHarmonics ?? 0) >= 3 || peakSnr >= 7.5) &&
            this.maxRunD1[idx] <= (midi < 45 ? 2.5 : 0.72) &&
            d2Now <= (midi < 45 ? 3.2 : 0.85);
          // Multi-harmonic razor-steady piano attack (<0.72c/frame over 3-4 frames) should never be
          // delayed to 5 frames just because a single room-reflected dominant peak drifted during attack!
          const crystalPianoAttack =
            !noteGlided &&
            (det.cleanHarmonics ?? 0) >= 5 &&
            det.harmonicSpreadCents <= 9.5 &&
            (razorFast3 ||
              (this.stablePitchFrames[idx] >= 4 && this.maxRunD1[idx] <= 0.75 && d2Now <= 0.9));

          let strictLocked = false;
          if (!inSpeechBand || fastChordPartner) {
            strictLocked =
              this.stablePitchFrames[idx] >= Math.max(2, requiredFrames) + highNoteNoiseGuard;
          } else if (
            (voiceActive || noteGlided) &&
            this.isHeld[idx] === 0 &&
            !crystalPianoAttack &&
            (!det.verifiedPair || isMonophonicOrOctave)
          ) {
            strictLocked = this.stablePitchFrames[idx] >= 5;
          } else if (this.isHeld[idx] === 1 && nowMs <= this.pendingReattackUntil[idx]) {
            const heldBeatingBass =
              midi < 60 &&
              this.anchorFrames[idx] >= 2 &&
              det.harmonicSpreadCents <= 11.5 &&
              ((idx - 1 >= 0 && this.isHeld[idx - 1] === 1) ||
                (idx + 1 < NUM_NOTES && this.isHeld[idx + 1] === 1) ||
                (idx - 11 >= 0 && this.isHeld[idx - 11] === 1) ||
                (idx + 11 < NUM_NOTES && this.isHeld[idx + 11] === 1));
            strictLocked = this.stablePitchFrames[idx] >= 2 || heldBeatingBass;
          } else {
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

            if (peakSnr >= 26 && !clearPolyChord) {
              // High-SNR monophonic piano keys already lock in 3-4 frames via strictLocked;
              // only allow zeroMeanLocked after 8 frames (133ms) so 5.5Hz flat-humming vibrato crests cannot spoof!
              if (this.anchorFrames[idx] >= 8 && f7 > 0) {
                const min8 = Math.min(minF, f6, f7);
                const max8 = Math.max(maxF, f6, f7);
                const span8 = 1200 * Math.log2(max8 / Math.max(1, min8));
                const mEnd = med3(fNow, f1, f2);
                const mMid = 0.5 * (f3 + f4);
                const mStart = med3(f5, f6, f7);
                const drift8 = Math.abs(1200 * Math.log2(mEnd / Math.max(1, mStart)));
                const arch8 = Math.abs(1200 * Math.log2(mMid / Math.max(1, 0.5 * (mEnd + mStart))));
                if (span8 <= 4.2 && drift8 <= 1.4 && arch8 <= 1.3) {
                  zeroMeanLocked = true;
                }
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

              if (!zeroMeanLocked && (isLowSnr || clearPolyChord) && this.anchorFrames[idx] >= 8 && f7 > 0) {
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
                const maxDrift8 = peakSnr < 8 ? 3.9 : 3.2;
                if (trimSpan8 <= maxTrimSpan && drift8 <= maxDrift8 && arch8 <= 3.0) {
                  zeroMeanLocked = true;
                }
              }
            }
          }

          const maxSpread = peakSnr < 8 ? 16 : 14;
          const isAcceleratingEntry = prevSmE > 0 && smE > prevSmE * 1.2;
          const verifiedPairBeatingPartner =
            Boolean(det.verifiedPair) &&
            !(idx + 12 < NUM_NOTES && this.isHeld[idx + 12] === 1 && !det.verifiedRealBass) &&
            anyHeldPiano &&
            peakSnr >= 14 &&
            det.harmonicSpreadCents <= 8.5 &&
            (det.cleanHarmonics ?? 0) >= 3;
          const chordLocked =
            (!voiceActive || Boolean(det.verifiedPair)) &&
            (!noteGlided || verifiedPairBeatingPartner) &&
            !isAcceleratingEntry &&
            (clearPolyChord || verifiedPairBeatingPartner) &&
            isCleanChordMember(det) &&
            this.anchorFrames[idx] >= Math.max(3, requiredFrames) &&
            f2 > 0 &&
            d1Now <= (verifiedPairBeatingPartner ? 7.0 : 9.5) &&
            Math.abs(1200 * Math.log2(fNow / f2)) <= 6.5;

          // Defer early attack-ramp overtones (e.g. C3+G3->C4, C2+Eb2->C3, C3+F3->C4, A2+E3->A3)
          // while a true lower bass note is actively rising into the 8192-sample window center
          // (supports BOTH audible fundamentals AND HPF-rolled-off bass via total energy fastRiseE)!
          const risingLowerBass =
            this.isHeld[idx] === 0 &&
            !det.verifiedPair &&
            this.candidateFrames[idx] <= 4 &&
            prevSmE > 0 &&
            smE > prevSmE * 1.15 &&
            ((lowerOctIdx >= 0 &&
              ((this.smoothFundE[lowerOctIdx] > this.bgRefArr[lowerOctIdx] * 1.2 &&
                this.fastRiseFund[lowerOctIdx] >= 1.55) ||
                (anyHeldPiano &&
                  midi <= 64 &&
                  this.isHeld[lowerOctIdx] === 0 &&
                  this.smoothE[lowerOctIdx] > this.bgRefArr[lowerOctIdx] * 1.5 &&
                  this.fastRiseE[lowerOctIdx] >= 1.42))) ||
              (lowerFifthIdx >= 0 &&
                this.smoothFundE[lowerFifthIdx] > this.bgRefArr[lowerFifthIdx] * 1.2 &&
                this.fastRiseFund[lowerFifthIdx] >= 1.55));

          const pitchLocked =
            !risingLowerBass &&
            (strictLocked || zeroMeanLocked || chordLocked) &&
            det.harmonicSpreadCents <= maxSpread;

          isVisuallyReady = this.isHeld[idx] === 1 || pitchLocked;
          isTriggerReady = pitchLocked;
        }

        const lowerOvertoneParentRecent =
          (lowerOctIdx >= 0 && nowMs - this.lastActiveTime[lowerOctIdx] < 320) ||
          (lowerFifthIdx >= 0 && nowMs - this.lastActiveTime[lowerFifthIdx] < 320) ||
          (lowerTwoOctIdx >= 0 && nowMs - this.lastActiveTime[lowerTwoOctIdx] < 320) ||
          (lower17thIdx >= 0 && nowMs - this.lastActiveTime[lower17thIdx] < 320) ||
          (lower31stIdx >= 0 && nowMs - this.lastActiveTime[lower31stIdx] < 320) ||
          (lower7thHarmIdx >= 0 && nowMs - this.lastActiveTime[lower7thHarmIdx] < 320) ||
          (lowerTripleOctIdx >= 0 && nowMs - this.lastActiveTime[lowerTripleOctIdx] < 320);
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
        const upperOctStillRinging =
          upperOctHeld || detectedByMidi.has(midi + 12) || upperTriadHeld;

        // NEVER kill a verified real bass key (verifiedPair or verifiedRealBass) as a sub-octave ghost!
        const isSubOctaveGhost =
          !verifiedAttack &&
          !det.verifiedRealBass &&
          this.isHeld[idx] === 0 &&
          upperOctRecent &&
          (upperOctStillRinging || ((det.cleanHarmonics ?? 0) < 3 && !clearPolyChord)) &&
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
              fastRise < 1.42 &&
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
            const isWeakTailReturn =
              this.isHeld[idx] === 0 &&
              sinceRelease < 1500 &&
              this.lastReleaseEnergy[idx] > 0 &&
              smE <= this.lastReleaseEnergy[idx] * 0.65 &&
              fastRise < 1.65 &&
              rise100 < 1.85;
            const isDyingTailReturn =
              isBurstReturn || isFlatMaskedReturn || isTailSputter || isWeakTailReturn;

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
              this.earlyVerifiedPairTime[idx] = -10000;
              this.recentReattackFluxUntil[idx] = -10000;
              this.shadowPeakE[idx] = 0;
              this.lastReleasePeak[idx] = 0;
              this.lastReleaseEnergy[idx] = 0;
              this.lastReleaseWasBurst[idx] = 0;
              // Clear premature freshAttack on upper overtones EXCEPT already-verified simultaneous partners!
              for (const upOff of [12, 19, 24, 28, 31, 34, 36]) {
                const uIdx = idx + upOff;
                if (uIdx < NUM_NOTES && this.isHeld[uIdx] === 0) {
                  const uDet = detectedByMidi.get(midi + upOff);
                  if (!uDet?.verifiedPair) {
                    this.freshAttackUntil[uIdx] = -10000;
                  }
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
            this.lastHoldDurationMs[idx] = Math.max(
              0,
              nowMs - this.absentMs[idx] - this.lastTriggerTime[idx]
            );
            this.lastReleaseTime[idx] = nowMs;
            this.lastReleasePeak[idx] = this.peakSinceTrigger[idx];
            this.lastReleaseEnergy[idx] = Math.max(this.preDropoutE[idx], smE);
            this.lastReleaseWasBurst[idx] = nowMs <= this.bgBurstUntil[idx] ? 1 : 0;
          }
          this.isHeld[idx] = 0;
          this.recentReattackFluxUntil[idx] = -10000;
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
