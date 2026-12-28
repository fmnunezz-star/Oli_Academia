import { createSongbookEntry, SongbookEntry } from './songbookHelper';
import {
  LIBRE_SOY_FROZEN_EASY_BPM,
  LIBRE_SOY_FROZEN_EASY_ITEMS,
  LIBRE_SOY_FROZEN_HARD_BPM,
  LIBRE_SOY_FROZEN_HARD_ITEMS,
  LIBRE_SOY_FROZEN_MEDIUM_BPM,
  LIBRE_SOY_FROZEN_MEDIUM_ITEMS
} from './songs/cinemaAnime/libreSoyFrozen';
import {
  UN_MUNDO_IDEAL_EASY_BPM,
  UN_MUNDO_IDEAL_EASY_ITEMS,
  UN_MUNDO_IDEAL_HARD_BPM,
  UN_MUNDO_IDEAL_HARD_ITEMS,
  UN_MUNDO_IDEAL_MEDIUM_BPM,
  UN_MUNDO_IDEAL_MEDIUM_ITEMS
} from './songs/cinemaAnime/unMundoIdeal';
import {
  BELLA_Y_BESTIA_EASY_BPM,
  BELLA_Y_BESTIA_EASY_ITEMS,
  BELLA_Y_BESTIA_HARD_BPM,
  BELLA_Y_BESTIA_HARD_ITEMS,
  BELLA_Y_BESTIA_MEDIUM_BPM,
  BELLA_Y_BESTIA_MEDIUM_ITEMS
} from './songs/cinemaAnime/bellaYBestia';
import {
  RECUERDAME_COCO_EASY_BPM,
  RECUERDAME_COCO_EASY_ITEMS,
  RECUERDAME_COCO_HARD_BPM,
  RECUERDAME_COCO_HARD_ITEMS,
  RECUERDAME_COCO_MEDIUM_BPM,
  RECUERDAME_COCO_MEDIUM_ITEMS
} from './songs/cinemaAnime/recuerdameCoco';
import {
  HARRY_POTTER_EASY_BPM,
  HARRY_POTTER_EASY_ITEMS,
  HARRY_POTTER_HARD_BPM,
  HARRY_POTTER_HARD_ITEMS,
  HARRY_POTTER_MEDIUM_BPM,
  HARRY_POTTER_MEDIUM_ITEMS
} from './songs/cinemaAnime/harryPotter';
import {
  PIRATAS_DEL_CARIBE_EASY_BPM,
  PIRATAS_DEL_CARIBE_EASY_ITEMS,
  PIRATAS_DEL_CARIBE_HARD_BPM,
  PIRATAS_DEL_CARIBE_HARD_ITEMS,
  PIRATAS_DEL_CARIBE_MEDIUM_BPM,
  PIRATAS_DEL_CARIBE_MEDIUM_ITEMS
} from './songs/cinemaAnime/piratasDelCaribe';
import {
  CHIHIRO_ALWAYS_WITH_ME_EASY_BPM,
  CHIHIRO_ALWAYS_WITH_ME_EASY_ITEMS,
  CHIHIRO_ALWAYS_WITH_ME_HARD_BPM,
  CHIHIRO_ALWAYS_WITH_ME_HARD_ITEMS,
  CHIHIRO_ALWAYS_WITH_ME_MEDIUM_BPM,
  CHIHIRO_ALWAYS_WITH_ME_MEDIUM_ITEMS
} from './songs/cinemaAnime/chihiroAlwaysWithMe';
import {
  TOTORO_TEMA_EASY_BPM,
  TOTORO_TEMA_EASY_ITEMS,
  TOTORO_TEMA_HARD_BPM,
  TOTORO_TEMA_HARD_ITEMS,
  TOTORO_TEMA_MEDIUM_BPM,
  TOTORO_TEMA_MEDIUM_ITEMS
} from './songs/cinemaAnime/totoroTema';
import {
  CASTILLO_AMBULANTE_EASY_BPM,
  CASTILLO_AMBULANTE_EASY_ITEMS,
  CASTILLO_AMBULANTE_HARD_BPM,
  CASTILLO_AMBULANTE_HARD_ITEMS,
  CASTILLO_AMBULANTE_MEDIUM_BPM,
  CASTILLO_AMBULANTE_MEDIUM_ITEMS
} from './songs/cinemaAnime/castilloAmbulante';
import {
  BLUE_BIRD_ANIME_EASY_BPM,
  BLUE_BIRD_ANIME_EASY_ITEMS,
  BLUE_BIRD_ANIME_HARD_BPM,
  BLUE_BIRD_ANIME_HARD_ITEMS,
  BLUE_BIRD_ANIME_MEDIUM_BPM,
  BLUE_BIRD_ANIME_MEDIUM_ITEMS
} from './songs/cinemaAnime/blueBirdAnime';

export const CINEMA_ANIME_SONGBOOK: SongbookEntry[] = [
  // 1. Libre Soy (Let It Go) — Frozen · Disney (108 compases, Fm/Ab → Bb Mayor)
  createSongbookEntry({
    id: 'libre-soy-frozen',
    title: 'Libre Soy (Let It Go)',
    artist: 'Frozen · Disney',
    genre: 'cine-anime',
    emoji: '❄️',
    featured: true,
    description:
      'Versión completa para piano (108 compases): intro cristalina en Fa menor, estrofas, pre-estribillos, estribillos épicos en Lab Mayor, puente, gran modulación a Sib Mayor y outro helado.',
    easyBpm: LIBRE_SOY_FROZEN_EASY_BPM,
    bpm: LIBRE_SOY_FROZEN_MEDIUM_BPM,
    hardBpm: LIBRE_SOY_FROZEN_HARD_BPM,
    timeSignature: [4, 4],
    melody: LIBRE_SOY_FROZEN_MEDIUM_ITEMS,
    easyItems: LIBRE_SOY_FROZEN_EASY_ITEMS,
    mediumItems: LIBRE_SOY_FROZEN_MEDIUM_ITEMS,
    hardItems: LIBRE_SOY_FROZEN_HARD_ITEMS,
    tipFacil:
      'Seguí las secciones desde la intro suavecita hasta la gran subida a Sib Mayor al final: respetá las teclas negras reales (Lab, Sib, Reb, Mib) para que brille igual que en la película.',
    tipMedio:
      'Escuchá la Demo para sentir cómo crecen los arpegios de la mano izquierda desde las estrofas íntimas hasta los estribillos potentes.',
    tipDificil:
      'En Difícil dejá volar las octavas del estribillo final en Sib Mayor con pedal limpio en cada cambio de acorde y contraste real entre la intro pp y el clímax ff.'
  }),

  // 2. Un Mundo Ideal — Aladdin · Disney (84 compases, D → F Mayor)
  createSongbookEntry({
    id: 'un-mundo-ideal',
    title: 'Un Mundo Ideal',
    artist: 'Aladdin · Disney',
    genre: 'cine-anime',
    emoji: '🧞',
    description:
      'Versión completa para piano (84 compases): intro soñadora en Re Mayor, dos estrofas, estribillos amplios, interludio volador, modulación luminosa a Fa Mayor, clímax a dúo y outro estrellado.',
    easyBpm: UN_MUNDO_IDEAL_EASY_BPM,
    bpm: UN_MUNDO_IDEAL_MEDIUM_BPM,
    hardBpm: UN_MUNDO_IDEAL_HARD_BPM,
    timeSignature: [4, 4],
    melody: UN_MUNDO_IDEAL_MEDIUM_ITEMS,
    easyItems: UN_MUNDO_IDEAL_EASY_ITEMS,
    mediumItems: UN_MUNDO_IDEAL_MEDIUM_ITEMS,
    hardItems: UN_MUNDO_IDEAL_HARD_ITEMS,
    tipFacil:
      'Mantené el pulso tranquilo y conectado en cada frase: fijate cómo el cambio a Fa Mayor en el último tercio abre el cielo con Sib.',
    tipMedio:
      'Dejá que los arpegios de la mano izquierda floten suaves debajo de la melodía, como una alfombra mágica sobre las nubes.',
    tipDificil:
      'Equilibrá la mano izquierda arpegiada en corcheas un poquito más suave que la voz principal en terceras, sextas y octavas.'
  }),

  // 3. La Bella y la Bestia — Disney (108 compases, vals 3/4, D → Eb → F Mayor)
  createSongbookEntry({
    id: 'bella-y-bestia',
    title: 'La Bella y la Bestia',
    artist: 'Disney',
    genre: 'cine-anime',
    emoji: '🌹',
    description:
      'Versión completa de salón dorado en vals de 3/4 (108 compases): intro cajita de música, dos estrofas, estribillo, interludio con modulación por Mib hacia Fa Mayor, reprise final y outro.',
    easyBpm: BELLA_Y_BESTIA_EASY_BPM,
    bpm: BELLA_Y_BESTIA_MEDIUM_BPM,
    hardBpm: BELLA_Y_BESTIA_HARD_BPM,
    timeSignature: [3, 4],
    melody: BELLA_Y_BESTIA_MEDIUM_ITEMS,
    easyItems: BELLA_Y_BESTIA_EASY_ITEMS,
    mediumItems: BELLA_Y_BESTIA_MEDIUM_ITEMS,
    hardItems: BELLA_Y_BESTIA_HARD_ITEMS,
    tipFacil:
      'El giro de 5 notas del tema principal en Re Mayor suena dulce y cálido en el registro central: sentí el balanceo 1-2-3 del vals.',
    tipMedio:
      'Apoyá con cariño el primer tiempo de cada compás y dejá más livianitos los tiempos 2 y 3 del acompañamiento.',
    tipDificil:
      'Prestá atención a los cambios armónicos de la modulación en Mib y a los acordes llenos de la gran vuelta en Fa Mayor.'
  }),

  // 4. Recuérdame — Coco · Pixar (60 compases, bolero/nana 4/4, Do Mayor)
  createSongbookEntry({
    id: 'recuerdame-coco',
    title: 'Recuérdame',
    artist: 'Coco · Pixar',
    genre: 'cine-anime',
    emoji: '🎸',
    featured: true,
    description:
      'Versión completa en bolero y nana (60 compases): intro dulce estilo guitarra, estrofas, estribillos, interludio, puente emotivo, clímax una octava arriba, nana final susurrada y coda.',
    easyBpm: RECUERDAME_COCO_EASY_BPM,
    bpm: RECUERDAME_COCO_MEDIUM_BPM,
    hardBpm: RECUERDAME_COCO_HARD_BPM,
    timeSignature: [4, 4],
    melody: RECUERDAME_COCO_MEDIUM_ITEMS,
    easyItems: RECUERDAME_COCO_EASY_ITEMS,
    mediumItems: RECUERDAME_COCO_MEDIUM_ITEMS,
    hardItems: RECUERDAME_COCO_HARD_ITEMS,
    tipFacil:
      'Tocá sin apuro y respirá entre frases: los bemoles y sostenidos suaves (Sib, Lab, Sol#) son los que dibujan el color de bolero.',
    tipMedio:
      'Dejá que el bajo con aire de guitarra acompañe tiernito mientras la melodía sube con más brillo en el estribillo final.',
    tipDificil:
      'Contrastá bien el estribillo final en octava alta con la nana final susurrada en piano suave (pp) antes de cerrar la coda.'
  }),

  // 5. Hedwig's Theme (Harry Potter) — John Williams (110 compases, vals 3/4, anacrusa 1, Mi menor)
  createSongbookEntry({
    id: 'harry-potter',
    title: "Hedwig's Theme (Harry Potter)",
    artist: 'John Williams',
    genre: 'cine-anime',
    emoji: '🦉',
    featured: true,
    description:
      'Versión completa de concierto en Mi menor (110 compases en 3/4): intro de celesta misteriosa, Tema A, Tema B, variación brillante, vuelo cromático en staccato, reprise orquestal en octavas y coda mágica.',
    easyBpm: HARRY_POTTER_EASY_BPM,
    bpm: HARRY_POTTER_MEDIUM_BPM,
    hardBpm: HARRY_POTTER_HARD_BPM,
    timeSignature: [3, 4],
    pickupBeats: 1,
    keySignature: 'G',
    easyKeySignature: 'G',
    melody: HARRY_POTTER_MEDIUM_ITEMS,
    easyItems: HARRY_POTTER_EASY_ITEMS,
    mediumItems: HARRY_POTTER_MEDIUM_ITEMS,
    hardItems: HARRY_POTTER_HARD_ITEMS,
    tipFacil:
      'Arrancá con la anacrusa en Si4 bien misteriosa: el ritmo con puntillo (largo-corto-largo) y las teclas negras cromáticas crean todo el hechizo.',
    tipMedio:
      'En el vuelo cromático tocá cortito y liviano (staccato) para que cada semitono se escuche cristalino, sin pedal.',
    tipDificil:
      'Contrastá el susurro de celesta de la intro y la coda con el gran reprise orquestal en octavas y bajos amplios de la mano izquierda.'
  }),

  // 6. He's a Pirate (Piratas del Caribe) — Klaus Badelt / Hans Zimmer (108 compases, 3/4, Re menor)
  createSongbookEntry({
    id: 'piratas-del-caribe',
    title: "He's a Pirate (Piratas del Caribe)",
    artist: 'Klaus Badelt / Hans Zimmer',
    genre: 'cine-anime',
    emoji: '🏴‍☠️',
    description:
      'Versión completa heroica en Re menor (108 compases en 3/4): intro de galope creciente, Tema A, Tema B, Tema C de metales, tormenta modulante, clímax en octavas y final de cañones.',
    easyBpm: PIRATAS_DEL_CARIBE_EASY_BPM,
    bpm: PIRATAS_DEL_CARIBE_MEDIUM_BPM,
    hardBpm: PIRATAS_DEL_CARIBE_HARD_BPM,
    timeSignature: [3, 4],
    pickupBeats: 1,
    melody: PIRATAS_DEL_CARIBE_MEDIUM_ITEMS,
    easyItems: PIRATAS_DEL_CARIBE_EASY_ITEMS,
    mediumItems: PIRATAS_DEL_CARIBE_MEDIUM_ITEMS,
    hardItems: PIRATAS_DEL_CARIBE_HARD_ITEMS,
    tipFacil:
      'Arrancá con la anacrusa La4–Do5 firme y liviana: mantené parejo el galope en las repeticiones de Re, Fa y Mi.',
    tipMedio:
      'El staccato seco en los bajos de la mano izquierda convierte el piano en tambores piratas sin ensuciar el sonido.',
    tipDificil:
      'Acelerá la intensidad desde la intro pp hasta la tormenta cromática y atacá el clímax final en octavas con muñeca suelta.'
  }),

  // 7. Always With Me (El Viaje de Chihiro) — Joe Hisaishi (120 compases, vals 3/4, Fa Mayor)
  createSongbookEntry({
    id: 'chihiro-always-with-me',
    title: 'Always With Me (El Viaje de Chihiro)',
    artist: 'Joe Hisaishi · Ghibli',
    genre: 'cine-anime',
    emoji: '🐉',
    featured: true,
    description:
      'Versión completa en vals de cajita de música en Fa Mayor (120 compases en 3/4): intro cristalina, dos estrofas, dos estribillos, interludio del tren sobre el mar, puente, estribillo final luminoso y outro.',
    easyBpm: CHIHIRO_ALWAYS_WITH_ME_EASY_BPM,
    bpm: CHIHIRO_ALWAYS_WITH_ME_MEDIUM_BPM,
    hardBpm: CHIHIRO_ALWAYS_WITH_ME_HARD_BPM,
    timeSignature: [3, 4],
    keySignature: 'F',
    easyKeySignature: 'F',
    melody: CHIHIRO_ALWAYS_WITH_ME_MEDIUM_ITEMS,
    easyItems: CHIHIRO_ALWAYS_WITH_ME_EASY_ITEMS,
    mediumItems: CHIHIRO_ALWAYS_WITH_ME_MEDIUM_ITEMS,
    hardItems: CHIHIRO_ALWAYS_WITH_ME_HARD_ITEMS,
    tipFacil:
      'Acordate de la armadura de Fa Mayor (el Si es siempre Sib): tocá ligado y suave como si fuera una cajita de música.',
    tipMedio:
      'Dejá fluir los arpegios de corcheas en el interludio y el estribillo sin perder la calma del compás de 3/4.',
    tipDificil:
      'En el estribillo final dejá brillar la melodía una octava más arriba con mucha dulzura antes de descender al outro.'
  }),

  // 8. Mi Vecino Totoro — Joe Hisaishi (92 compases, marcha 4/4, Fa Mayor)
  createSongbookEntry({
    id: 'totoro-tema',
    title: 'Mi Vecino Totoro',
    artist: 'Joe Hisaishi · Ghibli',
    genre: 'cine-anime',
    emoji: '🌳',
    description:
      'Versión completa alegre en marcha de Fa Mayor (92 compases en 4/4): intro del bosque, dos estrofas, pre-estribillos, estribillos completos, interludio juguetón, gran final y outro saltarín.',
    easyBpm: TOTORO_TEMA_EASY_BPM,
    bpm: TOTORO_TEMA_MEDIUM_BPM,
    hardBpm: TOTORO_TEMA_HARD_BPM,
    timeSignature: [4, 4],
    keySignature: 'F',
    easyKeySignature: 'F',
    melody: TOTORO_TEMA_MEDIUM_ITEMS,
    easyItems: TOTORO_TEMA_EASY_ITEMS,
    mediumItems: TOTORO_TEMA_MEDIUM_ITEMS,
    hardItems: TOTORO_TEMA_HARD_ITEMS,
    tipFacil:
      'Hacé rebotar cada "To-to-ro" con energía y acordate de usar Sib cuando aparezca la tecla negra de Fa Mayor.',
    tipMedio:
      'Tocá el acompañamiento de marcha bien picadito (staccato) y parejo para que invite a caminar saltando por el bosque.',
    tipDificil:
      'En Difícil combiná el stride saltarín de la mano izquierda con terceras, sextas y octavas brillantes en el estribillo final.'
  }),

  // 9. Merry-Go-Round of Life (Castillo Ambulante) — Joe Hisaishi (176 compases, vals 3/4, Sol menor)
  createSongbookEntry({
    id: 'castillo-ambulante',
    title: 'Merry-Go-Round of Life (Castillo Ambulante)',
    artist: 'Joe Hisaishi · Ghibli',
    genre: 'cine-anime',
    emoji: '🎠',
    featured: true,
    description:
      'Versión completa de concierto (176 compases en 3/4): intro rubato de relojería en Sol menor, Vals A (×2), Vals B ligero en Sib, Vals C dramático, gran modulación Grandioso en La menor, retorno del Vals A y coda tierna.',
    easyBpm: CASTILLO_AMBULANTE_EASY_BPM,
    bpm: CASTILLO_AMBULANTE_MEDIUM_BPM,
    hardBpm: CASTILLO_AMBULANTE_HARD_BPM,
    timeSignature: [3, 4],
    melody: CASTILLO_AMBULANTE_MEDIUM_ITEMS,
    easyItems: CASTILLO_AMBULANTE_EASY_ITEMS,
    mediumItems: CASTILLO_AMBULANTE_MEDIUM_ITEMS,
    hardItems: CASTILLO_AMBULANTE_HARD_ITEMS,
    tipFacil:
      'Disfrutá cada sección como una escena distinta: empezá misteriosa en Sol menor, bailá livianito en el Vals B y volá en el Grandioso en La menor.',
    tipMedio:
      'En el Vals B soltá el pedal y tocá bien picadito; después abrí el fraseo con todo el corazón en el Vals C y la modulación.',
    tipDificil:
      'Cuidá el arco completo de casi 4 minutos: intro pp de cajita de música, vals apasionado, octavas en La menor y cierre susurrado.'
  }),

  // 10. Blue Bird (Melodía Anime) — Ikimono-gakari · Naruto Shippuden OP3 (100 compases, 4/4, Mi menor / Sol Mayor)
  createSongbookEntry({
    id: 'blue-bird-anime',
    title: 'Blue Bird (Melodía Anime)',
    artist: 'Ikimono-gakari · Anime',
    genre: 'cine-anime',
    emoji: '🐦',
    description:
      'Versión completa opening anime en Mi menor / Sol Mayor (100 compases en 4/4): intro energética, estrofas, pre-estribillo, estribillos con salto de octava, interludio rock, puente emotivo, estribillo final explosivo y outro.',
    easyBpm: BLUE_BIRD_ANIME_EASY_BPM,
    bpm: BLUE_BIRD_ANIME_MEDIUM_BPM,
    hardBpm: BLUE_BIRD_ANIME_HARD_BPM,
    timeSignature: [4, 4],
    keySignature: 'G',
    easyKeySignature: 'G',
    melody: BLUE_BIRD_ANIME_MEDIUM_ITEMS,
    easyItems: BLUE_BIRD_ANIME_EASY_ITEMS,
    mediumItems: BLUE_BIRD_ANIME_MEDIUM_ITEMS,
    hardItems: BLUE_BIRD_ANIME_HARD_ITEMS,
    tipFacil:
      'Acordate del Fa# de la armadura de Sol Mayor/Mi menor: mantené los saltos de "A-o-i, a-o-i" bien brillantes y seguros.',
    tipMedio:
      'Empujá con fuerza rítmica en las estrofas y soltá toda la energía en los estribillos con la mano izquierda bien pareja.',
    tipDificil:
      'En Difícil brillá en las corcheas rock de la mano izquierda, bajá la tensión en el puente y explotás en octavas para el final.'
  })
];
