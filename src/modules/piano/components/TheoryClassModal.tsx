import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  GraduationCap,
  Play,
  Sparkles,
  Volume2,
  X
} from 'lucide-react';
import { pianoSynth } from '../audio/pianoSynth';
import { TheoryAudioDemo, TheoryModule, TheoryVisual } from '../data/theory';
import { isBlackKey, midiToSolfege } from '../music/noteUtils';
import { AccessoryId, CatId, CatMood, TheoryRewardSummary } from '../types/music';
import { CAT_MAP } from '../data/rewardsCatalog';
import { CatMascot } from './CatMascot';

export interface TheoryClassModalProps {
  module: TheoryModule | null;
  studentName: string;
  isCompleted: boolean;
  onClose: () => void;
  onCompleteTheory?: (courseId: string) => TheoryRewardSummary | void;
  /** Optional alias supported in addition to onCompleteTheory */
  onComplete?: (courseId: string) => TheoryRewardSummary | void;
  onStartFirstLesson?: () => void;
  catId?: CatId;
  accessories?: AccessoryId[];
  enableFeedbackSounds?: boolean;
}

const FINGER_LABELS = [
  { num: 1, name: 'Pulgar', rightNote: 'Do', leftNote: 'Sol', color: 'from-rose-500 to-pink-500' },
  { num: 2, name: 'Índice', rightNote: 'Re', leftNote: 'Fa', color: 'from-orange-500 to-amber-500' },
  { num: 3, name: 'Mayor', rightNote: 'Mi', leftNote: 'Mi', color: 'from-emerald-500 to-teal-500' },
  { num: 4, name: 'Anular', rightNote: 'Fa', leftNote: 'Re', color: 'from-sky-500 to-indigo-500' },
  {
    num: 5,
    name: 'Meñique',
    rightNote: 'Sol',
    leftNote: 'Do',
    color: 'from-violet-500 to-purple-600'
  }
];

const OPTION_LETTERS = ['A', 'B', 'C', 'D'];

const CONFETTI_PIECES = Array.from({ length: 22 }, (_, i) => {
  const symbols = ['✨', '⭐', '🐾', '💜', '🎵', '💖', '🌟'];
  return {
    id: i,
    symbol: symbols[i % symbols.length],
    leftPct: 4 + ((i * 19) % 92),
    delayMs: (i % 7) * 110,
    durSec: 2.1 + (i % 4) * 0.35,
    driftPx: (i % 2 === 0 ? 1 : -1) * (12 + (i % 5) * 7),
    sizeClass: i % 3 === 0 ? 'text-xl' : i % 3 === 1 ? 'text-base' : 'text-lg'
  };
});

/**
 * Maps legacy dark-mode Tailwind color hints from theory.ts into high-contrast
 * vivid badge gradients that look crisp on ALL themes (light pastel + dark starry).
 */
function getVividBadgeClasses(colorHint: string): string {
  if (colorHint.includes('rose')) return 'bg-gradient-to-br from-rose-500 to-pink-500 text-white';
  if (colorHint.includes('orange'))
    return 'bg-gradient-to-br from-orange-500 to-amber-500 text-white';
  if (colorHint.includes('amber'))
    return 'bg-gradient-to-br from-amber-500 to-orange-500 text-white';
  if (colorHint.includes('emerald'))
    return 'bg-gradient-to-br from-emerald-500 to-teal-500 text-white';
  if (colorHint.includes('fuchsia') || colorHint.includes('purple'))
    return 'bg-gradient-to-br from-fuchsia-500 to-purple-600 text-white';
  if (colorHint.includes('indigo'))
    return 'bg-gradient-to-br from-indigo-500 to-violet-600 text-white';
  return 'bg-gradient-to-br from-sky-500 to-blue-600 text-white';
}

const MiniTheoryKeyboard: React.FC<{
  startMidi: number;
  endMidi: number;
  highlightMidis: number[];
  labels?: Record<number, string>;
}> = ({ startMidi, endMidi, highlightMidis, labels }) => {
  const [pressedMidi, setPressedMidi] = useState<number | null>(null);
  const whites: number[] = [];
  const blacks: { midi: number; leftIndex: number }[] = [];

  for (let m = startMidi; m <= endMidi; m++) {
    if (!isBlackKey(m)) {
      whites.push(m);
    } else if (whites.length > 0) {
      blacks.push({ midi: m, leftIndex: whites.length - 1 });
    }
  }

  const playKey = (midi: number) => {
    pianoSynth.unlock();
    pianoSynth.playNote(midi, 0.7, 0.7);
    setPressedMidi(midi);
    window.setTimeout(() => setPressedMidi((cur) => (cur === midi ? null : cur)), 240);
  };

  return (
    <div className="mx-auto max-w-lg rounded-2xl overflow-hidden shadow-md border-2 border-[var(--surface-border)] bg-[var(--piano-frame-dark)] p-1.5 pt-2.5">
      {/* Mini decorative felt ribbon */}
      <div
        className="h-1.5 w-full rounded-full mb-1 opacity-90"
        style={{ backgroundColor: 'var(--piano-felt)' }}
      />
      <div className="relative select-none h-32 sm:h-36">
        <div className="flex h-full gap-0.5">
          {whites.map((midi) => {
            const highlighted = highlightMidis.includes(midi);
            const active = pressedMidi === midi;
            const label = labels?.[midi] ?? midiToSolfege(midi, false);
            return (
              <button
                key={midi}
                type="button"
                onClick={() => playKey(midi)}
                className={`flex-1 rounded-b-xl border transition-all flex flex-col items-center justify-end pb-2 text-[10px] sm:text-[11px] font-black shadow-sm ${
                  active
                    ? 'bg-fuchsia-300 border-fuchsia-500 text-purple-950 scale-[0.97]'
                    : highlighted
                      ? 'bg-gradient-to-b from-purple-50 via-purple-100 to-fuchsia-200 border-purple-500 text-purple-950 ring-2 ring-purple-400/60'
                      : 'bg-white hover:bg-purple-50/70 border-purple-200 text-purple-900/75'
                }`}
              >
                <span className="leading-tight px-0.5 text-center">{label}</span>
              </button>
            );
          })}
        </div>

        {/* Black keys overlay */}
        <div className="pointer-events-none absolute inset-x-0 top-0 h-[58%]">
          {blacks.map(({ midi, leftIndex }) => {
            const highlighted = highlightMidis.includes(midi);
            const active = pressedMidi === midi;
            const leftPct = ((leftIndex + 1) / whites.length) * 100;
            const widthPct = (1 / whites.length) * 64;
            return (
              <button
                key={midi}
                type="button"
                onClick={() => playKey(midi)}
                style={{ left: `${leftPct - widthPct / 2}%`, width: `${widthPct}%` }}
                className={`pointer-events-auto absolute top-0 h-full rounded-b-lg border transition-all flex items-end justify-center pb-1.5 text-[9px] sm:text-[10px] font-black ${
                  active
                    ? 'bg-pink-400 border-pink-200 text-purple-950 scale-[0.97]'
                    : highlighted
                      ? 'bg-gradient-to-b from-fuchsia-500 to-purple-700 border-fuchsia-200 text-white shadow-md'
                      : 'bg-gradient-to-b from-[#3d235f] to-[#211038] hover:from-[#4c2c75] border-purple-900 text-purple-200'
                }`}
              >
                {labels?.[midi] ?? ''}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};

const VisualDiagram: React.FC<{ visual: TheoryVisual }> = ({ visual }) => {
  const playAccidental = (midi: number) => {
    pianoSynth.unlock();
    pianoSynth.playNote(midi, 0.8, 0.72);
  };

  if (visual.type === 'keyboard') {
    return (
      <div className="p-4 rounded-3xl bg-[var(--surface-muted)] border-2 border-[var(--surface-border)] space-y-3">
        <MiniTheoryKeyboard
          startMidi={visual.startMidi ?? 60}
          endMidi={visual.endMidi ?? 72}
          highlightMidis={visual.highlightMidis}
          labels={visual.labels}
        />
        <p className="text-xs text-center text-[var(--text-secondary)] font-bold">
          🎹 Tocá cualquier tecla para escucharla · {visual.caption}
        </p>
      </div>
    );
  }

  if (visual.type === 'fingers') {
    if (visual.hand === 'both') {
      const leftItems = [...FINGER_LABELS].reverse();
      return (
        <div className="p-4 rounded-3xl bg-[var(--surface-muted)] border-2 border-[var(--surface-border)] space-y-3">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <div className="p-3 rounded-2xl bg-[var(--surface)] border border-[var(--surface-border)] space-y-2">
              <div className="text-xs font-extrabold text-[var(--text-secondary)] text-center">
                🤚 Mano Izquierda (espejo · 5 → 1)
              </div>
              <div className="grid grid-cols-5 gap-1.5">
                {leftItems.map((f) => (
                  <div
                    key={`lh-${f.num}`}
                    className={`p-2 rounded-xl bg-gradient-to-b ${f.color} text-white text-center shadow-sm border-b-4 border-black/15`}
                  >
                    <div className="font-display text-lg sm:text-xl font-bold leading-none">
                      {f.num}
                    </div>
                    <div className="mt-1.5 px-1 py-0.5 rounded-lg bg-white/25 text-[11px] font-black">
                      {f.leftNote}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="p-3 rounded-2xl bg-[var(--surface)] border border-[var(--surface-border)] space-y-2">
              <div className="text-xs font-extrabold text-[var(--text-secondary)] text-center">
                ✋ Mano Derecha (1 → 5)
              </div>
              <div className="grid grid-cols-5 gap-1.5">
                {FINGER_LABELS.map((f) => (
                  <div
                    key={`rh-${f.num}`}
                    className={`p-2 rounded-xl bg-gradient-to-b ${f.color} text-white text-center shadow-sm border-b-4 border-black/15`}
                  >
                    <div className="font-display text-lg sm:text-xl font-bold leading-none">
                      {f.num}
                    </div>
                    <div className="mt-1.5 px-1 py-0.5 rounded-lg bg-white/25 text-[11px] font-black">
                      {f.rightNote}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
          <p className="text-xs text-center text-[var(--text-secondary)] font-bold">
            {visual.caption}
          </p>
        </div>
      );
    }

    const items = visual.hand === 'left' ? [...FINGER_LABELS].reverse() : FINGER_LABELS;
    return (
      <div className="p-4 rounded-3xl bg-[var(--surface-muted)] border-2 border-[var(--surface-border)] space-y-3">
        <div className="grid grid-cols-5 gap-2">
          {items.map((f) => (
            <div
              key={f.num}
              className={`p-2.5 sm:p-3 rounded-2xl bg-gradient-to-b ${f.color} text-white text-center shadow-md border-b-4 border-black/15`}
            >
              <div className="font-display text-2xl sm:text-3xl font-bold leading-none">
                {f.num}
              </div>
              <div className="text-[11px] font-extrabold opacity-95 mt-1 truncate">{f.name}</div>
              <div className="mt-2 px-1.5 py-0.5 rounded-xl bg-white/25 backdrop-blur-sm text-xs font-black">
                {visual.hand === 'left' ? f.leftNote : f.rightNote}
              </div>
            </div>
          ))}
        </div>
        <p className="text-xs text-center text-[var(--text-secondary)] font-bold">
          {visual.caption}
        </p>
      </div>
    );
  }

  if (visual.type === 'rhythm') {
    const rhythmGridCols =
      visual.items.length === 4 ? 'grid-cols-2 sm:grid-cols-4' : 'grid-cols-1 sm:grid-cols-3';
    return (
      <div className="p-4 rounded-3xl bg-[var(--surface-muted)] border-2 border-[var(--surface-border)] space-y-3">
        <div className={`grid ${rhythmGridCols} gap-3`}>
          {visual.items.map((item) => (
            <div
              key={item.name}
              className="p-3.5 rounded-2xl bg-[var(--surface)] border-2 border-[var(--surface-border)] text-center flex flex-col items-center justify-center gap-1.5 shadow-sm"
            >
              <div
                className={`w-14 h-14 rounded-2xl flex items-center justify-center text-3xl font-black shadow-md ${getVividBadgeClasses(item.color)}`}
              >
                {item.symbol}
              </div>
              <div className="font-display font-bold text-[var(--text-primary)] text-base mt-0.5">
                {item.name}
              </div>
              <div className="text-xs font-extrabold text-[var(--accent-primary)]">
                {item.beats}
              </div>
              <div className="text-xs font-extrabold text-[var(--pill-text)] bg-[var(--pill-bg)] border border-[var(--pill-border)] px-3 py-0.5 rounded-full">
                “{item.clap}”
              </div>
            </div>
          ))}
        </div>
        <p className="text-xs text-center text-[var(--text-secondary)] font-bold">
          {visual.caption}
        </p>
      </div>
    );
  }

  if (visual.type === 'staff') {
    return (
      <div className="p-4 rounded-3xl bg-[var(--surface-muted)] border-2 border-[var(--surface-border)] space-y-3">
        {/* Crisp Musical Notebook Sheet Paper */}
        {visual.clef === 'grand' ? (
          <div className="flex items-stretch gap-2.5 px-4 py-3 rounded-2xl bg-[var(--sheet-bg)] border-2 border-[var(--sheet-border)] shadow-sm">
            <div
              className="flex items-center text-4xl sm:text-5xl text-purple-700/80 font-serif select-none leading-none pr-1 border-r-2 border-purple-900/45"
              aria-hidden="true"
            >
              &#123;
            </div>
            <div className="flex-1 space-y-3">
              <div className="flex items-center gap-3">
                <div className="w-7 text-center text-3xl text-purple-700 font-serif select-none leading-none">
                  𝄞
                </div>
                <div className="flex-1 space-y-1.5">
                  {[0, 1, 2, 3, 4].map((line) => (
                    <div key={`t-${line}`} className="h-[2px] w-full bg-purple-900/45 rounded-full" />
                  ))}
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-7 text-center text-3xl text-indigo-700 font-serif select-none leading-none">
                  𝄢
                </div>
                <div className="flex-1 space-y-1.5">
                  {[0, 1, 2, 3, 4].map((line) => (
                    <div key={`b-${line}`} className="h-[2px] w-full bg-purple-900/45 rounded-full" />
                  ))}
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="flex items-center gap-3.5 px-4 py-3 rounded-2xl bg-[var(--sheet-bg)] border-2 border-[var(--sheet-border)] shadow-sm">
            <div className="text-3xl sm:text-4xl text-purple-700 font-serif select-none leading-none">
              {visual.clef === 'bass' ? '𝄢' : '𝄞'}
            </div>
            <div className="flex-1 space-y-2">
              {[0, 1, 2, 3, 4].map((line) => (
                <div key={line} className="h-[2px] w-full bg-purple-900/45 rounded-full" />
              ))}
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          {visual.highlights.map((h) => (
            <div
              key={h.note}
              className="px-3 py-2.5 rounded-2xl bg-[var(--surface)] border-2 border-[var(--surface-border)] flex items-center justify-between gap-2.5 shadow-sm"
            >
              <span
                className={`px-2.5 py-1 rounded-xl text-xs font-black shrink-0 shadow-sm ${getVividBadgeClasses(h.color)}`}
              >
                {h.note}
              </span>
              <span className="text-xs font-bold text-[var(--text-primary)] text-right leading-snug">
                {h.position}
              </span>
            </div>
          ))}
        </div>
        <p className="text-xs text-center text-[var(--text-secondary)] font-bold">
          {visual.caption}
        </p>
      </div>
    );
  }

  // accidentals
  const accGridCols =
    visual.examples.length === 3
      ? 'grid-cols-1 sm:grid-cols-3'
      : visual.examples.length === 2
        ? 'grid-cols-1 sm:grid-cols-2'
        : 'grid-cols-2 sm:grid-cols-4';
  return (
    <div className="p-4 rounded-3xl bg-[var(--surface-muted)] border-2 border-[var(--surface-border)] space-y-3">
      <div className={`grid ${accGridCols} gap-2.5`}>
        {visual.examples.map((ex) => (
          <button
            key={ex.symbol}
            type="button"
            onClick={() => playAccidental(ex.midi)}
            className="btn-tactile p-3.5 rounded-2xl bg-[var(--surface)] hover:bg-[var(--accent-primary-soft)]/60 border-2 border-[var(--surface-border)] hover:border-[var(--accent-primary)] text-left transition-all"
          >
            <div className="flex items-center justify-between gap-1.5">
              <span className="min-w-[2.5rem] h-9 px-2 rounded-xl bg-gradient-to-br from-fuchsia-500 to-purple-600 text-white text-sm sm:text-base font-black whitespace-nowrap flex items-center justify-center shadow-sm">
                {ex.symbol}
              </span>
              <Volume2 className="w-4 h-4 text-[var(--accent-primary)] shrink-0" />
            </div>
            <div className="font-display font-bold text-sm text-[var(--text-primary)] mt-2">
              {ex.name}
            </div>
            <div className="text-[11px] font-extrabold text-[var(--accent-primary)] mt-0.5">
              {ex.rule}
            </div>
            <div className="text-[11px] font-semibold text-[var(--text-secondary)] mt-1 leading-snug">
              {ex.example}
            </div>
          </button>
        ))}
      </div>
      <p className="text-xs text-center text-[var(--text-secondary)] font-bold">
        🔊 Tocá cada tarjeta para escuchar esa nota clave · {visual.caption}
      </p>
    </div>
  );
};

export const TheoryClassModal: React.FC<TheoryClassModalProps> = ({
  module,
  studentName,
  isCompleted,
  onClose,
  onCompleteTheory,
  onComplete,
  onStartFirstLesson,
  catId = 'lulu',
  accessories = [],
  enableFeedbackSounds = true
}) => {
  const [stepIndex, setStepIndex] = useState(0); // 0..slides.length-1 = slides, slides.length = quiz
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [playingLabel, setPlayingLabel] = useState<string | null>(null);
  const [lastQuizFeedback, setLastQuizFeedback] = useState<'idle' | 'correct' | 'wrong'>('idle');
  const [justCompletedQuiz, setJustCompletedQuiz] = useState(false);
  const [rewardSummary, setRewardSummary] = useState<TheoryRewardSummary | null>(null);
  const awardedRef = useRef(false);
  const timersRef = useRef<number[]>([]);

  const clearAudioTimers = () => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
    setPlayingLabel(null);
  };

  useEffect(() => {
    setStepIndex(0);
    setAnswers({});
    setLastQuizFeedback('idle');
    setJustCompletedQuiz(false);
    setRewardSummary(null);
    awardedRef.current = false;
    clearAudioTimers();
    return () => clearAudioTimers();
  }, [module?.courseId]);

  if (!module) return null;

  const completeCallback = onCompleteTheory ?? onComplete;
  const safeStudentName = studentName.trim() || 'Oli';
  const catName = CAT_MAP[catId]?.name ?? 'Lulú';

  const totalSteps = module.slides.length + 1; // slides + quiz
  const isQuizStep = stepIndex >= module.slides.length;
  const currentSlide = !isQuizStep ? module.slides[stepIndex] : null;
  const allQuizCorrect = module.quiz.every((q) => answers[q.id] === q.correctIndex);

  const quizCatMood: CatMood =
    allQuizCorrect || justCompletedQuiz
      ? 'celebrating'
      : lastQuizFeedback === 'correct'
        ? 'happy'
        : lastQuizFeedback === 'wrong'
          ? 'encouraging'
          : 'teacher';

  const playDemo = (demo: TheoryAudioDemo) => {
    clearAudioTimers();
    pianoSynth.unlock();
    setPlayingLabel(demo.label);
    let maxEnd = 450;
    demo.steps.forEach((st) => {
      const dur = st.durationSec ?? 0.6;
      const vel = st.velocity ?? (st.midis.length > 1 ? 0.65 : 0.72);
      maxEnd = Math.max(maxEnd, st.delayMs + dur * 1000);
      const id = window.setTimeout(() => {
        if (st.midis.length > 1) {
          pianoSynth.playChord(st.midis, dur, vel);
        } else if (st.midis.length === 1) {
          pianoSynth.playNote(st.midis[0], dur, vel);
        }
      }, st.delayMs);
      timersRef.current.push(id);
    });
    const endId = window.setTimeout(() => setPlayingLabel(null), maxEnd + 100);
    timersRef.current.push(endId);
  };

  const triggerTheoryCompletion = () => {
    if (awardedRef.current) return;
    awardedRef.current = true;
    const maybeSummary = completeCallback?.(module.courseId);
    if (maybeSummary && typeof maybeSummary === 'object') {
      setRewardSummary(maybeSummary);
    }
  };

  const handleSelectAnswer = (questionId: string, optionIdx: number, correctIndex: number) => {
    pianoSynth.unlock();
    const isRight = optionIdx === correctIndex;
    const nextAnswers = { ...answers, [questionId]: optionIdx };
    setAnswers(nextAnswers);
    setLastQuizFeedback(isRight ? 'correct' : 'wrong');

    const nowAllCorrect = module.quiz.every((q) => nextAnswers[q.id] === q.correctIndex);

    if (nowAllCorrect && !awardedRef.current) {
      triggerTheoryCompletion();
      setJustCompletedQuiz(true);
      pianoSynth.playCelebrationFanfare(3, enableFeedbackSounds);
      const chimeId = window.setTimeout(() => {
        pianoSynth.playCoinChime(enableFeedbackSounds);
      }, 720);
      timersRef.current.push(chimeId);
      return;
    }

    if (enableFeedbackSounds) {
      if (isRight) {
        pianoSynth.playNote(72, 0.3, 0.55);
        const id = window.setTimeout(() => pianoSynth.playNote(76, 0.45, 0.6), 110);
        timersRef.current.push(id);
      } else {
        pianoSynth.playNote(55, 0.25, 0.4);
      }
    }
  };

  const unlockedMilestoneCat = rewardSummary?.milestoneCatUnlocked
    ? CAT_MAP[rewardSummary.milestoneCatUnlocked]
    : null;

  return (
    <div
      className="fixed inset-0 z-50 bg-[#0c061c]/75 backdrop-blur-md flex items-center justify-center p-2.5 sm:p-5 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="theory-modal-title"
    >
      {/* Subtle CSS confetti & sparkle rain on quiz completion */}
      {justCompletedQuiz && (
        <div
          className="pointer-events-none fixed inset-0 z-[60] overflow-hidden"
          aria-hidden="true"
        >
          {CONFETTI_PIECES.map((piece) => (
            <span
              key={piece.id}
              className={`confetti-piece absolute -top-6 select-none ${piece.sizeClass}`}
              style={
                {
                  left: `${piece.leftPct}%`,
                  animationDelay: `${piece.delayMs}ms`,
                  '--fall-dur': `${piece.durSec}s`,
                  '--drift-x': `${piece.driftPx}px`
                } as React.CSSProperties
              }
            >
              {piece.symbol}
            </span>
          ))}
        </div>
      )}

      <div className="relative w-full max-w-3xl surface-card bg-michi-pattern border-2 border-[var(--surface-border)] rounded-[2rem] overflow-hidden flex flex-col max-h-[93vh] animate-pop-bounce">
        {/* Illustrated Music Notebook Header */}
        <div
          className="relative px-5 sm:px-6 pt-5 pb-4 border-b border-[var(--surface-border)]"
          style={{
            background:
              'linear-gradient(135deg, var(--piano-frame-dark) 0%, var(--accent-solid) 58%, var(--accent-secondary) 100%)'
          }}
        >
          {/* Decorative notebook binder dots */}
          <div
            className="pointer-events-none absolute top-1.5 inset-x-8 flex justify-between opacity-35"
            aria-hidden="true"
          >
            {Array.from({ length: 10 }).map((_, i) => (
              <span key={i} className="w-2.5 h-2.5 rounded-full bg-white shadow-inner" />
            ))}
          </div>

          <div className="flex items-center justify-between gap-3 pt-1">
            <div className="flex items-center gap-3 min-w-0">
              <div className="w-12 h-12 rounded-2xl bg-white/25 backdrop-blur-sm border border-white/35 flex items-center justify-center text-2xl shrink-0 shadow-sm">
                {module.emoji}
              </div>
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2 text-[11px] font-extrabold text-white/90">
                  <span className="inline-flex items-center gap-1 uppercase tracking-wider">
                    <GraduationCap className="w-3.5 h-3.5" />
                    Cuaderno de Música · Teoría
                  </span>
                  {(isCompleted || justCompletedQuiz) && (
                    <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-400/30 border border-white/35 text-white">
                      <CheckCircle2 className="w-3 h-3" /> Completada
                    </span>
                  )}
                </div>
                <h2
                  id="theory-modal-title"
                  className="font-display text-lg sm:text-2xl font-bold text-white truncate drop-shadow-sm"
                >
                  {module.title}
                </h2>
              </div>
            </div>

            <button
              type="button"
              onClick={() => {
                clearAudioTimers();
                onClose();
              }}
              className="w-10 h-10 rounded-full bg-white/20 hover:bg-white/30 border border-white/30 text-white flex items-center justify-center shrink-0 transition-colors"
              aria-label="Cerrar clase"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Pastel Paw / Pill Progress Bar */}
        <div className="px-5 sm:px-6 py-3 flex items-center gap-2 bg-[var(--surface-muted)] border-b border-[var(--surface-border)]">
          <div className="flex-1 flex items-center gap-1.5 sm:gap-2">
            {Array.from({ length: totalSteps }).map((_, idx) => {
              const active = idx === stepIndex;
              const past = idx < stepIndex;
              const isQuizDot = idx === module.slides.length;
              return (
                <button
                  key={idx}
                  type="button"
                  onClick={() => {
                    clearAudioTimers();
                    setStepIndex(idx);
                  }}
                  title={isQuizDot ? 'Mini-desafío' : `Página ${idx + 1}`}
                  aria-label={isQuizDot ? 'Ir al mini-desafío' : `Ir a la página ${idx + 1}`}
                  className={`h-6 rounded-full border transition-all flex items-center justify-center text-[11px] font-black ${
                    active
                      ? isQuizDot
                        ? 'flex-[1.5] bg-amber-400 border-amber-500 text-amber-950 shadow-sm'
                        : 'flex-[1.5] bg-[var(--accent-solid)] border-[var(--accent-primary)] text-white shadow-sm'
                      : past
                        ? 'flex-1 bg-[var(--accent-primary-soft)] border-[var(--pill-border)] text-[var(--pill-text)] hover:brightness-110'
                        : 'flex-1 bg-[var(--surface)] border-[var(--surface-border)] text-[var(--text-muted)] hover:border-[var(--accent-primary)]/50'
                  }`}
                >
                  <span aria-hidden="true">
                    {isQuizDot ? '⭐' : past ? '🐾' : active ? '🎵' : idx + 1}
                  </span>
                </button>
              );
            })}
          </div>
          <span className="text-xs font-extrabold text-[var(--text-secondary)] bg-[var(--surface)] border border-[var(--surface-border)] px-3 py-1 rounded-full shrink-0">
            {isQuizStep ? 'Desafío final' : `Página ${stepIndex + 1}/${module.slides.length}`}
          </span>
        </div>

        {/* Notebook Page Body */}
        <div className="flex-1 overflow-y-auto px-5 sm:px-6 py-5 space-y-5">
          {currentSlide ? (
            <>
              {/* Cat Teacher Speech Bubble */}
              <div className="p-4 sm:p-5 rounded-3xl bg-[var(--accent-primary-soft)]/70 border-2 border-[var(--pill-border)] flex flex-col sm:flex-row items-center sm:items-start gap-3.5 shadow-sm">
                <div className="shrink-0">
                  <CatMascot
                    catId={catId}
                    accessories={accessories}
                    mood="teacher"
                    size="md"
                    label={`Profe ${catName} explicando`}
                  />
                </div>
                <div className="flex-1 bg-[var(--surface)] border border-[var(--surface-border)] rounded-2xl p-3.5 sm:p-4 shadow-sm">
                  <div className="inline-flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-wider text-[var(--accent-primary)]">
                    <span>🐾</span>
                    <span>Profe {catName} te explica</span>
                  </div>
                  <p className="text-sm sm:text-base text-[var(--text-primary)] font-bold mt-1 leading-relaxed">
                    {currentSlide.teacherMessage}
                  </p>
                </div>
              </div>

              {/* Slide Heading & Numbered Notebook Bullets */}
              <div className="p-4 sm:p-5 rounded-3xl bg-[var(--surface)] border-2 border-[var(--surface-border)] shadow-sm space-y-3">
                <h3 className="font-display text-xl sm:text-2xl font-bold text-[var(--text-primary)] leading-snug">
                  {currentSlide.heading}
                </h3>
                <ul className="space-y-2.5">
                  {currentSlide.bullets.map((b, i) => (
                    <li
                      key={i}
                      className="flex items-start gap-3 text-sm sm:text-base text-[var(--text-primary)] font-semibold leading-snug"
                    >
                      <span
                        className="w-6 h-6 rounded-full text-white flex items-center justify-center text-xs font-black shrink-0 mt-0.5 shadow-sm"
                        style={{
                          background:
                            'linear-gradient(135deg, var(--accent-solid) 0%, var(--accent-secondary) 100%)'
                        }}
                      >
                        {i + 1}
                      </span>
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Interactive Visual */}
              {currentSlide.visual && <VisualDiagram visual={currentSlide.visual} />}

              {/* Audio Demos */}
              {currentSlide.audioDemos && currentSlide.audioDemos.length > 0 && (
                <div className="flex flex-wrap gap-2.5">
                  {currentSlide.audioDemos.map((demo) => {
                    const isPlaying = playingLabel === demo.label;
                    return (
                      <button
                        key={demo.label}
                        type="button"
                        onClick={() => playDemo(demo)}
                        className={`btn-tactile px-4 py-2.5 rounded-2xl font-extrabold text-sm flex items-center gap-2 border-2 transition-all ${
                          isPlaying
                            ? 'bg-[var(--accent-solid)] text-white border-[var(--accent-primary)] shadow-tactile-lila'
                            : 'bg-[var(--surface)] hover:bg-[var(--accent-primary-soft)] text-[var(--text-primary)] border-[var(--pill-border)]'
                        }`}
                      >
                        <Volume2
                          className={`w-4 h-4 ${isPlaying ? 'animate-pulse text-white' : 'text-[var(--accent-primary)]'}`}
                        />
                        <span>
                          {demo.emoji ? `${demo.emoji} ` : ''}
                          {demo.label}
                        </span>
                      </button>
                    );
                  })}
                </div>
              )}
            </>
          ) : (
            /* MINI QUIZ */
            <div className="space-y-4">
              {/* Cat Companion Quiz Header */}
              <div className="p-4 sm:p-5 rounded-3xl bg-[var(--accent-secondary-soft)]/70 border-2 border-[var(--surface-border)] flex items-center gap-3.5">
                <div className="shrink-0">
                  <CatMascot
                    catId={catId}
                    accessories={accessories}
                    mood={quizCatMood}
                    size="md"
                    label={`${catName} acompañando el desafío`}
                  />
                </div>
                <div>
                  <h3 className="font-display text-lg sm:text-xl font-bold text-[var(--text-primary)]">
                    ¡A ver si quedó claro, {safeStudentName}!
                  </h3>
                  <p className="text-xs sm:text-sm text-[var(--text-secondary)] font-semibold mt-0.5">
                    {allQuizCorrect
                      ? `¡Respondiste todo genial! ${catName} está saltando de alegría 💜`
                      : `Respondé estas ${module.quiz.length} preguntitas rápidas con ${catName} para ganar tus Pescaditos 🐟.`}
                  </p>
                </div>
              </div>

              {module.quiz.map((q, qIdx) => {
                const chosen = answers[q.id];
                const isCorrect = chosen === q.correctIndex;
                return (
                  <div
                    key={q.id}
                    className="p-4 sm:p-5 rounded-3xl bg-[var(--surface)] border-2 border-[var(--surface-border)] space-y-3 shadow-sm"
                  >
                    <div className="font-display font-bold text-[var(--text-primary)] text-base sm:text-lg leading-snug">
                      {qIdx + 1}. {q.prompt}
                    </div>
                    <div className="grid grid-cols-1 gap-2.5">
                      {q.options.map((opt, optIdx) => {
                        const selected = chosen === optIdx;
                        const rightOption = optIdx === q.correctIndex;
                        let style =
                          'bg-[var(--surface-muted)] hover:bg-[var(--accent-primary-soft)]/60 border-[var(--surface-border)] text-[var(--text-primary)]';
                        let letterStyle =
                          'bg-[var(--surface)] border border-[var(--surface-border)] text-[var(--text-secondary)]';
                        if (selected && rightOption) {
                          style =
                            'bg-emerald-500/15 border-emerald-500 text-[var(--text-primary)] shadow-md';
                          letterStyle = 'bg-emerald-500 text-white border-emerald-500';
                        } else if (selected && !rightOption) {
                          style = 'bg-rose-500/15 border-rose-400 text-[var(--text-primary)]';
                          letterStyle = 'bg-rose-500 text-white border-rose-500';
                        }
                        return (
                          <button
                            key={optIdx}
                            type="button"
                            onClick={() => handleSelectAnswer(q.id, optIdx, q.correctIndex)}
                            className={`btn-tactile w-full min-h-[52px] px-4 py-3 rounded-2xl border-2 text-left text-sm sm:text-base font-extrabold transition-all flex items-center gap-3 ${style}`}
                          >
                            <span
                              className={`w-7 h-7 rounded-xl flex items-center justify-center text-xs font-black shrink-0 ${letterStyle}`}
                            >
                              {OPTION_LETTERS[optIdx] ?? optIdx + 1}
                            </span>
                            <span className="leading-snug">{opt}</span>
                          </button>
                        );
                      })}
                    </div>
                    {chosen !== undefined && (
                      <div
                        className={`text-xs sm:text-sm font-extrabold px-4 py-2.5 rounded-2xl border ${
                          isCorrect
                            ? 'bg-emerald-500/15 border-emerald-400/60 text-[var(--text-primary)]'
                            : 'bg-amber-400/20 border-amber-400/60 text-[var(--text-primary)]'
                        }`}
                      >
                        {isCorrect
                          ? `🌟 ¡Sí, ${safeStudentName}! ${q.explanation}`
                          : `🐾 ¡Casi! Tranquila, probá con otra opción que ya casi la tenés.`}
                      </div>
                    )}
                  </div>
                );
              })}

              {/* Festive Completion Card */}
              {(allQuizCorrect || isCompleted) && (
                <div
                  className="p-5 sm:p-6 rounded-3xl bg-[var(--surface)] border-2 border-[var(--accent-primary)]/50 shadow-tactile-lila space-y-4 animate-pop-bounce"
                  style={{
                    backgroundImage:
                      'linear-gradient(135deg, var(--accent-primary-soft) 0%, var(--accent-secondary-soft) 100%)'
                  }}
                >
                  <div className="flex flex-col sm:flex-row items-center gap-4 text-center sm:text-left">
                    <div className="shrink-0">
                      <CatMascot
                        catId={catId}
                        accessories={accessories}
                        mood="celebrating"
                        size="lg"
                        label={`${catName} celebrando la clase completada`}
                      />
                    </div>
                    <div className="flex-1 space-y-2">
                      <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[var(--surface)] border border-[var(--pill-border)] text-[var(--accent-primary)] text-xs font-extrabold">
                        <Sparkles className="w-3.5 h-3.5" />
                        <span>¡Clase de Teoría completada! 🎉</span>
                      </div>
                      <h4 className="font-display text-xl sm:text-2xl font-bold text-[var(--text-primary)] leading-tight">
                        ¡Genia total, {safeStudentName}!
                      </h4>
                      <p className="text-xs sm:text-sm font-semibold text-[var(--text-secondary)]">
                        Ya dominás estos secretos musicales y podés pasar a tocar las canciones de
                        este nivel.
                      </p>

                      {/* Rewards earned from TheoryRewardSummary (if returned) */}
                      {rewardSummary && (
                        <div className="pt-1 flex flex-wrap items-center justify-center sm:justify-start gap-2">
                          {rewardSummary.coinsEarned > 0 && (
                            <span className="animate-star-pop inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-amber-400 text-amber-950 font-black text-sm shadow-sm">
                              +{rewardSummary.coinsEarned} 🐟 Pescaditos
                            </span>
                          )}
                          {rewardSummary.dailyGoalJustCompleted && (
                            <span className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-emerald-500 text-white font-extrabold text-xs shadow-sm">
                              🎯 ¡Misión Diaria cumplida!
                            </span>
                          )}
                          {rewardSummary.coinBreakdown.length > 1 &&
                            rewardSummary.coinBreakdown.map((item, idx) => (
                              <span
                                key={idx}
                                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[var(--surface)] border border-[var(--surface-border)] text-[var(--text-secondary)] font-bold text-[11px]"
                              >
                                {item.label}: +{item.amount} 🐟
                              </span>
                            ))}
                        </div>
                      )}

                      {rewardSummary && rewardSummary.newlyUnlockedBadges.length > 0 && (
                        <div className="pt-1 flex flex-wrap items-center justify-center sm:justify-start gap-2">
                          {rewardSummary.newlyUnlockedBadges.map((badge) => (
                            <span
                              key={badge.id}
                              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-2xl bg-[var(--surface)] border-2 border-amber-400/70 text-[var(--text-primary)] text-xs font-extrabold shadow-sm"
                            >
                              <span>{badge.emoji}</span>
                              <span>¡Nueva medalla: {badge.title}!</span>
                            </span>
                          ))}
                        </div>
                      )}

                      {unlockedMilestoneCat && (
                        <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-2xl bg-gradient-to-r from-fuchsia-500 to-purple-600 text-white text-xs font-extrabold shadow-md">
                          <span>👑</span>
                          <span>
                            ¡Desbloqueaste a {unlockedMilestoneCat.name} en el Refugio!
                          </span>
                        </div>
                      )}
                    </div>
                  </div>

                  {onStartFirstLesson && (
                    <div className="flex justify-center sm:justify-end pt-1">
                      <button
                        type="button"
                        onClick={() => {
                          triggerTheoryCompletion();
                          clearAudioTimers();
                          onClose();
                          onStartFirstLesson();
                        }}
                        className="btn-tactile px-6 py-3 rounded-2xl bg-emerald-500 hover:bg-emerald-400 border-emerald-700 text-white font-display font-bold text-base flex items-center gap-2 shadow-lg"
                      >
                        <Play className="w-4 h-4 fill-white" />
                        Ir a practicar en el piano
                      </button>
                    </div>
                  )}
                </div>
              )}
            </div>
          )}
        </div>

        {/* Footer Controls */}
        <div className="px-5 sm:px-6 py-4 bg-[var(--surface-muted)] border-t border-[var(--surface-border)] flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => {
              clearAudioTimers();
              setStepIndex((i) => Math.max(0, i - 1));
            }}
            disabled={stepIndex === 0}
            className="btn-tactile px-4 py-2.5 rounded-2xl bg-[var(--surface)] hover:bg-[var(--accent-primary-soft)] disabled:opacity-40 border border-[var(--surface-border)] text-[var(--text-primary)] font-extrabold text-sm flex items-center gap-1.5"
          >
            <ArrowLeft className="w-4 h-4" />
            Anterior
          </button>

          {!isQuizStep ? (
            <button
              type="button"
              onClick={() => {
                clearAudioTimers();
                setStepIndex((i) => Math.min(totalSteps - 1, i + 1));
              }}
              className="btn-tactile px-6 py-2.5 rounded-2xl text-white font-display font-bold text-sm sm:text-base flex items-center gap-2 shadow-tactile-lila border-[var(--piano-frame-dark)]"
              style={{
                background:
                  'linear-gradient(135deg, var(--accent-solid) 0%, var(--accent-secondary) 100%)'
              }}
            >
              {stepIndex === module.slides.length - 1 ? 'Ir al Mini-Desafío ⭐' : 'Siguiente'}
              <ArrowRight className="w-4 h-4" />
            </button>
          ) : (
            <button
              type="button"
              onClick={() => {
                triggerTheoryCompletion();
                clearAudioTimers();
                onClose();
              }}
              className="btn-tactile px-6 py-2.5 rounded-2xl bg-emerald-500 hover:bg-emerald-400 border-emerald-700 text-white font-display font-bold text-sm sm:text-base flex items-center gap-2 shadow-lg"
            >
              <BookOpen className="w-4 h-4" />
              Finalizar Clase
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
