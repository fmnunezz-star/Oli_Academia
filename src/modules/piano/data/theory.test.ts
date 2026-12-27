import { describe, expect, it } from 'vitest';
import { COURSES } from './curriculum';
import { THEORY_MODULES, getTheoryForCourse } from './theory';
import { isBlackKey } from '../music/noteUtils';

describe('hands-on piano theory modules', () => {
  it('provides interactive piano-only theory exercises for all 10 levels without text slides or text quizzes', () => {
    expect(COURSES).toHaveLength(10);

    for (const course of COURSES) {
      const mod = getTheoryForCourse(course.id);
      expect(mod, `missing theory module for ${course.id}`).toBeDefined();
      expect(mod!.levelNumber).toBe(course.order);
      expect(mod!.exercises.length).toBeGreaterThanOrEqual(4);

      // Ensure legacy text-based slides and text quizzes are gone
      expect('slides' in (mod as unknown as Record<string, unknown>)).toBe(false);
      expect('quiz' in (mod as unknown as Record<string, unknown>)).toBe(false);

      // Final exercise is always a hands-on piano challenge
      const lastExercise = mod!.exercises[mod!.exercises.length - 1];
      expect(lastExercise.isChallenge).toBe(true);
      expect(lastExercise.showKeyGuides).toBe(false);
    }
  });

  it('keeps every exercise note inside its white-key keyRange with valid monotonic beats', () => {
    const ids = new Set<string>();

    for (const mod of Object.values(THEORY_MODULES)) {
      for (const ex of mod.exercises) {
        expect(ids.has(ex.id), `duplicate exercise id ${ex.id}`).toBe(false);
        ids.add(ex.id);

        const [minKey, maxKey] = ex.keyRange;
        expect(minKey).toBeLessThan(maxKey);
        expect(isBlackKey(minKey), `${ex.id} minKey ${minKey} should be a white key`).toBe(false);
        expect(isBlackKey(maxKey), `${ex.id} maxKey ${maxKey} should be a white key`).toBe(false);
        expect(ex.steps.length).toBeGreaterThanOrEqual(4);

        // Badge should stay compact musical notation, never prose sentences
        expect(ex.badge.length).toBeLessThanOrEqual(28);

        let prevBeat = -1;
        for (const step of ex.steps) {
          expect(step.duration).toBeGreaterThan(0);
          expect(step.beat).toBeGreaterThan(prevBeat);
          prevBeat = step.beat;
          expect(step.notes.length).toBeGreaterThan(0);

          for (const note of step.notes) {
            expect(note.midi, `${ex.id} note ${note.midi} < minKey ${minKey}`).toBeGreaterThanOrEqual(
              minKey
            );
            expect(note.midi, `${ex.id} note ${note.midi} > maxKey ${maxKey}`).toBeLessThanOrEqual(
              maxKey
            );
          }
        }

        if (ex.spotlightMidis) {
          for (const m of ex.spotlightMidis) {
            expect(m).toBeGreaterThanOrEqual(minKey);
            expect(m).toBeLessThanOrEqual(maxKey);
          }
        }
      }
    }
  });
});
