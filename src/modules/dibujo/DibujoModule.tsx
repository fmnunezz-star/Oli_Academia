import React, { useCallback, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  Award,
  Camera,
  CheckCircle2,
  Clock,
  Download,
  Flame,
  FolderHeart,
  Pencil,
  Play,
  Star,
  Trash2,
  X
} from 'lucide-react';
import type { ModuleProps } from '../../core/types';
import { DrawingStageSvg } from './components/DrawingStageSvg';
import { LessonGuidePlayer } from './components/LessonGuidePlayer';
import {
  ALL_DRAWING_LESSONS,
  DRAWING_LEVELS,
  getFollowingLesson,
  getNextDrawingLesson
} from './curriculum';
import {
  addPaperPhoto,
  compressPhotoFile,
  getDrawingStats,
  loadDrawingProfile,
  recordDrawingLessonComplete,
  removePaperPhoto,
  saveDrawingProfile
} from './storage';
import type { DrawingCategory, DrawingLesson, DrawingProfile } from './types';

type CategoryFilter = 'todos' | DrawingCategory;

const FILTER_OPTIONS: Array<{ id: CategoryFilter; label: string; emoji: string }> = [
  { id: 'todos', label: 'Todos los niveles', emoji: '📚' },
  { id: 'fundamentos', label: 'Base y Tonalidad', emoji: '📐' },
  { id: 'rasgos', label: 'Rasgos Realistas', emoji: '👁️' },
  { id: 'angulos', label: '3/4, Perfil y Luz', emoji: '🌗' },
  { id: 'pelos', label: 'Cabello Realista', emoji: '✨' },
  { id: 'manos', label: 'Manos y Retrato', emoji: '🏆' }
];

export function DibujoModule({ onBackToAcademy, studentName = 'Olivia' }: Partial<ModuleProps> = {}) {
  const [profile, setProfile] = useState<DrawingProfile>(() => loadDrawingProfile());
  const [activeLesson, setActiveLesson] = useState<DrawingLesson | null>(null);
  const [categoryFilter, setCategoryFilter] = useState<CategoryFilter>('todos');
  const [portfolioOpen, setPortfolioOpen] = useState(false);
  const [badgesOpen, setBadgesOpen] = useState(false);
  const [uploadBusy, setUploadBusy] = useState(false);
  const freePhotoInputRef = useRef<HTMLInputElement | null>(null);

  const stats = useMemo(() => getDrawingStats(profile), [profile]);
  const nextLesson = useMemo(() => getNextDrawingLesson(profile), [profile]);

  const visibleLevels = useMemo(() => {
    if (categoryFilter === 'todos') return DRAWING_LEVELS;
    return DRAWING_LEVELS.filter((level) => level.category === categoryFilter);
  }, [categoryFilter]);

  const levelBadges = useMemo(() => {
    return DRAWING_LEVELS.map((level) => {
      const done = level.lessons.filter((l) => Boolean(profile.progress[l.id])).length;
      const total = level.lessons.length;
      return {
        levelId: level.id,
        levelNumber: level.number,
        title: level.badgeTitle,
        emoji: level.badgeEmoji,
        done,
        total,
        unlocked: done >= total
      };
    });
  }, [profile.progress]);

  const unlockedBadgesCount = levelBadges.filter((b) => b.unlocked).length;

  const handleToggleMirror = useCallback((mirror: boolean) => {
    setProfile((prev) => {
      const next = { ...prev, leftHandedMirror: mirror };
      saveDrawingProfile(next);
      return next;
    });
  }, []);

  const handleCompleteLesson = useCallback(
    (stars: number, photoDataUrl?: string) => {
      if (!activeLesson) return;
      setProfile((prev) => {
        let updated = recordDrawingLessonComplete(prev, activeLesson.id, stars);
        if (photoDataUrl) {
          const res = addPaperPhoto(updated, {
            id: `papel-${Date.now()}`,
            lessonId: activeLesson.id,
            title: activeLesson.title,
            dataUrl: photoDataUrl,
            createdAt: new Date().toISOString()
          });
          updated = res.nextProfile;
        }
        return updated;
      });
    },
    [activeLesson]
  );

  const handleUploadFreePhoto = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadBusy(true);
    try {
      const dataUrl = await compressPhotoFile(file, 960);
      setProfile((prev) => {
        const res = addPaperPhoto(prev, {
          id: `libre-${Date.now()}`,
          lessonId: null,
          title: `Dibujo en papel de ${studentName}`,
          dataUrl,
          createdAt: new Date().toISOString()
        });
        return res.nextProfile;
      });
    } finally {
      setUploadBusy(false);
      e.target.value = '';
    }
  };

  const handleDeletePhoto = (photoId: string) => {
    setProfile((prev) => removePaperPhoto(prev, photoId));
  };

  // Active Step-by-Step Paper Lesson Guide
  if (activeLesson) {
    const levelObj = DRAWING_LEVELS.find((l) => l.id === activeLesson.levelId);
    const following = getFollowingLesson(activeLesson.id);
    return (
      <LessonGuidePlayer
        key={activeLesson.id}
        lesson={activeLesson}
        levelNumber={levelObj?.number ?? 1}
        studentName={studentName}
        initialMirror={profile.leftHandedMirror}
        hasNextLesson={Boolean(following)}
        onToggleMirror={handleToggleMirror}
        onCompleteLesson={handleCompleteLesson}
        onGoNextLesson={() => {
          if (following) setActiveLesson(following);
          else setActiveLesson(null);
        }}
        onBack={() => setActiveLesson(null)}
      />
    );
  }

  // Main Oli Dibuja Academy Dashboard (By Levels)
  return (
    <div
      className="min-h-screen flex flex-col bg-slate-950 text-slate-100"
      style={{
        background: 'radial-gradient(circle at top left, #1e1b4b 0%, #0f172a 55%, #020617 100%)'
      }}
    >
      {/* Top Navbar */}
      <header className="sticky top-0 z-30 bg-slate-950/85 backdrop-blur-xl border-b border-slate-800/80 px-4 sm:px-8 py-3.5">
        <div className="max-w-6xl mx-auto flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 sm:gap-3">
            {onBackToAcademy && (
              <button
                type="button"
                onClick={onBackToAcademy}
                className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-slate-800/80 hover:bg-slate-700/80 border border-slate-700/80 text-slate-200 font-extrabold text-xs sm:text-sm transition-colors"
                title="Volver a Oli Academia"
              >
                <ArrowLeft className="w-4 h-4" />
                <span className="hidden sm:inline">Academia</span>
              </button>
            )}
            <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-pink-500 via-rose-500 to-amber-400 flex items-center justify-center text-2xl shadow-lg shadow-pink-500/30">
              ✏️
            </div>
            <div>
              <div className="font-black text-lg sm:text-xl tracking-tight text-white leading-none">
                Oli <span className="text-pink-400">Dibuja</span>
              </div>
              <div className="text-xs text-slate-400 font-semibold mt-0.5">
                Escuela de dibujo en papel paso a paso
              </div>
            </div>
          </div>

          {/* Stats, Badges & Paper Folder */}
          <div className="flex items-center gap-2 sm:gap-2.5">
            <button
              type="button"
              onClick={() => setBadgesOpen(true)}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-amber-500/15 hover:bg-amber-500/25 border border-amber-400/30 text-amber-300 font-black text-xs sm:text-sm transition-colors"
              title="Ver medallas y progreso"
            >
              <Award className="w-4 h-4" />
              <span>⭐ {stats.totalStars}</span>
              <span className="hidden md:inline text-amber-200/80 font-bold">
                · {stats.completedCount}/{ALL_DRAWING_LESSONS.length}
              </span>
            </button>

            {profile.streakDays > 0 && (
              <div className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-orange-500/15 border border-orange-400/30 text-orange-300 font-black text-xs sm:text-sm">
                <Flame className="w-4 h-4" />
                <span>
                  {profile.streakDays} {profile.streakDays === 1 ? 'día' : 'días'}
                </span>
              </div>
            )}

            <button
              type="button"
              onClick={() => setPortfolioOpen(true)}
              className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-pink-500/20 hover:bg-pink-500/30 border border-pink-400/45 text-pink-200 font-extrabold text-xs sm:text-sm transition-colors"
            >
              <FolderHeart className="w-4 h-4" />
              <span>Mi Carpeta</span>
              <span className="px-1.5 py-0.5 rounded-md bg-pink-500/30 text-[11px] font-black">
                {stats.photosCount}
              </span>
            </button>
          </div>
        </div>
      </header>

      <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-8 py-6 sm:py-8 space-y-7">
        {/* Hero Card: Next Paper Drawing Class */}
        <section className="rounded-3xl bg-gradient-to-br from-pink-500/20 via-indigo-500/15 to-amber-500/20 border border-pink-400/35 p-5 sm:p-7 shadow-xl grid grid-cols-1 md:grid-cols-[1.4fr_1fr] gap-5 items-center">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-950/60 border border-white/10 text-xs font-extrabold text-pink-200">
              <Pencil className="w-3.5 h-3.5 text-amber-300" />
              <span>Agarrá lápiz, goma y hoja de papel 📄</span>
            </div>
            <h1 className="mt-3 text-2xl sm:text-3xl font-black text-white tracking-tight">
              Próxima clase: {nextLesson.title}
            </h1>
            <p className="mt-1.5 text-sm sm:text-base text-slate-200/90 font-semibold leading-relaxed">
              {nextLesson.subtitle}. Apoyá el iPad frente a tu cuaderno y seguí los trazos animados a tu ritmo.
            </p>
            <div className="mt-4 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => setActiveLesson(nextLesson)}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-gradient-to-r from-pink-500 to-rose-500 hover:from-pink-400 hover:to-rose-400 text-white font-black text-sm sm:text-base shadow-lg shadow-pink-500/30 transition-all hover:-translate-y-0.5"
              >
                <Play className="w-4 h-4 fill-white" />
                <span>Empezar clase</span>
              </button>
              <span className="text-xs font-bold text-slate-300 flex items-center gap-1.5">
                <Clock className="w-4 h-4 text-sky-300" />
                {nextLesson.steps.length} pasos · ~{nextLesson.durationMinutes} min
              </span>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setActiveLesson(nextLesson)}
            className="aspect-[4/3] w-full max-w-xs mx-auto rounded-2xl overflow-hidden bg-[#fffdf9] shadow-xl ring-2 ring-white/20 hover:scale-[1.02] transition-transform"
            title={`Abrir ${nextLesson.title}`}
          >
            <DrawingStageSvg lesson={nextLesson} currentStep={nextLesson.steps.length - 1} preview />
          </button>
        </section>

        {/* Category Filter Tabs */}
        <section className="flex items-center gap-2 overflow-x-auto pb-1">
          {FILTER_OPTIONS.map((opt) => {
            const active = categoryFilter === opt.id;
            return (
              <button
                key={opt.id}
                type="button"
                onClick={() => setCategoryFilter(opt.id)}
                className={`px-4 py-2 rounded-2xl font-extrabold text-xs sm:text-sm whitespace-nowrap border transition-all flex items-center gap-1.5 ${
                  active
                    ? 'bg-pink-500 text-white border-pink-300 shadow-lg shadow-pink-500/25'
                    : 'bg-slate-900/75 border-slate-800 text-slate-300 hover:bg-slate-800 hover:text-white'
                }`}
              >
                <span>{opt.emoji}</span>
                <span>{opt.label}</span>
              </button>
            );
          })}
        </section>

        {/* Levels List */}
        <div className="space-y-7">
          {visibleLevels.map((level) => {
            const completedInLevel = level.lessons.filter((l) =>
              Boolean(profile.progress[l.id])
            ).length;
            const progressPct = Math.round((completedInLevel / level.lessons.length) * 100);

            return (
              <section
                key={level.id}
                className={`rounded-3xl bg-gradient-to-br ${level.gradient} bg-slate-900/70 border ${level.accentBorder} p-5 sm:p-6 shadow-lg`}
              >
                {/* Level Header */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5">
                  <div className="flex items-center gap-3.5">
                    <div className="w-13 h-13 sm:w-14 sm:h-14 rounded-2xl bg-slate-950/60 border border-white/15 flex items-center justify-center text-3xl shrink-0">
                      {level.emoji}
                    </div>
                    <div>
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="px-2.5 py-0.5 rounded-full bg-slate-950/60 border border-white/10 text-[11px] font-black uppercase tracking-wider text-slate-200">
                          Nivel {level.number}
                        </span>
                        {completedInLevel === level.lessons.length && (
                          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-500/20 border border-emerald-400/40 text-[11px] font-black text-emerald-200">
                            <CheckCircle2 className="w-3.5 h-3.5" />
                            {level.badgeEmoji} {level.badgeTitle}
                          </span>
                        )}
                      </div>
                      <h2 className="text-xl sm:text-2xl font-black text-white mt-0.5">
                        {level.title}
                      </h2>
                      <p className="text-xs sm:text-sm text-slate-300/90 font-semibold">
                        {level.subtitle}
                      </p>
                    </div>
                  </div>

                  {/* Level Progress Pill */}
                  <div className="sm:min-w-[160px] flex flex-col gap-1.5">
                    <div className="flex items-center justify-between text-xs font-extrabold text-slate-200">
                      <span>Progreso</span>
                      <span>
                        {completedInLevel}/{level.lessons.length} clases
                      </span>
                    </div>
                    <div className="h-2.5 rounded-full bg-slate-950/70 overflow-hidden border border-white/10">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-pink-400 via-amber-300 to-emerald-400 transition-all duration-300"
                        style={{ width: `${progressPct}%` }}
                      />
                    </div>
                  </div>
                </div>

                {/* Lessons Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {level.lessons.map((lesson) => {
                    const prog = profile.progress[lesson.id];
                    const isCompleted = Boolean(prog);

                    return (
                      <button
                        key={lesson.id}
                        type="button"
                        onClick={() => setActiveLesson(lesson)}
                        className={`group text-left rounded-2xl bg-slate-950/80 hover:bg-slate-900/95 border transition-all duration-200 hover:-translate-y-0.5 overflow-hidden flex flex-col ${
                          isCompleted
                            ? 'border-emerald-400/40 shadow-md shadow-emerald-500/10'
                            : 'border-slate-800 hover:border-pink-400/50'
                        }`}
                      >
                        {/* Live miniature SVG preview of the finished drawing */}
                        <div className="relative aspect-[4/3] w-full bg-[#fffdf9] overflow-hidden border-b border-slate-800">
                          <DrawingStageSvg
                            lesson={lesson}
                            currentStep={lesson.steps.length - 1}
                            preview
                            className="group-hover:scale-105 transition-transform duration-200"
                          />
                          <div className="absolute top-2.5 left-2.5 px-2.5 py-1 rounded-full bg-slate-950/80 text-white text-[11px] font-black">
                            Clase {lesson.order}
                          </div>
                          <div className="absolute top-2.5 right-2.5 px-2.5 py-1 rounded-full bg-slate-950/75 text-slate-200 text-[11px] font-extrabold">
                            {lesson.steps.length} pasos
                          </div>
                        </div>

                        <div className="p-4 flex-1 flex flex-col justify-between gap-3">
                          <div>
                            <h3 className="font-black text-base text-white group-hover:text-pink-200 transition-colors leading-snug">
                              {lesson.emoji} {lesson.title}
                            </h3>
                            <p className="text-xs text-slate-400 font-semibold mt-1 leading-relaxed">
                              {lesson.subtitle}
                            </p>
                          </div>

                          <div className="flex items-center justify-between pt-2 border-t border-slate-800/80">
                            <span className="text-[11px] font-extrabold text-slate-400">
                              {lesson.difficulty} · ~{lesson.durationMinutes} min
                            </span>

                            {isCompleted ? (
                              <div className="flex items-center gap-0.5">
                                {[1, 2, 3].map((n) => (
                                  <Star
                                    key={n}
                                    className={`w-4 h-4 ${
                                      n <= (prog?.stars ?? 0)
                                        ? 'fill-amber-400 text-amber-300'
                                        : 'text-slate-700'
                                    }`}
                                  />
                                ))}
                              </div>
                            ) : (
                              <span className="px-2.5 py-1 rounded-lg bg-pink-500/20 text-pink-200 text-xs font-black">
                                Dibujar →
                              </span>
                            )}
                          </div>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </section>
            );
          })}
        </div>
      </main>

      {/* Paper Drawing Portfolio Modal ("Mi Carpeta") */}
      {portfolioOpen && (
        <div
          className="fixed inset-0 z-50 bg-slate-950/85 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setPortfolioOpen(false)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-3xl max-h-[88vh] flex flex-col rounded-3xl bg-slate-900 border border-slate-700/80 shadow-2xl overflow-hidden"
          >
            <div className="px-6 py-4 border-b border-slate-800 flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="text-xl font-black text-white flex items-center gap-2">
                  <span>📸</span> Carpeta en papel de {studentName}
                </h2>
                <p className="text-xs text-slate-400 font-semibold mt-0.5">
                  Fotos de tus dibujos reales hechos en cuaderno ({profile.photos.length})
                </p>
              </div>
              <div className="flex items-center gap-2">
                <input
                  ref={freePhotoInputRef}
                  type="file"
                  accept="image/*"
                  capture="environment"
                  onChange={handleUploadFreePhoto}
                  className="hidden"
                />
                <button
                  type="button"
                  disabled={uploadBusy}
                  onClick={() => freePhotoInputRef.current?.click()}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-sky-500/20 hover:bg-sky-500/30 border border-sky-400/45 text-sky-200 font-extrabold text-xs sm:text-sm"
                >
                  <Camera className="w-4 h-4" />
                  <span>{uploadBusy ? 'Guardando...' : 'Sacar foto nueva'}</span>
                </button>
                <button
                  type="button"
                  onClick={() => setPortfolioOpen(false)}
                  className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800"
                  aria-label="Cerrar carpeta"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            <div className="p-5 overflow-y-auto">
              {profile.photos.length === 0 ? (
                <div className="py-12 text-center">
                  <div className="text-5xl mb-3">📒</div>
                  <div className="text-lg font-black text-white">
                    Tu carpeta de hojas está esperando su primera foto
                  </div>
                  <p className="text-sm text-slate-400 font-semibold mt-1 max-w-md mx-auto">
                    Al terminar cualquier clase en papel (o cuando quieras desde acá arriba), sacale una foto con el iPad para ver cómo vas mejorando.
                  </p>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                  {profile.photos.map((photo) => (
                    <div
                      key={photo.id}
                      className="rounded-2xl bg-slate-950/80 border border-slate-800 overflow-hidden flex flex-col"
                    >
                      <div className="aspect-[4/3] w-full bg-black/40 overflow-hidden">
                        <img
                          src={photo.dataUrl}
                          alt={photo.title}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="p-3 flex items-center justify-between gap-2">
                        <div className="min-w-0">
                          <div className="text-xs font-extrabold text-white truncate">
                            {photo.title}
                          </div>
                          <div className="text-[11px] text-slate-400 font-semibold">
                            {new Date(photo.createdAt).toLocaleDateString('es-AR', {
                              day: 'numeric',
                              month: 'short'
                            })}
                          </div>
                        </div>
                        <div className="flex items-center gap-1 shrink-0">
                          <a
                            href={photo.dataUrl}
                            download={`${photo.id}.jpg`}
                            className="p-1.5 rounded-lg bg-slate-800 hover:bg-sky-500/25 text-sky-300"
                            title="Descargar foto"
                          >
                            <Download className="w-4 h-4" />
                          </a>
                          <button
                            type="button"
                            onClick={() => handleDeletePhoto(photo.id)}
                            className="p-1.5 rounded-lg bg-slate-800 hover:bg-rose-500/25 text-rose-300"
                            title="Borrar foto"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Level Badges Modal */}
      {badgesOpen && (
        <div
          className="fixed inset-0 z-50 bg-slate-950/85 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setBadgesOpen(false)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg rounded-3xl bg-slate-900 border border-slate-700/80 shadow-2xl p-6"
          >
            <div className="flex items-center justify-between mb-4">
              <div>
                <h2 className="text-xl font-black text-white">
                  🏆 Medallas de Dibujo ({unlockedBadgesCount}/{levelBadges.length})
                </h2>
                <p className="text-xs text-slate-400 font-semibold mt-0.5">
                  Completá todas las clases de cada nivel en tu cuaderno para desbloquearlas.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setBadgesOpen(false)}
                className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800"
                aria-label="Cerrar medallas"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-2.5">
              {levelBadges.map((b) => (
                <div
                  key={b.levelId}
                  className={`rounded-2xl p-3.5 border flex items-center justify-between gap-3 ${
                    b.unlocked
                      ? 'bg-emerald-500/15 border-emerald-400/40'
                      : 'bg-slate-950/70 border-slate-800'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div
                      className={`w-11 h-11 rounded-2xl flex items-center justify-center text-2xl ${
                        b.unlocked ? 'bg-emerald-500/20' : 'bg-slate-900 grayscale opacity-60'
                      }`}
                    >
                      {b.emoji}
                    </div>
                    <div>
                      <div className="font-black text-sm text-white">{b.title}</div>
                      <div className="text-xs text-slate-400 font-semibold">
                        Nivel {b.levelNumber} · {b.done}/{b.total} clases completadas
                      </div>
                    </div>
                  </div>
                  {b.unlocked && <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />}
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default DibujoModule;
