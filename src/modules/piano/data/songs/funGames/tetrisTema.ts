import type { SongStepInput } from '../../songbookHelper';

/**
 * Tradicional / Hirokazu Tanaka — Korobeiniki (Tetris) en La menor.
 * Forma completa (80 compases en 4/4):
 *   Intro -> Tema A1/A2 -> Tema B1/B2 -> Desarrollo ascendente -> Reprisa A1/A2
 *   -> Reprisa B -> Gran Finale ruso con cascada de La menor.
 */

export const TETRIS_TEMA_EASY_BPM = 118;
export const TETRIS_TEMA_BPM = 132;
export const TETRIS_TEMA_HARD_BPM = 146;

export const TETRIS_TEMA_EASY_ITEMS: SongStepInput[] = [
  // Compás 1
  ['A4', 1, 3, "🧱 Intro", { velocity: 0.72, staccato: true }],
  ['E4', 1, 2, undefined, { velocity: 0.68, staccato: true }],
  ['A4', 1, 5, undefined, { velocity: 0.68, staccato: true }],
  ['C5', 1, 3, undefined, { velocity: 0.68, staccato: true }],
  // Compás 2
  ['B4', 1, 2, undefined, { velocity: 0.76, staccato: true }],
  ['G#4', 1, 1, undefined, { velocity: 0.72, staccato: true }],
  ['B4', 1, 3, undefined, { velocity: 0.72, staccato: true }],
  ['E5', 1, 5, undefined, { velocity: 0.72, staccato: true }],
  // Compás 3
  ['C5', 1, 3, undefined, { velocity: 0.8, staccato: true }],
  ['A4', 1, 1, undefined, { velocity: 0.76, staccato: true }],
  ['E5', 1, 5, undefined, { velocity: 0.76, staccato: true }],
  ['C5', 1, 3, undefined, { velocity: 0.76, staccato: true }],
  // Compás 4
  ['B4', 1, 2, undefined, { velocity: 0.84, staccato: true }],
  ['E5', 1, 5, undefined, { velocity: 0.8, staccato: true }],
  ['G#5', 1, 3, undefined, { velocity: 0.8, staccato: true }],
  ['E5', 1, 1, undefined, { velocity: 0.8, staccato: true }],
  // Compás 5
  ['E5', 1, 1, "🧱 Tema A1", { velocity: 0.8, staccato: true }],
  ['B4', 0.5, 2, undefined, { velocity: 0.76, staccato: true }],
  ['C5', 0.5, 3, undefined, { velocity: 0.76, staccato: true }],
  ['D5', 1, 4, undefined, { velocity: 0.76, staccato: true }],
  ['C5', 0.5, 3, undefined, { velocity: 0.76, staccato: true }],
  ['B4', 0.5, 2, undefined, { velocity: 0.76, staccato: true }],
  // Compás 6
  ['A4', 1, 1, undefined, { velocity: 0.8, staccato: true }],
  ['A4', 0.5, 1, undefined, { velocity: 0.76, staccato: true }],
  ['C5', 0.5, 3, undefined, { velocity: 0.76, staccato: true }],
  ['E5', 1, 5, undefined, { velocity: 0.76, staccato: true }],
  ['D5', 0.5, 4, undefined, { velocity: 0.76, staccato: true }],
  ['C5', 0.5, 3, undefined, { velocity: 0.76, staccato: true }],
  // Compás 7
  ['B4', 1, 2, undefined, { velocity: 0.8, staccato: true }],
  ['B4', 0.5, 2, undefined, { velocity: 0.76, staccato: true }],
  ['C5', 0.5, 3, undefined, { velocity: 0.76, staccato: true }],
  ['D5', 1, 4, undefined, { velocity: 0.76, staccato: true }],
  ['E5', 1, 5, undefined, { velocity: 0.76, staccato: true }],
  // Compás 8
  ['C5', 1, 3, undefined, { velocity: 0.8, staccato: true }],
  ['A4', 1, 1, undefined, { velocity: 0.76, staccato: true }],
  ['A4', 2, 1, undefined, { velocity: 0.76 }],
  // Compás 9
  ['D5', 1.5, 5, undefined, { velocity: 0.84, staccato: true }],
  ['F5', 0.5, 3, undefined, { velocity: 0.8, staccato: true }],
  ['A5', 1, 5, undefined, { velocity: 0.8, staccato: true }],
  ['G5', 0.5, 4, undefined, { velocity: 0.8, staccato: true }],
  ['F5', 0.5, 3, undefined, { velocity: 0.8, staccato: true }],
  // Compás 10
  ['E5', 1.5, 2, undefined, { velocity: 0.82, staccato: true }],
  ['C5', 0.5, 1, undefined, { velocity: 0.78, staccato: true }],
  ['E5', 1, 3, undefined, { velocity: 0.78, staccato: true }],
  ['D5', 0.5, 2, undefined, { velocity: 0.78, staccato: true }],
  ['C5', 0.5, 1, undefined, { velocity: 0.78, staccato: true }],
  // Compás 11
  ['B4', 1, 3, undefined, { velocity: 0.8, staccato: true }],
  ['B4', 0.5, 3, undefined, { velocity: 0.76, staccato: true }],
  ['C5', 0.5, 4, undefined, { velocity: 0.76, staccato: true }],
  ['D5', 1, 5, undefined, { velocity: 0.76, staccato: true }],
  ['E5', 1, 2, undefined, { velocity: 0.76, staccato: true }],
  // Compás 12
  ['C5', 1, 1, undefined, { velocity: 0.8, staccato: true }],
  ['A4', 1, 3, undefined, { velocity: 0.76, staccato: true }],
  ['A4', 2, 3, undefined, { velocity: 0.76 }],
  // Compás 13
  ['E5', 1, 5, "Tema A2", { velocity: 0.84, staccato: true }],
  ['B4', 0.5, 1, undefined, { velocity: 0.8, staccato: true }],
  ['C5', 0.5, 2, undefined, { velocity: 0.8, staccato: true }],
  ['D5', 1, 3, undefined, { velocity: 0.8, staccato: true }],
  ['C5', 0.5, 2, undefined, { velocity: 0.8, staccato: true }],
  ['B4', 0.5, 1, undefined, { velocity: 0.8, staccato: true }],
  // Compás 14
  ['A4', 1, 3, undefined, { velocity: 0.84, staccato: true }],
  ['A4', 0.5, 3, undefined, { velocity: 0.8, staccato: true }],
  ['C5', 0.5, 5, undefined, { velocity: 0.8, staccato: true }],
  ['E5', 1, 3, undefined, { velocity: 0.8, staccato: true }],
  ['D5', 0.5, 2, undefined, { velocity: 0.8, staccato: true }],
  ['C5', 0.5, 1, undefined, { velocity: 0.8, staccato: true }],
  // Compás 15
  ['B4', 1, 3, undefined, { velocity: 0.84, staccato: true }],
  ['B4', 0.5, 3, undefined, { velocity: 0.8, staccato: true }],
  ['C5', 0.5, 4, undefined, { velocity: 0.8, staccato: true }],
  ['D5', 1, 5, undefined, { velocity: 0.8, staccato: true }],
  ['E5', 1, 2, undefined, { velocity: 0.8, staccato: true }],
  // Compás 16
  ['C5', 1, 1, undefined, { velocity: 0.84, staccato: true }],
  ['A4', 1, 3, undefined, { velocity: 0.8, staccato: true }],
  ['A4', 2, 3, undefined, { velocity: 0.8 }],
  // Compás 17
  ['D5', 1.5, 5, undefined, { velocity: 0.88, staccato: true }],
  ['F5', 0.5, 3, undefined, { velocity: 0.84, staccato: true }],
  ['A5', 1, 5, undefined, { velocity: 0.84, staccato: true }],
  ['G5', 0.5, 4, undefined, { velocity: 0.84, staccato: true }],
  ['F5', 0.5, 3, undefined, { velocity: 0.84, staccato: true }],
  // Compás 18
  ['E5', 1.5, 2, undefined, { velocity: 0.86, staccato: true }],
  ['C5', 0.5, 1, undefined, { velocity: 0.82, staccato: true }],
  ['E5', 1, 3, undefined, { velocity: 0.82, staccato: true }],
  ['D5', 0.5, 2, undefined, { velocity: 0.82, staccato: true }],
  ['C5', 0.5, 1, undefined, { velocity: 0.82, staccato: true }],
  // Compás 19
  ['B4', 1, 3, undefined, { velocity: 0.84, staccato: true }],
  ['B4', 0.5, 3, undefined, { velocity: 0.8, staccato: true }],
  ['C5', 0.5, 4, undefined, { velocity: 0.8, staccato: true }],
  ['D5', 1, 5, undefined, { velocity: 0.8, staccato: true }],
  ['E5', 1, 2, undefined, { velocity: 0.8, staccato: true }],
  // Compás 20
  ['C5', 1, 1, undefined, { velocity: 0.84, staccato: true }],
  ['A4', 1, 3, undefined, { velocity: 0.8, staccato: true }],
  ['A4', 2, 3, undefined, { velocity: 0.8 }],
  // Compás 21
  ['E5', 2, 5, "🎶 Tema B1", { velocity: 0.76 }],
  ['C5', 2, 3, undefined, { velocity: 0.72 }],
  // Compás 22
  ['D5', 2, 4, undefined, { velocity: 0.76 }],
  ['B4', 2, 2, undefined, { velocity: 0.72 }],
  // Compás 23
  ['C5', 2, 3, undefined, { velocity: 0.76 }],
  ['A4', 2, 1, undefined, { velocity: 0.72 }],
  // Compás 24
  ['G#4', 2, 3, undefined, { velocity: 0.76 }],
  ['B4', 2, 5, undefined, { velocity: 0.72 }],
  // Compás 25
  ['E5', 2, 4, undefined, { velocity: 0.8 }],
  ['C5', 2, 2, undefined, { velocity: 0.76 }],
  // Compás 26
  ['D5', 2, 3, undefined, { velocity: 0.8 }],
  ['B4', 2, 1, undefined, { velocity: 0.76 }],
  // Compás 27
  ['C5', 1, 2, undefined, { velocity: 0.82, staccato: true }],
  ['E5', 1, 4, undefined, { velocity: 0.78, staccato: true }],
  ['A5', 2, 5, undefined, { velocity: 0.78 }],
  // Compás 28
  ['G#5', 2, 4, undefined, { velocity: 0.76 }],
  ['E5', 2, 2, undefined, { velocity: 0.72 }],
  // Compás 29
  ['E5', 2, 2, "Tema B2", { velocity: 0.82 }],
  ['C5', 2, 1, undefined, { velocity: 0.78 }],
  // Compás 30
  ['D5', 2, 2, undefined, { velocity: 0.82 }],
  ['B4', 2, 1, undefined, { velocity: 0.78 }],
  // Compás 31
  ['C5', 2, 2, undefined, { velocity: 0.82 }],
  ['A4', 2, 1, undefined, { velocity: 0.78 }],
  // Compás 32
  ['G#4', 2, 3, undefined, { velocity: 0.82 }],
  ['B4', 2, 5, undefined, { velocity: 0.78 }],
  // Compás 33
  ['E5', 2, 4, undefined, { velocity: 0.86 }],
  ['C5', 2, 2, undefined, { velocity: 0.82 }],
  // Compás 34
  ['D5', 2, 3, undefined, { velocity: 0.86 }],
  ['B4', 2, 1, undefined, { velocity: 0.82 }],
  // Compás 35
  ['C5', 1, 2, undefined, { velocity: 0.88, staccato: true }],
  ['E5', 1, 4, undefined, { velocity: 0.84, staccato: true }],
  ['A5', 2, 5, undefined, { velocity: 0.84 }],
  // Compás 36
  ['G#5', 2, 4, undefined, { velocity: 0.82 }],
  ['E5', 2, 2, undefined, { velocity: 0.78 }],
  // Compás 37
  ['A4', 0.5, 3, "⚡ Ascenso", { velocity: 0.78, staccato: true }],
  ['B4', 0.5, 4, undefined, { velocity: 0.74, staccato: true }],
  ['C5', 0.5, 5, undefined, { velocity: 0.74, staccato: true }],
  ['D5', 0.5, 2, undefined, { velocity: 0.74, staccato: true }],
  ['E5', 0.5, 3, undefined, { velocity: 0.74, staccato: true }],
  ['D5', 0.5, 2, undefined, { velocity: 0.74, staccato: true }],
  ['C5', 0.5, 1, undefined, { velocity: 0.74, staccato: true }],
  ['B4', 0.5, 3, undefined, { velocity: 0.74, staccato: true }],
  // Compás 38
  ['D5', 0.5, 5, undefined, { velocity: 0.8, staccato: true }],
  ['E5', 0.5, 2, undefined, { velocity: 0.76, staccato: true }],
  ['F5', 0.5, 3, undefined, { velocity: 0.76, staccato: true }],
  ['G5', 0.5, 4, undefined, { velocity: 0.76, staccato: true }],
  ['A5', 0.5, 5, undefined, { velocity: 0.76, staccato: true }],
  ['G5', 0.5, 4, undefined, { velocity: 0.76, staccato: true }],
  ['F5', 0.5, 3, undefined, { velocity: 0.76, staccato: true }],
  ['E5', 0.5, 2, undefined, { velocity: 0.76, staccato: true }],
  // Compás 39
  ['G4', 0.5, 1, undefined, { velocity: 0.82, staccato: true }],
  ['A4', 0.5, 2, undefined, { velocity: 0.78, staccato: true }],
  ['B4', 0.5, 3, undefined, { velocity: 0.78, staccato: true }],
  ['C5', 0.5, 4, undefined, { velocity: 0.78, staccato: true }],
  ['D5', 0.5, 5, undefined, { velocity: 0.78, staccato: true }],
  ['C5', 0.5, 4, undefined, { velocity: 0.78, staccato: true }],
  ['B4', 0.5, 3, undefined, { velocity: 0.78, staccato: true }],
  ['A4', 0.5, 2, undefined, { velocity: 0.78, staccato: true }],
  // Compás 40
  ['C5', 0.5, 4, undefined, { velocity: 0.84, staccato: true }],
  ['D5', 0.5, 5, undefined, { velocity: 0.8, staccato: true }],
  ['E5', 0.5, 2, undefined, { velocity: 0.8, staccato: true }],
  ['F5', 0.5, 3, undefined, { velocity: 0.8, staccato: true }],
  ['G5', 0.5, 4, undefined, { velocity: 0.8, staccato: true }],
  ['F5', 0.5, 3, undefined, { velocity: 0.8, staccato: true }],
  ['E5', 0.5, 2, undefined, { velocity: 0.8, staccato: true }],
  ['D5', 0.5, 1, undefined, { velocity: 0.8, staccato: true }],
  // Compás 41
  ['F4', 0.5, 3, undefined, { velocity: 0.86, staccato: true }],
  ['G4', 0.5, 4, undefined, { velocity: 0.82, staccato: true }],
  ['A4', 0.5, 5, undefined, { velocity: 0.82, staccato: true }],
  ['B4', 0.5, 2, undefined, { velocity: 0.82, staccato: true }],
  ['C5', 0.5, 3, undefined, { velocity: 0.82, staccato: true }],
  ['D5', 0.5, 4, undefined, { velocity: 0.82, staccato: true }],
  ['E5', 0.5, 5, undefined, { velocity: 0.82, staccato: true }],
  ['F5', 0.5, 2, undefined, { velocity: 0.82, staccato: true }],
  // Compás 42
  ['D5', 0.5, 1, undefined, { velocity: 0.88, staccato: true }],
  ['F5', 0.5, 3, undefined, { velocity: 0.84, staccato: true }],
  ['A5', 0.5, 5, undefined, { velocity: 0.84, staccato: true }],
  ['F5', 0.5, 3, undefined, { velocity: 0.84, staccato: true }],
  ['D5', 0.5, 1, undefined, { velocity: 0.84, staccato: true }],
  ['B4', 0.5, 3, undefined, { velocity: 0.84, staccato: true }],
  ['D5', 0.5, 5, undefined, { velocity: 0.84, staccato: true }],
  ['F5', 0.5, 3, undefined, { velocity: 0.84, staccato: true }],
  // Compás 43
  ['E5', 0.5, 2, undefined, { velocity: 0.9, staccato: true }],
  ['G#5', 0.5, 4, undefined, { velocity: 0.86, staccato: true }],
  ['B5', 0.5, 5, undefined, { velocity: 0.86, staccato: true }],
  ['G#5', 0.5, 3, undefined, { velocity: 0.86, staccato: true }],
  ['E5', 0.5, 1, undefined, { velocity: 0.86, staccato: true }],
  ['D5', 0.5, 3, undefined, { velocity: 0.86, staccato: true }],
  ['C5', 0.5, 2, undefined, { velocity: 0.86, staccato: true }],
  ['B4', 0.5, 1, undefined, { velocity: 0.86, staccato: true }],
  // Compás 44
  ['G#4', 0.5, 3, undefined, { velocity: 0.92, staccato: true }],
  ['B4', 0.5, 5, undefined, { velocity: 0.88, staccato: true }],
  ['E5', 0.5, 4, undefined, { velocity: 0.88, staccato: true }],
  ['G#5', 0.5, 5, undefined, { velocity: 0.88, staccato: true }],
  ['B5', 0.5, 3, undefined, { velocity: 0.88, staccato: true }],
  ['G#5', 0.5, 1, undefined, { velocity: 0.88, staccato: true }],
  ['E5', 0.5, 3, undefined, { velocity: 0.88, staccato: true }],
  ['B4', 0.5, 2, undefined, { velocity: 0.88, staccato: true }],
  // Compás 45
  ['A5', 1, 5, undefined, { velocity: 0.9, staccato: true }],
  ['G#5', 1, 4, undefined, { velocity: 0.86, staccato: true }],
  ['A5', 1, 5, undefined, { velocity: 0.86, staccato: true }],
  ['G#5', 1, 4, undefined, { velocity: 0.86, staccato: true }],
  // Compás 46
  ['F5', 1, 2, undefined, { velocity: 0.92, staccato: true }],
  ['E5', 1, 1, undefined, { velocity: 0.88, staccato: true }],
  ['E5', 1, 1, undefined, { velocity: 0.88, staccato: true }],
  ['D#5', 1, 3, undefined, { velocity: 0.88, staccato: true }],
  // Compás 47
  ['E5', 0.5, 4, undefined, { velocity: 0.94, staccato: true }],
  ['B4', 0.5, 1, undefined, { velocity: 0.9, staccato: true }],
  ['E5', 0.5, 5, undefined, { velocity: 0.9, staccato: true }],
  ['G#5', 0.5, 3, undefined, { velocity: 0.9, staccato: true }],
  ['B5', 1, 5, undefined, { velocity: 0.9, staccato: true }],
  ['G#5', 1, 3, undefined, { velocity: 0.9, staccato: true }],
  // Compás 48
  ['B5', 2, 5, undefined, { velocity: 0.96 }],
  ['E5', 2, 1, undefined, { velocity: 0.92, staccato: true }],
  // Compás 49
  ['E5', 1, 1, "🔥 Reprisa A1", { velocity: 0.9, staccato: true }],
  ['B4', 0.5, 2, undefined, { velocity: 0.86, staccato: true }],
  ['C5', 0.5, 3, undefined, { velocity: 0.86, staccato: true }],
  ['D5', 1, 4, undefined, { velocity: 0.86, staccato: true }],
  ['C5', 0.5, 3, undefined, { velocity: 0.86, staccato: true }],
  ['B4', 0.5, 2, undefined, { velocity: 0.86, staccato: true }],
  // Compás 50
  ['A4', 1, 1, undefined, { velocity: 0.9, staccato: true }],
  ['A4', 0.5, 1, undefined, { velocity: 0.86, staccato: true }],
  ['C5', 0.5, 3, undefined, { velocity: 0.86, staccato: true }],
  ['E5', 1, 5, undefined, { velocity: 0.86, staccato: true }],
  ['D5', 0.5, 4, undefined, { velocity: 0.86, staccato: true }],
  ['C5', 0.5, 3, undefined, { velocity: 0.86, staccato: true }],
  // Compás 51
  ['B4', 1, 2, undefined, { velocity: 0.9, staccato: true }],
  ['B4', 0.5, 2, undefined, { velocity: 0.86, staccato: true }],
  ['C5', 0.5, 3, undefined, { velocity: 0.86, staccato: true }],
  ['D5', 1, 4, undefined, { velocity: 0.86, staccato: true }],
  ['E5', 1, 5, undefined, { velocity: 0.86, staccato: true }],
  // Compás 52
  ['C5', 1, 3, undefined, { velocity: 0.9, staccato: true }],
  ['A4', 1, 1, undefined, { velocity: 0.86, staccato: true }],
  ['A4', 2, 1, undefined, { velocity: 0.86 }],
  // Compás 53
  ['D5', 1.5, 5, undefined, { velocity: 0.94, staccato: true }],
  ['F5', 0.5, 3, undefined, { velocity: 0.9, staccato: true }],
  ['A5', 1, 5, undefined, { velocity: 0.9, staccato: true }],
  ['G5', 0.5, 4, undefined, { velocity: 0.9, staccato: true }],
  ['F5', 0.5, 3, undefined, { velocity: 0.9, staccato: true }],
  // Compás 54
  ['E5', 1.5, 2, undefined, { velocity: 0.92, staccato: true }],
  ['C5', 0.5, 1, undefined, { velocity: 0.88, staccato: true }],
  ['E5', 1, 3, undefined, { velocity: 0.88, staccato: true }],
  ['D5', 0.5, 2, undefined, { velocity: 0.88, staccato: true }],
  ['C5', 0.5, 1, undefined, { velocity: 0.88, staccato: true }],
  // Compás 55
  ['B4', 1, 3, undefined, { velocity: 0.9, staccato: true }],
  ['B4', 0.5, 3, undefined, { velocity: 0.86, staccato: true }],
  ['C5', 0.5, 4, undefined, { velocity: 0.86, staccato: true }],
  ['D5', 1, 5, undefined, { velocity: 0.86, staccato: true }],
  ['E5', 1, 2, undefined, { velocity: 0.86, staccato: true }],
  // Compás 56
  ['C5', 1, 1, undefined, { velocity: 0.9, staccato: true }],
  ['A4', 1, 3, undefined, { velocity: 0.86, staccato: true }],
  ['A4', 2, 3, undefined, { velocity: 0.86 }],
  // Compás 57
  ['E5', 1, 5, "Reprisa A2", { velocity: 0.94, staccato: true }],
  ['B4', 0.5, 1, undefined, { velocity: 0.9, staccato: true }],
  ['C5', 0.5, 2, undefined, { velocity: 0.9, staccato: true }],
  ['D5', 1, 3, undefined, { velocity: 0.9, staccato: true }],
  ['C5', 0.5, 2, undefined, { velocity: 0.9, staccato: true }],
  ['B4', 0.5, 1, undefined, { velocity: 0.9, staccato: true }],
  // Compás 58
  ['A4', 1, 3, undefined, { velocity: 0.94, staccato: true }],
  ['A4', 0.5, 3, undefined, { velocity: 0.9, staccato: true }],
  ['C5', 0.5, 5, undefined, { velocity: 0.9, staccato: true }],
  ['E5', 1, 3, undefined, { velocity: 0.9, staccato: true }],
  ['D5', 0.5, 2, undefined, { velocity: 0.9, staccato: true }],
  ['C5', 0.5, 1, undefined, { velocity: 0.9, staccato: true }],
  // Compás 59
  ['B4', 1, 3, undefined, { velocity: 0.94, staccato: true }],
  ['B4', 0.5, 3, undefined, { velocity: 0.9, staccato: true }],
  ['C5', 0.5, 4, undefined, { velocity: 0.9, staccato: true }],
  ['D5', 1, 5, undefined, { velocity: 0.9, staccato: true }],
  ['E5', 1, 2, undefined, { velocity: 0.9, staccato: true }],
  // Compás 60
  ['C5', 1, 1, undefined, { velocity: 0.94, staccato: true }],
  ['A4', 1, 3, undefined, { velocity: 0.9, staccato: true }],
  ['A4', 2, 3, undefined, { velocity: 0.9 }],
  // Compás 61
  ['D5', 1.5, 5, undefined, { velocity: 0.98, staccato: true }],
  ['F5', 0.5, 3, undefined, { velocity: 0.94, staccato: true }],
  ['A5', 1, 5, undefined, { velocity: 0.94, staccato: true }],
  ['G5', 0.5, 4, undefined, { velocity: 0.94, staccato: true }],
  ['F5', 0.5, 3, undefined, { velocity: 0.94, staccato: true }],
  // Compás 62
  ['E5', 1.5, 2, undefined, { velocity: 0.96, staccato: true }],
  ['C5', 0.5, 1, undefined, { velocity: 0.92, staccato: true }],
  ['E5', 1, 3, undefined, { velocity: 0.92, staccato: true }],
  ['D5', 0.5, 2, undefined, { velocity: 0.92, staccato: true }],
  ['C5', 0.5, 1, undefined, { velocity: 0.92, staccato: true }],
  // Compás 63
  ['B4', 1, 3, undefined, { velocity: 0.94, staccato: true }],
  ['B4', 0.5, 3, undefined, { velocity: 0.9, staccato: true }],
  ['C5', 0.5, 4, undefined, { velocity: 0.9, staccato: true }],
  ['D5', 1, 5, undefined, { velocity: 0.9, staccato: true }],
  ['E5', 1, 2, undefined, { velocity: 0.9, staccato: true }],
  // Compás 64
  ['C5', 1, 1, undefined, { velocity: 0.94, staccato: true }],
  ['A4', 1, 3, undefined, { velocity: 0.9, staccato: true }],
  ['A4', 2, 3, undefined, { velocity: 0.9 }],
  // Compás 65
  ['E5', 2, 5, "🎺 Reprisa B", { velocity: 0.92 }],
  ['C5', 2, 3, undefined, { velocity: 0.88 }],
  // Compás 66
  ['D5', 2, 4, undefined, { velocity: 0.92 }],
  ['B4', 2, 2, undefined, { velocity: 0.88 }],
  // Compás 67
  ['C5', 2, 3, undefined, { velocity: 0.92 }],
  ['A4', 2, 1, undefined, { velocity: 0.88 }],
  // Compás 68
  ['G#4', 2, 3, undefined, { velocity: 0.92 }],
  ['B4', 2, 5, undefined, { velocity: 0.88 }],
  // Compás 69
  ['E5', 2, 4, undefined, { velocity: 0.96 }],
  ['C5', 2, 2, undefined, { velocity: 0.92 }],
  // Compás 70
  ['D5', 2, 3, undefined, { velocity: 0.96 }],
  ['B4', 2, 1, undefined, { velocity: 0.92 }],
  // Compás 71
  ['C5', 1, 2, undefined, { velocity: 0.98, staccato: true }],
  ['E5', 1, 4, undefined, { velocity: 0.94, staccato: true }],
  ['A5', 2, 5, undefined, { velocity: 0.94 }],
  // Compás 72
  ['G#5', 2, 4, undefined, { velocity: 0.92 }],
  ['E5', 2, 2, undefined, { velocity: 0.88 }],
  // Compás 73
  ['E5', 0.5, 2, "🏆 Finale", { velocity: 0.92, staccato: true }],
  ['A4', 0.5, 3, undefined, { velocity: 0.88, staccato: true }],
  ['C5', 0.5, 5, undefined, { velocity: 0.88, staccato: true }],
  ['E5', 0.5, 3, undefined, { velocity: 0.88, staccato: true }],
  ['A5', 1, 5, undefined, { velocity: 0.88, staccato: true }],
  ['G#5', 1, 4, undefined, { velocity: 0.88, staccato: true }],
  // Compás 74
  ['F5', 1, 2, undefined, { velocity: 0.92, staccato: true }],
  ['D5', 1, 1, undefined, { velocity: 0.88, staccato: true }],
  ['E5', 1, 2, undefined, { velocity: 0.88, staccato: true }],
  ['B4', 1, 3, undefined, { velocity: 0.88, staccato: true }],
  // Compás 75
  ['C5', 1, 4, undefined, { velocity: 0.94, staccato: true }],
  ['A4', 1, 2, undefined, { velocity: 0.9, staccato: true }],
  ['F5', 1, 5, undefined, { velocity: 0.9, staccato: true }],
  ['D5', 1, 3, undefined, { velocity: 0.9, staccato: true }],
  // Compás 76
  ['E5', 1, 4, undefined, { velocity: 0.96, staccato: true }],
  ['G#5', 1, 5, undefined, { velocity: 0.92, staccato: true }],
  ['B5', 2, 3, undefined, { velocity: 0.92 }],
  // Compás 77
  ['A5', 0.5, 2, undefined, { velocity: 0.94, staccato: true }],
  ['E5', 0.5, 3, undefined, { velocity: 0.9, staccato: true }],
  ['C5', 0.5, 1, undefined, { velocity: 0.9, staccato: true }],
  ['A4', 0.5, 3, undefined, { velocity: 0.9, staccato: true }],
  ['G#5', 0.5, 5, undefined, { velocity: 0.9, staccato: true }],
  ['E5', 0.5, 3, undefined, { velocity: 0.9, staccato: true }],
  ['B4', 0.5, 2, undefined, { velocity: 0.9, staccato: true }],
  ['G#4', 0.5, 1, undefined, { velocity: 0.9, staccato: true }],
  // Compás 78
  ['A4', 0.5, 2, undefined, { velocity: 0.96, staccato: true }],
  ['C5', 0.5, 4, undefined, { velocity: 0.92, staccato: true }],
  ['E5', 0.5, 5, undefined, { velocity: 0.92, staccato: true }],
  ['A5', 0.5, 4, undefined, { velocity: 0.92, staccato: true }],
  ['B5', 2, 5, undefined, { velocity: 0.92 }],
  // Compás 79
  ['A5', 1, 4, undefined, { velocity: 0.98, staccato: true }],
  ['G#5', 1, 3, undefined, { velocity: 0.94, staccato: true }],
  ['A5', 1, 4, undefined, { velocity: 0.94, staccato: true }],
  ['G#5', 1, 3, undefined, { velocity: 0.94, staccato: true }],
  // Compás 80
  ['A4', 4, 1, "🎉 ¡Bravo!", { velocity: 0.96, pedal: true }],
];

export const TETRIS_TEMA_MEDIUM_ITEMS: SongStepInput[] = [
  // Compás 1
  [['A2', 'E3', 'A4'], 1, [5, 2, 3], "🧱 Intro", { velocity: 0.72, pedal: false, staccato: true }],
  [['E2', 'E3', 'E4'], 1, [5, 1, 2], undefined, { velocity: 0.68, staccato: true }],
  [['A2', 'C3', 'A4'], 1, [4, 2, 5], undefined, { velocity: 0.68, staccato: true }],
  [['E2', 'E3', 'C5'], 1, [5, 1, 3], undefined, { velocity: 0.68, staccato: true }],
  // Compás 2
  [['E2', 'B2', 'B4'], 1, [5, 2, 2], undefined, { velocity: 0.76, pedal: false, staccato: true }],
  [['E2', 'G#2', 'G#4'], 1, [5, 2, 1], undefined, { velocity: 0.72, staccato: true }],
  [['E2', 'B2', 'B4'], 1, [5, 2, 3], undefined, { velocity: 0.72, staccato: true }],
  [['G#2', 'E3', 'E5'], 1, [5, 1, 5], undefined, { velocity: 0.72, staccato: true }],
  // Compás 3
  [['A2', 'E3', 'C5'], 1, [5, 2, 3], undefined, { velocity: 0.8, pedal: false, staccato: true }],
  [['E2', 'E3', 'A4'], 1, [5, 1, 1], undefined, { velocity: 0.76, staccato: true }],
  [['A2', 'C3', 'E5'], 1, [4, 2, 5], undefined, { velocity: 0.76, staccato: true }],
  [['E2', 'E3', 'C5'], 1, [5, 1, 3], undefined, { velocity: 0.76, staccato: true }],
  // Compás 4
  [['E2', 'B2', 'B4'], 1, [5, 2, 2], undefined, { velocity: 0.84, pedal: false, staccato: true }],
  [['G#2', 'E3', 'E5'], 1, [5, 1, 5], undefined, { velocity: 0.8, staccato: true }],
  [['B2', 'G#3', 'G#5'], 1, [5, 1, 3], undefined, { velocity: 0.8, staccato: true }],
  [['E2', 'B2', 'E5'], 1, [5, 2, 1], undefined, { velocity: 0.8, staccato: true }],
  // Compás 5
  [['E2', 'B2', 'E5'], 1, [5, 2, 1], "🧱 Tema A1", { velocity: 0.8, pedal: false, staccato: true }],
  [['G#2', 'E3', 'B4'], 0.5, [5, 1, 2], undefined, { velocity: 0.76, staccato: true }],
  ['C5', 0.5, 3, undefined, { velocity: 0.76, staccato: true }],
  [['E2', 'B2', 'D5'], 1, [5, 2, 4], undefined, { velocity: 0.76, staccato: true }],
  [['G#2', 'E3', 'C5'], 0.5, [5, 1, 3], undefined, { velocity: 0.76, staccato: true }],
  ['B4', 0.5, 2, undefined, { velocity: 0.76, staccato: true }],
  // Compás 6
  [['A2', 'E3', 'A4'], 1, [5, 2, 1], undefined, { velocity: 0.8, pedal: false, staccato: true }],
  [['C3', 'E3', 'A4'], 0.5, [5, 2, 1], undefined, { velocity: 0.76, staccato: true }],
  ['C5', 0.5, 3, undefined, { velocity: 0.76, staccato: true }],
  [['A2', 'E3', 'E5'], 1, [5, 2, 5], undefined, { velocity: 0.76, staccato: true }],
  [['C3', 'E3', 'D5'], 0.5, [5, 2, 4], undefined, { velocity: 0.76, staccato: true }],
  ['C5', 0.5, 3, undefined, { velocity: 0.76, staccato: true }],
  // Compás 7
  [['E2', 'B2', 'B4'], 1, [5, 2, 2], undefined, { velocity: 0.8, pedal: false, staccato: true }],
  [['G#2', 'E3', 'B4'], 0.5, [5, 1, 2], undefined, { velocity: 0.76, staccato: true }],
  ['C5', 0.5, 3, undefined, { velocity: 0.76, staccato: true }],
  [['E2', 'B2', 'D5'], 1, [5, 2, 4], undefined, { velocity: 0.76, staccato: true }],
  [['G#2', 'E3', 'E5'], 1, [5, 1, 5], undefined, { velocity: 0.76, staccato: true }],
  // Compás 8
  [['A2', 'E3', 'C5'], 1, [5, 2, 3], undefined, { velocity: 0.8, pedal: false, staccato: true }],
  [['C3', 'E3', 'A4'], 1, [5, 2, 1], undefined, { velocity: 0.76, staccato: true }],
  [['A2', 'E3', 'A4'], 2, [5, 2, 1], undefined, { velocity: 0.76, pedal: true }],
  // Compás 9
  [['D2', 'A2', 'D5'], 1.5, [5, 2, 5], undefined, { velocity: 0.84, pedal: false, staccato: true }],
  [['F2', 'D3', 'F5'], 0.5, [5, 1, 3], undefined, { velocity: 0.8, staccato: true }],
  [['D2', 'A2', 'A5'], 1, [5, 2, 5], undefined, { velocity: 0.8, staccato: true }],
  [['F2', 'D3', 'G5'], 0.5, [5, 1, 4], undefined, { velocity: 0.8, staccato: true }],
  ['F5', 0.5, 3, undefined, { velocity: 0.8, staccato: true }],
  // Compás 10
  [['A2', 'E3', 'E5'], 1.5, [5, 2, 2], undefined, { velocity: 0.82, pedal: false, staccato: true }],
  [['C3', 'E3', 'C5'], 0.5, [5, 2, 1], undefined, { velocity: 0.78, staccato: true }],
  [['A2', 'E3', 'E5'], 1, [5, 2, 3], undefined, { velocity: 0.78, staccato: true }],
  [['C3', 'E3', 'D5'], 0.5, [5, 2, 2], undefined, { velocity: 0.78, staccato: true }],
  ['C5', 0.5, 1, undefined, { velocity: 0.78, staccato: true }],
  // Compás 11
  [['E2', 'B2', 'B4'], 1, [5, 2, 3], undefined, { velocity: 0.8, pedal: false, staccato: true }],
  [['G#2', 'E3', 'B4'], 0.5, [5, 1, 3], undefined, { velocity: 0.76, staccato: true }],
  ['C5', 0.5, 4, undefined, { velocity: 0.76, staccato: true }],
  [['E2', 'B2', 'D5'], 1, [5, 2, 5], undefined, { velocity: 0.76, staccato: true }],
  [['G#2', 'E3', 'E5'], 1, [5, 1, 2], undefined, { velocity: 0.76, staccato: true }],
  // Compás 12
  [['A2', 'E3', 'C5'], 1, [5, 2, 1], undefined, { velocity: 0.8, pedal: false, staccato: true }],
  [['C3', 'E3', 'A4'], 1, [5, 2, 3], undefined, { velocity: 0.76, staccato: true }],
  [['A2', 'C3', 'A4'], 2, [4, 2, 3], undefined, { velocity: 0.76, pedal: true }],
  // Compás 13
  [['E2', 'B2', 'E5'], 1, [5, 2, 5], "Tema A2", { velocity: 0.84, pedal: false, staccato: true }],
  [['G#2', 'E3', 'B4'], 0.5, [5, 1, 1], undefined, { velocity: 0.8, staccato: true }],
  ['C5', 0.5, 2, undefined, { velocity: 0.8, staccato: true }],
  [['E2', 'B2', 'D5'], 1, [5, 2, 3], undefined, { velocity: 0.8, staccato: true }],
  [['G#2', 'E3', 'C5'], 0.5, [5, 1, 2], undefined, { velocity: 0.8, staccato: true }],
  ['B4', 0.5, 1, undefined, { velocity: 0.8, staccato: true }],
  // Compás 14
  [['A2', 'E3', 'A4'], 1, [5, 2, 3], undefined, { velocity: 0.84, pedal: false, staccato: true }],
  [['C3', 'E3', 'A4'], 0.5, [5, 2, 3], undefined, { velocity: 0.8, staccato: true }],
  ['C5', 0.5, 5, undefined, { velocity: 0.8, staccato: true }],
  [['A2', 'E3', 'E5'], 1, [5, 2, 3], undefined, { velocity: 0.8, staccato: true }],
  [['C3', 'E3', 'D5'], 0.5, [5, 2, 2], undefined, { velocity: 0.8, staccato: true }],
  ['C5', 0.5, 1, undefined, { velocity: 0.8, staccato: true }],
  // Compás 15
  [['E2', 'B2', 'B4'], 1, [5, 2, 3], undefined, { velocity: 0.84, pedal: false, staccato: true }],
  [['G#2', 'E3', 'B4'], 0.5, [5, 1, 3], undefined, { velocity: 0.8, staccato: true }],
  ['C5', 0.5, 4, undefined, { velocity: 0.8, staccato: true }],
  [['E2', 'B2', 'D5'], 1, [5, 2, 5], undefined, { velocity: 0.8, staccato: true }],
  [['G#2', 'E3', 'E5'], 1, [5, 1, 2], undefined, { velocity: 0.8, staccato: true }],
  // Compás 16
  [['A2', 'E3', 'C5'], 1, [5, 2, 1], undefined, { velocity: 0.84, pedal: false, staccato: true }],
  [['C3', 'E3', 'A4'], 1, [5, 2, 3], undefined, { velocity: 0.8, staccato: true }],
  [['A2', 'E3', 'A4'], 2, [5, 2, 3], undefined, { velocity: 0.8, pedal: true }],
  // Compás 17
  [['D2', 'A2', 'D5'], 1.5, [5, 2, 5], undefined, { velocity: 0.88, pedal: false, staccato: true }],
  [['F2', 'D3', 'F5'], 0.5, [5, 1, 3], undefined, { velocity: 0.84, staccato: true }],
  [['D2', 'A2', 'A5'], 1, [5, 2, 5], undefined, { velocity: 0.84, staccato: true }],
  [['F2', 'D3', 'G5'], 0.5, [5, 1, 4], undefined, { velocity: 0.84, staccato: true }],
  ['F5', 0.5, 3, undefined, { velocity: 0.84, staccato: true }],
  // Compás 18
  [['A2', 'E3', 'E5'], 1.5, [5, 2, 2], undefined, { velocity: 0.86, pedal: false, staccato: true }],
  [['C3', 'E3', 'C5'], 0.5, [5, 2, 1], undefined, { velocity: 0.82, staccato: true }],
  [['A2', 'E3', 'E5'], 1, [5, 2, 3], undefined, { velocity: 0.82, staccato: true }],
  [['C3', 'E3', 'D5'], 0.5, [5, 2, 2], undefined, { velocity: 0.82, staccato: true }],
  ['C5', 0.5, 1, undefined, { velocity: 0.82, staccato: true }],
  // Compás 19
  [['E2', 'B2', 'B4'], 1, [5, 2, 3], undefined, { velocity: 0.84, pedal: false, staccato: true }],
  [['G#2', 'E3', 'B4'], 0.5, [5, 1, 3], undefined, { velocity: 0.8, staccato: true }],
  ['C5', 0.5, 4, undefined, { velocity: 0.8, staccato: true }],
  [['E2', 'B2', 'D5'], 1, [5, 2, 5], undefined, { velocity: 0.8, staccato: true }],
  [['G#2', 'E3', 'E5'], 1, [5, 1, 2], undefined, { velocity: 0.8, staccato: true }],
  // Compás 20
  [['A2', 'E3', 'C5'], 1, [5, 2, 1], undefined, { velocity: 0.84, pedal: false, staccato: true }],
  [['C3', 'E3', 'A4'], 1, [5, 2, 3], undefined, { velocity: 0.8, staccato: true }],
  [['A2', 'C3', 'A4'], 2, [4, 2, 3], undefined, { velocity: 0.8, pedal: true }],
  // Compás 21
  [['A2', 'E3', 'E5'], 2, [5, 2, 5], "🎶 Tema B1", { velocity: 0.76, pedal: true }],
  [['C3', 'E3', 'C5'], 2, [5, 2, 3], undefined, { velocity: 0.72 }],
  // Compás 22
  [['G2', 'D3', 'D5'], 2, [5, 2, 4], undefined, { velocity: 0.76, pedal: true }],
  [['B2', 'D3', 'B4'], 2, [4, 2, 2], undefined, { velocity: 0.72 }],
  // Compás 23
  [['F2', 'C3', 'C5'], 2, [5, 2, 3], undefined, { velocity: 0.76, pedal: true }],
  [['A2', 'C3', 'A4'], 2, [4, 2, 1], undefined, { velocity: 0.72 }],
  // Compás 24
  [['E2', 'B2', 'G#4'], 2, [5, 2, 3], undefined, { velocity: 0.76, pedal: true }],
  [['G#2', 'E3', 'B4'], 2, [5, 1, 5], undefined, { velocity: 0.72 }],
  // Compás 25
  [['A2', 'E3', 'E5'], 2, [5, 2, 4], undefined, { velocity: 0.8, pedal: true }],
  [['C3', 'E3', 'C5'], 2, [5, 2, 2], undefined, { velocity: 0.76 }],
  // Compás 26
  [['G2', 'D3', 'D5'], 2, [5, 2, 3], undefined, { velocity: 0.8, pedal: true }],
  [['B2', 'D3', 'B4'], 2, [4, 2, 1], undefined, { velocity: 0.76 }],
  // Compás 27
  [['F2', 'C3', 'C5'], 1, [5, 2, 2], undefined, { velocity: 0.82, pedal: false, staccato: true }],
  [['A2', 'E3', 'E5'], 1, [5, 2, 4], undefined, { velocity: 0.78, staccato: true }],
  [['A2', 'C3', 'A5'], 2, [4, 2, 5], undefined, { velocity: 0.78, pedal: true }],
  // Compás 28
  [['E2', 'B2', 'G#5'], 2, [5, 2, 4], undefined, { velocity: 0.76, pedal: true }],
  [['E2', 'G#2', 'E5'], 2, [5, 2, 2], undefined, { velocity: 0.72 }],
  // Compás 29
  [['A2', 'E3', 'E5'], 2, [5, 2, 2], "Tema B2", { velocity: 0.82, pedal: true }],
  [['C3', 'E3', 'C5'], 2, [5, 2, 1], undefined, { velocity: 0.78 }],
  // Compás 30
  [['G2', 'D3', 'D5'], 2, [5, 2, 2], undefined, { velocity: 0.82, pedal: true }],
  [['B2', 'D3', 'B4'], 2, [4, 2, 1], undefined, { velocity: 0.78 }],
  // Compás 31
  [['F2', 'C3', 'C5'], 2, [5, 2, 2], undefined, { velocity: 0.82, pedal: true }],
  [['A2', 'C3', 'A4'], 2, [4, 2, 1], undefined, { velocity: 0.78 }],
  // Compás 32
  [['E2', 'B2', 'G#4'], 2, [5, 2, 3], undefined, { velocity: 0.82, pedal: true }],
  [['G#2', 'E3', 'B4'], 2, [5, 1, 5], undefined, { velocity: 0.78 }],
  // Compás 33
  [['A2', 'E3', 'E5'], 2, [5, 2, 4], undefined, { velocity: 0.86, pedal: true }],
  [['C3', 'E3', 'C5'], 2, [5, 2, 2], undefined, { velocity: 0.82 }],
  // Compás 34
  [['G2', 'D3', 'D5'], 2, [5, 2, 3], undefined, { velocity: 0.86, pedal: true }],
  [['B2', 'D3', 'B4'], 2, [4, 2, 1], undefined, { velocity: 0.82 }],
  // Compás 35
  [['F2', 'C3', 'C5'], 1, [5, 2, 2], undefined, { velocity: 0.88, pedal: false, staccato: true }],
  [['A2', 'E3', 'E5'], 1, [5, 2, 4], undefined, { velocity: 0.84, staccato: true }],
  [['A2', 'C3', 'A5'], 2, [4, 2, 5], undefined, { velocity: 0.84, pedal: true }],
  // Compás 36
  [['E2', 'B2', 'G#5'], 2, [5, 2, 4], undefined, { velocity: 0.82, pedal: true }],
  [['E2', 'G#2', 'E5'], 2, [5, 2, 2], undefined, { velocity: 0.78 }],
  // Compás 37
  [['A2', 'E3', 'A4'], 0.5, [5, 2, 3], "⚡ Ascenso", { velocity: 0.78, pedal: false, staccato: true }],
  ['B4', 0.5, 4, undefined, { velocity: 0.74, staccato: true }],
  [['A2', 'C5'], 0.5, [5, 5], undefined, { velocity: 0.74, staccato: true }],
  ['D5', 0.5, 2, undefined, { velocity: 0.74, staccato: true }],
  [['A2', 'E3', 'E5'], 0.5, [5, 2, 3], undefined, { velocity: 0.74, staccato: true }],
  ['D5', 0.5, 2, undefined, { velocity: 0.74, staccato: true }],
  [['A2', 'C5'], 0.5, [5, 1], undefined, { velocity: 0.74, staccato: true }],
  ['B4', 0.5, 3, undefined, { velocity: 0.74, staccato: true }],
  // Compás 38
  [['D2', 'A2', 'D5'], 0.5, [5, 2, 5], undefined, { velocity: 0.8, pedal: false, staccato: true }],
  ['E5', 0.5, 2, undefined, { velocity: 0.76, staccato: true }],
  [['D2', 'F5'], 0.5, [5, 3], undefined, { velocity: 0.76, staccato: true }],
  ['G5', 0.5, 4, undefined, { velocity: 0.76, staccato: true }],
  [['D2', 'A2', 'A5'], 0.5, [5, 2, 5], undefined, { velocity: 0.76, staccato: true }],
  ['G5', 0.5, 4, undefined, { velocity: 0.76, staccato: true }],
  [['D2', 'F5'], 0.5, [5, 3], undefined, { velocity: 0.76, staccato: true }],
  ['E5', 0.5, 2, undefined, { velocity: 0.76, staccato: true }],
  // Compás 39
  [['G2', 'D3', 'G4'], 0.5, [5, 2, 1], undefined, { velocity: 0.82, pedal: false, staccato: true }],
  ['A4', 0.5, 2, undefined, { velocity: 0.78, staccato: true }],
  [['G2', 'B4'], 0.5, [5, 3], undefined, { velocity: 0.78, staccato: true }],
  ['C5', 0.5, 4, undefined, { velocity: 0.78, staccato: true }],
  [['G2', 'D3', 'D5'], 0.5, [5, 2, 5], undefined, { velocity: 0.78, staccato: true }],
  ['C5', 0.5, 4, undefined, { velocity: 0.78, staccato: true }],
  [['G2', 'B4'], 0.5, [5, 3], undefined, { velocity: 0.78, staccato: true }],
  ['A4', 0.5, 2, undefined, { velocity: 0.78, staccato: true }],
  // Compás 40
  [['C2', 'G2', 'C5'], 0.5, [5, 2, 4], undefined, { velocity: 0.84, pedal: false, staccato: true }],
  ['D5', 0.5, 5, undefined, { velocity: 0.8, staccato: true }],
  [['C2', 'E5'], 0.5, [5, 2], undefined, { velocity: 0.8, staccato: true }],
  ['F5', 0.5, 3, undefined, { velocity: 0.8, staccato: true }],
  [['C2', 'G2', 'G5'], 0.5, [5, 2, 4], undefined, { velocity: 0.8, staccato: true }],
  ['F5', 0.5, 3, undefined, { velocity: 0.8, staccato: true }],
  [['C2', 'E5'], 0.5, [5, 2], undefined, { velocity: 0.8, staccato: true }],
  ['D5', 0.5, 1, undefined, { velocity: 0.8, staccato: true }],
  // Compás 41
  [['F2', 'C3', 'F4'], 0.5, [5, 2, 3], undefined, { velocity: 0.86, pedal: false, staccato: true }],
  ['G4', 0.5, 4, undefined, { velocity: 0.82, staccato: true }],
  [['F2', 'A4'], 0.5, [5, 5], undefined, { velocity: 0.82, staccato: true }],
  ['B4', 0.5, 2, undefined, { velocity: 0.82, staccato: true }],
  [['F2', 'C3', 'C5'], 0.5, [5, 2, 3], undefined, { velocity: 0.82, staccato: true }],
  ['D5', 0.5, 4, undefined, { velocity: 0.82, staccato: true }],
  [['F2', 'E5'], 0.5, [5, 5], undefined, { velocity: 0.82, staccato: true }],
  ['F5', 0.5, 2, undefined, { velocity: 0.82, staccato: true }],
  // Compás 42
  [['B1', 'F2', 'D5'], 0.5, [5, 2, 1], undefined, { velocity: 0.88, pedal: false, staccato: true }],
  ['F5', 0.5, 3, undefined, { velocity: 0.84, staccato: true }],
  [['B1', 'A5'], 0.5, [5, 5], undefined, { velocity: 0.84, staccato: true }],
  ['F5', 0.5, 3, undefined, { velocity: 0.84, staccato: true }],
  [['B1', 'F2', 'D5'], 0.5, [5, 2, 1], undefined, { velocity: 0.84, staccato: true }],
  ['B4', 0.5, 3, undefined, { velocity: 0.84, staccato: true }],
  [['B1', 'D5'], 0.5, [5, 5], undefined, { velocity: 0.84, staccato: true }],
  ['F5', 0.5, 3, undefined, { velocity: 0.84, staccato: true }],
  // Compás 43
  [['E2', 'B2', 'E5'], 0.5, [5, 2, 2], undefined, { velocity: 0.9, pedal: false, staccato: true }],
  ['G#5', 0.5, 4, undefined, { velocity: 0.86, staccato: true }],
  [['E2', 'B5'], 0.5, [5, 5], undefined, { velocity: 0.86, staccato: true }],
  ['G#5', 0.5, 3, undefined, { velocity: 0.86, staccato: true }],
  [['E2', 'B2', 'E5'], 0.5, [5, 2, 1], undefined, { velocity: 0.86, staccato: true }],
  ['D5', 0.5, 3, undefined, { velocity: 0.86, staccato: true }],
  [['E2', 'C5'], 0.5, [5, 2], undefined, { velocity: 0.86, staccato: true }],
  ['B4', 0.5, 1, undefined, { velocity: 0.86, staccato: true }],
  // Compás 44
  [['E2', 'G#2', 'G#4'], 0.5, [5, 2, 3], undefined, { velocity: 0.92, pedal: false, staccato: true }],
  ['B4', 0.5, 5, undefined, { velocity: 0.88, staccato: true }],
  [['E2', 'E5'], 0.5, [5, 4], undefined, { velocity: 0.88, staccato: true }],
  ['G#5', 0.5, 5, undefined, { velocity: 0.88, staccato: true }],
  [['E2', 'G#2', 'B5'], 0.5, [5, 2, 3], undefined, { velocity: 0.88, staccato: true }],
  ['G#5', 0.5, 1, undefined, { velocity: 0.88, staccato: true }],
  [['E2', 'E5'], 0.5, [5, 3], undefined, { velocity: 0.88, staccato: true }],
  ['B4', 0.5, 2, undefined, { velocity: 0.88, staccato: true }],
  // Compás 45
  [['A2', 'E3', 'A5'], 1, [5, 2, 5], undefined, { velocity: 0.9, pedal: false, staccato: true }],
  [['E2', 'B2', 'G#5'], 1, [5, 2, 4], undefined, { velocity: 0.86, staccato: true }],
  [['A2', 'E3', 'A5'], 1, [5, 2, 5], undefined, { velocity: 0.86, staccato: true }],
  [['E2', 'B2', 'G#5'], 1, [5, 2, 4], undefined, { velocity: 0.86, staccato: true }],
  // Compás 46
  [['D2', 'A2', 'F5'], 1, [5, 2, 2], undefined, { velocity: 0.92, pedal: false, staccato: true }],
  [['E2', 'B2', 'E5'], 1, [5, 2, 1], undefined, { velocity: 0.88, staccato: true }],
  [['C2', 'G2', 'E5'], 1, [5, 2, 1], undefined, { velocity: 0.88, staccato: true }],
  [['B1', 'F#2', 'D#5'], 1, [5, 2, 3], undefined, { velocity: 0.88, staccato: true }],
  // Compás 47
  [['E2', 'B2', 'E5'], 0.5, [5, 2, 4], undefined, { velocity: 0.94, pedal: false, staccato: true }],
  ['B4', 0.5, 1, undefined, { velocity: 0.9, staccato: true }],
  [['E2', 'G#2', 'E5'], 0.5, [5, 2, 5], undefined, { velocity: 0.9, staccato: true }],
  ['G#5', 0.5, 3, undefined, { velocity: 0.9, staccato: true }],
  [['E2', 'B2', 'B5'], 1, [5, 2, 5], undefined, { velocity: 0.9, staccato: true }],
  [['E2', 'G#2', 'G#5'], 1, [5, 2, 3], undefined, { velocity: 0.9, staccato: true }],
  // Compás 48
  [['E1', 'B1', 'B5'], 2, [5, 2, 5], undefined, { velocity: 0.96, pedal: true }],
  [['E2', 'B2', 'E5'], 2, [5, 2, 1], undefined, { velocity: 0.92, staccato: true }],
  // Compás 49
  [['E2', 'B2', 'E5'], 1, [5, 2, 1], "🔥 Reprisa A1", { velocity: 0.9, pedal: false, staccato: true }],
  [['G#2', 'E3', 'B4'], 0.5, [5, 1, 2], undefined, { velocity: 0.86, staccato: true }],
  ['C5', 0.5, 3, undefined, { velocity: 0.86, staccato: true }],
  [['E2', 'B2', 'D5'], 1, [5, 2, 4], undefined, { velocity: 0.86, staccato: true }],
  [['G#2', 'E3', 'C5'], 0.5, [5, 1, 3], undefined, { velocity: 0.86, staccato: true }],
  ['B4', 0.5, 2, undefined, { velocity: 0.86, staccato: true }],
  // Compás 50
  [['A2', 'E3', 'A4'], 1, [5, 2, 1], undefined, { velocity: 0.9, pedal: false, staccato: true }],
  [['C3', 'E3', 'A4'], 0.5, [5, 2, 1], undefined, { velocity: 0.86, staccato: true }],
  ['C5', 0.5, 3, undefined, { velocity: 0.86, staccato: true }],
  [['A2', 'E3', 'E5'], 1, [5, 2, 5], undefined, { velocity: 0.86, staccato: true }],
  [['C3', 'E3', 'D5'], 0.5, [5, 2, 4], undefined, { velocity: 0.86, staccato: true }],
  ['C5', 0.5, 3, undefined, { velocity: 0.86, staccato: true }],
  // Compás 51
  [['E2', 'B2', 'B4'], 1, [5, 2, 2], undefined, { velocity: 0.9, pedal: false, staccato: true }],
  [['G#2', 'E3', 'B4'], 0.5, [5, 1, 2], undefined, { velocity: 0.86, staccato: true }],
  ['C5', 0.5, 3, undefined, { velocity: 0.86, staccato: true }],
  [['E2', 'B2', 'D5'], 1, [5, 2, 4], undefined, { velocity: 0.86, staccato: true }],
  [['G#2', 'E3', 'E5'], 1, [5, 1, 5], undefined, { velocity: 0.86, staccato: true }],
  // Compás 52
  [['A2', 'E3', 'C5'], 1, [5, 2, 3], undefined, { velocity: 0.9, pedal: false, staccato: true }],
  [['C3', 'E3', 'A4'], 1, [5, 2, 1], undefined, { velocity: 0.86, staccato: true }],
  [['A2', 'E3', 'A4'], 2, [5, 2, 1], undefined, { velocity: 0.86, pedal: true }],
  // Compás 53
  [['D2', 'A2', 'D5'], 1.5, [5, 2, 5], undefined, { velocity: 0.94, pedal: false, staccato: true }],
  [['F2', 'D3', 'F5'], 0.5, [5, 1, 3], undefined, { velocity: 0.9, staccato: true }],
  [['D2', 'A2', 'A5'], 1, [5, 2, 5], undefined, { velocity: 0.9, staccato: true }],
  [['F2', 'D3', 'G5'], 0.5, [5, 1, 4], undefined, { velocity: 0.9, staccato: true }],
  ['F5', 0.5, 3, undefined, { velocity: 0.9, staccato: true }],
  // Compás 54
  [['A2', 'E3', 'E5'], 1.5, [5, 2, 2], undefined, { velocity: 0.92, pedal: false, staccato: true }],
  [['C3', 'E3', 'C5'], 0.5, [5, 2, 1], undefined, { velocity: 0.88, staccato: true }],
  [['A2', 'E3', 'E5'], 1, [5, 2, 3], undefined, { velocity: 0.88, staccato: true }],
  [['C3', 'E3', 'D5'], 0.5, [5, 2, 2], undefined, { velocity: 0.88, staccato: true }],
  ['C5', 0.5, 1, undefined, { velocity: 0.88, staccato: true }],
  // Compás 55
  [['E2', 'B2', 'B4'], 1, [5, 2, 3], undefined, { velocity: 0.9, pedal: false, staccato: true }],
  [['G#2', 'E3', 'B4'], 0.5, [5, 1, 3], undefined, { velocity: 0.86, staccato: true }],
  ['C5', 0.5, 4, undefined, { velocity: 0.86, staccato: true }],
  [['E2', 'B2', 'D5'], 1, [5, 2, 5], undefined, { velocity: 0.86, staccato: true }],
  [['G#2', 'E3', 'E5'], 1, [5, 1, 2], undefined, { velocity: 0.86, staccato: true }],
  // Compás 56
  [['A2', 'E3', 'C5'], 1, [5, 2, 1], undefined, { velocity: 0.9, pedal: false, staccato: true }],
  [['C3', 'E3', 'A4'], 1, [5, 2, 3], undefined, { velocity: 0.86, staccato: true }],
  [['A2', 'C3', 'A4'], 2, [4, 2, 3], undefined, { velocity: 0.86, pedal: true }],
  // Compás 57
  [['E2', 'B2', 'E5'], 1, [5, 2, 5], "Reprisa A2", { velocity: 0.94, pedal: false, staccato: true }],
  [['G#2', 'E3', 'B4'], 0.5, [5, 1, 1], undefined, { velocity: 0.9, staccato: true }],
  ['C5', 0.5, 2, undefined, { velocity: 0.9, staccato: true }],
  [['E2', 'B2', 'D5'], 1, [5, 2, 3], undefined, { velocity: 0.9, staccato: true }],
  [['G#2', 'E3', 'C5'], 0.5, [5, 1, 2], undefined, { velocity: 0.9, staccato: true }],
  ['B4', 0.5, 1, undefined, { velocity: 0.9, staccato: true }],
  // Compás 58
  [['A2', 'E3', 'A4'], 1, [5, 2, 3], undefined, { velocity: 0.94, pedal: false, staccato: true }],
  [['C3', 'E3', 'A4'], 0.5, [5, 2, 3], undefined, { velocity: 0.9, staccato: true }],
  ['C5', 0.5, 5, undefined, { velocity: 0.9, staccato: true }],
  [['A2', 'E3', 'E5'], 1, [5, 2, 3], undefined, { velocity: 0.9, staccato: true }],
  [['C3', 'E3', 'D5'], 0.5, [5, 2, 2], undefined, { velocity: 0.9, staccato: true }],
  ['C5', 0.5, 1, undefined, { velocity: 0.9, staccato: true }],
  // Compás 59
  [['E2', 'B2', 'B4'], 1, [5, 2, 3], undefined, { velocity: 0.94, pedal: false, staccato: true }],
  [['G#2', 'E3', 'B4'], 0.5, [5, 1, 3], undefined, { velocity: 0.9, staccato: true }],
  ['C5', 0.5, 4, undefined, { velocity: 0.9, staccato: true }],
  [['E2', 'B2', 'D5'], 1, [5, 2, 5], undefined, { velocity: 0.9, staccato: true }],
  [['G#2', 'E3', 'E5'], 1, [5, 1, 2], undefined, { velocity: 0.9, staccato: true }],
  // Compás 60
  [['A2', 'E3', 'C5'], 1, [5, 2, 1], undefined, { velocity: 0.94, pedal: false, staccato: true }],
  [['C3', 'E3', 'A4'], 1, [5, 2, 3], undefined, { velocity: 0.9, staccato: true }],
  [['A2', 'E3', 'A4'], 2, [5, 2, 3], undefined, { velocity: 0.9, pedal: true }],
  // Compás 61
  [['D2', 'A2', 'D5'], 1.5, [5, 2, 5], undefined, { velocity: 0.98, pedal: false, staccato: true }],
  [['F2', 'D3', 'F5'], 0.5, [5, 1, 3], undefined, { velocity: 0.94, staccato: true }],
  [['D2', 'A2', 'A5'], 1, [5, 2, 5], undefined, { velocity: 0.94, staccato: true }],
  [['F2', 'D3', 'G5'], 0.5, [5, 1, 4], undefined, { velocity: 0.94, staccato: true }],
  ['F5', 0.5, 3, undefined, { velocity: 0.94, staccato: true }],
  // Compás 62
  [['A2', 'E3', 'E5'], 1.5, [5, 2, 2], undefined, { velocity: 0.96, pedal: false, staccato: true }],
  [['C3', 'E3', 'C5'], 0.5, [5, 2, 1], undefined, { velocity: 0.92, staccato: true }],
  [['A2', 'E3', 'E5'], 1, [5, 2, 3], undefined, { velocity: 0.92, staccato: true }],
  [['C3', 'E3', 'D5'], 0.5, [5, 2, 2], undefined, { velocity: 0.92, staccato: true }],
  ['C5', 0.5, 1, undefined, { velocity: 0.92, staccato: true }],
  // Compás 63
  [['E2', 'B2', 'B4'], 1, [5, 2, 3], undefined, { velocity: 0.94, pedal: false, staccato: true }],
  [['G#2', 'E3', 'B4'], 0.5, [5, 1, 3], undefined, { velocity: 0.9, staccato: true }],
  ['C5', 0.5, 4, undefined, { velocity: 0.9, staccato: true }],
  [['E2', 'B2', 'D5'], 1, [5, 2, 5], undefined, { velocity: 0.9, staccato: true }],
  [['G#2', 'E3', 'E5'], 1, [5, 1, 2], undefined, { velocity: 0.9, staccato: true }],
  // Compás 64
  [['A2', 'E3', 'C5'], 1, [5, 2, 1], undefined, { velocity: 0.94, pedal: false, staccato: true }],
  [['C3', 'E3', 'A4'], 1, [5, 2, 3], undefined, { velocity: 0.9, staccato: true }],
  [['A2', 'C3', 'A4'], 2, [4, 2, 3], undefined, { velocity: 0.9, pedal: true }],
  // Compás 65
  [['A2', 'E3', 'E5'], 2, [5, 2, 5], "🎺 Reprisa B", { velocity: 0.92, pedal: true }],
  [['C3', 'E3', 'C5'], 2, [5, 2, 3], undefined, { velocity: 0.88 }],
  // Compás 66
  [['G2', 'D3', 'D5'], 2, [5, 2, 4], undefined, { velocity: 0.92, pedal: true }],
  [['B2', 'D3', 'B4'], 2, [4, 2, 2], undefined, { velocity: 0.88 }],
  // Compás 67
  [['F2', 'C3', 'C5'], 2, [5, 2, 3], undefined, { velocity: 0.92, pedal: true }],
  [['A2', 'C3', 'A4'], 2, [4, 2, 1], undefined, { velocity: 0.88 }],
  // Compás 68
  [['E2', 'B2', 'G#4'], 2, [5, 2, 3], undefined, { velocity: 0.92, pedal: true }],
  [['G#2', 'E3', 'B4'], 2, [5, 1, 5], undefined, { velocity: 0.88 }],
  // Compás 69
  [['A2', 'E3', 'E5'], 2, [5, 2, 4], undefined, { velocity: 0.96, pedal: true }],
  [['C3', 'E3', 'C5'], 2, [5, 2, 2], undefined, { velocity: 0.92 }],
  // Compás 70
  [['G2', 'D3', 'D5'], 2, [5, 2, 3], undefined, { velocity: 0.96, pedal: true }],
  [['B2', 'D3', 'B4'], 2, [4, 2, 1], undefined, { velocity: 0.92 }],
  // Compás 71
  [['F2', 'C3', 'C5'], 1, [5, 2, 2], undefined, { velocity: 0.98, pedal: false, staccato: true }],
  [['A2', 'E3', 'E5'], 1, [5, 2, 4], undefined, { velocity: 0.94, staccato: true }],
  [['A2', 'C3', 'A5'], 2, [4, 2, 5], undefined, { velocity: 0.94, pedal: true }],
  // Compás 72
  [['E2', 'B2', 'G#5'], 2, [5, 2, 4], undefined, { velocity: 0.92, pedal: true }],
  [['E2', 'G#2', 'E5'], 2, [5, 2, 2], undefined, { velocity: 0.88 }],
  // Compás 73
  [['A2', 'E3', 'E5'], 0.5, [5, 2, 2], "🏆 Finale", { velocity: 0.92, pedal: false, staccato: true }],
  ['A4', 0.5, 3, undefined, { velocity: 0.88, staccato: true }],
  [['C3', 'E3', 'C5'], 0.5, [5, 2, 5], undefined, { velocity: 0.88, staccato: true }],
  ['E5', 0.5, 3, undefined, { velocity: 0.88, staccato: true }],
  [['A2', 'E3', 'A5'], 1, [5, 2, 5], undefined, { velocity: 0.88, staccato: true }],
  [['E2', 'B2', 'G#5'], 1, [5, 2, 4], undefined, { velocity: 0.88, staccato: true }],
  // Compás 74
  [['D2', 'A2', 'F5'], 1, [5, 2, 2], undefined, { velocity: 0.92, pedal: false, staccato: true }],
  [['F2', 'D3', 'D5'], 1, [5, 1, 1], undefined, { velocity: 0.88, staccato: true }],
  [['E2', 'B2', 'E5'], 1, [5, 2, 2], undefined, { velocity: 0.88, staccato: true }],
  [['G#2', 'E3', 'B4'], 1, [5, 1, 3], undefined, { velocity: 0.88, staccato: true }],
  // Compás 75
  [['A2', 'E3', 'C5'], 1, [5, 2, 4], undefined, { velocity: 0.94, pedal: false, staccato: true }],
  [['C3', 'E3', 'A4'], 1, [5, 2, 2], undefined, { velocity: 0.9, staccato: true }],
  [['F2', 'C3', 'F5'], 1, [5, 2, 5], undefined, { velocity: 0.9, staccato: true }],
  [['D2', 'A2', 'D5'], 1, [5, 2, 3], undefined, { velocity: 0.9, staccato: true }],
  // Compás 76
  [['E2', 'B2', 'E5'], 1, [5, 2, 4], undefined, { velocity: 0.96, pedal: false, staccato: true }],
  [['E2', 'G#2', 'G#5'], 1, [5, 2, 5], undefined, { velocity: 0.92, staccato: true }],
  [['E2', 'B2', 'B5'], 2, [5, 2, 3], undefined, { velocity: 0.92, pedal: true }],
  // Compás 77
  [['A1', 'E2', 'A5'], 0.5, [5, 2, 2], undefined, { velocity: 0.94, pedal: false, staccato: true }],
  ['E5', 0.5, 3, undefined, { velocity: 0.9, staccato: true }],
  ['C5', 0.5, 1, undefined, { velocity: 0.9, staccato: true }],
  ['A4', 0.5, 3, undefined, { velocity: 0.9, staccato: true }],
  [['E2', 'B2', 'G#5'], 0.5, [5, 2, 5], undefined, { velocity: 0.9, staccato: true }],
  ['E5', 0.5, 3, undefined, { velocity: 0.9, staccato: true }],
  ['B4', 0.5, 2, undefined, { velocity: 0.9, staccato: true }],
  ['G#4', 0.5, 1, undefined, { velocity: 0.9, staccato: true }],
  // Compás 78
  [['A1', 'E2', 'A4'], 0.5, [5, 2, 2], undefined, { velocity: 0.96, pedal: false, staccato: true }],
  ['C5', 0.5, 4, undefined, { velocity: 0.92, staccato: true }],
  ['E5', 0.5, 5, undefined, { velocity: 0.92, staccato: true }],
  ['A5', 0.5, 4, undefined, { velocity: 0.92, staccato: true }],
  [['E1', 'B1', 'B5'], 2, [5, 2, 5], undefined, { velocity: 0.92, pedal: true }],
  // Compás 79
  [['A1', 'E2', 'A5'], 1, [5, 2, 4], undefined, { velocity: 0.98, pedal: false, staccato: true }],
  [['E1', 'B1', 'G#5'], 1, [5, 2, 3], undefined, { velocity: 0.94, staccato: true }],
  [['A1', 'E2', 'A5'], 1, [5, 2, 4], undefined, { velocity: 0.94, staccato: true }],
  [['E1', 'B1', 'G#5'], 1, [5, 2, 3], undefined, { velocity: 0.94, staccato: true }],
  // Compás 80
  [['A2', 'E3', 'C4', 'E4', 'A4'], 4, [5, 2, 1, 3, 5], "🎉 ¡Bravo!", { velocity: 0.96, pedal: true }],
];

export const TETRIS_TEMA_HARD_ITEMS: SongStepInput[] = [
  // Compás 1
  [['A2', 'E3', 'A4'], 1, [5, 2, 3], "🧱 Intro", { velocity: 0.72, pedal: false, staccato: true }],
  [['E2', 'E3', 'E4'], 1, [5, 1, 2], undefined, { velocity: 0.68, staccato: true }],
  [['A2', 'C3', 'A4'], 1, [4, 2, 5], undefined, { velocity: 0.68, staccato: true }],
  [['E2', 'E3', 'C5'], 1, [5, 1, 3], undefined, { velocity: 0.68, staccato: true }],
  // Compás 2
  [['E2', 'B2', 'B4'], 1, [5, 2, 2], undefined, { velocity: 0.76, pedal: false, staccato: true }],
  [['E2', 'G#2', 'G#4'], 1, [5, 2, 1], undefined, { velocity: 0.72, staccato: true }],
  [['E2', 'B2', 'B4'], 1, [5, 2, 3], undefined, { velocity: 0.72, staccato: true }],
  [['G#2', 'E3', 'E5'], 1, [5, 1, 5], undefined, { velocity: 0.72, staccato: true }],
  // Compás 3
  [['A2', 'E3', 'C5'], 1, [5, 2, 3], undefined, { velocity: 0.8, pedal: false, staccato: true }],
  [['E2', 'E3', 'A4'], 1, [5, 1, 1], undefined, { velocity: 0.76, staccato: true }],
  [['A2', 'C3', 'E5'], 1, [4, 2, 5], undefined, { velocity: 0.76, staccato: true }],
  [['E2', 'E3', 'C5'], 1, [5, 1, 3], undefined, { velocity: 0.76, staccato: true }],
  // Compás 4
  [['E2', 'B2', 'B4'], 1, [5, 2, 2], undefined, { velocity: 0.84, pedal: false, staccato: true }],
  [['G#2', 'E3', 'E5'], 1, [5, 1, 5], undefined, { velocity: 0.8, staccato: true }],
  [['B2', 'G#3', 'G#5'], 1, [5, 1, 3], undefined, { velocity: 0.8, staccato: true }],
  [['E2', 'B2', 'E5'], 1, [5, 2, 1], undefined, { velocity: 0.8, staccato: true }],
  // Compás 5
  [['E2', 'B2', 'E5'], 1, [5, 2, 1], "🧱 Tema A1", { velocity: 0.8, pedal: false, staccato: true }],
  [['G#2', 'E3', 'B4'], 0.5, [5, 1, 2], undefined, { velocity: 0.76, staccato: true }],
  ['C5', 0.5, 3, undefined, { velocity: 0.76, staccato: true }],
  [['E2', 'B2', 'D5'], 1, [5, 2, 4], undefined, { velocity: 0.76, staccato: true }],
  [['G#2', 'E3', 'C5'], 0.5, [5, 1, 3], undefined, { velocity: 0.76, staccato: true }],
  ['B4', 0.5, 2, undefined, { velocity: 0.76, staccato: true }],
  // Compás 6
  [['A2', 'E3', 'A4'], 1, [5, 2, 1], undefined, { velocity: 0.8, pedal: false, staccato: true }],
  [['C3', 'E3', 'A4'], 0.5, [5, 2, 1], undefined, { velocity: 0.76, staccato: true }],
  ['C5', 0.5, 3, undefined, { velocity: 0.76, staccato: true }],
  [['A2', 'E3', 'E5'], 1, [5, 2, 5], undefined, { velocity: 0.76, staccato: true }],
  [['C3', 'E3', 'D5'], 0.5, [5, 2, 4], undefined, { velocity: 0.76, staccato: true }],
  ['C5', 0.5, 3, undefined, { velocity: 0.76, staccato: true }],
  // Compás 7
  [['E2', 'B2', 'B4'], 1, [5, 2, 2], undefined, { velocity: 0.8, pedal: false, staccato: true }],
  [['G#2', 'E3', 'B4'], 0.5, [5, 1, 2], undefined, { velocity: 0.76, staccato: true }],
  ['C5', 0.5, 3, undefined, { velocity: 0.76, staccato: true }],
  [['E2', 'B2', 'D5'], 1, [5, 2, 4], undefined, { velocity: 0.76, staccato: true }],
  [['G#2', 'E3', 'E5'], 1, [5, 1, 5], undefined, { velocity: 0.76, staccato: true }],
  // Compás 8
  [['A2', 'E3', 'C5'], 1, [5, 2, 3], undefined, { velocity: 0.8, pedal: false, staccato: true }],
  [['C3', 'E3', 'A4'], 1, [5, 2, 1], undefined, { velocity: 0.76, staccato: true }],
  [['A2', 'E3', 'A4'], 2, [5, 2, 1], undefined, { velocity: 0.76, pedal: true }],
  // Compás 9
  [['D2', 'A2', 'D5'], 1.5, [5, 2, 5], undefined, { velocity: 0.84, pedal: false, staccato: true }],
  [['F2', 'D3', 'F5'], 0.5, [5, 1, 3], undefined, { velocity: 0.8, staccato: true }],
  [['D2', 'A2', 'A5'], 1, [5, 2, 5], undefined, { velocity: 0.8, staccato: true }],
  [['F2', 'D3', 'G5'], 0.5, [5, 1, 4], undefined, { velocity: 0.8, staccato: true }],
  ['F5', 0.5, 3, undefined, { velocity: 0.8, staccato: true }],
  // Compás 10
  [['A2', 'E3', 'E5'], 1.5, [5, 2, 2], undefined, { velocity: 0.82, pedal: false, staccato: true }],
  [['C3', 'E3', 'C5'], 0.5, [5, 2, 1], undefined, { velocity: 0.78, staccato: true }],
  [['A2', 'E3', 'E5'], 1, [5, 2, 3], undefined, { velocity: 0.78, staccato: true }],
  [['C3', 'E3', 'D5'], 0.5, [5, 2, 2], undefined, { velocity: 0.78, staccato: true }],
  ['C5', 0.5, 1, undefined, { velocity: 0.78, staccato: true }],
  // Compás 11
  [['E2', 'B2', 'B4'], 1, [5, 2, 3], undefined, { velocity: 0.8, pedal: false, staccato: true }],
  [['G#2', 'E3', 'B4'], 0.5, [5, 1, 3], undefined, { velocity: 0.76, staccato: true }],
  ['C5', 0.5, 4, undefined, { velocity: 0.76, staccato: true }],
  [['E2', 'B2', 'D5'], 1, [5, 2, 5], undefined, { velocity: 0.76, staccato: true }],
  [['G#2', 'E3', 'E5'], 1, [5, 1, 2], undefined, { velocity: 0.76, staccato: true }],
  // Compás 12
  [['A2', 'E3', 'C5'], 1, [5, 2, 1], undefined, { velocity: 0.8, pedal: false, staccato: true }],
  [['C3', 'E3', 'A4'], 1, [5, 2, 3], undefined, { velocity: 0.76, staccato: true }],
  [['A2', 'C3', 'E3', 'A4'], 2, [5, 3, 1, 3], undefined, { velocity: 0.76, pedal: true }],
  // Compás 13
  [['E2', 'B2', 'E5'], 1, [5, 2, 5], "Tema A2", { velocity: 0.84, pedal: false, staccato: true }],
  [['G#2', 'E3', 'B4'], 0.5, [5, 1, 1], undefined, { velocity: 0.8, staccato: true }],
  ['C5', 0.5, 2, undefined, { velocity: 0.8, staccato: true }],
  [['E2', 'B2', 'D5'], 1, [5, 2, 3], undefined, { velocity: 0.8, staccato: true }],
  [['G#2', 'E3', 'C5'], 0.5, [5, 1, 2], undefined, { velocity: 0.8, staccato: true }],
  ['B4', 0.5, 1, undefined, { velocity: 0.8, staccato: true }],
  // Compás 14
  [['A2', 'E3', 'A4'], 1, [5, 2, 3], undefined, { velocity: 0.84, pedal: false, staccato: true }],
  [['C3', 'E3', 'A4'], 0.5, [5, 2, 3], undefined, { velocity: 0.8, staccato: true }],
  ['C5', 0.5, 5, undefined, { velocity: 0.8, staccato: true }],
  [['A2', 'E3', 'E5'], 1, [5, 2, 3], undefined, { velocity: 0.8, staccato: true }],
  [['C3', 'E3', 'D5'], 0.5, [5, 2, 2], undefined, { velocity: 0.8, staccato: true }],
  ['C5', 0.5, 1, undefined, { velocity: 0.8, staccato: true }],
  // Compás 15
  [['E2', 'B2', 'B4'], 1, [5, 2, 3], undefined, { velocity: 0.84, pedal: false, staccato: true }],
  [['G#2', 'E3', 'B4'], 0.5, [5, 1, 3], undefined, { velocity: 0.8, staccato: true }],
  ['C5', 0.5, 4, undefined, { velocity: 0.8, staccato: true }],
  [['E2', 'B2', 'D5'], 1, [5, 2, 5], undefined, { velocity: 0.8, staccato: true }],
  [['G#2', 'E3', 'E5'], 1, [5, 1, 2], undefined, { velocity: 0.8, staccato: true }],
  // Compás 16
  [['A2', 'E3', 'C5'], 1, [5, 2, 1], undefined, { velocity: 0.84, pedal: false, staccato: true }],
  [['C3', 'E3', 'A4'], 1, [5, 2, 3], undefined, { velocity: 0.8, staccato: true }],
  [['A2', 'E3', 'A4'], 2, [5, 2, 3], undefined, { velocity: 0.8, pedal: true }],
  // Compás 17
  [['D2', 'A2', 'D5'], 1.5, [5, 2, 5], undefined, { velocity: 0.88, pedal: false, staccato: true }],
  [['F2', 'D3', 'F5'], 0.5, [5, 1, 3], undefined, { velocity: 0.84, staccato: true }],
  [['D2', 'A2', 'A5'], 1, [5, 2, 5], undefined, { velocity: 0.84, staccato: true }],
  [['F2', 'D3', 'G5'], 0.5, [5, 1, 4], undefined, { velocity: 0.84, staccato: true }],
  ['F5', 0.5, 3, undefined, { velocity: 0.84, staccato: true }],
  // Compás 18
  [['A2', 'E3', 'E5'], 1.5, [5, 2, 2], undefined, { velocity: 0.86, pedal: false, staccato: true }],
  [['C3', 'E3', 'C5'], 0.5, [5, 2, 1], undefined, { velocity: 0.82, staccato: true }],
  [['A2', 'E3', 'E5'], 1, [5, 2, 3], undefined, { velocity: 0.82, staccato: true }],
  [['C3', 'E3', 'D5'], 0.5, [5, 2, 2], undefined, { velocity: 0.82, staccato: true }],
  ['C5', 0.5, 1, undefined, { velocity: 0.82, staccato: true }],
  // Compás 19
  [['E2', 'B2', 'B4'], 1, [5, 2, 3], undefined, { velocity: 0.84, pedal: false, staccato: true }],
  [['G#2', 'E3', 'B4'], 0.5, [5, 1, 3], undefined, { velocity: 0.8, staccato: true }],
  ['C5', 0.5, 4, undefined, { velocity: 0.8, staccato: true }],
  [['E2', 'B2', 'D5'], 1, [5, 2, 5], undefined, { velocity: 0.8, staccato: true }],
  [['G#2', 'E3', 'E5'], 1, [5, 1, 2], undefined, { velocity: 0.8, staccato: true }],
  // Compás 20
  [['A2', 'E3', 'C5'], 1, [5, 2, 1], undefined, { velocity: 0.84, pedal: false, staccato: true }],
  [['C3', 'E3', 'A4'], 1, [5, 2, 3], undefined, { velocity: 0.8, staccato: true }],
  [['A2', 'C3', 'E3', 'A4'], 2, [5, 3, 1, 3], undefined, { velocity: 0.8, pedal: true }],
  // Compás 21
  [['A2', 'E3', 'A3', 'E5'], 2, [5, 2, 1, 5], "🎶 Tema B1", { velocity: 0.76, pedal: true, hands: ['left', 'left', 'left', 'right'] }],
  [['C3', 'E3', 'C5'], 2, [5, 2, 3], undefined, { velocity: 0.72 }],
  // Compás 22
  [['G2', 'D3', 'G3', 'D5'], 2, [5, 2, 1, 4], undefined, { velocity: 0.76, pedal: true }],
  [['B2', 'D3', 'B4'], 2, [4, 2, 2], undefined, { velocity: 0.72 }],
  // Compás 23
  [['F2', 'C3', 'F3', 'C5'], 2, [5, 2, 1, 3], undefined, { velocity: 0.76, pedal: true }],
  [['A2', 'C3', 'A4'], 2, [4, 2, 1], undefined, { velocity: 0.72 }],
  // Compás 24
  [['E2', 'B2', 'E3', 'G#4'], 2, [5, 2, 1, 3], undefined, { velocity: 0.76, pedal: true }],
  [['G#2', 'E3', 'B4'], 2, [5, 1, 5], undefined, { velocity: 0.72 }],
  // Compás 25
  [['A2', 'E3', 'A3', 'E5'], 2, [5, 2, 1, 4], undefined, { velocity: 0.8, pedal: true, hands: ['left', 'left', 'left', 'right'] }],
  [['C3', 'E3', 'C5'], 2, [5, 2, 2], undefined, { velocity: 0.76 }],
  // Compás 26
  [['G2', 'D3', 'G3', 'D5'], 2, [5, 2, 1, 3], undefined, { velocity: 0.8, pedal: true }],
  [['B2', 'D3', 'B4'], 2, [4, 2, 1], undefined, { velocity: 0.76 }],
  // Compás 27
  [['F2', 'C3', 'C5'], 1, [5, 2, 2], undefined, { velocity: 0.82, pedal: false, staccato: true }],
  [['A2', 'E3', 'E5'], 1, [5, 2, 4], undefined, { velocity: 0.78, staccato: true }],
  [['A2', 'C3', 'E3', 'A5'], 2, [5, 3, 1, 5], undefined, { velocity: 0.78, pedal: true }],
  // Compás 28
  [['E2', 'B2', 'E3', 'G#5'], 2, [5, 2, 1, 4], undefined, { velocity: 0.76, pedal: true }],
  [['E2', 'G#2', 'B2', 'E5'], 2, [5, 3, 1, 2], undefined, { velocity: 0.72 }],
  // Compás 29
  [['A2', 'E3', 'A3', 'A4', 'E5'], 2, [5, 2, 1, 1, 4], "Tema B2", { velocity: 0.82, pedal: true, hands: ['left', 'left', 'left', 'right', 'right'] }],
  [['C3', 'E3', 'E4', 'C5'], 2, [5, 2, 1, 5], undefined, { velocity: 0.78 }],
  // Compás 30
  [['G2', 'D3', 'G3', 'G4', 'D5'], 2, [5, 2, 1, 1, 4], undefined, { velocity: 0.82, pedal: true }],
  [['B2', 'D3', 'D4', 'B4'], 2, [4, 2, 1, 5], undefined, { velocity: 0.78 }],
  // Compás 31
  [['F2', 'C3', 'F3', 'F4', 'C5'], 2, [5, 2, 1, 1, 4], undefined, { velocity: 0.82, pedal: true }],
  [['A2', 'C3', 'C4', 'A4'], 2, [4, 2, 1, 5], undefined, { velocity: 0.78 }],
  // Compás 32
  [['E2', 'B2', 'E3', 'E4', 'G#4'], 2, [5, 2, 1, 1, 3], undefined, { velocity: 0.82, pedal: true }],
  [['G#2', 'E3', 'E4', 'B4'], 2, [5, 1, 1, 4], undefined, { velocity: 0.78 }],
  // Compás 33
  [['A2', 'E3', 'A3', 'A4', 'E5'], 2, [5, 2, 1, 1, 4], undefined, { velocity: 0.86, pedal: true, hands: ['left', 'left', 'left', 'right', 'right'] }],
  [['C3', 'E3', 'E4', 'C5'], 2, [5, 2, 1, 5], undefined, { velocity: 0.82 }],
  // Compás 34
  [['G2', 'D3', 'G3', 'G4', 'D5'], 2, [5, 2, 1, 1, 4], undefined, { velocity: 0.86, pedal: true }],
  [['B2', 'D3', 'D4', 'B4'], 2, [4, 2, 1, 5], undefined, { velocity: 0.82 }],
  // Compás 35
  [['F2', 'C3', 'F4', 'C5'], 1, [5, 2, 1, 4], undefined, { velocity: 0.88, pedal: false, staccato: true }],
  [['A2', 'E3', 'A4', 'E5'], 1, [5, 2, 1, 4], undefined, { velocity: 0.84, staccato: true }],
  [['A2', 'C3', 'E3', 'C5', 'A5'], 2, [5, 3, 1, 1, 5], undefined, { velocity: 0.84, pedal: true }],
  // Compás 36
  [['E2', 'B2', 'E3', 'B4', 'G#5'], 2, [5, 2, 1, 1, 5], undefined, { velocity: 0.82, pedal: true }],
  [['E2', 'G#2', 'B2', 'E5'], 2, [5, 3, 1, 3], undefined, { velocity: 0.78 }],
  // Compás 37
  [['A2', 'E3', 'A4'], 0.5, [5, 2, 2], "⚡ Ascenso", { velocity: 0.78, pedal: false, staccato: true }],
  ['B4', 0.5, 3, undefined, { velocity: 0.74, staccato: true }],
  [['A2', 'C5'], 0.5, [5, 4], undefined, { velocity: 0.74, staccato: true }],
  ['D5', 0.5, 5, undefined, { velocity: 0.74, staccato: true }],
  [['A2', 'E3', 'E5'], 0.5, [5, 2, 2], undefined, { velocity: 0.74, staccato: true }],
  ['D5', 0.5, 1, undefined, { velocity: 0.74, staccato: true }],
  [['A2', 'C5'], 0.5, [5, 3], undefined, { velocity: 0.74, staccato: true }],
  ['B4', 0.5, 2, undefined, { velocity: 0.74, staccato: true }],
  // Compás 38
  [['D2', 'A2', 'D5'], 0.5, [5, 2, 4], undefined, { velocity: 0.8, pedal: false, staccato: true }],
  ['E5', 0.5, 5, undefined, { velocity: 0.76, staccato: true }],
  [['D2', 'F5'], 0.5, [5, 2], undefined, { velocity: 0.76, staccato: true }],
  ['G5', 0.5, 3, undefined, { velocity: 0.76, staccato: true }],
  [['D2', 'A2', 'A5'], 0.5, [5, 2, 4], undefined, { velocity: 0.76, staccato: true }],
  ['G5', 0.5, 3, undefined, { velocity: 0.76, staccato: true }],
  [['D2', 'F5'], 0.5, [5, 2], undefined, { velocity: 0.76, staccato: true }],
  ['E5', 0.5, 1, undefined, { velocity: 0.76, staccato: true }],
  // Compás 39
  [['G2', 'D3', 'G4'], 0.5, [5, 2, 3], undefined, { velocity: 0.82, pedal: false, staccato: true }],
  ['A4', 0.5, 4, undefined, { velocity: 0.78, staccato: true }],
  [['G2', 'B4'], 0.5, [5, 5], undefined, { velocity: 0.78, staccato: true }],
  ['C5', 0.5, 2, undefined, { velocity: 0.78, staccato: true }],
  [['G2', 'D3', 'D5'], 0.5, [5, 2, 3], undefined, { velocity: 0.78, staccato: true }],
  ['C5', 0.5, 2, undefined, { velocity: 0.78, staccato: true }],
  [['G2', 'B4'], 0.5, [5, 1], undefined, { velocity: 0.78, staccato: true }],
  ['A4', 0.5, 3, undefined, { velocity: 0.78, staccato: true }],
  // Compás 40
  [['C2', 'G2', 'C5'], 0.5, [5, 2, 5], undefined, { velocity: 0.84, pedal: false, staccato: true }],
  ['D5', 0.5, 2, undefined, { velocity: 0.8, staccato: true }],
  [['C2', 'E5'], 0.5, [5, 3], undefined, { velocity: 0.8, staccato: true }],
  ['F5', 0.5, 4, undefined, { velocity: 0.8, staccato: true }],
  [['C2', 'G2', 'G5'], 0.5, [5, 2, 5], undefined, { velocity: 0.8, staccato: true }],
  ['F5', 0.5, 4, undefined, { velocity: 0.8, staccato: true }],
  [['C2', 'E5'], 0.5, [5, 3], undefined, { velocity: 0.8, staccato: true }],
  ['D5', 0.5, 2, undefined, { velocity: 0.8, staccato: true }],
  // Compás 41
  [['F2', 'C3', 'F4'], 0.5, [5, 2, 1], undefined, { velocity: 0.86, pedal: false, staccato: true }],
  ['G4', 0.5, 2, undefined, { velocity: 0.82, staccato: true }],
  [['F2', 'A4'], 0.5, [5, 3], undefined, { velocity: 0.82, staccato: true }],
  ['B4', 0.5, 4, undefined, { velocity: 0.82, staccato: true }],
  [['F2', 'C3', 'C5'], 0.5, [5, 2, 5], undefined, { velocity: 0.82, staccato: true }],
  ['D5', 0.5, 2, undefined, { velocity: 0.82, staccato: true }],
  [['F2', 'E5'], 0.5, [5, 3], undefined, { velocity: 0.82, staccato: true }],
  ['F5', 0.5, 4, undefined, { velocity: 0.82, staccato: true }],
  // Compás 42
  [['B1', 'F2', 'D5'], 0.5, [5, 2, 2], undefined, { velocity: 0.88, pedal: false, staccato: true }],
  ['F5', 0.5, 4, undefined, { velocity: 0.84, staccato: true }],
  [['B1', 'A5'], 0.5, [5, 5], undefined, { velocity: 0.84, staccato: true }],
  ['F5', 0.5, 3, undefined, { velocity: 0.84, staccato: true }],
  [['B1', 'F2', 'D5'], 0.5, [5, 2, 1], undefined, { velocity: 0.84, staccato: true }],
  ['B4', 0.5, 3, undefined, { velocity: 0.84, staccato: true }],
  [['B1', 'D5'], 0.5, [5, 5], undefined, { velocity: 0.84, staccato: true }],
  ['F5', 0.5, 3, undefined, { velocity: 0.84, staccato: true }],
  // Compás 43
  [['E2', 'B2', 'E5'], 0.5, [5, 2, 2], undefined, { velocity: 0.9, pedal: false, staccato: true }],
  ['G#5', 0.5, 4, undefined, { velocity: 0.86, staccato: true }],
  [['E2', 'B5'], 0.5, [5, 5], undefined, { velocity: 0.86, staccato: true }],
  ['G#5', 0.5, 3, undefined, { velocity: 0.86, staccato: true }],
  [['E2', 'B2', 'E5'], 0.5, [5, 2, 1], undefined, { velocity: 0.86, staccato: true }],
  ['D5', 0.5, 3, undefined, { velocity: 0.86, staccato: true }],
  [['E2', 'C5'], 0.5, [5, 2], undefined, { velocity: 0.86, staccato: true }],
  ['B4', 0.5, 1, undefined, { velocity: 0.86, staccato: true }],
  // Compás 44
  [['E2', 'G#2', 'G#4'], 0.5, [5, 2, 3], undefined, { velocity: 0.92, pedal: false, staccato: true }],
  ['B4', 0.5, 5, undefined, { velocity: 0.88, staccato: true }],
  [['E2', 'E5'], 0.5, [5, 4], undefined, { velocity: 0.88, staccato: true }],
  ['G#5', 0.5, 5, undefined, { velocity: 0.88, staccato: true }],
  [['E2', 'G#2', 'B5'], 0.5, [5, 2, 3], undefined, { velocity: 0.88, staccato: true }],
  ['G#5', 0.5, 1, undefined, { velocity: 0.88, staccato: true }],
  [['E2', 'E5'], 0.5, [5, 3], undefined, { velocity: 0.88, staccato: true }],
  ['B4', 0.5, 2, undefined, { velocity: 0.88, staccato: true }],
  // Compás 45
  [['A2', 'E3', 'A5'], 1, [5, 2, 5], undefined, { velocity: 0.9, pedal: false, staccato: true }],
  [['E2', 'B2', 'G#5'], 1, [5, 2, 4], undefined, { velocity: 0.86, staccato: true }],
  [['A2', 'E3', 'A5'], 1, [5, 2, 5], undefined, { velocity: 0.86, staccato: true }],
  [['E2', 'B2', 'G#5'], 1, [5, 2, 4], undefined, { velocity: 0.86, staccato: true }],
  // Compás 46
  [['D2', 'A2', 'F5'], 1, [5, 2, 2], undefined, { velocity: 0.92, pedal: false, staccato: true }],
  [['E2', 'B2', 'E5'], 1, [5, 2, 1], undefined, { velocity: 0.88, staccato: true }],
  [['C2', 'G2', 'E5'], 1, [5, 2, 1], undefined, { velocity: 0.88, staccato: true }],
  [['B1', 'F#2', 'D#5'], 1, [5, 2, 3], undefined, { velocity: 0.88, staccato: true }],
  // Compás 47
  [['E2', 'B2', 'E5'], 0.5, [5, 2, 4], undefined, { velocity: 0.94, pedal: false, staccato: true }],
  ['B4', 0.5, 1, undefined, { velocity: 0.9, staccato: true }],
  [['E2', 'G#2', 'E5'], 0.5, [5, 2, 5], undefined, { velocity: 0.9, staccato: true }],
  ['G#5', 0.5, 3, undefined, { velocity: 0.9, staccato: true }],
  [['E2', 'B2', 'B5'], 1, [5, 2, 5], undefined, { velocity: 0.9, staccato: true }],
  [['E2', 'G#2', 'G#5'], 1, [5, 2, 3], undefined, { velocity: 0.9, staccato: true }],
  // Compás 48
  [['E1', 'B1', 'E2', 'E5', 'G#5', 'B5'], 2, [5, 2, 1, 1, 3, 5], undefined, { velocity: 0.96, pedal: true }],
  [['E2', 'B2', 'E5'], 2, [5, 2, 1], undefined, { velocity: 0.92, staccato: true }],
  // Compás 49
  [['E2', 'B2', 'E4', 'E5'], 1, [5, 2, 1, 5], "🔥 Reprisa A1", { velocity: 0.9, pedal: false, staccato: true }],
  [['G#2', 'E3', 'B4'], 0.5, [5, 1, 1], undefined, { velocity: 0.86, staccato: true }],
  ['C5', 0.5, 2, undefined, { velocity: 0.86, staccato: true }],
  [['E2', 'B2', 'D5'], 1, [5, 2, 3], undefined, { velocity: 0.86, staccato: true }],
  [['G#2', 'E3', 'C5'], 0.5, [5, 1, 2], undefined, { velocity: 0.86, staccato: true }],
  ['B4', 0.5, 1, undefined, { velocity: 0.86, staccato: true }],
  // Compás 50
  [['A2', 'E3', 'A4'], 1, [5, 2, 3], undefined, { velocity: 0.9, pedal: false, staccato: true }],
  [['C3', 'E3', 'A4'], 0.5, [5, 2, 3], undefined, { velocity: 0.86, staccato: true }],
  ['C5', 0.5, 5, undefined, { velocity: 0.86, staccato: true }],
  [['A2', 'E3', 'E4', 'E5'], 1, [5, 2, 1, 5], undefined, { velocity: 0.86, staccato: true }],
  [['C3', 'E3', 'D5'], 0.5, [5, 2, 4], undefined, { velocity: 0.86, staccato: true }],
  ['C5', 0.5, 3, undefined, { velocity: 0.86, staccato: true }],
  // Compás 51
  [['E2', 'B2', 'B4'], 1, [5, 2, 2], undefined, { velocity: 0.9, pedal: false, staccato: true }],
  [['G#2', 'E3', 'B4'], 0.5, [5, 1, 2], undefined, { velocity: 0.86, staccato: true }],
  ['C5', 0.5, 3, undefined, { velocity: 0.86, staccato: true }],
  [['E2', 'B2', 'D4', 'D5'], 1, [5, 2, 1, 5], undefined, { velocity: 0.86, staccato: true }],
  [['G#2', 'E3', 'E4', 'E5'], 1, [5, 1, 1, 5], undefined, { velocity: 0.86, staccato: true }],
  // Compás 52
  [['A2', 'E3', 'C5'], 1, [5, 2, 3], undefined, { velocity: 0.9, pedal: false, staccato: true }],
  [['C3', 'E3', 'A4'], 1, [5, 2, 1], undefined, { velocity: 0.86, staccato: true }],
  [['A2', 'E3', 'A4'], 2, [5, 2, 1], undefined, { velocity: 0.86, pedal: true }],
  // Compás 53
  [['D2', 'A2', 'D4', 'D5'], 1.5, [5, 2, 1, 5], undefined, { velocity: 0.94, pedal: false, staccato: true }],
  [['F2', 'D3', 'F5'], 0.5, [5, 1, 3], undefined, { velocity: 0.9, staccato: true }],
  [['D2', 'A2', 'A4', 'A5'], 1, [5, 2, 1, 5], undefined, { velocity: 0.9, staccato: true }],
  [['F2', 'D3', 'G5'], 0.5, [5, 1, 4], undefined, { velocity: 0.9, staccato: true }],
  ['F5', 0.5, 3, undefined, { velocity: 0.9, staccato: true }],
  // Compás 54
  [['A2', 'E3', 'E4', 'E5'], 1.5, [5, 2, 1, 5], undefined, { velocity: 0.92, pedal: false, staccato: true }],
  [['C3', 'E3', 'C5'], 0.5, [5, 2, 3], undefined, { velocity: 0.88, staccato: true }],
  [['A2', 'E3', 'E4', 'E5'], 1, [5, 2, 1, 5], undefined, { velocity: 0.88, staccato: true }],
  [['C3', 'E3', 'D5'], 0.5, [5, 2, 4], undefined, { velocity: 0.88, staccato: true }],
  ['C5', 0.5, 3, undefined, { velocity: 0.88, staccato: true }],
  // Compás 55
  [['E2', 'B2', 'B4'], 1, [5, 2, 2], undefined, { velocity: 0.9, pedal: false, staccato: true }],
  [['G#2', 'E3', 'B4'], 0.5, [5, 1, 2], undefined, { velocity: 0.86, staccato: true }],
  ['C5', 0.5, 3, undefined, { velocity: 0.86, staccato: true }],
  [['E2', 'B2', 'D4', 'D5'], 1, [5, 2, 1, 5], undefined, { velocity: 0.86, staccato: true }],
  [['G#2', 'E3', 'E4', 'E5'], 1, [5, 1, 1, 5], undefined, { velocity: 0.86, staccato: true }],
  // Compás 56
  [['A2', 'E3', 'C5'], 1, [5, 2, 3], undefined, { velocity: 0.9, pedal: false, staccato: true }],
  [['C3', 'E3', 'A4'], 1, [5, 2, 1], undefined, { velocity: 0.86, staccato: true }],
  [['A2', 'C3', 'E3', 'C4', 'A4'], 2, [5, 3, 1, 1, 5], undefined, { velocity: 0.86, pedal: true }],
  // Compás 57
  [['E2', 'B2', 'E4', 'E5'], 1, [5, 2, 1, 5], "Reprisa A2", { velocity: 0.94, pedal: false, staccato: true }],
  [['G#2', 'E3', 'B4'], 0.5, [5, 1, 1], undefined, { velocity: 0.9, staccato: true }],
  ['C5', 0.5, 2, undefined, { velocity: 0.9, staccato: true }],
  [['E2', 'B2', 'D5'], 1, [5, 2, 3], undefined, { velocity: 0.9, staccato: true }],
  [['G#2', 'E3', 'C5'], 0.5, [5, 1, 2], undefined, { velocity: 0.9, staccato: true }],
  ['B4', 0.5, 1, undefined, { velocity: 0.9, staccato: true }],
  // Compás 58
  [['A2', 'E3', 'A4'], 1, [5, 2, 3], undefined, { velocity: 0.94, pedal: false, staccato: true }],
  [['C3', 'E3', 'A4'], 0.5, [5, 2, 3], undefined, { velocity: 0.9, staccato: true }],
  ['C5', 0.5, 5, undefined, { velocity: 0.9, staccato: true }],
  [['A2', 'E3', 'E4', 'E5'], 1, [5, 2, 1, 5], undefined, { velocity: 0.9, staccato: true }],
  [['C3', 'E3', 'D5'], 0.5, [5, 2, 4], undefined, { velocity: 0.9, staccato: true }],
  ['C5', 0.5, 3, undefined, { velocity: 0.9, staccato: true }],
  // Compás 59
  [['E2', 'B2', 'B4'], 1, [5, 2, 2], undefined, { velocity: 0.94, pedal: false, staccato: true }],
  [['G#2', 'E3', 'B4'], 0.5, [5, 1, 2], undefined, { velocity: 0.9, staccato: true }],
  ['C5', 0.5, 3, undefined, { velocity: 0.9, staccato: true }],
  [['E2', 'B2', 'D4', 'D5'], 1, [5, 2, 1, 5], undefined, { velocity: 0.9, staccato: true }],
  [['G#2', 'E3', 'E4', 'E5'], 1, [5, 1, 1, 5], undefined, { velocity: 0.9, staccato: true }],
  // Compás 60
  [['A2', 'E3', 'C5'], 1, [5, 2, 3], undefined, { velocity: 0.94, pedal: false, staccato: true }],
  [['C3', 'E3', 'A4'], 1, [5, 2, 1], undefined, { velocity: 0.9, staccato: true }],
  [['A2', 'E3', 'A4'], 2, [5, 2, 1], undefined, { velocity: 0.9, pedal: true }],
  // Compás 61
  [['D2', 'A2', 'D4', 'D5'], 1.5, [5, 2, 1, 5], undefined, { velocity: 0.98, pedal: false, staccato: true }],
  [['F2', 'D3', 'F5'], 0.5, [5, 1, 3], undefined, { velocity: 0.94, staccato: true }],
  [['D2', 'A2', 'A4', 'A5'], 1, [5, 2, 1, 5], undefined, { velocity: 0.94, staccato: true }],
  [['F2', 'D3', 'G5'], 0.5, [5, 1, 4], undefined, { velocity: 0.94, staccato: true }],
  ['F5', 0.5, 3, undefined, { velocity: 0.94, staccato: true }],
  // Compás 62
  [['A2', 'E3', 'E4', 'E5'], 1.5, [5, 2, 1, 5], undefined, { velocity: 0.96, pedal: false, staccato: true }],
  [['C3', 'E3', 'C5'], 0.5, [5, 2, 3], undefined, { velocity: 0.92, staccato: true }],
  [['A2', 'E3', 'E4', 'E5'], 1, [5, 2, 1, 5], undefined, { velocity: 0.92, staccato: true }],
  [['C3', 'E3', 'D5'], 0.5, [5, 2, 4], undefined, { velocity: 0.92, staccato: true }],
  ['C5', 0.5, 3, undefined, { velocity: 0.92, staccato: true }],
  // Compás 63
  [['E2', 'B2', 'B4'], 1, [5, 2, 2], undefined, { velocity: 0.94, pedal: false, staccato: true }],
  [['G#2', 'E3', 'B4'], 0.5, [5, 1, 2], undefined, { velocity: 0.9, staccato: true }],
  ['C5', 0.5, 3, undefined, { velocity: 0.9, staccato: true }],
  [['E2', 'B2', 'D4', 'D5'], 1, [5, 2, 1, 5], undefined, { velocity: 0.9, staccato: true }],
  [['G#2', 'E3', 'E4', 'E5'], 1, [5, 1, 1, 5], undefined, { velocity: 0.9, staccato: true }],
  // Compás 64
  [['A2', 'E3', 'C5'], 1, [5, 2, 3], undefined, { velocity: 0.94, pedal: false, staccato: true }],
  [['C3', 'E3', 'A4'], 1, [5, 2, 1], undefined, { velocity: 0.9, staccato: true }],
  [['A2', 'C3', 'E3', 'C4', 'A4'], 2, [5, 3, 1, 1, 5], undefined, { velocity: 0.9, pedal: true }],
  // Compás 65
  [['A2', 'E3', 'A3', 'A4', 'E5'], 2, [5, 2, 1, 1, 4], "🎺 Reprisa B", { velocity: 0.92, pedal: true, hands: ['left', 'left', 'left', 'right', 'right'] }],
  [['C3', 'E3', 'E4', 'C5'], 2, [5, 2, 1, 5], undefined, { velocity: 0.88 }],
  // Compás 66
  [['G2', 'D3', 'G3', 'G4', 'D5'], 2, [5, 2, 1, 1, 4], undefined, { velocity: 0.92, pedal: true }],
  [['B2', 'D3', 'D4', 'B4'], 2, [4, 2, 1, 5], undefined, { velocity: 0.88 }],
  // Compás 67
  [['F2', 'C3', 'F3', 'F4', 'C5'], 2, [5, 2, 1, 1, 4], undefined, { velocity: 0.92, pedal: true }],
  [['A2', 'C3', 'C4', 'A4'], 2, [4, 2, 1, 5], undefined, { velocity: 0.88 }],
  // Compás 68
  [['E2', 'B2', 'E3', 'E4', 'G#4'], 2, [5, 2, 1, 1, 3], undefined, { velocity: 0.92, pedal: true }],
  [['G#2', 'E3', 'E4', 'B4'], 2, [5, 1, 1, 4], undefined, { velocity: 0.88 }],
  // Compás 69
  [['A2', 'E3', 'A3', 'A4', 'E5'], 2, [5, 2, 1, 1, 4], undefined, { velocity: 0.96, pedal: true, hands: ['left', 'left', 'left', 'right', 'right'] }],
  [['C3', 'E3', 'E4', 'C5'], 2, [5, 2, 1, 5], undefined, { velocity: 0.92 }],
  // Compás 70
  [['G2', 'D3', 'G3', 'G4', 'D5'], 2, [5, 2, 1, 1, 4], undefined, { velocity: 0.96, pedal: true }],
  [['B2', 'D3', 'D4', 'B4'], 2, [4, 2, 1, 5], undefined, { velocity: 0.92 }],
  // Compás 71
  [['F2', 'C3', 'F4', 'C5'], 1, [5, 2, 1, 4], undefined, { velocity: 0.98, pedal: false, staccato: true }],
  [['A2', 'E3', 'A4', 'E5'], 1, [5, 2, 1, 4], undefined, { velocity: 0.94, staccato: true }],
  [['A2', 'C3', 'E3', 'C5', 'A5'], 2, [5, 3, 1, 1, 5], undefined, { velocity: 0.94, pedal: true }],
  // Compás 72
  [['E2', 'B2', 'E3', 'B4', 'G#5'], 2, [5, 2, 1, 1, 5], undefined, { velocity: 0.92, pedal: true }],
  [['E2', 'G#2', 'B2', 'E5'], 2, [5, 3, 1, 3], undefined, { velocity: 0.88 }],
  // Compás 73
  [['A2', 'E3', 'E4', 'E5'], 0.5, [5, 2, 1, 5], "🏆 Finale", { velocity: 0.92, pedal: false, staccato: true }],
  ['A4', 0.5, 1, undefined, { velocity: 0.88, staccato: true }],
  [['C3', 'E3', 'C5'], 0.5, [5, 2, 3], undefined, { velocity: 0.88, staccato: true }],
  ['E5', 0.5, 5, undefined, { velocity: 0.88, staccato: true }],
  [['A2', 'E3', 'A4', 'A5'], 1, [5, 2, 1, 5], undefined, { velocity: 0.88, staccato: true }],
  [['E2', 'B2', 'G#5'], 1, [5, 2, 4], undefined, { velocity: 0.88, staccato: true }],
  // Compás 74
  [['D2', 'A2', 'F4', 'F5'], 1, [5, 2, 1, 5], undefined, { velocity: 0.92, pedal: false, staccato: true }],
  [['F2', 'D3', 'D5'], 1, [5, 1, 3], undefined, { velocity: 0.88, staccato: true }],
  [['E2', 'B2', 'E4', 'E5'], 1, [5, 2, 1, 5], undefined, { velocity: 0.88, staccato: true }],
  [['G#2', 'E3', 'B4'], 1, [5, 1, 1], undefined, { velocity: 0.88, staccato: true }],
  // Compás 75
  [['A2', 'E3', 'C4', 'C5'], 1, [5, 2, 1, 5], undefined, { velocity: 0.94, pedal: false, staccato: true }],
  [['C3', 'E3', 'A4'], 1, [5, 2, 3], undefined, { velocity: 0.9, staccato: true }],
  [['F2', 'C3', 'F4', 'F5'], 1, [5, 2, 1, 5], undefined, { velocity: 0.9, staccato: true }],
  [['D2', 'A2', 'D5'], 1, [5, 2, 3], undefined, { velocity: 0.9, staccato: true }],
  // Compás 76
  [['E2', 'B2', 'G#4', 'E5'], 1, [5, 2, 1, 5], undefined, { velocity: 0.96, pedal: false, staccato: true }],
  [['E2', 'G#2', 'B4', 'G#5'], 1, [5, 2, 1, 5], undefined, { velocity: 0.92, staccato: true }],
  [['E2', 'B2', 'E5', 'B5'], 2, [5, 2, 1, 4], undefined, { velocity: 0.92, pedal: true }],
  // Compás 77
  [['A1', 'E2', 'A2', 'A5'], 0.5, [5, 2, 1, 3], undefined, { velocity: 0.94, pedal: false, staccato: true }],
  ['E5', 0.5, 2, undefined, { velocity: 0.9, staccato: true }],
  ['C5', 0.5, 1, undefined, { velocity: 0.9, staccato: true }],
  ['A4', 0.5, 3, undefined, { velocity: 0.9, staccato: true }],
  [['E2', 'B2', 'G#5'], 0.5, [5, 2, 5], undefined, { velocity: 0.9, staccato: true }],
  ['E5', 0.5, 3, undefined, { velocity: 0.9, staccato: true }],
  ['B4', 0.5, 2, undefined, { velocity: 0.9, staccato: true }],
  ['G#4', 0.5, 1, undefined, { velocity: 0.9, staccato: true }],
  // Compás 78
  [['A1', 'E2', 'A2', 'A4'], 0.5, [5, 2, 1, 2], undefined, { velocity: 0.96, pedal: false, staccato: true }],
  ['C5', 0.5, 4, undefined, { velocity: 0.92, staccato: true }],
  ['E5', 0.5, 5, undefined, { velocity: 0.92, staccato: true }],
  ['A5', 0.5, 4, undefined, { velocity: 0.92, staccato: true }],
  [['E1', 'B1', 'E2', 'E5', 'G#5', 'B5'], 2, [5, 2, 1, 1, 3, 5], undefined, { velocity: 0.92, pedal: true }],
  // Compás 79
  [['A1', 'E2', 'A2', 'C5', 'A5'], 1, [5, 2, 1, 1, 5], undefined, { velocity: 0.98, pedal: false, staccato: true }],
  [['E1', 'B1', 'E2', 'B4', 'G#5'], 1, [5, 2, 1, 1, 5], undefined, { velocity: 0.94, staccato: true }],
  [['A1', 'E2', 'A2', 'C5', 'A5'], 1, [5, 2, 1, 1, 5], undefined, { velocity: 0.94, staccato: true }],
  [['E1', 'B1', 'E2', 'B4', 'G#5'], 1, [5, 2, 1, 1, 5], undefined, { velocity: 0.94, staccato: true }],
  // Compás 80
  [['A1', 'E2', 'A2', 'A4', 'C5', 'E5', 'A5'], 4, [5, 2, 1, 1, 2, 3, 5], "🎉 ¡Bravo!", { velocity: 0.96, pedal: true }],
];
