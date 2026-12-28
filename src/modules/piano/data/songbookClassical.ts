import { createSongbookEntry, SongbookEntry } from './songbookHelper';
import {
  DANSE_MACABRE_AVANZADO_BPM,
  DANSE_MACABRE_AVANZADO_ITEMS,
  DANSE_MACABRE_FACIL_BPM,
  DANSE_MACABRE_FACIL_ITEMS,
  DANSE_MACABRE_INTERMEDIO_BPM,
  DANSE_MACABRE_INTERMEDIO_ITEMS
} from './danseMacabre';
import {
  CANON_IN_D_DIFICIL_BPM,
  CANON_IN_D_DIFICIL_ITEMS,
  CANON_IN_D_FACIL_BPM,
  CANON_IN_D_FACIL_ITEMS,
  CANON_IN_D_INTERMEDIO_BPM,
  CANON_IN_D_INTERMEDIO_ITEMS
} from './canonInD';
import {
  PARA_ELISA_AVANZADO_BPM,
  PARA_ELISA_AVANZADO_ITEMS,
  PARA_ELISA_FACIL_BPM,
  PARA_ELISA_FACIL_ITEMS,
  PARA_ELISA_INTERMEDIO_BPM,
  PARA_ELISA_INTERMEDIO_ITEMS
} from './paraElisa';
import {
  HIMNO_ALEGRIA_DIFICIL_BPM,
  HIMNO_ALEGRIA_DIFICIL_ITEMS,
  HIMNO_ALEGRIA_FACIL_BPM,
  HIMNO_ALEGRIA_FACIL_ITEMS,
  HIMNO_ALEGRIA_INTERMEDIO_BPM,
  HIMNO_ALEGRIA_INTERMEDIO_ITEMS
} from './songs/classical/himnoAlegria';
import {
  CLARO_DE_LUNA_DIFICIL_BPM,
  CLARO_DE_LUNA_DIFICIL_ITEMS,
  CLARO_DE_LUNA_FACIL_BPM,
  CLARO_DE_LUNA_FACIL_ITEMS,
  CLARO_DE_LUNA_INTERMEDIO_BPM,
  CLARO_DE_LUNA_INTERMEDIO_ITEMS
} from './songs/classical/claroDeLuna';
import {
  CANON_PACHELBEL_DIFICIL_BPM,
  CANON_PACHELBEL_DIFICIL_ITEMS,
  CANON_PACHELBEL_FACIL_BPM,
  CANON_PACHELBEL_FACIL_ITEMS,
  CANON_PACHELBEL_INTERMEDIO_BPM,
  CANON_PACHELBEL_INTERMEDIO_ITEMS
} from './songs/classical/canonPachelbel';
import {
  MARCHA_TURCA_DIFICIL_BPM,
  MARCHA_TURCA_DIFICIL_ITEMS,
  MARCHA_TURCA_FACIL_BPM,
  MARCHA_TURCA_FACIL_ITEMS,
  MARCHA_TURCA_INTERMEDIO_BPM,
  MARCHA_TURCA_INTERMEDIO_ITEMS
} from './songs/classical/marchaTurca';
import {
  LAGO_CISNES_DIFICIL_BPM,
  LAGO_CISNES_DIFICIL_ITEMS,
  LAGO_CISNES_FACIL_BPM,
  LAGO_CISNES_FACIL_ITEMS,
  LAGO_CISNES_INTERMEDIO_BPM,
  LAGO_CISNES_INTERMEDIO_ITEMS
} from './songs/classical/lagoCisnes';
import {
  MINUETO_EN_SOL_DIFICIL_BPM,
  MINUETO_EN_SOL_DIFICIL_ITEMS,
  MINUETO_EN_SOL_FACIL_BPM,
  MINUETO_EN_SOL_FACIL_ITEMS,
  MINUETO_EN_SOL_INTERMEDIO_BPM,
  MINUETO_EN_SOL_INTERMEDIO_ITEMS
} from './songs/classical/minuetoEnSol';
import {
  LA_PRIMAVERA_DIFICIL_BPM,
  LA_PRIMAVERA_DIFICIL_ITEMS,
  LA_PRIMAVERA_FACIL_BPM,
  LA_PRIMAVERA_FACIL_ITEMS,
  LA_PRIMAVERA_INTERMEDIO_BPM,
  LA_PRIMAVERA_INTERMEDIO_ITEMS
} from './songs/classical/laPrimavera';
import {
  CANCION_DE_CUNA_DIFICIL_BPM,
  CANCION_DE_CUNA_DIFICIL_ITEMS,
  CANCION_DE_CUNA_FACIL_BPM,
  CANCION_DE_CUNA_FACIL_ITEMS,
  CANCION_DE_CUNA_INTERMEDIO_BPM,
  CANCION_DE_CUNA_INTERMEDIO_ITEMS
} from './songs/classical/cancionDeCuna';

export const CLASSICAL_SONGBOOK: SongbookEntry[] = [
  // 1. Para Elisa — Ludwig van Beethoven (versión completa de Kassia, WoO 59)
  createSongbookEntry({
    id: 'para-elisa',
    title: 'Para Elisa',
    artist: 'Ludwig van Beethoven (Kassia)',
    genre: 'clasica',
    emoji: '🎹',
    featured: true,
    description:
      '¡La versión completa de Kassia (125 compases en 3/8, sin cortes)! Tema A con repeticiones, Episodio B con eco de Mi, Fa Mayor, cascada en Do Mayor, Tempestad en La menor, arpegio ascendente y bajada cromática — con Re4 en las cadencias del compás 7.',
    bpm: PARA_ELISA_INTERMEDIO_BPM,
    easyBpm: PARA_ELISA_FACIL_BPM,
    hardBpm: PARA_ELISA_AVANZADO_BPM,
    timeSignature: [3, 8],
    pickupBeats: 1,
    melody: PARA_ELISA_INTERMEDIO_ITEMS,
    easyItems: PARA_ELISA_FACIL_ITEMS,
    mediumItems: PARA_ELISA_INTERMEDIO_ITEMS,
    hardItems: PARA_ELISA_AVANZADO_ITEMS,
    tipFacil:
      '¡Los 125 compases completos en tu mano derecha (Do4–Do6)! Mantiene las teclas negras reales (Re#, Sol#, Sib, Do#, Mib, Fa#) y Re4 en la cadencia de Kassia.',
    tipMedio:
      'Obra completa a 2 manos con bajos en cada tiempo fuerte, la cascada de Do Mayor en fusas y la bajada cromática Mi6→Fa5.',
    tipDificil:
      'Partitura de concierto completa nota por nota (La1–Mi7), fiel a Beethoven WoO 59 y Kassia: incluye adornos, pedalización y arco dinámico pp→ff→pp.'
  }),

  // 2. Himno a la Alegría — Ludwig van Beethoven (completo, 76 compases en Re mayor)
  createSongbookEntry({
    id: 'himno-alegria',
    title: 'Himno a la Alegría',
    artist: 'Ludwig van Beethoven',
    genre: 'clasica',
    emoji: '🌟',
    featured: true,
    description:
      'Versión completa (76 compases en Re mayor, Fa# y Do#) del tema luminoso de la Novena Sinfonía: intro orquestal, exposición susurrada, variación de cuerdas, marcha alegre, Gran Coral Final en octavas y coda maestoso.',
    bpm: HIMNO_ALEGRIA_INTERMEDIO_BPM,
    easyBpm: HIMNO_ALEGRIA_FACIL_BPM,
    hardBpm: HIMNO_ALEGRIA_DIFICIL_BPM,
    timeSignature: [4, 4],
    melody: HIMNO_ALEGRIA_INTERMEDIO_ITEMS,
    easyItems: HIMNO_ALEGRIA_FACIL_ITEMS,
    mediumItems: HIMNO_ALEGRIA_INTERMEDIO_ITEMS,
    hardItems: HIMNO_ALEGRIA_DIFICIL_ITEMS,
    tipFacil:
      'Recorre los 76 compases completos en Re mayor (Fa# y Do#): mantené un canto ligado y parejo en la mano derecha.',
    tipMedio:
      'Acompañá con los bajos de Re, La y Sol en la izquierda y destacá el carácter picado de la marcha en la variación central.',
    tipDificil:
      'Partitura completa para piano de concierto (La1–La6): cuidá el arco dinámico desde el susurro inicial hasta el Gran Coral Final en octavas.'
  }),

  // 3. Claro de Luna — Ludwig van Beethoven (completo, 69 compases en Do# menor)
  createSongbookEntry({
    id: 'claro-de-luna',
    title: 'Claro de Luna',
    artist: 'Ludwig van Beethoven',
    genre: 'clasica',
    emoji: '🌙',
    featured: true,
    description:
      'Los 69 compases completos del Adagio sostenuto de la Sonata Op. 27 n.º 2 en Do# menor original: intro de octavas descendentes, tresillos hipnóticos, tema en Mi mayor, desarrollo con pedal en Sol#, Sexta Napolitana, reexposición y coda.',
    bpm: CLARO_DE_LUNA_INTERMEDIO_BPM,
    easyBpm: CLARO_DE_LUNA_FACIL_BPM,
    hardBpm: CLARO_DE_LUNA_DIFICIL_BPM,
    timeSignature: [4, 4],
    melody: CLARO_DE_LUNA_INTERMEDIO_ITEMS,
    easyItems: CLARO_DE_LUNA_FACIL_ITEMS,
    mediumItems: CLARO_DE_LUNA_INTERMEDIO_ITEMS,
    hardItems: CLARO_DE_LUNA_DIFICIL_ITEMS,
    tipFacil:
      'Recorre los 69 compases completos con ritmo sereno y teclas negras reales (Do#, Fa#, Sol#, Re#). Tocá suave y sin apuro.',
    tipMedio:
      'Dejá fluir los tresillos bien parejos como olas nocturnas y cambiá el pedal con cada nuevo acorde para que nunca se empaste.',
    tipDificil:
      'Versión completa a 2 manos con octavas graves profundas (Fa#1–Fa#5): cantá el motivo suspirado de Sol#4 sobre el acompañamiento susurrado.'
  }),

  // 4. Danse Macabre — Camille Saint-Saëns / Franz Liszt S. 555 (versión Kassia)
  createSongbookEntry({
    id: 'danse-macabre',
    title: 'Danse Macabre',
    artist: 'Saint-Saëns / Liszt (Kassia)',
    genre: 'clasica',
    emoji: '🎻',
    featured: true,
    description:
      'Transcripción exacta de la interpretación de Kassia (Saint-Saëns / Liszt S. 555, 514 compases en 3/4 con 17 cambios reales de tempo, rango Sib0–La7): 12 campanadas de medianoche en Re4, cascada Re5–La7, tritono La–Mib, Temas A y B, Dies Irae, episodio en Si Mayor, fugato, gran clímax, canto del gallo en Mib, escala húngara de 3 octavas y final en Sol menor.',
    bpm: DANSE_MACABRE_INTERMEDIO_BPM,
    easyBpm: DANSE_MACABRE_FACIL_BPM,
    hardBpm: DANSE_MACABRE_AVANZADO_BPM,
    timeSignature: [3, 4],
    melody: DANSE_MACABRE_INTERMEDIO_ITEMS,
    easyItems: DANSE_MACABRE_FACIL_ITEMS,
    mediumItems: DANSE_MACABRE_INTERMEDIO_ITEMS,
    hardItems: DANSE_MACABRE_AVANZADO_ITEMS,
    tipFacil:
      'Recorre los 514 compases completos de Kassia en tu mano derecha (Do4–Re6) con las alteraciones reales (Mib, Sib, Fa#, Lab, Do# y Re#) y los 17 cambios de tempo al 80%.',
    tipMedio:
      'Arreglo fiel a 2 manos (Sib0–La7, 17 cambios de tempo al 90%): marcá el tritono La–Mib, las corcheas staccato del xilófono, el episodio en Si Mayor y el canto del gallo en Mib.',
    tipDificil:
      'Partitura exacta nota por nota de Kassia (8.510 notas, ~8:50, Sib0–La7): 12 campanadas en Re4, zig-zags cromáticos, gran clímax, canto del gallo en Mib, escala húngara de 3 octavas y acorde final en Sol menor.'
  }),

  // 5. Canon en Do — Johann Pachelbel (completo, 57 compases multi-variación en Do mayor)
  createSongbookEntry({
    id: 'canon-pachelbel',
    title: 'Canon en Do',
    artist: 'Johann Pachelbel',
    genre: 'clasica',
    emoji: '🕊️',
    description:
      'Versión completa multi-variación en Do mayor (57 compases = 28 ciclos del bajo ostinato Do–Sol–Lam–Mim–Fa–Do–Fa–Sol): intro, tema principal, arpegios, campanitas staccato, cascada de semicorcheas, Gran Clímax en octavas, eco sereno y coda.',
    bpm: CANON_PACHELBEL_INTERMEDIO_BPM,
    easyBpm: CANON_PACHELBEL_FACIL_BPM,
    hardBpm: CANON_PACHELBEL_DIFICIL_BPM,
    timeSignature: [4, 4],
    melody: CANON_PACHELBEL_INTERMEDIO_ITEMS,
    easyItems: CANON_PACHELBEL_FACIL_ITEMS,
    mediumItems: CANON_PACHELBEL_INTERMEDIO_ITEMS,
    hardItems: CANON_PACHELBEL_DIFICIL_ITEMS,
    tipFacil:
      '¡Los 57 compases completos en teclas blancas (Do4–Do6)! Ideal para disfrutar todas las variaciones sin apuro en Modo Espera.',
    tipMedio:
      'Mantené el bajo eterno de Pachelbel (Do–Sol–Lam–Mim–Fa–Do–Fa–Sol) en cada tiempo mientras la derecha canta corcheas y campanitas.',
    tipDificil:
      'Arreglo completo de concierto a 2 manos (Fa1–Mi6): dejá fluir las cascadas de semicorcheas y crecé hasta las octavas del Gran Clímax.'
  }),

  // 5b. Canon en Re — Johann Pachelbel (versión completa de concierto, 57 compases)
  createSongbookEntry({
    id: 'canon-en-re',
    title: 'Canon en Re (Completo)',
    artist: 'Johann Pachelbel (Concierto)',
    genre: 'clasica',
    emoji: '🕊️',
    featured: true,
    description:
      'Los 57 compases completos del Canon en Re mayor (Fa# y Do#): desde la intro serena del bajo hasta la cascada de semicorcheas, el Gran Clímax y la coda en paz. Basado en la partitura original de dominio público.',
    bpm: CANON_IN_D_INTERMEDIO_BPM,
    easyBpm: CANON_IN_D_FACIL_BPM,
    hardBpm: CANON_IN_D_DIFICIL_BPM,
    timeSignature: [4, 4],
    melody: CANON_IN_D_INTERMEDIO_ITEMS,
    easyItems: CANON_IN_D_FACIL_ITEMS,
    mediumItems: CANON_IN_D_INTERMEDIO_ITEMS,
    hardItems: CANON_IN_D_DIFICIL_ITEMS,
    tipFacil:
      '¡Recorre los 57 compases completos en Re mayor (Fa# y Do#) con notas parejas y sin apuro! Activá Modo Espera para disfrutar cada variación.',
    tipMedio:
      'Acompañá con el bajo eterno de Pachelbel (Re–La–Si–Fa#–Sol–Re–Sol–La) en la izquierda mientras la derecha canta todas las variaciones en corcheas.',
    tipDificil:
      'Versión concierto a 2 manos (57 compases) en el rango exacto de tus 49 teclas: cuidá la claridad en las semicorcheas y dejá crecer el volumen hasta el Gran Clímax.'
  }),

  // 6. Marcha Turca — Wolfgang A. Mozart (completo, K. 331, 96 compases = 192 de 2/4)
  createSongbookEntry({
    id: 'marcha-turca',
    title: 'Marcha Turca',
    artist: 'Wolfgang A. Mozart',
    genre: 'clasica',
    emoji: '⚡',
    description:
      'El rondó Alla Turca completo de Mozart (K. 331) sin cortes: A–A–B–B–A–C–C–D–D–E–E–C–A–B–C\' y gran Coda en La mayor, con todas las repeticiones y la energía chispeante de una marcha clásica.',
    bpm: MARCHA_TURCA_INTERMEDIO_BPM,
    easyBpm: MARCHA_TURCA_FACIL_BPM,
    hardBpm: MARCHA_TURCA_DIFICIL_BPM,
    timeSignature: [4, 4],
    pickupBeats: 2,
    melody: MARCHA_TURCA_INTERMEDIO_ITEMS,
    easyItems: MARCHA_TURCA_FACIL_ITEMS,
    mediumItems: MARCHA_TURCA_INTERMEDIO_ITEMS,
    hardItems: MARCHA_TURCA_DIFICIL_ITEMS,
    tipFacil:
      'Los giros ágiles de 4 notas (Si–La–Sol#–La) se leen como corcheas cómodas: picaditas y alegres antes de cada nota larga.',
    tipMedio:
      'Cambía con frescura entre el carácter juguetón de La menor (A y B), el brillo de La mayor (C y E) y la fluidez de Fa# menor (D).',
    tipDificil:
      'Partitura completa a 2 manos (Mi1–Mi6): lucí las octavas marcadas de la marcha Alla Turca y la brillante Coda final.'
  }),

  // 7. El Lago de los Cisnes — P. I. Tchaikovsky (completo, 70 compases en Si menor original)
  createSongbookEntry({
    id: 'lago-cisnes',
    title: 'El Lago de los Cisnes',
    artist: 'P. I. Tchaikovsky',
    genre: 'clasica',
    emoji: '🦢',
    description:
      'La escena completa del Acto II (Op. 20 n.º 10, 70 compases en Si menor original): intro trémola sobre el lago, gran tema del cisne, inversión dramática, luz en Re mayor, crescendo orquestal, clímax Più mosso en octavas y codetta en paz.',
    bpm: LAGO_CISNES_INTERMEDIO_BPM,
    easyBpm: LAGO_CISNES_FACIL_BPM,
    hardBpm: LAGO_CISNES_DIFICIL_BPM,
    timeSignature: [4, 4],
    melody: LAGO_CISNES_INTERMEDIO_ITEMS,
    easyItems: LAGO_CISNES_FACIL_ITEMS,
    mediumItems: LAGO_CISNES_INTERMEDIO_ITEMS,
    hardItems: LAGO_CISNES_DIFICIL_ITEMS,
    tipFacil:
      'Tonalidad original de Si menor (Fa# y Do#): respirá en el Fa# agudo inicial y deslizate suave por cada frase del ballet.',
    tipMedio:
      'Combiná las cuerdas profundas de la mano izquierda con el canto expresivo del oboe en la derecha y cambiá el pedal en cada compás.',
    tipDificil:
      'Versión completa de concierto (Fa#1–Fa#6): desplegá todo el contraste desde el pp misterioso hasta el clímax en octavas ff.'
  }),

  // 8. Minueto en Sol — J. S. Bach / Petzold (completo, 32 compases con repeticiones A–A–B–B = 64)
  createSongbookEntry({
    id: 'minueto-en-sol',
    title: 'Minueto en Sol',
    artist: 'J. S. Bach / Petzold',
    genre: 'clasica',
    emoji: '👑',
    description:
      'El Minueto en Sol mayor completo (BWV Anh. 114, Cuaderno de Anna Magdalena Bach): los 32 compases originales con sus dos repeticiones (A–A–B–B = 64 compases en 3/4) y armadura de Sol mayor.',
    bpm: MINUETO_EN_SOL_INTERMEDIO_BPM,
    easyBpm: MINUETO_EN_SOL_FACIL_BPM,
    hardBpm: MINUETO_EN_SOL_DIFICIL_BPM,
    timeSignature: [3, 4],
    keySignature: 'G',
    easyKeySignature: 'G',
    melody: MINUETO_EN_SOL_INTERMEDIO_ITEMS,
    easyItems: MINUETO_EN_SOL_FACIL_ITEMS,
    mediumItems: MINUETO_EN_SOL_INTERMEDIO_ITEMS,
    hardItems: MINUETO_EN_SOL_DIFICIL_ITEMS,
    tipFacil:
      'Sentí el balanceo elegante de "un-dos-tres" y recordá la armadura de Sol mayor (Fa#) en todas las repeticiones.',
    tipMedio:
      'Articulación barroca limpia sin pedal en los tiempos fuertes: las dos voces dialogan con total claridad en A–A–B–B.',
    tipDificil:
      'Obra completa con doble vuelta enriquecida (Re2–Si5): equilibrá el contrapunto de la mano izquierda con adornos suaves en la derecha.'
  }),

  // 9. La Primavera (Cuatro Estaciones) — Antonio Vivaldi (completo, 84 compases en Mi mayor original)
  createSongbookEntry({
    id: 'la-primavera',
    title: 'La Primavera (Cuatro Estaciones)',
    artist: 'Antonio Vivaldi',
    genre: 'clasica',
    emoji: '🌸',
    description:
      'El primer movimiento completo de La Primavera (RV 269, 84 compases en Mi mayor original): Ritornello 1 con ecos f/p, canto de pájaros, el arroyo murmurante, la tormenta en Do# menor, el regreso de las aves y el Gran Final.',
    bpm: LA_PRIMAVERA_INTERMEDIO_BPM,
    easyBpm: LA_PRIMAVERA_FACIL_BPM,
    hardBpm: LA_PRIMAVERA_DIFICIL_BPM,
    timeSignature: [4, 4],
    melody: LA_PRIMAVERA_INTERMEDIO_ITEMS,
    easyItems: LA_PRIMAVERA_FACIL_ITEMS,
    mediumItems: LA_PRIMAVERA_INTERMEDIO_ITEMS,
    hardItems: LA_PRIMAVERA_DIFICIL_ITEMS,
    tipFacil:
      'Mantiene la tonalidad brillante de Mi mayor (Fa#, Do#, Sol#, Re#): jugá con el contraste alegre fuerte/suave de los ecos.',
    tipMedio:
      'Marcá bien el carácter de cada escena del soneto: saltitos alegres en los pájaros, fluidez en el arroyo y energía en la tormenta.',
    tipDificil:
      'Arreglo orquestal completo a 2 manos (Fa#1–Mi6): truenos profundos en el bajo, escalas relámpago y un final radiante en Mi mayor.'
  }),

  // 10. Canción de Cuna — Johannes Brahms (completo, 56 compases en Mib mayor original)
  createSongbookEntry({
    id: 'cancion-de-cuna',
    title: 'Canción de Cuna',
    artist: 'Johannes Brahms',
    genre: 'clasica',
    emoji: '💤',
    description:
      'La célebre Wiegenlied (Op. 49 n.º 4) completa en su tonalidad original de Mib mayor (56 compases en 3/4): intro mecedora, dos estrofas completas, puente lírico dulce, eco de cajita de música y coda en pianissimo.',
    bpm: CANCION_DE_CUNA_INTERMEDIO_BPM,
    easyBpm: CANCION_DE_CUNA_FACIL_BPM,
    hardBpm: CANCION_DE_CUNA_DIFICIL_BPM,
    timeSignature: [3, 4],
    melody: CANCION_DE_CUNA_INTERMEDIO_ITEMS,
    easyItems: CANCION_DE_CUNA_FACIL_ITEMS,
    mediumItems: CANCION_DE_CUNA_INTERMEDIO_ITEMS,
    hardItems: CANCION_DE_CUNA_DIFICIL_ITEMS,
    tipFacil:
      'Tocá bien suave y ligada en la tonalidad aterciopelada de Mib mayor (Sib, Mib, Lab), acunando cada frase larga.',
    tipMedio:
      'Acompañá con el vals suave de 3/4 en la mano izquierda (bajo–acorde–nota alta) y limpiá el pedal cuando cambia la armonía.',
    tipDificil:
      'Versión completa expresiva (Sib1–Mib6): destacá las terceras cálidas de la segunda estrofa y apagá la coda hasta un susurro.'
  })
];
