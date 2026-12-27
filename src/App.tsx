import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  Award,
  BookOpen,
  CheckCircle2,
  Flame,
  Gamepad2,
  GraduationCap,
  Mic,
  Music,
  Play,
  Plus,
  Search,
  Settings,
  Sparkles,
  Star,
  Trash2,
  Volume2,
  X
} from 'lucide-react';
import { MicStatus, micListener } from './audio/micListener';
import { pianoSynth } from './audio/pianoSynth';
import { ALL_LESSONS, COURSES, getNextLesson } from './data/curriculum';
import {
  addCustomSong,
  computeBadges,
  deleteCustomSong,
  getTotalStars,
  loadProfile,
  markTheoryCompleted,
  recordLessonResult,
  saveProfile
} from './data/storage';
import { getTheoryForCourse } from './data/theory';
import { Lesson, PitchDetection, PlayMode, UserProfile, UserSettings } from './types/music';
import { FreePlayStage } from './components/FreePlayStage';
import { LessonPlayer } from './components/LessonPlayer';
import { MicCalibrationModal } from './components/MicCalibrationModal';
import { MidiImportModal } from './components/MidiImportModal';
import { NoteGame } from './components/NoteGame';
import { SettingsModal } from './components/SettingsModal';
import { TheoryClassModal } from './components/TheoryClassModal';

type AppScreen = 'home' | 'lesson' | 'game' | 'freeplay';
type MainMode = 'academia' | 'libre';
type SongFilter = 'todas' | 'destacadas' | 'facil' | 'medio' | 'desafio' | 'dos-manos' | 'midi';

export function App() {
  const [profile, setProfile] = useState<UserProfile>(() => loadProfile());
  const [screen, setScreen] = useState<AppScreen>('home');
  const [mainMode, setMainMode] = useState<MainMode>('academia');
  const [activeLesson, setActiveLesson] = useState<Lesson | null>(null);
  const [lessonInitialMode, setLessonInitialMode] = useState<PlayMode>('wait');
  const [activeTheoryCourseId, setActiveTheoryCourseId] = useState<string | null>(null);
  const [songFilter, setSongFilter] = useState<SongFilter>('todas');
  const [songSearch, setSongSearch] = useState('');
  const [micModalOpen, setMicModalOpen] = useState(false);
  const [midiModalOpen, setMidiModalOpen] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [achievementsOpen, setAchievementsOpen] = useState(false);

  // Live microphone state shared across all screens
  const [micStatus, setMicStatus] = useState<MicStatus>('idle');
  const [micError, setMicError] = useState<string | undefined>(undefined);
  const [livePitch, setLivePitch] = useState<PitchDetection | null>(null);
  const [liveRms, setLiveRms] = useState<number>(0);
  const [lastTriggeredNote, setLastTriggeredNote] = useState<{ midi: number; seq: number } | null>(
    null
  );
  const seqRef = useRef(0);

  // Bind global micListener callbacks once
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
      onNoteTriggered: (midi) => {
        seqRef.current += 1;
        setLastTriggeredNote({ midi, seq: seqRef.current });
      }
    });
    return () => {
      micListener.stop();
    };
  }, []);

  // Sync sensitivity & noise floor with micListener
  useEffect(() => {
    micListener.setSensitivity(profile.settings.sensitivity, profile.settings.noiseFloor);
  }, [profile.settings.sensitivity, profile.settings.noiseFloor]);

  const updateSettings = useCallback((patch: Partial<UserSettings>) => {
    setProfile((prev) => {
      const next: UserProfile = {
        ...prev,
        settings: { ...prev.settings, ...patch }
      };
      saveProfile(next);
      return next;
    });
  }, []);

  const handleStartMic = useCallback(async () => {
    pianoSynth.unlock();
    return micListener.start();
  }, []);

  const handleStopMic = useCallback(() => {
    micListener.stop();
  }, []);

  const handleCalibrateNoise = useCallback(async () => {
    return micListener.calibrateNoiseFloor(1500);
  }, []);

  const openLesson = useCallback((lesson: Lesson, mode: PlayMode = 'wait') => {
    pianoSynth.unlock();
    setLessonInitialMode(mode);
    setActiveLesson(lesson);
    setScreen('lesson');
  }, []);

  const handleLessonComplete = useCallback(
    (accuracy: number, maxStreak: number, notesHit: number, elapsedSeconds: number) => {
      if (!activeLesson) return 1;
      let earned = 1;
      setProfile((prev) => {
        const { nextProfile, starsEarned } = recordLessonResult(
          prev,
          activeLesson.id,
          accuracy,
          maxStreak,
          notesHit,
          elapsedSeconds
        );
        earned = starsEarned;
        return nextProfile;
      });
      return earned;
    },
    [activeLesson]
  );

  const handleCompleteTheory = useCallback((courseId: string) => {
    setProfile((prev) => markTheoryCompleted(prev, courseId));
  }, []);

  const handleFinishGame = useCallback((score: number) => {
    setProfile((prev) => {
      if (score <= prev.gameBestScore) return prev;
      const next = { ...prev, gameBestScore: score };
      saveProfile(next);
      return next;
    });
  }, []);

  const handleImportMidi = useCallback(
    (lesson: Lesson) => {
      setProfile((prev) => addCustomSong(prev, lesson));
      openLesson(lesson, 'wait');
    },
    [openLesson]
  );

  const handleDeleteCustomSong = useCallback((songId: string) => {
    setProfile((prev) => deleteCustomSong(prev, songId));
  }, []);

  const totalStars = useMemo(() => getTotalStars(profile), [profile]);
  const badges = useMemo(() => computeBadges(profile), [profile]);
  const unlockedBadgesCount = badges.filter((b) => b.unlocked).length;
  const completedLessonsCount = useMemo(
    () => ALL_LESSONS.filter((l) => (profile.progress[l.id]?.stars ?? 0) > 0).length,
    [profile.progress]
  );

  // Recommend next uncompleted lesson for Olivia's Academia hero card
  const recommendedLesson = useMemo(() => {
    return ALL_LESSONS.find((l) => (profile.progress[l.id]?.stars ?? 0) === 0) ?? ALL_LESSONS[0];
  }, [profile.progress]);

  const recommendedCourse = useMemo(() => {
    return COURSES.find((c) => c.id === recommendedLesson.courseId) ?? COURSES[0];
  }, [recommendedLesson.courseId]);

  const needsRecommendedTheory = !profile.completedTheoryIds.includes(recommendedCourse.id);

  // Songbook for LIBRE mode: custom MIDI + featured songs first + all songs
  const allSongbookSongs = useMemo(() => {
    const builtInSongs = ALL_LESSONS.filter((l) => l.category === 'cancion');
    const featured = builtInSongs.filter((l) => l.isFeatured);
    const others = builtInSongs.filter((l) => !l.isFeatured);
    return [...profile.customSongs, ...featured, ...others];
  }, [profile.customSongs]);

  const filteredSongbook = useMemo(() => {
    const query = songSearch.trim().toLowerCase();
    return allSongbookSongs.filter((song) => {
      if (songFilter === 'destacadas' && !song.isFeatured) return false;
      if (songFilter === 'facil' && song.difficulty !== 'facil') return false;
      if (songFilter === 'medio' && song.difficulty !== 'medio') return false;
      if (songFilter === 'desafio' && song.difficulty !== 'desafio') return false;
      if (songFilter === 'dos-manos' && song.handFocus !== 'both') return false;
      if (songFilter === 'midi' && !song.isCustomMidi) return false;

      if (query) {
        const hay = `${song.title} ${song.subtitle} ${song.description}`.toLowerCase();
        if (!hay.includes(query)) return false;
      }
      return true;
    });
  }, [allSongbookSongs, songFilter, songSearch]);

  const activeTheoryModule = activeTheoryCourseId ? getTheoryForCourse(activeTheoryCourseId) ?? null : null;
  const activeTheoryFirstLesson = useMemo(() => {
    if (!activeTheoryCourseId) return undefined;
    return COURSES.find((c) => c.id === activeTheoryCourseId)?.lessons[0];
  }, [activeTheoryCourseId]);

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
          livePitch={livePitch}
          liveRms={liveRms}
          lastTriggeredNote={lastTriggeredNote}
          onUpdateSettings={updateSettings}
          onOpenMicModal={() => setMicModalOpen(true)}
          onStartMicQuick={handleStartMic}
          onComplete={handleLessonComplete}
          onSelectLesson={(next) => openLesson(next, 'wait')}
          onBack={() => setScreen('home')}
        />
        <MicCalibrationModal
          open={micModalOpen}
          onClose={() => setMicModalOpen(false)}
          micStatus={micStatus}
          micError={micError}
          livePitch={livePitch}
          liveRms={liveRms}
          settings={profile.settings}
          onStartMic={handleStartMic}
          onStopMic={handleStopMic}
          onCalibrateNoise={handleCalibrateNoise}
          onUpdateSettings={updateSettings}
        />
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
          onOpenMicModal={() => setMicModalOpen(true)}
          onFinishGame={handleFinishGame}
          onBack={() => setScreen('home')}
        />
        <MicCalibrationModal
          open={micModalOpen}
          onClose={() => setMicModalOpen(false)}
          micStatus={micStatus}
          micError={micError}
          livePitch={livePitch}
          liveRms={liveRms}
          settings={profile.settings}
          onStartMic={handleStartMic}
          onStopMic={handleStopMic}
          onCalibrateNoise={handleCalibrateNoise}
          onUpdateSettings={updateSettings}
        />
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
          onOpenMicModal={() => setMicModalOpen(true)}
          onBack={() => setScreen('home')}
        />
        <MicCalibrationModal
          open={micModalOpen}
          onClose={() => setMicModalOpen(false)}
          micStatus={micStatus}
          micError={micError}
          livePitch={livePitch}
          liveRms={liveRms}
          settings={profile.settings}
          onStartMic={handleStartMic}
          onStopMic={handleStopMic}
          onCalibrateNoise={handleCalibrateNoise}
          onUpdateSettings={updateSettings}
        />
      </>
    );
  }

  // HOME DASHBOARD (iPad-first, 2 big sections: ACADEMIA & LIBRE)
  return (
    <div className="min-h-screen flex flex-col">
      {/* Top Navbar */}
      <header className="sticky top-0 z-30 bg-slate-950/85 backdrop-blur-xl border-b border-slate-800/80 px-4 sm:px-8 py-3.5">
        <div className="max-w-6xl mx-auto flex flex-wrap items-center justify-between gap-3">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-sky-400 via-indigo-500 to-fuchsia-500 flex items-center justify-center text-2xl shadow-lg shadow-indigo-500/30">
              🎹
            </div>
            <div>
              <div className="font-black text-lg sm:text-xl tracking-tight text-white leading-none">
                Simply <span className="text-sky-400">{profile.settings.studentName}</span>
              </div>
              <div className="text-xs text-slate-400 font-semibold mt-0.5">
                Academia de piano + Cancionero libre
              </div>
            </div>
          </div>

          {/* Stats + Logros + Mic + Settings */}
          <div className="flex items-center gap-2 sm:gap-2.5">
            <button
              type="button"
              onClick={() => setAchievementsOpen(true)}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-amber-500/15 hover:bg-amber-500/25 border border-amber-400/30 text-amber-300 font-black text-xs sm:text-sm transition-colors"
              title="Ver logros y progreso"
            >
              <Award className="w-4 h-4 text-amber-300" />
              <span>⭐ {totalStars.earned}</span>
              <span className="hidden md:inline text-amber-200/80 font-bold">
                · {unlockedBadgesCount}/{badges.length}
              </span>
            </button>

            <div className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-orange-500/15 border border-orange-400/30 text-orange-300 font-black text-sm">
              <Flame className="w-4 h-4" />
              {profile.streakDays} {profile.streakDays === 1 ? 'día' : 'días'}
            </div>

            <button
              type="button"
              onClick={() => setMicModalOpen(true)}
              className={`px-3.5 py-2 rounded-xl font-extrabold text-xs sm:text-sm flex items-center gap-1.5 border transition-all ${
                micStatus === 'listening'
                  ? 'bg-emerald-500/20 border-emerald-400/50 text-emerald-300 shadow-lg shadow-emerald-500/10'
                  : 'bg-sky-500/20 border-sky-400/50 text-sky-200 hover:bg-sky-500/30'
              }`}
            >
              <Mic className="w-4 h-4" />
              <span className="hidden xs:inline">
                {micStatus === 'listening' ? 'Micrófono Listo' : 'Conectar Micrófono'}
              </span>
              <span className="xs:hidden">{micStatus === 'listening' ? 'Mic OK' : 'Mic'}</span>
            </button>

            <button
              type="button"
              onClick={() => setSettingsOpen(true)}
              className="p-2.5 rounded-xl bg-slate-800/90 hover:bg-slate-700 text-slate-200 border border-slate-700"
              aria-label="Ajustes"
            >
              <Settings className="w-5 h-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-8 py-6 space-y-6">
        {/* TWO MAIN SECTIONS SELECTOR: ACADEMIA vs LIBRE */}
        <section className="grid grid-cols-1 sm:grid-cols-2 gap-3.5" aria-label="Elegir modo">
          <button
            type="button"
            onClick={() => setMainMode('academia')}
            className={`relative overflow-hidden text-left p-5 rounded-3xl border-2 transition-all active:scale-[0.99] ${
              mainMode === 'academia'
                ? 'bg-gradient-to-br from-sky-600 via-indigo-600 to-blue-700 border-sky-300 shadow-2xl shadow-indigo-900/50'
                : 'bg-slate-900/85 hover:bg-slate-900 border-slate-800 hover:border-sky-500/50'
            }`}
          >
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-3.5">
                <div
                  className={`w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 ${
                    mainMode === 'academia'
                      ? 'bg-white/20 text-white backdrop-blur'
                      : 'bg-sky-500/15 text-sky-300'
                  }`}
                >
                  <GraduationCap className="w-7 h-7" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-xl sm:text-2xl font-black tracking-tight text-white">
                      ACADEMIA
                    </span>
                    {mainMode === 'academia' && (
                      <span className="px-2 py-0.5 rounded-full bg-white/20 text-white text-[10px] font-black uppercase">
                        Activo
                      </span>
                    )}
                  </div>
                  <p
                    className={`text-xs sm:text-sm font-semibold mt-0.5 ${
                      mainMode === 'academia' ? 'text-sky-100' : 'text-slate-400'
                    }`}
                  >
                    Te enseño paso a paso por niveles: teoría, postura, lectura y técnica
                  </p>
                </div>
              </div>
            </div>
            <div className="mt-3.5 flex flex-wrap items-center gap-2 text-[11px] font-extrabold">
              <span
                className={`px-2.5 py-1 rounded-full ${
                  mainMode === 'academia'
                    ? 'bg-slate-950/30 text-white'
                    : 'bg-slate-800 text-slate-300'
                }`}
              >
                📖 {profile.completedTheoryIds.length}/{COURSES.length} clases de teoría
              </span>
              <span
                className={`px-2.5 py-1 rounded-full ${
                  mainMode === 'academia'
                    ? 'bg-slate-950/30 text-white'
                    : 'bg-slate-800 text-slate-300'
                }`}
              >
                🎹 {completedLessonsCount}/{ALL_LESSONS.length} lecciones
              </span>
            </div>
          </button>

          <button
            type="button"
            onClick={() => setMainMode('libre')}
            className={`relative overflow-hidden text-left p-5 rounded-3xl border-2 transition-all active:scale-[0.99] ${
              mainMode === 'libre'
                ? 'bg-gradient-to-br from-fuchsia-600 via-purple-600 to-indigo-700 border-fuchsia-300 shadow-2xl shadow-purple-900/50'
                : 'bg-slate-900/85 hover:bg-slate-900 border-slate-800 hover:border-fuchsia-500/50'
            }`}
          >
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-3.5">
                <div
                  className={`w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 ${
                    mainMode === 'libre'
                      ? 'bg-white/20 text-white backdrop-blur'
                      : 'bg-fuchsia-500/15 text-fuchsia-300'
                  }`}
                >
                  <Music className="w-7 h-7" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-xl sm:text-2xl font-black tracking-tight text-white">
                      LIBRE
                    </span>
                    {mainMode === 'libre' && (
                      <span className="px-2 py-0.5 rounded-full bg-white/20 text-white text-[10px] font-black uppercase">
                        Activo
                      </span>
                    )}
                  </div>
                  <p
                    className={`text-xs sm:text-sm font-semibold mt-0.5 ${
                      mainMode === 'libre' ? 'text-fuchsia-100' : 'text-slate-400'
                    }`}
                  >
                    Cancionero completo para aprender tus temas favoritos + Piano Libre y MIDI
                  </p>
                </div>
              </div>
            </div>
            <div className="mt-3.5 flex flex-wrap items-center gap-2 text-[11px] font-extrabold">
              <span
                className={`px-2.5 py-1 rounded-full ${
                  mainMode === 'libre'
                    ? 'bg-slate-950/30 text-white'
                    : 'bg-slate-800 text-slate-300'
                }`}
              >
                🎵 {allSongbookSongs.length} canciones listas
              </span>
              <span
                className={`px-2.5 py-1 rounded-full ${
                  mainMode === 'libre'
                    ? 'bg-slate-950/30 text-white'
                    : 'bg-slate-800 text-slate-300'
                }`}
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
            {/* Teacher Guided Next Step Banner + Note Reading Trainer */}
            <section className="grid grid-cols-1 lg:grid-cols-3 gap-4">
              <div className="lg:col-span-2 relative overflow-hidden rounded-3xl bg-slate-900/95 border border-sky-500/30 p-5 sm:p-6 shadow-xl flex flex-col justify-between">
                <div className="absolute -right-8 -top-8 w-40 h-40 rounded-full bg-sky-500/10 blur-2xl pointer-events-none" />
                <div>
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-sky-500/15 border border-sky-400/30 text-sky-300 text-xs font-extrabold">
                    <Sparkles className="w-3.5 h-3.5" />
                    👩‍🏫 Tu Profe · Siguiente paso en {recommendedCourse.title}
                  </span>
                  <h1 className="text-xl sm:text-2xl font-black text-white mt-3 leading-tight">
                    {needsRecommendedTheory
                      ? `📖 Empezá por la Clase de Teoría del Nivel ${recommendedCourse.order}`
                      : `${recommendedLesson.emoji ?? '🎹'} ${recommendedLesson.title}`}
                  </h1>
                  <p className="text-slate-300 text-sm mt-1.5 max-w-xl font-medium">
                    {needsRecommendedTheory
                      ? `Antes de tocar las canciones de este nivel, te explico en 2 minutos los conceptos clave con ejemplos sonoros.`
                      : recommendedLesson.description}
                  </p>
                </div>

                <div className="mt-5 flex flex-wrap items-center gap-2.5">
                  {needsRecommendedTheory ? (
                    <>
                      <button
                        type="button"
                        onClick={() => setActiveTheoryCourseId(recommendedCourse.id)}
                        className="px-5 py-3 rounded-2xl bg-sky-500 hover:bg-sky-400 text-white font-black text-sm sm:text-base shadow-lg shadow-sky-500/25 flex items-center gap-2 transition-transform active:scale-95"
                      >
                        <BookOpen className="w-5 h-5" />
                        Abrir Clase de Teoría
                      </button>
                      <button
                        type="button"
                        onClick={() => openLesson(recommendedLesson, 'wait')}
                        className="px-4 py-3 rounded-2xl bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 font-extrabold text-sm flex items-center gap-2"
                      >
                        <Play className="w-4 h-4" />
                        Ir directo a practicar
                      </button>
                    </>
                  ) : (
                    <>
                      <button
                        type="button"
                        onClick={() => openLesson(recommendedLesson, 'wait')}
                        className="px-5 py-3 rounded-2xl bg-sky-500 hover:bg-sky-400 text-white font-black text-sm sm:text-base shadow-lg shadow-sky-500/25 flex items-center gap-2 transition-transform active:scale-95"
                      >
                        <Play className="w-5 h-5 fill-white" />
                        Continuar Lección
                      </button>
                      <button
                        type="button"
                        onClick={() => setActiveTheoryCourseId(recommendedCourse.id)}
                        className="px-4 py-3 rounded-2xl bg-slate-800 hover:bg-slate-700 text-sky-200 border border-slate-700 font-extrabold text-sm flex items-center gap-2"
                      >
                        <BookOpen className="w-4 h-4" />
                        Repasar Teoría
                      </button>
                    </>
                  )}
                </div>
              </div>

              {/* Side Academia Tools: Note Reading Game + Achievements */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-3">
                <button
                  type="button"
                  onClick={() => {
                    pianoSynth.unlock();
                    setScreen('game');
                  }}
                  className="p-4 rounded-2xl bg-slate-900/90 hover:bg-slate-800/90 border border-slate-800 hover:border-amber-400/50 text-left flex items-center gap-3.5 transition-all group"
                >
                  <div className="w-12 h-12 rounded-2xl bg-amber-500/20 text-amber-300 flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                    <Gamepad2 className="w-6 h-6" />
                  </div>
                  <div>
                    <div className="font-black text-white text-sm sm:text-base">
                      Juego: ¿Dónde está la nota?
                    </div>
                    <div className="text-xs text-slate-400">
                      Entrená lectura del pentagrama · Récord {profile.gameBestScore} pts
                    </div>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => setAchievementsOpen(true)}
                  className="p-4 rounded-2xl bg-slate-900/90 hover:bg-slate-800/90 border border-slate-800 hover:border-emerald-400/50 text-left flex items-center gap-3.5 transition-all group"
                >
                  <div className="w-12 h-12 rounded-2xl bg-emerald-500/20 text-emerald-300 flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                    <Award className="w-6 h-6" />
                  </div>
                  <div>
                    <div className="font-black text-white text-sm sm:text-base">
                      Medallas de {profile.settings.studentName}
                    </div>
                    <div className="text-xs text-slate-400">
                      {unlockedBadgesCount} de {badges.length} medallas · ⭐ {totalStars.earned}/
                      {totalStars.max}
                    </div>
                  </div>
                </button>
              </div>
            </section>

            {/* 6 Progressive Academy Levels */}
            <div className="space-y-6">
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

                return (
                  <section
                    key={course.id}
                    className="rounded-3xl bg-slate-900/80 border border-slate-800 overflow-hidden shadow-xl"
                  >
                    {/* Level Header */}
                    <div
                      className={`px-5 sm:px-6 py-4 bg-gradient-to-r ${course.gradient} flex flex-wrap items-center justify-between gap-3`}
                    >
                      <div className="flex items-center gap-3">
                        <span className="w-11 h-11 rounded-2xl bg-white/20 backdrop-blur flex items-center justify-center text-2xl">
                          {course.badgeEmoji}
                        </span>
                        <div>
                          <h2 className="text-lg sm:text-xl font-black text-white leading-tight">
                            {course.title}
                          </h2>
                          <p className="text-xs sm:text-sm text-white/85 font-medium">
                            {course.description}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center gap-2">
                        <div className="px-3 py-1.5 rounded-full bg-slate-950/30 text-white font-black text-xs">
                          {progressPct}% completado
                        </div>
                        <div className="px-3.5 py-1.5 rounded-full bg-slate-950/30 text-white font-black text-xs sm:text-sm flex items-center gap-1.5">
                          <Star className="w-4 h-4 fill-amber-300 text-amber-300" />
                          {courseStars} / {maxCourseStars}
                        </div>
                      </div>
                    </div>

                    <div className="p-4 sm:p-5 space-y-4">
                      {/* Interactive Theory Class Card for this Level */}
                      {theory && (
                        <button
                          type="button"
                          onClick={() => setActiveTheoryCourseId(course.id)}
                          className={`w-full p-4 rounded-2xl border text-left flex flex-wrap sm:flex-nowrap items-center justify-between gap-3 transition-all active:scale-[0.99] ${
                            theoryDone
                              ? 'bg-emerald-500/10 hover:bg-emerald-500/15 border-emerald-400/35'
                              : 'bg-indigo-500/12 hover:bg-indigo-500/20 border-indigo-400/40 shadow-md'
                          }`}
                        >
                          <div className="flex items-center gap-3.5 min-w-0">
                            <div
                              className={`w-12 h-12 rounded-2xl flex items-center justify-center text-2xl shrink-0 ${
                                theoryDone ? 'bg-emerald-500/20' : 'bg-indigo-500/25'
                              }`}
                            >
                              👩‍🏫
                            </div>
                            <div className="min-w-0">
                              <div className="flex flex-wrap items-center gap-2">
                                <span className="text-[11px] font-black uppercase tracking-wide text-indigo-300">
                                  Clase de Teoría · {theory.durationLabel}
                                </span>
                                {theoryDone ? (
                                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 text-[10px] font-black">
                                    <CheckCircle2 className="w-3 h-3" /> Completada
                                  </span>
                                ) : (
                                  <span className="px-2 py-0.5 rounded-full bg-amber-400/20 text-amber-300 text-[10px] font-black">
                                    Paso 1 · ¡Empezá acá!
                                  </span>
                                )}
                              </div>
                              <h3 className="font-black text-white text-sm sm:text-base mt-0.5">
                                {theory.title}
                              </h3>
                              <p className="text-xs text-slate-300 mt-0.5">{theory.subtitle}</p>
                            </div>
                          </div>

                          <span
                            className={`px-4 py-2 rounded-xl font-black text-xs sm:text-sm shrink-0 flex items-center gap-1.5 ${
                              theoryDone
                                ? 'bg-slate-800 text-emerald-300 border border-emerald-400/30'
                                : 'bg-indigo-500 text-white shadow-lg shadow-indigo-500/25'
                            }`}
                          >
                            <BookOpen className="w-4 h-4" />
                            {theoryDone ? 'Repasar' : 'Ver Clase'}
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
                              className="group p-4 rounded-2xl bg-slate-950/70 hover:bg-slate-800/90 border border-slate-800 hover:border-sky-400/60 text-left flex flex-col justify-between gap-3 transition-all active:scale-[0.98]"
                            >
                              <div>
                                <div className="flex items-center justify-between gap-2 mb-2">
                                  <div className="flex items-center gap-2">
                                    <span className="text-2xl">{lesson.emoji ?? '🎵'}</span>
                                    <span className="px-2 py-0.5 rounded-full bg-slate-800 text-slate-300 text-[10px] font-black">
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
                                            : 'text-slate-700'
                                        }`}
                                      />
                                    ))}
                                  </div>
                                </div>

                                <h3 className="font-black text-white text-sm sm:text-base group-hover:text-sky-300 transition-colors">
                                  {lesson.title}
                                </h3>
                                <p className="text-xs text-slate-400 mt-0.5 line-clamp-2">
                                  {lesson.subtitle}
                                </p>
                              </div>

                              <div className="flex items-center justify-between text-[11px] font-bold text-slate-400 pt-2 border-t border-slate-800/80">
                                <span>
                                  {lesson.handFocus === 'both'
                                    ? '👐 2 Manos'
                                    : lesson.handFocus === 'left'
                                      ? '🤚 Izquierda'
                                      : '✋ Derecha'}
                                </span>
                                <span className="text-sky-400 group-hover:translate-x-0.5 transition-transform">
                                  Tocar →
                                </span>
                              </div>
                            </button>
                          );
                        })}
                      </div>
                    </div>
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
            <section className="rounded-3xl bg-gradient-to-r from-fuchsia-950/70 via-purple-950/70 to-indigo-950/70 border border-fuchsia-500/30 p-5 sm:p-6 flex flex-wrap items-center justify-between gap-4 shadow-xl">
              <div className="max-w-xl">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-fuchsia-500/20 border border-fuchsia-400/35 text-fuchsia-200 text-xs font-extrabold">
                  <Music className="w-3.5 h-3.5" />
                  Modo Libre · Cancionero de {profile.settings.studentName}
                </span>
                <h1 className="text-xl sm:text-2xl font-black text-white mt-2.5">
                  Elegí la canción que quieras aprender a tu ritmo
                </h1>
                <p className="text-xs sm:text-sm text-slate-300 mt-1 font-medium">
                  Tocá <strong className="text-white">Aprender</strong> para practicar nota por nota
                  (con control de velocidad 30%–120%), o <strong className="text-white">Demo</strong>{' '}
                  para escuchar cómo suena primero.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => {
                    pianoSynth.unlock();
                    setScreen('freeplay');
                  }}
                  className="px-4 py-3 rounded-2xl bg-sky-500/20 hover:bg-sky-500/30 text-sky-200 border border-sky-400/40 font-black text-sm flex items-center gap-2 transition-all active:scale-95"
                >
                  <Music className="w-4 h-4" />
                  Piano Libre en Vivo
                </button>
                <button
                  type="button"
                  onClick={() => setMidiModalOpen(true)}
                  className="px-4 py-3 rounded-2xl bg-gradient-to-r from-fuchsia-500 to-indigo-500 hover:from-fuchsia-400 hover:to-indigo-400 text-white font-black text-sm shadow-lg flex items-center gap-2 transition-all active:scale-95"
                >
                  <Plus className="w-4 h-4" />
                  Importar archivo .mid
                </button>
              </div>
            </section>

            {/* Search + Category Filters */}
            <section className="flex flex-col md:flex-row md:items-center justify-between gap-3">
              <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
                {(
                  [
                    { id: 'todas', label: `Todas (${allSongbookSongs.length})` },
                    { id: 'destacadas', label: '✨ Destacadas' },
                    { id: 'facil', label: '🟢 Fáciles' },
                    { id: 'medio', label: '🟡 Intermedias' },
                    { id: 'desafio', label: '🔴 Avanzadas' },
                    { id: 'dos-manos', label: '👐 2 Manos' },
                    ...(profile.customSongs.length > 0
                      ? [{ id: 'midi' as const, label: `💜 Mis MIDI (${profile.customSongs.length})` }]
                      : [])
                  ] as const
                ).map((chip) => {
                  const active = songFilter === chip.id;
                  return (
                    <button
                      key={chip.id}
                      type="button"
                      onClick={() => setSongFilter(chip.id)}
                      className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-extrabold shrink-0 border transition-all ${
                        active
                          ? 'bg-fuchsia-500 text-white border-fuchsia-300 shadow-lg shadow-fuchsia-500/25'
                          : 'bg-slate-900 hover:bg-slate-800 text-slate-300 border-slate-800'
                      }`}
                    >
                      {chip.label}
                    </button>
                  );
                })}
              </div>

              <div className="relative md:w-72 shrink-0">
                <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="search"
                  value={songSearch}
                  onChange={(e) => setSongSearch(e.target.value)}
                  placeholder="Buscar canción (ej. River, Danse...)"
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-900 border border-slate-800 focus:border-fuchsia-400 focus:outline-none text-sm text-white placeholder:text-slate-500 font-semibold"
                />
              </div>
            </section>

            {/* Songbook Cards */}
            {filteredSongbook.length === 0 ? (
              <div className="p-10 rounded-3xl bg-slate-900/70 border border-slate-800 text-center space-y-2">
                <div className="text-3xl">🔍</div>
                <div className="font-black text-white">No encontramos canciones con ese filtro</div>
                <button
                  type="button"
                  onClick={() => {
                    setSongFilter('todas');
                    setSongSearch('');
                  }}
                  className="mt-2 px-4 py-2 rounded-xl bg-fuchsia-500/20 text-fuchsia-200 font-extrabold text-sm"
                >
                  Ver todas las canciones
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {filteredSongbook.map((song) => {
                  const stars = profile.progress[song.id]?.stars ?? 0;
                  return (
                    <div
                      key={song.id}
                      className={`p-4 rounded-2xl bg-slate-900/90 border flex flex-col justify-between gap-3 transition-all ${
                        song.isFeatured
                          ? 'border-fuchsia-400/40 hover:border-fuchsia-400 shadow-lg shadow-fuchsia-950/30'
                          : 'border-slate-800 hover:border-sky-400/50'
                      }`}
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2 mb-2">
                          <div className="flex flex-wrap items-center gap-1.5">
                            <span className="text-2xl">{song.emoji ?? '🎶'}</span>
                            <span
                              className={`px-2 py-0.5 rounded-full text-[10px] font-black uppercase ${
                                song.isCustomMidi
                                  ? 'bg-fuchsia-500/20 text-fuchsia-300'
                                  : song.difficulty === 'facil'
                                    ? 'bg-emerald-500/20 text-emerald-300'
                                    : song.difficulty === 'medio'
                                      ? 'bg-amber-500/20 text-amber-300'
                                      : 'bg-rose-500/20 text-rose-300'
                              }`}
                            >
                              {song.isCustomMidi
                                ? 'MIDI Propio'
                                : song.difficulty === 'facil'
                                  ? 'Fácil'
                                  : song.difficulty === 'medio'
                                    ? 'Intermedio'
                                    : 'Avanzado'}
                            </span>
                            {song.isFeatured && (
                              <span className="px-2 py-0.5 rounded-full bg-sky-500/20 text-sky-300 text-[10px] font-black uppercase">
                                ✨ Destacada
                              </span>
                            )}
                          </div>
                          <div className="flex items-center gap-0.5 shrink-0">
                            {[1, 2, 3].map((s) => (
                              <Star
                                key={s}
                                className={`w-4 h-4 ${
                                  s <= stars ? 'text-amber-400 fill-amber-400' : 'text-slate-700'
                                }`}
                              />
                            ))}
                          </div>
                        </div>

                        <h3 className="font-black text-white text-base">{song.title}</h3>
                        <p className="text-xs text-slate-400 mt-0.5">{song.subtitle}</p>

                        <div className="mt-2.5 flex items-center gap-2 text-[11px] font-bold text-slate-400">
                          <span>
                            {song.handFocus === 'both'
                              ? '👐 2 Manos'
                              : song.handFocus === 'left'
                                ? '🤚 Izquierda'
                                : '✋ Derecha'}
                          </span>
                          <span>·</span>
                          <span>🎵 {song.bpm} BPM</span>
                          <span>·</span>
                          <span>{song.steps.length} notas</span>
                        </div>
                      </div>

                      <div className="flex items-center gap-2 pt-2.5 border-t border-slate-800">
                        <button
                          type="button"
                          onClick={() => openLesson(song, 'wait')}
                          className="flex-1 py-2.5 px-3 rounded-xl bg-fuchsia-500/20 hover:bg-fuchsia-500 text-fuchsia-200 hover:text-white font-black text-sm transition-colors flex items-center justify-center gap-1.5"
                        >
                          <Play className="w-4 h-4" />
                          Aprender
                        </button>
                        <button
                          type="button"
                          onClick={() => openLesson(song, 'demo')}
                          className="py-2.5 px-3 rounded-xl bg-slate-800 hover:bg-sky-500/25 text-sky-300 border border-slate-700 hover:border-sky-400/50 font-extrabold text-xs sm:text-sm transition-colors flex items-center gap-1.5"
                          title="Escuchar demostración"
                        >
                          <Volume2 className="w-4 h-4" />
                          Demo
                        </button>
                        {song.isCustomMidi && (
                          <button
                            type="button"
                            onClick={() => handleDeleteCustomSong(song.id)}
                            className="p-2.5 rounded-xl bg-slate-800 hover:bg-rose-500/20 text-slate-400 hover:text-rose-400"
                            title="Eliminar canción"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}
      </main>

      {/* Theory Class Modal */}
      <TheoryClassModal
        module={activeTheoryModule}
        studentName={profile.settings.studentName}
        isCompleted={
          activeTheoryCourseId ? profile.completedTheoryIds.includes(activeTheoryCourseId) : false
        }
        onClose={() => setActiveTheoryCourseId(null)}
        onCompleteTheory={handleCompleteTheory}
        onStartFirstLesson={
          activeTheoryFirstLesson
            ? () => openLesson(activeTheoryFirstLesson, 'wait')
            : undefined
        }
      />

      {/* Achievements & Progress Modal */}
      {achievementsOpen && (
        <div className="fixed inset-0 z-50 bg-slate-950/85 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto">
          <div className="w-full max-w-3xl rounded-3xl bg-slate-900 border border-slate-700/80 shadow-2xl overflow-hidden max-h-[90vh] flex flex-col">
            <div className="px-6 py-4 bg-gradient-to-r from-amber-500 via-orange-500 to-rose-500 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <span className="text-2xl">🏆</span>
                <div>
                  <h2 className="text-lg sm:text-xl font-black text-white">
                    Logros de {profile.settings.studentName}
                  </h2>
                  <p className="text-xs text-amber-100 font-semibold">
                    {unlockedBadgesCount} de {badges.length} medallas desbloqueadas
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setAchievementsOpen(false)}
                className="p-2 rounded-xl bg-slate-950/30 hover:bg-slate-950/50 text-white"
                aria-label="Cerrar logros"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-5 sm:p-6 overflow-y-auto space-y-5">
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                <div className="p-3.5 rounded-2xl bg-slate-950/70 border border-slate-800">
                  <div className="text-[11px] font-bold text-slate-400 uppercase">Estrellas</div>
                  <div className="text-2xl font-black text-amber-400 mt-1">
                    ⭐ {totalStars.earned}
                  </div>
                </div>
                <div className="p-3.5 rounded-2xl bg-slate-950/70 border border-slate-800">
                  <div className="text-[11px] font-bold text-slate-400 uppercase">Teoría</div>
                  <div className="text-2xl font-black text-indigo-400 mt-1">
                    📖 {profile.completedTheoryIds.length}/{COURSES.length}
                  </div>
                </div>
                <div className="p-3.5 rounded-2xl bg-slate-950/70 border border-slate-800">
                  <div className="text-[11px] font-bold text-slate-400 uppercase">Racha diaria</div>
                  <div className="text-2xl font-black text-orange-400 mt-1">
                    🔥 {profile.streakDays}d
                  </div>
                </div>
                <div className="p-3.5 rounded-2xl bg-slate-950/70 border border-slate-800">
                  <div className="text-[11px] font-bold text-slate-400 uppercase">Minutos</div>
                  <div className="text-2xl font-black text-emerald-400 mt-1">
                    ⏱️ {Math.max(0, Math.round(profile.totalPracticeSeconds / 60))}m
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {badges.map((b) => (
                  <div
                    key={b.id}
                    className={`p-4 rounded-2xl border text-center transition-all ${
                      b.unlocked
                        ? 'bg-gradient-to-b from-indigo-900/60 to-slate-900 border-indigo-400/50 shadow-lg'
                        : 'bg-slate-950/50 border-slate-800 opacity-55 grayscale'
                    }`}
                  >
                    <div className="text-3xl mb-1.5">{b.emoji}</div>
                    <div className="font-black text-sm text-white">{b.title}</div>
                    <div className="text-xs text-slate-400 mt-1">{b.description}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Modals */}
      <MicCalibrationModal
        open={micModalOpen}
        onClose={() => setMicModalOpen(false)}
        micStatus={micStatus}
        micError={micError}
        livePitch={livePitch}
        liveRms={liveRms}
        settings={profile.settings}
        onStartMic={handleStartMic}
        onStopMic={handleStopMic}
        onCalibrateNoise={handleCalibrateNoise}
        onUpdateSettings={updateSettings}
      />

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
      />
    </div>
  );
}

export default App;
