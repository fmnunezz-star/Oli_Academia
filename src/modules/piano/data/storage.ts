import {
  AccessoryId,
  AchievementBadge,
  CatId,
  CoinBreakdownItem,
  GameRewardSummary,
  KeyEffectId,
  Lesson,
  LessonProgress,
  LessonRewardSummary,
  RewardsState,
  ThemeId,
  TheoryRewardSummary,
  UserProfile,
  UserSettings
} from '../types/music';
import { ALL_LESSONS } from './curriculum';
import {
  ACCESSORY_MAP,
  ACCESSORIES_CATALOG,
  CATS_CATALOG,
  CAT_MAP,
  ECONOMY,
  KEY_EFFECTS_CATALOG,
  KEY_EFFECT_MAP,
  RewardCategory,
  THEMES
} from './rewardsCatalog';
import { THEME_MAP } from './themes';

export type { AchievementBadge };

const STORAGE_KEY = 'simply-olivia-profile-v1';
const CURRENT_MIC_SETTINGS_VERSION = 2;

export const DEFAULT_NOISE_FLOOR = 0.0004;

interface PersistedUserProfile extends UserProfile {
  micSettingsVersion?: number;
}

export const DEFAULT_SETTINGS: UserSettings = {
  studentName: 'Olivia',
  showNoteNames: true,
  showFingerNumbers: true,
  colorizeNotes: true,
  viewMode: 'both',
  keyboardLayoutMode: 'oli-49',
  sensitivity: 'normal',
  noiseFloor: DEFAULT_NOISE_FLOOR,
  micTransposeSemitones: 0,
  micVoiceFilter: true,
  octaveLenient: false,
  enableFeedbackSounds: true,
  enableGuidePianoOnTouch: true,
  metronomeEnabled: true,
  kassiaIceFire: true
};

export function getTodayIso(now: Date = new Date()): string {
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

function getYesterdayIso(todayIso?: string): string {
  const base = todayIso ? new Date(`${todayIso}T12:00:00`) : new Date();
  base.setDate(base.getDate() - 1);
  return getTodayIso(base);
}

// Migrate removed legacy light theme IDs saved in older profiles without losing purchases
const LEGACY_THEME_MIGRATION: Record<string, ThemeId> = {
  'lila-sueno': 'noche-estrellas',
  'frutilla-pastel': 'cerezo-nocturno',
  'menta-durazno': 'bosque-aurora',
  'arcoiris-michi': 'noche-dorada'
};

function normalizeThemeId(rawId: string | undefined): ThemeId | undefined {
  if (!rawId) return undefined;
  const mapped = LEGACY_THEME_MIGRATION[rawId] ?? rawId;
  return THEME_MAP[mapped as ThemeId] ? (mapped as ThemeId) : undefined;
}

export function createDefaultRewards(todayIso: string = getTodayIso()): RewardsState {
  return {
    coins: 0,
    totalCoinsEarned: 0,
    unlockedCats: ['lulu'],
    equippedCatId: 'lulu',
    unlockedAccessories: [],
    equippedAccessories: [],
    unlockedEffects: ['sparkles', 'ice-fire'],
    equippedEffectId: 'sparkles',
    unlockedThemes: ['noche-estrellas', 'oceano-zafiro'],
    equippedThemeId: 'noche-estrellas',
    celebratedBadgeIds: [],
    dailyGoal: {
      date: todayIso,
      lessonsCompleted: 0,
      notesHit: 0,
      claimed: false,
      totalCompletedDays: 0
    },
    retroactiveBonusGranted: true,
    darkDefaultMigrated: true,
    freePlayVisits: 0,
    maxLessonStreak: 0
  };
}

export const DEFAULT_REWARDS: RewardsState = createDefaultRewards('1970-01-01');

export const DEFAULT_PROFILE: UserProfile = {
  settings: DEFAULT_SETTINGS,
  progress: {},
  completedTheoryIds: [],
  totalPracticeSeconds: 0,
  totalNotesHit: 0,
  streakDays: 0,
  lastPracticeDate: null,
  gameBestScore: 0,
  customSongs: [],
  rewards: DEFAULT_REWARDS
};

export function hasMetPrincessMilestone(profile: UserProfile): boolean {
  const totalStars = Object.values(profile.progress).reduce((sum, p) => sum + p.stars, 0);
  if (totalStars >= ECONOMY.PRINCESS_STARS_MILESTONE) return true;
  const nivel1Lessons = ALL_LESSONS.filter((l) => l.courseId === 'nivel-1');
  return (
    nivel1Lessons.length > 0 &&
    nivel1Lessons.every((l) => (profile.progress[l.id]?.stars ?? 0) > 0)
  );
}

function computeRetroactiveCoins(profile: UserProfile): number {
  const totalStars = Object.values(profile.progress).reduce((sum, p) => sum + p.stars, 0);
  const theoryCount = profile.completedTheoryIds.length;
  const gameCoins =
    profile.gameBestScore > 0 ? Math.max(8, Math.floor(profile.gameBestScore / 10)) : 0;
  return totalStars * 8 + theoryCount * ECONOMY.THEORY_FIRST_COMPLETE_COINS + gameCoins;
}

/**
 * Ensures a UserProfile always has a valid, up-to-date RewardsState.
 * Handles seamless migration for existing v1 profiles (granting a retroactive
 * Pescaditos chest if the player already had saved progress).
 */
export function ensureRewards(
  profile: UserProfile,
  todayIso: string = getTodayIso()
): RewardsState {
  const raw = profile.rewards;
  const base = createDefaultRewards(todayIso);

  const unlockedCats: CatId[] = Array.from(
    new Set<CatId>(['lulu', ...(Array.isArray(raw?.unlockedCats) ? raw.unlockedCats : [])])
  ).filter((id) => Boolean(CAT_MAP[id]));

  const unlockedAccessories: AccessoryId[] = Array.from(
    new Set<AccessoryId>(Array.isArray(raw?.unlockedAccessories) ? raw.unlockedAccessories : [])
  ).filter((id) => Boolean(ACCESSORY_MAP[id]));

  const unlockedEffects: KeyEffectId[] = Array.from(
    new Set<KeyEffectId>([
      'sparkles',
      'ice-fire',
      ...(Array.isArray(raw?.unlockedEffects) ? raw.unlockedEffects : [])
    ])
  ).filter((id) => Boolean(KEY_EFFECT_MAP[id]));

  const rawUnlockedThemes = Array.isArray(raw?.unlockedThemes)
    ? raw.unlockedThemes
        .map((id) => normalizeThemeId(id))
        .filter((id): id is ThemeId => Boolean(id))
    : [];

  const unlockedThemes: ThemeId[] = Array.from(
    new Set<ThemeId>(['noche-estrellas', 'oceano-zafiro', ...rawUnlockedThemes])
  ).filter((id) => Boolean(THEME_MAP[id]));

  const equippedCatId: CatId =
    raw?.equippedCatId && unlockedCats.includes(raw.equippedCatId) ? raw.equippedCatId : 'lulu';

  const equippedAccessories: AccessoryId[] = (
    Array.isArray(raw?.equippedAccessories) ? raw.equippedAccessories : []
  ).filter((id) => unlockedAccessories.includes(id));

  const equippedEffectId: KeyEffectId =
    raw?.equippedEffectId && unlockedEffects.includes(raw.equippedEffectId)
      ? raw.equippedEffectId
      : 'sparkles';

  const normalizedEquippedTheme = normalizeThemeId(raw?.equippedThemeId);
  const equippedThemeId: ThemeId =
    normalizedEquippedTheme && unlockedThemes.includes(normalizedEquippedTheme)
      ? normalizedEquippedTheme
      : 'noche-estrellas';

  const rawDaily = raw?.dailyGoal;
  const totalCompletedDays = Math.max(0, rawDaily?.totalCompletedDays ?? 0);
  const isSameDay = rawDaily?.date === todayIso;
  const dailyGoal = isSameDay
    ? {
        date: todayIso,
        lessonsCompleted: Math.max(0, rawDaily.lessonsCompleted ?? 0),
        notesHit: Math.max(0, rawDaily.notesHit ?? 0),
        claimed: Boolean(rawDaily.claimed),
        totalCompletedDays
      }
    : {
        date: todayIso,
        lessonsCompleted: 0,
        notesHit: 0,
        claimed: false,
        totalCompletedDays
      };

  const progressBestStreak = Object.values(profile.progress).reduce(
    (max, p) => Math.max(max, p.bestStreak ?? 0),
    0
  );

  let coins = Math.max(0, raw?.coins ?? 0);
  let totalCoinsEarned = Math.max(coins, raw?.totalCoinsEarned ?? coins);
  let celebratedBadgeIds = Array.isArray(raw?.celebratedBadgeIds)
    ? Array.from(new Set(raw.celebratedBadgeIds))
    : [];
  const alreadyMigrated = Boolean(raw?.retroactiveBonusGranted);

  if (!alreadyMigrated) {
    const retroCoins = computeRetroactiveCoins(profile);
    if (retroCoins > 0) {
      coins += retroCoins;
      totalCoinsEarned += retroCoins;
    }
    if (hasMetPrincessMilestone(profile) && !unlockedCats.includes('princesa')) {
      unlockedCats.push('princesa');
    }
    // Seed already-unlocked badges on migration so old badges don't spam on next song
    const tempProfile: UserProfile = {
      ...profile,
      rewards: {
        ...base,
        coins,
        totalCoinsEarned,
        unlockedCats,
        equippedCatId,
        unlockedAccessories,
        equippedAccessories,
        unlockedEffects,
        equippedEffectId,
        unlockedThemes,
        equippedThemeId,
        celebratedBadgeIds,
        dailyGoal,
        retroactiveBonusGranted: true,
        darkDefaultMigrated: true,
        freePlayVisits: Math.max(0, raw?.freePlayVisits ?? 0),
        maxLessonStreak: Math.max(progressBestStreak, raw?.maxLessonStreak ?? 0)
      }
    };
    const existingUnlocked = computeBadges(tempProfile)
      .filter((b) => b.unlocked)
      .map((b) => b.id);
    celebratedBadgeIds = Array.from(new Set([...celebratedBadgeIds, ...existingUnlocked]));
  }

  return {
    coins,
    totalCoinsEarned,
    unlockedCats,
    equippedCatId,
    unlockedAccessories,
    equippedAccessories,
    unlockedEffects,
    equippedEffectId,
    unlockedThemes,
    equippedThemeId,
    celebratedBadgeIds,
    dailyGoal,
    retroactiveBonusGranted: true,
    darkDefaultMigrated: true,
    freePlayVisits: Math.max(0, raw?.freePlayVisits ?? 0),
    maxLessonStreak: Math.max(progressBestStreak, raw?.maxLessonStreak ?? 0)
  };
}

export function loadProfile(todayIso: string = getTodayIso()): UserProfile {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return {
        ...DEFAULT_PROFILE,
        rewards: createDefaultRewards(todayIso)
      };
    }
    const parsed = JSON.parse(raw) as Partial<PersistedUserProfile>;
    const { micSettingsVersion, ...parsedProfile } = parsed;
    const needsMicSettingsMigration = (micSettingsVersion ?? 0) < CURRENT_MIC_SETTINGS_VERSION;
    const rawSettings: UserSettings = {
      ...DEFAULT_SETTINGS,
      ...(parsedProfile.settings ?? {}),
      kassiaIceFire:
        typeof parsedProfile.settings?.kassiaIceFire === 'boolean'
          ? parsedProfile.settings.kassiaIceFire
          : true
    };
    const migratedSettings: UserSettings = needsMicSettingsMigration
      ? {
          ...rawSettings,
          // Reset legacy static broadband noiseFloor (0.005, 0.0025, 0.0012, or noisy room p80 snapshots)
          // so Volume-1 keyboards work immediately with the adaptive spectral floor.
          noiseFloor: DEFAULT_NOISE_FLOOR,
          // Legacy users often chose 'ruidoso' trying to suppress voices before Crystal Pitch-Lock;
          // reset once to 'normal' (which now handles Volume 1..6) while keeping 'suave' intact.
          sensitivity: rawSettings.sensitivity === 'ruidoso' ? 'normal' : rawSettings.sensitivity
        }
      : {
          ...rawSettings,
          noiseFloor:
            typeof rawSettings.noiseFloor === 'number' && Number.isFinite(rawSettings.noiseFloor)
              ? Math.max(0.00005, Math.min(0.01, rawSettings.noiseFloor))
              : DEFAULT_NOISE_FLOOR
        };

    const merged: UserProfile = {
      ...DEFAULT_PROFILE,
      ...parsedProfile,
      rewards: parsedProfile.rewards,
      settings: migratedSettings,
      progress: parsedProfile.progress ?? {},
      completedTheoryIds: Array.isArray(parsedProfile.completedTheoryIds)
        ? parsedProfile.completedTheoryIds
        : [],
      customSongs: Array.isArray(parsedProfile.customSongs) ? parsedProfile.customSongs : []
    };
    const rewards = ensureRewards(merged, todayIso);
    const hydrated: UserProfile = { ...merged, rewards };
    const hasLegacyTheme =
      Boolean(
        parsedProfile.rewards?.equippedThemeId &&
          parsedProfile.rewards.equippedThemeId in LEGACY_THEME_MIGRATION
      ) ||
      Boolean(
        parsedProfile.rewards?.unlockedThemes?.some((id) => id in LEGACY_THEME_MIGRATION)
      );

    const needsKassiaIceFireMigration =
      typeof parsedProfile.settings?.kassiaIceFire !== 'boolean' ||
      !parsedProfile.rewards?.unlockedEffects?.includes('ice-fire');

    // Persist one-time migrations cleanly
    if (
      !parsedProfile.rewards?.retroactiveBonusGranted ||
      !parsedProfile.rewards?.darkDefaultMigrated ||
      hasLegacyTheme ||
      needsMicSettingsMigration ||
      needsKassiaIceFireMigration
    ) {
      saveProfile(hydrated);
    }
    return hydrated;
  } catch {
    return {
      ...DEFAULT_PROFILE,
      rewards: createDefaultRewards(todayIso)
    };
  }
}

export function saveProfile(profile: UserProfile): void {
  try {
    const payload: PersistedUserProfile = {
      ...profile,
      micSettingsVersion: CURRENT_MIC_SETTINGS_VERSION
    };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
  } catch {
    // ignore storage quota errors
  }
}

function updateStreakDays(profile: UserProfile, today: string): number {
  let streakDays = profile.streakDays;
  if (profile.lastPracticeDate === today) {
    streakDays = Math.max(1, streakDays);
  } else if (profile.lastPracticeDate === getYesterdayIso(today)) {
    streakDays = streakDays + 1;
  } else {
    streakDays = 1;
  }
  return streakDays;
}

export function canAffordAnyLockedItem(profile: UserProfile): boolean {
  const rewards = ensureRewards(profile);
  const coins = rewards.coins;

  const canBuyCat = CATS_CATALOG.some(
    (c) => !c.milestoneOnly && c.price > 0 && !rewards.unlockedCats.includes(c.id) && coins >= c.price
  );
  if (canBuyCat) return true;

  const canBuyAccessory = ACCESSORIES_CATALOG.some(
    (a) => !rewards.unlockedAccessories.includes(a.id) && coins >= a.price
  );
  if (canBuyAccessory) return true;

  const canBuyEffect = KEY_EFFECTS_CATALOG.some(
    (e) => e.price > 0 && !rewards.unlockedEffects.includes(e.id) && coins >= e.price
  );
  if (canBuyEffect) return true;

  const canBuyTheme = THEMES.some(
    (t) => t.price > 0 && !rewards.unlockedThemes.includes(t.id) && coins >= t.price
  );
  return canBuyTheme;
}

function finalizeRewardsPostUpdate(
  profile: UserProfile,
  baseBreakdown: CoinBreakdownItem[],
  dailyGoalJustCompleted: boolean
): {
  nextProfile: UserProfile;
  coinsEarned: number;
  coinBreakdown: CoinBreakdownItem[];
  newlyUnlockedBadges: AchievementBadge[];
  milestoneCatUnlocked?: CatId;
  canAffordNewItem: boolean;
} {
  const rewards = ensureRewards(profile, profile.rewards?.dailyGoal.date);
  const breakdown = [...baseBreakdown];

  if (dailyGoalJustCompleted) {
    breakdown.push({ label: 'Misión del Día', amount: ECONOMY.DAILY_GOAL_BONUS });
  }

  let milestoneCatUnlocked: CatId | undefined;
  let unlockedCats = rewards.unlockedCats;
  if (!unlockedCats.includes('princesa') && hasMetPrincessMilestone(profile)) {
    unlockedCats = [...unlockedCats, 'princesa'];
    milestoneCatUnlocked = 'princesa';
  }

  const profileWithCat: UserProfile = {
    ...profile,
    rewards: {
      ...rewards,
      unlockedCats
    }
  };

  const allBadges = computeBadges(profileWithCat);
  const newlyUnlockedBadges = allBadges.filter(
    (b) => b.unlocked && !rewards.celebratedBadgeIds.includes(b.id)
  );

  for (const badge of newlyUnlockedBadges) {
    breakdown.push({
      label: `Medalla: ${badge.title}`,
      amount: ECONOMY.BADGE_UNLOCK_BONUS
    });
  }

  const coinsEarned = breakdown.reduce((sum, item) => sum + item.amount, 0);
  const nextRewards: RewardsState = {
    ...rewards,
    unlockedCats,
    coins: rewards.coins + coinsEarned,
    totalCoinsEarned: rewards.totalCoinsEarned + coinsEarned,
    celebratedBadgeIds: Array.from(
      new Set([...rewards.celebratedBadgeIds, ...newlyUnlockedBadges.map((b) => b.id)])
    )
  };

  const nextProfile: UserProfile = {
    ...profileWithCat,
    rewards: nextRewards
  };

  saveProfile(nextProfile);

  return {
    nextProfile,
    coinsEarned,
    coinBreakdown: breakdown,
    newlyUnlockedBadges,
    milestoneCatUnlocked,
    canAffordNewItem: canAffordAnyLockedItem(nextProfile)
  };
}

export function recordLessonResultWithRewards(
  profile: UserProfile,
  lessonId: string,
  accuracy: number,
  streak: number,
  notesHit: number,
  elapsedSeconds: number,
  todayIso: string = getTodayIso()
): { nextProfile: UserProfile; summary: LessonRewardSummary } {
  const starsEarned: 1 | 2 | 3 = accuracy >= 92 ? 3 : accuracy >= 75 ? 2 : 1;
  const roundedAccuracy = Math.round(accuracy);
  const prev = profile.progress[lessonId];
  const previousBestStars = prev?.stars ?? 0;
  const previousBestAccuracy = prev?.bestAccuracy ?? 0;

  const isNewRecord =
    !prev || starsEarned > previousBestStars || roundedAccuracy > previousBestAccuracy;

  const updated: LessonProgress = {
    lessonId,
    stars: Math.max(previousBestStars, starsEarned),
    bestAccuracy: Math.max(previousBestAccuracy, roundedAccuracy),
    bestStreak: Math.max(prev?.bestStreak ?? 0, streak),
    completions: (prev?.completions ?? 0) + 1,
    lastPlayedAt: new Date().toISOString()
  };

  const rewards = ensureRewards(profile, todayIso);
  const nextDailyLessons = rewards.dailyGoal.lessonsCompleted + 1;
  const nextDailyNotes = rewards.dailyGoal.notesHit + Math.max(0, notesHit);
  const meetsDailyGoal =
    nextDailyLessons >= ECONOMY.DAILY_GOAL_LESSONS_TARGET ||
    nextDailyNotes >= ECONOMY.DAILY_GOAL_NOTES_TARGET;
  const dailyGoalJustCompleted = !rewards.dailyGoal.claimed && meetsDailyGoal;

  const nextDailyGoal = {
    ...rewards.dailyGoal,
    date: todayIso,
    lessonsCompleted: nextDailyLessons,
    notesHit: nextDailyNotes,
    claimed: rewards.dailyGoal.claimed || dailyGoalJustCompleted,
    totalCompletedDays:
      rewards.dailyGoal.totalCompletedDays + (dailyGoalJustCompleted ? 1 : 0)
  };

  const baseBreakdown: CoinBreakdownItem[] = [
    { label: 'Completar canción', amount: ECONOMY.LESSON_BASE_COINS },
    {
      label: `${starsEarned} ${starsEarned === 1 ? 'estrella' : 'estrellas'}`,
      amount: starsEarned * ECONOMY.COINS_PER_STAR
    }
  ];

  if (!prev) {
    baseBreakdown.push({
      label: '¡Primera vez!',
      amount: ECONOMY.FIRST_COMPLETION_OR_UPGRADE_BONUS
    });
  } else if (starsEarned > previousBestStars) {
    baseBreakdown.push({
      label: '¡Subiste tus estrellas!',
      amount: ECONOMY.FIRST_COMPLETION_OR_UPGRADE_BONUS
    });
  }

  const intermediateProfile: UserProfile = {
    ...profile,
    progress: {
      ...profile.progress,
      [lessonId]: updated
    },
    totalPracticeSeconds: profile.totalPracticeSeconds + Math.max(5, Math.round(elapsedSeconds)),
    totalNotesHit: profile.totalNotesHit + Math.max(0, notesHit),
    streakDays: updateStreakDays(profile, todayIso),
    lastPracticeDate: todayIso,
    rewards: {
      ...rewards,
      dailyGoal: nextDailyGoal,
      maxLessonStreak: Math.max(rewards.maxLessonStreak, streak)
    }
  };

  const finalized = finalizeRewardsPostUpdate(
    intermediateProfile,
    baseBreakdown,
    dailyGoalJustCompleted
  );

  return {
    nextProfile: finalized.nextProfile,
    summary: {
      stars: starsEarned,
      previousBestStars,
      isNewRecord,
      coinsEarned: finalized.coinsEarned,
      coinBreakdown: finalized.coinBreakdown,
      dailyGoalJustCompleted,
      newlyUnlockedBadges: finalized.newlyUnlockedBadges,
      canAffordNewItem: finalized.canAffordNewItem,
      milestoneCatUnlocked: finalized.milestoneCatUnlocked
    }
  };
}

export function recordLessonResult(
  profile: UserProfile,
  lessonId: string,
  accuracy: number,
  streak: number,
  notesHit: number,
  elapsedSeconds: number
): { nextProfile: UserProfile; starsEarned: number } {
  const { nextProfile, summary } = recordLessonResultWithRewards(
    profile,
    lessonId,
    accuracy,
    streak,
    notesHit,
    elapsedSeconds
  );
  return { nextProfile, starsEarned: summary.stars };
}

export function recordGameResult(
  profile: UserProfile,
  score: number,
  notesHit = 12,
  elapsedSeconds = 30,
  todayIso: string = getTodayIso()
): { nextProfile: UserProfile; summary: GameRewardSummary } {
  const previousBestScore = profile.gameBestScore;
  const isNewRecord = score > previousBestScore && score > 0;
  const rewards = ensureRewards(profile, todayIso);

  const nextDailyNotes = rewards.dailyGoal.notesHit + Math.max(0, notesHit);
  const meetsDailyGoal =
    rewards.dailyGoal.lessonsCompleted >= ECONOMY.DAILY_GOAL_LESSONS_TARGET ||
    nextDailyNotes >= ECONOMY.DAILY_GOAL_NOTES_TARGET;
  const dailyGoalJustCompleted = !rewards.dailyGoal.claimed && meetsDailyGoal;

  const nextDailyGoal = {
    ...rewards.dailyGoal,
    date: todayIso,
    notesHit: nextDailyNotes,
    claimed: rewards.dailyGoal.claimed || dailyGoalJustCompleted,
    totalCompletedDays:
      rewards.dailyGoal.totalCompletedDays + (dailyGoalJustCompleted ? 1 : 0)
  };

  const baseBreakdown: CoinBreakdownItem[] = [
    { label: 'Juego completado', amount: ECONOMY.GAME_BASE_COINS }
  ];
  const scoreBonus = Math.floor(Math.max(0, score) / ECONOMY.GAME_POINTS_PER_COIN);
  if (scoreBonus > 0) {
    baseBreakdown.push({ label: 'Puntos del juego', amount: scoreBonus });
  }
  if (isNewRecord) {
    baseBreakdown.push({ label: '¡Nuevo récord!', amount: ECONOMY.GAME_NEW_RECORD_BONUS });
  }

  const intermediateProfile: UserProfile = {
    ...profile,
    gameBestScore: Math.max(previousBestScore, score),
    totalPracticeSeconds: profile.totalPracticeSeconds + Math.max(5, Math.round(elapsedSeconds)),
    totalNotesHit: profile.totalNotesHit + Math.max(0, notesHit),
    streakDays: updateStreakDays(profile, todayIso),
    lastPracticeDate: todayIso,
    rewards: {
      ...rewards,
      dailyGoal: nextDailyGoal
    }
  };

  const finalized = finalizeRewardsPostUpdate(
    intermediateProfile,
    baseBreakdown,
    dailyGoalJustCompleted
  );

  return {
    nextProfile: finalized.nextProfile,
    summary: {
      score,
      previousBestScore,
      isNewRecord,
      coinsEarned: finalized.coinsEarned,
      coinBreakdown: finalized.coinBreakdown,
      dailyGoalJustCompleted,
      newlyUnlockedBadges: finalized.newlyUnlockedBadges,
      canAffordNewItem: finalized.canAffordNewItem,
      milestoneCatUnlocked: finalized.milestoneCatUnlocked
    }
  };
}

export function recordTheoryCompletedWithRewards(
  profile: UserProfile,
  courseId: string,
  todayIso: string = getTodayIso()
): { nextProfile: UserProfile; summary: TheoryRewardSummary } {
  const firstTime = !profile.completedTheoryIds.includes(courseId);
  const rewards = ensureRewards(profile, todayIso);

  if (!firstTime) {
    const synced: UserProfile = { ...profile, rewards };
    return {
      nextProfile: synced,
      summary: {
        courseId,
        firstTime: false,
        coinsEarned: 0,
        coinBreakdown: [],
        dailyGoalJustCompleted: false,
        newlyUnlockedBadges: [],
        canAffordNewItem: canAffordAnyLockedItem(synced)
      }
    };
  }

  const baseBreakdown: CoinBreakdownItem[] = [
    { label: 'Clase de Teoría', amount: ECONOMY.THEORY_FIRST_COMPLETE_COINS }
  ];

  const intermediateProfile: UserProfile = {
    ...profile,
    completedTheoryIds: [...profile.completedTheoryIds, courseId],
    streakDays: updateStreakDays(profile, todayIso),
    lastPracticeDate: todayIso,
    rewards
  };

  const finalized = finalizeRewardsPostUpdate(intermediateProfile, baseBreakdown, false);

  return {
    nextProfile: finalized.nextProfile,
    summary: {
      courseId,
      firstTime: true,
      coinsEarned: finalized.coinsEarned,
      coinBreakdown: finalized.coinBreakdown,
      dailyGoalJustCompleted: false,
      newlyUnlockedBadges: finalized.newlyUnlockedBadges,
      canAffordNewItem: finalized.canAffordNewItem,
      milestoneCatUnlocked: finalized.milestoneCatUnlocked
    }
  };
}

export function markTheoryCompleted(profile: UserProfile, courseId: string): UserProfile {
  return recordTheoryCompletedWithRewards(profile, courseId).nextProfile;
}

export function recordFreePlayVisit(
  profile: UserProfile,
  todayIso: string = getTodayIso()
): {
  nextProfile: UserProfile;
  newlyUnlockedBadges: AchievementBadge[];
  coinsEarned: number;
} {
  const rewards = ensureRewards(profile, todayIso);
  const intermediateProfile: UserProfile = {
    ...profile,
    rewards: {
      ...rewards,
      freePlayVisits: rewards.freePlayVisits + 1
    }
  };

  const finalized = finalizeRewardsPostUpdate(intermediateProfile, [], false);
  return {
    nextProfile: finalized.nextProfile,
    newlyUnlockedBadges: finalized.newlyUnlockedBadges,
    coinsEarned: finalized.coinsEarned
  };
}

export function addCustomSong(profile: UserProfile, song: Lesson): UserProfile {
  const nextProfile: UserProfile = {
    ...profile,
    customSongs: [song, ...profile.customSongs]
  };
  saveProfile(nextProfile);
  return nextProfile;
}

export function deleteCustomSong(profile: UserProfile, songId: string): UserProfile {
  const nextProfile: UserProfile = {
    ...profile,
    customSongs: profile.customSongs.filter((s) => s.id !== songId)
  };
  saveProfile(nextProfile);
  return nextProfile;
}

export function toggleAccessory(profile: UserProfile, accessoryId: AccessoryId): UserProfile {
  const rewards = ensureRewards(profile);
  const def = ACCESSORY_MAP[accessoryId];
  if (!def || !rewards.unlockedAccessories.includes(accessoryId)) {
    return profile;
  }

  const isEquipped = rewards.equippedAccessories.includes(accessoryId);
  let nextEquipped: AccessoryId[];
  if (isEquipped) {
    nextEquipped = rewards.equippedAccessories.filter((id) => id !== accessoryId);
  } else {
    // Replace any existing accessory occupying the same slot
    nextEquipped = [
      ...rewards.equippedAccessories.filter((id) => ACCESSORY_MAP[id]?.slot !== def.slot),
      accessoryId
    ];
  }

  const nextProfile: UserProfile = {
    ...profile,
    rewards: {
      ...rewards,
      equippedAccessories: nextEquipped
    }
  };
  saveProfile(nextProfile);
  return nextProfile;
}

export function equipRewardItem(
  profile: UserProfile,
  category: 'cat' | 'effect' | 'theme',
  itemId: string
): UserProfile {
  const rewards = ensureRewards(profile);

  if (category === 'cat') {
    const id = itemId as CatId;
    if (!rewards.unlockedCats.includes(id)) return profile;
    const next: UserProfile = { ...profile, rewards: { ...rewards, equippedCatId: id } };
    saveProfile(next);
    return next;
  }

  if (category === 'effect') {
    const id = itemId as KeyEffectId;
    if (!rewards.unlockedEffects.includes(id)) return profile;
    const next: UserProfile = { ...profile, rewards: { ...rewards, equippedEffectId: id } };
    saveProfile(next);
    return next;
  }

  const id = itemId as ThemeId;
  if (!rewards.unlockedThemes.includes(id)) return profile;
  const next: UserProfile = { ...profile, rewards: { ...rewards, equippedThemeId: id } };
  saveProfile(next);
  return next;
}

export function unlockRewardItem(
  profile: UserProfile,
  category: RewardCategory,
  itemId: string
): {
  nextProfile: UserProfile;
  ok: boolean;
  reason?: 'already_unlocked' | 'milestone_only' | 'insufficient_coins' | 'not_found';
  newlyUnlockedBadges: AchievementBadge[];
} {
  const rewards = ensureRewards(profile);

  let price = 0;
  let alreadyUnlocked = false;
  let milestoneOnly = false;

  if (category === 'cat') {
    const def = CAT_MAP[itemId as CatId];
    if (!def) return { nextProfile: profile, ok: false, reason: 'not_found', newlyUnlockedBadges: [] };
    price = def.price;
    alreadyUnlocked = rewards.unlockedCats.includes(def.id);
    milestoneOnly = Boolean(def.milestoneOnly);
  } else if (category === 'accessory') {
    const def = ACCESSORY_MAP[itemId as AccessoryId];
    if (!def) return { nextProfile: profile, ok: false, reason: 'not_found', newlyUnlockedBadges: [] };
    price = def.price;
    alreadyUnlocked = rewards.unlockedAccessories.includes(def.id);
  } else if (category === 'effect') {
    const def = KEY_EFFECT_MAP[itemId as KeyEffectId];
    if (!def) return { nextProfile: profile, ok: false, reason: 'not_found', newlyUnlockedBadges: [] };
    price = def.price;
    alreadyUnlocked = rewards.unlockedEffects.includes(def.id);
  } else {
    const def = THEME_MAP[itemId as ThemeId];
    if (!def) return { nextProfile: profile, ok: false, reason: 'not_found', newlyUnlockedBadges: [] };
    price = def.price;
    alreadyUnlocked = rewards.unlockedThemes.includes(def.id);
  }

  if (alreadyUnlocked) {
    return { nextProfile: profile, ok: false, reason: 'already_unlocked', newlyUnlockedBadges: [] };
  }
  if (milestoneOnly) {
    return { nextProfile: profile, ok: false, reason: 'milestone_only', newlyUnlockedBadges: [] };
  }
  if (rewards.coins < price) {
    return { nextProfile: profile, ok: false, reason: 'insufficient_coins', newlyUnlockedBadges: [] };
  }

  const nextRewards: RewardsState = {
    ...rewards,
    coins: rewards.coins - price
  };

  if (category === 'cat') {
    const id = itemId as CatId;
    nextRewards.unlockedCats = [...rewards.unlockedCats, id];
    nextRewards.equippedCatId = id;
  } else if (category === 'accessory') {
    const id = itemId as AccessoryId;
    const slot = ACCESSORY_MAP[id].slot;
    nextRewards.unlockedAccessories = [...rewards.unlockedAccessories, id];
    nextRewards.equippedAccessories = [
      ...rewards.equippedAccessories.filter((e) => ACCESSORY_MAP[e]?.slot !== slot),
      id
    ];
  } else if (category === 'effect') {
    const id = itemId as KeyEffectId;
    nextRewards.unlockedEffects = [...rewards.unlockedEffects, id];
    nextRewards.equippedEffectId = id;
  } else {
    const id = itemId as ThemeId;
    nextRewards.unlockedThemes = [...rewards.unlockedThemes, id];
    nextRewards.equippedThemeId = id;
  }

  const intermediateProfile: UserProfile = {
    ...profile,
    rewards: nextRewards
  };

  const finalized = finalizeRewardsPostUpdate(intermediateProfile, [], false);

  return {
    nextProfile: finalized.nextProfile,
    ok: true,
    newlyUnlockedBadges: finalized.newlyUnlockedBadges
  };
}

export function computeBadges(profile: UserProfile): AchievementBadge[] {
  const completedIds = Object.keys(profile.progress);
  const progressValues = Object.values(profile.progress);
  const totalStars = progressValues.reduce((sum, p) => sum + p.stars, 0);
  const threeStarCount = progressValues.filter((p) => p.stars === 3).length;
  const hasPerfectAccuracy = progressValues.some((p) => p.bestAccuracy >= 100);
  const bestStreak = Math.max(
    profile.rewards?.maxLessonStreak ?? 0,
    ...progressValues.map((p) => p.bestStreak ?? 0)
  );
  const nivel1Done = ALL_LESSONS.filter((l) => l.courseId === 'nivel-1').every(
    (l) => (profile.progress[l.id]?.stars ?? 0) > 0
  );
  const twoHandsDone = (profile.progress['n5-oda-dos-manos']?.stars ?? 0) > 0;
  const adoptedExtraCat = (profile.rewards?.unlockedCats?.length ?? 1) >= 2;
  const dailyGoalDays = profile.rewards?.dailyGoal?.totalCompletedDays ?? 0;
  const freePlayVisits = profile.rewards?.freePlayVisits ?? 0;

  return [
    {
      id: 'primera-leccion',
      emoji: '🎵',
      title: 'Primera Melodía',
      description: 'Completá tu primera lección',
      unlocked: completedIds.length >= 1
    },
    {
      id: 'primer-ronroneo',
      emoji: '🐱',
      title: 'Primer Ronroneo',
      description: 'Lográ una racha de 5 notas seguidas',
      unlocked: bestStreak >= 5
    },
    {
      id: 'amiga-felina',
      emoji: '🐾',
      title: 'Amiga Felina',
      description: 'Adoptá tu primer gatito nuevo en el Refugio',
      unlocked: adoptedExtraCat
    },
    {
      id: 'diez-estrellas',
      emoji: '⭐',
      title: 'Coleccionista',
      description: 'Juntá 10 estrellas',
      unlocked: totalStars >= 10
    },
    {
      id: 'nivel-1',
      emoji: '🌱',
      title: 'Graduada Nivel 1',
      description: 'Terminá todas las lecciones del Nivel 1',
      unlocked: nivel1Done
    },
    {
      id: 'estrellita-perfecta',
      emoji: '🌟',
      title: 'Estrellita Perfecta',
      description: 'Lográ 100% de precisión en una canción o lección',
      unlocked: hasPerfectAccuracy
    },
    {
      id: 'perfeccionista',
      emoji: '💎',
      title: 'Tres Estrellas',
      description: 'Lográ 3 estrellas en 3 lecciones',
      unlocked: threeStarCount >= 3
    },
    {
      id: 'mision-constante',
      emoji: '🐟',
      title: 'Misión Constante',
      description: 'Completá 3 Misiones Diarias',
      unlocked: dailyGoalDays >= 3
    },
    {
      id: 'racha-3',
      emoji: '🔥',
      title: 'Racha Musical',
      description: 'Practicá 3 días seguidos',
      unlocked: profile.streakDays >= 3
    },
    {
      id: 'dos-manos',
      emoji: '🎹',
      title: '¡Dos Manos!',
      description: 'Tocá Oda a la Alegría a dos manos',
      unlocked: twoHandsDone
    },
    {
      id: 'juego-notas',
      emoji: '🎯',
      title: 'Oído Veloz',
      description: 'Superá 100 puntos en Adiviná la Nota',
      unlocked: profile.gameBestScore >= 100
    },
    {
      id: 'exploradora-libre',
      emoji: '🌈',
      title: 'Exploradora Libre',
      description: 'Probá el Piano Libre en Vivo',
      unlocked: freePlayVisits >= 1
    },
    {
      id: 'cancion-propia',
      emoji: '🎶',
      title: 'Mi Canción MIDI',
      description: 'Importá una canción MIDI propia',
      unlocked: profile.customSongs.length >= 1
    },
    {
      id: 'estudiante-academia',
      emoji: '🎓',
      title: 'Teoría Musical',
      description: 'Completá tu primera clase de teoría en Academia',
      unlocked: profile.completedTheoryIds.length >= 1
    }
  ];
}

export function getTotalStars(profile: UserProfile): { earned: number; max: number } {
  const earned = Object.values(profile.progress).reduce((sum, p) => sum + p.stars, 0);
  const max = ALL_LESSONS.length * 3;
  return { earned, max };
}
