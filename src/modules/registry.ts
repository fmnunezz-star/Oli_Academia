import type { AcademyModule } from '../core/types';
import {
  ACTIVE_DRAWING_LEVEL_MANIFEST,
  TOTAL_DRAWING_LESSONS
} from './dibujo/curriculumManifest';
import { getDrawingStats, loadDrawingProfile } from './dibujo/storage';
import {
  ALL_PIANO_LESSON_IDS,
  PIANO_COURSE_MANIFEST,
  TOTAL_PIANO_LESSONS
} from './piano/data/curriculumManifest';
import { getTotalStars, loadProfile } from './piano/data/storage';

/**
 * Registro central de materias de Oli Academia.
 *
 * Para sumar una nueva materia en el futuro (por ejemplo Astronomía, Inglés o Robótica):
 * 1. Crear la carpeta `src/modules/<id>/` con su componente principal exportado por default.
 * 2. Agregar una entrada acá con `status: 'active'` y `load: () => import('./<id>/<Componente>')`.
 * Automáticamente aparece en el Hub principal con navegación, carga diferida y acceso por URL (`#/<id>`).
 */
export const ACADEMY_MODULES: AcademyModule[] = [
  {
    id: 'piano',
    title: 'Piano',
    subtitle: 'Simply Olivia',
    description:
      'Tocá tu piano real escuchando con el micrófono, clases de teoría y cancionero libre.',
    emoji: '🎹',
    category: 'Música',
    status: 'active',
    coverImage: './images/hub/piano.webp',
    cardGradient: 'from-purple-500/15 via-fuchsia-500/10 to-pink-500/15',
    accentBorder: 'border-purple-400/45 hover:border-purple-400/90',
    badgeClass: 'bg-purple-500/15 text-[var(--text-primary)] border border-purple-400/40',
    load: () => import('./piano/PianoModule'),
    getSummary: () => {
      const profile = loadProfile();
      const stars = getTotalStars(profile);
      if (stars.earned > 0) {
        return { label: 'Progreso', value: `⭐ ${stars.earned}` };
      }
      return null;
    },
    getProgress: () => {
      const profile = loadProfile();
      const stars = getTotalStars(profile);
      const completedLessons = ALL_PIANO_LESSON_IDS.filter(
        (lessonId) => (profile.progress[lessonId]?.stars ?? 0) > 0
      ).length;
      const levelProgress = PIANO_COURSE_MANIFEST.map((course) => {
        if (course.lessonIds.length === 0) return 0;
        const done = course.lessonIds.filter(
          (lessonId) => (profile.progress[lessonId]?.stars ?? 0) > 0
        ).length;
        return done / course.lessonIds.length;
      });
      return {
        starsEarned: stars.earned,
        starsTotal: stars.max,
        completedLessons,
        totalLessons: TOTAL_PIANO_LESSONS,
        levelProgress
      };
    }
  },
  {
    id: 'dibujo',
    title: 'Oli Dibuja',
    subtitle: 'Línea Anime, Princesas y más',
    description: 'Aprendé a dibujar anime paso a paso en tu cuaderno: caras, pelos, poses y animales.',
    emoji: '✏️',
    category: 'Dibujo anime',
    status: 'active',
    coverImage: './images/hub/dibujo.webp',
    cardGradient: 'from-pink-500/15 via-rose-500/10 to-amber-400/15',
    accentBorder: 'border-pink-400/45 hover:border-pink-400/90',
    badgeClass: 'bg-pink-500/15 text-[var(--text-primary)] border border-pink-400/40',
    load: () => import('./dibujo/DibujoModule'),
    getSummary: () => {
      const stats = getDrawingStats(loadDrawingProfile());
      if (stats.totalStars > 0) {
        return { label: 'Progreso', value: `⭐ ${stats.totalStars}` };
      }
      return null;
    },
    getProgress: () => {
      const profile = loadDrawingProfile();
      const stats = getDrawingStats(profile);
      const levelProgress = ACTIVE_DRAWING_LEVEL_MANIFEST.map((level) => {
        if (level.lessonIds.length === 0) return 0;
        const done = level.lessonIds.filter(
          (lessonId) => (profile.progress[lessonId]?.stars ?? 0) > 0
        ).length;
        return done / level.lessonIds.length;
      });
      return {
        starsEarned: stats.totalStars,
        starsTotal: TOTAL_DRAWING_LESSONS * 3,
        completedLessons: stats.completedCount,
        totalLessons: TOTAL_DRAWING_LESSONS,
        levelProgress
      };
    }
  },
  {
    id: 'matematicas',
    title: 'Matemáticas',
    subtitle: 'Números',
    description: 'Juegos visuales con números.',
    emoji: '🔢',
    category: 'Números',
    status: 'coming-soon',
    coverImage: './images/hub/matematicas.webp',
    cardGradient: 'from-emerald-500/15 via-teal-400/10 to-cyan-400/15',
    accentBorder: 'border-emerald-400/35',
    badgeClass: 'bg-emerald-500/15 text-[var(--text-primary)] border border-emerald-400/35'
  },
  {
    id: 'espacio',
    title: 'Espacio',
    subtitle: 'Planetas',
    description: 'Planetas y constelaciones.',
    emoji: '🪐',
    category: 'Ciencia',
    status: 'coming-soon',
    coverImage: './images/hub/espacio.webp',
    cardGradient: 'from-violet-500/15 via-purple-400/10 to-indigo-400/15',
    accentBorder: 'border-violet-400/35',
    badgeClass: 'bg-violet-500/15 text-[var(--text-primary)] border border-violet-400/35'
  }
];

export function getModuleById(id: string | null | undefined): AcademyModule | undefined {
  if (!id) return undefined;
  return ACADEMY_MODULES.find((mod) => mod.id === id);
}

export function getActiveModules(): AcademyModule[] {
  return ACADEMY_MODULES.filter((mod) => mod.status === 'active');
}
