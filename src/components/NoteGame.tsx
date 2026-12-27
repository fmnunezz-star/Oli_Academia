import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { ArrowLeft, Mic, RotateCcw, Sparkles, Trophy, Volume2 } from 'lucide-react';
import { MicStatus } from '../audio/micListener';
import { pianoSynth } from '../audio/pianoSynth';
import { PitchDetection, SongStep, UserSettings } from '../types/music';
import { getNoteColor, midiToSolfege } from '../music/noteUtils';
import { PianoKeyboard } from './PianoKeyboard';
import { SheetMusicView } from './SheetMusicView';

interface NoteGameProps {
  settings: UserSettings;
  micStatus: MicStatus;
  livePitch: PitchDetection | null;
  lastTriggeredNote: { midi: number; seq: number } | null;
  bestScore: number;
  onOpenMicModal: () => void;
  onFinishGame: (score: number) => void;
  onBack: () => void;
}

const LEVELS = {
  basico: { label: 'Do, Re, Mi', notes: [60, 62, 64] },
  cinco: { label: '5 Dedos (Do–Sol)', notes: [60, 62, 64, 65, 67] },
  octava: { label: 'Octava (Do–Do5)', notes: [60, 62, 64, 65, 67, 69, 71, 72] }
};

type GameLevel = keyof typeof LEVELS;

export const NoteGame: React.FC<NoteGameProps> = ({
  settings,
  micStatus,
  livePitch,
  lastTriggeredNote,
  bestScore,
  onOpenMicModal,
  onFinishGame,
  onBack
}) => {
  const [level, setLevel] = useState<GameLevel>('cinco');
  const [targetMidi, setTargetMidi] = useState<number>(60);
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [round, setRound] = useState(1);
  const [totalRounds] = useState(12);
  const [feedback, setFeedback] = useState<{ text: string; type: 'ok' | 'hint' } | null>(null);
  const [finished, setFinished] = useState(false);
  const [hitFlash, setHitFlash] = useState<number[]>([]);
  const lastSeqRef = useRef<number>(-1);

  const pickNextNote = useCallback(
    (lvl: GameLevel, avoid?: number) => {
      const pool = LEVELS[lvl].notes;
      const filtered = pool.length > 1 && avoid !== undefined ? pool.filter((n) => n !== avoid) : pool;
      return filtered[Math.floor(Math.random() * filtered.length)];
    },
    []
  );

  const restart = useCallback(
    (lvl: GameLevel = level) => {
      setLevel(lvl);
      setScore(0);
      setStreak(0);
      setRound(1);
      setFinished(false);
      setFeedback(null);
      setTargetMidi(pickNextNote(lvl));
    },
    [level, pickNextNote]
  );

  const handleInputMidi = useCallback(
    (midi: number) => {
      if (finished) return;
      const matches = settings.octaveLenient
        ? midi % 12 === targetMidi % 12
        : midi === targetMidi;

      if (matches) {
        if (settings.enableFeedbackSounds) {
          pianoSynth.playSuccessSparkle();
        }
        const nextStreak = streak + 1;
        const points = 10 + Math.min(15, nextStreak * 2);
        const nextScore = score + points;
        setScore(nextScore);
        setStreak(nextStreak);
        setHitFlash([targetMidi]);
        setFeedback({
          text:
            nextStreak >= 4
              ? `¡Racha x${nextStreak}! ¡Imparable, ${settings.studentName}! 🔥`
              : `¡Sí! Era ${midiToSolfege(targetMidi)} ✨`,
          type: 'ok'
        });

        setTimeout(() => {
          setHitFlash([]);
          if (round >= totalRounds) {
            setFinished(true);
            pianoSynth.playCelebrationFanfare();
            onFinishGame(nextScore);
          } else {
            setRound((r) => r + 1);
            setTargetMidi((prev) => pickNextNote(level, prev));
          }
        }, 420);
      } else {
        setStreak(0);
        setFeedback({
          text: `Tocaste ${midiToSolfege(midi)} · Buscamos ${midiToSolfege(targetMidi)}`,
          type: 'hint'
        });
      }
    },
    [
      finished,
      level,
      onFinishGame,
      pickNextNote,
      round,
      score,
      settings.enableFeedbackSounds,
      settings.octaveLenient,
      settings.studentName,
      streak,
      targetMidi,
      totalRounds
    ]
  );

  // React to live microphone / MIDI triggered notes
  useEffect(() => {
    if (!lastTriggeredNote || lastTriggeredNote.seq === lastSeqRef.current) return;
    lastSeqRef.current = lastTriggeredNote.seq;
    handleInputMidi(lastTriggeredNote.midi);
  }, [lastTriggeredNote, handleInputMidi]);

  const singleStep: SongStep[] = useMemo(
    () => [
      {
        id: 'game-note',
        beat: 0,
        duration: 2,
        notes: [{ midi: targetMidi }]
      }
    ],
    [targetMidi]
  );

  const color = getNoteColor(targetMidi);

  return (
    <div className="min-h-screen flex flex-col bg-slate-950 text-white">
      {/* Top Bar */}
      <header className="px-4 sm:px-6 py-3 bg-slate-900/90 border-b border-slate-800 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onBack}
            className="px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 font-bold text-sm flex items-center gap-1.5"
          >
            <ArrowLeft className="w-4 h-4" />
            Inicio
          </button>
          <div>
            <h1 className="font-black text-base sm:text-lg leading-tight">
              🎯 Juego: ¿Dónde está la nota?
            </h1>
            <p className="text-xs text-slate-400">
              Ronda {Math.min(round, totalRounds)} de {totalRounds} · Récord: {Math.max(bestScore, score)} pts
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 sm:gap-3">
          <div className="px-3.5 py-1.5 rounded-xl bg-amber-500/20 border border-amber-400/40 text-amber-300 font-black text-sm flex items-center gap-1.5">
            <Trophy className="w-4 h-4" />
            {score} pts
          </div>

          <button
            type="button"
            onClick={onOpenMicModal}
            className={`px-3.5 py-2 rounded-xl font-bold text-xs sm:text-sm flex items-center gap-1.5 border ${
              micStatus === 'listening'
                ? 'bg-emerald-500/20 border-emerald-400/50 text-emerald-300'
                : 'bg-sky-500/20 border-sky-400/50 text-sky-200 animate-pulse-soft'
            }`}
          >
            <Mic className="w-4 h-4" />
            {micStatus === 'listening' ? 'Micrófono ON' : 'Activar Mic'}
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-5xl w-full mx-auto px-4 py-4 flex flex-col justify-between gap-4">
        {/* Level Selector */}
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex gap-2">
            {(Object.keys(LEVELS) as GameLevel[]).map((k) => (
              <button
                key={k}
                type="button"
                onClick={() => restart(k)}
                className={`px-3.5 py-1.5 rounded-xl text-xs sm:text-sm font-extrabold transition-all ${
                  level === k
                    ? 'bg-sky-500 text-white shadow-lg shadow-sky-500/30'
                    : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                }`}
              >
                {LEVELS[k].label}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => pianoSynth.playNote(targetMidi, 0.9, 0.65, true)}
            className="px-3.5 py-1.5 rounded-xl bg-indigo-500/25 border border-indigo-400/40 text-indigo-200 text-xs sm:text-sm font-bold flex items-center gap-1.5"
          >
            <Volume2 className="w-4 h-4" />
            Escuchar pista
          </button>
        </div>

        {/* Center Challenge Card */}
        {finished ? (
          <div className="my-auto bg-gradient-to-br from-indigo-900/80 to-purple-900/70 border border-indigo-400/40 rounded-3xl p-8 text-center space-y-4 animate-pop">
            <div className="text-5xl">🏆</div>
            <h2 className="text-3xl font-black text-white">
              ¡Felicitaciones, {settings.studentName}!
            </h2>
            <p className="text-lg text-indigo-200 font-bold">
              Lograste <span className="text-amber-300 font-black">{score} puntos</span> en{' '}
              {LEVELS[level].label}
            </p>
            <div className="flex justify-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => restart(level)}
                className="px-6 py-3 rounded-2xl bg-sky-500 hover:bg-sky-400 text-white font-black flex items-center gap-2 shadow-lg"
              >
                <RotateCcw className="w-5 h-5" />
                Jugar de nuevo
              </button>
              <button
                type="button"
                onClick={onBack}
                className="px-6 py-3 rounded-2xl bg-slate-800 hover:bg-slate-700 text-white font-bold"
              >
                Volver a Cursos
              </button>
            </div>
          </div>
        ) : (
          <div className="space-y-3">
            {/* Big visual prompt */}
            <div className="flex flex-col sm:flex-row items-center justify-between gap-3 bg-slate-900/90 border border-slate-800 rounded-2xl px-5 py-3">
              <div className="flex items-center gap-3">
                <div
                  className="w-14 h-14 rounded-2xl flex items-center justify-center text-white font-black text-2xl shadow-lg"
                  style={{ backgroundColor: color.hex }}
                >
                  {midiToSolfege(targetMidi)}
                </div>
                <div>
                  <div className="text-xs uppercase font-extrabold text-slate-400">
                    Tocá esta nota en tu piano:
                  </div>
                  <div className="text-xl sm:text-2xl font-black text-white">
                    {midiToSolfege(targetMidi, true)}
                  </div>
                </div>
              </div>

              {feedback && (
                <div
                  className={`px-4 py-2 rounded-xl font-extrabold text-sm flex items-center gap-1.5 ${
                    feedback.type === 'ok'
                      ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-400/40'
                      : 'bg-amber-500/20 text-amber-200 border border-amber-400/40'
                  }`}
                >
                  <Sparkles className="w-4 h-4" />
                  {feedback.text}
                </div>
              )}
            </div>

            <SheetMusicView
              steps={singleStep}
              clef="treble"
              timeSignature={[4, 4]}
              currentBeat={0}
              activeStepIndex={0}
              stepStatuses={{}}
              showNoteNames={level === 'basico'}
              showFingerNumbers={false}
              colorizeNotes={settings.colorizeNotes}
              heardMidi={livePitch?.midi ?? null}
              compact
            />
          </div>
        )}

        {/* Touch Piano (without highlighting target so Olivia truly guesses!) */}
        <PianoKeyboard
          minMidi={48}
          maxMidi={76}
          targetNotes={[]}
          heardMidi={livePitch?.midi ?? null}
          hitMidis={hitFlash}
          showNoteNames={level === 'basico'}
          showFingerNumbers={false}
          colorizeNotes={settings.colorizeNotes}
          onKeyPress={(midi) => {
            if (settings.enableGuidePianoOnTouch) {
              pianoSynth.playNote(midi, 0.65, 0.6, true);
            }
            handleInputMidi(midi);
          }}
        />
      </main>
    </div>
  );
};
