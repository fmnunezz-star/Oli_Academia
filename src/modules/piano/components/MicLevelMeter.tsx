import React, { useEffect, useRef } from 'react';
import { micListener } from '../audio/micListener';

interface MicLevelMeterProps {
  /** Compact inline pill bar (LessonPlayer header) vs full diagnostic bar (MicCalibrationModal) */
  variant?: 'pill' | 'full';
  active?: boolean;
}

/**
 * Direct-to-DOM microphone level meter driven by `micListener.subscribeRms`.
 * Updates CSS width via refs so audio signal fluctuations NEVER trigger React re-renders
 * across the piano keyboard or sheet music on iPad Safari.
 */
export const MicLevelMeter: React.FC<MicLevelMeterProps> = React.memo(
  ({ variant = 'pill', active = true }) => {
    const barRef = useRef<HTMLSpanElement | null>(null);
    const pctRef = useRef<HTMLSpanElement | null>(null);

    useEffect(() => {
      if (!active) {
        if (barRef.current) barRef.current.style.width = '0%';
        if (pctRef.current) pctRef.current.textContent = '0%';
        return;
      }

      return micListener.subscribeRms((rms) => {
        // Scaled for un-boosted iPad Safari raw mic signals (0.002..0.12)
        const pct = Math.min(100, Math.round(Math.pow(Math.min(1, rms * 14), 0.72) * 100));
        if (barRef.current) {
          barRef.current.style.width = `${pct}%`;
          if (variant === 'full') {
            barRef.current.style.backgroundColor =
              pct > 62 ? '#10b981' : pct > 15 ? 'var(--accent-primary)' : '#d8b4fe';
          }
        }
        if (pctRef.current) {
          pctRef.current.textContent = `${pct}%`;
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
          <span>Nivel de señal</span>
          <span
            ref={pctRef}
            className="px-2 py-0.5 rounded-full bg-[var(--pill-bg)] text-[var(--pill-text)] text-[11px]"
          >
            0%
          </span>
        </div>
        <div className="w-full h-4 bg-[var(--surface)] border border-[var(--surface-border)] rounded-full overflow-hidden p-0.5">
          <span
            ref={barRef}
            className="block h-full rounded-full transition-[width] duration-75"
            style={{ width: '0%', backgroundColor: '#d8b4fe' }}
          />
        </div>
      </div>
    );
  }
);
