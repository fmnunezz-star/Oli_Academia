import type { AcademyModule } from '../core/types';
import { ALL_DRAWING_LESSONS, DRAWING_LEVELS } from './dibujo/curriculum';
import { getDrawingStats, loadDrawingProfile } from './dibujo/storage';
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
    description: 'Tocá tu piano real escuchando con el micrófono, clases de teoría y cancionero libre.',
    emoji: '🎹',
    category: 'Música',
    status: 'active',
    cardGradient: 'from-sky-500/25 via-indigo-500/20 to-fuchsia-500/25',
    accentBorder: 'border-sky-400/40 hover:border-sky-300/80',
    badgeClass: 'bg-sky-400/20 text-sky-200 border border-sky-300/30',
    highlights: ['Micrófono real', 'Clases y canciones', 'Importar MIDI'],
    load: () => import('./piano/PianoModule'),
    getSummary: () => {
      const profile = loadProfile();
      const stars = getTotalStars(profile);
      if (stars.earned > 0) {
        return { label: 'Progreso', value: `⭐ ${stars.earned} estrellas` };
      }
      return { label: 'Listo para tocar', value: '6 niveles · 23 canciones' };
    }
  },
  {
    id: 'dibujo',
    title: 'Oli Dibuja',
    subtitle: 'Dibujo realista en papel',
    description:
      'Escuela de realismo en papel por niveles: escala tonal HB–6B, Método Loomis (frente, 3/4 y perfil), rasgos sombreados, cabello con brillo y manos en escorzo.',
    emoji: '✏️',
    category: 'Realismo en papel',
    status: 'active',
    cardGradient: 'from-pink-500/25 via-rose-500/20 to-amber-500/25',
    accentBorder: 'border-pink-400/40 hover:border-pink-300/80',
    badgeClass: 'bg-pink-400/20 text-pink-200 border border-pink-300/30',
    highlights: ['Loomis y claroscuro', 'Rasgos, pelo y manos', '5 niveles · 20 clases'],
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
    cardGradient: 'from-emerald-500/15 via-teal-500/10 to-cyan-500/15',
    accentBorder: 'border-emerald-400/20',
    badgeClass: 'bg-emerald-400/15 text-emerald-200 border border-emerald-300/25',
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
    cardGradient: 'from-violet-500/15 via-purple-500/10 to-indigo-500/15',
    accentBorder: 'border-violet-400/20',
    badgeClass: 'bg-violet-400/15 text-violet-200 border border-violet-300/25',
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
