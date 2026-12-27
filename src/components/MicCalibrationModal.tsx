import React, { useEffect, useState } from 'react';
import { Mic, MicOff, CheckCircle2, Sparkles, Sliders, X, Volume2, AlertTriangle } from 'lucide-react';
import { MicStatus } from '../audio/micListener';
import { PitchDetection, SensitivityPreset, UserSettings } from '../types/music';
import { getNoteColor, midiToAmerican, midiToSolfege } from '../music/noteUtils';
import { pianoSynth } from '../audio/pianoSynth';

interface MicCalibrationModalProps {
  open: boolean;
  onClose: () => void;
  micStatus: MicStatus;
  micError?: string;
  livePitch: PitchDetection | null;
  liveRms: number;
  settings: UserSettings;
  onStartMic: () => Promise<boolean>;
  onStopMic: () => void;
  onCalibrateNoise: () => Promise<number>;
  onUpdateSettings: (patch: Partial<UserSettings>) => void;
}

export const MicCalibrationModal: React.FC<MicCalibrationModalProps> = ({
  open,
  onClose,
  micStatus,
  micError,
  livePitch,
  liveRms,
  settings,
  onStartMic,
  onStopMic,
  onCalibrateNoise,
  onUpdateSettings
}) => {
  const [calibrating, setCalibrating] = useState(false);
  const [testedMiddleC, setTestedMiddleC] = useState(false);

  useEffect(() => {
    if (!open) {
      setTestedMiddleC(false);
    }
  }, [open]);

  useEffect(() => {
    if (open && livePitch && (livePitch.midi === 60 || (settings.octaveLenient && livePitch.midi % 12 === 0))) {
      setTestedMiddleC(true);
    }
  }, [open, livePitch, settings.octaveLenient]);

  if (!open) return null;

  const rmsPct = Math.min(100, Math.round(liveRms * 520));
  const heardColor = livePitch ? getNoteColor(livePitch.midi) : null;

  const handleCalibrate = async () => {
    setCalibrating(true);
    const floor = await onCalibrateNoise();
    onUpdateSettings({ noiseFloor: floor });
    setCalibrating(false);
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4">
      <div className="w-full max-w-2xl bg-slate-900 border border-slate-700/80 rounded-3xl shadow-2xl overflow-hidden max-h-[92vh] flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 bg-gradient-to-r from-sky-600/25 via-indigo-600/25 to-purple-600/25 border-b border-slate-800">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-sky-500/20 border border-sky-400/40 flex items-center justify-center text-sky-300">
              <Mic className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-xl font-black text-white">Micrófono del iPad y Afinador</h2>
              <p className="text-xs sm:text-sm text-slate-300">
                Apoyá el iPad en el atril del piano para que escuche cada tecla
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-10 h-10 rounded-full bg-slate-800 hover:bg-slate-700 text-slate-300 flex items-center justify-center"
            aria-label="Cerrar"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 space-y-5 overflow-y-auto">
          {/* Mic status & Primary button */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 bg-slate-800/70 rounded-2xl p-4 border border-slate-700/60">
            <div className="flex items-center gap-3">
              <span
                className={`w-3.5 h-3.5 rounded-full ${
                  micStatus === 'listening'
                    ? 'bg-emerald-400 shadow-[0_0_12px_#34d399]'
                    : micStatus === 'denied' || micStatus === 'error' || micStatus === 'unsupported'
                      ? 'bg-rose-500'
                      : 'bg-slate-500'
                }`}
              />
              <div>
                <div className="font-extrabold text-white">
                  {micStatus === 'listening'
                    ? '¡Micrófono escuchando en vivo!'
                    : micStatus === 'starting'
                      ? 'Conectando micrófono...'
                      : 'Micrófono apagado'}
                </div>
                <div className="text-xs text-slate-400">
                  {micStatus === 'listening'
                    ? 'Tocá cualquier tecla en el piano para probar.'
                    : 'Tocá el botón para darle permiso al navegador del iPad.'}
                </div>
              </div>
            </div>

            {micStatus === 'listening' ? (
              <button
                type="button"
                onClick={onStopMic}
                className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-slate-700 hover:bg-slate-600 text-slate-100 font-bold flex items-center justify-center gap-2"
              >
                <MicOff className="w-4 h-4" />
                Pausar
              </button>
            ) : (
              <button
                type="button"
                onClick={() => {
                  pianoSynth.unlock();
                  onStartMic();
                }}
                className="w-full sm:w-auto px-6 py-3 rounded-xl bg-gradient-to-r from-sky-500 to-indigo-500 hover:from-sky-400 hover:to-indigo-400 text-white font-black shadow-lg shadow-sky-500/30 flex items-center justify-center gap-2"
              >
                <Mic className="w-5 h-5" />
                Activar Micrófono
              </button>
            )}
          </div>

          {/* Error / HTTPS notice */}
          {micError && (
            <div className="p-4 rounded-2xl bg-rose-500/15 border border-rose-500/40 text-rose-200 text-sm flex items-start gap-3">
              <AlertTriangle className="w-5 h-5 shrink-0 mt-0.5 text-rose-400" />
              <div>
                <div className="font-extrabold text-rose-100 mb-1">Atención con el micrófono</div>
                <p>{micError}</p>
              </div>
            </div>
          )}

          {/* Live Note Monitor & Signal Meter */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="bg-slate-950/70 rounded-2xl p-4 border border-slate-800 flex flex-col items-center justify-center min-h-[132px]">
              <span className="text-xs uppercase tracking-wider font-bold text-slate-400 mb-1">
                Nota detectada
              </span>
              {livePitch ? (
                <div className="text-center animate-pop">
                  <div
                    className="text-4xl font-black"
                    style={{ color: heardColor?.hex ?? '#38bdf8' }}
                  >
                    {midiToSolfege(livePitch.midi, true)}
                  </div>
                  <div className="text-xs text-slate-400 mt-1 font-semibold">
                    {midiToAmerican(livePitch.midi)} · {livePitch.frequency.toFixed(1)} Hz ·{' '}
                    {Math.abs(livePitch.cents) <= 15
                      ? '✅ Perfecta'
                      : livePitch.cents > 0
                        ? `+${livePitch.cents}c`
                        : `${livePitch.cents}c`}
                  </div>
                </div>
              ) : (
                <div className="text-slate-500 font-bold text-sm">Esperando sonido del piano...</div>
              )}
            </div>

            <div className="bg-slate-950/70 rounded-2xl p-4 border border-slate-800 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between text-xs font-bold text-slate-400 mb-2">
                  <span className="flex items-center gap-1.5">
                    <Volume2 className="w-4 h-4 text-sky-400" />
                    Nivel de señal
                  </span>
                  <span>{rmsPct}%</span>
                </div>
                <div className="w-full h-3.5 bg-slate-800 rounded-full overflow-hidden">
                  <div
                    className={`h-full transition-all duration-75 rounded-full ${
                      rmsPct > 65
                        ? 'bg-emerald-400'
                        : rmsPct > 18
                          ? 'bg-sky-400'
                          : 'bg-slate-500'
                    }`}
                    style={{ width: `${rmsPct}%` }}
                  />
                </div>
              </div>

              <div className="mt-4 flex items-center justify-between gap-2">
                <button
                  type="button"
                  disabled={calibrating || micStatus !== 'listening'}
                  onClick={handleCalibrate}
                  className="flex-1 px-3 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 disabled:opacity-40 text-xs font-bold text-sky-300 border border-slate-700 flex items-center justify-center gap-1.5"
                >
                  <Sliders className="w-3.5 h-3.5" />
                  {calibrating ? 'Midiendo silencio...' : 'Calibrar ruido ambiente'}
                </button>
              </div>
            </div>
          </div>

          {/* Quick Interactive Middle C Test */}
          <div
            className={`p-4 rounded-2xl border flex items-center justify-between gap-4 transition-colors ${
              testedMiddleC
                ? 'bg-emerald-500/15 border-emerald-400/50'
                : 'bg-indigo-500/10 border-indigo-400/30'
            }`}
          >
            <div className="flex items-center gap-3">
              {testedMiddleC ? (
                <CheckCircle2 className="w-8 h-8 text-emerald-400 shrink-0" />
              ) : (
                <Sparkles className="w-8 h-8 text-indigo-300 shrink-0" />
              )}
              <div>
                <div className="font-extrabold text-white text-sm sm:text-base">
                  {testedMiddleC
                    ? `¡Genial, ${settings.studentName}! El iPad escuchó el Do Central perfecto`
                    : 'Prueba rápida: tocá el Do Central (Do4) en tu piano'}
                </div>
                <div className="text-xs text-slate-300">
                  {testedMiddleC
                    ? 'Ya estás lista para empezar tus lecciones.'
                    : 'Si querés oír cómo suena, tocá "Escuchar Do4".'}
                </div>
              </div>
            </div>
            <button
              type="button"
              onClick={() => pianoSynth.playNote(60, 0.9, 0.65, true)}
              className="px-3.5 py-2 rounded-xl bg-indigo-500/30 hover:bg-indigo-500/45 border border-indigo-400/40 text-xs font-extrabold text-white shrink-0"
            >
              🔊 Escuchar Do4
            </button>
          </div>

          {/* Sensitivity & Kid Options */}
          <div className="space-y-3">
            <div className="text-xs uppercase tracking-wider font-extrabold text-slate-400">
              Sensibilidad del micrófono
            </div>
            <div className="grid grid-cols-3 gap-2">
              {(
                [
                  { id: 'suave', label: 'Piano Suave', desc: 'Teclado bajito / cuarto tranquilo' },
                  { id: 'normal', label: 'Normal', desc: 'Recomendado para la mayoría' },
                  { id: 'ruidoso', label: 'Con Ruido', desc: 'Si hay TV o gente hablando' }
                ] as { id: SensitivityPreset; label: string; desc: string }[]
              ).map((preset) => (
                <button
                  key={preset.id}
                  type="button"
                  onClick={() => onUpdateSettings({ sensitivity: preset.id })}
                  className={`p-3 rounded-2xl border text-left transition-all ${
                    settings.sensitivity === preset.id
                      ? 'bg-sky-500/20 border-sky-400 text-white shadow-md'
                      : 'bg-slate-800/60 border-slate-700/70 text-slate-300 hover:bg-slate-800'
                  }`}
                >
                  <div className="font-extrabold text-sm">{preset.label}</div>
                  <div className="text-[11px] text-slate-400 mt-0.5">{preset.desc}</div>
                </button>
              ))}
            </div>

            <label className="flex items-center justify-between p-3.5 rounded-2xl bg-slate-800/50 border border-slate-700/60 cursor-pointer">
              <div>
                <div className="font-bold text-sm text-white">
                  Modo flexible de octava (para teclados chiquitos)
                </div>
                <div className="text-xs text-slate-400">
                  Acepta la nota correcta aunque se toque una octava más arriba o abajo.
                </div>
              </div>
              <input
                type="checkbox"
                checked={settings.octaveLenient}
                onChange={(e) => onUpdateSettings({ octaveLenient: e.target.checked })}
                className="w-5 h-5 accent-sky-500 rounded"
              />
            </label>
          </div>
        </div>

        <div className="px-6 py-4 bg-slate-950/60 border-t border-slate-800 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="px-6 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black shadow-lg"
          >
            ¡Listo, a tocar!
          </button>
        </div>
      </div>
    </div>
  );
};
