import React, { useEffect, useRef, useState } from 'react';
import { ArrowLeft, Mic, Sparkles, Trash2 } from 'lucide-react';
import { MicStatus } from '../audio/micListener';
import { pianoSynth } from '../audio/pianoSynth';
import { PitchDetection, SongStep, UserSettings } from '../types/music';
import { getNoteColor, midiToAmerican, midiToSolfege } from '../music/noteUtils';
import { PianoKeyboard } from './PianoKeyboard';
import { SheetMusicView } from './SheetMusicView';

interface FreePlayStageProps {
  settings: UserSettings;
  micStatus: MicStatus;
  livePitch: PitchDetection | null;
  lastTriggeredNote: { midi: number; seq: number } | null;
  onOpenMicModal: () => void;
  onBack: () => void;
}

export const FreePlayStage: React.FC<FreePlayStageProps> = ({
  settings,
  micStatus,
  livePitch,
  lastTriggeredNote,
  onOpenMicModal,
  onBack
}) => {
  const [playedSteps, setPlayedSteps] = useState<SongStep[]>([]);
  const [recentMidi, setRecentMidi] = useState<number | null>(null);
  const lastSeqRef = useRef(-1);

  const pushNote = (midi: number) => {
    setRecentMidi(midi);
    setPlayedSteps((prev) => {
      const trimmed = prev.slice(-14);
      const nextBeat = trimmed.length > 0 ? trimmed[trimmed.length - 1].beat + 1 : 0;
      return [
        ...trimmed,
        {
          id: `free-${Date.now()}-${Math.random()}`,
          beat: nextBeat,
          duration: 1,
          notes: [{ midi, hand: midi >= 60 ? 'right' : 'left' }],
          lyric: midiToSolfege(midi)
        }
      ];
    });
  };

  useEffect(() => {
    if (!lastTriggeredNote || lastTriggeredNote.seq === lastSeqRef.current) return;
    lastSeqRef.current = lastTriggeredNote.seq;
    pushNote(lastTriggeredNote.midi);
  }, [lastTriggeredNote]);

  const currentBeat =
    playedSteps.length > 5 ? playedSteps[playedSteps.length - 1].beat - 5 : 0;

  const activeMidi = livePitch?.midi ?? recentMidi;
  const activeColor = activeMidi !== null ? getNoteColor(activeMidi) : null;

  return (
    <div className="min-h-screen flex flex-col bg-slate-950 text-white">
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
              🎹 Piano Libre · Partitura en Vivo
            </h1>
            <p className="text-xs text-slate-400">
              Tocá cualquier tecla en el piano y mirá cómo se escribe sola en el pentagrama
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setPlayedSteps([])}
            className="px-3 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-bold flex items-center gap-1.5"
          >
            <Trash2 className="w-4 h-4" />
            Limpiar
          </button>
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
            {micStatus === 'listening' ? 'Escuchando Piano' : 'Activar Micrófono'}
          </button>
        </div>
      </header>

      <main className="flex-1 max-w-6xl w-full mx-auto px-4 py-4 flex flex-col justify-between gap-4">
        {/* Live Big Note Bubble */}
        <div className="flex items-center justify-between bg-slate-900/90 border border-slate-800 rounded-2xl px-5 py-3">
          <div className="flex items-center gap-4">
            <div
              className="w-14 h-14 rounded-2xl flex items-center justify-center text-white font-black text-2xl shadow-lg transition-colors"
              style={{ backgroundColor: activeColor?.hex ?? '#334155' }}
            >
              {activeMidi !== null ? midiToSolfege(activeMidi) : '🎵'}
            </div>
            <div>
              <div className="text-xs uppercase font-extrabold text-slate-400">
                Última nota escuchada
              </div>
              <div className="text-xl font-black text-white">
                {activeMidi !== null
                  ? `${midiToSolfege(activeMidi, true)} (${midiToAmerican(activeMidi)})`
                  : `¡Tocá una tecla, ${settings.studentName}!`}
              </div>
            </div>
          </div>

          <div className="hidden sm:flex items-center gap-2 text-xs text-slate-400 font-semibold">
            <Sparkles className="w-4 h-4 text-sky-400" />
            Podés usar tu piano real con el micrófono o tocar las teclas del iPad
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

        {/* Full 2.5 Octave Piano */}
        <PianoKeyboard
          minMidi={48}
          maxMidi={79}
          targetNotes={[]}
          heardMidi={livePitch?.midi ?? null}
          hitMidis={activeMidi !== null ? [activeMidi] : []}
          showNoteNames={true}
          showFingerNumbers={false}
          colorizeNotes={settings.colorizeNotes}
          onKeyPress={(midi) => {
            pianoSynth.playNote(midi, 0.85, 0.65, true);
            pushNote(midi);
          }}
        />
      </main>
    </div>
  );
};
