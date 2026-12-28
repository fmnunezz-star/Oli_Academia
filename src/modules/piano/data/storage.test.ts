import { beforeEach, describe, expect, it } from 'vitest';
import { ALL_LESSONS } from './curriculum';
import { ECONOMY, KEY_EFFECTS_CATALOG, KEY_EFFECT_MAP, THEMES } from './rewardsCatalog';
import {
  canAffordAnyLockedItem,
  computeBadges,
  DEFAULT_NOISE_FLOOR,
  DEFAULT_PROFILE,
  ensureRewards,
  equipRewardItem,
  loadProfile,
  recordFreePlayVisit,
  recordGameResult,
  recordLessonResultWithRewards,
  recordTheoryCompletedWithRewards,
  saveProfile,
  toggleAccessory,
  unlockRewardItem
} from './storage';
import { UserProfile } from '../types/music';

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

describe('storage rewards & gamification system', () => {
  beforeEach(() => {
    Object.defineProperty(globalThis, 'localStorage', {
      value: createMemoryStorage(),
      configurable: true,
      writable: true
    });
  });

  it('initializes a fresh profile with Lulú, Noche de Estrellas (plus free Océano Zafiro), sparkles, and 14 total badges', () => {
    const profile = loadProfile('2026-12-27');
    const rewards = ensureRewards(profile, '2026-12-27');

    expect(rewards.coins).toBe(0);
    expect(rewards.equippedCatId).toBe('lulu');
    expect(rewards.unlockedCats).toEqual(['lulu']);
    expect(rewards.equippedThemeId).toBe('noche-estrellas');
    expect(rewards.unlockedThemes).toEqual(['noche-estrellas', 'oceano-zafiro']);
    expect(rewards.darkDefaultMigrated).toBe(true);
    expect(rewards.equippedEffectId).toBe('sparkles');
    expect(rewards.unlockedEffects).toEqual(['sparkles', 'ice-fire']);
    expect(profile.settings.kassiaIceFire).toBe(true);
    expect(KEY_EFFECT_MAP['ice-fire']?.price).toBe(0);
    expect(KEY_EFFECTS_CATALOG.some((eff) => eff.id === 'ice-fire')).toBe(true);
    expect(rewards.dailyGoal.date).toBe('2026-12-27');
    expect(canAffordAnyLockedItem(profile)).toBe(false);
    expect(THEMES).toHaveLength(5);
    expect(THEMES.every((t) => t.isDark)).toBe(true);

    const badges = computeBadges(profile);
    expect(badges).toHaveLength(14);
    expect(badges.every((b) => !b.unlocked)).toBe(true);
  });

  it('migrates removed legacy light themes to equivalent dark themes while preserving custom dark choices', () => {
    // Case 1: Saved profile using old default lila-sueno
    const oldDefaultProfile = {
      ...DEFAULT_PROFILE,
      rewards: {
        ...DEFAULT_PROFILE.rewards!,
        unlockedThemes: ['lila-sueno'],
        equippedThemeId: 'lila-sueno',
        darkDefaultMigrated: undefined
      }
    } as unknown as UserProfile;
    localStorage.setItem('simply-olivia-profile-v1', JSON.stringify(oldDefaultProfile));

    const migrated = loadProfile('2026-12-27');
    expect(migrated.rewards?.equippedThemeId).toBe('noche-estrellas');
    expect(migrated.rewards?.unlockedThemes).toEqual(['noche-estrellas', 'oceano-zafiro']);
    expect(migrated.rewards?.darkDefaultMigrated).toBe(true);

    // Switching to another free dark theme persists across reloads
    const switchedDark = equipRewardItem(migrated, 'theme', 'oceano-zafiro');
    expect(switchedDark.rewards?.equippedThemeId).toBe('oceano-zafiro');
    const reloaded = loadProfile('2026-12-27');
    expect(reloaded.rewards?.equippedThemeId).toBe('oceano-zafiro');

    // Case 2: Saved profile with removed paid light theme (frutilla-pastel) maps to cerezo-nocturno
    const legacyPaidProfile = {
      ...DEFAULT_PROFILE,
      rewards: {
        ...DEFAULT_PROFILE.rewards!,
        unlockedThemes: ['lila-sueno', 'frutilla-pastel', 'menta-durazno', 'arcoiris-michi'],
        equippedThemeId: 'frutilla-pastel',
        darkDefaultMigrated: true
      }
    } as unknown as UserProfile;
    localStorage.setItem('simply-olivia-profile-v1', JSON.stringify(legacyPaidProfile));

    const preserved = loadProfile('2026-12-27');
    expect(preserved.rewards?.equippedThemeId).toBe('cerezo-nocturno');
    expect(preserved.rewards?.unlockedThemes).toEqual([
      'noche-estrellas',
      'oceano-zafiro',
      'cerezo-nocturno',
      'bosque-aurora',
      'noche-dorada'
    ]);
    expect(preserved.rewards?.darkDefaultMigrated).toBe(true);
  });

  it('migrates legacy v1 profile with retroactive Pescaditos chest once without double-granting', () => {
    const legacyV1: Omit<UserProfile, 'rewards'> = {
      settings: DEFAULT_PROFILE.settings,
      progress: {
        'n1-do-central': {
          lessonId: 'n1-do-central',
          stars: 3,
          bestAccuracy: 98,
          bestStreak: 8,
          completions: 2,
          lastPlayedAt: '2026-12-20T10:00:00.000Z'
        },
        'n1-do-re-mi': {
          lessonId: 'n1-do-re-mi',
          stars: 2,
          bestAccuracy: 85,
          bestStreak: 4,
          completions: 1,
          lastPlayedAt: '2026-12-21T10:00:00.000Z'
        }
      },
      completedTheoryIds: ['nivel-1'],
      totalPracticeSeconds: 240,
      totalNotesHit: 40,
      streakDays: 2,
      lastPracticeDate: '2026-12-26',
      gameBestScore: 120,
      customSongs: []
    };

    localStorage.setItem('simply-olivia-profile-v1', JSON.stringify(legacyV1));

    const migrated = loadProfile('2026-12-27');
    const expectedRetroCoins = 5 * 8 + 1 * ECONOMY.THEORY_FIRST_COMPLETE_COINS + 12; // 40 + 25 + 12 = 77
    expect(migrated.rewards?.coins).toBe(expectedRetroCoins);
    expect(migrated.rewards?.retroactiveBonusGranted).toBe(true);
    expect(migrated.rewards?.celebratedBadgeIds).toContain('primera-leccion');
    expect(migrated.rewards?.celebratedBadgeIds).toContain('primer-ronroneo');
    expect(migrated.rewards?.celebratedBadgeIds).toContain('juego-notas');
    expect(migrated.rewards?.celebratedBadgeIds).toContain('estudiante-academia');
    expect(canAffordAnyLockedItem(migrated)).toBe(true);

    // Loading a second time must NOT re-grant retroactive coins
    const reloaded = loadProfile('2026-12-27');
    expect(reloaded.rewards?.coins).toBe(expectedRetroCoins);
  });

  it('awards Pescaditos, daily goal bonus, and newly unlocked badges on lesson completion', () => {
    const start = loadProfile('2026-12-27');
    const { nextProfile, summary } = recordLessonResultWithRewards(
      start,
      'n1-do-central',
      100,
      6,
      10,
      45,
      '2026-12-27'
    );

    expect(summary.stars).toBe(3);
    expect(summary.previousBestStars).toBe(0);
    expect(summary.isNewRecord).toBe(true);
    expect(summary.dailyGoalJustCompleted).toBe(true);

    const unlockedIds = summary.newlyUnlockedBadges.map((b) => b.id);
    expect(unlockedIds).toContain('primera-leccion');
    expect(unlockedIds).toContain('primer-ronroneo');
    expect(unlockedIds).toContain('estrellita-perfecta');

    // 10 base + 15 (3 stars) + 10 first time + 20 daily goal + 3*15 badges = 100
    expect(summary.coinsEarned).toBe(10 + 15 + 10 + 20 + 45);
    expect(nextProfile.rewards?.coins).toBe(100);
    expect(summary.canAffordNewItem).toBe(true);

    // Replaying same song same day with 2 stars: base 10 + 10 (2 stars) = 20, no duplicate daily goal or badges
    const replay = recordLessonResultWithRewards(
      nextProfile,
      'n1-do-central',
      82,
      4,
      10,
      40,
      '2026-12-27'
    );
    expect(replay.summary.stars).toBe(2);
    expect(replay.summary.isNewRecord).toBe(false);
    expect(replay.summary.dailyGoalJustCompleted).toBe(false);
    expect(replay.summary.newlyUnlockedBadges).toHaveLength(0);
    expect(replay.summary.coinsEarned).toBe(20);
    expect(replay.nextProfile.rewards?.coins).toBe(120);
  });

  it('awards upgrade bonus when improving stars on a lesson', () => {
    const start = loadProfile('2026-12-27');
    const first = recordLessonResultWithRewards(start, 'n1-do-re-mi', 60, 2, 12, 30, '2026-12-27');
    expect(first.summary.stars).toBe(1);

    const improved = recordLessonResultWithRewards(
      first.nextProfile,
      'n1-do-re-mi',
      95,
      4,
      12,
      30,
      '2026-12-27'
    );
    expect(improved.summary.stars).toBe(3);
    expect(improved.summary.previousBestStars).toBe(1);
    expect(improved.summary.isNewRecord).toBe(true);
    expect(improved.summary.coinBreakdown.some((i) => i.label.includes('Subiste'))).toBe(true);
    expect(improved.summary.coinsEarned).toBe(10 + 15 + 10);
  });

  it('tracks Daily Goal across 3 days and unlocks Misión Constante badge', () => {
    let profile = loadProfile('2026-12-27');

    const day1 = recordLessonResultWithRewards(profile, 'n1-do-central', 80, 3, 10, 30, '2026-12-27');
    expect(day1.summary.dailyGoalJustCompleted).toBe(true);
    expect(day1.nextProfile.rewards?.dailyGoal.totalCompletedDays).toBe(1);

    const day2 = recordLessonResultWithRewards(
      day1.nextProfile,
      'n1-do-re-mi',
      85,
      3,
      12,
      30,
      '2026-12-28'
    );
    expect(day2.summary.dailyGoalJustCompleted).toBe(true);
    expect(day2.nextProfile.rewards?.dailyGoal.totalCompletedDays).toBe(2);

    const day3 = recordLessonResultWithRewards(
      day2.nextProfile,
      'n1-subiendo-bajando',
      88,
      3,
      14,
      30,
      '2026-12-29'
    );
    expect(day3.summary.dailyGoalJustCompleted).toBe(true);
    expect(day3.nextProfile.rewards?.dailyGoal.totalCompletedDays).toBe(3);
    expect(day3.summary.newlyUnlockedBadges.map((b) => b.id)).toContain('mision-constante');
    expect(day3.summary.newlyUnlockedBadges.map((b) => b.id)).toContain('racha-3');
  });

  it('unlocks Princesa Do-Re-Mi automatically upon completing Nivel 1 and blocks direct purchase', () => {
    let profile = loadProfile('2026-12-27');
    // Direct purchase of milestone-only cat must be blocked
    const blocked = unlockRewardItem(profile, 'cat', 'princesa');
    expect(blocked.ok).toBe(false);
    expect(blocked.reason).toBe('milestone_only');

    const nivel1Lessons = ALL_LESSONS.filter((l) => l.courseId === 'nivel-1');
    let lastMilestone: string | undefined;

    for (const lesson of nivel1Lessons) {
      const res = recordLessonResultWithRewards(profile, lesson.id, 85, 3, 10, 30, '2026-12-27');
      profile = res.nextProfile;
      if (res.summary.milestoneCatUnlocked) {
        lastMilestone = res.summary.milestoneCatUnlocked;
      }
    }

    expect(lastMilestone).toBe('princesa');
    expect(profile.rewards?.unlockedCats).toContain('princesa');
    expect(computeBadges(profile).find((b) => b.id === 'nivel-1')?.unlocked).toBe(true);
  });

  it('handles purchasing, equipping, accessory slot replacement, and Amiga Felina badge', () => {
    const base = loadProfile('2026-12-27');
    let profile: UserProfile = {
      ...base,
      rewards: {
        ...ensureRewards(base, '2026-12-27'),
        coins: 350
      }
    };

    // Buy head accessory #1: bow (25)
    const buyBow = unlockRewardItem(profile, 'accessory', 'bow');
    expect(buyBow.ok).toBe(true);
    profile = buyBow.nextProfile;
    expect(profile.rewards?.coins).toBe(325);
    expect(profile.rewards?.equippedAccessories).toEqual(['bow']);

    // Buy head accessory #2: crown (60) -> replaces bow in 'head' slot
    const buyCrown = unlockRewardItem(profile, 'accessory', 'crown');
    expect(buyCrown.ok).toBe(true);
    profile = buyCrown.nextProfile;
    expect(profile.rewards?.equippedAccessories).toEqual(['crown']);

    // Buy face, neck, and back accessories -> all combine without colliding!
    profile = unlockRewardItem(profile, 'accessory', 'star-glasses').nextProfile;
    profile = unlockRewardItem(profile, 'accessory', 'bell').nextProfile;
    profile = unlockRewardItem(profile, 'accessory', 'fairy-wings').nextProfile;
    expect(profile.rewards?.equippedAccessories).toEqual([
      'crown',
      'star-glasses',
      'bell',
      'fairy-wings'
    ]);

    // Toggling bow swaps crown out while preserving face/neck/back
    profile = toggleAccessory(profile, 'bow');
    expect(profile.rewards?.equippedAccessories).toEqual([
      'star-glasses',
      'bell',
      'fairy-wings',
      'bow'
    ]);

    // Toggling bow again removes it
    profile = toggleAccessory(profile, 'bow');
    expect(profile.rewards?.equippedAccessories).toEqual(['star-glasses', 'bell', 'fairy-wings']);

    // Adopt Michi (50) -> unlocks Amiga Felina badge (+15 bonus!)
    const coinsBeforeCat = profile.rewards!.coins;
    const adoptMichi = unlockRewardItem(profile, 'cat', 'michi');
    expect(adoptMichi.ok).toBe(true);
    expect(adoptMichi.newlyUnlockedBadges.map((b) => b.id)).toContain('amiga-felina');
    expect(adoptMichi.nextProfile.rewards?.equippedCatId).toBe('michi');
    expect(adoptMichi.nextProfile.rewards?.coins).toBe(
      coinsBeforeCat - 50 + ECONOMY.BADGE_UNLOCK_BONUS
    );

    // Equip Lulú back
    profile = equipRewardItem(adoptMichi.nextProfile, 'cat', 'lulu');
    expect(profile.rewards?.equippedCatId).toBe('lulu');

    // Insufficient coins error check
    const brokeProfile: UserProfile = {
      ...profile,
      rewards: { ...profile.rewards!, coins: 10 }
    };
    const failed = unlockRewardItem(brokeProfile, 'theme', 'cerezo-nocturno');
    expect(failed.ok).toBe(false);
    expect(failed.reason).toBe('insufficient_coins');
  });

  it('rewards NoteGame, Theory completion, and FreePlay visit cleanly', () => {
    let profile = loadProfile('2026-12-27');

    // NoteGame with 150 pts -> base 8 + 10 score + 10 record + 15 badge (juego-notas) = 43
    const gameRes = recordGameResult(profile, 150, 12, 40, '2026-12-27');
    expect(gameRes.summary.isNewRecord).toBe(true);
    expect(gameRes.summary.newlyUnlockedBadges.map((b) => b.id)).toContain('juego-notas');
    expect(gameRes.summary.coinsEarned).toBe(8 + 10 + 10 + 15);
    expect(gameRes.nextProfile.totalNotesHit).toBe(12);
    expect(gameRes.nextProfile.streakDays).toBe(1);
    profile = gameRes.nextProfile;

    // Theory first time -> 25 + 15 (estudiante-academia) = 40; second time -> 0
    const theory1 = recordTheoryCompletedWithRewards(profile, 'nivel-1', '2026-12-27');
    expect(theory1.summary.firstTime).toBe(true);
    expect(theory1.summary.coinsEarned).toBe(25 + 15);
    expect(theory1.summary.newlyUnlockedBadges.map((b) => b.id)).toContain('estudiante-academia');
    profile = theory1.nextProfile;

    const theory2 = recordTheoryCompletedWithRewards(profile, 'nivel-1', '2026-12-27');
    expect(theory2.summary.firstTime).toBe(false);
    expect(theory2.summary.coinsEarned).toBe(0);

    // FreePlay visit unlocks Exploradora Libre (+15) once
    const fp1 = recordFreePlayVisit(profile, '2026-12-27');
    expect(fp1.newlyUnlockedBadges.map((b) => b.id)).toContain('exploradora-libre');
    expect(fp1.coinsEarned).toBe(15);

    const fp2 = recordFreePlayVisit(fp1.nextProfile, '2026-12-27');
    expect(fp2.newlyUnlockedBadges).toHaveLength(0);
    expect(fp2.coinsEarned).toBe(0);
  });

  it('migrates legacy high noiseFloor and ruidoso mic settings once without losing progress or post-migration choices', () => {
    const legacyProfile: UserProfile = {
      ...DEFAULT_PROFILE,
      settings: {
        ...DEFAULT_PROFILE.settings,
        studentName: 'Olivia',
        sensitivity: 'ruidoso',
        noiseFloor: 0.015,
        micTransposeSemitones: -12,
        octaveLenient: true
      },
      progress: {
        'n1-do-central': {
          lessonId: 'n1-do-central',
          stars: 3,
          bestAccuracy: 96,
          bestStreak: 9,
          completions: 3,
          lastPlayedAt: '2026-12-25T10:00:00.000Z'
        }
      },
      totalNotesHit: 75
    };
    localStorage.setItem('simply-olivia-profile-v1', JSON.stringify(legacyProfile));

    const migrated = loadProfile('2026-12-27');
    expect(migrated.settings.noiseFloor).toBe(DEFAULT_NOISE_FLOOR);
    expect(migrated.settings.sensitivity).toBe('normal');
    // Unrelated user settings & progress stay completely intact
    expect(migrated.settings.micTransposeSemitones).toBe(-12);
    expect(migrated.settings.octaveLenient).toBe(true);
    expect(migrated.progress['n1-do-central']?.stars).toBe(3);
    expect(migrated.totalNotesHit).toBe(75);

    // Post-migration explicit choice of 'ruidoso' or custom noiseFloor is preserved across reloads
    const customChoice: UserProfile = {
      ...migrated,
      settings: {
        ...migrated.settings,
        sensitivity: 'ruidoso',
        noiseFloor: 0.0016
      }
    };
    saveProfile(customChoice);
    const reloaded = loadProfile('2026-12-27');
    expect(reloaded.settings.sensitivity).toBe('ruidoso');
    expect(reloaded.settings.noiseFloor).toBe(0.0016);

    // Legacy 'suave' preference is kept while still resetting stale 0.005 noiseFloor
    const legacySuave: UserProfile = {
      ...DEFAULT_PROFILE,
      settings: {
        ...DEFAULT_PROFILE.settings,
        sensitivity: 'suave',
        noiseFloor: 0.005
      }
    };
    localStorage.setItem('simply-olivia-profile-v1', JSON.stringify(legacySuave));
    const migratedSuave = loadProfile('2026-12-27');
    expect(migratedSuave.settings.sensitivity).toBe('suave');
    expect(migratedSuave.settings.noiseFloor).toBe(DEFAULT_NOISE_FLOOR);
  });

  it('defaults kassiaIceFire to true for new and legacy profiles, respects explicit false, and auto-unlocks ice-fire without changing equipped effect', () => {
    // 1. Fresh profile defaults kassiaIceFire to true and unlocks ice-fire for free
    const fresh = loadProfile('2026-12-27');
    expect(fresh.settings.kassiaIceFire).toBe(true);
    expect(fresh.rewards?.unlockedEffects).toContain('ice-fire');
    expect(fresh.rewards?.equippedEffectId).toBe('sparkles');

    // 2. Legacy profile predating kassiaIceFire and ice-fire auto-defaults & auto-unlocks
    const { kassiaIceFire: _omitted, ...legacySettings } = DEFAULT_PROFILE.settings;
    const legacySaved = {
      ...DEFAULT_PROFILE,
      micSettingsVersion: 2,
      settings: legacySettings,
      rewards: {
        ...DEFAULT_PROFILE.rewards!,
        unlockedEffects: ['sparkles', 'paws'],
        equippedEffectId: 'paws'
      }
    };
    localStorage.setItem('simply-olivia-profile-v1', JSON.stringify(legacySaved));

    const migratedLegacy = loadProfile('2026-12-27');
    expect(migratedLegacy.settings.kassiaIceFire).toBe(true);
    expect(migratedLegacy.rewards?.unlockedEffects).toEqual(['sparkles', 'ice-fire', 'paws']);
    // Must preserve the user's chosen equippedEffectId
    expect(migratedLegacy.rewards?.equippedEffectId).toBe('paws');

    // 3. Explicit kassiaIceFire: false is respected across save & reload
    const disabledProfile: UserProfile = {
      ...migratedLegacy,
      settings: {
        ...migratedLegacy.settings,
        kassiaIceFire: false
      }
    };
    saveProfile(disabledProfile);
    const reloadedDisabled = loadProfile('2026-12-27');
    expect(reloadedDisabled.settings.kassiaIceFire).toBe(false);
    expect(reloadedDisabled.rewards?.equippedEffectId).toBe('paws');

    // 4. Equipping the free ice-fire effect works immediately and persists
    const equippedIceFire = equipRewardItem(reloadedDisabled, 'effect', 'ice-fire');
    expect(equippedIceFire.rewards?.equippedEffectId).toBe('ice-fire');
    const reloadedEquipped = loadProfile('2026-12-27');
    expect(reloadedEquipped.rewards?.equippedEffectId).toBe('ice-fire');
    expect(reloadedEquipped.settings.kassiaIceFire).toBe(false);
  });
});
