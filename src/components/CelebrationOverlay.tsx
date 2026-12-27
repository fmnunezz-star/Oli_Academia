import React, { useEffect, useMemo, useState } from 'react';
import { Gift, Home, RotateCcw, Sparkles, Star, Trophy } from 'lucide-react';
import { pianoSynth } from '../audio/pianoSynth';
import {
  CAT_MAP,
  NEW_RECORD_PHRASES,
  pickCelebrationPhrase
} from '../data/rewardsCatalog';
import {
  AccessoryId,
  AchievementBadge,
  CatId,
  CoinBreakdownItem
} from '../types/music';
import { CatMascot } from './CatMascot';

export interface CelebrationOverlayProps {
  title: string;
  subtitle?: string;
  stars: 1 | 2 | 3;
  accuracyPct?: number;
  maxStreak?: number;
  score?: number;
  isNewRecord?: boolean;
  coinsEarned: number;
  coinBreakdown?: CoinBreakdownItem[];
  dailyGoalJustCompleted?: boolean;
  newlyUnlockedBadges?: AchievementBadge[];
  milestoneCatUnlocked?: CatId;
  canAffordNewItem?: boolean;
  catId: CatId;
  accessories: AccessoryId[];
  enableFeedbackSounds: boolean;
  studentName?: string;
  onReplay: () => void;
  onNext?: () => void;
  nextLabel?: string;
  onOpenRewards?: () => void;
  onExit: () => void;
}

type ConfettiShape = 'paw' | 'heart' | 'note' | 'star' | 'ribbon';

interface ConfettiSpec {
  id: number;
  left: string;
  color: string;
  delay: string;
  dur: string;
  driftX: string;
  shape: ConfettiShape;
  size: number;
}

const CONFETTI_COLORS = [
  '#c084fc',
  '#f472b6',
  '#fbbf24',
  '#34d399',
  '#38bdf8',
  '#a855f7',
  '#fb7185'
];

const CONFETTI_SHAPES: ConfettiShape[] = ['paw', 'heart', 'note', 'star', 'ribbon'];

function renderConfettiShape(shape: ConfettiShape, color: string, size: number) {
  if (shape === 'ribbon') {
    return (
      <span
        className="block rounded-sm"
        style={{ width: size * 0.55, height: size, backgroundColor: color }}
      />
    );
  }
  if (shape === 'paw') {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill={color}>
        <ellipse cx="12" cy="15" rx="5.2" ry="4.2" />
        <circle cx="6.8" cy="10" r="2.2" />
        <circle cx="10.2" cy="7.8" r="2.2" />
        <circle cx="13.8" cy="7.8" r="2.2" />
        <circle cx="17.2" cy="10" r="2.2" />
      </svg>
    );
  }
  if (shape === 'heart') {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill={color}>
        <path d="M12 20.5C12 20.5 3.5 15 3.5 9.2C3.5 6.3 5.7 4 8.5 4C10.2 4 11.4 4.9 12 6.1C12.6 4.9 13.8 4 15.5 4C18.3 4 20.5 6.3 20.5 9.2C20.5 15 12 20.5 12 20.5Z" />
      </svg>
    );
  }
  if (shape === 'note') {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill={color}>
        <path d="M11 4v11.2a3.5 3.5 0 1 1-2-3.16V6.2l9-2.2v9.2a3.5 3.5 0 1 1-2-3.16V6.4L11 7.6z" />
      </svg>
    );
  }
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill={color}>
      <path d="M12 2l2.6 7.4L22 12l-7.4 2.6L12 22l-2.6-7.4L2 12l7.4-2.6z" />
    </svg>
  );
}

export const CelebrationOverlay: React.FC<CelebrationOverlayProps> = ({
  title,
  subtitle,
  stars,
  accuracyPct,
  maxStreak,
  score,
  isNewRecord = false,
  coinsEarned,
  coinBreakdown = [],
  dailyGoalJustCompleted = false,
  newlyUnlockedBadges = [],
  milestoneCatUnlocked,
  canAffordNewItem = false,
  catId,
  accessories,
  enableFeedbackSounds,
  studentName = 'Oli',
  onReplay,
  onNext,
  nextLabel = 'Siguiente',
  onOpenRewards,
  onExit
}) => {
  const prefersReducedMotion = useMemo(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  }, []);

  const [showMascot, setShowMascot] = useState(prefersReducedMotion);
  const [revealedStars, setRevealedStars] = useState(prefersReducedMotion ? stars : 0);
  const [showRewards, setShowRewards] = useState(prefersReducedMotion);
  const [displayedCoins, setDisplayedCoins] = useState(prefersReducedMotion ? coinsEarned : 0);

  const confettiPieces = useMemo<ConfettiSpec[]>(
    () =>
      Array.from({ length: 36 }).map((_, i) => ({
        id: i,
        left: `${(i * 29 + 5) % 96}%`,
        color: CONFETTI_COLORS[i % CONFETTI_COLORS.length],
        delay: `${((i * 11) % 14) * 0.11}s`,
        dur: `${2.2 + (i % 5) * 0.32}s`,
        driftX: `${((i % 7) - 3) * 14}px`,
        shape: CONFETTI_SHAPES[i % CONFETTI_SHAPES.length],
        size: 14 + (i % 3) * 4
      })),
    []
  );

  const celebrationPhrase = useMemo(
    () => pickCelebrationPhrase(stars, studentName, title.length + coinsEarned + stars),
    [stars, studentName, title.length, coinsEarned]
  );

  const recordPhrase = useMemo(
    () => NEW_RECORD_PHRASES[(title.length + stars) % NEW_RECORD_PHRASES.length],
    [title.length, stars]
  );

  // Choreographed reveal sequence + Web Audio celebration
  useEffect(() => {
    const timers: number[] = [];

    // 0 ms: celebratory fanfare scaled by stars
    pianoSynth.playCelebrationFanfare(stars, enableFeedbackSounds);

    if (prefersReducedMotion) {
      setShowMascot(true);
      setRevealedStars(stars);
      setShowRewards(true);
      setDisplayedCoins(coinsEarned);
      if (coinsEarned > 0) {
        timers.push(
          window.setTimeout(() => pianoSynth.playCoinChime(enableFeedbackSounds), 300)
        );
      }
      if (milestoneCatUnlocked) {
        timers.push(
          window.setTimeout(() => pianoSynth.playUnlockSparkle(enableFeedbackSounds), 650)
        );
      }
      return () => {
        timers.forEach((id) => window.clearTimeout(id));
        pianoSynth.stopFestiveEffects();
      };
    }

    // 250 ms: CatMascot jumps in
    timers.push(
      window.setTimeout(() => {
        setShowMascot(true);
      }, 250)
    );

    // 450 ms, 700 ms, 950 ms: Sequential star pops + ascending chimes
    for (let s = 1; s <= stars; s++) {
      const starNum = s as 1 | 2 | 3;
      timers.push(
        window.setTimeout(() => {
          setRevealedStars(starNum);
          pianoSynth.playStarDing(starNum, enableFeedbackSounds);
        }, 450 + (s - 1) * 250)
      );
    }

    // 1200 ms: Rewards card + coin chime + counter roll-up
    timers.push(
      window.setTimeout(() => {
        setShowRewards(true);
        if (coinsEarned > 0) {
          pianoSynth.playCoinChime(enableFeedbackSounds);
        }
        if (milestoneCatUnlocked) {
          timers.push(
            window.setTimeout(() => pianoSynth.playUnlockSparkle(enableFeedbackSounds), 280)
          );
        }
      }, 1200)
    );

    return () => {
      timers.forEach((id) => window.clearTimeout(id));
      pianoSynth.stopFestiveEffects();
    };
  }, [stars, coinsEarned, enableFeedbackSounds, milestoneCatUnlocked, prefersReducedMotion]);

  // Smooth coin counter roll-up when reward card reveals
  useEffect(() => {
    if (!showRewards) return;
    if (prefersReducedMotion || coinsEarned <= 0) {
      setDisplayedCoins(coinsEarned);
      return;
    }

    let frame = 0;
    const totalFrames = 18;
    let raf = 0;
    const step = () => {
      frame += 1;
      const progress = Math.min(1, frame / totalFrames);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplayedCoins(Math.round(coinsEarned * eased));
      if (frame < totalFrames) {
        raf = requestAnimationFrame(step);
      }
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [showRewards, coinsEarned, prefersReducedMotion]);

  const milestoneCatDef = milestoneCatUnlocked ? CAT_MAP[milestoneCatUnlocked] : undefined;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 overflow-hidden"
      style={{ backgroundColor: 'rgba(26, 12, 46, 0.72)' }}
      role="dialog"
      aria-modal="true"
      aria-label={`¡Celebración de ${title}!`}
    >
      {/* Festive CSS/SVG Confetti Rain (only mounted post-lesson, GPU-composited) */}
      {!prefersReducedMotion && (
        <div className="pointer-events-none fixed inset-0 overflow-hidden" aria-hidden="true">
          {confettiPieces.map((c) => (
            <span
              key={c.id}
              className="confetti-piece absolute top-0"
              style={
                {
                  left: c.left,
                  animationDelay: c.delay,
                  '--fall-dur': c.dur,
                  '--drift-x': c.driftX
                } as React.CSSProperties
              }
            >
              {renderConfettiShape(c.shape, c.color, c.size)}
            </span>
          ))}
        </div>
      )}

      {/* Main Celebration Card */}
      <div
        className="surface-card relative z-10 w-full max-w-lg max-h-[92vh] overflow-y-auto rounded-3xl border-2 p-5 sm:p-6 text-center shadow-2xl animate-pop-bounce"
        style={{
          borderColor: 'var(--accent-primary)',
          color: 'var(--text-primary)'
        }}
      >
        {/* Top New Record Pill */}
        {isNewRecord && (
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-amber-400/20 border border-amber-400/60 text-[var(--accent-gold)] font-display font-bold text-xs sm:text-sm mb-2 animate-pop-bounce">
            <Trophy className="w-4 h-4 text-[var(--accent-gold)]" />
            <span>{recordPhrase}</span>
          </div>
        )}

        {/* Mascot Celebrating */}
        <div className="flex justify-center min-h-[112px] items-center">
          {showMascot && (
            <div className="animate-pop-bounce">
              <CatMascot
                catId={catId}
                accessories={accessories}
                mood="celebrating"
                size="lg"
                interactive
                onPet={() => pianoSynth.playCatPurrOrMeow('meow', enableFeedbackSounds)}
              />
            </div>
          )}
        </div>

        {/* Sequential Stars */}
        <div className="flex items-center justify-center gap-3 my-2 min-h-[56px]">
          {[1, 2, 3].map((s) => {
            const isEarned = s <= stars;
            const isRevealed = s <= revealedStars;
            return (
              <div
                key={s}
                className={`relative flex items-center justify-center ${
                  s === 2 ? '-mt-2' : ''
                }`}
              >
                <Star
                  className={`w-12 h-12 sm:w-14 sm:h-14 ${
                    isEarned && isRevealed
                      ? 'text-amber-400 fill-amber-400 animate-star-pop'
                      : 'opacity-25'
                  }`}
                  style={
                    isEarned && isRevealed
                      ? undefined
                      : { color: 'var(--text-muted)' }
                  }
                />
              </div>
            );
          })}
        </div>

        {/* Title & Empathetic Phrase */}
        <h2
          className="font-display text-2xl sm:text-3xl font-bold leading-tight"
          style={{ color: 'var(--text-primary)' }}
        >
          {title}
        </h2>
        {subtitle && (
          <p
            className="text-xs sm:text-sm font-bold mt-0.5"
            style={{ color: 'var(--text-muted)' }}
          >
            {subtitle}
          </p>
        )}
        <p
          className="text-sm sm:text-base font-bold mt-2 leading-snug"
          style={{ color: 'var(--text-secondary)' }}
        >
          {celebrationPhrase}
        </p>

        {/* Performance Metrics Row */}
        {(accuracyPct !== undefined || maxStreak !== undefined || score !== undefined) && (
          <div className="grid grid-cols-2 gap-2.5 mt-4">
            {score !== undefined && (
              <div className="surface-muted rounded-2xl p-2.5 border">
                <div
                  className="text-[11px] font-extrabold uppercase tracking-wide"
                  style={{ color: 'var(--text-muted)' }}
                >
                  Puntaje
                </div>
                <div className="font-display text-2xl font-bold text-[var(--accent-gold)] mt-0.5">
                  🏆 {score}
                </div>
              </div>
            )}
            {accuracyPct !== undefined && (
              <div className="surface-muted rounded-2xl p-2.5 border">
                <div
                  className="text-[11px] font-extrabold uppercase tracking-wide"
                  style={{ color: 'var(--text-muted)' }}
                >
                  Precisión
                </div>
                <div className="font-display text-2xl font-bold text-[var(--accent-mint)] mt-0.5">
                  {accuracyPct}%
                </div>
              </div>
            )}
            {maxStreak !== undefined && (
              <div className="surface-muted rounded-2xl p-2.5 border">
                <div
                  className="text-[11px] font-extrabold uppercase tracking-wide"
                  style={{ color: 'var(--text-muted)' }}
                >
                  Mejor Racha
                </div>
                <div
                  className="font-display text-2xl font-bold mt-0.5"
                  style={{ color: 'var(--accent-secondary)' }}
                >
                  🐾 x{maxStreak}
                </div>
              </div>
            )}
          </div>
        )}

        {/* Rewards Card (Pescaditos + Daily Goal + Badges + Milestone Cat) */}
        <div
          className={`mt-4 space-y-2.5 transition-opacity duration-300 ${
            showRewards ? 'opacity-100' : 'opacity-0 pointer-events-none'
          }`}
        >
          {coinsEarned > 0 && (
            <div
              className="rounded-2xl p-3.5 border-2 animate-pop-bounce"
              style={{
                backgroundColor: 'var(--accent-primary-soft)',
                borderColor: 'var(--pill-border)'
              }}
            >
              <div className="flex items-center justify-center gap-2">
                <span className="text-2xl" aria-hidden="true">
                  🐟
                </span>
                <span
                  className="font-display text-2xl sm:text-3xl font-bold"
                  style={{ color: 'var(--accent-primary)' }}
                >
                  +{displayedCoins} Pescaditos
                </span>
              </div>

              {coinBreakdown.length > 0 && (
                <div className="flex flex-wrap items-center justify-center gap-1.5 mt-2">
                  {coinBreakdown.map((item, idx) => (
                    <span
                      key={`${item.label}-${idx}`}
                      className="px-2.5 py-0.5 rounded-full text-[11px] font-extrabold border"
                      style={{
                        backgroundColor: 'var(--surface)',
                        borderColor: 'var(--surface-border)',
                        color: 'var(--text-secondary)'
                      }}
                    >
                      {item.label} +{item.amount}🐟
                    </span>
                  ))}
                </div>
              )}
            </div>
          )}

          {dailyGoalJustCompleted && (
            <div className="rounded-2xl px-3.5 py-2.5 bg-emerald-500/15 border border-emerald-400/50 flex items-center justify-center gap-2 text-xs sm:text-sm font-extrabold text-[var(--accent-mint)] animate-pop-bounce">
              <Sparkles className="w-4 h-4 text-[var(--accent-mint)] shrink-0" />
              <span>¡Misión del Día cumplida! ¡Qué constancia tan linda! 🎉</span>
            </div>
          )}

          {milestoneCatDef && (
            <div
              className="rounded-2xl p-3 border-2 flex items-center gap-3 text-left animate-pop-bounce"
              style={{
                backgroundColor: 'var(--accent-secondary-soft)',
                borderColor: 'var(--accent-secondary)'
              }}
            >
              <CatMascot
                catId={milestoneCatDef.id}
                mood="celebrating"
                size="sm"
                className="shrink-0"
              />
              <div>
                <div
                  className="font-display font-bold text-sm sm:text-base"
                  style={{ color: 'var(--text-primary)' }}
                >
                  👑 ¡Llegó {milestoneCatDef.name} al Refugio!
                </div>
                <div className="text-xs font-semibold" style={{ color: 'var(--text-secondary)' }}>
                  ¡Gatita especial desbloqueada por tu gran progreso!
                </div>
              </div>
            </div>
          )}

          {newlyUnlockedBadges.length > 0 && (
            <div
              className="rounded-2xl p-3 border text-left space-y-1.5 animate-pop-bounce"
              style={{
                backgroundColor: 'var(--surface-muted)',
                borderColor: 'var(--pill-border)'
              }}
            >
              <div
                className="text-[11px] font-black uppercase tracking-wide flex items-center gap-1"
                style={{ color: 'var(--accent-primary)' }}
              >
                <Sparkles className="w-3.5 h-3.5" />
                {newlyUnlockedBadges.length === 1
                  ? '¡Medalla nueva ganada!'
                  : `¡${newlyUnlockedBadges.length} medallas nuevas ganadas!`}
              </div>
              <div className="flex flex-wrap gap-1.5">
                {newlyUnlockedBadges.map((b) => (
                  <span
                    key={b.id}
                    className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-xl text-xs font-extrabold border"
                    style={{
                      backgroundColor: 'var(--surface)',
                      borderColor: 'var(--surface-border)',
                      color: 'var(--text-primary)'
                    }}
                  >
                    <span>{b.emoji}</span>
                    <span>{b.title}</span>
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Action Buttons */}
        <div className="mt-5 space-y-2.5">
          {canAffordNewItem && onOpenRewards && (
            <button
              type="button"
              onClick={() => {
                pianoSynth.stopFestiveEffects();
                onOpenRewards();
              }}
              className="btn-tactile w-full py-3 px-4 rounded-2xl bg-gradient-to-r from-fuchsia-500 via-purple-500 to-pink-500 hover:brightness-105 text-white border-purple-700 font-display font-bold text-base flex items-center justify-center gap-2 shadow-lg"
            >
              <Gift className="w-5 h-5" />
              <span>¡Te alcanza para un premio! Ir al Refugio 🐾</span>
            </button>
          )}

          <div className="flex flex-col sm:flex-row gap-2">
            {onNext && (
              <button
                type="button"
                onClick={() => {
                  pianoSynth.stopFestiveEffects();
                  onNext();
                }}
                className="btn-tactile flex-1 py-3 px-4 rounded-2xl text-white font-display font-bold text-base shadow-md flex items-center justify-center gap-1.5"
                style={{
                  backgroundColor: 'var(--accent-primary)',
                  borderColor: 'var(--piano-frame-dark)'
                }}
              >
                <span>{nextLabel} →</span>
              </button>
            )}

            <button
              type="button"
              onClick={() => {
                pianoSynth.stopFestiveEffects();
                onReplay();
              }}
              className="btn-tactile flex-1 py-3 px-4 rounded-2xl font-display font-bold text-sm sm:text-base border flex items-center justify-center gap-1.5"
              style={{
                backgroundColor: 'var(--surface-muted)',
                borderColor: 'var(--surface-border)',
                color: 'var(--text-primary)'
              }}
            >
              <RotateCcw className="w-4 h-4" />
              <span>Repetir</span>
            </button>

            <button
              type="button"
              onClick={() => {
                pianoSynth.stopFestiveEffects();
                onExit();
              }}
              className="btn-tactile py-3 px-4 rounded-2xl font-display font-bold text-sm sm:text-base border flex items-center justify-center gap-1.5"
              style={{
                backgroundColor: 'var(--surface)',
                borderColor: 'var(--surface-border)',
                color: 'var(--text-secondary)'
              }}
            >
              <Home className="w-4 h-4" />
              <span>Volver</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CelebrationOverlay;
