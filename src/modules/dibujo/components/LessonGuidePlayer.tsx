import React, { useCallback, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Camera,
  CheckCircle2,
  Eye,
  EyeOff,
  FlipHorizontal2,
  Lightbulb,
  Maximize2,
  Minimize2,
  Pencil,
  RotateCcw,
  Sparkles,
  Star
} from 'lucide-react';
import type { DrawingLesson, PencilAction } from '../types';
import { compressPhotoFile } from '../storage';
import { DrawingStageSvg } from './DrawingStageSvg';

interface LessonGuidePlayerProps {
  lesson: DrawingLesson;
  levelNumber: number;
  studentName: string;
  initialMirror: boolean;
  hasNextLesson: boolean;
  onToggleMirror: (mirror: boolean) => void;
  onCompleteLesson: (stars: number, photoDataUrl?: string) => void;
  onGoNextLesson: () => void;
  onBack: () => void;
}

const ACTION_BADGE: Record<
  PencilAction,
  { label: string; emoji: string; className: string }
> = {
  suave: {
    label: 'Lápiz HB muy suave (encaje y guías)',
    emoji: '🩵',
    className: 'bg-sky-500/20 border-sky-400/40 text-sky-200'
  },
  normal: {
    label: 'Lápiz 2B (planos y tonos medios)',
    emoji: '✏️',
    className: 'bg-pink-500/20 border-pink-400/40 text-pink-200'
  },
  firme: {
    label: 'Lápiz 4B / 6B (sombras profundas y acentos)',
    emoji: '🖤',
    className: 'bg-violet-500/20 border-violet-400/40 text-violet-200'
  },
  goma: {
    label: 'Goma moldeable (sacar brillos y limpiar guías)',
    emoji: '✨',
    className: 'bg-emerald-500/20 border-emerald-400/40 text-emerald-200'
  }
};

export function LessonGuidePlayer({
  lesson,
  levelNumber,
  studentName,
  initialMirror,
  hasNextLesson,
  onToggleMirror,
  onCompleteLesson,
  onGoNextLesson,
  onBack
}: LessonGuidePlayerProps) {
  const [stepIndex, setStepIndex] = useState(0);
  const [showGuides, setShowGuides] = useState(true);
  const [peekFinal, setPeekFinal] = useState(false);
  const [mirror, setMirror] = useState(initialMirror);
  const [wideSheet, setWideSheet] = useState(false);
  const [animKey, setAnimKey] = useState(0);

  // Completion modal state
  const [completedModalOpen, setCompletedModalOpen] = useState(false);
  const [selectedStars, setSelectedStars] = useState(3);
  const [capturedPhotoUrl, setCapturedPhotoUrl] = useState<string | null>(null);
  const [photoBusy, setPhotoBusy] = useState(false);
  const [photoError, setPhotoError] = useState<string | null>(null);
  const [savedConfirmed, setSavedConfirmed] = useState(false);

  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const totalSteps = lesson.steps.length;
  const currentStep = lesson.steps[stepIndex];
  const isFirst = stepIndex === 0;
  const isLast = stepIndex === totalSteps - 1;
  const actionMeta = ACTION_BADGE[currentStep.action];

  const goToStep = useCallback((idx: number) => {
    setStepIndex(idx);
    setAnimKey((k) => k + 1);
  }, []);

  const handleNext = () => {
    if (!isLast) {
      goToStep(stepIndex + 1);
    } else {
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

  const handleConfirmFinish = (goNext: boolean) => {
    if (!savedConfirmed) {
      onCompleteLesson(selectedStars, capturedPhotoUrl ?? undefined);
      setSavedConfirmed(true);
    }
    if (goNext && hasNextLesson) {
      onGoNextLesson();
    } else {
      onBack();
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-950 text-slate-100">
      {/* Top Bar */}
      <header className="sticky top-0 z-20 bg-slate-950/90 backdrop-blur-xl border-b border-slate-800/80 px-3 sm:px-6 py-3">
        <div className="max-w-6xl mx-auto flex flex-wrap items-center justify-between gap-2.5">
          <div className="flex items-center gap-2.5 sm:gap-3 min-w-0">
            <button
              type="button"
              onClick={onBack}
              className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-slate-800/80 hover:bg-slate-700/80 border border-slate-700 text-slate-200 font-extrabold text-xs sm:text-sm shrink-0"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Niveles</span>
            </button>
            <div className="min-w-0">
              <div className="text-[11px] font-extrabold uppercase tracking-wider text-pink-300">
                Nivel {levelNumber} · Dibujá en tu hoja 📄
              </div>
              <h1 className="font-black text-base sm:text-lg text-white truncate">
                {lesson.emoji} {lesson.title}
              </h1>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <div className="hidden lg:flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-900 border border-slate-800 text-xs font-bold text-slate-300">
              <Pencil className="w-3.5 h-3.5 text-amber-300" />
              <span>{lesson.materials.slice(0, 3).join(' · ')}</span>
            </div>

            <button
              type="button"
              onClick={() => setWideSheet((v) => !v)}
              className={`hidden lg:flex items-center gap-1.5 px-3 py-2 rounded-xl border text-xs font-extrabold transition-colors ${
                wideSheet
                  ? 'bg-pink-500/20 border-pink-400/50 text-pink-200'
                  : 'bg-slate-900 border-slate-800 text-slate-300 hover:bg-slate-800'
              }`}
              title="Ampliar lámina para ver detalles de sombreado"
            >
              {wideSheet ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
              <span>{wideSheet ? 'Vista normal' : 'Ampliar'}</span>
            </button>

            <button
              type="button"
              onClick={handleToggleMirror}
              className={`flex items-center gap-1.5 px-3 py-2 rounded-xl border text-xs font-extrabold transition-colors ${
                mirror
                  ? 'bg-sky-500/20 border-sky-400/50 text-sky-200'
                  : 'bg-slate-900 border-slate-800 text-slate-300 hover:bg-slate-800'
              }`}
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
        {/* Left: Big Paper Sheet Visualization */}
        <section className="flex flex-col gap-3">
          <div className="relative rounded-3xl bg-slate-900/80 border-2 border-slate-800 p-3 sm:p-4 shadow-2xl">
            {/* Step badge floating on top-left */}
            <div className="flex items-center justify-between gap-2 mb-2.5 px-1">
              <div className="flex items-center gap-3 text-[11px] sm:text-xs font-bold text-slate-300 flex-wrap">
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-3 h-0.5 border-t-2 border-dashed border-sky-400 inline-block" />
                  Guía suave
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-3 h-1 rounded-full bg-pink-500 inline-block" />
                  Trazo nuevo
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-3 h-1 rounded-full bg-slate-500 inline-block" />
                  Pasos anteriores
                </span>
              </div>

              <span className="px-2.5 py-1 rounded-full bg-slate-800 text-xs font-black text-slate-200 shrink-0">
                Paso {stepIndex + 1} / {totalSteps}
              </span>
            </div>

            {/* White Paper Frame */}
            <div className="aspect-[4/3] w-full rounded-2xl overflow-hidden shadow-xl ring-1 ring-slate-200/20 bg-[#fffdf9]">
              <DrawingStageSvg
                lesson={lesson}
                currentStep={stepIndex}
                showGuides={showGuides}
                peekFinal={peekFinal}
                mirror={mirror}
                animKey={animKey}
              />
            </div>

            {/* Quick Sheet Controls */}
            <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
              <button
                type="button"
                onClick={() => setAnimKey((k) => k + 1)}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-pink-500/20 hover:bg-pink-500/30 border border-pink-400/40 text-pink-200 font-extrabold text-xs sm:text-sm transition-colors"
              >
                <RotateCcw className="w-4 h-4" />
                <span>Ver trazo de nuevo</span>
              </button>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setShowGuides((v) => !v)}
                  className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border text-xs font-extrabold transition-colors ${
                    showGuides
                      ? 'bg-sky-500/20 border-sky-400/40 text-sky-200'
                      : 'bg-slate-800 border-slate-700 text-slate-400'
                  }`}
                >
                  {showGuides ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />}
                  <span>Guías</span>
                </button>

                <button
                  type="button"
                  onClick={() => setPeekFinal((v) => !v)}
                  className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border text-xs font-extrabold transition-colors ${
                    peekFinal
                      ? 'bg-amber-500/20 border-amber-400/40 text-amber-200'
                      : 'bg-slate-800 border-slate-700 text-slate-300 hover:bg-slate-700'
                  }`}
                >
                  <Sparkles className="w-4 h-4" />
                  <span>{peekFinal ? 'Ocultar final' : 'Espiar final'}</span>
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* Right: Teacher Instruction Panel */}
        <section className="rounded-3xl bg-slate-900/85 border border-slate-800 p-5 sm:p-6 flex flex-col gap-5 shadow-xl">
          {/* Step Progress Dots */}
          <div>
            <div className="flex items-center justify-between text-xs font-extrabold text-slate-400 mb-2">
              <span>PROGRESO DE LA CLASE</span>
              <span>{Math.round(((stepIndex + 1) / totalSteps) * 100)}%</span>
            </div>
            <div className="flex items-center gap-1.5">
              {lesson.steps.map((st, idx) => {
                const done = idx < stepIndex;
                const active = idx === stepIndex;
                return (
                  <button
                    key={st.title}
                    type="button"
                    onClick={() => goToStep(idx)}
                    className={`h-2.5 flex-1 rounded-full transition-all ${
                      active
                        ? 'bg-gradient-to-r from-pink-500 to-amber-400 scale-y-125'
                        : done
                          ? 'bg-emerald-400/80 hover:bg-emerald-300'
                          : 'bg-slate-800 hover:bg-slate-700'
                    }`}
                    title={`Ir al paso ${idx + 1}: ${st.title}`}
                    aria-label={`Paso ${idx + 1}`}
                  />
                );
              })}
            </div>
          </div>

          {/* Pencil Action Pill */}
          <div>
            <span
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border text-xs font-extrabold ${actionMeta.className}`}
            >
              <span>{actionMeta.emoji}</span>
              <span>{actionMeta.label}</span>
            </span>

            <h2 className="mt-3 text-xl sm:text-2xl font-black text-white leading-snug">
              {stepIndex + 1}. {currentStep.title}
            </h2>

            <p className="mt-2.5 text-base text-slate-200 font-semibold leading-relaxed">
              {currentStep.instruction}
            </p>
          </div>

          {/* Teacher Tip Box */}
          <div className="rounded-2xl bg-amber-500/10 border border-amber-400/30 p-4 flex items-start gap-3">
            <div className="w-8 h-8 rounded-xl bg-amber-500/20 flex items-center justify-center shrink-0">
              <Lightbulb className="w-4 h-4 text-amber-300" />
            </div>
            <div>
              <div className="text-xs font-black uppercase tracking-wider text-amber-300">
                Tip del profe
              </div>
              <p className="text-sm text-amber-100/90 font-semibold mt-0.5 leading-relaxed">
                {currentStep.tip}
              </p>
            </div>
          </div>

          {/* Materials reminder on step 0 */}
          {isFirst && (
            <div className="rounded-2xl bg-slate-950/70 border border-slate-800 px-4 py-3 text-xs font-bold text-slate-300">
              <span className="text-slate-400 uppercase tracking-wider mr-2">Necesitás:</span>
              {lesson.materials.join(' · ')}
            </div>
          )}

          {/* Big Step Navigation Buttons */}
          <div className="pt-2 flex items-center gap-3">
            <button
              type="button"
              onClick={handlePrev}
              disabled={isFirst}
              className="px-4 py-3.5 rounded-2xl bg-slate-800 hover:bg-slate-700 disabled:opacity-35 disabled:pointer-events-none text-slate-200 font-extrabold text-sm flex items-center gap-1.5 transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Anterior</span>
            </button>

            <button
              type="button"
              onClick={handleNext}
              className={`flex-1 px-5 py-3.5 rounded-2xl font-black text-sm sm:text-base flex items-center justify-center gap-2 transition-all shadow-lg ${
                isLast
                  ? 'bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-slate-950 shadow-emerald-500/30'
                  : 'bg-gradient-to-r from-pink-500 to-rose-500 hover:from-pink-400 hover:to-rose-400 text-white shadow-pink-500/30'
              }`}
            >
              {isLast ? (
                <>
                  <CheckCircle2 className="w-5 h-5" />
                  <span>¡Terminé mi dibujo!</span>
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

      {/* Completion & Paper Photo Capture Modal */}
      {completedModalOpen && (
        <div
          className="fixed inset-0 z-50 bg-slate-950/85 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setCompletedModalOpen(false)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg rounded-3xl bg-slate-900 border border-slate-700/90 shadow-2xl p-6 text-center max-h-[90vh] overflow-y-auto"
          >
            <div className="text-5xl mb-2">🎉</div>
            <h2 className="text-2xl font-black text-white">
              ¡Excelente trabajo, {studentName}!
            </h2>
            <p className="text-sm text-slate-300 font-semibold mt-1">
              Completaste <span className="text-pink-300 font-bold">{lesson.title}</span> en tu hoja de papel.
            </p>

            {/* Star Self-Check */}
            <div className="mt-5">
              <div className="text-xs font-extrabold uppercase tracking-wider text-slate-400 mb-2">
                ¿Cuántas estrellas te das hoy?
              </div>
              <div className="flex items-center justify-center gap-2">
                {[1, 2, 3].map((n) => (
                  <button
                    key={n}
                    type="button"
                    onClick={() => setSelectedStars(n)}
                    className="p-2 rounded-2xl hover:bg-slate-800 transition-transform active:scale-95"
                    aria-label={`${n} estrellas`}
                  >
                    <Star
                      className={`w-10 h-10 transition-colors ${
                        n <= selectedStars
                          ? 'fill-amber-400 text-amber-300 drop-shadow'
                          : 'text-slate-600'
                      }`}
                    />
                  </button>
                ))}
              </div>
            </div>

            {/* Optional Camera Capture for Real Paper Drawing */}
            <div className="mt-5 rounded-2xl bg-slate-950/80 border border-slate-800 p-4">
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                capture="environment"
                onChange={handlePhotoChange}
                className="hidden"
              />

              {capturedPhotoUrl ? (
                <div className="space-y-3">
                  <img
                    src={capturedPhotoUrl}
                    alt="Foto de tu dibujo en papel"
                    className="w-full max-h-48 object-contain rounded-xl bg-black/40"
                  />
                  <div className="flex items-center justify-center gap-2">
                    <span className="text-xs font-extrabold text-emerald-300">
                      ✅ ¡Lista para guardar en Mi Carpeta!
                    </span>
                    <button
                      type="button"
                      onClick={() => fileInputRef.current?.click()}
                      className="text-xs font-bold text-sky-300 underline"
                    >
                      Cambiar foto
                    </button>
                  </div>
                </div>
              ) : (
                <div>
                  <div className="text-sm font-extrabold text-white">
                    ¿Querés guardar una foto de tu hoja?
                  </div>
                  <p className="text-xs text-slate-400 font-semibold mt-0.5">
                    Opcional: sacale una foto con el iPad para armar tu carpeta de obras en papel.
                  </p>
                  <button
                    type="button"
                    disabled={photoBusy}
                    onClick={() => fileInputRef.current?.click()}
                    className="mt-3 inline-flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-sky-500/20 hover:bg-sky-500/30 border border-sky-400/45 text-sky-200 font-extrabold text-sm transition-colors"
                  >
                    <Camera className="w-4 h-4" />
                    <span>{photoBusy ? 'Procesando foto...' : 'Sacar foto a mi dibujo'}</span>
                  </button>
                  {photoError && (
                    <div className="mt-2 text-xs font-bold text-rose-300">{photoError}</div>
                  )}
                </div>
              )}
            </div>

            {/* Finish Buttons */}
            <div className="mt-6 flex flex-col sm:flex-row items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => handleConfirmFinish(false)}
                className="w-full sm:w-auto px-5 py-3 rounded-2xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-extrabold text-sm"
              >
                Volver a los niveles
              </button>
              {hasNextLesson && (
                <button
                  type="button"
                  onClick={() => handleConfirmFinish(true)}
                  className="w-full sm:w-auto px-6 py-3 rounded-2xl bg-gradient-to-r from-pink-500 to-rose-500 hover:from-pink-400 hover:to-rose-400 text-white font-black text-sm shadow-lg shadow-pink-500/30 inline-flex items-center justify-center gap-2"
                >
                  <span>Guardar y siguiente clase</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
