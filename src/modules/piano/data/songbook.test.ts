import { describe, expect, it } from 'vitest';
import { ALL_SONGBOOK_LESSONS, SONGBOOK_ENTRIES } from './songbook';
import { isBlackKey } from '../music/noteUtils';
import { computeLessonDurationSec, computePedalBarDurSec } from '../components/lessonNoteLogic';

describe('Cancionero Libre 41-song repertoire', () => {
  it('contains 41 unique songs across all 4 genres (123 playable variants)', () => {
    expect(SONGBOOK_ENTRIES).toHaveLength(41);
    expect(ALL_SONGBOOK_LESSONS).toHaveLength(123);

    const entryIds = new Set(SONGBOOK_ENTRIES.map((e) => e.id));
    expect(entryIds.size).toBe(41);

    const lessonIds = new Set(ALL_SONGBOOK_LESSONS.map((l) => l.id));
    expect(lessonIds.size).toBe(123);

    const genreCounts = SONGBOOK_ENTRIES.reduce<Record<string, number>>((acc, entry) => {
      acc[entry.genre] = (acc[entry.genre] ?? 0) + 1;
      return acc;
    }, {});

    expect(genreCounts['clasica']).toBe(11);
    expect(genreCounts['pop']).toBe(10);
    expect(genreCounts['cine-anime']).toBe(10);
    expect(genreCounts['juegos-clasicos']).toBe(10);
  });

  it('gives every song full-length, full-piano Fácil, Intermedio, and Difícil variants with valid hands, spans, fingerings, and bar sums', () => {
    for (const entry of SONGBOOK_ENTRIES) {
      const { facil, medio, desafio } = entry.variants;
      expect(facil.difficulty).toBe('facil');
      expect(medio.difficulty).toBe('medio');
      expect(desafio.difficulty).toBe('desafio');
      expect(desafio.handFocus, `${entry.id} desafio must be 2-hand`).toBe('both');
      // River Flows Intermedio is intentionally 1-hand RH (Kassia Urtext progression);
      // all other 40 songs provide full 2-hand arrangements in both Intermedio & Difícil.
      if (entry.id !== 'river-flows-in-you') {
        expect(medio.handFocus, `${entry.id} medio must be 2-hand`).toBe('both');
      }

      for (const [tier, variant] of [
        ['facil', facil],
        ['medio', medio],
        ['desafio', desafio]
      ] as const) {
        expect(variant.steps.length, `${entry.id} ${tier} steps`).toBeGreaterThanOrEqual(80);
        const [minKey, maxKey] = variant.keyRange;
        const [tsNum] = variant.timeSignature;
        let prevBeat = -1;
        let leftCount = 0;
        let rightCount = 0;

        for (const step of variant.steps) {
          expect(step.beat, `${entry.id} ${tier} beat order`).toBeGreaterThan(prevBeat);
          prevBeat = step.beat;
          expect(step.duration, `${entry.id} ${tier} duration`).toBeGreaterThan(0);
          expect(step.notes.length, `${entry.id} ${tier} notes`).toBeGreaterThan(0);

          const stepMidis = step.notes.map((n) => n.midi);
          expect(new Set(stepMidis).size, `${entry.id} ${tier} dup midi @${step.beat}`).toBe(
            stepMidis.length
          );

          const lhNotes = step.notes.filter((n) => n.hand === 'left');
          const rhNotes = step.notes.filter((n) => n.hand === 'right');
          leftCount += lhNotes.length;
          rightCount += rhNotes.length;

          for (const note of step.notes) {
            expect(note.midi).toBeGreaterThanOrEqual(21);
            expect(note.midi).toBeLessThanOrEqual(108);
            expect(note.midi).toBeGreaterThanOrEqual(minKey);
            expect(note.midi).toBeLessThanOrEqual(maxKey);
            expect(note.hand === 'left' || note.hand === 'right').toBe(true);
            if (note.finger !== undefined) {
              expect(note.finger).toBeGreaterThanOrEqual(1);
              expect(note.finger).toBeLessThanOrEqual(5);
            }
          }

          for (const [handLabel, handNotes] of [
            ['left', lhNotes],
            ['right', rhNotes]
          ] as const) {
            if (handNotes.length >= 2) {
              const sorted = [...handNotes].sort((a, b) => a.midi - b.midi);
              expect(
                sorted[sorted.length - 1].midi - sorted[0].midi,
                `${entry.id} ${tier} ${handLabel} span > 12st @${step.beat}`
              ).toBeLessThanOrEqual(12);
            }
            const fingers = handNotes
              .map((n) => n.finger)
              .filter((f): f is 1 | 2 | 3 | 4 | 5 => f !== undefined);
            expect(
              new Set(fingers).size,
              `${entry.id} ${tier} dup ${handLabel} finger @${step.beat}`
            ).toBe(fingers.length);
          }
        }

        if (variant.handFocus === 'both') {
          expect(leftCount, `${entry.id} ${tier} LH notes`).toBeGreaterThan(20);
          expect(rightCount, `${entry.id} ${tier} RH notes`).toBeGreaterThan(40);
        }

        // Exact bar sums matching timeSignature[0]
        const last = variant.steps[variant.steps.length - 1];
        const totalBeats = last.beat + last.duration;
        expect(
          Math.abs(totalBeats - Math.round(totalBeats)),
          `${entry.id} ${tier} non-integer totalBeats=${totalBeats}`
        ).toBeLessThan(1e-3);
        expect(
          Math.round(totalBeats) % tsNum,
          `${entry.id} ${tier} totalBeats=${totalBeats} not divisible by ${tsNum}`
        ).toBe(0);

        // Full-length complete runtime check (no ~30s reduced versions anywhere)
        const durationSec = computeLessonDurationSec(variant.steps, variant.bpm);
        expect(
          durationSec,
          `${entry.id} ${tier} runtime too short (${durationSec.toFixed(1)}s)`
        ).toBeGreaterThanOrEqual(105);
      }

      // River Flows in You · Fácil stays strictly on white keys (Do Mayor);
      // upgraded songs preserve authentic original keys/accidentals for full piano.
      if (entry.id === 'river-flows-in-you') {
        for (const step of facil.steps) {
          for (const note of step.notes) {
            expect(isBlackKey(note.midi), `${entry.id} facil has black key ${note.midi}`).toBe(
              false
            );
          }
        }
      }
    }
  });

  it('keeps Danse Macabre exact to Kassia VbmT-I35k10 (514 bars, 17 tempo sections, 8,510 notes) across Fácil, Intermedio, and Difícil', () => {
    const entry = SONGBOOK_ENTRIES.find((e) => e.id === 'danse-macabre');
    expect(entry).toBeDefined();
    expect(entry!.variants.facil.handFocus).toBe('right');
    expect(entry!.variants.medio.handFocus).toBe('both');
    expect(entry!.variants.desafio.handFocus).toBe('both');

    for (const [tier, variant] of [
      ['facil', entry!.variants.facil],
      ['medio', entry!.variants.medio],
      ['desafio', entry!.variants.desafio]
    ] as const) {
      const last = variant.steps[variant.steps.length - 1];
      const totalBeats = last.beat + last.duration;
      expect(totalBeats, `${tier} totalBeats`).toBe(1542); // 514 full 3/4 bars
      expect(totalBeats % 3).toBe(0);
      expect(variant.steps.filter((s) => s.tempo !== undefined).length, `${tier} tempo sections`).toBe(17);

      // Must preserve real G-minor / F-minor / D-major accidentals
      const allMidis = new Set(variant.steps.flatMap((s) => s.notes.map((n) => n.midi)));
      expect(allMidis.has(75)).toBe(true); // Eb5 tritone & rooster crow
      expect(allMidis.has(63)).toBe(true); // Eb4 chromatic descent
      expect(allMidis.has(70)).toBe(true); // Bb4 skeleton waltz
      expect(allMidis.has(66)).toBe(true); // F#4 dominant tension
      expect(allMidis.has(68)).toBe(true); // Ab4 F-minor modulation

      // Rooster crow (Saint-Saëns Eb-major: Eb5, G5, Bb5 in bars 466–473)
      const crowMidis = new Set(
        variant.steps
          .filter((s) => s.beat >= 465 * 3 && s.beat < 474 * 3)
          .flatMap((s) => s.notes.map((n) => n.midi))
      );
      expect(crowMidis.has(75), `${tier} rooster crow Eb5`).toBe(true);
      expect(crowMidis.has(79), `${tier} rooster crow G5`).toBe(true);
      expect(crowMidis.has(82), `${tier} rooster crow Bb5`).toBe(true);
    }

    // Difícil integrated tempo-map runtime (~8:50 = 530.0s) matches Kassia VbmT-I35k10 music (527.3s)
    const hardVariant = entry!.variants.desafio;
    const hardDurationSec = computeLessonDurationSec(hardVariant.steps, hardVariant.bpm);
    expect(hardDurationSec).toBeGreaterThanOrEqual(515);
    expect(hardDurationSec).toBeLessThanOrEqual(545);

    // Exact 8,510 notes from Kassia VbmT-I35k10 across Bb0(22)..A7(105)
    const hardTotalNotes = hardVariant.steps.reduce((acc, s) => acc + s.notes.length, 0);
    expect(hardTotalNotes).toBe(8510);
    const hardMidis = new Set(hardVariant.steps.flatMap((s) => s.notes.map((n) => n.midi)));
    expect(hardMidis.has(38)).toBe(true); // D2
    expect(hardMidis.has(41)).toBe(true); // F2
    expect(hardMidis.has(22)).toBe(true); // Bb0 (lowest key in Kassia VbmT-I35k10)
    expect(hardMidis.has(105)).toBe(true); // A7 (highest key in Kassia VbmT-I35k10)
  });

  it('keeps Canon en Re complete (57 bars = 228 beats) in D major and inside Oli 49-key range', () => {
    // Existing white-key Canon en Do stays intact so saved user progress is preserved
    expect(SONGBOOK_ENTRIES.find((e) => e.id === 'canon-pachelbel')).toBeDefined();

    const entry = SONGBOOK_ENTRIES.find((e) => e.id === 'canon-en-re');
    expect(entry).toBeDefined();

    const { facil, medio, desafio } = entry!.variants;
    expect(facil.handFocus).toBe('right');
    expect(medio.handFocus).toBe('both');
    expect(desafio.handFocus).toBe('both');

    for (const variant of [facil, medio, desafio]) {
      const last = variant.steps[variant.steps.length - 1];
      const totalBeats = last.beat + last.duration;
      expect(totalBeats).toBeCloseTo(228, 6); // 57 full 4/4 bars
      expect(totalBeats % 4).toBe(0);

      const allMidis = new Set<number>();
      let prevBeat = -1;
      for (const step of variant.steps) {
        expect(step.beat).toBeGreaterThan(prevBeat);
        prevBeat = step.beat;
        expect(step.duration).toBeGreaterThan(0);

        const stepMidis = step.notes.map((n) => n.midi);
        expect(new Set(stepMidis).size).toBe(stepMidis.length);

        const lhFingers: number[] = [];
        const rhFingers: number[] = [];
        for (const note of step.notes) {
          allMidis.add(note.midi);
          // Every note fits Olivia's exact 49-key keyboard (Do2=36 .. Do6=84)
          expect(note.midi).toBeGreaterThanOrEqual(36);
          expect(note.midi).toBeLessThanOrEqual(84);
          if (variant.handFocus === 'right') {
            expect(note.hand).toBe('right');
            expect(note.midi).toBeGreaterThanOrEqual(57);
          } else {
            expect(note.hand).toBe(note.midi < 57 ? 'left' : 'right');
          }
          if (note.finger !== undefined) {
            if (note.midi < 57) lhFingers.push(note.finger);
            else rhFingers.push(note.finger);
          }
        }
        expect(new Set(lhFingers).size).toBe(lhFingers.length);
        expect(new Set(rhFingers).size).toBe(rhFingers.length);
      }

      // Preserves D-major accidentals (F# and C#) in every tier
      const hasFSharp = [...allMidis].some((m) => m % 12 === 6);
      const hasCSharp = [...allMidis].some((m) => m % 12 === 1);
      expect(hasFSharp).toBe(true);
      expect(hasCSharp).toBe(true);
      expect(last.pedal).toBe(true);
      if (variant.handFocus === 'right') {
        // Fácil (quarter-note RH only) reserves sustain pedal for the final D-major chord
        expect(variant.steps.filter((s) => s.pedal).length).toBe(1);
      } else {
        // Intermedio & Difícil pedal every integer-beat harmonic change except dry staccato
        // Campanitas (bars 23–26, beats 88..103), plus the final bar 57 (224 - 16 + 1 = 209)
        const pedaledSteps = variant.steps.filter((s) => s.pedal);
        expect(pedaledSteps.length).toBe(209);
        for (const step of variant.steps) {
          const isIntBeat = Math.abs(step.beat - Math.round(step.beat)) < 1e-6;
          const isCampanitas = step.beat >= 88 && step.beat < 104;
          if (isCampanitas) {
            expect(step.pedal, `Campanitas beat ${step.beat} should stay dry`).not.toBe(true);
            expect(step.staccato, `Campanitas beat ${step.beat} should stay staccato`).toBe(true);
          } else if (isIntBeat && step.beat <= 224) {
            expect(step.pedal, `Beat ${step.beat} should have per-beat pedal`).toBe(true);
          } else {
            expect(step.pedal, `Off-beat ${step.beat} should not trigger pedal`).not.toBe(true);
          }
        }
        // Verify computePedalBarDurSec caps every 1-beat harmonic change at 1 beat (except
        // beat 87 before the unpedaled Campanitas gap and final bar 57 = beat 224, both 4 beats)
        const bps = variant.bpm / 60;
        for (let i = 0; i < variant.steps.length; i++) {
          const step = variant.steps[i];
          if (!step.pedal) continue;
          const span = computePedalBarDurSec(variant.steps, i, 4, bps);
          const expectedBeats =
            Math.abs(step.beat - 87) < 1e-6 || Math.abs(step.beat - 224) < 1e-6 ? 4 : 1;
          expect(span, `${variant.id} pedal span at beat ${step.beat}`).toBeCloseTo(
            expectedBeats / bps,
            6
          );
        }
      }
    }

    // Verify D-major purity, unbroken ground bass, smooth voice leading, and ergonomic fingerings
    const D_MAJOR_PCS = new Set([2, 4, 6, 7, 9, 11, 1]);
    const GROUND_BASS_ROOTS = [2, 9, 11, 6, 7, 2, 7, 9]; // D, A, Bm, F#m, G, D, G, A

    for (const [tierName, variant] of [
      ['facil', facil],
      ['medio', medio],
      ['desafio', desafio]
    ] as const) {
      let prevRhSingle: { midi: number; finger: number } | null = null;
      let prevTopMidi: number | null = null;
      const topLeaps: number[] = [];

      for (const step of variant.steps) {
        const lhNotes = step.notes.filter((n) => n.midi < 57);
        const rhNotes = step.notes.filter((n) => n.midi >= 57);

        for (const note of step.notes) {
          expect(
            D_MAJOR_PCS.has(note.midi % 12),
            `${tierName} beat ${step.beat} has non-D-major MIDI ${note.midi}`
          ).toBe(true);
          if (tierName === 'facil') {
            expect(note.midi).toBeLessThanOrEqual(81); // A5 comfortable beginner ceiling
          }
        }

        // Comfortable per-hand chord spans & adjacent-finger gaps
        for (const handNotes of [lhNotes, rhNotes]) {
          if (handNotes.length >= 2) {
            const sorted = [...handNotes].sort((a, b) => a.midi - b.midi);
            expect(sorted[sorted.length - 1].midi - sorted[0].midi).toBeLessThanOrEqual(12);
            for (let i = 0; i < sorted.length - 1; i++) {
              const iv = sorted[i + 1].midi - sorted[i].midi;
              const fGap = Math.abs((sorted[i + 1].finger ?? 0) - (sorted[i].finger ?? 0));
              expect(
                iv >= 8 && fGap <= 2,
                `${tierName} beat ${step.beat} awkward chord stretch ${iv}st with finger gap ${fGap}`
              ).toBe(false);
            }
          }
        }

        if (rhNotes.length > 0) {
          const top = rhNotes[rhNotes.length - 1].midi;
          if (prevTopMidi !== null) {
            const leap = Math.abs(top - prevTopMidi);
            topLeaps.push(leap);
            expect(
              leap,
              `${tierName} beat ${step.beat} has RH leap ${leap}st (> octave)`
            ).toBeLessThanOrEqual(12);
          }
          prevTopMidi = top;

          if (rhNotes.length === 1 && rhNotes[0].finger !== undefined) {
            const cur = { midi: rhNotes[0].midi, finger: rhNotes[0].finger };
            if (
              prevRhSingle &&
              prevRhSingle.midi !== cur.midi &&
              step.duration <= 0.5
            ) {
              expect(
                cur.finger,
                `${tierName} beat ${step.beat} repeats finger ${cur.finger} on fast different RH notes`
              ).not.toBe(prevRhSingle.finger);
            }
            prevRhSingle = cur;
          } else {
            prevRhSingle = null;
          }
        }
      }

      if (tierName === 'facil') {
        const avgLeap = topLeaps.reduce((a, b) => a + b, 0) / topLeaps.length;
        expect(avgLeap).toBeLessThan(3.5);
      } else {
        // Every single integer beat 0..223 (bars 1..56) plays the exact ground bass root
        for (let b = 0; b < 224; b++) {
          const hit = variant.steps.find((s) => Math.abs(s.beat - b) < 1e-6);
          expect(hit, `${tierName} missing step on integer beat ${b}`).toBeDefined();
          const lh = hit!.notes.filter((n) => n.midi < 57).sort((x, y) => x.midi - y.midi);
          expect(lh.length, `${tierName} missing LH bass on beat ${b}`).toBeGreaterThan(0);
          expect(lh[0].midi % 12, `${tierName} wrong bass root on beat ${b}`).toBe(
            GROUND_BASS_ROOTS[b % 8]
          );
        }
      }

      // Bar 17 beat 1 (beat 64) keeps D5 (74), not F#5 (78)
      const bar17Beat1 = variant.steps.find((s) => Math.abs(s.beat - 64) < 1e-6);
      expect(bar17Beat1).toBeDefined();
      const bar17Rh = bar17Beat1!.notes.filter((n) => n.midi >= 57);
      expect(bar17Rh[bar17Rh.length - 1].midi).toBe(74); // D5
    }

    // Verify 16th-note runs, bass ground-ostinato depth, and dynamic arc in Difícil
    expect(desafio.steps.some((s) => s.duration === 0.25)).toBe(true);
    const velocities = desafio.steps.map((s) => s.velocity ?? 0.7);
    expect(Math.min(...velocities)).toBeLessThan(0.5);
    expect(Math.max(...velocities)).toBeGreaterThanOrEqual(0.95);
    const hardMidis = new Set(desafio.steps.flatMap((s) => s.notes.map((n) => n.midi)));
    expect(hardMidis.has(38)).toBe(true); // D2 ground bass root
    expect(hardMidis.has(42)).toBe(true); // F#2 bass
    expect(hardMidis.has(43)).toBe(true); // G2 bass
    expect(hardMidis.has(45)).toBe(true); // A2 bass
    expect(hardMidis.has(47)).toBe(true); // B2 bass
    // Final chord is D major (D + F# + A)
    const finalPcs = new Set(desafio.steps[desafio.steps.length - 1].notes.map((n) => n.midi % 12));
    expect(finalPcs.has(2)).toBe(true);
    expect(finalPcs.has(6)).toBe(true);
    expect(finalPcs.has(9)).toBe(true);

    // Regression checks for voicing & fingering refinements
    // 1. Fácil bar 15 beat 1 (beat 56) & bar 21 beat 4 (beat 83) keep smooth F#5 contour
    expect(facil.steps.find((s) => Math.abs(s.beat - 56) < 1e-6)?.notes[0].midi).toBe(78);
    expect(facil.steps.find((s) => Math.abs(s.beat - 83) < 1e-6)?.notes[0].midi).toBe(78);
    // 2. Intermedio bar 26 beat 4 (beat 103) -> 4.5 (103.5) -> bar 27 beat 1 (104): no thumb-under
    const med103Rh = medio.steps.find((s) => Math.abs(s.beat - 103) < 1e-6)!.notes.filter((n) => n.midi >= 57);
    const med1035Rh = medio.steps.find((s) => Math.abs(s.beat - 103.5) < 1e-6)!.notes.filter((n) => n.midi >= 57);
    const med104Rh = medio.steps.find((s) => Math.abs(s.beat - 104) < 1e-6)!.notes.filter((n) => n.midi >= 57);
    expect([med103Rh[0].finger, med1035Rh[0].finger, med104Rh[0].finger]).toEqual([2, 3, 4]);
    // 3. Difícil bar 28 beat 1 (108) -> 1.25 (108.25) -> 2 (109): compact 4-5-4-3 hand shape
    const hard108Fingers = [108, 108.25, 108.5, 108.75, 109].map((b) => {
      const rh = desafio.steps.find((s) => Math.abs(s.beat - b) < 1e-6)!.notes.filter((n) => n.midi >= 57);
      return rh[0].finger;
    });
    expect(hard108Fingers).toEqual([2, 4, 5, 4, 3]);
    // 4. Difícil bars 54 & 56 beat 2.5 (beats 213.5 & 221.5): clean root-position D (no stray A2 bass)
    for (const codaBeat of [213.5, 221.5]) {
      const codaStep = desafio.steps.find((s) => Math.abs(s.beat - codaBeat) < 1e-6)!;
      expect(codaStep.notes.filter((n) => n.midi < 57)).toHaveLength(0);
    }
    // 5. No reverse-order octave/5th jumps or fast thumb-on-black C#4 regressions on audited spots
    const rhFingerAt = (steps: typeof desafio.steps, beat: number) =>
      steps.find((s) => Math.abs(s.beat - beat) < 1e-6)!.notes.filter((n) => n.midi >= 57)[0].finger;
    expect([136, 136.5, 137, 137.5, 138, 138.5, 139, 139.5].map((b) => rhFingerAt(medio.steps, b))).toEqual([
      1, 2, 4, 5, 2, 4, 3, 2
    ]); // Intermedio bar 35
    expect([160, 160.5, 161].map((b) => rhFingerAt(medio.steps, b))).toEqual([1, 5, 4]); // Intermedio bar 41
    expect([41, 52, 52.25, 112, 112.25, 116, 116.25, 135, 137, 137.25, 138, 138.25, 146.25].map((b) => rhFingerAt(desafio.steps, b))).toEqual([
      2, 2, 1, 1, 4, 1, 2, 2, 2, 3, 2, 1, 3
    ]);
  });

  it('keeps Para Elisa complete (125 bars = 375 beats in 3/8) and faithful to Kassia across all 3 tiers', () => {
    const entry = SONGBOOK_ENTRIES.find((e) => e.id === 'para-elisa');
    expect(entry).toBeDefined();

    const { facil, medio, desafio } = entry!.variants;
    expect(facil.handFocus).toBe('right');
    expect(medio.handFocus).toBe('both');
    expect(desafio.handFocus).toBe('both');

    for (const variant of [facil, medio, desafio]) {
      expect(variant.timeSignature).toEqual([3, 8]);
      expect(variant.pickupBeats).toBe(1);
      const last = variant.steps[variant.steps.length - 1];
      const totalBeats = last.beat + last.duration;
      expect(totalBeats).toBeCloseTo(375, 6); // 125 full 3/8 bars
      expect(Math.round(totalBeats) % 3).toBe(0);

      let prevBeat = -1;
      const allMidis = new Set<number>();
      for (const step of variant.steps) {
        expect(step.beat).toBeGreaterThan(prevBeat);
        prevBeat = step.beat;
        expect(step.duration).toBeGreaterThan(0);
        const stepMidis = step.notes.map((n) => n.midi);
        expect(new Set(stepMidis).size).toBe(stepMidis.length);
        const lhFingers: number[] = [];
        const rhFingers: number[] = [];
        for (const n of step.notes) {
          allMidis.add(n.midi);
          expect(n.midi).toBeGreaterThanOrEqual(variant.keyRange[0]);
          expect(n.midi).toBeLessThanOrEqual(variant.keyRange[1]);
          expect(n.finger, `${variant.id} missing finger at beat ${step.beat}`).toBeGreaterThanOrEqual(1);
          expect(n.finger).toBeLessThanOrEqual(5);
          if (n.hand === 'left') lhFingers.push(n.finger!);
          else rhFingers.push(n.finger!);
        }
        const lhNotes = step.notes.filter((n) => n.hand === 'left');
        const rhNotes = step.notes.filter((n) => n.hand === 'right');
        for (const [handLabel, handNotes] of [
          ['left', lhNotes],
          ['right', rhNotes]
        ] as const) {
          if (handNotes.length >= 2) {
            const sortedHand = [...handNotes].sort((a, b) => a.midi - b.midi);
            expect(
              sortedHand[sortedHand.length - 1].midi - sortedHand[0].midi,
              `${variant.id} ${handLabel} chord span > 12st at beat ${step.beat}`
            ).toBeLessThanOrEqual(12);
          }
        }
        expect(new Set(lhFingers).size, `${variant.id} dup LH finger at beat ${step.beat}`).toBe(lhFingers.length);
        expect(new Set(rhFingers).size, `${variant.id} dup RH finger at beat ${step.beat}`).toBe(rhFingers.length);
      }

      // Authentic Beethoven / Kassia accidentals: D#5(75), G#4(68), Bb4(70), C#5(73), Eb5(75), F#5(78)
      expect(allMidis.has(75)).toBe(true);
      expect(allMidis.has(68)).toBe(true);
      expect(allMidis.has(70)).toBe(true);
      expect(allMidis.has(73)).toBe(true);
      expect(allMidis.has(78)).toBe(true);

      // Kassia / Henle Urtext choice: all 8 parallel bar-7 cadences use D4 (62) instead of E4 (64)
      const cadenceBars = [7, 15, 29, 43, 66, 80, 110, 124];
      for (const bar of cadenceBars) {
        const barStartBeat = 1 + (bar - 1) * 3;
        const hitStep = variant.steps.find((s) => Math.abs(s.beat - (barStartBeat + 1.5)) < 1e-4);
        expect(hitStep, `${variant.id} bar ${bar} @1.5`).toBeDefined();
        expect(hitStep!.notes.map((n) => n.midi)).toContain(62); // D4
        expect(hitStep!.notes.map((n) => n.midi)).not.toContain(64); // not E4
      }
    }

    // Fácil: 100% single-note right hand, inside Oli's 49-key piano (C4..C6), min duration >= 0.5,
    // and bar 101 -> 102 climbs smoothly into C6 without repeating C6-B5
    for (const step of facil.steps) {
      expect(step.notes).toHaveLength(1);
      expect(step.duration).toBeGreaterThanOrEqual(0.5);
      expect(step.notes[0].midi).toBeGreaterThanOrEqual(60);
      expect(step.notes[0].midi).toBeLessThanOrEqual(84);
      expect(step.notes[0].hand).toBe('right');
    }
    const facilBar101End = facil.steps.find((s) => Math.abs(s.beat - (1 + 100 * 3 + 2.5)) < 1e-4);
    const facilBar102Start = facil.steps.find((s) => Math.abs(s.beat - (1 + 101 * 3)) < 1e-4);
    expect(facilBar101End!.notes[0].midi).toBe(81); // A5
    expect(facilBar102Start!.notes[0].midi).toBe(84); // C6

    // Medio: 2 hands, max chord size 3, inside E2..E6 (40..88), zero minor-second clusters,
    // corrected bass notes (bar 50=E3, bar 53/55=C3, bar 88@2.5=G#2), smooth bar 101->102 climb
    for (const step of medio.steps) {
      expect(step.notes.length).toBeLessThanOrEqual(3);
      const sorted = [...step.notes].sort((a, b) => a.midi - b.midi);
      for (let i = 0; i < sorted.length; i++) {
        expect(sorted[i].midi).toBeGreaterThanOrEqual(40);
        expect(sorted[i].midi).toBeLessThanOrEqual(88);
        if (i > 0) {
          expect(
            sorted[i].midi - sorted[i - 1].midi,
            `medio minor-second clash at beat ${step.beat}`
          ).not.toBe(1);
        }
      }
    }
    const medioAt = (bar: number, off = 0) =>
      medio.steps.find((s) => Math.abs(s.beat - (1 + (bar - 1) * 3 + off)) < 1e-4)!;
    for (const bar of [22, 36, 73, 117]) {
      expect(medioAt(bar, 0).notes.map((n) => n.midi)).toEqual([76]); // E5 only, no D#5 cluster
    }
    expect(medioAt(50, 0).notes.map((n) => n.midi)).toEqual([52, 76]); // E3 + E5
    expect(medioAt(53, 0).notes.map((n) => n.midi)).toEqual([48, 76]); // C3 + E5
    expect(medioAt(55, 0).notes.map((n) => n.midi)).toEqual([48, 76]); // C3 + E5
    expect(medioAt(88, 2.5).notes.map((n) => n.midi)).toEqual([44]); // G#2
    expect(medioAt(101, 2.5).notes.map((n) => n.midi)).toEqual([86]); // D6 leading to E6
    expect(medioAt(102, 0).notes.map((n) => n.midi)).toEqual([45, 88]); // A2 + E6

    // Dry bars must explicitly set pedal: false (NOT undefined) so LessonPlayer's autoPedal stays OFF
    const dryBars = [47, 50, 52, 53, 54, 55, 56, 83, 86, 87, 88, 91, 92, 94, 95, 102, 103];
    for (const variant of [medio, desafio]) {
      for (const bar of dryBars) {
        const barStart = 1 + (bar - 1) * 3;
        const downbeat = variant.steps.find((s) => Math.abs(s.beat - barStart) < 1e-4);
        expect(downbeat?.pedal, `${variant.id} bar ${bar} downbeat pedal`).toBe(false);
      }
      const chromSteps = variant.steps.filter((s) => s.beat >= 1 + 101 * 3 && s.beat < 1 + 103 * 3);
      expect(chromSteps.every((s) => s.pedal === false), `${variant.id} chromatic pedal`).toBe(true);
    }

    // Difícil: bpm 100 (~3:45 matching Kassia's 3:46 and keeping 32nd notes >= 0.14s in Demo),
    // exact 88-key Urtext A1(33)..E7(100), both grace-note flourishes, dynamic arc pp..ff,
    // final chord A1+A2+A4
    expect(desafio.bpm).toBe(100);
    expect((0.25 / (desafio.bpm / 60)) * 0.94).toBeGreaterThanOrEqual(0.14);
    const hardMidis = new Set(desafio.steps.flatMap((s) => s.notes.map((n) => n.midi)));
    expect(hardMidis.has(33)).toBe(true); // A1
    expect(hardMidis.has(100)).toBe(true); // E7
    expect(desafio.steps.filter((s) => s.duration === 0.125).length).toBe(3); // F4, A4 grace + Bb4 appoggiatura
    const hardVels = desafio.steps.map((s) => s.velocity ?? 0.6);
    expect(Math.min(...hardVels)).toBeLessThan(0.5);
    expect(Math.max(...hardVels)).toBeGreaterThanOrEqual(0.95);
    const finalMidis = desafio.steps[desafio.steps.length - 1].notes.map((n) => n.midi);
    expect(finalMidis).toEqual([33, 45, 69]); // A1 + A2 + A4

    // Explicit LH/RH cross-hand splits on bars 44, 47, 52–56, 99–102 (no >12st per-hand chords)
    const hardAt = (bar: number, off = 0) =>
      desafio.steps.find((s) => Math.abs(s.beat - (1 + (bar - 1) * 3 + off)) < 1e-4)!;
    const handsOf = (s: (typeof desafio.steps)[number]) => ({
      lh: s.notes.filter((n) => n.hand === 'left').map((n) => n.midi),
      rh: s.notes.filter((n) => n.hand === 'right').map((n) => n.midi)
    });
    expect(handsOf(hardAt(44, 1.5))).toEqual({ lh: [58, 60], rh: [64, 72] }); // Bb3,C4 | E4,C5
    expect(handsOf(hardAt(44, 2.0))).toEqual({ lh: [57, 60], rh: [65, 72] }); // A3,C4 | F4,C5
    expect(handsOf(hardAt(44, 2.5))).toEqual({ lh: [55, 58, 60], rh: [64, 67, 72] }); // G3,Bb3,C4 | E4,G4,C5
    expect([hardAt(44, 2.75).notes[0].finger, hardAt(44, 2.875).notes[0].finger]).toEqual([1, 2]); // F4(1)->A4(2) grace
    expect(handsOf(hardAt(47, 1.0))).toEqual({ lh: [53, 55, 58], rh: [77] }); // F3,G3,Bb3 | F5
    expect(handsOf(hardAt(47, 2.0))).toEqual({ lh: [53, 55, 58], rh: [74] }); // F3,G3,Bb3 | D5
    expect(handsOf(hardAt(53, 0))).toEqual({ lh: [60, 64, 67], rh: [76] }); // C4,E4,G4 | E5
    expect(handsOf(hardAt(53, 1))).toEqual({ lh: [53, 57], rh: [81] }); // F3,A3 | A5
    expect(handsOf(hardAt(53, 2))).toEqual({ lh: [55, 59], rh: [74] }); // G3,B3 | D5
    expect(handsOf(hardAt(54, 0))).toEqual({ lh: [60], rh: [72] }); // C4 | C5 (single C4 per Breitkopf/Mutopia #931)
    expect(handsOf(hardAt(56, 0))).toEqual({ lh: [56, 59], rh: [76] }); // G#3,B3 | E5
    expect(handsOf(hardAt(101, 2))).toEqual({ lh: [57, 60, 64], rh: [98] }); // A3,C4,E4 | D7
    expect(handsOf(hardAt(102, 0))).toEqual({ lh: [57, 60, 64], rh: [94] }); // A3,C4,E4 | Bb6

    // Intermedio also splits C4/F4/A3 LH notes on bars 52, 54, 100
    expect(handsOf(medioAt(52, 0))).toEqual({ lh: [60], rh: [72] });
    expect(handsOf(medioAt(52, 1.5))).toEqual({ lh: [65], rh: [71] });
    expect(handsOf(medioAt(54, 0))).toEqual({ lh: [60], rh: [72] });
    expect(handsOf(medioAt(100, 0))).toEqual({ lh: [57], rh: [69] });

    // LH arpeggio single notes in Tema A, Episodio B, and F-major section sit on bass staff
    for (const atFn of [medioAt, hardAt]) {
      expect(handsOf(atFn(2, 1.0))).toEqual({ lh: [57], rh: [] }); // Tema A A3
      expect(handsOf(atFn(17, 1.0))).toEqual({ lh: [60], rh: [] }); // Episodio B C4
      expect(handsOf(atFn(18, 1.0))).toEqual({ lh: [59], rh: [] }); // Episodio B B3
      expect(handsOf(atFn(20, 1.0))).toEqual({ lh: [64], rh: [] }); // Episodio B E4 (LH)
      expect(handsOf(atFn(20, 1.5))).toEqual({ lh: [], rh: [64] }); // Episodio B E4 (RH)
      expect(handsOf(atFn(45, 0.5))).toEqual({ lh: [57], rh: [] }); // F major A3
      expect(handsOf(atFn(45, 1.0))).toEqual({ lh: [60], rh: [] }); // F major C4
      expect(handsOf(atFn(49, 1.0))).toEqual({ lh: [60], rh: [] }); // F major C4
      expect(handsOf(atFn(50, 1.0))).toEqual({ lh: [60], rh: [] }); // Bar 50 C4
    }

    // Ergonomic fingering regressions across Fácil, Intermedio, and Difícil
    const facilAt = (bar: number, off = 0) =>
      facil.steps.find((s) => Math.abs(s.beat - (1 + (bar - 1) * 3 + off)) < 1e-4)!;
    expect([3, 11, 25, 39, 62, 76, 106, 120].every((b) => hardAt(b, 2.0).notes[0].finger === 2 && hardAt(b, 2.5).notes[0].finger === 3)).toBe(true);
    expect([4, 12, 26, 40, 63, 77, 107, 121].every((b) => hardAt(b, 0).notes.find((n) => n.hand === 'right')?.finger === 4)).toBe(true);
    expect(hardAt(18, 2.0).notes[0].finger).toBe(5);
    expect(hardAt(20, 0).notes.find((n) => n.hand === 'right')?.finger).toBe(2);
    expect([hardAt(48, 2.75).notes[0].finger, hardAt(49, 0).notes.find((n) => n.hand === 'right')?.finger]).toEqual([3, 1]);
    expect([hardAt(51, 2.75).notes[0].finger, hardAt(52, 0).notes.find((n) => n.hand === 'right')?.finger]).toEqual([1, 2]);
    expect([53, 55].every((b) =>
      [1.25, 1.5, 1.75, 2.0].map((o) => hardAt(b, o).notes.find((n) => n.hand === 'right')?.finger).join(',') === '2,1,3,2'
    )).toBe(true);
    expect([0, 0.5, 1, 1.5, 2, 2.5].map((o) => medioAt(47, o).notes.find((n) => n.hand === 'right')?.finger)).toEqual([5, 4, 3, 2, 1, 4]);
    expect([0, 0.5, 1, 1.5, 2, 2.5].map((o) => facilAt(103, o)?.notes[0].finger).filter(Boolean)).toEqual([1, 3, 1, 3, 2]);
  });
});
