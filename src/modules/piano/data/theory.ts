export interface TheoryAudioStep {
  midis: number[];
  delayMs: number;
  durationSec?: number;
  velocity?: number;
}

export interface TheoryAudioDemo {
  label: string;
  emoji?: string;
  steps: TheoryAudioStep[];
}

export type TheoryVisual =
  | {
      type: 'keyboard';
      caption: string;
      highlightMidis: number[];
      labels?: Record<number, string>;
      startMidi?: number;
      endMidi?: number;
    }
  | {
      type: 'fingers';
      caption: string;
      hand: 'right' | 'left' | 'both';
    }
  | {
      type: 'rhythm';
      caption: string;
      items: { symbol: string; name: string; beats: string; clap: string; color: string }[];
    }
  | {
      type: 'staff';
      caption: string;
      clef: 'treble' | 'bass' | 'grand';
      highlights: { note: string; position: string; color: string }[];
    }
  | {
      type: 'accidentals';
      caption: string;
      examples: { symbol: string; name: string; rule: string; example: string; midi: number }[];
    };

export interface TheorySlide {
  id: string;
  heading: string;
  teacherMessage: string;
  bullets: string[];
  visual?: TheoryVisual;
  audioDemos?: TheoryAudioDemo[];
}

export interface TheoryQuestion {
  id: string;
  prompt: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface TheoryModule {
  courseId: string;
  title: string;
  subtitle: string;
  emoji: string;
  durationLabel: string;
  slides: TheorySlide[];
  quiz: TheoryQuestion[];
}

export const THEORY_MODULES: Record<string, TheoryModule> = {
  'nivel-1': {
    courseId: 'nivel-1',
    title: 'Clase 1: El Mapa del Piano y tus Manos',
    subtitle: 'Postura, grupos de teclas negras, el Do Central y los números de dedos',
    emoji: '🌱',
    durationLabel: '2 min',
    slides: [
      {
        id: 'n1-s1',
        heading: 'Cómo encontrar el Do Central en 2 segundos',
        teacherMessage:
          '¡Bienvenida a la Academia! Antes de tocar, mirá las teclas negras del piano: no están todas juntas, vienen en grupos de 2 y de 3.',
        bullets: [
          'Buscá un grupo de 2 teclas negras bien en el medio del piano.',
          'La tecla blanca justo a la izquierda de esas 2 negras siempre es DO.',
          'Al Do que está frente a tu ombligo lo llamamos Do Central (Do 4).'
        ],
        visual: {
          type: 'keyboard',
          caption: 'Las 2 teclas negras te señalan el camino directo hacia Do, Re y Mi',
          highlightMidis: [60, 62, 64],
          labels: { 60: 'Do', 62: 'Re', 64: 'Mi' },
          startMidi: 60,
          endMidi: 71
        },
        audioDemos: [
          {
            label: 'Escuchar Do Central',
            emoji: '🔔',
            steps: [{ midis: [60], delayMs: 0, durationSec: 1.0 }]
          },
          {
            label: 'Escuchar Do · Re · Mi',
            emoji: '🎵',
            steps: [
              { midis: [60], delayMs: 0, durationSec: 0.6 },
              { midis: [62], delayMs: 420, durationSec: 0.6 },
              { midis: [64], delayMs: 840, durationSec: 0.9 }
            ]
          }
        ]
      },
      {
        id: 'n1-s2',
        heading: 'Los números mágicos de tus dedos',
        teacherMessage:
          'En el piano, cada dedo tiene un número del 1 al 5 para que las partituras te digan cuál usar y nunca te enredes.',
        bullets: [
          'El dedo 1 siempre es el pulgar (¡en las dos manos!).',
          'Los dedos van redondeados, como si sostuvieras una pelotita invisible.',
          'Relajá los hombros y apoyá la yema de cada dedo con suavidad.'
        ],
        visual: {
          type: 'fingers',
          caption: 'Mano derecha: 1 Pulgar · 2 Índice · 3 Mayor · 4 Anular · 5 Meñique',
          hand: 'right'
        }
      },
      {
        id: 'n1-s3',
        heading: 'Tu primera regla de oro al practicar',
        teacherMessage:
          'En cada lección podés elegir Modo Espera para aprender sin apuro: la partitura te espera hasta que toques la tecla correcta.',
        bullets: [
          'Primero escuchá la canción con el botón Demo.',
          'Después practicá en Modo Espera mirando qué dedo toca cada nota.',
          'Cuando ya te salga fluida, probá el Modo Ritmo.'
        ]
      }
    ],
    quiz: [
      {
        id: 'n1-q1',
        prompt: '¿Dónde se encuentra siempre la nota DO en el piano?',
        options: [
          'Justo a la izquierda del grupo de 2 teclas negras',
          'Justo a la derecha del grupo de 3 teclas negras',
          'En el medio de las 3 teclas negras'
        ],
        correctIndex: 0,
        explanation: '¡Exacto! Cada vez que ves 2 teclas negras juntas, la blanca de la izquierda es DO.'
      },
      {
        id: 'n1-q2',
        prompt: 'En el piano, ¿qué número tiene el dedo pulgar?',
        options: ['Dedo 5', 'Dedo 1', 'Dedo 3'],
        correctIndex: 1,
        explanation: '¡Muy bien! El pulgar siempre es el dedo 1, tanto en la mano derecha como en la izquierda.'
      }
    ]
  },

  'nivel-2': {
    courseId: 'nivel-2',
    title: 'Clase 2: El Pentagrama, Clave de Sol y Figuras',
    subtitle: 'Cómo leer notas escritas y cuánto dura cada figura musical',
    emoji: '⭐',
    durationLabel: '3 min',
    slides: [
      {
        id: 'n2-s1',
        heading: 'Las 5 notas de tu mano derecha (Posición de Do)',
        teacherMessage:
          'Ahora vamos a usar los 5 dedos de tu mano derecha juntos: cada dedo tiene su propia tecla vecina, sin necesidad de mover la mano.',
        bullets: [
          'Dedo 1 = Do · Dedo 2 = Re · Dedo 3 = Mi · Dedo 4 = Fa · Dedo 5 = Sol.',
          'Si subís hacia la derecha, el sonido se vuelve más agudo (finito).',
          'Si bajás hacia la izquierda, el sonido se vuelve más grave (grueso).'
        ],
        visual: {
          type: 'keyboard',
          caption: 'Posición de 5 dedos: de Do a Sol (dedos 1 al 5)',
          highlightMidis: [60, 62, 64, 65, 67],
          labels: { 60: '1 Do', 62: '2 Re', 64: '3 Mi', 65: '4 Fa', 67: '5 Sol' },
          startMidi: 60,
          endMidi: 71
        },
        audioDemos: [
          {
            label: 'Escuchar escalera Do→Sol',
            emoji: '🪜',
            steps: [
              { midis: [60], delayMs: 0, durationSec: 0.45 },
              { midis: [62], delayMs: 320, durationSec: 0.45 },
              { midis: [64], delayMs: 640, durationSec: 0.45 },
              { midis: [65], delayMs: 960, durationSec: 0.45 },
              { midis: [67], delayMs: 1280, durationSec: 0.85 }
            ]
          }
        ]
      },
      {
        id: 'n2-s2',
        heading: 'Cómo funciona el Pentagrama y la Clave de Sol',
        teacherMessage:
          'El pentagrama es como una escalera de 5 líneas y 4 espacios. Cuanto más arriba está una bolita, más aguda es la nota.',
        bullets: [
          'La Clave de Sol (𝄞) se dibuja al principio y se usa para la mano derecha.',
          'Do Central tiene su propia rayita extra debajo del pentagrama.',
          'Las notas alternan: línea → espacio → línea → espacio (Do, Re, Mi, Fa, Sol).'
        ],
        visual: {
          type: 'staff',
          caption: 'Mapa rápido en Clave de Sol (de abajo hacia arriba)',
          clef: 'treble',
          highlights: [
            { note: 'Do 4', position: 'Línea adicional abajo', color: 'bg-rose-500/20 text-rose-200 border-rose-400/40' },
            { note: 'Re 4', position: 'Debajo de la 1.ª línea', color: 'bg-orange-500/20 text-orange-200 border-orange-400/40' },
            { note: 'Mi 4', position: '1.ª línea', color: 'bg-amber-500/20 text-amber-200 border-amber-400/40' },
            { note: 'Fa 4', position: '1.º espacio', color: 'bg-emerald-500/20 text-emerald-200 border-emerald-400/40' },
            { note: 'Sol 4', position: '2.ª línea (¡donde nace la Clave de Sol!)', color: 'bg-sky-500/20 text-sky-200 border-sky-400/40' }
          ]
        }
      },
      {
        id: 'n2-s3',
        heading: 'Cuánto dura cada nota (Figuras rítmicas)',
        teacherMessage:
          'Además de qué tecla tocar, la forma de cada nota te dice cuánto tiempo dejarla apretada antes de soltarla.',
        bullets: [
          'La Negra dura 1 pulso (como un paso normal).',
          'La Blanca es hueca con palito y dura 2 pulsos (¡mantenela apretada!).',
          'La Redonda es un óvalo hueco sin palito y dura 4 pulsos largos.'
        ],
        visual: {
          type: 'rhythm',
          caption: 'Las 3 figuras principales para empezar a leer ritmo',
          items: [
            { symbol: '♩', name: 'Negra', beats: '1 tiempo', clap: 'TA', color: 'text-sky-300' },
            { symbol: '𝅗𝅥', name: 'Blanca', beats: '2 tiempos', clap: 'TA - A', color: 'text-emerald-300' },
            { symbol: '𝅝', name: 'Redonda', beats: '4 tiempos', clap: 'TA - A - A - A', color: 'text-amber-300' }
          ]
        },
        audioDemos: [
          {
            label: 'Oír: Negra · Negra · Blanca',
            emoji: '🥁',
            steps: [
              { midis: [64], delayMs: 0, durationSec: 0.42 },
              { midis: [64], delayMs: 500, durationSec: 0.42 },
              { midis: [67], delayMs: 1000, durationSec: 0.95 }
            ]
          }
        ]
      }
    ],
    quiz: [
      {
        id: 'n2-q1',
        prompt: '¿Cuántos tiempos dura una nota Blanca?',
        options: ['1 tiempo', '2 tiempos', '4 tiempos'],
        correctIndex: 1,
        explanation: '¡Correcto! La Blanca dura 2 pulsos, el doble que una Negra.'
      },
      {
        id: 'n2-q2',
        prompt: 'Si una nota está dibujada más arriba en el pentagrama, ¿qué significa?',
        options: [
          'Que es más aguda (más hacia la derecha del piano)',
          'Que se toca más fuerte',
          'Que es más grave (más hacia la izquierda)'
        ],
        correctIndex: 0,
        explanation: '¡Excelente! Subir en el pentagrama significa avanzar hacia la derecha (más agudo).'
      }
    ]
  },

  'nivel-3': {
    courseId: 'nivel-3',
    title: 'Clase 3: Compases, Corcheas y Saltos Melódicos',
    subtitle: 'Ritmos más vivos (3/4 y 4/4), corcheas rápidas y cómo mover la mano',
    emoji: '🎉',
    durationLabel: '2 min',
    slides: [
      {
        id: 'n3-s1',
        heading: 'El Compás: el latido que ordena la música',
        teacherMessage:
          'Al principio de cada canción ves dos números apilados, como 4/4 o 3/4. El número de arriba te dice hasta cuánto contar en cada grupo.',
        bullets: [
          'En 4/4 contamos 1-2-3-4 (como una marcha: Estrellita, Jingle Bells).',
          'En 3/4 contamos 1-2-3 (como un vals que baila: Cumpleaños Feliz, Danse Macabre).',
          'El pulso 1 siempre se siente un poquito más fuerte que los demás.'
        ],
        audioDemos: [
          {
            label: 'Sentir un 3/4 (Vals: 1-2-3)',
            emoji: '💃',
            steps: [
              { midis: [60], delayMs: 0, durationSec: 0.4 },
              { midis: [64], delayMs: 420, durationSec: 0.35 },
              { midis: [67], delayMs: 840, durationSec: 0.35 },
              { midis: [60], delayMs: 1260, durationSec: 0.4 },
              { midis: [64], delayMs: 1680, durationSec: 0.35 },
              { midis: [67], delayMs: 2100, durationSec: 0.45 }
            ]
          }
        ]
      },
      {
        id: 'n3-s2',
        heading: '¡Llegan las Corcheas! (Medio tiempo)',
        teacherMessage:
          'Cuando dos notas van rapidito dentro de un solo pulso, son Corcheas. ¡Entran 2 corcheas en el tiempo de 1 negra!',
        bullets: [
          'Una corchea dura 1/2 tiempo (medio pulso).',
          'Dos corcheas juntas suenan "TI-TI" mientras una negra suena "TA".',
          'Si un pasaje tiene muchas corcheas, bajá la velocidad al 60% o 75% para practicar.'
        ],
        visual: {
          type: 'rhythm',
          caption: 'Comparación: dos corcheas entran exactas dentro de una negra',
          items: [
            { symbol: '♩', name: 'Negra', beats: '1 tiempo', clap: 'TA', color: 'text-sky-300' },
            { symbol: '♫', name: '2 Corcheas', beats: '1/2 + 1/2 = 1 tiempo', clap: 'TI - TI', color: 'text-fuchsia-300' },
            { symbol: '𝅗𝅥.', name: 'Blanca con puntillo', beats: '3 tiempos', clap: 'TA - A - A', color: 'text-amber-300' }
          ]
        },
        audioDemos: [
          {
            label: 'Oír: Negra · 2 Corcheas · Negra',
            emoji: '⚡',
            steps: [
              { midis: [67], delayMs: 0, durationSec: 0.4 },
              { midis: [69], delayMs: 480, durationSec: 0.2 },
              { midis: [67], delayMs: 720, durationSec: 0.2 },
              { midis: [64], delayMs: 960, durationSec: 0.5 }
            ]
          }
        ]
      },
      {
        id: 'n3-s3',
        heading: 'Pasos vecinos vs. Saltos (¡hasta el Do agudo!)',
        teacherMessage:
          'En canciones como Cumpleaños Feliz ya no tocamos solo 5 teclas seguidas: a veces la melodía da un salto grande hasta el Do 5.',
        bullets: [
          'Un paso vecino va de una tecla a la de al lado (como Do → Re).',
          'Un salto saltea una o más teclas (como Sol → Do agudo).',
          'Antes de saltar, mirá la tecla destino con los ojos y abrí suave la mano.'
        ],
        visual: {
          type: 'keyboard',
          caption: 'En Cumpleaños Feliz usamos notas desde Sol 4 hasta Do 5 (y más!)',
          highlightMidis: [60, 67, 69, 71, 72],
          labels: { 60: 'Do4', 67: 'Sol', 69: 'La', 71: 'Si', 72: 'Do5' },
          startMidi: 60,
          endMidi: 72
        }
      }
    ],
    quiz: [
      {
        id: 'n3-q1',
        prompt: '¿Cuántas corcheas caben dentro de 1 negra?',
        options: ['1 corchea', '2 corcheas', '4 corcheas'],
        correctIndex: 1,
        explanation: '¡Exacto! Cada corchea dura medio tiempo, así que 2 corcheas juntas duran lo mismo que 1 negra.'
      },
      {
        id: 'n3-q2',
        prompt: 'Un vals como Cumpleaños Feliz o Danse Macabre está en compás de 3/4. ¿Hasta cuánto contamos?',
        options: ['1 - 2', '1 - 2 - 3', '1 - 2 - 3 - 4'],
        correctIndex: 1,
        explanation: '¡Súper! El 3 de arriba nos indica que cada compás tiene 3 pulsos: UN-dos-tres.'
      }
    ]
  },

  'nivel-4': {
    courseId: 'nivel-4',
    title: 'Clase 4: La Mano Izquierda y la Clave de Fa',
    subtitle: 'Cómo leer las notas graves y colocar los dedos en espejo',
    emoji: '🤚',
    durationLabel: '3 min',
    slides: [
      {
        id: 'n4-s1',
        heading: '¿Por qué existe la Clave de Fa?',
        teacherMessage:
          'El piano tiene muchas notas graves a la izquierda del Do Central. Para no dibujar mil rayitas abajo de la Clave de Sol, usamos la Clave de Fa (𝄢).',
        bullets: [
          'La Clave de Fa se lee con la mano izquierda.',
          'Los dos puntitos de la Clave de Fa abrazan la 4.ª línea: ¡esa nota es Fa 3!',
          'Las notas graves le dan cuerpo, ritmo y profundidad a las canciones.'
        ],
        visual: {
          type: 'staff',
          caption: 'Posición de mano izquierda en Clave de Fa (Do 3 a Sol 3)',
          clef: 'bass',
          highlights: [
            { note: 'Do 3', position: '2.º espacio · Dedo 5 (meñique)', color: 'bg-rose-500/20 text-rose-200 border-rose-400/40' },
            { note: 'Re 3', position: '3.ª línea · Dedo 4', color: 'bg-orange-500/20 text-orange-200 border-orange-400/40' },
            { note: 'Mi 3', position: '3.º espacio · Dedo 3', color: 'bg-amber-500/20 text-amber-200 border-amber-400/40' },
            { note: 'Fa 3', position: '4.ª línea (entre los 2 puntitos) · Dedo 2', color: 'bg-emerald-500/20 text-emerald-200 border-emerald-400/40' },
            { note: 'Sol 3', position: '4.º espacio · Dedo 1 (pulgar)', color: 'bg-sky-500/20 text-sky-200 border-sky-400/40' }
          ]
        },
        audioDemos: [
          {
            label: 'Escuchar Do 3 → Sol 3 (graves)',
            emoji: '🐻',
            steps: [
              { midis: [48], delayMs: 0, durationSec: 0.5 },
              { midis: [50], delayMs: 360, durationSec: 0.5 },
              { midis: [52], delayMs: 720, durationSec: 0.5 },
              { midis: [53], delayMs: 1080, durationSec: 0.5 },
              { midis: [55], delayMs: 1440, durationSec: 0.9 }
            ]
          }
        ]
      },
      {
        id: 'n4-s2',
        heading: 'Tus manos son un espejo',
        teacherMessage:
          '¡Ojo con este truco! Como tus pulgares siempre son el dedo 1, en la mano izquierda el meñique (5) queda en Do 3 y el pulgar (1) queda en Sol 3.',
        bullets: [
          'En la derecha: 1=Do, 2=Re, 3=Mi, 4=Fa, 5=Sol.',
          'En la izquierda: 5=Do, 4=Re, 3=Mi, 2=Fa, 1=Sol.',
          'El dedo 3 (mayor) queda siempre en Mi en ambas manos.'
        ],
        visual: {
          type: 'fingers',
          caption: 'Mano izquierda en espejo: Meñique (5) en Do 3 hasta Pulgar (1) en Sol 3',
          hand: 'left'
        }
      }
    ],
    quiz: [
      {
        id: 'n4-q1',
        prompt: 'Cuando tocás Do 3 a Sol 3 con la mano izquierda, ¿qué dedo va en Do 3?',
        options: ['Dedo 1 (pulgar)', 'Dedo 3 (mayor)', 'Dedo 5 (meñique)'],
        correctIndex: 2,
        explanation: '¡Brillante! En la mano izquierda el meñique (dedo 5) se apoya en la nota más grave: Do 3.'
      },
      {
        id: 'n4-q2',
        prompt: '¿Qué mano suele tocar las notas escritas en Clave de Fa?',
        options: ['La mano izquierda (sonidos graves)', 'La mano derecha (sonidos agudos)', 'Solo los pies'],
        correctIndex: 0,
        explanation: '¡Así es! La Clave de Fa muestra el registro grave para la mano izquierda.'
      }
    ]
  },

  'nivel-5': {
    courseId: 'nivel-5',
    title: 'Clase 5: Acordes y El Gran Pentagrama (2 Manos)',
    subtitle: 'Cómo se arman los acordes y el secreto para juntar las dos manos',
    emoji: '🎹',
    durationLabel: '3 min',
    slides: [
      {
        id: 'n5-s1',
        heading: '¿Qué es un Acorde? (Tríadas)',
        teacherMessage:
          'Cuando tocás 3 notas al mismo tiempo con una armonía linda, estás tocando un acorde. ¡Es el truco para sonar como una banda entera!',
        bullets: [
          'El acorde de Do Mayor se forma tocando Do + Mi + Sol juntos (dedos 1, 3 y 5).',
          'Fijate el patrón: tocás una blanca, salteás una, tocás la siguiente, salteás una y tocás la tercera.',
          'En el pentagrama, un acorde se dibuja como bolitas apiladas en una misma columna.'
        ],
        visual: {
          type: 'keyboard',
          caption: 'Acorde de Do Mayor: Do + Mi + Sol al mismo tiempo (dedos 1 - 3 - 5)',
          highlightMidis: [60, 64, 67],
          labels: { 60: '1 Do', 64: '3 Mi', 67: '5 Sol' },
          startMidi: 60,
          endMidi: 71
        },
        audioDemos: [
          {
            label: 'Acorde Do Mayor',
            emoji: '☀️',
            steps: [{ midis: [60, 64, 67], delayMs: 0, durationSec: 1.2 }]
          },
          {
            label: 'Los 3 Acordes: Do · Fa · Sol',
            emoji: '✨',
            steps: [
              { midis: [60, 64, 67], delayMs: 0, durationSec: 0.75 },
              { midis: [65, 69, 72], delayMs: 800, durationSec: 0.75 },
              { midis: [67, 71, 74], delayMs: 1600, durationSec: 0.75 },
              { midis: [60, 64, 67], delayMs: 2400, durationSec: 1.1 }
            ]
          }
        ]
      },
      {
        id: 'n5-s2',
        heading: 'El Gran Pentagrama: ¡Las dos manos a la vez!',
        teacherMessage:
          'Cuando tocamos a dos manos unimos los dos pentagramas: el de arriba (Clave de Sol) es para tu derecha y el de abajo (Clave de Fa) para tu izquierda.',
        bullets: [
          'Las notas alineadas en la misma columna vertical se tocan al mismo instante.',
          'Truco de pianistas: primero mirá qué toca cada mano, y recién después juntalas bien lento.',
          'En Modo Espera podés apretar una nota primero y sumar la otra sin presión.'
        ],
        visual: {
          type: 'staff',
          caption: 'Gran Pentagrama: Derecha arriba (melodía) + Izquierda abajo (bajo)',
          clef: 'grand',
          highlights: [
            { note: 'Arriba · Clave de Sol', position: 'Mano Derecha (canta la melodía)', color: 'bg-sky-500/20 text-sky-200 border-sky-400/40' },
            { note: 'Abajo · Clave de Fa', position: 'Mano Izquierda (acompaña con bajos)', color: 'bg-indigo-500/20 text-indigo-200 border-indigo-400/40' }
          ]
        }
      }
    ],
    quiz: [
      {
        id: 'n5-q1',
        prompt: '¿Qué tres notas forman el acorde de Do Mayor?',
        options: ['Do + Re + Mi', 'Do + Mi + Sol', 'Do + Fa + La'],
        correctIndex: 1,
        explanation: '¡Perfecto! Do + Mi + Sol (salteando una tecla blanca entre cada una) forman el acorde de Do Mayor.'
      },
      {
        id: 'n5-q2',
        prompt: 'En el Gran Pentagrama, ¿qué significa cuando una nota de arriba y una de abajo están alineadas en vertical?',
        options: [
          'Que se tocan juntas al mismo tiempo',
          'Que primero va la de arriba y después la de abajo',
          'Que solo se toca la más alta'
        ],
        correctIndex: 0,
        explanation: '¡Exacto! Todo lo que está en la misma columna vertical suena simultáneamente.'
      }
    ]
  },

  'nivel-6': {
    courseId: 'nivel-6',
    title: 'Clase 6: Teclas Negras (# y b), Tonalidades y Concierto',
    subtitle: 'Sostenidos, bemoles, modo mayor vs menor y cómo dominar obras famosas',
    emoji: '👑',
    durationLabel: '3 min',
    slides: [
      {
        id: 'n6-s1',
        heading: '¿Qué significan los símbolos # (Sostenido) y b (Bemol)?',
        teacherMessage:
          '¡Ya estás lista para las teclas negras! Las obras famosas como Para Elisa, Danse Macabre y River Flows in You usan sostenidos y bemoles para sonar mágicas.',
        bullets: [
          'Sostenido (#): subís a la tecla inmediata de la DERECHA (medio tono más agudo). Ej: Fa# es la negra a la derecha de Fa.',
          'Bemol (b): bajás a la tecla inmediata de la IZQUIERDA (medio tono más grave). Ej: Sib es la negra a la izquierda de Si.',
          '¡Curiosidad! La misma tecla negra puede tener dos nombres: La# y Sib son la misma tecla.'
        ],
        visual: {
          type: 'accidentals',
          caption: 'Las teclas negras más usadas en tus obras de concierto',
          examples: [
            { symbol: 'Fa#', name: 'Fa Sostenido', rule: 'Derecha de Fa', example: 'Minueto de Bach, Danse Macabre', midi: 66 },
            { symbol: 'Sol#', name: 'Sol Sostenido', rule: 'Derecha de Sol', example: 'River Flows in You, Para Elisa', midi: 68 },
            { symbol: 'Do#', name: 'Do Sostenido', rule: 'Derecha de Do', example: 'River Flows in You', midi: 61 },
            { symbol: 'Sib', name: 'Si Bemol', rule: 'Izquierda de Si', example: 'Danse Macabre (Sol menor)', midi: 70 }
          ]
        },
        audioDemos: [
          {
            label: 'Oír Fa → Fa# (sube)',
            emoji: '⬆️',
            steps: [
              { midis: [65], delayMs: 0, durationSec: 0.5 },
              { midis: [66], delayMs: 480, durationSec: 0.85 }
            ]
          },
          {
            label: 'Oír Si → Sib (baja)',
            emoji: '⬇️',
            steps: [
              { midis: [71], delayMs: 0, durationSec: 0.5 },
              { midis: [70], delayMs: 480, durationSec: 0.85 }
            ]
          }
        ]
      },
      {
        id: 'n6-s2',
        heading: 'Mayor (brillante) vs. Menor (misterioso)',
        teacherMessage:
          'Solo cambiando una nota por una tecla negra cambia toda la emoción de la música. ¡Escuchá la diferencia!',
        bullets: [
          'Una tonalidad Mayor (como La Mayor en River Flows in You) suena luminosa y dulce.',
          'Una tonalidad Menor (como Sol menor en Danse Macabre) suena misteriosa y dramática.',
          'Las dinámicas también importan: tocar suave (piano) y más fuerte (forte) hace que la música respire.'
        ],
        audioDemos: [
          {
            label: 'Sol Mayor (Alegre ☀️)',
            emoji: '☀️',
            steps: [{ midis: [67, 71, 74], delayMs: 0, durationSec: 1.2 }]
          },
          {
            label: 'Sol Menor (Misterioso 🌙)',
            emoji: '🎻',
            steps: [{ midis: [67, 70, 74], delayMs: 0, durationSec: 1.2 }]
          }
        ]
      },
      {
        id: 'n6-s3',
        heading: 'Método de concertista para aprender cualquier obra',
        teacherMessage:
          'En la sección LIBRE (Cancionero) podés elegir obras difíciles como River Flows in You o Danse Macabre. Así es como las estudian los pianistas profesionales:',
        bullets: [
          '1. Escuchá la Demo una vez para conocer la melodía de oído.',
          '2. Practicá en Modo Espera hasta que tus dedos encuentren solitos las teclas negras.',
          '3. Pasá a Modo Ritmo al 50% o 60% de velocidad y subí de a 10% cuando te salga sin errores.'
        ]
      }
    ],
    quiz: [
      {
        id: 'n6-q1',
        prompt: 'Si la partitura dice Fa# (Fa Sostenido), ¿hacia dónde te movés desde Fa?',
        options: [
          'Una tecla hacia la derecha (la tecla negra de arriba)',
          'Una tecla hacia la izquierda',
          'Dos teclas blancas hacia la derecha'
        ],
        correctIndex: 0,
        explanation: '¡Exacto! El sostenido (#) siempre sube medio tono hacia la derecha.'
      },
      {
        id: 'n6-q2',
        prompt: 'Si una obra tiene Sib (Si Bemol), ¿dónde está esa tecla?',
        options: [
          'A la derecha de Si',
          'A la izquierda de Si (la tecla negra vecina)',
          'Es la misma tecla que Do'
        ],
        correctIndex: 1,
        explanation: '¡Brillante! El bemol (b) siempre baja medio tono hacia la izquierda.'
      }
    ]
  },

  'nivel-7': {
    courseId: 'nivel-7',
    title: 'Clase 7: Lectura Veloz de Partituras y el Truco del Pulgar',
    subtitle: 'Notas ancla, pasos vs. saltos en el pentagrama y el pase ninja del pulgar',
    emoji: '🐾',
    durationLabel: '3 min',
    slides: [
      {
        id: 'n7-s1',
        heading: 'Notas Ancla en Clave de Sol y Clave de Fa',
        teacherMessage:
          '¿Sabías el secreto de los pianistas que leen partituras rapidísimo? ¡No cuentan todas las líneas desde abajo! Se acuerdan de 4 "notas ancla" y desde ahí ubican a todas las vecinas en un segundo.',
        bullets: [
          'En Clave de Sol (arriba): Do Central (rayita extra abajo) y Sol 4 (2.ª línea, donde nace el rulo de la clave).',
          'En Clave de Fa (abajo): Fa 3 (4.ª línea, abrazada por los dos puntitos) y Do 3 (2.º espacio).',
          'Cuando ves una nota pegada a un ancla, ya sabés cuál es al instante sin ponerte a contar línea por línea.'
        ],
        visual: {
          type: 'staff',
          caption: 'Tus 4 Notas Ancla: el GPS mágico para leer cualquier partitura súper rápido',
          clef: 'grand',
          highlights: [
            {
              note: 'Sol 4 · Clave de Sol',
              position: '2.ª línea (¡donde se enrolla el rulo de 𝄞!)',
              color: 'bg-sky-500/20 text-sky-200 border-sky-400/40'
            },
            {
              note: 'Do 4 · Do Central',
              position: 'Rayita extra justo en el medio entre ambas claves',
              color: 'bg-rose-500/20 text-rose-200 border-rose-400/40'
            },
            {
              note: 'Fa 3 · Clave de Fa',
              position: '4.ª línea (¡entre los dos puntitos de 𝄢!)',
              color: 'bg-emerald-500/20 text-emerald-200 border-emerald-400/40'
            },
            {
              note: 'Do 3 · Bajo Ancla',
              position: '2.º espacio de Clave de Fa (base grave)',
              color: 'bg-indigo-500/20 text-indigo-200 border-indigo-400/40'
            }
          ]
        },
        audioDemos: [
          {
            label: 'Anclas en Clave de Fa (Do 3 · Fa 3)',
            emoji: '🐻',
            steps: [
              { midis: [48], delayMs: 0, durationSec: 0.55 },
              { midis: [53], delayMs: 500, durationSec: 0.7 },
              { midis: [48, 53], delayMs: 1120, durationSec: 0.9 }
            ]
          },
          {
            label: 'Anclas en Clave de Sol (Do 4 · Sol 4)',
            emoji: '🐦',
            steps: [
              { midis: [60], delayMs: 0, durationSec: 0.55 },
              { midis: [67], delayMs: 500, durationSec: 0.7 },
              { midis: [60, 67], delayMs: 1120, durationSec: 0.9 }
            ]
          },
          {
            label: 'Comparar Graves → Agudos',
            emoji: '✨',
            steps: [
              { midis: [48], delayMs: 0, durationSec: 0.45 },
              { midis: [53], delayMs: 400, durationSec: 0.45 },
              { midis: [60], delayMs: 800, durationSec: 0.45 },
              { midis: [67], delayMs: 1200, durationSec: 0.95 }
            ]
          }
        ]
      },
      {
        id: 'n7-s2',
        heading: 'Pasos vs. Saltos (Intervalos de 2.ª, 3.ª y 5.ª)',
        teacherMessage:
          'Leer partituras también es mirar distancias. Apenas ves dos bolitas seguidas, tus ojos ya descubren si caminan pegaditas o si pegan un salto.',
        bullets: [
          'Paso (2.ª): va de línea a espacio vecino (o espacio a línea). En el piano son teclas pegadas, como Do → Re.',
          'Salto de 3.ª: va de línea a línea (o de espacio a espacio). Salteás 1 tecla blanca, como Do → Mi.',
          'Salto de 5.ª: salta dos líneas hacia arriba (Do → Sol), ¡suena heroico como el comienzo de una película de aventuras!'
        ],
        visual: {
          type: 'keyboard',
          caption: 'Distancias desde Do: Paso de 2.ª (Re), Salto de 3.ª (Mi) y Salto de 5.ª (Sol)',
          highlightMidis: [60, 62, 64, 67],
          labels: { 60: 'Do', 62: '2.ª Re', 64: '3.ª Mi', 67: '5.ª Sol' },
          startMidi: 60,
          endMidi: 72
        },
        audioDemos: [
          {
            label: 'Paso de 2.ª (Do → Re)',
            emoji: '👣',
            steps: [
              { midis: [60], delayMs: 0, durationSec: 0.45 },
              { midis: [62], delayMs: 420, durationSec: 0.75 }
            ]
          },
          {
            label: 'Salto de 3.ª (Do → Mi)',
            emoji: '🦘',
            steps: [
              { midis: [60], delayMs: 0, durationSec: 0.45 },
              { midis: [64], delayMs: 420, durationSec: 0.75 }
            ]
          },
          {
            label: 'Salto de 5.ª (Do → Sol)',
            emoji: '🚀',
            steps: [
              { midis: [60], delayMs: 0, durationSec: 0.45 },
              { midis: [67], delayMs: 420, durationSec: 0.85 }
            ]
          }
        ]
      },
      {
        id: 'n7-s3',
        heading: 'El Truco Secreto del Pulgar (Escala Completa)',
        teacherMessage:
          'Tenés 5 dedos, pero una escala entera tiene 8 notas (de Do 4 hasta Do 5). ¿Cómo hacés para tocarlas todas seguiditas sin frenar? ¡Con el pase ninja del pulgar por abajo!',
        bullets: [
          'Al subir con la derecha: tocás Do (1), Re (2), Mi (3) y pasás el pulgar (1) suavecito por ABAJO para caer en Fa.',
          'Después seguís re cómoda con todos los dedos: Fa (1), Sol (2), La (3), Si (4) y Do agudo (5). ¡Fórmula 1-2-3 → 1-2-3-4-5!',
          'Al bajar hacés el espejo: 5-4-3-2-1 y el dedo 3 (mayor) cruza por ARRIBA del pulgar para bajar por Mi, Re y Do.'
        ],
        visual: {
          type: 'keyboard',
          caption: 'Escala de Do Mayor completa con pase del pulgar en Fa: 1-2-3 · 1-2-3-4-5',
          highlightMidis: [60, 62, 64, 65, 67, 69, 71, 72],
          labels: {
            60: '1 Do',
            62: '2 Re',
            64: '3 Mi',
            65: '1 Fa*',
            67: '2 Sol',
            69: '3 La',
            71: '4 Si',
            72: '5 Do'
          },
          startMidi: 60,
          endMidi: 72
        },
        audioDemos: [
          {
            label: 'Escala de Do Mayor completa (ida y vuelta)',
            emoji: '🌈',
            steps: [
              { midis: [60], delayMs: 0, durationSec: 0.34 },
              { midis: [62], delayMs: 260, durationSec: 0.34 },
              { midis: [64], delayMs: 520, durationSec: 0.34 },
              { midis: [65], delayMs: 780, durationSec: 0.34 },
              { midis: [67], delayMs: 1040, durationSec: 0.34 },
              { midis: [69], delayMs: 1300, durationSec: 0.34 },
              { midis: [71], delayMs: 1560, durationSec: 0.34 },
              { midis: [72], delayMs: 1820, durationSec: 0.52 },
              { midis: [71], delayMs: 2240, durationSec: 0.34 },
              { midis: [69], delayMs: 2500, durationSec: 0.34 },
              { midis: [67], delayMs: 2760, durationSec: 0.34 },
              { midis: [65], delayMs: 3020, durationSec: 0.34 },
              { midis: [64], delayMs: 3280, durationSec: 0.34 },
              { midis: [62], delayMs: 3540, durationSec: 0.34 },
              { midis: [60], delayMs: 3800, durationSec: 0.9 }
            ]
          }
        ]
      }
    ],
    quiz: [
      {
        id: 'n7-q1',
        prompt: 'En la Clave de Fa, ¿qué nota ancla vive en la 4.ª línea, abrazada por los dos puntitos?',
        options: ['Do Central', 'Fa 3', 'Sol 4'],
        correctIndex: 1,
        explanation: '¡Exacto! Los dos puntitos de la Clave de Fa siempre señalan la 4.ª línea: Fa 3.'
      },
      {
        id: 'n7-q2',
        prompt: 'Si en el pentagrama una nota está en una línea y la siguiente en la línea de arriba (línea → línea), ¿qué es?',
        options: ['Un paso de 2.ª', 'Un salto de 3.ª', 'Una nota repetida'],
        correctIndex: 1,
        explanation: '¡Genia! De línea a línea (o de espacio a espacio) siempre es un salto de 3.ª, salteando una tecla.'
      },
      {
        id: 'n7-q3',
        prompt: 'Al subir la escala de Do Mayor con la mano derecha (1-2-3 → 1-2-3-4-5), ¿en qué nota pasa el pulgar por abajo?',
        options: ['En Fa (justo después de Mi con el dedo 3)', 'En Sol', 'En Si'],
        correctIndex: 0,
        explanation: '¡Súper! Tocás Do-Re-Mi (1-2-3) y pasás el pulgar por abajo directo a Fa para seguir cómoda hasta Do 5.'
      }
    ]
  },

  'nivel-8': {
    courseId: 'nivel-8',
    title: 'Clase 8: Acordes Mayores, Menores e Inversiones Pop',
    subtitle: 'Tríadas Mayor vs. Menor, la fórmula mágica de 4 acordes y cambios suaves con inversiones',
    emoji: '✨',
    durationLabel: '4 min',
    slides: [
      {
        id: 'n8-s1',
        heading: 'Cómo Armar Cualquier Acorde (Tríadas Mayor vs. Menor)',
        teacherMessage:
          'Para armar una tríada en teclas blancas acordate de esta rima: "Tocá una, salteá una, tocá una, salteá una, tocá una". ¡Ahora escuchá qué distinta emoción tienen un acorde Mayor y uno Menor!',
        bullets: [
          'Acorde Mayor (alegre y soleado ☀️): cuenta 4 semitonos y después 3 (fórmula 4 + 3). Ejemplo: Do – Mi – Sol.',
          'Acorde Menor (emotivo o misterioso 🌙): cuenta primero 3 semitonos y después 4 (fórmula 3 + 4). Ejemplo: La – Do – Mi.',
          'Fijate qué loco: ¡solo bajando la nota del medio un pasito, un acorde feliz se vuelve misterioso!'
        ],
        visual: {
          type: 'keyboard',
          caption: 'La Menor (La-Do-Mi) y Do Mayor (Do-Mi-Sol) comparten Do y Mi: ¡tocá y compará!',
          highlightMidis: [57, 60, 64, 67],
          labels: { 57: 'La (Am)', 60: 'Do', 64: 'Mi', 67: 'Sol (C)' },
          startMidi: 57,
          endMidi: 71
        },
        audioDemos: [
          {
            label: 'Do Mayor (Alegre · 4+3)',
            emoji: '☀️',
            steps: [{ midis: [60, 64, 67], delayMs: 0, durationSec: 1.25 }]
          },
          {
            label: 'La Menor (Emotivo · 3+4)',
            emoji: '🌙',
            steps: [{ midis: [57, 60, 64], delayMs: 0, durationSec: 1.25 }]
          },
          {
            label: 'Comparar Mayor → Menor',
            emoji: '🎭',
            steps: [
              { midis: [60, 64, 67], delayMs: 0, durationSec: 0.9 },
              { midis: [60, 63, 67], delayMs: 1000, durationSec: 1.15 }
            ]
          }
        ]
      },
      {
        id: 'n8-s2',
        heading: 'La Fórmula Mágica de 4 Acordes (C · G · Am · F)',
        teacherMessage:
          '¿Querés conocer el secreto mejor guardado del pop, Disney y el anime? ¡Cientos de canciones súper famosas usan exactamente estos 4 acordes en el mismo orden!',
        bullets: [
          'C (Do Mayor) → G (Sol Mayor) → Am (La Menor) → F (Fa Mayor). En letras internacionales, la "m" chiquita quiere decir menor.',
          'Cada acorde aporta una emoción distinta: alegría (C), energía (G), suspiro emotivo (Am) y abrazo cálido (F).',
          'Apenas los escuches juntos vas a notar que suenan al toque como una canción de película o pop.'
        ],
        visual: {
          type: 'staff',
          caption: 'La rueda estrella del Pop: C · G · Am · F (se repite en bucle y suena increíble)',
          clef: 'grand',
          highlights: [
            {
              note: 'C · Do Mayor',
              position: 'Do + Mi + Sol (arranque brillante ☀️)',
              color: 'bg-sky-500/20 text-sky-200 border-sky-400/40'
            },
            {
              note: 'G · Sol Mayor',
              position: 'Sol + Si + Re (empuje y luz ✨)',
              color: 'bg-amber-500/20 text-amber-200 border-amber-400/40'
            },
            {
              note: 'Am · La Menor',
              position: 'La + Do + Mi (toque emotivo 💜)',
              color: 'bg-fuchsia-500/20 text-fuchsia-200 border-fuchsia-400/40'
            },
            {
              note: 'F · Fa Mayor',
              position: 'Fa + La + Do (abrazo que vuelve a C 🌸)',
              color: 'bg-emerald-500/20 text-emerald-200 border-emerald-400/40'
            }
          ]
        },
        audioDemos: [
          {
            label: 'Escuchar los 4 Acordes Pop (C · G · Am · F)',
            emoji: '🎤',
            steps: [
              { midis: [48, 60, 64, 67], delayMs: 0, durationSec: 0.85 },
              { midis: [43, 59, 62, 67], delayMs: 900, durationSec: 0.85 },
              { midis: [45, 60, 64, 69], delayMs: 1800, durationSec: 0.85 },
              { midis: [41, 60, 65, 69], delayMs: 2700, durationSec: 0.85 },
              { midis: [48, 60, 64, 67], delayMs: 3600, durationSec: 1.25 }
            ]
          }
        ]
      },
      {
        id: 'n8-s3',
        heading: 'El Truco de las Inversiones (¡Sin Saltar la Mano!)',
        teacherMessage:
          'Si saltás con toda la mano cada vez que cambiás de acorde, es fácil perderse. ¡Las inversiones son el truco pro para pasar de un acorde a otro casi sin mover los dedos!',
        bullets: [
          'Una inversión usa exactamente las MISMAS 3 notas del acorde, pero acomodadas en otro orden (como cambiar de silla en la mesa).',
          'Mirá qué fácil: Do Mayor es Do–Mi–Sol. Para ir a Fa Mayor (Fa–La–Do), dejás el Do quieto y movés solo 2 dedos a Do–Fa–La.',
          'Tus dedos apenas caminan una tecla vecina y el cambio suena mucho más suave, fluido y elegante.'
        ],
        visual: {
          type: 'keyboard',
          caption: 'Inversión cómoda: Do–Mi–Sol pasa a Do–Fa–La ¡dejando el Do quieto como ancla!',
          highlightMidis: [60, 64, 65, 67, 69],
          labels: { 60: 'Do fijo', 64: 'Mi', 65: 'Fa', 67: 'Sol', 69: 'La' },
          startMidi: 60,
          endMidi: 72
        },
        audioDemos: [
          {
            label: 'Cambio suave con Inversiones (C → F → G → C)',
            emoji: '🪄',
            steps: [
              { midis: [60, 64, 67], delayMs: 0, durationSec: 0.85 },
              { midis: [60, 65, 69], delayMs: 900, durationSec: 0.85 },
              { midis: [59, 62, 67], delayMs: 1800, durationSec: 0.85 },
              { midis: [60, 64, 67], delayMs: 2700, durationSec: 1.25 }
            ]
          }
        ]
      }
    ],
    quiz: [
      {
        id: 'n8-q1',
        prompt: '¿Qué diferencia de sensación hay entre un acorde Mayor (4+3) y uno Menor (3+4)?',
        options: [
          'El Mayor suena alegre y brillante; el Menor suena emotivo o misterioso',
          'El Menor siempre se toca más rápido',
          'El Mayor solo se toca con la mano izquierda'
        ],
        correctIndex: 0,
        explanation: '¡Tal cual! Mayor (4+3) suena luminoso y alegre, mientras que Menor (3+4) tiene un color más emotivo o misterioso.'
      },
      {
        id: 'n8-q2',
        prompt: 'En la fórmula mágica de 4 acordes pop (C · G · Am · F), ¿qué indica la "m" en Am?',
        options: [
          'Que se toca con el meñique',
          'Que es un acorde Menor (La Menor)',
          'Que se toca muy fuerte'
        ],
        correctIndex: 1,
        explanation: '¡Brillante! En cifrado internacional, la "m" minúscula siempre significa Menor: Am = La Menor.'
      },
      {
        id: 'n8-q3',
        prompt: '¿Qué hacés cuando usás una inversión de acorde en el piano?',
        options: [
          'Tocás las mismas 3 notas en otro orden para cambiar de acorde sin saltar tanto la mano',
          'Tocás notas inventadas que no son del acorde',
          'Tocás el piano al revés con los ojos cerrados'
        ],
        correctIndex: 0,
        explanation: '¡Súper pro! Reordenar las mismas 3 notas deja tus dedos cerquita y hace que la música fluya súper suave.'
      }
    ]
  },

  'nivel-9': {
    courseId: 'nivel-9',
    title: 'Clase 9: Ritmo Pro, Puntillo, Síncopa y Tonalidades',
    subtitle: 'Ritmos de videojuegos, armaduras de Sol y Fa Mayor, e independencia de las dos manos',
    emoji: '🎮',
    durationLabel: '4 min',
    slides: [
      {
        id: 'n9-s1',
        heading: 'Puntillo y Síncopa (El Ritmo de los Videojuegos y Pop)',
        teacherMessage:
          '¿Viste que la música de videojuegos y pop tiene un ritmo saltarín que te dan ganas de bailar? ¡Ese truco se llama puntillo y síncopa!',
        bullets: [
          'Un puntillo (.) a la derecha de una nota le suma la MITAD de su valor: una Negra con puntillo (♩.) dura 1 + 0,5 = 1,5 pulsos.',
          'La síncopa ocurre cuando el acento cae de sorpresa ENTRE los pulsos (en el "y"), en vez de caer siempre en 1-2-3-4.',
          'Probalo aplaudiendo: contá "UN - y - DOS - y - TRES - y - CUA - y" y meté un acento sorpresa justo en el "y".'
        ],
        visual: {
          type: 'rhythm',
          caption: 'Las figuras con groove que le dan vida a tus canciones pop y de videojuegos',
          items: [
            {
              symbol: '♩.',
              name: 'Negra con puntillo',
              beats: '1,5 tiempos (1 + ½)',
              clap: 'TAA - a',
              color: 'text-amber-300'
            },
            {
              symbol: '♪',
              name: 'Corchea rebote',
              beats: '½ tiempo rápido',
              clap: 'ti!',
              color: 'text-fuchsia-300'
            },
            {
              symbol: '⚡',
              name: 'Síncopa',
              beats: 'Acento en el "y"',
              clap: 'TA · ti-TÁ · ti',
              color: 'text-emerald-300'
            }
          ]
        },
        audioDemos: [
          {
            label: 'Escuchar Ritmo con Puntillo y Síncopa',
            emoji: '🎮',
            steps: [
              { midis: [72], delayMs: 0, durationSec: 0.62, velocity: 0.78 },
              { midis: [67], delayMs: 690, durationSec: 0.22, velocity: 0.72 },
              { midis: [69], delayMs: 920, durationSec: 0.4, velocity: 0.75 },
              { midis: [67], delayMs: 1380, durationSec: 0.4, velocity: 0.72 },
              { midis: [64], delayMs: 1840, durationSec: 0.22, velocity: 0.68 },
              { midis: [67], delayMs: 2070, durationSec: 0.44, velocity: 0.88 },
              { midis: [69], delayMs: 2530, durationSec: 0.22, velocity: 0.72 },
              { midis: [60, 64, 72], delayMs: 2760, durationSec: 0.95, velocity: 0.82 }
            ]
          },
          {
            label: 'Pulso recto vs. Síncopa sorpresa',
            emoji: '🥁',
            steps: [
              { midis: [60], delayMs: 0, durationSec: 0.36 },
              { midis: [64], delayMs: 400, durationSec: 0.36 },
              { midis: [67], delayMs: 800, durationSec: 0.36 },
              { midis: [72], delayMs: 1200, durationSec: 0.45 },
              { midis: [60], delayMs: 1850, durationSec: 0.52 },
              { midis: [64], delayMs: 2450, durationSec: 0.2, velocity: 0.84 },
              { midis: [67], delayMs: 2650, durationSec: 0.38, velocity: 0.88 },
              { midis: [72], delayMs: 3050, durationSec: 0.85, velocity: 0.85 }
            ]
          }
        ]
      },
      {
        id: 'n9-s2',
        heading: 'Armaduras de Clave (Sol Mayor y Fa Mayor)',
        teacherMessage:
          'Imaginate dibujar un # delante de cada Fa en una partitura entera: ¡se gastarían cien lápices! Para ahorrar tinta y avisarte el "color" de la canción, los compositores usan la Armadura de Clave.',
        bullets: [
          'La Armadura son los # o b que aparecen una sola vez al lado de la clave: ¡valen para TODA la obra!',
          'Sol Mayor tiene 1 sostenido (Fa#): cada vez que veas un Fa en la partitura, tocás Fa# automáticamente.',
          'Fa Mayor tiene 1 bemol (Sib): cada vez que veas un Si, tocás Sib automáticamente.'
        ],
        visual: {
          type: 'accidentals',
          caption: 'Tocá cada armadura para escuchar la tecla clave que le da su color especial',
          examples: [
            {
              symbol: 'Sol M',
              name: '1 Sostenido · Fa#',
              rule: 'Todos los Fa → Fa#',
              example: 'Color brillante (Minueto de Bach)',
              midi: 66
            },
            {
              symbol: 'Fa M',
              name: '1 Bemol · Sib',
              rule: 'Todos los Si → Sib',
              example: 'Color cálido y dulce de cine',
              midi: 70
            },
            {
              symbol: 'Do M',
              name: '0 Alteraciones',
              rule: 'Solo teclas blancas',
              example: 'Sin # ni b al inicio del pentagrama',
              midi: 60
            }
          ]
        },
        audioDemos: [
          {
            label: 'Escala de Sol Mayor (¡con Fa#!)',
            emoji: '☀️',
            steps: [
              { midis: [67], delayMs: 0, durationSec: 0.32 },
              { midis: [69], delayMs: 270, durationSec: 0.32 },
              { midis: [71], delayMs: 540, durationSec: 0.32 },
              { midis: [72], delayMs: 810, durationSec: 0.32 },
              { midis: [74], delayMs: 1080, durationSec: 0.32 },
              { midis: [76], delayMs: 1350, durationSec: 0.32 },
              { midis: [78], delayMs: 1620, durationSec: 0.42, velocity: 0.86 },
              { midis: [79], delayMs: 1920, durationSec: 0.9 }
            ]
          },
          {
            label: 'Escala de Fa Mayor (¡con Sib!)',
            emoji: '🌸',
            steps: [
              { midis: [65], delayMs: 0, durationSec: 0.32 },
              { midis: [67], delayMs: 270, durationSec: 0.32 },
              { midis: [69], delayMs: 540, durationSec: 0.32 },
              { midis: [70], delayMs: 810, durationSec: 0.42, velocity: 0.86 },
              { midis: [72], delayMs: 1110, durationSec: 0.32 },
              { midis: [74], delayMs: 1380, durationSec: 0.32 },
              { midis: [76], delayMs: 1650, durationSec: 0.32 },
              { midis: [77], delayMs: 1920, durationSec: 0.9 }
            ]
          }
        ]
      },
      {
        id: 'n9-s3',
        heading: 'Cómo Entrenar Dos Manos Independientes',
        teacherMessage:
          'Hacer una cosa con la izquierda y otra distinta con la derecha parece un truco de magia, ¡pero es un superpoder que tu cerebro entrena súper fácil en 3 pasos!',
        bullets: [
          '1. Calentamiento en espejo: tocá 5 notas subiendo y bajando con las dos manos juntas para despertar todos los dedos.',
          '2. Izquierda en piloto automático: practicá el pulso firme del bajo hasta que tu mano izquierda lo haga relajada.',
          '3. Lento primero, rápido después: juntá ambas manos al 60% de velocidad; cuando tu cerebro lo entiende lento, después sale volando.'
        ],
        visual: {
          type: 'fingers',
          hand: 'both',
          caption: 'Entrenamiento a dos manos: izquierda marca el pulso firme y derecha canta la melodía'
        },
        audioDemos: [
          {
            label: 'Oír 2 Manos Independientes (Bajo + Melodía)',
            emoji: '🎹',
            steps: [
              { midis: [48, 64], delayMs: 0, durationSec: 0.45 },
              { midis: [67], delayMs: 420, durationSec: 0.38 },
              { midis: [55, 72], delayMs: 840, durationSec: 0.45 },
              { midis: [71], delayMs: 1260, durationSec: 0.38 },
              { midis: [53, 69], delayMs: 1680, durationSec: 0.45 },
              { midis: [67], delayMs: 2100, durationSec: 0.38 },
              { midis: [48, 64, 67, 72], delayMs: 2520, durationSec: 1.1 }
            ]
          }
        ]
      }
    ],
    quiz: [
      {
        id: 'n9-q1',
        prompt: 'Si el puntillo (.) suma la mitad del valor de la nota, ¿cuántos pulsos dura una Negra con puntillo (♩.)?',
        options: ['1 pulso', '1,5 pulsos (1 + medio pulso)', '3 pulsos'],
        correctIndex: 1,
        explanation: '¡Exacto! Una negra vale 1 pulso y el puntillo le agrega 0,5: en total dura 1,5 pulsos.'
      },
      {
        id: 'n9-q2',
        prompt: 'Si al lado de la clave aparece 1 sostenido en Fa (Sol Mayor), ¿cómo tocás los Fa de la canción?',
        options: [
          'Todos los Fa se tocan como Fa#',
          'Solo el primer Fa es Fa# y el resto blancos',
          'No se toca ningún Fa'
        ],
        correctIndex: 0,
        explanation: '¡Genia! La armadura de clave vale para toda la obra: en Sol Mayor, cada Fa suena Fa#.'
      },
      {
        id: 'n9-q3',
        prompt: '¿Cuál es el secreto para lograr que tus dos manos toquen cosas distintas sin enredarte?',
        options: [
          'Tocar rapidísimo desde el primer segundo',
          'Practicar el pulso de la izquierda hasta automatizarlo y juntar ambas manos bien lento',
          'Tocar solo con el dedo índice'
        ],
        correctIndex: 1,
        explanation: '¡Súper! Lento es rápido: cuando la izquierda va tranquila y juntás despacio, las dos manos se coordinan solas.'
      }
    ]
  },

  'nivel-10': {
    courseId: 'nivel-10',
    title: 'Clase 10: Expresión, Dinámicas, Pedal y Cómo Componer',
    subtitle: 'Tocar con emoción (p, mf, f), usar el pedal de sustain y crear tus propias canciones',
    emoji: '👑',
    durationLabel: '4 min',
    slides: [
      {
        id: 'n10-s1',
        heading: 'Dinámicas y Emoción (p, mf, f y Crescendo)',
        teacherMessage:
          'Tocar las notas correctas es genial, ¡pero las dinámicas son la magia que convierte notas sueltas en una historia que emociona de verdad!',
        bullets: [
          'p (piano) = suave y delicado, como patitas de gatito caminando en puntas de pie.',
          'mf (mezzo-forte) = volumen medio y cómodo, como cuando contás un cuento con voz natural.',
          'f (forte) = fuerte y brillante como un gran final de concierto, y Crescendo (<) es subir de a poquito de suave a fuerte.'
        ],
        visual: {
          type: 'rhythm',
          caption: 'Las dinámicas son tu paleta de volumen: ¡combiná susurros y finales épicos!',
          items: [
            {
              symbol: 'p',
              name: 'Piano (Suave)',
              beats: 'Patitas de michi 🐾',
              clap: 'susurro suave',
              color: 'text-sky-300'
            },
            {
              symbol: 'mf',
              name: 'Mezzo-forte',
              beats: 'Volumen medio 🎵',
              clap: 'voz natural',
              color: 'text-fuchsia-300'
            },
            {
              symbol: 'f',
              name: 'Forte (Fuerte)',
              beats: 'Gran final ✨',
              clap: '¡brillante!',
              color: 'text-amber-300'
            }
          ]
        },
        audioDemos: [
          {
            label: 'Escuchar Crescendo: suave (p) → fuerte (f)',
            emoji: '📈',
            steps: [
              { midis: [60, 64, 67], delayMs: 0, durationSec: 0.55, velocity: 0.22 },
              { midis: [62, 65, 69], delayMs: 560, durationSec: 0.55, velocity: 0.38 },
              { midis: [64, 67, 71], delayMs: 1120, durationSec: 0.55, velocity: 0.58 },
              { midis: [65, 69, 72], delayMs: 1680, durationSec: 0.55, velocity: 0.76 },
              { midis: [48, 60, 64, 67, 72], delayMs: 2240, durationSec: 1.35, velocity: 0.96 }
            ]
          },
          {
            label: 'Contraste: Gatito suave (p) vs. Final (f)',
            emoji: '🎭',
            steps: [
              { midis: [72], delayMs: 0, durationSec: 0.36, velocity: 0.22 },
              { midis: [71], delayMs: 340, durationSec: 0.36, velocity: 0.22 },
              { midis: [67], delayMs: 680, durationSec: 0.52, velocity: 0.25 },
              { midis: [48, 60, 64, 72], delayMs: 1380, durationSec: 1.0, velocity: 0.95 }
            ]
          }
        ]
      },
      {
        id: 'n10-s2',
        heading: 'El Secreto del Pedal de Sustain',
        teacherMessage:
          'El pedal derecho del piano (Sustain) es como una varita mágica que junta las notas en una nube soñadora… ¡siempre que levantes el pie a tiempo!',
        bullets: [
          'Al pisar el pedal derecho, las notas siguen flotando en el aire aunque levantes los dedos de las teclas.',
          'Regla de oro: levantá rápido el pie y volvelo a pisar cada vez que cambia el acorde, para que el sonido quede limpio y nunca "embarrado".',
          'Dejá el talón apoyado en el piso y mové solo la punta del pie, suave y sin golpear.'
        ],
        visual: {
          type: 'staff',
          caption: 'Receta del Pedal Limpio: pisar para unir y levantar al cambiar de acorde',
          clef: 'grand',
          highlights: [
            {
              note: '1. Tocá el acorde',
              position: 'Tus manos bajan suaves sobre las teclas',
              color: 'bg-sky-500/20 text-sky-200 border-sky-400/40'
            },
            {
              note: '2. Pisá el pedal',
              position: 'Las notas flotan juntas como nubes mágicas ☁️',
              color: 'bg-fuchsia-500/20 text-fuchsia-200 border-fuchsia-400/40'
            },
            {
              note: '3. Cambiá el acorde',
              position: '¡Levantá limpio el pie justo al cambiar!',
              color: 'bg-emerald-500/20 text-emerald-200 border-emerald-400/40'
            },
            {
              note: '4. Volvé a bajar',
              position: 'Sonido brillante, soñador y cero embarrado ✨',
              color: 'bg-amber-500/20 text-amber-200 border-amber-400/40'
            }
          ]
        },
        audioDemos: [
          {
            label: 'Arpegio soñador con cambio limpio de Pedal',
            emoji: '☁️',
            steps: [
              { midis: [48], delayMs: 0, durationSec: 1.55, velocity: 0.46 },
              { midis: [55], delayMs: 220, durationSec: 1.35, velocity: 0.42 },
              { midis: [60], delayMs: 440, durationSec: 1.15, velocity: 0.46 },
              { midis: [64], delayMs: 660, durationSec: 0.95, velocity: 0.52 },
              { midis: [67], delayMs: 880, durationSec: 0.8, velocity: 0.56 },
              { midis: [45], delayMs: 1750, durationSec: 1.6, velocity: 0.46 },
              { midis: [52], delayMs: 1970, durationSec: 1.4, velocity: 0.42 },
              { midis: [57], delayMs: 2190, durationSec: 1.2, velocity: 0.46 },
              { midis: [60], delayMs: 2410, durationSec: 1.05, velocity: 0.52 },
              { midis: [64], delayMs: 2630, durationSec: 1.15, velocity: 0.58 }
            ]
          }
        ]
      },
      {
        id: 'n10-s3',
        heading: '¡Tu Receta para Componer tus Propias Canciones!',
        teacherMessage:
          '¡Llegaste a la Clase 10! Ya sabés leer partituras, armar acordes, manejar el ritmo y tocar con emoción. ¡Ahora sos compositora oficial y podés inventar tu propia música!',
        bullets: [
          'Paso 1 (La base): elegí los 4 acordes mágicos (C · G · Am · F) y tocalos suavito con la mano izquierda.',
          'Paso 2 (Tu historia): con la mano derecha, improvisá usando cualquier tecla blanca (Do-Re-Mi-Fa-Sol-La-Si) y dejá silencios para que respire.',
          'Paso 3 (Tu estribillo): cuando encuentres una frase cortita que te encante, repetila dos veces, jugá con p y f, ¡y ponele nombre a tu canción!'
        ],
        visual: {
          type: 'keyboard',
          caption: 'Tu laboratorio de composición: ¡cualquier tecla blanca brilla sobre C · G · Am · F!',
          highlightMidis: [60, 62, 64, 67, 69, 72],
          labels: { 60: 'Do', 62: 'Re', 64: 'Mi', 67: 'Sol', 69: 'La', 72: 'Do5' },
          startMidi: 60,
          endMidi: 72
        },
        audioDemos: [
          {
            label: 'Escuchar una mini-canción inventada',
            emoji: '👑',
            steps: [
              { midis: [48, 55, 64], delayMs: 0, durationSec: 1.1, velocity: 0.5 },
              { midis: [67], delayMs: 360, durationSec: 0.4, velocity: 0.62 },
              { midis: [72], delayMs: 720, durationSec: 0.55, velocity: 0.68 },
              { midis: [43, 55, 71], delayMs: 1160, durationSec: 1.05, velocity: 0.52 },
              { midis: [69], delayMs: 1520, durationSec: 0.38, velocity: 0.6 },
              { midis: [67], delayMs: 1860, durationSec: 0.5, velocity: 0.6 },
              { midis: [45, 52, 64], delayMs: 2300, durationSec: 1.05, velocity: 0.52 },
              { midis: [67], delayMs: 2660, durationSec: 0.38, velocity: 0.64 },
              { midis: [69], delayMs: 3000, durationSec: 0.55, velocity: 0.68 },
              { midis: [41, 53, 65], delayMs: 3440, durationSec: 0.9, velocity: 0.54 },
              { midis: [64], delayMs: 3860, durationSec: 0.42, velocity: 0.62 },
              { midis: [48, 55, 60, 64, 72], delayMs: 4300, durationSec: 1.5, velocity: 0.66 }
            ]
          }
        ]
      }
    ],
    quiz: [
      {
        id: 'n10-q1',
        prompt: 'Cuando en una partitura ves las letras p (piano) y f (forte), ¿qué te están pidiendo?',
        options: [
          'Tocar rápido o lento',
          'Tocar suave (p) o fuerte (f) para darle emoción',
          'Cambiar de mano'
        ],
        correctIndex: 1,
        explanation: '¡Exacto! Las dinámicas como p, mf, f y crescendo hacen que tu piano cuente una historia llena de emoción.'
      },
      {
        id: 'n10-q2',
        prompt: 'Al usar el pedal de sustain, ¿cuándo conviene levantar y volver a pisar el pie?',
        options: [
          'Cada vez que cambia el acorde, para que el sonido quede limpio y cristalino',
          'Nunca, hay que dejarlo apretado toda la canción',
          'Solo cuando termina la música'
        ],
        correctIndex: 0,
        explanation: '¡Nivel concertista! Cambiar el pedal en cada acorde evita que las notas viejas ensucien las nuevas.'
      },
      {
        id: 'n10-q3',
        prompt: '¿Cuál es una receta infalible para componer tu primera canción en el piano?',
        options: [
          'Apretar todas las teclas juntas al azar',
          'Tocar los 4 acordes C · G · Am · F suave con la izquierda e improvisar con teclas blancas en la derecha',
          'Tocar siempre una sola nota sin cambiar'
        ],
        correctIndex: 1,
        explanation: '¡FELICITACIONES, GRADUADA DE TEORÍA! Ya tenés todas las herramientas para tocar y componer tu propia música. 👑🐾'
      }
    ]
  }
};

export function getTheoryForCourse(courseId: string): TheoryModule | undefined {
  return THEORY_MODULES[courseId];
}
