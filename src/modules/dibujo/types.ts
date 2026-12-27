export type StrokeKind = 'guide' | 'ink' | 'detail' | 'shade' | 'highlight';

export type PencilAction = 'suave' | 'normal' | 'firme' | 'goma';

export type DrawingCategory =
  | 'fundamentos'
  | 'rasgos'
  | 'angulos'
  | 'pelos'
  | 'manos'
  | 'outfits'
  | 'mascotas'
  | 'poses'
  | 'mundos'
  | 'maestria';

export interface DrawingStroke {
  /** Which 0-based step introduces this stroke */
  step: number;
  /**
   * Visual role:
   * - guide: cyan dashed construction/Loomis lines
   * - ink: primary graphite contour / anatomical lines
   * - detail: fine pencil hatching, iris fibers, hair strands, light creases
   * - shade: soft graphite tonal plane (supports url(#graphite-...) gradients & soft blur)
   * - highlight: crisp white highlight lifted with kneaded eraser
   */
  kind: StrokeKind;
  /** SVG path `d` attribute in the lesson's 400x300 viewBox */
  d: string;
  /** Optional custom stroke width (defaults based on kind) */
  strokeWidth?: number;
  /** Optional fill color or gradient id (e.g. "url(#g-mid)", "#1e293b") */
  fill?: string;
  /** Optional stroke color override */
  stroke?: string;
  /** Optional opacity override */
  opacity?: number;
  /** Soften graphite shading planes with subtle SVG gaussian blur */
  soft?: boolean;
  /** If set, this guide stroke fades out once the user reaches this step */
  hideFromStep?: number;
}

export interface DrawingStep {
  title: string;
  instruction: string;
  tip?: string;
  action: PencilAction;
}

export interface DrawingLesson {
  id: string;
  levelId: string;
  order: number;
  title: string;
  subtitle: string;
  emoji: string;
  category: DrawingCategory;
  difficulty: 'Base' | 'Intermedio' | 'Avanzado' | 'Maestría';
  durationMinutes: number;
  materials: string[];
  /** Standard coordinate space: "0 0 400 300" */
  viewBox?: string;
  steps: DrawingStep[];
  strokes: DrawingStroke[];
}

export interface DrawingLevel {
  id: string;
  number: number;
  title: string;
  subtitle: string;
  emoji: string;
  category: DrawingCategory;
  gradient: string;
  accentBorder: string;
  badgeTitle: string;
  badgeEmoji: string;
  lessons: DrawingLesson[];
}

export interface DrawingLessonProgress {
  lessonId: string;
  stars: number;
  completions: number;
  lastPracticedAt: string;
}

export interface PaperDrawingPhoto {
  id: string;
  lessonId: string | null;
  title: string;
  dataUrl: string;
  createdAt: string;
}

export interface DrawingProfile {
  progress: Record<string, DrawingLessonProgress>;
  photos: PaperDrawingPhoto[];
  streakDays: number;
  lastPracticeDate: string | null;
  leftHandedMirror: boolean;
}
