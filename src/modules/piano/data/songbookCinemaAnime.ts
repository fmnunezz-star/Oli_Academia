import { createSongbookEntry, SongbookEntry } from './songbookHelper';

export const CINEMA_ANIME_SONGBOOK: SongbookEntry[] = [
  // 1. Libre Soy (Let It Go) — Frozen · Disney
  createSongbookEntry({
    id: 'libre-soy-frozen',
    title: 'Libre Soy (Let It Go)',
    artist: 'Frozen · Disney',
    genre: 'cine-anime',
    emoji: '❄️',
    featured: true,
    description:
      'El estribillo más épico de Frozen: arrancá suave y dejá que la melodía crezca como un castillo de hielo brillante.',
    bpm: 116,
    timeSignature: [4, 4],
    melody: [
      // Compás 1 (C) — "Li-bre soy, li-bre..."
      ['A4', 0.5, 2, 'Li-'],
      ['B4', 0.5, 3, 'bre'],
      ['C5', 2, 4, 'soy'],
      ['G4', 0.5, 1, 'li-'],
      ['E5', 0.5, 5, 'bre'],
      // Compás 2 (G -> Am) — "...soy, no pue-do..."
      ['D5', 2.5, 4, 'soy'],
      ['A4', 0.5, 1, 'no'],
      ['A4', 0.5, 1, 'pue-'],
      ['A4', 0.5, 1, 'do'],
      // Compás 3 (F -> G -> C) — "...o-cul-tar-lo más"
      ['A4', 1, 1, 'o-cul-'],
      ['B4', 1, 2, 'tar-lo'],
      ['C5', 2, 3, 'más'],
      // Compás 4 (C) — "Li-bre soy, li-bre..."
      ['A4', 0.5, 2, 'Li-'],
      ['B4', 0.5, 3, 'bre'],
      ['C5', 2, 4, 'soy'],
      ['G4', 0.5, 1, 'li-'],
      ['F5', 0.5, 5, 'bre'],
      // Compás 5 (Am) — "...soy, li-ber-tad..."
      ['E5', 2, 4, 'soy'],
      ['C5', 1, 1, 'li-'],
      ['D5', 0.5, 2, 'ber-'],
      ['E5', 0.5, 3, 'tad'],
      // Compás 6 (F -> C -> G -> Am) — "...sin vuel-ta a-trás"
      ['F5', 1, 4, 'sin'],
      ['E5', 1, 3, 'vuel-'],
      ['D5', 1, 2, 'ta a-'],
      ['C5', 1, 1, 'trás'],
      // Compás 7 (C -> G -> F) — "¡Qué más da ya!"
      ['G5', 1, 5, '¡Qué'],
      ['E5', 1, 3, 'más'],
      ['D5', 1, 2, 'da'],
      ['C5', 1, 1, 'ya!'],
      // Compás 8 (G -> C) — "Ya pa-só"
      ['D5', 1, 2, 'Ya'],
      ['B4', 1, 1, 'pa-'],
      ['C5', 2, 2, 'só']
    ],
    bassByStep: [
      ['C3', 'G3'],
      null,
      'C3',
      null,
      'G2',
      ['G2', 'D3'],
      'A2',
      null,
      'A2',
      ['C3', 'F3'],
      ['G2', 'D3'],
      ['C3', 'G3'],
      ['C3', 'G3'],
      null,
      'C3',
      null,
      'G2',
      ['A2', 'E3'],
      'A2',
      null,
      'E3',
      ['C3', 'F3'],
      'C3',
      ['G2', 'D3'],
      'A2',
      ['C3', 'G3'],
      'C3',
      ['G2', 'D3'],
      'F3',
      ['G2', 'D3'],
      'G2',
      ['C3', 'G3']
    ],
    tipFacil:
      'Toda la melodía va sobre teclas blancas: cantá "Li-bre soy" por dentro para clavar los saltos hasta el Mi y el Fa agudos.',
    tipMedio:
      'Dejá que los bajos de la mano izquierda sostengan cada frase mientras la derecha sube con energía en los estribillos.',
    tipDificil:
      'En el arreglo a 2 manos marcá firme las quintas de la izquierda (Do-Sol, Sol-Re, La-Mi) como si fueras una orquesta.'
  }),

  // 2. Un Mundo Ideal — Aladdin · Disney
  createSongbookEntry({
    id: 'un-mundo-ideal',
    title: 'Un Mundo Ideal',
    artist: 'Aladdin · Disney',
    genre: 'cine-anime',
    emoji: '🧞',
    description:
      'El dúo soñador de la alfombra mágica: una melodía que flota suave sobre las nubes y te invita a tocar ligado y con dulzura.',
    bpm: 96,
    timeSignature: [4, 4],
    melody: [
      // Compás 1 (C) — "Un mun-do i-deal"
      ['E5', 1, 4, 'Un'],
      ['D5', 1, 3, 'mun-'],
      ['F5', 1, 5, 'do i-'],
      ['E5', 1, 4, 'de-'],
      // Compás 2 (C) — "al..."
      ['C5', 2, 2, 'al'],
      ['G4', 2, 1, 'ah...'],
      // Compás 3 (C) — "Un lu-gar ma-ra-"
      ['E5', 1, 4, 'Un'],
      ['D5', 1, 3, 'lu-'],
      ['F5', 1, 5, 'gar'],
      ['E5', 1, 4, 'ma-ra-'],
      // Compás 4 (F -> G) — "-vi-llo-so"
      ['C5', 1, 2, 'vi-'],
      ['E5', 1, 4, 'llo-'],
      ['D5', 2, 3, 'so'],
      // Compás 5 (Am -> Em) — "Na-die que di-ga"
      ['D5', 1, 4, 'Na-'],
      ['C5', 1, 3, 'die'],
      ['E5', 1, 5, 'que'],
      ['D5', 1, 4, 'di-ga'],
      // Compás 6 (G -> Am) — "no, ni a dón-de"
      ['B4', 1, 2, 'no,'],
      ['D5', 1, 4, 'ni a'],
      ['C5', 1, 3, 'dón-'],
      ['A4', 1, 1, 'de'],
      // Compás 7 (F -> G) — "ir, so-ñan-do"
      ['A4', 1, 1, 'ir,'],
      ['B4', 1, 2, 'so-'],
      ['C5', 1, 3, 'ñan-'],
      ['D5', 1, 4, 'do'],
      // Compás 8 (C) — "li-bre hoy"
      ['E5', 1, 5, 'li-'],
      ['D5', 1, 4, 'bre'],
      ['C5', 2, 3, 'hoy']
    ],
    bassByStep: [
      ['C3', 'G3'],
      null,
      'E3',
      null,
      ['C3', 'G3'],
      'G2',
      ['C3', 'G3'],
      null,
      'E3',
      null,
      ['C3', 'F3'],
      'C3',
      ['G2', 'D3'],
      ['A2', 'E3'],
      'A2',
      ['B2', 'E3'],
      'E3',
      ['G2', 'D3'],
      'G2',
      ['A2', 'E3'],
      'A2',
      ['C3', 'F3'],
      'F3',
      ['G2', 'D3'],
      'G2',
      ['C3', 'G3'],
      'G2',
      ['C3', 'G3']
    ],
    tipFacil:
      'Mantené la mano derecha relajada entre Sol4 y Fa5: conectá cada nota sin cortarla para que suene como un vuelo en alfombra.',
    tipMedio:
      'Escuchá cómo el bajo acompaña despacito en cada cambio de frase; no hace falta apurar el pulso.',
    tipDificil:
      'Tocá las quintas de la mano izquierda un poquito más suaves que la melodía para que la voz principal brille arriba.'
  }),

  // 3. La Bella y la Bestia — Disney
  createSongbookEntry({
    id: 'bella-y-bestia',
    title: 'La Bella y la Bestia',
    artist: 'Disney',
    genre: 'cine-anime',
    emoji: '🌹',
    description:
      'Un clásico romántico con aire de vals en salón dorado: cinco notas inolvidables que enamoran desde el primer compás.',
    bpm: 92,
    timeSignature: [3, 4],
    melody: [
      // Compás 1 (C) — "Fá-bu-la"
      ['C4', 1, 1, 'Fá-'],
      ['E4', 1, 2, 'bu-'],
      ['G4', 1, 3, 'la'],
      // Compás 2 (F) — "an-ces-tral"
      ['B4', 1, 5, 'an-'],
      ['A4', 2, 4, 'ces-tral'],
      // Compás 3 (C) — "sue-ño he-"
      ['C4', 1, 1, 'sue-'],
      ['E4', 1, 2, 'ño'],
      ['G4', 1, 3, 'he-'],
      // Compás 4 (G) — "-cho re-al"
      ['A4', 1, 4, 'cho'],
      ['G4', 2, 3, 're-al'],
      // Compás 5 (C) — "dos que sin"
      ['C4', 1, 1, 'dos'],
      ['E4', 1, 2, 'que'],
      ['G4', 1, 3, 'sin'],
      // Compás 6 (F) — "bus-car"
      ['B4', 1, 5, 'bus-'],
      ['A4', 2, 4, 'car'],
      // Compás 7 (Dm -> G) — "cam-bian al"
      ['A4', 1, 3, 'cam-'],
      ['B4', 1, 4, 'bian'],
      ['C5', 1, 5, 'al'],
      // Compás 8 (C) — "fin ya"
      ['B4', 1, 4, 'fin'],
      ['G4', 2, 2, 'ya'],
      // Compás 9 (F -> C) — "Be-lla y la"
      ['G4', 1, 4, 'Be-'],
      ['F4', 1, 3, 'lla y'],
      ['E4', 1, 2, 'la'],
      // Compás 10 (G -> C) — "Bes-tia"
      ['D4', 1, 2, 'Bes-'],
      ['C4', 2, 1, 'tia']
    ],
    bassByStep: [
      ['C3', 'G3'],
      'E3',
      'G3',
      ['C3', 'F3'],
      'F3',
      ['C3', 'G3'],
      'E3',
      'G3',
      ['G2', 'D3'],
      'G3',
      ['C3', 'G3'],
      'E3',
      'G3',
      ['C3', 'F3'],
      'F3',
      ['D3', 'F3'],
      'D3',
      ['G2', 'D3'],
      ['C3', 'G3'],
      'E3',
      ['C3', 'F3'],
      'F3',
      ['C3', 'E3'],
      ['G2', 'D3'],
      ['C3', 'G3']
    ],
    tipFacil:
      'El salto Do-Mi-Sol-Si-La es la firma mágica de este tema: abrí suave los dedos del 1 al 5 para alcanzar el Si sin tensión.',
    tipMedio:
      'Sentí el balanceo del vals en 3 tiempos (1-2-3, 1-2-3), apoyando un poquito más el primer tiempo de cada compás.',
    tipDificil:
      'Jugá con el contraste: la mano izquierda dibuja el vals suavecito en Do3-Sol3 mientras la derecha canta con dulzura.'
  }),

  // 4. Recuérdame — Coco · Pixar
  createSongbookEntry({
    id: 'recuerdame-coco',
    title: 'Recuérdame',
    artist: 'Coco · Pixar',
    genre: 'cine-anime',
    emoji: '🎸',
    featured: true,
    description:
      'La canción más tierna de Coco: un bolero cálido y emotivo lleno de acordes dulces que abrazan el corazón.',
    bpm: 88,
    timeSignature: [4, 4],
    melody: [
      // Compás 1 (C) — "Re-cuér-da-me"
      ['G4', 0.5, 1, 'Re-'],
      ['C5', 1, 4, 'cuér-'],
      ['B4', 0.5, 3, 'da-'],
      ['G4', 2, 1, 'me'],
      // Compás 2 (C7 -> F) — "hoy me ten-go que ir a-mor"
      ['G4', 0.5, 1, 'hoy'],
      ['Bb4', 1, 3, 'me ten-'],
      ['A4', 1, 2, 'go que ir'],
      ['F4', 1.5, 1, 'a-mor'],
      // Compás 3 (C) — "Re-cuér-da-me"
      ['G4', 0.5, 1, 'Re-'],
      ['C5', 1, 4, 'cuér-'],
      ['B4', 0.5, 3, 'da-'],
      ['G4', 2, 1, 'me'],
      // Compás 4 (Fm -> C) — "no llo-res por fa-vor"
      ['F4', 1, 2, 'no'],
      ['Ab4', 1, 4, 'llo-res'],
      ['G4', 1, 3, 'por'],
      ['E4', 1, 1, 'fa-vor'],
      // Compás 5 (C -> Am) — "Te lle-vo en mi co-ra-"
      ['E4', 1, 1, 'Te'],
      ['G4', 1, 2, 'lle-vo en'],
      ['C5', 1, 4, 'mi'],
      ['D5', 1, 5, 'co-ra-'],
      // Compás 6 (Dm) — "-zón y cer-ca"
      ['C5', 1.5, 4, 'zón'],
      ['A4', 0.5, 2, 'y'],
      ['B4', 1, 3, 'cer-'],
      ['A4', 1, 2, 'ca'],
      // Compás 7 (G7) — "siem-pre es-ta-rás"
      ['G4', 1, 1, 'siem-'],
      ['A4', 1, 2, 'pre es-'],
      ['B4', 1, 3, 'ta-'],
      ['D5', 1, 5, 'rás'],
      // Compás 8 (C) — "Re-cuér-da-me"
      ['G4', 0.5, 1, 'Re-'],
      ['C5', 1, 4, 'cuér-'],
      ['B4', 0.5, 3, 'da-'],
      ['C5', 2, 4, 'me']
    ],
    bassByStep: [
      ['C3', 'G3'],
      null,
      'E3',
      'G3',
      ['C3', 'G3'],
      'Bb2',
      ['C3', 'F3'],
      'F3',
      ['C3', 'G3'],
      null,
      'E3',
      'G3',
      ['C3', 'F3'],
      'Ab2',
      ['C3', 'E3'],
      'G3',
      ['C3', 'G3'],
      'E3',
      ['A2', 'E3'],
      'A2',
      ['D3', 'F3'],
      null,
      'D3',
      'F3',
      ['G2', 'D3'],
      'G2',
      'B2',
      'D3',
      ['C3', 'G3'],
      null,
      'G2',
      ['C3', 'G3']
    ],
    tipFacil:
      'Tocá sin apuro, como si se la estuvieras cantando bajito a alguien especial: dejá respirar cada "Re-cuér-da-me".',
    tipMedio:
      'Prestá atención a las dos teclas negras (Sib4 y Lab4): son las que le dan ese color tan emocionante de bolero.',
    tipDificil:
      'En 2 manos, acompañá suave como una guitarra criolla, sosteniendo el bajo con cariño mientras la melodía brilla.'
  }),

  // 5. Hedwig's Theme (Harry Potter) — John Williams
  createSongbookEntry({
    id: 'harry-potter',
    title: "Hedwig's Theme (Harry Potter)",
    artist: 'John Williams',
    genre: 'cine-anime',
    emoji: '🦉',
    featured: true,
    description:
      'La melodía más misteriosa del cine en vals de 3/4: escuchá ese clima de celesta y magia que anuncia una carta de Hogwarts.',
    bpm: 124,
    timeSignature: [3, 4],
    melody: [
      // Anacrusa (1 tiempo)
      ['E4', 1, 1, 'Ma-'],
      // Compás 1 (Am)
      ['A4', 1.5, 2, 'gia'],
      ['C5', 0.5, 4, 'en'],
      ['B4', 1, 3, 'el'],
      // Compás 2 (Am)
      ['A4', 2, 2, 'ai-'],
      ['E5', 1, 5, 're'],
      // Compás 3 (Dm)
      ['D5', 3, 4, 'vue-la'],
      // Compás 4 (E7)
      ['B4', 3, 2, 'ya'],
      // Compás 5 (Am)
      ['A4', 1.5, 2, 'lu-'],
      ['C5', 0.5, 4, 'na'],
      ['B4', 1, 3, 'y'],
      // Compás 6 (E7 / misterio cromático)
      ['G#4', 2, 1, 'mis-'],
      ['Bb4', 1, 3, 'te-'],
      // Compás 7 (Am)
      ['E4', 2, 1, 'rio'],
      ['E4', 1, 1, 'y'],
      // Compás 8 (Am)
      ['A4', 1.5, 2, 'la'],
      ['C5', 0.5, 4, 'le-'],
      ['B4', 1, 3, 'chu-'],
      // Compás 9 (Am)
      ['A4', 2, 2, 'za'],
      ['E5', 1, 4, 'va'],
      // Compás 10 (Em -> D)
      ['G5', 2, 5, 'al'],
      ['F#5', 1, 4, 'cas-'],
      // Compás 11 (Dm -> A7)
      ['F5', 2, 4, 'ti-'],
      ['C#5', 1, 2, 'llo'],
      // Compás 12 (Dm -> B7)
      ['F5', 1.5, 4, 'mí-'],
      ['E5', 0.5, 3, 'sti-'],
      ['D#5', 1, 2, 'co'],
      // Compás 13 (E7)
      ['E4', 2, 1, 'de'],
      ['C5', 1, 4, 'luz'],
      // Compás final (Am — 2 tiempos + 1 anacrusa = 3)
      ['A4', 2, 2, '¡Hogwarts!']
    ],
    bassByStep: [
      null,
      ['A2', 'E3'],
      null,
      'E3',
      ['A2', 'E3'],
      'C3',
      ['D3', 'F3'],
      ['B2', 'E3'],
      ['A2', 'E3'],
      null,
      'E3',
      ['B2', 'E3'],
      'Bb2',
      ['A2', 'E3'],
      null,
      ['A2', 'E3'],
      null,
      'E3',
      ['A2', 'E3'],
      'C3',
      ['G2', 'D3'],
      ['D3', 'F#3'],
      ['D3', 'F3'],
      ['A2', 'E3'],
      ['D3', 'F3'],
      null,
      ['B2', 'F#3'],
      ['B2', 'E3'],
      'E3',
      ['A2', 'E3']
    ],
    tipFacil:
      'Arrancá bien suavecito en el Mi4 y dejá que el ritmo con puntillo (La largo, Do cortito, Si) le dé el toque hechizado.',
    tipMedio:
      'En Intermedio aparecen las teclas negras mágicas (Sol#, Sib, Fa#, Do#, Re#): escuchá la Demo primero para memorizar su misterio.',
    tipDificil:
      'Uní el pulso de vals en la mano izquierda con los saltos cromáticos de la derecha: probá primero al 75% de velocidad.'
  }),

  // 6. He's a Pirate (Piratas del Caribe) — Klaus Badelt / Hans Zimmer
  createSongbookEntry({
    id: 'piratas-del-caribe',
    title: "He's a Pirate (Piratas del Caribe)",
    artist: 'Klaus Badelt / Hans Zimmer',
    genre: 'cine-anime',
    emoji: '🏴‍☠️',
    description:
      '¡A levar anclas! Un galope heroico en 3/4 lleno de adrenalina para navegar mares tormentosos sobre el teclado.',
    bpm: 132,
    timeSignature: [3, 4],
    melody: [
      // Anacrusa (1 tiempo)
      ['A3', 0.5, 1, '¡Al'],
      ['C4', 0.5, 2, 'mar!'],
      // Compás 1 (Dm)
      ['D4', 1, 3, 'Zar-'],
      ['D4', 1, 3, 'pa'],
      ['D4', 0.5, 3, 'el'],
      ['E4', 0.5, 4, 'bar-'],
      // Compás 2 (Bb)
      ['F4', 1, 4, 'co'],
      ['F4', 1, 4, 'con'],
      ['F4', 0.5, 4, 'el'],
      ['G4', 0.5, 5, 'vien-'],
      // Compás 3 (C)
      ['E4', 1, 3, 'to a'],
      ['E4', 1, 3, 'to-'],
      ['D4', 0.5, 2, 'da'],
      ['C4', 0.5, 1, 've-'],
      // Compás 4 (Dm)
      ['D4', 2, 2, 'la!'],
      ['A3', 0.5, 1, '¡A'],
      ['C4', 0.5, 2, 'bor-'],
      // Compás 5 (Dm)
      ['D4', 1, 3, 'do'],
      ['D4', 1, 3, 'ya'],
      ['D4', 0.5, 3, 'sin'],
      ['F4', 0.5, 4, 'mie-'],
      // Compás 6 (Gm)
      ['G4', 1, 3, 'do'],
      ['G4', 1, 3, 'por'],
      ['G4', 0.5, 3, 'el'],
      ['A4', 0.5, 4, 'mar'],
      // Compás 7 (Bb -> C)
      ['Bb4', 1, 5, 'rum-'],
      ['Bb4', 1, 5, 'bo al'],
      ['A4', 0.5, 4, 'te-'],
      ['G4', 0.5, 3, 'so-'],
      // Compás 8 (Dm — 2 tiempos + 1 anacrusa = 3)
      ['A4', 0.5, 4, 'ro'],
      ['D4', 1.5, 1, '¡Hey!']
    ],
    bassByStep: [
      null,
      null,
      ['A2', 'D3'],
      'D3',
      null,
      null,
      ['Bb2', 'F3'],
      'Bb2',
      null,
      null,
      ['C3', 'G3'],
      'C3',
      null,
      null,
      ['A2', 'D3'],
      null,
      null,
      ['A2', 'D3'],
      'D3',
      null,
      null,
      ['G2', 'D3'],
      'G2',
      null,
      null,
      ['Bb2', 'F3'],
      'C3',
      null,
      null,
      ['A2', 'E3'],
      ['A2', 'D3']
    ],
    tipFacil:
      'Marcá bien las repeticiones rápidas (Re-Re-Re-Mi, Fa-Fa-Fa-Sol) con dedos firmes y livianos, como olas pegando en la proa.',
    tipMedio:
      'Ojo con el Sib4 en la segunda vuelta: es la tecla negra que le da ese giro aventurero de película de piratas.',
    tipDificil:
      'Hacé que la mano izquierda suene como tambores de barco en Re, Sib, Do y Sol: ¡mantené el pulso parejo sin acelerar!'
  }),

  // 7. Always With Me (El Viaje de Chihiro) — Joe Hisaishi · Ghibli
  createSongbookEntry({
    id: 'chihiro-always-with-me',
    title: 'Always With Me (El Viaje de Chihiro)',
    artist: 'Joe Hisaishi · Ghibli',
    genre: 'cine-anime',
    emoji: '🐉',
    featured: true,
    description:
      'Una joya dulce y nostálgica de Studio Ghibli en 3/4 que suena como una cajita de música junto al tren sobre el mar.',
    bpm: 104,
    timeSignature: [3, 4],
    melody: [
      // Compás 1 (F) — "Si es-cu-chas u-"
      ['F4', 0.5, 1, 'Si'],
      ['G4', 0.5, 2, 'es-'],
      ['A4', 0.5, 3, 'cu-'],
      ['F4', 0.5, 1, 'chas'],
      ['C5', 1, 5, 'u-'],
      // Compás 2 (C) — "-na voz en"
      ['A4', 1, 3, 'na'],
      ['G4', 1, 2, 'voz'],
      ['C5', 1, 5, 'en'],
      // Compás 3 (Dm) — "tu in-te-"
      ['G4', 1, 3, 'tu'],
      ['F4', 1, 2, 'in-'],
      ['D4', 1, 1, 'te-'],
      // Compás 4 (Am) — "-rior, sue-ña"
      ['C4', 2, 1, 'rior'],
      ['D4', 0.5, 2, 'sue-'],
      ['E4', 0.5, 3, 'ña'],
      // Compás 5 (Bb) — "siem-pre con"
      ['F4', 1, 2, 'siem-'],
      ['F4', 1, 2, 'pre'],
      ['G4', 1, 3, 'con'],
      // Compás 6 (C) — "un mun-do"
      ['A4', 1, 4, 'un'],
      ['G4', 1, 3, 'mun-'],
      ['F4', 1, 2, 'do'],
      // Compás 7 (Dm -> C) — "lle-no de"
      ['G4', 1, 3, 'lle-'],
      ['A4', 1, 4, 'no'],
      ['C5', 1, 5, 'de'],
      // Compás 8 (C -> F) — "luz y paz"
      ['A4', 0.5, 4, 'luz'],
      ['G4', 0.5, 3, 'y'],
      ['F4', 2, 2, 'paz']
    ],
    bassByStep: [
      ['C3', 'F3'],
      null,
      'F3',
      null,
      'C3',
      ['C3', 'G3'],
      'E3',
      'G3',
      ['D3', 'F3'],
      'D3',
      'F3',
      ['A2', 'E3'],
      'A2',
      null,
      ['Bb2', 'F3'],
      'Bb2',
      'D3',
      ['C3', 'G3'],
      'E3',
      'C3',
      ['D3', 'F3'],
      'G2',
      ['C3', 'G3'],
      ['C3', 'G3'],
      null,
      ['C3', 'F3']
    ],
    tipFacil:
      'Toda la melodía usa solo teclas blancas: tocá las corcheas iniciales bien suaves y respirá en el Do5 agudo.',
    tipMedio:
      'Sentí el vaivén tibio del 3/4, dejando que los bajos acompañen como un arpa suave en el fondo.',
    tipDificil:
      'Prestá atención al Sib2 de la mano izquierda en el compás 5: le da ese color inconfundible de las bandas sonoras de Ghibli.'
  }),

  // 8. Mi Vecino Totoro — Joe Hisaishi · Ghibli
  createSongbookEntry({
    id: 'totoro-tema',
    title: 'Mi Vecino Totoro',
    artist: 'Joe Hisaishi · Ghibli',
    genre: 'cine-anime',
    emoji: '🌳',
    description:
      '¡A saltar por el bosque bajo la lluvia! Una melodía alegre, juguetona y llena de energía para disfrutar con una sonrisa.',
    bpm: 118,
    timeSignature: [4, 4],
    melody: [
      // Compás 1 (C) — "To-to-ro, To-to-ro"
      ['G4', 0.5, 1, 'To-'],
      ['C5', 0.5, 3, 'to-'],
      ['E5', 1, 5, 'ro!'],
      ['D5', 0.5, 4, 'To-'],
      ['C5', 0.5, 3, 'to-'],
      ['G4', 1, 1, 'ro!'],
      // Compás 2 (Am -> G) — "To-to-ro, ¡ven ya!"
      ['A4', 0.5, 1, 'To-'],
      ['C5', 0.5, 3, 'to-'],
      ['E5', 1, 5, 'ro!'],
      ['D5', 1, 4, '¡ven'],
      ['B4', 1, 2, 'ya!'],
      // Compás 3 (F -> C) — "En el bos-que"
      ['A4', 1, 2, 'En'],
      ['C5', 1, 4, 'el'],
      ['G4', 1, 1, 'bos-'],
      ['E5', 1, 5, 'que'],
      // Compás 4 (Dm -> G) — "siem-pre es-tás"
      ['D5', 1, 4, 'siem-'],
      ['C5', 1, 3, 'pre es-'],
      ['B4', 2, 2, 'tás'],
      // Compás 5 (C) — "To-to-ro, To-to-ro"
      ['G4', 0.5, 1, 'To-'],
      ['C5', 0.5, 3, 'to-'],
      ['E5', 1, 5, 'ro!'],
      ['F5', 0.5, 5, 'To-'],
      ['E5', 0.5, 4, 'to-'],
      ['D5', 1, 3, 'ro!'],
      // Compás 6 (Am -> F) — "ba-jo la llu-"
      ['C5', 1, 3, 'ba-'],
      ['A4', 1, 1, 'jo'],
      ['C5', 1, 3, 'la'],
      ['D5', 1, 4, 'llu-'],
      // Compás 7 (G) — "siem-pre vas"
      ['E5', 1, 5, 'via'],
      ['D5', 1, 4, 'jun-'],
      ['B4', 2, 2, 'tos'],
      // Compás 8 (C) — "¡To-to-ro!"
      ['C5', 4, 3, '¡To-to-ro!']
    ],
    bassByStep: [
      ['C3', 'G3'],
      null,
      'E3',
      ['G2', 'D3'],
      null,
      'G2',
      ['A2', 'E3'],
      null,
      'C3',
      ['G2', 'D3'],
      'G2',
      ['C3', 'F3'],
      'F3',
      ['C3', 'G3'],
      'E3',
      ['D3', 'F3'],
      'D3',
      ['G2', 'D3'],
      ['C3', 'G3'],
      null,
      'E3',
      ['C3', 'F3'],
      null,
      ['G2', 'D3'],
      ['A2', 'E3'],
      'A2',
      ['C3', 'F3'],
      'F3',
      ['G2', 'D3'],
      'G2',
      'D3',
      ['C3', 'G3']
    ],
    tipFacil:
      'Hacé rebotar los dedos con alegría en cada "To-to-ro": imaginate saltando charquitos con paraguas en el bosque.',
    tipMedio:
      'El pulso es como una marcha simpática: mantené el ritmo bien picadito y parejo en todas las corcheas.',
    tipDificil:
      'En 2 manos dale vida al bajo marcando los tiempos fuertes en Do, La, Fa y Sol para que suene súper animado.'
  }),

  // 9. Merry-Go-Round of Life (Castillo Ambulante) — Joe Hisaishi · Ghibli
  createSongbookEntry({
    id: 'castillo-ambulante',
    title: 'Merry-Go-Round of Life (Castillo Ambulante)',
    artist: 'Joe Hisaishi · Ghibli',
    genre: 'cine-anime',
    emoji: '🎠',
    featured: true,
    description:
      'El vals más amado del anime: elegante, soñador y emocionante, como bailar en el aire sobre los tejados con Howl y Sophie.',
    bpm: 120,
    timeSignature: [3, 4],
    melody: [
      // Compás 1 (Am) — arpegio ascendente icónico
      ['E4', 1, 1, 'Gi-'],
      ['A4', 1, 2, 'ra el'],
      ['C5', 1, 3, 'vals'],
      // Compás 2 (Dm)
      ['E5', 2, 5, 'sin'],
      ['D5', 1, 4, 'fin'],
      // Compás 3 (G -> C)
      ['C5', 1, 3, 'so-'],
      ['B4', 1, 2, 'bre'],
      ['A4', 1, 1, 'el'],
      // Compás 4 (E7)
      ['B4', 3, 2, 'mar'],
      // Compás 5 (Am) — sube aún más alto
      ['A4', 1, 1, 'vue-'],
      ['C5', 1, 2, 'la'],
      ['E5', 1, 3, 'hoy'],
      // Compás 6 (Dm)
      ['G5', 2, 5, 'has-'],
      ['F5', 1, 4, 'ta'],
      // Compás 7 (G -> C)
      ['E5', 1, 3, 'el'],
      ['D5', 1, 2, 'sol'],
      ['C5', 1, 1, 'de'],
      // Compás 8 (E7)
      ['E5', 3, 4, 'luz'],
      // Compás 9 (Dm) — descenso melancólico
      ['F5', 1, 5, 'y'],
      ['E5', 1, 4, 'a-'],
      ['D5', 1, 3, 'llí'],
      // Compás 10 (Am)
      ['E5', 2, 4, 'te'],
      ['C5', 1, 2, 'en-'],
      // Compás 11 (Dm -> E7)
      ['B4', 1, 2, 'con-'],
      ['A4', 1, 1, 'tra-'],
      ['G#4', 1, 2, 'ré'],
      // Compás 12 (Am)
      ['A4', 3, 3, '¡Sí!']
    ],
    bassByStep: [
      ['A2', 'E3'],
      'C3',
      'E3',
      ['D3', 'F3'],
      'D3',
      ['G2', 'D3'],
      'G2',
      ['C3', 'G3'],
      ['B2', 'E3'],
      ['A2', 'E3'],
      'C3',
      'E3',
      ['D3', 'F3'],
      'F3',
      ['G2', 'D3'],
      'G2',
      ['C3', 'G3'],
      ['B2', 'E3'],
      ['D3', 'F3'],
      'D3',
      'F3',
      ['A2', 'E3'],
      'C3',
      ['D3', 'F3'],
      'A2',
      ['B2', 'E3'],
      ['A2', 'E3']
    ],
    tipFacil:
      'Sentí cómo cada arpegio (Mi-La-Do-Mi y La-Do-Mi-Sol) despega del piso como una calesita mágica: tocá bien fluido.',
    tipMedio:
      'En el anteúltimo compás aparece el Sol#4: esa sola tecla negra le da todo el dramatismo romántico del final.',
    tipDificil:
      'Mantené el vals en la mano izquierda (1 fuerte, 2 y 3 livianitos) mientras la derecha canta expresiva y amplia.'
  }),

  // 10. Blue Bird (Melodía Anime) — Ikimono-gakari · Anime
  createSongbookEntry({
    id: 'blue-bird-anime',
    title: 'Blue Bird (Melodía Anime)',
    artist: 'Ikimono-gakari · Anime',
    genre: 'cine-anime',
    emoji: '🐦',
    description:
      '¡Puro vuelo hacia el cielo azul! Un estribillo de opening anime vibrante, luminoso y súper pegadizo para tocar con toda la onda.',
    bpm: 128,
    timeSignature: [4, 4],
    melody: [
      // Compás 1 (C) — "Ha-ba-ta-i-ta-"
      ['G4', 0.5, 1, 'Ha-'],
      ['A4', 0.5, 2, 'ba-'],
      ['B4', 1, 3, 'ta-'],
      ['A4', 1, 2, 'i-'],
      ['G4', 1, 1, 'ta-'],
      // Compás 2 (D -> Em) — "-ra sin vol-ver"
      ['A4', 1, 2, 'ra'],
      ['B4', 1, 3, 'sin'],
      ['D5', 1, 4, 'vol-'],
      ['B4', 1, 3, 'ver'],
      // Compás 3 (C) — "bus-can-do e-se"
      ['G4', 0.5, 1, 'bus-'],
      ['A4', 0.5, 2, 'can-'],
      ['B4', 1, 3, 'do'],
      ['A4', 1, 2, 'e-'],
      ['G4', 1, 1, 'se'],
      // Compás 4 (D -> Em) — "gran cie-lo"
      ['A4', 1, 2, 'gran'],
      ['B4', 1, 3, 'cie-'],
      ['E5', 2, 5, 'lo'],
      // Compás 5 (C -> D) — "A-o-i, a-o-i"
      ['B4', 0.5, 2, 'A-'],
      ['D5', 0.5, 4, 'o-'],
      ['E5', 1, 5, 'i'],
      ['B4', 0.5, 2, 'a-'],
      ['D5', 0.5, 4, 'o-'],
      ['E5', 1, 5, 'i'],
      // Compás 6 (Em -> G) — "a-no so-ra"
      ['D5', 1, 4, 'a-'],
      ['B4', 1, 3, 'no'],
      ['A4', 1, 2, 'so-'],
      ['G4', 1, 1, 'ra'],
      // Compás 7 (C -> D) — "a vo-lar"
      ['A4', 1, 2, 'a'],
      ['B4', 1, 3, 'vo-'],
      ['D5', 2, 4, 'lar'],
      // Compás 8 (Em) — "¡Blue Bird!"
      ['E5', 4, 5, '¡Blue Bird!']
    ],
    bassByStep: [
      ['C3', 'G3'],
      null,
      'C3',
      'E3',
      'C3',
      ['A2', 'D3'],
      'D3',
      ['B2', 'E3'],
      'E3',
      ['C3', 'G3'],
      null,
      'C3',
      'E3',
      'C3',
      ['A2', 'D3'],
      'D3',
      ['B2', 'E3'],
      ['C3', 'G3'],
      null,
      'C3',
      ['A2', 'D3'],
      null,
      'D3',
      ['B2', 'E3'],
      'E3',
      ['G2', 'D3'],
      'G2',
      ['C3', 'G3'],
      'C3',
      ['A2', 'D3'],
      ['B2', 'E3']
    ],
    tipFacil:
      'Toda la melodía se toca en teclas blancas entre Sol4 y Mi5: dejá que los saltos de "A-o-i, a-o-i" suenen bien brillantes.',
    tipMedio:
      'Escuchá el empuje del estribillo y atacá firme cada primer tiempo, como la intro de tu anime favorito.',
    tipDificil:
      'Sostené el pulso rock-pop con los bajos Do-Re-Mi en la izquierda y cerrá con fuerza en el Mi5 final.'
  })
];
