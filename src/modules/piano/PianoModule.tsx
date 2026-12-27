import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  Award,
  CheckCircle2,
  ChevronDown,
  Flame,
  Gamepad2,
  Gift,
  GraduationCap,
  Heart,
  Mic,
  Music,
  Play,
  Plus,
  Search,
  Settings,
  Sparkles,
  Star,
  Trash2,
  Volume2
} from 'lucide-react';
import type { ModuleProps } from '../../core/types';
import { MicStatus, micListener } from './audio/micListener';
import { pianoSynth } from './audio/pianoSynth';
import { ALL_LESSONS, COURSES, getNextLesson } from './data/curriculum';
import { CAT_MAP, ECONOMY, pickGreetingPhrase } from './data/rewardsCatalog';
import {
  addCustomSong,
  canAffordAnyLockedItem,
  computeBadges,
  deleteCustomSong,
  ensureRewards,
  equipRewardItem,
  getTotalStars,
  loadProfile,
  recordFreePlayVisit,
  recordGameResult,
  recordLessonResultWithRewards,
  recordTheoryCompletedWithRewards,
  saveProfile
} from './data/storage';
import { applyThemeToDocument } from './data/themes';
import { getTheoryForCourse } from './data/theory';
import { SONGBOOK_ENTRIES, SONGBOOK_GENRES, SongbookTier } from './data/songbook';
import {
  GameRewardSummary,
  Lesson,
  LessonRewardSummary,
  PitchDetection,
  PlayMode,
  ThemeId,
  TheoryRewardSummary,
  UserProfile,
  UserSettings
} from './types/music';
import { CatMascot } from './components/CatMascot';
import { FreePlayStage } from './components/FreePlayStage';
import { LessonCompletionResult, LessonPlayer } from './components/LessonPlayer';
import { MicCalibrationModal } from './components/MicCalibrationModal';
import { MidiImportModal } from './components/MidiImportModal';
import { NoteGame, NoteGameResult } from './components/NoteGame';
import { RewardsHubModal } from './components/RewardsHubModal';
import { SettingsModal } from './components/SettingsModal';
import { SongCoverArt } from './components/SongCoverArt';
import { TheoryClassModal } from './components/TheoryClassModal';

type AppScreen = 'home' | 'lesson' | 'game' | 'freeplay';
type MainMode = 'academia' | 'libre';
type SongFilter =
  | 'todas'
  | 'destacadas'
  | 'clasica'
  | 'pop'
  | 'cine-anime'
  | 'juegos-clasicos'
  | 'midi';
type RewardsTab = 'cats' | 'wardrobe' | 'magic' | 'badges';

const SONGBOOK_TIER_OPTIONS: Array<{
  id: SongbookTier;
  label: string;
  dot: string;
  bgVar: string;
  borderVar: string;
  textVar: string;
}> = [
  {
    id: 'facil',
    label: 'Fácil',
    dot: '🟢',
    bgVar: 'var(--badge-mint-bg)',
    borderVar: 'var(--badge-mint-border)',
    textVar: 'var(--badge-mint-text)'
  },
  {
    id: 'medio',
    label: 'Intermedio',
    dot: '🟡',
    bgVar: 'var(--badge-amber-bg)',
    borderVar: 'var(--badge-amber-border)',
    textVar: 'var(--badge-amber-text)'
  },
  {
    id: 'desafio',
    label: 'Difícil',
    dot: '🔴',
    bgVar: 'var(--badge-rose-bg)',
    borderVar: 'var(--badge-rose-border)',
    textVar: 'var(--badge-rose-text)'
  }
];

export function PianoModule({ onBackToAcademy, studentName }: Partial<ModuleProps> = {}) {
  const [profile, setProfile] = useState<UserProfile>(() => loadProfile());
  const profileRef = useRef<UserProfile>(profile);
  useEffect(() => {
    profileRef.current = profile;
  }, [profile]);

  const [screen, setScreen] = useState<AppScreen>('home');
  const [mainMode, setMainMode] = useState<MainMode>('academia');
  const [activeLesson, setActiveLesson] = useState<Lesson | null>(null);
  const [lessonInitialMode, setLessonInitialMode] = useState<PlayMode>('wait');
  const [activeTheoryCourseId, setActiveTheoryCourseId] = useState<string | null>(null);
  const [songFilter, setSongFilter] = useState<SongFilter>('todas');
  const [songSearch, setSongSearch] = useState('');
  const [defaultSongTier, setDefaultSongTier] = useState<SongbookTier>('facil');
  const [songTierOverrides, setSongTierOverrides] = useState<Record<string, SongbookTier>>({});
  const [micModalOpen, setMicModalOpen] = useState(false);
  const [midiModalOpen, setMidiModalOpen] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [rewardsOpen, setRewardsOpen] = useState(false);
  const [rewardsTab, setRewardsTab] = useState<RewardsTab>('cats');
  const [greetingSeed, setGreetingSeed] = useState(() => new Date().getDate());
  const [pettedRecently, setPettedRecently] = useState(false);
  const [expandedCourseIds, setExpandedCourseIds] = useState<Record<string, boolean>>({});

  const toggleCourseExpanded = useCallback((courseId: string) => {
    setExpandedCourseIds((prev) => ({ ...prev, [courseId]: !prev[courseId] }));
  }, []);

  const allCoursesExpanded = useMemo(
    () => COURSES.every((c) => Boolean(expandedCourseIds[c.id])),
    [expandedCourseIds]
  );

  const handleToggleAllCourses = useCallback(() => {
    setExpandedCourseIds((prev) => {
      const everyOpen = COURSES.every((c) => Boolean(prev[c.id]));
      if (everyOpen) return {};
      const next: Record<string, boolean> = {};
      for (const c of COURSES) next[c.id] = true;
      return next;
    });
  }, []);

  // Live microphone state shared across all screens
  const [micStatus, setMicStatus] = useState<MicStatus>('idle');
  const [micError, setMicError] = useState<string | undefined>(undefined);
  const [livePitch, setLivePitch] = useState<PitchDetection | null>(null);
  const [liveRms, setLiveRms] = useState<number>(0);
  const [lastTriggeredNote, setLastTriggeredNote] = useState<{
    midi: number;
    midis: number[];
    source: 'mic' | 'midi';
    seq: number;
  } | null>(null);
  const seqRef = useRef(0);
  const petToggleRef = useRef(0);
  const petTimerRef = useRef<number | null>(null);
  const userStoppedMicRef = useRef(false);

  const rewards = useMemo(() => ensureRewards(profile), [profile]);
  const equippedCat = CAT_MAP[rewards.equippedCatId] ?? CAT_MAP.lulu;

  // Apply selected theme to <html data-theme="...">
  useEffect(() => {
    applyThemeToDocument(rewards.equippedThemeId);
  }, [rewards.equippedThemeId]);

  // Keep student name in sync when edited from the Academy Hub
  useEffect(() => {
    if (studentName && studentName.trim() && studentName !== profile.settings.studentName) {
      setProfile((prev) => {
        const next: UserProfile = {
          ...prev,
          settings: { ...prev.settings, studentName: studentName.trim() }
        };
        saveProfile(next);
        return next;
      });
    }
  }, [studentName, profile.settings.studentName]);

  const handleExitToAcademy = useCallback(() => {
    micListener.stop();
    onBackToAcademy?.();
  }, [onBackToAcademy]);

  // Clean up pet animation timer
  useEffect(() => {
    return () => {
      if (petTimerRef.current !== null) {
        window.clearTimeout(petTimerRef.current);
      }
    };
  }, []);

  // Bind global micListener callbacks once & auto-start microphone by default
  useEffect(() => {
    micListener.setCallbacks({
      onStatusChange: (status, err) => {
        setMicStatus(status);
        setMicError(err);
      },
      onPitchFrame: (det, rms) => {
        setLivePitch(det);
        setLiveRms(rms);
      },
      onNotesTriggered: (midis, source) => {
        if (midis.length === 0) return;
        seqRef.current += 1;
        setLastTriggeredNote({ midi: midis[0], midis, source, seq: seqRef.current });
      }
    });

    // Auto-start mic on entry so Oli can play her real piano immediately
    if (!userStoppedMicRef.current && micListener.getStatus() === 'idle') {
      void micListener.start();
    }

    // Fallback: if Safari/Chrome waited for a user gesture before allowing mic/AudioContext,
    // activate automatically on the very first tap anywhere in Oli Piano
    const onFirstTap = () => {
      if (!userStoppedMicRef.current && micListener.getStatus() === 'idle') {
        pianoSynth.unlock();
        void micListener.start();
      }
    };
    window.addEventListener('pointerdown', onFirstTap, { passive: true });
    window.addEventListener('touchstart', onFirstTap, { passive: true });

    return () => {
      window.removeEventListener('pointerdown', onFirstTap);
      window.removeEventListener('touchstart', onFirstTap);
      micListener.stop();
    };
  }, []);

  // Sync sensitivity & noise floor with micListener
  useEffect(() => {
    micListener.setSensitivity(profile.settings.sensitivity, profile.settings.noiseFloor);
  }, [profile.settings.sensitivity, profile.settings.noiseFloor]);

  const commitProfile = useCallback((next: UserProfile) => {
    profileRef.current = next;
    setProfile(next);
  }, []);

  const updateSettings = useCallback(
    (patch: Partial<UserSettings>) => {
      const prev = profileRef.current;
      const next: UserProfile = {
        ...prev,
        settings: { ...prev.settings, ...patch }
      };
      saveProfile(next);
      commitProfile(next);
    },
    [commitProfile]
  );

  const handleUpdateProfile = useCallback(
    (next: UserProfile) => {
      saveProfile(next);
      commitProfile(next);
    },
    [commitProfile]
  );

  const handleSelectTheme = useCallback(
    (themeId: ThemeId) => {
      const next = equipRewardItem(profileRef.current, 'theme', themeId);
      commitProfile(next);
      applyThemeToDocument(themeId);
    },
    [commitProfile]
  );

  const openRewards = useCallback((tab: RewardsTab = 'cats') => {
    setRewardsTab(tab);
    setRewardsOpen(true);
  }, []);

  const handlePetCat = useCallback(() => {
    pianoSynth.unlock();
    const kind = petToggleRef.current % 2 === 0 ? 'purr' : 'meow';
    petToggleRef.current += 1;
    pianoSynth.playCatPurrOrMeow(kind, profileRef.current.settings.enableFeedbackSounds);
    setGreetingSeed((s) => s + 1);
    setPettedRecently(true);
    if (petTimerRef.current !== null) {
      window.clearTimeout(petTimerRef.current);
    }
    petTimerRef.current = window.setTimeout(() => {
      setPettedRecently(false);
      petTimerRef.current = null;
    }, 1100);
  }, []);

  const handleStartMic = useCallback(async () => {
    userStoppedMicRef.current = false;
    pianoSynth.unlock();
    return micListener.start();
  }, []);

  const handleStopMic = useCallback(() => {
    userStoppedMicRef.current = true;
    micListener.stop();
  }, []);

  const handleCalibrateNoise = useCallback(async () => {
    return micListener.calibrateNoiseFloor(1500);
  }, []);

  const ensureMicActiveOnGesture = useCallback(() => {
    if (!userStoppedMicRef.current && micListener.getStatus() === 'idle') {
      void micListener.start();
    }
  }, []);

  const openLesson = useCallback(
    (lesson: Lesson, mode: PlayMode = 'wait') => {
      pianoSynth.unlock();
      ensureMicActiveOnGesture();
      setLessonInitialMode(mode);
      setActiveLesson(lesson);
      setScreen('lesson');
    },
    [ensureMicActiveOnGesture]
  );

  const openFreePlay = useCallback(() => {
    pianoSynth.unlock();
    ensureMicActiveOnGesture();
    const { nextProfile } = recordFreePlayVisit(profileRef.current);
    commitProfile(nextProfile);
    setScreen('freeplay');
  }, [commitProfile, ensureMicActiveOnGesture]);

  // Synchronous reward callbacks using profileRef (avoids React 18 batching bug)
  const handleLessonComplete = useCallback(
    (result: LessonCompletionResult): LessonRewardSummary => {
      const lessonId = activeLesson?.id ?? 'unknown';
      const { nextProfile, summary } = recordLessonResultWithRewards(
        profileRef.current,
        lessonId,
        result.accuracy,
        result.maxStreak,
        result.notesHit,
        result.durationSeconds
      );
      commitProfile(nextProfile);
      return summary;
    },
    [activeLesson, commitProfile]
  );

  const handleCompleteTheory = useCallback(
    (courseId: string): TheoryRewardSummary => {
      const { nextProfile, summary } = recordTheoryCompletedWithRewards(
        profileRef.current,
        courseId
      );
      commitProfile(nextProfile);
      return summary;
    },
    [commitProfile]
  );

  const handleGameFinish = useCallback(
    (result: NoteGameResult): GameRewardSummary => {
      const { nextProfile, summary } = recordGameResult(
        profileRef.current,
        result.score,
        result.notesHit,
        result.durationSeconds
      );
      commitProfile(nextProfile);
      return summary;
    },
    [commitProfile]
  );

  const handleImportMidi = useCallback(
    (lesson: Lesson) => {
      const next = addCustomSong(profileRef.current, lesson);
      commitProfile(next);
      openLesson(lesson, 'wait');
    },
    [commitProfile, openLesson]
  );

  const handleDeleteCustomSong = useCallback(
    (songId: string) => {
      const next = deleteCustomSong(profileRef.current, songId);
      commitProfile(next);
    },
    [commitProfile]
  );

  const totalStars = useMemo(() => getTotalStars(profile), [profile]);
  const badges = useMemo(() => computeBadges(profile), [profile]);
  const unlockedBadgesCount = badges.filter((b) => b.unlocked).length;
  const canAffordNewItem = useMemo(() => canAffordAnyLockedItem(profile), [profile]);
  const completedLessonsCount = useMemo(
    () => ALL_LESSONS.filter((l) => (profile.progress[l.id]?.stars ?? 0) > 0).length,
    [profile.progress]
  );

  // Daily goal progress percentage (1 lesson OR 20 notes)
  const dailyPct = useMemo(() => {
    if (rewards.dailyGoal.claimed) return 100;
    const lessonPct =
      (rewards.dailyGoal.lessonsCompleted / ECONOMY.DAILY_GOAL_LESSONS_TARGET) * 100;
    const notesPct = (rewards.dailyGoal.notesHit / ECONOMY.DAILY_GOAL_NOTES_TARGET) * 100;
    return Math.min(100, Math.round(Math.max(lessonPct, notesPct)));
  }, [rewards.dailyGoal]);

  // Recommend next uncompleted lesson for Olivia's Academia hero card
  const recommendedLesson = useMemo(() => {
    return ALL_LESSONS.find((l) => (profile.progress[l.id]?.stars ?? 0) === 0) ?? ALL_LESSONS[0];
  }, [profile.progress]);

  const recommendedCourse = useMemo(() => {
    return COURSES.find((c) => c.id === recommendedLesson.courseId) ?? COURSES[0];
  }, [recommendedLesson.courseId]);

  const needsRecommendedTheory = !profile.completedTheoryIds.includes(recommendedCourse.id);

  // Songbook for LIBRE mode: 40 curated repertoire songs (3 tiers each) + custom MIDI
  const orderedSongbookEntries = useMemo(() => {
    const featured = SONGBOOK_ENTRIES.filter((entry) => entry.featured);
    const others = SONGBOOK_ENTRIES.filter((entry) => !entry.featured);
    return [...featured, ...others];
  }, []);

  const filteredSongbookEntries = useMemo(() => {
    if (songFilter === 'midi') return [];
    const query = songSearch.trim().toLowerCase();
    const genreLabelMap = new Map(SONGBOOK_GENRES.map((g) => [g.id, g.label]));

    return orderedSongbookEntries.filter((entry) => {
      if (songFilter === 'destacadas' && !entry.featured) return false;
      if (
        songFilter !== 'todas' &&
        songFilter !== 'destacadas' &&
        entry.genre !== songFilter
      ) {
        return false;
      }

      if (query) {
        const genreLabel = genreLabelMap.get(entry.genre) ?? '';
        const hay = `${entry.title} ${entry.artist} ${entry.description} ${genreLabel}`.toLowerCase();
        if (!hay.includes(query)) return false;
      }
      return true;
    });
  }, [orderedSongbookEntries, songFilter, songSearch]);

  const filteredCustomSongs = useMemo(() => {
    if (songFilter !== 'todas' && songFilter !== 'midi') return [];
    const query = songSearch.trim().toLowerCase();
    return profile.customSongs.filter((song) => {
      if (!query) return true;
      const hay = `${song.title} ${song.subtitle} ${song.description}`.toLowerCase();
      return hay.includes(query);
    });
  }, [profile.customSongs, songFilter, songSearch]);

  const handleSelectDefaultSongTier = useCallback((tier: SongbookTier) => {
    setDefaultSongTier(tier);
    setSongTierOverrides({});
  }, []);

  const activeTheoryModule = activeTheoryCourseId ? getTheoryForCourse(activeTheoryCourseId) ?? null : null;
  const activeTheoryFirstLesson = useMemo(() => {
    if (!activeTheoryCourseId) return undefined;
    return COURSES.find((c) => c.id === activeTheoryCourseId)?.lessons[0];
  }, [activeTheoryCourseId]);

  const sharedMicModal = (
    <MicCalibrationModal
      open={micModalOpen}
      onClose={() => setMicModalOpen(false)}
      micStatus={micStatus}
      micError={micError}
      livePitch={livePitch}
      liveRms={liveRms}
      settings={profile.settings}
      catId={rewards.equippedCatId}
      accessories={rewards.equippedAccessories}
      onStartMic={handleStartMic}
      onStopMic={handleStopMic}
      onCalibrateNoise={handleCalibrateNoise}
      onUpdateSettings={updateSettings}
    />
  );

  const sharedRewardsModal = rewardsOpen ? (
    <RewardsHubModal
      profile={profile}
      onUpdateProfile={handleUpdateProfile}
      onClose={() => setRewardsOpen(false)}
      initialTab={rewardsTab}
    />
  ) : null;

  // Active full-screen modes
  if (screen === 'lesson' && activeLesson) {
    return (
      <>
        <LessonPlayer
          lesson={activeLesson}
          nextLesson={getNextLesson(activeLesson.id)}
          initialPlayMode={lessonInitialMode}
          settings={profile.settings}
          micStatus={micStatus}
          micError={micError}
          livePitch={livePitch}
          liveRms={liveRms}
          lastTriggeredNote={lastTriggeredNote}
          catId={rewards.equippedCatId}
          accessories={rewards.equippedAccessories}
          keyEffectId={rewards.equippedEffectId}
          onUpdateSettings={updateSettings}
          onOpenMicModal={() => setMicModalOpen(true)}
          onStartMicQuick={handleStartMic}
          onOpenRewards={() => {
            setScreen('home');
            openRewards('cats');
          }}
          onComplete={handleLessonComplete}
          onSelectLesson={(next) => openLesson(next, 'wait')}
          onBack={() => setScreen('home')}
        />
        {sharedMicModal}
        {sharedRewardsModal}
      </>
    );
  }

  if (screen === 'game') {
    return (
      <>
        <NoteGame
          settings={profile.settings}
          micStatus={micStatus}
          livePitch={livePitch}
          lastTriggeredNote={lastTriggeredNote}
          bestScore={profile.gameBestScore}
          catId={rewards.equippedCatId}
          accessories={rewards.equippedAccessories}
          keyEffectId={rewards.equippedEffectId}
          onOpenMicModal={() => setMicModalOpen(true)}
          onOpenRewards={() => {
            setScreen('home');
            openRewards('cats');
          }}
          onFinish={handleGameFinish}
          onBack={() => setScreen('home')}
        />
        {sharedMicModal}
        {sharedRewardsModal}
      </>
    );
  }

  if (screen === 'freeplay') {
    return (
      <>
        <FreePlayStage
          settings={profile.settings}
          micStatus={micStatus}
          livePitch={livePitch}
          lastTriggeredNote={lastTriggeredNote}
          catId={rewards.equippedCatId}
          accessories={rewards.equippedAccessories}
          keyEffectId={rewards.equippedEffectId}
          onPetCat={handlePetCat}
          onOpenMicModal={() => setMicModalOpen(true)}
          onBack={() => setScreen('home')}
        />
        {sharedMicModal}
        {sharedRewardsModal}
      </>
    );
  }

  // HOME DASHBOARD ("Mundo Michi Pastel" — Theme-aware across all 5 themes!)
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
                onClick={handleExitToAcademy}
                className="flex items-center gap-1.5 px-3 py-2 rounded-2xl border font-extrabold text-xs sm:text-sm transition-all hover:scale-105"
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
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-purple-400 via-fuchsia-400 to-pink-400 flex items-center justify-center shadow-tactile-lila border-2 border-white/70 overflow-visible">
              <CatMascot
                catId={rewards.equippedCatId}
                accessories={rewards.equippedAccessories}
                mood={pettedRecently ? 'happy' : 'idle'}
                size="xs"
                label={`Logo ${equippedCat.name}`}
              />
            </div>
            <div>
              <div className="font-display font-bold text-xl sm:text-2xl tracking-tight leading-none">
                Simply{' '}
                <span className="bg-gradient-to-r from-purple-500 via-fuchsia-400 to-pink-500 bg-clip-text text-transparent">
                  {profile.settings.studentName}
                </span>
              </div>
              <div
                className="text-xs font-bold mt-0.5"
                style={{ color: 'var(--text-secondary)' }}
              >
                🐾 Piano mágico con {equippedCat.name}
              </div>
            </div>
          </div>

          {/* Stats + Refugio Pescaditos + Mic + Settings */}
          <div className="flex flex-wrap items-center gap-2">
            {/* Pescaditos / Refugio CTA */}
            <button
              type="button"
              onClick={() => openRewards('cats')}
              className="btn-tactile relative flex items-center gap-1.5 px-3.5 py-2 rounded-2xl bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-400 hover:to-pink-400 text-white border-purple-700 font-display font-bold text-xs sm:text-sm shadow-tactile-lila"
              title="Abrir El Refugio de Gatitos"
            >
              <span>🐟 {rewards.coins}</span>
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

            {/* Estrellas & Medallas */}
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
              <Award className="w-4 h-4 text-amber-500" />
              <span>⭐ {totalStars.earned}</span>
              <span className="hidden lg:inline opacity-80">
                · {unlockedBadgesCount}/{badges.length}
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
            >
              <Flame className="w-4 h-4 text-orange-500" />
              <span>
                {profile.streakDays} {profile.streakDays === 1 ? 'día' : 'días'}
              </span>
            </div>

            {/* Micrófono */}
            <button
              type="button"
              onClick={() => setMicModalOpen(true)}
              className={`btn-tactile px-3.5 py-2 rounded-2xl font-display font-bold text-xs sm:text-sm flex items-center gap-1.5 border ${
                micStatus === 'listening'
                  ? 'bg-emerald-500 text-white border-emerald-700 shadow-sm'
                  : 'bg-sky-500 hover:bg-sky-400 text-white border-sky-700 shadow-sm'
              }`}
            >
              <Mic className="w-4 h-4" />
              <span className="hidden sm:inline">
                {micStatus === 'listening' ? 'Micrófono Listo' : 'Conectar Micrófono'}
              </span>
              <span className="sm:hidden">{micStatus === 'listening' ? 'Mic OK' : 'Mic'}</span>
            </button>

            {/* Ajustes */}
            <button
              type="button"
              onClick={() => setSettingsOpen(true)}
              className="btn-tactile p-2.5 rounded-2xl border"
              style={{
                backgroundColor: 'var(--surface)',
                borderColor: 'var(--surface-border)',
                color: 'var(--text-primary)'
              }}
              aria-label="Ajustes"
              title="Ajustes y temas"
            >
              <Settings className="w-5 h-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-8 py-5 space-y-6">
        {/* TOP HERO: Interactive Cat Companion + Misión Diaria Suave */}
        <section className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          {/* Cat Companion Greeting Card */}
          <div
            className="lg:col-span-2 surface-card relative overflow-hidden rounded-3xl border-2 p-4 sm:p-5 flex flex-col sm:flex-row items-center gap-4"
            style={{
              backgroundColor: 'var(--surface)',
              borderColor: 'var(--surface-border)'
            }}
          >
            <div className="relative shrink-0 flex flex-col items-center">
              <CatMascot
                catId={rewards.equippedCatId}
                accessories={rewards.equippedAccessories}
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

            <div className="flex-1 text-center sm:text-left min-w-0 space-y-3">
              {/* Cute Speech Bubble */}
              <div
                className="relative rounded-2xl px-4 py-3 border"
                style={{
                  backgroundColor: 'var(--surface-muted)',
                  borderColor: 'var(--surface-border)'
                }}
              >
                <p className="font-display font-semibold text-base sm:text-lg leading-snug">
                  {pettedRecently
                    ? `¡Prrr~ 💖 ¡Gracias por las caricias, ${profile.settings.studentName}!`
                    : pickGreetingPhrase(profile.settings.studentName, greetingSeed)}
                </p>
                <p
                  className="text-xs font-semibold mt-1"
                  style={{ color: 'var(--text-secondary)' }}
                >
                  Tocá a {equippedCat.name} para hacerle mimos o visitá el Refugio para vestirla.
                </p>
              </div>

              <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2">
                <button
                  type="button"
                  onClick={() => openRewards('cats')}
                  className="btn-tactile px-4 py-2 rounded-2xl bg-gradient-to-r from-purple-500 to-fuchsia-500 hover:from-purple-400 hover:to-fuchsia-400 text-white border-purple-700 font-display font-bold text-xs sm:text-sm flex items-center gap-1.5 shadow-tactile-lila"
                >
                  <Gift className="w-4 h-4" />
                  Refugio de Gatitos
                  {canAffordNewItem && (
                    <span className="ml-1 px-1.5 py-0.5 rounded-full bg-amber-300 text-purple-950 text-[10px] font-black">
                      ¡Nuevo!
                    </span>
                  )}
                </button>
                <button
                  type="button"
                  onClick={() => openRewards('wardrobe')}
                  className="btn-tactile px-3.5 py-2 rounded-2xl border font-display font-bold text-xs sm:text-sm flex items-center gap-1.5"
                  style={{
                    backgroundColor: 'var(--pill-bg)',
                    borderColor: 'var(--pill-border)',
                    color: 'var(--pill-text)'
                  }}
                >
                  <Heart className="w-3.5 h-3.5 text-pink-500" />
                  Vestidor y Temas
                </button>
              </div>
            </div>
          </div>

          {/* Gentle Daily Mission Card */}
          <div
            className="surface-card rounded-3xl border-2 p-4 sm:p-5 flex flex-col justify-between gap-3"
            style={{
              backgroundColor: 'var(--surface)',
              borderColor: 'var(--surface-border)'
            }}
          >
            <div className="flex items-start justify-between gap-2">
              <div>
                <span
                  className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-display font-bold border"
                  style={{
                    backgroundColor: rewards.dailyGoal.claimed
                      ? 'var(--badge-mint-bg)'
                      : 'var(--pill-bg)',
                    borderColor: rewards.dailyGoal.claimed
                      ? 'var(--badge-mint-border)'
                      : 'var(--pill-border)',
                    color: rewards.dailyGoal.claimed ? 'var(--badge-mint-text)' : 'var(--pill-text)'
                  }}
                >
                  {rewards.dailyGoal.claimed ? '🎉 ¡Completada!' : '🌟 Misión del Día'}
                </span>
                <h2 className="font-display font-bold text-base sm:text-lg mt-1.5 leading-tight">
                  {rewards.dailyGoal.claimed
                    ? `¡Qué orgullo, ${profile.settings.studentName}!`
                    : 'Un ratito de música hoy'}
                </h2>
              </div>
              <span
                className="px-2.5 py-1 rounded-xl border font-display font-bold text-xs shrink-0"
                style={{
                  backgroundColor: 'var(--badge-amber-bg)',
                  borderColor: 'var(--badge-amber-border)',
                  color: 'var(--badge-amber-text)'
                }}
              >
                +{ECONOMY.DAILY_GOAL_BONUS} 🐟
              </span>
            </div>

            <div className="space-y-2">
              <div
                className="w-full h-3.5 rounded-full overflow-hidden border"
                style={{
                  backgroundColor: 'var(--surface-muted)',
                  borderColor: 'var(--surface-border)'
                }}
              >
                <div
                  className="h-full rounded-full transition-all duration-500"
                  style={{
                    width: `${dailyPct}%`,
                    background: rewards.dailyGoal.claimed
                      ? 'linear-gradient(90deg, #10b981 0%, #34d399 100%)'
                      : 'linear-gradient(90deg, #a855f7 0%, #ec4899 60%, #fbbf24 100%)'
                  }}
                />
              </div>
              <div
                className="flex items-center justify-between text-xs font-bold"
                style={{ color: 'var(--text-secondary)' }}
              >
                <span>
                  {rewards.dailyGoal.claimed
                    ? '¡Ganaste tu cofre diario! 💖'
                    : `🎵 ${rewards.dailyGoal.lessonsCompleted}/${ECONOMY.DAILY_GOAL_LESSONS_TARGET} canción · 🎹 ${Math.min(
                        ECONOMY.DAILY_GOAL_NOTES_TARGET,
                        rewards.dailyGoal.notesHit
                      )}/${ECONOMY.DAILY_GOAL_NOTES_TARGET} notas`}
                </span>
                <span className="font-display font-bold">{dailyPct}%</span>
              </div>
            </div>
          </div>
        </section>

        {/* TWO MAIN SECTIONS SELECTOR: ACADEMIA vs LIBRE */}
        <section className="grid grid-cols-1 sm:grid-cols-2 gap-3.5" aria-label="Elegir modo">
          <button
            type="button"
            onClick={() => setMainMode('academia')}
            className={`btn-tactile relative overflow-hidden text-left p-5 rounded-3xl border-2 transition-all ${
              mainMode === 'academia'
                ? 'bg-gradient-to-br from-purple-500 via-violet-500 to-fuchsia-500 border-purple-700 text-white shadow-tactile-lila'
                : 'surface-card hover:scale-[1.01]'
            }`}
            style={
              mainMode === 'academia'
                ? undefined
                : {
                    backgroundColor: 'var(--surface)',
                    borderColor: 'var(--surface-border)',
                    color: 'var(--text-primary)'
                  }
            }
          >
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-3.5">
                <div
                  className={`w-13 h-13 p-1.5 rounded-2xl flex items-center justify-center shrink-0 ${
                    mainMode === 'academia' ? 'bg-white/25 backdrop-blur' : ''
                  }`}
                  style={
                    mainMode === 'academia'
                      ? undefined
                      : {
                          backgroundColor: 'var(--accent-primary-soft)',
                          color: 'var(--accent-primary)'
                        }
                  }
                >
                  <CatMascot
                    catId={rewards.equippedCatId}
                    accessories={rewards.equippedAccessories}
                    mood="teacher"
                    size="xs"
                    label="Academia"
                  />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-xl sm:text-2xl font-display font-bold tracking-tight">
                      ACADEMIA
                    </span>
                    {mainMode === 'academia' && (
                      <span className="px-2.5 py-0.5 rounded-full bg-white/25 text-white text-[10px] font-display font-bold uppercase">
                        Activo
                      </span>
                    )}
                  </div>
                  <p
                    className="text-xs sm:text-sm font-semibold mt-0.5"
                    style={
                      mainMode === 'academia'
                        ? { color: 'rgba(255,255,255,0.92)' }
                        : { color: 'var(--text-secondary)' }
                    }
                  >
                    Paso a paso por niveles: teoría, postura, lectura y canciones
                  </p>
                </div>
              </div>
            </div>
            <div className="mt-3.5 flex flex-wrap items-center gap-2 text-[11px] font-extrabold">
              <span
                className={`px-2.5 py-1 rounded-full ${
                  mainMode === 'academia' ? 'bg-black/15 text-white' : ''
                }`}
                style={
                  mainMode === 'academia'
                    ? undefined
                    : {
                        backgroundColor: 'var(--pill-bg)',
                        color: 'var(--pill-text)'
                      }
                }
              >
                📖 {profile.completedTheoryIds.length}/{COURSES.length} clases de teoría
              </span>
              <span
                className={`px-2.5 py-1 rounded-full ${
                  mainMode === 'academia' ? 'bg-black/15 text-white' : ''
                }`}
                style={
                  mainMode === 'academia'
                    ? undefined
                    : {
                        backgroundColor: 'var(--pill-bg)',
                        color: 'var(--pill-text)'
                      }
                }
              >
                🎹 {completedLessonsCount}/{ALL_LESSONS.length} lecciones
              </span>
            </div>
          </button>

          <button
            type="button"
            onClick={() => setMainMode('libre')}
            className={`btn-tactile relative overflow-hidden text-left p-5 rounded-3xl border-2 transition-all ${
              mainMode === 'libre'
                ? 'bg-gradient-to-br from-pink-500 via-fuchsia-500 to-purple-500 border-pink-700 text-white shadow-tactile-pink'
                : 'surface-card hover:scale-[1.01]'
            }`}
            style={
              mainMode === 'libre'
                ? undefined
                : {
                    backgroundColor: 'var(--surface)',
                    borderColor: 'var(--surface-border)',
                    color: 'var(--text-primary)'
                  }
            }
          >
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-3.5">
                <div
                  className={`w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 ${
                    mainMode === 'libre' ? 'bg-white/25 text-white backdrop-blur' : ''
                  }`}
                  style={
                    mainMode === 'libre'
                      ? undefined
                      : {
                          backgroundColor: 'var(--accent-secondary-soft)',
                          color: 'var(--accent-secondary)'
                        }
                  }
                >
                  <Music className="w-7 h-7" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-xl sm:text-2xl font-display font-bold tracking-tight">
                      LIBRE
                    </span>
                    {mainMode === 'libre' && (
                      <span className="px-2.5 py-0.5 rounded-full bg-white/25 text-white text-[10px] font-display font-bold uppercase">
                        Activo
                      </span>
                    )}
                  </div>
                  <p
                    className="text-xs sm:text-sm font-semibold mt-0.5"
                    style={
                      mainMode === 'libre'
                        ? { color: 'rgba(255,255,255,0.92)' }
                        : { color: 'var(--text-secondary)' }
                    }
                  >
                    Cancionero completo con tus temas favoritos + Piano Libre y MIDI
                  </p>
                </div>
              </div>
            </div>
            <div className="mt-3.5 flex flex-wrap items-center gap-2 text-[11px] font-extrabold">
              <span
                className={`px-2.5 py-1 rounded-full ${
                  mainMode === 'libre' ? 'bg-black/15 text-white' : ''
                }`}
                style={
                  mainMode === 'libre'
                    ? undefined
                    : {
                        backgroundColor: 'var(--pill-bg)',
                        color: 'var(--pill-text)'
                      }
                }
              >
                🎵 {SONGBOOK_ENTRIES.length} canciones · 3 niveles
              </span>
              <span
                className={`px-2.5 py-1 rounded-full ${
                  mainMode === 'libre' ? 'bg-black/15 text-white' : ''
                }`}
                style={
                  mainMode === 'libre'
                    ? undefined
                    : {
                        backgroundColor: 'var(--pill-bg)',
                        color: 'var(--pill-text)'
                      }
                }
              >
                🌊 River Flows · 🎻 Danse Macabre · 🎹 Piano Libre
              </span>
            </div>
          </button>
        </section>

        {/* ============================================================ */}
        {/* MODE 1: ACADEMIA (GUIDED LEVELS + THEORY CLASSES + NOTE GAME) */}
        {/* ============================================================ */}
        {mainMode === 'academia' && (
          <div className="space-y-6 pb-10">
            {/* Teacher Guided Next Step Banner + Side Tools */}
            <section className="grid grid-cols-1 lg:grid-cols-3 gap-4">
              <div
                className="lg:col-span-2 surface-card relative overflow-hidden rounded-3xl border-2 p-5 sm:p-6 flex flex-col justify-between gap-4"
                style={{
                  backgroundColor: 'var(--surface)',
                  borderColor: 'var(--surface-border)'
                }}
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="min-w-0">
                    <span
                      className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border text-xs font-display font-bold"
                      style={{
                        backgroundColor: 'var(--pill-bg)',
                        borderColor: 'var(--pill-border)',
                        color: 'var(--pill-text)'
                      }}
                    >
                      <Sparkles className="w-3.5 h-3.5" />
                      Profe {equippedCat.name} · Siguiente paso en {recommendedCourse.title}
                    </span>
                    <h1 className="font-display font-bold text-xl sm:text-2xl mt-3 leading-tight">
                      {needsRecommendedTheory
                        ? `🎹 Teoría en el Piano · Nivel ${recommendedCourse.order}`
                        : `${recommendedLesson.emoji ?? '🎹'} ${recommendedLesson.title}`}
                    </h1>
                    <p
                      className="text-sm mt-1.5 max-w-xl font-semibold"
                      style={{ color: 'var(--text-secondary)' }}
                    >
                      {needsRecommendedTheory
                        ? `Practicá directo en el piano (+${ECONOMY.THEORY_FIRST_COMPLETE_COINS} 🐟).`
                        : recommendedLesson.description}
                    </p>
                  </div>

                  <div className="hidden sm:block shrink-0">
                    <CatMascot
                      catId={rewards.equippedCatId}
                      accessories={rewards.equippedAccessories}
                      mood="teacher"
                      size="md"
                      label={`Profe ${equippedCat.name}`}
                    />
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2.5">
                  {needsRecommendedTheory ? (
                    <>
                      <button
                        type="button"
                        onClick={() => setActiveTheoryCourseId(recommendedCourse.id)}
                        className="btn-tactile px-5 py-3 rounded-2xl bg-gradient-to-r from-purple-500 to-fuchsia-500 hover:from-purple-400 hover:to-fuchsia-400 text-white border-purple-700 font-display font-bold text-sm sm:text-base shadow-tactile-lila flex items-center gap-2"
                      >
                        <Play className="w-5 h-5 fill-white" />
                        Practicar Teoría
                      </button>
                      <button
                        type="button"
                        onClick={() => openLesson(recommendedLesson, 'wait')}
                        className="btn-tactile px-4 py-3 rounded-2xl border font-display font-bold text-sm flex items-center gap-2"
                        style={{
                          backgroundColor: 'var(--surface-muted)',
                          borderColor: 'var(--surface-border)',
                          color: 'var(--text-primary)'
                        }}
                      >
                        <Music className="w-4 h-4" />
                        Ir a canciones
                      </button>
                    </>
                  ) : (
                    <>
                      <button
                        type="button"
                        onClick={() => openLesson(recommendedLesson, 'wait')}
                        className="btn-tactile px-5 py-3 rounded-2xl bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-400 hover:to-pink-400 text-white border-purple-700 font-display font-bold text-sm sm:text-base shadow-tactile-lila flex items-center gap-2"
                      >
                        <Play className="w-5 h-5 fill-white" />
                        Continuar Lección
                      </button>
                      <button
                        type="button"
                        onClick={() => setActiveTheoryCourseId(recommendedCourse.id)}
                        className="btn-tactile px-4 py-3 rounded-2xl border font-display font-bold text-sm flex items-center gap-2"
                        style={{
                          backgroundColor: 'var(--pill-bg)',
                          borderColor: 'var(--pill-border)',
                          color: 'var(--pill-text)'
                        }}
                      >
                        <Music className="w-4 h-4" />
                        Practicar Teoría
                      </button>
                    </>
                  )}
                </div>
              </div>

              {/* Side Academia Tools: Note Reading Game + Medallas */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-3">
                <button
                  type="button"
                  onClick={() => {
                    pianoSynth.unlock();
                    ensureMicActiveOnGesture();
                    setScreen('game');
                  }}
                  className="btn-tactile surface-card p-4 rounded-3xl border-2 text-left flex items-center gap-3.5 transition-all group hover:scale-[1.01]"
                  style={{
                    backgroundColor: 'var(--surface)',
                    borderColor: 'var(--surface-border)'
                  }}
                >
                  <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-amber-400 to-orange-500 text-white flex items-center justify-center shrink-0 shadow-sm group-hover:scale-105 transition-transform">
                    <Gamepad2 className="w-6 h-6" />
                  </div>
                  <div>
                    <div className="font-display font-bold text-sm sm:text-base">
                      Juego: ¿Dónde está la nota?
                    </div>
                    <div
                      className="text-xs font-semibold"
                      style={{ color: 'var(--text-secondary)' }}
                    >
                      Entrená lectura y ganá 🐟 · Récord {profile.gameBestScore} pts
                    </div>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => openRewards('badges')}
                  className="btn-tactile surface-card p-4 rounded-3xl border-2 text-left flex items-center gap-3.5 transition-all group hover:scale-[1.01]"
                  style={{
                    backgroundColor: 'var(--surface)',
                    borderColor: 'var(--surface-border)'
                  }}
                >
                  <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-emerald-400 to-teal-500 text-white flex items-center justify-center shrink-0 shadow-sm group-hover:scale-105 transition-transform">
                    <Award className="w-6 h-6" />
                  </div>
                  <div>
                    <div className="font-display font-bold text-sm sm:text-base">
                      Medallas y Premios de {profile.settings.studentName}
                    </div>
                    <div
                      className="text-xs font-semibold"
                      style={{ color: 'var(--text-secondary)' }}
                    >
                      {unlockedBadgesCount}/{badges.length} medallas · ⭐ {totalStars.earned}/
                      {totalStars.max}
                    </div>
                  </div>
                </button>
              </div>
            </section>

            {/* 6 Progressive Academy Levels (Collapsible Accordions) */}
            <div className="space-y-3.5">
              <div className="flex flex-wrap items-center justify-between gap-2 px-1">
                <div className="flex items-center gap-2">
                  <h2 className="font-display font-bold text-base sm:text-lg">
                    🎓 Niveles de la Academia
                  </h2>
                  <span
                    className="px-2.5 py-0.5 rounded-full text-[11px] font-display font-bold border"
                    style={{
                      backgroundColor: 'var(--pill-bg)',
                      borderColor: 'var(--pill-border)',
                      color: 'var(--pill-text)'
                    }}
                  >
                    {COURSES.length} niveles · tocá uno para abrir
                  </span>
                </div>
                <button
                  type="button"
                  onClick={handleToggleAllCourses}
                  className="btn-tactile px-3 py-1.5 rounded-2xl border font-display font-bold text-xs flex items-center gap-1.5 transition-all hover:opacity-90"
                  style={{
                    backgroundColor: 'var(--surface)',
                    borderColor: 'var(--surface-border)',
                    color: 'var(--text-primary)'
                  }}
                >
                  <ChevronDown
                    className={`w-3.5 h-3.5 transition-transform duration-200 ${
                      allCoursesExpanded ? 'rotate-180' : ''
                    }`}
                  />
                  {allCoursesExpanded ? 'Cerrar todos' : 'Abrir todos'}
                </button>
              </div>

              {COURSES.map((course) => {
                const courseStars = course.lessons.reduce(
                  (acc, l) => acc + (profile.progress[l.id]?.stars ?? 0),
                  0
                );
                const maxCourseStars = course.lessons.length * 3;
                const theory = getTheoryForCourse(course.id);
                const theoryDone = profile.completedTheoryIds.includes(course.id);
                const doneLessons = course.lessons.filter(
                  (l) => (profile.progress[l.id]?.stars ?? 0) > 0
                ).length;
                const totalItems = course.lessons.length + (theory ? 1 : 0);
                const completedItems = doneLessons + (theoryDone ? 1 : 0);
                const progressPct = Math.round((completedItems / Math.max(1, totalItems)) * 100);
                const isExpanded = Boolean(expandedCourseIds[course.id]);

                return (
                  <section
                    key={course.id}
                    className="surface-card rounded-3xl border-2 overflow-hidden transition-all"
                    style={{
                      backgroundColor: 'var(--surface)',
                      borderColor: 'var(--surface-border)'
                    }}
                  >
                    {/* Clickable Collapsible Level Header */}
                    <button
                      type="button"
                      onClick={() => toggleCourseExpanded(course.id)}
                      aria-expanded={isExpanded}
                      className={`w-full text-left px-5 sm:px-6 py-4 bg-gradient-to-r ${course.gradient} flex flex-wrap items-center justify-between gap-3 text-white transition-all hover:brightness-105 focus:outline-none focus-visible:ring-2 focus-visible:ring-white/80`}
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <span className="w-11 h-11 rounded-2xl bg-white/25 backdrop-blur flex items-center justify-center text-2xl shadow-sm shrink-0">
                          {course.badgeEmoji}
                        </span>
                        <div className="min-w-0">
                          <div className="flex flex-wrap items-center gap-2">
                            <h2 className="text-lg sm:text-xl font-display font-bold leading-tight drop-shadow-sm">
                              {course.title}
                            </h2>
                            {theory && (
                              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-black/25 backdrop-blur-sm text-[10px] font-display font-bold text-white/95">
                                {theoryDone ? '✓ Teoría lista' : '🎹 Teoría'}
                              </span>
                            )}
                          </div>
                          <p className="text-xs sm:text-sm text-white/90 font-semibold">
                            {course.description}
                          </p>
                        </div>
                      </div>

                      <div className="flex flex-wrap items-center gap-2">
                        {/* Visual progress bar inside level header */}
                        <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-black/20 backdrop-blur-sm">
                          <div className="w-16 sm:w-24 h-2 rounded-full bg-white/25 overflow-hidden">
                            <div
                              className="h-full rounded-full bg-white transition-all duration-500"
                              style={{ width: `${progressPct}%` }}
                            />
                          </div>
                          <span className="font-display font-bold text-xs">{progressPct}%</span>
                        </div>
                        <div className="px-3 py-1.5 rounded-full bg-black/20 backdrop-blur-sm font-display font-bold text-xs sm:text-sm flex items-center gap-1.5">
                          <Star className="w-4 h-4 fill-amber-300 text-amber-300" />
                          {courseStars} / {maxCourseStars}
                        </div>
                        <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/20 backdrop-blur-sm font-display font-bold text-xs">
                          <span>{isExpanded ? 'Ocultar' : `Ver ${totalItems} clases`}</span>
                          <ChevronDown
                            className={`w-4 h-4 transition-transform duration-200 ${
                              isExpanded ? 'rotate-180' : ''
                            }`}
                          />
                        </span>
                      </div>
                    </button>

                    {isExpanded && (
                      <div className="p-4 sm:p-5 space-y-4">
                        {/* Interactive Piano Theory Card */}
                        {theory && (
                          <button
                            type="button"
                            onClick={() => setActiveTheoryCourseId(course.id)}
                            className="btn-tactile w-full p-4 rounded-2xl border-2 text-left flex flex-wrap sm:flex-nowrap items-center justify-between gap-3 transition-all"
                            style={{
                              backgroundColor: theoryDone
                                ? 'rgba(16, 185, 129, 0.1)'
                                : 'var(--surface-muted)',
                              borderColor: theoryDone
                                ? 'rgba(16, 185, 129, 0.45)'
                                : 'var(--pill-border)'
                            }}
                          >
                            <div className="flex items-center gap-3.5 min-w-0">
                              <div
                                className="w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 border"
                                style={{
                                  backgroundColor: 'var(--surface)',
                                  borderColor: 'var(--surface-border)'
                                }}
                              >
                                <CatMascot
                                  catId={rewards.equippedCatId}
                                  accessories={rewards.equippedAccessories}
                                  mood={theoryDone ? 'happy' : 'teacher'}
                                  size="xs"
                                  label="Teoría en el piano"
                                />
                              </div>
                              <div className="min-w-0">
                                <div className="flex flex-wrap items-center gap-2">
                                  <span
                                    className="text-[11px] font-display font-bold uppercase tracking-wide flex items-center gap-1"
                                    style={{ color: 'var(--accent-primary)' }}
                                  >
                                    <GraduationCap className="w-3.5 h-3.5" />
                                    Teoría en el Piano · {theory.exercises.length} ejercicios
                                  </span>
                                  {theoryDone ? (
                                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-500/20 text-[var(--accent-mint)] text-[10px] font-black">
                                      <CheckCircle2 className="w-3 h-3" /> Completada
                                    </span>
                                  ) : (
                                    <span
                                      className="px-2 py-0.5 rounded-full border text-[10px] font-display font-bold"
                                      style={{
                                        backgroundColor: 'var(--badge-amber-bg)',
                                        borderColor: 'var(--badge-amber-border)',
                                        color: 'var(--badge-amber-text)'
                                      }}
                                    >
                                      +{ECONOMY.THEORY_FIRST_COMPLETE_COINS} 🐟
                                    </span>
                                  )}
                                </div>
                                <h3 className="font-display font-bold text-sm sm:text-base mt-0.5">
                                  {theory.emoji} {theory.title}
                                </h3>
                                <p
                                  className="text-xs font-extrabold mt-0.5 tracking-wide"
                                  style={{ color: 'var(--text-secondary)' }}
                                >
                                  {theory.symbolSummary}
                                </p>
                              </div>
                            </div>

                            <span
                              className={`px-4 py-2 rounded-2xl font-display font-bold text-xs sm:text-sm shrink-0 flex items-center gap-1.5 ${
                                theoryDone
                                  ? 'bg-emerald-500 text-white shadow-sm'
                                  : 'bg-gradient-to-r from-purple-500 to-fuchsia-500 text-white shadow-sm'
                              }`}
                            >
                              <Play className="w-4 h-4 fill-white" />
                              {theoryDone ? 'Practicar' : 'Tocar'}
                            </span>
                          </button>
                        )}

                        {/* Practical Lessons Grid */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
                          {course.lessons.map((lesson, idx) => {
                            const prog = profile.progress[lesson.id];
                            const stars = prog?.stars ?? 0;

                            return (
                              <button
                                key={lesson.id}
                                type="button"
                                onClick={() => openLesson(lesson, 'wait')}
                                className="btn-tactile group p-4 rounded-2xl border-2 text-left flex flex-col justify-between gap-3 transition-all hover:scale-[1.01]"
                                style={{
                                  backgroundColor: 'var(--surface-muted)',
                                  borderColor: 'var(--surface-border)'
                                }}
                              >
                                <div>
                                  <div className="flex items-center justify-between gap-2 mb-2">
                                    <div className="flex items-center gap-2">
                                      <span className="text-2xl">{lesson.emoji ?? '🎵'}</span>
                                      <span
                                        className="px-2 py-0.5 rounded-full text-[10px] font-display font-bold border"
                                        style={{
                                          backgroundColor: 'var(--pill-bg)',
                                          borderColor: 'var(--pill-border)',
                                          color: 'var(--pill-text)'
                                        }}
                                      >
                                        {lesson.category === 'cancion'
                                          ? `Práctica ${idx + 1}`
                                          : `Lección ${idx + 1}`}
                                      </span>
                                    </div>
                                    <div className="flex items-center gap-0.5">
                                      {[1, 2, 3].map((s) => (
                                        <Star
                                          key={s}
                                          className={`w-4 h-4 ${
                                            s <= stars
                                              ? 'text-amber-400 fill-amber-400'
                                              : 'opacity-25'
                                          }`}
                                        />
                                      ))}
                                    </div>
                                  </div>

                                  <h3 className="font-display font-bold text-sm sm:text-base transition-colors">
                                    {lesson.title}
                                  </h3>
                                  <p
                                    className="text-xs font-semibold mt-0.5 line-clamp-2"
                                    style={{ color: 'var(--text-secondary)' }}
                                  >
                                    {lesson.subtitle}
                                  </p>
                                </div>

                                <div
                                  className="flex items-center justify-between text-[11px] font-bold pt-2 border-t"
                                  style={{
                                    borderColor: 'var(--surface-border)',
                                    color: 'var(--text-secondary)'
                                  }}
                                >
                                  <span>
                                    {lesson.handFocus === 'both'
                                      ? '👐 2 Manos'
                                      : lesson.handFocus === 'left'
                                        ? '🤚 Izquierda'
                                        : '✋ Derecha'}
                                  </span>
                                  <span
                                    className="font-display font-bold group-hover:translate-x-0.5 transition-transform"
                                    style={{ color: 'var(--accent-primary)' }}
                                  >
                                    Tocar →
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
          </div>
        )}

        {/* ============================================================ */}
        {/* MODE 2: LIBRE (FULL SONGBOOK + PRACTICE + DEMO + MIDI + FREE) */}
        {/* ============================================================ */}
        {mainMode === 'libre' && (
          <div className="space-y-5 pb-10">
            {/* Free Practice Hero + Free Play & MIDI Tools */}
            <section
              className="surface-card rounded-3xl border-2 p-5 sm:p-6 flex flex-wrap items-center justify-between gap-4"
              style={{
                backgroundColor: 'var(--surface)',
                borderColor: 'var(--surface-border)'
              }}
            >
              <div className="max-w-xl">
                <span
                  className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border text-xs font-display font-bold"
                  style={{
                    backgroundColor: 'var(--pill-bg)',
                    borderColor: 'var(--pill-border)',
                    color: 'var(--pill-text)'
                  }}
                >
                  <Music className="w-3.5 h-3.5" />
                  Modo Libre · Cancionero de {profile.settings.studentName}
                </span>
                <h1 className="font-display font-bold text-xl sm:text-2xl mt-2.5">
                  Elegí la canción que quieras aprender a tu ritmo 🎶
                </h1>
                <p
                  className="text-xs sm:text-sm mt-1 font-semibold"
                  style={{ color: 'var(--text-secondary)' }}
                >
                  Tocá <strong>Aprender</strong> para practicar nota por nota (con control de
                  velocidad 30%–120%), o <strong>Demo</strong> para escuchar cómo suena primero.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                <button
                  type="button"
                  onClick={openFreePlay}
                  className="btn-tactile px-4 py-3 rounded-2xl bg-gradient-to-r from-sky-500 to-indigo-500 hover:from-sky-400 hover:to-indigo-400 text-white border-indigo-700 font-display font-bold text-sm flex items-center gap-2 shadow-sm"
                >
                  <Music className="w-4 h-4" />
                  Piano Libre en Vivo
                </button>
                <button
                  type="button"
                  onClick={() => setMidiModalOpen(true)}
                  className="btn-tactile px-4 py-3 rounded-2xl bg-gradient-to-r from-pink-500 to-purple-500 hover:from-pink-400 hover:to-purple-400 text-white border-purple-700 font-display font-bold text-sm shadow-tactile-pink flex items-center gap-2"
                >
                  <Plus className="w-4 h-4" />
                  Importar archivo .mid
                </button>
              </div>
            </section>

            {/* Search + Genre Filters + Global Default Difficulty Bar */}
            <section className="space-y-3">
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
                <div className="flex items-center gap-2 overflow-x-auto pb-1">
                  {(
                    [
                      {
                        id: 'todas',
                        label: `Todas (${SONGBOOK_ENTRIES.length + profile.customSongs.length})`
                      },
                      { id: 'destacadas', label: '✨ Destacadas' },
                      { id: 'clasica', label: '🎻 Clásicas' },
                      { id: 'pop', label: '🎤 Pop' },
                      { id: 'cine-anime', label: '🎬 Cine y Anime' },
                      { id: 'juegos-clasicos', label: '🎮 Juegos y Clásicos' },
                      ...(profile.customSongs.length > 0
                        ? [
                            {
                              id: 'midi' as const,
                              label: `💜 Mis MIDI (${profile.customSongs.length})`
                            }
                          ]
                        : [])
                    ] as const
                  ).map((chip) => {
                    const active = songFilter === chip.id;
                    return (
                      <button
                        key={chip.id}
                        type="button"
                        onClick={() => setSongFilter(chip.id)}
                        className={`btn-tactile px-4 py-2 rounded-full text-xs sm:text-sm font-display font-bold shrink-0 border-2 ${
                          active
                            ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white border-purple-700 shadow-sm'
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
                        {chip.label}
                      </button>
                    );
                  })}
                </div>

                <div className="relative lg:w-72 shrink-0">
                  <Search
                    className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                    style={{ color: 'var(--text-muted)' }}
                  />
                  <input
                    type="search"
                    value={songSearch}
                    onChange={(e) => setSongSearch(e.target.value)}
                    placeholder="Buscar canción o artista (ej. River, Taylor...)"
                    className="w-full pl-10 pr-4 py-2.5 rounded-2xl border-2 focus:outline-none text-sm font-bold"
                    style={{
                      backgroundColor: 'var(--input-bg)',
                      borderColor: 'var(--input-border)',
                      color: 'var(--text-primary)'
                    }}
                  />
                </div>
              </div>

              {/* Global Default Difficulty Bar */}
              <div
                className="surface-card rounded-2xl border px-3.5 py-2.5 flex flex-wrap items-center justify-between gap-2.5"
                style={{
                  backgroundColor: 'var(--surface)',
                  borderColor: 'var(--surface-border)'
                }}
              >
                <div className="flex flex-wrap items-center gap-2">
                  <span
                    className="text-xs font-display font-bold"
                    style={{ color: 'var(--text-secondary)' }}
                  >
                    Nivel inicial:
                  </span>
                  <div className="flex flex-wrap items-center gap-1.5">
                    {SONGBOOK_TIER_OPTIONS.map((tierOpt) => {
                      const active = defaultSongTier === tierOpt.id;
                      return (
                        <button
                          key={tierOpt.id}
                          type="button"
                          onClick={() => handleSelectDefaultSongTier(tierOpt.id)}
                          aria-pressed={active}
                          className="btn-tactile px-3 py-1 rounded-full text-xs font-display font-bold border transition-all"
                          style={
                            active
                              ? {
                                  backgroundColor: tierOpt.bgVar,
                                  borderColor: tierOpt.borderVar,
                                  color: tierOpt.textVar
                                }
                              : {
                                  backgroundColor: 'var(--surface-muted)',
                                  borderColor: 'var(--surface-border)',
                                  color: 'var(--text-secondary)'
                                }
                          }
                        >
                          {tierOpt.dot} {tierOpt.label}
                        </button>
                      );
                    })}
                  </div>
                </div>
                <span
                  className="text-[11px] font-bold"
                  style={{ color: 'var(--text-muted)' }}
                >
                  Mostrando {filteredCustomSongs.length + filteredSongbookEntries.length}{' '}
                  {filteredCustomSongs.length + filteredSongbookEntries.length === 1
                    ? 'canción'
                    : 'canciones'}{' '}
                  · también podés cambiar el nivel en cada tarjeta
                </span>
              </div>
            </section>

            {/* Songbook Album Cards */}
            {filteredCustomSongs.length === 0 && filteredSongbookEntries.length === 0 ? (
              <div
                className="surface-card p-10 rounded-3xl border-2 text-center space-y-2"
                style={{
                  backgroundColor: 'var(--surface)',
                  borderColor: 'var(--surface-border)'
                }}
              >
                <div className="flex justify-center">
                  <CatMascot
                    catId={rewards.equippedCatId}
                    accessories={rewards.equippedAccessories}
                    mood="encouraging"
                    size="md"
                  />
                </div>
                <div className="font-display font-bold text-lg">
                  No encontramos canciones con ese filtro
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setSongFilter('todas');
                    setSongSearch('');
                  }}
                  className="btn-tactile mt-2 px-5 py-2.5 rounded-2xl bg-gradient-to-r from-purple-500 to-pink-500 text-white border-purple-700 font-display font-bold text-sm"
                >
                  Ver todas las canciones
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {/* Custom Imported MIDI Cards */}
                {filteredCustomSongs.map((song) => {
                  const stars = profile.progress[song.id]?.stars ?? 0;
                  return (
                    <article
                      key={song.id}
                      className="surface-card rounded-3xl border-2 overflow-hidden flex flex-col justify-between transition-all"
                      style={{
                        backgroundColor: 'var(--surface)',
                        borderColor: 'var(--pill-border)'
                      }}
                    >
                      <SongCoverArt
                        songId={song.id}
                        title={song.title}
                        emoji={song.emoji}
                        genre="midi"
                      />

                      <div className="p-4 flex flex-col gap-3 flex-1 justify-between">
                        <div>
                          <div className="flex items-start justify-between gap-2">
                            <div className="min-w-0">
                              <h3 className="font-display font-bold text-base sm:text-lg leading-tight">
                                {song.title}
                              </h3>
                              <p
                                className="text-xs font-semibold mt-0.5 truncate"
                                style={{ color: 'var(--text-secondary)' }}
                              >
                                {song.subtitle || 'Archivo MIDI importado'}
                              </p>
                            </div>
                            <div className="flex items-center gap-0.5 shrink-0 pt-0.5">
                              {[1, 2, 3].map((s) => (
                                <Star
                                  key={s}
                                  className={`w-4 h-4 ${
                                    s <= stars ? 'text-amber-400 fill-amber-400' : 'opacity-25'
                                  }`}
                                />
                              ))}
                            </div>
                          </div>

                          <div
                            className="mt-3 flex flex-wrap items-center gap-2 text-[11px] font-bold"
                            style={{ color: 'var(--text-muted)' }}
                          >
                            <span>
                              {song.handFocus === 'both'
                                ? '👐 2 Manos'
                                : song.handFocus === 'left'
                                  ? '🤚 Mano Izquierda'
                                  : '🤚 Mano Derecha'}
                            </span>
                            <span>·</span>
                            <span>🎵 {song.steps.length} notas</span>
                            <span>·</span>
                            <span>⏱ {song.bpm} BPM</span>
                          </div>
                        </div>

                        <div
                          className="flex items-center gap-2 pt-3 border-t"
                          style={{ borderColor: 'var(--surface-border)' }}
                        >
                          <button
                            type="button"
                            onClick={() => openLesson(song, 'wait')}
                            className="btn-tactile flex-1 py-2.5 px-3 rounded-2xl bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-400 hover:to-pink-400 text-white border-purple-700 font-display font-bold text-sm flex items-center justify-center gap-1.5 shadow-sm"
                          >
                            <Play className="w-4 h-4 fill-white" />
                            Aprender
                          </button>
                          <button
                            type="button"
                            onClick={() => openLesson(song, 'demo')}
                            className="btn-tactile py-2.5 px-3.5 rounded-2xl border font-display font-bold text-xs sm:text-sm flex items-center gap-1.5"
                            style={{
                              backgroundColor: 'var(--pill-bg)',
                              borderColor: 'var(--pill-border)',
                              color: 'var(--pill-text)'
                            }}
                            title="Escuchar demostración"
                          >
                            <Volume2 className="w-4 h-4" />
                            Demo
                          </button>
                          <button
                            type="button"
                            onClick={() => handleDeleteCustomSong(song.id)}
                            className="btn-tactile p-2.5 rounded-2xl border text-rose-400 hover:bg-rose-500/15"
                            style={{
                              backgroundColor: 'var(--surface-muted)',
                              borderColor: 'var(--surface-border)'
                            }}
                            title="Eliminar canción"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    </article>
                  );
                })}

                {/* 40 Curated Songbook Entries with 3 Difficulty Tiers Each */}
                {filteredSongbookEntries.map((entry) => {
                  const selectedTier = songTierOverrides[entry.id] ?? defaultSongTier;
                  const activeVariant = entry.variants[selectedTier];
                  const activeStars = profile.progress[activeVariant.id]?.stars ?? 0;
                  const otherTiersStars = SONGBOOK_TIER_OPTIONS.reduce((sum, opt) => {
                    if (opt.id === selectedTier) return sum;
                    return sum + (profile.progress[entry.variants[opt.id].id]?.stars ?? 0);
                  }, 0);

                  return (
                    <article
                      key={entry.id}
                      className="surface-card rounded-3xl border-2 overflow-hidden flex flex-col justify-between transition-all"
                      style={{
                        backgroundColor: 'var(--surface)',
                        borderColor: entry.featured
                          ? 'var(--accent-secondary)'
                          : 'var(--surface-border)'
                      }}
                    >
                      <SongCoverArt
                        songId={entry.id}
                        title={entry.title}
                        artist={entry.artist}
                        emoji={entry.emoji}
                        genre={entry.genre}
                        featured={entry.featured}
                      />

                      <div className="p-4 flex flex-col gap-3 flex-1 justify-between">
                        <div className="space-y-3">
                          {/* Title, Artist & Stars */}
                          <div className="flex items-start justify-between gap-2">
                            <div className="min-w-0">
                              <h3 className="font-display font-bold text-base sm:text-lg leading-tight">
                                {entry.title}
                              </h3>
                              <p
                                className="text-xs font-semibold mt-0.5 truncate"
                                style={{ color: 'var(--text-secondary)' }}
                              >
                                {entry.artist}
                              </p>
                            </div>
                            <div className="flex flex-col items-end gap-1 shrink-0 pt-0.5">
                              <div className="flex items-center gap-0.5">
                                {[1, 2, 3].map((s) => (
                                  <Star
                                    key={s}
                                    className={`w-4 h-4 ${
                                      s <= activeStars
                                        ? 'text-amber-400 fill-amber-400'
                                        : 'opacity-25'
                                    }`}
                                  />
                                ))}
                              </div>
                              {otherTiersStars > 0 && (
                                <span
                                  className="px-1.5 py-0.5 rounded-full text-[9px] font-display font-bold border leading-none"
                                  style={{
                                    backgroundColor: 'var(--badge-amber-bg)',
                                    borderColor: 'var(--badge-amber-border)',
                                    color: 'var(--badge-amber-text)'
                                  }}
                                  title="Estrellas ganadas en otros niveles de esta canción"
                                >
                                  +{otherTiersStars}⭐ otros
                                </span>
                              )}
                            </div>
                          </div>

                          {/* 3-Pill Difficulty Selector right on the card */}
                          <div
                            className="grid grid-cols-3 gap-1.5"
                            role="group"
                            aria-label={`Dificultad de ${entry.title}`}
                          >
                            {SONGBOOK_TIER_OPTIONS.map((tierOpt) => {
                              const isSelected = selectedTier === tierOpt.id;
                              const tierStars =
                                profile.progress[entry.variants[tierOpt.id].id]?.stars ?? 0;
                              return (
                                <button
                                  key={tierOpt.id}
                                  type="button"
                                  onClick={() =>
                                    setSongTierOverrides((prev) => ({
                                      ...prev,
                                      [entry.id]: tierOpt.id
                                    }))
                                  }
                                  aria-pressed={isSelected}
                                  className={`px-1.5 py-1.5 rounded-xl border text-[11px] font-display font-bold transition-all flex items-center justify-center gap-1 ${
                                    isSelected ? 'shadow-sm scale-[1.02]' : 'opacity-80 hover:opacity-100'
                                  }`}
                                  style={
                                    isSelected
                                      ? {
                                          backgroundColor: tierOpt.bgVar,
                                          borderColor: tierOpt.borderVar,
                                          color: tierOpt.textVar
                                        }
                                      : {
                                          backgroundColor: 'var(--surface-muted)',
                                          borderColor: 'var(--surface-border)',
                                          color: 'var(--text-secondary)'
                                        }
                                  }
                                >
                                  <span>{tierOpt.dot}</span>
                                  <span className="truncate">{tierOpt.label}</span>
                                  {tierStars > 0 && (
                                    <span className="text-[10px]" aria-label="Completado">
                                      ⭐
                                    </span>
                                  )}
                                </button>
                              );
                            })}
                          </div>

                          {/* Compact Variant Metadata */}
                          <div
                            className="flex flex-wrap items-center gap-2 text-[11px] font-bold"
                            style={{ color: 'var(--text-muted)' }}
                          >
                            <span>
                              {activeVariant.handFocus === 'both'
                                ? '👐 2 Manos'
                                : activeVariant.handFocus === 'left'
                                  ? '🤚 Mano Izquierda'
                                  : '🤚 Mano Derecha'}
                            </span>
                            <span>·</span>
                            <span>🎵 {activeVariant.steps.length} notas</span>
                            <span>·</span>
                            <span>⏱ {activeVariant.bpm} BPM</span>
                          </div>
                        </div>

                        {/* Action Buttons */}
                        <div
                          className="flex items-center gap-2 pt-3 border-t"
                          style={{ borderColor: 'var(--surface-border)' }}
                        >
                          <button
                            type="button"
                            onClick={() => openLesson(activeVariant, 'wait')}
                            className="btn-tactile flex-1 py-2.5 px-3 rounded-2xl bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-400 hover:to-pink-400 text-white border-purple-700 font-display font-bold text-sm flex items-center justify-center gap-1.5 shadow-sm"
                          >
                            <Play className="w-4 h-4 fill-white" />
                            Aprender
                          </button>
                          <button
                            type="button"
                            onClick={() => openLesson(activeVariant, 'demo')}
                            className="btn-tactile py-2.5 px-3.5 rounded-2xl border font-display font-bold text-xs sm:text-sm flex items-center gap-1.5"
                            style={{
                              backgroundColor: 'var(--pill-bg)',
                              borderColor: 'var(--pill-border)',
                              color: 'var(--pill-text)'
                            }}
                            title="Escuchar demostración"
                          >
                            <Volume2 className="w-4 h-4" />
                            Demo
                          </button>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            )}
          </div>
        )}
      </main>

      {/* Interactive Piano Theory Modal (Zero-text hands-on practice) */}
      <TheoryClassModal
        module={activeTheoryModule}
        studentName={profile.settings.studentName}
        isCompleted={
          activeTheoryCourseId ? profile.completedTheoryIds.includes(activeTheoryCourseId) : false
        }
        catId={rewards.equippedCatId}
        accessories={rewards.equippedAccessories}
        keyEffectId={rewards.equippedEffectId}
        enableFeedbackSounds={profile.settings.enableFeedbackSounds}
        settings={profile.settings}
        micStatus={micStatus}
        livePitch={livePitch}
        lastTriggeredNote={lastTriggeredNote}
        onOpenMicModal={() => setMicModalOpen(true)}
        onClose={() => setActiveTheoryCourseId(null)}
        onCompleteTheory={handleCompleteTheory}
        onStartFirstLesson={
          activeTheoryFirstLesson
            ? () => openLesson(activeTheoryFirstLesson, 'wait')
            : undefined
        }
      />

      {/* Rewards Hub Modal ("El Refugio de Gatitos de Oli") */}
      {sharedRewardsModal}

      {/* Aux Modals */}
      {sharedMicModal}

      <MidiImportModal
        open={midiModalOpen}
        onClose={() => setMidiModalOpen(false)}
        onImport={handleImportMidi}
      />

      <SettingsModal
        open={settingsOpen}
        onClose={() => setSettingsOpen(false)}
        settings={profile.settings}
        onUpdate={updateSettings}
        unlockedThemes={rewards.unlockedThemes}
        equippedThemeId={rewards.equippedThemeId}
        onSelectTheme={handleSelectTheme}
        onOpenRewards={() => {
          setSettingsOpen(false);
          openRewards('magic');
        }}
      />
    </div>
  );
}

export default PianoModule;
