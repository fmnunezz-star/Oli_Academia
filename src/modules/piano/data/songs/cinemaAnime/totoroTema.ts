import type { SongStepInput } from '../../songbookHelper';

/**
 * Mi Vecino Totoro (Tonari no Totoro) — Joe Hisaishi
 * Versión COMPLETA alegre en marcha (92 compases en 4/4, Fa Mayor)
 * Estructura: Intro del bosque → Estrofa 1 → Pre-estribillo → Estribillo 1 → Interludio →
 * Estrofa 2 → Pre-estribillo 2 → Estribillo Final → Outro saltarín.
 */

export const TOTORO_TEMA_EASY_BPM = 112;
export const TOTORO_TEMA_MEDIUM_BPM = 128;
export const TOTORO_TEMA_HARD_BPM = 134;

export const TOTORO_TEMA_EASY_ITEMS: SongStepInput[] = [
  // Compás 1 (Intro)
  ['C5', 0.5, 3, '🌳 Intro', { velocity: 0.63, staccato: true }],
  ['F5', 0.5, 4, undefined, { velocity: 0.59, staccato: true }],
  ['A5', 1, 5, undefined, { velocity: 0.59, staccato: true }],
  ['F5', 0.5, 3, undefined, { velocity: 0.59, staccato: true }],
  ['G5', 0.5, 4, undefined, { velocity: 0.59, staccato: true }],
  ['A5', 1, 5, undefined, { velocity: 0.59, staccato: true }],
  // Compás 2 (Intro)
  ['F5', 1, 3, undefined, { velocity: 0.63, staccato: true }],
  ['D5', 1, 1, undefined, { velocity: 0.59, staccato: true }],
  ['A5', 1, 5, undefined, { velocity: 0.59, staccato: true }],
  ['F5', 1, 3, undefined, { velocity: 0.59, staccato: true }],
  // Compás 3 (Intro)
  ['G5', 0.5, 4, undefined, { velocity: 0.63, staccato: true }],
  ['Bb5', 0.5, 5, undefined, { velocity: 0.59, staccato: true }],
  ['D6', 1, 1, undefined, { velocity: 0.59, staccato: true }],
  ['Bb5', 1, 5, undefined, { velocity: 0.59, staccato: true }],
  ['G5', 1, 3, undefined, { velocity: 0.59, staccato: true }],
  // Compás 4 (Intro)
  ['C6', 1, 4, undefined, { velocity: 0.63, staccato: true }],
  ['G5', 1, 1, undefined, { velocity: 0.59, staccato: true }],
  ['E5', 1, 5, undefined, { velocity: 0.59, staccato: true }],
  ['C5', 1, 3, undefined, { velocity: 0.59, staccato: true }],
  // Compás 5 (Intro)
  ['F5', 0.5, 4, undefined, { velocity: 0.63, staccato: true }],
  ['G5', 0.5, 5, undefined, { velocity: 0.59, staccato: true }],
  ['A5', 1, 2, undefined, { velocity: 0.59, staccato: true }],
  ['G5', 0.5, 1, undefined, { velocity: 0.59, staccato: true }],
  ['F5', 0.5, 4, undefined, { velocity: 0.59, staccato: true }],
  ['C5', 1, 1, undefined, { velocity: 0.59, staccato: true }],
  // Compás 6 (Intro)
  ['D5', 1, 2, undefined, { velocity: 0.63, staccato: true }],
  ['F5', 1, 4, undefined, { velocity: 0.59, staccato: true }],
  ['Bb5', 1, 5, undefined, { velocity: 0.59, staccato: true }],
  ['F5', 1, 1, undefined, { velocity: 0.59, staccato: true }],
  // Compás 7 (Intro)
  ['G5', 1, 2, undefined, { velocity: 0.63, staccato: true }],
  ['A5', 1, 3, undefined, { velocity: 0.59, staccato: true }],
  ['G5', 1, 2, undefined, { velocity: 0.59, staccato: true }],
  ['E5', 1, 1, undefined, { velocity: 0.59, staccato: true }],
  // Compás 8 (Intro)
  ['F5', 2, 2, undefined, { velocity: 0.63, staccato: true }],
  ['C5', 1, 1, undefined, { velocity: 0.59, staccato: true }],
  ['F5', 1, 5, undefined, { velocity: 0.59, staccato: true }],
  // Compás 9
  ['A4', 0.5, 1, '🍃 Estrofa 1', { velocity: 0.61, staccato: true }],
  ['A4', 0.5, 1, undefined, { velocity: 0.57, staccato: true }],
  ['C5', 1, 3, undefined, { velocity: 0.57, staccato: true }],
  ['A4', 1, 1, undefined, { velocity: 0.57, staccato: true }],
  ['F4', 1, 5, undefined, { velocity: 0.57, staccato: true }],
  // Compás 10
  ['D5', 0.5, 1, undefined, { velocity: 0.61, staccato: true }],
  ['D5', 0.5, 1, undefined, { velocity: 0.57, staccato: true }],
  ['F5', 1, 3, undefined, { velocity: 0.57, staccato: true }],
  ['D5', 1, 1, undefined, { velocity: 0.57, staccato: true }],
  ['A4', 1, 5, undefined, { velocity: 0.57, staccato: true }],
  // Compás 11
  ['Bb4', 1, 2, undefined, { velocity: 0.61, staccato: true }],
  ['D5', 1, 4, undefined, { velocity: 0.57, staccato: true }],
  ['F5', 1, 5, undefined, { velocity: 0.57, staccato: true }],
  ['D5', 1, 3, undefined, { velocity: 0.57, staccato: true }],
  // Compás 12
  ['E5', 1, 4, undefined, { velocity: 0.61, staccato: true }],
  ['D5', 1, 3, undefined, { velocity: 0.57, staccato: true }],
  ['C5', 2, 2, undefined, { velocity: 0.57, staccato: true }],
  // Compás 13
  ['C5', 0.5, 2, undefined, { velocity: 0.61, staccato: true }],
  ['A4', 0.5, 1, undefined, { velocity: 0.57, staccato: true }],
  ['F4', 1, 5, undefined, { velocity: 0.57, staccato: true }],
  ['G4', 1, 2, undefined, { velocity: 0.57, staccato: true }],
  ['A4', 1, 3, undefined, { velocity: 0.57, staccato: true }],
  // Compás 14
  ['C5', 1, 5, undefined, { velocity: 0.61, staccato: true }],
  ['E5', 1, 1, undefined, { velocity: 0.57, staccato: true }],
  ['A5', 1, 5, undefined, { velocity: 0.57, staccato: true }],
  ['E5', 1, 1, undefined, { velocity: 0.57, staccato: true }],
  // Compás 15
  ['D5', 1, 4, undefined, { velocity: 0.61, staccato: true }],
  ['Bb4', 1, 2, undefined, { velocity: 0.57, staccato: true }],
  ['D5', 1, 4, undefined, { velocity: 0.57, staccato: true }],
  ['G5', 1, 5, undefined, { velocity: 0.57, staccato: true }],
  // Compás 16
  ['E5', 2, 3, undefined, { velocity: 0.61, staccato: true }],
  ['C5', 2, 1, undefined, { velocity: 0.57, staccato: true }],
  // Compás 17
  ['A4', 0.5, 5, undefined, { velocity: 0.61, staccato: true }],
  ['C5', 0.5, 1, undefined, { velocity: 0.57, staccato: true }],
  ['F5', 1, 5, undefined, { velocity: 0.57, staccato: true }],
  ['C5', 1, 1, undefined, { velocity: 0.57, staccato: true }],
  ['A4', 1, 5, undefined, { velocity: 0.57, staccato: true }],
  // Compás 18
  ['F5', 0.5, 1, undefined, { velocity: 0.61, staccato: true }],
  ['D5', 0.5, 5, undefined, { velocity: 0.57, staccato: true }],
  ['A4', 1, 1, undefined, { velocity: 0.57, staccato: true }],
  ['D5', 1, 5, undefined, { velocity: 0.57, staccato: true }],
  ['F5', 1, 1, undefined, { velocity: 0.57, staccato: true }],
  // Compás 19
  ['G5', 1, 2, undefined, { velocity: 0.61, staccato: true }],
  ['F5', 1, 1, undefined, { velocity: 0.57, staccato: true }],
  ['D5', 1, 5, undefined, { velocity: 0.57, staccato: true }],
  ['Bb4', 1, 3, undefined, { velocity: 0.57, staccato: true }],
  // Compás 20
  ['C5', 1, 4, undefined, { velocity: 0.61, staccato: true }],
  ['E5', 1, 5, undefined, { velocity: 0.57, staccato: true }],
  ['G5', 2, 1, undefined, { velocity: 0.57, staccato: true }],
  // Compás 21
  ['A5', 0.5, 2, undefined, { velocity: 0.61, staccato: true }],
  ['G5', 0.5, 1, undefined, { velocity: 0.57, staccato: true }],
  ['F5', 1, 4, undefined, { velocity: 0.57, staccato: true }],
  ['C5', 1, 1, undefined, { velocity: 0.57, staccato: true }],
  ['F5', 1, 5, undefined, { velocity: 0.57, staccato: true }],
  // Compás 22
  ['G5', 1, 2, undefined, { velocity: 0.61, staccato: true }],
  ['F5', 1, 1, undefined, { velocity: 0.57, staccato: true }],
  ['D5', 1, 5, undefined, { velocity: 0.57, staccato: true }],
  ['G5', 1, 1, undefined, { velocity: 0.57, staccato: true }],
  // Compás 23
  ['E5', 1, 5, undefined, { velocity: 0.61, staccato: true }],
  ['D5', 1, 4, undefined, { velocity: 0.57, staccato: true }],
  ['C5', 1, 3, undefined, { velocity: 0.57, staccato: true }],
  ['E5', 1, 5, undefined, { velocity: 0.57, staccato: true }],
  // Compás 24
  ['F5', 2, 2, undefined, { velocity: 0.61, staccato: true }],
  ['C5', 2, 1, undefined, { velocity: 0.57, staccato: true }],
  // Compás 25
  ['Bb4', 1, 4, '☔ Pre-estrib.', { velocity: 0.61 }],
  ['D5', 1, 5, undefined, { velocity: 0.57 }],
  ['G5', 1, 1, undefined, { velocity: 0.57 }],
  ['F5', 1, 4, undefined, { velocity: 0.57 }],
  // Compás 26
  ['E5', 1, 3, undefined, { velocity: 0.63 }],
  ['G5', 1, 5, undefined, { velocity: 0.59 }],
  ['C6', 2, 1, undefined, { velocity: 0.59 }],
  // Compás 27
  ['C5', 1, 5, undefined, { velocity: 0.65 }],
  ['E5', 1, 1, undefined, { velocity: 0.61 }],
  ['A5', 1, 5, undefined, { velocity: 0.61 }],
  ['G5', 1, 4, undefined, { velocity: 0.61 }],
  // Compás 28
  ['F5', 1, 3, undefined, { velocity: 0.67 }],
  ['A5', 1, 5, undefined, { velocity: 0.63 }],
  ['D6', 2, 1, undefined, { velocity: 0.63 }],
  // Compás 29
  ['Bb5', 1, 5, undefined, { velocity: 0.69 }],
  ['A5', 1, 4, undefined, { velocity: 0.65 }],
  ['G5', 1, 3, undefined, { velocity: 0.65 }],
  ['F5', 1, 2, undefined, { velocity: 0.65 }],
  // Compás 30
  ['A5', 1, 4, undefined, { velocity: 0.71 }],
  ['F5', 1, 2, undefined, { velocity: 0.67 }],
  ['C5', 1, 1, undefined, { velocity: 0.67 }],
  ['F5', 1, 5, undefined, { velocity: 0.67 }],
  // Compás 31
  ['G5', 1, 2, undefined, { velocity: 0.73 }],
  ['A5', 1, 3, undefined, { velocity: 0.69 }],
  ['Bb5', 1, 4, undefined, { velocity: 0.69 }],
  ['G5', 1, 2, undefined, { velocity: 0.69 }],
  // Compás 32
  ['C6', 2, 5, undefined, { velocity: 0.75 }],
  ['G5', 1, 1, undefined, { velocity: 0.71 }],
  ['E5', 1, 5, undefined, { velocity: 0.71 }],
  // Compás 33
  ['C5', 0.5, 3, 'To-', { velocity: 0.67 }],
  ['F5', 0.5, 4, 'to-', { velocity: 0.63 }],
  ['A5', 1, 5, 'ro!', { velocity: 0.63 }],
  ['G5', 0.5, 4, 'To-', { velocity: 0.63 }],
  ['F5', 0.5, 3, 'to-', { velocity: 0.63 }],
  ['C5', 1, 2, 'ro!', { velocity: 0.63 }],
  // Compás 34
  ['D5', 0.5, 3, 'To-', { velocity: 0.67 }],
  ['F5', 0.5, 5, 'to-', { velocity: 0.63 }],
  ['A5', 1, 1, 'ro!', { velocity: 0.63 }],
  ['G5', 1, 4, '¡ven', { velocity: 0.63 }],
  ['E5', 1, 2, 'ya!', { velocity: 0.63 }],
  // Compás 35
  ['D5', 1, 1, 'En', { velocity: 0.67 }],
  ['F5', 1, 3, 'el', { velocity: 0.63 }],
  ['C5', 1, 2, 'bos-', { velocity: 0.63 }],
  ['A5', 1, 5, 'que', { velocity: 0.63 }],
  // Compás 36
  ['G5', 1, 4, 'siem-', { velocity: 0.67 }],
  ['F5', 1, 3, 'pre es-', { velocity: 0.63 }],
  ['E5', 2, 2, 'tás', { velocity: 0.63 }],
  // Compás 37
  ['C5', 0.5, 1, 'To-', { velocity: 0.67 }],
  ['F5', 0.5, 5, 'to-', { velocity: 0.63 }],
  ['A5', 1, 1, 'ro!', { velocity: 0.63 }],
  ['Bb5', 0.5, 2, 'To-', { velocity: 0.63 }],
  ['A5', 0.5, 1, 'to-', { velocity: 0.63 }],
  ['G5', 1, 4, 'ro!', { velocity: 0.63 }],
  // Compás 38
  ['F5', 1, 3, 'ba-', { velocity: 0.67 }],
  ['D5', 1, 1, 'jo', { velocity: 0.63 }],
  ['F5', 1, 3, 'la', { velocity: 0.63 }],
  ['G5', 1, 4, 'llu-', { velocity: 0.63 }],
  // Compás 39
  ['A5', 1, 5, 'via', { velocity: 0.67 }],
  ['G5', 1, 4, 'jun-', { velocity: 0.63 }],
  ['E5', 2, 2, 'tos', { velocity: 0.63 }],
  // Compás 40
  ['F5', 4, 3, '¡To-to-ro!', { velocity: 0.67 }],
  // Compás 41
  ['C5', 0.5, 2, undefined, { velocity: 0.67 }],
  ['F5', 0.5, 5, undefined, { velocity: 0.63 }],
  ['A5', 1, 1, undefined, { velocity: 0.63 }],
  ['C6', 0.5, 3, undefined, { velocity: 0.63 }],
  ['Bb5', 0.5, 2, undefined, { velocity: 0.63 }],
  ['A5', 1, 1, undefined, { velocity: 0.63 }],
  // Compás 42
  ['F5', 0.5, 5, undefined, { velocity: 0.67 }],
  ['A5', 0.5, 1, undefined, { velocity: 0.63 }],
  ['D6', 1, 5, undefined, { velocity: 0.63 }],
  ['C6', 1, 4, undefined, { velocity: 0.63 }],
  ['A5', 1, 2, undefined, { velocity: 0.63 }],
  // Compás 43
  ['Bb5', 1, 3, undefined, { velocity: 0.67 }],
  ['A5', 1, 2, undefined, { velocity: 0.63 }],
  ['G5', 1, 1, undefined, { velocity: 0.63 }],
  ['F5', 1, 4, undefined, { velocity: 0.63 }],
  // Compás 44
  ['G5', 2, 5, undefined, { velocity: 0.67 }],
  ['C5', 1, 1, undefined, { velocity: 0.63 }],
  ['E5', 1, 3, undefined, { velocity: 0.63 }],
  // Compás 45
  ['C5', 0.5, 1, undefined, { velocity: 0.67 }],
  ['F5', 0.5, 5, undefined, { velocity: 0.63 }],
  ['A5', 1, 1, undefined, { velocity: 0.63 }],
  ['G5', 0.5, 4, undefined, { velocity: 0.63 }],
  ['F5', 0.5, 3, undefined, { velocity: 0.63 }],
  ['C5', 1, 2, undefined, { velocity: 0.63 }],
  // Compás 46
  ['D5', 1, 3, undefined, { velocity: 0.67 }],
  ['G5', 1, 4, undefined, { velocity: 0.63 }],
  ['Bb5', 1, 5, undefined, { velocity: 0.63 }],
  ['G5', 1, 3, undefined, { velocity: 0.63 }],
  // Compás 47
  ['A5', 1, 4, undefined, { velocity: 0.67 }],
  ['G5', 1, 3, undefined, { velocity: 0.63 }],
  ['E5', 1, 1, undefined, { velocity: 0.63 }],
  ['C5', 1, 5, undefined, { velocity: 0.63 }],
  // Compás 48
  ['F5', 2, 1, undefined, { velocity: 0.67 }],
  ['C5', 1, 5, undefined, { velocity: 0.63 }],
  ['F5', 1, 1, undefined, { velocity: 0.63 }],
  // Compás 49
  ['F5', 0.5, 1, '🎶 Interludio', { velocity: 0.63, staccato: true }],
  ['G5', 0.5, 2, undefined, { velocity: 0.59, staccato: true }],
  ['A5', 0.5, 3, undefined, { velocity: 0.59, staccato: true }],
  ['Bb5', 0.5, 4, undefined, { velocity: 0.59, staccato: true }],
  ['C6', 1, 5, undefined, { velocity: 0.59, staccato: true }],
  ['A5', 1, 3, undefined, { velocity: 0.59, staccato: true }],
  // Compás 50
  ['Bb5', 0.5, 4, undefined, { velocity: 0.63, staccato: true }],
  ['A5', 0.5, 3, undefined, { velocity: 0.59, staccato: true }],
  ['G5', 0.5, 2, undefined, { velocity: 0.59, staccato: true }],
  ['F5', 0.5, 1, undefined, { velocity: 0.59, staccato: true }],
  ['D5', 1, 5, undefined, { velocity: 0.59, staccato: true }],
  ['F5', 1, 1, undefined, { velocity: 0.59, staccato: true }],
  // Compás 51
  ['G5', 0.5, 2, undefined, { velocity: 0.63, staccato: true }],
  ['A5', 0.5, 3, undefined, { velocity: 0.59, staccato: true }],
  ['Bb5', 0.5, 4, undefined, { velocity: 0.59, staccato: true }],
  ['C6', 0.5, 5, undefined, { velocity: 0.59, staccato: true }],
  ['D6', 1, 2, undefined, { velocity: 0.59, staccato: true }],
  ['Bb5', 1, 1, undefined, { velocity: 0.59, staccato: true }],
  // Compás 52
  ['C6', 1, 2, undefined, { velocity: 0.63, staccato: true }],
  ['Bb5', 1, 1, undefined, { velocity: 0.59, staccato: true }],
  ['G5', 1, 5, undefined, { velocity: 0.59, staccato: true }],
  ['E5', 1, 3, undefined, { velocity: 0.59, staccato: true }],
  // Compás 53
  ['A4', 0.5, 2, '🍄 Estrofa 2', { velocity: 0.61, staccato: true }],
  ['A4', 0.5, 2, undefined, { velocity: 0.57, staccato: true }],
  ['C5', 1, 4, undefined, { velocity: 0.57, staccato: true }],
  ['A4', 1, 2, undefined, { velocity: 0.57, staccato: true }],
  ['F4', 1, 1, undefined, { velocity: 0.57, staccato: true }],
  // Compás 54
  ['D5', 0.5, 5, undefined, { velocity: 0.61, staccato: true }],
  ['D5', 0.5, 5, undefined, { velocity: 0.57, staccato: true }],
  ['F5', 1, 1, undefined, { velocity: 0.57, staccato: true }],
  ['D5', 1, 5, undefined, { velocity: 0.57, staccato: true }],
  ['A4', 1, 1, undefined, { velocity: 0.57, staccato: true }],
  // Compás 55
  ['Bb4', 1, 2, undefined, { velocity: 0.61, staccato: true }],
  ['D5', 1, 4, undefined, { velocity: 0.57, staccato: true }],
  ['F5', 1, 5, undefined, { velocity: 0.57, staccato: true }],
  ['D5', 1, 3, undefined, { velocity: 0.57, staccato: true }],
  // Compás 56
  ['E5', 1, 4, undefined, { velocity: 0.61, staccato: true }],
  ['D5', 1, 3, undefined, { velocity: 0.57, staccato: true }],
  ['C5', 2, 2, undefined, { velocity: 0.57, staccato: true }],
  // Compás 57
  ['C5', 0.5, 2, undefined, { velocity: 0.61, staccato: true }],
  ['A4', 0.5, 1, undefined, { velocity: 0.57, staccato: true }],
  ['F4', 1, 5, undefined, { velocity: 0.57, staccato: true }],
  ['G4', 1, 2, undefined, { velocity: 0.57, staccato: true }],
  ['A4', 1, 3, undefined, { velocity: 0.57, staccato: true }],
  // Compás 58
  ['C5', 1, 5, undefined, { velocity: 0.61, staccato: true }],
  ['E5', 1, 1, undefined, { velocity: 0.57, staccato: true }],
  ['A5', 1, 5, undefined, { velocity: 0.57, staccato: true }],
  ['E5', 1, 1, undefined, { velocity: 0.57, staccato: true }],
  // Compás 59
  ['D5', 1, 4, undefined, { velocity: 0.61, staccato: true }],
  ['Bb4', 1, 2, undefined, { velocity: 0.57, staccato: true }],
  ['D5', 1, 4, undefined, { velocity: 0.57, staccato: true }],
  ['G5', 1, 5, undefined, { velocity: 0.57, staccato: true }],
  // Compás 60
  ['E5', 2, 3, undefined, { velocity: 0.61, staccato: true }],
  ['C5', 2, 1, undefined, { velocity: 0.57, staccato: true }],
  // Compás 61
  ['A4', 0.5, 5, undefined, { velocity: 0.61, staccato: true }],
  ['C5', 0.5, 1, undefined, { velocity: 0.57, staccato: true }],
  ['F5', 1, 5, undefined, { velocity: 0.57, staccato: true }],
  ['C5', 1, 1, undefined, { velocity: 0.57, staccato: true }],
  ['A4', 1, 5, undefined, { velocity: 0.57, staccato: true }],
  // Compás 62
  ['F5', 0.5, 1, undefined, { velocity: 0.61, staccato: true }],
  ['D5', 0.5, 5, undefined, { velocity: 0.57, staccato: true }],
  ['A4', 1, 1, undefined, { velocity: 0.57, staccato: true }],
  ['D5', 1, 5, undefined, { velocity: 0.57, staccato: true }],
  ['F5', 1, 1, undefined, { velocity: 0.57, staccato: true }],
  // Compás 63
  ['G5', 1, 2, undefined, { velocity: 0.61, staccato: true }],
  ['F5', 1, 1, undefined, { velocity: 0.57, staccato: true }],
  ['D5', 1, 5, undefined, { velocity: 0.57, staccato: true }],
  ['Bb4', 1, 3, undefined, { velocity: 0.57, staccato: true }],
  // Compás 64
  ['C5', 1, 4, undefined, { velocity: 0.61, staccato: true }],
  ['E5', 1, 5, undefined, { velocity: 0.57, staccato: true }],
  ['G5', 2, 1, undefined, { velocity: 0.57, staccato: true }],
  // Compás 65
  ['A5', 0.5, 2, undefined, { velocity: 0.61, staccato: true }],
  ['G5', 0.5, 1, undefined, { velocity: 0.57, staccato: true }],
  ['F5', 1, 4, undefined, { velocity: 0.57, staccato: true }],
  ['C5', 1, 1, undefined, { velocity: 0.57, staccato: true }],
  ['F5', 1, 5, undefined, { velocity: 0.57, staccato: true }],
  // Compás 66
  ['G5', 1, 2, undefined, { velocity: 0.61, staccato: true }],
  ['F5', 1, 1, undefined, { velocity: 0.57, staccato: true }],
  ['D5', 1, 5, undefined, { velocity: 0.57, staccato: true }],
  ['G5', 1, 1, undefined, { velocity: 0.57, staccato: true }],
  // Compás 67
  ['E5', 1, 5, undefined, { velocity: 0.61, staccato: true }],
  ['D5', 1, 4, undefined, { velocity: 0.57, staccato: true }],
  ['C5', 1, 3, undefined, { velocity: 0.57, staccato: true }],
  ['E5', 1, 5, undefined, { velocity: 0.57, staccato: true }],
  // Compás 68
  ['F5', 2, 2, undefined, { velocity: 0.61, staccato: true }],
  ['C5', 2, 1, undefined, { velocity: 0.57, staccato: true }],
  // Compás 69
  ['Bb4', 1, 4, '🌈 Pre-estrib. 2', { velocity: 0.61 }],
  ['D5', 1, 5, undefined, { velocity: 0.57 }],
  ['G5', 1, 1, undefined, { velocity: 0.57 }],
  ['F5', 1, 4, undefined, { velocity: 0.57 }],
  // Compás 70
  ['E5', 1, 3, undefined, { velocity: 0.63 }],
  ['G5', 1, 5, undefined, { velocity: 0.59 }],
  ['C6', 2, 1, undefined, { velocity: 0.59 }],
  // Compás 71
  ['C5', 1, 5, undefined, { velocity: 0.65 }],
  ['E5', 1, 1, undefined, { velocity: 0.61 }],
  ['A5', 1, 5, undefined, { velocity: 0.61 }],
  ['G5', 1, 4, undefined, { velocity: 0.61 }],
  // Compás 72
  ['F5', 1, 3, undefined, { velocity: 0.67 }],
  ['A5', 1, 5, undefined, { velocity: 0.63 }],
  ['D6', 2, 1, undefined, { velocity: 0.63 }],
  // Compás 73
  ['Bb5', 1, 5, undefined, { velocity: 0.69 }],
  ['A5', 1, 4, undefined, { velocity: 0.65 }],
  ['G5', 1, 3, undefined, { velocity: 0.65 }],
  ['F5', 1, 2, undefined, { velocity: 0.65 }],
  // Compás 74
  ['A5', 1, 4, undefined, { velocity: 0.71 }],
  ['F5', 1, 2, undefined, { velocity: 0.67 }],
  ['C5', 1, 1, undefined, { velocity: 0.67 }],
  ['F5', 1, 5, undefined, { velocity: 0.67 }],
  // Compás 75
  ['G5', 1, 2, undefined, { velocity: 0.73 }],
  ['A5', 1, 3, undefined, { velocity: 0.69 }],
  ['Bb5', 1, 4, undefined, { velocity: 0.69 }],
  ['G5', 1, 2, undefined, { velocity: 0.69 }],
  // Compás 76
  ['C6', 2, 5, undefined, { velocity: 0.75 }],
  ['G5', 1, 1, undefined, { velocity: 0.71 }],
  ['E5', 1, 5, undefined, { velocity: 0.71 }],
  // Compás 77
  ['C5', 0.5, 3, 'To-', { velocity: 0.75 }],
  ['F5', 0.5, 4, 'to-', { velocity: 0.71 }],
  ['A5', 1, 5, 'ro!', { velocity: 0.71 }],
  ['G5', 0.5, 4, 'To-', { velocity: 0.71 }],
  ['F5', 0.5, 3, 'to-', { velocity: 0.71 }],
  ['C5', 1, 2, 'ro!', { velocity: 0.71 }],
  // Compás 78
  ['D5', 0.5, 3, 'To-', { velocity: 0.75 }],
  ['F5', 0.5, 5, 'to-', { velocity: 0.71 }],
  ['A5', 1, 1, 'ro!', { velocity: 0.71 }],
  ['G5', 1, 4, '¡ven', { velocity: 0.71 }],
  ['E5', 1, 2, 'ya!', { velocity: 0.71 }],
  // Compás 79
  ['D5', 1, 1, 'En', { velocity: 0.75 }],
  ['F5', 1, 3, 'el', { velocity: 0.71 }],
  ['C5', 1, 2, 'bos-', { velocity: 0.71 }],
  ['A5', 1, 5, 'que', { velocity: 0.71 }],
  // Compás 80
  ['G5', 1, 4, 'siem-', { velocity: 0.75 }],
  ['F5', 1, 3, 'pre es-', { velocity: 0.71 }],
  ['E5', 2, 2, 'tás', { velocity: 0.71 }],
  // Compás 81
  ['C5', 0.5, 1, 'To-', { velocity: 0.75 }],
  ['F5', 0.5, 5, 'to-', { velocity: 0.71 }],
  ['A5', 1, 1, 'ro!', { velocity: 0.71 }],
  ['Bb5', 0.5, 2, 'To-', { velocity: 0.71 }],
  ['A5', 0.5, 1, 'to-', { velocity: 0.71 }],
  ['G5', 1, 4, 'ro!', { velocity: 0.71 }],
  // Compás 82
  ['F5', 1, 3, 'ba-', { velocity: 0.75 }],
  ['D5', 1, 1, 'jo', { velocity: 0.71 }],
  ['F5', 1, 3, 'la', { velocity: 0.71 }],
  ['G5', 1, 4, 'llu-', { velocity: 0.71 }],
  // Compás 83
  ['A5', 1, 5, 'via', { velocity: 0.75 }],
  ['G5', 1, 4, 'jun-', { velocity: 0.71 }],
  ['E5', 2, 2, 'tos', { velocity: 0.71 }],
  // Compás 84
  ['F5', 4, 3, '¡To-to-ro!', { velocity: 0.75 }],
  // Compás 85 (Outro)
  ['C5', 0.5, 2, 'To-', { velocity: 0.73 }],
  ['F5', 0.5, 5, 'to-', { velocity: 0.69 }],
  ['A5', 1, 1, 'ro!', { velocity: 0.69 }],
  ['G5', 0.5, 4, undefined, { velocity: 0.69 }],
  ['F5', 0.5, 3, undefined, { velocity: 0.69 }],
  ['C5', 1, 2, undefined, { velocity: 0.69 }],
  // Compás 86 (Outro)
  ['D5', 1, 3, undefined, { velocity: 0.73 }],
  ['F5', 1, 5, undefined, { velocity: 0.69 }],
  ['Bb5', 1, 1, undefined, { velocity: 0.69 }],
  ['D6', 1, 3, undefined, { velocity: 0.69 }],
  // Compás 87 (Outro)
  ['C6', 1, 2, undefined, { velocity: 0.73 }],
  ['A5', 1, 1, undefined, { velocity: 0.69 }],
  ['G5', 1, 4, undefined, { velocity: 0.69 }],
  ['E5', 1, 2, undefined, { velocity: 0.69 }],
  // Compás 88 (Outro)
  ['F5', 1, 3, undefined, { velocity: 0.73 }],
  ['A5', 1, 5, undefined, { velocity: 0.69 }],
  ['C6', 2, 1, undefined, { velocity: 0.69 }],
  // Compás 89 (Outro)
  ['D6', 1, 2, undefined, { velocity: 0.73 }],
  ['Bb5', 1, 1, undefined, { velocity: 0.69 }],
  ['F5', 2, 5, undefined, { velocity: 0.69 }],
  // Compás 90 (Outro)
  ['C6', 1, 1, undefined, { velocity: 0.73 }],
  ['G5', 1, 5, undefined, { velocity: 0.69 }],
  ['E5', 2, 3, undefined, { velocity: 0.69 }],
  // Compás 91 (Outro)
  ['F5', 1, 4, undefined, { velocity: 0.73 }],
  ['C5', 1, 1, undefined, { velocity: 0.69 }],
  ['F5', 1, 5, undefined, { velocity: 0.69 }],
  ['A5', 1, 1, undefined, { velocity: 0.69 }],
  // Compás 92 (Outro)
  ['F6', 4, 5, '¡🌳!', { velocity: 0.73, pedal: true }],
];

export const TOTORO_TEMA_MEDIUM_ITEMS: SongStepInput[] = [
  // Compás 1 (Intro)
  [['F3', 'C5'], 0.5, [3, 3], '🌳 Intro', { velocity: 0.72, pedal: false, staccato: true }],
  ['F5', 0.5, 4, undefined, { velocity: 0.65 }],
  [['A3', 'C4', 'A5'], 1, [5, 3, 5], undefined, { velocity: 0.65, pedal: false, staccato: true, hands: ['left', 'left', 'right'] }],
  [['C4', 'F5'], 0.5, [3, 3], undefined, { velocity: 0.69, pedal: false, staccato: true, hands: ['left', 'right'] }],
  ['G5', 0.5, 4, undefined, { velocity: 0.65 }],
  [['A3', 'C4', 'A5'], 1, [5, 3, 5], undefined, { velocity: 0.65, pedal: false, staccato: true, hands: ['left', 'left', 'right'] }],
  // Compás 2 (Intro)
  [['D3', 'F5'], 1, [4, 3], undefined, { velocity: 0.72, pedal: false, staccato: true }],
  [['F3', 'A3', 'D5'], 1, [5, 3, 1], undefined, { velocity: 0.65, pedal: false, staccato: true, hands: ['left', 'left', 'right'] }],
  [['A3', 'A5'], 1, [3, 5], undefined, { velocity: 0.69, pedal: false, staccato: true, hands: ['left', 'right'] }],
  [['F3', 'A3', 'F5'], 1, [5, 3, 3], undefined, { velocity: 0.65, pedal: false, staccato: true, hands: ['left', 'left', 'right'] }],
  // Compás 3 (Intro)
  [['G3', 'G5'], 0.5, [4, 4], undefined, { velocity: 0.72, pedal: false, staccato: true }],
  ['Bb5', 0.5, 5, undefined, { velocity: 0.65 }],
  [['Bb3', 'D4', 'D6'], 1, [5, 3, 1], undefined, { velocity: 0.65, pedal: false, staccato: true, hands: ['left', 'left', 'right'] }],
  [['D4', 'Bb5'], 1, [3, 5], undefined, { velocity: 0.69, pedal: false, staccato: true, hands: ['left', 'right'] }],
  [['Bb3', 'D4', 'G5'], 1, [5, 3, 3], undefined, { velocity: 0.65, pedal: false, staccato: true, hands: ['left', 'left', 'right'] }],
  // Compás 4 (Intro)
  [['C3', 'C6'], 1, [4, 4], undefined, { velocity: 0.72, pedal: false, staccato: true }],
  [['E3', 'G3', 'G5'], 1, [5, 3, 1], undefined, { velocity: 0.65, pedal: false, staccato: true }],
  [['G3', 'E5'], 1, [3, 5], undefined, { velocity: 0.69, pedal: false, staccato: true }],
  [['E3', 'G3', 'C5'], 1, [5, 3, 3], undefined, { velocity: 0.65, pedal: false, staccato: true }],
  // Compás 5 (Intro)
  [['F3', 'F5'], 0.5, [4, 4], undefined, { velocity: 0.72, pedal: false, staccato: true }],
  ['G5', 0.5, 5, undefined, { velocity: 0.65 }],
  [['A3', 'C4', 'A5'], 1, [5, 3, 2], undefined, { velocity: 0.65, pedal: false, staccato: true, hands: ['left', 'left', 'right'] }],
  [['C4', 'G5'], 0.5, [3, 1], undefined, { velocity: 0.69, pedal: false, staccato: true, hands: ['left', 'right'] }],
  ['F5', 0.5, 4, undefined, { velocity: 0.65 }],
  [['A3', 'C4', 'C5'], 1, [5, 3, 1], undefined, { velocity: 0.65, pedal: false, staccato: true, hands: ['left', 'left', 'right'] }],
  // Compás 6 (Intro)
  [['Bb2', 'D5'], 1, [4, 2], undefined, { velocity: 0.72, pedal: false, staccato: true }],
  [['D3', 'F3', 'F5'], 1, [5, 3, 4], undefined, { velocity: 0.65, pedal: false, staccato: true }],
  [['F3', 'Bb5'], 1, [3, 5], undefined, { velocity: 0.69, pedal: false, staccato: true }],
  [['D3', 'F3', 'F5'], 1, [5, 3, 1], undefined, { velocity: 0.65, pedal: false, staccato: true }],
  // Compás 7 (Intro)
  [['C3', 'G5'], 1, [3, 2], undefined, { velocity: 0.72, pedal: false, staccato: true }],
  [['E3', 'G3', 'A5'], 1, [5, 3, 3], undefined, { velocity: 0.65, pedal: false, staccato: true }],
  [['G3', 'G5'], 1, [3, 2], undefined, { velocity: 0.69, pedal: false, staccato: true }],
  [['E3', 'G3', 'E5'], 1, [5, 3, 1], undefined, { velocity: 0.65, pedal: false, staccato: true }],
  // Compás 8 (Intro)
  [['F3', 'F5'], 1, [4, 2], undefined, { velocity: 0.72, pedal: false, staccato: true }],
  [['A3', 'C4'], 1, [5, 3], undefined, { velocity: 0.65, pedal: false, staccato: true, hands: ['left', 'left'] }],
  [['C4', 'C5'], 1, [3, 3], undefined, { velocity: 0.69, pedal: false, staccato: true, hands: ['left', 'right'] }],
  [['A3', 'C4', 'F5'], 1, [5, 3, 4], undefined, { velocity: 0.65, pedal: false, staccato: true, hands: ['left', 'left', 'right'] }],
  // Compás 9
  [['F3', 'A4'], 0.5, [4, 1], '🍃 Estrofa 1', { velocity: 0.7, pedal: false, staccato: true }],
  ['A4', 0.5, 1, undefined, { velocity: 0.63 }],
  [['A3', 'C4', 'C5'], 1, [5, 3, 3], undefined, { velocity: 0.63, pedal: false, staccato: true, hands: ['left', 'left', 'right'] }],
  [['C4', 'A4'], 1, [3, 1], undefined, { velocity: 0.67, pedal: false, staccato: true, hands: ['left', 'right'] }],
  [['A3', 'C4', 'F4'], 1, [5, 3, 5], undefined, { velocity: 0.63, pedal: false, staccato: true, hands: ['left', 'left', 'right'] }],
  // Compás 10
  [['D3', 'D5'], 0.5, [4, 1], undefined, { velocity: 0.7, pedal: false, staccato: true }],
  ['D5', 0.5, 1, undefined, { velocity: 0.63 }],
  [['F3', 'A3', 'F5'], 1, [5, 3, 3], undefined, { velocity: 0.63, pedal: false, staccato: true, hands: ['left', 'left', 'right'] }],
  [['A3', 'D5'], 1, [3, 1], undefined, { velocity: 0.67, pedal: false, staccato: true, hands: ['left', 'right'] }],
  [['F3', 'A3', 'A4'], 1, [5, 3, 5], undefined, { velocity: 0.63, pedal: false, staccato: true, hands: ['left', 'left', 'right'] }],
  // Compás 11
  [['Bb2', 'Bb4'], 1, [4, 2], undefined, { velocity: 0.7, pedal: false, staccato: true }],
  [['D3', 'F3', 'D5'], 1, [5, 3, 4], undefined, { velocity: 0.63, pedal: false, staccato: true }],
  [['F3', 'F5'], 1, [3, 5], undefined, { velocity: 0.67, pedal: false, staccato: true }],
  [['D3', 'F3', 'D5'], 1, [5, 3, 3], undefined, { velocity: 0.63, pedal: false, staccato: true }],
  // Compás 12
  [['C3', 'E5'], 1, [3, 4], undefined, { velocity: 0.7, pedal: false, staccato: true }],
  [['E3', 'G3', 'D5'], 1, [5, 3, 3], undefined, { velocity: 0.63, pedal: false, staccato: true }],
  [['G3', 'C5'], 1, [3, 2], undefined, { velocity: 0.67, pedal: false, staccato: true }],
  [['E3', 'G3'], 1, [5, 3], undefined, { velocity: 0.63, pedal: false, staccato: true }],
  // Compás 13
  [['F3', 'C5'], 0.5, [4, 3], undefined, { velocity: 0.7, pedal: false, staccato: true }],
  ['A4', 0.5, 1, undefined, { velocity: 0.63 }],
  [['A3', 'C4', 'F4'], 1, [5, 3, 5], undefined, { velocity: 0.63, pedal: false, staccato: true, hands: ['left', 'left', 'right'] }],
  [['C4', 'G4'], 1, [3, 2], undefined, { velocity: 0.67, pedal: false, staccato: true, hands: ['left', 'right'] }],
  [['A3', 'C4', 'A4'], 1, [5, 3, 3], undefined, { velocity: 0.63, pedal: false, staccato: true, hands: ['left', 'left', 'right'] }],
  // Compás 14
  [['A2', 'C5'], 1, [4, 5], undefined, { velocity: 0.7, pedal: false, staccato: true }],
  [['C3', 'E3', 'E5'], 1, [5, 3, 1], undefined, { velocity: 0.63, pedal: false, staccato: true }],
  [['E3', 'A5'], 1, [3, 5], undefined, { velocity: 0.67, pedal: false, staccato: true }],
  [['C3', 'E3', 'E5'], 1, [5, 3, 1], undefined, { velocity: 0.63, pedal: false, staccato: true }],
  // Compás 15
  [['G3', 'D5'], 1, [1, 4], undefined, { velocity: 0.7, pedal: false, staccato: true }],
  [['Bb3', 'D4', 'Bb4'], 1, [5, 3, 2], undefined, { velocity: 0.63, pedal: false, staccato: true, hands: ['left', 'left', 'right'] }],
  [['D4', 'D5'], 1, [3, 4], undefined, { velocity: 0.67, pedal: false, staccato: true, hands: ['left', 'right'] }],
  [['Bb3', 'D4', 'G5'], 1, [5, 3, 5], undefined, { velocity: 0.63, pedal: false, staccato: true, hands: ['left', 'left', 'right'] }],
  // Compás 16
  [['C3', 'E5'], 1, [4, 3], undefined, { velocity: 0.7, pedal: false, staccato: true }],
  [['E3', 'G3'], 1, [5, 3], undefined, { velocity: 0.63, pedal: false, staccato: true }],
  [['G3', 'C5'], 1, [3, 3], undefined, { velocity: 0.67, pedal: false, staccato: true }],
  [['E3', 'G3'], 1, [5, 3], undefined, { velocity: 0.63, pedal: false, staccato: true }],
  // Compás 17
  [['F3', 'A4'], 0.5, [4, 2], undefined, { velocity: 0.7, pedal: false, staccato: true }],
  ['C5', 0.5, 4, undefined, { velocity: 0.63 }],
  [['A3', 'C4', 'F5'], 1, [5, 3, 5], undefined, { velocity: 0.63, pedal: false, staccato: true, hands: ['left', 'left', 'right'] }],
  [['C4', 'C5'], 1, [3, 1], undefined, { velocity: 0.67, pedal: false, staccato: true, hands: ['left', 'right'] }],
  [['A3', 'C4', 'A4'], 1, [5, 3, 5], undefined, { velocity: 0.63, pedal: false, staccato: true, hands: ['left', 'left', 'right'] }],
  // Compás 18
  [['D3', 'F5'], 0.5, [4, 1], undefined, { velocity: 0.7, pedal: false, staccato: true }],
  ['D5', 0.5, 5, undefined, { velocity: 0.63 }],
  [['F3', 'A3', 'A4'], 1, [5, 3, 1], undefined, { velocity: 0.63, pedal: false, staccato: true, hands: ['left', 'left', 'right'] }],
  [['A3', 'D5'], 1, [3, 5], undefined, { velocity: 0.67, pedal: false, staccato: true, hands: ['left', 'right'] }],
  [['F3', 'A3', 'F5'], 1, [5, 3, 1], undefined, { velocity: 0.63, pedal: false, staccato: true, hands: ['left', 'left', 'right'] }],
  // Compás 19
  [['Bb2', 'G5'], 1, [4, 2], undefined, { velocity: 0.7, pedal: false, staccato: true }],
  [['D3', 'F3', 'F5'], 1, [5, 3, 1], undefined, { velocity: 0.63, pedal: false, staccato: true }],
  [['F3', 'D5'], 1, [3, 5], undefined, { velocity: 0.67, pedal: false, staccato: true }],
  [['D3', 'F3', 'Bb4'], 1, [5, 3, 3], undefined, { velocity: 0.63, pedal: false, staccato: true }],
  // Compás 20
  [['C3', 'C5'], 1, [3, 4], undefined, { velocity: 0.7, pedal: false, staccato: true }],
  [['E3', 'G3', 'E5'], 1, [5, 3, 5], undefined, { velocity: 0.63, pedal: false, staccato: true }],
  [['G3', 'G5'], 1, [3, 1], undefined, { velocity: 0.67, pedal: false, staccato: true }],
  [['E3', 'G3'], 1, [5, 3], undefined, { velocity: 0.63, pedal: false, staccato: true }],
  // Compás 21
  [['F3', 'A5'], 0.5, [4, 3], undefined, { velocity: 0.7, pedal: false, staccato: true }],
  ['G5', 0.5, 2, undefined, { velocity: 0.63 }],
  [['A3', 'C4', 'F5'], 1, [5, 3, 1], undefined, { velocity: 0.63, pedal: false, staccato: true, hands: ['left', 'left', 'right'] }],
  [['C4', 'C5'], 1, [3, 5], undefined, { velocity: 0.67, pedal: false, staccato: true, hands: ['left', 'right'] }],
  [['A3', 'C4', 'F5'], 1, [5, 3, 1], undefined, { velocity: 0.63, pedal: false, staccato: true, hands: ['left', 'left', 'right'] }],
  // Compás 22
  [['G3', 'G5'], 1, [3, 2], undefined, { velocity: 0.7, pedal: false, staccato: true }],
  [['Bb3', 'D4', 'F5'], 1, [5, 3, 1], undefined, { velocity: 0.63, pedal: false, staccato: true, hands: ['left', 'left', 'right'] }],
  [['D4', 'D5'], 1, [3, 5], undefined, { velocity: 0.67, pedal: false, staccato: true, hands: ['left', 'right'] }],
  [['Bb3', 'D4', 'G5'], 1, [5, 3, 1], undefined, { velocity: 0.63, pedal: false, staccato: true, hands: ['left', 'left', 'right'] }],
  // Compás 23
  [['C3', 'E5'], 1, [4, 5], undefined, { velocity: 0.7, pedal: false, staccato: true }],
  [['E3', 'G3', 'D5'], 1, [5, 3, 4], undefined, { velocity: 0.63, pedal: false, staccato: true }],
  [['G3', 'C5'], 1, [3, 3], undefined, { velocity: 0.67, pedal: false, staccato: true }],
  [['E3', 'G3', 'E5'], 1, [5, 3, 5], undefined, { velocity: 0.63, pedal: false, staccato: true }],
  // Compás 24
  [['F3', 'F5'], 1, [4, 2], undefined, { velocity: 0.7, pedal: false, staccato: true }],
  [['A3', 'C4'], 1, [5, 3], undefined, { velocity: 0.63, pedal: false, staccato: true, hands: ['left', 'left'] }],
  [['C4', 'C5'], 1, [3, 3], undefined, { velocity: 0.67, pedal: false, staccato: true, hands: ['left', 'right'] }],
  [['A3', 'C4'], 1, [5, 3], undefined, { velocity: 0.63, pedal: false, staccato: true, hands: ['left', 'left'] }],
  // Compás 25
  [['G3', 'D4', 'Bb4'], 1, [5, 2, 2], '☔ Pre-estrib.', { velocity: 0.66, pedal: false, hands: ['left', 'left', 'right'] }],
  [['D4', 'G4', 'D5'], 1, [5, 2, 4], undefined, { velocity: 0.59, pedal: false, hands: ['left', 'left', 'right'] }],
  [['G3', 'D4', 'G5'], 1, [5, 2, 5], undefined, { velocity: 0.63, pedal: false, hands: ['left', 'left', 'right'] }],
  [['D4', 'F5'], 1, [1, 4], undefined, { velocity: 0.59, pedal: false, hands: ['left', 'right'] }],
  // Compás 26
  [['C3', 'G3', 'E5'], 1, [5, 2, 3], undefined, { velocity: 0.68, pedal: false }],
  [['G3', 'C4', 'G5'], 1, [5, 2, 5], undefined, { velocity: 0.61, pedal: false, hands: ['left', 'left', 'right'] }],
  [['C3', 'G3', 'C6'], 1, [5, 2, 1], undefined, { velocity: 0.65, pedal: false }],
  ['G3', 1, 1, undefined, { velocity: 0.61, pedal: false }],
  // Compás 27
  [['A2', 'E3', 'C5'], 1, [5, 2, 3], undefined, { velocity: 0.7, pedal: false }],
  [['E3', 'A3', 'E5'], 1, [5, 2, 5], undefined, { velocity: 0.63, pedal: false, hands: ['left', 'left', 'right'] }],
  [['A2', 'E3', 'A5'], 1, [5, 2, 1], undefined, { velocity: 0.67, pedal: false }],
  [['E3', 'G5'], 1, [1, 4], undefined, { velocity: 0.63, pedal: false }],
  // Compás 28
  [['D3', 'A3', 'F5'], 1, [5, 2, 3], undefined, { velocity: 0.72, pedal: false, hands: ['left', 'left', 'right'] }],
  [['A3', 'D4', 'A5'], 1, [5, 2, 5], undefined, { velocity: 0.65, pedal: false, hands: ['left', 'left', 'right'] }],
  [['D3', 'A3', 'D6'], 1, [5, 2, 1], undefined, { velocity: 0.69, pedal: false, hands: ['left', 'left', 'right'] }],
  ['A3', 1, 1, undefined, { velocity: 0.65, pedal: false, hands: ['left'] }],
  // Compás 29
  [['Bb2', 'F3', 'Bb5'], 1, [5, 2, 3], undefined, { velocity: 0.74, pedal: false }],
  [['F3', 'Bb3', 'A5'], 1, [5, 2, 2], undefined, { velocity: 0.67, pedal: false, hands: ['left', 'left', 'right'] }],
  [['Bb2', 'F3', 'G5'], 1, [5, 2, 1], undefined, { velocity: 0.71, pedal: false }],
  [['F3', 'F5'], 1, [1, 4], undefined, { velocity: 0.67, pedal: false }],
  // Compás 30
  [['F3', 'C4', 'A5'], 1, [5, 2, 5], undefined, { velocity: 0.76, pedal: false, hands: ['left', 'left', 'right'] }],
  [['C4', 'F4', 'F5'], 1, [5, 2, 3], undefined, { velocity: 0.69, pedal: false, hands: ['left', 'left', 'right'] }],
  [['F3', 'C4', 'C5'], 1, [5, 2, 2], undefined, { velocity: 0.73, pedal: false, hands: ['left', 'left', 'right'] }],
  [['C4', 'F5'], 1, [1, 5], undefined, { velocity: 0.69, pedal: false, hands: ['left', 'right'] }],
  // Compás 31
  [['G3', 'D4', 'G5'], 1, [5, 2, 2], undefined, { velocity: 0.78, pedal: false, hands: ['left', 'left', 'right'] }],
  [['D4', 'G4', 'A5'], 1, [5, 2, 3], undefined, { velocity: 0.71, pedal: false, hands: ['left', 'left', 'right'] }],
  [['G3', 'D4', 'Bb5'], 1, [5, 2, 4], undefined, { velocity: 0.75, pedal: false, hands: ['left', 'left', 'right'] }],
  [['D4', 'G5'], 1, [1, 2], undefined, { velocity: 0.71, pedal: false, hands: ['left', 'right'] }],
  // Compás 32
  [['C3', 'G3', 'C6'], 1, [5, 2, 5], undefined, { velocity: 0.8, pedal: false }],
  [['G3', 'C4'], 1, [5, 2], undefined, { velocity: 0.73, pedal: false, hands: ['left', 'left'] }],
  [['C3', 'G3', 'G5'], 1, [5, 2, 3], undefined, { velocity: 0.77, pedal: false }],
  [['G3', 'E5'], 1, [1, 1], undefined, { velocity: 0.73, pedal: false }],
  // Compás 33
  [['F3', 'C5'], 0.5, [2, 5], 'To-', { velocity: 0.76, pedal: false, staccato: true }],
  ['F5', 0.5, 1, 'to-', { velocity: 0.69 }],
  [['A3', 'C4', 'A5'], 1, [5, 3, 3], 'ro!', { velocity: 0.69, pedal: false, staccato: true, hands: ['left', 'left', 'right'] }],
  [['C4', 'G5'], 0.5, [3, 2], 'To-', { velocity: 0.73, pedal: false, staccato: true, hands: ['left', 'right'] }],
  ['F5', 0.5, 1, 'to-', { velocity: 0.69 }],
  [['A3', 'C4', 'C5'], 1, [5, 3, 5], 'ro!', { velocity: 0.69, pedal: false, staccato: true, hands: ['left', 'left', 'right'] }],
  // Compás 34
  [['D3', 'D5'], 0.5, [4, 2], 'To-', { velocity: 0.76, pedal: false, staccato: true }],
  ['F5', 0.5, 4, 'to-', { velocity: 0.69 }],
  [['F3', 'A3', 'A5'], 1, [5, 3, 5], 'ro!', { velocity: 0.69, pedal: false, staccato: true, hands: ['left', 'left', 'right'] }],
  [['A3', 'G5'], 1, [3, 4], '¡ven', { velocity: 0.73, pedal: false, staccato: true, hands: ['left', 'right'] }],
  [['F3', 'A3', 'E5'], 1, [5, 3, 2], 'ya!', { velocity: 0.69, pedal: false, staccato: true, hands: ['left', 'left', 'right'] }],
  // Compás 35
  [['Bb2', 'D5'], 1, [4, 1], 'En', { velocity: 0.76, pedal: false, staccato: true }],
  [['D3', 'F3', 'F5'], 1, [5, 3, 3], 'el', { velocity: 0.69, pedal: false, staccato: true }],
  [['F3', 'C5'], 1, [3, 2], 'bos-', { velocity: 0.73, pedal: false, staccato: true }],
  [['D3', 'F3', 'A5'], 1, [5, 3, 5], 'que', { velocity: 0.69, pedal: false, staccato: true }],
  // Compás 36
  [['C3', 'G5'], 1, [3, 4], 'siem-', { velocity: 0.76, pedal: false, staccato: true }],
  [['E3', 'G3', 'F5'], 1, [5, 3, 3], 'pre es-', { velocity: 0.69, pedal: false, staccato: true }],
  [['G3', 'E5'], 1, [3, 2], 'tás', { velocity: 0.73, pedal: false, staccato: true }],
  [['E3', 'G3'], 1, [5, 3], undefined, { velocity: 0.69, pedal: false, staccato: true }],
  // Compás 37
  [['F3', 'C5'], 0.5, [4, 3], 'To-', { velocity: 0.76, pedal: false, staccato: true }],
  ['F5', 0.5, 4, 'to-', { velocity: 0.69 }],
  [['A3', 'C4', 'A5'], 1, [5, 3, 5], 'ro!', { velocity: 0.69, pedal: false, staccato: true, hands: ['left', 'left', 'right'] }],
  [['C4', 'Bb5'], 0.5, [3, 2], 'To-', { velocity: 0.73, pedal: false, staccato: true, hands: ['left', 'right'] }],
  ['A5', 0.5, 1, 'to-', { velocity: 0.69 }],
  [['A3', 'C4', 'G5'], 1, [5, 3, 4], 'ro!', { velocity: 0.69, pedal: false, staccato: true, hands: ['left', 'left', 'right'] }],
  // Compás 38
  [['D3', 'F5'], 1, [4, 3], 'ba-', { velocity: 0.76, pedal: false, staccato: true }],
  [['F3', 'A3', 'D5'], 1, [5, 3, 1], 'jo', { velocity: 0.69, pedal: false, staccato: true, hands: ['left', 'left', 'right'] }],
  [['A3', 'F5'], 1, [3, 3], 'la', { velocity: 0.73, pedal: false, staccato: true, hands: ['left', 'right'] }],
  [['F3', 'A3', 'G5'], 1, [5, 3, 4], 'llu-', { velocity: 0.69, pedal: false, staccato: true, hands: ['left', 'left', 'right'] }],
  // Compás 39
  [['C3', 'A5'], 1, [4, 5], 'via', { velocity: 0.76, pedal: false, staccato: true }],
  [['E3', 'G3', 'G5'], 1, [5, 3, 4], 'jun-', { velocity: 0.69, pedal: false, staccato: true }],
  [['G3', 'E5'], 1, [3, 2], 'tos', { velocity: 0.73, pedal: false, staccato: true }],
  [['E3', 'G3'], 1, [5, 3], undefined, { velocity: 0.69, pedal: false, staccato: true }],
  // Compás 40
  [['F3', 'F5'], 1, [4, 3], '¡To-to-ro!', { velocity: 0.76, pedal: false, staccato: true }],
  [['A3', 'C4'], 1, [5, 3], undefined, { velocity: 0.69, pedal: false, staccato: true, hands: ['left', 'left'] }],
  ['C4', 1, 3, undefined, { velocity: 0.73, pedal: false, staccato: true, hands: ['left'] }],
  [['A3', 'C4'], 1, [5, 3], undefined, { velocity: 0.69, pedal: false, staccato: true, hands: ['left', 'left'] }],
  // Compás 41
  [['F3', 'C5'], 0.5, [4, 3], undefined, { velocity: 0.76, pedal: false, staccato: true }],
  ['F5', 0.5, 4, undefined, { velocity: 0.69 }],
  [['A3', 'C4', 'A5'], 1, [5, 3, 5], undefined, { velocity: 0.69, pedal: false, staccato: true, hands: ['left', 'left', 'right'] }],
  [['C4', 'C6'], 0.5, [3, 1], undefined, { velocity: 0.73, pedal: false, staccato: true, hands: ['left', 'right'] }],
  ['Bb5', 0.5, 4, undefined, { velocity: 0.69 }],
  [['A3', 'C4', 'A5'], 1, [5, 3, 3], undefined, { velocity: 0.69, pedal: false, staccato: true, hands: ['left', 'left', 'right'] }],
  // Compás 42
  [['D3', 'F5'], 0.5, [4, 1], undefined, { velocity: 0.76, pedal: false, staccato: true }],
  ['A5', 0.5, 3, undefined, { velocity: 0.69 }],
  [['F3', 'A3', 'D6'], 1, [5, 3, 4], undefined, { velocity: 0.69, pedal: false, staccato: true, hands: ['left', 'left', 'right'] }],
  [['A3', 'C6'], 1, [3, 3], undefined, { velocity: 0.73, pedal: false, staccato: true, hands: ['left', 'right'] }],
  [['F3', 'A3', 'A5'], 1, [5, 3, 1], undefined, { velocity: 0.69, pedal: false, staccato: true, hands: ['left', 'left', 'right'] }],
  // Compás 43
  [['Bb2', 'Bb5'], 1, [4, 2], undefined, { velocity: 0.76, pedal: false, staccato: true }],
  [['D3', 'F3', 'A5'], 1, [5, 3, 1], undefined, { velocity: 0.69, pedal: false, staccato: true }],
  [['F3', 'G5'], 1, [3, 4], undefined, { velocity: 0.73, pedal: false, staccato: true }],
  [['D3', 'F3', 'F5'], 1, [5, 3, 3], undefined, { velocity: 0.69, pedal: false, staccato: true }],
  // Compás 44
  [['C3', 'G5'], 1, [3, 4], undefined, { velocity: 0.76, pedal: false, staccato: true }],
  [['E3', 'G3'], 1, [5, 3], undefined, { velocity: 0.69, pedal: false, staccato: true }],
  [['G3', 'C5'], 1, [3, 3], undefined, { velocity: 0.73, pedal: false, staccato: true }],
  [['E3', 'G3', 'E5'], 1, [5, 3, 5], undefined, { velocity: 0.69, pedal: false, staccato: true }],
  // Compás 45
  [['F3', 'C5'], 0.5, [4, 3], undefined, { velocity: 0.76, pedal: false, staccato: true }],
  ['F5', 0.5, 4, undefined, { velocity: 0.69 }],
  [['A3', 'C4', 'A5'], 1, [5, 3, 5], undefined, { velocity: 0.69, pedal: false, staccato: true, hands: ['left', 'left', 'right'] }],
  [['C4', 'G5'], 0.5, [3, 4], undefined, { velocity: 0.73, pedal: false, staccato: true, hands: ['left', 'right'] }],
  ['F5', 0.5, 3, undefined, { velocity: 0.69 }],
  [['A3', 'C4', 'C5'], 1, [5, 3, 2], undefined, { velocity: 0.69, pedal: false, staccato: true, hands: ['left', 'left', 'right'] }],
  // Compás 46
  [['G3', 'D5'], 1, [3, 3], undefined, { velocity: 0.76, pedal: false, staccato: true }],
  [['Bb3', 'D4', 'G5'], 1, [5, 3, 4], undefined, { velocity: 0.69, pedal: false, staccato: true, hands: ['left', 'left', 'right'] }],
  [['D4', 'Bb5'], 1, [3, 5], undefined, { velocity: 0.73, pedal: false, staccato: true, hands: ['left', 'right'] }],
  [['Bb3', 'D4', 'G5'], 1, [5, 3, 3], undefined, { velocity: 0.69, pedal: false, staccato: true, hands: ['left', 'left', 'right'] }],
  // Compás 47
  [['C3', 'A5'], 1, [4, 4], undefined, { velocity: 0.76, pedal: false, staccato: true }],
  [['E3', 'G3', 'G5'], 1, [5, 3, 3], undefined, { velocity: 0.69, pedal: false, staccato: true }],
  [['G3', 'E5'], 1, [3, 1], undefined, { velocity: 0.73, pedal: false, staccato: true }],
  [['E3', 'G3', 'C5'], 1, [5, 3, 5], undefined, { velocity: 0.69, pedal: false, staccato: true }],
  // Compás 48
  [['F3', 'F5'], 1, [4, 1], undefined, { velocity: 0.76, pedal: false, staccato: true }],
  [['A3', 'C4'], 1, [5, 3], undefined, { velocity: 0.69, pedal: false, staccato: true, hands: ['left', 'left'] }],
  [['C4', 'C5'], 1, [3, 3], undefined, { velocity: 0.73, pedal: false, staccato: true, hands: ['left', 'right'] }],
  [['A3', 'C4', 'F5'], 1, [5, 3, 4], undefined, { velocity: 0.69, pedal: false, staccato: true, hands: ['left', 'left', 'right'] }],
  // Compás 49
  [['F3', 'F5'], 0.5, [4, 4], '🎶 Interludio', { velocity: 0.7, pedal: false, staccato: true }],
  ['G5', 0.5, 5, undefined, { velocity: 0.63 }],
  [['A3', 'C4', 'A5'], 0.5, [5, 3, 2], undefined, { velocity: 0.63, pedal: false, staccato: true, hands: ['left', 'left', 'right'] }],
  ['Bb5', 0.5, 3, undefined, { velocity: 0.63 }],
  [['C4', 'C6'], 1, [3, 4], undefined, { velocity: 0.67, pedal: false, staccato: true, hands: ['left', 'right'] }],
  [['A3', 'C4', 'A5'], 1, [5, 3, 2], undefined, { velocity: 0.63, pedal: false, staccato: true, hands: ['left', 'left', 'right'] }],
  // Compás 50
  [['Bb2', 'Bb5'], 0.5, [4, 3], undefined, { velocity: 0.7, pedal: false, staccato: true }],
  ['A5', 0.5, 2, undefined, { velocity: 0.63 }],
  [['D3', 'F3', 'G5'], 0.5, [5, 3, 1], undefined, { velocity: 0.63, pedal: false, staccato: true }],
  ['F5', 0.5, 4, undefined, { velocity: 0.63 }],
  [['F3', 'D5'], 1, [3, 2], undefined, { velocity: 0.67, pedal: false, staccato: true }],
  [['D3', 'F3', 'F5'], 1, [5, 3, 4], undefined, { velocity: 0.63, pedal: false, staccato: true }],
  // Compás 51
  [['G3', 'G5'], 0.5, [1, 5], undefined, { velocity: 0.7, pedal: false, staccato: true }],
  ['A5', 0.5, 2, undefined, { velocity: 0.63 }],
  [['Bb3', 'D4', 'Bb5'], 0.5, [5, 3, 3], undefined, { velocity: 0.63, pedal: false, staccato: true, hands: ['left', 'left', 'right'] }],
  ['C6', 0.5, 4, undefined, { velocity: 0.63 }],
  [['D4', 'D6'], 1, [3, 5], undefined, { velocity: 0.67, pedal: false, staccato: true, hands: ['left', 'right'] }],
  [['Bb3', 'D4', 'Bb5'], 1, [5, 3, 3], undefined, { velocity: 0.63, pedal: false, staccato: true, hands: ['left', 'left', 'right'] }],
  // Compás 52
  [['C3', 'C6'], 1, [4, 4], undefined, { velocity: 0.7, pedal: false, staccato: true }],
  [['E3', 'G3', 'Bb5'], 1, [5, 3, 3], undefined, { velocity: 0.63, pedal: false, staccato: true }],
  [['G3', 'G5'], 1, [3, 1], undefined, { velocity: 0.67, pedal: false, staccato: true }],
  [['E3', 'G3', 'E5'], 1, [5, 3, 5], undefined, { velocity: 0.63, pedal: false, staccato: true }],
  // Compás 53
  [['F3', 'A4'], 0.5, [4, 1], '🍄 Estrofa 2', { velocity: 0.7, pedal: false, staccato: true }],
  ['A4', 0.5, 1, undefined, { velocity: 0.63 }],
  [['A3', 'C4', 'C5'], 1, [5, 3, 3], undefined, { velocity: 0.63, pedal: false, staccato: true, hands: ['left', 'left', 'right'] }],
  [['C4', 'A4'], 1, [3, 1], undefined, { velocity: 0.67, pedal: false, staccato: true, hands: ['left', 'right'] }],
  [['A3', 'C4', 'F4'], 1, [5, 3, 5], undefined, { velocity: 0.63, pedal: false, staccato: true, hands: ['left', 'left', 'right'] }],
  // Compás 54
  [['D3', 'D5'], 0.5, [4, 1], undefined, { velocity: 0.7, pedal: false, staccato: true }],
  ['D5', 0.5, 1, undefined, { velocity: 0.63 }],
  [['F3', 'A3', 'F5'], 1, [5, 3, 3], undefined, { velocity: 0.63, pedal: false, staccato: true, hands: ['left', 'left', 'right'] }],
  [['A3', 'D5'], 1, [3, 1], undefined, { velocity: 0.67, pedal: false, staccato: true, hands: ['left', 'right'] }],
  [['F3', 'A3', 'A4'], 1, [5, 3, 5], undefined, { velocity: 0.63, pedal: false, staccato: true, hands: ['left', 'left', 'right'] }],
  // Compás 55
  [['Bb2', 'Bb4'], 1, [4, 2], undefined, { velocity: 0.7, pedal: false, staccato: true }],
  [['D3', 'F3', 'D5'], 1, [5, 3, 4], undefined, { velocity: 0.63, pedal: false, staccato: true }],
  [['F3', 'F5'], 1, [3, 5], undefined, { velocity: 0.67, pedal: false, staccato: true }],
  [['D3', 'F3', 'D5'], 1, [5, 3, 3], undefined, { velocity: 0.63, pedal: false, staccato: true }],
  // Compás 56
  [['C3', 'E5'], 1, [3, 4], undefined, { velocity: 0.7, pedal: false, staccato: true }],
  [['E3', 'G3', 'D5'], 1, [5, 3, 3], undefined, { velocity: 0.63, pedal: false, staccato: true }],
  [['G3', 'C5'], 1, [3, 2], undefined, { velocity: 0.67, pedal: false, staccato: true }],
  [['E3', 'G3'], 1, [5, 3], undefined, { velocity: 0.63, pedal: false, staccato: true }],
  // Compás 57
  [['F3', 'C5'], 0.5, [4, 3], undefined, { velocity: 0.7, pedal: false, staccato: true }],
  ['A4', 0.5, 1, undefined, { velocity: 0.63 }],
  [['A3', 'C4', 'F4'], 1, [5, 3, 5], undefined, { velocity: 0.63, pedal: false, staccato: true, hands: ['left', 'left', 'right'] }],
  [['C4', 'G4'], 1, [3, 2], undefined, { velocity: 0.67, pedal: false, staccato: true, hands: ['left', 'right'] }],
  [['A3', 'C4', 'A4'], 1, [5, 3, 3], undefined, { velocity: 0.63, pedal: false, staccato: true, hands: ['left', 'left', 'right'] }],
  // Compás 58
  [['A2', 'C5'], 1, [4, 5], undefined, { velocity: 0.7, pedal: false, staccato: true }],
  [['C3', 'E3', 'E5'], 1, [5, 3, 1], undefined, { velocity: 0.63, pedal: false, staccato: true }],
  [['E3', 'A5'], 1, [3, 5], undefined, { velocity: 0.67, pedal: false, staccato: true }],
  [['C3', 'E3', 'E5'], 1, [5, 3, 1], undefined, { velocity: 0.63, pedal: false, staccato: true }],
  // Compás 59
  [['G3', 'D5'], 1, [1, 4], undefined, { velocity: 0.7, pedal: false, staccato: true }],
  [['Bb3', 'D4', 'Bb4'], 1, [5, 3, 2], undefined, { velocity: 0.63, pedal: false, staccato: true, hands: ['left', 'left', 'right'] }],
  [['D4', 'D5'], 1, [3, 4], undefined, { velocity: 0.67, pedal: false, staccato: true, hands: ['left', 'right'] }],
  [['Bb3', 'D4', 'G5'], 1, [5, 3, 5], undefined, { velocity: 0.63, pedal: false, staccato: true, hands: ['left', 'left', 'right'] }],
  // Compás 60
  [['C3', 'E5'], 1, [4, 3], undefined, { velocity: 0.7, pedal: false, staccato: true }],
  [['E3', 'G3'], 1, [5, 3], undefined, { velocity: 0.63, pedal: false, staccato: true }],
  [['G3', 'C5'], 1, [3, 3], undefined, { velocity: 0.67, pedal: false, staccato: true }],
  [['E3', 'G3'], 1, [5, 3], undefined, { velocity: 0.63, pedal: false, staccato: true }],
  // Compás 61
  [['F3', 'A4'], 0.5, [4, 2], undefined, { velocity: 0.7, pedal: false, staccato: true }],
  ['C5', 0.5, 4, undefined, { velocity: 0.63 }],
  [['A3', 'C4', 'F5'], 1, [5, 3, 5], undefined, { velocity: 0.63, pedal: false, staccato: true, hands: ['left', 'left', 'right'] }],
  [['C4', 'C5'], 1, [3, 1], undefined, { velocity: 0.67, pedal: false, staccato: true, hands: ['left', 'right'] }],
  [['A3', 'C4', 'A4'], 1, [5, 3, 5], undefined, { velocity: 0.63, pedal: false, staccato: true, hands: ['left', 'left', 'right'] }],
  // Compás 62
  [['D3', 'F5'], 0.5, [4, 1], undefined, { velocity: 0.7, pedal: false, staccato: true }],
  ['D5', 0.5, 5, undefined, { velocity: 0.63 }],
  [['F3', 'A3', 'A4'], 1, [5, 3, 1], undefined, { velocity: 0.63, pedal: false, staccato: true, hands: ['left', 'left', 'right'] }],
  [['A3', 'D5'], 1, [3, 5], undefined, { velocity: 0.67, pedal: false, staccato: true, hands: ['left', 'right'] }],
  [['F3', 'A3', 'F5'], 1, [5, 3, 1], undefined, { velocity: 0.63, pedal: false, staccato: true, hands: ['left', 'left', 'right'] }],
  // Compás 63
  [['Bb2', 'G5'], 1, [4, 2], undefined, { velocity: 0.7, pedal: false, staccato: true }],
  [['D3', 'F3', 'F5'], 1, [5, 3, 1], undefined, { velocity: 0.63, pedal: false, staccato: true }],
  [['F3', 'D5'], 1, [3, 5], undefined, { velocity: 0.67, pedal: false, staccato: true }],
  [['D3', 'F3', 'Bb4'], 1, [5, 3, 3], undefined, { velocity: 0.63, pedal: false, staccato: true }],
  // Compás 64
  [['C3', 'C5'], 1, [3, 4], undefined, { velocity: 0.7, pedal: false, staccato: true }],
  [['E3', 'G3', 'E5'], 1, [5, 3, 5], undefined, { velocity: 0.63, pedal: false, staccato: true }],
  [['G3', 'G5'], 1, [3, 1], undefined, { velocity: 0.67, pedal: false, staccato: true }],
  [['E3', 'G3'], 1, [5, 3], undefined, { velocity: 0.63, pedal: false, staccato: true }],
  // Compás 65
  [['F3', 'A5'], 0.5, [4, 3], undefined, { velocity: 0.7, pedal: false, staccato: true }],
  ['G5', 0.5, 2, undefined, { velocity: 0.63 }],
  [['A3', 'C4', 'F5'], 1, [5, 3, 1], undefined, { velocity: 0.63, pedal: false, staccato: true, hands: ['left', 'left', 'right'] }],
  [['C4', 'C5'], 1, [3, 5], undefined, { velocity: 0.67, pedal: false, staccato: true, hands: ['left', 'right'] }],
  [['A3', 'C4', 'F5'], 1, [5, 3, 1], undefined, { velocity: 0.63, pedal: false, staccato: true, hands: ['left', 'left', 'right'] }],
  // Compás 66
  [['G3', 'G5'], 1, [3, 2], undefined, { velocity: 0.7, pedal: false, staccato: true }],
  [['Bb3', 'D4', 'F5'], 1, [5, 3, 1], undefined, { velocity: 0.63, pedal: false, staccato: true, hands: ['left', 'left', 'right'] }],
  [['D4', 'D5'], 1, [3, 5], undefined, { velocity: 0.67, pedal: false, staccato: true, hands: ['left', 'right'] }],
  [['Bb3', 'D4', 'G5'], 1, [5, 3, 1], undefined, { velocity: 0.63, pedal: false, staccato: true, hands: ['left', 'left', 'right'] }],
  // Compás 67
  [['C3', 'E5'], 1, [4, 5], undefined, { velocity: 0.7, pedal: false, staccato: true }],
  [['E3', 'G3', 'D5'], 1, [5, 3, 4], undefined, { velocity: 0.63, pedal: false, staccato: true }],
  [['G3', 'C5'], 1, [3, 3], undefined, { velocity: 0.67, pedal: false, staccato: true }],
  [['E3', 'G3', 'E5'], 1, [5, 3, 5], undefined, { velocity: 0.63, pedal: false, staccato: true }],
  // Compás 68
  [['F3', 'F5'], 1, [4, 2], undefined, { velocity: 0.7, pedal: false, staccato: true }],
  [['A3', 'C4'], 1, [5, 3], undefined, { velocity: 0.63, pedal: false, staccato: true, hands: ['left', 'left'] }],
  [['C4', 'C5'], 1, [3, 3], undefined, { velocity: 0.67, pedal: false, staccato: true, hands: ['left', 'right'] }],
  [['A3', 'C4'], 1, [5, 3], undefined, { velocity: 0.63, pedal: false, staccato: true, hands: ['left', 'left'] }],
  // Compás 69
  [['G3', 'D4', 'Bb4'], 1, [5, 2, 2], '🌈 Pre-estrib. 2', { velocity: 0.66, pedal: false, hands: ['left', 'left', 'right'] }],
  [['D4', 'G4', 'D5'], 1, [5, 2, 4], undefined, { velocity: 0.59, pedal: false, hands: ['left', 'left', 'right'] }],
  [['G3', 'D4', 'G5'], 1, [5, 2, 5], undefined, { velocity: 0.63, pedal: false, hands: ['left', 'left', 'right'] }],
  [['D4', 'F5'], 1, [1, 4], undefined, { velocity: 0.59, pedal: false, hands: ['left', 'right'] }],
  // Compás 70
  [['C3', 'G3', 'E5'], 1, [5, 2, 3], undefined, { velocity: 0.68, pedal: false }],
  [['G3', 'C4', 'G5'], 1, [5, 2, 5], undefined, { velocity: 0.61, pedal: false, hands: ['left', 'left', 'right'] }],
  [['C3', 'G3', 'C6'], 1, [5, 2, 1], undefined, { velocity: 0.65, pedal: false }],
  ['G3', 1, 1, undefined, { velocity: 0.61, pedal: false }],
  // Compás 71
  [['A2', 'E3', 'C5'], 1, [5, 2, 3], undefined, { velocity: 0.7, pedal: false }],
  [['E3', 'A3', 'E5'], 1, [5, 2, 5], undefined, { velocity: 0.63, pedal: false, hands: ['left', 'left', 'right'] }],
  [['A2', 'E3', 'A5'], 1, [5, 2, 1], undefined, { velocity: 0.67, pedal: false }],
  [['E3', 'G5'], 1, [1, 4], undefined, { velocity: 0.63, pedal: false }],
  // Compás 72
  [['D3', 'A3', 'F5'], 1, [5, 2, 3], undefined, { velocity: 0.72, pedal: false, hands: ['left', 'left', 'right'] }],
  [['A3', 'D4', 'A5'], 1, [5, 2, 5], undefined, { velocity: 0.65, pedal: false, hands: ['left', 'left', 'right'] }],
  [['D3', 'A3', 'D6'], 1, [5, 2, 1], undefined, { velocity: 0.69, pedal: false, hands: ['left', 'left', 'right'] }],
  ['A3', 1, 1, undefined, { velocity: 0.65, pedal: false, hands: ['left'] }],
  // Compás 73
  [['Bb2', 'F3', 'Bb5'], 1, [5, 2, 3], undefined, { velocity: 0.74, pedal: false }],
  [['F3', 'Bb3', 'A5'], 1, [5, 2, 2], undefined, { velocity: 0.67, pedal: false, hands: ['left', 'left', 'right'] }],
  [['Bb2', 'F3', 'G5'], 1, [5, 2, 1], undefined, { velocity: 0.71, pedal: false }],
  [['F3', 'F5'], 1, [1, 4], undefined, { velocity: 0.67, pedal: false }],
  // Compás 74
  [['F3', 'C4', 'A5'], 1, [5, 2, 5], undefined, { velocity: 0.76, pedal: false, hands: ['left', 'left', 'right'] }],
  [['C4', 'F4', 'F5'], 1, [5, 2, 3], undefined, { velocity: 0.69, pedal: false, hands: ['left', 'left', 'right'] }],
  [['F3', 'C4', 'C5'], 1, [5, 2, 2], undefined, { velocity: 0.73, pedal: false, hands: ['left', 'left', 'right'] }],
  [['C4', 'F5'], 1, [1, 5], undefined, { velocity: 0.69, pedal: false, hands: ['left', 'right'] }],
  // Compás 75
  [['G3', 'D4', 'G5'], 1, [5, 2, 2], undefined, { velocity: 0.78, pedal: false, hands: ['left', 'left', 'right'] }],
  [['D4', 'G4', 'A5'], 1, [5, 2, 3], undefined, { velocity: 0.71, pedal: false, hands: ['left', 'left', 'right'] }],
  [['G3', 'D4', 'Bb5'], 1, [5, 2, 4], undefined, { velocity: 0.75, pedal: false, hands: ['left', 'left', 'right'] }],
  [['D4', 'G5'], 1, [1, 2], undefined, { velocity: 0.71, pedal: false, hands: ['left', 'right'] }],
  // Compás 76
  [['C3', 'G3', 'C6'], 1, [5, 2, 5], undefined, { velocity: 0.8, pedal: false }],
  [['G3', 'C4'], 1, [5, 2], undefined, { velocity: 0.73, pedal: false, hands: ['left', 'left'] }],
  [['C3', 'G3', 'G5'], 1, [5, 2, 3], undefined, { velocity: 0.77, pedal: false }],
  [['G3', 'E5'], 1, [1, 1], undefined, { velocity: 0.73, pedal: false }],
  // Compás 77
  [['F3', 'C5'], 0.5, [2, 5], 'To-', { velocity: 0.84, pedal: false, staccato: true }],
  ['F5', 0.5, 1, 'to-', { velocity: 0.77 }],
  [['A3', 'C4', 'A5'], 1, [5, 3, 3], 'ro!', { velocity: 0.77, pedal: false, staccato: true, hands: ['left', 'left', 'right'] }],
  [['C4', 'G5'], 0.5, [3, 2], 'To-', { velocity: 0.81, pedal: false, staccato: true, hands: ['left', 'right'] }],
  ['F5', 0.5, 1, 'to-', { velocity: 0.77 }],
  [['A3', 'C4', 'C5'], 1, [5, 3, 5], 'ro!', { velocity: 0.77, pedal: false, staccato: true, hands: ['left', 'left', 'right'] }],
  // Compás 78
  [['D3', 'D5'], 0.5, [4, 2], 'To-', { velocity: 0.84, pedal: false, staccato: true }],
  ['F5', 0.5, 4, 'to-', { velocity: 0.77 }],
  [['F3', 'A3', 'A5'], 1, [5, 3, 5], 'ro!', { velocity: 0.77, pedal: false, staccato: true, hands: ['left', 'left', 'right'] }],
  [['A3', 'G5'], 1, [3, 4], '¡ven', { velocity: 0.81, pedal: false, staccato: true, hands: ['left', 'right'] }],
  [['F3', 'A3', 'E5'], 1, [5, 3, 2], 'ya!', { velocity: 0.77, pedal: false, staccato: true, hands: ['left', 'left', 'right'] }],
  // Compás 79
  [['Bb2', 'D5'], 1, [4, 1], 'En', { velocity: 0.84, pedal: false, staccato: true }],
  [['D3', 'F3', 'F5'], 1, [5, 3, 3], 'el', { velocity: 0.77, pedal: false, staccato: true }],
  [['F3', 'C5'], 1, [3, 2], 'bos-', { velocity: 0.81, pedal: false, staccato: true }],
  [['D3', 'F3', 'A5'], 1, [5, 3, 5], 'que', { velocity: 0.77, pedal: false, staccato: true }],
  // Compás 80
  [['C3', 'G5'], 1, [3, 4], 'siem-', { velocity: 0.84, pedal: false, staccato: true }],
  [['E3', 'G3', 'F5'], 1, [5, 3, 3], 'pre es-', { velocity: 0.77, pedal: false, staccato: true }],
  [['G3', 'E5'], 1, [3, 2], 'tás', { velocity: 0.81, pedal: false, staccato: true }],
  [['E3', 'G3'], 1, [5, 3], undefined, { velocity: 0.77, pedal: false, staccato: true }],
  // Compás 81
  [['F3', 'C5'], 0.5, [4, 3], 'To-', { velocity: 0.84, pedal: false, staccato: true }],
  ['F5', 0.5, 4, 'to-', { velocity: 0.77 }],
  [['A3', 'C4', 'A5'], 1, [5, 3, 5], 'ro!', { velocity: 0.77, pedal: false, staccato: true, hands: ['left', 'left', 'right'] }],
  [['C4', 'Bb5'], 0.5, [3, 2], 'To-', { velocity: 0.81, pedal: false, staccato: true, hands: ['left', 'right'] }],
  ['A5', 0.5, 1, 'to-', { velocity: 0.77 }],
  [['A3', 'C4', 'G5'], 1, [5, 3, 4], 'ro!', { velocity: 0.77, pedal: false, staccato: true, hands: ['left', 'left', 'right'] }],
  // Compás 82
  [['D3', 'F5'], 1, [4, 3], 'ba-', { velocity: 0.84, pedal: false, staccato: true }],
  [['F3', 'A3', 'D5'], 1, [5, 3, 1], 'jo', { velocity: 0.77, pedal: false, staccato: true, hands: ['left', 'left', 'right'] }],
  [['A3', 'F5'], 1, [3, 3], 'la', { velocity: 0.81, pedal: false, staccato: true, hands: ['left', 'right'] }],
  [['F3', 'A3', 'G5'], 1, [5, 3, 4], 'llu-', { velocity: 0.77, pedal: false, staccato: true, hands: ['left', 'left', 'right'] }],
  // Compás 83
  [['C3', 'A5'], 1, [4, 5], 'via', { velocity: 0.84, pedal: false, staccato: true }],
  [['E3', 'G3', 'G5'], 1, [5, 3, 4], 'jun-', { velocity: 0.77, pedal: false, staccato: true }],
  [['G3', 'E5'], 1, [3, 2], 'tos', { velocity: 0.81, pedal: false, staccato: true }],
  [['E3', 'G3'], 1, [5, 3], undefined, { velocity: 0.77, pedal: false, staccato: true }],
  // Compás 84
  [['F3', 'F5'], 1, [4, 3], '¡To-to-ro!', { velocity: 0.84, pedal: false, staccato: true }],
  [['A3', 'C4'], 1, [5, 3], undefined, { velocity: 0.77, pedal: false, staccato: true, hands: ['left', 'left'] }],
  ['C4', 1, 3, undefined, { velocity: 0.81, pedal: false, staccato: true, hands: ['left'] }],
  [['A3', 'C4'], 1, [5, 3], undefined, { velocity: 0.77, pedal: false, staccato: true, hands: ['left', 'left'] }],
  // Compás 85 (Outro)
  [['F3', 'C5'], 0.5, [4, 3], 'To-', { velocity: 0.82, pedal: false, staccato: true }],
  ['F5', 0.5, 4, 'to-', { velocity: 0.75 }],
  [['A3', 'C4', 'A5'], 1, [5, 3, 5], 'ro!', { velocity: 0.75, pedal: false, staccato: true, hands: ['left', 'left', 'right'] }],
  [['C4', 'G5'], 0.5, [3, 4], undefined, { velocity: 0.79, pedal: false, staccato: true, hands: ['left', 'right'] }],
  ['F5', 0.5, 3, undefined, { velocity: 0.75 }],
  [['A3', 'C4', 'C5'], 1, [5, 3, 2], undefined, { velocity: 0.75, pedal: false, staccato: true, hands: ['left', 'left', 'right'] }],
  // Compás 86 (Outro)
  [['Bb2', 'D5'], 1, [4, 3], undefined, { velocity: 0.82, pedal: false, staccato: true }],
  [['D3', 'F3', 'F5'], 1, [5, 3, 5], undefined, { velocity: 0.75, pedal: false, staccato: true }],
  [['F3', 'Bb5'], 1, [3, 1], undefined, { velocity: 0.79, pedal: false, staccato: true }],
  [['D3', 'F3', 'D6'], 1, [5, 3, 3], undefined, { velocity: 0.75, pedal: false, staccato: true }],
  // Compás 87 (Outro)
  [['C3', 'C6'], 1, [3, 2], undefined, { velocity: 0.82, pedal: false, staccato: true }],
  [['E3', 'G3', 'A5'], 1, [5, 3, 1], undefined, { velocity: 0.75, pedal: false, staccato: true }],
  [['G3', 'G5'], 1, [3, 4], undefined, { velocity: 0.79, pedal: false, staccato: true }],
  [['E3', 'G3', 'E5'], 1, [5, 3, 2], undefined, { velocity: 0.75, pedal: false, staccato: true }],
  // Compás 88 (Outro)
  [['F3', 'F5'], 1, [4, 3], undefined, { velocity: 0.82, pedal: false, staccato: true }],
  [['A3', 'C4', 'A5'], 1, [5, 3, 5], undefined, { velocity: 0.75, pedal: false, staccato: true, hands: ['left', 'left', 'right'] }],
  [['C4', 'C6'], 1, [3, 1], undefined, { velocity: 0.79, pedal: false, staccato: true, hands: ['left', 'right'] }],
  [['A3', 'C4'], 1, [5, 3], undefined, { velocity: 0.75, pedal: false, staccato: true, hands: ['left', 'left'] }],
  // Compás 89 (Outro)
  [['Bb2', 'D6'], 1, [4, 3], undefined, { velocity: 0.82, pedal: false, staccato: true }],
  [['D3', 'F3', 'Bb5'], 1, [5, 3, 1], undefined, { velocity: 0.75, pedal: false, staccato: true }],
  [['F3', 'F5'], 1, [3, 5], undefined, { velocity: 0.79, pedal: false, staccato: true }],
  [['D3', 'F3'], 1, [5, 3], undefined, { velocity: 0.75, pedal: false, staccato: true }],
  // Compás 90 (Outro)
  [['C3', 'C6'], 1, [3, 3], undefined, { velocity: 0.82, pedal: false, staccato: true }],
  [['E3', 'G3', 'G5'], 1, [5, 3, 2], undefined, { velocity: 0.75, pedal: false, staccato: true }],
  [['G3', 'E5'], 1, [3, 1], undefined, { velocity: 0.79, pedal: false, staccato: true }],
  [['E3', 'G3'], 1, [5, 3], undefined, { velocity: 0.75, pedal: false, staccato: true }],
  // Compás 91 (Outro)
  [['F3', 'F5'], 1, [4, 3], undefined, { velocity: 0.82, pedal: false, staccato: true }],
  [['A3', 'C4', 'C5'], 1, [5, 3, 2], undefined, { velocity: 0.75, pedal: false, staccato: true, hands: ['left', 'left', 'right'] }],
  [['C4', 'F5'], 1, [3, 5], undefined, { velocity: 0.79, pedal: false, staccato: true, hands: ['left', 'right'] }],
  [['A3', 'C4', 'A5'], 1, [5, 3, 1], undefined, { velocity: 0.75, pedal: false, staccato: true, hands: ['left', 'left', 'right'] }],
  // Compás 92 (Outro)
  [['F3', 'C4', 'F6'], 4, [5, 2, 5], '¡🌳!', { velocity: 0.82, pedal: true, hands: ['left', 'left', 'right'] }],
];

export const TOTORO_TEMA_HARD_ITEMS: SongStepInput[] = [
  // Compás 1 (Intro)
  [['F2', 'F3', 'A4', 'C5'], 0.5, [5, 1, 1, 2], '🌳 Intro', { velocity: 0.8, pedal: false, staccato: true }],
  ['F5', 0.5, 5, undefined, { velocity: 0.73 }],
  [['C3', 'F3', 'A3', 'A5'], 1, [5, 2, 1, 1], undefined, { velocity: 0.73, pedal: false, staccato: true, hands: ['left', 'left', 'left', 'right'] }],
  [['C3', 'F5'], 0.5, [5, 5], undefined, { velocity: 0.77, pedal: false, staccato: true }],
  ['G5', 0.5, 2, undefined, { velocity: 0.73 }],
  [['C3', 'F3', 'A3', 'A5'], 1, [5, 2, 1, 3], undefined, { velocity: 0.73, pedal: false, staccato: true, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 2 (Intro)
  [['D2', 'D3', 'F5'], 1, [5, 1, 1], undefined, { velocity: 0.8, pedal: false, staccato: true }],
  [['D3', 'F3', 'A3', 'D5'], 1, [5, 3, 1, 5], undefined, { velocity: 0.73, pedal: false, staccato: true, hands: ['left', 'left', 'left', 'right'] }],
  [['A2', 'A3', 'A5'], 1, [5, 1, 1], undefined, { velocity: 0.77, pedal: false, staccato: true, hands: ['left', 'left', 'right'] }],
  [['D3', 'F3', 'A3', 'F5'], 1, [5, 3, 1, 5], undefined, { velocity: 0.73, pedal: false, staccato: true, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 3 (Intro)
  [['G2', 'G3', 'G5'], 0.5, [5, 1, 2], undefined, { velocity: 0.8, pedal: false, staccato: true }],
  ['Bb5', 0.5, 4, undefined, { velocity: 0.73 }],
  [['D3', 'G3', 'Bb3', 'D6'], 1, [5, 2, 1, 5], undefined, { velocity: 0.73, pedal: false, staccato: true, hands: ['left', 'left', 'left', 'right'] }],
  [['D3', 'Bb5'], 1, [5, 3], undefined, { velocity: 0.77, pedal: false, staccato: true }],
  [['D3', 'G3', 'Bb3', 'G5'], 1, [5, 2, 1, 1], undefined, { velocity: 0.73, pedal: false, staccato: true, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 4 (Intro)
  [['C2', 'C3', 'C6'], 1, [5, 1, 5], undefined, { velocity: 0.8, pedal: false, staccato: true }],
  [['C3', 'E3', 'G3', 'G5'], 1, [5, 3, 1, 1], undefined, { velocity: 0.73, pedal: false, staccato: true }],
  [['G2', 'G3', 'E5'], 1, [5, 1, 5], undefined, { velocity: 0.77, pedal: false, staccato: true }],
  [['C3', 'E3', 'G3', 'C5'], 1, [5, 3, 1, 3], undefined, { velocity: 0.73, pedal: false, staccato: true }],
  // Compás 5 (Intro)
  [['F2', 'F3', 'A4', 'F5'], 0.5, [5, 1, 1, 5], undefined, { velocity: 0.8, pedal: false, staccato: true }],
  ['G5', 0.5, 2, undefined, { velocity: 0.73 }],
  [['C3', 'F3', 'A3', 'A5'], 1, [5, 2, 1, 3], undefined, { velocity: 0.73, pedal: false, staccato: true, hands: ['left', 'left', 'left', 'right'] }],
  [['C3', 'G5'], 0.5, [5, 2], undefined, { velocity: 0.77, pedal: false, staccato: true }],
  ['F5', 0.5, 1, undefined, { velocity: 0.73 }],
  [['C3', 'F3', 'A3', 'C5'], 1, [5, 2, 1, 5], undefined, { velocity: 0.73, pedal: false, staccato: true, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 6 (Intro)
  [['Bb1', 'Bb2', 'D5'], 1, [5, 1, 2], undefined, { velocity: 0.8, pedal: false, staccato: true }],
  [['D3', 'F3', 'Bb3', 'F5'], 1, [5, 3, 1, 4], undefined, { velocity: 0.73, pedal: false, staccato: true, hands: ['left', 'left', 'left', 'right'] }],
  [['F2', 'F3', 'Bb5'], 1, [5, 1, 5], undefined, { velocity: 0.77, pedal: false, staccato: true }],
  [['D3', 'F3', 'Bb3', 'F5'], 1, [5, 3, 1, 1], undefined, { velocity: 0.73, pedal: false, staccato: true, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 7 (Intro)
  [['C2', 'C3', 'G5'], 1, [5, 1, 2], undefined, { velocity: 0.8, pedal: false, staccato: true }],
  [['C3', 'E3', 'G3', 'A5'], 1, [5, 3, 1, 3], undefined, { velocity: 0.73, pedal: false, staccato: true }],
  [['G2', 'G3', 'G5'], 1, [5, 1, 2], undefined, { velocity: 0.77, pedal: false, staccato: true }],
  [['C3', 'E3', 'G3', 'E5'], 1, [5, 3, 1, 1], undefined, { velocity: 0.73, pedal: false, staccato: true }],
  // Compás 8 (Intro)
  [['F2', 'F3', 'A4', 'F5'], 1, [5, 1, 1, 5], undefined, { velocity: 0.8, pedal: false, staccato: true }],
  [['C3', 'F3', 'A3'], 1, [5, 2, 1], undefined, { velocity: 0.73, pedal: false, staccato: true, hands: ['left', 'left', 'left'] }],
  [['C3', 'C5'], 1, [5, 3], undefined, { velocity: 0.77, pedal: false, staccato: true }],
  [['C3', 'F3', 'A3', 'F5'], 1, [5, 2, 1, 4], undefined, { velocity: 0.73, pedal: false, staccato: true, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 9
  [['F2', 'F3', 'A4'], 0.5, [5, 1, 1], '🍃 Estrofa 1', { velocity: 0.78, pedal: false, staccato: true }],
  ['A4', 0.5, 1, undefined, { velocity: 0.71 }],
  [['C3', 'F3', 'A3', 'C5'], 1, [5, 2, 1, 3], undefined, { velocity: 0.71, pedal: false, staccato: true, hands: ['left', 'left', 'left', 'right'] }],
  [['C3', 'A4'], 1, [5, 1], undefined, { velocity: 0.75, pedal: false, staccato: true }],
  [['C3', 'F3', 'A3', 'F4'], 1, [5, 2, 1, 5], undefined, { velocity: 0.71, pedal: false, staccato: true, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 10
  [['D2', 'D3', 'D5'], 0.5, [5, 1, 1], undefined, { velocity: 0.78, pedal: false, staccato: true }],
  ['D5', 0.5, 1, undefined, { velocity: 0.71 }],
  [['D3', 'F3', 'A3', 'F5'], 1, [5, 3, 1, 3], undefined, { velocity: 0.71, pedal: false, staccato: true, hands: ['left', 'left', 'left', 'right'] }],
  [['A2', 'A3', 'D5'], 1, [5, 1, 1], undefined, { velocity: 0.75, pedal: false, staccato: true, hands: ['left', 'left', 'right'] }],
  [['D3', 'F3', 'A3', 'A4'], 1, [5, 3, 1, 5], undefined, { velocity: 0.71, pedal: false, staccato: true, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 11
  [['Bb1', 'Bb2', 'Bb4'], 1, [5, 1, 2], undefined, { velocity: 0.78, pedal: false, staccato: true }],
  [['D3', 'F3', 'Bb3', 'D5'], 1, [5, 3, 1, 4], undefined, { velocity: 0.71, pedal: false, staccato: true, hands: ['left', 'left', 'left', 'right'] }],
  [['F2', 'F3', 'F5'], 1, [5, 1, 5], undefined, { velocity: 0.75, pedal: false, staccato: true }],
  [['D3', 'F3', 'Bb3', 'D5'], 1, [5, 3, 1, 3], undefined, { velocity: 0.71, pedal: false, staccato: true, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 12
  [['C2', 'C3', 'E5'], 1, [5, 1, 4], undefined, { velocity: 0.78, pedal: false, staccato: true }],
  [['C3', 'E3', 'G3', 'D5'], 1, [5, 3, 1, 3], undefined, { velocity: 0.71, pedal: false, staccato: true }],
  [['G2', 'G3', 'C5'], 1, [5, 1, 2], undefined, { velocity: 0.75, pedal: false, staccato: true }],
  [['C3', 'E3', 'G3'], 1, [5, 3, 1], undefined, { velocity: 0.71, pedal: false, staccato: true }],
  // Compás 13
  [['F2', 'F3', 'C5'], 0.5, [5, 1, 3], undefined, { velocity: 0.78, pedal: false, staccato: true }],
  ['A4', 0.5, 1, undefined, { velocity: 0.71 }],
  [['C3', 'F3', 'A3', 'F4'], 1, [5, 2, 1, 5], undefined, { velocity: 0.71, pedal: false, staccato: true, hands: ['left', 'left', 'left', 'right'] }],
  [['C3', 'G4'], 1, [5, 2], undefined, { velocity: 0.75, pedal: false, staccato: true }],
  [['C3', 'F3', 'A3', 'A4'], 1, [5, 2, 1, 3], undefined, { velocity: 0.71, pedal: false, staccato: true, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 14
  [['A1', 'A2', 'C5'], 1, [5, 1, 5], undefined, { velocity: 0.78, pedal: false, staccato: true }],
  [['C3', 'E3', 'A3', 'E5'], 1, [5, 3, 1, 1], undefined, { velocity: 0.71, pedal: false, staccato: true, hands: ['left', 'left', 'left', 'right'] }],
  [['E2', 'E3', 'A5'], 1, [5, 1, 5], undefined, { velocity: 0.75, pedal: false, staccato: true }],
  [['C3', 'E3', 'A3', 'E5'], 1, [5, 3, 1, 1], undefined, { velocity: 0.71, pedal: false, staccato: true, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 15
  [['G2', 'G3', 'D5'], 1, [5, 1, 4], undefined, { velocity: 0.78, pedal: false, staccato: true }],
  [['D3', 'G3', 'Bb3', 'Bb4'], 1, [5, 2, 1, 2], undefined, { velocity: 0.71, pedal: false, staccato: true, hands: ['left', 'left', 'left', 'right'] }],
  [['D3', 'D5'], 1, [5, 4], undefined, { velocity: 0.75, pedal: false, staccato: true }],
  [['D3', 'G3', 'Bb3', 'G5'], 1, [5, 2, 1, 5], undefined, { velocity: 0.71, pedal: false, staccato: true, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 16
  [['C2', 'C3', 'E5'], 1, [5, 1, 3], undefined, { velocity: 0.78, pedal: false, staccato: true }],
  [['C3', 'E3', 'G3'], 1, [5, 3, 1], undefined, { velocity: 0.71, pedal: false, staccato: true }],
  [['G2', 'G3', 'C5'], 1, [5, 1, 3], undefined, { velocity: 0.75, pedal: false, staccato: true }],
  [['C3', 'E3', 'G3'], 1, [5, 3, 1], undefined, { velocity: 0.71, pedal: false, staccato: true }],
  // Compás 17
  [['F2', 'F3', 'A4'], 0.5, [5, 1, 2], undefined, { velocity: 0.78, pedal: false, staccato: true }],
  ['C5', 0.5, 4, undefined, { velocity: 0.71 }],
  [['C3', 'F3', 'A3', 'F5'], 1, [5, 2, 1, 5], undefined, { velocity: 0.71, pedal: false, staccato: true, hands: ['left', 'left', 'left', 'right'] }],
  [['C3', 'C5'], 1, [5, 1], undefined, { velocity: 0.75, pedal: false, staccato: true }],
  [['C3', 'F3', 'A3', 'A4'], 1, [5, 2, 1, 5], undefined, { velocity: 0.71, pedal: false, staccato: true, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 18
  [['D2', 'D3', 'F5'], 0.5, [5, 1, 1], undefined, { velocity: 0.78, pedal: false, staccato: true }],
  ['D5', 0.5, 5, undefined, { velocity: 0.71 }],
  [['D3', 'F3', 'A3', 'A4'], 1, [5, 3, 1, 1], undefined, { velocity: 0.71, pedal: false, staccato: true, hands: ['left', 'left', 'left', 'right'] }],
  [['A2', 'A3', 'D5'], 1, [5, 1, 5], undefined, { velocity: 0.75, pedal: false, staccato: true, hands: ['left', 'left', 'right'] }],
  [['D3', 'F3', 'A3', 'F5'], 1, [5, 3, 1, 1], undefined, { velocity: 0.71, pedal: false, staccato: true, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 19
  [['Bb1', 'Bb2', 'G5'], 1, [5, 1, 2], undefined, { velocity: 0.78, pedal: false, staccato: true }],
  [['D3', 'F3', 'Bb3', 'F5'], 1, [5, 3, 1, 1], undefined, { velocity: 0.71, pedal: false, staccato: true, hands: ['left', 'left', 'left', 'right'] }],
  [['F2', 'F3', 'D5'], 1, [5, 1, 5], undefined, { velocity: 0.75, pedal: false, staccato: true }],
  [['D3', 'F3', 'Bb3', 'Bb4'], 1, [5, 3, 1, 3], undefined, { velocity: 0.71, pedal: false, staccato: true, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 20
  [['C2', 'C3', 'C5'], 1, [5, 1, 4], undefined, { velocity: 0.78, pedal: false, staccato: true }],
  [['C3', 'E3', 'G3', 'E5'], 1, [5, 3, 1, 5], undefined, { velocity: 0.71, pedal: false, staccato: true }],
  [['G2', 'G3', 'G5'], 1, [5, 1, 1], undefined, { velocity: 0.75, pedal: false, staccato: true }],
  [['C3', 'E3', 'G3'], 1, [5, 3, 1], undefined, { velocity: 0.71, pedal: false, staccato: true }],
  // Compás 21
  [['F2', 'F3', 'A5'], 0.5, [5, 1, 3], undefined, { velocity: 0.78, pedal: false, staccato: true }],
  ['G5', 0.5, 2, undefined, { velocity: 0.71 }],
  [['C3', 'F3', 'A3', 'F5'], 1, [5, 2, 1, 1], undefined, { velocity: 0.71, pedal: false, staccato: true, hands: ['left', 'left', 'left', 'right'] }],
  [['C3', 'C5'], 1, [5, 5], undefined, { velocity: 0.75, pedal: false, staccato: true }],
  [['C3', 'F3', 'A3', 'F5'], 1, [5, 2, 1, 1], undefined, { velocity: 0.71, pedal: false, staccato: true, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 22
  [['G2', 'G3', 'G5'], 1, [5, 1, 2], undefined, { velocity: 0.78, pedal: false, staccato: true }],
  [['D3', 'G3', 'Bb3', 'F5'], 1, [5, 2, 1, 1], undefined, { velocity: 0.71, pedal: false, staccato: true, hands: ['left', 'left', 'left', 'right'] }],
  [['D3', 'D5'], 1, [5, 5], undefined, { velocity: 0.75, pedal: false, staccato: true }],
  [['D3', 'G3', 'Bb3', 'G5'], 1, [5, 2, 1, 1], undefined, { velocity: 0.71, pedal: false, staccato: true, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 23
  [['C2', 'C3', 'E5'], 1, [5, 1, 5], undefined, { velocity: 0.78, pedal: false, staccato: true }],
  [['C3', 'E3', 'G3', 'D5'], 1, [5, 3, 1, 4], undefined, { velocity: 0.71, pedal: false, staccato: true }],
  [['G2', 'G3', 'C5'], 1, [5, 1, 3], undefined, { velocity: 0.75, pedal: false, staccato: true }],
  [['C3', 'E3', 'G3', 'E5'], 1, [5, 3, 1, 5], undefined, { velocity: 0.71, pedal: false, staccato: true }],
  // Compás 24
  [['F2', 'F3', 'F5'], 1, [5, 1, 2], undefined, { velocity: 0.78, pedal: false, staccato: true }],
  [['C3', 'F3', 'A3'], 1, [5, 2, 1], undefined, { velocity: 0.71, pedal: false, staccato: true, hands: ['left', 'left', 'left'] }],
  [['C3', 'C5'], 1, [5, 3], undefined, { velocity: 0.75, pedal: false, staccato: true }],
  [['C3', 'F3', 'A3'], 1, [5, 2, 1], undefined, { velocity: 0.71, pedal: false, staccato: true, hands: ['left', 'left', 'left'] }],
  // Compás 25
  [['G2', 'G3', 'G4', 'Bb4'], 1, [5, 1, 1, 2], '☔ Pre-estrib.', { velocity: 0.74, pedal: false, staccato: true }],
  [['D3', 'G3', 'Bb3', 'D5'], 1, [5, 2, 1, 4], undefined, { velocity: 0.67, pedal: false, staccato: true, hands: ['left', 'left', 'left', 'right'] }],
  [['D3', 'G5'], 1, [5, 5], undefined, { velocity: 0.71, pedal: false, staccato: true }],
  [['D3', 'G3', 'Bb3', 'F5'], 1, [5, 2, 1, 4], undefined, { velocity: 0.67, pedal: false, staccato: true, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 26
  [['C2', 'C3', 'C5', 'E5'], 1, [5, 1, 1, 2], undefined, { velocity: 0.76, pedal: false, staccato: true }],
  [['C3', 'E3', 'G3', 'G5'], 1, [5, 3, 1, 4], undefined, { velocity: 0.69, pedal: false, staccato: true }],
  [['G2', 'G3', 'C6'], 1, [5, 1, 5], undefined, { velocity: 0.73, pedal: false, staccato: true }],
  [['C3', 'E3', 'G3'], 1, [5, 3, 1], undefined, { velocity: 0.69, pedal: false, staccato: true }],
  // Compás 27
  [['A1', 'A2', 'A4', 'C5'], 1, [5, 1, 1, 2], undefined, { velocity: 0.78, pedal: false, staccato: true }],
  [['C3', 'E3', 'A3', 'E5'], 1, [5, 3, 1, 4], undefined, { velocity: 0.71, pedal: false, staccato: true, hands: ['left', 'left', 'left', 'right'] }],
  [['E2', 'E3', 'A5'], 1, [5, 1, 5], undefined, { velocity: 0.75, pedal: false, staccato: true }],
  [['C3', 'E3', 'A3', 'G5'], 1, [5, 3, 1, 4], undefined, { velocity: 0.71, pedal: false, staccato: true, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 28
  [['D2', 'D3', 'D5', 'F5'], 1, [5, 1, 1, 2], undefined, { velocity: 0.8, pedal: false, staccato: true }],
  [['D3', 'F3', 'A3', 'A5'], 1, [5, 3, 1, 4], undefined, { velocity: 0.73, pedal: false, staccato: true, hands: ['left', 'left', 'left', 'right'] }],
  [['A2', 'A3', 'D6'], 1, [5, 1, 5], undefined, { velocity: 0.77, pedal: false, staccato: true, hands: ['left', 'left', 'right'] }],
  [['D3', 'F3', 'A3'], 1, [5, 3, 1], undefined, { velocity: 0.73, pedal: false, staccato: true, hands: ['left', 'left', 'left'] }],
  // Compás 29
  [['Bb1', 'Bb2', 'D5', 'Bb5'], 1, [5, 1, 1, 5], undefined, { velocity: 0.82, pedal: false, staccato: true }],
  [['D3', 'F3', 'Bb3', 'A5'], 1, [5, 3, 1, 4], undefined, { velocity: 0.75, pedal: false, staccato: true, hands: ['left', 'left', 'left', 'right'] }],
  [['F2', 'F3', 'G5'], 1, [5, 1, 3], undefined, { velocity: 0.79, pedal: false, staccato: true }],
  [['D3', 'F3', 'Bb3', 'F5'], 1, [5, 3, 1, 2], undefined, { velocity: 0.75, pedal: false, staccato: true, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 30
  [['F2', 'F3', 'F5', 'A5'], 1, [5, 1, 1, 2], undefined, { velocity: 0.84, pedal: false, staccato: true }],
  [['C3', 'F3', 'A3', 'F5'], 1, [5, 2, 1, 1], undefined, { velocity: 0.77, pedal: false, staccato: true, hands: ['left', 'left', 'left', 'right'] }],
  [['C3', 'C5'], 1, [5, 5], undefined, { velocity: 0.81, pedal: false, staccato: true }],
  [['C3', 'F3', 'A3', 'F5'], 1, [5, 2, 1, 1], undefined, { velocity: 0.77, pedal: false, staccato: true, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 31
  [['G2', 'G3', 'Bb4', 'G5'], 1, [5, 1, 1, 5], undefined, { velocity: 0.86, pedal: false, staccato: true }],
  [['D3', 'G3', 'Bb3', 'A5'], 1, [5, 2, 1, 2], undefined, { velocity: 0.79, pedal: false, staccato: true, hands: ['left', 'left', 'left', 'right'] }],
  [['D3', 'Bb5'], 1, [5, 3], undefined, { velocity: 0.83, pedal: false, staccato: true }],
  [['D3', 'G3', 'Bb3', 'G5'], 1, [5, 2, 1, 1], undefined, { velocity: 0.79, pedal: false, staccato: true, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 32
  [['C2', 'C3', 'E5', 'C6'], 1, [5, 1, 1, 5], undefined, { velocity: 0.88, pedal: false, staccato: true }],
  [['C3', 'E3', 'G3'], 1, [5, 3, 1], undefined, { velocity: 0.81, pedal: false, staccato: true }],
  [['G2', 'G3', 'G5'], 1, [5, 1, 3], undefined, { velocity: 0.85, pedal: false, staccato: true }],
  [['C3', 'E3', 'G3', 'E5'], 1, [5, 3, 1, 1], undefined, { velocity: 0.81, pedal: false, staccato: true }],
  // Compás 33
  [['F2', 'F3', 'A4', 'C5'], 0.5, [5, 1, 1, 2], 'To-', { velocity: 0.9, pedal: false, staccato: true }],
  ['F5', 0.5, 5, 'to-', { velocity: 0.83 }],
  [['C3', 'F3', 'A3', 'A5'], 1, [5, 2, 1, 1], 'ro!', { velocity: 0.83, pedal: false, staccato: true, hands: ['left', 'left', 'left', 'right'] }],
  [['C3', 'G5'], 0.5, [5, 4], 'To-', { velocity: 0.87, pedal: false, staccato: true }],
  ['F5', 0.5, 3, 'to-', { velocity: 0.83 }],
  [['C3', 'F3', 'A3', 'C5'], 1, [5, 2, 1, 2], 'ro!', { velocity: 0.83, pedal: false, staccato: true, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 34
  [['D2', 'D3', 'F4', 'D5'], 0.5, [5, 1, 1, 5], 'To-', { velocity: 0.9, pedal: false, staccato: true }],
  ['F5', 0.5, 1, 'to-', { velocity: 0.83 }],
  [['D3', 'F3', 'A3', 'A5'], 1, [5, 3, 1, 3], 'ro!', { velocity: 0.83, pedal: false, staccato: true, hands: ['left', 'left', 'left', 'right'] }],
  [['A2', 'A3', 'G5'], 1, [5, 1, 2], '¡ven', { velocity: 0.87, pedal: false, staccato: true, hands: ['left', 'left', 'right'] }],
  [['D3', 'F3', 'A3', 'E5'], 1, [5, 3, 1, 1], 'ya!', { velocity: 0.83, pedal: false, staccato: true, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 35
  [['Bb1', 'Bb2', 'Bb4', 'D5'], 1, [5, 1, 1, 2], 'En', { velocity: 0.9, pedal: false, staccato: true }],
  [['D3', 'F3', 'Bb3', 'F5'], 1, [5, 3, 1, 4], 'el', { velocity: 0.83, pedal: false, staccato: true, hands: ['left', 'left', 'left', 'right'] }],
  [['F2', 'F3', 'C5'], 1, [5, 1, 1], 'bos-', { velocity: 0.87, pedal: false, staccato: true }],
  [['D3', 'F3', 'Bb3', 'A5'], 1, [5, 3, 1, 5], 'que', { velocity: 0.83, pedal: false, staccato: true, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 36
  [['C2', 'C3', 'E5', 'G5'], 1, [5, 1, 1, 2], 'siem-', { velocity: 0.9, pedal: false, staccato: true }],
  [['C3', 'E3', 'G3', 'F5'], 1, [5, 3, 1, 1], 'pre es-', { velocity: 0.83, pedal: false, staccato: true }],
  [['G2', 'G3', 'E5'], 1, [5, 1, 4], 'tás', { velocity: 0.87, pedal: false, staccato: true }],
  [['C3', 'E3', 'G3'], 1, [5, 3, 1], undefined, { velocity: 0.83, pedal: false, staccato: true }],
  // Compás 37
  [['F2', 'F3', 'A4', 'C5'], 0.5, [5, 1, 1, 2], 'To-', { velocity: 0.9, pedal: false, staccato: true }],
  ['F5', 0.5, 5, 'to-', { velocity: 0.83 }],
  [['C3', 'F3', 'A3', 'A5'], 1, [5, 2, 1, 1], 'ro!', { velocity: 0.83, pedal: false, staccato: true, hands: ['left', 'left', 'left', 'right'] }],
  [['C3', 'Bb5'], 0.5, [5, 2], 'To-', { velocity: 0.87, pedal: false, staccato: true }],
  ['A5', 0.5, 1, 'to-', { velocity: 0.83 }],
  [['C3', 'F3', 'A3', 'G5'], 1, [5, 2, 1, 4], 'ro!', { velocity: 0.83, pedal: false, staccato: true, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 38
  [['D2', 'D3', 'D5', 'F5'], 1, [5, 1, 1, 2], 'ba-', { velocity: 0.9, pedal: false, staccato: true }],
  [['D3', 'F3', 'A3', 'D5'], 1, [5, 3, 1, 1], 'jo', { velocity: 0.83, pedal: false, staccato: true, hands: ['left', 'left', 'left', 'right'] }],
  [['A2', 'A3', 'F5'], 1, [5, 1, 3], 'la', { velocity: 0.87, pedal: false, staccato: true, hands: ['left', 'left', 'right'] }],
  [['D3', 'F3', 'A3', 'G5'], 1, [5, 3, 1, 4], 'llu-', { velocity: 0.83, pedal: false, staccato: true, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 39
  [['C2', 'C3', 'C5', 'A5'], 1, [5, 1, 1, 5], 'via', { velocity: 0.9, pedal: false, staccato: true }],
  [['C3', 'E3', 'G3', 'G5'], 1, [5, 3, 1, 4], 'jun-', { velocity: 0.83, pedal: false, staccato: true }],
  [['G2', 'G3', 'E5'], 1, [5, 1, 2], 'tos', { velocity: 0.87, pedal: false, staccato: true }],
  [['C3', 'E3', 'G3'], 1, [5, 3, 1], undefined, { velocity: 0.83, pedal: false, staccato: true }],
  // Compás 40
  [['F2', 'F3', 'A4', 'F5'], 1, [5, 1, 1, 5], '¡To-to-ro!', { velocity: 0.9, pedal: false, staccato: true }],
  [['C3', 'F3', 'A3'], 1, [5, 2, 1], undefined, { velocity: 0.83, pedal: false, staccato: true, hands: ['left', 'left', 'left'] }],
  ['C3', 1, 5, undefined, { velocity: 0.87, pedal: false, staccato: true }],
  [['C3', 'F3', 'A3'], 1, [5, 2, 1], undefined, { velocity: 0.83, pedal: false, staccato: true, hands: ['left', 'left', 'left'] }],
  // Compás 41
  [['F2', 'F3', 'A4', 'C5'], 0.5, [5, 1, 1, 2], undefined, { velocity: 0.9, pedal: false, staccato: true }],
  ['F5', 0.5, 5, undefined, { velocity: 0.83 }],
  [['C3', 'F3', 'A3', 'A5'], 1, [5, 2, 1, 1], undefined, { velocity: 0.83, pedal: false, staccato: true, hands: ['left', 'left', 'left', 'right'] }],
  [['C3', 'C6'], 0.5, [5, 3], undefined, { velocity: 0.87, pedal: false, staccato: true }],
  ['Bb5', 0.5, 2, undefined, { velocity: 0.83 }],
  [['C3', 'F3', 'A3', 'A5'], 1, [5, 2, 1, 1], undefined, { velocity: 0.83, pedal: false, staccato: true, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 42
  [['D2', 'D3', 'D5', 'F5'], 0.5, [5, 1, 1, 2], undefined, { velocity: 0.9, pedal: false, staccato: true }],
  ['A5', 0.5, 4, undefined, { velocity: 0.83 }],
  [['D3', 'F3', 'A3', 'D6'], 1, [5, 3, 1, 5], undefined, { velocity: 0.83, pedal: false, staccato: true, hands: ['left', 'left', 'left', 'right'] }],
  [['A2', 'A3', 'C6'], 1, [5, 1, 4], undefined, { velocity: 0.87, pedal: false, staccato: true, hands: ['left', 'left', 'right'] }],
  [['D3', 'F3', 'A3', 'A5'], 1, [5, 3, 1, 2], undefined, { velocity: 0.83, pedal: false, staccato: true, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 43
  [['Bb1', 'Bb2', 'D5', 'Bb5'], 1, [5, 1, 1, 5], undefined, { velocity: 0.9, pedal: false, staccato: true }],
  [['D3', 'F3', 'Bb3', 'A5'], 1, [5, 3, 1, 4], undefined, { velocity: 0.83, pedal: false, staccato: true, hands: ['left', 'left', 'left', 'right'] }],
  [['F2', 'F3', 'G5'], 1, [5, 1, 3], undefined, { velocity: 0.87, pedal: false, staccato: true }],
  [['D3', 'F3', 'Bb3', 'F5'], 1, [5, 3, 1, 2], undefined, { velocity: 0.83, pedal: false, staccato: true, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 44
  [['C2', 'C3', 'E5', 'G5'], 1, [5, 1, 1, 2], undefined, { velocity: 0.9, pedal: false, staccato: true }],
  [['C3', 'E3', 'G3'], 1, [5, 3, 1], undefined, { velocity: 0.83, pedal: false, staccato: true }],
  [['G2', 'G3', 'C5'], 1, [5, 1, 3], undefined, { velocity: 0.87, pedal: false, staccato: true }],
  [['C3', 'E3', 'G3', 'E5'], 1, [5, 3, 1, 5], undefined, { velocity: 0.83, pedal: false, staccato: true }],
  // Compás 45
  [['F2', 'F3', 'A4', 'C5'], 0.5, [5, 1, 1, 2], undefined, { velocity: 0.9, pedal: false, staccato: true }],
  ['F5', 0.5, 5, undefined, { velocity: 0.83 }],
  [['C3', 'F3', 'A3', 'A5'], 1, [5, 2, 1, 1], undefined, { velocity: 0.83, pedal: false, staccato: true, hands: ['left', 'left', 'left', 'right'] }],
  [['C3', 'G5'], 0.5, [5, 4], undefined, { velocity: 0.87, pedal: false, staccato: true }],
  ['F5', 0.5, 3, undefined, { velocity: 0.83 }],
  [['C3', 'F3', 'A3', 'C5'], 1, [5, 2, 1, 2], undefined, { velocity: 0.83, pedal: false, staccato: true, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 46
  [['G2', 'G3', 'Bb4', 'D5'], 1, [5, 1, 1, 2], undefined, { velocity: 0.9, pedal: false, staccato: true }],
  [['D3', 'G3', 'Bb3', 'G5'], 1, [5, 2, 1, 5], undefined, { velocity: 0.83, pedal: false, staccato: true, hands: ['left', 'left', 'left', 'right'] }],
  [['D3', 'Bb5'], 1, [5, 1], undefined, { velocity: 0.87, pedal: false, staccato: true }],
  [['D3', 'G3', 'Bb3', 'G5'], 1, [5, 2, 1, 5], undefined, { velocity: 0.83, pedal: false, staccato: true, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 47
  [['C2', 'C3', 'C5', 'A5'], 1, [5, 1, 1, 5], undefined, { velocity: 0.9, pedal: false, staccato: true }],
  [['C3', 'E3', 'G3', 'G5'], 1, [5, 3, 1, 4], undefined, { velocity: 0.83, pedal: false, staccato: true }],
  [['G2', 'G3', 'E5'], 1, [5, 1, 2], undefined, { velocity: 0.87, pedal: false, staccato: true }],
  [['C3', 'E3', 'G3', 'C5'], 1, [5, 3, 1, 1], undefined, { velocity: 0.83, pedal: false, staccato: true }],
  // Compás 48
  [['F2', 'F3', 'A4', 'F5'], 1, [5, 1, 1, 5], undefined, { velocity: 0.9, pedal: false, staccato: true }],
  [['C3', 'F3', 'A3'], 1, [5, 2, 1], undefined, { velocity: 0.83, pedal: false, staccato: true, hands: ['left', 'left', 'left'] }],
  [['C3', 'C5'], 1, [5, 3], undefined, { velocity: 0.87, pedal: false, staccato: true }],
  [['C3', 'F3', 'A3', 'F5'], 1, [5, 2, 1, 4], undefined, { velocity: 0.83, pedal: false, staccato: true, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 49
  [['F2', 'F3', 'F5'], 0.5, [5, 1, 4], '🎶 Interludio', { velocity: 0.78, pedal: false, staccato: true }],
  ['G5', 0.5, 5, undefined, { velocity: 0.71 }],
  [['C3', 'F3', 'A3', 'A5'], 0.5, [5, 2, 1, 2], undefined, { velocity: 0.71, pedal: false, staccato: true, hands: ['left', 'left', 'left', 'right'] }],
  ['Bb5', 0.5, 3, undefined, { velocity: 0.71 }],
  [['C3', 'C6'], 1, [3, 4], undefined, { velocity: 0.75, pedal: false, staccato: true }],
  [['C3', 'F3', 'A3', 'A5'], 1, [5, 2, 1, 2], undefined, { velocity: 0.71, pedal: false, staccato: true, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 50
  [['Bb1', 'Bb2', 'Bb5'], 0.5, [5, 1, 3], undefined, { velocity: 0.78, pedal: false, staccato: true }],
  ['A5', 0.5, 2, undefined, { velocity: 0.71 }],
  [['D3', 'F3', 'Bb3', 'G5'], 0.5, [5, 3, 1, 1], undefined, { velocity: 0.71, pedal: false, staccato: true, hands: ['left', 'left', 'left', 'right'] }],
  ['F5', 0.5, 4, undefined, { velocity: 0.71 }],
  [['F2', 'F3', 'D5'], 1, [5, 1, 2], undefined, { velocity: 0.75, pedal: false, staccato: true }],
  [['D3', 'F3', 'Bb3', 'F5'], 1, [5, 3, 1, 4], undefined, { velocity: 0.71, pedal: false, staccato: true, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 51
  [['G2', 'G3', 'G5'], 0.5, [5, 1, 5], undefined, { velocity: 0.78, pedal: false, staccato: true }],
  ['A5', 0.5, 2, undefined, { velocity: 0.71 }],
  [['D3', 'G3', 'Bb3', 'Bb5'], 0.5, [5, 2, 1, 3], undefined, { velocity: 0.71, pedal: false, staccato: true, hands: ['left', 'left', 'left', 'right'] }],
  ['C6', 0.5, 4, undefined, { velocity: 0.71 }],
  [['D3', 'D6'], 1, [3, 5], undefined, { velocity: 0.75, pedal: false, staccato: true }],
  [['D3', 'G3', 'Bb3', 'Bb5'], 1, [5, 2, 1, 3], undefined, { velocity: 0.71, pedal: false, staccato: true, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 52
  [['C2', 'C3', 'C6'], 1, [5, 1, 4], undefined, { velocity: 0.78, pedal: false, staccato: true }],
  [['C3', 'E3', 'G3', 'Bb5'], 1, [5, 3, 1, 3], undefined, { velocity: 0.71, pedal: false, staccato: true }],
  [['G2', 'G3', 'G5'], 1, [5, 1, 1], undefined, { velocity: 0.75, pedal: false, staccato: true }],
  [['C3', 'E3', 'G3', 'E5'], 1, [5, 3, 1, 5], undefined, { velocity: 0.71, pedal: false, staccato: true }],
  // Compás 53
  [['F2', 'F3', 'F4', 'A4'], 0.5, [5, 1, 1, 2], '🍄 Estrofa 2', { velocity: 0.78, pedal: false, staccato: true }],
  ['A4', 0.5, 2, undefined, { velocity: 0.71 }],
  [['C3', 'F3', 'A3', 'C5'], 1, [5, 2, 1, 4], undefined, { velocity: 0.71, pedal: false, staccato: true, hands: ['left', 'left', 'left', 'right'] }],
  [['C3', 'A4'], 1, [5, 2], undefined, { velocity: 0.75, pedal: false, staccato: true }],
  [['C3', 'F3', 'A3', 'F4'], 1, [5, 2, 1, 1], undefined, { velocity: 0.71, pedal: false, staccato: true, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 54
  [['D2', 'D3', 'F4', 'D5'], 0.5, [5, 1, 1, 5], undefined, { velocity: 0.78, pedal: false, staccato: true }],
  ['D5', 0.5, 5, undefined, { velocity: 0.71 }],
  [['D3', 'F3', 'A3', 'F5'], 1, [5, 3, 1, 1], undefined, { velocity: 0.71, pedal: false, staccato: true, hands: ['left', 'left', 'left', 'right'] }],
  [['A2', 'A3', 'D5'], 1, [5, 1, 5], undefined, { velocity: 0.75, pedal: false, staccato: true, hands: ['left', 'left', 'right'] }],
  [['D3', 'F3', 'A3', 'A4'], 1, [5, 3, 1, 1], undefined, { velocity: 0.71, pedal: false, staccato: true, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 55
  [['Bb1', 'Bb2', 'D4', 'Bb4'], 1, [5, 1, 1, 5], undefined, { velocity: 0.78, pedal: false, staccato: true }],
  [['D3', 'F3', 'Bb3', 'D5'], 1, [5, 3, 1, 1], undefined, { velocity: 0.71, pedal: false, staccato: true, hands: ['left', 'left', 'left', 'right'] }],
  [['F2', 'F3', 'F5'], 1, [5, 1, 3], undefined, { velocity: 0.75, pedal: false, staccato: true }],
  [['D3', 'F3', 'Bb3', 'D5'], 1, [5, 3, 1, 1], undefined, { velocity: 0.71, pedal: false, staccato: true, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 56
  [['C2', 'C3', 'C5', 'E5'], 1, [5, 1, 1, 2], undefined, { velocity: 0.78, pedal: false, staccato: true }],
  [['C3', 'E3', 'G3', 'D5'], 1, [5, 3, 1, 1], undefined, { velocity: 0.71, pedal: false, staccato: true }],
  [['G2', 'G3', 'C5'], 1, [5, 1, 4], undefined, { velocity: 0.75, pedal: false, staccato: true }],
  [['C3', 'E3', 'G3'], 1, [5, 3, 1], undefined, { velocity: 0.71, pedal: false, staccato: true }],
  // Compás 57
  [['F2', 'F3', 'A4', 'C5'], 0.5, [5, 1, 1, 2], undefined, { velocity: 0.78, pedal: false, staccato: true }],
  ['A4', 0.5, 1, undefined, { velocity: 0.71 }],
  [['C3', 'F3', 'A3', 'F4'], 1, [5, 2, 1, 5], undefined, { velocity: 0.71, pedal: false, staccato: true, hands: ['left', 'left', 'left', 'right'] }],
  [['C3', 'G4'], 1, [5, 2], undefined, { velocity: 0.75, pedal: false, staccato: true }],
  [['C3', 'F3', 'A3', 'A4'], 1, [5, 2, 1, 3], undefined, { velocity: 0.71, pedal: false, staccato: true, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 58
  [['A1', 'A2', 'A4', 'C5'], 1, [5, 1, 1, 2], undefined, { velocity: 0.78, pedal: false, staccato: true }],
  [['C3', 'E3', 'A3', 'E5'], 1, [5, 3, 1, 4], undefined, { velocity: 0.71, pedal: false, staccato: true, hands: ['left', 'left', 'left', 'right'] }],
  [['E2', 'E3', 'A5'], 1, [5, 1, 5], undefined, { velocity: 0.75, pedal: false, staccato: true }],
  [['C3', 'E3', 'A3', 'E5'], 1, [5, 3, 1, 1], undefined, { velocity: 0.71, pedal: false, staccato: true, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 59
  [['G2', 'G3', 'Bb4', 'D5'], 1, [5, 1, 1, 2], undefined, { velocity: 0.78, pedal: false, staccato: true }],
  [['D3', 'G3', 'Bb3', 'Bb4'], 1, [5, 2, 1, 1], undefined, { velocity: 0.71, pedal: false, staccato: true, hands: ['left', 'left', 'left', 'right'] }],
  [['D3', 'D5'], 1, [5, 3], undefined, { velocity: 0.75, pedal: false, staccato: true }],
  [['D3', 'G3', 'Bb3', 'G5'], 1, [5, 2, 1, 4], undefined, { velocity: 0.71, pedal: false, staccato: true, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 60
  [['C2', 'C3', 'C5', 'E5'], 1, [5, 1, 1, 2], undefined, { velocity: 0.78, pedal: false, staccato: true }],
  [['C3', 'E3', 'G3'], 1, [5, 3, 1], undefined, { velocity: 0.71, pedal: false, staccato: true }],
  [['G2', 'G3', 'C5'], 1, [5, 1, 3], undefined, { velocity: 0.75, pedal: false, staccato: true }],
  [['C3', 'E3', 'G3'], 1, [5, 3, 1], undefined, { velocity: 0.71, pedal: false, staccato: true }],
  // Compás 61
  [['F2', 'F3', 'F4', 'A4'], 0.5, [5, 1, 1, 2], undefined, { velocity: 0.78, pedal: false, staccato: true }],
  ['C5', 0.5, 4, undefined, { velocity: 0.71 }],
  [['C3', 'F3', 'A3', 'F5'], 1, [5, 2, 1, 5], undefined, { velocity: 0.71, pedal: false, staccato: true, hands: ['left', 'left', 'left', 'right'] }],
  [['C3', 'C5'], 1, [5, 1], undefined, { velocity: 0.75, pedal: false, staccato: true }],
  [['C3', 'F3', 'A3', 'A4'], 1, [5, 2, 1, 5], undefined, { velocity: 0.71, pedal: false, staccato: true, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 62
  [['D2', 'D3', 'D5', 'F5'], 0.5, [5, 1, 1, 2], undefined, { velocity: 0.78, pedal: false, staccato: true }],
  ['D5', 0.5, 1, undefined, { velocity: 0.71 }],
  [['D3', 'F3', 'A3', 'A4'], 1, [5, 3, 1, 5], undefined, { velocity: 0.71, pedal: false, staccato: true, hands: ['left', 'left', 'left', 'right'] }],
  [['A2', 'A3', 'D5'], 1, [5, 1, 1], undefined, { velocity: 0.75, pedal: false, staccato: true, hands: ['left', 'left', 'right'] }],
  [['D3', 'F3', 'A3', 'F5'], 1, [5, 3, 1, 3], undefined, { velocity: 0.71, pedal: false, staccato: true, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 63
  [['Bb1', 'Bb2', 'Bb4', 'G5'], 1, [5, 1, 1, 5], undefined, { velocity: 0.78, pedal: false, staccato: true }],
  [['D3', 'F3', 'Bb3', 'F5'], 1, [5, 3, 1, 4], undefined, { velocity: 0.71, pedal: false, staccato: true, hands: ['left', 'left', 'left', 'right'] }],
  [['F2', 'F3', 'D5'], 1, [5, 1, 2], undefined, { velocity: 0.75, pedal: false, staccato: true }],
  [['D3', 'F3', 'Bb3', 'Bb4'], 1, [5, 3, 1, 1], undefined, { velocity: 0.71, pedal: false, staccato: true, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 64
  [['C2', 'C3', 'E4', 'C5'], 1, [5, 1, 1, 5], undefined, { velocity: 0.78, pedal: false, staccato: true }],
  [['C3', 'E3', 'G3', 'E5'], 1, [5, 3, 1, 1], undefined, { velocity: 0.71, pedal: false, staccato: true }],
  [['G2', 'G3', 'G5'], 1, [5, 1, 3], undefined, { velocity: 0.75, pedal: false, staccato: true }],
  [['C3', 'E3', 'G3'], 1, [5, 3, 1], undefined, { velocity: 0.71, pedal: false, staccato: true }],
  // Compás 65
  [['F2', 'F3', 'F5', 'A5'], 0.5, [5, 1, 1, 2], undefined, { velocity: 0.78, pedal: false, staccato: true }],
  ['G5', 0.5, 1, undefined, { velocity: 0.71 }],
  [['C3', 'F3', 'A3', 'F5'], 1, [5, 2, 1, 4], undefined, { velocity: 0.71, pedal: false, staccato: true, hands: ['left', 'left', 'left', 'right'] }],
  [['C3', 'C5'], 1, [5, 1], undefined, { velocity: 0.75, pedal: false, staccato: true }],
  [['C3', 'F3', 'A3', 'F5'], 1, [5, 2, 1, 5], undefined, { velocity: 0.71, pedal: false, staccato: true, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 66
  [['G2', 'G3', 'Bb4', 'G5'], 1, [5, 1, 1, 5], undefined, { velocity: 0.78, pedal: false, staccato: true }],
  [['D3', 'G3', 'Bb3', 'F5'], 1, [5, 2, 1, 4], undefined, { velocity: 0.71, pedal: false, staccato: true, hands: ['left', 'left', 'left', 'right'] }],
  [['D3', 'D5'], 1, [5, 2], undefined, { velocity: 0.75, pedal: false, staccato: true }],
  [['D3', 'G3', 'Bb3', 'G5'], 1, [5, 2, 1, 5], undefined, { velocity: 0.71, pedal: false, staccato: true, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 67
  [['C2', 'C3', 'C5', 'E5'], 1, [5, 1, 1, 2], undefined, { velocity: 0.78, pedal: false, staccato: true }],
  [['C3', 'E3', 'G3', 'D5'], 1, [5, 3, 1, 1], undefined, { velocity: 0.71, pedal: false, staccato: true }],
  [['G2', 'G3', 'C5'], 1, [5, 1, 4], undefined, { velocity: 0.75, pedal: false, staccato: true }],
  [['C3', 'E3', 'G3', 'E5'], 1, [5, 3, 1, 5], undefined, { velocity: 0.71, pedal: false, staccato: true }],
  // Compás 68
  [['F2', 'F3', 'A4', 'F5'], 1, [5, 1, 1, 5], undefined, { velocity: 0.78, pedal: false, staccato: true }],
  [['C3', 'F3', 'A3'], 1, [5, 2, 1], undefined, { velocity: 0.71, pedal: false, staccato: true, hands: ['left', 'left', 'left'] }],
  [['C3', 'C5'], 1, [5, 3], undefined, { velocity: 0.75, pedal: false, staccato: true }],
  [['C3', 'F3', 'A3'], 1, [5, 2, 1], undefined, { velocity: 0.71, pedal: false, staccato: true, hands: ['left', 'left', 'left'] }],
  // Compás 69
  [['G2', 'G3', 'G4', 'Bb4'], 1, [5, 1, 1, 2], '🌈 Pre-estrib. 2', { velocity: 0.74, pedal: false, staccato: true }],
  [['D3', 'G3', 'Bb3', 'D5'], 1, [5, 2, 1, 4], undefined, { velocity: 0.67, pedal: false, staccato: true, hands: ['left', 'left', 'left', 'right'] }],
  [['D3', 'G5'], 1, [5, 5], undefined, { velocity: 0.71, pedal: false, staccato: true }],
  [['D3', 'G3', 'Bb3', 'F5'], 1, [5, 2, 1, 4], undefined, { velocity: 0.67, pedal: false, staccato: true, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 70
  [['C2', 'C3', 'C5', 'E5'], 1, [5, 1, 1, 2], undefined, { velocity: 0.76, pedal: false, staccato: true }],
  [['C3', 'E3', 'G3', 'G5'], 1, [5, 3, 1, 4], undefined, { velocity: 0.69, pedal: false, staccato: true }],
  [['G2', 'G3', 'C6'], 1, [5, 1, 5], undefined, { velocity: 0.73, pedal: false, staccato: true }],
  [['C3', 'E3', 'G3'], 1, [5, 3, 1], undefined, { velocity: 0.69, pedal: false, staccato: true }],
  // Compás 71
  [['A1', 'A2', 'A4', 'C5'], 1, [5, 1, 1, 2], undefined, { velocity: 0.78, pedal: false, staccato: true }],
  [['C3', 'E3', 'A3', 'E5'], 1, [5, 3, 1, 4], undefined, { velocity: 0.71, pedal: false, staccato: true, hands: ['left', 'left', 'left', 'right'] }],
  [['E2', 'E3', 'A5'], 1, [5, 1, 5], undefined, { velocity: 0.75, pedal: false, staccato: true }],
  [['C3', 'E3', 'A3', 'G5'], 1, [5, 3, 1, 4], undefined, { velocity: 0.71, pedal: false, staccato: true, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 72
  [['D2', 'D3', 'D5', 'F5'], 1, [5, 1, 1, 2], undefined, { velocity: 0.8, pedal: false, staccato: true }],
  [['D3', 'F3', 'A3', 'A5'], 1, [5, 3, 1, 4], undefined, { velocity: 0.73, pedal: false, staccato: true, hands: ['left', 'left', 'left', 'right'] }],
  [['A2', 'A3', 'D6'], 1, [5, 1, 5], undefined, { velocity: 0.77, pedal: false, staccato: true, hands: ['left', 'left', 'right'] }],
  [['D3', 'F3', 'A3'], 1, [5, 3, 1], undefined, { velocity: 0.73, pedal: false, staccato: true, hands: ['left', 'left', 'left'] }],
  // Compás 73
  [['Bb1', 'Bb2', 'D5', 'Bb5'], 1, [5, 1, 1, 5], undefined, { velocity: 0.82, pedal: false, staccato: true }],
  [['D3', 'F3', 'Bb3', 'A5'], 1, [5, 3, 1, 4], undefined, { velocity: 0.75, pedal: false, staccato: true, hands: ['left', 'left', 'left', 'right'] }],
  [['F2', 'F3', 'G5'], 1, [5, 1, 3], undefined, { velocity: 0.79, pedal: false, staccato: true }],
  [['D3', 'F3', 'Bb3', 'F5'], 1, [5, 3, 1, 2], undefined, { velocity: 0.75, pedal: false, staccato: true, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 74
  [['F2', 'F3', 'F5', 'A5'], 1, [5, 1, 1, 2], undefined, { velocity: 0.84, pedal: false, staccato: true }],
  [['C3', 'F3', 'A3', 'F5'], 1, [5, 2, 1, 1], undefined, { velocity: 0.77, pedal: false, staccato: true, hands: ['left', 'left', 'left', 'right'] }],
  [['C3', 'C5'], 1, [5, 5], undefined, { velocity: 0.81, pedal: false, staccato: true }],
  [['C3', 'F3', 'A3', 'F5'], 1, [5, 2, 1, 1], undefined, { velocity: 0.77, pedal: false, staccato: true, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 75
  [['G2', 'G3', 'Bb4', 'G5'], 1, [5, 1, 1, 5], undefined, { velocity: 0.86, pedal: false, staccato: true }],
  [['D3', 'G3', 'Bb3', 'A5'], 1, [5, 2, 1, 2], undefined, { velocity: 0.79, pedal: false, staccato: true, hands: ['left', 'left', 'left', 'right'] }],
  [['D3', 'Bb5'], 1, [5, 3], undefined, { velocity: 0.83, pedal: false, staccato: true }],
  [['D3', 'G3', 'Bb3', 'G5'], 1, [5, 2, 1, 1], undefined, { velocity: 0.79, pedal: false, staccato: true, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 76
  [['C2', 'C3', 'E5', 'C6'], 1, [5, 1, 1, 5], undefined, { velocity: 0.88, pedal: false, staccato: true }],
  [['C3', 'E3', 'G3'], 1, [5, 3, 1], undefined, { velocity: 0.81, pedal: false, staccato: true }],
  [['G2', 'G3', 'G5'], 1, [5, 1, 3], undefined, { velocity: 0.85, pedal: false, staccato: true }],
  [['C3', 'E3', 'G3', 'E5'], 1, [5, 3, 1, 1], undefined, { velocity: 0.81, pedal: false, staccato: true }],
  // Compás 77
  [['F2', 'F3', 'C4', 'A4', 'C5'], 0.5, [5, 1, 1, 4, 5], 'To-', { velocity: 0.98, pedal: false, staccato: true }],
  ['F5', 0.5, 1, 'to-', { velocity: 0.91 }],
  [['C3', 'F3', 'A3', 'A5'], 1, [5, 2, 1, 3], 'ro!', { velocity: 0.91, pedal: false, staccato: true, hands: ['left', 'left', 'left', 'right'] }],
  [['C3', 'G5'], 0.5, [5, 2], 'To-', { velocity: 0.95, pedal: false, staccato: true }],
  ['F5', 0.5, 1, 'to-', { velocity: 0.91 }],
  [['C3', 'F3', 'A3', 'C5'], 1, [5, 2, 1, 5], 'ro!', { velocity: 0.91, pedal: false, staccato: true, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 78
  [['D2', 'D3', 'D4', 'A4', 'D5'], 0.5, [5, 1, 1, 4, 5], 'To-', { velocity: 0.98, pedal: false, staccato: true }],
  ['F5', 0.5, 1, 'to-', { velocity: 0.91 }],
  [['D3', 'F3', 'A3', 'A5'], 1, [5, 3, 1, 3], 'ro!', { velocity: 0.91, pedal: false, staccato: true, hands: ['left', 'left', 'left', 'right'] }],
  [['A2', 'A3', 'G5'], 1, [5, 1, 2], '¡ven', { velocity: 0.95, pedal: false, staccato: true, hands: ['left', 'left', 'right'] }],
  [['D3', 'F3', 'A3', 'E5'], 1, [5, 3, 1, 1], 'ya!', { velocity: 0.91, pedal: false, staccato: true, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 79
  [['Bb1', 'Bb2', 'D4', 'Bb4', 'D5'], 1, [5, 1, 1, 4, 5], 'En', { velocity: 0.98, pedal: false, staccato: true }],
  [['D3', 'F3', 'Bb3', 'F5'], 1, [5, 3, 1, 1], 'el', { velocity: 0.91, pedal: false, staccato: true, hands: ['left', 'left', 'left', 'right'] }],
  [['F2', 'F3', 'C5'], 1, [5, 1, 5], 'bos-', { velocity: 0.95, pedal: false, staccato: true }],
  [['D3', 'F3', 'Bb3', 'A5'], 1, [5, 3, 1, 1], 'que', { velocity: 0.91, pedal: false, staccato: true, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 80
  [['C2', 'C3', 'G4', 'E5', 'G5'], 1, [5, 1, 1, 4, 5], 'siem-', { velocity: 0.98, pedal: false, staccato: true }],
  [['C3', 'E3', 'G3', 'F5'], 1, [5, 3, 1, 4], 'pre es-', { velocity: 0.91, pedal: false, staccato: true }],
  [['G2', 'G3', 'E5'], 1, [5, 1, 3], 'tás', { velocity: 0.95, pedal: false, staccato: true }],
  [['C3', 'E3', 'G3'], 1, [5, 3, 1], undefined, { velocity: 0.91, pedal: false, staccato: true }],
  // Compás 81
  [['F2', 'F3', 'C4', 'A4', 'C5'], 0.5, [5, 1, 1, 4, 5], 'To-', { velocity: 0.98, pedal: false, staccato: true }],
  ['F5', 0.5, 1, 'to-', { velocity: 0.91 }],
  [['C3', 'F3', 'A3', 'A5'], 1, [5, 2, 1, 3], 'ro!', { velocity: 0.91, pedal: false, staccato: true, hands: ['left', 'left', 'left', 'right'] }],
  [['C3', 'Bb5'], 0.5, [5, 4], 'To-', { velocity: 0.95, pedal: false, staccato: true }],
  ['A5', 0.5, 3, 'to-', { velocity: 0.91 }],
  [['C3', 'F3', 'A3', 'G5'], 1, [5, 2, 1, 2], 'ro!', { velocity: 0.91, pedal: false, staccato: true, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 82
  [['D2', 'D3', 'F4', 'D5', 'F5'], 1, [5, 1, 1, 4, 5], 'ba-', { velocity: 0.98, pedal: false, staccato: true }],
  [['D3', 'F3', 'A3', 'D5'], 1, [5, 3, 1, 3], 'jo', { velocity: 0.91, pedal: false, staccato: true, hands: ['left', 'left', 'left', 'right'] }],
  [['A2', 'A3', 'F5'], 1, [5, 1, 5], 'la', { velocity: 0.95, pedal: false, staccato: true, hands: ['left', 'left', 'right'] }],
  [['D3', 'F3', 'A3', 'G5'], 1, [5, 3, 1, 2], 'llu-', { velocity: 0.91, pedal: false, staccato: true, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 83
  [['C2', 'C3', 'A4', 'E5', 'A5'], 1, [5, 1, 1, 4, 5], 'via', { velocity: 0.98, pedal: false, staccato: true }],
  [['C3', 'E3', 'G3', 'G5'], 1, [5, 3, 1, 4], 'jun-', { velocity: 0.91, pedal: false, staccato: true }],
  [['G2', 'G3', 'E5'], 1, [5, 1, 2], 'tos', { velocity: 0.95, pedal: false, staccato: true }],
  [['C3', 'E3', 'G3'], 1, [5, 3, 1], undefined, { velocity: 0.91, pedal: false, staccato: true }],
  // Compás 84
  [['F2', 'F3', 'F4', 'C5', 'F5'], 1, [5, 1, 1, 4, 5], '¡To-to-ro!', { velocity: 0.98, pedal: false, staccato: true }],
  [['C3', 'F3', 'A3'], 1, [5, 2, 1], undefined, { velocity: 0.91, pedal: false, staccato: true, hands: ['left', 'left', 'left'] }],
  ['C3', 1, 5, undefined, { velocity: 0.95, pedal: false, staccato: true }],
  [['C3', 'F3', 'A3'], 1, [5, 2, 1], undefined, { velocity: 0.91, pedal: false, staccato: true, hands: ['left', 'left', 'left'] }],
  // Compás 85 (Outro)
  [['F2', 'F3', 'C4', 'C5'], 0.5, [5, 1, 1, 5], 'To-', { velocity: 0.94, pedal: false, staccato: true }],
  ['F5', 0.5, 1, 'to-', { velocity: 0.87 }],
  [['C3', 'F3', 'A3', 'A5'], 1, [5, 2, 1, 3], 'ro!', { velocity: 0.87, pedal: false, staccato: true, hands: ['left', 'left', 'left', 'right'] }],
  [['C3', 'G5'], 0.5, [5, 2], undefined, { velocity: 0.91, pedal: false, staccato: true }],
  ['F5', 0.5, 1, undefined, { velocity: 0.87 }],
  [['C3', 'F3', 'A3', 'C5'], 1, [5, 2, 1, 5], undefined, { velocity: 0.87, pedal: false, staccato: true, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 86 (Outro)
  [['Bb1', 'Bb2', 'D4', 'D5'], 1, [5, 1, 1, 5], undefined, { velocity: 0.94, pedal: false, staccato: true }],
  [['D3', 'F3', 'Bb3', 'F5'], 1, [5, 3, 1, 1], undefined, { velocity: 0.87, pedal: false, staccato: true, hands: ['left', 'left', 'left', 'right'] }],
  [['F2', 'F3', 'Bb5'], 1, [5, 1, 5], undefined, { velocity: 0.91, pedal: false, staccato: true }],
  [['D3', 'F3', 'Bb3', 'D6'], 1, [5, 3, 1, 1], undefined, { velocity: 0.87, pedal: false, staccato: true, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 87 (Outro)
  [['C2', 'C3', 'C5', 'C6'], 1, [5, 1, 1, 5], undefined, { velocity: 0.94, pedal: false, staccato: true }],
  [['C3', 'E3', 'G3', 'A5'], 1, [5, 3, 1, 3], undefined, { velocity: 0.87, pedal: false, staccato: true }],
  [['G2', 'G3', 'G5'], 1, [5, 1, 2], undefined, { velocity: 0.91, pedal: false, staccato: true }],
  [['C3', 'E3', 'G3', 'E5'], 1, [5, 3, 1, 1], undefined, { velocity: 0.87, pedal: false, staccato: true }],
  // Compás 88 (Outro)
  [['F2', 'F3', 'F4', 'F5'], 1, [5, 1, 1, 5], undefined, { velocity: 0.94, pedal: false, staccato: true }],
  [['C3', 'F3', 'A3', 'A5'], 1, [5, 2, 1, 1], undefined, { velocity: 0.87, pedal: false, staccato: true, hands: ['left', 'left', 'left', 'right'] }],
  [['C3', 'C6'], 1, [5, 3], undefined, { velocity: 0.91, pedal: false, staccato: true }],
  [['C3', 'F3', 'A3'], 1, [5, 2, 1], undefined, { velocity: 0.87, pedal: false, staccato: true, hands: ['left', 'left', 'left'] }],
  // Compás 89 (Outro)
  [['Bb1', 'Bb2', 'D5', 'D6'], 1, [5, 1, 1, 5], undefined, { velocity: 0.94, pedal: false, staccato: true }],
  [['D3', 'F3', 'Bb3', 'Bb5'], 1, [5, 3, 1, 3], undefined, { velocity: 0.87, pedal: false, staccato: true, hands: ['left', 'left', 'left', 'right'] }],
  [['F2', 'F3', 'F5'], 1, [5, 1, 2], undefined, { velocity: 0.91, pedal: false, staccato: true }],
  [['D3', 'F3', 'Bb3'], 1, [5, 3, 1], undefined, { velocity: 0.87, pedal: false, staccato: true, hands: ['left', 'left', 'left'] }],
  // Compás 90 (Outro)
  [['C2', 'C3', 'C5', 'C6'], 1, [5, 1, 1, 5], undefined, { velocity: 0.94, pedal: false, staccato: true }],
  [['C3', 'E3', 'G3', 'G5'], 1, [5, 3, 1, 1], undefined, { velocity: 0.87, pedal: false, staccato: true }],
  [['G2', 'G3', 'E5'], 1, [5, 1, 5], undefined, { velocity: 0.91, pedal: false, staccato: true }],
  [['C3', 'E3', 'G3'], 1, [5, 3, 1], undefined, { velocity: 0.87, pedal: false, staccato: true }],
  // Compás 91 (Outro)
  [['F2', 'F3', 'F4', 'F5'], 1, [5, 1, 1, 5], undefined, { velocity: 0.94, pedal: false, staccato: true }],
  [['C3', 'F3', 'A3', 'C5'], 1, [5, 2, 1, 1], undefined, { velocity: 0.87, pedal: false, staccato: true, hands: ['left', 'left', 'left', 'right'] }],
  [['C3', 'F5'], 1, [5, 5], undefined, { velocity: 0.91, pedal: false, staccato: true }],
  [['C3', 'F3', 'A3', 'A5'], 1, [5, 2, 1, 1], undefined, { velocity: 0.87, pedal: false, staccato: true, hands: ['left', 'left', 'left', 'right'] }],
  // Compás 92 (Outro)
  [['F2', 'C3', 'A5', 'C6', 'F6'], 4, [5, 2, 1, 2, 5], '¡🌳!', { velocity: 0.94, pedal: true }],
];
