import type { SongStepInput } from '../../songbookHelper';

/**
 * Franz Gruber — Noche de Paz (Stille Nacht) en Si bemol mayor (3/4).
 * Forma completa de 3 estrofas (88 compases):
 *   Intro de campanitas -> Estrofa 1 (dulce) -> Estrofa 2 (arpegios acunados)
 *   -> Estrofa 3 (himno en octavas completas) -> Coda celestial.
 */

export const NOCHE_DE_PAZ_EASY_BPM = 84;
export const NOCHE_DE_PAZ_BPM = 92;
export const NOCHE_DE_PAZ_HARD_BPM = 98;

export const NOCHE_DE_PAZ_EASY_ITEMS: SongStepInput[] = [
  // Compás 1
  ['F5', 1, 4, "🎄 Estrellas", { velocity: 0.42, pedal: false }],
  ['D5', 1, 2, undefined, { velocity: 0.38 }],
  ['Bb4', 1, 1, undefined, { velocity: 0.38 }],
  // Compás 2
  ['G5', 1, 5, undefined, { velocity: 0.42, pedal: false }],
  ['Eb5', 1, 3, undefined, { velocity: 0.38 }],
  ['Bb4', 1, 2, undefined, { velocity: 0.38 }],
  // Compás 3
  ['F5', 1, 5, undefined, { velocity: 0.42, pedal: false }],
  ['D5', 1, 3, undefined, { velocity: 0.38 }],
  ['Bb4', 1, 1, undefined, { velocity: 0.38 }],
  // Compás 4
  ['Eb5', 1, 5, undefined, { velocity: 0.42, pedal: false }],
  ['C5', 1, 3, undefined, { velocity: 0.38 }],
  ['A4', 1, 1, undefined, { velocity: 0.38 }],
  // Compás 5
  ['D5', 1, 5, undefined, { velocity: 0.42, pedal: false }],
  ['Bb4', 1, 3, undefined, { velocity: 0.38 }],
  ['F4', 1, 2, undefined, { velocity: 0.38 }],
  // Compás 6
  ['G4', 1, 3, undefined, { velocity: 0.42, pedal: false }],
  ['Bb4', 1, 5, undefined, { velocity: 0.38 }],
  ['Eb5', 1, 4, undefined, { velocity: 0.38 }],
  // Compás 7
  ['F4', 1, 1, undefined, { velocity: 0.42, pedal: false }],
  ['A4', 1, 3, undefined, { velocity: 0.38 }],
  ['Eb5', 1, 5, undefined, { velocity: 0.38 }],
  // Compás 8
  ['F4', 1, 1, undefined, { velocity: 0.42, pedal: false }],
  ['Bb4', 1, 5, undefined, { velocity: 0.38 }],
  ['D5', 1, 3, undefined, { velocity: 0.38 }],
  // Compás 9
  ['F4', 1.5, 3, "🌟 Estrofa 1", { velocity: 0.54, pedal: false }],
  ['G4', 0.5, 4, undefined, { velocity: 0.5 }],
  ['F4', 1, 3, undefined, { velocity: 0.5 }],
  // Compás 10
  ['D4', 3, 1, undefined, { velocity: 0.54, pedal: false }],
  // Compás 11
  ['F4', 1.5, 3, undefined, { velocity: 0.54, pedal: false }],
  ['G4', 0.5, 4, undefined, { velocity: 0.5 }],
  ['F4', 1, 3, undefined, { velocity: 0.5 }],
  // Compás 12
  ['D4', 3, 1, undefined, { velocity: 0.54, pedal: false }],
  // Compás 13
  ['C5', 2, 5, undefined, { velocity: 0.54, pedal: false }],
  ['C5', 1, 5, undefined, { velocity: 0.5 }],
  // Compás 14
  ['A4', 3, 3, undefined, { velocity: 0.54, pedal: false }],
  // Compás 15
  ['Bb4', 2, 4, undefined, { velocity: 0.54, pedal: false }],
  ['Bb4', 1, 4, undefined, { velocity: 0.5 }],
  // Compás 16
  ['F4', 3, 1, undefined, { velocity: 0.54, pedal: false }],
  // Compás 17
  ['G4', 2, 2, undefined, { velocity: 0.54, pedal: false }],
  ['G4', 1, 2, undefined, { velocity: 0.5 }],
  // Compás 18
  ['Bb4', 1.5, 4, undefined, { velocity: 0.54, pedal: false }],
  ['A4', 0.5, 3, undefined, { velocity: 0.5 }],
  ['G4', 1, 2, undefined, { velocity: 0.5 }],
  // Compás 19
  ['F4', 1.5, 3, undefined, { velocity: 0.54, pedal: false }],
  ['G4', 0.5, 4, undefined, { velocity: 0.5 }],
  ['F4', 1, 3, undefined, { velocity: 0.5 }],
  // Compás 20
  ['D4', 3, 1, undefined, { velocity: 0.54, pedal: false }],
  // Compás 21
  ['G4', 2, 2, undefined, { velocity: 0.54, pedal: false }],
  ['G4', 1, 2, undefined, { velocity: 0.5 }],
  // Compás 22
  ['Bb4', 1.5, 4, undefined, { velocity: 0.54, pedal: false }],
  ['A4', 0.5, 3, undefined, { velocity: 0.5 }],
  ['G4', 1, 2, undefined, { velocity: 0.5 }],
  // Compás 23
  ['F4', 1.5, 3, undefined, { velocity: 0.54, pedal: false }],
  ['G4', 0.5, 4, undefined, { velocity: 0.5 }],
  ['F4', 1, 3, undefined, { velocity: 0.5 }],
  // Compás 24
  ['D4', 3, 1, undefined, { velocity: 0.54, pedal: false }],
  // Compás 25
  ['C5', 2, 3, undefined, { velocity: 0.54, pedal: false }],
  ['C5', 1, 3, undefined, { velocity: 0.5 }],
  // Compás 26
  ['Eb5', 1.5, 5, undefined, { velocity: 0.54, pedal: false }],
  ['C5', 0.5, 3, undefined, { velocity: 0.5 }],
  ['A4', 1, 1, undefined, { velocity: 0.5 }],
  // Compás 27
  ['Bb4', 3, 2, undefined, { velocity: 0.54, pedal: false }],
  // Compás 28
  ['D5', 3, 4, undefined, { velocity: 0.54, pedal: false }],
  // Compás 29
  ['Bb4', 1.5, 5, undefined, { velocity: 0.54, pedal: false }],
  ['F4', 0.5, 2, undefined, { velocity: 0.5 }],
  ['D4', 1, 1, undefined, { velocity: 0.5 }],
  // Compás 30
  ['F4', 1.5, 5, undefined, { velocity: 0.54, pedal: false }],
  ['Eb4', 0.5, 4, undefined, { velocity: 0.5 }],
  ['C4', 1, 2, undefined, { velocity: 0.5 }],
  // Compás 31
  ['Bb3', 3, 1, undefined, { velocity: 0.54, pedal: false }],
  // Compás 32
  ['Bb3', 3, 1, undefined, { velocity: 0.54, pedal: false }],
  // Compás 33
  ['F4', 1.5, 3, "🌙 Estrofa 2", { velocity: 0.64, pedal: false }],
  ['G4', 0.5, 4, undefined, { velocity: 0.6 }],
  ['F4', 1, 3, undefined, { velocity: 0.6 }],
  // Compás 34
  ['D4', 3, 1, undefined, { velocity: 0.64, pedal: false }],
  // Compás 35
  ['F4', 1.5, 3, undefined, { velocity: 0.64, pedal: false }],
  ['G4', 0.5, 4, undefined, { velocity: 0.6 }],
  ['F4', 1, 3, undefined, { velocity: 0.6 }],
  // Compás 36
  ['D4', 3, 1, undefined, { velocity: 0.64, pedal: false }],
  // Compás 37
  ['C5', 2, 5, undefined, { velocity: 0.64, pedal: false }],
  ['C5', 1, 5, undefined, { velocity: 0.6 }],
  // Compás 38
  ['A4', 3, 3, undefined, { velocity: 0.64, pedal: false }],
  // Compás 39
  ['Bb4', 2, 4, undefined, { velocity: 0.64, pedal: false }],
  ['Bb4', 1, 4, undefined, { velocity: 0.6 }],
  // Compás 40
  ['F4', 3, 1, undefined, { velocity: 0.64, pedal: false }],
  // Compás 41
  ['G4', 2, 2, undefined, { velocity: 0.64, pedal: false }],
  ['G4', 1, 2, undefined, { velocity: 0.6 }],
  // Compás 42
  ['Bb4', 1.5, 4, undefined, { velocity: 0.64, pedal: false }],
  ['A4', 0.5, 3, undefined, { velocity: 0.6 }],
  ['G4', 1, 2, undefined, { velocity: 0.6 }],
  // Compás 43
  ['F4', 1.5, 3, undefined, { velocity: 0.64, pedal: false }],
  ['G4', 0.5, 4, undefined, { velocity: 0.6 }],
  ['F4', 1, 3, undefined, { velocity: 0.6 }],
  // Compás 44
  ['D4', 3, 1, undefined, { velocity: 0.64, pedal: false }],
  // Compás 45
  ['G4', 2, 2, undefined, { velocity: 0.64, pedal: false }],
  ['G4', 1, 2, undefined, { velocity: 0.6 }],
  // Compás 46
  ['Bb4', 1.5, 4, undefined, { velocity: 0.64, pedal: false }],
  ['A4', 0.5, 3, undefined, { velocity: 0.6 }],
  ['G4', 1, 2, undefined, { velocity: 0.6 }],
  // Compás 47
  ['F4', 1.5, 3, undefined, { velocity: 0.64, pedal: false }],
  ['G4', 0.5, 4, undefined, { velocity: 0.6 }],
  ['F4', 1, 3, undefined, { velocity: 0.6 }],
  // Compás 48
  ['D4', 3, 1, undefined, { velocity: 0.64, pedal: false }],
  // Compás 49
  ['C5', 2, 3, undefined, { velocity: 0.64, pedal: false }],
  ['C5', 1, 3, undefined, { velocity: 0.6 }],
  // Compás 50
  ['Eb5', 1.5, 5, undefined, { velocity: 0.64, pedal: false }],
  ['C5', 0.5, 3, undefined, { velocity: 0.6 }],
  ['A4', 1, 1, undefined, { velocity: 0.6 }],
  // Compás 51
  ['Bb4', 3, 2, undefined, { velocity: 0.64, pedal: false }],
  // Compás 52
  ['D5', 3, 4, undefined, { velocity: 0.64, pedal: false }],
  // Compás 53
  ['Bb4', 1.5, 5, undefined, { velocity: 0.64, pedal: false }],
  ['F4', 0.5, 2, undefined, { velocity: 0.6 }],
  ['D4', 1, 1, undefined, { velocity: 0.6 }],
  // Compás 54
  ['F4', 1.5, 5, undefined, { velocity: 0.64, pedal: false }],
  ['Eb4', 0.5, 4, undefined, { velocity: 0.6 }],
  ['C4', 1, 2, undefined, { velocity: 0.6 }],
  // Compás 55
  ['Bb3', 3, 1, undefined, { velocity: 0.64, pedal: false }],
  // Compás 56
  ['Bb3', 3, 1, undefined, { velocity: 0.64, pedal: false }],
  // Compás 57
  ['F4', 1.5, 3, "✨ Estrofa 3", { velocity: 0.8, pedal: false }],
  ['G4', 0.5, 4, undefined, { velocity: 0.76 }],
  ['F4', 1, 3, undefined, { velocity: 0.76 }],
  // Compás 58
  ['D4', 3, 1, undefined, { velocity: 0.8, pedal: false }],
  // Compás 59
  ['F4', 1.5, 3, undefined, { velocity: 0.8, pedal: false }],
  ['G4', 0.5, 4, undefined, { velocity: 0.76 }],
  ['F4', 1, 3, undefined, { velocity: 0.76 }],
  // Compás 60
  ['D4', 3, 1, undefined, { velocity: 0.8, pedal: false }],
  // Compás 61
  ['C5', 2, 5, undefined, { velocity: 0.8, pedal: false }],
  ['C5', 1, 5, undefined, { velocity: 0.76 }],
  // Compás 62
  ['A4', 3, 3, undefined, { velocity: 0.8, pedal: false }],
  // Compás 63
  ['Bb4', 2, 4, undefined, { velocity: 0.8, pedal: false }],
  ['Bb4', 1, 4, undefined, { velocity: 0.76 }],
  // Compás 64
  ['F4', 3, 1, undefined, { velocity: 0.8, pedal: false }],
  // Compás 65
  ['G4', 2, 2, undefined, { velocity: 0.8, pedal: false }],
  ['G4', 1, 2, undefined, { velocity: 0.76 }],
  // Compás 66
  ['Bb4', 1.5, 4, undefined, { velocity: 0.8, pedal: false }],
  ['A4', 0.5, 3, undefined, { velocity: 0.76 }],
  ['G4', 1, 2, undefined, { velocity: 0.76 }],
  // Compás 67
  ['F4', 1.5, 3, undefined, { velocity: 0.8, pedal: false }],
  ['G4', 0.5, 4, undefined, { velocity: 0.76 }],
  ['F4', 1, 3, undefined, { velocity: 0.76 }],
  // Compás 68
  ['D4', 3, 1, undefined, { velocity: 0.8, pedal: false }],
  // Compás 69
  ['G4', 2, 2, undefined, { velocity: 0.8, pedal: false }],
  ['G4', 1, 2, undefined, { velocity: 0.76 }],
  // Compás 70
  ['Bb4', 1.5, 4, undefined, { velocity: 0.8, pedal: false }],
  ['A4', 0.5, 3, undefined, { velocity: 0.76 }],
  ['G4', 1, 2, undefined, { velocity: 0.76 }],
  // Compás 71
  ['F4', 1.5, 3, undefined, { velocity: 0.8, pedal: false }],
  ['G4', 0.5, 4, undefined, { velocity: 0.76 }],
  ['F4', 1, 3, undefined, { velocity: 0.76 }],
  // Compás 72
  ['D4', 3, 1, undefined, { velocity: 0.8, pedal: false }],
  // Compás 73
  ['C5', 2, 3, undefined, { velocity: 0.8, pedal: false }],
  ['C5', 1, 3, undefined, { velocity: 0.76 }],
  // Compás 74
  ['Eb5', 1.5, 5, undefined, { velocity: 0.8, pedal: false }],
  ['C5', 0.5, 3, undefined, { velocity: 0.76 }],
  ['A4', 1, 1, undefined, { velocity: 0.76 }],
  // Compás 75
  ['Bb4', 3, 2, undefined, { velocity: 0.8, pedal: false }],
  // Compás 76
  ['D5', 3, 4, undefined, { velocity: 0.8, pedal: false }],
  // Compás 77
  ['Bb4', 1.5, 5, undefined, { velocity: 0.8, pedal: false }],
  ['F4', 0.5, 2, undefined, { velocity: 0.76 }],
  ['D4', 1, 1, undefined, { velocity: 0.76 }],
  // Compás 78
  ['F4', 1.5, 5, undefined, { velocity: 0.8, pedal: false }],
  ['Eb4', 0.5, 4, undefined, { velocity: 0.76 }],
  ['C4', 1, 2, undefined, { velocity: 0.76 }],
  // Compás 79
  ['Bb3', 3, 1, undefined, { velocity: 0.8, pedal: false }],
  // Compás 80
  ['Bb3', 3, 1, undefined, { velocity: 0.8, pedal: false }],
  // Compás 81
  ['G4', 1.5, 3, "💫 Coda", { velocity: 0.5, pedal: false }],
  ['Bb4', 0.5, 5, undefined, { velocity: 0.46 }],
  ['F4', 1, 1, undefined, { velocity: 0.46 }],
  // Compás 82
  ['D4', 3, 3, undefined, { velocity: 0.46, pedal: false }],
  // Compás 83
  ['F4', 1.5, 5, undefined, { velocity: 0.44, pedal: false }],
  ['Eb4', 0.5, 4, undefined, { velocity: 0.4 }],
  ['C4', 1, 2, undefined, { velocity: 0.4 }],
  // Compás 84
  ['Bb4', 3, 5, undefined, { velocity: 0.42, pedal: false }],
  // Compás 85
  ['D5', 1, 3, undefined, { velocity: 0.4, pedal: false }],
  ['F5', 1, 5, undefined, { velocity: 0.36 }],
  ['Bb5', 1, 4, undefined, { velocity: 0.36 }],
  // Compás 86
  ['G5', 2, 2, undefined, { velocity: 0.38, pedal: false }],
  ['Eb5', 1, 1, undefined, { velocity: 0.34 }],
  // Compás 87
  ['F5', 2, 2, undefined, { velocity: 0.36, pedal: false }],
  ['Eb5', 1, 1, undefined, { velocity: 0.32 }],
  // Compás 88
  ['Bb4', 3, 2, "✨ Paz", { velocity: 0.28, pedal: true }],
];

export const NOCHE_DE_PAZ_MEDIUM_ITEMS: SongStepInput[] = [
  // Compás 1
  [['Bb2', 'F5'], 1, [3, 4], "🎄 Estrellas", { velocity: 0.44, pedal: true }],
  [['F3', 'D5'], 1, [1, 2], undefined, { velocity: 0.4 }],
  ['Bb4', 1, 1, undefined, { velocity: 0.4 }],
  // Compás 2
  [['Eb2', 'G5'], 1, [5, 5], undefined, { velocity: 0.44, pedal: true }],
  [['Bb2', 'Eb5'], 1, [1, 3], undefined, { velocity: 0.4 }],
  ['Bb4', 1, 2, undefined, { velocity: 0.4 }],
  // Compás 3
  [['Bb2', 'F5'], 1, [1, 5], undefined, { velocity: 0.44, pedal: true }],
  [['F3', 'D5'], 1, [2, 3], undefined, { velocity: 0.4 }],
  ['Bb4', 1, 1, undefined, { velocity: 0.4 }],
  // Compás 4
  [['F2', 'Eb5'], 1, [5, 5], undefined, { velocity: 0.44, pedal: true }],
  [['C3', 'C5'], 1, [1, 3], undefined, { velocity: 0.4 }],
  ['A4', 1, 1, undefined, { velocity: 0.4 }],
  // Compás 5
  [['Bb2', 'D5'], 1, [2, 5], undefined, { velocity: 0.44, pedal: true }],
  [['F3', 'Bb4'], 1, [3, 3], undefined, { velocity: 0.4 }],
  ['F4', 1, 2, undefined, { velocity: 0.4 }],
  // Compás 6
  [['Eb2', 'G4'], 1, [5, 3], undefined, { velocity: 0.44, pedal: true }],
  [['Bb2', 'Bb4'], 1, [1, 5], undefined, { velocity: 0.4 }],
  ['Eb5', 1, 4, undefined, { velocity: 0.4 }],
  // Compás 7
  [['F2', 'F4'], 1, [5, 1], undefined, { velocity: 0.44, pedal: true }],
  [['C3', 'A4'], 1, [1, 3], undefined, { velocity: 0.4 }],
  ['Eb5', 1, 5, undefined, { velocity: 0.4 }],
  // Compás 8
  [['Bb2', 'F4'], 1, [2, 1], undefined, { velocity: 0.44, pedal: true }],
  [['F3', 'Bb4'], 1, [3, 5], undefined, { velocity: 0.4 }],
  ['D5', 1, 3, undefined, { velocity: 0.4 }],
  // Compás 9
  [['Bb2', 'F3', 'F4'], 1.5, [5, 2, 3], "🌟 Estrofa 1", { velocity: 0.54, pedal: true }],
  ['G4', 0.5, 4, undefined, { velocity: 0.5 }],
  ['F4', 1, 3, undefined, { velocity: 0.5 }],
  // Compás 10
  [['Bb2', 'F3', 'D4'], 3, [5, 2, 1], undefined, { velocity: 0.54, pedal: true }],
  // Compás 11
  [['Bb2', 'F3', 'F4'], 1.5, [5, 2, 3], undefined, { velocity: 0.54, pedal: true }],
  ['G4', 0.5, 4, undefined, { velocity: 0.5 }],
  ['F4', 1, 3, undefined, { velocity: 0.5 }],
  // Compás 12
  [['Bb2', 'F3', 'D4'], 3, [5, 2, 1], undefined, { velocity: 0.54, pedal: true }],
  // Compás 13
  [['F2', 'C3', 'C5'], 2, [5, 2, 5], undefined, { velocity: 0.54, pedal: true }],
  [['F2', 'C5'], 1, [3, 5], undefined, { velocity: 0.5 }],
  // Compás 14
  [['F2', 'C3', 'A4'], 3, [5, 2, 3], undefined, { velocity: 0.54, pedal: true }],
  // Compás 15
  [['Bb2', 'F3', 'Bb4'], 2, [5, 2, 4], undefined, { velocity: 0.54, pedal: true }],
  [['Bb2', 'Bb4'], 1, [3, 4], undefined, { velocity: 0.5 }],
  // Compás 16
  [['Bb2', 'F3', 'F4'], 3, [5, 2, 1], undefined, { velocity: 0.54, pedal: true }],
  // Compás 17
  [['Eb2', 'Bb2', 'G4'], 2, [5, 2, 2], undefined, { velocity: 0.54, pedal: true }],
  [['Eb2', 'G4'], 1, [3, 2], undefined, { velocity: 0.5 }],
  // Compás 18
  [['Eb2', 'Bb2', 'Bb4'], 1.5, [5, 2, 4], undefined, { velocity: 0.54, pedal: true }],
  ['A4', 0.5, 3, undefined, { velocity: 0.5 }],
  ['G4', 1, 2, undefined, { velocity: 0.5 }],
  // Compás 19
  [['Bb2', 'F3', 'F4'], 1.5, [5, 2, 3], undefined, { velocity: 0.54, pedal: true }],
  ['G4', 0.5, 4, undefined, { velocity: 0.5 }],
  ['F4', 1, 3, undefined, { velocity: 0.5 }],
  // Compás 20
  [['Bb2', 'F3', 'D4'], 3, [5, 2, 1], undefined, { velocity: 0.54, pedal: true }],
  // Compás 21
  [['Eb2', 'Bb2', 'G4'], 2, [5, 2, 2], undefined, { velocity: 0.54, pedal: true }],
  [['Eb2', 'G4'], 1, [3, 2], undefined, { velocity: 0.5 }],
  // Compás 22
  [['Eb2', 'Bb2', 'Bb4'], 1.5, [5, 2, 4], undefined, { velocity: 0.54, pedal: true }],
  ['A4', 0.5, 3, undefined, { velocity: 0.5 }],
  ['G4', 1, 2, undefined, { velocity: 0.5 }],
  // Compás 23
  [['Bb2', 'F3', 'F4'], 1.5, [5, 2, 3], undefined, { velocity: 0.54, pedal: true }],
  ['G4', 0.5, 4, undefined, { velocity: 0.5 }],
  ['F4', 1, 3, undefined, { velocity: 0.5 }],
  // Compás 24
  [['Bb2', 'F3', 'D4'], 3, [5, 2, 1], undefined, { velocity: 0.54, pedal: true }],
  // Compás 25
  [['F2', 'C3', 'C5'], 2, [5, 2, 3], undefined, { velocity: 0.54, pedal: true }],
  [['F2', 'C5'], 1, [3, 3], undefined, { velocity: 0.5 }],
  // Compás 26
  [['F2', 'C3', 'Eb5'], 1.5, [5, 2, 5], undefined, { velocity: 0.54, pedal: true }],
  ['C5', 0.5, 3, undefined, { velocity: 0.5 }],
  ['A4', 1, 1, undefined, { velocity: 0.5 }],
  // Compás 27
  [['Bb2', 'F3', 'Bb4'], 3, [5, 2, 2], undefined, { velocity: 0.54, pedal: true }],
  // Compás 28
  [['Bb2', 'F3', 'D5'], 3, [5, 2, 4], undefined, { velocity: 0.54, pedal: true }],
  // Compás 29
  [['Bb2', 'F3', 'Bb4'], 1.5, [5, 2, 5], undefined, { velocity: 0.54, pedal: true }],
  ['F4', 0.5, 2, undefined, { velocity: 0.5 }],
  ['D4', 1, 1, undefined, { velocity: 0.5 }],
  // Compás 30
  [['F2', 'C3', 'F4'], 1.5, [5, 2, 5], undefined, { velocity: 0.54, pedal: true }],
  ['Eb4', 0.5, 4, undefined, { velocity: 0.5 }],
  ['C4', 1, 2, undefined, { velocity: 0.5 }],
  // Compás 31
  [['Bb2', 'F3', 'Bb3'], 3, [5, 2, 1], undefined, { velocity: 0.54, pedal: true }],
  // Compás 32
  [['Bb2', 'F3', 'Bb3'], 3, [5, 2, 1], undefined, { velocity: 0.54, pedal: true }],
  // Compás 33
  [['Bb2', 'F4'], 1, [5, 3], "🌙 Estrofa 2", { velocity: 0.64, pedal: true }],
  ['F3', 0.5, 2, undefined, { velocity: 0.6 }],
  [['F3', 'G4'], 0.5, [2, 4], undefined, { velocity: 0.6 }],
  [['Bb3', 'F4'], 1, [1, 3], undefined, { velocity: 0.6, hands: ['left', 'right'] }],
  // Compás 34
  [['Bb2', 'D4'], 1, [5, 1], undefined, { velocity: 0.64, pedal: true }],
  ['F3', 0.5, 2, undefined, { velocity: 0.6 }],
  ['Bb3', 0.5, 1, undefined, { velocity: 0.6, hands: ['left'] }],
  ['F3', 0.5, 2, undefined, { velocity: 0.6 }],
  ['Bb2', 0.5, 5, undefined, { velocity: 0.6 }],
  // Compás 35
  [['Bb2', 'F4'], 1, [5, 3], undefined, { velocity: 0.64, pedal: true }],
  ['F3', 0.5, 2, undefined, { velocity: 0.6 }],
  [['F3', 'G4'], 0.5, [2, 4], undefined, { velocity: 0.6 }],
  [['Bb3', 'F4'], 1, [1, 3], undefined, { velocity: 0.6, hands: ['left', 'right'] }],
  // Compás 36
  [['Bb2', 'D4'], 1, [5, 1], undefined, { velocity: 0.64, pedal: true }],
  ['F3', 0.5, 2, undefined, { velocity: 0.6 }],
  ['Bb3', 0.5, 1, undefined, { velocity: 0.6, hands: ['left'] }],
  ['F3', 0.5, 2, undefined, { velocity: 0.6 }],
  ['Bb2', 0.5, 5, undefined, { velocity: 0.6 }],
  // Compás 37
  [['F2', 'C5'], 1, [5, 5], undefined, { velocity: 0.64, pedal: true }],
  ['C3', 0.5, 2, undefined, { velocity: 0.6 }],
  ['F3', 0.5, 1, undefined, { velocity: 0.6 }],
  [['F3', 'C5'], 1, [1, 5], undefined, { velocity: 0.6 }],
  // Compás 38
  [['F2', 'A4'], 1, [5, 3], undefined, { velocity: 0.64, pedal: true }],
  ['C3', 0.5, 2, undefined, { velocity: 0.6 }],
  ['F3', 0.5, 1, undefined, { velocity: 0.6 }],
  ['C3', 0.5, 2, undefined, { velocity: 0.6 }],
  ['F2', 0.5, 5, undefined, { velocity: 0.6 }],
  // Compás 39
  [['Bb2', 'Bb4'], 1, [5, 4], undefined, { velocity: 0.64, pedal: true }],
  ['F3', 0.5, 2, undefined, { velocity: 0.6 }],
  ['Bb3', 0.5, 1, undefined, { velocity: 0.6, hands: ['left'] }],
  [['Bb3', 'Bb4'], 1, [1, 4], undefined, { velocity: 0.6, hands: ['left', 'right'] }],
  // Compás 40
  [['Bb2', 'F4'], 1, [5, 1], undefined, { velocity: 0.64, pedal: true }],
  ['F3', 0.5, 2, undefined, { velocity: 0.6 }],
  ['Bb3', 0.5, 1, undefined, { velocity: 0.6, hands: ['left'] }],
  ['F3', 0.5, 2, undefined, { velocity: 0.6 }],
  ['Bb2', 0.5, 5, undefined, { velocity: 0.6 }],
  // Compás 41
  [['Eb2', 'G4'], 1, [5, 2], undefined, { velocity: 0.64, pedal: true }],
  ['Bb2', 0.5, 2, undefined, { velocity: 0.6 }],
  ['Eb3', 0.5, 1, undefined, { velocity: 0.6 }],
  [['Eb3', 'G4'], 1, [1, 2], undefined, { velocity: 0.6 }],
  // Compás 42
  [['Eb2', 'Bb4'], 1, [5, 4], undefined, { velocity: 0.64, pedal: true }],
  ['Bb2', 0.5, 2, undefined, { velocity: 0.6 }],
  [['Bb2', 'A4'], 0.5, [2, 3], undefined, { velocity: 0.6 }],
  [['Eb3', 'G4'], 1, [1, 2], undefined, { velocity: 0.6 }],
  // Compás 43
  [['Bb2', 'F4'], 1, [5, 3], undefined, { velocity: 0.64, pedal: true }],
  ['F3', 0.5, 2, undefined, { velocity: 0.6 }],
  [['F3', 'G4'], 0.5, [2, 4], undefined, { velocity: 0.6 }],
  [['Bb3', 'F4'], 1, [1, 3], undefined, { velocity: 0.6, hands: ['left', 'right'] }],
  // Compás 44
  [['Bb2', 'D4'], 1, [5, 1], undefined, { velocity: 0.64, pedal: true }],
  ['F3', 0.5, 2, undefined, { velocity: 0.6 }],
  ['Bb3', 0.5, 1, undefined, { velocity: 0.6, hands: ['left'] }],
  ['F3', 0.5, 2, undefined, { velocity: 0.6 }],
  ['Bb2', 0.5, 5, undefined, { velocity: 0.6 }],
  // Compás 45
  [['Eb2', 'G4'], 1, [5, 2], undefined, { velocity: 0.64, pedal: true }],
  ['Bb2', 0.5, 2, undefined, { velocity: 0.6 }],
  ['Eb3', 0.5, 1, undefined, { velocity: 0.6 }],
  [['Eb3', 'G4'], 1, [1, 2], undefined, { velocity: 0.6 }],
  // Compás 46
  [['Eb2', 'Bb4'], 1, [5, 4], undefined, { velocity: 0.64, pedal: true }],
  ['Bb2', 0.5, 2, undefined, { velocity: 0.6 }],
  [['Bb2', 'A4'], 0.5, [2, 3], undefined, { velocity: 0.6 }],
  [['Eb3', 'G4'], 1, [1, 2], undefined, { velocity: 0.6 }],
  // Compás 47
  [['Bb2', 'F4'], 1, [5, 3], undefined, { velocity: 0.64, pedal: true }],
  ['F3', 0.5, 2, undefined, { velocity: 0.6 }],
  [['F3', 'G4'], 0.5, [2, 4], undefined, { velocity: 0.6 }],
  [['Bb3', 'F4'], 1, [1, 3], undefined, { velocity: 0.6, hands: ['left', 'right'] }],
  // Compás 48
  [['Bb2', 'D4'], 1, [5, 1], undefined, { velocity: 0.64, pedal: true }],
  ['F3', 0.5, 2, undefined, { velocity: 0.6 }],
  ['Bb3', 0.5, 1, undefined, { velocity: 0.6, hands: ['left'] }],
  ['F3', 0.5, 2, undefined, { velocity: 0.6 }],
  ['Bb2', 0.5, 5, undefined, { velocity: 0.6 }],
  // Compás 49
  [['F2', 'C5'], 1, [5, 3], undefined, { velocity: 0.64, pedal: true }],
  ['C3', 0.5, 2, undefined, { velocity: 0.6 }],
  ['F3', 0.5, 1, undefined, { velocity: 0.6 }],
  [['F3', 'C5'], 1, [1, 3], undefined, { velocity: 0.6 }],
  // Compás 50
  [['F2', 'Eb5'], 1, [5, 5], undefined, { velocity: 0.64, pedal: true }],
  ['C3', 0.5, 2, undefined, { velocity: 0.6 }],
  [['C3', 'C5'], 0.5, [2, 3], undefined, { velocity: 0.6 }],
  [['F3', 'A4'], 1, [1, 1], undefined, { velocity: 0.6 }],
  // Compás 51
  [['Bb2', 'Bb4'], 1, [5, 2], undefined, { velocity: 0.64, pedal: true }],
  ['F3', 0.5, 2, undefined, { velocity: 0.6 }],
  ['Bb3', 0.5, 1, undefined, { velocity: 0.6, hands: ['left'] }],
  ['F3', 0.5, 2, undefined, { velocity: 0.6 }],
  ['Bb2', 0.5, 5, undefined, { velocity: 0.6 }],
  // Compás 52
  [['Bb2', 'D5'], 1, [5, 4], undefined, { velocity: 0.64, pedal: true }],
  ['F3', 0.5, 2, undefined, { velocity: 0.6 }],
  ['Bb3', 0.5, 1, undefined, { velocity: 0.6, hands: ['left'] }],
  ['F3', 0.5, 2, undefined, { velocity: 0.6 }],
  ['Bb2', 0.5, 5, undefined, { velocity: 0.6 }],
  // Compás 53
  [['Bb2', 'Bb4'], 1, [5, 5], undefined, { velocity: 0.64, pedal: true }],
  ['F3', 0.5, 2, undefined, { velocity: 0.6 }],
  [['F3', 'F4'], 0.5, [2, 2], undefined, { velocity: 0.6 }],
  [['Bb3', 'D4'], 1, [1, 1], undefined, { velocity: 0.6, hands: ['left', 'right'] }],
  // Compás 54
  [['F2', 'F4'], 1, [5, 5], undefined, { velocity: 0.64, pedal: true }],
  ['C3', 0.5, 2, undefined, { velocity: 0.6 }],
  [['C3', 'Eb4'], 0.5, [2, 4], undefined, { velocity: 0.6 }],
  [['F3', 'C4'], 1, [1, 2], undefined, { velocity: 0.6 }],
  // Compás 55
  [['Bb2', 'Bb3'], 1, [5, 1], undefined, { velocity: 0.64, pedal: true }],
  ['F3', 0.5, 2, undefined, { velocity: 0.6 }],
  ['Bb3', 0.5, 1, undefined, { velocity: 0.6, hands: ['left'] }],
  ['F3', 0.5, 2, undefined, { velocity: 0.6 }],
  ['Bb2', 0.5, 5, undefined, { velocity: 0.6 }],
  // Compás 56
  [['Bb2', 'Bb3'], 1, [5, 1], undefined, { velocity: 0.64, pedal: true }],
  ['F3', 0.5, 2, undefined, { velocity: 0.6 }],
  ['Bb3', 0.5, 1, undefined, { velocity: 0.6, hands: ['left'] }],
  ['F3', 0.5, 2, undefined, { velocity: 0.6 }],
  ['Bb2', 0.5, 5, undefined, { velocity: 0.6 }],
  // Compás 57
  [['Bb1', 'F2', 'F4'], 1.5, [5, 2, 3], "✨ Estrofa 3", { velocity: 0.8, pedal: true }],
  ['G4', 0.5, 4, undefined, { velocity: 0.76 }],
  [['Bb1', 'F2', 'F4'], 1, [5, 2, 3], undefined, { velocity: 0.76 }],
  // Compás 58
  [['Bb1', 'F2', 'D4'], 3, [5, 2, 1], undefined, { velocity: 0.8, pedal: true }],
  // Compás 59
  [['Bb1', 'F2', 'F4'], 1.5, [5, 2, 3], undefined, { velocity: 0.8, pedal: true }],
  ['G4', 0.5, 4, undefined, { velocity: 0.76 }],
  [['Bb1', 'F2', 'F4'], 1, [5, 2, 3], undefined, { velocity: 0.76 }],
  // Compás 60
  [['Bb1', 'F2', 'D4'], 3, [5, 2, 1], undefined, { velocity: 0.8, pedal: true }],
  // Compás 61
  [['F2', 'C3', 'C5'], 2, [5, 2, 5], undefined, { velocity: 0.8, pedal: true }],
  [['F2', 'C3', 'C5'], 1, [5, 2, 5], undefined, { velocity: 0.76 }],
  // Compás 62
  [['F2', 'C3', 'A4'], 3, [5, 2, 3], undefined, { velocity: 0.8, pedal: true }],
  // Compás 63
  [['Bb1', 'F2', 'Bb4'], 2, [5, 2, 4], undefined, { velocity: 0.8, pedal: true }],
  [['Bb1', 'F2', 'Bb4'], 1, [5, 2, 4], undefined, { velocity: 0.76 }],
  // Compás 64
  [['Bb1', 'F2', 'F4'], 3, [5, 2, 1], undefined, { velocity: 0.8, pedal: true }],
  // Compás 65
  [['Eb2', 'Bb2', 'G4'], 2, [5, 2, 2], undefined, { velocity: 0.8, pedal: true }],
  [['Eb2', 'Bb2', 'G4'], 1, [5, 2, 2], undefined, { velocity: 0.76 }],
  // Compás 66
  [['Eb2', 'Bb2', 'Bb4'], 1.5, [5, 2, 4], undefined, { velocity: 0.8, pedal: true }],
  ['A4', 0.5, 3, undefined, { velocity: 0.76 }],
  [['Eb2', 'Bb2', 'G4'], 1, [5, 2, 2], undefined, { velocity: 0.76 }],
  // Compás 67
  [['Bb1', 'F2', 'F4'], 1.5, [5, 2, 3], undefined, { velocity: 0.8, pedal: true }],
  ['G4', 0.5, 4, undefined, { velocity: 0.76 }],
  [['Bb1', 'F2', 'F4'], 1, [5, 2, 3], undefined, { velocity: 0.76 }],
  // Compás 68
  [['Bb1', 'F2', 'D4'], 3, [5, 2, 1], undefined, { velocity: 0.8, pedal: true }],
  // Compás 69
  [['Eb2', 'Bb2', 'G4'], 2, [5, 2, 2], undefined, { velocity: 0.8, pedal: true }],
  [['Eb2', 'Bb2', 'G4'], 1, [5, 2, 2], undefined, { velocity: 0.76 }],
  // Compás 70
  [['Eb2', 'Bb2', 'Bb4'], 1.5, [5, 2, 4], undefined, { velocity: 0.8, pedal: true }],
  ['A4', 0.5, 3, undefined, { velocity: 0.76 }],
  [['Eb2', 'Bb2', 'G4'], 1, [5, 2, 2], undefined, { velocity: 0.76 }],
  // Compás 71
  [['Bb1', 'F2', 'F4'], 1.5, [5, 2, 3], undefined, { velocity: 0.8, pedal: true }],
  ['G4', 0.5, 4, undefined, { velocity: 0.76 }],
  [['Bb1', 'F2', 'F4'], 1, [5, 2, 3], undefined, { velocity: 0.76 }],
  // Compás 72
  [['Bb1', 'F2', 'D4'], 3, [5, 2, 1], undefined, { velocity: 0.8, pedal: true }],
  // Compás 73
  [['F2', 'C3', 'C5'], 2, [5, 2, 3], undefined, { velocity: 0.8, pedal: true }],
  [['F2', 'C3', 'C5'], 1, [5, 2, 3], undefined, { velocity: 0.76 }],
  // Compás 74
  [['F2', 'C3', 'Eb5'], 1.5, [5, 2, 5], undefined, { velocity: 0.8, pedal: true }],
  ['C5', 0.5, 3, undefined, { velocity: 0.76 }],
  [['F2', 'C3', 'A4'], 1, [5, 2, 1], undefined, { velocity: 0.76 }],
  // Compás 75
  [['Bb1', 'F2', 'Bb4'], 3, [5, 2, 2], undefined, { velocity: 0.8, pedal: true }],
  // Compás 76
  [['Bb1', 'F2', 'D5'], 3, [5, 2, 4], undefined, { velocity: 0.8, pedal: true }],
  // Compás 77
  [['Bb1', 'F2', 'Bb4'], 1.5, [5, 2, 5], undefined, { velocity: 0.8, pedal: true }],
  ['F4', 0.5, 2, undefined, { velocity: 0.76 }],
  [['Bb1', 'F2', 'D4'], 1, [5, 2, 1], undefined, { velocity: 0.76 }],
  // Compás 78
  [['F2', 'C3', 'F4'], 1.5, [5, 2, 5], undefined, { velocity: 0.8, pedal: true }],
  ['Eb4', 0.5, 4, undefined, { velocity: 0.76 }],
  [['F2', 'C3', 'C4'], 1, [5, 2, 2], undefined, { velocity: 0.76 }],
  // Compás 79
  [['Bb1', 'F2', 'Bb4'], 3, [5, 2, 1], undefined, { velocity: 0.8, pedal: true }],
  // Compás 80
  [['Bb1', 'F2', 'Bb4'], 3, [5, 2, 1], undefined, { velocity: 0.8, pedal: true }],
  // Compás 81
  [['Eb2', 'Bb2', 'G4'], 1.5, [5, 2, 3], "💫 Coda", { velocity: 0.5, pedal: true }],
  ['Bb4', 0.5, 5, undefined, { velocity: 0.46 }],
  [['Bb2', 'F3', 'F4'], 1, [5, 2, 1], undefined, { velocity: 0.46 }],
  // Compás 82
  [['Bb2', 'F3', 'D4'], 3, [5, 2, 3], undefined, { velocity: 0.46, pedal: true }],
  // Compás 83
  [['F2', 'C3', 'F4'], 1.5, [5, 2, 5], undefined, { velocity: 0.44, pedal: false }],
  ['Eb4', 0.5, 4, undefined, { velocity: 0.4 }],
  [['F2', 'C3', 'C4'], 1, [5, 2, 2], undefined, { velocity: 0.4 }],
  // Compás 84
  [['Bb2', 'F3', 'Bb4'], 3, [5, 2, 5], undefined, { velocity: 0.42, pedal: true }],
  // Compás 85
  [['Bb2', 'F3', 'D5'], 1, [5, 2, 3], undefined, { velocity: 0.4, pedal: true }],
  ['F5', 1, 5, undefined, { velocity: 0.36 }],
  ['Bb5', 1, 4, undefined, { velocity: 0.36 }],
  // Compás 86
  [['Eb2', 'Bb2', 'G5'], 2, [5, 2, 2], undefined, { velocity: 0.38, pedal: true }],
  ['Eb5', 1, 1, undefined, { velocity: 0.34 }],
  // Compás 87
  [['F2', 'C3', 'F5'], 2, [5, 2, 2], undefined, { velocity: 0.36, pedal: true }],
  ['Eb5', 1, 1, undefined, { velocity: 0.32 }],
  // Compás 88
  [['Bb2', 'F3', 'D5', 'F5', 'Bb5'], 3, [5, 2, 1, 2, 5], "✨ Paz", { velocity: 0.28, pedal: true }],
];

export const NOCHE_DE_PAZ_HARD_ITEMS: SongStepInput[] = [
  // Compás 1
  [['Bb2', 'F5'], 1, [3, 4], "🎄 Estrellas", { velocity: 0.44, pedal: true }],
  [['F3', 'D5'], 1, [1, 2], undefined, { velocity: 0.4 }],
  ['Bb4', 1, 1, undefined, { velocity: 0.4 }],
  // Compás 2
  [['Eb2', 'G5'], 1, [5, 5], undefined, { velocity: 0.44, pedal: true }],
  [['Bb2', 'Eb5'], 1, [1, 3], undefined, { velocity: 0.4 }],
  ['Bb4', 1, 2, undefined, { velocity: 0.4 }],
  // Compás 3
  [['Bb2', 'F5'], 1, [1, 5], undefined, { velocity: 0.44, pedal: true }],
  [['F3', 'D5'], 1, [2, 3], undefined, { velocity: 0.4 }],
  ['Bb4', 1, 1, undefined, { velocity: 0.4 }],
  // Compás 4
  [['F2', 'Eb5'], 1, [5, 5], undefined, { velocity: 0.44, pedal: true }],
  [['C3', 'C5'], 1, [1, 3], undefined, { velocity: 0.4 }],
  ['A4', 1, 1, undefined, { velocity: 0.4 }],
  // Compás 5
  [['Bb2', 'D5'], 1, [2, 5], undefined, { velocity: 0.44, pedal: true }],
  [['F3', 'Bb4'], 1, [3, 3], undefined, { velocity: 0.4 }],
  ['F4', 1, 2, undefined, { velocity: 0.4 }],
  // Compás 6
  [['Eb2', 'G4'], 1, [5, 3], undefined, { velocity: 0.44, pedal: true }],
  [['Bb2', 'Bb4'], 1, [1, 5], undefined, { velocity: 0.4 }],
  ['Eb5', 1, 4, undefined, { velocity: 0.4 }],
  // Compás 7
  [['F2', 'F4'], 1, [5, 1], undefined, { velocity: 0.44, pedal: true }],
  [['C3', 'A4'], 1, [1, 3], undefined, { velocity: 0.4 }],
  ['Eb5', 1, 5, undefined, { velocity: 0.4 }],
  // Compás 8
  [['Bb2', 'F4'], 1, [2, 1], undefined, { velocity: 0.44, pedal: true }],
  [['F3', 'Bb4'], 1, [3, 5], undefined, { velocity: 0.4 }],
  ['D5', 1, 3, undefined, { velocity: 0.4 }],
  // Compás 9
  [['Bb2', 'F3', 'F4'], 1.5, [5, 2, 3], "🌟 Estrofa 1", { velocity: 0.54, pedal: true }],
  ['G4', 0.5, 4, undefined, { velocity: 0.5 }],
  ['F4', 1, 3, undefined, { velocity: 0.5 }],
  // Compás 10
  [['Bb2', 'F3', 'D4'], 3, [5, 2, 1], undefined, { velocity: 0.54, pedal: true }],
  // Compás 11
  [['Bb2', 'F3', 'F4'], 1.5, [5, 2, 3], undefined, { velocity: 0.54, pedal: true }],
  ['G4', 0.5, 4, undefined, { velocity: 0.5 }],
  ['F4', 1, 3, undefined, { velocity: 0.5 }],
  // Compás 12
  [['Bb2', 'F3', 'D4'], 3, [5, 2, 1], undefined, { velocity: 0.54, pedal: true }],
  // Compás 13
  [['F2', 'C3', 'C5'], 2, [5, 2, 5], undefined, { velocity: 0.54, pedal: true }],
  [['F2', 'C5'], 1, [3, 5], undefined, { velocity: 0.5 }],
  // Compás 14
  [['F2', 'C3', 'A4'], 3, [5, 2, 3], undefined, { velocity: 0.54, pedal: true }],
  // Compás 15
  [['Bb2', 'F3', 'Bb4'], 2, [5, 2, 4], undefined, { velocity: 0.54, pedal: true }],
  [['Bb2', 'Bb4'], 1, [3, 4], undefined, { velocity: 0.5 }],
  // Compás 16
  [['Bb2', 'F3', 'F4'], 3, [5, 2, 1], undefined, { velocity: 0.54, pedal: true }],
  // Compás 17
  [['Eb2', 'Bb2', 'G4'], 2, [5, 2, 2], undefined, { velocity: 0.54, pedal: true }],
  [['Eb2', 'G4'], 1, [3, 2], undefined, { velocity: 0.5 }],
  // Compás 18
  [['Eb2', 'Bb2', 'Bb4'], 1.5, [5, 2, 4], undefined, { velocity: 0.54, pedal: true }],
  ['A4', 0.5, 3, undefined, { velocity: 0.5 }],
  ['G4', 1, 2, undefined, { velocity: 0.5 }],
  // Compás 19
  [['Bb2', 'F3', 'F4'], 1.5, [5, 2, 3], undefined, { velocity: 0.54, pedal: true }],
  ['G4', 0.5, 4, undefined, { velocity: 0.5 }],
  ['F4', 1, 3, undefined, { velocity: 0.5 }],
  // Compás 20
  [['Bb2', 'F3', 'D4'], 3, [5, 2, 1], undefined, { velocity: 0.54, pedal: true }],
  // Compás 21
  [['Eb2', 'Bb2', 'G4'], 2, [5, 2, 2], undefined, { velocity: 0.54, pedal: true }],
  [['Eb2', 'G4'], 1, [3, 2], undefined, { velocity: 0.5 }],
  // Compás 22
  [['Eb2', 'Bb2', 'Bb4'], 1.5, [5, 2, 4], undefined, { velocity: 0.54, pedal: true }],
  ['A4', 0.5, 3, undefined, { velocity: 0.5 }],
  ['G4', 1, 2, undefined, { velocity: 0.5 }],
  // Compás 23
  [['Bb2', 'F3', 'F4'], 1.5, [5, 2, 3], undefined, { velocity: 0.54, pedal: true }],
  ['G4', 0.5, 4, undefined, { velocity: 0.5 }],
  ['F4', 1, 3, undefined, { velocity: 0.5 }],
  // Compás 24
  [['Bb2', 'F3', 'D4'], 3, [5, 2, 1], undefined, { velocity: 0.54, pedal: true }],
  // Compás 25
  [['F2', 'C3', 'C5'], 2, [5, 2, 3], undefined, { velocity: 0.54, pedal: true }],
  [['F2', 'C5'], 1, [3, 3], undefined, { velocity: 0.5 }],
  // Compás 26
  [['F2', 'C3', 'Eb5'], 1.5, [5, 2, 5], undefined, { velocity: 0.54, pedal: true }],
  ['C5', 0.5, 3, undefined, { velocity: 0.5 }],
  ['A4', 1, 1, undefined, { velocity: 0.5 }],
  // Compás 27
  [['Bb2', 'F3', 'Bb4'], 3, [5, 2, 2], undefined, { velocity: 0.54, pedal: true }],
  // Compás 28
  [['Bb2', 'F3', 'D5'], 3, [5, 2, 4], undefined, { velocity: 0.54, pedal: true }],
  // Compás 29
  [['Bb2', 'F3', 'Bb4'], 1.5, [5, 2, 5], undefined, { velocity: 0.54, pedal: true }],
  ['F4', 0.5, 2, undefined, { velocity: 0.5 }],
  ['D4', 1, 1, undefined, { velocity: 0.5 }],
  // Compás 30
  [['F2', 'C3', 'F4'], 1.5, [5, 2, 5], undefined, { velocity: 0.54, pedal: true }],
  ['Eb4', 0.5, 4, undefined, { velocity: 0.5 }],
  ['C4', 1, 2, undefined, { velocity: 0.5 }],
  // Compás 31
  [['Bb2', 'F3', 'Bb3'], 3, [5, 2, 1], undefined, { velocity: 0.54, pedal: true }],
  // Compás 32
  [['Bb2', 'F3', 'Bb3'], 3, [5, 2, 1], undefined, { velocity: 0.54, pedal: true }],
  // Compás 33
  [['Bb2', 'F4'], 1, [5, 3], "🌙 Estrofa 2", { velocity: 0.64, pedal: true }],
  ['F3', 0.5, 2, undefined, { velocity: 0.6 }],
  [['F3', 'G4'], 0.5, [2, 4], undefined, { velocity: 0.6 }],
  [['Bb3', 'F4'], 1, [1, 3], undefined, { velocity: 0.6, hands: ['left', 'right'] }],
  // Compás 34
  [['Bb2', 'D4'], 1, [5, 1], undefined, { velocity: 0.64, pedal: true }],
  ['F3', 0.5, 2, undefined, { velocity: 0.6 }],
  ['Bb3', 0.5, 1, undefined, { velocity: 0.6, hands: ['left'] }],
  ['F3', 0.5, 2, undefined, { velocity: 0.6 }],
  ['Bb2', 0.5, 5, undefined, { velocity: 0.6 }],
  // Compás 35
  [['Bb2', 'F4'], 1, [5, 3], undefined, { velocity: 0.64, pedal: true }],
  ['F3', 0.5, 2, undefined, { velocity: 0.6 }],
  [['F3', 'G4'], 0.5, [2, 4], undefined, { velocity: 0.6 }],
  [['Bb3', 'F4'], 1, [1, 3], undefined, { velocity: 0.6, hands: ['left', 'right'] }],
  // Compás 36
  [['Bb2', 'D4'], 1, [5, 1], undefined, { velocity: 0.64, pedal: true }],
  ['F3', 0.5, 2, undefined, { velocity: 0.6 }],
  ['Bb3', 0.5, 1, undefined, { velocity: 0.6, hands: ['left'] }],
  ['F3', 0.5, 2, undefined, { velocity: 0.6 }],
  ['Bb2', 0.5, 5, undefined, { velocity: 0.6 }],
  // Compás 37
  [['F2', 'C5'], 1, [5, 5], undefined, { velocity: 0.64, pedal: true }],
  ['C3', 0.5, 2, undefined, { velocity: 0.6 }],
  ['F3', 0.5, 1, undefined, { velocity: 0.6 }],
  [['F3', 'C5'], 1, [1, 5], undefined, { velocity: 0.6 }],
  // Compás 38
  [['F2', 'A4'], 1, [5, 3], undefined, { velocity: 0.64, pedal: true }],
  ['C3', 0.5, 2, undefined, { velocity: 0.6 }],
  ['F3', 0.5, 1, undefined, { velocity: 0.6 }],
  ['C3', 0.5, 2, undefined, { velocity: 0.6 }],
  ['F2', 0.5, 5, undefined, { velocity: 0.6 }],
  // Compás 39
  [['Bb2', 'Bb4'], 1, [5, 4], undefined, { velocity: 0.64, pedal: true }],
  ['F3', 0.5, 2, undefined, { velocity: 0.6 }],
  ['Bb3', 0.5, 1, undefined, { velocity: 0.6, hands: ['left'] }],
  [['Bb3', 'Bb4'], 1, [1, 4], undefined, { velocity: 0.6, hands: ['left', 'right'] }],
  // Compás 40
  [['Bb2', 'F4'], 1, [5, 1], undefined, { velocity: 0.64, pedal: true }],
  ['F3', 0.5, 2, undefined, { velocity: 0.6 }],
  ['Bb3', 0.5, 1, undefined, { velocity: 0.6, hands: ['left'] }],
  ['F3', 0.5, 2, undefined, { velocity: 0.6 }],
  ['Bb2', 0.5, 5, undefined, { velocity: 0.6 }],
  // Compás 41
  [['Eb2', 'G4'], 1, [5, 2], undefined, { velocity: 0.64, pedal: true }],
  ['Bb2', 0.5, 2, undefined, { velocity: 0.6 }],
  ['Eb3', 0.5, 1, undefined, { velocity: 0.6 }],
  [['Eb3', 'G4'], 1, [1, 2], undefined, { velocity: 0.6 }],
  // Compás 42
  [['Eb2', 'Bb4'], 1, [5, 4], undefined, { velocity: 0.64, pedal: true }],
  ['Bb2', 0.5, 2, undefined, { velocity: 0.6 }],
  [['Bb2', 'A4'], 0.5, [2, 3], undefined, { velocity: 0.6 }],
  [['Eb3', 'G4'], 1, [1, 2], undefined, { velocity: 0.6 }],
  // Compás 43
  [['Bb2', 'F4'], 1, [5, 3], undefined, { velocity: 0.64, pedal: true }],
  ['F3', 0.5, 2, undefined, { velocity: 0.6 }],
  [['F3', 'G4'], 0.5, [2, 4], undefined, { velocity: 0.6 }],
  [['Bb3', 'F4'], 1, [1, 3], undefined, { velocity: 0.6, hands: ['left', 'right'] }],
  // Compás 44
  [['Bb2', 'D4'], 1, [5, 1], undefined, { velocity: 0.64, pedal: true }],
  ['F3', 0.5, 2, undefined, { velocity: 0.6 }],
  ['Bb3', 0.5, 1, undefined, { velocity: 0.6, hands: ['left'] }],
  ['F3', 0.5, 2, undefined, { velocity: 0.6 }],
  ['Bb2', 0.5, 5, undefined, { velocity: 0.6 }],
  // Compás 45
  [['Eb2', 'G4'], 1, [5, 2], undefined, { velocity: 0.64, pedal: true }],
  ['Bb2', 0.5, 2, undefined, { velocity: 0.6 }],
  ['Eb3', 0.5, 1, undefined, { velocity: 0.6 }],
  [['Eb3', 'G4'], 1, [1, 2], undefined, { velocity: 0.6 }],
  // Compás 46
  [['Eb2', 'Bb4'], 1, [5, 4], undefined, { velocity: 0.64, pedal: true }],
  ['Bb2', 0.5, 2, undefined, { velocity: 0.6 }],
  [['Bb2', 'A4'], 0.5, [2, 3], undefined, { velocity: 0.6 }],
  [['Eb3', 'G4'], 1, [1, 2], undefined, { velocity: 0.6 }],
  // Compás 47
  [['Bb2', 'F4'], 1, [5, 3], undefined, { velocity: 0.64, pedal: true }],
  ['F3', 0.5, 2, undefined, { velocity: 0.6 }],
  [['F3', 'G4'], 0.5, [2, 4], undefined, { velocity: 0.6 }],
  [['Bb3', 'F4'], 1, [1, 3], undefined, { velocity: 0.6, hands: ['left', 'right'] }],
  // Compás 48
  [['Bb2', 'D4'], 1, [5, 1], undefined, { velocity: 0.64, pedal: true }],
  ['F3', 0.5, 2, undefined, { velocity: 0.6 }],
  ['Bb3', 0.5, 1, undefined, { velocity: 0.6, hands: ['left'] }],
  ['F3', 0.5, 2, undefined, { velocity: 0.6 }],
  ['Bb2', 0.5, 5, undefined, { velocity: 0.6 }],
  // Compás 49
  [['F2', 'C5'], 1, [5, 3], undefined, { velocity: 0.64, pedal: true }],
  ['C3', 0.5, 2, undefined, { velocity: 0.6 }],
  ['F3', 0.5, 1, undefined, { velocity: 0.6 }],
  [['F3', 'C5'], 1, [1, 3], undefined, { velocity: 0.6 }],
  // Compás 50
  [['F2', 'Eb5'], 1, [5, 5], undefined, { velocity: 0.64, pedal: true }],
  ['C3', 0.5, 2, undefined, { velocity: 0.6 }],
  [['C3', 'C5'], 0.5, [2, 3], undefined, { velocity: 0.6 }],
  [['F3', 'A4'], 1, [1, 1], undefined, { velocity: 0.6 }],
  // Compás 51
  [['Bb2', 'Bb4'], 1, [5, 2], undefined, { velocity: 0.64, pedal: true }],
  ['F3', 0.5, 2, undefined, { velocity: 0.6 }],
  ['Bb3', 0.5, 1, undefined, { velocity: 0.6, hands: ['left'] }],
  ['F3', 0.5, 2, undefined, { velocity: 0.6 }],
  ['Bb2', 0.5, 5, undefined, { velocity: 0.6 }],
  // Compás 52
  [['Bb2', 'D5'], 1, [5, 4], undefined, { velocity: 0.64, pedal: true }],
  ['F3', 0.5, 2, undefined, { velocity: 0.6 }],
  ['Bb3', 0.5, 1, undefined, { velocity: 0.6, hands: ['left'] }],
  ['F3', 0.5, 2, undefined, { velocity: 0.6 }],
  ['Bb2', 0.5, 5, undefined, { velocity: 0.6 }],
  // Compás 53
  [['Bb2', 'Bb4'], 1, [5, 5], undefined, { velocity: 0.64, pedal: true }],
  ['F3', 0.5, 2, undefined, { velocity: 0.6 }],
  [['F3', 'F4'], 0.5, [2, 2], undefined, { velocity: 0.6 }],
  [['Bb3', 'D4'], 1, [1, 1], undefined, { velocity: 0.6, hands: ['left', 'right'] }],
  // Compás 54
  [['F2', 'F4'], 1, [5, 5], undefined, { velocity: 0.64, pedal: true }],
  ['C3', 0.5, 2, undefined, { velocity: 0.6 }],
  [['C3', 'Eb4'], 0.5, [2, 4], undefined, { velocity: 0.6 }],
  [['F3', 'C4'], 1, [1, 2], undefined, { velocity: 0.6 }],
  // Compás 55
  [['Bb2', 'Bb3'], 1, [5, 1], undefined, { velocity: 0.64, pedal: true }],
  ['F3', 0.5, 2, undefined, { velocity: 0.6 }],
  ['Bb3', 0.5, 1, undefined, { velocity: 0.6, hands: ['left'] }],
  ['F3', 0.5, 2, undefined, { velocity: 0.6 }],
  ['Bb2', 0.5, 5, undefined, { velocity: 0.6 }],
  // Compás 56
  [['Bb2', 'Bb3'], 1, [5, 1], undefined, { velocity: 0.64, pedal: true }],
  ['F3', 0.5, 2, undefined, { velocity: 0.6 }],
  ['Bb3', 0.5, 1, undefined, { velocity: 0.6, hands: ['left'] }],
  ['F3', 0.5, 2, undefined, { velocity: 0.6 }],
  ['Bb2', 0.5, 5, undefined, { velocity: 0.6 }],
  // Compás 57
  [['Bb1', 'F2', 'Bb2', 'D4', 'F4'], 1.5, [5, 2, 1, 1, 3], "✨ Estrofa 3", { velocity: 0.8, pedal: true }],
  [['Bb3', 'G4'], 0.5, [1, 5], undefined, { velocity: 0.76 }],
  [['Bb1', 'F2', 'D4', 'F4'], 1, [5, 2, 1, 3], undefined, { velocity: 0.76 }],
  // Compás 58
  [['Bb1', 'F2', 'Bb2', 'Bb3', 'D4'], 3, [5, 2, 1, 1, 3], undefined, { velocity: 0.8, pedal: true }],
  // Compás 59
  [['Bb1', 'F2', 'Bb2', 'D4', 'F4'], 1.5, [5, 2, 1, 1, 3], undefined, { velocity: 0.8, pedal: true }],
  [['Bb3', 'G4'], 0.5, [1, 5], undefined, { velocity: 0.76 }],
  [['Bb1', 'F2', 'D4', 'F4'], 1, [5, 2, 1, 3], undefined, { velocity: 0.76 }],
  // Compás 60
  [['Bb1', 'F2', 'Bb2', 'Bb3', 'D4'], 3, [5, 2, 1, 1, 3], undefined, { velocity: 0.8, pedal: true }],
  // Compás 61
  [['F2', 'C3', 'F3', 'F4', 'C5'], 2, [5, 2, 1, 1, 4], undefined, { velocity: 0.8, pedal: true }],
  [['F2', 'C3', 'F4', 'C5'], 1, [5, 2, 1, 4], undefined, { velocity: 0.76 }],
  // Compás 62
  [['F2', 'C3', 'F3', 'F4', 'A4'], 3, [5, 2, 1, 1, 3], undefined, { velocity: 0.8, pedal: true }],
  // Compás 63
  [['Bb1', 'F2', 'Bb2', 'D4', 'Bb4'], 2, [5, 2, 1, 1, 5], undefined, { velocity: 0.8, pedal: true }],
  [['Bb1', 'F2', 'D4', 'Bb4'], 1, [5, 2, 1, 5], undefined, { velocity: 0.76 }],
  // Compás 64
  [['Bb1', 'F2', 'Bb2', 'D4', 'F4'], 3, [5, 2, 1, 1, 3], undefined, { velocity: 0.8, pedal: true }],
  // Compás 65
  [['Eb2', 'Bb2', 'Eb3', 'Eb4', 'G4'], 2, [5, 2, 1, 1, 3], undefined, { velocity: 0.8, pedal: true }],
  [['Eb2', 'Bb2', 'Eb4', 'G4'], 1, [5, 2, 1, 3], undefined, { velocity: 0.76 }],
  // Compás 66
  [['Eb2', 'Bb2', 'Eb3', 'Eb4', 'Bb4'], 1.5, [5, 2, 1, 1, 4], undefined, { velocity: 0.8, pedal: true }],
  [['F4', 'A4'], 0.5, [1, 3], undefined, { velocity: 0.76 }],
  [['Eb2', 'Bb2', 'Eb4', 'G4'], 1, [5, 2, 1, 3], undefined, { velocity: 0.76 }],
  // Compás 67
  [['Bb1', 'F2', 'Bb2', 'D4', 'F4'], 1.5, [5, 2, 1, 1, 3], undefined, { velocity: 0.8, pedal: true }],
  [['Bb3', 'G4'], 0.5, [1, 5], undefined, { velocity: 0.76 }],
  [['Bb1', 'F2', 'D4', 'F4'], 1, [5, 2, 1, 3], undefined, { velocity: 0.76 }],
  // Compás 68
  [['Bb1', 'F2', 'Bb2', 'Bb3', 'D4'], 3, [5, 2, 1, 1, 3], undefined, { velocity: 0.8, pedal: true }],
  // Compás 69
  [['Eb2', 'Bb2', 'Eb3', 'Eb4', 'G4'], 2, [5, 2, 1, 1, 3], undefined, { velocity: 0.8, pedal: true }],
  [['Eb2', 'Bb2', 'Eb4', 'G4'], 1, [5, 2, 1, 3], undefined, { velocity: 0.76 }],
  // Compás 70
  [['Eb2', 'Bb2', 'Eb3', 'Eb4', 'Bb4'], 1.5, [5, 2, 1, 1, 4], undefined, { velocity: 0.8, pedal: true }],
  [['F4', 'A4'], 0.5, [1, 3], undefined, { velocity: 0.76 }],
  [['Eb2', 'Bb2', 'Eb4', 'G4'], 1, [5, 2, 1, 3], undefined, { velocity: 0.76 }],
  // Compás 71
  [['Bb1', 'F2', 'Bb2', 'D4', 'F4'], 1.5, [5, 2, 1, 1, 3], undefined, { velocity: 0.8, pedal: true }],
  [['Bb3', 'G4'], 0.5, [1, 5], undefined, { velocity: 0.76 }],
  [['Bb1', 'F2', 'D4', 'F4'], 1, [5, 2, 1, 3], undefined, { velocity: 0.76 }],
  // Compás 72
  [['Bb1', 'F2', 'Bb2', 'Bb3', 'D4'], 3, [5, 2, 1, 1, 3], undefined, { velocity: 0.8, pedal: true }],
  // Compás 73
  [['F2', 'C3', 'F3', 'F4', 'C5'], 2, [5, 2, 1, 1, 4], undefined, { velocity: 0.8, pedal: true }],
  [['F2', 'C3', 'F4', 'C5'], 1, [5, 2, 1, 4], undefined, { velocity: 0.76 }],
  // Compás 74
  [['F2', 'C3', 'F3', 'G4', 'Eb5'], 1.5, [5, 2, 1, 1, 5], undefined, { velocity: 0.8, pedal: true }],
  [['F4', 'C5'], 0.5, [1, 4], undefined, { velocity: 0.76 }],
  [['F2', 'C3', 'F4', 'A4'], 1, [5, 2, 1, 3], undefined, { velocity: 0.76 }],
  // Compás 75
  [['Bb1', 'F2', 'Bb2', 'D4', 'Bb4'], 3, [5, 2, 1, 1, 5], undefined, { velocity: 0.8, pedal: true }],
  // Compás 76
  [['Bb1', 'F2', 'Bb2', 'F4', 'D5'], 3, [5, 2, 1, 1, 5], undefined, { velocity: 0.8, pedal: true }],
  // Compás 77
  [['Bb1', 'F2', 'Bb2', 'D4', 'Bb4'], 1.5, [5, 2, 1, 1, 5], undefined, { velocity: 0.8, pedal: true }],
  [['D4', 'F4'], 0.5, [1, 3], undefined, { velocity: 0.76 }],
  [['Bb1', 'F2', 'Bb3', 'D4'], 1, [5, 2, 1, 3], undefined, { velocity: 0.76 }],
  // Compás 78
  [['F2', 'C3', 'F3', 'A3', 'F4'], 1.5, [5, 2, 1, 1, 5], undefined, { velocity: 0.8, pedal: true }],
  [['Bb3', 'Eb4'], 0.5, [1, 3], undefined, { velocity: 0.76 }],
  [['F2', 'C3', 'A3', 'C4'], 1, [5, 2, 1, 3], undefined, { velocity: 0.76 }],
  // Compás 79
  [['Bb1', 'F2', 'Bb2', 'D4', 'Bb4'], 3, [5, 2, 1, 1, 5], undefined, { velocity: 0.8, pedal: true }],
  // Compás 80
  [['Bb1', 'F2', 'Bb2', 'D4', 'Bb4'], 3, [5, 2, 1, 1, 5], undefined, { velocity: 0.8, pedal: true }],
  // Compás 81
  [['Eb2', 'Bb2', 'G4'], 1.5, [5, 2, 3], "💫 Coda", { velocity: 0.5, pedal: true }],
  ['Bb4', 0.5, 5, undefined, { velocity: 0.46 }],
  [['Bb2', 'F3', 'F4'], 1, [5, 2, 1], undefined, { velocity: 0.46 }],
  // Compás 82
  [['Bb2', 'F3', 'D4'], 3, [5, 2, 3], undefined, { velocity: 0.46, pedal: true }],
  // Compás 83
  [['F2', 'C3', 'F4'], 1.5, [5, 2, 5], undefined, { velocity: 0.44, pedal: false }],
  ['Eb4', 0.5, 4, undefined, { velocity: 0.4 }],
  [['F2', 'C3', 'C4'], 1, [5, 2, 2], undefined, { velocity: 0.4 }],
  // Compás 84
  [['Bb2', 'F3', 'Bb4'], 3, [5, 2, 5], undefined, { velocity: 0.42, pedal: true }],
  // Compás 85
  [['Bb2', 'F3', 'D5'], 1, [5, 2, 3], undefined, { velocity: 0.4, pedal: true }],
  ['F5', 1, 5, undefined, { velocity: 0.36 }],
  ['Bb5', 1, 4, undefined, { velocity: 0.36 }],
  // Compás 86
  [['Eb2', 'Bb2', 'G5'], 2, [5, 2, 2], undefined, { velocity: 0.38, pedal: true }],
  ['Eb5', 1, 1, undefined, { velocity: 0.34 }],
  // Compás 87
  [['F2', 'C3', 'F5'], 2, [5, 2, 2], undefined, { velocity: 0.36, pedal: true }],
  ['Eb5', 1, 1, undefined, { velocity: 0.32 }],
  // Compás 88
  [['Bb1', 'F2', 'Bb2', 'Bb4', 'D5', 'F5', 'Bb5'], 3, [5, 2, 1, 1, 2, 3, 5], "✨ Paz", { velocity: 0.28, pedal: true }],
];
