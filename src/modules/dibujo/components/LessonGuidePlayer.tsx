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
import { DrawingStageSvg } from './DrawingStageSvg';

export interface LessonGuidePlayerProps {
  lesson: DrawingLesson;
  levelNumber: number;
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
    label: 'Lápiz suavecito (HB) · Guías sin apretar',
    emoji: '🩵',
    className: 'bg-sky-500/15 border-sky-400/50'
  },
  normal: {
    label: 'Lápiz normal (2B) · Formas y tonos medios',
    emoji: '✏️',
    className: 'bg-fuchsia-500/15 border-fuchsia-400/50'
  },
  firme: {
    label: 'Lápiz firme (4B/6B) · Sombras profundas',
    emoji: '🖤',
    className: 'bg-purple-500/20 border-purple-400/55'
  },
  goma: {
    label: 'Goma moldeable · Sacá brillos y limpiá',
    emoji: '✨',
    className: 'bg-emerald-500/15 border-emerald-400/50'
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
    setAnimKey((k) => k + 1);
  }, []);

  const handleNext = () => {
    if (!isLast) {
      playStepSparkleFeedback(enableFeedbackSounds, stepIndex + 1);
      goToStep(stepIndex + 1);
    } else {
      playCelebrationFanfareFeedback(selectedStars, enableFeedbackSounds);
      setCompletedModalOpen(true);
    }
  };

  const handlePrev = () => {
    if (!isFirst) {
      goToStep(stepIndex - 1);
    }
  };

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
        className="sticky top-0 z-20 backdrop-blur-xl border-b px-3 sm:px-6 py-2.5 shadow-sm"
        style={{
          backgroundColor: 'var(--surface-translucent)',
          borderColor: 'var(--surface-border)'
        }}
      >
        <div className="max-w-6xl mx-auto flex flex-wrap items-center justify-between gap-2.5">
          <div className="flex items-center gap-2.5 sm:gap-3 min-w-0">
            <button
              type="button"
              onClick={onBack}
              className="btn-tactile flex items-center gap-1.5 px-3 py-2 rounded-2xl border font-display font-bold text-xs sm:text-sm shrink-0 hover:brightness-105"
              style={{
                backgroundColor: 'var(--surface)',
                borderColor: 'var(--surface-border)',
                color: 'var(--text-primary)'
              }}
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Niveles</span>
            </button>

            <div className="hidden sm:flex w-11 h-11 rounded-2xl bg-gradient-to-br from-purple-400 via-fuchsia-400 to-pink-400 items-center justify-center shadow-tactile-lila border-2 border-white/60 shrink-0 overflow-visible">
              <CatMascot
                catId={catId}
                accessories={accessories}
                mood={catMood}
                size="xs"
                label={`Gatita ${catName}`}
              />
            </div>

            <div className="min-w-0">
              <div
                className="text-[11px] font-extrabold uppercase tracking-wider truncate"
                style={{ color: 'var(--accent-primary)' }}
              >
                Nivel {levelNumber} · Dibujá en tu hoja 📄
              </div>
              <h1
                className="font-display font-bold text-base sm:text-lg truncate leading-tight"
                style={{ color: 'var(--text-primary)' }}
              >
                {lesson.emoji} {lesson.title}
              </h1>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <div
              className="hidden lg:flex items-center gap-1.5 px-3 py-1.5 rounded-2xl border text-xs font-bold"
              style={{
                backgroundColor: 'var(--surface-muted)',
                borderColor: 'var(--surface-border)',
                color: 'var(--text-secondary)'
              }}
            >
              <Pencil className="w-3.5 h-3.5 shrink-0" style={{ color: 'var(--accent-gold)' }} />
              <span>{lesson.materials.slice(0, 3).join(' · ')}</span>
            </div>

            <button
              type="button"
              onClick={() => setWideSheet((v) => !v)}
              className={`btn-tactile hidden lg:flex items-center gap-1.5 px-3 py-2 rounded-2xl border text-xs font-display font-bold transition-all ${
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
              title="Ampliar lámina para ver detalles de sombreado"
            >
              {wideSheet ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
              <span>{wideSheet ? 'Vista normal' : 'Ampliar'}</span>
            </button>

            <button
              type="button"
              onClick={handleToggleMirror}
              className={`btn-tactile flex items-center gap-1.5 px-3 py-2 rounded-2xl border text-xs font-display font-bold transition-all ${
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
              title="Dar vuelta el dibujo en espejo (útil para zurdos o practicar la otra mano)"
            >
              <FlipHorizontal2 className="w-4 h-4" />
              <span className="hidden sm:inline">Espejo</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Split Workspace (iPad Landscape Optimized) */}
      <main
        className={`flex-1 max-w-6xl w-full mx-auto px-3 sm:px-6 py-4 sm:py-6 grid grid-cols-1 gap-5 items-start ${
          wideSheet ? 'lg:grid-cols-1 max-w-4xl' : 'lg:grid-cols-[1.45fr_1fr]'
        }`}
      >
        {/* Left: Paper Desk */}
        <section className="flex flex-col gap-3">
          <div className="surface-card relative rounded-3xl border-2 p-3 sm:p-4">
            {/* Friendly Color Legend + Step Counter */}
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3 px-1">
              <div
                className="flex items-center gap-x-3 gap-y-1.5 text-[11px] sm:text-xs font-extrabold flex-wrap"
                style={{ color: 'var(--text-secondary)' }}
              >
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-4 h-0 border-t-2 border-dashed border-sky-400 inline-block" />
                  <span>Guía suave (lápiz clarito)</span>
                </span>
                <span
                  className="inline-flex items-center gap-1.5"
                  style={{ color: 'var(--text-primary)' }}
                >
                  <span className="w-4 h-1.5 rounded-full bg-gradient-to-r from-fuchsia-500 to-pink-500 inline-block shadow-sm" />
                  <span>Dibujá AHORA</span>
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-4 h-1 rounded-full bg-slate-500 ring-1 ring-slate-300/40 inline-block" />
                  <span>Ya dibujado</span>
                </span>
              </div>

              <span
                className="px-3 py-1 rounded-full border text-xs font-display font-bold shrink-0"
                style={{
                  backgroundColor: 'var(--pill-bg)',
                  borderColor: 'var(--pill-border)',
                  color: 'var(--pill-text)'
                }}
              >
                Paso {stepIndex + 1} de {totalSteps}
              </span>
            </div>

            {/* Warm Sketchbook Paper Sheet Frame */}
            <div
              className="aspect-[4/3] w-full rounded-2xl overflow-hidden shadow-lg border-2 bg-[#fffdf8]"
              style={{ borderColor: 'var(--sheet-border)' }}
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

            {/* Tactile Quick Sheet Controls */}
            <div className="mt-3.5 flex flex-wrap items-center justify-between gap-2">
              <button
                type="button"
                onClick={() => setAnimKey((k) => k + 1)}
                className="btn-tactile inline-flex items-center gap-1.5 px-4 py-2 rounded-2xl bg-gradient-to-r from-purple-500 via-fuchsia-500 to-pink-500 hover:brightness-105 text-white border-purple-700 font-display font-bold text-xs sm:text-sm shadow-tactile-lila"
              >
                <RotateCcw className="w-4 h-4" />
                <span>Ver trazo de nuevo</span>
              </button>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setShowGuides((v) => !v)}
                  className={`btn-tactile inline-flex items-center gap-1.5 px-3.5 py-2 rounded-2xl border text-xs font-display font-bold transition-all ${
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
                >
                  {showGuides ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />}
                  <span>Guías</span>
                </button>

                <button
                  type="button"
                  onClick={() => setPeekFinal((v) => !v)}
                  className={`btn-tactile inline-flex items-center gap-1.5 px-3.5 py-2 rounded-2xl border text-xs font-display font-bold transition-all ${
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
                  <span>{peekFinal ? 'Ocultar final' : 'Espiar final'}</span>
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* Right: Kitten Teacher Panel */}
        <section className="surface-card rounded-3xl border-2 p-5 sm:p-6 flex flex-col gap-4 sm:gap-5">
          {/* Clickable Step Progress Bar */}
          <div>
            <div
              className="flex items-center justify-between text-xs font-extrabold mb-2"
              style={{ color: 'var(--text-muted)' }}
            >
              <span className="uppercase tracking-wider">Progreso de la clase</span>
              <span style={{ color: 'var(--accent-primary)' }}>
                {Math.round(((stepIndex + 1) / totalSteps) * 100)}%
              </span>
            </div>
            <div className="flex items-center gap-1.5">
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
                    title={`Ir al paso ${idx + 1}: ${st.title}`}
                    aria-label={`Paso ${idx + 1}`}
                  />
                );
              })}
            </div>
          </div>

          {/* Interactive Kitten Teacher Strip */}
          <div className="surface-muted rounded-2xl border p-3 sm:p-3.5 flex items-center gap-3.5">
            <div className="shrink-0">
              <CatMascot
                catId={catId}
                accessories={accessories}
                mood={catMood}
                size="md"
                interactive
                onPet={handlePetCat}
                label={`Acariciar a ${catName}`}
              />
            </div>
            <div className="min-w-0 flex-1 space-y-2">
              <div className="flex items-center justify-between gap-2 flex-wrap">
                <span
                  className="font-display font-bold text-sm flex items-center gap-1"
                  style={{ color: 'var(--text-primary)' }}
                >
                  <span>{catEmoji}</span>
                  <span>{catName} te guía</span>
                </span>
                <span
                  className="text-[11px] font-extrabold px-2 py-0.5 rounded-full border"
                  style={{
                    backgroundColor: 'var(--pill-bg)',
                    borderColor: 'var(--pill-border)',
                    color: 'var(--pill-text)'
                  }}
                >
                  {pettedRecently ? '¡Miau! 💖' : 'Tocame 🐾'}
                </span>
              </div>

              <div
                className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl border text-xs font-extrabold leading-snug ${actionMeta.className}`}
                style={{ color: 'var(--text-primary)' }}
              >
                <span aria-hidden="true">{actionMeta.emoji}</span>
                <span>{actionMeta.label}</span>
              </div>
            </div>
          </div>

          {/* Step Title & Clear Instruction */}
          <div>
            <h2
              className="font-display text-xl sm:text-2xl font-bold leading-snug"
              style={{ color: 'var(--text-primary)' }}
            >
              {stepIndex + 1}. {currentStep.title}
            </h2>

            <p
              className="mt-2 text-base font-semibold leading-relaxed"
              style={{ color: 'var(--text-primary)' }}
            >
              {currentStep.instruction}
            </p>
          </div>

          {/* Warm "Tip de {catName}" Box (legible in dark noche-estrellas & light themes) */}
          <div className="rounded-2xl bg-amber-400/15 border border-amber-400/40 p-4 flex items-start gap-3">
            <div className="w-8 h-8 rounded-xl bg-amber-400/20 border border-amber-400/35 flex items-center justify-center shrink-0">
              <Lightbulb className="w-4 h-4" style={{ color: 'var(--accent-gold)' }} />
            </div>
            <div className="min-w-0">
              <div
                className="font-display text-xs font-bold uppercase tracking-wider"
                style={{ color: 'var(--accent-gold)' }}
              >
                Tip de {catName}
              </div>
              <p
                className="text-sm font-semibold mt-0.5 leading-relaxed"
                style={{ color: 'var(--text-primary)' }}
              >
                {currentStep.tip}
              </p>
            </div>
          </div>

          {/* Materials Checklist Card on Step 0 */}
          {isFirst && (
            <div className="surface-muted rounded-2xl border px-4 py-3 space-y-2">
              <div
                className="text-[11px] font-extrabold uppercase tracking-wider flex items-center gap-1.5"
                style={{ color: 'var(--text-secondary)' }}
              >
                <Pencil className="w-3.5 h-3.5" style={{ color: 'var(--accent-primary)' }} />
                <span>Prepará en tu mesa:</span>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {lesson.materials.map((mat) => (
                  <span
                    key={mat}
                    className="px-2.5 py-1 rounded-xl border text-xs font-bold"
                    style={{
                      backgroundColor: 'var(--surface)',
                      borderColor: 'var(--surface-border)',
                      color: 'var(--text-primary)'
                    }}
                  >
                    ✓ {mat}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Tactile Step Navigation Buttons */}
          <div className="pt-1 flex items-center gap-3">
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
                  <span>¡Terminé mi dibujo! 🎉</span>
                </>
              ) : (
                <>
                  <span>¡Listo! Siguiente</span>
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
