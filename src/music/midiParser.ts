import { Lesson, SongStep } from '../types/music';
import { clampKeyRange } from './noteUtils';

interface RawMidiNote {
  midi: number;
  startTick: number;
  durationTicks: number;
  velocity: number;
  channel: number;
}

export interface ParsedMidiTrack {
  index: number;
  name: string;
  noteCount: number;
  minMidi: number;
  maxMidi: number;
  notes: RawMidiNote[];
}

export interface ParsedMidiFile {
  ticksPerBeat: number;
  bpm: number;
  timeSignature: [number, number];
  tracks: ParsedMidiTrack[];
}

/**
 * Pure TypeScript Standard MIDI File (SMF Format 0 & 1) Parser.
 * Lets Olivia import any `.mid` song (Disney, movie soundtracks, pop songs) right from iPad Files!
 */
export function parseMidiArrayBuffer(arrayBuffer: ArrayBuffer): ParsedMidiFile {
  const data = new DataView(arrayBuffer);
  const bytes = new Uint8Array(arrayBuffer);
  let offset = 0;

  const readStr = (len: number) => {
    let s = '';
    for (let i = 0; i < len && offset + i < bytes.length; i++) {
      s += String.fromCharCode(bytes[offset + i]);
    }
    offset += len;
    return s;
  };

  const readUint32 = () => {
    const v = data.getUint32(offset, false);
    offset += 4;
    return v;
  };

  const readUint16 = () => {
    const v = data.getUint16(offset, false);
    offset += 2;
    return v;
  };

  const readVarLen = () => {
    let value = 0;
    for (let i = 0; i < 4 && offset < bytes.length; i++) {
      const b = bytes[offset++];
      value = (value << 7) | (b & 0x7f);
      if ((b & 0x80) === 0) break;
    }
    return value;
  };

  const headerChunk = readStr(4);
  if (headerChunk !== 'MThd') {
    throw new Error('El archivo no es un MIDI válido (falta cabecera MThd).');
  }
  const headerLen = readUint32();
  /* format */ readUint16();
  const trackCount = readUint16();
  const division = readUint16();
  if (headerLen > 6) {
    offset += headerLen - 6;
  }

  const ticksPerBeat = (division & 0x8000) === 0 ? division : 480;
  let bpm = 100;
  let timeSignature: [number, number] = [4, 4];
  const tracks: ParsedMidiTrack[] = [];

  for (let t = 0; t < trackCount && offset < bytes.length; t++) {
    const chunkType = readStr(4);
    const chunkLen = readUint32();
    const chunkEnd = Math.min(bytes.length, offset + chunkLen);

    if (chunkType !== 'MTrk') {
      offset = chunkEnd;
      continue;
    }

    let tick = 0;
    let runningStatus = 0;
    let trackName = `Pista ${t + 1}`;
    const activeNotes = new Map<string, { startTick: number; velocity: number; channel: number }>();
    const notes: RawMidiNote[] = [];

    while (offset < chunkEnd) {
      const delta = readVarLen();
      tick += delta;
      if (offset >= chunkEnd) break;

      let status = bytes[offset];
      if (status < 0x80) {
        status = runningStatus;
      } else {
        offset++;
        if (status < 0xf0) {
          runningStatus = status;
        }
      }

      if (status === 0xff) {
        // Meta event
        const metaType = bytes[offset++];
        const len = readVarLen();
        const metaEnd = Math.min(chunkEnd, offset + len);
        if (metaType === 0x03 && len > 0) {
          trackName = readStr(len).trim() || trackName;
        } else if (metaType === 0x51 && len === 3) {
          const usPerBeat =
            (bytes[offset] << 16) | (bytes[offset + 1] << 8) | bytes[offset + 2];
          if (usPerBeat > 0) {
            bpm = Math.max(45, Math.min(180, Math.round(60_000_000 / usPerBeat)));
          }
        } else if (metaType === 0x58 && len >= 2) {
          timeSignature = [bytes[offset], Math.pow(2, bytes[offset + 1])];
        }
        offset = metaEnd;
      } else if (status === 0xf0 || status === 0xf7) {
        // SysEx
        const len = readVarLen();
        offset = Math.min(chunkEnd, offset + len);
      } else {
        const type = status & 0xf0;
        const channel = status & 0x0f;

        if (type === 0x90 || type === 0x80) {
          const midi = bytes[offset++];
          const velocity = bytes[offset++];
          // Skip percussion channel 9 (MIDI channel 10)
          if (channel !== 9) {
            const key = `${channel}:${midi}`;
            if (type === 0x90 && velocity > 0) {
              activeNotes.set(key, { startTick: tick, velocity, channel });
            } else {
              const started = activeNotes.get(key);
              if (started) {
                notes.push({
                  midi,
                  startTick: started.startTick,
                  durationTicks: Math.max(1, tick - started.startTick),
                  velocity: started.velocity,
                  channel
                });
                activeNotes.delete(key);
              }
            }
          }
        } else if (type === 0xc0 || type === 0xd0) {
          offset += 1;
        } else {
          offset += 2;
        }
      }
    }

    offset = chunkEnd;

    if (notes.length > 0) {
      notes.sort((a, b) => a.startTick - b.startTick || a.midi - b.midi);
      let minMidi = 127;
      let maxMidi = 0;
      for (const n of notes) {
        if (n.midi < minMidi) minMidi = n.midi;
        if (n.midi > maxMidi) maxMidi = n.midi;
      }
      tracks.push({
        index: tracks.length,
        name: trackName,
        noteCount: notes.length,
        minMidi,
        maxMidi,
        notes
      });
    }
  }

  return {
    ticksPerBeat,
    bpm,
    timeSignature,
    tracks
  };
}

/**
 * Convert a parsed MIDI track (or merged melody) into a playable Simply Olivia Lesson.
 */
export function midiTrackToLesson(
  parsed: ParsedMidiFile,
  trackIndex: number,
  title: string,
  options: { maxSteps?: number; simplifyChords?: boolean } = {}
): Lesson {
  const track = parsed.tracks[trackIndex] ?? parsed.tracks[0];
  if (!track || track.notes.length === 0) {
    throw new Error('La pista MIDI seleccionada no contiene notas.');
  }

  const maxSteps = options.maxSteps ?? 120;
  const simplifyChords = options.simplifyChords ?? true;

  // Quantize to nearest 0.25 beat (sixteenth/eighth) and shift first note to beat 0
  const firstTick = track.notes[0].startTick;
  const beatGroups = new Map<number, RawMidiNote[]>();

  for (const n of track.notes) {
    const rawBeat = (n.startTick - firstTick) / parsed.ticksPerBeat;
    const quantizedBeat = Math.round(rawBeat * 4) / 4;
    const group = beatGroups.get(quantizedBeat) ?? [];
    group.push(n);
    beatGroups.set(quantizedBeat, group);
  }

  const sortedBeats = Array.from(beatGroups.keys()).sort((a, b) => a - b).slice(0, maxSteps);
  const steps: SongStep[] = [];
  let minMidi = 127;
  let maxMidi = 0;

  sortedBeats.forEach((beat, idx) => {
    const group = beatGroups.get(beat)!;
    // Deduplicate same MIDI note at same beat
    const byMidi = new Map<number, RawMidiNote>();
    for (const g of group) {
      if (!byMidi.has(g.midi)) byMidi.set(g.midi, g);
    }
    let uniqueNotes = Array.from(byMidi.values()).sort((a, b) => a.midi - b.midi);

    // If simplifyChords is enabled for kids, keep top melody note so it's easy over microphone!
    if (simplifyChords && uniqueNotes.length > 1) {
      uniqueNotes = [uniqueNotes[uniqueNotes.length - 1]];
    } else if (uniqueNotes.length > 3) {
      uniqueNotes = uniqueNotes.slice(-3);
    }

    const avgDur =
      uniqueNotes.reduce((acc, n) => acc + n.durationTicks / parsed.ticksPerBeat, 0) /
      uniqueNotes.length;
    const quantizedDur = Math.max(0.5, Math.min(4, Math.round(avgDur * 2) / 2));

    for (const n of uniqueNotes) {
      if (n.midi < minMidi) minMidi = n.midi;
      if (n.midi > maxMidi) maxMidi = n.midi;
    }

    steps.push({
      id: `midi-step-${idx}`,
      beat,
      duration: quantizedDur,
      notes: uniqueNotes.map((n) => ({
        midi: n.midi,
        hand: n.midi >= 60 ? 'right' : 'left'
      }))
    });
  });

  const hasLow = minMidi < 57;
  const hasHigh = maxMidi >= 60;
  const clef = hasLow && hasHigh ? 'grand' : hasLow ? 'bass' : 'treble';

  return {
    id: `custom-midi-${Date.now()}`,
    courseId: 'cancionero-midi',
    order: 99,
    title: title.replace(/\.mid(i)?$/i, '').trim() || 'Canción MIDI',
    subtitle: `${steps.length} pasos · Importada por Olivia`,
    description: `Canción importada desde archivo MIDI (${track.name}).`,
    tip: 'Podés bajar la velocidad al 75% o usar el Modo Espera para aprenderla paso a paso.',
    bpm: Math.min(115, Math.max(65, parsed.bpm)),
    timeSignature: parsed.timeSignature,
    clef,
    difficulty: steps.length > 50 ? 'medio' : 'facil',
    handFocus: clef === 'grand' ? 'both' : clef === 'bass' ? 'left' : 'right',
    keyRange: clampKeyRange(minMidi - 2, maxMidi + 2),
    steps,
    isCustomMidi: true,
    category: 'midi',
    emoji: '🎶'
  };
}
