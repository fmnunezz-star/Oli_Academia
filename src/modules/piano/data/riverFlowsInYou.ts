import type { StepExpression } from '../types/music';
import type { StepInput } from './advancedCourses';

/**
 * Yiruma — River Flows in You (complete 47-bar arrangement in A major / F# minor, 4/4),
 * crafted after Kassia's "The Best: Reminiscent 10th Anniversary" rendition
 * (https://www.youtube.com/watch?v=owl5oyzchKk):
 *
 *  - Bars  1–4:  Poetic Opening Question I & II (F#m -> D, lingering held D5 + delicate pickups)
 *  - Bars  5–8:  Theme A1 (complete syncopated sigh + inner A4 echoes + A/E answer)
 *  - Bars  9–12: Theme A2 (soaring C#6–B5 crest + cascading pickup into the river)
 *  - Bars 13–20: River Section I (full 8 bars of 16th-note waves climbing to E6)
 *  - Bar  21:    Breath / Fermata (quiet exhale before the return)
 *  - Bars 22–25: Theme A1' (richer inner voices E4 / C#4 / F#4 + sparkling 16th echoes)
 *  - Bars 26–29: Theme A2' (soaring C#6–B5 + rolling 16th transition into climax)
 *  - Bars 30–37: River Section II — Grand Climax (8 bars, expanded 16th-note waves & E6 peaks)
 *  - Bars 38–41: Gentle Reprise (intimate return slowing softly)
 *  - Bars 42–45: Poetic Finale (tender C#6–B5 farewell resolving down to B4)
 *  - Bars 46–47: Ritardando Ending (rising F#m arpeggio & glowing final chord)
 *
 * Shared by both Academia (Nivel 6) and Cancionero Libre.
 * - Fácil: Complete 47 bars (188 beats) transposed -9 semitones into C major / A minor
 *          (100% white keys, fits inside Oli's 49-key range Do2..Do6, simplified to >= 8th notes).
 * - Intermedio: Complete 47 bars (188 beats) in original A major / F# minor (right hand solo).
 * - Avanzado / Difícil: Complete 47 bars (188 beats) at 2 hands with full arpeggiated bass
 *          strictly below A3 (midi < 57) for clean Grand Staff separation and expressive pedal.
 */

export const RIVER_FLOWS_FACIL_BPM = 58;
export const RIVER_FLOWS_INTERMEDIO_BPM = 62;
export const RIVER_FLOWS_AVANZADO_BPM = 64;

type Finger = 1 | 2 | 3 | 4 | 5;

interface TimedEvent {
  beat: number;
  notes: string[];
  fingers: Finger[];
  lyric?: string;
  expr?: StepExpression;
}

const TOTAL_BEATS = 47 * 4; // 188 beats (exact 47 bars of 4/4)

/**
 * Append sequential RH or LH steps starting at `startBeat` and return the ending beat.
 * Keeps every phrase's exact internal rhythm readable and easy to audit bar-by-bar.
 */
function roundVel(v: number): number {
  return Math.max(0.05, Math.min(1, Math.round(v * 100) / 100));
}

function pushSeq(
  target: TimedEvent[],
  startBeat: number,
  items: Array<[string | string[], number, (Finger | Finger[])?, string?, StepExpression?]>
): number {
  let b = startBeat;
  for (const [rawNotes, dur, rawFingers, lyric, expr] of items) {
    const notes = Array.isArray(rawNotes) ? rawNotes : [rawNotes];
    const fingers: Finger[] = Array.isArray(rawFingers)
      ? rawFingers
      : rawFingers !== undefined
        ? [rawFingers]
        : notes.map(() => 1);
    const cleanExpr =
      expr && expr.velocity !== undefined ? { ...expr, velocity: roundVel(expr.velocity) } : expr;
    target.push({ beat: roundBeat(b), notes, fingers, lyric, expr: cleanExpr });
    b += dur;
  }
  return roundBeat(b);
}

function roundBeat(b: number): number {
  return Math.round(b * 1000) / 1000;
}

/**
 * Merge simultaneous timed note streams (e.g., RH melody + LH arpeggiated bass) into a
 * strictly sequential `StepInput[]` timeline covering `[0, totalBeats]` with zero gaps or drift.
 */
function mergeTimeline(
  rhEvents: TimedEvent[],
  lhEvents: TimedEvent[],
  totalBeats: number
): StepInput[] {
  const byBeat = new Map<
    number,
    {
      lhNotes: string[];
      lhFingers: Finger[];
      rhNotes: string[];
      rhFingers: Finger[];
      lyric?: string;
      pedal?: boolean;
      velocity?: number;
      staccato?: boolean;
    }
  >();

  const ensure = (beat: number) => {
    const key = roundBeat(beat);
    let slot = byBeat.get(key);
    if (!slot) {
      slot = { lhNotes: [], lhFingers: [], rhNotes: [], rhFingers: [] };
      byBeat.set(key, slot);
    }
    return slot;
  };

  for (const ev of lhEvents) {
    const slot = ensure(ev.beat);
    for (let i = 0; i < ev.notes.length; i++) {
      if (!slot.lhNotes.includes(ev.notes[i])) {
        slot.lhNotes.push(ev.notes[i]);
        slot.lhFingers.push(ev.fingers[i] ?? 5);
      }
    }
    if (ev.expr?.pedal) slot.pedal = true;
    if (ev.expr?.velocity !== undefined) {
      slot.velocity =
        slot.velocity === undefined ? ev.expr.velocity : Math.max(slot.velocity, ev.expr.velocity);
    }
  }

  for (const ev of rhEvents) {
    const slot = ensure(ev.beat);
    for (let i = 0; i < ev.notes.length; i++) {
      if (!slot.rhNotes.includes(ev.notes[i]) && !slot.lhNotes.includes(ev.notes[i])) {
        slot.rhNotes.push(ev.notes[i]);
        slot.rhFingers.push(ev.fingers[i] ?? 3);
      }
    }
    if (ev.lyric && !slot.lyric) slot.lyric = ev.lyric;
    if (ev.expr?.pedal) slot.pedal = true;
    if (ev.expr?.staccato) slot.staccato = true;
    if (ev.expr?.velocity !== undefined) {
      slot.velocity =
        slot.velocity === undefined ? ev.expr.velocity : Math.max(slot.velocity, ev.expr.velocity);
    }
  }

  const beats = Array.from(byBeat.keys()).sort((a, b) => a - b);
  const steps: StepInput[] = [];

  for (let i = 0; i < beats.length; i++) {
    const beat = beats[i];
    const nextBeat = i + 1 < beats.length ? beats[i + 1] : totalBeats;
    const dur = roundBeat(nextBeat - beat);
    if (dur <= 0) continue;

    const slot = byBeat.get(beat)!;
    const notes = [...slot.lhNotes, ...slot.rhNotes];
    const fingers = [...slot.lhFingers, ...slot.rhFingers];
    const expr: StepExpression | undefined =
      slot.velocity !== undefined || slot.pedal || slot.staccato
        ? {
            ...(slot.velocity !== undefined ? { velocity: slot.velocity } : {}),
            ...(slot.pedal ? { pedal: true } : {}),
            ...(slot.staccato ? { staccato: true } : {})
          }
        : undefined;

    if (notes.length === 1) {
      steps.push([notes[0], dur, fingers[0], slot.lyric, expr]);
    } else {
      steps.push([notes, dur, fingers, slot.lyric, expr]);
    }
  }

  return steps;
}

/** Assert bar alignment during module evaluation so no bar can silently drift off 4/4. */
function assertBeat(actual: number, expected: number, label: string): void {
  if (Math.abs(actual - expected) > 0.001) {
    throw new Error(`River Flows in You beat mismatch at ${label}: got ${actual}, expected ${expected}`);
  }
}

// ---------------------------------------------------------------------------
// Reusable Authentic Phrase Builders (Original Key: A Major / F# minor)
// ---------------------------------------------------------------------------

/** Syncopated Yiruma sigh over F#m -> D (bars 5, 9, 22, 26) — exact 4.0 beats */
function pushSyncopatedSigh(
  target: TimedEvent[],
  beat: number,
  vel: number,
  lyric?: string
): number {
  return pushSeq(target, beat, [
    ['A5', 0.5, 5, lyric, { velocity: vel, pedal: true }],
    ['G#5', 0.25, 4, undefined, { velocity: vel - 0.06 }],
    ['A5', 0.75, 5, undefined, { velocity: vel }],
    ['G#5', 0.25, 4, undefined, { velocity: vel - 0.06 }],
    ['A5', 0.5, 5, undefined, { velocity: vel }],
    ['A4', 0.25, 1, undefined, { velocity: vel - 0.14 }],
    ['E5', 0.25, 3, undefined, { velocity: vel - 0.05 }],
    ['A5', 0.5, 5, undefined, { velocity: vel + 0.02 }],
    ['A4', 0.25, 1, undefined, { velocity: vel - 0.14 }],
    ['D5', 0.25, 2, undefined, { velocity: vel - 0.04 }],
    ['A4', 0.25, 1, undefined, { velocity: vel - 0.14 }]
  ]);
}

/** River odd bar (bars 13, 15, 17, 19, 30, 32, 34, 36) — 16 sixteenth notes = 4.0 beats */
function pushRiverOddBar(
  target: TimedEvent[],
  beat: number,
  vel: number,
  lyric?: string
): number {
  const half: Array<[string, number, Finger, string?, StepExpression?]> = [
    ['A5', 0.25, 4, lyric, { velocity: vel + 0.04, pedal: true }],
    ['A4', 0.25, 1, undefined, { velocity: vel - 0.16 }],
    ['E5', 0.25, 2, undefined, { velocity: vel - 0.06 }],
    ['A4', 0.25, 1, undefined, { velocity: vel - 0.16 }],
    ['A5', 0.25, 4, undefined, { velocity: vel + 0.02 }],
    ['B5', 0.25, 5, undefined, { velocity: vel + 0.06 }],
    ['A5', 0.25, 4, undefined, { velocity: vel }],
    ['G#5', 0.25, 3, undefined, { velocity: vel - 0.02 }]
  ];
  const mid = pushSeq(target, beat, half);
  const secondHalf: Array<[string, number, Finger, string?, StepExpression?]> = [
    ['A5', 0.25, 4, undefined, { velocity: vel + 0.04, pedal: true }],
    ['A4', 0.25, 1, undefined, { velocity: vel - 0.16 }],
    ['E5', 0.25, 2, undefined, { velocity: vel - 0.06 }],
    ['A4', 0.25, 1, undefined, { velocity: vel - 0.16 }],
    ['A5', 0.25, 4, undefined, { velocity: vel + 0.02 }],
    ['B5', 0.25, 5, undefined, { velocity: vel + 0.06 }],
    ['A5', 0.25, 4, undefined, { velocity: vel }],
    ['G#5', 0.25, 3, undefined, { velocity: vel - 0.02 }]
  ];
  return pushSeq(target, mid, secondHalf);
}

/** River even bar crest (bars 14, 16, 18, 20, 31, 33, 35, 37) — 4.0 beats */
function pushRiverEvenBar(
  target: TimedEvent[],
  beat: number,
  vel: number,
  mode: 'standard' | 'ripple' | 'cadence'
): number {
  const b1 = pushSeq(target, beat, [
    ['A5', 0.25, 1, undefined, { velocity: vel + 0.02, pedal: true }],
    ['B5', 0.25, 2, undefined, { velocity: vel + 0.04 }],
    ['C#6', 0.25, 3, undefined, { velocity: vel + 0.06 }],
    ['D6', 0.25, 4, undefined, { velocity: vel + 0.08 }],
    ['E6', 0.25, 5, undefined, { velocity: vel + 0.1 }],
    ['C#6', 0.25, 3, undefined, { velocity: vel + 0.04 }],
    ['B5', 0.25, 2, undefined, { velocity: vel }],
    ['A5', 0.25, 1, undefined, { velocity: vel - 0.02 }]
  ]);

  if (mode === 'cadence') {
    return pushSeq(target, b1, [
      ['G#5', 0.5, 4, undefined, { velocity: vel, pedal: true }],
      ['B4', 0.5, 1, undefined, { velocity: vel - 0.1 }],
      ['G#4', 0.5, 2, undefined, { velocity: vel - 0.14 }],
      ['E4', 0.5, 1, undefined, { velocity: vel - 0.18 }]
    ]);
  }

  if (mode === 'ripple') {
    return pushSeq(target, b1, [
      ['G#5', 0.25, 4, undefined, { velocity: vel, pedal: true }],
      ['B4', 0.25, 1, undefined, { velocity: vel - 0.14 }],
      ['E5', 0.25, 2, undefined, { velocity: vel - 0.06 }],
      ['B4', 0.25, 1, undefined, { velocity: vel - 0.14 }],
      ['A5', 0.25, 3, undefined, { velocity: vel }],
      ['B5', 0.25, 4, undefined, { velocity: vel + 0.04 }],
      ['A5', 0.25, 3, undefined, { velocity: vel - 0.02 }],
      ['G#5', 0.25, 2, undefined, { velocity: vel - 0.04 }]
    ]);
  }

  return pushSeq(target, b1, [
    ['G#5', 0.5, 4, undefined, { velocity: vel, pedal: true }],
    ['B4', 0.5, 1, undefined, { velocity: vel - 0.12 }],
    ['A5', 0.25, 3, undefined, { velocity: vel }],
    ['B5', 0.25, 4, undefined, { velocity: vel + 0.04 }],
    ['A5', 0.25, 3, undefined, { velocity: vel - 0.02 }],
    ['G#5', 0.25, 2, undefined, { velocity: vel - 0.04 }]
  ]);
}

/**
 * Right-hand stream for both Intermedio (solo) and Avanzado (merged with full LH bass).
 * Setting `richChords = true` adds Yiruma's inner chordal echoes (Bars 6, 10, 23, 24, 27, 28, 38, 39, 42, 43, 47).
 */
function buildRightHandAMajor(richChords: boolean): TimedEvent[] {
  const rh: TimedEvent[] = [];
  let b = 0;

  // Bars 1–2: Opening Question I (F#m -> D, held D5 + delicate pickup A4–C#5)
  b = pushSeq(rh, b, [
    ['A5', 0.5, 5, '🌊 Tema inicial', { velocity: 0.56, pedal: true }],
    ['G#5', 0.5, 4, undefined, { velocity: 0.5 }],
    ['A5', 0.5, 5, undefined, { velocity: 0.55 }],
    ['G#5', 0.5, 4, undefined, { velocity: 0.5 }],
    ['A5', 0.5, 5, undefined, { velocity: 0.58, pedal: true }],
    ['E5', 0.5, 2, undefined, { velocity: 0.52 }],
    ['A5', 0.5, 5, undefined, { velocity: 0.58 }],
    ['D5', 4.0, 1, undefined, { velocity: 0.56 }],
    ['A4', 0.25, 1, undefined, { velocity: 0.42 }],
    ['C#5', 0.25, 2, undefined, { velocity: 0.46 }]
  ]);
  assertBeat(b, 8, 'RH bar 2');

  // Bars 3–4: Opening Question II (repeat + lead-in to Theme A)
  b = pushSeq(rh, b, [
    ['A5', 0.5, 5, undefined, { velocity: 0.54, pedal: true }],
    ['G#5', 0.5, 4, undefined, { velocity: 0.48 }],
    ['A5', 0.5, 5, undefined, { velocity: 0.54 }],
    ['G#5', 0.5, 4, undefined, { velocity: 0.48 }],
    ['A5', 0.5, 5, undefined, { velocity: 0.56, pedal: true }],
    ['E5', 0.5, 2, undefined, { velocity: 0.5 }],
    ['A5', 0.5, 5, undefined, { velocity: 0.56 }],
    ['D5', 4.0, 1, undefined, { velocity: 0.54 }],
    ['A4', 0.25, 1, undefined, { velocity: 0.44 }],
    ['C#5', 0.25, 2, undefined, { velocity: 0.48 }]
  ]);
  assertBeat(b, 16, 'RH bar 4');

  // Bars 5–8: Theme A1
  b = pushSyncopatedSigh(rh, b, 0.64, '💧 Tema A');
  b = pushSeq(rh, b, [
    [richChords ? ['E4', 'A4', 'C#5'] : 'C#5', 0.5, richChords ? [1, 2, 4] : 3, undefined, { velocity: 0.64, pedal: true }],
    ['D5', 0.5, richChords ? 5 : 4, undefined, { velocity: 0.62 }],
    [richChords ? ['A4', 'E5'] : 'E5', 0.5, richChords ? [1, 5] : 5, undefined, { velocity: 0.66 }],
    ['C#5', 0.5, 3, undefined, { velocity: 0.62 }],
    ['B4', 1.5, 2, undefined, { velocity: 0.6, pedal: true }],
    ['A4', 0.25, 1, undefined, { velocity: 0.52 }],
    ['G#4', 0.25, 2, undefined, { velocity: 0.5 }]
  ]);
  b = pushSeq(rh, b, [
    ['A4', 1.25, 2, undefined, { velocity: 0.62, pedal: true }],
    ['E4', 0.25, 1, undefined, { velocity: 0.48 }],
    ['A4', 0.25, 2, undefined, { velocity: 0.54 }],
    ['B4', 0.25, 3, undefined, { velocity: 0.58 }],
    ['C#5', 1.5, 3, undefined, { velocity: 0.64, pedal: true }],
    ['C#5', 0.25, 3, undefined, { velocity: 0.58 }],
    ['D5', 0.25, 4, undefined, { velocity: 0.62 }]
  ]);
  b = pushSeq(rh, b, [
    ['E5', 1.5, 5, undefined, { velocity: 0.66, pedal: true }],
    ['D5', 0.25, 4, undefined, { velocity: 0.6 }],
    ['C#5', 0.25, 3, undefined, { velocity: 0.56 }],
    ['B4', 1.5, 2, undefined, { velocity: 0.58, pedal: true }],
    ['A4', 0.25, 1, undefined, { velocity: 0.48 }],
    ['C#5', 0.25, 2, undefined, { velocity: 0.52 }]
  ]);
  assertBeat(b, 32, 'RH bar 8');

  // Bars 9–12: Theme A2 (soaring C#6–B5)
  b = pushSyncopatedSigh(rh, b, 0.68);
  b = pushSeq(rh, b, [
    [richChords ? ['E4', 'A4', 'C#5'] : 'C#5', 0.5, richChords ? [1, 2, 4] : 3, undefined, { velocity: 0.68, pedal: true }],
    ['D5', 0.5, richChords ? 5 : 4, undefined, { velocity: 0.66 }],
    ['E5', 0.5, 1, undefined, { velocity: 0.68 }],
    ['C#6', 0.5, 5, '✨ ¡Arriba!', { velocity: 0.74 }],
    ['B5', 0.5, 4, undefined, { velocity: 0.7, pedal: true }],
    ['E5', 0.25, 1, undefined, { velocity: 0.58 }],
    ['B5', 0.25, 4, undefined, { velocity: 0.66 }],
    ['C#6', 0.25, 5, undefined, { velocity: 0.72 }],
    ['B5', 0.25, 4, undefined, { velocity: 0.68 }],
    ['A5', 0.25, 3, undefined, { velocity: 0.64 }],
    ['G#5', 0.25, 2, undefined, { velocity: 0.6 }]
  ]);
  b = pushSeq(rh, b, [
    ['A5', 1.5, 5, undefined, { velocity: 0.7, pedal: true }],
    ['A4', 0.25, 1, undefined, { velocity: 0.54 }],
    ['B4', 0.25, 2, undefined, { velocity: 0.58 }],
    ['C#5', 1.5, 3, undefined, { velocity: 0.66, pedal: true }],
    ['C#5', 0.25, 3, undefined, { velocity: 0.6 }],
    ['D5', 0.25, 4, undefined, { velocity: 0.64 }]
  ]);
  b = pushSeq(rh, b, [
    ['E5', 1.5, 5, undefined, { velocity: 0.68, pedal: true }],
    ['D5', 0.25, 4, undefined, { velocity: 0.62 }],
    ['C#5', 0.25, 3, undefined, { velocity: 0.58 }],
    ['B4', 1.0, 2, undefined, { velocity: 0.6, pedal: true }],
    ['A5', 0.25, 3, undefined, { velocity: 0.64 }],
    ['B5', 0.25, 4, undefined, { velocity: 0.68 }],
    ['A5', 0.25, 3, undefined, { velocity: 0.66 }],
    ['G#5', 0.25, 2, undefined, { velocity: 0.64 }]
  ]);
  assertBeat(b, 48, 'RH bar 12');

  // Bars 13–20: River Section I (4 complete 2-bar cycles)
  b = pushRiverOddBar(rh, b, 0.72, '🌊 La corriente');
  b = pushRiverEvenBar(rh, b, 0.72, 'standard');
  b = pushRiverOddBar(rh, b, 0.74);
  b = pushRiverEvenBar(rh, b, 0.74, 'standard');
  b = pushRiverOddBar(rh, b, 0.78);
  b = pushRiverEvenBar(rh, b, 0.78, 'standard');
  b = pushRiverOddBar(rh, b, 0.75);
  b = pushRiverEvenBar(rh, b, 0.7, 'cadence');
  assertBeat(b, 80, 'RH bar 20');

  // Bar 21: Breath / Fermata
  b = pushSeq(rh, b, [
    ['E4', 3.5, 1, '💫 Respira...', { velocity: 0.46, pedal: true }],
    ['A4', 0.25, 1, undefined, { velocity: 0.46 }],
    ['C#5', 0.25, 2, undefined, { velocity: 0.5 }]
  ]);
  assertBeat(b, 84, 'RH bar 21');

  // Bars 22–25: Theme A1' (richer inner voices)
  b = pushSyncopatedSigh(rh, b, 0.66, '💧 Vuelve el tema');
  b = pushSeq(rh, b, [
    [richChords ? ['E4', 'A4', 'C#5'] : 'C#5', 0.5, richChords ? [1, 2, 4] : 3, undefined, { velocity: 0.66, pedal: true }],
    ['D5', 0.5, richChords ? 5 : 4, undefined, { velocity: 0.64 }],
    [richChords ? ['A4', 'E5'] : 'E5', 0.5, richChords ? [1, 5] : 5, undefined, { velocity: 0.68 }],
    ['C#5', 0.5, 3, undefined, { velocity: 0.64 }],
    [richChords ? ['E4', 'F#4', 'B4'] : 'B4', 1.5, richChords ? [1, 2, 4] : 2, undefined, { velocity: 0.62, pedal: true }],
    ['A4', 0.25, 1, undefined, { velocity: 0.52 }],
    ['G#4', 0.25, 2, undefined, { velocity: 0.5 }]
  ]);
  b = pushSeq(rh, b, [
    [richChords ? ['C#4', 'A4'] : 'A4', 1.25, richChords ? [1, 5] : 2, undefined, { velocity: 0.64, pedal: true }],
    ['E4', 0.25, 1, undefined, { velocity: 0.5 }],
    ['A4', 0.25, 2, undefined, { velocity: 0.56 }],
    ['B4', 0.25, 3, undefined, { velocity: 0.6 }],
    ['C#5', 0.25, 4, undefined, { velocity: 0.66, pedal: true }],
    ['E4', 0.25, 1, undefined, { velocity: 0.5 }],
    ['A4', 0.25, 2, undefined, { velocity: 0.56 }],
    ['B4', 0.25, 3, undefined, { velocity: 0.6 }],
    ['C#5', 0.25, 4, undefined, { velocity: 0.66 }],
    ['E4', 0.25, 1, undefined, { velocity: 0.5 }],
    ['C#5', 0.25, 4, undefined, { velocity: 0.64 }],
    ['D5', 0.25, 5, undefined, { velocity: 0.66 }]
  ]);
  b = pushSeq(rh, b, [
    ['E5', 0.25, 5, undefined, { velocity: 0.7, pedal: true }],
    ['E4', 0.25, 1, undefined, { velocity: 0.52 }],
    ['C#5', 0.25, 3, undefined, { velocity: 0.62 }],
    ['D5', 0.25, 4, undefined, { velocity: 0.66 }],
    ['E5', 0.25, 5, undefined, { velocity: 0.7 }],
    ['E4', 0.25, 1, undefined, { velocity: 0.52 }],
    ['D5', 0.25, 4, undefined, { velocity: 0.64 }],
    ['C#5', 0.25, 3, undefined, { velocity: 0.6 }],
    ['B4', 0.25, 2, undefined, { velocity: 0.62, pedal: true }],
    ['E4', 0.25, 1, undefined, { velocity: 0.5 }],
    ['D5', 0.25, 4, undefined, { velocity: 0.6 }],
    ['C#5', 0.25, 3, undefined, { velocity: 0.58 }],
    ['B4', 0.5, 2, undefined, { velocity: 0.58 }],
    ['G#4', 0.25, 1, undefined, { velocity: 0.52 }],
    ['C#5', 0.25, 3, undefined, { velocity: 0.56 }]
  ]);
  assertBeat(b, 100, 'RH bar 25');

  // Bars 26–29: Theme A2' (shimmering build to climax)
  b = pushSyncopatedSigh(rh, b, 0.7);
  b = pushSeq(rh, b, [
    [richChords ? ['E4', 'A4', 'C#5'] : 'C#5', 0.5, richChords ? [1, 2, 4] : 3, undefined, { velocity: 0.7, pedal: true }],
    ['D5', 0.5, richChords ? 5 : 4, undefined, { velocity: 0.68 }],
    ['E5', 0.5, 1, undefined, { velocity: 0.7 }],
    ['C#6', 0.5, 5, undefined, { velocity: 0.78 }],
    ['B5', 0.5, 4, undefined, { velocity: 0.74, pedal: true }],
    ['E5', 0.25, 1, undefined, { velocity: 0.6 }],
    ['B5', 0.25, 4, undefined, { velocity: 0.68 }],
    ['C#6', 0.25, 5, undefined, { velocity: 0.76 }],
    ['B5', 0.25, 4, undefined, { velocity: 0.72 }],
    ['A5', 0.25, 3, undefined, { velocity: 0.68 }],
    ['G#5', 0.25, 2, undefined, { velocity: 0.64 }]
  ]);
  b = pushSeq(rh, b, [
    [richChords ? ['C#5', 'A5'] : 'A5', 1.5, richChords ? [1, 5] : 5, undefined, { velocity: 0.74, pedal: true }],
    ['A4', 0.25, 1, undefined, { velocity: 0.56 }],
    ['B4', 0.25, 2, undefined, { velocity: 0.6 }],
    ['C#5', 0.25, 4, undefined, { velocity: 0.68, pedal: true }],
    ['E4', 0.25, 1, undefined, { velocity: 0.52 }],
    ['A4', 0.25, 2, undefined, { velocity: 0.58 }],
    ['B4', 0.25, 3, undefined, { velocity: 0.62 }],
    ['C#5', 0.25, 4, undefined, { velocity: 0.68 }],
    ['E4', 0.25, 1, undefined, { velocity: 0.52 }],
    ['C#5', 0.25, 4, undefined, { velocity: 0.66 }],
    ['D5', 0.25, 5, undefined, { velocity: 0.68 }]
  ]);
  b = pushSeq(rh, b, [
    ['E5', 0.25, 5, undefined, { velocity: 0.72, pedal: true }],
    ['E4', 0.25, 1, undefined, { velocity: 0.54 }],
    ['C#5', 0.25, 3, undefined, { velocity: 0.64 }],
    ['D5', 0.25, 4, undefined, { velocity: 0.68 }],
    ['E5', 0.25, 5, undefined, { velocity: 0.72 }],
    ['E4', 0.25, 1, undefined, { velocity: 0.54 }],
    ['D5', 0.25, 4, undefined, { velocity: 0.66 }],
    ['C#5', 0.25, 3, undefined, { velocity: 0.62 }],
    ['B4', 0.25, 2, undefined, { velocity: 0.64, pedal: true }],
    ['E4', 0.25, 1, undefined, { velocity: 0.52 }],
    ['G#4', 0.25, 2, undefined, { velocity: 0.56 }],
    ['B4', 0.25, 3, undefined, { velocity: 0.6 }],
    ['A5', 0.25, 3, undefined, { velocity: 0.68 }],
    ['B5', 0.25, 4, undefined, { velocity: 0.72 }],
    ['A5', 0.25, 3, undefined, { velocity: 0.7 }],
    ['G#5', 0.25, 2, undefined, { velocity: 0.68 }]
  ]);
  assertBeat(b, 116, 'RH bar 29');

  // Bars 30–37: River Section II — Grand Climax (4 complete 2-bar cycles)
  b = pushRiverOddBar(rh, b, 0.78, '🔥 ¡Clímax!');
  b = pushRiverEvenBar(rh, b, 0.8, 'ripple');
  b = pushRiverOddBar(rh, b, 0.82);
  b = pushRiverEvenBar(rh, b, 0.84, 'ripple');
  b = pushRiverOddBar(rh, b, 0.8);
  b = pushRiverEvenBar(rh, b, 0.78, 'standard');
  b = pushRiverOddBar(rh, b, 0.74);
  b = pushRiverEvenBar(rh, b, 0.68, 'cadence');
  assertBeat(b, 148, 'RH bar 37');

  // Bars 38–41: Gentle Reprise
  b = pushSeq(rh, b, [
    [richChords ? ['C#5', 'A5'] : 'A5', 0.5, richChords ? [1, 5] : 5, '🌸 Suave final', { velocity: 0.58, pedal: true }],
    ['G#5', 0.5, 4, undefined, { velocity: 0.52 }],
    ['A5', 0.5, 5, undefined, { velocity: 0.56 }],
    ['G#5', 0.5, 4, undefined, { velocity: 0.52 }],
    ['A5', 0.5, 5, undefined, { velocity: 0.58, pedal: true }],
    ['E5', 0.5, 2, undefined, { velocity: 0.5 }],
    ['A5', 0.5, 5, undefined, { velocity: 0.56 }],
    ['D5', 0.5, 1, undefined, { velocity: 0.52 }]
  ]);
  b = pushSeq(rh, b, [
    ['C#5', 0.5, 3, undefined, { velocity: 0.56, pedal: true }],
    ['D5', 0.5, 4, undefined, { velocity: 0.54 }],
    ['E5', 0.5, 5, undefined, { velocity: 0.58 }],
    ['C#5', 0.5, 3, undefined, { velocity: 0.52 }],
    [richChords ? ['E4', 'G#4', 'B4'] : 'B4', 1.0, richChords ? [1, 2, 4] : 2, undefined, { velocity: 0.52, pedal: true }],
    ['A4', 0.5, 1, undefined, { velocity: 0.48 }],
    ['G#4', 0.5, 2, undefined, { velocity: 0.46 }]
  ]);
  b = pushSeq(rh, b, [
    ['A4', 1.5, 2, undefined, { velocity: 0.54, pedal: true }],
    ['A4', 0.25, 2, undefined, { velocity: 0.48 }],
    ['B4', 0.25, 3, undefined, { velocity: 0.5 }],
    ['C#5', 1.5, 3, undefined, { velocity: 0.56, pedal: true }],
    ['C#5', 0.25, 3, undefined, { velocity: 0.5 }],
    ['D5', 0.25, 4, undefined, { velocity: 0.54 }]
  ]);
  b = pushSeq(rh, b, [
    ['E5', 1.5, 5, undefined, { velocity: 0.58, pedal: true }],
    ['D5', 0.25, 4, undefined, { velocity: 0.52 }],
    ['C#5', 0.25, 3, undefined, { velocity: 0.48 }],
    ['B4', 1.5, 2, undefined, { velocity: 0.5, pedal: true }],
    ['A4', 0.25, 1, undefined, { velocity: 0.44 }],
    ['C#5', 0.25, 2, undefined, { velocity: 0.46 }]
  ]);
  assertBeat(b, 164, 'RH bar 41');

  // Bars 42–45: Poetic Finale
  b = pushSeq(rh, b, [
    ['A5', 0.5, 5, undefined, { velocity: 0.54, pedal: true }],
    ['G#5', 0.5, 4, undefined, { velocity: 0.48 }],
    ['A5', 0.5, 5, undefined, { velocity: 0.52 }],
    ['G#5', 0.5, 4, undefined, { velocity: 0.48 }],
    [richChords ? ['F#5', 'A5'] : 'A5', 0.5, richChords ? [3, 5] : 5, undefined, { velocity: 0.56, pedal: true }],
    ['E5', 0.5, 2, undefined, { velocity: 0.48 }],
    ['A5', 0.5, 5, undefined, { velocity: 0.52 }],
    ['D5', 0.5, 1, undefined, { velocity: 0.48 }]
  ]);
  b = pushSeq(rh, b, [
    [richChords ? ['E4', 'C#5'] : 'C#5', 0.5, richChords ? [1, 4] : 3, undefined, { velocity: 0.54, pedal: true }],
    ['D5', 0.5, richChords ? 5 : 4, undefined, { velocity: 0.52 }],
    ['E5', 0.5, 1, undefined, { velocity: 0.56 }],
    ['C#6', 0.5, 5, undefined, { velocity: 0.62 }],
    ['B5', 1.5, 4, undefined, { velocity: 0.56, pedal: true }],
    ['A4', 0.25, 1, undefined, { velocity: 0.44 }],
    ['G#4', 0.25, 2, undefined, { velocity: 0.42 }]
  ]);
  b = pushSeq(rh, b, [
    ['A4', 1.5, 2, undefined, { velocity: 0.5, pedal: true }],
    ['A4', 0.25, 2, undefined, { velocity: 0.46 }],
    ['B4', 0.25, 3, undefined, { velocity: 0.48 }],
    ['C#5', 1.5, 3, undefined, { velocity: 0.52, pedal: true }],
    ['C#5', 0.25, 3, undefined, { velocity: 0.46 }],
    ['D5', 0.25, 4, undefined, { velocity: 0.48 }]
  ]);
  b = pushSeq(rh, b, [
    ['E5', 1.5, 5, undefined, { velocity: 0.52, pedal: true }],
    ['D5', 0.25, 4, undefined, { velocity: 0.46 }],
    ['C#5', 0.25, 3, undefined, { velocity: 0.44 }],
    ['B4', 4.0, 2, '🌙 Ritardando...', { velocity: 0.46, pedal: true }]
  ]);
  assertBeat(b, 182, 'RH bar 46 beat 2');

  // Bars 46 (beat 2)–47: Ritardando Ending (lingering A4 over rising F#m -> glowing final chord)
  if (richChords) {
    // Beats 182..184: LH rolls F#2-A2-C#3-F#3 while RH lands gently on A4
    b = pushSeq(rh, b, [
      ['A4', 2.0, 5, undefined, { velocity: 0.44, pedal: true }],
      [['A3', 'C#4', 'A4'], 4.0, [1, 2, 5], '✨ ¡Brava!', { velocity: 0.46, pedal: true }]
    ]);
  } else {
    b = pushSeq(rh, b, [
      ['A4', 2.0, 1, undefined, { velocity: 0.44, pedal: true }],
      [['A4', 'C#5'], 4.0, [1, 3], '✨ ¡Brava!', { velocity: 0.46, pedal: true }]
    ]);
  }
  assertBeat(b, TOTAL_BEATS, 'RH bar 47');

  return rh;
}

/**
 * Left-hand arpeggiated bass for all 47 bars — strictly below A3 (midi < 57: E2..G#3)
 * so every single bass note lives cleanly on the Bass Clef with zero hand-split conflicts.
 */
function buildLeftHandAMajor(): TimedEvent[] {
  const lh: TimedEvent[] = [];

  const pushFsmD = (startBeat: number, vel: number, dense: boolean) => {
    if (dense) {
      return pushSeq(lh, startBeat, [
        ['F#2', 0.5, 5, undefined, { velocity: vel, pedal: true }],
        ['C#3', 0.5, 2, undefined, { velocity: vel - 0.06 }],
        ['F#3', 0.5, 1, undefined, { velocity: vel - 0.04 }],
        ['C#3', 0.5, 2, undefined, { velocity: vel - 0.08 }],
        ['D2', 0.5, 5, undefined, { velocity: vel, pedal: true }],
        ['A2', 0.5, 2, undefined, { velocity: vel - 0.06 }],
        ['D3', 0.5, 1, undefined, { velocity: vel - 0.04 }],
        ['A2', 0.5, 2, undefined, { velocity: vel - 0.08 }]
      ]);
    }
    return pushSeq(lh, startBeat, [
      ['F#2', 0.5, 5, undefined, { velocity: vel, pedal: true }],
      ['C#3', 0.5, 2, undefined, { velocity: vel - 0.06 }],
      ['F#3', 1.0, 1, undefined, { velocity: vel - 0.04 }],
      ['D2', 0.5, 5, undefined, { velocity: vel, pedal: true }],
      ['A2', 0.5, 2, undefined, { velocity: vel - 0.06 }],
      ['D3', 1.0, 1, undefined, { velocity: vel - 0.04 }]
    ]);
  };

  const pushAE = (startBeat: number, vel: number, dense: boolean, highGSharp = false) => {
    if (dense) {
      return pushSeq(lh, startBeat, [
        ['A2', 0.5, 5, undefined, { velocity: vel, pedal: true }],
        ['C#3', 0.5, 3, undefined, { velocity: vel - 0.06 }],
        ['E3', 0.5, 1, undefined, { velocity: vel - 0.04 }],
        ['C#3', 0.5, 3, undefined, { velocity: vel - 0.08 }],
        ['E2', 0.5, 5, undefined, { velocity: vel, pedal: true }],
        ['B2', 0.5, 2, undefined, { velocity: vel - 0.06 }],
        ['E3', 0.5, 1, undefined, { velocity: vel - 0.04 }],
        ['B2', 0.5, 2, undefined, { velocity: vel - 0.08 }]
      ]);
    }
    return pushSeq(lh, startBeat, [
      ['A2', 0.5, 5, undefined, { velocity: vel, pedal: true }],
      ['C#3', 0.5, 3, undefined, { velocity: vel - 0.06 }],
      ['E3', 1.0, 1, undefined, { velocity: vel - 0.04 }],
      ['E2', 0.5, 5, undefined, { velocity: vel, pedal: true }],
      ['B2', 0.5, 2, undefined, { velocity: vel - 0.06 }],
      [highGSharp ? 'G#3' : 'E3', 1.0, 1, undefined, { velocity: vel - 0.04 }]
    ]);
  };

  // Bars 1–2: Opening I (F#m -> D; no pedal re-strike on m1+3.5 lets D2 hold up to 4 beats + damper tail)
  pushFsmD(0, 0.48, false);
  // Bars 3–4: Opening II (F#m -> D; D2 capped at fullBarDurSec = 4 beats + damper tail into bar 4)
  pushFsmD(8, 0.46, false);

  // Bars 5–8: Theme A1
  pushFsmD(16, 0.52, false);
  pushAE(20, 0.52, false);
  pushFsmD(24, 0.52, false);
  pushAE(28, 0.52, false, true);

  // Bars 9–12: Theme A2
  pushFsmD(32, 0.56, false);
  pushAE(36, 0.56, false);
  pushFsmD(40, 0.56, false);
  pushAE(44, 0.56, false);

  // Bars 13–20: River Section I
  pushFsmD(48, 0.6, true);
  pushAE(52, 0.6, true);
  pushFsmD(56, 0.62, true);
  pushAE(60, 0.62, true);
  pushFsmD(64, 0.66, true);
  pushAE(68, 0.66, true);
  pushFsmD(72, 0.64, true);
  pushAE(76, 0.58, false);

  // Bar 21: quiet pause (left hand rests)

  // Bars 22–25: Theme A1'
  pushFsmD(84, 0.54, false);
  pushAE(88, 0.54, false);
  pushFsmD(92, 0.54, false);
  pushAE(96, 0.54, false, true);

  // Bars 26–29: Theme A2'
  pushFsmD(100, 0.58, false);
  pushAE(104, 0.58, false);
  pushFsmD(108, 0.58, false);
  pushAE(112, 0.58, false);

  // Bars 30–37: River Section II — Grand Climax
  pushFsmD(116, 0.66, true);
  pushAE(120, 0.66, true);
  pushFsmD(124, 0.7, true);
  pushAE(128, 0.7, true);
  pushFsmD(132, 0.68, true);
  pushAE(136, 0.68, true);
  pushFsmD(140, 0.64, true);
  pushAE(144, 0.58, false);

  // Bars 38–41: Gentle Reprise (F#m -> D matching melody A5-E5-A5-D5, avoiding E2-D5 clash)
  pushSeq(lh, 148, [
    ['F#3', 2.0, 1, undefined, { velocity: 0.46, pedal: true }],
    ['D2', 0.5, 5, undefined, { velocity: 0.44, pedal: true }],
    ['A2', 0.5, 2, undefined, { velocity: 0.42 }],
    ['D3', 1.0, 1, undefined, { velocity: 0.42 }]
  ]);
  pushSeq(lh, 152, [
    ['A2', 0.5, 5, undefined, { velocity: 0.46, pedal: true }],
    ['E3', 1.5, 1, undefined, { velocity: 0.44 }],
    ['E2', 2.0, 5, undefined, { velocity: 0.44, pedal: true }]
  ]);
  pushFsmD(156, 0.46, false);
  pushAE(160, 0.46, false, true);

  // Bars 42–45: Poetic Finale
  pushFsmD(164, 0.44, false);
  pushAE(168, 0.44, false, true);
  pushFsmD(172, 0.42, false);
  pushSeq(lh, 176, [
    ['A2', 0.5, 5, undefined, { velocity: 0.42, pedal: true }],
    ['C#3', 0.5, 3, undefined, { velocity: 0.4 }],
    ['E3', 1.0, 1, undefined, { velocity: 0.4 }],
    ['E2', 0.5, 5, undefined, { velocity: 0.4, pedal: true }],
    ['B2', 0.5, 2, undefined, { velocity: 0.38 }],
    ['E3', 1.0, 1, undefined, { velocity: 0.36 }]
  ]);

  // Bar 46 (beats 182..184): rising F#m arpeggio into Bar 47's final glowing chord
  pushSeq(lh, 182, [
    ['F#2', 0.5, 5, undefined, { velocity: 0.4, pedal: true }],
    ['A2', 0.5, 4, undefined, { velocity: 0.4 }],
    ['C#3', 0.5, 2, undefined, { velocity: 0.42 }],
    ['F#3', 0.5, 1, undefined, { velocity: 0.42 }]
  ]);
  // Bar 47 (beats 184..188): final deep F#m bass anchor
  pushSeq(lh, 184, [
    [['F#2', 'C#3', 'F#3'], 4.0, [5, 2, 1], undefined, { velocity: 0.42, pedal: true }]
  ]);

  return lh;
}

// ---------------------------------------------------------------------------
// Fácil: Complete 47 bars in C Major / A minor (-9 semitones, 100% white keys)
// ---------------------------------------------------------------------------

function buildEasyCMajor(): StepInput[] {
  const ev: TimedEvent[] = [];
  let b = 0;

  const pushEasyQuestion = (lyric?: string) => {
    b = pushSeq(ev, b, [
      ['C5', 0.5, 5, lyric, { velocity: 0.56, pedal: true }],
      ['B4', 0.5, 4, undefined, { velocity: 0.5 }],
      ['C5', 0.5, 5, undefined, { velocity: 0.55 }],
      ['B4', 0.5, 4, undefined, { velocity: 0.5 }],
      ['C5', 0.5, 5, undefined, { velocity: 0.58, pedal: true }],
      ['G4', 0.5, 2, undefined, { velocity: 0.52 }],
      ['C5', 0.5, 5, undefined, { velocity: 0.58 }],
      ['F4', 4.5, 1, undefined, { velocity: 0.54, pedal: true }]
    ]);
  };

  const pushEasySigh = (lyric?: string) => {
    b = pushSeq(ev, b, [
      ['C5', 0.5, 5, lyric, { velocity: 0.62, pedal: true }],
      ['B4', 0.5, 4, undefined, { velocity: 0.56 }],
      ['C5', 0.5, 5, undefined, { velocity: 0.62 }],
      ['B4', 0.5, 4, undefined, { velocity: 0.56 }],
      ['C5', 0.5, 5, undefined, { velocity: 0.62, pedal: true }],
      ['G4', 0.5, 2, undefined, { velocity: 0.54 }],
      ['C5', 0.5, 5, undefined, { velocity: 0.62 }],
      ['F4', 0.5, 1, undefined, { velocity: 0.58 }]
    ]);
  };

  const pushEasyRiverCycle = (cadence: boolean, lyric?: string) => {
    // Odd bar: flowing 8th-note motif (C5-G4-C5-D5 / C5-G4-C5-B4)
    b = pushSeq(ev, b, [
      ['C5', 0.5, 4, lyric, { velocity: 0.68, pedal: true }],
      ['G4', 0.5, 1, undefined, { velocity: 0.56 }],
      ['C5', 0.5, 4, undefined, { velocity: 0.66 }],
      ['D5', 0.5, 5, undefined, { velocity: 0.7 }],
      ['C5', 0.5, 4, undefined, { velocity: 0.68, pedal: true }],
      ['G4', 0.5, 1, undefined, { velocity: 0.56 }],
      ['C5', 0.5, 4, undefined, { velocity: 0.66 }],
      ['B4', 0.5, 3, undefined, { velocity: 0.62 }]
    ]);
    // Even bar: wave crest up to G5 (E6 transposed -9)
    b = pushSeq(ev, b, [
      ['C5', 0.5, 1, undefined, { velocity: 0.68, pedal: true }],
      ['D5', 0.5, 2, undefined, { velocity: 0.7 }],
      ['E5', 0.5, 3, undefined, { velocity: 0.72 }],
      ['G5', 0.5, 5, undefined, { velocity: 0.76 }],
      ['E5', 0.5, 3, undefined, { velocity: 0.7, pedal: true }],
      ['D5', 0.5, 2, undefined, { velocity: 0.64 }],
      ['C5', 0.5, 1, undefined, { velocity: 0.6 }],
      [cadence ? 'G3' : 'B4', 0.5, cadence ? 1 : 2, undefined, { velocity: cadence ? 0.52 : 0.6 }]
    ]);
  };

  // Bars 1–4: Opening Questions I & II
  pushEasyQuestion('🌊 Tema inicial');
  pushEasyQuestion();
  assertBeat(b, 16, 'Easy bar 4');

  // Bars 5–8: Theme A1
  pushEasySigh('💧 Tema A');
  b = pushSeq(ev, b, [
    ['E4', 0.5, 3, undefined, { velocity: 0.62, pedal: true }],
    ['F4', 0.5, 4, undefined, { velocity: 0.6 }],
    ['G4', 0.5, 5, undefined, { velocity: 0.64 }],
    ['E4', 0.5, 3, undefined, { velocity: 0.6 }],
    ['D4', 1.0, 2, undefined, { velocity: 0.58, pedal: true }],
    ['C4', 0.5, 1, undefined, { velocity: 0.52 }],
    ['B3', 0.5, 1, undefined, { velocity: 0.5 }]
  ]);
  b = pushSeq(ev, b, [
    ['C4', 1.0, 2, undefined, { velocity: 0.6, pedal: true }],
    ['C4', 0.5, 2, undefined, { velocity: 0.54 }],
    ['D4', 0.5, 3, undefined, { velocity: 0.58 }],
    ['E4', 1.0, 3, undefined, { velocity: 0.62, pedal: true }],
    ['E4', 0.5, 3, undefined, { velocity: 0.58 }],
    ['F4', 0.5, 4, undefined, { velocity: 0.6 }]
  ]);
  b = pushSeq(ev, b, [
    ['G4', 1.0, 5, undefined, { velocity: 0.64, pedal: true }],
    ['F4', 0.5, 4, undefined, { velocity: 0.58 }],
    ['E4', 0.5, 3, undefined, { velocity: 0.56 }],
    ['D4', 2.0, 2, undefined, { velocity: 0.56, pedal: true }]
  ]);
  assertBeat(b, 32, 'Easy bar 8');

  // Bars 9–12: Theme A2 (soaring E5–D5)
  pushEasySigh();
  b = pushSeq(ev, b, [
    ['E4', 0.5, 3, undefined, { velocity: 0.64, pedal: true }],
    ['F4', 0.5, 4, undefined, { velocity: 0.62 }],
    ['G4', 0.5, 1, undefined, { velocity: 0.66 }],
    ['E5', 0.5, 5, '✨ ¡Arriba!', { velocity: 0.72 }],
    ['D5', 1.0, 4, undefined, { velocity: 0.68, pedal: true }],
    ['C5', 0.5, 3, undefined, { velocity: 0.62 }],
    ['B4', 0.5, 2, undefined, { velocity: 0.58 }]
  ]);
  b = pushSeq(ev, b, [
    ['C5', 1.0, 5, undefined, { velocity: 0.68, pedal: true }],
    ['C4', 0.5, 1, undefined, { velocity: 0.52 }],
    ['D4', 0.5, 2, undefined, { velocity: 0.56 }],
    ['E4', 1.0, 3, undefined, { velocity: 0.62, pedal: true }],
    ['E4', 0.5, 3, undefined, { velocity: 0.58 }],
    ['F4', 0.5, 4, undefined, { velocity: 0.62 }]
  ]);
  b = pushSeq(ev, b, [
    ['G4', 1.0, 5, undefined, { velocity: 0.66, pedal: true }],
    ['F4', 0.5, 4, undefined, { velocity: 0.6 }],
    ['E4', 0.5, 3, undefined, { velocity: 0.56 }],
    ['D4', 1.0, 2, undefined, { velocity: 0.58, pedal: true }],
    ['C5', 0.5, 4, undefined, { velocity: 0.62 }],
    ['B4', 0.5, 3, undefined, { velocity: 0.6 }]
  ]);
  assertBeat(b, 48, 'Easy bar 12');

  // Bars 13–20: River Section I (4 cycles)
  pushEasyRiverCycle(false, '🌊 La corriente');
  pushEasyRiverCycle(false);
  pushEasyRiverCycle(false);
  pushEasyRiverCycle(true);
  assertBeat(b, 80, 'Easy bar 20');

  // Bar 21: Breath / Fermata
  b = pushSeq(ev, b, [
    ['G3', 3.0, 1, '💫 Respira...', { velocity: 0.46, pedal: true }],
    ['C4', 0.5, 1, undefined, { velocity: 0.48 }],
    ['E4', 0.5, 2, undefined, { velocity: 0.52 }]
  ]);
  assertBeat(b, 84, 'Easy bar 21');

  // Bars 22–25: Theme A1'
  pushEasySigh('💧 Vuelve el tema');
  b = pushSeq(ev, b, [
    ['E4', 0.5, 3, undefined, { velocity: 0.62, pedal: true }],
    ['F4', 0.5, 4, undefined, { velocity: 0.6 }],
    ['G4', 0.5, 5, undefined, { velocity: 0.64 }],
    ['E4', 0.5, 3, undefined, { velocity: 0.6 }],
    ['D4', 1.0, 2, undefined, { velocity: 0.58, pedal: true }],
    ['C4', 0.5, 1, undefined, { velocity: 0.52 }],
    ['B3', 0.5, 1, undefined, { velocity: 0.5 }]
  ]);
  b = pushSeq(ev, b, [
    ['C4', 1.0, 2, undefined, { velocity: 0.6, pedal: true }],
    ['C4', 0.5, 2, undefined, { velocity: 0.54 }],
    ['D4', 0.5, 3, undefined, { velocity: 0.58 }],
    ['E4', 1.0, 3, undefined, { velocity: 0.64, pedal: true }],
    ['E4', 0.5, 3, undefined, { velocity: 0.6 }],
    ['F4', 0.5, 4, undefined, { velocity: 0.62 }]
  ]);
  b = pushSeq(ev, b, [
    ['G4', 1.0, 5, undefined, { velocity: 0.66, pedal: true }],
    ['F4', 0.5, 4, undefined, { velocity: 0.6 }],
    ['E4', 0.5, 3, undefined, { velocity: 0.56 }],
    ['D4', 1.5, 2, undefined, { velocity: 0.56, pedal: true }],
    ['B3', 0.5, 1, undefined, { velocity: 0.5 }]
  ]);
  assertBeat(b, 100, 'Easy bar 25');

  // Bars 26–29: Theme A2'
  pushEasySigh();
  b = pushSeq(ev, b, [
    ['E4', 0.5, 3, undefined, { velocity: 0.66, pedal: true }],
    ['F4', 0.5, 4, undefined, { velocity: 0.64 }],
    ['G4', 0.5, 1, undefined, { velocity: 0.68 }],
    ['E5', 0.5, 5, undefined, { velocity: 0.74 }],
    ['D5', 1.0, 4, undefined, { velocity: 0.7, pedal: true }],
    ['C5', 0.5, 3, undefined, { velocity: 0.64 }],
    ['B4', 0.5, 2, undefined, { velocity: 0.6 }]
  ]);
  b = pushSeq(ev, b, [
    ['C5', 1.0, 5, undefined, { velocity: 0.7, pedal: true }],
    ['C4', 0.5, 1, undefined, { velocity: 0.54 }],
    ['D4', 0.5, 2, undefined, { velocity: 0.58 }],
    ['E4', 1.0, 3, undefined, { velocity: 0.64, pedal: true }],
    ['E4', 0.5, 3, undefined, { velocity: 0.6 }],
    ['F4', 0.5, 4, undefined, { velocity: 0.64 }]
  ]);
  b = pushSeq(ev, b, [
    ['G4', 1.0, 5, undefined, { velocity: 0.68, pedal: true }],
    ['F4', 0.5, 4, undefined, { velocity: 0.62 }],
    ['E4', 0.5, 3, undefined, { velocity: 0.58 }],
    ['D4', 1.0, 2, undefined, { velocity: 0.6, pedal: true }],
    ['C5', 0.5, 4, undefined, { velocity: 0.64 }],
    ['B4', 0.5, 3, undefined, { velocity: 0.62 }]
  ]);
  assertBeat(b, 116, 'Easy bar 29');

  // Bars 30–37: River Section II — Climax (4 cycles)
  pushEasyRiverCycle(false, '🔥 ¡Clímax!');
  pushEasyRiverCycle(false);
  pushEasyRiverCycle(false);
  pushEasyRiverCycle(true);
  assertBeat(b, 148, 'Easy bar 37');

  // Bars 38–41: Gentle Reprise
  pushEasySigh('🌸 Suave final');
  b = pushSeq(ev, b, [
    ['E4', 0.5, 3, undefined, { velocity: 0.54, pedal: true }],
    ['F4', 0.5, 4, undefined, { velocity: 0.52 }],
    ['G4', 0.5, 5, undefined, { velocity: 0.56 }],
    ['E4', 0.5, 3, undefined, { velocity: 0.5 }],
    ['D4', 1.0, 2, undefined, { velocity: 0.5, pedal: true }],
    ['C4', 0.5, 1, undefined, { velocity: 0.46 }],
    ['B3', 0.5, 1, undefined, { velocity: 0.44 }]
  ]);
  b = pushSeq(ev, b, [
    ['C4', 1.0, 2, undefined, { velocity: 0.52, pedal: true }],
    ['C4', 0.5, 2, undefined, { velocity: 0.46 }],
    ['D4', 0.5, 3, undefined, { velocity: 0.48 }],
    ['E4', 1.0, 3, undefined, { velocity: 0.54, pedal: true }],
    ['E4', 0.5, 3, undefined, { velocity: 0.48 }],
    ['F4', 0.5, 4, undefined, { velocity: 0.5 }]
  ]);
  b = pushSeq(ev, b, [
    ['G4', 1.0, 5, undefined, { velocity: 0.54, pedal: true }],
    ['F4', 0.5, 4, undefined, { velocity: 0.48 }],
    ['E4', 0.5, 3, undefined, { velocity: 0.46 }],
    ['D4', 2.0, 2, undefined, { velocity: 0.48, pedal: true }]
  ]);
  assertBeat(b, 164, 'Easy bar 41');

  // Bars 42–45: Poetic Finale
  pushEasySigh();
  b = pushSeq(ev, b, [
    ['E4', 0.5, 3, undefined, { velocity: 0.52, pedal: true }],
    ['F4', 0.5, 4, undefined, { velocity: 0.5 }],
    ['G4', 0.5, 1, undefined, { velocity: 0.54 }],
    ['E5', 0.5, 5, undefined, { velocity: 0.58 }],
    ['D5', 1.0, 4, undefined, { velocity: 0.54, pedal: true }],
    ['C5', 0.5, 3, undefined, { velocity: 0.46 }],
    ['B4', 0.5, 2, undefined, { velocity: 0.44 }]
  ]);
  b = pushSeq(ev, b, [
    ['C4', 1.0, 2, undefined, { velocity: 0.48, pedal: true }],
    ['C4', 0.5, 2, undefined, { velocity: 0.44 }],
    ['D4', 0.5, 3, undefined, { velocity: 0.46 }],
    ['E4', 1.0, 3, undefined, { velocity: 0.5, pedal: true }],
    ['E4', 0.5, 3, undefined, { velocity: 0.44 }],
    ['F4', 0.5, 4, undefined, { velocity: 0.46 }]
  ]);
  b = pushSeq(ev, b, [
    ['G4', 1.0, 5, undefined, { velocity: 0.5, pedal: true }],
    ['F4', 0.5, 4, undefined, { velocity: 0.44 }],
    ['E4', 0.5, 3, undefined, { velocity: 0.42 }],
    ['D4', 4.0, 2, '🌙 Ritardando...', { velocity: 0.44, pedal: true }]
  ]);
  assertBeat(b, 182, 'Easy bar 46 beat 2');

  // Bars 46 (beat 2)–47: Ending resolve on C4 (A4 transposed -9)
  b = pushSeq(ev, b, [
    ['C4', 2.0, 1, undefined, { velocity: 0.44, pedal: true }],
    ['C4', 4.0, 1, '✨ ¡Brava!', { velocity: 0.46, pedal: true }]
  ]);
  assertBeat(b, TOTAL_BEATS, 'Easy bar 47');

  return mergeTimeline(ev, [], TOTAL_BEATS);
}

export const RIVER_FLOWS_FACIL_ITEMS: StepInput[] = buildEasyCMajor();
export const RIVER_FLOWS_INTERMEDIO_ITEMS: StepInput[] = mergeTimeline(
  buildRightHandAMajor(false),
  [],
  TOTAL_BEATS
);
export const RIVER_FLOWS_AVANZADO_ITEMS: StepInput[] = mergeTimeline(
  buildRightHandAMajor(true),
  buildLeftHandAMajor(),
  TOTAL_BEATS
);
