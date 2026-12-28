import type { SongStepInput } from '../../songbookHelper';

/**
 * C418 — Sweden (Minecraft Calm 3) en Re mayor original.
 * Forma completa (60 compases en 4/4):
 *   Amanecer -> Voces en expansión -> Primera ola armónica -> Pausa serena
 *   -> Gran clímax luminoso -> Regreso al motivo -> Coda al amanecer.
 */

export const MINECRAFT_SWEDEN_EASY_BPM = 68;
export const MINECRAFT_SWEDEN_BPM = 72;
export const MINECRAFT_SWEDEN_HARD_BPM = 76;

export const MINECRAFT_SWEDEN_EASY_ITEMS: SongStepInput[] = [
  // Compás 1
  ['F#4', 2, 3, "⛏️ Amanecer", { velocity: 0.4, pedal: true }],
  ['A4', 2, 5, undefined, { velocity: 0.36 }],
  // Compás 2
  ['D5', 2, 4, undefined, { velocity: 0.42, pedal: true }],
  ['A4', 2, 1, undefined, { velocity: 0.38 }],
  // Compás 3
  ['B4', 2, 2, undefined, { velocity: 0.42, pedal: true }],
  ['A4', 2, 1, undefined, { velocity: 0.38 }],
  // Compás 4
  ['F#4', 2, 3, undefined, { velocity: 0.4, pedal: true }],
  ['D4', 2, 1, undefined, { velocity: 0.36 }],
  // Compás 5
  ['G4', 2, 5, undefined, { velocity: 0.4, pedal: true }],
  ['F#4', 2, 4, undefined, { velocity: 0.36 }],
  // Compás 6
  ['E4', 2, 3, undefined, { velocity: 0.42, pedal: true }],
  ['F#4', 2, 4, undefined, { velocity: 0.38 }],
  // Compás 7
  ['E4', 2, 3, undefined, { velocity: 0.44, pedal: true }],
  ['A4', 2, 5, undefined, { velocity: 0.4 }],
  // Compás 8
  ['F#4', 2, 3, undefined, { velocity: 0.4, pedal: true }],
  ['D4', 2, 1, undefined, { velocity: 0.36 }],
  // Compás 9
  ['F#4', 1, 3, "🌤️ Voces", { velocity: 0.5, pedal: true }],
  ['A4', 1, 5, undefined, { velocity: 0.46 }],
  ['D5', 1, 4, undefined, { velocity: 0.46 }],
  ['A4', 1, 1, undefined, { velocity: 0.46 }],
  // Compás 10
  ['B4', 1, 2, undefined, { velocity: 0.5, pedal: true }],
  ['A4', 1, 1, undefined, { velocity: 0.46 }],
  ['F#4', 1, 3, undefined, { velocity: 0.46 }],
  ['D4', 1, 1, undefined, { velocity: 0.46 }],
  // Compás 11
  ['G4', 1, 5, undefined, { velocity: 0.5, pedal: true }],
  ['F#4', 1, 4, undefined, { velocity: 0.46 }],
  ['E4', 1, 3, undefined, { velocity: 0.46 }],
  ['F#4', 1, 4, undefined, { velocity: 0.46 }],
  // Compás 12
  ['E4', 2, 3, undefined, { velocity: 0.5, pedal: true }],
  ['A4', 2, 5, undefined, { velocity: 0.46 }],
  // Compás 13
  ['F#4', 1, 3, undefined, { velocity: 0.54, pedal: true }],
  ['A4', 1, 5, undefined, { velocity: 0.5 }],
  ['E5', 1, 4, undefined, { velocity: 0.5 }],
  ['D5', 1, 3, undefined, { velocity: 0.5 }],
  // Compás 14
  ['B4', 2, 1, undefined, { velocity: 0.52, pedal: true }],
  ['F#4', 2, 2, undefined, { velocity: 0.48 }],
  // Compás 15
  ['G4', 1, 3, undefined, { velocity: 0.5, pedal: true }],
  ['A4', 1, 4, undefined, { velocity: 0.46 }],
  ['B4', 1, 5, undefined, { velocity: 0.46 }],
  ['A4', 1, 4, undefined, { velocity: 0.46 }],
  // Compás 16
  ['E4', 2, 1, undefined, { velocity: 0.47, pedal: true }],
  ['D4', 2, 3, undefined, { velocity: 0.43 }],
  // Compás 17
  ['G5', 1, 5, "🌲 Brisa", { velocity: 0.6, pedal: true }],
  ['F#5', 1, 4, undefined, { velocity: 0.56 }],
  ['D5', 1, 2, undefined, { velocity: 0.56 }],
  ['A4', 1, 3, undefined, { velocity: 0.56 }],
  // Compás 18
  ['F#5', 1, 5, undefined, { velocity: 0.62, pedal: true }],
  ['E5', 1, 4, undefined, { velocity: 0.58 }],
  ['D5', 1, 3, undefined, { velocity: 0.58 }],
  ['A4', 1, 2, undefined, { velocity: 0.58 }],
  // Compás 19
  ['B4', 2, 3, undefined, { velocity: 0.6, pedal: true }],
  ['D5', 1, 5, undefined, { velocity: 0.56 }],
  ['B4', 1, 3, undefined, { velocity: 0.56 }],
  // Compás 20
  ['A4', 2, 2, undefined, { velocity: 0.58, pedal: true }],
  ['B4', 1, 3, undefined, { velocity: 0.54 }],
  ['A4', 1, 2, undefined, { velocity: 0.54 }],
  // Compás 21
  ['E5', 1, 5, undefined, { velocity: 0.62, pedal: true }],
  ['D5', 1, 4, undefined, { velocity: 0.58 }],
  ['B4', 1, 2, undefined, { velocity: 0.58 }],
  ['G4', 1, 1, undefined, { velocity: 0.58 }],
  // Compás 22
  ['F#5', 2, 5, undefined, { velocity: 0.64, pedal: true }],
  ['E5', 1, 4, undefined, { velocity: 0.6 }],
  ['C#5', 1, 2, undefined, { velocity: 0.6 }],
  // Compás 23
  ['G5', 2, 5, undefined, { velocity: 0.66, pedal: true }],
  ['F#5', 1, 4, undefined, { velocity: 0.62 }],
  ['E5', 1, 3, undefined, { velocity: 0.62 }],
  // Compás 24
  ['E5', 2, 3, undefined, { velocity: 0.58, pedal: true }],
  ['E5', 2, 3, undefined, { velocity: 0.54 }],
  // Compás 25
  ['F#5', 2, 4, "🌙 Calma", { velocity: 0.38, pedal: true }],
  ['E5', 2, 3, undefined, { velocity: 0.34 }],
  // Compás 26
  ['D5', 2, 2, undefined, { velocity: 0.36, pedal: true }],
  ['A4', 2, 3, undefined, { velocity: 0.32 }],
  // Compás 27
  ['B4', 2, 4, undefined, { velocity: 0.34, pedal: true }],
  ['D5', 2, 5, undefined, { velocity: 0.3 }],
  // Compás 28
  ['C#5', 2, 4, undefined, { velocity: 0.36, pedal: true }],
  ['E5', 2, 5, undefined, { velocity: 0.32 }],
  // Compás 29
  ['F#5', 2, 2, undefined, { velocity: 0.38, pedal: true }],
  ['A5', 2, 4, undefined, { velocity: 0.34 }],
  // Compás 30
  ['F#5', 2, 2, undefined, { velocity: 0.36, pedal: true }],
  ['D5', 2, 1, undefined, { velocity: 0.32 }],
  // Compás 31
  ['B4', 2, 3, undefined, { velocity: 0.32, pedal: true }],
  ['G4', 2, 1, undefined, { velocity: 0.28 }],
  // Compás 32
  ['A4', 4, 2, undefined, { velocity: 0.32, pedal: true }],
  // Compás 33
  ['D5', 1, 5, "✨ Horizonte", { velocity: 0.68, pedal: true }],
  ['F#5', 1, 3, undefined, { velocity: 0.64 }],
  ['A5', 1, 5, undefined, { velocity: 0.64 }],
  ['F#5', 1, 3, undefined, { velocity: 0.64 }],
  // Compás 34
  ['B5', 1, 5, undefined, { velocity: 0.72, pedal: true }],
  ['A5', 1, 4, undefined, { velocity: 0.68 }],
  ['F#5', 1, 2, undefined, { velocity: 0.68 }],
  ['D5', 1, 1, undefined, { velocity: 0.68 }],
  // Compás 35
  ['G5', 1, 5, undefined, { velocity: 0.76, pedal: true }],
  ['A5', 1, 2, undefined, { velocity: 0.72 }],
  ['B5', 1, 3, undefined, { velocity: 0.72 }],
  ['A5', 1, 2, undefined, { velocity: 0.72 }],
  // Compás 36
  ['A5', 2, 2, undefined, { velocity: 0.78, pedal: true }],
  ['G5', 1, 1, undefined, { velocity: 0.74 }],
  ['F#5', 1, 3, undefined, { velocity: 0.74 }],
  // Compás 37
  ['D6', 1, 5, undefined, { velocity: 0.82, pedal: true }],
  ['C#6', 1, 4, undefined, { velocity: 0.78 }],
  ['A5', 1, 2, undefined, { velocity: 0.78 }],
  ['F#5', 1, 1, undefined, { velocity: 0.78 }],
  // Compás 38
  ['B5', 1, 5, undefined, { velocity: 0.8, pedal: true }],
  ['A5', 1, 4, undefined, { velocity: 0.76 }],
  ['F#5', 1, 2, undefined, { velocity: 0.76 }],
  ['E5', 1, 1, undefined, { velocity: 0.76 }],
  // Compás 39
  ['G5', 2, 3, undefined, { velocity: 0.76, pedal: true }],
  ['A5', 2, 4, undefined, { velocity: 0.72 }],
  // Compás 40
  ['E5', 1, 1, undefined, { velocity: 0.72, pedal: true }],
  ['F#5', 1, 2, undefined, { velocity: 0.68 }],
  ['G5', 1, 3, undefined, { velocity: 0.68 }],
  ['E5', 1, 1, undefined, { velocity: 0.68 }],
  // Compás 41
  ['F#5', 2, 2, undefined, { velocity: 0.68, pedal: true }],
  ['E5', 2, 1, undefined, { velocity: 0.64 }],
  // Compás 42
  ['G5', 2, 3, undefined, { velocity: 0.64, pedal: true }],
  ['F#5', 2, 2, undefined, { velocity: 0.6 }],
  // Compás 43
  ['E5', 2, 1, undefined, { velocity: 0.58, pedal: true }],
  ['D5', 1, 3, undefined, { velocity: 0.54 }],
  ['C#5', 1, 2, undefined, { velocity: 0.54 }],
  // Compás 44
  ['D5', 4, 3, undefined, { velocity: 0.54, pedal: true }],
  // Compás 45
  ['C#5', 1, 2, "🏡 Regreso", { velocity: 0.48, pedal: true }],
  ['A4', 1, 1, undefined, { velocity: 0.44 }],
  ['D5', 1, 5, undefined, { velocity: 0.44 }],
  ['A4', 1, 1, undefined, { velocity: 0.44 }],
  // Compás 46
  ['B4', 1, 2, undefined, { velocity: 0.48, pedal: true }],
  ['A4', 1, 1, undefined, { velocity: 0.44 }],
  ['F#4', 1, 3, undefined, { velocity: 0.44 }],
  ['D4', 1, 1, undefined, { velocity: 0.44 }],
  // Compás 47
  ['G4', 1, 5, undefined, { velocity: 0.48, pedal: true }],
  ['F#4', 1, 4, undefined, { velocity: 0.44 }],
  ['E4', 1, 3, undefined, { velocity: 0.44 }],
  ['F#4', 1, 4, undefined, { velocity: 0.44 }],
  // Compás 48
  ['A4', 2, 5, undefined, { velocity: 0.48, pedal: true }],
  ['A4', 2, 5, undefined, { velocity: 0.44 }],
  // Compás 49
  ['D5', 1, 4, undefined, { velocity: 0.52, pedal: true }],
  ['A4', 1, 1, undefined, { velocity: 0.48 }],
  ['E5', 1, 5, undefined, { velocity: 0.48 }],
  ['D5', 1, 4, undefined, { velocity: 0.48 }],
  // Compás 50
  ['B4', 2, 2, undefined, { velocity: 0.5, pedal: true }],
  ['F#4', 2, 3, undefined, { velocity: 0.46 }],
  // Compás 51
  ['G4', 1, 4, undefined, { velocity: 0.48, pedal: true }],
  ['A4', 1, 5, undefined, { velocity: 0.44 }],
  ['B4', 1, 2, undefined, { velocity: 0.44 }],
  ['A4', 1, 1, undefined, { velocity: 0.44 }],
  // Compás 52
  ['E4', 2, 2, undefined, { velocity: 0.45, pedal: true }],
  ['D5', 2, 5, undefined, { velocity: 0.41 }],
  // Compás 53
  ['A4', 2, 1, "🌅 Final", { velocity: 0.44, pedal: true }],
  ['D5', 2, 5, undefined, { velocity: 0.4 }],
  // Compás 54
  ['F#4', 2, 1, undefined, { velocity: 0.4, pedal: true }],
  ['B4', 2, 5, undefined, { velocity: 0.36 }],
  // Compás 55
  ['G4', 2, 3, undefined, { velocity: 0.38, pedal: true }],
  ['F#4', 2, 2, undefined, { velocity: 0.34 }],
  // Compás 56
  ['E4', 2, 1, undefined, { velocity: 0.36, pedal: true }],
  ['A4', 2, 5, undefined, { velocity: 0.32 }],
  // Compás 57
  ['F#4', 1, 3, undefined, { velocity: 0.34, pedal: true }],
  ['A4', 1, 5, undefined, { velocity: 0.3 }],
  ['D5', 1, 4, undefined, { velocity: 0.3 }],
  ['F#5', 1, 5, undefined, { velocity: 0.3 }],
  // Compás 58
  ['B4', 2, 1, undefined, { velocity: 0.32, pedal: true }],
  ['A4', 2, 3, undefined, { velocity: 0.28 }],
  // Compás 59
  ['E4', 2, 2, undefined, { velocity: 0.3, pedal: true }],
  ['F#4', 2, 3, undefined, { velocity: 0.26 }],
  // Compás 60
  ['D5', 4, 5, "✨", { velocity: 0.28, pedal: true }],
];

export const MINECRAFT_SWEDEN_MEDIUM_ITEMS: SongStepInput[] = [
  // Compás 1
  [['D3', 'A3', 'F#4'], 2, [5, 2, 3], "⛏️ Amanecer", { velocity: 0.4, pedal: true, hands: ['left', 'left', 'right'] }],
  [['A3', 'A4'], 2, [1, 5], undefined, { velocity: 0.36, hands: ['left', 'right'] }],
  // Compás 2
  [['D3', 'A3', 'D5'], 2, [5, 2, 4], undefined, { velocity: 0.42, pedal: true, hands: ['left', 'left', 'right'] }],
  ['A4', 2, 1, undefined, { velocity: 0.38 }],
  // Compás 3
  [['B2', 'F#3', 'B4'], 2, [5, 2, 2], undefined, { velocity: 0.42, pedal: true }],
  ['A4', 2, 1, undefined, { velocity: 0.38 }],
  // Compás 4
  [['B2', 'F#3', 'F#4'], 2, [5, 2, 3], undefined, { velocity: 0.4, pedal: true }],
  ['D4', 2, 1, undefined, { velocity: 0.36 }],
  // Compás 5
  [['G2', 'D3', 'G4'], 2, [5, 2, 5], undefined, { velocity: 0.4, pedal: true }],
  ['F#4', 2, 4, undefined, { velocity: 0.36 }],
  // Compás 6
  [['G2', 'D3', 'E4'], 2, [5, 2, 3], undefined, { velocity: 0.42, pedal: true }],
  ['F#4', 2, 4, undefined, { velocity: 0.38 }],
  // Compás 7
  [['A2', 'E3', 'E4'], 2, [5, 2, 3], undefined, { velocity: 0.44, pedal: true }],
  ['A4', 2, 5, undefined, { velocity: 0.4 }],
  // Compás 8
  [['D3', 'A3', 'F#4'], 2, [5, 2, 3], undefined, { velocity: 0.4, pedal: true, hands: ['left', 'left', 'right'] }],
  [['D3', 'D4'], 2, [5, 1], undefined, { velocity: 0.36 }],
  // Compás 9
  [['D3', 'A3', 'F#4'], 1, [5, 2, 3], "🌤️ Voces", { velocity: 0.5, pedal: true, hands: ['left', 'left', 'right'] }],
  ['A4', 1, 5, undefined, { velocity: 0.46 }],
  [['D3', 'D5'], 1, [5, 4], undefined, { velocity: 0.46 }],
  ['A4', 1, 1, undefined, { velocity: 0.46 }],
  // Compás 10
  [['B2', 'F#3', 'B4'], 1, [5, 2, 2], undefined, { velocity: 0.5, pedal: true }],
  ['A4', 1, 1, undefined, { velocity: 0.46 }],
  [['F#3', 'F#4'], 1, [1, 3], undefined, { velocity: 0.46 }],
  ['D4', 1, 1, undefined, { velocity: 0.46 }],
  // Compás 11
  [['G2', 'D3', 'G4'], 1, [5, 2, 5], undefined, { velocity: 0.5, pedal: true }],
  ['F#4', 1, 4, undefined, { velocity: 0.46 }],
  [['D3', 'E4'], 1, [1, 3], undefined, { velocity: 0.46 }],
  ['F#4', 1, 4, undefined, { velocity: 0.46 }],
  // Compás 12
  [['A2', 'E3', 'E4'], 2, [5, 2, 3], undefined, { velocity: 0.5, pedal: true }],
  [['E3', 'A4'], 2, [1, 5], undefined, { velocity: 0.46 }],
  // Compás 13
  [['D3', 'A3', 'F#4'], 1, [5, 2, 3], undefined, { velocity: 0.54, pedal: true, hands: ['left', 'left', 'right'] }],
  ['A4', 1, 5, undefined, { velocity: 0.5 }],
  [['D3', 'E5'], 1, [5, 4], undefined, { velocity: 0.5 }],
  ['D5', 1, 3, undefined, { velocity: 0.5 }],
  // Compás 14
  [['B2', 'F#3', 'B4'], 2, [5, 2, 1], undefined, { velocity: 0.52, pedal: true }],
  [['F#3', 'F#4'], 2, [1, 2], undefined, { velocity: 0.48 }],
  // Compás 15
  [['G2', 'D3', 'G4'], 1, [5, 2, 3], undefined, { velocity: 0.5, pedal: true }],
  ['A4', 1, 4, undefined, { velocity: 0.46 }],
  [['G2', 'B4'], 1, [5, 5], undefined, { velocity: 0.46 }],
  ['A4', 1, 4, undefined, { velocity: 0.46 }],
  // Compás 16
  [['A2', 'E3', 'E4'], 2, [5, 2, 1], undefined, { velocity: 0.47, pedal: true }],
  [['D3', 'D4'], 2, [1, 3], undefined, { velocity: 0.43 }],
  // Compás 17
  [['G1', 'D2', 'D5', 'G5'], 1, [5, 2, 1, 3], "🌲 Brisa", { velocity: 0.6, pedal: true }],
  ['F#5', 1, 2, undefined, { velocity: 0.56 }],
  [['D2', 'B2', 'D5'], 1, [5, 1, 1], undefined, { velocity: 0.56 }],
  ['A4', 1, 2, undefined, { velocity: 0.56 }],
  // Compás 18
  [['D2', 'A2', 'D5', 'F#5'], 1, [5, 2, 1, 3], undefined, { velocity: 0.62, pedal: true }],
  ['E5', 1, 2, undefined, { velocity: 0.58 }],
  [['A2', 'F#3', 'D5'], 1, [5, 1, 1], undefined, { velocity: 0.58 }],
  ['A4', 1, 2, undefined, { velocity: 0.58 }],
  // Compás 19
  [['B1', 'F#2', 'F#4', 'B4'], 2, [5, 2, 1, 3], undefined, { velocity: 0.6, pedal: true }],
  [['F#2', 'D3', 'D5'], 1, [5, 1, 5], undefined, { velocity: 0.56 }],
  ['B4', 1, 3, undefined, { velocity: 0.56 }],
  // Compás 20
  [['A1', 'E2', 'E4', 'A4'], 2, [5, 2, 1, 3], undefined, { velocity: 0.58, pedal: true }],
  [['E2', 'C#3', 'B4'], 1, [5, 1, 4], undefined, { velocity: 0.54 }],
  ['A4', 1, 3, undefined, { velocity: 0.54 }],
  // Compás 21
  [['E2', 'B2', 'B4', 'E5'], 1, [5, 2, 1, 3], undefined, { velocity: 0.62, pedal: true }],
  ['D5', 1, 2, undefined, { velocity: 0.58 }],
  [['B2', 'G3', 'B4'], 1, [5, 1, 1], undefined, { velocity: 0.58 }],
  ['G4', 1, 3, undefined, { velocity: 0.58 }],
  // Compás 22
  [['F#2', 'C#3', 'C#5', 'F#5'], 2, [5, 2, 1, 3], undefined, { velocity: 0.64, pedal: true }],
  [['C#3', 'A3', 'E5'], 1, [5, 1, 2], undefined, { velocity: 0.6, hands: ['left', 'left', 'right'] }],
  ['C#5', 1, 1, undefined, { velocity: 0.6 }],
  // Compás 23
  [['G1', 'D2', 'D5', 'G5'], 2, [5, 2, 1, 3], undefined, { velocity: 0.66, pedal: true }],
  [['D2', 'B2', 'F#5'], 1, [5, 1, 2], undefined, { velocity: 0.62 }],
  ['E5', 1, 1, undefined, { velocity: 0.62 }],
  // Compás 24
  [['A1', 'E2', 'C#5', 'E5'], 2, [5, 2, 1, 3], undefined, { velocity: 0.58, pedal: true }],
  [['A1', 'E2', 'A4', 'E5'], 2, [5, 2, 1, 4], undefined, { velocity: 0.54 }],
  // Compás 25
  [['D3', 'A3', 'F#5'], 2, [5, 2, 5], "🌙 Calma", { velocity: 0.38, pedal: true, hands: ['left', 'left', 'right'] }],
  ['E5', 2, 4, undefined, { velocity: 0.34 }],
  // Compás 26
  [['B2', 'F#3', 'D5'], 2, [5, 2, 3], undefined, { velocity: 0.36, pedal: true }],
  ['A4', 2, 2, undefined, { velocity: 0.32 }],
  // Compás 27
  [['G2', 'D3', 'B4'], 2, [5, 2, 3], undefined, { velocity: 0.34, pedal: true }],
  ['D5', 2, 5, undefined, { velocity: 0.3 }],
  // Compás 28
  [['A2', 'E3', 'C#5'], 2, [5, 2, 4], undefined, { velocity: 0.36, pedal: true }],
  ['E5', 2, 5, undefined, { velocity: 0.32 }],
  // Compás 29
  [['D3', 'A3', 'F#5'], 2, [5, 2, 2], undefined, { velocity: 0.38, pedal: true, hands: ['left', 'left', 'right'] }],
  ['A5', 2, 4, undefined, { velocity: 0.34 }],
  // Compás 30
  [['B2', 'F#3', 'F#5'], 2, [5, 2, 2], undefined, { velocity: 0.36, pedal: true }],
  ['D5', 2, 1, undefined, { velocity: 0.32 }],
  // Compás 31
  [['G2', 'D3', 'B4'], 2, [5, 2, 3], undefined, { velocity: 0.32, pedal: true }],
  ['G4', 2, 1, undefined, { velocity: 0.28 }],
  // Compás 32
  [['A2', 'E3', 'A4'], 4, [5, 2, 2], undefined, { velocity: 0.32, pedal: true }],
  // Compás 33
  [['D2', 'A2', 'A4', 'D5'], 1, [5, 2, 1, 3], "✨ Horizonte", { velocity: 0.68, pedal: true }],
  ['F#5', 1, 5, undefined, { velocity: 0.64 }],
  [['A2', 'F#3', 'A5'], 1, [5, 1, 3], undefined, { velocity: 0.64 }],
  ['F#5', 1, 1, undefined, { velocity: 0.64 }],
  // Compás 34
  [['B1', 'F#2', 'F#5', 'B5'], 1, [5, 2, 1, 3], undefined, { velocity: 0.72, pedal: true }],
  ['A5', 1, 2, undefined, { velocity: 0.68 }],
  [['F#2', 'D3', 'F#5'], 1, [5, 1, 1], undefined, { velocity: 0.68 }],
  ['D5', 1, 3, undefined, { velocity: 0.68 }],
  // Compás 35
  [['G1', 'D2', 'D5', 'G5'], 1, [5, 2, 1, 3], undefined, { velocity: 0.76, pedal: true }],
  ['A5', 1, 4, undefined, { velocity: 0.72 }],
  [['D2', 'B2', 'B5'], 1, [5, 1, 5], undefined, { velocity: 0.72 }],
  ['A5', 1, 4, undefined, { velocity: 0.72 }],
  // Compás 36
  [['A1', 'E2', 'E5', 'A5'], 2, [5, 2, 1, 3], undefined, { velocity: 0.78, pedal: true }],
  [['E2', 'C#3', 'E5', 'G5'], 1, [5, 1, 1, 3], undefined, { velocity: 0.74 }],
  ['F#5', 1, 2, undefined, { velocity: 0.74 }],
  // Compás 37
  [['D2', 'A2', 'A5', 'D6'], 1, [5, 2, 1, 3], undefined, { velocity: 0.82, pedal: true }],
  ['C#6', 1, 2, undefined, { velocity: 0.78 }],
  [['A2', 'F#3', 'A5'], 1, [5, 1, 1], undefined, { velocity: 0.78 }],
  ['F#5', 1, 3, undefined, { velocity: 0.78 }],
  // Compás 38
  [['B1', 'F#2', 'F#5', 'B5'], 1, [5, 2, 1, 3], undefined, { velocity: 0.8, pedal: true }],
  ['A5', 1, 2, undefined, { velocity: 0.76 }],
  [['F#2', 'D3', 'F#5'], 1, [5, 1, 1], undefined, { velocity: 0.76 }],
  ['E5', 1, 3, undefined, { velocity: 0.76 }],
  // Compás 39
  [['G1', 'D2', 'D5', 'G5'], 2, [5, 2, 1, 3], undefined, { velocity: 0.76, pedal: true }],
  [['D2', 'B2', 'D5', 'A5'], 2, [5, 1, 1, 4], undefined, { velocity: 0.72 }],
  // Compás 40
  [['E2', 'B2', 'B4', 'E5'], 1, [5, 2, 1, 3], undefined, { velocity: 0.72, pedal: true }],
  ['F#5', 1, 4, undefined, { velocity: 0.68 }],
  [['B2', 'G3', 'G5'], 1, [5, 1, 5], undefined, { velocity: 0.68 }],
  ['E5', 1, 3, undefined, { velocity: 0.68 }],
  // Compás 41
  [['F#2', 'C#3', 'C#5', 'F#5'], 2, [5, 2, 1, 3], undefined, { velocity: 0.68, pedal: true }],
  [['C#3', 'A3', 'A4', 'E5'], 2, [5, 1, 1, 4], undefined, { velocity: 0.64, hands: ['left', 'left', 'right', 'right'] }],
  // Compás 42
  [['G1', 'D2', 'D5', 'G5'], 2, [5, 2, 1, 3], undefined, { velocity: 0.64, pedal: true }],
  [['D2', 'B2', 'F#5'], 2, [5, 1, 2], undefined, { velocity: 0.6 }],
  // Compás 43
  [['A1', 'E2', 'C#5', 'E5'], 2, [5, 2, 1, 3], undefined, { velocity: 0.58, pedal: true }],
  [['A1', 'E2', 'D5'], 1, [5, 2, 2], undefined, { velocity: 0.54 }],
  ['C#5', 1, 1, undefined, { velocity: 0.54 }],
  // Compás 44
  [['D2', 'A2', 'A4', 'D5'], 4, [5, 2, 1, 3], undefined, { velocity: 0.54, pedal: true }],
  // Compás 45
  [['D2', 'A2', 'A4', 'C#5'], 1, [5, 2, 1, 3], "🏡 Regreso", { velocity: 0.48, pedal: true }],
  ['A4', 1, 1, undefined, { velocity: 0.44 }],
  [['A2', 'E3', 'D5'], 1, [5, 2, 5], undefined, { velocity: 0.44 }],
  ['A4', 1, 1, undefined, { velocity: 0.44 }],
  // Compás 46
  [['B1', 'F#2', 'A4', 'B4'], 1, [5, 2, 1, 2], undefined, { velocity: 0.48, pedal: true }],
  ['A4', 1, 1, undefined, { velocity: 0.44 }],
  [['F#2', 'D3', 'F#4'], 1, [5, 1, 3], undefined, { velocity: 0.44 }],
  ['D4', 1, 1, undefined, { velocity: 0.44 }],
  // Compás 47
  [['G1', 'D2', 'D4', 'G4'], 1, [5, 2, 1, 3], undefined, { velocity: 0.48, pedal: true }],
  ['F#4', 1, 2, undefined, { velocity: 0.44 }],
  [['D2', 'B2', 'E4'], 1, [5, 1, 1], undefined, { velocity: 0.44 }],
  ['F#4', 1, 2, undefined, { velocity: 0.44 }],
  // Compás 48
  [['A1', 'E2', 'E4', 'A4'], 2, [5, 2, 1, 3], undefined, { velocity: 0.48, pedal: true }],
  [['E2', 'C#3', 'E4', 'A4'], 2, [5, 1, 1, 3], undefined, { velocity: 0.44 }],
  // Compás 49
  [['D2', 'A2', 'A4', 'D5'], 1, [5, 2, 1, 3], undefined, { velocity: 0.52, pedal: true }],
  ['A4', 1, 2, undefined, { velocity: 0.48 }],
  [['A2', 'F#3', 'A4', 'E5'], 1, [5, 1, 1, 4], undefined, { velocity: 0.48 }],
  ['D5', 1, 3, undefined, { velocity: 0.48 }],
  // Compás 50
  [['B1', 'F#2', 'F#4', 'B4'], 2, [5, 2, 1, 3], undefined, { velocity: 0.5, pedal: true }],
  [['F#2', 'D3', 'D4', 'F#4'], 2, [5, 1, 1, 3], undefined, { velocity: 0.46 }],
  // Compás 51
  [['G1', 'D2', 'D4', 'G4'], 1, [5, 2, 1, 3], undefined, { velocity: 0.48, pedal: true }],
  ['A4', 1, 4, undefined, { velocity: 0.44 }],
  [['E2', 'B2', 'E4', 'B4'], 1, [5, 2, 1, 4], undefined, { velocity: 0.44 }],
  ['A4', 1, 3, undefined, { velocity: 0.44 }],
  // Compás 52
  [['A1', 'E2', 'C#4', 'E4'], 2, [5, 2, 1, 3], undefined, { velocity: 0.45, pedal: true }],
  [['D2', 'A2', 'F#4', 'D5'], 2, [5, 2, 1, 5], undefined, { velocity: 0.41 }],
  // Compás 53
  [['D2', 'A2', 'F#4', 'A4'], 2, [5, 2, 1, 3], "🌅 Final", { velocity: 0.44, pedal: true }],
  [['D3', 'D5'], 2, [1, 5], undefined, { velocity: 0.4 }],
  // Compás 54
  [['B1', 'F#2', 'D4', 'F#4'], 2, [5, 2, 1, 3], undefined, { velocity: 0.4, pedal: true }],
  [['B2', 'B4'], 2, [1, 5], undefined, { velocity: 0.36 }],
  // Compás 55
  [['G1', 'D2', 'B3', 'G4'], 2, [5, 2, 1, 5], undefined, { velocity: 0.38, pedal: true }],
  [['G2', 'F#4'], 2, [1, 4], undefined, { velocity: 0.34 }],
  // Compás 56
  [['A1', 'E2', 'C#4', 'E4'], 2, [5, 2, 1, 3], undefined, { velocity: 0.36, pedal: true }],
  [['A2', 'A4'], 2, [1, 5], undefined, { velocity: 0.32 }],
  // Compás 57
  [['D2', 'A2', 'F#4'], 1, [5, 2, 3], undefined, { velocity: 0.34, pedal: true }],
  ['A4', 1, 5, undefined, { velocity: 0.3 }],
  [['D3', 'D5'], 1, [1, 4], undefined, { velocity: 0.3 }],
  ['F#5', 1, 5, undefined, { velocity: 0.3 }],
  // Compás 58
  [['G2', 'D3', 'B4'], 2, [5, 2, 1], undefined, { velocity: 0.32, pedal: true }],
  [['A2', 'E3', 'A4'], 2, [5, 2, 3], undefined, { velocity: 0.28 }],
  // Compás 59
  [['D2', 'A2', 'E4'], 2, [5, 2, 2], undefined, { velocity: 0.3, pedal: true }],
  ['F#4', 2, 3, undefined, { velocity: 0.26 }],
  // Compás 60
  [['D2', 'A2', 'A4', 'D5'], 4, [5, 2, 1, 3], "✨", { velocity: 0.28, pedal: true }],
];

export const MINECRAFT_SWEDEN_HARD_ITEMS: SongStepInput[] = [
  // Compás 1
  [['D3', 'A3', 'F#4'], 2, [5, 2, 3], "⛏️ Amanecer", { velocity: 0.4, pedal: true, hands: ['left', 'left', 'right'] }],
  [['A3', 'A4'], 2, [1, 5], undefined, { velocity: 0.36, hands: ['left', 'right'] }],
  // Compás 2
  [['D3', 'A3', 'D5'], 2, [5, 2, 4], undefined, { velocity: 0.42, pedal: true, hands: ['left', 'left', 'right'] }],
  ['A4', 2, 1, undefined, { velocity: 0.38 }],
  // Compás 3
  [['B2', 'F#3', 'B4'], 2, [5, 2, 2], undefined, { velocity: 0.42, pedal: true }],
  ['A4', 2, 1, undefined, { velocity: 0.38 }],
  // Compás 4
  [['B2', 'F#3', 'F#4'], 2, [5, 2, 3], undefined, { velocity: 0.4, pedal: true }],
  ['D4', 2, 1, undefined, { velocity: 0.36 }],
  // Compás 5
  [['G2', 'D3', 'G4'], 2, [5, 2, 5], undefined, { velocity: 0.4, pedal: true }],
  ['F#4', 2, 4, undefined, { velocity: 0.36 }],
  // Compás 6
  [['G2', 'D3', 'E4'], 2, [5, 2, 3], undefined, { velocity: 0.42, pedal: true }],
  ['F#4', 2, 4, undefined, { velocity: 0.38 }],
  // Compás 7
  [['A2', 'E3', 'E4'], 2, [5, 2, 3], undefined, { velocity: 0.44, pedal: true }],
  ['A4', 2, 5, undefined, { velocity: 0.4 }],
  // Compás 8
  [['D3', 'A3', 'F#4'], 2, [5, 2, 3], undefined, { velocity: 0.4, pedal: true, hands: ['left', 'left', 'right'] }],
  [['D3', 'D4'], 2, [5, 1], undefined, { velocity: 0.36 }],
  // Compás 9
  [['D3', 'A3', 'F#4'], 1, [5, 2, 3], "🌤️ Voces", { velocity: 0.5, pedal: true, hands: ['left', 'left', 'right'] }],
  ['A4', 1, 5, undefined, { velocity: 0.46 }],
  [['D3', 'D5'], 1, [5, 4], undefined, { velocity: 0.46 }],
  ['A4', 1, 1, undefined, { velocity: 0.46 }],
  // Compás 10
  [['B2', 'F#3', 'B4'], 1, [5, 2, 2], undefined, { velocity: 0.5, pedal: true }],
  ['A4', 1, 1, undefined, { velocity: 0.46 }],
  [['F#3', 'F#4'], 1, [1, 3], undefined, { velocity: 0.46 }],
  ['D4', 1, 1, undefined, { velocity: 0.46 }],
  // Compás 11
  [['G2', 'D3', 'G4'], 1, [5, 2, 5], undefined, { velocity: 0.5, pedal: true }],
  ['F#4', 1, 4, undefined, { velocity: 0.46 }],
  [['D3', 'E4'], 1, [1, 3], undefined, { velocity: 0.46 }],
  ['F#4', 1, 4, undefined, { velocity: 0.46 }],
  // Compás 12
  [['A2', 'E3', 'E4'], 2, [5, 2, 3], undefined, { velocity: 0.5, pedal: true }],
  [['E3', 'A4'], 2, [1, 5], undefined, { velocity: 0.46 }],
  // Compás 13
  [['D3', 'A3', 'F#4'], 1, [5, 2, 3], undefined, { velocity: 0.54, pedal: true, hands: ['left', 'left', 'right'] }],
  ['A4', 1, 5, undefined, { velocity: 0.5 }],
  [['D3', 'E5'], 1, [5, 4], undefined, { velocity: 0.5 }],
  ['D5', 1, 3, undefined, { velocity: 0.5 }],
  // Compás 14
  [['B2', 'F#3', 'B4'], 2, [5, 2, 1], undefined, { velocity: 0.52, pedal: true }],
  [['F#3', 'F#4'], 2, [1, 2], undefined, { velocity: 0.48 }],
  // Compás 15
  [['G2', 'D3', 'G4'], 1, [5, 2, 3], undefined, { velocity: 0.5, pedal: true }],
  ['A4', 1, 4, undefined, { velocity: 0.46 }],
  [['G2', 'B4'], 1, [5, 5], undefined, { velocity: 0.46 }],
  ['A4', 1, 4, undefined, { velocity: 0.46 }],
  // Compás 16
  [['A2', 'E3', 'E4'], 2, [5, 2, 1], undefined, { velocity: 0.47, pedal: true }],
  [['D3', 'D4'], 2, [1, 3], undefined, { velocity: 0.43 }],
  // Compás 17
  [['G1', 'D2', 'G2', 'B4', 'D5', 'G5'], 1, [5, 2, 1, 1, 2, 5], "🌲 Brisa", { velocity: 0.6, pedal: true }],
  ['F#5', 1, 4, undefined, { velocity: 0.56 }],
  [['D2', 'B2', 'D5'], 1, [5, 1, 2], undefined, { velocity: 0.56 }],
  ['A4', 1, 3, undefined, { velocity: 0.56 }],
  // Compás 18
  [['D2', 'A2', 'D3', 'A4', 'D5', 'F#5'], 1, [5, 2, 1, 1, 3, 5], undefined, { velocity: 0.62, pedal: true }],
  ['E5', 1, 4, undefined, { velocity: 0.58 }],
  [['A2', 'F#3', 'D5'], 1, [5, 1, 3], undefined, { velocity: 0.58 }],
  ['A4', 1, 2, undefined, { velocity: 0.58 }],
  // Compás 19
  [['B1', 'F#2', 'B2', 'D4', 'F#4', 'B4'], 2, [5, 2, 1, 1, 3, 5], undefined, { velocity: 0.6, pedal: true }],
  [['F#2', 'D3', 'D5'], 1, [5, 1, 3], undefined, { velocity: 0.56 }],
  ['B4', 1, 1, undefined, { velocity: 0.56 }],
  // Compás 20
  [['A1', 'E2', 'A2', 'C#4', 'E4', 'A4'], 2, [5, 2, 1, 1, 2, 5], undefined, { velocity: 0.58, pedal: true }],
  [['E2', 'C#3', 'B4'], 1, [5, 1, 2], undefined, { velocity: 0.54 }],
  ['A4', 1, 1, undefined, { velocity: 0.54 }],
  // Compás 21
  [['E2', 'B2', 'E3', 'G4', 'B4', 'E5'], 1, [5, 2, 1, 1, 3, 5], undefined, { velocity: 0.62, pedal: true }],
  ['D5', 1, 4, undefined, { velocity: 0.58 }],
  [['B2', 'G3', 'B4'], 1, [5, 1, 2], undefined, { velocity: 0.58 }],
  ['G4', 1, 1, undefined, { velocity: 0.58 }],
  // Compás 22
  [['F#2', 'C#3', 'A4', 'C#5', 'F#5'], 2, [5, 2, 1, 3, 5], undefined, { velocity: 0.64, pedal: true }],
  [['C#3', 'A3', 'E5'], 1, [5, 1, 4], undefined, { velocity: 0.6, hands: ['left', 'left', 'right'] }],
  ['C#5', 1, 2, undefined, { velocity: 0.6 }],
  // Compás 23
  [['G1', 'D2', 'G2', 'B4', 'D5', 'G5'], 2, [5, 2, 1, 1, 2, 5], undefined, { velocity: 0.66, pedal: true }],
  [['D2', 'B2', 'F#5'], 1, [5, 1, 4], undefined, { velocity: 0.62 }],
  ['E5', 1, 3, undefined, { velocity: 0.62 }],
  // Compás 24
  [['A1', 'E2', 'A2', 'C#5', 'E5'], 2, [5, 2, 1, 1, 3], undefined, { velocity: 0.58, pedal: true }],
  [['A1', 'E2', 'A4', 'E5'], 2, [5, 2, 1, 4], undefined, { velocity: 0.54 }],
  // Compás 25
  [['D3', 'A3', 'F#5'], 2, [5, 2, 5], "🌙 Calma", { velocity: 0.38, pedal: true, hands: ['left', 'left', 'right'] }],
  ['E5', 2, 4, undefined, { velocity: 0.34 }],
  // Compás 26
  [['B2', 'F#3', 'D5'], 2, [5, 2, 3], undefined, { velocity: 0.36, pedal: true }],
  ['A4', 2, 2, undefined, { velocity: 0.32 }],
  // Compás 27
  [['G2', 'D3', 'B4'], 2, [5, 2, 3], undefined, { velocity: 0.34, pedal: true }],
  ['D5', 2, 5, undefined, { velocity: 0.3 }],
  // Compás 28
  [['A2', 'E3', 'C#5'], 2, [5, 2, 4], undefined, { velocity: 0.36, pedal: true }],
  ['E5', 2, 5, undefined, { velocity: 0.32 }],
  // Compás 29
  [['D3', 'A3', 'F#5'], 2, [5, 2, 2], undefined, { velocity: 0.38, pedal: true, hands: ['left', 'left', 'right'] }],
  ['A5', 2, 4, undefined, { velocity: 0.34 }],
  // Compás 30
  [['B2', 'F#3', 'F#5'], 2, [5, 2, 2], undefined, { velocity: 0.36, pedal: true }],
  ['D5', 2, 1, undefined, { velocity: 0.32 }],
  // Compás 31
  [['G2', 'D3', 'B4'], 2, [5, 2, 3], undefined, { velocity: 0.32, pedal: true }],
  ['G4', 2, 1, undefined, { velocity: 0.28 }],
  // Compás 32
  [['A2', 'E3', 'A4'], 4, [5, 2, 2], undefined, { velocity: 0.32, pedal: true }],
  // Compás 33
  [['D2', 'A2', 'D3', 'F#4', 'A4', 'D5'], 1, [5, 2, 1, 1, 2, 5], "✨ Horizonte", { velocity: 0.68, pedal: true }],
  ['F#5', 1, 3, undefined, { velocity: 0.64 }],
  [['A2', 'F#3', 'A5'], 1, [5, 1, 5], undefined, { velocity: 0.64 }],
  ['F#5', 1, 3, undefined, { velocity: 0.64 }],
  // Compás 34
  [['B1', 'F#2', 'B2', 'D5', 'F#5', 'B5'], 1, [5, 2, 1, 1, 3, 5], undefined, { velocity: 0.72, pedal: true }],
  ['A5', 1, 4, undefined, { velocity: 0.68 }],
  [['F#2', 'D3', 'F#5'], 1, [5, 1, 2], undefined, { velocity: 0.68 }],
  ['D5', 1, 1, undefined, { velocity: 0.68 }],
  // Compás 35
  [['G1', 'D2', 'G2', 'B4', 'D5', 'G5'], 1, [5, 2, 1, 1, 2, 5], undefined, { velocity: 0.76, pedal: true }],
  ['A5', 1, 2, undefined, { velocity: 0.72 }],
  [['D2', 'B2', 'B5'], 1, [5, 1, 3], undefined, { velocity: 0.72 }],
  ['A5', 1, 2, undefined, { velocity: 0.72 }],
  // Compás 36
  [['A1', 'E2', 'A2', 'C#5', 'E5', 'A5'], 2, [5, 2, 1, 1, 2, 5], undefined, { velocity: 0.78, pedal: true }],
  [['E2', 'C#3', 'E5', 'G5'], 1, [5, 1, 1, 3], undefined, { velocity: 0.74 }],
  ['F#5', 1, 2, undefined, { velocity: 0.74 }],
  // Compás 37
  [['D2', 'A2', 'D3', 'F#5', 'A5', 'D6'], 1, [5, 2, 1, 1, 2, 5], undefined, { velocity: 0.82, pedal: true }],
  ['C#6', 1, 4, undefined, { velocity: 0.78 }],
  [['A2', 'F#3', 'A5'], 1, [5, 1, 2], undefined, { velocity: 0.78 }],
  ['F#5', 1, 1, undefined, { velocity: 0.78 }],
  // Compás 38
  [['B1', 'F#2', 'B2', 'D5', 'F#5', 'B5'], 1, [5, 2, 1, 1, 3, 5], undefined, { velocity: 0.8, pedal: true }],
  ['A5', 1, 4, undefined, { velocity: 0.76 }],
  [['F#2', 'D3', 'F#5'], 1, [5, 1, 2], undefined, { velocity: 0.76 }],
  ['E5', 1, 1, undefined, { velocity: 0.76 }],
  // Compás 39
  [['G1', 'D2', 'G2', 'B4', 'D5', 'G5'], 2, [5, 2, 1, 1, 2, 5], undefined, { velocity: 0.76, pedal: true }],
  [['D2', 'B2', 'D5', 'A5'], 2, [5, 1, 1, 4], undefined, { velocity: 0.72 }],
  // Compás 40
  [['E2', 'B2', 'E3', 'G4', 'B4', 'E5'], 1, [5, 2, 1, 1, 3, 5], undefined, { velocity: 0.72, pedal: true }],
  ['F#5', 1, 2, undefined, { velocity: 0.68 }],
  [['B2', 'G3', 'G5'], 1, [5, 1, 3], undefined, { velocity: 0.68 }],
  ['E5', 1, 1, undefined, { velocity: 0.68 }],
  // Compás 41
  [['F#2', 'C#3', 'A4', 'C#5', 'F#5'], 2, [5, 2, 1, 3, 5], undefined, { velocity: 0.68, pedal: true }],
  [['C#3', 'A3', 'F#4', 'A4', 'E5'], 2, [5, 1, 1, 2, 5], undefined, { velocity: 0.64, hands: ['left', 'left', 'right', 'right', 'right'] }],
  // Compás 42
  [['G1', 'D2', 'G2', 'B4', 'D5', 'G5'], 2, [5, 2, 1, 1, 2, 5], undefined, { velocity: 0.64, pedal: true }],
  [['D2', 'B2', 'F#5'], 2, [5, 1, 4], undefined, { velocity: 0.6 }],
  // Compás 43
  [['A1', 'E2', 'A2', 'C#5', 'E5'], 2, [5, 2, 1, 1, 3], undefined, { velocity: 0.58, pedal: true }],
  [['A1', 'E2', 'D5'], 1, [5, 2, 2], undefined, { velocity: 0.54 }],
  ['C#5', 1, 1, undefined, { velocity: 0.54 }],
  // Compás 44
  [['D2', 'A2', 'D3', 'F#4', 'A4', 'D5'], 4, [5, 2, 1, 1, 2, 5], undefined, { velocity: 0.54, pedal: true }],
  // Compás 45
  [['D2', 'A2', 'D3', 'F#4', 'A4', 'C#5'], 1, [5, 2, 1, 1, 3, 5], "🏡 Regreso", { velocity: 0.48, pedal: true }],
  ['A4', 1, 3, undefined, { velocity: 0.44 }],
  [['A2', 'E3', 'D5'], 1, [5, 2, 5], undefined, { velocity: 0.44 }],
  ['A4', 1, 1, undefined, { velocity: 0.44 }],
  // Compás 46
  [['B1', 'F#2', 'B2', 'D4', 'A4', 'B4'], 1, [5, 2, 1, 1, 3, 5], undefined, { velocity: 0.48, pedal: true }],
  ['A4', 1, 4, undefined, { velocity: 0.44 }],
  [['F#2', 'D3', 'F#4'], 1, [5, 1, 2], undefined, { velocity: 0.44 }],
  ['D4', 1, 1, undefined, { velocity: 0.44 }],
  // Compás 47
  [['G1', 'D2', 'G2', 'B3', 'D4', 'G4'], 1, [5, 2, 1, 1, 2, 5], undefined, { velocity: 0.48, pedal: true }],
  ['F#4', 1, 4, undefined, { velocity: 0.44 }],
  [['D2', 'B2', 'E4'], 1, [5, 1, 3], undefined, { velocity: 0.44 }],
  ['F#4', 1, 4, undefined, { velocity: 0.44 }],
  // Compás 48
  [['A1', 'E2', 'A2', 'C#4', 'E4', 'A4'], 2, [5, 2, 1, 1, 2, 5], undefined, { velocity: 0.48, pedal: true }],
  [['E2', 'C#3', 'E4', 'A4'], 2, [5, 1, 1, 3], undefined, { velocity: 0.44 }],
  // Compás 49
  [['D2', 'A2', 'D3', 'F#4', 'A4', 'D5'], 1, [5, 2, 1, 1, 2, 5], undefined, { velocity: 0.52, pedal: true }],
  ['A4', 1, 1, undefined, { velocity: 0.48 }],
  [['A2', 'F#3', 'A4', 'E5'], 1, [5, 1, 1, 4], undefined, { velocity: 0.48 }],
  ['D5', 1, 3, undefined, { velocity: 0.48 }],
  // Compás 50
  [['B1', 'F#2', 'B2', 'D4', 'F#4', 'B4'], 2, [5, 2, 1, 1, 3, 5], undefined, { velocity: 0.5, pedal: true }],
  [['F#2', 'D3', 'D4', 'F#4'], 2, [5, 1, 1, 3], undefined, { velocity: 0.46 }],
  // Compás 51
  [['G1', 'D2', 'G2', 'B3', 'D4', 'G4'], 1, [5, 2, 1, 1, 2, 5], undefined, { velocity: 0.48, pedal: true }],
  ['A4', 1, 2, undefined, { velocity: 0.44 }],
  [['E2', 'B2', 'E4', 'B4'], 1, [5, 2, 1, 4], undefined, { velocity: 0.44 }],
  ['A4', 1, 3, undefined, { velocity: 0.44 }],
  // Compás 52
  [['A1', 'E2', 'A2', 'C#4', 'E4'], 2, [5, 2, 1, 1, 3], undefined, { velocity: 0.45, pedal: true }],
  [['D2', 'A2', 'F#4', 'D5'], 2, [5, 2, 1, 5], undefined, { velocity: 0.41 }],
  // Compás 53
  [['D2', 'A2', 'F#4', 'A4'], 2, [5, 2, 1, 3], "🌅 Final", { velocity: 0.44, pedal: true }],
  [['D3', 'D5'], 2, [1, 5], undefined, { velocity: 0.4 }],
  // Compás 54
  [['B1', 'F#2', 'D4', 'F#4'], 2, [5, 2, 1, 3], undefined, { velocity: 0.4, pedal: true }],
  [['B2', 'B4'], 2, [1, 5], undefined, { velocity: 0.36 }],
  // Compás 55
  [['G1', 'D2', 'B3', 'G4'], 2, [5, 2, 1, 5], undefined, { velocity: 0.38, pedal: true }],
  [['G2', 'F#4'], 2, [1, 4], undefined, { velocity: 0.34 }],
  // Compás 56
  [['A1', 'E2', 'C#4', 'E4'], 2, [5, 2, 1, 3], undefined, { velocity: 0.36, pedal: true }],
  [['A2', 'A4'], 2, [1, 5], undefined, { velocity: 0.32 }],
  // Compás 57
  [['D2', 'A2', 'F#4'], 1, [5, 2, 3], undefined, { velocity: 0.34, pedal: true }],
  ['A4', 1, 5, undefined, { velocity: 0.3 }],
  [['D3', 'D5'], 1, [1, 4], undefined, { velocity: 0.3 }],
  ['F#5', 1, 5, undefined, { velocity: 0.3 }],
  // Compás 58
  [['G2', 'D3', 'B4'], 2, [5, 2, 1], undefined, { velocity: 0.32, pedal: true }],
  [['A2', 'E3', 'A4'], 2, [5, 2, 3], undefined, { velocity: 0.28 }],
  // Compás 59
  [['D2', 'A2', 'E4'], 2, [5, 2, 2], undefined, { velocity: 0.3, pedal: true }],
  ['F#4', 2, 3, undefined, { velocity: 0.26 }],
  // Compás 60
  [['D2', 'A2', 'D3', 'F#4', 'A4', 'D5'], 4, [5, 2, 1, 1, 2, 5], "✨", { velocity: 0.28, pedal: true }],
];
