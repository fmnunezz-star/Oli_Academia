export type Hand = 'right' | 'left';
export type ClefType = 'treble' | 'bass' | 'grand';
export type PlayMode = 'wait' | 'rhythm' | 'demo';
export type ViewMode = 'both' | 'sheet' | 'falling';
export type SensitivityPreset = 'suave' | 'normal' | 'ruidoso';

export interface SongNote {
  midi: number;
  finger?: 1 | 2 | 3 | 4 | 5;
  hand?: Hand;
}

export interface SongStep {
  id: string;
  beat: number;
  duration: number; // in quarter-note beats
  notes: SongNote[];
  lyric?: string;
}

export interface Lesson {
  id: string;
  courseId: string;
  order: number;
  title: string;
  subtitle: string;
  description: string;
  tip: string;
  bpm: number;
  timeSignature: [number, number];
  clef: ClefType;
  difficulty: 'facil' | 'medio' | 'desafio';
  handFocus: 'right' | 'left' | 'both';
  keyRange: [number, number];
  steps: SongStep[];
  isCustomMidi?: boolean;
  isFeatured?: boolean;
  category?: 'curso' | 'cancion' | 'midi';
  emoji?: string;
}

export interface Course {
  id: string;
  order: number;
  title: string;
  subtitle: string;
  badgeEmoji: string;
  gradient: string;
  description: string;
  lessons: Lesson[];
}

export interface LessonProgress {
  lessonId: string;
  stars: number; // 0 to 3
  bestAccuracy: number; // 0 to 100
  bestStreak: number;
  completions: number;
  lastPlayedAt: string;
}

export interface UserSettings {
  studentName: string;
  showNoteNames: boolean;
  showFingerNumbers: boolean;
  colorizeNotes: boolean;
  viewMode: ViewMode;
  sensitivity: SensitivityPreset;
  noiseFloor: number; // calibrated RMS noise floor
  octaveLenient: boolean; // helpful for small keyboards or beginners
  enableFeedbackSounds: boolean;
  enableGuidePianoOnTouch: boolean;
  metronomeEnabled: boolean;
}

export interface UserProfile {
  settings: UserSettings;
  progress: Record<string, LessonProgress>;
  completedTheoryIds: string[];
  totalPracticeSeconds: number;
  totalNotesHit: number;
  streakDays: number;
  lastPracticeDate: string | null; // YYYY-MM-DD
  gameBestScore: number;
  customSongs: Lesson[];
}

export interface PitchDetection {
  midi: number;
  frequency: number;
  cents: number;
  confidence: number; // 0..1
  rms: number;
  isOnset: boolean;
  timestamp: number;
}
