import React, { useId } from 'react';
import type { DrawingLesson, DrawingStroke } from '../types';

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
  const lastStepIndex = Math.max(0, lesson.steps.length - 1);
  const activeStep = preview ? lastStepIndex : currentStep;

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

  const filterId = `soft-graphite-${lesson.id}-${uid}`;
  const dotsPatternId = `paper-dots-${lesson.id}-${uid}`;

  return (
    <svg
      viewBox={viewBox}
      className={`w-full h-full select-none ${className}`}
      role="img"
      aria-label={`Guía de dibujo realista: ${lesson.title}`}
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
      </defs>

      {/* Warm cream sketchbook paper surface */}
      <rect width="400" height="300" fill="#fffdf8" rx={preview ? 12 : 16} />
      {!preview && (
        <rect width="400" height="300" fill={`url(#${dotsPatternId})`} rx={16} />
      )}

      {/* Mirror wrapper for left-handed / mirror practice */}
      <g transform={mirror ? 'translate(400, 0) scale(-1, 1)' : undefined}>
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

      {/* Ultra-subtle kitten paw sketchbook artist watermark in bottom-right corner */}
      {!preview && (
        <g
          transform="translate(366, 268) scale(0.82)"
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
