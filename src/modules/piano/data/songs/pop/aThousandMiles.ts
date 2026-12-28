import type { SongStepInput } from '../../songbookHelper';
import { assertBeat, mergeHandsToSteps, pushSeq, TimedEvent } from './_popSongUtils';

/**
 * Vanessa Carlton — A Thousand Miles (full 84-bar arrangement in original B major, 4/4).
 * Iconic leaping piano riff: B5–B5–A#5–F#5 / F#5–D#5–E5–D#5 over descending B–A#–G#–F#–E!
 *
 * Structure (84 bars = 336 beats):
 *  - Bars  1–8:  Intro (iconic B major piano riff ×2)
 *  - Bars  9–16: Verse 1 ("Making my way downtown...")
 *  - Bars 17–24: Pre-Chorus 1 ("Staring blankly ahead...")
 *  - Bars 25–32: Chorus 1 ("And I need you, and I miss you...")
 *  - Bars 33–36: Riff Return
 *  - Bars 37–44: Verse 2 ("It's always times like these...")
 *  - Bars 45–52: Pre-Chorus 2
 *  - Bars 53–60: Chorus 2
 *  - Bars 61–68: Bridge ("And I, I don't wanna let you know...")
 *  - Bars 69–72: Explosive Riff Build
 *  - Bars 73–80: Final Chorus (ff climax)
 *  - Bars 81–84: Outro (sparkling riff fading on bright B major chord)
 */

export const A_THOUSAND_MILES_FACIL_BPM = 88;
export const A_THOUSAND_MILES_INTERMEDIO_BPM = 94;
export const A_THOUSAND_MILES_AVANZADO_BPM = 98;

const TOTAL_BEATS = 84 * 4; // 336 beats

function buildRightHand(tier: 'facil' | 'medio' | 'dificil'): TimedEvent[] {
  const rh: TimedEvent[] = [];
  let b = 0;
  const rich = tier === 'dificil';
  const easy = tier === 'facil';

  const oct = (n: string) => (rich ? [n.replace(/\d$/, (d) => String(parseInt(d, 10) - 1)), n] : n);

  const pushIconicRiff4 = (vel: number, lyric?: string) => {
    for (let rep = 0; rep < 2; rep++) {
      // Bar 1: B5-B5-A#5-F#5 | F#5-D#5-E5-D#5 (sparkling syncopated signature riff!)
      b = pushSeq(rh, b, [
        [oct('B5'), 0.5, undefined, rep === 0 ? lyric : undefined, { velocity: vel + 0.08, staccato: true }],
        [oct('B5'), 0.5, undefined, undefined, { velocity: vel + 0.04, staccato: true }],
        [oct('A#5'), 0.5, undefined, undefined, { velocity: vel + 0.06, staccato: true }],
        [oct('F#5'), 0.5, undefined, undefined, { velocity: vel + 0.02, staccato: true }],
        ['F#5', 0.5, 4, undefined, { velocity: vel }],
        ['D#5', 0.5, 2, undefined, { velocity: vel - 0.02 }],
        ['E5', 0.5, 3, undefined, { velocity: vel + 0.02 }],
        ['D#5', 0.5, 2, undefined, { velocity: vel - 0.02 }]
      ]);
      // Bar 2: C#5-B4-B5-B5 | A#5-F#5-G#5-F#5
      b = pushSeq(rh, b, [
        ['C#5', 0.5, 2, undefined, { velocity: vel }],
        ['B4', 0.5, 1, undefined, { velocity: vel - 0.04 }],
        [oct('B5'), 0.5, undefined, undefined, { velocity: vel + 0.08, staccato: true }],
        [oct('B5'), 0.5, undefined, undefined, { velocity: vel + 0.04, staccato: true }],
        [oct('A#5'), 0.5, undefined, undefined, { velocity: vel + 0.06, staccato: true }],
        [oct('F#5'), 0.5, undefined, undefined, { velocity: vel + 0.02 }],
        [rep === 0 ? 'E5' : 'D#5', 1, 3, undefined, { velocity: vel }]
      ]);
      // Oops: count bar 2! 0.5*6 + 1 = 4.0 exact!
    }
  };

  const pushVerse8 = (vel: number, lyric: string) => {
    // 2 cycles of B - F#/A# - G#m - E ("Making my way downtown, walking fast, faces pass...")
    for (let rep = 0; rep < 2; rep++) {
      b = pushSeq(rh, b, [
        // Bar 1 (B): Making my way downtown
        ['D#5', 0.5, 3, rep === 0 ? lyric : undefined, { velocity: vel }],
        ['D#5', 0.5, 3, undefined, { velocity: vel - 0.02 }],
        ['D#5', 0.5, 3, undefined, { velocity: vel }],
        ['D#5', 0.5, 3, undefined, { velocity: vel + 0.02 }],
        ['C#5', 0.5, 2, undefined, { velocity: vel }],
        [rich ? ['D#4', 'B4'] : 'B4', 1.5, undefined, undefined, { velocity: vel - 0.02 }],
        // Bar 2 (F#/A#): walking fast, faces pass
        ['C#5', 0.5, 2, undefined, { velocity: vel }],
        ['C#5', 0.5, 2, undefined, { velocity: vel - 0.02 }],
        ['D#5', 0.5, 3, undefined, { velocity: vel + 0.02 }],
        ['C#5', 0.5, 2, undefined, { velocity: vel }],
        ['B4', 1, 1, undefined, { velocity: vel - 0.02 }],
        ['F#4', 1, 1, undefined, { velocity: vel - 0.04 }],
        // Bar 3 (G#m): and I'm homebound
        ['B4', 0.5, 2, undefined, { velocity: vel }],
        ['C#5', 0.5, 3, undefined, { velocity: vel + 0.02 }],
        ['D#5', 1, 4, undefined, { velocity: vel + 0.04 }],
        ['B4', 1, 2, undefined, { velocity: vel }],
        ['G#4', 1, 1, undefined, { velocity: vel - 0.04 }],
        // Bar 4 (E): piano echo sparkle
        [rich ? ['G#4', 'B4', 'E5'] : 'E5', 1, undefined, undefined, { velocity: vel + 0.04 }],
        ['D#5', 0.5, 3, undefined, { velocity: vel }],
        ['C#5', 0.5, 2, undefined, { velocity: vel - 0.02 }],
        ['B4', 2, 1, undefined, { velocity: vel - 0.04 }]
      ]);
    }
  };

  const pushPreChorus8 = (vel: number, lyric: string) => {
    for (let rep = 0; rep < 2; rep++) {
      b = pushSeq(rh, b, [
        // G#m -> F# -> E -> F# rising urgency
        ['D#5', 0.5, 3, rep === 0 ? lyric : undefined, { velocity: vel }],
        ['E5', 0.5, 4, undefined, { velocity: vel + 0.02 }],
        ['F#5', 1, 5, undefined, { velocity: vel + 0.06 }],
        ['D#5', 1, 3, undefined, { velocity: vel }],
        ['B4', 1, 1, undefined, { velocity: vel - 0.02 }],
        ['C#5', 0.5, 2, undefined, { velocity: vel }],
        ['D#5', 0.5, 3, undefined, { velocity: vel + 0.02 }],
        ['F#5', 1.5, 5, undefined, { velocity: vel + 0.06 }],
        ['D#5', 0.5, 3, undefined, { velocity: vel }],
        ['C#5', 1, 2, undefined, { velocity: vel - 0.02 }],
        [rich ? ['G#4', 'B4', 'E5'] : 'E5', 1, undefined, undefined, { velocity: vel + 0.04 }],
        ['F#5', 0.5, 4, undefined, { velocity: vel + 0.06 }],
        ['G#5', 1, 5, undefined, { velocity: vel + 0.08 }],
        ['F#5', 1.5, 4, undefined, { velocity: vel + 0.04 }],
        [rich ? ['A#4', 'C#5', 'F#5'] : 'F#5', 2, undefined, undefined, { velocity: vel + 0.06 }],
        ['E5', 1, 3, undefined, { velocity: vel + 0.02 }],
        ['D#5', 1, 2, undefined, { velocity: vel }]
      ]);
    }
  };

  const pushChorus8 = (vel: number, high: boolean, lyric: string) => {
    const hi = (n: string) => (high && rich ? [n.replace(/\d$/, (d) => String(parseInt(d, 10) - 1)), n] : n);
    // "And I need you, and I miss you, and now I wonder... if I could fall into the sky..."
    b = pushSeq(rh, b, [
      // Bar 1 (E): And I need you
      ['B4', 0.5, 1, lyric, { velocity: vel }],
      [hi('E5'), 0.5, undefined, undefined, { velocity: vel + 0.04 }],
      [hi('F#5'), 1, undefined, undefined, { velocity: vel + 0.06 }],
      [hi('G#5'), 2, undefined, undefined, { velocity: vel + 0.08 }],
      // Bar 2 (F#): and I miss you
      ['B4', 0.5, 1, undefined, { velocity: vel }],
      [hi('D#5'), 0.5, undefined, undefined, { velocity: vel + 0.04 }],
      [hi('E5'), 1, undefined, undefined, { velocity: vel + 0.06 }],
      [hi('F#5'), 2, undefined, undefined, { velocity: vel + 0.08 }],
      // Bar 3 (G#m): and now I won-
      ['B4', 0.5, 1, undefined, { velocity: vel }],
      [hi('G#5'), 1, undefined, undefined, { velocity: vel + 0.08 }],
      [hi('F#5'), 0.5, undefined, undefined, { velocity: vel + 0.04 }],
      [hi('E5'), 1, undefined, undefined, { velocity: vel + 0.02 }],
      [hi('D#5'), 1, undefined, undefined, { velocity: vel }],
      // Bar 4 (F#): -der
      [rich ? ['A#4', 'C#5', 'F#5'] : 'F#5', 2, undefined, undefined, { velocity: vel + 0.06 }],
      ['D#5', 1, 3, undefined, { velocity: vel + 0.02 }],
      ['C#5', 1, 2, undefined, { velocity: vel }],
      // Bar 5 (E): If I could fall into the sky
      ['B4', 0.5, 1, undefined, { velocity: vel }],
      ['E5', 0.5, 3, undefined, { velocity: vel + 0.04 }],
      ['F#5', 0.5, 4, undefined, { velocity: vel + 0.06 }],
      ['G#5', 1, 5, undefined, { velocity: vel + 0.08 }],
      ['F#5', 0.5, 4, undefined, { velocity: vel + 0.04 }],
      ['E5', 1, 3, undefined, { velocity: vel + 0.02 }],
      // Bar 6 (F#): do you think time would pass me by?
      ['F#5', 0.5, 4, undefined, { velocity: vel + 0.06 }],
      ['E5', 0.5, 3, undefined, { velocity: vel + 0.02 }],
      ['D#5', 1, 2, undefined, { velocity: vel }],
      ['C#5', 0.5, 1, undefined, { velocity: vel - 0.02 }],
      ['D#5', 1.5, 2, undefined, { velocity: vel + 0.02 }],
      // Bar 7 (G#m -> E): cause you know I'd walk a thousand miles
      [hi('B5'), 1, undefined, undefined, { velocity: vel + 0.1 }],
      [hi('A#5'), 0.5, undefined, undefined, { velocity: vel + 0.06 }],
      [hi('F#5'), 0.5, undefined, undefined, { velocity: vel + 0.04 }],
      ['E5', 1, 3, undefined, { velocity: vel + 0.02 }],
      ['D#5', 1, 2, undefined, { velocity: vel }],
      // Bar 8 (F# -> B): if I could just see you tonight
      [rich ? ['F#4', 'C#5', 'F#5'] : 'F#5', 1.5, undefined, undefined, { velocity: vel + 0.06 }],
      ['D#5', 0.5, 3, undefined, { velocity: vel + 0.02 }],
      [rich ? ['D#4', 'F#4', 'B4'] : 'B4', 2, undefined, undefined, { velocity: vel + 0.04 }]
    ]);
  };

  // Bars 1–8: Intro (iconic riff ×2)
  pushIconicRiff4(0.68, '🚗 Intro riff');
  pushIconicRiff4(0.72);
  assertBeat(b, 32, 'ThousandMiles bar 8');

  // Bars 9–16: Verse 1
  pushVerse8(0.64, '🎵 Making my way...');
  assertBeat(b, 64, 'ThousandMiles bar 16');

  // Bars 17–24: Pre-Chorus 1
  pushPreChorus8(0.7, '✨ Staring blankly...');
  assertBeat(b, 96, 'ThousandMiles bar 24');

  // Bars 25–32: Chorus 1
  pushChorus8(0.76, false, '🌟 And I need you!');
  assertBeat(b, 128, 'ThousandMiles bar 32');

  // Bars 33–36: Riff Return
  pushIconicRiff4(0.74, '🚗 Riff');
  assertBeat(b, 144, 'ThousandMiles bar 36');

  // Bars 37–44: Verse 2
  pushVerse8(0.66, '🎵 Estrofa 2');
  assertBeat(b, 176, 'ThousandMiles bar 44');

  // Bars 45–52: Pre-Chorus 2
  pushPreChorus8(0.72, '✨ Pre-estribillo');
  assertBeat(b, 208, 'ThousandMiles bar 52');

  // Bars 53–60: Chorus 2
  pushChorus8(0.8, true, '🌟 And I miss you!');
  assertBeat(b, 240, 'ThousandMiles bar 60');

  // Bars 61–68: Bridge ("And I, I don't wanna let you know...")
  for (let rep = 0; rep < 2; rep++) {
    const v = 0.76 + rep * 0.06;
    b = pushSeq(rh, b, [
      [oct('B5'), 1.5, undefined, rep === 0 ? '🌉 Puente' : undefined, { velocity: v + 0.08 }],
      ['G#5', 0.5, 3, undefined, { velocity: v + 0.02 }],
      ['F#5', 1, 2, undefined, { velocity: v }],
      ['D#5', 1, 1, undefined, { velocity: v - 0.02 }],
      [oct('C#6'), 1.5, undefined, undefined, { velocity: v + 0.1 }],
      ['B5', 0.5, 4, undefined, { velocity: v + 0.04 }],
      ['G#5', 1, 3, undefined, { velocity: v + 0.02 }],
      ['F#5', 1, 2, undefined, { velocity: v }],
      [oct('D#6'), 1.5, undefined, undefined, { velocity: v + 0.1 }],
      ['C#6', 0.5, 4, undefined, { velocity: v + 0.06 }],
      ['B5', 1, 3, undefined, { velocity: v + 0.02 }],
      ['G#5', 1, 1, undefined, { velocity: v }],
      [rich ? ['F#4', 'A#4', 'F#5'] : 'F#5', 2, undefined, undefined, { velocity: v + 0.06 }],
      ['E5', 1, 3, undefined, { velocity: v + 0.02 }],
      ['D#5', 1, 2, undefined, { velocity: v }]
    ]);
  }
  assertBeat(b, 272, 'ThousandMiles bar 68');

  // Bars 69–72: Explosive Riff Build
  pushIconicRiff4(0.84, '⚡ ¡Riff!');
  assertBeat(b, 288, 'ThousandMiles bar 72');

  // Bars 73–80: Final Chorus
  pushChorus8(0.88, true, '🔥 ¡Estribillo final!');
  assertBeat(b, 320, 'ThousandMiles bar 80');

  // Bars 81–84: Outro (sparkling riff -> bright B major chord)
  b = pushSeq(rh, b, [
    [oct('B5'), 0.5, undefined, '🌸 Final', { velocity: 0.72, staccato: true }],
    [oct('B5'), 0.5, undefined, undefined, { velocity: 0.68, staccato: true }],
    [oct('A#5'), 0.5, undefined, undefined, { velocity: 0.68, staccato: true }],
    [oct('F#5'), 0.5, undefined, undefined, { velocity: 0.64 }],
    ['F#5', 0.5, 4, undefined, { velocity: 0.62 }],
    ['D#5', 0.5, 2, undefined, { velocity: 0.58 }],
    ['E5', 0.5, 3, undefined, { velocity: 0.58 }],
    ['D#5', 0.5, 2, undefined, { velocity: 0.54 }],
    ['C#5', 1, 2, undefined, { velocity: 0.54 }],
    ['B4', 1, 1, undefined, { velocity: 0.5 }],
    ['F#4', 1, 1, undefined, { velocity: 0.48 }],
    ['D#4', 1, 1, undefined, { velocity: 0.44 }],
    ['B4', 2, 3, undefined, { velocity: 0.5 }],
    ['F#4', 2, 1, undefined, { velocity: 0.46 }],
    [rich ? ['B4', 'D#5', 'F#5', 'B5'] : ['D#5', 'F#5', 'B5'], 4, undefined, '✨ ¡Brava!', { velocity: 0.56, pedal: true }]
  ]);
  assertBeat(b, TOTAL_BEATS, 'ThousandMiles bar 84');
  void easy;

  return rh;
}

function buildLeftHand(tier: 'medio' | 'dificil'): TimedEvent[] {
  const lh: TimedEvent[] = [];
  let b = 0;
  const hard = tier === 'dificil';

  const octOrSingle = (lo: string, hi: string) => (hard ? [lo, hi] : hi);

  const pushRiffLh4 = (vel: number) => {
    for (let rep = 0; rep < 2; rep++) {
      // Descending classic bassline B - A# - G# - F# - E!
      b = pushSeq(lh, b, [
        [octOrSingle('B1', 'B2'), 2, undefined, undefined, { velocity: vel + 0.04, pedal: true }],
        [octOrSingle('A#1', 'A#2'), 2, undefined, undefined, { velocity: vel + 0.02, pedal: true }],
        [octOrSingle('G#1', 'G#2'), 2, undefined, undefined, { velocity: vel, pedal: true }],
        [octOrSingle('E2', 'E3'), 2, undefined, undefined, { velocity: vel, pedal: true }]
      ]);
    }
  };

  const pushVerseLh8 = (vel: number) => {
    for (let rep = 0; rep < 2; rep++) {
      b = pushSeq(lh, b, [
        [octOrSingle('B1', 'B2'), 2, undefined, undefined, { velocity: vel, pedal: true }],
        ['F#2', 2, 3, undefined, { velocity: vel - 0.06 }],
        [octOrSingle('A#1', 'A#2'), 2, undefined, undefined, { velocity: vel, pedal: true }],
        ['F#2', 2, 3, undefined, { velocity: vel - 0.06 }],
        [octOrSingle('G#1', 'G#2'), 2, undefined, undefined, { velocity: vel, pedal: true }],
        ['D#2', 2, 4, undefined, { velocity: vel - 0.06 }],
        [octOrSingle('E2', 'E3'), 2, undefined, undefined, { velocity: vel, pedal: true }],
        ['B2', 2, 2, undefined, { velocity: vel - 0.06 }]
      ]);
    }
  };

  const pushPreChorusLh8 = (vel: number) => {
    for (let rep = 0; rep < 2; rep++) {
      b = pushSeq(lh, b, [
        [octOrSingle('G#1', 'G#2'), 2, undefined, undefined, { velocity: vel, pedal: true }],
        ['D#3', 2, 1, undefined, { velocity: vel - 0.06 }],
        [octOrSingle('F#1', 'F#2'), 2, undefined, undefined, { velocity: vel, pedal: true }],
        ['C#3', 2, 1, undefined, { velocity: vel - 0.06 }],
        [octOrSingle('E2', 'E3'), 2, undefined, undefined, { velocity: vel, pedal: true }],
        ['B2', 2, 2, undefined, { velocity: vel - 0.06 }],
        [octOrSingle('F#1', 'F#2'), 2, undefined, undefined, { velocity: vel + 0.02, pedal: true }],
        ['C#3', 2, 1, undefined, { velocity: vel - 0.04 }]
      ]);
    }
  };

  const pushChorusLh8 = (vel: number) => {
    for (let rep = 0; rep < 2; rep++) {
      b = pushSeq(lh, b, [
        [octOrSingle('E2', 'E3'), 1, undefined, undefined, { velocity: vel + 0.04, pedal: true }],
        ['B2', 1, 2, undefined, { velocity: vel - 0.04 }],
        ['E3', 1, 1, undefined, { velocity: vel }],
        ['B2', 1, 2, undefined, { velocity: vel - 0.04 }],
        [octOrSingle('F#1', 'F#2'), 1, undefined, undefined, { velocity: vel + 0.04, pedal: true }],
        ['C#3', 1, 1, undefined, { velocity: vel - 0.04 }],
        ['F#2', 1, 3, undefined, { velocity: vel }],
        ['C#3', 1, 1, undefined, { velocity: vel - 0.04 }],
        [octOrSingle('G#1', 'G#2'), 2, undefined, undefined, { velocity: vel + 0.04, pedal: true }],
        ['D#2', 2, 3, undefined, { velocity: vel - 0.04 }],
        [rep === 0 ? octOrSingle('F#1', 'F#2') : octOrSingle('B1', 'B2'), 2, undefined, undefined, { velocity: vel + 0.04, pedal: true }],
        [rep === 0 ? 'C#3' : 'F#2', 2, 1, undefined, { velocity: vel - 0.04 }]
      ]);
    }
  };

  pushRiffLh4(0.6); // 1–4
  pushRiffLh4(0.64); // 5–8
  pushVerseLh8(0.56); // 9–16
  pushPreChorusLh8(0.62); // 17–24
  pushChorusLh8(0.7); // 25–32
  pushRiffLh4(0.68); // 33–36
  pushVerseLh8(0.58); // 37–44
  pushPreChorusLh8(0.64); // 45–52
  pushChorusLh8(0.74); // 53–60
  pushPreChorusLh8(0.72); // 61–68 Bridge
  pushRiffLh4(0.76); // 69–72
  pushChorusLh8(0.8); // 73–80 Final Chorus
  // Outro 81–84
  b = pushSeq(lh, b, [
    [octOrSingle('B1', 'B2'), 2, undefined, undefined, { velocity: 0.56, pedal: true }],
    [octOrSingle('A#1', 'A#2'), 2, undefined, undefined, { velocity: 0.52, pedal: true }],
    [octOrSingle('G#1', 'G#2'), 4, undefined, undefined, { velocity: 0.48, pedal: true }],
    [octOrSingle('E2', 'E3'), 4, undefined, undefined, { velocity: 0.46, pedal: true }],
    [hard ? ['B1', 'F#2', 'B2'] : ['B2', 'F#3'], 4, undefined, undefined, { velocity: 0.5, pedal: true }]
  ]);
  assertBeat(b, TOTAL_BEATS, 'ThousandMiles LH bar 84');

  return lh;
}

export const A_THOUSAND_MILES_FACIL_ITEMS: SongStepInput[] = mergeHandsToSteps(
  buildRightHand('facil'),
  [],
  TOTAL_BEATS,
  { forceDefaultHand: 'right' }
);
export const A_THOUSAND_MILES_INTERMEDIO_ITEMS: SongStepInput[] = mergeHandsToSteps(
  buildRightHand('medio'),
  buildLeftHand('medio'),
  TOTAL_BEATS
);
export const A_THOUSAND_MILES_AVANZADO_ITEMS: SongStepInput[] = mergeHandsToSteps(
  buildRightHand('dificil'),
  buildLeftHand('dificil'),
  TOTAL_BEATS
);
