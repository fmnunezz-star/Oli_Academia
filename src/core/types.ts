import type React from 'react';

export interface ModuleProps {
  /** Returns from the active subject module back to the Oli Academia Hub */
  onBackToAcademy: () => void;
  /** Current student name configured in the Academy */
  studentName: string;
}

export interface ModuleSummaryStat {
  label: string;
  value: string;
}

export interface ModuleProgressStat {
  starsEarned: number;
  starsTotal: number;
  completedLessons: number;
  totalLessons: number;
  /** Completion ratio (0..1) for each level to render graphical progress bars */
  levelProgress: number[];
}

export type ModuleStatus = 'active' | 'coming-soon';

export interface AcademyModule {
  /** Unique slug used in URL hash routing (e.g. "piano", "dibujo", "espacio") */
  id: string;
  title: string;
  subtitle: string;
  description: string;
  emoji: string;
  category: string;
  status: ModuleStatus;
  /** Illustrated artwork cover shown on the Academy Hub */
  coverImage?: string;
  /** Tailwind gradient classes for the module card surface */
  cardGradient: string;
  /** Tailwind border class for hover / accent state */
  accentBorder: string;
  /** Tailwind pill background & text classes */
  badgeClass: string;
  /** Optional feature chips (omitted from visual-first Hub cards) */
  highlights?: string[];
  /** Lazy-loaded React component for active modules */
  load?: () => Promise<{ default: React.ComponentType<ModuleProps> }>;
  /** Optional quick progress summary */
  getSummary?: () => ModuleSummaryStat | null;
  /** Structured progress data for visual meters on the Hub */
  getProgress?: () => ModuleProgressStat | null;
}

export interface AcademyProfile {
  studentName: string;
  avatar: string;
  lastModuleId: string | null;
}
