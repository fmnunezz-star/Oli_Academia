import React, { useState } from 'react';
import { Upload, Music, X, Check, AlertCircle } from 'lucide-react';
import { Lesson } from '../types/music';
import { midiTrackToLesson, ParsedMidiFile, parseMidiArrayBuffer } from '../music/midiParser';
import { midiToSolfege } from '../music/noteUtils';

interface MidiImportModalProps {
  open: boolean;
  onClose: () => void;
  onImport: (lesson: Lesson) => void;
}

export const MidiImportModal: React.FC<MidiImportModalProps> = ({ open, onClose, onImport }) => {
  const [parsed, setParsed] = useState<ParsedMidiFile | null>(null);
  const [fileName, setFileName] = useState('');
  const [title, setTitle] = useState('');
  const [selectedTrack, setSelectedTrack] = useState(0);
  const [simplifyChords, setSimplifyChords] = useState(true);
  const [error, setError] = useState<string | null>(null);

  if (!open) return null;

  const handleFile = async (file: File) => {
    setError(null);
    try {
      const buf = await file.arrayBuffer();
      const result = parseMidiArrayBuffer(buf);
      if (result.tracks.length === 0) {
        setError('Este archivo MIDI no tiene pistas con notas musicales.');
        return;
      }
      setParsed(result);
      setFileName(file.name);
      setTitle(file.name.replace(/\.mid(i)?$/i, ''));
      // Pick the track with the most notes by default
      let bestIdx = 0;
      result.tracks.forEach((tr, i) => {
        if (tr.noteCount > result.tracks[bestIdx].noteCount) bestIdx = i;
      });
      setSelectedTrack(bestIdx);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'No pudimos leer ese archivo MIDI.');
    }
  };

  const handleConfirm = () => {
    if (!parsed) return;
    try {
      const lesson = midiTrackToLesson(parsed, selectedTrack, title || fileName, {
        simplifyChords
      });
      onImport(lesson);
      setParsed(null);
      setTitle('');
      setFileName('');
      onClose();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Error al convertir la pista.');
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4">
      <div className="w-full max-w-xl bg-slate-900 border border-slate-700 rounded-3xl shadow-2xl overflow-hidden">
        <div className="flex items-center justify-between px-6 py-4 bg-gradient-to-r from-fuchsia-600/25 to-indigo-600/25 border-b border-slate-800">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-fuchsia-500/20 border border-fuchsia-400/40 flex items-center justify-center text-fuchsia-300">
              <Music className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg font-black text-white">Importar Canción MIDI (.mid)</h2>
              <p className="text-xs text-slate-300">
                ¡Sumá Disney, películas o canciones pop gratis al cancionero!
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-9 h-9 rounded-full bg-slate-800 hover:bg-slate-700 text-slate-300 flex items-center justify-center"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 space-y-4">
          {!parsed ? (
            <label className="block border-2 border-dashed border-slate-600 hover:border-sky-400 rounded-2xl p-8 text-center cursor-pointer transition-colors bg-slate-800/40">
              <Upload className="w-10 h-10 text-sky-400 mx-auto mb-3" />
              <div className="font-extrabold text-white text-base">
                Tocá para elegir un archivo .mid o .midi
              </div>
              <p className="text-xs text-slate-400 mt-1">
                Funciona desde la app Archivos del iPad o desde tu compu.
              </p>
              <input
                type="file"
                accept=".mid,.midi,audio/midi,audio/x-midi"
                className="hidden"
                onChange={(e) => {
                  const f = e.target.files?.[0];
                  if (f) handleFile(f);
                }}
              />
            </label>
          ) : (
            <div className="space-y-4">
              <div>
                <label className="block text-xs font-extrabold uppercase text-slate-400 mb-1">
                  Nombre de la canción
                </label>
                <input
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl bg-slate-800 border border-slate-700 text-white font-bold focus:outline-none focus:border-sky-400"
                />
              </div>

              <div>
                <div className="text-xs font-extrabold uppercase text-slate-400 mb-2">
                  Elegí la pista de melodía ({parsed.tracks.length} encontradas · {parsed.bpm} BPM)
                </div>
                <div className="space-y-2 max-h-44 overflow-y-auto pr-1">
                  {parsed.tracks.map((tr) => (
                    <button
                      key={tr.index}
                      type="button"
                      onClick={() => setSelectedTrack(tr.index)}
                      className={`w-full p-3 rounded-xl border text-left flex items-center justify-between transition-all ${
                        selectedTrack === tr.index
                          ? 'bg-sky-500/20 border-sky-400 text-white'
                          : 'bg-slate-800/70 border-slate-700 text-slate-300 hover:bg-slate-800'
                      }`}
                    >
                      <div>
                        <div className="font-extrabold text-sm">{tr.name}</div>
                        <div className="text-xs text-slate-400">
                          {tr.noteCount} notas · {midiToSolfege(tr.minMidi, true)} a{' '}
                          {midiToSolfege(tr.maxMidi, true)}
                        </div>
                      </div>
                      {selectedTrack === tr.index && (
                        <Check className="w-5 h-5 text-sky-400 shrink-0" />
                      )}
                    </button>
                  ))}
                </div>
              </div>

              <label className="flex items-center justify-between p-3 rounded-xl bg-slate-800/60 border border-slate-700 cursor-pointer">
                <div>
                  <div className="font-bold text-sm text-white">
                    Simplificar a melodía principal (recomendado para micrófono)
                  </div>
                  <div className="text-xs text-slate-400">
                    Extrae la nota más cantable de cada tiempo para aprenderla más fácil.
                  </div>
                </div>
                <input
                  type="checkbox"
                  checked={simplifyChords}
                  onChange={(e) => setSimplifyChords(e.target.checked)}
                  className="w-5 h-5 accent-sky-500"
                />
              </label>
            </div>
          )}

          {error && (
            <div className="p-3 rounded-xl bg-rose-500/15 border border-rose-500/40 text-rose-200 text-xs flex items-center gap-2">
              <AlertCircle className="w-4 h-4 shrink-0" />
              {error}
            </div>
          )}
        </div>

        <div className="px-6 py-4 bg-slate-950/60 border-t border-slate-800 flex items-center justify-between">
          {parsed ? (
            <button
              type="button"
              onClick={() => setParsed(null)}
              className="text-sm font-bold text-slate-400 hover:text-white"
            >
              Elegir otro archivo
            </button>
          ) : (
            <span />
          )}
          <div className="flex gap-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-xl bg-slate-800 text-slate-300 font-bold"
            >
              Cancelar
            </button>
            {parsed && (
              <button
                type="button"
                onClick={handleConfirm}
                className="px-5 py-2 rounded-xl bg-gradient-to-r from-fuchsia-500 to-indigo-500 text-white font-black shadow-lg"
              >
                Guardar y Tocar 🎹
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
