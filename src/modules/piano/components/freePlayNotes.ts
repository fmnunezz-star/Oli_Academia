import type { SongStep } from '../types/music';
import {
  MIC_ATTACK_WINDOW_MS,
  SIMULTANEOUS_TRIGGER_GROUP_MS,
  type NoteTriggerEvent
} from './lessonNoteLogic';
import { midiToSolfege } from '../music/noteUtils';

export type FreePlayInput = Pick<NoteTriggerEvent, 'source' | 'timestampMs' | 'midis'>;
export type FreePlayStep = SongStep & Pick<FreePlayInput, 'source' | 'timestampMs'>;

/** Extend a chord immediately, even if the next key was detected in a later render. */
export function appendFreePlayNotes(steps: FreePlayStep[], events: FreePlayInput[]): FreePlayStep[] {
  const next = steps.slice();
  for (const { source, timestampMs, midis } of events) {
    if (!midis.length) continue;
    const last = next[next.length - 1];
    const windowMs = source === 'mic' ? MIC_ATTACK_WINDOW_MS : SIMULTANEOUS_TRIGGER_GROUP_MS;
    // Anchor to the first key so a fast run cannot keep extending the same chord.
    const merge =
      last &&
      source &&
      source === last.source &&
      last.timestampMs > 0 &&
      timestampMs >= last.timestampMs &&
      timestampMs - last.timestampMs <= windowMs;
    const beat = merge ? last.beat : (last?.beat ?? -1) + 1;
    const keys = [...new Set(merge ? [...last.notes.map((n) => n.midi), ...midis] : midis)];
    if (merge) next.pop();
    next.push({
      id: `free-${beat}`,
      beat,
      duration: 1,
      source,
      timestampMs: merge ? last.timestampMs : timestampMs,
      notes: keys.map((midi) => ({ midi, hand: midi >= 60 ? 'right' : 'left' })),
      lyric: keys.map((midi) => midiToSolfege(midi)).join('+')
    });
  }
  return next.slice(-15);
}
