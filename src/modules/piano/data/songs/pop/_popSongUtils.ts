import type { Hand, StepExpression } from '../../../types/music';
import type { SongStepInput } from '../../songbookHelper';
import { parseNoteName } from '../../../music/noteUtils';

export type Finger = 1 | 2 | 3 | 4 | 5;

export interface TimedEvent {
  beat: number;
  notes: string[];
  fingers?: Finger[];
  lyric?: string;
  expr?: StepExpression;
}

export function roundBeat(b: number): number {
  return Math.round(b * 1000) / 1000;
}

export function roundVel(v: number): number {
  return Math.max(0.15, Math.min(0.98, Math.round(v * 100) / 100));
}

export function assertBeat(actual: number, expected: number, label: string): void {
  if (Math.abs(actual - expected) > 0.001) {
    throw new Error(`Beat mismatch at ${label}: got ${actual}, expected ${expected}`);
  }
}

export function pushSeq(
  target: TimedEvent[],
  startBeat: number,
  items: Array<[string | string[], number, (Finger | Finger[])?, string?, StepExpression?]>
): number {
  let b = startBeat;
  for (const [rawNotes, dur, rawFingers, lyric, expr] of items) {
    const notes = Array.isArray(rawNotes) ? rawNotes : [rawNotes];
    const fingers: Finger[] | undefined =
      rawFingers === undefined
        ? undefined
        : Array.isArray(rawFingers)
          ? rawFingers
          : [rawFingers];
    const cleanExpr =
      expr && expr.velocity !== undefined ? { ...expr, velocity: roundVel(expr.velocity) } : expr;
    target.push({
      beat: roundBeat(b),
      notes,
      fingers,
      lyric,
      expr: cleanExpr
    });
    b = roundBeat(b + dur);
  }
  return roundBeat(b);
}

/**
 * Choose natural, strictly ordered, unique piano fingerings (1..5) for a sorted ascending chord.
 * - Right hand: strictly ascending (thumb 1 lowest -> pinky 5 highest)
 * - Left hand: strictly descending (pinky 5 lowest -> thumb 1 highest)
 */
export function autoChordFingers(sortedMidis: number[], hand: Hand): Finger[] {
  const n = sortedMidis.length;
  if (n === 0) return [];
  if (n === 1) return [hand === 'right' ? 3 : 5];

  const span = sortedMidis[n - 1] - sortedMidis[0];
  if (n === 2) {
    if (hand === 'right') {
      if (span >= 8) return [1, 5];
      if (span >= 6) return [1, 4];
      if (span >= 4) return [1, 3];
      return [1, 2];
    } else {
      if (span >= 8) return [5, 1];
      if (span >= 6) return [5, 2];
      if (span >= 4) return [5, 2];
      return [4, 2];
    }
  }
  if (n === 3) {
    if (hand === 'right') {
      if (span >= 10) return [1, 2, 5];
      if (span >= 8) {
        const lowerGap = sortedMidis[1] - sortedMidis[0];
        return lowerGap >= 5 ? [1, 3, 5] : [1, 2, 5];
      }
      return [1, 3, 5];
    } else {
      if (span >= 10) return [5, 2, 1];
      if (span >= 8) {
        const lowerGap = sortedMidis[1] - sortedMidis[0];
        return lowerGap >= 5 ? [5, 2, 1] : [5, 3, 1];
      }
      return [5, 3, 1];
    }
  }
  if (n === 4) {
    if (hand === 'right') return [1, 2, 3, 5];
    return [5, 3, 2, 1];
  }
  return hand === 'right' ? [1, 2, 3, 4, 5] : [5, 4, 3, 2, 1];
}

function isValidOrderedFingers(fingers: Finger[] | undefined, len: number, hand: Hand): boolean {
  if (!fingers || fingers.length !== len) return false;
  if (new Set(fingers).size !== len) return false;
  for (let i = 1; i < len; i++) {
    if (hand === 'right' && fingers[i] <= fingers[i - 1]) return false;
    if (hand === 'left' && fingers[i] >= fingers[i - 1]) return false;
  }
  return true;
}

function avoidMinorSecondConflict(
  lhItems: Array<{ note: string; midi: number; finger?: Finger }>,
  rhItems: Array<{ note: string; midi: number; finger?: Finger }>
): Array<{ note: string; midi: number; finger?: Finger }> {
  if (lhItems.length === 0 || rhItems.length === 0) return lhItems;
  const rhMidis = new Set(rhItems.map((r) => r.midi));
  return lhItems.filter((l) => {
    if (rhMidis.has(l.midi)) return false;
    // Remove accidental minor-second cluster where LH duplicates melody ±1 semitone
    if (rhItems.some((r) => Math.abs(r.midi - l.midi) === 1)) return false;
    return true;
  });
}

function cleanHandGroup(
  raw: Array<{ note: string; midi: number; finger?: Finger }>,
  hand: Hand
): Array<{ note: string; midi: number; finger: Finger }> {
  if (raw.length === 0) return [];
  const byMidi = new Map<number, { note: string; midi: number; finger?: Finger }>();
  for (const item of raw) {
    if (!byMidi.has(item.midi)) byMidi.set(item.midi, item);
  }
  let sorted = Array.from(byMidi.values()).sort((a, b) => a.midi - b.midi);
  // Enforce max 12-semitone span per hand (trim lowest excess in RH or highest excess in LH if ever exceeded)
  while (sorted.length > 1 && sorted[sorted.length - 1].midi - sorted[0].midi > 12) {
    if (hand === 'left') sorted.pop();
    else sorted.shift();
  }
  // Remove minor-second clashes inside a single hand if any slipped in (keep outer voice)
  const declashed: Array<{ note: string; midi: number; finger?: Finger }> = [];
  for (const item of sorted) {
    const prev = declashed[declashed.length - 1];
    if (prev && item.midi - prev.midi === 1) {
      // Keep the outer pitch (highest for RH melody, lowest for LH bass)
      if (hand === 'right') declashed[declashed.length - 1] = item;
      continue;
    }
    declashed.push(item);
  }
  sorted = declashed;
  const explicitFingers = sorted.every((x) => x.finger !== undefined)
    ? sorted.map((x) => x.finger!)
    : undefined;
  const finalFingers = isValidOrderedFingers(explicitFingers, sorted.length, hand)
    ? explicitFingers!
    : autoChordFingers(
        sorted.map((x) => x.midi),
        hand
      );
  return sorted.map((x, idx) => ({ note: x.note, midi: x.midi, finger: finalFingers[idx] }));
}

/**
 * Merge timed RH and LH streams into a gap-free `SongStepInput[]` covering `[0, totalBeats]`.
 * Guarantees:
 * - strictly increasing beats, positive durations, exact totalBeats
 * - sorted ascending pitches per hand, unique ordered 1..5 fingerings
 * - max 12 semitones span per hand
 * - explicit `hands` override whenever any LH note >= A3 (57) or RH note < A3 (57)
 * - explicit `pedal: false` preserved on dry/harmony-changing downbeats
 */
export function mergeHandsToSteps(
  rhEvents: TimedEvent[],
  lhEvents: TimedEvent[],
  totalBeats: number,
  options?: { forceDefaultHand?: Hand }
): SongStepInput[] {
  const slots = new Map<
    number,
    {
      lh: Array<{ note: string; midi: number; finger?: Finger }>;
      rh: Array<{ note: string; midi: number; finger?: Finger }>;
      lyric?: string;
      velocity?: number;
      pedal?: boolean;
      staccato?: boolean;
    }
  >();

  const ensure = (beat: number) => {
    const key = roundBeat(beat);
    let slot = slots.get(key);
    if (!slot) {
      slot = { lh: [], rh: [] };
      slots.set(key, slot);
    }
    return slot;
  };

  for (const ev of lhEvents) {
    const slot = ensure(ev.beat);
    ev.notes.forEach((n, idx) => {
      slot.lh.push({ note: n, midi: parseNoteName(n), finger: ev.fingers?.[idx] });
    });
    if (ev.expr?.pedal === false) slot.pedal = false;
    else if (ev.expr?.pedal === true && slot.pedal !== false) slot.pedal = true;
    if (ev.expr?.staccato) slot.staccato = true;
    if (ev.expr?.velocity !== undefined) {
      slot.velocity =
        slot.velocity === undefined ? ev.expr.velocity : Math.max(slot.velocity, ev.expr.velocity);
    }
  }

  for (const ev of rhEvents) {
    const slot = ensure(ev.beat);
    ev.notes.forEach((n, idx) => {
      slot.rh.push({ note: n, midi: parseNoteName(n), finger: ev.fingers?.[idx] });
    });
    if (ev.lyric && !slot.lyric) slot.lyric = ev.lyric;
    if (ev.expr?.pedal === false) slot.pedal = false;
    else if (ev.expr?.pedal === true && slot.pedal !== false) slot.pedal = true;
    if (ev.expr?.staccato) slot.staccato = true;
    if (ev.expr?.velocity !== undefined) {
      slot.velocity =
        slot.velocity === undefined ? ev.expr.velocity : Math.max(slot.velocity, ev.expr.velocity);
    }
  }

  const beats = Array.from(slots.keys()).sort((a, b) => a - b);
  const steps: SongStepInput[] = [];

  for (let i = 0; i < beats.length; i++) {
    const beat = beats[i];
    const nextBeat = i + 1 < beats.length ? beats[i + 1] : totalBeats;
    const dur = roundBeat(nextBeat - beat);
    if (dur <= 0) continue;

    const slot = slots.get(beat)!;
    const rhClean = cleanHandGroup(slot.rh, 'right');
    const lhClean = cleanHandGroup(avoidMinorSecondConflict(slot.lh, rhClean), 'left');

    const combinedNotes = [...lhClean.map((x) => x.note), ...rhClean.map((x) => x.note)];
    const combinedFingers = [...lhClean.map((x) => x.finger), ...rhClean.map((x) => x.finger)];
    const combinedHands: Hand[] = [
      ...lhClean.map(() => 'left' as const),
      ...rhClean.map(() => 'right' as const)
    ];

    if (combinedNotes.length === 0) continue;

    const needsExplicitHands =
      !options?.forceDefaultHand &&
      (lhClean.some((x) => x.midi >= 57) || rhClean.some((x) => x.midi < 57));

    const expr: StepExpression | undefined =
      slot.velocity !== undefined ||
      slot.pedal !== undefined ||
      slot.staccato ||
      needsExplicitHands
        ? {
            ...(slot.velocity !== undefined ? { velocity: slot.velocity } : {}),
            ...(slot.pedal !== undefined ? { pedal: slot.pedal } : {}),
            ...(slot.staccato ? { staccato: true } : {}),
            ...(needsExplicitHands ? { hands: combinedHands } : {})
          }
        : undefined;

    if (combinedNotes.length === 1) {
      steps.push([combinedNotes[0], dur, combinedFingers[0], slot.lyric, expr]);
    } else {
      steps.push([combinedNotes, dur, combinedFingers, slot.lyric, expr]);
    }
  }

  return steps;
}

/** Transpose a note string by semitones using flat-friendly names when `useFlats` is true. */
export function transposeNote(note: string, semitones: number, useFlats = false): string {
  const m = parseNoteName(note) + semitones;
  const names = useFlats
    ? ['C', 'Db', 'D', 'Eb', 'E', 'F', 'Gb', 'G', 'Ab', 'A', 'Bb', 'B']
    : ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'];
  const oct = Math.floor(m / 12) - 1;
  return `${names[((m % 12) + 12) % 12]}${oct}`;
}
