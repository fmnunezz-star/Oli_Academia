import { Course, Lesson, SongNote, SongStep, StepExpression } from '../types/music';
import { clampKeyRange, parseNoteName } from '../music/noteUtils';

export type StepInput =
  | [string, number, (1 | 2 | 3 | 4 | 5)?, string?, StepExpression?]
  | [string[], number, (1 | 2 | 3 | 4 | 5)[]?, string?, StepExpression?];

export function buildSteps(
  prefix: string,
  items: StepInput[],
  defaultHand: 'right' | 'left' | 'both' = 'right'
): { steps: SongStep[]; range: [number, number] } {
  let beat = 0;
  let minMidi = 127;
  let maxMidi = 0;

  const steps: SongStep[] = items.map((item, idx) => {
    const [rawNotes, duration, rawFingers, lyric, expr] = item;
    const noteList = Array.isArray(rawNotes) ? rawNotes : [rawNotes];
    const fingerList = Array.isArray(rawFingers)
      ? rawFingers
      : rawFingers !== undefined
        ? [rawFingers]
        : [];

    const notes: SongNote[] = noteList.map((nStr, nIdx) => {
      const midi = parseNoteName(nStr);
      if (midi < minMidi) minMidi = midi;
      if (midi > maxMidi) maxMidi = midi;
      const hand: 'right' | 'left' =
        expr?.hands?.[nIdx] ??
        (defaultHand === 'both' || noteList.length > 1
          ? midi < 57
            ? 'left'
            : 'right'
          : defaultHand);
      return {
        midi,
        finger: fingerList[nIdx],
        hand
      };
    });

    const step: SongStep = {
      id: `${prefix}-${idx}`,
      beat,
      duration,
      notes,
      lyric,
      velocity: expr?.velocity,
      pedal: expr?.pedal,
      staccato: expr?.staccato,
      tempo: expr?.tempo
    };
    beat = Math.round((beat + duration) * 1e6) / 1e6;
    return step;
  });

  return {
    steps,
    range: clampKeyRange(minMidi - 2, maxMidi + 2)
  };
}

export function makeLesson(
  cfg: Omit<Lesson, 'steps' | 'keyRange'> & {
    items: StepInput[];
    defaultHand?: 'right' | 'left' | 'both';
    overrideRange?: [number, number];
  }
): Lesson {
  const effectiveDefaultHand = cfg.defaultHand ?? (cfg.clef === 'grand' ? 'both' : 'right');
  const { steps, range } = buildSteps(cfg.id, cfg.items, effectiveDefaultHand);
  const { items: _items, defaultHand: _dh, overrideRange, ...rest } = cfg;
  return {
    ...rest,
    steps,
    keyRange: overrideRange ?? range
  };
}

export const ADVANCED_COURSES: Course[] = [
  // =========================================================================
  // NIVEL 7 · LECTURA VELOZ Y GIMNASIA DE DEDOS
  // =========================================================================
  {
    id: 'nivel-7',
    order: 7,
    title: 'Nivel 7 · Lectura Veloz y Gimnasia de Dedos',
    subtitle: 'Clave de Sol + Fa, truco del pulgar y dedos ágiles',
    badgeEmoji: '🐾',
    gradient: 'from-violet-500 via-purple-500 to-indigo-500',
    description:
      'Entrená tus dedos con gimnasia divertida, leé Clave de Sol y Fa sin dudar y dominá el truco del pulgar.',
    lessons: [
      makeLesson({
        id: 'n7-hanon-gatito',
        courseId: 'nivel-7',
        order: 1,
        title: 'Pasitos de Gatito (Hanon Divertido)',
        subtitle: 'Gimnasia ágil de los 5 dedos',
        description:
          'Un calentamiento clásico de pianistas convertido en pasitos de gatito: saltá una tecla entre el pulgar y el índice y caminá parejito.',
        tip: 'Mantené los dedos redonditos como patitas de gato. Cuando subís dejás 1 tecla libre entre dedo 1 y dedo 2.',
        bpm: 88,
        timeSignature: [4, 4],
        clef: 'treble',
        difficulty: 'medio',
        handFocus: 'right',
        category: 'curso',
        emoji: '🐾',
        overrideRange: [57, 79],
        items: [
          // Subida Hanon #1 (Do → Sol)
          ['C4', 0.5, 1, '¡Sube!'],
          ['E4', 0.5, 2],
          ['F4', 0.5, 3],
          ['G4', 0.5, 4],
          ['A4', 0.5, 5],
          ['G4', 0.5, 4],
          ['F4', 0.5, 3],
          ['E4', 0.5, 2],

          ['D4', 0.5, 1, 'Re'],
          ['F4', 0.5, 2],
          ['G4', 0.5, 3],
          ['A4', 0.5, 4],
          ['B4', 0.5, 5],
          ['A4', 0.5, 4],
          ['G4', 0.5, 3],
          ['F4', 0.5, 2],

          ['E4', 0.5, 1, 'Mi'],
          ['G4', 0.5, 2],
          ['A4', 0.5, 3],
          ['B4', 0.5, 4],
          ['C5', 0.5, 5],
          ['B4', 0.5, 4],
          ['A4', 0.5, 3],
          ['G4', 0.5, 2],

          ['F4', 0.5, 1, 'Fa'],
          ['A4', 0.5, 2],
          ['B4', 0.5, 3],
          ['C5', 0.5, 4],
          ['D5', 0.5, 5],
          ['C5', 0.5, 4],
          ['B4', 0.5, 3],
          ['A4', 0.5, 2],

          ['G4', 0.5, 1, 'Sol'],
          ['B4', 0.5, 2],
          ['C5', 0.5, 3],
          ['D5', 0.5, 4],
          ['E5', 0.5, 5],
          ['D5', 0.5, 4],
          ['C5', 0.5, 3],
          ['B4', 0.5, 2],

          // Bajada Hanon #1 (Sol agudo → Do central)
          ['G5', 0.5, 5, '¡Baja!'],
          ['E5', 0.5, 4],
          ['D5', 0.5, 3],
          ['C5', 0.5, 2],
          ['B4', 0.5, 1],
          ['C5', 0.5, 2],
          ['D5', 0.5, 3],
          ['E5', 0.5, 4],

          ['F5', 0.5, 5, 'Fa'],
          ['D5', 0.5, 4],
          ['C5', 0.5, 3],
          ['B4', 0.5, 2],
          ['A4', 0.5, 1],
          ['B4', 0.5, 2],
          ['C5', 0.5, 3],
          ['D5', 0.5, 4],

          ['E5', 0.5, 5, 'Mi'],
          ['C5', 0.5, 4],
          ['B4', 0.5, 3],
          ['A4', 0.5, 2],
          ['G4', 0.5, 1],
          ['A4', 0.5, 2],
          ['B4', 0.5, 3],
          ['C5', 0.5, 4],

          ['D5', 0.5, 5, 'Re'],
          ['B4', 0.5, 4],
          ['A4', 0.5, 3],
          ['G4', 0.5, 2],
          ['F4', 0.5, 1],
          ['G4', 0.5, 2],
          ['A4', 0.5, 3],
          ['B4', 0.5, 4],

          ['C5', 0.5, 5, 'Do'],
          ['A4', 0.5, 4],
          ['G4', 0.5, 3],
          ['F4', 0.5, 2],
          ['E4', 0.5, 1],
          ['F4', 0.5, 2],
          ['G4', 0.5, 3],
          ['A4', 0.5, 4],

          ['G4', 1, 5, '¡Miau!'],
          ['E4', 1, 3],
          ['C4', 2, 1, '¡Ágil!']
        ]
      }),
      makeLesson({
        id: 'n7-lectura-sol-fa',
        courseId: 'nivel-7',
        order: 2,
        title: 'Radar de Partitura: Sol y Fa',
        subtitle: 'Lectura veloz con notas ancla en ambas claves',
        description:
          'Entrená tus ojos para reconocer al instante las notas ancla de Clave de Fa (Do3, Fa3, Sol3) y Clave de Sol (Do4, Mi4, Sol4, Do5).',
        tip: 'Mirá primero si la nota está en el pentagrama de abajo (mano izquierda) o en el de arriba (mano derecha).',
        bpm: 80,
        timeSignature: [4, 4],
        clef: 'grand',
        difficulty: 'medio',
        handFocus: 'both',
        category: 'curso',
        emoji: '🎼',
        overrideRange: [48, 76],
        items: [
          // Compás 1-2: Reconociendo las anclas
          ['C3', 1, 5, 'Do3'],
          ['C4', 1, 1, 'Do4'],
          ['G3', 1, 1, 'Sol3'],
          ['G4', 1, 5, 'Sol4'],

          ['F3', 1, 2, 'Fa3'],
          ['E4', 1, 3, 'Mi4'],
          ['C3', 1, 5, 'Do3'],
          ['C5', 1, 5, 'Do5'],

          // Compás 3-4: Diálogo de claves
          ['C3', 1, 5, 'Do3'],
          ['E4', 1, 2, 'Mi4'],
          ['G4', 1, 3, 'Sol4'],
          ['C5', 1, 5, 'Do5'],

          ['F3', 1, 2, 'Fa3'],
          ['A4', 1, 3, 'La4'],
          ['G3', 1, 1, 'Sol3'],
          ['B4', 1, 4, 'Si4'],

          // Compás 5-6: Anclas juntas y saltos
          [['C3', 'C4'], 1, [5, 1], 'Do+Do'],
          ['E4', 1, 2, 'Mi4'],
          ['G3', 1, 1, 'Sol3'],
          ['G4', 1, 3, 'Sol4'],

          [['F3', 'F4'], 1, [2, 1], 'Fa+Fa'],
          ['A4', 1, 3, 'La4'],
          [['G3', 'G4'], 1, [1, 2], 'Sol+Sol'],
          ['E5', 1, 5, 'Mi5'],

          // Compás 7-8: Radar final
          ['C3', 1, 5, 'Do3'],
          ['G4', 1, 3, 'Sol4'],
          ['F3', 1, 2, 'Fa3'],
          ['C5', 1, 5, 'Do5'],

          ['G3', 1, 1, 'Sol3'],
          ['B4', 1, 4, 'Si4'],
          [['C3', 'C5'], 2, [5, 5], '¡Radar Pro!']
        ]
      }),
      makeLesson({
        id: 'n7-escala-do-paso-pulgar',
        courseId: 'nivel-7',
        order: 3,
        title: 'El Truco del Pulgar (Escala de Do)',
        subtitle: 'Subí y bajá una octava completa sin frenar',
        description:
          'Aprendé el secreto de los pianistas para tocar 8 notas seguidas con 5 dedos: 1-2-3, pasás el pulgar por abajo a Fa, y seguís 1-2-3-4-5.',
        tip: 'Al subir: después de Mi (dedo 3), meté el pulgar (1) suave por abajo hasta Fa. Al bajar: después de Fa (1), cruzá el dedo 3 por arriba hacia Mi.',
        bpm: 84,
        timeSignature: [4, 4],
        clef: 'treble',
        difficulty: 'medio',
        handFocus: 'right',
        category: 'curso',
        emoji: '🌈',
        overrideRange: [58, 76],
        items: [
          // Subida lenta (negras)
          ['C4', 1, 1, '1·Do'],
          ['D4', 1, 2, '2·Re'],
          ['E4', 1, 3, '3·Mi'],
          ['F4', 1, 1, '¡Pasa 1!'],

          ['G4', 1, 2, '2·Sol'],
          ['A4', 1, 3, '3·La'],
          ['B4', 1, 4, '4·Si'],
          ['C5', 1, 5, '5·Do!'],

          // Bajada lenta (negras)
          ['C5', 1, 5, '5·Do'],
          ['B4', 1, 4, '4·Si'],
          ['A4', 1, 3, '3·La'],
          ['G4', 1, 2, '2·Sol'],

          ['F4', 1, 1, '1·Fa'],
          ['E4', 1, 3, '¡Cruza 3!'],
          ['D4', 1, 2, '2·Re'],
          ['C4', 1, 1, '1·Do'],

          // Escala fluida en corcheas
          ['C4', 0.5, 1, 'Fluida'],
          ['D4', 0.5, 2],
          ['E4', 0.5, 3],
          ['F4', 0.5, 1, '¡Pasa 1!'],
          ['G4', 0.5, 2],
          ['A4', 0.5, 3],
          ['B4', 0.5, 4],
          ['C5', 0.5, 5, '¡Cima!'],

          ['B4', 0.5, 4],
          ['A4', 0.5, 3],
          ['G4', 0.5, 2],
          ['F4', 0.5, 1],
          ['E4', 0.5, 3, '¡Cruza 3!'],
          ['D4', 0.5, 2],
          ['C4', 1, 1, '¡Genial!'],

          // Última pasada veloz y cierre
          ['C4', 0.5, 1],
          ['D4', 0.5, 2],
          ['E4', 0.5, 3],
          ['F4', 0.5, 1, '¡Pasa 1!'],
          ['G4', 0.5, 2],
          ['A4', 0.5, 3],
          ['B4', 0.5, 4],
          ['C5', 0.5, 5],

          ['G4', 1, 2, 'Sol'],
          ['E4', 1, 1, 'Mi'],
          ['C4', 2, 1, '¡Octava!']
        ]
      }),
      makeLesson({
        id: 'n7-vals-gatitos',
        courseId: 'nivel-7',
        order: 4,
        title: 'Vals de los Gatitos (3/4)',
        subtitle: 'Un vals elegante en compás de 3 tiempos',
        description:
          'Un vals súper tierno en 3/4: la mano izquierda marca el primer pulso de cada compás mientras la derecha baila por el teclado.',
        tip: 'Contá siempre "UN - dos - tres": el tiempo 1 cae juntito con el bajo de la mano izquierda.',
        bpm: 96,
        timeSignature: [3, 4],
        clef: 'grand',
        difficulty: 'medio',
        handFocus: 'both',
        category: 'cancion',
        emoji: '💃',
        overrideRange: [48, 79],
        items: [
          // Sección A (Compases 1-8)
          [['C3', 'E4'], 1, [5, 2], 'Un'],
          ['G4', 1, 4, 'dos'],
          ['C5', 1, 5, 'tres'],

          [['C3', 'B4'], 1, [5, 4]],
          ['A4', 1, 3],
          ['G4', 1, 2],

          [['F3', 'A4'], 1, [2, 3]],
          ['C5', 1, 5],
          ['A4', 1, 3],

          [['G3', 'G4'], 2, [1, 2]],
          ['F4', 1, 1],

          [['C3', 'E4'], 1, [5, 1]],
          ['G4', 1, 3],
          ['E5', 1, 5],

          [['E3', 'D5'], 1, [3, 4]],
          ['C5', 1, 3],
          ['B4', 1, 2],

          [['F3', 'A4'], 1, [2, 2]],
          ['B4', 1, 3],
          ['D5', 1, 5],

          [['G3', 'B4'], 2, [1, 3]],
          ['G4', 1, 1],

          // Sección B: El giro del vals (Compases 9-16)
          [['C3', 'E5'], 1, [5, 4], '¡Giro!'],
          ['G5', 1, 5],
          ['E5', 1, 4],

          [['G3', 'D5'], 1, [1, 3]],
          ['F5', 1, 5],
          ['D5', 1, 3],

          [['F3', 'C5'], 1, [2, 2]],
          ['E5', 1, 4],
          ['C5', 1, 2],

          [['C3', 'B4'], 1, [5, 3]],
          ['A4', 1, 2],
          ['G4', 1, 1],

          [['F3', 'A4'], 1, [2, 2]],
          ['C5', 1, 4],
          ['D5', 1, 5],

          [['E3', 'C5'], 1, [3, 4]],
          ['G4', 1, 2],
          ['E4', 1, 1],

          [['G3', 'F4'], 1, [1, 2]],
          ['G4', 1, 3],
          ['B4', 1, 5],

          [['C3', 'C5'], 3, [5, 5], '¡Bravo!']
        ]
      })
    ]
  },

  // =========================================================================
  // NIVEL 8 · LABORATORIO DE ACORDES POP Y ANIME
  // =========================================================================
  {
    id: 'nivel-8',
    order: 8,
    title: 'Nivel 8 · Laboratorio de Acordes Pop y Anime',
    subtitle: 'Acordes mayores, menores, inversiones y progresión mágica',
    badgeEmoji: '✨',
    gradient: 'from-fuchsia-500 via-pink-500 to-purple-500',
    description:
      'Descubrí cómo suenan los acordes alegres y misteriosos, cambialos sin saltar y tocá la fórmula mágica del pop y el anime.',
    lessons: [
      makeLesson({
        id: 'n8-acordes-alegres-tristes',
        courseId: 'nivel-8',
        order: 1,
        title: 'Acordes Alegres y Misteriosos (C · Am · F · G)',
        subtitle: 'Tu primer laboratorio de tríadas mayores y menores',
        description:
          'Armá los 4 acordes estrella del piano con los dedos 1, 3 y 5. Escuchá cómo C, F y G suenan alegres, mientras Am suena dulce y misterioso.',
        tip: 'Usá siempre la regla "tocá una, salteá una, tocá una, salteá una, tocá una" con los dedos 1 - 3 - 5.',
        bpm: 78,
        timeSignature: [4, 4],
        clef: 'treble',
        difficulty: 'medio',
        handFocus: 'right',
        category: 'curso',
        emoji: '🎭',
        overrideRange: [57, 79],
        items: [
          // Do Mayor (C)
          ['C4', 0.5, 1, 'Do'],
          ['E4', 0.5, 3, 'Mi'],
          ['G4', 1, 5, 'Sol'],
          [['C4', 'E4', 'G4'], 2, [1, 3, 5], 'C · Mayor'],

          [['C4', 'E4', 'G4'], 2, [1, 3, 5], 'Alegre'],
          [['C4', 'E4', 'G4'], 2, [1, 3, 5], 'C'],

          // La Menor (Am)
          ['A3', 0.5, 1, 'La'],
          ['C4', 0.5, 3, 'Do'],
          ['E4', 1, 5, 'Mi'],
          [['A3', 'C4', 'E4'], 2, [1, 3, 5], 'Am · Menor'],

          [['A3', 'C4', 'E4'], 2, [1, 3, 5], 'Misterioso'],
          [['A3', 'C4', 'E4'], 2, [1, 3, 5], 'Am'],

          // Fa Mayor (F) y Sol Mayor (G)
          ['F4', 0.5, 1, 'Fa'],
          ['A4', 0.5, 3, 'La'],
          ['C5', 1, 5, 'Do'],
          [['F4', 'A4', 'C5'], 2, [1, 3, 5], 'F · Mayor'],

          ['G4', 0.5, 1, 'Sol'],
          ['B4', 0.5, 3, 'Si'],
          ['D5', 1, 5, 'Re'],
          [['G4', 'B4', 'D5'], 2, [1, 3, 5], 'G · Mayor'],

          // Ronda completa C · Am · F · G
          [['C4', 'E4', 'G4'], 2, [1, 3, 5], 'C'],
          [['A4', 'C5', 'E5'], 2, [1, 3, 5], 'Am'],

          [['F4', 'A4', 'C5'], 2, [1, 3, 5], 'F'],
          [['G4', 'B4', 'D5'], 2, [1, 3, 5], 'G'],

          [['C4', 'E4', 'G4'], 4, [1, 3, 5], '¡Do Mayor!']
        ]
      }),
      makeLesson({
        id: 'n8-inversiones-magicas',
        courseId: 'nivel-8',
        order: 2,
        title: 'El Truco de las Inversiones (Sin Saltar)',
        subtitle: 'Cambiá de acorde moviendo apenas uno o dos dedos',
        description:
          'Si reordenás las mismas 3 notas de un acorde, tu mano casi no tiene que saltar. ¡Así tocan los pianistas profesionales!',
        tip: 'Fijate qué nota se queda quieta en cada cambio: entre C y G se queda Sol; entre Am y F se quedan Do y La.',
        bpm: 80,
        timeSignature: [4, 4],
        clef: 'treble',
        difficulty: 'medio',
        handFocus: 'right',
        category: 'curso',
        emoji: '🪄',
        overrideRange: [57, 76],
        items: [
          // Explorando cada inversión despacito
          [['C4', 'E4', 'G4'], 2, [1, 3, 5], 'C'],
          [['C4', 'E4', 'G4'], 2, [1, 3, 5], 'Queda Sol'],

          [['B3', 'D4', 'G4'], 2, [1, 2, 5], 'G/B'],
          [['B3', 'D4', 'G4'], 2, [1, 2, 5], '¡Sin saltar!'],

          [['C4', 'E4', 'A4'], 2, [1, 2, 5], 'Am/C'],
          [['C4', 'E4', 'A4'], 2, [1, 2, 5], 'Mueve 1'],

          [['C4', 'F4', 'A4'], 2, [1, 3, 5], 'F/C'],
          [['C4', 'F4', 'A4'], 2, [1, 3, 5], '¡Mágico!'],

          // Ritmo pop suave con inversiones
          [['C4', 'E4', 'G4'], 1, [1, 3, 5], 'C'],
          [['C4', 'E4', 'G4'], 1, [1, 3, 5]],
          [['B3', 'D4', 'G4'], 1, [1, 2, 5], 'G/B'],
          [['B3', 'D4', 'G4'], 1, [1, 2, 5]],

          [['C4', 'E4', 'A4'], 1, [1, 2, 5], 'Am/C'],
          [['C4', 'E4', 'A4'], 1, [1, 2, 5]],
          [['C4', 'F4', 'A4'], 1, [1, 3, 5], 'F/C'],
          [['C4', 'F4', 'A4'], 1, [1, 3, 5]],

          // Cambio ágil por pulso y cierre
          [['C4', 'E4', 'G4'], 1, [1, 3, 5], 'C'],
          [['B3', 'D4', 'G4'], 1, [1, 2, 5], 'G/B'],
          [['C4', 'E4', 'A4'], 1, [1, 2, 5], 'Am/C'],
          [['C4', 'F4', 'A4'], 1, [1, 3, 5], 'F/C'],

          [['B3', 'D4', 'G4'], 2, [1, 2, 5], 'G/B'],
          [['C4', 'E4', 'G4'], 2, [1, 3, 5], '¡Pro!']
        ]
      }),
      makeLesson({
        id: 'n8-progresion-pop-4-acordes',
        courseId: 'nivel-8',
        order: 3,
        title: 'La Progresión Pop de 4 Acordes (2 Manos)',
        subtitle: 'C · G · Am · F con bajo y melodía brillante',
        description:
          'La fórmula secreta detrás de cientos de hits pop, películas y canciones favoritas: bajo firme en la izquierda y acordes + estribillo en la derecha.',
        tip: 'Primero ubicá los 4 bajos de la mano izquierda: Do3, Sol3, La2 y Fa3. ¡Con eso ya tenés toda la base!',
        bpm: 92,
        timeSignature: [4, 4],
        clef: 'grand',
        difficulty: 'medio',
        handFocus: 'both',
        category: 'cancion',
        isFeatured: true,
        emoji: '🌟',
        overrideRange: [45, 79],
        items: [
          // Vuelta 1: Base pop de acordes
          [['C3', 'E4', 'G4'], 1, [4, 2, 4], 'C'],
          ['C5', 1, 5],
          [['C3', 'E4', 'G4'], 1, [4, 2, 4]],
          ['G4', 1, 3],

          [['G3', 'D4', 'G4'], 1, [1, 1, 3], 'G'],
          ['B4', 1, 5],
          [['G3', 'D4', 'G4'], 1, [1, 1, 3]],
          ['D5', 1, 5],

          [['A2', 'C4', 'E4'], 1, [5, 1, 3], 'Am'],
          ['A4', 1, 5],
          [['A2', 'C4', 'E4'], 1, [5, 1, 3]],
          ['E4', 1, 2],

          [['F3', 'C4', 'F4'], 1, [2, 1, 3], 'F'],
          ['A4', 1, 5],
          [['F3', 'C4', 'F4'], 1, [2, 1, 3]],
          ['G4', 1, 4],

          // Vuelta 2: Estribillo pegadizo
          [['C3', 'E5'], 1, [4, 4], '¡Coro!'],
          ['E5', 0.5, 4],
          ['D5', 0.5, 3],
          [['C3', 'C5'], 1, [4, 2]],
          ['G4', 1, 1],

          [['G3', 'D5'], 1, [1, 4]],
          ['D5', 0.5, 4],
          ['C5', 0.5, 3],
          [['G3', 'B4'], 1, [1, 2]],
          ['G4', 1, 1],

          [['A2', 'C5'], 1, [5, 3]],
          ['C5', 0.5, 3],
          ['B4', 0.5, 2],
          [['A2', 'A4'], 1, [5, 1]],
          ['E4', 1, 1],

          [['F3', 'A4'], 1, [2, 2]],
          ['C5', 1, 4],
          [['F3', 'D5'], 1, [2, 5]],
          ['C5', 1, 4],

          // Vuelta 3: Final brillante
          [['C3', 'G5'], 1, [4, 5], '¡Brilla!'],
          ['E5', 1, 3],
          [['C3', 'C5'], 1, [4, 1]],
          ['E5', 1, 3],

          [['G3', 'D5'], 1, [1, 3]],
          ['G5', 1, 5],
          [['G3', 'D5'], 1, [1, 3]],
          ['B4', 1, 2],

          [['A2', 'C5'], 1, [5, 2]],
          ['E5', 1, 4],
          [['F3', 'F5'], 1, [2, 5]],
          ['E5', 1, 4],

          [['G3', 'D5'], 2, [1, 3]],
          [['C3', 'C5', 'E5'], 2, [4, 1, 3], '¡Hit Pop!']
        ]
      }),
      makeLesson({
        id: 'n8-arpegios-estelares',
        courseId: 'nivel-8',
        order: 4,
        title: 'Arpegios Estelares (Cascada Anime)',
        subtitle: 'Acordes rotos que fluyen como estrellas fugaces',
        description:
          'En lugar de tocar todas las notas juntas, desplegalas una detrás de otra como un arpa mágica de anime pasando de izquierda a derecha.',
        tip: 'Imaginá que las dos manos son una sola ola: cuando termina la izquierda, la derecha sigue sin dejar silencio.',
        bpm: 96,
        timeSignature: [4, 4],
        clef: 'grand',
        difficulty: 'medio',
        handFocus: 'both',
        category: 'curso',
        emoji: '🌠',
        overrideRange: [45, 79],
        items: [
          // Vuelta 1: Cascada suave C · Am · F · G
          ['C3', 0.5, 5, 'C'],
          ['G3', 0.5, 1],
          ['C4', 0.5, 1],
          ['E4', 0.5, 2],
          ['G4', 0.5, 3],
          ['C5', 0.5, 5],
          ['G4', 0.5, 3],
          ['E4', 0.5, 2],

          ['A2', 0.5, 5, 'Am'],
          ['E3', 0.5, 1],
          ['A3', 0.5, 1],
          ['C4', 0.5, 2],
          ['E4', 0.5, 3],
          ['A4', 0.5, 5],
          ['E4', 0.5, 3],
          ['C4', 0.5, 2],

          ['F3', 0.5, 2, 'F'],
          ['C4', 0.5, 1],
          ['F4', 0.5, 2],
          ['A4', 0.5, 3],
          ['C5', 0.5, 5],
          ['A4', 0.5, 3],
          ['F4', 0.5, 2],
          ['C4', 0.5, 1],

          ['G3', 0.5, 1, 'G'],
          ['D4', 0.5, 1],
          ['G4', 0.5, 2],
          ['B4', 0.5, 3],
          ['D5', 0.5, 5],
          ['B4', 0.5, 3],
          ['G4', 0.5, 2],
          ['D4', 0.5, 1],

          // Vuelta 2: Cascada alta con destello en el tiempo 1
          [['C3', 'C5'], 0.5, [5, 5], '¡Cascada!'],
          ['G3', 0.5, 1],
          ['E4', 0.5, 1],
          ['G4', 0.5, 2],
          ['C5', 0.5, 3],
          ['E5', 0.5, 4],
          ['G5', 0.5, 5],
          ['E5', 0.5, 4],

          [['A2', 'A4'], 0.5, [5, 4]],
          ['E3', 0.5, 1],
          ['C4', 0.5, 1],
          ['E4', 0.5, 2],
          ['A4', 0.5, 3],
          ['C5', 0.5, 4],
          ['E5', 0.5, 5],
          ['C5', 0.5, 4],

          [['F3', 'A4'], 0.5, [2, 3]],
          ['C4', 0.5, 1],
          ['F4', 0.5, 2],
          ['A4', 0.5, 3],
          ['C5', 0.5, 4],
          ['F5', 0.5, 5],
          ['C5', 0.5, 4],
          ['A4', 0.5, 3],

          [['G3', 'B4'], 0.5, [1, 3]],
          ['D4', 0.5, 1],
          ['G4', 0.5, 2],
          ['B4', 0.5, 3],
          ['D5', 0.5, 4],
          ['G5', 0.5, 5],
          ['D5', 0.5, 4],
          ['B4', 0.5, 3],

          // Cierre estelar
          ['C3', 0.5, 5],
          ['G3', 0.5, 1],
          ['E4', 0.5, 2],
          ['G4', 0.5, 3],
          [['C3', 'C5', 'E5'], 2, [5, 3, 5], '¡Estelar!']
        ]
      })
    ]
  },

  // =========================================================================
  // NIVEL 9 · RITMO, TONALIDADES Y MANOS INDEPENDIENTES
  // =========================================================================
  {
    id: 'nivel-9',
    order: 9,
    title: 'Nivel 9 · Ritmo, Tonalidades y Manos Independientes',
    subtitle: 'Sol Mayor (Fa#), síncopa de videojuegos y coordinación',
    badgeEmoji: '🎮',
    gradient: 'from-sky-500 via-indigo-500 to-violet-500',
    description:
      'Coordiná tus dos manos como un espejo mágico, conquistá Sol Mayor con Fa# y jugá con ritmos de videojuegos y el Canon de Pachelbel.',
    lessons: [
      makeLesson({
        id: 'n9-gimnasia-dos-manos',
        courseId: 'nivel-9',
        order: 1,
        title: 'Espejo Mágico (Independencia de Manos)',
        subtitle: 'Movimiento paralelo, espejo contrario e independencia',
        description:
          'Entrená tu cerebro pianista: primero las dos manos suben juntas, después se abren en espejo usando los mismos dedos (1-2-3-4-5), y al final cada mano hace su propio ritmo.',
        tip: 'En el espejo mágico, los pulgares (1) arrancan en Sol3 y Do4 y las manos se abren hacia afuera al mismo tiempo.',
        bpm: 86,
        timeSignature: [4, 4],
        clef: 'grand',
        difficulty: 'medio',
        handFocus: 'both',
        category: 'curso',
        emoji: '🪞',
        overrideRange: [48, 74],
        items: [
          // Movimiento paralelo
          [['C3', 'C4'], 1, [5, 1], 'Juntas ↑'],
          [['D3', 'D4'], 1, [4, 2]],
          [['E3', 'E4'], 1, [3, 3]],
          [['F3', 'F4'], 1, [2, 4]],

          [['G3', 'G4'], 1, [1, 5], '¡Cima!'],
          [['F3', 'F4'], 1, [2, 4]],
          [['E3', 'E4'], 1, [3, 3]],
          [['D3', 'D4'], 1, [4, 2]],

          // Espejo contrario (mismos números de dedo 1-2-3-4-5!)
          [['G3', 'C4'], 1, [1, 1], 'Espejo 1'],
          [['F3', 'D4'], 1, [2, 2], '2'],
          [['E3', 'E4'], 1, [3, 3], '3'],
          [['D3', 'F4'], 1, [4, 4], '4'],

          [['C3', 'G4'], 1, [5, 5], '¡5!'],
          [['D3', 'F4'], 1, [4, 4]],
          [['E3', 'E4'], 1, [3, 3]],
          [['F3', 'D4'], 1, [2, 2]],

          // Independencia de ritmo
          [['C3', 'C4'], 1, [5, 1], 'Indep.'],
          ['D4', 0.5, 2],
          ['E4', 0.5, 3],
          [['G3', 'F4'], 1, [1, 4]],
          ['E4', 0.5, 3],
          ['D4', 0.5, 2],

          [['F3', 'C4'], 1, [2, 1]],
          ['E4', 1, 3],
          [['G3', 'G4'], 1, [1, 5]],
          ['D4', 1, 2],

          // Espejo ágil y final
          [['G3', 'C4'], 0.5, [1, 1], '¡Ágil!'],
          [['F3', 'D4'], 0.5, [2, 2]],
          [['E3', 'E4'], 0.5, [3, 3]],
          [['D3', 'F4'], 0.5, [4, 4]],
          [['C3', 'G4'], 0.5, [5, 5]],
          [['D3', 'F4'], 0.5, [4, 4]],
          [['E3', 'E4'], 0.5, [3, 3]],
          [['F3', 'D4'], 0.5, [2, 2]],

          [['G3', 'E4'], 1, [1, 3]],
          [['G3', 'G4'], 1, [1, 5]],
          [['C3', 'C5'], 2, [5, 5], '¡Espejo Pro!']
        ]
      }),
      makeLesson({
        id: 'n9-escala-sol-mayor',
        courseId: 'nivel-9',
        order: 2,
        title: 'Escala de Sol Mayor (¡Hola Fa#!)',
        subtitle: 'Tu primera escala con tecla negra y paso del pulgar',
        description:
          'Sol Mayor tiene un solo sostenido: ¡Fa#! Usa exactamente el mismo truco del pulgar 1-2-3-1-2-3-4-5, con tu dedo 4 subiendo a la tecla negra Fa#.',
        tip: 'Prepará el dedo 4 en Fa#5 (la primera tecla negra del grupo de 3) para que la escala suene súper brillante.',
        bpm: 86,
        timeSignature: [4, 4],
        clef: 'treble',
        difficulty: 'medio',
        handFocus: 'right',
        category: 'curso',
        emoji: '♯',
        overrideRange: [65, 81],
        items: [
          // Subida lenta
          ['G4', 1, 1, '1·Sol'],
          ['A4', 1, 2, '2·La'],
          ['B4', 1, 3, '3·Si'],
          ['C5', 1, 1, '¡Pasa 1!'],

          ['D5', 1, 2, '2·Re'],
          ['E5', 1, 3, '3·Mi'],
          ['F#5', 1, 4, '¡4·Fa#!'],
          ['G5', 1, 5, '5·Sol!'],

          // Bajada lenta
          ['G5', 1, 5, '5·Sol'],
          ['F#5', 1, 4, '4·Fa#'],
          ['E5', 1, 3, '3·Mi'],
          ['D5', 1, 2, '2·Re'],

          ['C5', 1, 1, '1·Do'],
          ['B4', 1, 3, '¡Cruza 3!'],
          ['A4', 1, 2, '2·La'],
          ['G4', 1, 1, '1·Sol'],

          // Escala fluida en corcheas
          ['G4', 0.5, 1, 'Fluida'],
          ['A4', 0.5, 2],
          ['B4', 0.5, 3],
          ['C5', 0.5, 1, '¡Pasa 1!'],
          ['D5', 0.5, 2],
          ['E5', 0.5, 3],
          ['F#5', 0.5, 4, 'Fa#'],
          ['G5', 0.5, 5],

          ['F#5', 0.5, 4],
          ['E5', 0.5, 3],
          ['D5', 0.5, 2],
          ['C5', 0.5, 1],
          ['B4', 0.5, 3, '¡Cruza 3!'],
          ['A4', 0.5, 2],
          ['G4', 1, 1, 'Sol'],

          // Arpegio y acorde final de Sol Mayor
          ['G4', 1, 1, 'Sol'],
          ['B4', 1, 2, 'Si'],
          ['D5', 1, 3, 'Re'],
          ['G5', 1, 5, 'Sol!'],

          ['F#5', 1, 4, 'Fa#'],
          ['D5', 1, 2, 'Re'],
          [['G4', 'B4', 'D5'], 2, [1, 3, 5], '¡Sol Mayor!']
        ]
      }),
      makeLesson({
        id: 'n9-ritmo-videojuego',
        courseId: 'nivel-9',
        order: 3,
        title: 'Ritmo Cozy de Videojuego (Síncopa)',
        subtitle: 'Melodía alegre con puntillo y síncopa estilo Heartopia',
        description:
          'Una musiquita cálida de pueblo de videojuego llena de saltitos con negra con puntillo (1.5 pulsos) y síncopas divertidas.',
        tip: 'Sentí el rebote: la negra con puntillo se queda un poquito más larga y la corchea que sigue te empuja al próximo tiempo.',
        bpm: 104,
        timeSignature: [4, 4],
        clef: 'grand',
        difficulty: 'desafio',
        handFocus: 'both',
        category: 'cancion',
        emoji: '🎮',
        overrideRange: [45, 79],
        items: [
          // Tema A: Paseo cozy
          [['C3', 'E4'], 1.5, [5, 2], 'Cozy'],
          ['G4', 0.5, 3],
          [['G3', 'C5'], 1, [1, 5]],
          ['G4', 1, 3],

          [['A2', 'A4'], 0.5, [5, 4], '¡Síncopa!'],
          ['C5', 1, 5],
          ['A4', 0.5, 4],
          [['E3', 'G4'], 1, [1, 3]],
          ['E4', 1, 2],

          [['F3', 'F4'], 1.5, [2, 1]],
          ['A4', 0.5, 3],
          [['C3', 'C5'], 1, [5, 5]],
          ['A4', 1, 3],

          [['G3', 'B4'], 1, [1, 4]],
          ['A4', 0.5, 3],
          ['G4', 0.5, 2],
          [['G3', 'D5'], 1.5, [1, 5]],
          ['C5', 0.5, 4],

          // Tema B: Aventura en la plaza
          [['C3', 'E5'], 1.5, [5, 4], '¡Salto!'],
          ['D5', 0.5, 3],
          [['G3', 'C5'], 0.5, [1, 2]],
          ['E5', 1, 4],
          ['G5', 0.5, 5],

          [['A2', 'E5'], 1, [5, 4]],
          ['C5', 0.5, 2],
          ['D5', 0.5, 3],
          [['E3', 'E5'], 1, [1, 4]],
          ['C5', 1, 2],

          [['F3', 'A4'], 0.5, [2, 1]],
          ['C5', 1, 3],
          ['F5', 0.5, 5],
          [['C3', 'E5'], 1, [5, 4]],
          ['C5', 1, 2],

          [['G3', 'D5'], 1.5, [1, 4]],
          ['B4', 0.5, 2],
          [['G3', 'G4'], 2, [1, 1]],

          // Puente saltarín y victoria
          [['C3', 'G4'], 0.5, [5, 2], '¡Ritmo!'],
          ['C5', 0.5, 4],
          ['E5', 1, 5],
          [['G3', 'D5'], 0.5, [1, 3]],
          ['C5', 1, 2],
          ['G4', 0.5, 1],

          [['F3', 'A4'], 0.5, [2, 2]],
          ['C5', 0.5, 3],
          ['F5', 1, 5],
          [['C3', 'E5'], 0.5, [5, 4]],
          ['D5', 1, 3],
          ['C5', 0.5, 2],

          [['G3', 'B4'], 1, [1, 2]],
          ['D5', 0.5, 4],
          ['G5', 0.5, 5],
          [['G3', 'F5'], 1, [1, 4]],
          ['D5', 1, 3],

          [['C3', 'E5'], 0.5, [5, 3]],
          ['G5', 0.5, 5],
          ['E5', 1, 3],
          [['C3', 'C5', 'E5'], 2, [5, 1, 3], '¡Level Up!']
        ]
      }),
      makeLesson({
        id: 'n9-canon-pachelbel',
        courseId: 'nivel-9',
        order: 4,
        title: 'Canon Soñador en Do (2 Manos)',
        subtitle: 'El famoso ciclo barroco C–G–Am–Em–F–C–F–G',
        description:
          'Tocá la versión a dos manos inspirada en el Canon de Pachelbel: la izquierda repite los 8 bajos mágicos mientras la derecha teje variaciones cada vez más fluidas.',
        tip: 'Memorizá el caminito de la izquierda: Do - Sol - La - Mi - Fa - Do - Fa - Sol. ¡Se repite en las 3 partes!',
        bpm: 84,
        timeSignature: [4, 4],
        clef: 'grand',
        difficulty: 'desafio',
        handFocus: 'both',
        category: 'cancion',
        emoji: '🎻',
        overrideRange: [43, 79],
        items: [
          // Parte 1: Tema clásico en blancas
          [['C3', 'E5'], 2, [3, 5], 'C'],
          [['G2', 'D5'], 2, [5, 4], 'G'],

          [['A2', 'C5'], 2, [4, 3], 'Am'],
          [['E3', 'B4'], 2, [2, 2], 'Em'],

          [['F3', 'A4'], 2, [1, 1], 'F'],
          [['C3', 'G4'], 2, [3, 1], 'C'],

          [['F3', 'A4'], 2, [1, 2], 'F'],
          [['G2', 'B4'], 2, [5, 3], 'G'],

          // Parte 2: Variación en negras
          [['C3', 'C5'], 1, [3, 5]],
          ['G4', 1, 2],
          [['G2', 'B4'], 1, [5, 4]],
          ['G4', 1, 2],

          [['A2', 'A4'], 1, [4, 3]],
          ['E4', 1, 1],
          [['E3', 'G4'], 1, [2, 2]],
          ['B4', 1, 4],

          [['F3', 'A4'], 1, [1, 3]],
          ['F4', 1, 1],
          [['C3', 'E4'], 1, [3, 1]],
          ['G4', 1, 2],

          [['F3', 'A4'], 1, [1, 3]],
          ['C5', 1, 4],
          [['G2', 'D5'], 1, [5, 5]],
          ['B4', 1, 3],

          // Parte 3: Cascada soñadora en corcheas
          [['C3', 'E5'], 0.5, [3, 4], '¡Fluye!'],
          ['C5', 0.5, 2],
          ['D5', 0.5, 3],
          ['E5', 0.5, 4],
          [['G2', 'D5'], 0.5, [5, 3]],
          ['B4', 0.5, 1],
          ['C5', 0.5, 2],
          ['D5', 0.5, 3],

          [['A2', 'C5'], 0.5, [4, 3]],
          ['A4', 0.5, 1],
          ['B4', 0.5, 2],
          ['C5', 0.5, 3],
          [['E3', 'B4'], 0.5, [2, 2]],
          ['G4', 0.5, 1],
          ['A4', 0.5, 2],
          ['B4', 0.5, 3],

          [['F3', 'A4'], 0.5, [1, 2]],
          ['C5', 0.5, 3],
          ['F5', 0.5, 5],
          ['E5', 0.5, 4],
          [['C3', 'E5'], 0.5, [3, 4]],
          ['G5', 0.5, 5],
          ['E5', 0.5, 4],
          ['C5', 0.5, 2],

          [['F3', 'A4'], 0.5, [1, 1]],
          ['C5', 0.5, 2],
          ['F5', 0.5, 4],
          ['D5', 0.5, 3],
          [['G2', 'B4'], 0.5, [5, 2]],
          ['D5', 0.5, 3],
          ['G5', 0.5, 5],
          ['D5', 0.5, 3],

          // Resolución serena
          [['C3', 'C5', 'E5'], 4, [3, 2, 4], '¡Sublime!']
        ]
      })
    ]
  },

  // =========================================================================
  // NIVEL 10 · GRAN CONCIERTO Y COMPOSITORA ESTRELLA
  // =========================================================================
  {
    id: 'nivel-10',
    order: 10,
    title: 'Nivel 10 · Gran Concierto y Compositora Estrella',
    subtitle: 'Arpegios de concierto, opening anime y tu graduación',
    badgeEmoji: '👑',
    gradient: 'from-amber-400 via-pink-500 to-purple-600',
    description:
      'El gran escenario de Oli Academia: arpegios de concierto, tu opening anime a dos manos, un nocturno lunar y la obra de graduación.',
    lessons: [
      makeLesson({
        id: 'n10-arpegio-concierto',
        courseId: 'nivel-10',
        order: 1,
        title: 'Cascada de Concierto (Arpegios 2 Manos)',
        subtitle: 'Olas amplias de izquierda a derecha en Am · F · C · G',
        description:
          'Recorré casi todo el piano con arpegios elegantes de concierto que empiezan en la mano izquierda y suben hasta las notas más brillantes.',
        tip: 'Relajá la muñeca y dibujá un arco suave con los brazos: si tocás conectado suena como un piano de cola.',
        bpm: 96,
        timeSignature: [4, 4],
        clef: 'grand',
        difficulty: 'desafio',
        handFocus: 'both',
        category: 'curso',
        emoji: '🌊',
        overrideRange: [45, 81],
        items: [
          // Ola 1: Am · F · C · G
          ['A2', 0.5, 5, 'Am'],
          ['E3', 0.5, 1],
          ['A3', 0.5, 1],
          ['C4', 0.5, 2],
          ['E4', 0.5, 3],
          ['A4', 0.5, 4],
          ['C5', 0.5, 5],
          ['A4', 0.5, 4],

          ['F3', 0.5, 2, 'F'],
          ['C4', 0.5, 1],
          ['F4', 0.5, 2],
          ['A4', 0.5, 3],
          ['C5', 0.5, 4],
          ['F5', 0.5, 5],
          ['C5', 0.5, 4],
          ['A4', 0.5, 3],

          ['C3', 0.5, 5, 'C'],
          ['G3', 0.5, 1],
          ['C4', 0.5, 1],
          ['E4', 0.5, 2],
          ['G4', 0.5, 3],
          ['C5', 0.5, 4],
          ['E5', 0.5, 5],
          ['C5', 0.5, 4],

          ['G3', 0.5, 1, 'G'],
          ['B3', 0.5, 1],
          ['D4', 0.5, 2],
          ['G4', 0.5, 3],
          ['B4', 0.5, 4],
          ['D5', 0.5, 5],
          ['B4', 0.5, 4],
          ['G4', 0.5, 3],

          // Ola 2: Concierto luminoso hasta La5
          ['A2', 0.5, 5, '¡Ola alta!'],
          ['E3', 0.5, 1],
          ['C4', 0.5, 1],
          ['E4', 0.5, 2],
          ['A4', 0.5, 3],
          ['C5', 0.5, 4],
          ['E5', 0.5, 5],
          ['A5', 0.5, 5],

          ['F3', 0.5, 2],
          ['C4', 0.5, 1],
          ['F4', 0.5, 2],
          ['A4', 0.5, 3],
          ['C5', 0.5, 4],
          ['F5', 0.5, 5],
          ['A5', 0.5, 5],
          ['F5', 0.5, 4],

          ['C3', 0.5, 5],
          ['G3', 0.5, 1],
          ['E4', 0.5, 1],
          ['G4', 0.5, 2],
          ['C5', 0.5, 3],
          ['E5', 0.5, 4],
          ['G5', 0.5, 5],
          ['E5', 0.5, 4],

          ['G3', 0.5, 1],
          ['D4', 0.5, 1],
          ['G4', 0.5, 2],
          ['B4', 0.5, 3],
          ['D5', 0.5, 4],
          ['G5', 0.5, 5],
          ['D5', 0.5, 4],
          ['B4', 0.5, 3],

          // Final de concierto
          ['A2', 0.5, 5, '¡Concierto!'],
          ['E3', 0.5, 1],
          ['C4', 0.5, 1],
          ['E4', 0.5, 2],
          [['A2', 'A4', 'C5', 'E5'], 2, [5, 1, 3, 5]]
        ]
      }),
      makeLesson({
        id: 'n10-opening-anime',
        courseId: 'nivel-10',
        order: 2,
        title: 'Opening Anime de Estrellas (2 Manos)',
        subtitle: 'Épico, luminoso y lleno de energía',
        description:
          'Una pieza inspirada en los openings de anime más emocionantes, usando la famosa progresión F–G–Em–Am con acordes brillantes y un estribillo que despega.',
        tip: 'Tocá la intro bien marcada y dejá que el estribillo vuele alto en los agudos con alegría.',
        bpm: 108,
        timeSignature: [4, 4],
        clef: 'grand',
        difficulty: 'desafio',
        handFocus: 'both',
        category: 'cancion',
        isFeatured: true,
        emoji: '⭐',
        overrideRange: [45, 81],
        items: [
          // Intro heroica (F - G - Em - Am)
          [['F3', 'A4', 'C5'], 1, [2, 2, 4], '¡Intro!'],
          ['F5', 0.5, 5],
          ['E5', 0.5, 4],
          [['F3', 'C5'], 1, [2, 2]],
          ['A4', 1, 1],

          [['G3', 'B4', 'D5'], 1, [1, 2, 4]],
          ['G5', 0.5, 5],
          ['F5', 0.5, 4],
          [['G3', 'D5'], 1, [1, 3]],
          ['B4', 1, 1],

          [['E3', 'G4', 'B4'], 1, [3, 1, 3]],
          ['E5', 0.5, 5],
          ['D5', 0.5, 4],
          [['E3', 'B4'], 1, [3, 2]],
          ['G4', 1, 1],

          [['A2', 'A4', 'C5'], 1, [5, 2, 3]],
          ['E5', 1, 5],
          [['E3', 'D5'], 1, [2, 4]],
          ['C5', 1, 3],

          // Estribillo de estrellas
          [['F3', 'C5'], 0.5, [2, 2], '¡Estribillo!'],
          ['F5', 1, 4],
          ['E5', 0.5, 3],
          [['F3', 'F5'], 1, [2, 4]],
          ['G5', 1, 5],

          [['G3', 'G5'], 1.5, [1, 4]],
          ['A5', 0.5, 5],
          [['G3', 'G5'], 1, [1, 4]],
          ['D5', 1, 2],

          [['E3', 'E5'], 1, [3, 3]],
          ['G5', 0.5, 5],
          ['F5', 0.5, 4],
          [['E3', 'E5'], 1, [3, 3]],
          ['D5', 1, 2],

          [['A2', 'C5'], 1.5, [5, 2]],
          ['D5', 0.5, 3],
          [['E3', 'E5'], 1, [2, 4]],
          ['C5', 1, 2],

          // Clímax y final épico
          [['F3', 'A4', 'F5'], 1, [2, 1, 5], '¡Vuela!'],
          ['E5', 0.5, 4],
          ['D5', 0.5, 3],
          [['F3', 'C5'], 1, [2, 2]],
          ['F5', 1, 5],

          [['G3', 'B4', 'G5'], 1, [1, 1, 4]],
          ['A5', 1, 5],
          [['G3', 'G5'], 1, [1, 4]],
          ['D5', 1, 2],

          [['C3', 'E5'], 1, [5, 3]],
          ['F5', 0.5, 4],
          ['G5', 0.5, 5],
          [['G3', 'E5'], 1, [1, 3]],
          ['D5', 1, 2],

          [['C3', 'C5'], 1, [5, 1]],
          ['E5', 0.5, 3],
          ['G5', 0.5, 5],
          [['C3', 'C5', 'E5', 'G5'], 2, [5, 1, 3, 5], '¡Opening!']
        ]
      }),
      makeLesson({
        id: 'n10-claro-de-luna-sueno',
        courseId: 'nivel-10',
        order: 3,
        title: 'Nocturno de Lulú (Sueño Lunar)',
        subtitle: 'Arpegios suaves y melodía cantabile bajo las estrellas',
        description:
          'Una pieza nocturna mágica en La menor con arpegios delicados y el color misterioso del Sol#, ideal para practicar expresión y dulzura.',
        tip: 'Tocá despacito y dejá cantar la nota más aguda de cada compás como si brillara la luna.',
        bpm: 76,
        timeSignature: [4, 4],
        clef: 'grand',
        difficulty: 'desafio',
        handFocus: 'both',
        category: 'cancion',
        emoji: '🌙',
        overrideRange: [45, 79],
        items: [
          // Sección 1: Arpegios bajo la luna
          [['A2', 'E5'], 1, [5, 5], 'Luna'],
          ['E3', 0.5, 2],
          ['C4', 0.5, 1],
          ['E4', 0.5, 2],
          ['A4', 0.5, 3],
          ['C5', 0.5, 4],
          ['E5', 0.5, 5],

          [['G3', 'D5'], 1, [1, 4]],
          ['D3', 0.5, 4],
          ['B3', 0.5, 1],
          ['D4', 0.5, 2],
          ['G4', 0.5, 3],
          ['B4', 0.5, 4],
          ['D5', 0.5, 5],

          [['F3', 'C5'], 1, [2, 4]],
          ['C3', 0.5, 5],
          ['A3', 0.5, 1],
          ['C4', 0.5, 2],
          ['F4', 0.5, 3],
          ['A4', 0.5, 4],
          ['C5', 0.5, 5],

          [['E3', 'B4'], 1, [3, 3], 'Sueño'],
          ['G#4', 0.5, 2],
          ['B4', 0.5, 3],
          [['E3', 'E5'], 1, [3, 5]],
          ['B4', 1, 3],

          // Sección 2: Melodía cantabile
          [['A2', 'A4'], 1, [5, 2], 'Cantabile'],
          ['E3', 0.5, 1],
          ['B4', 0.5, 3],
          [['A2', 'C5'], 1, [5, 4]],
          ['E5', 1, 5],

          [['D3', 'F5'], 1.5, [4, 5]],
          ['E5', 0.5, 4],
          [['D3', 'D5'], 1, [4, 3]],
          ['A4', 1, 1],

          [['G3', 'G5'], 1, [1, 5]],
          ['F5', 0.5, 4],
          ['E5', 0.5, 3],
          [['C3', 'E5'], 1, [5, 3]],
          ['C5', 1, 1],

          [['F3', 'D5'], 1, [2, 4]],
          ['C5', 1, 3],
          [['E3', 'B4'], 1, [3, 2]],
          ['G#4', 1, 1],

          // Sección 3: Susurro estrellado
          [['A2', 'E5'], 1, [5, 5], 'Estrellas'],
          ['E3', 0.5, 1],
          ['C5', 0.5, 3],
          [['A2', 'A4'], 1, [5, 2]],
          ['E4', 1, 1],

          [['F3', 'C5'], 1, [2, 4]],
          ['C3', 0.5, 5],
          ['A4', 0.5, 3],
          [['F3', 'F4'], 1, [2, 1]],
          ['A4', 1, 3],

          [['E3', 'B4'], 1, [3, 3]],
          ['G#4', 1, 2],
          [['E3', 'E4'], 1, [3, 1]],
          ['B4', 1, 4],

          ['A2', 0.5, 5],
          ['E3', 0.5, 1],
          ['A3', 0.5, 1],
          ['C4', 0.5, 2],
          [['A2', 'A4', 'C5', 'E5'], 2, [5, 1, 3, 5], '¡Mágico!']
        ]
      }),
      makeLesson({
        id: 'n10-gran-final-academia',
        courseId: 'nivel-10',
        order: 4,
        title: 'Gran Concierto Final de Oli Academia',
        subtitle: 'Tu obra de graduación con acordes, escalas y arpegios',
        description:
          '¡Llegaste al gran final! Esta pieza de celebración reúne todo lo que aprendiste en los 10 niveles: fanfarria de acordes, escalas veloces, arpegios de concierto y un cierre glorioso.',
        tip: 'Disfrutá cada sección como en un concierto real: acordes seguros, escala fluida y el gran acorde final con corona.',
        bpm: 100,
        timeSignature: [4, 4],
        clef: 'grand',
        difficulty: 'desafio',
        handFocus: 'both',
        category: 'cancion',
        isFeatured: true,
        emoji: '👑',
        overrideRange: [45, 84],
        items: [
          // Parte 1: Fanfarria de acordes
          [['C3', 'C4', 'E4', 'G4'], 1.5, [5, 1, 3, 5], '¡Fanfarria!'],
          ['G4', 0.5, 3],
          [['C3', 'E4', 'G4', 'C5'], 1, [5, 1, 2, 5]],
          ['G4', 1, 2],

          [['G3', 'D4', 'G4', 'B4'], 1.5, [1, 1, 3, 5]],
          ['A4', 0.5, 4],
          [['G3', 'B4', 'D5'], 1, [1, 2, 4]],
          ['G4', 1, 1],

          [['A2', 'C4', 'E4', 'A4'], 1.5, [5, 1, 2, 5]],
          ['G4', 0.5, 4],
          [['E3', 'E4', 'A4', 'C5'], 1, [1, 1, 3, 5]],
          ['E5', 1, 5],

          [['F3', 'C4', 'F4', 'A4'], 2, [2, 1, 3, 5]],
          [['G3', 'D4', 'G4', 'B4'], 2, [1, 1, 3, 5], '¡Brilla!'],

          // Parte 2: Escala virtuosa
          [['C3', 'C4'], 0.5, [5, 1], '¡Escala!'],
          ['D4', 0.5, 2],
          ['E4', 0.5, 3],
          ['F4', 0.5, 1],
          [['G3', 'G4'], 0.5, [1, 2]],
          ['A4', 0.5, 3],
          ['B4', 0.5, 4],
          ['C5', 0.5, 5],

          [['A2', 'E5'], 1, [5, 5]],
          ['D5', 0.5, 4],
          ['C5', 0.5, 3],
          [['E3', 'B4'], 1, [1, 2]],
          ['A4', 1, 1],

          [['F3', 'F4'], 0.5, [2, 1]],
          ['G4', 0.5, 2],
          ['A4', 0.5, 3],
          ['B4', 0.5, 4],
          [['C3', 'C5'], 0.5, [5, 1]],
          ['D5', 0.5, 2],
          ['E5', 0.5, 3],
          ['F5', 0.5, 4],

          [['G3', 'G5'], 1.5, [1, 5]],
          ['F5', 0.5, 4],
          [['G3', 'D5'], 1, [1, 2]],
          ['B4', 1, 1],

          // Parte 3: Arpegios de concierto
          ['C3', 0.5, 5, '¡Arpegio!'],
          ['G3', 0.5, 1],
          ['C4', 0.5, 1],
          ['E4', 0.5, 2],
          ['G4', 0.5, 3],
          ['C5', 0.5, 4],
          ['E5', 0.5, 5],
          ['C5', 0.5, 4],

          ['A2', 0.5, 5],
          ['E3', 0.5, 1],
          ['C4', 0.5, 1],
          ['E4', 0.5, 2],
          ['A4', 0.5, 3],
          ['C5', 0.5, 4],
          ['E5', 0.5, 5],
          ['C5', 0.5, 4],

          ['F3', 0.5, 2],
          ['C4', 0.5, 1],
          ['F4', 0.5, 2],
          ['A4', 0.5, 3],
          ['C5', 0.5, 4],
          ['F5', 0.5, 5],
          ['C5', 0.5, 4],
          ['A4', 0.5, 3],

          ['G3', 0.5, 1],
          ['D4', 0.5, 1],
          ['G4', 0.5, 2],
          ['B4', 0.5, 3],
          ['D5', 0.5, 4],
          ['G5', 0.5, 5],
          ['D5', 0.5, 4],
          ['B4', 0.5, 3],

          // Parte 4: Gran Final de Graduación
          [['C3', 'E5', 'G5'], 1, [5, 3, 5], '¡Gran Final!'],
          ['A5', 0.5, 5],
          ['G5', 0.5, 4],
          [['G3', 'E5'], 1, [1, 2]],
          ['C5', 1, 1],

          [['F3', 'F5', 'A5'], 1, [2, 3, 5]],
          ['G5', 0.5, 4],
          ['F5', 0.5, 3],
          [['D3', 'D5'], 1, [4, 2]],
          ['F5', 1, 4],

          [['G3', 'G5'], 1, [1, 3]],
          ['A5', 1, 4],
          [['G3', 'B5'], 1, [1, 5]],
          ['G5', 1, 3],

          [['C3', 'C5'], 0.5, [5, 1]],
          ['E5', 0.5, 2],
          ['G5', 0.5, 3],
          ['C6', 0.5, 5],
          [['C3', 'C5', 'E5', 'C6'], 2, [5, 1, 2, 5], '¡Graduada!']
        ]
      })
    ]
  }
];
