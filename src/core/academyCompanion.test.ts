import { beforeEach, describe, expect, it } from 'vitest';
import { ECONOMY } from '../modules/piano/data/rewardsCatalog';
import { createDefaultRewards, ensureRewards, loadProfile } from '../modules/piano/data/storage';
import type { UserProfile } from '../modules/piano/types/music';
import {
  applyCurrentAcademyTheme,
  grantDrawingPescaditos,
  loadAcademyCompanion,
  pickDrawingCelebration,
  pickDrawingGreeting,
  pickHubGreeting,
  playCatPetFeedback,
  saveAcademyCompanionProfile
} from './academyCompanion';

function createMemoryStorage() {
  const store = new Map<string, string>();
  return {
    getItem: (key: string) => (store.has(key) ? store.get(key)! : null),
    setItem: (key: string, value: string) => {
      store.set(key, String(value));
    },
    removeItem: (key: string) => {
      store.delete(key);
    },
    clear: () => {
      store.clear();
    }
  };
}

describe('academyCompanion bridge', () => {
  beforeEach(() => {
    Object.defineProperty(globalThis, 'localStorage', {
      value: createMemoryStorage(),
      configurable: true,
      writable: true
    });
  });

  it('loads default Lulú companion snapshot matching default theme on a fresh profile', () => {
    const snap = loadAcademyCompanion();
    const expectedDefaultTheme = createDefaultRewards().equippedThemeId;

    expect(snap.catId).toBe('lulu');
    expect(snap.equippedCat.id).toBe('lulu');
    expect(snap.equippedCat.name).toBe('Lulú');
    expect(snap.accessories).toEqual([]);
    expect(snap.themeId).toBe(expectedDefaultTheme);
    expect(snap.coins).toBe(0);
    expect(snap.canAffordNewItem).toBe(false);
    expect(snap.enableFeedbackSounds).toBe(true);
  });

  it('persists companion changes via saveAcademyCompanionProfile and syncs theme', () => {
    const base = loadProfile();
    const rewards = ensureRewards(base);
    const updated: UserProfile = {
      ...base,
      rewards: {
        ...rewards,
        coins: 80,
        totalCoinsEarned: 80,
        unlockedCats: ['lulu', 'michi'],
        equippedCatId: 'michi',
        unlockedAccessories: ['bow'],
        equippedAccessories: ['bow'],
        unlockedThemes: Array.from(new Set([...rewards.unlockedThemes, 'cerezo-nocturno'])),
        equippedThemeId: 'cerezo-nocturno'
      }
    };

    const saved = saveAcademyCompanionProfile(updated);
    expect(saved.catId).toBe('michi');
    expect(saved.equippedCat.name).toBe('Michi');
    expect(saved.accessories).toEqual(['bow']);
    expect(saved.themeId).toBe('cerezo-nocturno');
    expect(saved.coins).toBe(80);
    expect(saved.canAffordNewItem).toBe(true);

    const reloaded = loadAcademyCompanion();
    expect(reloaded.catId).toBe('michi');
    expect(reloaded.accessories).toEqual(['bow']);
    expect(reloaded.themeId).toBe('cerezo-nocturno');
    expect(applyCurrentAcademyTheme()).toBe('cerezo-nocturno');
  });

  it('grants Pescaditos for first drawing completion and replay, persisting to wallet', () => {
    const first = grantDrawingPescaditos(3, true);
    const expectedFirst =
      ECONOMY.LESSON_BASE_COINS +
      3 * ECONOMY.COINS_PER_STAR +
      ECONOMY.FIRST_COMPLETION_OR_UPGRADE_BONUS;

    expect(first.coinsEarned).toBe(expectedFirst);
    expect(first.totalCoins).toBe(expectedFirst);
    expect(first.breakdown).toHaveLength(3);
    expect(first.canAffordNewItem).toBe(true);

    const afterFirst = loadAcademyCompanion();
    expect(afterFirst.coins).toBe(expectedFirst);
    expect(afterFirst.rewards.totalCoinsEarned).toBe(expectedFirst);

    const replay = grantDrawingPescaditos(2, false);
    const expectedReplay = ECONOMY.LESSON_BASE_COINS + 2 * ECONOMY.COINS_PER_STAR;

    expect(replay.coinsEarned).toBe(expectedReplay);
    expect(replay.totalCoins).toBe(expectedFirst + expectedReplay);
    expect(replay.breakdown).toHaveLength(2);

    const afterReplay = loadAcademyCompanion();
    expect(afterReplay.coins).toBe(expectedFirst + expectedReplay);
    expect(afterReplay.rewards.totalCoinsEarned).toBe(expectedFirst + expectedReplay);
  });

  it('clamps star counts to 1..3 in grantDrawingPescaditos', () => {
    const low = grantDrawingPescaditos(0, false);
    expect(low.coinsEarned).toBe(ECONOMY.LESSON_BASE_COINS + 1 * ECONOMY.COINS_PER_STAR);

    const high = grantDrawingPescaditos(9, false);
    expect(high.coinsEarned).toBe(ECONOMY.LESSON_BASE_COINS + 3 * ECONOMY.COINS_PER_STAR);
    expect(high.totalCoins).toBe(low.coinsEarned + high.coinsEarned);
  });

  it('generates warm Argentine-Spanish phrases for hub, drawing, and celebrations', () => {
    const hub0 = pickHubGreeting('Lulú', 'Olivia', 0);
    const hub1 = pickHubGreeting('Michi', 'Oli', 1);
    const hubNeg = pickHubGreeting('', '', -3);

    expect(hub0).toContain('Lulú');
    expect(hub0).toContain('Olivia');
    expect(hub1).toContain('Michi');
    expect(hub1).toContain('Oli');
    expect(hub1).not.toBe(hub0);
    expect(hubNeg).toContain('Lulú');
    expect(hubNeg).toContain('Oli');

    const draw0 = pickDrawingGreeting('Luna', 'Olivia', 0);
    const draw1 = pickDrawingGreeting('Luna', 'Olivia', 1);
    expect(draw0).toContain('Luna');
    expect(draw0).toContain('Olivia');
    expect(draw1).not.toBe(draw0);

    const cel1 = pickDrawingCelebration('Mochi', 'Olivia', 1);
    const cel2 = pickDrawingCelebration('Mochi', 'Olivia', 2);
    const cel3 = pickDrawingCelebration('Mochi', 'Olivia', 3);
    expect(cel1).toContain('Mochi');
    expect(cel1).toContain('Olivia');
    expect(cel2).toContain('Mochi');
    expect(cel3).toContain('Mochi');
    expect(new Set([cel1, cel2, cel3]).size).toBe(3);

    // Out-of-range stars clamp cleanly
    expect(pickDrawingCelebration('Mochi', 'Olivia', 0)).toBe(cel1);
    expect(pickDrawingCelebration('Mochi', 'Olivia', 5)).toBe(cel3);
  });

  it('handles playCatPetFeedback safely without AudioContext', () => {
    expect(() => playCatPetFeedback(false, 0)).not.toThrow();
    expect(() => playCatPetFeedback(true, 0)).not.toThrow();
    expect(() => playCatPetFeedback(true, 1)).not.toThrow();
  });
});
