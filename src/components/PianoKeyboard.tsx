import React, { useMemo, useState } from 'react';
import { buildKeyboardLayout } from '../music/keyboardLayout';
import { getNoteColor, midiToOctave, midiToSolfege } from '../music/noteUtils';
import { SongNote } from '../types/music';

interface PianoKeyboardProps {
  minMidi: number;
  maxMidi: number;
  targetNotes?: SongNote[];
  heardMidi?: number | null;
  hitMidis?: number[];
  showNoteNames?: boolean;
  showFingerNumbers?: boolean;
  colorizeNotes?: boolean;
  onKeyPress?: (midi: number) => void;
  heightClass?: string;
}

export const PianoKeyboard: React.FC<PianoKeyboardProps> = ({
  minMidi,
  maxMidi,
  targetNotes = [],
  heardMidi = null,
  hitMidis = [],
  showNoteNames = true,
  showFingerNumbers = true,
  colorizeNotes = true,
  onKeyPress,
  heightClass = 'h-40 sm:h-44 lg:h-48'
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
      className={`relative w-full ${heightClass} no-select bg-slate-900 rounded-b-2xl rounded-t-lg border-t-4 border-slate-700 shadow-2xl overflow-hidden`}
      style={{ touchAction: 'none' }}
    >
      {/* White keys */}
      {whiteKeys.map((k) => {
        const target = targetMap.get(k.midi);
        const isHeard = heardMidi === k.midi;
        const isHit = hitSet.has(k.midi);
        const isPressed = pressedMidis.has(k.midi);
        const isMiddleC = k.midi === 60;
        const noteColor = getNoteColor(k.midi);

        let bgStyle: React.CSSProperties = {
          left: `${k.leftPct}%`,
          width: `${k.widthPct}%`
        };

        let keyBgClass = 'bg-gradient-to-b from-white via-slate-50 to-slate-100';
        if (isHit) {
          keyBgClass = 'bg-gradient-to-b from-emerald-200 to-emerald-400';
        } else if (target) {
          bgStyle = {
            ...bgStyle,
            background: colorizeNotes
              ? `linear-gradient(180deg, #ffffff 0%, ${noteColor.light} 48%, ${noteColor.hex} 100%)`
              : 'linear-gradient(180deg, #ffffff 0%, #bae6fd 45%, #38bdf8 100%)'
          };
        } else if (isHeard) {
          keyBgClass = 'bg-gradient-to-b from-amber-100 to-amber-300';
        } else if (isPressed) {
          keyBgClass = 'bg-gradient-to-b from-sky-100 to-sky-200';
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
            className={`absolute top-0 bottom-0 border-r border-slate-300/90 rounded-b-xl flex flex-col items-center justify-end pb-2 transition-transform duration-75 ${keyBgClass} ${
              isPressed ? 'translate-y-[2px] shadow-inner' : 'shadow-[inset_0_-4px_6px_rgba(15,23,42,0.08)]'
            }`}
          >
            {/* Target pulsing halo & finger badge */}
            {target && (
              <div className="mb-1 flex flex-col items-center animate-pulse-soft">
                {showFingerNumbers && target.finger && (
                  <span
                    className="w-7 h-7 sm:w-8 sm:h-8 rounded-full text-white font-black text-sm sm:text-base flex items-center justify-center shadow-lg border-2 border-white"
                    style={{ backgroundColor: colorizeNotes ? noteColor.hex : '#0284c7' }}
                  >
                    {target.finger}
                  </span>
                )}
              </div>
            )}

            {/* Live microphone detected indicator */}
            {isHeard && !target && (
              <span className="mb-1 px-1.5 py-0.5 rounded-full bg-amber-500 text-white text-[10px] font-bold shadow">
                🎙️
              </span>
            )}

            {/* Middle C marker */}
            {isMiddleC && (
              <span
                className="mb-0.5 px-1.5 py-0.5 rounded-full bg-rose-500/15 text-rose-600 text-[9px] font-extrabold tracking-tight border border-rose-300"
                title="Do Central"
              >
                Do4
              </span>
            )}

            {/* Note label */}
            {showNoteNames && (
              <span
                className={`text-xs sm:text-sm font-extrabold leading-none ${
                  target
                    ? 'text-slate-900'
                    : isMiddleC
                      ? 'text-rose-600'
                      : 'text-slate-500'
                }`}
              >
                {midiToSolfege(k.midi)}
                {k.midi % 12 === 0 && !isMiddleC && (
                  <span className="text-[10px] opacity-70">{midiToOctave(k.midi)}</span>
                )}
              </span>
            )}
          </button>
        );
      })}

      {/* Black keys */}
      {blackKeys.map((k) => {
        const target = targetMap.get(k.midi);
        const isHeard = heardMidi === k.midi;
        const isHit = hitSet.has(k.midi);
        const isPressed = pressedMidis.has(k.midi);
        const noteColor = getNoteColor(k.midi);

        let bgStyle: React.CSSProperties = {
          left: `${k.leftPct}%`,
          width: `${k.widthPct}%`,
          height: '60%'
        };

        let keyClass = 'bg-gradient-to-b from-slate-800 via-slate-900 to-black text-slate-200';
        if (isHit) {
          keyClass = 'bg-gradient-to-b from-emerald-400 to-emerald-600 text-white';
        } else if (target) {
          bgStyle = {
            ...bgStyle,
            background: colorizeNotes
              ? `linear-gradient(180deg, ${noteColor.hex} 0%, #1e1b4b 100%)`
              : 'linear-gradient(180deg, #38bdf8 0%, #0369a1 100%)'
          };
          keyClass = 'text-white ring-2 ring-white/80';
        } else if (isHeard) {
          keyClass = 'bg-gradient-to-b from-amber-400 to-amber-600 text-slate-950';
        } else if (isPressed) {
          keyClass = 'bg-gradient-to-b from-sky-500 to-sky-700 text-white';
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
            className={`absolute top-0 z-20 rounded-b-lg border-x border-b border-slate-950 shadow-xl flex flex-col items-center justify-end pb-1.5 transition-transform duration-75 ${keyClass} ${
              isPressed ? 'translate-y-[2px]' : ''
            }`}
          >
            {target && showFingerNumbers && target.finger && (
              <span className="mb-1 w-6 h-6 rounded-full bg-white text-slate-900 font-black text-xs flex items-center justify-center shadow">
                {target.finger}
              </span>
            )}
            {showNoteNames && (
              <span className="text-[10px] font-bold leading-none opacity-90">
                {midiToSolfege(k.midi)}
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
};
