import React, { useEffect, useLayoutEffect, useState } from 'react';
import {
  Mic,
  MicOff,
  CheckCircle2,
  Sliders,
  RotateCcw,
  X,
  Volume2,
  AlertTriangle,
  Sparkles
} from 'lucide-react';
import { MicStatus, computeEffectiveMinRms, micListener } from '../audio/micListener';
import {
  AccessoryId,
  CatId,
  PitchDetection,
  SensitivityPreset,
  UserSettings
} from '../types/music';
import { getNoteColor, midiToAmerican, midiToSolfege } from '../music/noteUtils';
import { pianoSynth } from '../audio/pianoSynth';
import { CAT_MAP } from '../data/rewardsCatalog';
import { DEFAULT_NOISE_FLOOR } from '../data/storage';
import { CatMascot } from './CatMascot';
import { MicLevelMeter, rmsToDbfs } from './MicLevelMeter';
import { pitchClass } from './lessonNoteLogic';

export interface MicCalibrationModalProps {
  open: boolean;
  onClose: () => void;
  micStatus: MicStatus;
  micError?: string;
  livePitch: PitchDetection | null;
  settings: UserSettings;
  onStartMic: () => Promise<boolean>;
  onStopMic: () => void;
  onCalibrateNoise: () => Promise<number>;
  onUpdateSettings: (patch: Partial<UserSettings>) => void;
  catId?: CatId;
  accessories?: AccessoryId[];
}

export interface MicCalibrationCheckState {
  testedMiddleC: boolean;
  testedPair: boolean;
  testedBass: boolean;
}

/**
 * Pure progression helper for the 3-step mic check (Do4 -> Do4+Mi4 -> Grave Do3).
 * Bass check only unlocks after Do4 is verified so a -5..-12 st transposed keyboard
 * (where physical Do4 registers as C3=48..G3=55) never suppresses "Alinear como Do4".
 */
export function advanceMicCalibrationChecks(
  prev: MicCalibrationCheckState,
  notes: number[],
  octaveLenient: boolean
): MicCalibrationCheckState {
  if (notes.length === 0) return prev;
  const hasC4 = notes.some((m) => m === 60 || (octaveLenient && pitchClass(m) === 0));
  const hasE4 = notes.some((m) => m === 64 || (octaveLenient && pitchClass(m) === 4));
  const testedMiddleC = prev.testedMiddleC || hasC4;
  const testedPair = prev.testedPair || (hasC4 && hasE4 && notes.length >= 2);
  const testedBass =
    prev.testedBass || (prev.testedMiddleC && notes.some((m) => m >= 36 && m <= 55));
  if (
    testedMiddleC === prev.testedMiddleC &&
    testedPair === prev.testedPair &&
    testedBass === prev.testedBass
  ) {
    return prev;
  }
  return { testedMiddleC, testedPair, testedBass };
}

export function shouldShowAlignMiddleC(
  checks: MicCalibrationCheckState,
  activePitch: Pick<PitchDetection, 'midi' | 'activeMidis'> | null
): boolean {
  if (!activePitch) return false;
  const hearingChord = (activePitch.activeMidis?.length ?? 0) > 1;
  return (
    !checks.testedMiddleC &&
    !checks.testedBass &&
    !hearingChord &&
    activePitch.midi !== 60 &&
    activePitch.midi >= 48 &&
    activePitch.midi <= 72
  );
}

const SENSITIVITY_PRESETS: { id: SensitivityPreset; emoji: string; label: string; desc: string }[] = [
  { id: 'suave', emoji: '🌙', label: 'Ultra Suave', desc: 'Teclado en volumen 1 súper bajito o lejos' },
  { id: 'normal', emoji: '✨', label: 'Automático', desc: 'Recomendado · Escucha de volumen 1 a fuerte' },
  { id: 'ruidoso', emoji: '🔊', label: 'Con Ruido', desc: 'Si hay TV o ruido fuerte cerca' }
];

export const MicCalibrationModal: React.FC<MicCalibrationModalProps> = ({
  open,
  onClose,
  micStatus,
  micError,
  livePitch,
  settings,
  onStartMic,
  onStopMic,
  onCalibrateNoise,
  onUpdateSettings,
  catId = 'lulu',
  accessories = []
}) => {
  const [calibrating, setCalibrating] = useState(false);
  const [checks, setChecks] = useState<MicCalibrationCheckState>({
    testedMiddleC: false,
    testedPair: false,
    testedBass: false
  });
  const [detailPitch, setDetailPitch] = useState<PitchDetection | null>(livePitch);
  const { testedMiddleC, testedPair, testedBass } = checks;

  useEffect(() => {
    if (!open) {
      setChecks({ testedMiddleC: false, testedPair: false, testedBass: false });
      setDetailPitch(null);
      return;
    }
    setDetailPitch(livePitch);
    return micListener.subscribeDetail((det) => {
      setDetailPitch(det);
    });
  }, [open, livePitch]);

  // Own expectedNotes while MicCalibrationModal is open so stale lesson hints never bias the tuner;
  // guide the Do4+Mi4 pair test once Do4 is verified, and clear on close so the screen underneath restores its own hints.
  useLayoutEffect(() => {
    if (!open) return;
    if (testedMiddleC && !testedPair) {
      micListener.setExpectedNotes([60, 64]);
    } else {
      micListener.setExpectedNotes(null);
    }
    return () => {
      micListener.setExpectedNotes(null);
    };
  }, [open, testedMiddleC, testedPair]);

  const activePitch = detailPitch ?? livePitch;
  const hearingChord = (activePitch?.activeMidis?.length ?? 0) > 1;

  useEffect(() => {
    if (!open || !activePitch) return;
    const notes = activePitch.activeMidis?.length ? activePitch.activeMidis : [activePitch.midi];
    setChecks((prev) => advanceMicCalibrationChecks(prev, notes, settings.octaveLenient));
  }, [open, activePitch, settings.octaveLenient]);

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

  const heardColor = activePitch ? getNoteColor(activePitch.midi) : null;
  const studentLabel = settings.studentName.trim() || 'Oli';
  const catName = CAT_MAP[catId]?.name ?? 'Lulú';
  const diag = micStatus === 'listening' ? micListener.getDiagnostics() : null;
  const osVoiceDspActive =
    diag !== null && (diag.echoCancellation === true || diag.noiseSuppression === true);
  const effectiveFloorDb = Math.round(
    rmsToDbfs(
      computeEffectiveMinRms(settings.sensitivity, settings.noiseFloor ?? DEFAULT_NOISE_FLOOR)
    )
  );
  const isDefaultAuto =
    settings.sensitivity === 'normal' && Math.abs(settings.noiseFloor - DEFAULT_NOISE_FLOOR) < 0.0001;

  const handleCalibrate = async () => {
    setCalibrating(true);
    const floor = await onCalibrateNoise();
    onUpdateSettings({ noiseFloor: floor });
    setCalibrating(false);
  };

  const handleResetAuto = () => {
    const floor = micListener.resetAdaptiveFloor();
    onUpdateSettings({ noiseFloor: floor, sensitivity: 'normal', micTransposeSemitones: 0 });
  };

  const allTestsPassed = testedMiddleC && testedPair && testedBass;
  const canShowAlignDo4 = shouldShowAlignMiddleC(checks, activePitch);

  return (
    <div
      className="fixed inset-0 z-50 bg-[#241344]/55 backdrop-blur-md flex items-center justify-center p-3 sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="mic-calibration-title"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-2xl surface-card border-2 rounded-[2rem] overflow-hidden max-h-[92vh] flex flex-col animate-pop-bounce"
      >
        {/* Pastel Theme-Aware Header */}
        <div
          className="flex items-center justify-between px-5 sm:px-6 py-4 border-b border-[var(--surface-border)]"
          style={{
            background:
              'linear-gradient(135deg, var(--accent-primary-soft) 0%, var(--accent-secondary-soft) 100%)'
          }}
        >
          <div className="flex items-center gap-3 min-w-0">
            <div
              className="w-11 h-11 rounded-2xl flex items-center justify-center text-white shadow-tactile-lila shrink-0"
              style={{
                background:
                  'linear-gradient(135deg, var(--accent-primary) 0%, var(--accent-secondary) 100%)'
              }}
            >
              <Mic className="w-6 h-6" />
            </div>
            <div className="min-w-0">
              <h2
                id="mic-calibration-title"
                className="font-display text-lg sm:text-xl font-bold text-[var(--text-primary)] leading-tight"
              >
                Micrófono del iPad y Afinador
              </h2>
              <p className="text-xs sm:text-sm font-semibold text-[var(--text-secondary)]">
                Apoyá el iPad en el atril del piano: escucha desde volumen 1 hasta fuerte
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-10 h-10 rounded-full bg-[var(--surface)] hover:bg-[var(--surface-muted)] border border-[var(--surface-border)] text-[var(--text-secondary)] flex items-center justify-center shrink-0 transition-colors"
            aria-label="Cerrar micrófono"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="p-5 sm:p-6 space-y-5 overflow-y-auto">
          {/* Mic status & Primary button */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 bg-[var(--surface-muted)] rounded-2xl p-4 border-2 border-[var(--surface-border)]">
            <div className="flex items-center gap-3 w-full sm:w-auto">
              <span
                className={`w-4 h-4 rounded-full shrink-0 border-2 border-white/80 ${
                  micStatus === 'listening'
                    ? 'bg-emerald-500 shadow-[0_0_12px_rgba(16,185,129,0.65)] animate-pulse'
                    : micStatus === 'denied' ||
                        micStatus === 'error' ||
                        micStatus === 'unsupported'
                      ? 'bg-rose-500'
                      : 'bg-purple-300'
                }`}
              />
              <div>
                <div className="font-extrabold text-[var(--text-primary)] text-sm sm:text-base">
                  {micStatus === 'listening'
                    ? '¡Micrófono escuchando en vivo!'
                    : micStatus === 'starting'
                      ? 'Conectando micrófono...'
                      : 'Micrófono apagado'}
                </div>
                <div className="text-xs font-semibold text-[var(--text-secondary)]">
                  {micStatus === 'listening'
                    ? diag && diag.sampleRate > 0
                      ? `Audio local · ${(diag.sampleRate / 1000).toFixed(1)} kHz${
                          diag.baseLatencyMs !== null ? ` · ${diag.baseLatencyMs}ms` : ''
                        }${
                          osVoiceDspActive
                            ? ' · ⚠️ Filtro de voz del iPad activo'
                            : ' · Audio limpio · Auto-adaptativo'
                        }${diag.usingByteFallback ? ' · 8-bit' : ''}`
                      : 'Tocá cualquier tecla en el piano para probar.'
                    : 'Tocá el botón para darle permiso al navegador del iPad.'}
                </div>
              </div>
            </div>

            {micStatus === 'listening' ? (
              <button
                type="button"
                onClick={onStopMic}
                className="btn-tactile w-full sm:w-auto px-5 py-2.5 rounded-2xl bg-[var(--surface)] hover:bg-[var(--accent-primary-soft)] border border-[var(--surface-border)] text-[var(--text-primary)] font-extrabold text-sm flex items-center justify-center gap-2 shrink-0"
              >
                <MicOff className="w-4 h-4 text-[var(--accent-secondary)]" />
                Pausar
              </button>
            ) : (
              <button
                type="button"
                onClick={() => {
                  micListener.primeFromGesture();
                  onStartMic();
                }}
                className="btn-tactile w-full sm:w-auto px-6 py-3 rounded-2xl text-white font-display font-bold text-sm sm:text-base shadow-tactile-lila border-[var(--piano-frame-dark)] flex items-center justify-center gap-2 shrink-0"
                style={{
                  background:
                    'linear-gradient(135deg, var(--accent-primary) 0%, var(--accent-secondary) 100%)'
                }}
              >
                <Mic className="w-5 h-5" />
                Activar Micrófono
              </button>
            )}
          </div>

          {/* Warning when iPadOS / browser voice DSP (echoCancellation / noiseSuppression) is active */}
          {osVoiceDspActive && (
            <div className="p-4 rounded-2xl bg-amber-500/15 border-2 border-amber-400/60 text-[var(--text-primary)] text-sm flex items-start gap-3">
              <AlertTriangle className="w-5 h-5 shrink-0 mt-0.5 text-amber-500" />
              <div>
                <div className="font-extrabold text-[var(--text-primary)] mb-0.5">
                  El iPad tiene activo un filtro de voz (eco o supresión de ruido)
                </div>
                <p className="text-xs sm:text-sm font-medium text-[var(--text-secondary)] leading-snug">
                  Esto puede atenuar el piano cuando está en volumen 1. Deslizá desde arriba a la
                  derecha para abrir el <strong>Centro de Control</strong> →{' '}
                  <em>Modo de micrófono</em> → elegí <strong>Estándar</strong> (no Aislamiento de
                  voz).
                </p>
              </div>
            </div>
          )}

          {/* Error / HTTPS notice */}
          {micError && (
            <div className="p-4 rounded-2xl bg-rose-500/15 border-2 border-rose-400/50 text-[var(--text-primary)] text-sm flex items-start gap-3">
              <AlertTriangle className="w-5 h-5 shrink-0 mt-0.5 text-rose-500" />
              <div>
                <div className="font-extrabold text-[var(--text-primary)] mb-0.5">
                  Atención con el micrófono
                </div>
                <p className="text-xs sm:text-sm font-medium text-[var(--text-secondary)]">
                  {micError}
                </p>
              </div>
            </div>
          )}

          {/* Live Note Monitor & Signal Meter */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="bg-[var(--surface-muted)] rounded-2xl p-4 border-2 border-[var(--surface-border)] flex flex-col items-center justify-center min-h-[136px]">
              <span className="text-[11px] uppercase tracking-wider font-extrabold text-[var(--text-muted)] mb-1">
                {hearingChord ? 'Notas detectadas' : 'Nota detectada'}
              </span>
              {activePitch ? (
                <div className="text-center">
                  <div
                    className="font-display text-3xl sm:text-4xl font-bold drop-shadow-sm"
                    style={{ color: heardColor?.hex ?? 'var(--accent-primary)' }}
                  >
                    {activePitch.activeMidis && activePitch.activeMidis.length > 1
                      ? activePitch.activeMidis.map((m) => midiToSolfege(m, true)).join(' + ')
                      : midiToSolfege(activePitch.midi, true)}
                  </div>
                  <div className="text-xs text-[var(--text-secondary)] mt-1.5 font-bold">
                    {midiToAmerican(activePitch.midi)} · {activePitch.frequency.toFixed(1)} Hz ·{' '}
                    {Math.abs(activePitch.cents) <= 18
                      ? '✅ Perfecta'
                      : activePitch.cents > 0
                        ? `+${activePitch.cents}c`
                        : `${activePitch.cents}c`}
                  </div>
                </div>
              ) : (
                <div className="text-[var(--text-muted)] font-bold text-sm text-center">
                  🎹 Esperando sonido del piano...
                </div>
              )}
            </div>

            <div className="bg-[var(--surface-muted)] rounded-2xl p-4 border-2 border-[var(--surface-border)] flex flex-col justify-between gap-3">
              <div className="flex items-start gap-2">
                <Volume2 className="w-4 h-4 text-[var(--accent-primary)] shrink-0 mt-0.5" />
                <div className="flex-1 min-w-0">
                  <MicLevelMeter variant="full" active={open && micStatus === 'listening'} />
                </div>
              </div>

              <div className="flex items-center justify-between gap-2 text-[11px] font-bold text-[var(--text-secondary)]">
                <span className="inline-flex items-center gap-1">
                  <Sparkles className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                  <span>
                    {isDefaultAuto
                      ? `Auto-adaptativo activo (umbral ${effectiveFloorDb} dB)`
                      : `Umbral activo: ${effectiveFloorDb} dB`}
                  </span>
                </span>
              </div>

              <div className="text-[11px] font-medium text-[var(--text-secondary)] leading-snug">
                💡 <strong>Tip iPad:</strong> en el Centro de Control (arriba a la derecha) →{' '}
                <em>Modo de micrófono</em> → usá <strong>Estándar</strong> (no Aislamiento de voz).
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  disabled={calibrating || micStatus !== 'listening'}
                  onClick={handleCalibrate}
                  className="btn-tactile flex-1 px-3 py-2.5 rounded-2xl bg-[var(--surface)] hover:bg-[var(--accent-primary-soft)] disabled:opacity-45 text-xs font-extrabold text-[var(--text-primary)] border border-[var(--surface-border)] flex items-center justify-center gap-1.5"
                >
                  <Sliders className="w-3.5 h-3.5 text-[var(--accent-primary)] shrink-0" />
                  <span>{calibrating ? 'Midiendo silencio...' : 'Calibrar ruido'}</span>
                </button>
                <button
                  type="button"
                  disabled={calibrating}
                  onClick={handleResetAuto}
                  title="Restablecer ajuste automático para volumen 1 a 6"
                  className="btn-tactile px-3 py-2.5 rounded-2xl bg-[var(--surface)] hover:bg-[var(--accent-primary-soft)] disabled:opacity-45 text-xs font-extrabold text-[var(--text-secondary)] border border-[var(--surface-border)] flex items-center justify-center gap-1 shrink-0"
                >
                  <RotateCcw className="w-3.5 h-3.5 text-[var(--accent-primary)]" />
                  <span>Auto</span>
                </button>
              </div>
            </div>
          </div>

          {/* Quick Interactive Test: Do4 + 2-Key Chord (Do4+Mi4) + Low Bass Key (Do3) */}
          <div
            className={`p-4 sm:p-5 rounded-3xl border-2 flex flex-col sm:flex-row items-center justify-between gap-4 transition-all ${
              allTestsPassed
                ? 'bg-emerald-500/15 border-emerald-400/70 shadow-tactile-card'
                : testedMiddleC
                  ? 'bg-emerald-500/10 border-emerald-400/50 shadow-tactile-card'
                  : 'bg-[var(--accent-primary-soft)]/65 border-[var(--pill-border)]'
            }`}
          >
            <div className="flex items-center gap-3.5 w-full sm:w-auto">
              <div className="shrink-0 flex flex-col items-center">
                <CatMascot
                  catId={catId}
                  accessories={accessories}
                  mood={allTestsPassed || testedMiddleC ? 'celebrating' : 'listening'}
                  size="md"
                  label={
                    allTestsPassed
                      ? `${catName} celebrando todas las pruebas`
                      : testedMiddleC
                        ? `${catName} celebrando tu Do Central`
                        : `${catName} escuchando el Do Central`
                  }
                />
              </div>

              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-1.5 mb-1.5">
                  <span
                    className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-extrabold border ${
                      testedMiddleC
                        ? 'bg-emerald-500/20 border-emerald-400/70 text-emerald-300'
                        : 'bg-[var(--surface)] border-[var(--surface-border)] text-[var(--text-secondary)]'
                    }`}
                  >
                    {testedMiddleC ? <CheckCircle2 className="w-3 h-3" /> : <Sparkles className="w-3 h-3" />}
                    <span>Do4</span>
                  </span>
                  <span
                    className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-extrabold border ${
                      testedPair
                        ? 'bg-emerald-500/20 border-emerald-400/70 text-emerald-300'
                        : 'bg-[var(--surface)] border-[var(--surface-border)] text-[var(--text-secondary)]'
                    }`}
                  >
                    {testedPair ? <CheckCircle2 className="w-3 h-3" /> : <Sparkles className="w-3 h-3" />}
                    <span>Do4 + Mi4</span>
                  </span>
                  <span
                    className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-extrabold border ${
                      testedBass
                        ? 'bg-emerald-500/20 border-emerald-400/70 text-emerald-300'
                        : 'bg-[var(--surface)] border-[var(--surface-border)] text-[var(--text-secondary)]'
                    }`}
                  >
                    {testedBass ? <CheckCircle2 className="w-3 h-3" /> : <Sparkles className="w-3 h-3" />}
                    <span>Grave (Do3)</span>
                  </span>
                </div>
                <div className="font-display font-bold text-[var(--text-primary)] text-base sm:text-lg leading-snug">
                  {allTestsPassed
                    ? `¡Prueba completa, ${studentLabel}! Escucho graves y acordes 🎹`
                    : !testedMiddleC
                      ? 'Tocá el 3° Do desde la izquierda (Do4, justo al medio)'
                      : !testedPair
                        ? 'Ahora probá dos teclas juntas: Do4 y Mi4'
                        : '¡Genial! Ahora probá una tecla grave (Do3 o Do2 a la izquierda)'}
                </div>
                <div className="text-xs sm:text-sm font-semibold text-[var(--text-secondary)] mt-0.5">
                  {allTestsPassed
                    ? 'Podés seguir probando notas graves y acordes acá sin afectar la lección.'
                    : !testedMiddleC
                      ? canShowAlignDo4
                        ? `Escuché ${midiToSolfege(activePitch!.midi, true)}. Solo si tocaste tu Do central (Do4), tocá "Alinear como Do4".`
                        : `${catName} tiene las orejitas atentas. Si querés oír cómo suena, tocá "Escuchar Do4".`
                      : !testedPair
                        ? 'Tocá Do4 y Mi4 al mismo tiempo. Dejá una tecla blanca entre las dos.'
                        : 'Tocá Do3 (una octava a la izquierda del Do central) o cualquier tecla grave de la mano izquierda.'}
                </div>
              </div>
            </div>

            <div className="flex flex-col gap-2 w-full sm:w-auto shrink-0">
              <button
                type="button"
                onClick={() => {
                  pianoSynth.unlock();
                  if (testedMiddleC && !testedPair) {
                    pianoSynth.playChord([60, 64], 0.7, 0.65, true, { pedal: false });
                  } else {
                    pianoSynth.playNote(
                      testedMiddleC && testedPair && !testedBass ? 48 : 60,
                      0.65,
                      0.65,
                      true
                    );
                  }
                }}
                className="btn-tactile w-full sm:w-auto px-4 py-2.5 rounded-2xl bg-[var(--surface)] hover:bg-[var(--pill-bg)] border border-[var(--pill-border)] text-xs sm:text-sm font-extrabold text-[var(--text-primary)] flex items-center justify-center gap-1.5"
              >
                {testedMiddleC && !testedPair
                  ? '🔊 Escuchar Do4 + Mi4'
                  : testedMiddleC && testedPair && !testedBass
                    ? '🔊 Escuchar Do3'
                    : '🔊 Escuchar Do4'}
              </button>

              {canShowAlignDo4 && activePitch && (
                <button
                  type="button"
                  onClick={() => {
                    const currentShift = settings.micTransposeSemitones ?? 0;
                    const rawMidi = activePitch.midi - currentShift;
                    const nextShift = Math.max(-24, Math.min(24, 60 - rawMidi));
                    onUpdateSettings({ micTransposeSemitones: nextShift });
                    setChecks((prev) => ({ ...prev, testedMiddleC: true }));
                  }}
                  className="btn-tactile w-full sm:w-auto px-4 py-2 rounded-2xl bg-purple-600 hover:bg-purple-500 text-white border border-purple-800 text-xs font-extrabold flex items-center justify-center gap-1"
                >
                  {(() => {
                    const currentShift = settings.micTransposeSemitones ?? 0;
                    const previewShift = Math.max(-24, Math.min(24, 60 - (activePitch.midi - currentShift)));
                    return `🎯 Alinear como Do4 (${previewShift > 0 ? '+' : ''}${previewShift} st)`;
                  })()}
                </button>
              )}

              {(settings.micTransposeSemitones ?? 0) !== 0 && (
                <button
                  type="button"
                  onClick={() => onUpdateSettings({ micTransposeSemitones: 0 })}
                  className="btn-tactile w-full sm:w-auto px-3 py-1.5 rounded-xl bg-amber-500/20 border border-amber-400/70 text-amber-300 text-xs font-extrabold text-center"
                >
                  ⚠️ Restablecer afinación ({(settings.micTransposeSemitones ?? 0) > 0 ? '+' : ''}
                  {settings.micTransposeSemitones} st → 0)
                </button>
              )}
            </div>
          </div>

          {/* Sensitivity & Kid Options */}
          <div className="space-y-3">
            <div className="text-xs uppercase tracking-wider font-extrabold text-[var(--text-secondary)]">
              Sensibilidad del micrófono
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
              {SENSITIVITY_PRESETS.map((preset) => {
                const selected = settings.sensitivity === preset.id;
                return (
                  <button
                    key={preset.id}
                    type="button"
                    aria-pressed={selected}
                    onClick={() => onUpdateSettings({ sensitivity: preset.id })}
                    className={`btn-tactile p-3.5 rounded-2xl border-2 text-left transition-all ${
                      selected
                        ? 'bg-[var(--accent-primary-soft)] border-[var(--accent-primary)] text-[var(--text-primary)] shadow-tactile-lila'
                        : 'bg-[var(--surface-muted)] border-[var(--surface-border)] text-[var(--text-secondary)] hover:border-[var(--accent-primary)]/45'
                    }`}
                  >
                    <div className="font-extrabold text-sm text-[var(--text-primary)] flex items-center gap-1.5">
                      <span aria-hidden="true">{preset.emoji}</span>
                      <span>{preset.label}</span>
                    </div>
                    <div className="text-[11px] font-semibold text-[var(--text-secondary)] mt-1 leading-snug">
                      {preset.desc}
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Voice filter toggle (ignores Oli / parent talking near the iPad) */}
            <button
              type="button"
              role="switch"
              aria-checked={settings.micVoiceFilter !== false}
              onClick={() =>
                onUpdateSettings({
                  micVoiceFilter: settings.micVoiceFilter === false
                })
              }
              className={`w-full flex items-center justify-between gap-3 p-3.5 rounded-2xl border-2 text-left transition-all ${
                settings.micVoiceFilter !== false
                  ? 'bg-[var(--accent-primary-soft)]/55 border-[var(--accent-primary)]/45'
                  : 'bg-[var(--surface-muted)] border-[var(--surface-border)] hover:border-[var(--accent-primary)]/35'
              }`}
            >
              <div className="min-w-0">
                <div className="font-extrabold text-sm text-[var(--text-primary)] leading-snug">
                  🗣️ Ignorar voces al hablar
                </div>
                <div className="text-xs font-medium text-[var(--text-secondary)] mt-0.5">
                  Filtra cuando Oli o alguien habla cerca para que solo reconozca las teclas del piano.
                </div>
              </div>
              <span
                aria-hidden="true"
                className={`relative inline-flex h-8 w-14 shrink-0 items-center rounded-full border-2 p-0.5 transition-colors duration-200 ${
                  settings.micVoiceFilter !== false
                    ? 'bg-[var(--accent-primary)] border-[var(--accent-primary)]'
                    : 'bg-[var(--surface)] border-[var(--surface-border)]'
                }`}
              >
                <span
                  className={`inline-block h-6 w-6 rounded-full bg-white shadow-md transition-transform duration-200 ${
                    settings.micVoiceFilter !== false ? 'translate-x-6' : 'translate-x-0'
                  }`}
                />
              </span>
            </button>

            {/* Piano de Oli 49-key layout toggle */}
            <button
              type="button"
              role="switch"
              aria-checked={settings.keyboardLayoutMode !== 'auto'}
              onClick={() =>
                onUpdateSettings({
                  keyboardLayoutMode: settings.keyboardLayoutMode === 'auto' ? 'oli-49' : 'auto'
                })
              }
              className={`w-full flex items-center justify-between gap-3 p-3.5 rounded-2xl border-2 text-left transition-all ${
                settings.keyboardLayoutMode !== 'auto'
                  ? 'bg-[var(--accent-primary-soft)]/55 border-[var(--accent-primary)]/45'
                  : 'bg-[var(--surface-muted)] border-[var(--surface-border)] hover:border-[var(--accent-primary)]/35'
              }`}
            >
              <div className="min-w-0">
                <div className="font-extrabold text-sm text-[var(--text-primary)] leading-snug">
                  🎹 Teclado de Oli (49 teclas · Do2 a Do6)
                </div>
                <div className="text-xs font-medium text-[var(--text-secondary)] mt-0.5">
                  Muestra exactamente las 4 octavas de tu piano real para que cada tecla coincida 1 a 1.
                </div>
              </div>
              <span
                aria-hidden="true"
                className={`relative inline-flex h-8 w-14 shrink-0 items-center rounded-full border-2 p-0.5 transition-colors duration-200 ${
                  settings.keyboardLayoutMode !== 'auto'
                    ? 'bg-[var(--accent-primary)] border-[var(--accent-primary)]'
                    : 'bg-[var(--surface)] border-[var(--surface-border)]'
                }`}
              >
                <span
                  className={`inline-block h-6 w-6 rounded-full bg-white shadow-md transition-transform duration-200 ${
                    settings.keyboardLayoutMode !== 'auto' ? 'translate-x-6' : 'translate-x-0'
                  }`}
                />
              </span>
            </button>

            {/* Accessible Pill Switch for octaveLenient */}
            <button
              type="button"
              role="switch"
              aria-checked={settings.octaveLenient}
              onClick={() => onUpdateSettings({ octaveLenient: !settings.octaveLenient })}
              className={`w-full flex items-center justify-between gap-3 p-3.5 rounded-2xl border-2 text-left transition-all ${
                settings.octaveLenient
                  ? 'bg-[var(--accent-primary-soft)]/55 border-[var(--accent-primary)]/45'
                  : 'bg-[var(--surface-muted)] border-[var(--surface-border)] hover:border-[var(--accent-primary)]/35'
              }`}
            >
              <div className="min-w-0">
                <div className="font-extrabold text-sm text-[var(--text-primary)] leading-snug">
                  ✨ Modo flexible de octava
                </div>
                <div className="text-xs font-medium text-[var(--text-secondary)] mt-0.5">
                  Acepta la nota correcta aunque se toque una octava más arriba o abajo.
                </div>
              </div>
              <span
                aria-hidden="true"
                className={`relative inline-flex h-8 w-14 shrink-0 items-center rounded-full border-2 p-0.5 transition-colors duration-200 ${
                  settings.octaveLenient
                    ? 'bg-[var(--accent-primary)] border-[var(--accent-primary)]'
                    : 'bg-[var(--surface)] border-[var(--surface-border)]'
                }`}
              >
                <span
                  className={`inline-block h-6 w-6 rounded-full bg-white shadow-md transition-transform duration-200 ${
                    settings.octaveLenient ? 'translate-x-6' : 'translate-x-0'
                  }`}
                />
              </span>
            </button>
          </div>
        </div>

        {/* Footer */}
        <div className="px-5 sm:px-6 py-4 bg-[var(--surface-muted)] border-t border-[var(--surface-border)] flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="btn-tactile px-7 py-3 rounded-2xl bg-emerald-500 hover:bg-emerald-400 border-emerald-700 text-white font-display font-bold text-base shadow-lg"
          >
            ¡Listo, a tocar! 🎹
          </button>
        </div>
      </div>
    </div>
  );
};
