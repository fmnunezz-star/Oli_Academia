import type { SongStepInput } from '../../songbookHelper';
import { assertBeat, mergeHandsToSteps, pushSeq, TimedEvent } from './_popSongUtils';

/**
 * Ludovico Einaudi — Nuvole Bianche (full 88-bar arrangement in Fm / Ab major, 4/4).
 * Progression foundation: Fm — Db — Ab — Eb (signature hypnotic broken-chord waves).
 *
 * Structure (88 bars = 352 beats):
 *  - Bars  1–8:  Intro — Still Clouds (sparse floating sigh over warm low arpeggios)
 *  - Bars  9–16: Theme A — First Wave (iconic F–Ab–C / F–Ab–Db / Eb–Ab–C / Bb–Ab–G motif)
 *  - Bars 17–24: Theme A' — Flowing Ripples (rising Eb5–F5–Ab5 + fuller LH waves)
 *  - Bars 25–32: Theme B — Ascending Motif (C5–Db5–Eb5–F5 echoes building motion)
 *  - Bars 33–40: Pre-Climax Swell (rippling upper voices + soaring Bb5–Ab5 crests)
 *  - Bars 41–52: Emotional Climax (12 bars: deep bass octaves, 16th-note waves, F6/Eb6 peaks)
 *  - Bars 53–60: Quiet Breakdown (pp hushed stillness over open hollow fifths)
 *  - Bars 61–68: Tender Return (Theme A reprise floating warmly back)
 *  - Bars 69–76: Second Wave / Theme B Reprise (emotional swell & release)
 *  - Bars 77–84: Dissolving Clouds (drifting descending echoes, thinning bass)
 *  - Bars 85–88: Coda (whispered Fm resolve fading into calm)
 */

export const NUVOLE_BIANCHE_FACIL_BPM = 78;
export const NUVOLE_BIANCHE_INTERMEDIO_BPM = 86;
export const NUVOLE_BIANCHE_AVANZADO_BPM = 92;

const TOTAL_BEATS = 88 * 4; // 352 beats

type ChordKey = 'Fm' | 'Db' | 'Ab' | 'Eb';

const CHORD_PATTERNS: Record<
  ChordKey,
  {
    rootMed: string[];
    arp8Med: string[];
    arp8Hard: string[];
    octBass: string[];
    fifth: string[];
  }
> = {
  Fm: {
    rootMed: ['F2', 'C3', 'F3'],
    arp8Med: ['F2', 'C3', 'F3', 'C3', 'Ab2', 'C3', 'F3', 'C3'],
    arp8Hard: ['F2', 'C3', 'F3', 'Ab3', 'C4', 'Ab3', 'F3', 'C3'],
    octBass: ['F1', 'F2'],
    fifth: ['F2', 'C3']
  },
  Db: {
    rootMed: ['Db2', 'Ab2', 'Db3'],
    arp8Med: ['Db2', 'Ab2', 'Db3', 'Ab2', 'F2', 'Ab2', 'Db3', 'Ab2'],
    arp8Hard: ['Db2', 'Ab2', 'Db3', 'F3', 'Ab3', 'F3', 'Db3', 'Ab2'],
    octBass: ['Db2', 'Db3'],
    fifth: ['Db2', 'Ab2']
  },
  Ab: {
    rootMed: ['Ab2', 'Eb3', 'Ab3'],
    arp8Med: ['Ab2', 'Eb3', 'Ab3', 'Eb3', 'C3', 'Eb3', 'Ab3', 'Eb3'],
    arp8Hard: ['Ab2', 'Eb3', 'Ab3', 'C4', 'Eb4', 'C4', 'Ab3', 'Eb3'],
    octBass: ['Ab1', 'Ab2'],
    fifth: ['Ab2', 'Eb3']
  },
  Eb: {
    rootMed: ['Eb2', 'Bb2', 'Eb3'],
    arp8Med: ['Eb2', 'Bb2', 'Eb3', 'Bb2', 'G2', 'Bb2', 'Eb3', 'Bb2'],
    arp8Hard: ['Eb2', 'Bb2', 'Eb3', 'G3', 'Bb3', 'G3', 'Eb3', 'Bb2'],
    octBass: ['Eb2', 'Eb3'],
    fifth: ['Eb2', 'Bb2']
  }
};

const PROG_4: ChordKey[] = ['Fm', 'Db', 'Ab', 'Eb'];

function pushArpBar(
  lh: TimedEvent[],
  beat: number,
  chord: ChordKey,
  style: 'medHalf' | 'medArp' | 'hardArp' | 'hardDrive' | 'fifth' | 'whole',
  vel: number
): number {
  const p = CHORD_PATTERNS[chord];
  if (style === 'whole') {
    return pushSeq(lh, beat, [[p.fifth, 4, [5, 1], undefined, { velocity: vel, pedal: true }]]);
  }
  if (style === 'fifth') {
    return pushSeq(lh, beat, [
      [p.fifth, 2, [5, 1], undefined, { velocity: vel, pedal: true }],
      [p.rootMed[2], 2, 1, undefined, { velocity: vel - 0.08 }]
    ]);
  }
  if (style === 'medHalf') {
    return pushSeq(lh, beat, [
      [p.rootMed[0], 1, 5, undefined, { velocity: vel, pedal: true }],
      [p.rootMed[1], 1, 2, undefined, { velocity: vel - 0.06 }],
      [p.rootMed[2], 1, 1, undefined, { velocity: vel - 0.04 }],
      [p.rootMed[1], 1, 2, undefined, { velocity: vel - 0.08 }]
    ]);
  }
  if (style === 'medArp') {
    const fings: Array<1 | 2 | 3 | 4 | 5> = [5, 2, 1, 2, 4, 2, 1, 2];
    return pushSeq(
      lh,
      beat,
      p.arp8Med.map((n, i) => [
        n,
        0.5,
        fings[i],
        undefined,
        { velocity: i === 0 ? vel : vel - 0.06, ...(i === 0 ? { pedal: true } : {}) }
      ])
    );
  }
  if (style === 'hardArp') {
    const fings: Array<1 | 2 | 3 | 4 | 5> = [5, 3, 2, 1, 2, 1, 2, 3];
    return pushSeq(
      lh,
      beat,
      p.arp8Hard.map((n, i) => [
        n,
        0.5,
        fings[i],
        undefined,
        { velocity: i === 0 ? vel + 0.04 : vel - 0.05, ...(i === 0 ? { pedal: true } : {}) }
      ])
    );
  }
  // hardDrive: booming octave bass downbeat + cascading rising arpeggio
  return pushSeq(lh, beat, [
    [p.octBass, 0.5, [5, 1], undefined, { velocity: vel + 0.08, pedal: true }],
    [p.arp8Hard[1], 0.5, 4, undefined, { velocity: vel - 0.02 }],
    [p.arp8Hard[2], 0.5, 2, undefined, { velocity: vel }],
    [p.arp8Hard[3], 0.5, 1, undefined, { velocity: vel + 0.02 }],
    [p.arp8Hard[4], 0.5, 2, undefined, { velocity: vel + 0.04 }],
    [p.arp8Hard[3], 0.5, 1, undefined, { velocity: vel }],
    [p.arp8Hard[2], 0.5, 2, undefined, { velocity: vel - 0.02 }],
    [p.arp8Hard[1], 0.5, 4, undefined, { velocity: vel - 0.04 }]
  ]);
}

function buildRightHand(tier: 'facil' | 'medio' | 'dificil'): TimedEvent[] {
  const rh: TimedEvent[] = [];
  let b = 0;
  const rich = tier === 'dificil';
  const easy = tier === 'facil';

  const pushThemeA = (vel: number, octShift: number, lyric?: string) => {
    const t = (n: string) => {
      if (octShift === 0) return n;
      const m = n.match(/^([A-G]b?)(\d)$/)!;
      return `${m[1]}${parseInt(m[2], 10) + octShift}`;
    };
    // Bar 1: Fm — F-Ab-C-Ab-G-F
    b = pushSeq(rh, b, [
      [rich ? [t('C4'), t('F4')] : t('F4'), 0.5, undefined, lyric, { velocity: vel, ...(easy ? { pedal: true } : {}) }],
      [t('Ab4'), 0.5, 2, undefined, { velocity: vel - 0.04 }],
      [rich ? [t('F4'), t('C5')] : t('C5'), 1, undefined, undefined, { velocity: vel + 0.04 }],
      [t('Ab4'), 0.5, 3, undefined, { velocity: vel - 0.02 }],
      [t('G4'), 0.5, 2, undefined, { velocity: vel - 0.04 }],
      [t('F4'), 1, 1, undefined, { velocity: vel - 0.06 }]
    ]);
    // Bar 2: Db — F-Ab-Db-C-Bb-Ab
    b = pushSeq(rh, b, [
      [t('F4'), 0.5, 1, undefined, { velocity: vel }],
      [t('Ab4'), 0.5, 2, undefined, { velocity: vel - 0.03 }],
      [rich ? [t('F4'), t('Db5')] : t('Db5'), 1, undefined, undefined, { velocity: vel + 0.05 }],
      [t('C5'), 0.5, 4, undefined, { velocity: vel }],
      [t('Bb4'), 0.5, 3, undefined, { velocity: vel - 0.03 }],
      [t('Ab4'), 1, 2, undefined, { velocity: vel - 0.05 }]
    ]);
    // Bar 3: Ab — Eb-Ab-C-Bb-Ab-G
    b = pushSeq(rh, b, [
      [t('Eb4'), 0.5, 1, undefined, { velocity: vel }],
      [t('Ab4'), 0.5, 2, undefined, { velocity: vel - 0.02 }],
      [rich ? [t('Eb4'), t('C5')] : t('C5'), 1, undefined, undefined, { velocity: vel + 0.04 }],
      [t('Bb4'), 0.5, 4, undefined, { velocity: vel }],
      [t('Ab4'), 0.5, 3, undefined, { velocity: vel - 0.03 }],
      [t('G4'), 1, 2, undefined, { velocity: vel - 0.06 }]
    ]);
    // Bar 4: Eb — C-Db-C-Bb-Ab
    b = pushSeq(rh, b, [
      [rich ? [t('G4'), t('C5')] : t('C5'), 1.5, undefined, undefined, { velocity: vel + 0.03 }],
      [t('Db5'), 0.5, 5, undefined, { velocity: vel + 0.05 }],
      [t('C5'), 0.5, 4, undefined, { velocity: vel }],
      [t('Bb4'), 0.5, 3, undefined, { velocity: vel - 0.03 }],
      [rich ? [t('Eb4'), t('G4')] : t('G4'), 1, undefined, undefined, { velocity: vel - 0.05 }]
    ]);
  };

  // Bars 1–8: Intro — Still Clouds
  b = pushSeq(rh, b, [
    ['C5', 2, 5, '☁️ Nubes blancas', { velocity: 0.44, ...(easy ? { pedal: true } : {}) }],
    ['Ab4', 2, 3, undefined, { velocity: 0.4 }],
    ['Db5', 2, 5, undefined, { velocity: 0.46 }],
    ['Ab4', 2, 2, undefined, { velocity: 0.42 }],
    ['Eb5', 2, 5, undefined, { velocity: 0.48 }],
    ['C5', 2, 3, undefined, { velocity: 0.44 }],
    ['Bb4', 2, 2, undefined, { velocity: 0.44 }],
    ['G4', 2, 1, undefined, { velocity: 0.4 }]
  ]);
  b = pushSeq(rh, b, [
    [rich ? ['Ab4', 'C5'] : 'C5', 1.5, undefined, undefined, { velocity: 0.48, ...(easy ? { pedal: true } : {}) }],
    ['Bb4', 0.5, 4, undefined, { velocity: 0.44 }],
    ['Ab4', 2, 2, undefined, { velocity: 0.42 }],
    [rich ? ['Ab4', 'Db5'] : 'Db5', 1.5, undefined, undefined, { velocity: 0.5 }],
    ['C5', 0.5, 4, undefined, { velocity: 0.46 }],
    ['Ab4', 2, 2, undefined, { velocity: 0.42 }],
    [rich ? ['Ab4', 'Eb5'] : 'Eb5', 1.5, undefined, undefined, { velocity: 0.52 }],
    ['C5', 0.5, 3, undefined, { velocity: 0.46 }],
    ['Ab4', 2, 2, undefined, { velocity: 0.42 }],
    ['Bb4', 1.5, 3, undefined, { velocity: 0.48 }],
    ['Ab4', 0.5, 2, undefined, { velocity: 0.44 }],
    ['G4', 2, 1, undefined, { velocity: 0.4 }]
  ]);
  assertBeat(b, 32, 'Nuvole bar 8');

  // Bars 9–16: Theme A — First Wave
  pushThemeA(0.56, 0, '🌬️ Tema A');
  b = pushSeq(rh, b, [
    ['Ab4', 1, 2, undefined, { velocity: 0.56 }],
    ['C5', 1, 4, undefined, { velocity: 0.6 }],
    ['F5', 1.5, 5, undefined, { velocity: 0.64 }],
    ['Eb5', 0.5, 4, undefined, { velocity: 0.58 }],
    ['Db5', 1.5, 3, undefined, { velocity: 0.58 }],
    ['C5', 0.5, 2, undefined, { velocity: 0.54 }],
    ['Bb4', 1, 2, undefined, { velocity: 0.54 }],
    ['Ab4', 1, 1, undefined, { velocity: 0.5 }],
    ['Ab4', 1, 1, undefined, { velocity: 0.54 }],
    ['C5', 1, 3, undefined, { velocity: 0.58 }],
    ['Eb5', 1.5, 5, undefined, { velocity: 0.62 }],
    ['C5', 0.5, 3, undefined, { velocity: 0.56 }],
    ['Bb4', 2, 2, undefined, { velocity: 0.54 }],
    ['G4', 1.5, 1, undefined, { velocity: 0.5 }],
    ['Ab4', 0.5, 2, undefined, { velocity: 0.52 }]
  ]);
  assertBeat(b, 64, 'Nuvole bar 16');

  // Bars 17–24: Theme A' — Flowing Ripples (rising melody)
  pushThemeA(0.62, 1, '✨ Ola suave');
  b = pushSeq(rh, b, [
    [rich ? ['F4', 'C5'] : 'C5', 0.5, undefined, undefined, { velocity: 0.62 }],
    ['F5', 0.5, 3, undefined, { velocity: 0.66 }],
    ['Ab5', 1, 5, undefined, { velocity: 0.7 }],
    ['G5', 0.5, 4, undefined, { velocity: 0.64 }],
    ['F5', 0.5, 3, undefined, { velocity: 0.62 }],
    ['C5', 1, 1, undefined, { velocity: 0.58 }],
    [rich ? ['F4', 'Db5'] : 'Db5', 0.5, undefined, undefined, { velocity: 0.64 }],
    ['F5', 0.5, 3, undefined, { velocity: 0.68 }],
    ['Ab5', 1, 5, undefined, { velocity: 0.72 }],
    ['F5', 0.5, 3, undefined, { velocity: 0.64 }],
    ['Eb5', 0.5, 2, undefined, { velocity: 0.62 }],
    ['Db5', 1, 1, undefined, { velocity: 0.58 }],
    [rich ? ['Eb4', 'C5'] : 'C5', 0.5, undefined, undefined, { velocity: 0.64 }],
    ['Eb5', 0.5, 3, undefined, { velocity: 0.68 }],
    ['Ab5', 1, 5, undefined, { velocity: 0.72 }],
    ['G5', 0.5, 4, undefined, { velocity: 0.66 }],
    ['Eb5', 0.5, 2, undefined, { velocity: 0.62 }],
    ['C5', 1, 1, undefined, { velocity: 0.58 }],
    [rich ? ['G4', 'Eb5'] : 'Eb5', 1, undefined, undefined, { velocity: 0.66 }],
    ['Db5', 0.5, 3, undefined, { velocity: 0.62 }],
    ['C5', 0.5, 2, undefined, { velocity: 0.6 }],
    ['Bb4', 1.5, 1, undefined, { velocity: 0.58 }],
    ['Ab4', 0.5, 2, undefined, { velocity: 0.54 }]
  ]);
  assertBeat(b, 96, 'Nuvole bar 24');

  // Bars 25–32: Theme B — Ascending Motif (C5–Db5–Eb5–F5 echoes)
  for (let rep = 0; rep < 2; rep++) {
    const v = 0.64 + rep * 0.06;
    const lbl = rep === 0 ? '🌊 Motivo ascendente' : undefined;
    // Bar 1 (Fm)
    b = pushSeq(rh, b, [
      ['C5', 0.5, 1, lbl, { velocity: v }],
      ['Db5', 0.5, 2, undefined, { velocity: v + 0.02 }],
      ['Eb5', 0.5, 3, undefined, { velocity: v + 0.04 }],
      ['F5', 0.5, 4, undefined, { velocity: v + 0.06 }],
      [rich ? ['Ab4', 'F5'] : 'F5', 1, undefined, undefined, { velocity: v + 0.06 }],
      ['Eb5', 0.5, 3, undefined, { velocity: v }],
      ['C5', 0.5, 1, undefined, { velocity: v - 0.02 }]
    ]);
    // Bar 2 (Db)
    b = pushSeq(rh, b, [
      ['C5', 0.5, 1, undefined, { velocity: v }],
      ['Db5', 0.5, 2, undefined, { velocity: v + 0.02 }],
      ['F5', 0.5, 4, undefined, { velocity: v + 0.05 }],
      ['Ab5', 0.5, 5, undefined, { velocity: v + 0.08 }],
      [rich ? ['Db5', 'Ab5'] : 'Ab5', 1, undefined, undefined, { velocity: v + 0.06 }],
      ['F5', 0.5, 3, undefined, { velocity: v + 0.02 }],
      ['Db5', 0.5, 1, undefined, { velocity: v - 0.02 }]
    ]);
    // Bar 3 (Ab)
    b = pushSeq(rh, b, [
      ['Eb5', 0.5, 2, undefined, { velocity: v + 0.02 }],
      ['F5', 0.5, 3, undefined, { velocity: v + 0.04 }],
      ['Ab5', 0.5, 4, undefined, { velocity: v + 0.08 }],
      ['Bb5', 0.5, 5, undefined, { velocity: v + 0.1 }],
      ['Ab5', 1, 4, undefined, { velocity: v + 0.06 }],
      ['Eb5', 1, 2, undefined, { velocity: v }]
    ]);
    // Bar 4 (Eb)
    b = pushSeq(rh, b, [
      ['G5', 0.5, 4, undefined, { velocity: v + 0.05 }],
      ['F5', 0.5, 3, undefined, { velocity: v + 0.02 }],
      ['Eb5', 1, 2, undefined, { velocity: v }],
      ['Bb4', 0.5, 1, undefined, { velocity: v - 0.04 }],
      ['Eb5', 0.5, 3, undefined, { velocity: v }],
      ['G5', 1, 5, undefined, { velocity: v + 0.04 }]
    ]);
  }
  assertBeat(b, 128, 'Nuvole bar 32');

  // Bars 33–40: Pre-Climax Wave (shimmering arpeggios / cascades)
  const waveNotes: Array<[string, string, string]> = [
    ['Ab5', 'F5', 'C5'],
    ['Ab5', 'F5', 'Db5'],
    ['Ab5', 'Eb5', 'C5'],
    ['Bb5', 'G5', 'Eb5']
  ];
  for (let rep = 0; rep < 2; rep++) {
    const v = 0.72 + rep * 0.05;
    for (let c = 0; c < 4; c++) {
      const [hi, mid, lo] = waveNotes[c];
      const lbl = rep === 0 && c === 0 ? '🌅 Crece la emoción' : undefined;
      if (rich) {
        // Cascading 16th-note shimmer
        for (let k = 0; k < 2; k++) {
          b = pushSeq(rh, b, [
            [hi, 0.25, 5, k === 0 ? lbl : undefined, { velocity: v + 0.06 }],
            [mid, 0.25, 3, undefined, { velocity: v }],
            [lo, 0.25, 1, undefined, { velocity: v - 0.06 }],
            [mid, 0.25, 3, undefined, { velocity: v - 0.02 }],
            [hi, 0.25, 5, undefined, { velocity: v + 0.04 }],
            [mid, 0.25, 3, undefined, { velocity: v }],
            [lo, 0.25, 1, undefined, { velocity: v - 0.06 }],
            [mid, 0.25, 3, undefined, { velocity: v - 0.02 }]
          ]);
        }
      } else {
        b = pushSeq(rh, b, [
          [hi, 0.5, 5, lbl, { velocity: v + 0.04 }],
          [mid, 0.5, 3, undefined, { velocity: v }],
          [lo, 0.5, 1, undefined, { velocity: v - 0.04 }],
          [mid, 0.5, 3, undefined, { velocity: v - 0.02 }],
          [hi, 0.5, 5, undefined, { velocity: v + 0.04 }],
          [mid, 0.5, 3, undefined, { velocity: v }],
          [lo, 0.5, 1, undefined, { velocity: v - 0.06 }],
          [mid, 0.5, 3, undefined, { velocity: v - 0.02 }]
        ]);
      }
    }
  }
  assertBeat(b, 160, 'Nuvole bar 40');

  // Bars 41–52: Emotional Climax (12 bars, soaring octaves in Difícil!)
  for (let rep = 0; rep < 3; rep++) {
    const peak = rep === 1;
    const v = peak ? 0.9 : rep === 0 ? 0.84 : 0.8;
    const lbl = rep === 0 ? '🔥 ¡Clímax!' : undefined;
    // Bar 1 (Fm): C6–Ab5–F5
    b = pushSeq(rh, b, [
      [rich ? ['C5', 'C6'] : 'C6', 1, undefined, lbl, { velocity: v + 0.04 }],
      [rich ? ['Ab4', 'Ab5'] : 'Ab5', 0.5, undefined, undefined, { velocity: v }],
      ['F5', 0.5, 2, undefined, { velocity: v - 0.04 }],
      [rich ? ['C5', 'Ab5'] : 'Ab5', 1, undefined, undefined, { velocity: v + 0.02 }],
      ['G5', 0.5, 4, undefined, { velocity: v - 0.02 }],
      ['F5', 0.5, 3, undefined, { velocity: v - 0.04 }]
    ]);
    // Bar 2 (Db): Db6–C6–Bb5–Ab5
    b = pushSeq(rh, b, [
      [rich ? ['Db5', 'Db6'] : peak ? 'Db6' : 'Bb5', 1, undefined, undefined, { velocity: v + 0.06 }],
      [rich ? ['C5', 'C6'] : 'C6', 0.5, undefined, undefined, { velocity: v + 0.02 }],
      ['Bb5', 0.5, 4, undefined, { velocity: v }],
      [rich ? ['Ab4', 'Ab5'] : 'Ab5', 1, undefined, undefined, { velocity: v + 0.02 }],
      ['F5', 0.5, 2, undefined, { velocity: v - 0.04 }],
      ['Ab5', 0.5, 4, undefined, { velocity: v }]
    ]);
    // Bar 3 (Ab): Eb6 / C6 peak
    b = pushSeq(rh, b, [
      [rich ? ['Eb5', 'Eb6'] : peak ? 'C6' : 'Ab5', 1.5, undefined, undefined, { velocity: v + 0.06 }],
      ['C6', 0.5, 5, undefined, { velocity: v + 0.02 }],
      [rich ? ['Ab4', 'Ab5'] : 'Ab5', 1, undefined, undefined, { velocity: v }],
      ['G5', 0.5, 4, undefined, { velocity: v - 0.04 }],
      ['Eb5', 0.5, 2, undefined, { velocity: v - 0.06 }]
    ]);
    // Bar 4 (Eb): Bb5–Ab5–G5 wave
    b = pushSeq(rh, b, [
      [rich ? ['Bb4', 'Bb5'] : 'Bb5', 1, undefined, undefined, { velocity: v + 0.02 }],
      ['Ab5', 0.5, 4, undefined, { velocity: v - 0.02 }],
      ['G5', 0.5, 3, undefined, { velocity: v - 0.04 }],
      [rich ? ['Eb5', 'Bb5'] : 'Bb5', 1, undefined, undefined, { velocity: v }],
      ['G5', 0.5, 3, undefined, { velocity: v - 0.04 }],
      ['Eb5', 0.5, 1, undefined, { velocity: v - 0.08 }]
    ]);
  }
  assertBeat(b, 208, 'Nuvole bar 52');

  // Bars 53–60: Quiet Breakdown (pp hushed stillness)
  b = pushSeq(rh, b, [
    ['C5', 3, 5, '💫 Calma...', { velocity: 0.36, ...(easy ? { pedal: true } : {}) }],
    ['Ab4', 1, 3, undefined, { velocity: 0.32 }],
    ['Bb4', 2, 4, undefined, { velocity: 0.35 }],
    ['Ab4', 2, 3, undefined, { velocity: 0.32 }],
    ['C5', 2.5, 5, undefined, { velocity: 0.38 }],
    ['Bb4', 0.5, 4, undefined, { velocity: 0.34 }],
    ['Ab4', 1, 2, undefined, { velocity: 0.32 }],
    ['G4', 4, 1, undefined, { velocity: 0.3 }]
  ]);
  b = pushSeq(rh, b, [
    ['F4', 2, 1, undefined, { velocity: 0.34 }],
    ['Ab4', 2, 2, undefined, { velocity: 0.36 }],
    ['Db5', 2, 5, undefined, { velocity: 0.38 }],
    ['Ab4', 2, 2, undefined, { velocity: 0.34 }],
    ['Eb5', 2, 5, undefined, { velocity: 0.4 }],
    ['C5', 2, 3, undefined, { velocity: 0.36 }],
    ['Bb4', 2, 2, undefined, { velocity: 0.34 }],
    ['G4', 2, 1, undefined, { velocity: 0.32 }]
  ]);
  assertBeat(b, 240, 'Nuvole bar 60');

  // Bars 61–68: Tender Return (Theme A reprise)
  pushThemeA(0.5, 0, '🌸 Vuelve el tema');
  pushThemeA(0.58, 1);
  assertBeat(b, 272, 'Nuvole bar 68');

  // Bars 69–76: Second Wave / Theme B Reprise
  for (let rep = 0; rep < 2; rep++) {
    const v = rep === 0 ? 0.66 : 0.6;
    b = pushSeq(rh, b, [
      [rich ? ['F4', 'C5'] : 'C5', 0.5, undefined, rep === 0 ? '🌊 Segunda ola' : undefined, { velocity: v }],
      ['Db5', 0.5, 2, undefined, { velocity: v + 0.02 }],
      ['Eb5', 0.5, 3, undefined, { velocity: v + 0.04 }],
      ['F5', 1.5, 4, undefined, { velocity: v + 0.06 }],
      ['Eb5', 0.5, 3, undefined, { velocity: v }],
      ['C5', 0.5, 1, undefined, { velocity: v - 0.02 }]
    ]);
    b = pushSeq(rh, b, [
      [rich ? ['Ab4', 'Db5'] : 'Db5', 0.5, undefined, undefined, { velocity: v }],
      ['F5', 0.5, 3, undefined, { velocity: v + 0.04 }],
      ['Ab5', 1.5, 5, undefined, { velocity: v + 0.08 }],
      ['F5', 0.5, 3, undefined, { velocity: v + 0.02 }],
      ['Eb5', 0.5, 2, undefined, { velocity: v - 0.02 }],
      ['Db5', 0.5, 1, undefined, { velocity: v - 0.04 }]
    ]);
    b = pushSeq(rh, b, [
      [rich ? ['Ab4', 'Eb5'] : 'Eb5', 0.5, undefined, undefined, { velocity: v + 0.02 }],
      ['F5', 0.5, 3, undefined, { velocity: v + 0.04 }],
      ['Ab5', 1.5, 5, undefined, { velocity: v + 0.06 }],
      ['Eb5', 0.5, 2, undefined, { velocity: v }],
      ['C5', 1, 1, undefined, { velocity: v - 0.04 }]
    ]);
    b = pushSeq(rh, b, [
      [rich ? ['Bb4', 'G5'] : 'G5', 1, undefined, undefined, { velocity: v + 0.02 }],
      ['F5', 0.5, 3, undefined, { velocity: v }],
      ['Eb5', 0.5, 2, undefined, { velocity: v - 0.02 }],
      ['Bb4', 2, 1, undefined, { velocity: v - 0.06 }]
    ]);
  }
  assertBeat(b, 304, 'Nuvole bar 76');

  // Bars 77–84: Dissolving Clouds
  b = pushSeq(rh, b, [
    ['C5', 1.5, 5, '☁️ Se desvanece', { velocity: 0.48 }],
    ['Ab4', 0.5, 3, undefined, { velocity: 0.44 }],
    ['F4', 2, 1, undefined, { velocity: 0.4 }],
    ['Db5', 1.5, 5, undefined, { velocity: 0.46 }],
    ['Ab4', 0.5, 2, undefined, { velocity: 0.42 }],
    ['F4', 2, 1, undefined, { velocity: 0.38 }],
    ['C5', 1.5, 4, undefined, { velocity: 0.44 }],
    ['Bb4', 0.5, 3, undefined, { velocity: 0.4 }],
    ['Ab4', 2, 2, undefined, { velocity: 0.38 }],
    ['G4', 2, 2, undefined, { velocity: 0.38 }],
    ['Eb4', 2, 1, undefined, { velocity: 0.34 }]
  ]);
  b = pushSeq(rh, b, [
    ['C5', 2, 5, undefined, { velocity: 0.42 }],
    ['Ab4', 2, 3, undefined, { velocity: 0.38 }],
    ['Db5', 2, 5, undefined, { velocity: 0.4 }],
    ['Ab4', 2, 2, undefined, { velocity: 0.36 }],
    ['C5', 2, 4, undefined, { velocity: 0.38 }],
    ['Ab4', 2, 2, undefined, { velocity: 0.34 }],
    ['Bb4', 2, 3, undefined, { velocity: 0.36 }],
    ['G4', 2, 1, undefined, { velocity: 0.32 }]
  ]);
  assertBeat(b, 336, 'Nuvole bar 84');

  // Bars 85–88: Whispered Coda (Fm resolve)
  b = pushSeq(rh, b, [
    ['Ab4', 2, 3, '🌙 Ritardando...', { velocity: 0.34 }],
    ['G4', 2, 2, undefined, { velocity: 0.32 }],
    ['F4', 4, 1, undefined, { velocity: 0.3 }],
    ['C5', 2, 5, undefined, { velocity: 0.34 }],
    ['Ab4', 2, 3, undefined, { velocity: 0.3 }],
    [rich ? ['F4', 'Ab4', 'C5', 'F5'] : ['F4', 'Ab4', 'C5'], 4, undefined, '✨ ¡Brava!', { velocity: 0.36, pedal: true }]
  ]);
  assertBeat(b, TOTAL_BEATS, 'Nuvole bar 88');

  return rh;
}

function buildLeftHand(tier: 'medio' | 'dificil'): TimedEvent[] {
  const lh: TimedEvent[] = [];
  let b = 0;
  const hard = tier === 'dificil';

  const pushCycle = (
    count: number,
    style: 'medHalf' | 'medArp' | 'hardArp' | 'hardDrive' | 'fifth' | 'whole',
    vel: number
  ) => {
    for (let i = 0; i < count; i++) {
      b = pushArpBar(lh, b, PROG_4[i % 4], style, vel);
    }
  };

  // Bars 1–8: Intro
  pushCycle(4, 'whole', 0.36);
  pushCycle(4, hard ? 'medArp' : 'medHalf', 0.42);
  // Bars 9–16: Theme A
  pushCycle(8, hard ? 'hardArp' : 'medHalf', 0.48);
  // Bars 17–24: Theme A'
  pushCycle(8, hard ? 'hardArp' : 'medArp', 0.54);
  // Bars 25–32: Theme B
  pushCycle(8, hard ? 'hardDrive' : 'medArp', 0.6);
  // Bars 33–40: Pre-Climax Wave
  pushCycle(8, hard ? 'hardDrive' : 'medArp', 0.66);
  // Bars 41–52: Emotional Climax (12 bars)
  pushCycle(12, hard ? 'hardDrive' : 'medArp', 0.72);
  // Bars 53–60: Quiet Breakdown
  pushCycle(8, 'whole', 0.32);
  // Bars 61–68: Tender Return
  pushCycle(4, hard ? 'medArp' : 'medHalf', 0.44);
  pushCycle(4, hard ? 'hardArp' : 'medArp', 0.5);
  // Bars 69–76: Second Wave
  pushCycle(8, hard ? 'hardDrive' : 'medArp', 0.58);
  // Bars 77–84: Dissolving Clouds
  pushCycle(4, 'fifth', 0.4);
  pushCycle(4, 'whole', 0.34);
  // Bars 85–88: Coda
  b = pushArpBar(lh, b, 'Fm', 'whole', 0.3);
  b = pushArpBar(lh, b, 'Db', 'whole', 0.28);
  b = pushArpBar(lh, b, 'Eb', 'whole', 0.28);
  b = pushSeq(lh, b, [[['F2', 'C3', 'F3'], 4, [5, 2, 1], undefined, { velocity: 0.34, pedal: true }]]);
  assertBeat(b, TOTAL_BEATS, 'Nuvole LH bar 88');

  return lh;
}

export const NUVOLE_BIANCHE_FACIL_ITEMS: SongStepInput[] = mergeHandsToSteps(
  buildRightHand('facil'),
  [],
  TOTAL_BEATS,
  { forceDefaultHand: 'right' }
);
export const NUVOLE_BIANCHE_INTERMEDIO_ITEMS: SongStepInput[] = mergeHandsToSteps(
  buildRightHand('medio'),
  buildLeftHand('medio'),
  TOTAL_BEATS
);
export const NUVOLE_BIANCHE_AVANZADO_ITEMS: SongStepInput[] = mergeHandsToSteps(
  buildRightHand('dificil'),
  buildLeftHand('dificil'),
  TOTAL_BEATS
);
