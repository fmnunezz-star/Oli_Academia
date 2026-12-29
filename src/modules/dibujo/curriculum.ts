import type {
  DrawingLesson,
  DrawingLevel,
  DrawingProfile,
  DrawingStyleLine,
  DrawingStyleLineId
} from './types';
import {
  ANIME_ANIMALES_LESSONS,
  ANIME_CARAS_LESSONS,
  ANIME_CHIBI_LESSONS,
  ANIME_CUERPO_LESSONS,
  ANIME_ESCENAS_LESSONS,
  ANIME_EXPRESIONES_LESSONS,
  ANIME_FANTASIA_LESSONS,
  ANIME_OBJETOS_LESSONS,
  ANIME_PELOS_LESSONS,
  ANIME_ROPA_LESSONS
} from './lessons/animeLine';
import { PRINCESS_STORYBOOK_LESSONS } from './lessons/princessStorybook';
import {
  REALISMO_BASE_LESSONS,
  REALISMO_CABEZA_LESSONS,
  REALISMO_RASGOS_LESSONS
} from './lessons/realismoLine';
import {
  ROBLOX_ACCESSORY_LESSONS,
  ROBLOX_AVATAR_LESSONS,
  ROBLOX_BOY_LESSONS,
  ROBLOX_DUO_LESSONS,
  ROBLOX_FACE_LESSONS,
  ROBLOX_HAIR_LESSONS,
  ROBLOX_MANNEQUIN_LESSONS,
  ROBLOX_OUTFIT_LESSONS,
  ROBLOX_PET_LESSONS,
  ROBLOX_SCENE_LESSONS
} from './lessons/robloxLine';
import { P1_UPCOMING_VARIANTS } from './variants/p1Variants';
import { P2_UPCOMING_VARIANTS } from './variants/p2Variants';
import { P3_UPCOMING_VARIANTS } from './variants/p3Variants';
import { R1_UPCOMING_VARIANTS } from './variants/r1Variants';
import { R2_UPCOMING_VARIANTS } from './variants/r2Variants';
import { R3_EXTRA_UPCOMING_VARIANTS } from './variants/r3ExtraVariants';
import { R4_UPCOMING_VARIANTS } from './variants/r4Variants';
import { R5_UPCOMING_VARIANTS } from './variants/r5Variants';
import { R6_UPCOMING_VARIANTS } from './variants/r6Variants';
import { R7_UPCOMING_VARIANTS } from './variants/r7Variants';
import { R8_UPCOMING_VARIANTS } from './variants/r8Variants';
import { R9_UPCOMING_VARIANTS } from './variants/r9Variants';
import { R10_UPCOMING_VARIANTS } from './variants/r10Variants';

/**
 * Líneas de estilo de Oli Dibuja.
 * Arquitectura modular pensada para ir sumando nuevas líneas (Roblox, Realismo, Kawaii, etc.)
 * manteniendo cada estilo 100% consistente e ilustrado paso a paso.
 */
export const DRAWING_STYLE_LINES: DrawingStyleLine[] = [
  {
    id: 'anime',
    codePrefix: 'A',
    title: 'Línea Anime',
    shortTitle: 'Anime',
    subtitle: 'Caras, expresiones, pelos, poses, animales, ropa, chibis, fantasía, objetos y escenas anime',
    emoji: '🌸',
    status: 'active',
    gradient: 'from-pink-500/20 via-fuchsia-500/15 to-amber-300/20',
    accentBorder: 'border-pink-400/55',
    coverImage: './images/dibujo/anime/rostro-frontal-paso-30.webp',
    stepLegend: ['1–6. Guías celestes', '7–24. Boceto y tinta', '25–30. Color anime']
  },
  {
    id: 'princesas',
    codePrefix: 'P',
    title: 'Línea Princesas',
    shortTitle: 'Princesas',
    subtitle: 'Dibujos de cuento en acuarela pastel: princesas, vestidos, coronas, peinados, mascotas, carruajes, hadas, merienda, jardines y escenas',
    emoji: '👑',
    status: 'active',
    gradient: 'from-purple-500/20 via-pink-400/15 to-amber-300/20',
    accentBorder: 'border-purple-400/50',
    coverImage: './images/dibujo/cuentos/princesa-estrellas-paso-30.webp',
    stepLegend: ['1–6. Guías', '7–24. Boceto y tinta', '25–30. Acuarela pastel']
  },
  {
    id: 'roblox',
    codePrefix: 'B',
    title: 'Línea Roblox',
    shortTitle: 'Roblox',
    subtitle: 'Maniquíes, avatares femeninos y masculinos, caras, peinados, ropa, accesorios, mascotas, dúos y mundos Roblox',
    emoji: '🎮',
    status: 'active',
    gradient: 'from-sky-500/20 via-pink-400/15 to-violet-500/20',
    accentBorder: 'border-sky-400/50',
    coverImage: './images/dibujo/roblox/conejita-soft-rosa-paso-30.webp',
    stepLegend: ['1–6. Guías celestes', '7–24. Boceto y tinta', '25–30. Color pastel']
  },
  {
    id: 'realismo',
    codePrefix: 'R',
    title: 'Línea Realismo',
    shortTitle: 'Realismo',
    subtitle: 'Estructura geométrica, rasgos faciales, cabeza Loomis, luces y sombras a grafito paso a paso',
    emoji: '✏️',
    status: 'active',
    gradient: 'from-sky-500/20 via-indigo-400/15 to-violet-500/20',
    accentBorder: 'border-sky-400/50',
    coverImage: './images/dibujo/realismo/esfera-luz-sombra-paso-30.webp',
    stepLegend: ['1–6. Guías celestes', '7–24. Boceto y grafito', '25–30. Luz y sombra']
  }
];

export const DRAWING_LEVELS: DrawingLevel[] = [
  {
    id: 'nivel-anime-caras',
    code: 'A1',
    styleLine: 'anime',
    number: 1,
    title: 'Solo Caras y Ojos',
    subtitle: 'Rostro frontal, ojos cristalinos con destellos y vista en 3/4 con proporciones anime',
    emoji: '🎀',
    category: 'anime-caras',
    gradient: 'from-pink-500/20 via-rose-400/15 to-amber-300/15',
    accentBorder: 'border-pink-400/45',
    badgeTitle: 'Maestra de Rostros Anime',
    badgeEmoji: '🎀',
    coverImage: './images/dibujo/anime/rostro-frontal-paso-30.webp',
    lessons: ANIME_CARAS_LESSONS
  },
  {
    id: 'nivel-anime-expresiones',
    code: 'A2',
    styleLine: 'anime',
    number: 2,
    title: 'Caras y Expresiones',
    subtitle: 'Sonrisa pícara, mirada llena de estrellitas y cara cómica de sorpresa',
    emoji: '✨',
    category: 'anime-expresiones',
    gradient: 'from-fuchsia-500/20 via-pink-400/15 to-purple-400/15',
    accentBorder: 'border-fuchsia-400/45',
    badgeTitle: 'Reina de Expresiones',
    badgeEmoji: '✨',
    coverImage: './images/dibujo/anime/mirada-estrellitas-paso-30.webp',
    lessons: ANIME_EXPRESIONES_LESSONS
  },
  {
    id: 'nivel-anime-pelos',
    code: 'A3',
    styleLine: 'anime',
    number: 3,
    title: 'Pelos y Peinados Anime',
    subtitle: 'Bob al viento, coletas gemelas, pelo largo con trenza y rodetes dobles con flequillo',
    emoji: '💇‍♀️',
    category: 'anime-pelos',
    gradient: 'from-violet-500/20 via-fuchsia-400/15 to-sky-400/15',
    accentBorder: 'border-violet-400/45',
    badgeTitle: 'Estilista Anime',
    badgeEmoji: '💇‍♀️',
    coverImage: './images/dibujo/anime/coletas-gemelas-paso-30.webp',
    lessons: ANIME_PELOS_LESSONS
  },
  {
    id: 'nivel-anime-cuerpo',
    code: 'A4',
    styleLine: 'anime',
    number: 4,
    title: 'Cuerpo Entero y Posturas',
    subtitle: 'Chicas anime de cuerpo entero: de pie con signo de paz, saltando, sentada y con vestido',
    emoji: '💃',
    category: 'anime-cuerpo',
    gradient: 'from-amber-400/20 via-pink-400/15 to-purple-500/15',
    accentBorder: 'border-amber-400/45',
    badgeTitle: 'Directora de Poses',
    badgeEmoji: '💃',
    coverImage: './images/dibujo/anime/uniforme-paz-paso-30.webp',
    lessons: ANIME_CUERPO_LESSONS
  },
  {
    id: 'nivel-anime-animales',
    code: 'A5',
    styleLine: 'anime',
    number: 5,
    title: 'Animales Anime',
    subtitle: 'Gatito con cascabel, perrito gigante esponjoso, conejito con flor y escena abrazando a su mascota',
    emoji: '🐾',
    category: 'anime-animales',
    gradient: 'from-emerald-400/20 via-teal-400/15 to-sky-400/15',
    accentBorder: 'border-emerald-400/45',
    badgeTitle: 'Amiga de Animales Anime',
    badgeEmoji: '🐾',
    coverImage: './images/dibujo/anime/gatito-anime-paso-30.webp',
    lessons: ANIME_ANIMALES_LESSONS
  },
  {
    id: 'nivel-anime-ropa',
    code: 'A6',
    styleLine: 'anime',
    number: 6,
    title: 'Ropa y Outfits Anime',
    subtitle: 'Vestidos de princesa, uniformes, kimonos, buzos y trajes mágicos para vestir tus personajes',
    emoji: '👗',
    category: 'anime-ropa',
    gradient: 'from-rose-400/20 via-pink-400/15 to-amber-300/15',
    accentBorder: 'border-rose-400/45',
    badgeTitle: 'Diseñadora Anime',
    badgeEmoji: '👗',
    coverImage: './images/dibujo/anime/vestido-princesa-mono-paso-30.webp',
    lessons: ANIME_ROPA_LESSONS
  },
  {
    id: 'nivel-anime-chibi',
    code: 'A7',
    styleLine: 'anime',
    number: 7,
    title: 'Chibis Adorables',
    subtitle: 'Personajitos mini de cabeza grande en poses tiernas con nubes, cupcakes y ositos',
    emoji: '🧸',
    category: 'anime-chibi',
    gradient: 'from-orange-400/20 via-amber-300/15 to-pink-400/15',
    accentBorder: 'border-orange-400/45',
    badgeTitle: 'Maestra Chibi',
    badgeEmoji: '🧸',
    coverImage: './images/dibujo/anime/chibi-saludo-sueter-celeste-paso-30.webp',
    lessons: ANIME_CHIBI_LESSONS
  },
  {
    id: 'nivel-anime-fantasia',
    code: 'A8',
    styleLine: 'anime',
    number: 8,
    title: 'Fantasía y Magia',
    subtitle: 'Hadas, brujitas dulces, sirenas, unicornios, dragones bebé y guardianas de la luna',
    emoji: '🧚',
    category: 'anime-fantasia',
    gradient: 'from-indigo-500/20 via-purple-400/15 to-fuchsia-400/15',
    accentBorder: 'border-indigo-400/45',
    badgeTitle: 'Guardiana Mágica',
    badgeEmoji: '🧚',
    coverImage: './images/dibujo/anime/hada-bosque-alas-cristal-paso-30.webp',
    lessons: ANIME_FANTASIA_LESSONS
  },
  {
    id: 'nivel-anime-objetos',
    code: 'A9',
    styleLine: 'anime',
    number: 9,
    title: 'Accesorios y Objetos Cute',
    subtitle: 'Mochilas, varitas, cupcakes, diarios, pociones y detalles mágicos para completar tus láminas',
    emoji: '🧁',
    category: 'anime-objetos',
    gradient: 'from-cyan-400/20 via-sky-400/15 to-pink-300/15',
    accentBorder: 'border-cyan-400/45',
    badgeTitle: 'Creadora de Detalles',
    badgeEmoji: '🧁',
    coverImage: './images/dibujo/anime/mochila-escolar-llavero-paso-30.webp',
    lessons: ANIME_OBJETOS_LESSONS
  },
  {
    id: 'nivel-anime-escenas',
    code: 'A10',
    styleLine: 'anime',
    number: 10,
    title: 'Escenas y Fondos Anime',
    subtitle: 'Picnics bajo cerezos, ventanas al atardecer, casitas del árbol y paisajes de ensueño',
    emoji: '🌸',
    category: 'anime-escenas',
    gradient: 'from-teal-400/20 via-emerald-300/15 to-sky-400/15',
    accentBorder: 'border-teal-400/45',
    badgeTitle: 'Ilustradora de Mundos',
    badgeEmoji: '🌸',
    coverImage: './images/dibujo/anime/picnic-cerezos-anime-paso-30.webp',
    lessons: ANIME_ESCENAS_LESSONS
  },
  {
    id: 'nivel-cuentos',
    code: 'P1',
    styleLine: 'princesas',
    number: 11,
    title: 'Cuento de Princesas',
    subtitle: 'Dibujos de cuento en acuarela pastel paso a paso: princesas, gatitos reales, castillo, hada y unicornio',
    emoji: '👑',
    category: 'princesas',
    gradient: 'from-pink-500/20 via-purple-400/15 to-amber-300/20',
    accentBorder: 'border-pink-400/50',
    badgeTitle: 'Princesa Ilustradora',
    badgeEmoji: '👑',
    coverImage: './images/dibujo/cuentos/princesa-estrellas-paso-30.webp',
    lessons: PRINCESS_STORYBOOK_LESSONS,
    upcomingVariants: P1_UPCOMING_VARIANTS
  },
  {
    id: 'nivel-princesas-vestidos',
    code: 'P2',
    styleLine: 'princesas',
    number: 12,
    title: 'Vestidos de Gala',
    subtitle: 'Vestidos acampanados, capas reales, mangas globo, tutús y faldas de pétalos en acuarela pastel',
    emoji: '👗',
    category: 'princesas-vestidos',
    gradient: 'from-rose-400/20 via-pink-400/15 to-purple-300/15',
    accentBorder: 'border-rose-400/45',
    badgeTitle: 'Modista Real',
    badgeEmoji: '👗',
    lessons: [],
    upcomingVariants: P2_UPCOMING_VARIANTS
  },
  {
    id: 'nivel-princesas-coronas',
    code: 'P3',
    styleLine: 'princesas',
    number: 13,
    title: 'Coronas, Tiaras y Joyas',
    subtitle: 'Tiaras doradas, cetros, varitas, zapatillas de cristal, collares y espejos encantados',
    emoji: '💎',
    category: 'princesas-coronas',
    gradient: 'from-amber-400/20 via-yellow-300/15 to-pink-300/15',
    accentBorder: 'border-amber-400/45',
    badgeTitle: 'Orfebre del Reino',
    badgeEmoji: '💎',
    lessons: [],
    upcomingVariants: P3_UPCOMING_VARIANTS
  },
  {
    id: 'nivel-princesas-peinados',
    code: 'P4',
    styleLine: 'princesas',
    number: 14,
    title: 'Peinados Reales',
    subtitle: 'Trenzas con flores, rodetes altos, ondas de cuento, lazos de seda y hebillas con perlas',
    emoji: '🎀',
    category: 'princesas-peinados',
    gradient: 'from-fuchsia-400/20 via-pink-400/15 to-violet-300/15',
    accentBorder: 'border-fuchsia-400/45',
    badgeTitle: 'Estilista Real',
    badgeEmoji: '🎀',
    lessons: []
  },
  {
    id: 'nivel-princesas-mascotas',
    code: 'P5',
    styleLine: 'princesas',
    number: 15,
    title: 'Mascotas de Palacio',
    subtitle: 'Cisne, conejito, perrito, cervatillo, zorrito, búho, pony, dragoncito y patito con corona',
    emoji: '🐾',
    category: 'princesas-mascotas',
    gradient: 'from-emerald-400/20 via-teal-300/15 to-sky-300/15',
    accentBorder: 'border-emerald-400/45',
    badgeTitle: 'Cuidadora de Palacio',
    badgeEmoji: '🐾',
    lessons: []
  },
  {
    id: 'nivel-princesas-carruajes',
    code: 'P6',
    styleLine: 'princesas',
    number: 16,
    title: 'Carruajes y Castillos',
    subtitle: 'Carruaje calabaza, palacios en nubes, torres de cristal, puentes, portones y fuentes reales',
    emoji: '🏰',
    category: 'princesas-carruajes',
    gradient: 'from-violet-400/20 via-purple-400/15 to-indigo-300/15',
    accentBorder: 'border-violet-400/45',
    badgeTitle: 'Arquitecta de Cuento',
    badgeEmoji: '🏰',
    lessons: []
  },
  {
    id: 'nivel-princesas-hadas',
    code: 'P7',
    styleLine: 'princesas',
    number: 17,
    title: 'Hadas y Sirenas',
    subtitle: 'Hadas de luna y girasol, sirenas de cristal, príncipes y princesas de nieve, aurora y arcoíris',
    emoji: '🧚',
    category: 'princesas-hadas',
    gradient: 'from-cyan-400/20 via-sky-400/15 to-purple-300/15',
    accentBorder: 'border-cyan-400/45',
    badgeTitle: 'Amiga de Hadas',
    badgeEmoji: '🧚',
    lessons: []
  },
  {
    id: 'nivel-princesas-merienda',
    code: 'P8',
    styleLine: 'princesas',
    number: 18,
    title: 'Merienda y Fiesta Real',
    subtitle: 'Teteras florales, tortas de pisos, macarons, cupcakes con corona, galletitas y regalos con moño',
    emoji: '🧁',
    category: 'princesas-merienda',
    gradient: 'from-pink-400/20 via-rose-300/15 to-amber-300/15',
    accentBorder: 'border-pink-400/45',
    badgeTitle: 'Pastelera Real',
    badgeEmoji: '🧁',
    lessons: []
  },
  {
    id: 'nivel-princesas-jardines',
    code: 'P9',
    styleLine: 'princesas',
    number: 19,
    title: 'Jardines Encantados',
    subtitle: 'Arcos de rosas, columpios con glicinas, estanques con faroles, casitas hongo y puentes de cerezo',
    emoji: '🌸',
    category: 'princesas-jardines',
    gradient: 'from-teal-400/20 via-emerald-300/15 to-pink-300/15',
    accentBorder: 'border-teal-400/45',
    badgeTitle: 'Jardinera Mágica',
    badgeEmoji: '🌸',
    lessons: []
  },
  {
    id: 'nivel-princesas-escenas',
    code: 'P10',
    styleLine: 'princesas',
    number: 20,
    title: 'Escenas de Cuento',
    subtitle: 'Baile real, lectura en la torre, picnic con unicornio, deseos bajo estrellas y tardes de té',
    emoji: '✨',
    category: 'princesas-escenas',
    gradient: 'from-indigo-400/20 via-purple-400/15 to-amber-300/20',
    accentBorder: 'border-indigo-400/45',
    badgeTitle: 'Narradora de Sueños',
    badgeEmoji: '✨',
    lessons: []
  },
  {
    id: 'nivel-roblox-maniquies',
    code: 'B1',
    styleLine: 'roblox',
    number: 21,
    title: 'Maniquíes Roblox',
    subtitle: 'Formas base del cuerpo en 10 posturas diferentes con líneas guía para diseñar tus propios avatares',
    emoji: '🧍‍♀️',
    category: 'roblox-maniquies',
    gradient: 'from-slate-400/20 via-purple-400/15 to-pink-300/15',
    accentBorder: 'border-violet-300/45',
    badgeTitle: 'Maestra de Poses Roblox',
    badgeEmoji: '🧍‍♀️',
    coverImage: './images/dibujo/roblox/maniqui-de-pie-frontal-clasica-paso-30.webp',
    lessons: ROBLOX_MANNEQUIN_LESSONS
  },
  {
    id: 'nivel-roblox-avatares',
    code: 'B2',
    styleLine: 'roblox',
    number: 22,
    title: 'Avatares Femeninos',
    subtitle: 'Avatares femeninos estilo Roblox: softies, punk, invierno, preppy, gamer, Y2K, hada y princesa galaxia',
    emoji: '🎀',
    category: 'roblox-avatares',
    gradient: 'from-sky-400/20 via-pink-400/15 to-violet-400/15',
    accentBorder: 'border-sky-400/45',
    badgeTitle: 'Creadora de Avatares',
    badgeEmoji: '🎀',
    coverImage: './images/dibujo/roblox/conejita-soft-rosa-paso-30.webp',
    lessons: ROBLOX_AVATAR_LESSONS
  },
  {
    id: 'nivel-roblox-caras',
    code: 'B3',
    styleLine: 'roblox',
    number: 23,
    title: 'Caras y Expresiones Roblox',
    subtitle: 'Cabezas cilíndricas estilo Roblox con ojos anime brillantes, guiños, puchero, lentes y más',
    emoji: '😊',
    category: 'roblox-caras',
    gradient: 'from-pink-500/20 via-rose-400/15 to-amber-300/15',
    accentBorder: 'border-pink-400/45',
    badgeTitle: 'Maestra de Caritas Roblox',
    badgeEmoji: '😊',
    coverImage: './images/dibujo/roblox/cara-sonrisa-brillante-paso-30.webp',
    lessons: ROBLOX_FACE_LESSONS
  },
  {
    id: 'nivel-roblox-peinados',
    code: 'B4',
    styleLine: 'roblox',
    number: 24,
    title: 'Peinados Roblox',
    subtitle: 'Coletas gemelas, ondas sirena, bob con vincha, rodetes altos, trenzas y pelo bicolor',
    emoji: '💇‍♀️',
    category: 'roblox-peinados',
    gradient: 'from-violet-500/20 via-fuchsia-400/15 to-sky-400/15',
    accentBorder: 'border-violet-400/45',
    badgeTitle: 'Estilista Roblox',
    badgeEmoji: '💇‍♀️',
    coverImage: './images/dibujo/roblox/peinado-coletas-gemelas-altas-paso-30.webp',
    lessons: ROBLOX_HAIR_LESSONS
  },
  {
    id: 'nivel-roblox-ropa',
    code: 'B5',
    styleLine: 'roblox',
    number: 25,
    title: 'Ropa y Outfits Roblox',
    subtitle: 'Buzos oversize, uniformes, vestidos coquette, conjuntos Y2K, kimonos pastel y pijamas',
    emoji: '👗',
    category: 'roblox-ropa',
    gradient: 'from-rose-400/20 via-pink-400/15 to-amber-300/15',
    accentBorder: 'border-rose-400/45',
    badgeTitle: 'Diseñadora Roblox',
    badgeEmoji: '👗',
    coverImage: './images/dibujo/roblox/outfit-buzo-oversize-pastel-paso-30.webp',
    lessons: ROBLOX_OUTFIT_LESSONS
  },
  {
    id: 'nivel-roblox-accesorios',
    code: 'B6',
    styleLine: 'roblox',
    number: 26,
    title: 'Accesorios y Gorros Roblox',
    subtitle: 'Orejas de conejo, auriculares de gatito, boinas, mochilas osito, carteras estrella y alas',
    emoji: '🧢',
    category: 'roblox-accesorios',
    gradient: 'from-cyan-400/20 via-sky-400/15 to-pink-300/15',
    accentBorder: 'border-cyan-400/45',
    badgeTitle: 'Coleccionista UGC',
    badgeEmoji: '🧢',
    coverImage: './images/dibujo/roblox/accesorio-orejas-conejo-lazos-paso-30.webp',
    lessons: ROBLOX_ACCESSORY_LESSONS
  },
  {
    id: 'nivel-roblox-chicos',
    code: 'B7',
    styleLine: 'roblox',
    number: 27,
    title: 'Avatares Masculinos Roblox',
    subtitle: 'Skater, gamer hoodie, soft boy, ninja kawaii, astronauta, invierno, Y2K y príncipe estelar',
    emoji: '👦',
    category: 'roblox-chicos',
    gradient: 'from-blue-500/20 via-sky-400/15 to-indigo-400/15',
    accentBorder: 'border-blue-400/45',
    badgeTitle: 'Creadora de Personajes',
    badgeEmoji: '👦',
    coverImage: './images/dibujo/roblox/chico-skater-gorra-tabla-paso-30.webp',
    lessons: ROBLOX_BOY_LESSONS
  },
  {
    id: 'nivel-roblox-mascotas',
    code: 'B8',
    styleLine: 'roblox',
    number: 28,
    title: 'Mascotas Roblox',
    subtitle: 'Shiba, gatito calico, conejito, unicornio bebé, dragón pastel, panda rojo y axolotl rosado',
    emoji: '🐾',
    category: 'roblox-mascotas',
    gradient: 'from-emerald-400/20 via-teal-400/15 to-sky-400/15',
    accentBorder: 'border-emerald-400/45',
    badgeTitle: 'Amiga de Mascotas',
    badgeEmoji: '🐾',
    coverImage: './images/dibujo/roblox/mascota-shiba-sonriente-panuelo-paso-30.webp',
    lessons: ROBLOX_PET_LESSONS
  },
  {
    id: 'nivel-roblox-duos',
    code: 'B9',
    styleLine: 'roblox',
    number: 29,
    title: 'Avatares Dúo y Poses Juntas',
    subtitle: 'Escenas de dos amigas Roblox: paz, abrazo, paraguas, patines, lectura, salto doble y mascotas',
    emoji: '👯‍♀️',
    category: 'roblox-duos',
    gradient: 'from-fuchsia-500/20 via-pink-400/15 to-purple-400/15',
    accentBorder: 'border-fuchsia-400/45',
    badgeTitle: 'Dúo Dinámico',
    badgeEmoji: '👯‍♀️',
    coverImage: './images/dibujo/roblox/duo-amigas-signo-paz-paso-30.webp',
    lessons: ROBLOX_DUO_LESSONS
  },
  {
    id: 'nivel-roblox-escenas',
    code: 'B10',
    styleLine: 'roblox',
    number: 30,
    title: 'Escenas y Mundos Roblox',
    subtitle: 'Casita pastel, obby de colores, cuarto gamer, café de gatitos, playa, escuela mágica y feria',
    emoji: '🏡',
    category: 'roblox-escenas',
    gradient: 'from-teal-400/20 via-emerald-300/15 to-sky-400/15',
    accentBorder: 'border-teal-400/45',
    badgeTitle: 'Arquitecta de Mundos',
    badgeEmoji: '🏡',
    coverImage: './images/dibujo/roblox/escena-casita-pastel-jardin-paso-30.webp',
    lessons: ROBLOX_SCENE_LESSONS
  },
  {
    id: 'nivel-realismo-base',
    code: 'R1',
    styleLine: 'realismo',
    number: 31,
    title: 'Estructura y Base Tonal',
    subtitle: 'Formas geométricas, escala HB a 6B, pliegues y bloques Loomis y de mano',
    emoji: '⚪',
    category: 'realismo-base',
    gradient: 'from-slate-500/20 via-sky-500/15 to-indigo-400/15',
    accentBorder: 'border-slate-400/45',
    badgeTitle: 'Maestra de Sombras',
    badgeEmoji: '⚪',
    coverImage: './images/dibujo/realismo/esfera-luz-sombra-paso-30.webp',
    lessons: REALISMO_BASE_LESSONS,
    upcomingVariants: R1_UPCOMING_VARIANTS
  },
  {
    id: 'nivel-realismo-rasgos',
    code: 'R2',
    styleLine: 'realismo',
    number: 32,
    title: 'Rasgos Faciales Realistas',
    subtitle: 'Ojos, nariz por planos, labios con volumen, oreja anatómica y cejas a grafito',
    emoji: '👁️',
    category: 'realismo-rasgos',
    gradient: 'from-sky-500/20 via-slate-400/15 to-blue-400/15',
    accentBorder: 'border-sky-400/45',
    badgeTitle: 'Detalle Anatómico',
    badgeEmoji: '👁️',
    coverImage: './images/dibujo/realismo/ojo-frontal-detallado-paso-30.webp',
    lessons: REALISMO_RASGOS_LESSONS,
    upcomingVariants: R2_UPCOMING_VARIANTS
  },
  {
    id: 'nivel-realismo-cabeza',
    code: 'R3',
    styleLine: 'realismo',
    number: 33,
    title: 'Cabeza y Claroscuro',
    subtitle: 'Ángulos Loomis, inclinaciones, luz Rembrandt, contraluz y sonrisa realista',
    emoji: '🗿',
    category: 'realismo-cabeza',
    gradient: 'from-indigo-500/20 via-slate-400/15 to-violet-400/15',
    accentBorder: 'border-indigo-400/45',
    badgeTitle: 'Escultora de Luz',
    badgeEmoji: '🗿',
    coverImage: './images/dibujo/realismo/loomis-tres-cuartos-paso-30.webp',
    lessons: REALISMO_CABEZA_LESSONS,
    upcomingVariants: R3_EXTRA_UPCOMING_VARIANTS
  },
  {
    id: 'nivel-realismo-cabello',
    code: 'R4',
    styleLine: 'realismo',
    number: 34,
    title: 'Cabello Realista',
    subtitle: 'Banda de brillo, ondas, rulos 3D, trenza, coleta y mechones con profundidad',
    emoji: '💇‍♀️',
    category: 'realismo-cabello',
    gradient: 'from-slate-500/20 via-violet-400/15 to-indigo-400/15',
    accentBorder: 'border-violet-400/45',
    badgeTitle: 'Texturas de Cabello',
    badgeEmoji: '💇‍♀️',
    lessons: [],
    upcomingVariants: R4_UPCOMING_VARIANTS
  },
  {
    id: 'nivel-realismo-manos',
    code: 'R5',
    styleLine: 'realismo',
    number: 35,
    title: 'Manos y Posturas',
    subtitle: 'Manos abiertas, en escorzo, sosteniendo objetos y gestos expresivos en grafito',
    emoji: '✋',
    category: 'realismo-manos',
    gradient: 'from-cyan-500/20 via-slate-400/15 to-sky-400/15',
    accentBorder: 'border-cyan-400/45',
    badgeTitle: 'Dominio de Manos',
    badgeEmoji: '✋',
    lessons: [],
    upcomingVariants: R5_UPCOMING_VARIANTS
  },
  {
    id: 'nivel-realismo-botanica',
    code: 'R6',
    styleLine: 'realismo',
    number: 36,
    title: 'Flores y Botánica',
    subtitle: 'Rosa, tulipán, girasol, hojas con nervaduras y estudios naturales a lápiz',
    emoji: '🌹',
    category: 'realismo-botanica',
    gradient: 'from-emerald-500/20 via-teal-400/15 to-slate-400/15',
    accentBorder: 'border-emerald-400/45',
    badgeTitle: 'Ilustradora Botánica',
    badgeEmoji: '🌹',
    lessons: [],
    upcomingVariants: R6_UPCOMING_VARIANTS
  },
  {
    id: 'nivel-realismo-animales',
    code: 'R7',
    styleLine: 'realismo',
    number: 37,
    title: 'Animales Realistas',
    subtitle: 'Pelaje, plumas, miradas animales y retrato realista de fauna en grafito',
    emoji: '🦉',
    category: 'realismo-animales',
    gradient: 'from-amber-400/15 via-slate-400/15 to-stone-400/20',
    accentBorder: 'border-amber-400/40',
    badgeTitle: 'Cronista Natural',
    badgeEmoji: '🦉',
    lessons: [],
    upcomingVariants: R7_UPCOMING_VARIANTS
  },
  {
    id: 'nivel-realismo-bodegones',
    code: 'R8',
    styleLine: 'realismo',
    number: 38,
    title: 'Objetos y Bodegones',
    subtitle: 'Frutas, cerámica, vidrio, libros antiguos y reflejos clásicos de bodegón',
    emoji: '🍎',
    category: 'realismo-bodegones',
    gradient: 'from-slate-400/20 via-sky-400/15 to-zinc-400/15',
    accentBorder: 'border-sky-300/45',
    badgeTitle: 'Maestra de Bodegones',
    badgeEmoji: '🍎',
    lessons: [],
    upcomingVariants: R8_UPCOMING_VARIANTS
  },
  {
    id: 'nivel-realismo-paisajes',
    code: 'R9',
    styleLine: 'realismo',
    number: 39,
    title: 'Paisajes y Perspectiva',
    subtitle: 'Puntos de fuga, cabañas, montañas, bosques con niebla y cielos suaves',
    emoji: '🏔️',
    category: 'realismo-paisajes',
    gradient: 'from-blue-500/20 via-indigo-400/15 to-slate-400/15',
    accentBorder: 'border-blue-400/45',
    badgeTitle: 'Viajera del Horizonte',
    badgeEmoji: '🏔️',
    lessons: [],
    upcomingVariants: R9_UPCOMING_VARIANTS
  },
  {
    id: 'nivel-realismo-texturas',
    code: 'R10',
    styleLine: 'realismo',
    number: 40,
    title: 'Texturas y Retratos Finales',
    subtitle: 'Madera, piedra, gotas de agua, seda, metal cromado y retratos completos',
    emoji: '🎨',
    category: 'realismo-texturas',
    gradient: 'from-violet-500/20 via-indigo-400/15 to-slate-400/20',
    accentBorder: 'border-violet-400/45',
    badgeTitle: 'Artista Realista',
    badgeEmoji: '🎨',
    lessons: [],
    upcomingVariants: R10_UPCOMING_VARIANTS
  }
];

export const ALL_DRAWING_LESSONS: DrawingLesson[] = DRAWING_LEVELS.flatMap((l) => l.lessons);

export function getStyleLineById(id: DrawingStyleLineId): DrawingStyleLine | undefined {
  return DRAWING_STYLE_LINES.find((line) => line.id === id);
}

export function getLevelsForStyleLine(styleLineId: DrawingStyleLineId): DrawingLevel[] {
  return DRAWING_LEVELS.filter((level) => level.styleLine === styleLineId);
}

export function getLessonsForStyleLine(styleLineId: DrawingStyleLineId): DrawingLesson[] {
  return getLevelsForStyleLine(styleLineId).flatMap((level) => level.lessons);
}

export function getDrawingLessonById(id: string): DrawingLesson | undefined {
  return ALL_DRAWING_LESSONS.find((lesson) => lesson.id === id);
}

export function getNextDrawingLesson(
  profile: DrawingProfile,
  styleLineId?: DrawingStyleLineId
): DrawingLesson {
  const pool = styleLineId ? getLessonsForStyleLine(styleLineId) : ALL_DRAWING_LESSONS;
  const effectivePool = pool.length > 0 ? pool : ALL_DRAWING_LESSONS;
  const next = effectivePool.find((lesson) => !profile.progress[lesson.id]);
  return next ?? effectivePool[0];
}

export function getFollowingLesson(currentLessonId: string): DrawingLesson | null {
  const current = getDrawingLessonById(currentLessonId);
  if (!current) return null;
  const level = DRAWING_LEVELS.find((l) => l.id === current.levelId);
  const pool = level ? getLessonsForStyleLine(level.styleLine) : ALL_DRAWING_LESSONS;
  const idx = pool.findIndex((l) => l.id === currentLessonId);
  if (idx === -1 || idx >= pool.length - 1) return null;
  return pool[idx + 1];
}
