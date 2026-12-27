import { midiToFrequency } from '../music/noteUtils';

/**
 * Warm Web Audio Piano Synthesizer + Metronome + Kid-Friendly Feedback Chimes.
 * Carefully designed for iPad Safari:
 * - Supports webkitAudioContext fallback
 * - Unlocks AudioContext cleanly inside any touch/click gesture
 * - Tracks `lastOutputTime` so the microphone listener can briefly blank self-sound
 */
class PianoSynthEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private lastOutputUntil = 0;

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
   * Very gentle sparkle sound when hitting a note in Wait Mode (high freq so it won't confuse piano bass/mid).
   */
  public playSuccessSparkle() {
    const ctx = this.ensureContext();
    if (!this.masterGain) return;
    const now = ctx.currentTime;

    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(2637, now); // E7 (above detectPitch maxFreq 2200Hz!)
    osc.frequency.exponentialRampToValueAtTime(3136, now + 0.09);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(0.11, now + 0.008);
    gain.gain.exponentialRampToValueAtTime(0.0008, now + 0.12);

    osc.connect(gain);
    gain.connect(this.masterGain);
    osc.start(now);
    osc.stop(now + 0.14);
  }

  /**
   * Celebratory arpeggio fanfare when Olivia finishes a lesson!
   */
  public playCelebrationFanfare() {
    const notes = [60, 64, 67, 72, 76]; // C4 E4 G4 C5 E5
    notes.forEach((m, idx) => {
      setTimeout(() => {
        this.playNote(m, 0.55, 0.55, false);
      }, idx * 95);
    });
  }
}

export const pianoSynth = new PianoSynthEngine();
