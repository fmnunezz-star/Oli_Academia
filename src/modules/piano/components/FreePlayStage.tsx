import React, { useEffect, useRef, useState } from 'react';
import { ArrowLeft, Mic, Sparkles, Trash2 } from 'lucide-react';
import { MicStatus } from '../audio/micListener';
import { pianoSynth } from '../audio/pianoSynth';
import {
  AccessoryId,
  CatId,
  CatMood,
  KeyEffectId,
  PitchDetection,
  SongStep,
  UserSettings
} from '../types/music';
import { getNoteColor, midiToAmerican, midiToSolfege } from '../music/noteUtils';
import { CatMascot } from './CatMascot';
import { PianoKeyboard } from './PianoKeyboard';
import { SheetMusicView } from './SheetMusicView';

interface FreePlayStageProps {
  settings: UserSettings;
  micStatus: MicStatus;
  livePitch: PitchDetection | null;
  lastTriggeredNote: { midi: number; midis?: number[]; seq: number } | null;
  onOpenMicModal: () => void;
  onBack: () => void;
  catId?: CatId;
  accessories?: AccessoryId[];
  keyEffectId?: KeyEffectId;
  onPetCat?: () => void;
}

export const FreePlayStage: React.FC<FreePlayStageProps> = ({
  settings,
  micStatus,
  livePitch,
  lastTriggeredNote,
  onOpenMicModal,
  onBack,
  catId = 'lulu',
  accessories = [],
  keyEffectId = 'sparkles',
  onPetCat
}) => {
  const [playedSteps, setPlayedSteps] = useState<SongStep[]>([]);
  const [recentMidis, setRecentMidis] = useState<number[]>([]);
  const [sparkleNotes, setSparkleNotes] = useState<Record<number, number>>({});
  const [justPlayed, setJustPlayed] = useState(false);
  const lastSeqRef = useRef(lastTriggeredNote?.seq ?? -1);
  const happyTimerRef = useRef<number | null>(null);

  const pushNotes = (midis: number[]) => {
    const unique = Array.from(new Set(midis));
    if (unique.length === 0) return;

    setRecentMidis(unique);
    setJustPlayed(true);
    if (happyTimerRef.current !== null) {
      window.clearTimeout(happyTimerRef.current);
    }
    happyTimerRef.current = window.setTimeout(() => {
      setJustPlayed(false);
      happyTimerRef.current = null;
    }, 900);

    setSparkleNotes((prev) => {
      const next = { ...prev };
      for (const m of unique) {
        next[m] = (next[m] ?? 0) + 1;
      }
      return next;
    });

    setPlayedSteps((prev) => {
      const trimmed = prev.slice(-14);
      const nextBeat = trimmed.length > 0 ? trimmed[trimmed.length - 1].beat + 1 : 0;
      return [
        ...trimmed,
        {
          id: `free-${Date.now()}-${Math.random()}`,
          beat: nextBeat,
          duration: 1,
          notes: unique.map((m) => ({ midi: m, hand: m >= 60 ? 'right' : 'left' })),
          lyric: unique.map((m) => midiToSolfege(m)).join('+')
        }
      ];
    });
  };

  useEffect(() => {
    return () => {
      if (happyTimerRef.current !== null) {
        window.clearTimeout(happyTimerRef.current);
      }
    };
  }, []);

  useEffect(() => {
    if (!lastTriggeredNote || lastTriggeredNote.seq === lastSeqRef.current) return;
    lastSeqRef.current = lastTriggeredNote.seq;
    const batch =
      lastTriggeredNote.midis && lastTriggeredNote.midis.length > 0
        ? lastTriggeredNote.midis
        : [lastTriggeredNote.midi];
    pushNotes(batch);
  }, [lastTriggeredNote]);

  const currentBeat =
    playedSteps.length > 5 ? playedSteps[playedSteps.length - 1].beat - 5 : 0;

  const activeMidis =
    livePitch?.activeMidis && livePitch.activeMidis.length > 0
      ? livePitch.activeMidis
      : livePitch
        ? [livePitch.midi]
        : recentMidis;
  const activeMidi = activeMidis[0] ?? null;
  const activeColor = activeMidi !== null ? getNoteColor(activeMidi) : null;

  const catMood: CatMood = justPlayed
    ? 'happy'
    : micStatus === 'listening'
      ? 'listening'
      : 'idle';

  return (
    <div
      className="min-h-screen flex flex-col bg-michi-pattern"
      style={{ color: 'var(--text-primary)' }}
    >
      <header
        className="px-4 sm:px-6 py-3 backdrop-blur-xl border-b flex flex-wrap items-center justify-between gap-3 shadow-sm"
        style={{
          backgroundColor: 'var(--surface-translucent)',
          borderColor: 'var(--surface-border)'
        }}
      >
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onBack}
            className="btn-tactile px-3.5 py-2 rounded-2xl font-display font-bold text-sm flex items-center gap-1.5 border"
            style={{
              backgroundColor: 'var(--surface-muted)',
              borderColor: 'var(--surface-border)',
              color: 'var(--text-primary)'
            }}
          >
            <ArrowLeft className="w-4 h-4" />
            Inicio
          </button>
          <div>
            <h1 className="font-display font-bold text-lg sm:text-xl leading-tight">
              🎹 Piano Libre · Partitura en Vivo
            </h1>
            <p className="text-xs font-semibold" style={{ color: 'var(--text-secondary)' }}>
              Tocá cualquier tecla y mirá cómo se dibuja tu música en el pentagrama
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => {
              setPlayedSteps([]);
              setRecentMidis([]);
            }}
            className="btn-tactile px-3.5 py-2 rounded-2xl text-xs font-display font-bold flex items-center gap-1.5 border"
            style={{
              backgroundColor: 'var(--surface-muted)',
              borderColor: 'var(--surface-border)',
              color: 'var(--text-secondary)'
            }}
          >
            <Trash2 className="w-4 h-4" />
            Limpiar
          </button>
          <button
            type="button"
            onClick={onOpenMicModal}
            className={`btn-tactile px-4 py-2 rounded-2xl font-display font-bold text-xs sm:text-sm flex items-center gap-1.5 border ${
              micStatus === 'listening'
                ? 'bg-emerald-500 text-white border-emerald-600 shadow-sm'
                : 'bg-gradient-to-r from-purple-500 to-pink-500 text-white border-purple-700 animate-pulse-soft shadow-tactile-lila'
            }`}
          >
            <Mic className="w-4 h-4" />
            {micStatus === 'listening' ? 'Escuchando Piano' : 'Activar Micrófono'}
          </button>
        </div>
      </header>

      <main className="flex-1 max-w-6xl w-full mx-auto px-4 py-4 flex flex-col justify-between gap-4">
        {/* Live Big Note Bubble + Reactive Cat Companion */}
        <div
          className="surface-card flex flex-wrap items-center justify-between gap-3 border-2 rounded-3xl px-4 sm:px-5 py-3"
          style={{
            backgroundColor: 'var(--surface)',
            borderColor: 'var(--surface-border)'
          }}
        >
          <div className="flex items-center gap-3.5">
            <CatMascot
              catId={catId}
              accessories={accessories}
              mood={catMood}
              size="sm"
              interactive
              onPet={onPetCat}
              label="Tu gatita escuchando tu piano libre"
            />
            <div
              className="w-14 h-14 rounded-2xl flex items-center justify-center text-white font-display font-bold text-2xl shadow-md transition-colors border-2 border-white/70"
              style={{ backgroundColor: activeColor?.hex ?? 'var(--accent-primary)' }}
            >
              {activeMidi !== null ? midiToSolfege(activeMidi) : '🎵'}
            </div>
            <div>
              <div
                className="text-xs font-extrabold tracking-wide"
                style={{ color: 'var(--text-secondary)' }}
              >
                {justPlayed ? '¡Qué lindo suena! ✨' : 'Última nota escuchada'}
              </div>
              <div className="text-xl sm:text-2xl font-display font-bold">
                {activeMidis.length > 1
                  ? activeMidis.map((m) => midiToSolfege(m, true)).join(' + ')
                  : activeMidi !== null
                    ? `${midiToSolfege(activeMidi, true)} (${midiToAmerican(activeMidi)})`
                    : `¡Tocá una tecla, ${settings.studentName}!`}
              </div>
            </div>
          </div>

          <div
            className="hidden md:flex items-center gap-2 px-3.5 py-2 rounded-2xl text-xs font-bold border"
            style={{
              backgroundColor: 'var(--pill-bg)',
              borderColor: 'var(--pill-border)',
              color: 'var(--pill-text)'
            }}
          >
            <Sparkles className="w-4 h-4 shrink-0" />
            <span>Podés usar tu piano real con micrófono o tocar las teclas del iPad</span>
          </div>
        </div>

        {/* Live Grand Staff */}
        <SheetMusicView
          steps={playedSteps}
          clef="grand"
          timeSignature={[4, 4]}
          currentBeat={currentBeat}
          activeStepIndex={playedSteps.length - 1}
          stepStatuses={{}}
          showNoteNames={true}
          showFingerNumbers={false}
          colorizeNotes={settings.colorizeNotes}
          heardMidi={livePitch?.midi ?? null}
        />

        {/* Full Piano adapted to Oli's 49 keys (Do2..Do6) */}
        <PianoKeyboard
          minMidi={settings.keyboardLayoutMode === 'auto' ? 48 : 36}
          maxMidi={settings.keyboardLayoutMode === 'auto' ? 79 : 84}
          targetNotes={[]}
          heardMidi={livePitch?.midi ?? null}
          heardMidis={livePitch?.activeMidis ?? []}
          hitMidis={activeMidis}
          showNoteNames={true}
          showFingerNumbers={false}
          colorizeNotes={settings.colorizeNotes}
          keyEffectId={keyEffectId}
          sparkleNotes={sparkleNotes}
          onKeyPress={(midi) => {
            pianoSynth.playNote(midi, 0.95, 0.78, true);
            pushNotes([midi]);
          }}
        />
      </main>
    </div>
  );
};
