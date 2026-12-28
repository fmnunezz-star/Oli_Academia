import { describe, expect, it } from 'vitest';
import {
  OCTAVE_LENIENT_GHOST_GUARD_MS,
  POST_ADVANCE_WRONG_GRACE_MS,
  SUSTAINED_RELEASE_GRACE_MS,
  TriggeredNotePacket,
  computeVisualWrongMidis,
  extractUnprocessedTriggers,
  filterOctaveLenientHarmonicGhosts,
  findHeldWrongMidi,
  getNextSustainedExpiryDelayMs,
  getVisibleSustainedMidis,
  groupLessonTriggers,
  groupTriggerEvents,
  isWithinRhythmHitWindow,
  matchChordNotes,
  recordSustainedHits,
  reconcileSustainedHits,
  retainChordHits,
  shouldSuppressWrongMicTrigger
} from './lessonNoteLogic';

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
      ...chord, previous: first.hits, playedMidis: [64], activeMidis: [64], capturedAtMs: 1140
    });
    const third = matchChordNotes({
      ...chord, previous: second.hits, playedMidis: [67], activeMidis: [67], capturedAtMs: 1280
    });
    expect(third.complete).toBe(false);
    expect(third.hits.map((hit) => hit.playedMidi)).toEqual([64, 67]);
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
