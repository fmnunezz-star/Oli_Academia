/**
 * Lightweight manifest of Piano courses and lesson IDs so the Academy Hub,
 * storage helpers, and Rewards Hub can compute progress, star totals, and
 * milestone badges without eagerly bundling the full song step arrays.
 *
 * Parity with `COURSES` and `ALL_LESSONS` is enforced by `curriculum.test.ts`.
 */
export interface PianoCourseManifestEntry {
  readonly id: string;
  readonly lessonIds: readonly string[];
}

export const PIANO_COURSE_MANIFEST: readonly PianoCourseManifestEntry[] = [
  {
    id: 'nivel-1',
    lessonIds: ['n1-do-central', 'n1-do-re-mi', 'n1-subiendo-bajando', 'n1-corderito']
  },
  {
    id: 'nivel-2',
    lessonIds: ['n2-cinco-dedos', 'n2-oda-alegria', 'n2-pollitos', 'n2-estrellita']
  },
  {
    id: 'nivel-3',
    lessonIds: ['n3-cumpleanos', 'n3-jingle-bells', 'n3-martinillo', 'n3-puente-londres']
  },
  {
    id: 'nivel-4',
    lessonIds: ['n4-do-grave', 'n4-escalera-izq', 'n4-oda-izq']
  },
  {
    id: 'nivel-5',
    lessonIds: ['n5-acorde-do', 'n5-tres-acordes', 'n5-oda-dos-manos', 'n5-estrellita-dos-manos']
  },
  {
    id: 'nivel-6',
    lessonIds: [
      'n6-teclas-negras',
      'n6-para-elisa-facil',
      'n6-para-elisa',
      'n6-para-elisa-2m',
      'n6-brahms',
      'n6-canon',
      'n6-minueto-bach',
      'n6-danse-macabre-facil',
      'n6-danse-macabre',
      'n6-danse-macabre-2m',
      'n6-river-flows-facil',
      'n6-river-flows',
      'n6-river-flows-avanzado'
    ]
  },
  {
    id: 'nivel-7',
    lessonIds: [
      'n7-hanon-gatito',
      'n7-lectura-sol-fa',
      'n7-escala-do-paso-pulgar',
      'n7-vals-gatitos'
    ]
  },
  {
    id: 'nivel-8',
    lessonIds: [
      'n8-acordes-alegres-tristes',
      'n8-inversiones-magicas',
      'n8-progresion-pop-4-acordes',
      'n8-arpegios-estelares'
    ]
  },
  {
    id: 'nivel-9',
    lessonIds: [
      'n9-gimnasia-dos-manos',
      'n9-escala-sol-mayor',
      'n9-ritmo-videojuego',
      'n9-canon-pachelbel'
    ]
  },
  {
    id: 'nivel-10',
    lessonIds: [
      'n10-arpegio-concierto',
      'n10-opening-anime',
      'n10-claro-de-luna-sueno',
      'n10-gran-final-academia'
    ]
  }
];

export const PIANO_NIVEL_1_LESSON_IDS: readonly string[] = PIANO_COURSE_MANIFEST[0].lessonIds;

export const ALL_PIANO_LESSON_IDS: readonly string[] = PIANO_COURSE_MANIFEST.flatMap(
  (course) => course.lessonIds
);

export const TOTAL_PIANO_LESSONS: number = ALL_PIANO_LESSON_IDS.length;
