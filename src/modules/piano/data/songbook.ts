import { Lesson } from '../types/music';
import { CINEMA_ANIME_SONGBOOK } from './songbookCinemaAnime';
import { CLASSICAL_SONGBOOK } from './songbookClassical';
import { FUN_GAMES_SONGBOOK } from './songbookFunGames';
import { SongbookEntry, SongbookGenre, SongbookTier } from './songbookHelper';
import { POP_SONGBOOK } from './songbookPop';

export type { SongbookEntry, SongbookGenre, SongbookTier };

export const SONGBOOK_GENRES: Array<{ id: SongbookGenre; label: string; emoji: string }> = [
  { id: 'clasica', label: 'Clásicas', emoji: '🎻' },
  { id: 'pop', label: 'Pop y Modernas', emoji: '🎤' },
  { id: 'cine-anime', label: 'Cine, Disney y Anime', emoji: '🎬' },
  { id: 'juegos-clasicos', label: 'Juegos y Clásicos', emoji: '🎮' }
];

export const SONGBOOK_ENTRIES: SongbookEntry[] = [
  ...CLASSICAL_SONGBOOK,
  ...POP_SONGBOOK,
  ...CINEMA_ANIME_SONGBOOK,
  ...FUN_GAMES_SONGBOOK
];

export const ALL_SONGBOOK_LESSONS: Lesson[] = SONGBOOK_ENTRIES.flatMap((entry) => [
  entry.variants.facil,
  entry.variants.medio,
  entry.variants.desafio
]);

export function getSongbookEntryById(id: string): SongbookEntry | undefined {
  return SONGBOOK_ENTRIES.find((entry) => entry.id === id);
}
