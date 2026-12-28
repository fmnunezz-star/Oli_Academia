import { Lesson, SongNote, SongStep, StepExpression } from '../types/music';
import { clampKeyRange, parseNoteName } from '../music/noteUtils';

export type SongbookGenre = 'clasica' | 'pop' | 'cine-anime' | 'juegos-clasicos';

export type SongbookTier = 'facil' | 'medio' | 'desafio';

export interface SongbookEntry {
  id: string;
  title: string;
  artist: string;
  genre: SongbookGenre;
  emoji: string;
  featured?: boolean;
  description: string;
  variants: Record<SongbookTier, Lesson>;
}

/**
 * Compact step tuple used to author authentic piano melodies & 2-hand arrangements:
 * - Single note: `[noteName, beats, finger?, lyric?, expr?]`
 * - Chord / 2-hand simultaneity: `[noteNames[], beats, fingers[]?, lyric?, expr?]`
 */
export type SongStepInput =
  | [string, number, (1 | 2 | 3 | 4 | 5)?, string?, StepExpression?]
  | [string[], number, (1 | 2 | 3 | 4 | 5)[]?, string?, StepExpression?];

export interface SongAuthorConfig {
  id: string;
  title: string;
  artist: string;
  genre: SongbookGenre;
  emoji: string;
  featured?: boolean;
  description: string;
  bpm: number;
  easyBpm?: number;
  hardBpm?: number;
  timeSignature: [number, number];
  pickupBeats?: number;
  keySignature?: 'G' | 'F' | 'A';
  easyKeySignature?: 'G' | 'F' | 'A';
  /** Right-hand melody steps (used for Intermedio, and auto-simplified for Fácil if easyItems omitted) */
  melody: SongStepInput[];
  /** Optional explicit easy (Fácil) right-hand arrangement */
  easyItems?: SongStepInput[];
  /** Optional explicit intermediate (Intermedio) arrangement (defaults to melody + gentle bass on bar starts if bass provided) */
  mediumItems?: SongStepInput[];
  /** Optional explicit hard (Difícil / Avanzado) 2-hand arrangement */
  hardItems?: SongStepInput[];
  /**
   * Optional bass note sequence aligned to melody steps (one bass note per step, or null to skip).
   * Used automatically when mediumItems / hardItems are omitted to generate rich 2-hand arrangements!
   */
  bassByStep?: Array<string | string[] | null>;
  tipFacil?: string;
  tipMedio?: string;
  tipDificil?: string;
}

const WHITE_NATURAL_OFFSETS: Record<number, number> = {
  1: -1, // C# -> C
  3: -1, // D# -> D
  6: -1, // F# -> F
  8: -1, // G# -> G
  10: -1 // A# -> A
};

function midiToNoteString(midi: number): string {
  const names = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'];
  const octave = Math.floor(midi / 12) - 1;
  return `${names[((midi % 12) + 12) % 12]}${octave}`;
}

function simplifyNoteToWhiteKey(noteName: string): string {
  const midi = parseNoteName(noteName);
  const pc = ((midi % 12) + 12) % 12;
  const shift = WHITE_NATURAL_OFFSETS[pc] ?? 0;
  return midiToNoteString(midi + shift);
}

function buildSongSteps(
  prefix: string,
  items: SongStepInput[],
  defaultHand: 'right' | 'left' | 'both'
): { steps: SongStep[]; range: [number, number] } {
  let beat = 0;
  let minMidi = 127;
  let maxMidi = 0;

  const steps: SongStep[] = items.map((item, idx) => {
    const [rawNotes, duration, rawFingers, lyric, expr] = item;
    const noteList = Array.isArray(rawNotes) ? rawNotes : [rawNotes];
    const fingerList = Array.isArray(rawFingers)
      ? rawFingers
      : rawFingers !== undefined
        ? [rawFingers]
        : [];

    const notes: SongNote[] = noteList.map((nStr, nIdx) => {
      const midi = parseNoteName(nStr);
      if (midi < minMidi) minMidi = midi;
      if (midi > maxMidi) maxMidi = midi;
      const hand: 'right' | 'left' =
        expr?.hands?.[nIdx] ??
        (defaultHand === 'both'
          ? midi < 57
            ? 'left'
            : 'right'
          : defaultHand);
      return {
        midi,
        finger: fingerList[nIdx],
        hand
      };
    });

    const step: SongStep = {
      id: `${prefix}-${idx}`,
      beat,
      duration,
      notes,
      lyric,
      velocity: expr?.velocity,
      pedal: expr?.pedal,
      staccato: expr?.staccato,
      tempo: expr?.tempo
    };
    beat = Math.round((beat + duration) * 1e6) / 1e6;
    return step;
  });

  return {
    steps,
    range: clampKeyRange(minMidi - 2, maxMidi + 2)
  };
}

function deriveEasyItems(melody: SongStepInput[]): SongStepInput[] {
  return melody.map((item) => {
    const [rawNotes, dur, rawFingers, lyric] = item;
    const firstNote = Array.isArray(rawNotes) ? rawNotes[rawNotes.length - 1] : rawNotes;
    const finger = Array.isArray(rawFingers) ? rawFingers[rawFingers.length - 1] : rawFingers;
    const cleanNote = simplifyNoteToWhiteKey(firstNote);
    const easyDur = dur < 0.75 ? Math.max(0.5, dur) : dur;
    return [cleanNote, easyDur, finger, lyric];
  });
}

function deriveMediumItems(
  melody: SongStepInput[],
  bassByStep?: Array<string | string[] | null>
): SongStepInput[] {
  if (!bassByStep) return melody;
  return melody.map((item, idx) => {
    const [rawNotes, dur, rawFingers, lyric] = item;
    const bass = bassByStep[idx];
    // On Intermedio, add single root bass note only on strong anchor steps (even bass hits)
    if (!bass || idx % 2 !== 0) return item;
    const bassRoot = Array.isArray(bass) ? bass[0] : bass;
    const rightNotes = Array.isArray(rawNotes) ? rawNotes : [rawNotes];
    const rightFingers = Array.isArray(rawFingers)
      ? rawFingers
      : rawFingers !== undefined
        ? [rawFingers]
        : [];
    const combinedNotes = [bassRoot, ...rightNotes];
    const combinedFingers =
      rightFingers.length > 0 ? ([5, ...rightFingers] as (1 | 2 | 3 | 4 | 5)[]) : undefined;
    return [combinedNotes, dur, combinedFingers, lyric];
  });
}

function deriveHardItems(
  melody: SongStepInput[],
  bassByStep?: Array<string | string[] | null>
): SongStepInput[] {
  if (!bassByStep) {
    // Fallback: pair melody with octave/fifth bass support on every 2nd beat
    return melody.map((item, idx) => {
      const [rawNotes, dur, rawFingers, lyric] = item;
      const rightNotes = Array.isArray(rawNotes) ? rawNotes : [rawNotes];
      if (idx % 2 !== 0) return item;
      const topMidi = parseNoteName(rightNotes[0]);
      const bassMidi = Math.max(40, Math.min(55, topMidi - 12));
      const bassNote = midiToNoteString(bassMidi);
      const rightFingers = Array.isArray(rawFingers)
        ? rawFingers
        : rawFingers !== undefined
          ? [rawFingers]
          : [];
      const combinedFingers =
        rightFingers.length > 0 ? ([5, ...rightFingers] as (1 | 2 | 3 | 4 | 5)[]) : undefined;
      return [[bassNote, ...rightNotes], dur, combinedFingers, lyric];
    });
  }

  return melody.map((item, idx) => {
    const [rawNotes, dur, rawFingers, lyric] = item;
    const bass = bassByStep[idx];
    if (!bass) return item;
    const bassList = Array.isArray(bass) ? bass : [bass];
    const rightNotes = Array.isArray(rawNotes) ? rawNotes : [rawNotes];
    const rightFingers = Array.isArray(rawFingers)
      ? rawFingers
      : rawFingers !== undefined
        ? [rawFingers]
        : [];
    const bassFingers = bassList.map((_, bIdx) => (bIdx === 0 ? 5 : 1) as 1 | 2 | 3 | 4 | 5);
    const combinedFingers =
      rightFingers.length > 0 ? [...bassFingers, ...rightFingers] : undefined;
    return [[...bassList, ...rightNotes], dur, combinedFingers, lyric];
  });
}

export function createSongbookEntry(cfg: SongAuthorConfig): SongbookEntry {
  const easyInput = cfg.easyItems ?? deriveEasyItems(cfg.melody);
  const mediumInput = cfg.mediumItems ?? deriveMediumItems(cfg.melody, cfg.bassByStep);
  const hardInput = cfg.hardItems ?? deriveHardItems(cfg.melody, cfg.bassByStep);

  const easyBuilt = buildSongSteps(`sb-${cfg.id}-facil`, easyInput, 'right');
  const medHasBass = mediumInput.some((s) => {
    const list = Array.isArray(s[0]) ? s[0] : [s[0]];
    return list.some((n) => parseNoteName(n) < 57) || Boolean(s[4]?.hands?.includes('left'));
  });
  const medBuilt = buildSongSteps(
    `sb-${cfg.id}-medio`,
    mediumInput,
    medHasBass ? 'both' : 'right'
  );
  const hardBuilt = buildSongSteps(`sb-${cfg.id}-dificil`, hardInput, 'both');

  const easyBpm = cfg.easyBpm ?? Math.max(60, Math.round(cfg.bpm * 0.82));
  const hardBpm = cfg.hardBpm ?? Math.min(148, Math.round(cfg.bpm * 1.06));

  const facil: Lesson = {
    id: `sb-${cfg.id}-facil`,
    courseId: 'cancionero',
    order: 1,
    title: `${cfg.title} · Fácil`,
    subtitle: `${cfg.artist} · Melodía mano derecha`,
    description: cfg.description,
    tip:
      cfg.tipFacil ??
      'Arrancá tranquila con la mano derecha en Modo Espera: cada nota te espera sin apuro.',
    bpm: easyBpm,
    timeSignature: cfg.timeSignature,
    pickupBeats: cfg.pickupBeats,
    clef: 'treble',
    keySignature: cfg.easyKeySignature,
    difficulty: 'facil',
    handFocus: 'right',
    category: 'cancion',
    isFeatured: cfg.featured,
    emoji: cfg.emoji,
    steps: easyBuilt.steps,
    keyRange: easyBuilt.range
  };

  const medio: Lesson = {
    id: `sb-${cfg.id}-medio`,
    courseId: 'cancionero',
    order: 2,
    title: `${cfg.title} · Intermedio`,
    subtitle: `${cfg.artist} · ${medHasBass ? 'Melodía + bajos suaves' : 'Melodía original completa'}`,
    description: cfg.description,
    tip:
      cfg.tipMedio ??
      'Escuchá la Demo una vez y fijate en el ritmo y las teclas negras antes de tocarla.',
    bpm: cfg.bpm,
    timeSignature: cfg.timeSignature,
    pickupBeats: cfg.pickupBeats,
    clef: medHasBass ? 'grand' : 'treble',
    keySignature: cfg.keySignature,
    difficulty: 'medio',
    handFocus: medHasBass ? 'both' : 'right',
    category: 'cancion',
    isFeatured: cfg.featured,
    emoji: cfg.emoji,
    steps: medBuilt.steps,
    keyRange: medBuilt.range
  };

  const desafio: Lesson = {
    id: `sb-${cfg.id}-dificil`,
    courseId: 'cancionero',
    order: 3,
    title: `${cfg.title} · Difícil`,
    subtitle: `${cfg.artist} · Arreglo completo a 2 manos`,
    description: cfg.description,
    tip:
      cfg.tipDificil ??
      'Practicá primero a 70% de velocidad para unir la mano izquierda con la melodía sin apuro.',
    bpm: hardBpm,
    timeSignature: cfg.timeSignature,
    pickupBeats: cfg.pickupBeats,
    clef: 'grand',
    keySignature: cfg.keySignature,
    difficulty: 'desafio',
    handFocus: 'both',
    category: 'cancion',
    isFeatured: cfg.featured,
    emoji: cfg.emoji,
    steps: hardBuilt.steps,
    keyRange: hardBuilt.range
  };

  return {
    id: cfg.id,
    title: cfg.title,
    artist: cfg.artist,
    genre: cfg.genre,
    emoji: cfg.emoji,
    featured: cfg.featured,
    description: cfg.description,
    variants: { facil, medio, desafio }
  };
}
