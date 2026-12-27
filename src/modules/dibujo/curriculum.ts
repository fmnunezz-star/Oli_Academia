import type { DrawingLesson, DrawingLevel, DrawingProfile } from './types';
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
    id: 'nivel-1',
    number: 1,
    title: 'Bases Mágicas: Luz, Sombras y Formas',
    subtitle: 'Luces y sombras kawaii, cabeza anime, avatar Roblox en bloques 3D y casita cozy de Heartopia',
    emoji: '🎨',
    category: 'fundamentos',
    gradient: 'from-violet-500/15 via-sky-400/10 to-purple-500/15',
    accentBorder: 'border-violet-400/35',
    badgeTitle: 'Artista Inicial',
    badgeEmoji: '🎨',
    lessons: LEVEL_1_LESSONS
  },
  {
    id: 'nivel-2',
    number: 2,
    title: 'Ojos Anime y Expresiones Kawaii',
    subtitle: 'Ojos brillantes con destellos, sonrisas felices, emociones chibi y orejitas de gatito',
    emoji: '✨',
    category: 'rasgos',
    gradient: 'from-pink-500/15 via-rose-400/10 to-fuchsia-500/15',
    accentBorder: 'border-pink-400/35',
    badgeTitle: 'Maestra Kawaii',
    badgeEmoji: '✨',
    lessons: LEVEL_2_LESSONS
  },
  {
    id: 'nivel-3',
    number: 3,
    title: 'Poses 3/4, Outfits Roblox y Mascotas',
    subtitle: 'Cabeza anime en 3/4 y perfil, looks con pliegues estilo Dress to Impress y gatito de Heartopia',
    emoji: '🎮',
    category: 'angulos',
    gradient: 'from-purple-500/15 via-indigo-400/10 to-violet-500/15',
    accentBorder: 'border-purple-400/35',
    badgeTitle: 'Creadora de Mundos',
    badgeEmoji: '🎮',
    lessons: LEVEL_3_LESSONS
  },
  {
    id: 'nivel-4',
    number: 4,
    title: 'Cabello Anime: Brillo y Peinados',
    subtitle: 'Flequillo con banda de brillo, coletas twintails, rodetes con rulos y trenza con flores',
    emoji: '🎀',
    category: 'pelos',
    gradient: 'from-fuchsia-500/15 via-pink-400/10 to-amber-400/15',
    accentBorder: 'border-fuchsia-400/35',
    badgeTitle: 'Estilista Anime',
    badgeEmoji: '🎀',
    lessons: LEVEL_4_LESSONS
  },
  {
    id: 'nivel-5',
    number: 5,
    title: 'Manos, Poses y Tu Personaje Completo',
    subtitle: 'Mano signo de paz, saludo 3D, tacita cozy de Heartopia y retrato anime final',
    emoji: '🏆',
    category: 'manos',
    gradient: 'from-amber-400/15 via-pink-400/10 to-emerald-400/15',
    accentBorder: 'border-amber-400/35',
    badgeTitle: 'Ilustradora Estrella',
    badgeEmoji: '🏆',
    lessons: LEVEL_5_LESSONS
  },
  {
    id: 'nivel-6',
    number: 6,
    title: 'Moda Roblox y Vestuarios Mágicos',
    subtitle: 'Vestido con volados, look streetwear Roblox, alas de hada y mochila gatito',
    emoji: '👗',
    category: 'outfits',
    gradient: 'from-rose-500/15 via-pink-400/10 to-purple-500/15',
    accentBorder: 'border-rose-400/35',
    badgeTitle: 'Diseñadora Estelar',
    badgeEmoji: '👗',
    lessons: LEVEL_6_LESSONS
  },
  {
    id: 'nivel-7',
    number: 7,
    title: 'Mascotas Mágicas de Heartopia y Adopt Me',
    subtitle: 'Gatito en nube, perrito Corgi, conejito pastel y dragón bebé kawaii',
    emoji: '🐾',
    category: 'mascotas',
    gradient: 'from-sky-400/15 via-cyan-400/10 to-violet-500/15',
    accentBorder: 'border-sky-400/35',
    badgeTitle: 'Amiga de Mascotas',
    badgeEmoji: '🐾',
    lessons: LEVEL_7_LESSONS
  },
  {
    id: 'nivel-8',
    number: 8,
    title: 'Poses Dinámicas: Acción y Movimiento',
    subtitle: 'Salto con línea de acción, pose idol anime, sentada dibujando y chibi en patines',
    emoji: '💃',
    category: 'poses',
    gradient: 'from-fuchsia-500/15 via-purple-400/10 to-pink-500/15',
    accentBorder: 'border-fuchsia-400/35',
    badgeTitle: 'Maestra del Movimiento',
    badgeEmoji: '💃',
    lessons: LEVEL_8_LESSONS
  },
  {
    id: 'nivel-9',
    number: 9,
    title: 'Fondos Cozy de Heartopia y Perspectiva',
    subtitle: 'Habitación en perspectiva, cafetería de gatitos, jardín con luciérnagas y merienda kawaii',
    emoji: '🏡',
    category: 'mundos',
    gradient: 'from-emerald-400/15 via-teal-400/10 to-amber-400/15',
    accentBorder: 'border-emerald-400/35',
    badgeTitle: 'Arquitecta Cozy',
    badgeEmoji: '🏡',
    lessons: LEVEL_9_LESSONS
  },
  {
    id: 'nivel-10',
    number: 10,
    title: 'Nivel 10 Maestría: Escenas y Tu Propio Cómic',
    subtitle: 'Selfie de mejores amigas, contraluz estelar, página de manga y tu Personaje Original (OC)',
    emoji: '👑',
    category: 'maestria',
    gradient: 'from-amber-400/20 via-fuchsia-500/15 to-purple-500/20',
    accentBorder: 'border-amber-400/45',
    badgeTitle: 'Artista Nivel 10',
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
