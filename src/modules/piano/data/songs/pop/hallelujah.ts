import type { SongStepInput } from '../../songbookHelper';
import { assertBeat, mergeHandsToSteps, pushSeq, TimedEvent } from './_popSongUtils';

/**
 * Leonard Cohen — Hallelujah (full 100-bar arrangement in original C major / A minor, 6/8).
 * Note: In `timeSignature: [6, 8]`, 1 beat unit = 1 eighth note (6 units per bar).
 * Iconic progression:
 *   Verse (12 bars): C - Am - C - Am | F - G - C - G | C - F/G - Am - F - G - E7 - Am
 *   Chorus (8 bars): F - F - Am - Am | F - F - C - G/C
 *
 * Structure (100 bars of 6/8 = 600 eighth-note beats):
 *  - Bars  1–4:   Intro (swaying C–Am–C–Am 6/8 broken-chord arpeggio)
 *  - Bars  5–16:  Verse 1 ("Now I've heard there was a secret chord...")
 *  - Bars 17–24:  Chorus 1 ("Hallelujah...")
 *  - Bars 25–36:  Verse 2 ("Your faith was strong but you needed proof...")
 *  - Bars 37–44:  Chorus 2 (warm thirds & rolling bass)
 *  - Bars 45–56:  Verse 3 ("Baby I've been here before...")
 *  - Bars 57–64:  Chorus 3 (building f climax)
 *  - Bars 65–76:  Verse 4 ("I did my best, it wasn't much...")
 *  - Bars 77–84:  Final Chorus A (ff soaring octaves)
 *  - Bars 85–92:  Final Chorus B (tender p echo)
 *  - Bars 93–100: Outro (C–Am–F–G–C glowing final cadence)
 */

export const HALLELUJAH_FACIL_BPM = 152;
export const HALLELUJAH_INTERMEDIO_BPM = 164;
export const HALLELUJAH_AVANZADO_BPM = 172;

const TOTAL_BEATS = 100 * 6; // 600 eighth-note beats

type HallChord = 'C' | 'Am' | 'F' | 'G' | 'E7';

const HALL_ARP: Record<HallChord, [string, string, string, string]> = {
  C: ['C2', 'G2', 'C3', 'E3'],
  Am: ['A1', 'E2', 'A2', 'C3'],
  F: ['F2', 'C3', 'F3', 'A3'],
  G: ['G2', 'D3', 'G3', 'B3'],
  E7: ['E2', 'B2', 'E3', 'G#3']
};

function pushHallLhBar(
  lh: TimedEvent[],
  beat: number,
  chord: HallChord,
  style: 'med' | 'hard' | 'soft' | 'dry',
  vel: number
): number {
  const [r, fif, oct, thd] = HALL_ARP[chord];
  if (style === 'dry') {
    return pushSeq(lh, beat, [
      [oct, 3, 1, undefined, { velocity: vel, pedal: false }],
      [fif, 3, 3, undefined, { velocity: vel - 0.08, pedal: false }]
    ]);
  }
  if (style === 'soft') {
    return pushSeq(lh, beat, [
      [oct, 3, 2, undefined, { velocity: vel, pedal: true }],
      [fif, 3, 4, undefined, { velocity: vel - 0.08 }]
    ]);
  }
  if (style === 'med') {
    return pushSeq(lh, beat, [
      [oct, 1, 5, undefined, { velocity: vel, pedal: true }],
      [fif, 1, 3, undefined, { velocity: vel - 0.08 }],
      [thd, 1, 1, undefined, { velocity: vel - 0.04 }],
      [oct, 1, 5, undefined, { velocity: vel - 0.02 }],
      [fif, 1, 3, undefined, { velocity: vel - 0.08 }],
      [thd, 1, 1, undefined, { velocity: vel - 0.04 }]
    ]);
  }
  // hard: deep resonant 6/8 rolling waltz
  return pushSeq(lh, beat, [
    [r, 1, 5, undefined, { velocity: vel + 0.06, pedal: true }],
    [fif, 1, 3, undefined, { velocity: vel - 0.04 }],
    [oct, 1, 2, undefined, { velocity: vel }],
    [thd, 1, 1, undefined, { velocity: vel + 0.02 }],
    [oct, 1, 2, undefined, { velocity: vel - 0.02 }],
    [fif, 1, 3, undefined, { velocity: vel - 0.06 }]
  ]);
}

function buildRightHand(tier: 'facil' | 'medio' | 'dificil'): TimedEvent[] {
  const rh: TimedEvent[] = [];
  let b = 0;
  const rich = tier === 'dificil';
  const easy = tier === 'facil';

  const hiOct = (n: string, en: boolean) =>
    en && rich ? [n.replace(/\d$/, (d) => String(parseInt(d, 10) - 1)), n] : n;

  const pDown = easy ? { pedal: false } : {};
  const pushIntro4 = (vel: number, lyric?: string) => {
    const shapes: Array<[string, string, string]> = [
      ['E4', 'G4', 'C5'],
      ['E4', 'A4', 'C5'],
      ['E4', 'G4', 'C5'],
      ['E4', 'A4', 'C5']
    ];
    shapes.forEach(([lo, mid, hi], idx) => {
      b = pushSeq(rh, b, [
        [lo, 1, 1, idx === 0 ? lyric : undefined, { velocity: vel - 0.04, ...pDown }],
        [mid, 1, 2, undefined, { velocity: vel - 0.02 }],
        [hi, 1, 4, undefined, { velocity: vel + 0.02 }],
        [mid, 1, 2, undefined, { velocity: vel - 0.04 }],
        [lo, 1, 1, undefined, { velocity: vel - 0.04 }],
        [mid, 1, 2, undefined, { velocity: vel - 0.02 }]
      ]);
    });
  };

  const pushVerse12 = (vel: number, lyric: string) => {
    // Authentic 12-bar verse melody in C major (E4..E5 comfortable treble register!)
    b = pushSeq(rh, b, [
      // Bar 1 (C): Heard there was a
      ['E4', 1, 1, lyric, { velocity: vel, ...pDown }],
      ['G4', 1, 2, undefined, { velocity: vel + 0.02 }],
      ['G4', 1, 2, undefined, { velocity: vel + 0.02 }],
      ['G4', 1, 2, undefined, { velocity: vel }],
      ['G4', 2, 2, undefined, { velocity: vel + 0.02 }],
      // Bar 2 (Am): secret chord
      ['A4', 2, 3, undefined, { velocity: vel + 0.04, ...pDown }],
      ['A4', 1, 3, undefined, { velocity: vel }],
      [rich ? ['E4', 'A4'] : 'A4', 3, undefined, undefined, { velocity: vel + 0.02 }],
      // Bar 3 (C): David played to
      ['E4', 1, 1, undefined, { velocity: vel, ...pDown }],
      ['G4', 1, 2, undefined, { velocity: vel + 0.02 }],
      ['G4', 1, 2, undefined, { velocity: vel + 0.02 }],
      ['G4', 1, 2, undefined, { velocity: vel }],
      ['G4', 2, 2, undefined, { velocity: vel + 0.02 }],
      // Bar 4 (Am): please the Lord
      ['A4', 2, 3, undefined, { velocity: vel + 0.04, ...pDown }],
      ['A4', 1, 3, undefined, { velocity: vel }],
      [rich ? ['E4', 'A4'] : 'A4', 3, undefined, undefined, { velocity: vel + 0.02 }],
      // Bar 5 (F): But you don't really care for
      ['A4', 1, 3, undefined, { velocity: vel + 0.02, ...pDown }],
      ['C5', 1, 5, undefined, { velocity: vel + 0.06 }],
      ['C5', 1, 5, undefined, { velocity: vel + 0.04 }],
      ['C5', 1, 5, undefined, { velocity: vel + 0.04 }],
      ['C5', 2, 5, undefined, { velocity: vel + 0.04 }],
      // Bar 6 (G): music, do you?
      ['B4', 2, 4, undefined, { velocity: vel + 0.04, ...pDown }],
      ['B4', 1, 4, undefined, { velocity: vel }],
      ['A4', 1, 3, undefined, { velocity: vel }],
      ['G4', 2, 2, undefined, { velocity: vel - 0.02 }],
      // Bar 7–8 (C -> G): It goes like this
      [rich ? ['E4', 'G4', 'C5'] : 'G4', 3, undefined, undefined, { velocity: vel + 0.02, ...pDown }],
      ['G4', 1, 2, undefined, { velocity: vel }],
      ['A4', 1, 3, undefined, { velocity: vel + 0.02 }],
      ['B4', 1, 4, undefined, { velocity: vel + 0.04 }],
      [rich ? ['D4', 'G4', 'B4'] : 'B4', 6, undefined, undefined, { velocity: vel + 0.02, ...pDown }],
      // Bar 9 (C): the fourth, the fifth
      [rich ? ['E4', 'G4', 'C5'] : 'C5', 2, undefined, undefined, { velocity: vel + 0.06, ...pDown }],
      ['C5', 1, 4, undefined, { velocity: vel + 0.02 }],
      [rich ? ['F4', 'A4', 'D5'] : 'D5', 3, undefined, undefined, { velocity: vel + 0.08 }],
      // Bar 10 (Am): the minor fall, the
      [rich ? ['E4', 'A4', 'C5'] : 'C5', 2, undefined, undefined, { velocity: vel + 0.06, ...pDown }],
      ['C5', 1, 4, undefined, { velocity: vel + 0.02 }],
      ['D5', 2, 5, undefined, { velocity: vel + 0.06 }],
      ['D5', 1, 5, undefined, { velocity: vel + 0.04 }],
      // Bar 11 (F -> G -> E7): major lift, baffled king composing
      [rich ? ['F4', 'A4', 'C5'] : 'C5', 2, undefined, undefined, { velocity: vel + 0.06, ...pDown }],
      ['D5', 1, 5, undefined, { velocity: vel + 0.06 }],
      [rich ? ['G#4', 'B4', 'E5'] : 'E5', 3, undefined, undefined, { velocity: vel + 0.1 }],
      // Bar 12 (Am): Hallelujah!
      ['E5', 2, 5, undefined, { velocity: vel + 0.08, ...pDown }],
      ['D5', 1, 4, undefined, { velocity: vel + 0.04 }],
      ['C5', 3, 3, undefined, { velocity: vel + 0.02 }]
    ]);
  };

  const pushChorus8 = (vel: number, oct: boolean, lyric: string) => {
    // 8 bars: F - F - Am - Am | F - F - C - G/C
    b = pushSeq(rh, b, [
      // Bars 1–2 (F): Hallelujah
      ['E4', 1, 1, lyric, { velocity: vel, ...pDown }],
      ['G4', 1, 2, undefined, { velocity: vel + 0.02 }],
      [hiOct('A4', oct), 4, undefined, undefined, { velocity: vel + 0.08 }],
      [rich ? ['F4', 'A4', 'C5'] : 'A4', 4, undefined, undefined, { velocity: vel + 0.06, ...pDown }],
      ['G4', 2, 2, undefined, { velocity: vel }],
      // Bars 3–4 (Am): Hallelujah
      ['E4', 1, 1, undefined, { velocity: vel, ...pDown }],
      ['G4', 1, 2, undefined, { velocity: vel + 0.02 }],
      [hiOct('G4', oct), 4, undefined, undefined, { velocity: vel + 0.04 }],
      [rich ? ['E4', 'A4'] : 'E4', 6, undefined, undefined, { velocity: vel }],
      // Bars 5–6 (F): Hallelujah
      ['E4', 1, 1, undefined, { velocity: vel, ...pDown }],
      ['G4', 1, 2, undefined, { velocity: vel + 0.02 }],
      [hiOct('A4', oct), 4, undefined, undefined, { velocity: vel + 0.08 }],
      [rich ? ['F4', 'A4', 'C5'] : 'A4', 4, undefined, undefined, { velocity: vel + 0.06, ...pDown }],
      ['G4', 2, 2, undefined, { velocity: vel }],
      // Bars 7–8 (C -> G -> C): Hallelujah!
      [hiOct('G4', oct), 2, undefined, undefined, { velocity: vel + 0.04, ...pDown }],
      ['F4', 1, 2, undefined, { velocity: vel + 0.02 }],
      ['E4', 2, 1, undefined, { velocity: vel }],
      ['D4', 1, 1, undefined, { velocity: vel - 0.02 }],
      [rich ? ['E4', 'G4', 'C5'] : 'E4', 6, undefined, undefined, { velocity: vel + 0.04, ...pDown }]
    ]);
  };

  // Bars 1–4: Intro
  pushIntro4(0.5, '🕯️ Intro');
  assertBeat(b, 24, 'Hallelujah bar 4');

  // Bars 5–16: Verse 1
  pushVerse12(0.58, '🎵 Secret chord');
  assertBeat(b, 96, 'Hallelujah bar 16');

  // Bars 17–24: Chorus 1
  pushChorus8(0.68, false, '🌟 Hallelujah');
  assertBeat(b, 144, 'Hallelujah bar 24');

  // Bars 25–36: Verse 2
  pushVerse12(0.62, '🎵 Estrofa 2');
  assertBeat(b, 216, 'Hallelujah bar 36');

  // Bars 37–44: Chorus 2
  pushChorus8(0.74, false, '🌟 Hallelujah');
  assertBeat(b, 264, 'Hallelujah bar 44');

  // Bars 45–56: Verse 3
  pushVerse12(0.68, '🎵 Estrofa 3');
  assertBeat(b, 336, 'Hallelujah bar 56');

  // Bars 57–64: Chorus 3
  pushChorus8(0.8, true, '🌟 ¡Hallelujah!');
  assertBeat(b, 384, 'Hallelujah bar 64');

  // Bars 65–76: Verse 4 ("I did my best...")
  pushVerse12(0.6, '🎵 Estrofa 4');
  assertBeat(b, 456, 'Hallelujah bar 76');

  // Bars 77–84: Final Chorus A (ff soaring!)
  pushChorus8(0.86, true, '🔥 ¡Hallelujah final!');
  assertBeat(b, 504, 'Hallelujah bar 84');

  // Bars 85–92: Final Chorus B (tender pp echo!)
  pushChorus8(0.5, false, '💫 Eco suave...');
  assertBeat(b, 552, 'Hallelujah bar 92');

  // Bars 93–100: Outro (8 bars swaying C - Am - F - G - C)
  b = pushSeq(rh, b, [
    ['E4', 2, 1, '🌙 Final', { velocity: 0.44, ...pDown }],
    ['G4', 2, 2, undefined, { velocity: 0.42 }],
    ['C5', 2, 5, undefined, { velocity: 0.46 }],
    ['C5', 3, 5, undefined, { velocity: 0.44, ...pDown }],
    ['A4', 3, 3, undefined, { velocity: 0.4 }],
    ['A4', 3, 3, undefined, { velocity: 0.4, ...pDown }],
    ['F4', 3, 1, undefined, { velocity: 0.38 }],
    ['G4', 3, 2, undefined, { velocity: 0.38, ...pDown }],
    ['E4', 3, 1, undefined, { velocity: 0.36 }],
    ['D4', 3, 1, undefined, { velocity: 0.36, ...pDown }],
    ['C4', 3, 1, undefined, { velocity: 0.34 }],
    ['E4', 6, 2, undefined, { velocity: 0.38, ...pDown }],
    ['G4', 6, 3, undefined, { velocity: 0.38, ...pDown }],
    [rich ? ['E4', 'G4', 'C5', 'E5'] : ['E4', 'G4', 'C5'], 6, undefined, '✨ ¡Brava!', { velocity: 0.44, pedal: true }]
  ]);
  assertBeat(b, TOTAL_BEATS, 'Hallelujah bar 100');

  return rh;
}

function buildLeftHand(tier: 'medio' | 'dificil'): TimedEvent[] {
  const lh: TimedEvent[] = [];
  let b = 0;
  const hard = tier === 'dificil';
  const st: 'med' | 'hard' = hard ? 'hard' : 'med';

  const pushVerseLh12 = (vel: number) => {
    const prog: HallChord[] = ['C', 'Am', 'C', 'Am', 'F', 'G', 'C', 'G', 'C', 'Am', 'E7', 'Am'];
    prog.forEach((c) => {
      b = pushHallLhBar(lh, b, c, st, vel);
    });
  };
  const pushChorusLh8 = (vel: number) => {
    const prog: HallChord[] = ['F', 'F', 'Am', 'Am', 'F', 'F', 'G', 'C'];
    prog.forEach((c) => {
      b = pushHallLhBar(lh, b, c, st, vel);
    });
  };

  // Intro 1–4
  (['C', 'Am', 'C', 'Am'] as HallChord[]).forEach((c) => {
    b = pushHallLhBar(lh, b, c, 'soft', 0.44);
  });
  pushVerseLh12(0.52); // 5–16
  pushChorusLh8(0.62); // 17–24
  pushVerseLh12(0.56); // 25–36
  pushChorusLh8(0.68); // 37–44
  pushVerseLh12(0.62); // 45–56
  pushChorusLh8(0.74); // 57–64
  pushVerseLh12(0.54); // 65–76
  pushChorusLh8(0.8); // 77–84
  pushChorusLh8(0.46); // 85–92
  // Outro 93–100
  (['C', 'Am', 'F', 'G', 'C', 'F', 'G'] as HallChord[]).forEach((c) => {
    b = pushHallLhBar(lh, b, c, 'soft', 0.38);
  });
  b = pushSeq(lh, b, [
    [hard ? ['C2', 'G2', 'C3'] : ['C3', 'G3'], 6, undefined, undefined, { velocity: 0.4, pedal: true }]
  ]);
  assertBeat(b, TOTAL_BEATS, 'Hallelujah LH bar 100');

  return lh;
}

export const HALLELUJAH_FACIL_ITEMS: SongStepInput[] = mergeHandsToSteps(
  buildRightHand('facil'),
  [],
  TOTAL_BEATS,
  { forceDefaultHand: 'right' }
);
export const HALLELUJAH_INTERMEDIO_ITEMS: SongStepInput[] = mergeHandsToSteps(
  buildRightHand('medio'),
  buildLeftHand('medio'),
  TOTAL_BEATS
);
export const HALLELUJAH_AVANZADO_ITEMS: SongStepInput[] = mergeHandsToSteps(
  buildRightHand('dificil'),
  buildLeftHand('dificil'),
  TOTAL_BEATS
);
