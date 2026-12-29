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

/**
 * Pure geometric hit-test for normalized pointer coordinates `(relXNorm, relYNorm)`
 * inside the keybed bounding box (`0..1` horizontal, `0..1` vertical).
 *
 * - Black keys occupy the top `blackKeyHeightRatio` (default `0.60`, matching `height: '60%'`)
 *   and take priority over the underlying white keys.
 * - Allows a small vertical drag margin (`-0.04..1.06`) so fast iPad finger glissandos
 *   don't drop out if a finger grazes the top felt or bottom key bevel.
 * - Returns `null` when the pointer moves outside the keyboard bounds.
 */
export function hitTestKeyboardMidi(
  layout: readonly KeyRect[],
  relXNorm: number,
  relYNorm: number,
  blackKeyHeightRatio = 0.6
): number | null {
  if (!Number.isFinite(relXNorm) || !Number.isFinite(relYNorm) || layout.length === 0) {
    return null;
  }
  if (relXNorm < 0 || relXNorm > 1 || relYNorm < -0.04 || relYNorm > 1.06) {
    return null;
  }

  const xPct = relXNorm * 100;
  const EPS = 1e-5;

  if (relYNorm <= blackKeyHeightRatio) {
    for (let i = 0; i < layout.length; i++) {
      const k = layout[i];
      if (!k.isBlack) continue;
      if (xPct >= k.leftPct - EPS && xPct <= k.leftPct + k.widthPct + EPS) {
        return k.midi;
      }
    }
  }

  for (let i = 0; i < layout.length; i++) {
    const k = layout[i];
    if (k.isBlack) continue;
    if (xPct >= k.leftPct - EPS && xPct <= k.leftPct + k.widthPct + EPS) {
      return k.midi;
    }
  }

  return null;
}
