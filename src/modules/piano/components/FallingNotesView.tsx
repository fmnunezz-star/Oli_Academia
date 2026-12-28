import React, { useMemo } from 'react';
import { buildKeyboardLayout } from '../music/keyboardLayout';
import { getNoteColor, midiToSolfege } from '../music/noteUtils';
import { SongStep } from '../types/music';

export interface FallingNotesViewProps {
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
  kassiaIceFire?: boolean;
  activeMidis?: number[];
}

interface ContactFlare {
  midi: number;
  leftPct: number;
  widthPct: number;
  isBlack: boolean;
  intensity: number;
  isHit: boolean;
}

const VISIBLE_BEATS_AHEAD = 4.2;
const EMPTY_MIDIS: number[] = [];

/**
 * Synthesia-style falling notes lane aligned pixel-perfectly with PianoKeyboard below.
 * Uses a dreamy plum-lavender sky backdrop so rainbow NOTE_COLORS pop brightly on iPad,
 * with optional Kassia-inspired "fuego gris hielo" glacial hit seam & note melt transitions.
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
  heightClass = 'h-44 sm:h-52',
  kassiaIceFire = true,
  activeMidis = EMPTY_MIDIS
}) => {
  const layout = useMemo(() => buildKeyboardLayout(minMidi, maxMidi), [minMidi, maxMidi]);
  const keyMap = useMemo(() => {
    const map = new Map<number, (typeof layout)[number]>();
    for (const k of layout) map.set(k.midi, k);
    return map;
  }, [layout]);

  const whiteKeys = useMemo(() => layout.filter((k) => !k.isBlack), [layout]);
  const isDense49 = whiteKeys.length >= 24;

  // Deduplicated per-key contact melt flares on the glacial hit seam
  const contactFlares = useMemo<ContactFlare[]>(() => {
    if (!kassiaIceFire) return [];
    const flareMap = new Map<number, ContactFlare>();

    for (const step of steps) {
      const beatsUntil = step.beat - currentBeat;
      const endBeatsUntil = beatsUntil + step.duration;
      if (beatsUntil > 0.25 || endBeatsUntil < -0.1) continue;

      const status = stepStatuses[step.id] ?? 'pending';
      if (status === 'missed') continue;

      const approach = beatsUntil > 0 ? Math.max(0.35, 1 - (beatsUntil / 0.25) * 0.65) : 1;
      const trail = endBeatsUntil < 0.08 ? Math.max(0.25, (endBeatsUntil + 0.1) / 0.18) : 1;
      const intensity =
        status === 'hit' ? Math.max(0.65, trail) : Math.max(0.35, Math.min(1, approach * trail));

      for (const n of step.notes) {
        const rect = keyMap.get(n.midi);
        if (!rect) continue;
        const prev = flareMap.get(n.midi);
        if (!prev || intensity > prev.intensity || (status === 'hit' && !prev.isHit)) {
          flareMap.set(n.midi, {
            midi: n.midi,
            leftPct: rect.leftPct,
            widthPct: rect.widthPct,
            isBlack: rect.isBlack,
            intensity: prev ? Math.max(prev.intensity, intensity) : intensity,
            isHit: status === 'hit' || Boolean(prev?.isHit)
          });
        }
      }
    }

    for (const midi of activeMidis) {
      const rect = keyMap.get(midi);
      if (!rect) continue;
      const prev = flareMap.get(midi);
      flareMap.set(midi, {
        midi,
        leftPct: rect.leftPct,
        widthPct: rect.widthPct,
        isBlack: rect.isBlack,
        intensity: 1,
        isHit: prev?.isHit ?? false
      });
    }

    return Array.from(flareMap.values());
  }, [kassiaIceFire, steps, currentBeat, stepStatuses, activeMidis, keyMap]);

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

      {/* Cool frosty atmospheric mist along bottom ~16% of the lane so rising grey-ice flames blend cohesively across all 5 dark themes */}
      {kassiaIceFire && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-[17%] z-[5]"
          style={{
            background:
              'linear-gradient(180deg, rgba(148, 163, 184, 0) 0%, rgba(148, 163, 184, 0.09) 42%, rgba(203, 213, 225, 0.19) 76%, rgba(224, 242, 254, 0.34) 100%)'
          }}
        />
      )}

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

            const isMelting =
              kassiaIceFire &&
              status !== 'missed' &&
              beatsUntil <= 0.35 &&
              endBeatsUntil >= -0.12;

            let meltStrength = 0;
            if (isMelting) {
              if (beatsUntil > 0) {
                meltStrength = 0.28 + (1 - beatsUntil / 0.35) * 0.72;
              } else if (endBeatsUntil >= 0) {
                meltStrength = 1;
              } else {
                meltStrength = Math.max(0, 1 + endBeatsUntil / 0.12);
              }
            }

            const seamOffsetInBarPct =
              bottomPct < 0 ? Math.min(86, (-bottomPct / heightPct) * 100) : 0;

            let noteOpacity = status === 'hit' ? 0.48 : 0.96;
            if (kassiaIceFire) {
              if (status === 'hit') {
                const hitFade =
                  endBeatsUntil < 0.28
                    ? Math.max(0.08, Math.min(1, (endBeatsUntil + 0.14) / 0.42))
                    : 1;
                noteOpacity = 0.62 * hitFade;
              } else if (status === 'pending' && beatsUntil < 0) {
                const tailFade =
                  endBeatsUntil < 0.18
                    ? Math.max(0.18, Math.min(1, (endBeatsUntil + 0.12) / 0.3))
                    : 1;
                noteOpacity = 0.96 * tailFade;
              } else if (status === 'missed' && endBeatsUntil < 0) {
                noteOpacity = Math.max(0.35, 0.94 + endBeatsUntil * 1.4);
              }
            }

            const noteBoxShadow = isMelting
              ? isActive && status === 'pending'
                ? `var(--tw-ring-offset-shadow, 0 0 #0000), var(--tw-ring-shadow, 0 0 #0000), 0 0 22px rgba(255, 255, 255, 0.74), 0 6px 20px rgba(186, 230, 253, ${(0.6 * meltStrength).toFixed(2)}), inset 0 -5px 12px rgba(248, 250, 252, ${(0.78 * meltStrength).toFixed(2)})`
                : `var(--tw-ring-offset-shadow, 0 0 #0000), var(--tw-ring-shadow, 0 0 #0000), 0 4px 16px rgba(224, 242, 254, ${(0.56 * meltStrength).toFixed(2)}), 0 0 12px rgba(148, 163, 184, ${(0.45 * meltStrength).toFixed(2)}), inset 0 -5px 10px rgba(248, 250, 252, ${(0.7 * meltStrength).toFixed(2)})`
              : undefined;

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
                    opacity: noteOpacity,
                    boxShadow: noteBoxShadow,
                    borderColor: isMelting ? 'rgba(224, 242, 254, 0.85)' : undefined
                  }}
                  className={`absolute rounded-xl sm:rounded-2xl flex flex-col items-center justify-between pt-1 pb-1 shadow-lg border border-white/40 z-10 transition-[opacity,box-shadow] duration-150 ease-out ${
                    isActive && status === 'pending'
                      ? 'ring-2 ring-white shadow-[0_0_22px_rgba(255,255,255,0.65)]'
                      : ''
                  }`}
                >
                  {/* Glacial silver-white bottom melting glow as bar reaches/crosses the hit seam */}
                  {isMelting && (
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 rounded-xl sm:rounded-2xl overflow-hidden z-0"
                    >
                      <div
                        className="kassia-melt-edge absolute inset-x-0"
                        style={{
                          bottom: `${seamOffsetInBarPct}%`,
                          height: '44%',
                          minHeight: '14px',
                          maxHeight: '28px',
                          opacity: Math.min(1, meltStrength * 0.95),
                          background:
                            'linear-gradient(0deg, rgba(255, 255, 255, 0.92) 0%, rgba(224, 242, 254, 0.62) 34%, rgba(148, 163, 184, 0.22) 70%, rgba(148, 163, 184, 0) 100%)'
                        }}
                      />
                      <div
                        className="absolute inset-x-0 h-[2.5px]"
                        style={{
                          bottom: `${seamOffsetInBarPct}%`,
                          opacity: Math.min(1, meltStrength),
                          background:
                            'linear-gradient(90deg, rgba(203, 213, 225, 0.78) 0%, #ffffff 30%, #e0f2fe 50%, #ffffff 70%, rgba(203, 213, 225, 0.78) 100%)',
                          boxShadow: '0 0 8px rgba(255, 255, 255, 0.9)'
                        }}
                      />
                    </div>
                  )}

                  {/* Soft gummy top specular highlight */}
                  <div className="relative z-10 w-[72%] h-1 rounded-full bg-white/35 shrink-0" />

                  <div
                    style={
                      isMelting
                        ? { textShadow: '0 1px 3px rgba(15, 23, 42, 0.8)' }
                        : undefined
                    }
                    className={`relative z-10 flex items-center justify-center gap-0.5 text-white font-display font-bold leading-none drop-shadow whitespace-nowrap ${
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

          {/* Per-note Kassia contact melt flares aligned directly on the glacial hit seam */}
          {kassiaIceFire &&
            contactFlares.map((flare) => (
              <div
                key={`flare-${flare.midi}`}
                aria-hidden="true"
                style={{
                  left: `${flare.leftPct}%`,
                  width: `${flare.widthPct}%`,
                  opacity: flare.intensity
                }}
                className="pointer-events-none absolute bottom-0 h-8 z-30 overflow-visible"
              >
                {/* Smoky slate-grey & pale ice-blue frost halo blooming upward */}
                <span
                  className="kassia-ice-flare absolute bottom-0 block rounded-t-full"
                  style={{
                    left: flare.isBlack ? '-30%' : '-38%',
                    right: flare.isBlack ? '-30%' : '-38%',
                    height: flare.isBlack ? '24px' : '28px',
                    background:
                      'radial-gradient(ellipse at 50% 100%, rgba(248, 250, 252, 0.86) 0%, rgba(186, 230, 253, 0.54) 34%, rgba(148, 163, 184, 0.28) 65%, rgba(71, 85, 105, 0) 100%)'
                  }}
                />
                {/* Delicate rising silver-ice contact wisp bridging the bar to the fire canvas */}
                <span
                  className="kassia-ice-flare absolute bottom-[2px] block rounded-t-full"
                  style={{
                    left: flare.isBlack ? '8%' : '12%',
                    right: flare.isBlack ? '8%' : '12%',
                    height: flare.isBlack ? '16px' : '20px',
                    background:
                      'linear-gradient(0deg, rgba(255, 255, 255, 0.85) 0%, rgba(224, 242, 254, 0.45) 45%, rgba(148, 163, 184, 0) 100%)',
                    filter: 'blur(1.5px)'
                  }}
                />
                {/* Incandescent silver-white core flare directly on the hit seam */}
                <span
                  className="absolute bottom-0 block h-[7px] rounded-full"
                  style={{
                    left: '-8%',
                    right: '-8%',
                    background:
                      'radial-gradient(ellipse at 50% 80%, #ffffff 0%, #e0f2fe 48%, rgba(186, 230, 253, 0.52) 78%, rgba(148, 163, 184, 0) 100%)',
                    boxShadow: flare.isHit
                      ? '0 0 12px rgba(255, 255, 255, 0.95), 0 -3px 16px rgba(186, 230, 253, 0.85), 0 0 18px rgba(52, 211, 153, 0.45)'
                      : '0 0 12px rgba(255, 255, 255, 0.95), 0 -3px 16px rgba(186, 230, 253, 0.82), 0 -5px 22px rgba(148, 163, 184, 0.55)'
                  }}
                />
              </div>
            ))}
        </div>
      </div>

      {/* Hit Zone Bar: Glacial Silver-Ice Seam (Kassia) or Original Rainbow Strip */}
      {kassiaIceFire ? (
        <div
          aria-hidden="true"
          className={`kassia-hit-seam pointer-events-none absolute left-0 right-0 bottom-0 h-2 z-20 ${
            contactFlares.length > 0 ? 'kassia-hit-seam-active' : ''
          }`}
        />
      ) : (
        <div
          className="absolute left-0 right-0 bottom-0 h-2.5 z-20"
          style={{
            background:
              'linear-gradient(90deg, #c084fc 0%, #f472b6 36%, #fbbf24 70%, #34d399 100%)',
            boxShadow: '0 0 18px rgba(244, 114, 182, 0.72)'
          }}
        />
      )}
    </div>
  );
});
