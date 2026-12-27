import { ClefType, SongNote, SongStep } from '../types/music';

export type TheoryVisualCue =
  | {
      kind: 'black-keys-pair';
      blackMidis: number[];
      targetMidi: number;
    }
  | {
      kind: 'hand';
      hand: 'right' | 'left' | 'both';
    }
  | {
      kind: 'staff';
      clef: ClefType;
      keySignature?: 'G' | 'F';
      showNoteNamesOnStaff?: boolean;
    }
  | {
      kind: 'rhythm';
      timeSignature: [number, number];
      figures: Array<{ symbol: string; beats: number; color: string }>;
    }
  | {
      kind: 'accidental';
      direction: 'sharp' | 'flat';
      pairs: Array<{ from: string; to: string; midi: number }>;
    }
  | {
      kind: 'interval';
      badges: Array<{ label: string; emoji: string; semitones: number }>;
    }
  | {
      kind: 'mood-chords';
      badges: Array<{ symbol: string; emoji: string; midis: number[] }>;
    }
  | {
      kind: 'dynamics';
      levels: Array<{ symbol: 'p' | 'mf' | 'f'; emoji: string; bars: number }>;
    }
  | {
      kind: 'pedal';
      chordSymbols: string[];
    };

export interface TheoryPracticeExercise {
  id: string;
  emoji: string;
  /** Pure musical symbol / notation pill (no sentences or prose) */
  badge: string;
  /** Final hands-on piano challenge (replaces old text quizzes) */
  isChallenge?: boolean;
  /** Visible piano range [minMidi, maxMidi] (white keys) */
  keyRange: [number, number];
  /** Optional interactive musical staff */
  clef?: ClefType;
  keySignature?: 'G' | 'F';
  timeSignature?: [number, number];
  bpm?: number;
  visualCue: TheoryVisualCue;
  /** Highlight target keys on the piano immediately (false on challenges until 2 misses) */
  showKeyGuides: boolean;
  /** Show note labels on white keys */
  showKeyNoteNames: boolean;
  /** Hide black-key labels so students locate # / b from neighbor white keys */
  hideBlackKeyNames?: boolean;
  /** Show finger numbers on keys/staff */
  showFingerNumbers: boolean;
  /** Landmark keys to softly glow on the piano (e.g. 2 black keys next to Do, anchor note) */
  spotlightMidis?: number[];
  /** When set, any note in this list counts as valid (interactive composition jam) */
  freeChoiceMidis?: number[];
  /** Optional backing chords triggered automatically on each step (composition jam) */
  accompanimentByStep?: Record<
    string,
    { midis: number[]; durationSec?: number; velocity?: number }
  >;
  /** Optional per-step velocity (dynamics p -> mf -> f) */
  stepVelocities?: Record<string, number>;
  /** Optional sustain ring duration in seconds (pedal exercise) */
  sustainSec?: number;
  steps: SongStep[];
}

export interface TheoryModule {
  courseId: string;
  levelNumber: number;
  /** Compact menu card label (never rendered as prose inside the practice screen) */
  title: string;
  /** Compact musical symbol summary for the menu card */
  symbolSummary: string;
  emoji: string;
  exercises: TheoryPracticeExercise[];
}

interface RawStep {
  notes: SongNote[];
  duration?: number;
  lyric?: string;
}

function buildSteps(prefix: string, raw: RawStep[]): SongStep[] {
  let beat = 0;
  return raw.map((item, idx) => {
    const duration = item.duration ?? 1;
    const step: SongStep = {
      id: `${prefix}-s${idx + 1}`,
      beat,
      duration,
      notes: item.notes,
      lyric: item.lyric
    };
    beat += duration;
    return step;
  });
}

function n(midi: number, finger?: 1 | 2 | 3 | 4 | 5, hand?: 'right' | 'left'): SongNote {
  return { midi, finger, hand };
}

export const THEORY_MODULES: Record<string, TheoryModule> = {
  'nivel-1': {
    courseId: 'nivel-1',
    levelNumber: 1,
    title: 'Nivel 1 · Do Central y Dedos',
    symbolSummary: '⬛⬛ → Do · 1 2 3 4 5',
    emoji: '🌱',
    exercises: [
      {
        id: 'n1-e1',
        emoji: '🐾',
        badge: '⬛⬛ → Do',
        keyRange: [57, 76],
        bpm: 76,
        visualCue: {
          kind: 'black-keys-pair',
          blackMidis: [61, 63],
          targetMidi: 60
        },
        showKeyGuides: true,
        showKeyNoteNames: true,
        showFingerNumbers: true,
        spotlightMidis: [61, 63, 73, 75],
        steps: buildSteps('n1-e1', [
          { notes: [n(60, 1, 'right')], lyric: 'Do4' },
          { notes: [n(60, 1, 'right')], lyric: 'Do4' },
          { notes: [n(72, 1, 'right')], lyric: 'Do5' },
          { notes: [n(60, 1, 'right')], lyric: 'Do4' }
        ])
      },
      {
        id: 'n1-e2',
        emoji: '✋',
        badge: '1 · 2 · 3',
        keyRange: [60, 72],
        bpm: 80,
        visualCue: { kind: 'hand', hand: 'right' },
        showKeyGuides: true,
        showKeyNoteNames: true,
        showFingerNumbers: true,
        steps: buildSteps('n1-e2', [
          { notes: [n(60, 1, 'right')], lyric: '1' },
          { notes: [n(62, 2, 'right')], lyric: '2' },
          { notes: [n(64, 3, 'right')], lyric: '3' },
          { notes: [n(62, 2, 'right')], lyric: '2' },
          { notes: [n(60, 1, 'right')], lyric: '1' }
        ])
      },
      {
        id: 'n1-e3',
        emoji: '🖐️',
        badge: '1 · 2 · 3 · 4 · 5',
        keyRange: [60, 72],
        bpm: 84,
        visualCue: { kind: 'hand', hand: 'right' },
        showKeyGuides: true,
        showKeyNoteNames: true,
        showFingerNumbers: true,
        steps: buildSteps('n1-e3', [
          { notes: [n(60, 1, 'right')], lyric: '1' },
          { notes: [n(62, 2, 'right')], lyric: '2' },
          { notes: [n(64, 3, 'right')], lyric: '3' },
          { notes: [n(65, 4, 'right')], lyric: '4' },
          { notes: [n(67, 5, 'right')], lyric: '5' },
          { notes: [n(65, 4, 'right')], lyric: '4' },
          { notes: [n(64, 3, 'right')], lyric: '3' },
          { notes: [n(62, 2, 'right')], lyric: '2' },
          { notes: [n(60, 1, 'right')], lyric: '1' }
        ])
      },
      {
        id: 'n1-e4',
        emoji: '⭐',
        badge: '⭐ ⬛⬛ → Do · Re · Mi',
        isChallenge: true,
        keyRange: [57, 72],
        bpm: 80,
        visualCue: {
          kind: 'black-keys-pair',
          blackMidis: [61, 63],
          targetMidi: 60
        },
        showKeyGuides: false,
        showKeyNoteNames: false,
        showFingerNumbers: true,
        spotlightMidis: [61, 63],
        steps: buildSteps('n1-e4', [
          { notes: [n(60, 1, 'right')], lyric: 'Do' },
          { notes: [n(62, 2, 'right')], lyric: 'Re' },
          { notes: [n(64, 3, 'right')], lyric: 'Mi' },
          { notes: [n(60, 1, 'right')], lyric: 'Do' }
        ])
      }
    ]
  },

  'nivel-2': {
    courseId: 'nivel-2',
    levelNumber: 2,
    title: 'Nivel 2 · Clave de Sol y Figuras',
    symbolSummary: '𝄞 · ♩ · 𝅗𝅥 · 𝅝',
    emoji: '⭐',
    exercises: [
      {
        id: 'n2-e1',
        emoji: '𝄞',
        badge: '𝄞 · Do → Sol',
        keyRange: [60, 72],
        clef: 'treble',
        timeSignature: [4, 4],
        bpm: 80,
        visualCue: { kind: 'staff', clef: 'treble', showNoteNamesOnStaff: true },
        showKeyGuides: true,
        showKeyNoteNames: true,
        showFingerNumbers: true,
        steps: buildSteps('n2-e1', [
          { notes: [n(60, 1, 'right')] },
          { notes: [n(62, 2, 'right')] },
          { notes: [n(64, 3, 'right')] },
          { notes: [n(65, 4, 'right')] },
          { notes: [n(67, 5, 'right')], duration: 2 },
          { notes: [n(64, 3, 'right')] },
          { notes: [n(60, 1, 'right')], duration: 2 }
        ])
      },
      {
        id: 'n2-e2',
        emoji: '🥁',
        badge: '♩ · 𝅗𝅥 · 𝅝',
        keyRange: [60, 72],
        clef: 'treble',
        timeSignature: [4, 4],
        bpm: 78,
        visualCue: {
          kind: 'rhythm',
          timeSignature: [4, 4],
          figures: [
            { symbol: '♩', beats: 1, color: 'from-sky-500 to-blue-600' },
            { symbol: '𝅗𝅥', beats: 2, color: 'from-emerald-500 to-teal-500' },
            { symbol: '𝅝', beats: 4, color: 'from-amber-500 to-orange-500' }
          ]
        },
        showKeyGuides: true,
        showKeyNoteNames: true,
        showFingerNumbers: true,
        steps: buildSteps('n2-e2', [
          { notes: [n(64, 3, 'right')], duration: 1, lyric: '♩' },
          { notes: [n(64, 3, 'right')], duration: 1, lyric: '♩' },
          { notes: [n(67, 5, 'right')], duration: 2, lyric: '𝅗𝅥' },
          { notes: [n(65, 4, 'right')], duration: 1, lyric: '♩' },
          { notes: [n(62, 2, 'right')], duration: 1, lyric: '♩' },
          { notes: [n(60, 1, 'right')], duration: 4, lyric: '𝅝' }
        ])
      },
      {
        id: 'n2-e3',
        emoji: '🪜',
        badge: '𝄞 ↑ ↓',
        keyRange: [60, 72],
        clef: 'treble',
        timeSignature: [4, 4],
        bpm: 82,
        visualCue: { kind: 'staff', clef: 'treble', showNoteNamesOnStaff: true },
        showKeyGuides: true,
        showKeyNoteNames: true,
        showFingerNumbers: true,
        steps: buildSteps('n2-e3', [
          { notes: [n(60, 1, 'right')], lyric: '↑' },
          { notes: [n(64, 3, 'right')], lyric: '↑' },
          { notes: [n(67, 5, 'right')], duration: 2, lyric: '↑' },
          { notes: [n(65, 4, 'right')], lyric: '↓' },
          { notes: [n(62, 2, 'right')], lyric: '↓' },
          { notes: [n(60, 1, 'right')], duration: 2, lyric: '↓' }
        ])
      },
      {
        id: 'n2-e4',
        emoji: '⭐',
        badge: '⭐ 𝄞',
        isChallenge: true,
        keyRange: [60, 72],
        clef: 'treble',
        timeSignature: [4, 4],
        bpm: 80,
        visualCue: { kind: 'staff', clef: 'treble', showNoteNamesOnStaff: false },
        showKeyGuides: false,
        showKeyNoteNames: true,
        showFingerNumbers: false,
        steps: buildSteps('n2-e4', [
          { notes: [n(60, 1, 'right')] },
          { notes: [n(64, 3, 'right')] },
          { notes: [n(67, 5, 'right')] },
          { notes: [n(65, 4, 'right')] },
          { notes: [n(62, 2, 'right')] },
          { notes: [n(60, 1, 'right')], duration: 2 }
        ])
      }
    ]
  },

  'nivel-3': {
    courseId: 'nivel-3',
    levelNumber: 3,
    title: 'Nivel 3 · Compás 3/4, Corcheas y Saltos',
    symbolSummary: '3/4 · ♫ · 𝅗𝅥. · ↗',
    emoji: '🎉',
    exercises: [
      {
        id: 'n3-e1',
        emoji: '💃',
        badge: '3/4 · 1 · 2 · 3',
        keyRange: [60, 72],
        clef: 'treble',
        timeSignature: [3, 4],
        bpm: 86,
        visualCue: {
          kind: 'rhythm',
          timeSignature: [3, 4],
          figures: [
            { symbol: '3/4', beats: 3, color: 'from-fuchsia-500 to-purple-600' },
            { symbol: '♩', beats: 1, color: 'from-sky-500 to-blue-600' },
            { symbol: '𝅗𝅥.', beats: 3, color: 'from-amber-500 to-orange-500' }
          ]
        },
        showKeyGuides: true,
        showKeyNoteNames: true,
        showFingerNumbers: true,
        steps: buildSteps('n3-e1', [
          { notes: [n(60, 1, 'right')], duration: 1, lyric: '1' },
          { notes: [n(64, 3, 'right')], duration: 1, lyric: '2' },
          { notes: [n(67, 5, 'right')], duration: 1, lyric: '3' },
          { notes: [n(60, 1, 'right')], duration: 1, lyric: '1' },
          { notes: [n(64, 3, 'right')], duration: 1, lyric: '2' },
          { notes: [n(67, 5, 'right')], duration: 1, lyric: '3' }
        ])
      },
      {
        id: 'n3-e2',
        emoji: '⚡',
        badge: '♩ · ♫ · 𝅗𝅥.',
        keyRange: [60, 72],
        clef: 'treble',
        timeSignature: [4, 4],
        bpm: 78,
        visualCue: {
          kind: 'rhythm',
          timeSignature: [4, 4],
          figures: [
            { symbol: '♩', beats: 1, color: 'from-sky-500 to-blue-600' },
            { symbol: '♫', beats: 1, color: 'from-fuchsia-500 to-purple-600' },
            { symbol: '𝅗𝅥.', beats: 3, color: 'from-amber-500 to-orange-500' }
          ]
        },
        showKeyGuides: true,
        showKeyNoteNames: true,
        showFingerNumbers: true,
        steps: buildSteps('n3-e2', [
          { notes: [n(67, 3, 'right')], duration: 1, lyric: '♩' },
          { notes: [n(69, 4, 'right')], duration: 0.5, lyric: '♪' },
          { notes: [n(67, 3, 'right')], duration: 0.5, lyric: '♪' },
          { notes: [n(64, 2, 'right')], duration: 1, lyric: '♩' },
          { notes: [n(60, 1, 'right')], duration: 1, lyric: '♩' },
          { notes: [n(67, 3, 'right')], duration: 3, lyric: '𝅗𝅥.' }
        ])
      },
      {
        id: 'n3-e3',
        emoji: '🦘',
        badge: 'Sol ↗ Do5',
        keyRange: [60, 74],
        clef: 'treble',
        timeSignature: [3, 4],
        bpm: 82,
        visualCue: {
          kind: 'interval',
          badges: [
            { label: 'Sol → La', emoji: '👣', semitones: 2 },
            { label: 'Sol ↗ Do5', emoji: '🦘', semitones: 5 }
          ]
        },
        showKeyGuides: true,
        showKeyNoteNames: true,
        showFingerNumbers: true,
        spotlightMidis: [67, 72],
        steps: buildSteps('n3-e3', [
          { notes: [n(67, 1, 'right')], duration: 0.5, lyric: '♪' },
          { notes: [n(67, 1, 'right')], duration: 0.5, lyric: '♪' },
          { notes: [n(69, 2, 'right')], duration: 1, lyric: '👣' },
          { notes: [n(67, 1, 'right')], duration: 1 },
          { notes: [n(72, 5, 'right')], duration: 2, lyric: '🦘' },
          { notes: [n(71, 4, 'right')], duration: 1 }
        ])
      },
      {
        id: 'n3-e4',
        emoji: '⭐',
        badge: '⭐ 3/4 · ♫',
        isChallenge: true,
        keyRange: [60, 74],
        clef: 'treble',
        timeSignature: [3, 4],
        bpm: 82,
        visualCue: { kind: 'staff', clef: 'treble', showNoteNamesOnStaff: false },
        showKeyGuides: false,
        showKeyNoteNames: true,
        showFingerNumbers: false,
        steps: buildSteps('n3-e4', [
          { notes: [n(67, 1, 'right')], duration: 0.5 },
          { notes: [n(67, 1, 'right')], duration: 0.5 },
          { notes: [n(69, 2, 'right')], duration: 1 },
          { notes: [n(67, 1, 'right')], duration: 1 },
          { notes: [n(72, 5, 'right')], duration: 2 },
          { notes: [n(71, 4, 'right')], duration: 1 }
        ])
      }
    ]
  },

  'nivel-4': {
    courseId: 'nivel-4',
    levelNumber: 4,
    title: 'Nivel 4 · Mano Izquierda y Clave de Fa',
    symbolSummary: '🤚 5 4 3 2 1 · 𝄢',
    emoji: '🤚',
    exercises: [
      {
        id: 'n4-e1',
        emoji: '🤚',
        badge: '5 · 4 · 3 · 2 · 1',
        keyRange: [48, 60],
        bpm: 80,
        visualCue: { kind: 'hand', hand: 'left' },
        showKeyGuides: true,
        showKeyNoteNames: true,
        showFingerNumbers: true,
        steps: buildSteps('n4-e1', [
          { notes: [n(48, 5, 'left')], lyric: '5' },
          { notes: [n(50, 4, 'left')], lyric: '4' },
          { notes: [n(52, 3, 'left')], lyric: '3' },
          { notes: [n(53, 2, 'left')], lyric: '2' },
          { notes: [n(55, 1, 'left')], lyric: '1' },
          { notes: [n(52, 3, 'left')], lyric: '3' },
          { notes: [n(48, 5, 'left')], lyric: '5' }
        ])
      },
      {
        id: 'n4-e2',
        emoji: '𝄢',
        badge: '𝄢 · Do3 → Sol3',
        keyRange: [48, 60],
        clef: 'bass',
        timeSignature: [4, 4],
        bpm: 80,
        visualCue: { kind: 'staff', clef: 'bass', showNoteNamesOnStaff: true },
        showKeyGuides: true,
        showKeyNoteNames: true,
        showFingerNumbers: true,
        steps: buildSteps('n4-e2', [
          { notes: [n(48, 5, 'left')] },
          { notes: [n(50, 4, 'left')] },
          { notes: [n(52, 3, 'left')] },
          { notes: [n(53, 2, 'left')] },
          { notes: [n(55, 1, 'left')], duration: 2 },
          { notes: [n(53, 2, 'left')] },
          { notes: [n(48, 5, 'left')], duration: 2 }
        ])
      },
      {
        id: 'n4-e3',
        emoji: '🐻',
        badge: '𝄢 · Fa3',
        keyRange: [48, 60],
        clef: 'bass',
        timeSignature: [4, 4],
        bpm: 80,
        visualCue: { kind: 'staff', clef: 'bass', showNoteNamesOnStaff: true },
        showKeyGuides: true,
        showKeyNoteNames: true,
        showFingerNumbers: true,
        spotlightMidis: [53],
        steps: buildSteps('n4-e3', [
          { notes: [n(53, 2, 'left')], lyric: 'Fa3' },
          { notes: [n(55, 1, 'left')] },
          { notes: [n(53, 2, 'left')], lyric: 'Fa3' },
          { notes: [n(52, 3, 'left')] },
          { notes: [n(48, 5, 'left')] },
          { notes: [n(53, 2, 'left')], duration: 2, lyric: 'Fa3' }
        ])
      },
      {
        id: 'n4-e4',
        emoji: '⭐',
        badge: '⭐ 𝄢',
        isChallenge: true,
        keyRange: [48, 60],
        clef: 'bass',
        timeSignature: [4, 4],
        bpm: 78,
        visualCue: { kind: 'staff', clef: 'bass', showNoteNamesOnStaff: false },
        showKeyGuides: false,
        showKeyNoteNames: true,
        showFingerNumbers: false,
        steps: buildSteps('n4-e4', [
          { notes: [n(48, 5, 'left')] },
          { notes: [n(53, 2, 'left')] },
          { notes: [n(55, 1, 'left')] },
          { notes: [n(52, 3, 'left')] },
          { notes: [n(48, 5, 'left')], duration: 2 }
        ])
      }
    ]
  },

  'nivel-5': {
    courseId: 'nivel-5',
    levelNumber: 5,
    title: 'Nivel 5 · Acordes y 2 Manos',
    symbolSummary: 'C · F · G · 𝄞 + 𝄢',
    emoji: '🎹',
    exercises: [
      {
        id: 'n5-e1',
        emoji: '☀️',
        badge: 'C = Do + Mi + Sol',
        keyRange: [60, 72],
        clef: 'treble',
        timeSignature: [4, 4],
        bpm: 78,
        visualCue: {
          kind: 'mood-chords',
          badges: [{ symbol: 'C', emoji: '☀️', midis: [60, 64, 67] }]
        },
        showKeyGuides: true,
        showKeyNoteNames: true,
        showFingerNumbers: true,
        steps: buildSteps('n5-e1', [
          { notes: [n(60, 1, 'right')], lyric: 'Do' },
          { notes: [n(64, 3, 'right')], lyric: 'Mi' },
          { notes: [n(67, 5, 'right')], lyric: 'Sol' },
          {
            notes: [n(60, 1, 'right'), n(64, 3, 'right'), n(67, 5, 'right')],
            duration: 2,
            lyric: 'C'
          },
          {
            notes: [n(60, 1, 'right'), n(64, 3, 'right'), n(67, 5, 'right')],
            duration: 2,
            lyric: 'C ☀️'
          }
        ])
      },
      {
        id: 'n5-e2',
        emoji: '✨',
        badge: 'C · F · G · C',
        keyRange: [60, 76],
        clef: 'treble',
        timeSignature: [4, 4],
        bpm: 74,
        visualCue: {
          kind: 'mood-chords',
          badges: [
            { symbol: 'C', emoji: '☀️', midis: [60, 64, 67] },
            { symbol: 'F', emoji: '🌸', midis: [65, 69, 72] },
            { symbol: 'G', emoji: '✨', midis: [67, 71, 74] }
          ]
        },
        showKeyGuides: true,
        showKeyNoteNames: true,
        showFingerNumbers: true,
        steps: buildSteps('n5-e2', [
          {
            notes: [n(60, 1, 'right'), n(64, 3, 'right'), n(67, 5, 'right')],
            duration: 2,
            lyric: 'C'
          },
          {
            notes: [n(65, 1, 'right'), n(69, 3, 'right'), n(72, 5, 'right')],
            duration: 2,
            lyric: 'F'
          },
          {
            notes: [n(67, 1, 'right'), n(71, 3, 'right'), n(74, 5, 'right')],
            duration: 2,
            lyric: 'G'
          },
          {
            notes: [n(60, 1, 'right'), n(64, 3, 'right'), n(67, 5, 'right')],
            duration: 2,
            lyric: 'C'
          }
        ])
      },
      {
        id: 'n5-e3',
        emoji: '🙌',
        badge: '𝄞 + 𝄢',
        keyRange: [48, 72],
        clef: 'grand',
        timeSignature: [4, 4],
        bpm: 74,
        visualCue: { kind: 'hand', hand: 'both' },
        showKeyGuides: true,
        showKeyNoteNames: true,
        showFingerNumbers: true,
        steps: buildSteps('n5-e3', [
          { notes: [n(48, 5, 'left'), n(60, 1, 'right')], duration: 2 },
          { notes: [n(52, 3, 'left'), n(64, 3, 'right')], duration: 2 },
          { notes: [n(55, 1, 'left'), n(67, 5, 'right')], duration: 2 },
          { notes: [n(48, 5, 'left'), n(64, 3, 'right')], duration: 2 },
          { notes: [n(48, 5, 'left'), n(60, 1, 'right')], duration: 2 }
        ])
      },
      {
        id: 'n5-e4',
        emoji: '⭐',
        badge: '⭐ C · 𝄞 + 𝄢',
        isChallenge: true,
        keyRange: [48, 72],
        clef: 'grand',
        timeSignature: [4, 4],
        bpm: 74,
        visualCue: { kind: 'staff', clef: 'grand', showNoteNamesOnStaff: false },
        showKeyGuides: false,
        showKeyNoteNames: true,
        showFingerNumbers: false,
        steps: buildSteps('n5-e4', [
          {
            notes: [n(60, 1, 'right'), n(64, 3, 'right'), n(67, 5, 'right')],
            duration: 2,
            lyric: 'C'
          },
          { notes: [n(48, 5, 'left'), n(60, 1, 'right')], duration: 2 },
          { notes: [n(53, 2, 'left'), n(65, 4, 'right')], duration: 2 },
          { notes: [n(55, 1, 'left'), n(67, 5, 'right')], duration: 2 },
          { notes: [n(48, 5, 'left'), n(60, 1, 'right')], duration: 2 }
        ])
      }
    ]
  },

  'nivel-6': {
    courseId: 'nivel-6',
    levelNumber: 6,
    title: 'Nivel 6 · Teclas Negras (♯ y ♭)',
    symbolSummary: '♯ → · ← ♭ · ☀️ / 🌙',
    emoji: '👑',
    exercises: [
      {
        id: 'n6-e1',
        emoji: '⬆️',
        badge: '♯ →',
        keyRange: [60, 72],
        clef: 'treble',
        timeSignature: [4, 4],
        bpm: 76,
        visualCue: {
          kind: 'accidental',
          direction: 'sharp',
          pairs: [
            { from: 'Fa', to: 'Fa♯', midi: 66 },
            { from: 'Sol', to: 'Sol♯', midi: 68 },
            { from: 'Do', to: 'Do♯', midi: 61 }
          ]
        },
        showKeyGuides: true,
        showKeyNoteNames: true,
        showFingerNumbers: true,
        spotlightMidis: [65, 67, 60],
        steps: buildSteps('n6-e1', [
          { notes: [n(65, 2, 'right')], lyric: 'Fa' },
          { notes: [n(66, 3, 'right')], lyric: 'Fa♯' },
          { notes: [n(67, 3, 'right')], lyric: 'Sol' },
          { notes: [n(68, 4, 'right')], lyric: 'Sol♯' },
          { notes: [n(60, 1, 'right')], lyric: 'Do' },
          { notes: [n(61, 2, 'right')], lyric: 'Do♯' }
        ])
      },
      {
        id: 'n6-e2',
        emoji: '⬇️',
        badge: '← ♭',
        keyRange: [60, 74],
        clef: 'treble',
        timeSignature: [3, 4],
        bpm: 78,
        visualCue: {
          kind: 'accidental',
          direction: 'flat',
          pairs: [{ from: 'Si', to: 'Si♭', midi: 70 }]
        },
        showKeyGuides: true,
        showKeyNoteNames: true,
        showFingerNumbers: true,
        spotlightMidis: [71],
        steps: buildSteps('n6-e2', [
          { notes: [n(71, 4, 'right')], lyric: 'Si' },
          { notes: [n(70, 3, 'right')], lyric: 'Si♭' },
          { notes: [n(69, 2, 'right')], lyric: 'La' },
          { notes: [n(67, 1, 'right')], lyric: 'Sol' },
          { notes: [n(70, 3, 'right')], lyric: 'Si♭' },
          { notes: [n(67, 1, 'right')], duration: 2, lyric: 'Sol' }
        ])
      },
      {
        id: 'n6-e3',
        emoji: '🎭',
        badge: '☀️ G · 🌙 Gm',
        keyRange: [60, 76],
        clef: 'treble',
        timeSignature: [4, 4],
        bpm: 72,
        visualCue: {
          kind: 'mood-chords',
          badges: [
            { symbol: 'G', emoji: '☀️', midis: [67, 71, 74] },
            { symbol: 'Gm', emoji: '🌙', midis: [67, 70, 74] }
          ]
        },
        showKeyGuides: true,
        showKeyNoteNames: true,
        showFingerNumbers: true,
        steps: buildSteps('n6-e3', [
          {
            notes: [n(67, 1, 'right'), n(71, 3, 'right'), n(74, 5, 'right')],
            duration: 2,
            lyric: '☀️'
          },
          {
            notes: [n(67, 1, 'right'), n(70, 3, 'right'), n(74, 5, 'right')],
            duration: 2,
            lyric: '🌙 ♭'
          },
          {
            notes: [n(67, 1, 'right'), n(71, 3, 'right'), n(74, 5, 'right')],
            duration: 2,
            lyric: '☀️'
          },
          {
            notes: [n(67, 1, 'right'), n(70, 3, 'right'), n(74, 5, 'right')],
            duration: 2,
            lyric: '🌙 ♭'
          }
        ])
      },
      {
        id: 'n6-e4',
        emoji: '⭐',
        badge: '⭐ ♯ · ♭',
        isChallenge: true,
        keyRange: [60, 74],
        clef: 'treble',
        timeSignature: [4, 4],
        bpm: 76,
        visualCue: {
          kind: 'accidental',
          direction: 'sharp',
          pairs: [
            { from: 'Fa', to: 'Fa♯', midi: 66 },
            { from: 'Sol', to: 'Sol♯', midi: 68 },
            { from: 'Si', to: 'Si♭', midi: 70 },
            { from: 'Do', to: 'Do♯', midi: 61 }
          ]
        },
        showKeyGuides: false,
        showKeyNoteNames: true,
        hideBlackKeyNames: true,
        showFingerNumbers: false,
        steps: buildSteps('n6-e4', [
          { notes: [n(66, 3, 'right')], lyric: 'Fa♯' },
          { notes: [n(68, 4, 'right')], lyric: 'Sol♯' },
          { notes: [n(70, 3, 'right')], lyric: 'Si♭' },
          { notes: [n(61, 2, 'right')], lyric: 'Do♯' },
          {
            notes: [n(67, 1, 'right'), n(70, 3, 'right'), n(74, 5, 'right')],
            duration: 2,
            lyric: 'Gm ♭'
          }
        ])
      }
    ]
  },

  'nivel-7': {
    courseId: 'nivel-7',
    levelNumber: 7,
    title: 'Nivel 7 · Anclas, Intervalos y Pulgar',
    symbolSummary: '⚓ · 2.ª 3.ª 5.ª · 1-2-3→1',
    emoji: '🐾',
    exercises: [
      {
        id: 'n7-e1',
        emoji: '⚓',
        badge: '⚓ Do3 · Fa3 · Do4 · Sol4',
        keyRange: [48, 72],
        clef: 'grand',
        timeSignature: [4, 4],
        bpm: 76,
        visualCue: { kind: 'staff', clef: 'grand', showNoteNamesOnStaff: true },
        showKeyGuides: true,
        showKeyNoteNames: true,
        showFingerNumbers: true,
        spotlightMidis: [48, 53, 60, 67],
        steps: buildSteps('n7-e1', [
          { notes: [n(48, 5, 'left')], lyric: 'Do3' },
          { notes: [n(53, 2, 'left')], lyric: 'Fa3' },
          { notes: [n(60, 1, 'right')], lyric: 'Do4' },
          { notes: [n(67, 5, 'right')], lyric: 'Sol4' },
          { notes: [n(60, 1, 'right')], lyric: 'Do4' },
          { notes: [n(53, 2, 'left')], lyric: 'Fa3' },
          { notes: [n(48, 5, 'left')], duration: 2, lyric: 'Do3' }
        ])
      },
      {
        id: 'n7-e2',
        emoji: '🚀',
        badge: '2.ª · 3.ª · 5.ª',
        keyRange: [60, 72],
        clef: 'treble',
        timeSignature: [4, 4],
        bpm: 80,
        visualCue: {
          kind: 'interval',
          badges: [
            { label: '2.ª', emoji: '👣', semitones: 2 },
            { label: '3.ª', emoji: '🦘', semitones: 4 },
            { label: '5.ª', emoji: '🚀', semitones: 7 }
          ]
        },
        showKeyGuides: true,
        showKeyNoteNames: true,
        showFingerNumbers: true,
        steps: buildSteps('n7-e2', [
          { notes: [n(60, 1, 'right')] },
          { notes: [n(62, 2, 'right')], lyric: '2.ª' },
          { notes: [n(60, 1, 'right')] },
          { notes: [n(64, 3, 'right')], lyric: '3.ª' },
          { notes: [n(60, 1, 'right')] },
          { notes: [n(67, 5, 'right')], duration: 2, lyric: '5.ª' }
        ])
      },
      {
        id: 'n7-e3',
        emoji: '🌈',
        badge: '1 2 3 → 1 2 3 4 5',
        keyRange: [60, 72],
        clef: 'treble',
        timeSignature: [4, 4],
        bpm: 84,
        visualCue: { kind: 'hand', hand: 'right' },
        showKeyGuides: true,
        showKeyNoteNames: true,
        showFingerNumbers: true,
        spotlightMidis: [65],
        steps: buildSteps('n7-e3', [
          { notes: [n(60, 1, 'right')], lyric: '1' },
          { notes: [n(62, 2, 'right')], lyric: '2' },
          { notes: [n(64, 3, 'right')], lyric: '3' },
          { notes: [n(65, 1, 'right')], lyric: '1★' },
          { notes: [n(67, 2, 'right')], lyric: '2' },
          { notes: [n(69, 3, 'right')], lyric: '3' },
          { notes: [n(71, 4, 'right')], lyric: '4' },
          { notes: [n(72, 5, 'right')], duration: 2, lyric: '5' }
        ])
      },
      {
        id: 'n7-e4',
        emoji: '⭐',
        badge: '⭐ ⚓ · 𝄞 + 𝄢',
        isChallenge: true,
        keyRange: [48, 72],
        clef: 'grand',
        timeSignature: [4, 4],
        bpm: 78,
        visualCue: { kind: 'staff', clef: 'grand', showNoteNamesOnStaff: false },
        showKeyGuides: false,
        showKeyNoteNames: true,
        showFingerNumbers: false,
        steps: buildSteps('n7-e4', [
          { notes: [n(53, 2, 'left')] },
          { notes: [n(60, 1, 'right')] },
          { notes: [n(67, 5, 'right')] },
          { notes: [n(48, 5, 'left')] },
          { notes: [n(64, 3, 'right')] },
          { notes: [n(72, 5, 'right')], duration: 2 }
        ])
      }
    ]
  },

  'nivel-8': {
    courseId: 'nivel-8',
    levelNumber: 8,
    title: 'Nivel 8 · Acordes Pop e Inversiones',
    symbolSummary: '☀️ C · 🌙 Am · C G Am F',
    emoji: '✨',
    exercises: [
      {
        id: 'n8-e1',
        emoji: '🎭',
        badge: '☀️ C · 🌙 Am · 🌙 Cm',
        keyRange: [57, 72],
        clef: 'treble',
        timeSignature: [4, 4],
        bpm: 72,
        visualCue: {
          kind: 'mood-chords',
          badges: [
            { symbol: 'C', emoji: '☀️', midis: [60, 64, 67] },
            { symbol: 'Am', emoji: '🌙', midis: [57, 60, 64] },
            { symbol: 'Cm', emoji: '🌙', midis: [60, 63, 67] }
          ]
        },
        showKeyGuides: true,
        showKeyNoteNames: true,
        showFingerNumbers: true,
        steps: buildSteps('n8-e1', [
          {
            notes: [n(60, 1, 'right'), n(64, 3, 'right'), n(67, 5, 'right')],
            duration: 2,
            lyric: 'C ☀️'
          },
          {
            notes: [n(57, 1, 'right'), n(60, 3, 'right'), n(64, 5, 'right')],
            duration: 2,
            lyric: 'Am 🌙'
          },
          {
            notes: [n(60, 1, 'right'), n(64, 3, 'right'), n(67, 5, 'right')],
            duration: 2,
            lyric: 'C ☀️'
          },
          {
            notes: [n(60, 1, 'right'), n(63, 3, 'right'), n(67, 5, 'right')],
            duration: 2,
            lyric: 'Cm ♭'
          }
        ])
      },
      {
        id: 'n8-e2',
        emoji: '🎤',
        badge: 'C · G · Am · F',
        keyRange: [57, 72],
        clef: 'treble',
        timeSignature: [4, 4],
        bpm: 74,
        visualCue: {
          kind: 'mood-chords',
          badges: [
            { symbol: 'C', emoji: '☀️', midis: [60, 64, 67] },
            { symbol: 'G', emoji: '✨', midis: [59, 62, 67] },
            { symbol: 'Am', emoji: '💜', midis: [57, 60, 64] },
            { symbol: 'F', emoji: '🌸', midis: [60, 65, 69] }
          ]
        },
        showKeyGuides: true,
        showKeyNoteNames: true,
        showFingerNumbers: true,
        steps: buildSteps('n8-e2', [
          {
            notes: [n(60, 1, 'right'), n(64, 3, 'right'), n(67, 5, 'right')],
            duration: 2,
            lyric: 'C'
          },
          {
            notes: [n(59, 1, 'right'), n(62, 2, 'right'), n(67, 5, 'right')],
            duration: 2,
            lyric: 'G'
          },
          {
            notes: [n(57, 1, 'right'), n(60, 3, 'right'), n(64, 5, 'right')],
            duration: 2,
            lyric: 'Am'
          },
          {
            notes: [n(60, 1, 'right'), n(65, 3, 'right'), n(69, 5, 'right')],
            duration: 2,
            lyric: 'F'
          },
          {
            notes: [n(60, 1, 'right'), n(64, 3, 'right'), n(67, 5, 'right')],
            duration: 2,
            lyric: 'C'
          }
        ])
      },
      {
        id: 'n8-e3',
        emoji: '🪄',
        badge: 'C → F/C → G/B → C',
        keyRange: [59, 72],
        clef: 'treble',
        timeSignature: [4, 4],
        bpm: 74,
        visualCue: {
          kind: 'mood-chords',
          badges: [
            { symbol: 'C', emoji: '⚓', midis: [60, 64, 67] },
            { symbol: 'F/C', emoji: '🪄', midis: [60, 65, 69] },
            { symbol: 'G/B', emoji: '✨', midis: [59, 62, 67] }
          ]
        },
        showKeyGuides: true,
        showKeyNoteNames: true,
        showFingerNumbers: true,
        spotlightMidis: [60],
        steps: buildSteps('n8-e3', [
          {
            notes: [n(60, 1, 'right'), n(64, 3, 'right'), n(67, 5, 'right')],
            duration: 2,
            lyric: 'C'
          },
          {
            notes: [n(60, 1, 'right'), n(65, 3, 'right'), n(69, 5, 'right')],
            duration: 2,
            lyric: 'F/C'
          },
          {
            notes: [n(60, 1, 'right'), n(64, 3, 'right'), n(67, 5, 'right')],
            duration: 2,
            lyric: 'C'
          },
          {
            notes: [n(59, 1, 'right'), n(62, 2, 'right'), n(67, 5, 'right')],
            duration: 2,
            lyric: 'G/B'
          },
          {
            notes: [n(60, 1, 'right'), n(64, 3, 'right'), n(67, 5, 'right')],
            duration: 2,
            lyric: 'C'
          }
        ])
      },
      {
        id: 'n8-e4',
        emoji: '⭐',
        badge: '⭐ C · G · Am · F',
        isChallenge: true,
        keyRange: [57, 72],
        clef: 'treble',
        timeSignature: [4, 4],
        bpm: 74,
        visualCue: {
          kind: 'mood-chords',
          badges: [
            { symbol: 'C', emoji: '☀️', midis: [60, 64, 67] },
            { symbol: 'G', emoji: '✨', midis: [59, 62, 67] },
            { symbol: 'Am', emoji: '💜', midis: [57, 60, 64] },
            { symbol: 'F', emoji: '🌸', midis: [60, 65, 69] }
          ]
        },
        showKeyGuides: false,
        showKeyNoteNames: true,
        showFingerNumbers: false,
        steps: buildSteps('n8-e4', [
          {
            notes: [n(60, 1, 'right'), n(64, 3, 'right'), n(67, 5, 'right')],
            duration: 2,
            lyric: 'C'
          },
          {
            notes: [n(59, 1, 'right'), n(62, 2, 'right'), n(67, 5, 'right')],
            duration: 2,
            lyric: 'G'
          },
          {
            notes: [n(57, 1, 'right'), n(60, 3, 'right'), n(64, 5, 'right')],
            duration: 2,
            lyric: 'Am'
          },
          {
            notes: [n(60, 1, 'right'), n(65, 3, 'right'), n(69, 5, 'right')],
            duration: 2,
            lyric: 'F'
          },
          {
            notes: [n(60, 1, 'right'), n(64, 3, 'right'), n(67, 5, 'right')],
            duration: 2,
            lyric: 'C'
          }
        ])
      }
    ]
  },

  'nivel-9': {
    courseId: 'nivel-9',
    levelNumber: 9,
    title: 'Nivel 9 · Puntillo, Síncopa y Armaduras',
    symbolSummary: '♩. ♪ · 𝄞♯ · 𝄞♭',
    emoji: '🎮',
    exercises: [
      {
        id: 'n9-e1',
        emoji: '🎮',
        badge: '♩. · ♪ · ⚡',
        keyRange: [60, 72],
        clef: 'treble',
        timeSignature: [4, 4],
        bpm: 84,
        visualCue: {
          kind: 'rhythm',
          timeSignature: [4, 4],
          figures: [
            { symbol: '♩.', beats: 1.5, color: 'from-amber-500 to-orange-500' },
            { symbol: '♪', beats: 0.5, color: 'from-fuchsia-500 to-purple-600' },
            { symbol: '⚡', beats: 1, color: 'from-emerald-500 to-teal-500' }
          ]
        },
        showKeyGuides: true,
        showKeyNoteNames: true,
        showFingerNumbers: true,
        steps: buildSteps('n9-e1', [
          { notes: [n(72, 5, 'right')], duration: 1.5, lyric: '♩.' },
          { notes: [n(67, 2, 'right')], duration: 0.5, lyric: '♪' },
          { notes: [n(69, 3, 'right')], duration: 1, lyric: '♩' },
          { notes: [n(67, 2, 'right')], duration: 1, lyric: '♩' },
          { notes: [n(64, 1, 'right')], duration: 0.5, lyric: '♪' },
          { notes: [n(67, 2, 'right')], duration: 1.5, lyric: '⚡' },
          { notes: [n(72, 5, 'right')], duration: 2, lyric: '𝅗𝅥' }
        ])
      },
      {
        id: 'n9-e2',
        emoji: '☀️',
        badge: '𝄞 ♯ · G (Fa♯)',
        keyRange: [67, 79],
        clef: 'treble',
        keySignature: 'G',
        timeSignature: [4, 4],
        bpm: 84,
        visualCue: { kind: 'staff', clef: 'treble', keySignature: 'G', showNoteNamesOnStaff: true },
        showKeyGuides: true,
        showKeyNoteNames: true,
        showFingerNumbers: true,
        spotlightMidis: [78],
        steps: buildSteps('n9-e2', [
          { notes: [n(67, 1, 'right')] },
          { notes: [n(69, 2, 'right')] },
          { notes: [n(71, 3, 'right')] },
          { notes: [n(72, 1, 'right')] },
          { notes: [n(74, 2, 'right')] },
          { notes: [n(76, 3, 'right')] },
          { notes: [n(78, 4, 'right')], lyric: 'Fa♯' },
          { notes: [n(79, 5, 'right')], duration: 2 }
        ])
      },
      {
        id: 'n9-e3',
        emoji: '🌸',
        badge: '𝄞 ♭ · F (Si♭)',
        keyRange: [65, 77],
        clef: 'treble',
        keySignature: 'F',
        timeSignature: [4, 4],
        bpm: 84,
        visualCue: { kind: 'staff', clef: 'treble', keySignature: 'F', showNoteNamesOnStaff: true },
        showKeyGuides: true,
        showKeyNoteNames: true,
        showFingerNumbers: true,
        spotlightMidis: [70],
        steps: buildSteps('n9-e3', [
          { notes: [n(65, 1, 'right')] },
          { notes: [n(67, 2, 'right')] },
          { notes: [n(69, 3, 'right')] },
          { notes: [n(70, 4, 'right')], lyric: 'Si♭' },
          { notes: [n(72, 1, 'right')] },
          { notes: [n(74, 2, 'right')] },
          { notes: [n(76, 3, 'right')] },
          { notes: [n(77, 4, 'right')], duration: 2 }
        ])
      },
      {
        id: 'n9-e4',
        emoji: '⭐',
        badge: '⭐ 𝄞+𝄢 · ♯ / ♭',
        isChallenge: true,
        keyRange: [48, 72],
        clef: 'grand',
        timeSignature: [4, 4],
        bpm: 78,
        visualCue: { kind: 'hand', hand: 'both' },
        showKeyGuides: false,
        showKeyNoteNames: true,
        hideBlackKeyNames: true,
        showFingerNumbers: false,
        steps: buildSteps('n9-e4', [
          { notes: [n(48, 5, 'left'), n(64, 2, 'right')], duration: 1 },
          { notes: [n(67, 4, 'right')], duration: 1 },
          { notes: [n(55, 1, 'left'), n(66, 3, 'right')], duration: 1, lyric: 'Fa♯' },
          { notes: [n(67, 4, 'right')], duration: 1 },
          { notes: [n(53, 2, 'left'), n(69, 4, 'right')], duration: 1 },
          { notes: [n(70, 5, 'right')], duration: 1, lyric: 'Si♭' },
          { notes: [n(48, 5, 'left'), n(60, 1, 'right'), n(64, 3, 'right')], duration: 2 }
        ])
      }
    ]
  },

  'nivel-10': {
    courseId: 'nivel-10',
    levelNumber: 10,
    title: 'Nivel 10 · Dinámicas, Pedal y Composición',
    symbolSummary: 'p → mf → f · Ped. · 👑',
    emoji: '👑',
    exercises: [
      {
        id: 'n10-e1',
        emoji: '📈',
        badge: 'p 🐾 → mf 🎵 → f ✨',
        keyRange: [60, 72],
        clef: 'treble',
        timeSignature: [4, 4],
        bpm: 74,
        visualCue: {
          kind: 'dynamics',
          levels: [
            { symbol: 'p', emoji: '🐾', bars: 1 },
            { symbol: 'mf', emoji: '🎵', bars: 2 },
            { symbol: 'f', emoji: '✨', bars: 3 }
          ]
        },
        showKeyGuides: true,
        showKeyNoteNames: true,
        showFingerNumbers: true,
        stepVelocities: {
          'n10-e1-s1': 0.28,
          'n10-e1-s2': 0.42,
          'n10-e1-s3': 0.62,
          'n10-e1-s4': 0.78,
          'n10-e1-s5': 0.98
        },
        steps: buildSteps('n10-e1', [
          {
            notes: [n(60, 1, 'right'), n(64, 3, 'right'), n(67, 5, 'right')],
            duration: 1.5,
            lyric: 'p'
          },
          {
            notes: [n(62, 1, 'right'), n(65, 3, 'right'), n(69, 5, 'right')],
            duration: 1.5,
            lyric: 'p'
          },
          {
            notes: [n(64, 1, 'right'), n(67, 3, 'right'), n(71, 5, 'right')],
            duration: 1.5,
            lyric: 'mf'
          },
          {
            notes: [n(65, 1, 'right'), n(69, 3, 'right'), n(72, 5, 'right')],
            duration: 1.5,
            lyric: 'mf'
          },
          {
            notes: [n(60, 1, 'right'), n(64, 3, 'right'), n(67, 5, 'right')],
            duration: 2,
            lyric: 'f ✨'
          }
        ])
      },
      {
        id: 'n10-e2',
        emoji: '☁️',
        badge: 'Ped. ☁️ · C → F',
        keyRange: [48, 72],
        clef: 'grand',
        timeSignature: [4, 4],
        bpm: 86,
        sustainSec: 1.75,
        visualCue: {
          kind: 'pedal',
          chordSymbols: ['C ☁️', 'F ☁️']
        },
        showKeyGuides: true,
        showKeyNoteNames: true,
        showFingerNumbers: true,
        steps: buildSteps('n10-e2', [
          { notes: [n(48, 5, 'left')], duration: 0.5, lyric: 'Ped.' },
          { notes: [n(55, 1, 'left')], duration: 0.5 },
          { notes: [n(60, 1, 'right')], duration: 0.5 },
          { notes: [n(64, 3, 'right')], duration: 0.5 },
          { notes: [n(67, 5, 'right')], duration: 2, lyric: '☁️' },
          { notes: [n(53, 5, 'left')], duration: 0.5, lyric: 'Ped.' },
          { notes: [n(60, 1, 'right')], duration: 0.5 },
          { notes: [n(65, 3, 'right')], duration: 0.5 },
          { notes: [n(69, 4, 'right')], duration: 0.5 },
          { notes: [n(72, 5, 'right')], duration: 2, lyric: '☁️' }
        ])
      },
      {
        id: 'n10-e3',
        emoji: '👑',
        badge: '✨ C · G · Am · F',
        keyRange: [60, 72],
        bpm: 84,
        sustainSec: 1.15,
        visualCue: {
          kind: 'mood-chords',
          badges: [
            { symbol: 'C', emoji: '☀️', midis: [48, 55, 60] },
            { symbol: 'G', emoji: '✨', midis: [43, 55, 59] },
            { symbol: 'Am', emoji: '💜', midis: [45, 52, 57] },
            { symbol: 'F', emoji: '🌸', midis: [41, 53, 57] }
          ]
        },
        showKeyGuides: false,
        showKeyNoteNames: true,
        showFingerNumbers: false,
        spotlightMidis: [60, 62, 64, 65, 67, 69, 71, 72],
        freeChoiceMidis: [60, 62, 64, 65, 67, 69, 71, 72],
        accompanimentByStep: {
          'n10-e3-s1': { midis: [48, 55, 64], durationSec: 1.2, velocity: 0.45 },
          'n10-e3-s3': { midis: [43, 55, 59], durationSec: 1.2, velocity: 0.45 },
          'n10-e3-s5': { midis: [45, 52, 57], durationSec: 1.2, velocity: 0.45 },
          'n10-e3-s7': { midis: [41, 53, 57], durationSec: 1.2, velocity: 0.45 },
          'n10-e3-s8': { midis: [48, 55, 60, 64], durationSec: 1.6, velocity: 0.52 }
        },
        steps: buildSteps('n10-e3', [
          { notes: [n(64, 3, 'right')], lyric: 'C' },
          { notes: [n(67, 5, 'right')], lyric: 'C' },
          { notes: [n(71, 4, 'right')], lyric: 'G' },
          { notes: [n(69, 3, 'right')], lyric: 'G' },
          { notes: [n(64, 3, 'right')], lyric: 'Am' },
          { notes: [n(67, 5, 'right')], lyric: 'Am' },
          { notes: [n(65, 4, 'right')], lyric: 'F' },
          { notes: [n(72, 5, 'right')], lyric: 'C 👑' }
        ])
      },
      {
        id: 'n10-e4',
        emoji: '👑',
        badge: '👑 ⭐ 𝄞 + 𝄢',
        isChallenge: true,
        keyRange: [48, 72],
        clef: 'grand',
        timeSignature: [4, 4],
        bpm: 76,
        visualCue: {
          kind: 'dynamics',
          levels: [
            { symbol: 'p', emoji: '🐾', bars: 1 },
            { symbol: 'mf', emoji: '🎵', bars: 2 },
            { symbol: 'f', emoji: '✨', bars: 3 }
          ]
        },
        showKeyGuides: false,
        showKeyNoteNames: true,
        showFingerNumbers: false,
        stepVelocities: {
          'n10-e4-s1': 0.32,
          'n10-e4-s2': 0.56,
          'n10-e4-s3': 0.68,
          'n10-e4-s4': 0.84,
          'n10-e4-s5': 0.98
        },
        steps: buildSteps('n10-e4', [
          { notes: [n(48, 5, 'left'), n(64, 3, 'right')], duration: 2, lyric: 'p' },
          { notes: [n(55, 1, 'left'), n(67, 5, 'right')], duration: 2, lyric: 'mf' },
          { notes: [n(57, 1, 'left'), n(69, 3, 'right')], duration: 2, lyric: 'mf' },
          { notes: [n(53, 2, 'left'), n(65, 4, 'right')], duration: 2, lyric: 'f' },
          {
            notes: [n(48, 5, 'left'), n(64, 3, 'right'), n(67, 5, 'right')],
            duration: 2,
            lyric: 'f 👑'
          }
        ])
      }
    ]
  }
};

export function getTheoryForCourse(courseId: string): TheoryModule | undefined {
  return THEORY_MODULES[courseId];
}
