export type StrokeKind = 'guide' | 'ink' | 'detail' | 'shade' | 'highlight';

export type PencilAction = 'suave' | 'normal' | 'firme' | 'goma' | 'color';

export type DrawingStyleLineId = 'anime' | 'princesas' | 'roblox' | 'realismo';

export type DrawingCategory =
  | 'anime-caras'
  | 'anime-expresiones'
  | 'anime-pelos'
  | 'anime-cuerpo'
  | 'anime-animales'
  | 'anime-ropa'
  | 'anime-chibi'
  | 'anime-fantasia'
  | 'anime-objetos'
  | 'anime-escenas'
  | 'princesas'
  | 'princesas-vestidos'
  | 'princesas-coronas'
  | 'princesas-peinados'
  | 'princesas-mascotas'
  | 'princesas-carruajes'
  | 'princesas-hadas'
  | 'princesas-merienda'
  | 'princesas-jardines'
  | 'princesas-escenas'
  | 'roblox-maniquies'
  | 'roblox-avatares'
  | 'roblox-caras'
  | 'roblox-peinados'
  | 'roblox-ropa'
  | 'roblox-accesorios'
  | 'roblox-chicos'
  | 'roblox-mascotas'
  | 'roblox-duos'
  | 'roblox-escenas'
  | 'realismo-base'
  | 'realismo-rasgos'
  | 'realismo-cabeza'
  | 'realismo-cabello'
  | 'realismo-manos'
  | 'realismo-botanica'
  | 'realismo-animales'
  | 'realismo-bodegones'
  | 'realismo-paisajes'
  | 'realismo-texturas';

export interface DrawingStyleLine {
  id: DrawingStyleLineId;
  /** Short 1-letter prefix for section & lesson codes (e.g. "A", "P", "R") */
  codePrefix: string;
  title: string;
  shortTitle: string;
  subtitle: string;
  emoji: string;
  status: 'active' | 'coming-soon';
  gradient: string;
  accentBorder: string;
  coverImage?: string;
  /** Compact 3-part step legend shown above the paper sheet for illustrated lessons */
  stepLegend?: [string, string, string];
}

export interface DrawingAnnotation {
  /** Which 0-based step introduces this proportion/construction callout */
  step: number;
  /** Optional 0-based step from which this callout hides */
  hideFromStep?: number;
  targetX: number;
  targetY: number;
  labelX: number;
  labelY: number;
  text: string;
  align?: 'start' | 'middle' | 'end';
}

export interface DrawingStroke {
  /** Which 0-based step introduces this stroke */
  step: number;
  /**
   * Visual role:
   * - guide: cyan dashed construction/proportion lines & mannequin ball joints
   * - ink: primary graphite contour / anatomical lines
   * - detail: fine pencil hatching, iris fibers, hair strands, light creases
   * - shade: soft graphite or pastel anime tonal plane (supports url(#g-...) gradients & soft blur)
   * - highlight: crisp white highlight lifted with kneaded eraser
   */
  kind: StrokeKind;
  /** SVG path `d` attribute in the lesson's viewBox */
  d: string;
  /** Optional custom stroke width (defaults based on kind) */
  strokeWidth?: number;
  /** Optional fill color or gradient id (e.g. "url(#g-anime-hair)", "#1e293b") */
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
  /** Short unique lesson code (e.g. "A1a", "A2b", "P1c") */
  code: string;
  levelId: string;
  order: number;
  title: string;
  subtitle: string;
  emoji: string;
  category: DrawingCategory;
  difficulty: 'Base' | 'Intermedio' | 'Avanzado' | 'Maestría';
  durationMinutes: number;
  materials: string[];
  /** Coordinate space, e.g. "0 0 320 440", "0 0 360 360", or "0 0 400 300" */
  viewBox?: string;
  /** Optional progressive illustrated sketchbook images (one per step, 4:3) */
  stepImages?: string[];
  /** Optional cover image for lesson cards (defaults to final step image) */
  coverImage?: string;
  /** Optional progressive phase tutorial videos aligned with the 4 phases (guias, boceto, tinta, color) */
  phaseVideos?: string[];
  steps: DrawingStep[];
  strokes: DrawingStroke[];
  annotations?: DrawingAnnotation[];
}

export interface UpcomingDrawingVariant {
  /** Short unique code shown on the card pill (e.g. "A1-1", "A2-10") */
  code: string;
  title: string;
  emoji: string;
  coverImage: string;
}

export interface DrawingLevel {
  id: string;
  /** Short section code combining style line prefix and section number (e.g. "A1", "A2", "P1") */
  code: string;
  styleLine: DrawingStyleLineId;
  number: number;
  title: string;
  subtitle: string;
  emoji: string;
  category: DrawingCategory;
  gradient: string;
  accentBorder: string;
  badgeTitle: string;
  badgeEmoji: string;
  coverImage?: string;
  featured?: boolean;
  lessons: DrawingLesson[];
  upcomingVariants?: UpcomingDrawingVariant[];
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
