import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import {
  ALL_DRAWING_LESSONS,
  DRAWING_LEVELS,
  DRAWING_STYLE_LINES,
  getDrawingLessonById,
  getFollowingLesson,
  getLessonsForStyleLine,
  getLevelsForStyleLine,
  getNextDrawingLesson
} from './curriculum';
import { DEFAULT_DRAWING_PROFILE } from './storage';

describe('Oli Dibuja Style Lines curriculum (Línea Anime · 5 secciones / 18 clases + Línea Princesas · 6 clases)', () => {
  it('defines extensible style lines with Línea Anime active first, Línea Princesas active, and Línea Realismo coming soon', () => {
    expect(DRAWING_STYLE_LINES.map((l) => l.id)).toEqual(['anime', 'princesas', 'realismo']);
    expect(DRAWING_STYLE_LINES.find((l) => l.id === 'anime')?.status).toBe('active');
    expect(DRAWING_STYLE_LINES.find((l) => l.id === 'princesas')?.status).toBe('active');
    expect(DRAWING_STYLE_LINES.find((l) => l.id === 'realismo')?.status).toBe('coming-soon');

    const animeLevels = getLevelsForStyleLine('anime');
    expect(animeLevels).toHaveLength(5);
    expect(animeLevels.map((l) => l.category)).toEqual([
      'anime-caras',
      'anime-expresiones',
      'anime-pelos',
      'anime-cuerpo',
      'anime-animales'
    ]);
    expect(getLessonsForStyleLine('anime')).toHaveLength(18);
    expect(getLessonsForStyleLine('princesas')).toHaveLength(6);
    expect(DRAWING_LEVELS).toHaveLength(6);
    expect(ALL_DRAWING_LESSONS).toHaveLength(24);
  });

  it('has unique lesson IDs, 10 illustrated steps per lesson, and every WebP asset present on disk', () => {
    const ids = ALL_DRAWING_LESSONS.map((l) => l.id);
    expect(new Set(ids).size).toBe(ids.length);

    const publicDir = path.resolve(process.cwd(), 'public');

    for (const lesson of ALL_DRAWING_LESSONS) {
      expect(lesson.steps).toHaveLength(10);
      expect(lesson.stepImages).toBeDefined();
      expect(lesson.stepImages).toHaveLength(10);
      expect(lesson.coverImage).toMatch(/^\.\/images\/dibujo\/.+-paso-10\.webp$/);

      for (const imgPath of lesson.stepImages ?? []) {
        expect(imgPath).toMatch(/^\.\/images\/dibujo\/.+\.webp$/);
        const absFile = path.join(publicDir, imgPath.replace(/^\.\//, ''));
        expect(fs.existsSync(absFile), `Missing image asset: ${absFile}`).toBe(true);
      }
    }
  });

  it('resolves next and following lessons scoped to each style line starting with Línea Anime', () => {
    const firstAnime = getNextDrawingLesson(DEFAULT_DRAWING_PROFILE);
    expect(firstAnime.id).toBe('anime-rostro-frontal');

    const secondAnime = getFollowingLesson(firstAnime.id);
    expect(secondAnime?.id).toBe('anime-ojos-brillantes');

    const afterFirstDone = getNextDrawingLesson(
      {
        ...DEFAULT_DRAWING_PROFILE,
        progress: {
          [firstAnime.id]: {
            lessonId: firstAnime.id,
            stars: 3,
            completions: 1,
            lastPracticedAt: new Date().toISOString()
          }
        }
      },
      'anime'
    );
    expect(afterFirstDone.id).toBe('anime-ojos-brillantes');

    const firstPrincess = getNextDrawingLesson(DEFAULT_DRAWING_PROFILE, 'princesas');
    expect(firstPrincess.id).toBe('cuentos-princesa-estrellas');
    expect(getFollowingLesson('anime-chica-con-perrito')).toBeNull();
    expect(getDrawingLessonById('anime-coletas-gemelas')?.title).toBeTruthy();
  });
});
