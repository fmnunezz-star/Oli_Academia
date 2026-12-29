export interface NoteTriggerEvent {
  midi: number;
  midis: number[];
  source?: 'mic' | 'midi';
  seq: number;
  timestampMs: number;
}

export interface TriggeredNotePacket {
  midi: number;
  midis?: number[];
  source?: 'mic' | 'midi';
  seq: number;
  timestampMs?: number;
  /** Rolling history of recent triggers so React 18 batching never drops rapid/MIDI chord notes */
  events?: NoteTriggerEvent[];
}

export interface TriggerBatchGroup {
  midis: number[];
  source?: 'mic' | 'midi';
  maxSeq: number;
  timestampMs: number;
}

export interface SustainedHitEntry {
  midi: number;
  /** Expected target MIDI that this hit satisfied (used to detect octave-transposed plays under octaveLenient) */
  targetMidi: number;
  /** Timestamp (ms) when this note was accepted as a hit */
  hitAtMs: number;
  /** Timestamp (ms) when this MIDI was last seen in livePitch.activeMidis */
  lastSeenActiveMs: number;
  /** True for the MIDI actually played by the user; false for target-MIDI display aliases */
  isPlayedMidi: boolean;
}

/** Grace period (ms) before purging a sustained hit after it disappears from livePitch.activeMidis. */
export const SUSTAINED_RELEASE_GRACE_MS = 320;

/**
 * Window (ms) after hitting a note during which an unrequested octave/twelfth overtone ghost
 * (`M±12`, `M+19`, `M+24`) is blocked from advancing a step via `octaveLenient`.
 */
export const OCTAVE_LENIENT_GHOST_GUARD_MS = 950;

/** Brief grace window (ms) right after advancing a step so key-release artifacts don't flash red. */
export const POST_ADVANCE_WRONG_GRACE_MS = 140;

/** Early-hit beat tolerance in Rhythm mode (symmetric with the +0.65-beat late miss window). */
export const RHYTHM_EARLY_HIT_WINDOW_BEATS = 0.65;

/** Coalescing window (ms) for grouping simultaneous Web MIDI / chord triggers into one batch. */
export const SIMULTANEOUS_TRIGGER_GROUP_MS = 30;

/** Different pitches of a single attack can stabilize several analysis frames apart. */
export const MIC_ATTACK_WINDOW_MS = 80;

/** Allow the two hands to land slightly apart in Wait Mode, even if the first pitch briefly drops out. */
export const MIC_CHORD_WINDOW_MS = 550;

/** Tighter chord window for continuous Rhythm Mode. */
export const MIC_CHORD_WINDOW_RHYTHM_MS = 280;

/** Brief grace after a valid partial chord hit so mid-landing interference does not flash red or break streak. */
export const PARTIAL_CHORD_WRONG_GRACE_MS = 280;

export interface ChordHit {
  targetMidi: number;
  playedMidi: number;
  /** Only microphone hits expire. MIDI and screen keys keep their existing step-by-step input. */
  micAtMs?: number;
}

/** Active pitches can extend a confirmed hit of this step, never create one. */
export function retainChordHits(
  hits: ChordHit[],
  activeMidis: number[],
  nowMs: number,
  chordWindowMs = MIC_CHORD_WINDOW_MS
): ChordHit[] {
  if (!hits.length) return hits;
  const kept = hits.filter(
    (hit) =>
      hit.micAtMs === undefined ||
      nowMs - hit.micAtMs <= chordWindowMs ||
      activeMidis.includes(hit.playedMidi)
  );
  return kept.length === hits.length ? hits : kept;
}

/** Match exact keys first so octave tolerance can't spend one microphone pitch twice. */
export function matchChordNotes(params: {
  targetMidis: number[];
  playedMidis: number[];
  previous: ChordHit[];
  activeMidis: number[];
  octaveLenient: boolean;
  source: 'mic' | 'midi' | 'touch' | 'keyboard';
  capturedAtMs: number;
  chordWindowMs?: number;
  /** Target MIDIs of the immediately preceding step (enables shared-anchor chord transitions). */
  previousStepMidis?: number[];
  /** Still-held played MIDIs (with sustain grace) that may satisfy a shared anchor once fresh targets fire. */
  heldAnchorMidis?: number[];
}) {
  const {
    targetMidis,
    playedMidis,
    previous,
    activeMidis,
    octaveLenient,
    source,
    capturedAtMs,
    chordWindowMs = MIC_CHORD_WINDOW_MS,
    previousStepMidis = [],
    heldAnchorMidis = []
  } = params;
  const available = new Map<number, number | undefined>();
  for (const hit of retainChordHits(previous, activeMidis, capturedAtMs, chordWindowMs)) {
    available.set(hit.playedMidi, hit.micAtMs);
  }
  for (const midi of playedMidis) {
    available.set(midi, source === 'mic' ? capturedAtMs : undefined);
  }

  const hits: ChordHit[] = [];
  const claim = (targetMidi: number, playedMidi: number) => {
    const micAtMs = available.get(playedMidi);
    hits.push({ targetMidi, playedMidi, micAtMs });
    if (micAtMs !== undefined) available.delete(playedMidi);
  };
  const targets = new Set(targetMidis);
  for (const midi of targets) {
    if (available.has(midi)) claim(midi, midi);
  }
  if (octaveLenient) {
    for (const target of targets) {
      if (hits.some((hit) => hit.targetMidi === target)) continue;
      for (const played of available.keys()) {
        if (pitchClass(played) === pitchClass(target)) {
          claim(target, played);
          break;
        }
      }
    }
  }

  const currentHits = hits.filter((hit) => playedMidis.includes(hit.playedMidi));

  // Shared-anchor chord transitions (e.g. [41,68] -> [41,72], or [60,64,67] -> [60,65,69]):
  // Microphone-only: allow still-held anchor keys from the immediately preceding step to satisfy
  // ONLY targets shared with `previousStepMidis`, and ONLY once every NEW target of this step has
  // been freshly triggered (so identical repeated chords like [38,62] -> [38,62] NEVER auto-advance,
  // and touch/keyboard/USB MIDI still require pressing every key explicitly).
  if (
    source === 'mic' &&
    hits.length < targets.size &&
    currentHits.length > 0 &&
    targets.size > 1 &&
    previousStepMidis.length > 0 &&
    heldAnchorMidis.length > 0
  ) {
    const prevStepSet = new Set(previousStepMidis);
    const freshOnlyTargets: number[] = [];
    const unsatisfiedSharedTargets: number[] = [];
    for (const target of targets) {
      if (!prevStepSet.has(target)) {
        freshOnlyTargets.push(target);
      } else if (!hits.some((hit) => hit.targetMidi === target)) {
        unsatisfiedSharedTargets.push(target);
      }
    }

    const allFreshTargetsSatisfied =
      freshOnlyTargets.length > 0 &&
      freshOnlyTargets.every((target) => hits.some((hit) => hit.targetMidi === target));

    if (allFreshTargetsSatisfied && unsatisfiedSharedTargets.length > 0) {
      const claimedPlayed = new Set(hits.map((hit) => hit.playedMidi));
      const anchorPool = heldAnchorMidis.filter((m) => !claimedPlayed.has(m));
      const anchorHits: ChordHit[] = [];

      for (const target of unsatisfiedSharedTargets) {
        const exactIdx = anchorPool.indexOf(target);
        if (exactIdx !== -1) {
          const played = anchorPool.splice(exactIdx, 1)[0];
          anchorHits.push({ targetMidi: target, playedMidi: played, micAtMs: capturedAtMs });
          continue;
        }
        if (octaveLenient) {
          const pcIdx = anchorPool.findIndex((m) => pitchClass(m) === pitchClass(target));
          if (pcIdx !== -1) {
            const played = anchorPool.splice(pcIdx, 1)[0];
            anchorHits.push({ targetMidi: target, playedMidi: played, micAtMs: capturedAtMs });
          }
        }
      }

      if (hits.length + anchorHits.length === targets.size) {
        hits.push(...anchorHits);
      }
    }
  }

  return {
    hits,
    currentHits,
    complete: hits.length === targets.size
  };
}

/**
 * Pick the most helpful unsatisfied target MIDI for directional coaching on a wrong note
 * (never pointing at a key the student already captured in `partialHits`).
 */
export function pickCoachingTargetMidi(
  playedMidi: number,
  targetMidis: number[],
  partialHits: ChordHit[] = []
): number {
  const remaining = targetMidis.filter((m) => !partialHits.some((h) => h.targetMidi === m));
  const pool = remaining.length > 0 ? remaining : targetMidis;
  if (pool.length === 0) return playedMidi;
  let best = pool[0];
  let bestDist = Math.abs(playedMidi - best);
  for (let i = 1; i < pool.length; i++) {
    const dist = Math.abs(playedMidi - pool[i]);
    if (dist < bestDist) {
      bestDist = dist;
      best = pool[i];
    }
  }
  return best;
}

export function pitchClass(midi: number): number {
  return ((midi % 12) + 12) % 12;
}

export function matchesExpectedMidi(
  playedMidi: number,
  expectedMidi: number,
  octaveLenient: boolean
): boolean {
  return octaveLenient
    ? pitchClass(playedMidi) === pitchClass(expectedMidi)
    : playedMidi === expectedMidi;
}

/**
 * True when `candidateMidi` is a common piano overtone or sub-octave alias of `heldMidi`
 * (`+12` 2nd harmonic, `-12` sub-octave, `+19` 3rd harmonic / twelfth, `+24` 4th harmonic,
 * `+28` 5th harmonic, `+31` 6th harmonic, `+34` 7th harmonic, `+36` 8th harmonic / triple-octave).
 */
export function isHarmonicAliasOfMidi(candidateMidi: number, heldMidi: number): boolean {
  const diff = candidateMidi - heldMidi;
  return (
    diff === 12 ||
    diff === -12 ||
    diff === 19 ||
    diff === 24 ||
    diff === 28 ||
    diff === 31 ||
    diff === 34 ||
    diff === 36
  );
}

/**
 * Extract all trigger events newer than `lastProcessedSeq`, preserving order even when
 * React 18 batches multiple rapid or simultaneous MIDI chord triggers into a single render.
 */
export function extractUnprocessedTriggers(
  packet: TriggeredNotePacket | null | undefined,
  lastProcessedSeq: number
): NoteTriggerEvent[] {
  if (!packet || packet.seq <= lastProcessedSeq) return [];
  if (packet.events && packet.events.length > 0) {
    const unseen = packet.events.filter((e) => e.seq > lastProcessedSeq);
    if (unseen.length > 0) return unseen;
  }
  const midis = packet.midis && packet.midis.length > 0 ? packet.midis : [packet.midi];
  return [
    {
      midi: packet.midi,
      midis,
      source: packet.source,
      seq: packet.seq,
      timestampMs: packet.timestampMs ?? 0
    }
  ];
}

/**
 * Group consecutive unseen triggers that arrived within `groupWindowMs` (e.g. a USB MIDI chord
 * sending NoteOn C4, E4, G4 within 2ms) into atomic chord batches, while keeping distinct spaced
 * strikes separate so they evaluate sequentially against updated step state.
 */
export function groupTriggerEvents(
  events: NoteTriggerEvent[],
  groupWindowMs = SIMULTANEOUS_TRIGGER_GROUP_MS
): TriggerBatchGroup[] {
  if (events.length === 0) return [];
  const groups: TriggerBatchGroup[] = [];
  for (const ev of events) {
    const last = groups[groups.length - 1];
    const sameSource = last && last.source === ev.source;
    const withinWindow =
      last &&
      ev.timestampMs > 0 &&
      last.timestampMs > 0 &&
      Math.abs(ev.timestampMs - last.timestampMs) <= groupWindowMs;
    if (last && sameSource && withinWindow) {
      for (const m of ev.midis) {
        if (!last.midis.includes(m)) {
          last.midis.push(m);
        }
      }
      last.maxSeq = Math.max(last.maxSeq, ev.seq);
    } else {
      groups.push({
        midis: Array.from(new Set(ev.midis)),
        source: ev.source,
        maxSeq: ev.seq,
        timestampMs: ev.timestampMs
      });
    }
  }
  return groups;
}

/**
 * Discard the tail of the last successful mic attack before grouping. A late overtone
 * must neither score the next step nor absorb a new strike queued in the same render.
 */
export function groupLessonTriggers(events: NoteTriggerEvent[], lastMicAdvanceMs: number) {
  const fresh = events.filter(
    (event) =>
      event.source === 'midi' ||
      !lastMicAdvanceMs ||
      !event.timestampMs ||
      event.timestampMs - lastMicAdvanceMs > MIC_ATTACK_WINDOW_MS
  );
  return groupTriggerEvents(fresh);
}

/**
 * Merge newly hit MIDIs into the sustained-hit tracker without wiping other still-active held keys
 * (e.g. a left-hand whole-note bass held across right-hand melody notes).
 */
export function recordSustainedHits(
  prev: SustainedHitEntry[],
  pairs: Array<{ playedMidi: number; targetMidi: number }>,
  activeMidis: number[],
  nowMs: number,
  releaseGraceMs = SUSTAINED_RELEASE_GRACE_MS,
  ghostGuardMs = OCTAVE_LENIENT_GHOST_GUARD_MS
): SustainedHitEntry[] {
  const reconciled = reconcileSustainedHits(
    prev,
    activeMidis,
    nowMs,
    releaseGraceMs,
    ghostGuardMs
  );
  const byKey = new Map<string, SustainedHitEntry>();
  for (const entry of reconciled) {
    byKey.set(`${entry.midi}:${entry.isPlayedMidi ? 1 : 0}`, entry);
  }

  for (const { playedMidi, targetMidi } of pairs) {
    byKey.set(`${playedMidi}:1`, {
      midi: playedMidi,
      targetMidi,
      hitAtMs: nowMs,
      lastSeenActiveMs: nowMs,
      isPlayedMidi: true
    });
    if (targetMidi !== playedMidi) {
      byKey.set(`${targetMidi}:0`, {
        midi: targetMidi,
        targetMidi,
        hitAtMs: nowMs,
        lastSeenActiveMs: nowMs,
        isPlayedMidi: false
      });
    }
  }

  return Array.from(byKey.values());
}

/**
 * Reconcile sustained hits against the latest `livePitch.activeMidis` with release hysteresis so
 * a 1-frame dropout never wipes held-key protection.
 */
export function reconcileSustainedHits(
  entries: SustainedHitEntry[],
  activeMidis: number[],
  nowMs: number,
  releaseGraceMs = SUSTAINED_RELEASE_GRACE_MS,
  ghostGuardMs = OCTAVE_LENIENT_GHOST_GUARD_MS
): SustainedHitEntry[] {
  if (entries.length === 0) return entries;
  const activeSet = new Set(activeMidis);
  const next: SustainedHitEntry[] = [];

  for (const entry of entries) {
    const isActiveNow = activeSet.has(entry.midi);
    const lastSeenActiveMs = isActiveNow ? nowMs : entry.lastSeenActiveMs;
    const withinVisualGrace = nowMs - lastSeenActiveMs <= releaseGraceMs;
    const withinGhostGuard = entry.isPlayedMidi && nowMs - entry.hitAtMs <= ghostGuardMs;
    if (withinVisualGrace || withinGhostGuard) {
      if (lastSeenActiveMs !== entry.lastSeenActiveMs) {
        next.push({ ...entry, lastSeenActiveMs });
      } else {
        next.push(entry);
      }
    }
  }

  return next;
}

/**
 * Return MIDIs currently protected as sustained hits (either active right now or within the
 * short release-hysteresis grace window).
 */
export function getVisibleSustainedMidis(
  entries: SustainedHitEntry[],
  nowMs: number,
  releaseGraceMs = SUSTAINED_RELEASE_GRACE_MS
): number[] {
  const result: number[] = [];
  for (const entry of entries) {
    if (nowMs - entry.lastSeenActiveMs <= releaseGraceMs && !result.includes(entry.midi)) {
      result.push(entry.midi);
    }
  }
  return result;
}

/**
 * Compute milliseconds until the next visual sustained-hit entry expires so callers can schedule
 * a single lightweight cleanup timer instead of polling.
 */
export function getNextSustainedExpiryDelayMs(
  entries: SustainedHitEntry[],
  activeMidis: number[],
  nowMs: number,
  releaseGraceMs = SUSTAINED_RELEASE_GRACE_MS
): number | null {
  if (entries.length === 0) return null;
  const activeSet = new Set(activeMidis);
  let minDelay = Infinity;
  for (const entry of entries) {
    if (activeSet.has(entry.midi)) continue;
    const remaining = entry.lastSeenActiveMs + releaseGraceMs - nowMs;
    if (remaining > 0 && remaining < minDelay) {
      minDelay = remaining;
    }
  }
  return Number.isFinite(minDelay) ? Math.max(16, Math.ceil(minDelay) + 8) : null;
}

/**
 * Filter incoming microphone-triggered MIDIs against held-key harmonic/octave ghosts when
 * `octaveLenient` is enabled:
 * - Blocks unrequested overtone/sub-octave ghosts (`M±12`, `M+19`, `M+24`) of a currently held or
 *   recently hit key `M` from advancing a step via `octaveLenient`.
 * - Still allows genuine repeated strikes of the SAME key (`M -> M`), intentional octave/twelfth
 *   jumps when the song asks for them (`C3 -> C4`, `C3 -> G4`), and touch/MIDI inputs.
 */
export function filterOctaveLenientHarmonicGhosts(params: {
  playedMidis: number[];
  targetMidis: number[];
  sustainedEntries: SustainedHitEntry[];
  activeMidis: number[];
  octaveLenient: boolean;
  source?: 'mic' | 'midi' | 'touch' | 'keyboard';
  nowMs: number;
  releaseGraceMs?: number;
  ghostGuardMs?: number;
  /** Partial hits already captured on the current unfinished chord step (excluded from blocking remaining chord keys). */
  partialHits?: ChordHit[];
}): number[] {
  const {
    playedMidis,
    targetMidis,
    sustainedEntries,
    activeMidis,
    octaveLenient,
    source,
    nowMs,
    releaseGraceMs = SUSTAINED_RELEASE_GRACE_MS,
    ghostGuardMs = OCTAVE_LENIENT_GHOST_GUARD_MS,
    partialHits = []
  } = params;

  if (!octaveLenient || source !== 'mic' || playedMidis.length === 0) {
    return playedMidis;
  }

  const activeSet = new Set(activeMidis);
  const targetSet = new Set(targetMidis);
  const isMultiNoteStep = targetSet.size > 1;
  const partialPlayedSet = new Set(partialHits.map((hit) => hit.playedMidi));
  const unsatisfiedTargets = targetMidis.filter(
    (t) => !partialHits.some((hit) => hit.targetMidi === t)
  );
  const unsatisfiedTargetSet = new Set(unsatisfiedTargets);

  // Collect recently-hit / still-held played keys from completed steps that could emit harmonic ghosts.
  // Exclude partial hits belonging to the current unfinished chord step so Key 1 of an octave,
  // double-octave, twelfth, or 17th chord NEVER blocks Key 2 when `octaveLenient` is enabled.
  const heldPlayedParents = sustainedEntries.filter(
    (entry) =>
      entry.isPlayedMidi &&
      !(isMultiNoteStep && partialPlayedSet.has(entry.midi)) &&
      (activeSet.has(entry.midi) ||
        nowMs - entry.lastSeenActiveMs <= releaseGraceMs ||
        nowMs - entry.hitAtMs <= ghostGuardMs)
  );

  if (heldPlayedParents.length === 0) {
    return playedMidis;
  }

  return playedMidis.filter((candidate) => {
    const matchesAnyTargetByPitchClass = targetMidis.some(
      (t) => pitchClass(candidate) === pitchClass(t)
    );
    if (!matchesAnyTargetByPitchClass) {
      return true;
    }

    const isExactTarget = targetSet.has(candidate);

    // Never drop an exact unsatisfied target of the current multi-note chord step.
    if (isMultiNoteStep && unsatisfiedTargetSet.has(candidate)) {
      return true;
    }

    for (const parent of heldPlayedParents) {
      if (!isHarmonicAliasOfMidi(candidate, parent.midi)) continue;

      // Case A: Candidate only matched via octaveLenient (not an exact target MIDI).
      // E.g. holding C4(60) while C5(72) or G5(79) overtone fires on target C4(60) or G4(67).
      if (!isExactTarget) {
        return false;
      }

      // Case B: User was playing transposed via octaveLenient (e.g. hit C4 target with C3=48),
      // and now C3's 2nd harmonic C4(60) fires while C3(48) is still held.
      if (parent.midi !== parent.targetMidi) {
        return false;
      }
    }

    return true;
  });
}

/**
 * True if a non-matching microphone trigger should be silently ignored in the wrong-note branch
 * because it came from a currently sustained correct key (or one of its harmonic overtones),
 * landed inside the post-advance release grace window, or arrived as brief mid-chord interference
 * right after capturing a valid partial hit.
 */
export function shouldSuppressWrongMicTrigger(params: {
  playedMidis: number[];
  sustainedEntries: SustainedHitEntry[];
  activeMidis: number[];
  lastStepAdvanceMs: number;
  nowMs: number;
  source?: 'mic' | 'midi' | 'touch' | 'keyboard';
  postAdvanceGraceMs?: number;
  releaseGraceMs?: number;
  partialHits?: ChordHit[];
  partialGraceMs?: number;
}): boolean {
  const {
    playedMidis,
    sustainedEntries,
    activeMidis,
    lastStepAdvanceMs,
    nowMs,
    source,
    postAdvanceGraceMs = POST_ADVANCE_WRONG_GRACE_MS,
    releaseGraceMs = SUSTAINED_RELEASE_GRACE_MS,
    partialHits = [],
    partialGraceMs = PARTIAL_CHORD_WRONG_GRACE_MS
  } = params;

  if (playedMidis.length === 0) return true;

  // Always respect the brief post-advance grace window for non-touch inputs
  if (source !== 'touch' && source !== 'keyboard' && nowMs - lastStepAdvanceMs < postAdvanceGraceMs) {
    return true;
  }

  if (source !== 'mic') {
    return false;
  }

  // While a student is actively landing a multi-key chord right after a valid partial mic hit,
  // ignore brief transient interference so it neither flashes red nor resets her streak.
  if (
    partialHits.some(
      (hit) => hit.micAtMs !== undefined && nowMs - hit.micAtMs >= 0 && nowMs - hit.micAtMs <= partialGraceMs
    )
  ) {
    return true;
  }

  const activeSet = new Set(activeMidis);
  const activelySustained = sustainedEntries.filter(
    (entry) => activeSet.has(entry.midi) || nowMs - entry.lastSeenActiveMs <= releaseGraceMs
  );
  if (activelySustained.length === 0) {
    return false;
  }

  return playedMidis.every((m) =>
    activelySustained.some((s) => m === s.midi || isHarmonicAliasOfMidi(m, s.midi))
  );
}

/**
 * Compute the set of visually wrong (coral-red) MIDI keys for `PianoKeyboard` and `SheetMusicView`:
 * - Always includes explicit `wrongMidi`/`wrongMidis` from confirmed wrong strikes.
 * - For live `heardMidis` when `targetMidis` exist, excludes target matches (respecting
 *   `octaveLenient`), hit flashes, sustained hits (respecting `octaveLenient`), and harmonic
 *   overtones (`±12`, `+19`, `+24`) of currently hit/sustained keys.
 */
export function computeVisualWrongMidis(params: {
  wrongMidi?: number | null;
  wrongMidis?: number[];
  targetMidis?: number[];
  heardMidis?: number[];
  hitMidis?: number[];
  sustainedHitMidis?: number[];
  octaveLenient?: boolean;
}): Set<number> {
  const {
    wrongMidi = null,
    wrongMidis = [],
    targetMidis = [],
    heardMidis = [],
    hitMidis = [],
    sustainedHitMidis = [],
    octaveLenient = false
  } = params;

  const wrongSet = new Set<number>(wrongMidis);
  if (wrongMidi !== null) wrongSet.add(wrongMidi);

  if (targetMidis.length === 0 || heardMidis.length === 0) {
    return wrongSet;
  }

  const protectedHits = Array.from(new Set([...hitMidis, ...sustainedHitMidis]));

  for (const m of heardMidis) {
    const matchesTarget = targetMidis.some((t) => matchesExpectedMidi(m, t, octaveLenient));
    if (matchesTarget) continue;

    const isProtectedHit = protectedHits.some(
      (s) => m === s || (octaveLenient && pitchClass(m) === pitchClass(s))
    );
    if (isProtectedHit) continue;

    const isProtectedHarmonic = protectedHits.some((s) => isHarmonicAliasOfMidi(m, s));
    if (isProtectedHarmonic) continue;

    wrongSet.add(m);
  }

  return wrongSet;
}

/**
 * Find a single live held wrong MIDI for `SheetMusicView`'s red playhead ghost indicator,
 * matching `PianoKeyboard`'s exact protection rules.
 */
export function findHeldWrongMidi(params: {
  targetMidis: number[];
  heardMidis: number[];
  hitMidis: number[];
  sustainedHitMidis: number[];
  octaveLenient: boolean;
  lastStepAdvanceMs?: number;
  nowMs?: number;
  postAdvanceGraceMs?: number;
}): number | null {
  const {
    targetMidis,
    heardMidis,
    hitMidis,
    sustainedHitMidis,
    octaveLenient,
    lastStepAdvanceMs = 0,
    nowMs = 0,
    postAdvanceGraceMs = POST_ADVANCE_WRONG_GRACE_MS
  } = params;

  if (nowMs > 0 && nowMs - lastStepAdvanceMs < postAdvanceGraceMs) {
    return null;
  }

  const wrongSet = computeVisualWrongMidis({
    targetMidis,
    heardMidis,
    hitMidis,
    sustainedHitMidis,
    octaveLenient
  });

  for (const m of heardMidis) {
    if (wrongSet.has(m)) return m;
  }
  return null;
}

/**
 * In Rhythm mode, ensure a note cannot prematurely score a future step far ahead of the playhead.
 */
export function isWithinRhythmHitWindow(
  currentBeat: number,
  stepBeat: number,
  earlyWindowBeats = RHYTHM_EARLY_HIT_WINDOW_BEATS
): boolean {
  return currentBeat >= stepBeat - earlyWindowBeats;
}

/**
 * Compute the effective sustain-pedal span (in seconds) for Demo playback so chords change
 * cleanly at the next pedal mark (e.g. every 2 beats on F#m | D | A | E in 4/4) rather than
 * always holding for a full bar and smearing across harmonic changes.
 */
export function computePedalBarDurSec(
  steps: ReadonlyArray<{ beat: number; pedal?: boolean; notes: ReadonlyArray<{ midi: number }> }>,
  stepIndex: number,
  beatsPerBar: number,
  beatsPerSec: number,
  pickupBeats = 0
): number {
  const safeBeatsPerBar = beatsPerBar > 0 ? beatsPerBar : 4;
  if (beatsPerSec <= 0) return 0;
  const fullBarDurSec = safeBeatsPerBar / beatsPerSec;
  const curr = steps[stepIndex];
  if (!curr) return fullBarDurSec;

  for (let j = stepIndex + 1; j < steps.length; j++) {
    const next = steps[j];
    const nextBeatInBar =
      (((next.beat - pickupBeats) % safeBeatsPerBar) + safeBeatsPerBar) % safeBeatsPerBar;
    const nextIsDownbeat = Math.abs(nextBeatInBar) < 0.02;
    const nextHasPedal =
      next.pedal === true ||
      (next.pedal === undefined &&
        nextIsDownbeat &&
        next.notes.some((n) => n.midi < 57) &&
        safeBeatsPerBar === 3);

    if (nextHasPedal) {
      const spanBeats = next.beat - curr.beat;
      if (spanBeats > 0) {
        return Math.min(fullBarDurSec, Math.max(0.25, spanBeats) / beatsPerSec);
      }
    }
  }

  return fullBarDurSec;
}

/** Supported Demo & Rhythm playback speed bounds (30% .. 200%). */
export const MIN_PLAYBACK_SPEED = 0.3;
export const MAX_PLAYBACK_SPEED = 2.0;

export const PLAYBACK_SPEED_PRESETS = [
  { value: 0.5, emoji: '🐢', label: 'Muy lento' },
  { value: 0.75, emoji: '🐣', label: 'Práctica' },
  { value: 1.0, emoji: '🎹', label: 'Normal' },
  { value: 1.25, emoji: '⚡', label: 'Ágil' },
  { value: 1.5, emoji: '🚀', label: 'Rápido' },
  { value: 2.0, emoji: '🌟', label: 'Turbo' }
] as const;

export function clampPlaybackSpeed(val: number): number {
  const clamped = Math.max(MIN_PLAYBACK_SPEED, Math.min(MAX_PLAYBACK_SPEED, val));
  return Math.round(clamped * 20) / 20;
}

export interface PlaybackTimeAnchor {
  anchorSec: number;
  anchorBeat: number;
  beatsPerSec: number;
}

/** Lookahead window (seconds) for scheduling Demo notes & metronome ticks onto AudioContext.currentTime. */
export const DEMO_AUDIO_LOOKAHEAD_SEC = 0.12;

/** Maximum inter-frame gap (seconds) before shifting anchor forward (protects against tab-background jumps). */
export const PLAYBACK_MAX_FRAME_JUMP_SEC = 0.35;

export function computeAnchoredBeat(anchor: PlaybackTimeAnchor, nowSec: number): number {
  return anchor.anchorBeat + Math.max(0, nowSec - anchor.anchorSec) * anchor.beatsPerSec;
}

export function beatToAudioTime(anchor: PlaybackTimeAnchor, beat: number): number {
  if (anchor.beatsPerSec <= 0) return anchor.anchorSec;
  return anchor.anchorSec + (beat - anchor.anchorBeat) / anchor.beatsPerSec;
}

export function reanchorPlaybackSpeed(
  anchor: PlaybackTimeAnchor,
  nowSec: number,
  nextBeatsPerSec: number
): PlaybackTimeAnchor {
  return {
    anchorSec: nowSec,
    anchorBeat: computeAnchoredBeat(anchor, nowSec),
    beatsPerSec: nextBeatsPerSec
  };
}

/**
 * Shift anchor forward when the browser tab was backgrounded/suspended (> maxGapSec) so
 * playback resumes smoothly from where it left off instead of bursting missed notes.
 */
export function clampPlaybackClockJump(
  anchor: PlaybackTimeAnchor,
  lastSampleSec: number,
  nowSec: number,
  maxGapSec = PLAYBACK_MAX_FRAME_JUMP_SEC
): PlaybackTimeAnchor {
  const gap = nowSec - lastSampleSec;
  if (gap <= maxGapSec) return anchor;
  return {
    ...anchor,
    anchorSec: anchor.anchorSec + (gap - 0.016)
  };
}

/**
 * Compute a brief, consistent Demo lead-in (in negative beats) capped to ~0.35s so slow
 * songs start promptly while fast songs still give a smooth visual approach into beat 0.
 */
export function computeDemoLeadInBeat(bpm: number, speed: number): number {
  const bps = Math.max(0.2, (bpm * speed) / 60);
  const leadBeats = Math.min(0.5, bps * 0.35);
  return -Math.round(leadBeats * 100) / 100;
}

/**
 * O(log N) binary search for the first step index with `step.beat >= targetBeat`.
 */
export function findFirstStepIndexAtOrAfter(
  steps: ReadonlyArray<{ beat: number }>,
  targetBeat: number
): number {
  let lo = 0;
  let hi = steps.length;
  while (lo < hi) {
    const mid = (lo + hi) >>> 1;
    if (steps[mid].beat < targetBeat) lo = mid + 1;
    else hi = mid;
  }
  return lo;
}

/**
 * Return the active BPM at `beat`: the latest valid `step.tempo` (`> 0`) with
 * `step.beat <= beat + 1e-6`, falling back to `defaultBpm`.
 */
export function getEffectiveBpmAtBeat(
  steps: ReadonlyArray<{ beat: number; tempo?: number }>,
  beat: number,
  defaultBpm: number
): number {
  let active = defaultBpm;
  for (let i = 0; i < steps.length; i++) {
    const st = steps[i];
    if (st.beat > beat + 1e-6) break;
    if (typeof st.tempo === 'number' && Number.isFinite(st.tempo) && st.tempo > 0) {
      active = st.tempo;
    }
  }
  return active;
}

/**
 * Integrate total lesson duration (in seconds) across all steps using each step's
 * effective BPM (falls back cleanly to `defaultBpm` when no step sets `tempo`).
 */
export function computeLessonDurationSec(
  steps: ReadonlyArray<{ beat: number; duration: number; tempo?: number }>,
  defaultBpm: number
): number {
  if (steps.length === 0 || defaultBpm <= 0) return 0;
  let currentBpm = defaultBpm;
  let totalSec = 0;
  for (let i = 0; i < steps.length; i++) {
    const st = steps[i];
    if (typeof st.tempo === 'number' && Number.isFinite(st.tempo) && st.tempo > 0) {
      currentBpm = st.tempo;
    }
    if (st.duration > 0) {
      totalSec += st.duration / (currentBpm / 60);
    }
  }
  return totalSec;
}

/**
 * Compute the initial `lastScheduledMetBeat` cursor when starting, resuming, or seeking
 * Demo/Rhythm playback at `startBeat`:
 * - Negative lead-in or exact beat `0` (`<= 0`) -> `-1` so beat `0` clicks.
 * - Exact integer beat after seek (e.g. `8.0`) -> `7` so beat `8` clicks immediately.
 * - Mid-beat resume after pause (e.g. `8.35`) -> `8` so beat `8` is not replayed late and beat `9` clicks next.
 */
export function computeInitialLastScheduledMetBeat(startBeat: number): number {
  if (!Number.isFinite(startBeat) || startBeat <= 0) return -1;
  return Math.ceil(startBeat - 1e-6) - 1;
}

/**
 * Pure progress percentage (`0..100`) for `LessonPlayer`'s header progress bar across
 * Wait, Rhythm, and Demo modes (zero untracked ref reads; advances immediately on Step 0 strike).
 */
export function computeLessonProgressPct(params: {
  playMode: 'wait' | 'rhythm' | 'demo';
  totalSteps: number;
  activeStepIndex: number;
  isPlayingAuto: boolean;
  currentBeat: number;
  lessonEndBeat: number;
  demoHasStruckFirstStep: boolean;
  hitStepCount: number;
}): number {
  const total = Math.max(1, params.totalSteps);
  if (params.playMode === 'demo') {
    if (!params.isPlayingAuto && params.currentBeat >= params.lessonEndBeat - 0.1) return 100;
    if (!params.demoHasStruckFirstStep) return 0;
    const clampedIdx = Math.max(0, Math.min(total - 1, params.activeStepIndex));
    return Math.min(100, Math.max(1, Math.round(((clampedIdx + 1) / total) * 100)));
  }
  return Math.min(100, Math.round((Math.max(0, params.hitStepCount) / total) * 100));
}
