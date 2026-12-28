import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  CheckCircle2,
  ChevronDown,
  Flame,
  Gamepad2,
  GraduationCap,
  Mic,
  Music,
  Palette,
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
import { CAT_MAP, ECONOMY } from './data/rewardsCatalog';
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
import { NoteTriggerEvent, TriggeredNotePacket } from './components/lessonNoteLogic';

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
  const micModalOpenRef = useRef(false);
  React.useLayoutEffect(() => {
    micModalOpenRef.current = micModalOpen;
  }, [micModalOpen]);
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

  // Live microphone state shared across all screens (RMS meter updates directly via DOM refs — zero React churn!)
  const [micStatus, setMicStatus] = useState<MicStatus>('idle');
  const [micError, setMicError] = useState<string | undefined>(undefined);
  const [livePitch, setLivePitch] = useState<PitchDetection | null>(null);
  const [lastTriggeredNote, setLastTriggeredNote] = useState<TriggeredNotePacket | null>(null);
  const seqRef = useRef(0);
  const recentTriggersRef = useRef<NoteTriggerEvent[]>([]);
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
      onPitchFrame: (det) => {
        setLivePitch(det);
      },
      onNotesTriggered: (midis, source) => {
        // Keep the tuner live, but never queue its test notes for the screen underneath.
        if (micModalOpenRef.current || midis.length === 0) return;
        seqRef.current += 1;
        const event: NoteTriggerEvent = {
          midi: midis[0],
          midis: [...midis],
          source,
          seq: seqRef.current,
          timestampMs: performance.now()
        };
        // Rolling ring buffer ensures React 18 state batching never drops simultaneous MIDI chords or rapid triggers
        const nextEvents = [...recentTriggersRef.current.slice(-15), event];
        recentTriggersRef.current = nextEvents;
        setLastTriggeredNote({
          ...event,
          events: nextEvents
        });
      }
    });

    // Auto-start mic on entry so Oli can play her real piano immediately
    if (!userStoppedMicRef.current && micListener.getStatus() === 'idle') {
      void micListener.start();
    }

    // Fallback: if Safari/Chrome waited for a user gesture before allowing mic/AudioContext,
    // activate or resume automatically on the very first tap anywhere in Oli Piano
    const onFirstTap = () => {
      if (userStoppedMicRef.current) return;
      const status = micListener.getStatus();
      if (status === 'idle' || status === 'error') {
        void micListener.start();
      } else if (micListener.isAudioContextSuspended()) {
        micListener.primeFromGesture();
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

  // Sync sensitivity, noise floor, voice filter, and keyboard transpose alignment with micListener
  useEffect(() => {
    micListener.setSensitivity(profile.settings.sensitivity, profile.settings.noiseFloor);
    micListener.setTransposeSemitones(profile.settings.micTransposeSemitones ?? 0);
    micListener.setVoiceFilter(profile.settings.micVoiceFilter !== false);
  }, [
    profile.settings.sensitivity,
    profile.settings.noiseFloor,
    profile.settings.micTransposeSemitones,
    profile.settings.micVoiceFilter
  ]);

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
    if (!userStoppedMicRef.current) {
      micListener.primeFromGesture();
      const status = micListener.getStatus();
      if (status === 'idle' || status === 'error') {
        void micListener.start();
      }
    }
  }, []);

  const openLesson = useCallback(
    (lesson: Lesson, mode: PlayMode = 'wait') => {
      if (mode === 'demo' || mode === 'rhythm') {
        pianoSynth.unlock();
      }
      ensureMicActiveOnGesture();
      setLessonInitialMode(mode);
      setActiveLesson(lesson);
      setScreen('lesson');
    },
    [ensureMicActiveOnGesture]
  );

  const openFreePlay = useCallback(() => {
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
          lastTriggeredNote={lastTriggeredNote}
          micModalOpen={micModalOpen}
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
          micModalOpen={micModalOpen}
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

  // HOME DASHBOARD — Enchanted Fairytale Conservatory matching AcademyHub
  const dailyRingRadius = 15;
  const dailyRingCirc = 2 * Math.PI * dailyRingRadius;
  const dailyRingOffset = dailyRingCirc * (1 - Math.max(0, Math.min(1, dailyPct / 100)));

  return (
    <div
      className="min-h-screen flex flex-col bg-michi-pattern"
      style={{ color: 'var(--text-primary)' }}
    >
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
                onClick={handleExitToAcademy}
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
            <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-2xl bg-gradient-to-br from-purple-400 via-fuchsia-400 to-pink-400 flex items-center justify-center shadow-tactile-lila border-2 border-white/70 overflow-visible shrink-0">
              <CatMascot
                catId={rewards.equippedCatId}
                accessories={rewards.equippedAccessories}
                mood={pettedRecently ? 'happy' : 'idle'}
                size="xs"
                label={`Logo ${equippedCat.name}`}
              />
            </div>
            <div className="flex items-center gap-1.5 min-w-0">
              <span className="font-display font-bold text-lg sm:text-2xl tracking-tight leading-none truncate">
                Oli{' '}
                <span className="bg-gradient-to-r from-purple-400 via-fuchsia-400 to-pink-400 bg-clip-text text-transparent">
                  Piano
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
              aria-label={`${rewards.coins} pescaditos · Refugio`}
            >
              <span>🐟</span>
              <span>{rewards.coins}</span>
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
              aria-label={`${totalStars.earned} estrellas`}
            >
              <Star className="w-4 h-4 fill-amber-400 text-amber-500" />
              <span>{totalStars.earned}</span>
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

            {(profile.settings.micTransposeSemitones ?? 0) !== 0 && (
              <button
                type="button"
                onClick={() => updateSettings({ micTransposeSemitones: 0 })}
                className="btn-tactile px-2.5 py-1.5 rounded-2xl bg-amber-500/20 hover:bg-amber-500/30 border border-amber-400/70 text-amber-300 font-display font-bold text-xs flex items-center gap-1"
                title="El micrófono tiene desplazamiento de semitonos activo. Tocá para restablecer a 0."
              >
                <span>⚠️</span>
                <span>
                  {(profile.settings.micTransposeSemitones ?? 0) > 0 ? '+' : ''}
                  {profile.settings.micTransposeSemitones} st
                </span>
                <span className="hidden sm:inline underline">Reset</span>
              </button>
            )}

            <button
              type="button"
              onClick={() => setMicModalOpen(true)}
              className={`btn-tactile px-3 py-1.5 rounded-2xl font-display font-bold text-xs sm:text-sm flex items-center gap-1.5 border ${
                micStatus === 'listening'
                  ? 'bg-emerald-500 text-white border-emerald-700 shadow-sm'
                  : 'bg-gradient-to-r from-sky-500 to-indigo-500 hover:from-sky-400 hover:to-indigo-400 text-white border-indigo-700 shadow-sm'
              }`}
              title={micStatus === 'listening' ? 'Micrófono activo' : 'Conectar micrófono'}
            >
              <Mic className="w-4 h-4" />
              <span className="hidden sm:inline">
                {micStatus === 'listening' ? 'Mic Listo' : 'Mic'}
              </span>
            </button>

            <button
              type="button"
              onClick={() => setSettingsOpen(true)}
              className="btn-tactile p-2 rounded-2xl border"
              style={{
                backgroundColor: 'var(--surface)',
                borderColor: 'var(--surface-border)',
                color: 'var(--text-primary)'
              }}
              aria-label="Ajustes"
              title="Ajustes y temas"
            >
              <Settings className="w-4 h-4 sm:w-5 sm:h-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Main Content — Fairytale Visual-First Layout */}
      <main className="flex-1 max-w-5xl w-full mx-auto px-4 sm:px-8 py-5 sm:py-6 space-y-6 pb-12">
        {/* Illustrated Enchanted Piano Room Banner */}
        <section
          aria-label="Salón de Piano"
          className="relative overflow-hidden rounded-[2rem] border-2 storybook-banner min-h-[152px] sm:min-h-[172px] flex flex-col sm:flex-row items-center justify-between gap-4 px-5 sm:px-7 py-4"
        >
          <img
            src="./images/hub/piano.webp"
            alt=""
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 w-full h-full object-cover object-center scale-[1.03]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#140928]/92 via-[#190d34]/62 to-[#140928]/82"
          />

          {/* Interactive Cat + Short Fairytale Greeting */}
          <div className="relative z-10 flex items-center gap-4">
            <div className="relative shrink-0">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-1 rounded-full bg-amber-300/25 blur-xl"
              />
              <CatMascot
                catId={rewards.equippedCatId}
                accessories={rewards.equippedAccessories}
                mood={pettedRecently ? 'happy' : 'idle'}
                size="md"
                interactive
                onPet={handlePetCat}
                label={`Acariciar a ${equippedCat.name}`}
              />
            </div>

            <div className="text-left">
              <h1 className="font-display font-bold text-2xl sm:text-3xl tracking-tight text-white drop-shadow-[0_2px_10px_rgba(12,4,28,0.85)]">
                {pettedRecently ? '¡Prrr~ 💖' : `¡A tocar, ${profile.settings.studentName}!`}
              </h1>
              <span className="mt-1 inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full storybook-glass border text-white/95 text-xs font-display font-bold">
                <span>{equippedCat.emoji}</span>
                <span>{equippedCat.name}</span>
              </span>
            </div>
          </div>

          {/* Right: Compact Starlit Daily Mission Ring + Refugio Shortcuts */}
          <div className="relative z-10 flex flex-wrap items-center justify-center sm:justify-end gap-2.5">
            <div
              className="flex items-center gap-2 pl-2 pr-3.5 py-1.5 rounded-2xl storybook-glass border text-white shadow-lg"
              title={
                rewards.dailyGoal.claimed
                  ? '¡Misión diaria completada!'
                  : `Misión diaria: ${dailyPct}% (+${ECONOMY.DAILY_GOAL_BONUS} pescaditos)`
              }
            >
              <svg className="w-9 h-9 -rotate-90 shrink-0" viewBox="0 0 36 36" aria-hidden="true">
                <circle
                  cx="18"
                  cy="18"
                  r={dailyRingRadius}
                  fill="none"
                  stroke="rgba(255,255,255,0.2)"
                  strokeWidth="3.2"
                />
                <circle
                  cx="18"
                  cy="18"
                  r={dailyRingRadius}
                  fill="none"
                  stroke={rewards.dailyGoal.claimed ? '#34d399' : '#fbbf24'}
                  strokeWidth="3.2"
                  strokeLinecap="round"
                  strokeDasharray={dailyRingCirc}
                  strokeDashoffset={dailyRingOffset}
                  className="transition-all duration-500"
                />
                <g transform="rotate(90 18 18)">
                  <text
                    x="18"
                    y="21.5"
                    textAnchor="middle"
                    fontSize="11"
                    fill="#fef3c7"
                  >
                    {rewards.dailyGoal.claimed ? '✓' : '★'}
                  </text>
                </g>
              </svg>
              <div className="leading-tight">
                <div className="font-display font-bold text-xs text-amber-200">
                  {rewards.dailyGoal.claimed ? '¡Listo!' : `+${ECONOMY.DAILY_GOAL_BONUS} 🐟`}
                </div>
                <div className="font-display font-bold text-[11px] text-white/85">
                  {dailyPct}% hoy
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={() => openRewards('cats')}
              className="btn-tactile relative flex items-center gap-1.5 px-3.5 py-2.5 rounded-2xl bg-gradient-to-r from-purple-500 via-fuchsia-500 to-pink-500 hover:from-purple-400 hover:to-pink-400 text-white border-purple-700 font-display font-bold text-sm shadow-tactile-lila"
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
              className="btn-tactile p-2.5 rounded-2xl bg-white/15 hover:bg-white/25 backdrop-blur-md text-white border border-white/30 border-b-white/20"
              title="Vestidor y Temas"
              aria-label="Vestidor y Temas"
            >
              <Palette className="w-4 h-4 text-pink-200" />
            </button>
          </div>
        </section>

        {/* TWO ILLUSTRATED FAIRYTALE PORTALS: ACADEMIA vs CANCIONERO */}
        <section className="grid grid-cols-2 gap-4 sm:gap-5" aria-label="Elegir modo">
          <button
            type="button"
            onClick={() => setMainMode('academia')}
            aria-pressed={mainMode === 'academia'}
            className={`group relative overflow-hidden rounded-[1.85rem] border-2 h-32 sm:h-40 text-left flex items-end transition-all duration-300 ${
              mainMode === 'academia'
                ? 'border-amber-300/85 ring-2 ring-amber-300/35 shadow-xl scale-[1.01]'
                : 'border-white/20 opacity-85 hover:opacity-100 hover:-translate-y-0.5'
            }`}
          >
            <img
              src="./images/piano/academia.webp"
              alt=""
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
            />
            <div
              aria-hidden="true"
              className={`pointer-events-none absolute inset-0 transition-opacity ${
                mainMode === 'academia'
                  ? 'bg-gradient-to-t from-[#130826]/95 via-[#160a2e]/42 to-transparent'
                  : 'bg-gradient-to-t from-[#130826]/95 via-[#160a2e]/62 to-[#160a2e]/25'
              }`}
            />

            {mainMode === 'academia' && (
              <span className="absolute top-3 right-3 w-8 h-8 rounded-full bg-amber-300/95 text-[#2b1048] flex items-center justify-center shadow-lg">
                <Sparkles className="w-4 h-4" />
              </span>
            )}

            <div className="relative z-10 w-full px-4 sm:px-5 py-3.5 flex items-end justify-between gap-2 text-white">
              <div className="min-w-0">
                <div className="font-display font-bold text-lg sm:text-2xl tracking-tight leading-none drop-shadow-[0_2px_8px_rgba(10,4,24,0.9)]">
                  ✨ Academia
                </div>
              </div>
              <span className="px-2.5 py-1 rounded-full storybook-glass border text-xs font-display font-bold text-amber-100 shrink-0">
                {completedLessonsCount}/{ALL_LESSONS.length}
              </span>
            </div>
          </button>

          <button
            type="button"
            onClick={() => setMainMode('libre')}
            aria-pressed={mainMode === 'libre'}
            className={`group relative overflow-hidden rounded-[1.85rem] border-2 h-32 sm:h-40 text-left flex items-end transition-all duration-300 ${
              mainMode === 'libre'
                ? 'border-pink-300/85 ring-2 ring-pink-300/35 shadow-xl scale-[1.01]'
                : 'border-white/20 opacity-85 hover:opacity-100 hover:-translate-y-0.5'
            }`}
          >
            <img
              src="./images/piano/libre.webp"
              alt=""
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
            />
            <div
              aria-hidden="true"
              className={`pointer-events-none absolute inset-0 transition-opacity ${
                mainMode === 'libre'
                  ? 'bg-gradient-to-t from-[#130826]/95 via-[#160a2e]/42 to-transparent'
                  : 'bg-gradient-to-t from-[#130826]/95 via-[#160a2e]/62 to-[#160a2e]/25'
              }`}
            />

            {mainMode === 'libre' && (
              <span className="absolute top-3 right-3 w-8 h-8 rounded-full bg-pink-300/95 text-[#2b1048] flex items-center justify-center shadow-lg">
                <Music className="w-4 h-4" />
              </span>
            )}

            <div className="relative z-10 w-full px-4 sm:px-5 py-3.5 flex items-end justify-between gap-2 text-white">
              <div className="min-w-0">
                <div className="font-display font-bold text-lg sm:text-2xl tracking-tight leading-none drop-shadow-[0_2px_8px_rgba(10,4,24,0.9)]">
                  🎶 Cancionero
                </div>
              </div>
              <span className="px-2.5 py-1 rounded-full storybook-glass border text-xs font-display font-bold text-pink-100 shrink-0">
                {SONGBOOK_ENTRIES.length} 🎵
              </span>
            </div>
          </button>
        </section>

        {/* ============================================================ */}
        {/* MODE 1: ACADEMIA (GUIDED LEVELS + THEORY CLASSES + NOTE GAME) */}
        {/* ============================================================ */}
        {mainMode === 'academia' && (
          <div className="space-y-6 pb-8">
            {/* Next Adventure + Illustrated Note Game Portal */}
            <section className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-5">
              {/* Featured Next Step — Enchanted Storybook Card */}
              <div className="lg:col-span-2 relative overflow-hidden rounded-[2rem] border-2 storybook-banner p-5 sm:p-6 flex flex-col justify-between gap-4 min-h-[172px]">
                <img
                  src="./images/piano/academia.webp"
                  alt=""
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 w-full h-full object-cover object-center opacity-45 scale-[1.03]"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#170c2e]/95 via-[#211143]/85 to-[#170c2e]/75"
                />

                <div className="relative z-10 flex items-center justify-between gap-4">
                  <div className="min-w-0">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full storybook-glass border text-xs font-display font-bold text-amber-200">
                      <Sparkles className="w-3.5 h-3.5 text-amber-300" />
                      Nivel {recommendedCourse.order} · Próxima clase
                    </span>
                    <h2 className="font-display font-bold text-xl sm:text-2xl mt-2.5 leading-tight text-white drop-shadow">
                      {needsRecommendedTheory
                        ? `🎹 Teoría · Nivel ${recommendedCourse.order}`
                        : `${recommendedLesson.emoji ?? '🎹'} ${recommendedLesson.title}`}
                    </h2>
                  </div>

                  <div className="hidden sm:block shrink-0">
                    <CatMascot
                      catId={rewards.equippedCatId}
                      accessories={rewards.equippedAccessories}
                      mood="teacher"
                      size="sm"
                      label={`Profe ${equippedCat.name}`}
                    />
                  </div>
                </div>

                <div className="relative z-10 flex flex-wrap items-center gap-2.5">
                  {needsRecommendedTheory ? (
                    <>
                      <button
                        type="button"
                        onClick={() => setActiveTheoryCourseId(recommendedCourse.id)}
                        className="btn-tactile px-5 py-2.5 rounded-2xl bg-gradient-to-r from-purple-500 via-fuchsia-500 to-pink-500 hover:from-purple-400 hover:to-pink-400 text-white border-purple-700 font-display font-bold text-sm sm:text-base shadow-tactile-lila flex items-center gap-2"
                      >
                        <Play className="w-5 h-5 fill-white" />
                        <span>Practicar Teoría</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => openLesson(recommendedLesson, 'wait')}
                        className="btn-tactile px-4 py-2.5 rounded-2xl storybook-glass border text-white/95 hover:bg-white/20 font-display font-bold text-sm flex items-center gap-2"
                      >
                        <Music className="w-4 h-4 text-pink-300" />
                        <span>Canciones</span>
                      </button>
                    </>
                  ) : (
                    <>
                      <button
                        type="button"
                        onClick={() => openLesson(recommendedLesson, 'wait')}
                        className="btn-tactile px-5 py-2.5 rounded-2xl bg-gradient-to-r from-purple-500 via-fuchsia-500 to-pink-500 hover:from-purple-400 hover:to-pink-400 text-white border-purple-700 font-display font-bold text-sm sm:text-base shadow-tactile-lila flex items-center gap-2"
                      >
                        <Play className="w-5 h-5 fill-white" />
                        <span>Tocar ahora</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => setActiveTheoryCourseId(recommendedCourse.id)}
                        className="btn-tactile px-4 py-2.5 rounded-2xl storybook-glass border text-white/95 hover:bg-white/20 font-display font-bold text-sm flex items-center gap-2"
                      >
                        <GraduationCap className="w-4 h-4 text-amber-300" />
                        <span>Teoría</span>
                      </button>
                    </>
                  )}
                </div>
              </div>

              {/* Illustrated "Atrapa la Nota" Mini-Game Poster Card */}
              <button
                type="button"
                onClick={() => {
                  ensureMicActiveOnGesture();
                  setScreen('game');
                }}
                className="group relative overflow-hidden rounded-[2rem] border-2 storybook-banner min-h-[172px] text-left flex flex-col justify-between p-4 sm:p-5 transition-all duration-300 hover:-translate-y-1 active:scale-[0.99]"
              >
                <img
                  src="./images/piano/juego.webp"
                  alt=""
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#160a2e]/90 via-[#160a2e]/28 to-[#160a2e]/20"
                />

                <div className="relative z-10 flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full storybook-glass border text-[11px] font-display font-bold text-amber-200">
                    <Gamepad2 className="w-3.5 h-3.5 text-amber-300" />
                    <span>Juego</span>
                  </span>
                  {profile.gameBestScore > 0 && (
                    <span className="px-2.5 py-1 rounded-full storybook-glass border text-[11px] font-display font-bold text-white">
                      🏆 {profile.gameBestScore}
                    </span>
                  )}
                </div>

                <div className="relative z-10 flex items-end justify-between gap-3">
                  <div className="font-display font-bold text-xl text-white drop-shadow leading-tight">
                    Atrapa la Nota
                  </div>
                  <span
                    aria-hidden="true"
                    className="btn-tactile w-11 h-11 rounded-2xl bg-gradient-to-br from-amber-400 via-orange-400 to-pink-500 border-orange-700 text-white flex items-center justify-center shrink-0 shadow-lg group-hover:scale-110 transition-transform"
                  >
                    <Play className="w-5 h-5 fill-white translate-x-0.5" />
                  </span>
                </div>
              </button>
            </section>

            {/* 10 Progressive Conservatory Chapters (Clean Storybook Accordions) */}
            <div className="space-y-3.5">
              <div className="flex items-center justify-between gap-2 px-1">
                <div className="flex items-center gap-1.5">
                  <Sparkles className="w-4 h-4 text-amber-400" />
                  <h2
                    className="font-display font-bold text-xs uppercase tracking-widest"
                    style={{ color: 'var(--text-muted)' }}
                  >
                    Capítulos ({COURSES.length})
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={handleToggleAllCourses}
                  className="btn-tactile px-3 py-1.5 rounded-2xl border font-display font-bold text-xs flex items-center gap-1.5"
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
                  <span>{allCoursesExpanded ? 'Cerrar' : 'Abrir todos'}</span>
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
                    className="storybook-card rounded-[1.75rem] border-2 overflow-hidden transition-all"
                  >
                    {/* Clickable Storybook Chapter Header */}
                    <button
                      type="button"
                      onClick={() => toggleCourseExpanded(course.id)}
                      aria-expanded={isExpanded}
                      className={`w-full text-left px-4 sm:px-6 py-3.5 sm:py-4 bg-gradient-to-r ${course.gradient} flex items-center justify-between gap-3 text-white transition-all hover:brightness-105 focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-300`}
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <span className="w-11 h-11 rounded-2xl bg-white/22 backdrop-blur-md border border-white/30 flex items-center justify-center text-2xl shadow-sm shrink-0">
                          {course.badgeEmoji}
                        </span>
                        <div className="min-w-0">
                          <h3 className="text-base sm:text-xl font-display font-bold leading-tight drop-shadow-sm truncate">
                            {course.title}
                          </h3>
                          <div className="mt-1 flex items-center gap-2">
                            <div className="w-24 sm:w-32 h-2 rounded-full bg-black/25 overflow-hidden">
                              <div
                                className="h-full rounded-full bg-amber-200 transition-all duration-500"
                                style={{ width: `${progressPct}%` }}
                              />
                            </div>
                            <span className="font-display font-bold text-[11px] text-white/90">
                              {progressPct}%
                            </span>
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center gap-2 shrink-0">
                        <div className="px-3 py-1 rounded-full bg-black/25 backdrop-blur-sm border border-white/15 font-display font-bold text-xs sm:text-sm flex items-center gap-1">
                          <Star className="w-3.5 h-3.5 fill-amber-300 text-amber-300" />
                          <span>
                            {courseStars}/{maxCourseStars}
                          </span>
                        </div>
                        <span className="w-9 h-9 rounded-full bg-white/20 backdrop-blur-sm border border-white/25 flex items-center justify-center">
                          <ChevronDown
                            className={`w-4 h-4 transition-transform duration-200 ${
                              isExpanded ? 'rotate-180' : ''
                            }`}
                          />
                        </span>
                      </div>
                    </button>

                    {isExpanded && (
                      <div className="p-4 sm:p-5 space-y-4 animate-fade-soft">
                        {/* Interactive Piano Theory Card — Ultra Clean */}
                        {theory && (
                          <button
                            type="button"
                            onClick={() => setActiveTheoryCourseId(course.id)}
                            className="btn-tactile w-full p-3.5 sm:p-4 rounded-2xl border-2 text-left flex items-center justify-between gap-3 transition-all"
                            style={{
                              backgroundColor: theoryDone
                                ? 'rgba(16, 185, 129, 0.12)'
                                : 'var(--surface-muted)',
                              borderColor: theoryDone
                                ? 'rgba(52, 211, 153, 0.45)'
                                : 'var(--pill-border)'
                            }}
                          >
                            <div className="flex items-center gap-3 min-w-0">
                              <div
                                className="w-11 h-11 rounded-2xl flex items-center justify-center shrink-0 border"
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
                                <div className="flex items-center gap-2">
                                  <h4 className="font-display font-bold text-sm sm:text-base truncate">
                                    {theory.emoji} {theory.title}
                                  </h4>
                                  {theoryDone ? (
                                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                                  ) : (
                                    <span
                                      className="px-2 py-0.5 rounded-full border text-[10px] font-display font-bold shrink-0"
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
                                <p
                                  className="text-xs font-extrabold mt-0.5 tracking-wide truncate"
                                  style={{ color: 'var(--text-secondary)' }}
                                >
                                  {theory.symbolSummary}
                                </p>
                              </div>
                            </div>

                            <span
                              className={`w-10 h-10 sm:w-auto sm:px-4 sm:py-2 rounded-2xl font-display font-bold text-xs sm:text-sm shrink-0 flex items-center justify-center gap-1.5 ${
                                theoryDone
                                  ? 'bg-emerald-500 text-white shadow-sm'
                                  : 'bg-gradient-to-r from-purple-500 to-fuchsia-500 text-white shadow-sm'
                              }`}
                            >
                              <Play className="w-4 h-4 fill-white" />
                              <span className="hidden sm:inline">
                                {theoryDone ? 'Repasar' : 'Teoría'}
                              </span>
                            </span>
                          </button>
                        )}

                        {/* Practical Lessons Grid — Clean Storybook Cards */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
                          {course.lessons.map((lesson, idx) => {
                            const prog = profile.progress[lesson.id];
                            const stars = prog?.stars ?? 0;

                            return (
                              <button
                                key={lesson.id}
                                type="button"
                                onClick={() => openLesson(lesson, 'wait')}
                                className="btn-tactile group p-4 rounded-2xl border-2 text-left flex flex-col justify-between gap-3 transition-all hover:-translate-y-0.5"
                                style={{
                                  backgroundColor: 'var(--surface-muted)',
                                  borderColor:
                                    stars > 0
                                      ? 'rgba(251, 191, 36, 0.42)'
                                      : 'var(--surface-border)'
                                }}
                              >
                                <div>
                                  <div className="flex items-center justify-between gap-2 mb-2.5">
                                    <span className="w-10 h-10 rounded-xl bg-white/10 border border-white/15 flex items-center justify-center text-2xl">
                                      {lesson.emoji ?? '🎵'}
                                    </span>
                                    <div className="flex items-center gap-0.5">
                                      {[1, 2, 3].map((s) => (
                                        <Star
                                          key={s}
                                          className={`w-4 h-4 ${
                                            s <= stars
                                              ? 'text-amber-400 fill-amber-400'
                                              : 'opacity-20'
                                          }`}
                                        />
                                      ))}
                                    </div>
                                  </div>

                                  <h4 className="font-display font-bold text-sm sm:text-base leading-snug">
                                    {lesson.title}
                                  </h4>
                                </div>

                                <div
                                  className="flex items-center justify-between text-xs font-bold pt-2.5 border-t"
                                  style={{
                                    borderColor: 'var(--surface-border)',
                                    color: 'var(--text-secondary)'
                                  }}
                                >
                                  <span>
                                    {lesson.handFocus === 'both'
                                      ? '👐 2 Manos'
                                      : lesson.handFocus === 'left'
                                        ? '🤚 Izq'
                                        : '✋ Der'}
                                    {' · '}#{idx + 1}
                                  </span>
                                  <span className="w-7 h-7 rounded-xl bg-gradient-to-br from-purple-500 to-pink-500 text-white flex items-center justify-center group-hover:scale-110 transition-transform">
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
          </div>
        )}

        {/* ============================================================ */}
        {/* MODE 2: LIBRE (FULL SONGBOOK + PRACTICE + DEMO + MIDI + FREE) */}
        {/* ============================================================ */}
        {mainMode === 'libre' && (
          <div className="space-y-5 pb-8">
            {/* Illustrated Moonlit Concert Balcony Bar + Piano Libre & MIDI */}
            <section className="relative overflow-hidden rounded-[2rem] border-2 storybook-banner px-5 sm:px-6 py-4 sm:py-5 flex flex-wrap items-center justify-between gap-4">
              <img
                src="./images/piano/libre.webp"
                alt=""
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 w-full h-full object-cover object-center opacity-50 scale-[1.03]"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#170c2e]/92 via-[#201040]/75 to-[#170c2e]/85"
              />

              <div className="relative z-10 flex items-center gap-3 min-w-0">
                <span className="w-11 h-11 rounded-2xl storybook-glass border flex items-center justify-center text-2xl shrink-0">
                  🎶
                </span>
                <div className="min-w-0">
                  <h2 className="font-display font-bold text-xl sm:text-2xl text-white drop-shadow leading-tight truncate">
                    Cancionero Mágico
                  </h2>
                  <span className="text-xs font-display font-bold text-pink-200/90">
                    {filteredCustomSongs.length + filteredSongbookEntries.length} canciones
                  </span>
                </div>
              </div>

              <div className="relative z-10 flex flex-wrap items-center gap-2.5">
                <button
                  type="button"
                  onClick={openFreePlay}
                  className="btn-tactile px-4 py-2.5 rounded-2xl bg-gradient-to-r from-sky-500 to-indigo-500 hover:from-sky-400 hover:to-indigo-400 text-white border-indigo-700 font-display font-bold text-sm flex items-center gap-2 shadow-sm"
                >
                  <Music className="w-4 h-4" />
                  <span>Piano Libre</span>
                </button>
                <button
                  type="button"
                  onClick={() => setMidiModalOpen(true)}
                  className="btn-tactile px-4 py-2.5 rounded-2xl storybook-glass border text-white hover:bg-white/20 font-display font-bold text-sm flex items-center gap-1.5"
                >
                  <Plus className="w-4 h-4 text-pink-300" />
                  <span>MIDI</span>
                </button>
              </div>
            </section>

            {/* Clean Genre Filters + Search + Compact Difficulty Toggle */}
            <section className="space-y-2.5">
              <div className="flex flex-wrap items-center gap-2">
                {(
                  [
                    { id: 'todas', label: '🎵 Todas' },
                    { id: 'destacadas', label: '✨ Destacadas' },
                    { id: 'clasica', label: '🎻 Clásicas' },
                    { id: 'pop', label: '🎤 Pop' },
                    { id: 'cine-anime', label: '🎬 Cine & Anime' },
                    { id: 'juegos-clasicos', label: '🎮 Juegos' },
                    ...(profile.customSongs.length > 0
                      ? [{ id: 'midi' as const, label: `💜 MIDI (${profile.customSongs.length})` }]
                      : [])
                  ] as const
                ).map((chip) => {
                  const active = songFilter === chip.id;
                  return (
                    <button
                      key={chip.id}
                      type="button"
                      onClick={() => setSongFilter(chip.id)}
                      className={`btn-tactile px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-display font-bold shrink-0 border-2 ${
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

              <div className="flex flex-wrap items-center justify-between gap-2.5">
                <div className="relative flex-1 min-w-[200px] max-w-sm">
                  <Search
                    className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                    style={{ color: 'var(--text-muted)' }}
                  />
                  <input
                    type="search"
                    value={songSearch}
                    onChange={(e) => setSongSearch(e.target.value)}
                    placeholder="Buscar canción o artista..."
                    className="w-full pl-9 pr-3.5 py-2 rounded-2xl border-2 focus:outline-none text-sm font-bold"
                    style={{
                      backgroundColor: 'var(--input-bg)',
                      borderColor: 'var(--input-border)',
                      color: 'var(--text-primary)'
                    }}
                  />
                </div>

                <div className="flex items-center gap-1.5 shrink-0" aria-label="Nivel inicial">
                  {SONGBOOK_TIER_OPTIONS.map((tierOpt) => {
                    const active = defaultSongTier === tierOpt.id;
                    return (
                      <button
                        key={tierOpt.id}
                        type="button"
                        onClick={() => handleSelectDefaultSongTier(tierOpt.id)}
                        aria-pressed={active}
                        title={`Nivel ${tierOpt.label}`}
                        className="btn-tactile px-3 py-1.5 rounded-full text-xs font-display font-bold border transition-all"
                        style={
                          active
                            ? {
                                backgroundColor: tierOpt.bgVar,
                                borderColor: tierOpt.borderVar,
                                color: tierOpt.textVar
                              }
                            : {
                                backgroundColor: 'var(--surface)',
                                borderColor: 'var(--surface-border)',
                                color: 'var(--text-secondary)'
                              }
                        }
                      >
                        <span>{tierOpt.dot}</span>
                        <span className="ml-1">{tierOpt.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </section>

            {/* Songbook Fairytale Album Cards */}
            {filteredCustomSongs.length === 0 && filteredSongbookEntries.length === 0 ? (
              <div className="storybook-card p-10 rounded-[2rem] border-2 text-center space-y-3">
                <div className="flex justify-center">
                  <CatMascot
                    catId={rewards.equippedCatId}
                    accessories={rewards.equippedAccessories}
                    mood="encouraging"
                    size="md"
                  />
                </div>
                <div className="font-display font-bold text-lg">Sin canciones acá</div>
                <button
                  type="button"
                  onClick={() => {
                    setSongFilter('todas');
                    setSongSearch('');
                  }}
                  className="btn-tactile px-5 py-2.5 rounded-2xl bg-gradient-to-r from-purple-500 to-pink-500 text-white border-purple-700 font-display font-bold text-sm"
                >
                  Ver todas
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
                {/* Custom Imported MIDI Cards */}
                {filteredCustomSongs.map((song) => {
                  const stars = profile.progress[song.id]?.stars ?? 0;
                  return (
                    <article
                      key={song.id}
                      className="storybook-card rounded-[1.75rem] border-2 overflow-hidden flex flex-col justify-between transition-all hover:-translate-y-1"
                      style={{ borderColor: 'var(--pill-border)' }}
                    >
                      <SongCoverArt
                        songId={song.id}
                        title={song.title}
                        emoji={song.emoji}
                        genre="midi"
                      />

                      <div className="p-4 flex flex-col gap-3 flex-1 justify-between">
                        <div className="flex items-start justify-between gap-2">
                          <div className="min-w-0">
                            <h3 className="font-display font-bold text-base sm:text-lg leading-tight truncate">
                              {song.title}
                            </h3>
                            <p
                              className="text-xs font-semibold mt-0.5 truncate"
                              style={{ color: 'var(--text-secondary)' }}
                            >
                              {song.subtitle || 'MIDI'}
                            </p>
                          </div>
                          <div className="flex items-center gap-0.5 shrink-0 pt-0.5">
                            {[1, 2, 3].map((s) => (
                              <Star
                                key={s}
                                className={`w-4 h-4 ${
                                  s <= stars ? 'text-amber-400 fill-amber-400' : 'opacity-20'
                                }`}
                              />
                            ))}
                          </div>
                        </div>

                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => openLesson(song, 'wait')}
                            className="btn-tactile flex-1 py-2.5 px-3 rounded-2xl bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-400 hover:to-pink-400 text-white border-purple-700 font-display font-bold text-sm flex items-center justify-center gap-1.5 shadow-sm"
                          >
                            <Play className="w-4 h-4 fill-white" />
                            <span>Tocar</span>
                          </button>
                          <button
                            type="button"
                            onClick={() => openLesson(song, 'demo')}
                            className="btn-tactile p-2.5 rounded-2xl border font-display font-bold"
                            style={{
                              backgroundColor: 'var(--pill-bg)',
                              borderColor: 'var(--pill-border)',
                              color: 'var(--pill-text)'
                            }}
                            title="Escuchar Demo"
                            aria-label="Escuchar Demo"
                          >
                            <Volume2 className="w-4 h-4" />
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
                            aria-label="Eliminar canción"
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

                  return (
                    <article
                      key={entry.id}
                      className="storybook-card rounded-[1.75rem] border-2 overflow-hidden flex flex-col justify-between transition-all hover:-translate-y-1"
                      style={{
                        borderColor: entry.featured
                          ? 'rgba(244, 114, 182, 0.55)'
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
                          <div className="flex items-start justify-between gap-2">
                            <div className="min-w-0">
                              <h3 className="font-display font-bold text-base sm:text-lg leading-tight truncate">
                                {entry.title}
                              </h3>
                              <p
                                className="text-xs font-semibold mt-0.5 truncate"
                                style={{ color: 'var(--text-secondary)' }}
                              >
                                {entry.artist}
                              </p>
                            </div>
                            <div className="flex items-center gap-0.5 shrink-0 pt-0.5">
                              {[1, 2, 3].map((s) => (
                                <Star
                                  key={s}
                                  className={`w-4 h-4 ${
                                    s <= activeStars
                                      ? 'text-amber-400 fill-amber-400'
                                      : 'opacity-20'
                                  }`}
                                />
                              ))}
                            </div>
                          </div>

                          {/* Clean 3-Tier Difficulty Pills */}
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
                                    isSelected ? 'shadow-sm scale-[1.02]' : 'opacity-75 hover:opacity-100'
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
                        </div>

                        {/* Clean Tactile Play + Demo Actions */}
                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => openLesson(activeVariant, 'wait')}
                            className="btn-tactile flex-1 py-2.5 px-3 rounded-2xl bg-gradient-to-r from-purple-500 via-fuchsia-500 to-pink-500 hover:from-purple-400 hover:to-pink-400 text-white border-purple-700 font-display font-bold text-sm flex items-center justify-center gap-1.5 shadow-tactile-lila"
                          >
                            <Play className="w-4 h-4 fill-white" />
                            <span>Tocar</span>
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
                            <span>Demo</span>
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
        micModalOpen={micModalOpen}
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
