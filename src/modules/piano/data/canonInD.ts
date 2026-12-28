import type { SongStepInput } from './songbookHelper';

/**
 * Johann Pachelbel — Canon en Re mayor (P. 37, c. 1694), completo (57 compases = 228 tiempos en 4/4).
 *
 * Arreglado a partir de la partitura completa de dominio público "Canon per 3 Violini e Basso"
 * (Mutopia Project #2047 / IMSLP, licencia CC BY 4.0) usando las 3 voces de violín + bajo continuo:
 *
 *  - Compases 1–2:   Intro del bajo ostinato (D – A – Bm – F#m | G – D – G – A)
 *  - Compases 3–6:   Tema principal cantado
 *  - Compases 7–14:  Variaciones I–II (corcheas y cascada de semicorcheas)
 *  - Compases 15–22: Variaciones III–IV (eco luminoso y arpegios brillantes)
 *  - Compases 23–30: Variaciones V–VI (campanitas cristalinas y oleaje)
 *  - Compases 31–38: Variaciones VII–VIII (latido emotivo y ascenso brillante)
 *  - Compases 39–46: Variaciones IX–X (canto heroico y Gran Clímax)
 *  - Compases 47–52: Variaciones XI–XII (suspiros expresivos y resolución)
 *  - Compases 53–57: Coda canónica (voces de Violín II y III) y acorde final en Re mayor (V1+V2+V3+Bajo)
 *
 * Correcciones musicales respecto al código LilyPond de Mutopia #2047:
 *  - Compases 44, 46 y 49: corregidas las erratas tipográficas `c` -> `cis` (Do#5, tonalidad pura de Re mayor).
 *  - Compás 17 tiempo 1: respeta Re5 (octava inferior de Re6) en lugar de Fa#5.
 *  - Compases 15, 18, 39, 47–49 y 52–56: el bajo ostinato suena sin interrupción en cada tiempo 1–4.
 *  - Compases 53–57: integra las voces cantables de Violín II y III sobre el bajo hasta el acorde final Re–La–Re–Fa#.
 *
 * Todas las notas caben en el teclado exacto de 49 teclas de Olivia (Do2..Do6, MIDI 36..84),
 * preservando Fa# y Do# en los tres niveles y separando mano izquierda (< 57) y derecha (>= 57).
 * Pedal de sustain: en Intermedio y Difícil se marca `pedal: true` en cada cambio armónico del
 * bajo (tiempos enteros 0..223, excluyendo las Campanitas staccato de los compases 23–26) más el
 * acorde final (compás 57). `computePedalBarDurSec` recorta cada cambio al siguiente `pedal: true`
 * (1 tiempo), manteniendo el bajo resonante en corcheas/semicorcheas (nota: al saltar el tramo
 * staccato sin pedal de los compases 23–26, el tiempo 4 del compás 22 alcanza el tope de 4 tiempos;
 * en Difícil ambas notas se apagan al repetirse en 87.5/88, mientras que en Intermedio La2 sigue
 * sonando sobre el tiempo 1 del compás 23 hasta repetirse en el tiempo 2).
 * Fácil (solo mano derecha en negras) reserva `pedal: true` únicamente para el acorde final.
 * Nota: NO reproduce la partitura comercial con copyright "Canon Fantasy" de Lee Galloway (MN0107123).
 */

export const CANON_IN_D_FACIL_BPM = 72;
export const CANON_IN_D_INTERMEDIO_BPM = 78;
export const CANON_IN_D_DIFICIL_BPM = 80;

export const CANON_IN_D_FACIL_ITEMS: SongStepInput[] = [
  // Compás 1 — 🕊️ Intro
  ['D5', 1, 5, "🕊️ Intro", { velocity: 0.45 }],
  ['A4', 1, 3, undefined, { velocity: 0.42 }],
  ['B4', 1, 4, undefined, { velocity: 0.45 }],
  ['F#4', 1, 2, undefined, { velocity: 0.42 }],

  // Compás 2
  ['G4', 1, 3, undefined, { velocity: 0.49 }],
  ['D4', 1, 1, undefined, { velocity: 0.46 }],
  ['G4', 1, 3, undefined, { velocity: 0.49 }],
  ['A4', 1, 1, undefined, { velocity: 0.46 }],

  // Compás 3 — 🎵 Tema principal
  ['F#5', 1, 5, "🎵 Tema principal", { velocity: 0.56 }],
  ['E5', 1, 4, undefined, { velocity: 0.53 }],
  ['D5', 1, 3, undefined, { velocity: 0.56 }],
  ['C#5', 1, 2, undefined, { velocity: 0.53 }],

  // Compás 4
  ['B4', 1, 1, undefined, { velocity: 0.58 }],
  ['A4', 1, 2, undefined, { velocity: 0.55 }],
  ['B4', 1, 3, undefined, { velocity: 0.58 }],
  ['C#5', 1, 4, undefined, { velocity: 0.55 }],

  // Compás 5
  ['D5', 1, 5, undefined, { velocity: 0.6 }],
  ['C#5', 1, 4, undefined, { velocity: 0.57 }],
  ['B4', 1, 3, undefined, { velocity: 0.6 }],
  ['A4', 1, 2, undefined, { velocity: 0.57 }],

  // Compás 6
  ['G4', 1, 1, undefined, { velocity: 0.62 }],
  ['F#4', 1, 3, undefined, { velocity: 0.59 }],
  ['G4', 1, 4, undefined, { velocity: 0.62 }],
  ['E4', 1, 3, undefined, { velocity: 0.59 }],

  // Compás 7 — ✨ Variación I
  ['F#4', 1, 4, "✨ Variación I", { velocity: 0.65 }],
  ['A4', 1, 5, undefined, { velocity: 0.62 }],
  ['F#4', 1, 4, undefined, { velocity: 0.65 }],
  ['E4', 1, 3, undefined, { velocity: 0.62 }],

  // Compás 8
  ['D4', 1, 2, undefined, { velocity: 0.65 }],
  ['D4', 1, 2, undefined, { velocity: 0.62 }],
  ['G4', 1, 4, undefined, { velocity: 0.65 }],
  ['G4', 1, 4, undefined, { velocity: 0.62 }],

  // Compás 9
  ['F#4', 1, 3, undefined, { velocity: 0.65 }],
  ['E4', 1, 2, undefined, { velocity: 0.62 }],
  ['D4', 1, 1, undefined, { velocity: 0.65 }],
  ['A4', 1, 4, undefined, { velocity: 0.62 }],

  // Compás 10
  ['B4', 1, 5, undefined, { velocity: 0.65 }],
  ['A4', 1, 3, undefined, { velocity: 0.62 }],
  ['D5', 1, 4, undefined, { velocity: 0.65 }],
  ['C#5', 1, 3, undefined, { velocity: 0.62 }],

  // Compás 11 — 💧 Cascada
  ['D5', 1, 4, "💧 Cascada", { velocity: 0.71 }],
  ['C#5', 1, 3, undefined, { velocity: 0.68 }],
  ['D5', 1, 4, undefined, { velocity: 0.71 }],
  ['C#5', 1, 3, undefined, { velocity: 0.68 }],

  // Compás 12
  ['G5', 1, 5, undefined, { velocity: 0.71 }],
  ['F#5', 1, 4, undefined, { velocity: 0.68 }],
  ['D5', 1, 2, undefined, { velocity: 0.71 }],
  ['E5', 1, 3, undefined, { velocity: 0.68 }],

  // Compás 13
  ['D5', 1, 2, undefined, { velocity: 0.71 }],
  ['E5', 1, 3, undefined, { velocity: 0.68 }],
  ['F#5', 1, 4, undefined, { velocity: 0.71 }],
  ['C#5', 1, 3, undefined, { velocity: 0.68 }],

  // Compás 14
  ['D5', 1, 5, undefined, { velocity: 0.71 }],
  ['C#5', 1, 4, undefined, { velocity: 0.68 }],
  ['B4', 1, 3, undefined, { velocity: 0.71 }],
  ['A4', 1, 2, undefined, { velocity: 0.68 }],

  // Compás 15 — 🌟 Eco luminoso
  ['F#5', 1, 5, "🌟 Eco luminoso", { velocity: 0.75 }],
  ['E5', 1, 4, undefined, { velocity: 0.72 }],
  ['D5', 1, 3, undefined, { velocity: 0.75 }],
  ['F#5', 1, 5, undefined, { velocity: 0.72 }],

  // Compás 16
  ['B4', 1, 2, undefined, { velocity: 0.75 }],
  ['A4', 1, 1, undefined, { velocity: 0.72 }],
  ['B4', 1, 2, undefined, { velocity: 0.75 }],
  ['C#5', 1, 3, undefined, { velocity: 0.72 }],

  // Compás 17
  ['D5', 1, 4, undefined, { velocity: 0.75 }],
  ['C#5', 1, 3, undefined, { velocity: 0.72 }],
  ['B4', 1, 2, undefined, { velocity: 0.75 }],
  ['D5', 1, 3, undefined, { velocity: 0.72 }],

  // Compás 18
  ['D5', 1, 3, undefined, { velocity: 0.75 }],
  ['D5', 1, 3, undefined, { velocity: 0.72 }],
  ['G5', 1, 4, undefined, { velocity: 0.75 }],
  ['A5', 1, 5, undefined, { velocity: 0.72 }],

  // Compás 19 — 🌊 Arpegios
  ['A5', 1, 5, "🌊 Arpegios", { velocity: 0.79 }],
  ['F#5', 1, 4, undefined, { velocity: 0.76 }],
  ['D5', 1, 3, undefined, { velocity: 0.79 }],
  ['A4', 1, 2, undefined, { velocity: 0.76 }],

  // Compás 20
  ['B4', 1, 3, undefined, { velocity: 0.79 }],
  ['F#4', 1, 1, undefined, { velocity: 0.76 }],
  ['G4', 1, 2, undefined, { velocity: 0.79 }],
  ['A4', 1, 3, undefined, { velocity: 0.76 }],

  // Compás 21
  ['F#5', 1, 5, undefined, { velocity: 0.79 }],
  ['E5', 1, 4, undefined, { velocity: 0.76 }],
  ['D5', 1, 3, undefined, { velocity: 0.79 }],
  ['F#5', 1, 5, undefined, { velocity: 0.76 }],

  // Compás 22
  ['B4', 1, 3, undefined, { velocity: 0.79 }],
  ['A4', 1, 2, undefined, { velocity: 0.76 }],
  ['B4', 1, 3, undefined, { velocity: 0.79 }],
  ['C#5', 1, 4, undefined, { velocity: 0.76 }],

  // Compás 23 — 🔔 Campanitas
  ['D5', 1, 5, "🔔 Campanitas", { velocity: 0.67, staccato: true }],
  ['C#5', 1, 4, undefined, { velocity: 0.64, staccato: true }],
  ['B4', 1, 3, undefined, { velocity: 0.67, staccato: true }],
  ['D5', 1, 4, undefined, { velocity: 0.64, staccato: true }],

  // Compás 24
  ['B4', 1, 3, undefined, { velocity: 0.67, staccato: true }],
  ['A4', 1, 2, undefined, { velocity: 0.64, staccato: true }],
  ['B4', 1, 3, undefined, { velocity: 0.67, staccato: true }],
  ['C#5', 1, 4, undefined, { velocity: 0.64, staccato: true }],

  // Compás 25
  ['A4', 1, 3, undefined, { velocity: 0.67, staccato: true }],
  ['A4', 1, 3, undefined, { velocity: 0.64, staccato: true }],
  ['F#4', 1, 2, undefined, { velocity: 0.67, staccato: true }],
  ['A4', 1, 3, undefined, { velocity: 0.64, staccato: true }],

  // Compás 26
  ['G4', 1, 2, undefined, { velocity: 0.67, staccato: true }],
  ['F#4', 1, 1, undefined, { velocity: 0.64, staccato: true }],
  ['G4', 1, 2, undefined, { velocity: 0.67, staccato: true }],
  ['A4', 1, 1, undefined, { velocity: 0.64, staccato: true }],

  // Compás 27 — 💫 Oleaje
  ['F#5', 1, 4, "💫 Oleaje", { velocity: 0.77 }],
  ['E5', 1, 3, undefined, { velocity: 0.74 }],
  ['D5', 1, 2, undefined, { velocity: 0.77 }],
  ['C#5', 1, 1, undefined, { velocity: 0.74 }],

  // Compás 28
  ['B4', 1, 2, undefined, { velocity: 0.77 }],
  ['A4', 1, 1, undefined, { velocity: 0.74 }],
  ['B4', 1, 2, undefined, { velocity: 0.77 }],
  ['C#5', 1, 3, undefined, { velocity: 0.74 }],

  // Compás 29
  ['D5', 1, 4, undefined, { velocity: 0.77 }],
  ['C#5', 1, 3, undefined, { velocity: 0.74 }],
  ['B4', 1, 2, undefined, { velocity: 0.77 }],
  ['A4', 1, 1, undefined, { velocity: 0.74 }],

  // Compás 30
  ['D5', 1, 3, undefined, { velocity: 0.77 }],
  ['F#5', 1, 4, undefined, { velocity: 0.74 }],
  ['G5', 1, 5, undefined, { velocity: 0.77 }],
  ['E5', 1, 4, undefined, { velocity: 0.74 }],

  // Compás 31 — 💓 Latido
  ['F#4', 1, 1, "💓 Latido", { velocity: 0.83 }],
  ['A4', 1, 3, undefined, { velocity: 0.8 }],
  ['F#4', 1, 2, undefined, { velocity: 0.83 }],
  ['A4', 1, 3, undefined, { velocity: 0.8 }],

  // Compás 32
  ['G4', 1, 2, undefined, { velocity: 0.85 }],
  ['D5', 1, 5, undefined, { velocity: 0.82 }],
  ['D5', 1, 5, undefined, { velocity: 0.85 }],
  ['C#5', 1, 4, undefined, { velocity: 0.82 }],

  // Compás 33
  ['F#4', 1, 1, undefined, { velocity: 0.87 }],
  ['E4', 1, 2, undefined, { velocity: 0.84 }],
  ['D4', 1, 1, undefined, { velocity: 0.87 }],
  ['A4', 1, 4, undefined, { velocity: 0.84 }],

  // Compás 34
  ['B4', 1, 5, undefined, { velocity: 0.89 }],
  ['A4', 1, 4, undefined, { velocity: 0.86 }],
  ['B4', 1, 1, undefined, { velocity: 0.89 }],
  ['C#5', 1, 2, undefined, { velocity: 0.86 }],

  // Compás 35 — 🚀 Ascenso
  ['D5', 1, 3, "🚀 Ascenso", { velocity: 0.87 }],
  ['E5', 1, 4, undefined, { velocity: 0.84 }],
  ['D5', 1, 3, undefined, { velocity: 0.87 }],
  ['C#5', 1, 2, undefined, { velocity: 0.84 }],

  // Compás 36
  ['D5', 1, 3, undefined, { velocity: 0.87 }],
  ['F#5', 1, 4, undefined, { velocity: 0.84 }],
  ['G5', 1, 5, undefined, { velocity: 0.87 }],
  ['E5', 1, 4, undefined, { velocity: 0.84 }],

  // Compás 37
  ['F#5', 1, 5, undefined, { velocity: 0.87 }],
  ['E5', 1, 4, undefined, { velocity: 0.84 }],
  ['D5', 1, 3, undefined, { velocity: 0.87 }],
  ['F#5', 1, 5, undefined, { velocity: 0.84 }],

  // Compás 38
  ['B4', 1, 2, undefined, { velocity: 0.87 }],
  ['D5', 1, 3, undefined, { velocity: 0.84 }],
  ['G5', 1, 5, undefined, { velocity: 0.87 }],
  ['E5', 1, 4, undefined, { velocity: 0.84 }],

  // Compás 39 — 👑 Canto heroico
  ['A4', 1, 1, "👑 Canto heroico", { velocity: 0.89 }],
  ['A4', 1, 3, undefined, { velocity: 0.86 }],
  ['F#4', 1, 2, undefined, { velocity: 0.89 }],
  ['A4', 1, 3, undefined, { velocity: 0.86 }],

  // Compás 40
  ['G4', 1, 2, undefined, { velocity: 0.89 }],
  ['A4', 1, 3, undefined, { velocity: 0.86 }],
  ['G4', 1, 2, undefined, { velocity: 0.89 }],
  ['E4', 1, 1, undefined, { velocity: 0.86 }],

  // Compás 41
  ['F#4', 1, 2, undefined, { velocity: 0.89 }],
  ['E4', 1, 1, undefined, { velocity: 0.86 }],
  ['D5', 1, 4, undefined, { velocity: 0.89 }],
  ['C#5', 1, 2, undefined, { velocity: 0.86 }],

  // Compás 42
  ['D5', 1, 3, undefined, { velocity: 0.89 }],
  ['F#5', 1, 5, undefined, { velocity: 0.86 }],
  ['B4', 1, 2, undefined, { velocity: 0.89 }],
  ['A4', 1, 1, undefined, { velocity: 0.86 }],

  // Compás 43 — 🔥 Gran Clímax
  ['F#5', 1, 5, "🔥 Gran Clímax", { velocity: 0.96 }],
  ['E5', 1, 4, undefined, { velocity: 0.93 }],
  ['D5', 1, 3, undefined, { velocity: 0.96 }],
  ['C#5', 1, 2, undefined, { velocity: 0.93 }],

  // Compás 44
  ['B4', 1, 1, undefined, { velocity: 0.96 }],
  ['D5', 1, 3, undefined, { velocity: 0.93 }],
  ['B4', 1, 2, undefined, { velocity: 0.96 }],
  ['A4', 1, 1, undefined, { velocity: 0.93 }],

  // Compás 45
  ['A5', 1, 5, undefined, { velocity: 0.96 }],
  ['G5', 1, 4, undefined, { velocity: 0.93 }],
  ['F#5', 1, 3, undefined, { velocity: 0.96 }],
  ['E5', 1, 2, undefined, { velocity: 0.93 }],

  // Compás 46
  ['D5', 1, 1, undefined, { velocity: 0.96 }],
  ['D5', 1, 3, undefined, { velocity: 0.93 }],
  ['B4', 1, 2, undefined, { velocity: 0.96 }],
  ['C#5', 1, 3, undefined, { velocity: 0.93 }],

  // Compás 47 — 💜 Suspiros
  ['D5', 1, 4, "💜 Suspiros", { velocity: 0.85 }],
  ['C#5', 1, 3, undefined, { velocity: 0.82 }],
  ['B4', 1, 2, undefined, { velocity: 0.85 }],
  ['A4', 1, 1, undefined, { velocity: 0.82 }],

  // Compás 48
  ['G4', 1, 3, undefined, { velocity: 0.83 }],
  ['F#4', 1, 2, undefined, { velocity: 0.8 }],
  ['F#4', 1, 2, undefined, { velocity: 0.83 }],
  ['E4', 1, 1, undefined, { velocity: 0.8 }],

  // Compás 49
  ['F#4', 1, 2, undefined, { velocity: 0.81 }],
  ['A4', 1, 3, undefined, { velocity: 0.78 }],
  ['D5', 1, 5, undefined, { velocity: 0.81 }],
  ['C#5', 1, 4, undefined, { velocity: 0.78 }],

  // Compás 50
  ['B4', 1, 3, undefined, { velocity: 0.79 }],
  ['D5', 1, 4, undefined, { velocity: 0.76 }],
  ['B4', 1, 3, undefined, { velocity: 0.79 }],
  ['A4', 1, 2, undefined, { velocity: 0.76 }],

  // Compás 51 — 🌅 Resolución
  ['A4', 1, 4, "🌅 Resolución", { velocity: 0.77 }],
  ['G4', 1, 3, undefined, { velocity: 0.74 }],
  ['F#4', 1, 2, undefined, { velocity: 0.77 }],
  ['E4', 1, 1, undefined, { velocity: 0.74 }],

  // Compás 52
  ['D5', 1, 5, undefined, { velocity: 0.77 }],
  ['D5', 1, 5, undefined, { velocity: 0.74 }],
  ['D5', 1, 5, undefined, { velocity: 0.77 }],
  ['C#5', 1, 4, undefined, { velocity: 0.74 }],

  // Compás 53 — 🌙 Coda
  ['A4', 1, 2, "🌙 Coda", { velocity: 0.69 }],
  ['G4', 1, 1, undefined, { velocity: 0.66 }],
  ['F#4', 1, 2, undefined, { velocity: 0.69 }],
  ['E4', 1, 1, undefined, { velocity: 0.66 }],

  // Compás 54
  ['D5', 1, 4, undefined, { velocity: 0.63 }],
  ['D5', 1, 4, undefined, { velocity: 0.6 }],
  ['D5', 1, 4, undefined, { velocity: 0.63 }],
  ['C#5', 1, 3, undefined, { velocity: 0.6 }],

  // Compás 55
  ['F#5', 1, 5, undefined, { velocity: 0.57 }],
  ['E5', 1, 4, undefined, { velocity: 0.54 }],
  ['D5', 1, 3, undefined, { velocity: 0.57 }],
  ['C#5', 1, 2, undefined, { velocity: 0.54 }],

  // Compás 56
  ['D5', 1, 3, undefined, { velocity: 0.51 }],
  ['D5', 1, 3, undefined, { velocity: 0.48 }],
  ['D5', 1, 3, undefined, { velocity: 0.51 }],
  ['C#5', 1, 2, undefined, { velocity: 0.48 }],

  // Compás 57 — ✨ Final
  ['D5', 4, 3, "✨ Final", { velocity: 0.56, pedal: true }]
];

export const CANON_IN_D_INTERMEDIO_ITEMS: SongStepInput[] = [
  // Compás 1 — 🕊️ Intro
  [['D3', 'F#4'], 1, [5, 4], "🕊️ Intro", { velocity: 0.45, pedal: true }],
  [['A2', 'E4'], 1, [5, 3], undefined, { velocity: 0.45, pedal: true }],
  [['B2', 'D4'], 1, [5, 2], undefined, { velocity: 0.45, pedal: true }],
  [['F#2', 'C#4'], 1, [5, 1], undefined, { velocity: 0.45, pedal: true }],

  // Compás 2
  [['G2', 'B4'], 1, [5, 3], undefined, { velocity: 0.49, pedal: true }],
  [['D3', 'A4'], 1, [5, 1], undefined, { velocity: 0.49, pedal: true }],
  [['G2', 'B4'], 1, [5, 2], undefined, { velocity: 0.49, pedal: true }],
  [['A2', 'C#5'], 1, [5, 3], undefined, { velocity: 0.49, pedal: true }],

  // Compás 3 — 🎵 Tema principal
  [['D3', 'F#5'], 1, [5, 4], "🎵 Tema principal", { velocity: 0.56, pedal: true }],
  [['A2', 'E5'], 1, [5, 3], undefined, { velocity: 0.56, pedal: true }],
  [['B2', 'D5'], 1, [5, 2], undefined, { velocity: 0.56, pedal: true }],
  [['F#2', 'C#5'], 1, [5, 1], undefined, { velocity: 0.56, pedal: true }],

  // Compás 4
  [['G2', 'B4'], 1, [5, 3], undefined, { velocity: 0.58, pedal: true }],
  [['D3', 'A4'], 1, [5, 2], undefined, { velocity: 0.58, pedal: true }],
  [['G2', 'B4'], 1, [5, 3], undefined, { velocity: 0.58, pedal: true }],
  [['A2', 'C#5'], 1, [5, 4], undefined, { velocity: 0.58, pedal: true }],

  // Compás 5
  [['D3', 'D5'], 1, [5, 5], undefined, { velocity: 0.6, pedal: true }],
  [['A2', 'C#5'], 1, [5, 4], undefined, { velocity: 0.6, pedal: true }],
  [['B2', 'B4'], 1, [5, 3], undefined, { velocity: 0.6, pedal: true }],
  [['F#2', 'A4'], 1, [5, 2], undefined, { velocity: 0.6, pedal: true }],

  // Compás 6
  [['G2', 'G4'], 1, [5, 1], undefined, { velocity: 0.62, pedal: true }],
  [['D3', 'F#4'], 1, [5, 3], undefined, { velocity: 0.62, pedal: true }],
  [['G2', 'G4'], 1, [5, 4], undefined, { velocity: 0.62, pedal: true }],
  [['A2', 'E4'], 1, [5, 3], undefined, { velocity: 0.62, pedal: true }],

  // Compás 7 — ✨ Variación I
  [['D3', 'D4'], 0.5, [5, 2], "✨ Variación I", { velocity: 0.65, pedal: true }],
  ['F#4', 0.5, 4, undefined, { velocity: 0.62 }],
  [['A2', 'A4'], 0.5, [5, 5], undefined, { velocity: 0.65, pedal: true }],
  ['G4', 0.5, 4, undefined, { velocity: 0.62 }],
  [['B2', 'F#4'], 0.5, [5, 3], undefined, { velocity: 0.65, pedal: true }],
  ['D4', 0.5, 2, undefined, { velocity: 0.62 }],
  [['F#2', 'F#4'], 0.5, [5, 4], undefined, { velocity: 0.65, pedal: true }],
  ['E4', 0.5, 3, undefined, { velocity: 0.62 }],

  // Compás 8
  [['G2', 'D4'], 0.5, [5, 2], undefined, { velocity: 0.65, pedal: true }],
  ['B3', 0.5, 1, undefined, { velocity: 0.62 }],
  [['D3', 'D4'], 0.5, [5, 2], undefined, { velocity: 0.65, pedal: true }],
  ['A4', 0.5, 5, undefined, { velocity: 0.62 }],
  [['G2', 'G4'], 0.5, [5, 3], undefined, { velocity: 0.65, pedal: true }],
  ['B4', 0.5, 5, undefined, { velocity: 0.62 }],
  [['A2', 'A4'], 0.5, [5, 4], undefined, { velocity: 0.65, pedal: true }],
  ['G4', 0.5, 1, undefined, { velocity: 0.62 }],

  // Compás 9
  [['D3', 'F#4'], 0.5, [5, 3], undefined, { velocity: 0.65, pedal: true }],
  ['D4', 0.5, 2, undefined, { velocity: 0.62 }],
  [['A2', 'E4'], 0.5, [5, 1], undefined, { velocity: 0.65, pedal: true }],
  ['C#5', 0.5, 2, undefined, { velocity: 0.62 }],
  [['B2', 'D5'], 0.5, [5, 3], undefined, { velocity: 0.65, pedal: true }],
  ['F#5', 0.5, 4, undefined, { velocity: 0.62 }],
  [['F#2', 'A5'], 0.5, [5, 5], undefined, { velocity: 0.65, pedal: true }],
  ['A4', 0.5, 2, undefined, { velocity: 0.62 }],

  // Compás 10
  [['G2', 'B4'], 0.5, [5, 3], undefined, { velocity: 0.65, pedal: true }],
  ['G4', 0.5, 2, undefined, { velocity: 0.62 }],
  [['D3', 'A4'], 0.5, [5, 3], undefined, { velocity: 0.65, pedal: true }],
  ['F#4', 0.5, 2, undefined, { velocity: 0.62 }],
  [['G2', 'D4'], 0.5, [5, 1], undefined, { velocity: 0.65, pedal: true }],
  ['D5', 0.5, 5, undefined, { velocity: 0.62 }],
  [['A2', 'D5'], 0.5, [5, 5], undefined, { velocity: 0.65, pedal: true }],
  ['C#5', 0.5, 4, undefined, { velocity: 0.62 }],

  // Compás 11 — 💧 Cascada
  [['D3', 'D5'], 0.5, [5, 5], "💧 Cascada", { velocity: 0.71, pedal: true }],
  ['C#5', 0.5, 4, undefined, { velocity: 0.68 }],
  [['A2', 'A4'], 0.5, [5, 2], undefined, { velocity: 0.71, pedal: true }],
  ['E5', 0.5, 5, undefined, { velocity: 0.68 }],
  [['B2', 'D5'], 0.5, [5, 4], undefined, { velocity: 0.71, pedal: true }],
  ['C#5', 0.5, 3, undefined, { velocity: 0.68 }],
  [['F#2', 'C#5'], 0.5, [5, 3], undefined, { velocity: 0.71, pedal: true }],
  ['A4', 0.5, 1, undefined, { velocity: 0.68 }],

  // Compás 12
  [['G2', 'G5'], 0.5, [5, 4], undefined, { velocity: 0.71, pedal: true }],
  ['E5', 0.5, 3, undefined, { velocity: 0.68 }],
  [['D3', 'F#5'], 0.5, [5, 4], undefined, { velocity: 0.71, pedal: true }],
  ['D5', 0.5, 2, undefined, { velocity: 0.68 }],
  [['G2', 'B4'], 0.5, [5, 1], undefined, { velocity: 0.71, pedal: true }],
  ['G4', 0.5, 3, undefined, { velocity: 0.68 }],
  [['A2', 'E4'], 0.5, [5, 2], undefined, { velocity: 0.71, pedal: true }],
  ['F#4', 0.5, 3, undefined, { velocity: 0.68 }],

  // Compás 13
  [['D3', 'D4'], 0.5, [5, 1], undefined, { velocity: 0.71, pedal: true }],
  ['F#4', 0.5, 3, undefined, { velocity: 0.68 }],
  [['A2', 'A4'], 0.5, [5, 4], undefined, { velocity: 0.71, pedal: true }],
  ['A4', 0.5, 4, undefined, { velocity: 0.68 }],
  [['B2', 'F#4'], 0.5, [5, 3], undefined, { velocity: 0.71, pedal: true }],
  ['A4', 0.5, 4, undefined, { velocity: 0.68 }],
  [['F#2', 'A4'], 0.5, [5, 4], undefined, { velocity: 0.71, pedal: true }],
  ['F#4', 0.5, 3, undefined, { velocity: 0.68 }],

  // Compás 14
  [['G2', 'D4'], 0.5, [5, 1], undefined, { velocity: 0.71, pedal: true }],
  ['B4', 0.5, 4, undefined, { velocity: 0.68 }],
  [['D3', 'D5'], 0.5, [5, 5], undefined, { velocity: 0.71, pedal: true }],
  ['B4', 0.5, 4, undefined, { velocity: 0.68 }],
  [['G2', 'G4'], 0.5, [5, 2], undefined, { velocity: 0.71, pedal: true }],
  ['E4', 0.5, 1, undefined, { velocity: 0.68 }],
  [['A2', 'A4'], 0.5, [5, 3], undefined, { velocity: 0.71, pedal: true }],
  ['A4', 0.5, 3, undefined, { velocity: 0.68 }],

  // Compás 15 — 🌟 Eco luminoso
  [['D3', 'F#4'], 0.5, [5, 2], "🌟 Eco luminoso", { velocity: 0.75, pedal: true }],
  ['F#5', 0.5, 5, undefined, { velocity: 0.72 }],
  [['A2', 'E5'], 1, [5, 4], undefined, { velocity: 0.75, pedal: true }],
  ['B2', 0.5, 5, undefined, { velocity: 0.75, pedal: true }],
  ['D5', 0.5, 3, undefined, { velocity: 0.72 }],
  [['F#2', 'F#5'], 1, [5, 5], undefined, { velocity: 0.75, pedal: true }],

  // Compás 16
  [['G2', 'B4'], 1, [5, 2], undefined, { velocity: 0.75, pedal: true }],
  [['D3', 'A4'], 1, [5, 1], undefined, { velocity: 0.75, pedal: true }],
  [['G2', 'B4'], 1, [5, 2], undefined, { velocity: 0.75, pedal: true }],
  [['A2', 'C#5'], 1, [5, 3], undefined, { velocity: 0.75, pedal: true }],

  // Compás 17
  [['D3', 'D5'], 0.5, [5, 4], undefined, { velocity: 0.75, pedal: true }],
  ['D5', 0.5, 4, undefined, { velocity: 0.72 }],
  [['A2', 'C#5'], 1, [5, 3], undefined, { velocity: 0.75, pedal: true }],
  [['B2', 'C#5'], 0.5, [5, 3], undefined, { velocity: 0.75, pedal: true }],
  ['B4', 0.5, 2, undefined, { velocity: 0.72 }],
  [['F#2', 'D5'], 1, [5, 3], undefined, { velocity: 0.75, pedal: true }],

  // Compás 18
  [['G2', 'D5'], 1, [5, 3], undefined, { velocity: 0.75, pedal: true }],
  ['D3', 0.5, 5, undefined, { velocity: 0.75, pedal: true }],
  ['D5', 0.5, 3, undefined, { velocity: 0.72 }],
  [['G2', 'D5'], 0.5, [5, 3], undefined, { velocity: 0.75, pedal: true }],
  ['G5', 0.5, 4, undefined, { velocity: 0.72 }],
  [['A2', 'E5'], 0.5, [5, 3], undefined, { velocity: 0.75, pedal: true }],
  ['A5', 0.5, 5, undefined, { velocity: 0.72 }],

  // Compás 19 — 🌊 Arpegios
  [['D3', 'A5'], 0.5, [5, 5], "🌊 Arpegios", { velocity: 0.79, pedal: true }],
  ['A5', 0.5, 5, undefined, { velocity: 0.76 }],
  [['A2', 'A5'], 0.5, [5, 5], undefined, { velocity: 0.79, pedal: true }],
  ['D5', 0.5, 2, undefined, { velocity: 0.76 }],
  [['B2', 'F#5'], 0.5, [5, 4], undefined, { velocity: 0.79, pedal: true }],
  ['F#5', 0.5, 4, undefined, { velocity: 0.76 }],
  [['F#2', 'A4'], 0.5, [5, 1], undefined, { velocity: 0.79, pedal: true }],
  ['A4', 0.5, 4, undefined, { velocity: 0.76 }],

  // Compás 20
  [['G2', 'G4'], 0.5, [5, 3], undefined, { velocity: 0.79, pedal: true }],
  ['G4', 0.5, 3, undefined, { velocity: 0.76 }],
  [['D3', 'F#4'], 0.5, [5, 2], undefined, { velocity: 0.79, pedal: true }],
  ['F#4', 0.5, 2, undefined, { velocity: 0.76 }],
  [['G2', 'G4'], 0.5, [5, 1], undefined, { velocity: 0.79, pedal: true }],
  ['B4', 0.5, 3, undefined, { velocity: 0.76 }],
  [['A2', 'A4'], 0.5, [5, 1], undefined, { velocity: 0.79, pedal: true }],
  ['E5', 0.5, 2, undefined, { velocity: 0.76 }],

  // Compás 21
  [['D3', 'F#5'], 0.5, [5, 3], undefined, { velocity: 0.79, pedal: true }],
  ['F#5', 0.5, 3, undefined, { velocity: 0.76 }],
  [['A2', 'E5'], 0.5, [5, 2], undefined, { velocity: 0.79, pedal: true }],
  ['F#5', 0.5, 3, undefined, { velocity: 0.76 }],
  [['B2', 'D5'], 0.5, [5, 1], undefined, { velocity: 0.79, pedal: true }],
  ['D5', 0.5, 5, undefined, { velocity: 0.76 }],
  [['F#2', 'F#4'], 0.5, [5, 2], undefined, { velocity: 0.79, pedal: true }],
  ['F#4', 0.5, 2, undefined, { velocity: 0.76 }],

  // Compás 22
  [['G2', 'B4'], 0.5, [5, 4], undefined, { velocity: 0.79, pedal: true }],
  ['B4', 0.5, 4, undefined, { velocity: 0.76 }],
  [['D3', 'A4'], 0.5, [5, 3], undefined, { velocity: 0.79, pedal: true }],
  ['A4', 0.5, 1, undefined, { velocity: 0.76 }],
  [['G2', 'B4'], 0.5, [5, 2], undefined, { velocity: 0.79, pedal: true }],
  ['D5', 0.5, 3, undefined, { velocity: 0.76 }],
  [['A2', 'C#5'], 0.5, [5, 2], undefined, { velocity: 0.79, pedal: true }],
  ['C#5', 0.5, 2, undefined, { velocity: 0.76 }],

  // Compás 23 — 🔔 Campanitas
  [['D3', 'D5'], 0.5, [5, 3], "🔔 Campanitas", { velocity: 0.67, staccato: true }],
  ['F#5', 0.5, 5, undefined, { velocity: 0.64, staccato: true }],
  [['A2', 'C#5'], 0.5, [5, 3], undefined, { velocity: 0.67, staccato: true }],
  ['E5', 0.5, 4, undefined, { velocity: 0.64, staccato: true }],
  [['B2', 'B4'], 0.5, [5, 2], undefined, { velocity: 0.67, staccato: true }],
  ['D5', 0.5, 3, undefined, { velocity: 0.64, staccato: true }],
  [['F#2', 'D5'], 0.5, [5, 5], undefined, { velocity: 0.67, staccato: true }],
  ['A4', 0.5, 3, undefined, { velocity: 0.64, staccato: true }],

  // Compás 24
  [['G2', 'B4'], 0.5, [5, 4], undefined, { velocity: 0.67, staccato: true }],
  ['G4', 0.5, 2, undefined, { velocity: 0.64, staccato: true }],
  [['D3', 'A4'], 0.5, [5, 3], undefined, { velocity: 0.67, staccato: true }],
  ['F#4', 0.5, 2, undefined, { velocity: 0.64, staccato: true }],
  [['G2', 'B4'], 0.5, [5, 4], undefined, { velocity: 0.67, staccato: true }],
  ['G4', 0.5, 2, undefined, { velocity: 0.64, staccato: true }],
  [['A2', 'C#5'], 0.5, [5, 5], undefined, { velocity: 0.67, staccato: true }],
  ['A4', 0.5, 3, undefined, { velocity: 0.64, staccato: true }],

  // Compás 25
  [['D3', 'D5'], 0.5, [5, 5], undefined, { velocity: 0.67, staccato: true }],
  ['A4', 0.5, 3, undefined, { velocity: 0.64, staccato: true }],
  [['A2', 'C#5'], 0.5, [5, 5], undefined, { velocity: 0.67, staccato: true }],
  ['A4', 0.5, 3, undefined, { velocity: 0.64, staccato: true }],
  [['B2', 'B4'], 0.5, [5, 4], undefined, { velocity: 0.67, staccato: true }],
  ['F#4', 0.5, 2, undefined, { velocity: 0.64, staccato: true }],
  [['F#2', 'D5'], 0.5, [5, 5], undefined, { velocity: 0.67, staccato: true }],
  ['A4', 0.5, 3, undefined, { velocity: 0.64, staccato: true }],

  // Compás 26
  [['G2', 'B4'], 0.5, [5, 4], undefined, { velocity: 0.67, staccato: true }],
  ['G4', 0.5, 2, undefined, { velocity: 0.64, staccato: true }],
  [['D3', 'A4'], 0.5, [5, 3], undefined, { velocity: 0.67, staccato: true }],
  ['F#4', 0.5, 2, undefined, { velocity: 0.64, staccato: true }],
  [['G2', 'B4'], 0.5, [5, 3], undefined, { velocity: 0.67, staccato: true }],
  ['G4', 0.5, 1, undefined, { velocity: 0.64, staccato: true }],
  [['A2', 'C#5'], 0.5, [5, 2], undefined, { velocity: 0.67, staccato: true }],
  ['E5', 0.5, 3, undefined, { velocity: 0.64, staccato: true }],

  // Compás 27 — 💫 Oleaje
  [['D3', 'F#5'], 0.5, [5, 4], "💫 Oleaje", { velocity: 0.77, pedal: true }],
  ['G5', 0.5, 5, undefined, { velocity: 0.74 }],
  [['A2', 'E5'], 0.5, [5, 3], undefined, { velocity: 0.77, pedal: true }],
  ['F#5', 0.5, 4, undefined, { velocity: 0.74 }],
  [['B2', 'D5'], 0.5, [5, 2], undefined, { velocity: 0.77, pedal: true }],
  ['D5', 0.5, 4, undefined, { velocity: 0.74 }],
  [['F#2', 'A4'], 0.5, [5, 2], undefined, { velocity: 0.77, pedal: true }],
  ['G4', 0.5, 1, undefined, { velocity: 0.74 }],

  // Compás 28
  [['G2', 'B4'], 0.5, [5, 3], undefined, { velocity: 0.77, pedal: true }],
  ['C#5', 0.5, 4, undefined, { velocity: 0.74 }],
  [['D3', 'A4'], 0.5, [5, 2], undefined, { velocity: 0.77, pedal: true }],
  ['G4', 0.5, 1, undefined, { velocity: 0.74 }],
  [['G2', 'B4'], 0.5, [5, 3], undefined, { velocity: 0.77, pedal: true }],
  ['A4', 0.5, 2, undefined, { velocity: 0.74 }],
  [['A2', 'C#5'], 0.5, [5, 3], undefined, { velocity: 0.77, pedal: true }],
  ['B4', 0.5, 2, undefined, { velocity: 0.74 }],

  // Compás 29
  [['D3', 'D5'], 0.5, [5, 3], undefined, { velocity: 0.77, pedal: true }],
  ['E5', 0.5, 4, undefined, { velocity: 0.74 }],
  [['A2', 'C#5'], 0.5, [5, 3], undefined, { velocity: 0.77, pedal: true }],
  ['D5', 0.5, 4, undefined, { velocity: 0.74 }],
  [['B2', 'B4'], 0.5, [5, 3], undefined, { velocity: 0.77, pedal: true }],
  ['A4', 0.5, 2, undefined, { velocity: 0.74 }],
  [['F#2', 'C#5'], 0.5, [5, 3], undefined, { velocity: 0.77, pedal: true }],
  ['F#5', 0.5, 5, undefined, { velocity: 0.74 }],

  // Compás 30
  [['G2', 'D5'], 0.5, [5, 2], undefined, { velocity: 0.77, pedal: true }],
  ['E5', 0.5, 3, undefined, { velocity: 0.74 }],
  [['D3', 'F#5'], 0.5, [5, 4], undefined, { velocity: 0.77, pedal: true }],
  ['A4', 0.5, 1, undefined, { velocity: 0.74 }],
  [['G2', 'D5'], 0.5, [5, 3], undefined, { velocity: 0.77, pedal: true }],
  ['F#5', 0.5, 5, undefined, { velocity: 0.74 }],
  [['A2', 'E5'], 0.5, [5, 4], undefined, { velocity: 0.77, pedal: true }],
  ['G4', 0.5, 1, undefined, { velocity: 0.74 }],

  // Compás 31 — 💓 Latido
  [['D3', 'F#4'], 0.5, [5, 2], "💓 Latido", { velocity: 0.83, pedal: true }],
  ['A4', 0.5, 3, undefined, { velocity: 0.8 }],
  [['A2', 'A4'], 0.5, [5, 3], undefined, { velocity: 0.83, pedal: true }],
  ['A4', 0.5, 3, undefined, { velocity: 0.8 }],
  [['B2', 'F#4'], 0.5, [5, 2], undefined, { velocity: 0.83, pedal: true }],
  ['F#4', 0.5, 2, undefined, { velocity: 0.8 }],
  [['F#2', 'F#4'], 0.5, [5, 2], undefined, { velocity: 0.83, pedal: true }],
  ['A4', 0.5, 3, undefined, { velocity: 0.8 }],

  // Compás 32
  [['G2', 'G4'], 0.5, [5, 1], undefined, { velocity: 0.85, pedal: true }],
  ['G4', 0.5, 1, undefined, { velocity: 0.82 }],
  [['D3', 'D5'], 0.5, [5, 4], undefined, { velocity: 0.85, pedal: true }],
  ['D5', 0.5, 4, undefined, { velocity: 0.82 }],
  [['G2', 'D5'], 0.5, [5, 4], undefined, { velocity: 0.85, pedal: true }],
  ['B4', 0.5, 3, undefined, { velocity: 0.82 }],
  [['A2', 'A4'], 0.5, [5, 1], undefined, { velocity: 0.85, pedal: true }],
  ['E5', 0.5, 4, undefined, { velocity: 0.82 }],

  // Compás 33
  [['D3', 'A4'], 0.5, [5, 1], undefined, { velocity: 0.87, pedal: true }],
  ['F#5', 0.5, 4, undefined, { velocity: 0.84 }],
  [['A2', 'E5'], 0.5, [5, 3], undefined, { velocity: 0.87, pedal: true }],
  ['E5', 0.5, 3, undefined, { velocity: 0.84 }],
  [['B2', 'D5'], 0.5, [5, 1], undefined, { velocity: 0.87, pedal: true }],
  ['D5', 0.5, 1, undefined, { velocity: 0.84 }],
  [['F#2', 'A5'], 0.5, [5, 4], undefined, { velocity: 0.87, pedal: true }],
  ['A5', 0.5, 4, undefined, { velocity: 0.84 }],

  // Compás 34
  [['G2', 'B5'], 0.5, [5, 5], undefined, { velocity: 0.89, pedal: true }],
  ['B5', 0.5, 5, undefined, { velocity: 0.86 }],
  [['D3', 'A5'], 0.5, [5, 4], undefined, { velocity: 0.89, pedal: true }],
  ['A5', 0.5, 4, undefined, { velocity: 0.86 }],
  [['G2', 'B5'], 0.5, [5, 5], undefined, { velocity: 0.89, pedal: true }],
  ['B5', 0.5, 5, undefined, { velocity: 0.86 }],
  [['A2', 'C#5'], 0.5, [5, 2], undefined, { velocity: 0.89, pedal: true }],
  ['C#5', 0.5, 4, undefined, { velocity: 0.86 }],

  // Compás 35 — 🚀 Ascenso
  [['D3', 'D4'], 0.5, [5, 1], "🚀 Ascenso", { velocity: 0.87, pedal: true }],
  ['F#4', 0.5, 2, undefined, { velocity: 0.84 }],
  [['A2', 'C#5'], 0.5, [5, 4], undefined, { velocity: 0.87, pedal: true }],
  ['E5', 0.5, 5, undefined, { velocity: 0.84 }],
  [['B2', 'B4'], 0.5, [5, 2], undefined, { velocity: 0.87, pedal: true }],
  ['D5', 0.5, 4, undefined, { velocity: 0.84 }],
  [['F#2', 'C#5'], 0.5, [5, 3], undefined, { velocity: 0.87, pedal: true }],
  ['F#4', 0.5, 2, undefined, { velocity: 0.84 }],

  // Compás 36
  [['G2', 'D4'], 0.5, [5, 1], undefined, { velocity: 0.87, pedal: true }],
  ['E4', 0.5, 2, undefined, { velocity: 0.84 }],
  [['D3', 'F#4'], 0.5, [5, 3], undefined, { velocity: 0.87, pedal: true }],
  ['F#4', 0.5, 3, undefined, { velocity: 0.84 }],
  [['G2', 'G4'], 0.5, [5, 4], undefined, { velocity: 0.87, pedal: true }],
  ['G4', 0.5, 2, undefined, { velocity: 0.84 }],
  [['A2', 'E4'], 0.5, [5, 1], undefined, { velocity: 0.87, pedal: true }],
  ['F#4', 0.5, 2, undefined, { velocity: 0.84 }],

  // Compás 37
  [['D3', 'F#5'], 0.5, [5, 5], undefined, { velocity: 0.87, pedal: true }],
  ['D5', 0.5, 3, undefined, { velocity: 0.84 }],
  [['A2', 'A4'], 0.5, [5, 1], undefined, { velocity: 0.87, pedal: true }],
  ['C#5', 0.5, 3, undefined, { velocity: 0.84 }],
  [['B2', 'F#5'], 0.5, [5, 4], undefined, { velocity: 0.87, pedal: true }],
  ['F#5', 0.5, 4, undefined, { velocity: 0.84 }],
  [['F#2', 'F#5'], 0.5, [5, 4], undefined, { velocity: 0.87, pedal: true }],
  ['D5', 0.5, 2, undefined, { velocity: 0.84 }],

  // Compás 38
  [['G2', 'B4'], 0.5, [5, 1], undefined, { velocity: 0.87, pedal: true }],
  ['B4', 0.5, 1, undefined, { velocity: 0.84 }],
  [['D3', 'D5'], 0.5, [5, 2], undefined, { velocity: 0.87, pedal: true }],
  ['D5', 0.5, 5, undefined, { velocity: 0.84 }],
  [['G2', 'G4'], 0.5, [5, 2], undefined, { velocity: 0.87, pedal: true }],
  ['B4', 0.5, 4, undefined, { velocity: 0.84 }],
  [['A2', 'A4'], 0.5, [5, 3], undefined, { velocity: 0.87, pedal: true }],
  ['A4', 0.5, 3, undefined, { velocity: 0.84 }],

  // Compás 39 — 👑 Canto heroico
  [['D3', 'A4'], 1, [5, 3], "👑 Canto heroico", { velocity: 0.89, pedal: true }],
  ['A2', 0.5, 5, undefined, { velocity: 0.89, pedal: true }],
  ['A4', 0.5, 4, undefined, { velocity: 0.86 }],
  [['B2', 'D4'], 1, [5, 1], undefined, { velocity: 0.89, pedal: true }],
  ['F#2', 0.5, 5, undefined, { velocity: 0.89, pedal: true }],
  ['A4', 0.5, 4, undefined, { velocity: 0.86 }],

  // Compás 40
  [['G2', 'G4'], 1, [5, 3], undefined, { velocity: 0.89, pedal: true }],
  [['D3', 'A4'], 1, [5, 4], undefined, { velocity: 0.89, pedal: true }],
  [['G2', 'G4'], 0.5, [5, 3], undefined, { velocity: 0.89, pedal: true }],
  ['D4', 0.5, 1, undefined, { velocity: 0.86 }],
  [['A2', 'D4'], 0.5, [5, 1], undefined, { velocity: 0.89, pedal: true }],
  ['C#4', 0.5, 2, undefined, { velocity: 0.86 }],

  // Compás 41
  [['D3', 'D4'], 0.5, [5, 1], undefined, { velocity: 0.89, pedal: true }],
  ['D5', 0.5, 5, undefined, { velocity: 0.86 }],
  [['A2', 'C#5'], 1, [5, 4], undefined, { velocity: 0.89, pedal: true }],
  [['B2', 'B4'], 1, [5, 3], undefined, { velocity: 0.89, pedal: true }],
  [['F#2', 'A4'], 1, [5, 2], undefined, { velocity: 0.89, pedal: true }],

  // Compás 42
  [['G2', 'D4'], 0.5, [5, 1], undefined, { velocity: 0.89, pedal: true }],
  ['E4', 0.5, 2, undefined, { velocity: 0.86 }],
  [['D3', 'F#4'], 1, [5, 3], undefined, { velocity: 0.89, pedal: true }],
  [['G2', 'B4'], 1, [5, 4], undefined, { velocity: 0.89, pedal: true }],
  [['A2', 'E4'], 0.5, [5, 1], undefined, { velocity: 0.89, pedal: true }],
  ['E4', 0.5, 1, undefined, { velocity: 0.86 }],

  // Compás 43 — 🔥 Gran Clímax
  [['D3', 'F#4'], 0.5, [5, 2], "🔥 Gran Clímax", { velocity: 0.96, pedal: true }],
  ['F#5', 0.5, 5, undefined, { velocity: 0.93 }],
  [['A2', 'F#5'], 0.5, [5, 5], undefined, { velocity: 0.96, pedal: true }],
  ['F#5', 0.5, 5, undefined, { velocity: 0.93 }],
  [['B2', 'D5'], 0.5, [5, 3], undefined, { velocity: 0.96, pedal: true }],
  ['D5', 0.5, 3, undefined, { velocity: 0.93 }],
  [['F#2', 'D5'], 0.5, [5, 3], undefined, { velocity: 0.96, pedal: true }],
  ['D5', 0.5, 3, undefined, { velocity: 0.93 }],

  // Compás 44
  [['G2', 'B4'], 1, [5, 2], undefined, { velocity: 0.96, pedal: true }],
  [['D3', 'D5'], 1, [5, 3], undefined, { velocity: 0.96, pedal: true }],
  [['G2', 'D5'], 0.5, [5, 3], undefined, { velocity: 0.96, pedal: true }],
  ['B4', 0.5, 2, undefined, { velocity: 0.93 }],
  [['A2', 'A4'], 0.5, [5, 1], undefined, { velocity: 0.96, pedal: true }],
  ['A4', 0.5, 1, undefined, { velocity: 0.93 }],

  // Compás 45
  [['D3', 'A4'], 0.5, [5, 1], undefined, { velocity: 0.96, pedal: true }],
  ['A5', 0.5, 4, undefined, { velocity: 0.93 }],
  [['A2', 'A5'], 0.5, [5, 4], undefined, { velocity: 0.96, pedal: true }],
  ['A5', 0.5, 4, undefined, { velocity: 0.93 }],
  [['B2', 'F#5'], 0.5, [5, 3], undefined, { velocity: 0.96, pedal: true }],
  ['F#5', 0.5, 3, undefined, { velocity: 0.93 }],
  [['F#2', 'F#5'], 0.5, [5, 3], undefined, { velocity: 0.96, pedal: true }],
  ['F#5', 0.5, 3, undefined, { velocity: 0.93 }],

  // Compás 46
  [['G2', 'D5'], 0.5, [5, 1], undefined, { velocity: 0.96, pedal: true }],
  ['B4', 0.5, 3, undefined, { velocity: 0.93 }],
  [['D3', 'A4'], 0.5, [5, 2], undefined, { velocity: 0.96, pedal: true }],
  ['A4', 0.5, 2, undefined, { velocity: 0.93 }],
  [['G2', 'G4'], 0.5, [5, 1], undefined, { velocity: 0.96, pedal: true }],
  ['D5', 0.5, 4, undefined, { velocity: 0.93 }],
  [['A2', 'C#5'], 0.5, [5, 3], undefined, { velocity: 0.96, pedal: true }],
  ['C#5', 0.5, 3, undefined, { velocity: 0.93 }],

  // Compás 47 — 💜 Suspiros
  [['D3', 'D5'], 0.5, [5, 4], "💜 Suspiros", { velocity: 0.85, pedal: true }],
  ['D5', 0.5, 4, undefined, { velocity: 0.82 }],
  ['A2', 0.5, 5, undefined, { velocity: 0.85, pedal: true }],
  ['C#5', 0.5, 3, undefined, { velocity: 0.82 }],
  ['B2', 0.5, 5, undefined, { velocity: 0.85, pedal: true }],
  ['B4', 0.5, 2, undefined, { velocity: 0.82 }],
  ['F#2', 0.5, 5, undefined, { velocity: 0.85, pedal: true }],
  ['A4', 0.5, 1, undefined, { velocity: 0.82 }],

  // Compás 48
  [['G2', 'A4'], 0.5, [5, 4], undefined, { velocity: 0.83, pedal: true }],
  ['G4', 0.5, 3, undefined, { velocity: 0.8 }],
  ['D3', 0.5, 5, undefined, { velocity: 0.83, pedal: true }],
  ['F#4', 0.5, 2, undefined, { velocity: 0.8 }],
  [['G2', 'F#4'], 0.5, [5, 2], undefined, { velocity: 0.83, pedal: true }],
  ['E4', 0.5, 1, undefined, { velocity: 0.8 }],
  [['A2', 'E4'], 1, [5, 1], undefined, { velocity: 0.83, pedal: true }],

  // Compás 49
  [['D3', 'F#4'], 0.5, [5, 2], undefined, { velocity: 0.81, pedal: true }],
  ['F#5', 0.5, 5, undefined, { velocity: 0.78 }],
  ['A2', 0.5, 5, undefined, { velocity: 0.81, pedal: true }],
  ['E5', 0.5, 4, undefined, { velocity: 0.78 }],
  [['B2', 'D5'], 0.5, [5, 3], undefined, { velocity: 0.81, pedal: true }],
  ['D5', 0.5, 3, undefined, { velocity: 0.78 }],
  ['F#2', 0.5, 5, undefined, { velocity: 0.81, pedal: true }],
  ['C#5', 0.5, 2, undefined, { velocity: 0.78 }],

  // Compás 50
  [['G2', 'B4'], 1, [5, 1], undefined, { velocity: 0.79, pedal: true }],
  [['D3', 'D5'], 0.5, [5, 3], undefined, { velocity: 0.79, pedal: true }],
  ['A4', 0.5, 1, undefined, { velocity: 0.76 }],
  [['G2', 'B4'], 1, [5, 2], undefined, { velocity: 0.79, pedal: true }],
  [['A2', 'A4'], 1, [5, 1], undefined, { velocity: 0.79, pedal: true }],

  // Compás 51 — 🌅 Resolución
  [['D3', 'A5'], 1, [5, 5], "🌅 Resolución", { velocity: 0.77, pedal: true }],
  [['A2', 'A4'], 0.5, [5, 1], undefined, { velocity: 0.77, pedal: true }],
  ['G4', 0.5, 2, undefined, { velocity: 0.74 }],
  [['B2', 'F#4'], 1, [5, 1], undefined, { velocity: 0.77, pedal: true }],
  [['F#2', 'F#5'], 0.5, [5, 5], undefined, { velocity: 0.77, pedal: true }],
  ['E5', 0.5, 4, undefined, { velocity: 0.74 }],

  // Compás 52
  [['G2', 'D5'], 1, [5, 3], undefined, { velocity: 0.77, pedal: true }],
  ['D3', 0.5, 5, undefined, { velocity: 0.77, pedal: true }],
  ['D5', 0.5, 3, undefined, { velocity: 0.74 }],
  [['G2', 'D5'], 1, [5, 3], undefined, { velocity: 0.77, pedal: true }],
  [['A2', 'C#5'], 1, [5, 2], undefined, { velocity: 0.77, pedal: true }],

  // Compás 53 — 🌙 Coda
  [['D3', 'A4'], 1, [5, 1], "🌙 Coda", { velocity: 0.69, pedal: true }],
  [['A2', 'A4'], 0.5, [5, 3], undefined, { velocity: 0.69, pedal: true }],
  ['G4', 0.5, 2, undefined, { velocity: 0.66 }],
  [['B2', 'F#4'], 1, [5, 1], undefined, { velocity: 0.69, pedal: true }],
  [['F#2', 'F#5'], 0.5, [5, 5], undefined, { velocity: 0.69, pedal: true }],
  ['E5', 0.5, 4, undefined, { velocity: 0.66 }],

  // Compás 54
  [['G2', 'D5'], 1, [5, 3], undefined, { velocity: 0.63, pedal: true }],
  ['D3', 0.5, 5, undefined, { velocity: 0.63, pedal: true }],
  ['D5', 0.5, 3, undefined, { velocity: 0.6 }],
  [['G2', 'D5'], 1, [5, 3], undefined, { velocity: 0.63, pedal: true }],
  [['A2', 'C#5'], 1, [5, 2], undefined, { velocity: 0.63, pedal: true }],

  // Compás 55
  [['D3', 'F#5'], 1, [5, 5], undefined, { velocity: 0.57, pedal: true }],
  [['A2', 'E5'], 0.5, [5, 4], undefined, { velocity: 0.57, pedal: true }],
  ['E5', 0.5, 4, undefined, { velocity: 0.54 }],
  [['B2', 'D5'], 1, [5, 3], undefined, { velocity: 0.57, pedal: true }],
  [['F#2', 'C#5'], 0.5, [5, 2], undefined, { velocity: 0.57, pedal: true }],
  ['C#5', 0.5, 2, undefined, { velocity: 0.54 }],

  // Compás 56
  [['G2', 'D5'], 1, [5, 3], undefined, { velocity: 0.51, pedal: true }],
  ['D3', 0.5, 5, undefined, { velocity: 0.51, pedal: true }],
  ['D5', 0.5, 3, undefined, { velocity: 0.48 }],
  [['G2', 'D5'], 1, [5, 3], undefined, { velocity: 0.51, pedal: true }],
  [['A2', 'C#5'], 1, [5, 2], undefined, { velocity: 0.51, pedal: true }],

  // Compás 57 — ✨ Final
  [['D3', 'A4', 'D5', 'F#5'], 4, [5, 1, 3, 5], "✨ Final", { velocity: 0.62, pedal: true }]
];

export const CANON_IN_D_DIFICIL_ITEMS: SongStepInput[] = [
  // Compás 1 — 🕊️ Intro
  [['D2', 'A2', 'D3'], 0.5, [5, 2, 1], "🕊️ Intro", { velocity: 0.45, pedal: true }],
  ['F#4', 0.5, 5, undefined, { velocity: 0.42 }],
  [['A2', 'E3'], 0.5, [5, 1], undefined, { velocity: 0.45, pedal: true }],
  ['E4', 0.5, 4, undefined, { velocity: 0.42 }],
  [['B2', 'F#3'], 0.5, [5, 1], undefined, { velocity: 0.45, pedal: true }],
  ['D4', 0.5, 3, undefined, { velocity: 0.42 }],
  [['F#2', 'C#3'], 0.5, [5, 1], undefined, { velocity: 0.45, pedal: true }],
  ['C#4', 0.5, 2, undefined, { velocity: 0.42 }],

  // Compás 2
  [['G2', 'D3'], 0.5, [5, 1], undefined, { velocity: 0.49, pedal: true }],
  ['G4', 0.5, 4, undefined, { velocity: 0.46 }],
  [['D2', 'A2', 'D3'], 0.5, [5, 2, 1], undefined, { velocity: 0.49, pedal: true }],
  ['A4', 0.5, 5, undefined, { velocity: 0.46 }],
  [['G2', 'D3'], 0.5, [5, 1], undefined, { velocity: 0.49, pedal: true }],
  ['G4', 0.5, 4, undefined, { velocity: 0.46 }],
  [['A2', 'E3'], 0.5, [5, 1], undefined, { velocity: 0.49, pedal: true }],
  ['A4', 0.5, 1, undefined, { velocity: 0.46 }],

  // Compás 3 — 🎵 Tema principal
  [['D3', 'F#5'], 1, [5, 5], "🎵 Tema principal", { velocity: 0.56, pedal: true }],
  [['A2', 'E5'], 1, [5, 4], undefined, { velocity: 0.56, pedal: true }],
  [['B2', 'D5'], 1, [5, 3], undefined, { velocity: 0.56, pedal: true }],
  [['F#2', 'C#5'], 1, [5, 2], undefined, { velocity: 0.56, pedal: true }],

  // Compás 4
  [['G2', 'B4'], 1, [5, 1], undefined, { velocity: 0.58, pedal: true }],
  [['D3', 'A4'], 1, [5, 2], undefined, { velocity: 0.58, pedal: true }],
  [['G2', 'B4'], 1, [5, 3], undefined, { velocity: 0.58, pedal: true }],
  [['A2', 'C#5'], 1, [5, 4], undefined, { velocity: 0.58, pedal: true }],

  // Compás 5
  [['D2', 'A4', 'D5'], 1, [5, 1, 4], undefined, { velocity: 0.6, pedal: true }],
  [['A2', 'A4', 'C#5'], 1, [5, 1, 3], undefined, { velocity: 0.6, pedal: true }],
  [['B2', 'F#4', 'B4'], 1, [5, 1, 4], undefined, { velocity: 0.6, pedal: true }],
  [['F#2', 'F#4', 'A4'], 1, [5, 1, 3], undefined, { velocity: 0.6, pedal: true }],

  // Compás 6
  [['G2', 'D4', 'G4'], 1, [5, 1, 4], undefined, { velocity: 0.62, pedal: true }],
  [['D2', 'D4', 'F#4'], 1, [5, 1, 3], undefined, { velocity: 0.62, pedal: true }],
  [['G2', 'D4', 'G4'], 1, [5, 1, 4], undefined, { velocity: 0.62, pedal: true }],
  [['A2', 'C#4', 'E4'], 1, [5, 1, 3], undefined, { velocity: 0.62, pedal: true }],

  // Compás 7 — ✨ Variación I
  [['D2', 'A2', 'A3', 'D4'], 0.5, [5, 1, 1, 4], "✨ Variación I", { velocity: 0.65, pedal: true }],
  [['A2', 'F#4'], 0.5, [5, 3], undefined, { velocity: 0.59 }],
  [['A2', 'E3', 'E4', 'A4'], 0.5, [5, 1, 1, 4], undefined, { velocity: 0.65, pedal: true }],
  [['E3', 'G4'], 0.5, [5, 2], undefined, { velocity: 0.59 }],
  [['B2', 'F#3', 'D4', 'F#4'], 0.5, [5, 1, 1, 3], undefined, { velocity: 0.65, pedal: true }],
  [['F#3', 'D4'], 0.5, [5, 2], undefined, { velocity: 0.59 }],
  [['F#2', 'C#3', 'C#4', 'F#4'], 0.5, [5, 1, 1, 4], undefined, { velocity: 0.65, pedal: true }],
  [['C#3', 'E4'], 0.5, [5, 2], undefined, { velocity: 0.59 }],

  // Compás 8
  [['G2', 'D3', 'B3', 'D4'], 0.5, [5, 1, 1, 3], undefined, { velocity: 0.65, pedal: true }],
  [['D3', 'B3'], 0.5, [5, 2], undefined, { velocity: 0.59 }],
  [['D2', 'A2', 'A3', 'D4'], 0.5, [5, 1, 1, 4], undefined, { velocity: 0.65, pedal: true }],
  [['A2', 'A4'], 0.5, [5, 3], undefined, { velocity: 0.59 }],
  [['G2', 'D3', 'D4', 'G4'], 0.5, [5, 1, 1, 4], undefined, { velocity: 0.65, pedal: true }],
  [['D3', 'B4'], 0.5, [5, 3], undefined, { velocity: 0.59 }],
  [['A2', 'E3', 'E4', 'A4'], 0.5, [5, 1, 1, 4], undefined, { velocity: 0.65, pedal: true }],
  [['E3', 'G4'], 0.5, [5, 2], undefined, { velocity: 0.59 }],

  // Compás 9
  [['D2', 'A2', 'D4', 'F#4'], 0.5, [5, 1, 1, 3], undefined, { velocity: 0.65, pedal: true }],
  [['A2', 'D4'], 0.5, [5, 2], undefined, { velocity: 0.59 }],
  [['A2', 'E3', 'C#4', 'E4'], 0.5, [5, 1, 1, 3], undefined, { velocity: 0.65, pedal: true }],
  [['E3', 'C#5'], 0.5, [5, 2], undefined, { velocity: 0.59 }],
  [['B2', 'F#3', 'B4', 'D5'], 0.5, [5, 1, 1, 3], undefined, { velocity: 0.65, pedal: true }],
  [['F#3', 'F#5'], 0.5, [5, 2], undefined, { velocity: 0.59 }],
  [['F#2', 'C#3', 'F#5', 'A5'], 0.5, [5, 1, 1, 3], undefined, { velocity: 0.65, pedal: true }],
  [['C#3', 'A4'], 0.5, [5, 2], undefined, { velocity: 0.59 }],

  // Compás 10
  [['G2', 'D3', 'G4', 'B4'], 0.5, [5, 1, 1, 3], undefined, { velocity: 0.65, pedal: true }],
  [['D3', 'G4'], 0.5, [5, 2], undefined, { velocity: 0.59 }],
  [['D2', 'A2', 'F#4', 'A4'], 0.5, [5, 1, 1, 3], undefined, { velocity: 0.65, pedal: true }],
  [['A2', 'F#4'], 0.5, [5, 2], undefined, { velocity: 0.59 }],
  [['G2', 'D3', 'B3', 'D4'], 0.5, [5, 1, 1, 3], undefined, { velocity: 0.65, pedal: true }],
  [['D3', 'D5'], 0.5, [5, 2], undefined, { velocity: 0.59 }],
  [['A2', 'E3', 'A4', 'D5'], 0.75, [5, 1, 1, 4], undefined, { velocity: 0.65, pedal: true }],
  ['C#5', 0.25, 3, undefined, { velocity: 0.62 }],

  // Compás 11 — 💧 Cascada
  [['D2', 'A2', 'D5'], 0.25, [5, 1, 4], "💧 Cascada", { velocity: 0.71, pedal: true }],
  ['C#5', 0.25, 3, undefined, { velocity: 0.68 }],
  ['D5', 0.25, 5, undefined, { velocity: 0.68 }],
  ['D4', 0.25, 3, undefined, { velocity: 0.68 }],
  [['A2', 'C#4'], 0.25, [5, 2], undefined, { velocity: 0.71, pedal: true }],
  ['A4', 0.25, 5, undefined, { velocity: 0.68 }],
  ['E4', 0.25, 3, undefined, { velocity: 0.68 }],
  ['F#4', 0.25, 4, undefined, { velocity: 0.68 }],
  [['B2', 'F#3', 'D4'], 0.25, [5, 1, 1], undefined, { velocity: 0.71, pedal: true }],
  ['D5', 0.25, 4, undefined, { velocity: 0.68 }],
  ['C#5', 0.25, 3, undefined, { velocity: 0.68 }],
  ['B4', 0.25, 1, undefined, { velocity: 0.68 }],
  [['F#2', 'C#5'], 0.25, [5, 2], undefined, { velocity: 0.71, pedal: true }],
  ['F#5', 0.25, 3, undefined, { velocity: 0.68 }],
  ['A5', 0.25, 4, undefined, { velocity: 0.68 }],
  ['B5', 0.25, 5, undefined, { velocity: 0.68 }],

  // Compás 12
  [['G2', 'D3', 'G5'], 0.25, [5, 1, 4], undefined, { velocity: 0.71, pedal: true }],
  ['F#5', 0.25, 3, undefined, { velocity: 0.68 }],
  ['E5', 0.25, 2, undefined, { velocity: 0.68 }],
  ['G5', 0.25, 3, undefined, { velocity: 0.68 }],
  [['D2', 'F#5'], 0.25, [5, 2], undefined, { velocity: 0.71, pedal: true }],
  ['E5', 0.25, 1, undefined, { velocity: 0.68 }],
  ['D5', 0.25, 4, undefined, { velocity: 0.68 }],
  ['C#5', 0.25, 3, undefined, { velocity: 0.68 }],
  [['G2', 'D3', 'B4'], 0.25, [5, 1, 2], undefined, { velocity: 0.71, pedal: true }],
  ['A4', 0.25, 1, undefined, { velocity: 0.68 }],
  ['G4', 0.25, 4, undefined, { velocity: 0.68 }],
  ['F#4', 0.25, 3, undefined, { velocity: 0.68 }],
  [['A2', 'E4'], 0.25, [5, 2], undefined, { velocity: 0.71, pedal: true }],
  ['G4', 0.25, 4, undefined, { velocity: 0.68 }],
  ['F#4', 0.25, 3, undefined, { velocity: 0.68 }],
  ['E4', 0.25, 2, undefined, { velocity: 0.68 }],

  // Compás 13
  [['D2', 'A2', 'D4'], 0.25, [5, 1, 1], undefined, { velocity: 0.71, pedal: true }],
  ['E4', 0.25, 2, undefined, { velocity: 0.68 }],
  ['F#4', 0.25, 3, undefined, { velocity: 0.68 }],
  ['G4', 0.25, 4, undefined, { velocity: 0.68 }],
  [['A2', 'A4'], 0.25, [5, 5], undefined, { velocity: 0.71, pedal: true }],
  ['E4', 0.25, 3, undefined, { velocity: 0.68 }],
  ['A4', 0.25, 5, undefined, { velocity: 0.68 }],
  ['G4', 0.25, 4, undefined, { velocity: 0.68 }],
  [['B2', 'F#3', 'F#4'], 0.25, [5, 1, 3], undefined, { velocity: 0.71, pedal: true }],
  ['B4', 0.25, 5, undefined, { velocity: 0.68 }],
  ['A4', 0.25, 4, undefined, { velocity: 0.68 }],
  ['G4', 0.25, 3, undefined, { velocity: 0.68 }],
  [['F#2', 'A4'], 0.25, [5, 4], undefined, { velocity: 0.71, pedal: true }],
  ['G4', 0.25, 3, undefined, { velocity: 0.68 }],
  ['F#4', 0.25, 2, undefined, { velocity: 0.68 }],
  ['E4', 0.25, 1, undefined, { velocity: 0.68 }],

  // Compás 14
  [['G2', 'D3', 'D4'], 0.25, [5, 1, 2], undefined, { velocity: 0.71, pedal: true }],
  ['B3', 0.25, 1, undefined, { velocity: 0.68 }],
  ['B4', 0.25, 2, undefined, { velocity: 0.68 }],
  ['C#5', 0.25, 3, undefined, { velocity: 0.68 }],
  [['D2', 'D5'], 0.25, [5, 4], undefined, { velocity: 0.71, pedal: true }],
  ['C#5', 0.25, 3, undefined, { velocity: 0.68 }],
  ['B4', 0.25, 2, undefined, { velocity: 0.68 }],
  ['A4', 0.25, 1, undefined, { velocity: 0.68 }],
  [['G2', 'D3', 'G4'], 0.25, [5, 1, 3], undefined, { velocity: 0.71, pedal: true }],
  ['F#4', 0.25, 2, undefined, { velocity: 0.68 }],
  ['E4', 0.25, 1, undefined, { velocity: 0.68 }],
  ['B4', 0.25, 4, undefined, { velocity: 0.68 }],
  [['A2', 'A4'], 0.25, [5, 3], undefined, { velocity: 0.71, pedal: true }],
  ['B4', 0.25, 4, undefined, { velocity: 0.68 }],
  ['A4', 0.25, 3, undefined, { velocity: 0.68 }],
  ['G4', 0.25, 2, undefined, { velocity: 0.68 }],

  // Compás 15 — 🌟 Eco luminoso
  [['D2', 'A2', 'D4', 'F#4'], 0.5, [5, 1, 1, 3], "🌟 Eco luminoso", { velocity: 0.75, pedal: true }],
  [['A2', 'F#5'], 0.5, [5, 2], undefined, { velocity: 0.69 }],
  [['A2', 'E3', 'C#5', 'E5'], 1, [5, 1, 1, 3], undefined, { velocity: 0.75, pedal: true }],
  [['B2', 'F#3'], 0.5, [5, 1], undefined, { velocity: 0.75, pedal: true }],
  [['F#3', 'D5'], 0.5, [5, 2], undefined, { velocity: 0.69 }],
  [['F#2', 'C#3', 'C#5', 'F#5'], 1, [5, 1, 1, 4], undefined, { velocity: 0.75, pedal: true }],

  // Compás 16
  [['G2', 'D3', 'G4', 'B4'], 1, [5, 1, 1, 3], undefined, { velocity: 0.75, pedal: true }],
  [['D2', 'A2', 'F#4', 'A4'], 1, [5, 1, 1, 3], undefined, { velocity: 0.75, pedal: true }],
  [['G2', 'D3', 'G4', 'B4'], 1, [5, 1, 1, 3], undefined, { velocity: 0.75, pedal: true }],
  [['A2', 'E3', 'A4', 'C#5'], 1, [5, 1, 1, 3], undefined, { velocity: 0.75, pedal: true }],

  // Compás 17
  [['D2', 'A2', 'A4', 'D5'], 0.5, [5, 1, 1, 4], undefined, { velocity: 0.75, pedal: true }],
  [['A2', 'D4'], 0.5, [5, 3], undefined, { velocity: 0.69 }],
  [['A2', 'E3', 'A4', 'C#5'], 1, [5, 1, 1, 3], undefined, { velocity: 0.75, pedal: true }],
  [['B2', 'F#3', 'F#4', 'C#5'], 0.5, [5, 1, 1, 5], undefined, { velocity: 0.75, pedal: true }],
  [['F#3', 'B4'], 0.5, [5, 3], undefined, { velocity: 0.69 }],
  [['F#2', 'C#3', 'A4', 'D5'], 1, [5, 1, 1, 4], undefined, { velocity: 0.75, pedal: true }],

  // Compás 18
  [['G2', 'D3', 'B4', 'D5'], 1, [5, 1, 1, 3], undefined, { velocity: 0.75, pedal: true }],
  [['D2', 'A2'], 0.5, [5, 1], undefined, { velocity: 0.75, pedal: true }],
  [['A2', 'D5'], 0.5, [5, 3], undefined, { velocity: 0.69 }],
  [['G2', 'D3', 'B4', 'D5'], 0.5, [5, 1, 1, 3], undefined, { velocity: 0.75, pedal: true }],
  [['D3', 'G5'], 0.5, [5, 2], undefined, { velocity: 0.69 }],
  [['A2', 'E3', 'C#5', 'E5'], 0.5, [5, 1, 1, 3], undefined, { velocity: 0.75, pedal: true }],
  [['E3', 'A5'], 0.5, [5, 5], undefined, { velocity: 0.69 }],

  // Compás 19 — 🌊 Arpegios
  [['D2', 'A2', 'A5'], 0.25, [5, 1, 5], "🌊 Arpegios", { velocity: 0.79, pedal: true }],
  ['F#5', 0.25, 4, undefined, { velocity: 0.76 }],
  ['A5', 0.25, 5, undefined, { velocity: 0.76 }],
  ['F#5', 0.25, 4, undefined, { velocity: 0.76 }],
  [['A2', 'A5'], 0.25, [5, 5], undefined, { velocity: 0.79, pedal: true }],
  ['B4', 0.25, 1, undefined, { velocity: 0.76 }],
  ['D5', 0.25, 2, undefined, { velocity: 0.76 }],
  ['F#5', 0.25, 4, undefined, { velocity: 0.76 }],
  [['B2', 'F#3', 'F#5'], 0.25, [5, 1, 4], undefined, { velocity: 0.79, pedal: true }],
  ['D5', 0.25, 3, undefined, { velocity: 0.76 }],
  ['F#5', 0.25, 5, undefined, { velocity: 0.76 }],
  ['F#4', 0.25, 2, undefined, { velocity: 0.76 }],
  [['F#2', 'A4'], 0.25, [5, 3], undefined, { velocity: 0.79, pedal: true }],
  ['A4', 0.25, 3, undefined, { velocity: 0.76 }],
  ['A4', 0.25, 3, undefined, { velocity: 0.76 }],
  ['G4', 0.25, 2, undefined, { velocity: 0.76 }],

  // Compás 20
  [['G2', 'D3', 'G4'], 0.25, [5, 1, 2], undefined, { velocity: 0.79, pedal: true }],
  ['B4', 0.25, 4, undefined, { velocity: 0.76 }],
  ['G4', 0.25, 3, undefined, { velocity: 0.76 }],
  ['F#4', 0.25, 2, undefined, { velocity: 0.76 }],
  [['D2', 'F#4'], 0.25, [5, 2], undefined, { velocity: 0.79, pedal: true }],
  ['D4', 0.25, 1, undefined, { velocity: 0.76 }],
  ['F#4', 0.25, 3, undefined, { velocity: 0.76 }],
  ['A4', 0.25, 4, undefined, { velocity: 0.76 }],
  [['G2', 'D3', 'G4'], 0.25, [5, 1, 3], undefined, { velocity: 0.79, pedal: true }],
  ['B4', 0.25, 5, undefined, { velocity: 0.76 }],
  ['B4', 0.25, 2, undefined, { velocity: 0.76 }],
  ['C#5', 0.25, 3, undefined, { velocity: 0.76 }],
  [['A2', 'A4'], 0.25, [5, 1], undefined, { velocity: 0.79, pedal: true }],
  ['C#5', 0.25, 3, undefined, { velocity: 0.76 }],
  ['E5', 0.25, 4, undefined, { velocity: 0.76 }],
  ['G5', 0.25, 5, undefined, { velocity: 0.76 }],

  // Compás 21
  [['D2', 'A2', 'F#5'], 0.25, [5, 1, 4], undefined, { velocity: 0.79, pedal: true }],
  ['D5', 0.25, 2, undefined, { velocity: 0.76 }],
  ['F#5', 0.25, 4, undefined, { velocity: 0.76 }],
  ['E5', 0.25, 3, undefined, { velocity: 0.76 }],
  [['A2', 'E5'], 0.25, [5, 3], undefined, { velocity: 0.79, pedal: true }],
  ['D5', 0.25, 2, undefined, { velocity: 0.76 }],
  ['F#5', 0.25, 4, undefined, { velocity: 0.76 }],
  ['D5', 0.25, 2, undefined, { velocity: 0.76 }],
  [['B2', 'F#3', 'D5'], 0.25, [5, 1, 5], undefined, { velocity: 0.79, pedal: true }],
  ['B4', 0.25, 4, undefined, { velocity: 0.76 }],
  ['D5', 0.25, 5, undefined, { velocity: 0.76 }],
  ['D4', 0.25, 1, undefined, { velocity: 0.76 }],
  [['F#2', 'F#4'], 0.25, [5, 2], undefined, { velocity: 0.79, pedal: true }],
  ['F#4', 0.25, 2, undefined, { velocity: 0.76 }],
  ['F#4', 0.25, 2, undefined, { velocity: 0.76 }],
  ['C#5', 0.25, 5, undefined, { velocity: 0.76 }],

  // Compás 22
  [['G2', 'D3', 'B4'], 0.25, [5, 1, 4], undefined, { velocity: 0.79, pedal: true }],
  ['D5', 0.25, 5, undefined, { velocity: 0.76 }],
  ['B4', 0.25, 4, undefined, { velocity: 0.76 }],
  ['A4', 0.25, 3, undefined, { velocity: 0.76 }],
  [['D2', 'A4'], 0.25, [5, 3], undefined, { velocity: 0.79, pedal: true }],
  ['F#4', 0.25, 2, undefined, { velocity: 0.76 }],
  ['A4', 0.25, 3, undefined, { velocity: 0.76 }],
  ['C#5', 0.25, 4, undefined, { velocity: 0.76 }],
  [['G2', 'D3', 'B4'], 0.25, [5, 1, 3], undefined, { velocity: 0.79, pedal: true }],
  ['D5', 0.25, 4, undefined, { velocity: 0.76 }],
  ['D5', 0.25, 4, undefined, { velocity: 0.76 }],
  ['C#5', 0.25, 3, undefined, { velocity: 0.76 }],
  [['A2', 'C#5'], 0.25, [5, 3], undefined, { velocity: 0.79, pedal: true }],
  ['E5', 0.25, 4, undefined, { velocity: 0.76 }],
  ['C#5', 0.25, 3, undefined, { velocity: 0.76 }],
  ['B4', 0.25, 2, undefined, { velocity: 0.76 }],

  // Compás 23 — 🔔 Campanitas
  [['D2', 'A2', 'D5'], 0.5, [5, 1, 3], "🔔 Campanitas", { velocity: 0.67, staccato: true }],
  ['F#5', 0.5, 5, undefined, { velocity: 0.64, staccato: true }],
  [['A2', 'C#5'], 0.5, [5, 3], undefined, { velocity: 0.67, staccato: true }],
  ['E5', 0.5, 4, undefined, { velocity: 0.64, staccato: true }],
  [['B2', 'F#3', 'B4'], 0.5, [5, 1, 2], undefined, { velocity: 0.67, staccato: true }],
  ['D5', 0.5, 3, undefined, { velocity: 0.64, staccato: true }],
  [['F#2', 'D5'], 0.5, [5, 5], undefined, { velocity: 0.67, staccato: true }],
  ['A4', 0.5, 3, undefined, { velocity: 0.64, staccato: true }],

  // Compás 24
  [['G2', 'D3', 'B4'], 0.5, [5, 1, 4], undefined, { velocity: 0.67, staccato: true }],
  ['G4', 0.5, 2, undefined, { velocity: 0.64, staccato: true }],
  [['D2', 'A4'], 0.5, [5, 3], undefined, { velocity: 0.67, staccato: true }],
  ['F#4', 0.5, 2, undefined, { velocity: 0.64, staccato: true }],
  [['G2', 'D3', 'B4'], 0.5, [5, 1, 4], undefined, { velocity: 0.67, staccato: true }],
  ['G4', 0.5, 2, undefined, { velocity: 0.64, staccato: true }],
  [['A2', 'C#5'], 0.5, [5, 5], undefined, { velocity: 0.67, staccato: true }],
  ['A4', 0.5, 3, undefined, { velocity: 0.64, staccato: true }],

  // Compás 25
  [['D2', 'A2', 'D5'], 0.5, [5, 1, 5], undefined, { velocity: 0.67, staccato: true }],
  ['A4', 0.5, 3, undefined, { velocity: 0.64, staccato: true }],
  [['A2', 'C#5'], 0.5, [5, 5], undefined, { velocity: 0.67, staccato: true }],
  ['A4', 0.5, 3, undefined, { velocity: 0.64, staccato: true }],
  [['B2', 'F#3', 'B4'], 0.5, [5, 1, 4], undefined, { velocity: 0.67, staccato: true }],
  ['F#4', 0.5, 2, undefined, { velocity: 0.64, staccato: true }],
  [['F#2', 'D5'], 0.5, [5, 5], undefined, { velocity: 0.67, staccato: true }],
  ['A4', 0.5, 3, undefined, { velocity: 0.64, staccato: true }],

  // Compás 26
  [['G2', 'D3', 'B4'], 0.5, [5, 1, 4], undefined, { velocity: 0.67, staccato: true }],
  ['G4', 0.5, 2, undefined, { velocity: 0.64, staccato: true }],
  [['D2', 'A4'], 0.5, [5, 3], undefined, { velocity: 0.67, staccato: true }],
  ['F#4', 0.5, 2, undefined, { velocity: 0.64, staccato: true }],
  [['G2', 'D3', 'B4'], 0.5, [5, 1, 3], undefined, { velocity: 0.67, staccato: true }],
  ['G4', 0.5, 1, undefined, { velocity: 0.64, staccato: true }],
  [['A2', 'C#5'], 0.5, [5, 3], undefined, { velocity: 0.67, staccato: true }],
  ['E5', 0.5, 4, undefined, { velocity: 0.64, staccato: true }],

  // Compás 27 — 💫 Oleaje
  [['D2', 'A2', 'F#5'], 0.25, [5, 1, 5], "💫 Oleaje", { velocity: 0.77, pedal: true }],
  ['F#4', 0.25, 2, undefined, { velocity: 0.74 }],
  ['G4', 0.25, 3, undefined, { velocity: 0.74 }],
  ['F#4', 0.25, 2, undefined, { velocity: 0.74 }],
  [['A2', 'E4'], 0.25, [5, 1], undefined, { velocity: 0.77, pedal: true }],
  ['E5', 0.25, 4, undefined, { velocity: 0.74 }],
  ['F#5', 0.25, 5, undefined, { velocity: 0.74 }],
  ['E5', 0.25, 4, undefined, { velocity: 0.74 }],
  [['B2', 'F#3', 'D5'], 0.25, [5, 1, 3], undefined, { velocity: 0.77, pedal: true }],
  ['F#4', 0.25, 2, undefined, { velocity: 0.74 }],
  ['D4', 0.25, 1, undefined, { velocity: 0.74 }],
  ['B4', 0.25, 5, undefined, { velocity: 0.74 }],
  [['F#2', 'A4'], 0.25, [5, 4], undefined, { velocity: 0.77, pedal: true }],
  ['A3', 0.25, 1, undefined, { velocity: 0.74 }],
  ['G4', 0.25, 5, undefined, { velocity: 0.74 }],
  ['A3', 0.25, 1, undefined, { velocity: 0.74 }],

  // Compás 28
  [['G2', 'D3', 'B3'], 0.25, [5, 1, 2], undefined, { velocity: 0.77, pedal: true }],
  ['B4', 0.25, 4, undefined, { velocity: 0.74 }],
  ['C#5', 0.25, 5, undefined, { velocity: 0.74 }],
  ['B4', 0.25, 4, undefined, { velocity: 0.74 }],
  [['D2', 'A4'], 0.25, [5, 3], undefined, { velocity: 0.77, pedal: true }],
  ['A3', 0.25, 1, undefined, { velocity: 0.74 }],
  ['G4', 0.25, 5, undefined, { velocity: 0.74 }],
  ['A3', 0.25, 1, undefined, { velocity: 0.74 }],
  [['G2', 'D3', 'B3'], 0.25, [5, 1, 2], undefined, { velocity: 0.77, pedal: true }],
  ['B4', 0.25, 4, undefined, { velocity: 0.74 }],
  ['A4', 0.25, 3, undefined, { velocity: 0.74 }],
  ['B4', 0.25, 4, undefined, { velocity: 0.74 }],
  [['A2', 'C#5'], 0.25, [5, 5], undefined, { velocity: 0.77, pedal: true }],
  ['C#4', 0.25, 2, undefined, { velocity: 0.74 }],
  ['B3', 0.25, 1, undefined, { velocity: 0.74 }],
  ['C#4', 0.25, 3, undefined, { velocity: 0.74 }],

  // Compás 29
  [['D2', 'A2', 'D4'], 0.25, [5, 1, 1], undefined, { velocity: 0.77, pedal: true }],
  ['D5', 0.25, 4, undefined, { velocity: 0.74 }],
  ['E5', 0.25, 5, undefined, { velocity: 0.74 }],
  ['D5', 0.25, 4, undefined, { velocity: 0.74 }],
  [['A2', 'C#5'], 0.25, [5, 3], undefined, { velocity: 0.77, pedal: true }],
  ['C#4', 0.25, 2, undefined, { velocity: 0.74 }],
  ['D4', 0.25, 3, undefined, { velocity: 0.74 }],
  ['C#4', 0.25, 2, undefined, { velocity: 0.74 }],
  [['B2', 'F#3', 'B3'], 0.25, [5, 1, 1], undefined, { velocity: 0.77, pedal: true }],
  ['B4', 0.25, 4, undefined, { velocity: 0.74 }],
  ['A4', 0.25, 3, undefined, { velocity: 0.74 }],
  ['B4', 0.25, 4, undefined, { velocity: 0.74 }],
  [['F#2', 'C#5'], 0.25, [5, 5], undefined, { velocity: 0.77, pedal: true }],
  ['C#4', 0.25, 2, undefined, { velocity: 0.74 }],
  ['F#4', 0.25, 4, undefined, { velocity: 0.74 }],
  ['E4', 0.25, 3, undefined, { velocity: 0.74 }],

  // Compás 30
  [['G2', 'D3', 'D4'], 0.25, [5, 1, 1], undefined, { velocity: 0.77, pedal: true }],
  ['D5', 0.25, 2, undefined, { velocity: 0.74 }],
  ['E5', 0.25, 3, undefined, { velocity: 0.74 }],
  ['G5', 0.25, 5, undefined, { velocity: 0.74 }],
  [['D2', 'F#5'], 0.25, [5, 4], undefined, { velocity: 0.77, pedal: true }],
  ['F#4', 0.25, 2, undefined, { velocity: 0.74 }],
  ['A4', 0.25, 3, undefined, { velocity: 0.74 }],
  ['F#5', 0.25, 5, undefined, { velocity: 0.74 }],
  [['G2', 'D3', 'D5'], 0.25, [5, 1, 3], undefined, { velocity: 0.77, pedal: true }],
  ['G5', 0.25, 5, undefined, { velocity: 0.74 }],
  ['F#5', 0.25, 4, undefined, { velocity: 0.74 }],
  ['G5', 0.25, 5, undefined, { velocity: 0.74 }],
  [['A2', 'E5'], 0.25, [5, 4], undefined, { velocity: 0.77, pedal: true }],
  ['A4', 0.25, 1, undefined, { velocity: 0.74 }],
  ['G4', 0.25, 2, undefined, { velocity: 0.74 }],
  ['A4', 0.25, 3, undefined, { velocity: 0.74 }],

  // Compás 31 — 💓 Latido
  [['D2', 'A2', 'F#4'], 0.25, [5, 1, 2], "💓 Latido", { velocity: 0.83, pedal: true }],
  ['A4', 0.25, 3, undefined, { velocity: 0.8 }],
  ['A4', 0.25, 3, undefined, { velocity: 0.8 }],
  ['A4', 0.25, 3, undefined, { velocity: 0.8 }],
  [['A2', 'E3', 'A4'], 0.25, [5, 1, 3], undefined, { velocity: 0.83, pedal: true }],
  ['A4', 0.25, 3, undefined, { velocity: 0.8 }],
  ['A4', 0.25, 3, undefined, { velocity: 0.8 }],
  ['A4', 0.25, 3, undefined, { velocity: 0.8 }],
  [['B2', 'F#3', 'F#4'], 0.25, [5, 1, 2], undefined, { velocity: 0.83, pedal: true }],
  ['F#4', 0.25, 2, undefined, { velocity: 0.8 }],
  ['F#4', 0.25, 2, undefined, { velocity: 0.8 }],
  ['F#4', 0.25, 2, undefined, { velocity: 0.8 }],
  [['F#2', 'C#3', 'F#4'], 0.25, [5, 1, 2], undefined, { velocity: 0.83, pedal: true }],
  ['F#4', 0.25, 2, undefined, { velocity: 0.8 }],
  ['A4', 0.25, 3, undefined, { velocity: 0.8 }],
  ['A4', 0.25, 3, undefined, { velocity: 0.8 }],

  // Compás 32
  [['G2', 'D3', 'G4'], 0.25, [5, 1, 2], undefined, { velocity: 0.85, pedal: true }],
  ['G4', 0.25, 2, undefined, { velocity: 0.82 }],
  ['G4', 0.25, 2, undefined, { velocity: 0.82 }],
  ['D5', 0.25, 5, undefined, { velocity: 0.82 }],
  [['D2', 'A2', 'D5'], 0.25, [5, 1, 3], undefined, { velocity: 0.85, pedal: true }],
  ['D5', 0.25, 3, undefined, { velocity: 0.82 }],
  ['D5', 0.25, 3, undefined, { velocity: 0.82 }],
  ['D5', 0.25, 3, undefined, { velocity: 0.82 }],
  [['G2', 'D3', 'D5'], 0.25, [5, 1, 3], undefined, { velocity: 0.85, pedal: true }],
  ['D5', 0.25, 3, undefined, { velocity: 0.82 }],
  ['B4', 0.25, 2, undefined, { velocity: 0.82 }],
  ['B4', 0.25, 2, undefined, { velocity: 0.82 }],
  [['A2', 'E3', 'A4'], 0.25, [5, 1, 1], undefined, { velocity: 0.85, pedal: true }],
  ['A4', 0.25, 1, undefined, { velocity: 0.82 }],
  ['E5', 0.25, 4, undefined, { velocity: 0.82 }],
  ['C#5', 0.25, 3, undefined, { velocity: 0.82 }],

  // Compás 33
  [['D2', 'A2', 'A4'], 0.25, [5, 1, 1], undefined, { velocity: 0.87, pedal: true }],
  ['F#5', 0.25, 4, undefined, { velocity: 0.84 }],
  ['F#5', 0.25, 4, undefined, { velocity: 0.84 }],
  ['F#5', 0.25, 4, undefined, { velocity: 0.84 }],
  [['A2', 'E3', 'E5'], 0.25, [5, 1, 3], undefined, { velocity: 0.87, pedal: true }],
  ['E5', 0.25, 3, undefined, { velocity: 0.84 }],
  ['E5', 0.25, 3, undefined, { velocity: 0.84 }],
  ['E5', 0.25, 3, undefined, { velocity: 0.84 }],
  [['B2', 'F#3', 'D5'], 0.25, [5, 1, 2], undefined, { velocity: 0.87, pedal: true }],
  ['D5', 0.25, 2, undefined, { velocity: 0.84 }],
  ['D5', 0.25, 2, undefined, { velocity: 0.84 }],
  ['D5', 0.25, 2, undefined, { velocity: 0.84 }],
  [['F#2', 'C#3', 'A5'], 0.25, [5, 1, 5], undefined, { velocity: 0.87, pedal: true }],
  ['A5', 0.25, 2, undefined, { velocity: 0.84 }],
  ['A5', 0.25, 2, undefined, { velocity: 0.84 }],
  ['A5', 0.25, 2, undefined, { velocity: 0.84 }],

  // Compás 34
  [['G2', 'D3', 'B5'], 0.25, [5, 1, 3], undefined, { velocity: 0.89, pedal: true }],
  ['B5', 0.25, 3, undefined, { velocity: 0.86 }],
  ['B5', 0.25, 3, undefined, { velocity: 0.86 }],
  ['B5', 0.25, 3, undefined, { velocity: 0.86 }],
  [['D2', 'A2', 'A5'], 0.25, [5, 1, 2], undefined, { velocity: 0.89, pedal: true }],
  ['A5', 0.25, 2, undefined, { velocity: 0.86 }],
  ['A5', 0.25, 2, undefined, { velocity: 0.86 }],
  ['A5', 0.25, 2, undefined, { velocity: 0.86 }],
  [['G2', 'D3', 'B5'], 0.25, [5, 1, 3], undefined, { velocity: 0.89, pedal: true }],
  ['B5', 0.25, 3, undefined, { velocity: 0.86 }],
  ['B5', 0.25, 3, undefined, { velocity: 0.86 }],
  ['B5', 0.25, 3, undefined, { velocity: 0.86 }],
  [['A2', 'E3', 'C#5'], 0.25, [5, 1, 2], undefined, { velocity: 0.89, pedal: true }],
  ['C#5', 0.25, 2, undefined, { velocity: 0.86 }],
  ['C#5', 0.25, 2, undefined, { velocity: 0.86 }],
  ['C#5', 0.25, 2, undefined, { velocity: 0.86 }],

  // Compás 35 — 🚀 Ascenso
  [['D2', 'A2', 'D5'], 0.25, [5, 1, 5], "🚀 Ascenso", { velocity: 0.87, pedal: true }],
  ['D4', 0.25, 1, undefined, { velocity: 0.84 }],
  ['F#4', 0.25, 3, undefined, { velocity: 0.84 }],
  ['D4', 0.25, 1, undefined, { velocity: 0.84 }],
  [['A2', 'C#4'], 0.25, [5, 2], undefined, { velocity: 0.87, pedal: true }],
  ['C#5', 0.25, 3, undefined, { velocity: 0.84 }],
  ['E5', 0.25, 5, undefined, { velocity: 0.84 }],
  ['C#5', 0.25, 3, undefined, { velocity: 0.84 }],
  [['B2', 'F#3', 'B4'], 0.25, [5, 1, 2], undefined, { velocity: 0.87, pedal: true }],
  ['B3', 0.25, 1, undefined, { velocity: 0.84 }],
  ['D4', 0.25, 3, undefined, { velocity: 0.84 }],
  ['B3', 0.25, 1, undefined, { velocity: 0.84 }],
  [['F#2', 'C#4'], 0.25, [5, 2], undefined, { velocity: 0.87, pedal: true }],
  ['A4', 0.25, 5, undefined, { velocity: 0.84 }],
  ['F#4', 0.25, 4, undefined, { velocity: 0.84 }],
  ['E4', 0.25, 3, undefined, { velocity: 0.84 }],

  // Compás 36
  [['G2', 'D3', 'D4'], 0.25, [5, 1, 2], undefined, { velocity: 0.87, pedal: true }],
  ['G4', 0.25, 4, undefined, { velocity: 0.84 }],
  ['E4', 0.25, 3, undefined, { velocity: 0.84 }],
  ['G4', 0.25, 4, undefined, { velocity: 0.84 }],
  [['D2', 'F#4'], 0.25, [5, 3], undefined, { velocity: 0.87, pedal: true }],
  ['D4', 0.25, 1, undefined, { velocity: 0.84 }],
  ['F#4', 0.25, 3, undefined, { velocity: 0.84 }],
  ['A4', 0.25, 4, undefined, { velocity: 0.84 }],
  [['G2', 'D3', 'G4'], 0.25, [5, 1, 3], undefined, { velocity: 0.87, pedal: true }],
  ['B4', 0.25, 5, undefined, { velocity: 0.84 }],
  ['G4', 0.25, 3, undefined, { velocity: 0.84 }],
  ['F#4', 0.25, 2, undefined, { velocity: 0.84 }],
  [['A2', 'E4'], 0.25, [5, 1], undefined, { velocity: 0.87, pedal: true }],
  ['A4', 0.25, 3, undefined, { velocity: 0.84 }],
  ['F#4', 0.25, 2, undefined, { velocity: 0.84 }],
  ['E4', 0.25, 1, undefined, { velocity: 0.84 }],

  // Compás 37
  [['D2', 'A2', 'F#4'], 0.25, [5, 1, 2], undefined, { velocity: 0.87, pedal: true }],
  ['D5', 0.25, 5, undefined, { velocity: 0.84 }],
  ['D5', 0.25, 5, undefined, { velocity: 0.84 }],
  ['F#4', 0.25, 2, undefined, { velocity: 0.84 }],
  [['A2', 'A4'], 0.25, [5, 3], undefined, { velocity: 0.87, pedal: true }],
  ['A4', 0.25, 3, undefined, { velocity: 0.84 }],
  ['C#5', 0.25, 5, undefined, { velocity: 0.84 }],
  ['A4', 0.25, 3, undefined, { velocity: 0.84 }],
  [['B2', 'F#3', 'F#4'], 0.25, [5, 1, 2], undefined, { velocity: 0.87, pedal: true }],
  ['D5', 0.25, 3, undefined, { velocity: 0.84 }],
  ['F#5', 0.25, 5, undefined, { velocity: 0.84 }],
  ['D5', 0.25, 3, undefined, { velocity: 0.84 }],
  [['F#2', 'F#5'], 0.25, [5, 4], undefined, { velocity: 0.87, pedal: true }],
  ['F#5', 0.25, 4, undefined, { velocity: 0.84 }],
  ['D5', 0.25, 3, undefined, { velocity: 0.84 }],
  ['C#5', 0.25, 2, undefined, { velocity: 0.84 }],

  // Compás 38
  [['G2', 'D3', 'B4'], 0.25, [5, 1, 1], undefined, { velocity: 0.87, pedal: true }],
  ['B4', 0.25, 1, undefined, { velocity: 0.84 }],
  ['B4', 0.25, 1, undefined, { velocity: 0.84 }],
  ['C#5', 0.25, 2, undefined, { velocity: 0.84 }],
  [['D2', 'D5'], 0.25, [5, 3], undefined, { velocity: 0.87, pedal: true }],
  ['F#5', 0.25, 4, undefined, { velocity: 0.84 }],
  ['D5', 0.25, 2, undefined, { velocity: 0.84 }],
  ['F#5', 0.25, 4, undefined, { velocity: 0.84 }],
  [['G2', 'D3', 'G5'], 0.25, [5, 1, 5], undefined, { velocity: 0.87, pedal: true }],
  ['D5', 0.25, 3, undefined, { velocity: 0.84 }],
  ['B4', 0.25, 2, undefined, { velocity: 0.84 }],
  ['B4', 0.25, 4, undefined, { velocity: 0.84 }],
  [['A2', 'A4'], 0.25, [5, 3], undefined, { velocity: 0.87, pedal: true }],
  ['E4', 0.25, 1, undefined, { velocity: 0.84 }],
  ['A4', 0.25, 3, undefined, { velocity: 0.84 }],
  ['A4', 0.25, 3, undefined, { velocity: 0.84 }],

  // Compás 39 — 👑 Canto heroico
  [['D2', 'A2', 'F#4', 'A4'], 1, [5, 1, 1, 3], "👑 Canto heroico", { velocity: 0.89, pedal: true }],
  [['A2', 'E3'], 0.5, [5, 1], undefined, { velocity: 0.89, pedal: true }],
  ['A4', 0.5, 3, undefined, { velocity: 0.86 }],
  [['B2', 'F#3', 'B3', 'D4'], 1, [5, 1, 1, 3], undefined, { velocity: 0.89, pedal: true }],
  [['F#2', 'C#3'], 0.5, [5, 1], undefined, { velocity: 0.89, pedal: true }],
  ['A4', 0.5, 2, undefined, { velocity: 0.86 }],

  // Compás 40
  [['G2', 'D3', 'D4', 'G4'], 1, [5, 1, 1, 4], undefined, { velocity: 0.89, pedal: true }],
  [['D2', 'A2', 'F#4', 'A4'], 1, [5, 1, 1, 3], undefined, { velocity: 0.89, pedal: true }],
  [['G2', 'D3', 'D4', 'G4'], 0.5, [5, 1, 1, 4], undefined, { velocity: 0.89, pedal: true }],
  ['D4', 0.5, 3, undefined, { velocity: 0.86 }],
  [['A2', 'E3', 'A3', 'D4'], 0.75, [5, 1, 1, 4], undefined, { velocity: 0.89, pedal: true }],
  ['C#4', 0.25, 3, undefined, { velocity: 0.86 }],

  // Compás 41
  [['D2', 'A2', 'A3', 'D4'], 0.5, [5, 1, 1, 4], undefined, { velocity: 0.89, pedal: true }],
  ['D5', 0.5, 3, undefined, { velocity: 0.86 }],
  [['A2', 'E3', 'A4', 'C#5'], 1, [5, 1, 1, 3], undefined, { velocity: 0.89, pedal: true }],
  [['B2', 'F#3', 'F#4', 'B4'], 1, [5, 1, 1, 4], undefined, { velocity: 0.89, pedal: true }],
  [['F#2', 'C#3', 'F#4', 'A4'], 1, [5, 1, 1, 3], undefined, { velocity: 0.89, pedal: true }],

  // Compás 42
  [['G2', 'D3', 'B3', 'D4'], 0.75, [5, 1, 1, 3], undefined, { velocity: 0.89, pedal: true }],
  ['E4', 0.25, 2, undefined, { velocity: 0.86 }],
  [['D2', 'A2', 'D4', 'F#4'], 1, [5, 1, 1, 3], undefined, { velocity: 0.89, pedal: true }],
  [['G2', 'D3', 'G4', 'B4'], 1, [5, 1, 1, 3], undefined, { velocity: 0.89, pedal: true }],
  [['A2', 'E3', 'C#4', 'E4'], 0.75, [5, 1, 1, 3], undefined, { velocity: 0.89, pedal: true }],
  ['E4', 0.25, 3, undefined, { velocity: 0.86 }],

  // Compás 43 — 🔥 Gran Clímax
  [['D2', 'A2', 'D3', 'A3', 'D4', 'F#4'], 0.75, [5, 2, 1, 1, 3, 5], "🔥 Gran Clímax", { velocity: 0.96, pedal: true }],
  ['F#5', 0.25, 3, undefined, { velocity: 0.93 }],
  [['A2', 'E3', 'A4', 'C#5', 'F#5'], 0.25, [5, 1, 1, 2, 5], undefined, { velocity: 0.96, pedal: true }],
  ['G5', 0.25, 4, undefined, { velocity: 0.93 }],
  ['F#5', 0.25, 3, undefined, { velocity: 0.93 }],
  ['E5', 0.25, 2, undefined, { velocity: 0.93 }],
  [['B2', 'F#3', 'F#4', 'B4', 'D5'], 0.75, [5, 1, 1, 3, 5], undefined, { velocity: 0.96, pedal: true }],
  ['D5', 0.25, 3, undefined, { velocity: 0.93 }],
  [['F#2', 'C#3', 'F#4', 'A4', 'D5'], 0.25, [5, 1, 1, 2, 5], undefined, { velocity: 0.96, pedal: true }],
  ['E5', 0.25, 4, undefined, { velocity: 0.93 }],
  ['D5', 0.25, 3, undefined, { velocity: 0.93 }],
  ['C#5', 0.25, 2, undefined, { velocity: 0.93 }],

  // Compás 44
  [['G2', 'D3', 'D4', 'G4', 'B4'], 1, [5, 1, 1, 3, 5], undefined, { velocity: 0.96, pedal: true }],
  [['D2', 'A2', 'D3', 'F#4', 'A4', 'D5'], 1, [5, 2, 1, 1, 2, 5], undefined, { velocity: 0.96, pedal: true }],
  [['G2', 'D3', 'G4', 'B4', 'D5'], 0.25, [5, 1, 1, 3, 5], undefined, { velocity: 0.96, pedal: true }],
  ['C#5', 0.25, 3, undefined, { velocity: 0.93 }],
  ['B4', 0.25, 2, undefined, { velocity: 0.93 }],
  ['C#5', 0.25, 3, undefined, { velocity: 0.93 }],
  [['A2', 'E3', 'C#4', 'E4', 'A4'], 0.75, [5, 1, 1, 2, 5], undefined, { velocity: 0.96, pedal: true }],
  ['A4', 0.25, 3, undefined, { velocity: 0.93 }],

  // Compás 45
  [['D2', 'A2', 'D3', 'D4', 'F#4', 'A4'], 0.75, [5, 2, 1, 1, 3, 5], undefined, { velocity: 0.96, pedal: true }],
  ['A5', 0.25, 3, undefined, { velocity: 0.93 }],
  [['A2', 'E3', 'C#5', 'E5', 'A5'], 0.25, [5, 1, 1, 2, 5], undefined, { velocity: 0.96, pedal: true }],
  ['B5', 0.25, 4, undefined, { velocity: 0.93 }],
  ['A5', 0.25, 3, undefined, { velocity: 0.93 }],
  ['G5', 0.25, 2, undefined, { velocity: 0.93 }],
  [['B2', 'F#3', 'B4', 'D5', 'F#5'], 0.75, [5, 1, 1, 3, 5], undefined, { velocity: 0.96, pedal: true }],
  ['F#5', 0.25, 3, undefined, { velocity: 0.93 }],
  [['F#2', 'C#3', 'A4', 'C#5', 'F#5'], 0.25, [5, 1, 1, 2, 5], undefined, { velocity: 0.96, pedal: true }],
  ['G5', 0.25, 4, undefined, { velocity: 0.93 }],
  ['F#5', 0.25, 3, undefined, { velocity: 0.93 }],
  ['E5', 0.25, 2, undefined, { velocity: 0.93 }],

  // Compás 46
  [['G2', 'D3', 'G4', 'B4', 'D5'], 0.25, [5, 1, 1, 3, 5], undefined, { velocity: 0.96, pedal: true }],
  ['C#5', 0.25, 3, undefined, { velocity: 0.93 }],
  ['B4', 0.25, 2, undefined, { velocity: 0.93 }],
  ['C#5', 0.25, 3, undefined, { velocity: 0.93 }],
  [['D2', 'A2', 'D3', 'D4', 'F#4', 'A4'], 0.75, [5, 2, 1, 1, 3, 5], undefined, { velocity: 0.96, pedal: true }],
  ['A4', 0.25, 3, undefined, { velocity: 0.93 }],
  [['G2', 'D3', 'B3', 'D4', 'G4'], 0.5, [5, 1, 1, 2, 5], undefined, { velocity: 0.96, pedal: true }],
  ['D5', 0.5, 3, undefined, { velocity: 0.93 }],
  [['A2', 'E3', 'E4', 'A4', 'C#5'], 0.75, [5, 1, 1, 3, 5], undefined, { velocity: 0.96, pedal: true }],
  ['C#5', 0.25, 3, undefined, { velocity: 0.93 }],

  // Compás 47 — 💜 Suspiros
  [['D2', 'A2', 'A4', 'D5'], 0.5, [5, 1, 1, 4], "💜 Suspiros", { velocity: 0.85, pedal: true }],
  [['A4', 'D5'], 0.5, [1, 4], undefined, { velocity: 0.82 }],
  [['A2', 'E3'], 0.5, [5, 1], undefined, { velocity: 0.85, pedal: true }],
  [['A4', 'C#5'], 0.5, [1, 3], undefined, { velocity: 0.82 }],
  [['B2', 'F#3'], 0.5, [5, 1], undefined, { velocity: 0.85, pedal: true }],
  [['F#4', 'B4'], 0.5, [1, 4], undefined, { velocity: 0.82 }],
  [['F#2', 'C#3'], 0.5, [5, 1], undefined, { velocity: 0.85, pedal: true }],
  [['F#4', 'A4'], 0.5, [1, 3], undefined, { velocity: 0.82 }],

  // Compás 48
  [['G2', 'D3', 'D4', 'A4'], 0.5, [5, 1, 1, 5], undefined, { velocity: 0.83, pedal: true }],
  [['D4', 'G4'], 0.5, [1, 4], undefined, { velocity: 0.8 }],
  [['D2', 'A2'], 0.5, [5, 1], undefined, { velocity: 0.83, pedal: true }],
  [['D4', 'F#4'], 0.5, [1, 3], undefined, { velocity: 0.8 }],
  [['G2', 'D3', 'D4', 'F#4'], 0.75, [5, 1, 1, 3], undefined, { velocity: 0.83, pedal: true }],
  ['E4', 0.25, 2, undefined, { velocity: 0.8 }],
  [['A2', 'E3', 'C#4', 'E4'], 1, [5, 1, 1, 3], undefined, { velocity: 0.83, pedal: true }],

  // Compás 49
  [['D2', 'A2', 'D4', 'F#4'], 0.5, [5, 1, 1, 3], undefined, { velocity: 0.81, pedal: true }],
  [['D5', 'F#5'], 0.5, [1, 3], undefined, { velocity: 0.78 }],
  [['A2', 'E3'], 0.5, [5, 1], undefined, { velocity: 0.81, pedal: true }],
  [['C#5', 'E5'], 0.5, [1, 3], undefined, { velocity: 0.78 }],
  [['B2', 'F#3', 'B4', 'D5'], 0.5, [5, 1, 1, 3], undefined, { velocity: 0.81, pedal: true }],
  [['B4', 'D5'], 0.5, [1, 3], undefined, { velocity: 0.78 }],
  [['F#2', 'C#3'], 0.5, [5, 1], undefined, { velocity: 0.81, pedal: true }],
  [['A4', 'C#5'], 0.5, [1, 3], undefined, { velocity: 0.78 }],

  // Compás 50
  [['G2', 'D3', 'G4', 'B4'], 1, [5, 1, 1, 3], undefined, { velocity: 0.79, pedal: true }],
  [['D2', 'A2', 'A4', 'D5'], 0.5, [5, 1, 1, 4], undefined, { velocity: 0.79, pedal: true }],
  [['F#4', 'A4'], 0.5, [1, 3], undefined, { velocity: 0.76 }],
  [['G2', 'D3', 'G4', 'B4'], 1, [5, 1, 1, 3], undefined, { velocity: 0.79, pedal: true }],
  [['A2', 'E3', 'E4', 'A4'], 1, [5, 1, 1, 4], undefined, { velocity: 0.79, pedal: true }],

  // Compás 51 — 🌅 Resolución
  [['D2', 'A2', 'F#5', 'A5'], 1, [5, 1, 1, 3], "🌅 Resolución", { velocity: 0.77, pedal: true }],
  [['A2', 'E3', 'E4', 'A4'], 0.75, [5, 1, 1, 4], undefined, { velocity: 0.77, pedal: true }],
  ['G4', 0.25, 3, undefined, { velocity: 0.74 }],
  [['B2', 'F#3', 'D4', 'F#4'], 1, [5, 1, 1, 3], undefined, { velocity: 0.77, pedal: true }],
  [['F#2', 'C#3', 'C#5', 'F#5'], 0.75, [5, 1, 1, 4], undefined, { velocity: 0.77, pedal: true }],
  ['E5', 0.25, 3, undefined, { velocity: 0.74 }],

  // Compás 52
  [['G2', 'D3', 'B4', 'D5'], 1, [5, 1, 1, 3], undefined, { velocity: 0.77, pedal: true }],
  [['D2', 'A2'], 0.5, [5, 1], undefined, { velocity: 0.77, pedal: true }],
  ['D5', 0.5, 3, undefined, { velocity: 0.74 }],
  [['G2', 'D3', 'B4', 'D5'], 1, [5, 1, 1, 3], undefined, { velocity: 0.77, pedal: true }],
  [['A2', 'E3', 'A4', 'C#5'], 1, [5, 1, 1, 3], undefined, { velocity: 0.77, pedal: true }],

  // Compás 53 — 🌙 Coda
  [['D3', 'A5'], 1, [5, 5], "🌙 Coda", { velocity: 0.69, pedal: true }],
  [['A2', 'A4'], 0.75, [5, 1], undefined, { velocity: 0.69, pedal: true }],
  ['G4', 0.25, 2, undefined, { velocity: 0.66 }],
  [['B2', 'F#4'], 1, [5, 1], undefined, { velocity: 0.69, pedal: true }],
  [['F#2', 'F#5'], 0.75, [5, 5], undefined, { velocity: 0.69, pedal: true }],
  ['E5', 0.25, 4, undefined, { velocity: 0.66 }],

  // Compás 54
  [['G2', 'D5'], 1, [5, 3], undefined, { velocity: 0.63, pedal: true }],
  ['D3', 0.5, 5, undefined, { velocity: 0.63, pedal: true }],
  ['D5', 0.5, 3, undefined, { velocity: 0.6 }],
  [['G2', 'D5'], 1, [5, 3], undefined, { velocity: 0.63, pedal: true }],
  [['A2', 'C#5'], 1, [5, 2], undefined, { velocity: 0.63, pedal: true }],

  // Compás 55
  [['D3', 'F#5'], 1, [5, 5], undefined, { velocity: 0.57, pedal: true }],
  [['A2', 'E5'], 0.75, [5, 4], undefined, { velocity: 0.57, pedal: true }],
  ['E4', 0.25, 1, undefined, { velocity: 0.54 }],
  [['B2', 'D5'], 1, [5, 5], undefined, { velocity: 0.57, pedal: true }],
  [['F#2', 'C#5'], 0.75, [5, 4], undefined, { velocity: 0.57, pedal: true }],
  ['A4', 0.25, 2, undefined, { velocity: 0.54 }],

  // Compás 56
  [['G2', 'D5'], 1, [5, 4], undefined, { velocity: 0.51, pedal: true }],
  ['D3', 0.5, 5, undefined, { velocity: 0.51, pedal: true }],
  ['D5', 0.5, 4, undefined, { velocity: 0.48 }],
  [['G2', 'D5'], 1, [5, 4], undefined, { velocity: 0.51, pedal: true }],
  [['A2', 'C#5'], 1, [5, 3], undefined, { velocity: 0.51, pedal: true }],

  // Compás 57 — ✨ Final
  [['D2', 'A2', 'D3', 'A4', 'D5', 'F#5'], 4, [5, 2, 1, 1, 3, 5], "✨ Final", { velocity: 0.66, pedal: true }]
];
