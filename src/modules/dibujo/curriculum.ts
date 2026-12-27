import type { DrawingLesson, DrawingLevel, DrawingProfile } from './types';
import { PRINCESS_STORYBOOK_LESSONS } from './lessons/princessStorybook';
import { LEVEL_1_LESSONS } from './lessons/level1Basics';
import { LEVEL_2_LESSONS } from './lessons/level2Faces';
import { LEVEL_3_LESSONS } from './lessons/level3Angles';
import { LEVEL_4_LESSONS } from './lessons/level4HairRealism';
import { LEVEL_5_LESSONS } from './lessons/level5HandsPortrait';
import { LEVEL_6_LESSONS } from './lessons/level6Outfits';
import { LEVEL_7_LESSONS } from './lessons/level7Pets';
import { LEVEL_8_LESSONS } from './lessons/level8ChibiPoses';
import { LEVEL_9_LESSONS } from './lessons/level9Worlds';
import { LEVEL_10_LESSONS } from './lessons/level10Mastery';

export const DRAWING_LEVELS: DrawingLevel[] = [
  {
    id: 'nivel-cuentos',
    number: 0,
    title: 'Cuento de Princesas',
    subtitle: 'Dibujos de cuento en acuarela pastel paso a paso: princesas, gatitos reales, castillo, hada y unicornio',
    emoji: '👑',
    category: 'princesas',
    gradient: 'from-pink-500/20 via-purple-400/15 to-amber-300/20',
    accentBorder: 'border-pink-400/50',
    badgeTitle: 'Princesa Ilustradora',
    badgeEmoji: '👑',
    coverImage: './images/hub/dibujo.webp',
    featured: true,
    lessons: PRINCESS_STORYBOOK_LESSONS
  },
  {
    id: 'nivel-1',
    number: 1,
    title: 'Cabeza Anime y Estructura Base',
    subtitle: 'Óvalo anime, mentón limpio, vista frontal, 3/4, perfil y unión de cuello y hombros',
    emoji: '✏️',
    category: 'cabezas',
    gradient: 'from-violet-500/15 via-sky-400/10 to-purple-500/15',
    accentBorder: 'border-violet-400/35',
    badgeTitle: 'Base Anime',
    badgeEmoji: '✏️',
    lessons: LEVEL_1_LESSONS
  },
  {
    id: 'nivel-2',
    number: 2,
    title: 'Rasgos y Expresiones Anime',
    subtitle: 'Ojos grandes con brillo, narices y bocas sutiles, sonrisas, sorpresa y miradas con actitud',
    emoji: '✨',
    category: 'expresiones',
    gradient: 'from-pink-500/15 via-rose-400/10 to-fuchsia-500/15',
    accentBorder: 'border-pink-400/35',
    badgeTitle: 'Maestra Expresiva',
    badgeEmoji: '✨',
    lessons: LEVEL_2_LESSONS
  },
  {
    id: 'nivel-3',
    number: 3,
    title: 'Maniquí de Cuerpo Entero (Anatomía Base)',
    subtitle: 'Proporciones de cuerpo entero, articulaciones circulares, torso corazón-caja y líneas curvas',
    emoji: '🧍‍♀️',
    category: 'maniqui',
    gradient: 'from-purple-500/15 via-indigo-400/10 to-violet-500/15',
    accentBorder: 'border-purple-400/35',
    badgeTitle: 'Arquitecta de Anatomía',
    badgeEmoji: '🧍‍♀️',
    lessons: LEVEL_3_LESSONS
  },
  {
    id: 'nivel-4',
    number: 4,
    title: 'Cabello Anime I: Cortes Cortos y Flequillos',
    subtitle: 'Corto liso, fleco recto estilo bob, corto rizado y ondulado con mechones y volumen',
    emoji: '💇‍♀️',
    category: 'pelos-cortos',
    gradient: 'from-sky-400/15 via-cyan-400/10 to-indigo-400/15',
    accentBorder: 'border-sky-400/35',
    badgeTitle: 'Estilista de Cortes',
    badgeEmoji: '💇‍♀️',
    lessons: LEVEL_4_LESSONS
  },
  {
    id: 'nivel-5',
    number: 5,
    title: 'Manos y Pies por Construcción',
    subtitle: 'Palma en bloques simples, mano abierta, signo de paz, puño cerrado y pies proporcionados',
    emoji: '🖐️',
    category: 'manos',
    gradient: 'from-amber-400/15 via-pink-400/10 to-emerald-400/15',
    accentBorder: 'border-amber-400/35',
    badgeTitle: 'Maestra de Manos',
    badgeEmoji: '🖐️',
    lessons: LEVEL_5_LESSONS
  },
  {
    id: 'nivel-6',
    number: 6,
    title: 'Cabello Anime II: Largos, Coletas, Rodetes y Trenzas',
    subtitle: 'Melena larga lisa y ondulada, coletas gemelas, rodetes con fleco cuadrado y trenzas',
    emoji: '🎀',
    category: 'pelos-largos',
    gradient: 'from-fuchsia-500/15 via-pink-400/10 to-sky-400/15',
    accentBorder: 'border-fuchsia-400/35',
    badgeTitle: 'Estilista Anime',
    badgeEmoji: '🎀',
    lessons: LEVEL_6_LESSONS
  },
  {
    id: 'nivel-7',
    number: 7,
    title: 'Cuerpo Entero en 3/4, Perfil y Espalda',
    subtitle: 'Giro de torso y cadera en 3/4, silueta de perfil, vista de espalda y equilibrio natural',
    emoji: '🔄',
    category: 'angulos-cuerpo',
    gradient: 'from-indigo-500/15 via-sky-400/10 to-violet-500/15',
    accentBorder: 'border-indigo-400/35',
    badgeTitle: 'Dominio 360°',
    badgeEmoji: '🔄',
    lessons: LEVEL_7_LESSONS
  },
  {
    id: 'nivel-8',
    number: 8,
    title: 'Poses de Cuerpo Entero I: Naturales y Actitud',
    subtitle: 'Mano en la cintura, saludo alegre, pose sentada relajada y caminando con equilibrio',
    emoji: '💃',
    category: 'poses-base',
    gradient: 'from-rose-500/15 via-pink-400/10 to-purple-500/15',
    accentBorder: 'border-rose-400/35',
    badgeTitle: 'Directora de Poses',
    badgeEmoji: '💃',
    lessons: LEVEL_8_LESSONS
  },
  {
    id: 'nivel-9',
    number: 9,
    title: 'Poses de Cuerpo Entero II: Dinámicas y Acción',
    subtitle: 'Línea de acción en S y C, salto con energía, carrera inclinada, giro y pose heroica',
    emoji: '⚡',
    category: 'poses-accion',
    gradient: 'from-emerald-400/15 via-teal-400/10 to-amber-400/15',
    accentBorder: 'border-emerald-400/35',
    badgeTitle: 'Maestra del Movimiento',
    badgeEmoji: '⚡',
    lessons: LEVEL_9_LESSONS
  },
  {
    id: 'nivel-10',
    number: 10,
    title: 'Personaje Anime Completo: Pose, Ropa y Cabello',
    subtitle: 'Vestí tu maniquí con pliegues reales, cabello con movimiento y armá tu hoja de personaje anime',
    emoji: '👑',
    category: 'personaje',
    gradient: 'from-amber-400/20 via-fuchsia-500/15 to-purple-500/20',
    accentBorder: 'border-amber-400/45',
    badgeTitle: 'Creadora Anime Nivel 10',
    badgeEmoji: '👑',
    lessons: LEVEL_10_LESSONS
  }
];

export const ALL_DRAWING_LESSONS: DrawingLesson[] = DRAWING_LEVELS.flatMap((l) => l.lessons);

export function getDrawingLessonById(id: string): DrawingLesson | undefined {
  return ALL_DRAWING_LESSONS.find((lesson) => lesson.id === id);
}

export function getNextDrawingLesson(profile: DrawingProfile): DrawingLesson {
  const next = ALL_DRAWING_LESSONS.find((lesson) => !profile.progress[lesson.id]);
  return next ?? ALL_DRAWING_LESSONS[0];
}

export function getFollowingLesson(currentLessonId: string): DrawingLesson | null {
  const idx = ALL_DRAWING_LESSONS.findIndex((l) => l.id === currentLessonId);
  if (idx === -1 || idx >= ALL_DRAWING_LESSONS.length - 1) return null;
  return ALL_DRAWING_LESSONS[idx + 1];
}
