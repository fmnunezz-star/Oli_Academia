import { ThemeId } from '../types/music';

export interface ThemeDefinition {
  id: ThemeId;
  name: string;
  emoji: string;
  description: string;
  price: number; // 0 = gratis inicial
  isDark: boolean;
  previewColors: [string, string, string];
  accentHex: string;
  laneBg: string;
  pianoFelt: string;
}

export const THEMES: ThemeDefinition[] = [
  {
    id: 'lila-sueno',
    name: 'Sueño Lila',
    emoji: '💜',
    description: 'Lavanda luminoso, crema suave y toques violeta pastel: el mundo mágico de Lulú.',
    price: 0,
    isDark: false,
    previewColors: ['#FAF5FF', '#E9D5FF', '#A855F7'],
    accentHex: '#9333EA',
    laneBg: '#2E1F47',
    pianoFelt: '#C084FC'
  },
  {
    id: 'frutilla-pastel',
    name: 'Frutilla Pastel',
    emoji: '🍓',
    description: 'Crema tibio, rosa frutilla y detalles dulces como un cupcake de música.',
    price: 60,
    isDark: false,
    previewColors: ['#FFF8F5', '#FBCFE8', '#EC4899'],
    accentHex: '#EC4899',
    laneBg: '#3A1F3E',
    pianoFelt: '#F472B6'
  },
  {
    id: 'menta-durazno',
    name: 'Menta y Durazno',
    emoji: '🍑',
    description: 'Fresco, suave y primaveral con hojitas menta y brillo durazno.',
    price: 75,
    isDark: false,
    previewColors: ['#F0FDF9', '#FED7AA', '#10B981'],
    accentHex: '#10B981',
    laneBg: '#1D3338',
    pianoFelt: '#34D399'
  },
  {
    id: 'noche-estrellas',
    name: 'Noche de Estrellas',
    emoji: '🌙',
    description: 'Cielo violeta aterciopelado con estrellitas doradas, ideal para tocar de noche.',
    price: 80,
    isDark: true,
    previewColors: ['#1A1033', '#312059', '#C084FC'],
    accentHex: '#C084FC',
    laneBg: '#160E2B',
    pianoFelt: '#A855F7'
  },
  {
    id: 'arcoiris-michi',
    name: 'Arcoíris Michi',
    emoji: '🌈',
    description: 'Pasteles multicolor alegres y brillantes para grandes estrellas del piano.',
    price: 100,
    isDark: false,
    previewColors: ['#FDF4FF', '#FDE68A', '#38BDF8'],
    accentHex: '#D946EF',
    laneBg: '#2A1E4D',
    pianoFelt: '#F472B6'
  }
];

export const THEME_MAP: Record<ThemeId, ThemeDefinition> = THEMES.reduce(
  (acc, t) => {
    acc[t.id] = t;
    return acc;
  },
  {} as Record<ThemeId, ThemeDefinition>
);

export function getThemeById(id: ThemeId): ThemeDefinition {
  return THEME_MAP[id] ?? THEME_MAP['lila-sueno'];
}

export function applyThemeToDocument(themeId: ThemeId): void {
  if (typeof document === 'undefined') return;
  document.documentElement.setAttribute('data-theme', themeId);
}
