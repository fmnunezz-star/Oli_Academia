import React, { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { ArrowLeft, Mic, Sparkles, Trophy, Volume2 } from 'lucide-react';
import { MicStatus, micListener } from '../audio/micListener';
import { pianoSynth } from '../audio/pianoSynth';
import { pickEncouragePhrase } from '../data/rewardsCatalog';
import {
  AccessoryId,
  CatId,
  CatMood,
  GameRewardSummary,
  KeyEffectId,
  PitchDetection,
  SongStep,
  UserSettings
} from '../types/music';
import { getNoteColor, midiToSolfege } from '../music/noteUtils';
import { CatMascot } from './CatMascot';
import { CelebrationOverlay } from './CelebrationOverlay';
import { KassiaIceFireCanvas } from './KassiaIceFireCanvas';
import { MicLevelMeter } from './MicLevelMeter';
import { PianoKeyboard } from './PianoKeyboard';
import { SheetMusicView } from './SheetMusicView';
import {
  SustainedHitEntry,
  TriggeredNotePacket,
  computeVisualWrongMidis,
  extractUnprocessedTriggers,
  filterOctaveLenientHarmonicGhosts,
  getNextSustainedExpiryDelayMs,
  getVisibleSustainedMidis,
  groupTriggerEvents,
  matchesExpectedMidi,
  recordSustainedHits,
  reconcileSustainedHits,
  shouldSuppressWrongMicTrigger
} from './lessonNoteLogic';

export interface NoteGameResult {
  score: number;
  accuracy: number;
  maxStreak: number;
  notesHit: number;
  durationSeconds: number;
}

export interface NoteGameProps {
  settings: UserSettings;
  micStatus: MicStatus;
  livePitch: PitchDetection | null;
  lastTriggeredNote: TriggeredNotePacket | null;
  micModalOpen?: boolean;
  bestScore: number;
  catId?: CatId;
  accessories?: AccessoryId[];
  keyEffectId?: KeyEffectId;
  onOpenMicModal: () => void;
  onOpenRewards?: () => void;
  onFinish: (result: NoteGameResult) => GameRewardSummary | void;
  onBack: () => void;
}

const LEVELS = {
  basico: { label: 'Do, Re, Mi', notes: [60, 62, 64] },
  cinco: { label: '5 Dedos (Do–Sol)', notes: [60, 62, 64, 65, 67] },
  octava: { label: 'Octava (Do–Do5)', notes: [60, 62, 64, 65, 67, 69, 71, 72] }
};

type GameLevel = keyof typeof LEVELS;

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

export const NoteGame: React.FC<NoteGameProps> = ({
  settings,
  micStatus,
  livePitch,
  lastTriggeredNote,
  micModalOpen = false,
  bestScore,
  catId = 'lulu',
  accessories = [],
  keyEffectId = 'sparkles',
  onOpenMicModal,
  onOpenRewards,
  onFinish,
  onBack
}) => {
  const [level, setLevel] = useState<GameLevel>('cinco');
  const [targetMidi, setTargetMidi] = useState<number>(60);
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [maxStreak, setMaxStreak] = useState(0);
  const [wrongAttempts, setWrongAttempts] = useState(0);
  const [roundMissCount, setRoundMissCount] = useState(0);
  const [round, setRound] = useState(1);
  const [totalRounds] = useState(12);
  const [feedback, setFeedback] = useState<{ text: string; type: 'ok' | 'hint' } | null>(null);
  const [hitFlash, setHitFlash] = useState<number[]>([]);
  const [sustainedHitMidis, setSustainedHitMidis] = useState<number[]>([]);
  const [wrongFlash, setWrongFlash] = useState<number[]>([]);
  const [sparkleNotes, setSparkleNotes] = useState<Record<number, number>>({});
  const [pressedMidis, setPressedMidis] = useState<number[]>(EMPTY_MIDIS);
  const [extraIceBurstNotes, setExtraIceBurstNotes] = useState<Record<number, number>>({});
  const [triggerDrainTick, setTriggerDrainTick] = useState(0);
  const [completionState, setCompletionState] = useState<{
    score: number;
    stars: 1 | 2 | 3;
    accuracy: number;
    maxStreak: number;
    summary?: GameRewardSummary;
  } | null>(null);

  const lastSeqRef = useRef<number>(lastTriggeredNote?.seq ?? -1);
  const startTimeRef = useRef<number>(Date.now());
  const isAdvancingRef = useRef<boolean>(false);
  const lastRoundAdvanceRef = useRef<number>(0);
  const wrongFlashTimerRef = useRef<number | null>(null);
  const roundAdvanceTimerRef = useRef<number | null>(null);
  const sustainedCleanupTimerRef = useRef<number | null>(null);
  const sustainedEntriesRef = useRef<SustainedHitEntry[]>([]);
  const liveActiveMidisRef = useRef<number[]>(livePitch?.activeMidis ?? []);
  const prevPressedMidisRef = useRef<number[]>(EMPTY_MIDIS);

  liveActiveMidisRef.current = livePitch?.activeMidis ?? [];

  const syncSustainedState = useCallback(
    (nextEntries: SustainedHitEntry[], activeMidis: number[], nowMs: number) => {
      sustainedEntriesRef.current = nextEntries;
      const visible = getVisibleSustainedMidis(nextEntries, nowMs);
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
    []
  );

  useEffect(() => {
    return () => {
      if (wrongFlashTimerRef.current !== null) {
        window.clearTimeout(wrongFlashTimerRef.current);
      }
      if (roundAdvanceTimerRef.current !== null) {
        window.clearTimeout(roundAdvanceTimerRef.current);
      }
      if (sustainedCleanupTimerRef.current !== null) {
        window.clearTimeout(sustainedCleanupTimerRef.current);
      }
      pianoSynth.stopAllNotes();
    };
  }, []);

  const pickNextNote = useCallback((lvl: GameLevel, avoid?: number) => {
    const pool = LEVELS[lvl].notes;
    const filtered =
      pool.length > 1 && avoid !== undefined ? pool.filter((n) => n !== avoid) : pool;
    return filtered[Math.floor(Math.random() * filtered.length)];
  }, []);

  const restart = useCallback(
    (lvl: GameLevel = level) => {
      setLevel(lvl);
      setScore(0);
      setStreak(0);
      setMaxStreak(0);
      setWrongAttempts(0);
      setRoundMissCount(0);
      setRound(1);
      setCompletionState(null);
      setFeedback(null);
      setHitFlash([]);
      sustainedEntriesRef.current = [];
      setSustainedHitMidis([]);
      setWrongFlash([]);
      if (wrongFlashTimerRef.current !== null) {
        window.clearTimeout(wrongFlashTimerRef.current);
        wrongFlashTimerRef.current = null;
      }
      if (roundAdvanceTimerRef.current !== null) {
        window.clearTimeout(roundAdvanceTimerRef.current);
        roundAdvanceTimerRef.current = null;
      }
      if (sustainedCleanupTimerRef.current !== null) {
        window.clearTimeout(sustainedCleanupTimerRef.current);
        sustainedCleanupTimerRef.current = null;
      }
      setSparkleNotes({});
      setExtraIceBurstNotes({});
      isAdvancingRef.current = false;
      lastRoundAdvanceRef.current = 0;
      startTimeRef.current = Date.now();
      setTargetMidi(pickNextNote(lvl));
      micListener.setPaused(false);
    },
    [level, pickNextNote]
  );

  // Keep micListener expectedNotes synced immediately with the target note (unless MicCalibrationModal owns it)
  useLayoutEffect(() => {
    if (micModalOpen) return;
    micListener.setExpectedNotes(!completionState ? [targetMidi] : null);
    return () => {
      if (!micModalOpen) micListener.setExpectedNotes(null);
    };
  }, [targetMidi, completionState, micModalOpen]);

  // Pause microphone listening while CelebrationOverlay is playing festive audio
  useEffect(() => {
    micListener.setPaused(Boolean(completionState));
    return () => {
      micListener.setPaused(false);
    };
  }, [completionState]);

  const handleInputMidis = useCallback(
    (playedMidis: number[], source: 'mic' | 'midi' | 'touch' | 'keyboard' = 'touch') => {
      if (playedMidis.length === 0 || completionState || isAdvancingRef.current) return;

      const nowMs = performance.now();
      const activeNow = liveActiveMidisRef.current;
      const effectivePlayedMidis = filterOctaveLenientHarmonicGhosts({
        playedMidis,
        targetMidis: [targetMidi],
        sustainedEntries: sustainedEntriesRef.current,
        activeMidis: activeNow,
        octaveLenient: settings.octaveLenient,
        source,
        nowMs
      });
      if (effectivePlayedMidis.length === 0) return;

      const matchedMidi =
        effectivePlayedMidis.find((m) => m === targetMidi) ??
        effectivePlayedMidis.find((m) =>
          matchesExpectedMidi(m, targetMidi, settings.octaveLenient)
        );

      if (matchedMidi !== undefined) {
        isAdvancingRef.current = true;
        lastRoundAdvanceRef.current = nowMs;
        setWrongFlash([]);
        if (wrongFlashTimerRef.current !== null) {
          window.clearTimeout(wrongFlashTimerRef.current);
          wrongFlashTimerRef.current = null;
        }
        const nextSustained = recordSustainedHits(
          sustainedEntriesRef.current,
          [{ playedMidi: matchedMidi, targetMidi }],
          activeNow,
          nowMs
        );
        syncSustainedState(nextSustained, activeNow, nowMs);

        const nextStreak = streak + 1;
        const nextMaxStreak = Math.max(maxStreak, nextStreak);
        const points = 10 + Math.min(15, nextStreak * 2);
        const nextScore = score + points;

        setScore(nextScore);
        setStreak(nextStreak);
        setMaxStreak(nextMaxStreak);
        setRoundMissCount(0);
        setHitFlash(Array.from(new Set([targetMidi, matchedMidi])));
        setSparkleNotes((prev) => ({ ...prev, [targetMidi]: (prev[targetMidi] ?? 0) + 1 }));
        setFeedback({
          text:
            nextStreak >= 4
              ? `¡Racha x${nextStreak}! ¡Imparable, ${settings.studentName}! 🐾✨`
              : `¡Sí! Era ${midiToSolfege(targetMidi)} ✨`,
          type: 'ok'
        });

        if (roundAdvanceTimerRef.current !== null) {
          window.clearTimeout(roundAdvanceTimerRef.current);
        }
        roundAdvanceTimerRef.current = window.setTimeout(() => {
          roundAdvanceTimerRef.current = null;
          setHitFlash([]);
          if (round >= totalRounds) {
            micListener.setPaused(true);
            const accuracy = Math.max(
              40,
              Math.min(100, Math.round((totalRounds / Math.max(1, totalRounds + wrongAttempts)) * 100))
            );
            const stars: 1 | 2 | 3 = accuracy >= 90 ? 3 : accuracy >= 70 ? 2 : 1;
            const durationSeconds = Math.max(
              5,
              Math.round((Date.now() - startTimeRef.current) / 1000)
            );
            const summary = onFinish({
              score: nextScore,
              accuracy,
              maxStreak: nextMaxStreak,
              notesHit: totalRounds,
              durationSeconds
            });
            setCompletionState({
              score: nextScore,
              stars,
              accuracy,
              maxStreak: nextMaxStreak,
              summary: summary ?? undefined
            });
          } else {
            setRound((r) => r + 1);
            setTargetMidi((prev) => {
              const next = pickNextNote(level, prev);
              if (!micModalOpen) micListener.setExpectedNotes([next]);
              return next;
            });
            lastRoundAdvanceRef.current = performance.now();
            isAdvancingRef.current = false;
          }
        }, 420);
      } else {
        if (
          shouldSuppressWrongMicTrigger({
            playedMidis: effectivePlayedMidis,
            sustainedEntries: sustainedEntriesRef.current,
            activeMidis: activeNow,
            lastStepAdvanceMs: lastRoundAdvanceRef.current,
            nowMs,
            source
          })
        ) {
          return;
        }
        const midi = effectivePlayedMidis[0];
        setWrongFlash(effectivePlayedMidis);
        if (wrongFlashTimerRef.current !== null) {
          window.clearTimeout(wrongFlashTimerRef.current);
        }
        wrongFlashTimerRef.current = window.setTimeout(() => {
          setWrongFlash([]);
          wrongFlashTimerRef.current = null;
        }, 750);

        const nextMisses = roundMissCount + 1;
        setWrongAttempts((w) => w + 1);
        setRoundMissCount(nextMisses);
        setStreak(0);
        const dirHint =
          midi < targetMidi
            ? 'un pasito más a la derecha →'
            : 'un pasito más a la izquierda ←';
        setFeedback({
          text:
            nextMisses >= 2
              ? `${pickEncouragePhrase(settings.studentName, round + nextMisses)} Tocaste ${midiToSolfege(midi)} · Buscamos ${midiToSolfege(targetMidi)} (${dirHint})`
              : `Casi 🐱 Tocaste ${midiToSolfege(midi)} · Probá ${midiToSolfege(targetMidi)} (${dirHint})`,
          type: 'hint'
        });
      }
    },
    [
      completionState,
      level,
      maxStreak,
      micModalOpen,
      onFinish,
      pickNextNote,
      round,
      roundMissCount,
      score,
      settings.octaveLenient,
      settings.studentName,
      streak,
      syncSustainedState,
      targetMidi,
      totalRounds,
      wrongAttempts
    ]
  );

  const handleInputMidi = useCallback(
    (midi: number, source: 'touch' | 'keyboard' = 'touch') => handleInputMidis([midi], source),
    [handleInputMidis]
  );

  // React to live microphone / MIDI triggered notes (consumes full midis[] batches without dropping rapid triggers)
  useEffect(() => {
    const unseen = extractUnprocessedTriggers(lastTriggeredNote, lastSeqRef.current);
    if (unseen.length === 0) return;
    const groups = groupTriggerEvents(unseen);
    const first = groups[0];
    lastSeqRef.current = first.maxSeq;
    handleInputMidis(first.midis, first.source ?? 'mic');
    if (groups.length > 1) {
      setTriggerDrainTick((t) => t + 1);
    }
  }, [lastTriggeredNote, handleInputMidis, triggerDrainTick]);

  // Reconcile sustained hit protection with release hysteresis
  useEffect(() => {
    const active = livePitch?.activeMidis ?? [];
    liveActiveMidisRef.current = active;
    if (sustainedEntriesRef.current.length === 0) return;
    const nowMs = performance.now();
    const nextEntries = reconcileSustainedHits(sustainedEntriesRef.current, active, nowMs);
    syncSustainedState(nextEntries, active, nowMs);
  }, [livePitch, syncSustainedState]);

  // PC Keyboard support for desktop testing & play
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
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
        pianoSynth.unlock();
        if (settings.enableGuidePianoOnTouch) {
          pianoSynth.playNote(midi, 0.65, 0.6, true);
        }
        handleInputMidi(midi, 'keyboard');
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [handleInputMidi, micModalOpen, settings.enableGuidePianoOnTouch]);

  const kassiaIceFire = settings.kassiaIceFire ?? true;
  const kbMinMidi = settings.keyboardLayoutMode === 'auto' ? 48 : 36;
  const kbMaxMidi = settings.keyboardLayoutMode === 'auto' ? 76 : 84;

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
    if (wrongFlash.length === 0 && liveHeardMidis.length === 0) {
      return new Set<number>();
    }
    return computeVisualWrongMidis({
      wrongMidi: null,
      wrongMidis: wrongFlash,
      targetMidis: [],
      heardMidis: liveHeardMidis,
      hitMidis: hitFlash,
      sustainedHitMidis,
      octaveLenient: settings.octaveLenient
    });
  }, [wrongFlash, liveHeardMidis, hitFlash, sustainedHitMidis, settings.octaveLenient]);

  const iceFireActiveMidis = useMemo(() => {
    if (!kassiaIceFire) return EMPTY_MIDIS;
    const set = new Set<number>();
    for (const m of pressedMidis) {
      if (!visualWrongSet.has(m)) set.add(m);
    }
    for (const m of hitFlash) set.add(m);
    for (const m of sustainedHitMidis) set.add(m);
    for (const m of liveHeardMidis) {
      if (!visualWrongSet.has(m)) set.add(m);
    }
    return set.size > 0 ? Array.from(set).sort((a, b) => a - b) : EMPTY_MIDIS;
  }, [kassiaIceFire, pressedMidis, visualWrongSet, hitFlash, sustainedHitMidis, liveHeardMidis]);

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

  const singleStep: SongStep[] = useMemo(
    () => [
      {
        id: 'game-note',
        beat: 0,
        duration: 2,
        notes: [{ midi: targetMidi }]
      }
    ],
    [targetMidi]
  );

  const color = getNoteColor(targetMidi);

  const catMood: CatMood = completionState
    ? 'celebrating'
    : feedback?.type === 'hint'
      ? 'encouraging'
      : streak >= 3
        ? 'streak'
        : feedback?.type === 'ok'
          ? 'happy'
          : micStatus === 'listening'
            ? 'listening'
            : 'idle';

  const roundProgressPct = Math.round(((Math.min(round, totalRounds) - 1) / totalRounds) * 100);

  return (
    <div
      className="min-h-screen flex flex-col bg-michi-pattern"
      style={{ color: 'var(--text-primary)' }}
    >
      {/* Top Bar */}
      <header
        className="px-4 sm:px-6 py-3 border-b backdrop-blur-md flex flex-wrap items-center justify-between gap-3 sticky top-0 z-30"
        style={{
          backgroundColor: 'var(--surface-translucent)',
          borderColor: 'var(--surface-border)'
        }}
      >
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onBack}
            className="btn-tactile px-3.5 py-2 rounded-xl border font-display font-bold text-sm flex items-center gap-1.5"
            style={{
              backgroundColor: 'var(--surface-muted)',
              borderColor: 'var(--surface-border)',
              color: 'var(--text-primary)'
            }}
          >
            <ArrowLeft className="w-4 h-4" />
            Inicio
          </button>
          <div>
            <h1
              className="font-display font-bold text-base sm:text-lg leading-tight"
              style={{ color: 'var(--text-primary)' }}
            >
              🎯 Juego: ¿Dónde está la nota?
            </h1>
            <div className="flex items-center gap-2 mt-0.5">
              <div
                className="w-24 sm:w-32 h-2 rounded-full overflow-hidden border"
                style={{
                  backgroundColor: 'var(--surface-muted)',
                  borderColor: 'var(--surface-border)'
                }}
              >
                <div
                  className="h-full bg-gradient-to-r from-purple-500 to-pink-500 transition-all duration-300"
                  style={{ width: `${completionState ? 100 : roundProgressPct}%` }}
                />
              </div>
              <p className="text-xs font-bold" style={{ color: 'var(--text-secondary)' }}>
                Ronda {Math.min(round, totalRounds)}/{totalRounds} · Récord:{' '}
                {Math.max(bestScore, score)} pts
              </p>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2 sm:gap-2.5">
          {streak >= 2 && (
            <div
              key={streak}
              className="animate-pop-bounce px-3 py-1.5 rounded-xl bg-pink-500/15 border border-pink-400/50 text-[var(--accent-secondary)] font-display font-bold text-xs sm:text-sm"
            >
              🐾 x{streak}
            </div>
          )}

          <div className="px-3.5 py-1.5 rounded-xl bg-amber-400/20 border border-amber-400/50 text-[var(--accent-gold)] font-display font-bold text-sm flex items-center gap-1.5">
            <Trophy className="w-4 h-4 text-[var(--accent-gold)]" />
            {score} pts
          </div>

          <button
            type="button"
            onClick={onOpenMicModal}
            className={`btn-tactile px-3.5 py-2 rounded-xl font-display font-bold text-xs sm:text-sm flex items-center gap-1.5 border ${
              micStatus === 'listening'
                ? 'bg-emerald-500/15 border-emerald-400/60 text-[var(--accent-mint)]'
                : 'animate-pulse-soft'
            }`}
            style={
              micStatus === 'listening'
                ? undefined
                : {
                    backgroundColor: 'var(--pill-bg)',
                    borderColor: 'var(--pill-border)',
                    color: 'var(--pill-text)'
                  }
            }
          >
            <Mic className="w-4 h-4" />
            {micStatus === 'listening' ? (
              <span className="flex items-center gap-1.5">
                <span>Micrófono ON</span>
                <MicLevelMeter variant="pill" active={micStatus === 'listening'} />
              </span>
            ) : (
              'Activar Mic'
            )}
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-5xl w-full mx-auto px-4 py-4 flex flex-col justify-between gap-4">
        {/* Level Selector + Listen Hint */}
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap gap-2">
            {(Object.keys(LEVELS) as GameLevel[]).map((k) => {
              const active = level === k;
              return (
                <button
                  key={k}
                  type="button"
                  onClick={() => restart(k)}
                  className={`btn-tactile px-3.5 py-1.5 rounded-xl text-xs sm:text-sm font-display font-bold border ${
                    active ? 'text-white shadow-md' : ''
                  }`}
                  style={
                    active
                      ? {
                          backgroundColor: 'var(--accent-primary)',
                          borderColor: 'var(--piano-frame-dark)'
                        }
                      : {
                          backgroundColor: 'var(--surface)',
                          borderColor: 'var(--surface-border)',
                          color: 'var(--text-secondary)'
                        }
                  }
                >
                  {LEVELS[k].label}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => {
              pianoSynth.unlock();
              pianoSynth.playNote(targetMidi, 0.9, 0.65, true);
            }}
            className="btn-tactile px-3.5 py-1.5 rounded-xl border font-display font-bold text-xs sm:text-sm flex items-center gap-1.5"
            style={{
              backgroundColor: 'var(--pill-bg)',
              borderColor: 'var(--pill-border)',
              color: 'var(--pill-text)'
            }}
          >
            <Volume2 className="w-4 h-4" />
            Escuchar pista
          </button>
        </div>

        {/* Center Challenge Card */}
        <div className="space-y-3">
          <div
            className="surface-card flex flex-col sm:flex-row items-center justify-between gap-3 border-2 rounded-3xl px-4 sm:px-5 py-3"
            style={{ borderColor: 'var(--surface-border)' }}
          >
            <div className="flex items-center gap-3">
              <CatMascot
                catId={catId}
                accessories={accessories}
                mood={catMood}
                size="sm"
                className="shrink-0"
              />
              <div
                className="w-14 h-14 rounded-2xl flex items-center justify-center text-white font-display font-bold text-2xl shadow-md shrink-0"
                style={{ backgroundColor: color.hex }}
              >
                {midiToSolfege(targetMidi)}
              </div>
              <div>
                <div
                  className="text-xs uppercase font-extrabold"
                  style={{ color: 'var(--text-muted)' }}
                >
                  Tocá esta nota en tu piano:
                </div>
                <div
                  className="font-display text-xl sm:text-2xl font-bold"
                  style={{ color: 'var(--text-primary)' }}
                >
                  {midiToSolfege(targetMidi, true)}
                </div>
              </div>
            </div>

            {feedback && (
              <div
                className={`px-3.5 py-2 rounded-2xl font-bold text-xs sm:text-sm flex items-center gap-1.5 border ${
                  feedback.type === 'ok'
                    ? 'bg-emerald-500/15 text-[var(--accent-mint)] border-emerald-400/50'
                    : 'bg-amber-400/15 text-[var(--accent-gold)] border-amber-400/50'
                }`}
              >
                <Sparkles className="w-4 h-4 shrink-0" />
                <span>{feedback.text}</span>
              </div>
            )}
          </div>

          <SheetMusicView
            steps={singleStep}
            clef="treble"
            timeSignature={[4, 4]}
            currentBeat={0}
            activeStepIndex={0}
            stepStatuses={{}}
            showNoteNames={level === 'basico'}
            showFingerNumbers={false}
            colorizeNotes={settings.colorizeNotes}
            heardMidi={livePitch?.midi ?? null}
            heardMidis={livePitch?.activeMidis ?? []}
            wrongMidi={wrongFlash[0] ?? null}
            compact
          />
        </div>

        {/* Touch Piano (without highlighting target so Olivia truly guesses!) */}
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
            targetNotes={[]}
            heardMidi={livePitch?.midi ?? null}
            heardMidis={livePitch?.activeMidis ?? []}
            hitMidis={hitFlash}
            sustainedHitMidis={sustainedHitMidis}
            wrongMidis={wrongFlash}
            octaveLenient={settings.octaveLenient}
            kassiaIceFire={kassiaIceFire}
            onPressedMidisChange={setPressedMidis}
            keyEffectId={keyEffectId}
            sparkleNotes={kassiaIceFire && keyEffectId === 'sparkles' ? undefined : sparkleNotes}
            showNoteNames={level === 'basico'}
            showFingerNumbers={false}
            colorizeNotes={settings.colorizeNotes}
            onKeyPress={(midi) => {
              pianoSynth.unlock();
              if (settings.enableGuidePianoOnTouch) {
                pianoSynth.playNote(midi, 0.65, 0.6, true);
              }
              handleInputMidi(midi, 'touch');
            }}
          />
        </div>
      </main>

      {/* Choreographed Game Celebration Overlay */}
      {completionState && (
        <CelebrationOverlay
          title={`¡Felicitaciones, ${settings.studentName}!`}
          subtitle={`¿Dónde está la nota? · ${LEVELS[level].label}`}
          stars={completionState.stars}
          score={completionState.score}
          accuracyPct={completionState.accuracy}
          maxStreak={completionState.maxStreak}
          isNewRecord={completionState.summary?.isNewRecord ?? completionState.score > bestScore}
          coinsEarned={completionState.summary?.coinsEarned ?? 0}
          coinBreakdown={completionState.summary?.coinBreakdown ?? []}
          dailyGoalJustCompleted={completionState.summary?.dailyGoalJustCompleted ?? false}
          newlyUnlockedBadges={completionState.summary?.newlyUnlockedBadges ?? []}
          milestoneCatUnlocked={completionState.summary?.milestoneCatUnlocked}
          canAffordNewItem={completionState.summary?.canAffordNewItem ?? false}
          catId={catId}
          accessories={accessories}
          enableFeedbackSounds={settings.enableFeedbackSounds}
          studentName={settings.studentName}
          onReplay={() => restart(level)}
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
