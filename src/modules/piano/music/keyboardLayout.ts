import { isBlackKey } from './noteUtils';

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
