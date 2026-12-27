import type { StepInput } from './advancedCourses';

/**
 * Camille Saint-Saëns / Franz Liszt (S. 555) — Danse Macabre in G minor (3/4),
 * arranged faithfully after Kassia's famous concert piano performance:
 *
 *  1. Midnight Chimes (resonant deep D bell tolls with sustain pedal)
 *  2. Death's Scordatura Violin Tritone (A + Eb clashing against open fifth D + A)
 *  3. Theme A — Skeletons' Waltz (crisp staccato in G minor -> F minor modulation)
 *  4. Theme B — Liszt's Chromatic Waltz (parallel descending bass G-F-E-Eb-D -> fortissimo climax -> Gm resolution)
 *
 * Shared by both Academia (Nivel 6) and Cancionero Libre so all 3 tiers preserve
 * authentic accidentals (Bb, Eb, F#, Ab) and sound unmistakably like the piece.
 */

export const DANSE_MACABRE_FACIL_BPM = 108;
export const DANSE_MACABRE_INTERMEDIO_BPM = 132;
export const DANSE_MACABRE_AVANZADO_BPM = 146;

export const DANSE_MACABRE_FACIL_ITEMS: StepInput[] = [
  // Intro I: Campanadas de medianoche (2 compases = 6 tiempos)
  ['D5', 1.5, 5, '🕛 ¡Din!', { velocity: 0.58, pedal: true }],
  ['D5', 1.5, 5, '¡Don!', { velocity: 0.64, pedal: true }],
  ['D5', 1.5, 5, '¡Dan!', { velocity: 0.70, pedal: true }],
  ['D5', 1.5, 5, '¡Medianoche!', { velocity: 0.76, pedal: true }],

  // Intro II: El tritono misterioso del violín (4 compases = 12 tiempos)
  ['A4', 1, 2, '🎻 ¡Tritono!', { velocity: 0.84, pedal: true }],
  ['Eb5', 2, 5, undefined, { velocity: 0.92, pedal: true }],
  ['D4', 1, 1, undefined, { velocity: 0.72, pedal: true }],
  ['A4', 2, 3, undefined, { velocity: 0.78, pedal: true }],
  ['A4', 1, 2, undefined, { velocity: 0.86, pedal: true }],
  ['Eb5', 2, 5, undefined, { velocity: 0.94, pedal: true }],
  ['D4', 2, 1, undefined, { velocity: 0.76, pedal: true }],
  ['D4', 1, 1, '💀 Esqueletos', { velocity: 0.72 }],

  // Tema A: El Vals de los Esqueletos simplificado en negras (8 compases = 24 tiempos)
  ['G4', 1, 1, undefined, { velocity: 0.78, staccato: true }],
  ['Bb4', 1, 3, undefined, { velocity: 0.84, staccato: true }],
  ['A4', 1, 2, undefined, { velocity: 0.76, staccato: true }],
  ['Bb4', 2, 3, undefined, { velocity: 0.86 }],
  ['G4', 1, 1, undefined, { velocity: 0.76, staccato: true }],
  ['A4', 1, 2, undefined, { velocity: 0.80, staccato: true }],
  ['Bb4', 1, 3, undefined, { velocity: 0.84, staccato: true }],
  ['A4', 1, 2, undefined, { velocity: 0.76, staccato: true }],
  ['Bb4', 2, 3, undefined, { velocity: 0.86 }],
  ['G4', 1, 1, undefined, { velocity: 0.76, staccato: true }],
  // Modulación a Fa menor (Lab – Do – Sib)
  ['Ab4', 1, 2, undefined, { velocity: 0.84, staccato: true }],
  ['C5', 1, 4, undefined, { velocity: 0.88, staccato: true }],
  ['Bb4', 1, 3, undefined, { velocity: 0.80, staccato: true }],
  ['C5', 2, 4, undefined, { velocity: 0.90 }],
  ['Ab4', 1, 2, undefined, { velocity: 0.80, staccato: true }],
  ['Bb4', 1, 3, undefined, { velocity: 0.84, staccato: true }],
  ['C5', 1, 4, undefined, { velocity: 0.88, staccato: true }],
  ['Ab4', 1, 2, undefined, { velocity: 0.80, staccato: true }],
  ['G4', 2, 3, undefined, { velocity: 0.86, pedal: true }],
  ['D4', 1, 1, '🎻 Tema principal', { velocity: 0.78 }],

  // Tema B: El Vals Cromático completo (16 compases = 48 tiempos)
  ['G4', 2, 4, undefined, { velocity: 0.88, pedal: true }],
  ['G4', 1, 4, undefined, { velocity: 0.82 }],
  ['F4', 2, 3, undefined, { velocity: 0.86, pedal: true }],
  ['F4', 1, 3, undefined, { velocity: 0.80 }],
  ['E4', 2, 2, undefined, { velocity: 0.86, pedal: true }],
  ['E4', 1, 2, undefined, { velocity: 0.80 }],
  ['Eb4', 2, 2, undefined, { velocity: 0.88, pedal: true }],
  ['Eb4', 1, 2, undefined, { velocity: 0.82 }],
  ['D4', 1, 1, undefined, { velocity: 0.84 }],
  ['E4', 1, 2, undefined, { velocity: 0.82 }],
  ['G4', 1, 4, undefined, { velocity: 0.86 }],
  ['F#4', 1, 3, undefined, { velocity: 0.88 }],
  ['E4', 1, 2, undefined, { velocity: 0.82 }],
  ['D4', 1, 1, undefined, { velocity: 0.80 }],
  ['E4', 2, 2, undefined, { velocity: 0.84, pedal: true }],
  ['E4', 1, 2, undefined, { velocity: 0.82 }],
  ['F#4', 2, 3, undefined, { velocity: 0.88, pedal: true }],
  ['D4', 1, 1, '🔥 ¡Con fuerza!', { velocity: 0.82 }],

  ['G4', 2, 4, undefined, { velocity: 0.92, pedal: true }],
  ['G4', 1, 4, undefined, { velocity: 0.86 }],
  ['F4', 2, 3, undefined, { velocity: 0.90, pedal: true }],
  ['F4', 1, 3, undefined, { velocity: 0.84 }],
  ['E4', 2, 2, undefined, { velocity: 0.90, pedal: true }],
  ['E4', 1, 2, undefined, { velocity: 0.84 }],
  ['Eb4', 2, 2, undefined, { velocity: 0.92, pedal: true }],
  ['Eb4', 1, 2, undefined, { velocity: 0.86 }],
  ['D4', 1, 1, undefined, { velocity: 0.88 }],
  ['G4', 1, 3, undefined, { velocity: 0.90 }],
  ['Bb4', 1, 5, undefined, { velocity: 0.94 }],
  ['A4', 1, 4, undefined, { velocity: 0.92 }],
  ['F#4', 1, 3, undefined, { velocity: 0.88 }],
  ['D4', 1, 1, undefined, { velocity: 0.84 }],
  ['F#4', 2, 3, undefined, { velocity: 0.90, pedal: true }],
  ['A4', 1, 4, undefined, { velocity: 0.92 }],
  ['G4', 3, 3, '✨ ¡Brava!', { velocity: 0.95, pedal: true }]
];

export const DANSE_MACABRE_INTERMEDIO_ITEMS: StepInput[] = [
  // Intro I: Campanadas de medianoche (2 compases = 6 tiempos)
  ['D5', 1.5, 5, '🕛 ¡Din!', { velocity: 0.56, pedal: true }],
  ['D5', 1.5, 5, '¡Don!', { velocity: 0.62, pedal: true }],
  ['D5', 1.5, 5, '¡Dan!', { velocity: 0.68, pedal: true }],
  ['D5', 1.5, 5, '¡Medianoche!', { velocity: 0.74, pedal: true }],

  // Intro II: El tritono del violín de la Muerte en dobles cuerdas (4 compases = 12 tiempos)
  [['A4', 'Eb5'], 3, [2, 5], '🎻 ¡Tritono!', { velocity: 0.94, pedal: true }],
  [['D4', 'A4'], 3, [1, 4], undefined, { velocity: 0.76, pedal: true }],
  [['A4', 'Eb5'], 3, [2, 5], '🎻 ¡Otra vez!', { velocity: 0.96, pedal: true }],
  [['D4', 'A4'], 3, [1, 4], undefined, { velocity: 0.78, pedal: true }],

  // Tema A: El Vals de los Esqueletos en corcheas staccato (9 compases = 27 tiempos)
  // 4 compases en Sol menor
  ['G4', 1, 1, '💀 Vals de los Esqueletos', { velocity: 0.74, staccato: true }],
  ['G4', 0.5, 1, undefined, { velocity: 0.76, staccato: true }],
  ['Bb4', 0.5, 3, undefined, { velocity: 0.82, staccato: true }],
  ['G4', 0.5, 1, undefined, { velocity: 0.74, staccato: true }],
  ['A4', 0.5, 2, undefined, { velocity: 0.78, staccato: true }],
  ['Bb4', 1, 3, undefined, { velocity: 0.86, staccato: true }],
  ['A4', 0.5, 2, undefined, { velocity: 0.76, staccato: true }],
  ['Bb4', 0.5, 3, undefined, { velocity: 0.80, staccato: true }],
  ['G4', 0.5, 1, undefined, { velocity: 0.74, staccato: true }],
  ['Bb4', 0.5, 3, undefined, { velocity: 0.82, staccato: true }],
  ['A4', 0.5, 2, undefined, { velocity: 0.82, staccato: true }],
  ['G4', 0.5, 1, undefined, { velocity: 0.74, staccato: true }],
  ['G4', 0.5, 1, undefined, { velocity: 0.76, staccato: true }],
  ['Bb4', 0.5, 3, undefined, { velocity: 0.82, staccato: true }],
  ['G4', 0.5, 1, undefined, { velocity: 0.74, staccato: true }],
  ['A4', 0.5, 2, undefined, { velocity: 0.78, staccato: true }],
  ['Bb4', 1, 3, undefined, { velocity: 0.86, staccato: true }],
  ['A4', 0.5, 2, undefined, { velocity: 0.76, staccato: true }],
  ['Bb4', 0.5, 3, undefined, { velocity: 0.80, staccato: true }],
  ['G4', 0.5, 1, undefined, { velocity: 0.74, staccato: true }],
  ['Bb4', 0.5, 3, undefined, { velocity: 0.82, staccato: true }],

  // 4 compases en Fa menor
  ['Ab4', 1, 2, undefined, { velocity: 0.86, staccato: true }],
  ['Ab4', 0.5, 2, undefined, { velocity: 0.78, staccato: true }],
  ['C5', 0.5, 4, undefined, { velocity: 0.86, staccato: true }],
  ['Ab4', 0.5, 2, undefined, { velocity: 0.76, staccato: true }],
  ['Bb4', 0.5, 3, undefined, { velocity: 0.80, staccato: true }],
  ['C5', 1, 4, undefined, { velocity: 0.88, staccato: true }],
  ['Bb4', 0.5, 3, undefined, { velocity: 0.78, staccato: true }],
  ['C5', 0.5, 4, undefined, { velocity: 0.84, staccato: true }],
  ['Ab4', 0.5, 2, undefined, { velocity: 0.76, staccato: true }],
  ['C5', 0.5, 4, undefined, { velocity: 0.86, staccato: true }],
  ['Bb4', 0.5, 3, undefined, { velocity: 0.84, staccato: true }],
  ['Ab4', 0.5, 2, undefined, { velocity: 0.76, staccato: true }],
  ['Ab4', 0.5, 2, undefined, { velocity: 0.78, staccato: true }],
  ['C5', 0.5, 4, undefined, { velocity: 0.86, staccato: true }],
  ['Ab4', 0.5, 2, undefined, { velocity: 0.76, staccato: true }],
  ['Bb4', 0.5, 3, undefined, { velocity: 0.80, staccato: true }],
  ['C5', 1, 4, undefined, { velocity: 0.90, staccato: true }],
  ['Ab4', 0.5, 2, undefined, { velocity: 0.78, staccato: true }],
  ['C5', 0.5, 4, undefined, { velocity: 0.84, staccato: true }],
  ['Bb4', 0.5, 3, undefined, { velocity: 0.80, staccato: true }],
  ['Ab4', 0.5, 2, undefined, { velocity: 0.78, staccato: true }],

  // Resolución a Sol menor + anacrusa al Tema B
  ['G4', 2, 3, undefined, { velocity: 0.88, pedal: true }],
  ['D4', 1, 1, '🎻 Tema principal', { velocity: 0.80 }],

  // Tema B: El Vals Cromático del Violín / Liszt (16 compases = 48 tiempos)
  ['G4', 2, 4, undefined, { velocity: 0.90, pedal: true }],
  ['G4', 1, 4, undefined, { velocity: 0.84 }],
  ['F4', 2, 3, undefined, { velocity: 0.88, pedal: true }],
  ['F4', 1, 3, undefined, { velocity: 0.82 }],
  ['E4', 2, 2, undefined, { velocity: 0.88, pedal: true }],
  ['E4', 1, 2, undefined, { velocity: 0.82 }],
  ['Eb4', 2, 2, undefined, { velocity: 0.90, pedal: true }],
  ['Eb4', 1, 2, undefined, { velocity: 0.84 }],
  ['D4', 1, 1, undefined, { velocity: 0.86 }],
  ['E4', 1, 2, undefined, { velocity: 0.84 }],
  ['G4', 1, 4, undefined, { velocity: 0.88 }],
  ['F#4', 1, 3, undefined, { velocity: 0.90 }],
  ['E4', 1, 2, undefined, { velocity: 0.84 }],
  ['D4', 1, 1, undefined, { velocity: 0.82 }],
  ['E4', 2, 2, undefined, { velocity: 0.86, pedal: true }],
  ['E4', 1, 2, undefined, { velocity: 0.84 }],
  ['F#4', 2, 3, undefined, { velocity: 0.90, pedal: true }],
  ['D4', 1, 1, '🔥 ¡Con fuerza!', { velocity: 0.86 }],

  ['G4', 2, 4, undefined, { velocity: 0.94, pedal: true }],
  ['G4', 1, 4, undefined, { velocity: 0.88 }],
  ['F4', 2, 3, undefined, { velocity: 0.92, pedal: true }],
  ['F4', 1, 3, undefined, { velocity: 0.86 }],
  ['E4', 2, 2, undefined, { velocity: 0.92, pedal: true }],
  ['E4', 1, 2, undefined, { velocity: 0.86 }],
  ['Eb4', 2, 2, undefined, { velocity: 0.94, pedal: true }],
  ['Eb4', 1, 2, undefined, { velocity: 0.88 }],
  ['D4', 1, 1, undefined, { velocity: 0.90 }],
  ['G4', 1, 3, undefined, { velocity: 0.92 }],
  ['Bb4', 1, 5, undefined, { velocity: 0.96 }],
  ['A4', 1, 4, undefined, { velocity: 0.94 }],
  ['F#4', 1, 3, undefined, { velocity: 0.90 }],
  ['D4', 1, 1, undefined, { velocity: 0.86 }],
  ['F#4', 2, 3, undefined, { velocity: 0.92, pedal: true }],
  ['A4', 1, 4, undefined, { velocity: 0.94 }],
  [['G4', 'Bb4', 'D5'], 3, [1, 2, 5], '✨ ¡Brava!', { velocity: 0.96, pedal: true }]
];

export const DANSE_MACABRE_AVANZADO_ITEMS: StepInput[] = [
  // Intro I: Campanadas profundas de medianoche con pedal (4 compases = 12 tiempos)
  [['D2', 'D4'], 3, [5, 1], '🕛 ¡Din!', { velocity: 0.54, pedal: true }],
  [['D2', 'D4'], 3, [5, 1], '¡Don!', { velocity: 0.60, pedal: true }],
  [['D2', 'D4'], 3, [5, 1], '¡Dan!', { velocity: 0.66, pedal: true }],
  [['D2', 'D4'], 3, [5, 1], '¡Medianoche!', { velocity: 0.72, pedal: true }],

  // Intro II: El violín de la Muerte afinado en tritono (4 compases = 12 tiempos)
  [['G2', 'A4', 'Eb5'], 3, [5, 2, 5], '🎻 ¡Tritono!', { velocity: 0.95, pedal: true }],
  [['D3', 'D4', 'A4'], 3, [1, 1, 4], undefined, { velocity: 0.78, pedal: true }],
  [['G2', 'A4', 'Eb5'], 3, [5, 2, 5], '🎻 ¡Otra vez!', { velocity: 0.98, pedal: true }],
  [['D3', 'D4', 'A4'], 3, [1, 1, 4], undefined, { velocity: 0.80, pedal: true }],

  // Intro III: Pulso misterioso de vals en Sol menor que anuncia la danza (2 compases = 6 tiempos)
  ['G2', 1, 5, '💀 Despiertan...', { velocity: 0.70, pedal: true }],
  [['D3', 'G3'], 1, [3, 1], undefined, { velocity: 0.52, staccato: true }],
  [['D3', 'G3'], 1, [3, 1], undefined, { velocity: 0.50, staccato: true }],
  ['G2', 1, 5, undefined, { velocity: 0.72, pedal: true }],
  [['D3', 'G3'], 1, [3, 1], undefined, { velocity: 0.54, staccato: true }],
  [['D3', 'G3'], 1, [3, 1], undefined, { velocity: 0.52, staccato: true }],

  // Tema A: El Vals de los Esqueletos — Sol menor (4 compases = 12 tiempos)
  // Compás 11: bajo en tiempo 1 y la melodía entra saltando en el tiempo 2, igual que Kassia/Liszt
  ['G2', 1, 5, '💀 Vals de los Esqueletos', { velocity: 0.76, pedal: true }],
  [['D3', 'G4'], 0.5, [1, 1], undefined, { velocity: 0.78, staccato: true }],
  ['Bb4', 0.5, 3, undefined, { velocity: 0.84, staccato: true }],
  [['D3', 'G4'], 0.5, [1, 1], undefined, { velocity: 0.76, staccato: true }],
  ['A4', 0.5, 2, undefined, { velocity: 0.80, staccato: true }],
  // Compás 12
  [['G2', 'Bb4'], 1, [5, 3], undefined, { velocity: 0.88, pedal: true }],
  [['D3', 'A4'], 0.5, [1, 2], undefined, { velocity: 0.76, staccato: true }],
  ['Bb4', 0.5, 3, undefined, { velocity: 0.82, staccato: true }],
  [['D3', 'G4'], 0.5, [1, 1], undefined, { velocity: 0.76, staccato: true }],
  ['Bb4', 0.5, 3, undefined, { velocity: 0.84, staccato: true }],
  // Compás 13
  [['G2', 'A4'], 0.5, [5, 2], undefined, { velocity: 0.84, pedal: true }],
  ['G4', 0.5, 1, undefined, { velocity: 0.74, staccato: true }],
  [['D3', 'G4'], 0.5, [1, 1], undefined, { velocity: 0.76, staccato: true }],
  ['Bb4', 0.5, 3, undefined, { velocity: 0.84, staccato: true }],
  [['D3', 'G4'], 0.5, [1, 1], undefined, { velocity: 0.76, staccato: true }],
  ['A4', 0.5, 2, undefined, { velocity: 0.80, staccato: true }],
  // Compás 14
  [['G2', 'Bb4'], 1, [5, 3], undefined, { velocity: 0.88, pedal: true }],
  [['D3', 'A4'], 0.5, [1, 2], undefined, { velocity: 0.76, staccato: true }],
  ['Bb4', 0.5, 3, undefined, { velocity: 0.82, staccato: true }],
  [['D3', 'G4'], 0.5, [1, 1], undefined, { velocity: 0.76, staccato: true }],
  ['Bb4', 0.5, 3, undefined, { velocity: 0.84, staccato: true }],

  // Tema A: Modulación oscura a Fa menor (F2 – C3 – C3, 4 compases = 12 tiempos)
  // Compás 15
  [['F2', 'Ab4'], 1, [5, 2], undefined, { velocity: 0.90, pedal: true }],
  [['C3', 'Ab4'], 0.5, [1, 2], undefined, { velocity: 0.78, staccato: true }],
  ['C5', 0.5, 4, undefined, { velocity: 0.86, staccato: true }],
  [['C3', 'Ab4'], 0.5, [1, 2], undefined, { velocity: 0.76, staccato: true }],
  ['Bb4', 0.5, 3, undefined, { velocity: 0.82, staccato: true }],
  // Compás 16
  [['F2', 'C5'], 1, [5, 4], undefined, { velocity: 0.92, pedal: true }],
  [['C3', 'Bb4'], 0.5, [1, 3], undefined, { velocity: 0.78, staccato: true }],
  ['C5', 0.5, 4, undefined, { velocity: 0.86, staccato: true }],
  [['C3', 'Ab4'], 0.5, [1, 2], undefined, { velocity: 0.76, staccato: true }],
  ['C5', 0.5, 4, undefined, { velocity: 0.86, staccato: true }],
  // Compás 17
  [['F2', 'Bb4'], 0.5, [5, 3], undefined, { velocity: 0.86, pedal: true }],
  ['Ab4', 0.5, 2, undefined, { velocity: 0.76, staccato: true }],
  [['C3', 'Ab4'], 0.5, [1, 2], undefined, { velocity: 0.78, staccato: true }],
  ['C5', 0.5, 4, undefined, { velocity: 0.86, staccato: true }],
  [['C3', 'Ab4'], 0.5, [1, 2], undefined, { velocity: 0.76, staccato: true }],
  ['Bb4', 0.5, 3, undefined, { velocity: 0.82, staccato: true }],
  // Compás 18
  [['F2', 'C5'], 1, [5, 4], undefined, { velocity: 0.92, pedal: true }],
  [['C3', 'Ab4'], 0.5, [1, 2], undefined, { velocity: 0.78, staccato: true }],
  ['C5', 0.5, 4, undefined, { velocity: 0.86, staccato: true }],
  [['C3', 'Bb4'], 0.5, [1, 3], undefined, { velocity: 0.82, staccato: true }],
  ['Ab4', 0.5, 2, undefined, { velocity: 0.78, staccato: true }],

  // Compás 19: Resolución a Sol menor + anacrusa al Gran Vals Cromático (3 tiempos)
  [['G2', 'G4'], 1, [5, 3], undefined, { velocity: 0.90, pedal: true }],
  [['D3', 'G3'], 1, [3, 1], undefined, { velocity: 0.58, staccato: true }],
  [['D3', 'D4'], 1, [3, 1], '🎻 ¡Tema principal!', { velocity: 0.84 }],

  // Tema B: Gran Vals Cromático de Liszt — Frase 1 (bajo paralelo Sol-Fa-Mi-Mib-Re, 8 compases = 24 tiempos)
  // Compás 20 (Gm)
  [['G2', 'G4'], 1, [5, 4], undefined, { velocity: 0.92, pedal: true }],
  [['D3', 'G3'], 1, [3, 1], undefined, { velocity: 0.60 }],
  [['D3', 'G4'], 1, [3, 4], undefined, { velocity: 0.86 }],
  // Compás 21 (Gm/F)
  [['F2', 'F4'], 1, [5, 3], undefined, { velocity: 0.90, pedal: true }],
  [['D3', 'G3'], 1, [3, 1], undefined, { velocity: 0.58 }],
  [['D3', 'F4'], 1, [3, 3], undefined, { velocity: 0.84 }],
  // Compás 22 (G/E)
  [['E2', 'E4'], 1, [5, 2], undefined, { velocity: 0.90, pedal: true }],
  [['D3', 'G3'], 1, [3, 1], undefined, { velocity: 0.58 }],
  [['D3', 'E4'], 1, [3, 2], undefined, { velocity: 0.84 }],
  // Compás 23 (Cm6 / Mib)
  [['Eb2', 'Eb4'], 1, [5, 2], undefined, { velocity: 0.92, pedal: true }],
  [['C3', 'G3'], 1, [4, 1], undefined, { velocity: 0.60 }],
  [['C3', 'Eb4'], 1, [4, 2], undefined, { velocity: 0.86 }],
  // Compás 24 (Re -> Sol)
  [['D2', 'D4'], 1, [5, 1], undefined, { velocity: 0.90, pedal: true }],
  [['A2', 'E4'], 1, [3, 2], undefined, { velocity: 0.82 }],
  [['D3', 'G4'], 1, [1, 4], undefined, { velocity: 0.86 }],
  // Compás 25 (D7)
  [['D2', 'F#4'], 1, [5, 3], undefined, { velocity: 0.90, pedal: true }],
  [['A2', 'E4'], 1, [3, 2], undefined, { velocity: 0.82 }],
  [['D3', 'D4'], 1, [1, 1], undefined, { velocity: 0.82 }],
  // Compás 26 (A7)
  [['A2', 'E4'], 1, [5, 2], undefined, { velocity: 0.88, pedal: true }],
  [['C#3', 'G3'], 1, [3, 1], undefined, { velocity: 0.60 }],
  [['C#3', 'E4'], 1, [3, 2], undefined, { velocity: 0.86 }],
  // Compás 27 (D7 semicadencia + anacrusa fortissimo)
  [['D2', 'F#4'], 1, [5, 3], undefined, { velocity: 0.92, pedal: true }],
  [['A2', 'F#3'], 1, [4, 1], undefined, { velocity: 0.60 }],
  [['D3', 'D4'], 1, [1, 1], '🔥 ¡Fortissimo!', { velocity: 0.88 }],

  // Tema B: Frase 2 fortissimo y Gran Final en Sol menor (8 compases = 24 tiempos)
  // Compás 28 (Gm ff)
  [['G2', 'D3', 'G4'], 1, [5, 1, 4], undefined, { velocity: 0.96, pedal: true }],
  [['D3', 'G3'], 1, [3, 1], undefined, { velocity: 0.64 }],
  [['D3', 'G4'], 1, [3, 4], undefined, { velocity: 0.90 }],
  // Compás 29 (Gm/F ff)
  [['F2', 'D3', 'F4'], 1, [5, 1, 3], undefined, { velocity: 0.94, pedal: true }],
  [['D3', 'G3'], 1, [3, 1], undefined, { velocity: 0.62 }],
  [['D3', 'F4'], 1, [3, 3], undefined, { velocity: 0.88 }],
  // Compás 30 (G/E ff)
  [['E2', 'D3', 'E4'], 1, [5, 1, 2], undefined, { velocity: 0.94, pedal: true }],
  [['D3', 'G3'], 1, [3, 1], undefined, { velocity: 0.62 }],
  [['D3', 'E4'], 1, [3, 2], undefined, { velocity: 0.88 }],
  // Compás 31 (Cm6 / Mib ff)
  [['Eb2', 'C3', 'Eb4'], 1, [5, 1, 2], undefined, { velocity: 0.96, pedal: true }],
  [['C3', 'G3'], 1, [4, 1], undefined, { velocity: 0.64 }],
  [['C3', 'Eb4'], 1, [4, 2], undefined, { velocity: 0.90 }],
  // Compás 32 (Ascenso dramático Re – Sol – Sib)
  [['D2', 'D4'], 1, [5, 1], undefined, { velocity: 0.94, pedal: true }],
  [['G2', 'G4'], 1, [4, 3], undefined, { velocity: 0.92 }],
  [['Bb2', 'Bb4'], 1, [2, 5], undefined, { velocity: 0.96 }],
  // Compás 33 (D7)
  [['D2', 'A4'], 1, [5, 4], undefined, { velocity: 0.95, pedal: true }],
  [['A2', 'F#4'], 1, [3, 3], undefined, { velocity: 0.90 }],
  [['D3', 'D4'], 1, [1, 1], undefined, { velocity: 0.86 }],
  // Compás 34 (Cadencia D7 -> Gm)
  [['D2', 'F#4'], 1, [5, 3], undefined, { velocity: 0.94, pedal: true }],
  [['A2', 'F#3'], 1, [3, 1], undefined, { velocity: 0.64 }],
  [['D3', 'A4'], 1, [1, 4], undefined, { velocity: 0.94 }],
  // Compás 35 (Gran acorde final de concierto en Sol menor)
  [['G2', 'G4', 'Bb4'], 3, [5, 2, 4], '✨ ¡Brava!', { velocity: 0.98, pedal: true }]
];
