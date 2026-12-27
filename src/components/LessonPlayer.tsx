import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  Eye,
  Flame,
  Gauge,
  Lightbulb,
  Mic,
  Minus,
  Play,
  Plus,
  RotateCcw,
  Sparkles,
  Square,
  Star,
  Volume2,
  VolumeX
} from 'lucide-react';
import { MicStatus, micListener } from '../audio/micListener';
import { pianoSynth } from '../audio/pianoSynth';
import {
  Lesson,
  PitchDetection,
  PlayMode,
  UserSettings,
  ViewMode
} from '../types/music';
import { midiToSolfege } from '../music/noteUtils';
import { FallingNotesView } from './FallingNotesView';
import { PianoKeyboard } from './PianoKeyboard';
import { SheetMusicView } from './SheetMusicView';

interface LessonPlayerProps {
  lesson: Lesson;
  nextLesson?: Lesson;
  initialPlayMode?: PlayMode;
  settings: UserSettings;
  micStatus: MicStatus;
  livePitch: PitchDetection | null;
  liveRms: number;
  lastTriggeredNote: { midi: number; seq: number } | null;
  onUpdateSettings: (patch: Partial<UserSettings>) => void;
  onOpenMicModal: () => void;
  onStartMicQuick: () => Promise<boolean>;
  onComplete: (accuracy: number, maxStreak: number, notesHit: number, elapsedSeconds: number) => number;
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
  '¡Hermoso!'
];

const MIN_SPEED = 0.3;
const MAX_SPEED = 1.2;

const SPEED_PRESETS = [
  { value: 0.4, emoji: '🐢', label: 'Muy lento' },
  { value: 0.6, emoji: '🐣', label: 'Lento' },
  { value: 0.75, emoji: '🎵', label: 'Práctica' },
  { value: 1.0, emoji: '🎹', label: 'Normal' },
  { value: 1.15, emoji: '🚀', label: 'Rápido' }
] as const;

function clampSpeed(val: number): number {
  const clamped = Math.max(MIN_SPEED, Math.min(MAX_SPEED, val));
  return Math.round(clamped * 20) / 20;
}

export const LessonPlayer: React.FC<LessonPlayerProps> = ({
  lesson,
  nextLesson,
  initialPlayMode = 'wait',
  settings,
  micStatus,
  livePitch,
  liveRms,
  lastTriggeredNote,
  onUpdateSettings,
  onOpenMicModal,
  onStartMicQuick,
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
  const [matchedChordNotes, setMatchedChordNotes] = useState<number[]>([]);
  const [hitFlashMidis, setHitFlashMidis] = useState<number[]>([]);
  const [streak, setStreak] = useState(0);
  const [maxStreak, setMaxStreak] = useState(0);
  const [wrongAttempts, setWrongAttempts] = useState(0);
  const [notesHitCount, setNotesHitCount] = useState(0);
  const [feedback, setFeedback] = useState<{ text: string; tone: 'ok' | 'hint' | 'info' } | null>(null);
  const [showTip, setShowTip] = useState(true);
  const [isPlayingAuto, setIsPlayingAuto] = useState(false); // active in rhythm or demo
  const [countIn, setCountIn] = useState<number | null>(null);
  const [completionState, setCompletionState] = useState<{
    stars: number;
    accuracy: number;
    maxStreak: number;
  } | null>(null);

  const startTimeRef = useRef<number>(Date.now());
  const lastSeqRef = useRef<number>(-1);
  const beatRef = useRef<number>(0);
  const targetBeatRef = useRef<number>(0);
  const demoPlayedStepsRef = useRef<Set<string>>(new Set());
  const lastMetronomeBeatRef = useRef<number>(-1);
  const speedRef = useRef<number>(speed);
  const speedMenuRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    speedRef.current = speed;
  }, [speed]);

  useEffect(() => {
    if (!speedMenuOpen) return;
    const handleClickOutside = (e: MouseEvent) => {
      if (speedMenuRef.current && !speedMenuRef.current.contains(e.target as Node)) {
        setSpeedMenuOpen(false);
      }
    };
    window.addEventListener('mousedown', handleClickOutside);
    return () => window.removeEventListener('mousedown', handleClickOutside);
  }, [speedMenuOpen]);

  const effectiveBpm = Math.max(20, Math.round(lesson.bpm * speed));
  const speedPct = Math.round(speed * 100);
  const speedEmoji = speed <= 0.55 ? '🐢' : speed < 0.95 ? '🐣' : speed > 1.05 ? '🚀' : '🎵';

  const activeStep = lesson.steps[activeStepIndex];

  // Reset when lesson changes
  const resetLesson = useCallback(
    (nextMode?: PlayMode) => {
      const m = nextMode ?? playMode;
      setPlayMode(m);
      setActiveStepIndex(0);
      setCurrentBeat(0);
      beatRef.current = 0;
      targetBeatRef.current = 0;
      setStepStatuses({});
      setMatchedChordNotes([]);
      setHitFlashMidis([]);
      setStreak(0);
      setMaxStreak(0);
      setWrongAttempts(0);
      setNotesHitCount(0);
      setFeedback(null);
      setIsPlayingAuto(false);
      setCountIn(null);
      setCompletionState(null);
      demoPlayedStepsRef.current = new Set();
      lastMetronomeBeatRef.current = -1;
      startTimeRef.current = Date.now();
      micListener.resetTracker();
      micListener.setPaused(false);
    },
    [playMode]
  );

  useEffect(() => {
    resetLesson(initialPlayMode);
    setShowTip(true);
    if (initialPlayMode === 'demo') {
      pianoSynth.unlock();
      setIsPlayingAuto(true);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lesson.id, initialPlayMode]);

  // Configure chord detector in micListener whenever activeStep changes
  useEffect(() => {
    if (playMode === 'demo' || completionState) {
      micListener.setExpectedChord(null);
      return;
    }
    if (activeStep && activeStep.notes.length > 1) {
      micListener.setExpectedChord(activeStep.notes.map((n) => n.midi));
    } else {
      micListener.setExpectedChord(null);
    }
  }, [activeStep, playMode, completionState]);

  // Pause mic during Demo so iPad speaker doesn't trigger notes
  useEffect(() => {
    micListener.setPaused(playMode === 'demo' && isPlayingAuto);
    return () => {
      micListener.setPaused(false);
    };
  }, [playMode, isPlayingAuto]);

  // Finish helper
  const triggerLessonComplete = useCallback(
    (finalHits: number, finalWrong: number, finalMaxStreak: number) => {
      const totalExpected = lesson.steps.length;
      const denom = Math.max(totalExpected, finalHits + finalWrong);
      const accuracy = Math.max(40, Math.min(100, Math.round((finalHits / Math.max(1, denom)) * 100)));
      const elapsedSec = (Date.now() - startTimeRef.current) / 1000;
      const stars = onComplete(accuracy, finalMaxStreak, finalHits, elapsedSec);
      setCompletionState({ stars, accuracy, maxStreak: finalMaxStreak });
      setIsPlayingAuto(false);
      pianoSynth.playCelebrationFanfare();
    },
    [lesson.steps.length, onComplete]
  );

  // Smooth Wait Mode glide animation
  useEffect(() => {
    if (playMode !== 'wait') return;
    targetBeatRef.current = activeStep ? activeStep.beat : beatRef.current;

    let raf = 0;
    const animate = () => {
      const diff = targetBeatRef.current - beatRef.current;
      if (Math.abs(diff) > 0.005) {
        beatRef.current += diff * 0.18;
        setCurrentBeat(beatRef.current);
        raf = requestAnimationFrame(animate);
      } else if (beatRef.current !== targetBeatRef.current) {
        beatRef.current = targetBeatRef.current;
        setCurrentBeat(beatRef.current);
      }
    };
    raf = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(raf);
  }, [activeStep, playMode]);

  // Rhythm & Demo continuous playback loop
  useEffect(() => {
    if (!isPlayingAuto || (playMode !== 'rhythm' && playMode !== 'demo')) return;
    if (countIn !== null) return;

    let raf = 0;
    let lastTs = performance.now();
    const lastStep = lesson.steps[lesson.steps.length - 1];
    const endBeat = lastStep ? lastStep.beat + lastStep.duration + 0.5 : 4;

    const tick = (now: number) => {
      const dtSec = Math.min(0.1, (now - lastTs) / 1000);
      lastTs = now;
      const beatsPerSec = (lesson.bpm * speedRef.current) / 60;
      beatRef.current += dtSec * beatsPerSec;
      const b = beatRef.current;
      setCurrentBeat(b);

      // Metronome click on integer beats
      const wholeBeat = Math.floor(b);
      if (
        wholeBeat >= 0 &&
        wholeBeat !== lastMetronomeBeatRef.current &&
        settings.metronomeEnabled
      ) {
        lastMetronomeBeatRef.current = wholeBeat;
        pianoSynth.playMetronomeClick(wholeBeat % lesson.timeSignature[0] === 0);
      }

      if (playMode === 'demo') {
        for (let i = 0; i < lesson.steps.length; i++) {
          const st = lesson.steps[i];
          if (b >= st.beat - 0.04 && !demoPlayedStepsRef.current.has(st.id)) {
            demoPlayedStepsRef.current.add(st.id);
            setActiveStepIndex(i);
            const durSec = Math.max(0.25, (st.duration / beatsPerSec) * 0.92);
            pianoSynth.playChord(
              st.notes.map((n) => n.midi),
              durSec,
              0.62,
              false
            );
            setHitFlashMidis(st.notes.map((n) => n.midi));
          }
        }
        if (b >= endBeat) {
          setIsPlayingAuto(false);
          setHitFlashMidis([]);
          setFeedback({ text: '¡Ahora te toca a vos en Modo Espera o Ritmo! 🎹', tone: 'info' });
          return;
        }
      } else if (playMode === 'rhythm') {
        // Advance missed steps if playhead moves > 0.65 beats past them
        setActiveStepIndex((currIdx) => {
          let idx = currIdx;
          while (idx < lesson.steps.length && b > lesson.steps[idx].beat + 0.65) {
            const missedStep = lesson.steps[idx];
            setStepStatuses((prev) =>
              prev[missedStep.id] === 'hit' ? prev : { ...prev, [missedStep.id]: 'missed' }
            );
            setStreak(0);
            idx++;
          }
          return idx;
        });

        if (b >= endBeat) {
          setStepStatuses((prev) => {
            const hits = Object.values(prev).filter((v) => v === 'hit').length;
            const misses = lesson.steps.length - hits;
            setTimeout(() => triggerLessonComplete(hits, misses, maxStreak), 50);
            return prev;
          });
          return;
        }
      }

      raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [
    countIn,
    isPlayingAuto,
    lesson.bpm,
    lesson.steps,
    lesson.timeSignature,
    maxStreak,
    playMode,
    settings.metronomeEnabled,
    triggerLessonComplete
  ]);

  // Start Rhythm or Demo with smooth count-in
  const startAutoMode = (mode: 'rhythm' | 'demo') => {
    pianoSynth.unlock();
    resetLesson(mode);
    setShowTip(false);

    if (mode === 'demo') {
      beatRef.current = -0.5;
      setCurrentBeat(-0.5);
      setIsPlayingAuto(true);
      setFeedback({ text: 'Escuchá y mirá las teclas iluminadas 👀🎵', tone: 'info' });
      return;
    }

    // 4-beat count-in for Rhythm mode
    const beatsCount = lesson.timeSignature[0] || 4;
    const beatMs = (60 / (lesson.bpm * speed)) * 1000;
    beatRef.current = -beatsCount;
    setCurrentBeat(-beatsCount);
    setCountIn(beatsCount);
    setIsPlayingAuto(true);

    let step = 0;
    const runCount = () => {
      if (step < beatsCount) {
        setCountIn(step + 1);
        pianoSynth.playMetronomeClick(step === 0);
        step++;
        setTimeout(runCount, beatMs);
      } else {
        setCountIn(null);
        beatRef.current = -0.15;
        setCurrentBeat(-0.15);
      }
    };
    runCount();
  };

  // Evaluate any note played (by Mic, Touch Piano, USB MIDI, or PC Keyboard)
  const evaluatePlayedMidi = useCallback(
    (midi: number) => {
      if (completionState || playMode === 'demo') return;
      if (playMode === 'rhythm' && (!isPlayingAuto || countIn !== null)) return;
      const step = lesson.steps[activeStepIndex];
      if (!step) return;

      const matchesNote = (expectedMidi: number) =>
        settings.octaveLenient ? midi % 12 === expectedMidi % 12 : midi === expectedMidi;

      const matchingTarget = step.notes.find((n) => matchesNote(n.midi));

      if (matchingTarget) {
        const nextMatched = Array.from(new Set([...matchedChordNotes, matchingTarget.midi]));
        const allMatched = step.notes.every((n) => nextMatched.includes(n.midi));

        if (!allMatched) {
          // Partial chord hit: keep green and wait for the remaining chord key(s)
          setMatchedChordNotes(nextMatched);
          setHitFlashMidis(nextMatched);
          setFeedback({
            text: `¡Bien ${midiToSolfege(matchingTarget.midi)}! Falta ${step.notes
              .filter((n) => !nextMatched.includes(n.midi))
              .map((n) => midiToSolfege(n.midi))
              .join(' + ')}`,
            tone: 'info'
          });
          return;
        }

        // Complete step HIT!
        if (settings.enableFeedbackSounds) {
          pianoSynth.playSuccessSparkle();
        }
        setStepStatuses((prev) => ({ ...prev, [step.id]: 'hit' }));
        setMatchedChordNotes([]);
        setHitFlashMidis(step.notes.map((n) => n.midi));
        setTimeout(() => setHitFlashMidis([]), 240);

        const nextStreak = streak + 1;
        const nextMaxStreak = Math.max(maxStreak, nextStreak);
        const nextHits = notesHitCount + 1;
        setStreak(nextStreak);
        setMaxStreak(nextMaxStreak);
        setNotesHitCount(nextHits);

        if (nextStreak > 0 && nextStreak % 5 === 0) {
          setFeedback({
            text: `¡Racha x${nextStreak}, ${settings.studentName}! 🔥✨`,
            tone: 'ok'
          });
        } else {
          const phrase = PRAISE_PHRASES[nextHits % PRAISE_PHRASES.length];
          setFeedback({ text: `${phrase} (${midiToSolfege(matchingTarget.midi)})`, tone: 'ok' });
        }

        const nextIndex = activeStepIndex + 1;
        if (nextIndex >= lesson.steps.length) {
          setActiveStepIndex(nextIndex);
          if (playMode === 'wait') {
            setTimeout(() => triggerLessonComplete(nextHits, wrongAttempts, nextMaxStreak), 320);
          }
        } else {
          setActiveStepIndex(nextIndex);
        }
      } else {
        // Gentle directional coaching (never harsh!)
        setWrongAttempts((w) => w + 1);
        setStreak(0);
        const targetMidi = step.notes[0].midi;
        const dirHint =
          midi < targetMidi
            ? 'un poquito más a la derecha (más agudo) →'
            : 'un poquito más a la izquierda (más grave) ←';
        setFeedback({
          text: `Escuché ${midiToSolfege(midi)} · Probá ${midiToSolfege(targetMidi)} (${dirHint})`,
          tone: 'hint'
        });
      }
    },
    [
      activeStepIndex,
      completionState,
      countIn,
      isPlayingAuto,
      lesson.steps,
      matchedChordNotes,
      maxStreak,
      notesHitCount,
      playMode,
      settings.enableFeedbackSounds,
      settings.octaveLenient,
      settings.studentName,
      streak,
      triggerLessonComplete,
      wrongAttempts
    ]
  );

  // React to live microphone / MIDI note triggers
  useEffect(() => {
    if (!lastTriggeredNote || lastTriggeredNote.seq === lastSeqRef.current) return;
    lastSeqRef.current = lastTriggeredNote.seq;
    evaluatePlayedMidi(lastTriggeredNote.midi);
  }, [lastTriggeredNote, evaluatePlayedMidi]);

  // PC Keyboard support for quick testing on Windows
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.repeat) return;
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      const midi = PC_KEY_MAP[e.key.toLowerCase()];
      if (midi !== undefined) {
        pianoSynth.unlock();
        pianoSynth.playNote(midi, 0.7, 0.58, true);
        evaluatePlayedMidi(midi);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [evaluatePlayedMidi]);

  const progressPct = Math.min(
    100,
    Math.round((Object.values(stepStatuses).filter((s) => s === 'hit').length / Math.max(1, lesson.steps.length)) * 100)
  );

  const micMeterPct = Math.min(100, Math.round(liveRms * 500));

  const confettiPieces = useMemo(
    () =>
      Array.from({ length: 28 }).map((_, i) => ({
        id: i,
        left: `${(i * 37) % 100}%`,
        color: ['#38bdf8', '#f43f5e', '#fbbf24', '#34d399', '#a855f7', '#fb7185'][i % 6],
        delay: `${(i % 7) * 0.14}s`,
        dur: `${1.8 + (i % 5) * 0.25}s`
      })),
    []
  );

  return (
    <div className="min-h-screen flex flex-col bg-slate-950 text-white">
      {/* Top Simply Piano Style Control Bar */}
      <header className="px-3 sm:px-5 py-2.5 bg-slate-900/95 border-b border-slate-800 flex flex-wrap items-center justify-between gap-2">
        {/* Left: Back + Title + Progress */}
        <div className="flex items-center gap-2.5 min-w-0">
          <button
            type="button"
            onClick={onBack}
            className="px-3 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold text-xs sm:text-sm flex items-center gap-1 shrink-0"
          >
            <ArrowLeft className="w-4 h-4" />
            <span className="hidden sm:inline">Cursos</span>
          </button>

          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <h1 className="font-black text-sm sm:text-base text-white truncate">
                {lesson.emoji ?? '🎵'} {lesson.title}
              </h1>
              {streak >= 2 && (
                <span className="px-2 py-0.5 rounded-full bg-amber-500/20 border border-amber-400/40 text-amber-300 font-black text-xs flex items-center gap-1 shrink-0">
                  <Flame className="w-3.5 h-3.5" />
                  {streak}
                </span>
              )}
            </div>
            <div className="flex items-center gap-2 mt-1">
              <div className="w-28 sm:w-44 h-2 bg-slate-800 rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-sky-400 to-emerald-400 transition-all duration-300"
                  style={{ width: `${progressPct}%` }}
                />
              </div>
              <span className="text-[11px] font-bold text-slate-400">{progressPct}%</span>
            </div>
          </div>
        </div>

        {/* Center: Mode Switcher (Espera / Ritmo / Demo) */}
        <div className="flex items-center gap-1 bg-slate-800/80 p-1 rounded-2xl border border-slate-700/70">
          <button
            type="button"
            onClick={() => resetLesson('wait')}
            className={`px-3 py-1.5 rounded-xl text-xs font-extrabold transition-all ${
              playMode === 'wait'
                ? 'bg-sky-500 text-white shadow'
                : 'text-slate-300 hover:text-white'
            }`}
          >
            Modo Espera
          </button>
          <button
            type="button"
            onClick={() => startAutoMode('rhythm')}
            className={`px-3 py-1.5 rounded-xl text-xs font-extrabold transition-all flex items-center gap-1 ${
              playMode === 'rhythm'
                ? 'bg-emerald-500 text-slate-950 shadow'
                : 'text-slate-300 hover:text-white'
            }`}
          >
            <Play className="w-3.5 h-3.5" />
            Ritmo
          </button>
          <button
            type="button"
            onClick={() =>
              playMode === 'demo' && isPlayingAuto
                ? resetLesson('wait')
                : startAutoMode('demo')
            }
            className={`px-3 py-1.5 rounded-xl text-xs font-extrabold transition-all flex items-center gap-1 ${
              playMode === 'demo' && isPlayingAuto
                ? 'bg-fuchsia-500 text-white shadow'
                : 'text-slate-300 hover:text-white'
            }`}
          >
            {playMode === 'demo' && isPlayingAuto ? (
              <>
                <Square className="w-3 h-3" /> Parar
              </>
            ) : (
              <>
                <Volume2 className="w-3.5 h-3.5" /> Demo
              </>
            )}
          </button>
        </div>

        {/* Right: Speed, View, Mic Status, Restart */}
        <div className="flex items-center gap-1.5 sm:gap-2">
          {/* Speed control: inline - / % / + stepper + dropdown presets & slider */}
          <div ref={speedMenuRef} className="relative">
            <div className="flex items-center bg-slate-800/90 rounded-xl border border-slate-700 overflow-hidden">
              <button
                type="button"
                onClick={() => setSpeed((s) => clampSpeed(s - 0.1))}
                disabled={speed <= MIN_SPEED}
                className="px-2 py-1.5 hover:bg-slate-700 disabled:opacity-35 text-slate-200 transition-colors"
                title="Bajar velocidad (-10%)"
                aria-label="Bajar velocidad"
              >
                <Minus className="w-3.5 h-3.5" />
              </button>

              <button
                type="button"
                onClick={() => setSpeedMenuOpen((o) => !o)}
                className={`px-2 py-1.5 text-xs font-extrabold flex items-center gap-1 border-x border-slate-700/80 transition-colors ${
                  speed < 1
                    ? 'bg-amber-500/20 text-amber-300 hover:bg-amber-500/30'
                    : 'text-sky-300 hover:bg-slate-700'
                }`}
                title="Elegir velocidad de práctica"
              >
                <span>{speedEmoji}</span>
                <span>{speedPct}%</span>
                <span className="hidden lg:inline text-[10px] text-slate-400 font-bold">
                  ({effectiveBpm} BPM)
                </span>
              </button>

              <button
                type="button"
                onClick={() => setSpeed((s) => clampSpeed(s + 0.1))}
                disabled={speed >= MAX_SPEED}
                className="px-2 py-1.5 hover:bg-slate-700 disabled:opacity-35 text-slate-200 transition-colors"
                title="Subir velocidad (+10%)"
                aria-label="Subir velocidad"
              >
                <Plus className="w-3.5 h-3.5" />
              </button>
            </div>

            {speedMenuOpen && (
              <div className="absolute right-0 mt-2 w-72 sm:w-80 p-4 rounded-2xl bg-slate-900 border border-slate-700 shadow-2xl z-50 space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1.5 text-sm font-black text-white">
                    <Gauge className="w-4 h-4 text-sky-400" />
                    Velocidad
                  </div>
                  <span className="px-2.5 py-0.5 rounded-full bg-sky-500/20 border border-sky-400/40 text-sky-200 text-xs font-black">
                    {speedPct}% · {effectiveBpm} BPM
                  </span>
                </div>

                {/* Smooth Slider (30% - 120%) */}
                <div className="space-y-1">
                  <input
                    type="range"
                    min={30}
                    max={120}
                    step={5}
                    value={speedPct}
                    onChange={(e) => setSpeed(clampSpeed(Number(e.target.value) / 100))}
                    className="w-full accent-sky-400 cursor-pointer h-2 rounded-lg"
                    aria-label="Selector de velocidad"
                  />
                  <div className="flex justify-between text-[10px] font-bold text-slate-400">
                    <span>🐢 30%</span>
                    <span>60%</span>
                    <span>100%</span>
                    <span>120% 🚀</span>
                  </div>
                </div>

                {/* Quick Presets */}
                <div className="grid grid-cols-5 gap-1.5">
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
                        className={`py-2 px-1 rounded-xl text-center border transition-all ${
                          active
                            ? 'bg-sky-500 text-white border-sky-300 shadow-md'
                            : 'bg-slate-800/90 hover:bg-slate-700 text-slate-200 border-slate-700'
                        }`}
                      >
                        <div className="text-sm leading-none">{preset.emoji}</div>
                        <div className="text-[11px] font-black mt-1">
                          {Math.round(preset.value * 100)}%
                        </div>
                      </button>
                    );
                  })}
                </div>

                <p className="text-[11px] text-slate-400 leading-snug">
                  Se aplica en vivo en <strong className="text-slate-200">Ritmo</strong> y{' '}
                  <strong className="text-slate-200">Demo</strong>. En{' '}
                  <strong className="text-slate-200">Modo Espera</strong> el piano siempre espera a
                  tu ritmo.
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
            className="px-2.5 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-extrabold text-slate-200 border border-slate-700 flex items-center gap-1"
            title="Cambiar vista"
          >
            <Eye className="w-3.5 h-3.5 text-indigo-400" />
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
            className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700"
            title={settings.enableFeedbackSounds ? 'Silenciar efectos' : 'Activar efectos'}
          >
            {settings.enableFeedbackSounds ? (
              <Volume2 className="w-4 h-4 text-sky-400" />
            ) : (
              <VolumeX className="w-4 h-4 text-slate-500" />
            )}
          </button>

          {/* Restart */}
          <button
            type="button"
            onClick={() => resetLesson(playMode === 'demo' ? 'wait' : playMode)}
            className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700"
            title="Reiniciar lección"
          >
            <RotateCcw className="w-4 h-4" />
          </button>

          {/* Live Mic Pill */}
          <button
            type="button"
            onClick={onOpenMicModal}
            className={`px-3 py-1.5 rounded-xl text-xs font-extrabold flex items-center gap-1.5 border transition-all ${
              micStatus === 'listening'
                ? 'bg-emerald-500/20 border-emerald-400/50 text-emerald-300'
                : 'bg-rose-500/20 border-rose-400/50 text-rose-200 animate-pulse-soft'
            }`}
          >
            <Mic className="w-3.5 h-3.5" />
            {micStatus === 'listening' ? (
              <span className="flex items-center gap-1.5">
                <span>{livePitch ? midiToSolfege(livePitch.midi) : 'Mic ON'}</span>
                <span className="w-8 h-2 bg-slate-800 rounded-full overflow-hidden hidden sm:inline-block">
                  <span
                    className="block h-full bg-emerald-400"
                    style={{ width: `${micMeterPct}%` }}
                  />
                </span>
              </span>
            ) : (
              <span>Mic OFF</span>
            )}
          </button>
        </div>
      </header>

      {/* Main Stage */}
      <main className="flex-1 max-w-6xl w-full mx-auto px-3 sm:px-5 py-3 flex flex-col justify-between gap-2.5">
        {/* Top contextual banner: Mic prompt OR Lesson Tip OR Live Feedback */}
        <div className="flex flex-wrap items-center justify-between gap-2 min-h-[42px]">
          {micStatus !== 'listening' ? (
            <div className="w-full flex flex-wrap items-center justify-between gap-2 px-4 py-2 rounded-2xl bg-gradient-to-r from-sky-500/20 via-indigo-500/20 to-purple-500/20 border border-sky-400/40">
              <div className="flex items-center gap-2 text-xs sm:text-sm font-bold text-sky-100">
                <Mic className="w-4 h-4 text-sky-400 shrink-0" />
                <span>
                  Activá el micrófono del iPad para tocar en tu piano real (también podés tocar las teclas en pantalla).
                </span>
              </div>
              <button
                type="button"
                onClick={() => {
                  pianoSynth.unlock();
                  onStartMicQuick();
                }}
                className="px-4 py-1.5 rounded-xl bg-sky-500 hover:bg-sky-400 text-white font-black text-xs shadow-lg shrink-0"
              >
                🎙️ Activar Micrófono
              </button>
            </div>
          ) : feedback ? (
            <div
              className={`w-full px-4 py-2 rounded-2xl font-extrabold text-xs sm:text-sm flex items-center justify-between border ${
                feedback.tone === 'ok'
                  ? 'bg-emerald-500/15 border-emerald-400/40 text-emerald-200'
                  : feedback.tone === 'hint'
                    ? 'bg-amber-500/15 border-amber-400/40 text-amber-200'
                    : 'bg-sky-500/15 border-sky-400/40 text-sky-200'
              }`}
            >
              <span className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 shrink-0" />
                {feedback.text}
              </span>
              <span className="text-[11px] opacity-80 hidden sm:inline">
                Paso {Math.min(activeStepIndex + 1, lesson.steps.length)} / {lesson.steps.length}
              </span>
            </div>
          ) : showTip ? (
            <div className="w-full px-4 py-2 rounded-2xl bg-indigo-500/15 border border-indigo-400/30 text-indigo-100 text-xs sm:text-sm flex items-center justify-between gap-2">
              <span className="flex items-center gap-2 font-semibold">
                <Lightbulb className="w-4 h-4 text-amber-300 shrink-0" />
                <span>
                  <strong className="text-white">Consejo para {settings.studentName}:</strong>{' '}
                  {lesson.tip}
                </span>
              </span>
              <button
                type="button"
                onClick={() => setShowTip(false)}
                className="text-xs font-bold text-indigo-300 hover:text-white shrink-0"
              >
                Ocultar
              </button>
            </div>
          ) : (
            <div className="w-full flex items-center justify-between text-xs text-slate-400 px-1">
              <span>
                {playMode === 'wait'
                  ? 'Modo Espera: la partitura te espera hasta que toques la nota correcta.'
                  : 'Modo Ritmo: seguí el pulso con la línea azul.'}
              </span>
              <span>
                Paso {Math.min(activeStepIndex + 1, lesson.steps.length)} / {lesson.steps.length}
              </span>
            </div>
          )}
        </div>

        {/* Count-in Overlay for Rhythm Mode */}
        {countIn !== null && (
          <div className="fixed inset-0 z-40 pointer-events-none flex items-center justify-center">
            <div className="w-32 h-32 rounded-full bg-sky-500/90 text-white font-black text-6xl flex items-center justify-center shadow-2xl border-4 border-white animate-pop">
              {countIn}
            </div>
          </div>
        )}

        {/* Interactive Sheet Music */}
        {(settings.viewMode === 'sheet' || settings.viewMode === 'both') && (
          <SheetMusicView
            steps={lesson.steps}
            clef={lesson.clef}
            timeSignature={lesson.timeSignature}
            currentBeat={currentBeat}
            activeStepIndex={activeStepIndex}
            stepStatuses={stepStatuses}
            showNoteNames={settings.showNoteNames}
            showFingerNumbers={settings.showFingerNumbers}
            colorizeNotes={settings.colorizeNotes}
            heardMidi={livePitch?.midi ?? null}
            compact={settings.viewMode === 'both'}
          />
        )}

        {/* Falling Notes + Touch Piano Container */}
        <div className="mt-auto">
          {(settings.viewMode === 'falling' || settings.viewMode === 'both') && (
            <FallingNotesView
              steps={lesson.steps}
              minMidi={lesson.keyRange[0]}
              maxMidi={lesson.keyRange[1]}
              currentBeat={currentBeat}
              activeStepIndex={activeStepIndex}
              stepStatuses={stepStatuses}
              showNoteNames={settings.showNoteNames}
              showFingerNumbers={settings.showFingerNumbers}
              colorizeNotes={settings.colorizeNotes}
              heightClass={settings.viewMode === 'both' ? 'h-32 sm:h-36' : 'h-56 sm:h-64'}
            />
          )}

          <PianoKeyboard
            minMidi={lesson.keyRange[0]}
            maxMidi={lesson.keyRange[1]}
            targetNotes={activeStep?.notes ?? []}
            heardMidi={livePitch?.midi ?? null}
            hitMidis={hitFlashMidis}
            showNoteNames={settings.showNoteNames}
            showFingerNumbers={settings.showFingerNumbers}
            colorizeNotes={settings.colorizeNotes}
            heightClass={settings.viewMode === 'both' ? 'h-36 sm:h-40' : 'h-44 sm:h-48'}
            onKeyPress={(midi) => {
              pianoSynth.unlock();
              if (settings.enableGuidePianoOnTouch) {
                pianoSynth.playNote(midi, 0.7, 0.6, true);
              }
              evaluatePlayedMidi(midi);
            }}
          />
        </div>
      </main>

      {/* Completion Celebration Modal */}
      {completionState && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4 overflow-hidden">
          {/* Confetti */}
          <div className="pointer-events-none fixed inset-0 overflow-hidden">
            {confettiPieces.map((c) => (
              <span
                key={c.id}
                className="confetti-piece absolute top-0 w-3 h-5 rounded-sm"
                style={
                  {
                    left: c.left,
                    backgroundColor: c.color,
                    animationDelay: c.delay,
                    '--fall-dur': c.dur
                  } as React.CSSProperties
                }
              />
            ))}
          </div>

          <div className="relative z-10 w-full max-w-md bg-gradient-to-b from-slate-900 to-indigo-950 border-2 border-indigo-400/50 rounded-3xl p-7 text-center shadow-2xl animate-pop">
            <div className="flex items-center justify-center gap-2 mb-3">
              {[1, 2, 3].map((s) => (
                <Star
                  key={s}
                  className={`w-12 h-12 transition-transform ${
                    s <= completionState.stars
                      ? 'text-amber-400 fill-amber-400 drop-shadow-[0_0_16px_rgba(251,191,36,0.7)] scale-110'
                      : 'text-slate-700'
                  }`}
                />
              ))}
            </div>

            <h2 className="text-3xl font-black text-white">
              ¡Brava, {settings.studentName}! 🎉
            </h2>
            <p className="text-sm text-indigo-200 mt-1 font-semibold">
              Completaste <strong className="text-white">{lesson.title}</strong>
            </p>

            <div className="grid grid-cols-2 gap-3 my-5">
              <div className="bg-slate-900/70 rounded-2xl p-3 border border-slate-700">
                <div className="text-xs uppercase font-bold text-slate-400">Precisión</div>
                <div className="text-2xl font-black text-emerald-400">
                  {completionState.accuracy}%
                </div>
              </div>
              <div className="bg-slate-900/70 rounded-2xl p-3 border border-slate-700">
                <div className="text-xs uppercase font-bold text-slate-400">Mejor Racha</div>
                <div className="text-2xl font-black text-amber-400">
                  🔥 {completionState.maxStreak}
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-2.5">
              <button
                type="button"
                onClick={() => resetLesson('wait')}
                className="flex-1 py-3 rounded-2xl bg-slate-800 hover:bg-slate-700 text-white font-bold flex items-center justify-center gap-1.5"
              >
                <RotateCcw className="w-4 h-4" />
                Repetir
              </button>
              {nextLesson ? (
                <button
                  type="button"
                  onClick={() => onSelectLesson(nextLesson)}
                  className="flex-1 py-3 rounded-2xl bg-gradient-to-r from-sky-500 to-indigo-500 hover:from-sky-400 hover:to-indigo-400 text-white font-black shadow-lg"
                >
                  Siguiente →
                </button>
              ) : (
                <button
                  type="button"
                  onClick={onBack}
                  className="flex-1 py-3 rounded-2xl bg-emerald-500 text-slate-950 font-black"
                >
                  Volver a Cursos
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
