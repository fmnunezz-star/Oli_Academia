import type { SongStepInput } from '../../songbookHelper';
import { assertBeat, mergeHandsToSteps, pushSeq, TimedEvent } from './_popSongUtils';

/**
 * Coldplay — Clocks (full 104-bar arrangement in Eb major / Bbm / Fm + Gb-Db-Ab bridge, 4/4).
 * Signature 3+3+2 cascading arpeggio ostinato across the entire piece!
 *
 * Structure (104 bars = 416 beats):
 *  - Bars   1–8:  Intro (iconic Eb–Bbm–Bbm–Fm 3+3+2 cascade ×2)
 *  - Bars   9–24: Verse 1 ("The lights go out and I can't be saved...")
 *  - Bars  25–32: Chorus 1 ("You are... you are...")
 *  - Bars  33–40: Interlude Riff (driving full-piano ostinato ×2)
 *  - Bars  41–56: Verse 2 ("Confusion never stops, closing walls and ticking clocks...")
 *  - Bars  57–64: Chorus 2 ("You are... you are...")
 *  - Bars  65–76: Bridge ("And nothing else compares" — Gb–Db–Ab shift!)
 *  - Bars  77–80: Riff Return Transition (Eb–Bbm–Bbm–Fm)
 *  - Bars  81–96: Final Chorus & Climax ("Home, home, where I wanted to go...")
 *  - Bars  97–104: Outro (cascading ostinato gradually fading to Eb major)
 */

export const CLOCKS_FACIL_BPM = 108;
export const CLOCKS_INTERMEDIO_BPM = 122;
export const CLOCKS_AVANZADO_BPM = 130;

const TOTAL_BEATS = 104 * 4; // 416 beats

type ClocksChord = 'Eb' | 'Bbm' | 'Fm' | 'Gb' | 'Db' | 'Ab';

const RIFF_332: Record<ClocksChord, [string, string, string]> = {
  Eb: ['Eb5', 'Bb4', 'G4'],
  Bbm: ['Db5', 'Bb4', 'F4'],
  Fm: ['C5', 'Ab4', 'F4'],
  Gb: ['Gb5', 'Db5', 'Bb4'],
  Db: ['F5', 'Db5', 'Ab4'],
  Ab: ['Eb5', 'C5', 'Ab4']
};

function pushOstinatoBar(
  rh: TimedEvent[],
  beat: number,
  chord: ClocksChord,
  vel: number,
  rich: boolean,
  lyric?: string
): number {
  const [hi, mid, lo] = RIFF_332[chord];
  const hiOct = rich ? [lo.replace(/\d$/, (d) => String(parseInt(d, 10) + 1)), hi] : hi;
  // Wait: lo+1oct is e.g. G5 when hi is Eb5 (span 4st) — keep clean octave or hi alone:
  const topNote = rich ? [mid, hi] : hi;
  return pushSeq(rh, beat, [
    [topNote, 0.5, undefined, lyric, { velocity: vel + 0.06 }],
    [mid, 0.5, 3, undefined, { velocity: vel - 0.02 }],
    [lo, 0.5, 1, undefined, { velocity: vel - 0.05 }],
    [topNote, 0.5, undefined, undefined, { velocity: vel + 0.05 }],
    [mid, 0.5, 3, undefined, { velocity: vel - 0.02 }],
    [lo, 0.5, 1, undefined, { velocity: vel - 0.05 }],
    [hi, 0.5, 5, undefined, { velocity: vel + 0.04 }],
    [mid, 0.5, 3, undefined, { velocity: vel - 0.03 }]
  ]);
  void hiOct;
}

function pushLhBar(
  lh: TimedEvent[],
  beat: number,
  chord: ClocksChord,
  style: 'soft' | 'drive' | 'oct',
  vel: number
): number {
  const map: Record<ClocksChord, [string, string, string]> = {
    Eb: ['Eb2', 'Eb3', 'Bb2'],
    Bbm: ['Bb1', 'Bb2', 'F2'],
    Fm: ['F2', 'F3', 'C3'],
    Gb: ['Gb2', 'Gb3', 'Db3'],
    Db: ['Db2', 'Db3', 'Ab2'],
    Ab: ['Ab1', 'Ab2', 'Eb2']
  };
  const [lo, hi, fifth] = map[chord];
  if (style === 'soft') {
    return pushSeq(lh, beat, [
      [hi, 1.5, 2, undefined, { velocity: vel, pedal: true }],
      [fifth, 1.5, 5, undefined, { velocity: vel - 0.05 }],
      [hi, 1, 2, undefined, { velocity: vel - 0.06 }]
    ]);
  }
  if (style === 'drive') {
    return pushSeq(lh, beat, [
      [hi, 1, 2, undefined, { velocity: vel + 0.04, pedal: true }],
      [fifth, 0.5, 5, undefined, { velocity: vel - 0.04 }],
      [hi, 1, 2, undefined, { velocity: vel + 0.02 }],
      [fifth, 0.5, 5, undefined, { velocity: vel - 0.04 }],
      [hi, 1, 2, undefined, { velocity: vel }]
    ]);
  }
  // oct: powerful pulsing octave downbeats (3+3+2 rock feel)
  return pushSeq(lh, beat, [
    [[lo, hi], 1.5, [5, 1], undefined, { velocity: vel + 0.08, pedal: true }],
    [[lo, hi], 1.5, [5, 1], undefined, { velocity: vel + 0.04 }],
    [[fifth, hi], 1, [5, 1], undefined, { velocity: vel + 0.02 }]
  ]);
}

const MAIN_4: ClocksChord[] = ['Eb', 'Bbm', 'Bbm', 'Fm'];

function buildRightHand(tier: 'facil' | 'medio' | 'dificil'): TimedEvent[] {
  const rh: TimedEvent[] = [];
  let b = 0;
  const rich = tier === 'dificil';
  const easy = tier === 'facil';

  const pushRiff4 = (vel: number, lyric?: string) => {
    for (let i = 0; i < 4; i++) {
      b = pushOstinatoBar(rh, b, MAIN_4[i], vel, rich, i === 0 ? lyric : undefined);
    }
  };

  const pushVerse16 = (vel: number, l1: string, l2: string) => {
    // 4-bar riff + melody phrasing alternating vocal lines & ostinato echo
    const phraseBars: Array<Array<[string | string[], number, number?, string?]>> = [
      // Bars 1–4: The lights go out and I can't be saved
      [
        [rich ? ['G4', 'Bb4', 'Eb5'] : 'Eb5', 1, undefined, l1],
        ['Eb5', 0.5, 5],
        ['D5', 0.5, 4],
        ['Bb4', 1, 2],
        ['G4', 1, 1]
      ],
      [
        [rich ? ['F4', 'Bb4', 'Db5'] : 'Db5', 1.5, undefined],
        ['C5', 0.5, 4],
        ['Bb4', 1, 2],
        ['F4', 1, 1]
      ],
      [
        ['Db5', 1, 5],
        ['C5', 0.5, 4],
        ['Bb4', 0.5, 3],
        ['F4', 1.5, 1],
        ['G4', 0.5, 2]
      ],
      [
        [rich ? ['F4', 'Ab4', 'C5'] : 'C5', 2, undefined],
        ['Ab4', 1, 2],
        ['F4', 1, 1]
      ]
    ];
    for (const p of phraseBars) {
      b = pushSeq(
        rh,
        b,
        p.map(([n, d, f, ly]) => [n, d, f as 1 | 2 | 3 | 4 | 5 | undefined, ly, { velocity: vel, ...(easy ? { pedal: true } : {}) }])
      );
    }
    // Bars 5–8: ostinato echo
    pushRiff4(vel - 0.02);
    // Bars 9–12: Am I a part of the cure / or am I part of the disease?
    const p2: Array<Array<[string | string[], number, number?, string?]>> = [
      [
        [rich ? ['Bb4', 'Eb5', 'G5'] : 'G5', 1, undefined, l2],
        ['F5', 0.5, 4],
        ['Eb5', 1, 3],
        ['Bb4', 1.5, 1]
      ],
      [
        [rich ? ['Bb4', 'Db5', 'F5'] : 'F5', 1, undefined],
        ['Eb5', 0.5, 4],
        ['Db5', 1, 3],
        ['Bb4', 1.5, 1]
      ],
      [
        ['F5', 0.5, 5],
        ['Eb5', 0.5, 4],
        ['Db5', 1, 3],
        ['C5', 0.5, 2],
        ['Bb4', 1.5, 1]
      ],
      [
        [rich ? ['Ab4', 'C5', 'Eb5'] : 'C5', 2, undefined],
        ['Bb4', 1, 2],
        ['Ab4', 1, 1]
      ]
    ];
    for (const p of p2) {
      b = pushSeq(
        rh,
        b,
        p.map(([n, d, f, ly]) => [n, d, f as 1 | 2 | 3 | 4 | 5 | undefined, ly, { velocity: vel + 0.03 }])
      );
    }
    // Bars 13–16: ostinato echo
    pushRiff4(vel);
  };

  const pushChorus8 = (vel: number, oct: boolean, lyric: string) => {
    const hi = (n: string) => (oct && rich ? [n.replace(/\d$/, (d) => String(parseInt(d, 10) - 1)), n] : n);
    // "You are... you are..." (soaring Eb5-G5 / F5-Db5 / C5)
    for (let rep = 0; rep < 2; rep++) {
      b = pushSeq(rh, b, [
        [hi('G5'), 2.5, undefined, rep === 0 ? lyric : undefined, { velocity: vel + 0.06 }],
        ['F5', 1.5, 4, undefined, { velocity: vel + 0.02 }],
        [hi('F5'), 2.5, undefined, undefined, { velocity: vel + 0.04 }],
        ['Eb5', 1.5, 3, undefined, { velocity: vel }],
        [hi('Db5'), 2, undefined, undefined, { velocity: vel + 0.02 }],
        ['Eb5', 1, 4, undefined, { velocity: vel + 0.04 }],
        ['F5', 1, 5, undefined, { velocity: vel + 0.06 }],
        [rich ? ['Ab4', 'C5', 'F5'] : 'C5', 3, undefined, undefined, { velocity: vel }],
        ['Bb4', 1, 2, undefined, { velocity: vel - 0.04 }]
      ]);
    }
  };

  // Bars 1–8: Intro (2 full riff cycles)
  pushRiff4(0.56, '🕰️ Intro');
  pushRiff4(0.62);
  assertBeat(b, 32, 'Clocks bar 8');

  // Bars 9–24: Verse 1
  pushVerse16(0.66, '🎵 Estrofa 1', 'Am I a part...');
  assertBeat(b, 96, 'Clocks bar 24');

  // Bars 25–32: Chorus 1
  pushChorus8(0.74, false, '🌟 You are...');
  assertBeat(b, 128, 'Clocks bar 32');

  // Bars 33–40: Interlude Riff
  pushRiff4(0.72, '✨ Riff');
  pushRiff4(0.76);
  assertBeat(b, 160, 'Clocks bar 40');

  // Bars 41–56: Verse 2
  pushVerse16(0.68, '🎵 Estrofa 2', 'Closing walls...');
  assertBeat(b, 224, 'Clocks bar 56');

  // Bars 57–64: Chorus 2
  pushChorus8(0.78, false, '🌟 You are...');
  assertBeat(b, 256, 'Clocks bar 64');

  // Bars 65–76: Bridge ("And nothing else compares" — Gb–Db–Ab!)
  for (let rep = 0; rep < 3; rep++) {
    const v = 0.72 + rep * 0.06;
    const lbl = rep === 0 ? '🌉 Nothing else compares' : undefined;
    // Bar 1 (Gb)
    b = pushSeq(rh, b, [
      [rich ? ['Bb4', 'Db5', 'Gb5'] : 'Gb5', 1, undefined, lbl, { velocity: v + 0.06 }],
      [rich ? ['Bb4', 'Db5', 'Gb5'] : 'Gb5', 1, undefined, undefined, { velocity: v }],
      ['F5', 1, 4, undefined, { velocity: v }],
      ['Eb5', 1, 3, undefined, { velocity: v - 0.02 }]
    ]);
    // Bar 2 (Db)
    b = pushSeq(rh, b, [
      [rich ? ['Ab4', 'Db5', 'F5'] : 'F5', 1.5, undefined, undefined, { velocity: v + 0.04 }],
      ['Eb5', 0.5, 4, undefined, { velocity: v }],
      ['Db5', 1, 3, undefined, { velocity: v }],
      ['Eb5', 1, 4, undefined, { velocity: v + 0.02 }]
    ]);
    // Bars 3–4 (Ab)
    b = pushSeq(rh, b, [
      [rich ? ['Ab4', 'C5', 'Eb5'] : 'Eb5', 1, undefined, undefined, { velocity: v + 0.04 }],
      [rich ? ['Ab4', 'C5', 'Eb5'] : 'Eb5', 1, undefined, undefined, { velocity: v }],
      ['F5', 1, 5, undefined, { velocity: v + 0.04 }],
      ['Eb5', 1, 4, undefined, { velocity: v }],
      [rich ? ['Ab4', 'C5', 'Eb5'] : 'C5', 2, undefined, undefined, { velocity: v + 0.02 }],
      ['Db5', 1, 3, undefined, { velocity: v }],
      ['Eb5', 1, 4, undefined, { velocity: v + 0.04 }]
    ]);
  }
  assertBeat(b, 304, 'Clocks bar 76');

  // Bars 77–80: Riff Return Transition
  pushRiff4(0.8, '⚡ Regreso');
  assertBeat(b, 320, 'Clocks bar 80');

  // Bars 81–96: Final Chorus & Climax ("Home, home, where I wanted to go...")
  pushChorus8(0.84, true, '🔥 Home, home...');
  pushRiff4(0.88, '🔥 ¡Clímax!');
  pushRiff4(0.82);
  assertBeat(b, 384, 'Clocks bar 96');

  // Bars 97–104: Outro (fading cascade -> Eb major)
  pushRiff4(0.62, '🌙 Final');
  b = pushOstinatoBar(rh, b, 'Eb', 0.52, false);
  b = pushOstinatoBar(rh, b, 'Bbm', 0.46, false);
  b = pushOstinatoBar(rh, b, 'Fm', 0.4, false);
  b = pushSeq(rh, b, [
    [rich ? ['G4', 'Bb4', 'Eb5', 'G5'] : ['G4', 'Bb4', 'Eb5'], 4, undefined, '✨ ¡Brava!', { velocity: 0.44, pedal: true }]
  ]);
  assertBeat(b, TOTAL_BEATS, 'Clocks bar 104');

  return rh;
}

function buildLeftHand(tier: 'medio' | 'dificil'): TimedEvent[] {
  const lh: TimedEvent[] = [];
  let b = 0;
  const hard = tier === 'dificil';

  const push4 = (style: 'soft' | 'drive' | 'oct', vel: number) => {
    for (let i = 0; i < 4; i++) b = pushLhBar(lh, b, MAIN_4[i], style, vel);
  };

  // Bars 1–8 Intro (start gentle, then bring in pulse)
  b = pushSeq(lh, b, [
    ['Eb3', 4, 2, undefined, { velocity: 0.4, pedal: true }],
    ['Bb2', 4, 4, undefined, { velocity: 0.4, pedal: true }],
    ['Bb2', 4, 4, undefined, { velocity: 0.42, pedal: true }],
    ['F2', 4, 5, undefined, { velocity: 0.42, pedal: true }]
  ]);
  push4(hard ? 'drive' : 'soft', 0.54);
  // Bars 9–24 Verse 1
  for (let i = 0; i < 4; i++) push4(hard ? 'drive' : 'soft', 0.58 + i * 0.02);
  // Bars 25–32 Chorus 1
  push4(hard ? 'oct' : 'drive', 0.68);
  push4(hard ? 'oct' : 'drive', 0.72);
  // Bars 33–40 Interlude
  push4(hard ? 'oct' : 'drive', 0.7);
  push4(hard ? 'oct' : 'drive', 0.72);
  // Bars 41–56 Verse 2
  for (let i = 0; i < 4; i++) push4(hard ? 'drive' : 'soft', 0.62 + i * 0.02);
  // Bars 57–64 Chorus 2
  push4(hard ? 'oct' : 'drive', 0.74);
  push4(hard ? 'oct' : 'drive', 0.76);
  // Bars 65–76 Bridge (Gb - Db - Ab - Ab ×3)
  for (let rep = 0; rep < 3; rep++) {
    const v = 0.68 + rep * 0.06;
    const st = hard ? 'oct' : 'drive';
    b = pushLhBar(lh, b, 'Gb', st, v);
    b = pushLhBar(lh, b, 'Db', st, v);
    b = pushLhBar(lh, b, 'Ab', st, v);
    b = pushLhBar(lh, b, 'Ab', st, v);
  }
  // Bars 77–80 Return
  push4(hard ? 'oct' : 'drive', 0.76);
  // Bars 81–96 Final Chorus & Climax
  for (let i = 0; i < 4; i++) push4(hard ? 'oct' : 'drive', 0.8 + (i === 2 ? 0.04 : 0));
  // Bars 97–104 Outro
  push4('soft', 0.52);
  b = pushLhBar(lh, b, 'Eb', 'soft', 0.44);
  b = pushLhBar(lh, b, 'Bbm', 'soft', 0.4);
  b = pushLhBar(lh, b, 'Fm', 'soft', 0.36);
  b = pushSeq(lh, b, [
    [hard ? ['Eb2', 'Bb2', 'Eb3'] : ['Eb3', 'Bb3'], 4, undefined, undefined, { velocity: 0.42, pedal: true }]
  ]);
  assertBeat(b, TOTAL_BEATS, 'Clocks LH bar 104');

  return lh;
}

export const CLOCKS_FACIL_ITEMS: SongStepInput[] = mergeHandsToSteps(
  buildRightHand('facil'),
  [],
  TOTAL_BEATS,
  { forceDefaultHand: 'right' }
);
export const CLOCKS_INTERMEDIO_ITEMS: SongStepInput[] = mergeHandsToSteps(
  buildRightHand('medio'),
  buildLeftHand('medio'),
  TOTAL_BEATS
);
export const CLOCKS_AVANZADO_ITEMS: SongStepInput[] = mergeHandsToSteps(
  buildRightHand('dificil'),
  buildLeftHand('dificil'),
  TOTAL_BEATS
);
