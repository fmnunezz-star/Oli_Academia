import { describe, expect, it } from 'vitest';
import { getLessonById } from './curriculum';
import { getSongbookEntryById } from './songbook';
import { isBlackKey, midiToAmerican } from '../music/noteUtils';
import { OLI_49_KEY_RANGE, resolveKeyboardRange } from '../music/keyboardLayout';

const A_MAJOR_PITCH_CLASSES = new Set([9, 11, 1, 2, 4, 6, 8]); // A, B, C#, D, E, F#, G#
const TOTAL_BARS = 47;
const TOTAL_BEATS = TOTAL_BARS * 4; // 188 beats

describe('River Flows in You (complete 47-bar Kassia / 10th Anniversary arrangement)', () => {
  it('wires identical complete 47-bar versions into both Cancionero Libre and Academia Nivel 6', () => {
    const sb = getSongbookEntryById('river-flows-in-you');
    expect(sb).toBeDefined();

    const pairs = [
      { sb: sb!.variants.facil, ac: getLessonById('n6-river-flows-facil')! },
      { sb: sb!.variants.medio, ac: getLessonById('n6-river-flows')! },
      { sb: sb!.variants.desafio, ac: getLessonById('n6-river-flows-avanzado')! }
    ];

    for (const { sb: sbLesson, ac: acLesson } of pairs) {
      expect(acLesson).toBeDefined();
      expect(sbLesson.bpm).toBe(acLesson.bpm);
      expect(sbLesson.timeSignature).toEqual([4, 4]);
      expect(acLesson.timeSignature).toEqual([4, 4]);
      expect(sbLesson.steps.length).toBe(acLesson.steps.length);

      for (const lesson of [sbLesson, acLesson]) {
        let cursor = 0;
        const [minKey, maxKey] = lesson.keyRange;
        const [dispMin, dispMax] = resolveKeyboardRange(lesson.keyRange, 'oli-49');

        for (const step of lesson.steps) {
          expect(step.beat).toBeCloseTo(cursor, 3);
          expect(step.duration).toBeGreaterThanOrEqual(0.25);
          // Every duration lies cleanly on the 16th-note grid
          expect(Math.round(step.duration * 4)).toBeCloseTo(step.duration * 4, 5);

          // No duplicate pitches within a single simultaneous step
          const midis = step.notes.map((n) => n.midi);
          expect(new Set(midis).size, `${lesson.id} dup pitch at beat ${step.beat}`).toBe(
            midis.length
          );

          for (const note of step.notes) {
            expect(note.midi).toBeGreaterThanOrEqual(minKey);
            expect(note.midi).toBeLessThanOrEqual(maxKey);
            expect(note.midi).toBeGreaterThanOrEqual(dispMin);
            expect(note.midi).toBeLessThanOrEqual(dispMax);
            expect(note.finger).toBeGreaterThanOrEqual(1);
            expect(note.finger).toBeLessThanOrEqual(5);
          }
          cursor += step.duration;
        }

        expect(cursor).toBeCloseTo(TOTAL_BEATS, 3);
      }

      // Cancionero and Academia share exact note sequences
      expect(sbLesson.steps.map((s) => s.notes.map((n) => n.midi))).toEqual(
        acLesson.steps.map((s) => s.notes.map((n) => n.midi))
      );
      expect(sbLesson.keySignature).toBe(acLesson.keySignature);
    }

    // Fácil stays in C major white keys (no key signature); Intermedio & Difícil use A major ('A')
    expect(sb!.variants.facil.keySignature).toBeUndefined();
    expect(sb!.variants.medio.keySignature).toBe('A');
    expect(sb!.variants.desafio.keySignature).toBe('A');
  });

  it('keeps Fácil complete (47 bars), strictly white keys, >= eighth notes, and inside Oli 49 keys', () => {
    const facil = getSongbookEntryById('river-flows-in-you')!.variants.facil;
    expect(facil.difficulty).toBe('facil');
    expect(facil.handFocus).toBe('right');
    expect(facil.steps.length).toBeGreaterThan(200);

    // First 8 notes = exact transposed opening motif C5-B4-C5-B4-C5-G4-C5-F4
    expect(facil.steps.slice(0, 8).map((s) => midiToAmerican(s.notes[0].midi))).toEqual([
      'C5',
      'B4',
      'C5',
      'B4',
      'C5',
      'G4',
      'C5',
      'F4'
    ]);

    for (const step of facil.steps) {
      expect(step.duration).toBeGreaterThanOrEqual(0.5);
      for (const note of step.notes) {
        expect(isBlackKey(note.midi), `unexpected black key ${midiToAmerican(note.midi)}`).toBe(
          false
        );
        expect(note.hand).toBe('right');
        expect(note.midi).toBeGreaterThanOrEqual(OLI_49_KEY_RANGE[0]);
        expect(note.midi).toBeLessThanOrEqual(OLI_49_KEY_RANGE[1]);
      }
    }
  });

  it('keeps Intermedio strictly diatonic in A major with authentic peaks and 16th-note waves', () => {
    const medio = getSongbookEntryById('river-flows-in-you')!.variants.medio;
    expect(medio.difficulty).toBe('medio');
    expect(medio.handFocus).toBe('right');
    expect(medio.steps.length).toBeGreaterThan(350);

    // Exact opening motif A5-G#5-A5-G#5-A5-E5-A5-D5
    expect(medio.steps.slice(0, 8).map((s) => midiToAmerican(s.notes[0].midi))).toEqual([
      'A5',
      'G#5',
      'A5',
      'G#5',
      'A5',
      'E5',
      'A5',
      'D5'
    ]);

    const allMidis = new Set<number>();
    let sixteenthCount = 0;
    for (const step of medio.steps) {
      if (Math.abs(step.duration - 0.25) < 0.001) sixteenthCount++;
      for (const note of step.notes) {
        allMidis.add(note.midi);
        expect(
          A_MAJOR_PITCH_CLASSES.has(note.midi % 12),
          `out-of-key note ${midiToAmerican(note.midi)} at beat ${step.beat}`
        ).toBe(true);
        expect(note.hand).toBe('right');
      }
    }

    expect(sixteenthCount).toBeGreaterThan(150);
    expect(allMidis.has(85)).toBe(true); // C#6
    expect(allMidis.has(86)).toBe(true); // D6
    expect(allMidis.has(88)).toBe(true); // E6 peak
  });

  it('gives Difícil/Avanzado full 2-hand F#m-D-A-E arpeggios, dynamics, pedal, and clean hand split', () => {
    const hard = getSongbookEntryById('river-flows-in-you')!.variants.desafio;
    expect(hard.difficulty).toBe('desafio');
    expect(hard.handFocus).toBe('both');
    expect(hard.clef).toBe('grand');
    expect(hard.steps.length).toBeGreaterThan(400);

    let leftNotes = 0;
    let rightNotes = 0;
    let pedalSteps = 0;
    let minVel = 1;
    let maxVel = 0;
    const bassMidis = new Set<number>();
    const trebleMidis = new Set<number>();

    for (const step of hard.steps) {
      if (step.pedal) pedalSteps++;
      if (step.velocity !== undefined) {
        minVel = Math.min(minVel, step.velocity);
        maxVel = Math.max(maxVel, step.velocity);
      }
      for (const note of step.notes) {
        expect(
          A_MAJOR_PITCH_CLASSES.has(note.midi % 12),
          `out-of-key note ${midiToAmerican(note.midi)} at beat ${step.beat}`
        ).toBe(true);
        if (note.midi < 57) {
          expect(note.hand).toBe('left');
          leftNotes++;
          bassMidis.add(note.midi);
        } else {
          expect(note.hand).toBe('right');
          rightNotes++;
          trebleMidis.add(note.midi);
        }
      }
    }

    expect(leftNotes).toBeGreaterThan(120);
    expect(rightNotes).toBeGreaterThan(400);
    expect(pedalSteps).toBeGreaterThan(60);
    expect(minVel).toBeLessThanOrEqual(0.5);
    expect(maxVel).toBeGreaterThanOrEqual(0.8);

    // Essential bass roots F#2 (42), D2 (38), A2 (45), E2 (40) & top E6 (88)
    for (const bass of [42, 38, 45, 40]) {
      expect(bassMidis.has(bass)).toBe(true);
    }
    expect(trebleMidis.has(85)).toBe(true); // C#6
    expect(trebleMidis.has(88)).toBe(true); // E6

    // Bar 47 (beat 184) resolves on complete F# minor concert chord
    const finalStep = hard.steps[hard.steps.length - 1];
    expect(finalStep.beat).toBeCloseTo(184, 3);
    expect(finalStep.duration).toBeCloseTo(4, 3);
    expect(finalStep.notes.map((n) => midiToAmerican(n.midi))).toEqual([
      'F#2',
      'C#3',
      'F#3',
      'A3',
      'C#4',
      'A4'
    ]);
  });

  it('uses clean A-major ascending bass, consonant m38 reprise, continuous m2/m4 D5 sustain, rounded velocities, and ergonomic fingerings', () => {
    const hard = getSongbookEntryById('river-flows-in-you')!.variants.desafio;
    const stepAt = (beat: number) => hard.steps.find((s) => Math.abs(s.beat - beat) < 0.001)!;

    // Bars 1 & 3: D5 on beat 3.5 does NOT redundantly re-pedal, avoiding cutting D2 at 1.5 beats;
    // computePedalBarDurSec caps D2 at fullBarDurSec (4 beats, hold to ~beat 5.76 + damper tail to ~7.26 at 64 BPM).
    expect(stepAt(3.5).pedal).toBeFalsy();
    expect(stepAt(11.5).pedal).toBeFalsy();

    // Bar 6 & Bar 14 A-major bass ascends A2 -> C#3 -> E3 (no inverted A2 -> E3 -> C#3 jump)
    expect(stepAt(20).notes.find((n) => n.hand === 'left')!.midi).toBe(45); // A2
    expect(stepAt(20.5).notes.find((n) => n.hand === 'left')!.midi).toBe(49); // C#3
    expect(stepAt(21).notes.find((n) => n.hand === 'left')!.midi).toBe(52); // E3
    expect(stepAt(52).notes.find((n) => n.hand === 'left')!.midi).toBe(45); // A2
    expect(stepAt(52.5).notes.find((n) => n.hand === 'left')!.midi).toBe(49); // C#3
    expect(stepAt(53).notes.find((n) => n.hand === 'left')!.midi).toBe(52); // E3

    // Bar 38 gentle reprise beats 2..3.5 play D2 -> A2 -> D3 (no E2 clash directly beneath D5)
    expect(stepAt(150).notes.find((n) => n.hand === 'left')!.midi).toBe(38); // D2
    expect(stepAt(150.5).notes.find((n) => n.hand === 'left')!.midi).toBe(45); // A2
    expect(stepAt(151).notes.find((n) => n.hand === 'left')!.midi).toBe(50); // D3
    expect(stepAt(151.5).notes.every((n) => n.midi !== 40)).toBe(true); // no E2 under D5

    // Ergonomic small-hand fingerings on wide RH intervals
    expect(stepAt(20).notes.filter((n) => n.hand === 'right').map((n) => n.finger)).toEqual([1, 2, 4]);
    expect(stepAt(92).notes.filter((n) => n.hand === 'right').map((n) => n.finger)).toEqual([1, 5]);
    expect(stepAt(168.5).notes.filter((n) => n.hand === 'right').map((n) => n.finger)).toEqual([5]);

    // Velocities are rounded cleanly (no 0.5599999999999999 float drift)
    for (const step of hard.steps) {
      if (step.velocity !== undefined) {
        expect(step.velocity).toBe(Math.round(step.velocity * 100) / 100);
        expect(step.velocity).toBeGreaterThanOrEqual(0.05);
        expect(step.velocity).toBeLessThanOrEqual(1);
      }
    }
  });
});
