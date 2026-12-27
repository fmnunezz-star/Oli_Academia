import React, { useMemo } from 'react';
import { buildKeyboardLayout } from '../music/keyboardLayout';
import { getNoteColor, midiToSolfege } from '../music/noteUtils';
import { SongStep } from '../types/music';

interface FallingNotesViewProps {
  steps: SongStep[];
  minMidi: number;
  maxMidi: number;
  currentBeat: number;
  activeStepIndex: number;
  stepStatuses: Record<string, 'pending' | 'hit' | 'missed'>;
  showNoteNames: boolean;
  showFingerNumbers: boolean;
  colorizeNotes: boolean;
  heightClass?: string;
}

const VISIBLE_BEATS_AHEAD = 4.2;

/**
 * Synthesia-style falling notes lane aligned pixel-perfectly with PianoKeyboard below.
 * Uses a dreamy plum-lavender sky backdrop so rainbow NOTE_COLORS pop brightly on iPad.
 */
export const FallingNotesView: React.FC<FallingNotesViewProps> = React.memo(({
  steps,
  minMidi,
  maxMidi,
  currentBeat,
  activeStepIndex,
  stepStatuses,
  showNoteNames,
  showFingerNumbers,
  colorizeNotes,
  heightClass = 'h-44 sm:h-52'
}) => {
  const layout = useMemo(() => buildKeyboardLayout(minMidi, maxMidi), [minMidi, maxMidi]);
  const keyMap = useMemo(() => {
    const map = new Map<number, (typeof layout)[number]>();
    for (const k of layout) map.set(k.midi, k);
    return map;
  }, [layout]);

  const whiteKeys = useMemo(() => layout.filter((k) => !k.isBlack), [layout]);
  const isDense49 = whiteKeys.length >= 24;

  return (
    <div
      className={`relative w-full ${heightClass} rounded-t-3xl border-x-2 border-t-2 overflow-hidden no-select shadow-tactile-card`}
      style={{
        background:
          'linear-gradient(180deg, var(--lane-bg-from) 0%, var(--lane-bg-mid) 56%, var(--lane-bg-to) 100%)',
        borderColor: 'var(--piano-frame)'
      }}
    >
      {/* Subtle static starry sky dust in top background (zero CPU cost) */}
      <svg
        viewBox="0 0 600 140"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-0 w-full h-full opacity-20"
        aria-hidden="true"
      >
        <circle cx="48" cy="28" r="1.8" fill="#fef08a" />
        <circle cx="132" cy="18" r="1.4" fill="#fbcfe8" />
        <circle cx="240" cy="36" r="2" fill="#e9d5ff" />
        <circle cx="348" cy="22" r="1.6" fill="#fef08a" />
        <circle cx="462" cy="34" r="1.8" fill="#fbcfe8" />
        <circle cx="554" cy="24" r="1.5" fill="#e9d5ff" />
        <path d="M188 18 l2 5 5 2 -5 2 -2 5 -2 -5 -5 -2 5 -2 z" fill="#fef08a" />
        <path d="M412 16 l2 4.5 4.5 2 -4.5 2 -2 4.5 -2 -4.5 -4.5 -2 4.5 -2 z" fill="#f9a8d4" />
      </svg>

      {/* Inner lane stage aligned pixel-for-pixel with PianoKeyboard's p-1.5 keybed below */}
      <div className="relative w-full h-full px-1">
        <div className="relative w-full h-full">
          {/* Vertical key guide lanes */}
          {whiteKeys.map((k, idx) => (
            <div
              key={`lane-${k.midi}`}
              style={{
                left: `${k.leftPct}%`,
                width: `${k.widthPct}%`,
                borderColor: 'var(--lane-grid)',
                backgroundColor: k.midi === 60 ? 'rgba(244, 114, 182, 0.13)' : undefined
              }}
              className={`absolute top-0 bottom-0 border-r ${
                k.midi % 12 === 0 && idx > 0 ? 'border-l border-l-purple-300/35' : ''
              }`}
            />
          ))}

          {/* Subtle horizontal beat grid lines */}
          {[1, 2, 3, 4].map((b) => {
            const bottomPct = (b / VISIBLE_BEATS_AHEAD) * 100;
            return (
              <div
                key={`grid-${b}`}
                style={{
                  bottom: `${bottomPct}%`,
                  borderColor: 'var(--lane-grid)'
                }}
                className="absolute left-0 right-0 border-t border-dashed"
              />
            );
          })}

          {/* Falling candy note pills */}
          {steps.map((step, idx) => {
            const beatsUntil = step.beat - currentBeat;
            const endBeatsUntil = beatsUntil + step.duration;
            if (endBeatsUntil < -0.5 || beatsUntil > VISIBLE_BEATS_AHEAD + 0.5) {
              return null;
            }

            const status = stepStatuses[step.id] ?? 'pending';
            const isActive = idx === activeStepIndex;

            const bottomPct = (beatsUntil / VISIBLE_BEATS_AHEAD) * 100;
            const heightPct = Math.max(12, (step.duration / VISIBLE_BEATS_AHEAD) * 100 - 2.5);

            return step.notes.map((n, nIdx) => {
              const rect = keyMap.get(n.midi);
              if (!rect) return null;
              const color = getNoteColor(n.midi);
              const bgHex =
                status === 'hit'
                  ? '#10b981'
                  : status === 'missed'
                    ? '#f43f5e'
                    : colorizeNotes
                      ? color.hex
                      : '#a855f7';
              const insetPx = isDense49 ? 0.5 : 1.5;

              return (
                <div
                  key={`${step.id}-${nIdx}`}
                  style={{
                    left: `calc(${rect.leftPct}% + ${insetPx}px)`,
                    width: `calc(${rect.widthPct}% - ${insetPx * 2}px)`,
                    bottom: `${bottomPct}%`,
                    height: `${heightPct}%`,
                    backgroundColor: bgHex,
                    opacity: status === 'hit' ? 0.48 : 0.96
                  }}
                  className={`absolute rounded-xl sm:rounded-2xl flex flex-col items-center justify-between pt-1 pb-1 shadow-lg border border-white/40 z-10 transition-opacity ${
                    isActive && status === 'pending'
                      ? 'ring-2 ring-white shadow-[0_0_22px_rgba(255,255,255,0.65)]'
                      : ''
                  }`}
                >
                  {/* Soft gummy top specular highlight */}
                  <div className="w-[72%] h-1 rounded-full bg-white/35 shrink-0" />

                  <div
                    className={`flex items-center justify-center gap-0.5 text-white font-display font-bold leading-none drop-shadow whitespace-nowrap ${
                      isDense49
                        ? rect.isBlack
                          ? 'text-[8px] sm:text-[9px] tracking-tighter'
                          : 'text-[9px] sm:text-[11px]'
                        : 'text-xs sm:text-sm'
                    }`}
                  >
                    {showNoteNames && <span>{midiToSolfege(n.midi)}</span>}
                    {showFingerNumbers && n.finger && !isDense49 && (
                      <span className="ml-0.5 px-1.5 py-0.5 rounded-full bg-black/25 text-[10px] font-display">
                        {n.finger}
                      </span>
                    )}
                  </div>
                </div>
              );
            });
          })}
        </div>
      </div>

      {/* Glowing Lilac-Pink-Gold-Mint Hit Zone Bar right above the piano keys */}
      <div
        className="absolute left-0 right-0 bottom-0 h-2.5 z-20"
        style={{
          background:
            'linear-gradient(90deg, #c084fc 0%, #f472b6 36%, #fbbf24 70%, #34d399 100%)',
          boxShadow: '0 0 18px rgba(244, 114, 182, 0.72)'
        }}
      />
    </div>
  );
});
