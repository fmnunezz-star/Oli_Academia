import React, { useCallback, useEffect, useRef } from 'react';
import {
  ICE_FIRE_INTENSITY_CONFIG,
  ICE_FIRE_PALETTES,
  IceFireSystem,
  type IceFireColorStop,
  type IceFireIntensity,
  type IceFireParticleLayer,
  type KeyContactFlare
} from './iceFirePhysics';

export interface KassiaIceFireCanvasProps {
  minMidi: number;
  maxMidi: number;
  /** Keys currently down or contacting the hit line -> continuous grey-ice fire */
  activeMidis: number[];
  /** Incrementing per-MIDI strike counters for immediate burst flares & embers */
  burstNotes?: Record<number, number>;
  /** Toggle rendering & simulation; returns null when false (default: true) */
  enabled?: boolean;
  /** Positioning classes; defaults to full width with pointer-events-none */
  className?: string;
  /** Horizontal inset to align pixel-for-pixel with PianoKeyboard's p-1.5 keybed (default: 'inset-x-1.5') */
  insetXClass?: string;
  /** Visual intensity preset (default: 'normal') */
  intensity?: IceFireIntensity;
}

const POSITION_CLASS_RE = /\b(?:relative|absolute|fixed|sticky)\b/;
const MAX_DPR = 2;
const MAX_RAF_DT_SECONDS = 0.05;

type SpriteCanvas = HTMLCanvasElement;

interface SpriteBank {
  smoke: Map<string, SpriteCanvas>;
  flame: Map<string, SpriteCanvas>;
  ember: Map<string, SpriteCanvas>;
}

let cachedSpriteBank: SpriteBank | null | undefined;

function createSmokeSprite(stop: IceFireColorStop): SpriteCanvas | null {
  if (typeof document === 'undefined') return null;
  const size = 64;
  const half = size / 2;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;

  const grad = ctx.createRadialGradient(half, half, 0, half, half, half);
  grad.addColorStop(0, `rgba(${stop.r}, ${stop.g}, ${stop.b}, 0.72)`);
  grad.addColorStop(0.36, `rgba(${stop.r}, ${stop.g}, ${stop.b}, 0.46)`);
  grad.addColorStop(0.7, `rgba(${stop.r}, ${stop.g}, ${stop.b}, 0.14)`);
  grad.addColorStop(1, `rgba(${stop.r}, ${stop.g}, ${stop.b}, 0)`);

  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);
  return canvas;
}

function createFlameSprite(stop: IceFireColorStop): SpriteCanvas | null {
  if (typeof document === 'undefined') return null;
  const size = 64;
  const half = size / 2;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;

  // Hot incandescent silver-white core blending outward into glacial ice-blue
  const grad = ctx.createRadialGradient(half, half * 1.12, 1, half, half, half);
  grad.addColorStop(0, 'rgba(255, 255, 255, 0.96)');
  grad.addColorStop(0.24, `rgba(${stop.r}, ${stop.g}, ${stop.b}, 0.8)`);
  grad.addColorStop(0.58, `rgba(${stop.r}, ${stop.g}, ${stop.b}, 0.34)`);
  grad.addColorStop(0.84, `rgba(${stop.r}, ${stop.g}, ${stop.b}, 0.08)`);
  grad.addColorStop(1, `rgba(${stop.r}, ${stop.g}, ${stop.b}, 0)`);

  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);
  return canvas;
}

function createEmberSprite(stop: IceFireColorStop): SpriteCanvas | null {
  if (typeof document === 'undefined') return null;
  const size = 32;
  const half = size / 2;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;

  const grad = ctx.createRadialGradient(half, half, 0, half, half, half);
  grad.addColorStop(0, 'rgba(255, 255, 255, 1)');
  grad.addColorStop(0.22, `rgba(${stop.r}, ${stop.g}, ${stop.b}, 0.85)`);
  grad.addColorStop(0.55, `rgba(${stop.r}, ${stop.g}, ${stop.b}, 0.25)`);
  grad.addColorStop(1, `rgba(${stop.r}, ${stop.g}, ${stop.b}, 0)`);

  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);

  // Subtle crystalline 4-point frost glint
  ctx.fillStyle = 'rgba(255, 255, 255, 0.72)';
  ctx.beginPath();
  ctx.moveTo(half, 3);
  ctx.lineTo(half + 1.4, half - 1.4);
  ctx.lineTo(size - 3, half);
  ctx.lineTo(half + 1.4, half + 1.4);
  ctx.lineTo(half, size - 3);
  ctx.lineTo(half - 1.4, half + 1.4);
  ctx.lineTo(3, half);
  ctx.lineTo(half - 1.4, half - 1.4);
  ctx.closePath();
  ctx.fill();

  return canvas;
}

function getSpriteBank(): SpriteBank | null {
  if (cachedSpriteBank !== undefined) {
    return cachedSpriteBank;
  }
  if (typeof document === 'undefined') {
    cachedSpriteBank = null;
    return null;
  }

  const smoke = new Map<string, SpriteCanvas>();
  const flame = new Map<string, SpriteCanvas>();
  const ember = new Map<string, SpriteCanvas>();

  for (const stop of ICE_FIRE_PALETTES.smoke) {
    const sprite = createSmokeSprite(stop);
    if (!sprite) {
      cachedSpriteBank = null;
      return null;
    }
    smoke.set(stop.hex, sprite);
  }
  for (const stop of ICE_FIRE_PALETTES.flame) {
    const sprite = createFlameSprite(stop);
    if (!sprite) {
      cachedSpriteBank = null;
      return null;
    }
    flame.set(stop.hex, sprite);
  }
  for (const stop of ICE_FIRE_PALETTES.ember) {
    const sprite = createEmberSprite(stop);
    if (!sprite) {
      cachedSpriteBank = null;
      return null;
    }
    ember.set(stop.hex, sprite);
  }

  cachedSpriteBank = { smoke, flame, ember };
  return cachedSpriteBank;
}

function drawKeyContactFlares(
  ctx: CanvasRenderingContext2D,
  flares: readonly KeyContactFlare[],
  width: number,
  height: number,
  intensity: IceFireIntensity,
  reducedMotion: boolean
): void {
  if (flares.length === 0) return;

  const flareScale = ICE_FIRE_INTENSITY_CONFIG[intensity].flareScale;

  // Soft smoky slate-ice base mist under the incandescent core
  ctx.save();
  ctx.globalCompositeOperation = 'source-over';
  for (let i = 0; i < flares.length; i++) {
    const f = flares[i];
    const power = Math.min(1.4, f.energy * 0.85 + f.strikeFlash * 0.7) * flareScale;
    if (power <= 0.01) continue;

    const cx = f.centerNorm * width;
    const kw = Math.max(10, f.widthNorm * width);
    const mistRx = kw * (f.isBlackKey ? 1.12 : 1.25);
    const mistRy = Math.min(height * 0.42, Math.max(22, kw * (reducedMotion ? 0.72 : 1.05)));

    ctx.save();
    ctx.translate(cx, height);
    ctx.scale(1, mistRy / mistRx);
    const grad = ctx.createRadialGradient(0, 0, 0, 0, 0, mistRx);
    grad.addColorStop(0, `rgba(148, 163, 184, ${Math.min(0.42, 0.3 * power)})`);
    grad.addColorStop(0.52, `rgba(100, 116, 139, ${Math.min(0.24, 0.16 * power)})`);
    grad.addColorStop(1, 'rgba(71, 85, 105, 0)');
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(0, 0, mistRx, Math.PI, 0);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }
  ctx.restore();

  // Luminous glacial silver-white & pale ice-blue seam core
  ctx.save();
  ctx.globalCompositeOperation = 'lighter';
  for (let i = 0; i < flares.length; i++) {
    const f = flares[i];
    const breath = reducedMotion ? 1 : 0.92 + 0.08 * Math.sin(f.phase);
    const glowPower = Math.min(1.35, (f.energy * 0.85 + f.strikeFlash * 0.85) * flareScale * breath);
    if (glowPower <= 0.01) continue;

    const cx = f.centerNorm * width;
    const kw = Math.max(10, f.widthNorm * width);

    // Wide glacial ice-blue bloom rising softly above the key
    const outerRx = kw * (f.isBlackKey ? 0.92 : 1.04) * (1 + f.strikeFlash * 0.18);
    const outerRy = Math.min(
      height * 0.34,
      Math.max(14, kw * (reducedMotion ? 0.46 : 0.64) * (1 + f.strikeFlash * 0.25))
    );

    ctx.save();
    ctx.translate(cx, height);
    ctx.scale(1, outerRy / outerRx);
    const iceGrad = ctx.createRadialGradient(0, 0, 0, 0, 0, outerRx);
    iceGrad.addColorStop(0, `rgba(248, 250, 252, ${Math.min(0.95, 0.68 * glowPower)})`);
    iceGrad.addColorStop(0.32, `rgba(224, 242, 254, ${Math.min(0.85, 0.56 * glowPower)})`);
    iceGrad.addColorStop(0.64, `rgba(186, 230, 253, ${Math.min(0.45, 0.28 * glowPower)})`);
    iceGrad.addColorStop(1, 'rgba(147, 197, 253, 0)');
    ctx.fillStyle = iceGrad;
    ctx.beginPath();
    ctx.arc(0, 0, outerRx, Math.PI, 0);
    ctx.closePath();
    ctx.fill();
    ctx.restore();

    // Incandescent silver-white contact filament hugging the exact key edge
    const coreRx = kw * (f.isBlackKey ? 0.54 : 0.58) * (1 + f.strikeFlash * 0.12);
    const coreRy = Math.max(4.5, Math.min(12, kw * 0.22));

    ctx.save();
    ctx.translate(cx, height - 0.5);
    ctx.scale(1, coreRy / coreRx);
    const coreGrad = ctx.createRadialGradient(0, 0, 0, 0, 0, coreRx);
    coreGrad.addColorStop(0, `rgba(255, 255, 255, ${Math.min(1, 0.85 * glowPower)})`);
    coreGrad.addColorStop(0.55, `rgba(224, 242, 254, ${Math.min(0.75, 0.48 * glowPower)})`);
    coreGrad.addColorStop(1, 'rgba(203, 213, 225, 0)');
    ctx.fillStyle = coreGrad;
    ctx.beginPath();
    ctx.arc(0, 0, coreRx, Math.PI, 0);
    ctx.closePath();
    ctx.fill();
    ctx.restore();

    // Crisp glacial seam filament spanning the exact key width right at the bottom edge
    const seamLeft = f.leftNorm * width;
    const seamRight = seamLeft + kw;
    const seamGrad = ctx.createLinearGradient(seamLeft, 0, seamRight, 0);
    seamGrad.addColorStop(0, 'rgba(186, 230, 253, 0)');
    seamGrad.addColorStop(0.25, `rgba(224, 242, 254, ${Math.min(0.85, 0.55 * glowPower)})`);
    seamGrad.addColorStop(0.5, `rgba(255, 255, 255, ${Math.min(1, 0.92 * glowPower)})`);
    seamGrad.addColorStop(0.75, `rgba(224, 242, 254, ${Math.min(0.85, 0.55 * glowPower)})`);
    seamGrad.addColorStop(1, 'rgba(186, 230, 253, 0)');
    ctx.fillStyle = seamGrad;
    ctx.fillRect(seamLeft, height - 2.5, kw, 2.5);
  }
  ctx.restore();
}

function drawParticleLayer(
  ctx: CanvasRenderingContext2D,
  system: IceFireSystem,
  layer: IceFireParticleLayer,
  compositeOp: GlobalCompositeOperation,
  sprites: Map<string, SpriteCanvas> | null,
  width: number,
  height: number
): void {
  const particles = system.particles;
  if (particles.length === 0) return;

  const topFadeBand = Math.max(18, height * 0.22);

  ctx.save();
  ctx.globalCompositeOperation = compositeOp;

  for (let i = 0; i < particles.length; i++) {
    const p = particles[i];
    if (p.layer !== layer || p.alpha <= 0.004 || p.radius <= 0.2) continue;

    const screenY = height - p.yPx;
    if (screenY < -p.radius * p.stretchY * 2 || screenY > height + p.radius * 2) {
      continue;
    }

    // Softly dissolve any particle approaching the top edge of the canvas so nothing clips abruptly
    const topFade = screenY < topFadeBand ? Math.max(0, screenY / topFadeBand) : 1;
    const finalAlpha = p.alpha * topFade;
    if (finalAlpha <= 0.004) continue;

    const screenX = p.xNorm * width + p.xOffsetPx;
    const sprite = sprites?.get(p.color) ?? null;

    ctx.save();
    ctx.globalAlpha = finalAlpha;
    ctx.translate(screenX, screenY);
    if (p.angle !== 0) {
      ctx.rotate(p.angle);
    }

    if (sprite) {
      const drawW = p.radius * 2;
      const drawH = drawW * p.stretchY;
      ctx.drawImage(sprite, -drawW / 2, -drawH / 2, drawW, drawH);
    } else {
      ctx.scale(1, p.stretchY);
      ctx.fillStyle = `rgba(${p.r}, ${p.g}, ${p.b}, 1)`;
      ctx.beginPath();
      ctx.arc(0, 0, p.radius, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.restore();
  }

  ctx.restore();
}

/**
 * Kassia-inspired "Fuego Gris Hielo" (grey-ice fire) HTML5 Canvas 2D overlay.
 *
 * Renders layered smoky slate-grey outer plumes (`source-over`), incandescent silver-white &
 * glacial ice-blue contact flares, dancing inner ice-flame tongues (`lighter`), and delicate
 * rising frost embers aligned 100% pixel-for-pixel with `PianoKeyboard` via `buildKeyboardLayout`.
 */
export const KassiaIceFireCanvas: React.FC<KassiaIceFireCanvasProps> = React.memo(({
  minMidi,
  maxMidi,
  activeMidis,
  burstNotes,
  enabled = true,
  className = 'w-full h-28 sm:h-36',
  insetXClass = 'inset-x-1.5',
  intensity = 'normal'
}) => {
  const stageRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const systemRef = useRef<IceFireSystem | null>(null);
  if (systemRef.current === null) {
    systemRef.current = new IceFireSystem({ minMidi, maxMidi, intensity });
  }

  const sizeRef = useRef<{ width: number; height: number; dpr: number }>({
    width: 0,
    height: 0,
    dpr: 1
  });
  const rafIdRef = useRef<number | null>(null);
  const lastTimeRef = useRef<number | null>(null);
  const enabledRef = useRef(enabled);
  const intensityRef = useRef<IceFireIntensity>(intensity);
  const reducedMotionRef = useRef(false);
  const prevBurstRef = useRef<Record<number, number>>({});

  enabledRef.current = enabled;
  intensityRef.current = intensity;

  const stopLoop = useCallback(() => {
    if (rafIdRef.current !== null && typeof window !== 'undefined') {
      window.cancelAnimationFrame(rafIdRef.current);
    }
    rafIdRef.current = null;
    lastTimeRef.current = null;
  }, []);

  const clearCanvas = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const { width, height } = sizeRef.current;
    if (width > 0 && height > 0) {
      ctx.clearRect(0, 0, width, height);
    } else {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
    }
  }, []);

  const renderFrame = useCallback(() => {
    const canvas = canvasRef.current;
    const system = systemRef.current;
    if (!canvas || !system) return;

    const { width, height } = sizeRef.current;
    if (width <= 0 || height <= 0) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.clearRect(0, 0, width, height);

    const sprites = getSpriteBank();
    const isReduced = reducedMotionRef.current;

    // Pass 1: Smoky slate-grey outer plumes (`source-over` so cool grey reads richly against dark themes)
    if (!isReduced) {
      drawParticleLayer(
        ctx,
        system,
        'smoke',
        'source-over',
        sprites?.smoke ?? null,
        width,
        height
      );
    }

    // Pass 2: Base key-seam incandescent silver-white & glacial ice-blue contact flare
    drawKeyContactFlares(
      ctx,
      system.getFlares(),
      width,
      height,
      intensityRef.current,
      isReduced
    );

    // Pass 3 & 4: Luminous glacial inner flame tongues & delicate frost embers (`lighter` ethereal glow)
    if (!isReduced) {
      drawParticleLayer(
        ctx,
        system,
        'flame',
        'lighter',
        sprites?.flame ?? null,
        width,
        height
      );
      drawParticleLayer(
        ctx,
        system,
        'ember',
        'lighter',
        sprites?.ember ?? null,
        width,
        height
      );
    }
  }, []);

  const tickRef = useRef<(timestamp: number) => void>(() => {});
  tickRef.current = (timestamp: number) => {
    rafIdRef.current = null;
    const system = systemRef.current;
    if (!enabledRef.current || !system) {
      lastTimeRef.current = null;
      return;
    }

    const dt =
      lastTimeRef.current === null
        ? 1 / 60
        : Math.min(MAX_RAF_DT_SECONDS, Math.max(0, (timestamp - lastTimeRef.current) / 1000));
    lastTimeRef.current = timestamp;

    const { width, height } = sizeRef.current;
    system.step(dt, width || 800, height || 140, {
      reducedMotion: reducedMotionRef.current
    });

    if (system.isIdle()) {
      clearCanvas();
      lastTimeRef.current = null;
      return;
    }

    renderFrame();

    if (typeof window !== 'undefined' && typeof window.requestAnimationFrame === 'function') {
      rafIdRef.current = window.requestAnimationFrame((t) => tickRef.current(t));
    }
  };

  const ensureRunning = useCallback(() => {
    if (!enabledRef.current) return;
    const system = systemRef.current;
    if (!system || system.isIdle()) return;
    if (rafIdRef.current !== null) return;
    if (typeof window === 'undefined' || typeof window.requestAnimationFrame !== 'function') return;

    lastTimeRef.current = null;
    rafIdRef.current = window.requestAnimationFrame((t) => tickRef.current(t));
  }, []);

  // Track prefers-reduced-motion smoothly (including older iPad Safari addListener fallback)
  useEffect(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
      return;
    }
    const mql = window.matchMedia('(prefers-reduced-motion: reduce)');
    const updatePreference = () => {
      reducedMotionRef.current = mql.matches;
      if (mql.matches && systemRef.current) {
        systemRef.current.step(0.001, sizeRef.current.width || 800, sizeRef.current.height || 140, {
          reducedMotion: true
        });
        renderFrame();
      }
    };

    updatePreference();

    if (typeof mql.addEventListener === 'function') {
      mql.addEventListener('change', updatePreference);
      return () => mql.removeEventListener('change', updatePreference);
    }
    if (typeof mql.addListener === 'function') {
      mql.addListener(updatePreference);
      return () => mql.removeListener(updatePreference);
    }
    return undefined;
  }, [renderFrame]);

  // Measure canvas stage via ResizeObserver with safe fallback + DPR clamping (<= 2 for iPad 60fps)
  useEffect(() => {
    if (!enabled) {
      stopLoop();
      systemRef.current?.reset();
      sizeRef.current = { width: 0, height: 0, dpr: 1 };
      return;
    }

    const stage = stageRef.current;
    const canvas = canvasRef.current;
    if (!stage || !canvas) return;

    const updateCanvasSize = () => {
      const rect = stage.getBoundingClientRect();
      const width = Math.max(0, Math.round(rect.width));
      const height = Math.max(0, Math.round(rect.height));
      const rawDpr = typeof window !== 'undefined' ? window.devicePixelRatio || 1 : 1;
      const dpr = Math.min(Math.max(rawDpr, 1), MAX_DPR);
      const targetPixelW = Math.max(1, Math.round(width * dpr));
      const targetPixelH = Math.max(1, Math.round(height * dpr));

      if (
        sizeRef.current.width === width &&
        sizeRef.current.height === height &&
        sizeRef.current.dpr === dpr &&
        canvas.width === targetPixelW &&
        canvas.height === targetPixelH
      ) {
        return;
      }

      sizeRef.current = { width, height, dpr };
      canvas.width = targetPixelW;
      canvas.height = targetPixelH;

      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      }

      if (systemRef.current && !systemRef.current.isIdle()) {
        renderFrame();
        ensureRunning();
      }
    };

    updateCanvasSize();

    if (typeof ResizeObserver !== 'undefined') {
      const observer = new ResizeObserver(() => {
        updateCanvasSize();
      });
      observer.observe(stage);
      return () => {
        observer.disconnect();
        stopLoop();
      };
    }

    if (typeof window !== 'undefined') {
      window.addEventListener('resize', updateCanvasSize);
      return () => {
        window.removeEventListener('resize', updateCanvasSize);
        stopLoop();
      };
    }

    return () => {
      stopLoop();
    };
  }, [enabled, ensureRunning, renderFrame, stopLoop]);

  // Sync keyboard range, intensity, strike bursts, and sustained active keys
  useEffect(() => {
    if (!enabled) {
      // Snapshot burst counters while disabled so re-enabling does not replay stale bursts
      prevBurstRef.current = burstNotes ? { ...burstNotes } : {};
      return;
    }
    const system = systemRef.current;
    if (!system) return;

    system.setRange(minMidi, maxMidi);
    system.setIntensity(intensity);

    const width = sizeRef.current.width || 800;
    const height = sizeRef.current.height || 140;
    const reducedMotion = reducedMotionRef.current;

    const burstTriggered = new Set<number>();
    if (burstNotes) {
      const prevBursts = prevBurstRef.current;
      for (const [midiKey, count] of Object.entries(burstNotes)) {
        const midi = Number(midiKey);
        if (!Number.isFinite(midi)) continue;
        const prevCount = prevBursts[midi] ?? 0;
        if (count > 0 && count > prevCount) {
          system.triggerBurst(midi, 1.0, width, height, { reducedMotion });
          burstTriggered.add(midi);
        }
      }
      prevBurstRef.current = { ...burstNotes };
    } else {
      prevBurstRef.current = {};
    }

    system.setActiveMidis(activeMidis, {
      triggerBurstOnNew: true,
      skipBurstMidis: burstTriggered,
      viewportWidth: width,
      viewportHeight: height,
      reducedMotion
    });

    if (!system.isIdle()) {
      ensureRunning();
    }
  }, [enabled, minMidi, maxMidi, intensity, activeMidis, burstNotes, ensureRunning]);

  // Clean up on unmount
  useEffect(() => {
    return () => {
      stopLoop();
    };
  }, [stopLoop]);

  if (!enabled) {
    return null;
  }

  const positionPrefix = POSITION_CLASS_RE.test(className) ? '' : 'relative ';

  return (
    <div
      className={`${positionPrefix}pointer-events-none select-none overflow-visible ${className}`.trim()}
      aria-hidden="true"
    >
      <div
        ref={stageRef}
        className={`absolute inset-y-0 ${insetXClass} overflow-visible`}
      >
        <canvas
          ref={canvasRef}
          className="block w-full h-full pointer-events-none"
        />
      </div>
    </div>
  );
});

KassiaIceFireCanvas.displayName = 'KassiaIceFireCanvas';

export default KassiaIceFireCanvas;
