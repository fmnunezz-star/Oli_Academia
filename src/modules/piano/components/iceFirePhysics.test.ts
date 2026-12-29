import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import { buildKeyboardLayout } from '../music/keyboardLayout';
import type { SongStep } from '../types/music';
import {
  DEFAULT_CONTACT_LEAD_BEATS,
  DEFAULT_CONTACT_TRAIL_BEATS,
  DEFAULT_MAX_PARTICLES,
  ICE_FIRE_PALETTES,
  IceFireSystem,
  getFallingContactMidis,
  getKeyProfile
} from './iceFirePhysics';
import { KassiaIceFireCanvas } from './KassiaIceFireCanvas';

/** Deterministic PRNG (Mulberry32) so physics tests are 100% reproducible. */
function createSeededRng(seed = 42): () => number {
  let state = seed >>> 0;
  return () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function makeStep(id: string, beat: number, duration: number, midis: number[]): SongStep {
  return {
    id,
    beat,
    duration,
    notes: midis.map((midi) => ({ midi }))
  };
}

describe('getFallingContactMidis', () => {
  it('returns an empty array when steps are empty', () => {
    expect(getFallingContactMidis([], 0)).toEqual([]);
    expect(getFallingContactMidis([], 4.5)).toEqual([]);
  });

  it('detects notes before, during, and after the hit line using default lead and trail windows', () => {
    const steps: SongStep[] = [makeStep('c4', 2.0, 1.0, [60])];

    // Well before lead window (2.0 - 1.85 = 0.15 > 0.08)
    expect(getFallingContactMidis(steps, 1.85)).toEqual([]);

    // Entering lead window (2.0 - 1.94 = 0.06 <= 0.08)
    expect(getFallingContactMidis(steps, 2.0 - DEFAULT_CONTACT_LEAD_BEATS + 0.01)).toEqual([60]);

    // Directly at onset and mid-sustain
    expect(getFallingContactMidis(steps, 2.0)).toEqual([60]);
    expect(getFallingContactMidis(steps, 2.5)).toEqual([60]);
    expect(getFallingContactMidis(steps, 3.0)).toEqual([60]);

    // Inside trailing window (3.0 - 3.04 = -0.04 >= -0.06)
    expect(getFallingContactMidis(steps, 3.0 + DEFAULT_CONTACT_TRAIL_BEATS - 0.01)).toEqual([60]);

    // Past trailing window
    expect(getFallingContactMidis(steps, 3.0 + DEFAULT_CONTACT_TRAIL_BEATS + 0.05)).toEqual([]);
  });

  it('returns unique MIDI numbers across chords and overlapping polyphonic steps', () => {
    const steps: SongStep[] = [
      makeStep('chord-1', 1.0, 2.0, [48, 60, 64, 67]),
      makeStep('melody-overlap', 1.5, 0.5, [64, 72, 60]),
      makeStep('future', 4.0, 1.0, [76])
    ];

    const midis = getFallingContactMidis(steps, 1.75);
    expect(midis).toEqual([48, 60, 64, 67, 72]);
  });

  it('respects custom leadBeats and trailBeats', () => {
    const steps: SongStep[] = [makeStep('e4', 5.0, 0.5, [64])];

    expect(getFallingContactMidis(steps, 4.75, 0.3, 0.02)).toEqual([64]);
    expect(getFallingContactMidis(steps, 4.75, 0.1, 0.02)).toEqual([]);
    expect(getFallingContactMidis(steps, 5.55, 0.1, 0.02)).toEqual([]);
    expect(getFallingContactMidis(steps, 5.55, 0.1, 0.1)).toEqual([64]);
  });

  it('matches linear scan across 1000 sorted steps with long overlapping bass pedals and handles unsorted/non-finite edge cases', () => {
    const sortedSteps: SongStep[] = [];
    for (let i = 0; i < 1000; i++) {
      const beat = i * 0.5;
      // Every 16th step holds an 8-beat bass pedal note that spans across 16 subsequent treble steps
      if (i % 16 === 0) {
        sortedSteps.push(makeStep(`pedal-${i}`, beat, 8.0, [36 + (i % 12)]));
      }
      sortedSteps.push(makeStep(`mel-${i}`, beat, 0.45, [60 + (i % 24)]));
    }

    for (const testBeat of [-1, 0, 3.75, 124.5, 255.98, 499.9, 520]) {
      const fast = getFallingContactMidis(sortedSteps, testBeat);
      const expected = new Set<number>();
      for (const s of sortedSteps) {
        if (
          s.beat - testBeat <= DEFAULT_CONTACT_LEAD_BEATS &&
          s.beat + s.duration - testBeat >= -DEFAULT_CONTACT_TRAIL_BEATS
        ) {
          for (const n of s.notes) expected.add(n.midi);
        }
      }
      expect(fast, `Mismatch at beat ${testBeat}`).toEqual(Array.from(expected));
    }

    // Unsorted fallback
    const unsortedSteps: SongStep[] = [
      makeStep('late', 10, 1, [72]),
      makeStep('early', 2, 1, [60]),
      makeStep('mid', 5, 2, [64])
    ];
    expect(getFallingContactMidis(unsortedSteps, 2.5)).toEqual([60]);
    expect(getFallingContactMidis(unsortedSteps, 6.0)).toEqual([64]);
    expect(getFallingContactMidis(unsortedSteps, Number.NaN)).toEqual([]);
    expect(getFallingContactMidis(unsortedSteps, Number.POSITIVE_INFINITY)).toEqual([]);
  });
});

describe('IceFireSystem strike bursts and sustained emission', () => {
  it('starts idle and spawns all three grey-ice fire layers on a strike burst', () => {
    const system = new IceFireSystem({
      minMidi: 36,
      maxMidi: 84,
      rng: createSeededRng(101)
    });

    expect(system.isIdle()).toBe(true);
    expect(system.particles.length).toBe(0);

    const spawned = system.triggerBurst(60, 1.0, 900, 140);
    expect(spawned).toBeGreaterThan(0);
    expect(system.isIdle()).toBe(false);

    const layers = new Set(system.particles.map((p) => p.layer));
    expect(layers.has('smoke')).toBe(true);
    expect(layers.has('flame')).toBe(true);
    expect(layers.has('ember')).toBe(true);

    // Every particle color comes from its authentic Kassia grey-ice palette
    for (const p of system.particles) {
      const validHexes = ICE_FIRE_PALETTES[p.layer].map((c) => c.hex);
      expect(validHexes).toContain(p.color);
    }

    // Contact flare spiked on strike
    const flares = system.getFlares();
    expect(flares).toHaveLength(1);
    expect(flares[0].midi).toBe(60);
    expect(flares[0].strikeFlash).toBeGreaterThan(0.5);
  });

  it('ignores out-of-range MIDI keys cleanly', () => {
    const system = new IceFireSystem({
      minMidi: 48,
      maxMidi: 72,
      rng: createSeededRng(7)
    });

    expect(system.triggerBurst(36)).toBe(0);
    expect(system.triggerBurst(84)).toBe(0);
    expect(system.setActiveMidis([36, 90])).toEqual([]);
    expect(system.isIdle()).toBe(true);
  });

  it('triggers a burst once on key onset and sustains living fire while held', () => {
    const system = new IceFireSystem({
      minMidi: 36,
      maxMidi: 84,
      rng: createSeededRng(202)
    });

    const newlyActivated = system.setActiveMidis([60]);
    expect(newlyActivated).toEqual([60]);
    const initialCount = system.particles.length;
    expect(initialCount).toBeGreaterThan(0);

    // Re-passing the same active key must not re-fire the strike burst
    const repeated = system.setActiveMidis([60]);
    expect(repeated).toEqual([]);
    expect(system.particles.length).toBe(initialCount);

    // Advance 0.6s at 60fps: continuous emission sustains all 3 layers & particles rise upward
    for (let i = 0; i < 36; i++) {
      system.step(1 / 60, 900, 140);
    }

    expect(system.isIdle()).toBe(false);
    const layers = new Set(system.particles.map((p) => p.layer));
    expect(layers.has('smoke')).toBe(true);
    expect(layers.has('flame')).toBe(true);
    expect(layers.has('ember')).toBe(true);

    const maxElevation = Math.max(...system.particles.map((p) => p.yPx));
    expect(maxElevation).toBeGreaterThan(25);

    const flare = system.getFlares().find((f) => f.midi === 60);
    expect(flare?.energy).toBeGreaterThan(0.95);
  });

  it('scales emission and intensity across subtle, normal, and dramatic presets', () => {
    const runPreset = (intensity: 'subtle' | 'normal' | 'dramatic') => {
      const system = new IceFireSystem({
        minMidi: 36,
        maxMidi: 84,
        intensity,
        rng: createSeededRng(303)
      });
      system.setActiveMidis([60, 64]);
      for (let i = 0; i < 24; i++) {
        system.step(1 / 60, 900, 140);
      }
      return system.particles.length;
    };

    const subtleCount = runPreset('subtle');
    const normalCount = runPreset('normal');
    const dramaticCount = runPreset('dramatic');

    expect(subtleCount).toBeGreaterThan(0);
    expect(subtleCount).toBeLessThan(normalCount);
    expect(normalCount).toBeLessThan(dramaticCount);
  });
});

describe('IceFireSystem aging, fade to idle, and particle cap', () => {
  it('ages, fades, and returns cleanly to isIdle() after keys are released', () => {
    const system = new IceFireSystem({
      minMidi: 36,
      maxMidi: 84,
      rng: createSeededRng(404)
    });

    system.setActiveMidis([60, 64, 67]);
    for (let i = 0; i < 20; i++) {
      system.step(1 / 60, 900, 140);
    }
    expect(system.isIdle()).toBe(false);
    expect(system.particles.length).toBeGreaterThan(15);

    // Release all keys
    system.setActiveMidis([]);
    expect(system.isIdle()).toBe(false);

    // Step 2.5 seconds -> all particles expire and contact flares decay to idle
    for (let i = 0; i < 150; i++) {
      system.step(1 / 60, 900, 140);
    }

    expect(system.particles.length).toBe(0);
    expect(system.getFlares()).toHaveLength(0);
    expect(system.isIdle()).toBe(true);
  });

  it('supports reducedMotion stepping without spawning particles while smoothly decaying flares to idle', () => {
    const system = new IceFireSystem({
      minMidi: 36,
      maxMidi: 84,
      rng: createSeededRng(405)
    });

    system.setActiveMidis([60], { reducedMotion: true });
    expect(system.particles.length).toBe(0);
    expect(system.getFlares()).toHaveLength(1);
    expect(system.isIdle()).toBe(false);

    system.step(0.2, 900, 140, { reducedMotion: true });
    expect(system.particles.length).toBe(0);
    expect(system.getFlares()[0].energy).toBeGreaterThan(0.8);

    system.setActiveMidis([], { reducedMotion: true });
    system.step(2.0, 900, 140, { reducedMotion: true });
    expect(system.isIdle()).toBe(true);
  });

  it('strictly enforces the hard particle cap under dense chords and rapid strike bursts', () => {
    const denseChord = [36, 40, 43, 48, 52, 55, 60, 64, 67, 72, 76, 79];

    // Test default cap (~380)
    const defaultSystem = new IceFireSystem({
      minMidi: 36,
      maxMidi: 84,
      intensity: 'dramatic',
      rng: createSeededRng(505)
    });
    defaultSystem.setActiveMidis(denseChord);
    for (let frame = 0; frame < 90; frame++) {
      if (frame % 10 === 0) {
        for (const midi of denseChord) {
          defaultSystem.triggerBurst(midi, 1.2, 1024, 150);
        }
      }
      defaultSystem.step(1 / 60, 1024, 150);
      expect(defaultSystem.particles.length).toBeLessThanOrEqual(DEFAULT_MAX_PARTICLES);
    }
    expect(defaultSystem.particles.length).toBeGreaterThan(DEFAULT_MAX_PARTICLES * 0.7);

    // Test custom strict cap
    const customCap = 64;
    const cappedSystem = new IceFireSystem({
      minMidi: 36,
      maxMidi: 84,
      maxParticles: customCap,
      intensity: 'dramatic',
      rng: createSeededRng(506)
    });
    cappedSystem.setActiveMidis(denseChord);
    for (let frame = 0; frame < 60; frame++) {
      cappedSystem.triggerBurst(denseChord[frame % denseChord.length], 1.3, 900, 140);
      cappedSystem.step(1 / 60, 900, 140);
      expect(cappedSystem.particles.length).toBeLessThanOrEqual(customCap);
    }
  });
});

describe('IceFireSystem black-vs-white key positioning and scaling', () => {
  it('aligns particle xNorm with buildKeyboardLayout and scales black keys narrower and sleeker than white keys', () => {
    const layout = buildKeyboardLayout(36, 84);
    const whiteC4 = layout.find((k) => k.midi === 60)!;
    const blackCs4 = layout.find((k) => k.midi === 61)!;

    expect(whiteC4.isBlack).toBe(false);
    expect(blackCs4.isBlack).toBe(true);

    const whiteSys = new IceFireSystem({
      minMidi: 36,
      maxMidi: 84,
      maxParticles: 600,
      rng: createSeededRng(606)
    });
    const blackSys = new IceFireSystem({
      minMidi: 36,
      maxMidi: 84,
      maxParticles: 600,
      rng: createSeededRng(606)
    });

    for (let i = 0; i < 12; i++) {
      whiteSys.triggerBurst(60, 1.0, 900, 140);
      blackSys.triggerBurst(61, 1.0, 900, 140);
    }

    const avg = (values: number[]) => values.reduce((acc, v) => acc + v, 0) / values.length;

    const whiteMeanX = avg(whiteSys.particles.map((p) => p.xNorm));
    const blackMeanX = avg(blackSys.particles.map((p) => p.xNorm));
    expect(Math.abs(whiteMeanX - whiteC4.centerPct / 100)).toBeLessThan(0.006);
    expect(Math.abs(blackMeanX - blackCs4.centerPct / 100)).toBeLessThan(0.006);

    // Every spawned particle starts inside its key's horizontal footprint
    for (const p of whiteSys.particles) {
      expect(p.isBlackKey).toBe(false);
      expect(p.xNorm).toBeGreaterThanOrEqual(whiteC4.leftPct / 100);
      expect(p.xNorm).toBeLessThanOrEqual((whiteC4.leftPct + whiteC4.widthPct) / 100);
    }
    for (const p of blackSys.particles) {
      expect(p.isBlackKey).toBe(true);
      expect(p.xNorm).toBeGreaterThanOrEqual(blackCs4.leftPct / 100);
      expect(p.xNorm).toBeLessThanOrEqual((blackCs4.leftPct + blackCs4.widthPct) / 100);
    }

    // Black key flames are narrower in horizontal spread, smaller in radius, and slightly lighter in emission
    const whiteSpread = Math.max(...whiteSys.particles.map((p) => p.xNorm)) - Math.min(...whiteSys.particles.map((p) => p.xNorm));
    const blackSpread = Math.max(...blackSys.particles.map((p) => p.xNorm)) - Math.min(...blackSys.particles.map((p) => p.xNorm));
    expect(blackSpread).toBeLessThan(whiteSpread);

    const whiteFlameRadius = avg(whiteSys.particles.filter((p) => p.layer === 'flame').map((p) => p.startRadius));
    const blackFlameRadius = avg(blackSys.particles.filter((p) => p.layer === 'flame').map((p) => p.startRadius));
    expect(blackFlameRadius).toBeLessThan(whiteFlameRadius);

    expect(getKeyProfile(true).emissionScale).toBeLessThan(getKeyProfile(false).emissionScale);
    expect(blackSys.particles.length).toBeLessThan(whiteSys.particles.length);
  });

  it('recomputes layout and prunes out-of-range keys cleanly on setRange()', () => {
    const system = new IceFireSystem({
      minMidi: 36,
      maxMidi: 84,
      rng: createSeededRng(707)
    });

    system.setActiveMidis([36, 60]);
    expect(system.getActiveMidis()).toEqual([36, 60]);

    // Zoom in to 48..72 -> MIDI 36 is now outside range and C4 shifts geometry
    system.setRange(48, 72);
    expect(system.getActiveMidis()).toEqual([60]);
    expect(system.getKeyRect(36)).toBeUndefined();

    const zoomedLayout = buildKeyboardLayout(48, 72);
    const zoomedC4 = zoomedLayout.find((k) => k.midi === 60)!;
    const flareC4 = system.getFlares().find((f) => f.midi === 60)!;
    expect(flareC4.centerNorm).toBeCloseTo(zoomedC4.centerPct / 100, 6);
  });
});

describe('KassiaIceFireCanvas SSR safety', () => {
  it('returns empty markup when enabled is false and renders an aligned pointer-events-none canvas when enabled', () => {
    const disabledHtml = renderToStaticMarkup(
      React.createElement(KassiaIceFireCanvas, {
        minMidi: 36,
        maxMidi: 84,
        activeMidis: [60],
        enabled: false
      })
    );
    expect(disabledHtml).toBe('');

    const enabledHtml = renderToStaticMarkup(
      React.createElement(KassiaIceFireCanvas, {
        minMidi: 36,
        maxMidi: 84,
        activeMidis: [60, 64],
        burstNotes: { 60: 1 },
        intensity: 'normal'
      })
    );
    expect(enabledHtml).toContain('<canvas');
    expect(enabledHtml).toContain('pointer-events-none');
    expect(enabledHtml).toContain('inset-x-1.5');
    expect(enabledHtml).toContain('aria-hidden="true"');
  });
});
