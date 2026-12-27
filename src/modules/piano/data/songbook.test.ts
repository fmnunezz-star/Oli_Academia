import { describe, expect, it } from 'vitest';
import { ALL_SONGBOOK_LESSONS, SONGBOOK_ENTRIES } from './songbook';
import { isBlackKey } from '../music/noteUtils';

describe('Cancionero Libre 40-song repertoire', () => {
  it('contains 40 unique songs across all 4 genres (120 playable variants)', () => {
    expect(SONGBOOK_ENTRIES).toHaveLength(40);
    expect(ALL_SONGBOOK_LESSONS).toHaveLength(120);

    const entryIds = new Set(SONGBOOK_ENTRIES.map((e) => e.id));
    expect(entryIds.size).toBe(40);

    const lessonIds = new Set(ALL_SONGBOOK_LESSONS.map((l) => l.id));
    expect(lessonIds.size).toBe(120);

    const genreCounts = SONGBOOK_ENTRIES.reduce<Record<string, number>>((acc, entry) => {
      acc[entry.genre] = (acc[entry.genre] ?? 0) + 1;
      return acc;
    }, {});

    expect(genreCounts['clasica']).toBe(10);
    expect(genreCounts['pop']).toBe(10);
    expect(genreCounts['cine-anime']).toBe(10);
    expect(genreCounts['juegos-clasicos']).toBe(10);
  });

  it('gives every song valid Fácil, Intermedio, and Difícil variants with notes inside keyRange', () => {
    for (const entry of SONGBOOK_ENTRIES) {
      const { facil, medio, desafio } = entry.variants;
      expect(facil.difficulty).toBe('facil');
      expect(medio.difficulty).toBe('medio');
      expect(desafio.difficulty).toBe('desafio');
      expect(desafio.handFocus).toBe('both');

      for (const variant of [facil, medio, desafio]) {
        expect(variant.steps.length).toBeGreaterThanOrEqual(12);
        const [minKey, maxKey] = variant.keyRange;
        for (const step of variant.steps) {
          expect(step.duration).toBeGreaterThan(0);
          expect(step.notes.length).toBeGreaterThan(0);
          for (const note of step.notes) {
            expect(note.midi).toBeGreaterThanOrEqual(minKey);
            expect(note.midi).toBeLessThanOrEqual(maxKey);
          }
        }
      }

      // Fácil stays friendly on white keys
      for (const step of facil.steps) {
        for (const note of step.notes) {
          expect(isBlackKey(note.midi), `${entry.id} facil has black key ${note.midi}`).toBe(false);
        }
      }
    }
  });
});
