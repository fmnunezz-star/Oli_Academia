import { describe, expect, it } from 'vitest';
import {
  ALL_DRAWING_LESSONS,
  DRAWING_LEVELS,
  getDrawingLessonById,
  getFollowingLesson,
  getNextDrawingLesson
} from './curriculum';
import { DEFAULT_DRAWING_PROFILE } from './storage';

describe('Oli Dibuja anime paper-drawing curriculum (10 levels · 40 lessons)', () => {
  it('defines 10 progressive anime levels with 40 lessons total', () => {
    expect(DRAWING_LEVELS).toHaveLength(10);
    expect(ALL_DRAWING_LESSONS).toHaveLength(40);
    const categories = DRAWING_LEVELS.map((l) => l.category);
    expect(categories).toEqual([
      'cabezas',
      'expresiones',
      'maniqui',
      'pelos-cortos',
      'manos',
      'pelos-largos',
      'angulos-cuerpo',
      'poses-base',
      'poses-accion',
      'personaje'
    ]);
  });

  it('has unique lesson IDs, valid viewBoxes, valid strokes, valid annotations, and no inverted single-arc circle bugs', () => {
    const ids = ALL_DRAWING_LESSONS.map((l) => l.id);
    expect(new Set(ids).size).toBe(ids.length);

    for (const lesson of ALL_DRAWING_LESSONS) {
      if (lesson.viewBox !== undefined) {
        const parts = lesson.viewBox.trim().split(/[\s,]+/).map(Number);
        expect(parts).toHaveLength(4);
        expect(parts.every((n) => Number.isFinite(n))).toBe(true);
        expect(parts[2]).toBeGreaterThan(0);
        expect(parts[3]).toBeGreaterThan(0);
      }

      expect(lesson.steps.length).toBeGreaterThanOrEqual(4);
      expect(lesson.strokes.length).toBeGreaterThanOrEqual(lesson.steps.length);
      for (const stroke of lesson.strokes) {
        expect(stroke.step).toBeGreaterThanOrEqual(0);
        expect(stroke.step).toBeLessThan(lesson.steps.length);
        expect(stroke.d.trim().length).toBeGreaterThan(0);
        // Guard against the single-arc ".9" inverted circle bug
        expect(stroke.d).not.toMatch(/0 1 0 [0-9]+\.9/);
      }

      if (lesson.annotations) {
        for (const ann of lesson.annotations) {
          expect(ann.step).toBeGreaterThanOrEqual(0);
          expect(ann.step).toBeLessThan(lesson.steps.length);
          if (ann.hideFromStep !== undefined) {
            expect(ann.hideFromStep).toBeGreaterThan(ann.step);
          }
          expect(Number.isFinite(ann.targetX)).toBe(true);
          expect(Number.isFinite(ann.targetY)).toBe(true);
          expect(Number.isFinite(ann.labelX)).toBe(true);
          expect(Number.isFinite(ann.labelY)).toBe(true);
          expect(ann.text.trim().length).toBeGreaterThan(0);
        }
      }
    }
  });

  it('resolves next and following lessons correctly as progress advances', () => {
    const first = getNextDrawingLesson(DEFAULT_DRAWING_PROFILE);
    expect(first.id).toBe('n1-cabeza-frontal');

    const second = getFollowingLesson(first.id);
    expect(second?.id).toBe('n1-cabeza-tres-cuartos');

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
    expect(afterFirstDone.id).toBe('n1-cabeza-tres-cuartos');
    expect(getDrawingLessonById('n10-hoja-personaje-anime')?.difficulty).toBe('Maestría');
  });
});
