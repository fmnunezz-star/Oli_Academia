import { KeyboardLayoutMode } from '../types/music';
import { isBlackKey } from './noteUtils';

/**
 * Oli's exact 49-key electronic keyboard range:
 * 4 full octaves starting on Do2 (MIDI 36) through Do6 (MIDI 84) — 29 white keys + 20 black keys,
 * with Middle C (Do4, MIDI 60) dead center!
 */
export const OLI_49_KEY_RANGE: readonly [number, number] = [36, 84];

/**
 * Resolve displayed keyboard range for any lesson, game, or freeplay stage.
 * - `'oli-49'` (default): Always mirrors Oli's exact 49-key piano (`Do2..Do6`), expanding only
 *   if a custom imported MIDI contains notes outside `36..84`.
 * - `'auto'`: Zooms in on the specific song's `lessonRange`.
 */
export function resolveKeyboardRange(
  lessonRange: [number, number],
  mode: KeyboardLayoutMode = 'oli-49'
): [number, number] {
  if (mode === 'auto') return lessonRange;
  return [
    Math.min(OLI_49_KEY_RANGE[0], lessonRange[0]),
    Math.max(OLI_49_KEY_RANGE[1], lessonRange[1])
  ];
}

export interface KeyRect {
  midi: number;
  isBlack: boolean;
  leftPct: number;  // 0..100
  widthPct: number; // 0..100
  centerPct: number;
}

/**
 * Shared exact percentage geometry for both PianoKeyboard and FallingNotesView
 * so falling note bars align 100% pixel-accurately with every white & black key on any iPad width.
 */
export function buildKeyboardLayout(minMidi: number, maxMidi: number): KeyRect[] {
  const whiteMidis: number[] = [];
  for (let m = minMidi; m <= maxMidi; m++) {
    if (!isBlackKey(m)) whiteMidis.push(m);
  }
  const whiteCount = Math.max(1, whiteMidis.length);
  const whiteWidth = 100 / whiteCount;
  const blackWidth = whiteWidth * 0.62;

  const whiteIndexMap = new Map<number, number>();
  whiteMidis.forEach((m, idx) => whiteIndexMap.set(m, idx));

  const rects: KeyRect[] = [];

  for (let m = minMidi; m <= maxMidi; m++) {
    if (!isBlackKey(m)) {
      const idx = whiteIndexMap.get(m)!;
      const leftPct = idx * whiteWidth;
      rects.push({
        midi: m,
        isBlack: false,
        leftPct,
        widthPct: whiteWidth,
        centerPct: leftPct + whiteWidth / 2
      });
    } else {
      // Position black key centered over the border between previous white key and next white key
      const prevWhiteIdx = whiteIndexMap.get(m - 1);
      if (prevWhiteIdx !== undefined) {
        const borderPct = (prevWhiteIdx + 1) * whiteWidth;
        const leftPct = borderPct - blackWidth / 2;
        rects.push({
          midi: m,
          isBlack: true,
          leftPct,
          widthPct: blackWidth,
          centerPct: borderPct
        });
      }
    }
  }

  return rects;
}
