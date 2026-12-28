import type { SongStepInput } from '../../songbookHelper';
import { assertBeat, mergeHandsToSteps, pushSeq, TimedEvent } from './_popSongUtils';

/**
 * John Lennon — Imagine (full 60-bar arrangement in C major, 4/4).
 * Signature piano rock: gentle pulsing C — Cmaj7 — F with iconic A–Bb–B chromatic pickup!
 *
 * Structure (60 bars = 240 beats):
 *  - Bars  1–4:  Intro piano riff (C–Cmaj7–F + A–Bb–B pickup)
 *  - Bars  5–16: Verse 1 ("Imagine there's no heaven..." + "Imagine all the people, living for today")
 *  - Bars 17–18: Turnaround riff (2 bars)
 *  - Bars 19–30: Verse 2 ("Imagine there's no countries..." + "living life in peace")
 *  - Bars 31–38: Chorus ("You may say I'm a dreamer..." F–G–C–E7 ×3 + F–G–C)
 *  - Bars 39–50: Verse 3 ("Imagine no possessions..." + "sharing all the world")
 *  - Bars 51–58: Final Chorus ("You may say I'm a dreamer...")
 *  - Bars 59–60: Outro (peaceful C–Cmaj7–F -> C resolve)
 */

export const IMAGINE_FACIL_BPM = 72;
export const IMAGINE_INTERMEDIO_BPM = 76;
export const IMAGINE_AVANZADO_BPM = 80;

const TOTAL_BEATS = 60 * 4; // 240 beats

function pushRiffLhBarPair(lh: TimedEvent[], beat: number, vel: number, hard: boolean): number {
  const cNote = hard ? ['C2', 'C3'] : 'C3';
  const fNote = hard ? ['F2', 'C3'] : 'F2';
  return pushSeq(lh, beat, [
    [cNote, 1, hard ? [5, 1] : 1, undefined, { velocity: vel, pedal: true }],
    ['C3', 1, 1, undefined, { velocity: vel - 0.08 }],
    ['C3', 1, 1, undefined, { velocity: vel - 0.06 }],
    ['C3', 1, 1, undefined, { velocity: vel - 0.08 }],
    [fNote, 1, hard ? [5, 1] : 5, undefined, { velocity: vel, pedal: true }],
    ['F2', 1, 5, undefined, { velocity: vel - 0.08 }],
    ['F2', 1, 5, undefined, { velocity: vel - 0.06 }],
    ['F2', 1, 5, undefined, { velocity: vel - 0.08 }]
  ]);
}

function buildRightHand(tier: 'facil' | 'medio' | 'dificil'): TimedEvent[] {
  const rh: TimedEvent[] = [];
  let b = 0;
  const rich = tier === 'dificil';
  const easy = tier === 'facil';

  const ch = (notes: string[]) => (rich ? notes : notes[notes.length - 1]);

  const pushIntroPair = (vel: number, lyric?: string) => {
    // Bar 1: pulsing C (E4–G4) -> Cmaj7 (E4–G4–B4) — careful: no B4+C5 cluster!
    b = pushSeq(rh, b, [
      [easy ? 'G4' : ['E4', 'G4'], 1, undefined, lyric, { velocity: vel, ...(easy ? { pedal: true } : {}) }],
      [easy ? 'G4' : ['E4', 'G4'], 1, undefined, undefined, { velocity: vel - 0.06 }],
      [easy ? 'G4' : ['E4', 'G4'], 1, undefined, undefined, { velocity: vel - 0.04 }],
      [easy ? 'B4' : ['E4', 'G4', 'B4'], 1, undefined, undefined, { velocity: vel - 0.02 }],
      // Bar 2: F chord + iconic chromatic riff A4–Bb4–B4
      [easy ? 'A4' : ['F4', 'A4'], 1, undefined, undefined, { velocity: vel }],
      [easy ? 'A4' : ['F4', 'A4'], 1, undefined, undefined, { velocity: vel - 0.06 }],
      [easy ? 'A4' : ['F4', 'A4'], 1, undefined, undefined, { velocity: vel - 0.04 }],
      [easy ? 'A4' : 'A4', 0.33, 2, undefined, { velocity: vel - 0.02 }],
      [easy ? 'B4' : 'Bb4', 0.33, 3, undefined, { velocity: vel }],
      ['B4', 0.34, 4, undefined, { velocity: vel + 0.02 }]
    ]);
  };

  const pushVerse12 = (vel: number, l1: string, l2: string) => {
    // 8 bars C–Cmaj7–F phrases (4 pairs)
    const lines: Array<Array<[string | string[], number, number?, string?]>> = [
      [
        ['E4', 0.5, 1, l1],
        ['G4', 0.5, 2],
        ['G4', 0.5, 2],
        ['G4', 0.5, 2],
        ['B4', 0.5, 4],
        ['B4', 0.5, 4],
        ['A4', 1, 3],
        ['A4', 2, 3],
        ['A4', 0.5, 2],
        ['Bb4', 0.5, 3],
        ['B4', 1, 4]
      ],
      [
        ['G4', 0.5, 2],
        ['G4', 0.5, 2],
        ['G4', 0.5, 2],
        ['B4', 0.5, 4],
        ['B4', 0.5, 4],
        ['A4', 1.5, 3],
        ['A4', 2, 3],
        ['A4', 1, 2],
        ['B4', 1, 4]
      ],
      [
        ['E4', 0.5, 1],
        ['G4', 0.5, 2],
        ['G4', 0.5, 2],
        ['B4', 0.5, 4],
        ['A4', 1.5, 3],
        ['G4', 0.5, 2],
        ['A4', 2, 3],
        ['C5', 1, 5],
        ['A4', 1, 3]
      ],
      [
        ['G4', 0.5, 2],
        ['G4', 0.5, 2],
        ['G4', 0.5, 2],
        ['B4', 0.5, 4],
        ['B4', 0.5, 4],
        ['A4', 1.5, 3],
        ['A4', 2, 3],
        ['A4', 0.5, 2],
        ['B4', 1.5, 4]
      ]
    ];
    for (const pair of lines) {
      b = pushSeq(
        rh,
        b,
        pair.map(([n, d, f, ly]) => [
          rich && typeof n === 'string' && d >= 1 ? ['E4', n].filter((v, i, a) => a.indexOf(v) === i && v !== n ? true : i === 1) : n,
          d,
          f as 1 | 2 | 3 | 4 | 5 | undefined,
          ly,
          { velocity: vel }
        ])
      );
    }
    // 4-bar Pre-Chorus ("Imagine all the people, living for today")
    b = pushSeq(rh, b, [
      // Bar 9 (F | Am)
      ['A4', 0.5, 2, l2, { velocity: vel + 0.04 }],
      [rich ? ['F4', 'C5'] : 'C5', 0.5, undefined, undefined, { velocity: vel + 0.06 }],
      ['C5', 0.5, 4, undefined, { velocity: vel + 0.04 }],
      ['C5', 0.5, 4, undefined, { velocity: vel + 0.02 }],
      [rich ? ['E4', 'A4', 'C5'] : 'C5', 1, undefined, undefined, { velocity: vel + 0.06 }],
      ['B4', 0.5, 3, undefined, { velocity: vel }],
      ['A4', 0.5, 2, undefined, { velocity: vel - 0.02 }],
      // Bar 10 (Dm | F)
      [rich ? ['D4', 'F4', 'A4'] : 'A4', 1.5, undefined, undefined, { velocity: vel + 0.02 }],
      ['G4', 0.5, 1, undefined, { velocity: vel - 0.02 }],
      ['A4', 1, 2, undefined, { velocity: vel }],
      ['B4', 0.5, 3, undefined, { velocity: vel + 0.02 }],
      ['C5', 0.5, 4, undefined, { velocity: vel + 0.04 }],
      // Bar 11 (G): living for to-
      [rich ? ['G4', 'B4', 'D5'] : 'D5', 1.5, undefined, undefined, { velocity: vel + 0.06 }],
      ['C5', 0.5, 4, undefined, { velocity: vel + 0.02 }],
      ['B4', 1, 3, undefined, { velocity: vel }],
      ['G4', 1, 1, undefined, { velocity: vel - 0.04 }],
      // Bar 12 (G7): day...
      [rich ? ['F4', 'B4'] : 'B4', 2, undefined, undefined, { velocity: vel + 0.02 }],
      ['A4', 1, 2, undefined, { velocity: vel - 0.02 }],
      ['G4', 1, 1, undefined, { velocity: vel - 0.06 }]
    ]);
  };

  const pushChorus8 = (vel: number, lyric: string) => {
    // 3 lines of "You may say I'm a dreamer, but I'm not the only one" (F-G-C-E7)
    for (let i = 0; i < 3; i++) {
      b = pushSeq(rh, b, [
        [rich ? ['F4', 'A4', 'C5'] : 'C5', 0.5, undefined, i === 0 ? lyric : undefined, { velocity: vel + 0.06 }],
        ['C5', 0.5, 4, undefined, { velocity: vel + 0.02 }],
        ['C5', 0.5, 4, undefined, { velocity: vel + 0.02 }],
        ['D5', 0.5, 5, undefined, { velocity: vel + 0.06 }],
        [rich ? ['G4', 'B4', 'D5'] : 'D5', 1, undefined, undefined, { velocity: vel + 0.06 }],
        ['C5', 0.5, 4, undefined, { velocity: vel }],
        ['B4', 0.5, 3, undefined, { velocity: vel - 0.02 }],
        [rich ? ['E4', 'G4', 'C5'] : 'C5', 1, undefined, undefined, { velocity: vel + 0.04 }],
        ['B4', 0.5, 3, undefined, { velocity: vel }],
        ['A4', 0.5, 2, undefined, { velocity: vel - 0.02 }],
        [rich ? ['E4', 'G#4', 'B4'] : 'B4', 1.5, undefined, undefined, { velocity: vel + 0.02 }],
        ['G#4', 0.5, 2, undefined, { velocity: vel - 0.04 }]
      ]);
    }
    // Final 2 bars: "And the world will live as one" (F-G-C)
    b = pushSeq(rh, b, [
      [rich ? ['F4', 'A4', 'C5'] : 'C5', 1, undefined, undefined, { velocity: vel + 0.04 }],
      ['D5', 1, 5, undefined, { velocity: vel + 0.06 }],
      [rich ? ['G4', 'B4', 'D5'] : 'D5', 1, undefined, undefined, { velocity: vel + 0.04 }],
      ['B4', 1, 3, undefined, { velocity: vel }],
      [ch(['E4', 'G4', 'C5']), 4, undefined, undefined, { velocity: vel + 0.02 }]
    ]);
  };

  // Bars 1–4: Intro
  pushIntroPair(0.56, '🕊️ Intro');
  pushIntroPair(0.58);
  assertBeat(b, 16, 'Imagine bar 4');

  // Bars 5–16: Verse 1 (12 bars)
  pushVerse12(0.62, '🎵 Estrofa 1', 'Imagine all...');
  assertBeat(b, 64, 'Imagine bar 16');

  // Bars 17–18: Turnaround riff
  pushIntroPair(0.58, '✨ Riff');
  assertBeat(b, 72, 'Imagine bar 18');

  // Bars 19–30: Verse 2 (12 bars)
  pushVerse12(0.64, '🎵 Estrofa 2', 'Living in peace...');
  assertBeat(b, 120, 'Imagine bar 30');

  // Bars 31–38: Chorus 1 (8 bars)
  pushChorus8(0.72, '🌟 You may say...');
  assertBeat(b, 152, 'Imagine bar 38');

  // Bars 39–50: Verse 3 (12 bars)
  pushVerse12(0.66, '🎵 Estrofa 3', 'Sharing all...');
  assertBeat(b, 200, 'Imagine bar 50');

  // Bars 51–58: Final Chorus (8 bars)
  pushChorus8(0.78, '🔥 ¡Estribillo final!');
  assertBeat(b, 232, 'Imagine bar 58');

  // Bars 59–60: Outro (peaceful resolve)
  b = pushSeq(rh, b, [
    [easy ? 'G4' : ['E4', 'G4'], 1, undefined, '🌸 Final', { velocity: 0.48 }],
    [easy ? 'B4' : ['E4', 'G4', 'B4'], 1, undefined, undefined, { velocity: 0.46 }],
    [easy ? 'A4' : ['F4', 'A4'], 2, undefined, undefined, { velocity: 0.44 }],
    [rich ? ['E4', 'G4', 'C5', 'E5'] : ['E4', 'G4', 'C5'], 4, undefined, '✨ ¡Brava!', { velocity: 0.48, pedal: true }]
  ]);
  assertBeat(b, TOTAL_BEATS, 'Imagine bar 60');

  return rh;
}

function buildLeftHand(tier: 'medio' | 'dificil'): TimedEvent[] {
  const lh: TimedEvent[] = [];
  let b = 0;
  const hard = tier === 'dificil';

  const pushPre4 = (vel: number) => {
    b = pushSeq(lh, b, [
      // F | Am
      [hard ? ['F2', 'C3'] : 'F2', 2, hard ? [5, 1] : 1, undefined, { velocity: vel, pedal: true }],
      [hard ? ['E2', 'C3'] : 'E2', 2, hard ? [5, 1] : 2, undefined, { velocity: vel, pedal: true }],
      // Dm | F
      [hard ? ['D2', 'A2'] : 'D2', 2, hard ? [5, 1] : 3, undefined, { velocity: vel, pedal: true }],
      [hard ? ['C2', 'F2'] : 'C2', 2, hard ? [5, 1] : 4, undefined, { velocity: vel, pedal: true }],
      // G
      [hard ? ['G2', 'D3'] : 'G2', 1, hard ? [5, 1] : 2, undefined, { velocity: vel + 0.02, pedal: true }],
      ['G2', 1, 2, undefined, { velocity: vel - 0.06 }],
      ['G2', 1, 2, undefined, { velocity: vel - 0.04 }],
      ['G2', 1, 2, undefined, { velocity: vel - 0.06 }],
      // G7
      [hard ? ['G2', 'D3'] : 'G2', 2, hard ? [5, 1] : 2, undefined, { velocity: vel, pedal: true }],
      ['G2', 2, 2, undefined, { velocity: vel - 0.08 }]
    ]);
  };

  const pushChorusLh8 = (vel: number) => {
    for (let i = 0; i < 3; i++) {
      b = pushSeq(lh, b, [
        [hard ? ['F2', 'C3'] : 'F2', 2, hard ? [5, 1] : 2, undefined, { velocity: vel, pedal: true }],
        [hard ? ['G2', 'D3'] : 'G2', 2, hard ? [5, 1] : 1, undefined, { velocity: vel, pedal: true }],
        [hard ? ['C2', 'G2'] : 'C2', 2, hard ? [5, 1] : 5, undefined, { velocity: vel, pedal: true }],
        [hard ? ['E2', 'B2'] : 'E2', 2, hard ? [5, 1] : 3, undefined, { velocity: vel, pedal: true }]
      ]);
    }
    b = pushSeq(lh, b, [
      [hard ? ['F2', 'C3'] : 'F2', 2, hard ? [5, 1] : 2, undefined, { velocity: vel, pedal: true }],
      [hard ? ['G2', 'D3'] : 'G2', 2, hard ? [5, 1] : 1, undefined, { velocity: vel, pedal: true }],
      [hard ? ['C2', 'G2', 'C3'] : ['C3', 'G3'], 4, hard ? [5, 2, 1] : [5, 1], undefined, { velocity: vel, pedal: true }]
    ]);
  };

  // Bars 1–4 Intro
  b = pushRiffLhBarPair(lh, b, 0.48, hard);
  b = pushRiffLhBarPair(lh, b, 0.5, hard);
  // Bars 5–16 Verse 1
  for (let i = 0; i < 4; i++) b = pushRiffLhBarPair(lh, b, 0.52, hard);
  pushPre4(0.56);
  // Bars 17–18 Turnaround
  b = pushRiffLhBarPair(lh, b, 0.5, hard);
  // Bars 19–30 Verse 2
  for (let i = 0; i < 4; i++) b = pushRiffLhBarPair(lh, b, 0.54, hard);
  pushPre4(0.58);
  // Bars 31–38 Chorus 1
  pushChorusLh8(0.64);
  // Bars 39–50 Verse 3
  for (let i = 0; i < 4; i++) b = pushRiffLhBarPair(lh, b, 0.56, hard);
  pushPre4(0.6);
  // Bars 51–58 Final Chorus
  pushChorusLh8(0.7);
  // Bars 59–60 Outro
  b = pushSeq(lh, b, [
    [hard ? ['C2', 'G2'] : 'C3', 2, hard ? [5, 1] : 1, undefined, { velocity: 0.44, pedal: true }],
    [hard ? ['F2', 'C3'] : 'F2', 2, hard ? [5, 1] : 5, undefined, { velocity: 0.42, pedal: true }],
    [hard ? ['C2', 'G2', 'C3'] : ['C3', 'G3'], 4, hard ? [5, 2, 1] : [5, 1], undefined, { velocity: 0.42, pedal: true }]
  ]);
  assertBeat(b, TOTAL_BEATS, 'Imagine LH bar 60');

  return lh;
}

export const IMAGINE_FACIL_ITEMS: SongStepInput[] = mergeHandsToSteps(
  buildRightHand('facil'),
  [],
  TOTAL_BEATS,
  { forceDefaultHand: 'right' }
);
export const IMAGINE_INTERMEDIO_ITEMS: SongStepInput[] = mergeHandsToSteps(
  buildRightHand('medio'),
  buildLeftHand('medio'),
  TOTAL_BEATS
);
export const IMAGINE_AVANZADO_ITEMS: SongStepInput[] = mergeHandsToSteps(
  buildRightHand('dificil'),
  buildLeftHand('dificil'),
  TOTAL_BEATS
);
