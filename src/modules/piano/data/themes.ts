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
    id: 'noche-estrellas',
    name: 'Noche de Estrellas',
    emoji: '🌙',
    description: 'Cielo violeta nocturno con estrellitas y huellitas: el mundo mágico de Lulú.',
    price: 0,
    isDark: true,
    previewColors: ['#1B1135', '#312059', '#C084FC'],
    accentHex: '#C084FC',
    laneBg: '#160E2B',
    pianoFelt: '#A855F7'
  },
  {
    id: 'oceano-zafiro',
    name: 'Océano Zafiro',
    emoji: '🌊',
    description: 'Azul zafiro profundo con burbujitas celestes y reflejos de luna sobre el mar.',
    price: 0,
    isDark: true,
    previewColors: ['#091A2E', '#123354', '#38BDF8'],
    accentHex: '#38BDF8',
    laneBg: '#081526',
    pianoFelt: '#22D3EE'
  },
  {
    id: 'cerezo-nocturno',
    name: 'Cerezo Nocturno',
    emoji: '🌸',
    description: 'Terciopelo borgoña nocturno con pétalos de cerezo y brillos rosa cálido.',
    price: 60,
    isDark: true,
    previewColors: ['#240F1F', '#4A1D3D', '#F472B6'],
    accentHex: '#F472B6',
    laneBg: '#1D0C19',
    pianoFelt: '#FB7185'
  },
  {
    id: 'bosque-aurora',
    name: 'Bosque Aurora',
    emoji: '🌲',
    description: 'Bosque nocturno esmeralda iluminado con luciérnagas doradas y luz de aurora.',
    price: 75,
    isDark: true,
    previewColors: ['#09211C', '#123D34', '#34D399'],
    accentHex: '#34D399',
    laneBg: '#071B17',
    pianoFelt: '#10B981'
  },
  {
    id: 'noche-dorada',
    name: 'Noche Dorada',
    emoji: '✨',
    description: 'Cacao oscuro y destellos de oro tibio como un teatro mágico a la luz de las velas.',
    price: 100,
    isDark: true,
    previewColors: ['#1C1510', '#3D2B1B', '#FBBF24'],
    accentHex: '#FBBF24',
    laneBg: '#16100C',
    pianoFelt: '#FB923C'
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
  return THEME_MAP[id] ?? THEME_MAP['noche-estrellas'];
}

export function applyThemeToDocument(themeId: ThemeId): void {
  if (typeof document === 'undefined') return;
  const resolved = getThemeById(themeId);
  document.documentElement.setAttribute('data-theme', resolved.id);
  const metaThemeColor = document.querySelector?.('meta[name="theme-color"]');
  if (metaThemeColor) {
    metaThemeColor.setAttribute('content', resolved.previewColors[0]);
  }
}
