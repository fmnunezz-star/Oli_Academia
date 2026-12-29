/**
 * Zero-dependency Web Audio gesture primer so `App.tsx` can synchronously unlock
 * an interactive-latency `AudioContext` inside the user's Hub tap on iPadOS Safari
 * without eagerly bundling `micListener.ts` and `pianoPitchEngine.ts` on initial boot.
 */
let sharedPrimedCtx: AudioContext | null = null;
let activeContextResumeCallback: (() => boolean) | null = null;

export function isAudioContextInactive(ctx: AudioContext | null): boolean {
  if (!ctx) return false;
  const st = ctx.state as string;
  return st === 'suspended' || st === 'interrupted';
}

export function createLowLatencyAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  const AudioCtx =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
  if (!AudioCtx) return null;
  try {
    return new AudioCtx({ latencyHint: 'interactive' });
  } catch {
    try {
      return new AudioCtx();
    } catch {
      return null;
    }
  }
}

/**
 * Registers an optional resume hook for an already-running `PianoMicListener`
 * so subsequent Hub taps resume the active context instead of creating a second one.
 */
export function registerActiveMicContextResumer(cb: (() => boolean) | null): void {
  activeContextResumeCallback = cb;
}

/**
 * Call synchronously inside any top-level user click/tap (such as tapping "Piano"
 * in the Academy Hub) so iPadOS Safari unlocks the AudioContext before lazy chunks mount.
 */
export function primeLowLatencyAudioContext(): void {
  if (typeof window === 'undefined') return;
  if (activeContextResumeCallback && activeContextResumeCallback()) {
    return;
  }
  if (!sharedPrimedCtx || sharedPrimedCtx.state === 'closed') {
    sharedPrimedCtx = createLowLatencyAudioContext();
  }
  if (isAudioContextInactive(sharedPrimedCtx)) {
    sharedPrimedCtx!.resume().catch(() => {});
  }
}

export function resumePrimedAudioContextIfInactive(): void {
  if (isAudioContextInactive(sharedPrimedCtx)) {
    sharedPrimedCtx!.resume().catch(() => {});
  }
}

export function consumePrimedAudioContext(): AudioContext | null {
  const ctx = sharedPrimedCtx;
  sharedPrimedCtx = null;
  if (ctx && ctx.state !== 'closed') {
    return ctx;
  }
  return null;
}
