import { createSongbookEntry, SongbookEntry } from './songbookHelper';
import {
  SUPER_MARIO_BPM,
  SUPER_MARIO_EASY_BPM,
  SUPER_MARIO_EASY_ITEMS,
  SUPER_MARIO_HARD_BPM,
  SUPER_MARIO_HARD_ITEMS,
  SUPER_MARIO_MEDIUM_ITEMS
} from './songs/funGames/superMario';
import {
  MINECRAFT_SWEDEN_BPM,
  MINECRAFT_SWEDEN_EASY_BPM,
  MINECRAFT_SWEDEN_EASY_ITEMS,
  MINECRAFT_SWEDEN_HARD_BPM,
  MINECRAFT_SWEDEN_HARD_ITEMS,
  MINECRAFT_SWEDEN_MEDIUM_ITEMS
} from './songs/funGames/minecraftSweden';
import {
  TETRIS_TEMA_BPM,
  TETRIS_TEMA_EASY_BPM,
  TETRIS_TEMA_EASY_ITEMS,
  TETRIS_TEMA_HARD_BPM,
  TETRIS_TEMA_HARD_ITEMS,
  TETRIS_TEMA_MEDIUM_ITEMS
} from './songs/funGames/tetrisTema';
import {
  ZELDA_LULLABY_BPM,
  ZELDA_LULLABY_EASY_BPM,
  ZELDA_LULLABY_EASY_ITEMS,
  ZELDA_LULLABY_HARD_BPM,
  ZELDA_LULLABY_HARD_ITEMS,
  ZELDA_LULLABY_MEDIUM_ITEMS
} from './songs/funGames/zeldaLullaby';
import {
  MEGALOVANIA_BPM,
  MEGALOVANIA_EASY_BPM,
  MEGALOVANIA_EASY_ITEMS,
  MEGALOVANIA_HARD_BPM,
  MEGALOVANIA_HARD_ITEMS,
  MEGALOVANIA_MEDIUM_ITEMS
} from './songs/funGames/megalovania';
import {
  GRAVITY_FALLS_BPM,
  GRAVITY_FALLS_EASY_BPM,
  GRAVITY_FALLS_EASY_ITEMS,
  GRAVITY_FALLS_HARD_BPM,
  GRAVITY_FALLS_HARD_ITEMS,
  GRAVITY_FALLS_MEDIUM_ITEMS
} from './songs/funGames/gravityFalls';
import {
  CUMPLEANOS_FELIZ_BPM,
  CUMPLEANOS_FELIZ_EASY_BPM,
  CUMPLEANOS_FELIZ_EASY_ITEMS,
  CUMPLEANOS_FELIZ_HARD_BPM,
  CUMPLEANOS_FELIZ_HARD_ITEMS,
  CUMPLEANOS_FELIZ_MEDIUM_ITEMS
} from './songs/funGames/cumpleanosFeliz';
import {
  ESTRELLITA_TWINKLE_BPM,
  ESTRELLITA_TWINKLE_EASY_BPM,
  ESTRELLITA_TWINKLE_EASY_ITEMS,
  ESTRELLITA_TWINKLE_HARD_BPM,
  ESTRELLITA_TWINKLE_HARD_ITEMS,
  ESTRELLITA_TWINKLE_MEDIUM_ITEMS
} from './songs/funGames/estrellitaTwinkle';
import {
  NOCHE_DE_PAZ_BPM,
  NOCHE_DE_PAZ_EASY_BPM,
  NOCHE_DE_PAZ_EASY_ITEMS,
  NOCHE_DE_PAZ_HARD_BPM,
  NOCHE_DE_PAZ_HARD_ITEMS,
  NOCHE_DE_PAZ_MEDIUM_ITEMS
} from './songs/funGames/nocheDePaz';
import {
  PANTERA_ROSA_BPM,
  PANTERA_ROSA_EASY_BPM,
  PANTERA_ROSA_EASY_ITEMS,
  PANTERA_ROSA_HARD_BPM,
  PANTERA_ROSA_HARD_ITEMS,
  PANTERA_ROSA_MEDIUM_ITEMS
} from './songs/funGames/panteraRosa';

export const FUN_GAMES_SONGBOOK: SongbookEntry[] = [
  // 1. Super Mario Bros (Tema Principal) — completo (78 compases en 4/4)
  createSongbookEntry({
    id: 'super-mario',
    title: 'Super Mario Bros (Tema Principal)',
    artist: 'Koji Kondo',
    genre: 'juegos-clasicos',
    emoji: '🍄',
    featured: true,
    description:
      'Versión completa del Ground Theme de Koji Kondo: Intro, Temas A/B/C, corte subterráneo, puente Power-Up, reprisas heroicas y fanfarria de victoria.',
    easyBpm: SUPER_MARIO_EASY_BPM,
    bpm: SUPER_MARIO_BPM,
    hardBpm: SUPER_MARIO_HARD_BPM,
    timeSignature: [4, 4],
    melody: SUPER_MARIO_MEDIUM_ITEMS,
    easyItems: SUPER_MARIO_EASY_ITEMS,
    mediumItems: SUPER_MARIO_MEDIUM_ITEMS,
    hardItems: SUPER_MARIO_HARD_ITEMS,
    tipFacil:
      'Divertite con los saltitos de la intro (Mi-Mi-Mi-Do-Mi-Sol-Sol): ¡tocá cortito y con energía hasta la fanfarria final!',
    tipMedio:
      'Cuidá los cromatismos (Sib, Fa#, Mib) en el Tema B y en el corte subterráneo para conservar el auténtico sabor retro.',
    tipDificil:
      'Mantené la izquierda ligera y rebotona mientras doblás en octavas las reprisas y atacás la fanfarria de la bandera.'
  }),

  // 2. Sweden (Minecraft Calm 3) — completo en Re mayor (60 compases en 4/4)
  createSongbookEntry({
    id: 'minecraft-sweden',
    title: 'Sweden (Minecraft Calm)',
    artist: 'C418',
    genre: 'juegos-clasicos',
    emoji: '⛏️',
    featured: true,
    description:
      'Versión completa en Re mayor original de C418: amanecer minimalista, voces en expansión, olas armónicas, pausa serena, clímax luminoso y coda al atardecer.',
    easyBpm: MINECRAFT_SWEDEN_EASY_BPM,
    bpm: MINECRAFT_SWEDEN_BPM,
    hardBpm: MINECRAFT_SWEDEN_HARD_BPM,
    timeSignature: [4, 4],
    melody: MINECRAFT_SWEDEN_MEDIUM_ITEMS,
    easyItems: MINECRAFT_SWEDEN_EASY_ITEMS,
    mediumItems: MINECRAFT_SWEDEN_MEDIUM_ITEMS,
    hardItems: MINECRAFT_SWEDEN_HARD_ITEMS,
    tipFacil:
      'Respirá hondo y dejá que cada nota de Re mayor (Fa# y Do#) flote suave y redondita, como mirando el amanecer.',
    tipMedio:
      'Acompañá con quintas abiertas bien parejas en la mano izquierda y escuchá cómo crece cada ola armónica.',
    tipDificil:
      'Sostené el pedal con delicadeza para fundir las voces internas y abrí el clímax central antes de apagarte en la coda.'
  }),

  // 3. Tetris (Korobeiniki) — completo en La menor (80 compases en 4/4)
  createSongbookEntry({
    id: 'tetris-tema',
    title: 'Tetris (Korobeiniki)',
    artist: 'Tradicional / Game Boy',
    genre: 'juegos-clasicos',
    emoji: '🧱',
    description:
      'Arreglo completo de Korobeiniki en La menor: Intro, Temas A1/A2 y B1/B2, desarrollo ascendente, reprisas en octavas y gran finale ruso.',
    easyBpm: TETRIS_TEMA_EASY_BPM,
    bpm: TETRIS_TEMA_BPM,
    hardBpm: TETRIS_TEMA_HARD_BPM,
    timeSignature: [4, 4],
    melody: TETRIS_TEMA_MEDIUM_ITEMS,
    easyItems: TETRIS_TEMA_EASY_ITEMS,
    mediumItems: TETRIS_TEMA_MEDIUM_ITEMS,
    hardItems: TETRIS_TEMA_HARD_ITEMS,
    tipFacil:
      'Aprovechá el contraste entre el Tema A saltarino y las blancas cantadas del Tema B, manteniendo el pulso firme.',
    tipMedio:
      'Ojo con el Sol sostenido en los acordes de Mi mayor (E7): le da todo el empuje folclórico ruso a la pieza.',
    tipDificil:
      'La izquierda marca el pulso de marcha mientras la derecha sube por el desarrollo y explota en el Finale en octavas.'
  }),

  // 4. Zelda's Lullaby — completo en Sol mayor (84 compases en 3/4)
  createSongbookEntry({
    id: 'zelda-lullaby',
    title: "Zelda's Lullaby",
    artist: 'Koji Kondo',
    genre: 'juegos-clasicos',
    emoji: '🗡️',
    description:
      'Vals completo en Sol mayor (3/4): intro de arpa, Tema A, Tema B lírico, interludio modulante a La mayor, reprisa orquestal, eco y coda soñadora.',
    easyBpm: ZELDA_LULLABY_EASY_BPM,
    bpm: ZELDA_LULLABY_BPM,
    hardBpm: ZELDA_LULLABY_HARD_BPM,
    timeSignature: [3, 4],
    keySignature: 'G',
    easyKeySignature: 'G',
    melody: ZELDA_LULLABY_MEDIUM_ITEMS,
    easyItems: ZELDA_LULLABY_EASY_ITEMS,
    mediumItems: ZELDA_LULLABY_MEDIUM_ITEMS,
    hardItems: ZELDA_LULLABY_HARD_ITEMS,
    tipFacil:
      'Contá "un-dos-tres" como un vals encantado: las notas largas de dos tiempos son el corazón de la canción.',
    tipMedio:
      'Respetá el cambio de armadura al pasar por el interludio modulante a La mayor (Do# y Sol#) antes de volver a Sol.',
    tipDificil:
      'Tocá los arpegios como un arpa luminosa y hacé cantar la reprisa orquestal en octavas antes de desvanecerte en la coda.'
  }),

  // 5. Megalovania — completo en Re menor (84 compases en 4/4)
  createSongbookEntry({
    id: 'undertale-megalovania',
    title: 'Megalovania',
    artist: 'Toby Fox · Undertale',
    genre: 'juegos-clasicos',
    emoji: '💀',
    featured: true,
    description:
      'Arreglo completo de concierto en Re menor: build-up del riff, Temas A1/A2 y B1/B2, puente cromático estilo synth, clímax en octavas y final de jefe.',
    easyBpm: MEGALOVANIA_EASY_BPM,
    bpm: MEGALOVANIA_BPM,
    hardBpm: MEGALOVANIA_HARD_BPM,
    timeSignature: [4, 4],
    melody: MEGALOVANIA_MEDIUM_ITEMS,
    easyItems: MEGALOVANIA_EASY_ITEMS,
    mediumItems: MEGALOVANIA_MEDIUM_ITEMS,
    hardItems: MEGALOVANIA_HARD_ITEMS,
    tipFacil:
      'Dominá primero las 10 notas del riff en Re: una vez que te sale parejo, vas a disfrutar cada cambio a Do, Si y Sib.',
    tipMedio:
      'Marcá bien el descenso cromático del bajo (Re -> Do -> Si -> Sib) y mantené la articulación picadita y precisa.',
    tipDificil:
      'Tocá el puente cromático con muñeca relajada para reservar energía hasta los clímax pesados en octavas completas.'
  }),

  // 6. Gravity Falls (Intro extendida) — completo en Re menor (64 compases en 4/4)
  createSongbookEntry({
    id: 'gravity-falls',
    title: 'Gravity Falls (Intro)',
    artist: 'Brad Breeck',
    genre: 'juegos-clasicos',
    emoji: '🌲',
    featured: true,
    description:
      'Versión completa extendida en Re menor: intro misteriosa en arpegios, Temas A1/A2, hook rítmico B, puente cromático, reprisa a piano lleno y coda susurrada.',
    easyBpm: GRAVITY_FALLS_EASY_BPM,
    bpm: GRAVITY_FALLS_BPM,
    hardBpm: GRAVITY_FALLS_HARD_BPM,
    timeSignature: [4, 4],
    melody: GRAVITY_FALLS_MEDIUM_ITEMS,
    easyItems: GRAVITY_FALLS_EASY_ITEMS,
    mediumItems: GRAVITY_FALLS_MEDIUM_ITEMS,
    hardItems: GRAVITY_FALLS_HARD_ITEMS,
    tipFacil:
      'Contrastá las frases largas misteriosas del principio con las notas repetidas picadas del hook aventurero.',
    tipMedio:
      'Prestá atención a las progresiones Rem - Fa - Sib - Do - La7 y al Do sostenido que dispara la tensión.',
    tipDificil:
      'Sostené el misterio desde el susurro inicial hasta la reprisa en octavas y caé de golpe a pianissimo en la coda final.'
  }),

  // 7. Cumpleaños Feliz — arreglo festivo de concierto Fa -> Sol (72 compases en 3/4)
  createSongbookEntry({
    id: 'cumpleanos-feliz',
    title: 'Cumpleaños Feliz',
    artist: 'Tradicional',
    genre: 'juegos-clasicos',
    emoji: '🎂',
    description:
      'Arreglo festivo completo de concierto: fanfarria de apertura, Estrofa 1 en Fa mayor, interludio, Variación 1 en vals alegre, Variación 2 romántica en Sol mayor y Gran Finale.',
    easyBpm: CUMPLEANOS_FELIZ_EASY_BPM,
    bpm: CUMPLEANOS_FELIZ_BPM,
    hardBpm: CUMPLEANOS_FELIZ_HARD_BPM,
    timeSignature: [3, 4],
    melody: CUMPLEANOS_FELIZ_MEDIUM_ITEMS,
    easyItems: CUMPLEANOS_FELIZ_EASY_ITEMS,
    mediumItems: CUMPLEANOS_FELIZ_MEDIUM_ITEMS,
    hardItems: CUMPLEANOS_FELIZ_HARD_ITEMS,
    tipFacil:
      'Cantala bajito mientras tocás: la primera parte usa Sib (Fa mayor) y la segunda sube con energía a Fa# (Sol mayor).',
    tipMedio:
      'En la Variación 1 dejá el bajo de vals liviano y alegre; en la Variación 2 relajá el sonido al modular a Sol mayor.',
    tipDificil:
      'Llevá la fiesta hasta el Gran Finale en octavas y coroná la coda con una brillante cadencia de concierto.'
  }),

  // 8. Estrellita Dónde Estás (Tema + Variaciones estilo Mozart K. 265) — 72 compases en 4/4
  createSongbookEntry({
    id: 'estrellita-twinkle',
    title: 'Estrellita Dónde Estás',
    artist: 'Tradicional / Mozart',
    genre: 'juegos-clasicos',
    emoji: '⭐',
    description:
      'Tema y variaciones al estilo Mozart K. 265 en Do mayor: intro de cajita musical, Tema, Var. 1 en corcheas y Alberti, Var. 2 en tresillos, Var. 3 en Do menor, Finale y Coda.',
    easyBpm: ESTRELLITA_TWINKLE_EASY_BPM,
    bpm: ESTRELLITA_TWINKLE_BPM,
    hardBpm: ESTRELLITA_TWINKLE_HARD_BPM,
    timeSignature: [4, 4],
    melody: ESTRELLITA_TWINKLE_MEDIUM_ITEMS,
    easyItems: ESTRELLITA_TWINKLE_EASY_ITEMS,
    mediumItems: ESTRELLITA_TWINKLE_MEDIUM_ITEMS,
    hardItems: ESTRELLITA_TWINKLE_HARD_ITEMS,
    tipFacil:
      'Escuchá cómo cambia el carácter de la misma estrellita en cada variación, especialmente al pasar a Do menor.',
    tipMedio:
      'En la Variación 1 mantené el bajo Alberti suave y parejo; en la Variación 2 sentí el balanceo de los tresillos.',
    tipDificil:
      'Cuidá la claridad cristalina de las terceras en el Finale y cerrá con delicadeza clásica en la coda.'
  }),

  // 9. Noche de Paz — completo 3 estrofas en Si bemol mayor (88 compases en 3/4)
  createSongbookEntry({
    id: 'noche-de-paz',
    title: 'Noche de Paz',
    artist: 'Franz Gruber',
    genre: 'juegos-clasicos',
    emoji: '🎄',
    description:
      'Versión completa de 3 estrofas en Si bemol mayor (3/4): intro de campanitas, Estrofa 1 dulce, Estrofa 2 en arpegios acunados, Estrofa 3 como himno en octavas y coda celestial.',
    easyBpm: NOCHE_DE_PAZ_EASY_BPM,
    bpm: NOCHE_DE_PAZ_BPM,
    hardBpm: NOCHE_DE_PAZ_HARD_BPM,
    timeSignature: [3, 4],
    melody: NOCHE_DE_PAZ_MEDIUM_ITEMS,
    easyItems: NOCHE_DE_PAZ_EASY_ITEMS,
    mediumItems: NOCHE_DE_PAZ_MEDIUM_ITEMS,
    hardItems: NOCHE_DE_PAZ_HARD_ITEMS,
    tipFacil:
      'Prepará tus dedos sobre las dos teclas negras de Si bemol mayor (Sib y Mib) y dejá respirar cada frase larga.',
    tipMedio:
      'En la Estrofa 2 balanceá suavemente los arpegios de la izquierda como una canción de cuna sin tapar la melodía.',
    tipDificil:
      'Construí un himno cálido y luminoso en la Estrofa 3 antes de volver al pianissimo de la coda final.'
  }),

  // 10. La Pantera Rosa — swing jazz completo en Mi menor (72 compases en 4/4)
  createSongbookEntry({
    id: 'pantera-rosa',
    title: 'La Pantera Rosa',
    artist: 'Henry Mancini',
    genre: 'juegos-clasicos',
    emoji: '🐾',
    featured: true,
    description:
      'Arreglo completo de jazz swing en Mi menor: intro cromática sigilosa, Temas A1/A2, sección B blues, puente con walking bass, reprisa y guiño final Em(add9).',
    easyBpm: PANTERA_ROSA_EASY_BPM,
    bpm: PANTERA_ROSA_BPM,
    hardBpm: PANTERA_ROSA_HARD_BPM,
    timeSignature: [4, 4],
    melody: PANTERA_ROSA_MEDIUM_ITEMS,
    easyItems: PANTERA_ROSA_EASY_ITEMS,
    mediumItems: PANTERA_ROSA_MEDIUM_ITEMS,
    hardItems: PANTERA_ROSA_HARD_ITEMS,
    tipFacil:
      'Dejate llevar por el ritmo atresillado de swing: los pasitos largos y cortitos le dan todo el sigilo felino.',
    tipMedio:
      'Ligá los semitonos traviesos (Re#-Mi y Fa#-Sol) y escuchá la sección B blues con sabor a saxo.',
    tipDificil:
      'Hacé caminar el bajo del puente bien constante y coroná el final con el acorde cómplice de Em(add9).'
  })
];
