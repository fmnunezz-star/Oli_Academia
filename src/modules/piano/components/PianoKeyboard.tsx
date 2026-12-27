import React, { useMemo, useState } from 'react';
import { buildKeyboardLayout } from '../music/keyboardLayout';
import { getNoteColor, midiToOctave, midiToSolfege } from '../music/noteUtils';
import { KeyEffectId, SongNote } from '../types/music';
import { KeySparkles } from './KeySparkles';

interface PianoKeyboardProps {
  minMidi: number;
  maxMidi: number;
  targetNotes?: SongNote[];
  heardMidi?: number | null;
  hitMidis?: number[];
  demoMidis?: number[];
  spotlightMidis?: number[];
  wrongMidi?: number | null;
  wrongMidis?: number[];
  showNoteNames?: boolean;
  hideBlackKeyNames?: boolean;
  showFingerNumbers?: boolean;
  colorizeNotes?: boolean;
  onKeyPress?: (midi: number) => void;
  heightClass?: string;
  keyEffectId?: KeyEffectId;
  sparkleNotes?: Record<number, number>;
}

const MiniPawIcon: React.FC<{ className?: string }> = ({ className = 'w-3 h-3' }) => (
  <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
    <ellipse cx="12" cy="15.5" rx="5.2" ry="4.2" />
    <circle cx="6.8" cy="10.2" r="2.2" />
    <circle cx="10.3" cy="8" r="2.2" />
    <circle cx="13.7" cy="8" r="2.2" />
    <circle cx="17.2" cy="10.2" r="2.2" />
  </svg>
);

export const PianoKeyboard: React.FC<PianoKeyboardProps> = ({
  minMidi,
  maxMidi,
  targetNotes = [],
  heardMidi = null,
  hitMidis = [],
  demoMidis = [],
  spotlightMidis = [],
  wrongMidi = null,
  wrongMidis = [],
  showNoteNames = true,
  hideBlackKeyNames = false,
  showFingerNumbers = true,
  colorizeNotes = true,
  onKeyPress,
  heightClass = 'h-40 sm:h-44 lg:h-48',
  keyEffectId = 'sparkles',
  sparkleNotes
}) => {
  const [pressedMidis, setPressedMidis] = useState<Set<number>>(new Set());

  const layout = useMemo(() => buildKeyboardLayout(minMidi, maxMidi), [minMidi, maxMidi]);
  const whiteKeys = useMemo(() => layout.filter((k) => !k.isBlack), [layout]);
  const blackKeys = useMemo(() => layout.filter((k) => k.isBlack), [layout]);

  const targetMap = useMemo(() => {
    const map = new Map<number, SongNote>();
    for (const n of targetNotes) {
      map.set(n.midi, n);
    }
    return map;
  }, [targetNotes]);

  const hitSet = useMemo(() => new Set(hitMidis), [hitMidis]);
  const demoSet = useMemo(() => new Set(demoMidis), [demoMidis]);
  const spotlightSet = useMemo(() => new Set(spotlightMidis), [spotlightMidis]);
  const wrongSet = useMemo(() => {
    const set = new Set<number>(wrongMidis);
    if (wrongMidi !== null) set.add(wrongMidi);
    return set;
  }, [wrongMidi, wrongMidis]);

  // Show edge hint if Oli plays a key on her real piano outside the visible keyboard range
  const activeExternalMidi = wrongMidis[0] ?? wrongMidi ?? heardMidi;
  const outOfRangeLow =
    activeExternalMidi !== null && activeExternalMidi !== undefined && activeExternalMidi < minMidi
      ? activeExternalMidi
      : null;
  const outOfRangeHigh =
    activeExternalMidi !== null && activeExternalMidi !== undefined && activeExternalMidi > maxMidi
      ? activeExternalMidi
      : null;

  const handleDown = (midi: number, e: React.PointerEvent) => {
    e.preventDefault();
    setPressedMidis((prev) => {
      const next = new Set(prev);
      next.add(midi);
      return next;
    });
    onKeyPress?.(midi);
  };

  const handleUp = (midi: number) => {
    setPressedMidis((prev) => {
      if (!prev.has(midi)) return prev;
      const next = new Set(prev);
      next.delete(midi);
      return next;
    });
  };

  return (
    <div
      className="relative w-full no-select rounded-b-3xl rounded-t-2xl p-1.5 pt-2.5 shadow-tactile-lila overflow-visible"
      style={{
        touchAction: 'none',
        background: 'linear-gradient(180deg, var(--piano-frame) 0%, var(--piano-frame-dark) 100%)'
      }}
    >
      {/* Subtle cute paw accents on piano top rail */}
      <div className="pointer-events-none absolute top-0.5 left-3 right-3 flex items-center justify-between text-white/45">
        <MiniPawIcon className="w-2.5 h-2.5" />
        <MiniPawIcon className="w-2.5 h-2.5" />
      </div>

      {/* Out-of-range real piano indicators (when Oli plays an octave too low or too high) */}
      {outOfRangeLow !== null && (
        <div
          className="pointer-events-none absolute -top-4 left-3 z-30 px-3 py-1 rounded-full bg-rose-500 text-white font-display font-bold text-xs shadow-lg border-2 border-white flex items-center gap-1 animate-pop-bounce"
          role="status"
        >
          <span>← Tocaste {midiToSolfege(outOfRangeLow, true)}</span>
          <span className="opacity-90 text-[11px]">(más a la derecha →)</span>
        </div>
      )}
      {outOfRangeHigh !== null && (
        <div
          className="pointer-events-none absolute -top-4 right-3 z-30 px-3 py-1 rounded-full bg-rose-500 text-white font-display font-bold text-xs shadow-lg border-2 border-white flex items-center gap-1 animate-pop-bounce"
          role="status"
        >
          <span className="opacity-90 text-[11px]">(← más a la izquierda)</span>
          <span>Tocaste {midiToSolfege(outOfRangeHigh, true)} →</span>
        </div>
      )}

      {/* Decorative pastel piano felt trim right above the keys */}
      <div
        className="w-full h-1.5 rounded-t-lg mb-0.5 shadow-inner"
        style={{ backgroundColor: 'var(--piano-felt)' }}
      />

      {/* Keybed */}
      <div
        className={`relative w-full ${heightClass} rounded-b-2xl bg-[#f5effc] overflow-visible`}
      >
        {/* White keys */}
        {whiteKeys.map((k) => {
          const target = targetMap.get(k.midi);
          const isHeard = heardMidi === k.midi;
          const isHit = hitSet.has(k.midi);
          const isDemo = demoSet.has(k.midi);
          const isSpotlight = spotlightSet.has(k.midi);
          const isWrong = wrongSet.has(k.midi);
          const isPressed = pressedMidis.has(k.midi);
          const isKeyDown = isPressed || isDemo || isHit || isWrong || isHeard;
          const isMiddleC = k.midi === 60;
          const noteColor = getNoteColor(k.midi);
          const sparkleTrigger = sparkleNotes?.[k.midi] ?? 0;

          let bgStyle: React.CSSProperties = {
            left: `${k.leftPct}%`,
            width: `${k.widthPct}%`,
            background: 'linear-gradient(180deg, #ffffff 0%, #fffbff 72%, #f4ecfc 100%)'
          };

          let extraKeyClass = '';
          if (isHit) {
            bgStyle = {
              ...bgStyle,
              background: 'linear-gradient(180deg, #ecfdf5 0%, #6ee7b7 48%, #10b981 100%)'
            };
            extraKeyClass = 'ring-2 ring-emerald-300 z-10';
          } else if (isWrong) {
            bgStyle = {
              ...bgStyle,
              background: 'linear-gradient(180deg, #fff1f2 0%, #fda4af 46%, #f43f5e 100%)'
            };
            extraKeyClass = 'ring-2 ring-rose-400 z-10';
          } else if (isDemo) {
            bgStyle = {
              ...bgStyle,
              background: 'linear-gradient(180deg, #fdf4ff 0%, #f0abfc 52%, #d946ef 100%)'
            };
          } else if (target) {
            bgStyle = {
              ...bgStyle,
              background: colorizeNotes
                ? `linear-gradient(180deg, #ffffff 0%, ${noteColor.light} 46%, ${noteColor.hex} 100%)`
                : 'linear-gradient(180deg, #ffffff 0%, #e9d5ff 46%, #a855f7 100%)'
            };
            if (isHeard) {
              extraKeyClass = 'ring-2 ring-amber-300 z-10';
            }
          } else if (isHeard) {
            bgStyle = {
              ...bgStyle,
              background: 'linear-gradient(180deg, #fffbeb 0%, #fcd34d 52%, #f59e0b 100%)'
            };
            extraKeyClass = 'ring-2 ring-amber-300 z-10';
          } else if (isPressed) {
            bgStyle = {
              ...bgStyle,
              background: 'linear-gradient(180deg, #faf5ff 0%, #e9d5ff 100%)'
            };
          }

          return (
            <button
              key={k.midi}
              type="button"
              aria-label={`Tecla ${midiToSolfege(k.midi, true)}`}
              onPointerDown={(e) => handleDown(k.midi, e)}
              onPointerUp={() => handleUp(k.midi)}
              onPointerLeave={() => handleUp(k.midi)}
              onPointerCancel={() => handleUp(k.midi)}
              style={bgStyle}
              className={`absolute top-0 bottom-0 border-r border-purple-200/90 rounded-b-2xl flex flex-col items-center justify-end pb-2 transition-transform duration-75 overflow-visible ${extraKeyClass} ${
                isKeyDown
                  ? 'translate-y-[3px] shadow-inner'
                  : 'shadow-[inset_0_-5px_0_rgba(147,51,234,0.12)]'
              } ${isSpotlight && !target ? 'ring-2 ring-inset ring-amber-400/90' : ''}`}
            >
              {/* Key sparkle particles on hit */}
              {sparkleTrigger > 0 && (
                <KeySparkles effectId={keyEffectId} triggerKey={sparkleTrigger} />
              )}

              {/* Wrong note clear indicator badge (Simply Piano style) */}
              {isWrong && !isHit && (
                <span
                  className="mb-1 px-1.5 py-0.5 rounded-full bg-rose-600 text-white text-[10px] sm:text-xs font-display font-bold shadow-md border-2 border-white leading-none"
                  title={`Tocaste ${midiToSolfege(k.midi, true)}`}
                >
                  ♪ {midiToSolfege(k.midi)}
                </span>
              )}

              {/* Target pulsing finger badge */}
              {target && !isWrong && (
                <div className="mb-1 flex flex-col items-center animate-pulse-soft">
                  {showFingerNumbers && target.finger && (
                    <span
                      className="w-7 h-7 sm:w-9 sm:h-9 rounded-full text-white font-display font-bold text-sm sm:text-lg flex items-center justify-center shadow-md border-2 border-white"
                      style={{ backgroundColor: colorizeNotes ? noteColor.hex : '#9333ea' }}
                    >
                      {target.finger}
                    </span>
                  )}
                </div>
              )}

              {/* Spotlight anchor dot */}
              {isSpotlight && !target && !isDemo && (
                <span className="mb-1 w-3 h-3 rounded-full bg-amber-400 ring-4 ring-amber-300/40 animate-pulse" />
              )}

              {/* Live microphone detected indicator */}
              {isHeard && !target && !isWrong && !isHit && (
                <span
                  className="mb-1 px-1.5 py-0.5 rounded-full bg-amber-500 text-white text-[10px] sm:text-xs font-display font-bold shadow-md border-2 border-white leading-none"
                  title={`Nota escuchada: ${midiToSolfege(k.midi, true)}`}
                >
                  ♪
                </span>
              )}

              {/* Middle C paw marker */}
              {isMiddleC && showNoteNames && (
                <span
                  className="mb-0.5 px-1.5 py-0.5 rounded-full bg-pink-100 text-pink-700 text-[9px] sm:text-[10px] font-display font-bold tracking-tight border border-pink-300 flex items-center gap-0.5 shadow-sm"
                  title="Do Central (Do4)"
                >
                  <MiniPawIcon className="w-2.5 h-2.5 text-pink-500 shrink-0" />
                  <span>Do4</span>
                </span>
              )}

              {/* Note label */}
              {showNoteNames && (
                <span
                  className={`font-display text-xs sm:text-sm font-bold leading-none ${
                    isWrong || isHit
                      ? 'text-white drop-shadow-sm'
                      : target
                        ? 'text-[#2b1047]'
                        : isHeard
                          ? 'text-amber-950'
                          : isMiddleC
                            ? 'text-pink-700'
                            : 'text-[#6e4f8c]'
                  }`}
                >
                  {midiToSolfege(k.midi)}
                  {k.midi % 12 === 0 && !isMiddleC && (
                    <span className="text-[10px] opacity-75">{midiToOctave(k.midi)}</span>
                  )}
                </span>
              )}
            </button>
          );
        })}

        {/* Black keys (rich dark plum for sweet high contrast) */}
        {blackKeys.map((k) => {
          const target = targetMap.get(k.midi);
          const isHeard = heardMidi === k.midi;
          const isHit = hitSet.has(k.midi);
          const isDemo = demoSet.has(k.midi);
          const isSpotlight = spotlightSet.has(k.midi);
          const isWrong = wrongSet.has(k.midi);
          const isPressed = pressedMidis.has(k.midi);
          const isKeyDown = isPressed || isDemo || isHit || isWrong || isHeard;
          const noteColor = getNoteColor(k.midi);
          const sparkleTrigger = sparkleNotes?.[k.midi] ?? 0;

          let bgStyle: React.CSSProperties = {
            left: `${k.leftPct}%`,
            width: `${k.widthPct}%`,
            height: '60%',
            background: 'linear-gradient(180deg, #4f257a 0%, #3b1d5e 62%, #24103d 100%)'
          };

          let keyClass = 'text-purple-100';
          if (isHit) {
            bgStyle = {
              ...bgStyle,
              background: 'linear-gradient(180deg, #34d399 0%, #059669 100%)'
            };
            keyClass = 'text-white ring-2 ring-emerald-200';
          } else if (isWrong) {
            bgStyle = {
              ...bgStyle,
              background: 'linear-gradient(180deg, #fb7185 0%, #e11d48 100%)'
            };
            keyClass = 'text-white ring-2 ring-white';
          } else if (isDemo) {
            bgStyle = {
              ...bgStyle,
              background: 'linear-gradient(180deg, #f0abfc 0%, #c026d3 100%)'
            };
            keyClass = 'text-white ring-2 ring-white';
          } else if (target) {
            bgStyle = {
              ...bgStyle,
              background: colorizeNotes
                ? `linear-gradient(180deg, ${noteColor.hex} 0%, #3b1d5e 100%)`
                : 'linear-gradient(180deg, #c084fc 0%, #6b21a8 100%)'
            };
            keyClass = 'text-white ring-2 ring-white/90';
          } else if (isSpotlight) {
            bgStyle = {
              ...bgStyle,
              background: 'linear-gradient(180deg, #f59e0b 0%, #b45309 68%, #78350f 100%)'
            };
            keyClass = 'text-amber-50 ring-2 ring-amber-300 animate-pulse-soft';
          } else if (isHeard) {
            bgStyle = {
              ...bgStyle,
              background: 'linear-gradient(180deg, #fcd34d 0%, #d97706 100%)'
            };
            keyClass = 'text-amber-950 ring-2 ring-amber-200';
          } else if (isPressed) {
            bgStyle = {
              ...bgStyle,
              background: 'linear-gradient(180deg, #a855f7 0%, #6b21a8 100%)'
            };
            keyClass = 'text-white';
          }

          return (
            <button
              key={k.midi}
              type="button"
              aria-label={`Tecla ${midiToSolfege(k.midi, true)}`}
              onPointerDown={(e) => handleDown(k.midi, e)}
              onPointerUp={() => handleUp(k.midi)}
              onPointerLeave={() => handleUp(k.midi)}
              onPointerCancel={() => handleUp(k.midi)}
              style={bgStyle}
              className={`absolute top-0 z-20 rounded-b-xl border-x border-b border-[#24103d] shadow-lg flex flex-col items-center justify-end pb-1.5 transition-transform duration-75 overflow-visible ${keyClass} ${
                isKeyDown ? 'translate-y-[2px]' : 'shadow-[inset_0_-3px_0_rgba(255,255,255,0.14)]'
              }`}
            >
              {sparkleTrigger > 0 && (
                <KeySparkles effectId={keyEffectId} triggerKey={sparkleTrigger} />
              )}
              {isWrong && !isHit && (
                <span className="mb-1 px-1 py-0.5 rounded-full bg-white text-rose-600 font-display font-bold text-[9px] leading-none shadow">
                  ♪
                </span>
              )}
              {!isWrong && isHeard && !target && !isHit && (
                <span className="mb-1 px-1 py-0.5 rounded-full bg-white/90 text-amber-900 font-display font-bold text-[9px] leading-none shadow">
                  ♪
                </span>
              )}
              {target && !isWrong && showFingerNumbers && target.finger && (
                <span className="mb-1 w-6 h-6 sm:w-7 sm:h-7 rounded-full bg-white text-[#3b1d5e] font-display font-bold text-xs sm:text-sm flex items-center justify-center shadow">
                  {target.finger}
                </span>
              )}
              {showNoteNames && !hideBlackKeyNames && (
                <span className="font-display text-[10px] font-bold leading-none opacity-95">
                  {midiToSolfege(k.midi)}
                </span>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
};
