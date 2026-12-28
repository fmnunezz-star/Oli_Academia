import { describe, expect, it } from 'vitest';
import {
  FREE_PLAY_MIC_CHORD_WINDOW_MS,
  appendFreePlayNotes,
  type FreePlayStep
} from './freePlayNotes';
import { extractUnprocessedTriggers, type NoteTriggerEvent } from './lessonNoteLogic';

const pitches = (steps: FreePlayStep[]) => steps.map((step) => step.notes.map((note) => note.midi));

describe('Piano Libre', () => {
  it('shows the same chord and next strike with separate renders or one batched update', () => {
    const events: NoteTriggerEvent[] = [
      { source: 'mic', seq: 1, timestampMs: 1000, midi: 48, midis: [48] },
      { source: 'mic', seq: 2, timestampMs: 1120, midi: 64, midis: [64, 48] },
      { source: 'mic', seq: 3, timestampMs: 1190, midi: 67, midis: [67] }
    ];
    const packet = { ...events[2], events };
    const batched = appendFreePlayNotes([], extractUnprocessedTriggers(packet, 0));
    const first = appendFreePlayNotes([], [events[0]]);
    const split = appendFreePlayNotes(first, extractUnprocessedTriggers(packet, 1));

    expect(FREE_PLAY_MIC_CHORD_WINDOW_MS).toBe(150);
    expect(split).toEqual(batched);
    expect(pitches(split)).toEqual([[48, 64], [67]]);
    expect(split.map((s) => s.beat)).toEqual([0, 1]);
    expect(pitches(first)).toEqual([[48]]);
  });

  it('keeps touch and MIDI separate from the mic chord, and preserves a repeat', () => {
    const steps = appendFreePlayNotes([], [
      { source: 'mic', timestampMs: 1000, midis: [60, 64] },
      { source: 'midi', timestampMs: 1010, midis: [67] },
      { source: 'midi', timestampMs: 1012, midis: [72] },
      { timestampMs: 1015, midis: [55] },
      { timestampMs: 1020, midis: [55] },
      { source: 'mic', timestampMs: 1220, midis: [60, 64] }
    ]);
    expect(pitches(steps)).toEqual([[60, 64], [67, 72], [55], [55], [60, 64]]);
  });
});
