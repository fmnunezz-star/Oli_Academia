import React, { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  Eye,
  Gauge,
  Lightbulb,
  Mic,
  Minus,
  Pause,
  Play,
  Plus,
  RotateCcw,
  Sparkles,
  Volume2,
  VolumeX
} from 'lucide-react';
import { MicStatus, micListener } from '../audio/micListener';
import { pianoSynth } from '../audio/pianoSynth';
import { pickEncouragePhrase } from '../data/rewardsCatalog';
import {
  AccessoryId,
  CatId,
  CatMood,
  KeyEffectId,
  Lesson,
  LessonRewardSummary,
  PitchDetection,
  PlayMode,
  PlaybackClock,
  UserSettings,
  ViewMode
} from '../types/music';
import { resolveKeyboardRange } from '../music/keyboardLayout';
import { midiToSolfege } from '../music/noteUtils';
import { CatMascot } from './CatMascot';
import { CelebrationOverlay } from './CelebrationOverlay';
import { FallingNotesView } from './FallingNotesView';
import { KassiaIceFireCanvas } from './KassiaIceFireCanvas';
import { MicLevelMeter } from './MicLevelMeter';
import { PianoKeyboard } from './PianoKeyboard';
import { SheetMusicView } from './SheetMusicView';
import { getFallingContactMidis } from './iceFirePhysics';
import {
  ChordHit,
  DEMO_AUDIO_LOOKAHEAD_SEC,
  MAX_PLAYBACK_SPEED,
  MIC_CHORD_WINDOW_MS,
  MIC_CHORD_WINDOW_RHYTHM_MS,
  MIN_PLAYBACK_SPEED,
  PLAYBACK_SPEED_PRESETS,
  PlaybackTimeAnchor,
  SustainedHitEntry,
  TriggeredNotePacket,
  beatToAudioTime,
  clampPlaybackClockJump,
  clampPlaybackSpeed,
  computeAnchoredBeat,
  computeDemoLeadInBeat,
  computeInitialLastScheduledMetBeat,
  computeLessonProgressPct,
  computePedalBarDurSec,
  computeVisualWrongMidis,
  extractUnprocessedTriggers,
  filterOctaveLenientHarmonicGhosts,
  findFirstStepIndexAtOrAfter,
  findHeldWrongMidi,
  getEffectiveBpmAtBeat,
  getNextSustainedExpiryDelayMs,
  getVisibleSustainedMidis,
  groupLessonTriggers,
  isWithinRhythmHitWindow,
  matchChordNotes,
  pickCoachingTargetMidi,
  reanchorPlaybackSpeed,
  recordSustainedHits,
  reconcileSustainedHits,
  retainChordHits,
  shouldSuppressWrongMicTrigger
} from './lessonNoteLogic';

export interface LessonCompletionResult {
  accuracy: number;
  maxStreak: number;
  notesHit: number;
  durationSeconds: number;
}

interface LessonPlayerProps {
  lesson: Lesson;
  nextLesson?: Lesson;
  initialPlayMode?: PlayMode;
  settings: UserSettings;
  micStatus: MicStatus;
  micError?: string;
  livePitch: PitchDetection | null;
  lastTriggeredNote: TriggeredNotePacket | null;
  micModalOpen?: boolean;
  catId?: CatId;
  accessories?: AccessoryId[];
  keyEffectId?: KeyEffectId;
  onUpdateSettings: (patch: Partial<UserSettings>) => void;
  onOpenMicModal: () => void;
  onStartMicQuick: () => Promise<boolean>;
  onOpenRewards?: () => void;
  onComplete: (result: LessonCompletionResult) => LessonRewardSummary | number;
  onSelectLesson: (lesson: Lesson) => void;
  onBack: () => void;
}

const PC_KEY_MAP: Record<string, number> = {
  // Bass octave C3-B3
  z: 48,
  x: 50,
  c: 52,
  v: 53,
  b: 55,
  n: 57,
  m: 59,
  // Middle octave C4-E5
  a: 60,
  w: 61,
  s: 62,
  e: 63,
  d: 64,
  f: 65,
  t: 66,
  g: 67,
  y: 68,
  h: 69,
  u: 70,
  j: 71,
  k: 72,
  o: 73,
  l: 74,
  p: 75
};

const PRAISE_PHRASES = [
  '¡Genial!',
  '¡Súper!',
  '¡Brillante!',
  '¡Exacto!',
  '¡Hermoso!',
  '¡Miau-ravilloso!'
];

const EMPTY_MIDIS: number[] = [];

const MIN_SPEED = MIN_PLAYBACK_SPEED;
const MAX_SPEED = MAX_PLAYBACK_SPEED;
const SPEED_PRESETS = PLAYBACK_SPEED_PRESETS;
const clampSpeed = clampPlaybackSpeed;

function normalizeRewardSummary(
  res: LessonRewardSummary | number
): LessonRewardSummary {
  if (typeof res === 'number') {
    const stars = (res >= 3 ? 3 : res === 2 ? 2 : 1) as 1 | 2 | 3;
    return {
      stars,
      previousBestStars: 0,
      isNewRecord: false,
      coinsEarned: 0,
      coinBreakdown: [],
      dailyGoalJustCompleted: false,
      newlyUnlockedBadges: [],
      canAffordNewItem: false
    };
  }
  return res;
}

export const LessonPlayer: React.FC<LessonPlayerProps> = ({
  lesson,
  nextLesson,
  initialPlayMode = 'wait',
  settings,
  micStatus,
  micError,
  livePitch,
  lastTriggeredNote,
  micModalOpen = false,
  catId = 'lulu',
  accessories = [],
  keyEffectId = 'sparkles',
  onUpdateSettings,
  onOpenMicModal,
  onStartMicQuick,
  onOpenRewards,
  onComplete,
  onSelectLesson,
  onBack
}) => {
  const [playMode, setPlayMode] = useState<PlayMode>(initialPlayMode);
  const [speed, setSpeed] = useState<number>(1);
  const [speedMenuOpen, setSpeedMenuOpen] = useState(false);
  const [activeStepIndex, setActiveStepIndex] = useState(0);
  const [currentBeat, setCurrentBeat] = useState(0);
  const [stepStatuses, setStepStatuses] = useState<Record<string, 'pending' | 'hit' | 'missed'>>({});
  const [partialHits, setPartialHits] = useState<ChordHit[]>([]);
  const [hitFlashMidis, setHitFlashMidis] = useState<number[]>([]);
  const [sustainedHitMidis, setSustainedHitMidis] = useState<number[]>([]);
  const [wrongFlashMidis, setWrongFlashMidis] = useState<number[]>([]);
  const [sparkleNotes, setSparkleNotes] = useState<Record<number, number>>({});
  const [pressedMidis, setPressedMidis] = useState<number[]>(EMPTY_MIDIS);
  const [fallingContactMidis, setFallingContactMidis] = useState<number[]>(EMPTY_MIDIS);
  const [extraIceBurstNotes, setExtraIceBurstNotes] = useState<Record<number, number>>({});
  const [streak, setStreak] = useState(0);
  const [wrongAttempts, setWrongAttempts] = useState(0);
  const [stepMissCount, setStepMissCount] = useState(0);
  const [notesHitCount, setNotesHitCount] = useState(0);
  const [feedback, setFeedback] = useState<{ text: string; tone: 'ok' | 'hint' | 'info' } | null>(null);
  const [showTip, setShowTip] = useState(true);
  const [isPlayingAuto, setIsPlayingAuto] = useState(false); // active in rhythm or demo
  const [demoTailBlanking, setDemoTailBlanking] = useState(false);
  const [countIn, setCountIn] = useState<number | null>(null);
  const [completionState, setCompletionState] = useState<{
    summary: LessonRewardSummary;
    accuracy: number;
    maxStreak: number;
  } | null>(null);

  const [triggerDrainTick, setTriggerDrainTick] = useState(0);
  const [demoSeekNonce, setDemoSeekNonce] = useState(0);
  const [demoHasStruckFirstStep, setDemoHasStruckFirstStep] = useState(false);

  const startTimeRef = useRef<number>(Date.now());
  const lastSeqRef = useRef<number>(lastTriggeredNote?.seq ?? -1);
  const beatRef = useRef<number>(0);
  const targetBeatRef = useRef<number>(0);
  const clockListenersRef = useRef<Set<(beat: number) => void>>(new Set());
  const playbackClockRef = useRef<PlaybackClock | null>(null);
  if (!playbackClockRef.current) {
    playbackClockRef.current = {
      getBeat: () => beatRef.current,
      subscribe: (cb: (beat: number) => void) => {
        clockListenersRef.current.add(cb);
        return () => {
          clockListenersRef.current.delete(cb);
        };
      }
    };
  }
  const playbackClock = playbackClockRef.current;
  const reanchorSpeedRef = useRef<((nextSpeed: number) => void) | null>(null);
  const activeStepIndexRef = useRef<number>(activeStepIndex);
  const playModeRef = useRef<PlayMode>(playMode);
  const countInRef = useRef<number | null>(countIn);
  const completionStateRef = useRef(completionState);
  const stepStatusesRef = useRef<Record<string, 'pending' | 'hit' | 'missed'>>(stepStatuses);
  const streakRef = useRef<number>(streak);
  const notesHitCountRef = useRef<number>(notesHitCount);
  const wrongAttemptsRef = useRef<number>(wrongAttempts);
  const stepMissCountRef = useRef<number>(stepMissCount);
  const speedRef = useRef<number>(speed);
  const speedMenuRef = useRef<HTMLDivElement | null>(null);
  const demoScrubPointerRef = useRef<number | null>(null);
  const maxStreakRef = useRef<number>(0);
  const hasCompletedRef = useRef<boolean>(false);
  const wrongFlashTimerRef = useRef<number | null>(null);
  const hitFlashTimerRef = useRef<number | null>(null);
  const sustainedCleanupTimerRef = useRef<number | null>(null);
  const demoTailTimerRef = useRef<number | null>(null);
  const countInTimerRef = useRef<number | null>(null);
  const completionTimerRef = useRef<number | null>(null);
  const isPlayingAutoRef = useRef<boolean>(isPlayingAuto);
  const metronomeEnabledRef = useRef<boolean>(settings.metronomeEnabled);
  const micModalOpenRef = useRef<boolean>(micModalOpen);
  const sustainedEntriesRef = useRef<SustainedHitEntry[]>([]);
  const partialHitsRef = useRef<ChordHit[]>([]);
  const liveActiveMidisRef = useRef<number[]>(livePitch?.activeMidis ?? []);
  const chordWindowMsRef = useRef<number>(
    playMode === 'rhythm' ? MIC_CHORD_WINDOW_RHYTHM_MS : MIC_CHORD_WINDOW_MS
  );
  const lastStepAdvanceRef = useRef<number>(0);
  const lastMicAdvanceRef = useRef<number>(0);
  const prevFallingContactRef = useRef<number[]>(EMPTY_MIDIS);
  const prevPressedMidisRef = useRef<number[]>(EMPTY_MIDIS);
  const lastSparkleMsRef = useRef<Map<number, number>>(new Map());

  liveActiveMidisRef.current = livePitch?.activeMidis ?? [];
  isPlayingAutoRef.current = isPlayingAuto;
  activeStepIndexRef.current = activeStepIndex;
  playModeRef.current = playMode;
  countInRef.current = countIn;
  completionStateRef.current = completionState;
  stepStatusesRef.current = stepStatuses;
  streakRef.current = streak;
  notesHitCountRef.current = notesHitCount;
  wrongAttemptsRef.current = wrongAttempts;
  stepMissCountRef.current = stepMissCount;
  metronomeEnabledRef.current = settings.metronomeEnabled;
  micModalOpenRef.current = micModalOpen;
  chordWindowMsRef.current =
    playMode === 'rhythm' ? MIC_CHORD_WINDOW_RHYTHM_MS : MIC_CHORD_WINDOW_MS;

  const updateStepStatuses = useCallback(
    (
      next:
        | Record<string, 'pending' | 'hit' | 'missed'>
        | ((
            prev: Record<string, 'pending' | 'hit' | 'missed'>
          ) => Record<string, 'pending' | 'hit' | 'missed'>)
    ) => {
      const resolved = typeof next === 'function' ? next(stepStatusesRef.current) : next;
      stepStatusesRef.current = resolved;
      setStepStatuses(resolved);
    },
    []
  );

  const notifyBeat = useCallback((beat: number) => {
    beatRef.current = beat;
    clockListenersRef.current.forEach((cb) => cb(beat));
  }, []);

  const syncBeatState = useCallback(
    (beat: number) => {
      notifyBeat(beat);
      setCurrentBeat(beat);
    },
    [notifyBeat]
  );

  const updatePartialHits = useCallback((next: ChordHit[] | ((prev: ChordHit[]) => ChordHit[])) => {
    const resolved = typeof next === 'function' ? next(partialHitsRef.current) : next;
    partialHitsRef.current = resolved;
    setPartialHits(resolved);
  }, []);

  const syncSustainedState = useCallback(
    (nextEntries: SustainedHitEntry[], activeMidis: number[], nowMs: number) => {
      sustainedEntriesRef.current = nextEntries;
      const visible = getVisibleSustainedMidis(nextEntries, nowMs);
      updatePartialHits((prev) => retainChordHits(prev, visible, nowMs, chordWindowMsRef.current));
      setSustainedHitMidis((prev) =>
        prev.length === visible.length && prev.every((m, idx) => m === visible[idx]) ? prev : visible
      );

      if (sustainedCleanupTimerRef.current !== null) {
        window.clearTimeout(sustainedCleanupTimerRef.current);
        sustainedCleanupTimerRef.current = null;
      }
      const nextDelay = getNextSustainedExpiryDelayMs(nextEntries, activeMidis, nowMs);
      if (nextDelay !== null) {
        sustainedCleanupTimerRef.current = window.setTimeout(() => {
          sustainedCleanupTimerRef.current = null;
          const tickNow = performance.now();
          const activeNow = liveActiveMidisRef.current;
          const pruned = reconcileSustainedHits(sustainedEntriesRef.current, activeNow, tickNow);
          syncSustainedState(pruned, activeNow, tickNow);
        }, nextDelay);
      }
    },
    [updatePartialHits]
  );

  useEffect(() => {
    return () => {
      if (wrongFlashTimerRef.current !== null) {
        window.clearTimeout(wrongFlashTimerRef.current);
      }
      if (hitFlashTimerRef.current !== null) {
        window.clearTimeout(hitFlashTimerRef.current);
      }
      if (sustainedCleanupTimerRef.current !== null) {
        window.clearTimeout(sustainedCleanupTimerRef.current);
      }
      if (demoTailTimerRef.current !== null) {
        window.clearTimeout(demoTailTimerRef.current);
      }
      if (countInTimerRef.current !== null) {
        window.clearTimeout(countInTimerRef.current);
      }
      if (completionTimerRef.current !== null) {
        window.clearTimeout(completionTimerRef.current);
      }
      pianoSynth.stopAllNotes();
    };
  }, []);

  useEffect(() => {
    speedRef.current = speed;
    reanchorSpeedRef.current?.(speed);
  }, [speed]);

  useEffect(() => {
    if (!speedMenuOpen) return;
    const handlePointerOutside = (e: PointerEvent) => {
      if (speedMenuRef.current && !speedMenuRef.current.contains(e.target as Node)) {
        setSpeedMenuOpen(false);
      }
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSpeedMenuOpen(false);
      }
    };
    window.addEventListener('pointerdown', handlePointerOutside);
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('pointerdown', handlePointerOutside);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [speedMenuOpen]);

  const activeStep = lesson.steps[activeStepIndex];
  const activeSectionBpm = getEffectiveBpmAtBeat(
    lesson.steps,
    Math.max(0, activeStep ? activeStep.beat : currentBeat),
    lesson.bpm
  );
  const effectiveBpm = Math.max(20, Math.round(activeSectionBpm * speed));
  const speedPct = Math.round(speed * 100);
  const speedEmoji =
    speed <= 0.55 ? '🐢' : speed < 0.95 ? '🐣' : speed >= 1.5 ? '🚀' : speed > 1.05 ? '⚡' : '🎹';

  const [kbMinMidi, kbMaxMidi] = resolveKeyboardRange(lesson.keyRange, settings.keyboardLayoutMode);

  // Reset when lesson changes
  const resetLesson = useCallback(
    (nextMode?: PlayMode) => {
      const m = nextMode ?? playMode;
      const wasAutoPlaying = isPlayingAutoRef.current;
      const stoppingDemo = playModeRef.current === 'demo' && wasAutoPlaying && m !== 'demo';
      if (wasAutoPlaying) {
        pianoSynth.stopAllNotes();
      }
      playModeRef.current = m;
      setPlayMode(m);
      activeStepIndexRef.current = 0;
      setActiveStepIndex(0);
      setDemoHasStruckFirstStep(false);
      syncBeatState(0);
      targetBeatRef.current = 0;
      updateStepStatuses({});
      updatePartialHits([]);
      lastMicAdvanceRef.current = 0;
      lastStepAdvanceRef.current = 0;
      setHitFlashMidis([]);
      sustainedEntriesRef.current = [];
      setSustainedHitMidis([]);
      setWrongFlashMidis([]);
      if (wrongFlashTimerRef.current !== null) {
        window.clearTimeout(wrongFlashTimerRef.current);
        wrongFlashTimerRef.current = null;
      }
      if (hitFlashTimerRef.current !== null) {
        window.clearTimeout(hitFlashTimerRef.current);
        hitFlashTimerRef.current = null;
      }
      if (sustainedCleanupTimerRef.current !== null) {
        window.clearTimeout(sustainedCleanupTimerRef.current);
        sustainedCleanupTimerRef.current = null;
      }
      if (countInTimerRef.current !== null) {
        window.clearTimeout(countInTimerRef.current);
        countInTimerRef.current = null;
      }
      if (completionTimerRef.current !== null) {
        window.clearTimeout(completionTimerRef.current);
        completionTimerRef.current = null;
      }
      if (demoTailTimerRef.current !== null) {
        window.clearTimeout(demoTailTimerRef.current);
        demoTailTimerRef.current = null;
      }
      if (stoppingDemo) {
        // Keep mic paused & blanked briefly when interrupting Demo mid-chord so hall reverb never leaks into Step 0
        pianoSynth.markAudioOutput(550);
        setDemoTailBlanking(true);
        demoTailTimerRef.current = window.setTimeout(() => {
          demoTailTimerRef.current = null;
          setDemoTailBlanking(false);
        }, 480);
      } else {
        setDemoTailBlanking(false);
      }
      setSparkleNotes({});
      prevFallingContactRef.current = EMPTY_MIDIS;
      setFallingContactMidis(EMPTY_MIDIS);
      setExtraIceBurstNotes({});
      lastSparkleMsRef.current.clear();
      streakRef.current = 0;
      setStreak(0);
      maxStreakRef.current = 0;
      hasCompletedRef.current = false;
      wrongAttemptsRef.current = 0;
      setWrongAttempts(0);
      stepMissCountRef.current = 0;
      setStepMissCount(0);
      notesHitCountRef.current = 0;
      setNotesHitCount(0);
      setFeedback(null);
      isPlayingAutoRef.current = false;
      setIsPlayingAuto(false);
      countInRef.current = null;
      setCountIn(null);
      completionStateRef.current = null;
      setCompletionState(null);
      startTimeRef.current = Date.now();
      micListener.resetTracker();
      micListener.setPaused(stoppingDemo);
    },
    [syncBeatState, updatePartialHits, updateStepStatuses]
  );

  useEffect(() => {
    resetLesson(initialPlayMode);
    if (initialPlayMode === 'demo') {
      pianoSynth.unlock();
      const openingBpm = getEffectiveBpmAtBeat(lesson.steps, 0, lesson.bpm);
      const leadIn = computeDemoLeadInBeat(openingBpm, speedRef.current);
      syncBeatState(leadIn);
      setShowTip(false);
      setFeedback({ text: 'Escuchá y mirá las teclas iluminadas 👀🎵', tone: 'info' });
      isPlayingAutoRef.current = true;
      setIsPlayingAuto(true);
    } else {
      setShowTip(true);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lesson.id, initialPlayMode]);

  // Configure expected note / chord detector in micListener synchronously whenever activeStep changes
  // (skipped while MicCalibrationModal is open so the modal controls its own tuner hints)
  useLayoutEffect(() => {
    if (micModalOpen) return;
    const listening = playMode !== 'demo' && !completionState;
    micListener.setExpectedNotes(listening && activeStep ? activeStep.notes.map((n) => n.midi) : null);
    return () => {
      if (!micModalOpen) micListener.setExpectedNotes(null);
    };
  }, [activeStep, playMode, completionState, micModalOpen]);

  // Pause mic during Demo, post-demo reverb tail, Rhythm count-in, OR CelebrationOverlay fanfare
  useEffect(() => {
    const shouldPause =
      (playMode === 'demo' && isPlayingAuto) ||
      demoTailBlanking ||
      countIn !== null ||
      Boolean(completionState);
    micListener.setPaused(shouldPause);
    return () => {
      micListener.setPaused(false);
    };
  }, [playMode, isPlayingAuto, demoTailBlanking, countIn, completionState]);

  // Finish helper (guarded against double-triggering)
  const triggerLessonComplete = useCallback(
    (finalHits: number, finalWrong: number, finalMaxStreak: number) => {
      if (hasCompletedRef.current) return;
      hasCompletedRef.current = true;
      micListener.setPaused(true);

      const totalExpected = lesson.steps.length;
      const denom = Math.max(totalExpected, finalHits + finalWrong);
      const accuracy = Math.max(40, Math.min(100, Math.round((finalHits / Math.max(1, denom)) * 100)));
      const durationSeconds = Math.max(5, Math.round((Date.now() - startTimeRef.current) / 1000));
      const bestStreakFinal = Math.max(finalMaxStreak, maxStreakRef.current);

      const rawResult = onComplete({
        accuracy,
        maxStreak: bestStreakFinal,
        notesHit: finalHits,
        durationSeconds
      });
      const summary = normalizeRewardSummary(rawResult);

      setIsPlayingAuto(false);
      setCompletionState({ summary, accuracy, maxStreak: bestStreakFinal });
    },
    [lesson.steps.length, onComplete]
  );

  // Smooth Wait Mode glide animation (0 React re-renders per frame via playbackClock; syncs state on settle)
  useEffect(() => {
    if (playMode !== 'wait') return;
    targetBeatRef.current = activeStep ? activeStep.beat : beatRef.current;

    let raf = 0;
    const animate = () => {
      const diff = targetBeatRef.current - beatRef.current;
      if (Math.abs(diff) > 0.005) {
        notifyBeat(beatRef.current + diff * 0.18);
        raf = requestAnimationFrame(animate);
      } else if (beatRef.current !== targetBeatRef.current) {
        syncBeatState(targetBeatRef.current);
      }
    };
    raf = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(raf);
  }, [activeStep, playMode, notifyBeat, syncBeatState]);

  // Trigger strike bursts for Kassia grey-ice fire (demo note attacks & direct key presses)
  const triggerExtraIceBursts = useCallback((midis: number[]) => {
    if (midis.length === 0) return;
    setExtraIceBurstNotes((prev) => {
      const next = { ...prev };
      for (const m of midis) {
        next[m] = (next[m] ?? 0) + 1;
      }
      return next;
    });
  }, []);

  // Rhythm & Demo continuous playback loop:
  // - Audio-clock-anchored (AudioContext.currentTime with seamless wall-clock fallback)
  // - 0 React setCurrentBeat re-renders/frame (notifies playbackClock subscribers directly)
  // - O(1) audio lookahead cursor (120ms ahead) + O(1) visual playhead cursor
  useEffect(() => {
    if (!isPlayingAuto || (playMode !== 'rhythm' && playMode !== 'demo')) return;
    if (countIn !== null) return;

    const steps = lesson.steps;
    const lastStep = steps[steps.length - 1];
    const endBeat = lastStep ? lastStep.beat + lastStep.duration + 0.5 : 4;
    const beatsPerBar = lesson.timeSignature[0] || 4;
    const pickupBeats = lesson.pickupBeats ?? 0;

    const readClock = (): { kind: 'audio' | 'wall'; sec: number } => {
      const audioSec = pianoSynth.getRunningAudioTime();
      if (audioSec !== null) return { kind: 'audio', sec: audioSec };
      return { kind: 'wall', sec: performance.now() / 1000 };
    };

    const initialClock = readClock();
    let clockKind: 'audio' | 'wall' = initialClock.kind;
    let lastSampleSec = initialClock.sec;
    const tempoEvents: Array<{ beat: number; bpm: number }> = [];
    for (let i = 0; i < steps.length; i++) {
      const t = steps[i].tempo;
      if (typeof t === 'number' && Number.isFinite(t) && t > 0) {
        tempoEvents.push({ beat: steps[i].beat, bpm: t });
      }
    }
    const openingBpm = getEffectiveBpmAtBeat(steps, Math.max(0, beatRef.current), lesson.bpm);
    let activeSpeed = speedRef.current;
    let anchor: PlaybackTimeAnchor = {
      anchorSec: initialClock.sec,
      anchorBeat: beatRef.current,
      beatsPerSec: (openingBpm * activeSpeed) / 60
    };
    let tempoCursor = findFirstStepIndexAtOrAfter(tempoEvents, beatRef.current + 1e-6);

    const advanceTempoBoundaries = (nowSec: number) => {
      while (tempoCursor < tempoEvents.length) {
        const te = tempoEvents[tempoCursor];
        const bNow = computeAnchoredBeat(anchor, nowSec);
        if (bNow + 1e-6 < te.beat) break;
        const boundarySec = beatToAudioTime(anchor, te.beat);
        anchor = {
          anchorSec: boundarySec,
          anchorBeat: te.beat,
          beatsPerSec: (te.bpm * activeSpeed) / 60
        };
        tempoCursor++;
      }
    };

    const getBpsAtBeatFast = (targetBeat: number): number => {
      if (tempoEvents.length === 0) return anchor.beatsPerSec;
      let sectionBpm = lesson.bpm;
      for (let i = 0; i < tempoEvents.length; i++) {
        if (tempoEvents[i].beat > targetBeat + 1e-6) break;
        sectionBpm = tempoEvents[i].bpm;
      }
      return (sectionBpm * activeSpeed) / 60;
    };

    const beatToScheduledTime = (targetBeat: number): number => {
      if (tempoEvents.length === 0 || targetBeat <= anchor.anchorBeat) {
        return beatToAudioTime(anchor, targetBeat);
      }
      let curBeat = anchor.anchorBeat;
      let curSec = anchor.anchorSec;
      let curBps = anchor.beatsPerSec;
      for (let i = tempoCursor; i < tempoEvents.length; i++) {
        const te = tempoEvents[i];
        if (te.beat > targetBeat) break;
        if (te.beat > curBeat) {
          curSec += (te.beat - curBeat) / curBps;
          curBeat = te.beat;
        }
        curBps = (te.bpm * activeSpeed) / 60;
      }
      return curSec + (targetBeat - curBeat) / curBps;
    };

    let audioCursor = findFirstStepIndexAtOrAfter(steps, beatRef.current);
    let visualCursor = audioCursor;
    let pendingAudioSteps: Array<{ idx: number; startAt: number }> = [];
    let lastScheduledMetBeat = computeInitialLastScheduledMetBeat(beatRef.current);
    let pendingMetClicks: Array<{ beat: number; startAt: number }> = [];
    let finished = false;
    let raf = 0;
    let schedulerInterval: number | null = null;

    const sampleClock = (): number => {
      const cur = readClock();
      if (cur.kind !== clockKind) {
        const currentSectionBpm = getEffectiveBpmAtBeat(
          steps,
          Math.max(0, beatRef.current),
          lesson.bpm
        );
        anchor = {
          anchorSec: cur.sec,
          anchorBeat: beatRef.current,
          beatsPerSec: (currentSectionBpm * activeSpeed) / 60
        };
        tempoCursor = findFirstStepIndexAtOrAfter(tempoEvents, beatRef.current + 1e-6);
        lastSampleSec = cur.sec;
        clockKind = cur.kind;
        return cur.sec;
      }
      anchor = clampPlaybackClockJump(anchor, lastSampleSec, cur.sec);
      lastSampleSec = cur.sec;
      advanceTempoBoundaries(cur.sec);
      return cur.sec;
    };

    const scheduleAudio = (nowSec: number) => {
      if (finished) return;
      const b = computeAnchoredBeat(anchor, nowSec);
      const lookaheadBeats =
        clockKind === 'audio' ? DEMO_AUDIO_LOOKAHEAD_SEC * anchor.beatsPerSec : 0;
      const horizonBeat = b + lookaheadBeats;

      // Schedule metronome clicks aligned to bar downbeats after any pickup/anacrusis
      if (metronomeEnabledRef.current) {
        let nextMetBeat = Math.max(0, lastScheduledMetBeat + 1);
        const maxMetBeat = Math.floor(horizonBeat);
        while (nextMetBeat <= maxMetBeat && nextMetBeat < endBeat) {
          const clickAt =
            clockKind === 'audio' ? beatToScheduledTime(nextMetBeat) : undefined;
          const metBeatInBar =
            (((nextMetBeat - pickupBeats) % beatsPerBar) + beatsPerBar) % beatsPerBar;
          pianoSynth.playMetronomeClick(Math.abs(metBeatInBar) < 0.02, clickAt);
          if (clickAt !== undefined) {
            pendingMetClicks.push({ beat: nextMetBeat, startAt: clickAt });
          }
          lastScheduledMetBeat = nextMetBeat;
          nextMetBeat++;
        }
        if (pendingMetClicks.length > 8) {
          pendingMetClicks = pendingMetClicks.filter((m) => m.startAt >= nowSec - 0.05);
        }
      } else {
        lastScheduledMetBeat = Math.max(lastScheduledMetBeat, Math.floor(b));
      }

      if (playMode !== 'demo') return;

      // O(1) amortized audio lookahead scheduling for Demo notes
      while (audioCursor < steps.length && steps[audioCursor].beat <= horizonBeat) {
        const st = steps[audioCursor];
        const stepBps = getBpsAtBeatFast(st.beat);
        const barDurSec = beatsPerBar / stepBps;
        const startAt = clockKind === 'audio' ? beatToScheduledTime(st.beat) : undefined;
        const beatInBar =
          (((st.beat - pickupBeats) % beatsPerBar) + beatsPerBar) % beatsPerBar;
        const isDownbeat = Math.abs(beatInBar) < 0.02;
        const durSec = Math.max(0.06, (st.duration / stepBps) * 0.94);
        const expressiveVel = st.velocity ?? (isDownbeat ? 0.78 : 0.68);
        const autoPedal =
          st.pedal ?? (isDownbeat && st.notes.some((n) => n.midi < 57) && beatsPerBar === 3);
        const pedalBarDurSec = autoPedal
          ? computePedalBarDurSec(steps, audioCursor, beatsPerBar, stepBps, pickupBeats)
          : barDurSec;
        pianoSynth.playChord(
          st.notes.map((n) => n.midi),
          durSec,
          expressiveVel,
          false,
          {
            pedal: autoPedal,
            staccato: st.staccato,
            barDurSec: pedalBarDurSec,
            startAt
          }
        );
        if (startAt !== undefined) {
          pendingAudioSteps.push({ idx: audioCursor, startAt });
        }
        audioCursor++;
      }

      if (pendingAudioSteps.length > 16) {
        pendingAudioSteps = pendingAudioSteps.filter((item) => item.startAt >= nowSec - 0.05);
      }
    };

    reanchorSpeedRef.current = (nextSpeed: number) => {
      if (finished) return;
      const nowSec = sampleClock();
      const currentB = computeAnchoredBeat(anchor, nowSec);
      activeSpeed = nextSpeed;
      const sectionBpm = getEffectiveBpmAtBeat(steps, Math.max(0, currentB), lesson.bpm);
      anchor = reanchorPlaybackSpeed(anchor, nowSec, (sectionBpm * activeSpeed) / 60);
      notifyBeat(currentB);

      if (clockKind === 'audio') {
        const cutoff = nowSec + 0.005;
        pianoSynth.cancelScheduledNotes(cutoff);

        if (playMode === 'demo') {
          let rewindIdx = audioCursor;
          const kept: Array<{ idx: number; startAt: number }> = [];
          for (const item of pendingAudioSteps) {
            if (item.startAt >= cutoff) {
              if (item.idx < rewindIdx) rewindIdx = item.idx;
            } else {
              kept.push(item);
            }
          }
          pendingAudioSteps = kept;
          audioCursor = rewindIdx;
        }

        let rewindMet = lastScheduledMetBeat;
        const keptMet: Array<{ beat: number; startAt: number }> = [];
        for (const m of pendingMetClicks) {
          if (m.startAt >= cutoff) {
            if (m.beat - 1 < rewindMet) rewindMet = m.beat - 1;
          } else {
            keptMet.push(m);
          }
        }
        pendingMetClicks = keptMet;
        lastScheduledMetBeat = rewindMet;

        scheduleAudio(nowSec);
      }
    };

    const tick = () => {
      if (finished) return;
      const nowSec = sampleClock();
      const b = computeAnchoredBeat(anchor, nowSec);
      notifyBeat(b);
      scheduleAudio(nowSec);

      if (playMode === 'demo') {
        let latestIdx = -1;
        const attackedMidis: number[] = [];
        while (visualCursor < steps.length && steps[visualCursor].beat <= b) {
          latestIdx = visualCursor;
          for (const n of steps[visualCursor].notes) {
            attackedMidis.push(n.midi);
          }
          visualCursor++;
        }
        if (latestIdx !== -1) {
          activeStepIndexRef.current = latestIdx;
          setActiveStepIndex(latestIdx);
          setDemoHasStruckFirstStep(true);
          setHitFlashMidis(steps[latestIdx].notes.map((n) => n.midi));
          if (attackedMidis.length > 0) {
            triggerExtraIceBursts(attackedMidis);
          }
        }

        if (b >= endBeat) {
          finished = true;
          if (schedulerInterval !== null) {
            window.clearInterval(schedulerInterval);
            schedulerInterval = null;
          }
          syncBeatState(endBeat);
          setIsPlayingAuto(false);
          setHitFlashMidis([]);
          // Let the final pedaled Demo chord + concert-hall reverb finish decaying before unpausing mic
          pianoSynth.markAudioOutput(550);
          setDemoTailBlanking(true);
          if (demoTailTimerRef.current !== null) {
            window.clearTimeout(demoTailTimerRef.current);
          }
          demoTailTimerRef.current = window.setTimeout(() => {
            demoTailTimerRef.current = null;
            setDemoTailBlanking(false);
          }, 480);
          setFeedback({ text: '¡Ahora te toca a vos en Modo Espera o Ritmo! 🎹💜', tone: 'info' });
          return;
        }
      } else if (playMode === 'rhythm') {
        // Advance missed steps only when playhead actually moves > 0.65 beats past current step
        const currIdx = activeStepIndexRef.current;
        if (currIdx < steps.length && b > steps[currIdx].beat + 0.65) {
          let idx = currIdx;
          const missedIds: string[] = [];
          while (idx < steps.length && b > steps[idx].beat + 0.65) {
            missedIds.push(steps[idx].id);
            idx++;
          }
          activeStepIndexRef.current = idx;
          setActiveStepIndex(idx);
          updateStepStatuses((prev) => {
            let changed = false;
            const next = { ...prev };
            for (const id of missedIds) {
              if (next[id] !== 'hit' && next[id] !== 'missed') {
                next[id] = 'missed';
                changed = true;
              }
            }
            return changed ? next : prev;
          });
          streakRef.current = 0;
          setStreak(0);
          stepMissCountRef.current = 0;
          setStepMissCount(0);
          updatePartialHits([]);
          lastStepAdvanceRef.current = performance.now();
          if (!micModalOpenRef.current) {
            const nextStep = steps[idx];
            micListener.setExpectedNotes(nextStep ? nextStep.notes.map((n) => n.midi) : null);
          }
        }

        if (b >= endBeat) {
          finished = true;
          if (schedulerInterval !== null) {
            window.clearInterval(schedulerInterval);
            schedulerInterval = null;
          }
          syncBeatState(endBeat);
          const prevStatuses = stepStatusesRef.current;
          const nextStatuses: Record<string, 'pending' | 'hit' | 'missed'> = { ...prevStatuses };
          let changed = false;
          for (const st of steps) {
            if (nextStatuses[st.id] !== 'hit' && nextStatuses[st.id] !== 'missed') {
              nextStatuses[st.id] = 'missed';
              changed = true;
            }
          }
          if (changed) {
            updateStepStatuses(nextStatuses);
          }
          const hits = Object.values(nextStatuses).filter((v) => v === 'hit').length;
          const misses = steps.length - hits;
          if (completionTimerRef.current !== null) {
            window.clearTimeout(completionTimerRef.current);
          }
          completionTimerRef.current = window.setTimeout(() => {
            completionTimerRef.current = null;
            triggerLessonComplete(hits, misses, maxStreakRef.current);
          }, 50);
          return;
        }
      }

      raf = requestAnimationFrame(tick);
    };

    // Prime initial lookahead window and run backup audio scheduler during Demo & Rhythm so audio/metronome stay rock-solid
    scheduleAudio(initialClock.sec);
    if (playMode === 'demo' || playMode === 'rhythm') {
      schedulerInterval = window.setInterval(() => {
        if (finished) return;
        const nowSec = sampleClock();
        scheduleAudio(nowSec);
      }, 40);
    }
    raf = requestAnimationFrame(tick);

    return () => {
      finished = true;
      reanchorSpeedRef.current = null;
      cancelAnimationFrame(raf);
      if (schedulerInterval !== null) {
        window.clearInterval(schedulerInterval);
      }
      pianoSynth.cancelScheduledNotes();
    };
  }, [
    countIn,
    demoSeekNonce,
    isPlayingAuto,
    lesson.bpm,
    lesson.pickupBeats,
    lesson.steps,
    lesson.timeSignature,
    notifyBeat,
    playMode,
    syncBeatState,
    triggerExtraIceBursts,
    triggerLessonComplete,
    updatePartialHits,
    updateStepStatuses
  ]);

  const lessonEndBeat = useMemo(() => {
    const last = lesson.steps[lesson.steps.length - 1];
    return last ? last.beat + last.duration + 0.5 : 4;
  }, [lesson.steps]);

  // Start Rhythm or Demo with smooth lead-in / count-in
  const startAutoMode = useCallback(
    (mode: 'rhythm' | 'demo') => {
      pianoSynth.unlock();
      resetLesson(mode);
      setShowTip(false);

      if (mode === 'demo') {
        const openingBpm = getEffectiveBpmAtBeat(lesson.steps, 0, lesson.bpm);
        const leadIn = computeDemoLeadInBeat(openingBpm, speedRef.current);
        syncBeatState(leadIn);
        isPlayingAutoRef.current = true;
        setIsPlayingAuto(true);
        setFeedback({ text: 'Escuchá y mirá las teclas iluminadas 👀🎵', tone: 'info' });
        return;
      }

      // 4-beat count-in for Rhythm mode
      const beatsCount = lesson.timeSignature[0] || 4;
      const openingBpm = getEffectiveBpmAtBeat(lesson.steps, 0, lesson.bpm);
      const beatMs = (60 / (openingBpm * speedRef.current)) * 1000;
      syncBeatState(-beatsCount);
      countInRef.current = beatsCount;
      setCountIn(beatsCount);
      isPlayingAutoRef.current = true;
      setIsPlayingAuto(true);

      let step = 0;
      const runCount = () => {
        if (step < beatsCount) {
          countInRef.current = step + 1;
          setCountIn(step + 1);
          pianoSynth.playMetronomeClick(step === 0);
          step++;
          countInTimerRef.current = window.setTimeout(runCount, beatMs);
        } else {
          countInTimerRef.current = null;
          countInRef.current = null;
          setCountIn(null);
          syncBeatState(-0.15);
        }
      };
      runCount();
    },
    [lesson.bpm, lesson.steps, lesson.timeSignature, resetLesson, syncBeatState]
  );

  const toggleDemoPause = useCallback(() => {
    if (playModeRef.current !== 'demo') {
      startAutoMode('demo');
      return;
    }
    if (isPlayingAutoRef.current) {
      pianoSynth.stopAllNotes();
      syncBeatState(beatRef.current);
      setHitFlashMidis([]);
      pianoSynth.markAudioOutput(550);
      setDemoTailBlanking(true);
      if (demoTailTimerRef.current !== null) {
        window.clearTimeout(demoTailTimerRef.current);
      }
      demoTailTimerRef.current = window.setTimeout(() => {
        demoTailTimerRef.current = null;
        setDemoTailBlanking(false);
      }, 480);
      isPlayingAutoRef.current = false;
      setIsPlayingAuto(false);
      setFeedback({
        text: 'Demo en pausa ⏸️ Tocá Seguir, tocá la barra para saltar o elegí Modo Espera 💜',
        tone: 'info'
      });
      return;
    }

    if (beatRef.current >= lessonEndBeat - 0.1) {
      startAutoMode('demo');
      return;
    }

    pianoSynth.unlock();
    if (demoTailTimerRef.current !== null) {
      window.clearTimeout(demoTailTimerRef.current);
      demoTailTimerRef.current = null;
    }
    setDemoTailBlanking(false);
    isPlayingAutoRef.current = true;
    setIsPlayingAuto(true);
    setFeedback({ text: 'Escuchá y mirá las teclas iluminadas 👀🎵', tone: 'info' });
  }, [lessonEndBeat, startAutoMode, syncBeatState]);

  const seekDemoToStep = useCallback(
    (targetIdx: number) => {
      if (playModeRef.current !== 'demo' || lesson.steps.length === 0) return;
      const clampedIdx = Math.max(0, Math.min(lesson.steps.length - 1, targetIdx));
      const targetBeat = lesson.steps[clampedIdx]?.beat ?? 0;
      if (
        activeStepIndexRef.current === clampedIdx &&
        Math.abs(beatRef.current - targetBeat) < 1e-6 &&
        demoHasStruckFirstStep
      ) {
        return;
      }
      pianoSynth.unlock();
      pianoSynth.stopAllNotes();
      activeStepIndexRef.current = clampedIdx;
      setActiveStepIndex(clampedIdx);
      setDemoHasStruckFirstStep(true);
      setHitFlashMidis([]);
      syncBeatState(targetBeat);
      if (!isPlayingAutoRef.current) {
        setFeedback({
          text: `Paso ${clampedIdx + 1} / ${lesson.steps.length} · Tocá Seguir para escuchar desde acá 🎵`,
          tone: 'info'
        });
      }
      setDemoSeekNonce((n) => n + 1);
    },
    [demoHasStruckFirstStep, lesson.steps, syncBeatState]
  );

  // Trigger sparkle bursts on specific MIDI keys
  const triggerKeySparkles = useCallback((midis: number[]) => {
    const nowMs = performance.now();
    for (const m of midis) {
      lastSparkleMsRef.current.set(m, nowMs);
    }
    setSparkleNotes((prev) => {
      const next = { ...prev };
      for (const m of midis) {
        next[m] = (next[m] ?? 0) + 1;
      }
      return next;
    });
  }, []);

  // Evaluate any note(s) played (by Mic, Touch Piano, USB MIDI, or PC Keyboard)
  const evaluatePlayedMidis = useCallback(
    (
      playedMidis: number[],
      source: 'mic' | 'midi' | 'touch' | 'keyboard' = 'touch',
      timestampMs?: number
    ) => {
      if (playedMidis.length === 0) return;
      const livePlayMode = playModeRef.current;
      if (completionStateRef.current || livePlayMode === 'demo') return;
      if (livePlayMode === 'rhythm' && (!isPlayingAutoRef.current || countInRef.current !== null)) {
        return;
      }
      const liveStepIdx = activeStepIndexRef.current;
      const step = lesson.steps[liveStepIdx];
      if (!step) return;
      if (livePlayMode === 'rhythm' && !isWithinRhythmHitWindow(beatRef.current, step.beat)) {
        return;
      }

      const nowMs = performance.now();
      const capturedAtMs = timestampMs || nowMs;
      const activeNow = liveActiveMidisRef.current;
      const visibleSustained = getVisibleSustainedMidis(sustainedEntriesRef.current, nowMs);
      const sustainedActiveMidis = Array.from(new Set([...activeNow, ...visibleSustained]));
      const heldAnchorMidis = getVisibleSustainedMidis(
        sustainedEntriesRef.current.filter((entry) => entry.isPlayedMidi),
        nowMs
      );
      const previousStepMidis =
        liveStepIdx > 0 ? lesson.steps[liveStepIdx - 1].notes.map((n) => n.midi) : [];
      const chordWindowMs = chordWindowMsRef.current;
      const targetMidisList = step.notes.map((n) => n.midi);
      const effectivePlayedMidis = filterOctaveLenientHarmonicGhosts({
        playedMidis,
        targetMidis: targetMidisList,
        sustainedEntries: sustainedEntriesRef.current,
        activeMidis: sustainedActiveMidis,
        octaveLenient: settings.octaveLenient,
        source,
        nowMs,
        partialHits: partialHitsRef.current
      });
      if (effectivePlayedMidis.length === 0) return;

      const { hits, currentHits, complete } = matchChordNotes({
        playedMidis: effectivePlayedMidis,
        targetMidis: targetMidisList,
        previous: partialHitsRef.current,
        activeMidis: sustainedActiveMidis,
        octaveLenient: settings.octaveLenient,
        source,
        capturedAtMs,
        chordWindowMs,
        previousStepMidis,
        heldAnchorMidis
      });

      if (currentHits.length > 0) {
        // Clear any lingering wrong-key flash immediately on hit
        setWrongFlashMidis([]);
        if (wrongFlashTimerRef.current !== null) {
          window.clearTimeout(wrongFlashTimerRef.current);
          wrongFlashTimerRef.current = null;
        }

        const nextSustainedEntries = recordSustainedHits(
          sustainedEntriesRef.current,
          currentHits,
          activeNow,
          nowMs
        );

        if (!complete) {
          updatePartialHits(hits);
          syncSustainedState(nextSustainedEntries, activeNow, nowMs);
          triggerKeySparkles(currentHits.map((hit) => hit.targetMidi));
          const missing = targetMidisList.filter((m) => !hits.some((hit) => hit.targetMidi === m));
          const capturedLabel = hits.map((hit) => midiToSolfege(hit.targetMidi, true)).join(' + ');
          const missingLabel = missing.map((m) => midiToSolfege(m, true)).join(' + ');
          setFeedback({
            text: `¡Bien ${capturedLabel}! Falta ${missingLabel} 🎹`,
            tone: 'info'
          });
          return;
        }

        // Complete step HIT!
        const nextStreak = streakRef.current + 1;
        streakRef.current = nextStreak;
        const nextMaxStreak = Math.max(maxStreakRef.current, nextStreak);
        maxStreakRef.current = nextMaxStreak;
        const nextHits = notesHitCountRef.current + 1;
        notesHitCountRef.current = nextHits;
        stepMissCountRef.current = 0;

        const hitMidisList = targetMidisList;
        updateStepStatuses((prev) => ({ ...prev, [step.id]: 'hit' }));
        updatePartialHits([]);
        setHitFlashMidis(
          Array.from(new Set([...hitMidisList, ...hits.map((p) => p.playedMidi)]))
        );
        // Merge sustained hits rather than wiping previously held left-hand bass notes
        syncSustainedState(nextSustainedEntries, activeNow, nowMs);
        triggerKeySparkles(hitMidisList);
        if (hitFlashTimerRef.current !== null) {
          window.clearTimeout(hitFlashTimerRef.current);
        }
        hitFlashTimerRef.current = window.setTimeout(() => {
          setHitFlashMidis([]);
          hitFlashTimerRef.current = null;
        }, 300);

        setStreak(nextStreak);
        setNotesHitCount(nextHits);
        setStepMissCount(0);

        if (nextStreak >= 10 && nextStreak % 5 === 0) {
          setFeedback({
            text: `¡Modo Super-Miau x${nextStreak}, ${settings.studentName}! 🐾✨`,
            tone: 'ok'
          });
        } else if (nextStreak > 0 && nextStreak % 5 === 0) {
          setFeedback({
            text: `¡Racha x${nextStreak}, ${settings.studentName}! 🐾💜`,
            tone: 'ok'
          });
        } else {
          const phrase = PRAISE_PHRASES[nextHits % PRAISE_PHRASES.length];
          const label = hitMidisList.map((m) => midiToSolfege(m)).join(' + ');
          setFeedback({ text: `${phrase} (${label})`, tone: 'ok' });
        }

        const nextIndex = liveStepIdx + 1;
        if (source === 'mic') lastMicAdvanceRef.current = capturedAtMs;
        lastStepAdvanceRef.current = nowMs;
        // Update expectedNotes synchronously before React re-renders so the very next audio frame sees the new target
        if (!micModalOpenRef.current) {
          const nextStep = lesson.steps[nextIndex];
          micListener.setExpectedNotes(nextStep ? nextStep.notes.map((n) => n.midi) : null);
        }
        if (nextIndex >= lesson.steps.length) {
          activeStepIndexRef.current = nextIndex;
          setActiveStepIndex(nextIndex);
          if (livePlayMode === 'wait') {
            if (completionTimerRef.current !== null) {
              window.clearTimeout(completionTimerRef.current);
            }
            const capturedWrong = wrongAttemptsRef.current;
            completionTimerRef.current = window.setTimeout(() => {
              completionTimerRef.current = null;
              triggerLessonComplete(nextHits, capturedWrong, nextMaxStreak);
            }, 320);
          }
        } else {
          activeStepIndexRef.current = nextIndex;
          setActiveStepIndex(nextIndex);
        }
      } else {
        // Ignore residual mic triggers from still-sustained correct keys, their overtones, post-advance grace,
        // or brief transient interference right after capturing a valid partial chord hit
        if (
          shouldSuppressWrongMicTrigger({
            playedMidis: effectivePlayedMidis,
            sustainedEntries: sustainedEntriesRef.current,
            activeMidis: sustainedActiveMidis,
            lastStepAdvanceMs: lastStepAdvanceRef.current,
            nowMs,
            source,
            partialHits: partialHitsRef.current
          })
        ) {
          return;
        }
        // Simply Piano style: highlight every key she actually played (even when wrong!)
        const midi = effectivePlayedMidis[0];
        setWrongFlashMidis(effectivePlayedMidis);
        if (wrongFlashTimerRef.current !== null) {
          window.clearTimeout(wrongFlashTimerRef.current);
        }
        wrongFlashTimerRef.current = window.setTimeout(() => {
          setWrongFlashMidis([]);
          wrongFlashTimerRef.current = null;
        }, 750);

        // Gentle empathetic directional coaching (never harsh!)
        const nextStepMisses = stepMissCountRef.current + 1;
        stepMissCountRef.current = nextStepMisses;
        const nextWrong = wrongAttemptsRef.current + 1;
        wrongAttemptsRef.current = nextWrong;
        setWrongAttempts(nextWrong);
        setStepMissCount(nextStepMisses);
        // Only reset streak when she is not actively holding a valid partial hit of this chord
        if (hits.length === 0) {
          streakRef.current = 0;
          setStreak(0);
        }

        const targetMidi = pickCoachingTargetMidi(midi, targetMidisList, hits);
        const isSameNoteWrongOctave = ((midi % 12) + 12) % 12 === ((targetMidi % 12) + 12) % 12;
        const dirHint =
          midi < targetMidi
            ? isSameNoteWrongOctave
              ? 'una octava más a la derecha →'
              : 'un pasito más a la derecha →'
            : isSameNoteWrongOctave
              ? 'una octava más a la izquierda ←'
              : 'un pasito más a la izquierda ←';

        if (isSameNoteWrongOctave) {
          setFeedback({
            text: `¡Esa es ${midiToSolfege(midi, true)}! Buscamos ${midiToSolfege(targetMidi, true)} (${dirHint})`,
            tone: 'hint'
          });
        } else if (nextStepMisses >= 3) {
          setFeedback({
            text: `${pickEncouragePhrase(settings.studentName, liveStepIdx + nextStepMisses)} Tocaste ${midiToSolfege(midi, true)} · Buscamos ${midiToSolfege(targetMidi, true)} (${dirHint})`,
            tone: 'hint'
          });
        } else {
          setFeedback({
            text: `Casi 🐱 Escuché ${midiToSolfege(midi, true)} · Probá ${midiToSolfege(targetMidi, true)} (${dirHint})`,
            tone: 'hint'
          });
        }
      }
    },
    [
      lesson.steps,
      settings.octaveLenient,
      settings.studentName,
      syncSustainedState,
      triggerKeySparkles,
      triggerLessonComplete,
      updatePartialHits,
      updateStepStatuses
    ]
  );

  const evaluatePlayedMidi = useCallback(
    (midi: number, source: 'touch' | 'keyboard' = 'touch') => evaluatePlayedMidis([midi], source),
    [evaluatePlayedMidis]
  );

  const evaluatePlayedMidiRef = useRef(evaluatePlayedMidi);
  const enableGuidePianoRef = useRef(settings.enableGuidePianoOnTouch);
  evaluatePlayedMidiRef.current = evaluatePlayedMidi;
  enableGuidePianoRef.current = settings.enableGuidePianoOnTouch;

  const handleKeyboardKeyPress = useCallback((midi: number) => {
    pianoSynth.unlock();
    if (enableGuidePianoRef.current) {
      pianoSynth.playNote(midi, 0.9, 0.76, true);
    }
    evaluatePlayedMidiRef.current(midi, 'touch');
  }, []);

  // React to live microphone / MIDI note triggers (drains queued batches so rapid/chord triggers are never dropped)
  useEffect(() => {
    const unseen = extractUnprocessedTriggers(lastTriggeredNote, lastSeqRef.current);
    if (unseen.length === 0) return;
    const groups = groupLessonTriggers(unseen, lastMicAdvanceRef.current);
    const first = groups[0];
    lastSeqRef.current = groups.length > 1 ? first.maxSeq : unseen[unseen.length - 1].seq;
    if (!first) return;
    evaluatePlayedMidis(first.midis, first.source ?? 'mic', first.timestampMs);
    if (groups.length > 1) {
      setTriggerDrainTick((t) => t + 1);
    }
  }, [lastTriggeredNote, evaluatePlayedMidis, triggerDrainTick]);

  // Reconcile sustained hit protection with release hysteresis (never wipes on 1-frame activeMidis dips
  // and never latches unconfirmed raw activeMidis blips into 480ms coral wrong-flashes)
  useEffect(() => {
    const active = livePitch?.activeMidis ?? [];
    liveActiveMidisRef.current = active;
    if (sustainedEntriesRef.current.length === 0) return;
    const nowMs = performance.now();
    const nextEntries = reconcileSustainedHits(sustainedEntriesRef.current, active, nowMs);
    syncSustainedState(nextEntries, active, nowMs);
  }, [livePitch, syncSustainedState]);

  // PC Keyboard support for quick testing on desktop + Spacebar pause/resume in Demo mode
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.repeat || e.metaKey || e.ctrlKey || e.altKey || micModalOpenRef.current) return;
      if (
        e.target instanceof HTMLElement &&
        (e.target.isContentEditable ||
          e.target.tagName === 'INPUT' ||
          e.target.tagName === 'TEXTAREA' ||
          e.target.tagName === 'SELECT')
      ) {
        return;
      }
      if (
        playModeRef.current === 'demo' &&
        e.code === 'Space' &&
        !(e.target instanceof HTMLButtonElement)
      ) {
        e.preventDefault();
        toggleDemoPause();
        return;
      }
      const midi = PC_KEY_MAP[e.key.toLowerCase()];
      if (midi !== undefined) {
        pianoSynth.unlock();
        pianoSynth.playNote(midi, 0.85, 0.76, true);
        evaluatePlayedMidi(midi, 'keyboard');
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [evaluatePlayedMidi, toggleDemoPause]);

  const highlightedHits = useMemo(
    () =>
      partialHits.length
        ? partialHits.flatMap((hit) => [hit.targetMidi, hit.playedMidi])
        : hitFlashMidis,
    [partialHits, hitFlashMidis]
  );
  const hitStepCount = useMemo(
    () => Object.values(stepStatuses).filter((s) => s === 'hit').length,
    [stepStatuses]
  );
  const progressPct = useMemo(
    () =>
      computeLessonProgressPct({
        playMode,
        totalSteps: lesson.steps.length,
        activeStepIndex,
        isPlayingAuto,
        currentBeat,
        lessonEndBeat,
        demoHasStruckFirstStep,
        hitStepCount
      }),
    [
      playMode,
      lesson.steps.length,
      activeStepIndex,
      isPlayingAuto,
      currentBeat,
      lessonEndBeat,
      demoHasStruckFirstStep,
      hitStepCount
    ]
  );
  const isPlayingClock = isPlayingAuto && countIn === null;
  const stableHeardMidis = livePitch?.activeMidis ?? EMPTY_MIDIS;
  const kassiaIceFire = settings.kassiaIceFire ?? true;

  // Track live falling-note contact MIDIs from playbackClock in Demo/Rhythm mode (0 per-frame renders; clears when paused or in Wait mode)
  useEffect(() => {
    if (!isPlayingClock || (playMode !== 'demo' && playMode !== 'rhythm')) {
      if (prevFallingContactRef.current.length > 0) {
        prevFallingContactRef.current = EMPTY_MIDIS;
        setFallingContactMidis(EMPTY_MIDIS);
      }
      return;
    }

    const syncContact = (liveBeat: number) => {
      const next = getFallingContactMidis(lesson.steps, liveBeat).sort((a, b) => a - b);
      const prev = prevFallingContactRef.current;
      if (next.length === prev.length && next.every((m, idx) => m === prev[idx])) {
        return;
      }
      const resolved = next.length > 0 ? next : EMPTY_MIDIS;
      prevFallingContactRef.current = resolved;
      setFallingContactMidis(resolved);
    };

    syncContact(playbackClock.getBeat());
    return playbackClock.subscribe(syncContact);
  }, [isPlayingClock, playMode, lesson.steps, playbackClock]);

  const demoMidis = useMemo(
    () => (playMode === 'demo' && isPlayingClock ? fallingContactMidis : EMPTY_MIDIS),
    [playMode, isPlayingClock, fallingContactMidis]
  );

  const liveHeardMidis = useMemo(
    () =>
      livePitch?.activeMidis && livePitch.activeMidis.length > 0
        ? livePitch.activeMidis
        : livePitch
          ? [livePitch.midi]
          : EMPTY_MIDIS,
    [livePitch]
  );

  const visualWrongSet = useMemo(() => {
    if (playMode === 'demo') return new Set<number>();
    if (wrongFlashMidis.length === 0 && liveHeardMidis.length === 0) {
      return new Set<number>();
    }
    return computeVisualWrongMidis({
      wrongMidi: null,
      wrongMidis: wrongFlashMidis,
      targetMidis: (activeStep?.notes ?? []).map((n) => n.midi),
      heardMidis: liveHeardMidis,
      hitMidis: highlightedHits,
      sustainedHitMidis,
      octaveLenient: settings.octaveLenient
    });
  }, [
    playMode,
    wrongFlashMidis,
    liveHeardMidis,
    activeStep,
    highlightedHits,
    sustainedHitMidis,
    settings.octaveLenient
  ]);

  const iceFireActiveMidis = useMemo(() => {
    if (!kassiaIceFire) return EMPTY_MIDIS;
    const active = new Set<number>();
    for (const m of pressedMidis) {
      if (!visualWrongSet.has(m)) active.add(m);
    }
    if (playMode !== 'demo') {
      for (const m of highlightedHits) active.add(m);
      for (const m of sustainedHitMidis) active.add(m);
    }
    for (const m of demoMidis) active.add(m);
    for (const m of liveHeardMidis) {
      if (!visualWrongSet.has(m)) active.add(m);
    }
    if (isPlayingClock && (playMode === 'demo' || playMode === 'rhythm')) {
      for (const m of fallingContactMidis) active.add(m);
    }
    return active.size > 0 ? Array.from(active).sort((a, b) => a - b) : EMPTY_MIDIS;
  }, [
    kassiaIceFire,
    pressedMidis,
    visualWrongSet,
    playMode,
    highlightedHits,
    sustainedHitMidis,
    demoMidis,
    liveHeardMidis,
    isPlayingClock,
    fallingContactMidis
  ]);

  // Fire a crisp strike flare when pressing a non-wrong key on screen (skipping duplicate burst if triggerKeySparkles just fired on the same hit)
  useEffect(() => {
    const prevSet = new Set(prevPressedMidisRef.current);
    prevPressedMidisRef.current = pressedMidis;
    if (!kassiaIceFire || pressedMidis.length === 0) return;
    const nowMs = performance.now();
    const newlyPressed = pressedMidis.filter(
      (m) =>
        !prevSet.has(m) &&
        !visualWrongSet.has(m) &&
        nowMs - (lastSparkleMsRef.current.get(m) ?? -1000) > 80
    );
    if (newlyPressed.length > 0) {
      triggerExtraIceBursts(newlyPressed);
    }
  }, [kassiaIceFire, pressedMidis, visualWrongSet, triggerExtraIceBursts]);

  const iceFireBurstNotes = useMemo(() => {
    const merged: Record<number, number> = { ...sparkleNotes };
    for (const [key, count] of Object.entries(extraIceBurstNotes)) {
      const midi = Number(key);
      merged[midi] = (merged[midi] ?? 0) + count;
    }
    return merged;
  }, [sparkleNotes, extraIceBurstNotes]);

  // Derive live CatMascot emotional state
  const catMood: CatMood = completionState
    ? 'celebrating'
    : feedback?.tone === 'hint'
      ? 'encouraging'
      : streak >= 3
        ? 'streak'
        : feedback?.tone === 'ok'
          ? 'happy'
          : micStatus === 'listening'
            ? 'listening'
            : 'idle';

  const handlePlayHintNote = () => {
    if (!activeStep) return;
    pianoSynth.unlock();
    const midis = activeStep.notes.map((n) => n.midi);
    const vel = activeStep.velocity ?? 0.78;
    if (midis.length > 1) {
      pianoSynth.playChord(midis, 0.7, vel, true, { pedal: false });
    } else if (midis.length === 1) {
      pianoSynth.playNote(midis[0], 0.7, vel, true, 0, 0.8);
    }
  };

  const handleSwitchToWaitGentle = () => {
    if (countInTimerRef.current !== null) {
      window.clearTimeout(countInTimerRef.current);
      countInTimerRef.current = null;
    }
    if (isPlayingAutoRef.current) {
      pianoSynth.stopAllNotes();
    }
    playModeRef.current = 'wait';
    isPlayingAutoRef.current = false;
    countInRef.current = null;
    stepMissCountRef.current = 0;
    setPlayMode('wait');
    setIsPlayingAuto(false);
    setCountIn(null);
    setStepMissCount(0);
    setFeedback({
      text: 'Pasamos a Modo Espera para practicar sin apuro 💜',
      tone: 'info'
    });
  };

  return (
    <div
      className="min-h-screen flex flex-col bg-michi-pattern"
      style={{ color: 'var(--text-primary)' }}
    >
      {/* Top Control Bar (Theme-aware pastel) */}
      <header
        className="px-3 sm:px-5 py-2.5 border-b backdrop-blur-md flex flex-wrap items-center justify-between gap-2 sticky top-0 z-30"
        style={{
          backgroundColor: 'var(--surface-translucent)',
          borderColor: 'var(--surface-border)'
        }}
      >
        {/* Left: Back + Title + Streak + Progress */}
        <div className="flex items-center gap-2.5 min-w-0">
          <button
            type="button"
            onClick={onBack}
            className="btn-tactile px-3 py-2 rounded-xl border font-display font-bold text-xs sm:text-sm flex items-center gap-1 shrink-0"
            style={{
              backgroundColor: 'var(--surface-muted)',
              borderColor: 'var(--surface-border)',
              color: 'var(--text-primary)'
            }}
          >
            <ArrowLeft className="w-4 h-4" />
            <span className="hidden sm:inline">Cursos</span>
          </button>

          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <h1
                className="font-display font-bold text-sm sm:text-base truncate"
                style={{ color: 'var(--text-primary)' }}
              >
                {lesson.emoji ?? '🎵'} {lesson.title}
              </h1>
              {streak >= 2 && (
                <span
                  key={streak}
                  className={`animate-pop-bounce px-2.5 py-0.5 rounded-full font-display font-bold text-xs flex items-center gap-1 shrink-0 border ${
                    streak >= 10
                      ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white border-purple-300 shadow-sm'
                      : 'bg-amber-400/20 border-amber-400/60 text-[var(--accent-gold)]'
                  }`}
                >
                  <span>{streak >= 10 ? '✨ Super-Miau' : '🐾'}</span>
                  <span>x{streak}</span>
                </span>
              )}
            </div>
            <div className="flex items-center gap-2 mt-1">
              <div
                role={playMode === 'demo' ? 'slider' : undefined}
                tabIndex={playMode === 'demo' ? 0 : undefined}
                aria-label={playMode === 'demo' ? 'Posición en Demo' : undefined}
                aria-valuemin={playMode === 'demo' ? 1 : undefined}
                aria-valuemax={playMode === 'demo' ? Math.max(1, lesson.steps.length) : undefined}
                aria-valuenow={
                  playMode === 'demo'
                    ? Math.min(Math.max(1, activeStepIndex + 1), Math.max(1, lesson.steps.length))
                    : undefined
                }
                onPointerDown={
                  playMode === 'demo'
                    ? (e) => {
                        if (e.pointerType === 'mouse' && e.button !== 0) return;
                        const rect = e.currentTarget.getBoundingClientRect();
                        if (rect.width <= 0) return;
                        demoScrubPointerRef.current = e.pointerId;
                        try {
                          e.currentTarget.setPointerCapture?.(e.pointerId);
                        } catch {
                          // Ignore synthetic/non-capturable pointer
                        }
                        const ratio = Math.max(
                          0,
                          Math.min(0.999, (e.clientX - rect.left) / rect.width)
                        );
                        seekDemoToStep(Math.floor(ratio * lesson.steps.length));
                      }
                    : undefined
                }
                onPointerMove={
                  playMode === 'demo'
                    ? (e) => {
                        if (demoScrubPointerRef.current !== e.pointerId) return;
                        const rect = e.currentTarget.getBoundingClientRect();
                        if (rect.width <= 0) return;
                        const ratio = Math.max(
                          0,
                          Math.min(0.999, (e.clientX - rect.left) / rect.width)
                        );
                        seekDemoToStep(Math.floor(ratio * lesson.steps.length));
                      }
                    : undefined
                }
                onPointerUp={
                  playMode === 'demo'
                    ? (e) => {
                        if (demoScrubPointerRef.current === e.pointerId) {
                          demoScrubPointerRef.current = null;
                        }
                      }
                    : undefined
                }
                onPointerCancel={
                  playMode === 'demo'
                    ? () => {
                        demoScrubPointerRef.current = null;
                      }
                    : undefined
                }
                onLostPointerCapture={
                  playMode === 'demo'
                    ? () => {
                        demoScrubPointerRef.current = null;
                      }
                    : undefined
                }
                onKeyDown={
                  playMode === 'demo'
                    ? (e) => {
                        if (e.key === 'ArrowRight') {
                          e.preventDefault();
                          seekDemoToStep(activeStepIndex + 1);
                        } else if (e.key === 'ArrowLeft') {
                          e.preventDefault();
                          seekDemoToStep(activeStepIndex - 1);
                        }
                      }
                    : undefined
                }
                title={
                  playMode === 'demo'
                    ? 'Tocá o deslizá para saltar a cualquier parte en Demo'
                    : undefined
                }
                className={`py-2 -my-2 flex items-center ${
                  playMode === 'demo'
                    ? 'cursor-pointer touch-none focus:outline-none focus-visible:ring-2 focus-visible:ring-pink-400 rounded-full'
                    : ''
                }`}
              >
                <div
                  className={`w-28 sm:w-44 h-2.5 rounded-full overflow-hidden border ${
                    playMode === 'demo' ? 'hover:brightness-110' : ''
                  }`}
                  style={{
                    backgroundColor: 'var(--surface-muted)',
                    borderColor: 'var(--surface-border)'
                  }}
                >
                  <div
                    className={`h-full rounded-full transition-all duration-150 ${
                      playMode === 'demo'
                        ? 'bg-gradient-to-r from-pink-500 via-fuchsia-400 to-purple-400'
                        : streak >= 5
                          ? 'bg-gradient-to-r from-purple-500 via-pink-500 to-amber-400'
                          : 'bg-gradient-to-r from-purple-500 to-emerald-400'
                    }`}
                    style={{ width: `${progressPct}%` }}
                  />
                </div>
              </div>
              <span
                className="text-[11px] font-extrabold"
                style={{ color: 'var(--text-secondary)' }}
              >
                {progressPct}%
              </span>
            </div>
          </div>
        </div>

        {/* Center: Mode Switcher (Espera / Ritmo / Demo) */}
        <div
          className="flex items-center gap-1 p-1 rounded-2xl border"
          style={{
            backgroundColor: 'var(--surface-muted)',
            borderColor: 'var(--surface-border)'
          }}
        >
          <button
            type="button"
            onClick={() => resetLesson('wait')}
            className={`px-3 py-1.5 rounded-xl text-xs font-display font-bold transition-all ${
              playMode === 'wait' ? 'text-white shadow-sm' : ''
            }`}
            style={
              playMode === 'wait'
                ? { backgroundColor: 'var(--accent-primary)' }
                : { color: 'var(--text-secondary)' }
            }
          >
            Modo Espera
          </button>
          <button
            type="button"
            onClick={() => startAutoMode('rhythm')}
            className={`px-3 py-1.5 rounded-xl text-xs font-display font-bold transition-all flex items-center gap-1 ${
              playMode === 'rhythm' ? 'bg-emerald-500 text-white shadow-sm' : ''
            }`}
            style={playMode === 'rhythm' ? undefined : { color: 'var(--text-secondary)' }}
          >
            <Play className="w-3.5 h-3.5" />
            Ritmo
          </button>
          <button
            type="button"
            onClick={toggleDemoPause}
            className={`px-3 py-1.5 rounded-xl text-xs font-display font-bold transition-all flex items-center gap-1 ${
              playMode === 'demo' ? 'bg-pink-500 text-white shadow-sm' : ''
            }`}
            style={
              playMode === 'demo'
                ? undefined
                : { color: 'var(--text-secondary)' }
            }
          >
            {playMode === 'demo' && isPlayingAuto ? (
              <>
                <Pause className="w-3.5 h-3.5" /> Pausar
              </>
            ) : playMode === 'demo' && currentBeat < lessonEndBeat - 0.1 ? (
              <>
                <Play className="w-3.5 h-3.5" /> Seguir
              </>
            ) : (
              <>
                <Volume2 className="w-3.5 h-3.5" /> Demo
              </>
            )}
          </button>
        </div>

        {/* Right: Speed, View, Sound, Restart, Live Mic Pill */}
        <div className="flex items-center gap-1.5 sm:gap-2">
          {/* Speed control */}
          <div ref={speedMenuRef} className="relative">
            <div
              className="flex items-center rounded-xl border overflow-hidden"
              style={{
                backgroundColor: 'var(--surface)',
                borderColor: 'var(--surface-border)'
              }}
            >
              <button
                type="button"
                onClick={() => setSpeed((s) => clampSpeed(s - 0.1))}
                disabled={speed <= MIN_SPEED}
                className="px-2 py-1.5 disabled:opacity-35 transition-colors hover:opacity-80"
                style={{ color: 'var(--text-primary)' }}
                title="Bajar velocidad (-10%)"
                aria-label="Bajar velocidad"
              >
                <Minus className="w-3.5 h-3.5" />
              </button>

              <button
                type="button"
                onClick={() => setSpeedMenuOpen((o) => !o)}
                className="px-2 py-1.5 text-xs font-display font-bold flex items-center gap-1 border-x transition-colors"
                style={{
                  borderColor: 'var(--surface-border)',
                  backgroundColor: speed < 1 ? 'var(--accent-secondary-soft)' : 'var(--pill-bg)',
                  color: 'var(--pill-text)'
                }}
                title="Elegir velocidad de práctica"
              >
                <span>{speedEmoji}</span>
                <span>{speedPct}%</span>
                <span
                  className="hidden lg:inline text-[10px] font-bold opacity-75"
                >
                  ({effectiveBpm} BPM)
                </span>
              </button>

              <button
                type="button"
                onClick={() => setSpeed((s) => clampSpeed(s + 0.1))}
                disabled={speed >= MAX_SPEED}
                className="px-2 py-1.5 disabled:opacity-35 transition-colors hover:opacity-80"
                style={{ color: 'var(--text-primary)' }}
                title="Subir velocidad (+10%)"
                aria-label="Subir velocidad"
              >
                <Plus className="w-3.5 h-3.5" />
              </button>
            </div>

            {speedMenuOpen && (
              <div
                className="surface-card absolute right-0 mt-2 w-72 sm:w-80 p-4 rounded-2xl border-2 shadow-2xl z-50 space-y-3"
                style={{ borderColor: 'var(--surface-border)' }}
              >
                <div className="flex items-center justify-between">
                  <div
                    className="flex items-center gap-1.5 text-sm font-display font-bold"
                    style={{ color: 'var(--text-primary)' }}
                  >
                    <Gauge className="w-4 h-4" style={{ color: 'var(--accent-primary)' }} />
                    Velocidad
                  </div>
                  <span
                    className="px-2.5 py-0.5 rounded-full text-xs font-extrabold border"
                    style={{
                      backgroundColor: 'var(--pill-bg)',
                      borderColor: 'var(--pill-border)',
                      color: 'var(--pill-text)'
                    }}
                  >
                    {speedPct}% · {effectiveBpm} BPM
                  </span>
                </div>

                <div className="space-y-1">
                  <input
                    type="range"
                    min={Math.round(MIN_SPEED * 100)}
                    max={Math.round(MAX_SPEED * 100)}
                    step={5}
                    value={speedPct}
                    onChange={(e) => setSpeed(clampSpeed(Number(e.target.value) / 100))}
                    className="w-full accent-purple-500 cursor-pointer h-2 rounded-lg"
                    aria-label="Selector de velocidad"
                  />
                  <div
                    className="flex justify-between text-[10px] font-bold"
                    style={{ color: 'var(--text-muted)' }}
                  >
                    <span>🐢 30%</span>
                    <span>100%</span>
                    <span>150%</span>
                    <span>200% 🚀</span>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-1.5">
                  {SPEED_PRESETS.map((preset) => {
                    const active = Math.abs(speed - preset.value) < 0.01;
                    return (
                      <button
                        key={preset.value}
                        type="button"
                        onClick={() => {
                          setSpeed(preset.value);
                          setSpeedMenuOpen(false);
                        }}
                        className={`py-2 px-1.5 rounded-xl text-center border transition-all ${
                          active ? 'text-white shadow-md' : ''
                        }`}
                        style={
                          active
                            ? {
                                backgroundColor: 'var(--accent-primary)',
                                borderColor: 'var(--accent-primary)'
                              }
                            : {
                                backgroundColor: 'var(--surface-muted)',
                                borderColor: 'var(--surface-border)',
                                color: 'var(--text-primary)'
                              }
                        }
                      >
                        <div className="text-sm leading-none">{preset.emoji}</div>
                        <div className="text-[11px] font-display font-bold mt-1">
                          {Math.round(preset.value * 100)}%
                        </div>
                        <div className="text-[9px] font-semibold opacity-75 leading-tight mt-0.5">
                          {preset.label}
                        </div>
                      </button>
                    );
                  })}
                </div>

                <p className="text-[11px] leading-snug" style={{ color: 'var(--text-secondary)' }}>
                  Se aplica en vivo en <strong>Ritmo</strong> y <strong>Demo</strong>. En{' '}
                  <strong>Modo Espera</strong> el piano siempre te espera a tu ritmo.
                </p>
              </div>
            )}
          </div>

          {/* View mode cycle */}
          <button
            type="button"
            onClick={() => {
              const order: ViewMode[] = ['both', 'sheet', 'falling'];
              const next = order[(order.indexOf(settings.viewMode) + 1) % order.length];
              onUpdateSettings({ viewMode: next });
            }}
            className="btn-tactile px-2.5 py-1.5 rounded-xl text-xs font-display font-bold border flex items-center gap-1"
            style={{
              backgroundColor: 'var(--surface)',
              borderColor: 'var(--surface-border)',
              color: 'var(--text-primary)'
            }}
            title="Cambiar vista"
          >
            <Eye className="w-3.5 h-3.5" style={{ color: 'var(--accent-primary)' }} />
            <span className="hidden md:inline">
              {settings.viewMode === 'both'
                ? 'Partitura + Notas'
                : settings.viewMode === 'sheet'
                  ? 'Solo Partitura'
                  : 'Notas que Caen'}
            </span>
          </button>

          {/* Feedback Sound toggle */}
          <button
            type="button"
            onClick={() =>
              onUpdateSettings({ enableFeedbackSounds: !settings.enableFeedbackSounds })
            }
            className="btn-tactile p-2 rounded-xl border"
            style={{
              backgroundColor: 'var(--surface)',
              borderColor: 'var(--surface-border)',
              color: settings.enableFeedbackSounds ? 'var(--accent-primary)' : 'var(--text-muted)'
            }}
            title={settings.enableFeedbackSounds ? 'Silenciar efectos' : 'Activar efectos'}
          >
            {settings.enableFeedbackSounds ? (
              <Volume2 className="w-4 h-4" />
            ) : (
              <VolumeX className="w-4 h-4" />
            )}
          </button>

          {/* Restart */}
          <button
            type="button"
            onClick={() => (playMode === 'demo' ? startAutoMode('demo') : resetLesson(playMode))}
            className="btn-tactile p-2 rounded-xl border"
            style={{
              backgroundColor: 'var(--surface)',
              borderColor: 'var(--surface-border)',
              color: 'var(--text-secondary)'
            }}
            title="Reiniciar lección"
          >
            <RotateCcw className="w-4 h-4" />
          </button>

          {/* Transpose warning pill whenever micTransposeSemitones != 0 */}
          {(settings.micTransposeSemitones ?? 0) !== 0 && (
            <button
              type="button"
              onClick={() => onUpdateSettings({ micTransposeSemitones: 0 })}
              className="btn-tactile px-2.5 py-1.5 rounded-xl bg-amber-500/20 hover:bg-amber-500/30 border border-amber-400/70 text-amber-300 font-display font-bold text-[11px] flex items-center gap-1"
              title="El micrófono está desplazado en semitonos. Tocá para restablecer a 0."
            >
              <span>⚠️</span>
              <span>
                {(settings.micTransposeSemitones ?? 0) > 0 ? '+' : ''}
                {settings.micTransposeSemitones} st
              </span>
              <span className="underline">Reset</span>
            </button>
          )}

          {/* Live Mic Pill */}
          <button
            type="button"
            onClick={onOpenMicModal}
            className={`btn-tactile px-3 py-1.5 rounded-xl text-xs font-display font-bold flex items-center gap-1.5 border ${
              micStatus === 'listening'
                ? 'bg-emerald-500/15 border-emerald-400/60 text-[var(--accent-mint)]'
                : 'animate-pulse-soft'
            }`}
            style={
              micStatus === 'listening'
                ? undefined
                : {
                    backgroundColor: 'var(--accent-secondary-soft)',
                    borderColor: 'var(--accent-secondary)',
                    color: 'var(--accent-secondary)'
                  }
            }
          >
            <Mic className="w-3.5 h-3.5" />
            {micStatus === 'listening' ? (
              <span className="flex items-center gap-1.5">
                <span>
                  {livePitch
                    ? livePitch.activeMidis && livePitch.activeMidis.length > 1
                      ? livePitch.activeMidis
                          .slice(0, 3)
                          .map((m) => midiToSolfege(m, true))
                          .join('+')
                      : midiToSolfege(livePitch.midi, true)
                    : 'Mic ON'}
                </span>
                <MicLevelMeter variant="pill" active={micStatus === 'listening'} />
              </span>
            ) : (
              <span>Mic OFF</span>
            )}
          </button>
        </div>
      </header>

      {/* Main Stage */}
      <main className="flex-1 max-w-6xl w-full mx-auto px-3 sm:px-5 py-3 flex flex-col justify-between gap-2.5">
        {/* Live Companion + Feedback Banner (NEVER hidden when Mic is OFF!) */}
        <div
          className="surface-card rounded-2xl border px-3 sm:px-4 py-2 flex flex-wrap items-center justify-between gap-2.5 min-h-[60px]"
          style={{ borderColor: 'var(--surface-border)' }}
        >
          <div className="flex items-center gap-2.5 flex-1 min-w-[220px]">
            {/* Live Reactive CatMascot */}
            <div className="shrink-0 -my-1">
              <CatMascot
                catId={catId}
                accessories={accessories}
                mood={catMood}
                size="sm"
              />
            </div>

            {/* Dynamic Feedback / Tip / Status text */}
            <div className="min-w-0 flex-1">
              {feedback ? (
                <div className="space-y-1.5">
                  <div
                    className={`font-bold text-xs sm:text-sm flex items-center gap-1.5 ${
                      feedback.tone === 'ok'
                        ? 'text-[var(--accent-mint)]'
                        : feedback.tone === 'hint'
                          ? 'text-[var(--accent-gold)]'
                          : ''
                    }`}
                    style={
                      feedback.tone === 'info' ? { color: 'var(--accent-primary)' } : undefined
                    }
                  >
                    <Sparkles className="w-4 h-4 shrink-0" />
                    <span>{feedback.text}</span>
                  </div>

                  {/* Empathetic 1-tap help after misses on the same step */}
                  {stepMissCount >= 2 && activeStep && (
                    <div className="flex flex-wrap items-center gap-1.5 pt-0.5">
                      {stepMissCount >= 3 && (
                        <button
                          type="button"
                          onClick={handlePlayHintNote}
                          className="btn-tactile px-2.5 py-1 rounded-xl text-[11px] font-display font-bold border flex items-center gap-1"
                          style={{
                            backgroundColor: 'var(--pill-bg)',
                            borderColor: 'var(--pill-border)',
                            color: 'var(--pill-text)'
                          }}
                        >
                          <Volume2 className="w-3.5 h-3.5" />
                          Escuchar esta nota
                        </button>
                      )}

                      {!settings.octaveLenient && (
                        <button
                          type="button"
                          onClick={() => {
                            onUpdateSettings({ octaveLenient: true });
                            setFeedback({
                              text: '🎹 ¡Octava flexible activada! Ahora acepta la nota en cualquier octava del teclado 💜',
                              tone: 'info'
                            });
                          }}
                          className="btn-tactile px-2.5 py-1 rounded-xl text-[11px] font-display font-bold border"
                          style={{
                            backgroundColor: 'var(--accent-primary-soft)',
                            borderColor: 'var(--accent-primary)',
                            color: 'var(--text-primary)'
                          }}
                        >
                          🎹 Activar octava flexible
                        </button>
                      )}

                      {playMode === 'rhythm' && speed > 0.7 && (
                        <button
                          type="button"
                          onClick={() => setSpeed(0.7)}
                          className="btn-tactile px-2.5 py-1 rounded-xl text-[11px] font-display font-bold border"
                          style={{
                            backgroundColor: 'var(--accent-secondary-soft)',
                            borderColor: 'var(--accent-secondary)',
                            color: 'var(--accent-secondary)'
                          }}
                        >
                          🐢 Bajar a 70%
                        </button>
                      )}

                      {playMode === 'rhythm' && (
                        <button
                          type="button"
                          onClick={handleSwitchToWaitGentle}
                          className="btn-tactile px-2.5 py-1 rounded-xl text-[11px] font-display font-bold border"
                          style={{
                            backgroundColor: 'var(--surface-muted)',
                            borderColor: 'var(--surface-border)',
                            color: 'var(--text-primary)'
                          }}
                        >
                          Cambiar a Modo Espera
                        </button>
                      )}
                    </div>
                  )}
                </div>
              ) : showTip ? (
                <div className="flex items-center justify-between gap-2">
                  <span
                    className="flex items-center gap-1.5 text-xs sm:text-sm font-semibold"
                    style={{ color: 'var(--text-secondary)' }}
                  >
                    <Lightbulb className="w-4 h-4 text-amber-500 shrink-0" />
                    <span>
                      <strong style={{ color: 'var(--text-primary)' }}>
                        Consejo para {settings.studentName}:
                      </strong>{' '}
                      {lesson.tip}
                    </span>
                  </span>
                  <button
                    type="button"
                    onClick={() => setShowTip(false)}
                    className="text-xs font-extrabold hover:opacity-80 shrink-0"
                    style={{ color: 'var(--accent-primary)' }}
                  >
                    Ocultar
                  </button>
                </div>
              ) : (
                <div
                  className="text-xs sm:text-sm font-semibold"
                  style={{ color: 'var(--text-secondary)' }}
                >
                  {micStatus === 'listening'
                    ? playMode === 'wait'
                      ? '🎙️ Escuchando tu piano real: tocá la tecla iluminada para avanzar 💜'
                      : '🎙️ Escuchando tu piano real en Modo Ritmo ✨'
                    : playMode === 'wait'
                      ? 'Modo Espera: tocá en tu piano (con Mic) o en la pantalla para avanzar 💜'
                      : 'Modo Ritmo: seguí el pulso con la línea mágica ✨'}
                </div>
              )}
            </div>
          </div>

          {/* Right compact chips: Quick Mic Activate (non-blocking!) + Step counter */}
          <div className="flex items-center gap-2 shrink-0">
            {micStatus !== 'listening' && (
              <button
                type="button"
                onClick={() => {
                  micListener.primeFromGesture();
                  onStartMicQuick();
                }}
                className="btn-tactile px-3 py-1.5 rounded-xl text-white font-display font-bold text-xs flex items-center gap-1 shadow-sm"
                style={{
                  backgroundColor: 'var(--accent-primary)',
                  borderColor: 'var(--piano-frame-dark)'
                }}
                title="Activá el micrófono para tocar en tu piano real"
              >
                <Mic className="w-3.5 h-3.5" />
                <span>Activar Mic</span>
              </button>
            )}

            <span
              className="px-2.5 py-1 rounded-full text-[11px] font-extrabold border"
              style={{
                backgroundColor: 'var(--surface-muted)',
                borderColor: 'var(--surface-border)',
                color: 'var(--text-secondary)'
              }}
            >
              Paso {Math.min(activeStepIndex + 1, lesson.steps.length)} / {lesson.steps.length}
            </span>
          </div>
        </div>

        {/* Surface microphone permission / HTTPS errors right inside the lesson */}
        {micError && (micStatus === 'denied' || micStatus === 'unsupported' || micStatus === 'error') && (
          <div
            className="rounded-2xl border-2 border-rose-400/60 bg-rose-500/15 px-3.5 py-2.5 flex flex-wrap items-center justify-between gap-2 text-xs sm:text-sm"
            role="alert"
          >
            <span className="font-bold" style={{ color: 'var(--text-primary)' }}>
              🎙️ {micError}
            </span>
            <button
              type="button"
              onClick={onOpenMicModal}
              className="btn-tactile px-3 py-1 rounded-xl bg-rose-500 text-white font-display font-bold text-xs shrink-0"
            >
              Ajustar micrófono
            </button>
          </div>
        )}

        {/* Count-in Overlay for Rhythm Mode */}
        {countIn !== null && (
          <div className="fixed inset-0 z-40 pointer-events-none flex items-center justify-center">
            <div
              className="w-32 h-32 rounded-full text-white font-display font-bold text-6xl flex items-center justify-center shadow-2xl border-4 border-white animate-pop-bounce"
              style={{ backgroundColor: 'var(--accent-primary)' }}
            >
              {countIn}
            </div>
          </div>
        )}

        {/* Interactive Sheet Music */}
        {(settings.viewMode === 'sheet' || settings.viewMode === 'both') && (() => {
          const heldWrongMidi =
            playMode === 'demo'
              ? null
              : findHeldWrongMidi({
                  targetMidis: (activeStep?.notes ?? []).map((n) => n.midi),
                  heardMidis: stableHeardMidis,
                  hitMidis: highlightedHits,
                  sustainedHitMidis,
                  octaveLenient: settings.octaveLenient,
                  lastStepAdvanceMs: lastStepAdvanceRef.current,
                  nowMs: performance.now()
                });
          return (
            <SheetMusicView
              steps={lesson.steps}
              clef={lesson.clef}
              keySignature={lesson.keySignature}
              timeSignature={lesson.timeSignature}
              pickupBeats={lesson.pickupBeats}
              currentBeat={currentBeat}
              playbackClock={playbackClock}
              isPlaying={isPlayingClock}
              activeStepIndex={activeStepIndex}
              stepStatuses={stepStatuses}
              showNoteNames={settings.showNoteNames}
              showFingerNumbers={settings.showFingerNumbers}
              colorizeNotes={settings.colorizeNotes}
              heardMidi={livePitch?.midi ?? null}
              heardMidis={stableHeardMidis}
              wrongMidi={wrongFlashMidis[0] ?? heldWrongMidi}
              compact={settings.viewMode === 'both'}
            />
          );
        })()}

        {/* Falling Notes + Touch Piano Container (aligned 1:1 with Oli's 49-key piano!) */}
        <div className="mt-auto">
          {(settings.viewMode === 'falling' || settings.viewMode === 'both') && (
            <FallingNotesView
              steps={lesson.steps}
              minMidi={kbMinMidi}
              maxMidi={kbMaxMidi}
              currentBeat={currentBeat}
              playbackClock={playbackClock}
              isPlaying={isPlayingClock}
              activeStepIndex={activeStepIndex}
              stepStatuses={stepStatuses}
              showNoteNames={settings.showNoteNames}
              showFingerNumbers={settings.showFingerNumbers}
              colorizeNotes={settings.colorizeNotes}
              kassiaIceFire={kassiaIceFire}
              activeMidis={iceFireActiveMidis}
              heightClass={settings.viewMode === 'both' ? 'h-32 sm:h-36' : 'h-56 sm:h-64'}
            />
          )}

          <div className="relative overflow-visible">
            <KassiaIceFireCanvas
              minMidi={kbMinMidi}
              maxMidi={kbMaxMidi}
              activeMidis={iceFireActiveMidis}
              burstNotes={iceFireBurstNotes}
              enabled={kassiaIceFire}
              insetXClass="inset-x-1.5"
              className="absolute inset-x-0 bottom-[calc(100%-16px)] h-32 sm:h-36 z-30"
            />

            <PianoKeyboard
              minMidi={kbMinMidi}
              maxMidi={kbMaxMidi}
              targetNotes={activeStep?.notes}
              heardMidi={livePitch?.midi ?? null}
              heardMidis={stableHeardMidis}
              hitMidis={playMode === 'demo' ? EMPTY_MIDIS : highlightedHits}
              sustainedHitMidis={playMode === 'demo' ? EMPTY_MIDIS : sustainedHitMidis}
              demoMidis={demoMidis}
              wrongMidis={playMode === 'demo' ? EMPTY_MIDIS : wrongFlashMidis}
              octaveLenient={settings.octaveLenient}
              kassiaIceFire={kassiaIceFire}
              onPressedMidisChange={setPressedMidis}
              keyEffectId={keyEffectId}
              sparkleNotes={kassiaIceFire && keyEffectId === 'sparkles' ? undefined : sparkleNotes}
              showNoteNames={settings.showNoteNames}
              showFingerNumbers={settings.showFingerNumbers}
              colorizeNotes={settings.colorizeNotes}
              heightClass={settings.viewMode === 'both' ? 'h-36 sm:h-40' : 'h-44 sm:h-48'}
              onKeyPress={handleKeyboardKeyPress}
            />
          </div>
        </div>
      </main>

      {/* Choreographed Completion Celebration Overlay */}
      {completionState && (
        <CelebrationOverlay
          title={`¡Brava, ${settings.studentName}!`}
          subtitle={lesson.title}
          stars={completionState.summary.stars}
          accuracyPct={completionState.accuracy}
          maxStreak={completionState.maxStreak}
          isNewRecord={completionState.summary.isNewRecord}
          coinsEarned={completionState.summary.coinsEarned}
          coinBreakdown={completionState.summary.coinBreakdown}
          dailyGoalJustCompleted={completionState.summary.dailyGoalJustCompleted}
          newlyUnlockedBadges={completionState.summary.newlyUnlockedBadges}
          milestoneCatUnlocked={completionState.summary.milestoneCatUnlocked}
          canAffordNewItem={completionState.summary.canAffordNewItem}
          catId={catId}
          accessories={accessories}
          enableFeedbackSounds={settings.enableFeedbackSounds}
          studentName={settings.studentName}
          onReplay={() => resetLesson('wait')}
          onNext={nextLesson ? () => onSelectLesson(nextLesson) : undefined}
          nextLabel={nextLesson ? 'Siguiente canción' : undefined}
          onOpenRewards={
            onOpenRewards
              ? () => {
                  setCompletionState(null);
                  onOpenRewards();
                }
              : undefined
          }
          onExit={onBack}
        />
      )}
    </div>
  );
};
