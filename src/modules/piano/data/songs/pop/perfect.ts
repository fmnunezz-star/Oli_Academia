import type { SongStepInput } from '../../songbookHelper';
import { assertBeat, mergeHandsToSteps, pushSeq, TimedEvent } from './_popSongUtils';

/**
 * Ed Sheeran — Perfect (full 108-bar arrangement in original Ab major, 6/8 waltz feel).
 * Note: In `timeSignature: [6, 8]`, 1 beat unit = 1 eighth note (6 units per bar).
 * Progression: Ab — Fm — Db — Eb (verse/pre) | Fm — Db — Ab — Eb (chorus).
 *
 * Structure (108 bars of 6/8 = 648 eighth-note beats):
 *  - Bars   1–4:   Intro (gentle Ab rocking 6/8 arpeggio)
 *  - Bars   5–20:  Verse 1 ("I found a love for me...")
 *  - Bars  21–28:  Pre-Chorus 1 ("I never knew you were the someone...")
 *  - Bars  29–44:  Chorus 1 ("Baby, I'm dancing in the dark...")
 *  - Bars  45–48:  Interlude (tender rocking turnaround)
 *  - Bars  49–64:  Verse 2 ("Well I found a woman...")
 *  - Bars  65–72:  Pre-Chorus 2
 *  - Bars  73–88:  Chorus 2 (full lush chorus)
 *  - Bars  89–96:  Bridge / Emotional Swell
 *  - Bars  97–104: Final Chorus ("Darling, you look perfect tonight")
 *  - Bars 105–108: Outro (whispered Ab major resolve)
 */

export const PERFECT_FACIL_BPM = 168;
export const PERFECT_INTERMEDIO_BPM = 180;
export const PERFECT_AVANZADO_BPM = 189;

const TOTAL_BEATS = 108 * 6; // 648 eighth-note beats

type PerfChord = 'Ab' | 'Fm' | 'Db' | 'Eb';

const ARP_68: Record<PerfChord, [string, string, string, string]> = {
  Ab: ['Ab2', 'Eb3', 'Ab3', 'C4'],
  Fm: ['F2', 'C3', 'F3', 'Ab3'],
  Db: ['Db2', 'Ab2', 'Db3', 'F3'],
  Eb: ['Eb2', 'Bb2', 'Eb3', 'G3']
};

function pushLh68(
  lh: TimedEvent[],
  beat: number,
  chord: PerfChord,
  style: 'med' | 'hard' | 'soft' | 'dry',
  vel: number
): number {
  const [r, fif, oct, thd] = ARP_68[chord];
  if (style === 'dry') {
    return pushSeq(lh, beat, [
      [oct, 3, 1, undefined, { velocity: vel, pedal: false }],
      [fif, 3, 3, undefined, { velocity: vel - 0.08, pedal: false }]
    ]);
  }
  if (style === 'soft') {
    return pushSeq(lh, beat, [
      [r, 3, 5, undefined, { velocity: vel, pedal: true }],
      [fif, 3, 2, undefined, { velocity: vel - 0.08 }]
    ]);
  }
  if (style === 'med') {
    return pushSeq(lh, beat, [
      [r, 1, 5, undefined, { velocity: vel, pedal: true }],
      [fif, 1, 3, undefined, { velocity: vel - 0.08 }],
      [oct, 1, 1, undefined, { velocity: vel - 0.04 }],
      [fif, 1, 3, undefined, { velocity: vel - 0.08 }],
      [oct, 1, 1, undefined, { velocity: vel - 0.04 }],
      [fif, 1, 3, undefined, { velocity: vel - 0.08 }]
    ]);
  }
  // hard: full concert rolling 6/8 waltz (low root -> fifth -> octave -> third -> octave -> fifth)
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

  const pushRockIntro4 = (vel: number, lyric?: string) => {
    const chords: Array<[string, string, string]> = [
      ['Eb4', 'Ab4', 'C5'],
      ['Eb4', 'Ab4', 'C5'],
      ['Eb4', 'Ab4', 'C5'],
      ['Eb4', 'G4', 'Bb4']
    ];
    chords.forEach(([lo, mid, hi], idx) => {
      b = pushSeq(rh, b, [
        [lo, 1, 1, idx === 0 ? lyric : undefined, { velocity: vel - 0.04, ...(easy ? { pedal: idx === 3 ? false : true } : {}) }],
        [mid, 1, 2, undefined, { velocity: vel - 0.02 }],
        [hi, 1, 4, undefined, { velocity: vel + 0.02 }],
        [mid, 1, 2, undefined, { velocity: vel - 0.04 }],
        [hi, 1, 4, undefined, { velocity: vel }],
        [mid, 1, 2, undefined, { velocity: vel - 0.04 }]
      ]);
    });
  };

  const pDown = easy ? { pedal: false } : {};
  const pushVerse16 = (vel: number, lyric: string) => {
    // 2 × 8 bars of Ab - Ab - Fm - Fm - Db - Db - Eb - Eb (classic slow 6/8 phrasing!)
    for (let rep = 0; rep < 2; rep++) {
      b = pushSeq(rh, b, [
        // Bars 1–2 (Ab): I found a love for me
        ['Ab4', 2, 1, rep === 0 ? lyric : undefined, { velocity: vel, ...pDown }],
        ['Bb4', 1, 2, undefined, { velocity: vel + 0.02 }],
        ['C5', 2, 3, undefined, { velocity: vel + 0.04 }],
        ['Bb4', 1, 2, undefined, { velocity: vel }],
        ['Ab4', 6, 1, undefined, { velocity: vel - 0.02, ...(easy ? { pedal: true } : {}) }],
        // Bars 3–4 (Fm): darling just dive right in
        ['Ab4', 1, 1, undefined, { velocity: vel, ...pDown }],
        ['Bb4', 1, 2, undefined, { velocity: vel + 0.02 }],
        ['C5', 1, 3, undefined, { velocity: vel + 0.04 }],
        ['C5', 2, 3, undefined, { velocity: vel + 0.04 }],
        ['Bb4', 1, 2, undefined, { velocity: vel }],
        ['Ab4', 6, 1, undefined, { velocity: vel - 0.02 }],
        // Bars 5–6 (Db): and follow my lead
        ['G4', 1, 1, undefined, { velocity: vel - 0.02, ...pDown }],
        ['Ab4', 1, 2, undefined, { velocity: vel }],
        ['Bb4', 2, 3, undefined, { velocity: vel + 0.04 }],
        ['Ab4', 2, 2, undefined, { velocity: vel }],
        [rich ? ['F4', 'Ab4', 'Db5'] : 'Ab4', 6, undefined, undefined, { velocity: vel }],
        // Bars 7–8 (Eb): breathe & cadence
        ['Bb4', 2, 3, undefined, { velocity: vel + 0.02, ...pDown }],
        ['Ab4', 1, 2, undefined, { velocity: vel }],
        ['G4', 3, 1, undefined, { velocity: vel - 0.02 }],
        [rich ? ['G4', 'Bb4', 'Eb5'] : 'Bb4', 6, undefined, undefined, { velocity: vel - 0.02 }]
      ]);
    }
  };

  const pushPreChorus8 = (vel: number, lyric: string) => {
    b = pushSeq(rh, b, [
      // Bars 1–2 (Ab)
      [rich ? ['Eb4', 'Ab4', 'C5'] : 'C5', 2, undefined, lyric, { velocity: vel + 0.04, ...pDown }],
      ['Db5', 1, 4, undefined, { velocity: vel + 0.06 }],
      ['Eb5', 3, 5, undefined, { velocity: vel + 0.08 }],
      ['C5', 6, 3, undefined, { velocity: vel + 0.02 }],
      // Bars 3–4 (Fm)
      [rich ? ['F4', 'Ab4', 'C5'] : 'C5', 2, undefined, undefined, { velocity: vel + 0.04, ...pDown }],
      ['Bb4', 1, 2, undefined, { velocity: vel }],
      ['Ab4', 3, 1, undefined, { velocity: vel - 0.02 }],
      ['C5', 6, 3, undefined, { velocity: vel + 0.04 }],
      // Bars 5–6 (Db)
      [rich ? ['F4', 'Ab4', 'Db5'] : 'Db5', 2, undefined, undefined, { velocity: vel + 0.06, ...pDown }],
      ['C5', 1, 3, undefined, { velocity: vel + 0.02 }],
      ['Bb4', 3, 2, undefined, { velocity: vel }],
      ['Ab4', 6, 1, undefined, { velocity: vel - 0.02 }],
      // Bars 7–8 (Eb): build to Chorus
      [rich ? ['G4', 'Bb4', 'Eb5'] : 'Eb5', 3, undefined, undefined, { velocity: vel + 0.08, ...pDown }],
      ['Db5', 3, 4, undefined, { velocity: vel + 0.04 }],
      ['Bb4', 6, 2, undefined, { velocity: vel + 0.02 }]
    ]);
  };

  const pushChorus16 = (vel: number, oct: boolean, lyric: string) => {
    // 2 × 8 bars of Fm - Db - Ab - Eb: "Baby, I'm dancing in the dark..."
    for (let rep = 0; rep < 2; rep++) {
      b = pushSeq(rh, b, [
        // Bars 1–2 (Fm -> Db): Baby, I'm dancing in the dark
        [hiOct('Eb5', oct), 2, undefined, rep === 0 ? lyric : undefined, { velocity: vel + 0.08, ...pDown }],
        ['C5', 1, 3, undefined, { velocity: vel + 0.02 }],
        ['C5', 1, 3, undefined, { velocity: vel + 0.02 }],
        ['C5', 1, 3, undefined, { velocity: vel + 0.02 }],
        ['Bb4', 1, 2, undefined, { velocity: vel }],
        [rich ? ['F4', 'Ab4', 'Db5'] : 'Ab4', 6, undefined, undefined, { velocity: vel + 0.04 }],
        // Bars 3–4 (Ab -> Eb): with you between my arms
        ['Ab4', 1, 1, undefined, { velocity: vel, ...pDown }],
        ['Bb4', 1, 2, undefined, { velocity: vel + 0.02 }],
        ['C5', 1, 3, undefined, { velocity: vel + 0.04 }],
        ['Bb4', 2, 2, undefined, { velocity: vel + 0.02 }],
        ['Ab4', 1, 1, undefined, { velocity: vel }],
        [rich ? ['G4', 'Bb4', 'Eb5'] : 'G4', 6, undefined, undefined, { velocity: vel }],
        // Bars 5–6 (Fm -> Db): barefoot on the grass
        [hiOct('Eb5', oct), 2, undefined, undefined, { velocity: vel + 0.08, ...pDown }],
        ['C5', 1, 3, undefined, { velocity: vel + 0.04 }],
        ['C5', 1, 3, undefined, { velocity: vel + 0.02 }],
        ['Db5', 1, 4, undefined, { velocity: vel + 0.04 }],
        ['C5', 1, 3, undefined, { velocity: vel + 0.02 }],
        [rich ? ['F4', 'Ab4', 'Db5'] : 'Ab4', 6, undefined, undefined, { velocity: vel + 0.04 }],
        // Bars 7–8 (Eb -> Ab): darling you look perfect tonight
        ['Bb4', 2, 2, undefined, { velocity: vel + 0.02, ...pDown }],
        ['C5', 1, 3, undefined, { velocity: vel + 0.04 }],
        ['Bb4', 3, 2, undefined, { velocity: vel }],
        [rich ? ['Eb4', 'Ab4', 'C5'] : 'Ab4', 6, undefined, undefined, { velocity: vel + 0.02 }]
      ]);
    }
  };

  // Bars 1–4: Intro
  pushRockIntro4(0.54, '💫 Intro');
  assertBeat(b, 24, 'Perfect bar 4');

  // Bars 5–20: Verse 1
  pushVerse16(0.6, '🎵 Estrofa 1');
  assertBeat(b, 120, 'Perfect bar 20');

  // Bars 21–28: Pre-Chorus 1
  pushPreChorus8(0.68, '✨ Pre-estribillo');
  assertBeat(b, 168, 'Perfect bar 28');

  // Bars 29–44: Chorus 1
  pushChorus16(0.76, false, '🌟 Dancing in the dark');
  assertBeat(b, 264, 'Perfect bar 44');

  // Bars 45–48: Interlude
  pushRockIntro4(0.56, '💫 Interludio');
  assertBeat(b, 288, 'Perfect bar 48');

  // Bars 49–64: Verse 2
  pushVerse16(0.64, '🎵 Estrofa 2');
  assertBeat(b, 384, 'Perfect bar 64');

  // Bars 65–72: Pre-Chorus 2
  pushPreChorus8(0.72, '✨ Pre-estribillo');
  assertBeat(b, 432, 'Perfect bar 72');

  // Bars 73–88: Chorus 2
  pushChorus16(0.82, true, '🌟 Perfect tonight');
  assertBeat(b, 528, 'Perfect bar 88');

  // Bars 89–96: Bridge / Emotional Swell (Ab - Eb - Fm - Db - Eb!)
  b = pushSeq(rh, b, [
    [hiOct('Eb5', true), 3, undefined, '🌉 Puente', { velocity: 0.78, ...pDown }],
    ['F5', 3, 4, undefined, { velocity: 0.82 }],
    [hiOct('Ab5', true), 6, undefined, undefined, { velocity: 0.86 }],
    [hiOct('G5', true), 3, undefined, undefined, { velocity: 0.82, ...pDown }],
    ['F5', 3, 4, undefined, { velocity: 0.78 }],
    ['Eb5', 6, 3, undefined, { velocity: 0.76 }],
    [hiOct('F5', true), 3, undefined, undefined, { velocity: 0.82, ...pDown }],
    ['Eb5', 3, 3, undefined, { velocity: 0.78 }],
    ['Db5', 6, 2, undefined, { velocity: 0.76 }],
    [rich ? ['G4', 'Bb4', 'Eb5'] : 'Eb5', 6, undefined, undefined, { velocity: 0.78, ...pDown }],
    [rich ? ['G4', 'Bb4', 'Eb5'] : 'Bb4', 6, undefined, undefined, { velocity: 0.7 }]
  ]);
  assertBeat(b, 576, 'Perfect bar 96');

  // Bars 97–104: Final Chorus (8 bars tender climax)
  b = pushSeq(rh, b, [
    [hiOct('Eb5', true), 2, undefined, '🔥 ¡Estribillo final!', { velocity: 0.84, ...pDown }],
    ['C5', 1, 3, undefined, { velocity: 0.78 }],
    ['C5', 1, 3, undefined, { velocity: 0.76 }],
    ['C5', 1, 3, undefined, { velocity: 0.76 }],
    ['Bb4', 1, 2, undefined, { velocity: 0.74 }],
    [rich ? ['F4', 'Ab4', 'Db5'] : 'Ab4', 6, undefined, undefined, { velocity: 0.78 }],
    ['Ab4', 1, 1, undefined, { velocity: 0.74, ...pDown }],
    ['Bb4', 1, 2, undefined, { velocity: 0.76 }],
    ['C5', 1, 3, undefined, { velocity: 0.78 }],
    ['Bb4', 2, 2, undefined, { velocity: 0.74 }],
    ['Ab4', 1, 1, undefined, { velocity: 0.72 }],
    [rich ? ['G4', 'Bb4', 'Eb5'] : 'G4', 6, undefined, undefined, { velocity: 0.72 }],
    [hiOct('Eb5', true), 2, undefined, undefined, { velocity: 0.8, ...pDown }],
    ['C5', 1, 3, undefined, { velocity: 0.74 }],
    ['C5', 2, 3, undefined, { velocity: 0.72 }],
    ['Bb4', 1, 2, undefined, { velocity: 0.68 }],
    [rich ? ['F4', 'Ab4', 'Db5'] : 'Ab4', 6, undefined, undefined, { velocity: 0.68 }],
    ['Bb4', 2, 2, undefined, { velocity: 0.64, ...pDown }],
    ['Ab4', 1, 1, undefined, { velocity: 0.6 }],
    ['G4', 3, 1, undefined, { velocity: 0.56 }],
    [rich ? ['Eb4', 'Ab4', 'C5'] : 'Ab4', 6, undefined, undefined, { velocity: 0.6 }]
  ]);
  assertBeat(b, 624, 'Perfect bar 104');

  // Bars 105–108: Outro
  b = pushSeq(rh, b, [
    ['C5', 3, 4, '🌙 Final', { velocity: 0.5, ...pDown }],
    ['Bb4', 3, 3, undefined, { velocity: 0.46 }],
    ['Ab4', 6, 2, undefined, { velocity: 0.44 }],
    ['Bb4', 3, 3, undefined, { velocity: 0.44, ...pDown }],
    ['G4', 3, 1, undefined, { velocity: 0.4 }],
    [rich ? ['Eb4', 'Ab4', 'C5', 'Eb5'] : ['Eb4', 'Ab4', 'C5'], 6, undefined, '✨ ¡Brava!', { velocity: 0.46, pedal: true }]
  ]);
  assertBeat(b, TOTAL_BEATS, 'Perfect bar 108');

  return rh;
}

function buildLeftHand(tier: 'medio' | 'dificil'): TimedEvent[] {
  const lh: TimedEvent[] = [];
  let b = 0;
  const hard = tier === 'dificil';
  const st: 'med' | 'hard' = hard ? 'hard' : 'med';

  const pushVerseLh16 = (vel: number) => {
    const seq: PerfChord[] = ['Ab', 'Ab', 'Fm', 'Fm', 'Db', 'Db', 'Eb', 'Eb'];
    for (let rep = 0; rep < 2; rep++) {
      for (const c of seq) b = pushLh68(lh, b, c, st, vel);
    }
  };
  const pushPreLh8 = (vel: number) => {
    const seq: PerfChord[] = ['Ab', 'Ab', 'Fm', 'Fm', 'Db', 'Db', 'Eb', 'Eb'];
    for (const c of seq) b = pushLh68(lh, b, c, st, vel);
  };
  const pushChorusLh16 = (vel: number) => {
    const seq: PerfChord[] = ['Fm', 'Db', 'Ab', 'Eb', 'Fm', 'Db', 'Eb', 'Ab'];
    for (let rep = 0; rep < 2; rep++) {
      for (const c of seq) b = pushLh68(lh, b, c, st, vel);
    }
  };

  // Bars 1–4 Intro
  b = pushLh68(lh, b, 'Ab', 'soft', 0.44);
  b = pushLh68(lh, b, 'Ab', 'soft', 0.46);
  b = pushLh68(lh, b, 'Ab', 'med', 0.48);
  b = pushLh68(lh, b, 'Eb', 'dry', 0.46);
  // Bars 5–20 Verse 1
  pushVerseLh16(0.54);
  // Bars 21–28 Pre-Chorus 1
  pushPreLh8(0.62);
  // Bars 29–44 Chorus 1
  pushChorusLh16(0.68);
  // Bars 45–48 Interlude
  b = pushLh68(lh, b, 'Ab', 'soft', 0.48);
  b = pushLh68(lh, b, 'Ab', 'med', 0.5);
  b = pushLh68(lh, b, 'Ab', 'med', 0.5);
  b = pushLh68(lh, b, 'Eb', 'dry', 0.48);
  // Bars 49–64 Verse 2
  pushVerseLh16(0.58);
  // Bars 65–72 Pre-Chorus 2
  pushPreLh8(0.66);
  // Bars 73–88 Chorus 2
  pushChorusLh16(0.74);
  // Bars 89–96 Bridge: Ab - Ab - Eb - Eb - Fm - Db - Eb - Eb
  (['Ab', 'Ab', 'Eb', 'Eb', 'Fm', 'Db', 'Eb', 'Eb'] as PerfChord[]).forEach((c) => {
    b = pushLh68(lh, b, c, st, 0.72);
  });
  // Bars 97–104 Final Chorus
  (['Fm', 'Db', 'Ab', 'Eb', 'Fm', 'Db', 'Eb', 'Ab'] as PerfChord[]).forEach((c) => {
    b = pushLh68(lh, b, c, st, 0.68);
  });
  // Bars 105–108 Outro
  b = pushLh68(lh, b, 'Ab', 'soft', 0.44);
  b = pushLh68(lh, b, 'Db', 'soft', 0.4);
  b = pushLh68(lh, b, 'Eb', 'soft', 0.38);
  b = pushSeq(lh, b, [[[hard ? 'Ab1' : 'Ab2', 'Eb2', 'Ab2'].filter((v, i, a) => a.indexOf(v) === i), 6, undefined, undefined, { velocity: 0.42, pedal: true }]]);
  assertBeat(b, TOTAL_BEATS, 'Perfect LH bar 108');

  return lh;
}

export const PERFECT_FACIL_ITEMS: SongStepInput[] = mergeHandsToSteps(
  buildRightHand('facil'),
  [],
  TOTAL_BEATS,
  { forceDefaultHand: 'right' }
);
export const PERFECT_INTERMEDIO_ITEMS: SongStepInput[] = mergeHandsToSteps(
  buildRightHand('medio'),
  buildLeftHand('medio'),
  TOTAL_BEATS
);
export const PERFECT_AVANZADO_ITEMS: SongStepInput[] = mergeHandsToSteps(
  buildRightHand('dificil'),
  buildLeftHand('dificil'),
  TOTAL_BEATS
);
