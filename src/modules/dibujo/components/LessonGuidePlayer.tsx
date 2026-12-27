import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Camera,
  CheckCircle2,
  Eye,
  EyeOff,
  FlipHorizontal2,
  Gift,
  Lightbulb,
  Maximize2,
  Minimize2,
  Pencil,
  RotateCcw,
  Sparkles,
  Star
} from 'lucide-react';
import {
  type DrawingPescaditoReward,
  pickDrawingCelebration,
  playCatPetFeedback,
  playCelebrationFanfareFeedback,
  playStepSparkleFeedback
} from '../../../core/academyCompanion';
import { CatMascot } from '../../piano/components/CatMascot';
import type { AccessoryId, CatId, CatMood } from '../../piano/types/music';
import { compressPhotoFile } from '../storage';
import type { DrawingLesson, PencilAction } from '../types';
import { DrawingStageSvg, parseViewBox } from './DrawingStageSvg';

export interface LessonGuidePlayerProps {
  lesson: DrawingLesson;
  levelNumber: number;
  sectionLabel?: string;
  stepLegend?: [string, string, string];
  studentName: string;
  initialMirror: boolean;
  hasNextLesson: boolean;
  onToggleMirror: (mirror: boolean) => void;
  onCompleteLesson: (stars: number, photoDataUrl?: string) => DrawingPescaditoReward | void;
  onGoNextLesson: () => void;
  onBack: () => void;
  // Optional kitten companion props (synchronized with Piano & AcademyHub)
  catId?: CatId;
  catName?: string;
  catEmoji?: string;
  accessories?: AccessoryId[];
  enableFeedbackSounds?: boolean;
  onOpenRewards?: () => void;
}

const ACTION_BADGE: Record<
  PencilAction,
  { label: string; emoji: string; className: string }
> = {
  suave: {
    label: 'Lápiz suave (HB)',
    emoji: '🩵',
    className: 'bg-sky-500/15 border-sky-400/50'
  },
  normal: {
    label: 'Boceto lápiz (2B)',
    emoji: '✏️',
    className: 'bg-fuchsia-500/15 border-fuchsia-400/50'
  },
  firme: {
    label: 'Tinta negra · Firme',
    emoji: '🖋️',
    className: 'bg-purple-500/20 border-purple-400/55'
  },
  goma: {
    label: 'Goma',
    emoji: '✨',
    className: 'bg-emerald-500/15 border-emerald-400/50'
  },
  color: {
    label: 'Color final',
    emoji: '🎨',
    className: 'bg-amber-400/20 border-amber-400/55'
  }
};

type ConfettiShape = 'paw' | 'star' | 'heart' | 'ribbon';

interface ConfettiSpec {
  id: number;
  left: string;
  color: string;
  delay: string;
  dur: string;
  driftX: string;
  shape: ConfettiShape;
  size: number;
}

const CONFETTI_COLORS = [
  '#c084fc',
  '#f472b6',
  '#fbbf24',
  '#34d399',
  '#38bdf8',
  '#a855f7',
  '#fb7185'
];

const CONFETTI_SHAPES: ConfettiShape[] = ['paw', 'star', 'heart', 'ribbon'];

function renderConfettiShape(shape: ConfettiShape, color: string, size: number) {
  if (shape === 'ribbon') {
    return (
      <span
        className="block rounded-sm"
        style={{ width: size * 0.55, height: size, backgroundColor: color }}
      />
    );
  }
  if (shape === 'paw') {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill={color}>
        <ellipse cx="12" cy="15" rx="5.2" ry="4.2" />
        <circle cx="6.8" cy="10" r="2.2" />
        <circle cx="10.2" cy="7.8" r="2.2" />
        <circle cx="13.8" cy="7.8" r="2.2" />
        <circle cx="17.2" cy="10" r="2.2" />
      </svg>
    );
  }
  if (shape === 'heart') {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill={color}>
        <path d="M12 20.5C12 20.5 3.5 15 3.5 9.2C3.5 6.3 5.7 4 8.5 4C10.2 4 11.4 4.9 12 6.1C12.6 4.9 13.8 4 15.5 4C18.3 4 20.5 6.3 20.5 9.2C20.5 15 12 20.5 12 20.5Z" />
      </svg>
    );
  }
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill={color}>
      <path d="M12 2l2.6 7.4L22 12l-7.4 2.6L12 22l-2.6-7.4L2 12l7.4-2.6z" />
    </svg>
  );
}

export function LessonGuidePlayer({
  lesson,
  levelNumber,
  sectionLabel,
  stepLegend = ['1. Guías celestes', '2-3. Boceto y tinta', '4. Color final'],
  studentName,
  initialMirror,
  hasNextLesson,
  onToggleMirror,
  onCompleteLesson,
  onGoNextLesson,
  onBack,
  catId = 'lulu',
  catName = 'Lulú',
  catEmoji = '🐱',
  accessories = [],
  enableFeedbackSounds = true,
  onOpenRewards
}: LessonGuidePlayerProps) {
  const [stepIndex, setStepIndex] = useState(0);
  const [showGuides, setShowGuides] = useState(true);
  const [peekFinal, setPeekFinal] = useState(false);
  const [showTip, setShowTip] = useState(false);
  const [mirror, setMirror] = useState(initialMirror);
  const [wideSheet, setWideSheet] = useState(false);
  const [animKey, setAnimKey] = useState(0);

  // Interactive kitten companion feedback state
  const [pettedRecently, setPettedRecently] = useState(false);
  const petToggleRef = useRef(0);
  const petTimerRef = useRef<number | null>(null);

  // Completion & celebration modal state
  const [completedModalOpen, setCompletedModalOpen] = useState(false);
  const [selectedStars, setSelectedStars] = useState(3);
  const [capturedPhotoUrl, setCapturedPhotoUrl] = useState<string | null>(null);
  const [photoBusy, setPhotoBusy] = useState(false);
  const [photoError, setPhotoError] = useState<string | null>(null);
  const [savedConfirmed, setSavedConfirmed] = useState(false);
  const [earnedReward, setEarnedReward] = useState<DrawingPescaditoReward | null>(null);

  const fileInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    const rootEl = document.getElementById('root');
    if (rootEl) {
      if (typeof rootEl.scrollTo === 'function') {
        rootEl.scrollTo({ top: 0, behavior: 'auto' });
      }
      rootEl.scrollTop = 0;
    }
    document.documentElement.scrollTop = 0;
    document.body.scrollTop = 0;
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [lesson.id]);

  useEffect(() => {
    return () => {
      if (petTimerRef.current !== null) {
        window.clearTimeout(petTimerRef.current);
      }
    };
  }, []);

  const prefersReducedMotion = useMemo(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  }, []);

  const confettiPieces = useMemo<ConfettiSpec[]>(
    () =>
      Array.from({ length: 28 }).map((_, i) => ({
        id: i,
        left: `${(i * 31 + 4) % 95}%`,
        color: CONFETTI_COLORS[i % CONFETTI_COLORS.length],
        delay: `${((i * 13) % 14) * 0.12}s`,
        dur: `${2.3 + (i % 5) * 0.34}s`,
        driftX: `${((i % 7) - 3) * 14}px`,
        shape: CONFETTI_SHAPES[i % CONFETTI_SHAPES.length],
        size: 13 + (i % 3) * 4
      })),
    []
  );

  const totalSteps = lesson.steps.length;
  const currentStep = lesson.steps[stepIndex];
  const isFirst = stepIndex === 0;
  const isLast = stepIndex === totalSteps - 1;
  const actionMeta = ACTION_BADGE[currentStep.action];
  const previewPescaditos = 10 + selectedStars * 5;
  const [, , vbW, vbH] = useMemo(() => parseViewBox(lesson.viewBox), [lesson.viewBox]);
  const stageAspectRatio = `${vbW} / ${vbH}`;
  const stageAspectNum = (vbW / vbH).toFixed(4);

  const catMood: CatMood = completedModalOpen
    ? 'celebrating'
    : pettedRecently || isLast
      ? 'happy'
      : currentStep.action === 'firme'
        ? 'encouraging'
        : 'teacher';

  const celebrationMessage = useMemo(
    () => pickDrawingCelebration(catName, studentName, selectedStars),
    [catName, studentName, selectedStars]
  );

  const handlePetCat = useCallback(() => {
    const toggleIndex = petToggleRef.current;
    petToggleRef.current += 1;
    playCatPetFeedback(enableFeedbackSounds, toggleIndex);
    setPettedRecently(true);
    if (petTimerRef.current !== null) {
      window.clearTimeout(petTimerRef.current);
    }
    petTimerRef.current = window.setTimeout(() => {
      setPettedRecently(false);
    }, 2200);
  }, [enableFeedbackSounds]);

  const goToStep = useCallback((idx: number) => {
    setStepIndex(idx);
    setShowTip(false);
    setAnimKey((k) => k + 1);
  }, []);

  const handleNext = useCallback(() => {
    if (!isLast) {
      playStepSparkleFeedback(enableFeedbackSounds, stepIndex + 1);
      goToStep(stepIndex + 1);
    } else {
      playCelebrationFanfareFeedback(selectedStars, enableFeedbackSounds);
      setCompletedModalOpen(true);
    }
  }, [isLast, enableFeedbackSounds, stepIndex, goToStep, selectedStars]);

  const handlePrev = useCallback(() => {
    if (!isFirst) {
      goToStep(stepIndex - 1);
    }
  }, [isFirst, goToStep, stepIndex]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (completedModalOpen) return;
      if (e.key === 'ArrowRight') {
        e.preventDefault();
        handleNext();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        handlePrev();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [completedModalOpen, handleNext, handlePrev]);

  const handleToggleMirror = () => {
    const next = !mirror;
    setMirror(next);
    onToggleMirror(next);
  };

  const handlePhotoChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setPhotoBusy(true);
    setPhotoError(null);
    try {
      const compressed = await compressPhotoFile(file, 960);
      setCapturedPhotoUrl(compressed);
    } catch {
      setPhotoError('No se pudo cargar esa foto. Probá de nuevo.');
    } finally {
      setPhotoBusy(false);
      e.target.value = '';
    }
  };

  const commitCompletionOnce = useCallback(() => {
    if (savedConfirmed) return earnedReward;
    const reward = onCompleteLesson(selectedStars, capturedPhotoUrl ?? undefined);
    const resolved = reward ?? null;
    setEarnedReward(resolved);
    setSavedConfirmed(true);
    playCatPetFeedback(enableFeedbackSounds, 1);
    return resolved;
  }, [
    savedConfirmed,
    earnedReward,
    onCompleteLesson,
    selectedStars,
    capturedPhotoUrl,
    enableFeedbackSounds
  ]);

  const handleConfirmFinish = (destination: 'back' | 'next' | 'rewards') => {
    commitCompletionOnce();
    if (destination === 'rewards' && onOpenRewards) {
      onOpenRewards();
    } else if (destination === 'next' && hasNextLesson) {
      onGoNextLesson();
    } else {
      onBack();
    }
  };

  return (
    <div
      className="min-h-screen flex flex-col bg-michi-pattern"
      style={{ color: 'var(--text-primary)' }}
    >
      {/* Sticky Top Bar */}
      <header
        className="sticky top-0 z-20 backdrop-blur-xl border-b px-3 sm:px-6 py-2 shadow-sm"
        style={{
          backgroundColor: 'var(--surface-translucent)',
          borderColor: 'var(--surface-border)'
        }}
      >
        <div className="max-w-6xl mx-auto flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2.5 min-w-0">
            <button
              type="button"
              onClick={onBack}
              className="btn-tactile flex items-center gap-1.5 px-3 py-1.5 rounded-2xl border font-display font-bold text-xs sm:text-sm shrink-0 hover:brightness-105"
              style={{
                backgroundColor: 'var(--surface)',
                borderColor: 'var(--surface-border)',
                color: 'var(--text-primary)'
              }}
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Niveles</span>
            </button>

            <div className="min-w-0">
              <div
                className="text-[11px] font-extrabold uppercase tracking-wider truncate"
                style={{ color: 'var(--accent-primary)' }}
              >
                {sectionLabel ?? `Sección ${levelNumber}`}
              </div>
              <h1
                className="font-display font-bold text-sm sm:text-base truncate leading-tight"
                style={{ color: 'var(--text-primary)' }}
              >
                {lesson.emoji} {lesson.title}
              </h1>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setWideSheet((v) => !v)}
              className={`btn-tactile hidden lg:flex items-center gap-1.5 px-3 py-1.5 rounded-2xl border text-xs font-display font-bold transition-all ${
                wideSheet
                  ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white border-purple-700 shadow-tactile-lila'
                  : 'hover:brightness-105'
              }`}
              style={
                wideSheet
                  ? undefined
                  : {
                      backgroundColor: 'var(--surface)',
                      borderColor: 'var(--surface-border)',
                      color: 'var(--text-primary)'
                    }
              }
              title="Ampliar lámina"
            >
              {wideSheet ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
              <span>{wideSheet ? 'Normal' : 'Ampliar'}</span>
            </button>

            <button
              type="button"
              onClick={handleToggleMirror}
              className={`btn-tactile flex items-center gap-1.5 px-3 py-1.5 rounded-2xl border text-xs font-display font-bold transition-all ${
                mirror
                  ? 'bg-sky-500 text-white border-sky-700 shadow-sm'
                  : 'hover:brightness-105'
              }`}
              style={
                mirror
                  ? undefined
                  : {
                      backgroundColor: 'var(--surface)',
                      borderColor: 'var(--surface-border)',
                      color: 'var(--text-primary)'
                    }
              }
              title="Espejo"
            >
              <FlipHorizontal2 className="w-4 h-4" />
              <span className="hidden sm:inline">Espejo</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Split Workspace (Visual-First, iPad Landscape Optimized) */}
      <main
        className={`flex-1 max-w-6xl w-full mx-auto px-3 sm:px-6 py-4 sm:py-5 grid grid-cols-1 gap-4 items-start ${
          wideSheet ? 'lg:grid-cols-1 max-w-4xl' : 'lg:grid-cols-[1.85fr_1fr]'
        }`}
      >
        {/* Left: Paper Desk */}
        <section className="flex flex-col gap-3">
          <div className="surface-card relative rounded-3xl border-2 p-3 sm:p-4">
            {/* Compact Legend + Step Counter */}
            <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5 px-1">
              {lesson.stepImages && lesson.stepImages.length > 0 ? (
                <div
                  className="flex items-center gap-x-3 gap-y-1 text-[11px] sm:text-xs font-extrabold flex-wrap"
                  style={{ color: 'var(--text-secondary)' }}
                >
                  <span className="inline-flex items-center gap-1.5">
                    <span className="w-3 h-3 rounded-full bg-sky-400 inline-block" />
                    <span>{stepLegend[0]}</span>
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <span className="w-3 h-3 rounded-full bg-slate-700 inline-block ring-1 ring-white/25" />
                    <span>{stepLegend[1]}</span>
                  </span>
                  <span
                    className="inline-flex items-center gap-1.5"
                    style={{ color: 'var(--text-primary)' }}
                  >
                    <span className="w-3 h-3 rounded-full bg-gradient-to-r from-pink-400 via-purple-400 to-amber-300 inline-block" />
                    <span>{stepLegend[2]}</span>
                  </span>
                </div>
              ) : (
                <div
                  className="flex items-center gap-x-3 gap-y-1 text-[11px] sm:text-xs font-extrabold flex-wrap"
                  style={{ color: 'var(--text-secondary)' }}
                >
                  <span className="inline-flex items-center gap-1.5">
                    <span className="w-3.5 h-0 border-t-2 border-dashed border-sky-400 inline-block" />
                    <span>Guía</span>
                  </span>
                  <span
                    className="inline-flex items-center gap-1.5"
                    style={{ color: 'var(--text-primary)' }}
                  >
                    <span className="w-3.5 h-1.5 rounded-full bg-gradient-to-r from-fuchsia-500 to-pink-500 inline-block shadow-sm" />
                    <span>Ahora</span>
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <span className="w-3.5 h-1 rounded-full bg-slate-500 ring-1 ring-slate-300/40 inline-block" />
                    <span>Listo</span>
                  </span>
                </div>
              )}

              <span
                className="px-2.5 py-0.5 rounded-full border text-xs font-display font-bold shrink-0"
                style={{
                  backgroundColor: 'var(--pill-bg)',
                  borderColor: 'var(--pill-border)',
                  color: 'var(--pill-text)'
                }}
              >
                Paso {stepIndex + 1} / {totalSteps}
              </span>
            </div>

            {/* Warm Sketchbook Paper Sheet Frame (aspect-aware for portrait, square, and landscape) */}
            <div className="w-full flex justify-center">
              <div
                className="w-full rounded-2xl overflow-hidden shadow-lg border-2 bg-[#fffaf2]"
                style={{
                  aspectRatio: stageAspectRatio,
                  maxWidth: `min(100%, calc(${wideSheet ? '76vh' : '68vh'} * ${stageAspectNum}))`,
                  borderColor: 'var(--sheet-border)'
                }}
              >
                <DrawingStageSvg
                  lesson={lesson}
                  currentStep={stepIndex}
                  showGuides={showGuides}
                  peekFinal={peekFinal}
                  mirror={mirror}
                  animKey={animKey}
                />
              </div>
            </div>

            {/* Illustrated Visual Step Strip (5x2 grid for 10-step lessons) */}
            {lesson.stepImages && lesson.stepImages.length > 0 && (
              <div
                className={`mt-3 grid gap-1.5 sm:gap-2 ${
                  lesson.stepImages.length >= 8 ? 'grid-cols-5' : 'grid-cols-4'
                }`}
              >
                {lesson.stepImages.map((imgSrc, idx) => {
                  const isActive = idx === stepIndex && !peekFinal;
                  const isDone = idx < stepIndex;
                  return (
                    <button
                      key={imgSrc}
                      type="button"
                      onClick={() => {
                        setPeekFinal(false);
                        goToStep(idx);
                      }}
                      className={`group relative aspect-[4/3] rounded-xl overflow-hidden border-2 bg-[#fffdf8] transition-all ${
                        isActive
                          ? 'border-pink-400 ring-2 ring-pink-400/50 scale-[1.03] shadow-md'
                          : isDone
                            ? 'border-emerald-400/60 opacity-90 hover:opacity-100'
                            : 'border-white/15 opacity-75 hover:opacity-100'
                      }`}
                      title={`Paso ${idx + 1}: ${lesson.steps[idx]?.title ?? ''}`}
                    >
                      <img
                        src={imgSrc}
                        alt={`Paso ${idx + 1}`}
                        className="w-full h-full object-cover"
                      />
                      <span
                        className={`absolute top-1 left-1 w-5 h-5 rounded-full text-[10px] font-display font-bold flex items-center justify-center shadow ${
                          isActive
                            ? 'bg-gradient-to-r from-pink-500 to-purple-500 text-white'
                            : isDone
                              ? 'bg-emerald-500 text-white'
                              : 'bg-[#1f1239]/80 text-white'
                        }`}
                      >
                        {idx + 1}
                      </span>
                    </button>
                  );
                })}
              </div>
            )}

            {/* Tactile Quick Sheet Controls */}
            <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
              {!(lesson.stepImages && lesson.stepImages.length > 0) ? (
                <button
                  type="button"
                  onClick={() => setAnimKey((k) => k + 1)}
                  className="btn-tactile inline-flex items-center gap-1.5 px-3.5 py-2 rounded-2xl bg-gradient-to-r from-purple-500 via-fuchsia-500 to-pink-500 hover:brightness-105 text-white border-purple-700 font-display font-bold text-xs sm:text-sm shadow-tactile-lila"
                >
                  <RotateCcw className="w-4 h-4" />
                  <span>Repetir trazo</span>
                </button>
              ) : (
                <span
                  className="text-xs font-display font-bold px-1"
                  style={{ color: 'var(--text-secondary)' }}
                >
                  ✨ Tocá cualquier paso arriba para comparar
                </span>
              )}

              <div className="flex items-center gap-2">
                {!(lesson.stepImages && lesson.stepImages.length > 0) && (
                  <button
                    type="button"
                    onClick={() => setShowGuides((v) => !v)}
                    className={`btn-tactile inline-flex items-center gap-1.5 px-3 py-2 rounded-2xl border text-xs font-display font-bold transition-all ${
                      showGuides
                        ? 'bg-sky-500 text-white border-sky-700 shadow-sm'
                        : 'hover:brightness-105'
                    }`}
                    style={
                      showGuides
                        ? undefined
                        : {
                            backgroundColor: 'var(--surface-muted)',
                            borderColor: 'var(--surface-border)',
                            color: 'var(--text-secondary)'
                          }
                    }
                    title="Mostrar u ocultar líneas guía de maniquí y notas de proporción"
                  >
                    {showGuides ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />}
                    <span>Guías</span>
                  </button>
                )}

                <button
                  type="button"
                  onClick={() => setPeekFinal((v) => !v)}
                  className={`btn-tactile inline-flex items-center gap-1.5 px-3 py-2 rounded-2xl border text-xs font-display font-bold transition-all ${
                    peekFinal
                      ? 'bg-amber-400 text-amber-950 border-amber-600 shadow-sm'
                      : 'hover:brightness-105'
                  }`}
                  style={
                    peekFinal
                      ? undefined
                      : {
                          backgroundColor: 'var(--surface-muted)',
                          borderColor: 'var(--surface-border)',
                          color: 'var(--text-primary)'
                        }
                  }
                >
                  <Sparkles className="w-4 h-4" />
                  <span>{peekFinal ? 'Volver al paso' : 'Ver final'}</span>
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* Right: Clean, Minimal Step Panel */}
        <section className="surface-card rounded-3xl border-2 p-4 sm:p-5 flex flex-col gap-4">
          {/* Clickable Step Progress Bar */}
          <div className="flex items-center gap-1">
            {lesson.steps.map((st, idx) => {
              const done = idx < stepIndex;
              const active = idx === stepIndex;
              return (
                <button
                  key={`${st.title}-${idx}`}
                  type="button"
                  onClick={() => goToStep(idx)}
                  className={`h-2.5 flex-1 rounded-full transition-all ${
                    active
                      ? 'bg-gradient-to-r from-purple-500 via-fuchsia-500 to-pink-500 scale-y-125 shadow-sm'
                      : done
                        ? 'bg-emerald-400 hover:bg-emerald-300'
                        : 'hover:opacity-80'
                  }`}
                  style={
                    active || done
                      ? undefined
                      : {
                          backgroundColor: 'var(--surface-muted)',
                          border: '1px solid var(--surface-border)'
                        }
                  }
                  title={`Paso ${idx + 1}: ${st.title}`}
                  aria-label={`Paso ${idx + 1}`}
                />
              );
            })}
          </div>

          {/* Compact Kitten + Pencil Badge Row */}
          <div className="flex items-center gap-3">
            <div className="relative shrink-0">
              <CatMascot
                catId={catId}
                accessories={accessories}
                mood={catMood}
                size="sm"
                interactive
                onPet={handlePetCat}
                label={`Acariciar a ${catName}`}
              />
              {pettedRecently && (
                <span className="absolute -top-1 -right-1 text-xs animate-bounce" aria-hidden="true">
                  💖
                </span>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-2 min-w-0">
              <div
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border text-xs font-extrabold ${actionMeta.className}`}
                style={{ color: 'var(--text-primary)' }}
              >
                <span aria-hidden="true">{actionMeta.emoji}</span>
                <span>{actionMeta.label}</span>
              </div>

              {currentStep.tip && (
                <button
                  type="button"
                  onClick={() => setShowTip((v) => !v)}
                  className={`btn-tactile inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl border text-xs font-bold transition-all ${
                    showTip
                      ? 'bg-amber-400/25 border-amber-400/60'
                      : 'hover:brightness-105'
                  }`}
                  style={
                    showTip
                      ? { color: 'var(--accent-gold)' }
                      : {
                          backgroundColor: 'var(--surface-muted)',
                          borderColor: 'var(--surface-border)',
                          color: 'var(--text-secondary)'
                        }
                  }
                  aria-expanded={showTip}
                >
                  <Lightbulb className="w-3.5 h-3.5" style={{ color: 'var(--accent-gold)' }} />
                  <span>Tip</span>
                </button>
              )}
            </div>
          </div>

          {/* Crisp Step Title & Short 1-Line Instruction */}
          <div>
            <h2
              className="font-display text-xl sm:text-2xl font-bold leading-snug"
              style={{ color: 'var(--text-primary)' }}
            >
              {stepIndex + 1}. {currentStep.title}
            </h2>

            <p
              className="mt-1.5 text-sm sm:text-base font-semibold leading-snug"
              style={{ color: 'var(--text-secondary)' }}
            >
              {currentStep.instruction}
            </p>
          </div>

          {/* Optional Collapsible Tip (hidden by default to avoid clutter) */}
          {showTip && currentStep.tip && (
            <div className="rounded-2xl bg-amber-400/15 border border-amber-400/40 px-3.5 py-2.5 flex items-start gap-2.5 animate-fade-soft">
              <Lightbulb className="w-4 h-4 shrink-0 mt-0.5" style={{ color: 'var(--accent-gold)' }} />
              <p
                className="text-xs sm:text-sm font-semibold leading-snug"
                style={{ color: 'var(--text-primary)' }}
              >
                {currentStep.tip}
              </p>
            </div>
          )}

          {/* Compact Materials Line on Step 0 */}
          {isFirst && (
            <div
              className="flex items-center gap-1.5 text-xs font-bold px-1"
              style={{ color: 'var(--text-muted)' }}
            >
              <Pencil className="w-3.5 h-3.5 shrink-0" style={{ color: 'var(--accent-primary)' }} />
              <span className="truncate">{lesson.materials.slice(0, 3).join(' · ')}</span>
            </div>
          )}

          {/* Tactile Step Navigation Buttons */}
          <div className="pt-1 flex items-center gap-2.5">
            <button
              type="button"
              onClick={handlePrev}
              disabled={isFirst}
              className="btn-tactile px-4 py-3.5 rounded-2xl border font-display font-bold text-sm flex items-center gap-1.5 disabled:opacity-35 disabled:pointer-events-none hover:brightness-105"
              style={{
                backgroundColor: 'var(--surface-muted)',
                borderColor: 'var(--surface-border)',
                color: 'var(--text-primary)'
              }}
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Anterior</span>
            </button>

            <button
              type="button"
              onClick={handleNext}
              className={`btn-tactile flex-1 px-5 py-3.5 rounded-2xl font-display font-bold text-sm sm:text-base flex items-center justify-center gap-2 text-white shadow-lg ${
                isLast
                  ? 'bg-gradient-to-r from-emerald-500 to-teal-500 hover:brightness-105 border-emerald-700'
                  : 'bg-gradient-to-r from-purple-500 via-fuchsia-500 to-pink-500 hover:brightness-105 border-purple-700 shadow-tactile-lila'
              }`}
            >
              {isLast ? (
                <>
                  <CheckCircle2 className="w-5 h-5" />
                  <span>¡Terminé! 🎉</span>
                </>
              ) : (
                <>
                  <span>Siguiente</span>
                  <ArrowRight className="w-5 h-5" />
                </>
              )}
            </button>
          </div>
        </section>
      </main>

      {/* Joyful Celebration & Paper Photo Capture Modal */}
      {completedModalOpen && (
        <div
          className="fixed inset-0 z-50 backdrop-blur-sm flex items-center justify-center p-3 sm:p-5 overflow-hidden"
          style={{ backgroundColor: 'rgba(26, 12, 46, 0.76)' }}
          role="dialog"
          aria-modal="true"
          aria-label={`¡Celebración de ${lesson.title}!`}
          onClick={() => {
            if (!savedConfirmed) {
              setCompletedModalOpen(false);
            }
          }}
        >
          {/* Subtle GPU-Composited Paw & Star Confetti Rain */}
          {!prefersReducedMotion && (
            <div className="pointer-events-none fixed inset-0 overflow-hidden" aria-hidden="true">
              {confettiPieces.map((c) => (
                <span
                  key={c.id}
                  className="confetti-piece absolute top-0"
                  style={
                    {
                      left: c.left,
                      animationDelay: c.delay,
                      '--fall-dur': c.dur,
                      '--drift-x': c.driftX
                    } as React.CSSProperties
                  }
                >
                  {renderConfettiShape(c.shape, c.color, c.size)}
                </span>
              ))}
            </div>
          )}

          {/* Celebration Modal Card */}
          <div
            onClick={(e) => e.stopPropagation()}
            className="surface-card relative z-10 w-full max-w-lg rounded-3xl border-2 shadow-2xl p-5 sm:p-6 text-center max-h-[92vh] overflow-y-auto animate-pop-bounce"
            style={{
              borderColor: 'var(--accent-primary)',
              color: 'var(--text-primary)'
            }}
          >
            {/* Bouncing Celebrating CatMascot */}
            <div className="flex justify-center">
              <CatMascot
                catId={catId}
                accessories={accessories}
                mood="celebrating"
                size="lg"
                interactive
                onPet={handlePetCat}
                label={`¡${catName} festeja tu dibujo!`}
              />
            </div>

            <h2
              className="mt-1 font-display text-2xl sm:text-3xl font-bold leading-tight"
              style={{ color: 'var(--text-primary)' }}
            >
              ¡Excelente trabajo, {studentName}!
            </h2>
            <p
              className="text-xs sm:text-sm font-bold mt-1"
              style={{ color: 'var(--text-secondary)' }}
            >
              Completaste{' '}
              <span style={{ color: 'var(--accent-secondary)' }}>{lesson.title}</span> en tu hoja de
              papel.
            </p>

            {/* Celebratory Kitten Speech Bubble */}
            <div
              className="surface-muted mt-3 rounded-2xl border px-4 py-2.5 text-sm font-bold leading-snug"
              style={{ color: 'var(--text-primary)' }}
            >
              <span className="mr-1.5" aria-hidden="true">
                {catEmoji}
              </span>
              {celebrationMessage}
            </div>

            {/* Interactive 1–3 Star Self-Check */}
            <div className="mt-4">
              <div
                className="text-xs font-extrabold uppercase tracking-wider mb-1.5"
                style={{ color: 'var(--text-muted)' }}
              >
                {savedConfirmed ? 'Tus estrellas de hoy' : '¿Cuántas estrellas te das hoy?'}
              </div>
              <div className="flex items-center justify-center gap-2.5">
                {[1, 2, 3].map((n) => {
                  const active = n <= selectedStars;
                  return (
                    <button
                      key={n}
                      type="button"
                      disabled={savedConfirmed}
                      onClick={() => setSelectedStars(n)}
                      className={`p-1.5 rounded-2xl transition-transform ${
                        savedConfirmed ? 'cursor-default' : 'hover:scale-110 active:scale-95'
                      }`}
                      aria-label={`${n} ${n === 1 ? 'estrella' : 'estrellas'}`}
                    >
                      <Star
                        key={`${n}-${active}`}
                        className={`w-11 h-11 transition-colors ${
                          active
                            ? 'fill-amber-400 text-amber-400 drop-shadow animate-star-pop'
                            : 'opacity-25'
                        }`}
                        style={active ? undefined : { color: 'var(--text-muted)' }}
                      />
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Live / Confirmed Pescaditos Reward Card */}
            <div
              className="mt-4 rounded-2xl p-3.5 border-2 animate-pop-bounce"
              style={{
                backgroundColor: 'var(--accent-primary-soft)',
                borderColor: 'var(--pill-border)'
              }}
            >
              {savedConfirmed && earnedReward ? (
                <>
                  <div className="flex items-center justify-center gap-2">
                    <span className="text-2xl" aria-hidden="true">
                      🐟
                    </span>
                    <span
                      className="font-display text-2xl font-bold"
                      style={{ color: 'var(--accent-primary)' }}
                    >
                      +{earnedReward.coinsEarned} Pescaditos ganados
                    </span>
                  </div>
                  {earnedReward.breakdown.length > 0 && (
                    <div className="flex flex-wrap items-center justify-center gap-1.5 mt-2">
                      {earnedReward.breakdown.map((item, idx) => (
                        <span
                          key={`${item.label}-${idx}`}
                          className="px-2.5 py-0.5 rounded-full text-[11px] font-extrabold border"
                          style={{
                            backgroundColor: 'var(--surface)',
                            borderColor: 'var(--surface-border)',
                            color: 'var(--text-secondary)'
                          }}
                        >
                          {item.label} +{item.amount}🐟
                        </span>
                      ))}
                    </div>
                  )}
                  <div
                    className="mt-2 text-xs font-extrabold"
                    style={{ color: 'var(--text-secondary)' }}
                  >
                    Total en tu Refugio: 🐟 {earnedReward.totalCoins}
                  </div>
                </>
              ) : savedConfirmed ? (
                <div
                  className="font-display text-base font-bold"
                  style={{ color: 'var(--accent-mint)' }}
                >
                  ✅ ¡Dibujo guardado con {selectedStars} ⭐!
                </div>
              ) : (
                <>
                  <div className="flex items-center justify-center gap-2">
                    <span className="text-xl" aria-hidden="true">
                      🐟
                    </span>
                    <span
                      className="font-display text-xl sm:text-2xl font-bold"
                      style={{ color: 'var(--accent-primary)' }}
                    >
                      +{previewPescaditos} Pescaditos para el Refugio
                    </span>
                  </div>
                  <div
                    className="mt-0.5 text-[11px] font-bold"
                    style={{ color: 'var(--text-secondary)' }}
                  >
                    ¡Y +10 🐟 extra si es tu primera vez en esta clase!
                  </div>
                </>
              )}
            </div>

            {/* Optional Camera Capture for Real Paper Drawing */}
            {!savedConfirmed && (
              <div className="surface-muted mt-4 rounded-2xl border p-4">
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  capture="environment"
                  onChange={handlePhotoChange}
                  className="hidden"
                />

                {capturedPhotoUrl ? (
                  <div className="space-y-2.5">
                    <img
                      src={capturedPhotoUrl}
                      alt="Foto de tu dibujo en papel"
                      className="w-full max-h-44 object-contain rounded-xl bg-black/30"
                    />
                    <div className="flex items-center justify-center gap-3 flex-wrap">
                      <span
                        className="text-xs font-extrabold"
                        style={{ color: 'var(--accent-mint)' }}
                      >
                        ✅ ¡Lista para guardar en Mi Carpeta!
                      </span>
                      <button
                        type="button"
                        onClick={() => fileInputRef.current?.click()}
                        className="text-xs font-extrabold underline"
                        style={{ color: 'var(--accent-primary)' }}
                      >
                        Cambiar foto
                      </button>
                    </div>
                  </div>
                ) : (
                  <div>
                    <div
                      className="font-display text-sm font-bold"
                      style={{ color: 'var(--text-primary)' }}
                    >
                      📸 ¿Querés guardar una foto de tu hoja?
                    </div>
                    <p
                      className="text-xs font-semibold mt-0.5"
                      style={{ color: 'var(--text-secondary)' }}
                    >
                      Opcional: sacale una foto con el iPad para armar tu carpeta de obras en papel.
                    </p>
                    <button
                      type="button"
                      disabled={photoBusy}
                      onClick={() => fileInputRef.current?.click()}
                      className="btn-tactile mt-3 inline-flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-sky-500 hover:bg-sky-400 text-white border-sky-700 font-display font-bold text-sm shadow-sm"
                    >
                      <Camera className="w-4 h-4" />
                      <span>{photoBusy ? 'Procesando foto...' : 'Sacar foto a mi dibujo'}</span>
                    </button>
                    {photoError && (
                      <div className="mt-2 text-xs font-bold text-rose-400">{photoError}</div>
                    )}
                  </div>
                )}
              </div>
            )}

            {/* Celebration Action Buttons */}
            <div className="mt-5 space-y-2.5">
              {!savedConfirmed ? (
                <>
                  <button
                    type="button"
                    onClick={() => commitCompletionOnce()}
                    className="btn-tactile w-full py-3 px-5 rounded-2xl bg-gradient-to-r from-purple-500 via-fuchsia-500 to-pink-500 hover:brightness-105 text-white border-purple-700 font-display font-bold text-base shadow-tactile-lila inline-flex items-center justify-center gap-2"
                  >
                    <span>¡Guardar dibujo y cobrar mis 🐟!</span>
                  </button>

                  <div className="flex flex-col sm:flex-row items-center justify-center gap-2">
                    <button
                      type="button"
                      onClick={() => handleConfirmFinish('back')}
                      className="btn-tactile w-full sm:flex-1 px-4 py-2.5 rounded-2xl border font-display font-bold text-sm hover:brightness-105"
                      style={{
                        backgroundColor: 'var(--surface-muted)',
                        borderColor: 'var(--surface-border)',
                        color: 'var(--text-primary)'
                      }}
                    >
                      Volver a los niveles
                    </button>
                    {hasNextLesson && (
                      <button
                        type="button"
                        onClick={() => handleConfirmFinish('next')}
                        className="btn-tactile w-full sm:flex-1 px-4 py-2.5 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-500 hover:brightness-105 text-white border-emerald-700 font-display font-bold text-sm inline-flex items-center justify-center gap-1.5 shadow-sm"
                      >
                        <span>Guardar y siguiente</span>
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                </>
              ) : (
                <>
                  {earnedReward?.canAffordNewItem && onOpenRewards && (
                    <button
                      type="button"
                      onClick={() => handleConfirmFinish('rewards')}
                      className="btn-tactile w-full py-3 px-4 rounded-2xl bg-gradient-to-r from-fuchsia-500 via-purple-500 to-pink-500 hover:brightness-105 text-white border-purple-700 font-display font-bold text-base flex items-center justify-center gap-2 shadow-lg"
                    >
                      <Gift className="w-5 h-5" />
                      <span>¡Te alcanza para un premio! Ir al Refugio 🐾</span>
                    </button>
                  )}

                  <div className="flex flex-col sm:flex-row items-center justify-center gap-2">
                    {hasNextLesson && (
                      <button
                        type="button"
                        onClick={() => handleConfirmFinish('next')}
                        className="btn-tactile w-full sm:flex-1 px-5 py-3 rounded-2xl bg-gradient-to-r from-purple-500 via-fuchsia-500 to-pink-500 hover:brightness-105 text-white border-purple-700 font-display font-bold text-sm sm:text-base inline-flex items-center justify-center gap-1.5 shadow-tactile-lila"
                      >
                        <span>Siguiente clase</span>
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    )}
                    {onOpenRewards && !earnedReward?.canAffordNewItem && (
                      <button
                        type="button"
                        onClick={() => handleConfirmFinish('rewards')}
                        className="btn-tactile w-full sm:flex-1 px-4 py-3 rounded-2xl border font-display font-bold text-sm inline-flex items-center justify-center gap-1.5"
                        style={{
                          backgroundColor: 'var(--pill-bg)',
                          borderColor: 'var(--pill-border)',
                          color: 'var(--pill-text)'
                        }}
                      >
                        <Gift className="w-4 h-4" />
                        <span>Ir al Refugio 🐾</span>
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() => handleConfirmFinish('back')}
                      className="btn-tactile w-full sm:w-auto px-5 py-3 rounded-2xl border font-display font-bold text-sm"
                      style={{
                        backgroundColor: 'var(--surface-muted)',
                        borderColor: 'var(--surface-border)',
                        color: 'var(--text-primary)'
                      }}
                    >
                      Volver a los niveles
                    </button>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
