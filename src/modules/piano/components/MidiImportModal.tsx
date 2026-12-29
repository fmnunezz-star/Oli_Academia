import React, { useEffect, useState } from 'react';
import { Upload, Music, X, Check, AlertCircle, Sparkles } from 'lucide-react';
import { Lesson } from '../types/music';
import { midiTrackToLesson, ParsedMidiFile, parseMidiArrayBuffer } from '../music/midiParser';
import { midiToSolfege } from '../music/noteUtils';

export interface MidiImportModalProps {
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

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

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
    <div
      className="fixed inset-0 z-50 bg-[#241344]/55 backdrop-blur-md flex items-center justify-center p-3 sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="midi-import-title"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-xl surface-card border-2 rounded-[2rem] overflow-hidden max-h-[92vh] flex flex-col animate-pop-bounce"
      >
        {/* Pastel Theme-Aware Header */}
        <div
          className="flex items-center justify-between px-5 sm:px-6 py-4 border-b border-[var(--surface-border)]"
          style={{
            background:
              'linear-gradient(135deg, var(--accent-secondary-soft) 0%, var(--accent-primary-soft) 100%)'
          }}
        >
          <div className="flex items-center gap-3">
            <div
              className="w-11 h-11 rounded-2xl flex items-center justify-center text-white shadow-tactile-pink shrink-0"
              style={{
                background:
                  'linear-gradient(135deg, var(--accent-secondary) 0%, var(--accent-primary) 100%)'
              }}
            >
              <Music className="w-5 h-5" />
            </div>
            <div>
              <h2
                id="midi-import-title"
                className="font-display text-lg sm:text-xl font-bold text-[var(--text-primary)] leading-tight"
              >
                Importar Canción MIDI (.mid)
              </h2>
              <p className="text-xs font-semibold text-[var(--text-secondary)]">
                ¡Sumá Disney, películas o canciones pop gratis al cancionero!
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-10 h-10 rounded-full bg-[var(--surface)] hover:bg-[var(--surface-muted)] border border-[var(--surface-border)] text-[var(--text-secondary)] flex items-center justify-center transition-colors"
            aria-label="Cerrar importador MIDI"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="p-5 sm:p-6 space-y-4 overflow-y-auto">
          {!parsed ? (
            <label className="group block border-2 border-dashed border-[var(--input-border)] hover:border-[var(--accent-primary)] rounded-3xl p-8 text-center cursor-pointer transition-all bg-[var(--surface-muted)] hover:bg-[var(--accent-primary-soft)]/55">
              <div
                className="w-16 h-16 rounded-3xl mx-auto mb-3.5 flex items-center justify-center text-white shadow-tactile-lila group-hover:scale-105 transition-transform"
                style={{
                  background:
                    'linear-gradient(135deg, var(--accent-primary) 0%, var(--accent-secondary) 100%)'
                }}
              >
                <Upload className="w-7 h-7" />
              </div>
              <div className="font-display font-bold text-[var(--text-primary)] text-lg">
                Tocá para elegir un archivo .mid o .midi
              </div>
              <p className="text-xs sm:text-sm font-semibold text-[var(--text-secondary)] mt-1.5 max-w-sm mx-auto">
                Funciona desde la app Archivos del iPad o desde tu compu.
              </p>
              <span className="inline-flex items-center gap-1.5 mt-4 px-4 py-1.5 rounded-full bg-[var(--pill-bg)] border border-[var(--pill-border)] text-[var(--pill-text)] text-xs font-extrabold">
                <Sparkles className="w-3.5 h-3.5" />
                Elegir archivo musical
              </span>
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
                <label
                  htmlFor="midi-song-title"
                  className="block text-xs font-extrabold uppercase tracking-wider text-[var(--text-secondary)] mb-1.5"
                >
                  Nombre de la canción
                </label>
                <input
                  id="midi-song-title"
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="w-full px-4 py-3 rounded-2xl bg-[var(--input-bg)] border-2 border-[var(--input-border)] text-[var(--text-primary)] font-bold text-base focus:outline-none focus:border-[var(--accent-primary)] transition-colors"
                />
              </div>

              <div>
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span className="text-xs font-extrabold uppercase tracking-wider text-[var(--text-secondary)]">
                    Elegí la pista de melodía
                  </span>
                  <span className="px-2.5 py-0.5 rounded-full bg-[var(--pill-bg)] border border-[var(--pill-border)] text-[var(--pill-text)] text-[11px] font-extrabold">
                    {parsed.tracks.length} {parsed.tracks.length === 1 ? 'pista' : 'pistas'} ·{' '}
                    {parsed.bpm} BPM
                  </span>
                </div>
                <div className="space-y-2 max-h-48 overflow-y-auto pr-1">
                  {parsed.tracks.map((tr) => {
                    const isSelected = selectedTrack === tr.index;
                    return (
                      <button
                        key={tr.index}
                        type="button"
                        onClick={() => setSelectedTrack(tr.index)}
                        className={`w-full p-3.5 rounded-2xl border-2 text-left flex items-center justify-between gap-3 transition-all ${
                          isSelected
                            ? 'bg-[var(--accent-primary-soft)] border-[var(--accent-primary)] shadow-tactile-lila'
                            : 'bg-[var(--surface-muted)] border-[var(--surface-border)] hover:border-[var(--accent-primary)]/50'
                        }`}
                      >
                        <div className="min-w-0">
                          <div className="font-extrabold text-sm text-[var(--text-primary)] truncate">
                            {tr.name}
                          </div>
                          <div className="text-xs font-semibold text-[var(--text-secondary)] mt-0.5">
                            {tr.noteCount} notas · {midiToSolfege(tr.minMidi, true)} a{' '}
                            {midiToSolfege(tr.maxMidi, true)}
                          </div>
                        </div>
                        <span
                          className={`w-6 h-6 rounded-full flex items-center justify-center shrink-0 transition-colors ${
                            isSelected
                              ? 'bg-[var(--accent-primary)] text-white'
                              : 'bg-[var(--surface)] border border-[var(--surface-border)]'
                          }`}
                        >
                          {isSelected && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Accessible Pill Switch for simplifyChords */}
              <button
                type="button"
                role="switch"
                aria-checked={simplifyChords}
                onClick={() => setSimplifyChords((prev) => !prev)}
                className={`w-full flex items-center justify-between gap-3 p-3.5 rounded-2xl border-2 text-left transition-all ${
                  simplifyChords
                    ? 'bg-[var(--accent-primary-soft)]/55 border-[var(--accent-primary)]/45'
                    : 'bg-[var(--surface-muted)] border-[var(--surface-border)] hover:border-[var(--accent-primary)]/35'
                }`}
              >
                <div className="min-w-0">
                  <div className="font-extrabold text-sm text-[var(--text-primary)] leading-snug">
                    Simplificar a melodía principal (recomendado para micrófono)
                  </div>
                  <div className="text-xs font-medium text-[var(--text-secondary)] mt-0.5">
                    Extrae la nota más cantable de cada tiempo para aprenderla más fácil.
                  </div>
                </div>
                <span
                  aria-hidden="true"
                  className={`relative inline-flex h-8 w-14 shrink-0 items-center rounded-full border-2 p-0.5 transition-colors duration-200 ${
                    simplifyChords
                      ? 'bg-[var(--accent-primary)] border-[var(--accent-primary)]'
                      : 'bg-[var(--surface)] border-[var(--surface-border)]'
                  }`}
                >
                  <span
                    className={`inline-block h-6 w-6 rounded-full bg-white shadow-md transition-transform duration-200 ${
                      simplifyChords ? 'translate-x-6' : 'translate-x-0'
                    }`}
                  />
                </span>
              </button>
            </div>
          )}

          {error && (
            <div className="p-3.5 rounded-2xl bg-rose-500/15 border-2 border-rose-400/50 text-[var(--text-primary)] text-xs sm:text-sm font-bold flex items-center gap-2.5">
              <AlertCircle className="w-5 h-5 text-rose-500 shrink-0" />
              <span>{error}</span>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="px-5 sm:px-6 py-4 bg-[var(--surface-muted)] border-t border-[var(--surface-border)] flex flex-wrap items-center justify-between gap-3">
          {parsed ? (
            <button
              type="button"
              onClick={() => {
                setParsed(null);
                setError(null);
              }}
              className="text-sm font-extrabold text-[var(--text-secondary)] hover:text-[var(--accent-primary)] transition-colors"
            >
              ← Elegir otro archivo
            </button>
          ) : (
            <span />
          )}

          <div className="flex items-center gap-2.5 ml-auto">
            <button
              type="button"
              onClick={onClose}
              className="btn-tactile px-4 py-2.5 rounded-2xl bg-[var(--surface)] hover:bg-[var(--surface-muted)] border border-[var(--surface-border)] text-[var(--text-secondary)] font-extrabold text-sm"
            >
              Cancelar
            </button>
            {parsed && (
              <button
                type="button"
                onClick={handleConfirm}
                className="btn-tactile px-6 py-2.5 rounded-2xl text-white font-display font-bold text-sm sm:text-base shadow-tactile-pink border-[var(--piano-frame-dark)]"
                style={{
                  background:
                    'linear-gradient(135deg, var(--accent-secondary) 0%, var(--accent-primary) 100%)'
                }}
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
