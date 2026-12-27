import React, { useMemo, useState } from 'react';
import { ArrowRight, Flame, Lock, Sparkles, Star, X } from 'lucide-react';
import { AVATAR_OPTIONS, getGreetingForHour } from '../core/academyProfile';
import type { AcademyModule, AcademyProfile } from '../core/types';
import { getDrawingStats, loadDrawingProfile } from '../modules/dibujo/storage';
import { getTotalStars, loadProfile as loadPianoProfile } from '../modules/piano/data/storage';
import { ACADEMY_MODULES } from '../modules/registry';

interface AcademyHubProps {
  profile: AcademyProfile;
  onUpdateProfile: (patch: Partial<AcademyProfile>) => void;
  onSelectModule: (moduleId: string) => void;
}

export function AcademyHub({ profile, onUpdateProfile, onSelectModule }: AcademyHubProps) {
  const [profileModalOpen, setProfileModalOpen] = useState(false);
  const [draftName, setDraftName] = useState(profile.studentName);
  const [draftAvatar, setDraftAvatar] = useState(profile.avatar);

  const activeModules = useMemo(
    () => ACADEMY_MODULES.filter((m) => m.status === 'active'),
    []
  );
  const upcomingModules = useMemo(
    () => ACADEMY_MODULES.filter((m) => m.status === 'coming-soon'),
    []
  );

  // Pull live stats from modules so the Hub reflects Oli's combined progress immediately
  const globalStats = useMemo(() => {
    const pianoProfile = loadPianoProfile();
    const pianoStars = getTotalStars(pianoProfile);
    const drawingProfile = loadDrawingProfile();
    const drawingStats = getDrawingStats(drawingProfile);
    return {
      stars: pianoStars.earned + drawingStats.totalStars,
      streakDays: Math.max(pianoProfile.streakDays, drawingProfile.streakDays),
      drawingClasses: drawingStats.completedCount
    };
  }, []);

  const lastModule: AcademyModule | undefined = useMemo(
    () => activeModules.find((m) => m.id === profile.lastModuleId),
    [activeModules, profile.lastModuleId]
  );

  const greeting = getGreetingForHour();

  const openProfileModal = () => {
    setDraftName(profile.studentName);
    setDraftAvatar(profile.avatar);
    setProfileModalOpen(true);
  };

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdateProfile({
      studentName: draftName.trim() || 'Olivia',
      avatar: draftAvatar
    });
    setProfileModalOpen(false);
  };

  return (
    <div
      className="min-h-screen flex flex-col relative overflow-hidden bg-slate-950 text-slate-100"
      style={{
        background: 'radial-gradient(circle at top left, #1e1b4b 0%, #0f172a 55%, #020617 100%)'
      }}
    >
      {/* Subtle decorative ambient blobs */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed -top-32 -left-24 w-96 h-96 rounded-full bg-fuchsia-500/15 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none fixed top-1/3 -right-24 w-96 h-96 rounded-full bg-sky-500/15 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none fixed -bottom-32 left-1/3 w-96 h-96 rounded-full bg-amber-500/10 blur-3xl"
      />

      {/* Top Header */}
      <header className="relative z-10 border-b border-slate-800/80 bg-slate-950/75 backdrop-blur-xl px-4 sm:px-8 py-4">
        <div className="max-w-6xl mx-auto flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={openProfileModal}
            className="flex items-center gap-3 text-left group rounded-2xl p-1 -m-1 hover:bg-slate-800/50 transition-colors"
            title="Cambiar nombre o avatar"
          >
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-fuchsia-500 via-indigo-500 to-sky-400 flex items-center justify-center text-2xl shadow-lg shadow-indigo-500/30 group-hover:scale-105 transition-transform">
              {profile.avatar}
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="font-black text-xl sm:text-2xl tracking-tight text-white leading-none">
                  Oli <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-300 via-fuchsia-300 to-amber-300">Academia</span>
                </span>
                <Sparkles className="w-4 h-4 text-amber-300" />
              </div>
              <div className="text-xs sm:text-sm text-slate-400 font-semibold mt-0.5">
                {greeting}, <span className="text-slate-200 font-bold">{profile.studentName}</span>! · Tocá para cambiar avatar
              </div>
            </div>
          </button>

          {/* Global Progress Pills */}
          <div className="flex items-center gap-2 sm:gap-2.5">
            <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-amber-500/15 border border-amber-400/30 text-amber-300 font-black text-xs sm:text-sm">
              <Star className="w-4 h-4 fill-amber-300 text-amber-300" />
              <span>{globalStats.stars}</span>
              <span className="hidden md:inline text-amber-200/80 font-bold">estrellas</span>
            </div>

            <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-pink-500/15 border border-pink-400/30 text-pink-200 font-black text-xs sm:text-sm">
              <span>✏️ {globalStats.drawingClasses}</span>
              <span className="hidden md:inline text-pink-200/80 font-bold">
                {globalStats.drawingClasses === 1 ? 'clase de dibujo' : 'clases de dibujo'}
              </span>
            </div>

            {globalStats.streakDays > 0 && (
              <div className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-orange-500/15 border border-orange-400/30 text-orange-300 font-black text-xs sm:text-sm">
                <Flame className="w-4 h-4" />
                <span>
                  {globalStats.streakDays} {globalStats.streakDays === 1 ? 'día' : 'días'}
                </span>
              </div>
            )}
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="relative z-10 flex-1 max-w-6xl w-full mx-auto px-4 sm:px-8 py-6 sm:py-10 flex flex-col gap-8">
        {/* Hero Greeting + Quick Resume */}
        <section className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <h1 className="text-3xl sm:text-4xl font-black tracking-tight text-white">
              ¿Qué querés aprender hoy,{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-300 via-pink-300 to-amber-300">
                {profile.studentName}
              </span>
              ?
            </h1>
            <p className="text-slate-300/90 text-sm sm:text-base font-semibold mt-1.5">
              Elegí un aula para empezar a tocar, dibujar y descubrir cosas nuevas.
            </p>
          </div>

          {lastModule && (
            <button
              type="button"
              onClick={() => onSelectModule(lastModule.id)}
              className="self-start sm:self-auto inline-flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-slate-800/80 hover:bg-slate-700/80 border border-slate-700 text-slate-100 font-extrabold text-sm transition-all shadow-lg"
            >
              <span className="text-lg">{lastModule.emoji}</span>
              <span>Seguir con {lastModule.title}</span>
              <ArrowRight className="w-4 h-4 text-sky-300" />
            </button>
          )}
        </section>

        {/* Active Subjects Grid */}
        <section aria-label="Aulas disponibles" className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
          {activeModules.map((mod) => {
            const summary = mod.getSummary?.();
            return (
              <button
                key={mod.id}
                type="button"
                onClick={() => onSelectModule(mod.id)}
                className={`group relative text-left rounded-3xl p-6 sm:p-7 bg-gradient-to-br ${mod.cardGradient} bg-slate-900/75 backdrop-blur-md border-2 ${mod.accentBorder} shadow-xl shadow-slate-950/60 transition-all duration-200 hover:-translate-y-1 hover:shadow-2xl active:scale-[0.99] flex flex-col justify-between min-h-[250px]`}
              >
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-3xl bg-slate-950/60 border border-white/15 flex items-center justify-center text-4xl sm:text-5xl shadow-inner group-hover:scale-110 transition-transform duration-200">
                      {mod.emoji}
                    </div>
                    <div className="flex flex-col items-end gap-2">
                      <span
                        className={`px-3 py-1 rounded-full text-xs font-extrabold uppercase tracking-wider ${mod.badgeClass}`}
                      >
                        {mod.category}
                      </span>
                      {summary && (
                        <span className="px-3 py-1 rounded-xl bg-slate-950/60 border border-white/10 text-xs font-extrabold text-slate-100">
                          {summary.value}
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="mt-5">
                    <div className="flex items-baseline gap-2.5 flex-wrap">
                      <h2 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
                        {mod.title}
                      </h2>
                      <span className="text-sm font-bold text-slate-300/90">{mod.subtitle}</span>
                    </div>
                    <p className="mt-2 text-sm sm:text-base text-slate-200/90 font-semibold leading-relaxed">
                      {mod.description}
                    </p>
                  </div>

                  <div className="mt-4 flex flex-wrap gap-2">
                    {mod.highlights.map((chip) => (
                      <span
                        key={chip}
                        className="px-2.5 py-1 rounded-lg bg-slate-950/45 border border-white/10 text-xs font-bold text-slate-200"
                      >
                        {chip}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-between">
                  <span className="text-sm font-extrabold text-white/95 group-hover:text-white">
                    Entrar a {mod.title}
                  </span>
                  <span className="w-10 h-10 rounded-2xl bg-white/15 group-hover:bg-white/25 flex items-center justify-center text-white transition-all group-hover:translate-x-1">
                    <ArrowRight className="w-5 h-5" />
                  </span>
                </div>
              </button>
            );
          })}
        </section>

        {/* Upcoming Subjects Section */}
        {upcomingModules.length > 0 && (
          <section aria-label="Próximas aulas" className="pt-2">
            <div className="flex items-center justify-between mb-3.5">
              <h2 className="text-sm sm:text-base font-extrabold uppercase tracking-wider text-slate-400 flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-violet-300" />
                Próximas aventuras
              </h2>
              <span className="text-xs font-bold text-slate-500">
                ¡Se pueden sumar nuevas materias en cualquier momento!
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-4">
              {upcomingModules.map((mod) => (
                <div
                  key={mod.id}
                  className={`rounded-2xl p-4 sm:p-5 bg-gradient-to-br ${mod.cardGradient} bg-slate-900/50 border ${mod.accentBorder} flex items-center gap-4 opacity-85`}
                >
                  <div className="w-14 h-14 rounded-2xl bg-slate-950/60 border border-white/10 flex items-center justify-center text-3xl shrink-0">
                    {mod.emoji}
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2 flex-wrap">
                      <h3 className="text-lg font-black text-slate-100">{mod.title}</h3>
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-slate-950/60 border border-slate-700 text-[11px] font-extrabold text-slate-300">
                        <Lock className="w-3 h-3" />
                        Próximamente
                      </span>
                    </div>
                    <p className="text-xs sm:text-sm text-slate-300/80 font-semibold mt-1 line-clamp-2">
                      {mod.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}
      </main>

      {/* Student Profile Modal */}
      {profileModalOpen && (
        <div
          className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setProfileModalOpen(false)}
        >
          <form
            onSubmit={handleSaveProfile}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md rounded-3xl bg-slate-900 border border-slate-700/80 shadow-2xl p-6"
          >
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-black text-white flex items-center gap-2">
                <span>{draftAvatar}</span>
                <span>Perfil de la Academia</span>
              </h2>
              <button
                type="button"
                onClick={() => setProfileModalOpen(false)}
                className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
                aria-label="Cerrar"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-4">
              <div>
                <label
                  htmlFor="academy-student-name"
                  className="block text-xs font-extrabold uppercase tracking-wider text-slate-400 mb-1.5"
                >
                  Nombre
                </label>
                <input
                  id="academy-student-name"
                  type="text"
                  value={draftName}
                  onChange={(e) => setDraftName(e.target.value)}
                  maxLength={24}
                  placeholder="Olivia"
                  className="w-full px-4 py-3 rounded-2xl bg-slate-950 border border-slate-700 text-white font-bold text-base focus:outline-none focus:border-sky-400"
                />
              </div>

              <div>
                <div className="text-xs font-extrabold uppercase tracking-wider text-slate-400 mb-2">
                  Elegí tu avatar
                </div>
                <div className="grid grid-cols-5 gap-2.5">
                  {AVATAR_OPTIONS.map((emoji) => (
                    <button
                      key={emoji}
                      type="button"
                      onClick={() => setDraftAvatar(emoji)}
                      className={`h-12 rounded-2xl text-2xl flex items-center justify-center border-2 transition-all ${
                        draftAvatar === emoji
                          ? 'bg-indigo-500/30 border-sky-400 scale-105 shadow-lg shadow-sky-500/20'
                          : 'bg-slate-950/70 border-slate-800 hover:border-slate-600'
                      }`}
                    >
                      {emoji}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-6 flex justify-end gap-2.5">
              <button
                type="button"
                onClick={() => setProfileModalOpen(false)}
                className="px-4 py-2.5 rounded-2xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-extrabold text-sm"
              >
                Cancelar
              </button>
              <button
                type="submit"
                className="px-5 py-2.5 rounded-2xl bg-gradient-to-r from-sky-500 to-indigo-500 hover:from-sky-400 hover:to-indigo-400 text-white font-black text-sm shadow-lg shadow-indigo-500/30"
              >
                Guardar
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
