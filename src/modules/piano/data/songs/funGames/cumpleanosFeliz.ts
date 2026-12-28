import type { SongStepInput } from '../../songbookHelper';

/**
 * Tradicional — Cumpleaños Feliz (arreglo festivo de concierto, Fa mayor -> Sol mayor).
 * Forma completa (72 compases en 3/4):
 *   Fanfarria Intro -> Estrofa 1 (Fa) -> Interludio -> Variación 1 en vals alegre
 *   -> Variación 2 romántica (modulación a Sol mayor) -> Gran Finale y Coda festiva.
 */

export const CUMPLEANOS_FELIZ_EASY_BPM = 92;
export const CUMPLEANOS_FELIZ_BPM = 104;
export const CUMPLEANOS_FELIZ_HARD_BPM = 114;

export const CUMPLEANOS_FELIZ_EASY_ITEMS: SongStepInput[] = [
  // Compás 1
  ['C5', 1, 3, "🎂 Fanfarria", { velocity: 0.76, pedal: false }],
  ['A4', 1, 1, undefined, { velocity: 0.72, staccato: true }],
  ['C5', 1, 3, undefined, { velocity: 0.72, staccato: true }],
  // Compás 2
  ['E5', 2, 5, undefined, { velocity: 0.78, pedal: false }],
  ['C5', 1, 3, undefined, { velocity: 0.74, staccato: true }],
  // Compás 3
  ['D5', 1, 4, undefined, { velocity: 0.8, pedal: false }],
  ['D5', 1, 4, undefined, { velocity: 0.76, staccato: true }],
  ['F5', 1, 5, undefined, { velocity: 0.76, staccato: true }],
  // Compás 4
  ['F5', 3, 5, undefined, { velocity: 0.82, pedal: false }],
  // Compás 5
  ['D5', 1, 3, undefined, { velocity: 0.8, pedal: false }],
  ['C5', 1, 2, undefined, { velocity: 0.76, staccato: true }],
  ['E5', 1, 4, undefined, { velocity: 0.76, staccato: true }],
  // Compás 6
  ['F5', 1, 5, undefined, { velocity: 0.78, pedal: false, staccato: true }],
  ['D5', 1, 3, undefined, { velocity: 0.74, staccato: true }],
  ['Bb4', 1, 1, undefined, { velocity: 0.74, staccato: true }],
  // Compás 7
  ['C5', 3, 2, undefined, { velocity: 0.76, pedal: false }],
  // Compás 8
  ['C5', 2, 2, undefined, { velocity: 0.7, pedal: false }],
  ['C4', 0.5, 1, "Que", { velocity: 0.66, staccato: true }],
  ['C4', 0.5, 1, "los", { velocity: 0.66, staccato: true }],
  // Compás 9
  ['D4', 1, 2, "cum-", { velocity: 0.7, pedal: false }],
  ['C4', 1, 1, "plas", { velocity: 0.66 }],
  ['F4', 1, 5, "fe-", { velocity: 0.66 }],
  // Compás 10
  ['E4', 2, 4, "liz,", { velocity: 0.7, pedal: false }],
  ['C4', 0.5, 2, "que", { velocity: 0.66 }],
  ['C4', 0.5, 2, "los", { velocity: 0.66 }],
  // Compás 11
  ['D4', 1, 3, "cum-", { velocity: 0.72, pedal: false }],
  ['C4', 1, 2, "plas", { velocity: 0.68 }],
  ['G4', 1, 5, "fe-", { velocity: 0.68 }],
  // Compás 12
  ['F4', 2, 4, "liz,", { velocity: 0.72, pedal: false }],
  ['C4', 0.5, 1, "que", { velocity: 0.68 }],
  ['C4', 0.5, 1, "los", { velocity: 0.68 }],
  // Compás 13
  ['C5', 1, 5, "cum-", { velocity: 0.76, pedal: false }],
  ['A4', 1, 3, "plas", { velocity: 0.72 }],
  ['F4', 1, 1, "muy", { velocity: 0.72 }],
  // Compás 14
  ['E4', 1, 3, "fe-", { velocity: 0.76, pedal: false }],
  ['D4', 1, 2, "liz", { velocity: 0.72 }],
  ['Bb4', 0.5, 5, "que", { velocity: 0.72 }],
  ['Bb4', 0.5, 5, "los", { velocity: 0.72 }],
  // Compás 15
  ['A4', 1, 4, "cum-", { velocity: 0.74, pedal: false }],
  ['F4', 1, 2, "plas", { velocity: 0.7 }],
  ['G4', 1, 3, "fe-", { velocity: 0.7 }],
  // Compás 16
  ['F4', 2, 2, "liz!", { velocity: 0.74, pedal: false }],
  ['F4', 1, 2, undefined, { velocity: 0.7 }],
  // Compás 17
  ['A4', 0.5, 4, "🎉 Interludio", { velocity: 0.76, pedal: false, staccato: true }],
  ['C5', 0.5, 5, undefined, { velocity: 0.72, staccato: true }],
  ['F5', 1, 4, undefined, { velocity: 0.72, staccato: true }],
  ['C5', 1, 1, undefined, { velocity: 0.72, staccato: true }],
  // Compás 18
  ['Bb4', 0.5, 3, undefined, { velocity: 0.76, pedal: false, staccato: true }],
  ['D5', 0.5, 5, undefined, { velocity: 0.72, staccato: true }],
  ['E5', 1, 2, undefined, { velocity: 0.72, staccato: true }],
  ['C5', 1, 1, undefined, { velocity: 0.72, staccato: true }],
  // Compás 19
  ['D5', 0.5, 2, undefined, { velocity: 0.78, pedal: false, staccato: true }],
  ['F5', 0.5, 4, undefined, { velocity: 0.74, staccato: true }],
  ['G5', 1, 5, undefined, { velocity: 0.74, staccato: true }],
  ['F5', 1, 4, undefined, { velocity: 0.74, staccato: true }],
  // Compás 20
  ['E5', 1, 3, undefined, { velocity: 0.76, pedal: false, staccato: true }],
  ['D5', 1, 2, undefined, { velocity: 0.72, staccato: true }],
  ['C5', 1, 1, undefined, { velocity: 0.72, staccato: true }],
  // Compás 21
  ['Bb4', 1, 3, undefined, { velocity: 0.74, pedal: false }],
  ['D5', 1, 5, undefined, { velocity: 0.7, staccato: true }],
  ['Bb4', 1, 3, undefined, { velocity: 0.7, staccato: true }],
  // Compás 22
  ['C5', 1, 4, undefined, { velocity: 0.78, pedal: false, staccato: true }],
  ['E5', 1, 5, undefined, { velocity: 0.74, staccato: true }],
  ['G5', 1, 3, undefined, { velocity: 0.74, staccato: true }],
  // Compás 23
  ['F5', 1, 2, undefined, { velocity: 0.76, pedal: false }],
  ['E5', 1, 1, undefined, { velocity: 0.72, staccato: true }],
  ['D5', 1, 3, undefined, { velocity: 0.72, staccato: true }],
  // Compás 24
  ['C5', 2, 2, undefined, { velocity: 0.72, pedal: false }],
  ['C4', 0.5, 1, undefined, { velocity: 0.68, staccato: true }],
  ['C4', 0.5, 1, undefined, { velocity: 0.68, staccato: true }],
  // Compás 25
  ['D4', 1, 2, "💃 Vals Var. 1", { velocity: 0.78, pedal: false, staccato: true }],
  ['C4', 1, 1, undefined, { velocity: 0.74, staccato: true }],
  ['F4', 1, 5, undefined, { velocity: 0.74, staccato: true }],
  // Compás 26
  ['E4', 1, 4, undefined, { velocity: 0.78, pedal: false }],
  ['G4', 0.5, 5, undefined, { velocity: 0.74, staccato: true }],
  ['F4', 0.5, 4, undefined, { velocity: 0.74, staccato: true }],
  ['C4', 0.5, 1, undefined, { velocity: 0.74, staccato: true }],
  ['C4', 0.5, 1, undefined, { velocity: 0.74, staccato: true }],
  // Compás 27
  ['D4', 1, 2, undefined, { velocity: 0.8, pedal: false, staccato: true }],
  ['C4', 1, 1, undefined, { velocity: 0.76, staccato: true }],
  ['G4', 1, 5, undefined, { velocity: 0.76, staccato: true }],
  // Compás 28
  ['F4', 1, 4, undefined, { velocity: 0.8, pedal: false }],
  ['A4', 0.5, 5, undefined, { velocity: 0.76, staccato: true }],
  ['G4', 0.5, 4, undefined, { velocity: 0.76, staccato: true }],
  ['C4', 0.5, 1, undefined, { velocity: 0.76, staccato: true }],
  ['C4', 0.5, 1, undefined, { velocity: 0.76, staccato: true }],
  // Compás 29
  ['C5', 1, 5, undefined, { velocity: 0.82, pedal: false, staccato: true }],
  ['A4', 1, 3, undefined, { velocity: 0.78, staccato: true }],
  ['F4', 1, 1, undefined, { velocity: 0.78, staccato: true }],
  // Compás 30
  ['E4', 1, 3, undefined, { velocity: 0.82, pedal: false, staccato: true }],
  ['D4', 1, 2, undefined, { velocity: 0.78, staccato: true }],
  ['Bb4', 0.5, 5, undefined, { velocity: 0.78, staccato: true }],
  ['Bb4', 0.5, 5, undefined, { velocity: 0.78, staccato: true }],
  // Compás 31
  ['A4', 1, 4, undefined, { velocity: 0.8, pedal: false, staccato: true }],
  ['F4', 1, 2, undefined, { velocity: 0.76, staccato: true }],
  ['G4', 1, 3, undefined, { velocity: 0.76, staccato: true }],
  // Compás 32
  ['F4', 2, 2, undefined, { velocity: 0.8, pedal: false }],
  ['C4', 0.5, 3, undefined, { velocity: 0.76, staccato: true }],
  ['C4', 0.5, 3, undefined, { velocity: 0.76, staccato: true }],
  // Compás 33
  ['D5', 1, 5, "✨ Octava arriba", { velocity: 0.78, pedal: false, staccato: true }],
  ['C5', 1, 4, undefined, { velocity: 0.74, staccato: true }],
  ['F5', 1, 5, undefined, { velocity: 0.74, staccato: true }],
  // Compás 34
  ['E5', 1, 4, undefined, { velocity: 0.78, pedal: false }],
  ['G5', 0.5, 5, undefined, { velocity: 0.74, staccato: true }],
  ['F5', 0.5, 4, undefined, { velocity: 0.74, staccato: true }],
  ['C5', 0.5, 1, undefined, { velocity: 0.74, staccato: true }],
  ['C5', 0.5, 1, undefined, { velocity: 0.74, staccato: true }],
  // Compás 35
  ['D5', 1, 2, undefined, { velocity: 0.8, pedal: false, staccato: true }],
  ['C5', 1, 1, undefined, { velocity: 0.76, staccato: true }],
  ['G5', 1, 5, undefined, { velocity: 0.76, staccato: true }],
  // Compás 36
  ['F5', 1, 4, undefined, { velocity: 0.8, pedal: false }],
  ['A5', 0.5, 5, undefined, { velocity: 0.76, staccato: true }],
  ['G5', 0.5, 4, undefined, { velocity: 0.76, staccato: true }],
  ['C5', 0.5, 1, undefined, { velocity: 0.76, staccato: true }],
  ['C5', 0.5, 1, undefined, { velocity: 0.76, staccato: true }],
  // Compás 37
  ['C6', 1, 5, undefined, { velocity: 0.82, pedal: false, staccato: true }],
  ['A5', 1, 3, undefined, { velocity: 0.78, staccato: true }],
  ['F5', 1, 1, undefined, { velocity: 0.78, staccato: true }],
  // Compás 38
  ['E5', 1, 3, undefined, { velocity: 0.82, pedal: false, staccato: true }],
  ['D5', 1, 2, undefined, { velocity: 0.78, staccato: true }],
  ['Bb5', 0.5, 5, undefined, { velocity: 0.78, staccato: true }],
  ['Bb5', 0.5, 5, undefined, { velocity: 0.78, staccato: true }],
  // Compás 39
  ['A5', 1, 4, undefined, { velocity: 0.8, pedal: false, staccato: true }],
  ['F5', 1, 2, undefined, { velocity: 0.76, staccato: true }],
  ['G5', 1, 3, undefined, { velocity: 0.76, staccato: true }],
  // Compás 40
  ['F5', 2, 2, undefined, { velocity: 0.8, pedal: false }],
  ['C5', 0.5, 3, undefined, { velocity: 0.76, staccato: true }],
  ['C5', 0.5, 3, undefined, { velocity: 0.76, staccato: true }],
  // Compás 41
  ['A4', 2, 1, "🌹 Var. 2", { velocity: 0.72, pedal: false }],
  ['G4', 1, 3, undefined, { velocity: 0.68 }],
  // Compás 42
  ['G4', 2, 3, undefined, { velocity: 0.7, pedal: false }],
  ['F4', 1, 2, undefined, { velocity: 0.66 }],
  // Compás 43
  ['F#4', 2, 3, undefined, { velocity: 0.74, pedal: false }],
  ['A4', 1, 5, undefined, { velocity: 0.7 }],
  // Compás 44
  ['C5', 2, 3, undefined, { velocity: 0.76, pedal: false }],
  ['D4', 0.5, 1, undefined, { velocity: 0.72 }],
  ['D4', 0.5, 1, undefined, { velocity: 0.72 }],
  // Compás 45
  ['E4', 1, 2, "🎶 ¡Sol Mayor!", { velocity: 0.78, pedal: false }],
  ['D4', 1, 1, undefined, { velocity: 0.74 }],
  ['G4', 1, 5, undefined, { velocity: 0.74 }],
  // Compás 46
  ['F#4', 2, 4, undefined, { velocity: 0.78, pedal: false }],
  ['D4', 0.5, 2, undefined, { velocity: 0.74 }],
  ['D4', 0.5, 2, undefined, { velocity: 0.74 }],
  // Compás 47
  ['E4', 1, 3, undefined, { velocity: 0.8, pedal: false }],
  ['D4', 1, 2, undefined, { velocity: 0.76 }],
  ['A4', 1, 5, undefined, { velocity: 0.76 }],
  // Compás 48
  ['G4', 2, 4, undefined, { velocity: 0.8, pedal: false }],
  ['D4', 0.5, 1, undefined, { velocity: 0.76 }],
  ['D4', 0.5, 1, undefined, { velocity: 0.76 }],
  // Compás 49
  ['D5', 1, 5, undefined, { velocity: 0.84, pedal: false }],
  ['B4', 1, 3, undefined, { velocity: 0.8 }],
  ['G4', 1, 1, undefined, { velocity: 0.8 }],
  // Compás 50
  ['F#4', 1, 3, undefined, { velocity: 0.86, pedal: false }],
  ['E4', 1, 2, undefined, { velocity: 0.82 }],
  ['C5', 0.5, 5, undefined, { velocity: 0.82 }],
  ['C5', 0.5, 5, undefined, { velocity: 0.82 }],
  // Compás 51
  ['B4', 1, 4, undefined, { velocity: 0.84, pedal: false }],
  ['G4', 1, 2, undefined, { velocity: 0.8 }],
  ['A4', 1, 3, undefined, { velocity: 0.8 }],
  // Compás 52
  ['G4', 2, 2, undefined, { velocity: 0.82, pedal: false }],
  ['B4', 1, 4, undefined, { velocity: 0.78 }],
  // Compás 53
  ['E5', 1, 5, undefined, { velocity: 0.82, pedal: false }],
  ['D5', 1, 4, undefined, { velocity: 0.78 }],
  ['C5', 1, 3, undefined, { velocity: 0.78 }],
  // Compás 54
  ['B4', 1, 2, undefined, { velocity: 0.84, pedal: false }],
  ['C5', 1, 3, undefined, { velocity: 0.8 }],
  ['D5', 1, 4, undefined, { velocity: 0.8 }],
  // Compás 55
  ['E5', 1, 5, undefined, { velocity: 0.88, pedal: false }],
  ['F#5', 1, 2, undefined, { velocity: 0.84 }],
  ['A5', 1, 4, undefined, { velocity: 0.84 }],
  // Compás 56
  ['G5', 2, 3, undefined, { velocity: 0.9, pedal: false }],
  ['D5', 0.5, 2, undefined, { velocity: 0.86 }],
  ['D5', 0.5, 2, undefined, { velocity: 0.86 }],
  // Compás 57
  ['E5', 1, 3, "👑 Finale", { velocity: 0.9, pedal: false }],
  ['D5', 1, 2, undefined, { velocity: 0.86 }],
  ['G5', 1, 5, undefined, { velocity: 0.86 }],
  // Compás 58
  ['F#5', 2, 4, undefined, { velocity: 0.9, pedal: false }],
  ['D5', 0.5, 2, undefined, { velocity: 0.86 }],
  ['D5', 0.5, 2, undefined, { velocity: 0.86 }],
  // Compás 59
  ['E5', 1, 3, undefined, { velocity: 0.92, pedal: false }],
  ['D5', 1, 2, undefined, { velocity: 0.88 }],
  ['A5', 1, 5, undefined, { velocity: 0.88 }],
  // Compás 60
  ['G5', 2, 4, undefined, { velocity: 0.92, pedal: false }],
  ['D5', 0.5, 1, undefined, { velocity: 0.88 }],
  ['D5', 0.5, 1, undefined, { velocity: 0.88 }],
  // Compás 61
  ['D6', 1, 5, undefined, { velocity: 0.96, pedal: false }],
  ['B5', 1, 3, undefined, { velocity: 0.92 }],
  ['G5', 1, 1, undefined, { velocity: 0.92 }],
  // Compás 62
  ['F#5', 1, 3, undefined, { velocity: 0.96, pedal: false }],
  ['E5', 1, 2, undefined, { velocity: 0.92 }],
  ['C6', 0.5, 5, undefined, { velocity: 0.92 }],
  ['C6', 0.5, 5, undefined, { velocity: 0.92 }],
  // Compás 63
  ['B5', 1, 4, undefined, { velocity: 0.98, pedal: false }],
  ['G5', 1, 2, undefined, { velocity: 0.94 }],
  ['A5', 1, 3, undefined, { velocity: 0.94 }],
  // Compás 64
  ['G5', 3, 2, undefined, { velocity: 0.94, pedal: false }],
  // Compás 65
  ['E5', 0.5, 1, "✨ ¡Felicidades!", { velocity: 0.9, pedal: false, staccato: true }],
  ['G5', 0.5, 3, undefined, { velocity: 0.86, staccato: true }],
  ['C6', 1, 5, undefined, { velocity: 0.86, staccato: true }],
  ['G5', 1, 1, undefined, { velocity: 0.86, staccato: true }],
  // Compás 66
  ['D5', 0.5, 2, undefined, { velocity: 0.9, pedal: false, staccato: true }],
  ['G5', 0.5, 5, undefined, { velocity: 0.86, staccato: true }],
  ['B5', 1, 3, undefined, { velocity: 0.86, staccato: true }],
  ['G5', 1, 1, undefined, { velocity: 0.86, staccato: true }],
  // Compás 67
  ['F#5', 1, 3, undefined, { velocity: 0.92, pedal: false, staccato: true }],
  ['A5', 1, 5, undefined, { velocity: 0.88, staccato: true }],
  ['C6', 1, 3, undefined, { velocity: 0.88, staccato: true }],
  // Compás 68
  ['B5', 1, 2, undefined, { velocity: 0.94, pedal: false, staccato: true }],
  ['D6', 1, 4, undefined, { velocity: 0.9, staccato: true }],
  ['B5', 1, 2, undefined, { velocity: 0.9, staccato: true }],
  // Compás 69
  ['C6', 1, 3, undefined, { velocity: 0.96, pedal: false, staccato: true }],
  ['D6', 1, 4, undefined, { velocity: 0.92, staccato: true }],
  ['A5', 1, 1, undefined, { velocity: 0.92, staccato: true }],
  // Compás 70
  ['B5', 1, 2, "¡Fe-", { velocity: 0.94, pedal: false }],
  ['A5', 1, 1, "liz", { velocity: 0.9 }],
  ['F#5', 1, 3, "cum-", { velocity: 0.9 }],
  // Compás 71
  ['G5', 2, 4, "ple!", { velocity: 0.98, pedal: false }],
  ['F#5', 1, 3, undefined, { velocity: 0.94, staccato: true }],
  // Compás 72
  ['G5', 3, 4, "🎂🎉", { velocity: 0.96, pedal: true }],
];

export const CUMPLEANOS_FELIZ_MEDIUM_ITEMS: SongStepInput[] = [
  // Compás 1
  [['F2', 'C3', 'C5'], 1, [5, 2, 3], "🎂 Fanfarria", { velocity: 0.76, pedal: true }],
  ['A4', 1, 1, undefined, { velocity: 0.72, staccato: true }],
  ['C5', 1, 3, undefined, { velocity: 0.72, staccato: true }],
  // Compás 2
  [['C2', 'G2', 'E5'], 2, [5, 2, 5], undefined, { velocity: 0.78, pedal: true }],
  ['C5', 1, 3, undefined, { velocity: 0.74, staccato: true }],
  // Compás 3
  [['Bb1', 'F2', 'D5'], 1, [5, 2, 4], undefined, { velocity: 0.8, pedal: true }],
  ['D5', 1, 4, undefined, { velocity: 0.76, staccato: true }],
  ['F5', 1, 5, undefined, { velocity: 0.76, staccato: true }],
  // Compás 4
  [['F2', 'C3', 'F5'], 3, [5, 2, 5], undefined, { velocity: 0.82, pedal: true }],
  // Compás 5
  [['G2', 'D3', 'D5'], 1, [5, 2, 3], undefined, { velocity: 0.8, pedal: false }],
  [['C2', 'G2', 'C5'], 1, [5, 2, 2], undefined, { velocity: 0.76, staccato: true }],
  [['C2', 'E2', 'E5'], 1, [5, 2, 4], undefined, { velocity: 0.76, staccato: true }],
  // Compás 6
  [['F2', 'C3', 'F5'], 1, [5, 2, 5], undefined, { velocity: 0.78, pedal: true, staccato: true }],
  [['D2', 'A2', 'D5'], 1, [5, 2, 3], undefined, { velocity: 0.74, staccato: true }],
  [['Bb1', 'F2', 'Bb4'], 1, [5, 2, 1], undefined, { velocity: 0.74, staccato: true }],
  // Compás 7
  [['C2', 'G2', 'C5'], 3, [5, 2, 2], undefined, { velocity: 0.76, pedal: true }],
  // Compás 8
  [['F2', 'C3', 'C5'], 2, [5, 2, 2], undefined, { velocity: 0.7, pedal: true }],
  ['C4', 0.5, 1, "Que", { velocity: 0.66, staccato: true }],
  ['C4', 0.5, 1, "los", { velocity: 0.66, staccato: true }],
  // Compás 9
  [['F2', 'C3', 'D4'], 1, [5, 2, 2], "cum-", { velocity: 0.7, pedal: true }],
  [['A2', 'F3', 'C4'], 1, [5, 1, 1], "plas", { velocity: 0.66 }],
  [['C3', 'F3', 'F4'], 1, [5, 2, 5], "fe-", { velocity: 0.66 }],
  // Compás 10
  [['C2', 'G2', 'E4'], 2, [5, 2, 4], "liz,", { velocity: 0.7, pedal: true }],
  ['C4', 0.5, 2, "que", { velocity: 0.66 }],
  ['C4', 0.5, 2, "los", { velocity: 0.66 }],
  // Compás 11
  [['C2', 'G2', 'D4'], 1, [5, 2, 3], "cum-", { velocity: 0.72, pedal: true }],
  [['E2', 'C3', 'C4'], 1, [5, 1, 2], "plas", { velocity: 0.68 }],
  [['G2', 'C3', 'G4'], 1, [5, 2, 5], "fe-", { velocity: 0.68 }],
  // Compás 12
  [['F2', 'C3', 'F4'], 2, [5, 2, 4], "liz,", { velocity: 0.72, pedal: true }],
  ['C4', 0.5, 1, "que", { velocity: 0.68 }],
  ['C4', 0.5, 1, "los", { velocity: 0.68 }],
  // Compás 13
  [['F2', 'C3', 'C5'], 1, [5, 2, 5], "cum-", { velocity: 0.76, pedal: true }],
  [['A2', 'F3', 'A4'], 1, [5, 1, 3], "plas", { velocity: 0.72 }],
  [['C3', 'F3', 'F4'], 1, [5, 2, 1], "muy", { velocity: 0.72 }],
  // Compás 14
  [['Bb1', 'F2', 'E4'], 1, [5, 2, 3], "fe-", { velocity: 0.76, pedal: false }],
  [['D2', 'Bb2', 'D4'], 1, [5, 1, 2], "liz", { velocity: 0.72 }],
  ['Bb4', 0.5, 5, "que", { velocity: 0.72 }],
  ['Bb4', 0.5, 5, "los", { velocity: 0.72 }],
  // Compás 15
  [['F2', 'C3', 'A4'], 1, [5, 2, 4], "cum-", { velocity: 0.74, pedal: false }],
  [['C2', 'G2', 'F4'], 1, [5, 2, 2], "plas", { velocity: 0.7 }],
  [['C2', 'E2', 'G4'], 1, [5, 2, 3], "fe-", { velocity: 0.7 }],
  // Compás 16
  [['F2', 'C3', 'F4'], 2, [5, 2, 2], "liz!", { velocity: 0.74, pedal: true }],
  [['F2', 'C3', 'F4'], 1, [5, 2, 2], undefined, { velocity: 0.7 }],
  // Compás 17
  [['F2', 'C3', 'A4'], 0.5, [5, 2, 4], "🎉 Interludio", { velocity: 0.76, pedal: true, staccato: true }],
  ['C5', 0.5, 5, undefined, { velocity: 0.72, staccato: true }],
  [['A2', 'F3', 'F5'], 1, [5, 1, 4], undefined, { velocity: 0.72, staccato: true }],
  [['C3', 'F3', 'C5'], 1, [5, 2, 1], undefined, { velocity: 0.72, staccato: true }],
  // Compás 18
  [['C2', 'G2', 'Bb4'], 0.5, [5, 2, 3], undefined, { velocity: 0.76, pedal: true, staccato: true }],
  ['D5', 0.5, 5, undefined, { velocity: 0.72, staccato: true }],
  [['E2', 'C3', 'E5'], 1, [5, 1, 2], undefined, { velocity: 0.72, staccato: true }],
  [['G2', 'C3', 'C5'], 1, [5, 2, 1], undefined, { velocity: 0.72, staccato: true }],
  // Compás 19
  [['Bb1', 'F2', 'D5'], 0.5, [5, 2, 2], undefined, { velocity: 0.78, pedal: true, staccato: true }],
  ['F5', 0.5, 4, undefined, { velocity: 0.74, staccato: true }],
  [['D2', 'Bb2', 'G5'], 1, [5, 1, 5], undefined, { velocity: 0.74, staccato: true }],
  [['F2', 'Bb2', 'F5'], 1, [5, 2, 4], undefined, { velocity: 0.74, staccato: true }],
  // Compás 20
  [['F2', 'C3', 'E5'], 1, [5, 2, 3], undefined, { velocity: 0.76, pedal: true, staccato: true }],
  [['A2', 'F3', 'D5'], 1, [5, 1, 2], undefined, { velocity: 0.72, staccato: true }],
  [['C3', 'F3', 'C5'], 1, [5, 2, 1], undefined, { velocity: 0.72, staccato: true }],
  // Compás 21
  [['G2', 'D3', 'Bb4'], 1, [5, 2, 3], undefined, { velocity: 0.74, pedal: true }],
  [['D3', 'G3', 'D5'], 1, [5, 2, 5], undefined, { velocity: 0.7, staccato: true }],
  [['G2', 'D3', 'Bb4'], 1, [5, 2, 3], undefined, { velocity: 0.7, staccato: true }],
  // Compás 22
  [['C2', 'G2', 'C5'], 1, [5, 2, 4], undefined, { velocity: 0.78, pedal: true, staccato: true }],
  [['E2', 'C3', 'E5'], 1, [5, 1, 5], undefined, { velocity: 0.74, staccato: true }],
  [['G2', 'C3', 'G5'], 1, [5, 2, 3], undefined, { velocity: 0.74, staccato: true }],
  // Compás 23
  [['C2', 'G2', 'F5'], 1, [5, 2, 2], undefined, { velocity: 0.76, pedal: true }],
  [['C2', 'E2', 'E5'], 1, [5, 2, 1], undefined, { velocity: 0.72, staccato: true }],
  [['C2', 'G2', 'D5'], 1, [5, 2, 3], undefined, { velocity: 0.72, staccato: true }],
  // Compás 24
  [['F2', 'C3', 'C5'], 2, [5, 2, 2], undefined, { velocity: 0.72, pedal: true }],
  ['C4', 0.5, 1, undefined, { velocity: 0.68, staccato: true }],
  ['C4', 0.5, 1, undefined, { velocity: 0.68, staccato: true }],
  // Compás 25
  [['F2', 'C3', 'D4'], 1, [5, 2, 2], "💃 Vals Var. 1", { velocity: 0.78, pedal: false, staccato: true }],
  [['A2', 'F3', 'C4'], 1, [5, 1, 1], undefined, { velocity: 0.74, staccato: true }],
  [['C3', 'F3', 'F4'], 1, [5, 2, 5], undefined, { velocity: 0.74, staccato: true }],
  // Compás 26
  [['C2', 'G2', 'E4'], 1, [5, 2, 4], undefined, { velocity: 0.78, pedal: false }],
  [['E2', 'C3', 'G4'], 0.5, [5, 1, 5], undefined, { velocity: 0.74, staccato: true }],
  ['F4', 0.5, 4, undefined, { velocity: 0.74, staccato: true }],
  [['C2', 'G2', 'C4'], 0.5, [5, 2, 1], undefined, { velocity: 0.74, staccato: true }],
  ['C4', 0.5, 1, undefined, { velocity: 0.74, staccato: true }],
  // Compás 27
  [['C2', 'G2', 'D4'], 1, [5, 2, 2], undefined, { velocity: 0.8, pedal: false, staccato: true }],
  [['E2', 'C3', 'C4'], 1, [5, 1, 1], undefined, { velocity: 0.76, staccato: true }],
  [['G2', 'C3', 'G4'], 1, [5, 2, 5], undefined, { velocity: 0.76, staccato: true }],
  // Compás 28
  [['F2', 'C3', 'F4'], 1, [5, 2, 4], undefined, { velocity: 0.8, pedal: false }],
  [['A2', 'F3', 'A4'], 0.5, [5, 1, 5], undefined, { velocity: 0.76, staccato: true }],
  ['G4', 0.5, 4, undefined, { velocity: 0.76, staccato: true }],
  [['F2', 'C3', 'C4'], 0.5, [5, 2, 1], undefined, { velocity: 0.76, staccato: true }],
  ['C4', 0.5, 1, undefined, { velocity: 0.76, staccato: true }],
  // Compás 29
  [['F2', 'C3', 'C5'], 1, [5, 2, 5], undefined, { velocity: 0.82, pedal: false, staccato: true }],
  [['A2', 'F3', 'A4'], 1, [5, 1, 3], undefined, { velocity: 0.78, staccato: true }],
  [['C3', 'F3', 'F4'], 1, [5, 2, 1], undefined, { velocity: 0.78, staccato: true }],
  // Compás 30
  [['Bb1', 'F2', 'E4'], 1, [5, 2, 3], undefined, { velocity: 0.82, pedal: false, staccato: true }],
  [['D2', 'Bb2', 'D4'], 1, [5, 1, 2], undefined, { velocity: 0.78, staccato: true }],
  [['Bb1', 'F2', 'Bb4'], 0.5, [5, 2, 5], undefined, { velocity: 0.78, staccato: true }],
  ['Bb4', 0.5, 5, undefined, { velocity: 0.78, staccato: true }],
  // Compás 31
  [['F2', 'C3', 'A4'], 1, [5, 2, 4], undefined, { velocity: 0.8, pedal: false, staccato: true }],
  [['C2', 'G2', 'F4'], 1, [5, 2, 2], undefined, { velocity: 0.76, staccato: true }],
  [['C2', 'E2', 'G4'], 1, [5, 2, 3], undefined, { velocity: 0.76, staccato: true }],
  // Compás 32
  [['F2', 'C3', 'F4'], 2, [5, 2, 2], undefined, { velocity: 0.8, pedal: true }],
  ['C4', 0.5, 3, undefined, { velocity: 0.76, staccato: true }],
  ['C4', 0.5, 3, undefined, { velocity: 0.76, staccato: true }],
  // Compás 33
  [['F2', 'C3', 'D5'], 1, [5, 2, 5], "✨ Octava arriba", { velocity: 0.78, pedal: false, staccato: true }],
  [['A2', 'F3', 'C5'], 1, [5, 1, 4], undefined, { velocity: 0.74, staccato: true }],
  [['C3', 'F3', 'F5'], 1, [5, 2, 5], undefined, { velocity: 0.74, staccato: true }],
  // Compás 34
  [['C2', 'G2', 'E5'], 1, [5, 2, 4], undefined, { velocity: 0.78, pedal: false }],
  [['E2', 'C3', 'G5'], 0.5, [5, 1, 5], undefined, { velocity: 0.74, staccato: true }],
  ['F5', 0.5, 4, undefined, { velocity: 0.74, staccato: true }],
  [['C2', 'G2', 'C5'], 0.5, [5, 2, 1], undefined, { velocity: 0.74, staccato: true }],
  ['C5', 0.5, 1, undefined, { velocity: 0.74, staccato: true }],
  // Compás 35
  [['C2', 'G2', 'D5'], 1, [5, 2, 2], undefined, { velocity: 0.8, pedal: false, staccato: true }],
  [['E2', 'C3', 'C5'], 1, [5, 1, 1], undefined, { velocity: 0.76, staccato: true }],
  [['G2', 'C3', 'G5'], 1, [5, 2, 5], undefined, { velocity: 0.76, staccato: true }],
  // Compás 36
  [['F2', 'C3', 'F5'], 1, [5, 2, 4], undefined, { velocity: 0.8, pedal: false }],
  [['A2', 'F3', 'A5'], 0.5, [5, 1, 5], undefined, { velocity: 0.76, staccato: true }],
  ['G5', 0.5, 4, undefined, { velocity: 0.76, staccato: true }],
  [['F2', 'C3', 'C5'], 0.5, [5, 2, 1], undefined, { velocity: 0.76, staccato: true }],
  ['C5', 0.5, 1, undefined, { velocity: 0.76, staccato: true }],
  // Compás 37
  [['F2', 'C3', 'C6'], 1, [5, 2, 5], undefined, { velocity: 0.82, pedal: false, staccato: true }],
  [['A2', 'F3', 'A5'], 1, [5, 1, 3], undefined, { velocity: 0.78, staccato: true }],
  [['C3', 'F3', 'F5'], 1, [5, 2, 1], undefined, { velocity: 0.78, staccato: true }],
  // Compás 38
  [['Bb1', 'F2', 'E5'], 1, [5, 2, 3], undefined, { velocity: 0.82, pedal: false, staccato: true }],
  [['D2', 'Bb2', 'D5'], 1, [5, 1, 2], undefined, { velocity: 0.78, staccato: true }],
  [['Bb1', 'F2', 'Bb5'], 0.5, [5, 2, 5], undefined, { velocity: 0.78, staccato: true }],
  ['Bb5', 0.5, 5, undefined, { velocity: 0.78, staccato: true }],
  // Compás 39
  [['F2', 'C3', 'A5'], 1, [5, 2, 4], undefined, { velocity: 0.8, pedal: false, staccato: true }],
  [['C2', 'G2', 'F5'], 1, [5, 2, 2], undefined, { velocity: 0.76, staccato: true }],
  [['C2', 'E2', 'G5'], 1, [5, 2, 3], undefined, { velocity: 0.76, staccato: true }],
  // Compás 40
  [['F2', 'C3', 'F5'], 2, [5, 2, 2], undefined, { velocity: 0.8, pedal: true }],
  ['C5', 0.5, 3, undefined, { velocity: 0.76, staccato: true }],
  ['C5', 0.5, 3, undefined, { velocity: 0.76, staccato: true }],
  // Compás 41
  [['F2', 'C3', 'A4'], 2, [5, 2, 1], "🌹 Var. 2", { velocity: 0.72, pedal: true }],
  [['C3', 'G4'], 1, [1, 3], undefined, { velocity: 0.68 }],
  // Compás 42
  [['E2', 'C3', 'G4'], 2, [5, 1, 3], undefined, { velocity: 0.7, pedal: true }],
  [['D2', 'A2', 'F4'], 1, [5, 2, 2], undefined, { velocity: 0.66 }],
  // Compás 43
  [['D2', 'A2', 'F#4'], 2, [5, 2, 3], undefined, { velocity: 0.74, pedal: false }],
  [['F#2', 'D3', 'A4'], 1, [5, 1, 5], undefined, { velocity: 0.7 }],
  // Compás 44
  [['D2', 'A2', 'C5'], 2, [5, 2, 3], undefined, { velocity: 0.76, pedal: true }],
  ['D4', 0.5, 1, undefined, { velocity: 0.72 }],
  ['D4', 0.5, 1, undefined, { velocity: 0.72 }],
  // Compás 45
  [['G2', 'D3', 'E4'], 1, [5, 2, 2], "🎶 ¡Sol Mayor!", { velocity: 0.78, pedal: true }],
  [['B2', 'G3', 'D4'], 1, [5, 1, 1], undefined, { velocity: 0.74 }],
  [['D3', 'G3', 'G4'], 1, [5, 2, 5], undefined, { velocity: 0.74 }],
  // Compás 46
  [['D2', 'A2', 'F#4'], 2, [5, 2, 4], undefined, { velocity: 0.78, pedal: true }],
  ['D4', 0.5, 2, undefined, { velocity: 0.74 }],
  ['D4', 0.5, 2, undefined, { velocity: 0.74 }],
  // Compás 47
  [['D2', 'A2', 'E4'], 1, [5, 2, 3], undefined, { velocity: 0.8, pedal: true }],
  [['F#2', 'D3', 'D4'], 1, [5, 1, 2], undefined, { velocity: 0.76 }],
  [['A2', 'D3', 'A4'], 1, [5, 2, 5], undefined, { velocity: 0.76 }],
  // Compás 48
  [['G2', 'D3', 'G4'], 2, [5, 2, 4], undefined, { velocity: 0.8, pedal: true }],
  ['D4', 0.5, 1, undefined, { velocity: 0.76 }],
  ['D4', 0.5, 1, undefined, { velocity: 0.76 }],
  // Compás 49
  [['G2', 'D3', 'D5'], 1, [5, 2, 5], undefined, { velocity: 0.84, pedal: true }],
  [['B2', 'G3', 'B4'], 1, [5, 1, 3], undefined, { velocity: 0.8 }],
  [['D3', 'G3', 'G4'], 1, [5, 2, 1], undefined, { velocity: 0.8 }],
  // Compás 50
  [['C2', 'G2', 'F#4'], 1, [5, 2, 3], undefined, { velocity: 0.86, pedal: false }],
  [['E2', 'C3', 'E4'], 1, [5, 1, 2], undefined, { velocity: 0.82 }],
  ['C5', 0.5, 5, undefined, { velocity: 0.82 }],
  ['C5', 0.5, 5, undefined, { velocity: 0.82 }],
  // Compás 51
  [['G2', 'D3', 'B4'], 1, [5, 2, 4], undefined, { velocity: 0.84, pedal: false }],
  [['D2', 'A2', 'G4'], 1, [5, 2, 2], undefined, { velocity: 0.8 }],
  [['D2', 'F#2', 'A4'], 1, [5, 2, 3], undefined, { velocity: 0.8 }],
  // Compás 52
  [['G2', 'D3', 'G4'], 2, [5, 2, 2], undefined, { velocity: 0.82, pedal: true }],
  [['G2', 'D3', 'B4'], 1, [5, 2, 4], undefined, { velocity: 0.78 }],
  // Compás 53
  [['C3', 'G3', 'E5'], 1, [5, 2, 5], undefined, { velocity: 0.82, pedal: true }],
  ['D5', 1, 4, undefined, { velocity: 0.78 }],
  ['C5', 1, 3, undefined, { velocity: 0.78 }],
  // Compás 54
  [['G2', 'D3', 'B4'], 1, [5, 2, 2], undefined, { velocity: 0.84, pedal: true }],
  ['C5', 1, 3, undefined, { velocity: 0.8 }],
  ['D5', 1, 4, undefined, { velocity: 0.8 }],
  // Compás 55
  [['A2', 'E3', 'E5'], 1, [5, 2, 5], undefined, { velocity: 0.88, pedal: false }],
  [['D2', 'A2', 'F#5'], 1, [5, 2, 2], undefined, { velocity: 0.84 }],
  [['D2', 'F#2', 'A5'], 1, [5, 2, 4], undefined, { velocity: 0.84 }],
  // Compás 56
  [['D2', 'A2', 'G5'], 2, [5, 2, 3], undefined, { velocity: 0.9, pedal: true }],
  ['D5', 0.5, 2, undefined, { velocity: 0.86 }],
  ['D5', 0.5, 2, undefined, { velocity: 0.86 }],
  // Compás 57
  [['G1', 'D2', 'E5'], 1, [5, 2, 3], "👑 Finale", { velocity: 0.9, pedal: true }],
  [['B2', 'G3', 'D5'], 1, [5, 1, 2], undefined, { velocity: 0.86 }],
  [['D3', 'G3', 'G5'], 1, [5, 2, 5], undefined, { velocity: 0.86 }],
  // Compás 58
  [['D2', 'A2', 'F#5'], 2, [5, 2, 4], undefined, { velocity: 0.9, pedal: true }],
  ['D5', 0.5, 2, undefined, { velocity: 0.86 }],
  ['D5', 0.5, 2, undefined, { velocity: 0.86 }],
  // Compás 59
  [['D2', 'A2', 'E5'], 1, [5, 2, 3], undefined, { velocity: 0.92, pedal: true }],
  [['F#2', 'D3', 'D5'], 1, [5, 1, 2], undefined, { velocity: 0.88 }],
  [['A2', 'D3', 'A5'], 1, [5, 2, 5], undefined, { velocity: 0.88 }],
  // Compás 60
  [['G1', 'D2', 'G5'], 2, [5, 2, 4], undefined, { velocity: 0.92, pedal: true }],
  ['D5', 0.5, 1, undefined, { velocity: 0.88 }],
  ['D5', 0.5, 1, undefined, { velocity: 0.88 }],
  // Compás 61
  [['G1', 'D2', 'D6'], 1, [5, 2, 5], undefined, { velocity: 0.96, pedal: true }],
  [['B2', 'G3', 'B5'], 1, [5, 1, 3], undefined, { velocity: 0.92 }],
  [['D3', 'G3', 'G5'], 1, [5, 2, 1], undefined, { velocity: 0.92 }],
  // Compás 62
  [['C2', 'G2', 'F#5'], 1, [5, 2, 3], undefined, { velocity: 0.96, pedal: false }],
  [['E2', 'C3', 'E5'], 1, [5, 1, 2], undefined, { velocity: 0.92 }],
  [['C2', 'G2', 'C6'], 0.5, [5, 2, 5], undefined, { velocity: 0.92 }],
  ['C6', 0.5, 5, undefined, { velocity: 0.92 }],
  // Compás 63
  [['G1', 'D2', 'B5'], 1, [5, 2, 4], undefined, { velocity: 0.98, pedal: false }],
  [['D2', 'A2', 'G5'], 1, [5, 2, 2], undefined, { velocity: 0.94 }],
  [['D2', 'F#2', 'A5'], 1, [5, 2, 3], undefined, { velocity: 0.94 }],
  // Compás 64
  [['G1', 'D2', 'G5'], 3, [5, 2, 2], undefined, { velocity: 0.94, pedal: true }],
  // Compás 65
  [['C2', 'G2', 'E5'], 0.5, [5, 2, 1], "✨ ¡Felicidades!", { velocity: 0.9, pedal: true, staccato: true }],
  ['G5', 0.5, 3, undefined, { velocity: 0.86, staccato: true }],
  ['C6', 1, 5, undefined, { velocity: 0.86, staccato: true }],
  ['G5', 1, 1, undefined, { velocity: 0.86, staccato: true }],
  // Compás 66
  [['G1', 'D2', 'D5'], 0.5, [5, 2, 2], undefined, { velocity: 0.9, pedal: true, staccato: true }],
  ['G5', 0.5, 5, undefined, { velocity: 0.86, staccato: true }],
  ['B5', 1, 3, undefined, { velocity: 0.86, staccato: true }],
  ['G5', 1, 1, undefined, { velocity: 0.86, staccato: true }],
  // Compás 67
  [['D2', 'A2', 'F#5'], 1, [5, 2, 3], undefined, { velocity: 0.92, pedal: false, staccato: true }],
  [['D2', 'A2', 'A5'], 1, [5, 2, 5], undefined, { velocity: 0.88, staccato: true }],
  [['D2', 'F#2', 'C6'], 1, [5, 2, 3], undefined, { velocity: 0.88, staccato: true }],
  // Compás 68
  [['G1', 'D2', 'B5'], 1, [5, 2, 2], undefined, { velocity: 0.94, pedal: true, staccato: true }],
  [['G2', 'D3', 'D6'], 1, [5, 2, 4], undefined, { velocity: 0.9, staccato: true }],
  [['G2', 'D3', 'B5'], 1, [5, 2, 2], undefined, { velocity: 0.9, staccato: true }],
  // Compás 69
  [['C2', 'G2', 'C6'], 1, [5, 2, 3], undefined, { velocity: 0.96, pedal: true, staccato: true }],
  [['D2', 'A2', 'D6'], 1, [5, 2, 4], undefined, { velocity: 0.92, staccato: true }],
  [['D2', 'F#2', 'A5'], 1, [5, 2, 1], undefined, { velocity: 0.92, staccato: true }],
  // Compás 70
  [['G1', 'D2', 'B5'], 1, [5, 2, 2], "¡Fe-", { velocity: 0.94, pedal: true }],
  [['D2', 'A2', 'A5'], 1, [5, 2, 1], "liz", { velocity: 0.9 }],
  [['D2', 'F#2', 'F#5'], 1, [5, 2, 3], "cum-", { velocity: 0.9 }],
  // Compás 71
  [['G1', 'D2', 'G5'], 2, [5, 2, 4], "ple!", { velocity: 0.98, pedal: true }],
  [['D2', 'A2', 'F#5'], 1, [5, 2, 3], undefined, { velocity: 0.94, staccato: true }],
  // Compás 72
  [['G2', 'D3', 'B4', 'D5', 'G5'], 3, [5, 2, 1, 2, 5], "🎂🎉", { velocity: 0.96, pedal: true }],
];

export const CUMPLEANOS_FELIZ_HARD_ITEMS: SongStepInput[] = [
  // Compás 1
  [['F2', 'C3', 'F3', 'F4', 'A4', 'C5'], 1, [5, 2, 1, 1, 3, 5], "🎂 Fanfarria", { velocity: 0.76, pedal: true }],
  ['A4', 1, 3, undefined, { velocity: 0.72, staccato: true }],
  ['C5', 1, 5, undefined, { velocity: 0.72, staccato: true }],
  // Compás 2
  [['C2', 'G2', 'C3', 'G4', 'Bb4', 'E5'], 2, [5, 2, 1, 1, 2, 5], undefined, { velocity: 0.78, pedal: true }],
  ['C5', 1, 3, undefined, { velocity: 0.74, staccato: true }],
  // Compás 3
  [['Bb1', 'F2', 'Bb2', 'F4', 'Bb4', 'D5'], 1, [5, 2, 1, 1, 3, 5], undefined, { velocity: 0.8, pedal: true }],
  ['D5', 1, 5, undefined, { velocity: 0.76, staccato: true }],
  ['F5', 1, 3, undefined, { velocity: 0.76, staccato: true }],
  // Compás 4
  [['F2', 'C3', 'F3', 'A4', 'C5', 'F5'], 3, [5, 2, 1, 1, 2, 5], undefined, { velocity: 0.82, pedal: true }],
  // Compás 5
  [['G2', 'D3', 'Bb4', 'D5'], 1, [5, 2, 1, 3], undefined, { velocity: 0.8, pedal: false }],
  [['C2', 'G2', 'C5'], 1, [5, 2, 2], undefined, { velocity: 0.76, staccato: true }],
  [['C2', 'E2', 'E5'], 1, [5, 2, 4], undefined, { velocity: 0.76, staccato: true }],
  // Compás 6
  [['F2', 'C3', 'F5'], 1, [5, 2, 5], undefined, { velocity: 0.78, pedal: true, staccato: true }],
  [['D2', 'A2', 'D5'], 1, [5, 2, 3], undefined, { velocity: 0.74, staccato: true }],
  [['Bb1', 'F2', 'Bb4'], 1, [5, 2, 1], undefined, { velocity: 0.74, staccato: true }],
  // Compás 7
  [['C2', 'G2', 'G4', 'Bb4', 'C5'], 3, [5, 2, 1, 2, 4], undefined, { velocity: 0.76, pedal: true }],
  // Compás 8
  [['F2', 'C3', 'A4', 'C5'], 2, [5, 2, 1, 3], undefined, { velocity: 0.7, pedal: true }],
  ['C4', 0.5, 1, "Que", { velocity: 0.66, staccato: true }],
  ['C4', 0.5, 1, "los", { velocity: 0.66, staccato: true }],
  // Compás 9
  [['F2', 'C3', 'D4'], 1, [5, 2, 2], "cum-", { velocity: 0.7, pedal: true }],
  [['A2', 'F3', 'C4'], 1, [5, 1, 1], "plas", { velocity: 0.66 }],
  [['C3', 'F3', 'F4'], 1, [5, 2, 5], "fe-", { velocity: 0.66 }],
  // Compás 10
  [['C2', 'G2', 'E4'], 2, [5, 2, 4], "liz,", { velocity: 0.7, pedal: true }],
  ['C4', 0.5, 2, "que", { velocity: 0.66 }],
  ['C4', 0.5, 2, "los", { velocity: 0.66 }],
  // Compás 11
  [['C2', 'G2', 'D4'], 1, [5, 2, 3], "cum-", { velocity: 0.72, pedal: true }],
  [['E2', 'C3', 'C4'], 1, [5, 1, 2], "plas", { velocity: 0.68 }],
  [['G2', 'C3', 'G4'], 1, [5, 2, 5], "fe-", { velocity: 0.68 }],
  // Compás 12
  [['F2', 'C3', 'F4'], 2, [5, 2, 4], "liz,", { velocity: 0.72, pedal: true }],
  ['C4', 0.5, 1, "que", { velocity: 0.68 }],
  ['C4', 0.5, 1, "los", { velocity: 0.68 }],
  // Compás 13
  [['F2', 'C3', 'C5'], 1, [5, 2, 5], "cum-", { velocity: 0.76, pedal: true }],
  [['A2', 'F3', 'A4'], 1, [5, 1, 3], "plas", { velocity: 0.72 }],
  [['C3', 'F3', 'F4'], 1, [5, 2, 1], "muy", { velocity: 0.72 }],
  // Compás 14
  [['Bb1', 'F2', 'E4'], 1, [5, 2, 3], "fe-", { velocity: 0.76, pedal: false }],
  [['D2', 'Bb2', 'D4'], 1, [5, 1, 2], "liz", { velocity: 0.72 }],
  ['Bb4', 0.5, 5, "que", { velocity: 0.72 }],
  ['Bb4', 0.5, 5, "los", { velocity: 0.72 }],
  // Compás 15
  [['F2', 'C3', 'A4'], 1, [5, 2, 4], "cum-", { velocity: 0.74, pedal: false }],
  [['C2', 'G2', 'F4'], 1, [5, 2, 2], "plas", { velocity: 0.7 }],
  [['C2', 'E2', 'G4'], 1, [5, 2, 3], "fe-", { velocity: 0.7 }],
  // Compás 16
  [['F2', 'C3', 'F3', 'F4'], 2, [5, 2, 1, 2], "liz!", { velocity: 0.74, pedal: true }],
  [['F2', 'C3', 'F4'], 1, [5, 2, 2], undefined, { velocity: 0.7 }],
  // Compás 17
  [['F2', 'C3', 'A4'], 0.5, [5, 2, 4], "🎉 Interludio", { velocity: 0.76, pedal: true, staccato: true }],
  ['C5', 0.5, 5, undefined, { velocity: 0.72, staccato: true }],
  [['A2', 'F3', 'F5'], 1, [5, 1, 4], undefined, { velocity: 0.72, staccato: true }],
  [['C3', 'F3', 'C5'], 1, [5, 2, 1], undefined, { velocity: 0.72, staccato: true }],
  // Compás 18
  [['C2', 'G2', 'Bb4'], 0.5, [5, 2, 3], undefined, { velocity: 0.76, pedal: true, staccato: true }],
  ['D5', 0.5, 5, undefined, { velocity: 0.72, staccato: true }],
  [['E2', 'C3', 'E5'], 1, [5, 1, 2], undefined, { velocity: 0.72, staccato: true }],
  [['G2', 'C3', 'C5'], 1, [5, 2, 1], undefined, { velocity: 0.72, staccato: true }],
  // Compás 19
  [['Bb1', 'F2', 'D5'], 0.5, [5, 2, 2], undefined, { velocity: 0.78, pedal: true, staccato: true }],
  ['F5', 0.5, 4, undefined, { velocity: 0.74, staccato: true }],
  [['D2', 'Bb2', 'G5'], 1, [5, 1, 5], undefined, { velocity: 0.74, staccato: true }],
  [['F2', 'Bb2', 'F5'], 1, [5, 2, 4], undefined, { velocity: 0.74, staccato: true }],
  // Compás 20
  [['F2', 'C3', 'E5'], 1, [5, 2, 3], undefined, { velocity: 0.76, pedal: true, staccato: true }],
  [['A2', 'F3', 'D5'], 1, [5, 1, 2], undefined, { velocity: 0.72, staccato: true }],
  [['C3', 'F3', 'C5'], 1, [5, 2, 1], undefined, { velocity: 0.72, staccato: true }],
  // Compás 21
  [['G2', 'D3', 'Bb4'], 1, [5, 2, 3], undefined, { velocity: 0.74, pedal: true }],
  [['D3', 'G3', 'D5'], 1, [5, 2, 5], undefined, { velocity: 0.7, staccato: true }],
  [['G2', 'D3', 'Bb4'], 1, [5, 2, 3], undefined, { velocity: 0.7, staccato: true }],
  // Compás 22
  [['C2', 'G2', 'C5'], 1, [5, 2, 4], undefined, { velocity: 0.78, pedal: true, staccato: true }],
  [['E2', 'C3', 'E5'], 1, [5, 1, 5], undefined, { velocity: 0.74, staccato: true }],
  [['G2', 'C3', 'G5'], 1, [5, 2, 3], undefined, { velocity: 0.74, staccato: true }],
  // Compás 23
  [['C2', 'G2', 'F5'], 1, [5, 2, 2], undefined, { velocity: 0.76, pedal: true }],
  [['C2', 'E2', 'E5'], 1, [5, 2, 1], undefined, { velocity: 0.72, staccato: true }],
  [['C2', 'G2', 'D5'], 1, [5, 2, 3], undefined, { velocity: 0.72, staccato: true }],
  // Compás 24
  [['F2', 'C3', 'C5'], 2, [5, 2, 2], undefined, { velocity: 0.72, pedal: true }],
  ['C4', 0.5, 1, undefined, { velocity: 0.68, staccato: true }],
  ['C4', 0.5, 1, undefined, { velocity: 0.68, staccato: true }],
  // Compás 25
  [['F2', 'C3', 'D4'], 1, [5, 2, 2], "💃 Vals Var. 1", { velocity: 0.78, pedal: false, staccato: true }],
  [['A2', 'F3', 'C4'], 1, [5, 1, 1], undefined, { velocity: 0.74, staccato: true }],
  [['C3', 'F3', 'F4'], 1, [5, 2, 5], undefined, { velocity: 0.74, staccato: true }],
  // Compás 26
  [['C2', 'G2', 'E4'], 1, [5, 2, 4], undefined, { velocity: 0.78, pedal: false }],
  [['E2', 'C3', 'G4'], 0.5, [5, 1, 5], undefined, { velocity: 0.74, staccato: true }],
  ['F4', 0.5, 4, undefined, { velocity: 0.74, staccato: true }],
  [['C2', 'G2', 'C4'], 0.5, [5, 2, 1], undefined, { velocity: 0.74, staccato: true }],
  ['C4', 0.5, 1, undefined, { velocity: 0.74, staccato: true }],
  // Compás 27
  [['C2', 'G2', 'D4'], 1, [5, 2, 2], undefined, { velocity: 0.8, pedal: false, staccato: true }],
  [['E2', 'C3', 'C4'], 1, [5, 1, 1], undefined, { velocity: 0.76, staccato: true }],
  [['G2', 'C3', 'G4'], 1, [5, 2, 5], undefined, { velocity: 0.76, staccato: true }],
  // Compás 28
  [['F2', 'C3', 'F4'], 1, [5, 2, 4], undefined, { velocity: 0.8, pedal: false }],
  [['A2', 'F3', 'A4'], 0.5, [5, 1, 5], undefined, { velocity: 0.76, staccato: true }],
  ['G4', 0.5, 4, undefined, { velocity: 0.76, staccato: true }],
  [['F2', 'C3', 'C4'], 0.5, [5, 2, 1], undefined, { velocity: 0.76, staccato: true }],
  ['C4', 0.5, 1, undefined, { velocity: 0.76, staccato: true }],
  // Compás 29
  [['F2', 'C3', 'C5'], 1, [5, 2, 5], undefined, { velocity: 0.82, pedal: false, staccato: true }],
  [['A2', 'F3', 'A4'], 1, [5, 1, 3], undefined, { velocity: 0.78, staccato: true }],
  [['C3', 'F3', 'F4'], 1, [5, 2, 1], undefined, { velocity: 0.78, staccato: true }],
  // Compás 30
  [['Bb1', 'F2', 'E4'], 1, [5, 2, 3], undefined, { velocity: 0.82, pedal: false, staccato: true }],
  [['D2', 'Bb2', 'D4'], 1, [5, 1, 2], undefined, { velocity: 0.78, staccato: true }],
  [['Bb1', 'F2', 'Bb4'], 0.5, [5, 2, 5], undefined, { velocity: 0.78, staccato: true }],
  ['Bb4', 0.5, 5, undefined, { velocity: 0.78, staccato: true }],
  // Compás 31
  [['F2', 'C3', 'A4'], 1, [5, 2, 4], undefined, { velocity: 0.8, pedal: false, staccato: true }],
  [['C2', 'G2', 'F4'], 1, [5, 2, 2], undefined, { velocity: 0.76, staccato: true }],
  [['C2', 'E2', 'G4'], 1, [5, 2, 3], undefined, { velocity: 0.76, staccato: true }],
  // Compás 32
  [['F2', 'C3', 'F3', 'F4'], 2, [5, 2, 1, 2], undefined, { velocity: 0.8, pedal: true }],
  ['C4', 0.5, 3, undefined, { velocity: 0.76, staccato: true }],
  ['C4', 0.5, 3, undefined, { velocity: 0.76, staccato: true }],
  // Compás 33
  [['F2', 'C3', 'D5'], 1, [5, 2, 5], "✨ Octava arriba", { velocity: 0.78, pedal: false, staccato: true }],
  [['A2', 'F3', 'C5'], 1, [5, 1, 4], undefined, { velocity: 0.74, staccato: true }],
  [['C3', 'F3', 'F5'], 1, [5, 2, 5], undefined, { velocity: 0.74, staccato: true }],
  // Compás 34
  [['C2', 'G2', 'E5'], 1, [5, 2, 4], undefined, { velocity: 0.78, pedal: false }],
  [['E2', 'C3', 'G5'], 0.5, [5, 1, 5], undefined, { velocity: 0.74, staccato: true }],
  ['F5', 0.5, 4, undefined, { velocity: 0.74, staccato: true }],
  [['C2', 'G2', 'C5'], 0.5, [5, 2, 1], undefined, { velocity: 0.74, staccato: true }],
  ['C5', 0.5, 1, undefined, { velocity: 0.74, staccato: true }],
  // Compás 35
  [['C2', 'G2', 'D5'], 1, [5, 2, 2], undefined, { velocity: 0.8, pedal: false, staccato: true }],
  [['E2', 'C3', 'C5'], 1, [5, 1, 1], undefined, { velocity: 0.76, staccato: true }],
  [['G2', 'C3', 'G5'], 1, [5, 2, 5], undefined, { velocity: 0.76, staccato: true }],
  // Compás 36
  [['F2', 'C3', 'F5'], 1, [5, 2, 4], undefined, { velocity: 0.8, pedal: false }],
  [['A2', 'F3', 'A5'], 0.5, [5, 1, 5], undefined, { velocity: 0.76, staccato: true }],
  ['G5', 0.5, 4, undefined, { velocity: 0.76, staccato: true }],
  [['F2', 'C3', 'C5'], 0.5, [5, 2, 1], undefined, { velocity: 0.76, staccato: true }],
  ['C5', 0.5, 1, undefined, { velocity: 0.76, staccato: true }],
  // Compás 37
  [['F2', 'C3', 'C6'], 1, [5, 2, 5], undefined, { velocity: 0.82, pedal: false, staccato: true }],
  [['A2', 'F3', 'A5'], 1, [5, 1, 3], undefined, { velocity: 0.78, staccato: true }],
  [['C3', 'F3', 'F5'], 1, [5, 2, 1], undefined, { velocity: 0.78, staccato: true }],
  // Compás 38
  [['Bb1', 'F2', 'E5'], 1, [5, 2, 3], undefined, { velocity: 0.82, pedal: false, staccato: true }],
  [['D2', 'Bb2', 'D5'], 1, [5, 1, 2], undefined, { velocity: 0.78, staccato: true }],
  [['Bb1', 'F2', 'Bb5'], 0.5, [5, 2, 5], undefined, { velocity: 0.78, staccato: true }],
  ['Bb5', 0.5, 5, undefined, { velocity: 0.78, staccato: true }],
  // Compás 39
  [['F2', 'C3', 'A5'], 1, [5, 2, 4], undefined, { velocity: 0.8, pedal: false, staccato: true }],
  [['C2', 'G2', 'F5'], 1, [5, 2, 2], undefined, { velocity: 0.76, staccato: true }],
  [['C2', 'E2', 'G5'], 1, [5, 2, 3], undefined, { velocity: 0.76, staccato: true }],
  // Compás 40
  [['F2', 'C3', 'F3', 'F5'], 2, [5, 2, 1, 2], undefined, { velocity: 0.8, pedal: true }],
  ['C5', 0.5, 3, undefined, { velocity: 0.76, staccato: true }],
  ['C5', 0.5, 3, undefined, { velocity: 0.76, staccato: true }],
  // Compás 41
  [['F2', 'C3', 'F3', 'C4', 'A4'], 2, [5, 2, 1, 1, 5], "🌹 Var. 2", { velocity: 0.72, pedal: true }],
  [['C3', 'G4'], 1, [1, 4], undefined, { velocity: 0.68 }],
  // Compás 42
  [['E2', 'C3', 'C4', 'G4'], 2, [5, 1, 1, 4], undefined, { velocity: 0.7, pedal: true }],
  [['D2', 'A2', 'F4'], 1, [5, 2, 3], undefined, { velocity: 0.66 }],
  // Compás 43
  [['D2', 'A2', 'D3', 'D4', 'F#4'], 2, [5, 2, 1, 1, 3], undefined, { velocity: 0.74, pedal: false }],
  [['F#2', 'D3', 'A4'], 1, [5, 1, 5], undefined, { velocity: 0.7 }],
  // Compás 44
  [['D2', 'A2', 'D3', 'F#4', 'C5'], 2, [5, 2, 1, 1, 4], undefined, { velocity: 0.76, pedal: true }],
  ['D4', 0.5, 1, undefined, { velocity: 0.72 }],
  ['D4', 0.5, 1, undefined, { velocity: 0.72 }],
  // Compás 45
  [['G2', 'D3', 'G3', 'B3', 'E4'], 1, [5, 2, 1, 1, 3], "🎶 ¡Sol Mayor!", { velocity: 0.78, pedal: true }],
  [['B2', 'G3', 'D4'], 1, [5, 1, 2], undefined, { velocity: 0.74 }],
  [['D3', 'G3', 'G4'], 1, [5, 2, 5], undefined, { velocity: 0.74 }],
  // Compás 46
  [['D2', 'A2', 'D3', 'D4', 'F#4'], 2, [5, 2, 1, 1, 3], undefined, { velocity: 0.78, pedal: true }],
  ['D4', 0.5, 1, undefined, { velocity: 0.74 }],
  ['D4', 0.5, 1, undefined, { velocity: 0.74 }],
  // Compás 47
  [['D2', 'A2', 'D3', 'C4', 'E4'], 1, [5, 2, 1, 1, 3], undefined, { velocity: 0.8, pedal: true }],
  [['F#2', 'D3', 'D4'], 1, [5, 1, 2], undefined, { velocity: 0.76 }],
  [['A2', 'D3', 'A4'], 1, [5, 2, 5], undefined, { velocity: 0.76 }],
  // Compás 48
  [['G2', 'D3', 'G3', 'B3', 'G4'], 2, [5, 2, 1, 1, 5], undefined, { velocity: 0.8, pedal: true }],
  ['D4', 0.5, 1, undefined, { velocity: 0.76 }],
  ['D4', 0.5, 1, undefined, { velocity: 0.76 }],
  // Compás 49
  [['G2', 'D3', 'G3', 'G4', 'D5'], 1, [5, 2, 1, 1, 4], undefined, { velocity: 0.84, pedal: true }],
  [['B2', 'G3', 'B4'], 1, [5, 1, 2], undefined, { velocity: 0.8 }],
  [['D3', 'G3', 'G4'], 1, [5, 2, 1], undefined, { velocity: 0.8 }],
  // Compás 50
  [['C2', 'G2', 'C3', 'C4', 'F#4'], 1, [5, 2, 1, 1, 4], undefined, { velocity: 0.86, pedal: false }],
  [['E2', 'C3', 'E4'], 1, [5, 1, 3], undefined, { velocity: 0.82 }],
  ['C5', 0.5, 5, undefined, { velocity: 0.82 }],
  ['C5', 0.5, 5, undefined, { velocity: 0.82 }],
  // Compás 51
  [['G2', 'D3', 'G3', 'D4', 'B4'], 1, [5, 2, 1, 1, 5], undefined, { velocity: 0.84, pedal: false }],
  [['D2', 'A2', 'G4'], 1, [5, 2, 3], undefined, { velocity: 0.8 }],
  [['D2', 'F#2', 'A4'], 1, [5, 2, 4], undefined, { velocity: 0.8 }],
  // Compás 52
  [['G2', 'D3', 'G3', 'B3', 'G4'], 2, [5, 2, 1, 1, 5], undefined, { velocity: 0.82, pedal: true }],
  [['G2', 'D3', 'B4'], 1, [5, 2, 3], undefined, { velocity: 0.78 }],
  // Compás 53
  [['C3', 'G3', 'G4', 'E5'], 1, [5, 2, 1, 5], undefined, { velocity: 0.82, pedal: true }],
  ['D5', 1, 4, undefined, { velocity: 0.78 }],
  ['C5', 1, 3, undefined, { velocity: 0.78 }],
  // Compás 54
  [['G2', 'D3', 'D4', 'B4'], 1, [5, 2, 1, 5], undefined, { velocity: 0.84, pedal: true }],
  ['C5', 1, 2, undefined, { velocity: 0.8 }],
  ['D5', 1, 3, undefined, { velocity: 0.8 }],
  // Compás 55
  [['A2', 'E3', 'G4', 'E5'], 1, [5, 2, 1, 5], undefined, { velocity: 0.88, pedal: false }],
  [['D2', 'A2', 'A4', 'F#5'], 1, [5, 2, 1, 5], undefined, { velocity: 0.84 }],
  [['D2', 'F#2', 'D5', 'A5'], 1, [5, 2, 1, 4], undefined, { velocity: 0.84 }],
  // Compás 56
  [['D2', 'A2', 'D3', 'B4', 'G5'], 2, [5, 2, 1, 1, 5], undefined, { velocity: 0.9, pedal: true }],
  ['D5', 0.5, 1, undefined, { velocity: 0.86 }],
  ['D5', 0.5, 1, undefined, { velocity: 0.86 }],
  // Compás 57
  [['G1', 'D2', 'G2', 'G4', 'E5'], 1, [5, 2, 1, 1, 5], "👑 Finale", { velocity: 0.9, pedal: true }],
  [['B2', 'G3', 'G4', 'D5'], 1, [5, 1, 1, 4], undefined, { velocity: 0.86 }],
  [['D3', 'G3', 'B4', 'G5'], 1, [5, 2, 1, 5], undefined, { velocity: 0.86 }],
  // Compás 58
  [['D2', 'A2', 'D3', 'A4', 'F#5'], 2, [5, 2, 1, 1, 5], undefined, { velocity: 0.9, pedal: true }],
  ['D5', 0.5, 3, undefined, { velocity: 0.86 }],
  ['D5', 0.5, 3, undefined, { velocity: 0.86 }],
  // Compás 59
  [['D2', 'A2', 'D3', 'A4', 'E5'], 1, [5, 2, 1, 1, 4], undefined, { velocity: 0.92, pedal: true }],
  [['F#2', 'D3', 'F#4', 'D5'], 1, [5, 1, 1, 5], undefined, { velocity: 0.88 }],
  [['A2', 'D3', 'C5', 'A5'], 1, [5, 2, 1, 5], undefined, { velocity: 0.88 }],
  // Compás 60
  [['G1', 'D2', 'G2', 'B4', 'G5'], 2, [5, 2, 1, 1, 5], undefined, { velocity: 0.92, pedal: true }],
  ['D5', 0.5, 1, undefined, { velocity: 0.88 }],
  ['D5', 0.5, 1, undefined, { velocity: 0.88 }],
  // Compás 61
  [['G1', 'D2', 'G2', 'D5', 'D6'], 1, [5, 2, 1, 1, 5], undefined, { velocity: 0.96, pedal: true }],
  [['B2', 'G3', 'B4', 'B5'], 1, [5, 1, 1, 5], undefined, { velocity: 0.92 }],
  [['D3', 'G3', 'G4', 'G5'], 1, [5, 2, 1, 5], undefined, { velocity: 0.92 }],
  // Compás 62
  [['C2', 'G2', 'C3', 'A4', 'F#5'], 1, [5, 2, 1, 1, 5], undefined, { velocity: 0.96, pedal: false }],
  [['E2', 'C3', 'G4', 'E5'], 1, [5, 1, 1, 5], undefined, { velocity: 0.92 }],
  [['C2', 'G2', 'C5', 'C6'], 0.5, [5, 2, 1, 5], undefined, { velocity: 0.92 }],
  [['C5', 'C6'], 0.5, [1, 5], undefined, { velocity: 0.92 }],
  // Compás 63
  [['G1', 'D2', 'G2', 'B4', 'B5'], 1, [5, 2, 1, 1, 5], undefined, { velocity: 0.98, pedal: false }],
  [['D2', 'A2', 'G4', 'G5'], 1, [5, 2, 1, 5], undefined, { velocity: 0.94 }],
  [['D2', 'F#2', 'A4', 'A5'], 1, [5, 2, 1, 5], undefined, { velocity: 0.94 }],
  // Compás 64
  [['G1', 'D2', 'G2', 'B4', 'G5'], 3, [5, 2, 1, 1, 5], undefined, { velocity: 0.94, pedal: true }],
  // Compás 65
  [['C2', 'G2', 'C3', 'E5'], 0.5, [5, 2, 1, 3], "✨ ¡Felicidades!", { velocity: 0.9, pedal: true, staccato: true }],
  ['G5', 0.5, 5, undefined, { velocity: 0.86, staccato: true }],
  ['C6', 1, 4, undefined, { velocity: 0.86, staccato: true }],
  ['G5', 1, 1, undefined, { velocity: 0.86, staccato: true }],
  // Compás 66
  [['G1', 'D2', 'G2', 'D5'], 0.5, [5, 2, 1, 2], undefined, { velocity: 0.9, pedal: true, staccato: true }],
  ['G5', 0.5, 5, undefined, { velocity: 0.86, staccato: true }],
  ['B5', 1, 3, undefined, { velocity: 0.86, staccato: true }],
  ['G5', 1, 1, undefined, { velocity: 0.86, staccato: true }],
  // Compás 67
  [['D2', 'A2', 'D3', 'F#5'], 1, [5, 2, 1, 3], undefined, { velocity: 0.92, pedal: false, staccato: true }],
  [['D2', 'A2', 'A5'], 1, [5, 2, 5], undefined, { velocity: 0.88, staccato: true }],
  [['D2', 'F#2', 'C6'], 1, [5, 2, 3], undefined, { velocity: 0.88, staccato: true }],
  // Compás 68
  [['G1', 'D2', 'G2', 'B5'], 1, [5, 2, 1, 2], undefined, { velocity: 0.94, pedal: true, staccato: true }],
  [['G2', 'D3', 'D6'], 1, [5, 2, 4], undefined, { velocity: 0.9, staccato: true }],
  [['G2', 'D3', 'B5'], 1, [5, 2, 2], undefined, { velocity: 0.9, staccato: true }],
  // Compás 69
  [['C2', 'G2', 'C3', 'E5', 'C6'], 1, [5, 2, 1, 1, 5], undefined, { velocity: 0.96, pedal: true, staccato: true }],
  [['D2', 'A2', 'F#5', 'D6'], 1, [5, 2, 1, 5], undefined, { velocity: 0.92, staccato: true }],
  [['D2', 'F#2', 'D5', 'A5'], 1, [5, 2, 1, 4], undefined, { velocity: 0.92, staccato: true }],
  // Compás 70
  [['G1', 'D2', 'G2', 'D5', 'B5'], 1, [5, 2, 1, 1, 5], "¡Fe-", { velocity: 0.94, pedal: true }],
  [['D2', 'A2', 'C5', 'A5'], 1, [5, 2, 1, 5], "liz", { velocity: 0.9 }],
  [['D2', 'F#2', 'A4', 'F#5'], 1, [5, 2, 1, 5], "cum-", { velocity: 0.9 }],
  // Compás 71
  [['G1', 'D2', 'G2', 'G4', 'B4', 'D5', 'G5'], 2, [5, 2, 1, 1, 2, 3, 5], "ple!", { velocity: 0.98, pedal: true }],
  [['D2', 'A2', 'F#5'], 1, [5, 2, 4], undefined, { velocity: 0.94, staccato: true }],
  // Compás 72
  [['G1', 'D2', 'G2', 'G4', 'B4', 'D5', 'G5'], 3, [5, 2, 1, 1, 2, 3, 5], "🎂🎉", { velocity: 0.96, pedal: true }],
];
