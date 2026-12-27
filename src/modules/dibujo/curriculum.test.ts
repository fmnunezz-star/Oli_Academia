import { describe, expect, it } from 'vitest';
import {
  ALL_DRAWING_LESSONS,
  DRAWING_LEVELS,
  getDrawingLessonById,
  getFollowingLesson,
  getNextDrawingLesson
} from './curriculum';
import { DEFAULT_DRAWING_PROFILE } from './storage';

describe('Oli Dibuja paper-drawing curriculum (10 levels · 40 lessons)', () => {
  it('defines 10 progressive levels with 40 lessons total', () => {
    expect(DRAWING_LEVELS).toHaveLength(10);
    expect(ALL_DRAWING_LESSONS).toHaveLength(40);
    const categories = DRAWING_LEVELS.map((l) => l.category);
    expect(categories).toEqual([
      'fundamentos',
      'rasgos',
      'angulos',
      'pelos',
      'manos',
      'outfits',
      'mascotas',
      'poses',
      'mundos',
      'maestria'
    ]);
  });

  it('has unique lesson IDs, gradual step-by-step progression, concise text, and valid strokes', () => {
    const ids = ALL_DRAWING_LESSONS.map((l) => l.id);
    expect(new Set(ids).size).toBe(ids.length);

    for (const lesson of ALL_DRAWING_LESSONS) {
      expect(lesson.steps.length).toBeGreaterThanOrEqual(8);
      expect(lesson.strokes.length).toBeGreaterThanOrEqual(lesson.steps.length);

      const strokesPerStep = Array.from({ length: lesson.steps.length }, () => 0);

      for (const step of lesson.steps) {
        expect(step.title.trim().length).toBeGreaterThan(0);
        expect(step.title.length).toBeLessThanOrEqual(40);
        expect(step.instruction.trim().length).toBeGreaterThan(0);
        expect(step.instruction.length).toBeLessThanOrEqual(90);
        if (step.tip !== undefined) {
          expect(step.tip.trim().length).toBeGreaterThan(0);
          expect(step.tip.length).toBeLessThanOrEqual(75);
        }
      }

      for (const stroke of lesson.strokes) {
        expect(stroke.step).toBeGreaterThanOrEqual(0);
        expect(stroke.step).toBeLessThan(lesson.steps.length);
        strokesPerStep[stroke.step] += 1;
        expect(stroke.d.trim().length).toBeGreaterThan(0);
        // Guard against the single-arc ".9" inverted circle bug
        expect(stroke.d).not.toMatch(/0 1 0 [0-9]+\.9/);
        if (stroke.hideFromStep !== undefined) {
          expect(stroke.hideFromStep).toBeGreaterThan(stroke.step);
          expect(stroke.hideFromStep).toBeLessThanOrEqual(lesson.steps.length);
        }
      }

      // Every step must introduce a small, gradual number of strokes (no empty steps or giant jumps)
      for (const count of strokesPerStep) {
        expect(count).toBeGreaterThanOrEqual(1);
        expect(count).toBeLessThanOrEqual(6);
      }
    }
  });

  it('resolves next and following lessons correctly as progress advances', () => {
    const first = getNextDrawingLesson(DEFAULT_DRAWING_PROFILE);
    expect(first.id).toBe('n1-escala-tonal-esfera');

    const second = getFollowingLesson(first.id);
    expect(second?.id).toBe('n1-loomis-frontal');

    const afterFirstDone = getNextDrawingLesson({
      ...DEFAULT_DRAWING_PROFILE,
      progress: {
        [first.id]: {
          lessonId: first.id,
          stars: 3,
          completions: 1,
          lastPracticedAt: new Date().toISOString()
        }
      }
    });
    expect(afterFirstDone.id).toBe('n1-loomis-frontal');
    expect(getDrawingLessonById('n5-mano-escorzo')?.difficulty).toBe('Maestría');
    expect(getDrawingLessonById('n10-hoja-personaje-oc')?.difficulty).toBe('Maestría');
  });
});
