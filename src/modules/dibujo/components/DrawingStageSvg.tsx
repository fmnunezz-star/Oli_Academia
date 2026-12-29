import { useEffect, useId, useState } from 'react';
import type { DrawingAnnotation, DrawingLesson, DrawingStroke, PencilAction } from '../types';

export interface DrawingStageSvgProps {
  lesson: DrawingLesson;
  /** Current 0-based step index. In preview mode, defaults to final step. */
  currentStep: number;
  showGuides?: boolean;
  peekFinal?: boolean;
  /** Highlight newly added strokes or colored areas vs. step N-1 (default: true) */
  highlightNew?: boolean;
  /** Temporarily show step N-1 so Oli can compare before vs. after */
  comparePrev?: boolean;
  mirror?: boolean;
  /** Incrementing key to replay the active step's stroke draw animation */
  animKey?: number;
  /** Compact static thumbnail mode for lesson cards */
  preview?: boolean;
  className?: string;
}

export type DiffHighlightMode = 'stroke' | 'color' | 'goma';

export interface StepDiffResult {
  pixels: Uint8ClampedArray;
  mode: DiffHighlightMode;
  changedCount: number;
}

interface CachedDiffOverlay {
  dataUrl: string;
  mode: DiffHighlightMode;
}

const MAX_DIFF_CACHE_ENTRIES = 64;
const DIFF_WORK_MAX_WIDTH = 560;
const diffOverlayCache = new Map<string, CachedDiffOverlay | null>();
const inFlightDiffPromises = new Map<string, Promise<CachedDiffOverlay | null>>();
const preloadedImageUrls = new Set<string>();

function preloadStepImage(url?: string): void {
  if (!url || typeof window === 'undefined' || typeof Image === 'undefined') return;
  if (preloadedImageUrls.has(url)) return;
  preloadedImageUrls.add(url);
  try {
    const img = new Image();
    img.decoding = 'async';
    img.src = url;
  } catch {
    // Ignore preload failures in restricted/headless environments
  }
}

function loadImageSafe(src: string): Promise<HTMLImageElement | null> {
  if (typeof window === 'undefined' || typeof Image === 'undefined') {
    return Promise.resolve(null);
  }
  return new Promise((resolve) => {
    let settled = false;
    const finish = (img: HTMLImageElement | null) => {
      if (settled) return;
      settled = true;
      resolve(img);
    };

    try {
      const img = new Image();
      img.decoding = 'async';
      img.onload = () => finish(img.naturalWidth > 0 && img.naturalHeight > 0 ? img : null);
      img.onerror = () => finish(null);
      img.src = src;
      if (img.complete && img.naturalWidth > 0 && img.naturalHeight > 0) {
        finish(img);
      }
    } catch {
      finish(null);
    }
  });
}

/** Fast O(W*H) separable box blur used for silky stroke halos and smooth color contours. */
function boxBlurFloat(
  src: Float32Array,
  w: number,
  h: number,
  radius: number
): Float32Array {
  const tmp = new Float32Array(w * h);
  const dst = new Float32Array(w * h);
  const windowSize = radius * 2 + 1;

  for (let y = 0; y < h; y++) {
    const row = y * w;
    let sum = 0;
    for (let kx = -radius; kx <= radius; kx++) {
      const cx = kx < 0 ? 0 : kx >= w ? w - 1 : kx;
      sum += src[row + cx];
    }
    for (let x = 0; x < w; x++) {
      tmp[row + x] = sum / windowSize;
      const removeX = x - radius;
      const addX = x + radius + 1;
      sum -= src[row + (removeX < 0 ? 0 : removeX)];
      sum += src[row + (addX >= w ? w - 1 : addX)];
    }
  }

  for (let x = 0; x < w; x++) {
    let sum = 0;
    for (let ky = -radius; ky <= radius; ky++) {
      const cy = ky < 0 ? 0 : ky >= h ? h - 1 : ky;
      sum += tmp[cy * w + x];
    }
    for (let y = 0; y < h; y++) {
      dst[y * w + x] = sum / windowSize;
      const removeY = y - radius;
      const addY = y + radius + 1;
      sum -= tmp[(removeY < 0 ? 0 : removeY) * w + x];
      sum += tmp[(addY >= h ? h - 1 : addY) * w + x];
    }
  }

  return dst;
}

/**
 * Computes a pixel-accurate visual highlight overlay comparing step N against step N-1:
 * - Guide / sketch / ink steps: tints newly darkened strokes vibrant magenta-pink with soft halo.
 * - Coloring steps (or large fills): draws a silky magenta-violet glowing contour around newly
 *   colored zones without hiding the real colors inside.
 * - Eraser (`goma`) steps: highlights erased guide traces in gentle mint and any new ink in pink.
 */
export function computeStepDiffPixels(
  prevData: Uint8ClampedArray,
  currData: Uint8ClampedArray,
  width: number,
  height: number,
  action: PencilAction
): StepDiffResult {
  const pixelCount = width * height;
  const out = new Uint8ClampedArray(pixelCount * 4);

  let colorCandidateCount = 0;
  for (let i = 0; i < pixelCount; i++) {
    const p = i * 4;
    const r1 = prevData[p];
    const g1 = prevData[p + 1];
    const b1 = prevData[p + 2];
    const r2 = currData[p];
    const g2 = currData[p + 1];
    const b2 = currData[p + 2];

    const dr = r1 - r2;
    const dg = g1 - g2;
    const db = b1 - b2;
    const maxDiff = Math.max(Math.abs(dr), Math.abs(dg), Math.abs(db));
    if (maxDiff <= 16) continue;

    const dlum = 0.299 * dr + 0.587 * dg + 0.114 * db;
    const maxDrop = Math.max(0, dr, dg, db);
    if (dlum > 6 || maxDrop > 16) {
      colorCandidateCount++;
    }
  }

  const colorRatio = colorCandidateCount / Math.max(1, pixelCount);
  const mode: DiffHighlightMode =
    action === 'color' || (action !== 'goma' && colorRatio > 0.065)
      ? 'color'
      : action === 'goma'
        ? 'goma'
        : 'stroke';

  let changedCount = 0;

  if (mode === 'color') {
    const rawMask = new Float32Array(pixelCount);
    for (let i = 0; i < pixelCount; i++) {
      const p = i * 4;
      const dr = prevData[p] - currData[p];
      const dg = prevData[p + 1] - currData[p + 1];
      const db = prevData[p + 2] - currData[p + 2];
      const maxDiff = Math.max(Math.abs(dr), Math.abs(dg), Math.abs(db));
      if (maxDiff <= 16) continue;
      const dlum = 0.299 * dr + 0.587 * dg + 0.114 * db;
      const maxDrop = Math.max(0, dr, dg, db);
      if (dlum > 6 || maxDrop > 16) {
        rawMask[i] = 1;
      }
    }

    // Remove isolated 1-2px specks while preserving thin gold trims & sparkles
    const closed = boxBlurFloat(rawMask, width, height, 1);
    const clean = new Float32Array(pixelCount);
    for (let i = 0; i < pixelCount; i++) {
      if (closed[i] > 0.28) {
        clean[i] = 1;
        changedCount++;
      }
    }

    if (changedCount < 12) {
      return { pixels: out, mode, changedCount: 0 };
    }

    // Smooth parabolic contour peaking along the perimeter of newly colored zones
    const blurred = boxBlurFloat(clean, width, height, 3);
    for (let i = 0; i < pixelCount; i++) {
      const b = blurred[i];
      const edgeRaw = Math.min(1, Math.max(0, 4 * b * (1 - b)));
      const edge = edgeRaw > 0 ? Math.pow(edgeRaw, 0.85) : 0;
      const alpha = Math.min(1, edge * 0.72 + clean[i] * 0.045);
      if (alpha <= 0.02) continue;

      const p = i * 4;
      out[p] = Math.round(217 + 19 * edge);
      out[p + 1] = Math.round(70 - 10 * edge);
      out[p + 2] = Math.round(239 - 65 * edge);
      out[p + 3] = Math.round(alpha * 255);
    }

    return { pixels: out, mode, changedCount };
  }

  if (mode === 'goma') {
    const erasedStrength = new Float32Array(pixelCount);
    const strokeStrength = new Float32Array(pixelCount);

    for (let i = 0; i < pixelCount; i++) {
      const p = i * 4;
      const dr = prevData[p] - currData[p];
      const dg = prevData[p + 1] - currData[p + 1];
      const db = prevData[p + 2] - currData[p + 2];
      const dlum = 0.299 * dr + 0.587 * dg + 0.114 * db;
      const maxDrop = Math.max(0, dr, dg, db);
      const maxRise = Math.max(0, -dr, -dg, -db);

      if (dlum > 18 || (maxDrop > 28 && dlum > 8)) {
        const score = Math.max(dlum, maxDrop * 0.75);
        const norm = Math.min(1, Math.max(0, (score - 14) / 68));
        strokeStrength[i] = Math.pow(norm, 0.65);
        changedCount++;
      } else if (-dlum > 16 || (maxRise > 24 && -dlum > 6)) {
        const score = Math.max(-dlum, maxRise * 0.75);
        const norm = Math.min(1, Math.max(0, (score - 12) / 60));
        erasedStrength[i] = Math.pow(norm, 0.7);
        changedCount++;
      }
    }

    if (changedCount < 12) {
      return { pixels: out, mode, changedCount: 0 };
    }

    const erasedHalo = boxBlurFloat(erasedStrength, width, height, 2);
    const strokeHalo = boxBlurFloat(strokeStrength, width, height, 2);

    for (let i = 0; i < pixelCount; i++) {
      const sAlpha = Math.min(1, Math.max(strokeStrength[i] * 0.94, strokeHalo[i] * 0.5));
      const eAlpha = Math.min(1, Math.max(erasedStrength[i] * 0.62, erasedHalo[i] * 0.36));

      if (sAlpha <= 0.02 && eAlpha <= 0.02) continue;

      const p = i * 4;
      if (sAlpha >= eAlpha) {
        const core = strokeStrength[i] > 0.25;
        out[p] = core ? 236 : 244;
        out[p + 1] = core ? 58 : 114;
        out[p + 2] = core ? 148 : 182;
        out[p + 3] = Math.round(sAlpha * 255);
      } else {
        out[p] = 16;
        out[p + 1] = 185;
        out[p + 2] = 129;
        out[p + 3] = Math.round(eAlpha * 255);
      }
    }

    return { pixels: out, mode, changedCount };
  }

  // Stroke mode (guide / sketch / ink): highlight newly darkened lines in vibrant magenta-pink
  const strength = new Float32Array(pixelCount);
  for (let i = 0; i < pixelCount; i++) {
    const p = i * 4;
    const dr = prevData[p] - currData[p];
    const dg = prevData[p + 1] - currData[p + 1];
    const db = prevData[p + 2] - currData[p + 2];
    const dlum = 0.299 * dr + 0.587 * dg + 0.114 * db;
    const maxDrop = Math.max(0, dr, dg, db);

    if (dlum > 16 || (maxDrop > 26 && dlum > 7)) {
      const strokeScore = Math.max(dlum, maxDrop * 0.75);
      const norm = Math.min(1, Math.max(0, (strokeScore - 13) / 68));
      strength[i] = Math.pow(norm, 0.65);
      changedCount++;
    }
  }

  if (changedCount < 12) {
    return { pixels: out, mode, changedCount: 0 };
  }

  const halo = boxBlurFloat(strength, width, height, 2);
  for (let i = 0; i < pixelCount; i++) {
    const s = strength[i];
    const alpha = Math.min(1, Math.max(s * 0.94, halo[i] * 0.52));
    if (alpha <= 0.02) continue;

    const p = i * 4;
    const isCore = s > 0.25;
    out[p] = isCore ? 236 : 244;
    out[p + 1] = isCore ? 58 : 114;
    out[p + 2] = isCore ? 148 : 182;
    out[p + 3] = Math.round(alpha * 255);
  }

  return { pixels: out, mode, changedCount };
}

function setCachedDiff(key: string, value: CachedDiffOverlay | null): void {
  if (diffOverlayCache.has(key)) {
    diffOverlayCache.delete(key);
  } else if (diffOverlayCache.size >= MAX_DIFF_CACHE_ENTRIES) {
    const oldestKey = diffOverlayCache.keys().next().value;
    if (oldestKey !== undefined) diffOverlayCache.delete(oldestKey);
  }
  diffOverlayCache.set(key, value);
}

async function computeStepDiffDataUrl(
  prevSrc: string,
  currSrc: string,
  action: PencilAction
): Promise<CachedDiffOverlay | null> {
  if (typeof window === 'undefined' || typeof document === 'undefined') {
    return null;
  }

  const cacheKey = `${prevSrc}|${currSrc}|${action}`;
  if (diffOverlayCache.has(cacheKey)) {
    return diffOverlayCache.get(cacheKey) ?? null;
  }
  const existing = inFlightDiffPromises.get(cacheKey);
  if (existing) {
    return existing;
  }

  const task = (async (): Promise<CachedDiffOverlay | null> => {
    let scratchCanvas: HTMLCanvasElement | null = null;
    try {
      const [prevImg, currImg] = await Promise.all([loadImageSafe(prevSrc), loadImageSafe(currSrc)]);
      if (!prevImg || !currImg) return null;

      const natW = currImg.naturalWidth || 880;
      const natH = currImg.naturalHeight || 660;
      const scale = Math.min(1, DIFF_WORK_MAX_WIDTH / natW);
      const workW = Math.max(1, Math.round(natW * scale));
      const workH = Math.max(1, Math.round(natH * scale));

      // Reuse one offscreen canvas and zero its dimensions in finally so iPad Safari reclaims memory promptly
      scratchCanvas = document.createElement('canvas');
      scratchCanvas.width = workW;
      scratchCanvas.height = workH;
      const ctx = scratchCanvas.getContext('2d', { willReadFrequently: true });
      if (!ctx) return null;

      ctx.drawImage(prevImg, 0, 0, workW, workH);
      const prevData = ctx.getImageData(0, 0, workW, workH).data;

      ctx.clearRect(0, 0, workW, workH);
      ctx.drawImage(currImg, 0, 0, workW, workH);
      const currData = ctx.getImageData(0, 0, workW, workH).data;

      const diff = computeStepDiffPixels(prevData, currData, workW, workH, action);
      if (diff.changedCount < 12) {
        setCachedDiff(cacheKey, null);
        return null;
      }

      const outImgData = ctx.createImageData(workW, workH);
      outImgData.data.set(diff.pixels);
      ctx.putImageData(outImgData, 0, 0);

      const dataUrl = scratchCanvas.toDataURL('image/png');
      const result: CachedDiffOverlay = { dataUrl, mode: diff.mode };
      setCachedDiff(cacheKey, result);
      return result;
    } catch {
      // Gracefully fall back to base image on jsdom / tainted canvas / decode failure
      return null;
    } finally {
      if (scratchCanvas) {
        scratchCanvas.width = 0;
        scratchCanvas.height = 0;
      }
      inFlightDiffPromises.delete(cacheKey);
    }
  })();

  inFlightDiffPromises.set(cacheKey, task);
  return task;
}

export function parseViewBox(viewBox?: string): [number, number, number, number] {
  if (!viewBox) return [0, 0, 400, 300];
  const parts = viewBox
    .trim()
    .split(/[\s,]+/)
    .map(Number);
  if (
    parts.length === 4 &&
    parts.every((n) => Number.isFinite(n)) &&
    parts[2] > 0 &&
    parts[3] > 0
  ) {
    return [parts[0], parts[1], parts[2], parts[3]];
  }
  return [0, 0, 400, 300];
}

function getStrokeWidth(stroke: DrawingStroke): number {
  if (stroke.strokeWidth !== undefined) return stroke.strokeWidth;
  switch (stroke.kind) {
    case 'guide':
      return 1.4;
    case 'detail':
      return 1.3;
    case 'highlight':
      return 2;
    case 'shade':
      return 0;
    default:
      return 2.2;
  }
}

function wrapAnnotationLines(text: string, maxCharsPerLine = 20): string[] {
  const manualLines = text.split('\n').map((line) => line.trim()).filter(Boolean);
  const result: string[] = [];

  for (const line of manualLines) {
    if (line.length <= maxCharsPerLine || !line.includes(' ')) {
      result.push(line);
      continue;
    }

    const words = line.split(/\s+/);
    let current = '';
    for (const word of words) {
      const candidate = current ? `${current} ${word}` : word;
      if (candidate.length <= maxCharsPerLine || !current) {
        current = candidate;
      } else {
        result.push(current);
        current = word;
      }
    }
    if (current) result.push(current);
  }

  return result.length > 0 ? result : [text];
}

function resolveAnnotationAnchor(
  ann: DrawingAnnotation,
  lx: number,
  tx: number,
  mirror: boolean
): 'start' | 'middle' | 'end' {
  if (ann.align) {
    if (!mirror) return ann.align;
    if (ann.align === 'start') return 'end';
    if (ann.align === 'end') return 'start';
    return 'middle';
  }
  if (Math.abs(lx - tx) < 8) return 'middle';
  return lx < tx ? 'end' : 'start';
}

interface IllustratedStepStageProps {
  lesson: DrawingLesson;
  stepImages: string[];
  activeStep: number;
  peekFinal: boolean;
  highlightNew: boolean;
  comparePrev: boolean;
  mirror: boolean;
  preview: boolean;
  className: string;
}

function IllustratedStepStage({
  lesson,
  stepImages,
  activeStep,
  peekFinal,
  highlightNew,
  comparePrev,
  mirror,
  preview,
  className
}: IllustratedStepStageProps) {
  const safeIdx = Math.max(0, Math.min(activeStep, stepImages.length - 1));
  const finalSrc = lesson.coverImage ?? stepImages[stepImages.length - 1];
  const isComparingPrev = !preview && !peekFinal && comparePrev && safeIdx > 0;
  const displayIdx = isComparingPrev ? safeIdx - 1 : safeIdx;
  const currentSrc = preview ? finalSrc : peekFinal ? finalSrc : stepImages[displayIdx];

  const prevSrc = safeIdx > 0 ? stepImages[safeIdx - 1] : null;
  const currStepSrc = stepImages[safeIdx];
  const stepAction: PencilAction = lesson.steps[safeIdx]?.action ?? 'normal';
  const shouldComputeHighlight =
    !preview && !peekFinal && !isComparingPrev && highlightNew && safeIdx > 0 && Boolean(prevSrc);
  const diffKey = shouldComputeHighlight && prevSrc ? `${prevSrc}|${currStepSrc}|${stepAction}` : null;

  const [overlayState, setOverlayState] = useState<{
    key: string;
    dataUrl: string;
    mode: DiffHighlightMode;
  } | null>(() => {
    if (!diffKey) return null;
    const cached = diffOverlayCache.get(diffKey);
    return cached ? { key: diffKey, dataUrl: cached.dataUrl, mode: cached.mode } : null;
  });
  const [settledDiffKey, setSettledDiffKey] = useState<string | null>(() =>
    diffKey && diffOverlayCache.has(diffKey) ? diffKey : null
  );

  // Compute exact pixel diff highlight overlay against step N-1 (reuses any in-flight prewarm promise!)
  useEffect(() => {
    if (!diffKey || !prevSrc) {
      setSettledDiffKey(null);
      return;
    }

    const cached = diffOverlayCache.get(diffKey);
    if (cached !== undefined) {
      setOverlayState(cached ? { key: diffKey, dataUrl: cached.dataUrl, mode: cached.mode } : null);
      setSettledDiffKey(diffKey);
      return;
    }

    let cancelled = false;
    computeStepDiffDataUrl(prevSrc, currStepSrc, stepAction).then((result) => {
      if (cancelled) return;
      if (result) {
        setOverlayState({ key: diffKey, dataUrl: result.dataUrl, mode: result.mode });
      } else {
        setOverlayState(null);
      }
      setSettledDiffKey(diffKey);
    });

    return () => {
      cancelled = true;
    };
  }, [diffKey, prevSrc, currStepSrc, stepAction]);

  const currentDiffReady = !diffKey || settledDiffKey === diffKey || diffOverlayCache.has(diffKey);

  // Preload adjacent steps & final image, and prewarm Step N+1 pixel-diff overlay ONLY after
  // the current step's own diff has settled so rapid tapping never queues competing canvas diffs.
  useEffect(() => {
    if (preview) return;
    const nextSrc = stepImages[safeIdx + 1];
    preloadStepImage(nextSrc);
    preloadStepImage(stepImages[safeIdx + 2]);
    preloadStepImage(stepImages[safeIdx - 1]);
    preloadStepImage(finalSrc);

    if (!currentDiffReady || !highlightNew || !currStepSrc || !nextSrc) return;
    const nextAction: PencilAction = lesson.steps[safeIdx + 1]?.action ?? 'normal';
    const nextDiffKey = `${currStepSrc}|${nextSrc}|${nextAction}`;
    if (diffOverlayCache.has(nextDiffKey) || inFlightDiffPromises.has(nextDiffKey)) return;

    let cancelled = false;
    const win = window as Window & {
      requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
      cancelIdleCallback?: (id: number) => void;
    };

    if (typeof win.requestIdleCallback === 'function') {
      const idleId = win.requestIdleCallback(
        () => {
          if (!cancelled && inFlightDiffPromises.size === 0) {
            void computeStepDiffDataUrl(currStepSrc, nextSrc, nextAction);
          }
        },
        { timeout: 600 }
      );
      return () => {
        cancelled = true;
        win.cancelIdleCallback?.(idleId);
      };
    }

    const timerId = window.setTimeout(() => {
      if (!cancelled && inFlightDiffPromises.size === 0) {
        void computeStepDiffDataUrl(currStepSrc, nextSrc, nextAction);
      }
    }, 180);
    return () => {
      cancelled = true;
      window.clearTimeout(timerId);
    };
  }, [
    preview,
    stepImages,
    safeIdx,
    finalSrc,
    currentDiffReady,
    highlightNew,
    currStepSrc,
    lesson.steps
  ]);

  const activeOverlay = diffKey && overlayState?.key === diffKey ? overlayState : null;

  return (
    <div
      className={`relative w-full h-full overflow-hidden bg-[#fffaf2] select-none ${className}`}
      role="img"
      aria-label={`Guía de dibujo: ${lesson.title}`}
    >
      <div
        className="relative w-full h-full"
        style={{
          transform: mirror && !preview ? 'scaleX(-1)' : undefined
        }}
      >
        <img
          key={lesson.id}
          src={currentSrc}
          alt={
            preview
              ? lesson.title
              : isComparingPrev
                ? `${lesson.title} — Comparando Paso ${safeIdx}: ${lesson.steps[safeIdx - 1]?.title ?? ''}`
                : `${lesson.title} — Paso ${safeIdx + 1}: ${lesson.steps[safeIdx]?.title ?? ''}`
          }
          draggable={false}
          className="w-full h-full object-cover"
        />

        {activeOverlay && (
          <img
            key={activeOverlay.key}
            src={activeOverlay.dataUrl}
            alt=""
            aria-hidden="true"
            draggable={false}
            className={`pointer-events-none absolute inset-0 w-full h-full object-cover ${
              activeOverlay.mode === 'color'
                ? 'animate-pulse motion-reduce:animate-none'
                : 'animate-fade-soft'
            }`}
          />
        )}
      </div>

      {!preview && peekFinal && safeIdx < stepImages.length - 1 && (
        <div className="pointer-events-none absolute top-3 left-3 px-3 py-1 rounded-full bg-[#2a174a]/85 backdrop-blur-md border border-amber-300/45 text-amber-200 font-display font-bold text-xs shadow-md">
          ✨ Resultado final
        </div>
      )}

      {isComparingPrev && (
        <div className="pointer-events-none absolute top-3 left-3 px-3 py-1 rounded-full bg-[#152544]/88 backdrop-blur-md border border-sky-300/50 text-sky-100 font-display font-bold text-xs shadow-md">
          ⏪ Viendo paso {safeIdx} (anterior)
        </div>
      )}
    </div>
  );
}

export function DrawingStageSvg({
  lesson,
  currentStep,
  showGuides = true,
  peekFinal = false,
  highlightNew = true,
  comparePrev = false,
  mirror = false,
  animKey = 0,
  preview = false,
  className = ''
}: DrawingStageSvgProps) {
  const uid = useId().replace(/:/g, '');
  const viewBox = lesson.viewBox ?? '0 0 400 300';
  const [vx, vy, vw, vh] = parseViewBox(viewBox);
  const lastStepIndex = Math.max(0, lesson.steps.length - 1);
  const activeStep = preview ? lastStepIndex : currentStep;

  // Progressive illustrated sketchbook mode (Anime & Princess lessons)
  if (lesson.stepImages && lesson.stepImages.length > 0) {
    return (
      <IllustratedStepStage
        lesson={lesson}
        stepImages={lesson.stepImages}
        activeStep={activeStep}
        peekFinal={peekFinal}
        highlightNew={highlightNew}
        comparePrev={comparePrev}
        mirror={mirror}
        preview={preview}
        className={className}
      />
    );
  }

  const effectiveSvgStep =
    !preview && !peekFinal && comparePrev && activeStep > 0 ? activeStep - 1 : activeStep;

  const visibleStrokes = lesson.strokes.filter((s) => {
    if (s.step > effectiveSvgStep) return false;
    if (s.kind === 'guide') {
      if (preview) return false;
      if (!showGuides) return false;
      if (s.hideFromStep !== undefined && effectiveSvgStep >= s.hideFromStep) return false;
    }
    return true;
  });

  const upcomingStrokes =
    !preview && peekFinal
      ? lesson.strokes.filter((s) => s.step > activeStep && s.kind !== 'guide')
      : [];

  const visibleAnnotations =
    !preview && showGuides && lesson.annotations
      ? lesson.annotations.filter((ann) => {
          if (ann.step > effectiveSvgStep) return false;
          if (ann.hideFromStep !== undefined && effectiveSvgStep >= ann.hideFromStep) return false;
          return true;
        })
      : [];

  const filterId = `soft-graphite-${lesson.id}-${uid}`;
  const dotsPatternId = `paper-dots-${lesson.id}-${uid}`;
  const mirrorTransform = mirror
    ? `translate(${vx === 0 ? vw : vx * 2 + vw}, 0) scale(-1, 1)`
    : undefined;

  return (
    <svg
      viewBox={viewBox}
      preserveAspectRatio="xMidYMid meet"
      className={`w-full h-full select-none ${className}`}
      role="img"
      aria-label={`Guía de dibujo anime: ${lesson.title}`}
    >
      <defs>
        {/* Subtle fine-grain sketchbook paper lavender dot grid */}
        {!preview && (
          <pattern
            id={dotsPatternId}
            width="20"
            height="20"
            patternUnits="userSpaceOnUse"
          >
            <circle cx="10" cy="10" r="0.65" fill="#d8b4fe" opacity="0.32" />
          </pattern>
        )}

        {/* Soft blur filter for realistic blended graphite planes */}
        <filter id={filterId} x="-15%" y="-15%" width="130%" height="130%">
          <feGaussianBlur stdDeviation="2.6" />
        </filter>

        {/* Reusable graphite tonal gradients (keep global IDs intact for lesson fills) */}
        <linearGradient id="g-lr-soft" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#e2e8f0" stopOpacity="0.15" />
          <stop offset="55%" stopColor="#64748b" stopOpacity="0.55" />
          <stop offset="100%" stopColor="#1e293b" stopOpacity="0.82" />
        </linearGradient>
        <linearGradient id="g-tb-soft" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#1e293b" stopOpacity="0.72" />
          <stop offset="65%" stopColor="#64748b" stopOpacity="0.35" />
          <stop offset="100%" stopColor="#f8fafc" stopOpacity="0.05" />
        </linearGradient>
        <linearGradient id="g-hair-sheen" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#0f172a" stopOpacity="0.85" />
          <stop offset="32%" stopColor="#475569" stopOpacity="0.55" />
          <stop offset="48%" stopColor="#ffffff" stopOpacity="0.92" />
          <stop offset="64%" stopColor="#334155" stopOpacity="0.65" />
          <stop offset="100%" stopColor="#0f172a" stopOpacity="0.88" />
        </linearGradient>
        <radialGradient id="g-sphere" cx="35%" cy="32%" r="68%">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.95" />
          <stop offset="38%" stopColor="#cbd5e1" stopOpacity="0.45" />
          <stop offset="76%" stopColor="#475569" stopOpacity="0.75" />
          <stop offset="92%" stopColor="#1e293b" stopOpacity="0.85" />
          <stop offset="100%" stopColor="#94a3b8" stopOpacity="0.55" />
        </radialGradient>
        <radialGradient id="g-iris" cx="48%" cy="46%" r="54%">
          <stop offset="0%" stopColor="#0f172a" stopOpacity="0.95" />
          <stop offset="38%" stopColor="#64748b" stopOpacity="0.6" />
          <stop offset="78%" stopColor="#334155" stopOpacity="0.8" />
          <stop offset="100%" stopColor="#0f172a" stopOpacity="0.92" />
        </radialGradient>

        {/* Anime catalog & sketchbook mannequin gradients */}
        <linearGradient id="g-anime-hair" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#e0f2fe" stopOpacity="1" />
          <stop offset="55%" stopColor="#bae6fd" stopOpacity="1" />
          <stop offset="100%" stopColor="#93c5fd" stopOpacity="1" />
        </linearGradient>
        <linearGradient id="g-anime-hair-shadow" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#93c5fd" stopOpacity="0.92" />
          <stop offset="100%" stopColor="#64748b" stopOpacity="0.88" />
        </linearGradient>
        <linearGradient id="g-skin-soft" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#fff7ed" stopOpacity="1" />
          <stop offset="60%" stopColor="#ffedd5" stopOpacity="1" />
          <stop offset="100%" stopColor="#fed7aa" stopOpacity="1" />
        </linearGradient>
        <linearGradient id="g-mannequin-tone" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#f1f5f9" stopOpacity="0.9" />
          <stop offset="55%" stopColor="#cbd5e1" stopOpacity="0.82" />
          <stop offset="100%" stopColor="#94a3b8" stopOpacity="0.85" />
        </linearGradient>
      </defs>

      {/* Warm cream sketchbook paper surface */}
      <rect x={vx} y={vy} width={vw} height={vh} fill="#fffdf8" rx={preview ? 12 : 16} />
      {!preview && (
        <rect x={vx} y={vy} width={vw} height={vh} fill={`url(#${dotsPatternId})`} rx={16} />
      )}

      {/* Mirror wrapper for left-handed / mirror practice */}
      <g transform={mirrorTransform}>
        {/* Ghost preview of upcoming strokes */}
        {upcomingStrokes.map((stroke, idx) => (
          <path
            key={`peek-${idx}`}
            d={stroke.d}
            fill={stroke.kind === 'shade' ? stroke.fill ?? '#94a3b8' : stroke.fill ?? 'none'}
            stroke={stroke.kind === 'shade' || stroke.kind === 'highlight' ? 'none' : '#cbd5e1'}
            strokeWidth={getStrokeWidth(stroke)}
            strokeLinecap="round"
            strokeLinejoin="round"
            opacity={stroke.kind === 'shade' ? 0.12 : 0.3}
          />
        ))}

        {/* Progressive visible strokes */}
        {visibleStrokes.map((stroke, idx) => {
          const isCurrent =
            !preview && highlightNew && !comparePrev && stroke.step === effectiveSvgStep;
          const sw = getStrokeWidth(stroke);

          if (stroke.kind === 'shade') {
            return (
              <path
                key={`s-${activeStep}-${animKey}-${idx}`}
                d={stroke.d}
                fill={stroke.fill ?? '#64748b'}
                stroke={isCurrent ? '#db2777' : 'none'}
                strokeWidth={isCurrent ? 0.95 : 0}
                strokeDasharray={isCurrent ? '4 3' : undefined}
                opacity={stroke.opacity ?? 0.55}
                filter={stroke.soft ? `url(#${filterId})` : undefined}
                className={isCurrent ? 'animate-fade-soft' : undefined}
              />
            );
          }

          if (stroke.kind === 'highlight') {
            const hasStroke = !stroke.fill || stroke.fill === 'none';
            return (
              <path
                key={`h-${activeStep}-${animKey}-${idx}`}
                d={stroke.d}
                fill={stroke.fill ?? 'none'}
                stroke={hasStroke ? '#ffffff' : isCurrent ? '#c026d3' : 'none'}
                strokeWidth={hasStroke ? sw : isCurrent ? 0.95 : 0}
                strokeLinecap="round"
                strokeLinejoin="round"
                opacity={stroke.opacity ?? 0.96}
                filter={stroke.soft ? `url(#${filterId})` : undefined}
                className={isCurrent ? 'animate-fade-soft' : undefined}
              />
            );
          }

          if (stroke.kind === 'guide') {
            return (
              <path
                key={`g-${activeStep}-${animKey}-${idx}`}
                d={stroke.d}
                fill={stroke.fill ?? 'none'}
                stroke={isCurrent ? '#0284c7' : '#38bdf8'}
                strokeWidth={isCurrent ? sw + 0.45 : sw}
                strokeDasharray={stroke.fill ? undefined : '5 4'}
                strokeLinecap="round"
                strokeLinejoin="round"
                opacity={isCurrent ? 0.92 : 0.48}
                className={isCurrent ? 'animate-fade-soft' : undefined}
              />
            );
          }

          // Ink or Detail graphite strokes (vivid magenta-violet for active "Dibujá AHORA")
          const activeColor = stroke.kind === 'detail' ? '#db2777' : '#c026d3';
          const strokeColor = stroke.stroke ?? (isCurrent ? activeColor : '#1e293b');
          const fillColor = stroke.fill ?? 'none';
          const hasOnlyFill = fillColor !== 'none' && sw <= 0.8;

          return (
            <path
              key={`i-${activeStep}-${animKey}-${idx}`}
              d={stroke.d}
              pathLength={isCurrent && !hasOnlyFill ? 100 : undefined}
              fill={fillColor}
              stroke={hasOnlyFill ? 'none' : strokeColor}
              strokeWidth={isCurrent ? sw + 0.5 : sw}
              strokeLinecap="round"
              strokeLinejoin="round"
              opacity={stroke.opacity ?? 1}
              className={
                isCurrent ? (hasOnlyFill ? 'animate-fade-soft' : 'animate-stroke-draw') : undefined
              }
              style={
                isCurrent && !hasOnlyFill
                  ? { animationDelay: `${Math.min(idx * 75, 420)}ms` }
                  : undefined
              }
            />
          );
        })}
      </g>

      {/* Sketchbook proportion callout annotations (kept un-mirrored so text stays readable) */}
      {visibleAnnotations.length > 0 && (
        <g aria-hidden="true">
          {visibleAnnotations.map((ann, idx) => {
            const isCurrent = ann.step === activeStep;
            const mirrorX = (x: number) => (mirror ? vx * 2 + vw - x : x);
            const tx = mirrorX(ann.targetX);
            const ty = ann.targetY;
            const lx = mirrorX(ann.labelX);
            const ly = ann.labelY;
            const anchor = resolveAnnotationAnchor(ann, lx, tx, mirror);
            const lines = wrapAnnotationLines(ann.text);
            const lineStartX =
              anchor === 'start' ? lx - 3 : anchor === 'end' ? lx + 3 : lx;
            const lineStartY =
              anchor === 'middle' ? (ly < ty ? ly + 4 : ly - 8) : ly - 2;
            const lineColor = isCurrent ? '#0284c7' : '#64748b';
            const textColor = isCurrent ? '#0369a1' : '#475569';

            return (
              <g
                key={`ann-${activeStep}-${idx}`}
                opacity={isCurrent ? 0.96 : 0.78}
                className={isCurrent ? 'animate-fade-soft' : undefined}
              >
                <line
                  x1={lineStartX}
                  y1={lineStartY}
                  x2={tx}
                  y2={ty}
                  stroke={lineColor}
                  strokeWidth={isCurrent ? 1.15 : 0.9}
                  strokeDasharray="2.5 2.5"
                  strokeLinecap="round"
                />
                <circle
                  cx={tx}
                  cy={ty}
                  r={isCurrent ? 2.5 : 2}
                  fill={lineColor}
                  stroke="#fffdf8"
                  strokeWidth={0.9}
                />
                <text
                  x={lx}
                  y={ly}
                  textAnchor={anchor}
                  fill={textColor}
                  stroke="#fffdf8"
                  strokeWidth={3}
                  strokeLinejoin="round"
                  style={{
                    paintOrder: 'stroke',
                    fontSize: '9.5px',
                    fontWeight: 700,
                    fontFamily: "ui-rounded, 'Nunito', 'Quicksand', system-ui, sans-serif"
                  }}
                >
                  {lines.map((line, lineIdx) => (
                    <tspan
                      key={`${idx}-${lineIdx}`}
                      x={lx}
                      dy={lineIdx === 0 ? 0 : 11.5}
                    >
                      {line}
                    </tspan>
                  ))}
                </text>
              </g>
            );
          })}
        </g>
      )}

      {/* Ultra-subtle kitten paw sketchbook artist watermark in bottom-right corner */}
      {!preview && (
        <g
          transform={`translate(${vx + vw - 34}, ${vy + vh - 32}) scale(0.82)`}
          fill="#7e22ce"
          opacity="0.09"
          aria-hidden="true"
        >
          <ellipse cx="14" cy="18" rx="6.2" ry="5" />
          <circle cx="7.4" cy="11.2" r="2.5" />
          <circle cx="11.8" cy="8.4" r="2.5" />
          <circle cx="16.4" cy="8.4" r="2.5" />
          <circle cx="20.6" cy="11.4" r="2.4" />
        </g>
      )}
    </svg>
  );
}
