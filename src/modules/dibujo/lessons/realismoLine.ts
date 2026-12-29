/**
 * Barrel de la Línea Realismo (3 secciones activas R1–R3 · 22 lecciones · 30 pasos progresivos c/u).
 * Cada lección vive en su propio módulo bajo `./realismo/` para mantener el catálogo claro y modular.
 */
import type { DrawingLesson } from '../types';
import { R1A_LESSON } from './realismo/r1aEsferaLuzSombra';
import { R1B_LESSON } from './realismo/r1bEscalaTonal';
import { R1C_LESSON } from './realismo/r1cCuboPerspectiva';
import { R1D_LESSON } from './realismo/r1dCilindroSombra';
import { R1E_LESSON } from './realismo/r1eConoClaroscuro';
import { R1F_LESSON } from './realismo/r1fPlieguesTela';
import { R1G_LESSON } from './realismo/r1gBodegonFormas';
import { R1H_LESSON } from './realismo/r1hCabezaLoomisFrontal';
import { R1I_LESSON } from './realismo/r1iManoBloques';
import { R1J_LESSON } from './realismo/r1jMasasCabello';
import { R2A_LESSON } from './realismo/r2aOjoFrontalDetallado';
import { R2B_LESSON } from './realismo/r2bOjoTresCuartos';
import { R2C_LESSON } from './realismo/r2cNarizFrontalPlanos';
import { R2D_LESSON } from './realismo/r2dNarizTresCuartos';
import { R2E_LESSON } from './realismo/r2eLabiosEntreabiertos';
import { R2F_LESSON } from './realismo/r2fLabiosCerrados';
import { R2G_LESSON } from './realismo/r2gOrejaAnatomica';
import { R2H_LESSON } from './realismo/r2hCejaRealista';
import { R2I_LESSON } from './realismo/r2iOjoMirandoArriba';
import { R3A_LESSON } from './realismo/r3aLoomisTresCuartos';
import { R3B_LESSON } from './realismo/r3bCabezaMirandoArriba';
import { R3C_LESSON } from './realismo/r3cLuzRembrandt';

export const REALISMO_BASE_LESSONS: DrawingLesson[] = [
  R1A_LESSON,
  R1B_LESSON,
  R1C_LESSON,
  R1D_LESSON,
  R1E_LESSON,
  R1F_LESSON,
  R1G_LESSON,
  R1H_LESSON,
  R1I_LESSON,
  R1J_LESSON
];

export const REALISMO_RASGOS_LESSONS: DrawingLesson[] = [
  R2A_LESSON,
  R2B_LESSON,
  R2C_LESSON,
  R2D_LESSON,
  R2E_LESSON,
  R2F_LESSON,
  R2G_LESSON,
  R2H_LESSON,
  R2I_LESSON
];

export const REALISMO_CABEZA_LESSONS: DrawingLesson[] = [
  R3A_LESSON,
  R3B_LESSON,
  R3C_LESSON
];
