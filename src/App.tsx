import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  Award,
  BookOpen,
  Flame,
  Gamepad2,
  Mic,
  Music,
  Play,
  Plus,
  Settings,
  Sparkles,
  Star,
  Trash2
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
  recordLessonResult,
  saveProfile
} from './data/storage';
import { Lesson, PitchDetection, UserProfile, UserSettings } from './types/music';
import { FreePlayStage } from './components/FreePlayStage';
import { LessonPlayer } from './components/LessonPlayer';
import { MicCalibrationModal } from './components/MicCalibrationModal';
import { MidiImportModal } from './components/MidiImportModal';
import { NoteGame } from './components/NoteGame';
import { SettingsModal } from './components/SettingsModal';

type AppScreen = 'home' | 'lesson' | 'game' | 'freeplay';
type HomeTab = 'cursos' | 'cancionero' | 'logros';

export function App() {
  const [profile, setProfile] = useState<UserProfile>(() => loadProfile());
  const [screen, setScreen] = useState<AppScreen>('home');
  const [homeTab, setHomeTab] = useState<HomeTab>('cursos');
  const [activeLesson, setActiveLesson] = useState<Lesson | null>(null);
  const [micModalOpen, setMicModalOpen] = useState(false);
  const [midiModalOpen, setMidiModalOpen] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);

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

  const openLesson = useCallback((lesson: Lesson) => {
    pianoSynth.unlock();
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
      openLesson(lesson);
    },
    [openLesson]
  );

  const handleDeleteCustomSong = useCallback((songId: string) => {
    setProfile((prev) => deleteCustomSong(prev, songId));
  }, []);

  const totalStars = useMemo(() => getTotalStars(profile), [profile]);
  const badges = useMemo(() => computeBadges(profile), [profile]);
  const unlockedBadgesCount = badges.filter((b) => b.unlocked).length;

  // Recommend next uncompleted lesson for Olivia's hero button
  const recommendedLesson = useMemo(() => {
    return ALL_LESSONS.find((l) => (profile.progress[l.id]?.stars ?? 0) === 0) ?? ALL_LESSONS[0];
  }, [profile.progress]);

  const songbookLessons = useMemo(
    () => [
      ...profile.customSongs,
      ...ALL_LESSONS.filter((l) => l.category === 'cancion')
    ],
    [profile.customSongs]
  );

  // Active full-screen modes
  if (screen === 'lesson' && activeLesson) {
    return (
      <>
        <LessonPlayer
          lesson={activeLesson}
          nextLesson={getNextLesson(activeLesson.id)}
          settings={profile.settings}
          micStatus={micStatus}
          livePitch={livePitch}
          liveRms={liveRms}
          lastTriggeredNote={lastTriggeredNote}
          onUpdateSettings={updateSettings}
          onOpenMicModal={() => setMicModalOpen(true)}
          onStartMicQuick={handleStartMic}
          onComplete={handleLessonComplete}
          onSelectLesson={openLesson}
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

  // HOME DASHBOARD (iPad-first)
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
                Tu profesora de piano en casa · 100% local
              </div>
            </div>
          </div>

          {/* Stats + Mic + Settings */}
          <div className="flex items-center gap-2 sm:gap-3">
            <div className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-amber-500/15 border border-amber-400/30 text-amber-300 font-black text-sm">
              <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
              {totalStars.earned}/{totalStars.max}
            </div>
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
              {micStatus === 'listening' ? 'Micrófono Listo' : 'Conectar Micrófono'}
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

      {/* Body */}
      <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-8 py-6 space-y-6">
        {/* Hero Card: Continue Olivia's Journey + Quick Modes */}
        <section className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          <div className="lg:col-span-2 relative overflow-hidden rounded-3xl bg-gradient-to-br from-sky-600 via-indigo-600 to-purple-700 p-6 sm:p-7 shadow-2xl shadow-indigo-900/40 flex flex-col justify-between">
            <div className="absolute -right-8 -top-8 w-44 h-44 rounded-full bg-white/10 blur-2xl pointer-events-none" />
            <div>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/20 text-white text-xs font-extrabold backdrop-blur">
                <Sparkles className="w-3.5 h-3.5" />
                ¡Hola, {profile.settings.studentName}! ¿Practicamos hoy?
              </span>
              <h1 className="text-2xl sm:text-3xl font-black text-white mt-3 leading-tight">
                {recommendedLesson.emoji} {recommendedLesson.title}
              </h1>
              <p className="text-sky-100 text-sm sm:text-base mt-1.5 max-w-xl font-medium">
                {recommendedLesson.description}
              </p>
            </div>

            <div className="mt-5 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => openLesson(recommendedLesson)}
                className="px-6 py-3 rounded-2xl bg-white text-indigo-700 hover:bg-sky-50 font-black text-base shadow-xl flex items-center gap-2 transition-transform active:scale-95"
              >
                <Play className="w-5 h-5 fill-indigo-700" />
                Continuar Lección
              </button>

              {micStatus !== 'listening' && (
                <button
                  type="button"
                  onClick={() => setMicModalOpen(true)}
                  className="px-4 py-3 rounded-2xl bg-slate-950/35 hover:bg-slate-950/50 text-white border border-white/25 font-extrabold text-sm flex items-center gap-2"
                >
                  <Mic className="w-4 h-4" />
                  Probar Micrófono
                </button>
              )}
            </div>
          </div>

          {/* Quick Side Activities: Game + Free Play + Import MIDI */}
          <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-1 gap-3">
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
                  ¿Dónde está la nota?
                </div>
                <div className="text-xs text-slate-400">
                  Juego rápido · Récord {profile.gameBestScore} pts
                </div>
              </div>
            </button>

            <button
              type="button"
              onClick={() => {
                pianoSynth.unlock();
                setScreen('freeplay');
              }}
              className="p-4 rounded-2xl bg-slate-900/90 hover:bg-slate-800/90 border border-slate-800 hover:border-sky-400/50 text-left flex items-center gap-3.5 transition-all group"
            >
              <div className="w-12 h-12 rounded-2xl bg-sky-500/20 text-sky-300 flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                <Music className="w-6 h-6" />
              </div>
              <div>
                <div className="font-black text-white text-sm sm:text-base">
                  Piano Libre en Vivo
                </div>
                <div className="text-xs text-slate-400">
                  Tocá libre y mirá tus notas en el pentagrama
                </div>
              </div>
            </button>

            <button
              type="button"
              onClick={() => setMidiModalOpen(true)}
              className="p-4 rounded-2xl bg-slate-900/90 hover:bg-slate-800/90 border border-slate-800 hover:border-fuchsia-400/50 text-left flex items-center gap-3.5 transition-all group"
            >
              <div className="w-12 h-12 rounded-2xl bg-fuchsia-500/20 text-fuchsia-300 flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                <Plus className="w-6 h-6" />
              </div>
              <div>
                <div className="font-black text-white text-sm sm:text-base">
                  Importar Canción MIDI
                </div>
                <div className="text-xs text-slate-400">
                  Sumá cualquier archivo .mid gratis
                </div>
              </div>
            </button>
          </div>
        </section>

        {/* Navigation Tabs */}
        <div className="flex items-center gap-2 border-b border-slate-800 pb-3 overflow-x-auto">
          {(
            [
              { id: 'cursos', label: 'Camino de Cursos (6 Niveles)', icon: BookOpen },
              {
                id: 'cancionero',
                label: `Cancionero (${songbookLessons.length})`,
                icon: Music
              },
              {
                id: 'logros',
                label: `Logros de ${profile.settings.studentName} (${unlockedBadgesCount}/${badges.length})`,
                icon: Award
              }
            ] as const
          ).map((tab) => {
            const Icon = tab.icon;
            const active = homeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setHomeTab(tab.id)}
                className={`px-4 py-2.5 rounded-2xl font-extrabold text-sm flex items-center gap-2 shrink-0 transition-all ${
                  active
                    ? 'bg-sky-500 text-white shadow-lg shadow-sky-500/25'
                    : 'bg-slate-900/80 text-slate-300 hover:bg-slate-800'
                }`}
              >
                <Icon className="w-4 h-4" />
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* TAB 1: STRUCTURED COURSES */}
        {homeTab === 'cursos' && (
          <div className="space-y-6 pb-8">
            {COURSES.map((course) => {
              const courseStars = course.lessons.reduce(
                (acc, l) => acc + (profile.progress[l.id]?.stars ?? 0),
                0
              );
              const maxCourseStars = course.lessons.length * 3;

              return (
                <section
                  key={course.id}
                  className="rounded-3xl bg-slate-900/80 border border-slate-800 overflow-hidden shadow-xl"
                >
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

                    <div className="px-3.5 py-1.5 rounded-full bg-slate-950/30 text-white font-black text-xs sm:text-sm flex items-center gap-1.5">
                      <Star className="w-4 h-4 fill-amber-300 text-amber-300" />
                      {courseStars} / {maxCourseStars}
                    </div>
                  </div>

                  <div className="p-4 sm:p-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
                    {course.lessons.map((lesson) => {
                      const prog = profile.progress[lesson.id];
                      const stars = prog?.stars ?? 0;

                      return (
                        <button
                          key={lesson.id}
                          type="button"
                          onClick={() => openLesson(lesson)}
                          className="group p-4 rounded-2xl bg-slate-950/70 hover:bg-slate-800/90 border border-slate-800 hover:border-sky-400/60 text-left flex flex-col justify-between gap-3 transition-all active:scale-[0.98]"
                        >
                          <div>
                            <div className="flex items-center justify-between gap-2 mb-2">
                              <span className="text-2xl">{lesson.emoji ?? '🎵'}</span>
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
                </section>
              );
            })}
          </div>
        )}

        {/* TAB 2: SONGBOOK + IMPORTED MIDI */}
        {homeTab === 'cancionero' && (
          <div className="space-y-4 pb-8">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="text-xl font-black text-white">
                  Cancionero de {profile.settings.studentName}
                </h2>
                <p className="text-xs sm:text-sm text-slate-400">
                  Canciones famosas listas para tocar + tus propios archivos MIDI (.mid)
                </p>
              </div>
              <button
                type="button"
                onClick={() => setMidiModalOpen(true)}
                className="px-4 py-2.5 rounded-2xl bg-gradient-to-r from-fuchsia-500 to-indigo-500 text-white font-black text-sm shadow-lg flex items-center gap-2"
              >
                <Plus className="w-4 h-4" />
                Agregar archivo .mid
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {songbookLessons.map((song) => {
                const stars = profile.progress[song.id]?.stars ?? 0;
                return (
                  <div
                    key={song.id}
                    className="p-4 rounded-2xl bg-slate-900/90 border border-slate-800 hover:border-sky-400/50 flex flex-col justify-between gap-3 transition-all"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-2">
                        <div className="flex items-center gap-2">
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
                                  : 'Desafío'}
                          </span>
                        </div>
                        <div className="flex items-center gap-0.5">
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
                    </div>

                    <div className="flex items-center justify-between gap-2 pt-2 border-t border-slate-800">
                      <button
                        type="button"
                        onClick={() => openLesson(song)}
                        className="flex-1 py-2 rounded-xl bg-sky-500/20 hover:bg-sky-500 text-sky-300 hover:text-white font-black text-sm transition-colors flex items-center justify-center gap-1.5"
                      >
                        <Play className="w-4 h-4" />
                        Practicar
                      </button>
                      {song.isCustomMidi && (
                        <button
                          type="button"
                          onClick={() => handleDeleteCustomSong(song.id)}
                          className="p-2 rounded-xl bg-slate-800 hover:bg-rose-500/20 text-slate-400 hover:text-rose-400"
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
          </div>
        )}

        {/* TAB 3: ACHIEVEMENTS & STATS */}
        {homeTab === 'logros' && (
          <div className="space-y-6 pb-8">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800">
                <div className="text-xs font-bold text-slate-400 uppercase">Estrellas</div>
                <div className="text-3xl font-black text-amber-400 mt-1">
                  ⭐ {totalStars.earned}
                </div>
              </div>
              <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800">
                <div className="text-xs font-bold text-slate-400 uppercase">Notas tocadas</div>
                <div className="text-3xl font-black text-sky-400 mt-1">
                  🎵 {profile.totalNotesHit}
                </div>
              </div>
              <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800">
                <div className="text-xs font-bold text-slate-400 uppercase">Racha diaria</div>
                <div className="text-3xl font-black text-orange-400 mt-1">
                  🔥 {profile.streakDays}d
                </div>
              </div>
              <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800">
                <div className="text-xs font-bold text-slate-400 uppercase">Minutos tocando</div>
                <div className="text-3xl font-black text-emerald-400 mt-1">
                  ⏱️ {Math.max(0, Math.round(profile.totalPracticeSeconds / 60))}m
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5">
              {badges.map((b) => (
                <div
                  key={b.id}
                  className={`p-4 rounded-2xl border text-center transition-all ${
                    b.unlocked
                      ? 'bg-gradient-to-b from-indigo-900/60 to-slate-900 border-indigo-400/50 shadow-lg'
                      : 'bg-slate-900/40 border-slate-800 opacity-55 grayscale'
                  }`}
                >
                  <div className="text-4xl mb-2">{b.emoji}</div>
                  <div className="font-black text-sm text-white">{b.title}</div>
                  <div className="text-xs text-slate-400 mt-1">{b.description}</div>
                </div>
              ))}
            </div>
          </div>
        )}
      </main>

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
