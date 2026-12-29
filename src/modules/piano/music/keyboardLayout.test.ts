import { describe, expect, it } from 'vitest';
import {
  OLI_49_KEY_RANGE,
  buildKeyboardLayout,
  hitTestKeyboardMidi,
  resolveKeyboardRange
} from './keyboardLayout';

describe('keyboardLayout geometry and glissando hit-testing', () => {
  it('resolves Oli 49-key range (Do2..Do6) and expands only when custom ranges exceed 36..84', () => {
    expect(resolveKeyboardRange([48, 72], 'oli-49')).toEqual([36, 84]);
    expect(resolveKeyboardRange([28, 90], 'oli-49')).toEqual([28, 90]);
    expect(resolveKeyboardRange([48, 72], 'auto')).toEqual([48, 72]);
  });

  it('hits every single white and black key accurately across all 49 keys (36..84)', () => {
    const layout = buildKeyboardLayout(OLI_49_KEY_RANGE[0], OLI_49_KEY_RANGE[1]);
    expect(layout).toHaveLength(49);

    for (const key of layout) {
      const xNorm = key.centerPct / 100;
      const yNorm = key.isBlack ? 0.32 : 0.84;
      expect(hitTestKeyboardMidi(layout, xNorm, yNorm), `Failed on MIDI ${key.midi}`).toBe(
        key.midi
      );
    }
  });

  it('prioritizes black keys in the top 60% and falls through to white keys in the bottom 40%', () => {
    const layout = buildKeyboardLayout(60, 72); // Do4..Do5
    const cSharp4 = layout.find((k) => k.midi === 61)!;
    const xAtCSharpCenter = cSharp4.centerPct / 100;

    // Upper half hits C#4 (61)
    expect(hitTestKeyboardMidi(layout, xAtCSharpCenter, 0.25)).toBe(61);
    expect(hitTestKeyboardMidi(layout, xAtCSharpCenter, 0.6)).toBe(61);

    // Lower half just slightly left/right of the C4|D4 seam hits C4 (60) and D4 (62)
    expect(hitTestKeyboardMidi(layout, xAtCSharpCenter - 0.01, 0.78)).toBe(60);
    expect(hitTestKeyboardMidi(layout, xAtCSharpCenter + 0.01, 0.78)).toBe(62);
  });

  it('handles exact 0..1 edges, vertical glissando grace margins, and out-of-bounds coordinates', () => {
    const layout = buildKeyboardLayout(36, 84);

    // Exact left and right edges
    expect(hitTestKeyboardMidi(layout, 0, 0.8)).toBe(36);
    expect(hitTestKeyboardMidi(layout, 1, 0.8)).toBe(84);

    // Small vertical drag grace (-0.03 top felt, 1.05 bottom bevel) keeps glissando alive
    expect(hitTestKeyboardMidi(layout, 0.5, -0.03)).not.toBeNull();
    expect(hitTestKeyboardMidi(layout, 0.5, 1.05)).not.toBeNull();

    // Out-of-bounds horizontal / vertical and non-finite inputs return null (releases key)
    expect(hitTestKeyboardMidi(layout, -0.01, 0.5)).toBeNull();
    expect(hitTestKeyboardMidi(layout, 1.01, 0.5)).toBeNull();
    expect(hitTestKeyboardMidi(layout, 0.5, -0.06)).toBeNull();
    expect(hitTestKeyboardMidi(layout, 0.5, 1.1)).toBeNull();
    expect(hitTestKeyboardMidi(layout, Number.NaN, 0.5)).toBeNull();
    expect(hitTestKeyboardMidi([], 0.5, 0.5)).toBeNull();
  });
});
