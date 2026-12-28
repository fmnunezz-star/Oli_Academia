import type { SongStepInput } from '../../songbookHelper';

/**
 * Henry Mancini — La Pantera Rosa (The Pink Panther Theme) en Mi menor (swing jazz).
 * Forma completa (72 compases en 4/4 con swing de tresillos):
 *   Intro cromática sigilosa -> Tema A1/A2 -> Sección B blues -> Puente con walking bass
 *   -> Reprisa Tema A -> Coda final pícara con Em(add9).
 */

export const PANTERA_ROSA_EASY_BPM = 98;
export const PANTERA_ROSA_BPM = 108;
export const PANTERA_ROSA_HARD_BPM = 118;

export const PANTERA_ROSA_EASY_ITEMS: SongStepInput[] = [
  // Compás 1
  ['E4', 0.67, 3, "🐾 Sigilo", { velocity: 0.5, staccato: true }],
  ['E4', 0.33, 3, undefined, { velocity: 0.46, staccato: true }],
  ['G4', 1, 5, undefined, { velocity: 0.46, staccato: true }],
  ['E4', 0.67, 3, undefined, { velocity: 0.46, staccato: true }],
  ['G4', 0.33, 5, undefined, { velocity: 0.46, staccato: true }],
  ['F#4', 1, 4, undefined, { velocity: 0.46, staccato: true }],
  // Compás 2
  ['E4', 0.67, 3, undefined, { velocity: 0.54, staccato: true }],
  ['E4', 0.33, 3, undefined, { velocity: 0.5, staccato: true }],
  ['G4', 1, 5, undefined, { velocity: 0.5, staccato: true }],
  ['E4', 0.67, 3, undefined, { velocity: 0.5, staccato: true }],
  ['G4', 0.33, 5, undefined, { velocity: 0.5, staccato: true }],
  ['F#4', 1, 4, undefined, { velocity: 0.5, staccato: true }],
  // Compás 3
  ['E4', 0.67, 3, undefined, { velocity: 0.58, staccato: true }],
  ['E4', 0.33, 3, undefined, { velocity: 0.54, staccato: true }],
  ['G4', 1, 5, undefined, { velocity: 0.54, staccato: true }],
  ['E4', 0.67, 3, undefined, { velocity: 0.54, staccato: true }],
  ['G4', 0.33, 5, undefined, { velocity: 0.54, staccato: true }],
  ['F#4', 1, 4, undefined, { velocity: 0.54, staccato: true }],
  // Compás 4
  ['E4', 0.67, 3, undefined, { velocity: 0.62, staccato: true }],
  ['E4', 0.33, 3, undefined, { velocity: 0.58, staccato: true }],
  ['G4', 1, 5, undefined, { velocity: 0.58, staccato: true }],
  ['E4', 0.67, 3, undefined, { velocity: 0.58, staccato: true }],
  ['G4', 0.33, 5, undefined, { velocity: 0.58, staccato: true }],
  ['F#4', 1, 4, undefined, { velocity: 0.58, staccato: true }],
  // Compás 5
  ['B4', 1, 5, undefined, { velocity: 0.64, staccato: true }],
  ['E4', 1, 1, undefined, { velocity: 0.6, staccato: true }],
  ['B4', 1, 5, undefined, { velocity: 0.6, staccato: true }],
  ['B4', 0.67, 5, undefined, { velocity: 0.6, staccato: true }],
  ['D#4', 0.33, 1, undefined, { velocity: 0.6, staccato: true }],
  // Compás 6
  ['C5', 1, 5, undefined, { velocity: 0.67, staccato: true }],
  ['E4', 1, 1, undefined, { velocity: 0.63, staccato: true }],
  ['C5', 1, 5, undefined, { velocity: 0.63, staccato: true }],
  ['B4', 0.67, 4, undefined, { velocity: 0.63, staccato: true }],
  ['D#4', 0.33, 1, undefined, { velocity: 0.63, staccato: true }],
  // Compás 7
  ['B4', 1, 5, undefined, { velocity: 0.7, staccato: true }],
  ['E4', 1, 1, undefined, { velocity: 0.66, staccato: true }],
  ['B4', 1, 5, undefined, { velocity: 0.66, staccato: true }],
  ['B4', 0.67, 5, undefined, { velocity: 0.66, staccato: true }],
  ['D#4', 0.33, 1, undefined, { velocity: 0.66, staccato: true }],
  // Compás 8
  ['A4', 1, 5, undefined, { velocity: 0.73, staccato: true }],
  ['E4', 1, 1, undefined, { velocity: 0.69, staccato: true }],
  ['A4', 1, 5, undefined, { velocity: 0.69, staccato: true }],
  ['B4', 0.67, 2, undefined, { velocity: 0.69, staccato: true }],
  ['D#4', 0.33, 1, undefined, { velocity: 0.69, staccato: true }],
  // Compás 9
  ['E4', 1.33, 2, "🎷 Tema A1", { velocity: 0.72 }],
  ['F#4', 0.67, 3, undefined, { velocity: 0.68, staccato: true }],
  ['G4', 1.33, 4, undefined, { velocity: 0.68 }],
  ['D#4', 0.67, 2, undefined, { velocity: 0.68, staccato: true }],
  // Compás 10
  ['E4', 0.67, 3, undefined, { velocity: 0.74, staccato: true }],
  ['F#4', 0.33, 4, undefined, { velocity: 0.7, staccato: true }],
  ['G4', 0.67, 5, undefined, { velocity: 0.7, staccato: true }],
  ['C5', 0.33, 4, undefined, { velocity: 0.7, staccato: true }],
  ['B4', 1, 3, undefined, { velocity: 0.7, staccato: true }],
  ['E4', 0.67, 2, undefined, { velocity: 0.7, staccato: true }],
  ['G4', 0.33, 4, undefined, { velocity: 0.7, staccato: true }],
  // Compás 11
  ['B4', 0.67, 5, undefined, { velocity: 0.76, staccato: true }],
  ['Bb4', 0.33, 4, undefined, { velocity: 0.72, staccato: true }],
  ['Bb4', 2, 4, undefined, { velocity: 0.72 }],
  ['A4', 0.67, 3, undefined, { velocity: 0.72, staccato: true }],
  ['G4', 0.33, 2, undefined, { velocity: 0.72, staccato: true }],
  // Compás 12
  ['E4', 0.67, 1, undefined, { velocity: 0.72, staccato: true }],
  ['D4', 0.33, 3, undefined, { velocity: 0.68, staccato: true }],
  ['E4', 2, 4, undefined, { velocity: 0.68 }],
  ['D#4', 1, 3, undefined, { velocity: 0.68, staccato: true }],
  // Compás 13
  ['E4', 1.33, 4, undefined, { velocity: 0.74 }],
  ['F#4', 0.67, 5, undefined, { velocity: 0.7, staccato: true }],
  ['G4', 1.33, 2, undefined, { velocity: 0.7 }],
  ['D#4', 0.67, 1, undefined, { velocity: 0.7, staccato: true }],
  // Compás 14
  ['E4', 0.67, 2, undefined, { velocity: 0.76, staccato: true }],
  ['F#4', 0.33, 3, undefined, { velocity: 0.72, staccato: true }],
  ['G4', 0.67, 4, undefined, { velocity: 0.72, staccato: true }],
  ['C5', 0.33, 5, undefined, { velocity: 0.72, staccato: true }],
  ['B4', 1, 4, undefined, { velocity: 0.72, staccato: true }],
  ['G4', 0.67, 2, undefined, { velocity: 0.72, staccato: true }],
  ['B4', 0.33, 4, undefined, { velocity: 0.72, staccato: true }],
  // Compás 15
  ['E5', 1.33, 5, undefined, { velocity: 0.78 }],
  ['D#5', 0.67, 4, undefined, { velocity: 0.74, staccato: true }],
  ['B4', 1, 2, undefined, { velocity: 0.74, staccato: true }],
  ['G4', 1, 1, undefined, { velocity: 0.74, staccato: true }],
  // Compás 16
  ['E4', 2, 3, undefined, { velocity: 0.72 }],
  ['F4', 1, 4, undefined, { velocity: 0.68, staccato: true }],
  ['E4', 1, 3, undefined, { velocity: 0.68, staccato: true }],
  // Compás 17
  ['E4', 1.33, 3, undefined, { velocity: 0.74 }],
  ['F#4', 0.67, 4, undefined, { velocity: 0.7, staccato: true }],
  ['G4', 1.33, 5, undefined, { velocity: 0.7 }],
  ['G#4', 0.67, 2, undefined, { velocity: 0.7, staccato: true }],
  // Compás 18
  ['A4', 1, 3, undefined, { velocity: 0.78, staccato: true }],
  ['Bb4', 1, 4, undefined, { velocity: 0.74, staccato: true }],
  ['B4', 1, 5, undefined, { velocity: 0.74, staccato: true }],
  ['C5', 1, 2, undefined, { velocity: 0.74, staccato: true }],
  // Compás 19
  ['D#5', 1, 4, undefined, { velocity: 0.76, staccato: true }],
  ['B4', 1, 2, undefined, { velocity: 0.72, staccato: true }],
  ['G4', 1, 1, undefined, { velocity: 0.72, staccato: true }],
  ['F#4', 1, 3, undefined, { velocity: 0.72, staccato: true }],
  // Compás 20
  ['E4', 2, 2, undefined, { velocity: 0.72 }],
  ['D#4', 1, 1, undefined, { velocity: 0.68, staccato: true }],
  ['E4', 1, 2, undefined, { velocity: 0.68, staccato: true }],
  // Compás 21
  ['E5', 1.33, 5, "😎 A2", { velocity: 0.76 }],
  ['F#5', 0.67, 2, undefined, { velocity: 0.72, staccato: true }],
  ['G5', 1.33, 3, undefined, { velocity: 0.72 }],
  ['D#5', 0.67, 1, undefined, { velocity: 0.72, staccato: true }],
  // Compás 22
  ['E5', 0.67, 2, undefined, { velocity: 0.78, staccato: true }],
  ['F#5', 0.33, 3, undefined, { velocity: 0.74, staccato: true }],
  ['G5', 0.67, 4, undefined, { velocity: 0.74, staccato: true }],
  ['C6', 0.33, 5, undefined, { velocity: 0.74, staccato: true }],
  ['B5', 1, 4, undefined, { velocity: 0.74, staccato: true }],
  ['G5', 0.67, 2, undefined, { velocity: 0.74, staccato: true }],
  ['B5', 0.33, 4, undefined, { velocity: 0.74, staccato: true }],
  // Compás 23
  ['B5', 0.67, 4, undefined, { velocity: 0.8, staccato: true }],
  ['Bb5', 0.33, 3, undefined, { velocity: 0.76, staccato: true }],
  ['A5', 1.33, 2, undefined, { velocity: 0.76 }],
  ['G5', 0.67, 1, undefined, { velocity: 0.76, staccato: true }],
  ['E5', 1, 3, undefined, { velocity: 0.76, staccato: true }],
  // Compás 24
  ['D5', 0.67, 2, undefined, { velocity: 0.76, staccato: true }],
  ['E5', 0.33, 3, undefined, { velocity: 0.72, staccato: true }],
  ['E5', 2, 3, undefined, { velocity: 0.72 }],
  ['B4', 1, 2, undefined, { velocity: 0.72, staccato: true }],
  // Compás 25
  ['C5', 1, 3, undefined, { velocity: 0.74, staccato: true }],
  ['B4', 1, 2, undefined, { velocity: 0.7, staccato: true }],
  ['A4', 1, 1, undefined, { velocity: 0.7, staccato: true }],
  ['G#4', 1, 3, undefined, { velocity: 0.7, staccato: true }],
  // Compás 26
  ['G4', 1, 2, undefined, { velocity: 0.72, staccato: true }],
  ['F#4', 1, 1, undefined, { velocity: 0.68, staccato: true }],
  ['E4', 2, 3, undefined, { velocity: 0.68 }],
  // Compás 27
  ['F4', 1, 4, undefined, { velocity: 0.74, staccato: true }],
  ['F#4', 1, 5, undefined, { velocity: 0.7, staccato: true }],
  ['G4', 1, 2, undefined, { velocity: 0.7, staccato: true }],
  ['A4', 1, 3, undefined, { velocity: 0.7, staccato: true }],
  // Compás 28
  ['B4', 2, 4, undefined, { velocity: 0.76 }],
  ['A4', 1, 3, undefined, { velocity: 0.72, staccato: true }],
  ['F#4', 1, 1, undefined, { velocity: 0.72, staccato: true }],
  // Compás 29
  ['E5', 1.33, 5, "🎶 Blues B", { velocity: 0.76 }],
  ['D5', 0.67, 4, undefined, { velocity: 0.72, staccato: true }],
  ['B4', 1, 2, undefined, { velocity: 0.72, staccato: true }],
  ['G4', 1, 1, undefined, { velocity: 0.72, staccato: true }],
  // Compás 30
  ['C#5', 1.33, 5, undefined, { velocity: 0.78 }],
  ['B4', 0.67, 4, undefined, { velocity: 0.74, staccato: true }],
  ['A4', 2, 3, undefined, { velocity: 0.74 }],
  // Compás 31
  ['B4', 1, 4, undefined, { velocity: 0.8, staccato: true }],
  ['D5', 1, 5, undefined, { velocity: 0.76, staccato: true }],
  ['E5', 1, 2, undefined, { velocity: 0.76, staccato: true }],
  ['F#5', 1, 3, undefined, { velocity: 0.76, staccato: true }],
  // Compás 32
  ['G5', 2, 4, undefined, { velocity: 0.82 }],
  ['F#5', 1, 3, undefined, { velocity: 0.78, staccato: true }],
  ['E5', 1, 2, undefined, { velocity: 0.78, staccato: true }],
  // Compás 33
  ['E5', 1.33, 2, undefined, { velocity: 0.8 }],
  ['D5', 0.67, 1, undefined, { velocity: 0.76, staccato: true }],
  ['C5', 1, 3, undefined, { velocity: 0.76, staccato: true }],
  ['A4', 1, 1, undefined, { velocity: 0.76, staccato: true }],
  // Compás 34
  ['D5', 2, 5, undefined, { velocity: 0.78 }],
  ['C5', 1, 4, undefined, { velocity: 0.74, staccato: true }],
  ['A4', 1, 2, undefined, { velocity: 0.74, staccato: true }],
  // Compás 35
  ['B4', 1, 3, undefined, { velocity: 0.78, staccato: true }],
  ['A#4', 1, 2, undefined, { velocity: 0.74, staccato: true }],
  ['A4', 1, 1, undefined, { velocity: 0.74, staccato: true }],
  ['G4', 1, 3, undefined, { velocity: 0.74, staccato: true }],
  // Compás 36
  ['F#4', 2, 2, undefined, { velocity: 0.76 }],
  ['B4', 2, 5, undefined, { velocity: 0.72 }],
  // Compás 37
  ['E5', 0.67, 4, undefined, { velocity: 0.78, staccato: true }],
  ['D5', 0.33, 3, undefined, { velocity: 0.74, staccato: true }],
  ['B4', 1, 1, undefined, { velocity: 0.74, staccato: true }],
  ['A4', 0.67, 3, undefined, { velocity: 0.74, staccato: true }],
  ['G4', 0.33, 2, undefined, { velocity: 0.74, staccato: true }],
  ['E4', 1, 1, undefined, { velocity: 0.74, staccato: true }],
  // Compás 38
  ['Bb4', 1, 5, undefined, { velocity: 0.8, staccato: true }],
  ['A4', 1, 4, undefined, { velocity: 0.76, staccato: true }],
  ['G4', 1, 3, undefined, { velocity: 0.76, staccato: true }],
  ['F#4', 1, 2, undefined, { velocity: 0.76, staccato: true }],
  // Compás 39
  ['E4', 1, 1, undefined, { velocity: 0.82, staccato: true }],
  ['D#4', 1, 3, undefined, { velocity: 0.78, staccato: true }],
  ['F#4', 1, 5, undefined, { velocity: 0.78, staccato: true }],
  ['A4', 1, 3, undefined, { velocity: 0.78, staccato: true }],
  // Compás 40
  ['B4', 2, 4, undefined, { velocity: 0.78 }],
  ['D#4', 1, 1, undefined, { velocity: 0.74, staccato: true }],
  ['E4', 1, 2, undefined, { velocity: 0.74, staccato: true }],
  // Compás 41
  ['B4', 1, 5, "🚶 Walking Bass", { velocity: 0.72, staccato: true }],
  ['G4', 1, 3, undefined, { velocity: 0.68, staccato: true }],
  ['E4', 1, 1, undefined, { velocity: 0.68, staccato: true }],
  ['B4', 1, 5, undefined, { velocity: 0.68, staccato: true }],
  // Compás 42
  ['E5', 1, 4, undefined, { velocity: 0.74, staccato: true }],
  ['C#5', 1, 2, undefined, { velocity: 0.7, staccato: true }],
  ['A4', 1, 1, undefined, { velocity: 0.7, staccato: true }],
  ['G4', 1, 3, undefined, { velocity: 0.7, staccato: true }],
  // Compás 43
  ['F#4', 1, 2, undefined, { velocity: 0.76, staccato: true }],
  ['A4', 1, 4, undefined, { velocity: 0.72, staccato: true }],
  ['D5', 1, 5, undefined, { velocity: 0.72, staccato: true }],
  ['C5', 1, 4, undefined, { velocity: 0.72, staccato: true }],
  // Compás 44
  ['B4', 1, 3, undefined, { velocity: 0.76, staccato: true }],
  ['G4', 1, 1, undefined, { velocity: 0.72, staccato: true }],
  ['D4', 1, 2, undefined, { velocity: 0.72, staccato: true }],
  ['G4', 1, 5, undefined, { velocity: 0.72, staccato: true }],
  // Compás 45
  ['E5', 1, 3, undefined, { velocity: 0.8, staccato: true }],
  ['G5', 1, 5, undefined, { velocity: 0.76, staccato: true }],
  ['A5', 1, 2, undefined, { velocity: 0.76, staccato: true }],
  ['G5', 1, 1, undefined, { velocity: 0.76, staccato: true }],
  // Compás 46
  ['F#5', 1, 3, undefined, { velocity: 0.82, staccato: true }],
  ['D#5', 1, 1, undefined, { velocity: 0.78, staccato: true }],
  ['B4', 1, 3, undefined, { velocity: 0.78, staccato: true }],
  ['A4', 1, 2, undefined, { velocity: 0.78, staccato: true }],
  // Compás 47
  ['G4', 1, 1, undefined, { velocity: 0.8, staccato: true }],
  ['Bb4', 1, 3, undefined, { velocity: 0.76, staccato: true }],
  ['B4', 1, 4, undefined, { velocity: 0.76, staccato: true }],
  ['E5', 1, 5, undefined, { velocity: 0.76, staccato: true }],
  // Compás 48
  ['C5', 1, 3, undefined, { velocity: 0.8, staccato: true }],
  ['B4', 1, 2, undefined, { velocity: 0.76, staccato: true }],
  ['A4', 1, 1, undefined, { velocity: 0.76, staccato: true }],
  ['G4', 1, 3, undefined, { velocity: 0.76, staccato: true }],
  // Compás 49
  ['B4', 1, 5, undefined, { velocity: 0.84, staccato: true }],
  ['D5', 1, 3, undefined, { velocity: 0.8, staccato: true }],
  ['E5', 1, 4, undefined, { velocity: 0.8, staccato: true }],
  ['G5', 1, 5, undefined, { velocity: 0.8, staccato: true }],
  // Compás 50
  ['A5', 1, 2, undefined, { velocity: 0.86, staccato: true }],
  ['G5', 1, 1, undefined, { velocity: 0.82, staccato: true }],
  ['E5', 1, 3, undefined, { velocity: 0.82, staccato: true }],
  ['D5', 1, 2, undefined, { velocity: 0.82, staccato: true }],
  // Compás 51
  ['D#5', 1, 3, undefined, { velocity: 0.88, staccato: true }],
  ['F#5', 1, 5, undefined, { velocity: 0.84, staccato: true }],
  ['A5', 1, 3, undefined, { velocity: 0.84, staccato: true }],
  ['B5', 1, 4, undefined, { velocity: 0.84, staccato: true }],
  // Compás 52
  ['A5', 1, 3, undefined, { velocity: 0.86, staccato: true }],
  ['F#5', 1, 1, undefined, { velocity: 0.82, staccato: true }],
  ['D#5', 1, 3, undefined, { velocity: 0.82, staccato: true }],
  ['B4', 1, 1, undefined, { velocity: 0.82, staccato: true }],
  // Compás 53
  ['E4', 1.33, 2, "🔥 Reprisa A", { velocity: 0.84 }],
  ['F#4', 0.67, 3, undefined, { velocity: 0.8, staccato: true }],
  ['G4', 1.33, 4, undefined, { velocity: 0.8 }],
  ['D#4', 0.67, 2, undefined, { velocity: 0.8, staccato: true }],
  // Compás 54
  ['E4', 0.67, 3, undefined, { velocity: 0.86, staccato: true }],
  ['F#4', 0.33, 4, undefined, { velocity: 0.82, staccato: true }],
  ['G4', 0.67, 5, undefined, { velocity: 0.82, staccato: true }],
  ['C5', 0.33, 4, undefined, { velocity: 0.82, staccato: true }],
  ['B4', 1, 3, undefined, { velocity: 0.82, staccato: true }],
  ['E4', 0.67, 2, undefined, { velocity: 0.82, staccato: true }],
  ['G4', 0.33, 4, undefined, { velocity: 0.82, staccato: true }],
  // Compás 55
  ['B4', 0.67, 5, undefined, { velocity: 0.88, staccato: true }],
  ['Bb4', 0.33, 4, undefined, { velocity: 0.84, staccato: true }],
  ['Bb4', 2, 4, undefined, { velocity: 0.84 }],
  ['A4', 0.67, 3, undefined, { velocity: 0.84, staccato: true }],
  ['G4', 0.33, 2, undefined, { velocity: 0.84, staccato: true }],
  // Compás 56
  ['E4', 0.67, 1, undefined, { velocity: 0.84, staccato: true }],
  ['D4', 0.33, 3, undefined, { velocity: 0.8, staccato: true }],
  ['E4', 2, 4, undefined, { velocity: 0.8 }],
  ['D#4', 1, 3, undefined, { velocity: 0.8, staccato: true }],
  // Compás 57
  ['E4', 1.33, 4, undefined, { velocity: 0.86 }],
  ['F#4', 0.67, 5, undefined, { velocity: 0.82, staccato: true }],
  ['G4', 1.33, 2, undefined, { velocity: 0.82 }],
  ['D#4', 0.67, 1, undefined, { velocity: 0.82, staccato: true }],
  // Compás 58
  ['E4', 0.67, 2, undefined, { velocity: 0.88, staccato: true }],
  ['F#4', 0.33, 3, undefined, { velocity: 0.84, staccato: true }],
  ['G4', 0.67, 4, undefined, { velocity: 0.84, staccato: true }],
  ['C5', 0.33, 5, undefined, { velocity: 0.84, staccato: true }],
  ['B4', 1, 4, undefined, { velocity: 0.84, staccato: true }],
  ['G4', 0.67, 2, undefined, { velocity: 0.84, staccato: true }],
  ['B4', 0.33, 4, undefined, { velocity: 0.84, staccato: true }],
  // Compás 59
  ['E5', 1.33, 5, undefined, { velocity: 0.9 }],
  ['D#5', 0.67, 4, undefined, { velocity: 0.86, staccato: true }],
  ['B4', 1, 2, undefined, { velocity: 0.86, staccato: true }],
  ['G4', 1, 1, undefined, { velocity: 0.86, staccato: true }],
  // Compás 60
  ['E4', 2, 3, undefined, { velocity: 0.84 }],
  ['F4', 1, 4, undefined, { velocity: 0.8, staccato: true }],
  ['E4', 1, 3, undefined, { velocity: 0.8, staccato: true }],
  // Compás 61
  ['E4', 1.33, 3, undefined, { velocity: 0.86 }],
  ['F#4', 0.67, 4, undefined, { velocity: 0.82, staccato: true }],
  ['G4', 1.33, 5, undefined, { velocity: 0.82 }],
  ['G#4', 0.67, 2, undefined, { velocity: 0.82, staccato: true }],
  // Compás 62
  ['A4', 1, 3, undefined, { velocity: 0.9, staccato: true }],
  ['Bb4', 1, 4, undefined, { velocity: 0.86, staccato: true }],
  ['B4', 1, 5, undefined, { velocity: 0.86, staccato: true }],
  ['C5', 1, 2, undefined, { velocity: 0.86, staccato: true }],
  // Compás 63
  ['D#5', 1, 4, undefined, { velocity: 0.88, staccato: true }],
  ['B4', 1, 2, undefined, { velocity: 0.84, staccato: true }],
  ['G4', 1, 1, undefined, { velocity: 0.84, staccato: true }],
  ['F#4', 1, 3, undefined, { velocity: 0.84, staccato: true }],
  // Compás 64
  ['E4', 2, 2, undefined, { velocity: 0.84 }],
  ['D#4', 1, 1, undefined, { velocity: 0.8, staccato: true }],
  ['E4', 1, 2, undefined, { velocity: 0.8, staccato: true }],
  // Compás 65
  ['E5', 0.67, 5, "😼 Final", { velocity: 0.8, staccato: true }],
  ['D5', 0.33, 4, undefined, { velocity: 0.76, staccato: true }],
  ['B4', 0.67, 2, undefined, { velocity: 0.76, staccato: true }],
  ['Bb4', 0.33, 1, undefined, { velocity: 0.76, staccato: true }],
  ['A4', 0.67, 3, undefined, { velocity: 0.76, staccato: true }],
  ['G4', 0.33, 2, undefined, { velocity: 0.76, staccato: true }],
  ['E4', 1, 1, undefined, { velocity: 0.76, staccato: true }],
  // Compás 66
  ['D4', 1, 3, undefined, { velocity: 0.76, staccato: true }],
  ['D#4', 1, 4, undefined, { velocity: 0.72, staccato: true }],
  ['E4', 2, 5, undefined, { velocity: 0.72 }],
  // Compás 67
  ['E4', 0.67, 5, undefined, { velocity: 0.74, staccato: true }],
  ['F#4', 0.33, 2, undefined, { velocity: 0.7, staccato: true }],
  ['G4', 1, 3, undefined, { velocity: 0.7, staccato: true }],
  ['G#4', 1, 4, undefined, { velocity: 0.7, staccato: true }],
  ['A4', 1, 5, undefined, { velocity: 0.7, staccato: true }],
  // Compás 68
  ['Bb4', 1, 2, undefined, { velocity: 0.78, staccato: true }],
  ['B4', 1, 3, undefined, { velocity: 0.74, staccato: true }],
  ['C5', 1, 4, undefined, { velocity: 0.74, staccato: true }],
  ['D#5', 1, 5, undefined, { velocity: 0.74, staccato: true }],
  // Compás 69
  ['E5', 0.67, 2, undefined, { velocity: 0.76, staccato: true }],
  ['D#5', 0.33, 1, undefined, { velocity: 0.72, staccato: true }],
  ['B4', 1, 3, undefined, { velocity: 0.72, staccato: true }],
  ['G4', 1, 1, undefined, { velocity: 0.72, staccato: true }],
  ['E4', 1, 3, undefined, { velocity: 0.72, staccato: true }],
  // Compás 70
  ['E4', 1.33, 3, undefined, { velocity: 0.72, staccato: true }],
  ['F#4', 0.67, 4, undefined, { velocity: 0.68, staccato: true }],
  ['G4', 2, 5, undefined, { velocity: 0.68 }],
  // Compás 71
  ['D#4', 1, 3, undefined, { velocity: 0.7, staccato: true }],
  ['A4', 1, 5, undefined, { velocity: 0.66, staccato: true }],
  ['F#4', 2, 3, undefined, { velocity: 0.66 }],
  // Compás 72
  ['E4', 4, 2, "🐾 ¡Miau!", { velocity: 0.84, pedal: true }],
];

export const PANTERA_ROSA_MEDIUM_ITEMS: SongStepInput[] = [
  // Compás 1
  [['E2', 'B2', 'E4'], 0.67, [5, 2, 3], "🐾 Sigilo", { velocity: 0.5, pedal: false, staccato: true }],
  ['E4', 0.33, 3, undefined, { velocity: 0.46, staccato: true }],
  [['F2', 'C3', 'G4'], 1, [5, 2, 5], undefined, { velocity: 0.46, staccato: true }],
  [['E2', 'B2', 'E4'], 0.67, [5, 2, 3], undefined, { velocity: 0.46, staccato: true }],
  ['G4', 0.33, 5, undefined, { velocity: 0.46, staccato: true }],
  [['F2', 'C3', 'F#4'], 1, [5, 2, 4], undefined, { velocity: 0.46, staccato: true }],
  // Compás 2
  [['E2', 'B2', 'E4'], 0.67, [5, 2, 3], undefined, { velocity: 0.54, pedal: false, staccato: true }],
  ['E4', 0.33, 3, undefined, { velocity: 0.5, staccato: true }],
  [['F2', 'C3', 'G4'], 1, [5, 2, 5], undefined, { velocity: 0.5, staccato: true }],
  [['E2', 'B2', 'E4'], 0.67, [5, 2, 3], undefined, { velocity: 0.5, staccato: true }],
  ['G4', 0.33, 5, undefined, { velocity: 0.5, staccato: true }],
  [['F2', 'C3', 'F#4'], 1, [5, 2, 4], undefined, { velocity: 0.5, staccato: true }],
  // Compás 3
  [['E2', 'B2', 'E4'], 0.67, [5, 2, 3], undefined, { velocity: 0.58, pedal: false, staccato: true }],
  ['E4', 0.33, 3, undefined, { velocity: 0.54, staccato: true }],
  [['F2', 'C3', 'G4'], 1, [5, 2, 5], undefined, { velocity: 0.54, staccato: true }],
  [['E2', 'B2', 'E4'], 0.67, [5, 2, 3], undefined, { velocity: 0.54, staccato: true }],
  ['G4', 0.33, 5, undefined, { velocity: 0.54, staccato: true }],
  [['F2', 'C3', 'F#4'], 1, [5, 2, 4], undefined, { velocity: 0.54, staccato: true }],
  // Compás 4
  [['E2', 'B2', 'E4'], 0.67, [5, 2, 3], undefined, { velocity: 0.62, pedal: false, staccato: true }],
  ['E4', 0.33, 3, undefined, { velocity: 0.58, staccato: true }],
  [['F2', 'C3', 'G4'], 1, [5, 2, 5], undefined, { velocity: 0.58, staccato: true }],
  [['E2', 'B2', 'E4'], 0.67, [5, 2, 3], undefined, { velocity: 0.58, staccato: true }],
  ['G4', 0.33, 5, undefined, { velocity: 0.58, staccato: true }],
  [['F2', 'C3', 'F#4'], 1, [5, 2, 4], undefined, { velocity: 0.58, staccato: true }],
  // Compás 5
  [['E2', 'B2', 'B4'], 1, [5, 2, 5], undefined, { velocity: 0.64, pedal: false, staccato: true }],
  ['E4', 1, 1, undefined, { velocity: 0.6, staccato: true }],
  [['F2', 'C3', 'B4'], 1, [5, 2, 5], undefined, { velocity: 0.6, staccato: true }],
  ['B4', 0.67, 5, undefined, { velocity: 0.6, staccato: true }],
  ['D#4', 0.33, 1, undefined, { velocity: 0.6, staccato: true }],
  // Compás 6
  [['E2', 'B2', 'C5'], 1, [5, 2, 5], undefined, { velocity: 0.67, pedal: false, staccato: true }],
  ['E4', 1, 1, undefined, { velocity: 0.63, staccato: true }],
  [['F2', 'C3', 'C5'], 1, [5, 2, 5], undefined, { velocity: 0.63, staccato: true }],
  ['B4', 0.67, 4, undefined, { velocity: 0.63, staccato: true }],
  ['D#4', 0.33, 1, undefined, { velocity: 0.63, staccato: true }],
  // Compás 7
  [['E2', 'B2', 'B4'], 1, [5, 2, 5], undefined, { velocity: 0.7, pedal: false, staccato: true }],
  ['E4', 1, 1, undefined, { velocity: 0.66, staccato: true }],
  [['F#2', 'C#3', 'B4'], 1, [5, 2, 5], undefined, { velocity: 0.66, staccato: true }],
  ['B4', 0.67, 5, undefined, { velocity: 0.66, staccato: true }],
  ['D#4', 0.33, 1, undefined, { velocity: 0.66, staccato: true }],
  // Compás 8
  [['B1', 'F#2', 'A4'], 1, [5, 2, 5], undefined, { velocity: 0.73, pedal: false, staccato: true }],
  ['E4', 1, 1, undefined, { velocity: 0.69, staccato: true }],
  [['B1', 'A2', 'A4'], 1, [5, 1, 5], undefined, { velocity: 0.69, staccato: true }],
  ['B4', 0.67, 2, undefined, { velocity: 0.69, staccato: true }],
  ['D#4', 0.33, 1, undefined, { velocity: 0.69, staccato: true }],
  // Compás 9
  [['E2', 'B2', 'E4'], 1.33, [5, 2, 2], "🎷 Tema A1", { velocity: 0.72, pedal: false }],
  ['F#4', 0.67, 3, undefined, { velocity: 0.68, staccato: true }],
  [['F2', 'C3', 'G4'], 1.33, [5, 2, 4], undefined, { velocity: 0.68 }],
  ['D#4', 0.67, 2, undefined, { velocity: 0.68, staccato: true }],
  // Compás 10
  [['E2', 'B2', 'E4'], 0.67, [5, 2, 3], undefined, { velocity: 0.74, pedal: false, staccato: true }],
  ['F#4', 0.33, 4, undefined, { velocity: 0.7, staccato: true }],
  [['F2', 'C3', 'G4'], 0.67, [5, 2, 5], undefined, { velocity: 0.7, staccato: true }],
  ['C5', 0.33, 4, undefined, { velocity: 0.7, staccato: true }],
  [['E2', 'B2', 'B4'], 1, [5, 2, 3], undefined, { velocity: 0.7, staccato: true }],
  [['G2', 'D3', 'E4'], 0.67, [5, 2, 2], undefined, { velocity: 0.7, staccato: true }],
  ['G4', 0.33, 4, undefined, { velocity: 0.7, staccato: true }],
  // Compás 11
  [['F2', 'C3', 'B4'], 0.67, [5, 2, 5], undefined, { velocity: 0.76, pedal: false, staccato: true }],
  ['Bb4', 0.33, 4, undefined, { velocity: 0.72, staccato: true }],
  [['Bb1', 'F2', 'Bb4'], 2, [5, 2, 4], undefined, { velocity: 0.72, pedal: true }],
  [['A1', 'E2', 'A4'], 0.67, [5, 2, 3], undefined, { velocity: 0.72, staccato: true }],
  ['G4', 0.33, 2, undefined, { velocity: 0.72, staccato: true }],
  // Compás 12
  [['E2', 'B2', 'E4'], 0.67, [5, 2, 1], undefined, { velocity: 0.72, pedal: false, staccato: true }],
  ['D4', 0.33, 3, undefined, { velocity: 0.68, staccato: true }],
  [['E2', 'B2', 'E4'], 2, [5, 2, 4], undefined, { velocity: 0.68, pedal: true }],
  [['E2', 'G2', 'D#4'], 1, [4, 2, 3], undefined, { velocity: 0.68, staccato: true }],
  // Compás 13
  [['E2', 'B2', 'E4'], 1.33, [5, 2, 4], undefined, { velocity: 0.74, pedal: false }],
  ['F#4', 0.67, 5, undefined, { velocity: 0.7, staccato: true }],
  [['F2', 'C3', 'G4'], 1.33, [5, 2, 2], undefined, { velocity: 0.7 }],
  ['D#4', 0.67, 1, undefined, { velocity: 0.7, staccato: true }],
  // Compás 14
  [['E2', 'B2', 'E4'], 0.67, [5, 2, 2], undefined, { velocity: 0.76, pedal: false, staccato: true }],
  ['F#4', 0.33, 3, undefined, { velocity: 0.72, staccato: true }],
  [['F2', 'C3', 'G4'], 0.67, [5, 2, 4], undefined, { velocity: 0.72, staccato: true }],
  ['C5', 0.33, 5, undefined, { velocity: 0.72, staccato: true }],
  [['E2', 'B2', 'B4'], 1, [5, 2, 4], undefined, { velocity: 0.72, staccato: true }],
  [['G2', 'D3', 'G4'], 0.67, [5, 2, 2], undefined, { velocity: 0.72, staccato: true }],
  ['B4', 0.33, 4, undefined, { velocity: 0.72, staccato: true }],
  // Compás 15
  [['C2', 'G2', 'E5'], 1.33, [5, 2, 5], undefined, { velocity: 0.78, pedal: true }],
  ['D#5', 0.67, 4, undefined, { velocity: 0.74, staccato: true }],
  [['B1', 'F#2', 'B4'], 1, [5, 2, 2], undefined, { velocity: 0.74, staccato: true }],
  [['B1', 'A2', 'G4'], 1, [5, 1, 1], undefined, { velocity: 0.74, staccato: true }],
  // Compás 16
  [['E2', 'B2', 'E4'], 2, [5, 2, 3], undefined, { velocity: 0.72, pedal: true }],
  [['F2', 'C3', 'F4'], 1, [5, 2, 4], undefined, { velocity: 0.68, staccato: true }],
  [['E2', 'B2', 'E4'], 1, [5, 2, 3], undefined, { velocity: 0.68, staccato: true }],
  // Compás 17
  [['E2', 'B2', 'E4'], 1.33, [5, 2, 3], undefined, { velocity: 0.74, pedal: false }],
  ['F#4', 0.67, 4, undefined, { velocity: 0.7, staccato: true }],
  [['F2', 'C3', 'G4'], 1.33, [5, 2, 5], undefined, { velocity: 0.7 }],
  ['G#4', 0.67, 2, undefined, { velocity: 0.7, staccato: true }],
  // Compás 18
  [['A2', 'E3', 'A4'], 1, [5, 2, 3], undefined, { velocity: 0.78, pedal: false, staccato: true }],
  [['Bb2', 'F3', 'Bb4'], 1, [5, 2, 4], undefined, { velocity: 0.74, staccato: true }],
  [['B2', 'F#3', 'B4'], 1, [5, 2, 5], undefined, { velocity: 0.74, staccato: true }],
  [['C3', 'G3', 'C5'], 1, [5, 2, 2], undefined, { velocity: 0.74, staccato: true }],
  // Compás 19
  [['B1', 'F#2', 'D#5'], 1, [5, 2, 4], undefined, { velocity: 0.76, pedal: false, staccato: true }],
  [['A1', 'E2', 'B4'], 1, [5, 2, 2], undefined, { velocity: 0.72, staccato: true }],
  [['G1', 'D2', 'G4'], 1, [5, 2, 1], undefined, { velocity: 0.72, staccato: true }],
  [['F#1', 'C#2', 'F#4'], 1, [5, 2, 3], undefined, { velocity: 0.72, staccato: true }],
  // Compás 20
  [['E2', 'B2', 'E4'], 2, [5, 2, 2], undefined, { velocity: 0.72, pedal: true }],
  [['B1', 'A2', 'D#4'], 1, [5, 1, 1], undefined, { velocity: 0.68, staccato: true }],
  [['E2', 'B2', 'E4'], 1, [5, 2, 2], undefined, { velocity: 0.68, staccato: true }],
  // Compás 21
  [['E2', 'B2', 'E5'], 1.33, [5, 2, 5], "😎 A2", { velocity: 0.76, pedal: false }],
  ['F#5', 0.67, 2, undefined, { velocity: 0.72, staccato: true }],
  [['F2', 'C3', 'G5'], 1.33, [5, 2, 3], undefined, { velocity: 0.72 }],
  ['D#5', 0.67, 1, undefined, { velocity: 0.72, staccato: true }],
  // Compás 22
  [['E2', 'B2', 'E5'], 0.67, [5, 2, 2], undefined, { velocity: 0.78, pedal: false, staccato: true }],
  ['F#5', 0.33, 3, undefined, { velocity: 0.74, staccato: true }],
  [['F2', 'C3', 'G5'], 0.67, [5, 2, 4], undefined, { velocity: 0.74, staccato: true }],
  ['C6', 0.33, 5, undefined, { velocity: 0.74, staccato: true }],
  [['E2', 'B2', 'B5'], 1, [5, 2, 4], undefined, { velocity: 0.74, staccato: true }],
  [['G2', 'D3', 'G5'], 0.67, [5, 2, 2], undefined, { velocity: 0.74, staccato: true }],
  ['B5', 0.33, 4, undefined, { velocity: 0.74, staccato: true }],
  // Compás 23
  [['F2', 'C3', 'B5'], 0.67, [5, 2, 4], undefined, { velocity: 0.8, pedal: false, staccato: true }],
  ['Bb5', 0.33, 3, undefined, { velocity: 0.76, staccato: true }],
  [['Bb1', 'F2', 'A5'], 1.33, [5, 2, 2], undefined, { velocity: 0.76 }],
  ['G5', 0.67, 1, undefined, { velocity: 0.76, staccato: true }],
  [['A1', 'E2', 'E5'], 1, [5, 2, 3], undefined, { velocity: 0.76, staccato: true }],
  // Compás 24
  [['E2', 'B2', 'D5'], 0.67, [5, 2, 2], undefined, { velocity: 0.76, pedal: false, staccato: true }],
  ['E5', 0.33, 3, undefined, { velocity: 0.72, staccato: true }],
  [['E2', 'B2', 'E5'], 2, [5, 2, 3], undefined, { velocity: 0.72, pedal: true }],
  [['G2', 'D3', 'B4'], 1, [5, 2, 2], undefined, { velocity: 0.72, staccato: true }],
  // Compás 25
  [['A2', 'E3', 'C5'], 1, [5, 2, 3], undefined, { velocity: 0.74, pedal: false, staccato: true }],
  [['G2', 'D3', 'B4'], 1, [5, 2, 2], undefined, { velocity: 0.7, staccato: true }],
  [['F#2', 'C#3', 'A4'], 1, [5, 2, 1], undefined, { velocity: 0.7, staccato: true }],
  [['F2', 'C3', 'G#4'], 1, [5, 2, 3], undefined, { velocity: 0.7, staccato: true }],
  // Compás 26
  [['E2', 'B2', 'G4'], 1, [5, 2, 2], undefined, { velocity: 0.72, pedal: false, staccato: true }],
  [['B1', 'F#2', 'F#4'], 1, [5, 2, 1], undefined, { velocity: 0.68, staccato: true }],
  [['E2', 'B2', 'E4'], 2, [5, 2, 3], undefined, { velocity: 0.68, pedal: true }],
  // Compás 27
  [['F2', 'C3', 'F4'], 1, [5, 2, 4], undefined, { velocity: 0.74, pedal: false, staccato: true }],
  [['F#2', 'C#3', 'F#4'], 1, [5, 2, 5], undefined, { velocity: 0.7, staccato: true }],
  [['G2', 'D3', 'G4'], 1, [5, 2, 2], undefined, { velocity: 0.7, staccato: true }],
  [['A2', 'E3', 'A4'], 1, [5, 2, 3], undefined, { velocity: 0.7, staccato: true }],
  // Compás 28
  [['B1', 'F#2', 'B4'], 2, [5, 2, 4], undefined, { velocity: 0.76, pedal: true }],
  [['B1', 'A2', 'A4'], 1, [5, 1, 3], undefined, { velocity: 0.72, staccato: true }],
  [['B1', 'F#2', 'F#4'], 1, [5, 2, 1], undefined, { velocity: 0.72, staccato: true }],
  // Compás 29
  [['E2', 'B2', 'E5'], 1.33, [5, 2, 5], "🎶 Blues B", { velocity: 0.76, pedal: true }],
  ['D5', 0.67, 4, undefined, { velocity: 0.72, staccato: true }],
  [['E2', 'G2', 'B4'], 1, [4, 2, 2], undefined, { velocity: 0.72, staccato: true }],
  ['G4', 1, 1, undefined, { velocity: 0.72, staccato: true }],
  // Compás 30
  [['A1', 'E2', 'C#5'], 1.33, [5, 2, 5], undefined, { velocity: 0.78, pedal: true }],
  ['B4', 0.67, 4, undefined, { velocity: 0.74, staccato: true }],
  [['A1', 'G2', 'A4'], 2, [5, 1, 3], undefined, { velocity: 0.74 }],
  // Compás 31
  [['E2', 'B2', 'B4'], 1, [5, 2, 4], undefined, { velocity: 0.8, pedal: false, staccato: true }],
  [['G2', 'D3', 'D5'], 1, [5, 2, 5], undefined, { velocity: 0.76, staccato: true }],
  [['A2', 'E3', 'E5'], 1, [5, 2, 2], undefined, { velocity: 0.76, staccato: true }],
  [['B2', 'F#3', 'F#5'], 1, [5, 2, 3], undefined, { velocity: 0.76, staccato: true }],
  // Compás 32
  [['B1', 'F#2', 'G5'], 2, [5, 2, 4], undefined, { velocity: 0.82, pedal: true }],
  [['A1', 'E2', 'F#5'], 1, [5, 2, 3], undefined, { velocity: 0.78, staccato: true }],
  [['G1', 'D2', 'E5'], 1, [5, 2, 2], undefined, { velocity: 0.78, staccato: true }],
  // Compás 33
  [['A1', 'E2', 'E5'], 1.33, [5, 2, 2], undefined, { velocity: 0.8, pedal: true }],
  ['D5', 0.67, 1, undefined, { velocity: 0.76, staccato: true }],
  [['A1', 'G2', 'C5'], 1, [5, 1, 3], undefined, { velocity: 0.76, staccato: true }],
  ['A4', 1, 1, undefined, { velocity: 0.76, staccato: true }],
  // Compás 34
  [['D2', 'A2', 'D5'], 2, [5, 2, 5], undefined, { velocity: 0.78, pedal: true }],
  [['D2', 'C3', 'C5'], 1, [5, 1, 4], undefined, { velocity: 0.74, staccato: true }],
  [['D2', 'A2', 'A4'], 1, [5, 2, 2], undefined, { velocity: 0.74, staccato: true }],
  // Compás 35
  [['G1', 'D2', 'B4'], 1, [5, 2, 3], undefined, { velocity: 0.78, pedal: false, staccato: true }],
  [['F#1', 'C#2', 'A#4'], 1, [5, 2, 2], undefined, { velocity: 0.74, staccato: true }],
  [['F1', 'C2', 'A4'], 1, [5, 2, 1], undefined, { velocity: 0.74, staccato: true }],
  [['E1', 'B1', 'G4'], 1, [5, 2, 3], undefined, { velocity: 0.74, staccato: true }],
  // Compás 36
  [['B1', 'F#2', 'F#4'], 2, [5, 2, 2], undefined, { velocity: 0.76, pedal: true }],
  [['B1', 'A2', 'B4'], 2, [5, 1, 5], undefined, { velocity: 0.72 }],
  // Compás 37
  [['E2', 'B2', 'E5'], 0.67, [5, 2, 4], undefined, { velocity: 0.78, pedal: false, staccato: true }],
  ['D5', 0.33, 3, undefined, { velocity: 0.74, staccato: true }],
  [['E2', 'G2', 'B4'], 1, [4, 2, 1], undefined, { velocity: 0.74, staccato: true }],
  [['G2', 'D3', 'A4'], 0.67, [5, 2, 3], undefined, { velocity: 0.74, staccato: true }],
  ['G4', 0.33, 2, undefined, { velocity: 0.74, staccato: true }],
  [['E2', 'B2', 'E4'], 1, [5, 2, 1], undefined, { velocity: 0.74, staccato: true }],
  // Compás 38
  [['Bb1', 'F2', 'Bb4'], 1, [5, 2, 5], undefined, { velocity: 0.8, pedal: false, staccato: true }],
  [['A1', 'E2', 'A4'], 1, [5, 2, 4], undefined, { velocity: 0.76, staccato: true }],
  [['Ab1', 'Eb2', 'G4'], 1, [5, 2, 3], undefined, { velocity: 0.76, staccato: true }],
  [['G1', 'D2', 'F#4'], 1, [5, 2, 2], undefined, { velocity: 0.76, staccato: true }],
  // Compás 39
  [['F#1', 'C#2', 'E4'], 1, [5, 2, 1], undefined, { velocity: 0.82, pedal: false, staccato: true }],
  [['F1', 'C2', 'D#4'], 1, [5, 2, 3], undefined, { velocity: 0.78, staccato: true }],
  [['B1', 'F#2', 'F#4'], 1, [5, 2, 5], undefined, { velocity: 0.78, staccato: true }],
  [['B1', 'A2', 'A4'], 1, [5, 1, 3], undefined, { velocity: 0.78, staccato: true }],
  // Compás 40
  [['B1', 'F#2', 'B4'], 2, [5, 2, 4], undefined, { velocity: 0.78, pedal: true }],
  [['B1', 'A2', 'D#4'], 1, [5, 1, 1], undefined, { velocity: 0.74, staccato: true }],
  [['E2', 'B2', 'E4'], 1, [5, 2, 2], undefined, { velocity: 0.74, staccato: true }],
  // Compás 41
  [['E2', 'B4'], 1, [5, 5], "🚶 Walking Bass", { velocity: 0.72, pedal: false, staccato: true }],
  [['F#2', 'G4'], 1, [4, 3], undefined, { velocity: 0.68, staccato: true }],
  [['G2', 'E4'], 1, [3, 1], undefined, { velocity: 0.68, staccato: true }],
  [['G#2', 'B4'], 1, [2, 5], undefined, { velocity: 0.68, staccato: true }],
  // Compás 42
  [['A2', 'E5'], 1, [1, 4], undefined, { velocity: 0.74, pedal: false, staccato: true }],
  [['B2', 'C#5'], 1, [3, 2], undefined, { velocity: 0.7, staccato: true }],
  [['C3', 'A4'], 1, [2, 1], undefined, { velocity: 0.7, staccato: true }],
  [['C#3', 'G4'], 1, [1, 3], undefined, { velocity: 0.7, staccato: true }],
  // Compás 43
  [['D3', 'F#4'], 1, [3, 2], undefined, { velocity: 0.76, pedal: false, staccato: true }],
  [['C3', 'A4'], 1, [4, 4], undefined, { velocity: 0.72, staccato: true }],
  [['B2', 'D5'], 1, [5, 5], undefined, { velocity: 0.72, staccato: true }],
  [['A2', 'C5'], 1, [3, 4], undefined, { velocity: 0.72, staccato: true }],
  // Compás 44
  [['G2', 'B4'], 1, [4, 3], undefined, { velocity: 0.76, pedal: false, staccato: true }],
  [['F#2', 'G4'], 1, [5, 1], undefined, { velocity: 0.72, staccato: true }],
  [['F2', 'D4'], 1, [3, 2], undefined, { velocity: 0.72, staccato: true }],
  [['E2', 'G4'], 1, [4, 5], undefined, { velocity: 0.72, staccato: true }],
  // Compás 45
  [['E2', 'E5'], 1, [4, 3], undefined, { velocity: 0.8, pedal: false, staccato: true }],
  [['G2', 'G5'], 1, [2, 5], undefined, { velocity: 0.76, staccato: true }],
  [['A2', 'A5'], 1, [1, 2], undefined, { velocity: 0.76, staccato: true }],
  [['Bb2', 'G5'], 1, [3, 1], undefined, { velocity: 0.76, staccato: true }],
  // Compás 46
  [['B2', 'F#5'], 1, [2, 3], undefined, { velocity: 0.82, pedal: false, staccato: true }],
  [['A2', 'D#5'], 1, [3, 1], undefined, { velocity: 0.78, staccato: true }],
  [['G2', 'B4'], 1, [4, 3], undefined, { velocity: 0.78, staccato: true }],
  [['F#2', 'A4'], 1, [5, 2], undefined, { velocity: 0.78, staccato: true }],
  // Compás 47
  [['E2', 'G4'], 1, [3, 1], undefined, { velocity: 0.8, pedal: false, staccato: true }],
  [['F2', 'Bb4'], 1, [2, 3], undefined, { velocity: 0.76, staccato: true }],
  [['F#2', 'B4'], 1, [1, 4], undefined, { velocity: 0.76, staccato: true }],
  [['G2', 'E5'], 1, [3, 5], undefined, { velocity: 0.76, staccato: true }],
  // Compás 48
  [['A2', 'C5'], 1, [2, 3], undefined, { velocity: 0.8, pedal: false, staccato: true }],
  [['Ab2', 'B4'], 1, [3, 2], undefined, { velocity: 0.76, staccato: true }],
  [['G2', 'A4'], 1, [4, 1], undefined, { velocity: 0.76, staccato: true }],
  [['F#2', 'G4'], 1, [5, 3], undefined, { velocity: 0.76, staccato: true }],
  // Compás 49
  [['E2', 'B4'], 1, [3, 5], undefined, { velocity: 0.84, pedal: false, staccato: true }],
  [['G2', 'D5'], 1, [1, 3], undefined, { velocity: 0.8, staccato: true }],
  [['B2', 'E5'], 1, [3, 4], undefined, { velocity: 0.8, staccato: true }],
  [['D3', 'G5'], 1, [1, 5], undefined, { velocity: 0.8, staccato: true }],
  // Compás 50
  [['C3', 'A5'], 1, [2, 2], undefined, { velocity: 0.86, pedal: false, staccato: true }],
  [['B2', 'G5'], 1, [3, 1], undefined, { velocity: 0.82, staccato: true }],
  [['Bb2', 'E5'], 1, [4, 3], undefined, { velocity: 0.82, staccato: true }],
  [['A2', 'D5'], 1, [5, 2], undefined, { velocity: 0.82, staccato: true }],
  // Compás 51
  [['B1', 'D#5'], 1, [3, 3], undefined, { velocity: 0.88, pedal: false, staccato: true }],
  [['D#2', 'F#5'], 1, [1, 5], undefined, { velocity: 0.84, staccato: true }],
  [['F#2', 'A5'], 1, [3, 3], undefined, { velocity: 0.84, staccato: true }],
  [['A2', 'B5'], 1, [1, 4], undefined, { velocity: 0.84, staccato: true }],
  // Compás 52
  [['B1', 'A2', 'A5'], 1, [5, 1, 3], undefined, { velocity: 0.86, pedal: false, staccato: true }],
  [['B1', 'F#2', 'F#5'], 1, [5, 2, 1], undefined, { velocity: 0.82, staccato: true }],
  [['B1', 'D#2', 'D#5'], 1, [5, 2, 3], undefined, { velocity: 0.82, staccato: true }],
  [['B1', 'B4'], 1, [5, 1], undefined, { velocity: 0.82, staccato: true }],
  // Compás 53
  [['E2', 'B2', 'E4'], 1.33, [5, 2, 2], "🔥 Reprisa A", { velocity: 0.84, pedal: false }],
  ['F#4', 0.67, 3, undefined, { velocity: 0.8, staccato: true }],
  [['F2', 'C3', 'G4'], 1.33, [5, 2, 4], undefined, { velocity: 0.8 }],
  ['D#4', 0.67, 2, undefined, { velocity: 0.8, staccato: true }],
  // Compás 54
  [['E2', 'B2', 'E4'], 0.67, [5, 2, 3], undefined, { velocity: 0.86, pedal: false, staccato: true }],
  ['F#4', 0.33, 4, undefined, { velocity: 0.82, staccato: true }],
  [['F2', 'C3', 'G4'], 0.67, [5, 2, 5], undefined, { velocity: 0.82, staccato: true }],
  ['C5', 0.33, 4, undefined, { velocity: 0.82, staccato: true }],
  [['E2', 'B2', 'B4'], 1, [5, 2, 3], undefined, { velocity: 0.82, staccato: true }],
  [['G2', 'D3', 'E4'], 0.67, [5, 2, 2], undefined, { velocity: 0.82, staccato: true }],
  ['G4', 0.33, 4, undefined, { velocity: 0.82, staccato: true }],
  // Compás 55
  [['F2', 'C3', 'B4'], 0.67, [5, 2, 5], undefined, { velocity: 0.88, pedal: false, staccato: true }],
  ['Bb4', 0.33, 4, undefined, { velocity: 0.84, staccato: true }],
  [['Bb1', 'F2', 'Bb4'], 2, [5, 2, 4], undefined, { velocity: 0.84, pedal: true }],
  [['A1', 'E2', 'A4'], 0.67, [5, 2, 3], undefined, { velocity: 0.84, staccato: true }],
  ['G4', 0.33, 2, undefined, { velocity: 0.84, staccato: true }],
  // Compás 56
  [['E2', 'B2', 'E4'], 0.67, [5, 2, 1], undefined, { velocity: 0.84, pedal: false, staccato: true }],
  ['D4', 0.33, 3, undefined, { velocity: 0.8, staccato: true }],
  [['E2', 'B2', 'E4'], 2, [5, 2, 4], undefined, { velocity: 0.8, pedal: true }],
  [['E2', 'G2', 'D#4'], 1, [4, 2, 3], undefined, { velocity: 0.8, staccato: true }],
  // Compás 57
  [['E2', 'B2', 'E4'], 1.33, [5, 2, 4], undefined, { velocity: 0.86, pedal: false }],
  ['F#4', 0.67, 5, undefined, { velocity: 0.82, staccato: true }],
  [['F2', 'C3', 'G4'], 1.33, [5, 2, 2], undefined, { velocity: 0.82 }],
  ['D#4', 0.67, 1, undefined, { velocity: 0.82, staccato: true }],
  // Compás 58
  [['E2', 'B2', 'E4'], 0.67, [5, 2, 2], undefined, { velocity: 0.88, pedal: false, staccato: true }],
  ['F#4', 0.33, 3, undefined, { velocity: 0.84, staccato: true }],
  [['F2', 'C3', 'G4'], 0.67, [5, 2, 4], undefined, { velocity: 0.84, staccato: true }],
  ['C5', 0.33, 5, undefined, { velocity: 0.84, staccato: true }],
  [['E2', 'B2', 'B4'], 1, [5, 2, 4], undefined, { velocity: 0.84, staccato: true }],
  [['G2', 'D3', 'G4'], 0.67, [5, 2, 2], undefined, { velocity: 0.84, staccato: true }],
  ['B4', 0.33, 4, undefined, { velocity: 0.84, staccato: true }],
  // Compás 59
  [['C2', 'G2', 'E5'], 1.33, [5, 2, 5], undefined, { velocity: 0.9, pedal: true }],
  ['D#5', 0.67, 4, undefined, { velocity: 0.86, staccato: true }],
  [['B1', 'F#2', 'B4'], 1, [5, 2, 2], undefined, { velocity: 0.86, staccato: true }],
  [['B1', 'A2', 'G4'], 1, [5, 1, 1], undefined, { velocity: 0.86, staccato: true }],
  // Compás 60
  [['E2', 'B2', 'E4'], 2, [5, 2, 3], undefined, { velocity: 0.84, pedal: true }],
  [['F2', 'C3', 'F4'], 1, [5, 2, 4], undefined, { velocity: 0.8, staccato: true }],
  [['E2', 'B2', 'E4'], 1, [5, 2, 3], undefined, { velocity: 0.8, staccato: true }],
  // Compás 61
  [['E2', 'B2', 'E4'], 1.33, [5, 2, 3], undefined, { velocity: 0.86, pedal: false }],
  ['F#4', 0.67, 4, undefined, { velocity: 0.82, staccato: true }],
  [['F2', 'C3', 'G4'], 1.33, [5, 2, 5], undefined, { velocity: 0.82 }],
  ['G#4', 0.67, 2, undefined, { velocity: 0.82, staccato: true }],
  // Compás 62
  [['A2', 'E3', 'A4'], 1, [5, 2, 3], undefined, { velocity: 0.9, pedal: false, staccato: true }],
  [['Bb2', 'F3', 'Bb4'], 1, [5, 2, 4], undefined, { velocity: 0.86, staccato: true }],
  [['B2', 'F#3', 'B4'], 1, [5, 2, 5], undefined, { velocity: 0.86, staccato: true }],
  [['C3', 'G3', 'C5'], 1, [5, 2, 2], undefined, { velocity: 0.86, staccato: true }],
  // Compás 63
  [['B1', 'F#2', 'D#5'], 1, [5, 2, 4], undefined, { velocity: 0.88, pedal: false, staccato: true }],
  [['A1', 'E2', 'B4'], 1, [5, 2, 2], undefined, { velocity: 0.84, staccato: true }],
  [['G1', 'D2', 'G4'], 1, [5, 2, 1], undefined, { velocity: 0.84, staccato: true }],
  [['F#1', 'C#2', 'F#4'], 1, [5, 2, 3], undefined, { velocity: 0.84, staccato: true }],
  // Compás 64
  [['E2', 'B2', 'E4'], 2, [5, 2, 2], undefined, { velocity: 0.84, pedal: true }],
  [['B1', 'A2', 'D#4'], 1, [5, 1, 1], undefined, { velocity: 0.8, staccato: true }],
  [['E2', 'B2', 'E4'], 1, [5, 2, 2], undefined, { velocity: 0.8, staccato: true }],
  // Compás 65
  [['E2', 'B2', 'E5'], 0.67, [5, 2, 5], "😼 Final", { velocity: 0.8, pedal: false, staccato: true }],
  ['D5', 0.33, 4, undefined, { velocity: 0.76, staccato: true }],
  [['G2', 'D3', 'B4'], 0.67, [5, 2, 2], undefined, { velocity: 0.76, staccato: true }],
  ['Bb4', 0.33, 1, undefined, { velocity: 0.76, staccato: true }],
  [['F2', 'C3', 'A4'], 0.67, [5, 2, 3], undefined, { velocity: 0.76, staccato: true }],
  ['G4', 0.33, 2, undefined, { velocity: 0.76, staccato: true }],
  [['E2', 'B2', 'E4'], 1, [5, 2, 1], undefined, { velocity: 0.76, staccato: true }],
  // Compás 66
  [['B1', 'F#2', 'D4'], 1, [5, 2, 3], undefined, { velocity: 0.76, pedal: false, staccato: true }],
  [['B1', 'A2', 'D#4'], 1, [5, 1, 4], undefined, { velocity: 0.72, staccato: true }],
  [['E2', 'B2', 'E4'], 2, [5, 2, 5], undefined, { velocity: 0.72, pedal: true }],
  // Compás 67
  [['E2', 'B2', 'E4'], 0.67, [5, 2, 5], undefined, { velocity: 0.74, pedal: false, staccato: true }],
  ['F#4', 0.33, 2, undefined, { velocity: 0.7, staccato: true }],
  [['F2', 'C3', 'G4'], 1, [5, 2, 3], undefined, { velocity: 0.7, staccato: true }],
  [['F#2', 'C#3', 'G#4'], 1, [5, 2, 4], undefined, { velocity: 0.7, staccato: true }],
  [['G2', 'D3', 'A4'], 1, [5, 2, 5], undefined, { velocity: 0.7, staccato: true }],
  // Compás 68
  [['Ab2', 'Eb3', 'Bb4'], 1, [5, 2, 2], undefined, { velocity: 0.78, pedal: false, staccato: true }],
  [['A2', 'E3', 'B4'], 1, [5, 2, 3], undefined, { velocity: 0.74, staccato: true }],
  [['Bb2', 'F3', 'C5'], 1, [5, 2, 4], undefined, { velocity: 0.74, staccato: true }],
  [['B2', 'F#3', 'D#5'], 1, [5, 2, 5], undefined, { velocity: 0.74, staccato: true }],
  // Compás 69
  [['E2', 'B2', 'E5'], 0.67, [5, 2, 2], undefined, { velocity: 0.76, pedal: false, staccato: true }],
  ['D#5', 0.33, 1, undefined, { velocity: 0.72, staccato: true }],
  [['G2', 'D3', 'B4'], 1, [5, 2, 3], undefined, { velocity: 0.72, staccato: true }],
  [['F2', 'C3', 'G4'], 1, [5, 2, 1], undefined, { velocity: 0.72, staccato: true }],
  [['E2', 'B2', 'E4'], 1, [5, 2, 3], undefined, { velocity: 0.72, staccato: true }],
  // Compás 70
  [['E2', 'B2', 'E4'], 1.33, [5, 2, 3], undefined, { velocity: 0.72, pedal: false, staccato: true }],
  ['F#4', 0.67, 4, undefined, { velocity: 0.68, staccato: true }],
  [['F2', 'C3', 'G4'], 2, [5, 2, 5], undefined, { velocity: 0.68, pedal: true }],
  // Compás 71
  [['B1', 'F#2', 'D#4'], 1, [5, 2, 3], undefined, { velocity: 0.7, pedal: false, staccato: true }],
  [['B1', 'A2', 'A4'], 1, [5, 1, 5], undefined, { velocity: 0.66, staccato: true }],
  [['B1', 'F#2', 'F#4'], 2, [5, 2, 3], undefined, { velocity: 0.66 }],
  // Compás 72
  [['E2', 'B2', 'G4', 'B4', 'E5'], 4, [5, 2, 1, 3, 5], "🐾 ¡Miau!", { velocity: 0.84, pedal: true }],
];

export const PANTERA_ROSA_HARD_ITEMS: SongStepInput[] = [
  // Compás 1
  [['E2', 'B2', 'E4'], 0.67, [5, 2, 3], "🐾 Sigilo", { velocity: 0.5, pedal: false, staccato: true }],
  ['E4', 0.33, 3, undefined, { velocity: 0.46, staccato: true }],
  [['F2', 'C3', 'G4'], 1, [5, 2, 5], undefined, { velocity: 0.46, staccato: true }],
  [['E2', 'B2', 'E4'], 0.67, [5, 2, 3], undefined, { velocity: 0.46, staccato: true }],
  ['G4', 0.33, 5, undefined, { velocity: 0.46, staccato: true }],
  [['F2', 'C3', 'F#4'], 1, [5, 2, 4], undefined, { velocity: 0.46, staccato: true }],
  // Compás 2
  [['E2', 'B2', 'E4'], 0.67, [5, 2, 3], undefined, { velocity: 0.54, pedal: false, staccato: true }],
  ['E4', 0.33, 3, undefined, { velocity: 0.5, staccato: true }],
  [['F2', 'C3', 'G4'], 1, [5, 2, 5], undefined, { velocity: 0.5, staccato: true }],
  [['E2', 'B2', 'E4'], 0.67, [5, 2, 3], undefined, { velocity: 0.5, staccato: true }],
  ['G4', 0.33, 5, undefined, { velocity: 0.5, staccato: true }],
  [['F2', 'C3', 'F#4'], 1, [5, 2, 4], undefined, { velocity: 0.5, staccato: true }],
  // Compás 3
  [['E2', 'B2', 'E4'], 0.67, [5, 2, 3], undefined, { velocity: 0.58, pedal: false, staccato: true }],
  ['E4', 0.33, 3, undefined, { velocity: 0.54, staccato: true }],
  [['F2', 'C3', 'G4'], 1, [5, 2, 5], undefined, { velocity: 0.54, staccato: true }],
  [['E2', 'B2', 'E4'], 0.67, [5, 2, 3], undefined, { velocity: 0.54, staccato: true }],
  ['G4', 0.33, 5, undefined, { velocity: 0.54, staccato: true }],
  [['F2', 'C3', 'F#4'], 1, [5, 2, 4], undefined, { velocity: 0.54, staccato: true }],
  // Compás 4
  [['E2', 'B2', 'E4'], 0.67, [5, 2, 3], undefined, { velocity: 0.62, pedal: false, staccato: true }],
  ['E4', 0.33, 3, undefined, { velocity: 0.58, staccato: true }],
  [['F2', 'C3', 'G4'], 1, [5, 2, 5], undefined, { velocity: 0.58, staccato: true }],
  [['E2', 'B2', 'E4'], 0.67, [5, 2, 3], undefined, { velocity: 0.58, staccato: true }],
  ['G4', 0.33, 5, undefined, { velocity: 0.58, staccato: true }],
  [['F2', 'C3', 'F#4'], 1, [5, 2, 4], undefined, { velocity: 0.58, staccato: true }],
  // Compás 5
  [['E2', 'B2', 'G4', 'B4'], 1, [5, 2, 1, 3], undefined, { velocity: 0.64, pedal: false, staccato: true }],
  ['E4', 1, 2, undefined, { velocity: 0.6, staccato: true }],
  [['F2', 'C3', 'G4', 'B4'], 1, [5, 2, 1, 3], undefined, { velocity: 0.6, staccato: true }],
  ['B4', 0.67, 3, undefined, { velocity: 0.6, staccato: true }],
  ['D#4', 0.33, 1, undefined, { velocity: 0.6, staccato: true }],
  // Compás 6
  [['E2', 'B2', 'A4', 'C5'], 1, [5, 2, 1, 3], undefined, { velocity: 0.67, pedal: false, staccato: true }],
  ['E4', 1, 1, undefined, { velocity: 0.63, staccato: true }],
  [['F2', 'C3', 'A4', 'C5'], 1, [5, 2, 1, 3], undefined, { velocity: 0.63, staccato: true }],
  ['B4', 0.67, 2, undefined, { velocity: 0.63, staccato: true }],
  ['D#4', 0.33, 1, undefined, { velocity: 0.63, staccato: true }],
  // Compás 7
  [['E2', 'B2', 'G4', 'B4'], 1, [5, 2, 1, 3], undefined, { velocity: 0.7, pedal: false, staccato: true }],
  ['E4', 1, 2, undefined, { velocity: 0.66, staccato: true }],
  [['F#2', 'C#3', 'G4', 'B4'], 1, [5, 2, 1, 3], undefined, { velocity: 0.66, staccato: true }],
  ['B4', 0.67, 3, undefined, { velocity: 0.66, staccato: true }],
  ['D#4', 0.33, 1, undefined, { velocity: 0.66, staccato: true }],
  // Compás 8
  [['B1', 'F#2', 'D#4', 'A4'], 1, [5, 2, 1, 4], undefined, { velocity: 0.73, pedal: false, staccato: true }],
  ['E4', 1, 1, undefined, { velocity: 0.69, staccato: true }],
  [['B1', 'A2', 'D#4', 'A4'], 1, [5, 1, 1, 4], undefined, { velocity: 0.69, staccato: true }],
  ['B4', 0.67, 5, undefined, { velocity: 0.69, staccato: true }],
  ['D#4', 0.33, 1, undefined, { velocity: 0.69, staccato: true }],
  // Compás 9
  [['E2', 'B2', 'E4'], 1.33, [5, 2, 2], "🎷 Tema A1", { velocity: 0.72, pedal: false }],
  ['F#4', 0.67, 3, undefined, { velocity: 0.68, staccato: true }],
  [['F2', 'C3', 'G4'], 1.33, [5, 2, 4], undefined, { velocity: 0.68 }],
  ['D#4', 0.67, 2, undefined, { velocity: 0.68, staccato: true }],
  // Compás 10
  [['E2', 'B2', 'E4'], 0.67, [5, 2, 3], undefined, { velocity: 0.74, pedal: false, staccato: true }],
  ['F#4', 0.33, 4, undefined, { velocity: 0.7, staccato: true }],
  [['F2', 'C3', 'G4'], 0.67, [5, 2, 5], undefined, { velocity: 0.7, staccato: true }],
  ['C5', 0.33, 4, undefined, { velocity: 0.7, staccato: true }],
  [['E2', 'B2', 'B4'], 1, [5, 2, 3], undefined, { velocity: 0.7, staccato: true }],
  [['G2', 'D3', 'E4'], 0.67, [5, 2, 2], undefined, { velocity: 0.7, staccato: true }],
  ['G4', 0.33, 4, undefined, { velocity: 0.7, staccato: true }],
  // Compás 11
  [['F2', 'C3', 'B4'], 0.67, [5, 2, 5], undefined, { velocity: 0.76, pedal: false, staccato: true }],
  ['Bb4', 0.33, 4, undefined, { velocity: 0.72, staccato: true }],
  [['Bb1', 'F2', 'Bb4'], 2, [5, 2, 4], undefined, { velocity: 0.72, pedal: true }],
  [['A1', 'E2', 'A4'], 0.67, [5, 2, 3], undefined, { velocity: 0.72, staccato: true }],
  ['G4', 0.33, 2, undefined, { velocity: 0.72, staccato: true }],
  // Compás 12
  [['E2', 'B2', 'E4'], 0.67, [5, 2, 1], undefined, { velocity: 0.72, pedal: false, staccato: true }],
  ['D4', 0.33, 3, undefined, { velocity: 0.68, staccato: true }],
  [['E2', 'B2', 'E4'], 2, [5, 2, 4], undefined, { velocity: 0.68, pedal: true }],
  [['E2', 'G2', 'D#4'], 1, [4, 2, 3], undefined, { velocity: 0.68, staccato: true }],
  // Compás 13
  [['E2', 'B2', 'E4'], 1.33, [5, 2, 4], undefined, { velocity: 0.74, pedal: false }],
  ['F#4', 0.67, 5, undefined, { velocity: 0.7, staccato: true }],
  [['F2', 'C3', 'G4'], 1.33, [5, 2, 2], undefined, { velocity: 0.7 }],
  ['D#4', 0.67, 1, undefined, { velocity: 0.7, staccato: true }],
  // Compás 14
  [['E2', 'B2', 'E4'], 0.67, [5, 2, 2], undefined, { velocity: 0.76, pedal: false, staccato: true }],
  ['F#4', 0.33, 3, undefined, { velocity: 0.72, staccato: true }],
  [['F2', 'C3', 'G4'], 0.67, [5, 2, 4], undefined, { velocity: 0.72, staccato: true }],
  ['C5', 0.33, 5, undefined, { velocity: 0.72, staccato: true }],
  [['E2', 'B2', 'B4'], 1, [5, 2, 4], undefined, { velocity: 0.72, staccato: true }],
  [['G2', 'D3', 'G4'], 0.67, [5, 2, 2], undefined, { velocity: 0.72, staccato: true }],
  ['B4', 0.33, 4, undefined, { velocity: 0.72, staccato: true }],
  // Compás 15
  [['C2', 'G2', 'E5'], 1.33, [5, 2, 5], undefined, { velocity: 0.78, pedal: true }],
  ['D#5', 0.67, 4, undefined, { velocity: 0.74, staccato: true }],
  [['B1', 'F#2', 'B4'], 1, [5, 2, 2], undefined, { velocity: 0.74, staccato: true }],
  [['B1', 'A2', 'G4'], 1, [5, 1, 1], undefined, { velocity: 0.74, staccato: true }],
  // Compás 16
  [['E2', 'B2', 'E4'], 2, [5, 2, 3], undefined, { velocity: 0.72, pedal: true }],
  [['F2', 'C3', 'F4'], 1, [5, 2, 4], undefined, { velocity: 0.68, staccato: true }],
  [['E2', 'B2', 'E4'], 1, [5, 2, 3], undefined, { velocity: 0.68, staccato: true }],
  // Compás 17
  [['E2', 'B2', 'E4'], 1.33, [5, 2, 3], undefined, { velocity: 0.74, pedal: false }],
  ['F#4', 0.67, 4, undefined, { velocity: 0.7, staccato: true }],
  [['F2', 'C3', 'G4'], 1.33, [5, 2, 5], undefined, { velocity: 0.7 }],
  ['G#4', 0.67, 2, undefined, { velocity: 0.7, staccato: true }],
  // Compás 18
  [['A2', 'E3', 'A4'], 1, [5, 2, 3], undefined, { velocity: 0.78, pedal: false, staccato: true }],
  [['Bb2', 'F3', 'Bb4'], 1, [5, 2, 4], undefined, { velocity: 0.74, staccato: true }],
  [['B2', 'F#3', 'B4'], 1, [5, 2, 5], undefined, { velocity: 0.74, staccato: true }],
  [['C3', 'G3', 'C5'], 1, [5, 2, 2], undefined, { velocity: 0.74, staccato: true }],
  // Compás 19
  [['B1', 'F#2', 'D#5'], 1, [5, 2, 4], undefined, { velocity: 0.76, pedal: false, staccato: true }],
  [['A1', 'E2', 'B4'], 1, [5, 2, 2], undefined, { velocity: 0.72, staccato: true }],
  [['G1', 'D2', 'G4'], 1, [5, 2, 1], undefined, { velocity: 0.72, staccato: true }],
  [['F#1', 'C#2', 'F#4'], 1, [5, 2, 3], undefined, { velocity: 0.72, staccato: true }],
  // Compás 20
  [['E2', 'B2', 'E4'], 2, [5, 2, 2], undefined, { velocity: 0.72, pedal: true }],
  [['B1', 'A2', 'D#4'], 1, [5, 1, 1], undefined, { velocity: 0.68, staccato: true }],
  [['E2', 'B2', 'E4'], 1, [5, 2, 2], undefined, { velocity: 0.68, staccato: true }],
  // Compás 21
  [['E2', 'B2', 'E5'], 1.33, [5, 2, 5], "😎 A2", { velocity: 0.76, pedal: false }],
  ['F#5', 0.67, 2, undefined, { velocity: 0.72, staccato: true }],
  [['F2', 'C3', 'G5'], 1.33, [5, 2, 3], undefined, { velocity: 0.72 }],
  ['D#5', 0.67, 1, undefined, { velocity: 0.72, staccato: true }],
  // Compás 22
  [['E2', 'B2', 'E5'], 0.67, [5, 2, 2], undefined, { velocity: 0.78, pedal: false, staccato: true }],
  ['F#5', 0.33, 3, undefined, { velocity: 0.74, staccato: true }],
  [['F2', 'C3', 'G5'], 0.67, [5, 2, 4], undefined, { velocity: 0.74, staccato: true }],
  ['C6', 0.33, 5, undefined, { velocity: 0.74, staccato: true }],
  [['E2', 'B2', 'B5'], 1, [5, 2, 4], undefined, { velocity: 0.74, staccato: true }],
  [['G2', 'D3', 'G5'], 0.67, [5, 2, 2], undefined, { velocity: 0.74, staccato: true }],
  ['B5', 0.33, 4, undefined, { velocity: 0.74, staccato: true }],
  // Compás 23
  [['F2', 'C3', 'B5'], 0.67, [5, 2, 4], undefined, { velocity: 0.8, pedal: false, staccato: true }],
  ['Bb5', 0.33, 3, undefined, { velocity: 0.76, staccato: true }],
  [['Bb1', 'F2', 'A5'], 1.33, [5, 2, 2], undefined, { velocity: 0.76 }],
  ['G5', 0.67, 1, undefined, { velocity: 0.76, staccato: true }],
  [['A1', 'E2', 'E5'], 1, [5, 2, 3], undefined, { velocity: 0.76, staccato: true }],
  // Compás 24
  [['E2', 'B2', 'D5'], 0.67, [5, 2, 2], undefined, { velocity: 0.76, pedal: false, staccato: true }],
  ['E5', 0.33, 3, undefined, { velocity: 0.72, staccato: true }],
  [['E2', 'B2', 'E5'], 2, [5, 2, 3], undefined, { velocity: 0.72, pedal: true }],
  [['G2', 'D3', 'B4'], 1, [5, 2, 2], undefined, { velocity: 0.72, staccato: true }],
  // Compás 25
  [['A2', 'E3', 'C5'], 1, [5, 2, 3], undefined, { velocity: 0.74, pedal: false, staccato: true }],
  [['G2', 'D3', 'B4'], 1, [5, 2, 2], undefined, { velocity: 0.7, staccato: true }],
  [['F#2', 'C#3', 'A4'], 1, [5, 2, 1], undefined, { velocity: 0.7, staccato: true }],
  [['F2', 'C3', 'G#4'], 1, [5, 2, 3], undefined, { velocity: 0.7, staccato: true }],
  // Compás 26
  [['E2', 'B2', 'G4'], 1, [5, 2, 2], undefined, { velocity: 0.72, pedal: false, staccato: true }],
  [['B1', 'F#2', 'F#4'], 1, [5, 2, 1], undefined, { velocity: 0.68, staccato: true }],
  [['E2', 'B2', 'E4'], 2, [5, 2, 3], undefined, { velocity: 0.68, pedal: true }],
  // Compás 27
  [['F2', 'C3', 'F4'], 1, [5, 2, 4], undefined, { velocity: 0.74, pedal: false, staccato: true }],
  [['F#2', 'C#3', 'F#4'], 1, [5, 2, 5], undefined, { velocity: 0.7, staccato: true }],
  [['G2', 'D3', 'G4'], 1, [5, 2, 2], undefined, { velocity: 0.7, staccato: true }],
  [['A2', 'E3', 'A4'], 1, [5, 2, 3], undefined, { velocity: 0.7, staccato: true }],
  // Compás 28
  [['B1', 'F#2', 'B4'], 2, [5, 2, 4], undefined, { velocity: 0.76, pedal: true }],
  [['B1', 'A2', 'A4'], 1, [5, 1, 3], undefined, { velocity: 0.72, staccato: true }],
  [['B1', 'F#2', 'F#4'], 1, [5, 2, 1], undefined, { velocity: 0.72, staccato: true }],
  // Compás 29
  [['E2', 'B2', 'G4', 'E5'], 1.33, [5, 2, 1, 5], "🎶 Blues B", { velocity: 0.76, pedal: true }],
  ['D5', 0.67, 4, undefined, { velocity: 0.72, staccato: true }],
  [['E2', 'G2', 'D3', 'B4'], 1, [5, 4, 1, 2], undefined, { velocity: 0.72, staccato: true }],
  ['G4', 1, 1, undefined, { velocity: 0.72, staccato: true }],
  // Compás 30
  [['A1', 'E2', 'G4', 'C#5'], 1.33, [5, 2, 1, 4], undefined, { velocity: 0.78, pedal: true }],
  ['B4', 0.67, 3, undefined, { velocity: 0.74, staccato: true }],
  [['A1', 'G2', 'A4'], 2, [5, 1, 2], undefined, { velocity: 0.74 }],
  // Compás 31
  [['E2', 'B2', 'G4', 'B4'], 1, [5, 2, 1, 3], undefined, { velocity: 0.8, pedal: false, staccato: true }],
  [['G2', 'D3', 'D5'], 1, [5, 2, 5], undefined, { velocity: 0.76, staccato: true }],
  [['A2', 'E3', 'E5'], 1, [5, 2, 2], undefined, { velocity: 0.76, staccato: true }],
  [['B2', 'F#3', 'F#5'], 1, [5, 2, 3], undefined, { velocity: 0.76, staccato: true }],
  // Compás 32
  [['B1', 'F#2', 'B4', 'G5'], 2, [5, 2, 1, 5], undefined, { velocity: 0.82, pedal: true }],
  [['A1', 'E2', 'F#5'], 1, [5, 2, 4], undefined, { velocity: 0.78, staccato: true }],
  [['G1', 'D2', 'E5'], 1, [5, 2, 3], undefined, { velocity: 0.78, staccato: true }],
  // Compás 33
  [['A1', 'E2', 'G4', 'E5'], 1.33, [5, 2, 1, 5], undefined, { velocity: 0.8, pedal: true }],
  ['D5', 0.67, 4, undefined, { velocity: 0.76, staccato: true }],
  [['A1', 'G2', 'C5'], 1, [5, 1, 3], undefined, { velocity: 0.76, staccato: true }],
  ['A4', 1, 1, undefined, { velocity: 0.76, staccato: true }],
  // Compás 34
  [['D2', 'A2', 'F#4', 'D5'], 2, [5, 2, 1, 5], undefined, { velocity: 0.78, pedal: true }],
  [['D2', 'C3', 'C5'], 1, [5, 1, 4], undefined, { velocity: 0.74, staccato: true }],
  [['D2', 'A2', 'A4'], 1, [5, 2, 2], undefined, { velocity: 0.74, staccato: true }],
  // Compás 35
  [['G1', 'D2', 'G4', 'B4'], 1, [5, 2, 1, 3], undefined, { velocity: 0.78, pedal: false, staccato: true }],
  [['F#1', 'C#2', 'A#4'], 1, [5, 2, 2], undefined, { velocity: 0.74, staccato: true }],
  [['F1', 'C2', 'A4'], 1, [5, 2, 1], undefined, { velocity: 0.74, staccato: true }],
  [['E1', 'B1', 'G4'], 1, [5, 2, 3], undefined, { velocity: 0.74, staccato: true }],
  // Compás 36
  [['B1', 'F#2', 'D#4', 'F#4'], 2, [5, 2, 1, 3], undefined, { velocity: 0.76, pedal: true }],
  [['B1', 'A2', 'B4'], 2, [5, 1, 5], undefined, { velocity: 0.72 }],
  // Compás 37
  [['E2', 'B2', 'G4', 'E5'], 0.67, [5, 2, 1, 5], undefined, { velocity: 0.78, pedal: false, staccato: true }],
  ['D5', 0.33, 4, undefined, { velocity: 0.74, staccato: true }],
  [['E2', 'G2', 'B4'], 1, [4, 2, 2], undefined, { velocity: 0.74, staccato: true }],
  [['G2', 'D3', 'A4'], 0.67, [5, 2, 1], undefined, { velocity: 0.74, staccato: true }],
  ['G4', 0.33, 3, undefined, { velocity: 0.74, staccato: true }],
  [['E2', 'B2', 'E4'], 1, [5, 2, 1], undefined, { velocity: 0.74, staccato: true }],
  // Compás 38
  [['Bb1', 'F2', 'D4', 'Bb4'], 1, [5, 2, 1, 5], undefined, { velocity: 0.8, pedal: false, staccato: true }],
  [['A1', 'E2', 'C#4', 'A4'], 1, [5, 2, 1, 5], undefined, { velocity: 0.76, staccato: true }],
  [['Ab1', 'Eb2', 'G4'], 1, [5, 2, 4], undefined, { velocity: 0.76, staccato: true }],
  [['G1', 'D2', 'F#4'], 1, [5, 2, 3], undefined, { velocity: 0.76, staccato: true }],
  // Compás 39
  [['F#1', 'C#2', 'E4'], 1, [5, 2, 2], undefined, { velocity: 0.82, pedal: false, staccato: true }],
  [['F1', 'C2', 'D#4'], 1, [5, 2, 1], undefined, { velocity: 0.78, staccato: true }],
  [['B1', 'F#2', 'F#4'], 1, [5, 2, 3], undefined, { velocity: 0.78, staccato: true }],
  [['B1', 'A2', 'A4'], 1, [5, 1, 5], undefined, { velocity: 0.78, staccato: true }],
  // Compás 40
  [['B1', 'F#2', 'D#4', 'B4'], 2, [5, 2, 1, 5], undefined, { velocity: 0.78, pedal: true }],
  [['B1', 'A2', 'D#4'], 1, [5, 1, 1], undefined, { velocity: 0.74, staccato: true }],
  [['E2', 'B2', 'E4'], 1, [5, 2, 2], undefined, { velocity: 0.74, staccato: true }],
  // Compás 41
  [['E2', 'B4'], 1, [5, 5], "🚶 Walking Bass", { velocity: 0.72, pedal: false, staccato: true }],
  [['F#2', 'G4'], 1, [4, 3], undefined, { velocity: 0.68, staccato: true }],
  [['G2', 'E4'], 1, [3, 1], undefined, { velocity: 0.68, staccato: true }],
  [['G#2', 'B4'], 1, [2, 5], undefined, { velocity: 0.68, staccato: true }],
  // Compás 42
  [['A2', 'E5'], 1, [1, 4], undefined, { velocity: 0.74, pedal: false, staccato: true }],
  [['B2', 'C#5'], 1, [3, 2], undefined, { velocity: 0.7, staccato: true }],
  [['C3', 'A4'], 1, [2, 1], undefined, { velocity: 0.7, staccato: true }],
  [['C#3', 'G4'], 1, [1, 3], undefined, { velocity: 0.7, staccato: true }],
  // Compás 43
  [['D3', 'F#4'], 1, [3, 2], undefined, { velocity: 0.76, pedal: false, staccato: true }],
  [['C3', 'A4'], 1, [4, 4], undefined, { velocity: 0.72, staccato: true }],
  [['B2', 'D5'], 1, [5, 5], undefined, { velocity: 0.72, staccato: true }],
  [['A2', 'C5'], 1, [3, 4], undefined, { velocity: 0.72, staccato: true }],
  // Compás 44
  [['G2', 'B4'], 1, [4, 3], undefined, { velocity: 0.76, pedal: false, staccato: true }],
  [['F#2', 'G4'], 1, [5, 1], undefined, { velocity: 0.72, staccato: true }],
  [['F2', 'D4'], 1, [3, 2], undefined, { velocity: 0.72, staccato: true }],
  [['E2', 'G4'], 1, [4, 5], undefined, { velocity: 0.72, staccato: true }],
  // Compás 45
  [['E2', 'E5'], 1, [4, 3], undefined, { velocity: 0.8, pedal: false, staccato: true }],
  [['G2', 'G5'], 1, [2, 5], undefined, { velocity: 0.76, staccato: true }],
  [['A2', 'A5'], 1, [1, 2], undefined, { velocity: 0.76, staccato: true }],
  [['Bb2', 'G5'], 1, [3, 1], undefined, { velocity: 0.76, staccato: true }],
  // Compás 46
  [['B2', 'F#5'], 1, [2, 3], undefined, { velocity: 0.82, pedal: false, staccato: true }],
  [['A2', 'D#5'], 1, [3, 1], undefined, { velocity: 0.78, staccato: true }],
  [['G2', 'B4'], 1, [4, 3], undefined, { velocity: 0.78, staccato: true }],
  [['F#2', 'A4'], 1, [5, 2], undefined, { velocity: 0.78, staccato: true }],
  // Compás 47
  [['E2', 'G4'], 1, [3, 1], undefined, { velocity: 0.8, pedal: false, staccato: true }],
  [['F2', 'Bb4'], 1, [2, 3], undefined, { velocity: 0.76, staccato: true }],
  [['F#2', 'B4'], 1, [1, 4], undefined, { velocity: 0.76, staccato: true }],
  [['G2', 'E5'], 1, [3, 5], undefined, { velocity: 0.76, staccato: true }],
  // Compás 48
  [['A2', 'C5'], 1, [2, 3], undefined, { velocity: 0.8, pedal: false, staccato: true }],
  [['Ab2', 'B4'], 1, [3, 2], undefined, { velocity: 0.76, staccato: true }],
  [['G2', 'A4'], 1, [4, 1], undefined, { velocity: 0.76, staccato: true }],
  [['F#2', 'G4'], 1, [5, 3], undefined, { velocity: 0.76, staccato: true }],
  // Compás 49
  [['E2', 'B4'], 1, [3, 5], undefined, { velocity: 0.84, pedal: false, staccato: true }],
  [['G2', 'D5'], 1, [1, 3], undefined, { velocity: 0.8, staccato: true }],
  [['B2', 'E5'], 1, [3, 4], undefined, { velocity: 0.8, staccato: true }],
  [['D3', 'G5'], 1, [1, 5], undefined, { velocity: 0.8, staccato: true }],
  // Compás 50
  [['C3', 'A5'], 1, [2, 2], undefined, { velocity: 0.86, pedal: false, staccato: true }],
  [['B2', 'G5'], 1, [3, 1], undefined, { velocity: 0.82, staccato: true }],
  [['Bb2', 'E5'], 1, [4, 3], undefined, { velocity: 0.82, staccato: true }],
  [['A2', 'D5'], 1, [5, 2], undefined, { velocity: 0.82, staccato: true }],
  // Compás 51
  [['B1', 'D#5'], 1, [3, 3], undefined, { velocity: 0.88, pedal: false, staccato: true }],
  [['D#2', 'F#5'], 1, [1, 5], undefined, { velocity: 0.84, staccato: true }],
  [['F#2', 'A5'], 1, [3, 3], undefined, { velocity: 0.84, staccato: true }],
  [['A2', 'B5'], 1, [1, 4], undefined, { velocity: 0.84, staccato: true }],
  // Compás 52
  [['B1', 'A2', 'A5'], 1, [5, 1, 3], undefined, { velocity: 0.86, pedal: false, staccato: true }],
  [['B1', 'F#2', 'F#5'], 1, [5, 2, 1], undefined, { velocity: 0.82, staccato: true }],
  [['B1', 'D#2', 'D#5'], 1, [5, 2, 3], undefined, { velocity: 0.82, staccato: true }],
  [['B1', 'B4'], 1, [5, 1], undefined, { velocity: 0.82, staccato: true }],
  // Compás 53
  [['E2', 'B2', 'E4'], 1.33, [5, 2, 2], "🔥 Reprisa A", { velocity: 0.84, pedal: false }],
  ['F#4', 0.67, 3, undefined, { velocity: 0.8, staccato: true }],
  [['F2', 'C3', 'G4'], 1.33, [5, 2, 4], undefined, { velocity: 0.8 }],
  ['D#4', 0.67, 2, undefined, { velocity: 0.8, staccato: true }],
  // Compás 54
  [['E2', 'B2', 'E4'], 0.67, [5, 2, 3], undefined, { velocity: 0.86, pedal: false, staccato: true }],
  ['F#4', 0.33, 4, undefined, { velocity: 0.82, staccato: true }],
  [['F2', 'C3', 'G4'], 0.67, [5, 2, 5], undefined, { velocity: 0.82, staccato: true }],
  ['C5', 0.33, 4, undefined, { velocity: 0.82, staccato: true }],
  [['E2', 'B2', 'G4', 'B4'], 1, [5, 2, 1, 3], undefined, { velocity: 0.82, staccato: true }],
  [['G2', 'D3', 'E4'], 0.67, [5, 2, 2], undefined, { velocity: 0.82, staccato: true }],
  ['G4', 0.33, 4, undefined, { velocity: 0.82, staccato: true }],
  // Compás 55
  [['F2', 'C3', 'G4', 'B4'], 0.67, [5, 2, 1, 3], undefined, { velocity: 0.88, pedal: false, staccato: true }],
  ['Bb4', 0.33, 2, undefined, { velocity: 0.84, staccato: true }],
  [['Bb1', 'F2', 'D4', 'Bb4'], 2, [5, 2, 1, 5], undefined, { velocity: 0.84, pedal: true }],
  [['A1', 'E2', 'A4'], 0.67, [5, 2, 4], undefined, { velocity: 0.84, staccato: true }],
  ['G4', 0.33, 3, undefined, { velocity: 0.84, staccato: true }],
  // Compás 56
  [['E2', 'B2', 'E4'], 0.67, [5, 2, 1], undefined, { velocity: 0.84, pedal: false, staccato: true }],
  ['D4', 0.33, 3, undefined, { velocity: 0.8, staccato: true }],
  [['E2', 'B2', 'E4'], 2, [5, 2, 4], undefined, { velocity: 0.8, pedal: true }],
  [['E2', 'G2', 'D#4'], 1, [4, 2, 3], undefined, { velocity: 0.8, staccato: true }],
  // Compás 57
  [['E2', 'B2', 'E4'], 1.33, [5, 2, 4], undefined, { velocity: 0.86, pedal: false }],
  ['F#4', 0.67, 5, undefined, { velocity: 0.82, staccato: true }],
  [['F2', 'C3', 'G4'], 1.33, [5, 2, 2], undefined, { velocity: 0.82 }],
  ['D#4', 0.67, 1, undefined, { velocity: 0.82, staccato: true }],
  // Compás 58
  [['E2', 'B2', 'E4'], 0.67, [5, 2, 2], undefined, { velocity: 0.88, pedal: false, staccato: true }],
  ['F#4', 0.33, 3, undefined, { velocity: 0.84, staccato: true }],
  [['F2', 'C3', 'G4'], 0.67, [5, 2, 4], undefined, { velocity: 0.84, staccato: true }],
  ['C5', 0.33, 5, undefined, { velocity: 0.84, staccato: true }],
  [['E2', 'B2', 'G4', 'B4'], 1, [5, 2, 1, 3], undefined, { velocity: 0.84, staccato: true }],
  [['G2', 'D3', 'G4'], 0.67, [5, 2, 1], undefined, { velocity: 0.84, staccato: true }],
  ['B4', 0.33, 3, undefined, { velocity: 0.84, staccato: true }],
  // Compás 59
  [['C2', 'G2', 'G4', 'E5'], 1.33, [5, 2, 1, 5], undefined, { velocity: 0.9, pedal: true }],
  ['D#5', 0.67, 4, undefined, { velocity: 0.86, staccato: true }],
  [['B1', 'F#2', 'D#4', 'B4'], 1, [5, 2, 1, 5], undefined, { velocity: 0.86, staccato: true }],
  [['B1', 'A2', 'G4'], 1, [5, 1, 3], undefined, { velocity: 0.86, staccato: true }],
  // Compás 60
  [['E2', 'B2', 'E4'], 2, [5, 2, 1], undefined, { velocity: 0.84, pedal: true }],
  [['F2', 'C3', 'F4'], 1, [5, 2, 2], undefined, { velocity: 0.8, staccato: true }],
  [['E2', 'B2', 'E4'], 1, [5, 2, 1], undefined, { velocity: 0.8, staccato: true }],
  // Compás 61
  [['E2', 'B2', 'E4'], 1.33, [5, 2, 1], undefined, { velocity: 0.86, pedal: false }],
  ['F#4', 0.67, 2, undefined, { velocity: 0.82, staccato: true }],
  [['F2', 'C3', 'G4'], 1.33, [5, 2, 3], undefined, { velocity: 0.82 }],
  ['G#4', 0.67, 4, undefined, { velocity: 0.82, staccato: true }],
  // Compás 62
  [['A2', 'E3', 'C4', 'A4'], 1, [5, 2, 1, 5], undefined, { velocity: 0.9, pedal: false, staccato: true }],
  [['Bb2', 'F3', 'D4', 'Bb4'], 1, [5, 2, 1, 5], undefined, { velocity: 0.86, staccato: true }],
  [['B2', 'F#3', 'D#4', 'B4'], 1, [5, 2, 1, 5], undefined, { velocity: 0.86, staccato: true }],
  [['C3', 'G3', 'C5'], 1, [5, 2, 2], undefined, { velocity: 0.86, staccato: true }],
  // Compás 63
  [['B1', 'F#2', 'F#4', 'D#5'], 1, [5, 2, 1, 5], undefined, { velocity: 0.88, pedal: false, staccato: true }],
  [['A1', 'E2', 'B4'], 1, [5, 2, 3], undefined, { velocity: 0.84, staccato: true }],
  [['G1', 'D2', 'G4'], 1, [5, 2, 1], undefined, { velocity: 0.84, staccato: true }],
  [['F#1', 'C#2', 'F#4'], 1, [5, 2, 3], undefined, { velocity: 0.84, staccato: true }],
  // Compás 64
  [['E2', 'B2', 'E4'], 2, [5, 2, 2], undefined, { velocity: 0.84, pedal: true }],
  [['B1', 'A2', 'D#4'], 1, [5, 1, 1], undefined, { velocity: 0.8, staccato: true }],
  [['E2', 'B2', 'E4'], 1, [5, 2, 2], undefined, { velocity: 0.8, staccato: true }],
  // Compás 65
  [['E2', 'B2', 'E5'], 0.67, [5, 2, 5], "😼 Final", { velocity: 0.8, pedal: false, staccato: true }],
  ['D5', 0.33, 4, undefined, { velocity: 0.76, staccato: true }],
  [['G2', 'D3', 'B4'], 0.67, [5, 2, 2], undefined, { velocity: 0.76, staccato: true }],
  ['Bb4', 0.33, 1, undefined, { velocity: 0.76, staccato: true }],
  [['F2', 'C3', 'A4'], 0.67, [5, 2, 3], undefined, { velocity: 0.76, staccato: true }],
  ['G4', 0.33, 2, undefined, { velocity: 0.76, staccato: true }],
  [['E2', 'B2', 'E4'], 1, [5, 2, 1], undefined, { velocity: 0.76, staccato: true }],
  // Compás 66
  [['B1', 'F#2', 'D4'], 1, [5, 2, 3], undefined, { velocity: 0.76, pedal: false, staccato: true }],
  [['B1', 'A2', 'D#4'], 1, [5, 1, 4], undefined, { velocity: 0.72, staccato: true }],
  [['E2', 'B2', 'E4'], 2, [5, 2, 5], undefined, { velocity: 0.72, pedal: true }],
  // Compás 67
  [['E2', 'B2', 'E4'], 0.67, [5, 2, 5], undefined, { velocity: 0.74, pedal: false, staccato: true }],
  ['F#4', 0.33, 2, undefined, { velocity: 0.7, staccato: true }],
  [['F2', 'C3', 'G4'], 1, [5, 2, 3], undefined, { velocity: 0.7, staccato: true }],
  [['F#2', 'C#3', 'G#4'], 1, [5, 2, 4], undefined, { velocity: 0.7, staccato: true }],
  [['G2', 'D3', 'A4'], 1, [5, 2, 5], undefined, { velocity: 0.7, staccato: true }],
  // Compás 68
  [['Ab2', 'Eb3', 'Bb4'], 1, [5, 2, 2], undefined, { velocity: 0.78, pedal: false, staccato: true }],
  [['A2', 'E3', 'B4'], 1, [5, 2, 3], undefined, { velocity: 0.74, staccato: true }],
  [['Bb2', 'F3', 'C5'], 1, [5, 2, 4], undefined, { velocity: 0.74, staccato: true }],
  [['B2', 'F#3', 'D#5'], 1, [5, 2, 5], undefined, { velocity: 0.74, staccato: true }],
  // Compás 69
  [['E2', 'B2', 'E5'], 0.67, [5, 2, 2], undefined, { velocity: 0.76, pedal: false, staccato: true }],
  ['D#5', 0.33, 1, undefined, { velocity: 0.72, staccato: true }],
  [['G2', 'D3', 'B4'], 1, [5, 2, 3], undefined, { velocity: 0.72, staccato: true }],
  [['F2', 'C3', 'G4'], 1, [5, 2, 1], undefined, { velocity: 0.72, staccato: true }],
  [['E2', 'B2', 'E4'], 1, [5, 2, 3], undefined, { velocity: 0.72, staccato: true }],
  // Compás 70
  [['E2', 'B2', 'E4'], 1.33, [5, 2, 3], undefined, { velocity: 0.72, pedal: false, staccato: true }],
  ['F#4', 0.67, 4, undefined, { velocity: 0.68, staccato: true }],
  [['F2', 'C3', 'G4'], 2, [5, 2, 5], undefined, { velocity: 0.68, pedal: true }],
  // Compás 71
  [['B1', 'F#2', 'D#4'], 1, [5, 2, 3], undefined, { velocity: 0.7, pedal: false, staccato: true }],
  [['B1', 'A2', 'A4'], 1, [5, 1, 5], undefined, { velocity: 0.66, staccato: true }],
  [['B1', 'F#2', 'F#4'], 2, [5, 2, 3], undefined, { velocity: 0.66 }],
  // Compás 72
  [['E1', 'B1', 'E2', 'G4', 'B4', 'E5', 'F#5'], 4, [5, 2, 1, 1, 2, 4, 5], "🐾 ¡Miau!", { velocity: 0.84, pedal: true }],
];
