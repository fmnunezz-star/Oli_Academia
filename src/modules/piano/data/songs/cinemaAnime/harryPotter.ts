import type { SongStepInput } from '../../songbookHelper';

/**
 * Hedwig's Theme (Harry Potter) — John Williams
 * Versión COMPLETA para piano (110 compases en 3/4, anacrusa de 1 tiempo, Mi menor)
 * Estructura: Intro celesta misteriosa → Tema A → Tema B → Variación A →
 * Pasaje cromático en vuelo → Reprise Orquestal en octavas → Coda de celesta.
 */

export const HARRY_POTTER_EASY_BPM = 112;
export const HARRY_POTTER_MEDIUM_BPM = 122;
export const HARRY_POTTER_HARD_BPM = 128;

export const HARRY_POTTER_EASY_ITEMS: SongStepInput[] = [
  // Anacrusa (1 tiempo)
  ['B4', 1, 2, '🦉', { velocity: 0.44, pedal: false }],
  // Compás 1 (Intro)
  ['E5', 1, 5, undefined, { velocity: 0.45 }],
  ['G5', 1, 1, undefined, { velocity: 0.41 }],
  ['B5', 1, 3, undefined, { velocity: 0.41 }],
  // Compás 2 (Intro)
  ['F#5', 1, 2, undefined, { velocity: 0.46 }],
  ['G5', 1, 3, undefined, { velocity: 0.42 }],
  ['E5', 1, 1, undefined, { velocity: 0.42 }],
  // Compás 3 (Intro)
  ['G5', 1, 3, undefined, { velocity: 0.47 }],
  ['B5', 1, 5, undefined, { velocity: 0.43 }],
  ['E6', 1, 1, undefined, { velocity: 0.43 }],
  // Compás 4 (Intro)
  ['D#6', 2, 4, undefined, { velocity: 0.49 }],
  ['B5', 1, 2, undefined, { velocity: 0.45 }],
  // Compás 5 (Intro)
  ['B5', 1, 2, undefined, { velocity: 0.51 }],
  ['E6', 1, 5, undefined, { velocity: 0.47 }],
  ['G6', 1, 1, undefined, { velocity: 0.47 }],
  // Compás 6 (Intro)
  ['F6', 2, 4, undefined, { velocity: 0.52 }],
  ['C6', 1, 1, undefined, { velocity: 0.48 }],
  // Compás 7 (Intro)
  ['D#5', 1, 5, undefined, { velocity: 0.54 }],
  ['F#5', 1, 1, undefined, { velocity: 0.49 }],
  ['B5', 1, 5, undefined, { velocity: 0.49 }],
  // Compás 8 (Intro)
  ['E5', 2, 1, undefined, { velocity: 0.55 }],
  ['B4', 1, 5, undefined, { velocity: 0.51 }],
  // Compás 9
  ['E5', 1.5, 1, 'Ma-', { velocity: 0.53 }],
  ['G5', 0.5, 3, 'gia', { velocity: 0.49 }],
  ['F#5', 1, 2, 'hoy', { velocity: 0.49 }],
  // Compás 10
  ['E5', 2, 1, undefined, { velocity: 0.53 }],
  ['B5', 1, 5, undefined, { velocity: 0.49 }],
  // Compás 11
  ['A5', 3, 4, undefined, { velocity: 0.53 }],
  // Compás 12
  ['F#5', 3, 2, undefined, { velocity: 0.53 }],
  // Compás 13
  ['E5', 1.5, 1, undefined, { velocity: 0.53 }],
  ['G5', 0.5, 3, undefined, { velocity: 0.49 }],
  ['F#5', 1, 2, undefined, { velocity: 0.49 }],
  // Compás 14
  ['D#5', 2, 1, undefined, { velocity: 0.53 }],
  ['F5', 1, 2, undefined, { velocity: 0.49 }],
  // Compás 15
  ['B4', 2, 1, undefined, { velocity: 0.53 }],
  ['B4', 1, 1, undefined, { velocity: 0.49 }],
  // Compás 16
  ['E5', 1.5, 5, undefined, { velocity: 0.53 }],
  ['G5', 0.5, 1, undefined, { velocity: 0.49 }],
  ['F#5', 1, 4, undefined, { velocity: 0.49 }],
  // Compás 17
  ['E5', 2, 3, undefined, { velocity: 0.53 }],
  ['B5', 1, 4, undefined, { velocity: 0.49 }],
  // Compás 18
  ['D6', 2, 5, undefined, { velocity: 0.53 }],
  ['C#6', 1, 4, undefined, { velocity: 0.49 }],
  // Compás 19
  ['C6', 2, 3, undefined, { velocity: 0.53 }],
  ['G#5', 1, 1, undefined, { velocity: 0.49 }],
  // Compás 20
  ['C6', 1.5, 3, undefined, { velocity: 0.53 }],
  ['B5', 0.5, 2, undefined, { velocity: 0.49 }],
  ['A#5', 1, 1, undefined, { velocity: 0.49 }],
  // Compás 21
  ['F#5', 2, 5, undefined, { velocity: 0.53 }],
  ['E5', 1, 4, undefined, { velocity: 0.49 }],
  // Compás 22
  ['D#5', 2, 3, undefined, { velocity: 0.53 }],
  ['F#5', 1, 5, undefined, { velocity: 0.49 }],
  // Compás 23
  ['E5', 2, 4, undefined, { velocity: 0.53 }],
  ['G5', 1, 5, undefined, { velocity: 0.49 }],
  // Compás 24
  ['B5', 2, 1, undefined, { velocity: 0.53 }],
  ['G5', 1, 5, undefined, { velocity: 0.49 }],
  // Compás 25
  ['B5', 2, 1, '🪄 Tema B', { velocity: 0.59 }],
  ['G5', 1, 5, undefined, { velocity: 0.55 }],
  // Compás 26
  ['B5', 2, 1, undefined, { velocity: 0.59 }],
  ['G5', 1, 5, undefined, { velocity: 0.55 }],
  // Compás 27
  ['C6', 2, 1, undefined, { velocity: 0.59 }],
  ['B5', 1, 4, undefined, { velocity: 0.55 }],
  // Compás 28
  ['A#5', 2, 3, undefined, { velocity: 0.59 }],
  ['F#5', 1, 1, undefined, { velocity: 0.55 }],
  // Compás 29
  ['G5', 1.5, 2, undefined, { velocity: 0.59 }],
  ['B5', 0.5, 4, undefined, { velocity: 0.55 }],
  ['A#5', 1, 3, undefined, { velocity: 0.55 }],
  // Compás 30
  ['A#4', 2, 1, undefined, { velocity: 0.59 }],
  ['B4', 1, 2, undefined, { velocity: 0.55 }],
  // Compás 31
  ['B5', 2, 5, undefined, { velocity: 0.59 }],
  ['G5', 1, 3, undefined, { velocity: 0.55 }],
  // Compás 32
  ['B5', 2, 5, undefined, { velocity: 0.59 }],
  ['G5', 1, 3, undefined, { velocity: 0.55 }],
  // Compás 33
  ['D6', 2, 4, undefined, { velocity: 0.59 }],
  ['C#6', 1, 3, undefined, { velocity: 0.55 }],
  // Compás 34
  ['C6', 2, 2, undefined, { velocity: 0.59 }],
  ['G#5', 1, 1, undefined, { velocity: 0.55 }],
  // Compás 35
  ['C6', 1.5, 3, undefined, { velocity: 0.59 }],
  ['B5', 0.5, 2, undefined, { velocity: 0.55 }],
  ['A#5', 1, 1, undefined, { velocity: 0.55 }],
  // Compás 36
  ['A#4', 2, 5, undefined, { velocity: 0.59 }],
  ['G5', 1, 1, undefined, { velocity: 0.55 }],
  // Compás 37
  ['E5', 2, 5, undefined, { velocity: 0.59 }],
  ['B4', 1, 1, undefined, { velocity: 0.55 }],
  // Compás 38
  ['E5', 1.5, 5, undefined, { velocity: 0.59 }],
  ['G5', 0.5, 1, undefined, { velocity: 0.55 }],
  ['F#5', 1, 4, undefined, { velocity: 0.55 }],
  // Compás 39
  ['D#5', 2, 2, undefined, { velocity: 0.59 }],
  ['F#5', 1, 4, undefined, { velocity: 0.55 }],
  // Compás 40
  ['E5', 2, 3, undefined, { velocity: 0.59 }],
  ['B4', 1, 2, undefined, { velocity: 0.55 }],
  // Compás 41
  ['E5', 1.5, 5, 'Ma-', { velocity: 0.55 }],
  ['G5', 0.5, 1, 'gia', { velocity: 0.51 }],
  ['F#5', 1, 4, 'hoy', { velocity: 0.51 }],
  // Compás 42
  ['E5', 2, 3, undefined, { velocity: 0.55 }],
  ['B5', 1, 4, undefined, { velocity: 0.51 }],
  // Compás 43
  ['A5', 3, 3, undefined, { velocity: 0.55 }],
  // Compás 44
  ['F#5', 3, 1, undefined, { velocity: 0.55 }],
  // Compás 45
  ['E5', 1.5, 4, undefined, { velocity: 0.55 }],
  ['G5', 0.5, 5, undefined, { velocity: 0.51 }],
  ['F#5', 1, 4, undefined, { velocity: 0.51 }],
  // Compás 46
  ['D#5', 2, 2, undefined, { velocity: 0.55 }],
  ['F5', 1, 3, undefined, { velocity: 0.51 }],
  // Compás 47
  ['B4', 2, 2, undefined, { velocity: 0.55 }],
  ['B4', 1, 2, undefined, { velocity: 0.51 }],
  // Compás 48
  ['E5', 1.5, 5, undefined, { velocity: 0.55 }],
  ['G5', 0.5, 1, undefined, { velocity: 0.51 }],
  ['F#5', 1, 4, undefined, { velocity: 0.51 }],
  // Compás 49
  ['E5', 2, 3, undefined, { velocity: 0.55 }],
  ['B5', 1, 4, undefined, { velocity: 0.51 }],
  // Compás 50
  ['D6', 2, 5, undefined, { velocity: 0.55 }],
  ['C#6', 1, 4, undefined, { velocity: 0.51 }],
  // Compás 51
  ['C6', 2, 3, undefined, { velocity: 0.55 }],
  ['G#5', 1, 1, undefined, { velocity: 0.51 }],
  // Compás 52
  ['C6', 1.5, 3, undefined, { velocity: 0.55 }],
  ['B5', 0.5, 2, undefined, { velocity: 0.51 }],
  ['A#5', 1, 1, undefined, { velocity: 0.51 }],
  // Compás 53
  ['F#5', 2, 5, undefined, { velocity: 0.55 }],
  ['E5', 1, 4, undefined, { velocity: 0.51 }],
  // Compás 54
  ['D#5', 2, 3, undefined, { velocity: 0.55 }],
  ['F#5', 1, 5, undefined, { velocity: 0.51 }],
  // Compás 55
  ['E5', 2, 4, undefined, { velocity: 0.55 }],
  ['G5', 1, 5, undefined, { velocity: 0.51 }],
  // Compás 56
  ['B5', 2, 1, undefined, { velocity: 0.55 }],
  ['G5', 1, 5, undefined, { velocity: 0.51 }],
  // Compás 57 (Cromática)
  ['E5', 0.5, 3, '🧹 Vuelo crom.', { velocity: 0.57 }],
  ['F5', 0.5, 4, undefined, { velocity: 0.53 }],
  ['F#5', 0.5, 5, undefined, { velocity: 0.53 }],
  ['G5', 0.5, 2, undefined, { velocity: 0.53 }],
  ['G#5', 0.5, 3, undefined, { velocity: 0.53 }],
  ['A5', 0.5, 4, undefined, { velocity: 0.53 }],
  // Compás 58 (Cromática)
  ['F5', 0.5, 2, undefined, { velocity: 0.58 }],
  ['F#5', 0.5, 3, undefined, { velocity: 0.54 }],
  ['G5', 0.5, 4, undefined, { velocity: 0.54 }],
  ['G#5', 0.5, 5, undefined, { velocity: 0.54 }],
  ['A5', 0.5, 2, undefined, { velocity: 0.54 }],
  ['A#5', 0.5, 3, undefined, { velocity: 0.54 }],
  // Compás 59 (Cromática)
  ['F#5', 0.5, 1, undefined, { velocity: 0.6 }],
  ['G5', 0.5, 2, undefined, { velocity: 0.56 }],
  ['G#5', 0.5, 3, undefined, { velocity: 0.56 }],
  ['A5', 0.5, 4, undefined, { velocity: 0.56 }],
  ['A#5', 0.5, 5, undefined, { velocity: 0.56 }],
  ['B5', 0.5, 2, undefined, { velocity: 0.56 }],
  // Compás 60 (Cromática)
  ['G5', 0.5, 1, undefined, { velocity: 0.61 }],
  ['G#5', 0.5, 2, undefined, { velocity: 0.57 }],
  ['A5', 0.5, 3, undefined, { velocity: 0.57 }],
  ['A#5', 0.5, 4, undefined, { velocity: 0.57 }],
  ['B5', 0.5, 5, undefined, { velocity: 0.57 }],
  ['C6', 0.5, 2, undefined, { velocity: 0.57 }],
  // Compás 61 (Cromática)
  ['B5', 0.5, 1, undefined, { velocity: 0.63 }],
  ['A5', 0.5, 4, undefined, { velocity: 0.59 }],
  ['G#5', 0.5, 3, undefined, { velocity: 0.59 }],
  ['G5', 0.5, 2, undefined, { velocity: 0.59 }],
  ['F#5', 0.5, 1, undefined, { velocity: 0.59 }],
  ['F5', 0.5, 4, undefined, { velocity: 0.59 }],
  // Compás 62 (Cromática)
  ['A#5', 0.5, 5, undefined, { velocity: 0.65 }],
  ['A5', 0.5, 4, undefined, { velocity: 0.6 }],
  ['G#5', 0.5, 3, undefined, { velocity: 0.6 }],
  ['G5', 0.5, 2, undefined, { velocity: 0.6 }],
  ['F#5', 0.5, 1, undefined, { velocity: 0.6 }],
  ['F5', 0.5, 4, undefined, { velocity: 0.6 }],
  // Compás 63 (Cromática)
  ['A5', 0.5, 5, undefined, { velocity: 0.66 }],
  ['G#5', 0.5, 4, undefined, { velocity: 0.62 }],
  ['G5', 0.5, 3, undefined, { velocity: 0.62 }],
  ['F#5', 0.5, 2, undefined, { velocity: 0.62 }],
  ['F5', 0.5, 1, undefined, { velocity: 0.62 }],
  ['E5', 0.5, 4, undefined, { velocity: 0.62 }],
  // Compás 64 (Cromática)
  ['D#5', 1, 3, undefined, { velocity: 0.68 }],
  ['F#5', 1, 5, undefined, { velocity: 0.64 }],
  ['B5', 1, 1, undefined, { velocity: 0.64 }],
  // Compás 65 (Cromática)
  ['E5', 0.5, 5, undefined, { velocity: 0.69 }],
  ['G5', 0.5, 1, undefined, { velocity: 0.65 }],
  ['B5', 0.5, 3, undefined, { velocity: 0.65 }],
  ['E6', 0.5, 4, undefined, { velocity: 0.65 }],
  ['B5', 0.5, 1, undefined, { velocity: 0.65 }],
  ['G5', 0.5, 5, undefined, { velocity: 0.65 }],
  // Compás 66 (Cromática)
  ['F5', 0.5, 4, undefined, { velocity: 0.71 }],
  ['A5', 0.5, 5, undefined, { velocity: 0.67 }],
  ['C6', 0.5, 1, undefined, { velocity: 0.67 }],
  ['F6', 0.5, 5, undefined, { velocity: 0.67 }],
  ['C6', 0.5, 1, undefined, { velocity: 0.67 }],
  ['A5', 0.5, 5, undefined, { velocity: 0.67 }],
  // Compás 67 (Cromática)
  ['F#5', 0.5, 3, undefined, { velocity: 0.72 }],
  ['A5', 0.5, 5, undefined, { velocity: 0.68 }],
  ['C#6', 0.5, 1, undefined, { velocity: 0.68 }],
  ['F#6', 0.5, 5, undefined, { velocity: 0.68 }],
  ['C#6', 0.5, 1, undefined, { velocity: 0.68 }],
  ['A5', 0.5, 5, undefined, { velocity: 0.68 }],
  // Compás 68 (Cromática)
  ['G5', 0.5, 4, undefined, { velocity: 0.73 }],
  ['B5', 0.5, 5, undefined, { velocity: 0.69 }],
  ['D6', 0.5, 1, undefined, { velocity: 0.69 }],
  ['G6', 0.5, 5, undefined, { velocity: 0.69 }],
  ['D6', 0.5, 1, undefined, { velocity: 0.69 }],
  ['B5', 0.5, 5, undefined, { velocity: 0.69 }],
  // Compás 69 (Cromática)
  ['C6', 1, 2, undefined, { velocity: 0.75 }],
  ['B5', 1, 1, undefined, { velocity: 0.71 }],
  ['A5', 1, 4, undefined, { velocity: 0.71 }],
  // Compás 70 (Cromática)
  ['D#6', 1, 5, undefined, { velocity: 0.76 }],
  ['C#6', 1, 4, undefined, { velocity: 0.72 }],
  ['B5', 1, 3, undefined, { velocity: 0.72 }],
  // Compás 71 (Cromática)
  ['F#5', 1, 2, undefined, { velocity: 0.78 }],
  ['B5', 1, 5, undefined, { velocity: 0.74 }],
  ['D#6', 1, 1, undefined, { velocity: 0.74 }],
  // Compás 72 (Cromática)
  ['B5', 2, 5, undefined, { velocity: 0.79 }],
  ['B4', 1, 1, undefined, { velocity: 0.75 }],
  // Compás 73
  ['E5', 1.5, 5, 'Ma-', { velocity: 0.75 }],
  ['G5', 0.5, 1, 'gia', { velocity: 0.71 }],
  ['F#5', 1, 4, 'hoy', { velocity: 0.71 }],
  // Compás 74
  ['E5', 2, 3, undefined, { velocity: 0.75 }],
  ['B5', 1, 4, undefined, { velocity: 0.71 }],
  // Compás 75
  ['A5', 3, 3, undefined, { velocity: 0.75 }],
  // Compás 76
  ['F#5', 3, 1, undefined, { velocity: 0.75 }],
  // Compás 77
  ['E5', 1.5, 4, undefined, { velocity: 0.75 }],
  ['G5', 0.5, 5, undefined, { velocity: 0.71 }],
  ['F#5', 1, 4, undefined, { velocity: 0.71 }],
  // Compás 78
  ['D#5', 2, 2, undefined, { velocity: 0.75 }],
  ['F5', 1, 3, undefined, { velocity: 0.71 }],
  // Compás 79
  ['B4', 2, 2, undefined, { velocity: 0.75 }],
  ['B4', 1, 2, undefined, { velocity: 0.71 }],
  // Compás 80
  ['E5', 1.5, 5, undefined, { velocity: 0.75 }],
  ['G5', 0.5, 1, undefined, { velocity: 0.71 }],
  ['F#5', 1, 4, undefined, { velocity: 0.71 }],
  // Compás 81
  ['E5', 2, 3, undefined, { velocity: 0.75 }],
  ['B5', 1, 4, undefined, { velocity: 0.71 }],
  // Compás 82
  ['D6', 2, 5, undefined, { velocity: 0.75 }],
  ['C#6', 1, 4, undefined, { velocity: 0.71 }],
  // Compás 83
  ['C6', 2, 3, undefined, { velocity: 0.75 }],
  ['G#5', 1, 1, undefined, { velocity: 0.71 }],
  // Compás 84
  ['C6', 1.5, 3, undefined, { velocity: 0.75 }],
  ['B5', 0.5, 2, undefined, { velocity: 0.71 }],
  ['A#5', 1, 1, undefined, { velocity: 0.71 }],
  // Compás 85
  ['F#5', 2, 5, undefined, { velocity: 0.75 }],
  ['E5', 1, 4, undefined, { velocity: 0.71 }],
  // Compás 86
  ['D#5', 2, 3, undefined, { velocity: 0.75 }],
  ['F#5', 1, 5, undefined, { velocity: 0.71 }],
  // Compás 87
  ['E5', 2, 4, undefined, { velocity: 0.75 }],
  ['G5', 1, 5, undefined, { velocity: 0.71 }],
  // Compás 88
  ['B5', 2, 1, undefined, { velocity: 0.75 }],
  ['G5', 1, 5, undefined, { velocity: 0.71 }],
  // Compás 89 (Clímax)
  ['B5', 2, 1, undefined, { velocity: 0.75 }],
  ['G5', 1, 5, undefined, { velocity: 0.71 }],
  // Compás 90 (Clímax)
  ['B5', 2, 1, undefined, { velocity: 0.75 }],
  ['G5', 1, 5, undefined, { velocity: 0.71 }],
  // Compás 91 (Clímax)
  ['C6', 2, 1, undefined, { velocity: 0.75 }],
  ['B5', 1, 4, undefined, { velocity: 0.71 }],
  // Compás 92 (Clímax)
  ['A#5', 2, 3, undefined, { velocity: 0.75 }],
  ['F#5', 1, 1, undefined, { velocity: 0.71 }],
  // Compás 93 (Clímax)
  ['G5', 1.5, 2, undefined, { velocity: 0.75 }],
  ['B5', 0.5, 4, undefined, { velocity: 0.71 }],
  ['A#5', 1, 3, undefined, { velocity: 0.71 }],
  // Compás 94 (Clímax)
  ['A#4', 2, 1, undefined, { velocity: 0.75 }],
  ['B4', 1, 2, undefined, { velocity: 0.71 }],
  // Compás 95 (Clímax)
  ['B5', 2, 5, undefined, { velocity: 0.75 }],
  ['E6', 1, 1, undefined, { velocity: 0.71 }],
  // Compás 96 (Clímax)
  ['G6', 2, 3, undefined, { velocity: 0.75 }],
  ['F#6', 1, 2, undefined, { velocity: 0.71 }],
  // Compás 97 (Coda)
  ['E6', 1.5, 1, '🌌 Coda', { velocity: 0.61 }],
  ['G6', 0.5, 3, undefined, { velocity: 0.57 }],
  ['F#6', 1, 2, undefined, { velocity: 0.57 }],
  // Compás 98 (Coda)
  ['E6', 2, 1, undefined, { velocity: 0.59 }],
  ['B5', 1, 5, undefined, { velocity: 0.55 }],
  // Compás 99 (Coda)
  ['C6', 2, 2, undefined, { velocity: 0.57 }],
  ['G#5', 1, 1, undefined, { velocity: 0.53 }],
  // Compás 100 (Coda)
  ['B5', 2, 3, undefined, { velocity: 0.55 }],
  ['F#5', 1, 2, undefined, { velocity: 0.51 }],
  // Compás 101 (Coda)
  ['E5', 1.5, 1, undefined, { velocity: 0.53 }],
  ['G5', 0.5, 3, undefined, { velocity: 0.49 }],
  ['F#5', 1, 2, undefined, { velocity: 0.49 }],
  // Compás 102 (Coda)
  ['E5', 2, 1, undefined, { velocity: 0.51 }],
  ['B4', 1, 5, undefined, { velocity: 0.47 }],
  // Compás 103 (Coda)
  ['C5', 2, 2, undefined, { velocity: 0.49 }],
  ['A4', 1, 1, undefined, { velocity: 0.45 }],
  // Compás 104 (Coda)
  ['B4', 2, 2, undefined, { velocity: 0.47 }],
  ['E5', 1, 5, undefined, { velocity: 0.43 }],
  // Compás 105 (Coda)
  ['D#5', 2, 4, undefined, { velocity: 0.45 }],
  ['F#5', 1, 5, undefined, { velocity: 0.41 }],
  // Compás 106 (Coda)
  ['G5', 2, 2, undefined, { velocity: 0.43 }],
  ['F#5', 1, 1, undefined, { velocity: 0.39 }],
  // Compás 107 (Coda)
  ['E5', 3, 4, undefined, { velocity: 0.41 }],
  // Compás 108 (Coda)
  ['B5', 2, 5, undefined, { velocity: 0.39 }],
  ['E6', 1, 1, undefined, { velocity: 0.35 }],
  // Compás 109 (Coda)
  ['D#5', 1, 5, undefined, { velocity: 0.37 }],
  ['F#5', 1, 1, undefined, { velocity: 0.33 }],
  ['B4', 1, 5, undefined, { velocity: 0.33 }],
  // Compás 110 (Coda)
  ['E5', 2, 1, '🦉', { velocity: 0.35, pedal: true }],
];

export const HARRY_POTTER_MEDIUM_ITEMS: SongStepInput[] = [
  // Anacrusa (1 tiempo)
  ['B4', 1, 2, '🦉', { velocity: 0.48, pedal: false }],
  // Compás 1 (Intro)
  [['E3', 'E5'], 1, [3, 5], undefined, { velocity: 0.52, pedal: true }],
  [['B3', 'G5'], 1, [1, 1], undefined, { velocity: 0.45, pedal: false, hands: ['left', 'right'] }],
  [['E4', 'B5'], 1, [2, 3], undefined, { velocity: 0.45, pedal: false, hands: ['left', 'right'] }],
  // Compás 2 (Intro)
  [['E3', 'F#5'], 1, [5, 2], undefined, { velocity: 0.53, pedal: true }],
  [['B3', 'G5'], 1, [1, 3], undefined, { velocity: 0.46, pedal: false, hands: ['left', 'right'] }],
  [['E4', 'E5'], 1, [2, 1], undefined, { velocity: 0.46, pedal: false, hands: ['left', 'right'] }],
  // Compás 3 (Intro)
  [['C3', 'G5'], 1, [5, 3], undefined, { velocity: 0.55, pedal: true }],
  [['G3', 'B5'], 1, [1, 5], undefined, { velocity: 0.47, pedal: false }],
  [['C4', 'E6'], 1, [2, 1], undefined, { velocity: 0.47, pedal: false, hands: ['left', 'right'] }],
  // Compás 4 (Intro)
  [['B2', 'D#6'], 1, [5, 4], undefined, { velocity: 0.56, pedal: true }],
  ['F#3', 1, 1, undefined, { velocity: 0.49, pedal: false }],
  [['B3', 'B5'], 1, [2, 3], undefined, { velocity: 0.49, pedal: false, hands: ['left', 'right'] }],
  // Compás 5 (Intro)
  [['E3', 'B5'], 1, [5, 3], undefined, { velocity: 0.58, pedal: true }],
  [['B3', 'E6'], 1, [1, 4], undefined, { velocity: 0.51, pedal: false, hands: ['left', 'right'] }],
  [['E4', 'G6'], 1, [2, 5], undefined, { velocity: 0.51, pedal: false, hands: ['left', 'right'] }],
  // Compás 6 (Intro)
  [['F3', 'F6'], 1, [5, 4], undefined, { velocity: 0.59, pedal: false }],
  ['C4', 1, 1, undefined, { velocity: 0.52, pedal: false, hands: ['left'] }],
  [['C4', 'C6'], 1, [1, 3], undefined, { velocity: 0.52, pedal: false, hands: ['left', 'right'] }],
  // Compás 7 (Intro)
  [['B2', 'D#5'], 1, [5, 1], undefined, { velocity: 0.61, pedal: true }],
  [['F#3', 'F#5'], 1, [1, 3], undefined, { velocity: 0.54, pedal: false }],
  [['B3', 'B5'], 1, [2, 4], undefined, { velocity: 0.54, pedal: false, hands: ['left', 'right'] }],
  // Compás 8 (Intro)
  [['E3', 'E5'], 1, [5, 1], undefined, { velocity: 0.62, pedal: true }],
  ['B3', 1, 1, undefined, { velocity: 0.55, pedal: false, hands: ['left'] }],
  [['E4', 'B4'], 1, [2, 2], undefined, { velocity: 0.55, pedal: false, hands: ['left', 'right'] }],
  // Compás 9
  [['E3', 'E5'], 1, [5, 5], 'Ma-', { velocity: 0.62, pedal: true }],
  ['B3', 0.5, 1, undefined, { velocity: 0.55, pedal: false, hands: ['left'] }],
  ['G5', 0.5, 3, 'gia', { velocity: 0.55 }],
  [['E4', 'F#5'], 1, [3, 2], 'hoy', { velocity: 0.55, pedal: false, hands: ['left', 'right'] }],
  // Compás 10
  [['E3', 'E5'], 1, [5, 1], undefined, { velocity: 0.62, pedal: true }],
  ['B3', 1, 1, undefined, { velocity: 0.55, pedal: false, hands: ['left'] }],
  [['E4', 'B5'], 1, [2, 3], undefined, { velocity: 0.55, pedal: false, hands: ['left', 'right'] }],
  // Compás 11
  [['A2', 'A5'], 1, [5, 2], undefined, { velocity: 0.62, pedal: true }],
  ['E3', 1, 1, undefined, { velocity: 0.55, pedal: false }],
  ['A3', 1, 2, undefined, { velocity: 0.55, pedal: false, hands: ['left'] }],
  // Compás 12
  [['B2', 'F#5'], 1, [5, 3], undefined, { velocity: 0.62, pedal: true }],
  ['F#3', 1, 1, undefined, { velocity: 0.55, pedal: false }],
  ['B3', 1, 2, undefined, { velocity: 0.55, pedal: false, hands: ['left'] }],
  // Compás 13
  [['E3', 'E5'], 1, [5, 3], undefined, { velocity: 0.62, pedal: true }],
  ['B3', 0.5, 1, undefined, { velocity: 0.55, pedal: false, hands: ['left'] }],
  ['G5', 0.5, 3, undefined, { velocity: 0.55 }],
  [['E4', 'F#5'], 1, [3, 2], undefined, { velocity: 0.55, pedal: false, hands: ['left', 'right'] }],
  // Compás 14
  [['C3', 'D#5'], 1, [5, 1], undefined, { velocity: 0.62, pedal: false }],
  ['G3', 1, 1, undefined, { velocity: 0.55, pedal: false }],
  [['C4', 'F5'], 1, [2, 3], undefined, { velocity: 0.55, pedal: false, hands: ['left', 'right'] }],
  // Compás 15
  [['E3', 'B4'], 1, [5, 2], undefined, { velocity: 0.62, pedal: true }],
  ['B3', 1, 1, undefined, { velocity: 0.55, pedal: false, hands: ['left'] }],
  [['E4', 'B4'], 1, [2, 2], undefined, { velocity: 0.55, pedal: false, hands: ['left', 'right'] }],
  // Compás 16
  [['E3', 'E5'], 1, [5, 5], undefined, { velocity: 0.62, pedal: true }],
  ['B3', 0.5, 1, undefined, { velocity: 0.55, pedal: false, hands: ['left'] }],
  ['G5', 0.5, 3, undefined, { velocity: 0.55 }],
  [['E4', 'F#5'], 1, [3, 2], undefined, { velocity: 0.55, pedal: false, hands: ['left', 'right'] }],
  // Compás 17
  [['E3', 'E5'], 1, [5, 1], undefined, { velocity: 0.62, pedal: true }],
  ['B3', 1, 1, undefined, { velocity: 0.55, pedal: false, hands: ['left'] }],
  [['E4', 'B5'], 1, [2, 3], undefined, { velocity: 0.55, pedal: false, hands: ['left', 'right'] }],
  // Compás 18
  [['D3', 'D6'], 1, [5, 5], undefined, { velocity: 0.62, pedal: false }],
  ['A3', 1, 1, undefined, { velocity: 0.55, pedal: false, hands: ['left'] }],
  [['D4', 'C#6'], 1, [2, 3], undefined, { velocity: 0.55, pedal: false, hands: ['left', 'right'] }],
  // Compás 19
  [['C3', 'C6'], 1, [5, 2], undefined, { velocity: 0.62, pedal: false }],
  ['G3', 1, 1, undefined, { velocity: 0.55, pedal: false }],
  [['C4', 'G#5'], 1, [2, 3], undefined, { velocity: 0.55, pedal: false, hands: ['left', 'right'] }],
  // Compás 20
  [['A2', 'C6'], 1, [5, 5], undefined, { velocity: 0.62, pedal: false }],
  ['E3', 0.5, 1, undefined, { velocity: 0.55, pedal: false }],
  ['B5', 0.5, 3, undefined, { velocity: 0.55 }],
  [['A3', 'Bb5'], 1, [3, 2], undefined, { velocity: 0.55, pedal: false, hands: ['left', 'right'] }],
  // Compás 21
  [['E3', 'F#5'], 1, [5, 1], undefined, { velocity: 0.62, pedal: true }],
  ['B3', 1, 1, undefined, { velocity: 0.55, pedal: false, hands: ['left'] }],
  [['E4', 'E5'], 1, [2, 3], undefined, { velocity: 0.55, pedal: false, hands: ['left', 'right'] }],
  // Compás 22
  [['B2', 'D#5'], 1, [5, 2], undefined, { velocity: 0.62, pedal: false }],
  ['F#3', 1, 1, undefined, { velocity: 0.55, pedal: false }],
  [['B3', 'F#5'], 1, [2, 3], undefined, { velocity: 0.55, pedal: false, hands: ['left', 'right'] }],
  // Compás 23
  [['E3', 'E5'], 1, [5, 2], undefined, { velocity: 0.62, pedal: true }],
  ['B3', 1, 1, undefined, { velocity: 0.55, pedal: false, hands: ['left'] }],
  [['E4', 'G5'], 1, [2, 3], undefined, { velocity: 0.55, pedal: false, hands: ['left', 'right'] }],
  // Compás 24
  [['E3', 'B5'], 1, [5, 5], undefined, { velocity: 0.62, pedal: true }],
  ['B3', 1, 1, undefined, { velocity: 0.55, pedal: false, hands: ['left'] }],
  [['E4', 'G5'], 1, [2, 3], undefined, { velocity: 0.55, pedal: false, hands: ['left', 'right'] }],
  // Compás 25
  [['E3', 'B5'], 1, [5, 5], '🪄 Tema B', { velocity: 0.68, pedal: true }],
  [['G3', 'B3', 'E4'], 1, [5, 3, 1], undefined, { velocity: 0.61, pedal: false, hands: ['left', 'left', 'left'] }],
  [['G3', 'B3', 'E4', 'G5'], 1, [5, 3, 1, 3], undefined, { velocity: 0.61, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 26
  [['E3', 'B5'], 1, [4, 5], undefined, { velocity: 0.68, pedal: true }],
  [['G3', 'B3', 'E4'], 1, [5, 3, 1], undefined, { velocity: 0.61, pedal: false, hands: ['left', 'left', 'left'] }],
  [['G3', 'B3', 'E4', 'G5'], 1, [5, 3, 1, 3], undefined, { velocity: 0.61, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 27
  [['C3', 'C6'], 1, [4, 4], undefined, { velocity: 0.68, pedal: true }],
  [['E3', 'G3', 'C4'], 1, [5, 3, 1], undefined, { velocity: 0.61, pedal: false, hands: ['left', 'left', 'left'] }],
  [['E3', 'G3', 'C4', 'B5'], 1, [5, 3, 1, 3], undefined, { velocity: 0.61, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 28
  [['B2', 'Bb5'], 1, [4, 2], undefined, { velocity: 0.68, pedal: false }],
  [['D#3', 'F#3', 'B3'], 1, [5, 3, 1], undefined, { velocity: 0.61, pedal: false, hands: ['left', 'left', 'left'] }],
  [['D#3', 'F#3', 'B3', 'F#5'], 1, [5, 3, 1, 3], undefined, { velocity: 0.61, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 29
  [['E3', 'G5'], 1, [4, 4], undefined, { velocity: 0.68, pedal: false }],
  [['G3', 'B3', 'E4'], 0.5, [5, 3, 1], undefined, { velocity: 0.61, pedal: false, hands: ['left', 'left', 'left'] }],
  ['B5', 0.5, 3, undefined, { velocity: 0.61 }],
  [['G3', 'B3', 'E4', 'Bb5'], 1, [5, 3, 1, 2], undefined, { velocity: 0.61, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 30
  [['B2', 'Bb4'], 1, [4, 1], undefined, { velocity: 0.68, pedal: false }],
  [['D#3', 'F#3', 'B3'], 1, [5, 3, 1], undefined, { velocity: 0.61, pedal: false, hands: ['left', 'left', 'left'] }],
  [['D#3', 'F#3', 'B3', 'B4'], 1, [5, 3, 1, 2], undefined, { velocity: 0.61, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 31
  [['E3', 'B5'], 1, [4, 5], undefined, { velocity: 0.68, pedal: true }],
  [['G3', 'B3', 'E4'], 1, [5, 3, 1], undefined, { velocity: 0.61, pedal: false, hands: ['left', 'left', 'left'] }],
  [['G3', 'B3', 'E4', 'G5'], 1, [5, 3, 1, 3], undefined, { velocity: 0.61, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 32
  [['E3', 'B5'], 1, [4, 5], undefined, { velocity: 0.68, pedal: true }],
  [['G3', 'B3', 'E4'], 1, [5, 3, 1], undefined, { velocity: 0.61, pedal: false, hands: ['left', 'left', 'left'] }],
  [['G3', 'B3', 'E4', 'G5'], 1, [5, 3, 1, 3], undefined, { velocity: 0.61, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 33
  [['G3', 'D6'], 1, [5, 4], undefined, { velocity: 0.68, pedal: false }],
  [['B3', 'D4'], 1, [5, 3], undefined, { velocity: 0.61, pedal: false, hands: ['left', 'left'] }],
  [['B3', 'D4', 'C#6'], 1, [5, 3, 3], undefined, { velocity: 0.61, pedal: false, hands: ['left', 'left', 'right'] }],
  // Compás 34
  [['C3', 'C6'], 1, [4, 2], undefined, { velocity: 0.68, pedal: false }],
  [['E3', 'G3', 'C4'], 1, [5, 3, 1], undefined, { velocity: 0.61, pedal: false, hands: ['left', 'left', 'left'] }],
  [['E3', 'G3', 'C4', 'G#5'], 1, [5, 3, 1, 3], undefined, { velocity: 0.61, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 35
  [['A2', 'C6'], 1, [4, 5], undefined, { velocity: 0.68, pedal: false }],
  [['C3', 'E3', 'A3'], 0.5, [5, 3, 1], undefined, { velocity: 0.61, pedal: false, hands: ['left', 'left', 'left'] }],
  ['B5', 0.5, 3, undefined, { velocity: 0.61 }],
  [['C3', 'E3', 'A3', 'Bb5'], 1, [5, 3, 1, 2], undefined, { velocity: 0.61, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 36
  [['B2', 'Bb4'], 1, [3, 1], undefined, { velocity: 0.68, pedal: false }],
  [['D#3', 'F#3', 'B3'], 1, [5, 3, 1], undefined, { velocity: 0.61, pedal: false, hands: ['left', 'left', 'left'] }],
  [['D#3', 'F#3', 'B3', 'G5'], 1, [5, 3, 1, 3], undefined, { velocity: 0.61, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 37
  [['E3', 'E5'], 1, [4, 1], undefined, { velocity: 0.68, pedal: true }],
  [['G3', 'B3', 'E4'], 1, [5, 3, 1], undefined, { velocity: 0.61, pedal: false, hands: ['left', 'left', 'left'] }],
  [['G3', 'B3', 'E4', 'B4'], 1, [5, 3, 1, 2], undefined, { velocity: 0.61, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 38
  [['E3', 'E5'], 1, [4, 5], undefined, { velocity: 0.68, pedal: true }],
  [['G3', 'B3', 'E4'], 0.5, [5, 3, 1], undefined, { velocity: 0.61, pedal: false, hands: ['left', 'left', 'left'] }],
  ['G5', 0.5, 3, undefined, { velocity: 0.61 }],
  [['G3', 'B3', 'E4', 'F#5'], 1, [5, 3, 1, 2], undefined, { velocity: 0.61, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 39
  [['B2', 'D#5'], 1, [4, 1], undefined, { velocity: 0.68, pedal: false }],
  [['D#3', 'F#3', 'B3'], 1, [5, 3, 1], undefined, { velocity: 0.61, pedal: false, hands: ['left', 'left', 'left'] }],
  [['D#3', 'F#3', 'B3', 'F#5'], 1, [5, 3, 1, 3], undefined, { velocity: 0.61, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 40
  [['E3', 'E5'], 1, [4, 2], undefined, { velocity: 0.68, pedal: true }],
  [['G3', 'B3', 'E4'], 1, [5, 3, 1], undefined, { velocity: 0.61, pedal: false, hands: ['left', 'left', 'left'] }],
  [['G3', 'B3', 'E4', 'B4'], 1, [5, 3, 1, 2], undefined, { velocity: 0.61, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 41
  [['E3', 'E5'], 1, [4, 5], 'Ma-', { velocity: 0.64, pedal: true }],
  [['G3', 'B3', 'E4'], 0.5, [5, 3, 1], undefined, { velocity: 0.57, pedal: false, hands: ['left', 'left', 'left'] }],
  ['G5', 0.5, 3, 'gia', { velocity: 0.57 }],
  [['G3', 'B3', 'E4', 'F#5'], 1, [5, 3, 1, 2], 'hoy', { velocity: 0.57, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 42
  [['E3', 'E5'], 1, [4, 1], undefined, { velocity: 0.64, pedal: true }],
  [['G3', 'B3', 'E4'], 1, [5, 3, 1], undefined, { velocity: 0.57, pedal: false, hands: ['left', 'left', 'left'] }],
  [['G3', 'B3', 'E4', 'B5'], 1, [5, 3, 1, 3], undefined, { velocity: 0.57, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 43
  [['A2', 'A5'], 1, [4, 2], undefined, { velocity: 0.64, pedal: true }],
  [['C3', 'E3', 'A3'], 1, [5, 3, 1], undefined, { velocity: 0.57, pedal: false, hands: ['left', 'left', 'left'] }],
  [['C3', 'E3', 'A3'], 1, [5, 3, 1], undefined, { velocity: 0.57, pedal: false, hands: ['left', 'left', 'left'] }],
  // Compás 44
  [['B2', 'F#5'], 1, [3, 3], undefined, { velocity: 0.64, pedal: true }],
  [['D#3', 'F#3', 'B3'], 1, [5, 3, 1], undefined, { velocity: 0.57, pedal: false, hands: ['left', 'left', 'left'] }],
  [['D#3', 'F#3', 'B3'], 1, [5, 3, 1], undefined, { velocity: 0.57, pedal: false, hands: ['left', 'left', 'left'] }],
  // Compás 45
  [['E3', 'E5'], 1, [4, 3], undefined, { velocity: 0.64, pedal: true }],
  [['G3', 'B3', 'E4'], 0.5, [5, 3, 1], undefined, { velocity: 0.57, pedal: false, hands: ['left', 'left', 'left'] }],
  ['G5', 0.5, 3, undefined, { velocity: 0.57 }],
  [['G3', 'B3', 'E4', 'F#5'], 1, [5, 3, 1, 2], undefined, { velocity: 0.57, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 46
  [['C3', 'D#5'], 1, [4, 1], undefined, { velocity: 0.64, pedal: false }],
  [['E3', 'G3', 'C4'], 1, [5, 3, 1], undefined, { velocity: 0.57, pedal: false, hands: ['left', 'left', 'left'] }],
  [['E3', 'G3', 'C4', 'F5'], 1, [5, 3, 1, 3], undefined, { velocity: 0.57, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 47
  [['E3', 'B4'], 1, [5, 2], undefined, { velocity: 0.64, pedal: true }],
  [['G3', 'B3', 'E4'], 1, [5, 3, 1], undefined, { velocity: 0.57, pedal: false, hands: ['left', 'left', 'left'] }],
  [['G3', 'B3', 'E4', 'B4'], 1, [5, 3, 1, 2], undefined, { velocity: 0.57, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 48
  [['E3', 'E5'], 1, [4, 5], undefined, { velocity: 0.64, pedal: true }],
  [['G3', 'B3', 'E4'], 0.5, [5, 3, 1], undefined, { velocity: 0.57, pedal: false, hands: ['left', 'left', 'left'] }],
  ['G5', 0.5, 3, undefined, { velocity: 0.57 }],
  [['G3', 'B3', 'E4', 'F#5'], 1, [5, 3, 1, 2], undefined, { velocity: 0.57, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 49
  [['E3', 'E5'], 1, [4, 1], undefined, { velocity: 0.64, pedal: true }],
  [['G3', 'B3', 'E4'], 1, [5, 3, 1], undefined, { velocity: 0.57, pedal: false, hands: ['left', 'left', 'left'] }],
  [['G3', 'B3', 'E4', 'B5'], 1, [5, 3, 1, 3], undefined, { velocity: 0.57, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 50
  [['D3', 'D6'], 1, [4, 5], undefined, { velocity: 0.64, pedal: false }],
  [['F#3', 'A3', 'D4'], 1, [5, 3, 1], undefined, { velocity: 0.57, pedal: false, hands: ['left', 'left', 'left'] }],
  [['F#3', 'A3', 'D4', 'C#6'], 1, [5, 3, 1, 3], undefined, { velocity: 0.57, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 51
  [['C3', 'C6'], 1, [4, 2], undefined, { velocity: 0.64, pedal: false }],
  [['E3', 'G3', 'C4'], 1, [5, 3, 1], undefined, { velocity: 0.57, pedal: false, hands: ['left', 'left', 'left'] }],
  [['E3', 'G3', 'C4', 'G#5'], 1, [5, 3, 1, 3], undefined, { velocity: 0.57, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 52
  [['A2', 'C6'], 1, [4, 5], undefined, { velocity: 0.64, pedal: false }],
  [['C3', 'E3', 'A3'], 0.5, [5, 3, 1], undefined, { velocity: 0.57, pedal: false, hands: ['left', 'left', 'left'] }],
  ['B5', 0.5, 3, undefined, { velocity: 0.57 }],
  [['C3', 'E3', 'A3', 'Bb5'], 1, [5, 3, 1, 2], undefined, { velocity: 0.57, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 53
  [['E3', 'F#5'], 1, [3, 1], undefined, { velocity: 0.64, pedal: true }],
  [['G3', 'B3', 'E4'], 1, [5, 3, 1], undefined, { velocity: 0.57, pedal: false, hands: ['left', 'left', 'left'] }],
  [['G3', 'B3', 'E4', 'E5'], 1, [5, 3, 1, 3], undefined, { velocity: 0.57, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 54
  [['B2', 'D#5'], 1, [4, 2], undefined, { velocity: 0.64, pedal: false }],
  [['D#3', 'F#3', 'B3'], 1, [5, 3, 1], undefined, { velocity: 0.57, pedal: false, hands: ['left', 'left', 'left'] }],
  [['D#3', 'F#3', 'B3', 'F#5'], 1, [5, 3, 1, 3], undefined, { velocity: 0.57, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 55
  [['E3', 'E5'], 1, [4, 2], undefined, { velocity: 0.64, pedal: true }],
  [['G3', 'B3', 'E4'], 1, [5, 3, 1], undefined, { velocity: 0.57, pedal: false, hands: ['left', 'left', 'left'] }],
  [['G3', 'B3', 'E4', 'G5'], 1, [5, 3, 1, 3], undefined, { velocity: 0.57, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 56
  [['E3', 'B5'], 1, [4, 5], undefined, { velocity: 0.64, pedal: true }],
  [['G3', 'B3', 'E4'], 1, [5, 3, 1], undefined, { velocity: 0.57, pedal: false, hands: ['left', 'left', 'left'] }],
  [['G3', 'B3', 'E4', 'G5'], 1, [5, 3, 1, 3], undefined, { velocity: 0.57, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 57 (Cromática)
  [['E3', 'E5'], 0.5, [4, 1], '🧹 Vuelo crom.', { velocity: 0.64, pedal: false, staccato: true }],
  ['F5', 0.5, 2, undefined, { velocity: 0.57 }],
  [['G3', 'B3', 'E4', 'F#5'], 0.5, [5, 3, 1, 3], undefined, { velocity: 0.57, pedal: false, staccato: true, hands: ['left', 'left', 'left', 'right'] }],
  ['G5', 0.5, 4, undefined, { velocity: 0.57 }],
  [['G3', 'B3', 'E4', 'G#5'], 0.5, [5, 3, 1, 5], undefined, { velocity: 0.57, pedal: false, staccato: true, hands: ['left', 'left', 'left', 'right'] }],
  ['A5', 0.5, 2, undefined, { velocity: 0.57 }],
  // Compás 58 (Cromática)
  [['F3', 'F5'], 0.5, [3, 1], undefined, { velocity: 0.66, pedal: false, staccato: true }],
  ['F#5', 0.5, 2, undefined, { velocity: 0.58 }],
  [['G#3', 'C4', 'F4', 'G5'], 0.5, [5, 3, 1, 3], undefined, { velocity: 0.58, pedal: false, staccato: true, hands: ['left', 'left', 'left', 'right'] }],
  ['G#5', 0.5, 4, undefined, { velocity: 0.58 }],
  [['G#3', 'C4', 'F4', 'A5'], 0.5, [5, 3, 1, 5], undefined, { velocity: 0.58, pedal: false, staccato: true, hands: ['left', 'left', 'left', 'right'] }],
  ['Bb5', 0.5, 2, undefined, { velocity: 0.58 }],
  // Compás 59 (Cromática)
  [['F#3', 'F#5'], 0.5, [3, 1], undefined, { velocity: 0.67, pedal: false, staccato: true }],
  ['G5', 0.5, 2, undefined, { velocity: 0.6 }],
  [['A3', 'C#4', 'G#5'], 0.5, [5, 3, 3], undefined, { velocity: 0.6, pedal: false, staccato: true, hands: ['left', 'left', 'right'] }],
  ['A5', 0.5, 4, undefined, { velocity: 0.6 }],
  [['A3', 'C#4', 'Bb5'], 0.5, [5, 3, 5], undefined, { velocity: 0.6, pedal: false, staccato: true, hands: ['left', 'left', 'right'] }],
  ['B5', 0.5, 2, undefined, { velocity: 0.6 }],
  // Compás 60 (Cromática)
  [['G3', 'G5'], 0.5, [3, 1], undefined, { velocity: 0.69, pedal: false, staccato: true }],
  ['G#5', 0.5, 2, undefined, { velocity: 0.61 }],
  [['A#3', 'D4', 'A5'], 0.5, [5, 3, 3], undefined, { velocity: 0.61, pedal: false, staccato: true, hands: ['left', 'left', 'right'] }],
  ['Bb5', 0.5, 4, undefined, { velocity: 0.61 }],
  [['A#3', 'D4', 'B5'], 0.5, [5, 3, 5], undefined, { velocity: 0.61, pedal: false, staccato: true, hands: ['left', 'left', 'right'] }],
  ['C6', 0.5, 2, undefined, { velocity: 0.61 }],
  // Compás 61 (Cromática)
  [['E3', 'B5'], 0.5, [3, 1], undefined, { velocity: 0.7, pedal: false, staccato: true }],
  ['A5', 0.5, 4, undefined, { velocity: 0.63 }],
  [['G3', 'B3', 'E4', 'G#5'], 0.5, [5, 3, 1, 3], undefined, { velocity: 0.63, pedal: false, staccato: true, hands: ['left', 'left', 'left', 'right'] }],
  ['G5', 0.5, 2, undefined, { velocity: 0.63 }],
  [['G3', 'B3', 'E4', 'F#5'], 0.5, [5, 3, 1, 1], undefined, { velocity: 0.63, pedal: false, staccato: true, hands: ['left', 'left', 'left', 'right'] }],
  ['F5', 0.5, 4, undefined, { velocity: 0.63 }],
  // Compás 62 (Cromática)
  [['D#3', 'Bb5'], 0.5, [3, 5], undefined, { velocity: 0.71, pedal: false, staccato: true }],
  ['A5', 0.5, 4, undefined, { velocity: 0.64 }],
  [['G3', 'A#3', 'D#4', 'G#5'], 0.5, [5, 3, 1, 3], undefined, { velocity: 0.64, pedal: false, staccato: true, hands: ['left', 'left', 'left', 'right'] }],
  ['G5', 0.5, 2, undefined, { velocity: 0.64 }],
  [['G3', 'A#3', 'D#4', 'F#5'], 0.5, [5, 3, 1, 1], undefined, { velocity: 0.64, pedal: false, staccato: true, hands: ['left', 'left', 'left', 'right'] }],
  ['F5', 0.5, 4, undefined, { velocity: 0.64 }],
  // Compás 63 (Cromática)
  [['D3', 'A5'], 0.5, [3, 5], undefined, { velocity: 0.73, pedal: false, staccato: true }],
  ['G#5', 0.5, 4, undefined, { velocity: 0.66 }],
  [['F3', 'A3', 'D4', 'G5'], 0.5, [5, 3, 1, 3], undefined, { velocity: 0.66, pedal: false, staccato: true, hands: ['left', 'left', 'left', 'right'] }],
  ['F#5', 0.5, 2, undefined, { velocity: 0.66 }],
  [['F3', 'A3', 'D4', 'F5'], 0.5, [5, 3, 1, 1], undefined, { velocity: 0.66, pedal: false, staccato: true, hands: ['left', 'left', 'left', 'right'] }],
  ['E5', 0.5, 4, undefined, { velocity: 0.66 }],
  // Compás 64 (Cromática)
  [['B2', 'D#5'], 1, [3, 3], undefined, { velocity: 0.74, pedal: false, staccato: true }],
  [['D#3', 'F#3', 'B3', 'F#5'], 1, [5, 3, 1, 5], undefined, { velocity: 0.67, pedal: false, staccato: true, hands: ['left', 'left', 'left', 'right'] }],
  [['D#3', 'F#3', 'B3', 'B5'], 1, [5, 3, 1, 1], undefined, { velocity: 0.67, pedal: false, staccato: true, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 65 (Cromática)
  [['E3', 'E5'], 0.5, [4, 5], undefined, { velocity: 0.76, pedal: false, staccato: true }],
  ['G5', 0.5, 1, undefined, { velocity: 0.69 }],
  [['G3', 'B3', 'E4', 'B5'], 0.5, [5, 3, 1, 3], undefined, { velocity: 0.69, pedal: false, staccato: true, hands: ['left', 'left', 'left', 'right'] }],
  ['E6', 0.5, 4, undefined, { velocity: 0.69 }],
  [['G3', 'B3', 'E4', 'B5'], 0.5, [5, 3, 1, 1], undefined, { velocity: 0.69, pedal: false, staccato: true, hands: ['left', 'left', 'left', 'right'] }],
  ['G5', 0.5, 5, undefined, { velocity: 0.69 }],
  // Compás 66 (Cromática)
  [['F3', 'F5'], 0.5, [3, 4], undefined, { velocity: 0.78, pedal: false, staccato: true }],
  ['A5', 0.5, 5, undefined, { velocity: 0.7 }],
  [['A3', 'C4', 'F4', 'C6'], 0.5, [5, 3, 1, 1], undefined, { velocity: 0.7, pedal: false, staccato: true, hands: ['left', 'left', 'left', 'right'] }],
  ['F6', 0.5, 5, undefined, { velocity: 0.7 }],
  [['A3', 'C4', 'F4', 'C6'], 0.5, [5, 3, 1, 1], undefined, { velocity: 0.7, pedal: false, staccato: true, hands: ['left', 'left', 'left', 'right'] }],
  ['A5', 0.5, 5, undefined, { velocity: 0.7 }],
  // Compás 67 (Cromática)
  [['F#3', 'F#5'], 0.5, [3, 3], undefined, { velocity: 0.79, pedal: false, staccato: true }],
  ['A5', 0.5, 5, undefined, { velocity: 0.72 }],
  [['A3', 'C#4', 'C#6'], 0.5, [5, 3, 1], undefined, { velocity: 0.72, pedal: false, staccato: true, hands: ['left', 'left', 'right'] }],
  ['F#6', 0.5, 5, undefined, { velocity: 0.72 }],
  [['A3', 'C#4', 'C#6'], 0.5, [5, 3, 1], undefined, { velocity: 0.72, pedal: false, staccato: true, hands: ['left', 'left', 'right'] }],
  ['A5', 0.5, 5, undefined, { velocity: 0.72 }],
  // Compás 68 (Cromática)
  [['G3', 'G5'], 0.5, [3, 4], undefined, { velocity: 0.8, pedal: false, staccato: true }],
  ['B5', 0.5, 5, undefined, { velocity: 0.73 }],
  [['B3', 'D4', 'D6'], 0.5, [5, 3, 1], undefined, { velocity: 0.73, pedal: false, staccato: true, hands: ['left', 'left', 'right'] }],
  ['G6', 0.5, 5, undefined, { velocity: 0.73 }],
  [['B3', 'D4', 'D6'], 0.5, [5, 3, 1], undefined, { velocity: 0.73, pedal: false, staccato: true, hands: ['left', 'left', 'right'] }],
  ['B5', 0.5, 5, undefined, { velocity: 0.73 }],
  // Compás 69 (Cromática)
  [['A2', 'C6'], 1, [3, 2], undefined, { velocity: 0.82, pedal: false, staccato: true }],
  [['C3', 'E3', 'A3', 'B5'], 1, [5, 3, 1, 1], undefined, { velocity: 0.75, pedal: false, staccato: true, hands: ['left', 'left', 'left', 'right'] }],
  [['C3', 'E3', 'A3', 'A5'], 1, [5, 3, 1, 4], undefined, { velocity: 0.75, pedal: false, staccato: true, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 70 (Cromática)
  [['B2', 'D#6'], 1, [3, 5], undefined, { velocity: 0.83, pedal: false, staccato: true }],
  [['D#3', 'F#3', 'B3', 'C#6'], 1, [5, 3, 1, 4], undefined, { velocity: 0.76, pedal: false, staccato: true, hands: ['left', 'left', 'left', 'right'] }],
  [['D#3', 'F#3', 'B3', 'B5'], 1, [5, 3, 1, 3], undefined, { velocity: 0.76, pedal: false, staccato: true, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 71 (Cromática)
  [['B2', 'F#5'], 1, [4, 2], undefined, { velocity: 0.85, pedal: false, staccato: true }],
  [['D#3', 'F#3', 'B3', 'B5'], 1, [5, 3, 1, 5], undefined, { velocity: 0.78, pedal: false, staccato: true, hands: ['left', 'left', 'left', 'right'] }],
  [['D#3', 'F#3', 'B3', 'D#6'], 1, [5, 3, 1, 1], undefined, { velocity: 0.78, pedal: false, staccato: true, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 72 (Cromática)
  [['B2', 'B5'], 1, [4, 5], undefined, { velocity: 0.86, pedal: false, staccato: true }],
  [['D#3', 'F#3', 'B3'], 1, [5, 3, 1], undefined, { velocity: 0.79, pedal: false, staccato: true, hands: ['left', 'left', 'left'] }],
  [['D#3', 'F#3', 'B3', 'B4'], 1, [5, 3, 1, 2], undefined, { velocity: 0.79, pedal: false, staccato: true, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 73
  [['E3', 'E5'], 1, [4, 5], 'Ma-', { velocity: 0.84, pedal: true }],
  [['G3', 'B3', 'E4'], 0.5, [5, 3, 1], undefined, { velocity: 0.77, pedal: false, hands: ['left', 'left', 'left'] }],
  ['G5', 0.5, 3, 'gia', { velocity: 0.77 }],
  [['G3', 'B3', 'E4', 'F#5'], 1, [5, 3, 1, 2], 'hoy', { velocity: 0.77, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 74
  [['E3', 'E5'], 1, [4, 1], undefined, { velocity: 0.84, pedal: true }],
  [['G3', 'B3', 'E4'], 1, [5, 3, 1], undefined, { velocity: 0.77, pedal: false, hands: ['left', 'left', 'left'] }],
  [['G3', 'B3', 'E4', 'B5'], 1, [5, 3, 1, 3], undefined, { velocity: 0.77, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 75
  [['A2', 'A5'], 1, [4, 2], undefined, { velocity: 0.84, pedal: true }],
  [['C3', 'E3', 'A3'], 1, [5, 3, 1], undefined, { velocity: 0.77, pedal: false, hands: ['left', 'left', 'left'] }],
  [['C3', 'E3', 'A3'], 1, [5, 3, 1], undefined, { velocity: 0.77, pedal: false, hands: ['left', 'left', 'left'] }],
  // Compás 76
  [['B2', 'F#5'], 1, [3, 3], undefined, { velocity: 0.84, pedal: true }],
  [['D#3', 'F#3', 'B3'], 1, [5, 3, 1], undefined, { velocity: 0.77, pedal: false, hands: ['left', 'left', 'left'] }],
  [['D#3', 'F#3', 'B3'], 1, [5, 3, 1], undefined, { velocity: 0.77, pedal: false, hands: ['left', 'left', 'left'] }],
  // Compás 77
  [['E3', 'E5'], 1, [4, 3], undefined, { velocity: 0.84, pedal: true }],
  [['G3', 'B3', 'E4'], 0.5, [5, 3, 1], undefined, { velocity: 0.77, pedal: false, hands: ['left', 'left', 'left'] }],
  ['G5', 0.5, 3, undefined, { velocity: 0.77 }],
  [['G3', 'B3', 'E4', 'F#5'], 1, [5, 3, 1, 2], undefined, { velocity: 0.77, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 78
  [['C3', 'D#5'], 1, [4, 1], undefined, { velocity: 0.84, pedal: false }],
  [['E3', 'G3', 'C4'], 1, [5, 3, 1], undefined, { velocity: 0.77, pedal: false, hands: ['left', 'left', 'left'] }],
  [['E3', 'G3', 'C4', 'F5'], 1, [5, 3, 1, 3], undefined, { velocity: 0.77, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 79
  [['E3', 'B4'], 1, [5, 2], undefined, { velocity: 0.84, pedal: true }],
  [['G3', 'B3', 'E4'], 1, [5, 3, 1], undefined, { velocity: 0.77, pedal: false, hands: ['left', 'left', 'left'] }],
  [['G3', 'B3', 'E4', 'B4'], 1, [5, 3, 1, 2], undefined, { velocity: 0.77, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 80
  [['E3', 'E5'], 1, [4, 5], undefined, { velocity: 0.84, pedal: true }],
  [['G3', 'B3', 'E4'], 0.5, [5, 3, 1], undefined, { velocity: 0.77, pedal: false, hands: ['left', 'left', 'left'] }],
  ['G5', 0.5, 3, undefined, { velocity: 0.77 }],
  [['G3', 'B3', 'E4', 'F#5'], 1, [5, 3, 1, 2], undefined, { velocity: 0.77, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 81
  [['E3', 'E5'], 1, [4, 1], undefined, { velocity: 0.84, pedal: true }],
  [['G3', 'B3', 'E4'], 1, [5, 3, 1], undefined, { velocity: 0.77, pedal: false, hands: ['left', 'left', 'left'] }],
  [['G3', 'B3', 'E4', 'B5'], 1, [5, 3, 1, 3], undefined, { velocity: 0.77, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 82
  [['D3', 'D6'], 1, [4, 5], undefined, { velocity: 0.84, pedal: false }],
  [['F#3', 'A3', 'D4'], 1, [5, 3, 1], undefined, { velocity: 0.77, pedal: false, hands: ['left', 'left', 'left'] }],
  [['F#3', 'A3', 'D4', 'C#6'], 1, [5, 3, 1, 3], undefined, { velocity: 0.77, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 83
  [['C3', 'C6'], 1, [4, 2], undefined, { velocity: 0.84, pedal: false }],
  [['E3', 'G3', 'C4'], 1, [5, 3, 1], undefined, { velocity: 0.77, pedal: false, hands: ['left', 'left', 'left'] }],
  [['E3', 'G3', 'C4', 'G#5'], 1, [5, 3, 1, 3], undefined, { velocity: 0.77, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 84
  [['A2', 'C6'], 1, [4, 5], undefined, { velocity: 0.84, pedal: false }],
  [['C3', 'E3', 'A3'], 0.5, [5, 3, 1], undefined, { velocity: 0.77, pedal: false, hands: ['left', 'left', 'left'] }],
  ['B5', 0.5, 3, undefined, { velocity: 0.77 }],
  [['C3', 'E3', 'A3', 'Bb5'], 1, [5, 3, 1, 2], undefined, { velocity: 0.77, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 85
  [['E3', 'F#5'], 1, [3, 1], undefined, { velocity: 0.84, pedal: true }],
  [['G3', 'B3', 'E4'], 1, [5, 3, 1], undefined, { velocity: 0.77, pedal: false, hands: ['left', 'left', 'left'] }],
  [['G3', 'B3', 'E4', 'E5'], 1, [5, 3, 1, 3], undefined, { velocity: 0.77, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 86
  [['B2', 'D#5'], 1, [4, 2], undefined, { velocity: 0.84, pedal: false }],
  [['D#3', 'F#3', 'B3'], 1, [5, 3, 1], undefined, { velocity: 0.77, pedal: false, hands: ['left', 'left', 'left'] }],
  [['D#3', 'F#3', 'B3', 'F#5'], 1, [5, 3, 1, 3], undefined, { velocity: 0.77, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 87
  [['E3', 'E5'], 1, [4, 2], undefined, { velocity: 0.84, pedal: true }],
  [['G3', 'B3', 'E4'], 1, [5, 3, 1], undefined, { velocity: 0.77, pedal: false, hands: ['left', 'left', 'left'] }],
  [['G3', 'B3', 'E4', 'G5'], 1, [5, 3, 1, 3], undefined, { velocity: 0.77, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 88
  [['E3', 'B5'], 1, [4, 5], undefined, { velocity: 0.84, pedal: true }],
  [['G3', 'B3', 'E4'], 1, [5, 3, 1], undefined, { velocity: 0.77, pedal: false, hands: ['left', 'left', 'left'] }],
  [['G3', 'B3', 'E4', 'G5'], 1, [5, 3, 1, 3], undefined, { velocity: 0.77, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 89 (Clímax)
  [['E3', 'B5'], 1, [4, 5], undefined, { velocity: 0.84, pedal: true }],
  [['G3', 'B3', 'E4'], 1, [5, 3, 1], undefined, { velocity: 0.77, pedal: false, hands: ['left', 'left', 'left'] }],
  [['G3', 'B3', 'E4', 'G5'], 1, [5, 3, 1, 3], undefined, { velocity: 0.77, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 90 (Clímax)
  [['E3', 'B5'], 1, [4, 5], undefined, { velocity: 0.84, pedal: true }],
  [['G3', 'B3', 'E4'], 1, [5, 3, 1], undefined, { velocity: 0.77, pedal: false, hands: ['left', 'left', 'left'] }],
  [['G3', 'B3', 'E4', 'G5'], 1, [5, 3, 1, 3], undefined, { velocity: 0.77, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 91 (Clímax)
  [['C3', 'C6'], 1, [4, 4], undefined, { velocity: 0.84, pedal: true }],
  [['E3', 'G3', 'C4'], 1, [5, 3, 1], undefined, { velocity: 0.77, pedal: false, hands: ['left', 'left', 'left'] }],
  [['E3', 'G3', 'C4', 'B5'], 1, [5, 3, 1, 3], undefined, { velocity: 0.77, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 92 (Clímax)
  [['B2', 'Bb5'], 1, [4, 2], undefined, { velocity: 0.84, pedal: false }],
  [['D#3', 'F#3', 'B3'], 1, [5, 3, 1], undefined, { velocity: 0.77, pedal: false, hands: ['left', 'left', 'left'] }],
  [['D#3', 'F#3', 'B3', 'F#5'], 1, [5, 3, 1, 3], undefined, { velocity: 0.77, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 93 (Clímax)
  [['E3', 'G5'], 1, [4, 4], undefined, { velocity: 0.84, pedal: false }],
  [['G3', 'B3', 'E4'], 0.5, [5, 3, 1], undefined, { velocity: 0.77, pedal: false, hands: ['left', 'left', 'left'] }],
  ['B5', 0.5, 3, undefined, { velocity: 0.77 }],
  [['G3', 'B3', 'E4', 'Bb5'], 1, [5, 3, 1, 2], undefined, { velocity: 0.77, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 94 (Clímax)
  [['B2', 'Bb4'], 1, [4, 1], undefined, { velocity: 0.84, pedal: false }],
  [['D#3', 'F#3', 'B3'], 1, [5, 3, 1], undefined, { velocity: 0.77, pedal: false, hands: ['left', 'left', 'left'] }],
  [['D#3', 'F#3', 'B3', 'B4'], 1, [5, 3, 1, 2], undefined, { velocity: 0.77, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 95 (Clímax)
  [['E3', 'B5'], 1, [4, 5], undefined, { velocity: 0.84, pedal: true }],
  [['G3', 'B3', 'E4'], 1, [5, 3, 1], undefined, { velocity: 0.77, pedal: false, hands: ['left', 'left', 'left'] }],
  [['G3', 'B3', 'E4', 'E6'], 1, [5, 3, 1, 3], undefined, { velocity: 0.77, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 96 (Clímax)
  [['E3', 'G6'], 1, [4, 5], undefined, { velocity: 0.84, pedal: true }],
  [['G3', 'B3', 'E4'], 1, [5, 3, 1], undefined, { velocity: 0.77, pedal: false, hands: ['left', 'left', 'left'] }],
  [['G3', 'B3', 'E4', 'F#6'], 1, [5, 3, 1, 3], undefined, { velocity: 0.77, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 97 (Coda)
  [['E3', 'E6'], 1, [4, 2], '🌌 Coda', { velocity: 0.65, pedal: true }],
  ['B3', 0.5, 1, undefined, { velocity: 0.58, pedal: false, hands: ['left'] }],
  ['G6', 0.5, 3, undefined, { velocity: 0.58 }],
  [['E4', 'F#6'], 1, [3, 2], undefined, { velocity: 0.58, pedal: false, hands: ['left', 'right'] }],
  // Compás 98 (Coda)
  [['E3', 'E6'], 1, [5, 1], undefined, { velocity: 0.63, pedal: true }],
  ['B3', 1, 1, undefined, { velocity: 0.56, pedal: false, hands: ['left'] }],
  [['E4', 'B5'], 1, [2, 3], undefined, { velocity: 0.56, pedal: false, hands: ['left', 'right'] }],
  // Compás 99 (Coda)
  [['C3', 'C6'], 1, [5, 4], undefined, { velocity: 0.61, pedal: false }],
  ['G3', 1, 1, undefined, { velocity: 0.54, pedal: false }],
  [['C4', 'G#5'], 1, [2, 3], undefined, { velocity: 0.54, pedal: false, hands: ['left', 'right'] }],
  // Compás 100 (Coda)
  [['B2', 'B5'], 1, [5, 5], undefined, { velocity: 0.59, pedal: true }],
  ['F#3', 1, 1, undefined, { velocity: 0.52, pedal: false }],
  [['B3', 'F#5'], 1, [2, 3], undefined, { velocity: 0.52, pedal: false, hands: ['left', 'right'] }],
  // Compás 101 (Coda)
  [['E3', 'E5'], 1, [5, 2], undefined, { velocity: 0.57, pedal: true }],
  ['B3', 0.5, 1, undefined, { velocity: 0.5, pedal: false, hands: ['left'] }],
  ['G5', 0.5, 3, undefined, { velocity: 0.5 }],
  [['E4', 'F#5'], 1, [3, 2], undefined, { velocity: 0.5, pedal: false, hands: ['left', 'right'] }],
  // Compás 102 (Coda)
  [['E3', 'E5'], 1, [5, 1], undefined, { velocity: 0.55, pedal: true }],
  ['B3', 1, 1, undefined, { velocity: 0.48, pedal: false, hands: ['left'] }],
  [['E4', 'B4'], 1, [2, 2], undefined, { velocity: 0.48, pedal: false, hands: ['left', 'right'] }],
  // Compás 103 (Coda)
  [['F3', 'C5'], 1, [5, 3], undefined, { velocity: 0.53, pedal: false }],
  ['C4', 1, 1, undefined, { velocity: 0.46, pedal: false, hands: ['left'] }],
  [['C4', 'A4'], 1, [1, 2], undefined, { velocity: 0.46, pedal: false, hands: ['left', 'right'] }],
  // Compás 104 (Coda)
  [['E3', 'B4'], 1, [5, 3], undefined, { velocity: 0.51, pedal: true }],
  ['B3', 1, 1, undefined, { velocity: 0.44, pedal: false, hands: ['left'] }],
  [['E4', 'E5'], 1, [2, 3], undefined, { velocity: 0.44, pedal: false, hands: ['left', 'right'] }],
  // Compás 105 (Coda)
  [['B2', 'D#5'], 1, [5, 2], undefined, { velocity: 0.49, pedal: false }],
  ['F#3', 1, 1, undefined, { velocity: 0.42, pedal: false }],
  [['B3', 'F#5'], 1, [2, 3], undefined, { velocity: 0.42, pedal: false, hands: ['left', 'right'] }],
  // Compás 106 (Coda)
  [['E3', 'G5'], 1, [5, 4], undefined, { velocity: 0.47, pedal: true }],
  ['B3', 1, 1, undefined, { velocity: 0.4, pedal: false, hands: ['left'] }],
  [['E4', 'F#5'], 1, [2, 3], undefined, { velocity: 0.4, pedal: false, hands: ['left', 'right'] }],
  // Compás 107 (Coda)
  [['E3', 'E5'], 1, [5, 2], undefined, { velocity: 0.45, pedal: true }],
  ['B3', 1, 1, undefined, { velocity: 0.38, pedal: false, hands: ['left'] }],
  ['E4', 1, 2, undefined, { velocity: 0.38, pedal: false, hands: ['left'] }],
  // Compás 108 (Coda)
  [['E3', 'B5'], 1, [5, 3], undefined, { velocity: 0.43, pedal: true }],
  ['B3', 1, 1, undefined, { velocity: 0.36, pedal: false, hands: ['left'] }],
  [['E4', 'E6'], 1, [2, 3], undefined, { velocity: 0.36, pedal: false, hands: ['left', 'right'] }],
  // Compás 109 (Coda)
  [['B2', 'F#3', 'D#5'], 1, [5, 2, 1], undefined, { velocity: 0.41, pedal: false }],
  ['F#5', 1, 3, undefined, { velocity: 0.34 }],
  ['B4', 1, 2, undefined, { velocity: 0.34 }],
  // Compás 110 (Coda)
  [['E3', 'B3', 'E5'], 2, [5, 2, 5], '🦉', { velocity: 0.39, pedal: true, hands: ['left', 'left', 'right'] }],
];

export const HARRY_POTTER_HARD_ITEMS: SongStepInput[] = [
  // Anacrusa (1 tiempo)
  ['B4', 1, 2, '🦉', { velocity: 0.5, pedal: false }],
  // Compás 1 (Intro)
  [['E2', 'E5'], 0.5, [3, 5], undefined, { velocity: 0.58, pedal: true }],
  ['B2', 0.5, 1, undefined, { velocity: 0.51, pedal: false }],
  [['E3', 'G5'], 0.5, [2, 3], undefined, { velocity: 0.51, pedal: false }],
  ['G3', 0.5, 1, undefined, { velocity: 0.51, pedal: false }],
  [['E3', 'B5'], 0.5, [3, 3], undefined, { velocity: 0.51, pedal: false }],
  ['B2', 0.5, 5, undefined, { velocity: 0.51, pedal: false }],
  // Compás 2 (Intro)
  [['E2', 'F#5'], 0.5, [4, 3], undefined, { velocity: 0.6, pedal: true }],
  ['B2', 0.5, 1, undefined, { velocity: 0.53, pedal: false }],
  [['E3', 'G5'], 0.5, [2, 3], undefined, { velocity: 0.53, pedal: false }],
  ['G3', 0.5, 1, undefined, { velocity: 0.53, pedal: false }],
  [['E3', 'E5'], 0.5, [3, 3], undefined, { velocity: 0.53, pedal: false }],
  ['B2', 0.5, 5, undefined, { velocity: 0.53, pedal: false }],
  // Compás 3 (Intro)
  [['C2', 'G5'], 0.5, [4, 3], undefined, { velocity: 0.62, pedal: true }],
  ['G2', 0.5, 1, undefined, { velocity: 0.55, pedal: false }],
  [['C3', 'B5'], 0.5, [2, 3], undefined, { velocity: 0.55, pedal: false }],
  ['E3', 0.5, 1, undefined, { velocity: 0.55, pedal: false }],
  [['C3', 'E6'], 0.5, [3, 3], undefined, { velocity: 0.55, pedal: false }],
  ['G2', 0.5, 5, undefined, { velocity: 0.55, pedal: false }],
  // Compás 4 (Intro)
  [['B1', 'D#6'], 0.5, [4, 3], undefined, { velocity: 0.64, pedal: true }],
  ['F#2', 0.5, 1, undefined, { velocity: 0.57, pedal: false }],
  ['B2', 0.5, 2, undefined, { velocity: 0.57, pedal: false }],
  ['D#3', 0.5, 1, undefined, { velocity: 0.57, pedal: false }],
  [['B2', 'B5'], 0.5, [3, 3], undefined, { velocity: 0.57, pedal: false }],
  ['F#2', 0.5, 5, undefined, { velocity: 0.57, pedal: false }],
  // Compás 5 (Intro)
  [['E2', 'B5'], 0.5, [3, 3], undefined, { velocity: 0.66, pedal: true }],
  ['B2', 0.5, 1, undefined, { velocity: 0.59, pedal: false }],
  [['E3', 'E6'], 0.5, [2, 3], undefined, { velocity: 0.59, pedal: false }],
  ['G3', 0.5, 1, undefined, { velocity: 0.59, pedal: false }],
  [['E3', 'G6'], 0.5, [3, 3], undefined, { velocity: 0.59, pedal: false }],
  ['B2', 0.5, 5, undefined, { velocity: 0.59, pedal: false }],
  // Compás 6 (Intro)
  [['F2', 'F6'], 0.5, [4, 3], undefined, { velocity: 0.68, pedal: false }],
  ['C3', 0.5, 1, undefined, { velocity: 0.61, pedal: false }],
  ['F3', 0.5, 2, undefined, { velocity: 0.61, pedal: false }],
  ['A3', 0.5, 1, undefined, { velocity: 0.61, pedal: false, hands: ['left'] }],
  [['F3', 'C6'], 0.5, [3, 3], undefined, { velocity: 0.61, pedal: false }],
  ['C3', 0.5, 5, undefined, { velocity: 0.61, pedal: false }],
  // Compás 7 (Intro)
  [['B1', 'D#5'], 0.5, [4, 3], undefined, { velocity: 0.7, pedal: true }],
  ['F#2', 0.5, 1, undefined, { velocity: 0.63, pedal: false }],
  [['B2', 'F#5'], 0.5, [2, 3], undefined, { velocity: 0.63, pedal: false }],
  ['D#3', 0.5, 1, undefined, { velocity: 0.63, pedal: false }],
  [['B2', 'B5'], 0.5, [3, 3], undefined, { velocity: 0.63, pedal: false }],
  ['F#2', 0.5, 5, undefined, { velocity: 0.63, pedal: false }],
  // Compás 8 (Intro)
  [['E2', 'E5'], 0.5, [3, 3], undefined, { velocity: 0.72, pedal: true }],
  ['B2', 0.5, 1, undefined, { velocity: 0.65, pedal: false }],
  ['E3', 0.5, 2, undefined, { velocity: 0.65, pedal: false }],
  ['G3', 0.5, 1, undefined, { velocity: 0.65, pedal: false }],
  [['E3', 'B4'], 0.5, [3, 2], undefined, { velocity: 0.65, pedal: false }],
  ['B2', 0.5, 5, undefined, { velocity: 0.65, pedal: false }],
  // Compás 9
  [['E2', 'G4', 'E5'], 1, [4, 1, 5], 'Ma-', { velocity: 0.74, pedal: true }],
  [['B2', 'E3', 'G3'], 0.5, [5, 2, 1], undefined, { velocity: 0.67, pedal: false }],
  ['G5', 0.5, 3, 'gia', { velocity: 0.67 }],
  [['B2', 'E3', 'G3', 'F#5'], 1, [5, 2, 1, 2], 'hoy', { velocity: 0.67, pedal: false }],
  // Compás 10
  [['E2', 'G4', 'E5'], 1, [4, 1, 5], undefined, { velocity: 0.74, pedal: true }],
  [['B2', 'E3', 'G3'], 1, [5, 2, 1], undefined, { velocity: 0.67, pedal: false }],
  [['B2', 'E3', 'G3', 'B5'], 1, [5, 2, 1, 3], undefined, { velocity: 0.67, pedal: false }],
  // Compás 11
  [['A1', 'C5', 'A5'], 1, [4, 1, 5], undefined, { velocity: 0.74, pedal: true }],
  [['E2', 'A2', 'C3'], 1, [5, 2, 1], undefined, { velocity: 0.67, pedal: false }],
  [['E2', 'A2', 'C3'], 1, [5, 2, 1], undefined, { velocity: 0.67, pedal: false }],
  // Compás 12
  [['B1', 'D#5', 'F#5'], 1, [4, 1, 2], undefined, { velocity: 0.74, pedal: true }],
  [['F#2', 'B2', 'D#3'], 1, [5, 2, 1], undefined, { velocity: 0.67, pedal: false }],
  [['F#2', 'B2', 'D#3'], 1, [5, 2, 1], undefined, { velocity: 0.67, pedal: false }],
  // Compás 13
  [['E2', 'G4', 'E5'], 1, [3, 1, 5], undefined, { velocity: 0.74, pedal: true }],
  [['B2', 'E3', 'G3'], 0.5, [5, 2, 1], undefined, { velocity: 0.67, pedal: false }],
  ['G5', 0.5, 3, undefined, { velocity: 0.67 }],
  [['B2', 'E3', 'G3', 'F#5'], 1, [5, 2, 1, 2], undefined, { velocity: 0.67, pedal: false }],
  // Compás 14
  [['C2', 'C5', 'D#5'], 1, [4, 1, 2], undefined, { velocity: 0.74, pedal: false }],
  [['G2', 'C3', 'E3'], 1, [5, 2, 1], undefined, { velocity: 0.67, pedal: false }],
  [['G2', 'C3', 'E3', 'F5'], 1, [5, 2, 1, 3], undefined, { velocity: 0.67, pedal: false }],
  // Compás 15
  [['E2', 'G4', 'B4'], 1, [4, 1, 2], undefined, { velocity: 0.74, pedal: true }],
  [['B2', 'E3', 'G3'], 1, [5, 2, 1], undefined, { velocity: 0.67, pedal: false }],
  [['B2', 'E3', 'G3', 'B4'], 1, [5, 2, 1, 2], undefined, { velocity: 0.67, pedal: false }],
  // Compás 16
  [['E2', 'G4', 'E5'], 1, [4, 1, 5], undefined, { velocity: 0.74, pedal: true }],
  [['B2', 'E3', 'G3'], 0.5, [5, 2, 1], undefined, { velocity: 0.67, pedal: false }],
  ['G5', 0.5, 3, undefined, { velocity: 0.67 }],
  [['B2', 'E3', 'G3', 'F#5'], 1, [5, 2, 1, 2], undefined, { velocity: 0.67, pedal: false }],
  // Compás 17
  [['E2', 'G4', 'E5'], 1, [4, 1, 5], undefined, { velocity: 0.74, pedal: true }],
  [['B2', 'E3', 'G3'], 1, [5, 2, 1], undefined, { velocity: 0.67, pedal: false }],
  [['B2', 'E3', 'G3', 'B5'], 1, [5, 2, 1, 3], undefined, { velocity: 0.67, pedal: false }],
  // Compás 18
  [['D2', 'F#5', 'D6'], 1, [4, 1, 5], undefined, { velocity: 0.74, pedal: false }],
  [['A2', 'D3', 'F#3'], 1, [5, 2, 1], undefined, { velocity: 0.67, pedal: false }],
  [['A2', 'D3', 'F#3', 'C#6'], 1, [5, 2, 1, 3], undefined, { velocity: 0.67, pedal: false }],
  // Compás 19
  [['C2', 'E5', 'C6'], 1, [4, 1, 5], undefined, { velocity: 0.74, pedal: false }],
  [['G2', 'C3', 'E3'], 1, [5, 2, 1], undefined, { velocity: 0.67, pedal: false }],
  [['G2', 'C3', 'E3', 'G#5'], 1, [5, 2, 1, 3], undefined, { velocity: 0.67, pedal: false }],
  // Compás 20
  [['A1', 'A5', 'C6'], 1, [4, 1, 2], undefined, { velocity: 0.74, pedal: false }],
  [['E2', 'A2', 'C3'], 0.5, [5, 2, 1], undefined, { velocity: 0.67, pedal: false }],
  ['B5', 0.5, 3, undefined, { velocity: 0.67 }],
  [['E2', 'A2', 'C3', 'Bb5'], 1, [5, 2, 1, 2], undefined, { velocity: 0.67, pedal: false }],
  // Compás 21
  [['E2', 'B4', 'F#5'], 1, [5, 1, 4], undefined, { velocity: 0.74, pedal: true }],
  [['B2', 'E3', 'G3'], 1, [5, 2, 1], undefined, { velocity: 0.67, pedal: false }],
  [['B2', 'E3', 'G3', 'E5'], 1, [5, 2, 1, 3], undefined, { velocity: 0.67, pedal: false }],
  // Compás 22
  [['B1', 'B4', 'D#5'], 1, [4, 1, 2], undefined, { velocity: 0.74, pedal: false }],
  [['F#2', 'B2', 'D#3'], 1, [5, 2, 1], undefined, { velocity: 0.67, pedal: false }],
  [['F#2', 'B2', 'D#3', 'F#5'], 1, [5, 2, 1, 3], undefined, { velocity: 0.67, pedal: false }],
  // Compás 23
  [['E2', 'G4', 'E5'], 1, [3, 1, 5], undefined, { velocity: 0.74, pedal: true }],
  [['B2', 'E3', 'G3'], 1, [5, 2, 1], undefined, { velocity: 0.67, pedal: false }],
  [['B2', 'E3', 'G3', 'G5'], 1, [5, 2, 1, 3], undefined, { velocity: 0.67, pedal: false }],
  // Compás 24
  [['E2', 'G5', 'B5'], 1, [4, 1, 2], undefined, { velocity: 0.74, pedal: true }],
  [['B2', 'E3', 'G3'], 1, [5, 2, 1], undefined, { velocity: 0.67, pedal: false }],
  [['B2', 'E3', 'G3', 'G5'], 1, [5, 2, 1, 3], undefined, { velocity: 0.67, pedal: false }],
  // Compás 25
  [['E2', 'E3', 'G5', 'B5'], 1, [5, 1, 1, 2], '🪄 Tema B', { velocity: 0.8, pedal: true }],
  [['B2', 'E3', 'G3'], 1, [5, 2, 1], undefined, { velocity: 0.73, pedal: false }],
  [['B2', 'E3', 'G3', 'G5'], 1, [5, 2, 1, 3], undefined, { velocity: 0.73, pedal: false }],
  // Compás 26
  [['E2', 'E3', 'G5', 'B5'], 1, [5, 1, 1, 2], undefined, { velocity: 0.8, pedal: true }],
  [['B2', 'E3', 'G3'], 1, [5, 2, 1], undefined, { velocity: 0.73, pedal: false }],
  [['B2', 'E3', 'G3', 'G5'], 1, [5, 2, 1, 3], undefined, { velocity: 0.73, pedal: false }],
  // Compás 27
  [['C2', 'C3', 'E5', 'C6'], 1, [5, 1, 1, 5], undefined, { velocity: 0.8, pedal: true }],
  [['G2', 'C3', 'E3'], 1, [5, 2, 1], undefined, { velocity: 0.73, pedal: false }],
  [['G2', 'C3', 'E3', 'B5'], 1, [5, 2, 1, 3], undefined, { velocity: 0.73, pedal: false }],
  // Compás 28
  [['B1', 'B2', 'F#5', 'Bb5'], 1, [5, 1, 1, 2], undefined, { velocity: 0.8, pedal: false }],
  [['F#2', 'B2', 'D#3'], 1, [5, 2, 1], undefined, { velocity: 0.73, pedal: false }],
  [['F#2', 'B2', 'D#3', 'F#5'], 1, [5, 2, 1, 3], undefined, { velocity: 0.73, pedal: false }],
  // Compás 29
  [['E2', 'E3', 'E5', 'G5'], 1, [5, 1, 1, 2], undefined, { velocity: 0.8, pedal: false }],
  [['B2', 'E3', 'G3'], 0.5, [5, 2, 1], undefined, { velocity: 0.73, pedal: false }],
  ['B5', 0.5, 3, undefined, { velocity: 0.73 }],
  [['B2', 'E3', 'G3', 'Bb5'], 1, [5, 2, 1, 2], undefined, { velocity: 0.73, pedal: false }],
  // Compás 30
  [['B1', 'B2', 'F#4', 'Bb4'], 1, [5, 1, 1, 2], undefined, { velocity: 0.8, pedal: false }],
  [['F#2', 'B2', 'D#3'], 1, [5, 2, 1], undefined, { velocity: 0.73, pedal: false }],
  [['F#2', 'B2', 'D#3', 'B4'], 1, [5, 2, 1, 2], undefined, { velocity: 0.73, pedal: false }],
  // Compás 31
  [['E2', 'E3', 'G5', 'B5'], 1, [5, 1, 1, 2], undefined, { velocity: 0.8, pedal: true }],
  [['B2', 'E3', 'G3'], 1, [5, 2, 1], undefined, { velocity: 0.73, pedal: false }],
  [['B2', 'E3', 'G3', 'G5'], 1, [5, 2, 1, 3], undefined, { velocity: 0.73, pedal: false }],
  // Compás 32
  [['E2', 'E3', 'G5', 'B5'], 1, [5, 1, 1, 2], undefined, { velocity: 0.8, pedal: true }],
  [['B2', 'E3', 'G3'], 1, [5, 2, 1], undefined, { velocity: 0.73, pedal: false }],
  [['B2', 'E3', 'G3', 'G5'], 1, [5, 2, 1, 3], undefined, { velocity: 0.73, pedal: false }],
  // Compás 33
  [['G2', 'G3', 'B5', 'D6'], 1, [5, 1, 1, 2], undefined, { velocity: 0.8, pedal: false }],
  [['D3', 'G3', 'B3'], 1, [5, 2, 1], undefined, { velocity: 0.73, pedal: false, hands: ['left', 'left', 'left'] }],
  [['D3', 'G3', 'B3', 'C#6'], 1, [5, 2, 1, 3], undefined, { velocity: 0.73, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 34
  [['C2', 'C3', 'E5', 'C6'], 1, [5, 1, 1, 5], undefined, { velocity: 0.8, pedal: false }],
  [['G2', 'C3', 'E3'], 1, [5, 2, 1], undefined, { velocity: 0.73, pedal: false }],
  [['G2', 'C3', 'E3', 'G#5'], 1, [5, 2, 1, 3], undefined, { velocity: 0.73, pedal: false }],
  // Compás 35
  [['A1', 'A2', 'A5', 'C6'], 1, [5, 1, 1, 2], undefined, { velocity: 0.8, pedal: false }],
  [['E2', 'A2', 'C3'], 0.5, [5, 2, 1], undefined, { velocity: 0.73, pedal: false }],
  ['B5', 0.5, 3, undefined, { velocity: 0.73 }],
  [['E2', 'A2', 'C3', 'Bb5'], 1, [5, 2, 1, 2], undefined, { velocity: 0.73, pedal: false }],
  // Compás 36
  [['B1', 'B2', 'F#4', 'Bb4'], 1, [5, 1, 1, 2], undefined, { velocity: 0.8, pedal: false }],
  [['F#2', 'B2', 'D#3'], 1, [5, 2, 1], undefined, { velocity: 0.73, pedal: false }],
  [['F#2', 'B2', 'D#3', 'G5'], 1, [5, 2, 1, 3], undefined, { velocity: 0.73, pedal: false }],
  // Compás 37
  [['E2', 'E3', 'G4', 'E5'], 1, [5, 1, 1, 5], undefined, { velocity: 0.8, pedal: true }],
  [['B2', 'E3', 'G3'], 1, [5, 2, 1], undefined, { velocity: 0.73, pedal: false }],
  [['B2', 'E3', 'G3', 'B4'], 1, [5, 2, 1, 2], undefined, { velocity: 0.73, pedal: false }],
  // Compás 38
  [['E2', 'E3', 'G4', 'E5'], 1, [5, 1, 1, 5], undefined, { velocity: 0.8, pedal: true }],
  [['B2', 'E3', 'G3'], 0.5, [5, 2, 1], undefined, { velocity: 0.73, pedal: false }],
  ['G5', 0.5, 3, undefined, { velocity: 0.73 }],
  [['B2', 'E3', 'G3', 'F#5'], 1, [5, 2, 1, 2], undefined, { velocity: 0.73, pedal: false }],
  // Compás 39
  [['B1', 'B2', 'B4', 'D#5'], 1, [5, 1, 1, 2], undefined, { velocity: 0.8, pedal: false }],
  [['F#2', 'B2', 'D#3'], 1, [5, 2, 1], undefined, { velocity: 0.73, pedal: false }],
  [['F#2', 'B2', 'D#3', 'F#5'], 1, [5, 2, 1, 3], undefined, { velocity: 0.73, pedal: false }],
  // Compás 40
  [['E2', 'E3', 'G4', 'E5'], 1, [5, 1, 1, 5], undefined, { velocity: 0.8, pedal: true }],
  [['B2', 'E3', 'G3'], 1, [5, 2, 1], undefined, { velocity: 0.73, pedal: false }],
  [['B2', 'E3', 'G3', 'B4'], 1, [5, 2, 1, 2], undefined, { velocity: 0.73, pedal: false }],
  // Compás 41
  [['E2', 'G4', 'E5'], 0.5, [4, 1, 5], 'Ma-', { velocity: 0.76, pedal: true }],
  ['B2', 0.5, 1, undefined, { velocity: 0.69, pedal: false }],
  ['E3', 0.5, 2, undefined, { velocity: 0.69, pedal: false }],
  [['G3', 'G5'], 0.5, [1, 3], 'gia', { velocity: 0.69, pedal: false }],
  [['E3', 'F#5'], 0.5, [3, 2], 'hoy', { velocity: 0.69, pedal: false }],
  ['B2', 0.5, 5, undefined, { velocity: 0.69, pedal: false }],
  // Compás 42
  [['E2', 'G4', 'E5'], 0.5, [4, 1, 5], undefined, { velocity: 0.76, pedal: true }],
  ['B2', 0.5, 1, undefined, { velocity: 0.69, pedal: false }],
  ['E3', 0.5, 2, undefined, { velocity: 0.69, pedal: false }],
  ['G3', 0.5, 1, undefined, { velocity: 0.69, pedal: false }],
  [['E3', 'B5'], 0.5, [3, 3], undefined, { velocity: 0.69, pedal: false }],
  ['B2', 0.5, 5, undefined, { velocity: 0.69, pedal: false }],
  // Compás 43
  [['A1', 'C5', 'A5'], 0.5, [4, 1, 5], undefined, { velocity: 0.76, pedal: true }],
  ['E2', 0.5, 1, undefined, { velocity: 0.69, pedal: false }],
  ['A2', 0.5, 2, undefined, { velocity: 0.69, pedal: false }],
  ['C3', 0.5, 1, undefined, { velocity: 0.69, pedal: false }],
  ['A2', 0.5, 3, undefined, { velocity: 0.69, pedal: false }],
  ['E2', 0.5, 5, undefined, { velocity: 0.69, pedal: false }],
  // Compás 44
  [['B1', 'D#5', 'F#5'], 0.5, [4, 1, 2], undefined, { velocity: 0.76, pedal: true }],
  ['F#2', 0.5, 1, undefined, { velocity: 0.69, pedal: false }],
  ['B2', 0.5, 2, undefined, { velocity: 0.69, pedal: false }],
  ['D#3', 0.5, 1, undefined, { velocity: 0.69, pedal: false }],
  ['B2', 0.5, 3, undefined, { velocity: 0.69, pedal: false }],
  ['F#2', 0.5, 5, undefined, { velocity: 0.69, pedal: false }],
  // Compás 45
  [['E2', 'G4', 'E5'], 0.5, [3, 1, 5], undefined, { velocity: 0.76, pedal: true }],
  ['B2', 0.5, 1, undefined, { velocity: 0.69, pedal: false }],
  ['E3', 0.5, 2, undefined, { velocity: 0.69, pedal: false }],
  [['G3', 'G5'], 0.5, [1, 3], undefined, { velocity: 0.69, pedal: false }],
  [['E3', 'F#5'], 0.5, [3, 2], undefined, { velocity: 0.69, pedal: false }],
  ['B2', 0.5, 5, undefined, { velocity: 0.69, pedal: false }],
  // Compás 46
  [['C2', 'C5', 'D#5'], 0.5, [4, 1, 2], undefined, { velocity: 0.76, pedal: false }],
  ['G2', 0.5, 1, undefined, { velocity: 0.69, pedal: false }],
  ['C3', 0.5, 2, undefined, { velocity: 0.69, pedal: false }],
  ['E3', 0.5, 1, undefined, { velocity: 0.69, pedal: false }],
  [['C3', 'F5'], 0.5, [3, 3], undefined, { velocity: 0.69, pedal: false }],
  ['G2', 0.5, 5, undefined, { velocity: 0.69, pedal: false }],
  // Compás 47
  [['E2', 'G4', 'B4'], 0.5, [4, 1, 2], undefined, { velocity: 0.76, pedal: true }],
  ['B2', 0.5, 1, undefined, { velocity: 0.69, pedal: false }],
  ['E3', 0.5, 2, undefined, { velocity: 0.69, pedal: false }],
  ['G3', 0.5, 1, undefined, { velocity: 0.69, pedal: false }],
  [['E3', 'B4'], 0.5, [3, 2], undefined, { velocity: 0.69, pedal: false }],
  ['B2', 0.5, 5, undefined, { velocity: 0.69, pedal: false }],
  // Compás 48
  [['E2', 'G4', 'E5'], 0.5, [4, 1, 5], undefined, { velocity: 0.76, pedal: true }],
  ['B2', 0.5, 1, undefined, { velocity: 0.69, pedal: false }],
  ['E3', 0.5, 2, undefined, { velocity: 0.69, pedal: false }],
  [['G3', 'G5'], 0.5, [1, 3], undefined, { velocity: 0.69, pedal: false }],
  [['E3', 'F#5'], 0.5, [3, 2], undefined, { velocity: 0.69, pedal: false }],
  ['B2', 0.5, 5, undefined, { velocity: 0.69, pedal: false }],
  // Compás 49
  [['E2', 'G4', 'E5'], 0.5, [4, 1, 5], undefined, { velocity: 0.76, pedal: true }],
  ['B2', 0.5, 1, undefined, { velocity: 0.69, pedal: false }],
  ['E3', 0.5, 2, undefined, { velocity: 0.69, pedal: false }],
  ['G3', 0.5, 1, undefined, { velocity: 0.69, pedal: false }],
  [['E3', 'B5'], 0.5, [3, 3], undefined, { velocity: 0.69, pedal: false }],
  ['B2', 0.5, 5, undefined, { velocity: 0.69, pedal: false }],
  // Compás 50
  [['D2', 'F#5', 'D6'], 0.5, [4, 1, 5], undefined, { velocity: 0.76, pedal: false }],
  ['A2', 0.5, 1, undefined, { velocity: 0.69, pedal: false }],
  ['D3', 0.5, 2, undefined, { velocity: 0.69, pedal: false }],
  ['F#3', 0.5, 1, undefined, { velocity: 0.69, pedal: false }],
  [['D3', 'C#6'], 0.5, [3, 3], undefined, { velocity: 0.69, pedal: false }],
  ['A2', 0.5, 5, undefined, { velocity: 0.69, pedal: false }],
  // Compás 51
  [['C2', 'E5', 'C6'], 0.5, [4, 1, 5], undefined, { velocity: 0.76, pedal: false }],
  ['G2', 0.5, 1, undefined, { velocity: 0.69, pedal: false }],
  ['C3', 0.5, 2, undefined, { velocity: 0.69, pedal: false }],
  ['E3', 0.5, 1, undefined, { velocity: 0.69, pedal: false }],
  [['C3', 'G#5'], 0.5, [3, 3], undefined, { velocity: 0.69, pedal: false }],
  ['G2', 0.5, 5, undefined, { velocity: 0.69, pedal: false }],
  // Compás 52
  [['A1', 'A5', 'C6'], 0.5, [4, 1, 2], undefined, { velocity: 0.76, pedal: false }],
  ['E2', 0.5, 1, undefined, { velocity: 0.69, pedal: false }],
  ['A2', 0.5, 2, undefined, { velocity: 0.69, pedal: false }],
  [['C3', 'B5'], 0.5, [1, 3], undefined, { velocity: 0.69, pedal: false }],
  [['A2', 'Bb5'], 0.5, [3, 2], undefined, { velocity: 0.69, pedal: false }],
  ['E2', 0.5, 5, undefined, { velocity: 0.69, pedal: false }],
  // Compás 53
  [['E2', 'B4', 'F#5'], 0.5, [5, 1, 4], undefined, { velocity: 0.76, pedal: true }],
  ['B2', 0.5, 1, undefined, { velocity: 0.69, pedal: false }],
  ['E3', 0.5, 2, undefined, { velocity: 0.69, pedal: false }],
  ['G3', 0.5, 1, undefined, { velocity: 0.69, pedal: false }],
  [['E3', 'E5'], 0.5, [3, 3], undefined, { velocity: 0.69, pedal: false }],
  ['B2', 0.5, 5, undefined, { velocity: 0.69, pedal: false }],
  // Compás 54
  [['B1', 'B4', 'D#5'], 0.5, [4, 1, 2], undefined, { velocity: 0.76, pedal: false }],
  ['F#2', 0.5, 1, undefined, { velocity: 0.69, pedal: false }],
  ['B2', 0.5, 2, undefined, { velocity: 0.69, pedal: false }],
  ['D#3', 0.5, 1, undefined, { velocity: 0.69, pedal: false }],
  [['B2', 'F#5'], 0.5, [3, 3], undefined, { velocity: 0.69, pedal: false }],
  ['F#2', 0.5, 5, undefined, { velocity: 0.69, pedal: false }],
  // Compás 55
  [['E2', 'G4', 'E5'], 0.5, [3, 1, 5], undefined, { velocity: 0.76, pedal: true }],
  ['B2', 0.5, 1, undefined, { velocity: 0.69, pedal: false }],
  ['E3', 0.5, 2, undefined, { velocity: 0.69, pedal: false }],
  ['G3', 0.5, 1, undefined, { velocity: 0.69, pedal: false }],
  [['E3', 'G5'], 0.5, [3, 3], undefined, { velocity: 0.69, pedal: false }],
  ['B2', 0.5, 5, undefined, { velocity: 0.69, pedal: false }],
  // Compás 56
  [['E2', 'G5', 'B5'], 0.5, [4, 1, 2], undefined, { velocity: 0.76, pedal: true }],
  ['B2', 0.5, 1, undefined, { velocity: 0.69, pedal: false }],
  ['E3', 0.5, 2, undefined, { velocity: 0.69, pedal: false }],
  ['G3', 0.5, 1, undefined, { velocity: 0.69, pedal: false }],
  [['E3', 'G5'], 0.5, [3, 3], undefined, { velocity: 0.69, pedal: false }],
  ['B2', 0.5, 5, undefined, { velocity: 0.69, pedal: false }],
  // Compás 57 (Cromática)
  [['E2', 'E5'], 0.5, [4, 3], '🧹 Vuelo crom.', { velocity: 0.72, pedal: false, staccato: true }],
  ['F5', 0.5, 4, undefined, { velocity: 0.65 }],
  [['B2', 'E3', 'G3', 'F#5'], 0.5, [5, 2, 1, 5], undefined, { velocity: 0.65, pedal: false, staccato: true }],
  ['G5', 0.5, 2, undefined, { velocity: 0.65 }],
  [['B2', 'E3', 'G3', 'G#5'], 0.5, [5, 2, 1, 3], undefined, { velocity: 0.65, pedal: false, staccato: true }],
  ['A5', 0.5, 4, undefined, { velocity: 0.65 }],
  // Compás 58 (Cromática)
  [['F2', 'F5'], 0.5, [3, 2], undefined, { velocity: 0.73, pedal: false, staccato: true }],
  ['F#5', 0.5, 3, undefined, { velocity: 0.66 }],
  [['C3', 'F3', 'G#3', 'G5'], 0.5, [5, 2, 1, 4], undefined, { velocity: 0.66, pedal: false, staccato: true }],
  ['G#5', 0.5, 5, undefined, { velocity: 0.66 }],
  [['C3', 'F3', 'G#3', 'A5'], 0.5, [5, 2, 1, 2], undefined, { velocity: 0.66, pedal: false, staccato: true }],
  ['Bb5', 0.5, 3, undefined, { velocity: 0.66 }],
  // Compás 59 (Cromática)
  [['F#2', 'F#5'], 0.5, [3, 1], undefined, { velocity: 0.75, pedal: false, staccato: true }],
  ['G5', 0.5, 2, undefined, { velocity: 0.68 }],
  [['C#3', 'F#3', 'A3', 'G#5'], 0.5, [5, 2, 1, 3], undefined, { velocity: 0.68, pedal: false, staccato: true, hands: ['left', 'left', 'left', 'right'] }],
  ['A5', 0.5, 4, undefined, { velocity: 0.68 }],
  [['C#3', 'F#3', 'A3', 'Bb5'], 0.5, [5, 2, 1, 5], undefined, { velocity: 0.68, pedal: false, staccato: true, hands: ['left', 'left', 'left', 'right'] }],
  ['B5', 0.5, 2, undefined, { velocity: 0.68 }],
  // Compás 60 (Cromática)
  [['G2', 'G5'], 0.5, [3, 1], undefined, { velocity: 0.77, pedal: false, staccato: true }],
  ['G#5', 0.5, 2, undefined, { velocity: 0.69 }],
  [['D3', 'G3', 'A#3', 'A5'], 0.5, [5, 2, 1, 3], undefined, { velocity: 0.69, pedal: false, staccato: true, hands: ['left', 'left', 'left', 'right'] }],
  ['Bb5', 0.5, 4, undefined, { velocity: 0.69 }],
  [['D3', 'G3', 'A#3', 'B5'], 0.5, [5, 2, 1, 5], undefined, { velocity: 0.69, pedal: false, staccato: true, hands: ['left', 'left', 'left', 'right'] }],
  ['C6', 0.5, 2, undefined, { velocity: 0.69 }],
  // Compás 61 (Cromática)
  [['E2', 'B5'], 0.5, [3, 1], undefined, { velocity: 0.78, pedal: false, staccato: true }],
  ['A5', 0.5, 4, undefined, { velocity: 0.71 }],
  [['B2', 'E3', 'G3', 'G#5'], 0.5, [5, 2, 1, 3], undefined, { velocity: 0.71, pedal: false, staccato: true }],
  ['G5', 0.5, 2, undefined, { velocity: 0.71 }],
  [['B2', 'E3', 'G3', 'F#5'], 0.5, [5, 2, 1, 1], undefined, { velocity: 0.71, pedal: false, staccato: true }],
  ['F5', 0.5, 4, undefined, { velocity: 0.71 }],
  // Compás 62 (Cromática)
  [['D#2', 'Bb5'], 0.5, [3, 5], undefined, { velocity: 0.79, pedal: false, staccato: true }],
  ['A5', 0.5, 4, undefined, { velocity: 0.72 }],
  [['A#2', 'D#3', 'G3', 'G#5'], 0.5, [5, 2, 1, 3], undefined, { velocity: 0.72, pedal: false, staccato: true }],
  ['G5', 0.5, 2, undefined, { velocity: 0.72 }],
  [['A#2', 'D#3', 'G3', 'F#5'], 0.5, [5, 2, 1, 1], undefined, { velocity: 0.72, pedal: false, staccato: true }],
  ['F5', 0.5, 4, undefined, { velocity: 0.72 }],
  // Compás 63 (Cromática)
  [['D2', 'A5'], 0.5, [3, 5], undefined, { velocity: 0.81, pedal: false, staccato: true }],
  ['G#5', 0.5, 4, undefined, { velocity: 0.74 }],
  [['A2', 'D3', 'F3', 'G5'], 0.5, [5, 2, 1, 3], undefined, { velocity: 0.74, pedal: false, staccato: true }],
  ['F#5', 0.5, 2, undefined, { velocity: 0.74 }],
  [['A2', 'D3', 'F3', 'F5'], 0.5, [5, 2, 1, 1], undefined, { velocity: 0.74, pedal: false, staccato: true }],
  ['E5', 0.5, 4, undefined, { velocity: 0.74 }],
  // Compás 64 (Cromática)
  [['B1', 'D#5'], 1, [3, 3], undefined, { velocity: 0.82, pedal: false, staccato: true }],
  [['F#2', 'B2', 'D#3', 'F#5'], 1, [5, 2, 1, 5], undefined, { velocity: 0.75, pedal: false, staccato: true }],
  [['F#2', 'B2', 'D#3', 'B5'], 1, [5, 2, 1, 1], undefined, { velocity: 0.75, pedal: false, staccato: true }],
  // Compás 65 (Cromática)
  [['E2', 'E5'], 0.5, [3, 5], undefined, { velocity: 0.84, pedal: false, staccato: true }],
  ['G5', 0.5, 1, undefined, { velocity: 0.77 }],
  [['B2', 'E3', 'G3', 'B5'], 0.5, [5, 2, 1, 3], undefined, { velocity: 0.77, pedal: false, staccato: true }],
  ['E6', 0.5, 4, undefined, { velocity: 0.77 }],
  [['B2', 'E3', 'G3', 'B5'], 0.5, [5, 2, 1, 1], undefined, { velocity: 0.77, pedal: false, staccato: true }],
  ['G5', 0.5, 5, undefined, { velocity: 0.77 }],
  // Compás 66 (Cromática)
  [['F2', 'F5'], 0.5, [3, 4], undefined, { velocity: 0.85, pedal: false, staccato: true }],
  ['A5', 0.5, 5, undefined, { velocity: 0.78 }],
  [['C3', 'F3', 'A3', 'C6'], 0.5, [5, 2, 1, 1], undefined, { velocity: 0.78, pedal: false, staccato: true, hands: ['left', 'left', 'left', 'right'] }],
  ['F6', 0.5, 5, undefined, { velocity: 0.78 }],
  [['C3', 'F3', 'A3', 'C6'], 0.5, [5, 2, 1, 1], undefined, { velocity: 0.78, pedal: false, staccato: true, hands: ['left', 'left', 'left', 'right'] }],
  ['A5', 0.5, 5, undefined, { velocity: 0.78 }],
  // Compás 67 (Cromática)
  [['F#2', 'F#5'], 0.5, [3, 3], undefined, { velocity: 0.87, pedal: false, staccato: true }],
  ['A5', 0.5, 5, undefined, { velocity: 0.8 }],
  [['C#3', 'F#3', 'A3', 'C#6'], 0.5, [5, 2, 1, 1], undefined, { velocity: 0.8, pedal: false, staccato: true, hands: ['left', 'left', 'left', 'right'] }],
  ['F#6', 0.5, 5, undefined, { velocity: 0.8 }],
  [['C#3', 'F#3', 'A3', 'C#6'], 0.5, [5, 2, 1, 1], undefined, { velocity: 0.8, pedal: false, staccato: true, hands: ['left', 'left', 'left', 'right'] }],
  ['A5', 0.5, 5, undefined, { velocity: 0.8 }],
  // Compás 68 (Cromática)
  [['G2', 'G5'], 0.5, [3, 4], undefined, { velocity: 0.88, pedal: false, staccato: true }],
  ['B5', 0.5, 5, undefined, { velocity: 0.81 }],
  [['D3', 'G3', 'B3', 'D6'], 0.5, [5, 2, 1, 1], undefined, { velocity: 0.81, pedal: false, staccato: true, hands: ['left', 'left', 'left', 'right'] }],
  ['G6', 0.5, 5, undefined, { velocity: 0.81 }],
  [['D3', 'G3', 'B3', 'D6'], 0.5, [5, 2, 1, 1], undefined, { velocity: 0.81, pedal: false, staccato: true, hands: ['left', 'left', 'left', 'right'] }],
  ['B5', 0.5, 5, undefined, { velocity: 0.81 }],
  // Compás 69 (Cromática)
  [['A1', 'C6'], 1, [3, 2], undefined, { velocity: 0.9, pedal: false, staccato: true }],
  [['E2', 'A2', 'C3', 'B5'], 1, [5, 2, 1, 1], undefined, { velocity: 0.83, pedal: false, staccato: true }],
  [['E2', 'A2', 'C3', 'A5'], 1, [5, 2, 1, 4], undefined, { velocity: 0.83, pedal: false, staccato: true }],
  // Compás 70 (Cromática)
  [['B1', 'D#6'], 1, [4, 5], undefined, { velocity: 0.91, pedal: false, staccato: true }],
  [['F#2', 'B2', 'D#3', 'C#6'], 1, [5, 2, 1, 4], undefined, { velocity: 0.84, pedal: false, staccato: true }],
  [['F#2', 'B2', 'D#3', 'B5'], 1, [5, 2, 1, 3], undefined, { velocity: 0.84, pedal: false, staccato: true }],
  // Compás 71 (Cromática)
  [['B1', 'F#5'], 1, [4, 2], undefined, { velocity: 0.92, pedal: false, staccato: true }],
  [['F#2', 'B2', 'D#3', 'B5'], 1, [5, 2, 1, 5], undefined, { velocity: 0.85, pedal: false, staccato: true }],
  [['F#2', 'B2', 'D#3', 'D#6'], 1, [5, 2, 1, 1], undefined, { velocity: 0.85, pedal: false, staccato: true }],
  // Compás 72 (Cromática)
  [['B1', 'B5'], 1, [4, 5], undefined, { velocity: 0.92, pedal: false, staccato: true }],
  [['F#2', 'B2', 'D#3'], 1, [5, 2, 1], undefined, { velocity: 0.85, pedal: false, staccato: true }],
  [['F#2', 'B2', 'D#3', 'B4'], 1, [5, 2, 1, 2], undefined, { velocity: 0.85, pedal: false, staccato: true }],
  // Compás 73
  [['E2', 'E3', 'E4', 'B4', 'E5'], 1, [5, 1, 1, 4, 5], 'Ma-', { velocity: 0.96, pedal: true }],
  [['B2', 'E3', 'G3'], 0.5, [5, 2, 1], undefined, { velocity: 0.89, pedal: false }],
  ['G5', 0.5, 3, 'gia', { velocity: 0.89 }],
  [['B2', 'E3', 'G3', 'F#5'], 1, [5, 2, 1, 2], 'hoy', { velocity: 0.89, pedal: false }],
  // Compás 74
  [['E2', 'E3', 'E4', 'B4', 'E5'], 1, [5, 1, 1, 4, 5], undefined, { velocity: 0.96, pedal: true }],
  [['B2', 'E3', 'G3'], 1, [5, 2, 1], undefined, { velocity: 0.89, pedal: false }],
  [['B2', 'E3', 'G3', 'B5'], 1, [5, 2, 1, 3], undefined, { velocity: 0.89, pedal: false }],
  // Compás 75
  [['A1', 'A2', 'A4', 'E5', 'A5'], 1, [5, 1, 1, 4, 5], undefined, { velocity: 0.96, pedal: true }],
  [['E2', 'A2', 'C3'], 1, [5, 2, 1], undefined, { velocity: 0.89, pedal: false }],
  [['E2', 'A2', 'C3'], 1, [5, 2, 1], undefined, { velocity: 0.89, pedal: false }],
  // Compás 76
  [['B1', 'B2', 'F#4', 'D#5', 'F#5'], 1, [5, 1, 1, 4, 5], undefined, { velocity: 0.96, pedal: true }],
  [['F#2', 'B2', 'D#3'], 1, [5, 2, 1], undefined, { velocity: 0.89, pedal: false }],
  [['F#2', 'B2', 'D#3'], 1, [5, 2, 1], undefined, { velocity: 0.89, pedal: false }],
  // Compás 77
  [['E2', 'E3', 'E4', 'B4', 'E5'], 1, [5, 1, 1, 4, 5], undefined, { velocity: 0.96, pedal: true }],
  [['B2', 'E3', 'G3'], 0.5, [5, 2, 1], undefined, { velocity: 0.89, pedal: false }],
  ['G5', 0.5, 3, undefined, { velocity: 0.89 }],
  [['B2', 'E3', 'G3', 'F#5'], 1, [5, 2, 1, 2], undefined, { velocity: 0.89, pedal: false }],
  // Compás 78
  [['C2', 'C3', 'D#4', 'C5', 'D#5'], 1, [5, 1, 1, 4, 5], undefined, { velocity: 0.96, pedal: false }],
  [['G2', 'C3', 'E3'], 1, [5, 2, 1], undefined, { velocity: 0.89, pedal: false }],
  [['G2', 'C3', 'E3', 'F5'], 1, [5, 2, 1, 3], undefined, { velocity: 0.89, pedal: false }],
  // Compás 79
  [['E2', 'E3', 'B3', 'G4', 'B4'], 1, [5, 1, 1, 4, 5], undefined, { velocity: 0.96, pedal: true }],
  [['B2', 'E3', 'G3'], 1, [5, 2, 1], undefined, { velocity: 0.89, pedal: false }],
  [['B2', 'E3', 'G3', 'B4'], 1, [5, 2, 1, 2], undefined, { velocity: 0.89, pedal: false }],
  // Compás 80
  [['E2', 'E3', 'E4', 'B4', 'E5'], 1, [5, 1, 1, 4, 5], undefined, { velocity: 0.96, pedal: true }],
  [['B2', 'E3', 'G3'], 0.5, [5, 2, 1], undefined, { velocity: 0.89, pedal: false }],
  ['G5', 0.5, 3, undefined, { velocity: 0.89 }],
  [['B2', 'E3', 'G3', 'F#5'], 1, [5, 2, 1, 2], undefined, { velocity: 0.89, pedal: false }],
  // Compás 81
  [['E2', 'E3', 'E4', 'B4', 'E5'], 1, [5, 1, 1, 4, 5], undefined, { velocity: 0.96, pedal: true }],
  [['B2', 'E3', 'G3'], 1, [5, 2, 1], undefined, { velocity: 0.89, pedal: false }],
  [['B2', 'E3', 'G3', 'B5'], 1, [5, 2, 1, 3], undefined, { velocity: 0.89, pedal: false }],
  // Compás 82
  [['D2', 'D3', 'D5', 'A5', 'D6'], 1, [5, 1, 1, 4, 5], undefined, { velocity: 0.96, pedal: false }],
  [['A2', 'D3', 'F#3'], 1, [5, 2, 1], undefined, { velocity: 0.89, pedal: false }],
  [['A2', 'D3', 'F#3', 'C#6'], 1, [5, 2, 1, 3], undefined, { velocity: 0.89, pedal: false }],
  // Compás 83
  [['C2', 'C3', 'C5', 'G5', 'C6'], 1, [5, 1, 1, 4, 5], undefined, { velocity: 0.96, pedal: false }],
  [['G2', 'C3', 'E3'], 1, [5, 2, 1], undefined, { velocity: 0.89, pedal: false }],
  [['G2', 'C3', 'E3', 'G#5'], 1, [5, 2, 1, 3], undefined, { velocity: 0.89, pedal: false }],
  // Compás 84
  [['A1', 'A2', 'C5', 'A5', 'C6'], 1, [5, 1, 1, 4, 5], undefined, { velocity: 0.96, pedal: false }],
  [['E2', 'A2', 'C3'], 0.5, [5, 2, 1], undefined, { velocity: 0.89, pedal: false }],
  ['B5', 0.5, 3, undefined, { velocity: 0.89 }],
  [['E2', 'A2', 'C3', 'Bb5'], 1, [5, 2, 1, 2], undefined, { velocity: 0.89, pedal: false }],
  // Compás 85
  [['E2', 'E3', 'F#4', 'B4', 'F#5'], 1, [5, 1, 1, 2, 5], undefined, { velocity: 0.96, pedal: true }],
  [['B2', 'E3', 'G3'], 1, [5, 2, 1], undefined, { velocity: 0.89, pedal: false }],
  [['B2', 'E3', 'G3', 'E5'], 1, [5, 2, 1, 3], undefined, { velocity: 0.89, pedal: false }],
  // Compás 86
  [['B1', 'B2', 'D#4', 'B4', 'D#5'], 1, [5, 1, 1, 4, 5], undefined, { velocity: 0.96, pedal: false }],
  [['F#2', 'B2', 'D#3'], 1, [5, 2, 1], undefined, { velocity: 0.89, pedal: false }],
  [['F#2', 'B2', 'D#3', 'F#5'], 1, [5, 2, 1, 3], undefined, { velocity: 0.89, pedal: false }],
  // Compás 87
  [['E2', 'E3', 'E4', 'B4', 'E5'], 1, [5, 1, 1, 4, 5], undefined, { velocity: 0.96, pedal: true }],
  [['B2', 'E3', 'G3'], 1, [5, 2, 1], undefined, { velocity: 0.89, pedal: false }],
  [['B2', 'E3', 'G3', 'G5'], 1, [5, 2, 1, 3], undefined, { velocity: 0.89, pedal: false }],
  // Compás 88
  [['E2', 'E3', 'B4', 'G5', 'B5'], 1, [5, 1, 1, 4, 5], undefined, { velocity: 0.96, pedal: true }],
  [['B2', 'E3', 'G3'], 1, [5, 2, 1], undefined, { velocity: 0.89, pedal: false }],
  [['B2', 'E3', 'G3', 'G5'], 1, [5, 2, 1, 3], undefined, { velocity: 0.89, pedal: false }],
  // Compás 89 (Clímax)
  [['E2', 'E3', 'B4', 'G5', 'B5'], 1, [5, 1, 1, 4, 5], undefined, { velocity: 0.98, pedal: true }],
  [['B2', 'E3', 'G3'], 1, [5, 2, 1], undefined, { velocity: 0.91, pedal: false }],
  [['B2', 'E3', 'G3', 'G5'], 1, [5, 2, 1, 3], undefined, { velocity: 0.91, pedal: false }],
  // Compás 90 (Clímax)
  [['E2', 'E3', 'B4', 'G5', 'B5'], 1, [5, 1, 1, 4, 5], undefined, { velocity: 0.98, pedal: true }],
  [['B2', 'E3', 'G3'], 1, [5, 2, 1], undefined, { velocity: 0.91, pedal: false }],
  [['B2', 'E3', 'G3', 'G5'], 1, [5, 2, 1, 3], undefined, { velocity: 0.91, pedal: false }],
  // Compás 91 (Clímax)
  [['C2', 'C3', 'C5', 'G5', 'C6'], 1, [5, 1, 1, 4, 5], undefined, { velocity: 0.98, pedal: true }],
  [['G2', 'C3', 'E3'], 1, [5, 2, 1], undefined, { velocity: 0.91, pedal: false }],
  [['G2', 'C3', 'E3', 'B5'], 1, [5, 2, 1, 3], undefined, { velocity: 0.91, pedal: false }],
  // Compás 92 (Clímax)
  [['B1', 'B2', 'A#4', 'F#5', 'A#5'], 1, [5, 1, 1, 4, 5], undefined, { velocity: 0.98, pedal: false }],
  [['F#2', 'B2', 'D#3'], 1, [5, 2, 1], undefined, { velocity: 0.91, pedal: false }],
  [['F#2', 'B2', 'D#3', 'F#5'], 1, [5, 2, 1, 3], undefined, { velocity: 0.91, pedal: false }],
  // Compás 93 (Clímax)
  [['E2', 'E3', 'G4', 'E5', 'G5'], 1, [5, 1, 1, 4, 5], undefined, { velocity: 0.98, pedal: false }],
  [['B2', 'E3', 'G3'], 0.5, [5, 2, 1], undefined, { velocity: 0.91, pedal: false }],
  ['B5', 0.5, 3, undefined, { velocity: 0.91 }],
  [['B2', 'E3', 'G3', 'Bb5'], 1, [5, 2, 1, 2], undefined, { velocity: 0.91, pedal: false }],
  // Compás 94 (Clímax)
  [['B1', 'B2', 'A#3', 'F#4', 'A#4'], 1, [5, 1, 1, 4, 5], undefined, { velocity: 0.98, pedal: false }],
  [['F#2', 'B2', 'D#3'], 1, [5, 2, 1], undefined, { velocity: 0.91, pedal: false }],
  [['F#2', 'B2', 'D#3', 'B4'], 1, [5, 2, 1, 2], undefined, { velocity: 0.91, pedal: false }],
  // Compás 95 (Clímax)
  [['E2', 'E3', 'B4', 'G5', 'B5'], 1, [5, 1, 1, 4, 5], undefined, { velocity: 0.98, pedal: true }],
  [['B2', 'E3', 'G3'], 1, [5, 2, 1], undefined, { velocity: 0.91, pedal: false }],
  [['B2', 'E3', 'G3', 'E6'], 1, [5, 2, 1, 3], undefined, { velocity: 0.91, pedal: false }],
  // Compás 96 (Clímax)
  [['E2', 'E3', 'G5', 'E6', 'G6'], 1, [5, 1, 1, 4, 5], undefined, { velocity: 0.98, pedal: true }],
  [['B2', 'E3', 'G3'], 1, [5, 2, 1], undefined, { velocity: 0.91, pedal: false }],
  [['B2', 'E3', 'G3', 'F#6'], 1, [5, 2, 1, 3], undefined, { velocity: 0.91, pedal: false }],
  // Compás 97 (Coda)
  [['E2', 'E6'], 0.5, [4, 2], '🌌 Coda', { velocity: 0.67, pedal: true }],
  ['B2', 0.5, 1, undefined, { velocity: 0.6, pedal: false }],
  ['E3', 0.5, 2, undefined, { velocity: 0.6, pedal: false }],
  [['G3', 'G6'], 0.5, [1, 3], undefined, { velocity: 0.6, pedal: false }],
  [['E3', 'F#6'], 0.5, [3, 2], undefined, { velocity: 0.6, pedal: false }],
  ['B2', 0.5, 5, undefined, { velocity: 0.6, pedal: false }],
  // Compás 98 (Coda)
  [['E2', 'E6'], 0.5, [4, 3], undefined, { velocity: 0.65, pedal: true }],
  ['B2', 0.5, 1, undefined, { velocity: 0.58, pedal: false }],
  ['E3', 0.5, 2, undefined, { velocity: 0.58, pedal: false }],
  ['G3', 0.5, 1, undefined, { velocity: 0.58, pedal: false }],
  [['E3', 'B5'], 0.5, [3, 3], undefined, { velocity: 0.58, pedal: false }],
  ['B2', 0.5, 5, undefined, { velocity: 0.58, pedal: false }],
  // Compás 99 (Coda)
  [['C2', 'C6'], 0.5, [4, 3], undefined, { velocity: 0.63, pedal: false }],
  ['G2', 0.5, 1, undefined, { velocity: 0.56, pedal: false }],
  ['C3', 0.5, 2, undefined, { velocity: 0.56, pedal: false }],
  ['E3', 0.5, 1, undefined, { velocity: 0.56, pedal: false }],
  [['C3', 'G#5'], 0.5, [3, 3], undefined, { velocity: 0.56, pedal: false }],
  ['G2', 0.5, 5, undefined, { velocity: 0.56, pedal: false }],
  // Compás 100 (Coda)
  [['B1', 'B5'], 0.5, [4, 3], undefined, { velocity: 0.61, pedal: true }],
  ['F#2', 0.5, 1, undefined, { velocity: 0.54, pedal: false }],
  ['B2', 0.5, 2, undefined, { velocity: 0.54, pedal: false }],
  ['D#3', 0.5, 1, undefined, { velocity: 0.54, pedal: false }],
  [['B2', 'F#5'], 0.5, [3, 3], undefined, { velocity: 0.54, pedal: false }],
  ['F#2', 0.5, 5, undefined, { velocity: 0.54, pedal: false }],
  // Compás 101 (Coda)
  [['E2', 'E5'], 0.5, [3, 3], undefined, { velocity: 0.59, pedal: true }],
  ['B2', 0.5, 1, undefined, { velocity: 0.52, pedal: false }],
  ['E3', 0.5, 2, undefined, { velocity: 0.52, pedal: false }],
  [['G3', 'G5'], 0.5, [1, 3], undefined, { velocity: 0.52, pedal: false }],
  [['E3', 'F#5'], 0.5, [3, 2], undefined, { velocity: 0.52, pedal: false }],
  ['B2', 0.5, 5, undefined, { velocity: 0.52, pedal: false }],
  // Compás 102 (Coda)
  [['E2', 'E5'], 0.5, [4, 3], undefined, { velocity: 0.57, pedal: true }],
  ['B2', 0.5, 1, undefined, { velocity: 0.5, pedal: false }],
  ['E3', 0.5, 2, undefined, { velocity: 0.5, pedal: false }],
  ['G3', 0.5, 1, undefined, { velocity: 0.5, pedal: false }],
  [['E3', 'B4'], 0.5, [3, 2], undefined, { velocity: 0.5, pedal: false }],
  ['B2', 0.5, 5, undefined, { velocity: 0.5, pedal: false }],
  // Compás 103 (Coda)
  [['F2', 'C5'], 0.5, [4, 3], undefined, { velocity: 0.55, pedal: false }],
  ['C3', 0.5, 1, undefined, { velocity: 0.48, pedal: false }],
  ['F3', 0.5, 2, undefined, { velocity: 0.48, pedal: false }],
  ['A3', 0.5, 1, undefined, { velocity: 0.48, pedal: false, hands: ['left'] }],
  [['F3', 'A4'], 0.5, [3, 2], undefined, { velocity: 0.48, pedal: false }],
  ['C3', 0.5, 5, undefined, { velocity: 0.48, pedal: false }],
  // Compás 104 (Coda)
  [['E2', 'B4'], 0.5, [4, 2], undefined, { velocity: 0.53, pedal: true }],
  ['B2', 0.5, 1, undefined, { velocity: 0.46, pedal: false }],
  ['E3', 0.5, 2, undefined, { velocity: 0.46, pedal: false }],
  ['G3', 0.5, 1, undefined, { velocity: 0.46, pedal: false }],
  [['E3', 'E5'], 0.5, [3, 3], undefined, { velocity: 0.46, pedal: false }],
  ['B2', 0.5, 5, undefined, { velocity: 0.46, pedal: false }],
  // Compás 105 (Coda)
  [['B1', 'D#5'], 0.5, [4, 3], undefined, { velocity: 0.51, pedal: false }],
  ['F#2', 0.5, 1, undefined, { velocity: 0.44, pedal: false }],
  ['B2', 0.5, 2, undefined, { velocity: 0.44, pedal: false }],
  ['D#3', 0.5, 1, undefined, { velocity: 0.44, pedal: false }],
  [['B2', 'F#5'], 0.5, [3, 3], undefined, { velocity: 0.44, pedal: false }],
  ['F#2', 0.5, 5, undefined, { velocity: 0.44, pedal: false }],
  // Compás 106 (Coda)
  [['E2', 'G5'], 0.5, [3, 3], undefined, { velocity: 0.49, pedal: true }],
  ['B2', 0.5, 1, undefined, { velocity: 0.42, pedal: false }],
  ['E3', 0.5, 2, undefined, { velocity: 0.42, pedal: false }],
  ['G3', 0.5, 1, undefined, { velocity: 0.42, pedal: false }],
  [['E3', 'F#5'], 0.5, [3, 3], undefined, { velocity: 0.42, pedal: false }],
  ['B2', 0.5, 5, undefined, { velocity: 0.42, pedal: false }],
  // Compás 107 (Coda)
  [['E2', 'E5'], 0.5, [4, 3], undefined, { velocity: 0.47, pedal: true }],
  ['B2', 0.5, 1, undefined, { velocity: 0.4, pedal: false }],
  ['E3', 0.5, 2, undefined, { velocity: 0.4, pedal: false }],
  ['G3', 0.5, 1, undefined, { velocity: 0.4, pedal: false }],
  ['E3', 0.5, 3, undefined, { velocity: 0.4, pedal: false }],
  ['B2', 0.5, 5, undefined, { velocity: 0.4, pedal: false }],
  // Compás 108 (Coda)
  [['E2', 'B5'], 0.5, [4, 3], undefined, { velocity: 0.45, pedal: true }],
  ['B2', 0.5, 1, undefined, { velocity: 0.38, pedal: false }],
  ['E3', 0.5, 2, undefined, { velocity: 0.38, pedal: false }],
  ['G3', 0.5, 1, undefined, { velocity: 0.38, pedal: false }],
  [['E3', 'E6'], 0.5, [3, 3], undefined, { velocity: 0.38, pedal: false }],
  ['B2', 0.5, 5, undefined, { velocity: 0.38, pedal: false }],
  // Compás 109 (Coda)
  [['B1', 'F#2', 'D#5'], 1, [5, 2, 3], undefined, { velocity: 0.43, pedal: false }],
  ['F#5', 1, 5, undefined, { velocity: 0.36 }],
  ['B4', 1, 1, undefined, { velocity: 0.36 }],
  // Compás 110 (Coda)
  [['E2', 'B2', 'G4', 'B4', 'E5'], 2, [5, 2, 1, 2, 5], '🦉', { velocity: 0.41, pedal: true }],
];
