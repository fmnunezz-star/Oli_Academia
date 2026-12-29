import React, { useEffect, useMemo, useRef, useState } from 'react';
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
  rainbow: ['#f43f5e', '#fb923c', '#facc15', '#34d399', '#a855f7'],
  'ice-fire': ['#f8fafc', '#bae6fd', '#cbd5e1', '#94a3b8', '#e0f2fe']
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
    case 'ice-fire': {
      const variant = index % 3;
      const glowStyle: React.CSSProperties = {
        filter: 'drop-shadow(0 0 4px rgba(186, 230, 253, 0.72))'
      };
      if (variant === 0) {
        // Organic rising grey-ice flame tongue with glacial core
        return (
          <svg viewBox="0 0 24 24" className="w-4 h-5" style={glowStyle}>
            <path
              d="M12 2.2C10.5 6 7 8.4 7 13.4C7 17.5 9.3 20.5 12 21.5C15.1 20.4 17.2 17.3 17.2 13.5C17.2 10.6 15.8 8.3 14.3 6.7C14.1 8.4 13.3 9.4 12.6 9.8C13.4 7.3 13.1 4.5 12 2.2Z"
              fill={color}
              fillOpacity="0.92"
            />
            <path
              d="M12 11.2C10.8 13.1 9.9 14.5 9.9 16.3C9.9 17.9 10.9 19.2 12 19.7C13.2 19.1 14.1 17.9 14.1 16.3C14.1 14.6 13.1 13.1 12 11.2Z"
              fill="#ffffff"
              fillOpacity="0.84"
            />
          </svg>
        );
      }
      if (variant === 1) {
        // Slender curled icy smoke-wisp with silver-white ember core
        return (
          <svg viewBox="0 0 24 24" className="w-4 h-5" style={glowStyle}>
            <path
              d="M13.2 2.5C10.4 5.8 8.2 8.9 8.4 13.6C8.5 17.1 10.3 19.8 12.6 21C15.1 19.4 16.4 16.7 16.1 13.3C15.8 10.4 13.7 8.6 13.9 5.6C13.9 4.4 13.6 3.4 13.2 2.5Z"
              fill={color}
              fillOpacity="0.88"
            />
            <ellipse cx="12.2" cy="15.6" rx="1.6" ry="2.8" fill="#f8fafc" fillOpacity="0.86" />
          </svg>
        );
      }
      // Glacial frost-ember spark
      return (
        <svg viewBox="0 0 24 24" className="w-4 h-4" style={glowStyle}>
          <path
            d="M12 3.2C13.1 8.2 14.2 10.2 18.8 12C14.2 13.8 13.1 15.8 12 20.8C10.9 15.8 9.8 13.8 5.2 12C9.8 10.2 10.9 8.2 12 3.2Z"
            fill={color}
            fillOpacity="0.92"
          />
          <circle cx="12" cy="12" r="2" fill="#ffffff" fillOpacity="0.9" />
        </svg>
      );
    }
    case 'sparkles':
    default:
      return (
        <svg viewBox="0 0 24 24" className="w-4 h-4" fill={color}>
          <path d="M12 2l2.6 7.4L22 12l-7.4 2.6L12 22l-2.6-7.4L2 12l7.4-2.6z" />
        </svg>
      );
  }
}

export const KeySparkles: React.FC<KeySparklesProps> = React.memo(({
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

  const particles = useMemo<ParticleSpec[]>(() => {
    const palette = EFFECT_COLORS[effectId] ?? EFFECT_COLORS.sparkles;
    return PARTICLE_VECTORS.map((vec, i) => ({
      id: i,
      tx: vec.tx,
      ty: vec.ty,
      rot: vec.rot,
      delayMs: vec.delayMs,
      color: palette[i % palette.length],
      scale: vec.scale
    }));
  }, [effectId]);

  if (!activeBurst) return null;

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
});

export default KeySparkles;
