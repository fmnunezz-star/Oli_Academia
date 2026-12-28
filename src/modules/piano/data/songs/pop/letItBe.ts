import type { SongStepInput } from '../../songbookHelper';
import { assertBeat, mergeHandsToSteps, pushSeq, TimedEvent } from './_popSongUtils';

/**
 * The Beatles — Let It Be (full 64-bar gospel-ballad arrangement in C major, 4/4).
 *
 * Structure (64 bars = 256 beats):
 *  - Bars  1–4:  Intro (classic gospel C–G–Am–F | C–G–F(E–D)–C piano intro)
 *  - Bars  5–12: Verse 1 ("When I find myself in times of trouble...")
 *  - Bars 13–20: Verse 1B ("And in my hour of darkness...")
 *  - Bars 21–24: Chorus 1 ("Let it be, let it be...")
 *  - Bars 25–32: Verse 2 ("And when the broken-hearted people...")
 *  - Bars 33–36: Chorus 2
 *  - Bars 37–44: Instrumental Interlude / Solo (8 bars + iconic descending turnaround)
 *  - Bars 45–52: Verse 3 ("And when the night is cloudy...")
 *  - Bars 53–56: Chorus 3 (rising climax)
 *  - Bars 57–60: Chorus 4 (triumphant gospel encore)
 *  - Bars 61–64: Outro (double descending walkdown F–Em–Dm–C fading warmly)
 */

export const LET_IT_BE_FACIL_BPM = 72;
export const LET_IT_BE_INTERMEDIO_BPM = 76;
export const LET_IT_BE_AVANZADO_BPM = 80;

const TOTAL_BEATS = 64 * 4; // 256 beats

function pushBeatlesLhBar(
  lh: TimedEvent[],
  beat: number,
  leftHalf: 'C' | 'Am' | 'F' | 'G' | 'Dm',
  rightHalf: 'G' | 'F' | 'C' | 'walk' | 'Fhold',
  vel: number,
  hard: boolean
): number {
  const halfChord = (ch: 'C' | 'Am' | 'F' | 'G' | 'Dm'): [string[], string[]] => {
    switch (ch) {
      case 'C':
        return [hard ? ['C2', 'C3'] : ['C3'], ['G3']];
      case 'Am':
        return [hard ? ['A2', 'E3'] : ['A2'], ['E3']];
      case 'F':
        return [hard ? ['F2', 'C3'] : ['F2'], ['C3']];
      case 'G':
        return [hard ? ['G2', 'D3'] : ['G2'], ['D3']];
      case 'Dm':
        return [hard ? ['D2', 'A2'] : ['D2'], ['A2']];
    }
  };
  const [l1, l2] = halfChord(leftHalf);
  let b = pushSeq(lh, beat, [
    [l1, 1, l1.length === 2 ? [5, 1] : 5, undefined, { velocity: vel, pedal: true }],
    [l2, 1, 1, undefined, { velocity: vel - 0.08 }]
  ]);
  if (rightHalf === 'walk') {
    // Classic Beatles descending bass walkdown: F - E - D - C (over beats 3–4 leading to C)
    return pushSeq(lh, b, [
      [hard ? ['F2', 'F3'] : 'F3', 0.5, hard ? [5, 1] : 1, undefined, { velocity: vel, pedal: true }],
      [hard ? ['E2', 'E3'] : 'E3', 0.5, hard ? [5, 1] : 2, undefined, { velocity: vel - 0.02 }],
      [hard ? ['D2', 'D3'] : 'D3', 0.5, hard ? [5, 1] : 3, undefined, { velocity: vel - 0.04 }],
      [hard ? ['C2', 'C3'] : 'C3', 0.5, hard ? [5, 1] : 4, undefined, { velocity: vel - 0.06 }]
    ]);
  }
  const rKey = rightHalf === 'Fhold' ? 'F' : rightHalf;
  const [r1, r2] = halfChord(rKey);
  return pushSeq(lh, b, [
    [r1, 1, r1.length === 2 ? [5, 1] : 5, undefined, { velocity: vel, pedal: true }],
    [r2, 1, 1, undefined, { velocity: vel - 0.08 }]
  ]);
}

function buildRightHand(tier: 'facil' | 'medio' | 'dificil'): TimedEvent[] {
  const rh: TimedEvent[] = [];
  let b = 0;
  const rich = tier === 'dificil';
  const easy = tier === 'facil';

  const ch = (notes: string[]) => (rich ? notes : notes[notes.length - 1]);

  const pushIntro4 = (vel: number, lyric?: string) => {
    b = pushSeq(rh, b, [
      [ch(['E4', 'G4', 'C5']), 1, undefined, lyric, { velocity: vel, ...(easy ? { pedal: true } : {}) }],
      [ch(['E4', 'G4', 'C5']), 1, undefined, undefined, { velocity: vel - 0.06 }],
      [ch(['D4', 'G4', 'B4']), 1, undefined, undefined, { velocity: vel }],
      [ch(['D4', 'G4', 'B4']), 1, undefined, undefined, { velocity: vel - 0.06 }],
      [ch(['E4', 'A4', 'C5']), 1, undefined, undefined, { velocity: vel }],
      [ch(['C4', 'E4', 'A4']), 1, undefined, undefined, { velocity: vel - 0.06 }],
      [ch(['C4', 'F4', 'A4']), 1, undefined, undefined, { velocity: vel }],
      [ch(['C4', 'F4', 'A4']), 1, undefined, undefined, { velocity: vel - 0.06 }],
      [ch(['E4', 'G4', 'C5']), 1, undefined, undefined, { velocity: vel }],
      [ch(['E4', 'G4', 'C5']), 1, undefined, undefined, { velocity: vel - 0.06 }],
      [ch(['D4', 'G4', 'B4']), 1, undefined, undefined, { velocity: vel }],
      [ch(['D4', 'G4', 'B4']), 1, undefined, undefined, { velocity: vel - 0.06 }],
      [ch(['C4', 'F4', 'A4']), 0.5, undefined, undefined, { velocity: vel }],
      [ch(['C4', 'E4', 'G4']), 0.5, undefined, undefined, { velocity: vel - 0.02 }],
      [ch(['A3', 'D4', 'F4']), 1, undefined, undefined, { velocity: vel - 0.04 }],
      [ch(['C4', 'E4', 'G4']), 2, undefined, undefined, { velocity: vel }]
    ]);
  };

  const pushVerse8 = (vel: number, lyricStart: string, lyricMid: string) => {
    // Bar 1 (C | G): When I find myself in times of
    b = pushSeq(rh, b, [
      ['G4', 0.5, 2, lyricStart, { velocity: vel }],
      ['G4', 0.5, 2, undefined, { velocity: vel - 0.04 }],
      [rich ? ['E4', 'A4'] : 'A4', 0.5, undefined, undefined, { velocity: vel + 0.02 }],
      ['E4', 0.5, 1, undefined, { velocity: vel - 0.04 }],
      ['G4', 0.5, 2, undefined, { velocity: vel }],
      ['G4', 0.5, 2, undefined, { velocity: vel - 0.02 }],
      ['C5', 0.5, 4, undefined, { velocity: vel + 0.04 }],
      ['D5', 0.5, 5, undefined, { velocity: vel + 0.06 }]
    ]);
    // Bar 2 (Am | F): trouble, Mother Mary comes to me
    b = pushSeq(rh, b, [
      [rich ? ['G4', 'C5', 'E5'] : 'E5', 0.5, undefined, undefined, { velocity: vel + 0.06 }],
      ['E5', 0.5, 5, undefined, { velocity: vel + 0.02 }],
      ['E5', 0.5, 5, undefined, { velocity: vel + 0.02 }],
      ['D5', 0.5, 4, undefined, { velocity: vel }],
      [rich ? ['F4', 'A4', 'D5'] : 'D5', 0.5, undefined, undefined, { velocity: vel + 0.02 }],
      ['C5', 0.5, 3, undefined, { velocity: vel }],
      ['C5', 1, 3, undefined, { velocity: vel - 0.04 }]
    ]);
    // Bar 3 (C | G): speaking words of wisdom, let it
    b = pushSeq(rh, b, [
      ['E5', 0.5, 5, undefined, { velocity: vel + 0.04 }],
      ['E5', 0.5, 5, undefined, { velocity: vel }],
      [rich ? ['G4', 'F5'] : 'F5', 0.5, undefined, undefined, { velocity: vel + 0.05 }],
      ['E5', 0.5, 4, undefined, { velocity: vel + 0.02 }],
      ['E5', 0.5, 4, undefined, { velocity: vel }],
      ['D5', 0.5, 3, undefined, { velocity: vel - 0.02 }],
      ['E5', 0.5, 4, undefined, { velocity: vel + 0.02 }],
      ['D5', 0.5, 3, undefined, { velocity: vel }]
    ]);
    // Bar 4 (F | walk->C): be.
    b = pushSeq(rh, b, [
      [rich ? ['F4', 'A4', 'C5'] : 'C5', 2, undefined, undefined, { velocity: vel }],
      [ch(['E4', 'G4', 'C5']), 2, undefined, undefined, { velocity: vel - 0.04 }]
    ]);
    // Bar 5 (C | G)
    b = pushSeq(rh, b, [
      ['G4', 0.5, 2, lyricMid, { velocity: vel }],
      ['G4', 0.5, 2, undefined, { velocity: vel - 0.04 }],
      ['A4', 0.5, 3, undefined, { velocity: vel + 0.02 }],
      ['E4', 0.5, 1, undefined, { velocity: vel - 0.04 }],
      ['G4', 0.5, 2, undefined, { velocity: vel }],
      ['C5', 0.5, 4, undefined, { velocity: vel + 0.04 }],
      ['D5', 1, 5, undefined, { velocity: vel + 0.06 }]
    ]);
    // Bar 6 (Am | F)
    b = pushSeq(rh, b, [
      [rich ? ['E4', 'A4', 'E5'] : 'E5', 1, undefined, undefined, { velocity: vel + 0.06 }],
      ['E5', 0.5, 5, undefined, { velocity: vel + 0.02 }],
      ['D5', 0.5, 4, undefined, { velocity: vel }],
      [rich ? ['F4', 'A4', 'D5'] : 'D5', 0.5, undefined, undefined, { velocity: vel + 0.02 }],
      ['C5', 0.5, 3, undefined, { velocity: vel }],
      ['C5', 1, 3, undefined, { velocity: vel - 0.04 }]
    ]);
    // Bar 7 (C | G): whisper words of wisdom, let it
    b = pushSeq(rh, b, [
      ['E5', 0.5, 5, undefined, { velocity: vel + 0.04 }],
      ['E5', 0.5, 5, undefined, { velocity: vel }],
      [rich ? ['G4', 'F5'] : 'F5', 0.5, undefined, undefined, { velocity: vel + 0.06 }],
      ['E5', 0.5, 4, undefined, { velocity: vel + 0.02 }],
      ['E5', 0.5, 4, undefined, { velocity: vel }],
      ['D5', 0.5, 3, undefined, { velocity: vel - 0.02 }],
      ['E5', 0.5, 4, undefined, { velocity: vel + 0.02 }],
      ['D5', 0.5, 3, undefined, { velocity: vel }]
    ]);
    // Bar 8 (F | walk->C): be.
    b = pushSeq(rh, b, [
      [rich ? ['F4', 'A4', 'C5'] : 'C5', 1.5, undefined, undefined, { velocity: vel }],
      ['G4', 0.5, 2, undefined, { velocity: vel - 0.04 }],
      [ch(['E4', 'G4', 'C5']), 2, undefined, undefined, { velocity: vel - 0.02 }]
    ]);
  };

  const pushChorus4 = (vel: number, oct: boolean, lyric: string) => {
    const t = (n: string) => (oct && rich ? [n, n.replace(/\d$/, (d) => String(parseInt(d, 10) + 1))] : n);
    // Bar 1 (Am | G): Let it be, let it be
    b = pushSeq(rh, b, [
      [t('E5'), 0.5, undefined, lyric, { velocity: vel + 0.06 }],
      [t('E5'), 0.5, undefined, undefined, { velocity: vel + 0.02 }],
      [rich ? ['A4', 'C5', 'E5'] : 'E5', 1, undefined, undefined, { velocity: vel + 0.04 }],
      [rich ? ['G4', 'B4', 'D5'] : 'D5', 0.5, undefined, undefined, { velocity: vel + 0.04 }],
      ['D5', 0.5, 4, undefined, { velocity: vel }],
      ['C5', 1, 3, undefined, { velocity: vel - 0.02 }]
    ]);
    // Bar 2 (F | C): let it be, let it be
    b = pushSeq(rh, b, [
      [rich ? ['F4', 'A4', 'C5'] : 'C5', 0.5, undefined, undefined, { velocity: vel + 0.02 }],
      ['D5', 0.5, 4, undefined, { velocity: vel + 0.04 }],
      [rich ? ['A4', 'F5'] : 'F5', 1, undefined, undefined, { velocity: vel + 0.06 }],
      [rich ? ['G4', 'C5', 'E5'] : 'E5', 1, undefined, undefined, { velocity: vel + 0.04 }],
      ['D5', 0.5, 4, undefined, { velocity: vel }],
      ['C5', 0.5, 3, undefined, { velocity: vel - 0.02 }]
    ]);
    // Bar 3 (C | G): whisper words of wisdom, let it
    b = pushSeq(rh, b, [
      [t('E5'), 0.5, undefined, undefined, { velocity: vel + 0.06 }],
      ['E5', 0.5, 4, undefined, { velocity: vel }],
      [rich ? ['G4', 'F5'] : 'F5', 0.5, undefined, undefined, { velocity: vel + 0.06 }],
      ['E5', 0.5, 4, undefined, { velocity: vel + 0.02 }],
      ['E5', 0.5, 4, undefined, { velocity: vel }],
      ['D5', 0.5, 3, undefined, { velocity: vel - 0.02 }],
      ['E5', 0.5, 4, undefined, { velocity: vel + 0.02 }],
      ['D5', 0.5, 3, undefined, { velocity: vel }]
    ]);
    // Bar 4 (F | walk->C): be.
    b = pushSeq(rh, b, [
      [rich ? ['F4', 'A4', 'C5'] : 'C5', 1.5, undefined, undefined, { velocity: vel + 0.02 }],
      ['G4', 0.5, 2, undefined, { velocity: vel - 0.04 }],
      [ch(['E4', 'G4', 'C5']), 2, undefined, undefined, { velocity: vel }]
    ]);
  };

  // Bars 1–4: Intro
  pushIntro4(0.58, '☀️ Intro');
  assertBeat(b, 16, 'LetItBe bar 4');

  // Bars 5–12: Verse 1A
  pushVerse8(0.62, '🎵 Estrofa 1', 'When I find...');
  assertBeat(b, 48, 'LetItBe bar 12');

  // Bars 13–20: Verse 1B ("And in my hour of darkness")
  pushVerse8(0.66, 'And in my hour...', 'Speaking words...');
  assertBeat(b, 80, 'LetItBe bar 20');

  // Bars 21–24: Chorus 1
  pushChorus4(0.74, false, '🌟 Let it be');
  assertBeat(b, 96, 'LetItBe bar 24');

  // Bars 25–32: Verse 2 ("broken-hearted people")
  pushVerse8(0.68, '🎵 Estrofa 2', 'There will be...');
  assertBeat(b, 128, 'LetItBe bar 32');

  // Bars 33–36: Chorus 2
  pushChorus4(0.78, false, '🌟 Let it be');
  assertBeat(b, 144, 'LetItBe bar 36');

  // Bars 37–44: Instrumental Interlude / Melodic Solo (8 bars)
  b = pushSeq(rh, b, [
    [rich ? ['E4', 'C5'] : 'C5', 0.5, undefined, '🎸 Interludio', { velocity: 0.72 }],
    ['D5', 0.5, 3, undefined, { velocity: 0.7 }],
    ['E5', 1, 4, undefined, { velocity: 0.76 }],
    ['D5', 0.5, 3, undefined, { velocity: 0.7 }],
    ['G4', 0.5, 1, undefined, { velocity: 0.66 }],
    ['B4', 0.5, 2, undefined, { velocity: 0.7 }],
    ['D5', 0.5, 4, undefined, { velocity: 0.74 }],
    [rich ? ['A4', 'E5'] : 'E5', 0.5, undefined, undefined, { velocity: 0.78 }],
    ['G5', 0.5, 5, undefined, { velocity: 0.8 }],
    ['E5', 0.5, 3, undefined, { velocity: 0.74 }],
    ['C5', 0.5, 1, undefined, { velocity: 0.7 }],
    [rich ? ['A4', 'F5'] : 'F5', 0.5, undefined, undefined, { velocity: 0.76 }],
    ['E5', 0.5, 4, undefined, { velocity: 0.74 }],
    ['D5', 0.5, 3, undefined, { velocity: 0.7 }],
    ['C5', 0.5, 2, undefined, { velocity: 0.68 }],
    [rich ? ['G4', 'E5'] : 'E5', 0.5, undefined, undefined, { velocity: 0.76 }],
    ['G5', 0.5, 5, undefined, { velocity: 0.8 }],
    ['E5', 0.5, 3, undefined, { velocity: 0.74 }],
    ['D5', 0.5, 2, undefined, { velocity: 0.7 }],
    [rich ? ['B4', 'G5'] : 'G5', 1, undefined, undefined, { velocity: 0.8 }],
    ['F5', 0.5, 4, undefined, { velocity: 0.74 }],
    ['D5', 0.5, 2, undefined, { velocity: 0.7 }],
    [rich ? ['A4', 'C5', 'F5'] : 'F5', 1, undefined, undefined, { velocity: 0.76 }],
    ['E5', 1, 4, undefined, { velocity: 0.74 }],
    ['D5', 1, 3, undefined, { velocity: 0.7 }],
    ['C5', 1, 2, undefined, { velocity: 0.68 }]
  ]);
  b = pushSeq(rh, b, [
    [rich ? ['E4', 'G4', 'C5'] : 'C5', 0.5, undefined, undefined, { velocity: 0.72 }],
    ['E5', 0.5, 4, undefined, { velocity: 0.76 }],
    ['G5', 1, 5, undefined, { velocity: 0.8 }],
    ['D5', 0.5, 3, undefined, { velocity: 0.72 }],
    ['E5', 0.5, 4, undefined, { velocity: 0.74 }],
    ['D5', 1, 3, undefined, { velocity: 0.7 }],
    [rich ? ['A4', 'C5', 'E5'] : 'E5', 1, undefined, undefined, { velocity: 0.76 }],
    ['C5', 0.5, 2, undefined, { velocity: 0.7 }],
    ['A4', 0.5, 1, undefined, { velocity: 0.66 }],
    [rich ? ['F4', 'A4', 'C5'] : 'C5', 1, undefined, undefined, { velocity: 0.72 }],
    ['D5', 0.5, 4, undefined, { velocity: 0.74 }],
    ['E5', 0.5, 5, undefined, { velocity: 0.76 }],
    ['G5', 1, 5, undefined, { velocity: 0.8 }],
    ['E5', 0.5, 3, undefined, { velocity: 0.74 }],
    ['D5', 0.5, 2, undefined, { velocity: 0.7 }],
    ['C5', 1, 2, undefined, { velocity: 0.7 }],
    ['D5', 1, 3, undefined, { velocity: 0.72 }],
    [rich ? ['F4', 'A4', 'C5'] : 'C5', 1.5, undefined, undefined, { velocity: 0.72 }],
    ['G4', 0.5, 1, undefined, { velocity: 0.66 }],
    [ch(['E4', 'G4', 'C5']), 2, undefined, undefined, { velocity: 0.7 }]
  ]);
  assertBeat(b, 176, 'LetItBe bar 44');

  // Bars 45–52: Verse 3 ("night is cloudy")
  pushVerse8(0.7, '🌙 Estrofa 3', 'Shine until...');
  assertBeat(b, 208, 'LetItBe bar 52');

  // Bars 53–56: Chorus 3 (rising climax)
  pushChorus4(0.82, true, '🔥 ¡Let it be!');
  assertBeat(b, 224, 'LetItBe bar 56');

  // Bars 57–60: Chorus 4 (triumphant gospel encore)
  pushChorus4(0.86, true, '✨ Let it be');
  assertBeat(b, 240, 'LetItBe bar 60');

  // Bars 61–64: Outro (classic double descending turnaround)
  b = pushSeq(rh, b, [
    [ch(['E4', 'G4', 'C5']), 1, undefined, '🌸 Final', { velocity: 0.62 }],
    ['D5', 1, 3, undefined, { velocity: 0.58 }],
    [ch(['D4', 'G4', 'B4']), 1, undefined, undefined, { velocity: 0.58 }],
    ['B4', 1, 2, undefined, { velocity: 0.54 }],
    [ch(['E4', 'A4', 'C5']), 1, undefined, undefined, { velocity: 0.56 }],
    ['C5', 1, 3, undefined, { velocity: 0.52 }],
    [ch(['C4', 'F4', 'A4']), 1, undefined, undefined, { velocity: 0.54 }],
    ['A4', 1, 2, undefined, { velocity: 0.5 }],
    [ch(['C4', 'F4', 'A4']), 0.5, undefined, undefined, { velocity: 0.52 }],
    [ch(['C4', 'E4', 'G4']), 0.5, undefined, undefined, { velocity: 0.48 }],
    [ch(['A3', 'D4', 'F4']), 1, undefined, undefined, { velocity: 0.46 }],
    [ch(['C4', 'E4', 'G4']), 2, undefined, undefined, { velocity: 0.48 }],
    [rich ? ['C4', 'E4', 'G4', 'C5'] : ['E4', 'G4', 'C5'], 4, undefined, '✨ ¡Brava!', { velocity: 0.5, pedal: true }]
  ]);
  assertBeat(b, TOTAL_BEATS, 'LetItBe bar 64');

  return rh;
}

function buildLeftHand(tier: 'medio' | 'dificil'): TimedEvent[] {
  const lh: TimedEvent[] = [];
  let b = 0;
  const hard = tier === 'dificil';

  const push4 = (vel: number, mode: 'verse' | 'chorus') => {
    if (mode === 'verse') {
      b = pushBeatlesLhBar(lh, b, 'C', 'G', vel, hard);
      b = pushBeatlesLhBar(lh, b, 'Am', 'F', vel, hard);
      b = pushBeatlesLhBar(lh, b, 'C', 'G', vel, hard);
      b = pushBeatlesLhBar(lh, b, 'F', 'walk', vel, hard);
    } else {
      b = pushBeatlesLhBar(lh, b, 'Am', 'G', vel, hard);
      b = pushBeatlesLhBar(lh, b, 'F', 'C', vel, hard);
      b = pushBeatlesLhBar(lh, b, 'C', 'G', vel, hard);
      b = pushBeatlesLhBar(lh, b, 'F', 'walk', vel, hard);
    }
  };

  push4(0.5, 'verse'); // Bars 1–4 Intro
  push4(0.56, 'verse'); // Bars 5–8 Verse 1A
  push4(0.56, 'verse'); // Bars 9–12
  push4(0.6, 'verse'); // Bars 13–16 Verse 1B
  push4(0.6, 'verse'); // Bars 17–20
  push4(0.68, 'chorus'); // Bars 21–24 Chorus 1
  push4(0.62, 'verse'); // Bars 25–28 Verse 2
  push4(0.62, 'verse'); // Bars 29–32
  push4(0.72, 'chorus'); // Bars 33–36 Chorus 2
  push4(0.66, 'verse'); // Bars 37–40 Interlude
  push4(0.68, 'verse'); // Bars 41–44
  push4(0.64, 'verse'); // Bars 45–48 Verse 3
  push4(0.64, 'verse'); // Bars 49–52
  push4(0.76, 'chorus'); // Bars 53–56 Chorus 3
  push4(0.8, 'chorus'); // Bars 57–60 Chorus 4
  // Bars 61–64 Outro
  b = pushBeatlesLhBar(lh, b, 'C', 'G', 0.56, hard);
  b = pushBeatlesLhBar(lh, b, 'Am', 'Fhold', 0.52, hard);
  b = pushBeatlesLhBar(lh, b, 'F', 'walk', 0.48, hard);
  b = pushSeq(lh, b, [
    [hard ? ['C2', 'G2', 'C3'] : ['C3', 'G3'], 4, undefined, undefined, { velocity: 0.48, pedal: true }]
  ]);
  assertBeat(b, TOTAL_BEATS, 'LetItBe LH bar 64');

  return lh;
}

export const LET_IT_BE_FACIL_ITEMS: SongStepInput[] = mergeHandsToSteps(
  buildRightHand('facil'),
  [],
  TOTAL_BEATS,
  { forceDefaultHand: 'right' }
);
export const LET_IT_BE_INTERMEDIO_ITEMS: SongStepInput[] = mergeHandsToSteps(
  buildRightHand('medio'),
  buildLeftHand('medio'),
  TOTAL_BEATS
);
export const LET_IT_BE_AVANZADO_ITEMS: SongStepInput[] = mergeHandsToSteps(
  buildRightHand('dificil'),
  buildLeftHand('dificil'),
  TOTAL_BEATS
);
