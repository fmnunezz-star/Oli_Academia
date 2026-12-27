import { describe, expect, it } from 'vitest';
import {
  ALL_DRAWING_LESSONS,
  DRAWING_LEVELS,
  getDrawingLessonById,
  getFollowingLesson,
  getNextDrawingLesson
} from './curriculum';
import { DEFAULT_DRAWING_PROFILE } from './storage';

describe('Oli Dibuja paper-drawing curriculum (Cuento de Princesas + 10 anime levels · 46 lessons)', () => {
  it('defines the featured Cuento de Princesas level plus 10 progressive anime levels (46 lessons total)', () => {
    expect(DRAWING_LEVELS).toHaveLength(11);
    expect(ALL_DRAWING_LESSONS).toHaveLength(46);
    const categories = DRAWING_LEVELS.map((l) => l.category);
    expect(categories).toEqual([
      'princesas',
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

  it('has unique lesson IDs, valid viewBoxes, valid stepImages or strokes, valid annotations, and no inverted single-arc circle bugs', () => {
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
      if (lesson.stepImages && lesson.stepImages.length > 0) {
        expect(lesson.stepImages).toHaveLength(lesson.steps.length);
        for (const imgPath of lesson.stepImages) {
          expect(imgPath).toMatch(/^\.\/images\/dibujo\/.+\.webp$/);
        }
      } else {
        expect(lesson.strokes.length).toBeGreaterThanOrEqual(lesson.steps.length);
        for (const stroke of lesson.strokes) {
          expect(stroke.step).toBeGreaterThanOrEqual(0);
          expect(stroke.step).toBeLessThan(lesson.steps.length);
          expect(stroke.d.trim().length).toBeGreaterThan(0);
          // Guard against the single-arc ".9" inverted circle bug
          expect(stroke.d).not.toMatch(/0 1 0 [0-9]+\.9/);
        }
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

  it('resolves next and following lessons starting with Cuento de Princesas', () => {
    const first = getNextDrawingLesson(DEFAULT_DRAWING_PROFILE);
    expect(first.id).toBe('cuentos-princesa-estrellas');

    const second = getFollowingLesson(first.id);
    expect(second?.id).toBe('cuentos-gatito-corona');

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
    expect(afterFirstDone.id).toBe('cuentos-gatito-corona');
    expect(getDrawingLessonById('n1-cabeza-frontal')?.title).toBeTruthy();
    expect(getDrawingLessonById('n10-hoja-personaje-anime')?.difficulty).toBe('Maestría');
  });
});
