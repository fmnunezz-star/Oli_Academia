export interface TheoryAudioStep {
  midis: number[];
  delayMs: number;
  durationSec?: number;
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
  }
};

export function getTheoryForCourse(courseId: string): TheoryModule | undefined {
  return THEORY_MODULES[courseId];
}
