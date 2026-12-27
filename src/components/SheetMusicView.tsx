import React from 'react';
import { ClefType, SongStep } from '../types/music';
import {
  getNoteColor,
  getStaffStep,
  isBlackKey,
  midiToSolfege
} from '../music/noteUtils';

interface SheetMusicViewProps {
  steps: SongStep[];
  clef: ClefType;
  timeSignature: [number, number];
  currentBeat: number;
  activeStepIndex: number;
  stepStatuses: Record<string, 'pending' | 'hit' | 'missed'>;
  showNoteNames: boolean;
  showFingerNumbers: boolean;
  colorizeNotes: boolean;
  heardMidi?: number | null;
  compact?: boolean;
}

const LINE_GAP = 14; // pixels between staff lines
const HALF_STEP = LINE_GAP / 2; // 7px per diatonic step
const PIXELS_PER_BEAT = 104;
const PLAYHEAD_X = 164;

/**
 * Interactive Scrolling Musical Staff modeled directly after Simply Piano:
 * - Clean bright sheet-music card with glowing blue playhead
 * - Supports Treble (Clave de Sol), Bass (Clave de Fa), and Grand Staff (Two Hands!)
 * - Accurate noteheads (whole/half/quarter/eighth), stems, ledger lines, sharps, solfège & finger badges
 */
export const SheetMusicView: React.FC<SheetMusicViewProps> = ({
  steps,
  clef,
  timeSignature,
  currentBeat,
  activeStepIndex,
  stepStatuses,
  showNoteNames,
  showFingerNumbers,
  colorizeNotes,
  heardMidi = null,
  compact = false
}) => {
  const isGrand = clef === 'grand';
  const viewWidth = 960;
  const viewHeight = isGrand ? 256 : compact ? 174 : 200;

  // Bottom staff line Y positions
  const trebleBottomY = isGrand ? 104 : compact ? 114 : 124;
  const bassBottomY = isGrand ? 210 : compact ? 114 : 124;

  const getNoteY = (midi: number, hand?: 'right' | 'left'): { y: number; staff: 'treble' | 'bass' } => {
    const staff: 'treble' | 'bass' =
      clef === 'bass'
        ? 'bass'
        : clef === 'treble'
          ? 'treble'
          : hand === 'left' || midi < 57
            ? 'bass'
            : 'treble';
    const step = getStaffStep(midi, staff);
    const bottomY = staff === 'treble' ? trebleBottomY : bassBottomY;
    return { y: bottomY - step * HALF_STEP, staff };
  };

  // Compute total beats for measure barlines
  const lastStep = steps[steps.length - 1];
  const totalBeats = lastStep ? lastStep.beat + lastStep.duration + 2 : 8;
  const beatsPerMeasure = timeSignature[0] || 4;
  const measureBeats: number[] = [];
  for (let b = beatsPerMeasure; b <= totalBeats; b += beatsPerMeasure) {
    measureBeats.push(b);
  }

  const beatToX = (beat: number) => PLAYHEAD_X + (beat - currentBeat) * PIXELS_PER_BEAT;

  const renderStaffLines = (bottomY: number) => {
    return [0, 1, 2, 3, 4].map((lineIdx) => {
      const y = bottomY - lineIdx * LINE_GAP;
      return (
        <line
          key={`staff-${bottomY}-${lineIdx}`}
          x1={24}
          y1={y}
          x2={viewWidth - 16}
          y2={y}
          stroke="#cbd5e1"
          strokeWidth={1.6}
        />
      );
    });
  };

  const renderLedgerLines = (x: number, midi: number, staff: 'treble' | 'bass') => {
    const step = getStaffStep(midi, staff);
    const bottomY = staff === 'treble' ? trebleBottomY : bassBottomY;
    const lines: number[] = [];
    if (step <= -2) {
      for (let s = -2; s >= step; s -= 2) {
        lines.push(bottomY - s * HALF_STEP);
      }
    } else if (step >= 10) {
      for (let s = 10; s <= step; s += 2) {
        lines.push(bottomY - s * HALF_STEP);
      }
    }
    return lines.map((ly, i) => (
      <line
        key={`ledger-${i}`}
        x1={x - 16}
        y1={ly}
        x2={x + 16}
        y2={ly}
        stroke="#64748b"
        strokeWidth={1.8}
      />
    ));
  };

  // Active target summary bubble
  const activeStep = steps[activeStepIndex];

  return (
    <div className="relative w-full bg-white rounded-2xl shadow-xl border border-slate-200 overflow-hidden no-select">
      {/* Subtle floating target callout pill in top-right */}
      {activeStep && (
        <div className="absolute top-2 right-3 z-20 flex items-center gap-2 bg-slate-900/90 text-white px-3 py-1 rounded-full text-xs sm:text-sm font-bold shadow-md backdrop-blur">
          <span className="text-sky-300">Tocá:</span>
          <span>
            {activeStep.notes.map((n) => midiToSolfege(n.midi)).join(' + ')}
          </span>
          {showFingerNumbers && activeStep.notes[0]?.finger && (
            <span className="px-1.5 py-0.5 rounded-full bg-sky-500 text-white text-[11px]">
              Dedo {activeStep.notes.map((n) => n.finger ?? '?').join('+')}
            </span>
          )}
        </div>
      )}

      <svg
        viewBox={`0 0 ${viewWidth} ${viewHeight}`}
        className="w-full h-auto block"
        preserveAspectRatio="xMidYMid meet"
      >
        <defs>
          <linearGradient id="playheadGlow" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#38bdf8" stopOpacity="0" />
            <stop offset="50%" stopColor="#38bdf8" stopOpacity="0.22" />
            <stop offset="100%" stopColor="#38bdf8" stopOpacity="0" />
          </linearGradient>
          <clipPath id="notesClip">
            <rect x={112} y={0} width={viewWidth - 122} height={viewHeight} />
          </clipPath>
        </defs>

        {/* Left clef backdrop */}
        <rect x={0} y={0} width={116} height={viewHeight} fill="#f8fafc" />
        <line x1={116} y1={10} x2={116} y2={viewHeight - 10} stroke="#e2e8f0" strokeWidth={1.5} />

        {/* Staff lines */}
        {(clef === 'treble' || isGrand) && renderStaffLines(trebleBottomY)}
        {(clef === 'bass' || isGrand) && renderStaffLines(bassBottomY)}

        {/* Grand staff vertical bracket */}
        {isGrand && (
          <line
            x1={26}
            y1={trebleBottomY - 4 * LINE_GAP}
            x2={26}
            y2={bassBottomY}
            stroke="#334155"
            strokeWidth={4}
            strokeLinecap="round"
          />
        )}

        {/* Clef Symbols */}
        {(clef === 'treble' || isGrand) && (
          <text
            x={34}
            y={trebleBottomY - 4}
            fontSize="68"
            fill="#1e293b"
            fontFamily="Georgia, 'Times New Roman', serif"
          >
            𝄞
          </text>
        )}
        {(clef === 'bass' || isGrand) && (
          <text
            x={36}
            y={bassBottomY - 12}
            fontSize="52"
            fill="#1e293b"
            fontFamily="Georgia, 'Times New Roman', serif"
          >
            𝄢
          </text>
        )}

        {/* Time Signature */}
        {(clef === 'treble' || isGrand) && (
          <g fill="#334155" fontWeight="800" fontSize="22" textAnchor="middle">
            <text x={92} y={trebleBottomY - 34}>{timeSignature[0]}</text>
            <text x={92} y={trebleBottomY - 10}>{timeSignature[1]}</text>
          </g>
        )}
        {(clef === 'bass' || isGrand) && (
          <g fill="#334155" fontWeight="800" fontSize="22" textAnchor="middle">
            <text x={92} y={bassBottomY - 34}>{timeSignature[0]}</text>
            <text x={92} y={bassBottomY - 10}>{timeSignature[1]}</text>
          </g>
        )}

        {/* Glowing Playhead Zone (Simply Piano style) */}
        <rect x={PLAYHEAD_X - 24} y={6} width={48} height={viewHeight - 12} fill="url(#playheadGlow)" />
        <line
          x1={PLAYHEAD_X}
          y1={8}
          x2={PLAYHEAD_X}
          y2={viewHeight - 8}
          stroke="#0ea5e9"
          strokeWidth={3.5}
          strokeLinecap="round"
        />
        <circle cx={PLAYHEAD_X} cy={12} r={5} fill="#0ea5e9" />

        {/* Live Microphone Ghost Note on the playhead so Olivia sees what she just played */}
        {heardMidi !== null && heardMidi >= 36 && heardMidi <= 96 && (() => {
          const { y } = getNoteY(heardMidi);
          if (y < 8 || y > viewHeight - 8) return null;
          return (
            <g opacity={0.85}>
              <ellipse
                cx={PLAYHEAD_X}
                cy={y}
                rx={12}
                ry={8.5}
                fill="#f59e0b"
                stroke="#ffffff"
                strokeWidth={2}
              />
            </g>
          );
        })()}

        {/* Scrolling Measure Bars & Notes */}
        <g clipPath="url(#notesClip)">
          {/* Measure barlines */}
          {measureBeats.map((mb) => {
            const x = beatToX(mb);
            if (x < 100 || x > viewWidth + 40) return null;
            return (
              <line
                key={`bar-${mb}`}
                x1={x}
                y1={
                  clef === 'bass'
                    ? bassBottomY - 4 * LINE_GAP
                    : trebleBottomY - 4 * LINE_GAP
                }
                x2={x}
                y2={clef === 'treble' ? trebleBottomY : bassBottomY}
                stroke="#94a3b8"
                strokeWidth={1.6}
              />
            );
          })}

          {/* Song Steps */}
          {steps.map((step, idx) => {
            const x = beatToX(step.beat);
            if (x < 90 || x > viewWidth + 60) return null;

            const status = stepStatuses[step.id] ?? 'pending';
            const isActive = idx === activeStepIndex;
            const isWhole = step.duration >= 3.5;
            const isHalf = step.duration >= 1.8 && step.duration < 3.5;
            const isEighth = step.duration <= 0.6;
            const isDotted = Math.abs(step.duration - 1.5) < 0.1 || Math.abs(step.duration - 3) < 0.1;

            return (
              <g key={step.id}>
                {/* Duration tail bar (subtle guide showing how long to hold) */}
                {step.duration >= 1.5 && step.notes.map((n, nIdx) => {
                  const { y } = getNoteY(n.midi, n.hand);
                  const tailWidth = Math.max(18, step.duration * PIXELS_PER_BEAT - 22);
                  const noteCol = getNoteColor(n.midi).hex;
                  return (
                    <rect
                      key={`tail-${nIdx}`}
                      x={x + 10}
                      y={y - 4}
                      width={tailWidth}
                      height={8}
                      rx={4}
                      fill={
                        status === 'hit'
                          ? '#10b981'
                          : colorizeNotes
                            ? noteCol
                            : '#38bdf8'
                      }
                      opacity={status === 'hit' ? 0.35 : 0.18}
                    />
                  );
                })}

                {step.notes.map((n, nIdx) => {
                  const { y, staff } = getNoteY(n.midi, n.hand);
                  const stepPos = getStaffStep(n.midi, staff);
                  const stemUp = stepPos < 4;
                  const sharp = isBlackKey(n.midi);
                  const baseColor = colorizeNotes ? getNoteColor(n.midi).hex : '#1e293b';
                  const fillColor =
                    status === 'hit'
                      ? '#10b981'
                      : status === 'missed'
                        ? '#f43f5e'
                        : isActive
                          ? colorizeNotes
                            ? baseColor
                            : '#0284c7'
                          : baseColor;

                  return (
                    <g key={`${step.id}-${nIdx}`}>
                      {/* Ledger lines */}
                      {renderLedgerLines(x, n.midi, staff)}

                      {/* Active glowing halo */}
                      {isActive && status === 'pending' && (
                        <circle
                          cx={x}
                          cy={y}
                          r={18}
                          fill={fillColor}
                          opacity={0.22}
                        />
                      )}

                      {/* Sharp accidental */}
                      {sharp && (
                        <text
                          x={x - 22}
                          y={y + 6}
                          fontSize="19"
                          fontWeight="900"
                          fill={fillColor}
                        >
                          ♯
                        </text>
                      )}

                      {/* Stem & Eighth Flag */}
                      {!isWhole && (
                        <>
                          <line
                            x1={stemUp ? x + 9.5 : x - 9.5}
                            y1={y}
                            x2={stemUp ? x + 9.5 : x - 9.5}
                            y2={stemUp ? y - 36 : y + 36}
                            stroke={fillColor}
                            strokeWidth={2.5}
                            strokeLinecap="round"
                          />
                          {isEighth && (
                            <path
                              d={
                                stemUp
                                  ? `M ${x + 9.5} ${y - 36} Q ${x + 22} ${y - 28} ${x + 17} ${y - 16}`
                                  : `M ${x - 9.5} ${y + 36} Q ${x + 4} ${y + 28} ${x - 1} ${y + 16}`
                              }
                              fill="none"
                              stroke={fillColor}
                              strokeWidth={2.8}
                              strokeLinecap="round"
                            />
                          )}
                        </>
                      )}

                      {/* Notehead */}
                      <ellipse
                        cx={x}
                        cy={y}
                        rx={11}
                        ry={8.2}
                        transform={`rotate(-14 ${x} ${y})`}
                        fill={isWhole || isHalf ? '#ffffff' : fillColor}
                        stroke={fillColor}
                        strokeWidth={isWhole || isHalf ? 3.2 : 1.5}
                      />

                      {/* Dot for dotted notes */}
                      {isDotted && (
                        <circle cx={x + 16} cy={y - 2} r={3} fill={fillColor} />
                      )}

                      {/* Note name badge inside/near note */}
                      {showNoteNames && (
                        <text
                          x={x}
                          y={y + 3.8}
                          fontSize="9.5"
                          fontWeight="900"
                          textAnchor="middle"
                          fill={isWhole || isHalf ? fillColor : '#ffffff'}
                        >
                          {midiToSolfege(n.midi).replace('#', '')}
                        </text>
                      )}

                      {/* Finger number bubble (placed cleanly clear of notehead & lyrics) */}
                      {showFingerNumbers && n.finger && (() => {
                        const fingerY = isWhole
                          ? Math.max(14, y - 21)
                          : stemUp
                            ? Math.max(14, y - 46)
                            : Math.max(14, y - 21);
                        return (
                          <g>
                            <circle
                              cx={x}
                              cy={fingerY}
                              r={8.5}
                              fill={status === 'hit' ? '#10b981' : '#0f172a'}
                              opacity={0.92}
                            />
                            <text
                              x={x}
                              y={fingerY + 3.5}
                              fontSize="10"
                              fontWeight="900"
                              textAnchor="middle"
                              fill="#ffffff"
                            >
                              {n.finger}
                            </text>
                          </g>
                        );
                      })()}
                    </g>
                  );
                })}

                {/* Optional Lyric underneath */}
                {step.lyric && (
                  <text
                    x={x}
                    y={viewHeight - 10}
                    fontSize="13"
                    fontWeight="800"
                    textAnchor="middle"
                    fill={status === 'hit' ? '#059669' : isActive ? '#0284c7' : '#475569'}
                  >
                    {step.lyric}
                  </text>
                )}
              </g>
            );
          })}
        </g>
      </svg>
    </div>
  );
};
