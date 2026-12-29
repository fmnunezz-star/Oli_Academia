import React, { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { buildKeyboardLayout, KeyRect } from '../music/keyboardLayout';
import { getNoteColor, midiToSolfege } from '../music/noteUtils';
import { PlaybackClock, SongStep } from '../types/music';

export interface FallingNotesViewProps {
  steps: SongStep[];
  minMidi: number;
  maxMidi: number;
  currentBeat: number;
  playbackClock?: PlaybackClock;
  isPlaying?: boolean;
  activeStepIndex: number;
  stepStatuses: Record<string, 'pending' | 'hit' | 'missed'>;
  showNoteNames: boolean;
  showFingerNumbers: boolean;
  colorizeNotes: boolean;
  heightClass?: string;
  kassiaIceFire?: boolean;
  activeMidis?: number[];
}

interface ContactFlare {
  midi: number;
  leftPct: number;
  widthPct: number;
  isBlack: boolean;
  intensity: number;
  isHit: boolean;
}

interface ClockContactSnapshot {
  key: string;
  meltingStepIds: Set<string>;
  stepFlares: Array<{ midi: number; isHit: boolean }>;
}

const VISIBLE_BEATS_AHEAD = 4.2;
const CHUNK_BEATS = 6;
const BEAT_GRID_LINES = [1, 2, 3, 4] as const;
const EMPTY_MIDIS: number[] = [];
const EMPTY_SNAPSHOT: ClockContactSnapshot = {
  key: '',
  meltingStepIds: new Set<string>(),
  stepFlares: []
};
const useIsomorphicLayoutEffect = typeof window !== 'undefined' ? useLayoutEffect : useEffect;

function findFirstStepAtOrAfter(steps: readonly SongStep[], minBeat: number): number {
  let lo = 0;
  let hi = steps.length;
  while (lo < hi) {
    const mid = (lo + hi) >>> 1;
    if (steps[mid].beat < minBeat) lo = mid + 1;
    else hi = mid;
  }
  return lo;
}

function computeClockContactSnapshot(
  steps: readonly SongStep[],
  liveBeat: number,
  isSorted: boolean,
  maxDuration: number,
  stepStatuses: Record<string, 'pending' | 'hit' | 'missed'>
): ClockContactSnapshot {
  const startIdx = isSorted ? findFirstStepAtOrAfter(steps, liveBeat - maxDuration - 0.15) : 0;
  const meltingStepIds = new Set<string>();
  const flareHitMap = new Map<number, boolean>();
  let sig = '';

  for (let i = startIdx; i < steps.length; i++) {
    const step = steps[i];
    const beatsUntil = step.beat - liveBeat;
    if (isSorted && beatsUntil > 0.35) break;

    const endBeatsUntil = beatsUntil + step.duration;
    if (beatsUntil > 0.35 || endBeatsUntil < -0.12) continue;

    const status = stepStatuses[step.id] ?? 'pending';
    if (status === 'missed') continue;

    meltingStepIds.add(step.id);
    sig += `${step.id}:`;

    if (beatsUntil <= 0.25 && endBeatsUntil >= -0.1) {
      const isHit = status === 'hit';
      for (let j = 0; j < step.notes.length; j++) {
        const midi = step.notes[j].midi;
        flareHitMap.set(midi, isHit || Boolean(flareHitMap.get(midi)));
      }
    }
  }

  if (meltingStepIds.size === 0 && flareHitMap.size === 0) {
    return EMPTY_SNAPSHOT;
  }

  const stepFlares = Array.from(flareHitMap.entries())
    .sort((a, b) => a[0] - b[0])
    .map(([midi, isHit]) => ({ midi, isHit }));
  for (let i = 0; i < stepFlares.length; i++) {
    sig += `|${stepFlares[i].midi}${stepFlares[i].isHit ? 'h' : 'p'}`;
  }

  return { key: sig, meltingStepIds, stepFlares };
}

const FallingLaneBackdrop: React.FC<{ whiteKeys: KeyRect[] }> = React.memo(({ whiteKeys }) => (
  <>
    {/* Vertical key guide lanes */}
    {whiteKeys.map((k, idx) => (
      <div
        key={`lane-${k.midi}`}
        style={{
          left: `${k.leftPct}%`,
          width: `${k.widthPct}%`,
          borderColor: 'var(--lane-grid)',
          backgroundColor: k.midi === 60 ? 'rgba(244, 114, 182, 0.13)' : undefined
        }}
        className={`absolute top-0 bottom-0 border-r ${
          k.midi % 12 === 0 && idx > 0 ? 'border-l border-l-purple-300/35' : ''
        }`}
      />
    ))}

    {/* Subtle horizontal beat grid lines */}
    {BEAT_GRID_LINES.map((b) => {
      const bottomPct = (b / VISIBLE_BEATS_AHEAD) * 100;
      return (
        <div
          key={`grid-${b}`}
          style={{
            bottom: `${bottomPct}%`,
            borderColor: 'var(--lane-grid)'
          }}
          className="absolute left-0 right-0 border-t border-dashed"
        />
      );
    })}
  </>
));

interface FallingNotePillProps {
  leftPct: number;
  widthPct: number;
  insetPx: number;
  bottomPct: number;
  heightPct: number;
  bgHex: string;
  opacity: number;
  isActivePending: boolean;
  isMelting: boolean;
  meltStrength: number;
  seamOffsetInBarPct: number;
  showSeamCutLine: boolean;
  isDense49: boolean;
  isBlack: boolean;
  solfege: string;
  finger?: number;
  showNoteNames: boolean;
  showFingerNumbers: boolean;
  isPlaying: boolean;
}

const FallingNotePill: React.FC<FallingNotePillProps> = React.memo(({
  leftPct,
  widthPct,
  insetPx,
  bottomPct,
  heightPct,
  bgHex,
  opacity,
  isActivePending,
  isMelting,
  meltStrength,
  seamOffsetInBarPct,
  showSeamCutLine,
  isDense49,
  isBlack,
  solfege,
  finger,
  showNoteNames,
  showFingerNumbers,
  isPlaying
}) => {
  const noteBoxShadow = isMelting
    ? isActivePending
      ? `var(--tw-ring-offset-shadow, 0 0 #0000), var(--tw-ring-shadow, 0 0 #0000), 0 0 22px rgba(255, 255, 255, 0.74), 0 6px 20px rgba(186, 230, 253, ${(0.6 * meltStrength).toFixed(2)}), inset 0 -5px 12px rgba(248, 250, 252, ${(0.78 * meltStrength).toFixed(2)})`
      : `var(--tw-ring-offset-shadow, 0 0 #0000), var(--tw-ring-shadow, 0 0 #0000), 0 4px 16px rgba(224, 242, 254, ${(0.56 * meltStrength).toFixed(2)}), 0 0 12px rgba(148, 163, 184, ${(0.45 * meltStrength).toFixed(2)}), inset 0 -5px 10px rgba(248, 250, 252, ${(0.7 * meltStrength).toFixed(2)})`
    : undefined;

  return (
    <div
      style={{
        left: `calc(${leftPct}% + ${insetPx}px)`,
        width: `calc(${widthPct}% - ${insetPx * 2}px)`,
        bottom: `${bottomPct}%`,
        height: `${heightPct}%`,
        backgroundColor: bgHex,
        opacity,
        boxShadow: noteBoxShadow,
        borderColor: isMelting ? 'rgba(224, 242, 254, 0.85)' : undefined
      }}
      className={`absolute rounded-xl sm:rounded-2xl flex flex-col items-center justify-between pt-1 pb-1 border border-white/45 z-10 ${
        isPlaying ? '' : 'transition-[opacity,box-shadow] duration-150 ease-out'
      } ${
        isActivePending
          ? 'ring-2 ring-white shadow-[0_0_14px_rgba(255,255,255,0.6)]'
          : 'shadow-[0_2px_6px_rgba(0,0,0,0.28)]'
      }`}
    >
      {/* Glacial silver-white bottom melting glow as bar reaches/crosses the hit seam */}
      {isMelting && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-xl sm:rounded-2xl overflow-hidden z-0"
        >
          <div
            className="kassia-melt-edge absolute inset-x-0"
            style={{
              bottom: `${seamOffsetInBarPct}%`,
              height: '44%',
              minHeight: '14px',
              maxHeight: '28px',
              opacity: Math.min(1, meltStrength * 0.95),
              background:
                'linear-gradient(0deg, rgba(255, 255, 255, 0.92) 0%, rgba(224, 242, 254, 0.62) 34%, rgba(148, 163, 184, 0.22) 70%, rgba(148, 163, 184, 0) 100%)'
            }}
          />
          {showSeamCutLine && (
            <div
              className="absolute inset-x-0 h-[2.5px]"
              style={{
                bottom: `${seamOffsetInBarPct}%`,
                opacity: Math.min(1, meltStrength),
                background:
                  'linear-gradient(90deg, rgba(203, 213, 225, 0.78) 0%, #ffffff 30%, #e0f2fe 50%, #ffffff 70%, rgba(203, 213, 225, 0.78) 100%)',
                boxShadow: '0 0 8px rgba(255, 255, 255, 0.9)'
              }}
            />
          )}
        </div>
      )}

      {/* Soft gummy top specular highlight */}
      <div className="relative z-10 w-[72%] h-1 rounded-full bg-white/35 shrink-0" />

      <div
        style={{
          textShadow: isMelting
            ? '0 1px 3px rgba(15, 23, 42, 0.8)'
            : '0 1px 1px rgba(0, 0, 0, 0.38)'
        }}
        className={`relative z-10 flex items-center justify-center gap-0.5 text-white font-display font-bold leading-none whitespace-nowrap ${
          isDense49
            ? isBlack
              ? 'text-[8px] sm:text-[9px] tracking-tighter'
              : 'text-[9px] sm:text-[11px]'
            : 'text-xs sm:text-sm'
        }`}
      >
        {showNoteNames && <span>{solfege}</span>}
        {showFingerNumbers && finger && !isDense49 && (
          <span className="ml-0.5 px-1.5 py-0.5 rounded-full bg-black/25 text-[10px] font-display">
            {finger}
          </span>
        )}
      </div>
    </div>
  );
});

/**
 * Synthesia-style falling notes lane aligned pixel-perfectly with PianoKeyboard below.
 * Uses a rebased GPU-composited translate3d track driven directly by `playbackClock` so
 * playback scrolls at locked 60/120fps with zero per-frame React re-renders or layout reflows,
 * with optional Kassia-inspired "fuego gris hielo" glacial hit seam & note melt transitions.
 */
export const FallingNotesView: React.FC<FallingNotesViewProps> = React.memo(({
  steps,
  minMidi,
  maxMidi,
  currentBeat,
  playbackClock,
  isPlaying = false,
  activeStepIndex,
  stepStatuses,
  showNoteNames,
  showFingerNumbers,
  colorizeNotes,
  heightClass = 'h-44 sm:h-52',
  kassiaIceFire = true,
  activeMidis = EMPTY_MIDIS
}) => {
  const layout = useMemo(() => buildKeyboardLayout(minMidi, maxMidi), [minMidi, maxMidi]);
  const keyMap = useMemo(() => {
    const map = new Map<number, (typeof layout)[number]>();
    for (const k of layout) map.set(k.midi, k);
    return map;
  }, [layout]);

  const whiteKeys = useMemo(() => layout.filter((k) => !k.isBlack), [layout]);
  const isDense49 = whiteKeys.length >= 24;
  const insetPx = isDense49 ? 0.5 : 1.5;

  const stepIndexMeta = useMemo(() => {
    let isSorted = true;
    let maxDuration = 4;
    for (let i = 0; i < steps.length; i++) {
      if (steps[i].duration > maxDuration) maxDuration = steps[i].duration;
      if (i > 0 && steps[i].beat < steps[i - 1].beat) isSorted = false;
    }
    return { isSorted, maxDuration };
  }, [steps]);

  const [clockAnchorBeat, setClockAnchorBeat] = useState<number>(() =>
    playbackClock ? playbackClock.getBeat() : currentBeat
  );
  const [clockContact, setClockContact] = useState<ClockContactSnapshot>(EMPTY_SNAPSHOT);
  const anchorBeat = playbackClock ? clockAnchorBeat : currentBeat;

  const trackRef = useRef<HTMLDivElement | null>(null);
  const anchorBeatRef = useRef<number>(anchorBeat);
  const requestedAnchorRef = useRef<number>(anchorBeat);
  const prevStepsRef = useRef<SongStep[]>(steps);
  const stepStatusesRef = useRef(stepStatuses);
  const kassiaIceFireRef = useRef(kassiaIceFire);
  const clockContactKeyRef = useRef<string>('');
  anchorBeatRef.current = anchorBeat;
  stepStatusesRef.current = stepStatuses;
  kassiaIceFireRef.current = kassiaIceFire;

  const applyTrackTransform = (liveBeat: number, anchor: number) => {
    const el = trackRef.current;
    if (!el) return;
    if (!playbackClock) {
      if (el.style.transform) el.style.transform = '';
      return;
    }
    const deltaPct = ((liveBeat - anchor) / VISIBLE_BEATS_AHEAD) * 100;
    el.style.transform = `translate3d(0, ${deltaPct}%, 0)`;
  };

  // Rebase immediately when song changes or discrete currentBeat jumps outside active chunk
  useIsomorphicLayoutEffect(() => {
    const stepsChanged = prevStepsRef.current !== steps;
    prevStepsRef.current = steps;
    if (!playbackClock) {
      applyTrackTransform(currentBeat, currentBeat);
      return;
    }
    const liveBeat = playbackClock.getBeat();
    const delta = liveBeat - anchorBeatRef.current;
    if (stepsChanged || delta >= CHUNK_BEATS || delta < -1.0) {
      requestedAnchorRef.current = liveBeat;
      setClockAnchorBeat(liveBeat);
    }
    applyTrackTransform(liveBeat, anchorBeatRef.current);
  }, [steps, currentBeat, playbackClock]);

  // Synchronously align GPU transform before paint whenever anchorBeat rebases (zero 1-frame snap)
  useIsomorphicLayoutEffect(() => {
    anchorBeatRef.current = anchorBeat;
    requestedAnchorRef.current = anchorBeat;
    const liveBeat = playbackClock ? playbackClock.getBeat() : currentBeat;
    applyTrackTransform(liveBeat, anchorBeat);
  }, [anchorBeat, playbackClock, currentBeat]);

  // Subscribe directly to master playbackClock (0 React renders per frame while steady; updates contact flares only on note seam enter/exit)
  useEffect(() => {
    if (!playbackClock) return;
    const syncContact = (liveBeat: number) => {
      if (!kassiaIceFireRef.current) {
        if (clockContactKeyRef.current !== '') {
          clockContactKeyRef.current = '';
          setClockContact(EMPTY_SNAPSHOT);
        }
        return;
      }
      const snap = computeClockContactSnapshot(
        steps,
        liveBeat,
        stepIndexMeta.isSorted,
        stepIndexMeta.maxDuration,
        stepStatusesRef.current
      );
      if (snap.key !== clockContactKeyRef.current) {
        clockContactKeyRef.current = snap.key;
        setClockContact(snap);
      }
    };

    const onBeat = (liveBeat: number) => {
      applyTrackTransform(liveBeat, anchorBeatRef.current);
      const reqDelta = liveBeat - requestedAnchorRef.current;
      if (reqDelta >= CHUNK_BEATS || reqDelta < -1.0) {
        requestedAnchorRef.current = liveBeat;
        setClockAnchorBeat(liveBeat);
      }
      syncContact(liveBeat);
    };
    onBeat(playbackClock.getBeat());
    return playbackClock.subscribe(onBeat);
  }, [playbackClock, steps, stepIndexMeta]);

  // Refresh clock-driven contact snapshot when kassiaIceFire or stepStatuses toggle while paused/playing
  useEffect(() => {
    if (!playbackClock) return;
    if (!kassiaIceFire) {
      if (clockContactKeyRef.current !== '') {
        clockContactKeyRef.current = '';
        setClockContact(EMPTY_SNAPSHOT);
      }
      return;
    }
    const snap = computeClockContactSnapshot(
      steps,
      playbackClock.getBeat(),
      stepIndexMeta.isSorted,
      stepIndexMeta.maxDuration,
      stepStatuses
    );
    if (snap.key !== clockContactKeyRef.current) {
      clockContactKeyRef.current = snap.key;
      setClockContact(snap);
    }
  }, [playbackClock, kassiaIceFire, steps, stepIndexMeta, stepStatuses]);

  // Slice only the visible beat window via O(log N + K) binary search
  const visibleStepIndices = useMemo(() => {
    const indices: number[] = [];
    const minEndBeat = playbackClock ? anchorBeat - 1.2 : anchorBeat - 0.5;
    const maxStartBeat = playbackClock
      ? anchorBeat + CHUNK_BEATS + VISIBLE_BEATS_AHEAD + 1.0
      : anchorBeat + VISIBLE_BEATS_AHEAD + 0.5;

    const startIdx = stepIndexMeta.isSorted
      ? findFirstStepAtOrAfter(steps, minEndBeat - stepIndexMeta.maxDuration)
      : 0;

    for (let i = startIdx; i < steps.length; i++) {
      const step = steps[i];
      if (stepIndexMeta.isSorted && step.beat > maxStartBeat) break;
      if (step.beat <= maxStartBeat && step.beat + step.duration >= minEndBeat) {
        indices.push(i);
      }
    }
    return indices;
  }, [steps, anchorBeat, playbackClock, stepIndexMeta]);

  // Deduplicated per-key contact melt flares on the glacial hit seam
  const contactFlares = useMemo<ContactFlare[]>(() => {
    if (!kassiaIceFire) return [];
    const flareMap = new Map<number, ContactFlare>();

    if (playbackClock) {
      for (const sf of clockContact.stepFlares) {
        const rect = keyMap.get(sf.midi);
        if (!rect) continue;
        flareMap.set(sf.midi, {
          midi: sf.midi,
          leftPct: rect.leftPct,
          widthPct: rect.widthPct,
          isBlack: rect.isBlack,
          intensity: sf.isHit ? 0.92 : 0.85,
          isHit: sf.isHit
        });
      }
    } else {
      for (const idx of visibleStepIndices) {
        const step = steps[idx];
        const beatsUntil = step.beat - currentBeat;
        const endBeatsUntil = beatsUntil + step.duration;
        if (beatsUntil > 0.25 || endBeatsUntil < -0.1) continue;

        const status = stepStatuses[step.id] ?? 'pending';
        if (status === 'missed') continue;

        const approach = beatsUntil > 0 ? Math.max(0.35, 1 - (beatsUntil / 0.25) * 0.65) : 1;
        const trail = endBeatsUntil < 0.08 ? Math.max(0.25, (endBeatsUntil + 0.1) / 0.18) : 1;
        const intensity =
          status === 'hit' ? Math.max(0.65, trail) : Math.max(0.35, Math.min(1, approach * trail));

        for (const n of step.notes) {
          const rect = keyMap.get(n.midi);
          if (!rect) continue;
          const prev = flareMap.get(n.midi);
          if (!prev || intensity > prev.intensity || (status === 'hit' && !prev.isHit)) {
            flareMap.set(n.midi, {
              midi: n.midi,
              leftPct: rect.leftPct,
              widthPct: rect.widthPct,
              isBlack: rect.isBlack,
              intensity: prev ? Math.max(prev.intensity, intensity) : intensity,
              isHit: status === 'hit' || Boolean(prev?.isHit)
            });
          }
        }
      }
    }

    for (const midi of activeMidis) {
      const rect = keyMap.get(midi);
      if (!rect) continue;
      const prev = flareMap.get(midi);
      flareMap.set(midi, {
        midi,
        leftPct: rect.leftPct,
        widthPct: rect.widthPct,
        isBlack: rect.isBlack,
        intensity: 1,
        isHit: prev?.isHit ?? false
      });
    }

    return Array.from(flareMap.values());
  }, [
    kassiaIceFire,
    playbackClock,
    clockContact,
    visibleStepIndices,
    steps,
    currentBeat,
    stepStatuses,
    activeMidis,
    keyMap
  ]);

  return (
    <div
      className={`relative w-full ${heightClass} rounded-t-3xl border-x-2 border-t-2 overflow-hidden no-select shadow-tactile-card`}
      style={{
        background:
          'linear-gradient(180deg, var(--lane-bg-from) 0%, var(--lane-bg-mid) 56%, var(--lane-bg-to) 100%)',
        borderColor: 'var(--piano-frame)',
        contain: 'layout style paint'
      }}
    >
      {/* Subtle static starry sky dust in top background (zero CPU cost) */}
      <svg
        viewBox="0 0 600 140"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-0 w-full h-full opacity-20"
        aria-hidden="true"
      >
        <circle cx="48" cy="28" r="1.8" fill="#fef08a" />
        <circle cx="132" cy="18" r="1.4" fill="#fbcfe8" />
        <circle cx="240" cy="36" r="2" fill="#e9d5ff" />
        <circle cx="348" cy="22" r="1.6" fill="#fef08a" />
        <circle cx="462" cy="34" r="1.8" fill="#fbcfe8" />
        <circle cx="554" cy="24" r="1.5" fill="#e9d5ff" />
        <path d="M188 18 l2 5 5 2 -5 2 -2 5 -2 -5 -5 -2 5 -2 z" fill="#fef08a" />
        <path d="M412 16 l2 4.5 4.5 2 -4.5 2 -2 4.5 -2 -4.5 -4.5 -2 4.5 -2 z" fill="#f9a8d4" />
      </svg>

      {/* Cool frosty atmospheric mist along bottom ~17% of the lane so rising grey-ice flames blend cohesively across all 5 dark themes */}
      {kassiaIceFire && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-[17%] z-[5]"
          style={{
            background:
              'linear-gradient(180deg, rgba(148, 163, 184, 0) 0%, rgba(148, 163, 184, 0.09) 42%, rgba(203, 213, 225, 0.19) 76%, rgba(224, 242, 254, 0.34) 100%)'
          }}
        />
      )}

      {/* Inner lane stage aligned pixel-for-pixel with PianoKeyboard's keybed below */}
      <div className="relative w-full h-full px-1">
        <div className="relative w-full h-full">
          <FallingLaneBackdrop whiteKeys={whiteKeys} />

          {/* GPU-composited sliding note track (height === 100% stage height so translateY % matches bottom %) */}
          <div
            ref={trackRef}
            className="pointer-events-none absolute inset-0"
            style={{ willChange: isPlaying ? 'transform' : undefined }}
          >
            {visibleStepIndices.map((idx) => {
              const step = steps[idx];
              const status = stepStatuses[step.id] ?? 'pending';
              const isActivePending = idx === activeStepIndex && status === 'pending';
              const bottomPct = ((step.beat - anchorBeat) / VISIBLE_BEATS_AHEAD) * 100;
              const heightPct = Math.max(12, (step.duration / VISIBLE_BEATS_AHEAD) * 100 - 2.5);

              let isMelting = false;
              let meltStrength = 0;
              let seamOffsetInBarPct = 0;
              let noteOpacity = status === 'hit' ? 0.48 : 0.96;

              if (kassiaIceFire) {
                if (playbackClock) {
                  isMelting = status !== 'missed' && clockContact.meltingStepIds.has(step.id);
                  meltStrength = isMelting ? 0.92 : 0;
                  seamOffsetInBarPct = 0;
                  if (status === 'hit') {
                    noteOpacity = isMelting ? 0.56 : 0.42;
                  }
                } else {
                  const beatsUntil = step.beat - currentBeat;
                  const endBeatsUntil = beatsUntil + step.duration;
                  isMelting =
                    status !== 'missed' && beatsUntil <= 0.35 && endBeatsUntil >= -0.12;
                  if (isMelting) {
                    if (beatsUntil > 0) {
                      meltStrength = 0.28 + (1 - beatsUntil / 0.35) * 0.72;
                    } else if (endBeatsUntil >= 0) {
                      meltStrength = 1;
                    } else {
                      meltStrength = Math.max(0, 1 + endBeatsUntil / 0.12);
                    }
                  }
                  seamOffsetInBarPct =
                    bottomPct < 0 ? Math.min(86, (-bottomPct / heightPct) * 100) : 0;

                  if (status === 'hit') {
                    const hitFade =
                      endBeatsUntil < 0.28
                        ? Math.max(0.08, Math.min(1, (endBeatsUntil + 0.14) / 0.42))
                        : 1;
                    noteOpacity = 0.62 * hitFade;
                  } else if (status === 'pending' && beatsUntil < 0) {
                    const tailFade =
                      endBeatsUntil < 0.18
                        ? Math.max(0.18, Math.min(1, (endBeatsUntil + 0.12) / 0.3))
                        : 1;
                    noteOpacity = 0.96 * tailFade;
                  } else if (status === 'missed' && endBeatsUntil < 0) {
                    noteOpacity = Math.max(0.35, 0.94 + endBeatsUntil * 1.4);
                  }
                }
              }

              return step.notes.map((n, nIdx) => {
                const rect = keyMap.get(n.midi);
                if (!rect) return null;
                const bgHex =
                  status === 'hit'
                    ? '#10b981'
                    : status === 'missed'
                      ? '#f43f5e'
                      : colorizeNotes
                        ? getNoteColor(n.midi).hex
                        : '#a855f7';

                return (
                  <FallingNotePill
                    key={`${step.id}-${nIdx}`}
                    leftPct={rect.leftPct}
                    widthPct={rect.widthPct}
                    insetPx={insetPx}
                    bottomPct={bottomPct}
                    heightPct={heightPct}
                    bgHex={bgHex}
                    opacity={noteOpacity}
                    isActivePending={isActivePending}
                    isMelting={isMelting}
                    meltStrength={meltStrength}
                    seamOffsetInBarPct={seamOffsetInBarPct}
                    showSeamCutLine={!playbackClock}
                    isDense49={isDense49}
                    isBlack={rect.isBlack}
                    solfege={midiToSolfege(n.midi)}
                    finger={n.finger}
                    showNoteNames={showNoteNames}
                    showFingerNumbers={showFingerNumbers}
                    isPlaying={isPlaying}
                  />
                );
              });
            })}
          </div>

          {/* Per-note Kassia contact melt flares aligned directly on the glacial hit seam */}
          {kassiaIceFire &&
            contactFlares.map((flare) => (
              <div
                key={`flare-${flare.midi}`}
                aria-hidden="true"
                style={{
                  left: `${flare.leftPct}%`,
                  width: `${flare.widthPct}%`,
                  opacity: flare.intensity
                }}
                className="pointer-events-none absolute bottom-0 h-8 z-30 overflow-visible"
              >
                {/* Smoky slate-grey & pale ice-blue frost halo blooming upward */}
                <span
                  className="kassia-ice-flare absolute bottom-0 block rounded-t-full"
                  style={{
                    left: flare.isBlack ? '-30%' : '-38%',
                    right: flare.isBlack ? '-30%' : '-38%',
                    height: flare.isBlack ? '24px' : '28px',
                    background:
                      'radial-gradient(ellipse at 50% 100%, rgba(248, 250, 252, 0.86) 0%, rgba(186, 230, 253, 0.54) 34%, rgba(148, 163, 184, 0.28) 65%, rgba(71, 85, 105, 0) 100%)'
                  }}
                />
                {/* Delicate rising silver-ice contact wisp bridging the bar to the fire canvas */}
                <span
                  className="kassia-ice-flare absolute bottom-[2px] block rounded-t-full"
                  style={{
                    left: flare.isBlack ? '8%' : '12%',
                    right: flare.isBlack ? '8%' : '12%',
                    height: flare.isBlack ? '16px' : '20px',
                    background:
                      'linear-gradient(0deg, rgba(255, 255, 255, 0.85) 0%, rgba(224, 242, 254, 0.45) 45%, rgba(148, 163, 184, 0) 100%)',
                    filter: 'blur(1.5px)'
                  }}
                />
                {/* Incandescent silver-white core flare directly on the hit seam */}
                <span
                  className="absolute bottom-0 block h-[7px] rounded-full"
                  style={{
                    left: '-8%',
                    right: '-8%',
                    background:
                      'radial-gradient(ellipse at 50% 80%, #ffffff 0%, #e0f2fe 48%, rgba(186, 230, 253, 0.52) 78%, rgba(148, 163, 184, 0) 100%)',
                    boxShadow: flare.isHit
                      ? '0 0 12px rgba(255, 255, 255, 0.95), 0 -3px 16px rgba(186, 230, 253, 0.85), 0 0 18px rgba(52, 211, 153, 0.45)'
                      : '0 0 12px rgba(255, 255, 255, 0.95), 0 -3px 16px rgba(186, 230, 253, 0.82), 0 -5px 22px rgba(148, 163, 184, 0.55)'
                  }}
                />
              </div>
            ))}
        </div>
      </div>

      {/* Hit Zone Bar: Glacial Silver-Ice Seam (Kassia) or Original Rainbow Strip */}
      {kassiaIceFire ? (
        <div
          aria-hidden="true"
          className={`kassia-hit-seam pointer-events-none absolute left-0 right-0 bottom-0 h-2 z-20 ${
            contactFlares.length > 0 ? 'kassia-hit-seam-active' : ''
          }`}
        />
      ) : (
        <div
          className="absolute left-0 right-0 bottom-0 h-2.5 z-20"
          style={{
            background:
              'linear-gradient(90deg, #c084fc 0%, #f472b6 36%, #fbbf24 70%, #34d399 100%)',
            boxShadow: '0 0 18px rgba(244, 114, 182, 0.72)'
          }}
        />
      )}
    </div>
  );
});
