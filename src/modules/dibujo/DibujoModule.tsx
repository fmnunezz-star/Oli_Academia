import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  Camera,
  CheckCircle2,
  ChevronDown,
  Clock,
  Download,
  Film,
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
  DRAWING_LEVELS,
  DRAWING_STYLE_LINES,
  getFollowingLesson,
  getLessonsForStyleLine,
  getLevelsForStyleLine,
  getNextDrawingLesson,
  getStyleLineById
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
import type {
  DrawingCategory,
  DrawingLesson,
  DrawingProfile,
  DrawingStyleLineId,
  UpcomingDrawingVariant
} from './types';

type SectionFilter = 'todas' | DrawingCategory;

const ANIME_SECTION_FILTERS: Array<{
  id: SectionFilter;
  label: string;
  emoji: string;
  code?: string;
}> = [
  { id: 'todas', label: 'Todas', emoji: '✨' },
  { id: 'anime-caras', label: 'Solo Caras', emoji: '🎀', code: 'A1' },
  { id: 'anime-expresiones', label: 'Expresiones', emoji: '🤩', code: 'A2' },
  { id: 'anime-pelos', label: 'Pelos', emoji: '💇‍♀️', code: 'A3' },
  { id: 'anime-cuerpo', label: 'Cuerpo Entero', emoji: '💃', code: 'A4' },
  { id: 'anime-animales', label: 'Animales', emoji: '🐾', code: 'A5' },
  { id: 'anime-ropa', label: 'Ropa', emoji: '👗', code: 'A6' },
  { id: 'anime-chibi', label: 'Chibis', emoji: '🧸', code: 'A7' },
  { id: 'anime-fantasia', label: 'Fantasía', emoji: '🧚', code: 'A8' },
  { id: 'anime-objetos', label: 'Objetos', emoji: '🧁', code: 'A9' },
  { id: 'anime-escenas', label: 'Escenas', emoji: '🌸', code: 'A10' }
];

const ROBLOX_SECTION_FILTERS: Array<{
  id: SectionFilter;
  label: string;
  emoji: string;
  code?: string;
}> = [
  { id: 'todas', label: 'Todas', emoji: '✨' },
  { id: 'roblox-maniquies', label: 'Maniquíes', emoji: '🧍‍♀️', code: 'B1' },
  { id: 'roblox-avatares', label: 'Femeninos', emoji: '🎀', code: 'B2' },
  { id: 'roblox-caras', label: 'Caras', emoji: '😊', code: 'B3' },
  { id: 'roblox-peinados', label: 'Peinados', emoji: '💇‍♀️', code: 'B4' },
  { id: 'roblox-ropa', label: 'Ropa', emoji: '👗', code: 'B5' },
  { id: 'roblox-accesorios', label: 'Accesorios', emoji: '🧢', code: 'B6' },
  { id: 'roblox-chicos', label: 'Masculinos', emoji: '👦', code: 'B7' },
  { id: 'roblox-mascotas', label: 'Mascotas', emoji: '🐾', code: 'B8' },
  { id: 'roblox-duos', label: 'Dúos', emoji: '👯‍♀️', code: 'B9' },
  { id: 'roblox-escenas', label: 'Mundos', emoji: '🏡', code: 'B10' }
];

const PRINCESAS_SECTION_FILTERS: Array<{
  id: SectionFilter;
  label: string;
  emoji: string;
  code?: string;
}> = [
  { id: 'todas', label: 'Todas', emoji: '✨' },
  { id: 'princesas', label: 'Cuento', emoji: '👑', code: 'P1' },
  { id: 'princesas-vestidos', label: 'Vestidos', emoji: '👗', code: 'P2' },
  { id: 'princesas-coronas', label: 'Coronas', emoji: '💎', code: 'P3' },
  { id: 'princesas-peinados', label: 'Peinados', emoji: '🎀', code: 'P4' },
  { id: 'princesas-mascotas', label: 'Mascotas', emoji: '🐾', code: 'P5' },
  { id: 'princesas-carruajes', label: 'Carruajes', emoji: '🏰', code: 'P6' },
  { id: 'princesas-hadas', label: 'Hadas', emoji: '🧚', code: 'P7' },
  { id: 'princesas-merienda', label: 'Merienda', emoji: '🧁', code: 'P8' },
  { id: 'princesas-jardines', label: 'Jardines', emoji: '🌸', code: 'P9' },
  { id: 'princesas-escenas', label: 'Escenas', emoji: '✨', code: 'P10' }
];

const REALISMO_SECTION_FILTERS: Array<{
  id: SectionFilter;
  label: string;
  emoji: string;
  code?: string;
}> = [
  { id: 'todas', label: 'Todas', emoji: '✏️' },
  { id: 'realismo-base', label: 'Base Tonal', emoji: '⚪', code: 'R1' },
  { id: 'realismo-rasgos', label: 'Rasgos', emoji: '👁️', code: 'R2' },
  { id: 'realismo-cabeza', label: 'Cabeza y Luz', emoji: '🗿', code: 'R3' },
  { id: 'realismo-cabello', label: 'Cabello', emoji: '💇‍♀️', code: 'R4' },
  { id: 'realismo-manos', label: 'Manos', emoji: '✋', code: 'R5' },
  { id: 'realismo-botanica', label: 'Botánica', emoji: '🌹', code: 'R6' },
  { id: 'realismo-animales', label: 'Animales', emoji: '🦉', code: 'R7' },
  { id: 'realismo-bodegones', label: 'Bodegones', emoji: '🍎', code: 'R8' },
  { id: 'realismo-paisajes', label: 'Paisajes', emoji: '🏔️', code: 'R9' },
  { id: 'realismo-texturas', label: 'Texturas', emoji: '🎨', code: 'R10' }
];

export function DibujoModule({ onBackToAcademy, studentName = 'Olivia' }: Partial<ModuleProps> = {}) {
  const [profile, setProfile] = useState<DrawingProfile>(() => loadDrawingProfile());
  const profileRef = useRef<DrawingProfile>(profile);
  profileRef.current = profile;

  const [companion, setCompanion] = useState<AcademyCompanionSnapshot>(() => loadAcademyCompanion());
  const [activeStyleLineId, setActiveStyleLineId] = useState<DrawingStyleLineId>('anime');
  const [sectionFilter, setSectionFilter] = useState<SectionFilter>('todas');
  const [expandedLevelIds, setExpandedLevelIds] = useState<Record<string, boolean>>({});
  const [activeLesson, setActiveLesson] = useState<DrawingLesson | null>(null);
  const [portfolioOpen, setPortfolioOpen] = useState(false);
  const [badgesOpen, setBadgesOpen] = useState(false);
  const [rewardsOpen, setRewardsOpen] = useState(false);
  const [rewardsTab, setRewardsTab] = useState<'cats' | 'wardrobe' | 'magic' | 'badges'>('cats');
  const [selectedVariant, setSelectedVariant] = useState<{
    variant: UpcomingDrawingVariant;
    sectionCode: string;
    sectionTitle: string;
  } | null>(null);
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

  useEffect(() => {
    if (!selectedVariant && !badgesOpen && !portfolioOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      if (selectedVariant) {
        setSelectedVariant(null);
      } else if (badgesOpen) {
        setBadgesOpen(false);
      } else if (portfolioOpen) {
        setPortfolioOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedVariant, badgesOpen, portfolioOpen]);

  const stats = useMemo(() => getDrawingStats(profile), [profile]);
  const activeStyleLine = useMemo(
    () => getStyleLineById(activeStyleLineId) ?? DRAWING_STYLE_LINES[0],
    [activeStyleLineId]
  );

  const lineLevels = useMemo(
    () => getLevelsForStyleLine(activeStyleLineId),
    [activeStyleLineId]
  );

  const visibleLevels = useMemo(() => {
    if (sectionFilter === 'todas') return lineLevels;
    return lineLevels.filter((level) => level.category === sectionFilter);
  }, [lineLevels, sectionFilter]);

  const toggleLevelExpanded = useCallback((levelId: string) => {
    setExpandedLevelIds((prev) => ({ ...prev, [levelId]: !prev[levelId] }));
  }, []);

  const allLevelsExpanded = useMemo(
    () => visibleLevels.length > 0 && visibleLevels.every((l) => Boolean(expandedLevelIds[l.id])),
    [visibleLevels, expandedLevelIds]
  );

  const handleToggleAllLevels = useCallback(() => {
    setExpandedLevelIds((prev) => {
      const everyOpen =
        visibleLevels.length > 0 && visibleLevels.every((l) => Boolean(prev[l.id]));
      const next = { ...prev };
      for (const l of visibleLevels) {
        next[l.id] = !everyOpen;
      }
      return next;
    });
  }, [visibleLevels]);

  const handleSelectSectionFilter = useCallback(
    (nextFilter: SectionFilter) => {
      setSectionFilter(nextFilter);
      if (nextFilter !== 'todas') {
        const match = lineLevels.find((l) => l.category === nextFilter);
        if (match) {
          setExpandedLevelIds((prev) => ({ ...prev, [match.id]: true }));
        }
      }
    },
    [lineLevels]
  );

  const activeLineLessons = useMemo(
    () => getLessonsForStyleLine(activeStyleLineId),
    [activeStyleLineId]
  );
  const activeLineHasLessons = activeLineLessons.length > 0;

  const featuredVariant = useMemo(() => {
    if (activeLineHasLessons) return null;
    for (const lvl of lineLevels) {
      const exact = lvl.upcomingVariants?.find((v) => v.coverImage === activeStyleLine.coverImage);
      if (exact) return { variant: exact, sectionCode: lvl.code, sectionTitle: lvl.title };
    }
    const firstLevel = lineLevels.find((lvl) => (lvl.upcomingVariants?.length ?? 0) > 0);
    if (!firstLevel?.upcomingVariants?.[0]) return null;
    return {
      variant: firstLevel.upcomingVariants[0],
      sectionCode: firstLevel.code,
      sectionTitle: firstLevel.title
    };
  }, [activeLineHasLessons, lineLevels, activeStyleLine.coverImage]);

  const nextLesson = useMemo(
    () =>
      activeStyleLine.status === 'active'
        ? getNextDrawingLesson(profile, activeStyleLineId)
        : getNextDrawingLesson(profile, 'anime'),
    [profile, activeStyleLine.status, activeStyleLineId]
  );

  const { equippedCat } = companion;

  const handleSelectStyleLine = useCallback((lineId: DrawingStyleLineId) => {
    setActiveStyleLineId(lineId);
    setSectionFilter('todas');
  }, []);

  const levelBadges = useMemo(() => {
    return DRAWING_LEVELS.filter((level) => level.lessons.length > 0).map((level) => {
      const done = level.lessons.filter((l) => Boolean(profile.progress[l.id])).length;
      const total = level.lessons.length;
      const lineMeta = getStyleLineById(level.styleLine);
      return {
        levelId: level.id,
        styleLineTitle: lineMeta?.title ?? 'Oli Dibuja',
        styleLineEmoji: lineMeta?.emoji ?? '✨',
        sectionTitle: level.title,
        title: level.badgeTitle,
        emoji: level.badgeEmoji,
        done,
        total,
        unlocked: total > 0 && done >= total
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
    const lineMeta = levelObj ? getStyleLineById(levelObj.styleLine) : undefined;
    const following = getFollowingLesson(activeLesson.id);
    return (
      <LessonGuidePlayer
        key={activeLesson.id}
        lesson={activeLesson}
        levelNumber={levelObj?.number ?? 1}
        sectionLabel={
          levelObj
            ? `${lineMeta?.emoji ?? levelObj.emoji} ${lineMeta?.shortTitle ?? ''} · ${levelObj.title}`
            : undefined
        }
        stepLegend={lineMeta?.stepLegend}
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

      {/* Top Sticky Navbar */}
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

      <main className="flex-1 max-w-5xl w-full mx-auto px-4 sm:px-8 py-5 sm:py-6 space-y-6 pb-14">
        {/* Illustrated Anime Atelier Banner */}
        <section
          aria-label="Atelier de Dibujo"
          className="relative overflow-hidden rounded-[2rem] border-2 storybook-banner min-h-[152px] sm:min-h-[172px] flex flex-col sm:flex-row items-center justify-between gap-4 px-5 sm:px-7 py-4"
        >
          <img
            src="./images/hub/dibujo.webp"
            alt=""
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 w-full h-full object-cover object-center scale-[1.02]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#140928]/90 via-[#190d34]/58 to-[#140928]/78"
          />

          {/* Interactive Cat + Greeting */}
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
              <span className="mt-1 inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full storybook-glass border text-white/95 text-xs font-display font-bold">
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

        {/* STYLE LINE SELECTOR: Línea Anime · Línea Princesas · Línea Roblox · Línea Realismo */}
        <section
          aria-label="Líneas de dibujo"
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3"
        >
          {DRAWING_STYLE_LINES.map((line) => {
            const isSelected = activeStyleLineId === line.id;
            const isComingSoon = line.status === 'coming-soon';
            const lineLessons = getLessonsForStyleLine(line.id);
            const lineUpcomingCount = getLevelsForStyleLine(line.id).reduce(
              (sum, lvl) => sum + (lvl.upcomingVariants?.length ?? 0),
              0
            );
            const completedInLine = lineLessons.filter((l) => Boolean(profile.progress[l.id])).length;

            return (
              <button
                key={line.id}
                type="button"
                onClick={() => handleSelectStyleLine(line.id)}
                className={`btn-tactile group relative overflow-hidden rounded-[1.5rem] border-2 px-3 py-2.5 text-left transition-all flex items-center gap-2.5 ${
                  isSelected
                    ? 'bg-gradient-to-r from-pink-500 via-fuchsia-500 to-purple-500 text-white border-purple-700 shadow-tactile-pink'
                    : isComingSoon
                      ? 'opacity-80 hover:opacity-100'
                      : 'hover:-translate-y-0.5'
                }`}
                style={
                  isSelected
                    ? undefined
                    : {
                        backgroundColor: 'var(--surface)',
                        borderColor: 'var(--surface-border)',
                        color: 'var(--text-primary)'
                      }
                }
                aria-pressed={isSelected}
              >
                {line.coverImage ? (
                  <div className="w-11 h-11 rounded-2xl overflow-hidden border-2 border-white/60 bg-[#fffdf8] shrink-0 shadow-sm">
                    <img
                      src={line.coverImage}
                      alt=""
                      aria-hidden="true"
                      className="w-full h-full object-cover"
                    />
                  </div>
                ) : (
                  <div
                    className="w-11 h-11 rounded-2xl border-2 flex items-center justify-center text-xl shrink-0"
                    style={{
                      backgroundColor: isSelected ? 'rgba(255,255,255,0.18)' : 'var(--surface-muted)',
                      borderColor: isSelected ? 'rgba(255,255,255,0.4)' : 'var(--surface-border)'
                    }}
                  >
                    {line.emoji}
                  </div>
                )}

                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-1 min-w-0">
                    {line.coverImage && (
                      <span className="text-sm leading-none shrink-0" aria-hidden="true">
                        {line.emoji}
                      </span>
                    )}
                    <span className="font-display font-bold text-[15px] leading-tight whitespace-nowrap truncate">
                      {line.title}
                    </span>
                  </div>

                  <div className="mt-1 flex items-center gap-1.5">
                    {isComingSoon ? (
                      <span
                        className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-display font-bold ${
                          isSelected
                            ? 'bg-white/20 text-white'
                            : 'bg-sky-500/15 text-sky-300 border border-sky-400/30'
                        }`}
                      >
                        <Clock className="w-3 h-3" />
                        <span>Próximamente</span>
                      </span>
                    ) : lineLessons.length === 0 && lineUpcomingCount > 0 ? (
                      <span
                        className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-display font-bold ${
                          isSelected
                            ? 'bg-white/20 text-white'
                            : 'bg-sky-500/15 text-sky-300 border border-sky-400/30'
                        }`}
                      >
                        <Sparkles className="w-3 h-3" />
                        <span>{lineUpcomingCount} ideas</span>
                      </span>
                    ) : (
                      <span
                        className={`text-xs font-display font-bold ${
                          isSelected ? 'text-white/90' : ''
                        }`}
                        style={isSelected ? undefined : { color: 'var(--text-secondary)' }}
                      >
                        {completedInLine}/{lineLessons.length} clases ⭐
                      </span>
                    )}
                  </div>
                </div>
              </button>
            );
          })}
        </section>

        {/* COMING-SOON LINE PREVIEW (e.g. Línea Realismo) */}
        {activeStyleLine.status === 'coming-soon' ? (
          <section className="storybook-card rounded-[2rem] border-2 border-sky-400/35 px-6 py-5 sm:px-8 sm:py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex flex-col sm:flex-row items-center gap-4 text-center sm:text-left min-w-0">
              <div className="w-16 h-16 rounded-3xl bg-gradient-to-br from-sky-500/20 via-indigo-500/20 to-purple-500/20 border-2 border-sky-400/40 flex items-center justify-center text-3xl shadow-lg shrink-0">
                {activeStyleLine.emoji}
              </div>
              <div className="space-y-1 min-w-0">
                <span className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-sky-500/15 border border-sky-400/35 text-sky-300 text-xs font-display font-bold">
                  <Clock className="w-3.5 h-3.5" />
                  <span>
                    En construcción
                    {lineLevels.length > 0 &&
                      ` · ${lineLevels.reduce((sum, l) => sum + (l.upcomingVariants?.length ?? 0), 0)} ideas`}
                  </span>
                </span>
                <h2 className="font-display font-bold text-2xl sm:text-3xl tracking-tight">
                  {activeStyleLine.title}
                </h2>
                <p
                  className="text-xs sm:text-sm font-semibold leading-relaxed max-w-xl"
                  style={{ color: 'var(--text-secondary)' }}
                >
                  {activeStyleLine.subtitle}
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => handleSelectStyleLine('anime')}
              className="btn-tactile inline-flex items-center gap-2 px-5 py-2.5 rounded-2xl bg-gradient-to-r from-pink-500 via-fuchsia-500 to-purple-500 text-white border-purple-700 font-display font-bold text-sm shadow-tactile-pink shrink-0"
            >
              <span>🌸</span>
              <span>Volver a Línea Anime</span>
            </button>
          </section>
        ) : (
          <>
            {/* TOP ART-FIRST SHOWCASE: Next Lesson in Active Line + Mi Galería */}
            <section className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
              {/* Left: Next Lesson in Selected Style Line (or featured preview for upcoming-only lines like Roblox) */}
              {activeLineHasLessons || !featuredVariant ? (
                <button
                  type="button"
                  onClick={() => setActiveLesson(nextLesson)}
                  className="group relative overflow-hidden text-left storybook-card rounded-[2rem] border-2 border-pink-300/40 hover:border-pink-300/80 transition-all duration-300 hover:-translate-y-1.5 active:scale-[0.99] flex flex-col"
                >
                  <div className="relative aspect-[4/3] w-full bg-[#fffdf8] overflow-hidden">
                    <DrawingStageSvg
                      lesson={nextLesson}
                      currentStep={nextLesson.steps.length - 1}
                      preview
                      className="w-full h-full transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 bottom-0 h-12 bg-gradient-to-t from-black/25 to-transparent"
                    />
                    <span className="absolute top-3.5 left-3.5 inline-flex items-center gap-1.5 px-3 py-1 rounded-full storybook-glass border text-xs font-display font-bold text-amber-200 shadow-lg">
                      <Sparkles className="w-3.5 h-3.5 text-amber-300" />
                      <span>Siguiente</span>
                    </span>
                    <span className="absolute top-3.5 right-3.5 px-2.5 py-1 rounded-full storybook-glass border text-xs font-display font-bold tracking-wide text-white shadow-lg">
                      {nextLesson.code}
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
              ) : (
                <button
                  type="button"
                  onClick={() => setSelectedVariant(featuredVariant)}
                  className="group relative overflow-hidden text-left storybook-card rounded-[2rem] border-2 border-dashed border-sky-400/45 hover:border-sky-300/85 transition-all duration-300 hover:-translate-y-1.5 active:scale-[0.99] flex flex-col"
                >
                  <div className="relative aspect-[4/3] w-full bg-[#fffdf8] overflow-hidden">
                    <img
                      src={featuredVariant.variant.coverImage}
                      alt={featuredVariant.variant.title}
                      className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 bottom-0 h-12 bg-gradient-to-t from-black/25 to-transparent"
                    />
                    <span className="absolute top-3.5 left-3.5 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-sky-950/75 backdrop-blur-md border border-sky-300/45 text-xs font-display font-bold text-sky-100 shadow-lg">
                      <Clock className="w-3.5 h-3.5 text-sky-300" />
                      <span>Próximamente</span>
                    </span>
                    <span className="absolute top-3.5 right-3.5 px-2.5 py-1 rounded-full storybook-glass border text-xs font-display font-bold tracking-wide text-white shadow-lg">
                      {featuredVariant.variant.code}
                    </span>
                  </div>

                  <div className="px-5 sm:px-6 py-4 flex items-center justify-between gap-4">
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2">
                        <span className="text-2xl leading-none" aria-hidden="true">
                          {featuredVariant.variant.emoji}
                        </span>
                        <h2 className="font-display font-bold text-xl sm:text-2xl tracking-tight leading-snug line-clamp-2">
                          {featuredVariant.variant.title}
                        </h2>
                      </div>
                    </div>

                    <span
                      aria-hidden="true"
                      className="btn-tactile w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-gradient-to-br from-sky-500 via-indigo-500 to-purple-500 border-indigo-700 shadow-tactile-lila text-white flex items-center justify-center shrink-0 transition-transform duration-200 group-hover:scale-110"
                    >
                      <Sparkles className="w-6 h-6" />
                    </span>
                  </div>
                </button>
              )}

              {/* Right: Illustrated "Mi Galería" Portal Card */}
              <div className="group relative overflow-hidden storybook-card rounded-[2rem] border-2 storybook-banner transition-all duration-300 hover:-translate-y-1 flex flex-col">
                <button
                  type="button"
                  onClick={() => setPortfolioOpen(true)}
                  className="relative aspect-[4/3] w-full overflow-hidden text-left"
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
          </>
        )}

        {visibleLevels.length > 0 && (
          <>
            {/* SECTION FILTER CHIPS (for multi-section lines: Anime, Princesas, Roblox & Realismo) */}
            {(activeStyleLineId === 'anime' ||
              activeStyleLineId === 'princesas' ||
              activeStyleLineId === 'roblox' ||
              activeStyleLineId === 'realismo') && (
              <section
                aria-label={`Filtrar secciones de ${activeStyleLine.title}`}
                className="flex items-center gap-2 overflow-x-auto pb-1.5"
              >
                {(activeStyleLineId === 'anime'
                  ? ANIME_SECTION_FILTERS
                  : activeStyleLineId === 'princesas'
                    ? PRINCESAS_SECTION_FILTERS
                    : activeStyleLineId === 'roblox'
                      ? ROBLOX_SECTION_FILTERS
                      : REALISMO_SECTION_FILTERS
                ).map((opt) => {
                  const active = sectionFilter === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => handleSelectSectionFilter(opt.id)}
                      className={`btn-tactile px-4 py-2 rounded-full font-display font-bold text-xs sm:text-sm whitespace-nowrap border-2 flex items-center gap-1.5 ${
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
                      {opt.code && (
                        <span className={active ? 'text-white/90' : 'opacity-70'}>{opt.code}</span>
                      )}
                      <span>{opt.label}</span>
                    </button>
                  );
                })}
              </section>
            )}

            {/* COLLAPSIBLE PIANO-STYLE SECTIONS (closed by default) */}
            <div className="space-y-4">
              <div className="flex items-center justify-between gap-3 px-1">
                <div className="flex items-center gap-1.5">
                  <Sparkles className="w-4 h-4 text-amber-400" />
                  <h2
                    className="font-display font-bold text-xs uppercase tracking-widest"
                    style={{ color: 'var(--text-muted)' }}
                  >
                    Secciones ({visibleLevels.length})
                  </h2>
                </div>
                {visibleLevels.length > 1 && (
                  <button
                    type="button"
                    onClick={handleToggleAllLevels}
                    className="btn-tactile px-3 py-1.5 rounded-2xl border font-display font-bold text-xs flex items-center gap-1.5"
                    style={{
                      backgroundColor: 'var(--surface)',
                      borderColor: 'var(--surface-border)',
                      color: 'var(--text-primary)'
                    }}
                  >
                    <ChevronDown
                      className={`w-3.5 h-3.5 transition-transform duration-200 ${
                        allLevelsExpanded ? 'rotate-180' : ''
                      }`}
                    />
                    <span>{allLevelsExpanded ? 'Cerrar' : 'Abrir todas'}</span>
                  </button>
                )}
              </div>

              {visibleLevels.map((level) => {
                const hasLessons = level.lessons.length > 0;
                const upcomingCount = level.upcomingVariants?.length ?? 0;
                const completedInLevel = level.lessons.filter((l) =>
                  Boolean(profile.progress[l.id])
                ).length;
                const progressPct = hasLessons
                  ? Math.round((completedInLevel / level.lessons.length) * 100)
                  : 0;
                const isExpanded = Boolean(expandedLevelIds[level.id]);

                return (
                  <section
                    key={level.id}
                    aria-label={`${level.code} ${level.title}`}
                    className={`storybook-card rounded-[1.75rem] border-2 overflow-hidden transition-all ${level.accentBorder}`}
                  >
                    {/* Clickable Storybook Section Header */}
                    <button
                      type="button"
                      onClick={() => toggleLevelExpanded(level.id)}
                      aria-expanded={isExpanded}
                      className={`w-full text-left px-4 sm:px-6 py-3.5 sm:py-4 bg-gradient-to-r ${level.gradient} flex items-center justify-between gap-3 transition-all hover:brightness-105 focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-300`}
                      style={{ color: 'var(--text-primary)' }}
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <span
                          className="w-11 h-11 rounded-2xl border flex items-center justify-center text-2xl shadow-sm shrink-0"
                          style={{
                            backgroundColor: 'var(--surface)',
                            borderColor: 'var(--surface-border)'
                          }}
                          aria-hidden="true"
                        >
                          {level.emoji}
                        </span>
                        <div className="min-w-0">
                          <div className="flex items-center gap-2 min-w-0">
                            <span
                              className="px-2 py-0.5 rounded-lg border font-display font-bold text-xs tracking-wide shrink-0"
                              style={{
                                backgroundColor: 'var(--pill-bg)',
                                borderColor: 'var(--pill-border)',
                                color: 'var(--pill-text)'
                              }}
                            >
                              {level.code}
                            </span>
                            <h3 className="text-base sm:text-xl font-display font-bold leading-tight truncate">
                              {level.title}
                            </h3>
                          </div>
                          {hasLessons ? (
                            <div className="mt-1 flex items-center gap-2">
                              <div className="w-24 sm:w-32 h-2 rounded-full bg-black/20 overflow-hidden shrink-0">
                                <div
                                  className="h-full rounded-full bg-gradient-to-r from-pink-400 to-amber-300 transition-all duration-500"
                                  style={{ width: `${progressPct}%` }}
                                />
                              </div>
                              <span
                                className="font-display font-bold text-[11px] shrink-0"
                                style={{ color: 'var(--text-secondary)' }}
                              >
                                {progressPct}%
                              </span>
                              <span
                                className="hidden sm:inline text-xs font-semibold truncate"
                                style={{ color: 'var(--text-secondary)' }}
                              >
                                · {level.subtitle}
                              </span>
                            </div>
                          ) : (
                            <div className="mt-1 flex items-center gap-2 min-w-0">
                              <span className="inline-flex items-center gap-1 font-display font-bold text-[11px] text-sky-300 shrink-0">
                                <Clock className="w-3 h-3 shrink-0" />
                                <span>Próximamente</span>
                              </span>
                              <span
                                className="hidden sm:inline text-xs font-semibold truncate"
                                style={{ color: 'var(--text-secondary)' }}
                              >
                                · {level.subtitle}
                              </span>
                            </div>
                          )}
                        </div>
                      </div>

                      <div className="flex items-center gap-2 shrink-0">
                        {hasLessons ? (
                          <span
                            className="px-3 py-1 rounded-full border font-display font-bold text-xs shrink-0"
                            style={{
                              backgroundColor: 'var(--pill-bg)',
                              borderColor: 'var(--pill-border)',
                              color: 'var(--pill-text)'
                            }}
                          >
                            {completedInLevel}/{level.lessons.length} ⭐
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-sky-500/15 border border-sky-400/30 text-sky-300 font-display font-bold text-xs shrink-0">
                            <Clock className="w-3 h-3 shrink-0" />
                            <span>
                              {upcomingCount > 0
                                ? `${upcomingCount} ${upcomingCount === 1 ? 'idea' : 'ideas'}`
                                : 'Próximamente'}
                            </span>
                          </span>
                        )}
                        <span
                          className="w-9 h-9 rounded-full border flex items-center justify-center shrink-0"
                          style={{
                            backgroundColor: 'var(--surface)',
                            borderColor: 'var(--surface-border)'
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

                    {!isExpanded && (hasLessons || upcomingCount > 0) && (
                      <div
                        className="border-t px-4 py-2.5 flex items-center gap-1.5 overflow-x-auto"
                        style={{
                          backgroundColor: 'var(--surface-muted)',
                          borderColor: 'var(--surface-border)'
                        }}
                        aria-label={`Miniaturas de ${level.title}`}
                      >
                        {level.lessons.map((lesson) => {
                          const prog = profile.progress[lesson.id];
                          const isCompleted = Boolean(prog);
                          const thumbSrc =
                            lesson.coverImage ?? lesson.stepImages?.[lesson.stepImages.length - 1];

                          return (
                            <button
                              key={lesson.id}
                              type="button"
                              onClick={() => setActiveLesson(lesson)}
                              title={`${lesson.code} · ${lesson.title}`}
                              aria-label={`Abrir ${lesson.code}: ${lesson.title}${isCompleted ? ' (Completada)' : ''}`}
                              className={`relative shrink-0 w-[58px] sm:w-[60px] aspect-[4/3] rounded-[10px] overflow-hidden bg-[#fffdf8] border-2 transition-all duration-200 hover:-translate-y-0.5 hover:scale-105 active:scale-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-300 ${
                                isCompleted
                                  ? 'border-amber-300/70 hover:border-amber-300'
                                  : 'border-pink-300/35 hover:border-pink-300/90'
                              }`}
                            >
                              {thumbSrc ? (
                                <img
                                  src={thumbSrc}
                                  alt=""
                                  aria-hidden="true"
                                  loading="lazy"
                                  decoding="async"
                                  draggable={false}
                                  className="w-full h-full object-cover block"
                                />
                              ) : (
                                <DrawingStageSvg
                                  lesson={lesson}
                                  currentStep={lesson.steps.length - 1}
                                  preview
                                  className="w-full h-full"
                                />
                              )}
                              {Boolean(lesson.phaseVideos?.length) && (
                                <span
                                  aria-hidden="true"
                                  className="pointer-events-none absolute bottom-0.5 left-0.5 w-3.5 h-3.5 rounded-full bg-indigo-600/90 border border-white/60 flex items-center justify-center shadow-sm"
                                >
                                  <Film className="w-2 h-2 text-white" />
                                </span>
                              )}
                              {isCompleted && (
                                <span
                                  aria-hidden="true"
                                  className="pointer-events-none absolute top-0.5 right-0.5 w-3.5 h-3.5 rounded-full bg-[#140a24]/85 border border-amber-300/70 flex items-center justify-center shadow-sm"
                                >
                                  <Star className="w-2.5 h-2.5 fill-amber-400 text-amber-400" />
                                </span>
                              )}
                            </button>
                          );
                        })}

                        {level.upcomingVariants?.map((variant) => (
                          <button
                            key={variant.code}
                            type="button"
                            onClick={() =>
                              setSelectedVariant({
                                variant,
                                sectionCode: level.code,
                                sectionTitle: level.title
                              })
                            }
                            title={`${variant.code} · ${variant.title} (Próximamente)`}
                            aria-label={`Ver vista previa de ${variant.code}: ${variant.title} (Próximamente)`}
                            className="relative shrink-0 w-[58px] sm:w-[60px] aspect-[4/3] rounded-[10px] overflow-hidden bg-[#fffdf8] border-2 border-dashed border-sky-400/45 hover:border-sky-300/90 transition-all duration-200 hover:-translate-y-0.5 hover:scale-105 active:scale-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-300"
                          >
                            <img
                              src={variant.coverImage}
                              alt=""
                              aria-hidden="true"
                              loading="lazy"
                              decoding="async"
                              draggable={false}
                              className="w-full h-full object-cover block"
                            />
                          </button>
                        ))}
                      </div>
                    )}

                    {isExpanded && (
                      <div className="p-4 sm:p-5 space-y-5 animate-fade-soft">
                        {hasLessons && (
                          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                          {level.lessons.map((lesson) => {
                            const prog = profile.progress[lesson.id];
                            const isCompleted = Boolean(prog);

                            return (
                              <button
                                key={lesson.id}
                                type="button"
                                onClick={() => setActiveLesson(lesson)}
                                className="group relative overflow-hidden text-left storybook-card rounded-[2rem] border-2 border-pink-300/35 hover:border-pink-300/85 transition-all duration-300 hover:-translate-y-1.5 active:scale-[0.99] flex flex-col"
                              >
                                <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#fffdf8]">
                                  <DrawingStageSvg
                                    lesson={lesson}
                                    currentStep={lesson.steps.length - 1}
                                    preview
                                    className="transition-transform duration-500 ease-out group-hover:scale-105"
                                  />

                                  <div
                                    aria-hidden="true"
                                    className="pointer-events-none absolute inset-x-0 bottom-0 h-12 bg-gradient-to-t from-[#21123a]/25 to-transparent"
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

                                  <span className="absolute top-3 left-3 px-2.5 py-0.5 rounded-full storybook-glass border text-white text-xs font-display font-bold tracking-wide shadow">
                                    {lesson.code}
                                  </span>

                                  {Boolean(lesson.phaseVideos?.length) && (
                                    <span className="absolute bottom-3 right-3 inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-indigo-600/90 border border-white/40 text-white text-[11px] font-display font-bold shadow">
                                      <Film className="w-3 h-3" />
                                      <span>Video</span>
                                    </span>
                                  )}
                                </div>

                                <div className="px-4 sm:px-5 py-3.5 flex items-center justify-between gap-3">
                                  <div className="min-w-0 flex-1 flex items-center gap-2">
                                    <span
                                      className="text-xl leading-none shrink-0"
                                      aria-hidden="true"
                                    >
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
                        )}

                        {level.upcomingVariants && level.upcomingVariants.length > 0 && (
                          <div className={hasLessons ? 'pt-2 space-y-3' : 'space-y-3'}>
                            <div className="flex items-center gap-3 px-1">
                              <div
                                aria-hidden="true"
                                className="h-px flex-1 border-t border-dashed"
                                style={{ borderColor: 'var(--surface-border)' }}
                              />
                              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-sky-500/15 border border-sky-400/30 text-sky-300 text-xs font-display font-bold shrink-0">
                                <Clock className="w-3.5 h-3.5" />
                                <span>
                                  Próximamente · {level.upcomingVariants.length}{' '}
                                  {level.upcomingVariants.length === 1 ? 'idea' : 'ideas'} para
                                  elegir
                                </span>
                              </span>
                              <div
                                aria-hidden="true"
                                className="h-px flex-1 border-t border-dashed"
                                style={{ borderColor: 'var(--surface-border)' }}
                              />
                            </div>

                            <div className="grid grid-cols-2 md:grid-cols-3 gap-3.5 sm:gap-4">
                              {level.upcomingVariants.map((variant) => (
                                <button
                                  key={variant.code}
                                  type="button"
                                  onClick={() =>
                                    setSelectedVariant({
                                      variant,
                                      sectionCode: level.code,
                                      sectionTitle: level.title
                                    })
                                  }
                                  className="group relative overflow-hidden text-left storybook-card rounded-[1.5rem] border-2 border-dashed border-sky-400/35 hover:border-sky-300/80 transition-all duration-300 hover:-translate-y-1 active:scale-[0.99] flex flex-col"
                                  aria-label={`Ver vista previa de ${variant.code}: ${variant.title} (Próximamente)`}
                                >
                                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#fffdf8]">
                                    <img
                                      src={variant.coverImage}
                                      alt={variant.title}
                                      loading="lazy"
                                      className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                                    />

                                    <div
                                      aria-hidden="true"
                                      className="pointer-events-none absolute inset-x-0 bottom-0 h-10 bg-gradient-to-t from-[#21123a]/20 to-transparent"
                                    />

                                    <span className="absolute top-2.5 left-2.5 px-2 py-0.5 rounded-full storybook-glass border text-white text-[11px] sm:text-xs font-display font-bold tracking-wide shadow">
                                      {variant.code}
                                    </span>

                                    <span className="absolute top-2.5 right-2.5 inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-sky-950/75 backdrop-blur-md border border-sky-300/40 text-sky-100 text-[10px] sm:text-[11px] font-display font-bold shadow">
                                      <Clock className="w-3 h-3 shrink-0" />
                                      <span className="hidden sm:inline">Próximamente</span>
                                    </span>
                                  </div>

                                  <div className="px-3 sm:px-4 py-2.5 sm:py-3 flex items-center gap-2">
                                    <span
                                      className="text-lg sm:text-xl leading-none shrink-0"
                                      aria-hidden="true"
                                    >
                                      {variant.emoji}
                                    </span>
                                    <h3 className="font-display font-bold text-xs sm:text-[15px] tracking-tight leading-snug line-clamp-2">
                                      {variant.title}
                                    </h3>
                                  </div>
                                </button>
                              ))}
                            </div>
                          </div>
                        )}

                        {!hasLessons && upcomingCount === 0 && (
                          <div
                            className="rounded-[1.5rem] border-2 border-dashed border-sky-400/35 px-5 py-6 text-center flex flex-col items-center gap-2"
                            style={{ backgroundColor: 'var(--surface-muted)' }}
                          >
                            <span className="text-3xl leading-none" aria-hidden="true">
                              {level.emoji}
                            </span>
                            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-sky-500/15 border border-sky-400/30 text-sky-300 text-xs font-display font-bold">
                              <Clock className="w-3.5 h-3.5" />
                              <span>Próximamente</span>
                            </span>
                            <p
                              className="text-xs sm:text-sm font-semibold max-w-md"
                              style={{ color: 'var(--text-secondary)' }}
                            >
                              {level.subtitle}
                            </p>
                          </div>
                        )}
                      </div>
                    )}
                  </section>
                );
              })}
            </div>
          </>
        )}
      </main>

      {/* Paper Drawing Portfolio Modal ("Mi Galería") */}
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
            <div
              className="relative overflow-hidden px-5 sm:px-6 py-4 border-b flex flex-wrap items-center justify-between gap-3"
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

      {/* Section Badges Modal */}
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
                    Completá todas las clases de cada sección en tu cuaderno para desbloquearlas.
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
                          {b.styleLineEmoji} {b.sectionTitle} · {b.done}/{b.total} clases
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

            <div
              className="mt-5 pt-4 border-t flex items-center justify-between gap-3"
              style={{ borderColor: 'var(--surface-border)' }}
            >
              <div className="text-xs font-semibold" style={{ color: 'var(--text-secondary)' }}>
                Tenés{' '}
                <span className="font-display font-bold" style={{ color: 'var(--text-primary)' }}>
                  🐟 {companion.coins} pescaditos
                </span>{' '}
                para gastar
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

      {/* Upcoming Variant Full-Size Preview Modal */}
      {selectedVariant && (
        <div
          className="fixed inset-0 z-50 bg-[#0d061c]/80 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setSelectedVariant(null)}
          role="dialog"
          aria-modal="true"
          aria-label={`Vista previa de ${selectedVariant.variant.code}: ${selectedVariant.variant.title}`}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="storybook-card w-full max-w-2xl max-h-[92vh] flex flex-col rounded-[2rem] border-2 border-dashed border-sky-400/50 shadow-2xl overflow-hidden animate-pop-bounce"
            style={{
              backgroundColor: 'var(--surface)',
              color: 'var(--text-primary)'
            }}
          >
            <div className="relative aspect-[4/3] max-h-[70vh] w-full bg-[#fffdf8] overflow-hidden shrink-0 flex items-center justify-center">
              <img
                src={selectedVariant.variant.coverImage}
                alt={selectedVariant.variant.title}
                className="w-full h-full object-contain"
              />

              <span className="absolute top-3.5 left-3.5 px-3 py-1 rounded-full storybook-glass border text-white text-xs sm:text-sm font-display font-bold tracking-wide shadow-lg">
                {selectedVariant.variant.code}
              </span>

              <button
                type="button"
                onClick={() => setSelectedVariant(null)}
                className="btn-tactile absolute top-3.5 right-3.5 p-2 rounded-2xl storybook-glass border text-white shadow-lg"
                aria-label="Cerrar vista previa"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="px-5 sm:px-6 py-4 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-3 min-w-0">
                <span className="text-3xl leading-none shrink-0" aria-hidden="true">
                  {selectedVariant.variant.emoji}
                </span>
                <div className="min-w-0">
                  <h2 className="font-display font-bold text-xl sm:text-2xl tracking-tight leading-tight">
                    {selectedVariant.variant.title}
                  </h2>
                  <p
                    className="text-xs sm:text-sm font-semibold mt-0.5 truncate"
                    style={{ color: 'var(--text-secondary)' }}
                  >
                    {selectedVariant.sectionCode} · {selectedVariant.sectionTitle}
                  </p>
                </div>
              </div>

              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-sky-500/15 border border-sky-400/35 text-sky-300 text-xs font-display font-bold shrink-0">
                <Clock className="w-3.5 h-3.5" />
                <span>Próximamente</span>
              </span>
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
