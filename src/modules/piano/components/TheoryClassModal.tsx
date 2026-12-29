import React, { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Mic,
  Play,
  RotateCcw,
  Sparkles,
  Volume2,
  X
} from 'lucide-react';
import { MicStatus, micListener } from '../audio/micListener';
import { pianoSynth } from '../audio/pianoSynth';
import { CAT_MAP } from '../data/rewardsCatalog';
import { TheoryModule, TheoryPracticeExercise } from '../data/theory';
import { getNoteColor, midiToSolfege } from '../music/noteUtils';
import {
  AccessoryId,
  CatId,
  CatMood,
  KeyEffectId,
  PitchDetection,
  SongStep,
  TheoryRewardSummary,
  UserSettings
} from '../types/music';
import { CatMascot } from './CatMascot';
import { KassiaIceFireCanvas } from './KassiaIceFireCanvas';
import { PianoKeyboard } from './PianoKeyboard';
import { SheetMusicView } from './SheetMusicView';
import {
  ChordHit,
  MIC_CHORD_WINDOW_MS,
  SustainedHitEntry,
  TriggeredNotePacket,
  computeVisualWrongMidis,
  extractUnprocessedTriggers,
  filterOctaveLenientHarmonicGhosts,
  getNextSustainedExpiryDelayMs,
  getVisibleSustainedMidis,
  groupLessonTriggers,
  matchChordNotes,
  matchesExpectedMidi,
  pickCoachingTargetMidi,
  recordSustainedHits,
  reconcileSustainedHits,
  retainChordHits,
  shouldSuppressWrongMicTrigger
} from './lessonNoteLogic';

export interface TheoryClassModalProps {
  module: TheoryModule | null;
  studentName: string;
  isCompleted: boolean;
  onClose: () => void;
  onCompleteTheory?: (courseId: string) => TheoryRewardSummary | void;
  /** Optional alias supported in addition to onCompleteTheory */
  onComplete?: (courseId: string) => TheoryRewardSummary | void;
  onStartFirstLesson?: () => void;
  catId?: CatId;
  accessories?: AccessoryId[];
  keyEffectId?: KeyEffectId;
  enableFeedbackSounds?: boolean;
  settings?: UserSettings;
  micStatus?: MicStatus;
  livePitch?: PitchDetection | null;
  lastTriggeredNote?: TriggeredNotePacket | null;
  micModalOpen?: boolean;
  onOpenMicModal?: () => void;
}

const EMPTY_MIDIS: number[] = [];

const PC_KEY_MAP: Record<string, number> = {
  z: 48,
  x: 50,
  c: 52,
  v: 53,
  b: 55,
  n: 57,
  m: 59,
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

const FINGER_COLORS = [
  'from-rose-500 to-pink-500',
  'from-orange-500 to-amber-500',
  'from-emerald-500 to-teal-500',
  'from-sky-500 to-indigo-500',
  'from-violet-500 to-purple-600'
];

const FINGER_HEIGHTS_RIGHT = ['h-10', 'h-14', 'h-16', 'h-14', 'h-11'];
const FINGER_HEIGHTS_LEFT = ['h-11', 'h-14', 'h-16', 'h-14', 'h-10'];

const CONFETTI_PIECES = Array.from({ length: 24 }, (_, i) => {
  const symbols = ['✨', '⭐', '🐾', '💜', '🎵', '💖', '🌟', '🎹'];
  return {
    id: i,
    symbol: symbols[i % symbols.length],
    leftPct: 4 + ((i * 19) % 92),
    delayMs: (i % 7) * 100,
    durSec: 2.0 + (i % 4) * 0.35,
    driftPx: (i % 2 === 0 ? 1 : -1) * (12 + (i % 5) * 7),
    sizeClass: i % 3 === 0 ? 'text-xl' : i % 3 === 1 ? 'text-base' : 'text-lg'
  };
});

/**
 * Compact, zero-prose visual concept bar rendered above the piano.
 * Uses only musical symbols, finger numbers, beat dots, icons, and the live staff.
 */
const VisualConceptStage: React.FC<{
  exercise: TheoryPracticeExercise;
  activeStep: SongStep | undefined;
  activeStepIndex: number;
  currentBeat: number;
  stepStatuses: Record<string, 'pending' | 'hit' | 'missed'>;
  heardMidi: number | null;
  heardMidis?: number[];
  demoBeatPulse: number | null;
  colorizeNotes: boolean;
  onPlayPreviewMidis: (midis: number[]) => void;
}> = ({
  exercise,
  activeStep,
  activeStepIndex,
  currentBeat,
  stepStatuses,
  heardMidi,
  heardMidis = [],
  demoBeatPulse,
  colorizeNotes,
  onPlayPreviewMidis
}) => {
  const cue = exercise.visualCue;

  const activeRightFingers = new Set(
    (activeStep?.notes ?? [])
      .filter((n) => n.hand !== 'left' && n.finger)
      .map((n) => n.finger as number)
  );
  const activeLeftFingers = new Set(
    (activeStep?.notes ?? [])
      .filter((n) => n.hand === 'left' && n.finger)
      .map((n) => n.finger as number)
  );

  const staffView = exercise.clef ? (
    <SheetMusicView
      steps={exercise.steps}
      clef={exercise.clef}
      keySignature={exercise.keySignature}
      timeSignature={exercise.timeSignature ?? [4, 4]}
      currentBeat={currentBeat}
      activeStepIndex={activeStepIndex}
      stepStatuses={stepStatuses}
      showNoteNames={
        cue.kind === 'staff' ? Boolean(cue.showNoteNamesOnStaff) : !exercise.isChallenge
      }
      showFingerNumbers={exercise.showFingerNumbers}
      colorizeNotes={colorizeNotes}
      heardMidi={heardMidi}
      heardMidis={heardMidis}
      compact
      hideCallout
    />
  ) : null;

  if (cue.kind === 'black-keys-pair') {
    return (
      <div className="flex flex-col items-center justify-center gap-3 py-2">
        {/* Iconic 2-black-keys -> Do visual badge (zero prose!) */}
        <div className="flex items-end gap-3 px-5 py-3 rounded-3xl bg-[var(--surface)] border-2 border-[var(--surface-border)] shadow-sm">
          <div className="relative flex flex-col items-center">
            <span className="text-lg leading-none mb-1 animate-bounce">🐾</span>
            <div className="w-12 h-14 rounded-b-xl bg-gradient-to-b from-rose-100 to-rose-400 border-2 border-rose-500 flex items-end justify-center pb-1.5 font-display font-black text-sm text-rose-950 shadow-md">
              Do
            </div>
          </div>

          <div className="flex flex-col items-center gap-1 pb-2">
            <div className="flex items-start gap-1.5">
              <div className="w-6 h-10 rounded-b-lg bg-gradient-to-b from-amber-400 to-amber-700 border-2 border-amber-200 shadow-md animate-pulse-soft" />
              <div className="w-6 h-10 rounded-b-lg bg-gradient-to-b from-amber-400 to-amber-700 border-2 border-amber-200 shadow-md animate-pulse-soft" />
            </div>
            <span className="text-xs font-black text-amber-400">← 2</span>
          </div>
        </div>

        {/* Visual target sequence pills (Do · Re · Mi) */}
        <div className="flex flex-wrap items-center justify-center gap-2">
          {exercise.steps.map((st, idx) => {
            const stStatus = stepStatuses[st.id] ?? 'pending';
            const isCur = idx === activeStepIndex;
            const col = getNoteColor(st.notes[0].midi);
            return (
              <div
                key={st.id}
                className={`min-w-[3rem] px-3 py-1.5 rounded-2xl border-2 font-display font-black text-sm sm:text-base transition-all flex items-center justify-center gap-1 ${
                  stStatus === 'hit'
                    ? 'bg-emerald-500/20 border-emerald-400 text-emerald-300 scale-95'
                    : isCur
                      ? 'scale-110 shadow-md text-white border-white/70'
                      : 'bg-[var(--surface)] border-[var(--surface-border)] text-[var(--text-secondary)] opacity-65'
                }`}
                style={
                  isCur && stStatus !== 'hit'
                    ? { backgroundColor: col.hex }
                    : undefined
                }
              >
                {stStatus === 'hit' ? '✓' : st.lyric ?? midiToSolfege(st.notes[0].midi)}
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  if (cue.kind === 'hand') {
    const renderHandPills = (side: 'left' | 'right') => {
      const nums = side === 'left' ? [5, 4, 3, 2, 1] : [1, 2, 3, 4, 5];
      const heights = side === 'left' ? FINGER_HEIGHTS_LEFT : FINGER_HEIGHTS_RIGHT;
      const activeSet = side === 'left' ? activeLeftFingers : activeRightFingers;

      return (
        <div className="flex items-end gap-1.5 sm:gap-2 px-3 py-2.5 rounded-2xl bg-[var(--surface)] border-2 border-[var(--surface-border)] shadow-sm">
          <span className="text-xl self-center mr-1 select-none" aria-hidden="true">
            {side === 'left' ? '🤚' : '✋'}
          </span>
          {nums.map((num, idx) => {
            const active = activeSet.has(num);
            return (
              <div
                key={`${side}-${num}`}
                className={`w-9 sm:w-10 ${heights[idx]} rounded-t-full rounded-b-xl bg-gradient-to-b ${
                  FINGER_COLORS[num - 1]
                } flex items-center justify-center font-display font-black text-white text-base sm:text-lg transition-all border-2 ${
                  active
                    ? 'scale-110 -translate-y-1.5 border-white shadow-lg ring-4 ring-white/35'
                    : 'opacity-45 border-black/15'
                }`}
              >
                {num}
              </div>
            );
          })}
        </div>
      );
    };

    return (
      <div className="space-y-2.5">
        <div className="flex flex-wrap items-center justify-center gap-3">
          {(cue.hand === 'left' || cue.hand === 'both') && renderHandPills('left')}
          {(cue.hand === 'right' || cue.hand === 'both') && renderHandPills('right')}
        </div>
        {staffView}
      </div>
    );
  }

  if (cue.kind === 'rhythm') {
    const beatsPerBar = cue.timeSignature[0];
    const activeBeatIdx =
      demoBeatPulse !== null
        ? demoBeatPulse % beatsPerBar
        : Math.floor(currentBeat) % beatsPerBar;

    return (
      <div className="space-y-2.5">
        <div className="flex flex-wrap items-center justify-center gap-2.5">
          {/* Animated pulsing beat dots */}
          <div className="flex items-center gap-1.5 px-3.5 py-2 rounded-2xl bg-[var(--surface)] border-2 border-[var(--surface-border)]">
            <span className="font-display font-black text-sm text-[var(--accent-primary)] mr-1">
              {cue.timeSignature[0]}/{cue.timeSignature[1]}
            </span>
            {Array.from({ length: beatsPerBar }).map((_, bIdx) => {
              const isCurrentBeat = bIdx === activeBeatIdx;
              const isDownbeat = bIdx === 0;
              return (
                <span
                  key={bIdx}
                  className={`rounded-full transition-all flex items-center justify-center font-black text-[11px] ${
                    isDownbeat ? 'w-7 h-7' : 'w-6 h-6'
                  } ${
                    isCurrentBeat
                      ? 'bg-gradient-to-br from-fuchsia-500 to-purple-600 text-white scale-115 shadow-md ring-2 ring-fuchsia-300/60'
                      : 'bg-[var(--surface-muted)] text-[var(--text-secondary)] border border-[var(--surface-border)]'
                  }`}
                >
                  {bIdx + 1}
                </span>
              );
            })}
          </div>

          {/* Pure figure symbol badges with beat dot counts */}
          <div className="flex items-center gap-2">
            {cue.figures.map((fig) => {
              const isActiveFig = activeStep?.lyric === fig.symbol;
              return (
                <div
                  key={fig.symbol}
                  className={`px-3 py-1.5 rounded-2xl border-2 flex items-center gap-2 transition-all ${
                    isActiveFig
                      ? 'bg-[var(--accent-primary-soft)] border-[var(--accent-primary)] scale-105 shadow-sm'
                      : 'bg-[var(--surface)] border-[var(--surface-border)] opacity-80'
                  }`}
                >
                  <span
                    className={`w-8 h-8 rounded-xl bg-gradient-to-br ${fig.color} text-white text-lg font-black flex items-center justify-center shadow-sm`}
                  >
                    {fig.symbol}
                  </span>
                  <span className="flex items-center gap-0.5 text-[var(--accent-primary)] font-black text-xs">
                    {fig.beats === 0.5
                      ? '½'
                      : fig.beats === 1.5
                        ? '●·'
                        : '●'.repeat(Math.min(4, Math.round(fig.beats)))}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
        {staffView}
      </div>
    );
  }

  if (cue.kind === 'accidental') {
    return (
      <div className="space-y-2.5">
        <div className="flex flex-wrap items-center justify-center gap-2">
          {cue.pairs.map((pair) => {
            const isActivePair = activeStep?.notes.some((n) => n.midi === pair.midi);
            return (
              <button
                key={pair.to}
                type="button"
                onClick={() => onPlayPreviewMidis([pair.midi])}
                className={`btn-tactile px-3.5 py-2 rounded-2xl border-2 font-display font-black text-sm flex items-center gap-2 transition-all ${
                  isActivePair
                    ? 'bg-gradient-to-r from-fuchsia-500 to-purple-600 text-white border-white/70 scale-105 shadow-md'
                    : 'bg-[var(--surface)] border-[var(--surface-border)] text-[var(--text-primary)]'
                }`}
              >
                <span className="opacity-75">{pair.from}</span>
                <span>{pair.to.includes('♭') ? '←' : '→'}</span>
                <span className="px-2 py-0.5 rounded-lg bg-black/25 text-white">{pair.to}</span>
              </button>
            );
          })}
        </div>
        {staffView}
      </div>
    );
  }

  if (cue.kind === 'interval') {
    return (
      <div className="space-y-2.5">
        <div className="flex flex-wrap items-center justify-center gap-2">
          {cue.badges.map((b) => {
            const isCur = activeStep?.lyric === b.label || activeStep?.lyric === b.emoji;
            return (
              <div
                key={b.label}
                className={`px-3.5 py-1.5 rounded-2xl border-2 font-display font-black text-sm flex items-center gap-1.5 transition-all ${
                  isCur
                    ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white border-white/70 scale-105 shadow-md'
                    : 'bg-[var(--surface)] border-[var(--surface-border)] text-[var(--text-primary)]'
                }`}
              >
                <span>{b.emoji}</span>
                <span>{b.label}</span>
              </div>
            );
          })}
        </div>
        {staffView}
      </div>
    );
  }

  if (cue.kind === 'mood-chords') {
    return (
      <div className="space-y-2.5">
        <div className="flex flex-wrap items-center justify-center gap-2">
          {cue.badges.map((b) => {
            const isCur = activeStep?.lyric?.startsWith(b.symbol) || activeStep?.lyric?.includes(b.emoji);
            return (
              <button
                key={`${b.symbol}-${b.emoji}`}
                type="button"
                onClick={() => onPlayPreviewMidis(b.midis)}
                className={`btn-tactile px-4 py-2 rounded-2xl border-2 font-display font-black text-base flex items-center gap-1.5 transition-all ${
                  isCur
                    ? 'bg-gradient-to-r from-purple-500 to-fuchsia-500 text-white border-white/75 scale-110 shadow-md'
                    : 'bg-[var(--surface)] border-[var(--surface-border)] text-[var(--text-primary)] opacity-80'
                }`}
              >
                <span>{b.emoji}</span>
                <span>{b.symbol}</span>
              </button>
            );
          })}
        </div>
        {staffView}
      </div>
    );
  }

  if (cue.kind === 'dynamics') {
    return (
      <div className="space-y-2.5">
        <div className="flex items-end justify-center gap-3">
          {cue.levels.map((lvl) => {
            const isCur = activeStep?.lyric?.startsWith(lvl.symbol);
            return (
              <div
                key={lvl.symbol}
                className={`px-4 py-2 rounded-2xl border-2 flex items-end gap-2 transition-all ${
                  isCur
                    ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white border-white/75 scale-110 shadow-md'
                    : 'bg-[var(--surface)] border-[var(--surface-border)] text-[var(--text-secondary)] opacity-75'
                }`}
              >
                <span className="text-base">{lvl.emoji}</span>
                <span className="font-serif italic font-black text-lg leading-none">
                  {lvl.symbol}
                </span>
                <div className="flex items-end gap-0.5 h-5">
                  {[1, 2, 3].map((bar) => (
                    <span
                      key={bar}
                      className={`w-1.5 rounded-full transition-all ${
                        bar === 1 ? 'h-2' : bar === 2 ? 'h-3.5' : 'h-5'
                      } ${
                        bar <= lvl.bars
                          ? isCur
                            ? 'bg-white'
                            : 'bg-[var(--accent-primary)]'
                          : 'bg-current opacity-20'
                      }`}
                    />
                  ))}
                </div>
              </div>
            );
          })}
        </div>
        {staffView}
      </div>
    );
  }

  if (cue.kind === 'pedal') {
    return (
      <div className="space-y-2.5">
        <div className="flex items-center justify-center gap-3">
          <div className="px-4 py-1.5 rounded-2xl bg-gradient-to-r from-sky-500/25 to-purple-500/25 border-2 border-sky-400/50 font-serif italic font-black text-base text-[var(--text-primary)] flex items-center gap-2">
            <span>Ped.</span>
            <span className="animate-pulse">☁️</span>
          </div>
          {cue.chordSymbols.map((ch, i) => {
            const isFirstHalf = activeStepIndex < Math.ceil(exercise.steps.length / 2);
            const isCur = (i === 0 && isFirstHalf) || (i === 1 && !isFirstHalf);
            return (
              <div
                key={ch}
                className={`px-3.5 py-1.5 rounded-2xl border-2 font-display font-black text-sm transition-all ${
                  isCur
                    ? 'bg-gradient-to-r from-purple-500 to-fuchsia-500 text-white border-white/75 scale-105 shadow-md'
                    : 'bg-[var(--surface)] border-[var(--surface-border)] text-[var(--text-secondary)] opacity-65'
                }`}
              >
                {ch}
              </div>
            );
          })}
        </div>
        {staffView}
      </div>
    );
  }

  // Default: interactive live staff
  return staffView;
};

export const TheoryClassModal: React.FC<TheoryClassModalProps> = ({
  module,
  isCompleted,
  onClose,
  onCompleteTheory,
  onComplete,
  onStartFirstLesson,
  catId = 'lulu',
  accessories = [],
  keyEffectId = 'sparkles',
  enableFeedbackSounds = true,
  settings,
  micStatus = 'idle',
  livePitch = null,
  lastTriggeredNote = null,
  micModalOpen = false,
  onOpenMicModal
}) => {
  const [exerciseIdx, setExerciseIdx] = useState(0);
  const [completedExerciseIds, setCompletedExerciseIds] = useState<Set<string>>(new Set());
  const [activeStepIndex, setActiveStepIndex] = useState(0);
  const [currentBeat, setCurrentBeat] = useState(0);
  const [stepStatuses, setStepStatuses] = useState<Record<string, 'pending' | 'hit' | 'missed'>>({});
  const [partialHits, setPartialHits] = useState<ChordHit[]>([]);
  const [hitFlashMidis, setHitFlashMidis] = useState<number[]>([]);
  const [sustainedHitMidis, setSustainedHitMidis] = useState<number[]>([]);
  const [demoMidis, setDemoMidis] = useState<number[]>([]);
  const [demoBeatPulse, setDemoBeatPulse] = useState<number | null>(null);
  const [isDemoPlaying, setIsDemoPlaying] = useState(false);
  const [wrongMidi, setWrongMidi] = useState<number | null>(null);
  const [directionHint, setDirectionHint] = useState<'left' | 'right' | null>(null);
  const [stepMissCount, setStepMissCount] = useState(0);
  const [sparkleNotes, setSparkleNotes] = useState<Record<number, number>>({});
  const [pressedMidis, setPressedMidis] = useState<number[]>(EMPTY_MIDIS);
  const [extraIceBurstNotes, setExtraIceBurstNotes] = useState<Record<number, number>>({});
  const [streak, setStreak] = useState(0);
  const [exerciseJustCleared, setExerciseJustCleared] = useState(false);
  const [showCelebration, setShowCelebration] = useState(false);
  const [rewardSummary, setRewardSummary] = useState<TheoryRewardSummary | null>(null);
  const [triggerDrainTick, setTriggerDrainTick] = useState(0);

  const awardedRef = useRef(false);
  const timersRef = useRef<number[]>([]);
  const lastSeqRef = useRef<number>(lastTriggeredNote?.seq ?? -1);
  const latestSeqRef = useRef<number>(lastTriggeredNote?.seq ?? -1);
  const advancingRef = useRef(false);
  const lastStepAdvanceRef = useRef<number>(0);
  const lastMicAdvanceRef = useRef<number>(0);
  const sustainedCleanupTimerRef = useRef<number | null>(null);
  const sustainedEntriesRef = useRef<SustainedHitEntry[]>([]);
  const partialHitsRef = useRef<ChordHit[]>([]);
  const liveActiveMidisRef = useRef<number[]>(livePitch?.activeMidis ?? []);
  const prevPressedMidisRef = useRef<number[]>(EMPTY_MIDIS);

  if (lastTriggeredNote) {
    latestSeqRef.current = lastTriggeredNote.seq;
  }
  liveActiveMidisRef.current = livePitch?.activeMidis ?? [];

  const updatePartialHits = useCallback((next: ChordHit[] | ((prev: ChordHit[]) => ChordHit[])) => {
    const resolved = typeof next === 'function' ? next(partialHitsRef.current) : next;
    partialHitsRef.current = resolved;
    setPartialHits(resolved);
  }, []);

  const syncSustainedState = useCallback(
    (nextEntries: SustainedHitEntry[], activeMidis: number[], nowMs: number) => {
      sustainedEntriesRef.current = nextEntries;
      const visible = getVisibleSustainedMidis(nextEntries, nowMs);
      updatePartialHits((prev) => retainChordHits(prev, visible, nowMs, MIC_CHORD_WINDOW_MS));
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

  const clearTimers = useCallback(() => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
    if (sustainedCleanupTimerRef.current !== null) {
      window.clearTimeout(sustainedCleanupTimerRef.current);
      sustainedCleanupTimerRef.current = null;
    }
    pianoSynth.stopAllNotes();
    setDemoMidis([]);
    setDemoBeatPulse(null);
    setIsDemoPlaying(false);
  }, []);

  // Reset modal when opening a different course
  useEffect(() => {
    clearTimers();
    // Sync lastSeqRef on open so any stale trigger from another screen never replays on step 0
    lastSeqRef.current = latestSeqRef.current;
    sustainedEntriesRef.current = [];
    lastStepAdvanceRef.current = 0;
    setExerciseIdx(0);
    setCompletedExerciseIds(new Set());
    setActiveStepIndex(0);
    setCurrentBeat(0);
    setStepStatuses({});
    updatePartialHits([]);
    lastMicAdvanceRef.current = 0;
    setHitFlashMidis([]);
    setSustainedHitMidis([]);
    setWrongMidi(null);
    setDirectionHint(null);
    setStepMissCount(0);
    setSparkleNotes({});
    setExtraIceBurstNotes({});
    setStreak(0);
    setExerciseJustCleared(false);
    setShowCelebration(false);
    setRewardSummary(null);
    awardedRef.current = false;
    advancingRef.current = false;
    if (!module?.courseId) return;
    return () => {
      clearTimers();
      micListener.setExpectedNotes(null);
      micListener.setPaused(false);
    };
  }, [module?.courseId, clearTimers, updatePartialHits]);

  const exercises = module?.exercises ?? [];
  const currentExercise: TheoryPracticeExercise | undefined = exercises[exerciseIdx];
  const activeStep: SongStep | undefined = currentExercise?.steps[activeStepIndex];

  const completeCallback = onCompleteTheory ?? onComplete;
  const feedbackSoundsEnabled = settings?.enableFeedbackSounds ?? enableFeedbackSounds;
  const colorizeNotes = settings?.colorizeNotes ?? true;
  const octaveLenient = settings?.octaveLenient ?? false;

  const triggerTheoryCompletion = useCallback(() => {
    if (!module || awardedRef.current) return;
    awardedRef.current = true;
    const maybeSummary = completeCallback?.(module.courseId);
    if (maybeSummary && typeof maybeSummary === 'object') {
      setRewardSummary(maybeSummary);
    }
  }, [completeCallback, module]);

  // Play interactive audio + visual demo for the current exercise
  const playExerciseDemo = useCallback(
    (ex: TheoryPracticeExercise) => {
      clearTimers();
      pianoSynth.unlock();
      setIsDemoPlaying(true);

      const bpm = ex.bpm ?? 80;
      const msPerBeat = (60 / bpm) * 1000;
      let maxEndMs = 450;

      ex.steps.forEach((st, idx) => {
        const startMs = Math.round(st.beat * msPerBeat) + 120;
        const durSec = ex.sustainSec ?? Math.max(0.28, (st.duration * msPerBeat) / 1000 * 0.92);
        const vel = ex.stepVelocities?.[st.id] ?? (st.notes.length > 1 ? 0.64 : 0.72);
        maxEndMs = Math.max(maxEndMs, startMs + Math.round(durSec * 1000));

        const id = window.setTimeout(() => {
          const midis = st.notes.map((note) => note.midi);
          if (midis.length > 1) {
            pianoSynth.playChord(midis, durSec, vel, false);
          } else if (midis.length === 1) {
            pianoSynth.playNote(midis[0], durSec, vel);
          }
          const acc = ex.accompanimentByStep?.[st.id];
          if (acc) {
            pianoSynth.playChord(acc.midis, acc.durationSec ?? 1.1, acc.velocity ?? 0.44, false);
          }
          if (ex.visualCue.kind === 'rhythm') {
            pianoSynth.playMetronomeClick(Math.floor(st.beat) % ex.visualCue.timeSignature[0] === 0);
            setDemoBeatPulse(Math.floor(st.beat));
          }
          // For challenges, let them hear the melody without giving away the keys visually
          if (!ex.isChallenge) {
            setDemoMidis(midis);
          }
          if (idx === ex.steps.length - 1) {
            const clearKeyId = window.setTimeout(() => setDemoMidis([]), Math.min(550, durSec * 900));
            timersRef.current.push(clearKeyId);
          }
        }, startMs);
        timersRef.current.push(id);
      });

      const endId = window.setTimeout(() => {
        setDemoMidis([]);
        setDemoBeatPulse(null);
        pianoSynth.markAudioOutput(450);
        setIsDemoPlaying(false);
      }, maxEndMs + 340);
      timersRef.current.push(endId);
    },
    [clearTimers]
  );

  // Reset exercise state and auto-play a quick visual/audio demo when switching exercises
  const selectExercise = useCallback(
    (nextIdx: number) => {
      if (!module) return;
      const bounded = Math.max(0, Math.min(module.exercises.length - 1, nextIdx));
      clearTimers();
      sustainedEntriesRef.current = [];
      lastStepAdvanceRef.current = 0;
      setShowCelebration(false);
      setExerciseIdx(bounded);
      setActiveStepIndex(0);
      setCurrentBeat(0);
      setStepStatuses({});
      updatePartialHits([]);
      lastMicAdvanceRef.current = 0;
      setHitFlashMidis([]);
      setSustainedHitMidis([]);
      setWrongMidi(null);
      setDirectionHint(null);
      setStepMissCount(0);
      setExerciseJustCleared(false);
      advancingRef.current = false;
      micListener.resetTracker();
    },
    [clearTimers, module, updatePartialHits]
  );

  // Auto-play demo when exercise changes (except on celebration screen)
  useEffect(() => {
    if (!currentExercise || showCelebration) return;
    const id = window.setTimeout(() => {
      playExerciseDemo(currentExercise);
    }, 240);
    timersRef.current.push(id);
    return () => window.clearTimeout(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [module?.courseId, exerciseIdx, showCelebration]);

  // Pause mic during demo playback or celebration fanfare (only while modal is open)
  useEffect(() => {
    if (!module) return;
    const shouldPause = isDemoPlaying || showCelebration || exerciseJustCleared;
    micListener.setPaused(shouldPause);
  }, [module, isDemoPlaying, showCelebration, exerciseJustCleared]);

  // Configure expected notes (single bass notes AND multi-note chords) synchronously in micListener
  useLayoutEffect(() => {
    if (micModalOpen) return;
    if (
      !module ||
      !currentExercise ||
      !activeStep ||
      showCelebration ||
      isDemoPlaying ||
      (currentExercise.freeChoiceMidis && currentExercise.freeChoiceMidis.length > 0)
    ) {
      micListener.setExpectedNotes(null);
    } else {
      micListener.setExpectedNotes(activeStep.notes.map((n) => n.midi));
    }
    return () => {
      if (!micModalOpen) micListener.setExpectedNotes(null);
    };
  }, [module, currentExercise, activeStep, showCelebration, isDemoPlaying, micModalOpen]);

  // Smoothly track beat position for SheetMusicView
  useEffect(() => {
    if (!activeStep) return;
    setCurrentBeat(activeStep.beat);
  }, [activeStep]);

  const triggerSparkles = useCallback((midis: number[]) => {
    setSparkleNotes((prev) => {
      const next = { ...prev };
      for (const m of midis) {
        next[m] = (next[m] ?? 0) + 1;
      }
      return next;
    });
  }, []);

  // Evaluate any piano note(s) played (touch, mic, MIDI, or PC keyboard — supports simultaneous chords!)
  const evaluatePlayedMidis = useCallback(
    (
      playedMidis: number[],
      playAudio: boolean,
      source: 'mic' | 'midi' | 'touch' | 'keyboard' = 'touch',
      timestampMs?: number
    ) => {
      if (playedMidis.length === 0) return;
      if (!module || !currentExercise || !activeStep || showCelebration || advancingRef.current) {
        return;
      }

      // Immediately interrupt demo if Olivia starts playing early
      if (isDemoPlaying) {
        clearTimers();
      }

      const nowMs = performance.now();
      const capturedAtMs = timestampMs || nowMs;
      const activeNow = liveActiveMidisRef.current;

      if (playAudio && (settings?.enableGuidePianoOnTouch ?? true)) {
        pianoSynth.unlock();
        const dur = currentExercise.sustainSec ?? 0.65;
        const vel = currentExercise.stepVelocities?.[activeStep.id] ?? 0.72;
        if (playedMidis.length > 1) {
          pianoSynth.playChord(playedMidis, dur, vel, true);
        } else {
          pianoSynth.playNote(playedMidis[0], dur, vel, true);
        }
      }

      // Free-choice composition jam mode (Level 10 Exercise 3)
      if (currentExercise.freeChoiceMidis && currentExercise.freeChoiceMidis.length > 0) {
        const effectiveFreeMidis = filterOctaveLenientHarmonicGhosts({
          playedMidis,
          targetMidis: currentExercise.freeChoiceMidis,
          sustainedEntries: sustainedEntriesRef.current,
          activeMidis: activeNow,
          octaveLenient,
          source,
          nowMs
        });
        if (effectiveFreeMidis.length === 0) return;

        const matchedAllowed = effectiveFreeMidis.filter((m) =>
          currentExercise.freeChoiceMidis!.some((allowed) =>
            matchesExpectedMidi(m, allowed, octaveLenient)
          )
        );
        if (matchedAllowed.length === 0) {
          if (
            shouldSuppressWrongMicTrigger({
              playedMidis: effectiveFreeMidis,
              sustainedEntries: sustainedEntriesRef.current,
              activeMidis: activeNow,
              lastStepAdvanceMs: lastStepAdvanceRef.current,
              nowMs,
              source
            })
          ) {
            return;
          }
          setWrongMidi(effectiveFreeMidis[0]);
          const id = window.setTimeout(() => setWrongMidi(null), 260);
          timersRef.current.push(id);
          return;
        }

        const acc = currentExercise.accompanimentByStep?.[activeStep.id];
        if (acc) {
          pianoSynth.playChord(acc.midis, acc.durationSec ?? 1.2, acc.velocity ?? 0.45, true);
        }

        const nextSustained = recordSustainedHits(
          sustainedEntriesRef.current,
          matchedAllowed.map((m) => ({ playedMidi: m, targetMidi: m })),
          activeNow,
          nowMs
        );
        syncSustainedState(nextSustained, activeNow, nowMs);

        const nextStreak = streak + 1;
        setStreak(nextStreak);
        setWrongMidi(null);
        setDirectionHint(null);
        setHitFlashMidis(matchedAllowed);
        triggerSparkles(matchedAllowed);
        setStepStatuses((prev) => ({ ...prev, [activeStep.id]: 'hit' }));
        if (source === 'mic') lastMicAdvanceRef.current = capturedAtMs;
        lastStepAdvanceRef.current = nowMs;

        const isLastStep = activeStepIndex >= currentExercise.steps.length - 1;
        if (isLastStep) {
          advancingRef.current = true;
          setExerciseJustCleared(true);
          const nextCompleted = new Set(completedExerciseIds);
          nextCompleted.add(currentExercise.id);
          setCompletedExerciseIds(nextCompleted);

          const nextId = window.setTimeout(() => {
            if (exerciseIdx >= module.exercises.length - 1) {
              triggerTheoryCompletion();
              setShowCelebration(true);
              pianoSynth.playCelebrationFanfare(3, feedbackSoundsEnabled);
              const chimeId = window.setTimeout(
                () => pianoSynth.playCoinChime(feedbackSoundsEnabled),
                720
              );
              timersRef.current.push(chimeId);
            } else {
              selectExercise(exerciseIdx + 1);
            }
          }, 900);
          timersRef.current.push(nextId);
        } else {
          setActiveStepIndex((i) => i + 1);
          const clearHitId = window.setTimeout(() => setHitFlashMidis([]), 260);
          timersRef.current.push(clearHitId);
        }
        return;
      }

      // Standard single-note or simultaneous-chord matching
      const visibleSustained = getVisibleSustainedMidis(sustainedEntriesRef.current, nowMs);
      const sustainedActiveMidis = Array.from(new Set([...activeNow, ...visibleSustained]));
      const heldAnchorMidis = getVisibleSustainedMidis(
        sustainedEntriesRef.current.filter((entry) => entry.isPlayedMidi),
        nowMs
      );
      const previousStepMidis =
        activeStepIndex > 0
          ? currentExercise.steps[activeStepIndex - 1].notes.map((n) => n.midi)
          : [];
      const targetMidisList = activeStep.notes.map((n) => n.midi);
      const effectivePlayedMidis = filterOctaveLenientHarmonicGhosts({
        playedMidis,
        targetMidis: targetMidisList,
        sustainedEntries: sustainedEntriesRef.current,
        activeMidis: sustainedActiveMidis,
        octaveLenient,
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
        octaveLenient,
        source,
        capturedAtMs,
        chordWindowMs: MIC_CHORD_WINDOW_MS,
        previousStepMidis,
        heldAnchorMidis
      });

      if (currentHits.length > 0) {
        const nextSustained = recordSustainedHits(
          sustainedEntriesRef.current,
          currentHits,
          activeNow,
          nowMs
        );

        setWrongMidi(null);
        setDirectionHint(null);
        triggerSparkles(currentHits.map((hit) => hit.targetMidi));

        if (!complete) {
          updatePartialHits(hits);
          syncSustainedState(nextSustained, activeNow, nowMs);
          return;
        }

        // Complete the step!
        const nextStreak = streak + 1;
        setStreak(nextStreak);
        updatePartialHits([]);
        syncSustainedState(nextSustained, activeNow, nowMs);
        setHitFlashMidis(Array.from(new Set([...targetMidisList, ...hits.map((hit) => hit.playedMidi)])));
        setStepMissCount(0);
        setStepStatuses((prev) => ({ ...prev, [activeStep.id]: 'hit' }));
        if (source === 'mic') lastMicAdvanceRef.current = capturedAtMs;
        lastStepAdvanceRef.current = nowMs;

        const isLastStep = activeStepIndex >= currentExercise.steps.length - 1;
        if (!micModalOpen) {
          const nextStep = isLastStep ? undefined : currentExercise.steps[activeStepIndex + 1];
          micListener.setExpectedNotes(nextStep ? nextStep.notes.map((n) => n.midi) : null);
        }
        if (isLastStep) {
          advancingRef.current = true;
          setExerciseJustCleared(true);
          const nextCompleted = new Set(completedExerciseIds);
          nextCompleted.add(currentExercise.id);
          setCompletedExerciseIds(nextCompleted);

          const isFinalExercise = exerciseIdx >= module.exercises.length - 1;
          const allDone = module.exercises.every((ex) => nextCompleted.has(ex.id));

          const nextId = window.setTimeout(() => {
            if (isFinalExercise || allDone) {
              triggerTheoryCompletion();
              setShowCelebration(true);
              pianoSynth.playCelebrationFanfare(3, feedbackSoundsEnabled);
              const chimeId = window.setTimeout(
                () => pianoSynth.playCoinChime(feedbackSoundsEnabled),
                720
              );
              timersRef.current.push(chimeId);
            } else {
              selectExercise(exerciseIdx + 1);
            }
          }, 850);
          timersRef.current.push(nextId);
        } else {
          setActiveStepIndex((i) => i + 1);
          const clearHitId = window.setTimeout(() => setHitFlashMidis([]), 240);
          timersRef.current.push(clearHitId);
        }
      } else {
        // Ignore residual mic triggers from still-sustained correct keys, overtones, post-advance grace,
        // or brief mid-chord interference right after a partial hit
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

        // Wrong key pressed -> pure visual feedback (no text!)
        const midi = effectivePlayedMidis[0];
        if (hits.length === 0) {
          setStreak(0);
        }
        setStepMissCount((c) => c + 1);
        setWrongMidi(midi);
        const nearestTarget = pickCoachingTargetMidi(midi, targetMidisList, hits);
        setDirectionHint(midi < nearestTarget ? 'right' : 'left');

        const clearWrongId = window.setTimeout(() => setWrongMidi(null), 320);
        timersRef.current.push(clearWrongId);
      }
    },
    [
      activeStep,
      activeStepIndex,
      clearTimers,
      completedExerciseIds,
      currentExercise,
      exerciseIdx,
      feedbackSoundsEnabled,
      isDemoPlaying,
      micModalOpen,
      module,
      octaveLenient,
      selectExercise,
      settings?.enableGuidePianoOnTouch,
      showCelebration,
      streak,
      syncSustainedState,
      triggerSparkles,
      triggerTheoryCompletion,
      updatePartialHits
    ]
  );

  const evaluatePlayedMidi = useCallback(
    (midi: number, playAudio: boolean, source: 'touch' | 'keyboard' = 'touch') =>
      evaluatePlayedMidis([midi], playAudio, source),
    [evaluatePlayedMidis]
  );

  // Live microphone / MIDI note listener (drains queued batches and keeps seq synced even while closed!)
  useEffect(() => {
    if (!lastTriggeredNote || lastTriggeredNote.seq <= lastSeqRef.current) return;
    if (!module) {
      lastSeqRef.current = lastTriggeredNote.seq;
      return;
    }
    const unseen = extractUnprocessedTriggers(lastTriggeredNote, lastSeqRef.current);
    if (unseen.length === 0) return;
    const groups = groupLessonTriggers(unseen, lastMicAdvanceRef.current);
    const first = groups[0];
    lastSeqRef.current = groups.length > 1 ? first.maxSeq : unseen[unseen.length - 1].seq;
    if (!first) return;
    evaluatePlayedMidis(first.midis, false, first.source ?? 'mic', first.timestampMs);
    if (groups.length > 1) {
      setTriggerDrainTick((t) => t + 1);
    }
  }, [lastTriggeredNote, evaluatePlayedMidis, module, triggerDrainTick]);

  // Reconcile sustained hit protection with release hysteresis so holding a key never turns it coral red
  useEffect(() => {
    const active = livePitch?.activeMidis ?? [];
    liveActiveMidisRef.current = active;
    if (sustainedEntriesRef.current.length === 0) return;
    const nowMs = performance.now();
    const nextEntries = reconcileSustainedHits(sustainedEntriesRef.current, active, nowMs);
    syncSustainedState(nextEntries, active, nowMs);
  }, [livePitch, syncSustainedState]);

  const handleClose = useCallback(() => {
    clearTimers();
    micListener.setExpectedNotes(null);
    micListener.setPaused(false);
    onClose();
  }, [clearTimers, onClose]);

  // PC keyboard support + Escape to close
  useEffect(() => {
    if (!module) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && !micModalOpen) {
        e.preventDefault();
        handleClose();
        return;
      }
      if (e.repeat || e.metaKey || e.ctrlKey || e.altKey || micModalOpen) return;
      if (
        e.target instanceof HTMLElement &&
        (e.target.isContentEditable ||
          e.target.tagName === 'INPUT' ||
          e.target.tagName === 'TEXTAREA' ||
          e.target.tagName === 'SELECT')
      ) {
        return;
      }
      const midi = PC_KEY_MAP[e.key.toLowerCase()];
      if (midi !== undefined) {
        evaluatePlayedMidi(midi, true, 'keyboard');
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [module, evaluatePlayedMidi, handleClose, micModalOpen]);

  const handlePlayPreviewMidis = useCallback((midis: number[]) => {
    pianoSynth.unlock();
    if (midis.length > 1) {
      pianoSynth.playChord(midis, 0.95, 0.68, true);
    } else if (midis.length === 1) {
      pianoSynth.playNote(midis[0], 0.8, 0.72, true);
    }
    setDemoMidis(midis);
    const id = window.setTimeout(() => setDemoMidis([]), 450);
    timersRef.current.push(id);
  }, []);

  // Compute keyboard target notes (hidden on challenges until 2 misses so it genuinely tests the skill!)
  const keyboardTargetNotes = useMemo(() => {
    if (!currentExercise || !activeStep || showCelebration) return [];
    if (currentExercise.freeChoiceMidis) return [];
    const showHintAfterMisses = currentExercise.isChallenge && stepMissCount >= 2;
    if (!currentExercise.showKeyGuides && !showHintAfterMisses) return [];
    return activeStep.notes.filter((note) => !partialHits.some((hit) => hit.targetMidi === note.midi));
  }, [activeStep, currentExercise, partialHits, showCelebration, stepMissCount]);

  const kassiaIceFire = settings?.kassiaIceFire ?? true;
  const highlightedHits = useMemo(
    () =>
      partialHits.length
        ? partialHits.flatMap((hit) => [hit.targetMidi, hit.playedMidi])
        : hitFlashMidis,
    [partialHits, hitFlashMidis]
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
    if (wrongMidi === null && liveHeardMidis.length === 0) return new Set<number>();
    return computeVisualWrongMidis({
      wrongMidi,
      targetMidis: keyboardTargetNotes.map((n) => n.midi),
      heardMidis: liveHeardMidis,
      hitMidis: highlightedHits,
      sustainedHitMidis,
      octaveLenient
    });
  }, [wrongMidi, keyboardTargetNotes, liveHeardMidis, highlightedHits, sustainedHitMidis, octaveLenient]);

  const iceFireActiveMidis = useMemo(() => {
    if (!kassiaIceFire) return EMPTY_MIDIS;
    const set = new Set<number>();
    for (const m of pressedMidis) {
      if (!visualWrongSet.has(m)) set.add(m);
    }
    for (const m of demoMidis) set.add(m);
    for (const m of highlightedHits) set.add(m);
    for (const m of sustainedHitMidis) set.add(m);
    for (const m of liveHeardMidis) {
      if (!visualWrongSet.has(m)) set.add(m);
    }
    return set.size > 0 ? Array.from(set).sort((a, b) => a - b) : EMPTY_MIDIS;
  }, [kassiaIceFire, pressedMidis, visualWrongSet, demoMidis, highlightedHits, sustainedHitMidis, liveHeardMidis]);

  useEffect(() => {
    const prevSet = new Set(prevPressedMidisRef.current);
    prevPressedMidisRef.current = pressedMidis;
    if (!kassiaIceFire || pressedMidis.length === 0) return;
    const newlyPressed = pressedMidis.filter((m) => !prevSet.has(m) && !visualWrongSet.has(m));
    if (newlyPressed.length > 0) {
      setExtraIceBurstNotes((prev) => {
        const next = { ...prev };
        for (const m of newlyPressed) next[m] = (next[m] ?? 0) + 1;
        return next;
      });
    }
  }, [kassiaIceFire, pressedMidis, visualWrongSet]);

  const iceFireBurstNotes = useMemo(() => {
    const merged: Record<number, number> = { ...sparkleNotes };
    for (const [key, count] of Object.entries(extraIceBurstNotes)) {
      const midi = Number(key);
      merged[midi] = (merged[midi] ?? 0) + count;
    }
    return merged;
  }, [sparkleNotes, extraIceBurstNotes]);

  if (!module || !currentExercise) return null;

  const catMood: CatMood = showCelebration || exerciseJustCleared
    ? 'celebrating'
    : isDemoPlaying
      ? 'teacher'
      : wrongMidi !== null
        ? 'encouraging'
        : streak >= 3
          ? 'streak'
          : streak > 0
            ? 'happy'
            : 'listening';

  const unlockedMilestoneCat = rewardSummary?.milestoneCatUnlocked
    ? CAT_MAP[rewardSummary.milestoneCatUnlocked]
    : null;

  return (
    <div
      className="fixed inset-0 z-50 bg-[#0c061c]/82 backdrop-blur-md flex items-center justify-center p-2 sm:p-4 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-label={`Teoría en el Piano Nivel ${module.levelNumber}`}
      onClick={handleClose}
    >
      {/* Confetti celebration rain */}
      {showCelebration && (
        <div
          className="pointer-events-none fixed inset-0 z-[60] overflow-hidden"
          aria-hidden="true"
        >
          {CONFETTI_PIECES.map((piece) => (
            <span
              key={piece.id}
              className={`confetti-piece absolute -top-6 select-none ${piece.sizeClass}`}
              style={
                {
                  left: `${piece.leftPct}%`,
                  animationDelay: `${piece.delayMs}ms`,
                  '--fall-dur': `${piece.durSec}s`,
                  '--drift-x': `${piece.driftPx}px`
                } as React.CSSProperties
              }
            >
              {piece.symbol}
            </span>
          ))}
        </div>
      )}

      <div
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-4xl surface-card bg-michi-pattern border-2 border-[var(--surface-border)] rounded-[2rem] overflow-hidden flex flex-col max-h-[95vh] animate-pop-bounce"
      >
        {/* Compact Icon & Symbol Header (ZERO prose text) */}
        <div
          className="px-4 sm:px-6 py-3 border-b border-[var(--surface-border)] flex items-center justify-between gap-2.5"
          style={{
            background:
              'linear-gradient(135deg, var(--piano-frame-dark) 0%, var(--accent-solid) 58%, var(--accent-secondary) 100%)'
          }}
        >
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-10 h-10 rounded-2xl bg-white/25 backdrop-blur-sm border border-white/35 flex items-center justify-center text-xl shrink-0 shadow-sm">
              {module.emoji}
            </div>
            <div className="flex items-center gap-2 min-w-0">
              <span className="px-2.5 py-1 rounded-xl bg-black/25 border border-white/25 font-display font-black text-white text-sm shrink-0">
                🎹 {module.levelNumber}
              </span>
              <span className="px-3 py-1 rounded-xl bg-white/20 border border-white/30 font-display font-black text-white text-sm sm:text-base truncate">
                {currentExercise.emoji} {currentExercise.badge}
              </span>
              {(isCompleted || showCelebration) && (
                <span
                  className="w-7 h-7 rounded-full bg-emerald-400/35 border border-white/40 text-white flex items-center justify-center shrink-0"
                  aria-label="Completada"
                >
                  <CheckCircle2 className="w-4 h-4" />
                </span>
              )}
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            {onOpenMicModal && (
              <button
                type="button"
                onClick={onOpenMicModal}
                aria-label="Micrófono"
                className={`w-10 h-10 rounded-full border flex items-center justify-center transition-all ${
                  micStatus === 'listening'
                    ? 'bg-emerald-500 border-emerald-200 text-white shadow-md animate-pulse-soft'
                    : 'bg-white/20 hover:bg-white/30 border-white/30 text-white'
                }`}
              >
                <Mic className="w-4 h-4" />
              </button>
            )}
            <button
              type="button"
              onClick={handleClose}
              aria-label="Cerrar"
              className="w-10 h-10 rounded-full bg-white/20 hover:bg-white/30 border border-white/30 text-white flex items-center justify-center transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Visual Exercise Progress Pills */}
        <div className="px-4 sm:px-6 py-2.5 flex items-center gap-2 bg-[var(--surface-muted)] border-b border-[var(--surface-border)]">
          <div className="flex-1 flex items-center gap-1.5 sm:gap-2">
            {exercises.map((ex, idx) => {
              const active = !showCelebration && idx === exerciseIdx;
              const done = completedExerciseIds.has(ex.id);
              return (
                <button
                  key={ex.id}
                  type="button"
                  onClick={() => selectExercise(idx)}
                  aria-label={`Ejercicio ${idx + 1}`}
                  className={`h-7 rounded-full border-2 transition-all flex items-center justify-center text-xs font-black gap-1 ${
                    active
                      ? ex.isChallenge
                        ? 'flex-[1.5] bg-amber-400 border-amber-500 text-amber-950 shadow-sm'
                        : 'flex-[1.5] bg-[var(--accent-solid)] border-[var(--accent-primary)] text-white shadow-sm'
                      : done
                        ? 'flex-1 bg-emerald-500/20 border-emerald-400/70 text-emerald-300'
                        : 'flex-1 bg-[var(--surface)] border-[var(--surface-border)] text-[var(--text-muted)] hover:border-[var(--accent-primary)]/50'
                  }`}
                >
                  <span aria-hidden="true">
                    {done ? '🐾' : ex.isChallenge ? '⭐' : active ? '🎹' : idx + 1}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Main Interactive Piano Practice Body */}
        {showCelebration ? (
          <div className="flex-1 overflow-y-auto px-5 py-8 flex flex-col items-center justify-center gap-5">
            <div className="relative">
              <CatMascot
                catId={catId}
                accessories={accessories}
                mood="celebrating"
                size="lg"
                label="Celebrando"
              />
            </div>

            <div className="flex items-center gap-2 text-3xl sm:text-4xl animate-star-pop">
              <span>⭐</span>
              <span>🎹</span>
              <span>⭐</span>
            </div>

            {/* Pure Icon & Number Reward Chips */}
            <div className="flex flex-wrap items-center justify-center gap-2.5">
              {rewardSummary && rewardSummary.coinsEarned > 0 && (
                <span className="animate-star-pop inline-flex items-center gap-1.5 px-5 py-2 rounded-full bg-amber-400 text-amber-950 font-display font-black text-lg shadow-md">
                  +{rewardSummary.coinsEarned} 🐟
                </span>
              )}
              {rewardSummary?.dailyGoalJustCompleted && (
                <span className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-emerald-500 text-white font-display font-black text-base shadow-md">
                  🎯 ✓
                </span>
              )}
              {rewardSummary?.newlyUnlockedBadges.map((b) => (
                <span
                  key={b.id}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[var(--surface)] border-2 border-amber-400/70 text-lg shadow-sm"
                >
                  <span>{b.emoji}</span>
                  <Sparkles className="w-4 h-4 text-amber-400" />
                </span>
              ))}
              {unlockedMilestoneCat && (
                <span className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-gradient-to-r from-fuchsia-500 to-purple-600 text-white font-display font-black text-base shadow-md">
                  👑 {unlockedMilestoneCat.emoji}
                </span>
              )}
            </div>

            <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => selectExercise(0)}
                aria-label="Repetir"
                className="btn-tactile px-5 py-3 rounded-2xl bg-[var(--surface)] border-2 border-[var(--surface-border)] text-[var(--text-primary)] font-display font-black text-base flex items-center gap-2"
              >
                <RotateCcw className="w-5 h-5" />
                <span>🎹</span>
              </button>

              {onStartFirstLesson ? (
                <button
                  type="button"
                  onClick={() => {
                    triggerTheoryCompletion();
                    handleClose();
                    onStartFirstLesson();
                  }}
                  aria-label="Ir a la primera lección"
                  className="btn-tactile px-7 py-3.5 rounded-2xl bg-emerald-500 hover:bg-emerald-400 border-emerald-700 text-white font-display font-black text-lg flex items-center gap-2.5 shadow-lg"
                >
                  <Play className="w-5 h-5 fill-white" />
                  <span>🎹</span>
                  <ArrowRight className="w-5 h-5" />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={handleClose}
                  aria-label="Terminar"
                  className="btn-tactile px-7 py-3.5 rounded-2xl bg-emerald-500 hover:bg-emerald-400 border-emerald-700 text-white font-display font-black text-lg flex items-center gap-2 shadow-lg"
                >
                  <CheckCircle2 className="w-5 h-5" />
                </button>
              )}
            </div>
          </div>
        ) : (
          <div className="flex-1 overflow-y-auto px-3.5 sm:px-6 py-2.5 sm:py-3.5 flex flex-col justify-between gap-2.5">
            {/* Top Interactive Visual & Mascot Row */}
            <div className="flex flex-col sm:flex-row items-center gap-2.5">
              {/* Mascot + Big Replay Demo Button */}
              <div className="flex sm:flex-col items-center gap-2 shrink-0">
                <div className="relative">
                  <CatMascot
                    catId={catId}
                    accessories={accessories}
                    mood={catMood}
                    size="sm"
                    label="Mascota"
                  />
                  {exerciseJustCleared && (
                    <span className="absolute -top-2 -right-2 w-8 h-8 rounded-full bg-emerald-500 text-white flex items-center justify-center text-base font-black shadow-lg animate-star-pop">
                      ✓
                    </span>
                  )}
                </div>

                <button
                  type="button"
                  onClick={() => playExerciseDemo(currentExercise)}
                  aria-label="Escuchar demostración"
                  className={`btn-tactile w-11 h-11 rounded-2xl border-2 flex items-center justify-center transition-all ${
                    isDemoPlaying
                      ? 'bg-fuchsia-500 border-white text-white shadow-tactile-lila scale-105'
                      : 'bg-[var(--surface)] hover:bg-[var(--accent-primary-soft)] border-[var(--pill-border)] text-[var(--accent-primary)]'
                  }`}
                >
                  <Volume2 className={`w-5 h-5 ${isDemoPlaying ? 'animate-pulse' : ''}`} />
                </button>
              </div>

              {/* Pure Musical Visual Cue / Interactive Staff */}
              <div className="flex-1 w-full min-w-0">
                <VisualConceptStage
                  exercise={currentExercise}
                  activeStep={activeStep}
                  activeStepIndex={activeStepIndex}
                  currentBeat={currentBeat}
                  stepStatuses={stepStatuses}
                  heardMidi={livePitch?.midi ?? null}
                  heardMidis={livePitch?.activeMidis ?? []}
                  demoBeatPulse={demoBeatPulse}
                  colorizeNotes={colorizeNotes}
                  onPlayPreviewMidis={handlePlayPreviewMidis}
                />
              </div>
            </div>

            {/* Step Progress Dots + Directional Hint Arrow (ZERO text!) */}
            <div className="flex items-center justify-center gap-2 min-h-[24px]">
              {directionHint === 'left' && (
                <span className="px-2.5 py-0.5 rounded-full bg-rose-500/20 border border-rose-400/60 text-rose-300 font-black text-base animate-pulse">
                  ←
                </span>
              )}

              <div className="flex items-center gap-1.5 flex-wrap justify-center">
                {currentExercise.steps.map((st, idx) => {
                  const status = stepStatuses[st.id] ?? 'pending';
                  const isCur = idx === activeStepIndex;
                  return (
                    <span
                      key={st.id}
                      className={`rounded-full transition-all flex items-center justify-center font-black ${
                        status === 'hit'
                          ? 'w-5 h-5 bg-emerald-500 text-white text-[10px]'
                          : isCur
                            ? 'w-6 h-6 bg-[var(--accent-solid)] text-white text-xs ring-2 ring-fuchsia-300/60 scale-110'
                            : 'w-3 h-3 bg-[var(--surface-border)]'
                      }`}
                    >
                      {status === 'hit' ? '✓' : isCur ? '♪' : ''}
                    </span>
                  );
                })}
              </div>

              {directionHint === 'right' && (
                <span className="px-2.5 py-0.5 rounded-full bg-rose-500/20 border border-rose-400/60 text-rose-300 font-black text-base animate-pulse">
                  →
                </span>
              )}
            </div>

            {/* Full Interactive Piano Keyboard (Touch + Mic + PC Keyboard) */}
            <div className="relative w-full overflow-visible">
              <KassiaIceFireCanvas
                minMidi={currentExercise.keyRange[0]}
                maxMidi={currentExercise.keyRange[1]}
                activeMidis={iceFireActiveMidis}
                burstNotes={iceFireBurstNotes}
                enabled={kassiaIceFire}
                insetXClass="inset-x-1.5"
                className="absolute inset-x-0 bottom-[calc(100%-16px)] h-28 sm:h-32 z-30"
              />
              <PianoKeyboard
                minMidi={currentExercise.keyRange[0]}
                maxMidi={currentExercise.keyRange[1]}
                targetNotes={keyboardTargetNotes}
                heardMidi={livePitch?.midi ?? null}
                heardMidis={livePitch?.activeMidis ?? []}
                hitMidis={highlightedHits}
                sustainedHitMidis={sustainedHitMidis}
                demoMidis={demoMidis}
                spotlightMidis={currentExercise.spotlightMidis}
                wrongMidi={wrongMidi}
                octaveLenient={octaveLenient}
                kassiaIceFire={kassiaIceFire}
                onPressedMidisChange={setPressedMidis}
                showNoteNames={currentExercise.showKeyNoteNames}
                hideBlackKeyNames={currentExercise.hideBlackKeyNames}
                showFingerNumbers={currentExercise.showFingerNumbers}
                colorizeNotes={colorizeNotes}
                keyEffectId={keyEffectId}
                sparkleNotes={kassiaIceFire && keyEffectId === 'sparkles' ? undefined : sparkleNotes}
                heightClass={currentExercise.clef === 'grand' ? 'h-32 sm:h-36' : 'h-40 sm:h-44'}
                onKeyPress={(midi) => evaluatePlayedMidi(midi, true, 'touch')}
              />
            </div>
          </div>
        )}

        {/* Minimal Icon Footer Controls (ZERO text) */}
        {!showCelebration && (
          <div className="px-4 sm:px-6 py-3 bg-[var(--surface-muted)] border-t border-[var(--surface-border)] flex items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => selectExercise(exerciseIdx - 1)}
              disabled={exerciseIdx === 0}
              aria-label="Ejercicio anterior"
              className="btn-tactile w-12 h-11 rounded-2xl bg-[var(--surface)] hover:bg-[var(--accent-primary-soft)] disabled:opacity-35 border border-[var(--surface-border)] text-[var(--text-primary)] flex items-center justify-center"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>

            <button
              type="button"
              onClick={() => selectExercise(exerciseIdx)}
              aria-label="Reiniciar ejercicio"
              className="btn-tactile w-12 h-11 rounded-2xl bg-[var(--surface)] hover:bg-[var(--accent-primary-soft)] border border-[var(--surface-border)] text-[var(--text-secondary)] flex items-center justify-center"
            >
              <RotateCcw className="w-5 h-5" />
            </button>

            <button
              type="button"
              onClick={() => {
                if (exerciseIdx >= exercises.length - 1) {
                  triggerTheoryCompletion();
                  setShowCelebration(true);
                  pianoSynth.playCelebrationFanfare(3, feedbackSoundsEnabled);
                } else {
                  selectExercise(exerciseIdx + 1);
                }
              }}
              aria-label={
                exerciseIdx >= exercises.length - 1 ? 'Completar' : 'Siguiente ejercicio'
              }
              className="btn-tactile w-14 h-11 rounded-2xl text-white flex items-center justify-center shadow-tactile-lila border-[var(--piano-frame-dark)]"
              style={{
                background:
                  exerciseIdx >= exercises.length - 1
                    ? 'linear-gradient(135deg, #10b981 0%, #059669 100%)'
                    : 'linear-gradient(135deg, var(--accent-solid) 0%, var(--accent-secondary) 100%)'
              }}
            >
              {exerciseIdx >= exercises.length - 1 ? (
                <CheckCircle2 className="w-5 h-5" />
              ) : (
                <ArrowRight className="w-5 h-5" />
              )}
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
