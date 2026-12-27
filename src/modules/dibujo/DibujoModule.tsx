import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  Award,
  Camera,
  CheckCircle2,
  ChevronDown,
  Clock,
  Download,
  Flame,
  FolderHeart,
  Gift,
  Play,
  Sparkles,
  Star,
  Trash2,
  X
} from 'lucide-react';
import {
  type AcademyCompanionSnapshot,
  type DrawingPescaditoReward,
  grantDrawingPescaditos,
  loadAcademyCompanion,
  pickDrawingGreeting,
  playCatPetFeedback,
  saveAcademyCompanionProfile
} from '../../core/academyCompanion';
import type { ModuleProps } from '../../core/types';
import { CatMascot } from '../piano/components/CatMascot';
import { RewardsHubModal } from '../piano/components/RewardsHubModal';
import type { UserProfile } from '../piano/types/music';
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
  { id: 'cabezas', label: 'Cabezas', emoji: '✏️' },
  { id: 'expresiones', label: 'Expresiones', emoji: '✨' },
  { id: 'maniqui', label: 'Maniquí', emoji: '🧍‍♀️' },
  { id: 'pelos-cortos', label: 'Pelos Cortos', emoji: '💇‍♀️' },
  { id: 'manos', label: 'Manos y Pies', emoji: '🖐️' },
  { id: 'pelos-largos', label: 'Pelos Largos', emoji: '🎀' },
  { id: 'angulos-cuerpo', label: 'Ángulos', emoji: '🔄' },
  { id: 'poses-base', label: 'Poses Base', emoji: '💃' },
  { id: 'poses-accion', label: 'Poses Acción', emoji: '⚡' },
  { id: 'personaje', label: 'Personaje', emoji: '👑' }
];

const HOW_IT_WORKS_STEPS = [
  {
    emoji: '📄',
    title: '1. Agarrá tu hoja y lápiz',
    detail: 'Cuerpos, manos y pelos anime en papel'
  },
  {
    emoji: '✨',
    title: '2. Seguí cada trazo rosa',
    detail: 'Guías de maniquí y proporción paso a paso'
  },
  {
    emoji: '🐟',
    title: '3. Sumá estrellas y pescaditos',
    detail: 'Para tu Refugio de Gatitos'
  }
];

export function DibujoModule({ onBackToAcademy, studentName = 'Olivia' }: Partial<ModuleProps> = {}) {
  const [profile, setProfile] = useState<DrawingProfile>(() => loadDrawingProfile());
  const profileRef = useRef<DrawingProfile>(profile);
  profileRef.current = profile;

  const [companion, setCompanion] = useState<AcademyCompanionSnapshot>(() => loadAcademyCompanion());
  const [activeLesson, setActiveLesson] = useState<DrawingLesson | null>(null);
  const [categoryFilter, setCategoryFilter] = useState<CategoryFilter>('todos');
  const [expandedLevelIds, setExpandedLevelIds] = useState<Record<string, boolean>>({});
  const [filteredCollapsedIds, setFilteredCollapsedIds] = useState<Record<string, boolean>>({});
  const [portfolioOpen, setPortfolioOpen] = useState(false);
  const [badgesOpen, setBadgesOpen] = useState(false);
  const [rewardsOpen, setRewardsOpen] = useState(false);
  const [rewardsTab, setRewardsTab] = useState<'cats' | 'wardrobe' | 'magic' | 'badges'>('cats');
  const [pettedRecently, setPettedRecently] = useState(false);
  const [petCount, setPetCount] = useState(0);
  const [greetingSeed] = useState(() => Math.floor(Math.random() * 100));
  const [uploadBusy, setUploadBusy] = useState(false);
  const freePhotoInputRef = useRef<HTMLInputElement | null>(null);
  const petTimeoutRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (petTimeoutRef.current !== null) {
        window.clearTimeout(petTimeoutRef.current);
      }
    };
  }, []);

  const stats = useMemo(() => getDrawingStats(profile), [profile]);
  const nextLesson = useMemo(() => getNextDrawingLesson(profile), [profile]);
  const { equippedCat } = companion;

  const visibleLevels = useMemo(() => {
    if (categoryFilter === 'todos') return DRAWING_LEVELS;
    return DRAWING_LEVELS.filter((level) => level.category === categoryFilter);
  }, [categoryFilter]);

  const isSingleFilter = categoryFilter !== 'todos';

  const isLevelExpanded = useCallback(
    (levelId: string) =>
      isSingleFilter ? !filteredCollapsedIds[levelId] : Boolean(expandedLevelIds[levelId]),
    [isSingleFilter, filteredCollapsedIds, expandedLevelIds]
  );

  const toggleLevel = useCallback(
    (levelId: string) => {
      if (isSingleFilter) {
        setFilteredCollapsedIds((prev) => ({ ...prev, [levelId]: !prev[levelId] }));
      } else {
        setExpandedLevelIds((prev) => ({ ...prev, [levelId]: !prev[levelId] }));
      }
    },
    [isSingleFilter]
  );

  const handleSelectCategory = useCallback((nextCategory: CategoryFilter) => {
    setCategoryFilter(nextCategory);
    if (nextCategory !== 'todos') {
      setFilteredCollapsedIds({});
    }
  }, []);

  const allVisibleExpanded = useMemo(
    () => visibleLevels.length > 0 && visibleLevels.every((level) => isLevelExpanded(level.id)),
    [visibleLevels, isLevelExpanded]
  );

  const handleToggleAllLevels = useCallback(() => {
    if (isSingleFilter) {
      if (allVisibleExpanded) {
        const next: Record<string, boolean> = {};
        for (const level of visibleLevels) next[level.id] = true;
        setFilteredCollapsedIds(next);
      } else {
        setFilteredCollapsedIds({});
      }
      return;
    }

    if (allVisibleExpanded) {
      setExpandedLevelIds({});
    } else {
      const next: Record<string, boolean> = {};
      for (const level of DRAWING_LEVELS) next[level.id] = true;
      setExpandedLevelIds(next);
    }
  }, [isSingleFilter, allVisibleExpanded, visibleLevels]);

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

  const openRewards = useCallback((tab: 'cats' | 'wardrobe' | 'magic' | 'badges' = 'cats') => {
    setCompanion(loadAcademyCompanion());
    setRewardsTab(tab);
    setRewardsOpen(true);
  }, []);

  const handleUpdateCompanionProfile = useCallback((next: UserProfile) => {
    setCompanion(saveAcademyCompanionProfile(next));
  }, []);

  const handlePetCat = useCallback(() => {
    const nextCount = petCount + 1;
    setPetCount(nextCount);
    playCatPetFeedback(companion.enableFeedbackSounds, nextCount);
    setPettedRecently(true);
    if (petTimeoutRef.current !== null) {
      window.clearTimeout(petTimeoutRef.current);
    }
    petTimeoutRef.current = window.setTimeout(() => {
      setPettedRecently(false);
    }, 2200);
  }, [petCount, companion.enableFeedbackSounds]);

  const handleToggleMirror = useCallback((mirror: boolean) => {
    setProfile((prev) => {
      const next = { ...prev, leftHandedMirror: mirror };
      profileRef.current = next;
      saveDrawingProfile(next);
      return next;
    });
  }, []);

  const handleCompleteLesson = useCallback(
    (stars: number, photoDataUrl?: string): DrawingPescaditoReward | undefined => {
      if (!activeLesson) return undefined;
      const current = profileRef.current;
      const isFirst = !current.progress[activeLesson.id];

      let updated = recordDrawingLessonComplete(current, activeLesson.id, stars);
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

      profileRef.current = updated;
      setProfile(updated);

      const reward = grantDrawingPescaditos(stars, isFirst);
      setCompanion(loadAcademyCompanion());
      return reward;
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
        profileRef.current = res.nextProfile;
        return res.nextProfile;
      });
    } finally {
      setUploadBusy(false);
      e.target.value = '';
    }
  };

  const handleDeletePhoto = (photoId: string) => {
    setProfile((prev) => {
      const next = removePaperPhoto(prev, photoId);
      profileRef.current = next;
      return next;
    });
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
        catId={companion.catId}
        catName={equippedCat.name}
        catEmoji={equippedCat.emoji}
        accessories={companion.accessories}
        enableFeedbackSounds={companion.enableFeedbackSounds}
        onOpenRewards={() => {
          setActiveLesson(null);
          openRewards('cats');
        }}
      />
    );
  }

  // Main Oli Dibuja Atelier Dashboard (Theme-aware across all 5 kitten themes!)
  return (
    <div
      className="min-h-screen flex flex-col bg-michi-pattern"
      style={{ color: 'var(--text-primary)' }}
    >
      {/* Top Navbar */}
      <header
        className="sticky top-0 z-30 backdrop-blur-xl border-b px-4 sm:px-8 py-3 shadow-sm"
        style={{
          backgroundColor: 'var(--surface-translucent)',
          borderColor: 'var(--surface-border)'
        }}
      >
        <div className="max-w-6xl mx-auto flex flex-wrap items-center justify-between gap-2.5">
          {/* Back to Academia + Logo with mini CatMascot */}
          <div className="flex items-center gap-2.5 sm:gap-3">
            {onBackToAcademy && (
              <button
                type="button"
                onClick={onBackToAcademy}
                className="btn-tactile flex items-center gap-1.5 px-3 py-2 rounded-2xl border font-display font-bold text-xs sm:text-sm"
                style={{
                  backgroundColor: 'var(--surface)',
                  borderColor: 'var(--surface-border)',
                  color: 'var(--text-primary)'
                }}
                title="Volver a Oli Academia"
              >
                <ArrowLeft className="w-4 h-4" />
                <span className="hidden sm:inline">Academia</span>
              </button>
            )}
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-purple-400 via-fuchsia-400 to-pink-400 flex items-center justify-center shadow-tactile-lila border-2 border-white/40 overflow-visible shrink-0">
              <CatMascot
                catId={companion.catId}
                accessories={companion.accessories}
                mood={pettedRecently ? 'happy' : 'idle'}
                size="xs"
                label={`Logo ${equippedCat.name}`}
              />
            </div>
            <div>
              <div className="font-display font-bold text-xl sm:text-2xl tracking-tight leading-none">
                Oli{' '}
                <span className="bg-gradient-to-r from-purple-400 via-fuchsia-400 to-pink-400 bg-clip-text text-transparent">
                  Dibuja
                </span>
              </div>
              <div
                className="text-xs font-bold mt-0.5"
                style={{ color: 'var(--text-secondary)' }}
              >
                🐾 Atelier anime en papel con {equippedCat.name}
              </div>
            </div>
          </div>

          {/* Pescaditos / Refugio, Medallas, Racha & Mi Carpeta */}
          <div className="flex flex-wrap items-center gap-2">
            {/* Pescaditos / Refugio CTA */}
            <button
              type="button"
              onClick={() => openRewards('cats')}
              className="btn-tactile relative flex items-center gap-1.5 px-3.5 py-2 rounded-2xl bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-400 hover:to-pink-400 text-white border-purple-700 font-display font-bold text-xs sm:text-sm shadow-tactile-lila"
              title="Abrir El Refugio de Gatitos"
            >
              <span>🐟 {companion.coins}</span>
              <span className="hidden md:inline text-white/95">· Refugio</span>
              {companion.canAffordNewItem && (
                <span
                  className="absolute -top-1.5 -right-1.5 w-4 h-4 rounded-full bg-amber-300 border-2 border-purple-950/60 flex items-center justify-center text-[9px] text-purple-950 shadow animate-pulse-soft"
                  title="¡Te alcanza para un premio nuevo!"
                >
                  ✨
                </span>
              )}
            </button>

            {/* Estrellas & Medallas */}
            <button
              type="button"
              onClick={() => setBadgesOpen(true)}
              className="btn-tactile flex items-center gap-1.5 px-3 py-2 rounded-2xl border font-display font-bold text-xs sm:text-sm"
              style={{
                backgroundColor: 'var(--pill-bg)',
                borderColor: 'var(--pill-border)',
                color: 'var(--pill-text)'
              }}
              title="Ver medallas y progreso"
            >
              <Award className="w-4 h-4 text-amber-400" />
              <span>⭐ {stats.totalStars}</span>
              <span className="hidden lg:inline opacity-85">
                · {stats.completedCount}/{ALL_DRAWING_LESSONS.length}
              </span>
            </button>

            {/* Racha diaria */}
            <div
              className="hidden sm:flex items-center gap-1 px-3 py-2 rounded-2xl border font-display font-bold text-xs sm:text-sm"
              style={{
                backgroundColor: 'var(--surface-muted)',
                borderColor: 'var(--surface-border)',
                color: 'var(--text-primary)'
              }}
              title="Racha de días dibujando"
            >
              <Flame className="w-4 h-4 text-orange-400" />
              <span>
                {profile.streakDays} {profile.streakDays === 1 ? 'día' : 'días'}
              </span>
            </div>

            {/* Mi Carpeta */}
            <button
              type="button"
              onClick={() => setPortfolioOpen(true)}
              className="btn-tactile flex items-center gap-1.5 px-3.5 py-2 rounded-2xl border font-display font-bold text-xs sm:text-sm"
              style={{
                backgroundColor: 'var(--surface)',
                borderColor: 'var(--surface-border)',
                color: 'var(--text-primary)'
              }}
              title="Ver fotos de tus dibujos en papel"
            >
              <FolderHeart className="w-4 h-4 text-pink-400" />
              <span className="hidden sm:inline">Mi Carpeta</span>
              <span
                className="px-1.5 py-0.5 rounded-lg text-[11px] font-black"
                style={{
                  backgroundColor: 'var(--pill-bg)',
                  color: 'var(--pill-text)'
                }}
              >
                {stats.photosCount}
              </span>
            </button>
          </div>
        </div>
      </header>

      <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-8 py-5 sm:py-6 space-y-6 pb-12">
        {/* TOP HERO: Interactive Cat Companion + "Cómo dibujar acá" | "Tu próxima clase" */}
        <section className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          {/* Left (2 cols): Kitten Companion + 3-Step Visual Guide */}
          <div
            className="lg:col-span-2 surface-card relative overflow-hidden rounded-3xl border-2 p-5 flex flex-col justify-between gap-4"
            style={{
              backgroundColor: 'var(--surface)',
              borderColor: 'var(--surface-border)'
            }}
          >
            <div className="flex flex-col sm:flex-row items-center gap-4">
              <div className="relative shrink-0 flex flex-col items-center">
                <CatMascot
                  catId={companion.catId}
                  accessories={companion.accessories}
                  mood={pettedRecently ? 'happy' : 'idle'}
                  size="lg"
                  interactive
                  onPet={handlePetCat}
                  label={`Acariciar a ${equippedCat.name}`}
                />
                <span
                  className="mt-1 px-2.5 py-0.5 rounded-full text-[11px] font-display font-bold border"
                  style={{
                    backgroundColor: 'var(--pill-bg)',
                    borderColor: 'var(--pill-border)',
                    color: 'var(--pill-text)'
                  }}
                >
                  {equippedCat.emoji} {equippedCat.name}
                </span>
              </div>

              <div className="flex-1 text-center sm:text-left min-w-0 space-y-2.5 w-full">
                {/* Speech Bubble */}
                <div
                  className="relative rounded-2xl px-4 py-3 border"
                  style={{
                    backgroundColor: 'var(--surface-muted)',
                    borderColor: 'var(--surface-border)'
                  }}
                >
                  <p className="font-display font-semibold text-base sm:text-lg leading-snug">
                    {pettedRecently
                      ? `¡Prrr~ 💖 ¡Gracias por las caricias, ${studentName}! Agarrá tu lápiz que hoy dibujamos poses, manos y pelos anime.`
                      : pickDrawingGreeting(equippedCat.name, studentName, greetingSeed)}
                  </p>
                  <p
                    className="text-xs font-semibold mt-1"
                    style={{ color: 'var(--text-secondary)' }}
                  >
                    Tocá a {equippedCat.name} para hacerle mimos · Cada clase terminada suma 🐟 para tu Refugio.
                  </p>
                </div>

                {/* Quick Companion Shortcuts */}
                <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2">
                  <button
                    type="button"
                    onClick={() => openRewards('cats')}
                    className="btn-tactile px-3.5 py-1.5 rounded-2xl bg-gradient-to-r from-purple-500 to-fuchsia-500 hover:from-purple-400 hover:to-fuchsia-400 text-white border-purple-700 font-display font-bold text-xs flex items-center gap-1.5 shadow-tactile-lila"
                  >
                    <Gift className="w-3.5 h-3.5" />
                    Refugio de Gatitos
                    {companion.canAffordNewItem && (
                      <span className="ml-0.5 px-1.5 py-0.5 rounded-full bg-amber-300 text-purple-950 text-[10px] font-black">
                        ¡Nuevo!
                      </span>
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={() => openRewards('wardrobe')}
                    className="btn-tactile px-3.5 py-1.5 rounded-2xl border font-display font-bold text-xs flex items-center gap-1.5"
                    style={{
                      backgroundColor: 'var(--pill-bg)',
                      borderColor: 'var(--pill-border)',
                      color: 'var(--pill-text)'
                    }}
                  >
                    <Sparkles className="w-3.5 h-3.5" />
                    Vestidor y Temas
                  </button>
                </div>
              </div>
            </div>

            {/* 3-Step Crystal-Clear Visual Ribbon ("Cómo dibujar acá") */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 pt-1">
              {HOW_IT_WORKS_STEPS.map((step) => (
                <div
                  key={step.title}
                  className="rounded-2xl border px-3 py-2.5 flex items-center gap-2.5"
                  style={{
                    backgroundColor: 'var(--surface-muted)',
                    borderColor: 'var(--surface-border)'
                  }}
                >
                  <span
                    className="w-9 h-9 rounded-xl border flex items-center justify-center text-lg shrink-0"
                    style={{
                      backgroundColor: 'var(--surface)',
                      borderColor: 'var(--surface-border)'
                    }}
                  >
                    {step.emoji}
                  </span>
                  <div className="min-w-0">
                    <div className="font-display font-bold text-xs leading-tight">
                      {step.title}
                    </div>
                    <div
                      className="text-[11px] font-semibold mt-0.5 leading-snug"
                      style={{ color: 'var(--text-secondary)' }}
                    >
                      {step.detail}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right (1 col): "Tu próxima clase" Card */}
          <div
            className="lg:col-span-1 surface-card rounded-3xl border-2 p-5 flex flex-col justify-between gap-3.5"
            style={{
              backgroundColor: 'var(--surface)',
              borderColor: 'var(--surface-border)'
            }}
          >
            <div className="flex items-center justify-between gap-2 flex-wrap">
              <span
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-display font-bold border"
                style={{
                  backgroundColor: 'var(--pill-bg)',
                  borderColor: 'var(--pill-border)',
                  color: 'var(--pill-text)'
                }}
              >
                <Sparkles className="w-3 h-3" />
                Tu próxima clase
              </span>
              <span
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-bold border"
                style={{
                  backgroundColor: 'var(--surface-muted)',
                  borderColor: 'var(--surface-border)',
                  color: 'var(--text-secondary)'
                }}
              >
                <Clock className="w-3 h-3" />
                {nextLesson.steps.length} pasos · ~{nextLesson.durationMinutes} min
              </span>
            </div>

            <button
              type="button"
              onClick={() => setActiveLesson(nextLesson)}
              className="group relative h-52 w-full rounded-2xl overflow-hidden bg-[#fffdf8] p-2 border-2 shadow-sm hover:scale-[1.015] transition-transform"
              style={{ borderColor: 'var(--surface-border)' }}
              title={`Abrir ${nextLesson.title}`}
            >
              <DrawingStageSvg
                lesson={nextLesson}
                currentStep={nextLesson.steps.length - 1}
                preview
                className="group-hover:scale-[1.03] transition-transform duration-200"
              />
              <span className="absolute bottom-2 right-2 px-2.5 py-1 rounded-full bg-[#231642]/85 text-[#faf5ff] border border-purple-300/30 text-[11px] font-display font-bold shadow-sm">
                Clase {nextLesson.order}
              </span>
            </button>

            <div>
              <h1 className="font-display font-bold text-lg sm:text-xl leading-tight">
                {nextLesson.emoji} {nextLesson.title}
              </h1>
              <p
                className="text-xs font-semibold mt-1 leading-relaxed line-clamp-2"
                style={{ color: 'var(--text-secondary)' }}
              >
                {nextLesson.subtitle}
              </p>
            </div>

            <button
              type="button"
              onClick={() => setActiveLesson(nextLesson)}
              className="btn-tactile w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-2xl bg-gradient-to-r from-purple-500 via-fuchsia-500 to-pink-500 hover:from-purple-400 hover:via-fuchsia-400 hover:to-pink-400 text-white border-purple-700 font-display font-bold text-sm sm:text-base shadow-tactile-lila"
            >
              <Play className="w-4 h-4 fill-white" />
              <span>Empezar clase</span>
            </button>
          </div>
        </section>

        {/* Category Filter Pills + Expand/Collapse All */}
        <section
          className="flex flex-wrap items-center justify-between gap-2.5"
          aria-label="Filtrar niveles"
        >
          <div className="flex items-center gap-2 overflow-x-auto pb-1.5 flex-1 min-w-0">
            {FILTER_OPTIONS.map((opt) => {
              const active = categoryFilter === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => handleSelectCategory(opt.id)}
                  className={`btn-tactile px-4 py-2 rounded-2xl font-display font-bold text-xs sm:text-sm whitespace-nowrap border flex items-center gap-1.5 ${
                    active
                      ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white border-purple-700 shadow-tactile-lila'
                      : ''
                  }`}
                  style={
                    active
                      ? undefined
                      : {
                          backgroundColor: 'var(--surface)',
                          borderColor: 'var(--surface-border)',
                          color: 'var(--text-primary)'
                        }
                  }
                >
                  <span>{opt.emoji}</span>
                  <span>{opt.label}</span>
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={handleToggleAllLevels}
            className="btn-tactile shrink-0 px-3.5 py-2 rounded-2xl border font-display font-bold text-xs sm:text-sm inline-flex items-center gap-1.5"
            style={{
              backgroundColor: 'var(--surface-muted)',
              borderColor: 'var(--surface-border)',
              color: 'var(--text-primary)'
            }}
          >
            <ChevronDown
              className={`w-4 h-4 transition-transform duration-200 ${
                allVisibleExpanded ? 'rotate-180' : ''
              }`}
            />
            <span>{allVisibleExpanded ? 'Cerrar todos' : 'Abrir todos'}</span>
          </button>
        </section>

        {/* 10 Progressive Anime Drawing Levels (Collapsible Accordions) */}
        <div className="space-y-3.5">
          {visibleLevels.map((level) => {
            const completedInLevel = level.lessons.filter((l) =>
              Boolean(profile.progress[l.id])
            ).length;
            const levelDone = completedInLevel === level.lessons.length;
            const progressPct = Math.round((completedInLevel / level.lessons.length) * 100);
            const isExpanded = isLevelExpanded(level.id);

            return (
              <section
                key={level.id}
                className="surface-card rounded-3xl border-2 overflow-hidden transition-all"
                style={{
                  backgroundColor: 'var(--surface)',
                  borderColor: 'var(--surface-border)'
                }}
              >
                {/* Clickable Full-Width Accordion Level Header */}
                <button
                  type="button"
                  aria-expanded={isExpanded}
                  onClick={() => toggleLevel(level.id)}
                  className={`w-full text-left bg-gradient-to-r ${level.gradient} px-4 sm:px-6 py-4 sm:py-5 flex flex-col md:flex-row md:items-center justify-between gap-3.5 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-400 ${
                    isExpanded ? 'border-b' : ''
                  }`}
                  style={isExpanded ? { borderColor: 'var(--surface-border)' } : undefined}
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <div
                      className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl border-2 flex items-center justify-center text-2xl sm:text-3xl shrink-0 shadow-sm"
                      style={{
                        backgroundColor: 'var(--surface)',
                        borderColor: 'var(--surface-border)'
                      }}
                    >
                      {level.emoji}
                    </div>
                    <div className="min-w-0">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span
                          className="px-2.5 py-0.5 rounded-full border text-[11px] font-display font-bold uppercase tracking-wider"
                          style={{
                            backgroundColor: 'var(--pill-bg)',
                            borderColor: 'var(--pill-border)',
                            color: 'var(--pill-text)'
                          }}
                        >
                          Nivel {level.number}
                        </span>
                        {levelDone && (
                          <span
                            className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-500/20 border border-emerald-500/40 text-[11px] font-display font-bold"
                            style={{ color: 'var(--accent-mint)' }}
                          >
                            <CheckCircle2 className="w-3.5 h-3.5" />
                            {level.badgeEmoji} {level.badgeTitle}
                          </span>
                        )}
                      </div>
                      <h2 className="font-display font-bold text-lg sm:text-2xl mt-1 leading-tight">
                        {level.title}
                      </h2>
                      <p
                        className="text-xs sm:text-sm font-semibold mt-0.5 line-clamp-2"
                        style={{ color: 'var(--text-secondary)' }}
                      >
                        {level.subtitle}
                      </p>
                    </div>
                  </div>

                  {/* Right Side: Progress Bar + Expand/Collapse Pill & Chevron */}
                  <div className="flex flex-wrap sm:flex-nowrap items-center justify-between md:justify-end gap-3 shrink-0">
                    <div className="min-w-[140px] sm:min-w-[160px] flex flex-col gap-1.5">
                      <div className="flex items-center justify-between text-xs font-display font-bold">
                        <span style={{ color: 'var(--text-secondary)' }}>Progreso</span>
                        <span>
                          {completedInLevel}/{level.lessons.length} clases
                        </span>
                      </div>
                      <div
                        className="h-2.5 rounded-full overflow-hidden border"
                        style={{
                          backgroundColor: 'var(--surface)',
                          borderColor: 'var(--surface-border)'
                        }}
                      >
                        <div
                          className="h-full rounded-full transition-all duration-500"
                          style={{
                            width: `${progressPct}%`,
                            background: levelDone
                              ? 'linear-gradient(90deg, #10b981 0%, #34d399 100%)'
                              : 'linear-gradient(90deg, #a855f7 0%, #ec4899 60%, #fbbf24 100%)'
                          }}
                        />
                      </div>
                    </div>

                    <span
                      className="inline-flex items-center gap-1.5 px-3 py-2 rounded-2xl border font-display font-bold text-xs shrink-0 shadow-sm"
                      style={{
                        backgroundColor: 'var(--surface)',
                        borderColor: 'var(--surface-border)',
                        color: 'var(--text-primary)'
                      }}
                    >
                      <span>{isExpanded ? 'Ocultar' : `Ver ${level.lessons.length} clases`}</span>
                      <ChevronDown
                        className={`w-4 h-4 transition-transform duration-200 ${
                          isExpanded ? 'rotate-180' : ''
                        }`}
                      />
                    </span>
                  </div>
                </button>

                {/* Lessons Grid (Expanded Only) */}
                {isExpanded && (
                  <div className="p-4 sm:p-6 animate-fade-soft">
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                      {level.lessons.map((lesson) => {
                        const prog = profile.progress[lesson.id];
                        const isCompleted = Boolean(prog);

                        return (
                          <button
                            key={lesson.id}
                            type="button"
                            onClick={() => setActiveLesson(lesson)}
                            className="btn-tactile group text-left rounded-2xl border-2 overflow-hidden flex flex-col transition-all hover:scale-[1.01]"
                            style={{
                              backgroundColor: 'var(--surface-muted)',
                              borderColor: isCompleted
                                ? 'rgba(16, 185, 129, 0.5)'
                                : 'var(--surface-border)'
                            }}
                          >
                            {/* Live miniature paper SVG preview of the finished drawing */}
                            <div
                              className="relative h-48 w-full bg-[#fffdf8] p-2 overflow-hidden border-b"
                              style={{ borderColor: 'var(--surface-border)' }}
                            >
                              <DrawingStageSvg
                                lesson={lesson}
                                currentStep={lesson.steps.length - 1}
                                preview
                                className="group-hover:scale-[1.03] transition-transform duration-200"
                              />
                              <div className="absolute top-2 left-2 px-2.5 py-0.5 rounded-full bg-[#231642]/85 text-[#faf5ff] border border-purple-300/30 text-[11px] font-display font-bold shadow-sm">
                                Clase {lesson.order}
                              </div>
                              <div className="absolute top-2 right-2 px-2 py-0.5 rounded-full bg-[#231642]/75 text-[#f3e8ff] border border-purple-300/25 text-[10px] font-bold shadow-sm">
                                {lesson.steps.length} pasos
                              </div>
                            </div>

                            <div
                              className="p-3.5 sm:p-4 flex-1 flex flex-col justify-between gap-3"
                              style={{ backgroundColor: 'var(--surface)' }}
                            >
                              <div>
                                <h3 className="font-display font-bold text-sm sm:text-base leading-snug">
                                  {lesson.emoji} {lesson.title}
                                </h3>
                                <p
                                  className="text-xs font-semibold mt-1 leading-relaxed line-clamp-2"
                                  style={{ color: 'var(--text-secondary)' }}
                                >
                                  {lesson.subtitle}
                                </p>
                              </div>

                              <div
                                className="flex items-center justify-between gap-2 pt-2.5 border-t"
                                style={{ borderColor: 'var(--surface-border)' }}
                              >
                                <span
                                  className="text-[11px] font-bold truncate"
                                  style={{ color: 'var(--text-secondary)' }}
                                >
                                  {lesson.difficulty} · ~{lesson.durationMinutes} min
                                </span>

                                {isCompleted ? (
                                  <div className="flex items-center gap-0.5 shrink-0">
                                    {[1, 2, 3].map((n) => (
                                      <Star
                                        key={n}
                                        className={`w-4 h-4 ${
                                          n <= (prog?.stars ?? 0)
                                            ? 'fill-amber-400 text-amber-400'
                                            : 'opacity-25'
                                        }`}
                                      />
                                    ))}
                                  </div>
                                ) : (
                                  <span
                                    className="px-2.5 py-1 rounded-xl font-display font-bold text-xs shrink-0 group-hover:translate-x-0.5 transition-transform"
                                    style={{
                                      backgroundColor: 'var(--pill-bg)',
                                      color: 'var(--pill-text)'
                                    }}
                                  >
                                    Dibujar →
                                  </span>
                                )}
                              </div>
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}
              </section>
            );
          })}
        </div>
      </main>

      {/* Paper Drawing Portfolio Modal ("Mi Carpeta") */}
      {portfolioOpen && (
        <div
          className="fixed inset-0 z-50 bg-[#0d061c]/75 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setPortfolioOpen(false)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="surface-card w-full max-w-3xl max-h-[88vh] flex flex-col rounded-3xl border-2 shadow-2xl overflow-hidden"
            style={{
              backgroundColor: 'var(--surface)',
              borderColor: 'var(--surface-border)',
              color: 'var(--text-primary)'
            }}
          >
            <div
              className="px-5 sm:px-6 py-4 border-b flex flex-wrap items-center justify-between gap-3"
              style={{
                backgroundColor: 'var(--surface-muted)',
                borderColor: 'var(--surface-border)'
              }}
            >
              <div>
                <h2 className="font-display font-bold text-xl flex items-center gap-2">
                  <span>📸</span> Carpeta en papel de {studentName}
                </h2>
                <p
                  className="text-xs font-semibold mt-0.5"
                  style={{ color: 'var(--text-secondary)' }}
                >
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
                  className="btn-tactile inline-flex items-center gap-1.5 px-3.5 py-2 rounded-2xl bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-400 hover:to-pink-400 text-white border-purple-700 font-display font-bold text-xs sm:text-sm shadow-tactile-lila disabled:opacity-60"
                >
                  <Camera className="w-4 h-4" />
                  <span>{uploadBusy ? 'Guardando...' : 'Sacar foto nueva'}</span>
                </button>
                <button
                  type="button"
                  onClick={() => setPortfolioOpen(false)}
                  className="btn-tactile p-2 rounded-2xl border"
                  style={{
                    backgroundColor: 'var(--surface)',
                    borderColor: 'var(--surface-border)',
                    color: 'var(--text-primary)'
                  }}
                  aria-label="Cerrar carpeta"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            <div className="p-5 overflow-y-auto">
              {profile.photos.length === 0 ? (
                <div className="py-8 text-center flex flex-col items-center">
                  <CatMascot
                    catId={companion.catId}
                    accessories={companion.accessories}
                    mood="encouraging"
                    size="lg"
                    label={`${equippedCat.name} te anima a guardar tu primer dibujo`}
                  />
                  <div className="font-display font-bold text-lg sm:text-xl mt-3">
                    Tu carpeta de hojas espera su primera foto
                  </div>
                  <p
                    className="text-sm font-semibold mt-1.5 max-w-md mx-auto leading-relaxed"
                    style={{ color: 'var(--text-secondary)' }}
                  >
                    Al terminar cualquier clase en papel (o desde acá), sacale una foto con el iPad y {equippedCat.name} la guarda para que veas cuánto mejorás.
                  </p>
                  <button
                    type="button"
                    disabled={uploadBusy}
                    onClick={() => freePhotoInputRef.current?.click()}
                    className="btn-tactile mt-5 inline-flex items-center gap-2 px-5 py-2.5 rounded-2xl bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-400 hover:to-pink-400 text-white border-purple-700 font-display font-bold text-sm shadow-tactile-lila"
                  >
                    <Camera className="w-4 h-4" />
                    <span>Sacar mi primera foto</span>
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                  {profile.photos.map((photo) => (
                    <div
                      key={photo.id}
                      className="rounded-2xl border-2 overflow-hidden flex flex-col"
                      style={{
                        backgroundColor: 'var(--surface-muted)',
                        borderColor: 'var(--surface-border)'
                      }}
                    >
                      <div className="aspect-[4/3] w-full bg-black/30 overflow-hidden">
                        <img
                          src={photo.dataUrl}
                          alt={photo.title}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="p-3 flex items-center justify-between gap-2">
                        <div className="min-w-0">
                          <div className="font-display font-bold text-xs truncate">
                            {photo.title}
                          </div>
                          <div
                            className="text-[11px] font-semibold"
                            style={{ color: 'var(--text-secondary)' }}
                          >
                            {new Date(photo.createdAt).toLocaleDateString('es-AR', {
                              day: 'numeric',
                              month: 'short'
                            })}
                          </div>
                        </div>
                        <div className="flex items-center gap-1.5 shrink-0">
                          <a
                            href={photo.dataUrl}
                            download={`${photo.id}.jpg`}
                            className="p-1.5 rounded-xl border transition-transform hover:scale-105"
                            style={{
                              backgroundColor: 'var(--surface)',
                              borderColor: 'var(--surface-border)',
                              color: 'var(--accent-primary)'
                            }}
                            title="Descargar foto"
                          >
                            <Download className="w-4 h-4" />
                          </a>
                          <button
                            type="button"
                            onClick={() => handleDeletePhoto(photo.id)}
                            className="p-1.5 rounded-xl border text-rose-400 hover:bg-rose-500/20 transition-colors"
                            style={{
                              backgroundColor: 'var(--surface)',
                              borderColor: 'var(--surface-border)'
                            }}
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
          className="fixed inset-0 z-50 bg-[#0d061c]/75 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setBadgesOpen(false)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="surface-card w-full max-w-lg max-h-[88vh] overflow-y-auto rounded-3xl border-2 shadow-2xl p-5 sm:p-6"
            style={{
              backgroundColor: 'var(--surface)',
              borderColor: 'var(--surface-border)',
              color: 'var(--text-primary)'
            }}
          >
            <div className="flex items-start justify-between gap-3 mb-4">
              <div className="flex items-center gap-3">
                <div
                  className="w-12 h-12 rounded-2xl border flex items-center justify-center shrink-0"
                  style={{
                    backgroundColor: 'var(--surface-muted)',
                    borderColor: 'var(--surface-border)'
                  }}
                >
                  <CatMascot
                    catId={companion.catId}
                    accessories={companion.accessories}
                    mood={unlockedBadgesCount > 0 ? 'celebrating' : 'happy'}
                    size="xs"
                    label={`Medallas con ${equippedCat.name}`}
                  />
                </div>
                <div>
                  <h2 className="font-display font-bold text-xl leading-tight">
                    🏆 Medallas de Dibujo ({unlockedBadgesCount}/{levelBadges.length})
                  </h2>
                  <p
                    className="text-xs font-semibold mt-0.5"
                    style={{ color: 'var(--text-secondary)' }}
                  >
                    Completá todas las clases de cada nivel en tu hoja para desbloquearlas.
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setBadgesOpen(false)}
                className="btn-tactile p-2 rounded-2xl border shrink-0"
                style={{
                  backgroundColor: 'var(--surface-muted)',
                  borderColor: 'var(--surface-border)',
                  color: 'var(--text-primary)'
                }}
                aria-label="Cerrar medallas"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-2.5">
              {levelBadges.map((b) => {
                const pct = Math.round((b.done / Math.max(1, b.total)) * 100);
                return (
                  <div
                    key={b.levelId}
                    className="rounded-2xl p-3.5 border-2 flex items-center justify-between gap-3"
                    style={{
                      backgroundColor: b.unlocked
                        ? 'rgba(16, 185, 129, 0.14)'
                        : 'var(--surface-muted)',
                      borderColor: b.unlocked
                        ? 'rgba(16, 185, 129, 0.45)'
                        : 'var(--surface-border)'
                    }}
                  >
                    <div className="flex items-center gap-3 min-w-0 flex-1">
                      <div
                        className={`w-11 h-11 rounded-2xl border flex items-center justify-center text-2xl shrink-0 ${
                          b.unlocked ? '' : 'grayscale opacity-55'
                        }`}
                        style={{
                          backgroundColor: 'var(--surface)',
                          borderColor: 'var(--surface-border)'
                        }}
                      >
                        {b.emoji}
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="font-display font-bold text-sm truncate">{b.title}</div>
                        <div
                          className="text-xs font-semibold"
                          style={{ color: 'var(--text-secondary)' }}
                        >
                          Nivel {b.levelNumber} · {b.done}/{b.total} clases completadas
                        </div>
                        <div
                          className="mt-1.5 h-1.5 rounded-full overflow-hidden"
                          style={{ backgroundColor: 'var(--surface)' }}
                        >
                          <div
                            className="h-full rounded-full transition-all duration-300"
                            style={{
                              width: `${pct}%`,
                              background: b.unlocked
                                ? 'linear-gradient(90deg, #10b981, #34d399)'
                                : 'linear-gradient(90deg, #a855f7, #ec4899)'
                            }}
                          />
                        </div>
                      </div>
                    </div>
                    {b.unlocked && (
                      <CheckCircle2
                        className="w-5 h-5 shrink-0"
                        style={{ color: 'var(--accent-mint)' }}
                      />
                    )}
                  </div>
                );
              })}
            </div>

            <div className="mt-5 pt-4 border-t flex items-center justify-between gap-3" style={{ borderColor: 'var(--surface-border)' }}>
              <div className="text-xs font-semibold" style={{ color: 'var(--text-secondary)' }}>
                Tenés <span className="font-display font-bold" style={{ color: 'var(--text-primary)' }}>🐟 {companion.coins} pescaditos</span> para gastar
              </div>
              <button
                type="button"
                onClick={() => {
                  setBadgesOpen(false);
                  openRewards('cats');
                }}
                className="btn-tactile px-4 py-2 rounded-2xl bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-400 hover:to-pink-400 text-white border-purple-700 font-display font-bold text-xs sm:text-sm flex items-center gap-1.5 shadow-tactile-lila"
              >
                <Gift className="w-4 h-4" />
                Ir al Refugio
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Shared Refugio de Gatitos Modal */}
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

export default DibujoModule;
