import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  Camera,
  CheckCircle2,
  ChevronDown,
  Download,
  Flame,
  FolderHeart,
  Gift,
  Palette,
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
  { id: 'todos', label: 'Todos', emoji: '✨' },
  { id: 'princesas', label: 'Cuento de Princesas', emoji: '👑' },
  { id: 'cabezas', label: 'Cabezas', emoji: '✏️' },
  { id: 'expresiones', label: 'Expresiones', emoji: '🌟' },
  { id: 'maniqui', label: 'Maniquí', emoji: '🧍‍♀️' },
  { id: 'pelos-cortos', label: 'Pelos Cortos', emoji: '💇‍♀️' },
  { id: 'manos', label: 'Manos y Pies', emoji: '🖐️' },
  { id: 'pelos-largos', label: 'Pelos Largos', emoji: '🎀' },
  { id: 'angulos-cuerpo', label: 'Ángulos', emoji: '🔄' },
  { id: 'poses-base', label: 'Poses Base', emoji: '💃' },
  { id: 'poses-accion', label: 'Poses Acción', emoji: '⚡' },
  { id: 'personaje', label: 'Personaje', emoji: '📖' }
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

  const princessLevel = useMemo(
    () => DRAWING_LEVELS.find((l) => l.featured) ?? null,
    []
  );
  const classicLevels = useMemo(
    () => DRAWING_LEVELS.filter((l) => !l.featured),
    []
  );

  const visibleLevels = useMemo(() => {
    if (categoryFilter === 'todos') return classicLevels;
    if (categoryFilter === 'princesas') return [];
    return classicLevels.filter((level) => level.category === categoryFilter);
  }, [categoryFilter, classicLevels]);

  const showPrincessGallery = categoryFilter === 'todos' || categoryFilter === 'princesas';

  const isSingleFilter = categoryFilter !== 'todos' && categoryFilter !== 'princesas';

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
      for (const level of classicLevels) next[level.id] = true;
      setExpandedLevelIds(next);
    }
  }, [isSingleFilter, allVisibleExpanded, visibleLevels, classicLevels]);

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

  // Main Oli Dibuja Atelier — Enchanted Princess Storybook matching AcademyHub
  return (
    <div
      className="min-h-screen flex flex-col bg-michi-pattern"
      style={{ color: 'var(--text-primary)' }}
    >
      {/* Hidden photo uploader usable from both the Galería poster card and the modal */}
      <input
        ref={freePhotoInputRef}
        type="file"
        accept="image/*"
        capture="environment"
        onChange={handleUploadFreePhoto}
        className="hidden"
      />

      {/* Top Sticky Navbar — Ultra Clean matching AcademyHub */}
      <header
        className="sticky top-0 z-30 backdrop-blur-xl border-b px-4 sm:px-8 py-2.5 shadow-sm"
        style={{
          backgroundColor: 'var(--surface-translucent)',
          borderColor: 'var(--surface-border)'
        }}
      >
        <div className="max-w-5xl mx-auto flex items-center justify-between gap-2.5">
          {/* Back to Academia + Compact Logo */}
          <div className="flex items-center gap-2 sm:gap-2.5 min-w-0">
            {onBackToAcademy && (
              <button
                type="button"
                onClick={onBackToAcademy}
                className="btn-tactile flex items-center gap-1.5 px-3 py-1.5 rounded-2xl border font-display font-bold text-xs sm:text-sm shrink-0"
                style={{
                  backgroundColor: 'var(--surface)',
                  borderColor: 'var(--surface-border)',
                  color: 'var(--text-primary)'
                }}
                title="Volver al inicio"
                aria-label="Volver a Oli Academia"
              >
                <ArrowLeft className="w-4 h-4" />
                <span className="hidden sm:inline">Inicio</span>
              </button>
            )}
            <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-2xl bg-gradient-to-br from-pink-400 via-rose-400 to-amber-300 flex items-center justify-center shadow-tactile-pink border-2 border-white/70 overflow-visible shrink-0">
              <CatMascot
                catId={companion.catId}
                accessories={companion.accessories}
                mood={pettedRecently ? 'happy' : 'idle'}
                size="xs"
                label={`Logo ${equippedCat.name}`}
              />
            </div>
            <div className="flex items-center gap-1.5 min-w-0">
              <span className="font-display font-bold text-lg sm:text-2xl tracking-tight leading-none truncate">
                Oli{' '}
                <span className="bg-gradient-to-r from-pink-400 via-rose-400 to-amber-300 bg-clip-text text-transparent">
                  Dibuja
                </span>
              </span>
              <Sparkles className="w-4 h-4 text-amber-400 shrink-0" />
            </div>
          </div>

          {/* Compact Icon + Number Pills */}
          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            <button
              type="button"
              onClick={() => openRewards('cats')}
              className="btn-tactile relative flex items-center gap-1.5 px-3 py-1.5 rounded-2xl bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-400 hover:to-pink-400 text-white border-purple-700 font-display font-bold text-sm shadow-tactile-lila"
              title="Refugio de Gatitos"
              aria-label={`${companion.coins} pescaditos · Refugio`}
            >
              <span>🐟</span>
              <span>{companion.coins}</span>
              {companion.canAffordNewItem && (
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
              onClick={() => setBadgesOpen(true)}
              className="btn-tactile flex items-center gap-1.5 px-3 py-1.5 rounded-2xl border font-display font-bold text-sm"
              style={{
                backgroundColor: 'var(--pill-bg)',
                borderColor: 'var(--pill-border)',
                color: 'var(--pill-text)'
              }}
              title="Estrellas y medallas"
              aria-label={`${stats.totalStars} estrellas`}
            >
              <Star className="w-4 h-4 fill-amber-400 text-amber-500" />
              <span>{stats.totalStars}</span>
            </button>

            <div
              className="hidden md:flex items-center gap-1 px-3 py-1.5 rounded-2xl border font-display font-bold text-sm"
              style={{
                backgroundColor: 'var(--surface-muted)',
                borderColor: 'var(--surface-border)',
                color: 'var(--text-primary)'
              }}
              title="Racha"
              aria-label={`${profile.streakDays} días`}
            >
              <Flame className="w-4 h-4 text-orange-400" />
              <span>{profile.streakDays}</span>
            </div>

            <button
              type="button"
              onClick={() => setPortfolioOpen(true)}
              className="btn-tactile flex items-center gap-1.5 px-3 py-1.5 rounded-2xl border font-display font-bold text-sm"
              style={{
                backgroundColor: 'var(--surface)',
                borderColor: 'var(--surface-border)',
                color: 'var(--text-primary)'
              }}
              title="Mi Galería de Cuaderno"
              aria-label={`Mi Galería (${stats.photosCount} fotos)`}
            >
              <FolderHeart className="w-4 h-4 text-pink-400" />
              <span>{stats.photosCount}</span>
            </button>
          </div>
        </div>
      </header>

      <main className="flex-1 max-w-5xl w-full mx-auto px-4 sm:px-8 py-5 sm:py-6 space-y-6 pb-12">
        {/* Illustrated Enchanted Atelier Banner */}
        <section
          aria-label="Atelier de Dibujo"
          className="relative overflow-hidden rounded-[2rem] border-2 storybook-banner min-h-[152px] sm:min-h-[172px] flex flex-col sm:flex-row items-center justify-between gap-4 px-5 sm:px-7 py-4"
        >
          <img
            src="./images/hub/dibujo.webp"
            alt=""
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 w-full h-full object-cover object-center scale-[1.03]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#140928]/92 via-[#190d34]/62 to-[#140928]/80"
          />

          {/* Interactive Cat + Short Fairytale Greeting */}
          <div className="relative z-10 flex items-center gap-4">
            <div className="relative shrink-0">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-1 rounded-full bg-pink-300/25 blur-xl"
              />
              <CatMascot
                catId={companion.catId}
                accessories={companion.accessories}
                mood={pettedRecently ? 'happy' : 'idle'}
                size="md"
                interactive
                onPet={handlePetCat}
                label={`Acariciar a ${equippedCat.name}`}
              />
            </div>

            <div className="text-left">
              <h1 className="font-display font-bold text-2xl sm:text-3xl tracking-tight text-white drop-shadow-[0_2px_10px_rgba(12,4,28,0.85)]">
                {pettedRecently ? '¡Prrr~ 💖' : `¡A dibujar, ${studentName}!`}
              </h1>
              <span className="mt-1 inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full storybook-glass border text-white/95 text-xs font-display font-bold">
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
              className="btn-tactile relative flex items-center gap-1.5 px-4 py-2.5 rounded-2xl bg-gradient-to-r from-purple-500 via-fuchsia-500 to-pink-500 hover:from-purple-400 hover:to-pink-400 text-white border-purple-700 font-display font-bold text-sm shadow-tactile-lila"
            >
              <span className="text-base leading-none">🐾</span>
              <span>Refugio</span>
              {companion.canAffordNewItem && (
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
              <Palette className="w-4 h-4 text-pink-200" />
              <span>Vestidor</span>
            </button>
          </div>
        </section>

        {/* TOP ART-FIRST SHOWCASE: Next Sketchbook Class + Illustrated Princess Art Gallery */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
          {/* Left: Next Lesson Framed like an Enchanted Sketchbook */}
          <button
            type="button"
            onClick={() => setActiveLesson(nextLesson)}
            className="group relative overflow-hidden text-left storybook-card rounded-[2rem] border-2 border-pink-300/35 hover:border-pink-300/65 transition-all duration-300 hover:-translate-y-1.5 active:scale-[0.99] flex flex-col"
          >
            <div className="relative aspect-[16/10] w-full bg-[#fffaf2] p-2 overflow-hidden">
              <DrawingStageSvg
                lesson={nextLesson}
                currentStep={nextLesson.steps.length - 1}
                preview
                className="w-full h-full object-contain transition-transform duration-500 ease-out group-hover:scale-[1.03]"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-12 bg-gradient-to-t from-black/25 to-transparent"
              />
              <span className="absolute top-3.5 left-3.5 inline-flex items-center gap-1.5 px-3 py-1 rounded-full storybook-glass border text-xs font-display font-bold text-amber-200 shadow-lg">
                <Sparkles className="w-3.5 h-3.5 text-amber-300" />
                <span>Siguiente · #{nextLesson.order}</span>
              </span>
              <span className="absolute top-3.5 right-3.5 px-2.5 py-1 rounded-full storybook-glass border text-xs font-display font-bold text-white shadow-lg">
                {nextLesson.steps.length} pasos
              </span>
            </div>

            <div className="px-5 sm:px-6 py-4 flex items-center justify-between gap-4">
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2">
                  <span className="text-2xl leading-none" aria-hidden="true">
                    {nextLesson.emoji}
                  </span>
                  <h2 className="font-display font-bold text-xl sm:text-2xl tracking-tight leading-snug line-clamp-2">
                    {nextLesson.title}
                  </h2>
                </div>
              </div>

              <span
                aria-hidden="true"
                className="btn-tactile w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-gradient-to-br from-pink-500 via-rose-500 to-amber-500 border-rose-700 shadow-tactile-pink text-white flex items-center justify-center shrink-0 transition-transform duration-200 group-hover:scale-110"
              >
                <Play className="w-6 h-6 fill-white translate-x-0.5" />
              </span>
            </div>
          </button>

          {/* Right: Illustrated "Mi Galería" Storybook Portal Card */}
          <div className="group relative overflow-hidden storybook-card rounded-[2rem] border-2 storybook-banner transition-all duration-300 hover:-translate-y-1 flex flex-col">
            <button
              type="button"
              onClick={() => setPortfolioOpen(true)}
              className="relative aspect-[16/10] w-full overflow-hidden text-left"
              aria-label="Abrir Mi Galería"
            >
              <img
                src="./images/dibujo/galeria.webp"
                alt="Mi Galería"
                className="w-full h-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-105"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-black/45 to-transparent"
              />
              <span className="absolute top-3.5 right-3.5 inline-flex items-center gap-1.5 px-3 py-1 rounded-full storybook-glass border text-xs font-display font-bold text-amber-100 shadow-lg">
                <FolderHeart className="w-3.5 h-3.5 text-pink-300" />
                <span>{stats.photosCount}</span>
              </span>
            </button>

            <div className="px-5 sm:px-6 py-4 flex items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => setPortfolioOpen(true)}
                className="flex items-center gap-2 min-w-0 text-left"
              >
                <span className="text-2xl leading-none" aria-hidden="true">
                  🖼️
                </span>
                <h2 className="font-display font-bold text-xl sm:text-2xl tracking-tight truncate">
                  Mi Galería
                </h2>
              </button>

              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  disabled={uploadBusy}
                  onClick={() => freePhotoInputRef.current?.click()}
                  className="btn-tactile w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-gradient-to-br from-purple-500 via-fuchsia-500 to-pink-500 hover:from-purple-400 hover:to-pink-400 border-purple-700 shadow-tactile-lila text-white flex items-center justify-center transition-transform hover:scale-105 disabled:opacity-60"
                  title="Sacar foto a mi dibujo"
                  aria-label="Sacar foto a mi dibujo"
                >
                  <Camera className="w-5 h-5 sm:w-6 sm:h-6" />
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* FEATURED CROWN-JEWEL COLLECTION: Cuento de Princesas (Art-First Storybook Poster Cards) */}
        {showPrincessGallery && princessLevel && (
          <section aria-label="Cuento de Princesas" className="space-y-4">
            <div className="flex items-center justify-between gap-3 px-1">
              <div className="flex items-center gap-2.5">
                <span className="text-2xl sm:text-3xl leading-none" aria-hidden="true">
                  👑
                </span>
                <h2 className="font-display font-bold text-2xl sm:text-3xl tracking-tight">
                  Cuento de Princesas
                </h2>
              </div>
              <span
                className="px-3 py-1 rounded-full border font-display font-bold text-xs shrink-0"
                style={{
                  backgroundColor: 'var(--pill-bg)',
                  borderColor: 'var(--pill-border)',
                  color: 'var(--pill-text)'
                }}
              >
                {princessLevel.lessons.filter((l) => Boolean(profile.progress[l.id])).length}/
                {princessLevel.lessons.length} ⭐
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {princessLevel.lessons.map((lesson) => {
                const prog = profile.progress[lesson.id];
                const isCompleted = Boolean(prog);

                return (
                  <button
                    key={lesson.id}
                    type="button"
                    onClick={() => setActiveLesson(lesson)}
                    className="group relative overflow-hidden text-left storybook-card rounded-[2rem] border-2 border-pink-300/40 hover:border-pink-300/85 transition-all duration-300 hover:-translate-y-1.5 active:scale-[0.99] flex flex-col"
                  >
                    <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#fffaf2]">
                      <DrawingStageSvg
                        lesson={lesson}
                        currentStep={lesson.steps.length - 1}
                        preview
                        className="transition-transform duration-500 ease-out group-hover:scale-105"
                      />

                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-x-0 bottom-0 h-12 bg-gradient-to-t from-[#21123a]/30 to-transparent"
                      />

                      {isCompleted && (
                        <div className="absolute top-3 right-3 flex items-center gap-0.5 px-2.5 py-1 rounded-full storybook-glass border shadow-lg">
                          {[1, 2, 3].map((n) => (
                            <Star
                              key={n}
                              className={`w-3.5 h-3.5 ${
                                n <= (prog?.stars ?? 0)
                                  ? 'fill-amber-400 text-amber-400'
                                  : 'text-white/25'
                              }`}
                            />
                          ))}
                        </div>
                      )}

                      <span className="absolute top-3 left-3 px-2.5 py-0.5 rounded-full storybook-glass border text-white text-[11px] font-display font-bold shadow">
                        4 pasos
                      </span>
                    </div>

                    <div className="px-4 sm:px-5 py-3.5 flex items-center justify-between gap-3">
                      <div className="min-w-0 flex-1 flex items-center gap-2">
                        <span className="text-xl leading-none shrink-0" aria-hidden="true">
                          {lesson.emoji}
                        </span>
                        <h3 className="font-display font-bold text-base sm:text-[17px] tracking-tight leading-snug line-clamp-2">
                          {lesson.title}
                        </h3>
                      </div>

                      <span
                        aria-hidden="true"
                        className="btn-tactile w-10 h-10 rounded-xl bg-gradient-to-br from-pink-500 via-rose-500 to-amber-400 border-rose-700 shadow-tactile-pink text-white flex items-center justify-center shrink-0 transition-transform duration-200 group-hover:scale-110"
                      >
                        <Play className="w-4 h-4 fill-white translate-x-0.5" />
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </section>
        )}

        {/* Clean Compact Category Filter Chips + Expand/Collapse */}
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
                  className={`btn-tactile px-3.5 py-1.5 rounded-full font-display font-bold text-xs sm:text-sm whitespace-nowrap border-2 flex items-center gap-1.5 ${
                    active
                      ? 'bg-gradient-to-r from-pink-500 to-purple-500 text-white border-purple-700 shadow-tactile-pink'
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

          {visibleLevels.length > 0 && (
            <button
              type="button"
              onClick={handleToggleAllLevels}
              className="btn-tactile shrink-0 px-3 py-1.5 rounded-2xl border font-display font-bold text-xs inline-flex items-center gap-1.5"
              style={{
                backgroundColor: 'var(--surface)',
                borderColor: 'var(--surface-border)',
                color: 'var(--text-primary)'
              }}
            >
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform duration-200 ${
                  allVisibleExpanded ? 'rotate-180' : ''
                }`}
              />
              <span>{allVisibleExpanded ? 'Cerrar' : 'Abrir todos'}</span>
            </button>
          )}
        </section>

        {/* 10 Progressive Anime Atelier Chapters (Clean Storybook Accordions) */}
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
                className="storybook-card rounded-[1.75rem] border-2 overflow-hidden transition-all"
              >
                {/* Clickable Storybook Chapter Header */}
                <button
                  type="button"
                  aria-expanded={isExpanded}
                  onClick={() => toggleLevel(level.id)}
                  className={`w-full text-left bg-gradient-to-r ${level.gradient} px-4 sm:px-6 py-3.5 sm:py-4 flex items-center justify-between gap-3 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-300 ${
                    isExpanded ? 'border-b' : ''
                  }`}
                  style={isExpanded ? { borderColor: 'var(--surface-border)' } : undefined}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div
                      className="w-11 h-11 sm:w-12 sm:h-12 rounded-2xl border-2 flex items-center justify-center text-2xl shrink-0 shadow-sm"
                      style={{
                        backgroundColor: 'var(--surface)',
                        borderColor: 'var(--surface-border)'
                      }}
                    >
                      {level.emoji}
                    </div>
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <span
                          className="px-2 py-0.5 rounded-full border text-[10px] font-display font-bold uppercase tracking-wider shrink-0"
                          style={{
                            backgroundColor: 'var(--pill-bg)',
                            borderColor: 'var(--pill-border)',
                            color: 'var(--pill-text)'
                          }}
                        >
                          Nivel {level.number}
                        </span>
                        {levelDone && (
                          <CheckCircle2
                            className="w-4 h-4 shrink-0"
                            style={{ color: 'var(--accent-mint)' }}
                          />
                        )}
                      </div>
                      <h2 className="font-display font-bold text-base sm:text-xl mt-0.5 leading-tight truncate">
                        {level.title}
                      </h2>
                    </div>
                  </div>

                  {/* Right: Compact Progress Bar + Count + Chevron */}
                  <div className="flex items-center gap-2.5 shrink-0">
                    <div className="hidden sm:flex items-center gap-2">
                      <div
                        className="w-24 h-2.5 rounded-full overflow-hidden border"
                        style={{
                          backgroundColor: 'var(--surface-muted)',
                          borderColor: 'var(--surface-border)'
                        }}
                      >
                        <div
                          className="h-full rounded-full transition-all duration-500"
                          style={{
                            width: `${progressPct}%`,
                            background: levelDone
                              ? 'linear-gradient(90deg, #10b981 0%, #34d399 100%)'
                              : 'linear-gradient(90deg, #f472b6 0%, #a855f7 60%, #fbbf24 100%)'
                          }}
                        />
                      </div>
                    </div>

                    <span
                      className="px-2.5 py-1 rounded-full border font-display font-bold text-xs"
                      style={{
                        backgroundColor: 'var(--surface)',
                        borderColor: 'var(--surface-border)',
                        color: 'var(--text-primary)'
                      }}
                    >
                      {completedInLevel}/{level.lessons.length}
                    </span>

                    <span
                      className="w-9 h-9 rounded-full border flex items-center justify-center"
                      style={{
                        backgroundColor: 'var(--surface)',
                        borderColor: 'var(--surface-border)',
                        color: 'var(--text-primary)'
                      }}
                    >
                      <ChevronDown
                        className={`w-4 h-4 transition-transform duration-200 ${
                          isExpanded ? 'rotate-180' : ''
                        }`}
                      />
                    </span>
                  </div>
                </button>

                {/* Art-First Sketchbook Lessons Grid (Expanded Only) */}
                {isExpanded && (
                  <div className="p-4 sm:p-5 animate-fade-soft">
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                      {level.lessons.map((lesson) => {
                        const prog = profile.progress[lesson.id];
                        const isCompleted = Boolean(prog);

                        return (
                          <button
                            key={lesson.id}
                            type="button"
                            onClick={() => setActiveLesson(lesson)}
                            className="btn-tactile group text-left rounded-[1.5rem] border-2 overflow-hidden flex flex-col transition-all hover:-translate-y-1"
                            style={{
                              backgroundColor: 'var(--surface-muted)',
                              borderColor: isCompleted
                                ? 'rgba(251, 191, 36, 0.5)'
                                : 'var(--surface-border)'
                            }}
                          >
                            {/* Live miniature warm parchment SVG preview */}
                            <div
                              className="relative h-48 w-full bg-[#fffaf2] p-2 overflow-hidden border-b"
                              style={{ borderColor: 'var(--surface-border)' }}
                            >
                              <DrawingStageSvg
                                lesson={lesson}
                                currentStep={lesson.steps.length - 1}
                                preview
                                className="group-hover:scale-[1.03] transition-transform duration-300"
                              />
                              <span className="absolute top-2 left-2 px-2.5 py-0.5 rounded-full storybook-glass border text-white text-[11px] font-display font-bold shadow-sm">
                                #{lesson.order}
                              </span>
                              {isCompleted && (
                                <div className="absolute top-2 right-2 px-2 py-0.5 rounded-full storybook-glass border flex items-center gap-0.5 shadow-sm">
                                  {[1, 2, 3].map((n) => (
                                    <Star
                                      key={n}
                                      className={`w-3 h-3 ${
                                        n <= (prog?.stars ?? 0)
                                          ? 'fill-amber-400 text-amber-400'
                                          : 'text-white/30'
                                      }`}
                                    />
                                  ))}
                                </div>
                              )}
                            </div>

                            <div
                              className="p-3.5 flex items-center justify-between gap-2.5"
                              style={{ backgroundColor: 'var(--surface)' }}
                            >
                              <h3 className="font-display font-bold text-sm sm:text-base leading-snug line-clamp-2 min-w-0">
                                {lesson.emoji} {lesson.title}
                              </h3>
                              <span className="w-8 h-8 rounded-xl bg-gradient-to-br from-pink-500 via-rose-500 to-amber-500 text-white flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform">
                                <Play className="w-3.5 h-3.5 fill-white translate-x-0.5" />
                              </span>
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

      {/* Paper Drawing Portfolio Modal ("Mi Galería") with Fairytale Illustrated Header */}
      {portfolioOpen && (
        <div
          className="fixed inset-0 z-50 bg-[#0d061c]/75 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setPortfolioOpen(false)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="storybook-card w-full max-w-3xl max-h-[88vh] flex flex-col rounded-[2rem] border-2 storybook-banner shadow-2xl overflow-hidden animate-pop-bounce"
            style={{
              backgroundColor: 'var(--surface)',
              color: 'var(--text-primary)'
            }}
          >
            <div className="relative overflow-hidden px-5 sm:px-6 py-4 border-b flex flex-wrap items-center justify-between gap-3"
              style={{ borderColor: 'var(--surface-border)' }}
            >
              <img
                src="./images/dibujo/galeria.webp"
                alt=""
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 w-full h-full object-cover object-center opacity-55"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#170c2e]/90 via-[#1b0f35]/72 to-[#170c2e]/85"
              />
              <div className="relative z-10">
                <h2 className="font-display font-bold text-xl sm:text-2xl text-white drop-shadow flex items-center gap-2">
                  <span>🖼️</span> Galería de {studentName}
                </h2>
                <span className="text-xs font-display font-bold text-pink-200/95">
                  {profile.photos.length} {profile.photos.length === 1 ? 'obra' : 'obras'}
                </span>
              </div>
              <div className="relative z-10 flex items-center gap-2">
                <button
                  type="button"
                  disabled={uploadBusy}
                  onClick={() => freePhotoInputRef.current?.click()}
                  className="btn-tactile inline-flex items-center gap-1.5 px-3.5 py-2 rounded-2xl bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-400 hover:to-pink-400 text-white border-purple-700 font-display font-bold text-xs sm:text-sm shadow-tactile-lila disabled:opacity-60"
                >
                  <Camera className="w-4 h-4" />
                  <span>{uploadBusy ? 'Guardando...' : 'Sacar foto'}</span>
                </button>
                <button
                  type="button"
                  onClick={() => setPortfolioOpen(false)}
                  className="btn-tactile p-2 rounded-2xl storybook-glass border text-white"
                  aria-label="Cerrar galería"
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
                          {b.levelNumber === 0 ? 'Cuento de Princesas' : `Nivel ${b.levelNumber}`} · {b.done}/{b.total} clases completadas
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
