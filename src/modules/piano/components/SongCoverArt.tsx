import React, { useId } from 'react';
import type { SongbookGenre } from '../data/songbookHelper';

export interface SongCoverArtProps {
  songId: string;
  title: string;
  artist?: string;
  emoji?: string;
  genre?: SongbookGenre | 'midi';
  featured?: boolean;
  className?: string;
}

type CoverMotif =
  | 'spooky-kitten-skulls'
  | 'moon-stars'
  | 'snowflakes'
  | 'ocean-waves'
  | 'piano-keys'
  | 'castle-magic'
  | 'cherry-blossoms'
  | 'arcade-blocks'
  | 'music-vinyl'
  | 'rose-petals'
  | 'forest-pines'
  | 'cat-paws'
  | 'sunset-clouds';

interface CoverTheme {
  from: string;
  via: string;
  to: string;
  glow: string;
  ink: string;
  accent: string;
  motif: CoverMotif;
  defaultEmoji: string;
  /** Optional secondary color for cat fur/accents so covers feel bespoke */
  catFur?: string;
  /** Optional angle orientation: 'diag' | 'wide' | 'steep' */
  angle?: 'diag' | 'wide' | 'steep';
}

const GENRE_META: Record<
  SongbookGenre | 'midi',
  { label: string; emoji: string; fallback: CoverTheme }
> = {
  clasica: {
    label: 'Clásica',
    emoji: '🎻',
    fallback: {
      from: '#2e1065',
      via: '#6d28d9',
      to: '#db2777',
      glow: '#fde68a',
      ink: '#faf5ff',
      accent: '#fde047',
      motif: 'piano-keys',
      defaultEmoji: '🎹',
      catFur: '#fff7ed'
    }
  },
  pop: {
    label: 'Pop',
    emoji: '🎤',
    fallback: {
      from: '#1e1b4b',
      via: '#4f46e5',
      to: '#ec4899',
      glow: '#f5d0fe',
      ink: '#ffffff',
      accent: '#fde047',
      motif: 'music-vinyl',
      defaultEmoji: '🎵',
      catFur: '#fdf4ff'
    }
  },
  'cine-anime': {
    label: 'Cine & Anime',
    emoji: '🎬',
    fallback: {
      from: '#0c4a6e',
      via: '#2563eb',
      to: '#c084fc',
      glow: '#e0f2fe',
      ink: '#ffffff',
      accent: '#fef08a',
      motif: 'castle-magic',
      defaultEmoji: '✨',
      catFur: '#fffdff'
    }
  },
  'juegos-clasicos': {
    label: 'Juegos',
    emoji: '🎮',
    fallback: {
      from: '#064e3b',
      via: '#0d9488',
      to: '#6366f1',
      glow: '#a7f3d0',
      ink: '#ecfdf5',
      accent: '#fde047',
      motif: 'arcade-blocks',
      defaultEmoji: '🎮',
      catFur: '#fefce8'
    }
  },
  midi: {
    label: 'MIDI',
    emoji: '💜',
    fallback: {
      from: '#3b0764',
      via: '#9333ea',
      to: '#ec4899',
      glow: '#f5d0fe',
      ink: '#ffffff',
      accent: '#fde047',
      motif: 'music-vinyl',
      defaultEmoji: '🎼',
      catFur: '#faf5ff'
    }
  }
};

/**
 * Curated Mundo Gatitos cover art registry for all 40 songs in Oli Piano's Cancionero Libre.
 */
const SONG_COVER_THEMES: Record<string, CoverTheme> = {
  // ── Clásica (10) ──────────────────────────────────────────────────────────
  'para-elisa': {
    from: '#4c0519',
    via: '#9f1239',
    to: '#f43f5e',
    glow: '#fda4af',
    ink: '#fff1f2',
    accent: '#fde68a',
    motif: 'piano-keys',
    defaultEmoji: '🎹',
    catFur: '#fff5f7',
    angle: 'diag'
  },
  'himno-alegria': {
    from: '#1e1b4b',
    via: '#4338ca',
    to: '#f59e0b',
    glow: '#fde047',
    ink: '#eef2ff',
    accent: '#fef08a',
    motif: 'cat-paws',
    defaultEmoji: '✨',
    catFur: '#fef9c3',
    angle: 'wide'
  },
  'claro-de-luna': {
    from: '#0f172a',
    via: '#1e1b4b',
    to: '#5b21b6',
    glow: '#fde68a',
    ink: '#e0e7ff',
    accent: '#fef08a',
    motif: 'moon-stars',
    defaultEmoji: '🌙',
    catFur: '#ede9fe',
    angle: 'steep'
  },
  'danse-macabre': {
    from: '#14072b',
    via: '#3b0764',
    to: '#7e22ce',
    glow: '#e879f9',
    ink: '#faf5ff',
    accent: '#fef08a',
    motif: 'spooky-kitten-skulls',
    defaultEmoji: '🎻',
    catFur: '#f3e8ff',
    angle: 'diag'
  },
  'canon-pachelbel': {
    from: '#7c2d12',
    via: '#ea580c',
    to: '#fbbf24',
    glow: '#fef3c7',
    ink: '#fffbeb',
    accent: '#fde68a',
    motif: 'cherry-blossoms',
    defaultEmoji: '🌸',
    catFur: '#fff7ed',
    angle: 'wide'
  },
  'canon-en-re': {
    from: '#3b0764',
    via: '#9d174d',
    to: '#f59e0b',
    glow: '#fef3c7',
    ink: '#fffbeb',
    accent: '#fde68a',
    motif: 'rose-petals',
    defaultEmoji: '🕊️',
    catFur: '#fff7ed',
    angle: 'diag'
  },
  'marcha-turca': {
    from: '#450a0a',
    via: '#b91c1c',
    to: '#f59e0b',
    glow: '#fde047',
    ink: '#fef2f2',
    accent: '#fed7aa',
    motif: 'piano-keys',
    defaultEmoji: '🎺',
    catFur: '#ffedd5',
    angle: 'diag'
  },
  'lago-cisnes': {
    from: '#0c1445',
    via: '#1d4ed8',
    to: '#38bdf8',
    glow: '#e0f2fe',
    ink: '#f0f9ff',
    accent: '#bae6fd',
    motif: 'snowflakes',
    defaultEmoji: '🦢',
    catFur: '#f8fafc',
    angle: 'steep'
  },
  'minueto-en-sol': {
    from: '#064e3b',
    via: '#0d9488',
    to: '#34d399',
    glow: '#d1fae5',
    ink: '#ecfdf5',
    accent: '#fef08a',
    motif: 'cherry-blossoms',
    defaultEmoji: '🎼',
    catFur: '#f0fdf4',
    angle: 'wide'
  },
  'la-primavera': {
    from: '#0369a1',
    via: '#10b981',
    to: '#f472b6',
    glow: '#fbcfe8',
    ink: '#ffffff',
    accent: '#fef08a',
    motif: 'cherry-blossoms',
    defaultEmoji: '🌷',
    catFur: '#fff1f2',
    angle: 'diag'
  },
  'cancion-de-cuna': {
    from: '#1e1b4b',
    via: '#4f46e5',
    to: '#c084fc',
    glow: '#f5d0fe',
    ink: '#f5f3ff',
    accent: '#fde68a',
    motif: 'moon-stars',
    defaultEmoji: '💤',
    catFur: '#faf5ff',
    angle: 'steep'
  },

  // ── Pop (10) ──────────────────────────────────────────────────────────────
  'river-flows-in-you': {
    from: '#082f49',
    via: '#0284c7',
    to: '#38bdf8',
    glow: '#bae6fd',
    ink: '#f0f9ff',
    accent: '#e0f2fe',
    motif: 'ocean-waves',
    defaultEmoji: '🌊',
    catFur: '#f0f9ff',
    angle: 'wide'
  },
  'nuvole-bianche': {
    from: '#1d4ed8',
    via: '#60a5fa',
    to: '#c4b5fd',
    glow: '#ffffff',
    ink: '#ffffff',
    accent: '#fef08a',
    motif: 'sunset-clouds',
    defaultEmoji: '☁️',
    catFur: '#ffffff',
    angle: 'diag'
  },
  'let-it-be': {
    from: '#2e1065',
    via: '#7e22ce',
    to: '#f59e0b',
    glow: '#fde68a',
    ink: '#faf5ff',
    accent: '#fed7aa',
    motif: 'music-vinyl',
    defaultEmoji: '🎸',
    catFur: '#fef3c7',
    angle: 'diag'
  },
  imagine: {
    from: '#1e3a8a',
    via: '#6366f1',
    to: '#f9a8d4',
    glow: '#fef08a',
    ink: '#ffffff',
    accent: '#fde68a',
    motif: 'sunset-clouds',
    defaultEmoji: '🕊️',
    catFur: '#fdf2f8',
    angle: 'wide'
  },
  clocks: {
    from: '#090d2c',
    via: '#1d4ed8',
    to: '#06b6d4',
    glow: '#67e8f9',
    ink: '#ecfeff',
    accent: '#f0abfc',
    motif: 'piano-keys',
    defaultEmoji: '🕰️',
    catFur: '#e0f2fe',
    angle: 'steep'
  },
  'viva-la-vida': {
    from: '#3b0764',
    via: '#be123c',
    to: '#f59e0b',
    glow: '#fde047',
    ink: '#fff7ed',
    accent: '#fef08a',
    motif: 'castle-magic',
    defaultEmoji: '👑',
    catFur: '#fef3c7',
    angle: 'diag'
  },
  'a-thousand-miles': {
    from: '#581c87',
    via: '#db2777',
    to: '#fb923c',
    glow: '#fbcfe8',
    ink: '#fff1f2',
    accent: '#fef08a',
    motif: 'piano-keys',
    defaultEmoji: '🚗',
    catFur: '#fdf2f8',
    angle: 'wide'
  },
  'someone-like-you': {
    from: '#18181b',
    via: '#581c87',
    to: '#be185d',
    glow: '#f5d0fe',
    ink: '#fdf4ff',
    accent: '#fbcfe8',
    motif: 'music-vinyl',
    defaultEmoji: '🎤',
    catFur: '#f5f3ff',
    angle: 'steep'
  },
  perfect: {
    from: '#4c0519',
    via: '#be185d',
    to: '#f472b6',
    glow: '#fce7f3',
    ink: '#fff1f2',
    accent: '#fde68a',
    motif: 'rose-petals',
    defaultEmoji: '💖',
    catFur: '#fff5f7',
    angle: 'diag'
  },
  hallelujah: {
    from: '#1e1b4b',
    via: '#6d28d9',
    to: '#d97706',
    glow: '#fef08a',
    ink: '#fffbeb',
    accent: '#fde68a',
    motif: 'music-vinyl',
    defaultEmoji: '✨',
    catFur: '#fef3c7',
    angle: 'wide'
  },

  // ── Cine / Disney / Anime (10) ────────────────────────────────────────────
  'libre-soy-frozen': {
    from: '#0c4a6e',
    via: '#0284c7',
    to: '#67e8f9',
    glow: '#e0f2fe',
    ink: '#f0f9ff',
    accent: '#cffafe',
    motif: 'snowflakes',
    defaultEmoji: '❄️',
    catFur: '#f0f9ff',
    angle: 'diag'
  },
  'un-mundo-ideal': {
    from: '#172554',
    via: '#4f46e5',
    to: '#d946ef',
    glow: '#fde047',
    ink: '#f5f3ff',
    accent: '#fef08a',
    motif: 'moon-stars',
    defaultEmoji: '🪔',
    catFur: '#fae8ff',
    angle: 'wide'
  },
  'bella-y-bestia': {
    from: '#311042',
    via: '#9f1239',
    to: '#f59e0b',
    glow: '#fde68a',
    ink: '#fff7ed',
    accent: '#fda4af',
    motif: 'rose-petals',
    defaultEmoji: '🌹',
    catFur: '#fffbeb',
    angle: 'diag'
  },
  'recuerdame-coco': {
    from: '#451a03',
    via: '#ea580c',
    to: '#db2777',
    glow: '#fde047',
    ink: '#fff7ed',
    accent: '#fef08a',
    motif: 'rose-petals',
    defaultEmoji: '🌼',
    catFur: '#fef3c7',
    angle: 'wide'
  },
  'harry-potter': {
    from: '#0f172a',
    via: '#312e81',
    to: '#7c3aed',
    glow: '#fde047',
    ink: '#eef2ff',
    accent: '#fef08a',
    motif: 'castle-magic',
    defaultEmoji: '⚡',
    catFur: '#ede9fe',
    angle: 'steep'
  },
  'piratas-del-caribe': {
    from: '#042f2e',
    via: '#0f766e',
    to: '#d97706',
    glow: '#fed7aa',
    ink: '#f0fdfa',
    accent: '#fde68a',
    motif: 'ocean-waves',
    defaultEmoji: '🏴‍☠️',
    catFur: '#fef3c7',
    angle: 'diag'
  },
  'chihiro-always-with-me': {
    from: '#1e3a8a',
    via: '#38bdf8',
    to: '#f472b6',
    glow: '#fce7f3',
    ink: '#ffffff',
    accent: '#fef08a',
    motif: 'cherry-blossoms',
    defaultEmoji: '🏮',
    catFur: '#fff1f2',
    angle: 'wide'
  },
  'totoro-tema': {
    from: '#052e16',
    via: '#15803d',
    to: '#4ade80',
    glow: '#fef08a',
    ink: '#f0fdf4',
    accent: '#dcfce7',
    motif: 'forest-pines',
    defaultEmoji: '🌿',
    catFur: '#ecfdf5',
    angle: 'diag'
  },
  'castillo-ambulante': {
    from: '#1e1b4b',
    via: '#2563eb',
    to: '#f97316',
    glow: '#fed7aa',
    ink: '#eff6ff',
    accent: '#fef08a',
    motif: 'castle-magic',
    defaultEmoji: '🏰',
    catFur: '#fff7ed',
    angle: 'wide'
  },
  'blue-bird-anime': {
    from: '#0c4a6e',
    via: '#0284c7',
    to: '#38bdf8',
    glow: '#e0f2fe',
    ink: '#ffffff',
    accent: '#fef08a',
    motif: 'ocean-waves',
    defaultEmoji: '🐦',
    catFur: '#e0f2fe',
    angle: 'diag'
  },

  // ── Juegos & Clásicos (10) ────────────────────────────────────────────────
  'super-mario': {
    from: '#1d4ed8',
    via: '#ef4444',
    to: '#f59e0b',
    glow: '#fef08a',
    ink: '#ffffff',
    accent: '#fde047',
    motif: 'arcade-blocks',
    defaultEmoji: '🍄',
    catFur: '#fef9c3',
    angle: 'wide'
  },
  'minecraft-sweden': {
    from: '#064e3b',
    via: '#16a34a',
    to: '#38bdf8',
    glow: '#bbf7d0',
    ink: '#f0fdf4',
    accent: '#fde68a',
    motif: 'arcade-blocks',
    defaultEmoji: '🟩',
    catFur: '#dcfce7',
    angle: 'diag'
  },
  'tetris-tema': {
    from: '#1e1b4b',
    via: '#7c3aed',
    to: '#06b6d4',
    glow: '#a5f3fc',
    ink: '#f5f3ff',
    accent: '#fde047',
    motif: 'arcade-blocks',
    defaultEmoji: '🧱',
    catFur: '#e0f2fe',
    angle: 'steep'
  },
  'zelda-lullaby': {
    from: '#064e3b',
    via: '#1d4ed8',
    to: '#eab308',
    glow: '#fef08a',
    ink: '#ecfdf5',
    accent: '#fde047',
    motif: 'castle-magic',
    defaultEmoji: '🗡️',
    catFur: '#fefce8',
    angle: 'diag'
  },
  'undertale-megalovania': {
    from: '#020617',
    via: '#1d4ed8',
    to: '#06b6d4',
    glow: '#67e8f9',
    ink: '#ecfeff',
    accent: '#f472b6',
    motif: 'arcade-blocks',
    defaultEmoji: '💀',
    catFur: '#e0f2fe',
    angle: 'steep'
  },
  'gravity-falls': {
    from: '#052e16',
    via: '#0f766e',
    to: '#d97706',
    glow: '#fde047',
    ink: '#ecfdf5',
    accent: '#a7f3d0',
    motif: 'forest-pines',
    defaultEmoji: '🌲',
    catFur: '#fef3c7',
    angle: 'diag'
  },
  'cumpleanos-feliz': {
    from: '#701a75',
    via: '#ec4899',
    to: '#f59e0b',
    glow: '#fef08a',
    ink: '#fdf2f8',
    accent: '#fbcfe8',
    motif: 'cat-paws',
    defaultEmoji: '🎂',
    catFur: '#fff1f2',
    angle: 'wide'
  },
  'estrellita-twinkle': {
    from: '#1e1b4b',
    via: '#4f46e5',
    to: '#38bdf8',
    glow: '#fef08a',
    ink: '#eef2ff',
    accent: '#fde047',
    motif: 'moon-stars',
    defaultEmoji: '⭐',
    catFur: '#fef9c3',
    angle: 'diag'
  },
  'noche-de-paz': {
    from: '#0f172a',
    via: '#1e3a8a',
    to: '#0f766e',
    glow: '#fef08a',
    ink: '#f0fdfa',
    accent: '#fde68a',
    motif: 'moon-stars',
    defaultEmoji: '🎄',
    catFur: '#f8fafc',
    angle: 'steep'
  },
  'pantera-rosa': {
    from: '#4a044e',
    via: '#db2777',
    to: '#f472b6',
    glow: '#fbcfe8',
    ink: '#fdf2f8',
    accent: '#fef08a',
    motif: 'cat-paws',
    defaultEmoji: '🐾',
    catFur: '#fbcfe8',
    angle: 'diag'
  }
};

const MIDI_ROTATION_PALETTES: CoverTheme[] = [
  {
    from: '#3b0764',
    via: '#9333ea',
    to: '#ec4899',
    glow: '#f5d0fe',
    ink: '#faf5ff',
    accent: '#fde047',
    motif: 'music-vinyl',
    defaultEmoji: '🎼',
    catFur: '#faf5ff'
  },
  {
    from: '#172554',
    via: '#2563eb',
    to: '#06b6d4',
    glow: '#bae6fd',
    ink: '#f0f9ff',
    accent: '#fef08a',
    motif: 'piano-keys',
    defaultEmoji: '🎹',
    catFur: '#e0f2fe'
  },
  {
    from: '#4c0519',
    via: '#be185d',
    to: '#f59e0b',
    glow: '#fde68a',
    ink: '#fff1f2',
    accent: '#fef08a',
    motif: 'cat-paws',
    defaultEmoji: '🎵',
    catFur: '#fff7ed'
  },
  {
    from: '#064e3b',
    via: '#0d9488',
    to: '#8b5cf6',
    glow: '#d1fae5',
    ink: '#ecfdf5',
    accent: '#fde047',
    motif: 'moon-stars',
    defaultEmoji: '🎶',
    catFur: '#f0fdf4'
  }
];

function hashString(input: string): number {
  let hash = 0;
  for (let i = 0; i < input.length; i += 1) {
    hash = (hash * 31 + input.charCodeAt(i)) >>> 0;
  }
  return hash;
}

function normalizeSongId(songId: string): string {
  return songId
    .trim()
    .toLowerCase()
    .replace(/^sb-/, '')
    .replace(/-(facil|medio|dificil|desafio)$/, '');
}

function resolveCoverTheme(
  songId: string,
  title: string,
  genre?: SongbookGenre | 'midi'
): CoverTheme {
  const direct = SONG_COVER_THEMES[songId];
  if (direct) return direct;

  const normalized = normalizeSongId(songId);
  const byNormalized = SONG_COVER_THEMES[normalized];
  if (byNormalized) return byNormalized;

  if (genre === 'midi' || songId.startsWith('midi') || songId.startsWith('custom')) {
    const idx = hashString(songId || title) % MIDI_ROTATION_PALETTES.length;
    return MIDI_ROTATION_PALETTES[idx];
  }

  if (genre && GENRE_META[genre]) {
    return GENRE_META[genre].fallback;
  }

  const idx = hashString(songId || title) % MIDI_ROTATION_PALETTES.length;
  return MIDI_ROTATION_PALETTES[idx];
}

function getGradientCoords(angle?: CoverTheme['angle']) {
  if (angle === 'wide') {
    return { x1: '0%', y1: '20%', x2: '100%', y2: '80%' };
  }
  if (angle === 'steep') {
    return { x1: '10%', y1: '0%', x2: '90%', y2: '100%' };
  }
  return { x1: '0%', y1: '0%', x2: '100%', y2: '100%' };
}

/**
 * Reusable 4-point sparkle star helper.
 */
const SparkleStar: React.FC<{
  cx: number;
  cy: number;
  r: number;
  fill: string;
  opacity?: number;
}> = ({ cx, cy, r, fill, opacity = 0.85 }) => {
  const inner = r * 0.28;
  const d = [
    `M ${cx} ${cy - r}`,
    `Q ${cx + inner} ${cy - inner} ${cx + r} ${cy}`,
    `Q ${cx + inner} ${cy + inner} ${cx} ${cy + r}`,
    `Q ${cx - inner} ${cy + inner} ${cx - r} ${cy}`,
    `Q ${cx - inner} ${cy - inner} ${cx} ${cy - r} Z`
  ].join(' ');
  return <path d={d} fill={fill} opacity={opacity} />;
};

/**
 * Cute friendly kawaii skull helper for Danse Macabre!
 */
const KawaiiSkull: React.FC<{
  x: number;
  y: number;
  scale?: number;
  rotate?: number;
  fill: string;
  cheek: string;
}> = ({ x, y, scale = 1, rotate = 0, fill, cheek }) => (
  <g transform={`translate(${x}, ${y}) rotate(${rotate}) scale(${scale})`}>
    {/* Rounded cranium */}
    <ellipse cx="0" cy="-3" rx="16" ry="13.5" fill={fill} opacity="0.95" />
    {/* Cute rounded jaw */}
    <rect x="-9" y="6" width="18" height="9" rx="4.5" fill={fill} opacity="0.95" />
    {/* Cute tooth notches */}
    <line x1="-3.5" y1="10.5" x2="-3.5" y2="14.5" stroke="#3b0764" strokeWidth="1.6" strokeLinecap="round" opacity="0.6" />
    <line x1="0" y1="10.5" x2="0" y2="14.8" stroke="#3b0764" strokeWidth="1.6" strokeLinecap="round" opacity="0.6" />
    <line x1="3.5" y1="10.5" x2="3.5" y2="14.5" stroke="#3b0764" strokeWidth="1.6" strokeLinecap="round" opacity="0.6" />
    {/* Big kawaii happy eyes */}
    <circle cx="-6" cy="-2" r="3.6" fill="#2e1065" />
    <circle cx="6" cy="-2" r="3.6" fill="#2e1065" />
    {/* Sparkle catchlights */}
    <circle cx="-7.1" cy="-3.2" r="1.2" fill="#ffffff" />
    <circle cx="4.9" cy="-3.2" r="1.2" fill="#ffffff" />
    <circle cx="-4.8" cy="-0.8" r="0.6" fill="#ffffff" opacity="0.8" />
    <circle cx="7.2" cy="-0.8" r="0.6" fill="#ffffff" opacity="0.8" />
    {/* Tiny upside-down heart nose */}
    <path d="M 0 1.2 L -1.8 4 L 1.8 4 Z" fill="#4c1d95" opacity="0.85" />
    {/* Rosy kawaii cheeks */}
    <ellipse cx="-10.5" cy="2.2" rx="2.6" ry="1.5" fill={cheek} opacity="0.7" />
    <ellipse cx="10.5" cy="2.2" rx="2.6" ry="1.5" fill={cheek} opacity="0.7" />
  </g>
);

/**
 * Reusable miniature paw print helper.
 */
const PawPrint: React.FC<{
  x: number;
  y: number;
  scale?: number;
  rotate?: number;
  fill: string;
  opacity?: number;
}> = ({ x, y, scale = 1, rotate = 0, fill, opacity = 0.28 }) => (
  <g transform={`translate(${x}, ${y}) rotate(${rotate}) scale(${scale})`} fill={fill} opacity={opacity}>
    <ellipse cx="0" cy="4" rx="7.5" ry="6" />
    <circle cx="-8.5" cy="-4" r="3.2" />
    <circle cx="-3" cy="-8" r="3.3" />
    <circle cx="3.2" cy="-8" r="3.3" />
    <circle cx="8.5" cy="-4" r="3.2" />
  </g>
);

/**
 * Renders the themed Mundo Gatitos SVG scene for each cover motif.
 */
const MotifScene: React.FC<{
  motif: CoverMotif;
  ink: string;
  accent: string;
  glow: string;
  catFur: string;
  glowGradId: string;
}> = ({ motif, ink, accent, glow, catFur, glowGradId }) => {
  switch (motif) {
    case 'spooky-kitten-skulls':
      return (
        <g>
          {/* Glowing violet-lavender full moon behind wisps */}
          <circle cx="292" cy="42" r="34" fill={`url(#${glowGradId})`} opacity="0.65" />
          <circle cx="292" cy="42" r="22" fill={accent} opacity="0.28" />
          <circle cx="292" cy="42" r="18" fill={ink} opacity="0.24" />
          {/* Delicate cobweb in upper-right corner */}
          <g stroke={ink} strokeWidth="0.9" fill="none" opacity="0.22">
            <path d="M 360 0 L 312 18 M 360 0 L 325 40 M 360 0 L 344 54" />
            <path d="M 332 10 Q 338 22 349 28" />
            <path d="M 318 16 Q 328 32 346 43" />
          </g>
          {/* Spooky rolling midnight hills */}
          <path d="M 0 116 Q 90 94 185 114 T 360 108 L 360 140 L 0 140 Z" fill="#090314" opacity="0.34" />

          {/* LEFT HERO: Playful Spooky Kitten (adorable cat ears + smiling ^ ^ eyes + bow!) */}
          <g transform="translate(74, 88)">
            {/* Soft ghostly glow behind kitten */}
            <circle cx="0" cy="-2" r="38" fill={`url(#${glowGradId})`} opacity="0.48" />
            {/* Playful curled tail */}
            <path
              d="M -22 24 C -38 20 -42 2 -30 -4 C -24 -7 -21 0 -25 5"
              fill="none"
              stroke={catFur}
              strokeWidth="5"
              strokeLinecap="round"
              opacity="0.9"
            />
            {/* Cozy round body */}
            <ellipse cx="0" cy="24" rx="22" ry="18" fill={catFur} opacity="0.92" />
            {/* Pointy cat ears */}
            <path d="M -21 -8 L -26 -31 L -6 -19 Z" fill={catFur} stroke="#4c1d95" strokeWidth="1.4" strokeLinejoin="round" />
            <path d="M 21 -8 L 26 -31 L 6 -19 Z" fill={catFur} stroke="#4c1d95" strokeWidth="1.4" strokeLinejoin="round" />
            <path d="M -18 -11 L -21 -24 L -10 -17 Z" fill="#f0abfc" opacity="0.85" />
            <path d="M 18 -11 L 21 -24 L 10 -17 Z" fill="#f0abfc" opacity="0.85" />
            {/* Kitten head */}
            <ellipse cx="0" cy="-4" rx="23" ry="19" fill={catFur} stroke="#4c1d95" strokeWidth="1.4" />
            {/* Cute little spooky-chic purple bowtie at neck */}
            <path d="M 0 14 L -9 9 L -9 19 Z M 0 14 L 9 9 L 9 19 Z" fill="#c084fc" />
            <circle cx="0" cy="14" r="3" fill={accent} />
            {/* Happy arched smiling eyes (^ ^) */}
            <path d="M -12 -5 Q -8 -11 -4 -5" fill="none" stroke="#2e1065" strokeWidth="2.4" strokeLinecap="round" />
            <path d="M 4 -5 Q 8 -11 12 -5" fill="none" stroke="#2e1065" strokeWidth="2.4" strokeLinecap="round" />
            {/* Rosy cheeks */}
            <ellipse cx="-14" cy="1" rx="4" ry="2.2" fill="#f472b6" opacity="0.65" />
            <ellipse cx="14" cy="1" rx="4" ry="2.2" fill="#f472b6" opacity="0.65" />
            {/* Tiny pink nose & cute :3 mouth */}
            <path d="M -2.2 -0.5 L 2.2 -0.5 L 0 2.2 Z" fill="#ec4899" />
            <path d="M -4.2 3.8 Q -2 6 0 3.5 Q 2 6 4.2 3.8" fill="none" stroke="#2e1065" strokeWidth="1.6" strokeLinecap="round" />
            {/* Whiskers */}
            <g stroke="#6b21a8" strokeWidth="1.2" strokeLinecap="round" opacity="0.7">
              <line x1="-18" y1="-1" x2="-29" y2="-3" />
              <line x1="-18" y1="3" x2="-28" y2="5" />
              <line x1="18" y1="-1" x2="29" y2="-3" />
              <line x1="18" y1="3" x2="28" y2="5" />
            </g>
            {/* Tiny waving paws */}
            <ellipse cx="-14" cy="20" rx="5.5" ry="4" fill={catFur} stroke="#4c1d95" strokeWidth="1.2" />
            <ellipse cx="14" cy="20" rx="5.5" ry="4" fill={catFur} stroke="#4c1d95" strokeWidth="1.2" />
          </g>

          {/* RIGHT HERO: Friendly Kawaii Little Skulls dancing! */}
          <KawaiiSkull x={274} y={96} scale={0.95} rotate={-10} fill={ink} cheek="#f0abfc" />
          <KawaiiSkull x={324} y={76} scale={0.74} rotate={12} fill={ink} cheek="#f472b6" />
          <KawaiiSkull x={244} y={62} scale={0.56} rotate={-16} fill={ink} cheek="#c084fc" />

          {/* Floating musical notes dancing across the scene */}
          <g fill={accent} opacity="0.9">
            {/* Beamed eighth notes */}
            <g transform="translate(122, 46) rotate(-8)">
              <ellipse cx="0" cy="14" rx="4.2" ry="3" />
              <ellipse cx="13" cy="11" rx="4.2" ry="3" />
              <path d="M 3.6 13 L 3.6 0 L 16.6 -3 L 16.6 10" fill="none" stroke={accent} strokeWidth="2.2" strokeLinecap="round" />
            </g>
            {/* Single note near skulls */}
            <g transform="translate(298, 44) rotate(10)">
              <ellipse cx="0" cy="12" rx="3.8" ry="2.7" />
              <path d="M 3.2 11 L 3.2 -2 Q 10 0 9 5" fill="none" stroke={accent} strokeWidth="2.1" strokeLinecap="round" />
            </g>
          </g>

          {/* Twinkling violet-gold sparkles */}
          <SparkleStar cx={34} cy={46} r={5.5} fill={accent} opacity={0.9} />
          <SparkleStar cx={136} cy={96} r={4} fill={glow} opacity={0.85} />
          <SparkleStar cx={228} cy={104} r={4.5} fill={accent} opacity={0.8} />
          <SparkleStar cx={342} cy={44} r={5} fill={glow} opacity={0.85} />
        </g>
      );

    case 'moon-stars':
      return (
        <g>
          {/* Soft nebula clouds */}
          <ellipse cx="86" cy="84" rx="68" ry="38" fill={`url(#${glowGradId})`} opacity="0.45" />
          <ellipse cx="290" cy="70" rx="62" ry="36" fill={`url(#${glowGradId})`} opacity="0.32" />

          {/* LEFT HERO: Glowing Crescent Moon + Sleepy Curled Moon-Kitten */}
          <g transform="translate(76, 80)">
            {/* Crescent moon */}
            <path
              d="M 10 -34 A 34 34 0 1 0 30 22 A 26 26 0 1 1 10 -34 Z"
              fill={accent}
              opacity="0.9"
            />
            {/* Sleepy kitten resting inside crescent */}
            <g transform="translate(2, 5)">
              <path d="M -11 -4 L -15 -18 L -3 -11 Z" fill={catFur} />
              <path d="M 11 -4 L 15 -18 L 3 -11 Z" fill={catFur} />
              <path d="M -10 -6 L -12 -14 L -5 -10 Z" fill="#f9a8d4" opacity="0.7" />
              <path d="M 10 -6 L 12 -14 L 5 -10 Z" fill="#f9a8d4" opacity="0.7" />
              <ellipse cx="0" cy="0" rx="14" ry="11.5" fill={catFur} />
              {/* Closed sleepy eyes */}
              <path d="M -8 -1 Q -5 2 -2 -1" fill="none" stroke="#312e81" strokeWidth="1.8" strokeLinecap="round" />
              <path d="M 2 -1 Q 5 2 8 -1" fill="none" stroke="#312e81" strokeWidth="1.8" strokeLinecap="round" />
              <ellipse cx="-9" cy="2.5" rx="2.5" ry="1.3" fill="#f472b6" opacity="0.55" />
              <ellipse cx="9" cy="2.5" rx="2.5" ry="1.3" fill="#f472b6" opacity="0.55" />
              {/* Curled tail dangling */}
              <path d="M 12 8 C 21 12 22 22 14 25" fill="none" stroke={catFur} strokeWidth="3.8" strokeLinecap="round" />
            </g>
          </g>

          {/* RIGHT HERO: Starry Paw-Print Constellation */}
          <g>
            {/* Constellation lines */}
            <g stroke={ink} strokeWidth="1.1" strokeDasharray="3 3" opacity="0.45">
              <line x1="258" y1="62" x2="278" y2="48" />
              <line x1="278" y1="48" x2="304" y2="52" />
              <line x1="304" y1="52" x2="320" y2="70" />
              <line x1="258" y1="62" x2="286" y2="86" />
              <line x1="286" y1="86" x2="320" y2="70" />
              <line x1="286" y1="86" x2="294" y2="112" />
            </g>
            {/* Glowing constellation nodes */}
            <SparkleStar cx={258} cy={62} r={5.5} fill={accent} />
            <SparkleStar cx={278} cy={48} r={6.5} fill={ink} />
            <SparkleStar cx={304} cy={52} r={5} fill={accent} />
            <SparkleStar cx={320} cy={70} r={6} fill={ink} />
            <SparkleStar cx={286} cy={86} r={7.5} fill={accent} />
            <SparkleStar cx={294} cy={112} r={4.5} fill={ink} />
            {/* Faint decorative paw-print star glow */}
            <PawPrint x={288} y={82} scale={1.15} rotate={-12} fill={ink} opacity={0.14} />
          </g>

          {/* Scattered distant stars */}
          <circle cx="144" cy="44" r="1.8" fill={ink} opacity="0.7" />
          <circle cx="222" cy="40" r="2.2" fill={accent} opacity="0.8" />
          <circle cx="130" cy="110" r="1.6" fill={ink} opacity="0.6" />
          <circle cx="338" cy="108" r="2" fill={accent} opacity="0.7" />
          <SparkleStar cx={34} cy={44} r={4.5} fill={ink} opacity={0.75} />
        </g>
      );

    case 'snowflakes':
      return (
        <g>
          {/* Flowing crystalline aurora ribbons */}
          <path
            d="M -10 56 Q 90 22 180 62 T 370 40"
            fill="none"
            stroke={glow}
            strokeWidth="18"
            strokeLinecap="round"
            opacity="0.16"
          />
          <path
            d="M -10 92 Q 110 120 210 82 T 370 96"
            fill="none"
            stroke={accent}
            strokeWidth="12"
            strokeLinecap="round"
            opacity="0.14"
          />

          {/* LEFT HERO: Snowy Crystal Kitten with tiny ice tiara */}
          <g transform="translate(74, 92)">
            <circle cx="0" cy="-4" r="34" fill={`url(#${glowGradId})`} opacity="0.45" />
            <ellipse cx="0" cy="22" rx="20" ry="15" fill={catFur} opacity="0.92" />
            {/* Ears */}
            <path d="M -18 -7 L -22 -27 L -5 -16 Z" fill={catFur} />
            <path d="M 18 -7 L 22 -27 L 5 -16 Z" fill={catFur} />
            <path d="M -15 -9 L -18 -21 L -8 -14 Z" fill="#7dd3fc" opacity="0.75" />
            <path d="M 15 -9 L 18 -21 L 8 -14 Z" fill="#7dd3fc" opacity="0.75" />
            {/* Head */}
            <ellipse cx="0" cy="-2" rx="20" ry="17" fill={catFur} />
            {/* Tiny ice-crystal tiara */}
            <path d="M -8 -18 L -4 -26 L 0 -20 L 4 -26 L 8 -18 Z" fill="#e0f2fe" stroke="#38bdf8" strokeWidth="1" />
            {/* Smiling eyes */}
            <path d="M -10 -3 Q -7 -8 -4 -3" fill="none" stroke="#0c4a6e" strokeWidth="2.1" strokeLinecap="round" />
            <path d="M 4 -3 Q 7 -8 10 -3" fill="none" stroke="#0c4a6e" strokeWidth="2.1" strokeLinecap="round" />
            <ellipse cx="-12" cy="2" rx="3.2" ry="1.7" fill="#7dd3fc" opacity="0.6" />
            <ellipse cx="12" cy="2" rx="3.2" ry="1.7" fill="#7dd3fc" opacity="0.6" />
            <path d="M -2 0.5 L 2 0.5 L 0 2.8 Z" fill="#38bdf8" />
          </g>

          {/* RIGHT HERO: Crisp geometric snowflakes */}
          {[
            { x: 288, y: 74, r: 24, op: 0.52 },
            { x: 332, y: 46, r: 14, op: 0.42 },
            { x: 246, y: 108, r: 13, op: 0.38 }
          ].map((flake, idx) => (
            <g
              key={idx}
              transform={`translate(${flake.x}, ${flake.y})`}
              stroke={ink}
              strokeWidth={flake.r > 18 ? 2 : 1.5}
              strokeLinecap="round"
              opacity={flake.op}
            >
              {[0, 60, 120].map((deg) => (
                <g key={deg} transform={`rotate(${deg})`}>
                  <line x1={-flake.r} y1="0" x2={flake.r} y2="0" />
                  <path d={`M ${flake.r * 0.55} ${-flake.r * 0.24} L ${flake.r * 0.72} 0 L ${flake.r * 0.55} ${flake.r * 0.24}`} fill="none" />
                  <path d={`M ${-flake.r * 0.55} ${-flake.r * 0.24} L ${-flake.r * 0.72} 0 L ${-flake.r * 0.55} ${flake.r * 0.24}`} fill="none" />
                </g>
              ))}
              <circle cx="0" cy="0" r={flake.r * 0.18} fill={ink} />
            </g>
          ))}

          {/* Floating snow sparkles */}
          <SparkleStar cx={34} cy={52} r={5} fill={ink} opacity={0.8} />
          <SparkleStar cx={128} cy={56} r={4} fill={accent} opacity={0.85} />
          <SparkleStar cx={244} cy={50} r={4.5} fill={ink} opacity={0.75} />
          <circle cx="318" cy="112" r="2.5" fill={ink} opacity="0.6" />
        </g>
      );

    case 'ocean-waves':
      return (
        <g>
          {/* Radiant sky reflection orb */}
          <circle cx="290" cy="48" r="32" fill={`url(#${glowGradId})`} opacity="0.5" />

          {/* Rolling layered ocean waves */}
          <path
            d="M 0 100 Q 45 84 90 100 T 180 100 T 270 100 T 360 100 L 360 140 L 0 140 Z"
            fill={ink}
            opacity="0.14"
          />
          <path
            d="M 0 112 Q 55 96 110 112 T 220 112 T 330 112 L 360 108 L 360 140 L 0 140 Z"
            fill={ink}
            opacity="0.22"
          />
          <path
            d="M 0 124 Q 40 114 80 124 T 160 124 T 240 124 T 320 124 T 360 124 L 360 140 L 0 140 Z"
            fill="#020617"
            opacity="0.24"
          />

          {/* LEFT HERO: Little Sailboat with Curious Explorer Kitten */}
          <g transform="translate(76, 94)">
            {/* Sail */}
            <path d="M 6 -36 L 6 -4 L 30 -8 Z" fill={ink} opacity="0.88" />
            <path d="M 2 -32 L -18 -8 L 2 -6 Z" fill={accent} opacity="0.72" />
            {/* Cute kitten peeking over boat hull */}
            <g transform="translate(-8, -8)">
              <path d="M -8 -3 L -10 -14 L -2 -8 Z" fill={catFur} />
              <path d="M 8 -3 L 10 -14 L 2 -8 Z" fill={catFur} />
              <ellipse cx="0" cy="0" rx="10.5" ry="8.5" fill={catFur} />
              <circle cx="-4" cy="-1" r="1.5" fill="#0f172a" />
              <circle cx="4" cy="-1" r="1.5" fill="#0f172a" />
              <path d="M -1.5 1.5 L 1.5 1.5 L 0 3.2 Z" fill="#f472b6" />
            </g>
            {/* Boat hull */}
            <path d="M -28 -2 L 32 -2 L 22 12 L -18 12 Z" fill={ink} opacity="0.92" />
            <line x1="-22" y1="3" x2="26" y2="3" stroke={accent} strokeWidth="2" opacity="0.75" />
          </g>

          {/* RIGHT HERO: Soaring silhouette birds + compass star */}
          <g stroke={ink} strokeWidth="2.2" fill="none" strokeLinecap="round" opacity="0.75">
            <path d="M 256 62 Q 264 52 272 62 Q 280 52 288 62" />
            <path d="M 294 46 Q 300 39 306 46 Q 312 39 318 46" />
            <path d="M 316 74 Q 321 68 326 74 Q 331 68 336 74" />
          </g>
          <SparkleStar cx={290} cy={88} r={7} fill={accent} opacity={0.7} />
          <SparkleStar cx={34} cy={48} r={4.5} fill={ink} opacity={0.75} />
        </g>
      );

    case 'piano-keys':
      return (
        <g>
          {/* Sweeping musical staff lines */}
          <g stroke={ink} strokeWidth="1" fill="none" opacity="0.18">
            <path d="M 0 54 Q 120 34 240 60 T 360 44" />
            <path d="M 0 62 Q 120 42 240 68 T 360 52" />
            <path d="M 0 70 Q 120 50 240 76 T 360 60" />
          </g>

          {/* Stylish angled piano keyboard ribbon on right-bottom */}
          <g transform="translate(226, 86) rotate(-14)">
            <rect x="0" y="0" width="136" height="44" rx="6" fill={ink} opacity="0.92" />
            {[17, 34, 51, 68, 85, 102, 119].map((x) => (
              <line key={x} x1={x} y1="0" x2={x} y2="44" stroke="#1e1b4b" strokeWidth="1.2" opacity="0.3" />
            ))}
            {[11, 28, 62, 79, 96].map((x) => (
              <rect key={x} x={x} y="0" width="11" height="26" rx="2" fill="#1e1b4b" opacity="0.88" />
            ))}
          </g>

          {/* LEFT HERO: Cute Pianist Kitten with raised paws & musical note */}
          <g transform="translate(76, 92)">
            <circle cx="0" cy="-4" r="34" fill={`url(#${glowGradId})`} opacity="0.42" />
            <ellipse cx="0" cy="22" rx="21" ry="15" fill={catFur} opacity="0.93" />
            {/* Ears */}
            <path d="M -18 -7 L -22 -27 L -5 -16 Z" fill={catFur} />
            <path d="M 18 -7 L 22 -27 L 5 -16 Z" fill={catFur} />
            <path d="M -15 -9 L -18 -21 L -8 -14 Z" fill="#f9a8d4" opacity="0.75" />
            <path d="M 15 -9 L 18 -21 L 8 -14 Z" fill="#f9a8d4" opacity="0.75" />
            {/* Head */}
            <ellipse cx="0" cy="-2" rx="20" ry="17" fill={catFur} />
            {/* Joyful eyes */}
            <path d="M -10 -3 Q -7 -8 -4 -3" fill="none" stroke="#312e81" strokeWidth="2.1" strokeLinecap="round" />
            <path d="M 4 -3 Q 7 -8 10 -3" fill="none" stroke="#312e81" strokeWidth="2.1" strokeLinecap="round" />
            <ellipse cx="-12" cy="2" rx="3.4" ry="1.8" fill="#f472b6" opacity="0.6" />
            <ellipse cx="12" cy="2" rx="3.4" ry="1.8" fill="#f472b6" opacity="0.6" />
            <path d="M -2 0.5 L 2 0.5 L 0 2.8 Z" fill="#ec4899" />
            {/* Tiny paws playing */}
            <ellipse cx="-11" cy="20" rx="5.5" ry="3.8" fill={catFur} stroke="#4c1d95" strokeWidth="1" opacity="0.95" />
            <ellipse cx="11" cy="20" rx="5.5" ry="3.8" fill={catFur} stroke="#4c1d95" strokeWidth="1" opacity="0.95" />
          </g>

          {/* Dancing notes */}
          <g fill={accent} opacity="0.9">
            <g transform="translate(116, 48) rotate(-10)">
              <ellipse cx="0" cy="12" rx="4" ry="2.8" />
              <ellipse cx="13" cy="9" rx="4" ry="2.8" />
              <path d="M 3.4 11 L 3.4 -1 L 16.4 -4 L 16.4 8" fill="none" stroke={accent} strokeWidth="2.2" strokeLinecap="round" />
            </g>
            <g transform="translate(270, 42) rotate(8)">
              <ellipse cx="0" cy="11" rx="3.8" ry="2.6" />
              <path d="M 3.2 10 L 3.2 -2 Q 10 0 9 5" fill="none" stroke={accent} strokeWidth="2.1" strokeLinecap="round" />
            </g>
          </g>
          <SparkleStar cx={34} cy={52} r={5} fill={accent} />
          <SparkleStar cx={328} cy={54} r={5.5} fill={ink} opacity={0.8} />
        </g>
      );

    case 'castle-magic':
      return (
        <g>
          {/* Sweeping magic stardust comet arc */}
          <path
            d="M 96 76 Q 186 24 282 54"
            fill="none"
            stroke={accent}
            strokeWidth="2.4"
            strokeDasharray="5 5"
            opacity="0.65"
          />

          {/* RIGHT HERO: Enchanted Fairytale Castle Silhouette */}
          <g transform="translate(244, 52)" fill="#0f172a" opacity="0.46">
            {/* Main keep & towers */}
            <rect x="20" y="34" width="60" height="54" />
            <rect x="8" y="24" width="18" height="64" />
            <rect x="74" y="22" width="18" height="66" />
            <rect x="40" y="12" width="22" height="76" />
            {/* Pointed fairytale spires */}
            <polygon points="5,24 17,2 29,24" />
            <polygon points="36,12 51,-12 66,12" />
            <polygon points="71,22 83,0 95,22" />
            {/* Warm glowing castle windows */}
            <rect x="48" y="24" width="6" height="9" rx="3" fill={accent} opacity="0.95" />
            <rect x="14" y="38" width="5" height="8" rx="2.5" fill={accent} opacity="0.85" />
            <rect x="80" y="36" width="5" height="8" rx="2.5" fill={accent} opacity="0.85" />
            <rect x="34" y="54" width="6" height="9" rx="3" fill={accent} opacity="0.85" />
            <rect x="60" y="54" width="6" height="9" rx="3" fill={accent} opacity="0.85" />
          </g>

          {/* LEFT HERO: Wizard-Hat Kitten with tiny round glasses & wand */}
          <g transform="translate(74, 94)">
            <circle cx="0" cy="-6" r="36" fill={`url(#${glowGradId})`} opacity="0.48" />
            <ellipse cx="0" cy="22" rx="20" ry="15" fill={catFur} opacity="0.94" />
            {/* Ears peeking below hat */}
            <path d="M -18 -8 L -23 -24 L -8 -16 Z" fill={catFur} />
            <path d="M 18 -8 L 23 -24 L 8 -16 Z" fill={catFur} />
            {/* Head */}
            <ellipse cx="0" cy="-2" rx="19" ry="16" fill={catFur} />
            {/* Pointy Wizard Hat */}
            <ellipse cx="0" cy="-16" rx="24" ry="5.5" fill="#312e81" />
            <path d="M -15 -16 L -2 -44 L 14 -16 Z" fill="#4338ca" />
            <SparkleStar cx={-1} cy={-27} r={4} fill={accent} opacity={1} />
            {/* Cute round wizard glasses */}
            <circle cx="-7" cy="-2" r="5" fill="none" stroke="#f59e0b" strokeWidth="1.6" />
            <circle cx="7" cy="-2" r="5" fill="none" stroke="#f59e0b" strokeWidth="1.6" />
            <line x1="-2" y1="-2" x2="2" y2="-2" stroke="#f59e0b" strokeWidth="1.6" />
            <circle cx="-7" cy="-2" r="2" fill="#1e1b4b" />
            <circle cx="7" cy="-2" r="2" fill="#1e1b4b" />
            <circle cx="-7.8" cy="-2.8" r="0.7" fill="#ffffff" />
            <circle cx="6.2" cy="-2.8" r="0.7" fill="#ffffff" />
            <path d="M -1.8 3 L 1.8 3 L 0 5 Z" fill="#f472b6" />
            {/* Tiny wand with glowing sparkle */}
            <line x1="18" y1="14" x2="32" y2="-4" stroke="#78350f" strokeWidth="2.4" strokeLinecap="round" />
            <SparkleStar cx={33} cy={-6} r={6.5} fill={accent} opacity={1} />
          </g>

          {/* Starlight sprinkles */}
          <SparkleStar cx={230} cy={44} r={5.5} fill={accent} />
          <SparkleStar cx={338} cy={42} r={4.5} fill={ink} opacity={0.85} />
          <SparkleStar cx={32} cy={48} r={4.5} fill={accent} opacity={0.8} />
        </g>
      );

    case 'cherry-blossoms':
      return (
        <g>
          {/* Warm lantern / sunlight bokeh orbs */}
          <circle cx="292" cy="54" r="34" fill={`url(#${glowGradId})`} opacity="0.45" />
          <circle cx="88" cy="60" r="28" fill={`url(#${glowGradId})`} opacity="0.35" />

          {/* Sweeping sakura branch from left */}
          <path
            d="M -6 112 Q 52 94 118 106 Q 140 110 156 104"
            fill="none"
            stroke="#451a03"
            strokeWidth="5"
            strokeLinecap="round"
            opacity="0.48"
          />

          {/* LEFT HERO: Cozy Ghibli Kitten perched on blossom branch */}
          <g transform="translate(72, 84)">
            {/* Sitting kitten silhouette */}
            <ellipse cx="0" cy="14" rx="16" ry="14" fill={catFur} opacity="0.95" />
            <path d="M -13 -3 L -16 -20 L -3 -12 Z" fill={catFur} />
            <path d="M 13 -3 L 16 -20 L 3 -12 Z" fill={catFur} />
            <path d="M -11 -5 L -13 -15 L -5 -10 Z" fill="#f9a8d4" opacity="0.8" />
            <path d="M 11 -5 L 13 -15 L 5 -10 Z" fill="#f9a8d4" opacity="0.8" />
            <ellipse cx="0" cy="-2" rx="15" ry="12.5" fill={catFur} />
            <path d="M -8 -3 Q -5 -7 -2 -3" fill="none" stroke="#4c1d95" strokeWidth="1.9" strokeLinecap="round" />
            <path d="M 2 -3 Q 5 -7 8 -3" fill="none" stroke="#4c1d95" strokeWidth="1.9" strokeLinecap="round" />
            <ellipse cx="-9.5" cy="1" rx="2.8" ry="1.5" fill="#f472b6" opacity="0.6" />
            <ellipse cx="9.5" cy="1" rx="2.8" ry="1.5" fill="#f472b6" opacity="0.6" />
            <path d="M -1.6 0 L 1.6 0 L 0 2 Z" fill="#ec4899" />
            {/* Swishing tail */}
            <path d="M -14 20 C -26 24 -26 36 -14 36" fill="none" stroke={catFur} strokeWidth="4" strokeLinecap="round" />
          </g>

          {/* RIGHT HERO: Floating Sakura / Spring Blossoms */}
          {[
            { x: 274, y: 66, r: 9, rot: 12 },
            { x: 318, y: 52, r: 7.5, rot: -20 },
            { x: 304, y: 100, r: 8.5, rot: 28 },
            { x: 248, y: 98, r: 6, rot: -10 },
            { x: 126, y: 54, r: 6.5, rot: 18 }
          ].map((b, idx) => (
            <g key={idx} transform={`translate(${b.x}, ${b.y}) rotate(${b.rot})`}>
              {[0, 72, 144, 216, 288].map((deg) => (
                <ellipse
                  key={deg}
                  cx="0"
                  cy={-b.r}
                  rx={b.r * 0.56}
                  ry={b.r * 0.85}
                  fill={ink}
                  opacity="0.72"
                  transform={`rotate(${deg})`}
                />
              ))}
              <circle cx="0" cy="0" r={b.r * 0.34} fill={accent} opacity="0.95" />
            </g>
          ))}

          {/* Drifting petals */}
          <ellipse cx="148" cy="76" rx="5" ry="2.6" fill={ink} opacity="0.65" transform="rotate(-24 148 76)" />
          <ellipse cx="232" cy="54" rx="4.5" ry="2.3" fill={ink} opacity="0.6" transform="rotate(20 232 54)" />
          <ellipse cx="338" cy="84" rx="5" ry="2.5" fill={ink} opacity="0.65" transform="rotate(-35 338 84)" />
          <SparkleStar cx={34} cy={46} r={4.5} fill={accent} />
        </g>
      );

    case 'arcade-blocks':
      return (
        <g>
          {/* Subtle retro pixel grid lines */}
          <g stroke={ink} strokeWidth="0.7" opacity="0.1">
            {[40, 80, 120, 240, 280, 320].map((x) => (
              <line key={x} x1={x} y1="0" x2={x} y2="140" />
            ))}
            {[35, 70, 105].map((y) => (
              <line key={y} x1="0" y1={y} x2="360" y2={y} />
            ))}
          </g>

          {/* LEFT HERO: Cute 8-bit Pixel-Art Kitten Face! */}
          <g transform="translate(46, 56)">
            {/* Ears */}
            <rect x="6" y="0" width="8" height="8" fill={catFur} />
            <rect x="14" y="8" width="8" height="8" fill={catFur} />
            <rect x="46" y="0" width="8" height="8" fill={catFur} />
            <rect x="38" y="8" width="8" height="8" fill={catFur} />
            {/* Inner ear pink pixels */}
            <rect x="10" y="6" width="6" height="6" fill="#f472b6" opacity="0.85" />
            <rect x="44" y="6" width="6" height="6" fill="#f472b6" opacity="0.85" />
            {/* Face block */}
            <rect x="6" y="14" width="48" height="36" rx="2" fill={catFur} opacity="0.95" />
            {/* Pixel eyes */}
            <rect x="15" y="24" width="8" height="8" fill="#1e1b4b" />
            <rect x="37" y="24" width="8" height="8" fill="#1e1b4b" />
            <rect x="16" y="25" width="3" height="3" fill="#ffffff" />
            <rect x="38" y="25" width="3" height="3" fill="#ffffff" />
            {/* Pixel nose & rosy cheeks */}
            <rect x="27" y="32" width="6" height="5" fill="#ec4899" />
            <rect x="9" y="34" width="6" height="5" fill="#f9a8d4" opacity="0.8" />
            <rect x="45" y="34" width="6" height="5" fill="#f9a8d4" opacity="0.8" />
            {/* Pixel whiskers */}
            <rect x="-4" y="28" width="8" height="3" fill={ink} opacity="0.7" />
            <rect x="-4" y="36" width="8" height="3" fill={ink} opacity="0.7" />
            <rect x="56" y="28" width="8" height="3" fill={ink} opacity="0.7" />
            <rect x="56" y="36" width="8" height="3" fill={ink} opacity="0.7" />
          </g>

          {/* RIGHT HERO: Retro Tetrominoes / Voxel Blocks + Pixel Heart */}
          <g transform="translate(248, 52)">
            {/* T-Tetromino block */}
            <g fill={accent} opacity="0.88" stroke="#0f172a" strokeWidth="1.2" strokeOpacity="0.3">
              <rect x="14" y="0" width="16" height="16" rx="2" />
              <rect x="-2" y="16" width="16" height="16" rx="2" />
              <rect x="14" y="16" width="16" height="16" rx="2" />
              <rect x="30" y="16" width="16" height="16" rx="2" />
            </g>
            {/* L-Block below */}
            <g fill={ink} opacity="0.72" stroke="#0f172a" strokeWidth="1.2" strokeOpacity="0.25">
              <rect x="48" y="36" width="16" height="16" rx="2" />
              <rect x="48" y="52" width="16" height="16" rx="2" />
              <rect x="64" y="52" width="16" height="16" rx="2" />
            </g>
            {/* Floating pixel heart */}
            <g transform="translate(68, 4)" fill="#f472b6" opacity="0.92">
              <rect x="4" y="0" width="6" height="6" />
              <rect x="16" y="0" width="6" height="6" />
              <rect x="0" y="6" width="26" height="6" />
              <rect x="4" y="12" width="18" height="6" />
              <rect x="10" y="18" width="6" height="6" />
            </g>
            {/* Floating coin / voxel highlight */}
            <rect x="4" y="48" width="14" height="14" rx="2" fill={glow} opacity="0.78" />
          </g>

          {/* Pixel stars */}
          <rect x="128" y="46" width="5" height="5" fill={accent} opacity="0.9" />
          <rect x="234" y="42" width="5" height="5" fill={ink} opacity="0.85" />
          <rect x="30" y="106" width="6" height="6" fill={glow} opacity="0.8" />
        </g>
      );

    case 'music-vinyl':
      return (
        <g>
          {/* RIGHT HERO: Glossy Vinyl Record peeking gracefully */}
          <g transform="translate(300, 86)">
            <circle cx="0" cy="0" r="54" fill="#09090b" opacity="0.76" />
            <circle cx="0" cy="0" r="46" fill="none" stroke={ink} strokeWidth="1" opacity="0.22" />
            <circle cx="0" cy="0" r="38" fill="none" stroke={ink} strokeWidth="1" opacity="0.2" />
            <circle cx="0" cy="0" r="30" fill="none" stroke={ink} strokeWidth="1" opacity="0.18" />
            {/* Vinyl sheen highlight */}
            <path d="M -38 -36 A 52 52 0 0 1 12 -52 L 4 -18 A 18 18 0 0 0 -14 -12 Z" fill="#ffffff" opacity="0.12" />
            {/* Center label */}
            <circle cx="0" cy="0" r="19" fill={accent} opacity="0.92" />
            <PawPrint x={0} y={1} scale={0.62} fill="#1e1b4b" opacity={0.55} />
            <circle cx="0" cy="0" r="3.5" fill="#09090b" />
          </g>

          {/* Subtle soundwave equalizer bars along bottom */}
          <g fill={ink} opacity="0.22">
            {[16, 26, 36, 124, 134, 224, 234].map((x, idx) => {
              const h = [18, 32, 22, 26, 16, 28, 18][idx];
              return <rect key={x} x={x} y={134 - h} width="6" height={h} rx="3" />;
            })}
          </g>

          {/* LEFT HERO: Cute Music-Loving Kitten with Cozy Headphones */}
          <g transform="translate(76, 92)">
            <circle cx="0" cy="-4" r="34" fill={`url(#${glowGradId})`} opacity="0.42" />
            <ellipse cx="0" cy="22" rx="20" ry="15" fill={catFur} opacity="0.94" />
            {/* Ears */}
            <path d="M -17 -8 L -21 -26 L -5 -16 Z" fill={catFur} />
            <path d="M 17 -8 L 21 -26 L 5 -16 Z" fill={catFur} />
            <path d="M -14 -10 L -17 -21 L -8 -14 Z" fill="#f9a8d4" opacity="0.75" />
            <path d="M 14 -10 L 17 -21 L 8 -14 Z" fill="#f9a8d4" opacity="0.75" />
            {/* Head */}
            <ellipse cx="0" cy="-2" rx="19" ry="16" fill={catFur} />
            {/* Headphone band & earcups */}
            <path d="M -21 -4 A 22 22 0 0 1 21 -4" fill="none" stroke={accent} strokeWidth="3.8" strokeLinecap="round" />
            <rect x="-25" y="-9" width="7" height="15" rx="3.5" fill={accent} />
            <rect x="18" y="-9" width="7" height="15" rx="3.5" fill={accent} />
            {/* Vibing closed smiling eyes */}
            <path d="M -10 -3 Q -7 -8 -4 -3" fill="none" stroke="#1e1b4b" strokeWidth="2.1" strokeLinecap="round" />
            <path d="M 4 -3 Q 7 -8 10 -3" fill="none" stroke="#1e1b4b" strokeWidth="2.1" strokeLinecap="round" />
            <ellipse cx="-11" cy="2" rx="3" ry="1.6" fill="#f472b6" opacity="0.6" />
            <ellipse cx="11" cy="2" rx="3" ry="1.6" fill="#f472b6" opacity="0.6" />
            <path d="M -1.8 0.5 L 1.8 0.5 L 0 2.6 Z" fill="#ec4899" />
          </g>

          {/* Floating notes */}
          <g fill={accent} opacity="0.9">
            <g transform="translate(112, 46) rotate(-8)">
              <ellipse cx="0" cy="11" rx="3.8" ry="2.6" />
              <path d="M 3.2 10 L 3.2 -2 Q 10 0 9 5" fill="none" stroke={accent} strokeWidth="2.1" strokeLinecap="round" />
            </g>
          </g>
          <SparkleStar cx={246} cy={46} r={5} fill={accent} />
          <SparkleStar cx={34} cy={54} r={4.5} fill={ink} opacity={0.75} />
        </g>
      );

    case 'rose-petals':
      return (
        <g>
          {/* Warm golden candlelight bokeh */}
          <circle cx="80" cy="84" r="38" fill={`url(#${glowGradId})`} opacity="0.46" />
          <circle cx="288" cy="76" r="38" fill={`url(#${glowGradId})`} opacity="0.48" />

          {/* LEFT HERO: Sweet Romantic Kitten with Blossom & Floating Heart */}
          <g transform="translate(74, 92)">
            <ellipse cx="0" cy="22" rx="20" ry="15" fill={catFur} opacity="0.94" />
            <path d="M -18 -7 L -22 -26 L -5 -16 Z" fill={catFur} />
            <path d="M 18 -7 L 22 -26 L 5 -16 Z" fill={catFur} />
            <path d="M -15 -9 L -18 -20 L -8 -14 Z" fill="#fda4af" opacity="0.8" />
            <path d="M 15 -9 L 18 -20 L 8 -14 Z" fill="#fda4af" opacity="0.8" />
            <ellipse cx="0" cy="-2" rx="19.5" ry="16.5" fill={catFur} />
            {/* Tiny flower tucked by ear */}
            <circle cx="15" cy="-14" r="4.5" fill="#fb7185" />
            <circle cx="15" cy="-14" r="1.8" fill={accent} />
            {/* Sweet eyes */}
            <path d="M -10 -3 Q -7 -8 -4 -3" fill="none" stroke="#4c0519" strokeWidth="2.1" strokeLinecap="round" />
            <path d="M 4 -3 Q 7 -8 10 -3" fill="none" stroke="#4c0519" strokeWidth="2.1" strokeLinecap="round" />
            <ellipse cx="-11.5" cy="2" rx="3.3" ry="1.8" fill="#fb7185" opacity="0.6" />
            <ellipse cx="11.5" cy="2" rx="3.3" ry="1.8" fill="#fb7185" opacity="0.6" />
            <path d="M -1.8 0.5 L 1.8 0.5 L 0 2.8 Z" fill="#e11d48" />
          </g>

          {/* RIGHT HERO: Enchanted Rose / Marigold under glowing bell shimmer */}
          <g transform="translate(288, 84)">
            {/* Subtle glass dome highlight */}
            <path d="M -26 36 L -26 -4 A 26 26 0 0 1 26 -4 L 26 36 Z" fill={ink} opacity="0.12" stroke={ink} strokeWidth="1.2" strokeOpacity="0.35" />
            {/* Stem & leaves */}
            <path d="M 0 -4 Q -3 14 0 32" fill="none" stroke="#4ade80" strokeWidth="2.6" strokeLinecap="round" />
            <ellipse cx="-9" cy="15" rx="7" ry="3.2" fill="#4ade80" transform="rotate(-25 -9 15)" opacity="0.9" />
            <ellipse cx="9" cy="11" rx="6.5" ry="3" fill="#4ade80" transform="rotate(25 9 11)" opacity="0.9" />
            {/* Layered rose / marigold bloom */}
            <circle cx="0" cy="-10" r="13" fill="#f43f5e" opacity="0.92" />
            <circle cx="-4" cy="-12" r="8" fill="#fb7185" opacity="0.88" />
            <circle cx="4" cy="-9" r="7.5" fill="#fda4af" opacity="0.85" />
            <circle cx="0" cy="-11" r="4.5" fill={accent} opacity="0.92" />
          </g>

          {/* Drifting glowing petals & tiny heart */}
          <ellipse cx="132" cy="54" rx="5.5" ry="3" fill="#fda4af" opacity="0.8" transform="rotate(-22 132 54)" />
          <ellipse cx="238" cy="58" rx="5" ry="2.8" fill={accent} opacity="0.75" transform="rotate(18 238 58)" />
          <ellipse cx="336" cy="96" rx="5.5" ry="2.8" fill="#fda4af" opacity="0.75" transform="rotate(-30 336 96)" />
          <path d="M 110 48 C 110 44 104 44 104 48 C 104 52 110 55 110 57 C 110 55 116 52 116 48 C 116 44 110 44 110 48 Z" fill="#fda4af" opacity="0.88" />
          <SparkleStar cx={34} cy={48} r={5} fill={accent} />
          <SparkleStar cx={334} cy={48} r={5} fill={accent} opacity={0.85} />
        </g>
      );

    case 'forest-pines':
      return (
        <g>
          {/* Misty pine mountain ridge silhouettes */}
          <path d="M 0 112 Q 70 86 150 108 T 300 98 L 360 106 L 360 140 L 0 140 Z" fill="#022c22" opacity="0.34" />

          {/* RIGHT HERO: Tall Layered Pine Trees + Glowing Woodland Lantern */}
          <g fill="#064e3b" opacity="0.78">
            {/* Pine 1 */}
            <polygon points="274,34 252,82 296,82" />
            <polygon points="274,56 246,108 302,108" />
            <polygon points="274,80 242,134 306,134" />
            {/* Pine 2 */}
            <polygon points="322,46 304,88 340,88" />
            <polygon points="322,68 298,118 346,118" />
            <polygon points="322,90 294,138 350,138" />
          </g>
          {/* Cozy hanging golden lantern */}
          <g transform="translate(248, 72)">
            <line x1="0" y1="-16" x2="0" y2="-4" stroke={ink} strokeWidth="1.2" opacity="0.6" />
            <circle cx="0" cy="4" r="14" fill={`url(#${glowGradId})`} opacity="0.65" />
            <rect x="-5" y="-2" width="10" height="12" rx="3" fill={accent} opacity="0.95" />
          </g>

          {/* LEFT HERO: Cozy Woodland Kitten holding a Leaf Umbrella! */}
          <g transform="translate(74, 96)">
            <circle cx="0" cy="-6" r="34" fill={`url(#${glowGradId})`} opacity="0.38" />
            {/* Big Totoro-style green leaf umbrella */}
            <path d="M -30 -24 Q 0 -48 32 -22 Q 4 -18 -30 -24 Z" fill="#4ade80" opacity="0.92" />
            <line x1="0" y1="-34" x2="0" y2="-22" stroke="#166534" strokeWidth="1.5" opacity="0.6" />
            <line x1="14" y1="-22" x2="14" y2="14" stroke="#dcfce7" strokeWidth="2.2" strokeLinecap="round" />
            {/* Kitten body & ears */}
            <ellipse cx="-2" cy="20" rx="18" ry="14" fill={catFur} opacity="0.94" />
            <path d="M -17 -5 L -20 -22 L -6 -13 Z" fill={catFur} />
            <path d="M 13 -5 L 16 -22 L 2 -13 Z" fill={catFur} />
            <ellipse cx="-2" cy="0" rx="17" ry="14" fill={catFur} />
            {/* Cute bright woodland eyes */}
            <circle cx="-8" cy="-1" r="2.3" fill="#064e3b" />
            <circle cx="4" cy="-1" r="2.3" fill="#064e3b" />
            <circle cx="-8.8" cy="-1.8" r="0.8" fill="#ffffff" />
            <circle cx="3.2" cy="-1.8" r="0.8" fill="#ffffff" />
            <path d="M -3.5 2.5 L -0.5 2.5 L -2 4.4 Z" fill="#f472b6" />
          </g>

          {/* Glowing fireflies */}
          <circle cx="132" cy="58" r="3" fill={accent} opacity="0.9" />
          <circle cx="228" cy="50" r="2.6" fill={accent} opacity="0.85" />
          <circle cx="298" cy="54" r="3.2" fill={accent} opacity="0.9" />
          <circle cx="342" cy="76" r="2.5" fill={accent} opacity="0.8" />
          <SparkleStar cx={34} cy={52} r={4.5} fill={accent} />
        </g>
      );

    case 'cat-paws':
      return (
        <g>
          {/* Playful diagonal trail of kitten paw prints */}
          <PawPrint x={32} y={114} scale={0.95} rotate={-24} fill={ink} opacity={0.22} />
          <PawPrint x={122} y={54} scale={0.85} rotate={18} fill={ink} opacity={0.22} />
          <PawPrint x={244} y={102} scale={1.05} rotate={-16} fill={ink} opacity={0.24} />
          <PawPrint x={302} y={64} scale={1.35} rotate={20} fill={ink} opacity={0.28} />
          <PawPrint x={338} y={112} scale={0.8} rotate={-12} fill={ink} opacity={0.22} />

          {/* LEFT HERO: Cheeky Jazzy Cool Kitten with Bow Tie */}
          <g transform="translate(76, 92)">
            <circle cx="0" cy="-4" r="34" fill={`url(#${glowGradId})`} opacity="0.45" />
            <ellipse cx="0" cy="22" rx="20" ry="15" fill={catFur} opacity="0.94" />
            {/* Pointy ears */}
            <path d="M -18 -7 L -22 -28 L -5 -16 Z" fill={catFur} />
            <path d="M 18 -7 L 22 -28 L 5 -16 Z" fill={catFur} />
            <path d="M -15 -9 L -18 -21 L -8 -14 Z" fill="#f472b6" opacity="0.7" />
            <path d="M 15 -9 L 18 -21 L 8 -14 Z" fill="#f472b6" opacity="0.7" />
            {/* Head */}
            <ellipse cx="0" cy="-2" rx="20" ry="16.5" fill={catFur} />
            {/* Playful winking eye + happy eye */}
            <circle cx="-7" cy="-3" r="2.5" fill="#4a044e" />
            <circle cx="-7.8" cy="-3.9" r="0.9" fill="#ffffff" />
            <path d="M 4 -3 Q 7.5 -7.5 11 -3" fill="none" stroke="#4a044e" strokeWidth="2.2" strokeLinecap="round" />
            {/* Cheeky smile & whiskers */}
            <path d="M -2 0.5 L 2 0.5 L 0 2.8 Z" fill="#ec4899" />
            <path d="M -4 4.2 Q 0 7.2 4 4.2" fill="none" stroke="#4a044e" strokeWidth="1.6" strokeLinecap="round" />
            <g stroke="#701a75" strokeWidth="1.2" strokeLinecap="round" opacity="0.65">
              <line x1="-16" y1="0" x2="-26" y2="-2" />
              <line x1="-16" y1="4" x2="-25" y2="6" />
              <line x1="16" y1="0" x2="26" y2="-2" />
              <line x1="16" y1="4" x2="25" y2="6" />
            </g>
            {/* Jazzy golden bow tie */}
            <path d="M 0 14 L -8 10 L -8 18 Z M 0 14 L 8 10 L 8 18 Z" fill={accent} />
            <circle cx="0" cy="14" r="2.5" fill="#ec4899" />
          </g>

          {/* Festive swing notes & sparkles */}
          <g fill={accent} opacity="0.92">
            <g transform="translate(262, 42) rotate(12)">
              <ellipse cx="0" cy="12" rx="4" ry="2.8" />
              <ellipse cx="13" cy="9" rx="4" ry="2.8" />
              <path d="M 3.4 11 L 3.4 -1 L 16.4 -4 L 16.4 8" fill="none" stroke={accent} strokeWidth="2.2" strokeLinecap="round" />
            </g>
          </g>
          <SparkleStar cx={34} cy={48} r={5.5} fill={accent} />
          <SparkleStar cx={332} cy={46} r={5} fill={accent} />
          <SparkleStar cx={226} cy={66} r={4} fill={ink} opacity={0.85} />
        </g>
      );

    case 'sunset-clouds':
    default:
      return (
        <g>
          {/* Radiant dreamy sun halo */}
          <circle cx="286" cy="58" r="36" fill={`url(#${glowGradId})`} opacity="0.6" />
          <circle cx="286" cy="58" r="20" fill={accent} opacity="0.34" />

          {/* Fluffy right cumulus clouds */}
          <g fill={ink} opacity="0.34">
            <circle cx="256" cy="108" r="22" />
            <circle cx="284" cy="98" r="26" />
            <circle cx="316" cy="104" r="24" />
            <circle cx="344" cy="112" r="20" />
            <rect x="242" y="106" width="118" height="34" />
          </g>

          {/* Fluffy left cloud pillow */}
          <g fill={ink} opacity="0.38">
            <circle cx="32" cy="116" r="22" />
            <circle cx="66" cy="108" r="26" />
            <circle cx="104" cy="114" r="22" />
            <rect x="0" y="114" width="126" height="26" />
          </g>

          {/* LEFT HERO: Dreamy Cloud-Gazing Kitten resting on a puff cloud */}
          <g transform="translate(72, 86)">
            <ellipse cx="0" cy="14" rx="18" ry="12" fill={catFur} opacity="0.96" />
            <path d="M -14 -4 L -18 -21 L -4 -12 Z" fill={catFur} />
            <path d="M 14 -4 L 18 -21 L 4 -12 Z" fill={catFur} />
            <path d="M -12 -6 L -15 -16 L -6 -10 Z" fill="#f9a8d4" opacity="0.75" />
            <path d="M 12 -6 L 15 -16 L 6 -10 Z" fill="#f9a8d4" opacity="0.75" />
            <ellipse cx="0" cy="-2" rx="16.5" ry="13.5" fill={catFur} />
            {/* Dreamy closed happy eyes */}
            <path d="M -9 -2 Q -6 -6 -3 -2" fill="none" stroke="#1e3a8a" strokeWidth="1.9" strokeLinecap="round" />
            <path d="M 3 -2 Q 6 -6 9 -2" fill="none" stroke="#1e3a8a" strokeWidth="1.9" strokeLinecap="round" />
            <ellipse cx="-10" cy="2" rx="2.8" ry="1.5" fill="#f472b6" opacity="0.55" />
            <ellipse cx="10" cy="2" rx="2.8" ry="1.5" fill="#f472b6" opacity="0.55" />
            <path d="M -1.6 0.5 L 1.6 0.5 L 0 2.5 Z" fill="#f472b6" />
          </g>

          {/* Soaring little birds in sky */}
          <g stroke={ink} strokeWidth="2" fill="none" strokeLinecap="round" opacity="0.72">
            <path d="M 244 58 Q 250 51 256 58 Q 262 51 268 58" />
            <path d="M 314 50 Q 319 44 324 50 Q 329 44 334 50" />
          </g>
          <SparkleStar cx={34} cy={48} r={4.5} fill={ink} opacity={0.8} />
          <SparkleStar cx={128} cy={52} r={4} fill={accent} opacity={0.85} />
        </g>
      );
  }
};

export const SongCoverArt: React.FC<SongCoverArtProps> = ({
  songId,
  title,
  artist,
  emoji,
  genre,
  featured = false,
  className = ''
}) => {
  const rawUid = useId();
  const uid = rawUid.replace(/:/g, '');
  const bgGradId = `song-cover-bg-${uid}`;
  const glowGradId = `song-cover-glow-${uid}`;

  const theme = resolveCoverTheme(songId, title, genre);
  const gradCoords = getGradientCoords(theme.angle);
  const resolvedGenre: SongbookGenre | 'midi' =
    genre ??
    (songId.startsWith('midi') || songId.startsWith('custom') ? 'midi' : 'clasica');
  const genreBadge = GENRE_META[resolvedGenre];
  const displayEmoji = emoji || theme.defaultEmoji;
  const ariaLabel = artist
    ? `Portada ilustrada de ${title} por ${artist}`
    : `Portada ilustrada de ${title}`;

  return (
    <div
      role="img"
      aria-label={ariaLabel}
      className={`h-28 sm:h-32 w-full relative overflow-hidden select-none ${className}`.trim()}
    >
      {/* Bespoke Multi-Stop Gradient + Mundo Gatitos Illustrated SVG Background */}
      <svg
        viewBox="0 0 360 140"
        preserveAspectRatio="xMidYMid slice"
        className="absolute inset-0 w-full h-full block"
        aria-hidden="true"
      >
        <title>{ariaLabel}</title>
        <defs>
          <linearGradient
            id={bgGradId}
            x1={gradCoords.x1}
            y1={gradCoords.y1}
            x2={gradCoords.x2}
            y2={gradCoords.y2}
          >
            <stop offset="0%" stopColor={theme.from} />
            <stop offset="52%" stopColor={theme.via} />
            <stop offset="100%" stopColor={theme.to} />
          </linearGradient>
          <radialGradient id={glowGradId} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor={theme.glow} stopOpacity="0.95" />
            <stop offset="60%" stopColor={theme.glow} stopOpacity="0.28" />
            <stop offset="100%" stopColor={theme.glow} stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Rich multi-stop sky/backdrop */}
        <rect x="0" y="0" width="360" height="140" fill={`url(#${bgGradId})`} />

        {/* Soft central atmospheric glow behind medallion */}
        <circle cx="180" cy="78" r="64" fill={`url(#${glowGradId})`} opacity="0.32" />

        {/* Themed Mundo Gatitos SVG scene */}
        <MotifScene
          motif={theme.motif}
          ink={theme.ink}
          accent={theme.accent}
          glow={theme.glow}
          catFur={theme.catFur ?? '#fffdff'}
          glowGradId={glowGradId}
        />
      </svg>

      {/* Subtle glossy diagonal album sheen */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'linear-gradient(125deg, rgba(255,255,255,0.24) 0%, rgba(255,255,255,0.07) 32%, rgba(255,255,255,0) 56%)'
        }}
      />

      {/* Dark bottom scrim for crisp Spotify / Simply Piano card depth on all themes */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'linear-gradient(180deg, rgba(15,23,42,0.16) 0%, rgba(15,23,42,0) 36%, rgba(15,23,42,0.48) 100%)'
        }}
      />

      {/* Subtle inner glass rim */}
      <div className="absolute inset-0 pointer-events-none ring-1 ring-inset ring-white/20" />

      {/* Top Overlay Row: Genre Pill (left) + Featured Badge (right) */}
      <div className="absolute top-2.5 left-2.5 right-2.5 z-10 flex items-center justify-between gap-2 pointer-events-none">
        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-display font-bold tracking-tight text-white bg-slate-950/45 backdrop-blur-md border border-white/25 shadow-sm">
          <span aria-hidden="true">{genreBadge.emoji}</span>
          <span>{genreBadge.label}</span>
        </span>

        {featured && (
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-display font-bold tracking-tight text-amber-100 bg-amber-950/55 backdrop-blur-md border border-amber-300/60 shadow-sm">
            <span aria-hidden="true">✨</span>
            <span>Destacada</span>
          </span>
        )}
      </div>

      {/* Floating Frosted Glass Medallion with Song Emblem + Sparkle Accents */}
      <div className="absolute inset-0 z-10 flex items-center justify-center pt-5 pointer-events-none">
        <div className="relative">
          {/* Tiny floating sparkle accents around medallion */}
          <svg
            viewBox="0 0 96 96"
            className="w-24 h-24 absolute -inset-4 pointer-events-none"
            aria-hidden="true"
          >
            <SparkleStar cx={14} cy={22} r={5} fill={theme.accent} opacity={0.95} />
            <SparkleStar cx={84} cy={26} r={4} fill="#ffffff" opacity={0.9} />
            <SparkleStar cx={78} cy={78} r={4.5} fill={theme.accent} opacity={0.9} />
            <circle cx="18" cy="74" r="2.2" fill="#ffffff" opacity="0.75" />
          </svg>

          {/* Frosted glass medallion */}
          <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-white/20 backdrop-blur-md border border-white/40 shadow-[0_8px_22px_rgba(15,23,42,0.34)] flex items-center justify-center">
            <span
              className="text-3xl sm:text-[34px] leading-none drop-shadow-[0_2px_6px_rgba(15,23,42,0.38)]"
              aria-hidden="true"
            >
              {displayEmoji}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SongCoverArt;
