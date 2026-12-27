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

interface TheoryClassModalProps {
  module: TheoryModule | null;
  studentName: string;
  isCompleted: boolean;
  onClose: () => void;
  onCompleteTheory: (courseId: string) => void;
  onStartFirstLesson?: () => void;
}

const FINGER_LABELS = [
  { num: 1, name: 'Pulgar', rightNote: 'Do', leftNote: 'Sol', color: 'from-rose-500 to-pink-600' },
  { num: 2, name: 'Índice', rightNote: 'Re', leftNote: 'Fa', color: 'from-orange-500 to-amber-500' },
  { num: 3, name: 'Mayor', rightNote: 'Mi', leftNote: 'Mi', color: 'from-emerald-500 to-teal-500' },
  { num: 4, name: 'Anular', rightNote: 'Fa', leftNote: 'Re', color: 'from-sky-500 to-blue-600' },
  { num: 5, name: 'Meñique', rightNote: 'Sol', leftNote: 'Do', color: 'from-violet-500 to-purple-600' }
];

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
    <div className="relative select-none mx-auto max-w-lg h-32 sm:h-36">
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
              className={`flex-1 rounded-b-xl border transition-all flex flex-col items-center justify-end pb-2 text-[11px] font-black shadow-sm ${
                active
                  ? 'bg-sky-300 border-sky-400 text-slate-950 scale-[0.98]'
                  : highlighted
                    ? 'bg-gradient-to-b from-sky-50 to-sky-200 border-sky-400 text-sky-950 ring-2 ring-sky-400/50'
                    : 'bg-slate-100 hover:bg-white border-slate-300 text-slate-500'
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
              className={`pointer-events-auto absolute top-0 h-full rounded-b-lg border transition-all flex items-end justify-center pb-1.5 text-[10px] font-black ${
                active
                  ? 'bg-fuchsia-400 border-fuchsia-300 text-slate-950'
                  : highlighted
                    ? 'bg-gradient-to-b from-fuchsia-600 to-purple-800 border-fuchsia-300 text-white shadow-md'
                    : 'bg-slate-900 hover:bg-slate-800 border-slate-700 text-slate-400'
              }`}
            >
              {labels?.[midi] ?? ''}
            </button>
          );
        })}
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
      <div className="p-4 rounded-2xl bg-slate-950/70 border border-slate-800 space-y-2.5">
        <MiniTheoryKeyboard
          startMidi={visual.startMidi ?? 60}
          endMidi={visual.endMidi ?? 72}
          highlightMidis={visual.highlightMidis}
          labels={visual.labels}
        />
        <p className="text-xs text-center text-slate-400 font-semibold">
          🎹 Tocá cualquier tecla para escucharla · {visual.caption}
        </p>
      </div>
    );
  }

  if (visual.type === 'fingers') {
    const items = visual.hand === 'left' ? [...FINGER_LABELS].reverse() : FINGER_LABELS;
    return (
      <div className="p-4 rounded-2xl bg-slate-950/70 border border-slate-800 space-y-3">
        <div className="grid grid-cols-5 gap-2">
          {items.map((f) => (
            <div
              key={f.num}
              className={`p-2.5 rounded-2xl bg-gradient-to-b ${f.color} text-white text-center shadow-md`}
            >
              <div className="text-2xl font-black leading-none">{f.num}</div>
              <div className="text-[11px] font-bold opacity-90 mt-1">{f.name}</div>
              <div className="mt-1.5 px-1.5 py-0.5 rounded-lg bg-slate-950/30 text-xs font-black">
                {visual.hand === 'left' ? f.leftNote : f.rightNote}
              </div>
            </div>
          ))}
        </div>
        <p className="text-xs text-center text-slate-400 font-semibold">{visual.caption}</p>
      </div>
    );
  }

  if (visual.type === 'rhythm') {
    return (
      <div className="p-4 rounded-2xl bg-slate-950/70 border border-slate-800 space-y-3">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
          {visual.items.map((item) => (
            <div
              key={item.name}
              className="p-3 rounded-2xl bg-slate-900 border border-slate-800 text-center flex flex-col items-center justify-center gap-1"
            >
              <div className={`text-4xl font-black leading-none ${item.color}`}>{item.symbol}</div>
              <div className="font-black text-white text-sm mt-1">{item.name}</div>
              <div className="text-xs font-extrabold text-sky-300">{item.beats}</div>
              <div className="text-[11px] font-bold text-slate-400 bg-slate-950 px-2.5 py-0.5 rounded-full">
                “{item.clap}”
              </div>
            </div>
          ))}
        </div>
        <p className="text-xs text-center text-slate-400 font-semibold">{visual.caption}</p>
      </div>
    );
  }

  if (visual.type === 'staff') {
    return (
      <div className="p-4 rounded-2xl bg-slate-950/70 border border-slate-800 space-y-3">
        <div className="flex items-center gap-3 px-3 py-2 rounded-xl bg-slate-900/90 border border-slate-800">
          <div className="text-3xl sm:text-4xl text-sky-300 font-serif select-none">
            {visual.clef === 'bass' ? '𝄢' : visual.clef === 'grand' ? '𝄞 + 𝄢' : '𝄞'}
          </div>
          <div className="flex-1 space-y-1.5">
            {[0, 1, 2, 3, 4].map((line) => (
              <div key={line} className="h-[1.5px] w-full bg-slate-600/80 rounded-full" />
            ))}
          </div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
          {visual.highlights.map((h) => (
            <div
              key={h.note}
              className={`px-3 py-2 rounded-xl border text-xs font-bold flex items-center justify-between gap-2 ${h.color}`}
            >
              <span className="font-black">{h.note}</span>
              <span className="opacity-90 text-right">{h.position}</span>
            </div>
          ))}
        </div>
        <p className="text-xs text-center text-slate-400 font-semibold">{visual.caption}</p>
      </div>
    );
  }

  // accidentals
  return (
    <div className="p-4 rounded-2xl bg-slate-950/70 border border-slate-800 space-y-3">
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
        {visual.examples.map((ex) => (
          <button
            key={ex.symbol}
            type="button"
            onClick={() => playAccidental(ex.midi)}
            className="p-3 rounded-2xl bg-slate-900 hover:bg-slate-800 border border-fuchsia-400/30 hover:border-fuchsia-400 text-left transition-all active:scale-95"
          >
            <div className="flex items-center justify-between">
              <span className="text-xl font-black text-fuchsia-300">{ex.symbol}</span>
              <Volume2 className="w-4 h-4 text-slate-400" />
            </div>
            <div className="text-xs font-black text-white mt-1">{ex.name}</div>
            <div className="text-[11px] font-bold text-sky-300 mt-0.5">{ex.rule}</div>
            <div className="text-[10px] text-slate-400 mt-1 line-clamp-2">{ex.example}</div>
          </button>
        ))}
      </div>
      <p className="text-xs text-center text-slate-400 font-semibold">
        🔊 Tocá cada tarjeta para escuchar esa tecla negra · {visual.caption}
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
  onStartFirstLesson
}) => {
  const [stepIndex, setStepIndex] = useState(0); // 0..slides.length-1 = slides, slides.length = quiz
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [playingLabel, setPlayingLabel] = useState<string | null>(null);
  const timersRef = useRef<number[]>([]);

  const clearAudioTimers = () => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
    setPlayingLabel(null);
  };

  useEffect(() => {
    setStepIndex(0);
    setAnswers({});
    clearAudioTimers();
    return () => clearAudioTimers();
  }, [module?.courseId]);

  if (!module) return null;

  const totalSteps = module.slides.length + 1; // slides + quiz
  const isQuizStep = stepIndex >= module.slides.length;
  const currentSlide = !isQuizStep ? module.slides[stepIndex] : null;

  const allQuizCorrect = module.quiz.every((q) => answers[q.id] === q.correctIndex);

  const playDemo = (demo: TheoryAudioDemo) => {
    clearAudioTimers();
    pianoSynth.unlock();
    setPlayingLabel(demo.label);
    let maxEnd = 450;
    demo.steps.forEach((st) => {
      const dur = st.durationSec ?? 0.6;
      maxEnd = Math.max(maxEnd, st.delayMs + dur * 1000);
      const id = window.setTimeout(() => {
        if (st.midis.length > 1) {
          pianoSynth.playChord(st.midis, dur, 0.65);
        } else if (st.midis.length === 1) {
          pianoSynth.playNote(st.midis[0], dur, 0.72);
        }
      }, st.delayMs);
      timersRef.current.push(id);
    });
    const endId = window.setTimeout(() => setPlayingLabel(null), maxEnd + 100);
    timersRef.current.push(endId);
  };

  const handleSelectAnswer = (questionId: string, optionIdx: number, correctIndex: number) => {
    pianoSynth.unlock();
    if (optionIdx === correctIndex) {
      pianoSynth.playNote(72, 0.3, 0.55);
      window.setTimeout(() => pianoSynth.playNote(76, 0.45, 0.6), 110);
    } else {
      pianoSynth.playNote(55, 0.25, 0.4);
    }
    const nextAnswers = { ...answers, [questionId]: optionIdx };
    setAnswers(nextAnswers);
    if (module.quiz.every((q) => nextAnswers[q.id] === q.correctIndex)) {
      onCompleteTheory(module.courseId);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/85 backdrop-blur-md flex items-center justify-center p-3 sm:p-6 overflow-y-auto">
      <div className="w-full max-w-3xl rounded-3xl bg-slate-900 border border-slate-700/80 shadow-2xl overflow-hidden flex flex-col max-h-[92vh]">
        {/* Header */}
        <div className="px-5 sm:px-6 py-4 bg-gradient-to-r from-indigo-600 via-sky-600 to-cyan-600 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-11 h-11 rounded-2xl bg-white/20 backdrop-blur flex items-center justify-center text-2xl shrink-0">
              {module.emoji}
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-2 text-xs font-extrabold text-sky-100">
                <GraduationCap className="w-3.5 h-3.5" />
                <span>ACADEMIA · CLASE DE TEORÍA</span>
                {isCompleted && (
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-400/25 text-emerald-100">
                    <CheckCircle2 className="w-3 h-3" /> Completada
                  </span>
                )}
              </div>
              <h2 className="text-base sm:text-xl font-black text-white truncate">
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
            className="p-2 rounded-xl bg-slate-950/30 hover:bg-slate-950/50 text-white transition-colors"
            aria-label="Cerrar clase"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Progress dots */}
        <div className="px-5 sm:px-6 pt-3.5 pb-2 flex items-center gap-2 bg-slate-900 border-b border-slate-800/80">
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
                className={`flex-1 h-2.5 rounded-full transition-all ${
                  active
                    ? isQuizDot
                      ? 'bg-amber-400'
                      : 'bg-sky-400'
                    : past
                      ? 'bg-emerald-500/70'
                      : 'bg-slate-800 hover:bg-slate-700'
                }`}
                title={isQuizDot ? 'Mini-desafío' : `Paso ${idx + 1}`}
              />
            );
          })}
          <span className="text-xs font-extrabold text-slate-400 ml-2 shrink-0">
            {isQuizStep ? 'Desafío final' : `Paso ${stepIndex + 1} de ${module.slides.length}`}
          </span>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto px-5 sm:px-6 py-5 space-y-5">
          {currentSlide ? (
            <>
              {/* Teacher Speech Bubble */}
              <div className="p-4 rounded-2xl bg-indigo-500/10 border border-indigo-400/30 flex items-start gap-3">
                <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-sky-400 to-indigo-500 flex items-center justify-center text-xl shrink-0 shadow">
                  👩‍🏫
                </div>
                <div>
                  <div className="text-xs font-black uppercase tracking-wide text-indigo-300">
                    Tu Profe te explica
                  </div>
                  <p className="text-sm sm:text-base text-slate-100 font-semibold mt-0.5 leading-relaxed">
                    {currentSlide.teacherMessage}
                  </p>
                </div>
              </div>

              <div>
                <h3 className="text-xl sm:text-2xl font-black text-white">
                  {currentSlide.heading}
                </h3>
                <ul className="mt-3 space-y-2">
                  {currentSlide.bullets.map((b, i) => (
                    <li
                      key={i}
                      className="flex items-start gap-2.5 text-sm sm:text-base text-slate-200 font-medium"
                    >
                      <span className="w-5 h-5 rounded-full bg-sky-500/20 text-sky-300 border border-sky-400/30 flex items-center justify-center text-xs font-black shrink-0 mt-0.5">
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
                        className={`px-4 py-2.5 rounded-2xl font-extrabold text-sm flex items-center gap-2 border transition-all active:scale-95 ${
                          isPlaying
                            ? 'bg-sky-500 text-white border-sky-300 shadow-lg shadow-sky-500/25'
                            : 'bg-slate-800 hover:bg-slate-700 text-sky-200 border-slate-700'
                        }`}
                      >
                        <Volume2 className={`w-4 h-4 ${isPlaying ? 'animate-pulse' : ''}`} />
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
              <div className="p-4 rounded-2xl bg-amber-500/10 border border-amber-400/30 flex items-center gap-3">
                <span className="text-3xl">🧠</span>
                <div>
                  <h3 className="text-lg font-black text-white">
                    ¡A ver si quedó claro, {studentName}!
                  </h3>
                  <p className="text-xs sm:text-sm text-amber-100/90 font-medium">
                    Respondé estas {module.quiz.length} preguntitas rápidas para completar la clase
                    de teoría.
                  </p>
                </div>
              </div>

              {module.quiz.map((q, qIdx) => {
                const chosen = answers[q.id];
                const isCorrect = chosen === q.correctIndex;
                return (
                  <div
                    key={q.id}
                    className="p-4 rounded-2xl bg-slate-950/70 border border-slate-800 space-y-3"
                  >
                    <div className="font-black text-white text-sm sm:text-base">
                      {qIdx + 1}. {q.prompt}
                    </div>
                    <div className="grid grid-cols-1 gap-2">
                      {q.options.map((opt, optIdx) => {
                        const selected = chosen === optIdx;
                        const rightOption = optIdx === q.correctIndex;
                        let style =
                          'bg-slate-900 hover:bg-slate-800 border-slate-700 text-slate-200';
                        if (selected && rightOption) {
                          style =
                            'bg-emerald-500/20 border-emerald-400 text-emerald-200 shadow-md';
                        } else if (selected && !rightOption) {
                          style = 'bg-rose-500/20 border-rose-400 text-rose-200';
                        }
                        return (
                          <button
                            key={optIdx}
                            type="button"
                            onClick={() => handleSelectAnswer(q.id, optIdx, q.correctIndex)}
                            className={`w-full px-4 py-3 rounded-xl border text-left text-sm font-bold transition-all ${style}`}
                          >
                            {opt}
                          </button>
                        );
                      })}
                    </div>
                    {chosen !== undefined && (
                      <div
                        className={`text-xs sm:text-sm font-bold px-3 py-2 rounded-xl ${
                          isCorrect
                            ? 'bg-emerald-500/15 text-emerald-300'
                            : 'bg-amber-500/15 text-amber-200'
                        }`}
                      >
                        {isCorrect ? `✅ ${q.explanation}` : '💡 ¡Casi! Probá con otra opción.'}
                      </div>
                    )}
                  </div>
                );
              })}

              {(allQuizCorrect || isCompleted) && (
                <div className="p-4 rounded-2xl bg-gradient-to-r from-emerald-500/20 to-sky-500/20 border border-emerald-400/40 flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <Sparkles className="w-7 h-7 text-emerald-300 shrink-0" />
                    <div>
                      <div className="font-black text-white text-base">
                        ¡Clase de Teoría completada! 🎉
                      </div>
                      <div className="text-xs text-emerald-200 font-semibold">
                        Ya podés pasar a las lecciones prácticas de este nivel.
                      </div>
                    </div>
                  </div>
                  {onStartFirstLesson && (
                    <button
                      type="button"
                      onClick={() => {
                        clearAudioTimers();
                        onClose();
                        onStartFirstLesson();
                      }}
                      className="px-4 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black text-sm flex items-center gap-1.5 shadow-lg"
                    >
                      <Play className="w-4 h-4 fill-slate-950" />
                      Ir a practicar
                    </button>
                  )}
                </div>
              )}
            </div>
          )}
        </div>

        {/* Footer Controls */}
        <div className="px-5 sm:px-6 py-4 bg-slate-950/70 border-t border-slate-800 flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => {
              clearAudioTimers();
              setStepIndex((i) => Math.max(0, i - 1));
            }}
            disabled={stepIndex === 0}
            className="px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 disabled:opacity-35 text-slate-200 font-extrabold text-sm flex items-center gap-1.5"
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
              className="px-5 py-2.5 rounded-xl bg-sky-500 hover:bg-sky-400 text-white font-black text-sm flex items-center gap-1.5 shadow-lg shadow-sky-500/25"
            >
              {stepIndex === module.slides.length - 1 ? 'Ir al Mini-Desafío' : 'Siguiente'}
              <ArrowRight className="w-4 h-4" />
            </button>
          ) : (
            <button
              type="button"
              onClick={() => {
                onCompleteTheory(module.courseId);
                clearAudioTimers();
                onClose();
              }}
              className="px-5 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black text-sm flex items-center gap-1.5 shadow-lg"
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
