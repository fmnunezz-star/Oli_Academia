import React, { useEffect, useRef } from 'react';
import { micListener } from '../audio/micListener';

export const METER_MIN_DB = -72;
export const METER_MAX_DB = -12;

export function rmsToDbfs(rms: number): number {
  if (!Number.isFinite(rms) || rms <= 1e-6) return -100;
  return 20 * Math.log10(rms);
}

export function rmsToMeterPercent(rms: number): number {
  if (!Number.isFinite(rms) || rms <= 1e-6) return 0;
  const db = rmsToDbfs(rms);
  const norm = (db - METER_MIN_DB) / (METER_MAX_DB - METER_MIN_DB);
  return Math.max(0, Math.min(100, Math.round(norm * 100)));
}

export function formatDbfsLabel(rms: number): string {
  if (!Number.isFinite(rms) || rms <= 1e-6) return 'Silencio';
  const db = rmsToDbfs(rms);
  if (db < METER_MIN_DB - 3) return 'Silencio';
  return `${Math.round(db)} dB`;
}

interface MicLevelMeterProps {
  /** Compact inline pill bar (LessonPlayer header) vs full diagnostic bar (MicCalibrationModal) */
  variant?: 'pill' | 'full';
  active?: boolean;
}

/**
 * Direct-to-DOM logarithmic dBFS microphone level meter driven by `micListener.subscribeRms`.
 * Maps -72 dBFS .. -12 dBFS so quiet Volume-1 electronic keyboards (-68 .. -54 dBFS) clearly
 * show live activity while avoiding React re-renders across the piano keyboard or sheet music.
 */
export const MicLevelMeter: React.FC<MicLevelMeterProps> = React.memo(
  ({ variant = 'pill', active = true }) => {
    const barRef = useRef<HTMLSpanElement | null>(null);
    const labelRef = useRef<HTMLSpanElement | null>(null);

    useEffect(() => {
      if (!active) {
        if (barRef.current) barRef.current.style.width = '0%';
        if (labelRef.current) labelRef.current.textContent = 'Silencio';
        return;
      }

      return micListener.subscribeRms((rms) => {
        const pct = rmsToMeterPercent(rms);
        if (barRef.current) {
          barRef.current.style.width = `${pct}%`;
          if (variant === 'full') {
            barRef.current.style.backgroundColor =
              pct >= 94
                ? '#f59e0b'
                : pct >= 14
                  ? '#10b981'
                  : pct >= 6
                    ? 'var(--accent-primary)'
                    : '#d8b4fe';
          }
        }
        if (labelRef.current) {
          labelRef.current.textContent = formatDbfsLabel(rms);
        }
      });
    }, [active, variant]);

    if (variant === 'pill') {
      return (
        <span className="w-8 h-2 bg-emerald-500/20 rounded-full overflow-hidden hidden sm:inline-block">
          <span
            ref={barRef}
            className="block h-full bg-emerald-500 transition-[width] duration-75"
            style={{ width: '0%' }}
          />
        </span>
      );
    }

    return (
      <div>
        <div className="flex items-center justify-between text-xs font-extrabold text-[var(--text-secondary)] mb-2">
          <span>Nivel de señal (dBFS)</span>
          <span
            ref={labelRef}
            className="px-2 py-0.5 rounded-full bg-[var(--pill-bg)] text-[var(--pill-text)] text-[11px] tabular-nums"
          >
            Silencio
          </span>
        </div>
        <div className="w-full h-4 bg-[var(--surface)] border border-[var(--surface-border)] rounded-full overflow-hidden p-0.5">
          <span
            ref={barRef}
            className="block h-full rounded-full transition-[width] duration-75"
            style={{ width: '0%', backgroundColor: '#d8b4fe' }}
          />
        </div>
        <div className="flex items-center justify-between text-[10px] font-bold text-[var(--text-muted)] mt-1 px-0.5">
          <span>-72 dB (suave)</span>
          <span>-42 dB</span>
          <span>-12 dB (fuerte)</span>
        </div>
      </div>
    );
  }
);
