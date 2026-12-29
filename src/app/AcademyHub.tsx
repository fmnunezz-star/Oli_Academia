import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Flame, Lock, Palette, Play, Sparkles, Star, X } from 'lucide-react';
import {
  loadAcademyCompanion,
  playCatPetFeedback,
  saveAcademyCompanionProfile,
  type AcademyCompanionSnapshot
} from '../core/academyCompanion';
import { AVATAR_OPTIONS } from '../core/academyProfile';
import type { AcademyModule, AcademyProfile, ModuleProgressStat } from '../core/types';
import { getDrawingStats, loadDrawingProfile } from '../modules/dibujo/storage';
import { CatMascot } from '../modules/piano/components/CatMascot';
import { RewardsHubModal } from '../modules/piano/components/RewardsHubModal';
import { pianoSynth } from '../modules/piano/audio/pianoSynth';
import { getTotalStars } from '../modules/piano/data/storage';
import type { UserProfile } from '../modules/piano/types/music';
import { ACADEMY_MODULES } from '../modules/registry';

interface AcademyHubProps {
  profile: AcademyProfile;
  onUpdateProfile: (patch: Partial<AcademyProfile>) => void;
  onSelectModule: (moduleId: string) => void;
}

type RewardsTab = 'cats' | 'wardrobe' | 'magic' | 'badges';

interface ProgressRingProps {
  ratio: number;
  starsEarned: number;
  strokeColor: string;
}

function StarProgressRing({ ratio, starsEarned, strokeColor }: ProgressRingProps) {
  const radius = 15;
  const circumference = 2 * Math.PI * radius;
  const clamped = Math.max(0, Math.min(1, ratio));
  const dashOffset = circumference * (1 - clamped);

  return (
    <div
      className="flex items-center gap-1.5 pl-1.5 pr-3 py-1 rounded-full bg-[#140b29]/75 backdrop-blur-md border border-white/20 text-white shadow-lg"
      aria-label={`${starsEarned} estrellas`}
    >
      <svg className="w-8 h-8 -rotate-90 shrink-0" viewBox="0 0 36 36" aria-hidden="true">
        <circle
          cx="18"
          cy="18"
          r={radius}
          fill="none"
          stroke="rgba(255,255,255,0.2)"
          strokeWidth="3.2"
        />
        <circle
          cx="18"
          cy="18"
          r={radius}
          fill="none"
          stroke={strokeColor}
          strokeWidth="3.2"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={dashOffset}
          className="transition-all duration-500"
        />
        <g transform="rotate(90 18 18)">
          <path
            d="M18 11.8l1.8 3.65 4.03.59-2.92 2.84.69 4.01L18 21l-3.6 1.89.69-4.01-2.92-2.84 4.03-.59z"
            fill="#fbbf24"
          />
        </g>
      </svg>
      <span className="font-display font-bold text-sm leading-none tracking-tight">
        {starsEarned}
      </span>
    </div>
  );
}

interface LevelSegmentsProps {
  levels: number[];
  fillClass: string;
}

function LevelSegmentsBar({ levels, fillClass }: LevelSegmentsProps) {
  const dense = levels.length > 12;
  return (
    <div
      className={`flex items-center ${dense ? 'gap-0.5' : 'gap-1.5'} mt-2`}
      aria-hidden="true"
    >
      {levels.map((ratio, idx) => {
        const clamped = Math.max(0, Math.min(1, ratio));
        return (
          <div
            key={idx}
            className="h-2.5 flex-1 rounded-full overflow-hidden border"
            style={{
              backgroundColor: 'var(--surface-muted)',
              borderColor: 'var(--surface-border)'
            }}
          >
            <div
              className={`h-full rounded-full bg-gradient-to-r ${fillClass} transition-all duration-500`}
              style={{
                width: `${clamped > 0 ? Math.max(24, Math.round(clamped * 100)) : 0}%`
              }}
            />
          </div>
        );
      })}
    </div>
  );
}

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

  const petToggleRef = useRef(0);
  const petTimerRef = useRef<number | null>(null);

  useEffect(() => {
    const syncCompanion = () => {
      setCompanion(loadAcademyCompanion());
    };
    window.addEventListener('focus', syncCompanion);
    return () => {
      window.removeEventListener('focus', syncCompanion);
      if (petTimerRef.current !== null) {
        window.clearTimeout(petTimerRef.current);
      }
    };
  }, []);

  useEffect(() => {
    if (!profileModalOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        setProfileModalOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [profileModalOpen]);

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
      streakDays: Math.max(companion.pianoProfile.streakDays, drawingProfile.streakDays)
    };
  }, [companion.pianoProfile]);

  const lastModule: AcademyModule | undefined = useMemo(
    () => activeModules.find((m) => m.id === profile.lastModuleId),
    [activeModules, profile.lastModuleId]
  );

  const { equippedCat, catId, accessories, coins, canAffordNewItem, enableFeedbackSounds } =
    companion;

  const openRewards = useCallback((tab: RewardsTab = 'cats') => {
    setCompanion(loadAcademyCompanion());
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

  return (
    <div
      className="min-h-screen flex flex-col bg-michi-pattern"
      style={{ color: 'var(--text-primary)' }}
    >
      {/* Top Sticky Navbar — Ultra Clean */}
      <header
        className="sticky top-0 z-30 backdrop-blur-xl border-b px-4 sm:px-8 py-2.5 shadow-sm"
        style={{
          backgroundColor: 'var(--surface-translucent)',
          borderColor: 'var(--surface-border)'
        }}
      >
        <div className="max-w-5xl mx-auto flex items-center justify-between gap-3">
          {/* Clickable Profile Logo */}
          <button
            type="button"
            onClick={openProfileModal}
            className="flex items-center gap-2.5 text-left group rounded-2xl p-1 -m-1 transition-transform hover:scale-[1.02]"
            title="Perfil"
            aria-label={`Perfil de ${profile.studentName}`}
          >
            <div className="relative w-11 h-11 rounded-2xl bg-gradient-to-br from-purple-400 via-fuchsia-400 to-pink-400 flex items-center justify-center shadow-tactile-lila border-2 border-white/70 overflow-visible shrink-0 group-hover:scale-105 transition-transform">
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
            <div className="flex items-center gap-1.5">
              <span className="font-display font-bold text-xl sm:text-2xl tracking-tight leading-none">
                Oli{' '}
                <span className="bg-gradient-to-r from-purple-400 via-fuchsia-400 to-pink-400 bg-clip-text text-transparent">
                  Academia
                </span>
              </span>
              <Sparkles className="w-4 h-4 text-amber-400 shrink-0" />
            </div>
          </button>

          {/* Compact Icon + Number Pills */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => openRewards('cats')}
              className="btn-tactile relative flex items-center gap-1.5 px-3 py-1.5 rounded-2xl bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-400 hover:to-pink-400 text-white border-purple-700 font-display font-bold text-sm shadow-tactile-lila"
              title="Refugio de Gatitos"
              aria-label={`${coins} pescaditos · Abrir Refugio`}
            >
              <span>🐟</span>
              <span>{coins}</span>
              {canAffordNewItem && (
                <span
                  className="absolute -top-1.5 -right-1.5 w-4 h-4 rounded-full bg-amber-300 border-2 border-white flex items-center justify-center text-[9px] shadow animate-pulse-soft"
                  aria-hidden="true"
                >
                  ✨
                </span>
              )}
            </button>

            <button
              type="button"
              onClick={() => openRewards('badges')}
              className="btn-tactile flex items-center gap-1.5 px-3 py-1.5 rounded-2xl border font-display font-bold text-sm"
              style={{
                backgroundColor: 'var(--pill-bg)',
                borderColor: 'var(--pill-border)',
                color: 'var(--pill-text)'
              }}
              title="Estrellas y medallas"
              aria-label={`${globalStats.stars} estrellas`}
            >
              <Star className="w-4 h-4 fill-amber-400 text-amber-500" />
              <span>{globalStats.stars}</span>
            </button>

            <div
              className="hidden sm:flex items-center gap-1 px-3 py-1.5 rounded-2xl border font-display font-bold text-sm"
              style={{
                backgroundColor: 'var(--surface-muted)',
                borderColor: 'var(--surface-border)',
                color: 'var(--text-primary)'
              }}
              title="Racha"
              aria-label={`${globalStats.streakDays} días`}
            >
              <Flame className="w-4 h-4 text-orange-400" />
              <span>{globalStats.streakDays}</span>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content — Visual-First Layout */}
      <main className="flex-1 max-w-5xl w-full mx-auto px-4 sm:px-8 py-5 sm:py-7 flex flex-col gap-6">
        {/* Illustrated Companion Room Banner */}
        <section
          aria-label="Tu gatita"
          className="relative overflow-hidden rounded-[2rem] border-2 shadow-tactile-card min-h-[144px] sm:min-h-[164px] flex flex-col sm:flex-row items-center justify-between gap-4 px-5 sm:px-7 py-4"
          style={{ borderColor: 'var(--surface-border)' }}
        >
          {/* Illustrated Sanctuary Room Backdrop */}
          <img
            src="./images/hub/refugio.webp"
            alt=""
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 w-full h-full object-cover object-center scale-[1.02]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#170c2e]/80 via-[#1b0f35]/38 to-[#170c2e]/68"
          />

          {/* Interactive Cat + Short Greeting */}
          <div className="relative z-10 flex items-center gap-4">
            <div className="relative shrink-0">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-1 rounded-full bg-purple-400/25 blur-xl"
              />
              <CatMascot
                catId={catId}
                accessories={accessories}
                mood={pettedRecently ? 'happy' : 'idle'}
                size="md"
                interactive
                onPet={handlePetCat}
                label={`Acariciar a ${equippedCat.name}`}
              />
            </div>

            <div className="text-left">
              <h1 className="font-display font-bold text-2xl sm:text-3xl tracking-tight text-white drop-shadow">
                {pettedRecently ? '¡Prrr~ 💖' : `¡Hola, ${profile.studentName}!`}
              </h1>
              <span className="mt-1 inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-white/15 backdrop-blur-md border border-white/25 text-white/95 text-xs font-display font-bold">
                <span>{equippedCat.emoji}</span>
                <span>{equippedCat.name}</span>
              </span>
            </div>
          </div>

          {/* Visual Quick Shortcuts: Refugio & Vestidor */}
          <div className="relative z-10 flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => openRewards('cats')}
              className="btn-tactile relative flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-gradient-to-r from-purple-500 via-fuchsia-500 to-pink-500 hover:from-purple-400 hover:to-pink-400 text-white border-purple-700 font-display font-bold text-sm shadow-tactile-lila"
            >
              <span className="text-base leading-none">🐾</span>
              <span>Refugio</span>
              {canAffordNewItem && (
                <span
                  className="w-2.5 h-2.5 rounded-full bg-amber-300 ring-2 ring-white animate-pulse-soft"
                  aria-hidden="true"
                />
              )}
            </button>

            <button
              type="button"
              onClick={() => openRewards('wardrobe')}
              className="btn-tactile flex items-center gap-2 px-3.5 py-2.5 rounded-2xl bg-white/15 hover:bg-white/25 backdrop-blur-md text-white border border-white/30 border-b-white/20 font-display font-bold text-sm"
            >
              <Palette className="w-4 h-4 text-pink-300" />
              <span>Vestidor</span>
            </button>
          </div>
        </section>

        {/* Active Classrooms — Big Art-First Poster Cards */}
        <section aria-label="Aulas" className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
          {activeModules.map((mod) => {
            const progress: ModuleProgressStat | null = mod.getProgress?.() ?? null;
            const isPiano = mod.id === 'piano';
            const isLastVisited = lastModule?.id === mod.id;
            const starRatio =
              progress && progress.starsTotal > 0 ? progress.starsEarned / progress.starsTotal : 0;

            const playBtnGradient = isPiano
              ? 'from-purple-500 via-violet-500 to-fuchsia-500 group-hover:from-purple-400 group-hover:to-fuchsia-400 border-purple-700 shadow-tactile-lila'
              : 'from-pink-500 via-rose-500 to-amber-500 group-hover:from-pink-400 group-hover:to-amber-400 border-rose-700 shadow-tactile-pink';
            const segmentFill = isPiano
              ? 'from-purple-400 via-fuchsia-400 to-pink-400'
              : 'from-pink-400 via-rose-400 to-amber-400';
            const ringColor = isPiano ? '#c084fc' : '#fb7185';

            return (
              <button
                key={mod.id}
                type="button"
                onClick={() => {
                  if (isPiano) pianoSynth.prefetchSamples();
                  onSelectModule(mod.id);
                }}
                onPointerEnter={() => {
                  void mod.load?.();
                  if (isPiano) pianoSynth.prefetchSamples();
                }}
                onFocus={() => {
                  void mod.load?.();
                  if (isPiano) pianoSynth.prefetchSamples();
                }}
                className={`group relative overflow-hidden text-left shadow-tactile-card rounded-[2rem] border-2 transition-all duration-300 hover:-translate-y-1.5 active:scale-[0.99] flex flex-col ${mod.accentBorder}`}
                style={{
                  backgroundColor: 'var(--surface)',
                  color: 'var(--text-primary)'
                }}
              >
                {/* Full-Bleed Illustrated Cover */}
                <div className="relative aspect-[16/10] w-full overflow-hidden">
                  {mod.coverImage ? (
                    <img
                      src={mod.coverImage}
                      alt={mod.title}
                      className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                    />
                  ) : (
                    <div
                      className={`w-full h-full bg-gradient-to-br ${mod.cardGradient} flex items-center justify-center text-6xl`}
                    >
                      {mod.emoji}
                    </div>
                  )}

                  {/* Subtle bottom blend into footer */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-black/45 to-transparent"
                  />

                  {/* Subtle last-played visual sparkle */}
                  {isLastVisited && (
                    <div
                      aria-hidden="true"
                      className="absolute top-3.5 left-3.5 w-9 h-9 rounded-full bg-[#140b29]/70 backdrop-blur-md border border-white/25 flex items-center justify-center shadow-lg"
                    >
                      <Sparkles className="w-4 h-4 text-amber-300" />
                    </div>
                  )}

                  {/* Graphical Star Progress Ring (only when earned > 0) */}
                  {progress && progress.starsEarned > 0 && (
                    <div className="absolute top-3.5 right-3.5">
                      <StarProgressRing
                        ratio={starRatio}
                        starsEarned={progress.starsEarned}
                        strokeColor={ringColor}
                      />
                    </div>
                  )}
                </div>

                {/* Clean Minimal Footer: Title + Graphical Level Bars + Play Button */}
                <div className="relative z-10 px-5 sm:px-6 py-4 flex items-center justify-between gap-4">
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2.5">
                      <span className="text-2xl sm:text-3xl leading-none" aria-hidden="true">
                        {mod.emoji}
                      </span>
                      <h2 className="font-display font-bold text-2xl sm:text-3xl tracking-tight truncate">
                        {mod.title}
                      </h2>
                    </div>

                    {progress && progress.levelProgress.length > 0 && (
                      <LevelSegmentsBar
                        levels={progress.levelProgress}
                        fillClass={segmentFill}
                      />
                    )}
                  </div>

                  <span
                    aria-hidden="true"
                    className={`btn-tactile w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-gradient-to-br ${playBtnGradient} text-white flex items-center justify-center shrink-0 transition-transform duration-200 group-hover:scale-110`}
                  >
                    <Play className="w-6 h-6 fill-white translate-x-0.5" />
                  </span>
                </div>
              </button>
            );
          })}
        </section>

        {/* Upcoming Visual Teaser Tiles — Art + Title + Lock Only */}
        {upcomingModules.length > 0 && (
          <section aria-label="Próximamente" className="space-y-3">
            <div className="flex items-center gap-1.5 px-1">
              <Sparkles className="w-4 h-4 text-purple-400" />
              <h2
                className="font-display font-bold text-xs uppercase tracking-widest"
                style={{ color: 'var(--text-muted)' }}
              >
                Próximamente
              </h2>
            </div>

            <div className="grid grid-cols-2 gap-4 sm:gap-5">
              {upcomingModules.map((mod) => (
                <div
                  key={mod.id}
                  className="relative overflow-hidden rounded-3xl border-2 h-28 sm:h-36 flex items-end shadow-tactile-card select-none"
                  style={{ borderColor: 'var(--surface-border)' }}
                >
                  {mod.coverImage ? (
                    <img
                      src={mod.coverImage}
                      alt={mod.title}
                      className="absolute inset-0 w-full h-full object-cover opacity-80 saturate-90"
                    />
                  ) : (
                    <div
                      className={`absolute inset-0 bg-gradient-to-br ${mod.cardGradient}`}
                    />
                  )}
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#120924]/85 via-[#120924]/30 to-transparent"
                  />

                  <span
                    aria-hidden="true"
                    className="absolute top-3 right-3 w-8 h-8 rounded-full bg-[#120924]/65 backdrop-blur-md border border-white/20 flex items-center justify-center text-white/90"
                  >
                    <Lock className="w-3.5 h-3.5" />
                  </span>

                  <div className="relative z-10 px-4 py-3 flex items-center gap-2 text-white">
                    <span className="text-xl leading-none" aria-hidden="true">
                      {mod.emoji}
                    </span>
                    <h3 className="font-display font-bold text-base sm:text-xl tracking-tight drop-shadow">
                      {mod.title}
                    </h3>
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
                <h2
                  id="academy-profile-modal-title"
                  className="font-display text-lg sm:text-xl font-bold leading-tight"
                >
                  Tu Perfil
                </h2>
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
                  Avatar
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
