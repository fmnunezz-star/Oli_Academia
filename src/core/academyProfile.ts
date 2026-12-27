import { AcademyProfile } from './types';

const ACADEMY_PROFILE_KEY = 'oli-academia-profile-v1';
const LEGACY_PIANO_KEY = 'simply-olivia-profile-v1';

export const AVATAR_OPTIONS = ['🦄', '🐱', '🦋', '🌟', '🎨', '🎹', '🚀', '🐼', '🦊', '🌸'];

function readLegacyStudentName(): string | null {
  try {
    const raw = localStorage.getItem(LEGACY_PIANO_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as { settings?: { studentName?: string } };
    const name = parsed?.settings?.studentName?.trim();
    return name || null;
  } catch {
    return null;
  }
}

export function loadAcademyProfile(): AcademyProfile {
  const defaultProfile: AcademyProfile = {
    studentName: readLegacyStudentName() ?? 'Olivia',
    avatar: '🦄',
    lastModuleId: null
  };

  try {
    const raw = localStorage.getItem(ACADEMY_PROFILE_KEY);
    if (!raw) return defaultProfile;
    const parsed = JSON.parse(raw) as Partial<AcademyProfile>;
    return {
      studentName: parsed.studentName?.trim() || defaultProfile.studentName,
      avatar: parsed.avatar || defaultProfile.avatar,
      lastModuleId: parsed.lastModuleId ?? null
    };
  } catch {
    return defaultProfile;
  }
}

export function saveAcademyProfile(profile: AcademyProfile): void {
  try {
    localStorage.setItem(ACADEMY_PROFILE_KEY, JSON.stringify(profile));
  } catch {
    // Ignore storage quota errors
  }
}

export function getGreetingForHour(hour: number = new Date().getHours()): string {
  if (hour >= 5 && hour < 12) return '¡Buen día';
  if (hour >= 12 && hour < 19) return '¡Buenas tardes';
  return '¡Buenas noches';
}
