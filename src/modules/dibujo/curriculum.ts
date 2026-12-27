import type {
  DrawingLesson,
  DrawingLevel,
  DrawingProfile,
  DrawingStyleLine,
  DrawingStyleLineId
} from './types';
import {
  ANIME_ANIMALES_LESSONS,
  ANIME_CARAS_LESSONS,
  ANIME_CUERPO_LESSONS,
  ANIME_EXPRESIONES_LESSONS,
  ANIME_PELOS_LESSONS
} from './lessons/animeLine';
import { PRINCESS_STORYBOOK_LESSONS } from './lessons/princessStorybook';
import { A1_UPCOMING_VARIANTS } from './variants/a1Variants';
import { A2_UPCOMING_VARIANTS } from './variants/a2Variants';
import { A3_UPCOMING_VARIANTS } from './variants/a3Variants';
import { A4_UPCOMING_VARIANTS } from './variants/a4Variants';
import { A5_UPCOMING_VARIANTS } from './variants/a5Variants';

/**
 * Líneas de estilo de Oli Dibuja.
 * Arquitectura modular pensada para ir sumando nuevas líneas (Realismo, Kawaii, Paisajes, etc.)
 * manteniendo cada estilo 100% consistente e ilustrado paso a paso.
 */
export const DRAWING_STYLE_LINES: DrawingStyleLine[] = [
  {
    id: 'anime',
    codePrefix: 'A',
    title: 'Línea Anime',
    shortTitle: 'Anime',
    subtitle: 'Caras, expresiones, pelos, posturas de cuerpo entero y animales en estilo anime moderno',
    emoji: '🌸',
    status: 'active',
    gradient: 'from-pink-500/20 via-fuchsia-500/15 to-amber-300/20',
    accentBorder: 'border-pink-400/55',
    coverImage: './images/dibujo/anime/rostro-frontal-paso-30.webp',
    stepLegend: ['1–6. Guías celestes', '7–24. Boceto y tinta', '25–30. Color anime']
  },
  {
    id: 'princesas',
    codePrefix: 'P',
    title: 'Línea Princesas',
    shortTitle: 'Princesas',
    subtitle: 'Dibujos de cuento en acuarela pastel paso a paso: princesas, gatitos reales, castillo y unicornio',
    emoji: '👑',
    status: 'active',
    gradient: 'from-purple-500/20 via-pink-400/15 to-amber-300/20',
    accentBorder: 'border-purple-400/50',
    coverImage: './images/dibujo/cuentos/princesa-estrellas-paso-30.webp',
    stepLegend: ['1–6. Guías', '7–24. Boceto y tinta', '25–30. Acuarela pastel']
  },
  {
    id: 'realismo',
    codePrefix: 'R',
    title: 'Línea Realismo',
    shortTitle: 'Realismo',
    subtitle: 'Luces, sombras a grafito, retratos y naturaleza realista paso a paso (¡próximamente!)',
    emoji: '✏️',
    status: 'coming-soon',
    gradient: 'from-sky-500/15 via-indigo-400/10 to-violet-500/15',
    accentBorder: 'border-sky-400/35'
  }
];

export const DRAWING_LEVELS: DrawingLevel[] = [
  {
    id: 'nivel-anime-caras',
    code: 'A1',
    styleLine: 'anime',
    number: 1,
    title: 'Solo Caras y Ojos',
    subtitle: 'Rostro frontal, ojos cristalinos con destellos y vista en 3/4 con proporciones anime',
    emoji: '🎀',
    category: 'anime-caras',
    gradient: 'from-pink-500/20 via-rose-400/15 to-amber-300/15',
    accentBorder: 'border-pink-400/45',
    badgeTitle: 'Maestra de Rostros Anime',
    badgeEmoji: '🎀',
    coverImage: './images/dibujo/anime/rostro-frontal-paso-30.webp',
    lessons: ANIME_CARAS_LESSONS,
    upcomingVariants: A1_UPCOMING_VARIANTS
  },
  {
    id: 'nivel-anime-expresiones',
    code: 'A2',
    styleLine: 'anime',
    number: 2,
    title: 'Caras y Expresiones',
    subtitle: 'Sonrisa pícara, mirada llena de estrellitas y cara cómica de sorpresa',
    emoji: '✨',
    category: 'anime-expresiones',
    gradient: 'from-fuchsia-500/20 via-pink-400/15 to-purple-400/15',
    accentBorder: 'border-fuchsia-400/45',
    badgeTitle: 'Reina de Expresiones',
    badgeEmoji: '✨',
    coverImage: './images/dibujo/anime/mirada-estrellitas-paso-30.webp',
    lessons: ANIME_EXPRESIONES_LESSONS,
    upcomingVariants: A2_UPCOMING_VARIANTS
  },
  {
    id: 'nivel-anime-pelos',
    code: 'A3',
    styleLine: 'anime',
    number: 3,
    title: 'Pelos y Peinados Anime',
    subtitle: 'Bob al viento, coletas gemelas, pelo largo con trenza y rodetes dobles con flequillo',
    emoji: '💇‍♀️',
    category: 'anime-pelos',
    gradient: 'from-violet-500/20 via-fuchsia-400/15 to-sky-400/15',
    accentBorder: 'border-violet-400/45',
    badgeTitle: 'Estilista Anime',
    badgeEmoji: '💇‍♀️',
    coverImage: './images/dibujo/anime/coletas-gemelas-paso-30.webp',
    lessons: ANIME_PELOS_LESSONS,
    upcomingVariants: A3_UPCOMING_VARIANTS
  },
  {
    id: 'nivel-anime-cuerpo',
    code: 'A4',
    styleLine: 'anime',
    number: 4,
    title: 'Cuerpo Entero y Posturas',
    subtitle: 'Chicas anime de cuerpo entero: de pie con signo de paz, saltando, sentada y con vestido',
    emoji: '💃',
    category: 'anime-cuerpo',
    gradient: 'from-amber-400/20 via-pink-400/15 to-purple-500/15',
    accentBorder: 'border-amber-400/45',
    badgeTitle: 'Directora de Poses',
    badgeEmoji: '💃',
    coverImage: './images/dibujo/anime/uniforme-paz-paso-30.webp',
    lessons: ANIME_CUERPO_LESSONS,
    upcomingVariants: A4_UPCOMING_VARIANTS
  },
  {
    id: 'nivel-anime-animales',
    code: 'A5',
    styleLine: 'anime',
    number: 5,
    title: 'Animales Anime',
    subtitle: 'Gatito con cascabel, perrito gigante esponjoso, conejito con flor y escena abrazando a su mascota',
    emoji: '🐾',
    category: 'anime-animales',
    gradient: 'from-emerald-400/20 via-teal-400/15 to-sky-400/15',
    accentBorder: 'border-emerald-400/45',
    badgeTitle: 'Amiga de Animales Anime',
    badgeEmoji: '🐾',
    coverImage: './images/dibujo/anime/gatito-anime-paso-30.webp',
    lessons: ANIME_ANIMALES_LESSONS,
    upcomingVariants: A5_UPCOMING_VARIANTS
  },
  {
    id: 'nivel-cuentos',
    code: 'P1',
    styleLine: 'princesas',
    number: 6,
    title: 'Cuento de Princesas',
    subtitle: 'Dibujos de cuento en acuarela pastel paso a paso: princesas, gatitos reales, castillo, hada y unicornio',
    emoji: '👑',
    category: 'princesas',
    gradient: 'from-pink-500/20 via-purple-400/15 to-amber-300/20',
    accentBorder: 'border-pink-400/50',
    badgeTitle: 'Princesa Ilustradora',
    badgeEmoji: '👑',
    coverImage: './images/dibujo/cuentos/princesa-estrellas-paso-30.webp',
    lessons: PRINCESS_STORYBOOK_LESSONS
  }
];

export const ALL_DRAWING_LESSONS: DrawingLesson[] = DRAWING_LEVELS.flatMap((l) => l.lessons);

export function getStyleLineById(id: DrawingStyleLineId): DrawingStyleLine | undefined {
  return DRAWING_STYLE_LINES.find((line) => line.id === id);
}

export function getLevelsForStyleLine(styleLineId: DrawingStyleLineId): DrawingLevel[] {
  return DRAWING_LEVELS.filter((level) => level.styleLine === styleLineId);
}

export function getLessonsForStyleLine(styleLineId: DrawingStyleLineId): DrawingLesson[] {
  return getLevelsForStyleLine(styleLineId).flatMap((level) => level.lessons);
}

export function getDrawingLessonById(id: string): DrawingLesson | undefined {
  return ALL_DRAWING_LESSONS.find((lesson) => lesson.id === id);
}

export function getNextDrawingLesson(
  profile: DrawingProfile,
  styleLineId?: DrawingStyleLineId
): DrawingLesson {
  const pool = styleLineId ? getLessonsForStyleLine(styleLineId) : ALL_DRAWING_LESSONS;
  const effectivePool = pool.length > 0 ? pool : ALL_DRAWING_LESSONS;
  const next = effectivePool.find((lesson) => !profile.progress[lesson.id]);
  return next ?? effectivePool[0];
}

export function getFollowingLesson(currentLessonId: string): DrawingLesson | null {
  const current = getDrawingLessonById(currentLessonId);
  if (!current) return null;
  const level = DRAWING_LEVELS.find((l) => l.id === current.levelId);
  const pool = level ? getLessonsForStyleLine(level.styleLine) : ALL_DRAWING_LESSONS;
  const idx = pool.findIndex((l) => l.id === currentLessonId);
  if (idx === -1 || idx >= pool.length - 1) return null;
  return pool[idx + 1];
}
