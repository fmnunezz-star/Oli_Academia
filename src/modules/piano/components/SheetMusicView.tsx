import React from 'react';
import { ClefType, SongStep } from '../types/music';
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
  pickupBeats = 0,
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
  const pxPerBeat = React.useMemo(
    () => getPixelsPerBeat(timeSignature, steps),
    [timeSignature, steps]
  );
  const header = getHeaderLayout(keySignature);
  const viewWidth = 960;
  const baseViewHeight = isGrand ? (compact ? 226 : 256) : compact ? 168 : 200;

  // Bottom staff line Y positions (plus headroom if melody soars above F5/E6/E7 or chord pills stack)
  const baseTrebleBottomY = isGrand ? (compact ? 92 : 104) : compact ? 110 : 124;
  const baseBassBottomY = isGrand ? (compact ? 188 : 210) : compact ? 110 : 124;
  const { topPad, bottomPad } = React.useMemo(() => {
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
        const staff: 'treble' | 'bass' =
          clef === 'bass'
            ? 'bass'
            : clef === 'treble'
              ? 'treble'
              : n.hand === 'left' || (n.hand === undefined && n.midi < 57)
                ? 'bass'
                : 'treble';
        const { stepShift, octaveTag } = getOctaveDisplay(n.midi, staff);
        const rawSt = getStaffStep(n.midi, staff) + stepShift;
        const st = preferFlat && isBlackKey(n.midi) ? rawSt + 1 : rawSt;
        const staffBottomY = staff === 'treble' ? baseTrebleBottomY : baseBassBottomY;
        const entry = { y: staffBottomY - st * HALF_STEP, step: st, finger: n.finger, octaveTag };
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

  const getNoteY = (
    midi: number,
    hand?: 'right' | 'left',
    preferFlat = false
  ): { y: number; staff: 'treble' | 'bass'; step: number; octaveTag: '15ma' | '8va' | '8vb' | null } => {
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
  };

  // Compute total beats for measure barlines (honoring optional pickup/anacrusis)
  const lastStep = steps[steps.length - 1];
  const totalBeats = lastStep ? lastStep.beat + lastStep.duration + 2 : 8;
  const beatsPerMeasure = timeSignature[0] || 4;
  const firstBarBeat =
    pickupBeats > 0 && pickupBeats < beatsPerMeasure ? pickupBeats : beatsPerMeasure;
  const measureBeats: number[] = [];
  for (let b = firstBarBeat; b <= totalBeats; b += beatsPerMeasure) {
    measureBeats.push(Math.round(b * 1e6) / 1e6);
  }

  const beatToX = (beat: number) => header.playheadX + (beat - currentBeat) * pxPerBeat;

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

  const renderLedgerLinesForStep = (x: number, step: number, staff: 'treble' | 'bass') => {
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
            <rect x={header.clipX} y={0} width={viewWidth - header.clipX - 10} height={viewHeight} />
          </clipPath>
        </defs>

        {/* Left clef soft warm lilac backdrop */}
        <rect x={0} y={0} width={header.headerWidth} height={viewHeight} fill="#faf5ff" />
        <line x1={header.headerWidth} y1={10} x2={header.headerWidth} y2={viewHeight - 10} stroke="#e9d5ff" strokeWidth={1.6} />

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
          getKeySignatureSpecs(keySignature, 'treble').map((glyph, idx) => (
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
          getKeySignatureSpecs(keySignature, 'bass').map((glyph, idx) => (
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

        {/* Live Microphone / Wrong Note Ghost Indicators on the playhead (supports polyphonic chords!) */}
        {(() => {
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
                const { y, staff, step: ghostStep, octaveTag: ghostOctaveTag } = getNoteY(ghostMidi);
                const clampedY = Math.max(16, Math.min(viewHeight - 16, y));
                const fillHex = isWrongGhost ? '#f43f5e' : '#f59e0b';
                const haloHex = isWrongGhost ? '#fda4af' : '#fbbf24';
                return (
                  <g key={`ghost-${ghostMidi}`}>
                    {y >= 8 && y <= viewHeight - 8 && renderLedgerLinesForStep(header.playheadX, ghostStep, staff)}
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
            const isGrace = step.duration <= 0.15;
            const isEighth = step.duration <= 0.6;
            const isSixteenth = step.duration <= 0.35;
            const isDotted = Math.abs(step.duration - 1.5) < 0.1 || Math.abs(step.duration - 3) < 0.1;

            const preferFlat = keySignature === 'F' || Boolean(step.lyric?.includes('♭'));
            const seenStaffSteps = new Map<string, number>();
            const stemLen = isGrace ? 32 : 36;
            const noteLayouts = step.notes.map((n, nIdx) => {
              const { y, staff, step: stepPos, octaveTag } = getNoteY(n.midi, n.hand, preferFlat);
              return { n, nIdx, y, staff, stepPos, octaveTag };
            });
            const chordPills: Array<{
              key: string;
              staff: 'treble' | 'bass';
              y: number;
              label: string;
              octaveTag: '15ma' | '8va' | '8vb' | null;
            }> = [];
            const staffWithChordPill = new Set<'treble' | 'bass'>();
            const trebleInStep = noteLayouts.filter((e) => e.staff === 'treble');
            const maxTrebleHeadYInStep =
              trebleInStep.length > 0 ? Math.max(...trebleInStep.map((e) => e.y)) : -Infinity;
            for (const staff of ['treble', 'bass'] as const) {
              const group = noteLayouts.filter((e) => e.staff === staff);
              if (group.length < 2) continue;
              const sorted = [...group].sort((a, b) => a.n.midi - b.n.midi);
              const fingerLabel = sorted
                .map((e) => e.n.finger)
                .filter((f): f is 1 | 2 | 3 | 4 | 5 => f !== undefined)
                .join('·');
              if (!showFingerNumbers || !fingerLabel) continue;
              staffWithChordPill.add(staff);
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
                chordPills.push({ key: `${step.id}-pill-treble`, staff, y: pillY, label: fingerLabel, octaveTag: oct });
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
                chordPills.push({ key: `${step.id}-pill-bass`, staff, y: pillY, label: fingerLabel, octaveTag: oct });
              }
            }

            return (
              <g key={step.id}>
                {/* Duration tail bar (subtle guide showing how long to hold) */}
                {step.duration >= 1.5 && step.notes.map((n, nIdx) => {
                  const { y } = getNoteY(n.midi, n.hand, preferFlat);
                  const tailWidth = Math.max(18, step.duration * pxPerBeat - 22);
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

                {noteLayouts.map(({ n, nIdx, y, staff, stepPos, octaveTag }) => {
                  const slotKey = `${staff}:${stepPos}`;
                  const slotIdx = seenStaffSteps.get(slotKey) ?? 0;
                  seenStaffSteps.set(slotKey, slotIdx + 1);
                  const nx = x + slotIdx * 16;
                  const stemUp = stepPos < 4;
                  const hasChordPill = staffWithChordPill.has(staff);
                  const accidentalGlyph = getAccidentalForMidi(n.midi, keySignature, preferFlat);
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
                  const headRx = isGrace ? 8.5 : 11;
                  const headRy = isGrace ? 6.5 : 8.2;
                  const stemX = stemUp ? nx + (isGrace ? 7.5 : 9.5) : nx - (isGrace ? 7.5 : 9.5);
                  const f1CtrlX = isGrace ? 10 : 12.5;
                  const f1CtrlY = isGrace ? 6 : 8;
                  const f1EndX = isGrace ? 6 : 7.5;
                  const f1EndY = isGrace ? 15 : 19;
                  const f2StartY = isGrace ? 6 : 7;
                  const f2CtrlY = isGrace ? 12 : 15;
                  const f2EndY = isGrace ? 21 : 26;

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

                  return (
                    <g key={`${step.id}-${nIdx}`}>
                      {/* Ledger lines */}
                      {renderLedgerLinesForStep(nx, stepPos, staff)}

                      {/* Compact 8va / 15ma / 8vb marker clear of finger bubbles and lyrics */}
                      {octaveTag && !hasChordPill && (
                        <text
                          x={nx}
                          y={
                            octaveTag === '8vb'
                              ? Math.min(
                                  step.lyric ? viewHeight - 25 : viewHeight - 5,
                                  singleBassFlipped ? fingerY + 18 : y + 20
                                )
                              : showFingerNumbers && n.finger
                                ? Math.max(10, y - 34)
                                : Math.max(11, y - 14)
                          }
                          fontSize="8.5"
                          fontWeight="900"
                          fontStyle="italic"
                          textAnchor="middle"
                          fill="#7e22ce"
                        >
                          {octaveTag}
                        </text>
                      )}

                      {/* Active glowing halo */}
                      {isActive && status === 'pending' && (
                        <circle
                          cx={nx}
                          cy={y}
                          r={isGrace ? 14 : 18}
                          fill={fillColor}
                          opacity={0.22}
                        />
                      )}

                      {/* Sharp, Flat, or Natural accidental (right-anchored clear of notehead & prev flag) */}
                      {accidentalGlyph && (
                        <text
                          x={isGrace ? nx - 11 : nx - 13}
                          y={isSixteenth || isGrace ? y + 5 : y + 6}
                          fontSize={isGrace ? '13' : isSixteenth ? '13.5' : '18'}
                          fontWeight="900"
                          textAnchor="end"
                          fill={fillColor}
                        >
                          {accidentalGlyph}
                        </text>
                      )}

                      {/* Stem & Eighth / Sixteenth Flags */}
                      {!isWhole && (
                        <>
                          <line
                            x1={stemX}
                            y1={y}
                            x2={stemX}
                            y2={stemUp ? y - stemLen : y + stemLen}
                            stroke={fillColor}
                            strokeWidth={isGrace ? 2 : 2.5}
                            strokeLinecap="round"
                          />
                          {isEighth && (
                            <path
                              d={
                                stemUp
                                  ? `M ${stemX} ${y - stemLen} Q ${stemX + f1CtrlX} ${y - stemLen + f1CtrlY} ${stemX + f1EndX} ${y - stemLen + f1EndY}`
                                  : `M ${stemX} ${y + stemLen} Q ${stemX + f1CtrlX + 1} ${y + stemLen - f1CtrlY} ${stemX + f1EndX + 1} ${y + stemLen - f1EndY}`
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
                                stemUp
                                  ? `M ${stemX} ${y - stemLen + f2StartY} Q ${stemX + f1CtrlX} ${y - stemLen + f2CtrlY} ${stemX + f1EndX} ${y - stemLen + f2EndY}`
                                  : `M ${stemX} ${y + stemLen - f2StartY} Q ${stemX + f1CtrlX + 1} ${y + stemLen - f2CtrlY} ${stemX + f1EndX + 1} ${y + stemLen - f2EndY}`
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
                        cy={y}
                        rx={headRx}
                        ry={headRy}
                        transform={`rotate(-14 ${nx} ${y})`}
                        fill={isWhole || isHalf ? '#ffffff' : fillColor}
                        stroke={fillColor}
                        strokeWidth={isWhole || isHalf ? 3.2 : 1.5}
                      />

                      {/* Dot for dotted notes */}
                      {isDotted && (
                        <circle cx={nx + 16} cy={y - 2} r={3} fill={fillColor} />
                      )}

                      {/* Note name badge inside/near note */}
                      {showNoteNames && !isGrace && (
                        <text
                          x={nx}
                          y={y + 3.8}
                          fontSize="9.5"
                          fontWeight="900"
                          textAnchor="middle"
                          fill={isWhole || isHalf ? fillColor : '#ffffff'}
                        >
                          {midiToSolfege(n.midi).replace('#', '')}
                        </text>
                      )}

                      {/* Finger number bubble (single notes; multi-note same-staff chords use compact chordPills) */}
                      {showFingerNumbers && n.finger && !hasChordPill && (
                          <g>
                            <circle
                              cx={nx}
                              cy={fingerY}
                              r={8.5}
                              fill={status === 'hit' ? '#10b981' : '#4c1d73'}
                              opacity={0.94}
                            />
                            <text
                              x={nx}
                              y={fingerY + 3.5}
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
                {chordPills.map((pill) => {
                  const pillW = Math.max(24, pill.label.length * 5.6 + 10);
                  const octY =
                    pill.octaveTag === '8vb'
                      ? Math.min(step.lyric ? viewHeight - 25 : viewHeight - 5, pill.y + 18)
                      : Math.max(10, pill.y - 12);
                  return (
                    <g key={pill.key}>
                      {pill.octaveTag && (
                        <text
                          x={x}
                          y={octY}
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
                        x={x - pillW / 2}
                        y={pill.y - 8}
                        width={pillW}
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
