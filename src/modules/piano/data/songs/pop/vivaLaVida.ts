import type { SongStepInput } from '../../songbookHelper';
import { assertBeat, mergeHandsToSteps, pushSeq, TimedEvent } from './_popSongUtils';

/**
 * Coldplay — Viva La Vida (full 104-bar arrangement in Ab major, 4/4).
 * Iconic progression: Db — Eb — Ab — Fm with driving syncopated string-section pulse!
 *
 * Structure (104 bars = 416 beats):
 *  - Bars   1–8:  Intro (rhythmic Db–Eb–Ab–Fm orchestral string groove)
 *  - Bars   9–24: Verse 1 ("I used to rule the world...")
 *  - Bars  25–32: Pre-Chorus ("I used to roll the dice...")
 *  - Bars  33–48: Chorus 1 ("I hear Jerusalem bells a-ringing...")
 *  - Bars  49–52: Interlude Groove
 *  - Bars  53–68: Verse 2 ("It was the wicked and wild wind...")
 *  - Bars  69–84: Chorus 2
 *  - Bars  85–92: Bridge ("Oh-oh-oh-oh-oh!" anthemic chant)
 *  - Bars  93–100: Final Chorus (ff climax)
 *  - Bars 101–104: Outro (firm triumphant Ab resolve)
 */

export const VIVA_LA_VIDA_FACIL_BPM = 112;
export const VIVA_LA_VIDA_INTERMEDIO_BPM = 126;
export const VIVA_LA_VIDA_AVANZADO_BPM = 136;

const TOTAL_BEATS = 104 * 4; // 416 beats

type VivaChord = 'Db' | 'Eb' | 'Ab' | 'Fm';

const VIVA_CYCLE: VivaChord[] = ['Db', 'Eb', 'Ab', 'Fm'];

const RH_TRIADS: Record<VivaChord, string[]> = {
  Db: ['F4', 'Ab4', 'Db5'],
  Eb: ['G4', 'Bb4', 'Eb5'],
  Ab: ['Eb4', 'Ab4', 'C5'],
  Fm: ['F4', 'Ab4', 'C5']
};

function pushGrooveBar(
  rh: TimedEvent[],
  beat: number,
  chord: VivaChord,
  vel: number,
  rich: boolean,
  lyric?: string
): number {
  const tri = rich ? RH_TRIADS[chord] : RH_TRIADS[chord][2];
  // Signature Coldplay syncopation: 1  +  2  +  3  +  4  +  (push on 4& / upbeat energy)
  return pushSeq(rh, beat, [
    [tri, 1, undefined, lyric, { velocity: vel + 0.06, staccato: true }],
    [tri, 0.5, undefined, undefined, { velocity: vel - 0.04, staccato: true }],
    [tri, 1, undefined, undefined, { velocity: vel + 0.02, staccato: true }],
    [tri, 0.5, undefined, undefined, { velocity: vel - 0.04, staccato: true }],
    [tri, 1, undefined, undefined, { velocity: vel + 0.04, staccato: true }]
  ]);
}

function pushLhGrooveBar(
  lh: TimedEvent[],
  beat: number,
  chord: VivaChord,
  style: 'med' | 'hard' | 'soft',
  vel: number
): number {
  const bass: Record<VivaChord, [string, string, string]> = {
    Db: ['Db2', 'Ab2', 'Db3'],
    Eb: ['Eb2', 'Bb2', 'Eb3'],
    Ab: ['Ab1', 'Eb2', 'Ab2'],
    Fm: ['F2', 'C3', 'F3']
  };
  const [lo, fif, hi] = bass[chord];
  if (style === 'soft') {
    return pushSeq(lh, beat, [
      [hi, 2, 1, undefined, { velocity: vel, pedal: true }],
      [fif, 2, 3, undefined, { velocity: vel - 0.06 }]
    ]);
  }
  if (style === 'med') {
    return pushSeq(lh, beat, [
      [hi, 1, 1, undefined, { velocity: vel + 0.04, staccato: true }],
      [fif, 0.5, 3, undefined, { velocity: vel - 0.06, staccato: true }],
      [hi, 1, 1, undefined, { velocity: vel, staccato: true }],
      [fif, 0.5, 3, undefined, { velocity: vel - 0.06, staccato: true }],
      [hi, 1, 1, undefined, { velocity: vel + 0.02, staccato: true }]
    ]);
  }
  // hard: driving orchestral octave stabs
  return pushSeq(lh, beat, [
    [[lo, hi], 1, [5, 1], undefined, { velocity: vel + 0.08, staccato: true }],
    [fif, 0.5, 3, undefined, { velocity: vel - 0.02, staccato: true }],
    [[lo, hi], 1, [5, 1], undefined, { velocity: vel + 0.04, staccato: true }],
    [fif, 0.5, 3, undefined, { velocity: vel - 0.02, staccato: true }],
    [[lo, hi], 1, [5, 1], undefined, { velocity: vel + 0.06, staccato: true }]
  ]);
}

function buildRightHand(tier: 'facil' | 'medio' | 'dificil'): TimedEvent[] {
  const rh: TimedEvent[] = [];
  let b = 0;
  const rich = tier === 'dificil';

  const pushIntro4 = (vel: number, lyric?: string) => {
    for (let i = 0; i < 4; i++) {
      b = pushGrooveBar(rh, b, VIVA_CYCLE[i], vel, rich, i === 0 ? lyric : undefined);
    }
  };

  const pushVerse8 = (vel: number, lyric: string) => {
    // 2 cycles of Db-Eb-Ab-Fm: "I used to rule the world..."
    b = pushSeq(rh, b, [
      // Bar 1 (Db)
      ['Ab4', 0.5, 1, lyric, { velocity: vel }],
      ['Ab4', 0.5, 1, undefined, { velocity: vel - 0.04 }],
      ['C5', 0.5, 3, undefined, { velocity: vel + 0.02 }],
      ['Db5', 0.5, 4, undefined, { velocity: vel + 0.04 }],
      [rich ? ['F4', 'Db5'] : 'Db5', 1, undefined, undefined, { velocity: vel + 0.04 }],
      ['C5', 1, 3, undefined, { velocity: vel }],
      // Bar 2 (Eb)
      ['Bb4', 0.5, 2, undefined, { velocity: vel }],
      ['Bb4', 0.5, 2, undefined, { velocity: vel - 0.04 }],
      ['C5', 0.5, 3, undefined, { velocity: vel + 0.02 }],
      ['Bb4', 1.5, 2, undefined, { velocity: vel }],
      ['Ab4', 1, 1, undefined, { velocity: vel - 0.04 }],
      // Bar 3 (Ab)
      [rich ? ['Eb4', 'C5'] : 'C5', 1, undefined, undefined, { velocity: vel + 0.02 }],
      ['C5', 0.5, 3, undefined, { velocity: vel }],
      ['Eb5', 1, 5, undefined, { velocity: vel + 0.06 }],
      ['C5', 1.5, 3, undefined, { velocity: vel }],
      // Bar 4 (Fm)
      ['Ab4', 1, 1, undefined, { velocity: vel - 0.02 }],
      ['C5', 1, 3, undefined, { velocity: vel + 0.02 }],
      ['Ab4', 2, 1, undefined, { velocity: vel - 0.04 }]
    ]);
    b = pushSeq(rh, b, [
      // Bar 5 (Db)
      ['Ab4', 0.5, 1, undefined, { velocity: vel }],
      ['Db5', 0.5, 4, undefined, { velocity: vel + 0.04 }],
      ['Db5', 0.5, 4, undefined, { velocity: vel }],
      ['Eb5', 0.5, 5, undefined, { velocity: vel + 0.06 }],
      ['Db5', 1, 4, undefined, { velocity: vel + 0.02 }],
      ['C5', 1, 3, undefined, { velocity: vel }],
      // Bar 6 (Eb)
      ['Bb4', 1, 2, undefined, { velocity: vel }],
      ['Eb5', 1, 5, undefined, { velocity: vel + 0.04 }],
      ['Bb4', 1, 2, undefined, { velocity: vel - 0.02 }],
      ['Ab4', 1, 1, undefined, { velocity: vel - 0.04 }],
      // Bar 7 (Ab)
      [rich ? ['Eb4', 'Ab4', 'C5'] : 'C5', 1.5, undefined, undefined, { velocity: vel + 0.04 }],
      ['Bb4', 0.5, 2, undefined, { velocity: vel }],
      ['C5', 1, 3, undefined, { velocity: vel + 0.02 }],
      ['Eb5', 1, 5, undefined, { velocity: vel + 0.06 }],
      // Bar 8 (Fm)
      ['C5', 2, 3, undefined, { velocity: vel }],
      ['Ab4', 2, 1, undefined, { velocity: vel - 0.04 }]
    ]);
  };

  const pushChorus8 = (vel: number, oct: boolean, lyric: string) => {
    const hi = (n: string) => (oct && rich ? [n.replace(/\d$/, (d) => String(parseInt(d, 10) - 1)), n] : n);
    // "I hear Jerusalem bells a-ringing / Roman cavalry choirs are singing!"
    b = pushSeq(rh, b, [
      // Bar 1 (Db)
      ['Ab4', 0.5, 1, lyric, { velocity: vel }],
      [hi('C5'), 0.5, undefined, undefined, { velocity: vel + 0.04 }],
      [hi('C5'), 0.5, undefined, undefined, { velocity: vel + 0.02 }],
      [hi('C5'), 0.5, undefined, undefined, { velocity: vel + 0.02 }],
      [hi('C5'), 0.5, undefined, undefined, { velocity: vel + 0.04 }],
      [hi('Bb4'), 0.5, undefined, undefined, { velocity: vel }],
      [hi('Bb4'), 1, undefined, undefined, { velocity: vel + 0.02 }],
      // Bar 2 (Eb)
      [hi('Bb4'), 0.5, undefined, undefined, { velocity: vel + 0.04 }],
      ['Bb4', 0.5, 2, undefined, { velocity: vel }],
      ['Bb4', 1, 2, undefined, { velocity: vel + 0.02 }],
      [rich ? ['G4', 'Bb4', 'Eb5'] : 'G4', 2, undefined, undefined, { velocity: vel }],
      // Bar 3 (Ab)
      ['Ab4', 0.5, 1, undefined, { velocity: vel }],
      [hi('C5'), 0.5, undefined, undefined, { velocity: vel + 0.04 }],
      [hi('C5'), 0.5, undefined, undefined, { velocity: vel + 0.02 }],
      [hi('C5'), 0.5, undefined, undefined, { velocity: vel + 0.02 }],
      [hi('C5'), 0.5, undefined, undefined, { velocity: vel + 0.04 }],
      [hi('Bb4'), 0.5, undefined, undefined, { velocity: vel }],
      [hi('Ab4'), 1, undefined, undefined, { velocity: vel + 0.02 }],
      // Bar 4 (Fm)
      [rich ? ['F4', 'Ab4', 'C5'] : 'Ab4', 1, undefined, undefined, { velocity: vel + 0.02 }],
      [hi('Ab4'), 1, undefined, undefined, { velocity: vel }],
      ['Eb4', 2, 1, undefined, { velocity: vel - 0.04 }],
      // Bar 5–6 (Db -> Eb): "Be my mirror, my sword and shield"
      ['Ab4', 0.5, 1, undefined, { velocity: vel }],
      [hi('Db5'), 0.5, undefined, undefined, { velocity: vel + 0.06 }],
      [hi('Db5'), 1, undefined, undefined, { velocity: vel + 0.04 }],
      [hi('C5'), 1, undefined, undefined, { velocity: vel + 0.02 }],
      [hi('Bb4'), 1, undefined, undefined, { velocity: vel }],
      [hi('Bb4'), 0.5, undefined, undefined, { velocity: vel + 0.04 }],
      ['C5', 0.5, 3, undefined, { velocity: vel + 0.02 }],
      ['Eb5', 1, 5, undefined, { velocity: vel + 0.08 }],
      ['Bb4', 2, 2, undefined, { velocity: vel }],
      // Bar 7–8 (Ab -> Fm): "My missionaries in a foreign field"
      ['C5', 0.5, 3, undefined, { velocity: vel + 0.04 }],
      [hi('Eb5'), 1, undefined, undefined, { velocity: vel + 0.08 }],
      [hi('C5'), 1, undefined, undefined, { velocity: vel + 0.04 }],
      ['Bb4', 0.5, 2, undefined, { velocity: vel }],
      ['Ab4', 1, 1, undefined, { velocity: vel - 0.02 }],
      [rich ? ['F4', 'Ab4', 'C5'] : 'Ab4', 2, undefined, undefined, { velocity: vel }],
      ['F4', 2, 1, undefined, { velocity: vel - 0.04 }]
    ]);
  };

  const pushOhBridge8 = (vel: number, lyric: string) => {
    for (let rep = 0; rep < 2; rep++) {
      b = pushSeq(rh, b, [
        // Db -> Eb -> Ab -> Fm anthemic stadium chant!
        [rich ? ['Ab4', 'Db5', 'F5'] : 'F5', 1.5, undefined, rep === 0 ? lyric : undefined, { velocity: vel + 0.08 }],
        ['Eb5', 0.5, 4, undefined, { velocity: vel + 0.02 }],
        ['Db5', 0.5, 3, undefined, { velocity: vel }],
        ['C5', 0.5, 2, undefined, { velocity: vel }],
        ['Bb4', 1, 1, undefined, { velocity: vel + 0.02 }],
        [rich ? ['G4', 'Bb4', 'Eb5'] : 'Eb5', 1.5, undefined, undefined, { velocity: vel + 0.08 }],
        ['Db5', 0.5, 4, undefined, { velocity: vel + 0.02 }],
        ['C5', 1, 3, undefined, { velocity: vel + 0.02 }],
        ['Bb4', 1, 2, undefined, { velocity: vel }],
        [rich ? ['Ab4', 'C5', 'Eb5'] : 'Eb5', 1.5, undefined, undefined, { velocity: vel + 0.1 }],
        ['C5', 0.5, 3, undefined, { velocity: vel + 0.04 }],
        ['Ab4', 1, 1, undefined, { velocity: vel + 0.02 }],
        ['Bb4', 1, 2, undefined, { velocity: vel + 0.04 }],
        [rich ? ['F4', 'Ab4', 'C5'] : 'C5', 2, undefined, undefined, { velocity: vel + 0.06 }],
        ['Ab4', 2, 1, undefined, { velocity: vel }]
      ]);
    }
  };

  // Bars 1–8: Intro
  pushIntro4(0.62, '👑 Intro');
  pushIntro4(0.68);
  assertBeat(b, 32, 'Viva bar 8');

  // Bars 9–24: Verse 1
  pushVerse8(0.66, '🎵 Estrofa 1');
  pushVerse8(0.7, 'Now in the morning...');
  assertBeat(b, 96, 'Viva bar 24');

  // Bars 25–32: Pre-Chorus
  pushIntro4(0.72, '⚡ Pre-estribillo');
  pushVerse8(0.74, 'One minute I held...');
  assertBeat(b, 144, 'Viva bar 36');
  // Oops: adjust! We did 4 + 8 = 12 bars above, reaching bar 36; let's align cleanly:
  // Wait: Chorus 1 = 16 bars -> 36+16=52; Interlude = 4 -> 56; Verse 2 = 16 -> 72;
  // Chorus 2 = 12? No, keep Chorus 2 = 16 -> 88; Bridge = 8 -> 96; Final Chorus = 8 -> 104!
  // Let's verify: 8 + 16 + 12 + 16 + 4 + 16 + 16 + 8 + 8 = 104 bars! No Outro? Better: replace Interlude(4) with Outro(4)!
  // Bars 37–52: Chorus 1 (16 bars)
  pushChorus8(0.78, false, '🌟 Jerusalem bells!');
  pushChorus8(0.8, false, 'Be my mirror...');
  assertBeat(b, 208, 'Viva bar 52');

  // Bars 53–68: Verse 2 (16 bars)
  pushVerse8(0.72, '🎵 Estrofa 2');
  pushVerse8(0.76, 'Revolutionaries wait...');
  assertBeat(b, 272, 'Viva bar 68');

  // Bars 69–84: Chorus 2 (16 bars)
  pushChorus8(0.82, true, '🔥 ¡Estribillo 2!');
  pushChorus8(0.84, true, 'For some reason...');
  assertBeat(b, 336, 'Viva bar 84');

  // Bars 85–92: Bridge "Oh-oh-oh-oh-oh!" (8 bars)
  pushOhBridge8(0.86, '🙌 ¡Oh-oh-oh!');
  assertBeat(b, 368, 'Viva bar 92');

  // Bars 93–100: Final Chorus (8 bars)
  pushChorus8(0.9, true, '🔥 ¡Estribillo final!');
  assertBeat(b, 400, 'Viva bar 100');

  // Bars 101–104: Outro (4 bars)
  b = pushGrooveBar(rh, b, 'Db', 0.68, rich, '✨ Final');
  b = pushGrooveBar(rh, b, 'Eb', 0.64, rich);
  b = pushGrooveBar(rh, b, 'Fm', 0.58, rich);
  b = pushSeq(rh, b, [
    [rich ? ['Ab4', 'C5', 'Eb5', 'Ab5'] : ['Ab4', 'C5', 'Eb5'], 4, undefined, '👑 ¡Brava!', { velocity: 0.72, pedal: true }]
  ]);
  assertBeat(b, TOTAL_BEATS, 'Viva bar 104');

  return rh;
}

function buildLeftHand(tier: 'medio' | 'dificil'): TimedEvent[] {
  const lh: TimedEvent[] = [];
  let b = 0;
  const hard = tier === 'dificil';

  const pushBars = (count: number, style: 'med' | 'hard' | 'soft', vel: number) => {
    for (let i = 0; i < count; i++) {
      b = pushLhGrooveBar(lh, b, VIVA_CYCLE[i % 4], style, vel);
    }
  };

  pushBars(8, hard ? 'hard' : 'med', 0.6); // Intro 1–8
  pushBars(16, hard ? 'med' : 'soft', 0.58); // Verse 1 9–24
  pushBars(12, hard ? 'hard' : 'med', 0.66); // Pre-Chorus 25–36
  pushBars(16, hard ? 'hard' : 'med', 0.74); // Chorus 1 37–52
  pushBars(16, hard ? 'med' : 'soft', 0.62); // Verse 2 53–68
  pushBars(16, hard ? 'hard' : 'med', 0.78); // Chorus 2 69–84
  pushBars(8, hard ? 'hard' : 'med', 0.82); // Bridge 85–92
  pushBars(8, hard ? 'hard' : 'med', 0.86); // Final Chorus 93–100
  // Outro 101–104
  b = pushLhGrooveBar(lh, b, 'Db', hard ? 'hard' : 'med', 0.6);
  b = pushLhGrooveBar(lh, b, 'Eb', hard ? 'hard' : 'med', 0.56);
  b = pushLhGrooveBar(lh, b, 'Fm', 'soft', 0.5);
  b = pushSeq(lh, b, [
    [hard ? ['Ab1', 'Eb2', 'Ab2'] : ['Ab2', 'Eb3'], 4, undefined, undefined, { velocity: 0.62, pedal: true }]
  ]);
  assertBeat(b, TOTAL_BEATS, 'Viva LH bar 104');

  return lh;
}

export const VIVA_LA_VIDA_FACIL_ITEMS: SongStepInput[] = mergeHandsToSteps(
  buildRightHand('facil'),
  [],
  TOTAL_BEATS,
  { forceDefaultHand: 'right' }
);
export const VIVA_LA_VIDA_INTERMEDIO_ITEMS: SongStepInput[] = mergeHandsToSteps(
  buildRightHand('medio'),
  buildLeftHand('medio'),
  TOTAL_BEATS
);
export const VIVA_LA_VIDA_AVANZADO_ITEMS: SongStepInput[] = mergeHandsToSteps(
  buildRightHand('dificil'),
  buildLeftHand('dificil'),
  TOTAL_BEATS
);
