import type { SongStepInput } from '../../songbookHelper';
import { assertBeat, mergeHandsToSteps, pushSeq, TimedEvent } from './_popSongUtils';

/**
 * Adele — Someone Like You (full 68-bar arrangement in original A major, 4/4).
 * Signature rolling 16th-note arpeggios: A — E/G# — F#m — D!
 *
 * Structure (68 bars = 272 beats):
 *  - Bars  1–4:  Intro (iconic rolling 16th-note arpeggio pattern A–E/G#–F#m–D)
 *  - Bars  5–12: Verse 1 ("I heard that you're settled down...")
 *  - Bars 13–16: Pre-Chorus 1 ("You know how the time flies...")
 *  - Bars 17–24: Chorus 1 ("Never mind, I'll find someone like you...")
 *  - Bars 25–28: Interlude (gentle rolling arpeggios)
 *  - Bars 29–36: Verse 2 ("You know how I couldn't stay away...")
 *  - Bars 37–40: Pre-Chorus 2
 *  - Bars 41–48: Chorus 2 (full emotional swell)
 *  - Bars 49–56: Bridge ("Nothing compares, no worries or cares...")
 *  - Bars 57–64: Final Chorus (ff soaring climax softening on "hurts instead")
 *  - Bars 65–68: Outro (pp fading A major arpeggio)
 */

export const SOMEONE_LIKE_YOU_FACIL_BPM = 64;
export const SOMEONE_LIKE_YOU_INTERMEDIO_BPM = 68;
export const SOMEONE_LIKE_YOU_AVANZADO_BPM = 72;

const TOTAL_BEATS = 68 * 4; // 272 beats

type SlyChord = 'A' | 'E/G#' | 'F#m' | 'D' | 'E' | 'Bm';

const ARP_16: Record<SlyChord, [string, string, string, string]> = {
  A: ['A2', 'E3', 'A3', 'C#4'],
  'E/G#': ['G#2', 'E3', 'G#3', 'B3'],
  'F#m': ['F#2', 'C#3', 'F#3', 'A3'],
  D: ['D2', 'A2', 'D3', 'F#3'],
  E: ['E2', 'B2', 'E3', 'G#3'],
  Bm: ['B1', 'F#2', 'B2', 'D3']
};

function pushRollingLhBar(
  lh: TimedEvent[],
  beat: number,
  chord: SlyChord,
  style: 'arp8' | 'arp16' | 'octArp16' | 'whole',
  vel: number
): number {
  const [r, fif, oct, thd] = ARP_16[chord];
  if (style === 'whole') {
    return pushSeq(lh, beat, [[[r, fif, oct], 4, [5, 2, 1], undefined, { velocity: vel, pedal: true }]]);
  }
  if (style === 'arp8') {
    const seq = [r, fif, oct, fif, r, fif, oct, fif];
    const fings: Array<1 | 2 | 3 | 4 | 5> = [5, 2, 1, 2, 5, 2, 1, 2];
    return pushSeq(
      lh,
      beat,
      seq.map((n, i) => [
        n,
        0.5,
        fings[i],
        undefined,
        { velocity: i === 0 ? vel : vel - 0.06, ...(i === 0 ? { pedal: true } : {}) }
      ])
    );
  }
  if (style === 'arp16') {
    // Classic Adele rolling 16ths: lo-mid-hi-mid-hi-mid-hi-mid pattern (16 notes = 4 beats)
    const seq = [
      r, fif, oct, fif, thd, fif, oct, fif,
      r, fif, oct, fif, thd, fif, oct, fif
    ];
    const fings: Array<1 | 2 | 3 | 4 | 5> = [
      5, 3, 2, 3, 1, 3, 2, 3,
      5, 3, 2, 3, 1, 3, 2, 3
    ];
    return pushSeq(
      lh,
      beat,
      seq.map((n, i) => [
        n,
        0.25,
        fings[i],
        undefined,
        { velocity: i === 0 || i === 8 ? vel : vel - 0.07, ...(i === 0 ? { pedal: true } : {}) }
      ])
    );
  }
  // octArp16: booming bass anchor + rolling 16th waves
  return pushSeq(lh, beat, [
    [[r, oct], 0.5, [5, 1], undefined, { velocity: vel + 0.08, pedal: true }],
    [fif, 0.25, 3, undefined, { velocity: vel - 0.04 }],
    [oct, 0.25, 2, undefined, { velocity: vel }],
    [thd, 0.25, 1, undefined, { velocity: vel + 0.02 }],
    [oct, 0.25, 2, undefined, { velocity: vel - 0.02 }],
    [fif, 0.25, 3, undefined, { velocity: vel - 0.04 }],
    [oct, 0.25, 2, undefined, { velocity: vel }],
    [fif, 0.5, 3, undefined, { velocity: vel - 0.02 }],
    [oct, 0.25, 2, undefined, { velocity: vel }],
    [thd, 0.25, 1, undefined, { velocity: vel + 0.02 }],
    [oct, 0.25, 2, undefined, { velocity: vel - 0.02 }],
    [fif, 0.25, 3, undefined, { velocity: vel - 0.04 }],
    [oct, 0.25, 2, undefined, { velocity: vel - 0.02 }],
    [fif, 0.25, 3, undefined, { velocity: vel - 0.06 }]
  ]);
}

function buildRightHand(tier: 'facil' | 'medio' | 'dificil'): TimedEvent[] {
  const rh: TimedEvent[] = [];
  let b = 0;
  const rich = tier === 'dificil';
  const easy = tier === 'facil';

  const hiOct = (n: string, enabled: boolean) =>
    enabled && rich ? [n.replace(/\d$/, (d) => String(parseInt(d, 10) - 1)), n] : n;

  const pushIntro4 = (vel: number, lyric?: string) => {
    const bars: Array<[string, string, string]> = [
      ['E4', 'A4', 'C#5'],
      ['E4', 'G#4', 'B4'],
      ['C#4', 'F#4', 'A4'],
      ['D4', 'F#4', 'A4']
    ];
    bars.forEach(([lo, mid, hi], idx) => {
      b = pushSeq(rh, b, [
        [lo, 0.5, 1, idx === 0 ? lyric : undefined, { velocity: vel - 0.04, ...(easy ? { pedal: true } : {}) }],
        [mid, 0.5, 2, undefined, { velocity: vel - 0.02 }],
        [hi, 0.5, 4, undefined, { velocity: vel + 0.02 }],
        [mid, 0.5, 2, undefined, { velocity: vel - 0.04 }],
        [lo, 0.5, 1, undefined, { velocity: vel - 0.04 }],
        [mid, 0.5, 2, undefined, { velocity: vel - 0.02 }],
        [hi, 0.5, 4, undefined, { velocity: vel + 0.02 }],
        [mid, 0.5, 2, undefined, { velocity: vel - 0.04 }]
      ]);
    });
  };

  const pushVerse8 = (vel: number, lyric: string) => {
    // 2 cycles of A - E/G# - F#m - D
    b = pushSeq(rh, b, [
      // Bar 1 (A): I heard that you're settled down
      ['E4', 0.5, 1, lyric, { velocity: vel - 0.02 }],
      ['A4', 0.5, 2, undefined, { velocity: vel }],
      ['A4', 0.5, 2, undefined, { velocity: vel }],
      ['B4', 0.5, 3, undefined, { velocity: vel + 0.02 }],
      ['C#5', 1, 4, undefined, { velocity: vel + 0.04 }],
      ['B4', 1, 3, undefined, { velocity: vel }],
      // Bar 2 (E/G#): that you found a girl
      ['E4', 0.5, 1, undefined, { velocity: vel - 0.02 }],
      ['G#4', 0.5, 2, undefined, { velocity: vel }],
      ['B4', 1, 4, undefined, { velocity: vel + 0.02 }],
      ['C#5', 0.5, 5, undefined, { velocity: vel + 0.04 }],
      ['B4', 1.5, 4, undefined, { velocity: vel }],
      // Bar 3 (F#m): and you're married now
      ['A4', 0.5, 2, undefined, { velocity: vel }],
      ['B4', 0.5, 3, undefined, { velocity: vel + 0.02 }],
      ['C#5', 1.5, 4, undefined, { velocity: vel + 0.04 }],
      ['A4', 1.5, 2, undefined, { velocity: vel - 0.02 }],
      // Bar 4 (D)
      [rich ? ['F#4', 'A4'] : 'A4', 2, undefined, undefined, { velocity: vel }],
      ['F#4', 2, 1, undefined, { velocity: vel - 0.04 }],
      // Bar 5 (A): I heard that your dreams came true
      ['A4', 0.5, 2, undefined, { velocity: vel }],
      ['C#5', 0.5, 4, undefined, { velocity: vel + 0.04 }],
      ['E5', 1, 5, undefined, { velocity: vel + 0.06 }],
      ['D5', 0.5, 4, undefined, { velocity: vel + 0.02 }],
      ['C#5', 1.5, 3, undefined, { velocity: vel }],
      // Bar 6 (E/G#)
      ['B4', 1, 2, undefined, { velocity: vel }],
      ['C#5', 0.5, 3, undefined, { velocity: vel + 0.02 }],
      ['B4', 1.5, 2, undefined, { velocity: vel }],
      ['G#4', 1, 1, undefined, { velocity: vel - 0.04 }],
      // Bar 7 (F#m)
      ['A4', 1, 2, undefined, { velocity: vel }],
      ['C#5', 1, 4, undefined, { velocity: vel + 0.04 }],
      ['B4', 1, 3, undefined, { velocity: vel }],
      ['A4', 1, 2, undefined, { velocity: vel - 0.02 }],
      // Bar 8 (D)
      [rich ? ['F#4', 'A4'] : 'A4', 2, undefined, undefined, { velocity: vel }],
      ['F#4', 2, 1, undefined, { velocity: vel - 0.04 }]
    ]);
  };

  const pushPreChorus4 = (vel: number, lyric: string) => {
    b = pushSeq(rh, b, [
      // E: You know how the time flies
      [rich ? ['G#4', 'B4', 'E5'] : 'E5', 1, undefined, lyric, { velocity: vel + 0.04 }],
      ['E5', 0.5, 5, undefined, { velocity: vel + 0.02 }],
      ['D5', 0.5, 4, undefined, { velocity: vel }],
      ['C#5', 1, 3, undefined, { velocity: vel }],
      ['B4', 1, 2, undefined, { velocity: vel - 0.02 }],
      // F#m: only yesterday
      [rich ? ['A4', 'C#5'] : 'C#5', 1, undefined, undefined, { velocity: vel + 0.02 }],
      ['D5', 0.5, 4, undefined, { velocity: vel + 0.04 }],
      ['C#5', 0.5, 3, undefined, { velocity: vel }],
      ['A4', 2, 1, undefined, { velocity: vel - 0.02 }],
      // D: was the time of our lives
      [rich ? ['F#4', 'A4', 'D5'] : 'D5', 1.5, undefined, undefined, { velocity: vel + 0.04 }],
      ['C#5', 0.5, 4, undefined, { velocity: vel + 0.02 }],
      ['B4', 1, 3, undefined, { velocity: vel }],
      ['A4', 1, 2, undefined, { velocity: vel - 0.02 }],
      // E: build into chorus!
      [rich ? ['G#4', 'B4', 'E5'] : 'E5', 2, undefined, undefined, { velocity: vel + 0.06 }],
      ['D5', 1, 4, undefined, { velocity: vel + 0.04 }],
      ['C#5', 1, 3, undefined, { velocity: vel + 0.02 }]
    ]);
  };

  const pushChorus8 = (vel: number, oct: boolean, lyric: string) => {
    // Iconic soaring chorus: "Never mind, I'll find someone like you..."
    b = pushSeq(rh, b, [
      // Bar 1 (A): Never mind, I'll find
      [hiOct('E5', oct), 0.5, undefined, lyric, { velocity: vel + 0.08 }],
      [hiOct('E5', oct), 0.5, undefined, undefined, { velocity: vel + 0.06 }],
      [hiOct('E5', oct), 1.5, undefined, undefined, { velocity: vel + 0.08 }],
      [hiOct('D5', oct), 0.5, undefined, undefined, { velocity: vel + 0.02 }],
      [hiOct('C#5', oct), 1, undefined, undefined, { velocity: vel + 0.02 }],
      // Bar 2 (E/G#): someone like you
      ['B4', 0.5, 2, undefined, { velocity: vel }],
      ['B4', 0.5, 2, undefined, { velocity: vel }],
      ['C#5', 1, 3, undefined, { velocity: vel + 0.04 }],
      ['A4', 2, 1, undefined, { velocity: vel }],
      // Bar 3 (F#m): I wish nothing but the
      ['C#5', 0.5, 3, undefined, { velocity: vel + 0.02 }],
      ['C#5', 0.5, 3, undefined, { velocity: vel + 0.02 }],
      ['C#5', 0.5, 3, undefined, { velocity: vel + 0.02 }],
      ['C#5', 0.5, 3, undefined, { velocity: vel }],
      ['C#5', 0.5, 3, undefined, { velocity: vel + 0.02 }],
      ['B4', 0.5, 2, undefined, { velocity: vel }],
      ['A4', 1, 1, undefined, { velocity: vel - 0.02 }],
      // Bar 4 (D): best for you, too
      ['A4', 0.5, 1, undefined, { velocity: vel }],
      ['B4', 0.5, 2, undefined, { velocity: vel + 0.02 }],
      ['A4', 3, 1, undefined, { velocity: vel - 0.02 }],
      // Bar 5 (A): Don't forget me, I beg
      [hiOct('E5', oct), 0.5, undefined, undefined, { velocity: vel + 0.08 }],
      [hiOct('E5', oct), 0.5, undefined, undefined, { velocity: vel + 0.06 }],
      [hiOct('E5', oct), 0.5, undefined, undefined, { velocity: vel + 0.06 }],
      [hiOct('E5', oct), 0.5, undefined, undefined, { velocity: vel + 0.04 }],
      [hiOct('D5', oct), 0.5, undefined, undefined, { velocity: vel + 0.02 }],
      [hiOct('C#5', oct), 1.5, undefined, undefined, { velocity: vel + 0.04 }],
      // Bar 6 (E/G#): I remember you said
      ['B4', 0.5, 2, undefined, { velocity: vel }],
      ['C#5', 0.5, 3, undefined, { velocity: vel + 0.02 }],
      ['D5', 1, 4, undefined, { velocity: vel + 0.04 }],
      ['B4', 2, 2, undefined, { velocity: vel - 0.02 }],
      // Bar 7 (F#m): sometimes it lasts in love, sometimes it
      ['C#5', 0.5, 3, undefined, { velocity: vel + 0.02 }],
      ['D5', 0.5, 4, undefined, { velocity: vel + 0.04 }],
      ['C#5', 1, 3, undefined, { velocity: vel + 0.02 }],
      ['B4', 1, 2, undefined, { velocity: vel }],
      ['A4', 1, 1, undefined, { velocity: vel - 0.02 }],
      // Bar 8 (D): hurts instead
      [rich ? ['F#4', 'A4', 'D5'] : 'A4', 1, undefined, undefined, { velocity: vel }],
      ['B4', 1, 2, undefined, { velocity: vel - 0.02 }],
      [rich ? ['E4', 'A4'] : 'A4', 2, undefined, undefined, { velocity: vel - 0.04 }]
    ]);
  };

  // Bars 1–4: Intro
  pushIntro4(0.52, '💜 Intro');
  assertBeat(b, 16, 'SLY bar 4');

  // Bars 5–12: Verse 1
  pushVerse8(0.58, '🎵 Estrofa 1');
  assertBeat(b, 48, 'SLY bar 12');

  // Bars 13–16: Pre-Chorus 1
  pushPreChorus4(0.66, '✨ Pre-estribillo');
  assertBeat(b, 64, 'SLY bar 16');

  // Bars 17–24: Chorus 1
  pushChorus8(0.74, false, '🌟 Never mind...');
  assertBeat(b, 96, 'SLY bar 24');

  // Bars 25–28: Interlude
  pushIntro4(0.54, '💫 Interludio');
  assertBeat(b, 112, 'SLY bar 28');

  // Bars 29–36: Verse 2
  pushVerse8(0.62, '🎵 Estrofa 2');
  assertBeat(b, 144, 'SLY bar 36');

  // Bars 37–40: Pre-Chorus 2
  pushPreChorus4(0.7, '✨ Pre-estribillo');
  assertBeat(b, 160, 'SLY bar 40');

  // Bars 41–48: Chorus 2
  pushChorus8(0.8, true, '🌟 Someone like you');
  assertBeat(b, 192, 'SLY bar 48');

  // Bars 49–56: Bridge ("Nothing compares, no worries or cares...")
  b = pushSeq(rh, b, [
    // E: Nothing compares
    [hiOct('E5', true), 1.5, undefined, '🌉 Puente', { velocity: 0.78 }],
    ['F#5', 0.5, 4, undefined, { velocity: 0.8 }],
    ['G#5', 2, 5, undefined, { velocity: 0.84 }],
    // F#m: no worries or cares
    [hiOct('A5', true), 1.5, undefined, undefined, { velocity: 0.86 }],
    ['G#5', 0.5, 4, undefined, { velocity: 0.82 }],
    ['F#5', 2, 3, undefined, { velocity: 0.78 }],
    // D: regrets and mistakes
    [hiOct('F#5', true), 1.5, undefined, undefined, { velocity: 0.82 }],
    ['E5', 0.5, 3, undefined, { velocity: 0.78 }],
    ['D5', 1, 2, undefined, { velocity: 0.76 }],
    ['C#5', 1, 1, undefined, { velocity: 0.74 }],
    // E: they're memories made
    [rich ? ['G#4', 'B4', 'E5'] : 'E5', 2, undefined, undefined, { velocity: 0.8 }],
    ['B4', 2, 2, undefined, { velocity: 0.74 }],
    // F#m: Who would have known how
    ['A5', 1.5, 5, undefined, { velocity: 0.86 }],
    ['G#5', 0.5, 4, undefined, { velocity: 0.82 }],
    ['F#5', 1, 3, undefined, { velocity: 0.78 }],
    ['E5', 1, 2, undefined, { velocity: 0.76 }],
    // Bm: bittersweet
    [rich ? ['D4', 'F#4', 'B4', 'D5'] : 'D5', 2, undefined, undefined, { velocity: 0.8 }],
    ['C#5', 1, 3, undefined, { velocity: 0.76 }],
    ['B4', 1, 2, undefined, { velocity: 0.74 }],
    // D: this would taste
    [rich ? ['F#4', 'A4', 'D5'] : 'D5', 2, undefined, undefined, { velocity: 0.78 }],
    ['E5', 1, 4, undefined, { velocity: 0.8 }],
    ['F#5', 1, 5, undefined, { velocity: 0.84 }],
    // E: grand swell into Final Chorus
    [rich ? ['G#4', 'B4', 'E5'] : 'E5', 3, undefined, undefined, { velocity: 0.86 }],
    ['D5', 1, 4, undefined, { velocity: 0.78 }]
  ]);
  assertBeat(b, 224, 'SLY bar 56');

  // Bars 57–64: Final Chorus
  pushChorus8(0.86, true, '🔥 ¡Estribillo final!');
  assertBeat(b, 256, 'SLY bar 64');

  // Bars 65–68: Outro (pp fading A major)
  b = pushSeq(rh, b, [
    ['E4', 0.5, 1, '🌙 Final', { velocity: 0.44 }],
    ['A4', 0.5, 2, undefined, { velocity: 0.42 }],
    ['C#5', 1, 4, undefined, { velocity: 0.42 }],
    ['A4', 2, 2, undefined, { velocity: 0.38 }],
    ['E4', 0.5, 1, undefined, { velocity: 0.4 }],
    ['G#4', 0.5, 2, undefined, { velocity: 0.38 }],
    ['B4', 1, 4, undefined, { velocity: 0.38 }],
    ['G#4', 2, 2, undefined, { velocity: 0.34 }],
    ['F#4', 1, 1, undefined, { velocity: 0.36 }],
    ['A4', 1, 2, undefined, { velocity: 0.34 }],
    ['D5', 2, 5, undefined, { velocity: 0.34 }],
    [rich ? ['E4', 'A4', 'C#5', 'E5'] : ['E4', 'A4', 'C#5'], 4, undefined, '✨ ¡Brava!', { velocity: 0.4, pedal: true }]
  ]);
  assertBeat(b, TOTAL_BEATS, 'SLY bar 68');

  return rh;
}

function buildLeftHand(tier: 'medio' | 'dificil'): TimedEvent[] {
  const lh: TimedEvent[] = [];
  let b = 0;
  const hard = tier === 'dificil';
  const main4: SlyChord[] = ['A', 'E/G#', 'F#m', 'D'];

  const push4 = (style: 'arp8' | 'arp16' | 'octArp16' | 'whole', vel: number) => {
    for (let i = 0; i < 4; i++) b = pushRollingLhBar(lh, b, main4[i], style, vel);
  };

  push4(hard ? 'arp16' : 'arp8', 0.44); // Intro 1–4
  push4(hard ? 'arp16' : 'arp8', 0.5); // Verse 1 5–8
  push4(hard ? 'arp16' : 'arp8', 0.52); // 9–12
  // Pre-Chorus 1 13–16: E - F#m - D - E
  b = pushRollingLhBar(lh, b, 'E', hard ? 'arp16' : 'arp8', 0.58);
  b = pushRollingLhBar(lh, b, 'F#m', hard ? 'arp16' : 'arp8', 0.6);
  b = pushRollingLhBar(lh, b, 'D', hard ? 'arp16' : 'arp8', 0.62);
  b = pushRollingLhBar(lh, b, 'E', hard ? 'arp16' : 'arp8', 0.64);
  // Chorus 1 17–24
  push4(hard ? 'octArp16' : 'arp16', 0.68);
  push4(hard ? 'octArp16' : 'arp16', 0.68);
  // Interlude 25–28
  push4(hard ? 'arp16' : 'arp8', 0.48);
  // Verse 2 29–36
  push4(hard ? 'arp16' : 'arp8', 0.54);
  push4(hard ? 'arp16' : 'arp8', 0.56);
  // Pre-Chorus 2 37–40
  b = pushRollingLhBar(lh, b, 'E', hard ? 'arp16' : 'arp8', 0.62);
  b = pushRollingLhBar(lh, b, 'F#m', hard ? 'arp16' : 'arp8', 0.64);
  b = pushRollingLhBar(lh, b, 'D', hard ? 'arp16' : 'arp8', 0.66);
  b = pushRollingLhBar(lh, b, 'E', hard ? 'arp16' : 'arp8', 0.68);
  // Chorus 2 41–48
  push4(hard ? 'octArp16' : 'arp16', 0.72);
  push4(hard ? 'octArp16' : 'arp16', 0.74);
  // Bridge 49–56: E - F#m - D - E - F#m - Bm - D - E
  const brChords: SlyChord[] = ['E', 'F#m', 'D', 'E', 'F#m', 'Bm', 'D', 'E'];
  brChords.forEach((c, i) => {
    b = pushRollingLhBar(lh, b, c, hard ? 'octArp16' : 'arp16', 0.72 + i * 0.01);
  });
  // Final Chorus 57–64
  push4(hard ? 'octArp16' : 'arp16', 0.78);
  push4(hard ? 'octArp16' : 'arp16', 0.72);
  // Outro 65–68
  b = pushRollingLhBar(lh, b, 'A', 'whole', 0.38);
  b = pushRollingLhBar(lh, b, 'E/G#', 'whole', 0.36);
  b = pushRollingLhBar(lh, b, 'D', 'whole', 0.34);
  b = pushSeq(lh, b, [[['A2', 'E3', 'A3'], 4, [5, 2, 1], undefined, { velocity: 0.38, pedal: true }]]);
  assertBeat(b, TOTAL_BEATS, 'SLY LH bar 68');

  return lh;
}

export const SOMEONE_LIKE_YOU_FACIL_ITEMS: SongStepInput[] = mergeHandsToSteps(
  buildRightHand('facil'),
  [],
  TOTAL_BEATS,
  { forceDefaultHand: 'right' }
);
export const SOMEONE_LIKE_YOU_INTERMEDIO_ITEMS: SongStepInput[] = mergeHandsToSteps(
  buildRightHand('medio'),
  buildLeftHand('medio'),
  TOTAL_BEATS
);
export const SOMEONE_LIKE_YOU_AVANZADO_ITEMS: SongStepInput[] = mergeHandsToSteps(
  buildRightHand('dificil'),
  buildLeftHand('dificil'),
  TOTAL_BEATS
);
