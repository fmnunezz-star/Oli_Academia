import type { SongStepInput } from '../../songbookHelper';

/**
 * Always With Me / Itsumo Nando Demo (El Viaje de Chihiro) — Joe Hisaishi / Youmi Kimura
 * Versión COMPLETA en vals de cajita de música (120 compases en 3/4, Fa Mayor)
 * Estructura: Intro → Estrofa 1 → Estribillo 1 → Interludio del tren → Estrofa 2 →
 * Estribillo 2 → Puente → Estribillo Final → Outro cristalino.
 */

export const CHIHIRO_ALWAYS_WITH_ME_EASY_BPM = 102;
export const CHIHIRO_ALWAYS_WITH_ME_MEDIUM_BPM = 116;
export const CHIHIRO_ALWAYS_WITH_ME_HARD_BPM = 122;

export const CHIHIRO_ALWAYS_WITH_ME_EASY_ITEMS: SongStepInput[] = [
  // Compás 1 (Intro)
  ['F5', 0.5, 3, '🐉 Intro', { velocity: 0.48 }],
  ['A5', 0.5, 5, undefined, { velocity: 0.45 }],
  ['C6', 1, 1, undefined, { velocity: 0.45 }],
  ['A5', 1, 5, undefined, { velocity: 0.45 }],
  // Compás 2 (Intro)
  ['E5', 0.5, 1, undefined, { velocity: 0.5 }],
  ['G5', 0.5, 3, undefined, { velocity: 0.46 }],
  ['C6', 1, 4, undefined, { velocity: 0.46 }],
  ['G5', 1, 1, undefined, { velocity: 0.46 }],
  // Compás 3 (Intro)
  ['D5', 0.5, 5, undefined, { velocity: 0.52 }],
  ['F5', 0.5, 1, undefined, { velocity: 0.47 }],
  ['A5', 1, 3, undefined, { velocity: 0.47 }],
  ['F5', 1, 1, undefined, { velocity: 0.47 }],
  // Compás 4 (Intro)
  ['C5', 0.5, 5, undefined, { velocity: 0.53 }],
  ['E5', 0.5, 1, undefined, { velocity: 0.49 }],
  ['A5', 1, 5, undefined, { velocity: 0.49 }],
  ['E5', 1, 1, undefined, { velocity: 0.49 }],
  // Compás 5 (Intro)
  ['D5', 1, 4, undefined, { velocity: 0.55 }],
  ['F5', 1, 5, undefined, { velocity: 0.51 }],
  ['Bb5', 1, 1, undefined, { velocity: 0.51 }],
  // Compás 6 (Intro)
  ['A5', 2, 4, undefined, { velocity: 0.56 }],
  ['F5', 1, 2, undefined, { velocity: 0.52 }],
  // Compás 7 (Intro)
  ['G5', 1, 3, undefined, { velocity: 0.58 }],
  ['A5', 1, 4, undefined, { velocity: 0.54 }],
  ['Bb5', 1, 5, undefined, { velocity: 0.54 }],
  // Compás 8 (Intro)
  ['C6', 2, 2, undefined, { velocity: 0.59 }],
  ['G5', 1, 1, undefined, { velocity: 0.55 }],
  // Compás 9
  ['F4', 0.5, 5, 'Si', { velocity: 0.51 }],
  ['G4', 0.5, 2, 'es-', { velocity: 0.47 }],
  ['A4', 0.5, 3, 'cu-', { velocity: 0.47 }],
  ['F4', 0.5, 1, 'chas', { velocity: 0.47 }],
  ['C5', 1, 5, 'hoy', { velocity: 0.47 }],
  // Compás 10
  ['A4', 1, 3, 'u-', { velocity: 0.51 }],
  ['G4', 1, 2, 'na', { velocity: 0.47 }],
  ['C5', 1, 5, 'voz', { velocity: 0.47 }],
  // Compás 11
  ['G4', 1, 1, 'en', { velocity: 0.51 }],
  ['F4', 1, 4, 'tu', { velocity: 0.47 }],
  ['D4', 1, 2, 'ser', { velocity: 0.47 }],
  // Compás 12
  ['C4', 2, 1, 'hoy', { velocity: 0.51 }],
  ['D4', 0.5, 2, 'sue-', { velocity: 0.47 }],
  ['E4', 0.5, 3, 'ña', { velocity: 0.47 }],
  // Compás 13
  ['F4', 1, 4, 'con', { velocity: 0.51 }],
  ['F4', 1, 4, 'u-', { velocity: 0.47 }],
  ['G4', 1, 5, 'na', { velocity: 0.47 }],
  // Compás 14
  ['A4', 1, 2, 'luz', { velocity: 0.51 }],
  ['G4', 1, 1, 'de', { velocity: 0.47 }],
  ['F4', 1, 4, 'paz', { velocity: 0.47 }],
  // Compás 15
  ['G4', 1, 5, 'que', { velocity: 0.51 }],
  ['A4', 1, 2, 'te', { velocity: 0.47 }],
  ['Bb4', 1, 3, 'da', { velocity: 0.47 }],
  // Compás 16
  ['G4', 2, 1, 'paz', { velocity: 0.51 }],
  ['F4', 0.5, 4, undefined, { velocity: 0.47 }],
  ['G4', 0.5, 5, undefined, { velocity: 0.47 }],
  // Compás 17
  ['A4', 1, 2, 'Au-', { velocity: 0.51 }],
  ['G4', 0.5, 1, undefined, { velocity: 0.47 }],
  ['F4', 0.5, 4, undefined, { velocity: 0.47 }],
  ['C5', 1, 5, 'que', { velocity: 0.47 }],
  // Compás 18
  ['A4', 1, 3, 'llue-', { velocity: 0.51 }],
  ['G4', 1, 2, 'va', { velocity: 0.47 }],
  ['C5', 1, 5, 'en', { velocity: 0.47 }],
  // Compás 19
  ['D5', 1, 2, 'el', { velocity: 0.51 }],
  ['C5', 1, 1, 'tren', { velocity: 0.47 }],
  ['A4', 1, 5, 'del', { velocity: 0.47 }],
  // Compás 20
  ['E5', 2, 1, 'mar', { velocity: 0.51 }],
  ['D5', 1, 4, undefined, { velocity: 0.47 }],
  // Compás 21
  ['D5', 1, 4, undefined, { velocity: 0.51 }],
  ['C5', 1, 3, undefined, { velocity: 0.47 }],
  ['Bb4', 1, 2, undefined, { velocity: 0.47 }],
  // Compás 22
  ['A4', 1, 1, undefined, { velocity: 0.51 }],
  ['F4', 1, 5, undefined, { velocity: 0.47 }],
  ['A4', 1, 1, undefined, { velocity: 0.47 }],
  // Compás 23
  ['G4', 1, 4, undefined, { velocity: 0.51 }],
  ['A4', 1, 5, undefined, { velocity: 0.47 }],
  ['G4', 1, 4, undefined, { velocity: 0.47 }],
  // Compás 24
  ['F4', 2, 3, undefined, { velocity: 0.51 }],
  ['C5', 1, 4, undefined, { velocity: 0.47 }],
  // Compás 25
  ['C5', 1, 4, 'A-', { velocity: 0.57 }],
  ['D5', 1, 5, 'diós', { velocity: 0.53 }],
  ['E5', 1, 2, 'hoy', { velocity: 0.53 }],
  // Compás 26
  ['F5', 1, 3, 'y', { velocity: 0.57 }],
  ['E5', 1, 2, 'bri-', { velocity: 0.53 }],
  ['D5', 1, 1, 'lla', { velocity: 0.53 }],
  // Compás 27
  ['C5', 2, 4, 'más', { velocity: 0.57 }],
  ['A4', 1, 2, 'el', { velocity: 0.53 }],
  // Compás 28
  ['C5', 2, 4, 'sol', { velocity: 0.57 }],
  ['G4', 1, 1, 'en', { velocity: 0.53 }],
  // Compás 29
  ['Bb4', 1, 3, 'mi', { velocity: 0.57 }],
  ['A4', 1, 2, 'co-', { velocity: 0.53 }],
  ['G4', 1, 1, 'ra-', { velocity: 0.53 }],
  // Compás 30
  ['A4', 2, 2, 'zón', { velocity: 0.57 }],
  ['F4', 1, 1, 'siem-', { velocity: 0.53 }],
  // Compás 31
  ['G4', 1, 2, 'pre', { velocity: 0.57 }],
  ['A4', 1, 3, 'jun-', { velocity: 0.53 }],
  ['Bb4', 1, 4, 'to', { velocity: 0.53 }],
  // Compás 32
  ['C5', 2, 5, 'a', { velocity: 0.57 }],
  ['G4', 1, 1, 'ti', { velocity: 0.53 }],
  // Compás 33
  ['C5', 1, 5, undefined, { velocity: 0.57 }],
  ['D5', 1, 2, undefined, { velocity: 0.53 }],
  ['E5', 1, 3, undefined, { velocity: 0.53 }],
  // Compás 34
  ['F5', 1, 4, undefined, { velocity: 0.57 }],
  ['E5', 1, 3, undefined, { velocity: 0.53 }],
  ['C5', 1, 1, undefined, { velocity: 0.53 }],
  // Compás 35
  ['D5', 2, 2, undefined, { velocity: 0.57 }],
  ['A4', 1, 1, undefined, { velocity: 0.53 }],
  // Compás 36
  ['C5', 2, 3, undefined, { velocity: 0.57 }],
  ['A4', 1, 1, undefined, { velocity: 0.53 }],
  // Compás 37
  ['D5', 1, 5, undefined, { velocity: 0.57 }],
  ['C5', 1, 4, undefined, { velocity: 0.53 }],
  ['Bb4', 1, 3, undefined, { velocity: 0.53 }],
  // Compás 38
  ['A4', 1, 2, undefined, { velocity: 0.57 }],
  ['F4', 1, 1, undefined, { velocity: 0.53 }],
  ['C5', 1, 5, undefined, { velocity: 0.53 }],
  // Compás 39
  ['A4', 1, 3, undefined, { velocity: 0.57 }],
  ['G4', 1, 2, undefined, { velocity: 0.53 }],
  ['E4', 1, 1, undefined, { velocity: 0.53 }],
  // Compás 40
  ['F4', 3, 2, undefined, { velocity: 0.57 }],
  // Compás 41
  ['D5', 0.5, 5, '🌊 Interludio', { velocity: 0.53 }],
  ['F5', 0.5, 1, undefined, { velocity: 0.49 }],
  ['Bb5', 1, 5, undefined, { velocity: 0.49 }],
  ['F5', 1, 1, undefined, { velocity: 0.49 }],
  // Compás 42
  ['E5', 0.5, 4, undefined, { velocity: 0.53 }],
  ['G5', 0.5, 5, undefined, { velocity: 0.49 }],
  ['C6', 1, 1, undefined, { velocity: 0.49 }],
  ['G5', 1, 5, undefined, { velocity: 0.49 }],
  // Compás 43
  ['C5', 0.5, 1, undefined, { velocity: 0.53 }],
  ['E5', 0.5, 3, undefined, { velocity: 0.49 }],
  ['A5', 1, 4, undefined, { velocity: 0.49 }],
  ['E5', 1, 1, undefined, { velocity: 0.49 }],
  // Compás 44
  ['D5', 0.5, 4, undefined, { velocity: 0.53 }],
  ['F5', 0.5, 5, undefined, { velocity: 0.49 }],
  ['A5', 1, 1, undefined, { velocity: 0.49 }],
  ['F5', 1, 5, undefined, { velocity: 0.49 }],
  // Compás 45
  ['Bb4', 1, 1, undefined, { velocity: 0.53 }],
  ['D5', 1, 3, undefined, { velocity: 0.49 }],
  ['G5', 1, 4, undefined, { velocity: 0.49 }],
  // Compás 46
  ['C5', 1, 1, undefined, { velocity: 0.53 }],
  ['E5', 1, 3, undefined, { velocity: 0.49 }],
  ['G5', 1, 5, undefined, { velocity: 0.49 }],
  // Compás 47
  ['A5', 2, 2, undefined, { velocity: 0.53 }],
  ['F5', 1, 1, undefined, { velocity: 0.49 }],
  // Compás 48
  ['G5', 2, 2, undefined, { velocity: 0.53 }],
  ['E5', 1, 1, undefined, { velocity: 0.49 }],
  // Compás 49
  ['F4', 0.5, 5, 'Si', { velocity: 0.55 }],
  ['G4', 0.5, 2, 'es-', { velocity: 0.51 }],
  ['A4', 0.5, 3, 'cu-', { velocity: 0.51 }],
  ['F4', 0.5, 1, 'chas', { velocity: 0.51 }],
  ['C5', 1, 5, 'hoy', { velocity: 0.51 }],
  // Compás 50
  ['A4', 1, 3, 'u-', { velocity: 0.55 }],
  ['G4', 1, 2, 'na', { velocity: 0.51 }],
  ['C5', 1, 5, 'voz', { velocity: 0.51 }],
  // Compás 51
  ['G4', 1, 1, 'en', { velocity: 0.55 }],
  ['F4', 1, 4, 'tu', { velocity: 0.51 }],
  ['D4', 1, 2, 'ser', { velocity: 0.51 }],
  // Compás 52
  ['C4', 2, 1, 'hoy', { velocity: 0.55 }],
  ['D4', 0.5, 2, 'sue-', { velocity: 0.51 }],
  ['E4', 0.5, 3, 'ña', { velocity: 0.51 }],
  // Compás 53
  ['F4', 1, 4, 'con', { velocity: 0.55 }],
  ['F4', 1, 4, 'u-', { velocity: 0.51 }],
  ['G4', 1, 5, 'na', { velocity: 0.51 }],
  // Compás 54
  ['A4', 1, 2, 'luz', { velocity: 0.55 }],
  ['G4', 1, 1, 'de', { velocity: 0.51 }],
  ['F4', 1, 4, 'paz', { velocity: 0.51 }],
  // Compás 55
  ['G4', 1, 5, 'que', { velocity: 0.55 }],
  ['A4', 1, 2, 'te', { velocity: 0.51 }],
  ['Bb4', 1, 3, 'da', { velocity: 0.51 }],
  // Compás 56
  ['G4', 2, 1, 'paz', { velocity: 0.55 }],
  ['F4', 0.5, 4, undefined, { velocity: 0.51 }],
  ['G4', 0.5, 5, undefined, { velocity: 0.51 }],
  // Compás 57
  ['A4', 1, 2, 'Au-', { velocity: 0.55 }],
  ['G4', 0.5, 1, undefined, { velocity: 0.51 }],
  ['F4', 0.5, 4, undefined, { velocity: 0.51 }],
  ['C5', 1, 5, 'que', { velocity: 0.51 }],
  // Compás 58
  ['A4', 1, 3, 'llue-', { velocity: 0.55 }],
  ['G4', 1, 2, 'va', { velocity: 0.51 }],
  ['C5', 1, 5, 'en', { velocity: 0.51 }],
  // Compás 59
  ['D5', 1, 2, 'el', { velocity: 0.55 }],
  ['C5', 1, 1, 'tren', { velocity: 0.51 }],
  ['A4', 1, 5, 'del', { velocity: 0.51 }],
  // Compás 60
  ['E5', 2, 1, 'mar', { velocity: 0.55 }],
  ['D5', 1, 4, undefined, { velocity: 0.51 }],
  // Compás 61
  ['D5', 1, 4, undefined, { velocity: 0.55 }],
  ['C5', 1, 3, undefined, { velocity: 0.51 }],
  ['Bb4', 1, 2, undefined, { velocity: 0.51 }],
  // Compás 62
  ['A4', 1, 1, undefined, { velocity: 0.55 }],
  ['F4', 1, 5, undefined, { velocity: 0.51 }],
  ['A4', 1, 1, undefined, { velocity: 0.51 }],
  // Compás 63
  ['G4', 1, 4, undefined, { velocity: 0.55 }],
  ['A4', 1, 5, undefined, { velocity: 0.51 }],
  ['G4', 1, 4, undefined, { velocity: 0.51 }],
  // Compás 64
  ['F4', 2, 3, undefined, { velocity: 0.55 }],
  ['C5', 1, 4, undefined, { velocity: 0.51 }],
  // Compás 65
  ['C5', 1, 4, 'A-', { velocity: 0.63 }],
  ['D5', 1, 5, 'diós', { velocity: 0.59 }],
  ['E5', 1, 2, 'hoy', { velocity: 0.59 }],
  // Compás 66
  ['F5', 1, 3, 'y', { velocity: 0.63 }],
  ['E5', 1, 2, 'bri-', { velocity: 0.59 }],
  ['D5', 1, 1, 'lla', { velocity: 0.59 }],
  // Compás 67
  ['C5', 2, 4, 'más', { velocity: 0.63 }],
  ['A4', 1, 2, 'el', { velocity: 0.59 }],
  // Compás 68
  ['C5', 2, 4, 'sol', { velocity: 0.63 }],
  ['G4', 1, 1, 'en', { velocity: 0.59 }],
  // Compás 69
  ['Bb4', 1, 3, 'mi', { velocity: 0.63 }],
  ['A4', 1, 2, 'co-', { velocity: 0.59 }],
  ['G4', 1, 1, 'ra-', { velocity: 0.59 }],
  // Compás 70
  ['A4', 2, 2, 'zón', { velocity: 0.63 }],
  ['F4', 1, 1, 'siem-', { velocity: 0.59 }],
  // Compás 71
  ['G4', 1, 2, 'pre', { velocity: 0.63 }],
  ['A4', 1, 3, 'jun-', { velocity: 0.59 }],
  ['Bb4', 1, 4, 'to', { velocity: 0.59 }],
  // Compás 72
  ['C5', 2, 5, 'a', { velocity: 0.63 }],
  ['G4', 1, 1, 'ti', { velocity: 0.59 }],
  // Compás 73
  ['C5', 1, 5, undefined, { velocity: 0.63 }],
  ['D5', 1, 2, undefined, { velocity: 0.59 }],
  ['E5', 1, 3, undefined, { velocity: 0.59 }],
  // Compás 74
  ['F5', 1, 4, undefined, { velocity: 0.63 }],
  ['E5', 1, 3, undefined, { velocity: 0.59 }],
  ['C5', 1, 1, undefined, { velocity: 0.59 }],
  // Compás 75
  ['D5', 2, 2, undefined, { velocity: 0.63 }],
  ['A4', 1, 1, undefined, { velocity: 0.59 }],
  // Compás 76
  ['C5', 2, 3, undefined, { velocity: 0.63 }],
  ['A4', 1, 1, undefined, { velocity: 0.59 }],
  // Compás 77
  ['D5', 1, 5, undefined, { velocity: 0.63 }],
  ['C5', 1, 4, undefined, { velocity: 0.59 }],
  ['Bb4', 1, 3, undefined, { velocity: 0.59 }],
  // Compás 78
  ['A4', 1, 2, undefined, { velocity: 0.63 }],
  ['F4', 1, 1, undefined, { velocity: 0.59 }],
  ['C5', 1, 5, undefined, { velocity: 0.59 }],
  // Compás 79
  ['A4', 1, 3, undefined, { velocity: 0.63 }],
  ['G4', 1, 2, undefined, { velocity: 0.59 }],
  ['E4', 1, 1, undefined, { velocity: 0.59 }],
  // Compás 80
  ['F4', 3, 2, undefined, { velocity: 0.63 }],
  // Compás 81
  ['F5', 1, 5, '🌸 Puente', { velocity: 0.59 }],
  ['E5', 1, 4, undefined, { velocity: 0.55 }],
  ['D5', 1, 3, undefined, { velocity: 0.55 }],
  // Compás 82
  ['E5', 2, 4, undefined, { velocity: 0.6 }],
  ['C5', 1, 2, undefined, { velocity: 0.56 }],
  // Compás 83
  ['D5', 1, 3, undefined, { velocity: 0.61 }],
  ['C5', 1, 2, undefined, { velocity: 0.57 }],
  ['Bb4', 1, 1, undefined, { velocity: 0.57 }],
  // Compás 84
  ['C5', 2, 2, undefined, { velocity: 0.61 }],
  ['A4', 1, 1, undefined, { velocity: 0.57 }],
  // Compás 85
  ['Bb4', 1, 2, undefined, { velocity: 0.62 }],
  ['C5', 1, 3, undefined, { velocity: 0.58 }],
  ['D5', 1, 4, undefined, { velocity: 0.58 }],
  // Compás 86
  ['A4', 2, 1, undefined, { velocity: 0.63 }],
  ['F4', 1, 5, undefined, { velocity: 0.59 }],
  // Compás 87
  ['D5', 1, 1, undefined, { velocity: 0.64 }],
  ['F5', 1, 3, undefined, { velocity: 0.6 }],
  ['Bb5', 1, 4, undefined, { velocity: 0.6 }],
  // Compás 88
  ['G5', 2, 2, undefined, { velocity: 0.65 }],
  ['E5', 1, 1, undefined, { velocity: 0.61 }],
  // Compás 89
  ['F5', 1, 2, undefined, { velocity: 0.65 }],
  ['G5', 1, 3, undefined, { velocity: 0.61 }],
  ['A5', 1, 4, undefined, { velocity: 0.61 }],
  // Compás 90
  ['E5', 2, 1, undefined, { velocity: 0.66 }],
  ['C5', 1, 5, undefined, { velocity: 0.62 }],
  // Compás 91
  ['F5', 1, 1, undefined, { velocity: 0.67 }],
  ['E5', 1, 4, undefined, { velocity: 0.63 }],
  ['D5', 1, 3, undefined, { velocity: 0.63 }],
  // Compás 92
  ['C5', 2, 2, undefined, { velocity: 0.68 }],
  ['F5', 1, 5, undefined, { velocity: 0.64 }],
  // Compás 93
  ['G5', 1, 2, undefined, { velocity: 0.69 }],
  ['F5', 1, 1, undefined, { velocity: 0.65 }],
  ['D5', 1, 5, undefined, { velocity: 0.65 }],
  // Compás 94
  ['D5', 1, 5, undefined, { velocity: 0.69 }],
  ['F5', 1, 1, undefined, { velocity: 0.65 }],
  ['G5', 1, 2, undefined, { velocity: 0.65 }],
  // Compás 95
  ['A5', 1, 3, undefined, { velocity: 0.7 }],
  ['G5', 1, 2, undefined, { velocity: 0.66 }],
  ['E5', 1, 1, undefined, { velocity: 0.66 }],
  // Compás 96
  ['G5', 2, 3, undefined, { velocity: 0.71 }],
  ['E5', 1, 1, undefined, { velocity: 0.67 }],
  // Compás 97
  ['C6', 1, 5, 'A-', { velocity: 0.69 }],
  ['D6', 1, 2, 'diós', { velocity: 0.65 }],
  ['E6', 1, 3, 'hoy', { velocity: 0.65 }],
  // Compás 98
  ['F6', 1, 4, 'y', { velocity: 0.69 }],
  ['E6', 1, 3, 'bri-', { velocity: 0.65 }],
  ['D6', 1, 2, 'lla', { velocity: 0.65 }],
  // Compás 99
  ['C6', 2, 1, 'más', { velocity: 0.69 }],
  ['A5', 1, 5, 'el', { velocity: 0.65 }],
  // Compás 100
  ['C6', 2, 1, 'sol', { velocity: 0.69 }],
  ['G5', 1, 5, 'en', { velocity: 0.65 }],
  // Compás 101
  ['Bb5', 1, 1, 'mi', { velocity: 0.69 }],
  ['A5', 1, 4, 'co-', { velocity: 0.65 }],
  ['G5', 1, 3, 'ra-', { velocity: 0.65 }],
  // Compás 102
  ['A5', 2, 4, 'zón', { velocity: 0.69 }],
  ['F5', 1, 2, 'siem-', { velocity: 0.65 }],
  // Compás 103
  ['G5', 1, 3, 'pre', { velocity: 0.69 }],
  ['A5', 1, 4, 'jun-', { velocity: 0.65 }],
  ['Bb5', 1, 5, 'to', { velocity: 0.65 }],
  // Compás 104
  ['C6', 2, 2, 'a', { velocity: 0.69 }],
  ['G5', 1, 1, 'ti', { velocity: 0.65 }],
  // Compás 105
  ['C6', 1, 5, undefined, { velocity: 0.69 }],
  ['D6', 1, 2, undefined, { velocity: 0.65 }],
  ['E6', 1, 3, undefined, { velocity: 0.65 }],
  // Compás 106
  ['F6', 1, 4, undefined, { velocity: 0.69 }],
  ['E6', 1, 3, undefined, { velocity: 0.65 }],
  ['C6', 1, 1, undefined, { velocity: 0.65 }],
  // Compás 107
  ['D6', 2, 2, undefined, { velocity: 0.69 }],
  ['A5', 1, 1, undefined, { velocity: 0.65 }],
  // Compás 108
  ['C6', 2, 3, undefined, { velocity: 0.69 }],
  ['A5', 1, 1, undefined, { velocity: 0.65 }],
  // Compás 109
  ['D6', 1, 5, undefined, { velocity: 0.69 }],
  ['C6', 1, 4, undefined, { velocity: 0.65 }],
  ['Bb5', 1, 3, undefined, { velocity: 0.65 }],
  // Compás 110
  ['A5', 1, 2, undefined, { velocity: 0.69 }],
  ['F5', 1, 1, undefined, { velocity: 0.65 }],
  ['C6', 1, 5, undefined, { velocity: 0.65 }],
  // Compás 111
  ['A5', 1, 3, undefined, { velocity: 0.69 }],
  ['G5', 1, 2, undefined, { velocity: 0.65 }],
  ['E5', 1, 1, undefined, { velocity: 0.65 }],
  // Compás 112
  ['F5', 3, 2, undefined, { velocity: 0.69 }],
  // Compás 113 (Outro)
  ['F6', 1, 5, '🎶 Outro', { velocity: 0.59 }],
  ['C6', 1, 1, undefined, { velocity: 0.55 }],
  ['A5', 1, 5, undefined, { velocity: 0.55 }],
  // Compás 114 (Outro)
  ['E6', 1, 1, undefined, { velocity: 0.56 }],
  ['C6', 1, 5, undefined, { velocity: 0.52 }],
  ['G5', 1, 1, undefined, { velocity: 0.52 }],
  // Compás 115 (Outro)
  ['D6', 1, 5, undefined, { velocity: 0.52 }],
  ['A5', 1, 1, undefined, { velocity: 0.48 }],
  ['F5', 1, 5, undefined, { velocity: 0.48 }],
  // Compás 116 (Outro)
  ['C6', 1, 1, undefined, { velocity: 0.49 }],
  ['A5', 1, 5, undefined, { velocity: 0.45 }],
  ['E5', 1, 1, undefined, { velocity: 0.45 }],
  // Compás 117 (Outro)
  ['Bb5', 1, 5, undefined, { velocity: 0.45 }],
  ['F5', 1, 1, undefined, { velocity: 0.41 }],
  ['D5', 1, 5, undefined, { velocity: 0.41 }],
  // Compás 118 (Outro)
  ['A5', 2, 1, undefined, { velocity: 0.42 }],
  ['F5', 1, 5, undefined, { velocity: 0.38 }],
  // Compás 119 (Outro)
  ['G5', 1, 2, undefined, { velocity: 0.38 }],
  ['E5', 2, 1, undefined, { velocity: 0.34 }],
  // Compás 120 (Outro)
  ['F5', 3, 2, '🐉', { velocity: 0.35, pedal: true }],
];

export const CHIHIRO_ALWAYS_WITH_ME_MEDIUM_ITEMS: SongStepInput[] = [
  // Compás 1 (Intro)
  [['F3', 'F5'], 0.5, [3, 3], '🐉 Intro', { velocity: 0.54, pedal: true }],
  ['A5', 0.5, 5, undefined, { velocity: 0.46 }],
  [['C4', 'C6'], 1, [3, 1], undefined, { velocity: 0.46, pedal: false, hands: ['left', 'right'] }],
  [['C4', 'A5'], 1, [3, 5], undefined, { velocity: 0.46, pedal: false, hands: ['left', 'right'] }],
  // Compás 2 (Intro)
  [['C3', 'E5'], 0.5, [5, 1], undefined, { velocity: 0.55, pedal: true }],
  ['G5', 0.5, 3, undefined, { velocity: 0.48 }],
  [['G3', 'C6'], 1, [3, 4], undefined, { velocity: 0.48, pedal: false }],
  [['C4', 'G5'], 1, [1, 1], undefined, { velocity: 0.48, pedal: false, hands: ['left', 'right'] }],
  // Compás 3 (Intro)
  [['D3', 'D5'], 0.5, [5, 5], undefined, { velocity: 0.57, pedal: true }],
  ['F5', 0.5, 1, undefined, { velocity: 0.49 }],
  [['A3', 'A5'], 1, [3, 3], undefined, { velocity: 0.49, pedal: false, hands: ['left', 'right'] }],
  [['D4', 'F5'], 1, [1, 1], undefined, { velocity: 0.49, pedal: false, hands: ['left', 'right'] }],
  // Compás 4 (Intro)
  [['A2', 'C5'], 0.5, [5, 5], undefined, { velocity: 0.58, pedal: true }],
  ['E5', 0.5, 1, undefined, { velocity: 0.51 }],
  [['E3', 'A5'], 1, [3, 5], undefined, { velocity: 0.51, pedal: false }],
  [['A3', 'E5'], 1, [1, 1], undefined, { velocity: 0.51, pedal: false, hands: ['left', 'right'] }],
  // Compás 5 (Intro)
  [['Bb2', 'D5'], 1, [5, 4], undefined, { velocity: 0.59, pedal: true }],
  [['F3', 'F5'], 1, [1, 5], undefined, { velocity: 0.52, pedal: false }],
  [['Bb3', 'Bb5'], 1, [2, 1], undefined, { velocity: 0.52, pedal: false, hands: ['left', 'right'] }],
  // Compás 6 (Intro)
  [['F3', 'A5'], 1, [5, 4], undefined, { velocity: 0.61, pedal: true }],
  ['C4', 1, 1, undefined, { velocity: 0.54, pedal: false, hands: ['left'] }],
  [['C4', 'F5'], 1, [1, 3], undefined, { velocity: 0.54, pedal: false, hands: ['left', 'right'] }],
  // Compás 7 (Intro)
  [['G3', 'G5'], 1, [5, 4], undefined, { velocity: 0.62, pedal: true }],
  [['D4', 'A5'], 1, [1, 5], undefined, { velocity: 0.55, pedal: false, hands: ['left', 'right'] }],
  [['D4', 'Bb5'], 1, [1, 2], undefined, { velocity: 0.55, pedal: false, hands: ['left', 'right'] }],
  // Compás 8 (Intro)
  [['C3', 'C6'], 1, [5, 3], undefined, { velocity: 0.64, pedal: true }],
  ['G3', 1, 1, undefined, { velocity: 0.57, pedal: false }],
  [['C4', 'G5'], 1, [2, 3], undefined, { velocity: 0.57, pedal: false, hands: ['left', 'right'] }],
  // Compás 9
  [['F3', 'F4'], 0.5, [5, 1], 'Si', { velocity: 0.58, pedal: true }],
  ['G4', 0.5, 2, 'es-', { velocity: 0.51 }],
  [['C4', 'A4'], 0.5, [3, 3], 'cu-', { velocity: 0.51, pedal: false, hands: ['left', 'right'] }],
  ['F4', 0.5, 1, 'chas', { velocity: 0.51 }],
  [['C4', 'C5'], 1, [3, 5], 'hoy', { velocity: 0.51, pedal: false, hands: ['left', 'right'] }],
  // Compás 10
  [['C3', 'A4'], 1, [5, 3], 'u-', { velocity: 0.58, pedal: true }],
  [['G3', 'G4'], 1, [1, 2], 'na', { velocity: 0.51, pedal: false }],
  [['C4', 'C5'], 1, [2, 5], 'voz', { velocity: 0.51, pedal: false, hands: ['left', 'right'] }],
  // Compás 11
  [['D3', 'G4'], 1, [5, 1], 'en', { velocity: 0.58, pedal: true }],
  [['A3', 'F4'], 1, [1, 4], 'tu', { velocity: 0.51, pedal: false, hands: ['left', 'right'] }],
  ['D4', 1, 2, 'ser', { velocity: 0.51, pedal: false }],
  // Compás 12
  [['A2', 'C4'], 1, [3, 1], 'hoy', { velocity: 0.58, pedal: true }],
  ['E3', 1, 1, undefined, { velocity: 0.51, pedal: false }],
  [['A3', 'D4'], 0.5, [2, 2], 'sue-', { velocity: 0.51, pedal: false, hands: ['left', 'right'] }],
  ['E4', 0.5, 3, 'ña', { velocity: 0.51 }],
  // Compás 13
  [['Bb2', 'F4'], 1, [3, 4], 'con', { velocity: 0.58, pedal: true }],
  [['F3', 'F4'], 1, [1, 4], 'u-', { velocity: 0.51, pedal: false }],
  [['Bb3', 'G4'], 1, [2, 5], 'na', { velocity: 0.51, pedal: false, hands: ['left', 'right'] }],
  // Compás 14
  [['F3', 'A4'], 1, [5, 2], 'luz', { velocity: 0.58, pedal: true }],
  [['C4', 'G4'], 1, [1, 1], 'de', { velocity: 0.51, pedal: false, hands: ['left', 'right'] }],
  [['C4', 'F4'], 1, [1, 4], 'paz', { velocity: 0.51, pedal: false, hands: ['left', 'right'] }],
  // Compás 15
  [['G3', 'G4'], 1, [5, 5], 'que', { velocity: 0.58, pedal: true }],
  [['D4', 'A4'], 1, [1, 2], 'te', { velocity: 0.51, pedal: false, hands: ['left', 'right'] }],
  [['D4', 'Bb4'], 1, [1, 3], 'da', { velocity: 0.51, pedal: false, hands: ['left', 'right'] }],
  // Compás 16
  [['C3', 'G4'], 1, [5, 1], 'paz', { velocity: 0.58, pedal: true }],
  ['G3', 1, 1, undefined, { velocity: 0.51, pedal: false }],
  [['C4', 'F4'], 0.5, [2, 2], undefined, { velocity: 0.51, pedal: false, hands: ['left', 'right'] }],
  ['G4', 0.5, 3, undefined, { velocity: 0.51 }],
  // Compás 17
  [['F3', 'A4'], 1, [3, 4], 'Au-', { velocity: 0.58, pedal: true }],
  [['C4', 'G4'], 0.5, [1, 3], undefined, { velocity: 0.51, pedal: false, hands: ['left', 'right'] }],
  ['F4', 0.5, 2, undefined, { velocity: 0.51 }],
  [['C4', 'C5'], 1, [3, 5], 'que', { velocity: 0.51, pedal: false, hands: ['left', 'right'] }],
  // Compás 18
  [['C3', 'A4'], 1, [5, 3], 'llue-', { velocity: 0.58, pedal: true }],
  [['G3', 'G4'], 1, [1, 2], 'va', { velocity: 0.51, pedal: false }],
  [['C4', 'C5'], 1, [2, 5], 'en', { velocity: 0.51, pedal: false, hands: ['left', 'right'] }],
  // Compás 19
  [['D3', 'D5'], 1, [5, 2], 'el', { velocity: 0.58, pedal: true }],
  [['A3', 'C5'], 1, [1, 1], 'tren', { velocity: 0.51, pedal: false, hands: ['left', 'right'] }],
  [['D4', 'A4'], 1, [2, 5], 'del', { velocity: 0.51, pedal: false, hands: ['left', 'right'] }],
  // Compás 20
  [['A2', 'E5'], 1, [5, 1], 'mar', { velocity: 0.58, pedal: true }],
  ['E3', 1, 1, undefined, { velocity: 0.51, pedal: false }],
  [['A3', 'D5'], 1, [2, 3], undefined, { velocity: 0.51, pedal: false, hands: ['left', 'right'] }],
  // Compás 21
  [['Bb2', 'D5'], 1, [5, 3], undefined, { velocity: 0.58, pedal: true }],
  [['F3', 'C5'], 1, [1, 2], undefined, { velocity: 0.51, pedal: false }],
  [['Bb3', 'Bb4'], 1, [2, 1], undefined, { velocity: 0.51, pedal: false, hands: ['left', 'right'] }],
  // Compás 22
  [['F3', 'A4'], 1, [5, 4], undefined, { velocity: 0.58, pedal: true }],
  [['C4', 'F4'], 1, [1, 2], undefined, { velocity: 0.51, pedal: false, hands: ['left', 'right'] }],
  [['C4', 'A4'], 1, [1, 4], undefined, { velocity: 0.51, pedal: false, hands: ['left', 'right'] }],
  // Compás 23
  [['G3', 'G4'], 1, [5, 3], undefined, { velocity: 0.58, pedal: true }],
  [['D4', 'A4'], 1, [1, 4], undefined, { velocity: 0.51, pedal: false, hands: ['left', 'right'] }],
  [['D4', 'G4'], 1, [1, 3], undefined, { velocity: 0.51, pedal: false, hands: ['left', 'right'] }],
  // Compás 24
  [['F3', 'F4'], 1, [5, 2], undefined, { velocity: 0.58, pedal: true }],
  ['C4', 1, 1, undefined, { velocity: 0.51, pedal: false, hands: ['left'] }],
  [['C4', 'C5'], 1, [1, 3], undefined, { velocity: 0.51, pedal: false, hands: ['left', 'right'] }],
  // Compás 25
  [['F3', 'C5'], 1, [5, 3], 'A-', { velocity: 0.66, pedal: true }],
  [['A3', 'C4', 'F4', 'D5'], 1, [5, 3, 1, 4], 'diós', { velocity: 0.59, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  [['A3', 'C4', 'F4', 'E5'], 1, [5, 3, 1, 5], 'hoy', { velocity: 0.59, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 26
  [['C3', 'F5'], 1, [4, 2], 'y', { velocity: 0.66, pedal: true }],
  [['E3', 'G3', 'C4', 'E5'], 1, [5, 3, 1, 1], 'bri-', { velocity: 0.59, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  [['E3', 'G3', 'C4', 'D5'], 1, [5, 3, 1, 4], 'lla', { velocity: 0.59, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 27
  [['D3', 'C5'], 1, [3, 3], 'más', { velocity: 0.66, pedal: true }],
  [['F3', 'A3', 'D4'], 1, [5, 3, 1], undefined, { velocity: 0.59, pedal: false, hands: ['left', 'left', 'left'] }],
  [['F3', 'A3', 'D4', 'A4'], 1, [5, 3, 1, 2], 'el', { velocity: 0.59, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 28
  [['A2', 'C5'], 1, [4, 4], 'sol', { velocity: 0.66, pedal: true }],
  [['C3', 'E3', 'A3'], 1, [5, 3, 1], undefined, { velocity: 0.59, pedal: false, hands: ['left', 'left', 'left'] }],
  [['C3', 'E3', 'A3', 'G4'], 1, [5, 3, 1, 2], 'en', { velocity: 0.59, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 29
  [['Bb2', 'Bb4'], 1, [3, 4], 'mi', { velocity: 0.66, pedal: true }],
  [['D3', 'F3', 'Bb3', 'A4'], 1, [5, 3, 1, 3], 'co-', { velocity: 0.59, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  [['D3', 'F3', 'Bb3', 'G4'], 1, [5, 3, 1, 2], 'ra-', { velocity: 0.59, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 30
  [['F3', 'A4'], 1, [3, 3], 'zón', { velocity: 0.66, pedal: true }],
  [['A3', 'C4', 'F4'], 1, [5, 3, 1], undefined, { velocity: 0.59, pedal: false, hands: ['left', 'left', 'left'] }],
  [['A3', 'C4', 'F4'], 1, [5, 3, 2], 'siem-', { velocity: 0.59, pedal: false, hands: ['left', 'left', 'right'] }],
  // Compás 31
  [['G3', 'G4'], 1, [3, 3], 'pre', { velocity: 0.66, pedal: true }],
  [['Bb3', 'D4', 'A4'], 1, [5, 3, 4], 'jun-', { velocity: 0.59, pedal: false, hands: ['left', 'left', 'right'] }],
  [['Bb3', 'D4', 'Bb4'], 1, [5, 3, 5], 'to', { velocity: 0.59, pedal: false, hands: ['left', 'left', 'right'] }],
  // Compás 32
  [['C3', 'C5'], 1, [4, 2], 'a', { velocity: 0.66, pedal: true }],
  [['E3', 'G3', 'C4'], 1, [5, 3, 1], undefined, { velocity: 0.59, pedal: false, hands: ['left', 'left', 'left'] }],
  [['E3', 'G3', 'C4', 'G4'], 1, [5, 3, 1, 2], 'ti', { velocity: 0.59, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 33
  [['F3', 'C5'], 1, [4, 5], undefined, { velocity: 0.66, pedal: true }],
  [['A3', 'C4', 'F4', 'D5'], 1, [5, 3, 1, 2], undefined, { velocity: 0.59, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  [['A3', 'C4', 'F4', 'E5'], 1, [5, 3, 1, 3], undefined, { velocity: 0.59, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 34
  [['C3', 'F5'], 1, [4, 4], undefined, { velocity: 0.66, pedal: true }],
  [['E3', 'G3', 'C4', 'E5'], 1, [5, 3, 1, 3], undefined, { velocity: 0.59, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  [['E3', 'G3', 'C4', 'C5'], 1, [5, 3, 1, 1], undefined, { velocity: 0.59, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 35
  [['D3', 'D5'], 1, [3, 2], undefined, { velocity: 0.66, pedal: true }],
  [['F3', 'A3', 'D4'], 1, [5, 3, 1], undefined, { velocity: 0.59, pedal: false, hands: ['left', 'left', 'left'] }],
  [['F3', 'A3', 'D4', 'A4'], 1, [5, 3, 1, 2], undefined, { velocity: 0.59, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 36
  [['A2', 'C5'], 1, [4, 4], undefined, { velocity: 0.66, pedal: true }],
  [['C3', 'E3', 'A3'], 1, [5, 3, 1], undefined, { velocity: 0.59, pedal: false, hands: ['left', 'left', 'left'] }],
  [['C3', 'E3', 'A3', 'A4'], 1, [5, 3, 1, 2], undefined, { velocity: 0.59, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 37
  [['Bb2', 'D5'], 1, [3, 5], undefined, { velocity: 0.66, pedal: true }],
  [['D3', 'F3', 'Bb3', 'C5'], 1, [5, 3, 1, 4], undefined, { velocity: 0.59, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  [['D3', 'F3', 'Bb3', 'Bb4'], 1, [5, 3, 1, 3], undefined, { velocity: 0.59, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 38
  [['F3', 'A4'], 1, [3, 2], undefined, { velocity: 0.66, pedal: true }],
  [['A3', 'C4', 'F4'], 1, [5, 3, 1], undefined, { velocity: 0.59, pedal: false, hands: ['left', 'left', 'right'] }],
  [['A3', 'C4', 'F4', 'C5'], 1, [5, 3, 1, 5], undefined, { velocity: 0.59, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 39
  [['C3', 'A4'], 1, [4, 3], undefined, { velocity: 0.66, pedal: true }],
  [['E3', 'G3', 'C4', 'G4'], 1, [5, 3, 1, 2], undefined, { velocity: 0.59, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  [['E3', 'G3', 'C4', 'E4'], 1, [5, 3, 1, 1], undefined, { velocity: 0.59, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 40
  [['F3', 'F4'], 1, [4, 2], undefined, { velocity: 0.66, pedal: true }],
  [['A3', 'C4', 'F4'], 1, [5, 3, 1], undefined, { velocity: 0.59, pedal: false, hands: ['left', 'left', 'left'] }],
  [['A3', 'C4', 'F4'], 1, [5, 3, 1], undefined, { velocity: 0.59, pedal: false, hands: ['left', 'left', 'left'] }],
  // Compás 41
  [['Bb2', 'D5'], 0.5, [4, 3], '🌊 Interludio', { velocity: 0.6, pedal: true }],
  ['F5', 0.5, 5, undefined, { velocity: 0.53 }],
  [['F3', 'Bb5'], 1, [3, 1], undefined, { velocity: 0.53, pedal: false }],
  [['Bb3', 'F5'], 1, [1, 5], undefined, { velocity: 0.53, pedal: false, hands: ['left', 'right'] }],
  // Compás 42
  [['C3', 'E5'], 0.5, [5, 4], undefined, { velocity: 0.6, pedal: true }],
  ['G5', 0.5, 5, undefined, { velocity: 0.53 }],
  [['G3', 'C6'], 1, [3, 1], undefined, { velocity: 0.53, pedal: false }],
  [['C4', 'G5'], 1, [1, 5], undefined, { velocity: 0.53, pedal: false, hands: ['left', 'right'] }],
  // Compás 43
  [['A2', 'C5'], 0.5, [5, 1], undefined, { velocity: 0.6, pedal: true }],
  ['E5', 0.5, 3, undefined, { velocity: 0.53 }],
  [['E3', 'A5'], 1, [3, 4], undefined, { velocity: 0.53, pedal: false }],
  [['A3', 'E5'], 1, [1, 1], undefined, { velocity: 0.53, pedal: false, hands: ['left', 'right'] }],
  // Compás 44
  [['D3', 'D5'], 0.5, [5, 4], undefined, { velocity: 0.6, pedal: true }],
  ['F5', 0.5, 5, undefined, { velocity: 0.53 }],
  [['A3', 'A5'], 1, [3, 1], undefined, { velocity: 0.53, pedal: false, hands: ['left', 'right'] }],
  [['D4', 'F5'], 1, [1, 5], undefined, { velocity: 0.53, pedal: false, hands: ['left', 'right'] }],
  // Compás 45
  [['G3', 'Bb4'], 1, [5, 1], undefined, { velocity: 0.6, pedal: true }],
  [['D4', 'D5'], 1, [1, 3], undefined, { velocity: 0.53, pedal: false, hands: ['left', 'right'] }],
  [['D4', 'G5'], 1, [1, 4], undefined, { velocity: 0.53, pedal: false, hands: ['left', 'right'] }],
  // Compás 46
  [['C3', 'C5'], 1, [5, 1], undefined, { velocity: 0.6, pedal: true }],
  [['G3', 'E5'], 1, [1, 3], undefined, { velocity: 0.53, pedal: false }],
  [['C4', 'G5'], 1, [2, 5], undefined, { velocity: 0.53, pedal: false, hands: ['left', 'right'] }],
  // Compás 47
  [['F3', 'A5'], 1, [5, 2], undefined, { velocity: 0.6, pedal: true }],
  ['C4', 1, 1, undefined, { velocity: 0.53, pedal: false, hands: ['left'] }],
  [['C4', 'F5'], 1, [1, 3], undefined, { velocity: 0.53, pedal: false, hands: ['left', 'right'] }],
  // Compás 48
  [['C3', 'G5'], 1, [5, 4], undefined, { velocity: 0.6, pedal: true }],
  ['G3', 1, 1, undefined, { velocity: 0.53, pedal: false }],
  [['C4', 'E5'], 1, [2, 3], undefined, { velocity: 0.53, pedal: false, hands: ['left', 'right'] }],
  // Compás 49
  [['F3', 'F4'], 0.5, [5, 1], 'Si', { velocity: 0.62, pedal: true }],
  ['G4', 0.5, 2, 'es-', { velocity: 0.55 }],
  [['A3', 'C4', 'F4', 'A4'], 0.5, [5, 3, 1, 3], 'cu-', { velocity: 0.55, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  ['F4', 0.5, 1, 'chas', { velocity: 0.55 }],
  [['A3', 'C4', 'F4', 'C5'], 1, [5, 3, 1, 5], 'hoy', { velocity: 0.55, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 50
  [['C3', 'A4'], 1, [4, 3], 'u-', { velocity: 0.62, pedal: true }],
  [['E3', 'G3', 'C4', 'G4'], 1, [5, 3, 1, 2], 'na', { velocity: 0.55, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  [['E3', 'G3', 'C4', 'C5'], 1, [5, 3, 1, 5], 'voz', { velocity: 0.55, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 51
  [['D3', 'G4'], 1, [3, 1], 'en', { velocity: 0.62, pedal: true }],
  [['F3', 'A3', 'D4', 'F4'], 1, [5, 3, 1, 4], 'tu', { velocity: 0.55, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  [['F3', 'A3', 'D4'], 1, [5, 3, 2], 'ser', { velocity: 0.55, pedal: false, hands: ['left', 'left', 'right'] }],
  // Compás 52
  [['A2', 'C4'], 1, [4, 1], 'hoy', { velocity: 0.62, pedal: true }],
  [['C3', 'E3', 'A3'], 1, [5, 3, 1], undefined, { velocity: 0.55, pedal: false, hands: ['left', 'left', 'left'] }],
  [['C3', 'E3', 'A3', 'D4'], 0.5, [5, 3, 1, 2], 'sue-', { velocity: 0.55, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  ['E4', 0.5, 3, 'ña', { velocity: 0.55 }],
  // Compás 53
  [['Bb2', 'F4'], 1, [3, 4], 'con', { velocity: 0.62, pedal: true }],
  [['D3', 'F3', 'Bb3', 'F4'], 1, [5, 3, 1, 4], 'u-', { velocity: 0.55, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  [['D3', 'F3', 'Bb3', 'G4'], 1, [5, 3, 1, 5], 'na', { velocity: 0.55, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 54
  [['F3', 'A4'], 1, [3, 2], 'luz', { velocity: 0.62, pedal: true }],
  [['A3', 'C4', 'F4', 'G4'], 1, [5, 3, 1, 1], 'de', { velocity: 0.55, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  [['A3', 'C4', 'F4'], 1, [5, 3, 4], 'paz', { velocity: 0.55, pedal: false, hands: ['left', 'left', 'right'] }],
  // Compás 55
  [['G3', 'G4'], 1, [3, 5], 'que', { velocity: 0.62, pedal: true }],
  [['Bb3', 'D4', 'A4'], 1, [5, 3, 2], 'te', { velocity: 0.55, pedal: false, hands: ['left', 'left', 'right'] }],
  [['Bb3', 'D4', 'Bb4'], 1, [5, 3, 3], 'da', { velocity: 0.55, pedal: false, hands: ['left', 'left', 'right'] }],
  // Compás 56
  [['C3', 'G4'], 1, [4, 1], 'paz', { velocity: 0.62, pedal: true }],
  [['E3', 'G3', 'C4'], 1, [5, 3, 1], undefined, { velocity: 0.55, pedal: false, hands: ['left', 'left', 'left'] }],
  [['E3', 'G3', 'C4', 'F4'], 0.5, [5, 3, 1, 2], undefined, { velocity: 0.55, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  ['G4', 0.5, 3, undefined, { velocity: 0.55 }],
  // Compás 57
  [['F3', 'A4'], 1, [3, 4], 'Au-', { velocity: 0.62, pedal: true }],
  [['A3', 'C4', 'F4', 'G4'], 0.5, [5, 3, 1, 3], undefined, { velocity: 0.55, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  ['F4', 0.5, 2, undefined, { velocity: 0.55 }],
  [['A3', 'C4', 'F4', 'C5'], 1, [5, 3, 1, 5], 'que', { velocity: 0.55, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 58
  [['C3', 'A4'], 1, [4, 3], 'llue-', { velocity: 0.62, pedal: true }],
  [['E3', 'G3', 'C4', 'G4'], 1, [5, 3, 1, 2], 'va', { velocity: 0.55, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  [['E3', 'G3', 'C4', 'C5'], 1, [5, 3, 1, 5], 'en', { velocity: 0.55, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 59
  [['D3', 'D5'], 1, [3, 2], 'el', { velocity: 0.62, pedal: true }],
  [['F3', 'A3', 'D4', 'C5'], 1, [5, 3, 1, 1], 'tren', { velocity: 0.55, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  [['F3', 'A3', 'D4', 'A4'], 1, [5, 3, 1, 5], 'del', { velocity: 0.55, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 60
  [['A2', 'E5'], 1, [4, 1], 'mar', { velocity: 0.62, pedal: true }],
  [['C3', 'E3', 'A3'], 1, [5, 3, 1], undefined, { velocity: 0.55, pedal: false, hands: ['left', 'left', 'left'] }],
  [['C3', 'E3', 'A3', 'D5'], 1, [5, 3, 1, 3], undefined, { velocity: 0.55, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 61
  [['Bb2', 'D5'], 1, [3, 3], undefined, { velocity: 0.62, pedal: true }],
  [['D3', 'F3', 'Bb3', 'C5'], 1, [5, 3, 1, 2], undefined, { velocity: 0.55, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  [['D3', 'F3', 'Bb3', 'Bb4'], 1, [5, 3, 1, 1], undefined, { velocity: 0.55, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 62
  [['F3', 'A4'], 1, [3, 4], undefined, { velocity: 0.62, pedal: true }],
  [['A3', 'C4', 'F4'], 1, [5, 3, 2], undefined, { velocity: 0.55, pedal: false, hands: ['left', 'left', 'right'] }],
  [['A3', 'C4', 'F4', 'A4'], 1, [5, 3, 1, 4], undefined, { velocity: 0.55, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 63
  [['G3', 'G4'], 1, [3, 3], undefined, { velocity: 0.62, pedal: true }],
  [['Bb3', 'D4', 'A4'], 1, [5, 3, 4], undefined, { velocity: 0.55, pedal: false, hands: ['left', 'left', 'right'] }],
  [['Bb3', 'D4', 'G4'], 1, [5, 3, 3], undefined, { velocity: 0.55, pedal: false, hands: ['left', 'left', 'right'] }],
  // Compás 64
  [['F3', 'F4'], 1, [4, 2], undefined, { velocity: 0.62, pedal: true }],
  [['A3', 'C4', 'F4'], 1, [5, 3, 1], undefined, { velocity: 0.55, pedal: false, hands: ['left', 'left', 'left'] }],
  [['A3', 'C4', 'F4', 'C5'], 1, [5, 3, 1, 3], undefined, { velocity: 0.55, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 65
  [['F3', 'C5'], 1, [4, 3], 'A-', { velocity: 0.72, pedal: true }],
  [['A3', 'C4', 'F4', 'D5'], 1, [5, 3, 1, 4], 'diós', { velocity: 0.65, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  [['A3', 'C4', 'F4', 'E5'], 1, [5, 3, 1, 5], 'hoy', { velocity: 0.65, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 66
  [['C3', 'F5'], 1, [4, 2], 'y', { velocity: 0.72, pedal: true }],
  [['E3', 'G3', 'C4', 'E5'], 1, [5, 3, 1, 1], 'bri-', { velocity: 0.65, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  [['E3', 'G3', 'C4', 'D5'], 1, [5, 3, 1, 4], 'lla', { velocity: 0.65, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 67
  [['D3', 'C5'], 1, [3, 3], 'más', { velocity: 0.72, pedal: true }],
  [['F3', 'A3', 'D4'], 1, [5, 3, 1], undefined, { velocity: 0.65, pedal: false, hands: ['left', 'left', 'left'] }],
  [['F3', 'A3', 'D4', 'A4'], 1, [5, 3, 1, 2], 'el', { velocity: 0.65, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 68
  [['A2', 'C5'], 1, [4, 4], 'sol', { velocity: 0.72, pedal: true }],
  [['C3', 'E3', 'A3'], 1, [5, 3, 1], undefined, { velocity: 0.65, pedal: false, hands: ['left', 'left', 'left'] }],
  [['C3', 'E3', 'A3', 'G4'], 1, [5, 3, 1, 2], 'en', { velocity: 0.65, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 69
  [['Bb2', 'Bb4'], 1, [3, 4], 'mi', { velocity: 0.72, pedal: true }],
  [['D3', 'F3', 'Bb3', 'A4'], 1, [5, 3, 1, 3], 'co-', { velocity: 0.65, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  [['D3', 'F3', 'Bb3', 'G4'], 1, [5, 3, 1, 2], 'ra-', { velocity: 0.65, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 70
  [['F3', 'A4'], 1, [3, 3], 'zón', { velocity: 0.72, pedal: true }],
  [['A3', 'C4', 'F4'], 1, [5, 3, 1], undefined, { velocity: 0.65, pedal: false, hands: ['left', 'left', 'left'] }],
  [['A3', 'C4', 'F4'], 1, [5, 3, 2], 'siem-', { velocity: 0.65, pedal: false, hands: ['left', 'left', 'right'] }],
  // Compás 71
  [['G3', 'G4'], 1, [3, 3], 'pre', { velocity: 0.72, pedal: true }],
  [['Bb3', 'D4', 'A4'], 1, [5, 3, 4], 'jun-', { velocity: 0.65, pedal: false, hands: ['left', 'left', 'right'] }],
  [['Bb3', 'D4', 'Bb4'], 1, [5, 3, 5], 'to', { velocity: 0.65, pedal: false, hands: ['left', 'left', 'right'] }],
  // Compás 72
  [['C3', 'C5'], 1, [4, 2], 'a', { velocity: 0.72, pedal: true }],
  [['E3', 'G3', 'C4'], 1, [5, 3, 1], undefined, { velocity: 0.65, pedal: false, hands: ['left', 'left', 'left'] }],
  [['E3', 'G3', 'C4', 'G4'], 1, [5, 3, 1, 2], 'ti', { velocity: 0.65, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 73
  [['F3', 'C5'], 1, [4, 5], undefined, { velocity: 0.72, pedal: true }],
  [['A3', 'C4', 'F4', 'D5'], 1, [5, 3, 1, 2], undefined, { velocity: 0.65, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  [['A3', 'C4', 'F4', 'E5'], 1, [5, 3, 1, 3], undefined, { velocity: 0.65, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 74
  [['C3', 'F5'], 1, [4, 4], undefined, { velocity: 0.72, pedal: true }],
  [['E3', 'G3', 'C4', 'E5'], 1, [5, 3, 1, 3], undefined, { velocity: 0.65, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  [['E3', 'G3', 'C4', 'C5'], 1, [5, 3, 1, 1], undefined, { velocity: 0.65, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 75
  [['D3', 'D5'], 1, [3, 2], undefined, { velocity: 0.72, pedal: true }],
  [['F3', 'A3', 'D4'], 1, [5, 3, 1], undefined, { velocity: 0.65, pedal: false, hands: ['left', 'left', 'left'] }],
  [['F3', 'A3', 'D4', 'A4'], 1, [5, 3, 1, 2], undefined, { velocity: 0.65, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 76
  [['A2', 'C5'], 1, [4, 4], undefined, { velocity: 0.72, pedal: true }],
  [['C3', 'E3', 'A3'], 1, [5, 3, 1], undefined, { velocity: 0.65, pedal: false, hands: ['left', 'left', 'left'] }],
  [['C3', 'E3', 'A3', 'A4'], 1, [5, 3, 1, 2], undefined, { velocity: 0.65, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 77
  [['Bb2', 'D5'], 1, [3, 5], undefined, { velocity: 0.72, pedal: true }],
  [['D3', 'F3', 'Bb3', 'C5'], 1, [5, 3, 1, 4], undefined, { velocity: 0.65, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  [['D3', 'F3', 'Bb3', 'Bb4'], 1, [5, 3, 1, 3], undefined, { velocity: 0.65, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 78
  [['F3', 'A4'], 1, [3, 2], undefined, { velocity: 0.72, pedal: true }],
  [['A3', 'C4', 'F4'], 1, [5, 3, 1], undefined, { velocity: 0.65, pedal: false, hands: ['left', 'left', 'right'] }],
  [['A3', 'C4', 'F4', 'C5'], 1, [5, 3, 1, 5], undefined, { velocity: 0.65, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 79
  [['C3', 'A4'], 1, [4, 3], undefined, { velocity: 0.72, pedal: true }],
  [['E3', 'G3', 'C4', 'G4'], 1, [5, 3, 1, 2], undefined, { velocity: 0.65, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  [['E3', 'G3', 'C4', 'E4'], 1, [5, 3, 1, 1], undefined, { velocity: 0.65, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 80
  [['F3', 'F4'], 1, [4, 2], undefined, { velocity: 0.72, pedal: true }],
  [['A3', 'C4', 'F4'], 1, [5, 3, 1], undefined, { velocity: 0.65, pedal: false, hands: ['left', 'left', 'left'] }],
  [['A3', 'C4', 'F4'], 1, [5, 3, 1], undefined, { velocity: 0.65, pedal: false, hands: ['left', 'left', 'left'] }],
  // Compás 81
  [['D3', 'F5'], 1, [4, 3], '🌸 Puente', { velocity: 0.66, pedal: true }],
  [['F3', 'A3', 'D4', 'E5'], 1, [5, 3, 1, 2], undefined, { velocity: 0.59, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  [['F3', 'A3', 'D4', 'D5'], 1, [5, 3, 1, 1], undefined, { velocity: 0.59, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 82
  [['A2', 'E5'], 1, [4, 2], undefined, { velocity: 0.67, pedal: true }],
  [['C3', 'E3', 'A3'], 1, [5, 3, 1], undefined, { velocity: 0.6, pedal: false, hands: ['left', 'left', 'left'] }],
  [['C3', 'E3', 'A3', 'C5'], 1, [5, 3, 1, 3], undefined, { velocity: 0.6, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 83
  [['Bb2', 'D5'], 1, [3, 4], undefined, { velocity: 0.68, pedal: true }],
  [['D3', 'F3', 'Bb3', 'C5'], 1, [5, 3, 1, 3], undefined, { velocity: 0.61, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  [['D3', 'F3', 'Bb3', 'Bb4'], 1, [5, 3, 1, 2], undefined, { velocity: 0.61, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 84
  [['F3', 'C5'], 1, [3, 3], undefined, { velocity: 0.68, pedal: true }],
  [['A3', 'C4', 'F4'], 1, [5, 3, 1], undefined, { velocity: 0.61, pedal: false, hands: ['left', 'left', 'left'] }],
  [['A3', 'C4', 'F4', 'A4'], 1, [5, 3, 1, 2], undefined, { velocity: 0.61, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 85
  [['G3', 'Bb4'], 1, [3, 3], undefined, { velocity: 0.69, pedal: true }],
  [['Bb3', 'D4', 'C5'], 1, [5, 3, 4], undefined, { velocity: 0.62, pedal: false, hands: ['left', 'left', 'right'] }],
  [['Bb3', 'D4', 'D5'], 1, [5, 3, 5], undefined, { velocity: 0.62, pedal: false, hands: ['left', 'left', 'right'] }],
  // Compás 86
  [['D3', 'A4'], 1, [4, 1], undefined, { velocity: 0.7, pedal: true }],
  [['F3', 'A3', 'D4'], 1, [5, 3, 1], undefined, { velocity: 0.63, pedal: false, hands: ['left', 'left', 'left'] }],
  [['F3', 'A3', 'D4', 'F4'], 1, [5, 3, 1, 2], undefined, { velocity: 0.63, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 87
  [['Bb2', 'D5'], 1, [4, 5], undefined, { velocity: 0.71, pedal: true }],
  [['D3', 'F3', 'Bb3', 'F5'], 1, [5, 3, 1, 1], undefined, { velocity: 0.64, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  [['D3', 'F3', 'Bb3', 'Bb5'], 1, [5, 3, 1, 5], undefined, { velocity: 0.64, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 88
  [['C3', 'G5'], 1, [3, 3], undefined, { velocity: 0.72, pedal: true }],
  [['E3', 'G3', 'C4'], 1, [5, 3, 1], undefined, { velocity: 0.65, pedal: false, hands: ['left', 'left', 'left'] }],
  [['E3', 'G3', 'C4', 'E5'], 1, [5, 3, 1, 3], undefined, { velocity: 0.65, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 89
  [['D3', 'F5'], 1, [3, 4], undefined, { velocity: 0.72, pedal: true }],
  [['F3', 'A3', 'D4', 'G5'], 1, [5, 3, 1, 5], undefined, { velocity: 0.65, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  [['F3', 'A3', 'D4', 'A5'], 1, [5, 3, 1, 2], undefined, { velocity: 0.65, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 90
  [['A2', 'E5'], 1, [4, 1], undefined, { velocity: 0.73, pedal: true }],
  [['C3', 'E3', 'A3'], 1, [5, 3, 1], undefined, { velocity: 0.66, pedal: false, hands: ['left', 'left', 'left'] }],
  [['C3', 'E3', 'A3', 'C5'], 1, [5, 3, 1, 3], undefined, { velocity: 0.66, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 91
  [['Bb2', 'F5'], 1, [3, 4], undefined, { velocity: 0.74, pedal: true }],
  [['D3', 'F3', 'Bb3', 'E5'], 1, [5, 3, 1, 3], undefined, { velocity: 0.67, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  [['D3', 'F3', 'Bb3', 'D5'], 1, [5, 3, 1, 2], undefined, { velocity: 0.67, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 92
  [['F3', 'C5'], 1, [3, 1], undefined, { velocity: 0.75, pedal: true }],
  [['A3', 'C4', 'F4'], 1, [5, 3, 1], undefined, { velocity: 0.68, pedal: false, hands: ['left', 'left', 'left'] }],
  [['A3', 'C4', 'F4', 'F5'], 1, [5, 3, 1, 3], undefined, { velocity: 0.68, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 93
  [['G3', 'G5'], 1, [3, 4], undefined, { velocity: 0.76, pedal: true }],
  [['Bb3', 'D4', 'F5'], 1, [5, 3, 3], undefined, { velocity: 0.69, pedal: false, hands: ['left', 'left', 'right'] }],
  [['Bb3', 'D4', 'D5'], 1, [5, 3, 1], undefined, { velocity: 0.69, pedal: false, hands: ['left', 'left', 'right'] }],
  // Compás 94
  [['Bb2', 'D5'], 1, [4, 1], undefined, { velocity: 0.76, pedal: true }],
  [['D3', 'F3', 'Bb3', 'F5'], 1, [5, 3, 1, 3], undefined, { velocity: 0.69, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  [['D3', 'F3', 'Bb3', 'G5'], 1, [5, 3, 1, 4], undefined, { velocity: 0.69, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 95
  [['C3', 'A5'], 1, [3, 5], undefined, { velocity: 0.77, pedal: true }],
  [['E3', 'G3', 'C4', 'G5'], 1, [5, 3, 1, 4], undefined, { velocity: 0.7, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  [['E3', 'G3', 'C4', 'E5'], 1, [5, 3, 1, 2], undefined, { velocity: 0.7, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 96
  [['C3', 'G5'], 1, [4, 4], undefined, { velocity: 0.78, pedal: true }],
  [['E3', 'G3', 'C4'], 1, [5, 3, 1], undefined, { velocity: 0.71, pedal: false, hands: ['left', 'left', 'left'] }],
  [['E3', 'G3', 'C4', 'E5'], 1, [5, 3, 1, 3], undefined, { velocity: 0.71, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 97
  [['F3', 'C6'], 1, [4, 5], 'A-', { velocity: 0.78, pedal: true }],
  [['A3', 'C4', 'F4', 'D6'], 1, [5, 3, 1, 2], 'diós', { velocity: 0.71, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  [['A3', 'C4', 'F4', 'E6'], 1, [5, 3, 1, 3], 'hoy', { velocity: 0.71, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 98
  [['C3', 'F6'], 1, [4, 4], 'y', { velocity: 0.78, pedal: true }],
  [['E3', 'G3', 'C4', 'E6'], 1, [5, 3, 1, 3], 'bri-', { velocity: 0.71, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  [['E3', 'G3', 'C4', 'D6'], 1, [5, 3, 1, 2], 'lla', { velocity: 0.71, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 99
  [['D3', 'C6'], 1, [3, 1], 'más', { velocity: 0.78, pedal: true }],
  [['F3', 'A3', 'D4'], 1, [5, 3, 1], undefined, { velocity: 0.71, pedal: false, hands: ['left', 'left', 'left'] }],
  [['F3', 'A3', 'D4', 'A5'], 1, [5, 3, 1, 3], 'el', { velocity: 0.71, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 100
  [['A2', 'C6'], 1, [4, 5], 'sol', { velocity: 0.78, pedal: true }],
  [['C3', 'E3', 'A3'], 1, [5, 3, 1], undefined, { velocity: 0.71, pedal: false, hands: ['left', 'left', 'left'] }],
  [['C3', 'E3', 'A3', 'G5'], 1, [5, 3, 1, 3], 'en', { velocity: 0.71, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 101
  [['Bb2', 'Bb5'], 1, [3, 5], 'mi', { velocity: 0.78, pedal: true }],
  [['D3', 'F3', 'Bb3', 'A5'], 1, [5, 3, 1, 4], 'co-', { velocity: 0.71, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  [['D3', 'F3', 'Bb3', 'G5'], 1, [5, 3, 1, 3], 'ra-', { velocity: 0.71, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 102
  [['F3', 'A5'], 1, [3, 4], 'zón', { velocity: 0.78, pedal: true }],
  [['A3', 'C4', 'F4'], 1, [5, 3, 1], undefined, { velocity: 0.71, pedal: false, hands: ['left', 'left', 'left'] }],
  [['A3', 'C4', 'F4', 'F5'], 1, [5, 3, 1, 3], 'siem-', { velocity: 0.71, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 103
  [['G3', 'G5'], 1, [3, 4], 'pre', { velocity: 0.78, pedal: true }],
  [['Bb3', 'D4', 'A5'], 1, [5, 3, 5], 'jun-', { velocity: 0.71, pedal: false, hands: ['left', 'left', 'right'] }],
  [['Bb3', 'D4', 'Bb5'], 1, [5, 3, 2], 'to', { velocity: 0.71, pedal: false, hands: ['left', 'left', 'right'] }],
  // Compás 104
  [['C3', 'C6'], 1, [4, 3], 'a', { velocity: 0.78, pedal: true }],
  [['E3', 'G3', 'C4'], 1, [5, 3, 1], undefined, { velocity: 0.71, pedal: false, hands: ['left', 'left', 'left'] }],
  [['E3', 'G3', 'C4', 'G5'], 1, [5, 3, 1, 3], 'ti', { velocity: 0.71, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 105
  [['F3', 'C6'], 1, [4, 4], undefined, { velocity: 0.78, pedal: true }],
  [['A3', 'C4', 'F4', 'D6'], 1, [5, 3, 1, 5], undefined, { velocity: 0.71, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  [['A3', 'C4', 'F4', 'E6'], 1, [5, 3, 1, 2], undefined, { velocity: 0.71, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 106
  [['C3', 'F6'], 1, [4, 3], undefined, { velocity: 0.78, pedal: true }],
  [['E3', 'G3', 'C4', 'E6'], 1, [5, 3, 1, 2], undefined, { velocity: 0.71, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  [['E3', 'G3', 'C4', 'C6'], 1, [5, 3, 1, 1], undefined, { velocity: 0.71, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 107
  [['D3', 'D6'], 1, [3, 2], undefined, { velocity: 0.78, pedal: true }],
  [['F3', 'A3', 'D4'], 1, [5, 3, 1], undefined, { velocity: 0.71, pedal: false, hands: ['left', 'left', 'left'] }],
  [['F3', 'A3', 'D4', 'A5'], 1, [5, 3, 1, 3], undefined, { velocity: 0.71, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 108
  [['A2', 'C6'], 1, [4, 5], undefined, { velocity: 0.78, pedal: true }],
  [['C3', 'E3', 'A3'], 1, [5, 3, 1], undefined, { velocity: 0.71, pedal: false, hands: ['left', 'left', 'left'] }],
  [['C3', 'E3', 'A3', 'A5'], 1, [5, 3, 1, 3], undefined, { velocity: 0.71, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 109
  [['Bb2', 'D6'], 1, [3, 4], undefined, { velocity: 0.78, pedal: true }],
  [['D3', 'F3', 'Bb3', 'C6'], 1, [5, 3, 1, 3], undefined, { velocity: 0.71, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  [['D3', 'F3', 'Bb3', 'Bb5'], 1, [5, 3, 1, 2], undefined, { velocity: 0.71, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 110
  [['F3', 'A5'], 1, [3, 1], undefined, { velocity: 0.78, pedal: true }],
  [['A3', 'C4', 'F4', 'F5'], 1, [5, 3, 1, 5], undefined, { velocity: 0.71, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  [['A3', 'C4', 'F4', 'C6'], 1, [5, 3, 1, 1], undefined, { velocity: 0.71, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 111
  [['C3', 'A5'], 1, [4, 5], undefined, { velocity: 0.78, pedal: true }],
  [['E3', 'G3', 'C4', 'G5'], 1, [5, 3, 1, 4], undefined, { velocity: 0.71, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  [['E3', 'G3', 'C4', 'E5'], 1, [5, 3, 1, 2], undefined, { velocity: 0.71, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 112
  [['F3', 'F5'], 1, [4, 3], undefined, { velocity: 0.78, pedal: true }],
  [['A3', 'C4', 'F4'], 1, [5, 3, 1], undefined, { velocity: 0.71, pedal: false, hands: ['left', 'left', 'left'] }],
  [['A3', 'C4', 'F4'], 1, [5, 3, 1], undefined, { velocity: 0.71, pedal: false, hands: ['left', 'left', 'left'] }],
  // Compás 113 (Outro)
  [['F3', 'F6'], 1, [4, 3], '🎶 Outro', { velocity: 0.62, pedal: true }],
  [['C4', 'C6'], 1, [1, 2], undefined, { velocity: 0.55, pedal: false, hands: ['left', 'right'] }],
  [['C4', 'A5'], 1, [1, 1], undefined, { velocity: 0.55, pedal: false, hands: ['left', 'right'] }],
  // Compás 114 (Outro)
  [['C3', 'E6'], 1, [5, 5], undefined, { velocity: 0.59, pedal: true }],
  [['G3', 'C6'], 1, [1, 3], undefined, { velocity: 0.52, pedal: false }],
  [['C4', 'G5'], 1, [2, 2], undefined, { velocity: 0.52, pedal: false, hands: ['left', 'right'] }],
  // Compás 115 (Outro)
  [['D3', 'D6'], 1, [5, 5], undefined, { velocity: 0.55, pedal: true }],
  [['A3', 'A5'], 1, [1, 1], undefined, { velocity: 0.48, pedal: false, hands: ['left', 'right'] }],
  [['D4', 'F5'], 1, [2, 5], undefined, { velocity: 0.48, pedal: false, hands: ['left', 'right'] }],
  // Compás 116 (Outro)
  [['A2', 'C6'], 1, [5, 1], undefined, { velocity: 0.52, pedal: true }],
  [['E3', 'A5'], 1, [1, 5], undefined, { velocity: 0.45, pedal: false }],
  [['A3', 'E5'], 1, [2, 1], undefined, { velocity: 0.45, pedal: false, hands: ['left', 'right'] }],
  // Compás 117 (Outro)
  [['Bb2', 'Bb5'], 1, [5, 5], undefined, { velocity: 0.48, pedal: true }],
  [['F3', 'F5'], 1, [1, 1], undefined, { velocity: 0.41, pedal: false }],
  [['Bb3', 'D5'], 1, [2, 5], undefined, { velocity: 0.41, pedal: false, hands: ['left', 'right'] }],
  // Compás 118 (Outro)
  [['F3', 'A5'], 1, [5, 1], undefined, { velocity: 0.45, pedal: true }],
  ['C4', 1, 1, undefined, { velocity: 0.38, pedal: false, hands: ['left'] }],
  [['C4', 'F5'], 1, [1, 3], undefined, { velocity: 0.38, pedal: false, hands: ['left', 'right'] }],
  // Compás 119 (Outro)
  [['C3', 'G5'], 1, [5, 4], undefined, { velocity: 0.41, pedal: true }],
  [['G3', 'E5'], 1, [1, 2], undefined, { velocity: 0.34, pedal: false }],
  ['C4', 1, 2, undefined, { velocity: 0.34, pedal: false, hands: ['left'] }],
  // Compás 120 (Outro)
  [['F3', 'C4', 'F5'], 3, [5, 2, 3], '🐉', { velocity: 0.38, pedal: true, hands: ['left', 'left', 'right'] }],
];

export const CHIHIRO_ALWAYS_WITH_ME_HARD_ITEMS: SongStepInput[] = [
  // Compás 1 (Intro)
  [['F2', 'F5'], 0.5, [3, 3], '🐉 Intro', { velocity: 0.58, pedal: true }],
  [['C3', 'A5'], 0.5, [1, 5], undefined, { velocity: 0.51, pedal: false }],
  [['F3', 'C6'], 0.5, [2, 1], undefined, { velocity: 0.51, pedal: false }],
  ['A3', 0.5, 1, undefined, { velocity: 0.51, pedal: false, hands: ['left'] }],
  [['F3', 'A5'], 0.5, [3, 3], undefined, { velocity: 0.51, pedal: false }],
  ['C3', 0.5, 5, undefined, { velocity: 0.51, pedal: false }],
  // Compás 2 (Intro)
  [['C2', 'E5'], 0.5, [4, 3], undefined, { velocity: 0.6, pedal: true }],
  [['G2', 'G5'], 0.5, [1, 5], undefined, { velocity: 0.53, pedal: false }],
  [['C3', 'C6'], 0.5, [2, 1], undefined, { velocity: 0.53, pedal: false }],
  ['E3', 0.5, 1, undefined, { velocity: 0.53, pedal: false }],
  [['C3', 'G5'], 0.5, [3, 3], undefined, { velocity: 0.53, pedal: false }],
  ['G2', 0.5, 5, undefined, { velocity: 0.53, pedal: false }],
  // Compás 3 (Intro)
  [['D2', 'D5'], 0.5, [4, 3], undefined, { velocity: 0.62, pedal: true }],
  [['A2', 'F5'], 0.5, [1, 5], undefined, { velocity: 0.55, pedal: false }],
  [['D3', 'A5'], 0.5, [2, 1], undefined, { velocity: 0.55, pedal: false }],
  ['F3', 0.5, 1, undefined, { velocity: 0.55, pedal: false }],
  [['D3', 'F5'], 0.5, [3, 3], undefined, { velocity: 0.55, pedal: false }],
  ['A2', 0.5, 5, undefined, { velocity: 0.55, pedal: false }],
  // Compás 4 (Intro)
  [['A1', 'C5'], 0.5, [4, 3], undefined, { velocity: 0.64, pedal: true }],
  [['E2', 'E5'], 0.5, [1, 5], undefined, { velocity: 0.57, pedal: false }],
  [['A2', 'A5'], 0.5, [2, 1], undefined, { velocity: 0.57, pedal: false }],
  ['C3', 0.5, 1, undefined, { velocity: 0.57, pedal: false }],
  [['A2', 'E5'], 0.5, [3, 3], undefined, { velocity: 0.57, pedal: false }],
  ['E2', 0.5, 5, undefined, { velocity: 0.57, pedal: false }],
  // Compás 5 (Intro)
  [['Bb1', 'D5'], 0.5, [4, 3], undefined, { velocity: 0.66, pedal: true }],
  ['F2', 0.5, 1, undefined, { velocity: 0.59, pedal: false }],
  [['Bb2', 'F5'], 0.5, [2, 3], undefined, { velocity: 0.59, pedal: false }],
  ['D3', 0.5, 1, undefined, { velocity: 0.59, pedal: false }],
  [['Bb2', 'Bb5'], 0.5, [3, 3], undefined, { velocity: 0.59, pedal: false }],
  ['F2', 0.5, 5, undefined, { velocity: 0.59, pedal: false }],
  // Compás 6 (Intro)
  [['F2', 'A5'], 0.5, [5, 3], undefined, { velocity: 0.68, pedal: true }],
  ['C3', 0.5, 1, undefined, { velocity: 0.61, pedal: false }],
  ['F3', 0.5, 2, undefined, { velocity: 0.61, pedal: false }],
  ['A3', 0.5, 1, undefined, { velocity: 0.61, pedal: false, hands: ['left'] }],
  [['F3', 'F5'], 0.5, [3, 3], undefined, { velocity: 0.61, pedal: false }],
  ['C3', 0.5, 5, undefined, { velocity: 0.61, pedal: false }],
  // Compás 7 (Intro)
  [['G2', 'G5'], 0.5, [4, 3], undefined, { velocity: 0.7, pedal: true }],
  ['D3', 0.5, 1, undefined, { velocity: 0.63, pedal: false }],
  [['G3', 'A5'], 0.5, [2, 3], undefined, { velocity: 0.63, pedal: false }],
  ['Bb3', 0.5, 1, undefined, { velocity: 0.63, pedal: false, hands: ['left'] }],
  [['G3', 'Bb5'], 0.5, [3, 3], undefined, { velocity: 0.63, pedal: false }],
  ['D3', 0.5, 5, undefined, { velocity: 0.63, pedal: false }],
  // Compás 8 (Intro)
  [['C2', 'C6'], 0.5, [4, 3], undefined, { velocity: 0.72, pedal: true }],
  ['G2', 0.5, 1, undefined, { velocity: 0.65, pedal: false }],
  ['C3', 0.5, 2, undefined, { velocity: 0.65, pedal: false }],
  ['E3', 0.5, 1, undefined, { velocity: 0.65, pedal: false }],
  [['C3', 'G5'], 0.5, [3, 3], undefined, { velocity: 0.65, pedal: false }],
  ['G2', 0.5, 5, undefined, { velocity: 0.65, pedal: false }],
  // Compás 9
  [['F2', 'F4'], 0.5, [3, 2], 'Si', { velocity: 0.66, pedal: true }],
  ['G4', 0.5, 3, 'es-', { velocity: 0.59 }],
  [['C3', 'F3', 'A3', 'A4'], 0.5, [5, 2, 1, 4], 'cu-', { velocity: 0.59, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  ['F4', 0.5, 2, 'chas', { velocity: 0.59 }],
  [['C3', 'F3', 'A3', 'C5'], 1, [5, 2, 1, 5], 'hoy', { velocity: 0.59, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 10
  [['C2', 'A4'], 1, [4, 3], 'u-', { velocity: 0.66, pedal: true }],
  [['G2', 'C3', 'E3', 'G4'], 1, [5, 2, 1, 2], 'na', { velocity: 0.59, pedal: false }],
  [['G2', 'C3', 'E3', 'C5'], 1, [5, 2, 1, 5], 'voz', { velocity: 0.59, pedal: false }],
  // Compás 11
  [['D2', 'G4'], 1, [4, 1], 'en', { velocity: 0.66, pedal: true }],
  [['A2', 'D3', 'F3', 'F4'], 1, [5, 2, 1, 4], 'tu', { velocity: 0.59, pedal: false }],
  [['A2', 'D3', 'F3', 'D4'], 1, [5, 2, 1, 2], 'ser', { velocity: 0.59, pedal: false }],
  // Compás 12
  [['A1', 'C4'], 1, [4, 1], 'hoy', { velocity: 0.66, pedal: true }],
  [['E2', 'A2', 'C3'], 1, [5, 2, 1], undefined, { velocity: 0.59, pedal: false }],
  [['E2', 'A2', 'C3', 'D4'], 0.5, [5, 2, 1, 2], 'sue-', { velocity: 0.59, pedal: false }],
  ['E4', 0.5, 3, 'ña', { velocity: 0.59 }],
  // Compás 13
  [['Bb1', 'F4'], 1, [3, 4], 'con', { velocity: 0.66, pedal: true }],
  [['F2', 'Bb2', 'D3', 'F4'], 1, [5, 2, 1, 4], 'u-', { velocity: 0.59, pedal: false }],
  [['F2', 'Bb2', 'D3', 'G4'], 1, [5, 2, 1, 5], 'na', { velocity: 0.59, pedal: false }],
  // Compás 14
  [['F2', 'A4'], 1, [5, 2], 'luz', { velocity: 0.66, pedal: true }],
  [['C3', 'F3', 'A3', 'G4'], 1, [5, 2, 1, 1], 'de', { velocity: 0.59, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  [['C3', 'F3', 'A3', 'F4'], 1, [5, 2, 1, 4], 'paz', { velocity: 0.59, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 15
  [['G2', 'G4'], 1, [4, 5], 'que', { velocity: 0.66, pedal: true }],
  [['D3', 'G3', 'Bb3', 'A4'], 1, [5, 2, 1, 2], 'te', { velocity: 0.59, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  [['D3', 'G3', 'Bb3', 'Bb4'], 1, [5, 2, 1, 3], 'da', { velocity: 0.59, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 16
  [['C2', 'G4'], 1, [4, 1], 'paz', { velocity: 0.66, pedal: true }],
  [['G2', 'C3', 'E3'], 1, [5, 2, 1], undefined, { velocity: 0.59, pedal: false }],
  [['G2', 'C3', 'E3', 'F4'], 0.5, [5, 2, 1, 2], undefined, { velocity: 0.59, pedal: false }],
  ['G4', 0.5, 3, undefined, { velocity: 0.59 }],
  // Compás 17
  [['F2', 'A4'], 1, [3, 4], 'Au-', { velocity: 0.66, pedal: true }],
  [['C3', 'F3', 'A3', 'G4'], 0.5, [5, 2, 1, 3], undefined, { velocity: 0.59, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  ['F4', 0.5, 2, undefined, { velocity: 0.59 }],
  [['C3', 'F3', 'A3', 'C5'], 1, [5, 2, 1, 5], 'que', { velocity: 0.59, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 18
  [['C2', 'A4'], 1, [4, 3], 'llue-', { velocity: 0.66, pedal: true }],
  [['G2', 'C3', 'E3', 'G4'], 1, [5, 2, 1, 2], 'va', { velocity: 0.59, pedal: false }],
  [['G2', 'C3', 'E3', 'C5'], 1, [5, 2, 1, 5], 'en', { velocity: 0.59, pedal: false }],
  // Compás 19
  [['D2', 'D5'], 1, [4, 2], 'el', { velocity: 0.66, pedal: true }],
  [['A2', 'D3', 'F3', 'C5'], 1, [5, 2, 1, 1], 'tren', { velocity: 0.59, pedal: false }],
  [['A2', 'D3', 'F3', 'A4'], 1, [5, 2, 1, 5], 'del', { velocity: 0.59, pedal: false }],
  // Compás 20
  [['A1', 'E5'], 1, [4, 1], 'mar', { velocity: 0.66, pedal: true }],
  [['E2', 'A2', 'C3'], 1, [5, 2, 1], undefined, { velocity: 0.59, pedal: false }],
  [['E2', 'A2', 'C3', 'D5'], 1, [5, 2, 1, 3], undefined, { velocity: 0.59, pedal: false }],
  // Compás 21
  [['Bb1', 'D5'], 1, [4, 3], undefined, { velocity: 0.66, pedal: true }],
  [['F2', 'Bb2', 'D3', 'C5'], 1, [5, 2, 1, 2], undefined, { velocity: 0.59, pedal: false }],
  [['F2', 'Bb2', 'D3', 'Bb4'], 1, [5, 2, 1, 1], undefined, { velocity: 0.59, pedal: false }],
  // Compás 22
  [['F2', 'A4'], 1, [5, 4], undefined, { velocity: 0.66, pedal: true }],
  [['C3', 'F3', 'A3', 'F4'], 1, [5, 2, 1, 2], undefined, { velocity: 0.59, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  [['C3', 'F3', 'A3', 'A4'], 1, [5, 2, 1, 4], undefined, { velocity: 0.59, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 23
  [['G2', 'G4'], 1, [4, 3], undefined, { velocity: 0.66, pedal: true }],
  [['D3', 'G3', 'Bb3', 'A4'], 1, [5, 2, 1, 4], undefined, { velocity: 0.59, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  [['D3', 'G3', 'Bb3', 'G4'], 1, [5, 2, 1, 3], undefined, { velocity: 0.59, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 24
  [['F2', 'F4'], 1, [4, 2], undefined, { velocity: 0.66, pedal: true }],
  [['C3', 'F3', 'A3'], 1, [5, 2, 1], undefined, { velocity: 0.59, pedal: false, hands: ['left', 'left', 'left'] }],
  [['C3', 'F3', 'A3', 'C5'], 1, [5, 2, 1, 3], undefined, { velocity: 0.59, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 25
  [['F2', 'A4', 'C5'], 0.5, [4, 1, 2], 'A-', { velocity: 0.78, pedal: true }],
  ['C3', 0.5, 1, undefined, { velocity: 0.71, pedal: false }],
  [['F3', 'D5'], 0.5, [2, 3], 'diós', { velocity: 0.71, pedal: false }],
  ['A3', 0.5, 1, undefined, { velocity: 0.71, pedal: false, hands: ['left'] }],
  [['F3', 'E5'], 0.5, [3, 3], 'hoy', { velocity: 0.71, pedal: false }],
  ['C3', 0.5, 5, undefined, { velocity: 0.71, pedal: false }],
  // Compás 26
  [['C2', 'C5', 'F5'], 0.5, [4, 1, 3], 'y', { velocity: 0.78, pedal: true }],
  ['G2', 0.5, 1, undefined, { velocity: 0.71, pedal: false }],
  [['C3', 'E5'], 0.5, [2, 3], 'bri-', { velocity: 0.71, pedal: false }],
  ['E3', 0.5, 1, undefined, { velocity: 0.71, pedal: false }],
  [['C3', 'D5'], 0.5, [3, 3], 'lla', { velocity: 0.71, pedal: false }],
  ['G2', 0.5, 5, undefined, { velocity: 0.71, pedal: false }],
  // Compás 27
  [['D2', 'A4', 'C5'], 0.5, [4, 1, 2], 'más', { velocity: 0.78, pedal: true }],
  ['A2', 0.5, 1, undefined, { velocity: 0.71, pedal: false }],
  ['D3', 0.5, 2, undefined, { velocity: 0.71, pedal: false }],
  ['F3', 0.5, 1, undefined, { velocity: 0.71, pedal: false }],
  [['D3', 'A4'], 0.5, [3, 2], 'el', { velocity: 0.71, pedal: false }],
  ['A2', 0.5, 5, undefined, { velocity: 0.71, pedal: false }],
  // Compás 28
  [['A1', 'A4', 'C5'], 0.5, [4, 1, 2], 'sol', { velocity: 0.78, pedal: true }],
  ['E2', 0.5, 1, undefined, { velocity: 0.71, pedal: false }],
  ['A2', 0.5, 2, undefined, { velocity: 0.71, pedal: false }],
  ['C3', 0.5, 1, undefined, { velocity: 0.71, pedal: false }],
  [['A2', 'G4'], 0.5, [3, 2], 'en', { velocity: 0.71, pedal: false }],
  ['E2', 0.5, 5, undefined, { velocity: 0.71, pedal: false }],
  // Compás 29
  [['Bb1', 'D4', 'Bb4'], 0.5, [4, 1, 5], 'mi', { velocity: 0.78, pedal: true }],
  ['F2', 0.5, 1, undefined, { velocity: 0.71, pedal: false }],
  [['Bb2', 'A4'], 0.5, [2, 2], 'co-', { velocity: 0.71, pedal: false }],
  ['D3', 0.5, 1, undefined, { velocity: 0.71, pedal: false }],
  [['Bb2', 'G4'], 0.5, [3, 2], 'ra-', { velocity: 0.71, pedal: false }],
  ['F2', 0.5, 5, undefined, { velocity: 0.71, pedal: false }],
  // Compás 30
  [['F2', 'F4', 'A4'], 0.5, [5, 1, 2], 'zón', { velocity: 0.78, pedal: true }],
  ['C3', 0.5, 1, undefined, { velocity: 0.71, pedal: false }],
  ['F3', 0.5, 2, undefined, { velocity: 0.71, pedal: false }],
  ['A3', 0.5, 1, undefined, { velocity: 0.71, pedal: false, hands: ['left'] }],
  [['F3', 'F4'], 0.5, [3, 2], 'siem-', { velocity: 0.71, pedal: false }],
  ['C3', 0.5, 5, undefined, { velocity: 0.71, pedal: false }],
  // Compás 31
  [['G2', 'Bb3', 'G4'], 0.5, [4, 1, 5], 'pre', { velocity: 0.78, pedal: true }],
  ['D3', 0.5, 1, undefined, { velocity: 0.71, pedal: false }],
  [['G3', 'A4'], 0.5, [2, 2], 'jun-', { velocity: 0.71, pedal: false }],
  ['Bb3', 0.5, 1, undefined, { velocity: 0.71, pedal: false, hands: ['left'] }],
  [['G3', 'Bb4'], 0.5, [3, 2], 'to', { velocity: 0.71, pedal: false }],
  ['D3', 0.5, 5, undefined, { velocity: 0.71, pedal: false }],
  // Compás 32
  [['C2', 'E4', 'C5'], 0.5, [4, 1, 5], 'a', { velocity: 0.78, pedal: true }],
  ['G2', 0.5, 1, undefined, { velocity: 0.71, pedal: false }],
  ['C3', 0.5, 2, undefined, { velocity: 0.71, pedal: false }],
  ['E3', 0.5, 1, undefined, { velocity: 0.71, pedal: false }],
  [['C3', 'G4'], 0.5, [3, 2], 'ti', { velocity: 0.71, pedal: false }],
  ['G2', 0.5, 5, undefined, { velocity: 0.71, pedal: false }],
  // Compás 33
  [['F2', 'A4', 'C5'], 0.5, [3, 1, 2], undefined, { velocity: 0.78, pedal: true }],
  ['C3', 0.5, 1, undefined, { velocity: 0.71, pedal: false }],
  [['F3', 'D5'], 0.5, [2, 3], undefined, { velocity: 0.71, pedal: false }],
  ['A3', 0.5, 1, undefined, { velocity: 0.71, pedal: false, hands: ['left'] }],
  [['F3', 'E5'], 0.5, [3, 3], undefined, { velocity: 0.71, pedal: false }],
  ['C3', 0.5, 5, undefined, { velocity: 0.71, pedal: false }],
  // Compás 34
  [['C2', 'C5', 'F5'], 0.5, [4, 1, 3], undefined, { velocity: 0.78, pedal: true }],
  ['G2', 0.5, 1, undefined, { velocity: 0.71, pedal: false }],
  [['C3', 'E5'], 0.5, [2, 3], undefined, { velocity: 0.71, pedal: false }],
  ['E3', 0.5, 1, undefined, { velocity: 0.71, pedal: false }],
  [['C3', 'C5'], 0.5, [3, 3], undefined, { velocity: 0.71, pedal: false }],
  ['G2', 0.5, 5, undefined, { velocity: 0.71, pedal: false }],
  // Compás 35
  [['D2', 'F4', 'D5'], 0.5, [4, 1, 5], undefined, { velocity: 0.78, pedal: true }],
  ['A2', 0.5, 1, undefined, { velocity: 0.71, pedal: false }],
  ['D3', 0.5, 2, undefined, { velocity: 0.71, pedal: false }],
  ['F3', 0.5, 1, undefined, { velocity: 0.71, pedal: false }],
  [['D3', 'A4'], 0.5, [3, 2], undefined, { velocity: 0.71, pedal: false }],
  ['A2', 0.5, 5, undefined, { velocity: 0.71, pedal: false }],
  // Compás 36
  [['A1', 'A4', 'C5'], 0.5, [4, 1, 2], undefined, { velocity: 0.78, pedal: true }],
  ['E2', 0.5, 1, undefined, { velocity: 0.71, pedal: false }],
  ['A2', 0.5, 2, undefined, { velocity: 0.71, pedal: false }],
  ['C3', 0.5, 1, undefined, { velocity: 0.71, pedal: false }],
  [['A2', 'A4'], 0.5, [3, 2], undefined, { velocity: 0.71, pedal: false }],
  ['E2', 0.5, 5, undefined, { velocity: 0.71, pedal: false }],
  // Compás 37
  [['Bb1', 'Bb4', 'D5'], 0.5, [4, 1, 2], undefined, { velocity: 0.78, pedal: true }],
  ['F2', 0.5, 1, undefined, { velocity: 0.71, pedal: false }],
  [['Bb2', 'C5'], 0.5, [2, 3], undefined, { velocity: 0.71, pedal: false }],
  ['D3', 0.5, 1, undefined, { velocity: 0.71, pedal: false }],
  [['Bb2', 'Bb4'], 0.5, [3, 2], undefined, { velocity: 0.71, pedal: false }],
  ['F2', 0.5, 5, undefined, { velocity: 0.71, pedal: false }],
  // Compás 38
  [['F2', 'F4', 'A4'], 0.5, [5, 1, 2], undefined, { velocity: 0.78, pedal: true }],
  ['C3', 0.5, 1, undefined, { velocity: 0.71, pedal: false }],
  [['F3', 'F4'], 0.5, [2, 2], undefined, { velocity: 0.71, pedal: false }],
  ['A3', 0.5, 1, undefined, { velocity: 0.71, pedal: false, hands: ['left'] }],
  [['F3', 'C5'], 0.5, [3, 3], undefined, { velocity: 0.71, pedal: false }],
  ['C3', 0.5, 5, undefined, { velocity: 0.71, pedal: false }],
  // Compás 39
  [['C2', 'C4', 'A4'], 0.5, [4, 1, 5], undefined, { velocity: 0.78, pedal: true }],
  ['G2', 0.5, 1, undefined, { velocity: 0.71, pedal: false }],
  [['C3', 'G4'], 0.5, [2, 2], undefined, { velocity: 0.71, pedal: false }],
  ['E3', 0.5, 1, undefined, { velocity: 0.71, pedal: false }],
  [['C3', 'E4'], 0.5, [3, 2], undefined, { velocity: 0.71, pedal: false }],
  ['G2', 0.5, 5, undefined, { velocity: 0.71, pedal: false }],
  // Compás 40
  [['F2', 'A3', 'F4'], 0.5, [3, 1, 5], undefined, { velocity: 0.78, pedal: true }],
  ['C3', 0.5, 1, undefined, { velocity: 0.71, pedal: false }],
  ['F3', 0.5, 2, undefined, { velocity: 0.71, pedal: false }],
  ['A3', 0.5, 1, undefined, { velocity: 0.71, pedal: false, hands: ['left'] }],
  ['F3', 0.5, 3, undefined, { velocity: 0.71, pedal: false }],
  ['C3', 0.5, 5, undefined, { velocity: 0.71, pedal: false }],
  // Compás 41
  [['Bb1', 'D5'], 0.5, [4, 3], '🌊 Interludio', { velocity: 0.68, pedal: true }],
  [['F2', 'F5'], 0.5, [1, 5], undefined, { velocity: 0.61, pedal: false }],
  [['Bb2', 'Bb5'], 0.5, [2, 1], undefined, { velocity: 0.61, pedal: false }],
  ['D3', 0.5, 1, undefined, { velocity: 0.61, pedal: false }],
  [['Bb2', 'F5'], 0.5, [3, 3], undefined, { velocity: 0.61, pedal: false }],
  ['F2', 0.5, 5, undefined, { velocity: 0.61, pedal: false }],
  // Compás 42
  [['C2', 'E5'], 0.5, [4, 3], undefined, { velocity: 0.68, pedal: true }],
  [['G2', 'G5'], 0.5, [1, 5], undefined, { velocity: 0.61, pedal: false }],
  [['C3', 'C6'], 0.5, [2, 1], undefined, { velocity: 0.61, pedal: false }],
  ['E3', 0.5, 1, undefined, { velocity: 0.61, pedal: false }],
  [['C3', 'G5'], 0.5, [3, 3], undefined, { velocity: 0.61, pedal: false }],
  ['G2', 0.5, 5, undefined, { velocity: 0.61, pedal: false }],
  // Compás 43
  [['A1', 'C5'], 0.5, [4, 3], undefined, { velocity: 0.68, pedal: true }],
  [['E2', 'E5'], 0.5, [1, 5], undefined, { velocity: 0.61, pedal: false }],
  [['A2', 'A5'], 0.5, [2, 1], undefined, { velocity: 0.61, pedal: false }],
  ['C3', 0.5, 1, undefined, { velocity: 0.61, pedal: false }],
  [['A2', 'E5'], 0.5, [3, 3], undefined, { velocity: 0.61, pedal: false }],
  ['E2', 0.5, 5, undefined, { velocity: 0.61, pedal: false }],
  // Compás 44
  [['D2', 'D5'], 0.5, [3, 3], undefined, { velocity: 0.68, pedal: true }],
  [['A2', 'F5'], 0.5, [1, 5], undefined, { velocity: 0.61, pedal: false }],
  [['D3', 'A5'], 0.5, [2, 1], undefined, { velocity: 0.61, pedal: false }],
  ['F3', 0.5, 1, undefined, { velocity: 0.61, pedal: false }],
  [['D3', 'F5'], 0.5, [3, 3], undefined, { velocity: 0.61, pedal: false }],
  ['A2', 0.5, 5, undefined, { velocity: 0.61, pedal: false }],
  // Compás 45
  [['G2', 'Bb4'], 0.5, [3, 2], undefined, { velocity: 0.68, pedal: true }],
  ['D3', 0.5, 1, undefined, { velocity: 0.61, pedal: false }],
  [['G3', 'D5'], 0.5, [2, 3], undefined, { velocity: 0.61, pedal: false }],
  ['Bb3', 0.5, 1, undefined, { velocity: 0.61, pedal: false, hands: ['left'] }],
  [['G3', 'G5'], 0.5, [3, 3], undefined, { velocity: 0.61, pedal: false }],
  ['D3', 0.5, 5, undefined, { velocity: 0.61, pedal: false }],
  // Compás 46
  [['C2', 'C5'], 0.5, [4, 3], undefined, { velocity: 0.68, pedal: true }],
  ['G2', 0.5, 1, undefined, { velocity: 0.61, pedal: false }],
  [['C3', 'E5'], 0.5, [2, 3], undefined, { velocity: 0.61, pedal: false }],
  ['E3', 0.5, 1, undefined, { velocity: 0.61, pedal: false }],
  [['C3', 'G5'], 0.5, [3, 3], undefined, { velocity: 0.61, pedal: false }],
  ['G2', 0.5, 5, undefined, { velocity: 0.61, pedal: false }],
  // Compás 47
  [['F2', 'A5'], 0.5, [3, 3], undefined, { velocity: 0.68, pedal: true }],
  ['C3', 0.5, 1, undefined, { velocity: 0.61, pedal: false }],
  ['F3', 0.5, 2, undefined, { velocity: 0.61, pedal: false }],
  ['A3', 0.5, 1, undefined, { velocity: 0.61, pedal: false, hands: ['left'] }],
  [['F3', 'F5'], 0.5, [3, 3], undefined, { velocity: 0.61, pedal: false }],
  ['C3', 0.5, 5, undefined, { velocity: 0.61, pedal: false }],
  // Compás 48
  [['C2', 'G5'], 0.5, [4, 3], undefined, { velocity: 0.68, pedal: true }],
  ['G2', 0.5, 1, undefined, { velocity: 0.61, pedal: false }],
  ['C3', 0.5, 2, undefined, { velocity: 0.61, pedal: false }],
  ['E3', 0.5, 1, undefined, { velocity: 0.61, pedal: false }],
  [['C3', 'E5'], 0.5, [3, 3], undefined, { velocity: 0.61, pedal: false }],
  ['G2', 0.5, 5, undefined, { velocity: 0.61, pedal: false }],
  // Compás 49
  [['F2', 'A3', 'F4'], 0.5, [3, 1, 5], 'Si', { velocity: 0.7, pedal: true }],
  [['C3', 'G4'], 0.5, [1, 2], 'es-', { velocity: 0.63, pedal: false }],
  [['F3', 'A4'], 0.5, [2, 3], 'cu-', { velocity: 0.63, pedal: false }],
  [['A3', 'F4'], 0.5, [1, 1], 'chas', { velocity: 0.63, pedal: false, hands: ['left', 'right'] }],
  [['F3', 'C5'], 0.5, [3, 5], 'hoy', { velocity: 0.63, pedal: false }],
  ['C3', 0.5, 5, undefined, { velocity: 0.63, pedal: false }],
  // Compás 50
  [['C2', 'C4', 'A4'], 0.5, [4, 1, 5], 'u-', { velocity: 0.7, pedal: true }],
  ['G2', 0.5, 1, undefined, { velocity: 0.63, pedal: false }],
  [['C3', 'G4'], 0.5, [2, 2], 'na', { velocity: 0.63, pedal: false }],
  ['E3', 0.5, 1, undefined, { velocity: 0.63, pedal: false }],
  [['C3', 'C5'], 0.5, [3, 3], 'voz', { velocity: 0.63, pedal: false }],
  ['G2', 0.5, 5, undefined, { velocity: 0.63, pedal: false }],
  // Compás 51
  [['D2', 'D4', 'G4'], 0.5, [4, 1, 3], 'en', { velocity: 0.7, pedal: true }],
  ['A2', 0.5, 1, undefined, { velocity: 0.63, pedal: false }],
  [['D3', 'F4'], 0.5, [2, 2], 'tu', { velocity: 0.63, pedal: false }],
  ['F3', 0.5, 1, undefined, { velocity: 0.63, pedal: false }],
  [['D3', 'D4'], 0.5, [3, 2], 'ser', { velocity: 0.63, pedal: false }],
  ['A2', 0.5, 5, undefined, { velocity: 0.63, pedal: false }],
  // Compás 52
  [['A1', 'A3', 'C4'], 0.5, [4, 1, 2], 'hoy', { velocity: 0.7, pedal: true }],
  ['E2', 0.5, 1, undefined, { velocity: 0.63, pedal: false }],
  ['A2', 0.5, 2, undefined, { velocity: 0.63, pedal: false }],
  ['C3', 0.5, 1, undefined, { velocity: 0.63, pedal: false }],
  [['A2', 'D4'], 0.5, [3, 2], 'sue-', { velocity: 0.63, pedal: false }],
  [['E2', 'E4'], 0.5, [5, 3], 'ña', { velocity: 0.63, pedal: false }],
  // Compás 53
  [['Bb1', 'D4', 'F4'], 0.5, [4, 1, 2], 'con', { velocity: 0.7, pedal: true }],
  ['F2', 0.5, 1, undefined, { velocity: 0.63, pedal: false }],
  [['Bb2', 'F4'], 0.5, [2, 2], 'u-', { velocity: 0.63, pedal: false }],
  ['D3', 0.5, 1, undefined, { velocity: 0.63, pedal: false }],
  [['Bb2', 'G4'], 0.5, [3, 2], 'na', { velocity: 0.63, pedal: false }],
  ['F2', 0.5, 5, undefined, { velocity: 0.63, pedal: false }],
  // Compás 54
  [['F2', 'F4', 'A4'], 0.5, [5, 1, 2], 'luz', { velocity: 0.7, pedal: true }],
  ['C3', 0.5, 1, undefined, { velocity: 0.63, pedal: false }],
  [['F3', 'G4'], 0.5, [2, 2], 'de', { velocity: 0.63, pedal: false }],
  ['A3', 0.5, 1, undefined, { velocity: 0.63, pedal: false, hands: ['left'] }],
  [['F3', 'F4'], 0.5, [3, 2], 'paz', { velocity: 0.63, pedal: false }],
  ['C3', 0.5, 5, undefined, { velocity: 0.63, pedal: false }],
  // Compás 55
  [['G2', 'Bb3', 'G4'], 0.5, [4, 1, 5], 'que', { velocity: 0.7, pedal: true }],
  ['D3', 0.5, 1, undefined, { velocity: 0.63, pedal: false }],
  [['G3', 'A4'], 0.5, [2, 2], 'te', { velocity: 0.63, pedal: false }],
  ['Bb3', 0.5, 1, undefined, { velocity: 0.63, pedal: false, hands: ['left'] }],
  [['G3', 'Bb4'], 0.5, [3, 2], 'da', { velocity: 0.63, pedal: false }],
  ['D3', 0.5, 5, undefined, { velocity: 0.63, pedal: false }],
  // Compás 56
  [['C2', 'E4', 'G4'], 0.5, [4, 1, 2], 'paz', { velocity: 0.7, pedal: true }],
  ['G2', 0.5, 1, undefined, { velocity: 0.63, pedal: false }],
  ['C3', 0.5, 2, undefined, { velocity: 0.63, pedal: false }],
  ['E3', 0.5, 1, undefined, { velocity: 0.63, pedal: false }],
  [['C3', 'F4'], 0.5, [3, 2], undefined, { velocity: 0.63, pedal: false }],
  [['G2', 'G4'], 0.5, [5, 3], undefined, { velocity: 0.63, pedal: false }],
  // Compás 57
  [['F2', 'F4', 'A4'], 0.5, [3, 1, 2], 'Au-', { velocity: 0.7, pedal: true }],
  ['C3', 0.5, 1, undefined, { velocity: 0.63, pedal: false }],
  [['F3', 'G4'], 0.5, [2, 2], undefined, { velocity: 0.63, pedal: false }],
  [['A3', 'F4'], 0.5, [1, 1], undefined, { velocity: 0.63, pedal: false, hands: ['left', 'right'] }],
  [['F3', 'C5'], 0.5, [3, 5], 'que', { velocity: 0.63, pedal: false }],
  ['C3', 0.5, 5, undefined, { velocity: 0.63, pedal: false }],
  // Compás 58
  [['C2', 'C4', 'A4'], 0.5, [4, 1, 5], 'llue-', { velocity: 0.7, pedal: true }],
  ['G2', 0.5, 1, undefined, { velocity: 0.63, pedal: false }],
  [['C3', 'G4'], 0.5, [2, 2], 'va', { velocity: 0.63, pedal: false }],
  ['E3', 0.5, 1, undefined, { velocity: 0.63, pedal: false }],
  [['C3', 'C5'], 0.5, [3, 3], 'en', { velocity: 0.63, pedal: false }],
  ['G2', 0.5, 5, undefined, { velocity: 0.63, pedal: false }],
  // Compás 59
  [['D2', 'F4', 'D5'], 0.5, [4, 1, 5], 'el', { velocity: 0.7, pedal: true }],
  ['A2', 0.5, 1, undefined, { velocity: 0.63, pedal: false }],
  [['D3', 'C5'], 0.5, [2, 3], 'tren', { velocity: 0.63, pedal: false }],
  ['F3', 0.5, 1, undefined, { velocity: 0.63, pedal: false }],
  [['D3', 'A4'], 0.5, [3, 2], 'del', { velocity: 0.63, pedal: false }],
  ['A2', 0.5, 5, undefined, { velocity: 0.63, pedal: false }],
  // Compás 60
  [['A1', 'C5', 'E5'], 0.5, [4, 1, 2], 'mar', { velocity: 0.7, pedal: true }],
  ['E2', 0.5, 1, undefined, { velocity: 0.63, pedal: false }],
  ['A2', 0.5, 2, undefined, { velocity: 0.63, pedal: false }],
  ['C3', 0.5, 1, undefined, { velocity: 0.63, pedal: false }],
  [['A2', 'D5'], 0.5, [3, 3], undefined, { velocity: 0.63, pedal: false }],
  ['E2', 0.5, 5, undefined, { velocity: 0.63, pedal: false }],
  // Compás 61
  [['Bb1', 'Bb4', 'D5'], 0.5, [4, 1, 2], undefined, { velocity: 0.7, pedal: true }],
  ['F2', 0.5, 1, undefined, { velocity: 0.63, pedal: false }],
  [['Bb2', 'C5'], 0.5, [2, 3], undefined, { velocity: 0.63, pedal: false }],
  ['D3', 0.5, 1, undefined, { velocity: 0.63, pedal: false }],
  [['Bb2', 'Bb4'], 0.5, [3, 2], undefined, { velocity: 0.63, pedal: false }],
  ['F2', 0.5, 5, undefined, { velocity: 0.63, pedal: false }],
  // Compás 62
  [['F2', 'F4', 'A4'], 0.5, [5, 1, 2], undefined, { velocity: 0.7, pedal: true }],
  ['C3', 0.5, 1, undefined, { velocity: 0.63, pedal: false }],
  [['F3', 'F4'], 0.5, [2, 2], undefined, { velocity: 0.63, pedal: false }],
  ['A3', 0.5, 1, undefined, { velocity: 0.63, pedal: false, hands: ['left'] }],
  [['F3', 'A4'], 0.5, [3, 2], undefined, { velocity: 0.63, pedal: false }],
  ['C3', 0.5, 5, undefined, { velocity: 0.63, pedal: false }],
  // Compás 63
  [['G2', 'Bb3', 'G4'], 0.5, [4, 1, 5], undefined, { velocity: 0.7, pedal: true }],
  ['D3', 0.5, 1, undefined, { velocity: 0.63, pedal: false }],
  [['G3', 'A4'], 0.5, [2, 2], undefined, { velocity: 0.63, pedal: false }],
  ['Bb3', 0.5, 1, undefined, { velocity: 0.63, pedal: false, hands: ['left'] }],
  [['G3', 'G4'], 0.5, [3, 2], undefined, { velocity: 0.63, pedal: false }],
  ['D3', 0.5, 5, undefined, { velocity: 0.63, pedal: false }],
  // Compás 64
  [['F2', 'A3', 'F4'], 0.5, [4, 1, 5], undefined, { velocity: 0.7, pedal: true }],
  ['C3', 0.5, 1, undefined, { velocity: 0.63, pedal: false }],
  ['F3', 0.5, 2, undefined, { velocity: 0.63, pedal: false }],
  ['A3', 0.5, 1, undefined, { velocity: 0.63, pedal: false, hands: ['left'] }],
  [['F3', 'C5'], 0.5, [3, 3], undefined, { velocity: 0.63, pedal: false }],
  ['C3', 0.5, 5, undefined, { velocity: 0.63, pedal: false }],
  // Compás 65
  [['F2', 'F3', 'A4', 'C5'], 1, [5, 1, 1, 2], 'A-', { velocity: 0.84, pedal: true }],
  [['C3', 'F3', 'A3', 'D5'], 1, [5, 2, 1, 3], 'diós', { velocity: 0.77, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  [['C3', 'F3', 'A3', 'E5'], 1, [5, 2, 1, 4], 'hoy', { velocity: 0.77, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 66
  [['C2', 'C3', 'C5', 'F5'], 1, [5, 1, 1, 3], 'y', { velocity: 0.84, pedal: true }],
  [['G2', 'C3', 'E3', 'E5'], 1, [5, 2, 1, 2], 'bri-', { velocity: 0.77, pedal: false }],
  [['G2', 'C3', 'E3', 'D5'], 1, [5, 2, 1, 1], 'lla', { velocity: 0.77, pedal: false }],
  // Compás 67
  [['D2', 'D3', 'A4', 'C5'], 1, [5, 1, 1, 2], 'más', { velocity: 0.84, pedal: true }],
  [['A2', 'D3', 'F3'], 1, [5, 2, 1], undefined, { velocity: 0.77, pedal: false }],
  [['A2', 'D3', 'F3', 'A4'], 1, [5, 2, 1, 2], 'el', { velocity: 0.77, pedal: false }],
  // Compás 68
  [['A1', 'A2', 'A4', 'C5'], 1, [5, 1, 1, 2], 'sol', { velocity: 0.84, pedal: true }],
  [['E2', 'A2', 'C3'], 1, [5, 2, 1], undefined, { velocity: 0.77, pedal: false }],
  [['E2', 'A2', 'C3', 'G4'], 1, [5, 2, 1, 2], 'en', { velocity: 0.77, pedal: false }],
  // Compás 69
  [['Bb1', 'Bb2', 'D4', 'Bb4'], 1, [5, 1, 1, 5], 'mi', { velocity: 0.84, pedal: true }],
  [['F2', 'Bb2', 'D3', 'A4'], 1, [5, 2, 1, 4], 'co-', { velocity: 0.77, pedal: false }],
  [['F2', 'Bb2', 'D3', 'G4'], 1, [5, 2, 1, 3], 'ra-', { velocity: 0.77, pedal: false }],
  // Compás 70
  [['F2', 'F3', 'F4', 'A4'], 1, [5, 1, 1, 2], 'zón', { velocity: 0.84, pedal: true }],
  [['C3', 'F3', 'A3'], 1, [5, 2, 1], undefined, { velocity: 0.77, pedal: false, hands: ['left', 'left', 'left'] }],
  [['C3', 'F3', 'A3', 'F4'], 1, [5, 2, 1, 2], 'siem-', { velocity: 0.77, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 71
  [['G2', 'G3', 'Bb3', 'G4'], 1, [5, 1, 1, 5], 'pre', { velocity: 0.84, pedal: true }],
  [['D3', 'G3', 'Bb3', 'A4'], 1, [5, 2, 1, 2], 'jun-', { velocity: 0.77, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  [['D3', 'G3', 'Bb3', 'Bb4'], 1, [5, 2, 1, 3], 'to', { velocity: 0.77, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 72
  [['C2', 'C3', 'E4', 'C5'], 1, [5, 1, 1, 5], 'a', { velocity: 0.84, pedal: true }],
  [['G2', 'C3', 'E3'], 1, [5, 2, 1], undefined, { velocity: 0.77, pedal: false }],
  [['G2', 'C3', 'E3', 'G4'], 1, [5, 2, 1, 2], 'ti', { velocity: 0.77, pedal: false }],
  // Compás 73
  [['F2', 'F3', 'A4', 'C5'], 1, [5, 1, 1, 2], undefined, { velocity: 0.84, pedal: true }],
  [['C3', 'F3', 'A3', 'D5'], 1, [5, 2, 1, 3], undefined, { velocity: 0.77, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  [['C3', 'F3', 'A3', 'E5'], 1, [5, 2, 1, 4], undefined, { velocity: 0.77, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 74
  [['C2', 'C3', 'C5', 'F5'], 1, [5, 1, 1, 3], undefined, { velocity: 0.84, pedal: true }],
  [['G2', 'C3', 'E3', 'E5'], 1, [5, 2, 1, 2], undefined, { velocity: 0.77, pedal: false }],
  [['G2', 'C3', 'E3', 'C5'], 1, [5, 2, 1, 1], undefined, { velocity: 0.77, pedal: false }],
  // Compás 75
  [['D2', 'D3', 'F4', 'D5'], 1, [5, 1, 1, 5], undefined, { velocity: 0.84, pedal: true }],
  [['A2', 'D3', 'F3'], 1, [5, 2, 1], undefined, { velocity: 0.77, pedal: false }],
  [['A2', 'D3', 'F3', 'A4'], 1, [5, 2, 1, 2], undefined, { velocity: 0.77, pedal: false }],
  // Compás 76
  [['A1', 'A2', 'A4', 'C5'], 1, [5, 1, 1, 2], undefined, { velocity: 0.84, pedal: true }],
  [['E2', 'A2', 'C3'], 1, [5, 2, 1], undefined, { velocity: 0.77, pedal: false }],
  [['E2', 'A2', 'C3', 'A4'], 1, [5, 2, 1, 2], undefined, { velocity: 0.77, pedal: false }],
  // Compás 77
  [['Bb1', 'Bb2', 'Bb4', 'D5'], 1, [5, 1, 1, 2], undefined, { velocity: 0.84, pedal: true }],
  [['F2', 'Bb2', 'D3', 'C5'], 1, [5, 2, 1, 1], undefined, { velocity: 0.77, pedal: false }],
  [['F2', 'Bb2', 'D3', 'Bb4'], 1, [5, 2, 1, 4], undefined, { velocity: 0.77, pedal: false }],
  // Compás 78
  [['F2', 'F3', 'F4', 'A4'], 1, [5, 1, 1, 2], undefined, { velocity: 0.84, pedal: true }],
  [['C3', 'F3', 'A3', 'F4'], 1, [5, 2, 1, 1], undefined, { velocity: 0.77, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  [['C3', 'F3', 'A3', 'C5'], 1, [5, 2, 1, 5], undefined, { velocity: 0.77, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 79
  [['C2', 'C3', 'C4', 'A4'], 1, [5, 1, 1, 5], undefined, { velocity: 0.84, pedal: true }],
  [['G2', 'C3', 'E3', 'G4'], 1, [5, 2, 1, 4], undefined, { velocity: 0.77, pedal: false }],
  [['G2', 'C3', 'E3', 'E4'], 1, [5, 2, 1, 2], undefined, { velocity: 0.77, pedal: false }],
  // Compás 80
  [['F2', 'F3', 'A3', 'F4'], 1, [5, 1, 1, 5], undefined, { velocity: 0.84, pedal: true }],
  [['C3', 'F3', 'A3'], 1, [5, 2, 1], undefined, { velocity: 0.77, pedal: false, hands: ['left', 'left', 'left'] }],
  [['C3', 'F3', 'A3'], 1, [5, 2, 1], undefined, { velocity: 0.77, pedal: false, hands: ['left', 'left', 'left'] }],
  // Compás 81
  [['D2', 'D5', 'F5'], 0.5, [4, 1, 2], '🌸 Puente', { velocity: 0.74, pedal: true }],
  ['A2', 0.5, 1, undefined, { velocity: 0.67, pedal: false }],
  [['D3', 'E5'], 0.5, [2, 3], undefined, { velocity: 0.67, pedal: false }],
  ['F3', 0.5, 1, undefined, { velocity: 0.67, pedal: false }],
  [['D3', 'D5'], 0.5, [3, 3], undefined, { velocity: 0.67, pedal: false }],
  ['A2', 0.5, 5, undefined, { velocity: 0.67, pedal: false }],
  // Compás 82
  [['A1', 'C5', 'E5'], 0.5, [4, 1, 2], undefined, { velocity: 0.75, pedal: true }],
  ['E2', 0.5, 1, undefined, { velocity: 0.68, pedal: false }],
  ['A2', 0.5, 2, undefined, { velocity: 0.68, pedal: false }],
  ['C3', 0.5, 1, undefined, { velocity: 0.68, pedal: false }],
  [['A2', 'C5'], 0.5, [3, 3], undefined, { velocity: 0.68, pedal: false }],
  ['E2', 0.5, 5, undefined, { velocity: 0.68, pedal: false }],
  // Compás 83
  [['Bb1', 'Bb4', 'D5'], 0.5, [4, 1, 2], undefined, { velocity: 0.76, pedal: true }],
  ['F2', 0.5, 1, undefined, { velocity: 0.69, pedal: false }],
  [['Bb2', 'C5'], 0.5, [2, 3], undefined, { velocity: 0.69, pedal: false }],
  ['D3', 0.5, 1, undefined, { velocity: 0.69, pedal: false }],
  [['Bb2', 'Bb4'], 0.5, [3, 2], undefined, { velocity: 0.69, pedal: false }],
  ['F2', 0.5, 5, undefined, { velocity: 0.69, pedal: false }],
  // Compás 84
  [['F2', 'A4', 'C5'], 0.5, [5, 1, 2], undefined, { velocity: 0.77, pedal: true }],
  ['C3', 0.5, 1, undefined, { velocity: 0.7, pedal: false }],
  ['F3', 0.5, 2, undefined, { velocity: 0.7, pedal: false }],
  ['A3', 0.5, 1, undefined, { velocity: 0.7, pedal: false, hands: ['left'] }],
  [['F3', 'A4'], 0.5, [3, 2], undefined, { velocity: 0.7, pedal: false }],
  ['C3', 0.5, 5, undefined, { velocity: 0.7, pedal: false }],
  // Compás 85
  [['G2', 'G4', 'Bb4'], 0.5, [4, 1, 2], undefined, { velocity: 0.78, pedal: true }],
  ['D3', 0.5, 1, undefined, { velocity: 0.71, pedal: false }],
  [['G3', 'C5'], 0.5, [2, 3], undefined, { velocity: 0.71, pedal: false }],
  ['Bb3', 0.5, 1, undefined, { velocity: 0.71, pedal: false, hands: ['left'] }],
  [['G3', 'D5'], 0.5, [3, 3], undefined, { velocity: 0.71, pedal: false }],
  ['D3', 0.5, 5, undefined, { velocity: 0.71, pedal: false }],
  // Compás 86
  [['D2', 'F4', 'A4'], 0.5, [4, 1, 2], undefined, { velocity: 0.79, pedal: true }],
  ['A2', 0.5, 1, undefined, { velocity: 0.72, pedal: false }],
  ['D3', 0.5, 2, undefined, { velocity: 0.72, pedal: false }],
  ['F3', 0.5, 1, undefined, { velocity: 0.72, pedal: false }],
  [['D3', 'F4'], 0.5, [3, 2], undefined, { velocity: 0.72, pedal: false }],
  ['A2', 0.5, 5, undefined, { velocity: 0.72, pedal: false }],
  // Compás 87
  [['Bb1', 'Bb4', 'D5'], 0.5, [4, 1, 2], undefined, { velocity: 0.8, pedal: true }],
  ['F2', 0.5, 1, undefined, { velocity: 0.73, pedal: false }],
  [['Bb2', 'F5'], 0.5, [2, 3], undefined, { velocity: 0.73, pedal: false }],
  ['D3', 0.5, 1, undefined, { velocity: 0.73, pedal: false }],
  [['Bb2', 'Bb5'], 0.5, [3, 3], undefined, { velocity: 0.73, pedal: false }],
  ['F2', 0.5, 5, undefined, { velocity: 0.73, pedal: false }],
  // Compás 88
  [['C2', 'E5', 'G5'], 0.5, [4, 1, 2], undefined, { velocity: 0.81, pedal: true }],
  ['G2', 0.5, 1, undefined, { velocity: 0.74, pedal: false }],
  ['C3', 0.5, 2, undefined, { velocity: 0.74, pedal: false }],
  ['E3', 0.5, 1, undefined, { velocity: 0.74, pedal: false }],
  [['C3', 'E5'], 0.5, [3, 3], undefined, { velocity: 0.74, pedal: false }],
  ['G2', 0.5, 5, undefined, { velocity: 0.74, pedal: false }],
  // Compás 89
  [['D2', 'D5', 'F5'], 0.5, [4, 1, 2], undefined, { velocity: 0.82, pedal: true }],
  ['A2', 0.5, 1, undefined, { velocity: 0.75, pedal: false }],
  [['D3', 'G5'], 0.5, [2, 3], undefined, { velocity: 0.75, pedal: false }],
  ['F3', 0.5, 1, undefined, { velocity: 0.75, pedal: false }],
  [['D3', 'A5'], 0.5, [3, 3], undefined, { velocity: 0.75, pedal: false }],
  ['A2', 0.5, 5, undefined, { velocity: 0.75, pedal: false }],
  // Compás 90
  [['A1', 'C5', 'E5'], 0.5, [4, 1, 2], undefined, { velocity: 0.83, pedal: true }],
  ['E2', 0.5, 1, undefined, { velocity: 0.76, pedal: false }],
  ['A2', 0.5, 2, undefined, { velocity: 0.76, pedal: false }],
  ['C3', 0.5, 1, undefined, { velocity: 0.76, pedal: false }],
  [['A2', 'C5'], 0.5, [3, 3], undefined, { velocity: 0.76, pedal: false }],
  ['E2', 0.5, 5, undefined, { velocity: 0.76, pedal: false }],
  // Compás 91
  [['Bb1', 'D5', 'F5'], 0.5, [4, 1, 2], undefined, { velocity: 0.84, pedal: true }],
  ['F2', 0.5, 1, undefined, { velocity: 0.77, pedal: false }],
  [['Bb2', 'E5'], 0.5, [2, 3], undefined, { velocity: 0.77, pedal: false }],
  ['D3', 0.5, 1, undefined, { velocity: 0.77, pedal: false }],
  [['Bb2', 'D5'], 0.5, [3, 3], undefined, { velocity: 0.77, pedal: false }],
  ['F2', 0.5, 5, undefined, { velocity: 0.77, pedal: false }],
  // Compás 92
  [['F2', 'A4', 'C5'], 0.5, [5, 1, 2], undefined, { velocity: 0.85, pedal: true }],
  ['C3', 0.5, 1, undefined, { velocity: 0.78, pedal: false }],
  ['F3', 0.5, 2, undefined, { velocity: 0.78, pedal: false }],
  ['A3', 0.5, 1, undefined, { velocity: 0.78, pedal: false, hands: ['left'] }],
  [['F3', 'F5'], 0.5, [3, 3], undefined, { velocity: 0.78, pedal: false }],
  ['C3', 0.5, 5, undefined, { velocity: 0.78, pedal: false }],
  // Compás 93
  [['G2', 'Bb4', 'G5'], 0.5, [4, 1, 5], undefined, { velocity: 0.86, pedal: true }],
  ['D3', 0.5, 1, undefined, { velocity: 0.79, pedal: false }],
  [['G3', 'F5'], 0.5, [2, 3], undefined, { velocity: 0.79, pedal: false }],
  ['Bb3', 0.5, 1, undefined, { velocity: 0.79, pedal: false, hands: ['left'] }],
  [['G3', 'D5'], 0.5, [3, 3], undefined, { velocity: 0.79, pedal: false }],
  ['D3', 0.5, 5, undefined, { velocity: 0.79, pedal: false }],
  // Compás 94
  [['Bb1', 'Bb4', 'D5'], 0.5, [4, 1, 2], undefined, { velocity: 0.87, pedal: true }],
  ['F2', 0.5, 1, undefined, { velocity: 0.8, pedal: false }],
  [['Bb2', 'F5'], 0.5, [2, 3], undefined, { velocity: 0.8, pedal: false }],
  ['D3', 0.5, 1, undefined, { velocity: 0.8, pedal: false }],
  [['Bb2', 'G5'], 0.5, [3, 3], undefined, { velocity: 0.8, pedal: false }],
  ['F2', 0.5, 5, undefined, { velocity: 0.8, pedal: false }],
  // Compás 95
  [['C2', 'C5', 'A5'], 0.5, [4, 1, 5], undefined, { velocity: 0.88, pedal: true }],
  ['G2', 0.5, 1, undefined, { velocity: 0.81, pedal: false }],
  [['C3', 'G5'], 0.5, [2, 3], undefined, { velocity: 0.81, pedal: false }],
  ['E3', 0.5, 1, undefined, { velocity: 0.81, pedal: false }],
  [['C3', 'E5'], 0.5, [3, 3], undefined, { velocity: 0.81, pedal: false }],
  ['G2', 0.5, 5, undefined, { velocity: 0.81, pedal: false }],
  // Compás 96
  [['C2', 'E5', 'G5'], 0.5, [4, 1, 2], undefined, { velocity: 0.89, pedal: true }],
  ['G2', 0.5, 1, undefined, { velocity: 0.82, pedal: false }],
  ['C3', 0.5, 2, undefined, { velocity: 0.82, pedal: false }],
  ['E3', 0.5, 1, undefined, { velocity: 0.82, pedal: false }],
  [['C3', 'E5'], 0.5, [3, 3], undefined, { velocity: 0.82, pedal: false }],
  ['G2', 0.5, 5, undefined, { velocity: 0.82, pedal: false }],
  // Compás 97
  [['F2', 'F3', 'C5', 'C6'], 1, [5, 1, 1, 5], 'A-', { velocity: 0.9, pedal: true }],
  [['C3', 'F3', 'A3', 'D6'], 1, [5, 2, 1, 2], 'diós', { velocity: 0.83, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  [['C3', 'F3', 'A3', 'E6'], 1, [5, 2, 1, 3], 'hoy', { velocity: 0.83, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 98
  [['C2', 'C3', 'F5', 'F6'], 1, [5, 1, 1, 5], 'y', { velocity: 0.9, pedal: true }],
  [['G2', 'C3', 'E3', 'E6'], 1, [5, 2, 1, 4], 'bri-', { velocity: 0.83, pedal: false }],
  [['G2', 'C3', 'E3', 'D6'], 1, [5, 2, 1, 3], 'lla', { velocity: 0.83, pedal: false }],
  // Compás 99
  [['D2', 'D3', 'C5', 'C6'], 1, [5, 1, 1, 5], 'más', { velocity: 0.9, pedal: true }],
  [['A2', 'D3', 'F3'], 1, [5, 2, 1], undefined, { velocity: 0.83, pedal: false }],
  [['A2', 'D3', 'F3', 'A5'], 1, [5, 2, 1, 3], 'el', { velocity: 0.83, pedal: false }],
  // Compás 100
  [['A1', 'A2', 'C5', 'C6'], 1, [5, 1, 1, 5], 'sol', { velocity: 0.9, pedal: true }],
  [['E2', 'A2', 'C3'], 1, [5, 2, 1], undefined, { velocity: 0.83, pedal: false }],
  [['E2', 'A2', 'C3', 'G5'], 1, [5, 2, 1, 3], 'en', { velocity: 0.83, pedal: false }],
  // Compás 101
  [['Bb1', 'Bb2', 'Bb4', 'Bb5'], 1, [5, 1, 1, 5], 'mi', { velocity: 0.9, pedal: true }],
  [['F2', 'Bb2', 'D3', 'A5'], 1, [5, 2, 1, 4], 'co-', { velocity: 0.83, pedal: false }],
  [['F2', 'Bb2', 'D3', 'G5'], 1, [5, 2, 1, 3], 'ra-', { velocity: 0.83, pedal: false }],
  // Compás 102
  [['F2', 'F3', 'A4', 'A5'], 1, [5, 1, 1, 5], 'zón', { velocity: 0.9, pedal: true }],
  [['C3', 'F3', 'A3'], 1, [5, 2, 1], undefined, { velocity: 0.83, pedal: false, hands: ['left', 'left', 'left'] }],
  [['C3', 'F3', 'A3', 'F5'], 1, [5, 2, 1, 3], 'siem-', { velocity: 0.83, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 103
  [['G2', 'G3', 'G4', 'G5'], 1, [5, 1, 1, 5], 'pre', { velocity: 0.9, pedal: true }],
  [['D3', 'G3', 'Bb3', 'A5'], 1, [5, 2, 1, 2], 'jun-', { velocity: 0.83, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  [['D3', 'G3', 'Bb3', 'Bb5'], 1, [5, 2, 1, 3], 'to', { velocity: 0.83, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 104
  [['C2', 'C3', 'C5', 'C6'], 1, [5, 1, 1, 5], 'a', { velocity: 0.9, pedal: true }],
  [['G2', 'C3', 'E3'], 1, [5, 2, 1], undefined, { velocity: 0.83, pedal: false }],
  [['G2', 'C3', 'E3', 'G5'], 1, [5, 2, 1, 3], 'ti', { velocity: 0.83, pedal: false }],
  // Compás 105
  [['F2', 'F3', 'C5', 'C6'], 1, [5, 1, 1, 5], undefined, { velocity: 0.9, pedal: true }],
  [['C3', 'F3', 'A3', 'D6'], 1, [5, 2, 1, 2], undefined, { velocity: 0.83, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  [['C3', 'F3', 'A3', 'E6'], 1, [5, 2, 1, 3], undefined, { velocity: 0.83, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 106
  [['C2', 'C3', 'F5', 'F6'], 1, [5, 1, 1, 5], undefined, { velocity: 0.9, pedal: true }],
  [['G2', 'C3', 'E3', 'E6'], 1, [5, 2, 1, 4], undefined, { velocity: 0.83, pedal: false }],
  [['G2', 'C3', 'E3', 'C6'], 1, [5, 2, 1, 2], undefined, { velocity: 0.83, pedal: false }],
  // Compás 107
  [['D2', 'D3', 'D5', 'D6'], 1, [5, 1, 1, 5], undefined, { velocity: 0.9, pedal: true }],
  [['A2', 'D3', 'F3'], 1, [5, 2, 1], undefined, { velocity: 0.83, pedal: false }],
  [['A2', 'D3', 'F3', 'A5'], 1, [5, 2, 1, 3], undefined, { velocity: 0.83, pedal: false }],
  // Compás 108
  [['A1', 'A2', 'C5', 'C6'], 1, [5, 1, 1, 5], undefined, { velocity: 0.9, pedal: true }],
  [['E2', 'A2', 'C3'], 1, [5, 2, 1], undefined, { velocity: 0.83, pedal: false }],
  [['E2', 'A2', 'C3', 'A5'], 1, [5, 2, 1, 3], undefined, { velocity: 0.83, pedal: false }],
  // Compás 109
  [['Bb1', 'Bb2', 'D5', 'D6'], 1, [5, 1, 1, 5], undefined, { velocity: 0.9, pedal: true }],
  [['F2', 'Bb2', 'D3', 'C6'], 1, [5, 2, 1, 4], undefined, { velocity: 0.83, pedal: false }],
  [['F2', 'Bb2', 'D3', 'Bb5'], 1, [5, 2, 1, 3], undefined, { velocity: 0.83, pedal: false }],
  // Compás 110
  [['F2', 'F3', 'A4', 'A5'], 1, [5, 1, 1, 5], undefined, { velocity: 0.9, pedal: true }],
  [['C3', 'F3', 'A3', 'F5'], 1, [5, 2, 1, 3], undefined, { velocity: 0.83, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  [['C3', 'F3', 'A3', 'C6'], 1, [5, 2, 1, 4], undefined, { velocity: 0.83, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 111
  [['C2', 'C3', 'A4', 'A5'], 1, [5, 1, 1, 5], undefined, { velocity: 0.9, pedal: true }],
  [['G2', 'C3', 'E3', 'G5'], 1, [5, 2, 1, 4], undefined, { velocity: 0.83, pedal: false }],
  [['G2', 'C3', 'E3', 'E5'], 1, [5, 2, 1, 2], undefined, { velocity: 0.83, pedal: false }],
  // Compás 112
  [['F2', 'F3', 'F4', 'F5'], 1, [5, 1, 1, 5], undefined, { velocity: 0.9, pedal: true }],
  [['C3', 'F3', 'A3'], 1, [5, 2, 1], undefined, { velocity: 0.83, pedal: false, hands: ['left', 'left', 'left'] }],
  [['C3', 'F3', 'A3'], 1, [5, 2, 1], undefined, { velocity: 0.83, pedal: false, hands: ['left', 'left', 'left'] }],
  // Compás 113 (Outro)
  [['F2', 'F6'], 0.5, [4, 3], '🎶 Outro', { velocity: 0.64, pedal: true }],
  ['C3', 0.5, 1, undefined, { velocity: 0.57, pedal: false }],
  [['F3', 'C6'], 0.5, [2, 3], undefined, { velocity: 0.57, pedal: false }],
  ['A3', 0.5, 1, undefined, { velocity: 0.57, pedal: false, hands: ['left'] }],
  [['F3', 'A5'], 0.5, [3, 3], undefined, { velocity: 0.57, pedal: false }],
  ['C3', 0.5, 5, undefined, { velocity: 0.57, pedal: false }],
  // Compás 114 (Outro)
  [['C2', 'E6'], 0.5, [4, 3], undefined, { velocity: 0.61, pedal: true }],
  ['G2', 0.5, 1, undefined, { velocity: 0.54, pedal: false }],
  [['C3', 'C6'], 0.5, [2, 3], undefined, { velocity: 0.54, pedal: false }],
  ['E3', 0.5, 1, undefined, { velocity: 0.54, pedal: false }],
  [['C3', 'G5'], 0.5, [3, 3], undefined, { velocity: 0.54, pedal: false }],
  ['G2', 0.5, 5, undefined, { velocity: 0.54, pedal: false }],
  // Compás 115 (Outro)
  [['D2', 'D6'], 0.5, [4, 3], undefined, { velocity: 0.57, pedal: true }],
  ['A2', 0.5, 1, undefined, { velocity: 0.5, pedal: false }],
  [['D3', 'A5'], 0.5, [2, 3], undefined, { velocity: 0.5, pedal: false }],
  ['F3', 0.5, 1, undefined, { velocity: 0.5, pedal: false }],
  [['D3', 'F5'], 0.5, [3, 3], undefined, { velocity: 0.5, pedal: false }],
  ['A2', 0.5, 5, undefined, { velocity: 0.5, pedal: false }],
  // Compás 116 (Outro)
  [['A1', 'C6'], 0.5, [4, 3], undefined, { velocity: 0.54, pedal: true }],
  ['E2', 0.5, 1, undefined, { velocity: 0.47, pedal: false }],
  [['A2', 'A5'], 0.5, [2, 3], undefined, { velocity: 0.47, pedal: false }],
  ['C3', 0.5, 1, undefined, { velocity: 0.47, pedal: false }],
  [['A2', 'E5'], 0.5, [3, 3], undefined, { velocity: 0.47, pedal: false }],
  ['E2', 0.5, 5, undefined, { velocity: 0.47, pedal: false }],
  // Compás 117 (Outro)
  [['Bb1', 'Bb5'], 0.5, [4, 3], undefined, { velocity: 0.5, pedal: true }],
  ['F2', 0.5, 1, undefined, { velocity: 0.43, pedal: false }],
  [['Bb2', 'F5'], 0.5, [2, 3], undefined, { velocity: 0.43, pedal: false }],
  ['D3', 0.5, 1, undefined, { velocity: 0.43, pedal: false }],
  [['Bb2', 'D5'], 0.5, [3, 3], undefined, { velocity: 0.43, pedal: false }],
  ['F2', 0.5, 5, undefined, { velocity: 0.43, pedal: false }],
  // Compás 118 (Outro)
  [['F2', 'A5'], 0.5, [5, 3], undefined, { velocity: 0.46, pedal: true }],
  ['C3', 0.5, 1, undefined, { velocity: 0.4, pedal: false }],
  ['F3', 0.5, 2, undefined, { velocity: 0.4, pedal: false }],
  ['A3', 0.5, 1, undefined, { velocity: 0.4, pedal: false, hands: ['left'] }],
  [['F3', 'F5'], 0.5, [3, 3], undefined, { velocity: 0.4, pedal: false }],
  ['C3', 0.5, 5, undefined, { velocity: 0.4, pedal: false }],
  // Compás 119 (Outro)
  [['C2', 'G5'], 0.5, [4, 3], undefined, { velocity: 0.43, pedal: true }],
  ['G2', 0.5, 1, undefined, { velocity: 0.36, pedal: false }],
  [['C3', 'E5'], 0.5, [2, 3], undefined, { velocity: 0.36, pedal: false }],
  ['E3', 0.5, 1, undefined, { velocity: 0.36, pedal: false }],
  ['C3', 0.5, 3, undefined, { velocity: 0.36, pedal: false }],
  ['G2', 0.5, 5, undefined, { velocity: 0.36, pedal: false }],
  // Compás 120 (Outro)
  [['F2', 'C3', 'A4', 'C5', 'F5'], 3, [5, 2, 1, 2, 5], '🐉', { velocity: 0.4, pedal: true }],
];
