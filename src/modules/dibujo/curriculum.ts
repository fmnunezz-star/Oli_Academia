import type { DrawingLesson, DrawingLevel, DrawingProfile } from './types';
import { LEVEL_1_LESSONS } from './lessons/level1Basics';
import { LEVEL_2_LESSONS } from './lessons/level2Faces';
import { LEVEL_3_LESSONS } from './lessons/level3Angles';
import { LEVEL_4_LESSONS } from './lessons/level4HairRealism';
import { LEVEL_5_LESSONS } from './lessons/level5HandsPortrait';

export const DRAWING_LEVELS: DrawingLevel[] = [
  {
    id: 'nivel-1',
    number: 1,
    title: 'Estructura y Base Tonal',
    subtitle: 'Escala tonal HB→6B, Loomis frontal, bloque anatómico de mano y masas de cabello',
    emoji: '📐',
    category: 'fundamentos',
    gradient: 'from-sky-500/20 via-cyan-500/15 to-indigo-500/20',
    accentBorder: 'border-sky-400/35',
    badgeTitle: 'Base Académica',
    badgeEmoji: '📐',
    lessons: LEVEL_1_LESSONS
  },
  {
    id: 'nivel-2',
    number: 2,
    title: 'Rasgos Realistas con Volumen',
    subtitle: 'Ojo con fibras y brillos, nariz por planos de luz, labios en 5 volúmenes y oreja anatómica',
    emoji: '👁️',
    category: 'rasgos',
    gradient: 'from-pink-500/20 via-rose-500/15 to-fuchsia-500/20',
    accentBorder: 'border-pink-400/35',
    badgeTitle: 'Maestra de Rasgos',
    badgeEmoji: '👁️',
    lessons: LEVEL_2_LESSONS
  },
  {
    id: 'nivel-3',
    number: 3,
    title: 'Ángulos de Cabeza y Claroscuro',
    subtitle: 'Método Loomis en 3/4 y perfil, luz Rembrandt, planos faciales y expresión realista',
    emoji: '🌗',
    category: 'angulos',
    gradient: 'from-indigo-500/20 via-violet-500/15 to-purple-500/20',
    accentBorder: 'border-indigo-400/35',
    badgeTitle: 'Dominio del Claroscuro',
    badgeEmoji: '🌗',
    lessons: LEVEL_3_LESSONS
  },
  {
    id: 'nivel-4',
    number: 4,
    title: 'Cabello Realista: Luz y Profundidad',
    subtitle: 'Banda especular de brillo, ondas con sombra de oclusión, rulos 3D y trenza con tensión',
    emoji: '✨',
    category: 'pelos',
    gradient: 'from-fuchsia-500/20 via-pink-500/15 to-amber-500/20',
    accentBorder: 'border-fuchsia-400/35',
    badgeTitle: 'Textura y Luz',
    badgeEmoji: '✨',
    lessons: LEVEL_4_LESSONS
  },
  {
    id: 'nivel-5',
    number: 5,
    title: 'Manos en Escorzo y Retrato Final',
    subtitle: 'Mano relajada en 3/4, escorzo hacia la cámara, sombra de contacto y retrato realista en 3/4',
    emoji: '🏆',
    category: 'manos',
    gradient: 'from-amber-500/20 via-orange-500/15 to-emerald-500/20',
    accentBorder: 'border-amber-400/35',
    badgeTitle: 'Retratista Realista',
    badgeEmoji: '🏆',
    lessons: LEVEL_5_LESSONS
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
