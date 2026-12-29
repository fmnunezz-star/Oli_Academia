import React, { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { ClefType, PlaybackClock, SongStep } from '../types/music';
import {
  getNoteColor,
  getStaffStep,
  isBlackKey,
  midiToSolfege
} from '../music/noteUtils';

export type SheetKeySignature = 'G' | 'F' | 'A';

export interface KeySignatureGlyph {
  symbol: '♯' | '♭';
  step: number;
  x: number;
  fontSize: number;
}

export interface HeaderLayout {
  clefX: number;
  bassClefX: number;
  timeSigX: number;
  headerWidth: number;
  clipX: number;
  playheadX: number;
}

/**
 * Octave transposition rules for legible staff notation without backward contour jumps.
 * Treble stays unshifted through E6 (MIDI 88, 3 ledger lines) so ascending lines like
 * A5–B5–C#6–D6–E6 climb monotonically instead of dropping down on D6; 8va starts at F6 (89).
 */
export function getOctaveDisplay(
  midi: number,
  staff: 'treble' | 'bass'
): { stepShift: number; octaveTag: '15ma' | '8va' | '8vb' | null } {
  if (staff === 'treble' && midi >= 98) return { stepShift: -14, octaveTag: '15ma' };
  if (staff === 'treble' && midi >= 89) return { stepShift: -7, octaveTag: '8va' };
  if (staff === 'bass' && midi <= 35) return { stepShift: 7, octaveTag: '8vb' };
  return { stepShift: 0, octaveTag: null };
}

/**
 * Standard engraving key-signature accidental positions (in diatonic staff steps from bottom line).
 */
export function getKeySignatureSpecs(
  keySignature: SheetKeySignature | undefined,
  staff: 'treble' | 'bass'
): KeySignatureGlyph[] {
  if (keySignature === 'G') {
    return [{ symbol: '♯', step: staff === 'treble' ? 8 : 6, x: 79, fontSize: staff === 'treble' ? 20 : 19 }];
  }
  if (keySignature === 'F') {
    return [{ symbol: '♭', step: staff === 'treble' ? 4 : 2, x: 79, fontSize: staff === 'treble' ? 21 : 20 }];
  }
  if (keySignature === 'A') {
    // F#–C#–G# in standard order for A major / F# minor
    return staff === 'treble'
      ? [
          { symbol: '♯', step: 8, x: 73, fontSize: 18 },
          { symbol: '♯', step: 5, x: 85, fontSize: 18 },
          { symbol: '♯', step: 9, x: 97, fontSize: 18 }
        ]
      : [
          { symbol: '♯', step: 6, x: 73, fontSize: 18 },
          { symbol: '♯', step: 3, x: 85, fontSize: 18 },
          { symbol: '♯', step: 7, x: 97, fontSize: 18 }
        ];
  }
  return [];
}

/**
 * Left header geometry scaled cleanly so 3-sharp key signatures never collide with clef,
 * time signature, divider line, or active playhead accidentals.
 */
export function getHeaderLayout(keySignature?: SheetKeySignature): HeaderLayout {
  if (keySignature === 'A') {
    return {
      clefX: 28,
      bassClefX: 30,
      timeSigX: 118,
      headerWidth: 134,
      clipX: 136,
      playheadX: 176
    };
  }
  return {
    clefX: 34,
    bassClefX: 36,
    timeSigX: keySignature ? 101 : 92,
    headerWidth: 116,
    clipX: 118,
    playheadX: PLAYHEAD_X
  };
}

/**
 * Horizontal beat scale: widens cleanly to 180 px/beat (45px per 16th note) whenever the piece
 * contains 16th-note subdivisions so noteheads, stem-up double flags, and right-anchored
 * accidentals never collide even with wider system music glyphs.
 */
export function getPixelsPerBeat(
  timeSignature: [number, number],
  steps: ReadonlyArray<{ duration: number }>
): number {
  if (steps.some((s) => s.duration <= 0.35)) return 180;
  if (timeSignature[1] === 8) return 156;
  return PIXELS_PER_BEAT;
}

/**
 * Resolve the accidental glyph to draw beside a notehead given the active key signature.
 */
export function getAccidentalForMidi(
  midi: number,
  keySignature: SheetKeySignature | undefined,
  preferFlat: boolean
): '♯' | '♭' | '♮' | null {
  const pc = ((midi % 12) + 12) % 12;
  const black = isBlackKey(midi);
  if (keySignature === 'A') {
    if (black) {
      return pc === 6 || pc === 1 || pc === 8 ? null : preferFlat ? '♭' : '♯';
    }
    return pc === 0 || pc === 5 || pc === 7 ? '♮' : null;
  }
  if (keySignature === 'G') {
    if (black) return pc === 6 ? null : preferFlat ? '♭' : '♯';
    return pc === 5 ? '♮' : null;
  }
  if (keySignature === 'F') {
    if (black) return pc === 10 ? null : preferFlat ? '♭' : '♯';
    return pc === 11 ? '♮' : null;
  }
  if (!black) return null;
  return preferFlat ? '♭' : '♯';
}

interface SheetMusicViewProps {
  steps: SongStep[];
  clef: ClefType;
  timeSignature: [number, number];
  pickupBeats?: number;
  currentBeat: number;
  playbackClock?: PlaybackClock;
  isPlaying?: boolean;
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
  keySignature?: SheetKeySignature;
}

const LINE_GAP = 14; // pixels between staff lines
const HALF_STEP = LINE_GAP / 2; // 7px per diatonic step
const PIXELS_PER_BEAT = 104;
const PLAYHEAD_X = 164;
const VIEW_WIDTH = 960;
const STAFF_LINE_INDICES = [0, 1, 2, 3, 4] as const;
const useIsomorphicLayoutEffect = typeof window !== 'undefined' ? useLayoutEffect : useEffect;

interface PrecomputedNoteGeometry {
  nIdx: number;
  midi: number;
  finger?: 1 | 2 | 3 | 4 | 5;
  y: number;
  staff: 'treble' | 'bass';
  stepPos: number;
  octaveTag: '15ma' | '8va' | '8vb' | null;
  slotOffsetX: number;
  stemUp: boolean;
  hasChordPill: boolean;
  accidentalGlyph: '♯' | '♭' | '♮' | null;
  headRx: number;
  headRy: number;
  stemOffsetX: number;
  f1CtrlX: number;
  f1CtrlY: number;
  f1EndX: number;
  f1EndY: number;
  f2StartY: number;
  f2CtrlY: number;
  f2EndY: number;
  fingerY: number;
  octaveY: number;
  ledgerYs: number[];
  solfegeShort: string;
  colorHex: string;
}

interface PrecomputedChordPill {
  key: string;
  y: number;
  label: string;
  pillW: number;
  octaveTag: '15ma' | '8va' | '8vb' | null;
  octY: number;
}

interface PrecomputedStepGeometry {
  id: string;
  beat: number;
  duration: number;
  lyric?: string;
  isWhole: boolean;
  isHalf: boolean;
  isGrace: boolean;
  isEighth: boolean;
  isSixteenth: boolean;
  isDotted: boolean;
  stemLen: number;
  tailWidth: number;
  notes: PrecomputedNoteGeometry[];
  chordPills: PrecomputedChordPill[];
}

function computeLedgerYs(stepPos: number, staffBottomY: number): number[] {
  const lines: number[] = [];
  if (stepPos <= -2) {
    for (let s = -2; s >= stepPos; s -= 2) {
      lines.push(staffBottomY - s * HALF_STEP);
    }
  } else if (stepPos >= 10) {
    for (let s = 10; s <= stepPos; s += 2) {
      lines.push(staffBottomY - s * HALF_STEP);
    }
  }
  return lines;
}

function findFirstStepAtOrAfter(steps: readonly SongStep[], minBeat: number): number {
  let lo = 0;
  let hi = steps.length;
  while (lo < hi) {
    const mid = (lo + hi) >>> 1;
    if (steps[mid].beat < minBeat) lo = mid + 1;
    else hi = mid;
  }
  return lo;
}

function findFirstNumberAtOrAfter(arr: readonly number[], target: number): number {
  let lo = 0;
  let hi = arr.length;
  while (lo < hi) {
    const mid = (lo + hi) >>> 1;
    if (arr[mid] < target) lo = mid + 1;
    else hi = mid;
  }
  return lo;
}

function resolveNoteStaffGeometry(
  midi: number,
  hand: 'right' | 'left' | undefined,
  preferFlat: boolean,
  clef: ClefType,
  trebleBottomY: number,
  bassBottomY: number
): { y: number; staff: 'treble' | 'bass'; step: number; octaveTag: '15ma' | '8va' | '8vb' | null } {
  const staff: 'treble' | 'bass' =
    clef === 'bass'
      ? 'bass'
      : clef === 'treble'
        ? 'treble'
        : hand === 'left' || (hand === undefined && midi < 57)
          ? 'bass'
          : 'treble';
  const { stepShift, octaveTag } = getOctaveDisplay(midi, staff);
  const rawStep = getStaffStep(midi, staff) + stepShift;
  const step = preferFlat && isBlackKey(midi) ? rawStep + 1 : rawStep;
  const bottomY = staff === 'treble' ? trebleBottomY : bassBottomY;
  return { y: bottomY - step * HALF_STEP, staff, step, octaveTag };
}

interface SheetStaticChromeProps {
  clef: ClefType;
  isGrand: boolean;
  keySignature?: SheetKeySignature;
  timeSignature: [number, number];
  header: HeaderLayout;
  viewHeight: number;
  trebleBottomY: number;
  bassBottomY: number;
  includeNotesClip: boolean;
}

const SheetStaticChrome: React.FC<SheetStaticChromeProps> = React.memo(({
  clef,
  isGrand,
  keySignature,
  timeSignature,
  header,
  viewHeight,
  trebleBottomY,
  bassBottomY,
  includeNotesClip
}) => {
  const trebleKs = getKeySignatureSpecs(keySignature, 'treble');
  const bassKs = getKeySignatureSpecs(keySignature, 'bass');

  return (
    <>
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
        {includeNotesClip && (
          <clipPath id="notesClip">
            <rect x={header.clipX} y={0} width={VIEW_WIDTH - header.clipX - 10} height={viewHeight} />
          </clipPath>
        )}
      </defs>

      {/* Left clef soft warm lilac backdrop */}
      <rect x={0} y={0} width={header.headerWidth} height={viewHeight} fill="#faf5ff" />
      <line
        x1={header.headerWidth}
        y1={10}
        x2={header.headerWidth}
        y2={viewHeight - 10}
        stroke="#e9d5ff"
        strokeWidth={1.6}
      />

      {/* Staff lines */}
      {(clef === 'treble' || isGrand) &&
        STAFF_LINE_INDICES.map((lineIdx) => {
          const y = trebleBottomY - lineIdx * LINE_GAP;
          return (
            <line
              key={`staff-treble-${lineIdx}`}
              x1={24}
              y1={y}
              x2={VIEW_WIDTH - 16}
              y2={y}
              stroke="#cfc4dc"
              strokeWidth={1.6}
            />
          );
        })}
      {(clef === 'bass' || isGrand) &&
        STAFF_LINE_INDICES.map((lineIdx) => {
          const y = bassBottomY - lineIdx * LINE_GAP;
          return (
            <line
              key={`staff-bass-${lineIdx}`}
              x1={24}
              y1={y}
              x2={VIEW_WIDTH - 16}
              y2={y}
              stroke="#cfc4dc"
              strokeWidth={1.6}
            />
          );
        })}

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
          x={header.clefX}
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
          x={header.bassClefX}
          y={bassBottomY - 12}
          fontSize="52"
          fill="#3b1d5e"
          fontFamily="Georgia, 'Times New Roman', serif"
        >
          𝄢
        </text>
      )}

      {/* Optional Key Signature (G = F#, F = Bb, A = F# C# G#) */}
      {(clef === 'treble' || isGrand) &&
        trebleKs.map((glyph, idx) => (
          <text
            key={`ks-treble-${idx}`}
            x={glyph.x}
            y={trebleBottomY - glyph.step * HALF_STEP + 6}
            fontSize={String(glyph.fontSize)}
            fontWeight="900"
            textAnchor="middle"
            fill="#9333ea"
          >
            {glyph.symbol}
          </text>
        ))}
      {(clef === 'bass' || isGrand) &&
        bassKs.map((glyph, idx) => (
          <text
            key={`ks-bass-${idx}`}
            x={glyph.x}
            y={bassBottomY - glyph.step * HALF_STEP + 6}
            fontSize={String(glyph.fontSize)}
            fontWeight="900"
            textAnchor="middle"
            fill="#9333ea"
          >
            {glyph.symbol}
          </text>
        ))}

      {/* Time Signature */}
      {(clef === 'treble' || isGrand) && (
        <g fill="#4c1d73" fontWeight="800" fontSize="22" textAnchor="middle">
          <text x={header.timeSigX} y={trebleBottomY - 34}>{timeSignature[0]}</text>
          <text x={header.timeSigX} y={trebleBottomY - 10}>{timeSignature[1]}</text>
        </g>
      )}
      {(clef === 'bass' || isGrand) && (
        <g fill="#4c1d73" fontWeight="800" fontSize="22" textAnchor="middle">
          <text x={header.timeSigX} y={bassBottomY - 34}>{timeSignature[0]}</text>
          <text x={header.timeSigX} y={bassBottomY - 10}>{timeSignature[1]}</text>
        </g>
      )}

      {/* Glowing Playhead Zone (Fuchsia-Lilac with tiny paw cap) */}
      <rect x={header.playheadX - 24} y={6} width={48} height={viewHeight - 12} fill="url(#playheadGlow)" />
      <line
        x1={header.playheadX}
        y1={16}
        x2={header.playheadX}
        y2={viewHeight - 8}
        stroke="url(#playheadLine)"
        strokeWidth={3.5}
        strokeLinecap="round"
      />
      {/* Tiny cute paw cap at top of playhead */}
      <g transform={`translate(${header.playheadX}, 11)`} fill="#ec4899">
        <ellipse cx={0} cy={2} rx={4.2} ry={3.2} />
        <circle cx={-4.2} cy={-2} r={1.7} />
        <circle cx={-1.4} cy={-3.6} r={1.7} />
        <circle cx={1.4} cy={-3.6} r={1.7} />
        <circle cx={4.2} cy={-2} r={1.7} />
      </g>
    </>
  );
});

interface SheetStepGroupProps {
  geom: PrecomputedStepGeometry;
  x: number;
  status: 'pending' | 'hit' | 'missed';
  isActive: boolean;
  showNoteNames: boolean;
  showFingerNumbers: boolean;
  colorizeNotes: boolean;
  viewHeight: number;
  clampTailMinX?: number;
}

const SheetStepGroup: React.FC<SheetStepGroupProps> = React.memo(({
  geom,
  x,
  status,
  isActive,
  showNoteNames,
  showFingerNumbers,
  colorizeNotes,
  viewHeight,
  clampTailMinX
}) => {
  const {
    id,
    duration,
    lyric,
    isWhole,
    isHalf,
    isGrace,
    isEighth,
    isSixteenth,
    isDotted,
    stemLen,
    tailWidth,
    notes,
    chordPills
  } = geom;

  const tailStartRaw = x + 10;
  const tailDrawX =
    clampTailMinX !== undefined ? Math.max(clampTailMinX, tailStartRaw) : tailStartRaw;
  const tailDrawWidth = tailStartRaw + tailWidth - tailDrawX;

  return (
    <g>
      {/* Duration tail bar (subtle guide showing how long to hold) */}
      {duration >= 1.5 &&
        tailDrawWidth > 0 &&
        notes.map((n) => (
          <rect
            key={`tail-${n.nIdx}`}
            x={tailDrawX}
            y={n.y - 4}
            width={tailDrawWidth}
            height={8}
            rx={4}
            fill={
              status === 'hit'
                ? '#10b981'
                : colorizeNotes
                  ? n.colorHex
                  : '#a855f7'
            }
            opacity={status === 'hit' ? 0.35 : 0.2}
          />
        ))}

      {notes.map((n) => {
        const nx = x + n.slotOffsetX;
        const baseColor = colorizeNotes ? n.colorHex : '#3b1d5e';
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
        const stemX = nx + n.stemOffsetX;

        return (
          <g key={`${id}-${n.nIdx}`}>
            {/* Ledger lines */}
            {n.ledgerYs.map((ly, i) => (
              <line
                key={`ledger-${i}`}
                x1={nx - 16}
                y1={ly}
                x2={nx + 16}
                y2={ly}
                stroke="#6d4c8c"
                strokeWidth={1.8}
              />
            ))}

            {/* Compact 8va / 15ma / 8vb marker clear of finger bubbles and lyrics */}
            {n.octaveTag && !n.hasChordPill && (
              <text
                x={nx}
                y={n.octaveY}
                fontSize="8.5"
                fontWeight="900"
                fontStyle="italic"
                textAnchor="middle"
                fill="#7e22ce"
              >
                {n.octaveTag}
              </text>
            )}

            {/* Active glowing halo */}
            {isActive && status === 'pending' && (
              <circle
                cx={nx}
                cy={n.y}
                r={isGrace ? 14 : 18}
                fill={fillColor}
                opacity={0.22}
              />
            )}

            {/* Sharp, Flat, or Natural accidental (right-anchored clear of notehead & prev flag) */}
            {n.accidentalGlyph && (
              <text
                x={isGrace ? nx - 11 : nx - 13}
                y={isSixteenth || isGrace ? n.y + 5 : n.y + 6}
                fontSize={isGrace ? '13' : isSixteenth ? '13.5' : '18'}
                fontWeight="900"
                textAnchor="end"
                fill={fillColor}
              >
                {n.accidentalGlyph}
              </text>
            )}

            {/* Stem & Eighth / Sixteenth Flags */}
            {!isWhole && (
              <>
                <line
                  x1={stemX}
                  y1={n.y}
                  x2={stemX}
                  y2={n.stemUp ? n.y - stemLen : n.y + stemLen}
                  stroke={fillColor}
                  strokeWidth={isGrace ? 2 : 2.5}
                  strokeLinecap="round"
                />
                {isEighth && (
                  <path
                    d={
                      n.stemUp
                        ? `M ${stemX} ${n.y - stemLen} Q ${stemX + n.f1CtrlX} ${n.y - stemLen + n.f1CtrlY} ${stemX + n.f1EndX} ${n.y - stemLen + n.f1EndY}`
                        : `M ${stemX} ${n.y + stemLen} Q ${stemX + n.f1CtrlX + 1} ${n.y + stemLen - n.f1CtrlY} ${stemX + n.f1EndX + 1} ${n.y + stemLen - n.f1EndY}`
                    }
                    fill="none"
                    stroke={fillColor}
                    strokeWidth={isGrace ? 2.2 : 2.8}
                    strokeLinecap="round"
                  />
                )}
                {isSixteenth && (
                  <path
                    d={
                      n.stemUp
                        ? `M ${stemX} ${n.y - stemLen + n.f2StartY} Q ${stemX + n.f1CtrlX} ${n.y - stemLen + n.f2CtrlY} ${stemX + n.f1EndX} ${n.y - stemLen + n.f2EndY}`
                        : `M ${stemX} ${n.y + stemLen - n.f2StartY} Q ${stemX + n.f1CtrlX + 1} ${n.y + stemLen - n.f2CtrlY} ${stemX + n.f1EndX + 1} ${n.y + stemLen - n.f2EndY}`
                    }
                    fill="none"
                    stroke={fillColor}
                    strokeWidth={isGrace ? 2 : 2.4}
                    strokeLinecap="round"
                  />
                )}
              </>
            )}

            {/* Notehead */}
            <ellipse
              cx={nx}
              cy={n.y}
              rx={n.headRx}
              ry={n.headRy}
              transform={`rotate(-14 ${nx} ${n.y})`}
              fill={isWhole || isHalf ? '#ffffff' : fillColor}
              stroke={fillColor}
              strokeWidth={isWhole || isHalf ? 3.2 : 1.5}
            />

            {/* Dot for dotted notes */}
            {isDotted && (
              <circle cx={nx + 16} cy={n.y - 2} r={3} fill={fillColor} />
            )}

            {/* Note name badge inside/near note */}
            {showNoteNames && !isGrace && (
              <text
                x={nx}
                y={n.y + 3.8}
                fontSize="9.5"
                fontWeight="900"
                textAnchor="middle"
                fill={isWhole || isHalf ? fillColor : '#ffffff'}
              >
                {n.solfegeShort}
              </text>
            )}

            {/* Finger number bubble (single notes; multi-note same-staff chords use compact chordPills) */}
            {showFingerNumbers && n.finger && !n.hasChordPill && (
              <g>
                <circle
                  cx={nx}
                  cy={n.fingerY}
                  r={8.5}
                  fill={status === 'hit' ? '#10b981' : '#4c1d73'}
                  opacity={0.94}
                />
                <text
                  x={nx}
                  y={n.fingerY + 3.5}
                  fontSize="10"
                  fontWeight="900"
                  textAnchor="middle"
                  fill="#ffffff"
                >
                  {n.finger}
                </text>
              </g>
            )}
          </g>
        );
      })}

      {/* Grouped finger-number pill for chords so bubbles never cover noteheads or collide */}
      {chordPills.map((pill) => (
        <g key={pill.key}>
          {pill.octaveTag && (
            <text
              x={x}
              y={pill.octY}
              fontSize="8.5"
              fontWeight="900"
              fontStyle="italic"
              textAnchor="middle"
              fill="#7e22ce"
            >
              {pill.octaveTag}
            </text>
          )}
          <rect
            x={x - pill.pillW / 2}
            y={pill.y - 8}
            width={pill.pillW}
            height={16}
            rx={8}
            fill={status === 'hit' ? '#10b981' : '#4c1d73'}
            opacity={0.94}
          />
          <text
            x={x}
            y={pill.y + 3.3}
            fontSize="9.5"
            fontWeight="900"
            textAnchor="middle"
            fill="#ffffff"
          >
            {pill.label}
          </text>
        </g>
      ))}

      {/* Optional Lyric underneath */}
      {lyric && (
        <text
          x={x}
          y={viewHeight - 10}
          fontSize="13"
          fontWeight="800"
          textAnchor="middle"
          fill={status === 'hit' ? '#059669' : isActive ? '#9333ea' : '#6d4c8c'}
        >
          {lyric}
        </text>
      )}
    </g>
  );
});

/**
 * Interactive Scrolling Musical Staff:
 * - Always keeps a crystal-clean warm white paper (#FFFDFB) for effortless sight-reading
 * - Lilac/pink feline touches live strictly on the frame, playhead, and callout pill
 * - Supports Treble (Clave de Sol), Bass (Clave de Fa), and Grand Staff (Two Hands!)
 * - When `playbackClock` is provided, scrolls a pre-engraved SVG chunk via a GPU-composited
 *   HTML translate3d layer (0 React re-renders, 0 SVG attribute mutations, 0 CPU repaints/frame).
 */
export const SheetMusicView: React.FC<SheetMusicViewProps> = React.memo(({
  steps,
  clef,
  timeSignature,
  pickupBeats = 0,
  currentBeat,
  playbackClock,
  isPlaying = false,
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
  const pxPerBeat = useMemo(
    () => getPixelsPerBeat(timeSignature, steps),
    [timeSignature, steps]
  );
  const header = useMemo(() => getHeaderLayout(keySignature), [keySignature]);
  const baseViewHeight = isGrand ? (compact ? 226 : 256) : compact ? 168 : 200;

  // Bottom staff line Y positions (plus headroom if melody soars above F5/E6/E7 or chord pills stack)
  const baseTrebleBottomY = isGrand ? (compact ? 92 : 104) : compact ? 110 : 124;
  const baseBassBottomY = isGrand ? (compact ? 188 : 210) : compact ? 110 : 124;

  const { topPad, bottomPad } = useMemo(() => {
    let minTopNeeded = 0;
    let maxBottomOverflow = 0;
    for (const step of steps) {
      const preferFlat = keySignature === 'F' || Boolean(step.lyric?.includes('♭'));
      const isWhole = step.duration >= 3.5;
      const isGrace = step.duration <= 0.15;
      const stemLen = isGrace ? 32 : 36;
      const trebleEntries: Array<{ y: number; step: number; finger?: number; octaveTag: '15ma' | '8va' | '8vb' | null }> = [];
      const bassEntries: Array<{ y: number; step: number; finger?: number; octaveTag: '15ma' | '8va' | '8vb' | null }> = [];
      for (const n of step.notes) {
        const { y, staff, step: st, octaveTag } = resolveNoteStaffGeometry(
          n.midi,
          n.hand,
          preferFlat,
          clef,
          baseTrebleBottomY,
          baseBassBottomY
        );
        const entry = { y, step: st, finger: n.finger, octaveTag };
        if (staff === 'treble') trebleEntries.push(entry);
        else bassEntries.push(entry);

        const neededBottom =
          entry.y + (octaveTag === '8vb' && step.lyric ? 52 : 36);
        const overflow = neededBottom - baseViewHeight;
        if (overflow > maxBottomOverflow) maxBottomOverflow = overflow;
      }

      if (trebleEntries.length > 0 && clef !== 'bass') {
        const minHeadY = Math.min(...trebleEntries.map((e) => e.y));
        const hasOctave = trebleEntries.some((e) => e.octaveTag === '8va' || e.octaveTag === '15ma');
        const hasChordPill =
          showFingerNumbers && trebleEntries.length >= 2 && trebleEntries.some((e) => e.finger);
        let neededTop = minHeadY - (hasOctave ? 48 : showFingerNumbers ? 35 : 20);
        if (hasChordPill) {
          const minStemUpTip = Math.min(
            ...trebleEntries.filter((e) => !isWhole && e.step < 4).map((e) => e.y - stemLen),
            Infinity
          );
          const pillY = Math.min(minHeadY - 21, minStemUpTip - 13);
          neededTop = Math.min(neededTop, pillY - (hasOctave ? 24 : 12));
        }
        if (neededTop < minTopNeeded) minTopNeeded = neededTop;
      }

      if (bassEntries.length > 0 && showFingerNumbers && bassEntries.some((e) => e.finger)) {
        const hasTreble = trebleEntries.length > 0;
        const maxTrebleHeadY = hasTreble ? Math.max(...trebleEntries.map((e) => e.y)) : -Infinity;
        if (bassEntries.length >= 2) {
          const maxHeadY = Math.max(...bassEntries.map((e) => e.y));
          const maxStemDownTip = Math.max(
            ...bassEntries.filter((e) => !isWhole && e.step >= 4).map((e) => e.y + stemLen),
            -Infinity
          );
          const pillY = Math.max(maxHeadY + 21, maxStemDownTip + 13);
          const has8vb = bassEntries.some((e) => e.octaveTag === '8vb');
          const neededBottom = pillY + (has8vb ? 20 : 12) + (step.lyric ? 24 : 0);
          const overflow = neededBottom - baseViewHeight;
          if (overflow > maxBottomOverflow) maxBottomOverflow = overflow;
        } else if (hasTreble) {
          const b = bassEntries[0];
          const defaultUpY = isWhole ? b.y - 21 : b.step < 4 ? b.y - 46 : b.y - 21;
          if (defaultUpY < maxTrebleHeadY + 20) {
            const flippedY = !isWhole && b.step >= 4 ? b.y + 46 : b.y + 21;
            const neededBottom =
              flippedY + (b.octaveTag === '8vb' ? 20 : 12) + (step.lyric ? 24 : 0);
            const overflow = neededBottom - baseViewHeight;
            if (overflow > maxBottomOverflow) maxBottomOverflow = overflow;
          }
        }
      }
    }
    return {
      topPad: Math.max(0, Math.ceil(-minTopNeeded)),
      bottomPad: Math.max(0, Math.ceil(maxBottomOverflow))
    };
  }, [steps, clef, keySignature, showFingerNumbers, baseTrebleBottomY, baseBassBottomY, baseViewHeight]);

  const viewHeight = baseViewHeight + topPad + bottomPad;
  const trebleBottomY = baseTrebleBottomY + topPad;
  const bassBottomY = baseBassBottomY + topPad;

  // Precompute all immutable engraving geometry once per song/layout (zero music math during playback)
  const { precomputedSteps, isSorted, maxStepDuration } = useMemo(() => {
    let sorted = true;
    let maxDur = 4;
    const out: PrecomputedStepGeometry[] = new Array(steps.length);

    for (let i = 0; i < steps.length; i++) {
      const step = steps[i];
      if (step.duration > maxDur) maxDur = step.duration;
      if (i > 0 && step.beat < steps[i - 1].beat) sorted = false;

      const isWhole = step.duration >= 3.5;
      const isHalf = step.duration >= 1.8 && step.duration < 3.5;
      const isGrace = step.duration <= 0.15;
      const isEighth = step.duration <= 0.6;
      const isSixteenth = step.duration <= 0.35;
      const isDotted = Math.abs(step.duration - 1.5) < 0.1 || Math.abs(step.duration - 3) < 0.1;
      const preferFlat = keySignature === 'F' || Boolean(step.lyric?.includes('♭'));
      const stemLen = isGrace ? 32 : 36;
      const tailWidth = step.duration >= 1.5 ? Math.max(18, step.duration * pxPerBeat - 22) : 0;

      const rawLayouts = step.notes.map((n, nIdx) => {
        const { y, staff, step: stepPos, octaveTag } = resolveNoteStaffGeometry(
          n.midi,
          n.hand,
          preferFlat,
          clef,
          trebleBottomY,
          bassBottomY
        );
        return { n, nIdx, y, staff, stepPos, octaveTag };
      });

      const chordPills: PrecomputedChordPill[] = [];
      const staffWithChordPill = new Set<'treble' | 'bass'>();
      const trebleInStep = rawLayouts.filter((e) => e.staff === 'treble');
      const maxTrebleHeadYInStep =
        trebleInStep.length > 0 ? Math.max(...trebleInStep.map((e) => e.y)) : -Infinity;

      for (const staff of ['treble', 'bass'] as const) {
        const group = rawLayouts.filter((e) => e.staff === staff);
        if (group.length < 2) continue;
        const sortedGroup = [...group].sort((a, b) => a.n.midi - b.n.midi);
        const fingerLabel = sortedGroup
          .map((e) => e.n.finger)
          .filter((f): f is 1 | 2 | 3 | 4 | 5 => f !== undefined)
          .join('·');
        if (!showFingerNumbers || !fingerLabel) continue;
        staffWithChordPill.add(staff);
        const pillW = Math.max(24, fingerLabel.length * 5.6 + 10);
        if (staff === 'treble') {
          const minHeadY = Math.min(...group.map((e) => e.y));
          const minStemUpTip = Math.min(
            ...group.filter((e) => !isWhole && e.stepPos < 4).map((e) => e.y - stemLen),
            Infinity
          );
          const pillY = Math.max(12, Math.min(minHeadY - 21, minStemUpTip - 13));
          const oct =
            group.find((e) => e.octaveTag === '15ma')?.octaveTag ??
            group.find((e) => e.octaveTag === '8va')?.octaveTag ??
            null;
          const octY = Math.max(10, pillY - 12);
          chordPills.push({
            key: `${step.id}-pill-treble`,
            y: pillY,
            label: fingerLabel,
            pillW,
            octaveTag: oct,
            octY
          });
        } else {
          const maxHeadY = Math.max(...group.map((e) => e.y));
          const maxStemDownTip = Math.max(
            ...group.filter((e) => !isWhole && e.stepPos >= 4).map((e) => e.y + stemLen),
            -Infinity
          );
          const pillY = Math.min(
            step.lyric ? viewHeight - 30 : viewHeight - 12,
            Math.max(maxHeadY + 21, maxStemDownTip + 13)
          );
          const oct = group.find((e) => e.octaveTag === '8vb')?.octaveTag ?? null;
          const octY = Math.min(step.lyric ? viewHeight - 25 : viewHeight - 5, pillY + 18);
          chordPills.push({
            key: `${step.id}-pill-bass`,
            y: pillY,
            label: fingerLabel,
            pillW,
            octaveTag: oct,
            octY
          });
        }
      }

      const seenStaffSteps = new Map<string, number>();
      const headRx = isGrace ? 8.5 : 11;
      const headRy = isGrace ? 6.5 : 8.2;
      const f1CtrlX = isGrace ? 10 : 12.5;
      const f1CtrlY = isGrace ? 6 : 8;
      const f1EndX = isGrace ? 6 : 7.5;
      const f1EndY = isGrace ? 15 : 19;
      const f2StartY = isGrace ? 6 : 7;
      const f2CtrlY = isGrace ? 12 : 15;
      const f2EndY = isGrace ? 21 : 26;

      const notes: PrecomputedNoteGeometry[] = rawLayouts.map(
        ({ n, nIdx, y, staff, stepPos, octaveTag }) => {
          const slotKey = `${staff}:${stepPos}`;
          const slotIdx = seenStaffSteps.get(slotKey) ?? 0;
          seenStaffSteps.set(slotKey, slotIdx + 1);
          const slotOffsetX = slotIdx * 16;
          const stemUp = stepPos < 4;
          const hasChordPill = staffWithChordPill.has(staff);
          const accidentalGlyph = getAccidentalForMidi(n.midi, keySignature, preferFlat);
          const stemOffsetX = stemUp ? (isGrace ? 7.5 : 9.5) : -(isGrace ? 7.5 : 9.5);

          const singleBassFlipped =
            !hasChordPill &&
            staff === 'bass' &&
            trebleInStep.length > 0 &&
            showFingerNumbers &&
            Boolean(n.finger) &&
            (isWhole ? y - 21 : stemUp ? y - 46 : y - 21) < maxTrebleHeadYInStep + 20;
          const fingerY = singleBassFlipped
            ? !isWhole && !stemUp
              ? y + 46
              : y + 21
            : isWhole
              ? Math.max(14, y - 21)
              : stemUp
                ? Math.max(14, y - 46)
                : Math.max(14, y - 21);

          const octaveY =
            octaveTag === '8vb'
              ? Math.min(
                  step.lyric ? viewHeight - 25 : viewHeight - 5,
                  singleBassFlipped ? fingerY + 18 : y + 20
                )
              : showFingerNumbers && n.finger
                ? Math.max(10, y - 34)
                : Math.max(11, y - 14);

          const staffBottomY = staff === 'treble' ? trebleBottomY : bassBottomY;

          return {
            nIdx,
            midi: n.midi,
            finger: n.finger,
            y,
            staff,
            stepPos,
            octaveTag,
            slotOffsetX,
            stemUp,
            hasChordPill,
            accidentalGlyph,
            headRx,
            headRy,
            stemOffsetX,
            f1CtrlX,
            f1CtrlY,
            f1EndX,
            f1EndY,
            f2StartY,
            f2CtrlY,
            f2EndY,
            fingerY,
            octaveY,
            ledgerYs: computeLedgerYs(stepPos, staffBottomY),
            solfegeShort: midiToSolfege(n.midi).replace('#', ''),
            colorHex: getNoteColor(n.midi).hex
          };
        }
      );

      out[i] = {
        id: step.id,
        beat: step.beat,
        duration: step.duration,
        lyric: step.lyric,
        isWhole,
        isHalf,
        isGrace,
        isEighth,
        isSixteenth,
        isDotted,
        stemLen,
        tailWidth,
        notes,
        chordPills
      };
    }

    return { precomputedSteps: out, isSorted: sorted, maxStepDuration: maxDur };
  }, [steps, clef, keySignature, showFingerNumbers, trebleBottomY, bassBottomY, viewHeight, pxPerBeat]);

  // Memoize measure barlines (honoring optional pickup/anacrusis)
  const measureBeats = useMemo(() => {
    const lastStep = steps[steps.length - 1];
    const totalBeats = lastStep ? lastStep.beat + lastStep.duration + 2 : 8;
    const beatsPerMeasure = timeSignature[0] || 4;
    const firstBarBeat =
      pickupBeats > 0 && pickupBeats < beatsPerMeasure ? pickupBeats : beatsPerMeasure;
    const list: number[] = [];
    for (let b = firstBarBeat; b <= totalBeats; b += beatsPerMeasure) {
      list.push(Math.round(b * 1e6) / 1e6);
    }
    return list;
  }, [steps, timeSignature, pickupBeats]);

  // Adaptive chunk span capped so the GPU scrolling SVG texture stays well below 4096px even on 2x iPad
  const chunkBeats = Math.max(3, Math.floor(540 / pxPerBeat));
  const clipSpanWidth = VIEW_WIDTH - header.clipX - 10;
  const chunkMinX = header.clipX - 120;
  const chunkMaxX = VIEW_WIDTH + 60 + chunkBeats * pxPerBeat;
  const chunkSvgWidth = chunkMaxX - chunkMinX;

  const [clockAnchorBeat, setClockAnchorBeat] = useState<number>(() =>
    playbackClock ? playbackClock.getBeat() : currentBeat
  );
  const anchorBeat = playbackClock ? clockAnchorBeat : currentBeat;

  const scrollTrackRef = useRef<HTMLDivElement | null>(null);
  const anchorBeatRef = useRef<number>(anchorBeat);
  const requestedAnchorRef = useRef<number>(anchorBeat);
  const pxPerBeatRef = useRef<number>(pxPerBeat);
  const chunkSvgWidthRef = useRef<number>(chunkSvgWidth);
  const prevStepsRef = useRef<SongStep[]>(steps);
  anchorBeatRef.current = anchorBeat;
  pxPerBeatRef.current = pxPerBeat;
  chunkSvgWidthRef.current = chunkSvgWidth;

  const applyScrollTransform = (liveBeat: number, anchor: number) => {
    const el = scrollTrackRef.current;
    if (!el) return;
    const dxSvg = -(liveBeat - anchor) * pxPerBeatRef.current;
    const translateXPct = (dxSvg / chunkSvgWidthRef.current) * 100;
    el.style.transform = `translate3d(${translateXPct}%, 0, 0)`;
  };

  // Rebase immediately when song changes or discrete currentBeat jumps outside active chunk
  useIsomorphicLayoutEffect(() => {
    const stepsChanged = prevStepsRef.current !== steps;
    prevStepsRef.current = steps;
    if (!playbackClock) return;
    const liveBeat = playbackClock.getBeat();
    const delta = liveBeat - anchorBeatRef.current;
    if (stepsChanged || delta >= chunkBeats || delta < -0.5) {
      requestedAnchorRef.current = liveBeat;
      setClockAnchorBeat(liveBeat);
    }
    applyScrollTransform(liveBeat, anchorBeatRef.current);
  }, [steps, currentBeat, playbackClock, chunkBeats]);

  // Synchronously align GPU transform before paint whenever anchorBeat or geometry updates (zero 1-frame snap)
  useIsomorphicLayoutEffect(() => {
    if (!playbackClock) return;
    anchorBeatRef.current = anchorBeat;
    requestedAnchorRef.current = anchorBeat;
    applyScrollTransform(playbackClock.getBeat(), anchorBeat);
  }, [anchorBeat, playbackClock, pxPerBeat, chunkSvgWidth]);

  // Subscribe directly to master playbackClock (0 React renders per frame)
  useEffect(() => {
    if (!playbackClock) return;
    const onBeat = (liveBeat: number) => {
      applyScrollTransform(liveBeat, anchorBeatRef.current);
      const reqDelta = liveBeat - requestedAnchorRef.current;
      if (reqDelta >= chunkBeats || reqDelta < -0.5) {
        requestedAnchorRef.current = liveBeat;
        setClockAnchorBeat(liveBeat);
      }
    };
    onBeat(playbackClock.getBeat());
    return playbackClock.subscribe(onBeat);
  }, [playbackClock, chunkBeats]);

  // Binary-search visible measure barlines for the active anchor/chunk
  const visibleBarlines = useMemo(() => {
    const minX = playbackClock ? chunkMinX : 100;
    const maxX = playbackClock ? chunkMaxX : VIEW_WIDTH + 40;
    const minBeat = anchorBeat + (minX - header.playheadX) / pxPerBeat;
    const maxBeat = anchorBeat + (maxX - header.playheadX) / pxPerBeat;
    const startIdx = findFirstNumberAtOrAfter(measureBeats, minBeat);
    const out: Array<{ beat: number; x: number }> = [];
    for (let i = startIdx; i < measureBeats.length; i++) {
      const mb = measureBeats[i];
      if (mb > maxBeat) break;
      const x = header.playheadX + (mb - anchorBeat) * pxPerBeat;
      if (x >= minX && x <= maxX) {
        out.push({ beat: mb, x });
      }
    }
    return out;
  }, [measureBeats, anchorBeat, playbackClock, chunkMinX, chunkMaxX, header.playheadX, pxPerBeat]);

  // Binary-search visible steps for the active anchor/chunk
  const visibleStepEntries = useMemo(() => {
    const out: Array<{ idx: number; x: number }> = [];
    if (!playbackClock) {
      // Static/SSR render path: exact [90, VIEW_WIDTH + 60] visibility bounds
      const minBeat = anchorBeat + (90 - header.playheadX) / pxPerBeat;
      const maxBeat = anchorBeat + (VIEW_WIDTH + 60 - header.playheadX) / pxPerBeat;
      const startIdx = isSorted ? findFirstStepAtOrAfter(steps, minBeat) : 0;
      for (let i = startIdx; i < steps.length; i++) {
        const beat = steps[i].beat;
        if (isSorted && beat > maxBeat) break;
        const x = header.playheadX + (beat - anchorBeat) * pxPerBeat;
        if (x >= 90 && x <= VIEW_WIDTH + 60) {
          out.push({ idx: i, x });
        }
      }
      return out;
    }

    const minBeatForHeads = anchorBeat + (chunkMinX - header.playheadX) / pxPerBeat;
    const maxBeat = anchorBeat + (chunkMaxX - header.playheadX) / pxPerBeat;
    const startIdx = isSorted
      ? findFirstStepAtOrAfter(steps, minBeatForHeads - maxStepDuration)
      : 0;

    for (let i = startIdx; i < steps.length; i++) {
      const step = steps[i];
      if (isSorted && step.beat > maxBeat) break;
      const x = header.playheadX + (step.beat - anchorBeat) * pxPerBeat;
      const tailExtent = step.duration >= 1.5 ? step.duration * pxPerBeat : 0;
      if (x <= chunkMaxX && x + tailExtent >= chunkMinX) {
        out.push({ idx: i, x });
      }
    }
    return out;
  }, [
    steps,
    anchorBeat,
    playbackClock,
    isSorted,
    maxStepDuration,
    chunkMinX,
    chunkMaxX,
    header.playheadX,
    pxPerBeat
  ]);

  const barY1 = clef === 'bass' ? bassBottomY - 4 * LINE_GAP : trebleBottomY - 4 * LINE_GAP;
  const barY2 = clef === 'treble' ? trebleBottomY : bassBottomY;

  // Live microphone / wrong note ghosts on the playhead
  const ghostNodes = useMemo(() => {
    const ghosts: Array<{ midi: number; isWrong: boolean }> = [];
    const seen = new Set<number>();
    if (wrongMidi !== null && wrongMidi >= 21 && wrongMidi <= 108) {
      ghosts.push({ midi: wrongMidi, isWrong: true });
      seen.add(wrongMidi);
    }
    const liveList = heardMidis.length > 0 ? heardMidis : heardMidi !== null ? [heardMidi] : [];
    for (const m of liveList) {
      if (m < 21 || m > 108 || seen.has(m)) continue;
      seen.add(m);
      ghosts.push({ midi: m, isWrong: false });
    }
    if (ghosts.length === 0) return null;

    return (
      <g opacity={0.94}>
        {ghosts.map(({ midi: ghostMidi, isWrong: isWrongGhost }) => {
          const { y, staff, step: ghostStep, octaveTag: ghostOctaveTag } = resolveNoteStaffGeometry(
            ghostMidi,
            undefined,
            false,
            clef,
            trebleBottomY,
            bassBottomY
          );
          const clampedY = Math.max(16, Math.min(viewHeight - 16, y));
          const fillHex = isWrongGhost ? '#f43f5e' : '#f59e0b';
          const haloHex = isWrongGhost ? '#fda4af' : '#fbbf24';
          const staffBottomY = staff === 'treble' ? trebleBottomY : bassBottomY;
          const ledgerYs = y >= 8 && y <= viewHeight - 8 ? computeLedgerYs(ghostStep, staffBottomY) : [];

          return (
            <g key={`ghost-${ghostMidi}`}>
              {ledgerYs.map((ly, i) => (
                <line
                  key={`ledger-${i}`}
                  x1={header.playheadX - 16}
                  y1={ly}
                  x2={header.playheadX + 16}
                  y2={ly}
                  stroke="#6d4c8c"
                  strokeWidth={1.8}
                />
              ))}
              {ghostOctaveTag && (
                <text
                  x={header.playheadX}
                  y={
                    ghostOctaveTag === '8vb'
                      ? Math.min(viewHeight - 4, clampedY + 22)
                      : Math.max(10, clampedY - 16)
                  }
                  fontSize="8.5"
                  fontWeight="900"
                  fontStyle="italic"
                  textAnchor="middle"
                  fill={fillHex}
                >
                  {ghostOctaveTag}
                </text>
              )}
              <circle cx={header.playheadX} cy={clampedY} r={17} fill={haloHex} opacity={0.34} />
              {isBlackKey(ghostMidi) && (
                <text
                  x={header.playheadX - 15}
                  y={clampedY + 6}
                  fontSize="18"
                  fontWeight="900"
                  textAnchor="end"
                  fill={fillHex}
                >
                  ♯
                </text>
              )}
              <ellipse
                cx={header.playheadX}
                cy={clampedY}
                rx={12.5}
                ry={9}
                transform={`rotate(-14 ${header.playheadX} ${clampedY})`}
                fill={fillHex}
                stroke="#ffffff"
                strokeWidth={2.2}
              />
              <text
                x={header.playheadX}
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
  }, [wrongMidi, heardMidi, heardMidis, clef, trebleBottomY, bassBottomY, viewHeight, header.playheadX]);

  const activeStep = steps[activeStepIndex];

  const scrollingContent = (
    <>
      {/* Measure barlines */}
      {visibleBarlines.map(({ beat: mb, x }) => (
        <line
          key={`bar-${mb}`}
          x1={x}
          y1={barY1}
          x2={x}
          y2={barY2}
          stroke="#b7a4cf"
          strokeWidth={1.6}
        />
      ))}

      {/* Song Steps */}
      {visibleStepEntries.map(({ idx, x }) => {
        const geom = precomputedSteps[idx];
        const status = stepStatuses[geom.id] ?? 'pending';
        return (
          <SheetStepGroup
            key={geom.id}
            geom={geom}
            x={x}
            status={status}
            isActive={idx === activeStepIndex}
            showNoteNames={showNoteNames}
            showFingerNumbers={showFingerNumbers}
            colorizeNotes={colorizeNotes}
            viewHeight={viewHeight}
            clampTailMinX={playbackClock ? chunkMinX : undefined}
          />
        );
      })}
    </>
  );

  return (
    <div
      className="relative w-full rounded-3xl shadow-tactile-card border-2 overflow-hidden no-select"
      style={{
        backgroundColor: 'var(--sheet-bg, #fffdfb)',
        borderColor: 'var(--sheet-border, #e9d5ff)',
        contain: 'layout style paint'
      }}
    >
      {/* Cute theme-aware target callout pill in top-right (no backdrop-blur over animated SVG) */}
      {!hideCallout && activeStep && (
        <div
          className="absolute top-2 right-3 z-20 flex items-center gap-2 px-3 py-1 rounded-full text-xs sm:text-sm font-display font-bold shadow-sm border"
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

      <div className="relative w-full">
        <svg
          viewBox={`0 0 ${VIEW_WIDTH} ${viewHeight}`}
          className="w-full h-auto block"
          preserveAspectRatio="xMidYMid meet"
        >
          <SheetStaticChrome
            clef={clef}
            isGrand={isGrand}
            keySignature={keySignature}
            timeSignature={timeSignature}
            header={header}
            viewHeight={viewHeight}
            trebleBottomY={trebleBottomY}
            bassBottomY={bassBottomY}
            includeNotesClip={!playbackClock}
          />

          {ghostNodes}

          {/* Static / SSR path: single SVG with native clipPath (100% test-compatible) */}
          {!playbackClock && <g clipPath="url(#notesClip)">{scrollingContent}</g>}
        </svg>

        {/* Live playback path: stationary HTML clip box + GPU-composited translate3d SVG chunk */}
        {playbackClock && (
          <div
            className="pointer-events-none absolute inset-y-0 z-10 overflow-hidden"
            style={{
              left: `${(header.clipX / VIEW_WIDTH) * 100}%`,
              right: `${(10 / VIEW_WIDTH) * 100}%`,
              contain: 'layout style paint'
            }}
          >
            <div
              ref={scrollTrackRef}
              className="absolute top-0 bottom-0"
              style={{
                left: `${((chunkMinX - header.clipX) / clipSpanWidth) * 100}%`,
                width: `${(chunkSvgWidth / clipSpanWidth) * 100}%`,
                willChange: isPlaying ? 'transform' : undefined
              }}
            >
              <svg
                viewBox={`${chunkMinX} 0 ${chunkSvgWidth} ${viewHeight}`}
                preserveAspectRatio="none"
                className="w-full h-full block"
              >
                {scrollingContent}
              </svg>
            </div>
          </div>
        )}
      </div>
    </div>
  );
});
