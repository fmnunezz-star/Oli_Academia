import type { DrawingLessonProgress, DrawingProfile, PaperDrawingPhoto } from './types';

const STORAGE_KEY = 'oli-dibuja-academy-v1';
const MAX_PHOTOS = 18;

export const DEFAULT_DRAWING_PROFILE: DrawingProfile = {
  progress: {},
  photos: [],
  streakDays: 0,
  lastPracticeDate: null,
  leftHandedMirror: false
};

function getTodayIso(): string {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(
    d.getDate()
  ).padStart(2, '0')}`;
}

function getYesterdayIso(): string {
  const d = new Date();
  d.setDate(d.getDate() - 1);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(
    d.getDate()
  ).padStart(2, '0')}`;
}

export function loadDrawingProfile(): DrawingProfile {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_DRAWING_PROFILE;
    const parsed = JSON.parse(raw) as Partial<DrawingProfile>;
    return {
      progress: parsed.progress ?? {},
      photos: Array.isArray(parsed.photos) ? parsed.photos : [],
      streakDays: typeof parsed.streakDays === 'number' ? parsed.streakDays : 0,
      lastPracticeDate: parsed.lastPracticeDate ?? null,
      leftHandedMirror: Boolean(parsed.leftHandedMirror)
    };
  } catch {
    return DEFAULT_DRAWING_PROFILE;
  }
}

export function saveDrawingProfile(profile: DrawingProfile): boolean {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(profile));
    return true;
  } catch {
    // Prune oldest photos if iPad localStorage quota is tight
    const trimmed = [...profile.photos];
    while (trimmed.length > 0) {
      trimmed.pop();
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify({ ...profile, photos: trimmed }));
        return true;
      } catch {
        // continue pruning
      }
    }
    return false;
  }
}

export function recordDrawingLessonComplete(
  profile: DrawingProfile,
  lessonId: string,
  stars = 3
): DrawingProfile {
  const clampedStars = Math.max(1, Math.min(3, stars));
  const prev = profile.progress[lessonId];
  const updatedLesson: DrawingLessonProgress = {
    lessonId,
    stars: Math.max(prev?.stars ?? 0, clampedStars),
    completions: (prev?.completions ?? 0) + 1,
    lastPracticedAt: new Date().toISOString()
  };

  const today = getTodayIso();
  let streakDays = profile.streakDays;
  if (profile.lastPracticeDate !== today) {
    streakDays = profile.lastPracticeDate === getYesterdayIso() ? streakDays + 1 : 1;
  }

  const next: DrawingProfile = {
    ...profile,
    progress: {
      ...profile.progress,
      [lessonId]: updatedLesson
    },
    streakDays,
    lastPracticeDate: today
  };

  saveDrawingProfile(next);
  return next;
}

export function addPaperPhoto(
  profile: DrawingProfile,
  photo: PaperDrawingPhoto
): { nextProfile: DrawingProfile; saved: boolean } {
  const photos = [photo, ...profile.photos.filter((p) => p.id !== photo.id)].slice(0, MAX_PHOTOS);
  const nextProfile: DrawingProfile = { ...profile, photos };
  const saved = saveDrawingProfile(nextProfile);
  return { nextProfile: saved ? loadDrawingProfile() : profile, saved };
}

export function removePaperPhoto(profile: DrawingProfile, photoId: string): DrawingProfile {
  const next: DrawingProfile = {
    ...profile,
    photos: profile.photos.filter((p) => p.id !== photoId)
  };
  saveDrawingProfile(next);
  return next;
}

export function getDrawingStats(profile: DrawingProfile): {
  completedCount: number;
  totalStars: number;
  photosCount: number;
} {
  const entries = Object.values(profile.progress);
  return {
    completedCount: entries.length,
    totalStars: entries.reduce((sum, item) => sum + item.stars, 0),
    photosCount: profile.photos.length
  };
}

/**
 * Compresses an uploaded/captured iPad camera photo of a paper drawing into a clean JPEG data URL.
 */
export function compressPhotoFile(file: File, maxDimension = 960): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('No se pudo leer la foto'));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error('Imagen no válida'));
      img.onload = () => {
        const ratio = Math.min(1, maxDimension / Math.max(img.width, img.height));
        const w = Math.max(1, Math.round(img.width * ratio));
        const h = Math.max(1, Math.round(img.height * ratio));
        const canvas = document.createElement('canvas');
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          reject(new Error('No se pudo procesar la foto'));
          return;
        }
        ctx.drawImage(img, 0, 0, w, h);
        resolve(canvas.toDataURL('image/jpeg', 0.8));
      };
      img.src = String(reader.result);
    };
    reader.readAsDataURL(file);
  });
}
