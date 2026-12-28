import React, { useEffect, useMemo, useRef, useState } from 'react';
import { buildKeyboardLayout } from '../music/keyboardLayout';
import { getNoteColor, midiToOctave, midiToSolfege } from '../music/noteUtils';
import { KeyEffectId, SongNote } from '../types/music';
import { KeySparkles } from './KeySparkles';
import { computeVisualWrongMidis } from './lessonNoteLogic';

export interface PianoKeyboardProps {
  minMidi: number;
  maxMidi: number;
  targetNotes?: SongNote[];
  heardMidi?: number | null;
  heardMidis?: number[];
  hitMidis?: number[];
  sustainedHitMidis?: number[];
  demoMidis?: number[];
  spotlightMidis?: number[];
  wrongMidi?: number | null;
  wrongMidis?: number[];
  octaveLenient?: boolean;
  showNoteNames?: boolean;
  hideBlackKeyNames?: boolean;
  showFingerNumbers?: boolean;
  colorizeNotes?: boolean;
  onKeyPress?: (midi: number) => void;
  onPressedMidisChange?: (pressedMidis: number[]) => void;
  kassiaIceFire?: boolean;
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

export const PianoKeyboard: React.FC<PianoKeyboardProps> = React.memo(({
  minMidi,
  maxMidi,
  targetNotes = [],
  heardMidi = null,
  heardMidis = [],
  hitMidis = [],
  sustainedHitMidis = [],
  demoMidis = [],
  spotlightMidis = [],
  wrongMidi = null,
  wrongMidis = [],
  octaveLenient = false,
  showNoteNames = true,
  hideBlackKeyNames = false,
  showFingerNumbers = true,
  colorizeNotes = true,
  onKeyPress,
  onPressedMidisChange,
  kassiaIceFire = true,
  heightClass = 'h-40 sm:h-44 lg:h-48',
  keyEffectId = 'sparkles',
  sparkleNotes
}) => {
  const [pressedMidis, setPressedMidis] = useState<Set<number>>(new Set());
  const onPressedMidisChangeRef = useRef(onPressedMidisChange);
  onPressedMidisChangeRef.current = onPressedMidisChange;
  const pressedMidisRef = useRef(pressedMidis);
  pressedMidisRef.current = pressedMidis;
  const hasMountedPressedRef = useRef(false);

  useEffect(() => {
    if (!hasMountedPressedRef.current) {
      hasMountedPressedRef.current = true;
      if (pressedMidis.size === 0) return;
    }
    onPressedMidisChangeRef.current?.(Array.from(pressedMidis).sort((a, b) => a - b));
  }, [pressedMidis]);

  useEffect(() => {
    return () => {
      if (pressedMidisRef.current.size > 0) {
        onPressedMidisChangeRef.current?.([]);
      }
    };
  }, []);

  const layout = useMemo(() => buildKeyboardLayout(minMidi, maxMidi), [minMidi, maxMidi]);
  const whiteKeys = useMemo(() => layout.filter((k) => !k.isBlack), [layout]);
  const blackKeys = useMemo(() => layout.filter((k) => k.isBlack), [layout]);
  const isDense49 = whiteKeys.length >= 24;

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
  const heardSet = useMemo(() => {
    const set = new Set<number>(heardMidis);
    if (heardMidi !== null) set.add(heardMidi);
    return set;
  }, [heardMidi, heardMidis]);

  const wrongSet = useMemo(
    () =>
      computeVisualWrongMidis({
        wrongMidi,
        wrongMidis,
        targetMidis: targetNotes.map((n) => n.midi),
        heardMidis: Array.from(heardSet),
        hitMidis,
        sustainedHitMidis,
        octaveLenient
      }),
    [wrongMidi, wrongMidis, targetNotes, heardSet, hitMidis, sustainedHitMidis, octaveLenient]
  );

  // Show edge hint if Oli plays a key on her real piano outside the visible keyboard range
  const allExternalMidis = useMemo(() => {
    const list: number[] = [];
    for (const m of wrongSet) list.push(m);
    for (const m of heardSet) list.push(m);
    return list;
  }, [wrongSet, heardSet]);

  const outOfRangeLow = allExternalMidis.find((m) => m < minMidi) ?? null;
  const outOfRangeHigh = allExternalMidis.find((m) => m > maxMidi) ?? null;

  const handleDown = (midi: number, e: React.PointerEvent) => {
    e.preventDefault();
    setPressedMidis((prev) => {
      if (prev.has(midi)) return prev;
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

      {/* Out-of-range real piano indicators (when Oli plays an octave outside visible range) */}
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
        style={{
          backgroundColor: 'var(--piano-felt)',
          boxShadow: kassiaIceFire
            ? 'inset 0 -1px 0 rgba(224, 242, 254, 0.55), 0 1px 6px rgba(148, 163, 184, 0.35)'
            : undefined
        }}
      />

      {/* Keybed */}
      <div
        className={`relative w-full ${heightClass} rounded-b-2xl bg-[#f5effc] overflow-visible`}
      >
        {/* White keys */}
        {whiteKeys.map((k, idx) => {
          const target = targetMap.get(k.midi);
          const isHeard = heardSet.has(k.midi);
          const isHit = hitSet.has(k.midi);
          const isDemo = demoSet.has(k.midi);
          const isSpotlight = spotlightSet.has(k.midi);
          const isWrong = wrongSet.has(k.midi);
          const isPressed = pressedMidis.has(k.midi);
          const isKeyDown = isPressed || isDemo || isHit || isWrong || isHeard;
          const isIceActive = kassiaIceFire && !isWrong && (isPressed || isDemo || isHit || isHeard);
          const isIceIntense = isIceActive && (isHit || isDemo || isPressed);
          const isC = k.midi % 12 === 0;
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
              background: 'linear-gradient(180deg, #a7f3d0 0%, #34d399 45%, #059669 100%)'
            };
            extraKeyClass = isIceActive
              ? 'ring-2 ring-emerald-300 z-10'
              : 'ring-2 ring-emerald-300 shadow-[0_0_16px_rgba(16,185,129,0.55)] z-10';
          } else if (isWrong) {
            bgStyle = {
              ...bgStyle,
              background: 'linear-gradient(180deg, #fecdd3 0%, #fb7185 38%, #e11d48 100%)'
            };
            extraKeyClass = 'ring-2 ring-rose-500 shadow-[0_0_18px_rgba(244,63,94,0.65)] z-10';
          } else if (isDemo) {
            bgStyle = {
              ...bgStyle,
              background: 'linear-gradient(180deg, #fdf4ff 0%, #f0abfc 52%, #d946ef 100%)'
            };
            if (isIceActive) {
              extraKeyClass = 'z-10';
            }
          } else if (target) {
            bgStyle = {
              ...bgStyle,
              background: colorizeNotes
                ? `linear-gradient(180deg, #ffffff 0%, ${noteColor.light} 46%, ${noteColor.hex} 100%)`
                : 'linear-gradient(180deg, #ffffff 0%, #e9d5ff 46%, #a855f7 100%)'
            };
            if (isHeard) {
              extraKeyClass = 'ring-2 ring-amber-300 z-10';
            } else if (isIceActive) {
              extraKeyClass = 'z-10';
            }
          } else if (isHeard) {
            bgStyle = {
              ...bgStyle,
              background: 'linear-gradient(180deg, #fef3c7 0%, #fbbf24 46%, #d97706 100%)'
            };
            extraKeyClass = isIceActive
              ? 'ring-2 ring-amber-400 z-10'
              : 'ring-2 ring-amber-400 shadow-[0_0_14px_rgba(245,158,11,0.55)] z-10';
          } else if (isPressed) {
            bgStyle = {
              ...bgStyle,
              background: kassiaIceFire
                ? 'linear-gradient(180deg, #ffffff 0%, #e0f2fe 24%, #e2e8f0 64%, #cbd5e1 100%)'
                : 'linear-gradient(180deg, #faf5ff 0%, #e9d5ff 100%)'
            };
            if (isIceActive) {
              extraKeyClass = 'z-10';
            }
          }

          const whiteIceGlowClass = isIceActive
            ? isHit
              ? 'kassia-key-ice-glow-hit'
              : isIceIntense
                ? 'kassia-key-ice-glow-intense'
                : 'kassia-key-ice-glow'
            : '';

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
              className={`kassia-key-transition absolute top-0 bottom-0 border-r border-purple-200/90 ${
                isC && idx > 0 ? 'border-l border-l-purple-400/55' : ''
              } rounded-b-xl sm:rounded-b-2xl flex flex-col items-center justify-end pb-1.5 sm:pb-2 overflow-visible ${extraKeyClass} ${whiteIceGlowClass} ${
                isKeyDown
                  ? isIceActive
                    ? `translate-y-[4px] ${isIceIntense ? 'brightness-[1.03]' : ''}`
                    : 'translate-y-[4px] shadow-inner'
                  : 'shadow-[inset_0_-5px_0_rgba(147,51,234,0.12)]'
              } ${isSpotlight && !target ? 'ring-2 ring-inset ring-amber-400/90' : ''}`}
            >
              {/* Kassia grey-ice fire top-edge contact sheen + downward glacial wash */}
              {kassiaIceFire && (
                <span
                  aria-hidden="true"
                  className={`kassia-key-sheen pointer-events-none absolute inset-0 rounded-b-xl sm:rounded-b-2xl overflow-hidden ${
                    isIceActive ? 'opacity-100 scale-y-100' : 'opacity-0 scale-y-75'
                  }`}
                >
                  <span
                    className="absolute top-0 inset-x-0 block"
                    style={{
                      height: isIceIntense ? '4px' : '3px',
                      background:
                        'linear-gradient(90deg, rgba(186, 230, 253, 0.85) 0%, #ffffff 28%, #e0f2fe 50%, #ffffff 72%, rgba(186, 230, 253, 0.85) 100%)',
                      boxShadow: isIceIntense
                        ? '0 2px 12px rgba(224, 242, 254, 0.95), 0 0 8px rgba(255, 255, 255, 0.9)'
                        : '0 1px 8px rgba(224, 242, 254, 0.78)'
                    }}
                  />
                  <span
                    className="absolute top-0 inset-x-0 block"
                    style={{
                      height: isIceIntense ? '62%' : '50%',
                      background: isHit
                        ? 'linear-gradient(180deg, rgba(255, 255, 255, 0.76) 0%, rgba(224, 242, 254, 0.44) 24%, rgba(186, 230, 253, 0.18) 58%, rgba(148, 163, 184, 0) 100%)'
                        : isIceIntense
                          ? 'linear-gradient(180deg, rgba(255, 255, 255, 0.88) 0%, rgba(224, 242, 254, 0.56) 26%, rgba(148, 163, 184, 0.22) 64%, rgba(148, 163, 184, 0) 100%)'
                          : 'linear-gradient(180deg, rgba(255, 255, 255, 0.7) 0%, rgba(224, 242, 254, 0.36) 28%, rgba(148, 163, 184, 0.14) 64%, rgba(148, 163, 184, 0) 100%)'
                    }}
                  />
                </span>
              )}

              {/* Key sparkle particles on hit */}
              {sparkleTrigger > 0 && (
                <KeySparkles effectId={keyEffectId} triggerKey={sparkleTrigger} />
              )}

              {/* Wrong note unmistakable top coral marker + key badge (Simply Piano style) */}
              {isWrong && !isHit && (
                <>
                  <span
                    className="pointer-events-none absolute -top-2.5 left-1/2 -translate-x-1/2 w-3 h-3 rounded-full bg-rose-500 border-2 border-white shadow-md z-30"
                    aria-hidden="true"
                  />
                  <span
                    className={`relative z-[1] mb-1 rounded-full bg-rose-700 text-white font-display font-bold shadow-md border border-white leading-none ${
                      isDense49 ? 'px-1 py-0.5 text-[9px] sm:text-[10px]' : 'px-1.5 py-0.5 text-[10px] sm:text-xs'
                    }`}
                    title={`Tocaste ${midiToSolfege(k.midi, true)}`}
                  >
                    {isDense49 ? '♪' : `♪ ${midiToSolfege(k.midi)}`}
                  </span>
                </>
              )}

              {/* Target pulsing finger badge */}
              {target && !isWrong && (
                <div className="relative z-[1] mb-1 flex flex-col items-center animate-pulse-soft">
                  {showFingerNumbers && target.finger && (
                    <span
                      className={`rounded-full text-white font-display font-bold flex items-center justify-center shadow-md border-2 border-white ${
                        isDense49
                          ? 'w-5 h-5 sm:w-7 sm:h-7 text-[11px] sm:text-sm'
                          : 'w-7 h-7 sm:w-9 sm:h-9 text-sm sm:text-lg'
                      }`}
                      style={{ backgroundColor: colorizeNotes ? noteColor.hex : '#9333ea' }}
                    >
                      {target.finger}
                    </span>
                  )}
                </div>
              )}

              {/* Spotlight anchor dot */}
              {isSpotlight && !target && !isDemo && (
                <span className="relative z-[1] mb-1 w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-amber-400 ring-4 ring-amber-300/40 animate-pulse" />
              )}

              {/* Live microphone detected indicator (free play / non-targetless mode) */}
              {isHeard && !target && !isWrong && !isHit && (
                <span
                  className={`relative z-[1] mb-1 rounded-full bg-amber-500 text-white font-display font-bold shadow-md border border-white leading-none ${
                    isDense49 ? 'px-1 py-0.5 text-[9px]' : 'px-1.5 py-0.5 text-[10px] sm:text-xs'
                  }`}
                  title={`Nota escuchada: ${midiToSolfege(k.midi, true)}`}
                >
                  ♪
                </span>
              )}

              {/* Middle C paw marker */}
              {isMiddleC && showNoteNames && (
                <span
                  className={`relative z-[1] mb-0.5 rounded-full bg-pink-100 text-pink-700 font-display font-bold tracking-tight border border-pink-300 flex items-center gap-0.5 shadow-sm ${
                    isDense49 ? 'px-1 py-0.5 text-[8px] sm:text-[9px]' : 'px-1.5 py-0.5 text-[9px] sm:text-[10px]'
                  }`}
                  title="Do Central (Do4)"
                >
                  <MiniPawIcon className="w-2 h-2 sm:w-2.5 sm:h-2.5 text-pink-500 shrink-0" />
                  <span>{isDense49 ? '4' : 'Do4'}</span>
                </span>
              )}

              {/* Note label */}
              {showNoteNames && (
                <span
                  className={`relative z-[1] font-display font-bold leading-none ${
                    isDense49 ? 'text-[9px] sm:text-[11px]' : 'text-xs sm:text-sm'
                  } ${
                    isWrong || isHit
                      ? 'text-white drop-shadow-sm'
                      : target
                        ? 'text-[#2b1047]'
                        : isHeard
                          ? 'text-amber-950'
                          : isMiddleC
                            ? 'text-pink-700'
                            : isPressed && kassiaIceFire
                              ? 'text-slate-700'
                              : 'text-[#6e4f8c]'
                  }`}
                >
                  {midiToSolfege(k.midi)}
                  {isC && !isMiddleC && (
                    <span className="text-[8px] sm:text-[9px] opacity-80">{midiToOctave(k.midi)}</span>
                  )}
                </span>
              )}
            </button>
          );
        })}

        {/* Black keys (rich dark plum for sweet high contrast) */}
        {blackKeys.map((k) => {
          const target = targetMap.get(k.midi);
          const isHeard = heardSet.has(k.midi);
          const isHit = hitSet.has(k.midi);
          const isDemo = demoSet.has(k.midi);
          const isSpotlight = spotlightSet.has(k.midi);
          const isWrong = wrongSet.has(k.midi);
          const isPressed = pressedMidis.has(k.midi);
          const isKeyDown = isPressed || isDemo || isHit || isWrong || isHeard;
          const isIceActive = kassiaIceFire && !isWrong && (isPressed || isDemo || isHit || isHeard);
          const isIceIntense = isIceActive && (isHit || isDemo || isPressed);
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
              background: kassiaIceFire
                ? 'linear-gradient(180deg, #64748b 0%, #475569 38%, #334155 74%, #1e293b 100%)'
                : 'linear-gradient(180deg, #a855f7 0%, #6b21a8 100%)'
            };
            keyClass = 'text-white';
          }

          const blackIceGlowClass = isIceActive
            ? isHit
              ? 'kassia-black-key-ice-glow-hit'
              : isIceIntense
                ? 'kassia-black-key-ice-glow-intense'
                : 'kassia-black-key-ice-glow'
            : '';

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
              className={`kassia-key-transition absolute top-0 ${
                isIceActive ? 'z-[25]' : 'z-20'
              } rounded-b-lg sm:rounded-b-xl border-x border-b ${
                isIceActive ? 'border-slate-300/75' : 'border-[#24103d]'
              } ${
                isIceActive ? blackIceGlowClass : 'shadow-lg'
              } flex flex-col items-center justify-end pb-1 sm:pb-1.5 overflow-visible ${keyClass} ${
                isKeyDown
                  ? isIceIntense
                    ? 'translate-y-[3px] brightness-[1.06]'
                    : 'translate-y-[3px]'
                  : 'shadow-[inset_0_-3px_0_rgba(255,255,255,0.14)]'
              }`}
            >
              {/* Kassia grey-ice fire crisp silver rim highlight & downward wash on dark-plum black key */}
              {kassiaIceFire && (
                <span
                  aria-hidden="true"
                  className={`kassia-key-sheen pointer-events-none absolute inset-0 rounded-b-lg sm:rounded-b-xl overflow-hidden ${
                    isIceActive ? 'opacity-100 scale-y-100' : 'opacity-0 scale-y-75'
                  }`}
                >
                  <span
                    className="absolute top-0 inset-x-0 block"
                    style={{
                      height: isIceIntense ? '3.5px' : '2.5px',
                      background:
                        'linear-gradient(90deg, rgba(203, 213, 225, 0.9) 0%, #ffffff 35%, #e0f2fe 50%, #ffffff 65%, rgba(203, 213, 225, 0.9) 100%)',
                      boxShadow: isIceIntense
                        ? '0 2px 10px rgba(224, 242, 254, 0.98), 0 0 6px rgba(255, 255, 255, 0.95)'
                        : '0 1px 7px rgba(224, 242, 254, 0.8)'
                    }}
                  />
                  <span
                    className="absolute top-0 inset-x-0 block"
                    style={{
                      height: isIceIntense ? '68%' : '56%',
                      background: isIceIntense
                        ? 'linear-gradient(180deg, rgba(248, 250, 252, 0.62) 0%, rgba(186, 230, 253, 0.34) 28%, rgba(148, 163, 184, 0.14) 65%, rgba(148, 163, 184, 0) 100%)'
                        : 'linear-gradient(180deg, rgba(248, 250, 252, 0.45) 0%, rgba(186, 230, 253, 0.24) 30%, rgba(148, 163, 184, 0.1) 66%, rgba(148, 163, 184, 0) 100%)'
                    }}
                  />
                </span>
              )}

              {sparkleTrigger > 0 && (
                <KeySparkles effectId={keyEffectId} triggerKey={sparkleTrigger} />
              )}
              {isWrong && !isHit && (
                <>
                  <span
                    className="pointer-events-none absolute -top-2.5 left-1/2 -translate-x-1/2 w-2.5 h-2.5 rounded-full bg-rose-500 border-2 border-white shadow-md z-30"
                    aria-hidden="true"
                  />
                  <span className="relative z-[1] mb-0.5 px-1 py-0.5 rounded-full bg-white text-rose-600 font-display font-bold text-[8px] leading-none shadow">
                    ♪
                  </span>
                </>
              )}
              {!isWrong && isHeard && !target && !isHit && (
                <span className="relative z-[1] mb-0.5 px-1 py-0.5 rounded-full bg-white/90 text-amber-900 font-display font-bold text-[8px] leading-none shadow">
                  ♪
                </span>
              )}
              {target && !isWrong && showFingerNumbers && target.finger && (
                <span
                  className={`relative z-[1] mb-0.5 rounded-full bg-white text-[#3b1d5e] font-display font-bold flex items-center justify-center shadow ${
                    isDense49 ? 'w-4 h-4 sm:w-6 sm:h-6 text-[10px] sm:text-xs' : 'w-6 h-6 sm:w-7 sm:h-7 text-xs sm:text-sm'
                  }`}
                >
                  {target.finger}
                </span>
              )}
              {showNoteNames && !hideBlackKeyNames && !isDense49 && (
                <span className="relative z-[1] font-display text-[10px] font-bold leading-none opacity-95">
                  {midiToSolfege(k.midi)}
                </span>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
});
