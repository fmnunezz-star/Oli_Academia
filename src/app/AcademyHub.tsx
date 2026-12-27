import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { ArrowRight, Flame, Gift, Heart, Lock, Sparkles, Star, X } from 'lucide-react';
import {
  loadAcademyCompanion,
  pickHubGreeting,
  playCatPetFeedback,
  saveAcademyCompanionProfile,
  type AcademyCompanionSnapshot
} from '../core/academyCompanion';
import { AVATAR_OPTIONS, getGreetingForHour } from '../core/academyProfile';
import type { AcademyModule, AcademyProfile } from '../core/types';
import { getDrawingStats, loadDrawingProfile } from '../modules/dibujo/storage';
import { CatMascot } from '../modules/piano/components/CatMascot';
import { RewardsHubModal } from '../modules/piano/components/RewardsHubModal';
import { getTotalStars } from '../modules/piano/data/storage';
import type { UserProfile } from '../modules/piano/types/music';
import { ACADEMY_MODULES } from '../modules/registry';

interface AcademyHubProps {
  profile: AcademyProfile;
  onUpdateProfile: (patch: Partial<AcademyProfile>) => void;
  onSelectModule: (moduleId: string) => void;
}

type RewardsTab = 'cats' | 'wardrobe' | 'magic' | 'badges';

export function AcademyHub({ profile, onUpdateProfile, onSelectModule }: AcademyHubProps) {
  const [companion, setCompanion] = useState<AcademyCompanionSnapshot>(() =>
    loadAcademyCompanion()
  );
  const [rewardsOpen, setRewardsOpen] = useState(false);
  const [rewardsTab, setRewardsTab] = useState<RewardsTab>('cats');
  const [profileModalOpen, setProfileModalOpen] = useState(false);
  const [draftName, setDraftName] = useState(profile.studentName);
  const [draftAvatar, setDraftAvatar] = useState(profile.avatar);
  const [pettedRecently, setPettedRecently] = useState(false);
  const [greetingSeed, setGreetingSeed] = useState(0);

  const petToggleRef = useRef(0);
  const petTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (petTimerRef.current !== null) {
        window.clearTimeout(petTimerRef.current);
      }
    };
  }, []);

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
    const pianoStars = getTotalStars(companion.pianoProfile);
    const drawingProfile = loadDrawingProfile();
    const drawingStats = getDrawingStats(drawingProfile);
    return {
      stars: pianoStars.earned + drawingStats.totalStars,
      streakDays: Math.max(companion.pianoProfile.streakDays, drawingProfile.streakDays),
      drawingClasses: drawingStats.completedCount
    };
  }, [companion.pianoProfile]);

  const lastModule: AcademyModule | undefined = useMemo(
    () => activeModules.find((m) => m.id === profile.lastModuleId),
    [activeModules, profile.lastModuleId]
  );

  const greeting = getGreetingForHour();
  const { equippedCat, catId, accessories, coins, canAffordNewItem, enableFeedbackSounds } =
    companion;

  const openRewards = useCallback((tab: RewardsTab = 'cats') => {
    setRewardsTab(tab);
    setRewardsOpen(true);
  }, []);

  const handleUpdateCompanionProfile = useCallback((next: UserProfile) => {
    const updated = saveAcademyCompanionProfile(next);
    setCompanion(updated);
  }, []);

  const handlePetCat = useCallback(() => {
    const toggleIndex = petToggleRef.current;
    petToggleRef.current += 1;
    playCatPetFeedback(enableFeedbackSounds, toggleIndex);
    setGreetingSeed((s) => s + 1);
    setPettedRecently(true);
    if (petTimerRef.current !== null) {
      window.clearTimeout(petTimerRef.current);
    }
    petTimerRef.current = window.setTimeout(() => {
      setPettedRecently(false);
      petTimerRef.current = null;
    }, 1100);
  }, [enableFeedbackSounds]);

  const openProfileModal = () => {
    setDraftName(profile.studentName);
    setDraftAvatar(profile.avatar);
    setProfileModalOpen(true);
  };

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanName = draftName.trim() || 'Olivia';
    onUpdateProfile({
      studentName: cleanName,
      avatar: draftAvatar
    });
    if (companion.pianoProfile.settings.studentName !== cleanName) {
      handleUpdateCompanionProfile({
        ...companion.pianoProfile,
        settings: {
          ...companion.pianoProfile.settings,
          studentName: cleanName
        }
      });
    }
    setProfileModalOpen(false);
  };

  const heroSpeech = pettedRecently
    ? `¡Prrr~ 💖 ¡Gracias por las caricias, ${profile.studentName}!`
    : pickHubGreeting(equippedCat.name, profile.studentName, greetingSeed);

  return (
    <div
      className="min-h-screen flex flex-col bg-michi-pattern"
      style={{ color: 'var(--text-primary)' }}
    >
      {/* Top Sticky Navbar — Sueño Lila / Mundo Gatitos */}
      <header
        className="sticky top-0 z-30 backdrop-blur-xl border-b px-4 sm:px-8 py-3 shadow-sm"
        style={{
          backgroundColor: 'var(--surface-translucent)',
          borderColor: 'var(--surface-border)'
        }}
      >
        <div className="max-w-6xl mx-auto flex flex-wrap items-center justify-between gap-2.5">
          {/* Clickable Profile Logo Area */}
          <button
            type="button"
            onClick={openProfileModal}
            className="flex items-center gap-3 text-left group rounded-2xl p-1 -m-1 transition-transform hover:scale-[1.01]"
            title="Cambiar nombre o avatar"
          >
            <div className="relative w-12 h-12 rounded-2xl bg-gradient-to-br from-purple-400 via-fuchsia-400 to-pink-400 flex items-center justify-center shadow-tactile-lila border-2 border-white/70 overflow-visible shrink-0 group-hover:scale-105 transition-transform">
              <CatMascot
                catId={catId}
                accessories={accessories}
                mood={pettedRecently ? 'happy' : 'idle'}
                size="xs"
                label={`Compañera ${equippedCat.name}`}
              />
              <span
                aria-hidden="true"
                className="absolute -bottom-1 -right-1 w-5 h-5 rounded-full flex items-center justify-center text-[11px] border shadow-sm"
                style={{
                  backgroundColor: 'var(--surface)',
                  borderColor: 'var(--surface-border)'
                }}
              >
                {profile.avatar}
              </span>
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="font-display font-bold text-xl sm:text-2xl tracking-tight leading-none">
                  Oli{' '}
                  <span className="bg-gradient-to-r from-purple-500 via-fuchsia-400 to-pink-500 bg-clip-text text-transparent">
                    Academia
                  </span>
                </span>
                <Sparkles className="w-4 h-4 text-amber-400 shrink-0" />
              </div>
              <div
                className="text-xs font-bold mt-0.5"
                style={{ color: 'var(--text-secondary)' }}
              >
                {greeting},{' '}
                <span style={{ color: 'var(--text-primary)' }}>{profile.studentName}</span>! · 🐾 Con{' '}
                {equippedCat.name}
              </div>
            </div>
          </button>

          {/* Header Right Pills — Matching PianoModule */}
          <div className="flex flex-wrap items-center gap-2">
            {/* Pescaditos / Refugio CTA */}
            <button
              type="button"
              onClick={() => openRewards('cats')}
              className="btn-tactile relative flex items-center gap-1.5 px-3.5 py-2 rounded-2xl bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-400 hover:to-pink-400 text-white border-purple-700 font-display font-bold text-xs sm:text-sm shadow-tactile-lila"
              title="Abrir El Refugio de Gatitos"
            >
              <span>🐟 {coins}</span>
              <span className="hidden md:inline text-white/95">· Refugio</span>
              {canAffordNewItem && (
                <span
                  className="absolute -top-1.5 -right-1.5 w-4 h-4 rounded-full bg-amber-300 border-2 border-white flex items-center justify-center text-[9px] shadow animate-pulse-soft"
                  title="¡Te alcanza para un premio nuevo!"
                >
                  ✨
                </span>
              )}
            </button>

            {/* Total Stars Pill */}
            <button
              type="button"
              onClick={() => openRewards('badges')}
              className="btn-tactile flex items-center gap-1.5 px-3 py-2 rounded-2xl border font-display font-bold text-xs sm:text-sm"
              style={{
                backgroundColor: 'var(--pill-bg)',
                borderColor: 'var(--pill-border)',
                color: 'var(--pill-text)'
              }}
              title="Ver estrellas y medallas"
            >
              <Star className="w-4 h-4 fill-amber-400 text-amber-500" />
              <span>{globalStats.stars}</span>
              <span className="hidden md:inline opacity-80">estrellas</span>
            </button>

            {/* Daily Streak Pill */}
            <div
              className="hidden sm:flex items-center gap-1 px-3 py-2 rounded-2xl border font-display font-bold text-xs sm:text-sm"
              style={{
                backgroundColor: 'var(--surface-muted)',
                borderColor: 'var(--surface-border)',
                color: 'var(--text-primary)'
              }}
            >
              <Flame className="w-4 h-4 text-orange-400" />
              <span>
                {globalStats.streakDays} {globalStats.streakDays === 1 ? 'día' : 'días'}
              </span>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-8 py-6 sm:py-8 flex flex-col gap-7">
        {/* Hero Companion Card */}
        <section
          aria-label="Bienvenida de tu gatita"
          className="surface-card relative overflow-hidden rounded-3xl border-2 p-5 sm:p-6 flex flex-col sm:flex-row items-center gap-5"
          style={{
            backgroundColor: 'var(--surface)',
            borderColor: 'var(--surface-border)'
          }}
        >
          {/* Soft theme-safe decorative pastel glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-20 -right-16 w-64 h-64 rounded-full blur-3xl opacity-45"
            style={{
              background:
                'radial-gradient(circle, var(--accent-primary-soft) 0%, transparent 70%)'
            }}
          />

          {/* Interactive Cat Mascot + Name Pill */}
          <div className="relative z-10 shrink-0 flex flex-col items-center">
            <CatMascot
              catId={catId}
              accessories={accessories}
              mood={pettedRecently ? 'happy' : 'idle'}
              size="lg"
              interactive
              onPet={handlePetCat}
              label={`Acariciar a ${equippedCat.name}`}
            />
            <span
              className="mt-1 px-3 py-0.5 rounded-full text-xs font-display font-bold border"
              style={{
                backgroundColor: 'var(--pill-bg)',
                borderColor: 'var(--pill-border)',
                color: 'var(--pill-text)'
              }}
            >
              {equippedCat.emoji} {equippedCat.name}
            </span>
          </div>

          {/* Speech Bubble + Action Buttons */}
          <div className="relative z-10 flex-1 text-center sm:text-left min-w-0 space-y-4">
            <div
              className="rounded-2xl px-4 py-3.5 border"
              style={{
                backgroundColor: 'var(--surface-muted)',
                borderColor: 'var(--surface-border)'
              }}
            >
              <h1 className="font-display font-bold text-lg sm:text-2xl leading-snug">
                {heroSpeech}
              </h1>
              <p
                className="text-xs sm:text-sm font-semibold mt-1.5 leading-relaxed"
                style={{ color: 'var(--text-secondary)' }}
              >
                ¿Qué aula abrimos hoy? Cada clase de Piano o Dibujo suma ⭐ estrellas y 🐟
                pescaditos para el Refugio.
              </p>
              <p
                className="text-[11px] font-bold mt-1"
                style={{ color: 'var(--text-muted)' }}
              >
                Tocá a {equippedCat.name} para hacerle mimos o pasá por el Refugio para vestirla.
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2.5">
              {lastModule && (
                <button
                  type="button"
                  onClick={() => onSelectModule(lastModule.id)}
                  className="btn-tactile px-4 py-2.5 rounded-2xl bg-gradient-to-r from-purple-500 via-fuchsia-500 to-pink-500 hover:from-purple-400 hover:via-fuchsia-400 hover:to-pink-400 text-white border-purple-700 font-display font-bold text-xs sm:text-sm inline-flex items-center gap-2 shadow-tactile-lila"
                >
                  <span className="text-base leading-none">{lastModule.emoji}</span>
                  <span>Seguir con {lastModule.title}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              )}

              <button
                type="button"
                onClick={() => openRewards('cats')}
                className={`btn-tactile px-4 py-2.5 rounded-2xl font-display font-bold text-xs sm:text-sm inline-flex items-center gap-1.5 ${
                  lastModule
                    ? 'bg-gradient-to-r from-fuchsia-500 to-pink-500 hover:from-fuchsia-400 hover:to-pink-400 text-white border-pink-700 shadow-tactile-pink'
                    : 'bg-gradient-to-r from-purple-500 to-fuchsia-500 hover:from-purple-400 hover:to-fuchsia-400 text-white border-purple-700 shadow-tactile-lila'
                }`}
              >
                <Gift className="w-4 h-4" />
                <span>Refugio de Gatitos</span>
                {canAffordNewItem && (
                  <span className="ml-0.5 px-1.5 py-0.5 rounded-full bg-amber-300 text-purple-950 text-[10px] font-black">
                    ¡Nuevo!
                  </span>
                )}
              </button>

              <button
                type="button"
                onClick={() => openRewards('wardrobe')}
                className="btn-tactile px-3.5 py-2.5 rounded-2xl border font-display font-bold text-xs sm:text-sm inline-flex items-center gap-1.5"
                style={{
                  backgroundColor: 'var(--pill-bg)',
                  borderColor: 'var(--pill-border)',
                  color: 'var(--pill-text)'
                }}
              >
                <Heart className="w-3.5 h-3.5 text-pink-500" />
                <span>Vestidor y Temas</span>
              </button>
            </div>
          </div>
        </section>

        {/* Active Classrooms Grid */}
        <section aria-label="Aulas disponibles" className="space-y-3.5">
          <div className="flex items-center justify-between gap-2 px-1">
            <h2 className="font-display font-bold text-lg sm:text-xl flex items-center gap-2">
              <span>✨ Tus aulas listas</span>
            </h2>
            {globalStats.drawingClasses > 0 && (
              <span
                className="px-3 py-1 rounded-full border text-xs font-display font-bold"
                style={{
                  backgroundColor: 'var(--surface-muted)',
                  borderColor: 'var(--surface-border)',
                  color: 'var(--text-secondary)'
                }}
              >
                ✏️ {globalStats.drawingClasses}{' '}
                {globalStats.drawingClasses === 1 ? 'clase de dibujo' : 'clases de dibujo'}
              </span>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
            {activeModules.map((mod) => {
              const summary = mod.getSummary?.();
              const isPiano = mod.id === 'piano';
              const ctaGradient = isPiano
                ? 'from-purple-500 via-violet-500 to-fuchsia-500 hover:from-purple-400 hover:to-fuchsia-400 border-purple-700 shadow-tactile-lila'
                : 'from-pink-500 via-rose-500 to-amber-500 hover:from-pink-400 hover:to-amber-400 border-rose-700 shadow-tactile-pink';

              return (
                <button
                  key={mod.id}
                  type="button"
                  onClick={() => onSelectModule(mod.id)}
                  className={`group relative overflow-hidden text-left shadow-tactile-card rounded-3xl border-2 p-6 sm:p-7 transition-all duration-200 hover:-translate-y-1 active:scale-[0.99] flex flex-col justify-between min-h-[268px] ${mod.accentBorder}`}
                  style={{
                    backgroundColor: 'var(--surface)',
                    color: 'var(--text-primary)'
                  }}
                >
                  {/* Soft translucent pastel wash that works on both light and dark themes */}
                  <div
                    aria-hidden="true"
                    className={`pointer-events-none absolute inset-0 bg-gradient-to-br ${mod.cardGradient} opacity-80 group-hover:opacity-100 transition-opacity`}
                  />

                  <div className="relative z-10">
                    <div className="flex items-start justify-between gap-3">
                      <div
                        className="w-16 h-16 sm:w-20 sm:h-20 rounded-3xl border-2 flex items-center justify-center text-4xl sm:text-5xl shadow-sm group-hover:scale-110 transition-transform duration-200"
                        style={{
                          backgroundColor: 'var(--surface-muted)',
                          borderColor: 'var(--surface-border)'
                        }}
                      >
                        {mod.emoji}
                      </div>
                      <div className="flex flex-col items-end gap-2">
                        <span
                          className={`px-3 py-1 rounded-full text-xs font-display font-bold uppercase tracking-wider ${mod.badgeClass}`}
                        >
                          {mod.category}
                        </span>
                        {summary && (
                          <span
                            className="px-3 py-1 rounded-full border text-xs font-display font-bold"
                            style={{
                              backgroundColor: 'var(--pill-bg)',
                              borderColor: 'var(--pill-border)',
                              color: 'var(--pill-text)'
                            }}
                          >
                            {summary.value}
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="mt-5">
                      <div className="flex items-baseline gap-2.5 flex-wrap">
                        <h3 className="font-display font-bold text-2xl sm:text-3xl tracking-tight">
                          {mod.title}
                        </h3>
                        <span
                          className="text-sm font-bold"
                          style={{ color: 'var(--text-secondary)' }}
                        >
                          {mod.subtitle}
                        </span>
                      </div>
                      <p
                        className="mt-2 text-sm sm:text-base font-semibold leading-relaxed"
                        style={{ color: 'var(--text-secondary)' }}
                      >
                        {mod.description}
                      </p>
                    </div>

                    <div className="mt-4 flex flex-wrap gap-2">
                      {mod.highlights.map((chip) => (
                        <span
                          key={chip}
                          className="px-2.5 py-1 rounded-full border text-xs font-bold"
                          style={{
                            backgroundColor: 'var(--surface-muted)',
                            borderColor: 'var(--surface-border)',
                            color: 'var(--text-primary)'
                          }}
                        >
                          {chip}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div
                    className="relative z-10 mt-6 pt-4 border-t flex items-center justify-between gap-3"
                    style={{ borderColor: 'var(--surface-border)' }}
                  >
                    <span
                      className="text-xs font-bold flex items-center gap-1"
                      style={{ color: 'var(--text-muted)' }}
                    >
                      🐾 Suma ⭐ y 🐟
                    </span>
                    <span
                      className={`btn-tactile inline-flex items-center gap-2 px-4 sm:px-5 py-2.5 rounded-2xl bg-gradient-to-r ${ctaGradient} text-white font-display font-bold text-sm`}
                    >
                      <span>Entrar a {mod.title}</span>
                      <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </section>

        {/* Upcoming Subjects Section */}
        {upcomingModules.length > 0 && (
          <section aria-label="Próximas aulas" className="pt-1">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3.5 px-1">
              <h2
                className="font-display font-bold text-sm sm:text-base uppercase tracking-wider flex items-center gap-2"
                style={{ color: 'var(--text-secondary)' }}
              >
                <Sparkles className="w-4 h-4 text-purple-400" />
                Próximas aventuras
              </h2>
              <span className="text-xs font-bold" style={{ color: 'var(--text-muted)' }}>
                ¡Se pueden sumar nuevas materias en cualquier momento!
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {upcomingModules.map((mod) => (
                <div
                  key={mod.id}
                  className={`shadow-tactile-card relative overflow-hidden rounded-3xl p-4 sm:p-5 border-2 flex items-center gap-4 opacity-90 ${mod.accentBorder}`}
                  style={{
                    backgroundColor: 'var(--surface)',
                    color: 'var(--text-primary)'
                  }}
                >
                  <div
                    aria-hidden="true"
                    className={`pointer-events-none absolute inset-0 bg-gradient-to-br ${mod.cardGradient} opacity-60`}
                  />
                  <div
                    className="relative z-10 w-14 h-14 rounded-2xl border flex items-center justify-center text-3xl shrink-0"
                    style={{
                      backgroundColor: 'var(--surface-muted)',
                      borderColor: 'var(--surface-border)'
                    }}
                  >
                    {mod.emoji}
                  </div>
                  <div className="relative z-10 min-w-0 flex-1">
                    <div className="flex items-center gap-2 flex-wrap">
                      <h3 className="font-display font-bold text-lg">{mod.title}</h3>
                      <span
                        className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full border text-[11px] font-display font-bold"
                        style={{
                          backgroundColor: 'var(--pill-bg)',
                          borderColor: 'var(--pill-border)',
                          color: 'var(--pill-text)'
                        }}
                      >
                        <Lock className="w-3 h-3" />
                        Próximamente
                      </span>
                    </div>
                    <p
                      className="text-xs sm:text-sm font-semibold mt-1 line-clamp-2"
                      style={{ color: 'var(--text-secondary)' }}
                    >
                      {mod.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}
      </main>

      {/* Student Profile Modal — Theme-Aware Kitten Style */}
      {profileModalOpen && (
        <div
          className="fixed inset-0 z-50 bg-[#120b26]/70 backdrop-blur-md flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="academy-profile-modal-title"
          onClick={() => setProfileModalOpen(false)}
        >
          <form
            onSubmit={handleSaveProfile}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md surface-card border-2 rounded-[2rem] overflow-hidden shadow-2xl animate-pop-bounce"
            style={{
              backgroundColor: 'var(--surface)',
              borderColor: 'var(--surface-border)',
              color: 'var(--text-primary)'
            }}
          >
            {/* Pastel Header Band */}
            <div
              className="flex items-center justify-between px-5 sm:px-6 py-4 border-b"
              style={{
                background:
                  'linear-gradient(135deg, var(--accent-primary-soft) 0%, var(--accent-secondary-soft) 100%)',
                borderColor: 'var(--surface-border)'
              }}
            >
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-purple-400 via-fuchsia-400 to-pink-400 flex items-center justify-center text-2xl shadow-tactile-lila border-2 border-white/70 shrink-0">
                  {draftAvatar}
                </div>
                <div>
                  <h2
                    id="academy-profile-modal-title"
                    className="font-display text-lg sm:text-xl font-bold leading-tight"
                  >
                    Perfil de la Academia
                  </h2>
                  <p className="text-xs font-bold" style={{ color: 'var(--text-secondary)' }}>
                    Personalizá tu nombre y tu emoji
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setProfileModalOpen(false)}
                className="btn-tactile p-2 rounded-2xl border transition-colors"
                style={{
                  backgroundColor: 'var(--surface)',
                  borderColor: 'var(--surface-border)',
                  color: 'var(--text-primary)'
                }}
                aria-label="Cerrar"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-5 sm:p-6 space-y-5">
              <div>
                <label
                  htmlFor="academy-student-name"
                  className="block text-xs font-display font-bold uppercase tracking-wider mb-1.5"
                  style={{ color: 'var(--text-secondary)' }}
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
                  className="w-full px-4 py-3 rounded-2xl border-2 font-bold text-base focus:outline-none focus:ring-2 focus:ring-purple-400"
                  style={{
                    backgroundColor: 'var(--input-bg)',
                    borderColor: 'var(--input-border)',
                    color: 'var(--text-primary)'
                  }}
                />
              </div>

              <div>
                <div
                  className="text-xs font-display font-bold uppercase tracking-wider mb-2"
                  style={{ color: 'var(--text-secondary)' }}
                >
                  Elegí tu avatar
                </div>
                <div className="grid grid-cols-5 gap-2.5">
                  {AVATAR_OPTIONS.map((emoji) => {
                    const selected = draftAvatar === emoji;
                    return (
                      <button
                        key={emoji}
                        type="button"
                        onClick={() => setDraftAvatar(emoji)}
                        className={`h-12 rounded-2xl text-2xl flex items-center justify-center border-2 transition-all ${
                          selected ? 'scale-105 shadow-tactile-lila' : 'hover:scale-105'
                        }`}
                        style={{
                          backgroundColor: selected
                            ? 'var(--pill-bg)'
                            : 'var(--surface-muted)',
                          borderColor: selected
                            ? 'var(--accent-primary)'
                            : 'var(--surface-border)'
                        }}
                      >
                        {emoji}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="pt-2 flex justify-end gap-2.5">
                <button
                  type="button"
                  onClick={() => setProfileModalOpen(false)}
                  className="btn-tactile px-4 py-2.5 rounded-2xl border font-display font-bold text-sm"
                  style={{
                    backgroundColor: 'var(--surface-muted)',
                    borderColor: 'var(--surface-border)',
                    color: 'var(--text-primary)'
                  }}
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="btn-tactile px-5 py-2.5 rounded-2xl bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-400 hover:to-pink-400 text-white border-purple-700 font-display font-bold text-sm shadow-tactile-lila"
                >
                  Guardar
                </button>
              </div>
            </div>
          </form>
        </div>
      )}

      {/* Shared Rewards Hub Modal ("El Refugio de Gatitos de Oli") */}
      {rewardsOpen && (
        <RewardsHubModal
          profile={companion.pianoProfile}
          onUpdateProfile={handleUpdateCompanionProfile}
          onClose={() => setRewardsOpen(false)}
          initialTab={rewardsTab}
        />
      )}
    </div>
  );
}
