import React, { useEffect, useRef, useState } from 'react';
import { KeyEffectId } from '../types/music';

export interface KeySparklesProps {
  effectId: KeyEffectId;
  triggerKey: number | string;
  className?: string;
}

interface ParticleSpec {
  id: number;
  tx: string;
  ty: string;
  rot: string;
  delayMs: number;
  color: string;
  scale: number;
}

const PARTICLE_VECTORS = [
  { tx: '-26px', ty: '-44px', rot: '-28deg', delayMs: 0, scale: 1.0 },
  { tx: '-10px', ty: '-54px', rot: '16deg', delayMs: 35, scale: 0.92 },
  { tx: '4px', ty: '-58px', rot: '-12deg', delayMs: 20, scale: 1.1 },
  { tx: '18px', ty: '-48px', rot: '30deg', delayMs: 50, scale: 0.88 },
  { tx: '28px', ty: '-36px', rot: '42deg', delayMs: 70, scale: 0.85 }
] as const;

const EFFECT_COLORS: Record<KeyEffectId, string[]> = {
  sparkles: ['#fbbf24', '#c084fc', '#f472b6', '#fde047', '#a855f7'],
  paws: ['#f472b6', '#c084fc', '#fb7185', '#a855f7', '#f9a8d4'],
  hearts: ['#ec4899', '#f472b6', '#a855f7', '#fb7185', '#e879f9'],
  bubbles: ['#7dd3fc', '#c4b5fd', '#f9a8d4', '#6ee7b7', '#bae6fd'],
  notes: ['#a855f7', '#ec4899', '#f59e0b', '#10b981', '#38bdf8'],
  rainbow: ['#f43f5e', '#fb923c', '#facc15', '#34d399', '#a855f7']
};

function renderParticleShape(effectId: KeyEffectId, index: number, color: string) {
  const mode: KeyEffectId =
    effectId === 'rainbow'
      ? (['sparkles', 'hearts', 'notes', 'paws', 'sparkles'][index % 5] as KeyEffectId)
      : effectId;

  switch (mode) {
    case 'paws':
      return (
        <svg viewBox="0 0 24 24" className="w-4 h-4" fill={color}>
          <ellipse cx="12" cy="15" rx="5.2" ry="4.2" />
          <circle cx="6.8" cy="10" r="2.2" />
          <circle cx="10.2" cy="7.8" r="2.2" />
          <circle cx="13.8" cy="7.8" r="2.2" />
          <circle cx="17.2" cy="10" r="2.2" />
        </svg>
      );
    case 'hearts':
      return (
        <svg viewBox="0 0 24 24" className="w-4 h-4" fill={color}>
          <path d="M12 20.5C12 20.5 3.5 15 3.5 9.2C3.5 6.3 5.7 4 8.5 4C10.2 4 11.4 4.9 12 6.1C12.6 4.9 13.8 4 15.5 4C18.3 4 20.5 6.3 20.5 9.2C20.5 15 12 20.5 12 20.5Z" />
        </svg>
      );
    case 'bubbles':
      return (
        <svg viewBox="0 0 24 24" className="w-4 h-4">
          <circle cx="12" cy="12" r="8.5" fill={color} fillOpacity="0.32" stroke={color} strokeWidth="2.2" />
          <circle cx="9.2" cy="9.2" r="2.1" fill="#ffffff" fillOpacity="0.9" />
        </svg>
      );
    case 'notes':
      return (
        <svg viewBox="0 0 24 24" className="w-4 h-4" fill={color}>
          <path d="M11 4v11.2a3.5 3.5 0 1 1-2-3.16V6.2l9-2.2v9.2a3.5 3.5 0 1 1-2-3.16V6.4L11 7.6z" />
        </svg>
      );
    case 'sparkles':
    default:
      return (
        <svg viewBox="0 0 24 24" className="w-4 h-4" fill={color}>
          <path d="M12 2l2.6 7.4L22 12l-7.4 2.6L12 22l-2.6-7.4L2 12l7.4-2.6z" />
        </svg>
      );
  }
}

export const KeySparkles: React.FC<KeySparklesProps> = ({
  effectId,
  triggerKey,
  className = ''
}) => {
  const [activeBurst, setActiveBurst] = useState<string | null>(null);
  const prevTriggerRef = useRef<number | string>(triggerKey);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    const isEmptyTrigger = triggerKey === '' || triggerKey === 0;
    if (isEmptyTrigger) {
      prevTriggerRef.current = triggerKey;
      return;
    }

    if (prevTriggerRef.current !== triggerKey || activeBurst === null) {
      prevTriggerRef.current = triggerKey;
      setActiveBurst(`${triggerKey}-${Date.now()}`);
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
      timerRef.current = window.setTimeout(() => {
        setActiveBurst(null);
        timerRef.current = null;
      }, 520);
    }

    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
        timerRef.current = null;
      }
    };
  }, [triggerKey]);

  if (!activeBurst) return null;

  const palette = EFFECT_COLORS[effectId] ?? EFFECT_COLORS.sparkles;
  const particles: ParticleSpec[] = PARTICLE_VECTORS.map((vec, i) => ({
    id: i,
    tx: vec.tx,
    ty: vec.ty,
    rot: vec.rot,
    delayMs: vec.delayMs,
    color: palette[i % palette.length],
    scale: vec.scale
  }));

  return (
    <div
      key={activeBurst}
      className={`pointer-events-none absolute inset-x-0 top-1 flex items-center justify-center overflow-visible z-30 ${className}`}
      aria-hidden="true"
    >
      {particles.map((p) => (
        <span
          key={p.id}
          className="animate-sparkle-burst absolute"
          style={
            {
              '--tx': p.tx,
              '--ty': p.ty,
              '--rot': p.rot,
              animationDelay: `${p.delayMs}ms`,
              transform: `scale(${p.scale})`
            } as React.CSSProperties
          }
        >
          {renderParticleShape(effectId, p.id, p.color)}
        </span>
      ))}
    </div>
  );
};

export default KeySparkles;
