import { describe, expect, it } from 'vitest';
import { midiTrackToLesson, parseMidiArrayBuffer } from './midiParser';

/**
 * Construct a minimal valid Standard MIDI File (SMF Format 0) with 4 notes (C4, D4, E4, G4).
 */
function createSampleMidiBuffer(): ArrayBuffer {
  const bytes = [
    // Header MThd, len=6, format=0, tracks=1, division=480 (0x01E0)
    0x4d, 0x54, 0x68, 0x64, 0x00, 0x00, 0x00, 0x06, 0x00, 0x00, 0x00, 0x01, 0x01, 0xe0,
    // Track MTrk
    0x4d, 0x54, 0x72, 0x6b,
    0x00, 0x00, 0x00, 0x2d, // track length = 45 bytes
    // Tempo meta event: 120 BPM (500000 us = 0x07A120)
    0x00, 0xff, 0x51, 0x03, 0x07, 0xa1, 0x20,
    // C4 Note On (delta 0), Note Off (delta 480 = 0x83 0x60)
    0x00, 0x90, 60, 100,
    0x83, 0x60, 0x80, 60, 0,
    // D4
    0x00, 0x90, 62, 100,
    0x83, 0x60, 0x80, 62, 0,
    // E4
    0x00, 0x90, 64, 100,
    0x83, 0x60, 0x80, 64, 0,
    // G4
    0x00, 0x90, 67, 100,
    0x83, 0x60, 0x80, 67, 0,
    // End of Track
    0x00, 0xff, 0x2f, 0x00
  ];
  return new Uint8Array(bytes).buffer;
}

describe('Standard MIDI File Parser', () => {
  it('parses SMF header, BPM, and converts track to a playable lesson', () => {
    const parsed = parseMidiArrayBuffer(createSampleMidiBuffer());
    expect(parsed.ticksPerBeat).toBe(480);
    expect(parsed.bpm).toBe(120);
    expect(parsed.tracks).toHaveLength(1);
    expect(parsed.tracks[0].notes.map((n) => n.midi)).toEqual([60, 62, 64, 67]);

    const lesson = midiTrackToLesson(parsed, 0, 'Mi Cancion.mid');
    expect(lesson.title).toBe('Mi Cancion');
    expect(lesson.steps).toHaveLength(4);
    expect(lesson.steps.map((s) => s.notes[0].midi)).toEqual([60, 62, 64, 67]);
  });
});
