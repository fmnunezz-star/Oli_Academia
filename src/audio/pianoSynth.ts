import { midiToFrequency } from '../music/noteUtils';

/**
 * Warm Web Audio Piano Synthesizer + Metronome + Kid-Friendly Festive & Cat Chimes.
 * Carefully designed for iPad Safari:
 * - Supports webkitAudioContext fallback
 * - Unlocks AudioContext cleanly inside any touch/click gesture
 * - Tracks `lastOutputTime` so the microphone listener can briefly blank self-sound
 * - Live hit sparkles stay strictly > 2500 Hz (above detectPitch maxFreq 2200 Hz)
 *   so they never trigger false pitch detections while the mic is active.
 */
class PianoSynthEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private lastOutputUntil = 0;
  private festiveTimers: Set<number> = new Set();

  private scheduleFestive(fn: () => void, delayMs: number): void {
    const id = window.setTimeout(() => {
      this.festiveTimers.delete(id);
      fn();
    }, delayMs);
    this.festiveTimers.add(id);
  }

  /**
   * Cancels any pending scheduled festive arpeggio/meow timeouts (e.g. when user taps
   * Replay or Next quickly so pending sounds never fire after the mic resumes).
   */
  public stopFestiveEffects(): void {
    for (const id of this.festiveTimers) {
      window.clearTimeout(id);
    }
    this.festiveTimers.clear();
  }

  private ensureContext(): AudioContext {
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = 0.55;
      this.masterGain.connect(this.ctx.destination);
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  public unlock(): AudioContext {
    const ctx = this.ensureContext();
    // Silent 1-sample buffer unlock trick for older iOS/iPadOS Safari
    try {
      const buf = ctx.createBuffer(1, 1, ctx.sampleRate);
      const src = ctx.createBufferSource();
      src.buffer = buf;
      src.connect(ctx.destination);
      src.start(0);
    } catch {
      // ignore
    }
    return ctx;
  }

  public isRecentlyPlayingSound(): boolean {
    return performance.now() < this.lastOutputUntil;
  }

  public markAudioOutput(durationMs: number) {
    this.lastOutputUntil = Math.max(this.lastOutputUntil, performance.now() + durationMs);
  }

  /**
   * Play a warm electric/acoustic-style piano tone with soft harmonics & natural decay.
   */
  public playNote(midi: number, durationSec = 0.85, velocity = 0.65, blankMic = false) {
    const ctx = this.ensureContext();
    if (!this.masterGain) return;

    const now = ctx.currentTime;
    const freq = midiToFrequency(midi);

    const noteGain = ctx.createGain();
    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(Math.min(7000, freq * 6.5), now);
    filter.frequency.exponentialRampToValueAtTime(Math.max(400, freq * 2.1), now + durationSec);

    // Warm layered oscillators (fundamental + 2nd + soft 3rd harmonic)
    const osc1 = ctx.createOscillator();
    osc1.type = 'triangle';
    osc1.frequency.setValueAtTime(freq, now);

    const osc2 = ctx.createOscillator();
    osc2.type = 'sine';
    osc2.frequency.setValueAtTime(freq * 2, now);
    const g2 = ctx.createGain();
    g2.gain.value = 0.24;

    const osc3 = ctx.createOscillator();
    osc3.type = 'sine';
    osc3.frequency.setValueAtTime(freq * 3, now);
    const g3 = ctx.createGain();
    g3.gain.value = 0.08;

    osc1.connect(filter);
    osc2.connect(g2);
    g2.connect(filter);
    osc3.connect(g3);
    g3.connect(filter);
    filter.connect(noteGain);
    noteGain.connect(this.masterGain);

    const peak = Math.max(0.05, Math.min(1, velocity)) * 0.48;
    noteGain.gain.setValueAtTime(0.0001, now);
    noteGain.gain.linearRampToValueAtTime(peak, now + 0.012);
    noteGain.gain.exponentialRampToValueAtTime(peak * 0.45, now + 0.14);
    noteGain.gain.exponentialRampToValueAtTime(0.0008, now + durationSec + 0.18);

    osc1.start(now);
    osc2.start(now);
    osc3.start(now);

    const stopAt = now + durationSec + 0.22;
    osc1.stop(stopAt);
    osc2.stop(stopAt);
    osc3.stop(stopAt);

    if (blankMic) {
      this.markAudioOutput(Math.min(500, durationSec * 1000));
    }
  }

  public playChord(midis: number[], durationSec = 0.9, velocity = 0.55, blankMic = false) {
    const perNoteVel = velocity / Math.sqrt(Math.max(1, midis.length));
    for (const m of midis) {
      this.playNote(m, durationSec, perNoteVel, blankMic);
    }
  }

  /**
   * Subtle crisp woodblock metronome click (accented on beat 1).
   */
  public playMetronomeClick(accent = false) {
    const ctx = this.ensureContext();
    if (!this.masterGain) return;
    const now = ctx.currentTime;

    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(accent ? 1320 : 880, now);
    osc.frequency.exponentialRampToValueAtTime(accent ? 700 : 520, now + 0.035);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(accent ? 0.26 : 0.16, now + 0.004);
    gain.gain.exponentialRampToValueAtTime(0.0008, now + 0.05);

    osc.connect(gain);
    gain.connect(this.masterGain);
    osc.start(now);
    osc.stop(now + 0.06);
  }

  /**
   * Very gentle sparkle sound when hitting a note in live play.
   * Strictly > 2500 Hz (above detectPitch maxFreq 2200 Hz), <= 140 ms, soft gain,
   * and NO blankMic so it never interrupts real-piano pitch tracking.
   */
  public playSuccessSparkle(streak = 1, enabled = true) {
    if (!enabled) return;
    const ctx = this.ensureContext();
    if (!this.masterGain) return;
    const now = ctx.currentTime;

    // Gentle upward shimmer with streak, always staying in 2637 Hz .. 3520 Hz range
    const streakStep = Math.min(6, Math.max(0, streak - 1));
    const startFreq = 2637 + streakStep * 85; // E7 upward (>2500 Hz)
    const endFreq = Math.min(3951, startFreq * 1.18);

    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(startFreq, now);
    osc.frequency.exponentialRampToValueAtTime(endFreq, now + 0.085);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(0.1, now + 0.008);
    gain.gain.exponentialRampToValueAtTime(0.0008, now + 0.115);

    osc.connect(gain);
    gain.connect(this.masterGain);
    osc.start(now);
    osc.stop(now + 0.125);

    // Extra tiny crystalline ping on streak milestones (x5, x10, x15...), still >3100 Hz & <=140ms total
    if (streak >= 5 && streak % 5 === 0) {
      const osc2 = ctx.createOscillator();
      const gain2 = ctx.createGain();
      osc2.type = 'sine';
      osc2.frequency.setValueAtTime(3136, now + 0.055); // G7
      osc2.frequency.exponentialRampToValueAtTime(3951, now + 0.13); // B7

      gain2.gain.setValueAtTime(0.0001, now + 0.055);
      gain2.gain.linearRampToValueAtTime(0.085, now + 0.065);
      gain2.gain.exponentialRampToValueAtTime(0.0008, now + 0.138);

      osc2.connect(gain2);
      gain2.connect(this.masterGain);
      osc2.start(now + 0.055);
      osc2.stop(now + 0.14);
    }
  }

  /**
   * Ascending bell ding synchronized with sequential star pops in CelebrationOverlay.
   * NOTE: Call only outside active microphone note listening.
   */
  public playStarDing(star: 1 | 2 | 3, enabled = true) {
    if (!enabled) return;
    const ctx = this.ensureContext();
    if (!this.masterGain) return;
    const now = ctx.currentTime;

    const baseFreqs: Record<1 | 2 | 3, number> = {
      1: 1046.5, // C6
      2: 1318.5, // E6
      3: 1568.0 // G6
    };
    const freq = baseFreqs[star];

    const osc = ctx.createOscillator();
    const harmonic = ctx.createOscillator();
    const gain = ctx.createGain();
    const hGain = ctx.createGain();

    osc.type = 'triangle';
    osc.frequency.setValueAtTime(freq, now);

    harmonic.type = 'sine';
    harmonic.frequency.setValueAtTime(freq * 2, now);
    hGain.gain.value = star === 3 ? 0.28 : 0.18;

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(0.24, now + 0.01);
    gain.gain.exponentialRampToValueAtTime(0.0008, now + (star === 3 ? 0.55 : 0.38));

    osc.connect(gain);
    harmonic.connect(hGain);
    hGain.connect(gain);
    gain.connect(this.masterGain);

    osc.start(now);
    harmonic.start(now);
    osc.stop(now + 0.58);
    harmonic.stop(now + 0.58);
  }

  /**
   * Cheerful two-note chime for earning Pescaditos (coins).
   * NOTE: Call only outside active microphone note listening.
   */
  public playCoinChime(enabled = true) {
    if (!enabled) return;
    const ctx = this.ensureContext();
    if (!this.masterGain) return;
    const now = ctx.currentTime;

    const tones = [
      { freq: 987.77, start: 0, dur: 0.11 }, // B5
      { freq: 1318.51, start: 0.085, dur: 0.24 } // E6
    ];

    for (const t of tones) {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(t.freq, now + t.start);

      gain.gain.setValueAtTime(0.0001, now + t.start);
      gain.gain.linearRampToValueAtTime(0.2, now + t.start + 0.008);
      gain.gain.exponentialRampToValueAtTime(0.0008, now + t.start + t.dur);

      osc.connect(gain);
      gain.connect(this.masterGain);
      osc.start(now + t.start);
      osc.stop(now + t.start + t.dur + 0.02);
    }
  }

  /**
   * Magical ascending sparkle flourish when adopting a cat or unlocking a reward.
   * NOTE: Call only outside active microphone note listening.
   */
  public playUnlockSparkle(enabled = true) {
    if (!enabled) return;
    const notes = [79, 83, 86, 91, 95]; // G5 B5 D6 G6 B6
    notes.forEach((midi, idx) => {
      this.scheduleFestive(() => {
        this.playNote(midi, 0.42, 0.42, false);
      }, idx * 55);
    });
  }

  /**
   * Cute 100% Web Audio synthesized cat meow-chime or cozy purr (zero external MP3s).
   * Marks audio output duration so the microphone listener briefly blanks self-sound
   * if petted while the mic is active (e.g. in FreePlayStage).
   */
  public playCatPurrOrMeow(kind: 'meow' | 'purr' = 'meow', enabled = true) {
    if (!enabled) return;
    const ctx = this.ensureContext();
    if (!this.masterGain) return;
    this.markAudioOutput(kind === 'purr' ? 520 : 380);
    const now = ctx.currentTime;

    if (kind === 'purr') {
      const carrier = ctx.createOscillator();
      const lfo = ctx.createOscillator();
      const lfoDepth = ctx.createGain();
      const purrGain = ctx.createGain();
      const filter = ctx.createBiquadFilter();

      carrier.type = 'sine';
      carrier.frequency.setValueAtTime(112, now);

      lfo.type = 'sine';
      lfo.frequency.setValueAtTime(24, now);
      lfoDepth.gain.value = 0.065;

      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(320, now);

      purrGain.gain.setValueAtTime(0.0001, now);
      purrGain.gain.linearRampToValueAtTime(0.14, now + 0.08);
      purrGain.gain.setValueAtTime(0.14, now + 0.3);
      purrGain.gain.exponentialRampToValueAtTime(0.0008, now + 0.46);

      lfo.connect(lfoDepth);
      lfoDepth.connect(purrGain.gain);

      carrier.connect(filter);
      filter.connect(purrGain);
      purrGain.connect(this.masterGain);

      carrier.start(now);
      lfo.start(now);
      carrier.stop(now + 0.48);
      lfo.stop(now + 0.48);
      return;
    }

    // Sweet musical kitten "meow-chime" with smooth pitch contour + formant filter
    const osc = ctx.createOscillator();
    const overtone = ctx.createOscillator();
    const overtoneGain = ctx.createGain();
    const formant = ctx.createBiquadFilter();
    const env = ctx.createGain();

    osc.type = 'triangle';
    osc.frequency.setValueAtTime(640, now);
    osc.frequency.exponentialRampToValueAtTime(980, now + 0.11);
    osc.frequency.exponentialRampToValueAtTime(760, now + 0.27);

    overtone.type = 'sine';
    overtone.frequency.setValueAtTime(1280, now);
    overtone.frequency.exponentialRampToValueAtTime(1960, now + 0.11);
    overtone.frequency.exponentialRampToValueAtTime(1520, now + 0.27);
    overtoneGain.gain.value = 0.22;

    formant.type = 'bandpass';
    formant.frequency.setValueAtTime(1250, now);
    formant.Q.value = 1.6;

    env.gain.setValueAtTime(0.0001, now);
    env.gain.linearRampToValueAtTime(0.26, now + 0.04);
    env.gain.exponentialRampToValueAtTime(0.16, now + 0.16);
    env.gain.exponentialRampToValueAtTime(0.0008, now + 0.3);

    osc.connect(formant);
    overtone.connect(overtoneGain);
    overtoneGain.connect(formant);
    formant.connect(env);
    env.connect(this.masterGain);

    osc.start(now);
    overtone.start(now);
    osc.stop(now + 0.32);
    overtone.stop(now + 0.32);
  }

  /**
   * Celebratory arpeggio fanfare scaled to 1, 2, or 3 stars when Olivia finishes a lesson!
   * NOTE: Call only outside active microphone note listening.
   */
  public playCelebrationFanfare(stars: 1 | 2 | 3 = 3, enabled = true) {
    if (!enabled) return;
    this.stopFestiveEffects();

    if (stars === 1) {
      // Warm, encouraging cadence
      const notes = [60, 64, 67, 72]; // C4 E4 G4 C5
      notes.forEach((m, idx) => {
        this.scheduleFestive(() => {
          this.playNote(m, idx === notes.length - 1 ? 0.75 : 0.45, 0.5, false);
        }, idx * 110);
      });
      return;
    }

    if (stars === 2) {
      // Bright fanfare with resolving chord
      const notes = [60, 64, 67, 72, 76]; // C4 E4 G4 C5 E5
      notes.forEach((m, idx) => {
        this.scheduleFestive(() => {
          this.playNote(m, 0.52, 0.55, false);
        }, idx * 90);
      });
      this.scheduleFestive(() => {
        this.playChord([60, 64, 67, 72], 0.9, 0.55, false);
      }, 480);
      return;
    }

    // 3 stars: Grand festive fanfare + bright chord + crystal bells + cute meow-chime!
    const notes = [60, 64, 67, 71, 72, 76, 79]; // C4 E4 G4 B4 C5 E5 G5
    notes.forEach((m, idx) => {
      this.scheduleFestive(() => {
        this.playNote(m, 0.55, 0.56, false);
      }, idx * 78);
    });
    this.scheduleFestive(() => {
      this.playChord([60, 64, 67, 72, 76], 1.05, 0.62, false);
      this.playStarDing(3, true);
    }, 570);
    this.scheduleFestive(() => {
      this.playCatPurrOrMeow('meow', true);
    }, 920);
  }
}

export const pianoSynth = new PianoSynthEngine();
