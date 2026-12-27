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
 * Kids love this because they immediately see which key a note lands on!
 */
export const FallingNotesView: React.FC<FallingNotesViewProps> = ({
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

  return (
    <div
      className={`relative w-full ${heightClass} bg-gradient-to-b from-slate-950 via-slate-900 to-slate-900/95 rounded-t-2xl border-x border-t border-slate-700/80 overflow-hidden no-select`}
    >
      {/* Vertical key guide lanes */}
      {whiteKeys.map((k) => (
        <div
          key={`lane-${k.midi}`}
          style={{ left: `${k.leftPct}%`, width: `${k.widthPct}%` }}
          className={`absolute top-0 bottom-0 border-r border-slate-800/70 ${
            k.midi === 60 ? 'bg-rose-500/[0.06]' : ''
          }`}
        />
      ))}

      {/* Subtle horizontal beat grid lines */}
      {[1, 2, 3, 4].map((b) => {
        const bottomPct = (b / VISIBLE_BEATS_AHEAD) * 100;
        return (
          <div
            key={`grid-${b}`}
            style={{ bottom: `${bottomPct}%` }}
            className="absolute left-0 right-0 border-t border-dashed border-slate-800/80"
          />
        );
      })}

      {/* Glowing Hit Zone Bar right above the piano keys */}
      <div className="absolute left-0 right-0 bottom-0 h-2 bg-gradient-to-r from-sky-500/50 via-cyan-400/80 to-indigo-500/50 shadow-[0_0_16px_rgba(56,189,248,0.8)] z-20" />

      {/* Falling note pills */}
      {steps.map((step, idx) => {
        const beatsUntil = step.beat - currentBeat;
        const endBeatsUntil = beatsUntil + step.duration;
        if (endBeatsUntil < -0.5 || beatsUntil > VISIBLE_BEATS_AHEAD + 0.5) {
          return null;
        }

        const status = stepStatuses[step.id] ?? 'pending';
        const isActive = idx === activeStepIndex;

        const bottomPct = (beatsUntil / VISIBLE_BEATS_AHEAD) * 100;
        const heightPct = Math.max(10, (step.duration / VISIBLE_BEATS_AHEAD) * 100 - 2.5);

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
                  : '#38bdf8';

          return (
            <div
              key={`${step.id}-${nIdx}`}
              style={{
                left: `calc(${rect.leftPct}% + 2px)`,
                width: `calc(${rect.widthPct}% - 4px)`,
                bottom: `${bottomPct}%`,
                height: `${heightPct}%`,
                backgroundColor: bgHex,
                opacity: status === 'hit' ? 0.45 : 0.95
              }}
              className={`absolute rounded-xl flex flex-col items-center justify-end pb-1 shadow-lg border border-white/30 z-10 transition-opacity ${
                isActive && status === 'pending'
                  ? 'ring-2 ring-white shadow-[0_0_20px_rgba(255,255,255,0.55)]'
                  : ''
              }`}
            >
              <div className="flex items-center gap-0.5 text-white font-black text-[11px] sm:text-xs leading-none drop-shadow">
                {showNoteNames && <span>{midiToSolfege(n.midi)}</span>}
                {showFingerNumbers && n.finger && (
                  <span className="ml-0.5 px-1 py-0.5 rounded bg-black/30 text-[10px]">
                    {n.finger}
                  </span>
                )}
              </div>
            </div>
          );
        });
      })}
    </div>
  );
};
