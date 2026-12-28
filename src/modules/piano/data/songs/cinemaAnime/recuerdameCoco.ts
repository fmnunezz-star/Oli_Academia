import type { SongStepInput } from '../../songbookHelper';

/**
 * Recuérdame (Remember Me) — Coco (Kristen Anderson-Lopez & Robert Lopez)
 * Versión COMPLETA en bolero/nana (60 compases en 4/4, C Mayor con giros C7/F/Fm/E7)
 * Estructura: Intro dulce → Estrofa 1 → Estribillo 1 → Interludio → Estrofa 2 →
 * Puente → Estribillo Final en octava → Nana final susurrada → Coda.
 */

export const RECUERDAME_COCO_EASY_BPM = 84;
export const RECUERDAME_COCO_MEDIUM_BPM = 88;
export const RECUERDAME_COCO_HARD_BPM = 92;

export const RECUERDAME_COCO_EASY_ITEMS: SongStepInput[] = [
  // Compás 1 (Intro)
  ['E5', 1, 3, '🎸 Intro', { velocity: 0.47 }],
  ['G4', 1, 1, undefined, { velocity: 0.43 }],
  ['C5', 1, 5, undefined, { velocity: 0.43 }],
  ['G4', 1, 1, undefined, { velocity: 0.43 }],
  // Compás 2 (Intro)
  ['E5', 1, 5, undefined, { velocity: 0.47 }],
  ['A4', 1, 1, undefined, { velocity: 0.43 }],
  ['C5', 1, 3, undefined, { velocity: 0.43 }],
  ['A4', 1, 1, undefined, { velocity: 0.43 }],
  // Compás 3 (Intro)
  ['F5', 1, 5, undefined, { velocity: 0.47 }],
  ['A4', 1, 1, undefined, { velocity: 0.43 }],
  ['D5', 1, 5, undefined, { velocity: 0.43 }],
  ['A4', 1, 1, undefined, { velocity: 0.43 }],
  // Compás 4 (Intro)
  ['D5', 1, 5, undefined, { velocity: 0.47 }],
  ['B4', 1, 3, undefined, { velocity: 0.43 }],
  ['G4', 2, 1, undefined, { velocity: 0.43 }],
  // Compás 5
  ['G4', 0.5, 1, 'Re-', { velocity: 0.51 }],
  ['C5', 1, 5, 'cuér-', { velocity: 0.47 }],
  ['B4', 0.5, 4, 'da-', { velocity: 0.47 }],
  ['G4', 2, 2, 'me', { velocity: 0.47 }],
  // Compás 6
  ['G4', 0.5, 2, 'hoy', { velocity: 0.51 }],
  ['Bb4', 1, 4, 'me ten-', { velocity: 0.47 }],
  ['A4', 1, 3, 'go que ir', { velocity: 0.47 }],
  ['F4', 1.5, 1, 'a-mor', { velocity: 0.47 }],
  // Compás 7
  ['A4', 1, 3, 'no', { velocity: 0.51 }],
  ['C5', 1, 5, 'llo-', { velocity: 0.47 }],
  ['A4', 1, 3, 'res', { velocity: 0.47 }],
  ['F4', 1, 1, 'por', { velocity: 0.47 }],
  // Compás 8
  ['Ab4', 1, 3, 'fa-', { velocity: 0.51 }],
  ['G4', 1, 2, 'vor', { velocity: 0.47 }],
  ['F4', 2, 1, 'hoy', { velocity: 0.47 }],
  // Compás 9
  ['G4', 0.5, 2, 'Te', { velocity: 0.51 }],
  ['C5', 1, 5, 'lle-', { velocity: 0.47 }],
  ['B4', 0.5, 4, 'vo en', { velocity: 0.47 }],
  ['G4', 2, 2, 'mí', { velocity: 0.47 }],
  // Compás 10
  ['Ab4', 1, 3, 'en', { velocity: 0.51 }],
  ['B4', 1, 5, 'mi', { velocity: 0.47 }],
  ['E5', 1, 1, 'co-', { velocity: 0.47 }],
  ['D5', 1, 4, 'ra-', { velocity: 0.47 }],
  // Compás 11
  ['C5', 2, 3, 'zón', { velocity: 0.51 }],
  ['A4', 1, 1, 'y', { velocity: 0.47 }],
  ['C5', 1, 3, 'cer-', { velocity: 0.47 }],
  // Compás 12
  ['B4', 2, 2, 'ca', { velocity: 0.51 }],
  ['G4', 2, 1, 'voy', { velocity: 0.47 }],
  // Compás 13
  ['G4', 0.5, 1, 'Re-', { velocity: 0.57 }],
  ['C5', 1, 5, 'cuér-', { velocity: 0.53 }],
  ['B4', 0.5, 4, 'da-', { velocity: 0.53 }],
  ['G4', 2, 2, 'me', { velocity: 0.53 }],
  // Compás 14
  ['G4', 0.5, 2, 'si', { velocity: 0.57 }],
  ['Bb4', 1, 4, 'no', { velocity: 0.53 }],
  ['A4', 1, 3, 'pue-', { velocity: 0.53 }],
  ['F4', 1.5, 1, 'do', { velocity: 0.53 }],
  // Compás 15
  ['A4', 1, 3, 'es-', { velocity: 0.57 }],
  ['C5', 1, 5, 'tar', { velocity: 0.53 }],
  ['D5', 1, 2, 'jun-', { velocity: 0.53 }],
  ['C5', 1, 1, 'to', { velocity: 0.53 }],
  // Compás 16
  ['C5', 1, 1, 'a', { velocity: 0.57 }],
  ['Ab4', 1, 5, 'ti', { velocity: 0.53 }],
  ['G4', 2, 4, 'más', { velocity: 0.53 }],
  // Compás 17
  ['E4', 1, 2, 'con', { velocity: 0.57 }],
  ['G4', 1, 4, 'es-', { velocity: 0.53 }],
  ['C5', 1, 5, 'ta', { velocity: 0.53 }],
  ['D5', 1, 2, 'can-', { velocity: 0.53 }],
  // Compás 18
  ['C5', 1.5, 1, 'ción', { velocity: 0.57 }],
  ['A4', 0.5, 5, 'y', { velocity: 0.53 }],
  ['B4', 1, 2, 'cer-', { velocity: 0.53 }],
  ['A4', 1, 1, 'ca', { velocity: 0.53 }],
  // Compás 19
  ['G4', 1, 4, 'siem-', { velocity: 0.57 }],
  ['A4', 1, 5, 'pre', { velocity: 0.53 }],
  ['B4', 1, 2, 'es-', { velocity: 0.53 }],
  ['D5', 1, 4, 'ta-', { velocity: 0.53 }],
  // Compás 20
  ['C5', 4, 3, 'rás', { velocity: 0.57 }],
  // Compás 21
  ['A4', 1, 1, '🎵 Interludio', { velocity: 0.51 }],
  ['C5', 1, 3, undefined, { velocity: 0.47 }],
  ['F5', 1, 4, undefined, { velocity: 0.47 }],
  ['C5', 1, 1, undefined, { velocity: 0.47 }],
  // Compás 22
  ['Ab4', 1, 5, undefined, { velocity: 0.51 }],
  ['C5', 1, 1, undefined, { velocity: 0.47 }],
  ['F5', 1, 5, undefined, { velocity: 0.47 }],
  ['C5', 1, 1, undefined, { velocity: 0.47 }],
  // Compás 23
  ['G4', 1, 5, undefined, { velocity: 0.51 }],
  ['C5', 1, 1, undefined, { velocity: 0.47 }],
  ['E5', 1, 3, undefined, { velocity: 0.47 }],
  ['C5', 1, 1, undefined, { velocity: 0.47 }],
  // Compás 24
  ['D5', 1, 2, undefined, { velocity: 0.51 }],
  ['B4', 1, 1, undefined, { velocity: 0.47 }],
  ['G4', 2, 5, undefined, { velocity: 0.47 }],
  // Compás 25
  ['G4', 0.5, 5, 'Re-', { velocity: 0.55 }],
  ['C5', 1, 1, 'cuér-', { velocity: 0.51 }],
  ['B4', 0.5, 4, 'da-', { velocity: 0.51 }],
  ['G4', 2, 2, 'me', { velocity: 0.51 }],
  // Compás 26
  ['G4', 0.5, 2, 'hoy', { velocity: 0.55 }],
  ['Bb4', 1, 4, 'me ten-', { velocity: 0.51 }],
  ['A4', 1, 3, 'go que ir', { velocity: 0.51 }],
  ['F4', 1.5, 1, 'a-mor', { velocity: 0.51 }],
  // Compás 27
  ['A4', 1, 3, 'no', { velocity: 0.55 }],
  ['C5', 1, 5, 'llo-', { velocity: 0.51 }],
  ['A4', 1, 3, 'res', { velocity: 0.51 }],
  ['F4', 1, 1, 'por', { velocity: 0.51 }],
  // Compás 28
  ['Ab4', 1, 3, 'fa-', { velocity: 0.55 }],
  ['G4', 1, 2, 'vor', { velocity: 0.51 }],
  ['F4', 2, 1, 'hoy', { velocity: 0.51 }],
  // Compás 29
  ['G4', 0.5, 2, 'Te', { velocity: 0.55 }],
  ['C5', 1, 5, 'lle-', { velocity: 0.51 }],
  ['B4', 0.5, 4, 'vo en', { velocity: 0.51 }],
  ['G4', 2, 2, 'mí', { velocity: 0.51 }],
  // Compás 30
  ['Ab4', 1, 3, 'en', { velocity: 0.55 }],
  ['B4', 1, 5, 'mi', { velocity: 0.51 }],
  ['E5', 1, 1, 'co-', { velocity: 0.51 }],
  ['D5', 1, 4, 'ra-', { velocity: 0.51 }],
  // Compás 31
  ['C5', 2, 3, 'zón', { velocity: 0.55 }],
  ['A4', 1, 1, 'y', { velocity: 0.51 }],
  ['C5', 1, 3, 'cer-', { velocity: 0.51 }],
  // Compás 32
  ['B4', 2, 2, 'ca', { velocity: 0.55 }],
  ['G4', 2, 1, 'voy', { velocity: 0.51 }],
  // Compás 33
  ['C5', 1, 5, 'Sa-', { velocity: 0.61 }],
  ['E5', 1, 1, 'be', { velocity: 0.57 }],
  ['G5', 1, 3, 'que', { velocity: 0.57 }],
  ['E5', 1, 1, 'voy', { velocity: 0.57 }],
  // Compás 34
  ['D5', 1, 4, 'don-', { velocity: 0.62 }],
  ['B4', 1, 2, 'de', { velocity: 0.58 }],
  ['E5', 2, 5, 'tú', { velocity: 0.58 }],
  // Compás 35
  ['C5', 1, 3, 'can-', { velocity: 0.64 }],
  ['A4', 1, 1, 'tas', { velocity: 0.6 }],
  ['C5', 1, 3, 'al', { velocity: 0.6 }],
  ['F5', 1, 4, 'luz', { velocity: 0.6 }],
  // Compás 36
  ['E5', 2, 3, 'de', { velocity: 0.66 }],
  ['C5', 2, 1, 'hoy', { velocity: 0.61 }],
  // Compás 37
  ['F5', 1, 5, 'has-', { velocity: 0.67 }],
  ['E5', 1, 4, 'ta', { velocity: 0.63 }],
  ['D5', 1, 3, 'vol-', { velocity: 0.63 }],
  ['A4', 1, 2, 'ver', { velocity: 0.63 }],
  // Compás 38
  ['B4', 1, 3, 'a', { velocity: 0.68 }],
  ['E5', 1, 4, 'es-', { velocity: 0.64 }],
  ['G5', 1, 5, 'tar', { velocity: 0.64 }],
  ['E5', 1, 3, 'aquí', { velocity: 0.64 }],
  // Compás 39
  ['A5', 1, 4, 'a-', { velocity: 0.7 }],
  ['F5', 1, 2, 'bra-', { velocity: 0.66 }],
  ['C5', 1, 1, 'za-', { velocity: 0.66 }],
  ['F5', 1, 5, 'dos', { velocity: 0.66 }],
  // Compás 40
  ['G5', 2, 2, 'otra', { velocity: 0.71 }],
  ['D5', 2, 1, 'vez', { velocity: 0.67 }],
  // Compás 41
  ['G5', 0.5, 5, 'Re-', { velocity: 0.65 }],
  ['C6', 1, 1, 'cuér-', { velocity: 0.61 }],
  ['B5', 0.5, 4, 'da-', { velocity: 0.61 }],
  ['G5', 2, 2, 'me', { velocity: 0.61 }],
  // Compás 42
  ['G5', 0.5, 2, 'si', { velocity: 0.65 }],
  ['Bb5', 1, 4, 'no', { velocity: 0.61 }],
  ['A5', 1, 3, 'pue-', { velocity: 0.61 }],
  ['F5', 1.5, 1, 'do', { velocity: 0.61 }],
  // Compás 43
  ['A5', 1, 3, 'es-', { velocity: 0.65 }],
  ['C6', 1, 5, 'tar', { velocity: 0.61 }],
  ['D6', 1, 2, 'jun-', { velocity: 0.61 }],
  ['C6', 1, 1, 'to', { velocity: 0.61 }],
  // Compás 44
  ['C6', 1, 1, 'a', { velocity: 0.65 }],
  ['Ab5', 1, 5, 'ti', { velocity: 0.61 }],
  ['G5', 2, 4, 'más', { velocity: 0.61 }],
  // Compás 45
  ['E5', 1, 2, 'con', { velocity: 0.65 }],
  ['G5', 1, 4, 'es-', { velocity: 0.61 }],
  ['C6', 1, 5, 'ta', { velocity: 0.61 }],
  ['D6', 1, 2, 'can-', { velocity: 0.61 }],
  // Compás 46
  ['C6', 1.5, 1, 'ción', { velocity: 0.65 }],
  ['A5', 0.5, 5, 'y', { velocity: 0.61 }],
  ['B5', 1, 2, 'cer-', { velocity: 0.61 }],
  ['A5', 1, 1, 'ca', { velocity: 0.61 }],
  // Compás 47
  ['G5', 1, 4, 'siem-', { velocity: 0.65 }],
  ['A5', 1, 5, 'pre', { velocity: 0.61 }],
  ['B5', 1, 2, 'es-', { velocity: 0.61 }],
  ['D6', 1, 4, 'ta-', { velocity: 0.61 }],
  // Compás 48
  ['C6', 4, 3, 'rás', { velocity: 0.65 }],
  // Compás 49
  ['G4', 0.5, 1, 'Re-', { velocity: 0.45 }],
  ['C5', 1, 5, 'cuér-', { velocity: 0.41 }],
  ['B4', 0.5, 4, 'da-', { velocity: 0.41 }],
  ['G4', 2, 2, 'me', { velocity: 0.41 }],
  // Compás 50
  ['G4', 0.5, 2, 'si', { velocity: 0.45 }],
  ['Bb4', 1, 4, 'no', { velocity: 0.41 }],
  ['A4', 1, 3, 'pue-', { velocity: 0.41 }],
  ['F4', 1.5, 1, 'do', { velocity: 0.41 }],
  // Compás 51
  ['A4', 1, 3, 'es-', { velocity: 0.45 }],
  ['C5', 1, 5, 'tar', { velocity: 0.41 }],
  ['D5', 1, 2, 'jun-', { velocity: 0.41 }],
  ['C5', 1, 1, 'to', { velocity: 0.41 }],
  // Compás 52
  ['C5', 1, 1, 'a', { velocity: 0.45 }],
  ['Ab4', 1, 5, 'ti', { velocity: 0.41 }],
  ['G4', 2, 4, 'más', { velocity: 0.41 }],
  // Compás 53
  ['E4', 1, 2, 'con', { velocity: 0.45 }],
  ['G4', 1, 4, 'es-', { velocity: 0.41 }],
  ['C5', 1, 5, 'ta', { velocity: 0.41 }],
  ['D5', 1, 2, 'can-', { velocity: 0.41 }],
  // Compás 54
  ['C5', 1.5, 1, 'ción', { velocity: 0.45 }],
  ['A4', 0.5, 5, 'y', { velocity: 0.41 }],
  ['B4', 1, 2, 'cer-', { velocity: 0.41 }],
  ['A4', 1, 1, 'ca', { velocity: 0.41 }],
  // Compás 55
  ['G4', 1, 4, 'siem-', { velocity: 0.45 }],
  ['A4', 1, 5, 'pre', { velocity: 0.41 }],
  ['B4', 1, 2, 'es-', { velocity: 0.41 }],
  ['D5', 1, 4, 'ta-', { velocity: 0.41 }],
  // Compás 56
  ['C5', 4, 3, 'rás', { velocity: 0.45 }],
  // Compás 57 (Coda)
  ['C5', 1, 3, 'Re-', { velocity: 0.51 }],
  ['A4', 1, 1, 'cuér-', { velocity: 0.47 }],
  ['F4', 2, 5, 'da-', { velocity: 0.47 }],
  // Compás 58 (Coda)
  ['Ab4', 2, 1, 'me', { velocity: 0.45 }],
  ['F4', 2, 5, 'hoy', { velocity: 0.41 }],
  // Compás 59 (Coda)
  ['G4', 1, 2, undefined, { velocity: 0.39 }],
  ['C5', 1, 5, undefined, { velocity: 0.35 }],
  ['E5', 2, 1, undefined, { velocity: 0.35 }],
  // Compás 60 (Coda)
  ['C5', 4, 5, '🎸', { velocity: 0.33, pedal: true }],
];

export const RECUERDAME_COCO_MEDIUM_ITEMS: SongStepInput[] = [
  // Compás 1 (Intro)
  [['C3', 'G3', 'E5'], 1, [5, 2, 3], '🎸 Intro', { velocity: 0.52, pedal: true }],
  ['G4', 1, 1, undefined, { velocity: 0.45 }],
  [['C4', 'C5'], 1, [3, 5], undefined, { velocity: 0.49, pedal: false, hands: ['left', 'right'] }],
  ['G4', 1, 1, undefined, { velocity: 0.45 }],
  // Compás 2 (Intro)
  [['A2', 'E3', 'E5'], 1, [5, 2, 5], undefined, { velocity: 0.52, pedal: true }],
  ['A4', 1, 1, undefined, { velocity: 0.45 }],
  [['A3', 'C5'], 1, [3, 3], undefined, { velocity: 0.49, pedal: false, hands: ['left', 'right'] }],
  ['A4', 1, 1, undefined, { velocity: 0.45 }],
  // Compás 3 (Intro)
  [['D3', 'A3', 'F5'], 1, [5, 2, 5], undefined, { velocity: 0.52, pedal: true, hands: ['left', 'left', 'right'] }],
  ['A4', 1, 1, undefined, { velocity: 0.45 }],
  [['D4', 'D5'], 1, [3, 5], undefined, { velocity: 0.49, pedal: false, hands: ['left', 'right'] }],
  ['A4', 1, 1, undefined, { velocity: 0.45 }],
  // Compás 4 (Intro)
  [['G2', 'D3', 'D5'], 1, [5, 2, 5], undefined, { velocity: 0.52, pedal: true }],
  ['B4', 1, 3, undefined, { velocity: 0.45 }],
  [['G3', 'G4'], 2, [3, 1], undefined, { velocity: 0.49, pedal: false }],
  // Compás 5
  [['C3', 'G3', 'G4'], 0.5, [5, 2, 1], 'Re-', { velocity: 0.58, pedal: true }],
  ['C5', 1, 5, 'cuér-', { velocity: 0.51 }],
  ['B4', 0.5, 4, 'da-', { velocity: 0.51 }],
  [['C4', 'G4'], 2, [3, 2], 'me', { velocity: 0.55, pedal: false, hands: ['left', 'right'] }],
  // Compás 6
  [['C3', 'G3', 'G4'], 0.5, [5, 2, 2], 'hoy', { velocity: 0.58, pedal: true }],
  ['Bb4', 1, 4, 'me ten-', { velocity: 0.51 }],
  ['A4', 0.5, 3, 'go que ir', { velocity: 0.51 }],
  ['C4', 0.5, 3, undefined, { velocity: 0.55, pedal: false, hands: ['left'] }],
  ['F4', 1.5, 2, 'a-mor', { velocity: 0.51 }],
  // Compás 7
  [['F3', 'C4', 'A4'], 1, [5, 2, 4], 'no', { velocity: 0.58, pedal: true, hands: ['left', 'left', 'right'] }],
  ['C5', 1, 5, 'llo-', { velocity: 0.51 }],
  [['F4', 'A4'], 1, [3, 3], 'res', { velocity: 0.55, pedal: false, hands: ['left', 'right'] }],
  ['F4', 1, 1, 'por', { velocity: 0.51 }],
  // Compás 8
  [['F3', 'C4', 'Ab4'], 1, [5, 2, 3], 'fa-', { velocity: 0.58, pedal: true, hands: ['left', 'left', 'right'] }],
  ['G4', 1, 2, 'vor', { velocity: 0.51 }],
  ['F4', 2, 1, 'hoy', { velocity: 0.55, pedal: false }],
  // Compás 9
  [['C3', 'G3', 'G4'], 0.5, [5, 2, 2], 'Te', { velocity: 0.58, pedal: true }],
  ['C5', 1, 5, 'lle-', { velocity: 0.51 }],
  ['B4', 0.5, 4, 'vo en', { velocity: 0.51 }],
  [['C4', 'G4'], 2, [3, 2], 'mí', { velocity: 0.55, pedal: false, hands: ['left', 'right'] }],
  // Compás 10
  [['E3', 'B3', 'G#4'], 1, [5, 2, 3], 'en', { velocity: 0.58, pedal: true, hands: ['left', 'left', 'right'] }],
  ['B4', 1, 5, 'mi', { velocity: 0.51 }],
  [['E4', 'E5'], 1, [3, 1], 'co-', { velocity: 0.55, pedal: false, hands: ['left', 'right'] }],
  ['D5', 1, 4, 'ra-', { velocity: 0.51 }],
  // Compás 11
  [['A2', 'E3', 'C5'], 2, [5, 2, 3], 'zón', { velocity: 0.58, pedal: true }],
  [['A3', 'A4'], 1, [1, 1], 'y', { velocity: 0.55, pedal: false, hands: ['left', 'right'] }],
  ['C5', 1, 3, 'cer-', { velocity: 0.51 }],
  // Compás 12
  [['G2', 'D3', 'B4'], 2, [5, 2, 2], 'ca', { velocity: 0.58, pedal: true }],
  [['G3', 'G4'], 2, [1, 1], 'voy', { velocity: 0.55, pedal: false }],
  // Compás 13
  [['C3', 'G4'], 0.5, [5, 1], 'Re-', { velocity: 0.64, pedal: true }],
  ['C5', 0.5, 5, 'cuér-', { velocity: 0.57 }],
  ['G3', 0.5, 3, undefined, { velocity: 0.57, pedal: false }],
  ['B4', 0.5, 2, 'da-', { velocity: 0.57 }],
  [['C4', 'G4'], 1, [3, 1], 'me', { velocity: 0.61, pedal: false, hands: ['left', 'right'] }],
  ['G3', 1, 5, undefined, { velocity: 0.57, pedal: false }],
  // Compás 14
  [['C3', 'G4'], 0.5, [4, 2], 'si', { velocity: 0.64, pedal: true }],
  ['Bb4', 0.5, 4, 'no', { velocity: 0.57 }],
  ['G3', 0.5, 3, undefined, { velocity: 0.57, pedal: false }],
  ['A4', 0.5, 2, 'pue-', { velocity: 0.57 }],
  ['C4', 0.5, 3, undefined, { velocity: 0.61, pedal: false, hands: ['left'] }],
  ['F4', 0.5, 2, 'do', { velocity: 0.57 }],
  ['G3', 1, 3, undefined, { velocity: 0.57, pedal: false }],
  // Compás 15
  [['F3', 'A4'], 1, [4, 2], 'es-', { velocity: 0.64, pedal: true }],
  [['C4', 'C5'], 1, [1, 4], 'tar', { velocity: 0.57, pedal: false, hands: ['left', 'right'] }],
  [['F4', 'D5'], 1, [2, 5], 'jun-', { velocity: 0.61, pedal: false, hands: ['left', 'right'] }],
  [['C4', 'C5'], 1, [5, 4], 'to', { velocity: 0.57, pedal: false, hands: ['left', 'right'] }],
  // Compás 16
  [['F3', 'C5'], 1, [4, 4], 'a', { velocity: 0.64, pedal: true }],
  [['C4', 'Ab4'], 1, [1, 2], 'ti', { velocity: 0.57, pedal: false, hands: ['left', 'right'] }],
  [['F4', 'G4'], 1, [2, 1], 'más', { velocity: 0.61, pedal: false, hands: ['left', 'right'] }],
  ['C4', 1, 5, undefined, { velocity: 0.57, pedal: false, hands: ['left'] }],
  // Compás 17
  [['C3', 'E4'], 1, [4, 2], 'con', { velocity: 0.64, pedal: true }],
  [['G3', 'G4'], 1, [1, 4], 'es-', { velocity: 0.57, pedal: false }],
  [['C4', 'C5'], 1, [2, 5], 'ta', { velocity: 0.61, pedal: false, hands: ['left', 'right'] }],
  [['G3', 'D5'], 1, [5, 2], 'can-', { velocity: 0.57, pedal: false }],
  // Compás 18
  [['D3', 'C5'], 1, [4, 1], 'ción', { velocity: 0.64, pedal: true }],
  ['A3', 0.5, 1, undefined, { velocity: 0.57, pedal: false, hands: ['left'] }],
  ['A4', 0.5, 2, 'y', { velocity: 0.57 }],
  [['D4', 'B4'], 1, [3, 3], 'cer-', { velocity: 0.61, pedal: false, hands: ['left', 'right'] }],
  [['A3', 'A4'], 1, [5, 2], 'ca', { velocity: 0.57, pedal: false, hands: ['left', 'right'] }],
  // Compás 19
  [['G2', 'G4'], 1, [4, 1], 'siem-', { velocity: 0.64, pedal: true }],
  [['D3', 'A4'], 1, [1, 2], 'pre', { velocity: 0.57, pedal: false }],
  [['G3', 'B4'], 1, [2, 3], 'es-', { velocity: 0.61, pedal: false }],
  [['D3', 'D5'], 1, [5, 5], 'ta-', { velocity: 0.57, pedal: false }],
  // Compás 20
  [['C3', 'C5'], 1, [3, 4], 'rás', { velocity: 0.64, pedal: true }],
  ['G3', 1, 1, undefined, { velocity: 0.57, pedal: false }],
  ['C4', 1, 2, undefined, { velocity: 0.61, pedal: false, hands: ['left'] }],
  ['G3', 1, 5, undefined, { velocity: 0.57, pedal: false }],
  // Compás 21
  [['F3', 'C4', 'A4'], 1, [5, 2, 2], '🎵 Interludio', { velocity: 0.58, pedal: true, hands: ['left', 'left', 'right'] }],
  ['C5', 1, 4, undefined, { velocity: 0.51 }],
  [['F4', 'F5'], 1, [3, 5], undefined, { velocity: 0.55, pedal: false, hands: ['left', 'right'] }],
  ['C5', 1, 1, undefined, { velocity: 0.51 }],
  // Compás 22
  [['F3', 'C4', 'Ab4'], 1, [5, 2, 5], undefined, { velocity: 0.58, pedal: true, hands: ['left', 'left', 'right'] }],
  ['C5', 1, 1, undefined, { velocity: 0.51 }],
  [['F4', 'F5'], 1, [3, 5], undefined, { velocity: 0.55, pedal: false, hands: ['left', 'right'] }],
  ['C5', 1, 1, undefined, { velocity: 0.51 }],
  // Compás 23
  [['C3', 'G3', 'G4'], 1, [5, 2, 5], undefined, { velocity: 0.58, pedal: true }],
  ['C5', 1, 1, undefined, { velocity: 0.51 }],
  [['C4', 'E5'], 1, [3, 3], undefined, { velocity: 0.55, pedal: false, hands: ['left', 'right'] }],
  ['C5', 1, 1, undefined, { velocity: 0.51 }],
  // Compás 24
  [['G2', 'D3', 'D5'], 1, [5, 2, 2], undefined, { velocity: 0.58, pedal: true }],
  ['B4', 1, 1, undefined, { velocity: 0.51 }],
  [['G3', 'G4'], 2, [3, 5], undefined, { velocity: 0.55, pedal: false }],
  // Compás 25
  [['C3', 'G3', 'G4'], 0.5, [5, 2, 5], 'Re-', { velocity: 0.62, pedal: true }],
  ['C5', 1, 1, 'cuér-', { velocity: 0.55 }],
  ['B4', 0.5, 4, 'da-', { velocity: 0.55 }],
  [['C4', 'G4'], 2, [3, 2], 'me', { velocity: 0.59, pedal: false, hands: ['left', 'right'] }],
  // Compás 26
  [['C3', 'G3', 'G4'], 0.5, [5, 2, 2], 'hoy', { velocity: 0.62, pedal: true }],
  ['Bb4', 1, 4, 'me ten-', { velocity: 0.55 }],
  ['A4', 0.5, 3, 'go que ir', { velocity: 0.55 }],
  ['C4', 0.5, 3, undefined, { velocity: 0.59, pedal: false, hands: ['left'] }],
  ['F4', 1.5, 2, 'a-mor', { velocity: 0.55 }],
  // Compás 27
  [['F3', 'C4', 'A4'], 1, [5, 2, 4], 'no', { velocity: 0.62, pedal: true, hands: ['left', 'left', 'right'] }],
  ['C5', 1, 5, 'llo-', { velocity: 0.55 }],
  [['F4', 'A4'], 1, [3, 3], 'res', { velocity: 0.59, pedal: false, hands: ['left', 'right'] }],
  ['F4', 1, 1, 'por', { velocity: 0.55 }],
  // Compás 28
  [['F3', 'C4', 'Ab4'], 1, [5, 2, 3], 'fa-', { velocity: 0.62, pedal: true, hands: ['left', 'left', 'right'] }],
  ['G4', 1, 2, 'vor', { velocity: 0.55 }],
  ['F4', 2, 1, 'hoy', { velocity: 0.59, pedal: false }],
  // Compás 29
  [['C3', 'G3', 'G4'], 0.5, [5, 2, 2], 'Te', { velocity: 0.62, pedal: true }],
  ['C5', 1, 5, 'lle-', { velocity: 0.55 }],
  ['B4', 0.5, 4, 'vo en', { velocity: 0.55 }],
  [['C4', 'G4'], 2, [3, 2], 'mí', { velocity: 0.59, pedal: false, hands: ['left', 'right'] }],
  // Compás 30
  [['E3', 'B3', 'G#4'], 1, [5, 2, 3], 'en', { velocity: 0.62, pedal: true, hands: ['left', 'left', 'right'] }],
  ['B4', 1, 5, 'mi', { velocity: 0.55 }],
  [['E4', 'E5'], 1, [3, 1], 'co-', { velocity: 0.59, pedal: false, hands: ['left', 'right'] }],
  ['D5', 1, 4, 'ra-', { velocity: 0.55 }],
  // Compás 31
  [['A2', 'E3', 'C5'], 2, [5, 2, 3], 'zón', { velocity: 0.62, pedal: true }],
  [['A3', 'A4'], 1, [1, 1], 'y', { velocity: 0.59, pedal: false, hands: ['left', 'right'] }],
  ['C5', 1, 3, 'cer-', { velocity: 0.55 }],
  // Compás 32
  [['G2', 'D3', 'B4'], 2, [5, 2, 2], 'ca', { velocity: 0.62, pedal: true }],
  [['G3', 'G4'], 2, [1, 1], 'voy', { velocity: 0.59, pedal: false }],
  // Compás 33
  [['A2', 'C5'], 1, [5, 5], 'Sa-', { velocity: 0.68, pedal: true }],
  [['E3', 'E5'], 1, [1, 1], 'be', { velocity: 0.61, pedal: false }],
  [['A3', 'G5'], 1, [2, 3], 'que', { velocity: 0.65, pedal: false, hands: ['left', 'right'] }],
  [['E3', 'E5'], 1, [5, 1], 'voy', { velocity: 0.61, pedal: false }],
  // Compás 34
  [['E3', 'D5'], 1, [5, 4], 'don-', { velocity: 0.7, pedal: true }],
  [['B3', 'B4'], 1, [1, 2], 'de', { velocity: 0.62, pedal: false, hands: ['left', 'right'] }],
  [['E4', 'E5'], 1, [2, 5], 'tú', { velocity: 0.67, pedal: false, hands: ['left', 'right'] }],
  ['B3', 1, 5, undefined, { velocity: 0.62, pedal: false, hands: ['left'] }],
  // Compás 35
  [['F3', 'C5'], 1, [4, 3], 'can-', { velocity: 0.71, pedal: true }],
  [['C4', 'A4'], 1, [1, 1], 'tas', { velocity: 0.64, pedal: false, hands: ['left', 'right'] }],
  [['F4', 'C5'], 1, [2, 3], 'al', { velocity: 0.68, pedal: false, hands: ['left', 'right'] }],
  [['C4', 'F5'], 1, [5, 4], 'luz', { velocity: 0.64, pedal: false, hands: ['left', 'right'] }],
  // Compás 36
  [['C3', 'E5'], 1, [4, 3], 'de', { velocity: 0.73, pedal: true }],
  ['G3', 1, 1, undefined, { velocity: 0.66, pedal: false }],
  [['C4', 'C5'], 1, [2, 3], 'hoy', { velocity: 0.7, pedal: false, hands: ['left', 'right'] }],
  ['G3', 1, 5, undefined, { velocity: 0.66, pedal: false }],
  // Compás 37
  [['D3', 'F5'], 1, [4, 3], 'has-', { velocity: 0.74, pedal: true }],
  [['A3', 'E5'], 1, [1, 2], 'ta', { velocity: 0.67, pedal: false, hands: ['left', 'right'] }],
  [['D4', 'D5'], 1, [2, 1], 'vol-', { velocity: 0.71, pedal: false, hands: ['left', 'right'] }],
  [['A3', 'A4'], 1, [5, 5], 'ver', { velocity: 0.67, pedal: false, hands: ['left', 'right'] }],
  // Compás 38
  [['E3', 'B4'], 1, [4, 2], 'a', { velocity: 0.76, pedal: true }],
  [['B3', 'E5'], 1, [1, 5], 'es-', { velocity: 0.68, pedal: false, hands: ['left', 'right'] }],
  [['E4', 'G5'], 1, [2, 1], 'tar', { velocity: 0.72, pedal: false, hands: ['left', 'right'] }],
  [['B3', 'E5'], 1, [5, 5], 'aquí', { velocity: 0.68, pedal: false, hands: ['left', 'right'] }],
  // Compás 39
  [['F3', 'A5'], 1, [4, 1], 'a-', { velocity: 0.77, pedal: true }],
  [['C4', 'F5'], 1, [1, 5], 'bra-', { velocity: 0.7, pedal: false, hands: ['left', 'right'] }],
  [['F4', 'C5'], 1, [2, 1], 'za-', { velocity: 0.74, pedal: false, hands: ['left', 'right'] }],
  [['C4', 'F5'], 1, [5, 5], 'dos', { velocity: 0.7, pedal: false, hands: ['left', 'right'] }],
  // Compás 40
  [['G2', 'G5'], 1, [4, 2], 'otra', { velocity: 0.79, pedal: true }],
  ['D3', 1, 1, undefined, { velocity: 0.71, pedal: false }],
  [['G3', 'D5'], 1, [2, 3], 'vez', { velocity: 0.76, pedal: false }],
  ['D3', 1, 5, undefined, { velocity: 0.71, pedal: false }],
  // Compás 41
  [['C3', 'G5'], 0.5, [3, 3], 'Re-', { velocity: 0.72, pedal: true }],
  ['C6', 0.5, 4, 'cuér-', { velocity: 0.65 }],
  ['G3', 0.5, 3, undefined, { velocity: 0.65, pedal: false }],
  ['B5', 0.5, 3, 'da-', { velocity: 0.65 }],
  [['C4', 'G5'], 1, [3, 1], 'me', { velocity: 0.69, pedal: false, hands: ['left', 'right'] }],
  ['G3', 1, 5, undefined, { velocity: 0.65, pedal: false }],
  // Compás 42
  [['C3', 'G5'], 0.5, [4, 3], 'si', { velocity: 0.72, pedal: true }],
  ['Bb5', 0.5, 5, 'no', { velocity: 0.65 }],
  ['G3', 0.5, 3, undefined, { velocity: 0.65, pedal: false }],
  ['A5', 0.5, 3, 'pue-', { velocity: 0.65 }],
  ['C4', 0.5, 3, undefined, { velocity: 0.69, pedal: false, hands: ['left'] }],
  ['F5', 0.5, 3, 'do', { velocity: 0.65 }],
  ['G3', 1, 3, undefined, { velocity: 0.65, pedal: false }],
  // Compás 43
  [['F3', 'A5'], 1, [4, 3], 'es-', { velocity: 0.72, pedal: true }],
  [['C4', 'C6'], 1, [1, 5], 'tar', { velocity: 0.65, pedal: false, hands: ['left', 'right'] }],
  [['F4', 'D6'], 1, [2, 2], 'jun-', { velocity: 0.69, pedal: false, hands: ['left', 'right'] }],
  [['C4', 'C6'], 1, [5, 1], 'to', { velocity: 0.65, pedal: false, hands: ['left', 'right'] }],
  // Compás 44
  [['F3', 'C6'], 1, [4, 1], 'a', { velocity: 0.72, pedal: true }],
  [['C4', 'Ab5'], 1, [1, 5], 'ti', { velocity: 0.65, pedal: false, hands: ['left', 'right'] }],
  [['F4', 'G5'], 1, [2, 4], 'más', { velocity: 0.69, pedal: false, hands: ['left', 'right'] }],
  ['C4', 1, 5, undefined, { velocity: 0.65, pedal: false, hands: ['left'] }],
  // Compás 45
  [['C3', 'E5'], 1, [4, 3], 'con', { velocity: 0.72, pedal: true }],
  [['G3', 'G5'], 1, [1, 5], 'es-', { velocity: 0.65, pedal: false }],
  [['C4', 'C6'], 1, [2, 1], 'ta', { velocity: 0.69, pedal: false, hands: ['left', 'right'] }],
  [['G3', 'D6'], 1, [5, 2], 'can-', { velocity: 0.65, pedal: false }],
  // Compás 46
  [['D3', 'C6'], 1, [4, 1], 'ción', { velocity: 0.72, pedal: true }],
  ['A3', 0.5, 1, undefined, { velocity: 0.65, pedal: false, hands: ['left'] }],
  ['A5', 0.5, 3, 'y', { velocity: 0.65 }],
  [['D4', 'B5'], 1, [3, 4], 'cer-', { velocity: 0.69, pedal: false, hands: ['left', 'right'] }],
  [['A3', 'A5'], 1, [5, 3], 'ca', { velocity: 0.65, pedal: false, hands: ['left', 'right'] }],
  // Compás 47
  [['G2', 'G5'], 1, [4, 2], 'siem-', { velocity: 0.72, pedal: true }],
  [['D3', 'A5'], 1, [1, 3], 'pre', { velocity: 0.65, pedal: false }],
  [['G3', 'B5'], 1, [2, 4], 'es-', { velocity: 0.69, pedal: false }],
  [['D3', 'D6'], 1, [5, 5], 'ta-', { velocity: 0.65, pedal: false }],
  // Compás 48
  [['C3', 'C6'], 1, [3, 4], 'rás', { velocity: 0.72, pedal: true }],
  ['G3', 1, 1, undefined, { velocity: 0.65, pedal: false }],
  ['C4', 1, 2, undefined, { velocity: 0.69, pedal: false, hands: ['left'] }],
  ['G3', 1, 5, undefined, { velocity: 0.65, pedal: false }],
  // Compás 49
  [['C3', 'G4'], 0.5, [4, 2], 'Re-', { velocity: 0.52, pedal: true }],
  ['C5', 0.5, 5, 'cuér-', { velocity: 0.45 }],
  ['G3', 0.5, 3, undefined, { velocity: 0.45, pedal: false }],
  ['B4', 0.5, 2, 'da-', { velocity: 0.45 }],
  [['C4', 'G4'], 1, [3, 1], 'me', { velocity: 0.49, pedal: false, hands: ['left', 'right'] }],
  ['G3', 1, 5, undefined, { velocity: 0.45, pedal: false }],
  // Compás 50
  [['C3', 'G4'], 0.5, [4, 2], 'si', { velocity: 0.52, pedal: true }],
  ['Bb4', 0.5, 4, 'no', { velocity: 0.45 }],
  ['G3', 0.5, 3, undefined, { velocity: 0.45, pedal: false }],
  ['A4', 0.5, 2, 'pue-', { velocity: 0.45 }],
  ['C4', 0.5, 3, undefined, { velocity: 0.49, pedal: false, hands: ['left'] }],
  ['F4', 0.5, 2, 'do', { velocity: 0.45 }],
  ['G3', 1, 3, undefined, { velocity: 0.45, pedal: false }],
  // Compás 51
  [['F3', 'A4'], 1, [4, 2], 'es-', { velocity: 0.52, pedal: true }],
  [['C4', 'C5'], 1, [1, 4], 'tar', { velocity: 0.45, pedal: false, hands: ['left', 'right'] }],
  [['F4', 'D5'], 1, [2, 5], 'jun-', { velocity: 0.49, pedal: false, hands: ['left', 'right'] }],
  [['C4', 'C5'], 1, [5, 4], 'to', { velocity: 0.45, pedal: false, hands: ['left', 'right'] }],
  // Compás 52
  [['F3', 'C5'], 1, [4, 4], 'a', { velocity: 0.52, pedal: true }],
  [['C4', 'Ab4'], 1, [1, 2], 'ti', { velocity: 0.45, pedal: false, hands: ['left', 'right'] }],
  [['F4', 'G4'], 1, [2, 1], 'más', { velocity: 0.49, pedal: false, hands: ['left', 'right'] }],
  ['C4', 1, 5, undefined, { velocity: 0.45, pedal: false, hands: ['left'] }],
  // Compás 53
  [['C3', 'E4'], 1, [4, 2], 'con', { velocity: 0.52, pedal: true }],
  [['G3', 'G4'], 1, [1, 4], 'es-', { velocity: 0.45, pedal: false }],
  [['C4', 'C5'], 1, [2, 5], 'ta', { velocity: 0.49, pedal: false, hands: ['left', 'right'] }],
  [['G3', 'D5'], 1, [5, 2], 'can-', { velocity: 0.45, pedal: false }],
  // Compás 54
  [['D3', 'C5'], 1, [4, 1], 'ción', { velocity: 0.52, pedal: true }],
  ['A3', 0.5, 1, undefined, { velocity: 0.45, pedal: false, hands: ['left'] }],
  ['A4', 0.5, 2, 'y', { velocity: 0.45 }],
  [['D4', 'B4'], 1, [3, 3], 'cer-', { velocity: 0.49, pedal: false, hands: ['left', 'right'] }],
  [['A3', 'A4'], 1, [5, 2], 'ca', { velocity: 0.45, pedal: false, hands: ['left', 'right'] }],
  // Compás 55
  [['G2', 'G4'], 1, [4, 1], 'siem-', { velocity: 0.52, pedal: true }],
  [['D3', 'A4'], 1, [1, 2], 'pre', { velocity: 0.45, pedal: false }],
  [['G3', 'B4'], 1, [2, 3], 'es-', { velocity: 0.49, pedal: false }],
  [['D3', 'D5'], 1, [5, 5], 'ta-', { velocity: 0.45, pedal: false }],
  // Compás 56
  [['C3', 'C5'], 1, [3, 4], 'rás', { velocity: 0.52, pedal: true }],
  ['G3', 1, 1, undefined, { velocity: 0.45, pedal: false }],
  ['C4', 1, 2, undefined, { velocity: 0.49, pedal: false, hands: ['left'] }],
  ['G3', 1, 5, undefined, { velocity: 0.45, pedal: false }],
  // Compás 57 (Coda)
  [['F3', 'C4', 'C5'], 1, [5, 2, 3], 'Re-', { velocity: 0.54, pedal: true, hands: ['left', 'left', 'right'] }],
  ['A4', 1, 1, 'cuér-', { velocity: 0.47 }],
  ['F4', 2, 5, 'da-', { velocity: 0.51, pedal: false }],
  // Compás 58 (Coda)
  [['F3', 'C4', 'Ab4'], 2, [5, 2, 1], 'me', { velocity: 0.48, pedal: true, hands: ['left', 'left', 'right'] }],
  ['F4', 2, 5, 'hoy', { velocity: 0.45, pedal: false }],
  // Compás 59 (Coda)
  [['C3', 'G3', 'G4'], 1, [5, 2, 2], undefined, { velocity: 0.42, pedal: true }],
  ['C5', 1, 5, undefined, { velocity: 0.35 }],
  [['C4', 'E5'], 2, [3, 1], undefined, { velocity: 0.39, pedal: false, hands: ['left', 'right'] }],
  // Compás 60 (Coda)
  [['C3', 'G3', 'C5'], 4, [5, 2, 5], '🎸', { velocity: 0.36, pedal: true }],
];

export const RECUERDAME_COCO_HARD_ITEMS: SongStepInput[] = [
  // Compás 1 (Intro)
  [['C2', 'E5'], 1, [3, 3], '🎸 Intro', { velocity: 0.56, pedal: true }],
  ['G4', 0.5, 1, undefined, { velocity: 0.49 }],
  ['G2', 0.5, 3, undefined, { velocity: 0.49, pedal: false }],
  [['C3', 'C5'], 1, [1, 3], undefined, { velocity: 0.53, pedal: false }],
  [['G2', 'C3', 'G4'], 1, [5, 2, 2], undefined, { velocity: 0.49, pedal: false }],
  // Compás 2 (Intro)
  [['A1', 'E5'], 1, [4, 5], undefined, { velocity: 0.56, pedal: true }],
  ['A4', 0.5, 1, undefined, { velocity: 0.49 }],
  ['E2', 0.5, 3, undefined, { velocity: 0.49, pedal: false }],
  [['A2', 'C5'], 1, [1, 3], undefined, { velocity: 0.53, pedal: false }],
  [['E2', 'A2', 'A4'], 1, [5, 2, 1], undefined, { velocity: 0.49, pedal: false }],
  // Compás 3 (Intro)
  [['D2', 'F5'], 1, [3, 5], undefined, { velocity: 0.56, pedal: true }],
  ['A4', 0.5, 1, undefined, { velocity: 0.49 }],
  ['A2', 0.5, 3, undefined, { velocity: 0.49, pedal: false }],
  [['D3', 'D5'], 1, [1, 3], undefined, { velocity: 0.53, pedal: false }],
  [['A2', 'D3', 'A4'], 1, [5, 2, 2], undefined, { velocity: 0.49, pedal: false }],
  // Compás 4 (Intro)
  [['G1', 'D5'], 1, [4, 5], undefined, { velocity: 0.56, pedal: true }],
  ['B4', 0.5, 3, undefined, { velocity: 0.49 }],
  ['D2', 0.5, 3, undefined, { velocity: 0.49, pedal: false }],
  [['G2', 'G4'], 1, [1, 2], undefined, { velocity: 0.53, pedal: false }],
  [['D2', 'G2'], 1, [5, 2], undefined, { velocity: 0.49, pedal: false }],
  // Compás 5
  [['C2', 'E4', 'G4'], 0.5, [3, 1, 2], 'Re-', { velocity: 0.64, pedal: true }],
  ['C5', 1, 5, 'cuér-', { velocity: 0.57 }],
  [['G2', 'B4'], 0.5, [3, 4], 'da-', { velocity: 0.57, pedal: false }],
  [['C3', 'G4'], 1, [1, 2], 'me', { velocity: 0.61, pedal: false }],
  [['G2', 'C3'], 1, [5, 2], undefined, { velocity: 0.57, pedal: false }],
  // Compás 6
  [['C2', 'E4', 'G4'], 0.5, [4, 1, 2], 'hoy', { velocity: 0.64, pedal: true }],
  ['Bb4', 1, 4, 'me ten-', { velocity: 0.57 }],
  [['G2', 'A4'], 0.5, [3, 3], 'go que ir', { velocity: 0.57, pedal: false }],
  ['C3', 0.5, 1, undefined, { velocity: 0.61, pedal: false }],
  ['F4', 0.5, 2, 'a-mor', { velocity: 0.57 }],
  [['G2', 'C3'], 1, [5, 2], undefined, { velocity: 0.57, pedal: false }],
  // Compás 7
  [['F2', 'F4', 'A4'], 1, [3, 1, 2], 'no', { velocity: 0.64, pedal: true }],
  ['C5', 0.5, 4, 'llo-', { velocity: 0.57 }],
  ['C3', 0.5, 3, undefined, { velocity: 0.57, pedal: false }],
  [['F3', 'A4'], 1, [1, 2], 'res', { velocity: 0.61, pedal: false }],
  [['C3', 'F3', 'F4'], 1, [5, 2, 1], 'por', { velocity: 0.57, pedal: false }],
  // Compás 8
  [['F2', 'F4', 'Ab4'], 1, [4, 1, 2], 'fa-', { velocity: 0.64, pedal: true }],
  ['G4', 0.5, 1, 'vor', { velocity: 0.57 }],
  ['C3', 0.5, 3, undefined, { velocity: 0.57, pedal: false }],
  [['F3', 'F4'], 1, [1, 2], 'hoy', { velocity: 0.61, pedal: false }],
  [['C3', 'F3'], 1, [5, 2], undefined, { velocity: 0.57, pedal: false }],
  // Compás 9
  [['C2', 'E4', 'G4'], 0.5, [4, 1, 2], 'Te', { velocity: 0.64, pedal: true }],
  ['C5', 1, 5, 'lle-', { velocity: 0.57 }],
  [['G2', 'B4'], 0.5, [3, 4], 'vo en', { velocity: 0.57, pedal: false }],
  [['C3', 'G4'], 1, [1, 2], 'mí', { velocity: 0.61, pedal: false }],
  [['G2', 'C3'], 1, [5, 2], undefined, { velocity: 0.57, pedal: false }],
  // Compás 10
  [['E2', 'E4', 'G#4'], 1, [4, 1, 2], 'en', { velocity: 0.64, pedal: true }],
  ['B4', 0.5, 4, 'mi', { velocity: 0.57 }],
  ['B2', 0.5, 3, undefined, { velocity: 0.57, pedal: false }],
  [['E3', 'E5'], 1, [1, 3], 'co-', { velocity: 0.61, pedal: false }],
  [['B2', 'E3', 'D5'], 1, [5, 2, 2], 'ra-', { velocity: 0.57, pedal: false }],
  // Compás 11
  [['A1', 'A4', 'C5'], 1.5, [4, 1, 2], 'zón', { velocity: 0.64, pedal: true }],
  ['E2', 0.5, 1, undefined, { velocity: 0.57, pedal: false }],
  [['A2', 'A4'], 1, [2, 2], 'y', { velocity: 0.61, pedal: false }],
  [['E2', 'A2', 'C5'], 1, [5, 2, 4], 'cer-', { velocity: 0.57, pedal: false }],
  // Compás 12
  [['G1', 'G4', 'B4'], 1.5, [4, 1, 2], 'ca', { velocity: 0.64, pedal: true }],
  ['D2', 0.5, 1, undefined, { velocity: 0.57, pedal: false }],
  [['G2', 'G4'], 1, [2, 2], 'voy', { velocity: 0.61, pedal: false }],
  [['D2', 'G2'], 1, [5, 2], undefined, { velocity: 0.57, pedal: false }],
  // Compás 13
  [['C2', 'G4'], 0.5, [3, 2], 'Re-', { velocity: 0.72, pedal: true }],
  [['E4', 'C5'], 1, [1, 5], 'cuér-', { velocity: 0.65 }],
  [['G2', 'B4'], 0.5, [3, 4], 'da-', { velocity: 0.65, pedal: false }],
  [['C3', 'E4', 'G4'], 1, [1, 1, 2], 'me', { velocity: 0.69, pedal: false }],
  [['G2', 'C3'], 1, [5, 2], undefined, { velocity: 0.65, pedal: false }],
  // Compás 14
  [['C2', 'G4'], 0.5, [4, 2], 'si', { velocity: 0.72, pedal: true }],
  [['G4', 'Bb4'], 1, [1, 2], 'no', { velocity: 0.65 }],
  [['G2', 'C4', 'A4'], 0.5, [3, 1, 5], 'pue-', { velocity: 0.65, pedal: false }],
  ['C3', 0.5, 1, undefined, { velocity: 0.69, pedal: false }],
  [['C4', 'F4'], 0.5, [1, 3], 'do', { velocity: 0.65 }],
  [['G2', 'C3'], 1, [5, 2], undefined, { velocity: 0.65, pedal: false }],
  // Compás 15
  [['F2', 'F4', 'A4'], 1, [3, 1, 2], 'es-', { velocity: 0.72, pedal: true }],
  [['A4', 'C5'], 0.5, [1, 2], 'tar', { velocity: 0.65 }],
  ['C3', 0.5, 3, undefined, { velocity: 0.65, pedal: false }],
  [['F3', 'F4', 'D5'], 1, [1, 1, 5], 'jun-', { velocity: 0.69, pedal: false }],
  [['C3', 'F3', 'A4', 'C5'], 1, [5, 2, 1, 2], 'to', { velocity: 0.65, pedal: false }],
  // Compás 16
  [['F2', 'Ab4', 'C5'], 1, [4, 1, 2], 'a', { velocity: 0.72, pedal: true }],
  [['F4', 'Ab4'], 0.5, [1, 2], 'ti', { velocity: 0.65 }],
  ['C3', 0.5, 3, undefined, { velocity: 0.65, pedal: false }],
  [['F3', 'C4', 'G4'], 1, [1, 1, 4], 'más', { velocity: 0.69, pedal: false }],
  [['C3', 'F3'], 1, [5, 2], undefined, { velocity: 0.65, pedal: false }],
  // Compás 17
  [['C2', 'C4', 'E4'], 1, [4, 1, 2], 'con', { velocity: 0.72, pedal: true }],
  [['E4', 'G4'], 0.5, [1, 2], 'es-', { velocity: 0.65 }],
  ['G2', 0.5, 3, undefined, { velocity: 0.65, pedal: false }],
  [['C3', 'E4', 'C5'], 1, [1, 1, 5], 'ta', { velocity: 0.69, pedal: false }],
  [['G2', 'C3', 'G4', 'D5'], 1, [5, 2, 1, 4], 'can-', { velocity: 0.65, pedal: false }],
  // Compás 18
  [['D2', 'A4', 'C5'], 1.5, [4, 1, 2], 'ción', { velocity: 0.72, pedal: true }],
  [['A2', 'A4'], 0.5, [1, 1], 'y', { velocity: 0.65, pedal: false }],
  [['D3', 'D4', 'B4'], 1, [2, 1, 5], 'cer-', { velocity: 0.69, pedal: false }],
  [['A2', 'D3', 'F4', 'A4'], 1, [5, 2, 1, 2], 'ca', { velocity: 0.65, pedal: false }],
  // Compás 19
  [['G1', 'B3', 'G4'], 1, [4, 1, 5], 'siem-', { velocity: 0.72, pedal: true }],
  [['F4', 'A4'], 0.5, [1, 2], 'pre', { velocity: 0.65 }],
  ['D2', 0.5, 3, undefined, { velocity: 0.65, pedal: false }],
  [['G2', 'G4', 'B4'], 1, [1, 1, 2], 'es-', { velocity: 0.69, pedal: false }],
  [['D2', 'G2', 'B4', 'D5'], 1, [5, 2, 1, 2], 'ta-', { velocity: 0.65, pedal: false }],
  // Compás 20
  [['C2', 'E4', 'C5'], 1.5, [3, 1, 5], 'rás', { velocity: 0.72, pedal: true }],
  ['G2', 0.5, 1, undefined, { velocity: 0.65, pedal: false }],
  ['C3', 1, 2, undefined, { velocity: 0.69, pedal: false }],
  [['G2', 'C3'], 1, [5, 2], undefined, { velocity: 0.65, pedal: false }],
  // Compás 21
  [['F2', 'A4'], 0.5, [3, 2], '🎵 Interludio', { velocity: 0.62, pedal: true }],
  ['C3', 0.5, 1, undefined, { velocity: 0.55, pedal: false }],
  [['F3', 'C5'], 0.5, [2, 3], undefined, { velocity: 0.55, pedal: false }],
  ['C3', 0.5, 5, undefined, { velocity: 0.55, pedal: false }],
  [['A3', 'F5'], 0.5, [1, 3], undefined, { velocity: 0.59, pedal: false, hands: ['left', 'right'] }],
  ['F3', 0.5, 3, undefined, { velocity: 0.55, pedal: false }],
  [['C3', 'C5'], 0.5, [5, 3], undefined, { velocity: 0.55, pedal: false }],
  ['F3', 0.5, 1, undefined, { velocity: 0.55, pedal: false }],
  // Compás 22
  [['F2', 'Ab4'], 0.5, [5, 2], undefined, { velocity: 0.62, pedal: true }],
  ['C3', 0.5, 1, undefined, { velocity: 0.55, pedal: false }],
  [['F3', 'C5'], 0.5, [2, 3], undefined, { velocity: 0.55, pedal: false }],
  ['C3', 0.5, 5, undefined, { velocity: 0.55, pedal: false }],
  [['Ab3', 'F5'], 0.5, [1, 3], undefined, { velocity: 0.59, pedal: false }],
  ['F3', 0.5, 3, undefined, { velocity: 0.55, pedal: false }],
  [['C3', 'C5'], 0.5, [5, 3], undefined, { velocity: 0.55, pedal: false }],
  ['F3', 0.5, 1, undefined, { velocity: 0.55, pedal: false }],
  // Compás 23
  [['C2', 'G4'], 0.5, [5, 2], undefined, { velocity: 0.62, pedal: true }],
  ['G2', 0.5, 1, undefined, { velocity: 0.55, pedal: false }],
  [['C3', 'C5'], 0.5, [2, 3], undefined, { velocity: 0.55, pedal: false }],
  ['G2', 0.5, 5, undefined, { velocity: 0.55, pedal: false }],
  [['E3', 'E5'], 0.5, [1, 3], undefined, { velocity: 0.59, pedal: false }],
  ['C3', 0.5, 3, undefined, { velocity: 0.55, pedal: false }],
  [['G2', 'C5'], 0.5, [5, 3], undefined, { velocity: 0.55, pedal: false }],
  ['C3', 0.5, 1, undefined, { velocity: 0.55, pedal: false }],
  // Compás 24
  [['G1', 'D5'], 0.5, [5, 3], undefined, { velocity: 0.62, pedal: true }],
  ['D2', 0.5, 1, undefined, { velocity: 0.55, pedal: false }],
  [['G2', 'B4'], 0.5, [2, 2], undefined, { velocity: 0.55, pedal: false }],
  ['D2', 0.5, 5, undefined, { velocity: 0.55, pedal: false }],
  [['B2', 'G4'], 0.5, [1, 2], undefined, { velocity: 0.59, pedal: false }],
  ['G2', 0.5, 3, undefined, { velocity: 0.55, pedal: false }],
  ['D2', 0.5, 5, undefined, { velocity: 0.55, pedal: false }],
  ['G2', 0.5, 1, undefined, { velocity: 0.55, pedal: false }],
  // Compás 25
  [['C2', 'E4', 'G4'], 0.5, [5, 1, 2], 'Re-', { velocity: 0.68, pedal: true }],
  ['C5', 1, 5, 'cuér-', { velocity: 0.61 }],
  [['G2', 'B4'], 0.5, [3, 4], 'da-', { velocity: 0.61, pedal: false }],
  [['C3', 'G4'], 1, [1, 2], 'me', { velocity: 0.65, pedal: false }],
  [['G2', 'C3'], 1, [5, 2], undefined, { velocity: 0.61, pedal: false }],
  // Compás 26
  [['C2', 'E4', 'G4'], 0.5, [4, 1, 2], 'hoy', { velocity: 0.68, pedal: true }],
  ['Bb4', 1, 4, 'me ten-', { velocity: 0.61 }],
  [['G2', 'A4'], 0.5, [3, 3], 'go que ir', { velocity: 0.61, pedal: false }],
  ['C3', 0.5, 1, undefined, { velocity: 0.65, pedal: false }],
  ['F4', 0.5, 2, 'a-mor', { velocity: 0.61 }],
  [['G2', 'C3'], 1, [5, 2], undefined, { velocity: 0.61, pedal: false }],
  // Compás 27
  [['F2', 'F4', 'A4'], 1, [3, 1, 2], 'no', { velocity: 0.68, pedal: true }],
  ['C5', 0.5, 4, 'llo-', { velocity: 0.61 }],
  ['C3', 0.5, 3, undefined, { velocity: 0.61, pedal: false }],
  [['F3', 'A4'], 1, [1, 2], 'res', { velocity: 0.65, pedal: false }],
  [['C3', 'F3', 'F4'], 1, [5, 2, 1], 'por', { velocity: 0.61, pedal: false }],
  // Compás 28
  [['F2', 'F4', 'Ab4'], 1, [4, 1, 2], 'fa-', { velocity: 0.68, pedal: true }],
  ['G4', 0.5, 1, 'vor', { velocity: 0.61 }],
  ['C3', 0.5, 3, undefined, { velocity: 0.61, pedal: false }],
  [['F3', 'F4'], 1, [1, 2], 'hoy', { velocity: 0.65, pedal: false }],
  [['C3', 'F3'], 1, [5, 2], undefined, { velocity: 0.61, pedal: false }],
  // Compás 29
  [['C2', 'E4', 'G4'], 0.5, [4, 1, 2], 'Te', { velocity: 0.68, pedal: true }],
  ['C5', 1, 5, 'lle-', { velocity: 0.61 }],
  [['G2', 'B4'], 0.5, [3, 4], 'vo en', { velocity: 0.61, pedal: false }],
  [['C3', 'G4'], 1, [1, 2], 'mí', { velocity: 0.65, pedal: false }],
  [['G2', 'C3'], 1, [5, 2], undefined, { velocity: 0.61, pedal: false }],
  // Compás 30
  [['E2', 'E4', 'G#4'], 1, [4, 1, 2], 'en', { velocity: 0.68, pedal: true }],
  ['B4', 0.5, 4, 'mi', { velocity: 0.61 }],
  ['B2', 0.5, 3, undefined, { velocity: 0.61, pedal: false }],
  [['E3', 'E5'], 1, [1, 3], 'co-', { velocity: 0.65, pedal: false }],
  [['B2', 'E3', 'D5'], 1, [5, 2, 2], 'ra-', { velocity: 0.61, pedal: false }],
  // Compás 31
  [['A1', 'A4', 'C5'], 1.5, [4, 1, 2], 'zón', { velocity: 0.68, pedal: true }],
  ['E2', 0.5, 1, undefined, { velocity: 0.61, pedal: false }],
  [['A2', 'A4'], 1, [2, 2], 'y', { velocity: 0.65, pedal: false }],
  [['E2', 'A2', 'C5'], 1, [5, 2, 4], 'cer-', { velocity: 0.61, pedal: false }],
  // Compás 32
  [['G1', 'G4', 'B4'], 1.5, [4, 1, 2], 'ca', { velocity: 0.68, pedal: true }],
  ['D2', 0.5, 1, undefined, { velocity: 0.61, pedal: false }],
  [['G2', 'G4'], 1, [2, 2], 'voy', { velocity: 0.65, pedal: false }],
  [['D2', 'G2'], 1, [5, 2], undefined, { velocity: 0.61, pedal: false }],
  // Compás 33
  [['A1', 'A4', 'C5'], 0.5, [4, 1, 2], 'Sa-', { velocity: 0.76, pedal: true }],
  ['E2', 0.5, 1, undefined, { velocity: 0.69, pedal: false }],
  [['A2', 'C5', 'E5'], 0.5, [2, 1, 2], 'be', { velocity: 0.69, pedal: false }],
  ['E2', 0.5, 5, undefined, { velocity: 0.69, pedal: false }],
  [['C3', 'E5', 'G5'], 0.5, [1, 1, 2], 'que', { velocity: 0.73, pedal: false }],
  ['A2', 0.5, 3, undefined, { velocity: 0.69, pedal: false }],
  [['E2', 'C5', 'E5'], 0.5, [5, 1, 2], 'voy', { velocity: 0.69, pedal: false }],
  ['A2', 0.5, 1, undefined, { velocity: 0.69, pedal: false }],
  // Compás 34
  [['E2', 'B4', 'D5'], 0.5, [5, 1, 2], 'don-', { velocity: 0.78, pedal: true }],
  ['B2', 0.5, 1, undefined, { velocity: 0.71, pedal: false }],
  [['E3', 'G4', 'B4'], 0.5, [2, 1, 2], 'de', { velocity: 0.71, pedal: false }],
  ['B2', 0.5, 5, undefined, { velocity: 0.71, pedal: false }],
  [['G3', 'G4', 'E5'], 0.5, [1, 1, 5], 'tú', { velocity: 0.75, pedal: false }],
  ['E3', 0.5, 3, undefined, { velocity: 0.71, pedal: false }],
  ['B2', 0.5, 5, undefined, { velocity: 0.71, pedal: false }],
  ['E3', 0.5, 1, undefined, { velocity: 0.71, pedal: false }],
  // Compás 35
  [['F2', 'A4', 'C5'], 0.5, [5, 1, 2], 'can-', { velocity: 0.8, pedal: true }],
  ['C3', 0.5, 1, undefined, { velocity: 0.73, pedal: false }],
  [['F3', 'F4', 'A4'], 0.5, [2, 1, 2], 'tas', { velocity: 0.73, pedal: false }],
  ['C3', 0.5, 5, undefined, { velocity: 0.73, pedal: false }],
  [['A3', 'A4', 'C5'], 0.5, [1, 1, 2], 'al', { velocity: 0.77, pedal: false, hands: ['left', 'right', 'right'] }],
  ['F3', 0.5, 3, undefined, { velocity: 0.73, pedal: false }],
  [['C3', 'A4', 'F5'], 0.5, [5, 1, 5], 'luz', { velocity: 0.73, pedal: false }],
  ['F3', 0.5, 1, undefined, { velocity: 0.73, pedal: false }],
  // Compás 36
  [['C2', 'C5', 'E5'], 0.5, [5, 1, 2], 'de', { velocity: 0.82, pedal: true }],
  ['G2', 0.5, 1, undefined, { velocity: 0.75, pedal: false }],
  ['C3', 0.5, 2, undefined, { velocity: 0.75, pedal: false }],
  ['G2', 0.5, 5, undefined, { velocity: 0.75, pedal: false }],
  [['E3', 'E4', 'C5'], 0.5, [1, 1, 5], 'hoy', { velocity: 0.79, pedal: false }],
  ['C3', 0.5, 3, undefined, { velocity: 0.75, pedal: false }],
  ['G2', 0.5, 5, undefined, { velocity: 0.75, pedal: false }],
  ['C3', 0.5, 1, undefined, { velocity: 0.75, pedal: false }],
  // Compás 37
  [['D2', 'D5', 'F5'], 0.5, [5, 1, 2], 'has-', { velocity: 0.84, pedal: true }],
  ['A2', 0.5, 1, undefined, { velocity: 0.77, pedal: false }],
  [['D3', 'A4', 'E5'], 0.5, [2, 1, 4], 'ta', { velocity: 0.77, pedal: false }],
  ['A2', 0.5, 5, undefined, { velocity: 0.77, pedal: false }],
  [['F3', 'F4', 'D5'], 0.5, [1, 1, 5], 'vol-', { velocity: 0.81, pedal: false }],
  ['D3', 0.5, 3, undefined, { velocity: 0.77, pedal: false }],
  [['A2', 'F4', 'A4'], 0.5, [5, 1, 2], 'ver', { velocity: 0.77, pedal: false }],
  ['D3', 0.5, 1, undefined, { velocity: 0.77, pedal: false }],
  // Compás 38
  [['E2', 'G4', 'B4'], 0.5, [5, 1, 2], 'a', { velocity: 0.86, pedal: true }],
  ['B2', 0.5, 1, undefined, { velocity: 0.79, pedal: false }],
  [['E3', 'G4', 'E5'], 0.5, [2, 1, 5], 'es-', { velocity: 0.79, pedal: false }],
  ['B2', 0.5, 5, undefined, { velocity: 0.79, pedal: false }],
  [['G3', 'E5', 'G5'], 0.5, [1, 1, 2], 'tar', { velocity: 0.83, pedal: false }],
  ['E3', 0.5, 3, undefined, { velocity: 0.79, pedal: false }],
  [['B2', 'G4', 'E5'], 0.5, [5, 1, 5], 'aquí', { velocity: 0.79, pedal: false }],
  ['E3', 0.5, 1, undefined, { velocity: 0.79, pedal: false }],
  // Compás 39
  [['F2', 'F5', 'A5'], 0.5, [5, 1, 2], 'a-', { velocity: 0.88, pedal: true }],
  ['C3', 0.5, 1, undefined, { velocity: 0.81, pedal: false }],
  [['F3', 'A4', 'F5'], 0.5, [2, 1, 5], 'bra-', { velocity: 0.81, pedal: false }],
  ['C3', 0.5, 5, undefined, { velocity: 0.81, pedal: false }],
  [['A3', 'A4', 'C5'], 0.5, [1, 1, 2], 'za-', { velocity: 0.85, pedal: false, hands: ['left', 'right', 'right'] }],
  ['F3', 0.5, 3, undefined, { velocity: 0.81, pedal: false }],
  [['C3', 'A4', 'F5'], 0.5, [5, 1, 5], 'dos', { velocity: 0.81, pedal: false }],
  ['F3', 0.5, 1, undefined, { velocity: 0.81, pedal: false }],
  // Compás 40
  [['G1', 'B4', 'G5'], 0.5, [5, 1, 5], 'otra', { velocity: 0.9, pedal: true }],
  ['D2', 0.5, 1, undefined, { velocity: 0.83, pedal: false }],
  ['G2', 0.5, 2, undefined, { velocity: 0.83, pedal: false }],
  ['D2', 0.5, 5, undefined, { velocity: 0.83, pedal: false }],
  [['B2', 'B4', 'D5'], 0.5, [1, 1, 2], 'vez', { velocity: 0.87, pedal: false }],
  ['G2', 0.5, 3, undefined, { velocity: 0.83, pedal: false }],
  ['D2', 0.5, 5, undefined, { velocity: 0.83, pedal: false }],
  ['G2', 0.5, 1, undefined, { velocity: 0.83, pedal: false }],
  // Compás 41
  [['C2', 'G5'], 0.5, [5, 3], 'Re-', { velocity: 0.8, pedal: true }],
  [['E5', 'C6'], 1, [1, 5], 'cuér-', { velocity: 0.73 }],
  [['G2', 'B5'], 0.5, [3, 4], 'da-', { velocity: 0.73, pedal: false }],
  [['C3', 'E5', 'G5'], 1, [1, 1, 2], 'me', { velocity: 0.77, pedal: false }],
  [['G2', 'C3'], 1, [5, 2], undefined, { velocity: 0.73, pedal: false }],
  // Compás 42
  [['C2', 'G5'], 0.5, [4, 3], 'si', { velocity: 0.8, pedal: true }],
  [['G5', 'Bb5'], 1, [1, 2], 'no', { velocity: 0.73 }],
  [['G2', 'C5', 'A5'], 0.5, [3, 1, 5], 'pue-', { velocity: 0.73, pedal: false }],
  ['C3', 0.5, 1, undefined, { velocity: 0.77, pedal: false }],
  [['C5', 'F5'], 0.5, [1, 3], 'do', { velocity: 0.73 }],
  [['G2', 'C3'], 1, [5, 2], undefined, { velocity: 0.73, pedal: false }],
  // Compás 43
  [['F2', 'F5', 'A5'], 1, [3, 1, 2], 'es-', { velocity: 0.8, pedal: true }],
  [['A5', 'C6'], 0.5, [1, 2], 'tar', { velocity: 0.73 }],
  ['C3', 0.5, 3, undefined, { velocity: 0.73, pedal: false }],
  [['F3', 'F5', 'D6'], 1, [1, 1, 5], 'jun-', { velocity: 0.77, pedal: false }],
  [['C3', 'F3', 'A5', 'C6'], 1, [5, 2, 1, 2], 'to', { velocity: 0.73, pedal: false }],
  // Compás 44
  [['F2', 'Ab5', 'C6'], 1, [4, 1, 2], 'a', { velocity: 0.8, pedal: true }],
  [['F5', 'Ab5'], 0.5, [1, 2], 'ti', { velocity: 0.73 }],
  ['C3', 0.5, 3, undefined, { velocity: 0.73, pedal: false }],
  [['F3', 'C5', 'G5'], 1, [1, 1, 4], 'más', { velocity: 0.77, pedal: false }],
  [['C3', 'F3'], 1, [5, 2], undefined, { velocity: 0.73, pedal: false }],
  // Compás 45
  [['C2', 'C5', 'E5'], 1, [4, 1, 2], 'con', { velocity: 0.8, pedal: true }],
  [['E5', 'G5'], 0.5, [1, 2], 'es-', { velocity: 0.73 }],
  ['G2', 0.5, 3, undefined, { velocity: 0.73, pedal: false }],
  [['C3', 'E5', 'C6'], 1, [1, 1, 5], 'ta', { velocity: 0.77, pedal: false }],
  [['G2', 'C3', 'G5', 'D6'], 1, [5, 2, 1, 4], 'can-', { velocity: 0.73, pedal: false }],
  // Compás 46
  [['D2', 'A5', 'C6'], 1.5, [4, 1, 2], 'ción', { velocity: 0.8, pedal: true }],
  [['A2', 'A5'], 0.5, [1, 1], 'y', { velocity: 0.73, pedal: false }],
  [['D3', 'D5', 'B5'], 1, [2, 1, 5], 'cer-', { velocity: 0.77, pedal: false }],
  [['A2', 'D3', 'F5', 'A5'], 1, [5, 2, 1, 2], 'ca', { velocity: 0.73, pedal: false }],
  // Compás 47
  [['G1', 'B4', 'G5'], 1, [4, 1, 5], 'siem-', { velocity: 0.8, pedal: true }],
  [['F5', 'A5'], 0.5, [1, 2], 'pre', { velocity: 0.73 }],
  ['D2', 0.5, 3, undefined, { velocity: 0.73, pedal: false }],
  [['G2', 'G5', 'B5'], 1, [1, 1, 2], 'es-', { velocity: 0.77, pedal: false }],
  [['D2', 'G2', 'B5', 'D6'], 1, [5, 2, 1, 2], 'ta-', { velocity: 0.73, pedal: false }],
  // Compás 48
  [['C2', 'E5', 'C6'], 1.5, [3, 1, 5], 'rás', { velocity: 0.8, pedal: true }],
  ['G2', 0.5, 1, undefined, { velocity: 0.73, pedal: false }],
  ['C3', 1, 2, undefined, { velocity: 0.77, pedal: false }],
  [['G2', 'C3'], 1, [5, 2], undefined, { velocity: 0.73, pedal: false }],
  // Compás 49
  [['C2', 'G4'], 0.5, [4, 2], 'Re-', { velocity: 0.6, pedal: true }],
  ['C5', 1, 5, 'cuér-', { velocity: 0.53 }],
  [['G2', 'B4'], 0.5, [3, 4], 'da-', { velocity: 0.53, pedal: false }],
  [['C3', 'G4'], 1, [1, 2], 'me', { velocity: 0.57, pedal: false }],
  [['G2', 'C3'], 1, [5, 2], undefined, { velocity: 0.53, pedal: false }],
  // Compás 50
  [['C2', 'G4'], 0.5, [4, 2], 'si', { velocity: 0.6, pedal: true }],
  ['Bb4', 1, 4, 'no', { velocity: 0.53 }],
  [['G2', 'A4'], 0.5, [3, 3], 'pue-', { velocity: 0.53, pedal: false }],
  ['C3', 0.5, 1, undefined, { velocity: 0.57, pedal: false }],
  ['F4', 0.5, 2, 'do', { velocity: 0.53 }],
  [['G2', 'C3'], 1, [5, 2], undefined, { velocity: 0.53, pedal: false }],
  // Compás 51
  [['F2', 'A4'], 1, [3, 2], 'es-', { velocity: 0.6, pedal: true }],
  ['C5', 0.5, 4, 'tar', { velocity: 0.53 }],
  ['C3', 0.5, 3, undefined, { velocity: 0.53, pedal: false }],
  [['F3', 'D5'], 1, [1, 3], 'jun-', { velocity: 0.57, pedal: false }],
  [['C3', 'F3', 'C5'], 1, [5, 2, 2], 'to', { velocity: 0.53, pedal: false }],
  // Compás 52
  [['F2', 'C5'], 1, [4, 2], 'a', { velocity: 0.6, pedal: true }],
  ['Ab4', 0.5, 1, 'ti', { velocity: 0.53 }],
  ['C3', 0.5, 3, undefined, { velocity: 0.53, pedal: false }],
  [['F3', 'G4'], 1, [1, 2], 'más', { velocity: 0.57, pedal: false }],
  [['C3', 'F3'], 1, [5, 2], undefined, { velocity: 0.53, pedal: false }],
  // Compás 53
  [['C2', 'E4'], 1, [4, 2], 'con', { velocity: 0.6, pedal: true }],
  ['G4', 0.5, 4, 'es-', { velocity: 0.53 }],
  ['G2', 0.5, 3, undefined, { velocity: 0.53, pedal: false }],
  [['C3', 'C5'], 1, [1, 3], 'ta', { velocity: 0.57, pedal: false }],
  [['G2', 'C3', 'D5'], 1, [5, 2, 4], 'can-', { velocity: 0.53, pedal: false }],
  // Compás 54
  [['D2', 'C5'], 1.5, [4, 3], 'ción', { velocity: 0.6, pedal: true }],
  [['A2', 'A4'], 0.5, [1, 1], 'y', { velocity: 0.53, pedal: false }],
  [['D3', 'B4'], 1, [2, 2], 'cer-', { velocity: 0.57, pedal: false }],
  [['A2', 'D3', 'A4'], 1, [5, 2, 1], 'ca', { velocity: 0.53, pedal: false }],
  // Compás 55
  [['G1', 'G4'], 1, [4, 4], 'siem-', { velocity: 0.6, pedal: true }],
  ['A4', 0.5, 5, 'pre', { velocity: 0.53 }],
  ['D2', 0.5, 3, undefined, { velocity: 0.53, pedal: false }],
  [['G2', 'B4'], 1, [1, 2], 'es-', { velocity: 0.57, pedal: false }],
  [['D2', 'G2', 'D5'], 1, [5, 2, 4], 'ta-', { velocity: 0.53, pedal: false }],
  // Compás 56
  [['C2', 'C5'], 1.5, [3, 3], 'rás', { velocity: 0.6, pedal: true }],
  ['G2', 0.5, 1, undefined, { velocity: 0.53, pedal: false }],
  ['C3', 1, 2, undefined, { velocity: 0.57, pedal: false }],
  [['G2', 'C3'], 1, [5, 2], undefined, { velocity: 0.53, pedal: false }],
  // Compás 57 (Coda)
  [['F2', 'C5'], 1, [3, 3], 'Re-', { velocity: 0.56, pedal: true }],
  ['A4', 0.5, 1, 'cuér-', { velocity: 0.49 }],
  ['C3', 0.5, 3, undefined, { velocity: 0.49, pedal: false }],
  [['F3', 'F4'], 1, [1, 2], 'da-', { velocity: 0.53, pedal: false }],
  [['C3', 'F3'], 1, [5, 2], undefined, { velocity: 0.49, pedal: false }],
  // Compás 58 (Coda)
  [['F2', 'Ab4'], 1.5, [4, 2], 'me', { velocity: 0.5, pedal: true }],
  ['C3', 0.5, 1, undefined, { velocity: 0.43, pedal: false }],
  [['F3', 'F4'], 1, [2, 2], 'hoy', { velocity: 0.47, pedal: false }],
  [['C3', 'F3'], 1, [5, 2], undefined, { velocity: 0.43, pedal: false }],
  // Compás 59 (Coda)
  [['C2', 'G4'], 1, [4, 2], undefined, { velocity: 0.44, pedal: true }],
  ['C5', 0.5, 5, undefined, { velocity: 0.37 }],
  ['G2', 0.5, 3, undefined, { velocity: 0.37, pedal: false }],
  [['C3', 'E5'], 1, [1, 3], undefined, { velocity: 0.41, pedal: false }],
  [['G2', 'C3'], 1, [5, 2], undefined, { velocity: 0.37, pedal: false }],
  // Compás 60 (Coda)
  [['C2', 'G2', 'E4', 'G4', 'C5'], 4, [5, 2, 1, 2, 5], '🎸', { velocity: 0.38, pedal: true }],
];
