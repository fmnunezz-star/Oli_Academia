export const SOLFEGE_NAMES = ['Do', 'Do#', 'Re', 'Re#', 'Mi', 'Fa', 'Fa#', 'Sol', 'Sol#', 'La', 'La#', 'Si'] as const;
export const AMERICAN_NAMES = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'] as const;

// Kid-friendly rainbow colors by pitch class (C=Do through B=Si)
export const NOTE_COLORS: Record<number, { bg: string; hex: string; light: string; text: string }> = {
  0: { bg: 'bg-rose-500', hex: '#f43f5e', light: '#ffe4e6', text: 'text-rose-500' },     // Do
  1: { bg: 'bg-rose-600', hex: '#e11d48', light: '#fecdd3', text: 'text-rose-600' },     // Do#
  2: { bg: 'bg-orange-500', hex: '#f97316', light: '#ffedd5', text: 'text-orange-500' }, // Re
  3: { bg: 'bg-orange-600', hex: '#ea580c', light: '#fed7aa', text: 'text-orange-600' }, // Re#
  4: { bg: 'bg-amber-400', hex: '#eab308', light: '#fef9c3', text: 'text-amber-500' },   // Mi
  5: { bg: 'bg-emerald-500', hex: '#10b981', light: '#d1fae5', text: 'text-emerald-500' }, // Fa
  6: { bg: 'bg-emerald-600', hex: '#059669', light: '#a7f3d0', text: 'text-emerald-600' }, // Fa#
  7: { bg: 'bg-sky-500', hex: '#0ea5e9', light: '#e0f2fe', text: 'text-sky-500' },       // Sol
  8: { bg: 'bg-sky-600', hex: '#0284c7', light: '#bae6fd', text: 'text-sky-600' },       // Sol#
  9: { bg: 'bg-indigo-500', hex: '#6366f1', light: '#e0e7ff', text: 'text-indigo-500' }, // La
  10: { bg: 'bg-indigo-600', hex: '#4f46e5', light: '#c7d2fe', text: 'text-indigo-600' },// La#
  11: { bg: 'bg-fuchsia-500', hex: '#d946ef', light: '#fae8ff', text: 'text-fuchsia-500' } // Si
};

export const FINGER_LABELS: Record<number, string> = {
  1: 'Pulgar (1)',
  2: 'Índice (2)',
  3: 'Mayor (3)',
  4: 'Anular (4)',
  5: 'Meñique (5)'
};

export function midiToFrequency(midi: number): number {
  return 440 * Math.pow(2, (midi - 69) / 12);
}

export function frequencyToMidiFloat(freq: number): number {
  return 69 + 12 * Math.log2(freq / 440);
}

export function frequencyToMidi(freq: number): { midi: number; cents: number } {
  const exact = frequencyToMidiFloat(freq);
  const midi = Math.round(exact);
  const cents = Math.round((exact - midi) * 100);
  return { midi, cents };
}

export function isBlackKey(midi: number): boolean {
  const pc = ((midi % 12) + 12) % 12;
  return pc === 1 || pc === 3 || pc === 6 || pc === 8 || pc === 10;
}

export function midiToOctave(midi: number): number {
  return Math.floor(midi / 12) - 1;
}

export function midiToSolfege(midi: number, includeOctave = false): string {
  const pc = ((midi % 12) + 12) % 12;
  const name = SOLFEGE_NAMES[pc];
  return includeOctave ? `${name}${midiToOctave(midi)}` : name;
}

export function midiToAmerican(midi: number, includeOctave = true): string {
  const pc = ((midi % 12) + 12) % 12;
  const name = AMERICAN_NAMES[pc];
  return includeOctave ? `${name}${midiToOctave(midi)}` : name;
}

export function getNoteColor(midi: number) {
  const pc = ((midi % 12) + 12) % 12;
  return NOTE_COLORS[pc];
}

// Diatonic step index from C0 = 0 (C=0, D=1, E=2, F=3, G=4, A=5, B=6)
const PC_TO_DIATONIC = [0, 0, 1, 1, 2, 3, 3, 4, 4, 5, 5, 6];

export function midiToDiatonicStep(midi: number): number {
  const octave = midiToOctave(midi);
  const pc = ((midi % 12) + 12) % 12;
  return octave * 7 + PC_TO_DIATONIC[pc];
}

/**
 * Staff position measured in half-spaces relative to bottom line of the staff (0 = bottom line).
 * Treble clef bottom line is E4 (diatonic step 4*7 + 2 = 30).
 *   E4=0, F4=1, G4=2, A4=3, B4=4, C5=5, D5=6, E5=7, F5=8 (top line).
 *   Middle C (C4 = 28) is -2 (one ledger line below treble staff).
 * Bass clef bottom line is G2 (diatonic step 2*7 + 4 = 18).
 *   G2=0, A2=1, B2=2, C3=3, D3=4, E3=5, F3=6, G3=7, A3=8 (top line).
 *   Middle C (C4 = 28) is +10 (one ledger line above bass staff).
 */
export function getStaffStep(midi: number, staff: 'treble' | 'bass'): number {
  const diatonic = midiToDiatonicStep(midi);
  const reference = staff === 'treble' ? 30 : 18;
  return diatonic - reference;
}

/**
 * Parse note string like "C4", "F#4", "Bb3" into MIDI number.
 */
export function parseNoteName(str: string): number {
  const m = str.trim().match(/^([A-Ga-g])([#b]?)(-?\d)$/);
  if (!m) throw new Error(`Invalid note name: ${str}`);
  const letterMap: Record<string, number> = {
    C: 0,
    D: 2,
    E: 4,
    F: 5,
    G: 7,
    A: 9,
    B: 11
  };
  const letter = m[1].toUpperCase();
  const accidental = m[2] === '#' ? 1 : m[2] === 'b' ? -1 : 0;
  const octave = parseInt(m[3], 10);
  return (octave + 1) * 12 + letterMap[letter] + accidental;
}

export function getWhiteKeysInRange(minMidi: number, maxMidi: number): number[] {
  const keys: number[] = [];
  for (let m = minMidi; m <= maxMidi; m++) {
    if (!isBlackKey(m)) keys.push(m);
  }
  return keys;
}

export function clampKeyRange(minMidi: number, maxMidi: number): [number, number] {
  // Always start and end on a white key, at least 15 white keys (~2 octaves),
  // supporting the full 88-key grand piano range (A0=21 .. C8=108).
  let low = Math.max(21, minMidi);
  let high = Math.min(108, maxMidi);
  while (isBlackKey(low) && low > 21) low--;
  while (isBlackKey(high) && high < 108) high++;
  while (getWhiteKeysInRange(low, high).length < 15) {
    if (low > 36) {
      low--;
      while (isBlackKey(low) && low > 21) low--;
    }
    if (getWhiteKeysInRange(low, high).length < 15 && high < 108) {
      high++;
      while (isBlackKey(high) && high < 108) high++;
    } else if (low <= 36 && high >= 108) {
      break;
    }
  }
  return [low, high];
}
