import { describe, expect, it } from 'vitest';
import {
  MIC_CHORD_WINDOW_MS,
  MIC_CHORD_WINDOW_RHYTHM_MS,
  MAX_PLAYBACK_SPEED,
  MIN_PLAYBACK_SPEED,
  OCTAVE_LENIENT_GHOST_GUARD_MS,
  PARTIAL_CHORD_WRONG_GRACE_MS,
  PLAYBACK_SPEED_PRESETS,
  POST_ADVANCE_WRONG_GRACE_MS,
  SUSTAINED_RELEASE_GRACE_MS,
  TriggeredNotePacket,
  beatToAudioTime,
  clampPlaybackClockJump,
  clampPlaybackSpeed,
  computeAnchoredBeat,
  computeDemoLeadInBeat,
  computeInitialLastScheduledMetBeat,
  computeLessonDurationSec,
  computeLessonProgressPct,
  computeVisualWrongMidis,
  computePedalBarDurSec,
  extractUnprocessedTriggers,
  filterOctaveLenientHarmonicGhosts,
  findFirstStepIndexAtOrAfter,
  findHeldWrongMidi,
  getEffectiveBpmAtBeat,
  getNextSustainedExpiryDelayMs,
  getVisibleSustainedMidis,
  groupLessonTriggers,
  groupTriggerEvents,
  isHarmonicAliasOfMidi,
  isWithinRhythmHitWindow,
  matchChordNotes,
  pickCoachingTargetMidi,
  reanchorPlaybackSpeed,
  recordSustainedHits,
  reconcileSustainedHits,
  retainChordHits,
  shouldSuppressWrongMicTrigger
} from './lessonNoteLogic';
import {
  advanceMicCalibrationChecks,
  shouldShowAlignMiddleC
} from './MicCalibrationModal';

describe('lessonNoteLogic: trigger queue & React 18 batching safety', () => {
  it('recovers and groups simultaneous MIDI chord triggers into one atomic batch without dropping notes', () => {
    const packet: TriggeredNotePacket = {
      midi: 67,
      midis: [67],
      source: 'midi',
      seq: 12,
      timestampMs: 1002,
      events: [
        { midi: 60, midis: [60], source: 'midi', seq: 10, timestampMs: 1000 },
        { midi: 64, midis: [64], source: 'midi', seq: 11, timestampMs: 1001 },
        { midi: 67, midis: [67], source: 'midi', seq: 12, timestampMs: 1002 }
      ]
    };

    const unseen = extractUnprocessedTriggers(packet, 9);
    expect(unseen).toHaveLength(3);

    const groups = groupTriggerEvents(unseen);
    expect(groups).toHaveLength(1);
    expect(groups[0]).toEqual({
      midis: [60, 64, 67],
      source: 'midi',
      maxSeq: 12,
      timestampMs: 1000
    });
  });

  it('keeps distinct spaced repeat strikes in separate sequential groups across a stalled frame', () => {
    const packet: TriggeredNotePacket = {
      midi: 60,
      midis: [60],
      source: 'mic',
      seq: 21,
      timestampMs: 1240,
      events: [
        { midi: 60, midis: [60], source: 'mic', seq: 20, timestampMs: 1000 },
        { midi: 60, midis: [60], source: 'mic', seq: 21, timestampMs: 1240 }
      ]
    };

    const unseen = extractUnprocessedTriggers(packet, 19);
    const groups = groupTriggerEvents(unseen);
    expect(groups).toHaveLength(2);
    expect(groups[0].maxSeq).toBe(20);
    expect(groups[1].maxSeq).toBe(21);
  });

  it('ignores stale packets already processed by seq', () => {
    const packet: TriggeredNotePacket = {
      midi: 60,
      midis: [60],
      source: 'mic',
      seq: 5,
      timestampMs: 500
    };
    expect(extractUnprocessedTriggers(packet, 5)).toEqual([]);
    expect(extractUnprocessedTriggers(packet, 8)).toEqual([]);
    expect(extractUnprocessedTriggers(null, -1)).toEqual([]);
  });
});

describe('lessonNoteLogic: microphone chords and step boundaries', () => {
  const firstStrike = {
    targetMidis: [60, 64],
    playedMidis: [60],
    previous: [],
    activeMidis: [60],
    octaveLenient: false,
    source: 'mic' as const,
    capturedAtMs: 1000
  };

  it('accepts both keys in one frame, or on different frames despite a short dropout', () => {
    expect(matchChordNotes({ ...firstStrike, playedMidis: [64, 60] }).complete).toBe(true);
    const first = matchChordNotes(firstStrike);
    expect(first.complete).toBe(false);
    const second = matchChordNotes({
      ...firstStrike,
      previous: first.hits,
      playedMidis: [64],
      activeMidis: [64],
      capturedAtMs: 1110
    });
    expect(second.complete).toBe(true);
    expect(second.currentHits.map((hit) => hit.playedMidi)).toEqual([64]);
  });

  it('keeps a held key only if it was struck on this step, and drops a released partial', () => {
    const first = matchChordNotes(firstStrike);
    const later = {
      ...firstStrike,
      playedMidis: [64],
      activeMidis: [60, 64],
      capturedAtMs: 1800
    };
    expect(matchChordNotes(later).complete).toBe(false);
    expect(matchChordNotes({ ...later, previous: first.hits }).complete).toBe(true);
    expect(matchChordNotes({ ...later, previous: first.hits, activeMidis: [64] }).complete).toBe(false);
    expect(retainChordHits(first.hits, [], 1800)).toEqual([]);
  });

  it('does not score a stale key or refresh it when the player plays a different chord member', () => {
    const chord = { ...firstStrike, targetMidis: [60, 64, 67] };
    const first = matchChordNotes(chord);
    const second = matchChordNotes({
      ...chord,
      previous: first.hits,
      playedMidis: [64],
      activeMidis: [64],
      capturedAtMs: 1000 + Math.round(MIC_CHORD_WINDOW_MS * 0.6)
    });
    const third = matchChordNotes({
      ...chord,
      previous: second.hits,
      playedMidis: [67],
      activeMidis: [67],
      capturedAtMs: 1000 + MIC_CHORD_WINDOW_MS + 90
    });
    expect(third.complete).toBe(false);
    expect(third.hits.map((hit) => hit.playedMidi)).toEqual([64, 67]);
  });

  it('survives staggered 2-hand strikes and 3-note triads up to 550ms in Wait Mode without ping-pong dropping Key 1', () => {
    expect(MIC_CHORD_WINDOW_MS).toBeGreaterThanOrEqual(500);
    expect(MIC_CHORD_WINDOW_RHYTHM_MS).toBeLessThan(MIC_CHORD_WINDOW_MS);

    // 2-hand bass + melody landing 420ms apart even when Key 2 hammer masks bass Key 1 for a frame
    const bassHit = matchChordNotes({
      ...firstStrike,
      targetMidis: [48, 64],
      playedMidis: [48],
      activeMidis: [48],
      capturedAtMs: 2000
    });
    expect(bassHit.complete).toBe(false);

    const trebleHit = matchChordNotes({
      ...firstStrike,
      targetMidis: [48, 64],
      previous: bassHit.hits,
      playedMidis: [64],
      activeMidis: [64], // bass momentarily masked on attack frame
      capturedAtMs: 2420
    });
    expect(trebleHit.complete).toBe(true);
    expect(trebleHit.hits.map((h) => h.targetMidi).sort((a, b) => a - b)).toEqual([48, 64]);

    // 3-note triad rolled across 380ms (0ms -> 190ms -> 380ms) completes cleanly
    const c = matchChordNotes({ ...firstStrike, targetMidis: [60, 64, 67], playedMidis: [60], activeMidis: [60], capturedAtMs: 3000 });
    const e = matchChordNotes({ ...firstStrike, targetMidis: [60, 64, 67], previous: c.hits, playedMidis: [64], activeMidis: [64], capturedAtMs: 3190 });
    const g = matchChordNotes({ ...firstStrike, targetMidis: [60, 64, 67], previous: e.hits, playedMidis: [67], activeMidis: [67], capturedAtMs: 3380 });
    expect(g.complete).toBe(true);

    // Sustained-with-grace activeMidis preserves Key 1 even past 550ms when Key 1 was held until 20ms before Key 2
    let sustained = recordSustainedHits([], [{ playedMidi: 48, targetMidi: 48 }], [48], 4000);
    sustained = reconcileSustainedHits(sustained, [48], 4680);
    sustained = reconcileSustainedHits(sustained, [], 4700); // 1-frame masking dip during Key 2 attack
    const visibleSustained = getVisibleSustainedMidis(sustained, 4700);
    const lateSecond = matchChordNotes({
      ...firstStrike,
      targetMidis: [48, 64],
      previous: [{ targetMidi: 48, playedMidi: 48, micAtMs: 4000 }],
      playedMidis: [64],
      activeMidis: Array.from(new Set([64, ...visibleSustained])),
      capturedAtMs: 4700
    });
    expect(lateSecond.complete).toBe(true);
  });

  it('completes consecutive chord steps sharing an anchor key once fresh targets fire, while blocking held-repeat auto-advances', () => {
    // Danse Macabre pattern: Step N-1 = [41, 68] -> Step N = [41, 72] (shared bass F2=41, fresh C5=72)
    const sharedAdvance = matchChordNotes({
      ...firstStrike,
      targetMidis: [41, 72],
      playedMidis: [72],
      previous: [],
      activeMidis: [41, 72],
      previousStepMidis: [41, 68],
      heldAnchorMidis: [41],
      capturedAtMs: 2000
    });
    expect(sharedAdvance.complete).toBe(true);
    expect(sharedAdvance.hits.map((h) => h.targetMidi).sort((a, b) => a - b)).toEqual([41, 72]);

    // If bass anchor 41 was already released (not in heldAnchorMidis), fresh 72 alone must NOT complete
    const releasedAnchor = matchChordNotes({
      ...firstStrike,
      targetMidis: [41, 72],
      playedMidis: [72],
      previous: [],
      activeMidis: [72],
      previousStepMidis: [41, 68],
      heldAnchorMidis: [],
      capturedAtMs: 2000
    });
    expect(releasedAnchor.complete).toBe(false);

    // 3-note chord change [60, 64, 67] -> [60, 65, 69]: requires BOTH fresh 65 and 69 before using held 60
    const halfTriad = matchChordNotes({
      ...firstStrike,
      targetMidis: [60, 65, 69],
      playedMidis: [65],
      previous: [],
      activeMidis: [60, 65],
      previousStepMidis: [60, 64, 67],
      heldAnchorMidis: [60],
      capturedAtMs: 3000
    });
    expect(halfTriad.complete).toBe(false);
    expect(halfTriad.hits.map((h) => h.targetMidi)).toEqual([65]);

    const fullTriad = matchChordNotes({
      ...firstStrike,
      targetMidis: [60, 65, 69],
      playedMidis: [69],
      previous: halfTriad.hits,
      activeMidis: [60, 65, 69],
      previousStepMidis: [60, 64, 67],
      heldAnchorMidis: [60],
      capturedAtMs: 3120
    });
    expect(fullTriad.complete).toBe(true);
    expect(fullTriad.hits.map((h) => h.targetMidi).sort((a, b) => a - b)).toEqual([60, 65, 69]);

    // CRITICAL HELD-REPEAT GUARD: Identical chord [38, 62] -> [38, 62] has NO freshOnlyTargets,
    // so holding [38, 62] or re-triggering only 62 must NEVER complete without fresh strikes on BOTH keys!
    const identicalRepeat = matchChordNotes({
      ...firstStrike,
      targetMidis: [38, 62],
      playedMidis: [62],
      previous: [],
      activeMidis: [38, 62],
      previousStepMidis: [38, 62],
      heldAnchorMidis: [38, 62],
      capturedAtMs: 4000
    });
    expect(identicalRepeat.complete).toBe(false);
    expect(identicalRepeat.hits.map((h) => h.targetMidi)).toEqual([62]);

    // CRITICAL INPUT-SOURCE GUARD: Touch, keyboard, and USB MIDI must NEVER use shared-anchor
    // completion — tapping [48, 64] on Step 1 then only 67 on Step 2 [48, 67] must still require 48!
    for (const nonMicSource of ['touch', 'keyboard', 'midi'] as const) {
      const nonMic = matchChordNotes({
        ...firstStrike,
        source: nonMicSource,
        targetMidis: [48, 67],
        playedMidis: [67],
        previous: [],
        activeMidis: [],
        previousStepMidis: [48, 64],
        heldAnchorMidis: [48],
        capturedAtMs: 2100
      });
      expect(nonMic.complete).toBe(false);
      expect(nonMic.hits.map((h) => h.targetMidi)).toEqual([67]);
    }
  });

  it('offers "Alinear como Do4" on -5..-12 st transposed keyboards before Do4 passes without checking off Bass early', () => {
    const initial = { testedMiddleC: false, testedPair: false, testedBass: false };

    // Keyboard transposed -12 st: pressing physical Do4 plays C3(48) during Step 1
    const afterShiftedC4 = advanceMicCalibrationChecks(initial, [48], false);
    expect(afterShiftedC4).toEqual({ testedMiddleC: false, testedPair: false, testedBass: false });
    expect(shouldShowAlignMiddleC(afterShiftedC4, { midi: 48, activeMidis: [48] })).toBe(true);

    // Same for -5 st (G3 = 55)
    const afterShiftedG3 = advanceMicCalibrationChecks(initial, [55], false);
    expect(afterShiftedG3.testedBass).toBe(false);
    expect(shouldShowAlignMiddleC(afterShiftedG3, { midi: 55, activeMidis: [55] })).toBe(true);

    // Once Do4 passes, Do4+Mi4 (even with transient 3rd overtone C5=72) and then Bass Do3(48) complete cleanly
    const afterDo4 = advanceMicCalibrationChecks(initial, [60], false);
    expect(afterDo4.testedMiddleC).toBe(true);
    expect(shouldShowAlignMiddleC(afterDo4, { midi: 48, activeMidis: [48] })).toBe(false);

    const afterPair = advanceMicCalibrationChecks(afterDo4, [60, 64, 72], false);
    expect(afterPair.testedPair).toBe(true);
    expect(afterPair.testedBass).toBe(false);

    const afterBass = advanceMicCalibrationChecks(afterPair, [48], false);
    expect(afterBass).toEqual({ testedMiddleC: true, testedPair: true, testedBass: true });
  });

  it('picks remaining unsatisfied chord target for directional coaching instead of already-hit bass note', () => {
    // Already hit Do3(48) on [48, 64], played wrong Fa4(65) -> must coach Mi4(64), NOT Do3(48)!
    expect(
      pickCoachingTargetMidi(65, [48, 64], [{ targetMidi: 48, playedMidi: 48, micAtMs: 1000 }])
    ).toBe(64);
    // Single note target still returns the single target
    expect(pickCoachingTargetMidi(65, [60], [])).toBe(60);
    // Multiple remaining targets picks nearest unsatisfied target
    expect(
      pickCoachingTargetMidi(66, [48, 64, 67], [{ targetMidi: 48, playedMidi: 48, micAtMs: 1000 }])
    ).toBe(67);
  });

  it('requires two distinct microphone pitches for an octave even with octave tolerance enabled', () => {
    const octave = { ...firstStrike, targetMidis: [72, 60], octaveLenient: true };
    const first = matchChordNotes(octave);
    expect(first.hits.map((hit) => hit.targetMidi)).toEqual([60]);
    expect(first.complete).toBe(false);
    expect(matchChordNotes({ ...octave, previous: first.hits, capturedAtMs: 1110 }).complete).toBe(false);
    expect(matchChordNotes({ ...octave, playedMidis: [60, 72] }).complete).toBe(true);
    expect(matchChordNotes({ ...octave, playedMidis: [48], targetMidis: [60] }).complete).toBe(true);
  });

  it('uses capture time to avoid advancing twice when the same attack arrives across renders', () => {
    const first = { midi: 60, midis: [60], source: 'mic' as const, seq: 1, timestampMs: 1000 };
    const tail = { ...first, midi: 64, midis: [64], seq: 2, timestampMs: 1070 };
    const next = { ...first, midi: 67, midis: [67], seq: 3, timestampMs: 1095 };
    expect(groupLessonTriggers([first], 0)).toHaveLength(1);
    expect(groupLessonTriggers([tail], first.timestampMs)).toEqual([]);
    // Although only 25ms apart, a queued new attack must not be grouped with the tail.
    expect(groupLessonTriggers([tail, next], first.timestampMs).map((g) => g.midis)).toEqual([[67]]);
    expect(groupLessonTriggers([{ ...tail, source: 'midi' }], first.timestampMs)).toHaveLength(1);
  });

  it.each(['touch', 'midi', 'keyboard'] as const)('keeps untimed %s chord entry', (source) => {
    const first = matchChordNotes({ ...firstStrike, source });
    const second = matchChordNotes({
      ...firstStrike, source, previous: first.hits, playedMidis: [64], activeMidis: [], capturedAtMs: 4500
    });
    expect(second.complete).toBe(true);
  });
});

describe('lessonNoteLogic: sustained-hit hysteresis & held-bass preservation', () => {
  it('survives 1-frame and brief activeMidis dropouts without wiping sustained-hit protection', () => {
    // Hit C4 at t=1000ms
    let entries = recordSustainedHits([], [{ playedMidi: 60, targetMidi: 60 }], [60], 1000);
    expect(getVisibleSustainedMidis(entries, 1000)).toEqual([60]);

    // 1-frame flicker (17ms) to empty activeMidis at t=1400ms
    entries = reconcileSustainedHits(entries, [60], 1383);
    entries = reconcileSustainedHits(entries, [], 1400);
    expect(getVisibleSustainedMidis(entries, 1400)).toEqual([60]);
    expect(getNextSustainedExpiryDelayMs(entries, [], 1400)).toBeGreaterThan(250);

    // Still protected 220ms into dropout (within 320ms release grace)
    entries = reconcileSustainedHits(entries, [], 1600);
    expect(getVisibleSustainedMidis(entries, 1600)).toEqual([60]);

    // C4 returns to activeMidis at t=1620ms -> timer refreshes and stays protected
    entries = reconcileSustainedHits(entries, [60], 1620);
    expect(getVisibleSustainedMidis(entries, 1620)).toEqual([60]);
    expect(getNextSustainedExpiryDelayMs(entries, [60], 1620)).toBeNull();

    // Genuine release: absent past SUSTAINED_RELEASE_GRACE_MS -> clears visibly
    const afterLift = 1620 + SUSTAINED_RELEASE_GRACE_MS + 10;
    entries = reconcileSustainedHits(entries, [], afterLift);
    expect(getVisibleSustainedMidis(entries, afterLift)).toEqual([]);
  });

  it('preserves a held left-hand bass note when right-hand melody steps advance', () => {
    // Beat 0: LH C3(48) + RH E4(64)
    let entries = recordSustainedHits(
      [],
      [
        { playedMidi: 48, targetMidi: 48 },
        { playedMidi: 64, targetMidi: 64 }
      ],
      [48, 64],
      1000
    );

    // Beat 1: RH lifts E4 and strikes G4(67) while LH still holds C3(48)
    entries = recordSustainedHits(
      entries,
      [{ playedMidi: 67, targetMidi: 67 }],
      [48, 67],
      1500
    );

    const visible = getVisibleSustainedMidis(entries, 1500);
    expect(visible).toContain(48); // Held LH bass C3 MUST stay protected!
    expect(visible).toContain(67);
  });
});

describe('lessonNoteLogic: visual wrong-key & overtone red-flash suppression', () => {
  it('never marks a sustained correct key or its +12/-12/+19/+24 overtones coral red', () => {
    // Step 0 was C4(60) (now sustained); Step 1 target is D4(62).
    // Live activeMidis includes held C4(60) plus transient overtones C5(72), G5(79), C3(48), C6(84).
    const wrongSet = computeVisualWrongMidis({
      targetMidis: [62],
      heardMidis: [60, 72, 79, 48, 84],
      hitMidis: [],
      sustainedHitMidis: [60],
      octaveLenient: false
    });
    expect(wrongSet.size).toBe(0);

    const heldWrong = findHeldWrongMidi({
      targetMidis: [62],
      heardMidis: [60, 72, 79],
      hitMidis: [],
      sustainedHitMidis: [60],
      octaveLenient: false,
      lastStepAdvanceMs: 1000,
      nowMs: 1500
    });
    expect(heldWrong).toBeNull();
  });

  it('still highlights genuinely wrong keys coral red and respects octaveLenient on targets', () => {
    // Holding C4(60) and pressing wrong key E4(64) when target is D4(62)
    const wrongSet = computeVisualWrongMidis({
      targetMidis: [62],
      heardMidis: [60, 64],
      hitMidis: [],
      sustainedHitMidis: [60],
      octaveLenient: false
    });
    expect(Array.from(wrongSet)).toEqual([64]);

    // When octaveLenient is ON, playing C3(48) for target C4(60) must NOT shade red
    const lenientWrong = computeVisualWrongMidis({
      targetMidis: [60],
      heardMidis: [48],
      hitMidis: [],
      sustainedHitMidis: [],
      octaveLenient: true
    });
    expect(lenientWrong.size).toBe(0);

    // When octaveLenient is OFF and C4 has NOT been hit yet, playing C5(72) DOES shade red for coaching
    const strictOctaveWrong = computeVisualWrongMidis({
      targetMidis: [60],
      heardMidis: [72],
      hitMidis: [],
      sustainedHitMidis: [],
      octaveLenient: false
    });
    expect(Array.from(strictOctaveWrong)).toEqual([72]);
  });

  it('suppresses live held wrong ghost during POST_ADVANCE_WRONG_GRACE_MS', () => {
    expect(
      findHeldWrongMidi({
        targetMidis: [62],
        heardMidis: [64],
        hitMidis: [],
        sustainedHitMidis: [],
        octaveLenient: false,
        lastStepAdvanceMs: 1000,
        nowMs: 1000 + POST_ADVANCE_WRONG_GRACE_MS - 20
      })
    ).toBeNull();
  });
});

describe('lessonNoteLogic: octaveLenient held-key harmonic ghost guard vs genuine repeats', () => {
  it('blocks +12, -12, +19, and +24 overtone ghosts from advancing steps under octaveLenient while C4 is held', () => {
    const entries = recordSustainedHits([], [{ playedMidi: 60, targetMidi: 60 }], [60], 1000);

    // Next step is C4 -> C5(72), C3(48), C6(84) overtone ghosts MUST be blocked
    for (const ghost of [72, 48, 84]) {
      const filtered = filterOctaveLenientHarmonicGhosts({
        playedMidis: [ghost],
        targetMidis: [60],
        sustainedEntries: entries,
        activeMidis: [60],
        octaveLenient: true,
        source: 'mic',
        nowMs: 1300
      });
      expect(filtered).toEqual([]);
    }

    // Next step is G4(67) (e.g. Twinkle Twinkle C4 -> G4): 3rd harmonic G5(79) MUST be blocked!
    const filteredTwelfth = filterOctaveLenientHarmonicGhosts({
      playedMidis: [79],
      targetMidis: [67],
      sustainedEntries: entries,
      activeMidis: [60],
      octaveLenient: true,
      source: 'mic',
      nowMs: 1400
    });
    expect(filteredTwelfth).toEqual([]);

    // Even if C4 briefly dropped out of activeMidis within OCTAVE_LENIENT_GHOST_GUARD_MS, still blocked
    const filteredAfterDip = filterOctaveLenientHarmonicGhosts({
      playedMidis: [72],
      targetMidis: [60],
      sustainedEntries: entries,
      activeMidis: [],
      octaveLenient: true,
      source: 'mic',
      nowMs: 1000 + OCTAVE_LENIENT_GHOST_GUARD_MS - 50
    });
    expect(filteredAfterDip).toEqual([]);
  });

  it('blocks C4(60) 2nd-harmonic ghost when user played transposed C3(48) for target C4(60) under octaveLenient', () => {
    const entries = recordSustainedHits([], [{ playedMidi: 48, targetMidi: 60 }], [48], 1000);
    const filtered = filterOctaveLenientHarmonicGhosts({
      playedMidis: [60],
      targetMidis: [60],
      sustainedEntries: entries,
      activeMidis: [48],
      octaveLenient: true,
      source: 'mic',
      nowMs: 1250
    });
    expect(filtered).toEqual([]);
  });

  it('allows genuine repeated strikes of the same key (C4->C4 and transposed C3->C3) and intentional octave/twelfth jumps', () => {
    // Same-key repeat C4 -> C4
    const entriesC4 = recordSustainedHits([], [{ playedMidi: 60, targetMidi: 60 }], [60], 1000);
    expect(
      filterOctaveLenientHarmonicGhosts({
        playedMidis: [60],
        targetMidis: [60],
        sustainedEntries: entriesC4,
        activeMidis: [60],
        octaveLenient: true,
        source: 'mic',
        nowMs: 1220
      })
    ).toEqual([60]);

    // Transposed same-key repeat C3(48) -> C3(48) for target C4 -> C4
    const entriesC3Transposed = recordSustainedHits(
      [],
      [{ playedMidi: 48, targetMidi: 60 }],
      [48],
      1000
    );
    expect(
      filterOctaveLenientHarmonicGhosts({
        playedMidis: [48],
        targetMidis: [60],
        sustainedEntries: entriesC3Transposed,
        activeMidis: [48],
        octaveLenient: true,
        source: 'mic',
        nowMs: 1220
      })
    ).toEqual([48]);

    // Intentional octave jump in song: Step 0 target C3(48) -> Step 1 target C4(60)
    const entriesExactC3 = recordSustainedHits([], [{ playedMidi: 48, targetMidi: 48 }], [48], 1000);
    expect(
      filterOctaveLenientHarmonicGhosts({
        playedMidis: [60],
        targetMidis: [60],
        sustainedEntries: entriesExactC3,
        activeMidis: [48, 60],
        octaveLenient: true,
        source: 'mic',
        nowMs: 1250
      })
    ).toEqual([60]);

    // Intentional twelfth jump in song: Step 0 target C3(48) -> Step 1 target G4(67)
    expect(
      filterOctaveLenientHarmonicGhosts({
        playedMidis: [67],
        targetMidis: [67],
        sustainedEntries: entriesExactC3,
        activeMidis: [48, 67],
        octaveLenient: true,
        source: 'mic',
        nowMs: 1250
      })
    ).toEqual([67]);
  });

  it('never blocks Key 2 of an octave, 2-octave, twelfth, or 17th chord after a partial hit under octaveLenient', () => {
    // Case B regression: Danse Macabre [38, 62] (D2+D4); bass D2 heard/played as D3(50) first -> D4(62) is +12!
    const partialD3 = [{ targetMidi: 38, playedMidi: 50, micAtMs: 1000 }];
    const sustainedD3 = recordSustainedHits([], [{ playedMidi: 50, targetMidi: 38 }], [50], 1000);
    expect(
      filterOctaveLenientHarmonicGhosts({
        playedMidis: [62],
        targetMidis: [38, 62],
        sustainedEntries: sustainedD3,
        activeMidis: [50, 62],
        octaveLenient: true,
        source: 'mic',
        nowMs: 1080,
        partialHits: partialD3
      })
    ).toEqual([62]);

    // Case A regression: Target [48, 60] (C3+C4); player plays shifted octave [60, 72] staggered -> 72 (+12) must pass!
    const partialC4 = [{ targetMidi: 60, playedMidi: 60, micAtMs: 2000 }];
    const sustainedC4 = recordSustainedHits([], [{ playedMidi: 60, targetMidi: 60 }], [60], 2000);
    expect(
      filterOctaveLenientHarmonicGhosts({
        playedMidis: [72],
        targetMidis: [48, 60],
        sustainedEntries: sustainedC4,
        activeMidis: [60, 72],
        octaveLenient: true,
        source: 'mic',
        nowMs: 2090,
        partialHits: partialC4
      })
    ).toEqual([72]);

    // Twelfth & 17th chords: [48, 67] (transposed bass 36 -> +19/+31) and [48, 64] (transposed bass 36 -> +28)
    const partialC2 = [{ targetMidi: 48, playedMidi: 36, micAtMs: 3000 }];
    const sustainedC2 = recordSustainedHits([], [{ playedMidi: 36, targetMidi: 48 }], [36], 3000);
    expect(
      filterOctaveLenientHarmonicGhosts({
        playedMidis: [64],
        targetMidis: [48, 64],
        sustainedEntries: sustainedC2,
        activeMidis: [36, 64],
        octaveLenient: true,
        source: 'mic',
        nowMs: 3110,
        partialHits: partialC2
      })
    ).toEqual([64]);
  });
});

describe('lessonNoteLogic: wrong-branch sustained suppression & rhythm beat window', () => {
  it('suppresses residual mic triggers from still-sustained keys and overtones, but coaches genuine wrong strikes after lift', () => {
    const entries = recordSustainedHits([], [{ playedMidi: 60, targetMidi: 60 }], [60], 1000);

    // Still holding C4(60) at t=1400ms on Step 1 (D4=62): residual C4 or overtone C5(72) suppressed
    expect(
      shouldSuppressWrongMicTrigger({
        playedMidis: [60],
        sustainedEntries: entries,
        activeMidis: [60],
        lastStepAdvanceMs: 1000,
        nowMs: 1400,
        source: 'mic'
      })
    ).toBe(true);
    expect(
      shouldSuppressWrongMicTrigger({
        playedMidis: [72],
        sustainedEntries: entries,
        activeMidis: [60],
        lastStepAdvanceMs: 1000,
        nowMs: 1400,
        source: 'mic'
      })
    ).toBe(true);

    // Pressing genuinely wrong key E4(64) while holding C4(60) is NOT suppressed
    expect(
      shouldSuppressWrongMicTrigger({
        playedMidis: [64],
        sustainedEntries: entries,
        activeMidis: [60, 64],
        lastStepAdvanceMs: 1000,
        nowMs: 1400,
        source: 'mic'
      })
    ).toBe(false);

    // After lifting C4 past SUSTAINED_RELEASE_GRACE_MS, re-striking C4 on D4 IS coached as wrong
    expect(
      shouldSuppressWrongMicTrigger({
        playedMidis: [60],
        sustainedEntries: entries,
        activeMidis: [],
        lastStepAdvanceMs: 1000,
        nowMs: 1000 + SUSTAINED_RELEASE_GRACE_MS + 50,
        source: 'mic'
      })
    ).toBe(false);

    // Touch taps are never suppressed by mic sustain
    expect(
      shouldSuppressWrongMicTrigger({
        playedMidis: [60],
        sustainedEntries: entries,
        activeMidis: [60],
        lastStepAdvanceMs: 1000,
        nowMs: 1050,
        source: 'touch'
      })
    ).toBe(false);

    // Brief mid-chord transient interference right after a valid partial mic hit is suppressed
    const partial = [{ targetMidi: 48, playedMidi: 48, micAtMs: 2000 }];
    expect(
      shouldSuppressWrongMicTrigger({
        playedMidis: [55],
        sustainedEntries: [],
        activeMidis: [48, 55],
        lastStepAdvanceMs: 1000,
        nowMs: 2000 + PARTIAL_CHORD_WRONG_GRACE_MS - 40,
        source: 'mic',
        partialHits: partial
      })
    ).toBe(true);

    // After partial grace expires, a genuinely wrong second key IS coached
    expect(
      shouldSuppressWrongMicTrigger({
        playedMidis: [65],
        sustainedEntries: [],
        activeMidis: [48, 65],
        lastStepAdvanceMs: 1000,
        nowMs: 2000 + PARTIAL_CHORD_WRONG_GRACE_MS + 40,
        source: 'mic',
        partialHits: partial
      })
    ).toBe(false);
  });

  it('prevents Rhythm mode from scoring future beats ahead of the playhead', () => {
    // Beat 0 hit immediately after count-in (-0.15) is valid
    expect(isWithinRhythmHitWindow(-0.15, 0)).toBe(true);
    // Holding C4 on beat 0.3 cannot prematurely score beat 2 (stepBeat = 2)
    expect(isWithinRhythmHitWindow(0.3, 2)).toBe(false);
    // Entering early hit window (2 - 0.65 = 1.35) allows scoring beat 2
    expect(isWithinRhythmHitWindow(1.36, 2)).toBe(true);
    // Fast consecutive eighth notes (beat 0 -> beat 0.5) remain playable
    expect(isWithinRhythmHitWindow(0.0, 0.5)).toBe(true);
  });

  it('accepts two-hand chords landing ~215ms apart even if the first bass note briefly drops from activeMidis', () => {
    const first = matchChordNotes({
      targetMidis: [48, 64],
      playedMidis: [48],
      previous: [],
      activeMidis: [48],
      octaveLenient: false,
      source: 'mic',
      capturedAtMs: 2000
    });
    expect(first.complete).toBe(false);

    const second = matchChordNotes({
      targetMidis: [48, 64],
      playedMidis: [64],
      previous: first.hits,
      activeMidis: [64],
      octaveLenient: false,
      source: 'mic',
      capturedAtMs: 2215
    });
    expect(second.complete).toBe(true);
    expect(second.hits.map((h) => h.targetMidi).sort((a, b) => a - b)).toEqual([48, 64]);
  });

  it('protects +28 (5th) and +34 (7th) bass harmonic aliases from coral-red wrong flashes and octaveLenient advances', () => {
    // Held C2(36) produces strong 5th harmonic near E4(64 = 36+28) and 7th harmonic near Bb4(70 = 36+34)
    const entries = recordSustainedHits([], [{ playedMidi: 36, targetMidi: 36 }], [36], 1000);

    const wrongSet = computeVisualWrongMidis({
      targetMidis: [50],
      heardMidis: [36, 64, 70],
      hitMidis: [],
      sustainedHitMidis: [36],
      octaveLenient: false
    });
    expect(wrongSet.size).toBe(0);

    expect(
      shouldSuppressWrongMicTrigger({
        playedMidis: [64, 70],
        sustainedEntries: entries,
        activeMidis: [36],
        lastStepAdvanceMs: 1000,
        nowMs: 1350,
        source: 'mic'
      })
    ).toBe(true);

    expect(
      filterOctaveLenientHarmonicGhosts({
        playedMidis: [64],
        targetMidis: [52], // E3 shares pitch class with E4(64)!
        sustainedEntries: entries,
        activeMidis: [36],
        octaveLenient: true,
        source: 'mic',
        nowMs: 1350
      })
    ).toEqual([]);
  });
});

describe('lessonNoteLogic: computePedalBarDurSec', () => {
  it('scopes sustain pedal to the next pedal change for half-bar 4/4 harmonies while keeping 3/4 and final chords full length', () => {
    const fourFourSteps = [
      { beat: 0, pedal: true, notes: [{ midi: 42 }, { midi: 81 }] },
      { beat: 0.5, notes: [{ midi: 49 }] },
      { beat: 2, pedal: true, notes: [{ midi: 38 }, { midi: 81 }] },
      { beat: 4, pedal: true, notes: [{ midi: 45 }, { midi: 81 }] }
    ];
    const bps64 = 64 / 60;
    // Beat 0 -> next pedal at beat 2 => 2 beats (1.875s), NOT full 4-beat bar (3.75s)
    expect(computePedalBarDurSec(fourFourSteps, 0, 4, bps64)).toBeCloseTo(2 / bps64, 5);
    // Final pedaled chord keeps full bar duration
    expect(computePedalBarDurSec(fourFourSteps, 3, 4, bps64)).toBeCloseTo(4 / bps64, 5);

    // Danse Macabre 3/4 full-bar auto-pedal keeps full 3-beat bar duration
    const waltzSteps = [
      { beat: 0, pedal: true, notes: [{ midi: 38 }] },
      { beat: 3, notes: [{ midi: 43 }] }, // auto-pedaled 3/4 downbeat with bass
      { beat: 6, pedal: true, notes: [{ midi: 46 }] }
    ];
    expect(computePedalBarDurSec(waltzSteps, 0, 3, 2)).toBeCloseTo(1.5, 5);
    expect(computePedalBarDurSec(waltzSteps, 1, 3, 2)).toBeCloseTo(1.5, 5);

    // Zero beatsPerSec returns 0 safely instead of Infinity/NaN
    expect(computePedalBarDurSec(fourFourSteps, 0, 4, 0)).toBe(0);

    // Multi-bar gap (e.g. River Flows in You m1 beat 2 D2 -> next pedal at m3 beat 8, 6 beats away):
    // intentionally caps at fullBarDurSec (4 beats = beat 6.0 hold, not 6 beats) to prevent multi-bar smear.
    const openingGapSteps = [
      { beat: 0, pedal: true, notes: [{ midi: 42 }, { midi: 81 }] },
      { beat: 2, pedal: true, notes: [{ midi: 38 }, { midi: 81 }] },
      { beat: 3.5, notes: [{ midi: 74 }] }, // no redundant pedal mark on D5
      { beat: 8, pedal: true, notes: [{ midi: 42 }, { midi: 81 }] }
    ];
    expect(computePedalBarDurSec(openingGapSteps, 1, 4, bps64)).toBeCloseTo(4 / bps64, 5);

    // Pickup / anacrusis alignment (e.g. Para Elisa in 3/8 with pickupBeats = 1):
    // downbeats fall on beats 1, 4, 7 — NOT 0, 3, 6
    const pickupSteps = [
      { beat: 0, notes: [{ midi: 76 }] }, // pickup E5
      { beat: 1, notes: [{ midi: 76 }] }, // bar 1
      { beat: 3, notes: [{ midi: 45 }] }, // beat 3 of bar 1 (NOT a downbeat, must NOT cut pedal early!)
      { beat: 4, notes: [{ midi: 45 }, { midi: 69 }] } // bar 2 downbeat (bass auto-pedals here!)
    ];
    expect(computePedalBarDurSec(pickupSteps, 1, 3, 2, 1)).toBeCloseTo(1.5, 5);
    expect(computePedalBarDurSec(pickupSteps, 2, 3, 2, 1)).toBeCloseTo(0.5, 5);
  });
});

describe('lessonNoteLogic: Demo playback speed, audio-clock anchor & O(log N) cursor', () => {
  it('supports 30%–200% playback speed range with 5% rounding and balanced slow-to-fast presets', () => {
    expect(MIN_PLAYBACK_SPEED).toBe(0.3);
    expect(MAX_PLAYBACK_SPEED).toBe(2.0);
    expect(clampPlaybackSpeed(0.1)).toBe(0.3);
    expect(clampPlaybackSpeed(2.5)).toBe(2.0);
    expect(clampPlaybackSpeed(1.23)).toBe(1.25);
    expect(clampPlaybackSpeed(1.52)).toBe(1.5);
    expect(PLAYBACK_SPEED_PRESETS.some((p) => p.value === 1.0)).toBe(true);
    expect(PLAYBACK_SPEED_PRESETS.some((p) => p.value >= 1.5)).toBe(true);
    expect(PLAYBACK_SPEED_PRESETS.every((p) => p.value >= MIN_PLAYBACK_SPEED && p.value <= MAX_PLAYBACK_SPEED)).toBe(
      true
    );
  });

  it('re-anchors live tempo changes without any beat jump and maps beats to exact AudioContext timestamps', () => {
    const start = { anchorSec: 10.0, anchorBeat: 0, beatsPerSec: 2.0 }; // 120 BPM @ 1.0x
    expect(computeAnchoredBeat(start, 11.5)).toBeCloseTo(3.0, 6);
    expect(beatToAudioTime(start, 3.0)).toBeCloseTo(11.5, 6);

    // Live speed boost to 1.5x (3.0 beats/sec) at t = 11.5s -> beat stays exactly 3.0, then accelerates
    const boosted = reanchorPlaybackSpeed(start, 11.5, 3.0);
    expect(boosted.anchorBeat).toBeCloseTo(3.0, 6);
    expect(computeAnchoredBeat(boosted, 11.5)).toBeCloseTo(3.0, 6);
    expect(computeAnchoredBeat(boosted, 12.5)).toBeCloseTo(6.0, 6);
    expect(beatToAudioTime(boosted, 4.5)).toBeCloseTo(12.0, 6);
  });

  it('clamps large background-tab clock jumps while leaving normal/dropped frames untouched', () => {
    const anchor = { anchorSec: 5.0, anchorBeat: 0, beatsPerSec: 2.0 };
    // Normal 16ms frame or 120ms hitch: unchanged (keeps hardware audio lock without drift!)
    expect(clampPlaybackClockJump(anchor, 6.0, 6.016)).toBe(anchor);
    expect(clampPlaybackClockJump(anchor, 6.0, 6.12)).toBe(anchor);

    // 5-second background tab suspend: shifts anchorSec forward so playback resumes cleanly
    const shifted = clampPlaybackClockJump(anchor, 6.0, 11.0);
    expect(computeAnchoredBeat(shifted, 11.0)).toBeCloseTo(2.032, 3);
  });

  it('computes prompt capped Demo lead-in beats and binary-searches step cursors in O(log N)', () => {
    // Slow 60 BPM song (1 bps): capped to 0.35s => -0.35 beats (not a sluggish -0.5s wait)
    expect(computeDemoLeadInBeat(60, 1.0)).toBeCloseTo(-0.35, 2);
    // Fast 180 BPM @ 1.5x (4.5 bps): capped to -0.5 beats
    expect(computeDemoLeadInBeat(180, 1.5)).toBe(-0.5);

    const steps = [{ beat: 0 }, { beat: 0.5 }, { beat: 1 }, { beat: 2.5 }, { beat: 4 }];
    expect(findFirstStepIndexAtOrAfter(steps, -0.35)).toBe(0);
    expect(findFirstStepIndexAtOrAfter(steps, 0)).toBe(0);
    expect(findFirstStepIndexAtOrAfter(steps, 0.51)).toBe(2);
    expect(findFirstStepIndexAtOrAfter(steps, 2.5)).toBe(3);
    expect(findFirstStepIndexAtOrAfter(steps, 10)).toBe(5);
  });

  it('resolves per-step tempo changes and integrates multi-section lesson duration accurately', () => {
    const constantSteps = [
      { beat: 0, duration: 4 },
      { beat: 4, duration: 4 }
    ];
    expect(getEffectiveBpmAtBeat(constantSteps, 0, 120)).toBe(120);
    expect(getEffectiveBpmAtBeat(constantSteps, 6, 120)).toBe(120);
    expect(computeLessonDurationSec(constantSteps, 120)).toBeCloseTo(4.0, 6);
    expect(computeLessonDurationSec([], 120)).toBe(0);

    const expressiveSteps = [
      { beat: 0, duration: 3, tempo: 120 }, // 1.5s @ 120 BPM
      { beat: 3, duration: 3 }, // 1.5s @ 120 BPM
      { beat: 6, duration: 6, tempo: 180 }, // 2.0s @ 180 BPM
      { beat: 12, duration: 4, tempo: 60 }, // 4.0s @ 60 BPM
      { beat: 16, duration: 2, tempo: 0 } // invalid non-positive tempo ignored -> stays 60 BPM (2.0s)
    ];
    expect(getEffectiveBpmAtBeat(expressiveSteps, -0.35, 175)).toBe(175);
    expect(getEffectiveBpmAtBeat(expressiveSteps, 0, 175)).toBe(120);
    expect(getEffectiveBpmAtBeat(expressiveSteps, 5.99, 175)).toBe(120);
    expect(getEffectiveBpmAtBeat(expressiveSteps, 6, 175)).toBe(180);
    expect(getEffectiveBpmAtBeat(expressiveSteps, 12 - 1e-7, 175)).toBe(60); // boundary tolerance
    expect(getEffectiveBpmAtBeat(expressiveSteps, 14, 175)).toBe(60);
    expect(getEffectiveBpmAtBeat(expressiveSteps, 17, 175)).toBe(60);
    expect(computeLessonDurationSec(expressiveSteps, 175)).toBeCloseTo(11.0, 6);
  });

  it('recognizes bass 6th-harmonic (+31) and triple-octave (+36) overtones as harmonic aliases', () => {
    expect(isHarmonicAliasOfMidi(38 + 31, 38)).toBe(true); // D2 -> A4 (6th harmonic)
    expect(isHarmonicAliasOfMidi(36 + 36, 36)).toBe(true); // C2 -> C5 (8th harmonic / triple-octave)
    expect(isHarmonicAliasOfMidi(38 + 7, 38)).toBe(false); // D2 -> A2 (fifth is a distinct bass key)
  });

  it('aligns initial metronome scheduling across negative lead-ins, exact integer-beat seeks, and mid-beat resumes', () => {
    // Negative Demo lead-in -> nextMetBeat = 0
    expect(computeInitialLastScheduledMetBeat(-0.35)).toBe(-1);
    // Exact beat 0 seek -> nextMetBeat = 0 (must NOT skip beat 0 downbeat!)
    expect(computeInitialLastScheduledMetBeat(0)).toBe(-1);
    // Exact integer bar seek (beat 8.0) -> lastScheduled = 7 so beat 8.0 clicks immediately
    expect(computeInitialLastScheduledMetBeat(8.0)).toBe(7);
    // Mid-beat resume after pause (beat 8.35) -> lastScheduled = 8 so beat 8 is not replayed late and beat 9 clicks next
    expect(computeInitialLastScheduledMetBeat(8.35)).toBe(8);
  });

  it('computes pure Demo, Wait, and Rhythm progress percentages without freezing at 0% on Step 0', () => {
    // Demo lead-in before Step 0 strikes -> 0%
    expect(
      computeLessonProgressPct({
        playMode: 'demo',
        totalSteps: 10,
        activeStepIndex: 0,
        isPlayingAuto: true,
        currentBeat: -0.35,
        lessonEndBeat: 40,
        demoHasStruckFirstStep: false,
        hitStepCount: 0
      })
    ).toBe(0);

    // As soon as Step 0 strikes (even while currentBeat state is still -0.35), advances immediately to 10%
    expect(
      computeLessonProgressPct({
        playMode: 'demo',
        totalSteps: 10,
        activeStepIndex: 0,
        isPlayingAuto: true,
        currentBeat: -0.35,
        lessonEndBeat: 40,
        demoHasStruckFirstStep: true,
        hitStepCount: 0
      })
    ).toBe(10);

    // Long masterworks (e.g. 500-step Danse Macabre / Para Elisa) immediately show 1% once Step 0 strikes instead of rounding down to 0%
    expect(
      computeLessonProgressPct({
        playMode: 'demo',
        totalSteps: 500,
        activeStepIndex: 0,
        isPlayingAuto: true,
        currentBeat: -0.35,
        lessonEndBeat: 600,
        demoHasStruckFirstStep: true,
        hitStepCount: 0
      })
    ).toBe(1);

    // Demo finished -> 100%
    expect(
      computeLessonProgressPct({
        playMode: 'demo',
        totalSteps: 10,
        activeStepIndex: 9,
        isPlayingAuto: false,
        currentBeat: 40,
        lessonEndBeat: 40,
        demoHasStruckFirstStep: true,
        hitStepCount: 0
      })
    ).toBe(100);

    // Wait / Rhythm modes count hit steps
    expect(
      computeLessonProgressPct({
        playMode: 'wait',
        totalSteps: 8,
        activeStepIndex: 4,
        isPlayingAuto: false,
        currentBeat: 4,
        lessonEndBeat: 16,
        demoHasStruckFirstStep: false,
        hitStepCount: 4
      })
    ).toBe(50);
  });
});
