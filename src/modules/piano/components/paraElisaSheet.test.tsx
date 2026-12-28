import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import { SheetMusicView, getHeaderLayout } from './SheetMusicView';
import { getSongbookEntryById } from '../data/songbook';

function extractViewBox(svg: string) {
  const m = svg.match(/viewBox="0 0 (\d+(?:\.\d+)?) (\d+(?:\.\d+)?)"/);
  if (!m) throw new Error('missing viewBox');
  return { width: Number(m[1]), height: Number(m[2]) };
}

function extractPaths(svg: string): string[] {
  return [...svg.matchAll(/<path[^>]*d="([^"]+)"/g)].map((m) => m[1]);
}

function extractEllipses(svg: string) {
  return [...svg.matchAll(/<ellipse cx="([^"]+)" cy="([^"]+)" rx="([^"]+)" ry="([^"]+)" transform="rotate\(-14 /g)].map(
    (m) => ({ cx: Number(m[1]), cy: Number(m[2]), rx: Number(m[3]), ry: Number(m[4]) })
  );
}

function extractTexts(svg: string) {
  return [...svg.matchAll(/<text([^>]*)>([^<]*)<\/text>/g)].map((m) => ({
    x: Number(m[1].match(/\bx="([^"]+)"/)?.[1] ?? NaN),
    y: Number(m[1].match(/\by="([^"]+)"/)?.[1] ?? NaN),
    fontSize: Number(m[1].match(/\bfont-size="([^"]+)"/)?.[1] ?? NaN),
    content: m[2]
  }));
}

function extractCircles(svg: string) {
  return [...svg.matchAll(/<circle cx="([^"]+)" cy="([^"]+)" r="([^"]+)"/g)].map((m) => ({
    cx: Number(m[1]),
    cy: Number(m[2]),
    r: Number(m[3])
  }));
}

function extractPills(svg: string) {
  return [...svg.matchAll(/<rect x="([^"]+)" y="([^"]+)" width="([^"]+)" height="16" rx="8"/g)].map((m) => ({
    x: Number(m[1]),
    y: Number(m[2]),
    w: Number(m[3]),
    h: 16
  }));
}

describe('SheetMusicView Para Elisa Difícil engraving checks', () => {
  const hard = getSongbookEntryById('para-elisa')!.variants.desafio;
  const playheadX = getHeaderLayout(hard.keySignature).playheadX;

  const renderAt = (beat: number, compact: boolean) =>
    renderToStaticMarkup(
      <SheetMusicView
        steps={hard.steps}
        clef={hard.clef}
        keySignature={hard.keySignature}
        timeSignature={hard.timeSignature}
        pickupBeats={hard.pickupBeats}
        currentBeat={beat}
        activeStepIndex={0}
        stepStatuses={{}}
        showNoteNames
        showFingerNumbers
        colorizeNotes
        compact={compact}
      />
    );

  it('keeps grace-note flags (stemUp bar 44 F4/A4 and stemDown bar 48 Bb4) strictly clear of noteheads', () => {
    for (const compact of [false, true]) {
      // Bar 44 grace notes: beat 1 + 43*3 + 2.75 = 132.75 (F4) and 132.875 (A4)
      const svg44 = renderAt(132.75, compact);
      const graceHeads44 = extractEllipses(svg44).filter((e) => e.rx === 8.5);
      expect(graceHeads44.length).toBe(2);
      const flags44 = extractPaths(svg44).filter((d) => d.startsWith('M ') && d.includes(' Q '));
      // Each grace note is <= 0.15 so draws 2 flags (8th + 16th); check flag endpoint Y vs notehead cy +/- ry
      for (const h of graceHeads44) {
        const stemX = h.cx + 7.5;
        const noteFlags = flags44.filter((d) => d.startsWith(`M ${stemX} `));
        expect(noteFlags).toHaveLength(2);
        for (const d of noteFlags) {
          const endY = Number(d.trim().split(/\s+/).pop());
          // stemUp flags must terminate strictly above grace notehead top (cy - ry)
          expect(endY).toBeLessThan(h.cy - h.ry - 2);
        }
      }

      // Bar 48 grace note: beat 1 + 47*3 + 1.875 = 143.875 (Bb4 rendered as A#4, step 3 -> stemUp)
      const svg48 = renderAt(143.875, compact);
      const graceHeads48 = extractEllipses(svg48).filter((e) => e.rx === 8.5);
      expect(graceHeads48.length).toBe(1);
      const h48 = graceHeads48[0];
      const stemX48 = h48.cx + 7.5;
      const flags48 = extractPaths(svg48).filter((d) => d.startsWith(`M ${stemX48} `) && d.includes(' Q '));
      expect(flags48).toHaveLength(2);
      for (const d of flags48) {
        const endY = Number(d.trim().split(/\s+/).pop());
        expect(endY).toBeLessThan(h48.cy - h48.ry - 2);
      }

      // Synthetic stemDown grace note (B4, step 4 -> stemDown)
      const svgDown = renderToStaticMarkup(
        <SheetMusicView
          steps={[{ id: 'g-down', beat: 0, duration: 0.125, notes: [{ midi: 71, finger: 3, hand: 'right' }] }]}
          clef="treble"
          timeSignature={[3, 8]}
          currentBeat={0}
          activeStepIndex={0}
          stepStatuses={{}}
          showNoteNames
          showFingerNumbers
          colorizeNotes
          compact={compact}
        />
      );
      const downHead = extractEllipses(svgDown).find((e) => e.rx === 8.5)!;
      const downStemX = downHead.cx - 7.5;
      const downFlags = extractPaths(svgDown).filter((d) => d.startsWith(`M ${downStemX} `) && d.includes(' Q '));
      expect(downFlags).toHaveLength(2);
      for (const d of downFlags) {
        const endY = Number(d.trim().split(/\s+/).pop());
        // stemDown flags must terminate strictly below grace notehead bottom (cy + ry)
        expect(endY).toBeGreaterThan(downHead.cy + downHead.ry + 2);
      }
    }
  });

  it('places cross-hand bar 44 chord notes on bass (Bb3, C4) vs treble (E4, C5) staves', () => {
    const svg = renderAt(1 + 43 * 3 + 1.5, false);
    const headsAtPlayhead = extractEllipses(svg)
      .filter((e) => Math.abs(e.cx - playheadX) < 1)
      .sort((a, b) => a.cy - b.cy);
    // 4 noteheads: C5, E4 (treble, upper half) and C4, Bb3 (bass, lower half)
    expect(headsAtPlayhead).toHaveLength(4);
    expect(headsAtPlayhead[1].cy).toBeLessThan(headsAtPlayhead[2].cy - 30); // clear grand-staff gap between E4(treble) and C4(bass)
  });

  it('keeps 8va/15ma clear of finger bubbles and top viewBox edge on bar 101 (C7, D7, E7)', () => {
    for (const compact of [false, true]) {
      const svg = renderAt(1 + 100 * 3, compact);
      const texts = extractTexts(svg);
      const fingerBubbles = extractCircles(svg).filter((c) => c.r === 8.5);
      const octaveLabels = texts.filter((t) => t.content === '8va' || t.content === '15ma');
      expect(octaveLabels.length).toBeGreaterThanOrEqual(4); // A6, C7, E7, D7, C7, B6

      for (const lbl of octaveLabels) {
        // Text baseline minus cap height (~6.5px for 8.5px italic bold) stays inside viewBox
        expect(lbl.y - 6.5).toBeGreaterThanOrEqual(0);
        const alignedBubbles = fingerBubbles.filter((b) => Math.abs(b.cx - lbl.x) < 1 && b.cy < lbl.y + 40);
        for (const b of alignedBubbles) {
          // Octave label baseline sits strictly above finger bubble top edge (cy - 8.5)
          expect(lbl.y).toBeLessThan(b.cy - b.r - 1);
        }
      }
    }
  });

  it('keeps 8vb clear of chord pill and bar 125 lyric "💜 ¡Brava!" in both compact and full views', () => {
    for (const compact of [false, true]) {
      const svg = renderAt(1 + 124 * 3, compact);
      const box = extractViewBox(svg);
      const texts = extractTexts(svg);
      const pill = extractPills(svg).find((p) => playheadX >= p.x && playheadX <= p.x + p.w);
      const label8vb = texts.find((t) => t.content === '8vb');
      const lyric = texts.find((t) => t.content.includes('Brava'));
      expect(pill).toBeDefined();
      expect(label8vb).toBeDefined();
      expect(lyric).toBeDefined();
      // 8vb cap top clears bass chord pill bottom
      expect(label8vb!.y - 6.5).toBeGreaterThan(pill!.y + pill!.h + 1);
      // Lyric fontSize 13px with emoji ascent (~13px) sits strictly below 8vb baseline
      expect(lyric!.y - 13).toBeGreaterThan(label8vb!.y + 2);
      expect(lyric!.y).toBeLessThan(box.height - 2);
    }
  });

  it('uses non-overlapping grouped chord pills on bar 44 @2.5 and bar 101 @2, places Tema A A3 on bass staff, and honors preferFlat in topPad', () => {
    for (const compact of [false, true]) {
      // Bar 44 @2.5: ['G3','Bb3','C4'] (bass) + ['E4','G4','C5'] (treble)
      const svg44 = renderAt(1 + 43 * 3 + 2.5, compact);
      const heads44 = extractEllipses(svg44).filter((e) => Math.abs(e.cx - playheadX) < 1);
      const pills44 = extractPills(svg44).filter((p) => playheadX >= p.x && playheadX <= p.x + p.w);
      expect(heads44).toHaveLength(6);
      expect(pills44).toHaveLength(2);
      for (const p of pills44) {
        for (const h of heads44) {
          const overlap =
            h.cx + h.rx > p.x && h.cx - h.rx < p.x + p.w && h.cy + h.ry > p.y && h.cy - h.ry < p.y + p.h;
          expect(overlap).toBe(false);
        }
      }

      // Tema A bar 2 @1.0 (A3) sits on bass staff, strictly below bar 2 @1.5 (C4 on treble)
      const svgBar2 = renderAt(1 + 3 + 1.0, compact);
      const a3Head = extractEllipses(svgBar2).find((e) => Math.abs(e.cx - playheadX) < 1)!;
      const c4Head = extractEllipses(svgBar2).find((e) => Math.abs(e.cx - (playheadX + 90)) < 1)!;
      expect(a3Head.cy).toBeGreaterThan(c4Head.cy + 25);

      // F-major Db7 (preferFlat +1 staff step) stays cleanly inside viewBox
      const flatSvg = renderToStaticMarkup(
        <SheetMusicView
          steps={[{ id: 'db7', beat: 0, duration: 0.5, notes: [{ midi: 97, finger: 5, hand: 'right' }] }]}
          clef="treble"
          keySignature="F"
          timeSignature={[4, 4]}
          currentBeat={0}
          activeStepIndex={0}
          stepStatuses={{}}
          showNoteNames
          showFingerNumbers
          colorizeNotes
          compact={compact}
        />
      );
      const flat8va = extractTexts(flatSvg).find((t) => t.content === '8va')!;
      expect(flat8va.y - 6.5).toBeGreaterThanOrEqual(0);
    }
  });
});
