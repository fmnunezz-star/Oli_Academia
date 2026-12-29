import { describe, expect, it } from 'vitest';
import { ALL_LESSONS, COURSES, getLessonById } from './curriculum';
import {
  ALL_PIANO_LESSON_IDS,
  PIANO_COURSE_MANIFEST,
  PIANO_NIVEL_1_LESSON_IDS,
  TOTAL_PIANO_LESSONS
} from './curriculumManifest';
import { isBlackKey } from '../music/noteUtils';
import { computeLessonDurationSec } from '../components/lessonNoteLogic';

describe('curriculum integrity', () => {
  it('has unique lesson IDs and every note inside its keyboard keyRange', () => {
    const ids = new Set<string>();
    for (const lesson of ALL_LESSONS) {
      expect(ids.has(lesson.id)).toBe(false);
      ids.add(lesson.id);
      expect(lesson.steps.length).toBeGreaterThan(0);

      const [minKey, maxKey] = lesson.keyRange;
      for (const step of lesson.steps) {
        expect(step.duration).toBeGreaterThan(0);
        for (const note of step.notes) {
          expect(note.midi).toBeGreaterThanOrEqual(minKey);
          expect(note.midi).toBeLessThanOrEqual(maxKey);
        }
      }
    }
  });

  it('includes Fácil, Intermedio, and Difícil/Avanzado tiers for Para Elisa, Danse Macabre, and River Flows in You', () => {
    const expected: Array<{
      id: string;
      difficulty: 'facil' | 'medio' | 'desafio';
      handFocus: 'right' | 'both';
      beatsPerBar: number;
    }> = [
      { id: 'n6-para-elisa-facil', difficulty: 'facil', handFocus: 'right', beatsPerBar: 3 },
      { id: 'n6-para-elisa', difficulty: 'medio', handFocus: 'both', beatsPerBar: 3 },
      { id: 'n6-para-elisa-2m', difficulty: 'desafio', handFocus: 'both', beatsPerBar: 3 },
      { id: 'n6-danse-macabre-facil', difficulty: 'facil', handFocus: 'right', beatsPerBar: 3 },
      { id: 'n6-danse-macabre', difficulty: 'medio', handFocus: 'both', beatsPerBar: 3 },
      { id: 'n6-danse-macabre-2m', difficulty: 'desafio', handFocus: 'both', beatsPerBar: 3 },
      { id: 'n6-river-flows-facil', difficulty: 'facil', handFocus: 'right', beatsPerBar: 4 },
      { id: 'n6-river-flows', difficulty: 'medio', handFocus: 'right', beatsPerBar: 4 },
      { id: 'n6-river-flows-avanzado', difficulty: 'desafio', handFocus: 'both', beatsPerBar: 4 }
    ];

    for (const cfg of expected) {
      const lesson = getLessonById(cfg.id);
      expect(lesson, `missing lesson ${cfg.id}`).toBeDefined();
      expect(lesson!.difficulty).toBe(cfg.difficulty);
      expect(lesson!.handFocus).toBe(cfg.handFocus);
      expect(lesson!.category).toBe('cancion');

      const last = lesson!.steps[lesson!.steps.length - 1];
      const totalBeats = last.beat + last.duration;
      expect(totalBeats % cfg.beatsPerBar).toBe(0);
      if (cfg.id.startsWith('n6-para-elisa')) {
        expect(lesson!.pickupBeats).toBe(1);
      }
      if (cfg.id.startsWith('n6-danse-macabre')) {
        expect(totalBeats).toBe(1542); // 514 full 3/4 bars exact Kassia VbmT-I35k10
        expect(lesson!.steps.filter((s) => s.tempo !== undefined).length).toBe(17);
        expect(lesson!.steps.every((s) => s.notes.every((n) => n.midi >= 21 && n.midi <= 108))).toBe(true);
      }
    }

    // Avanzado matches Kassia VbmT-I35k10 music span (~8:47 / 527.3s; integrated = 530.0s)
    const dmHard = getLessonById('n6-danse-macabre-2m')!;
    const dmHardSec = computeLessonDurationSec(dmHard.steps, dmHard.bpm);
    expect(dmHardSec).toBeGreaterThanOrEqual(515);
    expect(dmHardSec).toBeLessThanOrEqual(545);
  });

  it('keeps River Flows in You · Fácil strictly on white keys', () => {
    const lesson = getLessonById('n6-river-flows-facil');
    expect(lesson).toBeDefined();
    for (const step of lesson!.steps) {
      for (const note of step.notes) {
        expect(isBlackKey(note.midi)).toBe(false);
      }
    }
  });

  it('assigns left/right hands accurately in 2-hand Avanzado arrangements', () => {
    // Arrangements that strictly split at A3 (MIDI 57)
    for (const id of ['n6-river-flows-avanzado']) {
      const lesson = getLessonById(id)!;
      let leftCount = 0;
      let rightCount = 0;
      for (const step of lesson.steps) {
        for (const note of step.notes) {
          if (note.midi < 57) {
            expect(note.hand).toBe('left');
            leftCount++;
          } else {
            expect(note.hand).toBe('right');
            rightCount++;
          }
        }
      }
      expect(leftCount).toBeGreaterThan(20);
      expect(rightCount).toBeGreaterThan(40);
    }

    // Para Elisa & Danse Macabre (Intermedio & Difícil) use explicit cross-over hand overrides
    // (Para Elisa: LH plays >= A3; Danse Macabre: LH plays >= A3 and RH takes low octaves E3–G#3 above C#2–F#2 bass)
    for (const id of [
      'n6-para-elisa',
      'n6-para-elisa-2m',
      'n6-danse-macabre',
      'n6-danse-macabre-2m'
    ]) {
      const lesson = getLessonById(id)!;
      const isParaElisa = id.startsWith('n6-para-elisa');
      let leftCount = 0;
      let rightCount = 0;
      for (const step of lesson.steps) {
        const lh = step.notes.filter((n) => n.hand === 'left');
        const rh = step.notes.filter((n) => n.hand === 'right');
        leftCount += lh.length;
        rightCount += rh.length;
        for (const note of step.notes) {
          if (isParaElisa && note.midi < 57) {
            expect(note.hand, `${id} beat ${step.beat} midi ${note.midi}`).toBe('left');
          }
          expect(note.hand === 'left' || note.hand === 'right').toBe(true);
        }
        if (lh.length > 0 && rh.length > 0) {
          const maxLh = Math.max(...lh.map((n) => n.midi));
          const minRh = Math.min(...rh.map((n) => n.midi));
          expect(
            maxLh,
            `${id} beat ${step.beat} LH (${maxLh}) crosses above RH (${minRh})`
          ).toBeLessThan(minRh);
        }
        for (const [handLabel, handNotes] of [
          ['left', lh],
          ['right', rh]
        ] as const) {
          if (handNotes.length >= 2) {
            const sorted = [...handNotes].sort((a, b) => a.midi - b.midi);
            expect(
              sorted[sorted.length - 1].midi - sorted[0].midi,
              `${id} ${handLabel} span at beat ${step.beat}`
            ).toBeLessThanOrEqual(12);
          }
          const fingers = handNotes.map((n) => n.finger).filter((f): f is 1 | 2 | 3 | 4 | 5 => f !== undefined);
          expect(
            new Set(fingers).size,
            `${id} duplicate ${handLabel} finger at beat ${step.beat}`
          ).toBe(fingers.length);
        }
      }
      expect(leftCount).toBeGreaterThan(20);
      expect(rightCount).toBeGreaterThan(40);
    }
  });

  it('expands Oli Piano to 10 complete levels (nivel-1 through nivel-10)', () => {
    expect(COURSES).toHaveLength(10);
    expect(COURSES.map((c) => c.id)).toEqual([
      'nivel-1',
      'nivel-2',
      'nivel-3',
      'nivel-4',
      'nivel-5',
      'nivel-6',
      'nivel-7',
      'nivel-8',
      'nivel-9',
      'nivel-10'
    ]);
    COURSES.forEach((course, idx) => {
      expect(course.order).toBe(idx + 1);
      expect(course.lessons.length).toBeGreaterThanOrEqual(3);
      const lessonOrders = new Set<number>();
      for (const lesson of course.lessons) {
        expect(lesson.courseId).toBe(course.id);
        expect(
          lessonOrders.has(lesson.order),
          `duplicate order ${lesson.order} in ${course.id} (${lesson.id})`
        ).toBe(false);
        lessonOrders.add(lesson.order);
      }
    });
  });

  it('validates all 16 lessons in Levels 7–10 for complete bars, hand focus, and ranges', () => {
    const expectedAdvancedIds = [
      'n7-hanon-gatito',
      'n7-lectura-sol-fa',
      'n7-escala-do-paso-pulgar',
      'n7-vals-gatitos',
      'n8-acordes-alegres-tristes',
      'n8-inversiones-magicas',
      'n8-progresion-pop-4-acordes',
      'n8-arpegios-estelares',
      'n9-gimnasia-dos-manos',
      'n9-escala-sol-mayor',
      'n9-ritmo-videojuego',
      'n9-canon-pachelbel',
      'n10-arpegio-concierto',
      'n10-opening-anime',
      'n10-claro-de-luna-sueno',
      'n10-gran-final-academia'
    ];

    const advancedCourses = COURSES.filter((c) => c.order >= 7);
    expect(advancedCourses).toHaveLength(4);
    expect(advancedCourses.flatMap((c) => c.lessons.map((l) => l.id))).toEqual(expectedAdvancedIds);

    for (const id of expectedAdvancedIds) {
      const lesson = getLessonById(id)!;
      expect(lesson, `missing lesson ${id}`).toBeDefined();

      const [minKey, maxKey] = lesson.keyRange;
      const last = lesson.steps[lesson.steps.length - 1];
      const totalBeats = last.beat + last.duration;
      expect(totalBeats % lesson.timeSignature[0], `${id} totalBeats=${totalBeats}`).toBe(0);

      let leftCount = 0;
      let rightCount = 0;
      for (const step of lesson.steps) {
        for (const note of step.notes) {
          expect(note.midi).toBeGreaterThanOrEqual(minKey);
          expect(note.midi).toBeLessThanOrEqual(maxKey);
          if (lesson.handFocus === 'right') {
            expect(note.hand, `${id} should only have right-hand notes`).toBe('right');
            rightCount++;
          } else if (lesson.handFocus === 'both') {
            if (note.midi < 57) {
              expect(note.hand).toBe('left');
              leftCount++;
            } else {
              expect(note.hand).toBe('right');
              rightCount++;
            }
          }
        }
      }

      expect(rightCount, `${id} right-hand notes`).toBeGreaterThan(10);
      if (lesson.handFocus === 'both') {
        expect(leftCount, `${id} left-hand notes`).toBeGreaterThanOrEqual(8);
      }
    }

    // Verify key musical features in new exercises
    const gMajorScale = getLessonById('n9-escala-sol-mayor')!;
    const hasFSharp5 = gMajorScale.steps.some((s) => s.notes.some((n) => n.midi === 78));
    expect(hasFSharp5).toBe(true);

    const chordsLesson = getLessonById('n8-acordes-alegres-tristes')!;
    const triadSteps = chordsLesson.steps.filter((s) => s.notes.length === 3);
    expect(triadSteps.length).toBeGreaterThanOrEqual(8);
  });

  it('keeps lightweight curriculumManifest in 1:1 parity with COURSES and ALL_LESSONS', () => {
    expect(PIANO_COURSE_MANIFEST).toEqual(
      COURSES.map((course) => ({
        id: course.id,
        lessonIds: course.lessons.map((lesson) => lesson.id)
      }))
    );
    expect(ALL_PIANO_LESSON_IDS).toEqual(ALL_LESSONS.map((lesson) => lesson.id));
    expect(TOTAL_PIANO_LESSONS).toBe(ALL_LESSONS.length);
    expect(PIANO_NIVEL_1_LESSON_IDS).toEqual(
      ALL_LESSONS.filter((l) => l.courseId === 'nivel-1').map((l) => l.id)
    );
  });
});
