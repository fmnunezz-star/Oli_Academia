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
  heardMidis?: number[];
  wrongMidi?: number | null;
  compact?: boolean;
  hideCallout?: boolean;
  keySignature?: 'G' | 'F';
}

const LINE_GAP = 14; // pixels between staff lines
const HALF_STEP = LINE_GAP / 2; // 7px per diatonic step
const PIXELS_PER_BEAT = 104;
const PLAYHEAD_X = 164;

/**
 * Interactive Scrolling Musical Staff:
 * - Always keeps a crystal-clean warm white paper (#FFFDFB) for effortless sight-reading
 * - Lilac/pink feline touches live strictly on the frame, playhead, and callout pill
 * - Supports Treble (Clave de Sol), Bass (Clave de Fa), and Grand Staff (Two Hands!)
 */
export const SheetMusicView: React.FC<SheetMusicViewProps> = React.memo(({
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
  heardMidis = [],
  wrongMidi = null,
  compact = false,
  hideCallout = false,
  keySignature
}) => {
  const isGrand = clef === 'grand';
  const viewWidth = 960;
  const viewHeight = isGrand ? (compact ? 226 : 256) : compact ? 168 : 200;

  // Bottom staff line Y positions
  const trebleBottomY = isGrand ? (compact ? 92 : 104) : compact ? 110 : 124;
  const bassBottomY = isGrand ? (compact ? 188 : 210) : compact ? 110 : 124;

  const getNoteY = (
    midi: number,
    hand?: 'right' | 'left',
    preferFlat = false
  ): { y: number; staff: 'treble' | 'bass'; step: number } => {
    const staff: 'treble' | 'bass' =
      clef === 'bass'
        ? 'bass'
        : clef === 'treble'
          ? 'treble'
          : hand === 'left' || midi < 57
            ? 'bass'
            : 'treble';
    const rawStep = getStaffStep(midi, staff);
    const step = preferFlat && isBlackKey(midi) ? rawStep + 1 : rawStep;
    const bottomY = staff === 'treble' ? trebleBottomY : bassBottomY;
    return { y: bottomY - step * HALF_STEP, staff, step };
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
          stroke="#cfc4dc"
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
        stroke="#6d4c8c"
        strokeWidth={1.8}
      />
    ));
  };

  // Active target summary bubble
  const activeStep = steps[activeStepIndex];

  return (
    <div
      className="relative w-full rounded-3xl shadow-tactile-card border-2 overflow-hidden no-select"
      style={{
        backgroundColor: 'var(--sheet-bg, #fffdfb)',
        borderColor: 'var(--sheet-border, #e9d5ff)'
      }}
    >
      {/* Cute theme-aware target callout pill in top-right */}
      {!hideCallout && activeStep && (
        <div
          className="absolute top-2 right-3 z-20 flex items-center gap-2 px-3 py-1 rounded-full text-xs sm:text-sm font-display font-bold shadow-sm border backdrop-blur-sm"
          style={{
            backgroundColor: 'var(--pill-bg, #f3e8ff)',
            borderColor: 'var(--pill-border, #d8b4fe)',
            color: 'var(--pill-text, #6b21a8)'
          }}
        >
          <span className="opacity-80">Tocá:</span>
          <span className="text-sm sm:text-base">
            {activeStep.notes.map((n) => midiToSolfege(n.midi)).join(' + ')}
          </span>
          {showFingerNumbers && activeStep.notes[0]?.finger && (
            <span className="px-2 py-0.5 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 text-white text-[11px] font-display shadow-sm">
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
            <stop offset="0%" stopColor="#d946ef" stopOpacity="0" />
            <stop offset="50%" stopColor="#d946ef" stopOpacity="0.2" />
            <stop offset="100%" stopColor="#d946ef" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="playheadLine" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#ec4899" />
            <stop offset="100%" stopColor="#a855f7" />
          </linearGradient>
          <clipPath id="notesClip">
            <rect x={112} y={0} width={viewWidth - 122} height={viewHeight} />
          </clipPath>
        </defs>

        {/* Left clef soft warm lilac backdrop */}
        <rect x={0} y={0} width={116} height={viewHeight} fill="#faf5ff" />
        <line x1={116} y1={10} x2={116} y2={viewHeight - 10} stroke="#e9d5ff" strokeWidth={1.6} />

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
            stroke="#4c1d73"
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
            fill="#3b1d5e"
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
            fill="#3b1d5e"
            fontFamily="Georgia, 'Times New Roman', serif"
          >
            𝄢
          </text>
        )}

        {/* Optional Key Signature (G Major = F#, F Major = Bb) */}
        {keySignature === 'G' && (clef === 'treble' || isGrand) && (
          <text
            x={72}
            y={trebleBottomY - 4 * LINE_GAP + 6}
            fontSize="21"
            fontWeight="900"
            fill="#9333ea"
          >
            ♯
          </text>
        )}
        {keySignature === 'F' && (clef === 'treble' || isGrand) && (
          <text
            x={72}
            y={trebleBottomY - 2 * LINE_GAP + 6}
            fontSize="22"
            fontWeight="900"
            fill="#9333ea"
          >
            ♭
          </text>
        )}

        {/* Time Signature */}
        {(clef === 'treble' || isGrand) && (
          <g fill="#4c1d73" fontWeight="800" fontSize="22" textAnchor="middle">
            <text x={keySignature ? 98 : 92} y={trebleBottomY - 34}>{timeSignature[0]}</text>
            <text x={keySignature ? 98 : 92} y={trebleBottomY - 10}>{timeSignature[1]}</text>
          </g>
        )}
        {(clef === 'bass' || isGrand) && (
          <g fill="#4c1d73" fontWeight="800" fontSize="22" textAnchor="middle">
            <text x={keySignature ? 98 : 92} y={bassBottomY - 34}>{timeSignature[0]}</text>
            <text x={keySignature ? 98 : 92} y={bassBottomY - 10}>{timeSignature[1]}</text>
          </g>
        )}

        {/* Glowing Playhead Zone (Fuchsia-Lilac with tiny paw cap) */}
        <rect x={PLAYHEAD_X - 24} y={6} width={48} height={viewHeight - 12} fill="url(#playheadGlow)" />
        <line
          x1={PLAYHEAD_X}
          y1={16}
          x2={PLAYHEAD_X}
          y2={viewHeight - 8}
          stroke="url(#playheadLine)"
          strokeWidth={3.5}
          strokeLinecap="round"
        />
        {/* Tiny cute paw cap at top of playhead */}
        <g transform={`translate(${PLAYHEAD_X}, 11)`} fill="#ec4899">
          <ellipse cx={0} cy={2} rx={4.2} ry={3.2} />
          <circle cx={-4.2} cy={-2} r={1.7} />
          <circle cx={-1.4} cy={-3.6} r={1.7} />
          <circle cx={1.4} cy={-3.6} r={1.7} />
          <circle cx={4.2} cy={-2} r={1.7} />
        </g>

        {/* Live Microphone / Wrong Note Ghost Indicators on the playhead (supports polyphonic chords!) */}
        {(() => {
          const ghosts: Array<{ midi: number; isWrong: boolean }> = [];
          const seen = new Set<number>();
          if (wrongMidi !== null && wrongMidi >= 36 && wrongMidi <= 96) {
            ghosts.push({ midi: wrongMidi, isWrong: true });
            seen.add(wrongMidi);
          }
          const liveList = heardMidis.length > 0 ? heardMidis : heardMidi !== null ? [heardMidi] : [];
          for (const m of liveList) {
            if (m < 36 || m > 96 || seen.has(m)) continue;
            seen.add(m);
            ghosts.push({ midi: m, isWrong: false });
          }
          if (ghosts.length === 0) return null;
          return (
            <g opacity={0.94}>
              {ghosts.map(({ midi: ghostMidi, isWrong: isWrongGhost }) => {
                const { y, staff } = getNoteY(ghostMidi);
                const clampedY = Math.max(16, Math.min(viewHeight - 16, y));
                const fillHex = isWrongGhost ? '#f43f5e' : '#f59e0b';
                const haloHex = isWrongGhost ? '#fda4af' : '#fbbf24';
                return (
                  <g key={`ghost-${ghostMidi}`}>
                    {y >= 8 && y <= viewHeight - 8 && renderLedgerLines(PLAYHEAD_X, ghostMidi, staff)}
                    <circle cx={PLAYHEAD_X} cy={clampedY} r={17} fill={haloHex} opacity={0.34} />
                    {isBlackKey(ghostMidi) && (
                      <text
                        x={PLAYHEAD_X - 23}
                        y={clampedY + 6}
                        fontSize="18"
                        fontWeight="900"
                        fill={fillHex}
                      >
                        ♯
                      </text>
                    )}
                    <ellipse
                      cx={PLAYHEAD_X}
                      cy={clampedY}
                      rx={12.5}
                      ry={9}
                      transform={`rotate(-14 ${PLAYHEAD_X} ${clampedY})`}
                      fill={fillHex}
                      stroke="#ffffff"
                      strokeWidth={2.2}
                    />
                    <text
                      x={PLAYHEAD_X}
                      y={clampedY + 3.6}
                      fontSize="9.5"
                      fontWeight="900"
                      textAnchor="middle"
                      fill="#ffffff"
                    >
                      {midiToSolfege(ghostMidi).replace('#', '')}
                    </text>
                  </g>
                );
              })}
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
                stroke="#b7a4cf"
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

            const preferFlat = keySignature === 'F' || Boolean(step.lyric?.includes('♭'));

            return (
              <g key={step.id}>
                {/* Duration tail bar (subtle guide showing how long to hold) */}
                {step.duration >= 1.5 && step.notes.map((n, nIdx) => {
                  const { y } = getNoteY(n.midi, n.hand, preferFlat);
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
                            : '#a855f7'
                      }
                      opacity={status === 'hit' ? 0.35 : 0.2}
                    />
                  );
                })}

                {step.notes.map((n, nIdx) => {
                  const { y, staff, step: stepPos } = getNoteY(n.midi, n.hand, preferFlat);
                  const stemUp = stepPos < 4;
                  const isBlack = isBlackKey(n.midi);
                  const showAccidental =
                    isBlack &&
                    !(keySignature === 'G' && n.midi % 12 === 6) &&
                    !(keySignature === 'F' && n.midi % 12 === 10);
                  const baseColor = colorizeNotes ? getNoteColor(n.midi).hex : '#3b1d5e';
                  const fillColor =
                    status === 'hit'
                      ? '#10b981'
                      : status === 'missed'
                        ? '#f43f5e'
                        : isActive
                          ? colorizeNotes
                            ? baseColor
                            : '#9333ea'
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

                      {/* Sharp or Flat accidental */}
                      {showAccidental && (
                        <text
                          x={x - 22}
                          y={y + 6}
                          fontSize="19"
                          fontWeight="900"
                          fill={fillColor}
                        >
                          {preferFlat ? '♭' : '♯'}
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
                              fill={status === 'hit' ? '#10b981' : '#4c1d73'}
                              opacity={0.94}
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
                    fill={status === 'hit' ? '#059669' : isActive ? '#9333ea' : '#6d4c8c'}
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
});
