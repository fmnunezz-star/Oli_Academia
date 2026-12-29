export type Hand = 'right' | 'left';
export type ClefType = 'treble' | 'bass' | 'grand';
export type PlayMode = 'wait' | 'rhythm' | 'demo';

export interface PlaybackClock {
  getBeat: () => number;
  subscribe: (cb: (beat: number) => void) => () => void;
}
export type ViewMode = 'both' | 'sheet' | 'falling';
export type SensitivityPreset = 'suave' | 'normal' | 'ruidoso';
export type KeyboardLayoutMode = 'oli-49' | 'auto';

export interface SongNote {
  midi: number;
  finger?: 1 | 2 | 3 | 4 | 5;
  hand?: Hand;
}

export interface StepExpression {
  velocity?: number; // 0.15..1.0 expressive dynamic (pp..ff) for Demo playback
  pedal?: boolean; // true = concert sustain pedal rings generously across the bar
  staccato?: boolean; // true = crisp, short, playful staccato articulation
  hands?: Hand[]; // optional explicit per-note hand override (e.g. LH playing A3–G4 on grand staff)
  tempo?: number; // optional section tempo change in quarter-note BPM (applies from this step forward)
}

export interface SongStep {
  id: string;
  beat: number;
  duration: number; // in quarter-note beats
  notes: SongNote[];
  lyric?: string;
  velocity?: number;
  pedal?: boolean;
  staccato?: boolean;
  tempo?: number;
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
  pickupBeats?: number; // optional anacrusis / pickup length in beats (e.g. 1 for Para Elisa in 3/8)
  clef: ClefType;
  keySignature?: 'G' | 'F' | 'A';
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
  keyboardLayoutMode: KeyboardLayoutMode; // 'oli-49' = exact 49 keys Do2..Do6, 'auto' = per-song zoom
  sensitivity: SensitivityPreset;
  noiseFloor: number; // calibrated RMS noise floor
  micTransposeSemitones: number; // optional semitone alignment if physical keyboard is shifted/transposed
  micVoiceFilter?: boolean; // ignore human speaking voices while keeping real piano keys responsive (default: true)
  octaveLenient: boolean; // helpful for small keyboards or beginners
  enableFeedbackSounds: boolean;
  enableGuidePianoOnTouch: boolean;
  metronomeEnabled: boolean;
  /** Enables the Kassia-style grey-ice fire ("fuego gris hielo") transition when keys go down or falling notes reach the keyboard (default: true). */
  kassiaIceFire?: boolean;
}

export type CatId = 'lulu' | 'michi' | 'luna' | 'mochi' | 'nube' | 'chispita' | 'princesa';
export type AccessoryId =
  | 'bow'
  | 'bell'
  | 'flower'
  | 'star-glasses'
  | 'rainbow-scarf'
  | 'beret'
  | 'crown'
  | 'fairy-wings';
export type AccessorySlot = 'head' | 'face' | 'neck' | 'back';
export type KeyEffectId =
  | 'sparkles'
  | 'paws'
  | 'hearts'
  | 'bubbles'
  | 'notes'
  | 'rainbow'
  | 'ice-fire';
export type ThemeId =
  | 'noche-estrellas'
  | 'oceano-zafiro'
  | 'cerezo-nocturno'
  | 'bosque-aurora'
  | 'noche-dorada';
export type CatMood =
  | 'idle'
  | 'listening'
  | 'happy'
  | 'streak'
  | 'encouraging'
  | 'celebrating'
  | 'teacher';

export interface AchievementBadge {
  id: string;
  emoji: string;
  title: string;
  description: string;
  unlocked: boolean;
}

export interface DailyGoalState {
  date: string; // YYYY-MM-DD
  lessonsCompleted: number;
  notesHit: number;
  claimed: boolean;
  totalCompletedDays: number;
}

export interface RewardsState {
  coins: number;
  totalCoinsEarned: number;
  unlockedCats: CatId[];
  equippedCatId: CatId;
  unlockedAccessories: AccessoryId[];
  equippedAccessories: AccessoryId[];
  unlockedEffects: KeyEffectId[];
  equippedEffectId: KeyEffectId;
  unlockedThemes: ThemeId[];
  equippedThemeId: ThemeId;
  celebratedBadgeIds: string[];
  dailyGoal: DailyGoalState;
  retroactiveBonusGranted: boolean;
  darkDefaultMigrated?: boolean;
  freePlayVisits: number;
  maxLessonStreak: number;
}

export interface CoinBreakdownItem {
  label: string;
  amount: number;
}

export interface LessonRewardSummary {
  stars: 1 | 2 | 3;
  previousBestStars: number;
  isNewRecord: boolean;
  coinsEarned: number;
  coinBreakdown: CoinBreakdownItem[];
  dailyGoalJustCompleted: boolean;
  newlyUnlockedBadges: AchievementBadge[];
  canAffordNewItem: boolean;
  milestoneCatUnlocked?: CatId;
}

export interface GameRewardSummary {
  score: number;
  previousBestScore: number;
  isNewRecord: boolean;
  coinsEarned: number;
  coinBreakdown: CoinBreakdownItem[];
  dailyGoalJustCompleted: boolean;
  newlyUnlockedBadges: AchievementBadge[];
  canAffordNewItem: boolean;
  milestoneCatUnlocked?: CatId;
}

export interface TheoryRewardSummary {
  courseId: string;
  firstTime: boolean;
  coinsEarned: number;
  coinBreakdown: CoinBreakdownItem[];
  dailyGoalJustCompleted: boolean;
  newlyUnlockedBadges: AchievementBadge[];
  canAffordNewItem: boolean;
  milestoneCatUnlocked?: CatId;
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
  rewards?: RewardsState;
}

export interface PitchDetection {
  midi: number;
  activeMidis?: number[];
  frequency: number;
  cents: number;
  confidence: number; // 0..1
  rms: number;
  isOnset: boolean;
  timestamp: number;
}
