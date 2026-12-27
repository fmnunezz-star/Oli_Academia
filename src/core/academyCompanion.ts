import type {
  AccessoryId,
  CatId,
  CoinBreakdownItem,
  RewardsState,
  ThemeId,
  UserProfile
} from '../modules/piano/types/music';
import { CAT_MAP, ECONOMY, type CatDefinition } from '../modules/piano/data/rewardsCatalog';
import {
  canAffordAnyLockedItem,
  ensureRewards,
  loadProfile,
  saveProfile
} from '../modules/piano/data/storage';
import { applyThemeToDocument } from '../modules/piano/data/themes';
import { pianoSynth } from '../modules/piano/audio/pianoSynth';

export interface AcademyCompanionSnapshot {
  pianoProfile: UserProfile;
  rewards: RewardsState;
  equippedCat: CatDefinition;
  catId: CatId;
  accessories: AccessoryId[];
  themeId: ThemeId;
  coins: number;
  canAffordNewItem: boolean;
  enableFeedbackSounds: boolean;
}

export interface DrawingPescaditoReward {
  coinsEarned: number;
  totalCoins: number;
  breakdown: CoinBreakdownItem[];
  canAffordNewItem: boolean;
}

const HUB_GREETING_TEMPLATES = [
  '¡Hola, {name}! {cat} te estaba esperando: ¿tocamos el piano o dibujamos hoy? 🐾💜',
  '¡Miau, {name}! Elegí tu aventura favorita y juntá Pescaditos con {cat} 🐟✨',
  '¡Qué alegría verte, {name}! {cat} ya mueve la colita lista para crear música y arte 🎨🎹',
  '¡Bienvenida a tu academia mágica, {name}! {cat} te acompaña en cada paso 💖🐾'
] as const;

const DRAWING_GREETING_TEMPLATES = [
  '¡A dibujar, {name}! Seguí cada guía de maniquí y trazo suave que {cat} te mira con ojitos brillantes 🎨🐾',
  '¡Miau! {cat} preparó tu hoja para crear poses, manos y pelos anime, {name}. ¡Elegí tu clase! ✨✏️',
  '¡Hola artista {name}! Armá tus personajes anime paso a paso: con cada obra ganás Pescaditos para {cat} 🐟💜',
  '¡Qué lindo dibujar juntas, {name}! {cat} ronronea feliz viendo tus líneas y proporciones 🌸🐾'
] as const;

const DRAWING_CELEBRATION_BY_STARS: Record<1 | 2 | 3, string> = {
  3: '¡Miau-ravilloso, {name}! ¡Tres estrellas brillantes! {cat} aplaude tu dibujo anime con sus patitas 🌟🎨💜',
  2: '¡Te quedó precioso, {name}! {cat} está ronroneando súper orgullosa de tus trazos y poses ✨🐾',
  1: '¡Lo lograste, {name}! Terminaste la lámina entera y {cat} te manda un abrazo gigante de gatito 💖🐱'
};

function formatCompanionPhrase(template: string, catName: string, studentName: string): string {
  const safeCat = catName.trim() || 'Lulú';
  const safeName = studentName.trim() || 'Oli';
  return template.replace(/\{cat\}/g, safeCat).replace(/\{name\}/g, safeName);
}

function buildSnapshot(profile: UserProfile): AcademyCompanionSnapshot {
  const rewards = ensureRewards(profile);
  const normalizedProfile: UserProfile = {
    ...profile,
    rewards
  };
  const equippedCat = CAT_MAP[rewards.equippedCatId] ?? CAT_MAP.lulu;

  return {
    pianoProfile: normalizedProfile,
    rewards,
    equippedCat,
    catId: equippedCat.id,
    accessories: rewards.equippedAccessories,
    themeId: rewards.equippedThemeId,
    coins: rewards.coins,
    canAffordNewItem: canAffordAnyLockedItem(normalizedProfile),
    enableFeedbackSounds: normalizedProfile.settings.enableFeedbackSounds
  };
}

export function loadAcademyCompanion(): AcademyCompanionSnapshot {
  const profile = loadProfile();
  return buildSnapshot(profile);
}

export function saveAcademyCompanionProfile(next: UserProfile): AcademyCompanionSnapshot {
  const rewards = ensureRewards(next);
  const normalized: UserProfile = {
    ...next,
    rewards
  };
  saveProfile(normalized);
  applyThemeToDocument(rewards.equippedThemeId);
  return buildSnapshot(normalized);
}

export function applyCurrentAcademyTheme(): ThemeId {
  const { themeId } = loadAcademyCompanion();
  applyThemeToDocument(themeId);
  return themeId;
}

export function grantDrawingPescaditos(
  stars: number,
  isFirstCompletion: boolean
): DrawingPescaditoReward {
  const clampedStars = Math.max(1, Math.min(3, Math.round(Number.isFinite(stars) ? stars : 1)));

  const breakdown: CoinBreakdownItem[] = [
    { label: 'Dibujo completado', amount: ECONOMY.LESSON_BASE_COINS },
    {
      label: `${clampedStars} ${clampedStars === 1 ? 'estrella' : 'estrellas'}`,
      amount: clampedStars * ECONOMY.COINS_PER_STAR
    }
  ];

  if (isFirstCompletion) {
    breakdown.push({
      label: '¡Primera vez!',
      amount: ECONOMY.FIRST_COMPLETION_OR_UPGRADE_BONUS
    });
  }

  const coinsEarned = breakdown.reduce((sum, item) => sum + item.amount, 0);

  const profile = loadProfile();
  const rewards = ensureRewards(profile);
  const totalCoins = rewards.coins + coinsEarned;

  const nextProfile: UserProfile = {
    ...profile,
    rewards: {
      ...rewards,
      coins: totalCoins,
      totalCoinsEarned: rewards.totalCoinsEarned + coinsEarned
    }
  };

  saveProfile(nextProfile);

  return {
    coinsEarned,
    totalCoins,
    breakdown,
    canAffordNewItem: canAffordAnyLockedItem(nextProfile)
  };
}

export function playCatPetFeedback(enableSounds: boolean, toggleIndex: number): void {
  if (!enableSounds) return;
  try {
    pianoSynth.unlock();
    pianoSynth.playCatPurrOrMeow(Math.abs(toggleIndex) % 2 === 0 ? 'purr' : 'meow', enableSounds);
  } catch {
    // Ignore Web Audio errors in headless or restricted environments
  }
}

export function playStepSparkleFeedback(enableSounds: boolean, stepNumber = 1): void {
  if (!enableSounds) return;
  try {
    pianoSynth.unlock();
    pianoSynth.playSuccessSparkle(Math.max(1, stepNumber), enableSounds);
  } catch {
    // Ignore Web Audio errors in headless or restricted environments
  }
}

export function playCelebrationFanfareFeedback(
  stars: number,
  enableSounds: boolean
): void {
  if (!enableSounds) return;
  try {
    const clamped = Math.max(1, Math.min(3, Math.round(Number.isFinite(stars) ? stars : 3))) as
      | 1
      | 2
      | 3;
    pianoSynth.unlock();
    pianoSynth.playCelebrationFanfare(clamped, enableSounds);
  } catch {
    // Ignore Web Audio errors in headless or restricted environments
  }
}

export function pickHubGreeting(catName: string, studentName: string, seed = 0): string {
  const idx = Math.abs(Math.trunc(seed)) % HUB_GREETING_TEMPLATES.length;
  return formatCompanionPhrase(HUB_GREETING_TEMPLATES[idx], catName, studentName);
}

export function pickDrawingGreeting(catName: string, studentName: string, seed = 0): string {
  const idx = Math.abs(Math.trunc(seed)) % DRAWING_GREETING_TEMPLATES.length;
  return formatCompanionPhrase(DRAWING_GREETING_TEMPLATES[idx], catName, studentName);
}

export function pickDrawingCelebration(
  catName: string,
  studentName: string,
  stars: number
): string {
  const clamped = Math.max(
    1,
    Math.min(3, Math.round(Number.isFinite(stars) ? stars : 1))
  ) as 1 | 2 | 3;
  return formatCompanionPhrase(DRAWING_CELEBRATION_BY_STARS[clamped], catName, studentName);
}
