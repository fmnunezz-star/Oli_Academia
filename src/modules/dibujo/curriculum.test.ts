import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { computeStepDiffPixels } from './components/DrawingStageSvg';
import { buildStepPhases } from './components/LessonGuidePlayer';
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
import type { DrawingStep, PencilAction } from './types';

describe('Oli Dibuja Style Lines curriculum (Línea Anime · 10 secciones / 20 clases + Línea Princesas · 6 clases · 30 pasos c/u)', () => {
  it('defines extensible style lines with Línea Anime active first, Línea Princesas active, and Línea Realismo coming soon', () => {
    expect(DRAWING_STYLE_LINES.map((l) => l.id)).toEqual(['anime', 'princesas', 'realismo']);
    expect(DRAWING_STYLE_LINES.find((l) => l.id === 'anime')?.status).toBe('active');
    expect(DRAWING_STYLE_LINES.find((l) => l.id === 'princesas')?.status).toBe('active');
    expect(DRAWING_STYLE_LINES.find((l) => l.id === 'realismo')?.status).toBe('coming-soon');

    const animeLevels = getLevelsForStyleLine('anime');
    expect(animeLevels).toHaveLength(10);
    expect(animeLevels.map((l) => l.category)).toEqual([
      'anime-caras',
      'anime-expresiones',
      'anime-pelos',
      'anime-cuerpo',
      'anime-animales',
      'anime-ropa',
      'anime-chibi',
      'anime-fantasia',
      'anime-objetos',
      'anime-escenas'
    ]);
    expect(getLessonsForStyleLine('anime')).toHaveLength(20);
    expect(getLessonsForStyleLine('princesas')).toHaveLength(6);
    expect(DRAWING_LEVELS).toHaveLength(11);
    expect(ALL_DRAWING_LESSONS).toHaveLength(26);
  });

  it('has unique lesson IDs, 30 illustrated steps per lesson, valid 4-phase progression, and all 780 WebP assets non-empty on disk', () => {
    const ids = ALL_DRAWING_LESSONS.map((l) => l.id);
    expect(new Set(ids).size).toBe(ids.length);

    const publicDir = path.resolve(process.cwd(), 'public');
    let verifiedAssets = 0;

    // Verify style line and level cover images point to -paso-30.webp and exist on disk
    for (const line of DRAWING_STYLE_LINES) {
      if (line.coverImage) {
        expect(line.coverImage).toMatch(/^\.\/images\/dibujo\/.+-paso-30\.webp$/);
        const absCover = path.join(publicDir, line.coverImage.replace(/^\.\//, ''));
        expect(fs.existsSync(absCover), `Missing style line cover: ${absCover}`).toBe(true);
        expect(fs.statSync(absCover).size).toBeGreaterThan(0);
      }
    }

    for (const level of DRAWING_LEVELS) {
      if (level.coverImage) {
        expect(level.coverImage).toMatch(/^\.\/images\/dibujo\/.+-paso-30\.webp$/);
        const absCover = path.join(publicDir, level.coverImage.replace(/^\.\//, ''));
        expect(fs.existsSync(absCover), `Missing level cover: ${absCover}`).toBe(true);
        expect(fs.statSync(absCover).size).toBeGreaterThan(0);
      }
    }

    // Verify unique code prefixes on style lines and unique section codes matching prefix
    const prefixes = DRAWING_STYLE_LINES.map((l) => l.codePrefix);
    expect(new Set(prefixes).size).toBe(prefixes.length);
    for (const p of prefixes) {
      expect(p).toMatch(/^[A-Z]$/);
    }

    const levelCodes = DRAWING_LEVELS.map((l) => l.code);
    expect(new Set(levelCodes).size).toBe(levelCodes.length);
    const levelCodeById = new Map<string, string>();
    for (const level of DRAWING_LEVELS) {
      const line = DRAWING_STYLE_LINES.find((s) => s.id === level.styleLine);
      expect(line, `Missing style line for ${level.id}`).toBeDefined();
      expect(level.code).toMatch(new RegExp(`^${line!.codePrefix}[1-9]\\d*$`));
      levelCodeById.set(level.id, level.code);
    }

    const lessonCodes = ALL_DRAWING_LESSONS.map((l) => l.code);
    expect(new Set(lessonCodes).size).toBe(lessonCodes.length);

    for (const lesson of ALL_DRAWING_LESSONS) {
      const expectedLevelCode = levelCodeById.get(lesson.levelId);
      expect(expectedLevelCode, `Missing level code for ${lesson.id}`).toBeDefined();
      expect(lesson.code).toMatch(new RegExp(`^${expectedLevelCode}[a-z]+$`));
      expect(lesson.steps).toHaveLength(30);
      expect(lesson.stepImages).toBeDefined();
      expect(lesson.stepImages).toHaveLength(30);
      expect(lesson.coverImage).toMatch(/^\.\/images\/dibujo\/.+-paso-30\.webp$/);

      // Unique non-empty (action, title) pairs and unique non-empty instructions per lesson
      const phaseActionTitles = lesson.steps.map((s) => `${s.action}::${s.title.trim()}`);
      const trimmedInstructions = lesson.steps.map((s) => s.instruction.trim());
      for (const s of lesson.steps) {
        expect(s.title.trim().length, `Empty step title in ${lesson.id}`).toBeGreaterThan(0);
        expect(
          s.instruction.trim().length,
          `Empty step instruction in ${lesson.id}`
        ).toBeGreaterThan(0);
      }
      expect(
        new Set(phaseActionTitles).size,
        `Duplicate (action, title) step found in ${lesson.id}`
      ).toBe(30);
      expect(
        new Set(trimmedInstructions).size,
        `Duplicate step instruction found in ${lesson.id}`
      ).toBe(30);

      // Contiguous 4-phase action progression: guias -> boceto -> tinta -> color
      const phases = buildStepPhases(lesson.steps);
      expect(phases.map((p) => p.key), `Invalid phase progression in ${lesson.id}`).toEqual([
        'guias',
        'boceto',
        'tinta',
        'color'
      ]);
      expect(phases.reduce((sum, p) => sum + p.stepIndices.length, 0)).toBe(30);

      for (let i = 0; i < (lesson.stepImages?.length ?? 0); i++) {
        const imgPath = lesson.stepImages![i];
        expect(imgPath).toMatch(new RegExp(`^\\./images/dibujo/.+-paso-${i + 1}\\.webp$`));
        const absFile = path.join(publicDir, imgPath.replace(/^\.\//, ''));
        expect(fs.existsSync(absFile), `Missing image asset: ${absFile}`).toBe(true);
        expect(fs.statSync(absFile).size, `Empty image asset: ${absFile}`).toBeGreaterThan(0);
        verifiedAssets++;
      }
    }

    expect(verifiedAssets).toBe(780);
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
    expect(getFollowingLesson('anime-chica-con-perrito')?.id).toBe('anime-nutria-estrellita');
    expect(getFollowingLesson('anime-nutria-estrellita')).toBeNull();
    expect(getDrawingLessonById('anime-coletas-gemelas')?.title).toBeTruthy();
    expect(getDrawingLessonById('anime-chico')?.code).toBe('A1d');
    expect(getDrawingLessonById('anime-nutria-estrellita')?.code).toBe('A5e');
  });

  it('defines valid Próximamente preview variants per anime section (A1..A10, with A1-7 -> A1d, A5-8 -> A5e, and 18 initial A6..A10 ideas) and none on P1 without polluting lessons', () => {
    const publicDir = path.resolve(process.cwd(), 'public');
    const animeLevels = getLevelsForStyleLine('anime');
    expect(animeLevels.map((l) => l.code)).toEqual([
      'A1',
      'A2',
      'A3',
      'A4',
      'A5',
      'A6',
      'A7',
      'A8',
      'A9',
      'A10'
    ]);

    const expectedCodesByLevel: Record<string, string[]> = {
      A1: ['A1-1', 'A1-2', 'A1-3', 'A1-4', 'A1-5', 'A1-6', 'A1-8', 'A1-9', 'A1-10'],
      A5: ['A5-1', 'A5-2', 'A5-3', 'A5-4', 'A5-5', 'A5-6', 'A5-7', 'A5-9', 'A5-10'],
      A6: ['A6-1', 'A6-2', 'A6-3', 'A6-4', 'A6-5'],
      A7: ['A7-1', 'A7-2', 'A7-5'],
      A8: ['A8-1', 'A8-2', 'A8-3', 'A8-4', 'A8-5'],
      A9: ['A9-1', 'A9-2', 'A9-4', 'A9-5'],
      A10: ['A10-1']
    };

    const seenCodes = new Set<string>();
    let totalVariants = 0;

    for (const level of animeLevels) {
      expect(level.upcomingVariants, `Missing upcomingVariants on ${level.code}`).toBeDefined();
      const expectedCodes =
        expectedCodesByLevel[level.code] ??
        Array.from({ length: 10 }, (_, idx) => `${level.code}-${idx + 1}`);
      expect(level.upcomingVariants!.map((v) => v.code)).toEqual(expectedCodes);

      level.upcomingVariants!.forEach((variant) => {
        expect(seenCodes.has(variant.code), `Duplicate variant code: ${variant.code}`).toBe(false);
        seenCodes.add(variant.code);

        expect(variant.title.trim().length, `Empty title for ${variant.code}`).toBeGreaterThan(0);
        expect(variant.emoji.trim().length, `Empty emoji for ${variant.code}`).toBeGreaterThan(0);
        expect(variant.coverImage).toMatch(
          /^\.\/images\/dibujo\/anime\/variants\/a([1-9]|10)-([1-9]|10)\.webp$/
        );

        const absFile = path.join(publicDir, variant.coverImage.replace(/^\.\//, ''));
        expect(fs.existsSync(absFile), `Missing variant image: ${absFile}`).toBe(true);
        expect(fs.statSync(absFile).size, `Empty variant image: ${absFile}`).toBeGreaterThan(0);
        totalVariants++;
      });
    }

    expect(totalVariants).toBe(66);
    expect(seenCodes.size).toBe(66);

    const princessLevel = DRAWING_LEVELS.find((l) => l.id === 'nivel-cuentos');
    expect(princessLevel).toBeDefined();
    expect(princessLevel?.upcomingVariants).toBeUndefined();
  });
});

describe('Oli Dibuja 30-step UI helpers (buildStepPhases & computeStepDiffPixels)', () => {
  const makeSteps = (actions: PencilAction[]): DrawingStep[] =>
    actions.map((action, idx) => ({
      title: `Paso ${idx + 1}`,
      instruction: `Instrucción ${idx + 1}`,
      action
    }));

  it('groups 30-step lessons into 4 contiguous phases and merges goma inside the Tinta phase', () => {
    const steps = makeSteps([
      ...Array<PencilAction>(6).fill('suave'),
      ...Array<PencilAction>(10).fill('normal'),
      ...Array<PencilAction>(7).fill('firme'),
      'goma',
      ...Array<PencilAction>(6).fill('color')
    ]);
    const phases = buildStepPhases(steps);

    expect(phases).toHaveLength(4);
    expect(phases.map((p) => p.key)).toEqual(['guias', 'boceto', 'tinta', 'color']);
    expect(phases.map((p) => [p.startIndex, p.endIndex, p.stepIndices.length])).toEqual([
      [0, 5, 6],
      [6, 15, 10],
      [16, 23, 8],
      [24, 29, 6]
    ]);
    expect(buildStepPhases([])).toEqual([]);
  });

  const makeBlankBuffer = (w: number, h: number, rgb: [number, number, number] = [250, 250, 246]) => {
    const buf = new Uint8ClampedArray(w * h * 4);
    for (let i = 0; i < w * h; i++) {
      const p = i * 4;
      buf[p] = rgb[0];
      buf[p + 1] = rgb[1];
      buf[p + 2] = rgb[2];
      buf[p + 3] = 255;
    }
    return buf;
  };

  it('returns zero changes for identical frames', () => {
    const w = 40;
    const h = 40;
    const paper = makeBlankBuffer(w, h);
    const res = computeStepDiffPixels(paper, paper, w, h, 'normal');
    expect(res.changedCount).toBe(0);
    expect(res.pixels.every((v) => v === 0)).toBe(true);
  });

  it('highlights newly darkened strokes in vibrant magenta-pink in stroke mode', () => {
    const w = 40;
    const h = 40;
    const prev = makeBlankBuffer(w, h);
    const curr = new Uint8ClampedArray(prev);

    // Draw a crisp dark ink vertical stroke
    for (let y = 10; y < 30; y++) {
      for (let x = 18; x < 21; x++) {
        const p = (y * w + x) * 4;
        curr[p] = 20;
        curr[p + 1] = 20;
        curr[p + 2] = 20;
      }
    }

    const res = computeStepDiffPixels(prev, curr, w, h, 'firme');
    expect(res.mode).toBe('stroke');
    expect(res.changedCount).toBeGreaterThanOrEqual(60);

    const center = (20 * w + 19) * 4;
    expect(res.pixels[center]).toBe(236);
    expect(res.pixels[center + 1]).toBe(58);
    expect(res.pixels[center + 2]).toBe(148);
    expect(res.pixels[center + 3]).toBeGreaterThan(200);

    // Unchanged corner stays fully transparent
    expect(res.pixels[3]).toBe(0);
  });

  it('draws a smooth glowing perimeter contour in color mode without obscuring interior colors', () => {
    const w = 48;
    const h = 48;
    const prev = makeBlankBuffer(w, h);
    const curr = new Uint8ClampedArray(prev);

    // Fill a 24x24 pastel pink region
    for (let y = 12; y < 36; y++) {
      for (let x = 12; x < 36; x++) {
        const p = (y * w + x) * 4;
        curr[p] = 248;
        curr[p + 1] = 182;
        curr[p + 2] = 194;
      }
    }

    const res = computeStepDiffPixels(prev, curr, w, h, 'color');
    expect(res.mode).toBe('color');
    expect(res.changedCount).toBeGreaterThan(400);

    const edgeAlpha = res.pixels[(12 * w + 24) * 4 + 3];
    const interiorAlpha = res.pixels[(24 * w + 24) * 4 + 3];
    expect(edgeAlpha).toBeGreaterThan(120);
    expect(interiorAlpha).toBeLessThan(25);
  });

  it('highlights erased blue guide lines in gentle mint in goma mode', () => {
    const w = 40;
    const h = 40;
    const prev = makeBlankBuffer(w, h);
    const curr = makeBlankBuffer(w, h);

    // Put blue guide strokes only in prev (erased in curr)
    for (let y = 10; y < 30; y++) {
      for (let x = 18; x < 21; x++) {
        const p = (y * w + x) * 4;
        prev[p] = 120;
        prev[p + 1] = 180;
        prev[p + 2] = 225;
      }
    }

    const res = computeStepDiffPixels(prev, curr, w, h, 'goma');
    expect(res.mode).toBe('goma');
    expect(res.changedCount).toBeGreaterThanOrEqual(60);

    const center = (20 * w + 19) * 4;
    expect(res.pixels[center]).toBe(16);
    expect(res.pixels[center + 1]).toBe(185);
    expect(res.pixels[center + 2]).toBe(129);
    expect(res.pixels[center + 3]).toBeGreaterThan(80);
  });
});
