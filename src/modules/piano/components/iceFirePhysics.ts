import { buildKeyboardLayout, type KeyRect } from '../music/keyboardLayout';
import type { SongStep } from '../types/music';

export type IceFireIntensity = 'subtle' | 'normal' | 'dramatic';
export type IceFireParticleLayer = 'smoke' | 'flame' | 'ember';

export interface IceFireColorStop {
  readonly hex: string;
  readonly r: number;
  readonly g: number;
  readonly b: number;
}

export interface IceFireIntensityConfig {
  readonly emissionScale: number;
  readonly burstScale: number;
  readonly alphaScale: number;
  readonly sizeScale: number;
  readonly speedScale: number;
  readonly flareScale: number;
}

export interface IceFireKeyProfile {
  readonly widthScale: number;
  readonly radiusScale: number;
  readonly emissionScale: number;
  readonly riseScale: number;
  readonly burstScale: number;
}

export interface IceFireParticle {
  id: number;
  midi: number;
  layer: IceFireParticleLayer;
  isBlackKey: boolean;
  /** Normalized horizontal origin across keyboard width (0..1) */
  xNorm: number;
  /** Horizontal drift/curl offset in CSS pixels from xNorm */
  xOffsetPx: number;
  /** Elevation above the top seam of the piano keys in CSS pixels (>= 0) */
  yPx: number;
  /** Base lateral drift velocity in px/s */
  vxPx: number;
  /** Upward buoyancy velocity in px/s */
  vyPx: number;
  /** Current radius in CSS pixels */
  radius: number;
  startRadius: number;
  endRadius: number;
  /** Vertical stretch factor (>1 creates tall flame licks / rising smoke plumes) */
  stretchY: number;
  /** Rotation in radians aligned with turbulent flow */
  angle: number;
  /** Elapsed age in seconds */
  age: number;
  /** Total lifetime in seconds */
  maxLife: number;
  /** Peak alpha (0..1) */
  baseAlpha: number;
  /** Current computed alpha (0..1) */
  alpha: number;
  /** Organic curl wave parameters */
  curlPhase: number;
  curlFreq: number;
  curlAmp: number;
  /** Flame flicker / ember twinkle parameters */
  flickerPhase: number;
  flickerFreq: number;
  /** Palette hex and pre-parsed RGB for allocation-free Canvas rendering */
  color: string;
  r: number;
  g: number;
  b: number;
}

export interface KeyContactFlare {
  midi: number;
  isBlackKey: boolean;
  leftNorm: number;
  widthNorm: number;
  centerNorm: number;
  /** Smoothly ramped continuous contact energy (0..1) */
  energy: number;
  /** Crisp transient impact flash on note strike (0..1.25) */
  strikeFlash: number;
  /** Organic subtle breathing phase */
  phase: number;
}

export interface IceFireSystemOptions {
  minMidi: number;
  maxMidi: number;
  maxParticles?: number;
  intensity?: IceFireIntensity;
  rng?: () => number;
}

export interface IceFireStepOptions {
  reducedMotion?: boolean;
}

export const DEFAULT_CONTACT_LEAD_BEATS = 0.08;
export const DEFAULT_CONTACT_TRAIL_BEATS = 0.06;
export const DEFAULT_MAX_PARTICLES = 380;

const MAX_SUBSTEP_SECONDS = 0.05;
const MAX_TOTAL_STEP_SECONDS = 10;
const FLARE_IDLE_EPSILON = 0.005;

/**
 * Authentic Kassia "fuego gris hielo" (grey-ice fire) palettes:
 * - smoke: cool slate/ash greys that read clearly against dark violet/navy/cherry/aurora themes
 * - flame: glacial ice-blue & silver-white inner flame tongues near the key seam
 * - ember: crisp white/frost silver sparks drifting upward
 */
export const ICE_FIRE_PALETTES: Record<IceFireParticleLayer, readonly IceFireColorStop[]> = {
  smoke: [
    { hex: '#64748b', r: 100, g: 116, b: 139 },
    { hex: '#94a3b8', r: 148, g: 163, b: 184 },
    { hex: '#cbd5e1', r: 203, g: 213, b: 225 },
    { hex: '#475569', r: 71, g: 85, b: 105 }
  ],
  flame: [
    { hex: '#e0f2fe', r: 224, g: 242, b: 254 },
    { hex: '#bae6fd', r: 186, g: 230, b: 253 },
    { hex: '#93c5fd', r: 147, g: 197, b: 253 },
    { hex: '#f8fafc', r: 248, g: 250, b: 252 },
    { hex: '#e2e8f0', r: 226, g: 232, b: 240 }
  ],
  ember: [
    { hex: '#ffffff', r: 255, g: 255, b: 255 },
    { hex: '#e0f2fe', r: 224, g: 242, b: 254 },
    { hex: '#cbd5e1', r: 203, g: 213, b: 225 }
  ]
} as const;

export const ICE_FIRE_INTENSITY_CONFIG: Record<IceFireIntensity, IceFireIntensityConfig> = {
  subtle: {
    emissionScale: 0.62,
    burstScale: 0.68,
    alphaScale: 0.74,
    sizeScale: 0.86,
    speedScale: 0.9,
    flareScale: 0.76
  },
  normal: {
    emissionScale: 1.0,
    burstScale: 1.0,
    alphaScale: 1.0,
    sizeScale: 1.0,
    speedScale: 1.0,
    flareScale: 1.0
  },
  dramatic: {
    emissionScale: 1.38,
    burstScale: 1.42,
    alphaScale: 1.16,
    sizeScale: 1.15,
    speedScale: 1.14,
    flareScale: 1.24
  }
} as const;

const WHITE_KEY_PROFILE: IceFireKeyProfile = {
  widthScale: 1.0,
  radiusScale: 1.0,
  emissionScale: 1.0,
  riseScale: 1.0,
  burstScale: 1.0
};

const BLACK_KEY_PROFILE: IceFireKeyProfile = {
  widthScale: 0.72,
  radiusScale: 0.78,
  emissionScale: 0.82,
  riseScale: 0.9,
  burstScale: 0.82
};

/**
 * Continuous per-key base emission rates (particles/sec at 'normal' intensity on a white key).
 */
const BASE_EMISSION_RATES: Record<IceFireParticleLayer, number> = {
  smoke: 16,
  flame: 27,
  ember: 11
};

function clamp(value: number, min: number, max: number): number {
  if (value < min) return min;
  if (value > max) return max;
  return value;
}

export function getKeyProfile(isBlack: boolean): IceFireKeyProfile {
  return isBlack ? BLACK_KEY_PROFILE : WHITE_KEY_PROFILE;
}

interface FallingStepsMeta {
  readonly length: number;
  readonly isSorted: boolean;
  readonly maxDuration: number;
}

const fallingStepsMetaCache = new WeakMap<readonly SongStep[], FallingStepsMeta>();

function getFallingStepsMeta(steps: readonly SongStep[]): FallingStepsMeta {
  const cached = fallingStepsMetaCache.get(steps);
  if (cached && cached.length === steps.length) {
    return cached;
  }
  let isSorted = true;
  let maxDuration = 0;
  for (let i = 0; i < steps.length; i++) {
    const dur = Math.max(0, steps[i].duration);
    if (dur > maxDuration) maxDuration = dur;
    if (i > 0 && steps[i].beat < steps[i - 1].beat) {
      isSorted = false;
    }
  }
  const meta: FallingStepsMeta = { length: steps.length, isSorted, maxDuration };
  fallingStepsMetaCache.set(steps, meta);
  return meta;
}

function findFirstContactStepIndex(steps: readonly SongStep[], minBeat: number): number {
  let lo = 0;
  let hi = steps.length;
  while (lo < hi) {
    const mid = (lo + hi) >>> 1;
    if (steps[mid].beat < minBeat) lo = mid + 1;
    else hi = mid;
  }
  return lo;
}

/**
 * Returns unique MIDI numbers of falling notes currently touching or crossing the hit line.
 *
 * Uses cached O(log N + K) binary search on sorted step arrays while remaining safe on unsorted arrays.
 * A note is contacting the seam when:
 *   `step.beat - currentBeat <= leadBeats` AND `step.beat + step.duration - currentBeat >= -trailBeats`
 */
export function getFallingContactMidis(
  steps: readonly SongStep[],
  currentBeat: number,
  leadBeats: number = DEFAULT_CONTACT_LEAD_BEATS,
  trailBeats: number = DEFAULT_CONTACT_TRAIL_BEATS
): number[] {
  if (!steps.length || !Number.isFinite(currentBeat)) {
    return [];
  }

  const meta = getFallingStepsMeta(steps);
  const startIdx = meta.isSorted
    ? findFirstContactStepIndex(steps, currentBeat - trailBeats - meta.maxDuration)
    : 0;
  const maxBeat = currentBeat + leadBeats;

  const seen = new Set<number>();
  for (let i = startIdx; i < steps.length; i++) {
    const step = steps[i];
    if (meta.isSorted && step.beat > maxBeat) break;
    const beatsUntil = step.beat - currentBeat;
    const duration = Math.max(0, step.duration);
    const endBeatsUntil = beatsUntil + duration;

    if (beatsUntil <= leadBeats && endBeatsUntil >= -trailBeats) {
      for (let j = 0; j < step.notes.length; j++) {
        seen.add(step.notes[j].midi);
      }
    }
  }

  return Array.from(seen);
}

interface LayerAccumulators {
  smoke: number;
  flame: number;
  ember: number;
}

/**
 * Pure TypeScript Kassia grey-ice fire particle & contact-flare simulation engine.
 * Zero DOM dependencies: safe in Node/Vitest, SSR, and 60fps iPad Canvas renderers.
 */
export class IceFireSystem {
  private minMidi: number;
  private maxMidi: number;
  private maxParticles: number;
  private intensity: IceFireIntensity;
  private rng: () => number;

  private keyMap = new Map<number, KeyRect>();
  private activeSet = new Set<number>();
  private flares = new Map<number, KeyContactFlare>();
  private accumulators = new Map<number, LayerAccumulators>();
  private _particles: IceFireParticle[] = [];
  private nextId = 1;

  constructor(options: IceFireSystemOptions) {
    this.minMidi = options.minMidi;
    this.maxMidi = options.maxMidi;
    this.maxParticles = Math.max(12, Math.floor(options.maxParticles ?? DEFAULT_MAX_PARTICLES));
    this.intensity = options.intensity ?? 'normal';
    this.rng = options.rng ?? Math.random;
    this.rebuildKeyMap();
  }

  get particles(): readonly IceFireParticle[] {
    return this._particles;
  }

  getMaxParticles(): number {
    return this.maxParticles;
  }

  getIntensity(): IceFireIntensity {
    return this.intensity;
  }

  getKeyRect(midi: number): KeyRect | undefined {
    return this.keyMap.get(midi);
  }

  getActiveMidis(): number[] {
    return Array.from(this.activeSet);
  }

  getFlares(): KeyContactFlare[] {
    const list: KeyContactFlare[] = [];
    for (const flare of this.flares.values()) {
      if (flare.energy > FLARE_IDLE_EPSILON || flare.strikeFlash > FLARE_IDLE_EPSILON) {
        list.push(flare);
      }
    }
    return list;
  }

  /**
   * True when no keys are active, all rising particles have faded out, and all contact flares have decayed.
   * Allows the canvas component to pause requestAnimationFrame cleanly for zero idle CPU/battery usage.
   */
  isIdle(): boolean {
    return this.activeSet.size === 0 && this._particles.length === 0 && this.flares.size === 0;
  }

  setIntensity(intensity: IceFireIntensity): void {
    this.intensity = intensity;
  }

  setRange(minMidi: number, maxMidi: number): void {
    if (minMidi === this.minMidi && maxMidi === this.maxMidi) return;
    this.minMidi = minMidi;
    this.maxMidi = maxMidi;
    this.rebuildKeyMap();

    // Prune active keys, flares, and accumulators that fell outside the new keyboard range
    for (const midi of Array.from(this.activeSet)) {
      if (!this.keyMap.has(midi)) {
        this.activeSet.delete(midi);
        this.accumulators.delete(midi);
      }
    }
    for (const [midi, flare] of Array.from(this.flares.entries())) {
      const rect = this.keyMap.get(midi);
      if (!rect) {
        this.flares.delete(midi);
      } else {
        flare.isBlackKey = rect.isBlack;
        flare.leftNorm = rect.leftPct / 100;
        flare.widthNorm = rect.widthPct / 100;
        flare.centerNorm = rect.centerPct / 100;
      }
    }
  }

  /**
   * Sync the set of currently active (held or hit-line contacting) MIDI keys.
   * Returns any newly activated MIDI keys within the visible keyboard range.
   */
  setActiveMidis(
    midis: readonly number[],
    options: {
      triggerBurstOnNew?: boolean;
      skipBurstMidis?: ReadonlySet<number>;
      viewportWidth?: number;
      viewportHeight?: number;
      reducedMotion?: boolean;
    } = {}
  ): number[] {
    const {
      triggerBurstOnNew = true,
      skipBurstMidis,
      viewportWidth = 800,
      viewportHeight = 140,
      reducedMotion = false
    } = options;

    const nextActive = new Set<number>();
    const newlyAdded: number[] = [];

    for (let i = 0; i < midis.length; i++) {
      const midi = midis[i];
      if (!this.keyMap.has(midi)) continue;
      nextActive.add(midi);
      if (!this.activeSet.has(midi)) {
        newlyAdded.push(midi);
      }
    }

    // Remove accumulators for keys that are no longer held
    for (const prevMidi of this.activeSet) {
      if (!nextActive.has(prevMidi)) {
        this.accumulators.delete(prevMidi);
      }
    }

    this.activeSet = nextActive;

    for (let i = 0; i < newlyAdded.length; i++) {
      const midi = newlyAdded[i];
      this.ensureFlare(midi);
      if (triggerBurstOnNew && !skipBurstMidis?.has(midi)) {
        this.triggerBurst(midi, 0.88, viewportWidth, viewportHeight, { reducedMotion });
      }
    }

    return newlyAdded;
  }

  /**
   * Immediately emit a crisp Kassia strike flare + smoky wisps, inner ice flames, and rising embers.
   * Returns the number of particles spawned.
   */
  triggerBurst(
    midi: number,
    strength = 1.0,
    viewportWidth = 800,
    viewportHeight = 140,
    options: IceFireStepOptions = {}
  ): number {
    const rect = this.keyMap.get(midi);
    if (!rect || strength <= 0) return 0;

    const intensityCfg = ICE_FIRE_INTENSITY_CONFIG[this.intensity];
    const profile = getKeyProfile(rect.isBlack);
    const flare = this.ensureFlare(midi);

    const clampedStrength = clamp(strength, 0.15, 1.8);
    flare.strikeFlash = Math.min(
      1.25,
      flare.strikeFlash + 0.92 * clampedStrength * intensityCfg.flareScale
    );
    flare.energy = Math.max(flare.energy, Math.min(0.92, 0.58 * clampedStrength));

    if (options.reducedMotion) {
      return 0;
    }

    const scale = clampedStrength * profile.burstScale * intensityCfg.burstScale;
    const smokeCount = Math.max(1, Math.round(3.0 * scale));
    const flameCount = Math.max(1, Math.round(4.4 * scale));
    const emberCount = Math.max(1, Math.round(3.2 * scale));

    let spawned = 0;
    for (let i = 0; i < smokeCount; i++) {
      if (this.spawnParticle(rect, 'smoke', viewportWidth, viewportHeight, true)) {
        spawned++;
      }
    }
    for (let i = 0; i < flameCount; i++) {
      if (this.spawnParticle(rect, 'flame', viewportWidth, viewportHeight, true)) {
        spawned++;
      }
    }
    for (let i = 0; i < emberCount; i++) {
      if (this.spawnParticle(rect, 'ember', viewportWidth, viewportHeight, true)) {
        spawned++;
      }
    }

    return spawned;
  }

  /**
   * Advance the simulation by `dtSeconds`. Large intervals are cleanly subdivided so
   * physics remain smooth and numerically stable in both real-time RAF loops and unit tests.
   */
  step(
    dtSeconds: number,
    viewportWidth = 800,
    viewportHeight = 140,
    options: IceFireStepOptions = {}
  ): void {
    if (!Number.isFinite(dtSeconds) || dtSeconds <= 0) return;

    const clampedTotal = Math.min(dtSeconds, MAX_TOTAL_STEP_SECONDS);
    let remaining = clampedTotal;

    while (remaining > 0) {
      const dt = Math.min(remaining, MAX_SUBSTEP_SECONDS);
      this.stepSubframe(dt, viewportWidth, viewportHeight, options.reducedMotion === true);
      remaining -= dt;
      if (remaining < 1e-6) break;
    }
  }

  reset(): void {
    this.activeSet.clear();
    this.flares.clear();
    this.accumulators.clear();
    this._particles = [];
  }

  private rebuildKeyMap(): void {
    const layout = buildKeyboardLayout(this.minMidi, this.maxMidi);
    this.keyMap.clear();
    for (let i = 0; i < layout.length; i++) {
      this.keyMap.set(layout[i].midi, layout[i]);
    }
  }

  private ensureFlare(midi: number): KeyContactFlare {
    const existing = this.flares.get(midi);
    if (existing) return existing;

    const rect = this.keyMap.get(midi)!;
    const flare: KeyContactFlare = {
      midi,
      isBlackKey: rect.isBlack,
      leftNorm: rect.leftPct / 100,
      widthNorm: rect.widthPct / 100,
      centerNorm: rect.centerPct / 100,
      energy: 0,
      strikeFlash: 0,
      phase: this.rng() * Math.PI * 2
    };
    this.flares.set(midi, flare);
    return flare;
  }

  private stepSubframe(
    dt: number,
    viewportWidth: number,
    viewportHeight: number,
    reducedMotion: boolean
  ): void {
    // 1. Update key contact flares (attack when active, silky afterglow decay when released)
    for (const midi of this.activeSet) {
      const flare = this.ensureFlare(midi);
      flare.energy += (1 - flare.energy) * (1 - Math.exp(-24 * dt));
      flare.phase += reducedMotion ? 0 : dt * 4.2;
    }

    for (const [midi, flare] of Array.from(this.flares.entries())) {
      const isActive = this.activeSet.has(midi);
      if (!isActive) {
        flare.energy *= Math.exp(-7.5 * dt);
        flare.phase += reducedMotion ? 0 : dt * 2.4;
      }
      flare.strikeFlash *= Math.exp(-10.5 * dt);

      if (
        !isActive &&
        flare.energy < FLARE_IDLE_EPSILON &&
        flare.strikeFlash < FLARE_IDLE_EPSILON
      ) {
        this.flares.delete(midi);
      }
    }

    // 2. In reduced-motion mode, clear active hectic particles and skip emission
    if (reducedMotion) {
      if (this._particles.length > 0) {
        this._particles.length = 0;
      }
      return;
    }

    // 3. Continuous emission for held / contacting keys
    const activeCount = this.activeSet.size;
    if (activeCount > 0) {
      const intensityCfg = ICE_FIRE_INTENSITY_CONFIG[this.intensity];
      // Gracefully taper per-key emission on big chords so all keys stay vibrant within the cap
      const chordFactor =
        activeCount <= 2 ? 1 : Math.max(0.42, Math.pow(2 / activeCount, 0.44));

      for (const midi of this.activeSet) {
        const rect = this.keyMap.get(midi);
        if (!rect) continue;

        const profile = getKeyProfile(rect.isBlack);
        let acc = this.accumulators.get(midi);
        if (!acc) {
          acc = { smoke: 0, flame: 0, ember: 0 };
          this.accumulators.set(midi, acc);
        }

        const rateMul = profile.emissionScale * intensityCfg.emissionScale * chordFactor * dt;
        acc.smoke += BASE_EMISSION_RATES.smoke * rateMul;
        acc.flame += BASE_EMISSION_RATES.flame * rateMul;
        acc.ember += BASE_EMISSION_RATES.ember * rateMul;

        while (acc.smoke >= 1) {
          acc.smoke -= 1;
          this.spawnParticle(rect, 'smoke', viewportWidth, viewportHeight, false);
        }
        while (acc.flame >= 1) {
          acc.flame -= 1;
          this.spawnParticle(rect, 'flame', viewportWidth, viewportHeight, false);
        }
        while (acc.ember >= 1) {
          acc.ember -= 1;
          this.spawnParticle(rect, 'ember', viewportWidth, viewportHeight, false);
        }
      }
    }

    // 4. Advance particle physics & compact live particles in-place
    const particles = this._particles;
    let writeIdx = 0;

    for (let i = 0; i < particles.length; i++) {
      const p = particles[i];
      p.age += dt;
      if (p.age >= p.maxLife) {
        continue;
      }

      const t = p.age / p.maxLife;
      const curlVx = Math.sin(p.age * p.curlFreq + p.curlPhase) * p.curlAmp;
      const totalVx = p.vxPx + curlVx;

      if (p.layer === 'smoke') {
        p.vyPx *= Math.exp(-0.55 * dt);
        p.vxPx *= Math.exp(-0.85 * dt);
        p.xOffsetPx += totalVx * dt;
        p.yPx += p.vyPx * dt;

        const easeExpand = 1 - Math.pow(1 - t, 1.45);
        p.radius = p.startRadius + (p.endRadius - p.startRadius) * easeExpand;
        p.angle = Math.atan2(totalVx, Math.max(24, p.vyPx)) * 0.42;

        const fadeIn = Math.min(1, t / 0.14);
        const fadeOut = Math.pow(1 - t, 1.55);
        p.alpha = clamp(p.baseAlpha * fadeIn * fadeOut, 0, 1);
      } else if (p.layer === 'flame') {
        p.vyPx += (1 - t) * 28 * dt;
        p.vyPx *= Math.exp(-0.35 * dt);
        // Gentle inward convergence keeps flame tongues sculpted above the key seam
        p.xOffsetPx = p.xOffsetPx * Math.exp(-1.15 * dt) + totalVx * dt;
        p.yPx += p.vyPx * dt;

        p.radius = p.startRadius + (p.endRadius - p.startRadius) * t;
        p.angle = Math.atan2(totalVx, Math.max(30, p.vyPx)) * 0.3;

        const fadeIn = Math.min(1, t / 0.08);
        const fadeOut = Math.pow(1 - t, 1.3);
        const flicker = 0.82 + 0.18 * Math.sin(p.age * p.flickerFreq + p.flickerPhase);
        p.alpha = clamp(p.baseAlpha * fadeIn * fadeOut * flicker, 0, 1);
      } else {
        // Rising frost sparks / silver embers
        p.vyPx *= Math.exp(-0.42 * dt);
        p.vxPx *= Math.exp(-0.5 * dt);
        p.xOffsetPx += totalVx * dt;
        p.yPx += p.vyPx * dt;

        p.radius = p.startRadius + (p.endRadius - p.startRadius) * t;
        p.angle = Math.atan2(totalVx, Math.max(24, p.vyPx)) * 0.25;

        const fadeIn = Math.min(1, t / 0.1);
        const fadeOut = Math.pow(1 - t, 1.15);
        const twinkle = 0.52 + 0.48 * Math.sin(p.age * p.flickerFreq + p.flickerPhase);
        p.alpha = clamp(p.baseAlpha * fadeIn * fadeOut * twinkle, 0, 1);
      }

      particles[writeIdx++] = p;
    }

    particles.length = writeIdx;
  }

  private rand(min: number, max: number): number {
    return min + this.rng() * (max - min);
  }

  private pickColor(layer: IceFireParticleLayer): IceFireColorStop {
    const palette = ICE_FIRE_PALETTES[layer];
    const index = Math.min(palette.length - 1, Math.floor(this.rng() * palette.length));
    return palette[index];
  }

  private ensureCapacityForSpawn(isBurst: boolean): boolean {
    if (this._particles.length < this.maxParticles) {
      return true;
    }

    // Locate the most-aged particle (preferring fading smoke) so strike bursts always stay responsive
    let evictIdx = -1;
    let bestScore = -1;

    for (let i = 0; i < this._particles.length; i++) {
      const p = this._particles[i];
      const lifeRatio = p.age / p.maxLife;
      const layerBias = p.layer === 'smoke' ? 0.25 : p.layer === 'ember' ? 0.1 : 0;
      const score = lifeRatio + layerBias;
      if (score > bestScore) {
        bestScore = score;
        evictIdx = i;
      }
    }

    if (evictIdx === -1) return false;
    // For continuous emission at cap, only recycle particles past 65% of their lifetime
    if (!isBurst && this._particles[evictIdx].age / this._particles[evictIdx].maxLife < 0.65) {
      return false;
    }

    this._particles.splice(evictIdx, 1);
    return true;
  }

  private spawnParticle(
    rect: KeyRect,
    layer: IceFireParticleLayer,
    viewportWidth: number,
    viewportHeight: number,
    isBurst: boolean
  ): boolean {
    if (!this.ensureCapacityForSpawn(isBurst)) {
      return false;
    }

    const intensityCfg = ICE_FIRE_INTENSITY_CONFIG[this.intensity];
    const profile = getKeyProfile(rect.isBlack);
    const safeWidth = Math.max(240, viewportWidth);
    const safeHeight = Math.max(72, viewportHeight);

    const keyWidthPx = clamp((rect.widthPct / 100) * safeWidth, 10, 72);
    const baseScale = clamp(keyWidthPx / 30, 0.72, 1.45) * profile.radiusScale * intensityCfg.sizeScale;
    const heightFactor = clamp(safeHeight / 140, 0.72, 1.35);
    const burstSpeedMul = isBurst ? 1.18 : 1.0;
    const burstSpreadMul = isBurst ? 1.24 : 1.0;

    const colorStop = this.pickColor(layer);
    let spreadFrac: number;
    let yPx: number;
    let startRadius: number;
    let endRadius: number;
    let stretchY: number;
    let vxPx: number;
    let vyPx: number;
    let curlFreq: number;
    let curlAmp: number;
    let flickerFreq: number;
    let maxLife: number;
    let baseAlpha: number;

    if (layer === 'smoke') {
      spreadFrac = 0.38;
      yPx = this.rand(0, 7);
      startRadius = this.rand(9, 15.5) * baseScale * (isBurst ? 1.08 : 1.0);
      endRadius = startRadius * this.rand(1.95, 2.65);
      stretchY = this.rand(1.22, 1.62);
      vxPx = this.rand(-15, 15) * profile.widthScale * burstSpreadMul;
      vyPx = this.rand(44, 88) * heightFactor * profile.riseScale * intensityCfg.speedScale * burstSpeedMul;
      curlFreq = this.rand(3.0, 5.8);
      curlAmp = this.rand(16, 36) * profile.widthScale;
      flickerFreq = 0;
      maxLife = this.rand(0.74, 1.26);
      baseAlpha = clamp(this.rand(0.28, 0.44) * intensityCfg.alphaScale * (isBurst ? 1.12 : 1.0), 0.08, 0.65);
    } else if (layer === 'flame') {
      spreadFrac = 0.3;
      yPx = this.rand(0, 4.5);
      startRadius = this.rand(6.5, 11.5) * baseScale * (isBurst ? 1.12 : 1.0);
      endRadius = startRadius * this.rand(0.2, 0.38);
      stretchY = this.rand(1.75, 2.55);
      vxPx = this.rand(-11, 11) * profile.widthScale * burstSpreadMul;
      vyPx = this.rand(82, 148) * heightFactor * profile.riseScale * intensityCfg.speedScale * burstSpeedMul;
      curlFreq = this.rand(6.5, 11.5);
      curlAmp = this.rand(12, 26) * profile.widthScale;
      flickerFreq = this.rand(16, 28);
      maxLife = this.rand(0.26, 0.52);
      baseAlpha = clamp(this.rand(0.56, 0.86) * intensityCfg.alphaScale * (isBurst ? 1.12 : 1.0), 0.15, 1);
    } else {
      spreadFrac = 0.44;
      yPx = this.rand(2, 11);
      startRadius = this.rand(1.4, 2.9) * clamp(baseScale, 0.8, 1.25);
      endRadius = startRadius * this.rand(0.25, 0.5);
      stretchY = this.rand(1.0, 1.24);
      vxPx = this.rand(-18, 18) * profile.widthScale * burstSpreadMul;
      vyPx = this.rand(72, 140) * heightFactor * profile.riseScale * intensityCfg.speedScale * burstSpeedMul;
      curlFreq = this.rand(3.8, 7.2);
      curlAmp = this.rand(18, 42);
      flickerFreq = this.rand(10, 22);
      maxLife = this.rand(0.58, 1.16);
      baseAlpha = clamp(this.rand(0.72, 1.0) * intensityCfg.alphaScale, 0.25, 1);
    }

    const jitterPct = this.rand(-spreadFrac, spreadFrac) * rect.widthPct * profile.widthScale;
    const xNorm = clamp((rect.centerPct + jitterPct) / 100, 0, 1);

    const particle: IceFireParticle = {
      id: this.nextId++,
      midi: rect.midi,
      layer,
      isBlackKey: rect.isBlack,
      xNorm,
      xOffsetPx: 0,
      yPx,
      vxPx,
      vyPx,
      radius: startRadius,
      startRadius,
      endRadius,
      stretchY,
      angle: 0,
      age: 0,
      maxLife,
      baseAlpha,
      alpha: layer === 'smoke' ? baseAlpha * 0.25 : baseAlpha * 0.65,
      curlPhase: this.rng() * Math.PI * 2,
      curlFreq,
      curlAmp,
      flickerPhase: this.rng() * Math.PI * 2,
      flickerFreq,
      color: colorStop.hex,
      r: colorStop.r,
      g: colorStop.g,
      b: colorStop.b
    };

    this._particles.push(particle);
    return true;
  }
}
