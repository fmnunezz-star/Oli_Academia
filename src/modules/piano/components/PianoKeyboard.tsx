import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { buildKeyboardLayout, hitTestKeyboardMidi } from '../music/keyboardLayout';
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

const EMPTY_SET: Set<number> = new Set();

const MiniPawIcon: React.FC<{ className?: string }> = React.memo(({ className = 'w-3 h-3' }) => (
  <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
    <ellipse cx="12" cy="15.5" rx="5.2" ry="4.2" />
    <circle cx="6.8" cy="10.2" r="2.2" />
    <circle cx="10.3" cy="8" r="2.2" />
    <circle cx="13.7" cy="8" r="2.2" />
    <circle cx="17.2" cy="10.2" r="2.2" />
  </svg>
));

interface WhitePianoKeyProps {
  midi: number;
  leftPct: number;
  widthPct: number;
  showOctaveDivider: boolean;
  isC: boolean;
  isMiddleC: boolean;
  isTarget: boolean;
  targetFinger?: number;
  isHeard: boolean;
  isHit: boolean;
  isDemo: boolean;
  isSpotlight: boolean;
  isWrong: boolean;
  isPressed: boolean;
  isDense49: boolean;
  showNoteNames: boolean;
  showFingerNumbers: boolean;
  colorizeNotes: boolean;
  kassiaIceFire: boolean;
  keyEffectId: KeyEffectId;
  sparkleTrigger: number;
  onKeyDown: (midi: number, e: React.PointerEvent) => void;
  onKeyboardActivate: (midi: number) => void;
  onKeyboardDeactivate: (midi: number) => void;
}

const WhitePianoKey: React.FC<WhitePianoKeyProps> = React.memo(({
  midi,
  leftPct,
  widthPct,
  showOctaveDivider,
  isC,
  isMiddleC,
  isTarget,
  targetFinger,
  isHeard,
  isHit,
  isDemo,
  isSpotlight,
  isWrong,
  isPressed,
  isDense49,
  showNoteNames,
  showFingerNumbers,
  colorizeNotes,
  kassiaIceFire,
  keyEffectId,
  sparkleTrigger,
  onKeyDown,
  onKeyboardActivate,
  onKeyboardDeactivate
}) => {
  const isKeyDown = isPressed || isDemo || isHit || isWrong || isHeard;
  const isIceActive = kassiaIceFire && !isWrong && (isPressed || isDemo || isHit || isHeard);
  const isIceIntense = isIceActive && (isHit || isDemo || isPressed);
  const noteColor = getNoteColor(midi);

  let background = 'linear-gradient(180deg, #ffffff 0%, #fffbff 72%, #f4ecfc 100%)';
  let extraKeyClass = '';
  if (isHit) {
    background = 'linear-gradient(180deg, #a7f3d0 0%, #34d399 45%, #059669 100%)';
    extraKeyClass = isIceActive
      ? 'ring-2 ring-emerald-300 z-10'
      : 'ring-2 ring-emerald-300 shadow-[0_0_16px_rgba(16,185,129,0.55)] z-10';
  } else if (isWrong) {
    background = 'linear-gradient(180deg, #fecdd3 0%, #fb7185 38%, #e11d48 100%)';
    extraKeyClass = 'ring-2 ring-rose-500 shadow-[0_0_18px_rgba(244,63,94,0.65)] z-10';
  } else if (isDemo) {
    background = 'linear-gradient(180deg, #fdf4ff 0%, #f0abfc 52%, #d946ef 100%)';
    if (isIceActive) {
      extraKeyClass = 'z-10';
    }
  } else if (isTarget) {
    background = colorizeNotes
      ? `linear-gradient(180deg, #ffffff 0%, ${noteColor.light} 46%, ${noteColor.hex} 100%)`
      : 'linear-gradient(180deg, #ffffff 0%, #e9d5ff 46%, #a855f7 100%)';
    if (isHeard) {
      extraKeyClass = 'ring-2 ring-amber-300 z-10';
    } else if (isIceActive) {
      extraKeyClass = 'z-10';
    }
  } else if (isHeard) {
    background = 'linear-gradient(180deg, #fef3c7 0%, #fbbf24 46%, #d97706 100%)';
    extraKeyClass = isIceActive
      ? 'ring-2 ring-amber-400 z-10'
      : 'ring-2 ring-amber-400 shadow-[0_0_14px_rgba(245,158,11,0.55)] z-10';
  } else if (isPressed) {
    background = kassiaIceFire
      ? 'linear-gradient(180deg, #ffffff 0%, #e0f2fe 24%, #e2e8f0 64%, #cbd5e1 100%)'
      : 'linear-gradient(180deg, #faf5ff 0%, #e9d5ff 100%)';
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
      type="button"
      aria-label={`Tecla ${midiToSolfege(midi, true)}`}
      onPointerDown={(e) => onKeyDown(midi, e)}
      onKeyDown={(e) => {
        if ((e.key === 'Enter' || e.key === ' ') && !e.repeat) {
          e.preventDefault();
          onKeyboardActivate(midi);
        }
      }}
      onKeyUp={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          onKeyboardDeactivate(midi);
        }
      }}
      onBlur={() => onKeyboardDeactivate(midi)}
      style={{
        left: `${leftPct}%`,
        width: `${widthPct}%`,
        background
      }}
      className={`kassia-key-transition absolute top-0 bottom-0 border-r border-purple-200/90 ${
        showOctaveDivider ? 'border-l border-l-purple-400/55' : ''
      } rounded-b-xl sm:rounded-b-2xl flex flex-col items-center justify-end pb-1.5 sm:pb-2 overflow-visible ${extraKeyClass} ${whiteIceGlowClass} ${
        isKeyDown
          ? isIceActive
            ? `translate-y-[4px] ${isIceIntense ? 'brightness-[1.03]' : ''}`
            : 'translate-y-[4px] shadow-inner'
          : 'shadow-[inset_0_-5px_0_rgba(147,51,234,0.12)]'
      } ${isSpotlight && !isTarget ? 'ring-2 ring-inset ring-amber-400/90' : ''}`}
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
            className={`pointer-events-none relative z-[1] mb-1 rounded-full bg-rose-700 text-white font-display font-bold shadow-md border border-white leading-none ${
              isDense49 ? 'px-1 py-0.5 text-[9px] sm:text-[10px]' : 'px-1.5 py-0.5 text-[10px] sm:text-xs'
            }`}
            title={`Tocaste ${midiToSolfege(midi, true)}`}
          >
            {isDense49 ? '♪' : `♪ ${midiToSolfege(midi)}`}
          </span>
        </>
      )}

      {/* Target finger badge (skip continuous pulse when already lit by hit/demo) */}
      {isTarget && !isWrong && (
        <div
          className={`pointer-events-none relative z-[1] mb-1 flex flex-col items-center ${
            isHit || isDemo ? '' : 'animate-pulse-soft'
          }`}
        >
          {showFingerNumbers && targetFinger && (
            <span
              className={`rounded-full text-white font-display font-bold flex items-center justify-center shadow-md border-2 border-white ${
                isDense49
                  ? 'w-5 h-5 sm:w-7 sm:h-7 text-[11px] sm:text-sm'
                  : 'w-7 h-7 sm:w-9 sm:h-9 text-sm sm:text-lg'
              }`}
              style={{ backgroundColor: colorizeNotes ? noteColor.hex : '#9333ea' }}
            >
              {targetFinger}
            </span>
          )}
        </div>
      )}

      {/* Spotlight anchor dot */}
      {isSpotlight && !isTarget && !isDemo && (
        <span className="pointer-events-none relative z-[1] mb-1 w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-amber-400 ring-4 ring-amber-300/40 animate-pulse" />
      )}

      {/* Live microphone detected indicator (free play / non-targetless mode) */}
      {isHeard && !isTarget && !isWrong && !isHit && (
        <span
          className={`pointer-events-none relative z-[1] mb-1 rounded-full bg-amber-500 text-white font-display font-bold shadow-md border border-white leading-none ${
            isDense49 ? 'px-1 py-0.5 text-[9px]' : 'px-1.5 py-0.5 text-[10px] sm:text-xs'
          }`}
          title={`Nota escuchada: ${midiToSolfege(midi, true)}`}
        >
          ♪
        </span>
      )}

      {/* Middle C paw marker */}
      {isMiddleC && showNoteNames && (
        <span
          className={`pointer-events-none relative z-[1] mb-0.5 rounded-full bg-pink-100 text-pink-700 font-display font-bold tracking-tight border border-pink-300 flex items-center gap-0.5 shadow-sm ${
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
          className={`pointer-events-none relative z-[1] font-display font-bold leading-none ${
            isDense49 ? 'text-[9px] sm:text-[11px]' : 'text-xs sm:text-sm'
          } ${
            isWrong || isHit
              ? 'text-white'
              : isTarget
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
          {midiToSolfege(midi)}
          {isC && !isMiddleC && (
            <span className="text-[8px] sm:text-[9px] opacity-80">{midiToOctave(midi)}</span>
          )}
        </span>
      )}
    </button>
  );
});

interface BlackPianoKeyProps {
  midi: number;
  leftPct: number;
  widthPct: number;
  isTarget: boolean;
  targetFinger?: number;
  isHeard: boolean;
  isHit: boolean;
  isDemo: boolean;
  isSpotlight: boolean;
  isWrong: boolean;
  isPressed: boolean;
  isDense49: boolean;
  showNoteNames: boolean;
  hideBlackKeyNames: boolean;
  showFingerNumbers: boolean;
  colorizeNotes: boolean;
  kassiaIceFire: boolean;
  keyEffectId: KeyEffectId;
  sparkleTrigger: number;
  onKeyDown: (midi: number, e: React.PointerEvent) => void;
  onKeyboardActivate: (midi: number) => void;
  onKeyboardDeactivate: (midi: number) => void;
}

const BlackPianoKey: React.FC<BlackPianoKeyProps> = React.memo(({
  midi,
  leftPct,
  widthPct,
  isTarget,
  targetFinger,
  isHeard,
  isHit,
  isDemo,
  isSpotlight,
  isWrong,
  isPressed,
  isDense49,
  showNoteNames,
  hideBlackKeyNames,
  showFingerNumbers,
  colorizeNotes,
  kassiaIceFire,
  keyEffectId,
  sparkleTrigger,
  onKeyDown,
  onKeyboardActivate,
  onKeyboardDeactivate
}) => {
  const isKeyDown = isPressed || isDemo || isHit || isWrong || isHeard;
  const isIceActive = kassiaIceFire && !isWrong && (isPressed || isDemo || isHit || isHeard);
  const isIceIntense = isIceActive && (isHit || isDemo || isPressed);
  const noteColor = getNoteColor(midi);

  let background = 'linear-gradient(180deg, #4f257a 0%, #3b1d5e 62%, #24103d 100%)';
  let keyClass = 'text-purple-100';
  if (isHit) {
    background = 'linear-gradient(180deg, #34d399 0%, #059669 100%)';
    keyClass = 'text-white ring-2 ring-emerald-200';
  } else if (isWrong) {
    background = 'linear-gradient(180deg, #fb7185 0%, #e11d48 100%)';
    keyClass = 'text-white ring-2 ring-white';
  } else if (isDemo) {
    background = 'linear-gradient(180deg, #f0abfc 0%, #c026d3 100%)';
    keyClass = 'text-white ring-2 ring-white';
  } else if (isTarget) {
    background = colorizeNotes
      ? `linear-gradient(180deg, ${noteColor.hex} 0%, #3b1d5e 100%)`
      : 'linear-gradient(180deg, #c084fc 0%, #6b21a8 100%)';
    keyClass = 'text-white ring-2 ring-white/90';
  } else if (isSpotlight) {
    background = 'linear-gradient(180deg, #f59e0b 0%, #b45309 68%, #78350f 100%)';
    keyClass = 'text-amber-50 ring-2 ring-amber-300 animate-pulse-soft';
  } else if (isHeard) {
    background = 'linear-gradient(180deg, #fcd34d 0%, #d97706 100%)';
    keyClass = 'text-amber-950 ring-2 ring-amber-200';
  } else if (isPressed) {
    background = kassiaIceFire
      ? 'linear-gradient(180deg, #64748b 0%, #475569 38%, #334155 74%, #1e293b 100%)'
      : 'linear-gradient(180deg, #a855f7 0%, #6b21a8 100%)';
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
      type="button"
      aria-label={`Tecla ${midiToSolfege(midi, true)}`}
      onPointerDown={(e) => onKeyDown(midi, e)}
      onKeyDown={(e) => {
        if ((e.key === 'Enter' || e.key === ' ') && !e.repeat) {
          e.preventDefault();
          onKeyboardActivate(midi);
        }
      }}
      onKeyUp={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          onKeyboardDeactivate(midi);
        }
      }}
      onBlur={() => onKeyboardDeactivate(midi)}
      style={{
        left: `${leftPct}%`,
        width: `${widthPct}%`,
        height: '60%',
        background
      }}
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
          <span className="pointer-events-none relative z-[1] mb-0.5 px-1 py-0.5 rounded-full bg-white text-rose-600 font-display font-bold text-[8px] leading-none shadow">
            ♪
          </span>
        </>
      )}
      {!isWrong && isHeard && !isTarget && !isHit && (
        <span className="pointer-events-none relative z-[1] mb-0.5 px-1 py-0.5 rounded-full bg-white/90 text-amber-900 font-display font-bold text-[8px] leading-none shadow">
          ♪
        </span>
      )}
      {isTarget && !isWrong && showFingerNumbers && targetFinger && (
        <span
          className={`pointer-events-none relative z-[1] mb-0.5 rounded-full bg-white text-[#3b1d5e] font-display font-bold flex items-center justify-center shadow ${
            isDense49 ? 'w-4 h-4 sm:w-6 sm:h-6 text-[10px] sm:text-xs' : 'w-6 h-6 sm:w-7 sm:h-7 text-xs sm:text-sm'
          }`}
        >
          {targetFinger}
        </span>
      )}
      {showNoteNames && !hideBlackKeyNames && !isDense49 && (
        <span className="pointer-events-none relative z-[1] font-display text-[10px] font-bold leading-none opacity-95">
          {midiToSolfege(midi)}
        </span>
      )}
    </button>
  );
});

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
  const [pressedMidis, setPressedMidis] = useState<Set<number>>(EMPTY_SET);
  const onKeyPressRef = useRef(onKeyPress);
  onKeyPressRef.current = onKeyPress;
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

  const hitSet = useMemo(() => (hitMidis.length > 0 ? new Set(hitMidis) : EMPTY_SET), [hitMidis]);
  const demoSet = useMemo(() => (demoMidis.length > 0 ? new Set(demoMidis) : EMPTY_SET), [demoMidis]);
  const spotlightSet = useMemo(
    () => (spotlightMidis.length > 0 ? new Set(spotlightMidis) : EMPTY_SET),
    [spotlightMidis]
  );
  const heardSet = useMemo(() => {
    if (heardMidis.length === 0 && heardMidi === null) return EMPTY_SET;
    const set = new Set<number>(heardMidis);
    if (heardMidi !== null) set.add(heardMidi);
    return set;
  }, [heardMidi, heardMidis]);

  const wrongSet = useMemo(() => {
    if (wrongMidi === null && wrongMidis.length === 0 && heardSet.size === 0) {
      return EMPTY_SET;
    }
    return computeVisualWrongMidis({
      wrongMidi,
      wrongMidis,
      targetMidis: targetNotes.map((n) => n.midi),
      heardMidis: Array.from(heardSet),
      hitMidis,
      sustainedHitMidis,
      octaveLenient
    });
  }, [wrongMidi, wrongMidis, targetNotes, heardSet, hitMidis, sustainedHitMidis, octaveLenient]);

  // Show edge hint if Oli plays a key on her real piano outside the visible keyboard range
  const { outOfRangeLow, outOfRangeHigh } = useMemo(() => {
    if (wrongSet.size === 0 && heardSet.size === 0) {
      return { outOfRangeLow: null as number | null, outOfRangeHigh: null as number | null };
    }
    let low: number | null = null;
    let high: number | null = null;
    for (const m of wrongSet) {
      if (low === null && m < minMidi) low = m;
      if (high === null && m > maxMidi) high = m;
    }
    for (const m of heardSet) {
      if (low === null && m < minMidi) low = m;
      if (high === null && m > maxMidi) high = m;
    }
    return { outOfRangeLow: low, outOfRangeHigh: high };
  }, [wrongSet, heardSet, minMidi, maxMidi]);

  const keybedRef = useRef<HTMLDivElement | null>(null);
  const activePointersRef = useRef<Map<number, number>>(new Map());
  const keyboardHeldRef = useRef<Set<number>>(new Set());

  const syncPressedState = useCallback(() => {
    const next = new Set<number>();
    for (const midi of activePointersRef.current.values()) {
      if (midi >= 0) next.add(midi);
    }
    for (const midi of keyboardHeldRef.current) {
      next.add(midi);
    }
    setPressedMidis((prev) => {
      if (prev.size === next.size) {
        let same = true;
        for (const m of next) {
          if (!prev.has(m)) {
            same = false;
            break;
          }
        }
        if (same) return prev;
      }
      return next.size === 0 ? EMPTY_SET : next;
    });
  }, []);

  const releasePointer = useCallback(
    (pointerId: number) => {
      if (!activePointersRef.current.has(pointerId)) return;
      activePointersRef.current.delete(pointerId);
      syncPressedState();
    },
    [syncPressedState]
  );

  const releaseAllInputs = useCallback(() => {
    if (activePointersRef.current.size === 0 && keyboardHeldRef.current.size === 0) return;
    activePointersRef.current.clear();
    keyboardHeldRef.current.clear();
    setPressedMidis((prev) => (prev.size === 0 ? prev : EMPTY_SET));
  }, []);

  useEffect(() => {
    let changed = false;
    for (const [pid, midi] of Array.from(activePointersRef.current.entries())) {
      if (midi >= 0 && (midi < minMidi || midi > maxMidi)) {
        activePointersRef.current.set(pid, -1);
        changed = true;
      }
    }
    for (const midi of Array.from(keyboardHeldRef.current)) {
      if (midi < minMidi || midi > maxMidi) {
        keyboardHeldRef.current.delete(midi);
        changed = true;
      }
    }
    if (changed) {
      syncPressedState();
    }
  }, [minMidi, maxMidi, syncPressedState]);

  useEffect(() => {
    const onGlobalPointerEnd = (e: PointerEvent) => {
      releasePointer(e.pointerId);
    };
    const onWindowBlur = () => {
      releaseAllInputs();
    };
    const onVisibilityChange = () => {
      if (document.visibilityState !== 'visible') {
        releaseAllInputs();
      }
    };

    window.addEventListener('pointerup', onGlobalPointerEnd);
    window.addEventListener('pointercancel', onGlobalPointerEnd);
    window.addEventListener('blur', onWindowBlur);
    document.addEventListener('visibilitychange', onVisibilityChange);
    return () => {
      window.removeEventListener('pointerup', onGlobalPointerEnd);
      window.removeEventListener('pointercancel', onGlobalPointerEnd);
      window.removeEventListener('blur', onWindowBlur);
      document.removeEventListener('visibilitychange', onVisibilityChange);
    };
  }, [releaseAllInputs, releasePointer]);

  const handleDown = useCallback(
    (midi: number, e: React.PointerEvent) => {
      if (e.pointerType === 'mouse' && e.button !== 0) return;
      e.preventDefault();
      try {
        keybedRef.current?.setPointerCapture?.(e.pointerId);
      } catch {
        // Synthetic or non-capturable pointers fall back to bubbling + global pointerup
      }
      activePointersRef.current.set(e.pointerId, midi);
      syncPressedState();
      onKeyPressRef.current?.(midi);
    },
    [syncPressedState]
  );

  const handleKeybedPointerMove = useCallback(
    (e: React.PointerEvent<HTMLDivElement>) => {
      if (!activePointersRef.current.has(e.pointerId)) return;
      const el = keybedRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return;

      const relX = (e.clientX - rect.left) / rect.width;
      const relY = (e.clientY - rect.top) / rect.height;
      const hitMidi = hitTestKeyboardMidi(layout, relX, relY);
      const prevMidi = activePointersRef.current.get(e.pointerId) ?? -1;
      const nextMidi = hitMidi ?? -1;

      if (nextMidi === prevMidi) return;

      activePointersRef.current.set(e.pointerId, nextMidi);
      syncPressedState();
      if (nextMidi >= 0) {
        onKeyPressRef.current?.(nextMidi);
      }
    },
    [layout, syncPressedState]
  );

  const handleKeybedPointerEnd = useCallback(
    (e: React.PointerEvent<HTMLDivElement>) => {
      releasePointer(e.pointerId);
    },
    [releasePointer]
  );

  const handleKeyboardActivate = useCallback(
    (midi: number) => {
      if (!keyboardHeldRef.current.has(midi)) {
        keyboardHeldRef.current.add(midi);
        syncPressedState();
      }
      onKeyPressRef.current?.(midi);
    },
    [syncPressedState]
  );

  const handleKeyboardDeactivate = useCallback(
    (midi: number) => {
      if (!keyboardHeldRef.current.has(midi)) return;
      keyboardHeldRef.current.delete(midi);
      syncPressedState();
    },
    [syncPressedState]
  );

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
        ref={keybedRef}
        onPointerMove={handleKeybedPointerMove}
        onPointerUp={handleKeybedPointerEnd}
        onPointerCancel={handleKeybedPointerEnd}
        onLostPointerCapture={handleKeybedPointerEnd}
        className={`relative w-full ${heightClass} rounded-b-2xl bg-[#f5effc] overflow-visible`}
        style={{ contain: 'layout style' }}
      >
        {/* White keys */}
        {whiteKeys.map((k, idx) => {
          const target = targetMap.get(k.midi);
          return (
            <WhitePianoKey
              key={k.midi}
              midi={k.midi}
              leftPct={k.leftPct}
              widthPct={k.widthPct}
              showOctaveDivider={k.midi % 12 === 0 && idx > 0}
              isC={k.midi % 12 === 0}
              isMiddleC={k.midi === 60}
              isTarget={Boolean(target)}
              targetFinger={target?.finger}
              isHeard={heardSet.has(k.midi)}
              isHit={hitSet.has(k.midi)}
              isDemo={demoSet.has(k.midi)}
              isSpotlight={spotlightSet.has(k.midi)}
              isWrong={wrongSet.has(k.midi)}
              isPressed={pressedMidis.has(k.midi)}
              isDense49={isDense49}
              showNoteNames={showNoteNames}
              showFingerNumbers={showFingerNumbers}
              colorizeNotes={colorizeNotes}
              kassiaIceFire={kassiaIceFire}
              keyEffectId={keyEffectId}
              sparkleTrigger={sparkleNotes?.[k.midi] ?? 0}
              onKeyDown={handleDown}
              onKeyboardActivate={handleKeyboardActivate}
              onKeyboardDeactivate={handleKeyboardDeactivate}
            />
          );
        })}

        {/* Black keys (rich dark plum for sweet high contrast) */}
        {blackKeys.map((k) => {
          const target = targetMap.get(k.midi);
          return (
            <BlackPianoKey
              key={k.midi}
              midi={k.midi}
              leftPct={k.leftPct}
              widthPct={k.widthPct}
              isTarget={Boolean(target)}
              targetFinger={target?.finger}
              isHeard={heardSet.has(k.midi)}
              isHit={hitSet.has(k.midi)}
              isDemo={demoSet.has(k.midi)}
              isSpotlight={spotlightSet.has(k.midi)}
              isWrong={wrongSet.has(k.midi)}
              isPressed={pressedMidis.has(k.midi)}
              isDense49={isDense49}
              showNoteNames={showNoteNames}
              hideBlackKeyNames={hideBlackKeyNames}
              showFingerNumbers={showFingerNumbers}
              colorizeNotes={colorizeNotes}
              kassiaIceFire={kassiaIceFire}
              keyEffectId={keyEffectId}
              sparkleTrigger={sparkleNotes?.[k.midi] ?? 0}
              onKeyDown={handleDown}
              onKeyboardActivate={handleKeyboardActivate}
              onKeyboardDeactivate={handleKeyboardDeactivate}
            />
          );
        })}
      </div>
    </div>
  );
});
