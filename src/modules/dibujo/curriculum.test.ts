import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { computeStepDiffPixels } from './components/DrawingStageSvg';
import {
  SHEET_SWIPE_EDGE_GUARD_PX,
  SHEET_SWIPE_MAX_DURATION_MS,
  buildStepPhases,
  evaluateSheetSwipe
} from './components/LessonGuidePlayer';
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
import {
  ACTIVE_DRAWING_LEVEL_MANIFEST,
  ALL_DRAWING_LESSON_IDS,
  TOTAL_DRAWING_LESSONS
} from './curriculumManifest';
import { DEFAULT_DRAWING_PROFILE } from './storage';
import type { DrawingStep, PencilAction } from './types';

describe('Oli Dibuja Style Lines curriculum (A1–A10, P1–P10, B1–B10 & R1–R10)', () => {
  it('defines extensible style lines with all 4 lines active (Anime, Princesas, Roblox, Realismo)', () => {
    expect(DRAWING_STYLE_LINES.map((l) => l.id)).toEqual([
      'anime',
      'princesas',
      'roblox',
      'realismo'
    ]);
    expect(DRAWING_STYLE_LINES.find((l) => l.id === 'anime')?.status).toBe('active');
    expect(DRAWING_STYLE_LINES.find((l) => l.id === 'princesas')?.status).toBe('active');
    expect(DRAWING_STYLE_LINES.find((l) => l.id === 'roblox')?.status).toBe('active');
    expect(DRAWING_STYLE_LINES.find((l) => l.id === 'roblox')?.codePrefix).toBe('B');
    expect(DRAWING_STYLE_LINES.find((l) => l.id === 'realismo')?.status).toBe('active');
    expect(DRAWING_STYLE_LINES.find((l) => l.id === 'realismo')?.codePrefix).toBe('R');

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
    expect(getLessonsForStyleLine('anime')).toHaveLength(118);
    expect(animeLevels.find((l) => l.code === 'A1')?.lessons).toHaveLength(13);
    expect(animeLevels.find((l) => l.code === 'A2')?.lessons).toHaveLength(13);
    expect(animeLevels.find((l) => l.code === 'A3')?.lessons).toHaveLength(14);
    expect(animeLevels.find((l) => l.code === 'A4')?.lessons).toHaveLength(14);
    expect(animeLevels.find((l) => l.code === 'A5')?.lessons).toHaveLength(14);
    for (const code of ['A6', 'A7', 'A8', 'A9', 'A10']) {
      const level = animeLevels.find((l) => l.code === code);
      expect(level?.lessons, `Expected 10 lessons on ${code}`).toHaveLength(10);
      expect(level?.upcomingVariants, `Expected no upcomingVariants on ${code}`).toBeUndefined();
    }

    const robloxLevels = getLevelsForStyleLine('roblox');
    expect(robloxLevels).toHaveLength(10);
    expect(robloxLevels.map((l) => l.code)).toEqual([
      'B1',
      'B2',
      'B3',
      'B4',
      'B5',
      'B6',
      'B7',
      'B8',
      'B9',
      'B10'
    ]);
    expect(robloxLevels.map((l) => l.category)).toEqual([
      'roblox-maniquies',
      'roblox-avatares',
      'roblox-caras',
      'roblox-peinados',
      'roblox-ropa',
      'roblox-accesorios',
      'roblox-chicos',
      'roblox-mascotas',
      'roblox-duos',
      'roblox-escenas'
    ]);

    expect(getLessonsForStyleLine('roblox')).toHaveLength(99);
    expect(robloxLevels.find((l) => l.code === 'B1')?.lessons).toHaveLength(10);
    expect(robloxLevels.find((l) => l.code === 'B2')?.lessons).toHaveLength(10);
    expect(robloxLevels.find((l) => l.code === 'B3')?.lessons).toHaveLength(9);
    for (const code of ['B4', 'B5', 'B6', 'B7', 'B8', 'B9', 'B10']) {
      const level = robloxLevels.find((l) => l.code === code);
      expect(level?.lessons, `Expected 10 lessons on ${code}`).toHaveLength(10);
      expect(level?.upcomingVariants, `Expected no upcomingVariants on ${code}`).toBeUndefined();
    }

    expect(getLessonsForStyleLine('princesas')).toHaveLength(15);
    const princessLevels = getLevelsForStyleLine('princesas');
    expect(princessLevels).toHaveLength(10);
    expect(princessLevels.map((l) => l.code)).toEqual([
      'P1',
      'P2',
      'P3',
      'P4',
      'P5',
      'P6',
      'P7',
      'P8',
      'P9',
      'P10'
    ]);
    expect(princessLevels.map((l) => l.category)).toEqual([
      'princesas',
      'princesas-vestidos',
      'princesas-coronas',
      'princesas-peinados',
      'princesas-mascotas',
      'princesas-carruajes',
      'princesas-hadas',
      'princesas-merienda',
      'princesas-jardines',
      'princesas-escenas'
    ]);

    expect(getLessonsForStyleLine('realismo')).toHaveLength(22);
    const realismoLevels = getLevelsForStyleLine('realismo');
    expect(realismoLevels.find((l) => l.code === 'R1')?.lessons).toHaveLength(10);
    expect(realismoLevels.find((l) => l.code === 'R2')?.lessons).toHaveLength(9);
    expect(realismoLevels.find((l) => l.code === 'R3')?.lessons).toHaveLength(3);
    for (const code of ['R4', 'R5', 'R6', 'R7', 'R8', 'R9', 'R10']) {
      expect(realismoLevels.find((l) => l.code === code)?.lessons).toHaveLength(0);
    }

    expect(DRAWING_LEVELS).toHaveLength(40);
    expect(ALL_DRAWING_LESSONS).toHaveLength(254);
  });

  it('has unique lesson IDs, 30 illustrated steps per lesson, valid 4-phase progression, and all 7620 WebP assets non-empty on disk', () => {
    const ids = ALL_DRAWING_LESSONS.map((l) => l.id);
    expect(new Set(ids).size).toBe(ids.length);

    const publicDir = path.resolve(process.cwd(), 'public');
    let verifiedAssets = 0;

    // Verify style line and level cover images exist on disk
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

    expect(verifiedAssets).toBe(7620);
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
    expect(getFollowingLesson('cuentos-princesa-gatito')?.id).toBe('cuentos-princesa-luna');
    expect(getFollowingLesson('cuentos-princesa-sonadora')).toBeNull();
    const firstRealismo = getNextDrawingLesson(DEFAULT_DRAWING_PROFILE, 'realismo');
    expect(firstRealismo.id).toBe('realismo-esfera-luz-sombra');
    expect(getFollowingLesson('realismo-masas-cabello')?.id).toBe(
      'realismo-ojo-frontal-detallado'
    );
    expect(getFollowingLesson('realismo-ojo-mirando-arriba')?.id).toBe(
      'realismo-loomis-tres-cuartos'
    );
    expect(getFollowingLesson('realismo-luz-rembrandt')).toBeNull();
    expect(getFollowingLesson('anime-chico')?.id).toBe('anime-perfil-lateral-dulce');
    expect(getFollowingLesson('anime-perfil-trenza-flor')?.id).toBe('anime-sonrisa-picara');
    expect(getFollowingLesson('anime-valiente-decidida')?.id).toBe('anime-bob-viento');
    expect(getFollowingLesson('anime-coleta-baja-scrunchie')?.id).toBe('anime-uniforme-paz');
    expect(getFollowingLesson('anime-heroina-capa-viento')?.id).toBe('anime-gatito');
    expect(getFollowingLesson('anime-chica-con-perrito')?.id).toBe('anime-nutria-estrellita');
    expect(getFollowingLesson('anime-nutria-estrellita')?.id).toBe('anime-zorrito-bufanda');
    expect(getFollowingLesson('anime-gatito-magico-alado')?.id).toBe('anime-vestido-princesa-mono');
    expect(getFollowingLesson('anime-vestido-gala-volados')?.id).toBe('anime-chibi-saludo-sueter-celeste');
    expect(getFollowingLesson('anime-chibi-estrellita-voladora')?.id).toBe('anime-hada-bosque-alas-cristal');
    expect(getFollowingLesson('anime-guardiana-arcoiris-baculo')?.id).toBe('anime-mochila-escolar-llavero');
    expect(getFollowingLesson('anime-caja-musica-bailarina')?.id).toBe('anime-picnic-cerezos-anime');
    expect(getFollowingLesson('anime-mirador-mar-nubes')).toBeNull();
    expect(getDrawingLessonById('anime-coletas-gemelas')?.title).toBeTruthy();

    const expectedPromotedCodes: Array<[string, string]> = [
      ['anime-chico', 'A1d'],
      ['anime-perfil-lateral-dulce', 'A1e'],
      ['anime-ojos-felices-pestanas', 'A1f'],
      ['anime-rostro-lentes-redondos', 'A1g'],
      ['anime-ojo-galaxia', 'A1h'],
      ['anime-cara-mirando-arriba', 'A1i'],
      ['anime-chibi-carita-redonda', 'A1j'],
      ['anime-ojos-gato-brillantes', 'A1k'],
      ['anime-cara-pecas-gorra', 'A1l'],
      ['anime-perfil-trenza-flor', 'A1m'],
      ['anime-guino-alegre', 'A2d'],
      ['anime-puchero-enojadito', 'A2e'],
      ['anime-sonrojo-timido', 'A2f'],
      ['anime-risa-carcajadas', 'A2g'],
      ['anime-dormilona-bostezando', 'A2h'],
      ['anime-emocion-genial', 'A2i'],
      ['anime-dudando-pensativa', 'A2j'],
      ['anime-guino-travieso', 'A2k'],
      ['anime-lagrimas-emocion', 'A2l'],
      ['anime-valiente-decidida', 'A2m'],
      ['anime-cola-caballo-alta', 'A3e'],
      ['anime-ondas-largas-sirena', 'A3f'],
      ['anime-corte-hime', 'A3g'],
      ['anime-trenzas-laterales-gemelas', 'A3h'],
      ['anime-pixie-corto-moderno', 'A3i'],
      ['anime-medio-recogido-lazo', 'A3j'],
      ['anime-rulos-esponjosos', 'A3k'],
      ['anime-melena-bicolor-degradada', 'A3l'],
      ['anime-vincha-mechones-largos', 'A3m'],
      ['anime-coleta-baja-scrunchie', 'A3n'],
      ['anime-corriendo-mochila', 'A4e'],
      ['anime-saludando-paraguas', 'A4f'],
      ['anime-girando-vestido-largo', 'A4g'],
      ['anime-sentada-abrazando-rodillas', 'A4h'],
      ['anime-pose-magica-varita', 'A4i'],
      ['anime-chibi-saludando-feliz', 'A4j'],
      ['anime-caminando-bufanda', 'A4k'],
      ['anime-sentada-leyendo-libro', 'A4l'],
      ['anime-pose-deportiva-patines', 'A4m'],
      ['anime-heroina-capa-viento', 'A4n'],
      ['anime-nutria-estrellita', 'A5e'],
      ['anime-zorrito-bufanda', 'A5f'],
      ['anime-shiba-feliz', 'A5g'],
      ['anime-panda-rojo-bambu', 'A5h'],
      ['anime-hamster-semilla', 'A5i'],
      ['anime-gatito-calico-dormilon', 'A5j'],
      ['anime-ciervito-flores', 'A5k'],
      ['anime-buho-gordito', 'A5l'],
      ['anime-alpaca-esponjosa', 'A5m'],
      ['anime-gatito-magico-alado', 'A5n'],
      ['anime-vestido-princesa-mono', 'A6a'],
      ['anime-uniforme-escolar-marinero', 'A6b'],
      ['anime-buzo-oversize-orejitas', 'A6c'],
      ['anime-conjunto-patinadora-estelar', 'A6d'],
      ['anime-kimono-pastel-cerezo', 'A6e'],
      ['anime-look-invierno-bufanda', 'A6f'],
      ['anime-jardinera-bolsillos-girasol', 'A6g'],
      ['anime-traje-chica-magica-alas', 'A6h'],
      ['anime-pijama-estrellas-pantuflas', 'A6i'],
      ['anime-vestido-gala-volados', 'A6j'],
      ['anime-chibi-saludo-sueter-celeste', 'A7a'],
      ['anime-chibi-taza-chocolate', 'A7b'],
      ['anime-chibi-dormida-nube', 'A7c'],
      ['anime-chibi-abrazando-osito', 'A7d'],
      ['anime-chibi-saltando-globos', 'A7e'],
      ['anime-chibi-pintora-pincel', 'A7f'],
      ['anime-chibi-barquito-papel', 'A7g'],
      ['anime-chibi-cocinera-cupcake', 'A7h'],
      ['anime-chibi-paraguas-gotitas', 'A7i'],
      ['anime-chibi-estrellita-voladora', 'A7j'],
      ['anime-hada-bosque-alas-cristal', 'A8a'],
      ['anime-brujita-dulce-gatito', 'A8b'],
      ['anime-sirena-perlas-burbujas', 'A8c'],
      ['anime-unicornio-crin-arcoiris', 'A8d'],
      ['anime-espiritu-luna-creciente', 'A8e'],
      ['anime-dragon-bebe-nubes', 'A8f'],
      ['anime-hechicera-cristales-estrellas', 'A8g'],
      ['anime-kitsune-cola-flores', 'A8h'],
      ['anime-princesa-nieves-copos', 'A8i'],
      ['anime-guardiana-arcoiris-baculo', 'A8j'],
      ['anime-mochila-escolar-llavero', 'A9a'],
      ['anime-varita-magica-corazon-alado', 'A9b'],
      ['anime-cupcake-anime-frutilla', 'A9c'],
      ['anime-diario-secreto-candado', 'A9d'],
      ['anime-frasco-pocion-estrellitas', 'A9e'],
      ['anime-taza-te-nube-espuma', 'A9f'],
      ['anime-corona-flores-gemas', 'A9g'],
      ['anime-helado-triple-kawaii', 'A9h'],
      ['anime-auriculares-orejas-gato', 'A9i'],
      ['anime-caja-musica-bailarina', 'A9j'],
      ['anime-picnic-cerezos-anime', 'A10a'],
      ['anime-ventana-atardecer-gato', 'A10b'],
      ['anime-biblioteca-magica-madera', 'A10c'],
      ['anime-casita-arbol-farolitos', 'A10d'],
      ['anime-jardin-luciernagas-nocturno', 'A10e'],
      ['anime-pasteleria-pastel-esquina', 'A10f'],
      ['anime-playa-caracolas-olas', 'A10g'],
      ['anime-puente-lago-lotos', 'A10h'],
      ['anime-habitacion-acogedora-artista', 'A10i'],
      ['anime-mirador-mar-nubes', 'A10j']
    ];
    for (const [id, code] of expectedPromotedCodes) {
      expect(getDrawingLessonById(id)?.code, `Code mismatch for ${id}`).toBe(code);
    }

    const firstRoblox = getNextDrawingLesson(DEFAULT_DRAWING_PROFILE, 'roblox');
    expect(firstRoblox.id).toBe('roblox-maniqui-de-pie-frontal-clasica');
    expect(getFollowingLesson('roblox-maniqui-corriendo-de-lado')?.id).toBe(
      'roblox-conejita-soft-rosa'
    );
    expect(getFollowingLesson('roblox-princesa-galaxia-corona')?.id).toBe(
      'roblox-cara-sonrisa-brillante'
    );
    expect(getFollowingLesson('roblox-cara-gatito')?.id).toBe(
      'roblox-peinado-coletas-gemelas-altas'
    );
    expect(getFollowingLesson('roblox-peinado-flequillo-cortina-suave')?.id).toBe(
      'roblox-outfit-buzo-oversize-pastel'
    );
    expect(getFollowingLesson('roblox-outfit-conjunto-deportivo-retro')?.id).toBe(
      'roblox-accesorio-orejas-conejo-lazos'
    );
    expect(getFollowingLesson('roblox-accesorio-bolso-nube-arcoiris')?.id).toBe(
      'roblox-chico-skater-gorra-tabla'
    );
    expect(getFollowingLesson('roblox-chico-explorador-mochila-brujula')?.id).toBe(
      'roblox-mascota-shiba-sonriente-panuelo'
    );
    expect(getFollowingLesson('roblox-mascota-zorrito-nieve-bufanda')?.id).toBe(
      'roblox-duo-amigas-signo-paz'
    );
    expect(getFollowingLesson('roblox-duo-picnic-helados-amigas')?.id).toBe(
      'roblox-escena-casita-pastel-jardin'
    );
    expect(getFollowingLesson('roblox-escena-islas-flotantes-puentes')).toBeNull();

    const expectedRobloxCodes: Array<[string, string]> = [
      ['roblox-maniqui-de-pie-frontal-clasica', 'B1a'],
      ['roblox-maniqui-saludando-con-la-mano', 'B1b'],
      ['roblox-maniqui-manos-en-la-cintura', 'B1c'],
      ['roblox-maniqui-vista-tres-cuartos-dulce', 'B1d'],
      ['roblox-maniqui-perfil-lateral-caminando', 'B1e'],
      ['roblox-maniqui-caminando-de-frente', 'B1f'],
      ['roblox-maniqui-sentada-en-el-piso', 'B1g'],
      ['roblox-maniqui-saltando-feliz', 'B1h'],
      ['roblox-maniqui-inclinada-y-curiosa', 'B1i'],
      ['roblox-maniqui-corriendo-de-lado', 'B1j'],
      ['roblox-conejita-soft-rosa', 'B2a'],
      ['roblox-gato-punk-blanco-negro', 'B2b'],
      ['roblox-boina-celeste-invierno', 'B2c'],
      ['roblox-fresita-preppy-mono', 'B2d'],
      ['roblox-hada-pastel-estrellas', 'B2e'],
      ['roblox-gamer-pastel-auriculares', 'B2f'],
      ['roblox-estrella-y2k-denim', 'B2g'],
      ['roblox-osita-miel-otono', 'B2h'],
      ['roblox-sirena-lavanda-veraniega', 'B2i'],
      ['roblox-princesa-galaxia-corona', 'B2j'],
      ['roblox-cara-sonrisa-brillante', 'B3a'],
      ['roblox-cara-guino-gatito', 'B3b'],
      ['roblox-cara-puchero-tierno', 'B3c'],
      ['roblox-cara-sonrojo-timido', 'B3d'],
      ['roblox-cara-ojos-estrellitas', 'B3e'],
      ['roblox-cara-sorpresa-comica', 'B3f'],
      ['roblox-cara-dormilona-suave', 'B3g'],
      ['roblox-cara-lentes-redondos', 'B3h'],
      ['roblox-cara-gatito', 'B3i'],
      ['roblox-peinado-coletas-gemelas-altas', 'B4a'],
      ['roblox-peinado-ondas-sirena-largas', 'B4b'],
      ['roblox-peinado-bob-corto-con-vincha', 'B4c'],
      ['roblox-peinado-rodetes-altos-espaciales', 'B4d'],
      ['roblox-peinado-trenzas-dobles-lazos', 'B4e'],
      ['roblox-peinado-pelo-bicolor-rosa-negro', 'B4f'],
      ['roblox-peinado-cola-de-caballo-larga', 'B4g'],
      ['roblox-peinado-rulos-esponjosos-pastel', 'B4h'],
      ['roblox-peinado-medio-recogido-mono', 'B4i'],
      ['roblox-peinado-flequillo-cortina-suave', 'B4j'],
      ['roblox-outfit-buzo-oversize-pastel', 'B5a'],
      ['roblox-outfit-uniforme-escolar-tablas', 'B5b'],
      ['roblox-outfit-vestido-coquette-lazos', 'B5c'],
      ['roblox-outfit-conjunto-y2k-mariposas', 'B5d'],
      ['roblox-outfit-kimono-pastel-flores', 'B5e'],
      ['roblox-outfit-pijama-osito-celeste', 'B5f'],
      ['roblox-outfit-jardinera-denim-dulce', 'B5g'],
      ['roblox-outfit-tapado-invierno-bufanda', 'B5h'],
      ['roblox-outfit-vestido-ballet-tutu', 'B5i'],
      ['roblox-outfit-conjunto-deportivo-retro', 'B5j'],
      ['roblox-accesorio-orejas-conejo-lazos', 'B6a'],
      ['roblox-accesorio-auriculares-gatito-pastel', 'B6b'],
      ['roblox-accesorio-boina-francesa-corazon', 'B6c'],
      ['roblox-accesorio-mochila-osito-peluche', 'B6d'],
      ['roblox-accesorio-cartera-estrella-brillos', 'B6e'],
      ['roblox-accesorio-alas-hada-mariposa', 'B6f'],
      ['roblox-accesorio-gorro-rana-tierno', 'B6g'],
      ['roblox-accesorio-corona-cristal-lunas', 'B6h'],
      ['roblox-accesorio-anteojos-corazon-y2k', 'B6i'],
      ['roblox-accesorio-bolso-nube-arcoiris', 'B6j'],
      ['roblox-chico-skater-gorra-tabla', 'B7a'],
      ['roblox-chico-gamer-hoodie-auriculares', 'B7b'],
      ['roblox-chico-soft-boy-cardigan', 'B7c'],
      ['roblox-chico-ninja-kawaii-bandana', 'B7d'],
      ['roblox-chico-astronauta-espacial-pastel', 'B7e'],
      ['roblox-chico-invierno-gorro-bufanda', 'B7f'],
      ['roblox-chico-y2k-campera-denim', 'B7g'],
      ['roblox-chico-principe-estelar-capa', 'B7h'],
      ['roblox-chico-gatito-streetwear-buzo', 'B7i'],
      ['roblox-chico-explorador-mochila-brujula', 'B7j'],
      ['roblox-mascota-shiba-sonriente-panuelo', 'B8a'],
      ['roblox-mascota-gatito-calico-cascabel', 'B8b'],
      ['roblox-mascota-conejito-nube-orejudo', 'B8c'],
      ['roblox-mascota-unicornio-bebe-arcoiris', 'B8d'],
      ['roblox-mascota-dragon-pastel-alitas', 'B8e'],
      ['roblox-mascota-panda-rojo-tierno', 'B8f'],
      ['roblox-mascota-axolotl-rosado-branquias', 'B8g'],
      ['roblox-mascota-corgi-corazon-pastel', 'B8h'],
      ['roblox-mascota-pinguino-gorrito-azul', 'B8i'],
      ['roblox-mascota-zorrito-nieve-bufanda', 'B8j'],
      ['roblox-duo-amigas-signo-paz', 'B9a'],
      ['roblox-duo-abrazo-mejores-amigas', 'B9b'],
      ['roblox-duo-compartiendo-paraguas-pastel', 'B9c'],
      ['roblox-duo-patinando-juntas-estrellas', 'B9d'],
      ['roblox-duo-tarde-lectura-cojines', 'B9e'],
      ['roblox-duo-salto-doble-alegre', 'B9f'],
      ['roblox-duo-paseo-con-mascotas', 'B9g'],
      ['roblox-duo-selfie-corazon-manos', 'B9h'],
      ['roblox-duo-pijamada-almohadas-nubes', 'B9i'],
      ['roblox-duo-picnic-helados-amigas', 'B9j'],
      ['roblox-escena-casita-pastel-jardin', 'B10a'],
      ['roblox-escena-obby-colores-nubes', 'B10b'],
      ['roblox-escena-cuarto-gamer-pastel', 'B10c'],
      ['roblox-escena-cafe-gatitos-dulce', 'B10d'],
      ['roblox-escena-playa-soleada-palmeras', 'B10e'],
      ['roblox-escena-escuela-magica-estrellas', 'B10f'],
      ['roblox-escena-feria-rueda-gigante', 'B10g'],
      ['roblox-escena-heladeria-camion-pastel', 'B10h'],
      ['roblox-escena-parque-cerezo-puente', 'B10i'],
      ['roblox-escena-islas-flotantes-puentes', 'B10j']
    ];
    for (const [id, code] of expectedRobloxCodes) {
      expect(getDrawingLessonById(id)?.code, `Code mismatch for ${id}`).toBe(code);
    }
  });

  it('leaves zero Próximamente placeholders on A1..A10, B1..B10, P1, and validates P2 (10), P3 (8), and P4..P10 empty', () => {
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

    for (const completedCode of ['A1', 'A2', 'A3', 'A4', 'A5', 'A6', 'A7', 'A8', 'A9', 'A10']) {
      const level = animeLevels.find((l) => l.code === completedCode);
      expect(level, `Missing level ${completedCode}`).toBeDefined();
      expect(
        level?.upcomingVariants,
        `Expected no upcomingVariants on ${completedCode}`
      ).toBeUndefined();
    }

    const robloxLevels = getLevelsForStyleLine('roblox');
    for (const completedCode of ['B1', 'B2', 'B3', 'B4', 'B5', 'B6', 'B7', 'B8', 'B9', 'B10']) {
      const level = robloxLevels.find((l) => l.code === completedCode);
      expect(level, `Missing level ${completedCode}`).toBeDefined();
      expect(
        level?.upcomingVariants,
        `Expected no upcomingVariants on ${completedCode}`
      ).toBeUndefined();
    }

    const princessLevel = DRAWING_LEVELS.find((l) => l.id === 'nivel-cuentos');
    expect(princessLevel).toBeDefined();
    expect(princessLevel?.lessons).toHaveLength(15);
    expect(princessLevel?.upcomingVariants ?? []).toHaveLength(0);

    const princessLevels = getLevelsForStyleLine('princesas');
    const p2 = princessLevels.find((l) => l.code === 'P2');
    expect(p2?.lessons).toHaveLength(0);
    expect(p2?.upcomingVariants?.map((v) => v.code)).toEqual(
      Array.from({ length: 10 }, (_, idx) => `P2-${idx + 1}`)
    );

    const p3 = princessLevels.find((l) => l.code === 'P3');
    expect(p3?.lessons).toHaveLength(0);
    expect(p3?.upcomingVariants?.map((v) => v.code)).toEqual([
      'P3-1',
      'P3-2',
      'P3-3',
      'P3-4',
      'P3-5',
      'P3-6',
      'P3-9',
      'P3-10'
    ]);

    for (const level of [p2!, p3!]) {
      for (const variant of level.upcomingVariants ?? []) {
        expect(variant.title.trim().length, `Empty title for ${variant.code}`).toBeGreaterThan(0);
        expect(variant.emoji.trim().length, `Empty emoji for ${variant.code}`).toBeGreaterThan(0);
        expect(variant.coverImage).toMatch(
          /^\.\/images\/dibujo\/cuentos\/variants\/p([23])-([1-9]|10)\.webp$/
        );
        const absFile = path.join(publicDir, variant.coverImage.replace(/^\.\//, ''));
        expect(fs.existsSync(absFile), `Missing variant image: ${absFile}`).toBe(true);
        expect(fs.statSync(absFile).size, `Empty variant image: ${absFile}`).toBeGreaterThan(0);
      }
    }

    for (const code of ['P4', 'P5', 'P6', 'P7', 'P8', 'P9', 'P10']) {
      const level = princessLevels.find((l) => l.code === code);
      expect(level, `Missing level ${code}`).toBeDefined();
      expect(level!.lessons).toHaveLength(0);
      expect(level!.upcomingVariants ?? []).toHaveLength(0);
    }
  });

  it('defines Línea Realismo sections R1..R10 and validates all 95 total upcoming variant WebP assets on disk', () => {
    const publicDir = path.resolve(process.cwd(), 'public');
    const realismoLevels = getLevelsForStyleLine('realismo');
    expect(realismoLevels.map((l) => l.code)).toEqual([
      'R1',
      'R2',
      'R3',
      'R4',
      'R5',
      'R6',
      'R7',
      'R8',
      'R9',
      'R10'
    ]);

    expect(realismoLevels.find((l) => l.code === 'R1')?.lessons).toHaveLength(10);
    expect(realismoLevels.find((l) => l.code === 'R1')?.upcomingVariants ?? []).toHaveLength(0);
    expect(realismoLevels.find((l) => l.code === 'R2')?.lessons).toHaveLength(9);
    expect(realismoLevels.find((l) => l.code === 'R2')?.upcomingVariants ?? []).toHaveLength(0);
    expect(realismoLevels.find((l) => l.code === 'R3')?.lessons).toHaveLength(3);
    expect(realismoLevels.find((l) => l.code === 'R3')?.upcomingVariants?.map((v) => v.code)).toEqual([
      'R3-2',
      'R3-4',
      'R3-6',
      'R3-7',
      'R3-8',
      'R3-9',
      'R3-10'
    ]);

    for (const code of ['R4', 'R5', 'R6', 'R7', 'R8', 'R9', 'R10']) {
      const level = realismoLevels.find((l) => l.code === code);
      expect(level?.lessons).toHaveLength(0);
      expect(level?.upcomingVariants?.map((v) => v.code)).toEqual(
        Array.from({ length: 10 }, (_, idx) => `${code}-${idx + 1}`)
      );
    }

    const seenCodes = new Set<string>();
    let totalUpcomingVariants = 0;

    for (const level of DRAWING_LEVELS) {
      for (const variant of level.upcomingVariants ?? []) {
        expect(variant.code).toMatch(new RegExp(`^${level.code}-([1-9]|10)$`));
        expect(seenCodes.has(variant.code), `Duplicate variant code: ${variant.code}`).toBe(false);
        seenCodes.add(variant.code);
        expect(variant.title.trim().length, `Empty title for ${variant.code}`).toBeGreaterThan(0);
        expect(variant.emoji.trim().length, `Empty emoji for ${variant.code}`).toBeGreaterThan(0);
        expect(variant.coverImage).toMatch(
          /^\.\/images\/dibujo\/(cuentos|realismo)\/variants\/[pr]([1-9]|10)-([1-9]|10)\.webp$/
        );
        const absFile = path.join(publicDir, variant.coverImage.replace(/^\.\//, ''));
        expect(fs.existsSync(absFile), `Missing variant image: ${absFile}`).toBe(true);
        expect(fs.statSync(absFile).size, `Empty variant image: ${absFile}`).toBeGreaterThan(0);
        totalUpcomingVariants++;
      }
    }

    expect(totalUpcomingVariants).toBe(95);
    expect(seenCodes.size).toBe(95);
  });

  it('keeps lightweight curriculumManifest in 1:1 parity with active non-empty DRAWING_LEVELS', () => {
    const activeLevels = DRAWING_LEVELS.filter((level) => level.lessons.length > 0);
    expect(ACTIVE_DRAWING_LEVEL_MANIFEST).toEqual(
      activeLevels.map((level) => ({
        id: level.id,
        lessonIds: level.lessons.map((lesson) => lesson.id)
      }))
    );
    expect(ALL_DRAWING_LESSON_IDS).toEqual(ALL_DRAWING_LESSONS.map((lesson) => lesson.id));
    expect(TOTAL_DRAWING_LESSONS).toBe(ALL_DRAWING_LESSONS.length);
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

  it('navigates steps on single-finger horizontal swipes while rejecting edge back-swipes, multi-touch pinches, vertical pans, and long finger rests', () => {
    // Valid left swipe -> next step; valid right swipe -> prev step
    expect(
      evaluateSheetSwipe({
        startX: 400,
        startY: 300,
        endX: 310,
        endY: 312,
        durationMs: 220,
        viewportWidth: 1024,
        multiTouchAborted: false,
        isFirst: false,
        isLast: false
      })
    ).toBe('next');
    expect(
      evaluateSheetSwipe({
        startX: 300,
        startY: 300,
        endX: 390,
        endY: 295,
        durationMs: 220,
        viewportWidth: 1024,
        multiTouchAborted: false,
        isFirst: false,
        isLast: false
      })
    ).toBe('prev');

    // Boundary step guards
    expect(
      evaluateSheetSwipe({
        startX: 300,
        startY: 300,
        endX: 390,
        endY: 300,
        durationMs: 200,
        viewportWidth: 1024,
        multiTouchAborted: false,
        isFirst: true,
        isLast: false
      })
    ).toBeNull();
    expect(
      evaluateSheetSwipe({
        startX: 400,
        startY: 300,
        endX: 300,
        endY: 300,
        durationMs: 200,
        viewportWidth: 1024,
        multiTouchAborted: false,
        isFirst: false,
        isLast: true
      })
    ).toBeNull();

    // iPadOS Safari left/right system edge back-forward zone is ignored
    expect(
      evaluateSheetSwipe({
        startX: SHEET_SWIPE_EDGE_GUARD_PX - 4,
        startY: 300,
        endX: 160,
        endY: 300,
        durationMs: 210,
        viewportWidth: 1024,
        multiTouchAborted: false,
        isFirst: false,
        isLast: false
      })
    ).toBeNull();
    expect(
      evaluateSheetSwipe({
        startX: 1024 - SHEET_SWIPE_EDGE_GUARD_PX + 4,
        startY: 300,
        endX: 880,
        endY: 300,
        durationMs: 210,
        viewportWidth: 1024,
        multiTouchAborted: false,
        isFirst: false,
        isLast: false
      })
    ).toBeNull();

    // 2-finger pinch/spread gesture must never advance or rewind steps
    expect(
      evaluateSheetSwipe({
        startX: 400,
        startY: 300,
        endX: 500,
        endY: 300,
        durationMs: 240,
        viewportWidth: 1024,
        multiTouchAborted: true,
        isFirst: false,
        isLast: false
      })
    ).toBeNull();

    // Slow finger rest (> 650ms) and diagonal/vertical scrolls are rejected
    expect(
      evaluateSheetSwipe({
        startX: 400,
        startY: 300,
        endX: 300,
        endY: 300,
        durationMs: SHEET_SWIPE_MAX_DURATION_MS + 100,
        viewportWidth: 1024,
        multiTouchAborted: false,
        isFirst: false,
        isLast: false
      })
    ).toBeNull();
    expect(
      evaluateSheetSwipe({
        startX: 400,
        startY: 300,
        endX: 320,
        endY: 390,
        durationMs: 220,
        viewportWidth: 1024,
        multiTouchAborted: false,
        isFirst: false,
        isLast: false
      })
    ).toBeNull();
  });
});
