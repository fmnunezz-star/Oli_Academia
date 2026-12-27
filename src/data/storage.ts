import { Lesson, LessonProgress, UserProfile, UserSettings } from '../types/music';
import { ALL_LESSONS } from './curriculum';

const STORAGE_KEY = 'simply-olivia-profile-v1';

export const DEFAULT_SETTINGS: UserSettings = {
  studentName: 'Olivia',
  showNoteNames: true,
  showFingerNumbers: true,
  colorizeNotes: true,
  viewMode: 'both',
  sensitivity: 'normal',
  noiseFloor: 0.005,
  octaveLenient: false,
  enableFeedbackSounds: true,
  enableGuidePianoOnTouch: true,
  metronomeEnabled: true
};

export const DEFAULT_PROFILE: UserProfile = {
  settings: DEFAULT_SETTINGS,
  progress: {},
  completedTheoryIds: [],
  totalPracticeSeconds: 0,
  totalNotesHit: 0,
  streakDays: 0,
  lastPracticeDate: null,
  gameBestScore: 0,
  customSongs: []
};

function getTodayIso(): string {
  const d = new Date();
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

function getYesterdayIso(): string {
  const d = new Date();
  d.setDate(d.getDate() - 1);
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

export function loadProfile(): UserProfile {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_PROFILE;
    const parsed = JSON.parse(raw) as Partial<UserProfile>;
    return {
      ...DEFAULT_PROFILE,
      ...parsed,
      settings: {
        ...DEFAULT_SETTINGS,
        ...(parsed.settings ?? {})
      },
      progress: parsed.progress ?? {},
      completedTheoryIds: Array.isArray(parsed.completedTheoryIds)
        ? parsed.completedTheoryIds
        : [],
      customSongs: Array.isArray(parsed.customSongs) ? parsed.customSongs : []
    };
  } catch {
    return DEFAULT_PROFILE;
  }
}

export function saveProfile(profile: UserProfile): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(profile));
  } catch {
    // ignore storage quota errors
  }
}

export function recordLessonResult(
  profile: UserProfile,
  lessonId: string,
  accuracy: number,
  streak: number,
  notesHit: number,
  elapsedSeconds: number
): { nextProfile: UserProfile; starsEarned: number } {
  const starsEarned = accuracy >= 92 ? 3 : accuracy >= 75 ? 2 : 1;
  const prev = profile.progress[lessonId];

  const updated: LessonProgress = {
    lessonId,
    stars: Math.max(prev?.stars ?? 0, starsEarned),
    bestAccuracy: Math.max(prev?.bestAccuracy ?? 0, Math.round(accuracy)),
    bestStreak: Math.max(prev?.bestStreak ?? 0, streak),
    completions: (prev?.completions ?? 0) + 1,
    lastPlayedAt: new Date().toISOString()
  };

  const today = getTodayIso();
  let streakDays = profile.streakDays;
  if (profile.lastPracticeDate === today) {
    streakDays = Math.max(1, streakDays);
  } else if (profile.lastPracticeDate === getYesterdayIso()) {
    streakDays = streakDays + 1;
  } else {
    streakDays = 1;
  }

  const nextProfile: UserProfile = {
    ...profile,
    progress: {
      ...profile.progress,
      [lessonId]: updated
    },
    totalPracticeSeconds: profile.totalPracticeSeconds + Math.max(5, Math.round(elapsedSeconds)),
    totalNotesHit: profile.totalNotesHit + notesHit,
    streakDays,
    lastPracticeDate: today
  };

  saveProfile(nextProfile);
  return { nextProfile, starsEarned };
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

export function markTheoryCompleted(profile: UserProfile, courseId: string): UserProfile {
  if (profile.completedTheoryIds.includes(courseId)) return profile;
  const nextProfile: UserProfile = {
    ...profile,
    completedTheoryIds: [...profile.completedTheoryIds, courseId]
  };
  saveProfile(nextProfile);
  return nextProfile;
}

export interface AchievementBadge {
  id: string;
  emoji: string;
  title: string;
  description: string;
  unlocked: boolean;
}

export function computeBadges(profile: UserProfile): AchievementBadge[] {
  const completedIds = Object.keys(profile.progress);
  const totalStars = Object.values(profile.progress).reduce((sum, p) => sum + p.stars, 0);
  const threeStarCount = Object.values(profile.progress).filter((p) => p.stars === 3).length;
  const nivel1Done = ALL_LESSONS.filter((l) => l.courseId === 'nivel-1').every(
    (l) => (profile.progress[l.id]?.stars ?? 0) > 0
  );
  const twoHandsDone = (profile.progress['n5-oda-dos-manos']?.stars ?? 0) > 0;

  return [
    {
      id: 'primera-leccion',
      emoji: '🎵',
      title: 'Primera Melodía',
      description: 'Completá tu primera lección',
      unlocked: completedIds.length >= 1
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
      id: 'perfeccionista',
      emoji: '💎',
      title: 'Tres Estrellas',
      description: 'Lográ 3 estrellas en 3 lecciones',
      unlocked: threeStarCount >= 3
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
