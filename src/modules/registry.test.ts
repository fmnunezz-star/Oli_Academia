import { describe, expect, it } from 'vitest';
import { ACADEMY_MODULES, getActiveModules, getModuleById } from './registry';

describe('ACADEMY_MODULES registry', () => {
  it('registers unique module ids', () => {
    const ids = ACADEMY_MODULES.map((m) => m.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it('exposes piano and dibujo as active modules with lazy loaders', () => {
    const active = getActiveModules();
    const activeIds = active.map((m) => m.id);
    expect(activeIds).toContain('piano');
    expect(activeIds).toContain('dibujo');
    for (const mod of active) {
      expect(typeof mod.load).toBe('function');
    }
  });

  it('resolves modules by id and returns undefined for unknown ids', () => {
    expect(getModuleById('piano')?.title).toBe('Piano');
    const dibujo = getModuleById('dibujo');
    expect(dibujo?.title).toBe('Oli Dibuja');
    expect(dibujo?.subtitle.toLowerCase()).toContain('anime');
    expect(dibujo?.description.toLowerCase()).not.toContain('roblox');
    expect(dibujo?.description.toLowerCase()).not.toContain('heartopia');
    expect(getModuleById('espacio')?.status).toBe('coming-soon');
    expect(getModuleById('inexistente')).toBeUndefined();
  });

  it('provides illustrated covers and structured level progress without highlight tags', () => {
    for (const mod of ACADEMY_MODULES) {
      expect(mod.coverImage).toMatch(/^\.\/images\/hub\/.+\.webp$/);
      expect(mod.highlights).toBeUndefined();
    }

    for (const mod of getActiveModules()) {
      expect(typeof mod.getProgress).toBe('function');
      const progress = mod.getProgress!();
      expect(progress).not.toBeNull();
      if (!progress) continue;
      expect(progress.totalLessons).toBeGreaterThan(0);
      expect(progress.starsTotal).toBe(progress.totalLessons * 3);
      expect(progress.levelProgress.length).toBeGreaterThan(0);
      for (const ratio of progress.levelProgress) {
        expect(ratio).toBeGreaterThanOrEqual(0);
        expect(ratio).toBeLessThanOrEqual(1);
      }
    }

    // Oli Dibuja levelProgress should only include active non-empty levels (24), not 16 empty coming-soon placeholders
    const dibujoProgress = getModuleById('dibujo')!.getProgress!();
    expect(dibujoProgress).not.toBeNull();
    expect(dibujoProgress!.levelProgress).toHaveLength(24);
    expect(dibujoProgress!.totalLessons).toBe(254);
  });
});
