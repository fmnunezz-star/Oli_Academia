import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { ArrowLeft, Mic, Sparkles, Trash2 } from 'lucide-react';
import { MicStatus } from '../audio/micListener';
import { pianoSynth } from '../audio/pianoSynth';
import {
  AccessoryId,
  CatId,
  CatMood,
  KeyEffectId,
  PitchDetection,
  UserSettings
} from '../types/music';
import { getNoteColor, midiToAmerican, midiToSolfege } from '../music/noteUtils';
import { CatMascot } from './CatMascot';
import { KassiaIceFireCanvas } from './KassiaIceFireCanvas';
import { MicLevelMeter } from './MicLevelMeter';
import { PianoKeyboard } from './PianoKeyboard';
import { SheetMusicView } from './SheetMusicView';
import { extractUnprocessedTriggers, type TriggeredNotePacket } from './lessonNoteLogic';
import { appendFreePlayNotes, type FreePlayInput, type FreePlayStep } from './freePlayNotes';

interface FreePlayStageProps {
  settings: UserSettings;
  micStatus: MicStatus;
  livePitch: PitchDetection | null;
  lastTriggeredNote: TriggeredNotePacket | null;
  micModalOpen?: boolean;
  onUpdateSettings?: (patch: Partial<UserSettings>) => void;
  onOpenMicModal: () => void;
  onBack: () => void;
  catId?: CatId;
  accessories?: AccessoryId[];
  keyEffectId?: KeyEffectId;
  onPetCat?: () => void;
}

const TAP_DECAY_MS = 280;
const EMPTY_MIDIS: number[] = [];

const PC_KEY_MAP: Record<string, number> = {
  z: 48,
  x: 50,
  c: 52,
  v: 53,
  b: 55,
  n: 57,
  m: 59,
  a: 60,
  w: 61,
  s: 62,
  e: 63,
  d: 64,
  f: 65,
  t: 66,
  g: 67,
  y: 68,
  h: 69,
  u: 70,
  j: 71,
  k: 72,
  o: 73,
  l: 74,
  p: 75
};

export const FreePlayStage: React.FC<FreePlayStageProps> = ({
  settings,
  micStatus,
  livePitch,
  lastTriggeredNote,
  micModalOpen = false,
  onUpdateSettings,
  onOpenMicModal,
  onBack,
  catId = 'lulu',
  accessories = [],
  keyEffectId = 'sparkles',
  onPetCat
}) => {
  const [playedSteps, setPlayedSteps] = useState<FreePlayStep[]>([]);
  const [sparkleNotes, setSparkleNotes] = useState<Record<number, number>>({});
  const [pressedMidis, setPressedMidis] = useState<number[]>(EMPTY_MIDIS);
  const [tapDecayMidis, setTapDecayMidis] = useState<number[]>(EMPTY_MIDIS);
  const [justPlayed, setJustPlayed] = useState(false);
  const lastSeqRef = useRef(lastTriggeredNote?.seq ?? -1);
  const happyTimerRef = useRef<number | null>(null);
  const tapExpiryMapRef = useRef<Map<number, number>>(new Map());
  const tapDecayTimerRef = useRef<number | null>(null);

  const syncTapDecay = useCallback(() => {
    const now = performance.now();
    const active: number[] = [];
    let earliestExpiry = Infinity;
    for (const [midi, expiry] of tapExpiryMapRef.current.entries()) {
      if (expiry <= now) {
        tapExpiryMapRef.current.delete(midi);
      } else {
        active.push(midi);
        if (expiry < earliestExpiry) earliestExpiry = expiry;
      }
    }
    active.sort((a, b) => a - b);
    setTapDecayMidis((prev) =>
      prev.length === active.length && prev.every((m, idx) => m === active[idx])
        ? prev
        : active.length > 0
          ? active
          : EMPTY_MIDIS
    );
    if (tapDecayTimerRef.current !== null) {
      window.clearTimeout(tapDecayTimerRef.current);
      tapDecayTimerRef.current = null;
    }
    if (earliestExpiry < Infinity) {
      tapDecayTimerRef.current = window.setTimeout(() => {
        tapDecayTimerRef.current = null;
        syncTapDecay();
      }, Math.max(16, Math.ceil(earliestExpiry - now)));
    }
  }, []);

  const pushNotes = useCallback(
    (events: FreePlayInput[]) => {
      if (!events.length) return;

      setPlayedSteps((prev) => appendFreePlayNotes(prev, events));
      setJustPlayed(true);
      if (happyTimerRef.current !== null) {
        window.clearTimeout(happyTimerRef.current);
      }
      happyTimerRef.current = window.setTimeout(() => {
        setJustPlayed(false);
        happyTimerRef.current = null;
      }, 900);

      const expiryAt = performance.now() + TAP_DECAY_MS;
      for (const event of events) {
        for (const m of event.midis) {
          tapExpiryMapRef.current.set(m, expiryAt);
        }
      }
      syncTapDecay();

      setSparkleNotes((prev) => {
        const next = { ...prev };
        for (const event of events) {
          for (const m of event.midis) next[m] = (next[m] ?? 0) + 1;
        }
        return next;
      });
    },
    [syncTapDecay]
  );

  useEffect(() => {
    return () => {
      if (happyTimerRef.current !== null) {
        window.clearTimeout(happyTimerRef.current);
      }
      if (tapDecayTimerRef.current !== null) {
        window.clearTimeout(tapDecayTimerRef.current);
      }
      pianoSynth.stopAllNotes();
    };
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.repeat || e.metaKey || e.ctrlKey || e.altKey || micModalOpen) return;
      if (
        e.target instanceof HTMLElement &&
        (e.target.isContentEditable ||
          e.target.tagName === 'INPUT' ||
          e.target.tagName === 'TEXTAREA' ||
          e.target.tagName === 'SELECT')
      ) {
        return;
      }
      const midi = PC_KEY_MAP[e.key.toLowerCase()];
      if (midi !== undefined) {
        pianoSynth.unlock();
        pianoSynth.playNote(midi, 0.95, 0.78, true);
        pushNotes([{ midis: [midi], timestampMs: performance.now() }]);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [micModalOpen, pushNotes]);

  useEffect(() => {
    if (!lastTriggeredNote || lastTriggeredNote.seq <= lastSeqRef.current) return;
    const unseen = extractUnprocessedTriggers(lastTriggeredNote, lastSeqRef.current);
    lastSeqRef.current = lastTriggeredNote.seq;
    pushNotes(unseen);
  }, [lastTriggeredNote, pushNotes]);

  const kassiaIceFire = settings.kassiaIceFire ?? true;
  const kbMinMidi = settings.keyboardLayoutMode === 'auto' ? 48 : 36;
  const kbMaxMidi = settings.keyboardLayoutMode === 'auto' ? 79 : 84;

  const currentBeat =
    playedSteps.length > 5 ? playedSteps[playedSteps.length - 1].beat - 5 : 0;

  const liveHeardMidis = useMemo(
    () =>
      livePitch?.activeMidis && livePitch.activeMidis.length > 0
        ? livePitch.activeMidis
        : livePitch
          ? [livePitch.midi]
          : EMPTY_MIDIS,
    [livePitch]
  );

  // Header badge remembers the last played note; fire & depressed keys only stay active while held/heard or during short tap decay
  const activeMidis =
    liveHeardMidis.length > 0
      ? liveHeardMidis
      : playedSteps[playedSteps.length - 1]?.notes.map((note) => note.midi) ?? EMPTY_MIDIS;
  const activeMidi = activeMidis[0] ?? null;
  const activeColor = activeMidi !== null ? getNoteColor(activeMidi) : null;

  const iceFireActiveMidis = useMemo(() => {
    if (!kassiaIceFire) return EMPTY_MIDIS;
    const set = new Set<number>();
    for (const m of pressedMidis) set.add(m);
    for (const m of liveHeardMidis) set.add(m);
    for (const m of tapDecayMidis) set.add(m);
    return set.size > 0 ? Array.from(set).sort((a, b) => a - b) : EMPTY_MIDIS;
  }, [kassiaIceFire, pressedMidis, liveHeardMidis, tapDecayMidis]);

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
          {(settings.micTransposeSemitones ?? 0) !== 0 && onUpdateSettings && (
            <button
              type="button"
              onClick={() => onUpdateSettings({ micTransposeSemitones: 0 })}
              className="btn-tactile px-2.5 py-2 rounded-2xl bg-amber-500/20 hover:bg-amber-500/30 border border-amber-400/70 text-amber-300 font-display font-bold text-xs flex items-center gap-1"
              title="El micrófono está desplazado en semitonos. Tocá para restablecer a 0."
            >
              <span>⚠️</span>
              <span>
                {(settings.micTransposeSemitones ?? 0) > 0 ? '+' : ''}
                {settings.micTransposeSemitones} st
              </span>
              <span className="underline">Reset</span>
            </button>
          )}
          <button
            type="button"
            onClick={() => setPlayedSteps([])}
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
            {micStatus === 'listening' ? (
              <span className="flex items-center gap-1.5">
                <span>Escuchando Piano</span>
                <MicLevelMeter variant="pill" active={micStatus === 'listening'} />
              </span>
            ) : (
              'Activar Micrófono'
            )}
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
          heardMidis={livePitch?.activeMidis ?? []}
        />

        {/* Full Piano adapted to Oli's 49 keys (Do2..Do6) with Kassia grey-ice fire seam overlay */}
        <div className="relative overflow-visible">
          <KassiaIceFireCanvas
            minMidi={kbMinMidi}
            maxMidi={kbMaxMidi}
            activeMidis={iceFireActiveMidis}
            burstNotes={sparkleNotes}
            enabled={kassiaIceFire}
            insetXClass="inset-x-1.5"
            className="absolute inset-x-0 bottom-[calc(100%-16px)] h-32 sm:h-36 z-30"
          />

          <PianoKeyboard
            minMidi={kbMinMidi}
            maxMidi={kbMaxMidi}
            targetNotes={[]}
            heardMidi={livePitch?.midi ?? null}
            heardMidis={livePitch?.activeMidis ?? []}
            hitMidis={tapDecayMidis}
            showNoteNames={true}
            showFingerNumbers={false}
            colorizeNotes={settings.colorizeNotes}
            kassiaIceFire={kassiaIceFire}
            onPressedMidisChange={setPressedMidis}
            keyEffectId={keyEffectId}
            sparkleNotes={kassiaIceFire && keyEffectId === 'sparkles' ? undefined : sparkleNotes}
            onKeyPress={(midi) => {
              pianoSynth.unlock();
              pianoSynth.playNote(midi, 0.95, 0.78, true);
              pushNotes([{ midis: [midi], timestampMs: performance.now() }]);
            }}
          />
        </div>
      </main>
    </div>
  );
};
