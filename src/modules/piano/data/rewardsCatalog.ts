import { AccessoryId, AccessorySlot, CatId, KeyEffectId, ThemeId } from '../types/music';
import { THEMES } from './themes';

export interface CatDefinition {
  id: CatId;
  name: string;
  tagline: string;
  bio: string;
  emoji: string;
  price: number; // 0 = gratis o hito especial
  milestoneOnly?: boolean;
  milestoneLabel?: string;
  badgeColor: string;
}

export interface AccessoryDefinition {
  id: AccessoryId;
  name: string;
  emoji: string;
  slot: AccessorySlot;
  slotLabel: string;
  description: string;
  price: number;
}

export interface KeyEffectDefinition {
  id: KeyEffectId;
  name: string;
  emoji: string;
  description: string;
  price: number;
  previewColor: string;
}

export const ECONOMY = {
  LESSON_BASE_COINS: 10,
  COINS_PER_STAR: 5,
  FIRST_COMPLETION_OR_UPGRADE_BONUS: 10,
  THEORY_FIRST_COMPLETE_COINS: 25,
  THEORY_REVIEW_COINS: 5,
  GAME_BASE_COINS: 8,
  GAME_POINTS_PER_COIN: 15,
  GAME_NEW_RECORD_BONUS: 10,
  DAILY_GOAL_LESSONS_TARGET: 1,
  DAILY_GOAL_NOTES_TARGET: 20,
  DAILY_GOAL_BONUS: 20,
  BADGE_UNLOCK_BONUS: 15,
  PRINCESS_STARS_MILESTONE: 15
} as const;

export const CATS_CATALOG: CatDefinition[] = [
  {
    id: 'lulu',
    name: 'Lulú',
    tagline: 'Tu gatita compañera',
    bio: 'Dulce, soñadora y fan del lila. Le encanta escucharte tocar cada nota.',
    emoji: '🐱',
    price: 0,
    badgeColor: '#A855F7'
  },
  {
    id: 'michi',
    name: 'Michi',
    tagline: 'Atigrado juguetón',
    bio: 'Naranjita curioso que siempre marca el compás con su colita.',
    emoji: '🧡',
    price: 50,
    badgeColor: '#F59E0B'
  },
  {
    id: 'luna',
    name: 'Luna',
    tagline: 'Estrellita de medianoche',
    bio: 'Violeta oscuro con una lunita brillante en la frente. Ama las melodías suaves.',
    emoji: '🌙',
    price: 70,
    badgeColor: '#6366F1'
  },
  {
    id: 'mochi',
    name: 'Mochi',
    tagline: 'Copito esponjoso',
    bio: 'Blanquita y suave como un malvavisco con cachetes rosados.',
    emoji: '🍡',
    price: 90,
    badgeColor: '#EC4899'
  },
  {
    id: 'nube',
    name: 'Nube',
    tagline: 'Cielo de algodón',
    bio: 'Celeste tranquilo que flota de alegría cuando hacés rachas largas.',
    emoji: '☁️',
    price: 110,
    badgeColor: '#38BDF8'
  },
  {
    id: 'chispita',
    name: 'Chispita',
    tagline: 'Calicó saltarín',
    bio: 'Manchitas de crema, durazno y ciruela. ¡Le encantan los ritmos rápidos!',
    emoji: '✨',
    price: 140,
    badgeColor: '#FB7185'
  },
  {
    id: 'princesa',
    name: 'Princesa Do-Re-Mi',
    tagline: 'Gatita especial de concierto',
    bio: 'Pelaje lila perlado brillante. Solo aparece cuando brillás en el piano.',
    emoji: '👑',
    price: 0,
    milestoneOnly: true,
    milestoneLabel: 'Completá Nivel 1 o juntá 15 estrellas ⭐',
    badgeColor: '#D946EF'
  }
];

export const ACCESSORIES_CATALOG: AccessoryDefinition[] = [
  {
    id: 'bow',
    name: 'Moñito Mágico',
    emoji: '🎀',
    slot: 'head',
    slotLabel: 'Cabeza',
    description: 'Un moñito rosa-lila súper coqueto para la orejita.',
    price: 25
  },
  {
    id: 'bell',
    name: 'Collar Cascabel',
    emoji: '🔔',
    slot: 'neck',
    slotLabel: 'Cuello',
    description: 'Collar violeta con cascabelito dorado brillante.',
    price: 30
  },
  {
    id: 'flower',
    name: 'Florcita de Cerezo',
    emoji: '🌸',
    slot: 'head',
    slotLabel: 'Cabeza',
    description: 'Una florcita pastel primaveral junto a la oreja.',
    price: 35
  },
  {
    id: 'star-glasses',
    name: 'Anteojos Estrella',
    emoji: '🌟',
    slot: 'face',
    slotLabel: 'Carita',
    description: 'Anteojos de estrella para brillar como una rockstar del piano.',
    price: 40
  },
  {
    id: 'rainbow-scarf',
    name: 'Bufanda Arcoíris',
    emoji: '🧣',
    slot: 'neck',
    slotLabel: 'Cuello',
    description: 'Bufanda abrigadita con rayas de colores pastel.',
    price: 45
  },
  {
    id: 'beret',
    name: 'Boina Musical',
    emoji: '🎨',
    slot: 'head',
    slotLabel: 'Cabeza',
    description: 'Boina de artista con nota musical bordada.',
    price: 55
  },
  {
    id: 'crown',
    name: 'Corona de Princesa',
    emoji: '👑',
    slot: 'head',
    slotLabel: 'Cabeza',
    description: 'Coronita dorada con gemita violeta para concertistas.',
    price: 60
  },
  {
    id: 'fairy-wings',
    name: 'Alitas de Hada',
    emoji: '🧚',
    slot: 'back',
    slotLabel: 'Espalda',
    description: 'Alitas translúcidas brillantes que aletean con la música.',
    price: 80
  }
];

export const KEY_EFFECTS_CATALOG: KeyEffectDefinition[] = [
  {
    id: 'sparkles',
    name: 'Estrellitas Doradas',
    emoji: '✨',
    description: 'Chispitas doradas suaves al tocar cada nota correcta.',
    price: 0,
    previewColor: '#FBBF24'
  },
  {
    id: 'ice-fire',
    name: 'Fuego Gris Hielo',
    emoji: '❄️',
    description: 'Llamas suaves gris hielo estilo Kassia cuando bajan las teclas.',
    price: 0,
    previewColor: '#94A3B8'
  },
  {
    id: 'paws',
    name: 'Huellitas Pastel',
    emoji: '🐾',
    description: 'Tiernas huellitas lila y rosa que saltan desde las teclas.',
    price: 30,
    previewColor: '#C084FC'
  },
  {
    id: 'hearts',
    name: 'Corazones Dulces',
    emoji: '💖',
    description: 'Lluvia de corazoncitos cada vez que acertás una nota.',
    price: 40,
    previewColor: '#F472B6'
  },
  {
    id: 'bubbles',
    name: 'Burbujas Mágicas',
    emoji: '🫧',
    description: 'Burbujitas iridiscentes flotando desde el teclado.',
    price: 50,
    previewColor: '#38BDF8'
  },
  {
    id: 'notes',
    name: 'Notas Voladoras',
    emoji: '🎵',
    description: 'Corcheas y semicorcheas de colores que bailan al ritmo.',
    price: 60,
    previewColor: '#8B5CF6'
  },
  {
    id: 'rainbow',
    name: 'Chispas Arcoíris',
    emoji: '🌈',
    description: 'Explosión multicolor de estrellas y destellos pastel.',
    price: 75,
    previewColor: '#EC4899'
  }
];

export const CAT_MAP: Record<CatId, CatDefinition> = CATS_CATALOG.reduce(
  (acc, item) => {
    acc[item.id] = item;
    return acc;
  },
  {} as Record<CatId, CatDefinition>
);

export const ACCESSORY_MAP: Record<AccessoryId, AccessoryDefinition> = ACCESSORIES_CATALOG.reduce(
  (acc, item) => {
    acc[item.id] = item;
    return acc;
  },
  {} as Record<AccessoryId, AccessoryDefinition>
);

export const KEY_EFFECT_MAP: Record<KeyEffectId, KeyEffectDefinition> = KEY_EFFECTS_CATALOG.reduce(
  (acc, item) => {
    acc[item.id] = item;
    return acc;
  },
  {} as Record<KeyEffectId, KeyEffectDefinition>
);

export { THEMES };

export type RewardCategory = 'cat' | 'accessory' | 'effect' | 'theme';

export function getRewardPrice(category: RewardCategory, id: string): number {
  if (category === 'cat') return CAT_MAP[id as CatId]?.price ?? 0;
  if (category === 'accessory') return ACCESSORY_MAP[id as AccessoryId]?.price ?? 0;
  if (category === 'effect') return KEY_EFFECT_MAP[id as KeyEffectId]?.price ?? 0;
  const theme = THEMES.find((t) => t.id === (id as ThemeId));
  return theme?.price ?? 0;
}

export const PRAISE_BY_STARS: Record<1 | 2 | 3, string[]> = {
  3: [
    '¡Miau-ravilloso, {name}! ¡Tocaste como una estrella brillante! 🌟',
    '¡Increíble, {name}! Lulú y sus amigos aplauden con sus patitas 🐾✨',
    '¡Sos una genia del piano, {name}! ¡Tres estrellas mágicas! 👑💜'
  ],
  2: [
    '¡Súper bien, {name}! Tus deditos ya vuelan por el teclado 🐾💜',
    '¡Qué lindo sonó, {name}! ¡Cada vez más cerca de las 3 estrellas! ✨',
    '¡Genial, {name}! Lulú está ronroneando de alegría por vos 🐱🎵'
  ],
  1: [
    '¡Lo lograste, {name}! Terminaste la canción entera, ¡qué orgullo! 💖',
    '¡Muy bien por practicar, {name}! Cada intento te hace más fuerte 🐾',
    '¡Brava, {name}! Lulú te manda un abrazo gigante de gatito 💜✨'
  ]
};

export const NEW_RECORD_PHRASES = [
  '¡Nuevo récord personal! ¡Te superaste! 🏆✨',
  '¡Wow, mejoraste tu propia marca! 🌟🐾',
  '¡Cada día tocás más lindo, récord nuevo! 💜🎉'
];

export const ENCOURAGE_PHRASES = [
  '¡Tranquila, {name}! Esta nota es un poquito traviesa 🐾 Probemos juntas.',
  '¡Casi, {name}! Respiremos suave y escuchemos cómo suena esta tecla 💜',
  '¡Vos podés, {name}! Hasta los gatitos practican despacito primero 🐱✨'
];

export const GREETING_PHRASES = [
  '¡Hola, {name}! ¿Tocamos una melodía linda hoy? 🐾💜',
  '¡Miau! Qué alegría verte, {name}. El piano te estaba esperando 🎹✨',
  '¡Lista para juntar pescaditos y música mágica, {name}? 🐟🎵'
];

export const DAILY_GOAL_PHRASES = [
  '¡Completaste la Misión del Día! +20 Pescaditos para el Refugio 🐟🎉',
  '¡Misión Diaria cumplida! Lulú está súper feliz de practicar con vos 💜'
];

function formatName(template: string, studentName: string): string {
  const safeName = studentName.trim() || 'Oli';
  return template.replace(/\{name\}/g, safeName);
}

export function pickCelebrationPhrase(
  stars: 1 | 2 | 3,
  studentName: string,
  seed = 0
): string {
  const pool = PRAISE_BY_STARS[stars];
  const idx = Math.abs(seed) % pool.length;
  return formatName(pool[idx], studentName);
}

export function pickEncouragePhrase(studentName: string, seed = 0): string {
  const idx = Math.abs(seed) % ENCOURAGE_PHRASES.length;
  return formatName(ENCOURAGE_PHRASES[idx], studentName);
}

export function pickGreetingPhrase(studentName: string, seed = 0): string {
  const idx = Math.abs(seed) % GREETING_PHRASES.length;
  return formatName(GREETING_PHRASES[idx], studentName);
}
