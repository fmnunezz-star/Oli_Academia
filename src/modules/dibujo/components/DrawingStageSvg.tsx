import React, { useId } from 'react';
import type { DrawingAnnotation, DrawingLesson, DrawingStroke } from '../types';

export interface DrawingStageSvgProps {
  lesson: DrawingLesson;
  /** Current 0-based step index. In preview mode, defaults to final step. */
  currentStep: number;
  showGuides?: boolean;
  peekFinal?: boolean;
  mirror?: boolean;
  /** Incrementing key to replay the active step's stroke draw animation */
  animKey?: number;
  /** Compact static thumbnail mode for lesson cards */
  preview?: boolean;
  className?: string;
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

export function DrawingStageSvg({
  lesson,
  currentStep,
  showGuides = true,
  peekFinal = false,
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

  // Progressive illustrated sketchbook mode (Princess Storybook lessons)
  if (lesson.stepImages && lesson.stepImages.length > 0) {
    const safeIdx = Math.max(0, Math.min(activeStep, lesson.stepImages.length - 1));
    const finalSrc = lesson.coverImage ?? lesson.stepImages[lesson.stepImages.length - 1];
    const currentSrc = preview ? finalSrc : peekFinal ? finalSrc : lesson.stepImages[safeIdx];

    return (
      <div
        className={`relative w-full h-full overflow-hidden bg-[#fffaf2] select-none ${className}`}
        role="img"
        aria-label={`Guía de dibujo de cuento: ${lesson.title}`}
      >
        <img
          key={`${lesson.id}-${preview ? 'preview' : peekFinal ? 'final' : safeIdx}-${animKey}`}
          src={currentSrc}
          alt={
            preview
              ? lesson.title
              : `${lesson.title} — Paso ${safeIdx + 1}: ${lesson.steps[safeIdx]?.title ?? ''}`
          }
          draggable={false}
          className={`w-full h-full object-cover ${preview ? '' : 'animate-fade-soft'}`}
          style={{
            transform: mirror && !preview ? 'scaleX(-1)' : undefined
          }}
        />

        {!preview && peekFinal && safeIdx < lesson.stepImages.length - 1 && (
          <div className="pointer-events-none absolute top-3 left-3 px-3 py-1 rounded-full bg-[#2a174a]/80 backdrop-blur-md border border-amber-300/45 text-amber-200 font-display font-bold text-xs shadow-md">
            ✨ Resultado final
          </div>
        )}
      </div>
    );
  }

  const visibleStrokes = lesson.strokes.filter((s) => {
    if (s.step > activeStep) return false;
    if (s.kind === 'guide') {
      if (preview) return false;
      if (!showGuides) return false;
      if (s.hideFromStep !== undefined && activeStep >= s.hideFromStep) return false;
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
          if (ann.step > activeStep) return false;
          if (ann.hideFromStep !== undefined && activeStep >= ann.hideFromStep) return false;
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
          const isCurrent = !preview && stroke.step === activeStep;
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
