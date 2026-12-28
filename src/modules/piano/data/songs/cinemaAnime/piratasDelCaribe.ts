import type { SongStepInput } from '../../songbookHelper';

/**
 * He's a Pirate (Piratas del Caribe) — Klaus Badelt / Hans Zimmer
 * Versión COMPLETA heroica (108 compases en 3/4, anacrusa de 1 tiempo, Re menor)
 * Estructura: Intro ostinato Dm/Bb/C/Dm → Tema A → Tema B → Tema C →
 * Tormenta/Modulación → Clímax en octavas → Final de cañones.
 */

export const PIRATAS_DEL_CARIBE_EASY_BPM = 120;
export const PIRATAS_DEL_CARIBE_MEDIUM_BPM = 136;
export const PIRATAS_DEL_CARIBE_HARD_BPM = 144;

export const PIRATAS_DEL_CARIBE_EASY_ITEMS: SongStepInput[] = [
  // Anacrusa (1 tiempo)
  ['A4', 0.5, 2, '¡Al', { velocity: 0.56, pedal: false, staccato: true }],
  ['C5', 0.5, 4, 'mar!', { velocity: 0.56, pedal: false, staccato: true }],
  // Compás 1 (Intro)
  ['D4', 1, 1, undefined, { velocity: 0.43, staccato: true }],
  ['D4', 0.5, 1, undefined, { velocity: 0.39, staccato: true }],
  ['D4', 0.5, 1, undefined, { velocity: 0.39, staccato: true }],
  ['D4', 1, 1, undefined, { velocity: 0.39, staccato: true }],
  // Compás 2 (Intro)
  ['D4', 1, 1, undefined, { velocity: 0.46, staccato: true }],
  ['D4', 0.5, 1, undefined, { velocity: 0.42, staccato: true }],
  ['D4', 0.5, 1, undefined, { velocity: 0.42, staccato: true }],
  ['D4', 1, 1, undefined, { velocity: 0.42, staccato: true }],
  // Compás 3 (Intro)
  ['Bb4', 1, 5, undefined, { velocity: 0.48, staccato: true }],
  ['Bb4', 0.5, 5, undefined, { velocity: 0.44, staccato: true }],
  ['Bb4', 0.5, 5, undefined, { velocity: 0.44, staccato: true }],
  ['Bb4', 1, 5, undefined, { velocity: 0.44, staccato: true }],
  // Compás 4 (Intro)
  ['Bb4', 1, 5, undefined, { velocity: 0.51, staccato: true }],
  ['Bb4', 0.5, 5, undefined, { velocity: 0.47, staccato: true }],
  ['Bb4', 0.5, 5, undefined, { velocity: 0.47, staccato: true }],
  ['Bb4', 1, 5, undefined, { velocity: 0.47, staccato: true }],
  // Compás 5 (Intro)
  ['C5', 1, 2, undefined, { velocity: 0.53, staccato: true }],
  ['C5', 0.5, 2, undefined, { velocity: 0.49, staccato: true }],
  ['C5', 0.5, 2, undefined, { velocity: 0.49, staccato: true }],
  ['C5', 1, 2, undefined, { velocity: 0.49, staccato: true }],
  // Compás 6 (Intro)
  ['C5', 1, 2, undefined, { velocity: 0.55, staccato: true }],
  ['C5', 0.5, 2, undefined, { velocity: 0.51, staccato: true }],
  ['C5', 0.5, 2, undefined, { velocity: 0.51, staccato: true }],
  ['C5', 1, 2, undefined, { velocity: 0.51, staccato: true }],
  // Compás 7 (Intro)
  ['D4', 1, 1, undefined, { velocity: 0.58, staccato: true }],
  ['D4', 0.5, 1, undefined, { velocity: 0.54, staccato: true }],
  ['D4', 0.5, 1, undefined, { velocity: 0.54, staccato: true }],
  ['D4', 1, 1, undefined, { velocity: 0.54, staccato: true }],
  // Compás 8 (Intro)
  ['D4', 1, 1, undefined, { velocity: 0.6, staccato: true }],
  ['D4', 0.5, 1, undefined, { velocity: 0.56, staccato: true }],
  ['D4', 0.5, 1, undefined, { velocity: 0.56, staccato: true }],
  ['D4', 1, 1, undefined, { velocity: 0.56, staccato: true }],
  // Compás 9 (Intro)
  ['D4', 1, 1, undefined, { velocity: 0.63, staccato: true }],
  ['A4', 1, 5, undefined, { velocity: 0.59, staccato: true }],
  ['F4', 0.5, 3, undefined, { velocity: 0.59, staccato: true }],
  ['A4', 0.5, 5, undefined, { velocity: 0.59, staccato: true }],
  // Compás 10 (Intro)
  ['Bb4', 1, 2, undefined, { velocity: 0.66, staccato: true }],
  ['F4', 1, 1, undefined, { velocity: 0.61, staccato: true }],
  ['D4', 0.5, 5, undefined, { velocity: 0.61, staccato: true }],
  ['F4', 0.5, 1, undefined, { velocity: 0.61, staccato: true }],
  // Compás 11 (Intro)
  ['C5', 1, 5, undefined, { velocity: 0.68, staccato: true }],
  ['G4', 1, 1, undefined, { velocity: 0.64, staccato: true }],
  ['E4', 0.5, 5, undefined, { velocity: 0.64, staccato: true }],
  ['G4', 0.5, 1, undefined, { velocity: 0.64, staccato: true }],
  // Compás 12 (Intro)
  ['D4', 1, 5, undefined, { velocity: 0.71, staccato: true }],
  ['A4', 1, 1, undefined, { velocity: 0.67, staccato: true }],
  ['F4', 0.5, 5, undefined, { velocity: 0.67, staccato: true }],
  ['A4', 0.5, 1, undefined, { velocity: 0.67, staccato: true }],
  // Compás 13 (Intro)
  ['G4', 1, 4, undefined, { velocity: 0.73, staccato: true }],
  ['D4', 1, 1, undefined, { velocity: 0.69, staccato: true }],
  ['Bb4', 0.5, 5, undefined, { velocity: 0.69, staccato: true }],
  ['D4', 0.5, 1, undefined, { velocity: 0.69, staccato: true }],
  // Compás 14 (Intro)
  ['Bb4', 1, 5, undefined, { velocity: 0.76, staccato: true }],
  ['F4', 1, 1, undefined, { velocity: 0.71, staccato: true }],
  ['D4', 0.5, 5, undefined, { velocity: 0.71, staccato: true }],
  ['F4', 0.5, 1, undefined, { velocity: 0.71, staccato: true }],
  // Compás 15 (Intro)
  ['A4', 1, 3, undefined, { velocity: 0.78, staccato: true }],
  ['C#5', 1, 5, undefined, { velocity: 0.74, staccato: true }],
  ['E5', 1, 1, undefined, { velocity: 0.74, staccato: true }],
  // Compás 16 (Intro)
  ['A4', 2, 5, undefined, { velocity: 0.8, staccato: true }],
  ['A4', 0.5, 5, undefined, { velocity: 0.76, staccato: true }],
  ['C5', 0.5, 1, undefined, { velocity: 0.76, staccato: true }],
  // Compás 17
  ['D5', 1, 2, 'Zar-', { velocity: 0.63, staccato: true }],
  ['D5', 1, 2, 'pa', { velocity: 0.59, staccato: true }],
  ['D5', 0.5, 2, 'el', { velocity: 0.59, staccato: true }],
  ['E5', 0.5, 3, 'bar-', { velocity: 0.59, staccato: true }],
  // Compás 18
  ['F5', 1, 4, 'co', { velocity: 0.63, staccato: true }],
  ['F5', 1, 4, 'con', { velocity: 0.59, staccato: true }],
  ['F5', 0.5, 4, 'el', { velocity: 0.59, staccato: true }],
  ['G5', 0.5, 5, 'vien-', { velocity: 0.59, staccato: true }],
  // Compás 19
  ['E5', 1, 3, 'to a', { velocity: 0.63, staccato: true }],
  ['E5', 1, 3, 'to-', { velocity: 0.59, staccato: true }],
  ['D5', 0.5, 2, 'da', { velocity: 0.59, staccato: true }],
  ['C5', 0.5, 1, 've-', { velocity: 0.59, staccato: true }],
  // Compás 20
  ['D5', 2, 2, 'la!', { velocity: 0.63, staccato: true }],
  ['A4', 0.5, 1, '¡A', { velocity: 0.59, staccato: true }],
  ['C5', 0.5, 3, 'bor-', { velocity: 0.59, staccato: true }],
  // Compás 21
  ['D5', 1, 4, 'do', { velocity: 0.63, staccato: true }],
  ['D5', 1, 4, 'ya', { velocity: 0.59, staccato: true }],
  ['D5', 0.5, 4, 'sin', { velocity: 0.59, staccato: true }],
  ['F5', 0.5, 5, 'mie-', { velocity: 0.59, staccato: true }],
  // Compás 22
  ['G5', 1, 2, 'do', { velocity: 0.63, staccato: true }],
  ['G5', 1, 2, 'por', { velocity: 0.59, staccato: true }],
  ['G5', 0.5, 2, 'el', { velocity: 0.59, staccato: true }],
  ['A5', 0.5, 3, 'mar', { velocity: 0.59, staccato: true }],
  // Compás 23
  ['Bb5', 1, 4, 'rum-', { velocity: 0.63, staccato: true }],
  ['Bb5', 1, 4, 'bo al', { velocity: 0.59, staccato: true }],
  ['A5', 0.5, 3, 'te-', { velocity: 0.59, staccato: true }],
  ['G5', 0.5, 2, 'so-', { velocity: 0.59, staccato: true }],
  // Compás 24
  ['A5', 1, 3, 'ro', { velocity: 0.63, staccato: true }],
  ['D5', 1, 2, '¡Hey!', { velocity: 0.59, staccato: true }],
  ['A4', 0.5, 1, undefined, { velocity: 0.59, staccato: true }],
  ['C5', 0.5, 3, undefined, { velocity: 0.59, staccato: true }],
  // Compás 25
  ['D5', 1, 4, undefined, { velocity: 0.63, staccato: true }],
  ['D5', 1, 4, undefined, { velocity: 0.59, staccato: true }],
  ['D5', 0.5, 4, undefined, { velocity: 0.59, staccato: true }],
  ['E5', 0.5, 5, undefined, { velocity: 0.59, staccato: true }],
  // Compás 26
  ['F5', 1, 2, undefined, { velocity: 0.63, staccato: true }],
  ['F5', 1, 2, undefined, { velocity: 0.59, staccato: true }],
  ['F5', 0.5, 2, undefined, { velocity: 0.59, staccato: true }],
  ['G5', 0.5, 3, undefined, { velocity: 0.59, staccato: true }],
  // Compás 27
  ['E5', 1, 1, undefined, { velocity: 0.63, staccato: true }],
  ['E5', 1, 1, undefined, { velocity: 0.59, staccato: true }],
  ['D5', 0.5, 4, undefined, { velocity: 0.59, staccato: true }],
  ['C5', 0.5, 3, undefined, { velocity: 0.59, staccato: true }],
  // Compás 28
  ['D5', 2, 4, undefined, { velocity: 0.63, staccato: true }],
  ['D5', 0.5, 4, undefined, { velocity: 0.59, staccato: true }],
  ['E5', 0.5, 5, undefined, { velocity: 0.59, staccato: true }],
  // Compás 29
  ['F5', 1, 2, undefined, { velocity: 0.63, staccato: true }],
  ['F5', 1, 2, undefined, { velocity: 0.59, staccato: true }],
  ['G5', 0.5, 3, undefined, { velocity: 0.59, staccato: true }],
  ['A5', 0.5, 4, undefined, { velocity: 0.59, staccato: true }],
  // Compás 30
  ['Bb5', 1, 5, undefined, { velocity: 0.63, staccato: true }],
  ['A5', 1, 4, undefined, { velocity: 0.59, staccato: true }],
  ['G5', 0.5, 3, undefined, { velocity: 0.59, staccato: true }],
  ['F5', 0.5, 2, undefined, { velocity: 0.59, staccato: true }],
  // Compás 31
  ['E5', 1, 1, undefined, { velocity: 0.63, staccato: true }],
  ['D5', 1, 4, undefined, { velocity: 0.59, staccato: true }],
  ['E5', 0.5, 5, undefined, { velocity: 0.59, staccato: true }],
  ['C5', 0.5, 3, undefined, { velocity: 0.59, staccato: true }],
  // Compás 32
  ['D5', 2, 4, undefined, { velocity: 0.63, staccato: true }],
  ['A4', 0.5, 1, undefined, { velocity: 0.59, staccato: true }],
  ['C5', 0.5, 3, undefined, { velocity: 0.59, staccato: true }],
  // Compás 33
  ['D5', 1, 4, '🌊 Tema B', { velocity: 0.67 }],
  ['E5', 1, 5, undefined, { velocity: 0.63 }],
  ['F5', 1, 2, undefined, { velocity: 0.63 }],
  // Compás 34
  ['G5', 1, 3, undefined, { velocity: 0.67 }],
  ['A5', 2, 4, undefined, { velocity: 0.63 }],
  // Compás 35
  ['Bb5', 1, 5, undefined, { velocity: 0.67 }],
  ['A5', 1, 4, undefined, { velocity: 0.63 }],
  ['G5', 1, 3, undefined, { velocity: 0.63 }],
  // Compás 36
  ['F5', 2, 2, undefined, { velocity: 0.67 }],
  ['D5', 1, 1, undefined, { velocity: 0.63 }],
  // Compás 37
  ['F5', 1, 3, undefined, { velocity: 0.67 }],
  ['G5', 1, 4, undefined, { velocity: 0.63 }],
  ['A5', 1, 5, undefined, { velocity: 0.63 }],
  // Compás 38
  ['G5', 2, 4, undefined, { velocity: 0.67 }],
  ['E5', 1, 2, undefined, { velocity: 0.63 }],
  // Compás 39
  ['E5', 1, 2, undefined, { velocity: 0.67 }],
  ['F5', 1, 3, undefined, { velocity: 0.63 }],
  ['E5', 1, 2, undefined, { velocity: 0.63 }],
  // Compás 40
  ['D5', 2, 1, undefined, { velocity: 0.67 }],
  ['A4', 0.5, 5, undefined, { velocity: 0.63 }],
  ['C5', 0.5, 1, undefined, { velocity: 0.63 }],
  // Compás 41
  ['D5', 1, 2, undefined, { velocity: 0.67 }],
  ['F5', 1, 4, undefined, { velocity: 0.63 }],
  ['A5', 1, 5, undefined, { velocity: 0.63 }],
  // Compás 42
  ['Bb5', 1, 2, undefined, { velocity: 0.67 }],
  ['A5', 1, 1, undefined, { velocity: 0.63 }],
  ['G5', 1, 4, undefined, { velocity: 0.63 }],
  // Compás 43
  ['G5', 1, 4, undefined, { velocity: 0.67 }],
  ['A5', 1, 5, undefined, { velocity: 0.63 }],
  ['Bb5', 1, 2, undefined, { velocity: 0.63 }],
  // Compás 44
  ['A5', 2, 1, undefined, { velocity: 0.67 }],
  ['F5', 1, 5, undefined, { velocity: 0.63 }],
  // Compás 45
  ['F5', 1, 5, undefined, { velocity: 0.67 }],
  ['D5', 1, 3, undefined, { velocity: 0.63 }],
  ['F5', 1, 5, undefined, { velocity: 0.63 }],
  // Compás 46
  ['G5', 1, 2, undefined, { velocity: 0.67 }],
  ['E5', 1, 1, undefined, { velocity: 0.63 }],
  ['C5', 1, 5, undefined, { velocity: 0.63 }],
  // Compás 47
  ['E5', 1, 1, undefined, { velocity: 0.67 }],
  ['C#5', 1, 5, undefined, { velocity: 0.63 }],
  ['A4', 1, 3, undefined, { velocity: 0.63 }],
  // Compás 48
  ['D5', 3, 4, undefined, { velocity: 0.67 }],
  // Compás 49
  ['A5', 2, 5, '🎺 Tema C', { velocity: 0.71 }],
  ['Bb5', 1, 2, undefined, { velocity: 0.67 }],
  // Compás 50
  ['A5', 1, 1, undefined, { velocity: 0.71 }],
  ['G5', 1, 4, undefined, { velocity: 0.67 }],
  ['F5', 1, 3, undefined, { velocity: 0.67 }],
  // Compás 51
  ['G5', 2, 4, undefined, { velocity: 0.71 }],
  ['A5', 1, 5, undefined, { velocity: 0.67 }],
  // Compás 52
  ['E5', 3, 1, undefined, { velocity: 0.71 }],
  // Compás 53
  ['G5', 2, 3, undefined, { velocity: 0.71 }],
  ['A5', 1, 4, undefined, { velocity: 0.67 }],
  // Compás 54
  ['F5', 1, 2, undefined, { velocity: 0.71 }],
  ['E5', 1, 1, undefined, { velocity: 0.67 }],
  ['D5', 1, 4, undefined, { velocity: 0.67 }],
  // Compás 55
  ['F5', 2, 5, undefined, { velocity: 0.71 }],
  ['G5', 1, 2, undefined, { velocity: 0.67 }],
  // Compás 56
  ['E5', 3, 1, undefined, { velocity: 0.71 }],
  // Compás 57
  ['A5', 1, 5, undefined, { velocity: 0.71 }],
  ['D6', 1, 1, undefined, { velocity: 0.67 }],
  ['C6', 1, 4, undefined, { velocity: 0.67 }],
  // Compás 58
  ['Bb5', 2, 3, undefined, { velocity: 0.71 }],
  ['A5', 1, 2, undefined, { velocity: 0.67 }],
  // Compás 59
  ['C6', 2, 4, undefined, { velocity: 0.71 }],
  ['A5', 1, 2, undefined, { velocity: 0.67 }],
  // Compás 60
  ['G5', 2, 1, undefined, { velocity: 0.71 }],
  ['E5', 1, 5, undefined, { velocity: 0.67 }],
  // Compás 61
  ['Bb5', 1, 1, undefined, { velocity: 0.71 }],
  ['A5', 1, 4, undefined, { velocity: 0.67 }],
  ['G5', 1, 3, undefined, { velocity: 0.67 }],
  // Compás 62
  ['F5', 1, 2, undefined, { velocity: 0.71 }],
  ['G5', 1, 3, undefined, { velocity: 0.67 }],
  ['A5', 1, 4, undefined, { velocity: 0.67 }],
  // Compás 63
  ['A5', 2, 4, undefined, { velocity: 0.71 }],
  ['C#5', 1, 1, undefined, { velocity: 0.67 }],
  // Compás 64
  ['D5', 3, 2, undefined, { velocity: 0.71 }],
  // Compás 65
  ['G5', 0.5, 5, '⛈️ Tormenta', { velocity: 0.59 }],
  ['A5', 0.5, 2, undefined, { velocity: 0.55 }],
  ['Bb5', 0.5, 3, undefined, { velocity: 0.55 }],
  ['A5', 0.5, 2, undefined, { velocity: 0.55 }],
  ['G5', 0.5, 1, undefined, { velocity: 0.55 }],
  ['F5', 0.5, 4, undefined, { velocity: 0.55 }],
  // Compás 66
  ['G5', 0.5, 5, undefined, { velocity: 0.61 }],
  ['Bb5', 0.5, 1, undefined, { velocity: 0.57 }],
  ['D6', 0.5, 3, undefined, { velocity: 0.57 }],
  ['Bb5', 0.5, 1, undefined, { velocity: 0.57 }],
  ['G5', 1, 5, undefined, { velocity: 0.57 }],
  // Compás 67
  ['F5', 0.5, 4, undefined, { velocity: 0.63 }],
  ['G5', 0.5, 5, undefined, { velocity: 0.59 }],
  ['Ab5', 0.5, 2, undefined, { velocity: 0.59 }],
  ['G5', 0.5, 1, undefined, { velocity: 0.59 }],
  ['F5', 0.5, 4, undefined, { velocity: 0.59 }],
  ['Eb5', 0.5, 3, undefined, { velocity: 0.59 }],
  // Compás 68
  ['F5', 0.5, 4, undefined, { velocity: 0.64 }],
  ['Ab5', 0.5, 5, undefined, { velocity: 0.6 }],
  ['C6', 0.5, 1, undefined, { velocity: 0.6 }],
  ['Ab5', 0.5, 5, undefined, { velocity: 0.6 }],
  ['F5', 1, 3, undefined, { velocity: 0.6 }],
  // Compás 69
  ['E5', 0.5, 2, undefined, { velocity: 0.66 }],
  ['F#5', 0.5, 3, undefined, { velocity: 0.62 }],
  ['G5', 0.5, 4, undefined, { velocity: 0.62 }],
  ['A5', 0.5, 5, undefined, { velocity: 0.62 }],
  ['B5', 0.5, 2, undefined, { velocity: 0.62 }],
  ['G5', 0.5, 1, undefined, { velocity: 0.62 }],
  // Compás 70
  ['E5', 0.5, 5, undefined, { velocity: 0.68 }],
  ['G5', 0.5, 1, undefined, { velocity: 0.64 }],
  ['B5', 0.5, 3, undefined, { velocity: 0.64 }],
  ['E6', 0.5, 4, undefined, { velocity: 0.64 }],
  ['B5', 1, 1, undefined, { velocity: 0.64 }],
  // Compás 71
  ['A5', 1, 4, undefined, { velocity: 0.7 }],
  ['G5', 1, 3, undefined, { velocity: 0.66 }],
  ['F5', 1, 2, undefined, { velocity: 0.66 }],
  // Compás 72
  ['E5', 1, 1, undefined, { velocity: 0.72 }],
  ['C#5', 1, 5, undefined, { velocity: 0.68 }],
  ['E5', 1, 1, undefined, { velocity: 0.68 }],
  // Compás 73
  ['F5', 1, 2, undefined, { velocity: 0.73 }],
  ['D5', 1, 1, undefined, { velocity: 0.69 }],
  ['F5', 1, 3, undefined, { velocity: 0.69 }],
  // Compás 74
  ['G5', 1, 4, undefined, { velocity: 0.75 }],
  ['E5', 1, 2, undefined, { velocity: 0.71 }],
  ['G5', 1, 4, undefined, { velocity: 0.71 }],
  // Compás 75
  ['A5', 1, 5, undefined, { velocity: 0.77 }],
  ['F5', 1, 3, undefined, { velocity: 0.73 }],
  ['A5', 1, 5, undefined, { velocity: 0.73 }],
  // Compás 76
  ['Bb5', 1, 2, undefined, { velocity: 0.79 }],
  ['G5', 1, 1, undefined, { velocity: 0.75 }],
  ['Bb5', 1, 3, undefined, { velocity: 0.75 }],
  // Compás 77
  ['C#6', 1, 5, undefined, { velocity: 0.81 }],
  ['A5', 1, 3, undefined, { velocity: 0.77 }],
  ['E5', 1, 2, undefined, { velocity: 0.77 }],
  // Compás 78
  ['A5', 1, 5, undefined, { velocity: 0.82 }],
  ['G5', 1, 4, undefined, { velocity: 0.78 }],
  ['E5', 1, 2, undefined, { velocity: 0.78 }],
  // Compás 79
  ['C#5', 1, 1, undefined, { velocity: 0.84 }],
  ['E5', 1, 3, undefined, { velocity: 0.8 }],
  ['A5', 1, 4, undefined, { velocity: 0.8 }],
  // Compás 80
  ['A5', 2, 4, undefined, { velocity: 0.86 }],
  ['A4', 0.5, 1, undefined, { velocity: 0.82 }],
  ['C5', 0.5, 3, undefined, { velocity: 0.82 }],
  // Compás 81
  ['D5', 1, 4, 'Zar-', { velocity: 0.77, staccato: true }],
  ['D5', 1, 4, 'pa', { velocity: 0.73, staccato: true }],
  ['D5', 0.5, 4, 'el', { velocity: 0.73, staccato: true }],
  ['E5', 0.5, 5, 'bar-', { velocity: 0.73, staccato: true }],
  // Compás 82
  ['F5', 1, 2, 'co', { velocity: 0.77, staccato: true }],
  ['F5', 1, 2, 'con', { velocity: 0.73, staccato: true }],
  ['F5', 0.5, 2, 'el', { velocity: 0.73, staccato: true }],
  ['G5', 0.5, 3, 'vien-', { velocity: 0.73, staccato: true }],
  // Compás 83
  ['E5', 1, 1, 'to a', { velocity: 0.77, staccato: true }],
  ['E5', 1, 1, 'to-', { velocity: 0.73, staccato: true }],
  ['D5', 0.5, 4, 'da', { velocity: 0.73, staccato: true }],
  ['C5', 0.5, 3, 've-', { velocity: 0.73, staccato: true }],
  // Compás 84
  ['D5', 2, 4, 'la!', { velocity: 0.77, staccato: true }],
  ['A4', 0.5, 1, '¡A', { velocity: 0.73, staccato: true }],
  ['C5', 0.5, 3, 'bor-', { velocity: 0.73, staccato: true }],
  // Compás 85
  ['D5', 1, 4, 'do', { velocity: 0.77, staccato: true }],
  ['D5', 1, 4, 'ya', { velocity: 0.73, staccato: true }],
  ['D5', 0.5, 4, 'sin', { velocity: 0.73, staccato: true }],
  ['F5', 0.5, 5, 'mie-', { velocity: 0.73, staccato: true }],
  // Compás 86
  ['G5', 1, 2, 'do', { velocity: 0.77, staccato: true }],
  ['G5', 1, 2, 'por', { velocity: 0.73, staccato: true }],
  ['G5', 0.5, 2, 'el', { velocity: 0.73, staccato: true }],
  ['A5', 0.5, 3, 'mar', { velocity: 0.73, staccato: true }],
  // Compás 87
  ['Bb5', 1, 4, 'rum-', { velocity: 0.77, staccato: true }],
  ['Bb5', 1, 4, 'bo al', { velocity: 0.73, staccato: true }],
  ['A5', 0.5, 3, 'te-', { velocity: 0.73, staccato: true }],
  ['G5', 0.5, 2, 'so-', { velocity: 0.73, staccato: true }],
  // Compás 88
  ['A5', 1, 3, 'ro', { velocity: 0.77, staccato: true }],
  ['D5', 1, 2, '¡Hey!', { velocity: 0.73, staccato: true }],
  ['A4', 0.5, 1, undefined, { velocity: 0.73, staccato: true }],
  ['C5', 0.5, 3, undefined, { velocity: 0.73, staccato: true }],
  // Compás 89
  ['D5', 1, 4, undefined, { velocity: 0.77, staccato: true }],
  ['D5', 1, 4, undefined, { velocity: 0.73, staccato: true }],
  ['D5', 0.5, 4, undefined, { velocity: 0.73, staccato: true }],
  ['E5', 0.5, 5, undefined, { velocity: 0.73, staccato: true }],
  // Compás 90
  ['F5', 1, 2, undefined, { velocity: 0.77, staccato: true }],
  ['F5', 1, 2, undefined, { velocity: 0.73, staccato: true }],
  ['F5', 0.5, 2, undefined, { velocity: 0.73, staccato: true }],
  ['G5', 0.5, 3, undefined, { velocity: 0.73, staccato: true }],
  // Compás 91
  ['E5', 1, 1, undefined, { velocity: 0.77, staccato: true }],
  ['E5', 1, 1, undefined, { velocity: 0.73, staccato: true }],
  ['D5', 0.5, 4, undefined, { velocity: 0.73, staccato: true }],
  ['C5', 0.5, 3, undefined, { velocity: 0.73, staccato: true }],
  // Compás 92
  ['D5', 2, 4, undefined, { velocity: 0.77, staccato: true }],
  ['D5', 0.5, 4, undefined, { velocity: 0.73, staccato: true }],
  ['E5', 0.5, 5, undefined, { velocity: 0.73, staccato: true }],
  // Compás 93
  ['F5', 1, 2, undefined, { velocity: 0.77, staccato: true }],
  ['F5', 1, 2, undefined, { velocity: 0.73, staccato: true }],
  ['G5', 0.5, 3, undefined, { velocity: 0.73, staccato: true }],
  ['A5', 0.5, 4, undefined, { velocity: 0.73, staccato: true }],
  // Compás 94
  ['Bb5', 1, 5, undefined, { velocity: 0.77, staccato: true }],
  ['A5', 1, 4, undefined, { velocity: 0.73, staccato: true }],
  ['G5', 0.5, 3, undefined, { velocity: 0.73, staccato: true }],
  ['F5', 0.5, 2, undefined, { velocity: 0.73, staccato: true }],
  // Compás 95
  ['E5', 1, 1, undefined, { velocity: 0.77, staccato: true }],
  ['D5', 1, 4, undefined, { velocity: 0.73, staccato: true }],
  ['E5', 0.5, 5, undefined, { velocity: 0.73, staccato: true }],
  ['C5', 0.5, 3, undefined, { velocity: 0.73, staccato: true }],
  // Compás 96
  ['D5', 2, 4, undefined, { velocity: 0.77, staccato: true }],
  ['A4', 0.5, 1, undefined, { velocity: 0.73, staccato: true }],
  ['C5', 0.5, 3, undefined, { velocity: 0.73, staccato: true }],
  // Compás 97 (Final)
  ['D5', 1, 4, '💥 Final', { velocity: 0.79 }],
  ['F5', 1, 5, undefined, { velocity: 0.75 }],
  ['A5', 1, 1, undefined, { velocity: 0.75 }],
  // Compás 98 (Final)
  ['Bb5', 1, 2, undefined, { velocity: 0.79 }],
  ['A5', 1, 1, undefined, { velocity: 0.75 }],
  ['G5', 1, 4, undefined, { velocity: 0.75 }],
  // Compás 99 (Final)
  ['C6', 1, 5, undefined, { velocity: 0.79 }],
  ['G5', 1, 1, undefined, { velocity: 0.75 }],
  ['E5', 1, 5, undefined, { velocity: 0.75 }],
  // Compás 100 (Final)
  ['A5', 2, 1, undefined, { velocity: 0.79 }],
  ['D5', 1, 5, undefined, { velocity: 0.75 }],
  // Compás 101 (Final)
  ['Bb5', 1, 1, undefined, { velocity: 0.79 }],
  ['F5', 1, 5, undefined, { velocity: 0.75 }],
  ['D5', 1, 3, undefined, { velocity: 0.75 }],
  // Compás 102 (Final)
  ['G5', 1, 4, undefined, { velocity: 0.79 }],
  ['Bb5', 1, 5, undefined, { velocity: 0.75 }],
  ['D6', 1, 1, undefined, { velocity: 0.75 }],
  // Compás 103 (Final)
  ['C#6', 1, 4, undefined, { velocity: 0.79 }],
  ['A5', 1, 2, undefined, { velocity: 0.75 }],
  ['E5', 1, 1, undefined, { velocity: 0.75 }],
  // Compás 104 (Final)
  ['D6', 2, 5, undefined, { velocity: 0.79 }],
  ['A5', 1, 1, undefined, { velocity: 0.75 }],
  // Compás 105 (Final)
  ['Bb5', 1, 2, undefined, { velocity: 0.79 }],
  ['D6', 1, 4, undefined, { velocity: 0.75 }],
  ['Bb5', 1, 2, undefined, { velocity: 0.75 }],
  // Compás 106 (Final)
  ['C6', 1, 3, undefined, { velocity: 0.79 }],
  ['G5', 1, 2, undefined, { velocity: 0.75 }],
  ['E5', 1, 1, undefined, { velocity: 0.75 }],
  // Compás 107 (Final)
  ['A5', 1, 5, undefined, { velocity: 0.79 }],
  ['C#6', 1, 1, undefined, { velocity: 0.75 }],
  ['E6', 1, 3, undefined, { velocity: 0.75 }],
  // Compás 108 (Final)
  ['D6', 2, 2, '🏴‍☠️', { velocity: 0.79, pedal: true }],
];

export const PIRATAS_DEL_CARIBE_MEDIUM_ITEMS: SongStepInput[] = [
  // Anacrusa (1 tiempo)
  ['A4', 0.5, 2, '¡Al', { velocity: 0.62, pedal: false, staccato: true }],
  ['C5', 0.5, 4, 'mar!', { velocity: 0.62, pedal: false, staccato: true }],
  // Compás 1 (Intro)
  [['D3', 'A3', 'D4'], 1, [5, 2, 1], undefined, { velocity: 0.48, pedal: false, staccato: true, hands: ['left', 'left', 'right'] }],
  [['D3', 'D4'], 0.5, [5, 1], undefined, { velocity: 0.41, pedal: false, staccato: true }],
  [['A3', 'D4'], 0.5, [1, 1], undefined, { velocity: 0.41, pedal: false, staccato: true, hands: ['left', 'right'] }],
  [['D3', 'A3', 'D4'], 0.5, [5, 2, 1], undefined, { velocity: 0.41, pedal: false, staccato: true, hands: ['left', 'left', 'right'] }],
  ['D3', 0.5, 5, undefined, { velocity: 0.41, pedal: false, staccato: true }],
  // Compás 2 (Intro)
  [['D3', 'A3', 'D4'], 1, [5, 2, 2], undefined, { velocity: 0.51, pedal: false, staccato: true, hands: ['left', 'left', 'right'] }],
  [['D3', 'D4'], 0.5, [5, 2], undefined, { velocity: 0.44, pedal: false, staccato: true }],
  [['A3', 'D4'], 0.5, [1, 2], undefined, { velocity: 0.44, pedal: false, staccato: true, hands: ['left', 'right'] }],
  [['D3', 'A3', 'D4'], 0.5, [5, 2, 2], undefined, { velocity: 0.44, pedal: false, staccato: true, hands: ['left', 'left', 'right'] }],
  ['D3', 0.5, 5, undefined, { velocity: 0.44, pedal: false, staccato: true }],
  // Compás 3 (Intro)
  [['Bb2', 'F3', 'Bb4'], 1, [5, 2, 2], undefined, { velocity: 0.53, pedal: false, staccato: true }],
  [['Bb2', 'Bb4'], 0.5, [5, 2], undefined, { velocity: 0.46, pedal: false, staccato: true }],
  [['F3', 'Bb4'], 0.5, [1, 2], undefined, { velocity: 0.46, pedal: false, staccato: true }],
  [['Bb2', 'F3', 'Bb4'], 0.5, [5, 2, 2], undefined, { velocity: 0.46, pedal: false, staccato: true }],
  ['Bb2', 0.5, 5, undefined, { velocity: 0.46, pedal: false, staccato: true }],
  // Compás 4 (Intro)
  [['Bb2', 'F3', 'Bb4'], 1, [5, 2, 2], undefined, { velocity: 0.56, pedal: false, staccato: true }],
  [['Bb2', 'Bb4'], 0.5, [5, 2], undefined, { velocity: 0.48, pedal: false, staccato: true }],
  [['F3', 'Bb4'], 0.5, [1, 2], undefined, { velocity: 0.48, pedal: false, staccato: true }],
  [['Bb2', 'F3', 'Bb4'], 0.5, [5, 2, 2], undefined, { velocity: 0.48, pedal: false, staccato: true }],
  ['Bb2', 0.5, 5, undefined, { velocity: 0.48, pedal: false, staccato: true }],
  // Compás 5 (Intro)
  [['C3', 'G3', 'C5'], 1, [5, 2, 3], undefined, { velocity: 0.58, pedal: false, staccato: true }],
  [['C3', 'C5'], 0.5, [5, 3], undefined, { velocity: 0.51, pedal: false, staccato: true }],
  [['G3', 'C5'], 0.5, [1, 3], undefined, { velocity: 0.51, pedal: false, staccato: true }],
  [['C3', 'G3', 'C5'], 0.5, [5, 2, 3], undefined, { velocity: 0.51, pedal: false, staccato: true }],
  ['C3', 0.5, 5, undefined, { velocity: 0.51, pedal: false, staccato: true }],
  // Compás 6 (Intro)
  [['C3', 'G3', 'C5'], 1, [5, 2, 3], undefined, { velocity: 0.6, pedal: false, staccato: true }],
  [['C3', 'C5'], 0.5, [5, 3], undefined, { velocity: 0.53, pedal: false, staccato: true }],
  [['G3', 'C5'], 0.5, [1, 3], undefined, { velocity: 0.53, pedal: false, staccato: true }],
  [['C3', 'G3', 'C5'], 0.5, [5, 2, 3], undefined, { velocity: 0.53, pedal: false, staccato: true }],
  ['C3', 0.5, 5, undefined, { velocity: 0.53, pedal: false, staccato: true }],
  // Compás 7 (Intro)
  [['D3', 'A3', 'D4'], 1, [5, 2, 2], undefined, { velocity: 0.63, pedal: false, staccato: true, hands: ['left', 'left', 'right'] }],
  [['D3', 'D4'], 0.5, [5, 2], undefined, { velocity: 0.56, pedal: false, staccato: true }],
  [['A3', 'D4'], 0.5, [1, 2], undefined, { velocity: 0.56, pedal: false, staccato: true, hands: ['left', 'right'] }],
  [['D3', 'A3', 'D4'], 0.5, [5, 2, 2], undefined, { velocity: 0.56, pedal: false, staccato: true, hands: ['left', 'left', 'right'] }],
  ['D3', 0.5, 5, undefined, { velocity: 0.56, pedal: false, staccato: true }],
  // Compás 8 (Intro)
  [['D3', 'A3', 'D4'], 1, [5, 2, 2], undefined, { velocity: 0.66, pedal: false, staccato: true, hands: ['left', 'left', 'right'] }],
  [['D3', 'D4'], 0.5, [5, 2], undefined, { velocity: 0.58, pedal: false, staccato: true }],
  [['A3', 'D4'], 0.5, [1, 2], undefined, { velocity: 0.58, pedal: false, staccato: true, hands: ['left', 'right'] }],
  [['D3', 'A3', 'D4'], 0.5, [5, 2, 2], undefined, { velocity: 0.58, pedal: false, staccato: true, hands: ['left', 'left', 'right'] }],
  ['D3', 0.5, 5, undefined, { velocity: 0.58, pedal: false, staccato: true }],
  // Compás 9 (Intro)
  [['D3', 'A3', 'D4'], 1, [5, 2, 2], undefined, { velocity: 0.68, pedal: false, staccato: true, hands: ['left', 'left', 'right'] }],
  [['D3', 'A4'], 0.5, [5, 5], undefined, { velocity: 0.61, pedal: false, staccato: true }],
  ['A3', 0.5, 1, undefined, { velocity: 0.61, pedal: false, staccato: true, hands: ['left'] }],
  [['D3', 'A3', 'F4'], 0.5, [5, 2, 2], undefined, { velocity: 0.61, pedal: false, staccato: true, hands: ['left', 'left', 'right'] }],
  [['D3', 'A4'], 0.5, [5, 4], undefined, { velocity: 0.61, pedal: false, staccato: true }],
  // Compás 10 (Intro)
  [['Bb2', 'F3', 'Bb4'], 1, [5, 2, 5], undefined, { velocity: 0.71, pedal: false, staccato: true }],
  [['Bb2', 'F4'], 0.5, [5, 1], undefined, { velocity: 0.64, pedal: false, staccato: true }],
  ['F3', 0.5, 1, undefined, { velocity: 0.64, pedal: false, staccato: true }],
  [['Bb2', 'F3', 'D4'], 0.5, [5, 2, 2], undefined, { velocity: 0.64, pedal: false, staccato: true }],
  [['Bb2', 'F4'], 0.5, [5, 4], undefined, { velocity: 0.64, pedal: false, staccato: true }],
  // Compás 11 (Intro)
  [['C3', 'G3', 'C5'], 1, [5, 2, 5], undefined, { velocity: 0.73, pedal: false, staccato: true }],
  [['C3', 'G4'], 0.5, [5, 1], undefined, { velocity: 0.66, pedal: false, staccato: true }],
  ['G3', 0.5, 1, undefined, { velocity: 0.66, pedal: false, staccato: true }],
  [['C3', 'G3', 'E4'], 0.5, [5, 2, 2], undefined, { velocity: 0.66, pedal: false, staccato: true }],
  [['C3', 'G4'], 0.5, [5, 4], undefined, { velocity: 0.66, pedal: false, staccato: true }],
  // Compás 12 (Intro)
  [['D3', 'A3', 'D4'], 1, [5, 2, 1], undefined, { velocity: 0.76, pedal: false, staccato: true, hands: ['left', 'left', 'right'] }],
  [['D3', 'A4'], 0.5, [5, 5], undefined, { velocity: 0.69, pedal: false, staccato: true }],
  ['A3', 0.5, 1, undefined, { velocity: 0.69, pedal: false, staccato: true, hands: ['left'] }],
  [['D3', 'A3', 'F4'], 0.5, [5, 2, 2], undefined, { velocity: 0.69, pedal: false, staccato: true, hands: ['left', 'left', 'right'] }],
  [['D3', 'A4'], 0.5, [5, 4], undefined, { velocity: 0.69, pedal: false, staccato: true }],
  // Compás 13 (Intro)
  [['G3', 'D4', 'G4'], 1, [5, 2, 3], undefined, { velocity: 0.78, pedal: false, staccato: true, hands: ['left', 'left', 'right'] }],
  [['G3', 'D4'], 0.5, [5, 2], undefined, { velocity: 0.71, pedal: false, staccato: true }],
  ['D4', 0.5, 1, undefined, { velocity: 0.71, pedal: false, staccato: true, hands: ['left'] }],
  [['G3', 'D4', 'Bb4'], 0.5, [5, 2, 2], undefined, { velocity: 0.71, pedal: false, staccato: true, hands: ['left', 'left', 'right'] }],
  [['G3', 'D4'], 0.5, [5, 1], undefined, { velocity: 0.71, pedal: false, staccato: true }],
  // Compás 14 (Intro)
  [['Bb2', 'F3', 'Bb4'], 1, [5, 2, 5], undefined, { velocity: 0.81, pedal: false, staccato: true }],
  [['Bb2', 'F4'], 0.5, [5, 1], undefined, { velocity: 0.73, pedal: false, staccato: true }],
  ['F3', 0.5, 1, undefined, { velocity: 0.73, pedal: false, staccato: true }],
  [['Bb2', 'F3', 'D4'], 0.5, [5, 2, 2], undefined, { velocity: 0.73, pedal: false, staccato: true }],
  [['Bb2', 'F4'], 0.5, [5, 4], undefined, { velocity: 0.73, pedal: false, staccato: true }],
  // Compás 15 (Intro)
  [['A2', 'E3', 'A4'], 1, [5, 2, 5], undefined, { velocity: 0.83, pedal: false, staccato: true }],
  [['A2', 'C#5'], 0.5, [5, 1], undefined, { velocity: 0.76, pedal: false, staccato: true }],
  ['E3', 0.5, 1, undefined, { velocity: 0.76, pedal: false, staccato: true }],
  [['A2', 'E3', 'E5'], 0.5, [5, 2, 3], undefined, { velocity: 0.76, pedal: false, staccato: true }],
  ['A2', 0.5, 5, undefined, { velocity: 0.76, pedal: false, staccato: true }],
  // Compás 16 (Intro)
  [['A2', 'E3', 'A4'], 1, [5, 2, 2], undefined, { velocity: 0.85, pedal: false, staccato: true }],
  ['A2', 0.5, 5, undefined, { velocity: 0.78, pedal: false, staccato: true }],
  ['E3', 0.5, 1, undefined, { velocity: 0.78, pedal: false, staccato: true }],
  [['A2', 'E3', 'A4'], 0.5, [5, 2, 2], undefined, { velocity: 0.78, pedal: false, staccato: true }],
  [['A2', 'C5'], 0.5, [5, 4], undefined, { velocity: 0.78, pedal: false, staccato: true }],
  // Compás 17
  [['D3', 'A3', 'D5'], 1, [5, 2, 5], 'Zar-', { velocity: 0.72, pedal: false, staccato: true, hands: ['left', 'left', 'right'] }],
  [['D3', 'D5'], 0.5, [5, 5], 'pa', { velocity: 0.65, pedal: false, staccato: true }],
  ['A3', 0.5, 1, undefined, { velocity: 0.65, pedal: false, staccato: true, hands: ['left'] }],
  [['D3', 'A3', 'D5'], 0.5, [5, 2, 3], 'el', { velocity: 0.65, pedal: false, staccato: true, hands: ['left', 'left', 'right'] }],
  [['D3', 'E5'], 0.5, [5, 4], 'bar-', { velocity: 0.65, pedal: false, staccato: true }],
  // Compás 18
  [['Bb2', 'F3', 'F5'], 1, [5, 2, 5], 'co', { velocity: 0.72, pedal: false, staccato: true }],
  [['Bb2', 'F5'], 0.5, [5, 5], 'con', { velocity: 0.65, pedal: false, staccato: true }],
  ['F3', 0.5, 1, undefined, { velocity: 0.65, pedal: false, staccato: true }],
  [['Bb2', 'F3', 'F5'], 0.5, [5, 2, 3], 'el', { velocity: 0.65, pedal: false, staccato: true }],
  [['Bb2', 'G5'], 0.5, [5, 4], 'vien-', { velocity: 0.65, pedal: false, staccato: true }],
  // Compás 19
  [['C3', 'G3', 'E5'], 1, [5, 2, 2], 'to a', { velocity: 0.72, pedal: false, staccato: true }],
  [['C3', 'E5'], 0.5, [5, 2], 'to-', { velocity: 0.65, pedal: false, staccato: true }],
  ['G3', 0.5, 1, undefined, { velocity: 0.65, pedal: false, staccato: true }],
  [['C3', 'G3', 'D5'], 0.5, [5, 2, 3], 'da', { velocity: 0.65, pedal: false, staccato: true }],
  [['C3', 'C5'], 0.5, [5, 2], 've-', { velocity: 0.65, pedal: false, staccato: true }],
  // Compás 20
  [['D3', 'A3', 'D5'], 1, [5, 2, 3], 'la!', { velocity: 0.72, pedal: false, staccato: true, hands: ['left', 'left', 'right'] }],
  ['D3', 0.5, 5, undefined, { velocity: 0.65, pedal: false, staccato: true }],
  ['A3', 0.5, 1, undefined, { velocity: 0.65, pedal: false, staccato: true, hands: ['left'] }],
  [['D3', 'A3', 'A4'], 0.5, [5, 2, 2], '¡A', { velocity: 0.65, pedal: false, staccato: true, hands: ['left', 'left', 'right'] }],
  [['D3', 'C5'], 0.5, [5, 4], 'bor-', { velocity: 0.65, pedal: false, staccato: true }],
  // Compás 21
  [['D3', 'A3', 'D5'], 1, [5, 2, 5], 'do', { velocity: 0.72, pedal: false, staccato: true, hands: ['left', 'left', 'right'] }],
  [['D3', 'D5'], 0.5, [5, 5], 'ya', { velocity: 0.65, pedal: false, staccato: true }],
  ['A3', 0.5, 1, undefined, { velocity: 0.65, pedal: false, staccato: true, hands: ['left'] }],
  [['D3', 'A3', 'D5'], 0.5, [5, 2, 3], 'sin', { velocity: 0.65, pedal: false, staccato: true, hands: ['left', 'left', 'right'] }],
  [['D3', 'F5'], 0.5, [5, 5], 'mie-', { velocity: 0.65, pedal: false, staccato: true }],
  // Compás 22
  [['G3', 'D4', 'G5'], 1, [5, 2, 2], 'do', { velocity: 0.72, pedal: false, staccato: true, hands: ['left', 'left', 'right'] }],
  [['G3', 'G5'], 0.5, [5, 2], 'por', { velocity: 0.65, pedal: false, staccato: true }],
  ['D4', 0.5, 1, undefined, { velocity: 0.65, pedal: false, staccato: true, hands: ['left'] }],
  [['G3', 'D4', 'G5'], 0.5, [5, 2, 3], 'el', { velocity: 0.65, pedal: false, staccato: true, hands: ['left', 'left', 'right'] }],
  [['G3', 'A5'], 0.5, [5, 4], 'mar', { velocity: 0.65, pedal: false, staccato: true }],
  // Compás 23
  [['Bb2', 'F3', 'Bb5'], 1, [5, 2, 5], 'rum-', { velocity: 0.72, pedal: false, staccato: true }],
  [['Bb2', 'Bb5'], 0.5, [5, 5], 'bo al', { velocity: 0.65, pedal: false, staccato: true }],
  ['F3', 0.5, 1, undefined, { velocity: 0.65, pedal: false, staccato: true }],
  [['Bb2', 'F3', 'A5'], 0.5, [5, 2, 3], 'te-', { velocity: 0.65, pedal: false, staccato: true }],
  [['Bb2', 'G5'], 0.5, [5, 2], 'so-', { velocity: 0.65, pedal: false, staccato: true }],
  // Compás 24
  [['A2', 'E3', 'A5'], 1, [5, 2, 3], 'ro', { velocity: 0.72, pedal: false, staccato: true }],
  [['A2', 'D5'], 0.5, [5, 2], '¡Hey!', { velocity: 0.65, pedal: false, staccato: true }],
  ['E3', 0.5, 1, undefined, { velocity: 0.65, pedal: false, staccato: true }],
  [['A2', 'E3', 'A4'], 0.5, [5, 2, 2], undefined, { velocity: 0.65, pedal: false, staccato: true }],
  [['A2', 'C5'], 0.5, [5, 4], undefined, { velocity: 0.65, pedal: false, staccato: true }],
  // Compás 25
  [['D3', 'A3', 'D5'], 1, [5, 2, 5], undefined, { velocity: 0.72, pedal: false, staccato: true, hands: ['left', 'left', 'right'] }],
  [['D3', 'D5'], 0.5, [5, 5], undefined, { velocity: 0.65, pedal: false, staccato: true }],
  ['A3', 0.5, 1, undefined, { velocity: 0.65, pedal: false, staccato: true, hands: ['left'] }],
  [['D3', 'A3', 'D5'], 0.5, [5, 2, 3], undefined, { velocity: 0.65, pedal: false, staccato: true, hands: ['left', 'left', 'right'] }],
  [['D3', 'E5'], 0.5, [5, 4], undefined, { velocity: 0.65, pedal: false, staccato: true }],
  // Compás 26
  [['Bb2', 'F3', 'F5'], 1, [5, 2, 5], undefined, { velocity: 0.72, pedal: false, staccato: true }],
  [['Bb2', 'F5'], 0.5, [5, 5], undefined, { velocity: 0.65, pedal: false, staccato: true }],
  ['F3', 0.5, 1, undefined, { velocity: 0.65, pedal: false, staccato: true }],
  [['Bb2', 'F3', 'F5'], 0.5, [5, 2, 3], undefined, { velocity: 0.65, pedal: false, staccato: true }],
  [['Bb2', 'G5'], 0.5, [5, 4], undefined, { velocity: 0.65, pedal: false, staccato: true }],
  // Compás 27
  [['C3', 'G3', 'E5'], 1, [5, 2, 2], undefined, { velocity: 0.72, pedal: false, staccato: true }],
  [['C3', 'E5'], 0.5, [5, 2], undefined, { velocity: 0.65, pedal: false, staccato: true }],
  ['G3', 0.5, 1, undefined, { velocity: 0.65, pedal: false, staccato: true }],
  [['C3', 'G3', 'D5'], 0.5, [5, 2, 3], undefined, { velocity: 0.65, pedal: false, staccato: true }],
  [['C3', 'C5'], 0.5, [5, 2], undefined, { velocity: 0.65, pedal: false, staccato: true }],
  // Compás 28
  [['D3', 'A3', 'D5'], 1, [5, 2, 3], undefined, { velocity: 0.72, pedal: false, staccato: true, hands: ['left', 'left', 'right'] }],
  ['D3', 0.5, 5, undefined, { velocity: 0.65, pedal: false, staccato: true }],
  ['A3', 0.5, 1, undefined, { velocity: 0.65, pedal: false, staccato: true, hands: ['left'] }],
  [['D3', 'A3', 'D5'], 0.5, [5, 2, 3], undefined, { velocity: 0.65, pedal: false, staccato: true, hands: ['left', 'left', 'right'] }],
  [['D3', 'E5'], 0.5, [5, 4], undefined, { velocity: 0.65, pedal: false, staccato: true }],
  // Compás 29
  [['F3', 'C4', 'F5'], 1, [5, 2, 5], undefined, { velocity: 0.72, pedal: false, staccato: true, hands: ['left', 'left', 'right'] }],
  [['F3', 'F5'], 0.5, [5, 5], undefined, { velocity: 0.65, pedal: false, staccato: true }],
  ['C4', 0.5, 1, undefined, { velocity: 0.65, pedal: false, staccato: true, hands: ['left'] }],
  [['F3', 'C4', 'G5'], 0.5, [5, 2, 3], undefined, { velocity: 0.65, pedal: false, staccato: true, hands: ['left', 'left', 'right'] }],
  [['F3', 'A5'], 0.5, [5, 4], undefined, { velocity: 0.65, pedal: false, staccato: true }],
  // Compás 30
  [['G3', 'D4', 'Bb5'], 1, [5, 2, 5], undefined, { velocity: 0.72, pedal: false, staccato: true, hands: ['left', 'left', 'right'] }],
  [['G3', 'A5'], 0.5, [5, 4], undefined, { velocity: 0.65, pedal: false, staccato: true }],
  ['D4', 0.5, 1, undefined, { velocity: 0.65, pedal: false, staccato: true, hands: ['left'] }],
  [['G3', 'D4', 'G5'], 0.5, [5, 2, 3], undefined, { velocity: 0.65, pedal: false, staccato: true, hands: ['left', 'left', 'right'] }],
  [['G3', 'F5'], 0.5, [5, 2], undefined, { velocity: 0.65, pedal: false, staccato: true }],
  // Compás 31
  [['C3', 'G3', 'E5'], 1, [5, 2, 1], undefined, { velocity: 0.72, pedal: false, staccato: true }],
  [['C3', 'D5'], 0.5, [5, 4], undefined, { velocity: 0.65, pedal: false, staccato: true }],
  ['G3', 0.5, 1, undefined, { velocity: 0.65, pedal: false, staccato: true }],
  [['C3', 'G3', 'E5'], 0.5, [5, 2, 3], undefined, { velocity: 0.65, pedal: false, staccato: true }],
  [['C3', 'C5'], 0.5, [5, 1], undefined, { velocity: 0.65, pedal: false, staccato: true }],
  // Compás 32
  [['D3', 'A3', 'D5'], 1, [5, 2, 2], undefined, { velocity: 0.72, pedal: false, staccato: true, hands: ['left', 'left', 'right'] }],
  ['D3', 0.5, 5, undefined, { velocity: 0.65, pedal: false, staccato: true }],
  ['A3', 0.5, 1, undefined, { velocity: 0.65, pedal: false, staccato: true, hands: ['left'] }],
  [['D3', 'A3', 'A4'], 0.5, [5, 2, 2], undefined, { velocity: 0.65, pedal: false, staccato: true, hands: ['left', 'left', 'right'] }],
  [['D3', 'C5'], 0.5, [5, 4], undefined, { velocity: 0.65, pedal: false, staccato: true }],
  // Compás 33
  [['D3', 'A3', 'D5'], 1, [5, 2, 5], '🌊 Tema B', { velocity: 0.76, pedal: false, staccato: true, hands: ['left', 'left', 'right'] }],
  [['D3', 'E5'], 0.5, [5, 2], undefined, { velocity: 0.69, pedal: false, staccato: true }],
  ['A3', 0.5, 1, undefined, { velocity: 0.69, pedal: false, staccato: true, hands: ['left'] }],
  [['D3', 'A3', 'F5'], 0.5, [5, 2, 3], undefined, { velocity: 0.69, pedal: false, staccato: true, hands: ['left', 'left', 'right'] }],
  ['D3', 0.5, 5, undefined, { velocity: 0.69, pedal: false, staccato: true }],
  // Compás 34
  [['F3', 'C4', 'G5'], 1, [5, 2, 3], undefined, { velocity: 0.76, pedal: false, staccato: true, hands: ['left', 'left', 'right'] }],
  [['F3', 'A5'], 0.5, [5, 4], undefined, { velocity: 0.69, pedal: false, staccato: true }],
  ['C4', 0.5, 1, undefined, { velocity: 0.69, pedal: false, staccato: true, hands: ['left'] }],
  [['F3', 'C4'], 0.5, [5, 2], undefined, { velocity: 0.69, pedal: false, staccato: true, hands: ['left', 'left'] }],
  ['F3', 0.5, 5, undefined, { velocity: 0.69, pedal: false, staccato: true }],
  // Compás 35
  [['G3', 'D4', 'Bb5'], 1, [5, 2, 3], undefined, { velocity: 0.76, pedal: false, staccato: true, hands: ['left', 'left', 'right'] }],
  [['G3', 'A5'], 0.5, [5, 2], undefined, { velocity: 0.69, pedal: false, staccato: true }],
  ['D4', 0.5, 1, undefined, { velocity: 0.69, pedal: false, staccato: true, hands: ['left'] }],
  [['G3', 'D4', 'G5'], 0.5, [5, 2, 3], undefined, { velocity: 0.69, pedal: false, staccato: true, hands: ['left', 'left', 'right'] }],
  ['G3', 0.5, 5, undefined, { velocity: 0.69, pedal: false, staccato: true }],
  // Compás 36
  [['D3', 'A3', 'F5'], 1, [5, 2, 3], undefined, { velocity: 0.76, pedal: false, staccato: true, hands: ['left', 'left', 'right'] }],
  ['D3', 0.5, 5, undefined, { velocity: 0.69, pedal: false, staccato: true }],
  ['A3', 0.5, 1, undefined, { velocity: 0.69, pedal: false, staccato: true, hands: ['left'] }],
  [['D3', 'A3', 'D5'], 0.5, [5, 2, 3], undefined, { velocity: 0.69, pedal: false, staccato: true, hands: ['left', 'left', 'right'] }],
  ['D3', 0.5, 5, undefined, { velocity: 0.69, pedal: false, staccato: true }],
  // Compás 37
  [['Bb2', 'F3', 'F5'], 1, [5, 2, 3], undefined, { velocity: 0.76, pedal: false, staccato: true }],
  [['Bb2', 'G5'], 0.5, [5, 4], undefined, { velocity: 0.69, pedal: false, staccato: true }],
  ['F3', 0.5, 1, undefined, { velocity: 0.69, pedal: false, staccato: true }],
  [['Bb2', 'F3', 'A5'], 0.5, [5, 2, 3], undefined, { velocity: 0.69, pedal: false, staccato: true }],
  ['Bb2', 0.5, 5, undefined, { velocity: 0.69, pedal: false, staccato: true }],
  // Compás 38
  [['C3', 'G3', 'G5'], 1, [5, 2, 3], undefined, { velocity: 0.76, pedal: false, staccato: true }],
  ['C3', 0.5, 5, undefined, { velocity: 0.69, pedal: false, staccato: true }],
  ['G3', 0.5, 1, undefined, { velocity: 0.69, pedal: false, staccato: true }],
  [['C3', 'G3', 'E5'], 0.5, [5, 2, 3], undefined, { velocity: 0.69, pedal: false, staccato: true }],
  ['C3', 0.5, 5, undefined, { velocity: 0.69, pedal: false, staccato: true }],
  // Compás 39
  [['A2', 'E3', 'E5'], 1, [5, 2, 3], undefined, { velocity: 0.76, pedal: false, staccato: true }],
  [['A2', 'F5'], 0.5, [5, 4], undefined, { velocity: 0.69, pedal: false, staccato: true }],
  ['E3', 0.5, 1, undefined, { velocity: 0.69, pedal: false, staccato: true }],
  [['A2', 'E3', 'E5'], 0.5, [5, 2, 3], undefined, { velocity: 0.69, pedal: false, staccato: true }],
  ['A2', 0.5, 5, undefined, { velocity: 0.69, pedal: false, staccato: true }],
  // Compás 40
  [['D3', 'A3', 'D5'], 1, [5, 2, 3], undefined, { velocity: 0.76, pedal: false, staccato: true, hands: ['left', 'left', 'right'] }],
  ['D3', 0.5, 5, undefined, { velocity: 0.69, pedal: false, staccato: true }],
  ['A3', 0.5, 1, undefined, { velocity: 0.69, pedal: false, staccato: true, hands: ['left'] }],
  [['D3', 'A3', 'A4'], 0.5, [5, 2, 2], undefined, { velocity: 0.69, pedal: false, staccato: true, hands: ['left', 'left', 'right'] }],
  [['D3', 'C5'], 0.5, [5, 4], undefined, { velocity: 0.69, pedal: false, staccato: true }],
  // Compás 41
  [['D3', 'A3', 'D5'], 1, [5, 2, 5], undefined, { velocity: 0.76, pedal: false, staccato: true, hands: ['left', 'left', 'right'] }],
  [['D3', 'F5'], 0.5, [5, 1], undefined, { velocity: 0.69, pedal: false, staccato: true }],
  ['A3', 0.5, 1, undefined, { velocity: 0.69, pedal: false, staccato: true, hands: ['left'] }],
  [['D3', 'A3', 'A5'], 0.5, [5, 2, 3], undefined, { velocity: 0.69, pedal: false, staccato: true, hands: ['left', 'left', 'right'] }],
  ['D3', 0.5, 5, undefined, { velocity: 0.69, pedal: false, staccato: true }],
  // Compás 42
  [['Bb2', 'F3', 'Bb5'], 1, [5, 2, 3], undefined, { velocity: 0.76, pedal: false, staccato: true }],
  [['Bb2', 'A5'], 0.5, [5, 2], undefined, { velocity: 0.69, pedal: false, staccato: true }],
  ['F3', 0.5, 1, undefined, { velocity: 0.69, pedal: false, staccato: true }],
  [['Bb2', 'F3', 'G5'], 0.5, [5, 2, 3], undefined, { velocity: 0.69, pedal: false, staccato: true }],
  ['Bb2', 0.5, 5, undefined, { velocity: 0.69, pedal: false, staccato: true }],
  // Compás 43
  [['G3', 'D4', 'G5'], 1, [5, 2, 3], undefined, { velocity: 0.76, pedal: false, staccato: true, hands: ['left', 'left', 'right'] }],
  [['G3', 'A5'], 0.5, [5, 4], undefined, { velocity: 0.69, pedal: false, staccato: true }],
  ['D4', 0.5, 1, undefined, { velocity: 0.69, pedal: false, staccato: true, hands: ['left'] }],
  [['G3', 'D4', 'Bb5'], 0.5, [5, 2, 3], undefined, { velocity: 0.69, pedal: false, staccato: true, hands: ['left', 'left', 'right'] }],
  ['G3', 0.5, 5, undefined, { velocity: 0.69, pedal: false, staccato: true }],
  // Compás 44
  [['D3', 'A3', 'A5'], 1, [5, 2, 3], undefined, { velocity: 0.76, pedal: false, staccato: true, hands: ['left', 'left', 'right'] }],
  ['D3', 0.5, 5, undefined, { velocity: 0.69, pedal: false, staccato: true }],
  ['A3', 0.5, 1, undefined, { velocity: 0.69, pedal: false, staccato: true, hands: ['left'] }],
  [['D3', 'A3', 'F5'], 0.5, [5, 2, 3], undefined, { velocity: 0.69, pedal: false, staccato: true, hands: ['left', 'left', 'right'] }],
  ['D3', 0.5, 5, undefined, { velocity: 0.69, pedal: false, staccato: true }],
  // Compás 45
  [['Bb2', 'F3', 'F5'], 1, [5, 2, 3], undefined, { velocity: 0.76, pedal: false, staccato: true }],
  [['Bb2', 'D5'], 0.5, [5, 1], undefined, { velocity: 0.69, pedal: false, staccato: true }],
  ['F3', 0.5, 1, undefined, { velocity: 0.69, pedal: false, staccato: true }],
  [['Bb2', 'F3', 'F5'], 0.5, [5, 2, 3], undefined, { velocity: 0.69, pedal: false, staccato: true }],
  ['Bb2', 0.5, 5, undefined, { velocity: 0.69, pedal: false, staccato: true }],
  // Compás 46
  [['C3', 'G3', 'G5'], 1, [5, 2, 3], undefined, { velocity: 0.76, pedal: false, staccato: true }],
  [['C3', 'E5'], 0.5, [5, 1], undefined, { velocity: 0.69, pedal: false, staccato: true }],
  ['G3', 0.5, 1, undefined, { velocity: 0.69, pedal: false, staccato: true }],
  [['C3', 'G3', 'C5'], 0.5, [5, 2, 3], undefined, { velocity: 0.69, pedal: false, staccato: true }],
  ['C3', 0.5, 5, undefined, { velocity: 0.69, pedal: false, staccato: true }],
  // Compás 47
  [['A2', 'E3', 'E5'], 1, [5, 2, 3], undefined, { velocity: 0.76, pedal: false, staccato: true }],
  [['A2', 'C#5'], 0.5, [5, 1], undefined, { velocity: 0.69, pedal: false, staccato: true }],
  ['E3', 0.5, 1, undefined, { velocity: 0.69, pedal: false, staccato: true }],
  [['A2', 'E3', 'A4'], 0.5, [5, 2, 2], undefined, { velocity: 0.69, pedal: false, staccato: true }],
  ['A2', 0.5, 5, undefined, { velocity: 0.69, pedal: false, staccato: true }],
  // Compás 48
  [['D3', 'A3', 'D5'], 1, [5, 2, 3], undefined, { velocity: 0.76, pedal: false, staccato: true, hands: ['left', 'left', 'right'] }],
  ['D3', 0.5, 5, undefined, { velocity: 0.69, pedal: false, staccato: true }],
  ['A3', 0.5, 1, undefined, { velocity: 0.69, pedal: false, staccato: true, hands: ['left'] }],
  [['D3', 'A3'], 0.5, [5, 2], undefined, { velocity: 0.69, pedal: false, staccato: true, hands: ['left', 'left'] }],
  ['D3', 0.5, 5, undefined, { velocity: 0.69, pedal: false, staccato: true }],
  // Compás 49
  [['D3', 'A5'], 1, [5, 3], '🎺 Tema C', { velocity: 0.8, pedal: true }],
  [['F3', 'A3', 'D4'], 1, [5, 3, 1], undefined, { velocity: 0.73, pedal: false, hands: ['left', 'left', 'left'] }],
  [['F3', 'A3', 'D4', 'Bb5'], 1, [5, 3, 1, 3], undefined, { velocity: 0.73, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 50
  [['Bb2', 'A5'], 1, [4, 2], undefined, { velocity: 0.8, pedal: false }],
  [['D3', 'F3', 'Bb3', 'G5'], 1, [5, 3, 1, 1], undefined, { velocity: 0.73, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  [['D3', 'F3', 'Bb3', 'F5'], 1, [5, 3, 1, 4], undefined, { velocity: 0.73, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 51
  [['F3', 'G5'], 1, [3, 5], undefined, { velocity: 0.8, pedal: true }],
  [['A3', 'C4', 'F4'], 1, [5, 3, 1], undefined, { velocity: 0.73, pedal: false, hands: ['left', 'left', 'left'] }],
  [['A3', 'C4', 'F4', 'A5'], 1, [5, 3, 1, 3], undefined, { velocity: 0.73, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 52
  [['C3', 'E5'], 1, [4, 2], undefined, { velocity: 0.8, pedal: false }],
  [['E3', 'G3', 'C4'], 1, [5, 3, 1], undefined, { velocity: 0.73, pedal: false, hands: ['left', 'left', 'left'] }],
  [['E3', 'G3', 'C4'], 1, [5, 3, 1], undefined, { velocity: 0.73, pedal: false, hands: ['left', 'left', 'left'] }],
  // Compás 53
  [['G3', 'G5'], 1, [3, 3], undefined, { velocity: 0.8, pedal: false }],
  [['Bb3', 'D4'], 1, [5, 3], undefined, { velocity: 0.73, pedal: false, hands: ['left', 'left'] }],
  [['Bb3', 'D4', 'A5'], 1, [5, 3, 3], undefined, { velocity: 0.73, pedal: false, hands: ['left', 'left', 'right'] }],
  // Compás 54
  [['D3', 'F5'], 1, [4, 1], undefined, { velocity: 0.8, pedal: false }],
  [['F3', 'A3', 'D4', 'E5'], 1, [5, 3, 1, 4], undefined, { velocity: 0.73, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  [['F3', 'A3', 'D4', 'D5'], 1, [5, 3, 1, 3], undefined, { velocity: 0.73, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 55
  [['Bb2', 'F5'], 1, [4, 5], undefined, { velocity: 0.8, pedal: false }],
  [['D3', 'F3', 'Bb3'], 1, [5, 3, 1], undefined, { velocity: 0.73, pedal: false, hands: ['left', 'left', 'left'] }],
  [['D3', 'F3', 'Bb3', 'G5'], 1, [5, 3, 1, 3], undefined, { velocity: 0.73, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 56
  [['A2', 'E5'], 1, [4, 1], undefined, { velocity: 0.8, pedal: false }],
  [['C#3', 'E3', 'A3'], 1, [5, 3, 1], undefined, { velocity: 0.73, pedal: false, hands: ['left', 'left', 'left'] }],
  [['C#3', 'E3', 'A3'], 1, [5, 3, 1], undefined, { velocity: 0.73, pedal: false, hands: ['left', 'left', 'left'] }],
  // Compás 57
  [['D3', 'A5'], 1, [4, 3], undefined, { velocity: 0.8, pedal: true }],
  [['F3', 'A3', 'D4', 'D6'], 1, [5, 3, 1, 4], undefined, { velocity: 0.73, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  [['F3', 'A3', 'D4', 'C6'], 1, [5, 3, 1, 3], undefined, { velocity: 0.73, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 58
  [['Bb2', 'Bb5'], 1, [4, 2], undefined, { velocity: 0.8, pedal: false }],
  [['D3', 'F3', 'Bb3'], 1, [5, 3, 1], undefined, { velocity: 0.73, pedal: false, hands: ['left', 'left', 'left'] }],
  [['D3', 'F3', 'Bb3', 'A5'], 1, [5, 3, 1, 3], undefined, { velocity: 0.73, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 59
  [['F3', 'C6'], 1, [3, 5], undefined, { velocity: 0.8, pedal: true }],
  [['A3', 'C4', 'F4'], 1, [5, 3, 1], undefined, { velocity: 0.73, pedal: false, hands: ['left', 'left', 'left'] }],
  [['A3', 'C4', 'F4', 'A5'], 1, [5, 3, 1, 3], undefined, { velocity: 0.73, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 60
  [['C3', 'G5'], 1, [4, 2], undefined, { velocity: 0.8, pedal: false }],
  [['E3', 'G3', 'C4'], 1, [5, 3, 1], undefined, { velocity: 0.73, pedal: false, hands: ['left', 'left', 'left'] }],
  [['E3', 'G3', 'C4', 'E5'], 1, [5, 3, 1, 3], undefined, { velocity: 0.73, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 61
  [['G3', 'Bb5'], 1, [3, 4], undefined, { velocity: 0.8, pedal: false }],
  [['Bb3', 'D4', 'A5'], 1, [5, 3, 3], undefined, { velocity: 0.73, pedal: false, hands: ['left', 'left', 'right'] }],
  [['Bb3', 'D4', 'G5'], 1, [5, 3, 2], undefined, { velocity: 0.73, pedal: false, hands: ['left', 'left', 'right'] }],
  // Compás 62
  [['Bb2', 'F5'], 1, [4, 1], undefined, { velocity: 0.8, pedal: false }],
  [['D3', 'F3', 'Bb3', 'G5'], 1, [5, 3, 1, 2], undefined, { velocity: 0.73, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  [['D3', 'F3', 'Bb3', 'A5'], 1, [5, 3, 1, 3], undefined, { velocity: 0.73, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 63
  [['A2', 'A5'], 1, [4, 3], undefined, { velocity: 0.8, pedal: false }],
  [['C#3', 'E3', 'A3'], 1, [5, 3, 1], undefined, { velocity: 0.73, pedal: false, hands: ['left', 'left', 'left'] }],
  [['C#3', 'E3', 'A3', 'C#5'], 1, [5, 3, 1, 3], undefined, { velocity: 0.73, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 64
  [['D3', 'D5'], 1, [4, 4], undefined, { velocity: 0.8, pedal: true }],
  [['F3', 'A3', 'D4'], 1, [5, 3, 1], undefined, { velocity: 0.73, pedal: false, hands: ['left', 'left', 'left'] }],
  [['F3', 'A3', 'D4'], 1, [5, 3, 1], undefined, { velocity: 0.73, pedal: false, hands: ['left', 'left', 'left'] }],
  // Compás 65
  [['G3', 'G5'], 0.5, [4, 3], '⛈️ Tormenta', { velocity: 0.66, pedal: false, staccato: true }],
  ['A5', 0.5, 4, undefined, { velocity: 0.59 }],
  [['Bb3', 'D4', 'Bb5'], 0.5, [5, 3, 5], undefined, { velocity: 0.59, pedal: false, staccato: true, hands: ['left', 'left', 'right'] }],
  ['A5', 0.5, 4, undefined, { velocity: 0.59 }],
  [['Bb3', 'D4', 'G5'], 0.5, [5, 3, 3], undefined, { velocity: 0.59, pedal: false, staccato: true, hands: ['left', 'left', 'right'] }],
  ['F5', 0.5, 2, undefined, { velocity: 0.59 }],
  // Compás 66
  [['G3', 'G5'], 0.5, [3, 3], undefined, { velocity: 0.68, pedal: false, staccato: true }],
  ['Bb5', 0.5, 5, undefined, { velocity: 0.61 }],
  [['Bb3', 'D4', 'D6'], 0.5, [5, 3, 1], undefined, { velocity: 0.61, pedal: false, staccato: true, hands: ['left', 'left', 'right'] }],
  ['Bb5', 0.5, 5, undefined, { velocity: 0.61 }],
  [['Bb3', 'D4', 'G5'], 1, [5, 3, 3], undefined, { velocity: 0.61, pedal: false, staccato: true, hands: ['left', 'left', 'right'] }],
  // Compás 67
  [['F3', 'F5'], 0.5, [4, 2], undefined, { velocity: 0.7, pedal: false, staccato: true }],
  ['G5', 0.5, 3, undefined, { velocity: 0.63 }],
  [['Ab3', 'C4', 'F4', 'Ab5'], 0.5, [5, 3, 1, 4], undefined, { velocity: 0.63, pedal: false, staccato: true, hands: ['left', 'left', 'left', 'right'] }],
  ['G5', 0.5, 3, undefined, { velocity: 0.63 }],
  [['Ab3', 'C4', 'F4', 'F5'], 0.5, [5, 3, 1, 2], undefined, { velocity: 0.63, pedal: false, staccato: true, hands: ['left', 'left', 'left', 'right'] }],
  ['Eb5', 0.5, 1, undefined, { velocity: 0.63 }],
  // Compás 68
  [['F3', 'F5'], 0.5, [3, 2], undefined, { velocity: 0.71, pedal: false, staccato: true }],
  ['Ab5', 0.5, 4, undefined, { velocity: 0.64 }],
  [['Ab3', 'C4', 'F4', 'C6'], 0.5, [5, 3, 1, 5], undefined, { velocity: 0.64, pedal: false, staccato: true, hands: ['left', 'left', 'left', 'right'] }],
  ['Ab5', 0.5, 3, undefined, { velocity: 0.64 }],
  [['Ab3', 'C4', 'F4', 'F5'], 1, [5, 3, 1, 1], undefined, { velocity: 0.64, pedal: false, staccato: true, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 69
  [['E3', 'E5'], 0.5, [4, 4], undefined, { velocity: 0.73, pedal: false, staccato: true }],
  ['F#5', 0.5, 5, undefined, { velocity: 0.66 }],
  [['G3', 'B3', 'E4', 'G5'], 0.5, [5, 3, 1, 2], undefined, { velocity: 0.66, pedal: false, staccato: true, hands: ['left', 'left', 'left', 'right'] }],
  ['A5', 0.5, 3, undefined, { velocity: 0.66 }],
  [['G3', 'B3', 'E4', 'B5'], 0.5, [5, 3, 1, 4], undefined, { velocity: 0.66, pedal: false, staccato: true, hands: ['left', 'left', 'left', 'right'] }],
  ['G5', 0.5, 2, undefined, { velocity: 0.66 }],
  // Compás 70
  [['E3', 'E5'], 0.5, [3, 1], undefined, { velocity: 0.75, pedal: false, staccato: true }],
  ['G5', 0.5, 3, undefined, { velocity: 0.68 }],
  [['G3', 'B3', 'E4', 'B5'], 0.5, [5, 3, 1, 5], undefined, { velocity: 0.68, pedal: false, staccato: true, hands: ['left', 'left', 'left', 'right'] }],
  ['E6', 0.5, 1, undefined, { velocity: 0.68 }],
  [['G3', 'B3', 'E4', 'B5'], 1, [5, 3, 1, 5], undefined, { velocity: 0.68, pedal: false, staccato: true, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 71
  [['A2', 'A5'], 1, [4, 4], undefined, { velocity: 0.77, pedal: false, staccato: true }],
  [['C#3', 'E3', 'A3', 'G5'], 1, [5, 3, 1, 3], undefined, { velocity: 0.7, pedal: false, staccato: true, hands: ['left', 'left', 'left', 'right'] }],
  [['C#3', 'E3', 'A3', 'F5'], 1, [5, 3, 1, 2], undefined, { velocity: 0.7, pedal: false, staccato: true, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 72
  [['A2', 'E5'], 1, [4, 1], undefined, { velocity: 0.79, pedal: false, staccato: true }],
  [['C#3', 'E3', 'A3', 'C#5'], 1, [5, 3, 1, 5], undefined, { velocity: 0.72, pedal: false, staccato: true, hands: ['left', 'left', 'left', 'right'] }],
  [['C#3', 'E3', 'A3', 'E5'], 1, [5, 3, 1, 1], undefined, { velocity: 0.72, pedal: false, staccato: true, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 73
  [['Bb2', 'F5'], 1, [4, 2], undefined, { velocity: 0.8, pedal: false, staccato: true }],
  [['D3', 'F3', 'Bb3', 'D5'], 1, [5, 3, 1, 1], undefined, { velocity: 0.73, pedal: false, staccato: true, hands: ['left', 'left', 'left', 'right'] }],
  [['D3', 'F3', 'Bb3', 'F5'], 1, [5, 3, 1, 3], undefined, { velocity: 0.73, pedal: false, staccato: true, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 74
  [['C3', 'G5'], 1, [3, 4], undefined, { velocity: 0.82, pedal: false, staccato: true }],
  [['E3', 'G3', 'C4', 'E5'], 1, [5, 3, 1, 2], undefined, { velocity: 0.75, pedal: false, staccato: true, hands: ['left', 'left', 'left', 'right'] }],
  [['E3', 'G3', 'C4', 'G5'], 1, [5, 3, 1, 4], undefined, { velocity: 0.75, pedal: false, staccato: true, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 75
  [['D3', 'A5'], 1, [3, 5], undefined, { velocity: 0.84, pedal: false, staccato: true }],
  [['F3', 'A3', 'D4', 'F5'], 1, [5, 3, 1, 3], undefined, { velocity: 0.77, pedal: false, staccato: true, hands: ['left', 'left', 'left', 'right'] }],
  [['F3', 'A3', 'D4', 'A5'], 1, [5, 3, 1, 5], undefined, { velocity: 0.77, pedal: false, staccato: true, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 76
  [['G3', 'Bb5'], 1, [4, 2], undefined, { velocity: 0.86, pedal: false, staccato: true }],
  [['Bb3', 'D4', 'G5'], 1, [5, 3, 1], undefined, { velocity: 0.79, pedal: false, staccato: true, hands: ['left', 'left', 'right'] }],
  [['Bb3', 'D4', 'Bb5'], 1, [5, 3, 3], undefined, { velocity: 0.79, pedal: false, staccato: true, hands: ['left', 'left', 'right'] }],
  // Compás 77
  [['A2', 'C#6'], 1, [4, 5], undefined, { velocity: 0.88, pedal: false, staccato: true }],
  [['C#3', 'E3', 'A3', 'A5'], 1, [5, 3, 1, 3], undefined, { velocity: 0.81, pedal: false, staccato: true, hands: ['left', 'left', 'left', 'right'] }],
  [['C#3', 'E3', 'A3', 'E5'], 1, [5, 3, 1, 2], undefined, { velocity: 0.81, pedal: false, staccato: true, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 78
  [['A2', 'A5'], 1, [4, 5], undefined, { velocity: 0.89, pedal: false, staccato: true }],
  [['C#3', 'E3', 'A3', 'G5'], 1, [5, 3, 1, 4], undefined, { velocity: 0.82, pedal: false, staccato: true, hands: ['left', 'left', 'left', 'right'] }],
  [['C#3', 'E3', 'A3', 'E5'], 1, [5, 3, 1, 2], undefined, { velocity: 0.82, pedal: false, staccato: true, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 79
  [['A2', 'C#5'], 1, [4, 1], undefined, { velocity: 0.91, pedal: false, staccato: true }],
  [['C#3', 'E3', 'A3', 'E5'], 1, [5, 3, 1, 3], undefined, { velocity: 0.84, pedal: false, staccato: true, hands: ['left', 'left', 'left', 'right'] }],
  [['C#3', 'E3', 'A3', 'A5'], 1, [5, 3, 1, 4], undefined, { velocity: 0.84, pedal: false, staccato: true, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 80
  [['A2', 'A5'], 1, [4, 4], undefined, { velocity: 0.93, pedal: false, staccato: true }],
  [['C#3', 'E3', 'A3'], 1, [5, 3, 1], undefined, { velocity: 0.86, pedal: false, staccato: true, hands: ['left', 'left', 'left'] }],
  [['C#3', 'E3', 'A3', 'A4'], 0.5, [5, 3, 1, 2], undefined, { velocity: 0.86, pedal: false, staccato: true, hands: ['left', 'left', 'left', 'right'] }],
  ['C5', 0.5, 4, undefined, { velocity: 0.86 }],
  // Compás 81
  [['D3', 'D4', 'D5'], 1, [5, 1, 5], 'Zar-', { velocity: 0.86, pedal: false, hands: ['left', 'left', 'right'] }],
  [['F3', 'A3', 'D4', 'D5'], 0.5, [5, 3, 1, 5], 'pa', { velocity: 0.79, pedal: false, staccato: true, hands: ['left', 'left', 'left', 'right'] }],
  ['A3', 0.5, 3, undefined, { velocity: 0.79, pedal: false, staccato: true, hands: ['left'] }],
  [['D3', 'D4', 'D5'], 0.5, [5, 1, 3], 'el', { velocity: 0.79, pedal: false, staccato: true, hands: ['left', 'left', 'right'] }],
  [['F3', 'A3', 'D4', 'E5'], 0.5, [5, 3, 1, 4], 'bar-', { velocity: 0.79, pedal: false, staccato: true, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 82
  [['Bb2', 'Bb3', 'F5'], 1, [5, 1, 5], 'co', { velocity: 0.86, pedal: false, hands: ['left', 'left', 'right'] }],
  [['D3', 'F3', 'Bb3', 'F5'], 0.5, [5, 3, 1, 5], 'con', { velocity: 0.79, pedal: false, staccato: true, hands: ['left', 'left', 'left', 'right'] }],
  ['F3', 0.5, 3, undefined, { velocity: 0.79, pedal: false, staccato: true }],
  [['Bb2', 'Bb3', 'F5'], 0.5, [5, 1, 3], 'el', { velocity: 0.79, pedal: false, staccato: true, hands: ['left', 'left', 'right'] }],
  [['D3', 'F3', 'Bb3', 'G5'], 0.5, [5, 3, 1, 4], 'vien-', { velocity: 0.79, pedal: false, staccato: true, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 83
  [['C3', 'C4', 'E5'], 1, [5, 1, 2], 'to a', { velocity: 0.86, pedal: false, hands: ['left', 'left', 'right'] }],
  [['E3', 'G3', 'C4', 'E5'], 0.5, [5, 3, 1, 2], 'to-', { velocity: 0.79, pedal: false, staccato: true, hands: ['left', 'left', 'left', 'right'] }],
  ['G3', 0.5, 3, undefined, { velocity: 0.79, pedal: false, staccato: true }],
  [['C3', 'C4', 'D5'], 0.5, [5, 1, 3], 'da', { velocity: 0.79, pedal: false, staccato: true, hands: ['left', 'left', 'right'] }],
  [['E3', 'G3', 'C4', 'C5'], 0.5, [5, 3, 1, 2], 've-', { velocity: 0.79, pedal: false, staccato: true, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 84
  [['D3', 'D4', 'D5'], 1, [5, 1, 3], 'la!', { velocity: 0.86, pedal: false, hands: ['left', 'left', 'right'] }],
  [['F3', 'A3', 'D4'], 0.5, [5, 3, 1], undefined, { velocity: 0.79, pedal: false, staccato: true, hands: ['left', 'left', 'left'] }],
  ['A3', 0.5, 3, undefined, { velocity: 0.79, pedal: false, staccato: true, hands: ['left'] }],
  [['D3', 'D4', 'A4'], 0.5, [5, 1, 2], '¡A', { velocity: 0.79, pedal: false, staccato: true, hands: ['left', 'left', 'right'] }],
  [['F3', 'A3', 'D4', 'C5'], 0.5, [5, 3, 1, 4], 'bor-', { velocity: 0.79, pedal: false, staccato: true, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 85
  [['D3', 'D4', 'D5'], 1, [5, 1, 5], 'do', { velocity: 0.86, pedal: false, hands: ['left', 'left', 'right'] }],
  [['F3', 'A3', 'D4', 'D5'], 0.5, [5, 3, 1, 5], 'ya', { velocity: 0.79, pedal: false, staccato: true, hands: ['left', 'left', 'left', 'right'] }],
  ['A3', 0.5, 3, undefined, { velocity: 0.79, pedal: false, staccato: true, hands: ['left'] }],
  [['D3', 'D4', 'D5'], 0.5, [5, 1, 3], 'sin', { velocity: 0.79, pedal: false, staccato: true, hands: ['left', 'left', 'right'] }],
  [['F3', 'A3', 'D4', 'F5'], 0.5, [5, 3, 1, 5], 'mie-', { velocity: 0.79, pedal: false, staccato: true, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 86
  [['G3', 'G4', 'G5'], 1, [5, 1, 2], 'do', { velocity: 0.86, pedal: false, hands: ['left', 'left', 'right'] }],
  [['Bb3', 'D4', 'G5'], 0.5, [5, 3, 2], 'por', { velocity: 0.79, pedal: false, staccato: true, hands: ['left', 'left', 'right'] }],
  ['D4', 0.5, 3, undefined, { velocity: 0.79, pedal: false, staccato: true, hands: ['left'] }],
  [['G3', 'G4', 'G5'], 0.5, [5, 1, 3], 'el', { velocity: 0.79, pedal: false, staccato: true, hands: ['left', 'left', 'right'] }],
  [['Bb3', 'D4', 'A5'], 0.5, [5, 3, 4], 'mar', { velocity: 0.79, pedal: false, staccato: true, hands: ['left', 'left', 'right'] }],
  // Compás 87
  [['Bb2', 'Bb3', 'Bb5'], 1, [5, 1, 5], 'rum-', { velocity: 0.86, pedal: false, hands: ['left', 'left', 'right'] }],
  [['D3', 'F3', 'Bb3', 'Bb5'], 0.5, [5, 3, 1, 5], 'bo al', { velocity: 0.79, pedal: false, staccato: true, hands: ['left', 'left', 'left', 'right'] }],
  ['F3', 0.5, 3, undefined, { velocity: 0.79, pedal: false, staccato: true }],
  [['Bb2', 'Bb3', 'A5'], 0.5, [5, 1, 3], 'te-', { velocity: 0.79, pedal: false, staccato: true, hands: ['left', 'left', 'right'] }],
  [['D3', 'F3', 'Bb3', 'G5'], 0.5, [5, 3, 1, 2], 'so-', { velocity: 0.79, pedal: false, staccato: true, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 88
  [['A2', 'A3', 'A5'], 1, [5, 1, 3], 'ro', { velocity: 0.86, pedal: false, hands: ['left', 'left', 'right'] }],
  [['C#3', 'E3', 'A3', 'D5'], 0.5, [5, 3, 1, 2], '¡Hey!', { velocity: 0.79, pedal: false, staccato: true, hands: ['left', 'left', 'left', 'right'] }],
  ['E3', 0.5, 3, undefined, { velocity: 0.79, pedal: false, staccato: true }],
  [['A2', 'A3', 'A4'], 0.5, [5, 1, 2], undefined, { velocity: 0.79, pedal: false, staccato: true, hands: ['left', 'left', 'right'] }],
  [['C#3', 'E3', 'A3', 'C5'], 0.5, [5, 3, 1, 4], undefined, { velocity: 0.79, pedal: false, staccato: true, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 89
  [['D3', 'D4', 'D5'], 1, [5, 1, 5], undefined, { velocity: 0.86, pedal: false, hands: ['left', 'left', 'right'] }],
  [['F3', 'A3', 'D4', 'D5'], 0.5, [5, 3, 1, 5], undefined, { velocity: 0.79, pedal: false, staccato: true, hands: ['left', 'left', 'left', 'right'] }],
  ['A3', 0.5, 3, undefined, { velocity: 0.79, pedal: false, staccato: true, hands: ['left'] }],
  [['D3', 'D4', 'D5'], 0.5, [5, 1, 3], undefined, { velocity: 0.79, pedal: false, staccato: true, hands: ['left', 'left', 'right'] }],
  [['F3', 'A3', 'D4', 'E5'], 0.5, [5, 3, 1, 4], undefined, { velocity: 0.79, pedal: false, staccato: true, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 90
  [['Bb2', 'Bb3', 'F5'], 1, [5, 1, 5], undefined, { velocity: 0.86, pedal: false, hands: ['left', 'left', 'right'] }],
  [['D3', 'F3', 'Bb3', 'F5'], 0.5, [5, 3, 1, 5], undefined, { velocity: 0.79, pedal: false, staccato: true, hands: ['left', 'left', 'left', 'right'] }],
  ['F3', 0.5, 3, undefined, { velocity: 0.79, pedal: false, staccato: true }],
  [['Bb2', 'Bb3', 'F5'], 0.5, [5, 1, 3], undefined, { velocity: 0.79, pedal: false, staccato: true, hands: ['left', 'left', 'right'] }],
  [['D3', 'F3', 'Bb3', 'G5'], 0.5, [5, 3, 1, 4], undefined, { velocity: 0.79, pedal: false, staccato: true, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 91
  [['C3', 'C4', 'E5'], 1, [5, 1, 2], undefined, { velocity: 0.86, pedal: false, hands: ['left', 'left', 'right'] }],
  [['E3', 'G3', 'C4', 'E5'], 0.5, [5, 3, 1, 2], undefined, { velocity: 0.79, pedal: false, staccato: true, hands: ['left', 'left', 'left', 'right'] }],
  ['G3', 0.5, 3, undefined, { velocity: 0.79, pedal: false, staccato: true }],
  [['C3', 'C4', 'D5'], 0.5, [5, 1, 3], undefined, { velocity: 0.79, pedal: false, staccato: true, hands: ['left', 'left', 'right'] }],
  [['E3', 'G3', 'C4', 'C5'], 0.5, [5, 3, 1, 2], undefined, { velocity: 0.79, pedal: false, staccato: true, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 92
  [['D3', 'D4', 'D5'], 1, [5, 1, 3], undefined, { velocity: 0.86, pedal: false, hands: ['left', 'left', 'right'] }],
  [['F3', 'A3', 'D4'], 0.5, [5, 3, 1], undefined, { velocity: 0.79, pedal: false, staccato: true, hands: ['left', 'left', 'left'] }],
  ['A3', 0.5, 3, undefined, { velocity: 0.79, pedal: false, staccato: true, hands: ['left'] }],
  [['D3', 'D4', 'D5'], 0.5, [5, 1, 3], undefined, { velocity: 0.79, pedal: false, staccato: true, hands: ['left', 'left', 'right'] }],
  [['F3', 'A3', 'D4', 'E5'], 0.5, [5, 3, 1, 4], undefined, { velocity: 0.79, pedal: false, staccato: true, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 93
  [['F3', 'F4', 'F5'], 1, [5, 1, 5], undefined, { velocity: 0.86, pedal: false, hands: ['left', 'left', 'right'] }],
  [['A3', 'C4', 'F4', 'F5'], 0.5, [5, 3, 1, 5], undefined, { velocity: 0.79, pedal: false, staccato: true, hands: ['left', 'left', 'left', 'right'] }],
  ['C4', 0.5, 3, undefined, { velocity: 0.79, pedal: false, staccato: true, hands: ['left'] }],
  [['F3', 'F4', 'G5'], 0.5, [5, 1, 3], undefined, { velocity: 0.79, pedal: false, staccato: true, hands: ['left', 'left', 'right'] }],
  [['A3', 'C4', 'F4', 'A5'], 0.5, [5, 3, 1, 4], undefined, { velocity: 0.79, pedal: false, staccato: true, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 94
  [['G3', 'G4', 'Bb5'], 1, [5, 1, 5], undefined, { velocity: 0.86, pedal: false, hands: ['left', 'left', 'right'] }],
  [['Bb3', 'D4', 'A5'], 0.5, [5, 3, 4], undefined, { velocity: 0.79, pedal: false, staccato: true, hands: ['left', 'left', 'right'] }],
  ['D4', 0.5, 3, undefined, { velocity: 0.79, pedal: false, staccato: true, hands: ['left'] }],
  [['G3', 'G4', 'G5'], 0.5, [5, 1, 3], undefined, { velocity: 0.79, pedal: false, staccato: true, hands: ['left', 'left', 'right'] }],
  [['Bb3', 'D4', 'F5'], 0.5, [5, 3, 2], undefined, { velocity: 0.79, pedal: false, staccato: true, hands: ['left', 'left', 'right'] }],
  // Compás 95
  [['C3', 'C4', 'E5'], 1, [5, 1, 1], undefined, { velocity: 0.86, pedal: false, hands: ['left', 'left', 'right'] }],
  [['E3', 'G3', 'C4', 'D5'], 0.5, [5, 3, 1, 4], undefined, { velocity: 0.79, pedal: false, staccato: true, hands: ['left', 'left', 'left', 'right'] }],
  ['G3', 0.5, 3, undefined, { velocity: 0.79, pedal: false, staccato: true }],
  [['C3', 'C4', 'E5'], 0.5, [5, 1, 3], undefined, { velocity: 0.79, pedal: false, staccato: true, hands: ['left', 'left', 'right'] }],
  [['E3', 'G3', 'C4', 'C5'], 0.5, [5, 3, 1, 1], undefined, { velocity: 0.79, pedal: false, staccato: true, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 96
  [['D3', 'D4', 'D5'], 1, [5, 1, 2], undefined, { velocity: 0.86, pedal: false, hands: ['left', 'left', 'right'] }],
  [['F3', 'A3', 'D4'], 0.5, [5, 3, 1], undefined, { velocity: 0.79, pedal: false, staccato: true, hands: ['left', 'left', 'left'] }],
  ['A3', 0.5, 3, undefined, { velocity: 0.79, pedal: false, staccato: true, hands: ['left'] }],
  [['D3', 'D4', 'A4'], 0.5, [5, 1, 2], undefined, { velocity: 0.79, pedal: false, staccato: true, hands: ['left', 'left', 'right'] }],
  [['F3', 'A3', 'D4', 'C5'], 0.5, [5, 3, 1, 4], undefined, { velocity: 0.79, pedal: false, staccato: true, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 97 (Final)
  [['D3', 'D4', 'D5'], 1, [5, 1, 5], '💥 Final', { velocity: 0.88, pedal: false, hands: ['left', 'left', 'right'] }],
  [['F3', 'A3', 'D4', 'F5'], 0.5, [5, 3, 1, 1], undefined, { velocity: 0.81, pedal: false, staccato: true, hands: ['left', 'left', 'left', 'right'] }],
  ['A3', 0.5, 3, undefined, { velocity: 0.81, pedal: false, staccato: true, hands: ['left'] }],
  [['D3', 'D4', 'A5'], 0.5, [5, 1, 3], undefined, { velocity: 0.81, pedal: false, staccato: true, hands: ['left', 'left', 'right'] }],
  [['F3', 'A3', 'D4'], 0.5, [5, 3, 1], undefined, { velocity: 0.81, pedal: false, staccato: true, hands: ['left', 'left', 'left'] }],
  // Compás 98 (Final)
  [['Bb2', 'Bb3', 'Bb5'], 1, [5, 1, 3], undefined, { velocity: 0.88, pedal: false, hands: ['left', 'left', 'right'] }],
  [['D3', 'F3', 'Bb3', 'A5'], 0.5, [5, 3, 1, 2], undefined, { velocity: 0.81, pedal: false, staccato: true, hands: ['left', 'left', 'left', 'right'] }],
  ['F3', 0.5, 3, undefined, { velocity: 0.81, pedal: false, staccato: true }],
  [['Bb2', 'Bb3', 'G5'], 0.5, [5, 1, 3], undefined, { velocity: 0.81, pedal: false, staccato: true, hands: ['left', 'left', 'right'] }],
  [['D3', 'F3', 'Bb3'], 0.5, [5, 3, 1], undefined, { velocity: 0.81, pedal: false, staccato: true, hands: ['left', 'left', 'left'] }],
  // Compás 99 (Final)
  [['C3', 'C4', 'C6'], 1, [5, 1, 3], undefined, { velocity: 0.88, pedal: false, hands: ['left', 'left', 'right'] }],
  [['E3', 'G3', 'C4', 'G5'], 0.5, [5, 3, 1, 2], undefined, { velocity: 0.81, pedal: false, staccato: true, hands: ['left', 'left', 'left', 'right'] }],
  ['G3', 0.5, 3, undefined, { velocity: 0.81, pedal: false, staccato: true }],
  [['C3', 'C4', 'E5'], 0.5, [5, 1, 3], undefined, { velocity: 0.81, pedal: false, staccato: true, hands: ['left', 'left', 'right'] }],
  [['E3', 'G3', 'C4'], 0.5, [5, 3, 1], undefined, { velocity: 0.81, pedal: false, staccato: true, hands: ['left', 'left', 'left'] }],
  // Compás 100 (Final)
  [['D3', 'D4', 'A5'], 1, [5, 1, 3], undefined, { velocity: 0.88, pedal: false, hands: ['left', 'left', 'right'] }],
  [['F3', 'A3', 'D4'], 0.5, [5, 3, 1], undefined, { velocity: 0.81, pedal: false, staccato: true, hands: ['left', 'left', 'left'] }],
  ['A3', 0.5, 3, undefined, { velocity: 0.81, pedal: false, staccato: true, hands: ['left'] }],
  [['D3', 'D4', 'D5'], 0.5, [5, 1, 3], undefined, { velocity: 0.81, pedal: false, staccato: true, hands: ['left', 'left', 'right'] }],
  [['F3', 'A3', 'D4'], 0.5, [5, 3, 1], undefined, { velocity: 0.81, pedal: false, staccato: true, hands: ['left', 'left', 'left'] }],
  // Compás 101 (Final)
  [['Bb2', 'Bb3', 'Bb5'], 1, [5, 1, 3], undefined, { velocity: 0.88, pedal: false, hands: ['left', 'left', 'right'] }],
  [['D3', 'F3', 'Bb3', 'F5'], 0.5, [5, 3, 1, 2], undefined, { velocity: 0.81, pedal: false, staccato: true, hands: ['left', 'left', 'left', 'right'] }],
  ['F3', 0.5, 3, undefined, { velocity: 0.81, pedal: false, staccato: true }],
  [['Bb2', 'Bb3', 'D5'], 0.5, [5, 1, 3], undefined, { velocity: 0.81, pedal: false, staccato: true, hands: ['left', 'left', 'right'] }],
  [['D3', 'F3', 'Bb3'], 0.5, [5, 3, 1], undefined, { velocity: 0.81, pedal: false, staccato: true, hands: ['left', 'left', 'left'] }],
  // Compás 102 (Final)
  [['G3', 'G4', 'G5'], 1, [5, 1, 3], undefined, { velocity: 0.88, pedal: false, hands: ['left', 'left', 'right'] }],
  [['Bb3', 'D4', 'Bb5'], 0.5, [5, 3, 5], undefined, { velocity: 0.81, pedal: false, staccato: true, hands: ['left', 'left', 'right'] }],
  ['D4', 0.5, 3, undefined, { velocity: 0.81, pedal: false, staccato: true, hands: ['left'] }],
  [['G3', 'G4', 'D6'], 0.5, [5, 1, 3], undefined, { velocity: 0.81, pedal: false, staccato: true, hands: ['left', 'left', 'right'] }],
  [['Bb3', 'D4'], 0.5, [5, 3], undefined, { velocity: 0.81, pedal: false, staccato: true, hands: ['left', 'left'] }],
  // Compás 103 (Final)
  [['A2', 'A3', 'C#6'], 1, [5, 1, 3], undefined, { velocity: 0.88, pedal: false, hands: ['left', 'left', 'right'] }],
  [['C#3', 'E3', 'A3', 'A5'], 0.5, [5, 3, 1, 1], undefined, { velocity: 0.81, pedal: false, staccato: true, hands: ['left', 'left', 'left', 'right'] }],
  ['E3', 0.5, 3, undefined, { velocity: 0.81, pedal: false, staccato: true }],
  [['A2', 'A3', 'E5'], 0.5, [5, 1, 3], undefined, { velocity: 0.81, pedal: false, staccato: true, hands: ['left', 'left', 'right'] }],
  [['C#3', 'E3', 'A3'], 0.5, [5, 3, 1], undefined, { velocity: 0.81, pedal: false, staccato: true, hands: ['left', 'left', 'left'] }],
  // Compás 104 (Final)
  [['D3', 'D4', 'D6'], 1, [5, 1, 3], undefined, { velocity: 0.88, pedal: false, hands: ['left', 'left', 'right'] }],
  [['F3', 'A3', 'D4'], 0.5, [5, 3, 1], undefined, { velocity: 0.81, pedal: false, staccato: true, hands: ['left', 'left', 'left'] }],
  ['A3', 0.5, 3, undefined, { velocity: 0.81, pedal: false, staccato: true, hands: ['left'] }],
  [['D3', 'D4', 'A5'], 0.5, [5, 1, 3], undefined, { velocity: 0.81, pedal: false, staccato: true, hands: ['left', 'left', 'right'] }],
  [['F3', 'A3', 'D4'], 0.5, [5, 3, 1], undefined, { velocity: 0.81, pedal: false, staccato: true, hands: ['left', 'left', 'left'] }],
  // Compás 105 (Final)
  [['Bb2', 'Bb3', 'Bb5'], 1, [5, 1, 3], undefined, { velocity: 0.88, pedal: false, hands: ['left', 'left', 'right'] }],
  [['D3', 'F3', 'Bb3', 'D6'], 0.5, [5, 3, 1, 5], undefined, { velocity: 0.81, pedal: false, staccato: true, hands: ['left', 'left', 'left', 'right'] }],
  ['F3', 0.5, 3, undefined, { velocity: 0.81, pedal: false, staccato: true }],
  [['Bb2', 'Bb3', 'Bb5'], 0.5, [5, 1, 3], undefined, { velocity: 0.81, pedal: false, staccato: true, hands: ['left', 'left', 'right'] }],
  [['D3', 'F3', 'Bb3'], 0.5, [5, 3, 1], undefined, { velocity: 0.81, pedal: false, staccato: true, hands: ['left', 'left', 'left'] }],
  // Compás 106 (Final)
  [['C3', 'C4', 'C6'], 1, [5, 1, 3], undefined, { velocity: 0.88, pedal: false, hands: ['left', 'left', 'right'] }],
  [['E3', 'G3', 'C4', 'G5'], 0.5, [5, 3, 1, 2], undefined, { velocity: 0.81, pedal: false, staccato: true, hands: ['left', 'left', 'left', 'right'] }],
  ['G3', 0.5, 3, undefined, { velocity: 0.81, pedal: false, staccato: true }],
  [['C3', 'C4', 'E5'], 0.5, [5, 1, 3], undefined, { velocity: 0.81, pedal: false, staccato: true, hands: ['left', 'left', 'right'] }],
  [['E3', 'G3', 'C4'], 0.5, [5, 3, 1], undefined, { velocity: 0.81, pedal: false, staccato: true, hands: ['left', 'left', 'left'] }],
  // Compás 107 (Final)
  [['A2', 'A3', 'A5'], 1, [5, 1, 3], undefined, { velocity: 0.88, pedal: false, hands: ['left', 'left', 'right'] }],
  [['C#3', 'E3', 'A3', 'C#6'], 0.5, [5, 3, 1, 5], undefined, { velocity: 0.81, pedal: false, staccato: true, hands: ['left', 'left', 'left', 'right'] }],
  ['E3', 0.5, 3, undefined, { velocity: 0.81, pedal: false, staccato: true }],
  [['A2', 'A3', 'E6'], 0.5, [5, 1, 3], undefined, { velocity: 0.81, pedal: false, staccato: true, hands: ['left', 'left', 'right'] }],
  [['C#3', 'E3', 'A3'], 0.5, [5, 3, 1], undefined, { velocity: 0.81, pedal: false, staccato: true, hands: ['left', 'left', 'left'] }],
  // Compás 108 (Final)
  [['D3', 'A3', 'D6'], 2, [5, 2, 3], '🏴‍☠️', { velocity: 0.88, pedal: true, hands: ['left', 'left', 'right'] }],
];

export const PIRATAS_DEL_CARIBE_HARD_ITEMS: SongStepInput[] = [
  // Anacrusa (1 tiempo)
  ['A4', 0.5, 2, '¡Al', { velocity: 0.68, pedal: false, staccato: true }],
  ['C5', 0.5, 4, 'mar!', { velocity: 0.68, pedal: false, staccato: true }],
  // Compás 1 (Intro)
  [['D2', 'A2', 'D4'], 1, [5, 2, 1], undefined, { velocity: 0.54, pedal: false, staccato: true }],
  [['D2', 'D4'], 0.5, [5, 1], undefined, { velocity: 0.47, pedal: false, staccato: true }],
  [['A2', 'D4'], 0.5, [1, 1], undefined, { velocity: 0.47, pedal: false, staccato: true }],
  [['D2', 'A2', 'D4'], 0.5, [5, 2, 1], undefined, { velocity: 0.47, pedal: false, staccato: true }],
  ['D2', 0.5, 5, undefined, { velocity: 0.47, pedal: false, staccato: true }],
  // Compás 2 (Intro)
  [['D2', 'A2', 'D4'], 1, [5, 2, 2], undefined, { velocity: 0.57, pedal: false, staccato: true }],
  [['D2', 'D4'], 0.5, [5, 2], undefined, { velocity: 0.49, pedal: false, staccato: true }],
  [['A2', 'D4'], 0.5, [1, 2], undefined, { velocity: 0.49, pedal: false, staccato: true }],
  [['D2', 'A2', 'D4'], 0.5, [5, 2, 2], undefined, { velocity: 0.49, pedal: false, staccato: true }],
  ['D2', 0.5, 5, undefined, { velocity: 0.49, pedal: false, staccato: true }],
  // Compás 3 (Intro)
  [['Bb1', 'F2', 'Bb4'], 1, [5, 2, 2], undefined, { velocity: 0.59, pedal: false, staccato: true }],
  [['Bb1', 'Bb4'], 0.5, [5, 2], undefined, { velocity: 0.52, pedal: false, staccato: true }],
  [['F2', 'Bb4'], 0.5, [1, 2], undefined, { velocity: 0.52, pedal: false, staccato: true }],
  [['Bb1', 'F2', 'Bb4'], 0.5, [5, 2, 2], undefined, { velocity: 0.52, pedal: false, staccato: true }],
  ['Bb1', 0.5, 5, undefined, { velocity: 0.52, pedal: false, staccato: true }],
  // Compás 4 (Intro)
  [['Bb1', 'F2', 'Bb4'], 1, [5, 2, 2], undefined, { velocity: 0.61, pedal: false, staccato: true }],
  [['Bb1', 'Bb4'], 0.5, [5, 2], undefined, { velocity: 0.54, pedal: false, staccato: true }],
  [['F2', 'Bb4'], 0.5, [1, 2], undefined, { velocity: 0.54, pedal: false, staccato: true }],
  [['Bb1', 'F2', 'Bb4'], 0.5, [5, 2, 2], undefined, { velocity: 0.54, pedal: false, staccato: true }],
  ['Bb1', 0.5, 5, undefined, { velocity: 0.54, pedal: false, staccato: true }],
  // Compás 5 (Intro)
  [['C2', 'G2', 'C5'], 1, [5, 2, 3], undefined, { velocity: 0.64, pedal: false, staccato: true }],
  [['C2', 'C5'], 0.5, [5, 3], undefined, { velocity: 0.57, pedal: false, staccato: true }],
  [['G2', 'C5'], 0.5, [1, 3], undefined, { velocity: 0.57, pedal: false, staccato: true }],
  [['C2', 'G2', 'C5'], 0.5, [5, 2, 3], undefined, { velocity: 0.57, pedal: false, staccato: true }],
  ['C2', 0.5, 5, undefined, { velocity: 0.57, pedal: false, staccato: true }],
  // Compás 6 (Intro)
  [['C2', 'G2', 'C5'], 1, [5, 2, 3], undefined, { velocity: 0.67, pedal: false, staccato: true }],
  [['C2', 'C5'], 0.5, [5, 3], undefined, { velocity: 0.59, pedal: false, staccato: true }],
  [['G2', 'C5'], 0.5, [1, 3], undefined, { velocity: 0.59, pedal: false, staccato: true }],
  [['C2', 'G2', 'C5'], 0.5, [5, 2, 3], undefined, { velocity: 0.59, pedal: false, staccato: true }],
  ['C2', 0.5, 5, undefined, { velocity: 0.59, pedal: false, staccato: true }],
  // Compás 7 (Intro)
  [['D2', 'A2', 'D4'], 1, [5, 2, 2], undefined, { velocity: 0.69, pedal: false, staccato: true }],
  [['D2', 'D4'], 0.5, [5, 2], undefined, { velocity: 0.62, pedal: false, staccato: true }],
  [['A2', 'D4'], 0.5, [1, 2], undefined, { velocity: 0.62, pedal: false, staccato: true }],
  [['D2', 'A2', 'D4'], 0.5, [5, 2, 2], undefined, { velocity: 0.62, pedal: false, staccato: true }],
  ['D2', 0.5, 5, undefined, { velocity: 0.62, pedal: false, staccato: true }],
  // Compás 8 (Intro)
  [['D2', 'A2', 'D4'], 1, [5, 2, 2], undefined, { velocity: 0.72, pedal: false, staccato: true }],
  [['D2', 'D4'], 0.5, [5, 2], undefined, { velocity: 0.65, pedal: false, staccato: true }],
  [['A2', 'D4'], 0.5, [1, 2], undefined, { velocity: 0.65, pedal: false, staccato: true }],
  [['D2', 'A2', 'D4'], 0.5, [5, 2, 2], undefined, { velocity: 0.65, pedal: false, staccato: true }],
  ['D2', 0.5, 5, undefined, { velocity: 0.65, pedal: false, staccato: true }],
  // Compás 9 (Intro)
  [['D2', 'A2', 'D4'], 1, [5, 2, 2], undefined, { velocity: 0.74, pedal: false, staccato: true }],
  [['D2', 'A4'], 0.5, [5, 5], undefined, { velocity: 0.67, pedal: false, staccato: true }],
  ['A2', 0.5, 1, undefined, { velocity: 0.67, pedal: false, staccato: true }],
  [['D2', 'A2', 'F4'], 0.5, [5, 2, 2], undefined, { velocity: 0.67, pedal: false, staccato: true }],
  [['D2', 'A4'], 0.5, [5, 4], undefined, { velocity: 0.67, pedal: false, staccato: true }],
  // Compás 10 (Intro)
  [['Bb1', 'F2', 'Bb4'], 1, [5, 2, 5], undefined, { velocity: 0.77, pedal: false, staccato: true }],
  [['Bb1', 'F4'], 0.5, [5, 1], undefined, { velocity: 0.7, pedal: false, staccato: true }],
  ['F2', 0.5, 1, undefined, { velocity: 0.7, pedal: false, staccato: true }],
  [['Bb1', 'F2', 'D4'], 0.5, [5, 2, 2], undefined, { velocity: 0.7, pedal: false, staccato: true }],
  [['Bb1', 'F4'], 0.5, [5, 4], undefined, { velocity: 0.7, pedal: false, staccato: true }],
  // Compás 11 (Intro)
  [['C2', 'G2', 'C5'], 1, [5, 2, 5], undefined, { velocity: 0.79, pedal: false, staccato: true }],
  [['C2', 'G4'], 0.5, [5, 1], undefined, { velocity: 0.72, pedal: false, staccato: true }],
  ['G2', 0.5, 1, undefined, { velocity: 0.72, pedal: false, staccato: true }],
  [['C2', 'G2', 'E4'], 0.5, [5, 2, 2], undefined, { velocity: 0.72, pedal: false, staccato: true }],
  [['C2', 'G4'], 0.5, [5, 4], undefined, { velocity: 0.72, pedal: false, staccato: true }],
  // Compás 12 (Intro)
  [['D2', 'A2', 'D4'], 1, [5, 2, 1], undefined, { velocity: 0.82, pedal: false, staccato: true }],
  [['D2', 'A4'], 0.5, [5, 5], undefined, { velocity: 0.75, pedal: false, staccato: true }],
  ['A2', 0.5, 1, undefined, { velocity: 0.75, pedal: false, staccato: true }],
  [['D2', 'A2', 'F4'], 0.5, [5, 2, 2], undefined, { velocity: 0.75, pedal: false, staccato: true }],
  [['D2', 'A4'], 0.5, [5, 4], undefined, { velocity: 0.75, pedal: false, staccato: true }],
  // Compás 13 (Intro)
  [['G2', 'D3', 'G3', 'G4'], 1, [5, 2, 1, 5], undefined, { velocity: 0.84, pedal: false, staccato: true, hands: ['left', 'left', 'right', 'right'] }],
  [['G2', 'D4'], 0.5, [5, 1], undefined, { velocity: 0.77, pedal: false, staccato: true }],
  ['D3', 0.5, 1, undefined, { velocity: 0.77, pedal: false, staccato: true }],
  [['G2', 'D3', 'Bb4'], 0.5, [5, 2, 2], undefined, { velocity: 0.77, pedal: false, staccato: true }],
  [['G2', 'D4'], 0.5, [5, 1], undefined, { velocity: 0.77, pedal: false, staccato: true }],
  // Compás 14 (Intro)
  [['Bb1', 'F2', 'Bb3', 'Bb4'], 1, [5, 2, 1, 5], undefined, { velocity: 0.86, pedal: false, staccato: true }],
  [['Bb1', 'F4'], 0.5, [5, 1], undefined, { velocity: 0.79, pedal: false, staccato: true }],
  ['F2', 0.5, 1, undefined, { velocity: 0.79, pedal: false, staccato: true }],
  [['Bb1', 'F2', 'D4'], 0.5, [5, 2, 2], undefined, { velocity: 0.79, pedal: false, staccato: true }],
  [['Bb1', 'F4'], 0.5, [5, 4], undefined, { velocity: 0.79, pedal: false, staccato: true }],
  // Compás 15 (Intro)
  [['A1', 'E2', 'A3', 'A4'], 1, [5, 2, 1, 5], undefined, { velocity: 0.89, pedal: false, staccato: true }],
  [['A1', 'C#5'], 0.5, [5, 1], undefined, { velocity: 0.82, pedal: false, staccato: true }],
  ['E2', 0.5, 1, undefined, { velocity: 0.82, pedal: false, staccato: true }],
  [['A1', 'E2', 'E5'], 0.5, [5, 2, 3], undefined, { velocity: 0.82, pedal: false, staccato: true }],
  ['A1', 0.5, 5, undefined, { velocity: 0.82, pedal: false, staccato: true }],
  // Compás 16 (Intro)
  [['A1', 'E2', 'A3', 'A4'], 1, [5, 2, 1, 5], undefined, { velocity: 0.92, pedal: false, staccato: true }],
  ['A1', 0.5, 5, undefined, { velocity: 0.84, pedal: false, staccato: true }],
  ['E2', 0.5, 1, undefined, { velocity: 0.84, pedal: false, staccato: true }],
  [['A1', 'E2', 'A4'], 0.5, [5, 2, 2], undefined, { velocity: 0.84, pedal: false, staccato: true }],
  [['A1', 'C5'], 0.5, [5, 4], undefined, { velocity: 0.84, pedal: false, staccato: true }],
  // Compás 17
  [['D2', 'D3', 'D4', 'D5'], 1, [5, 1, 1, 5], 'Zar-', { velocity: 0.86, pedal: false }],
  [['A2', 'D3', 'F3', 'D5'], 0.5, [5, 2, 1, 5], 'pa', { velocity: 0.79, pedal: false, staccato: true }],
  ['A2', 0.5, 5, undefined, { velocity: 0.79, pedal: false, staccato: true }],
  [['D2', 'D3', 'D5'], 0.5, [5, 1, 3], 'el', { velocity: 0.79, pedal: false, staccato: true }],
  [['A2', 'D3', 'F3', 'E5'], 0.5, [5, 2, 1, 4], 'bar-', { velocity: 0.79, pedal: false, staccato: true }],
  // Compás 18
  [['Bb1', 'Bb2', 'F4', 'F5'], 1, [5, 1, 1, 5], 'co', { velocity: 0.86, pedal: false }],
  [['F2', 'Bb2', 'D3', 'F5'], 0.5, [5, 2, 1, 5], 'con', { velocity: 0.79, pedal: false, staccato: true }],
  ['F2', 0.5, 5, undefined, { velocity: 0.79, pedal: false, staccato: true }],
  [['Bb1', 'Bb2', 'F5'], 0.5, [5, 1, 3], 'el', { velocity: 0.79, pedal: false, staccato: true }],
  [['F2', 'Bb2', 'D3', 'G5'], 0.5, [5, 2, 1, 4], 'vien-', { velocity: 0.79, pedal: false, staccato: true }],
  // Compás 19
  [['C2', 'C3', 'E4', 'E5'], 1, [5, 1, 1, 5], 'to a', { velocity: 0.86, pedal: false }],
  [['G2', 'C3', 'E3', 'E5'], 0.5, [5, 2, 1, 5], 'to-', { velocity: 0.79, pedal: false, staccato: true }],
  ['G2', 0.5, 5, undefined, { velocity: 0.79, pedal: false, staccato: true }],
  [['C2', 'C3', 'D5'], 0.5, [5, 1, 3], 'da', { velocity: 0.79, pedal: false, staccato: true }],
  [['G2', 'C3', 'E3', 'C5'], 0.5, [5, 2, 1, 2], 've-', { velocity: 0.79, pedal: false, staccato: true }],
  // Compás 20
  [['D2', 'D3', 'D4', 'D5'], 1, [5, 1, 1, 5], 'la!', { velocity: 0.86, pedal: false }],
  [['A2', 'D3', 'F3'], 0.5, [5, 2, 1], undefined, { velocity: 0.79, pedal: false, staccato: true }],
  ['A2', 0.5, 5, undefined, { velocity: 0.79, pedal: false, staccato: true }],
  [['D2', 'D3', 'A4'], 0.5, [5, 1, 2], '¡A', { velocity: 0.79, pedal: false, staccato: true }],
  [['A2', 'D3', 'F3', 'C5'], 0.5, [5, 2, 1, 4], 'bor-', { velocity: 0.79, pedal: false, staccato: true }],
  // Compás 21
  [['D2', 'D3', 'D4', 'D5'], 1, [5, 1, 1, 5], 'do', { velocity: 0.86, pedal: false }],
  [['A2', 'D3', 'F3', 'D5'], 0.5, [5, 2, 1, 5], 'ya', { velocity: 0.79, pedal: false, staccato: true }],
  ['A2', 0.5, 5, undefined, { velocity: 0.79, pedal: false, staccato: true }],
  [['D2', 'D3', 'D5'], 0.5, [5, 1, 3], 'sin', { velocity: 0.79, pedal: false, staccato: true }],
  [['A2', 'D3', 'F3', 'F5'], 0.5, [5, 2, 1, 5], 'mie-', { velocity: 0.79, pedal: false, staccato: true }],
  // Compás 22
  [['G2', 'G3', 'G4', 'G5'], 1, [5, 1, 1, 5], 'do', { velocity: 0.86, pedal: false }],
  [['D3', 'G3', 'Bb3', 'G5'], 0.5, [5, 2, 1, 5], 'por', { velocity: 0.79, pedal: false, staccato: true, hands: ['left', 'left', 'left', 'right'] }],
  ['D3', 0.5, 5, undefined, { velocity: 0.79, pedal: false, staccato: true }],
  [['G2', 'G3', 'G5'], 0.5, [5, 1, 3], 'el', { velocity: 0.79, pedal: false, staccato: true }],
  [['D3', 'G3', 'Bb3', 'A5'], 0.5, [5, 2, 1, 4], 'mar', { velocity: 0.79, pedal: false, staccato: true, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 23
  [['Bb1', 'Bb2', 'Bb4', 'Bb5'], 1, [5, 1, 1, 5], 'rum-', { velocity: 0.86, pedal: false }],
  [['F2', 'Bb2', 'D3', 'Bb5'], 0.5, [5, 2, 1, 5], 'bo al', { velocity: 0.79, pedal: false, staccato: true }],
  ['F2', 0.5, 5, undefined, { velocity: 0.79, pedal: false, staccato: true }],
  [['Bb1', 'Bb2', 'A5'], 0.5, [5, 1, 3], 'te-', { velocity: 0.79, pedal: false, staccato: true }],
  [['F2', 'Bb2', 'D3', 'G5'], 0.5, [5, 2, 1, 2], 'so-', { velocity: 0.79, pedal: false, staccato: true }],
  // Compás 24
  [['A1', 'A2', 'A4', 'A5'], 1, [5, 1, 1, 5], 'ro', { velocity: 0.86, pedal: false }],
  [['E2', 'A2', 'C#3', 'D5'], 0.5, [5, 2, 1, 1], '¡Hey!', { velocity: 0.79, pedal: false, staccato: true }],
  ['E2', 0.5, 5, undefined, { velocity: 0.79, pedal: false, staccato: true }],
  [['A1', 'A2', 'A4'], 0.5, [5, 1, 2], undefined, { velocity: 0.79, pedal: false, staccato: true }],
  [['E2', 'A2', 'C#3', 'C5'], 0.5, [5, 2, 1, 4], undefined, { velocity: 0.79, pedal: false, staccato: true }],
  // Compás 25
  [['D2', 'D3', 'D4', 'D5'], 1, [5, 1, 1, 5], undefined, { velocity: 0.86, pedal: false }],
  [['A2', 'D3', 'F3', 'D5'], 0.5, [5, 2, 1, 5], undefined, { velocity: 0.79, pedal: false, staccato: true }],
  ['A2', 0.5, 5, undefined, { velocity: 0.79, pedal: false, staccato: true }],
  [['D2', 'D3', 'D5'], 0.5, [5, 1, 3], undefined, { velocity: 0.79, pedal: false, staccato: true }],
  [['A2', 'D3', 'F3', 'E5'], 0.5, [5, 2, 1, 4], undefined, { velocity: 0.79, pedal: false, staccato: true }],
  // Compás 26
  [['Bb1', 'Bb2', 'F4', 'F5'], 1, [5, 1, 1, 5], undefined, { velocity: 0.86, pedal: false }],
  [['F2', 'Bb2', 'D3', 'F5'], 0.5, [5, 2, 1, 5], undefined, { velocity: 0.79, pedal: false, staccato: true }],
  ['F2', 0.5, 5, undefined, { velocity: 0.79, pedal: false, staccato: true }],
  [['Bb1', 'Bb2', 'F5'], 0.5, [5, 1, 3], undefined, { velocity: 0.79, pedal: false, staccato: true }],
  [['F2', 'Bb2', 'D3', 'G5'], 0.5, [5, 2, 1, 4], undefined, { velocity: 0.79, pedal: false, staccato: true }],
  // Compás 27
  [['C2', 'C3', 'E4', 'E5'], 1, [5, 1, 1, 5], undefined, { velocity: 0.86, pedal: false }],
  [['G2', 'C3', 'E3', 'E5'], 0.5, [5, 2, 1, 5], undefined, { velocity: 0.79, pedal: false, staccato: true }],
  ['G2', 0.5, 5, undefined, { velocity: 0.79, pedal: false, staccato: true }],
  [['C2', 'C3', 'D5'], 0.5, [5, 1, 3], undefined, { velocity: 0.79, pedal: false, staccato: true }],
  [['G2', 'C3', 'E3', 'C5'], 0.5, [5, 2, 1, 2], undefined, { velocity: 0.79, pedal: false, staccato: true }],
  // Compás 28
  [['D2', 'D3', 'D4', 'D5'], 1, [5, 1, 1, 5], undefined, { velocity: 0.86, pedal: false }],
  [['A2', 'D3', 'F3'], 0.5, [5, 2, 1], undefined, { velocity: 0.79, pedal: false, staccato: true }],
  ['A2', 0.5, 5, undefined, { velocity: 0.79, pedal: false, staccato: true }],
  [['D2', 'D3', 'D5'], 0.5, [5, 1, 3], undefined, { velocity: 0.79, pedal: false, staccato: true }],
  [['A2', 'D3', 'F3', 'E5'], 0.5, [5, 2, 1, 4], undefined, { velocity: 0.79, pedal: false, staccato: true }],
  // Compás 29
  [['F2', 'F3', 'F4', 'F5'], 1, [5, 1, 1, 5], undefined, { velocity: 0.86, pedal: false }],
  [['C3', 'F3', 'A3', 'F5'], 0.5, [5, 2, 1, 5], undefined, { velocity: 0.79, pedal: false, staccato: true, hands: ['left', 'left', 'left', 'right'] }],
  ['C3', 0.5, 5, undefined, { velocity: 0.79, pedal: false, staccato: true }],
  [['F2', 'F3', 'G5'], 0.5, [5, 1, 3], undefined, { velocity: 0.79, pedal: false, staccato: true }],
  [['C3', 'F3', 'A3', 'A5'], 0.5, [5, 2, 1, 4], undefined, { velocity: 0.79, pedal: false, staccato: true, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 30
  [['G2', 'G3', 'Bb4', 'Bb5'], 1, [5, 1, 1, 5], undefined, { velocity: 0.86, pedal: false }],
  [['D3', 'G3', 'Bb3', 'A5'], 0.5, [5, 2, 1, 4], undefined, { velocity: 0.79, pedal: false, staccato: true, hands: ['left', 'left', 'left', 'right'] }],
  ['D3', 0.5, 5, undefined, { velocity: 0.79, pedal: false, staccato: true }],
  [['G2', 'G3', 'G5'], 0.5, [5, 1, 3], undefined, { velocity: 0.79, pedal: false, staccato: true }],
  [['D3', 'G3', 'Bb3', 'F5'], 0.5, [5, 2, 1, 2], undefined, { velocity: 0.79, pedal: false, staccato: true, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 31
  [['C2', 'C3', 'E4', 'E5'], 1, [5, 1, 1, 5], undefined, { velocity: 0.86, pedal: false }],
  [['G2', 'C3', 'E3', 'D5'], 0.5, [5, 2, 1, 4], undefined, { velocity: 0.79, pedal: false, staccato: true }],
  ['G2', 0.5, 5, undefined, { velocity: 0.79, pedal: false, staccato: true }],
  [['C2', 'C3', 'E5'], 0.5, [5, 1, 3], undefined, { velocity: 0.79, pedal: false, staccato: true }],
  [['G2', 'C3', 'E3', 'C5'], 0.5, [5, 2, 1, 1], undefined, { velocity: 0.79, pedal: false, staccato: true }],
  // Compás 32
  [['D2', 'D3', 'D4', 'D5'], 1, [5, 1, 1, 5], undefined, { velocity: 0.86, pedal: false }],
  [['A2', 'D3', 'F3'], 0.5, [5, 2, 1], undefined, { velocity: 0.79, pedal: false, staccato: true }],
  ['A2', 0.5, 5, undefined, { velocity: 0.79, pedal: false, staccato: true }],
  [['D2', 'D3', 'A4'], 0.5, [5, 1, 2], undefined, { velocity: 0.79, pedal: false, staccato: true }],
  [['A2', 'D3', 'F3', 'C5'], 0.5, [5, 2, 1, 4], undefined, { velocity: 0.79, pedal: false, staccato: true }],
  // Compás 33
  [['D2', 'D3', 'D4', 'D5'], 1, [5, 1, 1, 5], '🌊 Tema B', { velocity: 0.88, pedal: false }],
  [['A2', 'D3', 'F3', 'E5'], 0.5, [5, 2, 1, 2], undefined, { velocity: 0.81, pedal: false, staccato: true }],
  ['A2', 0.5, 5, undefined, { velocity: 0.81, pedal: false, staccato: true }],
  [['D2', 'D3', 'F5'], 0.5, [5, 1, 3], undefined, { velocity: 0.81, pedal: false, staccato: true }],
  [['A2', 'D3', 'F3'], 0.5, [5, 2, 1], undefined, { velocity: 0.81, pedal: false, staccato: true }],
  // Compás 34
  [['F2', 'F3', 'G4', 'C5', 'G5'], 1, [5, 1, 1, 2, 5], undefined, { velocity: 0.88, pedal: false }],
  [['C3', 'F3', 'A3', 'A5'], 0.5, [5, 2, 1, 2], undefined, { velocity: 0.81, pedal: false, staccato: true, hands: ['left', 'left', 'left', 'right'] }],
  ['C3', 0.5, 5, undefined, { velocity: 0.81, pedal: false, staccato: true }],
  [['F2', 'F3'], 0.5, [5, 1], undefined, { velocity: 0.81, pedal: false, staccato: true }],
  [['C3', 'F3', 'A3'], 0.5, [5, 2, 1], undefined, { velocity: 0.81, pedal: false, staccato: true, hands: ['left', 'left', 'left'] }],
  // Compás 35
  [['G2', 'G3', 'Bb4', 'Bb5'], 1, [5, 1, 1, 5], undefined, { velocity: 0.88, pedal: false }],
  [['D3', 'G3', 'Bb3', 'A5'], 0.5, [5, 2, 1, 4], undefined, { velocity: 0.81, pedal: false, staccato: true, hands: ['left', 'left', 'left', 'right'] }],
  ['D3', 0.5, 5, undefined, { velocity: 0.81, pedal: false, staccato: true }],
  [['G2', 'G3', 'G5'], 0.5, [5, 1, 3], undefined, { velocity: 0.81, pedal: false, staccato: true }],
  [['D3', 'G3', 'Bb3'], 0.5, [5, 2, 1], undefined, { velocity: 0.81, pedal: false, staccato: true, hands: ['left', 'left', 'left'] }],
  // Compás 36
  [['D2', 'D3', 'F4', 'D5', 'F5'], 1, [5, 1, 1, 4, 5], undefined, { velocity: 0.88, pedal: false }],
  [['A2', 'D3', 'F3'], 0.5, [5, 2, 1], undefined, { velocity: 0.81, pedal: false, staccato: true }],
  ['A2', 0.5, 5, undefined, { velocity: 0.81, pedal: false, staccato: true }],
  [['D2', 'D3', 'D5'], 0.5, [5, 1, 3], undefined, { velocity: 0.81, pedal: false, staccato: true }],
  [['A2', 'D3', 'F3'], 0.5, [5, 2, 1], undefined, { velocity: 0.81, pedal: false, staccato: true }],
  // Compás 37
  [['Bb1', 'Bb2', 'F4', 'F5'], 1, [5, 1, 1, 5], undefined, { velocity: 0.88, pedal: false }],
  [['F2', 'Bb2', 'D3', 'G5'], 0.5, [5, 2, 1, 2], undefined, { velocity: 0.81, pedal: false, staccato: true }],
  ['F2', 0.5, 5, undefined, { velocity: 0.81, pedal: false, staccato: true }],
  [['Bb1', 'Bb2', 'A5'], 0.5, [5, 1, 3], undefined, { velocity: 0.81, pedal: false, staccato: true }],
  [['F2', 'Bb2', 'D3'], 0.5, [5, 2, 1], undefined, { velocity: 0.81, pedal: false, staccato: true }],
  // Compás 38
  [['C2', 'C3', 'G4', 'G5'], 1, [5, 1, 1, 5], undefined, { velocity: 0.88, pedal: false }],
  [['G2', 'C3', 'E3'], 0.5, [5, 2, 1], undefined, { velocity: 0.81, pedal: false, staccato: true }],
  ['G2', 0.5, 5, undefined, { velocity: 0.81, pedal: false, staccato: true }],
  [['C2', 'C3', 'E5'], 0.5, [5, 1, 3], undefined, { velocity: 0.81, pedal: false, staccato: true }],
  [['G2', 'C3', 'E3'], 0.5, [5, 2, 1], undefined, { velocity: 0.81, pedal: false, staccato: true }],
  // Compás 39
  [['A1', 'A2', 'E4', 'E5'], 1, [5, 1, 1, 5], undefined, { velocity: 0.88, pedal: false }],
  [['E2', 'A2', 'C#3', 'F5'], 0.5, [5, 2, 1, 2], undefined, { velocity: 0.81, pedal: false, staccato: true }],
  ['E2', 0.5, 5, undefined, { velocity: 0.81, pedal: false, staccato: true }],
  [['A1', 'A2', 'E5'], 0.5, [5, 1, 3], undefined, { velocity: 0.81, pedal: false, staccato: true }],
  [['E2', 'A2', 'C#3'], 0.5, [5, 2, 1], undefined, { velocity: 0.81, pedal: false, staccato: true }],
  // Compás 40
  [['D2', 'D3', 'D4', 'D5'], 1, [5, 1, 1, 5], undefined, { velocity: 0.88, pedal: false }],
  [['A2', 'D3', 'F3'], 0.5, [5, 2, 1], undefined, { velocity: 0.81, pedal: false, staccato: true }],
  ['A2', 0.5, 5, undefined, { velocity: 0.81, pedal: false, staccato: true }],
  [['D2', 'D3', 'A4'], 0.5, [5, 1, 2], undefined, { velocity: 0.81, pedal: false, staccato: true }],
  [['A2', 'D3', 'F3', 'C5'], 0.5, [5, 2, 1, 4], undefined, { velocity: 0.81, pedal: false, staccato: true }],
  // Compás 41
  [['D2', 'D3', 'D4', 'D5'], 1, [5, 1, 1, 5], undefined, { velocity: 0.88, pedal: false }],
  [['A2', 'D3', 'F3', 'F5'], 0.5, [5, 2, 1, 1], undefined, { velocity: 0.81, pedal: false, staccato: true }],
  ['A2', 0.5, 5, undefined, { velocity: 0.81, pedal: false, staccato: true }],
  [['D2', 'D3', 'A5'], 0.5, [5, 1, 3], undefined, { velocity: 0.81, pedal: false, staccato: true }],
  [['A2', 'D3', 'F3'], 0.5, [5, 2, 1], undefined, { velocity: 0.81, pedal: false, staccato: true }],
  // Compás 42
  [['Bb1', 'Bb2', 'Bb4', 'Bb5'], 1, [5, 1, 1, 5], undefined, { velocity: 0.88, pedal: false }],
  [['F2', 'Bb2', 'D3', 'A5'], 0.5, [5, 2, 1, 4], undefined, { velocity: 0.81, pedal: false, staccato: true }],
  ['F2', 0.5, 5, undefined, { velocity: 0.81, pedal: false, staccato: true }],
  [['Bb1', 'Bb2', 'G5'], 0.5, [5, 1, 3], undefined, { velocity: 0.81, pedal: false, staccato: true }],
  [['F2', 'Bb2', 'D3'], 0.5, [5, 2, 1], undefined, { velocity: 0.81, pedal: false, staccato: true }],
  // Compás 43
  [['G2', 'G3', 'G4', 'G5'], 1, [5, 1, 1, 5], undefined, { velocity: 0.88, pedal: false }],
  [['D3', 'G3', 'Bb3', 'A5'], 0.5, [5, 2, 1, 2], undefined, { velocity: 0.81, pedal: false, staccato: true, hands: ['left', 'left', 'left', 'right'] }],
  ['D3', 0.5, 5, undefined, { velocity: 0.81, pedal: false, staccato: true }],
  [['G2', 'G3', 'Bb5'], 0.5, [5, 1, 3], undefined, { velocity: 0.81, pedal: false, staccato: true }],
  [['D3', 'G3', 'Bb3'], 0.5, [5, 2, 1], undefined, { velocity: 0.81, pedal: false, staccato: true, hands: ['left', 'left', 'left'] }],
  // Compás 44
  [['D2', 'D3', 'A4', 'A5'], 1, [5, 1, 1, 5], undefined, { velocity: 0.88, pedal: false }],
  [['A2', 'D3', 'F3'], 0.5, [5, 2, 1], undefined, { velocity: 0.81, pedal: false, staccato: true }],
  ['A2', 0.5, 5, undefined, { velocity: 0.81, pedal: false, staccato: true }],
  [['D2', 'D3', 'F5'], 0.5, [5, 1, 3], undefined, { velocity: 0.81, pedal: false, staccato: true }],
  [['A2', 'D3', 'F3'], 0.5, [5, 2, 1], undefined, { velocity: 0.81, pedal: false, staccato: true }],
  // Compás 45
  [['Bb1', 'Bb2', 'F4', 'F5'], 1, [5, 1, 1, 5], undefined, { velocity: 0.88, pedal: false }],
  [['F2', 'Bb2', 'D3', 'D5'], 0.5, [5, 2, 1, 3], undefined, { velocity: 0.81, pedal: false, staccato: true }],
  ['F2', 0.5, 5, undefined, { velocity: 0.81, pedal: false, staccato: true }],
  [['Bb1', 'Bb2', 'F5'], 0.5, [5, 1, 3], undefined, { velocity: 0.81, pedal: false, staccato: true }],
  [['F2', 'Bb2', 'D3'], 0.5, [5, 2, 1], undefined, { velocity: 0.81, pedal: false, staccato: true }],
  // Compás 46
  [['C2', 'C3', 'G4', 'G5'], 1, [5, 1, 1, 5], undefined, { velocity: 0.88, pedal: false }],
  [['G2', 'C3', 'E3', 'E5'], 0.5, [5, 2, 1, 3], undefined, { velocity: 0.81, pedal: false, staccato: true }],
  ['G2', 0.5, 5, undefined, { velocity: 0.81, pedal: false, staccato: true }],
  [['C2', 'C3', 'C5'], 0.5, [5, 1, 3], undefined, { velocity: 0.81, pedal: false, staccato: true }],
  [['G2', 'C3', 'E3'], 0.5, [5, 2, 1], undefined, { velocity: 0.81, pedal: false, staccato: true }],
  // Compás 47
  [['A1', 'A2', 'E4', 'E5'], 1, [5, 1, 1, 5], undefined, { velocity: 0.88, pedal: false }],
  [['E2', 'A2', 'C#3', 'C#5'], 0.5, [5, 2, 1, 3], undefined, { velocity: 0.81, pedal: false, staccato: true }],
  ['E2', 0.5, 5, undefined, { velocity: 0.81, pedal: false, staccato: true }],
  [['A1', 'A2', 'A4'], 0.5, [5, 1, 2], undefined, { velocity: 0.81, pedal: false, staccato: true }],
  [['E2', 'A2', 'C#3'], 0.5, [5, 2, 1], undefined, { velocity: 0.81, pedal: false, staccato: true }],
  // Compás 48
  [['D2', 'D3', 'D4', 'A4', 'D5'], 1, [5, 1, 1, 4, 5], undefined, { velocity: 0.88, pedal: false }],
  [['A2', 'D3', 'F3'], 0.5, [5, 2, 1], undefined, { velocity: 0.81, pedal: false, staccato: true }],
  ['A2', 0.5, 5, undefined, { velocity: 0.81, pedal: false, staccato: true }],
  [['D2', 'D3'], 0.5, [5, 1], undefined, { velocity: 0.81, pedal: false, staccato: true }],
  [['A2', 'D3', 'F3'], 0.5, [5, 2, 1], undefined, { velocity: 0.81, pedal: false, staccato: true }],
  // Compás 49
  [['D2', 'D3', 'A4', 'F5', 'A5'], 1, [5, 1, 1, 4, 5], '🎺 Tema C', { velocity: 0.94, pedal: true }],
  [['A2', 'D3', 'F3'], 1, [5, 2, 1], undefined, { velocity: 0.87, pedal: false }],
  [['A2', 'D3', 'F3', 'Bb5'], 1, [5, 2, 1, 3], undefined, { velocity: 0.87, pedal: false }],
  // Compás 50
  [['Bb1', 'Bb2', 'A4', 'F5', 'A5'], 1, [5, 1, 1, 4, 5], undefined, { velocity: 0.94, pedal: false }],
  [['F2', 'Bb2', 'D3', 'G5'], 1, [5, 2, 1, 4], undefined, { velocity: 0.87, pedal: false }],
  [['F2', 'Bb2', 'D3', 'F5'], 1, [5, 2, 1, 3], undefined, { velocity: 0.87, pedal: false }],
  // Compás 51
  [['F2', 'F3', 'G4', 'C5', 'G5'], 1, [5, 1, 1, 2, 5], undefined, { velocity: 0.94, pedal: true }],
  [['C3', 'F3', 'A3'], 1, [5, 2, 1], undefined, { velocity: 0.87, pedal: false, hands: ['left', 'left', 'left'] }],
  [['C3', 'F3', 'A3', 'A5'], 1, [5, 2, 1, 3], undefined, { velocity: 0.87, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 52
  [['C2', 'C3', 'E4', 'C5', 'E5'], 1, [5, 1, 1, 4, 5], undefined, { velocity: 0.94, pedal: false }],
  [['G2', 'C3', 'E3'], 1, [5, 2, 1], undefined, { velocity: 0.87, pedal: false }],
  [['G2', 'C3', 'E3'], 1, [5, 2, 1], undefined, { velocity: 0.87, pedal: false }],
  // Compás 53
  [['G2', 'G3', 'G4', 'D5', 'G5'], 1, [5, 1, 1, 4, 5], undefined, { velocity: 0.94, pedal: false }],
  [['D3', 'G3', 'Bb3'], 1, [5, 2, 1], undefined, { velocity: 0.87, pedal: false, hands: ['left', 'left', 'left'] }],
  [['D3', 'G3', 'Bb3', 'A5'], 1, [5, 2, 1, 3], undefined, { velocity: 0.87, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 54
  [['D2', 'D3', 'F4', 'D5', 'F5'], 1, [5, 1, 1, 4, 5], undefined, { velocity: 0.94, pedal: false }],
  [['A2', 'D3', 'F3', 'E5'], 1, [5, 2, 1, 4], undefined, { velocity: 0.87, pedal: false }],
  [['A2', 'D3', 'F3', 'D5'], 1, [5, 2, 1, 3], undefined, { velocity: 0.87, pedal: false }],
  // Compás 55
  [['Bb1', 'Bb2', 'F4', 'D5', 'F5'], 1, [5, 1, 1, 4, 5], undefined, { velocity: 0.94, pedal: false }],
  [['F2', 'Bb2', 'D3'], 1, [5, 2, 1], undefined, { velocity: 0.87, pedal: false }],
  [['F2', 'Bb2', 'D3', 'G5'], 1, [5, 2, 1, 3], undefined, { velocity: 0.87, pedal: false }],
  // Compás 56
  [['A1', 'A2', 'E4', 'C#5', 'E5'], 1, [5, 1, 1, 4, 5], undefined, { velocity: 0.94, pedal: false }],
  [['E2', 'A2', 'C#3'], 1, [5, 2, 1], undefined, { velocity: 0.87, pedal: false }],
  [['E2', 'A2', 'C#3'], 1, [5, 2, 1], undefined, { velocity: 0.87, pedal: false }],
  // Compás 57
  [['D2', 'D3', 'A4', 'F5', 'A5'], 1, [5, 1, 1, 4, 5], undefined, { velocity: 0.94, pedal: true }],
  [['A2', 'D3', 'F3', 'D6'], 1, [5, 2, 1, 1], undefined, { velocity: 0.87, pedal: false }],
  [['A2', 'D3', 'F3', 'C6'], 1, [5, 2, 1, 4], undefined, { velocity: 0.87, pedal: false }],
  // Compás 58
  [['Bb1', 'Bb2', 'Bb4', 'F5', 'Bb5'], 1, [5, 1, 1, 4, 5], undefined, { velocity: 0.94, pedal: false }],
  [['F2', 'Bb2', 'D3'], 1, [5, 2, 1], undefined, { velocity: 0.87, pedal: false }],
  [['F2', 'Bb2', 'D3', 'A5'], 1, [5, 2, 1, 3], undefined, { velocity: 0.87, pedal: false }],
  // Compás 59
  [['F2', 'F3', 'C5', 'A5', 'C6'], 1, [5, 1, 1, 4, 5], undefined, { velocity: 0.94, pedal: true }],
  [['C3', 'F3', 'A3'], 1, [5, 2, 1], undefined, { velocity: 0.87, pedal: false, hands: ['left', 'left', 'left'] }],
  [['C3', 'F3', 'A3', 'A5'], 1, [5, 2, 1, 3], undefined, { velocity: 0.87, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 60
  [['C2', 'C3', 'G4', 'E5', 'G5'], 1, [5, 1, 1, 4, 5], undefined, { velocity: 0.94, pedal: false }],
  [['G2', 'C3', 'E3'], 1, [5, 2, 1], undefined, { velocity: 0.87, pedal: false }],
  [['G2', 'C3', 'E3', 'E5'], 1, [5, 2, 1, 3], undefined, { velocity: 0.87, pedal: false }],
  // Compás 61
  [['G2', 'G3', 'Bb4', 'G5', 'Bb5'], 1, [5, 1, 1, 4, 5], undefined, { velocity: 0.94, pedal: false }],
  [['D3', 'G3', 'Bb3', 'A5'], 1, [5, 2, 1, 4], undefined, { velocity: 0.87, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  [['D3', 'G3', 'Bb3', 'G5'], 1, [5, 2, 1, 3], undefined, { velocity: 0.87, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 62
  [['Bb1', 'Bb2', 'F4', 'D5', 'F5'], 1, [5, 1, 1, 4, 5], undefined, { velocity: 0.94, pedal: false }],
  [['F2', 'Bb2', 'D3', 'G5'], 1, [5, 2, 1, 2], undefined, { velocity: 0.87, pedal: false }],
  [['F2', 'Bb2', 'D3', 'A5'], 1, [5, 2, 1, 3], undefined, { velocity: 0.87, pedal: false }],
  // Compás 63
  [['A1', 'A2', 'A4', 'E5', 'A5'], 1, [5, 1, 1, 4, 5], undefined, { velocity: 0.94, pedal: false }],
  [['E2', 'A2', 'C#3'], 1, [5, 2, 1], undefined, { velocity: 0.87, pedal: false }],
  [['E2', 'A2', 'C#3', 'C#5'], 1, [5, 2, 1, 3], undefined, { velocity: 0.87, pedal: false }],
  // Compás 64
  [['D2', 'D3', 'D4', 'A4', 'D5'], 1, [5, 1, 1, 4, 5], undefined, { velocity: 0.94, pedal: true }],
  [['A2', 'D3', 'F3'], 1, [5, 2, 1], undefined, { velocity: 0.87, pedal: false }],
  [['A2', 'D3', 'F3'], 1, [5, 2, 1], undefined, { velocity: 0.87, pedal: false }],
  // Compás 65
  [['G2', 'G3', 'G5'], 0.5, [5, 1, 3], '⛈️ Tormenta', { velocity: 0.74, pedal: false }],
  ['A5', 0.5, 4, undefined, { velocity: 0.67 }],
  [['D3', 'G3', 'Bb3', 'Bb5'], 0.5, [5, 2, 1, 5], undefined, { velocity: 0.67, pedal: false, staccato: true, hands: ['left', 'left', 'left', 'right'] }],
  [['D3', 'A5'], 0.5, [5, 4], undefined, { velocity: 0.67, pedal: false, staccato: true }],
  [['G2', 'G3', 'G5'], 0.5, [5, 1, 3], undefined, { velocity: 0.67, pedal: false, staccato: true }],
  [['D3', 'G3', 'Bb3', 'F5'], 0.5, [5, 2, 1, 2], undefined, { velocity: 0.67, pedal: false, staccato: true, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 66
  [['G2', 'G3', 'G5'], 0.5, [5, 1, 3], undefined, { velocity: 0.76, pedal: false }],
  ['Bb5', 0.5, 5, undefined, { velocity: 0.69 }],
  [['D3', 'G3', 'Bb3', 'D6'], 0.5, [5, 2, 1, 1], undefined, { velocity: 0.69, pedal: false, staccato: true, hands: ['left', 'left', 'left', 'right'] }],
  [['D3', 'Bb5'], 0.5, [5, 5], undefined, { velocity: 0.69, pedal: false, staccato: true }],
  [['G2', 'G3', 'G5'], 0.5, [5, 1, 3], undefined, { velocity: 0.69, pedal: false, staccato: true }],
  [['D3', 'G3', 'Bb3'], 0.5, [5, 2, 1], undefined, { velocity: 0.69, pedal: false, staccato: true, hands: ['left', 'left', 'left'] }],
  // Compás 67
  [['F2', 'F3', 'F5'], 0.5, [5, 1, 3], undefined, { velocity: 0.78, pedal: false }],
  ['G5', 0.5, 4, undefined, { velocity: 0.71 }],
  [['C3', 'F3', 'Ab3', 'Ab5'], 0.5, [5, 2, 1, 5], undefined, { velocity: 0.71, pedal: false, staccato: true }],
  [['C3', 'G5'], 0.5, [5, 4], undefined, { velocity: 0.71, pedal: false, staccato: true }],
  [['F2', 'F3', 'F5'], 0.5, [5, 1, 3], undefined, { velocity: 0.71, pedal: false, staccato: true }],
  [['C3', 'F3', 'Ab3', 'Eb5'], 0.5, [5, 2, 1, 2], undefined, { velocity: 0.71, pedal: false, staccato: true }],
  // Compás 68
  [['F2', 'F3', 'F5'], 0.5, [5, 1, 3], undefined, { velocity: 0.79, pedal: false }],
  ['Ab5', 0.5, 5, undefined, { velocity: 0.72 }],
  [['C3', 'F3', 'Ab3', 'C6'], 0.5, [5, 2, 1, 1], undefined, { velocity: 0.72, pedal: false, staccato: true }],
  [['C3', 'Ab5'], 0.5, [5, 5], undefined, { velocity: 0.72, pedal: false, staccato: true }],
  [['F2', 'F3', 'F5'], 0.5, [5, 1, 3], undefined, { velocity: 0.72, pedal: false, staccato: true }],
  [['C3', 'F3', 'Ab3'], 0.5, [5, 2, 1], undefined, { velocity: 0.72, pedal: false, staccato: true }],
  // Compás 69
  [['E2', 'E3', 'E5'], 0.5, [5, 1, 3], undefined, { velocity: 0.81, pedal: false }],
  ['F#5', 0.5, 4, undefined, { velocity: 0.74 }],
  [['B2', 'E3', 'G3', 'G5'], 0.5, [5, 2, 1, 5], undefined, { velocity: 0.74, pedal: false, staccato: true }],
  [['B2', 'A5'], 0.5, [5, 2], undefined, { velocity: 0.74, pedal: false, staccato: true }],
  [['E2', 'E3', 'B5'], 0.5, [5, 1, 3], undefined, { velocity: 0.74, pedal: false, staccato: true }],
  [['B2', 'E3', 'G3', 'G5'], 0.5, [5, 2, 1, 1], undefined, { velocity: 0.74, pedal: false, staccato: true }],
  // Compás 70
  [['E2', 'E3', 'E5'], 0.5, [5, 1, 5], undefined, { velocity: 0.83, pedal: false }],
  ['G5', 0.5, 1, undefined, { velocity: 0.76 }],
  [['B2', 'E3', 'G3', 'B5'], 0.5, [5, 2, 1, 3], undefined, { velocity: 0.76, pedal: false, staccato: true }],
  [['B2', 'E6'], 0.5, [5, 4], undefined, { velocity: 0.76, pedal: false, staccato: true }],
  [['E2', 'E3', 'B5'], 0.5, [5, 1, 1], undefined, { velocity: 0.76, pedal: false, staccato: true }],
  [['B2', 'E3', 'G3'], 0.5, [5, 2, 1], undefined, { velocity: 0.76, pedal: false, staccato: true }],
  // Compás 71
  [['A1', 'A2', 'A5'], 1, [5, 1, 3], undefined, { velocity: 0.85, pedal: false }],
  [['E2', 'A2', 'C#3', 'G5'], 0.5, [5, 2, 1, 2], undefined, { velocity: 0.78, pedal: false, staccato: true }],
  ['E2', 0.5, 5, undefined, { velocity: 0.78, pedal: false, staccato: true }],
  [['A1', 'A2', 'F5'], 0.5, [5, 1, 3], undefined, { velocity: 0.78, pedal: false, staccato: true }],
  [['E2', 'A2', 'C#3'], 0.5, [5, 2, 1], undefined, { velocity: 0.78, pedal: false, staccato: true }],
  // Compás 72
  [['A1', 'A2', 'E5'], 1, [5, 1, 3], undefined, { velocity: 0.87, pedal: false }],
  [['E2', 'A2', 'C#3', 'C#5'], 0.5, [5, 2, 1, 1], undefined, { velocity: 0.8, pedal: false, staccato: true }],
  ['E2', 0.5, 5, undefined, { velocity: 0.8, pedal: false, staccato: true }],
  [['A1', 'A2', 'E5'], 0.5, [5, 1, 3], undefined, { velocity: 0.8, pedal: false, staccato: true }],
  [['E2', 'A2', 'C#3'], 0.5, [5, 2, 1], undefined, { velocity: 0.8, pedal: false, staccato: true }],
  // Compás 73
  [['Bb1', 'Bb2', 'F4', 'F5'], 1, [5, 1, 1, 5], undefined, { velocity: 0.88, pedal: false }],
  [['F2', 'Bb2', 'D3', 'D5'], 0.5, [5, 2, 1, 3], undefined, { velocity: 0.81, pedal: false, staccato: true }],
  ['F2', 0.5, 5, undefined, { velocity: 0.81, pedal: false, staccato: true }],
  [['Bb1', 'Bb2', 'F5'], 0.5, [5, 1, 3], undefined, { velocity: 0.81, pedal: false, staccato: true }],
  [['F2', 'Bb2', 'D3'], 0.5, [5, 2, 1], undefined, { velocity: 0.81, pedal: false, staccato: true }],
  // Compás 74
  [['C2', 'C3', 'G4', 'G5'], 1, [5, 1, 1, 5], undefined, { velocity: 0.9, pedal: false }],
  [['G2', 'C3', 'E3', 'E5'], 0.5, [5, 2, 1, 3], undefined, { velocity: 0.83, pedal: false, staccato: true }],
  ['G2', 0.5, 5, undefined, { velocity: 0.83, pedal: false, staccato: true }],
  [['C2', 'C3', 'G5'], 0.5, [5, 1, 3], undefined, { velocity: 0.83, pedal: false, staccato: true }],
  [['G2', 'C3', 'E3'], 0.5, [5, 2, 1], undefined, { velocity: 0.83, pedal: false, staccato: true }],
  // Compás 75
  [['D2', 'D3', 'A4', 'A5'], 1, [5, 1, 1, 5], undefined, { velocity: 0.92, pedal: false }],
  [['A2', 'D3', 'F3', 'F5'], 0.5, [5, 2, 1, 3], undefined, { velocity: 0.85, pedal: false, staccato: true }],
  ['A2', 0.5, 5, undefined, { velocity: 0.85, pedal: false, staccato: true }],
  [['D2', 'D3', 'A5'], 0.5, [5, 1, 3], undefined, { velocity: 0.85, pedal: false, staccato: true }],
  [['A2', 'D3', 'F3'], 0.5, [5, 2, 1], undefined, { velocity: 0.85, pedal: false, staccato: true }],
  // Compás 76
  [['G2', 'G3', 'Bb4', 'Bb5'], 1, [5, 1, 1, 5], undefined, { velocity: 0.94, pedal: false }],
  [['D3', 'G3', 'Bb3', 'G5'], 0.5, [5, 2, 1, 3], undefined, { velocity: 0.87, pedal: false, staccato: true, hands: ['left', 'left', 'left', 'right'] }],
  ['D3', 0.5, 5, undefined, { velocity: 0.87, pedal: false, staccato: true }],
  [['G2', 'G3', 'Bb5'], 0.5, [5, 1, 3], undefined, { velocity: 0.87, pedal: false, staccato: true }],
  [['D3', 'G3', 'Bb3'], 0.5, [5, 2, 1], undefined, { velocity: 0.87, pedal: false, staccato: true, hands: ['left', 'left', 'left'] }],
  // Compás 77
  [['A1', 'A2', 'C#5', 'C#6'], 1, [5, 1, 1, 5], undefined, { velocity: 0.96, pedal: false }],
  [['E2', 'A2', 'C#3', 'A5'], 0.5, [5, 2, 1, 3], undefined, { velocity: 0.89, pedal: false, staccato: true }],
  ['E2', 0.5, 5, undefined, { velocity: 0.89, pedal: false, staccato: true }],
  [['A1', 'A2', 'E5'], 0.5, [5, 1, 3], undefined, { velocity: 0.89, pedal: false, staccato: true }],
  [['E2', 'A2', 'C#3'], 0.5, [5, 2, 1], undefined, { velocity: 0.89, pedal: false, staccato: true }],
  // Compás 78
  [['A1', 'A2', 'A4', 'A5'], 1, [5, 1, 1, 5], undefined, { velocity: 0.97, pedal: false }],
  [['E2', 'A2', 'C#3', 'G5'], 0.5, [5, 2, 1, 4], undefined, { velocity: 0.9, pedal: false, staccato: true }],
  ['E2', 0.5, 5, undefined, { velocity: 0.9, pedal: false, staccato: true }],
  [['A1', 'A2', 'E5'], 0.5, [5, 1, 3], undefined, { velocity: 0.9, pedal: false, staccato: true }],
  [['E2', 'A2', 'C#3'], 0.5, [5, 2, 1], undefined, { velocity: 0.9, pedal: false, staccato: true }],
  // Compás 79
  [['A1', 'A2', 'C#4', 'C#5'], 1, [5, 1, 1, 5], undefined, { velocity: 0.98, pedal: false }],
  [['E2', 'A2', 'C#3', 'E5'], 0.5, [5, 2, 1, 1], undefined, { velocity: 0.92, pedal: false, staccato: true }],
  ['E2', 0.5, 5, undefined, { velocity: 0.92, pedal: false, staccato: true }],
  [['A1', 'A2', 'A5'], 0.5, [5, 1, 3], undefined, { velocity: 0.92, pedal: false, staccato: true }],
  [['E2', 'A2', 'C#3'], 0.5, [5, 2, 1], undefined, { velocity: 0.92, pedal: false, staccato: true }],
  // Compás 80
  [['A1', 'A2', 'A4', 'A5'], 1, [5, 1, 1, 5], undefined, { velocity: 0.98, pedal: false }],
  [['E2', 'A2', 'C#3'], 0.5, [5, 2, 1], undefined, { velocity: 0.92, pedal: false, staccato: true }],
  ['E2', 0.5, 5, undefined, { velocity: 0.92, pedal: false, staccato: true }],
  [['A1', 'A2', 'A4'], 0.5, [5, 1, 2], undefined, { velocity: 0.92, pedal: false, staccato: true }],
  [['E2', 'A2', 'C#3', 'C5'], 0.5, [5, 2, 1, 4], undefined, { velocity: 0.92, pedal: false, staccato: true }],
  // Compás 81
  [['D2', 'D3', 'D4', 'A4', 'D5'], 1, [5, 1, 1, 4, 5], 'Zar-', { velocity: 0.98, pedal: false }],
  [['A2', 'D3', 'F3', 'D5'], 0.5, [5, 2, 1, 5], 'pa', { velocity: 0.93, pedal: false, staccato: true }],
  ['A2', 0.5, 5, undefined, { velocity: 0.93, pedal: false, staccato: true }],
  [['D2', 'D3', 'D5'], 0.5, [5, 1, 3], 'el', { velocity: 0.93, pedal: false, staccato: true }],
  [['A2', 'D3', 'F3', 'E5'], 0.5, [5, 2, 1, 4], 'bar-', { velocity: 0.93, pedal: false, staccato: true }],
  // Compás 82
  [['Bb1', 'Bb2', 'F4', 'D5', 'F5'], 1, [5, 1, 1, 4, 5], 'co', { velocity: 0.98, pedal: false }],
  [['F2', 'Bb2', 'D3', 'F5'], 0.5, [5, 2, 1, 5], 'con', { velocity: 0.93, pedal: false, staccato: true }],
  ['F2', 0.5, 5, undefined, { velocity: 0.93, pedal: false, staccato: true }],
  [['Bb1', 'Bb2', 'F5'], 0.5, [5, 1, 3], 'el', { velocity: 0.93, pedal: false, staccato: true }],
  [['F2', 'Bb2', 'D3', 'G5'], 0.5, [5, 2, 1, 4], 'vien-', { velocity: 0.93, pedal: false, staccato: true }],
  // Compás 83
  [['C2', 'C3', 'E4', 'C5', 'E5'], 1, [5, 1, 1, 4, 5], 'to a', { velocity: 0.98, pedal: false }],
  [['G2', 'C3', 'E3', 'E5'], 0.5, [5, 2, 1, 5], 'to-', { velocity: 0.93, pedal: false, staccato: true }],
  ['G2', 0.5, 5, undefined, { velocity: 0.93, pedal: false, staccato: true }],
  [['C2', 'C3', 'D5'], 0.5, [5, 1, 3], 'da', { velocity: 0.93, pedal: false, staccato: true }],
  [['G2', 'C3', 'E3', 'C5'], 0.5, [5, 2, 1, 2], 've-', { velocity: 0.93, pedal: false, staccato: true }],
  // Compás 84
  [['D2', 'D3', 'D4', 'A4', 'D5'], 1, [5, 1, 1, 4, 5], 'la!', { velocity: 0.98, pedal: true }],
  [['A2', 'D3', 'F3'], 0.5, [5, 2, 1], undefined, { velocity: 0.93, pedal: false, staccato: true }],
  ['A2', 0.5, 5, undefined, { velocity: 0.93, pedal: false, staccato: true }],
  [['D2', 'D3', 'A4'], 0.5, [5, 1, 2], '¡A', { velocity: 0.93, pedal: false, staccato: true }],
  [['A2', 'D3', 'F3', 'C5'], 0.5, [5, 2, 1, 4], 'bor-', { velocity: 0.93, pedal: false, staccato: true }],
  // Compás 85
  [['D2', 'D3', 'D4', 'A4', 'D5'], 1, [5, 1, 1, 4, 5], 'do', { velocity: 0.98, pedal: false }],
  [['A2', 'D3', 'F3', 'D5'], 0.5, [5, 2, 1, 5], 'ya', { velocity: 0.93, pedal: false, staccato: true }],
  ['A2', 0.5, 5, undefined, { velocity: 0.93, pedal: false, staccato: true }],
  [['D2', 'D3', 'D5'], 0.5, [5, 1, 3], 'sin', { velocity: 0.93, pedal: false, staccato: true }],
  [['A2', 'D3', 'F3', 'F5'], 0.5, [5, 2, 1, 5], 'mie-', { velocity: 0.93, pedal: false, staccato: true }],
  // Compás 86
  [['G2', 'G3', 'G4', 'D5', 'G5'], 1, [5, 1, 1, 4, 5], 'do', { velocity: 0.98, pedal: false }],
  [['D3', 'G3', 'Bb3', 'G5'], 0.5, [5, 2, 1, 5], 'por', { velocity: 0.93, pedal: false, staccato: true, hands: ['left', 'left', 'left', 'right'] }],
  ['D3', 0.5, 5, undefined, { velocity: 0.93, pedal: false, staccato: true }],
  [['G2', 'G3', 'G5'], 0.5, [5, 1, 3], 'el', { velocity: 0.93, pedal: false, staccato: true }],
  [['D3', 'G3', 'Bb3', 'A5'], 0.5, [5, 2, 1, 4], 'mar', { velocity: 0.93, pedal: false, staccato: true, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 87
  [['Bb1', 'Bb2', 'Bb4', 'F5', 'Bb5'], 1, [5, 1, 1, 4, 5], 'rum-', { velocity: 0.98, pedal: false }],
  [['F2', 'Bb2', 'D3', 'Bb5'], 0.5, [5, 2, 1, 5], 'bo al', { velocity: 0.93, pedal: false, staccato: true }],
  ['F2', 0.5, 5, undefined, { velocity: 0.93, pedal: false, staccato: true }],
  [['Bb1', 'Bb2', 'A5'], 0.5, [5, 1, 3], 'te-', { velocity: 0.93, pedal: false, staccato: true }],
  [['F2', 'Bb2', 'D3', 'G5'], 0.5, [5, 2, 1, 2], 'so-', { velocity: 0.93, pedal: false, staccato: true }],
  // Compás 88
  [['A1', 'A2', 'A4', 'E5', 'A5'], 1, [5, 1, 1, 4, 5], 'ro', { velocity: 0.98, pedal: true }],
  [['E2', 'A2', 'C#3', 'D5'], 0.5, [5, 2, 1, 1], '¡Hey!', { velocity: 0.93, pedal: false, staccato: true }],
  ['E2', 0.5, 5, undefined, { velocity: 0.93, pedal: false, staccato: true }],
  [['A1', 'A2', 'A4'], 0.5, [5, 1, 2], undefined, { velocity: 0.93, pedal: false, staccato: true }],
  [['E2', 'A2', 'C#3', 'C5'], 0.5, [5, 2, 1, 4], undefined, { velocity: 0.93, pedal: false, staccato: true }],
  // Compás 89
  [['D2', 'D3', 'D4', 'A4', 'D5'], 1, [5, 1, 1, 4, 5], undefined, { velocity: 0.98, pedal: false }],
  [['A2', 'D3', 'F3', 'D5'], 0.5, [5, 2, 1, 5], undefined, { velocity: 0.93, pedal: false, staccato: true }],
  ['A2', 0.5, 5, undefined, { velocity: 0.93, pedal: false, staccato: true }],
  [['D2', 'D3', 'D5'], 0.5, [5, 1, 3], undefined, { velocity: 0.93, pedal: false, staccato: true }],
  [['A2', 'D3', 'F3', 'E5'], 0.5, [5, 2, 1, 4], undefined, { velocity: 0.93, pedal: false, staccato: true }],
  // Compás 90
  [['Bb1', 'Bb2', 'F4', 'D5', 'F5'], 1, [5, 1, 1, 4, 5], undefined, { velocity: 0.98, pedal: false }],
  [['F2', 'Bb2', 'D3', 'F5'], 0.5, [5, 2, 1, 5], undefined, { velocity: 0.93, pedal: false, staccato: true }],
  ['F2', 0.5, 5, undefined, { velocity: 0.93, pedal: false, staccato: true }],
  [['Bb1', 'Bb2', 'F5'], 0.5, [5, 1, 3], undefined, { velocity: 0.93, pedal: false, staccato: true }],
  [['F2', 'Bb2', 'D3', 'G5'], 0.5, [5, 2, 1, 4], undefined, { velocity: 0.93, pedal: false, staccato: true }],
  // Compás 91
  [['C2', 'C3', 'E4', 'C5', 'E5'], 1, [5, 1, 1, 4, 5], undefined, { velocity: 0.98, pedal: false }],
  [['G2', 'C3', 'E3', 'E5'], 0.5, [5, 2, 1, 5], undefined, { velocity: 0.93, pedal: false, staccato: true }],
  ['G2', 0.5, 5, undefined, { velocity: 0.93, pedal: false, staccato: true }],
  [['C2', 'C3', 'D5'], 0.5, [5, 1, 3], undefined, { velocity: 0.93, pedal: false, staccato: true }],
  [['G2', 'C3', 'E3', 'C5'], 0.5, [5, 2, 1, 2], undefined, { velocity: 0.93, pedal: false, staccato: true }],
  // Compás 92
  [['D2', 'D3', 'D4', 'A4', 'D5'], 1, [5, 1, 1, 4, 5], undefined, { velocity: 0.98, pedal: false }],
  [['A2', 'D3', 'F3'], 0.5, [5, 2, 1], undefined, { velocity: 0.93, pedal: false, staccato: true }],
  ['A2', 0.5, 5, undefined, { velocity: 0.93, pedal: false, staccato: true }],
  [['D2', 'D3', 'D5'], 0.5, [5, 1, 3], undefined, { velocity: 0.93, pedal: false, staccato: true }],
  [['A2', 'D3', 'F3', 'E5'], 0.5, [5, 2, 1, 4], undefined, { velocity: 0.93, pedal: false, staccato: true }],
  // Compás 93
  [['F2', 'F3', 'F4', 'C5', 'F5'], 1, [5, 1, 1, 4, 5], undefined, { velocity: 0.98, pedal: false }],
  [['C3', 'F3', 'A3', 'F5'], 0.5, [5, 2, 1, 5], undefined, { velocity: 0.93, pedal: false, staccato: true, hands: ['left', 'left', 'left', 'right'] }],
  ['C3', 0.5, 5, undefined, { velocity: 0.93, pedal: false, staccato: true }],
  [['F2', 'F3', 'G5'], 0.5, [5, 1, 3], undefined, { velocity: 0.93, pedal: false, staccato: true }],
  [['C3', 'F3', 'A3', 'A5'], 0.5, [5, 2, 1, 4], undefined, { velocity: 0.93, pedal: false, staccato: true, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 94
  [['G2', 'G3', 'Bb4', 'G5', 'Bb5'], 1, [5, 1, 1, 4, 5], undefined, { velocity: 0.98, pedal: false }],
  [['D3', 'G3', 'Bb3', 'A5'], 0.5, [5, 2, 1, 4], undefined, { velocity: 0.93, pedal: false, staccato: true, hands: ['left', 'left', 'left', 'right'] }],
  ['D3', 0.5, 5, undefined, { velocity: 0.93, pedal: false, staccato: true }],
  [['G2', 'G3', 'G5'], 0.5, [5, 1, 3], undefined, { velocity: 0.93, pedal: false, staccato: true }],
  [['D3', 'G3', 'Bb3', 'F5'], 0.5, [5, 2, 1, 2], undefined, { velocity: 0.93, pedal: false, staccato: true, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 95
  [['C2', 'C3', 'E4', 'C5', 'E5'], 1, [5, 1, 1, 4, 5], undefined, { velocity: 0.98, pedal: false }],
  [['G2', 'C3', 'E3', 'D5'], 0.5, [5, 2, 1, 4], undefined, { velocity: 0.93, pedal: false, staccato: true }],
  ['G2', 0.5, 5, undefined, { velocity: 0.93, pedal: false, staccato: true }],
  [['C2', 'C3', 'E5'], 0.5, [5, 1, 3], undefined, { velocity: 0.93, pedal: false, staccato: true }],
  [['G2', 'C3', 'E3', 'C5'], 0.5, [5, 2, 1, 1], undefined, { velocity: 0.93, pedal: false, staccato: true }],
  // Compás 96
  [['D2', 'D3', 'D4', 'A4', 'D5'], 1, [5, 1, 1, 4, 5], undefined, { velocity: 0.98, pedal: true }],
  [['A2', 'D3', 'F3'], 0.5, [5, 2, 1], undefined, { velocity: 0.93, pedal: false, staccato: true }],
  ['A2', 0.5, 5, undefined, { velocity: 0.93, pedal: false, staccato: true }],
  [['D2', 'D3', 'A4'], 0.5, [5, 1, 2], undefined, { velocity: 0.93, pedal: false, staccato: true }],
  [['A2', 'D3', 'F3', 'C5'], 0.5, [5, 2, 1, 4], undefined, { velocity: 0.93, pedal: false, staccato: true }],
  // Compás 97 (Final)
  [['D2', 'D3', 'D4', 'A4', 'D5'], 1, [5, 1, 1, 4, 5], '💥 Final', { velocity: 0.98, pedal: false }],
  [['A2', 'D3', 'F3', 'F5'], 0.5, [5, 2, 1, 1], undefined, { velocity: 0.95, pedal: false, staccato: true }],
  ['A2', 0.5, 5, undefined, { velocity: 0.95, pedal: false, staccato: true }],
  [['D2', 'D3', 'A5'], 0.5, [5, 1, 3], undefined, { velocity: 0.95, pedal: false, staccato: true }],
  [['A2', 'D3', 'F3'], 0.5, [5, 2, 1], undefined, { velocity: 0.95, pedal: false, staccato: true }],
  // Compás 98 (Final)
  [['Bb1', 'Bb2', 'Bb4', 'F5', 'Bb5'], 1, [5, 1, 1, 4, 5], undefined, { velocity: 0.98, pedal: false }],
  [['F2', 'Bb2', 'D3', 'A5'], 0.5, [5, 2, 1, 4], undefined, { velocity: 0.95, pedal: false, staccato: true }],
  ['F2', 0.5, 5, undefined, { velocity: 0.95, pedal: false, staccato: true }],
  [['Bb1', 'Bb2', 'G5'], 0.5, [5, 1, 3], undefined, { velocity: 0.95, pedal: false, staccato: true }],
  [['F2', 'Bb2', 'D3'], 0.5, [5, 2, 1], undefined, { velocity: 0.95, pedal: false, staccato: true }],
  // Compás 99 (Final)
  [['C2', 'C3', 'C5', 'G5', 'C6'], 1, [5, 1, 1, 4, 5], undefined, { velocity: 0.98, pedal: false }],
  [['G2', 'C3', 'E3', 'G5'], 0.5, [5, 2, 1, 1], undefined, { velocity: 0.95, pedal: false, staccato: true }],
  ['G2', 0.5, 5, undefined, { velocity: 0.95, pedal: false, staccato: true }],
  [['C2', 'C3', 'E5'], 0.5, [5, 1, 3], undefined, { velocity: 0.95, pedal: false, staccato: true }],
  [['G2', 'C3', 'E3'], 0.5, [5, 2, 1], undefined, { velocity: 0.95, pedal: false, staccato: true }],
  // Compás 100 (Final)
  [['D2', 'D3', 'A4', 'F5', 'A5'], 1, [5, 1, 1, 4, 5], undefined, { velocity: 0.98, pedal: false }],
  [['A2', 'D3', 'F3'], 0.5, [5, 2, 1], undefined, { velocity: 0.95, pedal: false, staccato: true }],
  ['A2', 0.5, 5, undefined, { velocity: 0.95, pedal: false, staccato: true }],
  [['D2', 'D3', 'D5'], 0.5, [5, 1, 3], undefined, { velocity: 0.95, pedal: false, staccato: true }],
  [['A2', 'D3', 'F3'], 0.5, [5, 2, 1], undefined, { velocity: 0.95, pedal: false, staccato: true }],
  // Compás 101 (Final)
  [['Bb1', 'Bb2', 'Bb4', 'F5', 'Bb5'], 1, [5, 1, 1, 4, 5], undefined, { velocity: 0.98, pedal: false }],
  [['F2', 'Bb2', 'D3', 'F5'], 0.5, [5, 2, 1, 1], undefined, { velocity: 0.95, pedal: false, staccato: true }],
  ['F2', 0.5, 5, undefined, { velocity: 0.95, pedal: false, staccato: true }],
  [['Bb1', 'Bb2', 'D5'], 0.5, [5, 1, 3], undefined, { velocity: 0.95, pedal: false, staccato: true }],
  [['F2', 'Bb2', 'D3'], 0.5, [5, 2, 1], undefined, { velocity: 0.95, pedal: false, staccato: true }],
  // Compás 102 (Final)
  [['G2', 'G3', 'G4', 'D5', 'G5'], 1, [5, 1, 1, 4, 5], undefined, { velocity: 0.98, pedal: false }],
  [['D3', 'G3', 'Bb3', 'Bb5'], 0.5, [5, 2, 1, 1], undefined, { velocity: 0.95, pedal: false, staccato: true, hands: ['left', 'left', 'left', 'right'] }],
  ['D3', 0.5, 5, undefined, { velocity: 0.95, pedal: false, staccato: true }],
  [['G2', 'G3', 'D6'], 0.5, [5, 1, 3], undefined, { velocity: 0.95, pedal: false, staccato: true }],
  [['D3', 'G3', 'Bb3'], 0.5, [5, 2, 1], undefined, { velocity: 0.95, pedal: false, staccato: true, hands: ['left', 'left', 'left'] }],
  // Compás 103 (Final)
  [['A1', 'A2', 'C#5', 'A5', 'C#6'], 1, [5, 1, 1, 4, 5], undefined, { velocity: 0.98, pedal: false }],
  [['E2', 'A2', 'C#3', 'A5'], 0.5, [5, 2, 1, 3], undefined, { velocity: 0.95, pedal: false, staccato: true }],
  ['E2', 0.5, 5, undefined, { velocity: 0.95, pedal: false, staccato: true }],
  [['A1', 'A2', 'E5'], 0.5, [5, 1, 3], undefined, { velocity: 0.95, pedal: false, staccato: true }],
  [['E2', 'A2', 'C#3'], 0.5, [5, 2, 1], undefined, { velocity: 0.95, pedal: false, staccato: true }],
  // Compás 104 (Final)
  [['D2', 'D3', 'D5', 'A5', 'D6'], 1, [5, 1, 1, 4, 5], undefined, { velocity: 0.98, pedal: false }],
  [['A2', 'D3', 'F3'], 0.5, [5, 2, 1], undefined, { velocity: 0.95, pedal: false, staccato: true }],
  ['A2', 0.5, 5, undefined, { velocity: 0.95, pedal: false, staccato: true }],
  [['D2', 'D3', 'A5'], 0.5, [5, 1, 3], undefined, { velocity: 0.95, pedal: false, staccato: true }],
  [['A2', 'D3', 'F3'], 0.5, [5, 2, 1], undefined, { velocity: 0.95, pedal: false, staccato: true }],
  // Compás 105 (Final)
  [['Bb1', 'Bb2', 'Bb4', 'F5', 'Bb5'], 1, [5, 1, 1, 4, 5], undefined, { velocity: 0.98, pedal: false }],
  [['F2', 'Bb2', 'D3', 'D6'], 0.5, [5, 2, 1, 1], undefined, { velocity: 0.95, pedal: false, staccato: true }],
  ['F2', 0.5, 5, undefined, { velocity: 0.95, pedal: false, staccato: true }],
  [['Bb1', 'Bb2', 'Bb5'], 0.5, [5, 1, 3], undefined, { velocity: 0.95, pedal: false, staccato: true }],
  [['F2', 'Bb2', 'D3'], 0.5, [5, 2, 1], undefined, { velocity: 0.95, pedal: false, staccato: true }],
  // Compás 106 (Final)
  [['C2', 'C3', 'C5', 'G5', 'C6'], 1, [5, 1, 1, 4, 5], undefined, { velocity: 0.98, pedal: false }],
  [['G2', 'C3', 'E3', 'G5'], 0.5, [5, 2, 1, 1], undefined, { velocity: 0.95, pedal: false, staccato: true }],
  ['G2', 0.5, 5, undefined, { velocity: 0.95, pedal: false, staccato: true }],
  [['C2', 'C3', 'E5'], 0.5, [5, 1, 3], undefined, { velocity: 0.95, pedal: false, staccato: true }],
  [['G2', 'C3', 'E3'], 0.5, [5, 2, 1], undefined, { velocity: 0.95, pedal: false, staccato: true }],
  // Compás 107 (Final)
  [['A1', 'A2', 'A4', 'E5', 'A5'], 1, [5, 1, 1, 4, 5], undefined, { velocity: 0.98, pedal: false }],
  [['E2', 'A2', 'C#3', 'C#6'], 0.5, [5, 2, 1, 1], undefined, { velocity: 0.95, pedal: false, staccato: true }],
  ['E2', 0.5, 5, undefined, { velocity: 0.95, pedal: false, staccato: true }],
  [['A1', 'A2', 'E6'], 0.5, [5, 1, 3], undefined, { velocity: 0.95, pedal: false, staccato: true }],
  [['E2', 'A2', 'C#3'], 0.5, [5, 2, 1], undefined, { velocity: 0.95, pedal: false, staccato: true }],
  // Compás 108 (Final)
  [['D2', 'A2', 'D5', 'A5', 'D6'], 2, [5, 2, 1, 4, 5], '🏴‍☠️', { velocity: 0.98, pedal: true }],
];
