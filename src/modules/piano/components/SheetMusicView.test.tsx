import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import {
  SheetMusicView,
  getAccidentalForMidi,
  getHeaderLayout,
  getKeySignatureSpecs,
  getOctaveDisplay,
  getPixelsPerBeat
} from './SheetMusicView';
import { getSongbookEntryById } from '../data/songbook';
import { getStaffStep } from '../music/noteUtils';
import type { SongStep } from '../types/music';

function extractViewBox(svgHtml: string): { width: number; height: number } {
  const m = svgHtml.match(/viewBox="0 0 (\d+(?:\.\d+)?) (\d+(?:\.\d+)?)"/);
  if (!m) throw new Error('Missing viewBox in rendered SVG');
  return { width: Number(m[1]), height: Number(m[2]) };
}

function extractNoteheadEllipses(svgHtml: string): Array<{ cx: number; cy: number; rx: number; ry: number }> {
  const re = /<ellipse cx="([^"]+)" cy="([^"]+)" rx="([^"]+)" ry="([^"]+)" transform="rotate\(-14 /g;
  const out: Array<{ cx: number; cy: number; rx: number; ry: number }> = [];
  let match: RegExpExecArray | null;
  while ((match = re.exec(svgHtml)) !== null) {
    out.push({
      cx: Number(match[1]),
      cy: Number(match[2]),
      rx: Number(match[3]),
      ry: Number(match[4])
    });
  }
  return out;
}

function extractTextElements(svgHtml: string): Array<{
  x: number;
  y: number;
  fontSize: number;
  anchor: string;
  content: string;
}> {
  const re = /<text([^>]*)>([^<]*)<\/text>/g;
  const out: Array<{ x: number; y: number; fontSize: number; anchor: string; content: string }> = [];
  let match: RegExpExecArray | null;
  while ((match = re.exec(svgHtml)) !== null) {
    const attrs = match[1];
    const x = Number(attrs.match(/\bx="([^"]+)"/)?.[1] ?? NaN);
    const y = Number(attrs.match(/\by="([^"]+)"/)?.[1] ?? NaN);
    const fontSize = Number(attrs.match(/\bfont-size="([^"]+)"/)?.[1] ?? NaN);
    const anchor = attrs.match(/\btext-anchor="([^"]+)"/)?.[1] ?? 'start';
    out.push({ x, y, fontSize, anchor, content: match[2] });
  }
  return out;
}

describe('SheetMusicView geometry, key signatures, and octave continuity', () => {
  it('places A-major (F#, C#, G#), G-major (F#), and F-major (Bb) key signatures clear of clef, time signature, divider, and playhead', () => {
    const aTreble = getKeySignatureSpecs('A', 'treble');
    const aBass = getKeySignatureSpecs('A', 'bass');
    expect(aTreble.map((g) => g.step)).toEqual([8, 5, 9]); // F#5, C#5, G#5
    expect(aBass.map((g) => g.step)).toEqual([6, 3, 7]); // F#3, C#3, G#3
    expect(aTreble.every((g) => g.symbol === '♯')).toBe(true);
    expect(aBass.every((g) => g.symbol === '♯')).toBe(true);

    const layoutA = getHeaderLayout('A');
    // Measured Chrome bbox widths: 𝄞=38px, 𝄢=35.5px, 18px ♯=9px (test 9.5px), 4/4=14px
    const sharpHalfWidth = 4.75;
    expect(aTreble[0].x - sharpHalfWidth).toBeGreaterThanOrEqual(layoutA.clefX + 38);
    expect(aBass[0].x - sharpHalfWidth).toBeGreaterThanOrEqual(layoutA.bassClefX + 35.5);
    expect(aTreble[1].x - aTreble[0].x).toBeGreaterThanOrEqual(11);
    expect(aTreble[2].x - aTreble[1].x).toBeGreaterThanOrEqual(11);
    expect(aTreble[2].x + sharpHalfWidth).toBeLessThan(layoutA.timeSigX - 7);
    expect(layoutA.timeSigX + 7).toBeLessThan(layoutA.headerWidth);
    expect(layoutA.clipX).toBeGreaterThan(layoutA.headerWidth);
    expect(layoutA.headerWidth).toBeLessThanOrEqual(layoutA.playheadX - 24);

    // G & F clear both clefs and time signature while staying compact; clipX strictly clears headerWidth
    for (const ks of ['G', 'F'] as const) {
      const specs = getKeySignatureSpecs(ks, 'treble');
      const bassSpecs = getKeySignatureSpecs(ks, 'bass');
      const layout = getHeaderLayout(ks);
      expect(specs[0].x - 5).toBeGreaterThanOrEqual(layout.clefX + 38);
      expect(bassSpecs[0].x - 5).toBeGreaterThanOrEqual(layout.bassClefX + 35.5);
      expect(specs[0].x + 5).toBeLessThan(layout.timeSigX - 7);
      expect(layout.timeSigX + 7).toBeLessThan(layout.headerWidth);
      expect(layout.clipX).toBeGreaterThan(layout.headerWidth);
    }
    expect(getKeySignatureSpecs('G', 'treble')[0].step).toBe(8);
    expect(getKeySignatureSpecs('F', 'treble')[0].step).toBe(4);
    expect(getHeaderLayout(undefined).headerWidth).toBe(116);
    expect(getHeaderLayout(undefined).clipX).toBeGreaterThan(getHeaderLayout(undefined).headerWidth);
    expect(getHeaderLayout('G').timeSigX).toBe(101);
    expect(getHeaderLayout('F').timeSigX).toBe(101);
  });

  it('resolves accidentals properly for A, G, F, and unset key signatures', () => {
    // A major suppresses F#(6), C#(1), G#(8) and shows natural on F(5), C(0), G(7)
    expect(getAccidentalForMidi(66, 'A', false)).toBeNull(); // F#4
    expect(getAccidentalForMidi(73, 'A', false)).toBeNull(); // C#5
    expect(getAccidentalForMidi(80, 'A', false)).toBeNull(); // G#5
    expect(getAccidentalForMidi(65, 'A', false)).toBe('♮'); // F4
    expect(getAccidentalForMidi(60, 'A', false)).toBe('♮'); // C4
    expect(getAccidentalForMidi(67, 'A', false)).toBe('♮'); // G4
    expect(getAccidentalForMidi(69, 'A', false)).toBeNull(); // A4
    expect(getAccidentalForMidi(63, 'A', false)).toBe('♯'); // D#4

    // G & F suppress key-signature accidentals and show natural signs on cancelled F/B
    expect(getAccidentalForMidi(66, 'G', false)).toBeNull();
    expect(getAccidentalForMidi(65, 'G', false)).toBe('♮'); // F4
    expect(getAccidentalForMidi(61, 'G', false)).toBe('♯');
    expect(getAccidentalForMidi(70, 'F', true)).toBeNull();
    expect(getAccidentalForMidi(71, 'F', true)).toBe('♮'); // B4
    expect(getAccidentalForMidi(63, 'F', true)).toBe('♭');

    // No key signature still marks black keys
    expect(getAccidentalForMidi(66, undefined, false)).toBe('♯');
    expect(getAccidentalForMidi(70, undefined, true)).toBe('♭');

    // Zero note accidentals anywhere in River Flows in You Intermedio & Difícil
    const entry = getSongbookEntryById('river-flows-in-you')!;
    for (const variant of [entry.variants.medio, entry.variants.desafio]) {
      for (const step of variant.steps) {
        for (const note of step.notes) {
          expect(getAccidentalForMidi(note.midi, variant.keySignature, false)).toBeNull();
        }
      }
    }
  });

  it('widens spacing for 16th-note runs so right-anchored accidentals never overlap adjacent noteheads or stem-up flags', () => {
    const plainFourFour: SongStep[] = [
      { id: 's0', beat: 0, duration: 1, notes: [{ midi: 60 }] },
      { id: 's1', beat: 1, duration: 0.5, notes: [{ midi: 62 }] }
    ];
    expect(getPixelsPerBeat([4, 4], plainFourFour)).toBe(104);
    expect(getPixelsPerBeat([3, 8], plainFourFour)).toBe(156);

    const sixteenthRun: SongStep[] = [
      { id: 'q0', beat: 0, duration: 0.25, notes: [{ midi: 61, finger: 1 }] }, // C#4 (stemUp)
      { id: 'q1', beat: 0.25, duration: 0.25, notes: [{ midi: 63, finger: 2 }] }, // D#4 (stemUp)
      { id: 'q2', beat: 0.5, duration: 0.25, notes: [{ midi: 66, finger: 3 }] }, // F#4 (stemUp)
      { id: 'q3', beat: 0.75, duration: 0.25, notes: [{ midi: 68, finger: 4 }] } // G#4 (stemUp)
    ];
    const px = getPixelsPerBeat([4, 4], sixteenthRun);
    expect(px).toBe(180);
    expect(px * 0.25).toBe(45); // 45px center-to-center

    const svg = renderToStaticMarkup(
      <SheetMusicView
        steps={sixteenthRun}
        clef="treble"
        timeSignature={[4, 4]}
        currentBeat={0}
        activeStepIndex={0}
        stepStatuses={{}}
        showNoteNames={false}
        showFingerNumbers={false}
        colorizeNotes={false}
      />
    );
    const heads = extractNoteheadEllipses(svg);
    const sharps = extractTextElements(svg).filter((t) => t.content === '♯');
    expect(heads).toHaveLength(4);
    expect(sharps).toHaveLength(4);

    for (let i = 0; i < sharps.length; i++) {
      expect(sharps[i].anchor).toBe('end');
      // Right edge of sharp sits strictly left of current notehead left edge (cx - 11)
      expect(sharps[i].x).toBeLessThanOrEqual(heads[i].cx - 12);
      if (i > 0) {
        const conservativeWidth = sharps[i].fontSize * 0.75; // ~10.1px at 13.5px font
        const sharpLeft = sharps[i].x - conservativeWidth;
        const prevHeadRight = heads[i - 1].cx + heads[i - 1].rx;
        // Upper stem-up flag max x = prevStemX + 8.93 + 1.4 (half of strokeWidth 2.8)
        const prevFlagMaxX = heads[i - 1].cx + 9.5 + 8.93 + 1.4;
        expect(sharpLeft).toBeGreaterThan(prevHeadRight);
        expect(sharpLeft).toBeGreaterThan(prevFlagMaxX);
      }
    }
  });

  it('keeps A5–B5–C#6–D6–E6–C#6–B5–A5 strictly monotonic with zero backward 8va jumps', () => {
    const crestMidis = [81, 83, 85, 86, 88, 85, 83, 81]; // A5 B5 C#6 D6 E6 C#6 B5 A5
    const displayedSteps = crestMidis.map((midi) => {
      const { stepShift, octaveTag } = getOctaveDisplay(midi, 'treble');
      expect(octaveTag).toBeNull();
      return getStaffStep(midi, 'treble') + stepShift;
    });
    expect(displayedSteps).toEqual([10, 11, 12, 13, 14, 12, 11, 10]);

    // 8va starts cleanly at F6 (89), 15ma at D7 (98), 8vb at B1 (35)
    expect(getOctaveDisplay(88, 'treble')).toEqual({ stepShift: 0, octaveTag: null });
    expect(getOctaveDisplay(89, 'treble')).toEqual({ stepShift: -7, octaveTag: '8va' });
    expect(getOctaveDisplay(98, 'treble')).toEqual({ stepShift: -14, octaveTag: '15ma' });
    expect(getOctaveDisplay(35, 'bass')).toEqual({ stepShift: 7, octaveTag: '8vb' });
    expect(getOctaveDisplay(36, 'bass')).toEqual({ stepShift: 0, octaveTag: null });
  });

  it('renders River Flows in You (Avanzado) cleanly across m1–m2, m13–m14, m21, and m46–m47', () => {
    const hard = getSongbookEntryById('river-flows-in-you')!.variants.desafio;
    const renderAt = (beat: number) =>
      renderToStaticMarkup(
        <SheetMusicView
          steps={hard.steps}
          clef={hard.clef}
          keySignature={hard.keySignature}
          timeSignature={hard.timeSignature}
          currentBeat={beat}
          activeStepIndex={0}
          stepStatuses={{}}
          showNoteNames
          showFingerNumbers
          colorizeNotes
          compact
        />
      );

    // m1–m2: 6 key-signature sharps (3 treble + 3 bass), zero accidental glyphs on notes, D2 inside viewBox
    const m1Svg = renderAt(0);
    const m1Box = extractViewBox(m1Svg);
    const m1Texts = extractTextElements(m1Svg);
    const m1Sharps = m1Texts.filter((t) => t.content === '♯');
    expect(m1Sharps).toHaveLength(6); // only the 3 treble + 3 bass key signature sharps
    expect(m1Texts.filter((t) => t.content === '♮' || t.content === '♭')).toHaveLength(0);
    for (const h of extractNoteheadEllipses(m1Svg)) {
      expect(h.cy - h.ry).toBeGreaterThanOrEqual(8);
      expect(h.cy + h.ry).toBeLessThanOrEqual(m1Box.height - 8);
    }

    // m14 (beats 52..54): wave crest A5–B5–C#6–D6–E6–C#6–B5–A5 renders strictly ascending then descending
    const m14Svg = renderAt(52);
    expect(m14Svg).not.toContain('8va');
    expect(extractTextElements(m14Svg).filter((t) => t.content === '♯')).toHaveLength(6);
    const layoutA = getHeaderLayout('A');
    const pxHard = getPixelsPerBeat(hard.timeSignature, hard.steps);
    const m14Heads = extractNoteheadEllipses(m14Svg).filter(
      (h) => h.cx >= layoutA.playheadX - 1 && h.cx <= layoutA.playheadX + pxHard * 2
    );
    // Treble crest notes are the highest (smallest cy) notehead at each 0.25-beat x column
    const byColumn = new Map<number, number>();
    for (const h of m14Heads) {
      const col = Math.round(h.cx);
      const prev = byColumn.get(col);
      if (prev === undefined || h.cy < prev) byColumn.set(col, h.cy);
    }
    const cols = Array.from(byColumn.entries())
      .sort((a, b) => a[0] - b[0])
      .map(([, cy]) => cy);
    expect(cols.length).toBeGreaterThanOrEqual(8);
    const crest = cols.slice(0, 8);
    // Strictly rising (smaller cy): A5 > B5 > C#6 > D6 > E6
    expect(crest[0]).toBeGreaterThan(crest[1]);
    expect(crest[1]).toBeGreaterThan(crest[2]);
    expect(crest[2]).toBeGreaterThan(crest[3]);
    expect(crest[3]).toBeGreaterThan(crest[4]);
    // Strictly descending (larger cy): E6 < C#6 < B5 < A5
    expect(crest[4]).toBeLessThan(crest[5]);
    expect(crest[5]).toBeLessThan(crest[6]);
    expect(crest[6]).toBeLessThan(crest[7]);

    // m21 (breath bar): renders cleanly with zero stray accidentals
    const m21Svg = renderAt(80);
    expect(m21Svg).toContain('Respira...');
    expect(extractTextElements(m21Svg).filter((t) => t.content === '♯')).toHaveLength(6);

    // m46–m47 (ending F#m chord): all 6 final chord noteheads inside viewBox, zero stray accidentals
    const m47Svg = renderAt(184);
    const m47Box = extractViewBox(m47Svg);
    const finalChordHeads = extractNoteheadEllipses(m47Svg).filter(
      (h) => Math.abs(h.cx - getHeaderLayout('A').playheadX) < 1
    );
    expect(finalChordHeads).toHaveLength(6);
    for (const h of finalChordHeads) {
      expect(h.cy - h.ry).toBeGreaterThanOrEqual(8);
      expect(h.cy + h.ry).toBeLessThanOrEqual(m47Box.height - 8);
    }
    expect(extractTextElements(m47Svg).filter((t) => t.content === '♯')).toHaveLength(6);
  });
});
