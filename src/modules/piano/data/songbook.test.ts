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

      // Fácil stays friendly on white keys (except chromatic pieces like Danse Macabre
      // where preserving Eb, Bb, F#, Ab is essential for the authentic melody)
      if (entry.id !== 'danse-macabre') {
        for (const step of facil.steps) {
          for (const note of step.notes) {
            expect(isBlackKey(note.midi), `${entry.id} facil has black key ${note.midi}`).toBe(
              false
            );
          }
        }
      }
    }
  });

  it('keeps Danse Macabre faithful to Kassia/Liszt across Fácil, Intermedio, and Difícil', () => {
    const entry = SONGBOOK_ENTRIES.find((e) => e.id === 'danse-macabre');
    expect(entry).toBeDefined();

    for (const variant of [entry!.variants.facil, entry!.variants.medio, entry!.variants.desafio]) {
      const last = variant.steps[variant.steps.length - 1];
      const totalBeats = last.beat + last.duration;
      expect(totalBeats % 3).toBe(0);

      // Must preserve real G-minor accidentals (Eb5=75, Eb4=63, Bb4=70, F#4=66, Ab4=68)
      const allMidis = new Set(variant.steps.flatMap((s) => s.notes.map((n) => n.midi)));
      expect(allMidis.has(75)).toBe(true); // Eb5 tritone
      expect(allMidis.has(63)).toBe(true); // Eb4 chromatic descent
      expect(allMidis.has(70)).toBe(true); // Bb4 skeleton waltz
      expect(allMidis.has(66)).toBe(true); // F#4 dominant tension
      expect(allMidis.has(68)).toBe(true); // Ab4 F-minor modulation
    }

    // Difícil includes deep midnight chimes (D2=38) and authentic F-minor bass (F2=41)
    const hardMidis = new Set(
      entry!.variants.desafio.steps.flatMap((s) => s.notes.map((n) => n.midi))
    );
    expect(hardMidis.has(38)).toBe(true); // D2 midnight chime
    expect(hardMidis.has(41)).toBe(true); // F2 F-minor bass
  });
});
