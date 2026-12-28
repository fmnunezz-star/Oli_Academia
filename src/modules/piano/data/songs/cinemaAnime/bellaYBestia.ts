import type { SongStepInput } from '../../songbookHelper';

/**
 * La Bella y la Bestia (Beauty and the Beast) — Alan Menken
 * Versión COMPLETA en vals romántico (108 compases en 3/4, D Mayor -> Eb -> F Mayor)
 * Estructura: Intro caja de música → Estrofa 1 → Estrofa 2 → Estribillo →
 * Interludio & Modulación → Estrofa Final en Fa Mayor → Estribillo Final → Outro.
 */

export const BELLA_Y_BESTIA_EASY_BPM = 96;
export const BELLA_Y_BESTIA_MEDIUM_BPM = 108;
export const BELLA_Y_BESTIA_HARD_BPM = 112;

export const BELLA_Y_BESTIA_EASY_ITEMS: SongStepInput[] = [
  // Compás 1 (Intro)
  ['D4', 1, 2, '🌹 Intro', { velocity: 0.48 }],
  ['F#4', 1, 4, undefined, { velocity: 0.45 }],
  ['A4', 1, 5, undefined, { velocity: 0.45 }],
  // Compás 2 (Intro)
  ['C#5', 1, 1, undefined, { velocity: 0.5 }],
  ['B4', 2, 4, undefined, { velocity: 0.46 }],
  // Compás 3 (Intro)
  ['D4', 1, 1, undefined, { velocity: 0.52 }],
  ['F#4', 1, 3, undefined, { velocity: 0.47 }],
  ['A4', 1, 5, undefined, { velocity: 0.47 }],
  // Compás 4 (Intro)
  ['B4', 1, 2, undefined, { velocity: 0.53 }],
  ['A4', 2, 1, undefined, { velocity: 0.49 }],
  // Compás 5 (Intro)
  ['F#4', 1, 5, undefined, { velocity: 0.55 }],
  ['A4', 1, 1, undefined, { velocity: 0.51 }],
  ['D5', 1, 5, undefined, { velocity: 0.51 }],
  // Compás 6 (Intro)
  ['B4', 2, 3, undefined, { velocity: 0.56 }],
  ['G4', 1, 1, undefined, { velocity: 0.52 }],
  // Compás 7 (Intro)
  ['F#4', 1, 4, undefined, { velocity: 0.58 }],
  ['E4', 1, 3, undefined, { velocity: 0.54 }],
  ['D4', 1, 2, undefined, { velocity: 0.54 }],
  // Compás 8 (Intro)
  ['E4', 3, 3, undefined, { velocity: 0.59 }],
  // Compás 9
  ['D4', 1, 2, 'Fá-', { velocity: 0.53 }],
  ['F#4', 1, 4, 'bu-', { velocity: 0.49 }],
  ['A4', 1, 5, 'la', { velocity: 0.49 }],
  // Compás 10
  ['C#5', 1, 1, 'an-', { velocity: 0.53 }],
  ['B4', 2, 4, 'ces-tral', { velocity: 0.49 }],
  // Compás 11
  ['D4', 1, 1, 'sue-', { velocity: 0.53 }],
  ['F#4', 1, 3, 'ño', { velocity: 0.49 }],
  ['A4', 1, 5, 'he-', { velocity: 0.49 }],
  // Compás 12
  ['B4', 1, 2, 'cho', { velocity: 0.53 }],
  ['A4', 2, 1, 're-al', { velocity: 0.49 }],
  // Compás 13
  ['D4', 1, 5, 'dos', { velocity: 0.53 }],
  ['F#4', 1, 1, 'que', { velocity: 0.49 }],
  ['A4', 1, 3, 'sin', { velocity: 0.49 }],
  // Compás 14
  ['C#5', 1, 5, 'bus-', { velocity: 0.53 }],
  ['B4', 2, 4, 'car', { velocity: 0.49 }],
  // Compás 15
  ['B4', 1, 4, 'cam-', { velocity: 0.53 }],
  ['C#5', 1, 5, 'bian', { velocity: 0.49 }],
  ['D5', 1, 2, 'al', { velocity: 0.49 }],
  // Compás 16
  ['C#5', 1, 1, 'fin', { velocity: 0.53 }],
  ['A4', 2, 5, 'ya', { velocity: 0.49 }],
  // Compás 17
  ['D4', 1, 1, 'cie-', { velocity: 0.53 }],
  ['F#4', 1, 3, 'lo y', { velocity: 0.49 }],
  ['A4', 1, 5, 'co-', { velocity: 0.49 }],
  // Compás 18
  ['C#5', 1, 1, 'ra-', { velocity: 0.53 }],
  ['B4', 2, 4, 'zón', { velocity: 0.49 }],
  // Compás 19
  ['F#4', 1, 1, 'dul-', { velocity: 0.53 }],
  ['G4', 1, 2, 'ce', { velocity: 0.49 }],
  ['A4', 1, 3, 'con-', { velocity: 0.49 }],
  // Compás 20
  ['B4', 1, 4, 'fu-', { velocity: 0.53 }],
  ['A4', 2, 3, 'sión', { velocity: 0.49 }],
  // Compás 21
  ['G4', 1, 2, 'sin', { velocity: 0.53 }],
  ['A4', 1, 3, 'pe-', { velocity: 0.49 }],
  ['B4', 1, 4, 'dir', { velocity: 0.49 }],
  // Compás 22
  ['A4', 1, 3, 'per-', { velocity: 0.53 }],
  ['G4', 2, 2, 'dón', { velocity: 0.49 }],
  // Compás 23
  ['F#4', 1, 1, 'Be-', { velocity: 0.53 }],
  ['E4', 1, 4, 'lla y', { velocity: 0.49 }],
  ['D4', 1, 3, 'la', { velocity: 0.49 }],
  // Compás 24
  ['E4', 1, 4, 'Bes-', { velocity: 0.53 }],
  ['D4', 2, 3, 'tia', { velocity: 0.49 }],
  // Compás 25
  ['D4', 1, 3, 'Fá-', { velocity: 0.59 }],
  ['F#4', 1, 5, 'bu-', { velocity: 0.55 }],
  ['A4', 1, 1, 'la', { velocity: 0.55 }],
  // Compás 26
  ['C#5', 1, 3, 'an-', { velocity: 0.59 }],
  ['B4', 2, 2, 'ces-tral', { velocity: 0.55 }],
  // Compás 27
  ['D4', 1, 1, 'sue-', { velocity: 0.59 }],
  ['F#4', 1, 3, 'ño', { velocity: 0.55 }],
  ['A4', 1, 5, 'he-', { velocity: 0.55 }],
  // Compás 28
  ['B4', 1, 2, 'cho', { velocity: 0.59 }],
  ['A4', 2, 1, 're-al', { velocity: 0.55 }],
  // Compás 29
  ['D4', 1, 5, 'dos', { velocity: 0.59 }],
  ['F#4', 1, 1, 'que', { velocity: 0.55 }],
  ['A4', 1, 3, 'sin', { velocity: 0.55 }],
  // Compás 30
  ['C#5', 1, 5, 'bus-', { velocity: 0.59 }],
  ['B4', 2, 4, 'car', { velocity: 0.55 }],
  // Compás 31
  ['B4', 1, 4, 'cam-', { velocity: 0.59 }],
  ['C#5', 1, 5, 'bian', { velocity: 0.55 }],
  ['D5', 1, 2, 'al', { velocity: 0.55 }],
  // Compás 32
  ['C#5', 1, 1, 'fin', { velocity: 0.59 }],
  ['A4', 2, 5, 'ya', { velocity: 0.55 }],
  // Compás 33
  ['D4', 1, 1, 'cie-', { velocity: 0.59 }],
  ['F#4', 1, 3, 'lo y', { velocity: 0.55 }],
  ['A4', 1, 5, 'co-', { velocity: 0.55 }],
  // Compás 34
  ['C#5', 1, 1, 'ra-', { velocity: 0.59 }],
  ['B4', 2, 4, 'zón', { velocity: 0.55 }],
  // Compás 35
  ['F#4', 1, 1, 'dul-', { velocity: 0.59 }],
  ['G4', 1, 2, 'ce', { velocity: 0.55 }],
  ['A4', 1, 3, 'con-', { velocity: 0.55 }],
  // Compás 36
  ['B4', 1, 4, 'fu-', { velocity: 0.59 }],
  ['A4', 2, 3, 'sión', { velocity: 0.55 }],
  // Compás 37
  ['G4', 1, 2, 'sin', { velocity: 0.59 }],
  ['A4', 1, 3, 'pe-', { velocity: 0.55 }],
  ['B4', 1, 4, 'dir', { velocity: 0.55 }],
  // Compás 38
  ['A4', 1, 3, 'per-', { velocity: 0.59 }],
  ['G4', 2, 2, 'dón', { velocity: 0.55 }],
  // Compás 39
  ['F#4', 1, 1, 'Be-', { velocity: 0.59 }],
  ['E4', 1, 4, 'lla y', { velocity: 0.55 }],
  ['D4', 1, 3, 'la', { velocity: 0.55 }],
  // Compás 40
  ['E4', 1, 4, 'Bes-', { velocity: 0.59 }],
  ['D4', 2, 3, 'tia', { velocity: 0.55 }],
  // Compás 41
  ['F#4', 1, 5, 'Cier-', { velocity: 0.63 }],
  ['G4', 1, 2, 'to', { velocity: 0.59 }],
  ['A4', 1, 3, 'es', { velocity: 0.59 }],
  // Compás 42
  ['A4', 2, 3, 'co-', { velocity: 0.63 }],
  ['F#4', 1, 1, 'mo el', { velocity: 0.59 }],
  // Compás 43
  ['B4', 1, 5, 'sol', { velocity: 0.63 }],
  ['A4', 1, 4, 'sal-', { velocity: 0.59 }],
  ['G4', 1, 3, 'drá', { velocity: 0.59 }],
  // Compás 44
  ['F#4', 3, 2, 'hoy', { velocity: 0.63 }],
  // Compás 45
  ['G4', 1, 3, 'Fá-', { velocity: 0.63 }],
  ['F#4', 1, 2, 'bu-', { velocity: 0.59 }],
  ['E4', 1, 1, 'la', { velocity: 0.59 }],
  // Compás 46
  ['A4', 2, 5, 'in-', { velocity: 0.63 }],
  ['G4', 1, 4, 'mor-', { velocity: 0.59 }],
  // Compás 47
  ['F#4', 2, 3, 'tal', { velocity: 0.63 }],
  ['D4', 1, 1, 'la', { velocity: 0.59 }],
  // Compás 48
  ['A4', 3, 5, 'voz', { velocity: 0.63 }],
  // Compás 49
  ['B4', 1, 2, 'Cuan-', { velocity: 0.63 }],
  ['A4', 1, 1, 'do', { velocity: 0.59 }],
  ['G4', 1, 4, 'es-', { velocity: 0.59 }],
  // Compás 50
  ['A4', 2, 5, 'tán', { velocity: 0.63 }],
  ['F#4', 1, 3, 'los', { velocity: 0.59 }],
  // Compás 51
  ['G4', 1, 4, 'dos', { velocity: 0.63 }],
  ['A4', 1, 5, 'sin', { velocity: 0.59 }],
  ['B4', 1, 2, 'te-', { velocity: 0.59 }],
  // Compás 52
  ['D5', 2, 4, 'mor', { velocity: 0.63 }],
  ['A4', 1, 1, 'ya', { velocity: 0.59 }],
  // Compás 53
  ['B4', 1, 2, 'el', { velocity: 0.63 }],
  ['A4', 1, 1, 'vals', { velocity: 0.59 }],
  ['G4', 1, 4, 'de', { velocity: 0.59 }],
  // Compás 54
  ['A4', 1, 5, 'su a-', { velocity: 0.63 }],
  ['G4', 1, 4, 'mor', { velocity: 0.59 }],
  ['E4', 1, 2, 'se', { velocity: 0.59 }],
  // Compás 55
  ['F#4', 1, 3, 'lle-', { velocity: 0.63 }],
  ['E4', 1, 2, 'va', { velocity: 0.59 }],
  ['D4', 1, 1, 'el', { velocity: 0.59 }],
  // Compás 56
  ['D4', 3, 1, 'bien', { velocity: 0.63 }],
  // Compás 57
  ['F#4', 1, 3, '🎹 Interludio', { velocity: 0.61 }],
  ['A4', 1, 5, undefined, { velocity: 0.57 }],
  ['D5', 1, 1, undefined, { velocity: 0.57 }],
  // Compás 58
  ['B4', 1, 5, undefined, { velocity: 0.62 }],
  ['D5', 1, 1, undefined, { velocity: 0.58 }],
  ['G4', 1, 5, undefined, { velocity: 0.58 }],
  // Compás 59
  ['F#4', 1, 4, undefined, { velocity: 0.63 }],
  ['D4', 1, 2, undefined, { velocity: 0.59 }],
  ['B3', 1, 1, undefined, { velocity: 0.59 }],
  // Compás 60
  ['C#4', 1, 2, undefined, { velocity: 0.64 }],
  ['E4', 1, 4, undefined, { velocity: 0.6 }],
  ['A4', 1, 5, undefined, { velocity: 0.6 }],
  // Compás 61
  ['G4', 1, 4, '🌅 Modulación', { velocity: 0.65 }],
  ['Bb4', 1, 5, undefined, { velocity: 0.61 }],
  ['Eb5', 1, 1, undefined, { velocity: 0.61 }],
  // Compás 62
  ['D5', 2, 4, undefined, { velocity: 0.66 }],
  ['Bb4', 1, 2, undefined, { velocity: 0.62 }],
  // Compás 63
  ['G4', 1, 1, undefined, { velocity: 0.67 }],
  ['Bb4', 1, 3, undefined, { velocity: 0.63 }],
  ['C5', 1, 4, undefined, { velocity: 0.63 }],
  // Compás 64
  ['D5', 2, 5, undefined, { velocity: 0.68 }],
  ['F4', 1, 1, undefined, { velocity: 0.64 }],
  // Compás 65
  ['Eb4', 1, 4, undefined, { velocity: 0.69 }],
  ['G4', 1, 5, undefined, { velocity: 0.65 }],
  ['Bb4', 1, 1, undefined, { velocity: 0.65 }],
  // Compás 66
  ['F4', 1, 5, undefined, { velocity: 0.7 }],
  ['Bb4', 1, 1, undefined, { velocity: 0.66 }],
  ['D5', 1, 3, undefined, { velocity: 0.66 }],
  // Compás 67
  ['Bb4', 1, 1, undefined, { velocity: 0.71 }],
  ['D5', 1, 3, undefined, { velocity: 0.67 }],
  ['G5', 1, 4, undefined, { velocity: 0.67 }],
  // Compás 68
  ['E5', 2, 2, undefined, { velocity: 0.72 }],
  ['C5', 1, 1, undefined, { velocity: 0.68 }],
  // Compás 69
  ['F4', 1, 5, undefined, { velocity: 0.73 }],
  ['A4', 1, 1, undefined, { velocity: 0.69 }],
  ['C5', 1, 3, undefined, { velocity: 0.69 }],
  // Compás 70
  ['D5', 1, 4, undefined, { velocity: 0.74 }],
  ['Bb4', 1, 2, undefined, { velocity: 0.7 }],
  ['F4', 1, 1, undefined, { velocity: 0.7 }],
  // Compás 71
  ['G4', 1, 2, undefined, { velocity: 0.75 }],
  ['A4', 1, 3, undefined, { velocity: 0.71 }],
  ['Bb4', 1, 4, undefined, { velocity: 0.71 }],
  // Compás 72
  ['C5', 2, 5, undefined, { velocity: 0.76 }],
  ['G4', 1, 1, undefined, { velocity: 0.72 }],
  // Compás 73
  ['F4', 1, 4, 'Fá-', { velocity: 0.69 }],
  ['A4', 1, 5, 'bu-', { velocity: 0.65 }],
  ['C5', 1, 1, 'la', { velocity: 0.65 }],
  // Compás 74
  ['E5', 1, 3, 'an-', { velocity: 0.69 }],
  ['D5', 2, 2, 'ces-tral', { velocity: 0.65 }],
  // Compás 75
  ['F4', 1, 1, 'sue-', { velocity: 0.69 }],
  ['A4', 1, 3, 'ño', { velocity: 0.65 }],
  ['C5', 1, 5, 'he-', { velocity: 0.65 }],
  // Compás 76
  ['D5', 1, 2, 'cho', { velocity: 0.69 }],
  ['C5', 2, 1, 're-al', { velocity: 0.65 }],
  // Compás 77
  ['F4', 1, 5, 'dos', { velocity: 0.69 }],
  ['A4', 1, 1, 'que', { velocity: 0.65 }],
  ['C5', 1, 3, 'sin', { velocity: 0.65 }],
  // Compás 78
  ['E5', 1, 5, 'bus-', { velocity: 0.69 }],
  ['D5', 2, 4, 'car', { velocity: 0.65 }],
  // Compás 79
  ['D5', 1, 4, 'cam-', { velocity: 0.69 }],
  ['E5', 1, 5, 'bian', { velocity: 0.65 }],
  ['F5', 1, 2, 'al', { velocity: 0.65 }],
  // Compás 80
  ['E5', 1, 1, 'fin', { velocity: 0.69 }],
  ['C5', 2, 5, 'ya', { velocity: 0.65 }],
  // Compás 81
  ['F4', 1, 1, 'cie-', { velocity: 0.69 }],
  ['A4', 1, 3, 'lo y', { velocity: 0.65 }],
  ['C5', 1, 5, 'co-', { velocity: 0.65 }],
  // Compás 82
  ['E5', 1, 1, 'ra-', { velocity: 0.69 }],
  ['D5', 2, 4, 'zón', { velocity: 0.65 }],
  // Compás 83
  ['A4', 1, 1, 'dul-', { velocity: 0.69 }],
  ['Bb4', 1, 2, 'ce', { velocity: 0.65 }],
  ['C5', 1, 3, 'con-', { velocity: 0.65 }],
  // Compás 84
  ['D5', 1, 4, 'fu-', { velocity: 0.69 }],
  ['C5', 2, 3, 'sión', { velocity: 0.65 }],
  // Compás 85
  ['Bb4', 1, 2, 'sin', { velocity: 0.69 }],
  ['C5', 1, 3, 'pe-', { velocity: 0.65 }],
  ['D5', 1, 4, 'dir', { velocity: 0.65 }],
  // Compás 86
  ['C5', 1, 3, 'per-', { velocity: 0.69 }],
  ['Bb4', 2, 2, 'dón', { velocity: 0.65 }],
  // Compás 87
  ['A4', 1, 1, 'Be-', { velocity: 0.69 }],
  ['G4', 1, 4, 'lla y', { velocity: 0.65 }],
  ['F4', 1, 3, 'la', { velocity: 0.65 }],
  // Compás 88
  ['G4', 1, 4, 'Bes-', { velocity: 0.69 }],
  ['F4', 2, 3, 'tia', { velocity: 0.65 }],
  // Compás 89
  ['A4', 1, 5, 'Cier-', { velocity: 0.71 }],
  ['Bb4', 1, 2, 'to', { velocity: 0.67 }],
  ['C5', 1, 3, 'es', { velocity: 0.67 }],
  // Compás 90
  ['C5', 2, 3, 'co-', { velocity: 0.71 }],
  ['A4', 1, 1, 'mo el', { velocity: 0.67 }],
  // Compás 91
  ['D5', 1, 5, 'sol', { velocity: 0.71 }],
  ['C5', 1, 4, 'sal-', { velocity: 0.67 }],
  ['Bb4', 1, 3, 'drá', { velocity: 0.67 }],
  // Compás 92
  ['A4', 3, 2, 'hoy', { velocity: 0.71 }],
  // Compás 93
  ['Bb4', 1, 3, 'Fá-', { velocity: 0.71 }],
  ['A4', 1, 2, 'bu-', { velocity: 0.67 }],
  ['G4', 1, 1, 'la', { velocity: 0.67 }],
  // Compás 94
  ['C5', 2, 5, 'in-', { velocity: 0.71 }],
  ['Bb4', 1, 4, 'mor-', { velocity: 0.67 }],
  // Compás 95
  ['A4', 2, 3, 'tal', { velocity: 0.71 }],
  ['F4', 1, 1, 'en', { velocity: 0.67 }],
  // Compás 96
  ['D5', 2, 5, 'el', { velocity: 0.71 }],
  ['A4', 1, 1, 'sa-', { velocity: 0.67 }],
  // Compás 97
  ['Bb4', 1, 2, 'lón', { velocity: 0.71 }],
  ['C5', 1, 3, 'dor-', { velocity: 0.67 }],
  ['D5', 1, 4, 'a-', { velocity: 0.67 }],
  // Compás 98
  ['C5', 2, 3, 'do', { velocity: 0.71 }],
  ['A4', 1, 1, 'la', { velocity: 0.67 }],
  // Compás 99
  ['G4', 1, 4, 'Be-', { velocity: 0.71 }],
  ['A4', 1, 5, 'lla', { velocity: 0.67 }],
  ['Bb4', 1, 2, 'y', { velocity: 0.67 }],
  // Compás 100
  ['G4', 1, 1, 'Bes-', { velocity: 0.71 }],
  ['E4', 2, 5, 'tia', { velocity: 0.67 }],
  // Compás 101 (Outro)
  ['D5', 1, 1, '🌹 Outro', { velocity: 0.65 }],
  ['C5', 1, 4, undefined, { velocity: 0.61 }],
  ['Bb4', 1, 3, undefined, { velocity: 0.61 }],
  // Compás 102 (Outro)
  ['A4', 2, 2, undefined, { velocity: 0.6 }],
  ['F4', 1, 1, undefined, { velocity: 0.56 }],
  // Compás 103 (Outro)
  ['Bb4', 1, 5, undefined, { velocity: 0.55 }],
  ['A4', 1, 4, undefined, { velocity: 0.51 }],
  ['G4', 1, 3, undefined, { velocity: 0.51 }],
  // Compás 104 (Outro)
  ['G4', 2, 3, undefined, { velocity: 0.5 }],
  ['E4', 1, 1, undefined, { velocity: 0.46 }],
  // Compás 105 (Outro)
  ['F4', 1, 2, undefined, { velocity: 0.45 }],
  ['A4', 1, 4, undefined, { velocity: 0.41 }],
  ['C5', 1, 5, undefined, { velocity: 0.41 }],
  // Compás 106 (Outro)
  ['D5', 1, 2, undefined, { velocity: 0.4 }],
  ['C5', 1, 1, undefined, { velocity: 0.36 }],
  ['Bb4', 1, 4, undefined, { velocity: 0.36 }],
  // Compás 107 (Outro)
  ['A4', 1, 3, undefined, { velocity: 0.35 }],
  ['G4', 2, 2, undefined, { velocity: 0.31 }],
  // Compás 108 (Outro)
  ['F4', 3, 1, '🌹', { velocity: 0.3, pedal: true }],
];

export const BELLA_Y_BESTIA_MEDIUM_ITEMS: SongStepInput[] = [
  // Compás 1 (Intro)
  [['D3', 'D4'], 1, [3, 2], '🌹 Intro', { velocity: 0.56, pedal: true }],
  [['A3', 'F#4'], 1, [1, 4], undefined, { velocity: 0.48, pedal: false, hands: ['left', 'right'] }],
  [['D4', 'A4'], 1, [2, 5], undefined, { velocity: 0.48, pedal: false, hands: ['left', 'right'] }],
  // Compás 2 (Intro)
  [['G3', 'C#5'], 1, [5, 1], undefined, { velocity: 0.57, pedal: true }],
  [['D4', 'B4'], 1, [1, 4], undefined, { velocity: 0.5, pedal: false, hands: ['left', 'right'] }],
  ['D4', 1, 1, undefined, { velocity: 0.5, pedal: false, hands: ['left'] }],
  // Compás 3 (Intro)
  [['D3', 'D4'], 1, [5, 2], undefined, { velocity: 0.59, pedal: true }],
  [['A3', 'F#4'], 1, [1, 4], undefined, { velocity: 0.52, pedal: false, hands: ['left', 'right'] }],
  [['D4', 'A4'], 1, [2, 5], undefined, { velocity: 0.52, pedal: false, hands: ['left', 'right'] }],
  // Compás 4 (Intro)
  [['A2', 'B4'], 1, [5, 2], undefined, { velocity: 0.6, pedal: true }],
  [['E3', 'A4'], 1, [1, 1], undefined, { velocity: 0.53, pedal: false }],
  ['A3', 1, 2, undefined, { velocity: 0.53, pedal: false, hands: ['left'] }],
  // Compás 5 (Intro)
  [['D3', 'F#4'], 1, [5, 2], undefined, { velocity: 0.61, pedal: true }],
  [['A3', 'A4'], 1, [1, 4], undefined, { velocity: 0.54, pedal: false, hands: ['left', 'right'] }],
  [['D4', 'D5'], 1, [2, 5], undefined, { velocity: 0.54, pedal: false, hands: ['left', 'right'] }],
  // Compás 6 (Intro)
  [['G3', 'B4'], 1, [5, 3], undefined, { velocity: 0.63, pedal: true }],
  ['D4', 1, 1, undefined, { velocity: 0.56, pedal: false, hands: ['left'] }],
  [['D4', 'G4'], 1, [1, 2], undefined, { velocity: 0.56, pedal: false, hands: ['left', 'right'] }],
  // Compás 7 (Intro)
  [['E3', 'F#4'], 1, [5, 1], undefined, { velocity: 0.65, pedal: true }],
  [['B3', 'E4'], 1, [1, 4], undefined, { velocity: 0.57, pedal: false, hands: ['left', 'right'] }],
  [['E4', 'D4'], 1, [2, 3], undefined, { velocity: 0.57, pedal: false, hands: ['left', 'right'] }],
  // Compás 8 (Intro)
  [['A2', 'E4'], 1, [5, 4], undefined, { velocity: 0.66, pedal: true }],
  ['E3', 1, 1, undefined, { velocity: 0.59, pedal: false }],
  ['A3', 1, 2, undefined, { velocity: 0.59, pedal: false, hands: ['left'] }],
  // Compás 9
  [['D3', 'D4'], 1, [5, 2], 'Fá-', { velocity: 0.6, pedal: true }],
  [['A3', 'F#4'], 1, [1, 4], 'bu-', { velocity: 0.53, pedal: false, hands: ['left', 'right'] }],
  [['D4', 'A4'], 1, [2, 5], 'la', { velocity: 0.53, pedal: false, hands: ['left', 'right'] }],
  // Compás 10
  [['G3', 'C#5'], 1, [5, 1], 'an-', { velocity: 0.6, pedal: true }],
  [['D4', 'B4'], 1, [1, 4], 'ces-tral', { velocity: 0.53, pedal: false, hands: ['left', 'right'] }],
  ['D4', 1, 1, undefined, { velocity: 0.53, pedal: false, hands: ['left'] }],
  // Compás 11
  [['D3', 'D4'], 1, [5, 2], 'sue-', { velocity: 0.6, pedal: true }],
  [['A3', 'F#4'], 1, [1, 4], 'ño', { velocity: 0.53, pedal: false, hands: ['left', 'right'] }],
  [['D4', 'A4'], 1, [2, 5], 'he-', { velocity: 0.53, pedal: false, hands: ['left', 'right'] }],
  // Compás 12
  [['A2', 'B4'], 1, [5, 2], 'cho', { velocity: 0.6, pedal: true }],
  [['E3', 'A4'], 1, [1, 1], 're-al', { velocity: 0.53, pedal: false }],
  ['A3', 1, 2, undefined, { velocity: 0.53, pedal: false, hands: ['left'] }],
  // Compás 13
  [['B2', 'D4'], 1, [5, 2], 'dos', { velocity: 0.6, pedal: true }],
  [['F#3', 'F#4'], 1, [1, 4], 'que', { velocity: 0.53, pedal: false }],
  [['B3', 'A4'], 1, [2, 5], 'sin', { velocity: 0.53, pedal: false, hands: ['left', 'right'] }],
  // Compás 14
  [['G3', 'C#5'], 1, [4, 1], 'bus-', { velocity: 0.6, pedal: true }],
  [['D4', 'B4'], 1, [1, 4], 'car', { velocity: 0.53, pedal: false, hands: ['left', 'right'] }],
  ['D4', 1, 1, undefined, { velocity: 0.53, pedal: false, hands: ['left'] }],
  // Compás 15
  [['E3', 'B4'], 1, [5, 2], 'cam-', { velocity: 0.6, pedal: true }],
  [['B3', 'C#5'], 1, [1, 3], 'bian', { velocity: 0.53, pedal: false, hands: ['left', 'right'] }],
  [['E4', 'D5'], 1, [2, 4], 'al', { velocity: 0.53, pedal: false, hands: ['left', 'right'] }],
  // Compás 16
  [['A2', 'C#5'], 1, [5, 3], 'fin', { velocity: 0.6, pedal: true }],
  [['E3', 'A4'], 1, [1, 1], 'ya', { velocity: 0.53, pedal: false }],
  ['A3', 1, 2, undefined, { velocity: 0.53, pedal: false, hands: ['left'] }],
  // Compás 17
  [['D3', 'D4'], 1, [5, 2], 'cie-', { velocity: 0.6, pedal: true }],
  [['A3', 'F#4'], 1, [1, 4], 'lo y', { velocity: 0.53, pedal: false, hands: ['left', 'right'] }],
  [['D4', 'A4'], 1, [2, 5], 'co-', { velocity: 0.53, pedal: false, hands: ['left', 'right'] }],
  // Compás 18
  [['G3', 'C#5'], 1, [5, 1], 'ra-', { velocity: 0.6, pedal: true }],
  [['D4', 'B4'], 1, [1, 4], 'zón', { velocity: 0.53, pedal: false, hands: ['left', 'right'] }],
  ['D4', 1, 1, undefined, { velocity: 0.53, pedal: false, hands: ['left'] }],
  // Compás 19
  [['B2', 'F#4'], 1, [5, 2], 'dul-', { velocity: 0.6, pedal: true }],
  [['F#3', 'G4'], 1, [1, 3], 'ce', { velocity: 0.53, pedal: false }],
  [['B3', 'A4'], 1, [2, 4], 'con-', { velocity: 0.53, pedal: false, hands: ['left', 'right'] }],
  // Compás 20
  [['G3', 'B4'], 1, [4, 5], 'fu-', { velocity: 0.6, pedal: true }],
  [['D4', 'A4'], 1, [1, 4], 'sión', { velocity: 0.53, pedal: false, hands: ['left', 'right'] }],
  ['D4', 1, 1, undefined, { velocity: 0.53, pedal: false, hands: ['left'] }],
  // Compás 21
  [['E3', 'G4'], 1, [5, 2], 'sin', { velocity: 0.6, pedal: true }],
  [['B3', 'A4'], 1, [1, 3], 'pe-', { velocity: 0.53, pedal: false, hands: ['left', 'right'] }],
  [['E4', 'B4'], 1, [2, 4], 'dir', { velocity: 0.53, pedal: false, hands: ['left', 'right'] }],
  // Compás 22
  [['A2', 'A4'], 1, [5, 3], 'per-', { velocity: 0.6, pedal: true }],
  [['E3', 'G4'], 1, [1, 2], 'dón', { velocity: 0.53, pedal: false }],
  ['A3', 1, 2, undefined, { velocity: 0.53, pedal: false, hands: ['left'] }],
  // Compás 23
  [['G3', 'F#4'], 1, [3, 2], 'Be-', { velocity: 0.6, pedal: true }],
  [['D4', 'E4'], 1, [1, 1], 'lla y', { velocity: 0.53, pedal: false, hands: ['left', 'right'] }],
  ['D4', 1, 4, 'la', { velocity: 0.53, pedal: false }],
  // Compás 24
  [['D3', 'E4'], 1, [3, 5], 'Bes-', { velocity: 0.6, pedal: true }],
  [['A3', 'D4'], 1, [1, 4], 'tia', { velocity: 0.53, pedal: false, hands: ['left', 'right'] }],
  ['D4', 1, 2, undefined, { velocity: 0.53, pedal: false, hands: ['left'] }],
  // Compás 25
  [['D3', 'D4'], 1, [5, 2], 'Fá-', { velocity: 0.66, pedal: true }],
  [['F#3', 'A3', 'D4', 'F#4'], 1, [5, 3, 1, 4], 'bu-', { velocity: 0.59, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  [['F#3', 'A3', 'D4', 'A4'], 1, [5, 3, 1, 5], 'la', { velocity: 0.59, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 26
  [['G3', 'C#5'], 1, [4, 1], 'an-', { velocity: 0.66, pedal: true }],
  [['B3', 'D4', 'B4'], 1, [5, 3, 4], 'ces-tral', { velocity: 0.59, pedal: false, hands: ['left', 'left', 'right'] }],
  [['B3', 'D4'], 1, [5, 3], undefined, { velocity: 0.59, pedal: false, hands: ['left', 'left'] }],
  // Compás 27
  [['D3', 'D4'], 1, [4, 2], 'sue-', { velocity: 0.66, pedal: true }],
  [['F#3', 'A3', 'D4', 'F#4'], 1, [5, 3, 1, 4], 'ño', { velocity: 0.59, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  [['F#3', 'A3', 'D4', 'A4'], 1, [5, 3, 1, 5], 'he-', { velocity: 0.59, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 28
  [['A2', 'B4'], 1, [4, 2], 'cho', { velocity: 0.66, pedal: true }],
  [['C#3', 'E3', 'A3', 'A4'], 1, [5, 3, 1, 1], 're-al', { velocity: 0.59, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  [['C#3', 'E3', 'A3'], 1, [5, 3, 1], undefined, { velocity: 0.59, pedal: false, hands: ['left', 'left', 'left'] }],
  // Compás 29
  [['B2', 'D4'], 1, [3, 2], 'dos', { velocity: 0.66, pedal: true }],
  [['D3', 'F#3', 'B3', 'F#4'], 1, [5, 3, 1, 4], 'que', { velocity: 0.59, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  [['D3', 'F#3', 'B3', 'A4'], 1, [5, 3, 1, 5], 'sin', { velocity: 0.59, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 30
  [['G3', 'C#5'], 1, [1, 1], 'bus-', { velocity: 0.66, pedal: true }],
  [['B3', 'D4', 'B4'], 1, [5, 3, 4], 'car', { velocity: 0.59, pedal: false, hands: ['left', 'left', 'right'] }],
  [['B3', 'D4'], 1, [5, 3], undefined, { velocity: 0.59, pedal: false, hands: ['left', 'left'] }],
  // Compás 31
  [['E3', 'B4'], 1, [4, 2], 'cam-', { velocity: 0.66, pedal: true }],
  [['G3', 'B3', 'E4', 'C#5'], 1, [5, 3, 1, 3], 'bian', { velocity: 0.59, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  [['G3', 'B3', 'E4', 'D5'], 1, [5, 3, 1, 4], 'al', { velocity: 0.59, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 32
  [['A2', 'C#5'], 1, [4, 3], 'fin', { velocity: 0.66, pedal: true }],
  [['C#3', 'E3', 'A3', 'A4'], 1, [5, 3, 1, 1], 'ya', { velocity: 0.59, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  [['C#3', 'E3', 'A3'], 1, [5, 3, 1], undefined, { velocity: 0.59, pedal: false, hands: ['left', 'left', 'left'] }],
  // Compás 33
  [['D3', 'D4'], 1, [4, 2], 'cie-', { velocity: 0.66, pedal: true }],
  [['F#3', 'A3', 'D4', 'F#4'], 1, [5, 3, 1, 4], 'lo y', { velocity: 0.59, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  [['F#3', 'A3', 'D4', 'A4'], 1, [5, 3, 1, 5], 'co-', { velocity: 0.59, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 34
  [['G3', 'C#5'], 1, [4, 1], 'ra-', { velocity: 0.66, pedal: true }],
  [['B3', 'D4', 'B4'], 1, [5, 3, 4], 'zón', { velocity: 0.59, pedal: false, hands: ['left', 'left', 'right'] }],
  [['B3', 'D4'], 1, [5, 3], undefined, { velocity: 0.59, pedal: false, hands: ['left', 'left'] }],
  // Compás 35
  [['B2', 'F#4'], 1, [4, 2], 'dul-', { velocity: 0.66, pedal: true }],
  [['D3', 'F#3', 'B3', 'G4'], 1, [5, 3, 1, 3], 'ce', { velocity: 0.59, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  [['D3', 'F#3', 'B3', 'A4'], 1, [5, 3, 1, 4], 'con-', { velocity: 0.59, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 36
  [['G3', 'B4'], 1, [1, 5], 'fu-', { velocity: 0.66, pedal: true }],
  [['B3', 'D4', 'A4'], 1, [5, 3, 4], 'sión', { velocity: 0.59, pedal: false, hands: ['left', 'left', 'right'] }],
  [['B3', 'D4'], 1, [5, 3], undefined, { velocity: 0.59, pedal: false, hands: ['left', 'left'] }],
  // Compás 37
  [['E3', 'G4'], 1, [4, 2], 'sin', { velocity: 0.66, pedal: true }],
  [['G3', 'B3', 'E4', 'A4'], 1, [5, 3, 1, 3], 'pe-', { velocity: 0.59, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  [['G3', 'B3', 'E4', 'B4'], 1, [5, 3, 1, 4], 'dir', { velocity: 0.59, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 38
  [['A2', 'A4'], 1, [4, 3], 'per-', { velocity: 0.66, pedal: true }],
  [['C#3', 'E3', 'A3', 'G4'], 1, [5, 3, 1, 2], 'dón', { velocity: 0.59, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  [['C#3', 'E3', 'A3'], 1, [5, 3, 1], undefined, { velocity: 0.59, pedal: false, hands: ['left', 'left', 'left'] }],
  // Compás 39
  [['G3', 'F#4'], 1, [1, 2], 'Be-', { velocity: 0.66, pedal: true }],
  [['B3', 'D4', 'E4'], 1, [5, 3, 1], 'lla y', { velocity: 0.59, pedal: false, hands: ['left', 'left', 'right'] }],
  [['B3', 'D4'], 1, [5, 4], 'la', { velocity: 0.59, pedal: false, hands: ['left', 'right'] }],
  // Compás 40
  [['D3', 'E4'], 1, [4, 5], 'Bes-', { velocity: 0.66, pedal: true }],
  [['F#3', 'A3', 'D4'], 1, [5, 3, 4], 'tia', { velocity: 0.59, pedal: false, hands: ['left', 'left', 'right'] }],
  [['F#3', 'A3', 'D4'], 1, [5, 3, 1], undefined, { velocity: 0.59, pedal: false, hands: ['left', 'left', 'left'] }],
  // Compás 41
  [['B2', 'F#4'], 1, [4, 2], 'Cier-', { velocity: 0.72, pedal: true }],
  [['D3', 'F#3', 'B3', 'G4'], 1, [5, 3, 1, 3], 'to', { velocity: 0.65, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  [['D3', 'F#3', 'B3', 'A4'], 1, [5, 3, 1, 4], 'es', { velocity: 0.65, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 42
  [['F#3', 'A4'], 1, [3, 4], 'co-', { velocity: 0.72, pedal: true }],
  [['A3', 'C#4'], 1, [5, 3], undefined, { velocity: 0.65, pedal: false, hands: ['left', 'left'] }],
  [['A3', 'C#4', 'F#4'], 1, [5, 3, 2], 'mo el', { velocity: 0.65, pedal: false, hands: ['left', 'left', 'right'] }],
  // Compás 43
  [['G3', 'B4'], 1, [3, 5], 'sol', { velocity: 0.72, pedal: true }],
  [['B3', 'D4', 'A4'], 1, [5, 3, 4], 'sal-', { velocity: 0.65, pedal: false, hands: ['left', 'left', 'right'] }],
  [['B3', 'D4', 'G4'], 1, [5, 3, 3], 'drá', { velocity: 0.65, pedal: false, hands: ['left', 'left', 'right'] }],
  // Compás 44
  [['D3', 'F#4'], 1, [4, 2], 'hoy', { velocity: 0.72, pedal: true }],
  [['F#3', 'A3', 'D4'], 1, [5, 3, 1], undefined, { velocity: 0.65, pedal: false, hands: ['left', 'left', 'left'] }],
  [['F#3', 'A3', 'D4'], 1, [5, 3, 1], undefined, { velocity: 0.65, pedal: false, hands: ['left', 'left', 'left'] }],
  // Compás 45
  [['E3', 'G4'], 1, [3, 2], 'Fá-', { velocity: 0.72, pedal: true }],
  [['G3', 'B3', 'E4', 'F#4'], 1, [5, 3, 1, 1], 'bu-', { velocity: 0.65, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  [['G3', 'B3', 'E4'], 1, [5, 3, 4], 'la', { velocity: 0.65, pedal: false, hands: ['left', 'left', 'right'] }],
  // Compás 46
  [['A2', 'A4'], 1, [4, 5], 'in-', { velocity: 0.72, pedal: true }],
  [['C#3', 'E3', 'A3'], 1, [5, 3, 1], undefined, { velocity: 0.65, pedal: false, hands: ['left', 'left', 'left'] }],
  [['C#3', 'E3', 'A3', 'G4'], 1, [5, 3, 1, 2], 'mor-', { velocity: 0.65, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 47
  [['D3', 'F#4'], 1, [4, 1], 'tal', { velocity: 0.72, pedal: true }],
  [['F#3', 'A3', 'D4'], 1, [5, 3, 1], undefined, { velocity: 0.65, pedal: false, hands: ['left', 'left', 'left'] }],
  [['F#3', 'A3', 'D4'], 1, [5, 3, 2], 'la', { velocity: 0.65, pedal: false, hands: ['left', 'left', 'right'] }],
  // Compás 48
  [['D3', 'A4'], 1, [4, 5], 'voz', { velocity: 0.72, pedal: true }],
  [['F#3', 'A3', 'D4'], 1, [5, 3, 1], undefined, { velocity: 0.65, pedal: false, hands: ['left', 'left', 'left'] }],
  [['F#3', 'A3', 'D4'], 1, [5, 3, 1], undefined, { velocity: 0.65, pedal: false, hands: ['left', 'left', 'left'] }],
  // Compás 49
  [['B2', 'B4'], 1, [4, 2], 'Cuan-', { velocity: 0.72, pedal: true }],
  [['D3', 'F#3', 'B3', 'A4'], 1, [5, 3, 1, 1], 'do', { velocity: 0.65, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  [['D3', 'F#3', 'B3', 'G4'], 1, [5, 3, 1, 4], 'es-', { velocity: 0.65, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 50
  [['F#3', 'A4'], 1, [3, 5], 'tán', { velocity: 0.72, pedal: true }],
  [['A3', 'C#4'], 1, [5, 3], undefined, { velocity: 0.65, pedal: false, hands: ['left', 'left'] }],
  [['A3', 'C#4', 'F#4'], 1, [5, 3, 2], 'los', { velocity: 0.65, pedal: false, hands: ['left', 'left', 'right'] }],
  // Compás 51
  [['G3', 'G4'], 1, [3, 3], 'dos', { velocity: 0.72, pedal: true }],
  [['B3', 'D4', 'A4'], 1, [5, 3, 4], 'sin', { velocity: 0.65, pedal: false, hands: ['left', 'left', 'right'] }],
  [['B3', 'D4', 'B4'], 1, [5, 3, 5], 'te-', { velocity: 0.65, pedal: false, hands: ['left', 'left', 'right'] }],
  // Compás 52
  [['D3', 'D5'], 1, [4, 1], 'mor', { velocity: 0.72, pedal: true }],
  [['F#3', 'A3', 'D4'], 1, [5, 3, 1], undefined, { velocity: 0.65, pedal: false, hands: ['left', 'left', 'left'] }],
  [['F#3', 'A3', 'D4', 'A4'], 1, [5, 3, 1, 2], 'ya', { velocity: 0.65, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 53
  [['E3', 'B4'], 1, [3, 3], 'el', { velocity: 0.72, pedal: true }],
  [['G3', 'B3', 'E4', 'A4'], 1, [5, 3, 1, 2], 'vals', { velocity: 0.65, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  [['G3', 'B3', 'E4', 'G4'], 1, [5, 3, 1, 1], 'de', { velocity: 0.65, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 54
  [['A2', 'A4'], 1, [4, 2], 'su a-', { velocity: 0.72, pedal: true }],
  [['C#3', 'E3', 'A3', 'G4'], 1, [5, 3, 1, 1], 'mor', { velocity: 0.65, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  [['C#3', 'E3', 'A3', 'E4'], 1, [5, 3, 1, 5], 'se', { velocity: 0.65, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 55
  [['G3', 'F#4'], 1, [1, 2], 'lle-', { velocity: 0.72, pedal: true }],
  [['B3', 'D4', 'E4'], 1, [5, 3, 1], 'va', { velocity: 0.65, pedal: false, hands: ['left', 'left', 'right'] }],
  [['B3', 'D4'], 1, [5, 4], 'el', { velocity: 0.65, pedal: false, hands: ['left', 'right'] }],
  // Compás 56
  [['D3', 'D4'], 1, [4, 4], 'bien', { velocity: 0.72, pedal: true }],
  [['F#3', 'A3', 'D4'], 1, [5, 3, 1], undefined, { velocity: 0.65, pedal: false, hands: ['left', 'left', 'left'] }],
  [['F#3', 'A3', 'D4'], 1, [5, 3, 1], undefined, { velocity: 0.65, pedal: false, hands: ['left', 'left', 'left'] }],
  // Compás 57
  [['D3', 'F#4'], 1, [4, 2], '🎹 Interludio', { velocity: 0.68, pedal: true }],
  [['F#3', 'A3', 'D4', 'A4'], 1, [5, 3, 1, 4], undefined, { velocity: 0.61, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  [['F#3', 'A3', 'D4', 'D5'], 1, [5, 3, 1, 5], undefined, { velocity: 0.61, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 58
  [['G3', 'B4'], 1, [4, 3], undefined, { velocity: 0.69, pedal: true }],
  [['B3', 'D4', 'D5'], 1, [5, 3, 5], undefined, { velocity: 0.62, pedal: false, hands: ['left', 'left', 'right'] }],
  [['B3', 'D4', 'G4'], 1, [5, 3, 1], undefined, { velocity: 0.62, pedal: false, hands: ['left', 'left', 'right'] }],
  // Compás 59
  [['B2', 'F#4'], 1, [4, 4], undefined, { velocity: 0.7, pedal: true }],
  [['D3', 'F#3', 'B3', 'D4'], 1, [5, 3, 1, 2], undefined, { velocity: 0.63, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  [['D3', 'F#3', 'B3'], 1, [5, 3, 1], undefined, { velocity: 0.63, pedal: false }],
  // Compás 60
  [['A2', 'C#4'], 1, [4, 2], undefined, { velocity: 0.71, pedal: true }],
  [['C#3', 'E3', 'A3', 'E4'], 1, [5, 3, 1, 4], undefined, { velocity: 0.64, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  [['C#3', 'E3', 'A3', 'A4'], 1, [5, 3, 1, 5], undefined, { velocity: 0.64, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 61
  [['Eb3', 'G4'], 1, [4, 4], '🌅 Modulación', { velocity: 0.72, pedal: false }],
  [['G3', 'Bb3', 'Eb4', 'Bb4'], 1, [5, 3, 1, 5], undefined, { velocity: 0.65, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  [['G3', 'Bb3', 'Eb4', 'Eb5'], 1, [5, 3, 1, 1], undefined, { velocity: 0.65, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 62
  [['Bb2', 'D5'], 1, [4, 4], undefined, { velocity: 0.73, pedal: true }],
  [['D3', 'F3', 'Bb3'], 1, [5, 3, 1], undefined, { velocity: 0.66, pedal: false, hands: ['left', 'left', 'left'] }],
  [['D3', 'F3', 'Bb3', 'Bb4'], 1, [5, 3, 1, 2], undefined, { velocity: 0.66, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 63
  [['C3', 'G4'], 1, [3, 1], undefined, { velocity: 0.74, pedal: false }],
  [['Eb3', 'G3', 'C4', 'Bb4'], 1, [5, 3, 1, 3], undefined, { velocity: 0.67, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  [['Eb3', 'G3', 'C4', 'C5'], 1, [5, 3, 1, 4], undefined, { velocity: 0.67, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 64
  [['Bb2', 'D5'], 1, [4, 5], undefined, { velocity: 0.75, pedal: true }],
  [['D3', 'F3', 'Bb3'], 1, [5, 3, 1], undefined, { velocity: 0.68, pedal: false, hands: ['left', 'left', 'left'] }],
  [['D3', 'F3', 'Bb3', 'F4'], 1, [5, 3, 1, 2], undefined, { velocity: 0.68, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 65
  [['Eb3', 'Eb4'], 1, [4, 1], undefined, { velocity: 0.76, pedal: true }],
  [['G3', 'Bb3', 'Eb4', 'G4'], 1, [5, 3, 1, 3], undefined, { velocity: 0.69, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  [['G3', 'Bb3', 'Eb4', 'Bb4'], 1, [5, 3, 1, 5], undefined, { velocity: 0.69, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 66
  [['Bb2', 'F4'], 1, [4, 1], undefined, { velocity: 0.77, pedal: true }],
  [['D3', 'F3', 'Bb3', 'Bb4'], 1, [5, 3, 1, 5], undefined, { velocity: 0.7, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  [['D3', 'F3', 'Bb3', 'D5'], 1, [5, 3, 1, 1], undefined, { velocity: 0.7, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 67
  [['G3', 'Bb4'], 1, [1, 5], undefined, { velocity: 0.78, pedal: false }],
  [['Bb3', 'D4', 'D5'], 1, [5, 3, 1], undefined, { velocity: 0.71, pedal: false, hands: ['left', 'left', 'right'] }],
  [['Bb3', 'D4', 'G5'], 1, [5, 3, 5], undefined, { velocity: 0.71, pedal: false, hands: ['left', 'left', 'right'] }],
  // Compás 68
  [['C3', 'E5'], 1, [4, 3], undefined, { velocity: 0.79, pedal: false }],
  [['E3', 'G3', 'C4'], 1, [5, 3, 1], undefined, { velocity: 0.72, pedal: false, hands: ['left', 'left', 'left'] }],
  [['E3', 'G3', 'C4', 'C5'], 1, [5, 3, 1, 3], undefined, { velocity: 0.72, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 69
  [['F3', 'F4'], 1, [4, 2], undefined, { velocity: 0.8, pedal: true }],
  [['A3', 'C4', 'F4', 'A4'], 1, [5, 3, 1, 4], undefined, { velocity: 0.73, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  [['A3', 'C4', 'F4', 'C5'], 1, [5, 3, 1, 5], undefined, { velocity: 0.73, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 70
  [['Bb2', 'D5'], 1, [4, 2], undefined, { velocity: 0.81, pedal: true }],
  [['D3', 'F3', 'Bb3', 'Bb4'], 1, [5, 3, 1, 1], undefined, { velocity: 0.74, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  [['D3', 'F3', 'Bb3', 'F4'], 1, [5, 3, 1, 5], undefined, { velocity: 0.74, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 71
  [['G3', 'G4'], 1, [1, 2], undefined, { velocity: 0.82, pedal: true }],
  [['Bb3', 'D4', 'A4'], 1, [5, 3, 3], undefined, { velocity: 0.75, pedal: false, hands: ['left', 'left', 'right'] }],
  [['Bb3', 'D4', 'Bb4'], 1, [5, 3, 4], undefined, { velocity: 0.75, pedal: false, hands: ['left', 'left', 'right'] }],
  // Compás 72
  [['C3', 'C5'], 1, [4, 5], undefined, { velocity: 0.83, pedal: false }],
  [['E3', 'G3', 'C4'], 1, [5, 3, 1], undefined, { velocity: 0.76, pedal: false, hands: ['left', 'left', 'left'] }],
  [['E3', 'G3', 'C4', 'G4'], 1, [5, 3, 1, 2], undefined, { velocity: 0.76, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 73
  [['F3', 'F4'], 1, [4, 1], 'Fá-', { velocity: 0.76, pedal: true }],
  [['A3', 'C4', 'F4', 'A4'], 1, [5, 3, 1, 3], 'bu-', { velocity: 0.69, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  [['A3', 'C4', 'F4', 'C5'], 1, [5, 3, 1, 5], 'la', { velocity: 0.69, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 74
  [['Bb3', 'E5'], 1, [4, 1], 'an-', { velocity: 0.76, pedal: true, hands: ['left', 'right'] }],
  [['D4', 'D5'], 1, [2, 4], 'ces-tral', { velocity: 0.69, pedal: false, hands: ['left', 'right'] }],
  ['D4', 1, 2, undefined, { velocity: 0.69, pedal: false, hands: ['left'] }],
  // Compás 75
  [['F3', 'F4'], 1, [5, 2], 'sue-', { velocity: 0.76, pedal: true }],
  [['A3', 'C4', 'F4', 'A4'], 1, [5, 3, 1, 4], 'ño', { velocity: 0.69, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  [['A3', 'C4', 'F4', 'C5'], 1, [5, 3, 1, 5], 'he-', { velocity: 0.69, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 76
  [['C3', 'D5'], 1, [4, 2], 'cho', { velocity: 0.76, pedal: true }],
  [['E3', 'G3', 'C4', 'C5'], 1, [5, 3, 1, 1], 're-al', { velocity: 0.69, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  [['E3', 'G3', 'C4'], 1, [5, 3, 1], undefined, { velocity: 0.69, pedal: false, hands: ['left', 'left', 'left'] }],
  // Compás 77
  [['D3', 'F4'], 1, [3, 2], 'dos', { velocity: 0.76, pedal: true }],
  [['F3', 'A3', 'D4', 'A4'], 1, [5, 3, 1, 4], 'que', { velocity: 0.69, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  [['F3', 'A3', 'D4', 'C5'], 1, [5, 3, 1, 5], 'sin', { velocity: 0.69, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 78
  [['Bb3', 'E5'], 1, [1, 1], 'bus-', { velocity: 0.76, pedal: true, hands: ['left', 'right'] }],
  [['D4', 'D5'], 1, [2, 4], 'car', { velocity: 0.69, pedal: false, hands: ['left', 'right'] }],
  ['D4', 1, 2, undefined, { velocity: 0.69, pedal: false, hands: ['left'] }],
  // Compás 79
  [['G3', 'D5'], 1, [5, 3], 'cam-', { velocity: 0.76, pedal: true }],
  [['Bb3', 'D4', 'E5'], 1, [5, 3, 4], 'bian', { velocity: 0.69, pedal: false, hands: ['left', 'left', 'right'] }],
  [['Bb3', 'D4', 'F5'], 1, [5, 3, 5], 'al', { velocity: 0.69, pedal: false, hands: ['left', 'left', 'right'] }],
  // Compás 80
  [['C3', 'E5'], 1, [4, 4], 'fin', { velocity: 0.76, pedal: true }],
  [['E3', 'G3', 'C4', 'C5'], 1, [5, 3, 1, 2], 'ya', { velocity: 0.69, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  [['E3', 'G3', 'C4'], 1, [5, 3, 1], undefined, { velocity: 0.69, pedal: false, hands: ['left', 'left', 'left'] }],
  // Compás 81
  [['F3', 'F4'], 1, [4, 2], 'cie-', { velocity: 0.76, pedal: true }],
  [['A3', 'C4', 'F4', 'A4'], 1, [5, 3, 1, 4], 'lo y', { velocity: 0.69, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  [['A3', 'C4', 'F4', 'C5'], 1, [5, 3, 1, 5], 'co-', { velocity: 0.69, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 82
  [['Bb3', 'E5'], 1, [4, 1], 'ra-', { velocity: 0.76, pedal: true, hands: ['left', 'right'] }],
  [['D4', 'D5'], 1, [2, 4], 'zón', { velocity: 0.69, pedal: false, hands: ['left', 'right'] }],
  ['D4', 1, 2, undefined, { velocity: 0.69, pedal: false, hands: ['left'] }],
  // Compás 83
  [['D3', 'A4'], 1, [5, 2], 'dul-', { velocity: 0.76, pedal: true }],
  [['F3', 'A3', 'D4', 'Bb4'], 1, [5, 3, 1, 3], 'ce', { velocity: 0.69, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  [['F3', 'A3', 'D4', 'C5'], 1, [5, 3, 1, 4], 'con-', { velocity: 0.69, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 84
  [['Bb3', 'D5'], 1, [1, 5], 'fu-', { velocity: 0.76, pedal: true, hands: ['left', 'right'] }],
  [['D4', 'C5'], 1, [2, 4], 'sión', { velocity: 0.69, pedal: false, hands: ['left', 'right'] }],
  ['D4', 1, 2, undefined, { velocity: 0.69, pedal: false, hands: ['left'] }],
  // Compás 85
  [['G3', 'Bb4'], 1, [5, 2], 'sin', { velocity: 0.76, pedal: true }],
  [['Bb3', 'D4', 'C5'], 1, [5, 3, 3], 'pe-', { velocity: 0.69, pedal: false, hands: ['left', 'left', 'right'] }],
  [['Bb3', 'D4', 'D5'], 1, [5, 3, 4], 'dir', { velocity: 0.69, pedal: false, hands: ['left', 'left', 'right'] }],
  // Compás 86
  [['C3', 'C5'], 1, [4, 3], 'per-', { velocity: 0.76, pedal: true }],
  [['E3', 'G3', 'C4', 'Bb4'], 1, [5, 3, 1, 2], 'dón', { velocity: 0.69, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  [['E3', 'G3', 'C4'], 1, [5, 3, 1], undefined, { velocity: 0.69, pedal: false, hands: ['left', 'left', 'left'] }],
  // Compás 87
  [['Bb3', 'A4'], 1, [1, 2], 'Be-', { velocity: 0.76, pedal: true, hands: ['left', 'right'] }],
  [['D4', 'G4'], 1, [2, 1], 'lla y', { velocity: 0.69, pedal: false, hands: ['left', 'right'] }],
  [['D4', 'F4'], 1, [2, 4], 'la', { velocity: 0.69, pedal: false, hands: ['left', 'right'] }],
  // Compás 88
  [['F3', 'G4'], 1, [5, 5], 'Bes-', { velocity: 0.76, pedal: true }],
  [['A3', 'C4', 'F4'], 1, [5, 3, 4], 'tia', { velocity: 0.69, pedal: false, hands: ['left', 'left', 'right'] }],
  [['A3', 'C4', 'F4'], 1, [5, 3, 1], undefined, { velocity: 0.69, pedal: false, hands: ['left', 'left', 'left'] }],
  // Compás 89
  [['D3', 'A4'], 1, [4, 2], 'Cier-', { velocity: 0.8, pedal: true }],
  [['F3', 'A3', 'D4', 'Bb4'], 1, [5, 3, 1, 3], 'to', { velocity: 0.73, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  [['F3', 'A3', 'D4', 'C5'], 1, [5, 3, 1, 4], 'es', { velocity: 0.73, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 90
  [['A2', 'C5'], 1, [4, 4], 'co-', { velocity: 0.8, pedal: true }],
  [['C3', 'E3', 'A3'], 1, [5, 3, 1], undefined, { velocity: 0.73, pedal: false, hands: ['left', 'left', 'left'] }],
  [['C3', 'E3', 'A3', 'A4'], 1, [5, 3, 1, 2], 'mo el', { velocity: 0.73, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 91
  [['Bb2', 'D5'], 1, [3, 5], 'sol', { velocity: 0.8, pedal: true }],
  [['D3', 'F3', 'Bb3', 'C5'], 1, [5, 3, 1, 4], 'sal-', { velocity: 0.73, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  [['D3', 'F3', 'Bb3', 'Bb4'], 1, [5, 3, 1, 3], 'drá', { velocity: 0.73, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 92
  [['F3', 'A4'], 1, [3, 2], 'hoy', { velocity: 0.8, pedal: true }],
  [['A3', 'C4', 'F4'], 1, [5, 3, 1], undefined, { velocity: 0.73, pedal: false, hands: ['left', 'left', 'left'] }],
  [['A3', 'C4', 'F4'], 1, [5, 3, 1], undefined, { velocity: 0.73, pedal: false, hands: ['left', 'left', 'left'] }],
  // Compás 93
  [['G3', 'Bb4'], 1, [3, 2], 'Fá-', { velocity: 0.8, pedal: true }],
  [['Bb3', 'D4', 'A4'], 1, [5, 3, 1], 'bu-', { velocity: 0.73, pedal: false, hands: ['left', 'left', 'right'] }],
  [['Bb3', 'D4', 'G4'], 1, [5, 3, 4], 'la', { velocity: 0.73, pedal: false, hands: ['left', 'left', 'right'] }],
  // Compás 94
  [['C3', 'C5'], 1, [4, 5], 'in-', { velocity: 0.8, pedal: true }],
  [['E3', 'G3', 'C4'], 1, [5, 3, 1], undefined, { velocity: 0.73, pedal: false, hands: ['left', 'left', 'left'] }],
  [['E3', 'G3', 'C4', 'Bb4'], 1, [5, 3, 1, 2], 'mor-', { velocity: 0.73, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 95
  [['F3', 'A4'], 1, [4, 1], 'tal', { velocity: 0.8, pedal: true }],
  [['A3', 'C4', 'F4'], 1, [5, 3, 1], undefined, { velocity: 0.73, pedal: false, hands: ['left', 'left', 'left'] }],
  [['A3', 'C4', 'F4'], 1, [5, 3, 2], 'en', { velocity: 0.73, pedal: false, hands: ['left', 'left', 'right'] }],
  // Compás 96
  [['D3', 'D5'], 1, [4, 5], 'el', { velocity: 0.8, pedal: true }],
  [['F3', 'A3', 'D4'], 1, [5, 3, 1], undefined, { velocity: 0.73, pedal: false, hands: ['left', 'left', 'left'] }],
  [['F3', 'A3', 'D4', 'A4'], 1, [5, 3, 1, 2], 'sa-', { velocity: 0.73, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 97
  [['Bb2', 'Bb4'], 1, [4, 3], 'lón', { velocity: 0.8, pedal: true }],
  [['D3', 'F3', 'Bb3', 'C5'], 1, [5, 3, 1, 4], 'dor-', { velocity: 0.73, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  [['D3', 'F3', 'Bb3', 'D5'], 1, [5, 3, 1, 5], 'a-', { velocity: 0.73, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 98
  [['F3', 'C5'], 1, [3, 4], 'do', { velocity: 0.8, pedal: true }],
  [['A3', 'C4', 'F4'], 1, [5, 3, 1], undefined, { velocity: 0.73, pedal: false, hands: ['left', 'left', 'left'] }],
  [['A3', 'C4', 'F4', 'A4'], 1, [5, 3, 1, 2], 'la', { velocity: 0.73, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 99
  [['G3', 'G4'], 1, [3, 1], 'Be-', { velocity: 0.8, pedal: true }],
  [['Bb3', 'D4', 'A4'], 1, [5, 3, 2], 'lla', { velocity: 0.73, pedal: false, hands: ['left', 'left', 'right'] }],
  [['Bb3', 'D4', 'Bb4'], 1, [5, 3, 3], 'y', { velocity: 0.73, pedal: false, hands: ['left', 'left', 'right'] }],
  // Compás 100
  [['C3', 'G4'], 1, [4, 1], 'Bes-', { velocity: 0.8, pedal: true }],
  [['E3', 'G3', 'C4', 'E4'], 1, [5, 3, 1, 5], 'tia', { velocity: 0.73, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  [['E3', 'G3', 'C4'], 1, [5, 3, 1], undefined, { velocity: 0.73, pedal: false, hands: ['left', 'left', 'left'] }],
  // Compás 101 (Outro)
  [['Bb2', 'D5'], 1, [4, 3], '🌹 Outro', { velocity: 0.69, pedal: true }],
  [['F3', 'C5'], 1, [1, 2], undefined, { velocity: 0.62, pedal: false }],
  [['Bb3', 'Bb4'], 1, [2, 1], undefined, { velocity: 0.62, pedal: false, hands: ['left', 'right'] }],
  // Compás 102 (Outro)
  [['F3', 'A4'], 1, [5, 4], undefined, { velocity: 0.64, pedal: true }],
  ['C4', 1, 1, undefined, { velocity: 0.57, pedal: false, hands: ['left'] }],
  [['C4', 'F4'], 1, [1, 2], undefined, { velocity: 0.57, pedal: false, hands: ['left', 'right'] }],
  // Compás 103 (Outro)
  [['G3', 'Bb4'], 1, [5, 5], undefined, { velocity: 0.59, pedal: true }],
  [['D4', 'A4'], 1, [1, 4], undefined, { velocity: 0.52, pedal: false, hands: ['left', 'right'] }],
  [['D4', 'G4'], 1, [1, 3], undefined, { velocity: 0.52, pedal: false, hands: ['left', 'right'] }],
  // Compás 104 (Outro)
  [['C3', 'G4'], 1, [5, 3], undefined, { velocity: 0.54, pedal: true }],
  ['G3', 1, 1, undefined, { velocity: 0.47, pedal: false }],
  [['C4', 'E4'], 1, [2, 2], undefined, { velocity: 0.47, pedal: false, hands: ['left', 'right'] }],
  // Compás 105 (Outro)
  [['F3', 'F4'], 1, [5, 3], undefined, { velocity: 0.49, pedal: true }],
  [['C4', 'A4'], 1, [1, 5], undefined, { velocity: 0.42, pedal: false, hands: ['left', 'right'] }],
  [['C4', 'C5'], 1, [1, 1], undefined, { velocity: 0.42, pedal: false, hands: ['left', 'right'] }],
  // Compás 106 (Outro)
  [['Bb2', 'D5'], 1, [5, 2], undefined, { velocity: 0.44, pedal: true }],
  [['F3', 'C5'], 1, [1, 1], undefined, { velocity: 0.37, pedal: false }],
  [['Bb3', 'Bb4'], 1, [2, 4], undefined, { velocity: 0.37, pedal: false, hands: ['left', 'right'] }],
  // Compás 107 (Outro)
  [['C3', 'A4'], 1, [5, 3], undefined, { velocity: 0.39, pedal: true }],
  [['G3', 'G4'], 1, [1, 2], undefined, { velocity: 0.32, pedal: false }],
  ['C4', 1, 2, undefined, { velocity: 0.32, pedal: false, hands: ['left'] }],
  // Compás 108 (Outro)
  [['F3', 'C4', 'F4'], 3, [5, 2, 2], '🌹', { velocity: 0.34, pedal: true, hands: ['left', 'left', 'right'] }],
];

export const BELLA_Y_BESTIA_HARD_ITEMS: SongStepInput[] = [
  // Compás 1 (Intro)
  [['D2', 'D4'], 0.5, [3, 2], '🌹 Intro', { velocity: 0.62, pedal: true }],
  ['A2', 0.5, 1, undefined, { velocity: 0.55, pedal: false }],
  [['D3', 'F#4'], 0.5, [2, 2], undefined, { velocity: 0.55, pedal: false }],
  ['F#3', 0.5, 1, undefined, { velocity: 0.55, pedal: false }],
  [['D3', 'A4'], 0.5, [3, 2], undefined, { velocity: 0.55, pedal: false }],
  ['A2', 0.5, 5, undefined, { velocity: 0.55, pedal: false }],
  // Compás 2 (Intro)
  [['G2', 'C#5'], 0.5, [3, 3], undefined, { velocity: 0.64, pedal: true }],
  ['D3', 0.5, 1, undefined, { velocity: 0.57, pedal: false }],
  [['G3', 'B4'], 0.5, [2, 2], undefined, { velocity: 0.57, pedal: false }],
  ['B3', 0.5, 1, undefined, { velocity: 0.57, pedal: false, hands: ['left'] }],
  ['G3', 0.5, 3, undefined, { velocity: 0.57, pedal: false }],
  ['D3', 0.5, 5, undefined, { velocity: 0.57, pedal: false }],
  // Compás 3 (Intro)
  [['D2', 'D4'], 0.5, [4, 2], undefined, { velocity: 0.66, pedal: true }],
  ['A2', 0.5, 1, undefined, { velocity: 0.59, pedal: false }],
  [['D3', 'F#4'], 0.5, [2, 2], undefined, { velocity: 0.59, pedal: false }],
  ['F#3', 0.5, 1, undefined, { velocity: 0.59, pedal: false }],
  [['D3', 'A4'], 0.5, [3, 2], undefined, { velocity: 0.59, pedal: false }],
  ['A2', 0.5, 5, undefined, { velocity: 0.59, pedal: false }],
  // Compás 4 (Intro)
  [['A1', 'B4'], 0.5, [4, 2], undefined, { velocity: 0.68, pedal: true }],
  ['E2', 0.5, 1, undefined, { velocity: 0.61, pedal: false }],
  [['A2', 'A4'], 0.5, [2, 2], undefined, { velocity: 0.61, pedal: false }],
  ['C#3', 0.5, 1, undefined, { velocity: 0.61, pedal: false }],
  ['A2', 0.5, 3, undefined, { velocity: 0.61, pedal: false }],
  ['E2', 0.5, 5, undefined, { velocity: 0.61, pedal: false }],
  // Compás 5 (Intro)
  [['D2', 'F#4'], 0.5, [3, 2], undefined, { velocity: 0.7, pedal: true }],
  ['A2', 0.5, 1, undefined, { velocity: 0.63, pedal: false }],
  [['D3', 'A4'], 0.5, [2, 2], undefined, { velocity: 0.63, pedal: false }],
  ['F#3', 0.5, 1, undefined, { velocity: 0.63, pedal: false }],
  [['D3', 'D5'], 0.5, [3, 3], undefined, { velocity: 0.63, pedal: false }],
  ['A2', 0.5, 5, undefined, { velocity: 0.63, pedal: false }],
  // Compás 6 (Intro)
  [['G2', 'B4'], 0.5, [3, 2], undefined, { velocity: 0.72, pedal: true }],
  ['D3', 0.5, 1, undefined, { velocity: 0.65, pedal: false }],
  ['G3', 0.5, 2, undefined, { velocity: 0.65, pedal: false }],
  ['B3', 0.5, 1, undefined, { velocity: 0.65, pedal: false, hands: ['left'] }],
  [['G3', 'G4'], 0.5, [3, 2], undefined, { velocity: 0.65, pedal: false }],
  ['D3', 0.5, 5, undefined, { velocity: 0.65, pedal: false }],
  // Compás 7 (Intro)
  [['E2', 'F#4'], 0.5, [4, 2], undefined, { velocity: 0.74, pedal: true }],
  ['B2', 0.5, 1, undefined, { velocity: 0.67, pedal: false }],
  [['E3', 'E4'], 0.5, [2, 2], undefined, { velocity: 0.67, pedal: false }],
  ['G3', 0.5, 1, undefined, { velocity: 0.67, pedal: false }],
  [['E3', 'D4'], 0.5, [3, 2], undefined, { velocity: 0.67, pedal: false }],
  ['B2', 0.5, 5, undefined, { velocity: 0.67, pedal: false }],
  // Compás 8 (Intro)
  [['A1', 'E4'], 0.5, [4, 2], undefined, { velocity: 0.76, pedal: true }],
  ['E2', 0.5, 1, undefined, { velocity: 0.69, pedal: false }],
  ['A2', 0.5, 2, undefined, { velocity: 0.69, pedal: false }],
  ['C#3', 0.5, 1, undefined, { velocity: 0.69, pedal: false }],
  ['A2', 0.5, 3, undefined, { velocity: 0.69, pedal: false }],
  ['E2', 0.5, 5, undefined, { velocity: 0.69, pedal: false }],
  // Compás 9
  [['D2', 'A3', 'D4'], 1, [3, 1, 3], 'Fá-', { velocity: 0.68, pedal: true }],
  [['A2', 'D3', 'F#3', 'F#4'], 1, [5, 2, 1, 5], 'bu-', { velocity: 0.61, pedal: false }],
  [['A2', 'D3', 'F#3', 'A4'], 1, [5, 2, 1, 1], 'la', { velocity: 0.61, pedal: false }],
  // Compás 10
  [['G2', 'C#5'], 1, [3, 3], 'an-', { velocity: 0.68, pedal: true }],
  [['D3', 'G3', 'B3', 'B4'], 1, [5, 2, 1, 2], 'ces-tral', { velocity: 0.61, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  [['D3', 'G3', 'B3'], 1, [5, 2, 1], undefined, { velocity: 0.61, pedal: false, hands: ['left', 'left', 'left'] }],
  // Compás 11
  [['D2', 'A3', 'D4'], 1, [4, 1, 3], 'sue-', { velocity: 0.68, pedal: true }],
  [['A2', 'D3', 'F#3', 'F#4'], 1, [5, 2, 1, 5], 'ño', { velocity: 0.61, pedal: false }],
  [['A2', 'D3', 'F#3', 'A4'], 1, [5, 2, 1, 1], 'he-', { velocity: 0.61, pedal: false }],
  // Compás 12
  [['A1', 'E4', 'B4'], 1, [4, 1, 4], 'cho', { velocity: 0.68, pedal: true }],
  [['E2', 'A2', 'C#3', 'A4'], 1, [5, 2, 1, 3], 're-al', { velocity: 0.61, pedal: false }],
  [['E2', 'A2', 'C#3'], 1, [5, 2, 1], undefined, { velocity: 0.61, pedal: false }],
  // Compás 13
  [['B1', 'B3', 'D4'], 1, [4, 1, 2], 'dos', { velocity: 0.68, pedal: true }],
  [['F#2', 'B2', 'D3', 'F#4'], 1, [5, 2, 1, 4], 'que', { velocity: 0.61, pedal: false }],
  [['F#2', 'B2', 'D3', 'A4'], 1, [5, 2, 1, 5], 'sin', { velocity: 0.61, pedal: false }],
  // Compás 14
  [['G2', 'C#5'], 1, [4, 1], 'bus-', { velocity: 0.68, pedal: true }],
  [['D3', 'G3', 'B3', 'B4'], 1, [5, 2, 1, 4], 'car', { velocity: 0.61, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  [['D3', 'G3', 'B3'], 1, [5, 2, 1], undefined, { velocity: 0.61, pedal: false, hands: ['left', 'left', 'left'] }],
  // Compás 15
  [['E2', 'G4', 'B4'], 1, [4, 1, 2], 'cam-', { velocity: 0.68, pedal: true }],
  [['B2', 'E3', 'G3', 'C#5'], 1, [5, 2, 1, 3], 'bian', { velocity: 0.61, pedal: false }],
  [['B2', 'E3', 'G3', 'D5'], 1, [5, 2, 1, 4], 'al', { velocity: 0.61, pedal: false }],
  // Compás 16
  [['A1', 'A4', 'C#5'], 1, [4, 1, 2], 'fin', { velocity: 0.68, pedal: true }],
  [['E2', 'A2', 'C#3', 'A4'], 1, [5, 2, 1, 1], 'ya', { velocity: 0.61, pedal: false }],
  [['E2', 'A2', 'C#3'], 1, [5, 2, 1], undefined, { velocity: 0.61, pedal: false }],
  // Compás 17
  [['D2', 'A3', 'D4'], 1, [3, 1, 3], 'cie-', { velocity: 0.68, pedal: true }],
  [['A2', 'D3', 'F#3', 'F#4'], 1, [5, 2, 1, 5], 'lo y', { velocity: 0.61, pedal: false }],
  [['A2', 'D3', 'F#3', 'A4'], 1, [5, 2, 1, 1], 'co-', { velocity: 0.61, pedal: false }],
  // Compás 18
  [['G2', 'C#5'], 1, [3, 3], 'ra-', { velocity: 0.68, pedal: true }],
  [['D3', 'G3', 'B3', 'B4'], 1, [5, 2, 1, 2], 'zón', { velocity: 0.61, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  [['D3', 'G3', 'B3'], 1, [5, 2, 1], undefined, { velocity: 0.61, pedal: false, hands: ['left', 'left', 'left'] }],
  // Compás 19
  [['B1', 'D4', 'F#4'], 1, [4, 1, 2], 'dul-', { velocity: 0.68, pedal: true }],
  [['F#2', 'B2', 'D3', 'G4'], 1, [5, 2, 1, 3], 'ce', { velocity: 0.61, pedal: false }],
  [['F#2', 'B2', 'D3', 'A4'], 1, [5, 2, 1, 4], 'con-', { velocity: 0.61, pedal: false }],
  // Compás 20
  [['G2', 'G4', 'B4'], 1, [4, 1, 2], 'fu-', { velocity: 0.68, pedal: true }],
  [['D3', 'G3', 'B3', 'A4'], 1, [5, 2, 1, 1], 'sión', { velocity: 0.61, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  [['D3', 'G3', 'B3'], 1, [5, 2, 1], undefined, { velocity: 0.61, pedal: false, hands: ['left', 'left', 'left'] }],
  // Compás 21
  [['E2', 'E4', 'G4'], 1, [4, 1, 2], 'sin', { velocity: 0.68, pedal: true }],
  [['B2', 'E3', 'G3', 'A4'], 1, [5, 2, 1, 3], 'pe-', { velocity: 0.61, pedal: false }],
  [['B2', 'E3', 'G3', 'B4'], 1, [5, 2, 1, 4], 'dir', { velocity: 0.61, pedal: false }],
  // Compás 22
  [['A1', 'C#4', 'A4'], 1, [4, 1, 5], 'per-', { velocity: 0.68, pedal: true }],
  [['E2', 'A2', 'C#3', 'G4'], 1, [5, 2, 1, 4], 'dón', { velocity: 0.61, pedal: false }],
  [['E2', 'A2', 'C#3'], 1, [5, 2, 1], undefined, { velocity: 0.61, pedal: false }],
  // Compás 23
  [['G2', 'D4', 'F#4'], 1, [3, 1, 2], 'Be-', { velocity: 0.68, pedal: true }],
  [['D3', 'G3', 'B3', 'E4'], 1, [5, 2, 1, 1], 'lla y', { velocity: 0.61, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  [['D3', 'G3', 'B3', 'D4'], 1, [5, 2, 1, 4], 'la', { velocity: 0.61, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 24
  [['D2', 'A3', 'E4'], 1, [4, 1, 4], 'Bes-', { velocity: 0.68, pedal: true }],
  [['A2', 'D3', 'F#3', 'D4'], 1, [5, 2, 1, 3], 'tia', { velocity: 0.61, pedal: false }],
  [['A2', 'D3', 'F#3'], 1, [5, 2, 1], undefined, { velocity: 0.61, pedal: false }],
  // Compás 25
  [['D2', 'A3', 'D4'], 0.5, [4, 1, 3], 'Fá-', { velocity: 0.74, pedal: true }],
  ['A2', 0.5, 1, undefined, { velocity: 0.67, pedal: false }],
  [['D3', 'F#4'], 0.5, [2, 2], 'bu-', { velocity: 0.67, pedal: false }],
  ['F#3', 0.5, 1, undefined, { velocity: 0.67, pedal: false }],
  [['D3', 'A4'], 0.5, [3, 2], 'la', { velocity: 0.67, pedal: false }],
  ['A2', 0.5, 5, undefined, { velocity: 0.67, pedal: false }],
  // Compás 26
  [['G2', 'C#5'], 0.5, [3, 3], 'an-', { velocity: 0.74, pedal: true }],
  ['D3', 0.5, 1, undefined, { velocity: 0.67, pedal: false }],
  [['G3', 'B4'], 0.5, [2, 2], 'ces-tral', { velocity: 0.67, pedal: false }],
  ['B3', 0.5, 1, undefined, { velocity: 0.67, pedal: false, hands: ['left'] }],
  ['G3', 0.5, 3, undefined, { velocity: 0.67, pedal: false }],
  ['D3', 0.5, 5, undefined, { velocity: 0.67, pedal: false }],
  // Compás 27
  [['D2', 'A3', 'D4'], 0.5, [4, 1, 3], 'sue-', { velocity: 0.74, pedal: true }],
  ['A2', 0.5, 1, undefined, { velocity: 0.67, pedal: false }],
  [['D3', 'F#4'], 0.5, [2, 2], 'ño', { velocity: 0.67, pedal: false }],
  ['F#3', 0.5, 1, undefined, { velocity: 0.67, pedal: false }],
  [['D3', 'A4'], 0.5, [3, 2], 'he-', { velocity: 0.67, pedal: false }],
  ['A2', 0.5, 5, undefined, { velocity: 0.67, pedal: false }],
  // Compás 28
  [['A1', 'E4', 'B4'], 0.5, [4, 1, 4], 'cho', { velocity: 0.74, pedal: true }],
  ['E2', 0.5, 1, undefined, { velocity: 0.67, pedal: false }],
  [['A2', 'A4'], 0.5, [2, 2], 're-al', { velocity: 0.67, pedal: false }],
  ['C#3', 0.5, 1, undefined, { velocity: 0.67, pedal: false }],
  ['A2', 0.5, 3, undefined, { velocity: 0.67, pedal: false }],
  ['E2', 0.5, 5, undefined, { velocity: 0.67, pedal: false }],
  // Compás 29
  [['B1', 'B3', 'D4'], 0.5, [4, 1, 2], 'dos', { velocity: 0.74, pedal: true }],
  ['F#2', 0.5, 1, undefined, { velocity: 0.67, pedal: false }],
  [['B2', 'F#4'], 0.5, [2, 2], 'que', { velocity: 0.67, pedal: false }],
  ['D3', 0.5, 1, undefined, { velocity: 0.67, pedal: false }],
  [['B2', 'A4'], 0.5, [3, 2], 'sin', { velocity: 0.67, pedal: false }],
  ['F#2', 0.5, 5, undefined, { velocity: 0.67, pedal: false }],
  // Compás 30
  [['G2', 'C#5'], 0.5, [4, 3], 'bus-', { velocity: 0.74, pedal: true }],
  ['D3', 0.5, 1, undefined, { velocity: 0.67, pedal: false }],
  [['G3', 'B4'], 0.5, [2, 2], 'car', { velocity: 0.67, pedal: false }],
  ['B3', 0.5, 1, undefined, { velocity: 0.67, pedal: false, hands: ['left'] }],
  ['G3', 0.5, 3, undefined, { velocity: 0.67, pedal: false }],
  ['D3', 0.5, 5, undefined, { velocity: 0.67, pedal: false }],
  // Compás 31
  [['E2', 'G4', 'B4'], 0.5, [4, 1, 2], 'cam-', { velocity: 0.74, pedal: true }],
  ['B2', 0.5, 1, undefined, { velocity: 0.67, pedal: false }],
  [['E3', 'C#5'], 0.5, [2, 3], 'bian', { velocity: 0.67, pedal: false }],
  ['G3', 0.5, 1, undefined, { velocity: 0.67, pedal: false }],
  [['E3', 'D5'], 0.5, [3, 3], 'al', { velocity: 0.67, pedal: false }],
  ['B2', 0.5, 5, undefined, { velocity: 0.67, pedal: false }],
  // Compás 32
  [['A1', 'A4', 'C#5'], 0.5, [4, 1, 2], 'fin', { velocity: 0.74, pedal: true }],
  ['E2', 0.5, 1, undefined, { velocity: 0.67, pedal: false }],
  [['A2', 'A4'], 0.5, [2, 2], 'ya', { velocity: 0.67, pedal: false }],
  ['C#3', 0.5, 1, undefined, { velocity: 0.67, pedal: false }],
  ['A2', 0.5, 3, undefined, { velocity: 0.67, pedal: false }],
  ['E2', 0.5, 5, undefined, { velocity: 0.67, pedal: false }],
  // Compás 33
  [['D2', 'A3', 'D4'], 0.5, [3, 1, 3], 'cie-', { velocity: 0.74, pedal: true }],
  ['A2', 0.5, 1, undefined, { velocity: 0.67, pedal: false }],
  [['D3', 'F#4'], 0.5, [2, 2], 'lo y', { velocity: 0.67, pedal: false }],
  ['F#3', 0.5, 1, undefined, { velocity: 0.67, pedal: false }],
  [['D3', 'A4'], 0.5, [3, 2], 'co-', { velocity: 0.67, pedal: false }],
  ['A2', 0.5, 5, undefined, { velocity: 0.67, pedal: false }],
  // Compás 34
  [['G2', 'C#5'], 0.5, [3, 3], 'ra-', { velocity: 0.74, pedal: true }],
  ['D3', 0.5, 1, undefined, { velocity: 0.67, pedal: false }],
  [['G3', 'B4'], 0.5, [2, 2], 'zón', { velocity: 0.67, pedal: false }],
  ['B3', 0.5, 1, undefined, { velocity: 0.67, pedal: false, hands: ['left'] }],
  ['G3', 0.5, 3, undefined, { velocity: 0.67, pedal: false }],
  ['D3', 0.5, 5, undefined, { velocity: 0.67, pedal: false }],
  // Compás 35
  [['B1', 'D4', 'F#4'], 0.5, [4, 1, 2], 'dul-', { velocity: 0.74, pedal: true }],
  ['F#2', 0.5, 1, undefined, { velocity: 0.67, pedal: false }],
  [['B2', 'G4'], 0.5, [2, 2], 'ce', { velocity: 0.67, pedal: false }],
  ['D3', 0.5, 1, undefined, { velocity: 0.67, pedal: false }],
  [['B2', 'A4'], 0.5, [3, 2], 'con-', { velocity: 0.67, pedal: false }],
  ['F#2', 0.5, 5, undefined, { velocity: 0.67, pedal: false }],
  // Compás 36
  [['G2', 'G4', 'B4'], 0.5, [4, 1, 2], 'fu-', { velocity: 0.74, pedal: true }],
  ['D3', 0.5, 1, undefined, { velocity: 0.67, pedal: false }],
  [['G3', 'A4'], 0.5, [2, 2], 'sión', { velocity: 0.67, pedal: false }],
  ['B3', 0.5, 1, undefined, { velocity: 0.67, pedal: false, hands: ['left'] }],
  ['G3', 0.5, 3, undefined, { velocity: 0.67, pedal: false }],
  ['D3', 0.5, 5, undefined, { velocity: 0.67, pedal: false }],
  // Compás 37
  [['E2', 'E4', 'G4'], 0.5, [4, 1, 2], 'sin', { velocity: 0.74, pedal: true }],
  ['B2', 0.5, 1, undefined, { velocity: 0.67, pedal: false }],
  [['E3', 'A4'], 0.5, [2, 2], 'pe-', { velocity: 0.67, pedal: false }],
  ['G3', 0.5, 1, undefined, { velocity: 0.67, pedal: false }],
  [['E3', 'B4'], 0.5, [3, 2], 'dir', { velocity: 0.67, pedal: false }],
  ['B2', 0.5, 5, undefined, { velocity: 0.67, pedal: false }],
  // Compás 38
  [['A1', 'C#4', 'A4'], 0.5, [4, 1, 5], 'per-', { velocity: 0.74, pedal: true }],
  ['E2', 0.5, 1, undefined, { velocity: 0.67, pedal: false }],
  [['A2', 'G4'], 0.5, [2, 2], 'dón', { velocity: 0.67, pedal: false }],
  ['C#3', 0.5, 1, undefined, { velocity: 0.67, pedal: false }],
  ['A2', 0.5, 3, undefined, { velocity: 0.67, pedal: false }],
  ['E2', 0.5, 5, undefined, { velocity: 0.67, pedal: false }],
  // Compás 39
  [['G2', 'D4', 'F#4'], 0.5, [3, 1, 2], 'Be-', { velocity: 0.74, pedal: true }],
  ['D3', 0.5, 1, undefined, { velocity: 0.67, pedal: false }],
  [['G3', 'E4'], 0.5, [2, 2], 'lla y', { velocity: 0.67, pedal: false }],
  ['B3', 0.5, 1, undefined, { velocity: 0.67, pedal: false, hands: ['left'] }],
  [['G3', 'D4'], 0.5, [3, 2], 'la', { velocity: 0.67, pedal: false }],
  ['D3', 0.5, 5, undefined, { velocity: 0.67, pedal: false }],
  // Compás 40
  [['D2', 'A3', 'E4'], 0.5, [4, 1, 4], 'Bes-', { velocity: 0.74, pedal: true }],
  ['A2', 0.5, 1, undefined, { velocity: 0.67, pedal: false }],
  [['D3', 'D4'], 0.5, [2, 2], 'tia', { velocity: 0.67, pedal: false }],
  ['F#3', 0.5, 1, undefined, { velocity: 0.67, pedal: false }],
  ['D3', 0.5, 3, undefined, { velocity: 0.67, pedal: false }],
  ['A2', 0.5, 5, undefined, { velocity: 0.67, pedal: false }],
  // Compás 41
  [['B1', 'B2', 'F#3', 'D4', 'F#4'], 1, [5, 1, 1, 4, 5], 'Cier-', { velocity: 0.82, pedal: true, hands: ['left', 'left', 'right', 'right', 'right'] }],
  [['F#2', 'B2', 'D3', 'G4'], 1, [5, 2, 1, 2], 'to', { velocity: 0.75, pedal: false }],
  [['F#2', 'B2', 'D3', 'A4'], 1, [5, 2, 1, 3], 'es', { velocity: 0.75, pedal: false }],
  // Compás 42
  [['F#2', 'F#3', 'F#4', 'A4'], 1, [5, 1, 1, 2], 'co-', { velocity: 0.82, pedal: true }],
  [['C#3', 'F#3', 'A3'], 1, [5, 2, 1], undefined, { velocity: 0.75, pedal: false, hands: ['left', 'left', 'left'] }],
  [['C#3', 'F#3', 'A3', 'F#4'], 1, [5, 2, 1, 2], 'mo el', { velocity: 0.75, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 43
  [['G2', 'G3', 'B3', 'G4', 'B4'], 1, [5, 1, 1, 4, 5], 'sol', { velocity: 0.82, pedal: true }],
  [['D3', 'G3', 'B3', 'A4'], 1, [5, 2, 1, 4], 'sal-', { velocity: 0.75, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  [['D3', 'G3', 'B3', 'G4'], 1, [5, 2, 1, 3], 'drá', { velocity: 0.75, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 44
  [['D2', 'D3', 'D4', 'F#4'], 1, [5, 1, 1, 2], 'hoy', { velocity: 0.82, pedal: true }],
  [['A2', 'D3', 'F#3'], 1, [5, 2, 1], undefined, { velocity: 0.75, pedal: false }],
  [['A2', 'D3', 'F#3'], 1, [5, 2, 1], undefined, { velocity: 0.75, pedal: false }],
  // Compás 45
  [['E2', 'E3', 'E4', 'G4'], 1, [5, 1, 1, 2], 'Fá-', { velocity: 0.82, pedal: true }],
  [['B2', 'E3', 'G3', 'F#4'], 1, [5, 2, 1, 1], 'bu-', { velocity: 0.75, pedal: false }],
  [['B2', 'E3', 'G3', 'E4'], 1, [5, 2, 1, 4], 'la', { velocity: 0.75, pedal: false }],
  // Compás 46
  [['A1', 'A2', 'C#4', 'A4'], 1, [5, 1, 1, 5], 'in-', { velocity: 0.82, pedal: true }],
  [['E2', 'A2', 'C#3'], 1, [5, 2, 1], undefined, { velocity: 0.75, pedal: false }],
  [['E2', 'A2', 'C#3', 'G4'], 1, [5, 2, 1, 2], 'mor-', { velocity: 0.75, pedal: false }],
  // Compás 47
  [['D2', 'D3', 'D4', 'F#4'], 1, [5, 1, 1, 2], 'tal', { velocity: 0.82, pedal: true }],
  [['A2', 'D3', 'F#3'], 1, [5, 2, 1], undefined, { velocity: 0.75, pedal: false }],
  [['A2', 'D3', 'F#3', 'D4'], 1, [5, 2, 1, 2], 'la', { velocity: 0.75, pedal: false }],
  // Compás 48
  [['D2', 'D3', 'F#4', 'A4'], 1, [5, 1, 1, 2], 'voz', { velocity: 0.82, pedal: true }],
  [['A2', 'D3', 'F#3'], 1, [5, 2, 1], undefined, { velocity: 0.75, pedal: false }],
  [['A2', 'D3', 'F#3'], 1, [5, 2, 1], undefined, { velocity: 0.75, pedal: false }],
  // Compás 49
  [['B1', 'B2', 'D4', 'B4'], 1, [5, 1, 1, 5], 'Cuan-', { velocity: 0.82, pedal: true }],
  [['F#2', 'B2', 'D3', 'A4'], 1, [5, 2, 1, 4], 'do', { velocity: 0.75, pedal: false }],
  [['F#2', 'B2', 'D3', 'G4'], 1, [5, 2, 1, 3], 'es-', { velocity: 0.75, pedal: false }],
  // Compás 50
  [['F#2', 'F#3', 'F#4', 'A4'], 1, [5, 1, 1, 2], 'tán', { velocity: 0.82, pedal: true }],
  [['C#3', 'F#3', 'A3'], 1, [5, 2, 1], undefined, { velocity: 0.75, pedal: false, hands: ['left', 'left', 'left'] }],
  [['C#3', 'F#3', 'A3', 'F#4'], 1, [5, 2, 1, 2], 'los', { velocity: 0.75, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 51
  [['G2', 'G3', 'B3', 'G4'], 1, [5, 1, 1, 5], 'dos', { velocity: 0.82, pedal: true }],
  [['D3', 'G3', 'B3', 'A4'], 1, [5, 2, 1, 2], 'sin', { velocity: 0.75, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  [['D3', 'G3', 'B3', 'B4'], 1, [5, 2, 1, 3], 'te-', { velocity: 0.75, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 52
  [['D2', 'D3', 'D4', 'A4', 'D5'], 1, [5, 1, 1, 4, 5], 'mor', { velocity: 0.82, pedal: true }],
  [['A2', 'D3', 'F#3'], 1, [5, 2, 1], undefined, { velocity: 0.75, pedal: false }],
  [['A2', 'D3', 'F#3', 'A4'], 1, [5, 2, 1, 2], 'ya', { velocity: 0.75, pedal: false }],
  // Compás 53
  [['E2', 'E3', 'G4', 'B4'], 1, [5, 1, 1, 2], 'el', { velocity: 0.82, pedal: true }],
  [['B2', 'E3', 'G3', 'A4'], 1, [5, 2, 1, 1], 'vals', { velocity: 0.75, pedal: false }],
  [['B2', 'E3', 'G3', 'G4'], 1, [5, 2, 1, 4], 'de', { velocity: 0.75, pedal: false }],
  // Compás 54
  [['A1', 'A2', 'C#4', 'A4'], 1, [5, 1, 1, 5], 'su a-', { velocity: 0.82, pedal: true }],
  [['E2', 'A2', 'C#3', 'G4'], 1, [5, 2, 1, 4], 'mor', { velocity: 0.75, pedal: false }],
  [['E2', 'A2', 'C#3', 'E4'], 1, [5, 2, 1, 2], 'se', { velocity: 0.75, pedal: false }],
  // Compás 55
  [['G2', 'G3', 'D4', 'F#4'], 1, [5, 1, 1, 2], 'lle-', { velocity: 0.82, pedal: true }],
  [['D3', 'G3', 'B3', 'E4'], 1, [5, 2, 1, 1], 'va', { velocity: 0.75, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  [['D3', 'G3', 'B3', 'D4'], 1, [5, 2, 1, 4], 'el', { velocity: 0.75, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 56
  [['D2', 'D3', 'D4'], 1, [5, 1, 4], 'bien', { velocity: 0.82, pedal: true }],
  [['A2', 'D3', 'F#3'], 1, [5, 2, 1], undefined, { velocity: 0.75, pedal: false }],
  [['A2', 'D3', 'F#3'], 1, [5, 2, 1], undefined, { velocity: 0.75, pedal: false }],
  // Compás 57
  [['D2', 'D4', 'F#4'], 0.5, [4, 1, 2], '🎹 Interludio', { velocity: 0.76, pedal: true }],
  ['A2', 0.5, 1, undefined, { velocity: 0.69, pedal: false }],
  [['D3', 'A4'], 0.5, [2, 2], undefined, { velocity: 0.69, pedal: false }],
  ['F#3', 0.5, 1, undefined, { velocity: 0.69, pedal: false }],
  [['D3', 'D5'], 0.5, [3, 3], undefined, { velocity: 0.69, pedal: false }],
  ['A2', 0.5, 5, undefined, { velocity: 0.69, pedal: false }],
  // Compás 58
  [['G2', 'G4', 'B4'], 0.5, [3, 1, 2], undefined, { velocity: 0.78, pedal: true }],
  ['D3', 0.5, 1, undefined, { velocity: 0.7, pedal: false }],
  [['G3', 'D5'], 0.5, [2, 3], undefined, { velocity: 0.7, pedal: false }],
  ['B3', 0.5, 1, undefined, { velocity: 0.7, pedal: false, hands: ['left'] }],
  [['G3', 'G4'], 0.5, [3, 2], undefined, { velocity: 0.7, pedal: false }],
  ['D3', 0.5, 5, undefined, { velocity: 0.7, pedal: false }],
  // Compás 59
  [['B1', 'D4', 'F#4'], 0.5, [4, 1, 2], undefined, { velocity: 0.79, pedal: true }],
  ['F#2', 0.5, 1, undefined, { velocity: 0.72, pedal: false }],
  [['B2', 'D4'], 0.5, [2, 2], undefined, { velocity: 0.72, pedal: false }],
  ['D3', 0.5, 1, undefined, { velocity: 0.72, pedal: false }],
  [['B2', 'B3'], 0.5, [3, 2], undefined, { velocity: 0.72, pedal: false }],
  ['F#2', 0.5, 5, undefined, { velocity: 0.72, pedal: false }],
  // Compás 60
  [['A1', 'A3', 'C#4'], 0.5, [4, 1, 2], undefined, { velocity: 0.81, pedal: true }],
  ['E2', 0.5, 1, undefined, { velocity: 0.73, pedal: false }],
  [['A2', 'E4'], 0.5, [2, 2], undefined, { velocity: 0.73, pedal: false }],
  ['C#3', 0.5, 1, undefined, { velocity: 0.73, pedal: false }],
  [['A2', 'A4'], 0.5, [3, 2], undefined, { velocity: 0.73, pedal: false }],
  ['E2', 0.5, 5, undefined, { velocity: 0.73, pedal: false }],
  // Compás 61
  [['Eb2', 'Eb4', 'G4'], 0.5, [3, 1, 2], '🌅 Modulación', { velocity: 0.82, pedal: false }],
  ['Bb2', 0.5, 1, undefined, { velocity: 0.75, pedal: false }],
  [['Eb3', 'Bb4'], 0.5, [2, 2], undefined, { velocity: 0.75, pedal: false }],
  ['G3', 0.5, 1, undefined, { velocity: 0.75, pedal: false }],
  [['Eb3', 'Eb5'], 0.5, [3, 3], undefined, { velocity: 0.75, pedal: false }],
  ['Bb2', 0.5, 5, undefined, { velocity: 0.75, pedal: false }],
  // Compás 62
  [['Bb1', 'Bb4', 'D5'], 0.5, [4, 1, 2], undefined, { velocity: 0.83, pedal: true }],
  ['F2', 0.5, 1, undefined, { velocity: 0.76, pedal: false }],
  ['Bb2', 0.5, 2, undefined, { velocity: 0.76, pedal: false }],
  ['D3', 0.5, 1, undefined, { velocity: 0.76, pedal: false }],
  [['Bb2', 'Bb4'], 0.5, [3, 2], undefined, { velocity: 0.76, pedal: false }],
  ['F2', 0.5, 5, undefined, { velocity: 0.76, pedal: false }],
  // Compás 63
  [['C2', 'Eb4', 'G4'], 0.5, [4, 1, 2], undefined, { velocity: 0.85, pedal: false }],
  ['G2', 0.5, 1, undefined, { velocity: 0.78, pedal: false }],
  [['C3', 'Bb4'], 0.5, [2, 2], undefined, { velocity: 0.78, pedal: false }],
  ['Eb3', 0.5, 1, undefined, { velocity: 0.78, pedal: false }],
  [['C3', 'C5'], 0.5, [3, 3], undefined, { velocity: 0.78, pedal: false }],
  ['G2', 0.5, 5, undefined, { velocity: 0.78, pedal: false }],
  // Compás 64
  [['Bb1', 'Bb4', 'D5'], 0.5, [4, 1, 2], undefined, { velocity: 0.86, pedal: true }],
  ['F2', 0.5, 1, undefined, { velocity: 0.79, pedal: false }],
  ['Bb2', 0.5, 2, undefined, { velocity: 0.79, pedal: false }],
  ['D3', 0.5, 1, undefined, { velocity: 0.79, pedal: false }],
  [['Bb2', 'F4'], 0.5, [3, 2], undefined, { velocity: 0.79, pedal: false }],
  ['F2', 0.5, 5, undefined, { velocity: 0.79, pedal: false }],
  // Compás 65
  [['Eb2', 'G3', 'Eb4'], 0.5, [3, 1, 5], undefined, { velocity: 0.88, pedal: true, hands: ['left', 'right', 'right'] }],
  ['Bb2', 0.5, 1, undefined, { velocity: 0.81, pedal: false }],
  [['Eb3', 'G4'], 0.5, [2, 2], undefined, { velocity: 0.81, pedal: false }],
  ['G3', 0.5, 1, undefined, { velocity: 0.81, pedal: false }],
  [['Eb3', 'Bb4'], 0.5, [3, 2], undefined, { velocity: 0.81, pedal: false }],
  ['Bb2', 0.5, 5, undefined, { velocity: 0.81, pedal: false }],
  // Compás 66
  [['Bb1', 'D4', 'F4'], 0.5, [4, 1, 2], undefined, { velocity: 0.9, pedal: true }],
  ['F2', 0.5, 1, undefined, { velocity: 0.82, pedal: false }],
  [['Bb2', 'Bb4'], 0.5, [2, 2], undefined, { velocity: 0.82, pedal: false }],
  ['D3', 0.5, 1, undefined, { velocity: 0.82, pedal: false }],
  [['Bb2', 'D5'], 0.5, [3, 3], undefined, { velocity: 0.82, pedal: false }],
  ['F2', 0.5, 5, undefined, { velocity: 0.82, pedal: false }],
  // Compás 67
  [['G2', 'G4', 'Bb4'], 0.5, [4, 1, 2], undefined, { velocity: 0.91, pedal: false }],
  ['D3', 0.5, 1, undefined, { velocity: 0.84, pedal: false }],
  [['G3', 'D5'], 0.5, [2, 3], undefined, { velocity: 0.84, pedal: false }],
  ['Bb3', 0.5, 1, undefined, { velocity: 0.84, pedal: false, hands: ['left'] }],
  [['G3', 'G5'], 0.5, [3, 3], undefined, { velocity: 0.84, pedal: false }],
  ['D3', 0.5, 5, undefined, { velocity: 0.84, pedal: false }],
  // Compás 68
  [['C2', 'C5', 'E5'], 0.5, [4, 1, 2], undefined, { velocity: 0.93, pedal: false }],
  ['G2', 0.5, 1, undefined, { velocity: 0.85, pedal: false }],
  ['C3', 0.5, 2, undefined, { velocity: 0.85, pedal: false }],
  ['E3', 0.5, 1, undefined, { velocity: 0.85, pedal: false }],
  [['C3', 'C5'], 0.5, [3, 3], undefined, { velocity: 0.85, pedal: false }],
  ['G2', 0.5, 5, undefined, { velocity: 0.85, pedal: false }],
  // Compás 69
  [['F2', 'A3', 'F4'], 0.5, [3, 1, 5], undefined, { velocity: 0.94, pedal: true }],
  ['C3', 0.5, 1, undefined, { velocity: 0.87, pedal: false }],
  [['F3', 'A4'], 0.5, [2, 2], undefined, { velocity: 0.87, pedal: false }],
  ['A3', 0.5, 1, undefined, { velocity: 0.87, pedal: false, hands: ['left'] }],
  [['F3', 'C5'], 0.5, [3, 3], undefined, { velocity: 0.87, pedal: false }],
  ['C3', 0.5, 5, undefined, { velocity: 0.87, pedal: false }],
  // Compás 70
  [['Bb1', 'Bb4', 'D5'], 0.5, [4, 1, 2], undefined, { velocity: 0.96, pedal: true }],
  ['F2', 0.5, 1, undefined, { velocity: 0.89, pedal: false }],
  [['Bb2', 'Bb4'], 0.5, [2, 2], undefined, { velocity: 0.89, pedal: false }],
  ['D3', 0.5, 1, undefined, { velocity: 0.89, pedal: false }],
  [['Bb2', 'F4'], 0.5, [3, 2], undefined, { velocity: 0.89, pedal: false }],
  ['F2', 0.5, 5, undefined, { velocity: 0.89, pedal: false }],
  // Compás 71
  [['G2', 'Bb3', 'G4'], 0.5, [4, 1, 5], undefined, { velocity: 0.97, pedal: true }],
  ['D3', 0.5, 1, undefined, { velocity: 0.9, pedal: false }],
  [['G3', 'A4'], 0.5, [2, 2], undefined, { velocity: 0.9, pedal: false }],
  ['Bb3', 0.5, 1, undefined, { velocity: 0.9, pedal: false, hands: ['left'] }],
  [['G3', 'Bb4'], 0.5, [3, 2], undefined, { velocity: 0.9, pedal: false }],
  ['D3', 0.5, 5, undefined, { velocity: 0.9, pedal: false }],
  // Compás 72
  [['C2', 'E4', 'C5'], 0.5, [4, 1, 5], undefined, { velocity: 0.98, pedal: false }],
  ['G2', 0.5, 1, undefined, { velocity: 0.91, pedal: false }],
  ['C3', 0.5, 2, undefined, { velocity: 0.91, pedal: false }],
  ['E3', 0.5, 1, undefined, { velocity: 0.91, pedal: false }],
  [['C3', 'G4'], 0.5, [3, 2], undefined, { velocity: 0.91, pedal: false }],
  ['G2', 0.5, 5, undefined, { velocity: 0.91, pedal: false }],
  // Compás 73
  [['F2', 'F3', 'C4', 'F4'], 1, [3, 1, 4, 5], 'Fá-', { velocity: 0.84, pedal: true, hands: ['left', 'right', 'right', 'right'] }],
  [['C3', 'F3', 'A3', 'A4'], 1, [5, 2, 1, 1], 'bu-', { velocity: 0.77, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  [['C3', 'F3', 'A3', 'C5'], 1, [5, 2, 1, 3], 'la', { velocity: 0.77, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 74
  [['Bb2', 'F3', 'E4', 'Bb4', 'E5'], 1, [5, 2, 1, 4, 5], 'an-', { velocity: 0.84, pedal: true }],
  [['D3', 'F3', 'Bb3', 'D5'], 1, [5, 3, 1, 4], 'ces-tral', { velocity: 0.77, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  [['D3', 'F3', 'Bb3'], 1, [5, 3, 1], undefined, { velocity: 0.77, pedal: false, hands: ['left', 'left', 'left'] }],
  // Compás 75
  [['F2', 'F3', 'C4', 'F4'], 1, [4, 1, 4, 5], 'sue-', { velocity: 0.84, pedal: true, hands: ['left', 'right', 'right', 'right'] }],
  [['C3', 'F3', 'A3', 'A4'], 1, [5, 2, 1, 1], 'ño', { velocity: 0.77, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  [['C3', 'F3', 'A3', 'C5'], 1, [5, 2, 1, 3], 'he-', { velocity: 0.77, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 76
  [['C2', 'C3', 'D4', 'G4', 'D5'], 1, [5, 1, 1, 2, 5], 'cho', { velocity: 0.84, pedal: true }],
  [['G2', 'C3', 'E3', 'C5'], 1, [5, 2, 1, 4], 're-al', { velocity: 0.77, pedal: false }],
  [['G2', 'C3', 'E3'], 1, [5, 2, 1], undefined, { velocity: 0.77, pedal: false }],
  // Compás 77
  [['D2', 'D3', 'F3', 'D4', 'F4'], 1, [5, 1, 1, 4, 5], 'dos', { velocity: 0.84, pedal: true, hands: ['left', 'left', 'right', 'right', 'right'] }],
  [['A2', 'D3', 'F3', 'A4'], 1, [5, 2, 1, 1], 'que', { velocity: 0.77, pedal: false }],
  [['A2', 'D3', 'F3', 'C5'], 1, [5, 2, 1, 3], 'sin', { velocity: 0.77, pedal: false }],
  // Compás 78
  [['Bb2', 'F3', 'E4', 'Bb4', 'E5'], 1, [5, 2, 1, 4, 5], 'bus-', { velocity: 0.84, pedal: true }],
  [['D3', 'F3', 'Bb3', 'D5'], 1, [5, 3, 1, 4], 'car', { velocity: 0.77, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  [['D3', 'F3', 'Bb3'], 1, [5, 3, 1], undefined, { velocity: 0.77, pedal: false, hands: ['left', 'left', 'left'] }],
  // Compás 79
  [['G2', 'G3', 'D4', 'Bb4', 'D5'], 1, [5, 1, 1, 4, 5], 'cam-', { velocity: 0.84, pedal: true }],
  [['D3', 'G3', 'Bb3', 'E5'], 1, [5, 2, 1, 2], 'bian', { velocity: 0.77, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  [['D3', 'G3', 'Bb3', 'F5'], 1, [5, 2, 1, 3], 'al', { velocity: 0.77, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 80
  [['C2', 'C3', 'E4', 'C5', 'E5'], 1, [5, 1, 1, 4, 5], 'fin', { velocity: 0.84, pedal: true }],
  [['G2', 'C3', 'E3', 'C5'], 1, [5, 2, 1, 3], 'ya', { velocity: 0.77, pedal: false }],
  [['G2', 'C3', 'E3'], 1, [5, 2, 1], undefined, { velocity: 0.77, pedal: false }],
  // Compás 81
  [['F2', 'F3', 'C4', 'F4'], 1, [3, 1, 4, 5], 'cie-', { velocity: 0.84, pedal: true, hands: ['left', 'right', 'right', 'right'] }],
  [['C3', 'F3', 'A3', 'A4'], 1, [5, 2, 1, 1], 'lo y', { velocity: 0.77, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  [['C3', 'F3', 'A3', 'C5'], 1, [5, 2, 1, 3], 'co-', { velocity: 0.77, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 82
  [['Bb2', 'F3', 'E4', 'Bb4', 'E5'], 1, [5, 2, 1, 4, 5], 'ra-', { velocity: 0.84, pedal: true }],
  [['D3', 'F3', 'Bb3', 'D5'], 1, [5, 3, 1, 4], 'zón', { velocity: 0.77, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  [['D3', 'F3', 'Bb3'], 1, [5, 3, 1], undefined, { velocity: 0.77, pedal: false, hands: ['left', 'left', 'left'] }],
  // Compás 83
  [['D2', 'D3', 'A3', 'F4', 'A4'], 1, [5, 1, 1, 4, 5], 'dul-', { velocity: 0.84, pedal: true }],
  [['A2', 'D3', 'F3', 'Bb4'], 1, [5, 2, 1, 2], 'ce', { velocity: 0.77, pedal: false }],
  [['A2', 'D3', 'F3', 'C5'], 1, [5, 2, 1, 3], 'con-', { velocity: 0.77, pedal: false }],
  // Compás 84
  [['Bb2', 'F3', 'D4', 'Bb4', 'D5'], 1, [5, 2, 1, 4, 5], 'fu-', { velocity: 0.84, pedal: true }],
  [['D3', 'F3', 'Bb3', 'C5'], 1, [5, 3, 1, 4], 'sión', { velocity: 0.77, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  [['D3', 'F3', 'Bb3'], 1, [5, 3, 1], undefined, { velocity: 0.77, pedal: false, hands: ['left', 'left', 'left'] }],
  // Compás 85
  [['G2', 'G3', 'Bb3', 'G4', 'Bb4'], 1, [5, 1, 1, 4, 5], 'sin', { velocity: 0.84, pedal: true }],
  [['D3', 'G3', 'Bb3', 'C5'], 1, [5, 2, 1, 2], 'pe-', { velocity: 0.77, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  [['D3', 'G3', 'Bb3', 'D5'], 1, [5, 2, 1, 3], 'dir', { velocity: 0.77, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 86
  [['C2', 'C3', 'C4', 'G4', 'C5'], 1, [5, 1, 1, 4, 5], 'per-', { velocity: 0.84, pedal: true }],
  [['G2', 'C3', 'E3', 'Bb4'], 1, [5, 2, 1, 4], 'dón', { velocity: 0.77, pedal: false }],
  [['G2', 'C3', 'E3'], 1, [5, 2, 1], undefined, { velocity: 0.77, pedal: false }],
  // Compás 87
  [['Bb2', 'F3', 'A3', 'F4', 'A4'], 1, [5, 2, 1, 4, 5], 'Be-', { velocity: 0.84, pedal: true }],
  [['D3', 'F3', 'Bb3', 'G4'], 1, [5, 3, 1, 4], 'lla y', { velocity: 0.77, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  [['D3', 'F3', 'Bb3', 'F4'], 1, [5, 3, 1, 3], 'la', { velocity: 0.77, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 88
  [['F2', 'F3', 'G3', 'C4', 'G4'], 1, [5, 1, 1, 2, 5], 'Bes-', { velocity: 0.84, pedal: true, hands: ['left', 'left', 'right', 'right', 'right'] }],
  [['C3', 'F3', 'A3', 'F4'], 1, [5, 2, 1, 4], 'tia', { velocity: 0.77, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  [['C3', 'F3', 'A3'], 1, [5, 2, 1], undefined, { velocity: 0.77, pedal: false, hands: ['left', 'left', 'left'] }],
  // Compás 89
  [['D2', 'D3', 'A3', 'F4', 'A4'], 1, [5, 1, 1, 4, 5], 'Cier-', { velocity: 0.92, pedal: true }],
  [['A2', 'D3', 'F3', 'Bb4'], 1, [5, 2, 1, 2], 'to', { velocity: 0.85, pedal: false }],
  [['A2', 'D3', 'F3', 'C5'], 1, [5, 2, 1, 3], 'es', { velocity: 0.85, pedal: false }],
  // Compás 90
  [['A1', 'A2', 'C4', 'A4', 'C5'], 1, [5, 1, 1, 4, 5], 'co-', { velocity: 0.92, pedal: true }],
  [['E2', 'A2', 'C3'], 1, [5, 2, 1], undefined, { velocity: 0.85, pedal: false }],
  [['E2', 'A2', 'C3', 'A4'], 1, [5, 2, 1, 2], 'mo el', { velocity: 0.85, pedal: false }],
  // Compás 91
  [['Bb1', 'Bb2', 'D4', 'Bb4', 'D5'], 1, [5, 1, 1, 4, 5], 'sol', { velocity: 0.92, pedal: true }],
  [['F2', 'Bb2', 'D3', 'C5'], 1, [5, 2, 1, 4], 'sal-', { velocity: 0.85, pedal: false }],
  [['F2', 'Bb2', 'D3', 'Bb4'], 1, [5, 2, 1, 3], 'drá', { velocity: 0.85, pedal: false }],
  // Compás 92
  [['F2', 'F3', 'A3', 'F4', 'A4'], 1, [5, 1, 1, 4, 5], 'hoy', { velocity: 0.92, pedal: true }],
  [['C3', 'F3', 'A3'], 1, [5, 2, 1], undefined, { velocity: 0.85, pedal: false, hands: ['left', 'left', 'left'] }],
  [['C3', 'F3', 'A3'], 1, [5, 2, 1], undefined, { velocity: 0.85, pedal: false, hands: ['left', 'left', 'left'] }],
  // Compás 93
  [['G2', 'G3', 'Bb3', 'G4', 'Bb4'], 1, [5, 1, 1, 4, 5], 'Fá-', { velocity: 0.92, pedal: true }],
  [['D3', 'G3', 'Bb3', 'A4'], 1, [5, 2, 1, 4], 'bu-', { velocity: 0.85, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  [['D3', 'G3', 'Bb3', 'G4'], 1, [5, 2, 1, 3], 'la', { velocity: 0.85, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 94
  [['C2', 'C3', 'C4', 'G4', 'C5'], 1, [5, 1, 1, 4, 5], 'in-', { velocity: 0.92, pedal: true }],
  [['G2', 'C3', 'E3'], 1, [5, 2, 1], undefined, { velocity: 0.85, pedal: false }],
  [['G2', 'C3', 'E3', 'Bb4'], 1, [5, 2, 1, 2], 'mor-', { velocity: 0.85, pedal: false }],
  // Compás 95
  [['F2', 'F3', 'A3', 'F4', 'A4'], 1, [5, 1, 1, 4, 5], 'tal', { velocity: 0.92, pedal: true }],
  [['C3', 'F3', 'A3'], 1, [5, 2, 1], undefined, { velocity: 0.85, pedal: false, hands: ['left', 'left', 'left'] }],
  [['C3', 'F3', 'A3', 'F4'], 1, [5, 2, 1, 2], 'en', { velocity: 0.85, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 96
  [['D2', 'D3', 'D4', 'A4', 'D5'], 1, [5, 1, 1, 4, 5], 'el', { velocity: 0.92, pedal: true }],
  [['A2', 'D3', 'F3'], 1, [5, 2, 1], undefined, { velocity: 0.85, pedal: false }],
  [['A2', 'D3', 'F3', 'A4'], 1, [5, 2, 1, 2], 'sa-', { velocity: 0.85, pedal: false }],
  // Compás 97
  [['Bb1', 'Bb2', 'Bb3', 'F4', 'Bb4'], 1, [5, 1, 1, 4, 5], 'lón', { velocity: 0.92, pedal: true }],
  [['F2', 'Bb2', 'D3', 'C5'], 1, [5, 2, 1, 2], 'dor-', { velocity: 0.85, pedal: false }],
  [['F2', 'Bb2', 'D3', 'D5'], 1, [5, 2, 1, 3], 'a-', { velocity: 0.85, pedal: false }],
  // Compás 98
  [['F2', 'F3', 'C4', 'A4', 'C5'], 1, [5, 1, 1, 4, 5], 'do', { velocity: 0.92, pedal: true }],
  [['C3', 'F3', 'A3'], 1, [5, 2, 1], undefined, { velocity: 0.85, pedal: false, hands: ['left', 'left', 'left'] }],
  [['C3', 'F3', 'A3', 'A4'], 1, [5, 2, 1, 2], 'la', { velocity: 0.85, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 99
  [['G2', 'G3', 'D4', 'G4'], 1, [4, 1, 4, 5], 'Be-', { velocity: 0.92, pedal: true, hands: ['left', 'right', 'right', 'right'] }],
  [['D3', 'G3', 'Bb3', 'A4'], 1, [5, 2, 1, 2], 'lla', { velocity: 0.85, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  [['D3', 'G3', 'Bb3', 'Bb4'], 1, [5, 2, 1, 3], 'y', { velocity: 0.85, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 100
  [['C2', 'C3', 'G3', 'E4', 'G4'], 1, [5, 1, 1, 4, 5], 'Bes-', { velocity: 0.92, pedal: true, hands: ['left', 'left', 'right', 'right', 'right'] }],
  [['G2', 'C3', 'E3', 'E4'], 1, [5, 2, 1, 3], 'tia', { velocity: 0.85, pedal: false }],
  [['G2', 'C3', 'E3'], 1, [5, 2, 1], undefined, { velocity: 0.85, pedal: false }],
  // Compás 101 (Outro)
  [['Bb1', 'D5'], 0.5, [4, 3], '🌹 Outro', { velocity: 0.71, pedal: true }],
  ['F2', 0.5, 1, undefined, { velocity: 0.64, pedal: false }],
  [['Bb2', 'C5'], 0.5, [2, 3], undefined, { velocity: 0.64, pedal: false }],
  ['D3', 0.5, 1, undefined, { velocity: 0.64, pedal: false }],
  [['Bb2', 'Bb4'], 0.5, [3, 2], undefined, { velocity: 0.64, pedal: false }],
  ['F2', 0.5, 5, undefined, { velocity: 0.64, pedal: false }],
  // Compás 102 (Outro)
  [['F2', 'A4'], 0.5, [5, 2], undefined, { velocity: 0.66, pedal: true }],
  ['C3', 0.5, 1, undefined, { velocity: 0.59, pedal: false }],
  ['F3', 0.5, 2, undefined, { velocity: 0.59, pedal: false }],
  ['A3', 0.5, 1, undefined, { velocity: 0.59, pedal: false, hands: ['left'] }],
  [['F3', 'F4'], 0.5, [3, 2], undefined, { velocity: 0.59, pedal: false }],
  ['C3', 0.5, 5, undefined, { velocity: 0.59, pedal: false }],
  // Compás 103 (Outro)
  [['G2', 'Bb4'], 0.5, [4, 2], undefined, { velocity: 0.61, pedal: true }],
  ['D3', 0.5, 1, undefined, { velocity: 0.54, pedal: false }],
  [['G3', 'A4'], 0.5, [2, 2], undefined, { velocity: 0.54, pedal: false }],
  ['Bb3', 0.5, 1, undefined, { velocity: 0.54, pedal: false, hands: ['left'] }],
  [['G3', 'G4'], 0.5, [3, 2], undefined, { velocity: 0.54, pedal: false }],
  ['D3', 0.5, 5, undefined, { velocity: 0.54, pedal: false }],
  // Compás 104 (Outro)
  [['C2', 'G4'], 0.5, [4, 2], undefined, { velocity: 0.56, pedal: true }],
  ['G2', 0.5, 1, undefined, { velocity: 0.49, pedal: false }],
  ['C3', 0.5, 2, undefined, { velocity: 0.49, pedal: false }],
  ['E3', 0.5, 1, undefined, { velocity: 0.49, pedal: false }],
  [['C3', 'E4'], 0.5, [3, 2], undefined, { velocity: 0.49, pedal: false }],
  ['G2', 0.5, 5, undefined, { velocity: 0.49, pedal: false }],
  // Compás 105 (Outro)
  [['F2', 'F4'], 0.5, [3, 2], undefined, { velocity: 0.51, pedal: true }],
  ['C3', 0.5, 1, undefined, { velocity: 0.44, pedal: false }],
  [['F3', 'A4'], 0.5, [2, 2], undefined, { velocity: 0.44, pedal: false }],
  ['A3', 0.5, 1, undefined, { velocity: 0.44, pedal: false, hands: ['left'] }],
  [['F3', 'C5'], 0.5, [3, 3], undefined, { velocity: 0.44, pedal: false }],
  ['C3', 0.5, 5, undefined, { velocity: 0.44, pedal: false }],
  // Compás 106 (Outro)
  [['Bb1', 'D5'], 0.5, [4, 3], undefined, { velocity: 0.46, pedal: true }],
  ['F2', 0.5, 1, undefined, { velocity: 0.39, pedal: false }],
  [['Bb2', 'C5'], 0.5, [2, 3], undefined, { velocity: 0.39, pedal: false }],
  ['D3', 0.5, 1, undefined, { velocity: 0.39, pedal: false }],
  [['Bb2', 'Bb4'], 0.5, [3, 2], undefined, { velocity: 0.39, pedal: false }],
  ['F2', 0.5, 5, undefined, { velocity: 0.39, pedal: false }],
  // Compás 107 (Outro)
  [['C2', 'A4'], 0.5, [4, 2], undefined, { velocity: 0.41, pedal: true }],
  ['G2', 0.5, 1, undefined, { velocity: 0.34, pedal: false }],
  [['C3', 'G4'], 0.5, [2, 2], undefined, { velocity: 0.34, pedal: false }],
  ['E3', 0.5, 1, undefined, { velocity: 0.34, pedal: false }],
  ['C3', 0.5, 3, undefined, { velocity: 0.34, pedal: false }],
  ['G2', 0.5, 5, undefined, { velocity: 0.34, pedal: false }],
  // Compás 108 (Outro)
  [['F2', 'C3', 'A3', 'C4', 'F4'], 3, [5, 2, 1, 2, 5], '🌹', { velocity: 0.36, pedal: true }],
];
