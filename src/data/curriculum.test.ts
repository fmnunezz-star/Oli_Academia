import { describe, expect, it } from 'vitest';
import { ALL_LESSONS, getLessonById } from './curriculum';
import { isBlackKey } from '../music/noteUtils';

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

  it('includes Fácil, Intermedio, and Avanzado tiers for Danse Macabre and River Flows in You', () => {
    const expected: Array<{
      id: string;
      difficulty: 'facil' | 'medio' | 'desafio';
      handFocus: 'right' | 'both';
      beatsPerBar: number;
    }> = [
      { id: 'n6-danse-macabre-facil', difficulty: 'facil', handFocus: 'right', beatsPerBar: 3 },
      { id: 'n6-danse-macabre', difficulty: 'medio', handFocus: 'right', beatsPerBar: 3 },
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
    }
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
    for (const id of ['n6-danse-macabre-2m', 'n6-river-flows-avanzado']) {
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
  });
});
