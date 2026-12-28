import type { SongStepInput } from '../../songbookHelper';

/**
 * Koji Kondo — Zelda's Lullaby (Ocarina of Time) en Sol mayor (3/4).
 * Forma completa (84 compases):
 *   Intro de arpa -> Tema A completo -> Tema B lírico -> Interludio de modulación a La mayor
 *   -> Reprisa orquestal -> Eco del Tema B -> Coda soñadora de arpa.
 */

export const ZELDA_LULLABY_EASY_BPM = 86;
export const ZELDA_LULLABY_BPM = 96;
export const ZELDA_LULLABY_HARD_BPM = 102;

export const ZELDA_LULLABY_EASY_ITEMS: SongStepInput[] = [
  // Compás 1
  ['B4', 1, 3, "🗡️ Arpa", { velocity: 0.48, pedal: false }],
  ['D5', 1, 5, undefined, { velocity: 0.44 }],
  ['G5', 1, 4, undefined, { velocity: 0.44 }],
  // Compás 2
  ['E5', 1, 2, undefined, { velocity: 0.48, pedal: false }],
  ['G5', 1, 4, undefined, { velocity: 0.44 }],
  ['B5', 1, 5, undefined, { velocity: 0.44 }],
  // Compás 3
  ['C5', 1, 1, undefined, { velocity: 0.48, pedal: false }],
  ['E5', 1, 3, undefined, { velocity: 0.44 }],
  ['G5', 1, 5, undefined, { velocity: 0.44 }],
  // Compás 4
  ['F#4', 1, 1, undefined, { velocity: 0.48, pedal: false }],
  ['A4', 1, 3, undefined, { velocity: 0.44 }],
  ['D5', 1, 5, undefined, { velocity: 0.44 }],
  // Compás 5
  ['B4', 1, 3, undefined, { velocity: 0.48, pedal: false }],
  ['D5', 1, 5, undefined, { velocity: 0.44 }],
  ['G5', 1, 4, undefined, { velocity: 0.44 }],
  // Compás 6
  ['G4', 1, 1, undefined, { velocity: 0.48, pedal: false }],
  ['B4', 1, 3, undefined, { velocity: 0.44 }],
  ['E5', 1, 5, undefined, { velocity: 0.44 }],
  // Compás 7
  ['E4', 1, 1, undefined, { velocity: 0.48, pedal: false }],
  ['A4', 1, 5, undefined, { velocity: 0.44 }],
  ['C5', 1, 3, undefined, { velocity: 0.44 }],
  // Compás 8
  ['F#4', 1, 2, undefined, { velocity: 0.48, pedal: false }],
  ['A4', 1, 4, undefined, { velocity: 0.44 }],
  ['D5', 1, 5, undefined, { velocity: 0.44 }],
  // Compás 9
  ['B4', 2, 3, "✨ Tema A", { velocity: 0.62, pedal: false }],
  ['D5', 1, 5, undefined, { velocity: 0.58 }],
  // Compás 10
  ['A4', 2, 1, undefined, { velocity: 0.62, pedal: false }],
  ['G4', 0.5, 3, undefined, { velocity: 0.58 }],
  ['A4', 0.5, 4, undefined, { velocity: 0.58 }],
  // Compás 11
  ['B4', 2, 5, undefined, { velocity: 0.62, pedal: false }],
  ['D5', 1, 3, undefined, { velocity: 0.58 }],
  // Compás 12
  ['A4', 3, 2, undefined, { velocity: 0.6, pedal: false }],
  // Compás 13
  ['B4', 2, 3, undefined, { velocity: 0.66, pedal: false }],
  ['D5', 1, 5, undefined, { velocity: 0.62 }],
  // Compás 14
  ['A5', 2, 4, undefined, { velocity: 0.7, pedal: false }],
  ['G5', 1, 3, undefined, { velocity: 0.66 }],
  // Compás 15
  ['D5', 2, 2, undefined, { velocity: 0.66, pedal: false }],
  ['C5', 0.5, 1, undefined, { velocity: 0.62 }],
  ['B4', 0.5, 3, undefined, { velocity: 0.62 }],
  // Compás 16
  ['A4', 3, 2, undefined, { velocity: 0.62, pedal: false }],
  // Compás 17
  ['B4', 2, 3, undefined, { velocity: 0.64, pedal: false }],
  ['D5', 1, 5, undefined, { velocity: 0.6 }],
  // Compás 18
  ['A4', 2, 1, undefined, { velocity: 0.62, pedal: false }],
  ['G4', 0.5, 3, undefined, { velocity: 0.58 }],
  ['A4', 0.5, 4, undefined, { velocity: 0.58 }],
  // Compás 19
  ['B4', 2, 5, undefined, { velocity: 0.66, pedal: false }],
  ['D5', 1, 3, undefined, { velocity: 0.62 }],
  // Compás 20
  ['A4', 3, 2, undefined, { velocity: 0.64, pedal: false }],
  // Compás 21
  ['C5', 2, 4, undefined, { velocity: 0.66, pedal: false }],
  ['B4', 1, 3, undefined, { velocity: 0.62 }],
  // Compás 22
  ['A4', 2, 2, undefined, { velocity: 0.62, pedal: false }],
  ['G4', 1, 1, undefined, { velocity: 0.58 }],
  // Compás 23
  ['B4', 1, 3, undefined, { velocity: 0.62, pedal: false }],
  ['A4', 1, 2, undefined, { velocity: 0.58 }],
  ['F#4', 1, 1, undefined, { velocity: 0.58 }],
  // Compás 24
  ['G4', 3, 2, undefined, { velocity: 0.58, pedal: false }],
  // Compás 25
  ['E5', 2, 5, "🌙 Tema B", { velocity: 0.66, pedal: false }],
  ['D5', 1, 4, undefined, { velocity: 0.62 }],
  // Compás 26
  ['C5', 2, 3, undefined, { velocity: 0.64, pedal: false }],
  ['B4', 1, 2, undefined, { velocity: 0.6 }],
  // Compás 27
  ['C5', 2, 3, undefined, { velocity: 0.66, pedal: false }],
  ['D5', 1, 4, undefined, { velocity: 0.62 }],
  // Compás 28
  ['A4', 3, 1, undefined, { velocity: 0.62, pedal: false }],
  // Compás 29
  ['G5', 2, 5, undefined, { velocity: 0.72, pedal: false }],
  ['F#5', 1, 4, undefined, { velocity: 0.68 }],
  // Compás 30
  ['E5', 2, 3, undefined, { velocity: 0.7, pedal: false }],
  ['D5', 1, 2, undefined, { velocity: 0.66 }],
  // Compás 31
  ['D#5', 2, 3, undefined, { velocity: 0.74, pedal: false }],
  ['E5', 1, 4, undefined, { velocity: 0.7 }],
  // Compás 32
  ['F#5', 3, 5, undefined, { velocity: 0.76, pedal: false }],
  // Compás 33
  ['G5', 2, 2, undefined, { velocity: 0.78, pedal: false }],
  ['A5', 1, 3, undefined, { velocity: 0.74 }],
  // Compás 34
  ['B5', 2, 4, undefined, { velocity: 0.8, pedal: false }],
  ['A5', 1, 3, undefined, { velocity: 0.76 }],
  // Compás 35
  ['G5', 2, 2, undefined, { velocity: 0.76, pedal: false }],
  ['F#5', 1, 1, undefined, { velocity: 0.72 }],
  // Compás 36
  ['E5', 2, 3, undefined, { velocity: 0.72, pedal: false }],
  ['D5', 1, 2, undefined, { velocity: 0.68 }],
  // Compás 37
  ['E5', 1, 3, undefined, { velocity: 0.68, pedal: false }],
  ['D5', 1, 2, undefined, { velocity: 0.64 }],
  ['C5', 1, 1, undefined, { velocity: 0.64 }],
  // Compás 38
  ['B4', 2, 3, undefined, { velocity: 0.66, pedal: false }],
  ['A4', 1, 2, undefined, { velocity: 0.62 }],
  // Compás 39
  ['C5', 1, 4, undefined, { velocity: 0.7, pedal: false }],
  ['D5', 1, 5, undefined, { velocity: 0.66 }],
  ['F#5', 1, 3, undefined, { velocity: 0.66 }],
  // Compás 40
  ['D5', 3, 1, undefined, { velocity: 0.72, pedal: false }],
  // Compás 41
  ['B4', 1, 3, "🧚 Modulación", { velocity: 0.66, pedal: false }],
  ['D5', 1, 5, undefined, { velocity: 0.62 }],
  ['G5', 1, 4, undefined, { velocity: 0.62 }],
  // Compás 42
  ['E5', 1, 2, undefined, { velocity: 0.66, pedal: false }],
  ['G5', 1, 4, undefined, { velocity: 0.62 }],
  ['C6', 1, 5, undefined, { velocity: 0.62 }],
  // Compás 43
  ['C#5', 1, 1, undefined, { velocity: 0.66, pedal: false }],
  ['E5', 1, 3, undefined, { velocity: 0.62 }],
  ['A5', 1, 5, undefined, { velocity: 0.62 }],
  // Compás 44
  ['G#4', 1, 1, undefined, { velocity: 0.66, pedal: false }],
  ['B4', 1, 3, undefined, { velocity: 0.62 }],
  ['E5', 1, 5, undefined, { velocity: 0.62 }],
  // Compás 45
  ['F#4', 1, 1, undefined, { velocity: 0.66, pedal: false }],
  ['A4', 1, 3, undefined, { velocity: 0.62 }],
  ['D5', 1, 5, undefined, { velocity: 0.62 }],
  // Compás 46
  ['G#4', 1, 1, undefined, { velocity: 0.66, pedal: false }],
  ['B4', 1, 3, undefined, { velocity: 0.62 }],
  ['E5', 1, 5, undefined, { velocity: 0.62 }],
  // Compás 47
  ['B4', 1, 1, undefined, { velocity: 0.66, pedal: false }],
  ['D5', 1, 3, undefined, { velocity: 0.62 }],
  ['G#5', 1, 5, undefined, { velocity: 0.62 }],
  // Compás 48
  ['E5', 1, 3, undefined, { velocity: 0.66, pedal: false }],
  ['G#5', 1, 5, undefined, { velocity: 0.62 }],
  ['B5', 1, 3, undefined, { velocity: 0.62 }],
  // Compás 49
  ['C#5', 2, 1, "👑 Orquestal", { velocity: 0.82, pedal: false }],
  ['E5', 1, 3, undefined, { velocity: 0.78 }],
  // Compás 50
  ['B4', 2, 2, undefined, { velocity: 0.8, pedal: false }],
  ['A4', 0.5, 1, undefined, { velocity: 0.76 }],
  ['B4', 0.5, 2, undefined, { velocity: 0.76 }],
  // Compás 51
  ['C#5', 2, 3, undefined, { velocity: 0.84, pedal: false }],
  ['E5', 1, 5, undefined, { velocity: 0.8 }],
  // Compás 52
  ['B4', 3, 1, undefined, { velocity: 0.8, pedal: false }],
  // Compás 53
  ['C#5', 2, 2, undefined, { velocity: 0.86, pedal: false }],
  ['E5', 1, 4, undefined, { velocity: 0.82 }],
  // Compás 54
  ['B5', 2, 5, undefined, { velocity: 0.92, pedal: false }],
  ['A5', 1, 4, undefined, { velocity: 0.88 }],
  // Compás 55
  ['E5', 2, 1, undefined, { velocity: 0.86, pedal: false }],
  ['D5', 0.5, 3, undefined, { velocity: 0.82 }],
  ['C#5', 0.5, 2, undefined, { velocity: 0.82 }],
  // Compás 56
  ['B4', 3, 1, undefined, { velocity: 0.82, pedal: false }],
  // Compás 57
  ['D5', 2, 3, undefined, { velocity: 0.78, pedal: false }],
  ['C5', 1, 2, undefined, { velocity: 0.74 }],
  // Compás 58
  ['B4', 2, 1, undefined, { velocity: 0.76, pedal: false }],
  ['D5', 1, 3, undefined, { velocity: 0.72 }],
  // Compás 59
  ['A5', 2, 5, undefined, { velocity: 0.82, pedal: false }],
  ['G5', 1, 4, undefined, { velocity: 0.78 }],
  // Compás 60
  ['D5', 2, 1, undefined, { velocity: 0.76, pedal: false }],
  ['B4', 1, 3, undefined, { velocity: 0.72 }],
  // Compás 61
  ['C5', 2, 4, undefined, { velocity: 0.72, pedal: false }],
  ['B4', 1, 3, undefined, { velocity: 0.68 }],
  // Compás 62
  ['A4', 2, 2, undefined, { velocity: 0.68, pedal: false }],
  ['G4', 1, 1, undefined, { velocity: 0.64 }],
  // Compás 63
  ['B4', 1, 3, undefined, { velocity: 0.64, pedal: false }],
  ['A4', 1, 2, undefined, { velocity: 0.6 }],
  ['F#4', 1, 1, undefined, { velocity: 0.6 }],
  // Compás 64
  ['G4', 3, 2, undefined, { velocity: 0.6, pedal: false }],
  // Compás 65
  ['E5', 2, 5, "💫 Eco", { velocity: 0.58, pedal: false }],
  ['D5', 1, 4, undefined, { velocity: 0.54 }],
  // Compás 66
  ['C5', 2, 3, undefined, { velocity: 0.54, pedal: false }],
  ['B4', 1, 2, undefined, { velocity: 0.5 }],
  // Compás 67
  ['B4', 2, 2, undefined, { velocity: 0.56, pedal: false }],
  ['D5', 1, 4, undefined, { velocity: 0.52 }],
  // Compás 68
  ['A4', 3, 1, undefined, { velocity: 0.52, pedal: false }],
  // Compás 69
  ['B4', 2, 2, undefined, { velocity: 0.56, pedal: false }],
  ['D5', 1, 4, undefined, { velocity: 0.52 }],
  // Compás 70
  ['A5', 2, 5, undefined, { velocity: 0.6, pedal: false }],
  ['G5', 1, 4, undefined, { velocity: 0.56 }],
  // Compás 71
  ['D5', 2, 1, undefined, { velocity: 0.54, pedal: false }],
  ['C5', 0.5, 3, undefined, { velocity: 0.5 }],
  ['B4', 0.5, 2, undefined, { velocity: 0.5 }],
  // Compás 72
  ['A4', 3, 1, undefined, { velocity: 0.5, pedal: false }],
  // Compás 73
  ['E5', 2, 5, undefined, { velocity: 0.52, pedal: false }],
  ['D5', 1, 4, undefined, { velocity: 0.48 }],
  // Compás 74
  ['B4', 2, 2, undefined, { velocity: 0.48, pedal: false }],
  ['A4', 1, 1, undefined, { velocity: 0.44 }],
  // Compás 75
  ['A4', 2, 1, undefined, { velocity: 0.44, pedal: false }],
  ['F#4', 1, 3, undefined, { velocity: 0.4 }],
  // Compás 76
  ['G4', 3, 4, undefined, { velocity: 0.42, pedal: false }],
  // Compás 77
  ['G4', 1, 4, "🌌 Sueño", { velocity: 0.38, pedal: false }],
  ['B4', 1, 5, undefined, { velocity: 0.34 }],
  ['D5', 1, 3, undefined, { velocity: 0.34 }],
  // Compás 78
  ['E4', 1, 1, undefined, { velocity: 0.38, pedal: false }],
  ['G4', 1, 3, undefined, { velocity: 0.34 }],
  ['B4', 1, 5, undefined, { velocity: 0.34 }],
  // Compás 79
  ['B4', 1, 5, undefined, { velocity: 0.38, pedal: false }],
  ['D5', 1, 3, undefined, { velocity: 0.34 }],
  ['F#5', 1, 5, undefined, { velocity: 0.34 }],
  // Compás 80
  ['G4', 1, 1, undefined, { velocity: 0.38, pedal: false }],
  ['B4', 1, 3, undefined, { velocity: 0.34 }],
  ['D5', 1, 5, undefined, { velocity: 0.34 }],
  // Compás 81
  ['B4', 1, 3, undefined, { velocity: 0.38, pedal: false }],
  ['D5', 1, 5, undefined, { velocity: 0.34 }],
  ['G5', 1, 4, undefined, { velocity: 0.34 }],
  // Compás 82
  ['A4', 1, 1, undefined, { velocity: 0.38, pedal: false }],
  ['D5', 1, 5, undefined, { velocity: 0.34 }],
  ['F#5', 1, 3, undefined, { velocity: 0.34 }],
  // Compás 83
  ['B4', 1, 2, undefined, { velocity: 0.38, pedal: false }],
  ['D5', 1, 4, undefined, { velocity: 0.34 }],
  ['G5', 1, 5, undefined, { velocity: 0.34 }],
  // Compás 84
  ['G4', 3, 1, "✨", { velocity: 0.3, pedal: true }],
];

export const ZELDA_LULLABY_MEDIUM_ITEMS: SongStepInput[] = [
  // Compás 1
  [['G2', 'B4'], 0.5, [5, 3], "🗡️ Arpa", { velocity: 0.5, pedal: true }],
  ['D5', 0.5, 5, undefined, { velocity: 0.46 }],
  [['D3', 'G5'], 1, [1, 4], undefined, { velocity: 0.46 }],
  ['D5', 0.5, 1, undefined, { velocity: 0.46 }],
  ['B4', 0.5, 3, undefined, { velocity: 0.46 }],
  // Compás 2
  [['C3', 'E5'], 0.5, [2, 5], undefined, { velocity: 0.5, pedal: true }],
  ['G5', 0.5, 3, undefined, { velocity: 0.46 }],
  [['G3', 'B5'], 1, [3, 5], undefined, { velocity: 0.46 }],
  ['G5', 0.5, 3, undefined, { velocity: 0.46 }],
  ['E5', 0.5, 1, undefined, { velocity: 0.46 }],
  // Compás 3
  [['A2', 'C5'], 0.5, [5, 3], undefined, { velocity: 0.5, pedal: true }],
  ['E5', 0.5, 5, undefined, { velocity: 0.46 }],
  [['E3', 'G5'], 1, [1, 3], undefined, { velocity: 0.46 }],
  ['E5', 0.5, 1, undefined, { velocity: 0.46 }],
  ['C5', 0.5, 3, undefined, { velocity: 0.46 }],
  // Compás 4
  [['D2', 'F#4'], 0.5, [5, 2], undefined, { velocity: 0.5, pedal: true }],
  ['A4', 0.5, 4, undefined, { velocity: 0.46 }],
  [['A2', 'D5'], 1, [1, 5], undefined, { velocity: 0.46 }],
  ['A4', 0.5, 1, undefined, { velocity: 0.46 }],
  ['F#4', 0.5, 3, undefined, { velocity: 0.46 }],
  // Compás 5
  [['G2', 'B4'], 0.5, [2, 5], undefined, { velocity: 0.5, pedal: true }],
  ['D5', 0.5, 3, undefined, { velocity: 0.46 }],
  [['D3', 'G5'], 1, [3, 5], undefined, { velocity: 0.46 }],
  ['D5', 0.5, 1, undefined, { velocity: 0.46 }],
  ['B4', 0.5, 3, undefined, { velocity: 0.46 }],
  // Compás 6
  [['E2', 'G4'], 0.5, [5, 1], undefined, { velocity: 0.5, pedal: true }],
  ['B4', 0.5, 3, undefined, { velocity: 0.46 }],
  [['B2', 'E5'], 1, [1, 5], undefined, { velocity: 0.46 }],
  ['B4', 0.5, 1, undefined, { velocity: 0.46 }],
  ['G4', 0.5, 3, undefined, { velocity: 0.46 }],
  // Compás 7
  [['C3', 'E4'], 0.5, [3, 1], undefined, { velocity: 0.5, pedal: true }],
  ['A4', 0.5, 5, undefined, { velocity: 0.46 }],
  [['G3', 'C5'], 1, [1, 3], undefined, { velocity: 0.46 }],
  ['A4', 0.5, 1, undefined, { velocity: 0.46 }],
  ['E4', 0.5, 2, undefined, { velocity: 0.46 }],
  // Compás 8
  [['D2', 'F#4'], 0.5, [5, 3], undefined, { velocity: 0.5, pedal: true }],
  ['A4', 0.5, 5, undefined, { velocity: 0.46 }],
  [['A2', 'D5'], 1, [1, 4], undefined, { velocity: 0.46 }],
  ['A4', 0.5, 1, undefined, { velocity: 0.46 }],
  ['F#4', 0.5, 3, undefined, { velocity: 0.46 }],
  // Compás 9
  [['G2', 'D3', 'B4'], 2, [5, 2, 5], "✨ Tema A", { velocity: 0.62, pedal: true }],
  [['B2', 'G3', 'D5'], 1, [5, 1, 3], undefined, { velocity: 0.58 }],
  // Compás 10
  [['D2', 'A2', 'A4'], 2, [5, 2, 2], undefined, { velocity: 0.62, pedal: true }],
  [['F#2', 'D3', 'G4'], 0.5, [5, 1, 1], undefined, { velocity: 0.58 }],
  ['A4', 0.5, 2, undefined, { velocity: 0.58 }],
  // Compás 11
  [['G2', 'D3', 'B4'], 2, [5, 2, 3], undefined, { velocity: 0.62, pedal: true }],
  [['B2', 'G3', 'D5'], 1, [5, 1, 5], undefined, { velocity: 0.58 }],
  // Compás 12
  [['D2', 'A2', 'A4'], 3, [5, 2, 1], undefined, { velocity: 0.6, pedal: true }],
  // Compás 13
  [['G2', 'D3', 'B4'], 2, [5, 2, 2], undefined, { velocity: 0.66, pedal: true }],
  [['B2', 'G3', 'D5'], 1, [5, 1, 4], undefined, { velocity: 0.62 }],
  // Compás 14
  [['C3', 'G3', 'A5'], 2, [5, 2, 5], undefined, { velocity: 0.7, pedal: true }],
  [['E3', 'G3', 'G5'], 1, [4, 2, 4], undefined, { velocity: 0.66 }],
  // Compás 15
  [['G2', 'D3', 'D5'], 2, [5, 2, 1], undefined, { velocity: 0.66, pedal: true }],
  [['B2', 'G3', 'C5'], 0.5, [5, 1, 3], undefined, { velocity: 0.62 }],
  ['B4', 0.5, 2, undefined, { velocity: 0.62 }],
  // Compás 16
  [['D2', 'A2', 'A4'], 3, [5, 2, 1], undefined, { velocity: 0.62, pedal: true }],
  // Compás 17
  [['G2', 'D3', 'B4'], 2, [5, 2, 2], undefined, { velocity: 0.64, pedal: true }],
  [['B2', 'G3', 'D5'], 1, [5, 1, 4], undefined, { velocity: 0.6 }],
  // Compás 18
  [['D2', 'A2', 'A4'], 2, [5, 2, 1], undefined, { velocity: 0.62, pedal: true }],
  [['F#2', 'D3', 'G4'], 0.5, [5, 1, 3], undefined, { velocity: 0.58 }],
  ['A4', 0.5, 4, undefined, { velocity: 0.58 }],
  // Compás 19
  [['E2', 'B2', 'B4'], 2, [5, 2, 5], undefined, { velocity: 0.66, pedal: true }],
  [['G2', 'E3', 'D5'], 1, [5, 1, 3], undefined, { velocity: 0.62 }],
  // Compás 20
  [['B1', 'F#2', 'A4'], 3, [5, 2, 2], undefined, { velocity: 0.64, pedal: false }],
  // Compás 21
  [['C3', 'G3', 'C5'], 2, [5, 2, 4], undefined, { velocity: 0.66, pedal: true }],
  [['E3', 'G3', 'B4'], 1, [4, 2, 3], undefined, { velocity: 0.62 }],
  // Compás 22
  [['G2', 'D3', 'A4'], 2, [5, 2, 2], undefined, { velocity: 0.62, pedal: true }],
  [['D3', 'F#3', 'G4'], 1, [5, 2, 1], undefined, { velocity: 0.58 }],
  // Compás 23
  [['A2', 'E3', 'B4'], 1, [5, 2, 3], undefined, { velocity: 0.62, pedal: false }],
  [['D2', 'A2', 'A4'], 1, [5, 2, 2], undefined, { velocity: 0.58 }],
  [['D2', 'F#2', 'F#4'], 1, [5, 2, 1], undefined, { velocity: 0.58 }],
  // Compás 24
  [['G1', 'D2', 'G4'], 3, [5, 2, 2], undefined, { velocity: 0.58, pedal: true }],
  // Compás 25
  [['E2', 'B2', 'E5'], 2, [5, 2, 5], "🌙 Tema B", { velocity: 0.66, pedal: true }],
  [['B2', 'G3', 'D5'], 1, [5, 1, 4], undefined, { velocity: 0.62 }],
  // Compás 26
  [['C3', 'G3', 'C5'], 2, [5, 2, 3], undefined, { velocity: 0.64, pedal: true }],
  [['G3', 'B4'], 1, [1, 2], undefined, { velocity: 0.6 }],
  // Compás 27
  [['A2', 'E3', 'C5'], 2, [5, 2, 3], undefined, { velocity: 0.66, pedal: true }],
  [['E3', 'D5'], 1, [1, 4], undefined, { velocity: 0.62 }],
  // Compás 28
  [['D2', 'A2', 'A4'], 3, [5, 2, 1], undefined, { velocity: 0.62, pedal: true }],
  // Compás 29
  [['E2', 'B2', 'G5'], 2, [5, 2, 5], undefined, { velocity: 0.72, pedal: true }],
  [['G2', 'E3', 'F#5'], 1, [5, 1, 4], undefined, { velocity: 0.68 }],
  // Compás 30
  [['C3', 'G3', 'E5'], 2, [5, 2, 3], undefined, { velocity: 0.7, pedal: true }],
  [['E3', 'C4', 'D5'], 1, [5, 1, 2], undefined, { velocity: 0.66, hands: ['left', 'left', 'right'] }],
  // Compás 31
  [['B1', 'F#2', 'D#5'], 2, [5, 2, 3], undefined, { velocity: 0.74, pedal: false }],
  [['F#2', 'B2', 'E5'], 1, [5, 2, 4], undefined, { velocity: 0.7 }],
  // Compás 32
  [['B1', 'F#2', 'F#5'], 3, [5, 2, 5], undefined, { velocity: 0.76, pedal: false }],
  // Compás 33
  [['C3', 'G3', 'G5'], 2, [5, 2, 2], undefined, { velocity: 0.78, pedal: true }],
  [['E3', 'G3', 'A5'], 1, [4, 2, 3], undefined, { velocity: 0.74 }],
  // Compás 34
  [['G2', 'D3', 'B5'], 2, [5, 2, 4], undefined, { velocity: 0.8, pedal: true }],
  [['D3', 'B3', 'A5'], 1, [5, 1, 3], undefined, { velocity: 0.76, hands: ['left', 'left', 'right'] }],
  // Compás 35
  [['A2', 'E3', 'G5'], 2, [5, 2, 2], undefined, { velocity: 0.76, pedal: true }],
  [['C3', 'A3', 'F#5'], 1, [5, 1, 1], undefined, { velocity: 0.72, hands: ['left', 'left', 'right'] }],
  // Compás 36
  [['D2', 'A2', 'E5'], 2, [5, 2, 3], undefined, { velocity: 0.72, pedal: true }],
  [['F#2', 'D3', 'D5'], 1, [5, 1, 2], undefined, { velocity: 0.68 }],
  // Compás 37
  [['C3', 'G3', 'E5'], 1, [5, 2, 3], undefined, { velocity: 0.68, pedal: false }],
  [['G2', 'D3', 'D5'], 1, [5, 2, 2], undefined, { velocity: 0.64 }],
  [['A2', 'E3', 'C5'], 1, [5, 2, 1], undefined, { velocity: 0.64 }],
  // Compás 38
  [['D2', 'A2', 'B4'], 2, [5, 2, 3], undefined, { velocity: 0.66, pedal: true }],
  [['F#2', 'D3', 'A4'], 1, [5, 1, 2], undefined, { velocity: 0.62 }],
  // Compás 39
  [['A2', 'E3', 'C5'], 1, [5, 2, 4], undefined, { velocity: 0.7, pedal: false }],
  [['D2', 'A2', 'D5'], 1, [5, 2, 5], undefined, { velocity: 0.66 }],
  [['D2', 'F#2', 'F#5'], 1, [5, 2, 3], undefined, { velocity: 0.66 }],
  // Compás 40
  [['D2', 'A2', 'D5'], 3, [5, 2, 1], undefined, { velocity: 0.72, pedal: true }],
  // Compás 41
  [['G2', 'B4'], 0.5, [1, 3], "🧚 Modulación", { velocity: 0.68, pedal: true }],
  ['D5', 0.5, 5, undefined, { velocity: 0.64 }],
  [['D3', 'G5'], 1, [2, 4], undefined, { velocity: 0.64 }],
  ['D5', 1, 1, undefined, { velocity: 0.64 }],
  // Compás 42
  [['C3', 'E5'], 0.5, [3, 2], undefined, { velocity: 0.68, pedal: true }],
  ['G5', 0.5, 4, undefined, { velocity: 0.64 }],
  [['G3', 'C6'], 1, [1, 5], undefined, { velocity: 0.64 }],
  ['G5', 1, 1, undefined, { velocity: 0.64 }],
  // Compás 43
  [['A2', 'C#5'], 0.5, [5, 2], undefined, { velocity: 0.68, pedal: false }],
  ['E5', 0.5, 4, undefined, { velocity: 0.64 }],
  [['E3', 'A5'], 1, [1, 5], undefined, { velocity: 0.64 }],
  ['E5', 1, 1, undefined, { velocity: 0.64 }],
  // Compás 44
  [['E2', 'G#4'], 0.5, [5, 3], undefined, { velocity: 0.68, pedal: false }],
  ['B4', 0.5, 5, undefined, { velocity: 0.64 }],
  [['B2', 'E5'], 1, [1, 4], undefined, { velocity: 0.64 }],
  ['B4', 1, 1, undefined, { velocity: 0.64 }],
  // Compás 45
  [['D2', 'F#4'], 0.5, [5, 2], undefined, { velocity: 0.68, pedal: true }],
  ['A4', 0.5, 4, undefined, { velocity: 0.64 }],
  [['A2', 'D5'], 1, [1, 5], undefined, { velocity: 0.64 }],
  ['A4', 1, 1, undefined, { velocity: 0.64 }],
  // Compás 46
  [['E2', 'G#4'], 0.5, [5, 3], undefined, { velocity: 0.68, pedal: true }],
  ['B4', 0.5, 5, undefined, { velocity: 0.64 }],
  [['B2', 'E5'], 1, [1, 4], undefined, { velocity: 0.64 }],
  ['B4', 1, 1, undefined, { velocity: 0.64 }],
  // Compás 47
  [['E2', 'B4'], 0.5, [5, 1], undefined, { velocity: 0.68, pedal: false }],
  ['D5', 0.5, 3, undefined, { velocity: 0.64 }],
  [['G#2', 'G#5'], 1, [3, 5], undefined, { velocity: 0.64 }],
  ['D5', 1, 1, undefined, { velocity: 0.64 }],
  // Compás 48
  [['E2', 'E5'], 0.5, [5, 2], undefined, { velocity: 0.68, pedal: false }],
  ['G#5', 0.5, 4, undefined, { velocity: 0.64 }],
  [['B2', 'B5'], 1, [1, 5], undefined, { velocity: 0.64 }],
  ['G#5', 1, 3, undefined, { velocity: 0.64 }],
  // Compás 49
  [['A1', 'E2', 'C#5'], 2, [5, 2, 2], "👑 Orquestal", { velocity: 0.82, pedal: true }],
  [['C#3', 'A3', 'E5'], 1, [5, 1, 4], undefined, { velocity: 0.78, hands: ['left', 'left', 'right'] }],
  // Compás 50
  [['E2', 'B2', 'B4'], 2, [5, 2, 1], undefined, { velocity: 0.8, pedal: true }],
  [['G#2', 'E3', 'A4'], 0.5, [5, 1, 3], undefined, { velocity: 0.76 }],
  ['B4', 0.5, 4, undefined, { velocity: 0.76 }],
  // Compás 51
  [['A1', 'E2', 'C#5'], 2, [5, 2, 5], undefined, { velocity: 0.84, pedal: true }],
  [['C#3', 'A3', 'E5'], 1, [5, 1, 3], undefined, { velocity: 0.8, hands: ['left', 'left', 'right'] }],
  // Compás 52
  [['E2', 'B2', 'B4'], 3, [5, 2, 2], undefined, { velocity: 0.8, pedal: true }],
  // Compás 53
  [['A1', 'E2', 'C#5'], 2, [5, 2, 3], undefined, { velocity: 0.86, pedal: true }],
  [['C#3', 'A3', 'E5'], 1, [5, 1, 5], undefined, { velocity: 0.82, hands: ['left', 'left', 'right'] }],
  // Compás 54
  [['D2', 'A2', 'B5'], 2, [5, 2, 4], undefined, { velocity: 0.92, pedal: true }],
  [['F#2', 'D3', 'A5'], 1, [5, 1, 3], undefined, { velocity: 0.88 }],
  // Compás 55
  [['A2', 'E3', 'E5'], 2, [5, 2, 2], undefined, { velocity: 0.86, pedal: true }],
  [['C#3', 'A3', 'D5'], 0.5, [5, 1, 1], undefined, { velocity: 0.82, hands: ['left', 'left', 'right'] }],
  ['C#5', 0.5, 3, undefined, { velocity: 0.82 }],
  // Compás 56
  [['E2', 'B2', 'B4'], 3, [5, 2, 2], undefined, { velocity: 0.82, pedal: true }],
  // Compás 57
  [['D2', 'A2', 'D5'], 2, [5, 2, 4], undefined, { velocity: 0.78, pedal: false }],
  [['F#2', 'D3', 'C5'], 1, [5, 1, 3], undefined, { velocity: 0.74 }],
  // Compás 58
  [['G2', 'D3', 'B4'], 2, [5, 2, 2], undefined, { velocity: 0.76, pedal: true }],
  [['B2', 'G3', 'D5'], 1, [5, 1, 4], undefined, { velocity: 0.72 }],
  // Compás 59
  [['C3', 'G3', 'A5'], 2, [5, 2, 5], undefined, { velocity: 0.82, pedal: true }],
  [['E3', 'G3', 'G5'], 1, [4, 2, 4], undefined, { velocity: 0.78 }],
  // Compás 60
  [['G2', 'D3', 'D5'], 2, [5, 2, 1], undefined, { velocity: 0.76, pedal: true }],
  [['B2', 'G3', 'B4'], 1, [5, 1, 3], undefined, { velocity: 0.72 }],
  // Compás 61
  [['C3', 'G3', 'C5'], 2, [5, 2, 4], undefined, { velocity: 0.72, pedal: true }],
  [['E3', 'G3', 'B4'], 1, [4, 2, 3], undefined, { velocity: 0.68 }],
  // Compás 62
  [['G2', 'D3', 'A4'], 2, [5, 2, 2], undefined, { velocity: 0.68, pedal: true }],
  [['D3', 'F#3', 'G4'], 1, [5, 2, 1], undefined, { velocity: 0.64 }],
  // Compás 63
  [['A2', 'E3', 'B4'], 1, [5, 2, 3], undefined, { velocity: 0.64, pedal: false }],
  [['D2', 'A2', 'A4'], 1, [5, 2, 2], undefined, { velocity: 0.6 }],
  [['D2', 'F#2', 'F#4'], 1, [5, 2, 1], undefined, { velocity: 0.6 }],
  // Compás 64
  [['G1', 'D2', 'G4'], 3, [5, 2, 2], undefined, { velocity: 0.6, pedal: true }],
  // Compás 65
  [['E2', 'B2', 'E5'], 2, [5, 2, 5], "💫 Eco", { velocity: 0.58, pedal: true }],
  [['G2', 'E3', 'D5'], 1, [5, 1, 4], undefined, { velocity: 0.54 }],
  // Compás 66
  [['C3', 'G3', 'C5'], 2, [5, 2, 3], undefined, { velocity: 0.54, pedal: true }],
  [['E3', 'G3', 'B4'], 1, [4, 2, 2], undefined, { velocity: 0.5 }],
  // Compás 67
  [['G2', 'D3', 'B4'], 2, [5, 2, 2], undefined, { velocity: 0.56, pedal: true }],
  [['B2', 'G3', 'D5'], 1, [5, 1, 4], undefined, { velocity: 0.52 }],
  // Compás 68
  [['D2', 'A2', 'A4'], 3, [5, 2, 1], undefined, { velocity: 0.52, pedal: true }],
  // Compás 69
  [['G2', 'D3', 'B4'], 2, [5, 2, 2], undefined, { velocity: 0.56, pedal: true }],
  [['B2', 'G3', 'D5'], 1, [5, 1, 4], undefined, { velocity: 0.52 }],
  // Compás 70
  [['C3', 'G3', 'A5'], 2, [5, 2, 5], undefined, { velocity: 0.6, pedal: true }],
  [['E3', 'G3', 'G5'], 1, [4, 2, 4], undefined, { velocity: 0.56 }],
  // Compás 71
  [['G2', 'D3', 'D5'], 2, [5, 2, 1], undefined, { velocity: 0.54, pedal: true }],
  [['B2', 'G3', 'C5'], 0.5, [5, 1, 3], undefined, { velocity: 0.5 }],
  ['B4', 0.5, 2, undefined, { velocity: 0.5 }],
  // Compás 72
  [['D2', 'A2', 'A4'], 3, [5, 2, 1], undefined, { velocity: 0.5, pedal: true }],
  // Compás 73
  [['C3', 'G3', 'E5'], 2, [5, 2, 5], undefined, { velocity: 0.52, pedal: true }],
  [['E3', 'G3', 'D5'], 1, [4, 2, 4], undefined, { velocity: 0.48 }],
  // Compás 74
  [['G2', 'D3', 'B4'], 2, [5, 2, 2], undefined, { velocity: 0.48, pedal: true }],
  [['B2', 'G3', 'A4'], 1, [5, 1, 1], undefined, { velocity: 0.44 }],
  // Compás 75
  [['D2', 'A2', 'A4'], 2, [5, 2, 1], undefined, { velocity: 0.44, pedal: false }],
  [['D2', 'F#2', 'F#4'], 1, [5, 2, 3], undefined, { velocity: 0.4 }],
  // Compás 76
  [['G2', 'D3', 'G4'], 3, [5, 2, 4], undefined, { velocity: 0.42, pedal: true }],
  // Compás 77
  [['G2', 'G4'], 1, [5, 4], "🌌 Sueño", { velocity: 0.38, pedal: true }],
  [['D3', 'B4'], 1, [1, 5], undefined, { velocity: 0.34 }],
  ['D5', 1, 3, undefined, { velocity: 0.34 }],
  // Compás 78
  [['C3', 'E4'], 1, [2, 1], undefined, { velocity: 0.38, pedal: true }],
  [['G3', 'G4'], 1, [3, 3], undefined, { velocity: 0.34 }],
  ['B4', 1, 5, undefined, { velocity: 0.34 }],
  // Compás 79
  [['G2', 'B4'], 1, [5, 5], undefined, { velocity: 0.38, pedal: true }],
  [['D3', 'D5'], 1, [1, 3], undefined, { velocity: 0.34 }],
  ['F#5', 1, 5, undefined, { velocity: 0.34 }],
  // Compás 80
  [['C3', 'G4'], 1, [2, 1], undefined, { velocity: 0.38, pedal: true }],
  [['G3', 'B4'], 1, [3, 3], undefined, { velocity: 0.34 }],
  ['D5', 1, 5, undefined, { velocity: 0.34 }],
  // Compás 81
  [['G2', 'B4'], 1, [5, 3], undefined, { velocity: 0.38, pedal: true }],
  [['D3', 'D5'], 1, [1, 5], undefined, { velocity: 0.34 }],
  ['G5', 1, 4, undefined, { velocity: 0.34 }],
  // Compás 82
  [['D2', 'A4'], 1, [5, 1], undefined, { velocity: 0.38, pedal: true }],
  [['A2', 'D5'], 1, [1, 5], undefined, { velocity: 0.34 }],
  ['F#5', 1, 3, undefined, { velocity: 0.34 }],
  // Compás 83
  [['G2', 'B5'], 1, [2, 5], undefined, { velocity: 0.38, pedal: true }],
  [['D3', 'D6'], 1, [3, 3], undefined, { velocity: 0.34 }],
  ['G6', 1, 5, undefined, { velocity: 0.34 }],
  // Compás 84
  [['G2', 'D3', 'B4', 'G5'], 3, [5, 2, 1, 5], "✨", { velocity: 0.3, pedal: true }],
];

export const ZELDA_LULLABY_HARD_ITEMS: SongStepInput[] = [
  // Compás 1
  [['G2', 'B4'], 0.5, [5, 3], "🗡️ Arpa", { velocity: 0.5, pedal: true }],
  ['D5', 0.5, 5, undefined, { velocity: 0.46 }],
  [['D3', 'G5'], 1, [1, 4], undefined, { velocity: 0.46 }],
  ['D5', 0.5, 1, undefined, { velocity: 0.46 }],
  ['B4', 0.5, 3, undefined, { velocity: 0.46 }],
  // Compás 2
  [['C3', 'E5'], 0.5, [2, 5], undefined, { velocity: 0.5, pedal: true }],
  ['G5', 0.5, 3, undefined, { velocity: 0.46 }],
  [['G3', 'B5'], 1, [3, 5], undefined, { velocity: 0.46 }],
  ['G5', 0.5, 3, undefined, { velocity: 0.46 }],
  ['E5', 0.5, 1, undefined, { velocity: 0.46 }],
  // Compás 3
  [['A2', 'C5'], 0.5, [5, 3], undefined, { velocity: 0.5, pedal: true }],
  ['E5', 0.5, 5, undefined, { velocity: 0.46 }],
  [['E3', 'G5'], 1, [1, 3], undefined, { velocity: 0.46 }],
  ['E5', 0.5, 1, undefined, { velocity: 0.46 }],
  ['C5', 0.5, 3, undefined, { velocity: 0.46 }],
  // Compás 4
  [['D2', 'F#4'], 0.5, [5, 2], undefined, { velocity: 0.5, pedal: true }],
  ['A4', 0.5, 4, undefined, { velocity: 0.46 }],
  [['A2', 'D5'], 1, [1, 5], undefined, { velocity: 0.46 }],
  ['A4', 0.5, 1, undefined, { velocity: 0.46 }],
  ['F#4', 0.5, 3, undefined, { velocity: 0.46 }],
  // Compás 5
  [['G2', 'B4'], 0.5, [2, 5], undefined, { velocity: 0.5, pedal: true }],
  ['D5', 0.5, 3, undefined, { velocity: 0.46 }],
  [['D3', 'G5'], 1, [3, 5], undefined, { velocity: 0.46 }],
  ['D5', 0.5, 1, undefined, { velocity: 0.46 }],
  ['B4', 0.5, 3, undefined, { velocity: 0.46 }],
  // Compás 6
  [['E2', 'G4'], 0.5, [5, 1], undefined, { velocity: 0.5, pedal: true }],
  ['B4', 0.5, 3, undefined, { velocity: 0.46 }],
  [['B2', 'E5'], 1, [1, 5], undefined, { velocity: 0.46 }],
  ['B4', 0.5, 1, undefined, { velocity: 0.46 }],
  ['G4', 0.5, 3, undefined, { velocity: 0.46 }],
  // Compás 7
  [['C3', 'E4'], 0.5, [3, 1], undefined, { velocity: 0.5, pedal: true }],
  ['A4', 0.5, 5, undefined, { velocity: 0.46 }],
  [['G3', 'C5'], 1, [1, 3], undefined, { velocity: 0.46 }],
  ['A4', 0.5, 1, undefined, { velocity: 0.46 }],
  ['E4', 0.5, 2, undefined, { velocity: 0.46 }],
  // Compás 8
  [['D2', 'F#4'], 0.5, [5, 3], undefined, { velocity: 0.5, pedal: true }],
  ['A4', 0.5, 5, undefined, { velocity: 0.46 }],
  [['A2', 'D5'], 1, [1, 4], undefined, { velocity: 0.46 }],
  ['A4', 0.5, 1, undefined, { velocity: 0.46 }],
  ['F#4', 0.5, 3, undefined, { velocity: 0.46 }],
  // Compás 9
  [['G2', 'D3', 'B4'], 2, [5, 2, 5], "✨ Tema A", { velocity: 0.62, pedal: true }],
  [['B2', 'G3', 'D5'], 1, [5, 1, 3], undefined, { velocity: 0.58 }],
  // Compás 10
  [['D2', 'A2', 'A4'], 2, [5, 2, 2], undefined, { velocity: 0.62, pedal: true }],
  [['F#2', 'D3', 'G4'], 0.5, [5, 1, 1], undefined, { velocity: 0.58 }],
  ['A4', 0.5, 2, undefined, { velocity: 0.58 }],
  // Compás 11
  [['G2', 'D3', 'B4'], 2, [5, 2, 3], undefined, { velocity: 0.62, pedal: true }],
  [['B2', 'G3', 'D5'], 1, [5, 1, 5], undefined, { velocity: 0.58 }],
  // Compás 12
  [['D2', 'A2', 'D3', 'A4'], 3, [5, 2, 1, 1], undefined, { velocity: 0.6, pedal: true }],
  // Compás 13
  [['G2', 'D3', 'B4'], 2, [5, 2, 2], undefined, { velocity: 0.66, pedal: true }],
  [['B2', 'G3', 'D5'], 1, [5, 1, 4], undefined, { velocity: 0.62 }],
  // Compás 14
  [['C3', 'G3', 'A5'], 2, [5, 2, 5], undefined, { velocity: 0.7, pedal: true }],
  [['E3', 'G3', 'G5'], 1, [4, 2, 4], undefined, { velocity: 0.66 }],
  // Compás 15
  [['G2', 'D3', 'D5'], 2, [5, 2, 1], undefined, { velocity: 0.66, pedal: true }],
  [['B2', 'G3', 'C5'], 0.5, [5, 1, 3], undefined, { velocity: 0.62 }],
  ['B4', 0.5, 2, undefined, { velocity: 0.62 }],
  // Compás 16
  [['D2', 'A2', 'D3', 'A4'], 3, [5, 2, 1, 1], undefined, { velocity: 0.62, pedal: true }],
  // Compás 17
  [['G2', 'D3', 'B4'], 2, [5, 2, 2], undefined, { velocity: 0.64, pedal: true }],
  [['B2', 'G3', 'D5'], 1, [5, 1, 4], undefined, { velocity: 0.6 }],
  // Compás 18
  [['D2', 'A2', 'A4'], 2, [5, 2, 1], undefined, { velocity: 0.62, pedal: true }],
  [['F#2', 'D3', 'G4'], 0.5, [5, 1, 3], undefined, { velocity: 0.58 }],
  ['A4', 0.5, 4, undefined, { velocity: 0.58 }],
  // Compás 19
  [['E2', 'B2', 'B4'], 2, [5, 2, 5], undefined, { velocity: 0.66, pedal: true }],
  [['G2', 'E3', 'D5'], 1, [5, 1, 3], undefined, { velocity: 0.62 }],
  // Compás 20
  [['B1', 'F#2', 'A4'], 3, [5, 2, 2], undefined, { velocity: 0.64, pedal: false }],
  // Compás 21
  [['C3', 'G3', 'C5'], 2, [5, 2, 4], undefined, { velocity: 0.66, pedal: true }],
  [['E3', 'G3', 'B4'], 1, [4, 2, 3], undefined, { velocity: 0.62 }],
  // Compás 22
  [['G2', 'D3', 'A4'], 2, [5, 2, 2], undefined, { velocity: 0.62, pedal: true }],
  [['D3', 'F#3', 'G4'], 1, [5, 2, 1], undefined, { velocity: 0.58 }],
  // Compás 23
  [['A2', 'E3', 'B4'], 1, [5, 2, 3], undefined, { velocity: 0.62, pedal: false }],
  [['D2', 'A2', 'A4'], 1, [5, 2, 2], undefined, { velocity: 0.58 }],
  [['D2', 'F#2', 'F#4'], 1, [5, 2, 1], undefined, { velocity: 0.58 }],
  // Compás 24
  [['G1', 'D2', 'G2', 'G4'], 3, [5, 2, 1, 2], undefined, { velocity: 0.58, pedal: true }],
  // Compás 25
  [['E2', 'B2', 'E3', 'G4', 'E5'], 2, [5, 2, 1, 1, 5], "🌙 Tema B", { velocity: 0.66, pedal: true }],
  [['B2', 'G3', 'D5'], 1, [5, 1, 4], undefined, { velocity: 0.62 }],
  // Compás 26
  [['C3', 'G3', 'E4', 'C5'], 2, [5, 2, 1, 5], undefined, { velocity: 0.64, pedal: true }],
  [['G3', 'B4'], 1, [1, 4], undefined, { velocity: 0.6 }],
  // Compás 27
  [['A2', 'E3', 'E4', 'C5'], 2, [5, 2, 1, 5], undefined, { velocity: 0.66, pedal: true }],
  [['E3', 'D5'], 1, [1, 2], undefined, { velocity: 0.62 }],
  // Compás 28
  [['D2', 'A2', 'D3', 'D4', 'A4'], 3, [5, 2, 1, 1, 4], undefined, { velocity: 0.62, pedal: true }],
  // Compás 29
  [['E2', 'B2', 'B4', 'G5'], 2, [5, 2, 1, 5], undefined, { velocity: 0.72, pedal: true }],
  [['G2', 'E3', 'F#5'], 1, [5, 1, 4], undefined, { velocity: 0.68 }],
  // Compás 30
  [['C3', 'G3', 'G4', 'E5'], 2, [5, 2, 1, 5], undefined, { velocity: 0.7, pedal: true }],
  [['E3', 'C4', 'D5'], 1, [5, 1, 4], undefined, { velocity: 0.66, hands: ['left', 'left', 'right'] }],
  // Compás 31
  [['B1', 'F#2', 'F#4', 'D#5'], 2, [5, 2, 1, 5], undefined, { velocity: 0.74, pedal: false }],
  [['F#2', 'B2', 'E5'], 1, [5, 2, 2], undefined, { velocity: 0.7 }],
  // Compás 32
  [['B1', 'F#2', 'B2', 'B4', 'F#5'], 3, [5, 2, 1, 1, 4], undefined, { velocity: 0.76, pedal: false }],
  // Compás 33
  [['C3', 'G3', 'C5', 'G5'], 2, [5, 2, 1, 4], undefined, { velocity: 0.78, pedal: true }],
  [['E3', 'G3', 'A5'], 1, [4, 2, 5], undefined, { velocity: 0.74 }],
  // Compás 34
  [['G2', 'D3', 'D5', 'B5'], 2, [5, 2, 1, 5], undefined, { velocity: 0.8, pedal: true }],
  [['D3', 'B3', 'A5'], 1, [5, 1, 4], undefined, { velocity: 0.76, hands: ['left', 'left', 'right'] }],
  // Compás 35
  [['A2', 'E3', 'C5', 'G5'], 2, [5, 2, 1, 4], undefined, { velocity: 0.76, pedal: true }],
  [['C3', 'A3', 'F#5'], 1, [5, 1, 3], undefined, { velocity: 0.72, hands: ['left', 'left', 'right'] }],
  // Compás 36
  [['D2', 'A2', 'A4', 'E5'], 2, [5, 2, 1, 4], undefined, { velocity: 0.72, pedal: true }],
  [['F#2', 'D3', 'D5'], 1, [5, 1, 3], undefined, { velocity: 0.68 }],
  // Compás 37
  [['C3', 'G3', 'G4', 'E5'], 1, [5, 2, 1, 5], undefined, { velocity: 0.68, pedal: false }],
  [['G2', 'D3', 'D5'], 1, [5, 2, 4], undefined, { velocity: 0.64 }],
  [['A2', 'E3', 'C5'], 1, [5, 2, 3], undefined, { velocity: 0.64 }],
  // Compás 38
  [['D2', 'A2', 'D4', 'B4'], 2, [5, 2, 1, 5], undefined, { velocity: 0.66, pedal: true }],
  [['F#2', 'D3', 'A4'], 1, [5, 1, 4], undefined, { velocity: 0.62 }],
  // Compás 39
  [['A2', 'E3', 'E4', 'C5'], 1, [5, 2, 1, 5], undefined, { velocity: 0.7, pedal: false }],
  [['D2', 'A2', 'D5'], 1, [5, 2, 2], undefined, { velocity: 0.66 }],
  [['D2', 'F#2', 'F#5'], 1, [5, 2, 4], undefined, { velocity: 0.66 }],
  // Compás 40
  [['D2', 'A2', 'D3', 'F#4', 'D5'], 3, [5, 2, 1, 1, 5], undefined, { velocity: 0.72, pedal: true }],
  // Compás 41
  [['G2', 'B4'], 0.5, [1, 3], "🧚 Modulación", { velocity: 0.68, pedal: true }],
  ['D5', 0.5, 5, undefined, { velocity: 0.64 }],
  [['D3', 'G5'], 1, [2, 4], undefined, { velocity: 0.64 }],
  ['D5', 1, 1, undefined, { velocity: 0.64 }],
  // Compás 42
  [['C3', 'E5'], 0.5, [3, 2], undefined, { velocity: 0.68, pedal: true }],
  ['G5', 0.5, 4, undefined, { velocity: 0.64 }],
  [['G3', 'C6'], 1, [1, 5], undefined, { velocity: 0.64 }],
  ['G5', 1, 1, undefined, { velocity: 0.64 }],
  // Compás 43
  [['A2', 'C#5'], 0.5, [5, 2], undefined, { velocity: 0.68, pedal: false }],
  ['E5', 0.5, 4, undefined, { velocity: 0.64 }],
  [['E3', 'A5'], 1, [1, 5], undefined, { velocity: 0.64 }],
  ['E5', 1, 1, undefined, { velocity: 0.64 }],
  // Compás 44
  [['E2', 'G#4'], 0.5, [5, 3], undefined, { velocity: 0.68, pedal: false }],
  ['B4', 0.5, 5, undefined, { velocity: 0.64 }],
  [['B2', 'E5'], 1, [1, 4], undefined, { velocity: 0.64 }],
  ['B4', 1, 1, undefined, { velocity: 0.64 }],
  // Compás 45
  [['D2', 'F#4'], 0.5, [5, 2], undefined, { velocity: 0.68, pedal: true }],
  ['A4', 0.5, 4, undefined, { velocity: 0.64 }],
  [['A2', 'D5'], 1, [1, 5], undefined, { velocity: 0.64 }],
  ['A4', 1, 1, undefined, { velocity: 0.64 }],
  // Compás 46
  [['E2', 'G#4'], 0.5, [5, 3], undefined, { velocity: 0.68, pedal: true }],
  ['B4', 0.5, 5, undefined, { velocity: 0.64 }],
  [['B2', 'E5'], 1, [1, 4], undefined, { velocity: 0.64 }],
  ['B4', 1, 1, undefined, { velocity: 0.64 }],
  // Compás 47
  [['E2', 'B4'], 0.5, [5, 1], undefined, { velocity: 0.68, pedal: false }],
  ['D5', 0.5, 3, undefined, { velocity: 0.64 }],
  [['G#2', 'G#5'], 1, [3, 5], undefined, { velocity: 0.64 }],
  ['D5', 1, 1, undefined, { velocity: 0.64 }],
  // Compás 48
  [['E2', 'E5'], 0.5, [5, 2], undefined, { velocity: 0.68, pedal: false }],
  ['G#5', 0.5, 4, undefined, { velocity: 0.64 }],
  [['B2', 'B5'], 1, [1, 5], undefined, { velocity: 0.64 }],
  ['G#5', 1, 3, undefined, { velocity: 0.64 }],
  // Compás 49
  [['A1', 'E2', 'A2', 'E4', 'C#5'], 2, [5, 2, 1, 1, 5], "👑 Orquestal", { velocity: 0.82, pedal: true }],
  [['C#3', 'A3', 'E5'], 1, [5, 1, 3], undefined, { velocity: 0.78, hands: ['left', 'left', 'right'] }],
  // Compás 50
  [['E2', 'B2', 'G#4', 'B4'], 2, [5, 2, 1, 3], undefined, { velocity: 0.8, pedal: true }],
  [['G#2', 'E3', 'A4'], 0.5, [5, 1, 2], undefined, { velocity: 0.76 }],
  ['B4', 0.5, 3, undefined, { velocity: 0.76 }],
  // Compás 51
  [['A1', 'E2', 'A2', 'E4', 'C#5'], 2, [5, 2, 1, 1, 5], undefined, { velocity: 0.84, pedal: true }],
  [['C#3', 'A3', 'E5'], 1, [5, 1, 3], undefined, { velocity: 0.8, hands: ['left', 'left', 'right'] }],
  // Compás 52
  [['E2', 'B2', 'E3', 'E4', 'B4'], 3, [5, 2, 1, 1, 4], undefined, { velocity: 0.8, pedal: true }],
  // Compás 53
  [['A1', 'E2', 'A2', 'E4', 'C#5'], 2, [5, 2, 1, 1, 5], undefined, { velocity: 0.86, pedal: true }],
  [['C#3', 'A3', 'E5'], 1, [5, 1, 3], undefined, { velocity: 0.82, hands: ['left', 'left', 'right'] }],
  // Compás 54
  [['D2', 'A2', 'D5', 'B5'], 2, [5, 2, 1, 5], undefined, { velocity: 0.92, pedal: true }],
  [['F#2', 'D3', 'A5'], 1, [5, 1, 4], undefined, { velocity: 0.88 }],
  // Compás 55
  [['A2', 'E3', 'A4', 'E5'], 2, [5, 2, 1, 4], undefined, { velocity: 0.86, pedal: true }],
  [['C#3', 'A3', 'D5'], 0.5, [5, 1, 3], undefined, { velocity: 0.82, hands: ['left', 'left', 'right'] }],
  ['C#5', 0.5, 2, undefined, { velocity: 0.82 }],
  // Compás 56
  [['E2', 'B2', 'E3', 'E4', 'B4'], 3, [5, 2, 1, 1, 4], undefined, { velocity: 0.82, pedal: true }],
  // Compás 57
  [['D2', 'A2', 'F#4', 'D5'], 2, [5, 2, 1, 5], undefined, { velocity: 0.78, pedal: false }],
  [['F#2', 'D3', 'C5'], 1, [5, 1, 4], undefined, { velocity: 0.74 }],
  // Compás 58
  [['G2', 'D3', 'D4', 'B4'], 2, [5, 2, 1, 5], undefined, { velocity: 0.76, pedal: true }],
  [['B2', 'G3', 'D5'], 1, [5, 1, 3], undefined, { velocity: 0.72 }],
  // Compás 59
  [['C3', 'G3', 'C5', 'A5'], 2, [5, 2, 1, 5], undefined, { velocity: 0.82, pedal: true }],
  [['E3', 'G3', 'G5'], 1, [4, 2, 4], undefined, { velocity: 0.78 }],
  // Compás 60
  [['G2', 'D3', 'G4', 'D5'], 2, [5, 2, 1, 4], undefined, { velocity: 0.76, pedal: true }],
  [['B2', 'G3', 'B4'], 1, [5, 1, 2], undefined, { velocity: 0.72 }],
  // Compás 61
  [['C3', 'G3', 'E4', 'C5'], 2, [5, 2, 1, 5], undefined, { velocity: 0.72, pedal: true }],
  [['E3', 'G3', 'B4'], 1, [4, 2, 4], undefined, { velocity: 0.68 }],
  // Compás 62
  [['G2', 'D3', 'D4', 'A4'], 2, [5, 2, 1, 4], undefined, { velocity: 0.68, pedal: true }],
  [['D3', 'F#3', 'G4'], 1, [5, 2, 3], undefined, { velocity: 0.64 }],
  // Compás 63
  [['A2', 'E3', 'E4', 'B4'], 1, [5, 2, 1, 4], undefined, { velocity: 0.64, pedal: false }],
  [['D2', 'A2', 'A4'], 1, [5, 2, 3], undefined, { velocity: 0.6 }],
  [['D2', 'F#2', 'F#4'], 1, [5, 2, 1], undefined, { velocity: 0.6 }],
  // Compás 64
  [['G1', 'D2', 'G2', 'B3', 'G4'], 3, [5, 2, 1, 1, 5], undefined, { velocity: 0.6, pedal: true }],
  // Compás 65
  [['E2', 'B2', 'E5'], 2, [5, 2, 3], "💫 Eco", { velocity: 0.58, pedal: true }],
  [['G2', 'E3', 'D5'], 1, [5, 1, 2], undefined, { velocity: 0.54 }],
  // Compás 66
  [['C3', 'G3', 'C5'], 2, [5, 2, 1], undefined, { velocity: 0.54, pedal: true }],
  [['E3', 'G3', 'B4'], 1, [4, 2, 3], undefined, { velocity: 0.5 }],
  // Compás 67
  [['G2', 'D3', 'B4'], 2, [5, 2, 3], undefined, { velocity: 0.56, pedal: true }],
  [['B2', 'G3', 'D5'], 1, [5, 1, 5], undefined, { velocity: 0.52 }],
  // Compás 68
  [['D2', 'A2', 'A4'], 3, [5, 2, 1], undefined, { velocity: 0.52, pedal: true }],
  // Compás 69
  [['G2', 'D3', 'B4'], 2, [5, 2, 2], undefined, { velocity: 0.56, pedal: true }],
  [['B2', 'G3', 'D5'], 1, [5, 1, 4], undefined, { velocity: 0.52 }],
  // Compás 70
  [['C3', 'G3', 'A5'], 2, [5, 2, 5], undefined, { velocity: 0.6, pedal: true }],
  [['E3', 'G3', 'G5'], 1, [4, 2, 4], undefined, { velocity: 0.56 }],
  // Compás 71
  [['G2', 'D3', 'D5'], 2, [5, 2, 1], undefined, { velocity: 0.54, pedal: true }],
  [['B2', 'G3', 'C5'], 0.5, [5, 1, 3], undefined, { velocity: 0.5 }],
  ['B4', 0.5, 2, undefined, { velocity: 0.5 }],
  // Compás 72
  [['D2', 'A2', 'A4'], 3, [5, 2, 1], undefined, { velocity: 0.5, pedal: true }],
  // Compás 73
  [['C3', 'G3', 'E5'], 2, [5, 2, 5], undefined, { velocity: 0.52, pedal: true }],
  [['E3', 'G3', 'D5'], 1, [4, 2, 4], undefined, { velocity: 0.48 }],
  // Compás 74
  [['G2', 'D3', 'B4'], 2, [5, 2, 2], undefined, { velocity: 0.48, pedal: true }],
  [['B2', 'G3', 'A4'], 1, [5, 1, 1], undefined, { velocity: 0.44 }],
  // Compás 75
  [['D2', 'A2', 'A4'], 2, [5, 2, 1], undefined, { velocity: 0.44, pedal: false }],
  [['D2', 'F#2', 'F#4'], 1, [5, 2, 3], undefined, { velocity: 0.4 }],
  // Compás 76
  [['G2', 'D3', 'G4'], 3, [5, 2, 4], undefined, { velocity: 0.42, pedal: true }],
  // Compás 77
  [['G2', 'G4'], 1, [5, 4], "🌌 Sueño", { velocity: 0.38, pedal: true }],
  [['D3', 'B4'], 1, [1, 5], undefined, { velocity: 0.34 }],
  ['D5', 1, 3, undefined, { velocity: 0.34 }],
  // Compás 78
  [['C3', 'E4'], 1, [2, 1], undefined, { velocity: 0.38, pedal: true }],
  [['G3', 'G4'], 1, [3, 3], undefined, { velocity: 0.34 }],
  ['B4', 1, 5, undefined, { velocity: 0.34 }],
  // Compás 79
  [['G2', 'B4'], 1, [5, 5], undefined, { velocity: 0.38, pedal: true }],
  [['D3', 'D5'], 1, [1, 3], undefined, { velocity: 0.34 }],
  ['F#5', 1, 5, undefined, { velocity: 0.34 }],
  // Compás 80
  [['C3', 'G4'], 1, [2, 1], undefined, { velocity: 0.38, pedal: true }],
  [['G3', 'B4'], 1, [3, 3], undefined, { velocity: 0.34 }],
  ['D5', 1, 5, undefined, { velocity: 0.34 }],
  // Compás 81
  [['G2', 'B4'], 1, [5, 3], undefined, { velocity: 0.38, pedal: true }],
  [['D3', 'D5'], 1, [1, 5], undefined, { velocity: 0.34 }],
  ['G5', 1, 4, undefined, { velocity: 0.34 }],
  // Compás 82
  [['D2', 'A4'], 1, [5, 1], undefined, { velocity: 0.38, pedal: true }],
  [['A2', 'D5'], 1, [1, 5], undefined, { velocity: 0.34 }],
  ['F#5', 1, 3, undefined, { velocity: 0.34 }],
  // Compás 83
  [['G2', 'B5'], 1, [2, 5], undefined, { velocity: 0.38, pedal: true }],
  [['D3', 'D6'], 1, [3, 3], undefined, { velocity: 0.34 }],
  ['G6', 1, 5, undefined, { velocity: 0.34 }],
  // Compás 84
  [['G1', 'D2', 'G2', 'B4', 'D5', 'G5'], 3, [5, 2, 1, 1, 2, 5], "✨", { velocity: 0.3, pedal: true }],
];
