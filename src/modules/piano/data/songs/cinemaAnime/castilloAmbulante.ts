import type { SongStepInput } from '../../songbookHelper';

/**
 * Merry-Go-Round of Life (El Castillo Ambulante) — Joe Hisaishi
 * Versión COMPLETA en vals de concierto (176 compases en 3/4, Sol menor -> Bb -> La menor -> Sol menor)
 * Estructura: Intro rubato → Vals A (×2) → Vals B ligero (×2) → Vals C dramático (×2) →
 * Grandioso en La menor → Transición → Retorno Vals A → Coda de relojería.
 */

export const CASTILLO_AMBULANTE_EASY_BPM = 118;
export const CASTILLO_AMBULANTE_MEDIUM_BPM = 136;
export const CASTILLO_AMBULANTE_HARD_BPM = 142;

export const CASTILLO_AMBULANTE_EASY_ITEMS: SongStepInput[] = [
  // Compás 1 (Intro)
  ['D4', 1, 2, 'Gi-', { velocity: 0.44 }],
  ['G4', 1, 5, 'ra', { velocity: 0.4 }],
  ['Bb4', 1, 1, 'ya', { velocity: 0.4 }],
  // Compás 2 (Intro)
  ['D5', 2, 3, undefined, { velocity: 0.45 }],
  ['C5', 1, 2, undefined, { velocity: 0.41 }],
  // Compás 3 (Intro)
  ['Bb4', 1, 1, undefined, { velocity: 0.47 }],
  ['A4', 1, 4, undefined, { velocity: 0.43 }],
  ['Bb4', 1, 5, undefined, { velocity: 0.43 }],
  // Compás 4 (Intro)
  ['G4', 3, 3, undefined, { velocity: 0.48 }],
  // Compás 5 (Intro)
  ['G4', 1, 3, undefined, { velocity: 0.49 }],
  ['Bb4', 1, 5, undefined, { velocity: 0.45 }],
  ['D5', 1, 1, undefined, { velocity: 0.45 }],
  // Compás 6 (Intro)
  ['F5', 2, 3, undefined, { velocity: 0.5 }],
  ['Eb5', 1, 2, undefined, { velocity: 0.46 }],
  // Compás 7 (Intro)
  ['D5', 1, 1, undefined, { velocity: 0.51 }],
  ['C5', 1, 4, undefined, { velocity: 0.47 }],
  ['Bb4', 1, 3, undefined, { velocity: 0.47 }],
  // Compás 8 (Intro)
  ['D5', 3, 5, undefined, { velocity: 0.53 }],
  // Compás 9 (Intro)
  ['D4', 1, 1, undefined, { velocity: 0.54 }],
  ['G4', 1, 5, undefined, { velocity: 0.5 }],
  ['Bb4', 1, 1, undefined, { velocity: 0.5 }],
  // Compás 10 (Intro)
  ['Eb5', 2, 5, undefined, { velocity: 0.55 }],
  ['D5', 1, 4, undefined, { velocity: 0.51 }],
  // Compás 11 (Intro)
  ['C5', 1, 3, undefined, { velocity: 0.56 }],
  ['Bb4', 1, 2, undefined, { velocity: 0.52 }],
  ['A4', 1, 1, undefined, { velocity: 0.52 }],
  // Compás 12 (Intro)
  ['A4', 2, 1, undefined, { velocity: 0.57 }],
  ['F#4', 1, 5, undefined, { velocity: 0.53 }],
  // Compás 13 (Intro)
  ['G4', 1, 2, undefined, { velocity: 0.59 }],
  ['Bb4', 1, 4, undefined, { velocity: 0.55 }],
  ['D5', 1, 5, undefined, { velocity: 0.55 }],
  // Compás 14 (Intro)
  ['C5', 1, 4, undefined, { velocity: 0.6 }],
  ['A4', 1, 2, undefined, { velocity: 0.56 }],
  ['F#4', 1, 1, undefined, { velocity: 0.56 }],
  // Compás 15 (Intro)
  ['D4', 1, 5, undefined, { velocity: 0.61 }],
  ['F#4', 1, 1, undefined, { velocity: 0.57 }],
  ['A4', 1, 3, undefined, { velocity: 0.57 }],
  // Compás 16 (Intro)
  ['D5', 3, 4, undefined, { velocity: 0.62 }],
  // Compás 17
  ['D4', 1, 1, '✨ Vals A', { velocity: 0.59 }],
  ['G4', 1, 5, undefined, { velocity: 0.55 }],
  ['Bb4', 1, 1, undefined, { velocity: 0.55 }],
  // Compás 18
  ['D5', 2, 3, undefined, { velocity: 0.59 }],
  ['C5', 1, 2, undefined, { velocity: 0.55 }],
  // Compás 19
  ['Bb4', 1, 1, undefined, { velocity: 0.59 }],
  ['A4', 1, 4, undefined, { velocity: 0.55 }],
  ['Bb4', 1, 5, undefined, { velocity: 0.55 }],
  // Compás 20
  ['G4', 3, 3, undefined, { velocity: 0.59 }],
  // Compás 21
  ['G4', 1, 3, undefined, { velocity: 0.59 }],
  ['Bb4', 1, 5, undefined, { velocity: 0.55 }],
  ['D5', 1, 1, undefined, { velocity: 0.55 }],
  // Compás 22
  ['F5', 2, 3, undefined, { velocity: 0.59 }],
  ['Eb5', 1, 2, undefined, { velocity: 0.55 }],
  // Compás 23
  ['D5', 1, 1, undefined, { velocity: 0.59 }],
  ['C5', 1, 4, undefined, { velocity: 0.55 }],
  ['Bb4', 1, 3, undefined, { velocity: 0.55 }],
  // Compás 24
  ['D5', 3, 5, undefined, { velocity: 0.59 }],
  // Compás 25
  ['Eb5', 1, 2, undefined, { velocity: 0.59 }],
  ['D5', 1, 1, undefined, { velocity: 0.55 }],
  ['C5', 1, 4, undefined, { velocity: 0.55 }],
  // Compás 26
  ['D5', 2, 5, undefined, { velocity: 0.59 }],
  ['Bb4', 1, 3, undefined, { velocity: 0.55 }],
  // Compás 27
  ['A4', 1, 2, undefined, { velocity: 0.59 }],
  ['G4', 1, 1, undefined, { velocity: 0.55 }],
  ['F#4', 1, 4, undefined, { velocity: 0.55 }],
  // Compás 28
  ['A4', 3, 5, undefined, { velocity: 0.59 }],
  // Compás 29
  ['Bb4', 1, 2, undefined, { velocity: 0.59 }],
  ['A4', 1, 1, undefined, { velocity: 0.55 }],
  ['G4', 1, 4, undefined, { velocity: 0.55 }],
  // Compás 30
  ['A4', 1, 5, undefined, { velocity: 0.59 }],
  ['G4', 1, 4, undefined, { velocity: 0.55 }],
  ['F#4', 1, 3, undefined, { velocity: 0.55 }],
  // Compás 31
  ['G4', 1, 4, undefined, { velocity: 0.59 }],
  ['F#4', 1, 3, undefined, { velocity: 0.55 }],
  ['D4', 1, 1, undefined, { velocity: 0.55 }],
  // Compás 32
  ['G4', 3, 5, undefined, { velocity: 0.59 }],
  // Compás 33
  ['D4', 1, 1, '💫 Vals A (rep.)', { velocity: 0.67 }],
  ['G4', 1, 5, undefined, { velocity: 0.63 }],
  ['Bb4', 1, 1, undefined, { velocity: 0.63 }],
  // Compás 34
  ['D5', 2, 3, undefined, { velocity: 0.67 }],
  ['C5', 1, 2, undefined, { velocity: 0.63 }],
  // Compás 35
  ['Bb4', 1, 1, undefined, { velocity: 0.67 }],
  ['A4', 1, 4, undefined, { velocity: 0.63 }],
  ['Bb4', 1, 5, undefined, { velocity: 0.63 }],
  // Compás 36
  ['G4', 3, 3, undefined, { velocity: 0.67 }],
  // Compás 37
  ['G4', 1, 3, undefined, { velocity: 0.67 }],
  ['Bb4', 1, 5, undefined, { velocity: 0.63 }],
  ['D5', 1, 1, undefined, { velocity: 0.63 }],
  // Compás 38
  ['F5', 2, 3, undefined, { velocity: 0.67 }],
  ['Eb5', 1, 2, undefined, { velocity: 0.63 }],
  // Compás 39
  ['D5', 1, 1, undefined, { velocity: 0.67 }],
  ['C5', 1, 4, undefined, { velocity: 0.63 }],
  ['Bb4', 1, 3, undefined, { velocity: 0.63 }],
  // Compás 40
  ['D5', 3, 5, undefined, { velocity: 0.67 }],
  // Compás 41
  ['Eb5', 1, 2, undefined, { velocity: 0.67 }],
  ['D5', 1, 1, undefined, { velocity: 0.63 }],
  ['C5', 1, 4, undefined, { velocity: 0.63 }],
  // Compás 42
  ['D5', 2, 5, undefined, { velocity: 0.67 }],
  ['Bb4', 1, 3, undefined, { velocity: 0.63 }],
  // Compás 43
  ['A4', 1, 2, undefined, { velocity: 0.67 }],
  ['G4', 1, 1, undefined, { velocity: 0.63 }],
  ['F#4', 1, 4, undefined, { velocity: 0.63 }],
  // Compás 44
  ['A4', 3, 5, undefined, { velocity: 0.67 }],
  // Compás 45
  ['Bb4', 1, 2, undefined, { velocity: 0.67 }],
  ['A4', 1, 1, undefined, { velocity: 0.63 }],
  ['G4', 1, 4, undefined, { velocity: 0.63 }],
  // Compás 46
  ['A4', 1, 5, undefined, { velocity: 0.67 }],
  ['G4', 1, 4, undefined, { velocity: 0.63 }],
  ['F#4', 1, 3, undefined, { velocity: 0.63 }],
  // Compás 47
  ['G4', 1, 4, undefined, { velocity: 0.67 }],
  ['F#4', 1, 3, undefined, { velocity: 0.63 }],
  ['D4', 1, 1, undefined, { velocity: 0.63 }],
  // Compás 48
  ['G4', 3, 5, undefined, { velocity: 0.67 }],
  // Compás 49
  ['F4', 1, 4, '🎪 Vals B', { velocity: 0.57 }],
  ['Bb4', 1, 5, undefined, { velocity: 0.53 }],
  ['D5', 1, 1, undefined, { velocity: 0.53 }],
  // Compás 50
  ['C5', 1, 4, undefined, { velocity: 0.57 }],
  ['A4', 1, 2, undefined, { velocity: 0.53 }],
  ['F4', 1, 1, undefined, { velocity: 0.53 }],
  // Compás 51
  ['G4', 1, 2, undefined, { velocity: 0.57 }],
  ['Bb4', 1, 4, undefined, { velocity: 0.53 }],
  ['D5', 1, 5, undefined, { velocity: 0.53 }],
  // Compás 52
  ['A4', 2, 1, undefined, { velocity: 0.57 }],
  ['F4', 1, 5, undefined, { velocity: 0.53 }],
  // Compás 53
  ['G4', 1, 2, undefined, { velocity: 0.57 }],
  ['Bb4', 1, 4, undefined, { velocity: 0.53 }],
  ['Eb5', 1, 5, undefined, { velocity: 0.53 }],
  // Compás 54
  ['D5', 1, 4, undefined, { velocity: 0.57 }],
  ['Bb4', 1, 2, undefined, { velocity: 0.53 }],
  ['F4', 1, 1, undefined, { velocity: 0.53 }],
  // Compás 55
  ['G4', 1, 2, undefined, { velocity: 0.57 }],
  ['Eb4', 1, 1, undefined, { velocity: 0.53 }],
  ['C4', 1, 5, undefined, { velocity: 0.53 }],
  // Compás 56
  ['F4', 2, 1, undefined, { velocity: 0.57 }],
  ['C4', 1, 5, undefined, { velocity: 0.53 }],
  // Compás 57
  ['D5', 0.5, 1, undefined, { velocity: 0.57 }],
  ['C5', 0.5, 4, undefined, { velocity: 0.53 }],
  ['Bb4', 1, 3, undefined, { velocity: 0.53 }],
  ['D5', 1, 5, undefined, { velocity: 0.53 }],
  // Compás 58
  ['C5', 0.5, 4, undefined, { velocity: 0.57 }],
  ['Bb4', 0.5, 3, undefined, { velocity: 0.53 }],
  ['A4', 1, 2, undefined, { velocity: 0.53 }],
  ['C5', 1, 4, undefined, { velocity: 0.53 }],
  // Compás 59
  ['Bb4', 0.5, 3, undefined, { velocity: 0.57 }],
  ['A4', 0.5, 2, undefined, { velocity: 0.53 }],
  ['G4', 1, 1, undefined, { velocity: 0.53 }],
  ['Bb4', 1, 3, undefined, { velocity: 0.53 }],
  // Compás 60
  ['A4', 2, 2, undefined, { velocity: 0.57 }],
  ['F4', 1, 1, undefined, { velocity: 0.53 }],
  // Compás 61
  ['G4', 1, 2, undefined, { velocity: 0.57 }],
  ['Bb4', 1, 4, undefined, { velocity: 0.53 }],
  ['Eb5', 1, 5, undefined, { velocity: 0.53 }],
  // Compás 62
  ['C5', 1, 3, undefined, { velocity: 0.57 }],
  ['A4', 1, 1, undefined, { velocity: 0.53 }],
  ['G4', 1, 4, undefined, { velocity: 0.53 }],
  // Compás 63
  ['A4', 1, 5, undefined, { velocity: 0.57 }],
  ['G4', 1, 4, undefined, { velocity: 0.53 }],
  ['F4', 1, 3, undefined, { velocity: 0.53 }],
  // Compás 64
  ['Bb4', 3, 4, undefined, { velocity: 0.57 }],
  // Compás 65
  ['F4', 1, 1, '🎠 Vals B (var.)', { velocity: 0.61 }],
  ['Bb4', 1, 5, undefined, { velocity: 0.57 }],
  ['D5', 1, 1, undefined, { velocity: 0.57 }],
  // Compás 66
  ['C5', 1, 4, undefined, { velocity: 0.61 }],
  ['A4', 1, 2, undefined, { velocity: 0.57 }],
  ['F4', 1, 1, undefined, { velocity: 0.57 }],
  // Compás 67
  ['G4', 1, 2, undefined, { velocity: 0.61 }],
  ['Bb4', 1, 4, undefined, { velocity: 0.57 }],
  ['D5', 1, 5, undefined, { velocity: 0.57 }],
  // Compás 68
  ['A4', 2, 1, undefined, { velocity: 0.61 }],
  ['F4', 1, 5, undefined, { velocity: 0.57 }],
  // Compás 69
  ['G4', 1, 2, undefined, { velocity: 0.61 }],
  ['Bb4', 1, 4, undefined, { velocity: 0.57 }],
  ['Eb5', 1, 5, undefined, { velocity: 0.57 }],
  // Compás 70
  ['D5', 1, 4, undefined, { velocity: 0.61 }],
  ['Bb4', 1, 2, undefined, { velocity: 0.57 }],
  ['F4', 1, 1, undefined, { velocity: 0.57 }],
  // Compás 71
  ['G4', 1, 2, undefined, { velocity: 0.61 }],
  ['Eb4', 1, 1, undefined, { velocity: 0.57 }],
  ['C4', 1, 5, undefined, { velocity: 0.57 }],
  // Compás 72
  ['F4', 2, 1, undefined, { velocity: 0.61 }],
  ['C4', 1, 5, undefined, { velocity: 0.57 }],
  // Compás 73
  ['D5', 0.5, 1, undefined, { velocity: 0.61 }],
  ['C5', 0.5, 4, undefined, { velocity: 0.57 }],
  ['Bb4', 1, 3, undefined, { velocity: 0.57 }],
  ['D5', 1, 5, undefined, { velocity: 0.57 }],
  // Compás 74
  ['C5', 0.5, 4, undefined, { velocity: 0.61 }],
  ['Bb4', 0.5, 3, undefined, { velocity: 0.57 }],
  ['A4', 1, 2, undefined, { velocity: 0.57 }],
  ['C5', 1, 4, undefined, { velocity: 0.57 }],
  // Compás 75
  ['Bb4', 0.5, 3, undefined, { velocity: 0.61 }],
  ['A4', 0.5, 2, undefined, { velocity: 0.57 }],
  ['G4', 1, 1, undefined, { velocity: 0.57 }],
  ['Bb4', 1, 3, undefined, { velocity: 0.57 }],
  // Compás 76
  ['A4', 2, 2, undefined, { velocity: 0.61 }],
  ['F4', 1, 1, undefined, { velocity: 0.57 }],
  // Compás 77
  ['G4', 1, 2, undefined, { velocity: 0.61 }],
  ['Bb4', 1, 4, undefined, { velocity: 0.57 }],
  ['Eb5', 1, 5, undefined, { velocity: 0.57 }],
  // Compás 78
  ['C5', 1, 3, undefined, { velocity: 0.61 }],
  ['A4', 1, 1, undefined, { velocity: 0.57 }],
  ['G4', 1, 4, undefined, { velocity: 0.57 }],
  // Compás 79
  ['A4', 1, 5, undefined, { velocity: 0.61 }],
  ['G4', 1, 4, undefined, { velocity: 0.57 }],
  ['F4', 1, 3, undefined, { velocity: 0.57 }],
  // Compás 80
  ['Bb4', 3, 4, undefined, { velocity: 0.61 }],
  // Compás 81
  ['Bb4', 2, 4, '🌪️ Vals C', { velocity: 0.67 }],
  ['G4', 1, 2, undefined, { velocity: 0.63 }],
  // Compás 82
  ['C5', 2, 5, undefined, { velocity: 0.67 }],
  ['Ab4', 1, 3, undefined, { velocity: 0.63 }],
  // Compás 83
  ['Eb5', 1, 4, undefined, { velocity: 0.67 }],
  ['D5', 1, 3, undefined, { velocity: 0.63 }],
  ['C5', 1, 2, undefined, { velocity: 0.63 }],
  // Compás 84
  ['D5', 2, 3, undefined, { velocity: 0.67 }],
  ['A4', 1, 2, undefined, { velocity: 0.63 }],
  // Compás 85
  ['Bb4', 1, 3, undefined, { velocity: 0.67 }],
  ['C5', 1, 4, undefined, { velocity: 0.63 }],
  ['D5', 1, 5, undefined, { velocity: 0.63 }],
  // Compás 86
  ['Eb5', 2, 2, undefined, { velocity: 0.67 }],
  ['Bb4', 1, 1, undefined, { velocity: 0.63 }],
  // Compás 87
  ['G4', 1, 5, undefined, { velocity: 0.67 }],
  ['C5', 1, 1, undefined, { velocity: 0.63 }],
  ['Eb5', 1, 3, undefined, { velocity: 0.63 }],
  // Compás 88
  ['D5', 3, 2, undefined, { velocity: 0.67 }],
  // Compás 89
  ['G5', 2, 5, undefined, { velocity: 0.67 }],
  ['F5', 1, 4, undefined, { velocity: 0.63 }],
  // Compás 90
  ['F5', 1, 4, undefined, { velocity: 0.67 }],
  ['Eb5', 1, 3, undefined, { velocity: 0.63 }],
  ['D5', 1, 2, undefined, { velocity: 0.63 }],
  // Compás 91
  ['Eb5', 2, 3, undefined, { velocity: 0.67 }],
  ['C5', 1, 1, undefined, { velocity: 0.63 }],
  // Compás 92
  ['D5', 2, 2, undefined, { velocity: 0.67 }],
  ['A4', 1, 1, undefined, { velocity: 0.63 }],
  // Compás 93
  ['C5', 1, 3, undefined, { velocity: 0.67 }],
  ['Bb4', 1, 2, undefined, { velocity: 0.63 }],
  ['A4', 1, 1, undefined, { velocity: 0.63 }],
  // Compás 94
  ['Bb4', 1, 2, undefined, { velocity: 0.67 }],
  ['G4', 1, 1, undefined, { velocity: 0.63 }],
  ['Eb4', 1, 5, undefined, { velocity: 0.63 }],
  // Compás 95
  ['F#4', 1, 1, undefined, { velocity: 0.67 }],
  ['A4', 1, 3, undefined, { velocity: 0.63 }],
  ['D5', 1, 4, undefined, { velocity: 0.63 }],
  // Compás 96
  ['G4', 3, 1, undefined, { velocity: 0.67 }],
  // Compás 97
  ['Bb4', 2, 3, '🔥 Vals C (pasión)', { velocity: 0.73 }],
  ['G4', 1, 1, undefined, { velocity: 0.69 }],
  // Compás 98
  ['C5', 2, 5, undefined, { velocity: 0.73 }],
  ['Ab4', 1, 3, undefined, { velocity: 0.69 }],
  // Compás 99
  ['Eb5', 1, 4, undefined, { velocity: 0.73 }],
  ['D5', 1, 3, undefined, { velocity: 0.69 }],
  ['C5', 1, 2, undefined, { velocity: 0.69 }],
  // Compás 100
  ['D5', 2, 3, undefined, { velocity: 0.73 }],
  ['A4', 1, 2, undefined, { velocity: 0.69 }],
  // Compás 101
  ['Bb4', 1, 3, undefined, { velocity: 0.73 }],
  ['C5', 1, 4, undefined, { velocity: 0.69 }],
  ['D5', 1, 5, undefined, { velocity: 0.69 }],
  // Compás 102
  ['Eb5', 2, 2, undefined, { velocity: 0.73 }],
  ['Bb4', 1, 1, undefined, { velocity: 0.69 }],
  // Compás 103
  ['G4', 1, 5, undefined, { velocity: 0.73 }],
  ['C5', 1, 1, undefined, { velocity: 0.69 }],
  ['Eb5', 1, 3, undefined, { velocity: 0.69 }],
  // Compás 104
  ['D5', 3, 2, undefined, { velocity: 0.73 }],
  // Compás 105
  ['G5', 2, 5, undefined, { velocity: 0.73 }],
  ['F5', 1, 4, undefined, { velocity: 0.69 }],
  // Compás 106
  ['F5', 1, 4, undefined, { velocity: 0.73 }],
  ['Eb5', 1, 3, undefined, { velocity: 0.69 }],
  ['D5', 1, 2, undefined, { velocity: 0.69 }],
  // Compás 107
  ['Eb5', 2, 3, undefined, { velocity: 0.73 }],
  ['C5', 1, 1, undefined, { velocity: 0.69 }],
  // Compás 108
  ['D5', 2, 2, undefined, { velocity: 0.73 }],
  ['A4', 1, 1, undefined, { velocity: 0.69 }],
  // Compás 109
  ['C5', 1, 3, undefined, { velocity: 0.73 }],
  ['Bb4', 1, 2, undefined, { velocity: 0.69 }],
  ['A4', 1, 1, undefined, { velocity: 0.69 }],
  // Compás 110
  ['Bb4', 1, 2, undefined, { velocity: 0.73 }],
  ['G4', 1, 1, undefined, { velocity: 0.69 }],
  ['Eb4', 1, 5, undefined, { velocity: 0.69 }],
  // Compás 111
  ['F#4', 1, 1, undefined, { velocity: 0.73 }],
  ['A4', 1, 3, undefined, { velocity: 0.69 }],
  ['D5', 1, 4, undefined, { velocity: 0.69 }],
  // Compás 112
  ['G4', 3, 1, undefined, { velocity: 0.73 }],
  // Compás 113
  ['E4', 1, 5, '👑 Grandioso Am', { velocity: 0.75 }],
  ['A4', 1, 1, undefined, { velocity: 0.71 }],
  ['C5', 1, 3, undefined, { velocity: 0.71 }],
  // Compás 114
  ['E5', 2, 5, undefined, { velocity: 0.75 }],
  ['D5', 1, 4, undefined, { velocity: 0.71 }],
  // Compás 115
  ['C5', 1, 3, undefined, { velocity: 0.75 }],
  ['B4', 1, 2, undefined, { velocity: 0.71 }],
  ['C5', 1, 3, undefined, { velocity: 0.71 }],
  // Compás 116
  ['A4', 3, 1, undefined, { velocity: 0.75 }],
  // Compás 117
  ['A4', 1, 1, undefined, { velocity: 0.75 }],
  ['C5', 1, 3, undefined, { velocity: 0.71 }],
  ['E5', 1, 5, undefined, { velocity: 0.71 }],
  // Compás 118
  ['G5', 2, 1, undefined, { velocity: 0.75 }],
  ['F5', 1, 4, undefined, { velocity: 0.71 }],
  // Compás 119
  ['E5', 1, 3, undefined, { velocity: 0.75 }],
  ['D5', 1, 2, undefined, { velocity: 0.71 }],
  ['C5', 1, 1, undefined, { velocity: 0.71 }],
  // Compás 120
  ['E5', 3, 3, undefined, { velocity: 0.75 }],
  // Compás 121
  ['F5', 1, 4, undefined, { velocity: 0.75 }],
  ['E5', 1, 3, undefined, { velocity: 0.71 }],
  ['D5', 1, 2, undefined, { velocity: 0.71 }],
  // Compás 122
  ['E5', 2, 3, undefined, { velocity: 0.75 }],
  ['C5', 1, 1, undefined, { velocity: 0.71 }],
  // Compás 123
  ['B4', 1, 4, undefined, { velocity: 0.75 }],
  ['A4', 1, 3, undefined, { velocity: 0.71 }],
  ['Ab4', 1, 2, undefined, { velocity: 0.71 }],
  // Compás 124
  ['B4', 3, 4, undefined, { velocity: 0.75 }],
  // Compás 125
  ['C5', 1, 5, undefined, { velocity: 0.75 }],
  ['B4', 1, 4, undefined, { velocity: 0.71 }],
  ['A4', 1, 3, undefined, { velocity: 0.71 }],
  // Compás 126
  ['B4', 1, 4, undefined, { velocity: 0.75 }],
  ['A4', 1, 3, undefined, { velocity: 0.71 }],
  ['Ab4', 1, 2, undefined, { velocity: 0.71 }],
  // Compás 127
  ['A4', 1, 3, undefined, { velocity: 0.75 }],
  ['Ab4', 1, 2, undefined, { velocity: 0.71 }],
  ['E4', 1, 1, undefined, { velocity: 0.71 }],
  // Compás 128
  ['A4', 3, 5, undefined, { velocity: 0.75 }],
  // Compás 129
  ['E5', 1, 1, '🌌 Transición', { velocity: 0.75 }],
  ['C5', 1, 5, undefined, { velocity: 0.71 }],
  ['A4', 1, 3, undefined, { velocity: 0.71 }],
  // Compás 130
  ['G5', 2, 5, undefined, { velocity: 0.73 }],
  ['E5', 1, 3, undefined, { velocity: 0.69 }],
  // Compás 131
  ['F5', 1, 4, undefined, { velocity: 0.72 }],
  ['C5', 1, 1, undefined, { velocity: 0.68 }],
  ['A4', 1, 5, undefined, { velocity: 0.68 }],
  // Compás 132
  ['E5', 2, 1, undefined, { velocity: 0.7 }],
  ['B4', 1, 5, undefined, { velocity: 0.66 }],
  // Compás 133
  ['C5', 1, 2, undefined, { velocity: 0.69 }],
  ['E5', 1, 4, undefined, { velocity: 0.65 }],
  ['A5', 1, 5, undefined, { velocity: 0.65 }],
  // Compás 134
  ['F5', 2, 3, undefined, { velocity: 0.68 }],
  ['D5', 1, 1, undefined, { velocity: 0.64 }],
  // Compás 135
  ['D5', 1, 1, undefined, { velocity: 0.66 }],
  ['B4', 1, 5, undefined, { velocity: 0.62 }],
  ['G4', 1, 3, undefined, { velocity: 0.62 }],
  // Compás 136
  ['E5', 3, 5, undefined, { velocity: 0.65 }],
  // Compás 137
  ['Eb5', 1, 4, undefined, { velocity: 0.63 }],
  ['Bb4', 1, 1, undefined, { velocity: 0.59 }],
  ['G4', 1, 5, undefined, { velocity: 0.59 }],
  // Compás 138
  ['C5', 2, 1, undefined, { velocity: 0.61 }],
  ['G4', 1, 5, undefined, { velocity: 0.57 }],
  // Compás 139
  ['Bb4', 1, 1, undefined, { velocity: 0.6 }],
  ['D5', 1, 3, undefined, { velocity: 0.56 }],
  ['G5', 1, 4, undefined, { velocity: 0.56 }],
  // Compás 140
  ['F#5', 2, 3, undefined, { velocity: 0.58 }],
  ['D5', 1, 1, undefined, { velocity: 0.54 }],
  // Compás 141
  ['Eb5', 1, 2, undefined, { velocity: 0.57 }],
  ['C5', 1, 1, undefined, { velocity: 0.53 }],
  ['A4', 1, 5, undefined, { velocity: 0.53 }],
  // Compás 142
  ['D5', 1, 1, undefined, { velocity: 0.55 }],
  ['A4', 1, 5, undefined, { velocity: 0.51 }],
  ['F#4', 1, 3, undefined, { velocity: 0.51 }],
  // Compás 143
  ['C5', 1, 4, undefined, { velocity: 0.54 }],
  ['A4', 1, 2, undefined, { velocity: 0.5 }],
  ['F#4', 1, 1, undefined, { velocity: 0.5 }],
  // Compás 144
  ['A4', 3, 3, undefined, { velocity: 0.53 }],
  // Compás 145
  ['D4', 1, 2, '🎠 Retorno Vals A', { velocity: 0.57 }],
  ['G4', 1, 5, undefined, { velocity: 0.53 }],
  ['Bb4', 1, 1, undefined, { velocity: 0.53 }],
  // Compás 146
  ['D5', 2, 3, undefined, { velocity: 0.57 }],
  ['C5', 1, 2, undefined, { velocity: 0.53 }],
  // Compás 147
  ['Bb4', 1, 1, undefined, { velocity: 0.57 }],
  ['A4', 1, 4, undefined, { velocity: 0.53 }],
  ['Bb4', 1, 5, undefined, { velocity: 0.53 }],
  // Compás 148
  ['G4', 3, 3, undefined, { velocity: 0.57 }],
  // Compás 149
  ['G4', 1, 3, undefined, { velocity: 0.57 }],
  ['Bb4', 1, 5, undefined, { velocity: 0.53 }],
  ['D5', 1, 1, undefined, { velocity: 0.53 }],
  // Compás 150
  ['F5', 2, 3, undefined, { velocity: 0.57 }],
  ['Eb5', 1, 2, undefined, { velocity: 0.53 }],
  // Compás 151
  ['D5', 1, 1, undefined, { velocity: 0.57 }],
  ['C5', 1, 4, undefined, { velocity: 0.53 }],
  ['Bb4', 1, 3, undefined, { velocity: 0.53 }],
  // Compás 152
  ['D5', 3, 5, undefined, { velocity: 0.57 }],
  // Compás 153
  ['Eb5', 1, 2, undefined, { velocity: 0.57 }],
  ['D5', 1, 1, undefined, { velocity: 0.53 }],
  ['C5', 1, 4, undefined, { velocity: 0.53 }],
  // Compás 154
  ['D5', 2, 5, undefined, { velocity: 0.57 }],
  ['Bb4', 1, 3, undefined, { velocity: 0.53 }],
  // Compás 155
  ['A4', 1, 2, undefined, { velocity: 0.57 }],
  ['G4', 1, 1, undefined, { velocity: 0.53 }],
  ['F#4', 1, 4, undefined, { velocity: 0.53 }],
  // Compás 156
  ['A4', 3, 5, undefined, { velocity: 0.57 }],
  // Compás 157
  ['Bb4', 1, 2, undefined, { velocity: 0.57 }],
  ['A4', 1, 1, undefined, { velocity: 0.53 }],
  ['G4', 1, 4, undefined, { velocity: 0.53 }],
  // Compás 158
  ['A4', 1, 5, undefined, { velocity: 0.57 }],
  ['G4', 1, 4, undefined, { velocity: 0.53 }],
  ['F#4', 1, 3, undefined, { velocity: 0.53 }],
  // Compás 159
  ['G4', 1, 4, undefined, { velocity: 0.57 }],
  ['F#4', 1, 3, undefined, { velocity: 0.53 }],
  ['D4', 1, 1, undefined, { velocity: 0.53 }],
  // Compás 160
  ['G4', 3, 5, undefined, { velocity: 0.57 }],
  // Compás 161 (Coda)
  ['D4', 1, 1, '🕰️ Coda', { velocity: 0.59 }],
  ['G4', 1, 5, undefined, { velocity: 0.55 }],
  ['Bb4', 1, 1, undefined, { velocity: 0.55 }],
  // Compás 162 (Coda)
  ['C5', 2, 2, undefined, { velocity: 0.57 }],
  ['G4', 1, 1, undefined, { velocity: 0.53 }],
  // Compás 163 (Coda)
  ['F#4', 2, 4, undefined, { velocity: 0.55 }],
  ['D4', 1, 2, undefined, { velocity: 0.51 }],
  // Compás 164 (Coda)
  ['G4', 3, 5, undefined, { velocity: 0.54 }],
  // Compás 165 (Coda)
  ['G4', 1, 5, undefined, { velocity: 0.52 }],
  ['Bb4', 1, 1, undefined, { velocity: 0.48 }],
  ['Eb5', 1, 5, undefined, { velocity: 0.48 }],
  // Compás 166 (Coda)
  ['C5', 2, 3, undefined, { velocity: 0.5 }],
  ['G4', 1, 2, undefined, { velocity: 0.46 }],
  // Compás 167 (Coda)
  ['A4', 1, 3, undefined, { velocity: 0.48 }],
  ['F#4', 1, 1, undefined, { velocity: 0.44 }],
  ['D4', 1, 5, undefined, { velocity: 0.44 }],
  // Compás 168 (Coda)
  ['Bb4', 3, 1, undefined, { velocity: 0.46 }],
  // Compás 169 (Coda)
  ['G4', 1, 5, undefined, { velocity: 0.45 }],
  ['Bb4', 1, 1, undefined, { velocity: 0.41 }],
  ['D5', 1, 3, undefined, { velocity: 0.41 }],
  // Compás 170 (Coda)
  ['G5', 2, 4, undefined, { velocity: 0.43 }],
  ['D5', 1, 1, undefined, { velocity: 0.39 }],
  // Compás 171 (Coda)
  ['Eb5', 2, 2, undefined, { velocity: 0.41 }],
  ['C5', 1, 1, undefined, { velocity: 0.37 }],
  // Compás 172 (Coda)
  ['F#5', 2, 5, undefined, { velocity: 0.39 }],
  ['D5', 1, 3, undefined, { velocity: 0.35 }],
  // Compás 173 (Coda)
  ['G5', 3, 4, undefined, { velocity: 0.37 }],
  // Compás 174 (Coda)
  ['Eb5', 1, 2, undefined, { velocity: 0.36 }],
  ['C5', 1, 1, undefined, { velocity: 0.32 }],
  ['G4', 1, 5, undefined, { velocity: 0.32 }],
  // Compás 175 (Coda)
  ['F#4', 1, 4, undefined, { velocity: 0.34 }],
  ['A4', 2, 5, undefined, { velocity: 0.3 }],
  // Compás 176 (Coda)
  ['G4', 3, 4, '🎠', { velocity: 0.32, pedal: true }],
];

export const CASTILLO_AMBULANTE_MEDIUM_ITEMS: SongStepInput[] = [
  // Compás 1 (Intro)
  [['G3', 'D4'], 1, [3, 2], 'Gi-', { velocity: 0.49, pedal: true }],
  [['D4', 'G4'], 1, [1, 5], 'ra', { velocity: 0.42, pedal: false, hands: ['left', 'right'] }],
  [['D4', 'Bb4'], 1, [1, 1], 'ya', { velocity: 0.42, pedal: false, hands: ['left', 'right'] }],
  // Compás 2 (Intro)
  [['G3', 'D5'], 1, [5, 3], undefined, { velocity: 0.5, pedal: true }],
  ['D4', 1, 1, undefined, { velocity: 0.43, pedal: false, hands: ['left'] }],
  [['D4', 'C5'], 1, [1, 3], undefined, { velocity: 0.43, pedal: false, hands: ['left', 'right'] }],
  // Compás 3 (Intro)
  [['C3', 'Bb4'], 1, [5, 2], undefined, { velocity: 0.52, pedal: true }],
  [['G3', 'A4'], 1, [1, 1], undefined, { velocity: 0.45, pedal: false }],
  [['C4', 'Bb4'], 1, [2, 2], undefined, { velocity: 0.45, pedal: false, hands: ['left', 'right'] }],
  // Compás 4 (Intro)
  [['G3', 'G4'], 1, [5, 1], undefined, { velocity: 0.53, pedal: true }],
  ['D4', 1, 1, undefined, { velocity: 0.46, pedal: false, hands: ['left'] }],
  ['D4', 1, 1, undefined, { velocity: 0.46, pedal: false, hands: ['left'] }],
  // Compás 5 (Intro)
  [['G3', 'G4'], 1, [5, 2], undefined, { velocity: 0.54, pedal: true }],
  [['D4', 'Bb4'], 1, [1, 4], undefined, { velocity: 0.47, pedal: false, hands: ['left', 'right'] }],
  [['D4', 'D5'], 1, [1, 5], undefined, { velocity: 0.47, pedal: false, hands: ['left', 'right'] }],
  // Compás 6 (Intro)
  [['C3', 'F5'], 1, [5, 1], undefined, { velocity: 0.55, pedal: true }],
  ['G3', 1, 1, undefined, { velocity: 0.48, pedal: false }],
  [['C4', 'Eb5'], 1, [2, 3], undefined, { velocity: 0.48, pedal: false, hands: ['left', 'right'] }],
  // Compás 7 (Intro)
  [['D3', 'D5'], 1, [5, 2], undefined, { velocity: 0.56, pedal: false }],
  [['A3', 'C5'], 1, [1, 1], undefined, { velocity: 0.49, pedal: false, hands: ['left', 'right'] }],
  [['D4', 'Bb4'], 1, [2, 4], undefined, { velocity: 0.49, pedal: false, hands: ['left', 'right'] }],
  // Compás 8 (Intro)
  [['D3', 'D5'], 1, [5, 5], undefined, { velocity: 0.58, pedal: false }],
  ['A3', 1, 1, undefined, { velocity: 0.51, pedal: false, hands: ['left'] }],
  ['D4', 1, 2, undefined, { velocity: 0.51, pedal: false, hands: ['left'] }],
  // Compás 9 (Intro)
  [['G3', 'D4'], 1, [5, 2], undefined, { velocity: 0.59, pedal: true }],
  [['D4', 'G4'], 1, [1, 5], undefined, { velocity: 0.52, pedal: false, hands: ['left', 'right'] }],
  [['D4', 'Bb4'], 1, [1, 1], undefined, { velocity: 0.52, pedal: false, hands: ['left', 'right'] }],
  // Compás 10 (Intro)
  [['Eb3', 'Eb5'], 1, [5, 5], undefined, { velocity: 0.6, pedal: true }],
  ['Bb3', 1, 1, undefined, { velocity: 0.53, pedal: false, hands: ['left'] }],
  [['Eb4', 'D5'], 1, [2, 3], undefined, { velocity: 0.53, pedal: false, hands: ['left', 'right'] }],
  // Compás 11 (Intro)
  [['C3', 'C5'], 1, [5, 2], undefined, { velocity: 0.61, pedal: true }],
  [['G3', 'Bb4'], 1, [1, 1], undefined, { velocity: 0.54, pedal: false }],
  [['C4', 'A4'], 1, [2, 4], undefined, { velocity: 0.54, pedal: false, hands: ['left', 'right'] }],
  // Compás 12 (Intro)
  [['D3', 'A4'], 1, [5, 4], undefined, { velocity: 0.62, pedal: false }],
  ['A3', 1, 1, undefined, { velocity: 0.55, pedal: false, hands: ['left'] }],
  [['D4', 'F#4'], 1, [2, 2], undefined, { velocity: 0.55, pedal: false, hands: ['left', 'right'] }],
  // Compás 13 (Intro)
  [['G3', 'G4'], 1, [5, 3], undefined, { velocity: 0.64, pedal: true }],
  [['D4', 'Bb4'], 1, [1, 5], undefined, { velocity: 0.57, pedal: false, hands: ['left', 'right'] }],
  [['D4', 'D5'], 1, [1, 1], undefined, { velocity: 0.57, pedal: false, hands: ['left', 'right'] }],
  // Compás 14 (Intro)
  [['D3', 'C5'], 1, [5, 4], undefined, { velocity: 0.65, pedal: false }],
  [['A3', 'A4'], 1, [1, 2], undefined, { velocity: 0.58, pedal: false, hands: ['left', 'right'] }],
  [['D4', 'F#4'], 1, [2, 1], undefined, { velocity: 0.58, pedal: false, hands: ['left', 'right'] }],
  // Compás 15 (Intro)
  [['D3', 'D4'], 1, [5, 5], undefined, { velocity: 0.66, pedal: false }],
  [['A3', 'F#4'], 1, [1, 1], undefined, { velocity: 0.59, pedal: false, hands: ['left', 'right'] }],
  [['D4', 'A4'], 1, [2, 3], undefined, { velocity: 0.59, pedal: false, hands: ['left', 'right'] }],
  // Compás 16 (Intro)
  [['D3', 'D5'], 1, [5, 4], undefined, { velocity: 0.67, pedal: false }],
  ['A3', 1, 1, undefined, { velocity: 0.6, pedal: false, hands: ['left'] }],
  ['D4', 1, 2, undefined, { velocity: 0.6, pedal: false, hands: ['left'] }],
  // Compás 17
  [['G3', 'D4'], 1, [5, 2], '✨ Vals A', { velocity: 0.68, pedal: true }],
  [['Bb3', 'D4', 'G4'], 1, [5, 3, 5], undefined, { velocity: 0.61, pedal: false, hands: ['left', 'left', 'right'] }],
  [['Bb3', 'D4', 'Bb4'], 1, [5, 3, 1], undefined, { velocity: 0.61, pedal: false, hands: ['left', 'left', 'right'] }],
  // Compás 18
  [['G3', 'D5'], 1, [4, 3], undefined, { velocity: 0.68, pedal: true }],
  [['Bb3', 'D4'], 1, [5, 3], undefined, { velocity: 0.61, pedal: false, hands: ['left', 'left'] }],
  [['Bb3', 'D4', 'C5'], 1, [5, 3, 3], undefined, { velocity: 0.61, pedal: false, hands: ['left', 'left', 'right'] }],
  // Compás 19
  [['C3', 'Bb4'], 1, [4, 2], undefined, { velocity: 0.68, pedal: true }],
  [['Eb3', 'G3', 'C4', 'A4'], 1, [5, 3, 1, 1], undefined, { velocity: 0.61, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  [['Eb3', 'G3', 'C4', 'Bb4'], 1, [5, 3, 1, 2], undefined, { velocity: 0.61, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 20
  [['G3', 'G4'], 1, [3, 1], undefined, { velocity: 0.68, pedal: true }],
  [['Bb3', 'D4'], 1, [5, 3], undefined, { velocity: 0.61, pedal: false, hands: ['left', 'left'] }],
  [['Bb3', 'D4'], 1, [5, 3], undefined, { velocity: 0.61, pedal: false, hands: ['left', 'left'] }],
  // Compás 21
  [['G3', 'G4'], 1, [4, 2], undefined, { velocity: 0.68, pedal: true }],
  [['Bb3', 'D4', 'Bb4'], 1, [5, 3, 4], undefined, { velocity: 0.61, pedal: false, hands: ['left', 'left', 'right'] }],
  [['Bb3', 'D4', 'D5'], 1, [5, 3, 5], undefined, { velocity: 0.61, pedal: false, hands: ['left', 'left', 'right'] }],
  // Compás 22
  [['F3', 'F5'], 1, [4, 1], undefined, { velocity: 0.68, pedal: true }],
  [['A3', 'C4', 'F4'], 1, [5, 3, 1], undefined, { velocity: 0.61, pedal: false, hands: ['left', 'left', 'left'] }],
  [['A3', 'C4', 'F4', 'Eb5'], 1, [5, 3, 1, 3], undefined, { velocity: 0.61, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 23
  [['Bb2', 'D5'], 1, [4, 2], undefined, { velocity: 0.68, pedal: true }],
  [['D3', 'F3', 'Bb3', 'C5'], 1, [5, 3, 1, 1], undefined, { velocity: 0.61, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  [['D3', 'F3', 'Bb3', 'Bb4'], 1, [5, 3, 1, 4], undefined, { velocity: 0.61, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 24
  [['D3', 'D5'], 1, [5, 5], undefined, { velocity: 0.68, pedal: false }],
  [['F#3', 'A3', 'D4'], 1, [5, 3, 1], undefined, { velocity: 0.61, pedal: false, hands: ['left', 'left', 'left'] }],
  [['F#3', 'A3', 'D4'], 1, [5, 3, 1], undefined, { velocity: 0.61, pedal: false, hands: ['left', 'left', 'left'] }],
  // Compás 25
  [['Eb3', 'Eb5'], 1, [4, 3], undefined, { velocity: 0.68, pedal: true }],
  [['G3', 'Bb3', 'Eb4', 'D5'], 1, [5, 3, 1, 2], undefined, { velocity: 0.61, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  [['G3', 'Bb3', 'Eb4', 'C5'], 1, [5, 3, 1, 1], undefined, { velocity: 0.61, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 26
  [['C3', 'D5'], 1, [4, 2], undefined, { velocity: 0.68, pedal: true }],
  [['Eb3', 'G3', 'C4'], 1, [5, 3, 1], undefined, { velocity: 0.61, pedal: false, hands: ['left', 'left', 'left'] }],
  [['Eb3', 'G3', 'C4', 'Bb4'], 1, [5, 3, 1, 2], undefined, { velocity: 0.61, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 27
  [['G3', 'A4'], 1, [3, 1], undefined, { velocity: 0.68, pedal: false }],
  [['Bb3', 'D4', 'G4'], 1, [5, 3, 4], undefined, { velocity: 0.61, pedal: false, hands: ['left', 'left', 'right'] }],
  [['Bb3', 'D4', 'F#4'], 1, [5, 3, 3], undefined, { velocity: 0.61, pedal: false, hands: ['left', 'left', 'right'] }],
  // Compás 28
  [['D3', 'A4'], 1, [4, 5], undefined, { velocity: 0.68, pedal: false }],
  [['F#3', 'A3', 'D4'], 1, [5, 3, 1], undefined, { velocity: 0.61, pedal: false, hands: ['left', 'left', 'left'] }],
  [['F#3', 'A3', 'D4'], 1, [5, 3, 1], undefined, { velocity: 0.61, pedal: false, hands: ['left', 'left', 'left'] }],
  // Compás 29
  [['G3', 'Bb4'], 1, [4, 2], undefined, { velocity: 0.68, pedal: true }],
  [['Bb3', 'D4', 'A4'], 1, [5, 3, 1], undefined, { velocity: 0.61, pedal: false, hands: ['left', 'left', 'right'] }],
  [['Bb3', 'D4', 'G4'], 1, [5, 3, 4], undefined, { velocity: 0.61, pedal: false, hands: ['left', 'left', 'right'] }],
  // Compás 30
  [['C3', 'A4'], 1, [4, 5], undefined, { velocity: 0.68, pedal: false }],
  [['Eb3', 'G3', 'C4', 'G4'], 1, [5, 3, 1, 4], undefined, { velocity: 0.61, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  [['Eb3', 'G3', 'C4', 'F#4'], 1, [5, 3, 1, 3], undefined, { velocity: 0.61, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 31
  [['D3', 'G4'], 1, [3, 4], undefined, { velocity: 0.68, pedal: false }],
  [['F#3', 'A3', 'D4', 'F#4'], 1, [5, 3, 1, 3], undefined, { velocity: 0.61, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  [['F#3', 'A3', 'D4'], 1, [5, 3, 1], undefined, { velocity: 0.61, pedal: false, hands: ['left', 'left', 'right'] }],
  // Compás 32
  [['G3', 'G4'], 1, [4, 5], undefined, { velocity: 0.68, pedal: true }],
  [['Bb3', 'D4'], 1, [5, 3], undefined, { velocity: 0.61, pedal: false, hands: ['left', 'left'] }],
  [['Bb3', 'D4'], 1, [5, 3], undefined, { velocity: 0.61, pedal: false, hands: ['left', 'left'] }],
  // Compás 33
  [['G3', 'D4'], 1, [4, 2], '💫 Vals A (rep.)', { velocity: 0.76, pedal: true }],
  [['Bb3', 'D4', 'G4'], 1, [5, 3, 5], undefined, { velocity: 0.69, pedal: false, hands: ['left', 'left', 'right'] }],
  [['Bb3', 'D4', 'Bb4'], 1, [5, 3, 1], undefined, { velocity: 0.69, pedal: false, hands: ['left', 'left', 'right'] }],
  // Compás 34
  [['G3', 'D5'], 1, [4, 3], undefined, { velocity: 0.76, pedal: true }],
  [['Bb3', 'D4'], 1, [5, 3], undefined, { velocity: 0.69, pedal: false, hands: ['left', 'left'] }],
  [['Bb3', 'D4', 'C5'], 1, [5, 3, 3], undefined, { velocity: 0.69, pedal: false, hands: ['left', 'left', 'right'] }],
  // Compás 35
  [['C3', 'Bb4'], 1, [4, 2], undefined, { velocity: 0.76, pedal: true }],
  [['Eb3', 'G3', 'C4', 'A4'], 1, [5, 3, 1, 1], undefined, { velocity: 0.69, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  [['Eb3', 'G3', 'C4', 'Bb4'], 1, [5, 3, 1, 2], undefined, { velocity: 0.69, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 36
  [['G3', 'G4'], 1, [3, 1], undefined, { velocity: 0.76, pedal: true }],
  [['Bb3', 'D4'], 1, [5, 3], undefined, { velocity: 0.69, pedal: false, hands: ['left', 'left'] }],
  [['Bb3', 'D4'], 1, [5, 3], undefined, { velocity: 0.69, pedal: false, hands: ['left', 'left'] }],
  // Compás 37
  [['G3', 'G4'], 1, [4, 2], undefined, { velocity: 0.76, pedal: true }],
  [['Bb3', 'D4', 'Bb4'], 1, [5, 3, 4], undefined, { velocity: 0.69, pedal: false, hands: ['left', 'left', 'right'] }],
  [['Bb3', 'D4', 'D5'], 1, [5, 3, 5], undefined, { velocity: 0.69, pedal: false, hands: ['left', 'left', 'right'] }],
  // Compás 38
  [['F3', 'F5'], 1, [4, 1], undefined, { velocity: 0.76, pedal: true }],
  [['A3', 'C4', 'F4'], 1, [5, 3, 1], undefined, { velocity: 0.69, pedal: false, hands: ['left', 'left', 'left'] }],
  [['A3', 'C4', 'F4', 'Eb5'], 1, [5, 3, 1, 3], undefined, { velocity: 0.69, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 39
  [['Bb2', 'D5'], 1, [4, 2], undefined, { velocity: 0.76, pedal: true }],
  [['D3', 'F3', 'Bb3', 'C5'], 1, [5, 3, 1, 1], undefined, { velocity: 0.69, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  [['D3', 'F3', 'Bb3', 'Bb4'], 1, [5, 3, 1, 4], undefined, { velocity: 0.69, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 40
  [['D3', 'D5'], 1, [5, 5], undefined, { velocity: 0.76, pedal: false }],
  [['F#3', 'A3', 'D4'], 1, [5, 3, 1], undefined, { velocity: 0.69, pedal: false, hands: ['left', 'left', 'left'] }],
  [['F#3', 'A3', 'D4'], 1, [5, 3, 1], undefined, { velocity: 0.69, pedal: false, hands: ['left', 'left', 'left'] }],
  // Compás 41
  [['Eb3', 'Eb5'], 1, [4, 3], undefined, { velocity: 0.76, pedal: true }],
  [['G3', 'Bb3', 'Eb4', 'D5'], 1, [5, 3, 1, 2], undefined, { velocity: 0.69, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  [['G3', 'Bb3', 'Eb4', 'C5'], 1, [5, 3, 1, 1], undefined, { velocity: 0.69, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 42
  [['C3', 'D5'], 1, [4, 2], undefined, { velocity: 0.76, pedal: true }],
  [['Eb3', 'G3', 'C4'], 1, [5, 3, 1], undefined, { velocity: 0.69, pedal: false, hands: ['left', 'left', 'left'] }],
  [['Eb3', 'G3', 'C4', 'Bb4'], 1, [5, 3, 1, 2], undefined, { velocity: 0.69, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 43
  [['G3', 'A4'], 1, [3, 1], undefined, { velocity: 0.76, pedal: false }],
  [['Bb3', 'D4', 'G4'], 1, [5, 3, 4], undefined, { velocity: 0.69, pedal: false, hands: ['left', 'left', 'right'] }],
  [['Bb3', 'D4', 'F#4'], 1, [5, 3, 3], undefined, { velocity: 0.69, pedal: false, hands: ['left', 'left', 'right'] }],
  // Compás 44
  [['D3', 'A4'], 1, [4, 5], undefined, { velocity: 0.76, pedal: false }],
  [['F#3', 'A3', 'D4'], 1, [5, 3, 1], undefined, { velocity: 0.69, pedal: false, hands: ['left', 'left', 'left'] }],
  [['F#3', 'A3', 'D4'], 1, [5, 3, 1], undefined, { velocity: 0.69, pedal: false, hands: ['left', 'left', 'left'] }],
  // Compás 45
  [['G3', 'Bb4'], 1, [4, 2], undefined, { velocity: 0.76, pedal: true }],
  [['Bb3', 'D4', 'A4'], 1, [5, 3, 1], undefined, { velocity: 0.69, pedal: false, hands: ['left', 'left', 'right'] }],
  [['Bb3', 'D4', 'G4'], 1, [5, 3, 4], undefined, { velocity: 0.69, pedal: false, hands: ['left', 'left', 'right'] }],
  // Compás 46
  [['C3', 'A4'], 1, [4, 5], undefined, { velocity: 0.76, pedal: false }],
  [['Eb3', 'G3', 'C4', 'G4'], 1, [5, 3, 1, 4], undefined, { velocity: 0.69, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  [['Eb3', 'G3', 'C4', 'F#4'], 1, [5, 3, 1, 3], undefined, { velocity: 0.69, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 47
  [['D3', 'G4'], 1, [3, 4], undefined, { velocity: 0.76, pedal: false }],
  [['F#3', 'A3', 'D4', 'F#4'], 1, [5, 3, 1, 3], undefined, { velocity: 0.69, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  [['F#3', 'A3', 'D4'], 1, [5, 3, 1], undefined, { velocity: 0.69, pedal: false, hands: ['left', 'left', 'right'] }],
  // Compás 48
  [['G3', 'G4'], 1, [4, 5], undefined, { velocity: 0.76, pedal: true }],
  [['Bb3', 'D4'], 1, [5, 3], undefined, { velocity: 0.69, pedal: false, hands: ['left', 'left'] }],
  [['Bb3', 'D4'], 1, [5, 3], undefined, { velocity: 0.69, pedal: false, hands: ['left', 'left'] }],
  // Compás 49
  [['Bb2', 'F4'], 1, [4, 2], '🎪 Vals B', { velocity: 0.66, pedal: false, staccato: true }],
  [['D3', 'F3', 'Bb3', 'Bb4'], 1, [5, 3, 1, 5], undefined, { velocity: 0.59, pedal: false, staccato: true, hands: ['left', 'left', 'left', 'right'] }],
  [['D3', 'F3', 'Bb3', 'D5'], 1, [5, 3, 1, 1], undefined, { velocity: 0.59, pedal: false, staccato: true, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 50
  [['F3', 'C5'], 1, [3, 4], undefined, { velocity: 0.66, pedal: false, staccato: true }],
  [['A3', 'C4', 'F4', 'A4'], 1, [5, 3, 1, 2], undefined, { velocity: 0.59, pedal: false, staccato: true, hands: ['left', 'left', 'left', 'right'] }],
  [['A3', 'C4', 'F4'], 1, [5, 3, 1], undefined, { velocity: 0.59, pedal: false, staccato: true, hands: ['left', 'left', 'right'] }],
  // Compás 51
  [['G3', 'G4'], 1, [3, 2], undefined, { velocity: 0.66, pedal: false, staccato: true }],
  [['Bb3', 'D4', 'Bb4'], 1, [5, 3, 4], undefined, { velocity: 0.59, pedal: false, staccato: true, hands: ['left', 'left', 'right'] }],
  [['Bb3', 'D4', 'D5'], 1, [5, 3, 5], undefined, { velocity: 0.59, pedal: false, staccato: true, hands: ['left', 'left', 'right'] }],
  // Compás 52
  [['D3', 'A4'], 1, [4, 1], undefined, { velocity: 0.66, pedal: false, staccato: true }],
  [['F3', 'A3', 'D4'], 1, [5, 3, 1], undefined, { velocity: 0.59, pedal: false, staccato: true, hands: ['left', 'left', 'left'] }],
  [['F3', 'A3', 'D4', 'F4'], 1, [5, 3, 1, 2], undefined, { velocity: 0.59, pedal: false, staccato: true, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 53
  [['Eb3', 'G4'], 1, [3, 3], undefined, { velocity: 0.66, pedal: false, staccato: true }],
  [['G3', 'Bb3', 'Eb4', 'Bb4'], 1, [5, 3, 1, 5], undefined, { velocity: 0.59, pedal: false, staccato: true, hands: ['left', 'left', 'left', 'right'] }],
  [['G3', 'Bb3', 'Eb4', 'Eb5'], 1, [5, 3, 1, 1], undefined, { velocity: 0.59, pedal: false, staccato: true, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 54
  [['Bb2', 'D5'], 1, [4, 4], undefined, { velocity: 0.66, pedal: false, staccato: true }],
  [['D3', 'F3', 'Bb3', 'Bb4'], 1, [5, 3, 1, 2], undefined, { velocity: 0.59, pedal: false, staccato: true, hands: ['left', 'left', 'left', 'right'] }],
  [['D3', 'F3', 'Bb3', 'F4'], 1, [5, 3, 1, 1], undefined, { velocity: 0.59, pedal: false, staccato: true, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 55
  [['C3', 'G4'], 1, [3, 2], undefined, { velocity: 0.66, pedal: false, staccato: true }],
  [['Eb3', 'G3', 'C4', 'Eb4'], 1, [5, 3, 1, 1], undefined, { velocity: 0.59, pedal: false, staccato: true, hands: ['left', 'left', 'left', 'right'] }],
  [['Eb3', 'G3', 'C4'], 1, [5, 3, 5], undefined, { velocity: 0.59, pedal: false, staccato: true }],
  // Compás 56
  [['F3', 'F4'], 1, [4, 1], undefined, { velocity: 0.66, pedal: false, staccato: true }],
  [['A3', 'C4', 'F4'], 1, [5, 3, 1], undefined, { velocity: 0.59, pedal: false, staccato: true, hands: ['left', 'left', 'left'] }],
  [['A3', 'F4', 'C4'], 1, [5, 1, 2], undefined, { velocity: 0.59, pedal: false, staccato: true, hands: ['left', 'left', 'right'] }],
  // Compás 57
  [['Bb2', 'D5'], 0.5, [4, 5], undefined, { velocity: 0.66, pedal: false, staccato: true }],
  ['C5', 0.5, 4, undefined, { velocity: 0.59 }],
  [['D3', 'F3', 'Bb3', 'Bb4'], 1, [5, 3, 1, 3], undefined, { velocity: 0.59, pedal: false, staccato: true, hands: ['left', 'left', 'left', 'right'] }],
  [['D3', 'F3', 'Bb3', 'D5'], 1, [5, 3, 1, 5], undefined, { velocity: 0.59, pedal: false, staccato: true, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 58
  [['F3', 'C5'], 0.5, [3, 4], undefined, { velocity: 0.66, pedal: false, staccato: true }],
  ['Bb4', 0.5, 3, undefined, { velocity: 0.59 }],
  [['A3', 'C4', 'F4', 'A4'], 1, [5, 3, 1, 2], undefined, { velocity: 0.59, pedal: false, staccato: true, hands: ['left', 'left', 'left', 'right'] }],
  [['A3', 'C4', 'F4', 'C5'], 1, [5, 3, 1, 4], undefined, { velocity: 0.59, pedal: false, staccato: true, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 59
  [['G3', 'Bb4'], 0.5, [3, 3], undefined, { velocity: 0.66, pedal: false, staccato: true }],
  ['A4', 0.5, 2, undefined, { velocity: 0.59 }],
  [['Bb3', 'D4', 'G4'], 1, [5, 3, 1], undefined, { velocity: 0.59, pedal: false, staccato: true, hands: ['left', 'left', 'right'] }],
  [['Bb3', 'D4', 'Bb4'], 1, [5, 3, 3], undefined, { velocity: 0.59, pedal: false, staccato: true, hands: ['left', 'left', 'right'] }],
  // Compás 60
  [['D3', 'A4'], 1, [4, 2], undefined, { velocity: 0.66, pedal: false, staccato: true }],
  [['F3', 'A3', 'D4'], 1, [5, 3, 1], undefined, { velocity: 0.59, pedal: false, staccato: true, hands: ['left', 'left', 'left'] }],
  [['F3', 'A3', 'D4', 'F4'], 1, [5, 3, 1, 2], undefined, { velocity: 0.59, pedal: false, staccato: true, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 61
  [['Eb3', 'G4'], 1, [3, 3], undefined, { velocity: 0.66, pedal: false, staccato: true }],
  [['G3', 'Bb3', 'Eb4', 'Bb4'], 1, [5, 3, 1, 5], undefined, { velocity: 0.59, pedal: false, staccato: true, hands: ['left', 'left', 'left', 'right'] }],
  [['G3', 'Bb3', 'Eb4', 'Eb5'], 1, [5, 3, 1, 1], undefined, { velocity: 0.59, pedal: false, staccato: true, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 62
  [['C3', 'C5'], 1, [4, 5], undefined, { velocity: 0.66, pedal: false, staccato: true }],
  [['Eb3', 'G3', 'C4', 'A4'], 1, [5, 3, 1, 3], undefined, { velocity: 0.59, pedal: false, staccato: true, hands: ['left', 'left', 'left', 'right'] }],
  [['Eb3', 'G3', 'C4', 'G4'], 1, [5, 3, 1, 2], undefined, { velocity: 0.59, pedal: false, staccato: true, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 63
  [['F3', 'A4'], 1, [4, 3], undefined, { velocity: 0.66, pedal: false, staccato: true }],
  [['A3', 'C4', 'F4', 'G4'], 1, [5, 3, 1, 2], undefined, { velocity: 0.59, pedal: false, staccato: true, hands: ['left', 'left', 'left', 'right'] }],
  [['A3', 'C4', 'F4'], 1, [5, 3, 1], undefined, { velocity: 0.59, pedal: false, staccato: true, hands: ['left', 'left', 'right'] }],
  // Compás 64
  [['Bb2', 'Bb4'], 1, [4, 5], undefined, { velocity: 0.66, pedal: false, staccato: true }],
  [['D3', 'F3', 'Bb3'], 1, [5, 3, 1], undefined, { velocity: 0.59, pedal: false, staccato: true, hands: ['left', 'left', 'left'] }],
  [['D3', 'F3', 'Bb3'], 1, [5, 3, 1], undefined, { velocity: 0.59, pedal: false, staccato: true, hands: ['left', 'left', 'left'] }],
  // Compás 65
  [['Bb2', 'F4'], 1, [4, 2], '🎠 Vals B (var.)', { velocity: 0.7, pedal: false, staccato: true }],
  [['D3', 'F3', 'Bb3', 'Bb4'], 1, [5, 3, 1, 5], undefined, { velocity: 0.63, pedal: false, staccato: true, hands: ['left', 'left', 'left', 'right'] }],
  [['D3', 'F3', 'Bb3', 'D5'], 1, [5, 3, 1, 1], undefined, { velocity: 0.63, pedal: false, staccato: true, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 66
  [['F3', 'C5'], 1, [3, 4], undefined, { velocity: 0.7, pedal: false, staccato: true }],
  [['A3', 'C4', 'F4', 'A4'], 1, [5, 3, 1, 2], undefined, { velocity: 0.63, pedal: false, staccato: true, hands: ['left', 'left', 'left', 'right'] }],
  [['A3', 'C4', 'F4'], 1, [5, 3, 1], undefined, { velocity: 0.63, pedal: false, staccato: true, hands: ['left', 'left', 'right'] }],
  // Compás 67
  [['G3', 'G4'], 1, [3, 2], undefined, { velocity: 0.7, pedal: false, staccato: true }],
  [['Bb3', 'D4', 'Bb4'], 1, [5, 3, 4], undefined, { velocity: 0.63, pedal: false, staccato: true, hands: ['left', 'left', 'right'] }],
  [['Bb3', 'D4', 'D5'], 1, [5, 3, 5], undefined, { velocity: 0.63, pedal: false, staccato: true, hands: ['left', 'left', 'right'] }],
  // Compás 68
  [['D3', 'A4'], 1, [4, 1], undefined, { velocity: 0.7, pedal: false, staccato: true }],
  [['F3', 'A3', 'D4'], 1, [5, 3, 1], undefined, { velocity: 0.63, pedal: false, staccato: true, hands: ['left', 'left', 'left'] }],
  [['F3', 'A3', 'D4', 'F4'], 1, [5, 3, 1, 2], undefined, { velocity: 0.63, pedal: false, staccato: true, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 69
  [['Eb3', 'G4'], 1, [3, 3], undefined, { velocity: 0.7, pedal: false, staccato: true }],
  [['G3', 'Bb3', 'Eb4', 'Bb4'], 1, [5, 3, 1, 5], undefined, { velocity: 0.63, pedal: false, staccato: true, hands: ['left', 'left', 'left', 'right'] }],
  [['G3', 'Bb3', 'Eb4', 'Eb5'], 1, [5, 3, 1, 1], undefined, { velocity: 0.63, pedal: false, staccato: true, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 70
  [['Bb2', 'D5'], 1, [4, 4], undefined, { velocity: 0.7, pedal: false, staccato: true }],
  [['D3', 'F3', 'Bb3', 'Bb4'], 1, [5, 3, 1, 2], undefined, { velocity: 0.63, pedal: false, staccato: true, hands: ['left', 'left', 'left', 'right'] }],
  [['D3', 'F3', 'Bb3', 'F4'], 1, [5, 3, 1, 1], undefined, { velocity: 0.63, pedal: false, staccato: true, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 71
  [['C3', 'G4'], 1, [3, 2], undefined, { velocity: 0.7, pedal: false, staccato: true }],
  [['Eb3', 'G3', 'C4', 'Eb4'], 1, [5, 3, 1, 1], undefined, { velocity: 0.63, pedal: false, staccato: true, hands: ['left', 'left', 'left', 'right'] }],
  [['Eb3', 'G3', 'C4'], 1, [5, 3, 5], undefined, { velocity: 0.63, pedal: false, staccato: true }],
  // Compás 72
  [['F3', 'F4'], 1, [4, 1], undefined, { velocity: 0.7, pedal: false, staccato: true }],
  [['A3', 'C4', 'F4'], 1, [5, 3, 1], undefined, { velocity: 0.63, pedal: false, staccato: true, hands: ['left', 'left', 'left'] }],
  [['A3', 'F4', 'C4'], 1, [5, 1, 2], undefined, { velocity: 0.63, pedal: false, staccato: true, hands: ['left', 'left', 'right'] }],
  // Compás 73
  [['Bb2', 'D5'], 0.5, [4, 5], undefined, { velocity: 0.7, pedal: false, staccato: true }],
  ['C5', 0.5, 4, undefined, { velocity: 0.63 }],
  [['D3', 'F3', 'Bb3', 'Bb4'], 1, [5, 3, 1, 3], undefined, { velocity: 0.63, pedal: false, staccato: true, hands: ['left', 'left', 'left', 'right'] }],
  [['D3', 'F3', 'Bb3', 'D5'], 1, [5, 3, 1, 5], undefined, { velocity: 0.63, pedal: false, staccato: true, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 74
  [['F3', 'C5'], 0.5, [3, 4], undefined, { velocity: 0.7, pedal: false, staccato: true }],
  ['Bb4', 0.5, 3, undefined, { velocity: 0.63 }],
  [['A3', 'C4', 'F4', 'A4'], 1, [5, 3, 1, 2], undefined, { velocity: 0.63, pedal: false, staccato: true, hands: ['left', 'left', 'left', 'right'] }],
  [['A3', 'C4', 'F4', 'C5'], 1, [5, 3, 1, 4], undefined, { velocity: 0.63, pedal: false, staccato: true, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 75
  [['G3', 'Bb4'], 0.5, [3, 3], undefined, { velocity: 0.7, pedal: false, staccato: true }],
  ['A4', 0.5, 2, undefined, { velocity: 0.63 }],
  [['Bb3', 'D4', 'G4'], 1, [5, 3, 1], undefined, { velocity: 0.63, pedal: false, staccato: true, hands: ['left', 'left', 'right'] }],
  [['Bb3', 'D4', 'Bb4'], 1, [5, 3, 3], undefined, { velocity: 0.63, pedal: false, staccato: true, hands: ['left', 'left', 'right'] }],
  // Compás 76
  [['D3', 'A4'], 1, [4, 2], undefined, { velocity: 0.7, pedal: false, staccato: true }],
  [['F3', 'A3', 'D4'], 1, [5, 3, 1], undefined, { velocity: 0.63, pedal: false, staccato: true, hands: ['left', 'left', 'left'] }],
  [['F3', 'A3', 'D4', 'F4'], 1, [5, 3, 1, 2], undefined, { velocity: 0.63, pedal: false, staccato: true, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 77
  [['Eb3', 'G4'], 1, [3, 3], undefined, { velocity: 0.7, pedal: false, staccato: true }],
  [['G3', 'Bb3', 'Eb4', 'Bb4'], 1, [5, 3, 1, 5], undefined, { velocity: 0.63, pedal: false, staccato: true, hands: ['left', 'left', 'left', 'right'] }],
  [['G3', 'Bb3', 'Eb4', 'Eb5'], 1, [5, 3, 1, 1], undefined, { velocity: 0.63, pedal: false, staccato: true, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 78
  [['C3', 'C5'], 1, [4, 5], undefined, { velocity: 0.7, pedal: false, staccato: true }],
  [['Eb3', 'G3', 'C4', 'A4'], 1, [5, 3, 1, 3], undefined, { velocity: 0.63, pedal: false, staccato: true, hands: ['left', 'left', 'left', 'right'] }],
  [['Eb3', 'G3', 'C4', 'G4'], 1, [5, 3, 1, 2], undefined, { velocity: 0.63, pedal: false, staccato: true, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 79
  [['F3', 'A4'], 1, [4, 3], undefined, { velocity: 0.7, pedal: false, staccato: true }],
  [['A3', 'C4', 'F4', 'G4'], 1, [5, 3, 1, 2], undefined, { velocity: 0.63, pedal: false, staccato: true, hands: ['left', 'left', 'left', 'right'] }],
  [['A3', 'C4', 'F4'], 1, [5, 3, 1], undefined, { velocity: 0.63, pedal: false, staccato: true, hands: ['left', 'left', 'right'] }],
  // Compás 80
  [['Bb2', 'Bb4'], 1, [4, 5], undefined, { velocity: 0.7, pedal: false, staccato: true }],
  [['D3', 'F3', 'Bb3'], 1, [5, 3, 1], undefined, { velocity: 0.63, pedal: false, staccato: true, hands: ['left', 'left', 'left'] }],
  [['D3', 'F3', 'Bb3'], 1, [5, 3, 1], undefined, { velocity: 0.63, pedal: false, staccato: true, hands: ['left', 'left', 'left'] }],
  // Compás 81
  [['G3', 'Bb4'], 1, [1, 2], '🌪️ Vals C', { velocity: 0.76, pedal: true }],
  [['Bb3', 'D4'], 1, [5, 3], undefined, { velocity: 0.69, pedal: false, hands: ['left', 'left'] }],
  [['Bb3', 'D4', 'G4'], 1, [5, 3, 2], undefined, { velocity: 0.69, pedal: false, hands: ['left', 'left', 'right'] }],
  // Compás 82
  [['Ab2', 'C5'], 1, [4, 5], undefined, { velocity: 0.76, pedal: false }],
  [['C3', 'Eb3', 'Ab3'], 1, [5, 3, 1], undefined, { velocity: 0.69, pedal: false }],
  [['C3', 'Eb3', 'Ab3', 'Ab4'], 1, [5, 3, 1, 2], undefined, { velocity: 0.69, pedal: false }],
  // Compás 83
  [['C3', 'Eb5'], 1, [5, 5], undefined, { velocity: 0.76, pedal: true }],
  [['Eb3', 'G3', 'C4', 'D5'], 1, [5, 3, 1, 4], undefined, { velocity: 0.69, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  [['Eb3', 'G3', 'C4', 'C5'], 1, [5, 3, 1, 3], undefined, { velocity: 0.69, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 84
  [['D3', 'D5'], 1, [3, 4], undefined, { velocity: 0.76, pedal: false }],
  [['F#3', 'A3', 'D4'], 1, [5, 3, 1], undefined, { velocity: 0.69, pedal: false, hands: ['left', 'left', 'left'] }],
  [['F#3', 'A3', 'D4', 'A4'], 1, [5, 3, 1, 2], undefined, { velocity: 0.69, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 85
  [['G3', 'Bb4'], 1, [4, 3], undefined, { velocity: 0.76, pedal: true }],
  [['Bb3', 'D4', 'C5'], 1, [5, 3, 4], undefined, { velocity: 0.69, pedal: false, hands: ['left', 'left', 'right'] }],
  [['Bb3', 'D4', 'D5'], 1, [5, 3, 5], undefined, { velocity: 0.69, pedal: false, hands: ['left', 'left', 'right'] }],
  // Compás 86
  [['Eb3', 'Eb5'], 1, [4, 2], undefined, { velocity: 0.76, pedal: true }],
  [['G3', 'Bb3', 'Eb4'], 1, [5, 3, 1], undefined, { velocity: 0.69, pedal: false, hands: ['left', 'left', 'left'] }],
  [['G3', 'Bb3', 'Eb4', 'Bb4'], 1, [5, 3, 1, 2], undefined, { velocity: 0.69, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 87
  [['C3', 'G4'], 1, [4, 1], undefined, { velocity: 0.76, pedal: true }],
  [['Eb3', 'G3', 'C4', 'C5'], 1, [5, 3, 1, 5], undefined, { velocity: 0.69, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  [['Eb3', 'G3', 'C4', 'Eb5'], 1, [5, 3, 1, 1], undefined, { velocity: 0.69, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 88
  [['D3', 'D5'], 1, [3, 4], undefined, { velocity: 0.76, pedal: false }],
  [['F#3', 'A3', 'D4'], 1, [5, 3, 1], undefined, { velocity: 0.69, pedal: false, hands: ['left', 'left', 'left'] }],
  [['F#3', 'A3', 'D4'], 1, [5, 3, 1], undefined, { velocity: 0.69, pedal: false, hands: ['left', 'left', 'left'] }],
  // Compás 89
  [['G3', 'G5'], 1, [4, 3], undefined, { velocity: 0.76, pedal: true }],
  [['Bb3', 'D4'], 1, [5, 3], undefined, { velocity: 0.69, pedal: false, hands: ['left', 'left'] }],
  [['Bb3', 'D4', 'F5'], 1, [5, 3, 3], undefined, { velocity: 0.69, pedal: false, hands: ['left', 'left', 'right'] }],
  // Compás 90
  [['F3', 'F5'], 1, [4, 3], undefined, { velocity: 0.76, pedal: true }],
  [['A3', 'C4', 'F4', 'Eb5'], 1, [5, 3, 1, 2], undefined, { velocity: 0.69, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  [['A3', 'C4', 'F4', 'D5'], 1, [5, 3, 1, 1], undefined, { velocity: 0.69, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 91
  [['Eb3', 'Eb5'], 1, [4, 2], undefined, { velocity: 0.76, pedal: true }],
  [['G3', 'Bb3', 'Eb4'], 1, [5, 3, 1], undefined, { velocity: 0.69, pedal: false, hands: ['left', 'left', 'left'] }],
  [['G3', 'Bb3', 'Eb4', 'C5'], 1, [5, 3, 1, 3], undefined, { velocity: 0.69, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 92
  [['D3', 'D5'], 1, [4, 4], undefined, { velocity: 0.76, pedal: false }],
  [['F#3', 'A3', 'D4'], 1, [5, 3, 1], undefined, { velocity: 0.69, pedal: false, hands: ['left', 'left', 'left'] }],
  [['F#3', 'A3', 'D4', 'A4'], 1, [5, 3, 1, 2], undefined, { velocity: 0.69, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 93
  [['C3', 'C5'], 1, [4, 4], undefined, { velocity: 0.76, pedal: true }],
  [['Eb3', 'G3', 'C4', 'Bb4'], 1, [5, 3, 1, 3], undefined, { velocity: 0.69, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  [['Eb3', 'G3', 'C4', 'A4'], 1, [5, 3, 1, 2], undefined, { velocity: 0.69, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 94
  [['Eb3', 'Bb4'], 1, [5, 3], undefined, { velocity: 0.76, pedal: true }],
  [['G3', 'Bb3', 'Eb4', 'G4'], 1, [5, 3, 1, 1], undefined, { velocity: 0.69, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  [['G3', 'Bb3', 'Eb4'], 1, [5, 3, 5], undefined, { velocity: 0.69, pedal: false, hands: ['left', 'left', 'right'] }],
  // Compás 95
  [['D3', 'F#4'], 1, [4, 1], undefined, { velocity: 0.76, pedal: false }],
  [['F#3', 'A3', 'D4', 'A4'], 1, [5, 3, 1, 3], undefined, { velocity: 0.69, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  [['F#3', 'A3', 'D4', 'D5'], 1, [5, 3, 1, 4], undefined, { velocity: 0.69, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 96
  [['G3', 'G4'], 1, [4, 1], undefined, { velocity: 0.76, pedal: true }],
  [['Bb3', 'D4'], 1, [5, 3], undefined, { velocity: 0.69, pedal: false, hands: ['left', 'left'] }],
  [['Bb3', 'D4'], 1, [5, 3], undefined, { velocity: 0.69, pedal: false, hands: ['left', 'left'] }],
  // Compás 97
  [['G3', 'Bb4'], 1, [4, 2], '🔥 Vals C (pasión)', { velocity: 0.82, pedal: true }],
  [['Bb3', 'D4'], 1, [5, 3], undefined, { velocity: 0.75, pedal: false, hands: ['left', 'left'] }],
  [['Bb3', 'D4', 'G4'], 1, [5, 3, 2], undefined, { velocity: 0.75, pedal: false, hands: ['left', 'left', 'right'] }],
  // Compás 98
  [['Ab2', 'C5'], 1, [4, 5], undefined, { velocity: 0.82, pedal: false }],
  [['C3', 'Eb3', 'Ab3'], 1, [5, 3, 1], undefined, { velocity: 0.75, pedal: false }],
  [['C3', 'Eb3', 'Ab3', 'Ab4'], 1, [5, 3, 1, 2], undefined, { velocity: 0.75, pedal: false }],
  // Compás 99
  [['C3', 'Eb5'], 1, [5, 5], undefined, { velocity: 0.82, pedal: true }],
  [['Eb3', 'G3', 'C4', 'D5'], 1, [5, 3, 1, 4], undefined, { velocity: 0.75, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  [['Eb3', 'G3', 'C4', 'C5'], 1, [5, 3, 1, 3], undefined, { velocity: 0.75, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 100
  [['D3', 'D5'], 1, [3, 4], undefined, { velocity: 0.82, pedal: false }],
  [['F#3', 'A3', 'D4'], 1, [5, 3, 1], undefined, { velocity: 0.75, pedal: false, hands: ['left', 'left', 'left'] }],
  [['F#3', 'A3', 'D4', 'A4'], 1, [5, 3, 1, 2], undefined, { velocity: 0.75, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 101
  [['G3', 'Bb4'], 1, [4, 3], undefined, { velocity: 0.82, pedal: true }],
  [['Bb3', 'D4', 'C5'], 1, [5, 3, 4], undefined, { velocity: 0.75, pedal: false, hands: ['left', 'left', 'right'] }],
  [['Bb3', 'D4', 'D5'], 1, [5, 3, 5], undefined, { velocity: 0.75, pedal: false, hands: ['left', 'left', 'right'] }],
  // Compás 102
  [['Eb3', 'Eb5'], 1, [4, 2], undefined, { velocity: 0.82, pedal: true }],
  [['G3', 'Bb3', 'Eb4'], 1, [5, 3, 1], undefined, { velocity: 0.75, pedal: false, hands: ['left', 'left', 'left'] }],
  [['G3', 'Bb3', 'Eb4', 'Bb4'], 1, [5, 3, 1, 2], undefined, { velocity: 0.75, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 103
  [['C3', 'G4'], 1, [4, 1], undefined, { velocity: 0.82, pedal: true }],
  [['Eb3', 'G3', 'C4', 'C5'], 1, [5, 3, 1, 5], undefined, { velocity: 0.75, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  [['Eb3', 'G3', 'C4', 'Eb5'], 1, [5, 3, 1, 1], undefined, { velocity: 0.75, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 104
  [['D3', 'D5'], 1, [3, 4], undefined, { velocity: 0.82, pedal: false }],
  [['F#3', 'A3', 'D4'], 1, [5, 3, 1], undefined, { velocity: 0.75, pedal: false, hands: ['left', 'left', 'left'] }],
  [['F#3', 'A3', 'D4'], 1, [5, 3, 1], undefined, { velocity: 0.75, pedal: false, hands: ['left', 'left', 'left'] }],
  // Compás 105
  [['G3', 'G5'], 1, [4, 3], undefined, { velocity: 0.82, pedal: true }],
  [['Bb3', 'D4'], 1, [5, 3], undefined, { velocity: 0.75, pedal: false, hands: ['left', 'left'] }],
  [['Bb3', 'D4', 'F5'], 1, [5, 3, 3], undefined, { velocity: 0.75, pedal: false, hands: ['left', 'left', 'right'] }],
  // Compás 106
  [['F3', 'F5'], 1, [4, 3], undefined, { velocity: 0.82, pedal: true }],
  [['A3', 'C4', 'F4', 'Eb5'], 1, [5, 3, 1, 2], undefined, { velocity: 0.75, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  [['A3', 'C4', 'F4', 'D5'], 1, [5, 3, 1, 1], undefined, { velocity: 0.75, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 107
  [['Eb3', 'Eb5'], 1, [4, 2], undefined, { velocity: 0.82, pedal: true }],
  [['G3', 'Bb3', 'Eb4'], 1, [5, 3, 1], undefined, { velocity: 0.75, pedal: false, hands: ['left', 'left', 'left'] }],
  [['G3', 'Bb3', 'Eb4', 'C5'], 1, [5, 3, 1, 3], undefined, { velocity: 0.75, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 108
  [['D3', 'D5'], 1, [4, 4], undefined, { velocity: 0.82, pedal: false }],
  [['F#3', 'A3', 'D4'], 1, [5, 3, 1], undefined, { velocity: 0.75, pedal: false, hands: ['left', 'left', 'left'] }],
  [['F#3', 'A3', 'D4', 'A4'], 1, [5, 3, 1, 2], undefined, { velocity: 0.75, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 109
  [['C3', 'C5'], 1, [4, 4], undefined, { velocity: 0.82, pedal: true }],
  [['Eb3', 'G3', 'C4', 'Bb4'], 1, [5, 3, 1, 3], undefined, { velocity: 0.75, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  [['Eb3', 'G3', 'C4', 'A4'], 1, [5, 3, 1, 2], undefined, { velocity: 0.75, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 110
  [['Eb3', 'Bb4'], 1, [5, 3], undefined, { velocity: 0.82, pedal: true }],
  [['G3', 'Bb3', 'Eb4', 'G4'], 1, [5, 3, 1, 1], undefined, { velocity: 0.75, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  [['G3', 'Bb3', 'Eb4'], 1, [5, 3, 5], undefined, { velocity: 0.75, pedal: false, hands: ['left', 'left', 'right'] }],
  // Compás 111
  [['D3', 'F#4'], 1, [4, 1], undefined, { velocity: 0.82, pedal: false }],
  [['F#3', 'A3', 'D4', 'A4'], 1, [5, 3, 1, 3], undefined, { velocity: 0.75, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  [['F#3', 'A3', 'D4', 'D5'], 1, [5, 3, 1, 4], undefined, { velocity: 0.75, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 112
  [['G3', 'G4'], 1, [4, 1], undefined, { velocity: 0.82, pedal: true }],
  [['Bb3', 'D4'], 1, [5, 3], undefined, { velocity: 0.75, pedal: false, hands: ['left', 'left'] }],
  [['Bb3', 'D4'], 1, [5, 3], undefined, { velocity: 0.75, pedal: false, hands: ['left', 'left'] }],
  // Compás 113
  [['A3', 'E4'], 1, [3, 2], '👑 Grandioso Am', { velocity: 0.84, pedal: true, hands: ['left', 'right'] }],
  [['C4', 'A4'], 1, [1, 5], undefined, { velocity: 0.77, pedal: false, hands: ['left', 'right'] }],
  [['C4', 'C5'], 1, [1, 1], undefined, { velocity: 0.77, pedal: false, hands: ['left', 'right'] }],
  // Compás 114
  [['A3', 'E5'], 1, [3, 3], undefined, { velocity: 0.84, pedal: true, hands: ['left', 'right'] }],
  ['C4', 1, 1, undefined, { velocity: 0.77, pedal: false, hands: ['left'] }],
  [['C4', 'D5'], 1, [1, 3], undefined, { velocity: 0.77, pedal: false, hands: ['left', 'right'] }],
  // Compás 115
  [['D3', 'C5'], 1, [5, 2], undefined, { velocity: 0.84, pedal: true }],
  [['F3', 'A3', 'D4', 'B4'], 1, [5, 3, 1, 1], undefined, { velocity: 0.77, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  [['F3', 'A3', 'D4', 'C5'], 1, [5, 3, 1, 2], undefined, { velocity: 0.77, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 116
  [['A3', 'A4'], 1, [3, 1], undefined, { velocity: 0.84, pedal: true, hands: ['left', 'right'] }],
  ['C4', 1, 1, undefined, { velocity: 0.77, pedal: false, hands: ['left'] }],
  ['C4', 1, 1, undefined, { velocity: 0.77, pedal: false, hands: ['left'] }],
  // Compás 117
  [['A3', 'A4'], 1, [3, 2], undefined, { velocity: 0.84, pedal: true, hands: ['left', 'right'] }],
  [['C4', 'C5'], 1, [1, 4], undefined, { velocity: 0.77, pedal: false, hands: ['left', 'right'] }],
  [['C4', 'E5'], 1, [1, 5], undefined, { velocity: 0.77, pedal: false, hands: ['left', 'right'] }],
  // Compás 118
  [['G3', 'G5'], 1, [5, 1], undefined, { velocity: 0.84, pedal: true }],
  [['B3', 'D4'], 1, [5, 3], undefined, { velocity: 0.77, pedal: false, hands: ['left', 'left'] }],
  [['B3', 'D4', 'F5'], 1, [5, 3, 3], undefined, { velocity: 0.77, pedal: false, hands: ['left', 'left', 'right'] }],
  // Compás 119
  [['C3', 'E5'], 1, [4, 2], undefined, { velocity: 0.84, pedal: true }],
  [['E3', 'G3', 'C4', 'D5'], 1, [5, 3, 1, 1], undefined, { velocity: 0.77, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  [['E3', 'G3', 'C4', 'C5'], 1, [5, 3, 1, 4], undefined, { velocity: 0.77, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 120
  [['E3', 'E5'], 1, [5, 5], undefined, { velocity: 0.84, pedal: false }],
  [['Ab3', 'B3', 'E4'], 1, [5, 3, 1], undefined, { velocity: 0.77, pedal: false, hands: ['left', 'left', 'left'] }],
  [['Ab3', 'B3', 'E4'], 1, [5, 3, 1], undefined, { velocity: 0.77, pedal: false, hands: ['left', 'left', 'left'] }],
  // Compás 121
  [['F3', 'F5'], 1, [4, 3], undefined, { velocity: 0.84, pedal: true }],
  [['A3', 'C4', 'F4', 'E5'], 1, [5, 3, 1, 2], undefined, { velocity: 0.77, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  [['A3', 'C4', 'F4', 'D5'], 1, [5, 3, 1, 1], undefined, { velocity: 0.77, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 122
  [['D3', 'E5'], 1, [4, 2], undefined, { velocity: 0.84, pedal: true }],
  [['F3', 'A3', 'D4'], 1, [5, 3, 1], undefined, { velocity: 0.77, pedal: false, hands: ['left', 'left', 'left'] }],
  [['F3', 'A3', 'D4', 'C5'], 1, [5, 3, 1, 3], undefined, { velocity: 0.77, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 123
  [['A3', 'B4'], 1, [3, 2], undefined, { velocity: 0.84, pedal: false, hands: ['left', 'right'] }],
  [['C4', 'A4'], 1, [1, 1], undefined, { velocity: 0.77, pedal: false, hands: ['left', 'right'] }],
  [['C4', 'Ab4'], 1, [1, 4], undefined, { velocity: 0.77, pedal: false, hands: ['left', 'right'] }],
  // Compás 124
  [['E3', 'B4'], 1, [5, 5], undefined, { velocity: 0.84, pedal: false }],
  [['Ab3', 'B3', 'E4'], 1, [5, 3, 1], undefined, { velocity: 0.77, pedal: false, hands: ['left', 'left', 'left'] }],
  [['Ab3', 'B3', 'E4'], 1, [5, 3, 1], undefined, { velocity: 0.77, pedal: false, hands: ['left', 'left', 'left'] }],
  // Compás 125
  [['A3', 'C5'], 1, [4, 3], undefined, { velocity: 0.84, pedal: true, hands: ['left', 'right'] }],
  [['C4', 'B4'], 1, [2, 2], undefined, { velocity: 0.77, pedal: false, hands: ['left', 'right'] }],
  [['C4', 'A4'], 1, [2, 1], undefined, { velocity: 0.77, pedal: false, hands: ['left', 'right'] }],
  // Compás 126
  [['D3', 'B4'], 1, [5, 2], undefined, { velocity: 0.84, pedal: false }],
  [['F3', 'A3', 'D4', 'A4'], 1, [5, 3, 1, 1], undefined, { velocity: 0.77, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  [['F3', 'A3', 'D4', 'Ab4'], 1, [5, 3, 1, 4], undefined, { velocity: 0.77, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 127
  [['E3', 'A4'], 1, [3, 5], undefined, { velocity: 0.84, pedal: false }],
  [['Ab3', 'B3', 'E4', 'Ab4'], 1, [5, 3, 1, 4], undefined, { velocity: 0.77, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  [['Ab3', 'B3', 'E4'], 1, [5, 3, 2], undefined, { velocity: 0.77, pedal: false, hands: ['left', 'left', 'right'] }],
  // Compás 128
  [['A3', 'A4'], 1, [4, 5], undefined, { velocity: 0.84, pedal: true, hands: ['left', 'right'] }],
  ['C4', 1, 2, undefined, { velocity: 0.77, pedal: false, hands: ['left'] }],
  ['C4', 1, 2, undefined, { velocity: 0.77, pedal: false, hands: ['left'] }],
  // Compás 129
  [['A2', 'E5'], 1, [5, 3], '🌌 Transición', { velocity: 0.82, pedal: true }],
  [['C3', 'E3', 'A3', 'C5'], 1, [5, 3, 1, 1], undefined, { velocity: 0.75, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  [['C3', 'E3', 'A3', 'A4'], 1, [5, 3, 1, 5], undefined, { velocity: 0.75, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 130
  [['C3', 'G5'], 1, [5, 1], undefined, { velocity: 0.81, pedal: true }],
  [['E3', 'G3', 'C4'], 1, [5, 3, 1], undefined, { velocity: 0.73, pedal: false, hands: ['left', 'left', 'left'] }],
  [['E3', 'G3', 'C4', 'E5'], 1, [5, 3, 1, 3], undefined, { velocity: 0.73, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 131
  [['F3', 'F5'], 1, [4, 4], undefined, { velocity: 0.79, pedal: true }],
  [['A3', 'C4', 'F4', 'C5'], 1, [5, 3, 1, 1], undefined, { velocity: 0.72, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  [['A3', 'C4', 'F4', 'A4'], 1, [5, 3, 1, 5], undefined, { velocity: 0.72, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 132
  [['E3', 'E5'], 1, [4, 1], undefined, { velocity: 0.78, pedal: false }],
  [['Ab3', 'B3', 'E4'], 1, [5, 3, 1], undefined, { velocity: 0.7, pedal: false, hands: ['left', 'left', 'left'] }],
  [['Ab3', 'B3', 'E4', 'B4'], 1, [5, 3, 1, 2], undefined, { velocity: 0.7, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 133
  [['A2', 'C5'], 1, [4, 3], undefined, { velocity: 0.76, pedal: true }],
  [['C3', 'E3', 'A3', 'E5'], 1, [5, 3, 1, 5], undefined, { velocity: 0.69, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  [['C3', 'E3', 'A3', 'A5'], 1, [5, 3, 1, 1], undefined, { velocity: 0.69, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 134
  [['D3', 'F5'], 1, [4, 5], undefined, { velocity: 0.75, pedal: true }],
  [['F3', 'A3', 'D4'], 1, [5, 3, 1], undefined, { velocity: 0.68, pedal: false, hands: ['left', 'left', 'left'] }],
  [['F3', 'A3', 'D4', 'D5'], 1, [5, 3, 1, 3], undefined, { velocity: 0.68, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 135
  [['G3', 'D5'], 1, [4, 3], undefined, { velocity: 0.73, pedal: false }],
  [['B3', 'D4', 'B4'], 1, [5, 3, 1], undefined, { velocity: 0.66, pedal: false, hands: ['left', 'left', 'right'] }],
  [['B3', 'D4', 'G4'], 1, [5, 3, 5], undefined, { velocity: 0.66, pedal: false, hands: ['left', 'left', 'right'] }],
  // Compás 136
  [['C3', 'E5'], 1, [4, 1], undefined, { velocity: 0.72, pedal: true }],
  [['E3', 'G3', 'C4'], 1, [5, 3, 1], undefined, { velocity: 0.65, pedal: false, hands: ['left', 'left', 'left'] }],
  [['E3', 'G3', 'C4'], 1, [5, 3, 1], undefined, { velocity: 0.65, pedal: false, hands: ['left', 'left', 'left'] }],
  // Compás 137
  [['Eb3', 'Eb5'], 1, [3, 3], undefined, { velocity: 0.7, pedal: false }],
  [['G3', 'Bb3', 'Eb4', 'Bb4'], 1, [5, 3, 1, 2], undefined, { velocity: 0.63, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  [['G3', 'Bb3', 'Eb4', 'G4'], 1, [5, 3, 1, 1], undefined, { velocity: 0.63, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 138
  [['C3', 'C5'], 1, [4, 5], undefined, { velocity: 0.69, pedal: true }],
  [['Eb3', 'G3', 'C4'], 1, [5, 3, 1], undefined, { velocity: 0.61, pedal: false, hands: ['left', 'left', 'left'] }],
  [['Eb3', 'G3', 'C4', 'G4'], 1, [5, 3, 1, 2], undefined, { velocity: 0.61, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 139
  [['G3', 'Bb4'], 1, [3, 4], undefined, { velocity: 0.67, pedal: true }],
  [['Bb3', 'D4', 'D5'], 1, [5, 3, 5], undefined, { velocity: 0.6, pedal: false, hands: ['left', 'left', 'right'] }],
  [['Bb3', 'D4', 'G5'], 1, [5, 3, 1], undefined, { velocity: 0.6, pedal: false, hands: ['left', 'left', 'right'] }],
  // Compás 140
  [['D3', 'F#5'], 1, [4, 4], undefined, { velocity: 0.66, pedal: false }],
  [['F#3', 'A3', 'D4'], 1, [5, 3, 1], undefined, { velocity: 0.58, pedal: false, hands: ['left', 'left', 'left'] }],
  [['F#3', 'A3', 'D4', 'D5'], 1, [5, 3, 1, 3], undefined, { velocity: 0.58, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 141
  [['C3', 'Eb5'], 1, [4, 4], undefined, { velocity: 0.64, pedal: true }],
  [['Eb3', 'G3', 'C4', 'C5'], 1, [5, 3, 1, 2], undefined, { velocity: 0.57, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  [['Eb3', 'G3', 'C4', 'A4'], 1, [5, 3, 1, 1], undefined, { velocity: 0.57, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 142
  [['D3', 'D5'], 1, [3, 5], undefined, { velocity: 0.62, pedal: false }],
  [['F#3', 'A3', 'D4', 'A4'], 1, [5, 3, 1, 1], undefined, { velocity: 0.55, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  [['F#3', 'A3', 'D4', 'F#4'], 1, [5, 3, 1, 5], undefined, { velocity: 0.55, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 143
  [['D3', 'C5'], 1, [4, 1], undefined, { velocity: 0.61, pedal: false }],
  [['F#3', 'A3', 'D4', 'A4'], 1, [5, 3, 1, 5], undefined, { velocity: 0.54, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  [['F#3', 'A3', 'D4', 'F#4'], 1, [5, 3, 1, 3], undefined, { velocity: 0.54, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 144
  [['D3', 'A4'], 1, [4, 5], undefined, { velocity: 0.6, pedal: false }],
  [['F#3', 'A3', 'D4'], 1, [5, 3, 1], undefined, { velocity: 0.53, pedal: false, hands: ['left', 'left', 'left'] }],
  [['F#3', 'A3', 'D4'], 1, [5, 3, 1], undefined, { velocity: 0.53, pedal: false, hands: ['left', 'left', 'left'] }],
  // Compás 145
  [['G3', 'D4'], 1, [4, 2], '🎠 Retorno Vals A', { velocity: 0.66, pedal: true }],
  [['Bb3', 'D4', 'G4'], 1, [5, 3, 5], undefined, { velocity: 0.59, pedal: false, hands: ['left', 'left', 'right'] }],
  [['Bb3', 'D4', 'Bb4'], 1, [5, 3, 1], undefined, { velocity: 0.59, pedal: false, hands: ['left', 'left', 'right'] }],
  // Compás 146
  [['G3', 'D5'], 1, [4, 3], undefined, { velocity: 0.66, pedal: true }],
  [['Bb3', 'D4'], 1, [5, 3], undefined, { velocity: 0.59, pedal: false, hands: ['left', 'left'] }],
  [['Bb3', 'D4', 'C5'], 1, [5, 3, 3], undefined, { velocity: 0.59, pedal: false, hands: ['left', 'left', 'right'] }],
  // Compás 147
  [['C3', 'Bb4'], 1, [4, 2], undefined, { velocity: 0.66, pedal: true }],
  [['Eb3', 'G3', 'C4', 'A4'], 1, [5, 3, 1, 1], undefined, { velocity: 0.59, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  [['Eb3', 'G3', 'C4', 'Bb4'], 1, [5, 3, 1, 2], undefined, { velocity: 0.59, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 148
  [['G3', 'G4'], 1, [3, 1], undefined, { velocity: 0.66, pedal: true }],
  [['Bb3', 'D4'], 1, [5, 3], undefined, { velocity: 0.59, pedal: false, hands: ['left', 'left'] }],
  [['Bb3', 'D4'], 1, [5, 3], undefined, { velocity: 0.59, pedal: false, hands: ['left', 'left'] }],
  // Compás 149
  [['G3', 'G4'], 1, [4, 2], undefined, { velocity: 0.66, pedal: true }],
  [['Bb3', 'D4', 'Bb4'], 1, [5, 3, 4], undefined, { velocity: 0.59, pedal: false, hands: ['left', 'left', 'right'] }],
  [['Bb3', 'D4', 'D5'], 1, [5, 3, 5], undefined, { velocity: 0.59, pedal: false, hands: ['left', 'left', 'right'] }],
  // Compás 150
  [['F3', 'F5'], 1, [4, 1], undefined, { velocity: 0.66, pedal: true }],
  [['A3', 'C4', 'F4'], 1, [5, 3, 1], undefined, { velocity: 0.59, pedal: false, hands: ['left', 'left', 'left'] }],
  [['A3', 'C4', 'F4', 'Eb5'], 1, [5, 3, 1, 3], undefined, { velocity: 0.59, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 151
  [['Bb2', 'D5'], 1, [4, 2], undefined, { velocity: 0.66, pedal: true }],
  [['D3', 'F3', 'Bb3', 'C5'], 1, [5, 3, 1, 1], undefined, { velocity: 0.59, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  [['D3', 'F3', 'Bb3', 'Bb4'], 1, [5, 3, 1, 4], undefined, { velocity: 0.59, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 152
  [['D3', 'D5'], 1, [5, 5], undefined, { velocity: 0.66, pedal: false }],
  [['F#3', 'A3', 'D4'], 1, [5, 3, 1], undefined, { velocity: 0.59, pedal: false, hands: ['left', 'left', 'left'] }],
  [['F#3', 'A3', 'D4'], 1, [5, 3, 1], undefined, { velocity: 0.59, pedal: false, hands: ['left', 'left', 'left'] }],
  // Compás 153
  [['Eb3', 'Eb5'], 1, [4, 3], undefined, { velocity: 0.66, pedal: true }],
  [['G3', 'Bb3', 'Eb4', 'D5'], 1, [5, 3, 1, 2], undefined, { velocity: 0.59, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  [['G3', 'Bb3', 'Eb4', 'C5'], 1, [5, 3, 1, 1], undefined, { velocity: 0.59, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 154
  [['C3', 'D5'], 1, [4, 2], undefined, { velocity: 0.66, pedal: true }],
  [['Eb3', 'G3', 'C4'], 1, [5, 3, 1], undefined, { velocity: 0.59, pedal: false, hands: ['left', 'left', 'left'] }],
  [['Eb3', 'G3', 'C4', 'Bb4'], 1, [5, 3, 1, 2], undefined, { velocity: 0.59, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 155
  [['G3', 'A4'], 1, [3, 1], undefined, { velocity: 0.66, pedal: false }],
  [['Bb3', 'D4', 'G4'], 1, [5, 3, 4], undefined, { velocity: 0.59, pedal: false, hands: ['left', 'left', 'right'] }],
  [['Bb3', 'D4', 'F#4'], 1, [5, 3, 3], undefined, { velocity: 0.59, pedal: false, hands: ['left', 'left', 'right'] }],
  // Compás 156
  [['D3', 'A4'], 1, [4, 5], undefined, { velocity: 0.66, pedal: false }],
  [['F#3', 'A3', 'D4'], 1, [5, 3, 1], undefined, { velocity: 0.59, pedal: false, hands: ['left', 'left', 'left'] }],
  [['F#3', 'A3', 'D4'], 1, [5, 3, 1], undefined, { velocity: 0.59, pedal: false, hands: ['left', 'left', 'left'] }],
  // Compás 157
  [['G3', 'Bb4'], 1, [4, 2], undefined, { velocity: 0.66, pedal: true }],
  [['Bb3', 'D4', 'A4'], 1, [5, 3, 1], undefined, { velocity: 0.59, pedal: false, hands: ['left', 'left', 'right'] }],
  [['Bb3', 'D4', 'G4'], 1, [5, 3, 4], undefined, { velocity: 0.59, pedal: false, hands: ['left', 'left', 'right'] }],
  // Compás 158
  [['C3', 'A4'], 1, [4, 5], undefined, { velocity: 0.66, pedal: false }],
  [['Eb3', 'G3', 'C4', 'G4'], 1, [5, 3, 1, 4], undefined, { velocity: 0.59, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  [['Eb3', 'G3', 'C4', 'F#4'], 1, [5, 3, 1, 3], undefined, { velocity: 0.59, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 159
  [['D3', 'G4'], 1, [3, 4], undefined, { velocity: 0.66, pedal: false }],
  [['F#3', 'A3', 'D4', 'F#4'], 1, [5, 3, 1, 3], undefined, { velocity: 0.59, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  [['F#3', 'A3', 'D4'], 1, [5, 3, 1], undefined, { velocity: 0.59, pedal: false, hands: ['left', 'left', 'right'] }],
  // Compás 160
  [['G3', 'G4'], 1, [4, 5], undefined, { velocity: 0.66, pedal: true }],
  [['Bb3', 'D4'], 1, [5, 3], undefined, { velocity: 0.59, pedal: false, hands: ['left', 'left'] }],
  [['Bb3', 'D4'], 1, [5, 3], undefined, { velocity: 0.59, pedal: false, hands: ['left', 'left'] }],
  // Compás 161 (Coda)
  [['G3', 'D4'], 1, [4, 2], '🕰️ Coda', { velocity: 0.62, pedal: true }],
  [['D4', 'G4'], 1, [1, 5], undefined, { velocity: 0.55, pedal: false, hands: ['left', 'right'] }],
  [['D4', 'Bb4'], 1, [1, 1], undefined, { velocity: 0.55, pedal: false, hands: ['left', 'right'] }],
  // Compás 162 (Coda)
  [['C3', 'C5'], 1, [5, 2], undefined, { velocity: 0.6, pedal: true }],
  ['G3', 1, 1, undefined, { velocity: 0.53, pedal: false }],
  [['C4', 'G4'], 1, [2, 2], undefined, { velocity: 0.53, pedal: false, hands: ['left', 'right'] }],
  // Compás 163 (Coda)
  [['D3', 'F#4'], 1, [5, 1], undefined, { velocity: 0.58, pedal: false }],
  ['A3', 1, 1, undefined, { velocity: 0.51, pedal: false, hands: ['left'] }],
  ['D4', 1, 2, undefined, { velocity: 0.51, pedal: false }],
  // Compás 164 (Coda)
  [['G3', 'G4'], 1, [3, 5], undefined, { velocity: 0.57, pedal: true }],
  ['D4', 1, 1, undefined, { velocity: 0.5, pedal: false, hands: ['left'] }],
  ['D4', 1, 1, undefined, { velocity: 0.5, pedal: false, hands: ['left'] }],
  // Compás 165 (Coda)
  [['Eb3', 'G4'], 1, [5, 2], undefined, { velocity: 0.55, pedal: true }],
  [['Bb3', 'Bb4'], 1, [1, 4], undefined, { velocity: 0.48, pedal: false, hands: ['left', 'right'] }],
  [['Eb4', 'Eb5'], 1, [2, 5], undefined, { velocity: 0.48, pedal: false, hands: ['left', 'right'] }],
  // Compás 166 (Coda)
  [['C3', 'C5'], 1, [5, 3], undefined, { velocity: 0.53, pedal: true }],
  ['G3', 1, 1, undefined, { velocity: 0.46, pedal: false }],
  [['C4', 'G4'], 1, [2, 2], undefined, { velocity: 0.46, pedal: false, hands: ['left', 'right'] }],
  // Compás 167 (Coda)
  [['D3', 'A4'], 1, [5, 3], undefined, { velocity: 0.51, pedal: false }],
  [['A3', 'F#4'], 1, [1, 1], undefined, { velocity: 0.44, pedal: false, hands: ['left', 'right'] }],
  ['D4', 1, 5, undefined, { velocity: 0.44, pedal: false }],
  // Compás 168 (Coda)
  [['G3', 'Bb4'], 1, [3, 1], undefined, { velocity: 0.49, pedal: true }],
  ['D4', 1, 1, undefined, { velocity: 0.42, pedal: false, hands: ['left'] }],
  ['D4', 1, 1, undefined, { velocity: 0.42, pedal: false, hands: ['left'] }],
  // Compás 169 (Coda)
  [['G3', 'G4'], 1, [5, 2], undefined, { velocity: 0.48, pedal: true }],
  [['D4', 'Bb4'], 1, [1, 4], undefined, { velocity: 0.41, pedal: false, hands: ['left', 'right'] }],
  [['D4', 'D5'], 1, [1, 5], undefined, { velocity: 0.41, pedal: false, hands: ['left', 'right'] }],
  // Compás 170 (Coda)
  [['G3', 'G5'], 1, [5, 1], undefined, { velocity: 0.46, pedal: true }],
  ['D4', 1, 1, undefined, { velocity: 0.39, pedal: false, hands: ['left'] }],
  [['D4', 'D5'], 1, [1, 3], undefined, { velocity: 0.39, pedal: false, hands: ['left', 'right'] }],
  // Compás 171 (Coda)
  [['C3', 'Eb5'], 1, [5, 4], undefined, { velocity: 0.44, pedal: true }],
  ['G3', 1, 1, undefined, { velocity: 0.37, pedal: false }],
  [['C4', 'C5'], 1, [2, 3], undefined, { velocity: 0.37, pedal: false, hands: ['left', 'right'] }],
  // Compás 172 (Coda)
  [['D3', 'F#5'], 1, [5, 4], undefined, { velocity: 0.42, pedal: false }],
  ['A3', 1, 1, undefined, { velocity: 0.35, pedal: false, hands: ['left'] }],
  [['D4', 'D5'], 1, [2, 3], undefined, { velocity: 0.35, pedal: false, hands: ['left', 'right'] }],
  // Compás 173 (Coda)
  [['G3', 'G5'], 1, [5, 4], undefined, { velocity: 0.4, pedal: true }],
  ['D4', 1, 1, undefined, { velocity: 0.33, pedal: false, hands: ['left'] }],
  ['D4', 1, 1, undefined, { velocity: 0.33, pedal: false, hands: ['left'] }],
  // Compás 174 (Coda)
  [['C3', 'Eb5'], 1, [5, 3], undefined, { velocity: 0.39, pedal: true }],
  [['G3', 'C5'], 1, [1, 1], undefined, { velocity: 0.32, pedal: false }],
  [['C4', 'G4'], 1, [2, 5], undefined, { velocity: 0.32, pedal: false, hands: ['left', 'right'] }],
  // Compás 175 (Coda)
  [['D3', 'F#4'], 1, [5, 4], undefined, { velocity: 0.37, pedal: false }],
  [['A3', 'A4'], 1, [1, 5], undefined, { velocity: 0.3, pedal: false, hands: ['left', 'right'] }],
  ['D4', 1, 2, undefined, { velocity: 0.3, pedal: false, hands: ['left'] }],
  // Compás 176 (Coda)
  [['G3', 'D4', 'G4'], 3, [5, 2, 2], '🎠', { velocity: 0.35, pedal: true, hands: ['left', 'left', 'right'] }],
];

export const CASTILLO_AMBULANTE_HARD_ITEMS: SongStepInput[] = [
  // Compás 1 (Intro)
  [['G2', 'D4'], 0.5, [3, 2], 'Gi-', { velocity: 0.54, pedal: true }],
  ['D3', 0.5, 1, undefined, { velocity: 0.46, pedal: false }],
  [['G3', 'G4'], 0.5, [2, 2], 'ra', { velocity: 0.46, pedal: false }],
  ['Bb3', 0.5, 1, undefined, { velocity: 0.46, pedal: false, hands: ['left'] }],
  [['G3', 'Bb4'], 0.5, [3, 2], 'ya', { velocity: 0.46, pedal: false }],
  ['D3', 0.5, 5, undefined, { velocity: 0.46, pedal: false }],
  // Compás 2 (Intro)
  [['G2', 'D5'], 0.5, [4, 3], undefined, { velocity: 0.55, pedal: true }],
  ['D3', 0.5, 1, undefined, { velocity: 0.48, pedal: false }],
  ['G3', 0.5, 2, undefined, { velocity: 0.48, pedal: false }],
  ['Bb3', 0.5, 1, undefined, { velocity: 0.48, pedal: false, hands: ['left'] }],
  [['G3', 'C5'], 0.5, [3, 3], undefined, { velocity: 0.48, pedal: false }],
  ['D3', 0.5, 5, undefined, { velocity: 0.48, pedal: false }],
  // Compás 3 (Intro)
  [['C2', 'Bb4'], 0.5, [4, 2], undefined, { velocity: 0.57, pedal: true }],
  ['G2', 0.5, 1, undefined, { velocity: 0.49, pedal: false }],
  [['C3', 'A4'], 0.5, [2, 2], undefined, { velocity: 0.49, pedal: false }],
  ['Eb3', 0.5, 1, undefined, { velocity: 0.49, pedal: false }],
  [['C3', 'Bb4'], 0.5, [3, 2], undefined, { velocity: 0.49, pedal: false }],
  ['G2', 0.5, 5, undefined, { velocity: 0.49, pedal: false }],
  // Compás 4 (Intro)
  [['G2', 'G4'], 0.5, [5, 2], undefined, { velocity: 0.58, pedal: true }],
  ['D3', 0.5, 1, undefined, { velocity: 0.51, pedal: false }],
  ['G3', 0.5, 2, undefined, { velocity: 0.51, pedal: false }],
  ['Bb3', 0.5, 1, undefined, { velocity: 0.51, pedal: false, hands: ['left'] }],
  ['G3', 0.5, 3, undefined, { velocity: 0.51, pedal: false }],
  ['D3', 0.5, 5, undefined, { velocity: 0.51, pedal: false }],
  // Compás 5 (Intro)
  [['G2', 'G4'], 0.5, [4, 2], undefined, { velocity: 0.59, pedal: true }],
  ['D3', 0.5, 1, undefined, { velocity: 0.52, pedal: false }],
  [['G3', 'Bb4'], 0.5, [2, 2], undefined, { velocity: 0.52, pedal: false }],
  ['Bb3', 0.5, 1, undefined, { velocity: 0.52, pedal: false, hands: ['left'] }],
  [['G3', 'D5'], 0.5, [3, 3], undefined, { velocity: 0.52, pedal: false }],
  ['D3', 0.5, 5, undefined, { velocity: 0.52, pedal: false }],
  // Compás 6 (Intro)
  [['C2', 'F5'], 0.5, [4, 3], undefined, { velocity: 0.61, pedal: true }],
  ['G2', 0.5, 1, undefined, { velocity: 0.54, pedal: false }],
  ['C3', 0.5, 2, undefined, { velocity: 0.54, pedal: false }],
  ['Eb3', 0.5, 1, undefined, { velocity: 0.54, pedal: false }],
  [['C3', 'Eb5'], 0.5, [3, 3], undefined, { velocity: 0.54, pedal: false }],
  ['G2', 0.5, 5, undefined, { velocity: 0.54, pedal: false }],
  // Compás 7 (Intro)
  [['D2', 'D5'], 0.5, [4, 3], undefined, { velocity: 0.62, pedal: false }],
  ['A2', 0.5, 1, undefined, { velocity: 0.55, pedal: false }],
  [['D3', 'C5'], 0.5, [2, 3], undefined, { velocity: 0.55, pedal: false }],
  ['F#3', 0.5, 1, undefined, { velocity: 0.55, pedal: false }],
  [['D3', 'Bb4'], 0.5, [3, 2], undefined, { velocity: 0.55, pedal: false }],
  ['A2', 0.5, 5, undefined, { velocity: 0.55, pedal: false }],
  // Compás 8 (Intro)
  [['D2', 'D5'], 0.5, [4, 3], undefined, { velocity: 0.64, pedal: false }],
  ['A2', 0.5, 1, undefined, { velocity: 0.57, pedal: false }],
  ['D3', 0.5, 2, undefined, { velocity: 0.57, pedal: false }],
  ['F#3', 0.5, 1, undefined, { velocity: 0.57, pedal: false }],
  ['D3', 0.5, 3, undefined, { velocity: 0.57, pedal: false }],
  ['A2', 0.5, 5, undefined, { velocity: 0.57, pedal: false }],
  // Compás 9 (Intro)
  [['G2', 'D4'], 0.5, [3, 2], undefined, { velocity: 0.66, pedal: true }],
  ['D3', 0.5, 1, undefined, { velocity: 0.58, pedal: false }],
  [['G3', 'G4'], 0.5, [2, 2], undefined, { velocity: 0.58, pedal: false }],
  ['Bb3', 0.5, 1, undefined, { velocity: 0.58, pedal: false, hands: ['left'] }],
  [['G3', 'Bb4'], 0.5, [3, 2], undefined, { velocity: 0.58, pedal: false }],
  ['D3', 0.5, 5, undefined, { velocity: 0.58, pedal: false }],
  // Compás 10 (Intro)
  [['Eb2', 'Eb5'], 0.5, [4, 3], undefined, { velocity: 0.67, pedal: true }],
  ['Bb2', 0.5, 1, undefined, { velocity: 0.6, pedal: false }],
  ['Eb3', 0.5, 2, undefined, { velocity: 0.6, pedal: false }],
  ['G3', 0.5, 1, undefined, { velocity: 0.6, pedal: false }],
  [['Eb3', 'D5'], 0.5, [3, 3], undefined, { velocity: 0.6, pedal: false }],
  ['Bb2', 0.5, 5, undefined, { velocity: 0.6, pedal: false }],
  // Compás 11 (Intro)
  [['C2', 'C5'], 0.5, [4, 3], undefined, { velocity: 0.69, pedal: true }],
  ['G2', 0.5, 1, undefined, { velocity: 0.61, pedal: false }],
  [['C3', 'Bb4'], 0.5, [2, 2], undefined, { velocity: 0.61, pedal: false }],
  ['Eb3', 0.5, 1, undefined, { velocity: 0.61, pedal: false }],
  [['C3', 'A4'], 0.5, [3, 2], undefined, { velocity: 0.61, pedal: false }],
  ['G2', 0.5, 5, undefined, { velocity: 0.61, pedal: false }],
  // Compás 12 (Intro)
  [['D2', 'A4'], 0.5, [4, 2], undefined, { velocity: 0.7, pedal: false }],
  ['A2', 0.5, 1, undefined, { velocity: 0.63, pedal: false }],
  ['D3', 0.5, 2, undefined, { velocity: 0.63, pedal: false }],
  ['F#3', 0.5, 1, undefined, { velocity: 0.63, pedal: false }],
  [['D3', 'F#4'], 0.5, [3, 2], undefined, { velocity: 0.63, pedal: false }],
  ['A2', 0.5, 5, undefined, { velocity: 0.63, pedal: false }],
  // Compás 13 (Intro)
  [['G2', 'G4'], 0.5, [3, 2], undefined, { velocity: 0.72, pedal: true }],
  ['D3', 0.5, 1, undefined, { velocity: 0.65, pedal: false }],
  [['G3', 'Bb4'], 0.5, [2, 2], undefined, { velocity: 0.65, pedal: false }],
  ['Bb3', 0.5, 1, undefined, { velocity: 0.65, pedal: false, hands: ['left'] }],
  [['G3', 'D5'], 0.5, [3, 3], undefined, { velocity: 0.65, pedal: false }],
  ['D3', 0.5, 5, undefined, { velocity: 0.65, pedal: false }],
  // Compás 14 (Intro)
  [['D2', 'C5'], 0.5, [4, 3], undefined, { velocity: 0.73, pedal: false }],
  ['A2', 0.5, 1, undefined, { velocity: 0.66, pedal: false }],
  [['D3', 'A4'], 0.5, [2, 2], undefined, { velocity: 0.66, pedal: false }],
  ['F#3', 0.5, 1, undefined, { velocity: 0.66, pedal: false }],
  [['D3', 'F#4'], 0.5, [3, 2], undefined, { velocity: 0.66, pedal: false }],
  ['A2', 0.5, 5, undefined, { velocity: 0.66, pedal: false }],
  // Compás 15 (Intro)
  [['D2', 'D4'], 0.5, [4, 2], undefined, { velocity: 0.74, pedal: false }],
  ['A2', 0.5, 1, undefined, { velocity: 0.67, pedal: false }],
  [['D3', 'F#4'], 0.5, [2, 2], undefined, { velocity: 0.67, pedal: false }],
  ['F#3', 0.5, 1, undefined, { velocity: 0.67, pedal: false }],
  [['D3', 'A4'], 0.5, [3, 2], undefined, { velocity: 0.67, pedal: false }],
  ['A2', 0.5, 5, undefined, { velocity: 0.67, pedal: false }],
  // Compás 16 (Intro)
  [['D2', 'D5'], 0.5, [4, 3], undefined, { velocity: 0.76, pedal: false }],
  ['A2', 0.5, 1, undefined, { velocity: 0.69, pedal: false }],
  ['D3', 0.5, 2, undefined, { velocity: 0.69, pedal: false }],
  ['F#3', 0.5, 1, undefined, { velocity: 0.69, pedal: false }],
  ['D3', 0.5, 3, undefined, { velocity: 0.69, pedal: false }],
  ['A2', 0.5, 5, undefined, { velocity: 0.69, pedal: false }],
  // Compás 17
  [['G2', 'G3', 'Bb3', 'D4'], 1, [5, 1, 1, 2], '✨ Vals A', { velocity: 0.82, pedal: true }],
  [['D3', 'G3', 'Bb3', 'G4'], 1, [5, 2, 1, 5], undefined, { velocity: 0.75, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  [['D3', 'G3', 'Bb3', 'Bb4'], 1, [5, 2, 1, 1], undefined, { velocity: 0.75, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 18
  [['G2', 'G3', 'Bb4', 'D5'], 1, [5, 1, 1, 2], undefined, { velocity: 0.82, pedal: true }],
  [['D3', 'G3', 'Bb3'], 1, [5, 2, 1], undefined, { velocity: 0.75, pedal: false, hands: ['left', 'left', 'left'] }],
  [['D3', 'G3', 'Bb3', 'C5'], 1, [5, 2, 1, 3], undefined, { velocity: 0.75, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 19
  [['C2', 'C3', 'G4', 'Bb4'], 1, [5, 1, 1, 2], undefined, { velocity: 0.82, pedal: true }],
  [['G2', 'C3', 'Eb3', 'A4'], 1, [5, 2, 1, 1], undefined, { velocity: 0.75, pedal: false }],
  [['G2', 'C3', 'Eb3', 'Bb4'], 1, [5, 2, 1, 2], undefined, { velocity: 0.75, pedal: false }],
  // Compás 20
  [['G2', 'G3', 'Bb3', 'G4'], 1, [5, 1, 1, 5], undefined, { velocity: 0.82, pedal: true }],
  [['D3', 'G3', 'Bb3'], 1, [5, 2, 1], undefined, { velocity: 0.75, pedal: false, hands: ['left', 'left', 'left'] }],
  [['D3', 'G3', 'Bb3'], 1, [5, 2, 1], undefined, { velocity: 0.75, pedal: false, hands: ['left', 'left', 'left'] }],
  // Compás 21
  [['G2', 'G3', 'Bb3', 'G4'], 1, [5, 1, 1, 5], undefined, { velocity: 0.82, pedal: true }],
  [['D3', 'G3', 'Bb3', 'Bb4'], 1, [5, 2, 1, 1], undefined, { velocity: 0.75, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  [['D3', 'G3', 'Bb3', 'D5'], 1, [5, 2, 1, 3], undefined, { velocity: 0.75, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 22
  [['F2', 'F3', 'A4', 'F5'], 1, [5, 1, 1, 5], undefined, { velocity: 0.82, pedal: true }],
  [['C3', 'F3', 'A3'], 1, [5, 2, 1], undefined, { velocity: 0.75, pedal: false, hands: ['left', 'left', 'left'] }],
  [['C3', 'F3', 'A3', 'Eb5'], 1, [5, 2, 1, 3], undefined, { velocity: 0.75, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 23
  [['Bb1', 'Bb2', 'Bb4', 'D5'], 1, [5, 1, 1, 2], undefined, { velocity: 0.82, pedal: true }],
  [['F2', 'Bb2', 'D3', 'C5'], 1, [5, 2, 1, 1], undefined, { velocity: 0.75, pedal: false }],
  [['F2', 'Bb2', 'D3', 'Bb4'], 1, [5, 2, 1, 4], undefined, { velocity: 0.75, pedal: false }],
  // Compás 24
  [['D2', 'D3', 'F#4', 'D5'], 1, [5, 1, 1, 5], undefined, { velocity: 0.82, pedal: false }],
  [['A2', 'D3', 'F#3'], 1, [5, 2, 1], undefined, { velocity: 0.75, pedal: false }],
  [['A2', 'D3', 'F#3'], 1, [5, 2, 1], undefined, { velocity: 0.75, pedal: false }],
  // Compás 25
  [['Eb2', 'Eb3', 'G4', 'Eb5'], 1, [5, 1, 1, 5], undefined, { velocity: 0.82, pedal: true }],
  [['Bb2', 'Eb3', 'G3', 'D5'], 1, [5, 2, 1, 4], undefined, { velocity: 0.75, pedal: false }],
  [['Bb2', 'Eb3', 'G3', 'C5'], 1, [5, 2, 1, 3], undefined, { velocity: 0.75, pedal: false }],
  // Compás 26
  [['C2', 'C3', 'G4', 'D5'], 1, [5, 1, 1, 4], undefined, { velocity: 0.82, pedal: true }],
  [['G2', 'C3', 'Eb3'], 1, [5, 2, 1], undefined, { velocity: 0.75, pedal: false }],
  [['G2', 'C3', 'Eb3', 'Bb4'], 1, [5, 2, 1, 2], undefined, { velocity: 0.75, pedal: false }],
  // Compás 27
  [['G2', 'G3', 'D4', 'A4'], 1, [5, 1, 1, 4], undefined, { velocity: 0.82, pedal: false }],
  [['D3', 'G3', 'Bb3', 'G4'], 1, [5, 2, 1, 3], undefined, { velocity: 0.75, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  [['D3', 'G3', 'Bb3', 'F#4'], 1, [5, 2, 1, 2], undefined, { velocity: 0.75, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 28
  [['D2', 'D3', 'F#4', 'A4'], 1, [5, 1, 1, 2], undefined, { velocity: 0.82, pedal: false }],
  [['A2', 'D3', 'F#3'], 1, [5, 2, 1], undefined, { velocity: 0.75, pedal: false }],
  [['A2', 'D3', 'F#3'], 1, [5, 2, 1], undefined, { velocity: 0.75, pedal: false }],
  // Compás 29
  [['G2', 'G3', 'G4', 'Bb4'], 1, [5, 1, 1, 2], undefined, { velocity: 0.82, pedal: true }],
  [['D3', 'G3', 'Bb3', 'A4'], 1, [5, 2, 1, 1], undefined, { velocity: 0.75, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  [['D3', 'G3', 'Bb3', 'G4'], 1, [5, 2, 1, 4], undefined, { velocity: 0.75, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 30
  [['C2', 'C3', 'C4', 'A4'], 1, [5, 1, 1, 5], undefined, { velocity: 0.82, pedal: false }],
  [['G2', 'C3', 'Eb3', 'G4'], 1, [5, 2, 1, 4], undefined, { velocity: 0.75, pedal: false }],
  [['G2', 'C3', 'Eb3', 'F#4'], 1, [5, 2, 1, 3], undefined, { velocity: 0.75, pedal: false }],
  // Compás 31
  [['D2', 'D3', 'D4', 'G4'], 1, [5, 1, 1, 3], undefined, { velocity: 0.82, pedal: false }],
  [['A2', 'D3', 'F#3', 'F#4'], 1, [5, 2, 1, 2], undefined, { velocity: 0.75, pedal: false }],
  [['A2', 'D3', 'F#3', 'D4'], 1, [5, 2, 1, 1], undefined, { velocity: 0.75, pedal: false }],
  // Compás 32
  [['G2', 'G3', 'Bb3', 'G4'], 1, [5, 1, 1, 5], undefined, { velocity: 0.82, pedal: true }],
  [['D3', 'G3', 'Bb3'], 1, [5, 2, 1], undefined, { velocity: 0.75, pedal: false, hands: ['left', 'left', 'left'] }],
  [['D3', 'G3', 'Bb3'], 1, [5, 2, 1], undefined, { velocity: 0.75, pedal: false, hands: ['left', 'left', 'left'] }],
  // Compás 33
  [['G2', 'G3', 'D4'], 1, [5, 1, 2], '💫 Vals A (rep.)', { velocity: 0.9, pedal: true }],
  [['D3', 'G3', 'Bb3', 'G4'], 1, [5, 2, 1, 5], undefined, { velocity: 0.83, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  [['D3', 'G3', 'Bb3', 'Bb4'], 1, [5, 2, 1, 1], undefined, { velocity: 0.83, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 34
  [['G2', 'G3', 'D4', 'Bb4', 'D5'], 1, [5, 1, 1, 4, 5], undefined, { velocity: 0.9, pedal: true }],
  [['D3', 'G3', 'Bb3'], 1, [5, 2, 1], undefined, { velocity: 0.83, pedal: false, hands: ['left', 'left', 'left'] }],
  [['D3', 'G3', 'Bb3', 'C5'], 1, [5, 2, 1, 3], undefined, { velocity: 0.83, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 35
  [['C2', 'C3', 'Bb3', 'G4', 'Bb4'], 1, [5, 1, 1, 4, 5], undefined, { velocity: 0.9, pedal: true }],
  [['G2', 'C3', 'Eb3', 'A4'], 1, [5, 2, 1, 4], undefined, { velocity: 0.83, pedal: false }],
  [['G2', 'C3', 'Eb3', 'Bb4'], 1, [5, 2, 1, 5], undefined, { velocity: 0.83, pedal: false }],
  // Compás 36
  [['G2', 'G3', 'D4', 'G4'], 1, [5, 1, 4, 5], undefined, { velocity: 0.9, pedal: true, hands: ['left', 'right', 'right', 'right'] }],
  [['D3', 'G3', 'Bb3'], 1, [5, 2, 1], undefined, { velocity: 0.83, pedal: false, hands: ['left', 'left', 'left'] }],
  [['D3', 'G3', 'Bb3'], 1, [5, 2, 1], undefined, { velocity: 0.83, pedal: false, hands: ['left', 'left', 'left'] }],
  // Compás 37
  [['G2', 'G3', 'D4', 'G4'], 1, [4, 1, 4, 5], undefined, { velocity: 0.9, pedal: true, hands: ['left', 'right', 'right', 'right'] }],
  [['D3', 'G3', 'Bb3', 'Bb4'], 1, [5, 2, 1, 1], undefined, { velocity: 0.83, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  [['D3', 'G3', 'Bb3', 'D5'], 1, [5, 2, 1, 3], undefined, { velocity: 0.83, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 38
  [['F2', 'F3', 'F4', 'C5', 'F5'], 1, [5, 1, 1, 4, 5], undefined, { velocity: 0.9, pedal: true }],
  [['C3', 'F3', 'A3'], 1, [5, 2, 1], undefined, { velocity: 0.83, pedal: false, hands: ['left', 'left', 'left'] }],
  [['C3', 'F3', 'A3', 'Eb5'], 1, [5, 2, 1, 3], undefined, { velocity: 0.83, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 39
  [['Bb1', 'Bb2', 'D4', 'Bb4', 'D5'], 1, [5, 1, 1, 4, 5], undefined, { velocity: 0.9, pedal: true }],
  [['F2', 'Bb2', 'D3', 'C5'], 1, [5, 2, 1, 4], undefined, { velocity: 0.83, pedal: false }],
  [['F2', 'Bb2', 'D3', 'Bb4'], 1, [5, 2, 1, 3], undefined, { velocity: 0.83, pedal: false }],
  // Compás 40
  [['D2', 'D3', 'D4', 'A4', 'D5'], 1, [5, 1, 1, 4, 5], undefined, { velocity: 0.9, pedal: false }],
  [['A2', 'D3', 'F#3'], 1, [5, 2, 1], undefined, { velocity: 0.83, pedal: false }],
  [['A2', 'D3', 'F#3'], 1, [5, 2, 1], undefined, { velocity: 0.83, pedal: false }],
  // Compás 41
  [['Eb2', 'Eb3', 'Eb4', 'Bb4', 'Eb5'], 1, [5, 1, 1, 4, 5], undefined, { velocity: 0.9, pedal: true }],
  [['Bb2', 'Eb3', 'G3', 'D5'], 1, [5, 2, 1, 4], undefined, { velocity: 0.83, pedal: false }],
  [['Bb2', 'Eb3', 'G3', 'C5'], 1, [5, 2, 1, 3], undefined, { velocity: 0.83, pedal: false }],
  // Compás 42
  [['C2', 'C3', 'D4', 'G4', 'D5'], 1, [5, 1, 1, 2, 5], undefined, { velocity: 0.9, pedal: true }],
  [['G2', 'C3', 'Eb3'], 1, [5, 2, 1], undefined, { velocity: 0.83, pedal: false }],
  [['G2', 'C3', 'Eb3', 'Bb4'], 1, [5, 2, 1, 2], undefined, { velocity: 0.83, pedal: false }],
  // Compás 43
  [['G2', 'G3', 'A3', 'D4', 'A4'], 1, [5, 1, 1, 2, 5], undefined, { velocity: 0.9, pedal: false }],
  [['D3', 'G3', 'Bb3', 'G4'], 1, [5, 2, 1, 4], undefined, { velocity: 0.83, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  [['D3', 'G3', 'Bb3', 'F#4'], 1, [5, 2, 1, 3], undefined, { velocity: 0.83, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 44
  [['D2', 'D3', 'A3', 'F#4', 'A4'], 1, [5, 1, 1, 4, 5], undefined, { velocity: 0.9, pedal: false }],
  [['A2', 'D3', 'F#3'], 1, [5, 2, 1], undefined, { velocity: 0.83, pedal: false }],
  [['A2', 'D3', 'F#3'], 1, [5, 2, 1], undefined, { velocity: 0.83, pedal: false }],
  // Compás 45
  [['G2', 'G3', 'Bb3', 'G4', 'Bb4'], 1, [5, 1, 1, 4, 5], undefined, { velocity: 0.9, pedal: true }],
  [['D3', 'G3', 'Bb3', 'A4'], 1, [5, 2, 1, 4], undefined, { velocity: 0.83, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  [['D3', 'G3', 'Bb3', 'G4'], 1, [5, 2, 1, 3], undefined, { velocity: 0.83, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 46
  [['C2', 'C3', 'A3', 'Eb4', 'A4'], 1, [5, 1, 1, 4, 5], undefined, { velocity: 0.9, pedal: false }],
  [['G2', 'C3', 'Eb3', 'G4'], 1, [5, 2, 1, 4], undefined, { velocity: 0.83, pedal: false }],
  [['G2', 'C3', 'Eb3', 'F#4'], 1, [5, 2, 1, 3], undefined, { velocity: 0.83, pedal: false }],
  // Compás 47
  [['D2', 'D3', 'G3', 'D4', 'G4'], 1, [5, 1, 1, 4, 5], undefined, { velocity: 0.9, pedal: false, hands: ['left', 'left', 'right', 'right', 'right'] }],
  [['A2', 'D3', 'F#3', 'F#4'], 1, [5, 2, 1, 4], undefined, { velocity: 0.83, pedal: false }],
  [['A2', 'D3', 'F#3', 'D4'], 1, [5, 2, 1, 2], undefined, { velocity: 0.83, pedal: false }],
  // Compás 48
  [['G2', 'G3', 'D4', 'G4'], 1, [3, 1, 4, 5], undefined, { velocity: 0.9, pedal: true, hands: ['left', 'right', 'right', 'right'] }],
  [['D3', 'G3', 'Bb3'], 1, [5, 2, 1], undefined, { velocity: 0.83, pedal: false, hands: ['left', 'left', 'left'] }],
  [['D3', 'G3', 'Bb3'], 1, [5, 2, 1], undefined, { velocity: 0.83, pedal: false, hands: ['left', 'left', 'left'] }],
  // Compás 49
  [['Bb1', 'D4', 'F4'], 1, [4, 1, 2], '🎪 Vals B', { velocity: 0.74, pedal: false, staccato: true }],
  [['F2', 'Bb2', 'D3', 'Bb4'], 1, [5, 2, 1, 5], undefined, { velocity: 0.67, pedal: false, staccato: true }],
  [['F2', 'Bb2', 'D3', 'D5'], 1, [5, 2, 1, 1], undefined, { velocity: 0.67, pedal: false, staccato: true }],
  // Compás 50
  [['F2', 'A4', 'C5'], 1, [5, 1, 2], undefined, { velocity: 0.74, pedal: false, staccato: true }],
  [['C3', 'F3', 'A3', 'A4'], 1, [5, 2, 1, 1], undefined, { velocity: 0.67, pedal: false, staccato: true, hands: ['left', 'left', 'left', 'right'] }],
  [['C3', 'F3', 'A3', 'F4'], 1, [5, 2, 1, 5], undefined, { velocity: 0.67, pedal: false, staccato: true, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 51
  [['G2', 'Bb3', 'G4'], 1, [4, 1, 5], undefined, { velocity: 0.74, pedal: false, staccato: true }],
  [['D3', 'G3', 'Bb3', 'Bb4'], 1, [5, 2, 1, 1], undefined, { velocity: 0.67, pedal: false, staccato: true, hands: ['left', 'left', 'left', 'right'] }],
  [['D3', 'G3', 'Bb3', 'D5'], 1, [5, 2, 1, 3], undefined, { velocity: 0.67, pedal: false, staccato: true, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 52
  [['D2', 'F4', 'A4'], 1, [4, 1, 2], undefined, { velocity: 0.74, pedal: false, staccato: true }],
  [['A2', 'D3', 'F3'], 1, [5, 2, 1], undefined, { velocity: 0.67, pedal: false, staccato: true }],
  [['A2', 'D3', 'F3', 'F4'], 1, [5, 2, 1, 2], undefined, { velocity: 0.67, pedal: false, staccato: true }],
  // Compás 53
  [['Eb2', 'Eb4', 'G4'], 1, [4, 1, 2], undefined, { velocity: 0.74, pedal: false, staccato: true }],
  [['Bb2', 'Eb3', 'G3', 'Bb4'], 1, [5, 2, 1, 4], undefined, { velocity: 0.67, pedal: false, staccato: true }],
  [['Bb2', 'Eb3', 'G3', 'Eb5'], 1, [5, 2, 1, 5], undefined, { velocity: 0.67, pedal: false, staccato: true }],
  // Compás 54
  [['Bb1', 'Bb4', 'D5'], 1, [4, 1, 2], undefined, { velocity: 0.74, pedal: false, staccato: true }],
  [['F2', 'Bb2', 'D3', 'Bb4'], 1, [5, 2, 1, 1], undefined, { velocity: 0.67, pedal: false, staccato: true }],
  [['F2', 'Bb2', 'D3', 'F4'], 1, [5, 2, 1, 5], undefined, { velocity: 0.67, pedal: false, staccato: true }],
  // Compás 55
  [['C2', 'Eb4', 'G4'], 1, [4, 1, 2], undefined, { velocity: 0.74, pedal: false, staccato: true }],
  [['G2', 'C3', 'Eb3', 'Eb4'], 1, [5, 2, 1, 1], undefined, { velocity: 0.67, pedal: false, staccato: true }],
  [['G2', 'C3', 'Eb3', 'C4'], 1, [5, 2, 1, 5], undefined, { velocity: 0.67, pedal: false, staccato: true }],
  // Compás 56
  [['F2', 'A3', 'F4'], 1, [3, 1, 5], undefined, { velocity: 0.74, pedal: false, staccato: true }],
  [['C3', 'F3', 'A3'], 1, [5, 2, 1], undefined, { velocity: 0.67, pedal: false, staccato: true, hands: ['left', 'left', 'left'] }],
  [['C3', 'F3', 'A3', 'C4'], 1, [5, 2, 1, 2], undefined, { velocity: 0.67, pedal: false, staccato: true, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 57
  [['Bb1', 'Bb4', 'D5'], 0.5, [4, 1, 2], undefined, { velocity: 0.74, pedal: false, staccato: true }],
  ['C5', 0.5, 1, undefined, { velocity: 0.67 }],
  [['F2', 'Bb2', 'D3', 'Bb4'], 1, [5, 2, 1, 4], undefined, { velocity: 0.67, pedal: false, staccato: true }],
  [['F2', 'Bb2', 'D3', 'D5'], 1, [5, 2, 1, 5], undefined, { velocity: 0.67, pedal: false, staccato: true }],
  // Compás 58
  [['F2', 'A4', 'C5'], 0.5, [5, 1, 2], undefined, { velocity: 0.74, pedal: false, staccato: true }],
  ['Bb4', 0.5, 1, undefined, { velocity: 0.67 }],
  [['C3', 'F3', 'A3', 'A4'], 1, [5, 2, 1, 4], undefined, { velocity: 0.67, pedal: false, staccato: true, hands: ['left', 'left', 'left', 'right'] }],
  [['C3', 'F3', 'A3', 'C5'], 1, [5, 2, 1, 5], undefined, { velocity: 0.67, pedal: false, staccato: true, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 59
  [['G2', 'G4', 'Bb4'], 0.5, [4, 1, 2], undefined, { velocity: 0.74, pedal: false, staccato: true }],
  ['A4', 0.5, 1, undefined, { velocity: 0.67 }],
  [['D3', 'G3', 'Bb3', 'G4'], 1, [5, 2, 1, 4], undefined, { velocity: 0.67, pedal: false, staccato: true, hands: ['left', 'left', 'left', 'right'] }],
  [['D3', 'G3', 'Bb3', 'Bb4'], 1, [5, 2, 1, 5], undefined, { velocity: 0.67, pedal: false, staccato: true, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 60
  [['D2', 'F4', 'A4'], 1, [4, 1, 2], undefined, { velocity: 0.74, pedal: false, staccato: true }],
  [['A2', 'D3', 'F3'], 1, [5, 2, 1], undefined, { velocity: 0.67, pedal: false, staccato: true }],
  [['A2', 'D3', 'F3', 'F4'], 1, [5, 2, 1, 2], undefined, { velocity: 0.67, pedal: false, staccato: true }],
  // Compás 61
  [['Eb2', 'Eb4', 'G4'], 1, [4, 1, 2], undefined, { velocity: 0.74, pedal: false, staccato: true }],
  [['Bb2', 'Eb3', 'G3', 'Bb4'], 1, [5, 2, 1, 4], undefined, { velocity: 0.67, pedal: false, staccato: true }],
  [['Bb2', 'Eb3', 'G3', 'Eb5'], 1, [5, 2, 1, 5], undefined, { velocity: 0.67, pedal: false, staccato: true }],
  // Compás 62
  [['C2', 'Eb4', 'C5'], 1, [4, 1, 5], undefined, { velocity: 0.74, pedal: false, staccato: true }],
  [['G2', 'C3', 'Eb3', 'A4'], 1, [5, 2, 1, 3], undefined, { velocity: 0.67, pedal: false, staccato: true }],
  [['G2', 'C3', 'Eb3', 'G4'], 1, [5, 2, 1, 2], undefined, { velocity: 0.67, pedal: false, staccato: true }],
  // Compás 63
  [['F2', 'F4', 'A4'], 1, [3, 1, 2], undefined, { velocity: 0.74, pedal: false, staccato: true }],
  [['C3', 'F3', 'A3', 'G4'], 1, [5, 2, 1, 1], undefined, { velocity: 0.67, pedal: false, staccato: true, hands: ['left', 'left', 'left', 'right'] }],
  [['C3', 'F3', 'A3', 'F4'], 1, [5, 2, 1, 4], undefined, { velocity: 0.67, pedal: false, staccato: true, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 64
  [['Bb1', 'D4', 'Bb4'], 1, [4, 1, 5], undefined, { velocity: 0.74, pedal: false, staccato: true }],
  [['F2', 'Bb2', 'D3'], 1, [5, 2, 1], undefined, { velocity: 0.67, pedal: false, staccato: true }],
  [['F2', 'Bb2', 'D3'], 1, [5, 2, 1], undefined, { velocity: 0.67, pedal: false, staccato: true }],
  // Compás 65
  [['Bb1', 'D4', 'F4'], 1, [4, 1, 2], '🎠 Vals B (var.)', { velocity: 0.78, pedal: false, staccato: true }],
  [['F2', 'Bb2', 'D3', 'Bb4'], 1, [5, 2, 1, 5], undefined, { velocity: 0.71, pedal: false, staccato: true }],
  [['F2', 'Bb2', 'D3', 'D5'], 1, [5, 2, 1, 1], undefined, { velocity: 0.71, pedal: false, staccato: true }],
  // Compás 66
  [['F2', 'A4', 'C5'], 1, [5, 1, 2], undefined, { velocity: 0.78, pedal: false, staccato: true }],
  [['C3', 'F3', 'A3', 'A4'], 1, [5, 2, 1, 1], undefined, { velocity: 0.71, pedal: false, staccato: true, hands: ['left', 'left', 'left', 'right'] }],
  [['C3', 'F3', 'A3', 'F4'], 1, [5, 2, 1, 5], undefined, { velocity: 0.71, pedal: false, staccato: true, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 67
  [['G2', 'Bb3', 'G4'], 1, [4, 1, 5], undefined, { velocity: 0.78, pedal: false, staccato: true }],
  [['D3', 'G3', 'Bb3', 'Bb4'], 1, [5, 2, 1, 1], undefined, { velocity: 0.71, pedal: false, staccato: true, hands: ['left', 'left', 'left', 'right'] }],
  [['D3', 'G3', 'Bb3', 'D5'], 1, [5, 2, 1, 3], undefined, { velocity: 0.71, pedal: false, staccato: true, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 68
  [['D2', 'F4', 'A4'], 1, [4, 1, 2], undefined, { velocity: 0.78, pedal: false, staccato: true }],
  [['A2', 'D3', 'F3'], 1, [5, 2, 1], undefined, { velocity: 0.71, pedal: false, staccato: true }],
  [['A2', 'D3', 'F3', 'F4'], 1, [5, 2, 1, 2], undefined, { velocity: 0.71, pedal: false, staccato: true }],
  // Compás 69
  [['Eb2', 'Eb4', 'G4'], 1, [4, 1, 2], undefined, { velocity: 0.78, pedal: false, staccato: true }],
  [['Bb2', 'Eb3', 'G3', 'Bb4'], 1, [5, 2, 1, 4], undefined, { velocity: 0.71, pedal: false, staccato: true }],
  [['Bb2', 'Eb3', 'G3', 'Eb5'], 1, [5, 2, 1, 5], undefined, { velocity: 0.71, pedal: false, staccato: true }],
  // Compás 70
  [['Bb1', 'Bb4', 'D5'], 1, [4, 1, 2], undefined, { velocity: 0.78, pedal: false, staccato: true }],
  [['F2', 'Bb2', 'D3', 'Bb4'], 1, [5, 2, 1, 1], undefined, { velocity: 0.71, pedal: false, staccato: true }],
  [['F2', 'Bb2', 'D3', 'F4'], 1, [5, 2, 1, 5], undefined, { velocity: 0.71, pedal: false, staccato: true }],
  // Compás 71
  [['C2', 'Eb4', 'G4'], 1, [4, 1, 2], undefined, { velocity: 0.78, pedal: false, staccato: true }],
  [['G2', 'C3', 'Eb3', 'Eb4'], 1, [5, 2, 1, 1], undefined, { velocity: 0.71, pedal: false, staccato: true }],
  [['G2', 'C3', 'Eb3', 'C4'], 1, [5, 2, 1, 5], undefined, { velocity: 0.71, pedal: false, staccato: true }],
  // Compás 72
  [['F2', 'A3', 'F4'], 1, [3, 1, 5], undefined, { velocity: 0.78, pedal: false, staccato: true }],
  [['C3', 'F3', 'A3'], 1, [5, 2, 1], undefined, { velocity: 0.71, pedal: false, staccato: true, hands: ['left', 'left', 'left'] }],
  [['C3', 'F3', 'A3', 'C4'], 1, [5, 2, 1, 2], undefined, { velocity: 0.71, pedal: false, staccato: true, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 73
  [['Bb1', 'Bb4', 'D5'], 0.5, [4, 1, 2], undefined, { velocity: 0.78, pedal: false, staccato: true }],
  ['C5', 0.5, 1, undefined, { velocity: 0.71 }],
  [['F2', 'Bb2', 'D3', 'Bb4'], 1, [5, 2, 1, 4], undefined, { velocity: 0.71, pedal: false, staccato: true }],
  [['F2', 'Bb2', 'D3', 'D5'], 1, [5, 2, 1, 5], undefined, { velocity: 0.71, pedal: false, staccato: true }],
  // Compás 74
  [['F2', 'A4', 'C5'], 0.5, [5, 1, 2], undefined, { velocity: 0.78, pedal: false, staccato: true }],
  ['Bb4', 0.5, 1, undefined, { velocity: 0.71 }],
  [['C3', 'F3', 'A3', 'A4'], 1, [5, 2, 1, 4], undefined, { velocity: 0.71, pedal: false, staccato: true, hands: ['left', 'left', 'left', 'right'] }],
  [['C3', 'F3', 'A3', 'C5'], 1, [5, 2, 1, 5], undefined, { velocity: 0.71, pedal: false, staccato: true, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 75
  [['G2', 'G4', 'Bb4'], 0.5, [4, 1, 2], undefined, { velocity: 0.78, pedal: false, staccato: true }],
  ['A4', 0.5, 1, undefined, { velocity: 0.71 }],
  [['D3', 'G3', 'Bb3', 'G4'], 1, [5, 2, 1, 4], undefined, { velocity: 0.71, pedal: false, staccato: true, hands: ['left', 'left', 'left', 'right'] }],
  [['D3', 'G3', 'Bb3', 'Bb4'], 1, [5, 2, 1, 5], undefined, { velocity: 0.71, pedal: false, staccato: true, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 76
  [['D2', 'F4', 'A4'], 1, [4, 1, 2], undefined, { velocity: 0.78, pedal: false, staccato: true }],
  [['A2', 'D3', 'F3'], 1, [5, 2, 1], undefined, { velocity: 0.71, pedal: false, staccato: true }],
  [['A2', 'D3', 'F3', 'F4'], 1, [5, 2, 1, 2], undefined, { velocity: 0.71, pedal: false, staccato: true }],
  // Compás 77
  [['Eb2', 'Eb4', 'G4'], 1, [4, 1, 2], undefined, { velocity: 0.78, pedal: false, staccato: true }],
  [['Bb2', 'Eb3', 'G3', 'Bb4'], 1, [5, 2, 1, 4], undefined, { velocity: 0.71, pedal: false, staccato: true }],
  [['Bb2', 'Eb3', 'G3', 'Eb5'], 1, [5, 2, 1, 5], undefined, { velocity: 0.71, pedal: false, staccato: true }],
  // Compás 78
  [['C2', 'Eb4', 'C5'], 1, [4, 1, 5], undefined, { velocity: 0.78, pedal: false, staccato: true }],
  [['G2', 'C3', 'Eb3', 'A4'], 1, [5, 2, 1, 3], undefined, { velocity: 0.71, pedal: false, staccato: true }],
  [['G2', 'C3', 'Eb3', 'G4'], 1, [5, 2, 1, 2], undefined, { velocity: 0.71, pedal: false, staccato: true }],
  // Compás 79
  [['F2', 'F4', 'A4'], 1, [3, 1, 2], undefined, { velocity: 0.78, pedal: false, staccato: true }],
  [['C3', 'F3', 'A3', 'G4'], 1, [5, 2, 1, 1], undefined, { velocity: 0.71, pedal: false, staccato: true, hands: ['left', 'left', 'left', 'right'] }],
  [['C3', 'F3', 'A3', 'F4'], 1, [5, 2, 1, 4], undefined, { velocity: 0.71, pedal: false, staccato: true, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 80
  [['Bb1', 'D4', 'Bb4'], 1, [4, 1, 5], undefined, { velocity: 0.78, pedal: false, staccato: true }],
  [['F2', 'Bb2', 'D3'], 1, [5, 2, 1], undefined, { velocity: 0.71, pedal: false, staccato: true }],
  [['F2', 'Bb2', 'D3'], 1, [5, 2, 1], undefined, { velocity: 0.71, pedal: false, staccato: true }],
  // Compás 81
  [['G2', 'G3', 'Bb3', 'Bb4'], 1, [5, 1, 1, 5], '🌪️ Vals C', { velocity: 0.9, pedal: true }],
  [['D3', 'G3', 'Bb3'], 1, [5, 2, 1], undefined, { velocity: 0.83, pedal: false, hands: ['left', 'left', 'left'] }],
  [['D3', 'G3', 'Bb3', 'G4'], 1, [5, 2, 1, 2], undefined, { velocity: 0.83, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 82
  [['Ab1', 'Ab2', 'C4', 'C5'], 1, [5, 1, 1, 5], undefined, { velocity: 0.9, pedal: false }],
  [['Eb2', 'Ab2', 'C3'], 1, [5, 2, 1], undefined, { velocity: 0.83, pedal: false }],
  [['Eb2', 'Ab2', 'C3', 'Ab4'], 1, [5, 2, 1, 2], undefined, { velocity: 0.83, pedal: false }],
  // Compás 83
  [['C2', 'C3', 'Eb4', 'Eb5'], 1, [5, 1, 1, 5], undefined, { velocity: 0.9, pedal: true }],
  [['G2', 'C3', 'Eb3', 'D5'], 1, [5, 2, 1, 4], undefined, { velocity: 0.83, pedal: false }],
  [['G2', 'C3', 'Eb3', 'C5'], 1, [5, 2, 1, 3], undefined, { velocity: 0.83, pedal: false }],
  // Compás 84
  [['D2', 'D3', 'D4', 'D5'], 1, [5, 1, 1, 5], undefined, { velocity: 0.9, pedal: false }],
  [['A2', 'D3', 'F#3'], 1, [5, 2, 1], undefined, { velocity: 0.83, pedal: false }],
  [['A2', 'D3', 'F#3', 'A4'], 1, [5, 2, 1, 2], undefined, { velocity: 0.83, pedal: false }],
  // Compás 85
  [['G2', 'G3', 'Bb3', 'Bb4'], 1, [5, 1, 1, 5], undefined, { velocity: 0.9, pedal: true }],
  [['D3', 'G3', 'Bb3', 'C5'], 1, [5, 2, 1, 2], undefined, { velocity: 0.83, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  [['D3', 'G3', 'Bb3', 'D5'], 1, [5, 2, 1, 3], undefined, { velocity: 0.83, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 86
  [['Eb2', 'Eb3', 'Eb4', 'Eb5'], 1, [5, 1, 1, 5], undefined, { velocity: 0.9, pedal: true }],
  [['Bb2', 'Eb3', 'G3'], 1, [5, 2, 1], undefined, { velocity: 0.83, pedal: false }],
  [['Bb2', 'Eb3', 'G3', 'Bb4'], 1, [5, 2, 1, 2], undefined, { velocity: 0.83, pedal: false }],
  // Compás 87
  [['C2', 'C3', 'G3', 'G4'], 1, [5, 1, 1, 5], undefined, { velocity: 0.9, pedal: true, hands: ['left', 'left', 'right', 'right'] }],
  [['G2', 'C3', 'Eb3', 'C5'], 1, [5, 2, 1, 1], undefined, { velocity: 0.83, pedal: false }],
  [['G2', 'C3', 'Eb3', 'Eb5'], 1, [5, 2, 1, 3], undefined, { velocity: 0.83, pedal: false }],
  // Compás 88
  [['D2', 'D3', 'D4', 'D5'], 1, [5, 1, 1, 5], undefined, { velocity: 0.9, pedal: false }],
  [['A2', 'D3', 'F#3'], 1, [5, 2, 1], undefined, { velocity: 0.83, pedal: false }],
  [['A2', 'D3', 'F#3'], 1, [5, 2, 1], undefined, { velocity: 0.83, pedal: false }],
  // Compás 89
  [['G2', 'G3', 'G4', 'G5'], 1, [5, 1, 1, 5], undefined, { velocity: 0.9, pedal: true }],
  [['D3', 'G3', 'Bb3'], 1, [5, 2, 1], undefined, { velocity: 0.83, pedal: false, hands: ['left', 'left', 'left'] }],
  [['D3', 'G3', 'Bb3', 'F5'], 1, [5, 2, 1, 3], undefined, { velocity: 0.83, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 90
  [['F2', 'F3', 'F4', 'F5'], 1, [5, 1, 1, 5], undefined, { velocity: 0.9, pedal: true }],
  [['C3', 'F3', 'A3', 'Eb5'], 1, [5, 2, 1, 4], undefined, { velocity: 0.83, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  [['C3', 'F3', 'A3', 'D5'], 1, [5, 2, 1, 3], undefined, { velocity: 0.83, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 91
  [['Eb2', 'Eb3', 'Eb4', 'Eb5'], 1, [5, 1, 1, 5], undefined, { velocity: 0.9, pedal: true }],
  [['Bb2', 'Eb3', 'G3'], 1, [5, 2, 1], undefined, { velocity: 0.83, pedal: false }],
  [['Bb2', 'Eb3', 'G3', 'C5'], 1, [5, 2, 1, 3], undefined, { velocity: 0.83, pedal: false }],
  // Compás 92
  [['D2', 'D3', 'D4', 'D5'], 1, [5, 1, 1, 5], undefined, { velocity: 0.9, pedal: false }],
  [['A2', 'D3', 'F#3'], 1, [5, 2, 1], undefined, { velocity: 0.83, pedal: false }],
  [['A2', 'D3', 'F#3', 'A4'], 1, [5, 2, 1, 2], undefined, { velocity: 0.83, pedal: false }],
  // Compás 93
  [['C2', 'C3', 'C4', 'C5'], 1, [5, 1, 1, 5], undefined, { velocity: 0.9, pedal: true }],
  [['G2', 'C3', 'Eb3', 'Bb4'], 1, [5, 2, 1, 4], undefined, { velocity: 0.83, pedal: false }],
  [['G2', 'C3', 'Eb3', 'A4'], 1, [5, 2, 1, 3], undefined, { velocity: 0.83, pedal: false }],
  // Compás 94
  [['Eb2', 'Eb3', 'Bb3', 'Bb4'], 1, [5, 1, 1, 5], undefined, { velocity: 0.9, pedal: true }],
  [['Bb2', 'Eb3', 'G3', 'G4'], 1, [5, 2, 1, 3], undefined, { velocity: 0.83, pedal: false }],
  [['Bb2', 'Eb3', 'G3', 'Eb4'], 1, [5, 2, 1, 1], undefined, { velocity: 0.83, pedal: false }],
  // Compás 95
  [['D2', 'D3', 'F#3', 'F#4'], 1, [5, 1, 1, 5], undefined, { velocity: 0.9, pedal: false, hands: ['left', 'left', 'right', 'right'] }],
  [['A2', 'D3', 'F#3', 'A4'], 1, [5, 2, 1, 1], undefined, { velocity: 0.83, pedal: false }],
  [['A2', 'D3', 'F#3', 'D5'], 1, [5, 2, 1, 5], undefined, { velocity: 0.83, pedal: false }],
  // Compás 96
  [['G2', 'G3', 'G4'], 1, [3, 1, 5], undefined, { velocity: 0.9, pedal: true, hands: ['left', 'right', 'right'] }],
  [['D3', 'G3', 'Bb3'], 1, [5, 2, 1], undefined, { velocity: 0.83, pedal: false, hands: ['left', 'left', 'left'] }],
  [['D3', 'G3', 'Bb3'], 1, [5, 2, 1], undefined, { velocity: 0.83, pedal: false, hands: ['left', 'left', 'left'] }],
  // Compás 97
  [['G2', 'G3', 'Bb3', 'Bb4'], 1, [5, 1, 1, 5], '🔥 Vals C (pasión)', { velocity: 0.96, pedal: true }],
  [['D3', 'G3', 'Bb3'], 1, [5, 2, 1], undefined, { velocity: 0.89, pedal: false, hands: ['left', 'left', 'left'] }],
  [['D3', 'G3', 'Bb3', 'G4'], 1, [5, 2, 1, 2], undefined, { velocity: 0.89, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 98
  [['Ab1', 'Ab2', 'C4', 'C5'], 1, [5, 1, 1, 5], undefined, { velocity: 0.96, pedal: false }],
  [['Eb2', 'Ab2', 'C3'], 1, [5, 2, 1], undefined, { velocity: 0.89, pedal: false }],
  [['Eb2', 'Ab2', 'C3', 'Ab4'], 1, [5, 2, 1, 2], undefined, { velocity: 0.89, pedal: false }],
  // Compás 99
  [['C2', 'C3', 'Eb4', 'Eb5'], 1, [5, 1, 1, 5], undefined, { velocity: 0.96, pedal: true }],
  [['G2', 'C3', 'Eb3', 'D5'], 1, [5, 2, 1, 4], undefined, { velocity: 0.89, pedal: false }],
  [['G2', 'C3', 'Eb3', 'C5'], 1, [5, 2, 1, 3], undefined, { velocity: 0.89, pedal: false }],
  // Compás 100
  [['D2', 'D3', 'D4', 'D5'], 1, [5, 1, 1, 5], undefined, { velocity: 0.96, pedal: false }],
  [['A2', 'D3', 'F#3'], 1, [5, 2, 1], undefined, { velocity: 0.89, pedal: false }],
  [['A2', 'D3', 'F#3', 'A4'], 1, [5, 2, 1, 2], undefined, { velocity: 0.89, pedal: false }],
  // Compás 101
  [['G2', 'G3', 'Bb3', 'Bb4'], 1, [5, 1, 1, 5], undefined, { velocity: 0.96, pedal: true }],
  [['D3', 'G3', 'Bb3', 'C5'], 1, [5, 2, 1, 2], undefined, { velocity: 0.89, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  [['D3', 'G3', 'Bb3', 'D5'], 1, [5, 2, 1, 3], undefined, { velocity: 0.89, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 102
  [['Eb2', 'Eb3', 'Eb4', 'Eb5'], 1, [5, 1, 1, 5], undefined, { velocity: 0.96, pedal: true }],
  [['Bb2', 'Eb3', 'G3'], 1, [5, 2, 1], undefined, { velocity: 0.89, pedal: false }],
  [['Bb2', 'Eb3', 'G3', 'Bb4'], 1, [5, 2, 1, 2], undefined, { velocity: 0.89, pedal: false }],
  // Compás 103
  [['C2', 'C3', 'G3', 'G4'], 1, [5, 1, 1, 5], undefined, { velocity: 0.96, pedal: true, hands: ['left', 'left', 'right', 'right'] }],
  [['G2', 'C3', 'Eb3', 'C5'], 1, [5, 2, 1, 1], undefined, { velocity: 0.89, pedal: false }],
  [['G2', 'C3', 'Eb3', 'Eb5'], 1, [5, 2, 1, 3], undefined, { velocity: 0.89, pedal: false }],
  // Compás 104
  [['D2', 'D3', 'D4', 'D5'], 1, [5, 1, 1, 5], undefined, { velocity: 0.96, pedal: false }],
  [['A2', 'D3', 'F#3'], 1, [5, 2, 1], undefined, { velocity: 0.89, pedal: false }],
  [['A2', 'D3', 'F#3'], 1, [5, 2, 1], undefined, { velocity: 0.89, pedal: false }],
  // Compás 105
  [['G2', 'G3', 'G4', 'G5'], 1, [5, 1, 1, 5], undefined, { velocity: 0.96, pedal: true }],
  [['D3', 'G3', 'Bb3'], 1, [5, 2, 1], undefined, { velocity: 0.89, pedal: false, hands: ['left', 'left', 'left'] }],
  [['D3', 'G3', 'Bb3', 'F5'], 1, [5, 2, 1, 3], undefined, { velocity: 0.89, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 106
  [['F2', 'F3', 'F4', 'F5'], 1, [5, 1, 1, 5], undefined, { velocity: 0.96, pedal: true }],
  [['C3', 'F3', 'A3', 'Eb5'], 1, [5, 2, 1, 4], undefined, { velocity: 0.89, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  [['C3', 'F3', 'A3', 'D5'], 1, [5, 2, 1, 3], undefined, { velocity: 0.89, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 107
  [['Eb2', 'Eb3', 'Eb4', 'Eb5'], 1, [5, 1, 1, 5], undefined, { velocity: 0.96, pedal: true }],
  [['Bb2', 'Eb3', 'G3'], 1, [5, 2, 1], undefined, { velocity: 0.89, pedal: false }],
  [['Bb2', 'Eb3', 'G3', 'C5'], 1, [5, 2, 1, 3], undefined, { velocity: 0.89, pedal: false }],
  // Compás 108
  [['D2', 'D3', 'D4', 'D5'], 1, [5, 1, 1, 5], undefined, { velocity: 0.96, pedal: false }],
  [['A2', 'D3', 'F#3'], 1, [5, 2, 1], undefined, { velocity: 0.89, pedal: false }],
  [['A2', 'D3', 'F#3', 'A4'], 1, [5, 2, 1, 2], undefined, { velocity: 0.89, pedal: false }],
  // Compás 109
  [['C2', 'C3', 'C4', 'C5'], 1, [5, 1, 1, 5], undefined, { velocity: 0.96, pedal: true }],
  [['G2', 'C3', 'Eb3', 'Bb4'], 1, [5, 2, 1, 4], undefined, { velocity: 0.89, pedal: false }],
  [['G2', 'C3', 'Eb3', 'A4'], 1, [5, 2, 1, 3], undefined, { velocity: 0.89, pedal: false }],
  // Compás 110
  [['Eb2', 'Eb3', 'Bb3', 'Bb4'], 1, [5, 1, 1, 5], undefined, { velocity: 0.96, pedal: true }],
  [['Bb2', 'Eb3', 'G3', 'G4'], 1, [5, 2, 1, 3], undefined, { velocity: 0.89, pedal: false }],
  [['Bb2', 'Eb3', 'G3', 'Eb4'], 1, [5, 2, 1, 1], undefined, { velocity: 0.89, pedal: false }],
  // Compás 111
  [['D2', 'D3', 'F#3', 'F#4'], 1, [5, 1, 1, 5], undefined, { velocity: 0.96, pedal: false, hands: ['left', 'left', 'right', 'right'] }],
  [['A2', 'D3', 'F#3', 'A4'], 1, [5, 2, 1, 1], undefined, { velocity: 0.89, pedal: false }],
  [['A2', 'D3', 'F#3', 'D5'], 1, [5, 2, 1, 5], undefined, { velocity: 0.89, pedal: false }],
  // Compás 112
  [['G2', 'G3', 'G4'], 1, [3, 1, 5], undefined, { velocity: 0.96, pedal: true, hands: ['left', 'right', 'right'] }],
  [['D3', 'G3', 'Bb3'], 1, [5, 2, 1], undefined, { velocity: 0.89, pedal: false, hands: ['left', 'left', 'left'] }],
  [['D3', 'G3', 'Bb3'], 1, [5, 2, 1], undefined, { velocity: 0.89, pedal: false, hands: ['left', 'left', 'left'] }],
  // Compás 113
  [['A2', 'E3', 'C4', 'E4'], 1, [4, 1, 4, 5], '👑 Grandioso Am', { velocity: 0.98, pedal: true, hands: ['left', 'right', 'right', 'right'] }],
  [['C3', 'E3', 'A3', 'A4'], 1, [5, 3, 1, 1], undefined, { velocity: 0.91, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  [['C3', 'E3', 'A3', 'C5'], 1, [5, 3, 1, 3], undefined, { velocity: 0.91, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 114
  [['A2', 'E3', 'E4', 'C5', 'E5'], 1, [5, 2, 1, 4, 5], undefined, { velocity: 0.98, pedal: true }],
  [['C3', 'E3', 'A3'], 1, [5, 3, 1], undefined, { velocity: 0.91, pedal: false, hands: ['left', 'left', 'left'] }],
  [['C3', 'E3', 'A3', 'D5'], 1, [5, 3, 1, 3], undefined, { velocity: 0.91, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 115
  [['D2', 'D3', 'C4', 'A4', 'C5'], 1, [5, 1, 1, 4, 5], undefined, { velocity: 0.98, pedal: true }],
  [['A2', 'D3', 'F3', 'B4'], 1, [5, 2, 1, 4], undefined, { velocity: 0.91, pedal: false }],
  [['A2', 'D3', 'F3', 'C5'], 1, [5, 2, 1, 5], undefined, { velocity: 0.91, pedal: false }],
  // Compás 116
  [['A2', 'E3', 'A3', 'E4', 'A4'], 1, [5, 2, 1, 4, 5], undefined, { velocity: 0.98, pedal: true }],
  [['C3', 'E3', 'A3'], 1, [5, 3, 1], undefined, { velocity: 0.91, pedal: false, hands: ['left', 'left', 'left'] }],
  [['C3', 'E3', 'A3'], 1, [5, 3, 1], undefined, { velocity: 0.91, pedal: false, hands: ['left', 'left', 'left'] }],
  // Compás 117
  [['A2', 'E3', 'A3', 'E4', 'A4'], 1, [5, 2, 1, 4, 5], undefined, { velocity: 0.98, pedal: true }],
  [['C3', 'E3', 'A3', 'C5'], 1, [5, 3, 1, 1], undefined, { velocity: 0.91, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  [['C3', 'E3', 'A3', 'E5'], 1, [5, 3, 1, 3], undefined, { velocity: 0.91, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 118
  [['G2', 'G3', 'G4', 'D5', 'G5'], 1, [5, 1, 1, 4, 5], undefined, { velocity: 0.98, pedal: true }],
  [['D3', 'G3', 'B3'], 1, [5, 2, 1], undefined, { velocity: 0.91, pedal: false, hands: ['left', 'left', 'left'] }],
  [['D3', 'G3', 'B3', 'F5'], 1, [5, 2, 1, 3], undefined, { velocity: 0.91, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 119
  [['C2', 'C3', 'E4', 'C5', 'E5'], 1, [5, 1, 1, 4, 5], undefined, { velocity: 0.98, pedal: true }],
  [['G2', 'C3', 'E3', 'D5'], 1, [5, 2, 1, 4], undefined, { velocity: 0.91, pedal: false }],
  [['G2', 'C3', 'E3', 'C5'], 1, [5, 2, 1, 3], undefined, { velocity: 0.91, pedal: false }],
  // Compás 120
  [['E2', 'E3', 'E4', 'B4', 'E5'], 1, [5, 1, 1, 4, 5], undefined, { velocity: 0.98, pedal: false }],
  [['B2', 'E3', 'Ab3'], 1, [5, 2, 1], undefined, { velocity: 0.91, pedal: false }],
  [['B2', 'E3', 'Ab3'], 1, [5, 2, 1], undefined, { velocity: 0.91, pedal: false }],
  // Compás 121
  [['F2', 'F3', 'F4', 'C5', 'F5'], 1, [5, 1, 1, 4, 5], undefined, { velocity: 0.98, pedal: true }],
  [['C3', 'F3', 'A3', 'E5'], 1, [5, 2, 1, 4], undefined, { velocity: 0.91, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  [['C3', 'F3', 'A3', 'D5'], 1, [5, 2, 1, 3], undefined, { velocity: 0.91, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 122
  [['D2', 'D3', 'E4', 'A4', 'E5'], 1, [5, 1, 1, 2, 5], undefined, { velocity: 0.98, pedal: true }],
  [['A2', 'D3', 'F3'], 1, [5, 2, 1], undefined, { velocity: 0.91, pedal: false }],
  [['A2', 'D3', 'F3', 'C5'], 1, [5, 2, 1, 3], undefined, { velocity: 0.91, pedal: false }],
  // Compás 123
  [['A2', 'E3', 'B3', 'E4', 'B4'], 1, [5, 2, 1, 2, 5], undefined, { velocity: 0.98, pedal: false }],
  [['C3', 'E3', 'A3', 'A4'], 1, [5, 3, 1, 4], undefined, { velocity: 0.91, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  [['C3', 'E3', 'A3', 'Ab4'], 1, [5, 3, 1, 3], undefined, { velocity: 0.91, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 124
  [['E2', 'E3', 'B3', 'Ab4', 'B4'], 1, [5, 1, 1, 4, 5], undefined, { velocity: 0.98, pedal: false }],
  [['B2', 'E3', 'Ab3'], 1, [5, 2, 1], undefined, { velocity: 0.91, pedal: false }],
  [['B2', 'E3', 'Ab3'], 1, [5, 2, 1], undefined, { velocity: 0.91, pedal: false }],
  // Compás 125
  [['A2', 'E3', 'C4', 'A4', 'C5'], 1, [5, 2, 1, 4, 5], undefined, { velocity: 0.98, pedal: true }],
  [['C3', 'E3', 'A3', 'B4'], 1, [5, 3, 1, 4], undefined, { velocity: 0.91, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  [['C3', 'E3', 'A3', 'A4'], 1, [5, 3, 1, 3], undefined, { velocity: 0.91, pedal: false, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 126
  [['D2', 'D3', 'B3', 'F4', 'B4'], 1, [5, 1, 1, 4, 5], undefined, { velocity: 0.98, pedal: false }],
  [['A2', 'D3', 'F3', 'A4'], 1, [5, 2, 1, 4], undefined, { velocity: 0.91, pedal: false }],
  [['A2', 'D3', 'F3', 'Ab4'], 1, [5, 2, 1, 3], undefined, { velocity: 0.91, pedal: false }],
  // Compás 127
  [['E2', 'E3', 'A3', 'E4', 'A4'], 1, [5, 1, 1, 4, 5], undefined, { velocity: 0.98, pedal: false }],
  [['B2', 'E3', 'Ab3', 'Ab4'], 1, [5, 2, 1, 4], undefined, { velocity: 0.91, pedal: false }],
  [['B2', 'E3', 'Ab3', 'E4'], 1, [5, 2, 1, 2], undefined, { velocity: 0.91, pedal: false }],
  // Compás 128
  [['A2', 'E3', 'A3', 'E4', 'A4'], 1, [5, 2, 1, 4, 5], undefined, { velocity: 0.98, pedal: true }],
  [['C3', 'E3', 'A3'], 1, [5, 3, 1], undefined, { velocity: 0.91, pedal: false, hands: ['left', 'left', 'left'] }],
  [['C3', 'E3', 'A3'], 1, [5, 3, 1], undefined, { velocity: 0.91, pedal: false, hands: ['left', 'left', 'left'] }],
  // Compás 129
  [['A1', 'E4', 'E5'], 0.5, [4, 1, 5], '🌌 Transición', { velocity: 0.92, pedal: true }],
  ['E2', 0.5, 1, undefined, { velocity: 0.85, pedal: false }],
  [['A2', 'C5'], 0.5, [2, 3], undefined, { velocity: 0.85, pedal: false }],
  ['C3', 0.5, 1, undefined, { velocity: 0.85, pedal: false }],
  [['A2', 'A4'], 0.5, [3, 2], undefined, { velocity: 0.85, pedal: false }],
  ['E2', 0.5, 5, undefined, { velocity: 0.85, pedal: false }],
  // Compás 130
  [['C2', 'G4', 'G5'], 0.5, [4, 1, 5], undefined, { velocity: 0.9, pedal: true }],
  ['G2', 0.5, 1, undefined, { velocity: 0.83, pedal: false }],
  ['C3', 0.5, 2, undefined, { velocity: 0.83, pedal: false }],
  ['E3', 0.5, 1, undefined, { velocity: 0.83, pedal: false }],
  [['C3', 'E5'], 0.5, [3, 3], undefined, { velocity: 0.83, pedal: false }],
  ['G2', 0.5, 5, undefined, { velocity: 0.83, pedal: false }],
  // Compás 131
  [['F2', 'F4', 'F5'], 0.5, [3, 1, 5], undefined, { velocity: 0.88, pedal: true }],
  ['C3', 0.5, 1, undefined, { velocity: 0.81, pedal: false }],
  [['F3', 'C5'], 0.5, [2, 3], undefined, { velocity: 0.81, pedal: false }],
  ['A3', 0.5, 1, undefined, { velocity: 0.81, pedal: false, hands: ['left'] }],
  [['F3', 'A4'], 0.5, [3, 2], undefined, { velocity: 0.81, pedal: false }],
  ['C3', 0.5, 5, undefined, { velocity: 0.81, pedal: false }],
  // Compás 132
  [['E2', 'E4', 'E5'], 0.5, [4, 1, 5], undefined, { velocity: 0.87, pedal: false }],
  ['B2', 0.5, 1, undefined, { velocity: 0.8, pedal: false }],
  ['E3', 0.5, 2, undefined, { velocity: 0.8, pedal: false }],
  ['Ab3', 0.5, 1, undefined, { velocity: 0.8, pedal: false }],
  [['E3', 'B4'], 0.5, [3, 2], undefined, { velocity: 0.8, pedal: false }],
  ['B2', 0.5, 5, undefined, { velocity: 0.8, pedal: false }],
  // Compás 133
  [['A1', 'C4', 'C5'], 0.5, [4, 1, 5], undefined, { velocity: 0.85, pedal: true }],
  ['E2', 0.5, 1, undefined, { velocity: 0.78, pedal: false }],
  [['A2', 'E5'], 0.5, [2, 3], undefined, { velocity: 0.78, pedal: false }],
  ['C3', 0.5, 1, undefined, { velocity: 0.78, pedal: false }],
  [['A2', 'A5'], 0.5, [3, 3], undefined, { velocity: 0.78, pedal: false }],
  ['E2', 0.5, 5, undefined, { velocity: 0.78, pedal: false }],
  // Compás 134
  [['D2', 'F4', 'F5'], 0.5, [3, 1, 5], undefined, { velocity: 0.83, pedal: true }],
  ['A2', 0.5, 1, undefined, { velocity: 0.76, pedal: false }],
  ['D3', 0.5, 2, undefined, { velocity: 0.76, pedal: false }],
  ['F3', 0.5, 1, undefined, { velocity: 0.76, pedal: false }],
  [['D3', 'D5'], 0.5, [3, 3], undefined, { velocity: 0.76, pedal: false }],
  ['A2', 0.5, 5, undefined, { velocity: 0.76, pedal: false }],
  // Compás 135
  [['G2', 'D4', 'D5'], 0.5, [3, 1, 5], undefined, { velocity: 0.81, pedal: false }],
  ['D3', 0.5, 1, undefined, { velocity: 0.74, pedal: false }],
  [['G3', 'B4'], 0.5, [2, 2], undefined, { velocity: 0.74, pedal: false }],
  ['B3', 0.5, 1, undefined, { velocity: 0.74, pedal: false, hands: ['left'] }],
  [['G3', 'G4'], 0.5, [3, 2], undefined, { velocity: 0.74, pedal: false }],
  ['D3', 0.5, 5, undefined, { velocity: 0.74, pedal: false }],
  // Compás 136
  [['C2', 'E4', 'E5'], 0.5, [4, 1, 5], undefined, { velocity: 0.79, pedal: true }],
  ['G2', 0.5, 1, undefined, { velocity: 0.72, pedal: false }],
  ['C3', 0.5, 2, undefined, { velocity: 0.72, pedal: false }],
  ['E3', 0.5, 1, undefined, { velocity: 0.72, pedal: false }],
  ['C3', 0.5, 3, undefined, { velocity: 0.72, pedal: false }],
  ['G2', 0.5, 5, undefined, { velocity: 0.72, pedal: false }],
  // Compás 137
  [['Eb2', 'Eb4', 'Eb5'], 0.5, [4, 1, 5], undefined, { velocity: 0.78, pedal: false }],
  ['Bb2', 0.5, 1, undefined, { velocity: 0.71, pedal: false }],
  [['Eb3', 'Bb4'], 0.5, [2, 2], undefined, { velocity: 0.71, pedal: false }],
  ['G3', 0.5, 1, undefined, { velocity: 0.71, pedal: false }],
  [['Eb3', 'G4'], 0.5, [3, 2], undefined, { velocity: 0.71, pedal: false }],
  ['Bb2', 0.5, 5, undefined, { velocity: 0.71, pedal: false }],
  // Compás 138
  [['C2', 'C4', 'C5'], 0.5, [4, 1, 5], undefined, { velocity: 0.76, pedal: true }],
  ['G2', 0.5, 1, undefined, { velocity: 0.69, pedal: false }],
  ['C3', 0.5, 2, undefined, { velocity: 0.69, pedal: false }],
  ['Eb3', 0.5, 1, undefined, { velocity: 0.69, pedal: false }],
  [['C3', 'G4'], 0.5, [3, 2], undefined, { velocity: 0.69, pedal: false }],
  ['G2', 0.5, 5, undefined, { velocity: 0.69, pedal: false }],
  // Compás 139
  [['G2', 'Bb3', 'Bb4'], 0.5, [5, 1, 5], undefined, { velocity: 0.74, pedal: true }],
  ['D3', 0.5, 1, undefined, { velocity: 0.67, pedal: false }],
  [['G3', 'D5'], 0.5, [2, 3], undefined, { velocity: 0.67, pedal: false }],
  ['Bb3', 0.5, 1, undefined, { velocity: 0.67, pedal: false, hands: ['left'] }],
  [['G3', 'G5'], 0.5, [3, 3], undefined, { velocity: 0.67, pedal: false }],
  ['D3', 0.5, 5, undefined, { velocity: 0.67, pedal: false }],
  // Compás 140
  [['D2', 'F#4', 'F#5'], 0.5, [4, 1, 5], undefined, { velocity: 0.72, pedal: false }],
  ['A2', 0.5, 1, undefined, { velocity: 0.65, pedal: false }],
  ['D3', 0.5, 2, undefined, { velocity: 0.65, pedal: false }],
  ['F#3', 0.5, 1, undefined, { velocity: 0.65, pedal: false }],
  [['D3', 'D5'], 0.5, [3, 3], undefined, { velocity: 0.65, pedal: false }],
  ['A2', 0.5, 5, undefined, { velocity: 0.65, pedal: false }],
  // Compás 141
  [['C2', 'Eb5'], 0.5, [4, 3], undefined, { velocity: 0.7, pedal: true }],
  ['G2', 0.5, 1, undefined, { velocity: 0.63, pedal: false }],
  [['C3', 'C5'], 0.5, [2, 3], undefined, { velocity: 0.63, pedal: false }],
  ['Eb3', 0.5, 1, undefined, { velocity: 0.63, pedal: false }],
  [['C3', 'A4'], 0.5, [3, 2], undefined, { velocity: 0.63, pedal: false }],
  ['G2', 0.5, 5, undefined, { velocity: 0.63, pedal: false }],
  // Compás 142
  [['D2', 'D5'], 0.5, [4, 3], undefined, { velocity: 0.69, pedal: false }],
  ['A2', 0.5, 1, undefined, { velocity: 0.62, pedal: false }],
  [['D3', 'A4'], 0.5, [2, 2], undefined, { velocity: 0.62, pedal: false }],
  ['F#3', 0.5, 1, undefined, { velocity: 0.62, pedal: false }],
  [['D3', 'F#4'], 0.5, [3, 2], undefined, { velocity: 0.62, pedal: false }],
  ['A2', 0.5, 5, undefined, { velocity: 0.62, pedal: false }],
  // Compás 143
  [['D2', 'C5'], 0.5, [4, 3], undefined, { velocity: 0.67, pedal: false }],
  ['A2', 0.5, 1, undefined, { velocity: 0.6, pedal: false }],
  [['D3', 'A4'], 0.5, [2, 2], undefined, { velocity: 0.6, pedal: false }],
  ['F#3', 0.5, 1, undefined, { velocity: 0.6, pedal: false }],
  [['D3', 'F#4'], 0.5, [3, 2], undefined, { velocity: 0.6, pedal: false }],
  ['A2', 0.5, 5, undefined, { velocity: 0.6, pedal: false }],
  // Compás 144
  [['D2', 'A4'], 0.5, [4, 2], undefined, { velocity: 0.65, pedal: false }],
  ['A2', 0.5, 1, undefined, { velocity: 0.58, pedal: false }],
  ['D3', 0.5, 2, undefined, { velocity: 0.58, pedal: false }],
  ['F#3', 0.5, 1, undefined, { velocity: 0.58, pedal: false }],
  ['D3', 0.5, 3, undefined, { velocity: 0.58, pedal: false }],
  ['A2', 0.5, 5, undefined, { velocity: 0.58, pedal: false }],
  // Compás 145
  [['G2', 'Bb3', 'D4'], 0.5, [3, 1, 2], '🎠 Retorno Vals A', { velocity: 0.8, pedal: true }],
  ['D3', 0.5, 1, undefined, { velocity: 0.73, pedal: false }],
  [['G3', 'G4'], 0.5, [2, 2], undefined, { velocity: 0.73, pedal: false }],
  ['Bb3', 0.5, 1, undefined, { velocity: 0.73, pedal: false, hands: ['left'] }],
  [['G3', 'Bb4'], 0.5, [3, 2], undefined, { velocity: 0.73, pedal: false }],
  ['D3', 0.5, 5, undefined, { velocity: 0.73, pedal: false }],
  // Compás 146
  [['G2', 'Bb4', 'D5'], 0.5, [4, 1, 2], undefined, { velocity: 0.8, pedal: true }],
  ['D3', 0.5, 1, undefined, { velocity: 0.73, pedal: false }],
  ['G3', 0.5, 2, undefined, { velocity: 0.73, pedal: false }],
  ['Bb3', 0.5, 1, undefined, { velocity: 0.73, pedal: false, hands: ['left'] }],
  [['G3', 'C5'], 0.5, [3, 3], undefined, { velocity: 0.73, pedal: false }],
  ['D3', 0.5, 5, undefined, { velocity: 0.73, pedal: false }],
  // Compás 147
  [['C2', 'G4', 'Bb4'], 0.5, [4, 1, 2], undefined, { velocity: 0.8, pedal: true }],
  ['G2', 0.5, 1, undefined, { velocity: 0.73, pedal: false }],
  [['C3', 'A4'], 0.5, [2, 2], undefined, { velocity: 0.73, pedal: false }],
  ['Eb3', 0.5, 1, undefined, { velocity: 0.73, pedal: false }],
  [['C3', 'Bb4'], 0.5, [3, 2], undefined, { velocity: 0.73, pedal: false }],
  ['G2', 0.5, 5, undefined, { velocity: 0.73, pedal: false }],
  // Compás 148
  [['G2', 'Bb3', 'G4'], 0.5, [5, 1, 5], undefined, { velocity: 0.8, pedal: true }],
  ['D3', 0.5, 1, undefined, { velocity: 0.73, pedal: false }],
  ['G3', 0.5, 2, undefined, { velocity: 0.73, pedal: false }],
  ['Bb3', 0.5, 1, undefined, { velocity: 0.73, pedal: false, hands: ['left'] }],
  ['G3', 0.5, 3, undefined, { velocity: 0.73, pedal: false }],
  ['D3', 0.5, 5, undefined, { velocity: 0.73, pedal: false }],
  // Compás 149
  [['G2', 'Bb3', 'G4'], 0.5, [4, 1, 5], undefined, { velocity: 0.8, pedal: true }],
  ['D3', 0.5, 1, undefined, { velocity: 0.73, pedal: false }],
  [['G3', 'Bb4'], 0.5, [2, 2], undefined, { velocity: 0.73, pedal: false }],
  ['Bb3', 0.5, 1, undefined, { velocity: 0.73, pedal: false, hands: ['left'] }],
  [['G3', 'D5'], 0.5, [3, 3], undefined, { velocity: 0.73, pedal: false }],
  ['D3', 0.5, 5, undefined, { velocity: 0.73, pedal: false }],
  // Compás 150
  [['F2', 'A4', 'F5'], 0.5, [4, 1, 5], undefined, { velocity: 0.8, pedal: true }],
  ['C3', 0.5, 1, undefined, { velocity: 0.73, pedal: false }],
  ['F3', 0.5, 2, undefined, { velocity: 0.73, pedal: false }],
  ['A3', 0.5, 1, undefined, { velocity: 0.73, pedal: false, hands: ['left'] }],
  [['F3', 'Eb5'], 0.5, [3, 3], undefined, { velocity: 0.73, pedal: false }],
  ['C3', 0.5, 5, undefined, { velocity: 0.73, pedal: false }],
  // Compás 151
  [['Bb1', 'Bb4', 'D5'], 0.5, [4, 1, 2], undefined, { velocity: 0.8, pedal: true }],
  ['F2', 0.5, 1, undefined, { velocity: 0.73, pedal: false }],
  [['Bb2', 'C5'], 0.5, [2, 3], undefined, { velocity: 0.73, pedal: false }],
  ['D3', 0.5, 1, undefined, { velocity: 0.73, pedal: false }],
  [['Bb2', 'Bb4'], 0.5, [3, 2], undefined, { velocity: 0.73, pedal: false }],
  ['F2', 0.5, 5, undefined, { velocity: 0.73, pedal: false }],
  // Compás 152
  [['D2', 'F#4', 'D5'], 0.5, [4, 1, 5], undefined, { velocity: 0.8, pedal: false }],
  ['A2', 0.5, 1, undefined, { velocity: 0.73, pedal: false }],
  ['D3', 0.5, 2, undefined, { velocity: 0.73, pedal: false }],
  ['F#3', 0.5, 1, undefined, { velocity: 0.73, pedal: false }],
  ['D3', 0.5, 3, undefined, { velocity: 0.73, pedal: false }],
  ['A2', 0.5, 5, undefined, { velocity: 0.73, pedal: false }],
  // Compás 153
  [['Eb2', 'G4', 'Eb5'], 0.5, [4, 1, 5], undefined, { velocity: 0.8, pedal: true }],
  ['Bb2', 0.5, 1, undefined, { velocity: 0.73, pedal: false }],
  [['Eb3', 'D5'], 0.5, [2, 3], undefined, { velocity: 0.73, pedal: false }],
  ['G3', 0.5, 1, undefined, { velocity: 0.73, pedal: false }],
  [['Eb3', 'C5'], 0.5, [3, 3], undefined, { velocity: 0.73, pedal: false }],
  ['Bb2', 0.5, 5, undefined, { velocity: 0.73, pedal: false }],
  // Compás 154
  [['C2', 'G4', 'D5'], 0.5, [4, 1, 4], undefined, { velocity: 0.8, pedal: true }],
  ['G2', 0.5, 1, undefined, { velocity: 0.73, pedal: false }],
  ['C3', 0.5, 2, undefined, { velocity: 0.73, pedal: false }],
  ['Eb3', 0.5, 1, undefined, { velocity: 0.73, pedal: false }],
  [['C3', 'Bb4'], 0.5, [3, 2], undefined, { velocity: 0.73, pedal: false }],
  ['G2', 0.5, 5, undefined, { velocity: 0.73, pedal: false }],
  // Compás 155
  [['G2', 'D4', 'A4'], 0.5, [5, 1, 4], undefined, { velocity: 0.8, pedal: false }],
  ['D3', 0.5, 1, undefined, { velocity: 0.73, pedal: false }],
  [['G3', 'G4'], 0.5, [2, 2], undefined, { velocity: 0.73, pedal: false }],
  ['Bb3', 0.5, 1, undefined, { velocity: 0.73, pedal: false, hands: ['left'] }],
  [['G3', 'F#4'], 0.5, [3, 2], undefined, { velocity: 0.73, pedal: false }],
  ['D3', 0.5, 5, undefined, { velocity: 0.73, pedal: false }],
  // Compás 156
  [['D2', 'F#4', 'A4'], 0.5, [4, 1, 2], undefined, { velocity: 0.8, pedal: false }],
  ['A2', 0.5, 1, undefined, { velocity: 0.73, pedal: false }],
  ['D3', 0.5, 2, undefined, { velocity: 0.73, pedal: false }],
  ['F#3', 0.5, 1, undefined, { velocity: 0.73, pedal: false }],
  ['D3', 0.5, 3, undefined, { velocity: 0.73, pedal: false }],
  ['A2', 0.5, 5, undefined, { velocity: 0.73, pedal: false }],
  // Compás 157
  [['G2', 'G4', 'Bb4'], 0.5, [3, 1, 2], undefined, { velocity: 0.8, pedal: true }],
  ['D3', 0.5, 1, undefined, { velocity: 0.73, pedal: false }],
  [['G3', 'A4'], 0.5, [2, 2], undefined, { velocity: 0.73, pedal: false }],
  ['Bb3', 0.5, 1, undefined, { velocity: 0.73, pedal: false, hands: ['left'] }],
  [['G3', 'G4'], 0.5, [3, 2], undefined, { velocity: 0.73, pedal: false }],
  ['D3', 0.5, 5, undefined, { velocity: 0.73, pedal: false }],
  // Compás 158
  [['C2', 'C4', 'A4'], 0.5, [4, 1, 5], undefined, { velocity: 0.8, pedal: false }],
  ['G2', 0.5, 1, undefined, { velocity: 0.73, pedal: false }],
  [['C3', 'G4'], 0.5, [2, 2], undefined, { velocity: 0.73, pedal: false }],
  ['Eb3', 0.5, 1, undefined, { velocity: 0.73, pedal: false }],
  [['C3', 'F#4'], 0.5, [3, 2], undefined, { velocity: 0.73, pedal: false }],
  ['G2', 0.5, 5, undefined, { velocity: 0.73, pedal: false }],
  // Compás 159
  [['D2', 'D4', 'G4'], 0.5, [4, 1, 3], undefined, { velocity: 0.8, pedal: false }],
  ['A2', 0.5, 1, undefined, { velocity: 0.73, pedal: false }],
  [['D3', 'F#4'], 0.5, [2, 2], undefined, { velocity: 0.73, pedal: false }],
  ['F#3', 0.5, 1, undefined, { velocity: 0.73, pedal: false }],
  [['D3', 'D4'], 0.5, [3, 2], undefined, { velocity: 0.73, pedal: false }],
  ['A2', 0.5, 5, undefined, { velocity: 0.73, pedal: false }],
  // Compás 160
  [['G2', 'Bb3', 'G4'], 0.5, [3, 1, 5], undefined, { velocity: 0.8, pedal: true }],
  ['D3', 0.5, 1, undefined, { velocity: 0.73, pedal: false }],
  ['G3', 0.5, 2, undefined, { velocity: 0.73, pedal: false }],
  ['Bb3', 0.5, 1, undefined, { velocity: 0.73, pedal: false, hands: ['left'] }],
  ['G3', 0.5, 3, undefined, { velocity: 0.73, pedal: false }],
  ['D3', 0.5, 5, undefined, { velocity: 0.73, pedal: false }],
  // Compás 161 (Coda)
  [['G2', 'D4'], 0.5, [4, 2], '🕰️ Coda', { velocity: 0.64, pedal: true }],
  ['D3', 0.5, 1, undefined, { velocity: 0.57, pedal: false }],
  [['G3', 'G4'], 0.5, [2, 2], undefined, { velocity: 0.57, pedal: false }],
  ['Bb3', 0.5, 1, undefined, { velocity: 0.57, pedal: false, hands: ['left'] }],
  [['G3', 'Bb4'], 0.5, [3, 2], undefined, { velocity: 0.57, pedal: false }],
  ['D3', 0.5, 5, undefined, { velocity: 0.57, pedal: false }],
  // Compás 162 (Coda)
  [['C2', 'C5'], 0.5, [4, 3], undefined, { velocity: 0.62, pedal: true }],
  ['G2', 0.5, 1, undefined, { velocity: 0.55, pedal: false }],
  ['C3', 0.5, 2, undefined, { velocity: 0.55, pedal: false }],
  ['Eb3', 0.5, 1, undefined, { velocity: 0.55, pedal: false }],
  [['C3', 'G4'], 0.5, [3, 2], undefined, { velocity: 0.55, pedal: false }],
  ['G2', 0.5, 5, undefined, { velocity: 0.55, pedal: false }],
  // Compás 163 (Coda)
  [['D2', 'F#4'], 0.5, [4, 2], undefined, { velocity: 0.6, pedal: false }],
  ['A2', 0.5, 1, undefined, { velocity: 0.53, pedal: false }],
  ['D3', 0.5, 2, undefined, { velocity: 0.53, pedal: false }],
  ['F#3', 0.5, 1, undefined, { velocity: 0.53, pedal: false }],
  [['D3', 'D4'], 0.5, [3, 2], undefined, { velocity: 0.53, pedal: false }],
  ['A2', 0.5, 5, undefined, { velocity: 0.53, pedal: false }],
  // Compás 164 (Coda)
  [['G2', 'G4'], 0.5, [3, 2], undefined, { velocity: 0.59, pedal: true }],
  ['D3', 0.5, 1, undefined, { velocity: 0.52, pedal: false }],
  ['G3', 0.5, 2, undefined, { velocity: 0.52, pedal: false }],
  ['Bb3', 0.5, 1, undefined, { velocity: 0.52, pedal: false, hands: ['left'] }],
  ['G3', 0.5, 3, undefined, { velocity: 0.52, pedal: false }],
  ['D3', 0.5, 5, undefined, { velocity: 0.52, pedal: false }],
  // Compás 165 (Coda)
  [['Eb2', 'G4'], 0.5, [4, 2], undefined, { velocity: 0.57, pedal: true }],
  ['Bb2', 0.5, 1, undefined, { velocity: 0.5, pedal: false }],
  [['Eb3', 'Bb4'], 0.5, [2, 2], undefined, { velocity: 0.5, pedal: false }],
  ['G3', 0.5, 1, undefined, { velocity: 0.5, pedal: false }],
  [['Eb3', 'Eb5'], 0.5, [3, 3], undefined, { velocity: 0.5, pedal: false }],
  ['Bb2', 0.5, 5, undefined, { velocity: 0.5, pedal: false }],
  // Compás 166 (Coda)
  [['C2', 'C5'], 0.5, [4, 3], undefined, { velocity: 0.55, pedal: true }],
  ['G2', 0.5, 1, undefined, { velocity: 0.48, pedal: false }],
  ['C3', 0.5, 2, undefined, { velocity: 0.48, pedal: false }],
  ['Eb3', 0.5, 1, undefined, { velocity: 0.48, pedal: false }],
  [['C3', 'G4'], 0.5, [3, 2], undefined, { velocity: 0.48, pedal: false }],
  ['G2', 0.5, 5, undefined, { velocity: 0.48, pedal: false }],
  // Compás 167 (Coda)
  [['D2', 'A4'], 0.5, [4, 2], undefined, { velocity: 0.53, pedal: false }],
  ['A2', 0.5, 1, undefined, { velocity: 0.46, pedal: false }],
  [['D3', 'F#4'], 0.5, [2, 2], undefined, { velocity: 0.46, pedal: false }],
  ['F#3', 0.5, 1, undefined, { velocity: 0.46, pedal: false }],
  [['D3', 'D4'], 0.5, [3, 2], undefined, { velocity: 0.46, pedal: false }],
  ['A2', 0.5, 5, undefined, { velocity: 0.46, pedal: false }],
  // Compás 168 (Coda)
  [['G2', 'Bb4'], 0.5, [3, 2], undefined, { velocity: 0.51, pedal: true }],
  ['D3', 0.5, 1, undefined, { velocity: 0.44, pedal: false }],
  ['G3', 0.5, 2, undefined, { velocity: 0.44, pedal: false }],
  ['Bb3', 0.5, 1, undefined, { velocity: 0.44, pedal: false, hands: ['left'] }],
  ['G3', 0.5, 3, undefined, { velocity: 0.44, pedal: false }],
  ['D3', 0.5, 5, undefined, { velocity: 0.44, pedal: false }],
  // Compás 169 (Coda)
  [['G2', 'G4'], 0.5, [4, 2], undefined, { velocity: 0.5, pedal: true }],
  ['D3', 0.5, 1, undefined, { velocity: 0.43, pedal: false }],
  [['G3', 'Bb4'], 0.5, [2, 2], undefined, { velocity: 0.43, pedal: false }],
  ['Bb3', 0.5, 1, undefined, { velocity: 0.43, pedal: false, hands: ['left'] }],
  [['G3', 'D5'], 0.5, [3, 3], undefined, { velocity: 0.43, pedal: false }],
  ['D3', 0.5, 5, undefined, { velocity: 0.43, pedal: false }],
  // Compás 170 (Coda)
  [['G2', 'G5'], 0.5, [4, 3], undefined, { velocity: 0.48, pedal: true }],
  ['D3', 0.5, 1, undefined, { velocity: 0.41, pedal: false }],
  ['G3', 0.5, 2, undefined, { velocity: 0.41, pedal: false }],
  ['Bb3', 0.5, 1, undefined, { velocity: 0.41, pedal: false, hands: ['left'] }],
  [['G3', 'D5'], 0.5, [3, 3], undefined, { velocity: 0.41, pedal: false }],
  ['D3', 0.5, 5, undefined, { velocity: 0.41, pedal: false }],
  // Compás 171 (Coda)
  [['C2', 'Eb5'], 0.5, [4, 3], undefined, { velocity: 0.46, pedal: true }],
  ['G2', 0.5, 1, undefined, { velocity: 0.39, pedal: false }],
  ['C3', 0.5, 2, undefined, { velocity: 0.39, pedal: false }],
  ['Eb3', 0.5, 1, undefined, { velocity: 0.39, pedal: false }],
  [['C3', 'C5'], 0.5, [3, 3], undefined, { velocity: 0.39, pedal: false }],
  ['G2', 0.5, 5, undefined, { velocity: 0.39, pedal: false }],
  // Compás 172 (Coda)
  [['D2', 'F#5'], 0.5, [4, 3], undefined, { velocity: 0.44, pedal: false }],
  ['A2', 0.5, 1, undefined, { velocity: 0.37, pedal: false }],
  ['D3', 0.5, 2, undefined, { velocity: 0.37, pedal: false }],
  ['F#3', 0.5, 1, undefined, { velocity: 0.37, pedal: false }],
  [['D3', 'D5'], 0.5, [3, 3], undefined, { velocity: 0.37, pedal: false }],
  ['A2', 0.5, 5, undefined, { velocity: 0.37, pedal: false }],
  // Compás 173 (Coda)
  [['G2', 'G5'], 0.5, [3, 3], undefined, { velocity: 0.42, pedal: true }],
  ['D3', 0.5, 1, undefined, { velocity: 0.35, pedal: false }],
  ['G3', 0.5, 2, undefined, { velocity: 0.35, pedal: false }],
  ['Bb3', 0.5, 1, undefined, { velocity: 0.35, pedal: false, hands: ['left'] }],
  ['G3', 0.5, 3, undefined, { velocity: 0.35, pedal: false }],
  ['D3', 0.5, 5, undefined, { velocity: 0.35, pedal: false }],
  // Compás 174 (Coda)
  [['C2', 'Eb5'], 0.5, [4, 3], undefined, { velocity: 0.41, pedal: true }],
  ['G2', 0.5, 1, undefined, { velocity: 0.34, pedal: false }],
  [['C3', 'C5'], 0.5, [2, 3], undefined, { velocity: 0.34, pedal: false }],
  ['Eb3', 0.5, 1, undefined, { velocity: 0.34, pedal: false }],
  [['C3', 'G4'], 0.5, [3, 2], undefined, { velocity: 0.34, pedal: false }],
  ['G2', 0.5, 5, undefined, { velocity: 0.34, pedal: false }],
  // Compás 175 (Coda)
  [['D2', 'F#4'], 0.5, [4, 2], undefined, { velocity: 0.39, pedal: false }],
  ['A2', 0.5, 1, undefined, { velocity: 0.32, pedal: false }],
  [['D3', 'A4'], 0.5, [2, 2], undefined, { velocity: 0.32, pedal: false }],
  ['F#3', 0.5, 1, undefined, { velocity: 0.32, pedal: false }],
  ['D3', 0.5, 3, undefined, { velocity: 0.32, pedal: false }],
  ['A2', 0.5, 5, undefined, { velocity: 0.32, pedal: false }],
  // Compás 176 (Coda)
  [['G2', 'D3', 'Bb3', 'D4', 'G4'], 3, [5, 2, 1, 2, 5], '🎠', { velocity: 0.37, pedal: true }],
];
