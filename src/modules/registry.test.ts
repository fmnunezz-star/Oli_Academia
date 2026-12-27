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
    expect(getModuleById('dibujo')?.title).toBe('Oli Dibuja');
    expect(getModuleById('espacio')?.status).toBe('coming-soon');
    expect(getModuleById('inexistente')).toBeUndefined();
  });
});
