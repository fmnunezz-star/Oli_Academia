import type { AcademyModule } from '../core/types';
import { ALL_DRAWING_LESSONS, DRAWING_LEVELS } from './dibujo/curriculum';
import { getDrawingStats, loadDrawingProfile } from './dibujo/storage';
import { ALL_LESSONS, COURSES } from './piano/data/curriculum';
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
      'Tocá tu piano real escuchando con el micrófono, clases de teoría y cancionero libre. ¡Sumás ⭐ estrellas y 🐟 pescaditos!',
    emoji: '🎹',
    category: 'Música',
    status: 'active',
    cardGradient: 'from-purple-500/15 via-fuchsia-500/10 to-pink-500/15',
    accentBorder: 'border-purple-400/45 hover:border-purple-400/90',
    badgeClass: 'bg-purple-500/15 text-[var(--text-primary)] border border-purple-400/40',
    highlights: ['Micrófono real', '10 niveles · teoría y acordes', 'Canciones y ejercicios'],
    load: () => import('./piano/PianoModule'),
    getSummary: () => {
      const profile = loadProfile();
      const stars = getTotalStars(profile);
      if (stars.earned > 0) {
        return { label: 'Progreso', value: `⭐ ${stars.earned} estrellas` };
      }
      return {
        label: 'Listo para tocar',
        value: `${COURSES.length} niveles · ${ALL_LESSONS.length} clases`
      };
    }
  },
  {
    id: 'dibujo',
    title: 'Oli Dibuja',
    subtitle: 'Anime, Roblox y Heartopia en papel',
    description:
      'Aprendé técnicas reales de dibujo en tu cuaderno paso a paso con ejemplos que te encantan: personajes anime, outfits de Roblox, casitas cozy de Heartopia y gatitos.',
    emoji: '✏️',
    category: 'Dibujo creativo',
    status: 'active',
    cardGradient: 'from-pink-500/15 via-rose-500/10 to-amber-400/15',
    accentBorder: 'border-pink-400/45 hover:border-pink-400/90',
    badgeClass: 'bg-pink-500/15 text-[var(--text-primary)] border border-pink-400/40',
    highlights: ['Anime, Roblox y Heartopia', 'Técnicas paso a paso', '10 niveles · 40 clases'],
    load: () => import('./dibujo/DibujoModule'),
    getSummary: () => {
      const stats = getDrawingStats(loadDrawingProfile());
      if (stats.completedCount > 0) {
        return {
          label: 'Progreso',
          value: `⭐ ${stats.totalStars} · ${stats.completedCount}/${ALL_DRAWING_LESSONS.length} clases`
        };
      }
      return {
        label: 'Academia',
        value: `${DRAWING_LEVELS.length} niveles · ${ALL_DRAWING_LESSONS.length} clases`
      };
    }
  },
  {
    id: 'matematicas',
    title: 'Matemáticas',
    subtitle: 'Juegos con números',
    description: 'Sumas, restas, acertijos visuales y desafíos de lógica jugando paso a paso.',
    emoji: '🔢',
    category: 'Números',
    status: 'coming-soon',
    cardGradient: 'from-emerald-500/15 via-teal-400/10 to-cyan-400/15',
    accentBorder: 'border-emerald-400/35',
    badgeClass: 'bg-emerald-500/15 text-[var(--text-primary)] border border-emerald-400/35',
    highlights: ['Cálculo mental', 'Juegos visuales', 'Desafíos por nivel']
  },
  {
    id: 'espacio',
    title: 'Espacio',
    subtitle: 'Astronomía y planetas',
    description: 'Explorá el Sistema Solar, las constelaciones, fases de la Luna y misiones espaciales.',
    emoji: '🪐',
    category: 'Ciencia',
    status: 'coming-soon',
    cardGradient: 'from-violet-500/15 via-purple-400/10 to-indigo-400/15',
    accentBorder: 'border-violet-400/35',
    badgeClass: 'bg-violet-500/15 text-[var(--text-primary)] border border-violet-400/35',
    highlights: ['Sistema Solar', 'Constelaciones', 'Trivia espacial']
  }
];

export function getModuleById(id: string | null | undefined): AcademyModule | undefined {
  if (!id) return undefined;
  return ACADEMY_MODULES.find((mod) => mod.id === id);
}

export function getActiveModules(): AcademyModule[] {
  return ACADEMY_MODULES.filter((mod) => mod.status === 'active');
}
