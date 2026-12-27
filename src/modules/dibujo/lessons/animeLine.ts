import type { DrawingLesson } from '../types';

const ANIME_MATERIALS = [
  'Lápiz celeste o HB suave',
  'Lápiz 2B y goma blanca',
  'Microfibra o marcador negro fino',
  'Lápices o marcadores de colores'
];

function animeSteps(slug: string): { coverImage: string; stepImages: string[] } {
  const base = `./images/dibujo/anime/${slug}`;
  return {
    coverImage: `${base}-paso-10.webp`,
    stepImages: Array.from({ length: 10 }, (_, i) => `${base}-paso-${i + 1}.webp`)
  };
}

/** Sección 1: Solo Caras y Ojos (3 lecciones · 10 pasos c/u) */
export const ANIME_CARAS_LESSONS: DrawingLesson[] = [
  {
    id: 'anime-rostro-frontal',
    levelId: 'nivel-anime-caras',
    order: 1,
    title: 'Rostro Anime Frontal',
    subtitle: 'Cabeza frontal estilo anime moderno: flequillo en puntas, broches y sonrisa feliz',
    emoji: '🌸',
    category: 'anime-caras',
    difficulty: 'Base',
    durationMinutes: 14,
    materials: ANIME_MATERIALS,
    ...animeSteps('rostro-frontal'),
    steps: [
      {
        title: 'Círculo de la cabeza y cruz central',
        instruction:
          'Con lápiz suave trazá un círculo bien redondo, la cruz central para ubicar los ojos y la curva delicada del mentón.',
        tip: 'No aprietes el lápiz: estas líneas son tu mapa suave para que ambos lados queden simétricos.',
        action: 'suave'
      },
      {
        title: 'Broches, cuello y hombros en guía',
        instruction:
          'Sumá los dos triangulitos de los broches a los costados de la cabeza, el cuello finito y los hombros en lápiz celeste.',
        tip: 'Fijate que los hombros caen suaves y apenas un poquito más anchos que la cabeza.',
        action: 'suave'
      },
      {
        title: 'Ojos grandes, nariz y sonrisa a lápiz',
        instruction:
          'Sobre las guías suaves bocetá los dos ojos redondos con sus iris, el puntito de la nariz y la sonrisa abierta.',
        tip: 'Dejá siempre un ojo de distancia en el medio para que la mirada quede armoniosa.',
        action: 'normal'
      },
      {
        title: 'Flequillo en puntas y coronilla',
        instruction:
          'Dibujá el flequillo cayendo en mechones puntiagudos sobre la frente, las cejas arriba y el volumen superior de la cabeza.',
        tip: 'Hacé el contorno del pelo un poquito por fuera del círculo guía para darle volumen real.',
        action: 'normal'
      },
      {
        title: 'Melena bob completa y broches',
        instruction:
          'Bajá los mechones curvos del bob abrazando las mejillas con puntas finas y detallá el borde ondeado de ambos broches.',
        tip: 'Curvar las puntas hacia adentro enmarca la cara y da el toque clásico del anime.',
        action: 'normal'
      },
      {
        title: 'Cuello blanco, moño y uniforme',
        instruction:
          'Completá el boceto a lápiz dibujando el cuello blanco redondeado, el moño central con sus cintas y los hombros del uniforme.',
        tip: 'Revisá que las líneas queden parejas antes de pasar a la tinta negra.',
        action: 'normal'
      },
      {
        title: 'Tinta negra en ojos y rostro',
        instruction:
          'Repasá con tinta negra firme las pestañas superiores bien curvas, los iris con sus brillos, la sonrisa y las rayitas de rubor.',
        tip: 'Hacé la pestaña superior más gruesa que la de abajo: eso da vida instantánea a la mirada.',
        action: 'firme'
      },
      {
        title: 'Entintado completo y goma limpia',
        instruction:
          'Entintá el pelo bob, los broches, el cuello y el moño con líneas bien nítidas. Cuando seque, borrá todas las guías celestes.',
        tip: 'Levantá suavemente la punta al terminar cada mechón para que acabe bien finito.',
        action: 'firme'
      },
      {
        title: 'Color anime en rostro, ojos y pelo',
        instruction:
          'Pintá el cabello en rosa pastel dejando la banda blanca de brillo arriba, los ojos en verde esmeralda con brillos nítidos, los broches y el rubor.',
        tip: 'Agregá una sombra cortita debajo del mentón y bajo el flequillo para dar efecto de serie anime.',
        action: 'color'
      },
      {
        title: 'Uniforme oscuro, dorado y toque final',
        instruction:
          'Completá pintando el uniforme en negro grafito, el ribete dorado bien parejo, el moño rojo vibrante y una sombrita suave en el cuello blanco.',
        tip: '¡Genial, Oli! Ya dominás la estructura frontal anime paso a paso.',
        action: 'color'
      }
    ],
    strokes: []
  },
  {
    id: 'anime-ojos-brillantes',
    levelId: 'nivel-anime-caras',
    order: 2,
    title: 'Ojos Anime Brillantes',
    subtitle: 'Ojos grandes estilo joya con pestañas curvas, destellos dorados y regla de separación',
    emoji: '💚',
    category: 'anime-caras',
    difficulty: 'Base',
    durationMinutes: 12,
    materials: ANIME_MATERIALS,
    ...animeSteps('ojos-brillantes'),
    steps: [
      {
        title: 'Eje central y franja de altura',
        instruction:
          'Trazá la línea vertical de simetría y las dos horizontales que marcan la altura exacta donde van a vivir los ojos.',
        tip: 'Usá el lápiz muy liviano para poder borrar estas guías sin dejar marca.',
        action: 'suave'
      },
      {
        title: 'Tres cajitas iguales y cejas guía',
        instruction:
          'Dividí la franja en tres bloques idénticos (un ojo de espacio libre al centro), encajá ambos óvalos y marcá las cejas arriba.',
        tip: 'La regla de "un ojo de separación en el medio" es el truco número uno del manga.',
        action: 'suave'
      },
      {
        title: 'Cejas y arcos de pestañas a lápiz',
        instruction:
          'Bocetá las dos cejas suaves, el pliegue del párpado arriba y las curvas superiores de las pestañas con sus puntitas.',
        tip: 'Hacé el arco más alto hacia el centro y dejalo bajar suave hacia los costados.',
        action: 'normal'
      },
      {
        title: 'Ojo izquierdo completo a lápiz',
        instruction:
          'Dibujá el ojo izquierdo entero: iris ovalado, pupila al centro, pestañitas externas y la línea suave del párpado inferior.',
        tip: 'Dejá que la pestaña superior tape un poquito la parte más alta del iris.',
        action: 'normal'
      },
      {
        title: 'Ojo derecho simétrico y naricita',
        instruction:
          'Copiá la misma forma en el ojo derecho mirando la altura del izquierdo, y agregá el pequeño punto curvo de la nariz abajo.',
        tip: 'Alejá un segundo tu hoja para chequear que los dos iris tengan el mismo tamaño.',
        action: 'normal'
      },
      {
        title: 'Tinta negra en cejas y pestañas altas',
        instruction:
          'Engrosá con tinta negra bien limpia las cejas y las pestañas superiores de ambos ojos sacando las colitas laterales.',
        tip: 'Dar más grosor en la curva superior hace que los ojos resalten incluso de lejos.',
        action: 'firme'
      },
      {
        title: 'Entintado de iris, brillos y estrellitas',
        instruction:
          'Entintá el borde de cada iris, la pupila central, los óvalos de brillo blanco y las pequeñas estrellitas de cuatro puntas adentro.',
        tip: 'Ubicá el brillo grande siempre del mismo lado en ambos ojos para que la luz sea coherente.',
        action: 'firme'
      },
      {
        title: 'Rayitas de rubor y limpieza con goma',
        instruction:
          'Agregá las rayitas diagonales de rubor debajo de cada ojo, entintá la naricita y borrá todas las guías celestes.',
        tip: 'Hacé las rayitas del rubor bien finitas y todas inclinadas en la misma dirección.',
        action: 'firme'
      },
      {
        title: 'Degradado esmeralda en ambos iris',
        instruction:
          'Pintá la mitad superior del iris verde esmeralda profundo y la parte inferior verde menta luminoso dejando los brillos en blanco papel.',
        tip: 'Cuanto más oscuro arriba y más clarito abajo quede el iris, ¡más brilla como una joya!',
        action: 'color'
      },
      {
        title: 'Estrellitas doradas y rubor rosado',
        instruction:
          'Pintá las estrellitas internas en amarillo dorado y sumá un halo suave de rubor rosado sobre las rayitas de las mejillas.',
        tip: '¡Mirada anime 100% profesional lista para usar en cualquier personaje!',
        action: 'color'
      }
    ],
    strokes: []
  },
  {
    id: 'anime-rostro-tres-cuartos',
    levelId: 'nivel-anime-caras',
    order: 3,
    title: 'Rostro Anime en 3/4',
    subtitle: 'Cabeza girada suavemente con mejilla redondita, eje curvo y sonrisa tierna',
    emoji: '🌷',
    category: 'anime-caras',
    difficulty: 'Base',
    durationMinutes: 14,
    materials: ANIME_MATERIALS,
    ...animeSteps('rostro-tres-cuartos'),
    steps: [
      {
        title: 'Esfera girada y cruz curva 3/4',
        instruction:
          'Trazá el círculo de la cabeza y dibujá la línea vertical curvada hacia la izquierda junto con la línea horizontal de los ojos.',
        tip: 'En 3/4 la cruz ya no es recta: sigue la redondez de la esfera.',
        action: 'suave'
      },
      {
        title: 'Mejilla en perspectiva, oreja y cuello',
        instruction:
          'Sumá la curva de la mejilla izquierda, la oreja a la derecha, los triángulos de los broches (el izquierdo más chico) y los hombros.',
        tip: 'Hacer el broche lejano más chico da sensación 3D inmediata.',
        action: 'suave'
      },
      {
        title: 'Ojos en perspectiva y sonrisa dulce',
        instruction:
          'Bocetá los dos ojos (el izquierdo apenitas más angosto por el giro), las cejas, la naricita y la sonrisa curva bien tierna.',
        tip: 'Fijate que ambos ojos miran hacia adelante con alegría.',
        action: 'normal'
      },
      {
        title: 'Flequillo despeinado y coronilla',
        instruction:
          'Dibujá el flequillo en puntas cruzando la frente y el mechoncito suelto arriba de la cabeza.',
        tip: 'Dejar un mechoncito suelto arriba le da frescura y vida al personaje.',
        action: 'normal'
      },
      {
        title: 'Cabello bob completo y broches',
        instruction:
          'Completá los mechones curvos del bob cayendo a ambos lados de la cara y detallá ambos broches con su borde festoneado.',
        tip: 'El pelo del lado cercano (derecha) se ve más amplio y con más capas que el lejano.',
        action: 'normal'
      },
      {
        title: 'Cuello marinero y moño a lápiz',
        instruction:
          'Terminá el boceto dibujando el cuello redondeado del uniforme, el moño rojo central y las mangas cayendo suave.',
        tip: 'Verificá que el cuello nazca justo debajo del mentón y acompañe el giro.',
        action: 'normal'
      },
      {
        title: 'Tinta negra en ojos y expresión',
        instruction:
          'Entintá con firmeza las pestañas superiores, los iris con brillos, la naricita, la sonrisa suave y las rayitas de rubor.',
        tip: 'Usá trazos livianos y curvos en la sonrisa para mantenerla dulce.',
        action: 'firme'
      },
      {
        title: 'Entintado total y goma',
        instruction:
          'Repasá con tinta negra el bob completo, los broches, el cuello con doble borde y el moño. Borrá todas las guías celestes.',
        tip: 'Marcá una sombrita negra finita justo debajo del mentón sobre el cuello.',
        action: 'firme'
      },
      {
        title: 'Color anime en pelo, ojos y rostro',
        instruction:
          'Pintá el cabello rosa pastel dejando reflejos claros arriba y rosa más oscuro detrás del cuello, los ojos verde esmeralda y los broches.',
        tip: 'Oscurecer el pelo que queda atrás del cuello separa el frente del fondo.',
        action: 'color'
      },
      {
        title: 'Uniforme oscuro, borde dorado y final',
        instruction:
          'Coloreá el uniforme en negro grafito, el ribete dorado siguiendo el cuello, el moño en rojo intenso y la sombra cálida bajo la cabeza.',
        tip: '¡Hermoso ángulo 3/4! Es el ángulo más usado en portadas de anime.',
        action: 'color'
      }
    ],
    strokes: []
  }
];

/** Sección 2: Caras y Expresiones (3 lecciones · 10 pasos c/u) */
export const ANIME_EXPRESIONES_LESSONS: DrawingLesson[] = [
  {
    id: 'anime-sonrisa-picara',
    levelId: 'nivel-anime-expresiones',
    order: 4,
    title: 'Sonrisa Pícara ("Heh")',
    subtitle: 'La expresión más divertida: ojos entrecerrados cómplices y sonrisa de costado',
    emoji: '😏',
    category: 'anime-expresiones',
    difficulty: 'Base',
    durationMinutes: 14,
    materials: ANIME_MATERIALS,
    ...animeSteps('sonrisa-picara'),
    steps: [
      {
        title: 'Cabeza base y banda angosta de ojos',
        instruction:
          'Trazá el círculo craneal, la cruz central y dos líneas horizontales bien juntitas para encajar la mirada entrecerrada.',
        tip: 'Hacer esa franja bien angosta es la clave de la expresión "heh".',
        action: 'suave'
      },
      {
        title: 'Guías de broches, cuello y hombros',
        instruction:
          'Sumá los triángulos de los broches a ambos costados, la forma del cuello y la caída de los hombros en lápiz celeste.',
        tip: 'Mantené toda la cabeza bien simétrica para que la sonrisa torcida resalte el doble.',
        action: 'suave'
      },
      {
        title: 'Ojos entrecerrados y sonrisa ladeada',
        instruction:
          'Bocetá los párpados superiores casi rectos, los iris mirando apenas de costado, las cejas relajadas y la sonrisa más alta de un lado.',
        tip: 'Subir solo una comisura de la boca le da toda la actitud pícara y divertida.',
        action: 'normal'
      },
      {
        title: 'Flequillo en puntas y parte superior',
        instruction:
          'Dibujá el flequillo cayendo justo sobre las cejas, la coronilla suave y el mechoncito rebelde arriba.',
        tip: 'Dejá que alguna puntita del flequillo roce apenas las cejas.',
        action: 'normal'
      },
      {
        title: 'Melena bob y broches a lápiz',
        instruction:
          'Completá los mechones laterales del bob abrazando las mejillas y los detalles de ambos broches cónicos.',
        tip: 'Dejá los extremos del pelo bien fluidos y con puntitas limpias.',
        action: 'normal'
      },
      {
        title: 'Cuello del uniforme y moño rojo',
        instruction:
          'Terminá el boceto a lápiz con el cuello redondeado con pespunte, el moño central y los hombros del uniforme.',
        tip: 'Fijate que las costuras en rayitas acompañan la curva del cuello.',
        action: 'normal'
      },
      {
        title: 'Tinta negra en mirada cómplice',
        instruction:
          'Entintá firmes los párpados entrecerrados, las pestañas cortitas, la sonrisa ladeada y las rayitas de rubor en ambas mejillas.',
        tip: 'Una línea un poco más gruesa en el párpado superior refuerza el gesto confiado.',
        action: 'firme'
      },
      {
        title: 'Entintado completo y goma',
        instruction:
          'Pasá a tinta negra el cabello bob, los broches, el cuello y el moño. Borrá todas las guías celestes con goma blanca.',
        tip: 'Agregá la pequeña sombra negra debajo del mentón para darle relieve.',
        action: 'firme'
      },
      {
        title: 'Color anime en pelo, ojos y mejillas',
        instruction:
          'Pintá el pelo rosa pastel con brillos arriba, los ojos verde esmeralda y un rubor rosado cálido debajo de las rayitas.',
        tip: 'El rubor suavecito hace que la cara pícara sea aún más graciosa y tierna.',
        action: 'color'
      },
      {
        title: 'Uniforme oscuro y acabado final',
        instruction:
          'Coloreá el uniforme negro grafito con su borde dorado, el moño rojo brillante y los últimos detalles en los broches.',
        tip: '¡La expresión más famosa del anime lista en tu cuaderno!',
        action: 'color'
      }
    ],
    strokes: []
  },
  {
    id: 'anime-mirada-estrellitas',
    levelId: 'nivel-anime-expresiones',
    order: 5,
    title: 'Mirada de Estrellitas',
    subtitle: 'Emoción pura ("waku waku"): ojos con estrellas doradas, manitos felices y destellos',
    emoji: '🤩',
    category: 'anime-expresiones',
    difficulty: 'Intermedio',
    durationMinutes: 16,
    materials: ANIME_MATERIALS,
    ...animeSteps('mirada-estrellitas'),
    steps: [
      {
        title: 'Círculo base, cruz y ojos guía',
        instruction:
          'Trazá con lápiz suave el círculo de la cabeza, la cruz central, la curva del mentón y los dos óvalos grandes para los ojos.',
        tip: 'Hacé los óvalos de los ojos bien amplios para que entren cómodas las estrellas adentro.',
        action: 'suave'
      },
      {
        title: 'Broches y manoplas junto a las mejillas',
        instruction:
          'Agregá los triángulos de los broches, los hombros y dos formas simples tipo manopla a los costados para ubicar ambas manos levantadas.',
        tip: 'Encajar las manos primero como manoplas hace que después los dedos salgan facilísimo.',
        action: 'suave'
      },
      {
        title: 'Ojos con estrellas y sonrisa abierta',
        instruction:
          'Bocetá las pestañas grandes, una estrella de cuatro puntas brillando dentro de cada iris, el puntito de la nariz y la sonrisa feliz.',
        tip: 'Hacé los lados de la estrella un poquito curvos hacia adentro para que parezca destellar.',
        action: 'normal'
      },
      {
        title: 'Flequillo, coronilla y destellos',
        instruction:
          'Dibujá el flequillo en puntas sobre la frente, la parte alta del pelo y el mechoncito arriba de la cabeza.',
        tip: 'Mantené las líneas suaves y dinámicas.',
        action: 'normal'
      },
      {
        title: 'Melena bob, broches y destellos laterales',
        instruction:
          'Completá los mechones curvos del bob, los broches con borde ondeado y cuatro destellos flotando a los costados.',
        tip: 'Combinar destellos grandes y chiquitos transmite pura emoción.',
        action: 'normal'
      },
      {
        title: 'Manitos con cinco dedos y uniforme',
        instruction:
          'Transformá las manoplas en manos abiertas con cinco deditos suaves, dibujá los puños bordados, el cuello y el moño.',
        tip: 'Curvá apenitas los dedos hacia arriba y dejá los pulgares mirando hacia la cara.',
        action: 'normal'
      },
      {
        title: 'Tinta negra en ojos estrellados y rostro',
        instruction:
          'Entintá firmes las pestañas, las estrellas internas, la sonrisa abierta y las rayitas diagonales de rubor.',
        tip: 'Dejá el centro de cada estrella bien limpio y abierto para pintarlo de dorado.',
        action: 'firme'
      },
      {
        title: 'Entintado completo y goma limpia',
        instruction:
          'Repasá con tinta negra el pelo, las manos, los puños decorados, el uniforme y los destellos laterales. Borrá las guías.',
        tip: 'Entintá las manos antes que el pelo que pasa por detrás para no cruzar trazos.',
        action: 'firme'
      },
      {
        title: 'Color anime en pelo, ojos y estrellas',
        instruction:
          'Pintá las estrellas de los ojos y los destellos de amarillo dorado sobre el iris verde esmeralda, el pelo rosa y el rubor cálido.',
        tip: 'Dejar un bordecito blanco alrededor de la estrella hace que la mirada parezca encendida.',
        action: 'color'
      },
      {
        title: 'Manitos, uniforme y puños dorados',
        instruction:
          'Pintá el tono piel suave en las manos, el uniforme negro grafito, los puños con bordado dorado y el moño rojo.',
        tip: '¡Emoción "waku waku" al 100%!',
        action: 'color'
      }
    ],
    strokes: []
  },
  {
    id: 'anime-cara-sorpresa',
    levelId: 'nivel-anime-expresiones',
    order: 6,
    title: 'Cara de Sorpresa Cómic',
    subtitle: 'Expresión cómica de anime: ojos bien abiertos, gotita, líneas de impacto y manos en alto',
    emoji: '😲',
    category: 'anime-expresiones',
    difficulty: 'Intermedio',
    durationMinutes: 16,
    materials: ANIME_MATERIALS,
    ...animeSteps('cara-sorpresa'),
    steps: [
      {
        title: 'Cabeza, ojos bien redondos y boca',
        instruction:
          'Con lápiz celeste trazá la cabeza con su cruz, dos círculos bien abiertos para los ojos y un óvalo grande para la boca sorprendida.',
        tip: 'Hacer los ojos bien redondos con iris chiquito expresa sorpresa al instante.',
        action: 'suave'
      },
      {
        title: 'Broches, hombros y palmas levantadas',
        instruction:
          'Agregá los broches arriba, la línea de los hombros y dos óvalos a izquierda y derecha para ubicar ambas manos abiertas.',
        tip: 'Dejá buen espacio a los costados para que después entren cómodos los cinco dedos.',
        action: 'suave'
      },
      {
        title: 'Ojos asombrados, boca abierta y gotita',
        instruction:
          'Bocetá los iris chicos con brillo, las cejas levantadas, la lengua dentro de la boca abierta y la clásica gotita en la mejilla.',
        tip: 'La gotita anime junto a la mejilla le suma un toque cómico genial.',
        action: 'normal'
      },
      {
        title: 'Flequillo y rayitas de impacto',
        instruction:
          'Dibujá el flequillo en puntas, la coronilla y rayitas cortas de impacto saliendo arriba a ambos costados de la cabeza.',
        tip: 'Trazá las rayitas de impacto rápido y suelto para dar energía.',
        action: 'normal'
      },
      {
        title: 'Melena bob y broches a lápiz',
        instruction:
          'Completá los mechones laterales del bob con puntas suaves y los dos broches cónicos decorados.',
        tip: 'Abrir apenitas las puntas inferiores del pelo acompaña el sobresalto.',
        action: 'normal'
      },
      {
        title: 'Manos en abanico y cuello escolar',
        instruction:
          'Dibujá los cinco dedos bien separados en ambas manos, los puños con borde y el cuello blanco con broche redondo.',
        tip: 'Separar los dedos en abanico refuerza el gesto de "¡qué sorpresa!".',
        action: 'normal'
      },
      {
        title: 'Tinta negra en expresión sorprendida',
        instruction:
          'Entintá firmes los ojos redondos, las pupilas chicas, la boca abierta y la gotita brillante en la mejilla.',
        tip: 'Dejá bien limpio el blanco alrededor del iris para mantener el efecto de asombro.',
        action: 'firme'
      },
      {
        title: 'Entintado total, manos y goma',
        instruction:
          'Repasá con tinta negra el pelo, las líneas de impacto, ambas manos, el cuello y el uniforme. Borrá todas las guías celestes.',
        tip: 'Chequeá que cada dedo quede redondeado y prolijo antes de colorear.',
        action: 'firme'
      },
      {
        title: 'Color anime en rostro, pelo y gotita',
        instruction:
          'Pintá el cabello rosa pastel con brillos, los ojos verde esmeralda, la gotita en celeste brillante con punto blanco y la boca en tonos coral.',
        tip: 'Un puntito blanco dentro de la gotita celeste la hace brillar como cristal.',
        action: 'color'
      },
      {
        title: 'Manos, uniforme y detalles dorados',
        instruction:
          'Pintá las manos en tono piel suave, el uniforme oscuro, el broche y ribetes dorados y las cintas rojas.',
        tip: '¡Una cara de sorpresa súper divertida para tus historietas anime!',
        action: 'color'
      }
    ],
    strokes: []
  }
];

/** Sección 3: Pelos y Peinados Anime (4 lecciones · 10 pasos c/u) */
export const ANIME_PELOS_LESSONS: DrawingLesson[] = [
  {
    id: 'anime-bob-viento',
    levelId: 'nivel-anime-pelos',
    order: 7,
    title: 'Bob Corto al Viento',
    subtitle: 'Estudio de volumen trasero y mechones puntiagudos movidos por la brisa',
    emoji: '🌬️',
    category: 'anime-pelos',
    difficulty: 'Base',
    durationMinutes: 14,
    materials: ANIME_MATERIALS,
    ...animeSteps('bob-viento'),
    steps: [
      {
        title: 'Esfera 3/4 y cruz hacia la derecha',
        instruction:
          'Trazá el círculo craneal, la cruz curvada hacia la derecha, el mentón suave y los óvalos de ambos ojos.',
        tip: 'Girar el eje hacia la derecha deja espacio a la izquierda para que vuele el pelo.',
        action: 'suave'
      },
      {
        title: 'Volumen general del bob al viento',
        instruction:
          'Envolvé la cabeza con una curva amplia que se abre hacia la izquierda siguiendo la brisa, sumá los broches y los hombros.',
        tip: 'Pensá siempre el cabello como un volumen grande antes de dibujar cada mechón.',
        action: 'suave'
      },
      {
        title: 'Ojos alegres y sonrisa abierta',
        instruction:
          'Bocetá los ojos grandes mirando con alegría, las cejas, el puntito de la nariz y la sonrisa abierta.',
        tip: 'El ojo derecho queda apenas más angosto que el izquierdo por el ángulo 3/4.',
        action: 'normal'
      },
      {
        title: 'Flequillo en capas y coronilla',
        instruction:
          'Dibujá el flequillo en mechones puntiagudos que acompañan la curva de la frente y el mechoncito suelto arriba.',
        tip: 'Variar el ancho de cada mechón del flequillo lo vuelve mucho más natural.',
        action: 'normal'
      },
      {
        title: 'Mechones volando en la brisa',
        instruction:
          'Esculpí la parte trasera del bob en mechones curvos que fluyen hacia la izquierda con puntitas finas y detallá ambos broches.',
        tip: 'Dejá un par de puntas más largas escapando al viento para sentir el movimiento.',
        action: 'normal'
      },
      {
        title: 'Cuello, broche y hombros a lápiz',
        instruction:
          'Completá el boceto dibujando el cuello blanco con broche redondo, las cintas, los tirantes y la manga en 3/4.',
        tip: 'Mantené las líneas del uniforme simples para que el peinado sea la estrella.',
        action: 'normal'
      },
      {
        title: 'Tinta negra en rostro y ojos',
        instruction:
          'Entintá firmes las pestañas superiores, los iris con brillos, la sonrisa abierta y las rayitas suaves de rubor.',
        tip: 'Un toque de sombra bajo el mentón separa el rostro del cuello al instante.',
        action: 'firme'
      },
      {
        title: 'Entintado fluido del cabello y goma',
        instruction:
          'Repasá cada mechón del bob con un trazo largo y continuo siguiendo el viento, entintá el uniforme y borrá las guías.',
        tip: 'Dibujar cada mechón de un solo trazo hace que la curva quede limpísima.',
        action: 'firme'
      },
      {
        title: 'Color rosa pastel y banda de brillo',
        instruction:
          'Pintá el bob rosa pastel dejando una corona de reflejos casi blancos arriba, sombra más profunda en los mechones traseros y ojos esmeralda.',
        tip: 'Oscurecer el interior del pelo atrás da profundidad real al peinado.',
        action: 'color'
      },
      {
        title: 'Uniforme oscuro y detalles finales',
        instruction:
          'Completá pintando el uniforme negro grafito, el ribete y broche dorado, las cintas rojas y los últimos retoques.',
        tip: '¡Un peinado con movimiento digno de episodio de estreno!',
        action: 'color'
      }
    ],
    strokes: []
  },
  {
    id: 'anime-coletas-gemelas',
    levelId: 'nivel-anime-pelos',
    order: 8,
    title: 'Coletas Gemelas con Moños',
    subtitle: 'Chica rubia miel guiñando el ojo con coletas altas dinámicas y moños rojos',
    emoji: '🎀',
    category: 'anime-pelos',
    difficulty: 'Intermedio',
    durationMinutes: 15,
    materials: ANIME_MATERIALS,
    ...animeSteps('coletas-gemelas'),
    steps: [
      {
        title: 'Cabeza base y ubicación del guiño',
        instruction:
          'Trazá el círculo craneal, la cruz central, la curva del mentón, el óvalo del ojo izquierdo y un arco para el guiño derecho.',
        tip: 'Ubicar ambos ojos sobre la misma línea horizontal hace que el guiño quede súper expresivo.',
        action: 'suave'
      },
      {
        title: 'Gotas grandes para las dos coletas',
        instruction:
          'Sumá los moños guía bien arriba a cada lado, dos grandes gotas curvas cayendo hacia afuera para las coletas y el cuello marinero.',
        tip: 'Que las coletas salgan bien altas y abiertas transmite energía y alegría.',
        action: 'suave'
      },
      {
        title: 'Ojo brillante, guiño y sonrisa feliz',
        instruction:
          'Bocetá el ojo izquierdo con su iris, el guiño curvo con pestañitas en el ojo derecho, la nariz puntito y la sonrisa abierta.',
        tip: 'Hacé el guiño como una pequeña sonrisa invertida bien alegre.',
        action: 'normal'
      },
      {
        title: 'Flequillo, mechones y moños superiores',
        instruction:
          'Dibujá el flequillo en capas suaves, los dos mechoncitos finos delante de las orejas y la forma completa de ambos moños.',
        tip: 'Esos dos mechoncitos junto a las orejas enmarcan la cara como en el anime clásico.',
        action: 'normal'
      },
      {
        title: 'Coletas esponjosas con puntas en S',
        instruction:
          'Transformá las dos gotas guía en coletas llenas de volumen con mechones sueltos y puntas curvadas hacia afuera.',
        tip: 'Dibujar mechones en forma de S hace que las coletas se vean livianas y con rebote.',
        action: 'normal'
      },
      {
        title: 'Cuello escolar y moño central',
        instruction:
          'Completá el boceto a lápiz con el cuello redondeado de doble borde, el moño central y los hombros del uniforme.',
        tip: 'Agregá dos pequeños pelitos sueltos detrás del cuello para mayor naturalidad.',
        action: 'normal'
      },
      {
        title: 'Tinta negra en guiño y rostro',
        instruction:
          'Entintá firme el ojo abierto con su brillo, engrosá un poquito el centro del guiño, delineá la sonrisa y sumá rayitas de rubor.',
        tip: 'El contraste de grosor en el guiño le da una expresión súper simpática.',
        action: 'firme'
      },
      {
        title: 'Entintado completo de coletas y goma',
        instruction:
          'Pasá a tinta negra el flequillo, las dos coletas dinámicas, los moños con sus cintas y el uniforme. Borrá las guías celestes.',
        tip: 'Trazá algunas líneas internas finitas siguiendo la caída de cada coleta.',
        action: 'firme'
      },
      {
        title: 'Rubio miel, ojo ámbar y moños rojos',
        instruction:
          'Pintá el pelo en rubio miel cálido dejando brillos claros en la cabeza y en ambas coletas, el ojo en ámbar dorado y los moños rojos.',
        tip: 'Repetir la banda de brillo en la coronilla y en las coletas une todo el peinado.',
        action: 'color'
      },
      {
        title: 'Uniforme oscuro, dorado y toque final',
        instruction:
          'Coloreá el uniforme en negro grafito, el ribete dorado trenzado, el moño central rojo y un rubor rosadito suave.',
        tip: '¡Quedó preciosa, Oli! Ya sabés dibujar coletas anime llenas de vida.',
        action: 'color'
      }
    ],
    strokes: []
  },
  {
    id: 'anime-pelo-largo-trenza',
    levelId: 'nivel-anime-pelos',
    order: 9,
    title: 'Pelo Largo con Trenza y Estrella',
    subtitle: 'Chica de cabello lavanda largo al viento con trencita lateral, hebilla estrella y cárdigan',
    emoji: '⭐',
    category: 'anime-pelos',
    difficulty: 'Intermedio',
    durationMinutes: 16,
    materials: ANIME_MATERIALS,
    ...animeSteps('pelo-largo-trenza'),
    steps: [
      {
        title: 'Cabeza base y cruz de simetría',
        instruction:
          'Con lápiz suave trazá el círculo de la cabeza, la cruz central, la curva del mentón y los dos óvalos para los ojos.',
        tip: 'Dejá espacio libre a la izquierda de tu hoja para la caída larga del cabello.',
        action: 'suave'
      },
      {
        title: 'Caída larga al viento y hombros',
        instruction:
          'Dibujá la oreja derecha, los hombros y líneas largas onduladas que envuelven la cabeza y vuelan suavemente hacia la izquierda.',
        tip: 'Curvas largas en forma de S evitan que el pelo largo quede rígido.',
        action: 'suave'
      },
      {
        title: 'Ojos dulces y sonrisa tranquila',
        instruction:
          'Bocetá los ojos grandes con brillos, las cejas delicadas, el puntito de la nariz y la sonrisa suave y cálida.',
        tip: 'Una sonrisa cortita y curva le da un aire sereno y amigable.',
        action: 'normal'
      },
      {
        title: 'Flequillo en capas y coronilla',
        instruction:
          'Dibujá el flequillo suave cayendo en mechones finos sobre la frente y la parte superior de la melena.',
        tip: 'Dejá pequeños espacios entre los mechones para que se asomen las cejas.',
        action: 'normal'
      },
      {
        title: 'Melena larga, trencita y estrella',
        instruction:
          'Esculpí las ondas largas flotando hacia la izquierda, el mechón largo derecho y la trencita lateral sujeta con una hebilla de estrella.',
        tip: 'Para dibujar la trenza fácil, apilá pequeñas hojitas o corazoncitos uno debajo del otro.',
        action: 'normal'
      },
      {
        title: 'Blusa, moño y cárdigan tejido',
        instruction:
          'Completá el boceto dibujando el cuello de la blusa, el moño con cintas largas, los botones y el cárdigan abierto.',
        tip: 'Las rayitas cortas en el borde del cárdigan imitan la textura tejida.',
        action: 'normal'
      },
      {
        title: 'Tinta negra en mirada y rostro',
        instruction:
          'Entintá firmes las pestañas curvas, los iris, la sonrisa delicada y las rayitas diagonales de rubor en las mejillas.',
        tip: 'Dejá los dos círculos de brillo blanco bien nítidos dentro de cada ojo.',
        action: 'firme'
      },
      {
        title: 'Entintado del pelo largo, trenza y ropa',
        instruction:
          'Repasá con tinta negra cada mechón largo hasta su punta, la trenza con su estrella y el cárdigan completo. Borrá las guías.',
        tip: 'Hacé líneas más finitas en los mechones que flotan atrás para dar profundidad.',
        action: 'firme'
      },
      {
        title: 'Cabello lavanda pastel y ojos azules',
        instruction:
          'Pintá la melena en lila lavanda con sombras violeta suave y banda de brillo, los ojos en azul violáceo y la estrella en dorado.',
        tip: 'Dejar destellos claros a lo largo de la curva del pelo lo hace ver súper sedoso.',
        action: 'color'
      },
      {
        title: 'Cárdigan crema, moño y final',
        instruction:
          'Coloreá el cárdigan en beige crema tibio, la camisa blanca con sombra leve y el moño en gris grafito oscuro.',
        tip: '¡Una combinación lavanda + crema que parece salida de una película anime!',
        action: 'color'
      }
    ],
    strokes: []
  },
  {
    id: 'anime-rodetes-dobles',
    levelId: 'nivel-anime-pelos',
    order: 10,
    title: 'Rodetes Dobles con Flequillo',
    subtitle: 'Chica castaña con dos rodetes altos, cintas verde menta y ojos ámbar radiantes',
    emoji: '🍡',
    category: 'anime-pelos',
    difficulty: 'Intermedio',
    durationMinutes: 15,
    materials: ANIME_MATERIALS,
    ...animeSteps('rodetes-dobles'),
    steps: [
      {
        title: 'Cabeza base, cruz y ojos guía',
        instruction:
          'Con lápiz suave trazá el círculo de la cabeza, la cruz central, la curva del mentón y ambos óvalos de los ojos.',
        tip: 'Dejá espacio arriba a ambos costados para apoyar los dos rodetes altos.',
        action: 'suave'
      },
      {
        title: 'Dos círculos para los rodetes y moños',
        instruction:
          'Dibujá dos círculos bien redondos a la misma altura para los rodetes, los moños guía en su base, las orejas y el cuello.',
        tip: 'Chequeá que los dos rodetes tengan el mismo tamaño y simetría.',
        action: 'suave'
      },
      {
        title: 'Ojos alegres y sonrisa abierta',
        instruction:
          'Bocetá los ojos grandes con brillos, las cejas livianas, la naricita y la sonrisa abierta llena de alegría.',
        tip: 'Hacer la boca apenas curva arriba y redondita abajo transmite mucha simpatía.',
        action: 'normal'
      },
      {
        title: 'Flequillo en puntas y mechones laterales',
        instruction:
          'Dibujá el flequillo despeinado sobre la frente y dos mechones largos finitos cayendo delante de las orejas.',
        tip: 'Curvá las puntas de esos mechones ligeramente hacia la barbilla.',
        action: 'normal'
      },
      {
        title: 'Ondas en los rodetes y moños con cintas',
        instruction:
          'Agregá líneas curvas enrolladas dentro de cada rodete, un par de pelitos sueltos en las puntas y los dos moños completos.',
        tip: 'Las líneas enrolladas muestran cómo el cabello gira alrededor del rodete.',
        action: 'normal'
      },
      {
        title: 'Cuello blanco, puntilla y moñito',
        instruction:
          'Completá el boceto dibujando el cuello redondeado de la blusa, el moño central, las puntillas verticales y las mangas.',
        tip: 'Sumá dos pelitos cortos asomando detrás del cuello: ¡detalle bien anime!',
        action: 'normal'
      },
      {
        title: 'Tinta negra en rostro y ojos',
        instruction:
          'Entintá firmes las pestañas superiores, los iris, la sonrisa feliz y las rayitas diagonales de rubor en ambas mejillas.',
        tip: 'Mantené bien limpios los brillos blancos dentro de los ojos.',
        action: 'firme'
      },
      {
        title: 'Entintado total de rodetes y blusa',
        instruction:
          'Pasá a tinta negra los rodetes, los moños, el flequillo y toda la blusa con sus puntillas. Borrá las guías celestes.',
        tip: 'Usá un trazo más fino en las líneas interiores del rodete que en su contorno.',
        action: 'firme'
      },
      {
        title: 'Cabello castaño brillante y ojos ámbar',
        instruction:
          'Pintá el pelo en castaño chocolate dejando brillos claros en la coronilla y ambos rodetes, los ojos en miel dorado y los moños en verde menta.',
        tip: 'El contraste del castaño oscuro con el verde menta pastel queda hermoso.',
        action: 'color'
      },
      {
        title: 'Blusa verde menta y toque final',
        instruction:
          'Completá coloreando la blusa y el moño central en verde menta pastel con sombras suaves y el cuello blanco impecable.',
        tip: '¡Dominaste las cuatro grandes familias de peinados anime!',
        action: 'color'
      }
    ],
    strokes: []
  }
];

/** Sección 4: Cuerpo Entero y Posturas (4 lecciones · 10 pasos c/u) */
export const ANIME_CUERPO_LESSONS: DrawingLesson[] = [
  {
    id: 'anime-uniforme-paz',
    levelId: 'nivel-anime-cuerpo',
    order: 11,
    title: 'De Pie: Uniforme y Signo de Paz',
    subtitle: 'Cuerpo entero proporcionado (~4 cabezas) con vestido escolar, medias altas y mano en V',
    emoji: '✌️',
    category: 'anime-cuerpo',
    difficulty: 'Intermedio',
    durationMinutes: 18,
    materials: ANIME_MATERIALS,
    ...animeSteps('uniforme-paz'),
    steps: [
      {
        title: 'Cabeza y hombros del maniquí',
        instruction:
          'Con lápiz celeste trazá la cabeza con su cruz, los broches arriba, el cuello, los hombros y la mano derecha levantada cerca del rostro.',
        tip: 'Dejá bastante hoja libre hacia abajo para que entre el cuerpo entero de unas 4 cabezas.',
        action: 'suave'
      },
      {
        title: 'Maniquí completo con brazos y piernas',
        instruction:
          'Agregá el trapecio en A del vestido, los brazos con bolitas en hombros y codos, las piernas rectas con rodillas y los óvalos de los zapatos.',
        tip: 'Chequeá que las dos piernas midan lo mismo y los pies apoyen en la misma línea.',
        action: 'suave'
      },
      {
        title: 'Rostro feliz y ojos brillantes',
        instruction:
          'Bocetá los ojos grandes, las cejas, la naricita y la sonrisa abierta siguiendo las guías de la cruz.',
        tip: 'Mantener la carita bien centrada equilibra toda la figura de pie.',
        action: 'normal'
      },
      {
        title: 'Pelo bob, broches y mano en V',
        instruction:
          'Dibujá el flequillo en puntas, el bob, ambos broches y los dedos en V del signo de paz en la mano derecha.',
        tip: 'Hacé el índice y mayor largos en V y doblá los otros deditos sobre la palma.',
        action: 'normal'
      },
      {
        title: 'Vestido escolar, mangas y otra mano',
        instruction:
          'Bocetá el cuello blanco con el moño, las mangas largas con puños, la falda con pliegues suaves y la mano izquierda abierta junto al vestido.',
        tip: 'Los pliegues de la falda nacen suaves desde el pecho y se abren hacia el ruedo.',
        action: 'normal'
      },
      {
        title: 'Piernas, medias altas y zapatitos',
        instruction:
          'Terminá el boceto a lápiz definiendo las rodillas suaves, el borde de las medias blancas hasta debajo de la rodilla y los zapatos con tira.',
        tip: 'Curvá apenitas el borde superior de las medias para acompañar la redondez de la pierna.',
        action: 'normal'
      },
      {
        title: 'Tinta negra en cabeza y rostro',
        instruction:
          'Entintá firmes los ojos, la sonrisa, el flequillo, el pelo bob, los broches y la mano en V junto a la cara.',
        tip: 'Al entintar primero la mano en V evitás pasar por encima con las líneas del cabello.',
        action: 'firme'
      },
      {
        title: 'Entintado completo de cuerpo y goma',
        instruction:
          'Repasá con tinta negra todo el vestido con sus pliegues y puños, la mano izquierda, las piernas, medias y zapatos. Borrá las guías.',
        tip: 'Dejá bien limpias las dos rayas paralelas del borde inferior del vestido.',
        action: 'firme'
      },
      {
        title: 'Color anime en cabeza y cabello',
        instruction:
          'Pintá el cabello rosa pastel con brillos claros, los ojos verde esmeralda, los broches oscuros con dorado y el rubor en las mejillas.',
        tip: 'Pintar de arriba hacia abajo evita apoyar la mano sobre lo que ya coloreaste.',
        action: 'color'
      },
      {
        title: 'Uniforme oscuro, calzado y sombra',
        instruction:
          'Coloreá el vestido en negro grafito con ribetes dorados, el moño rojo, los zapatos negros con brillo y el óvalo de sombra en el piso.',
        tip: 'La sombrita ovalada en el piso hace que el personaje se vea apoyado de verdad.',
        action: 'color'
      }
    ],
    strokes: []
  },
  {
    id: 'anime-pose-salto',
    levelId: 'nivel-anime-cuerpo',
    order: 12,
    title: 'Saltando Feliz en el Aire',
    subtitle: 'Pose dinámica en movimiento: brazos abiertos, rodillas dobladas y ropa al viento',
    emoji: '✨',
    category: 'anime-cuerpo',
    difficulty: 'Avanzado',
    durationMinutes: 18,
    materials: ANIME_MATERIALS,
    ...animeSteps('pose-salto'),
    steps: [
      {
        title: 'Cabeza inclinada y eje del salto',
        instruction:
          'Trazá en celeste la cabeza un poquito inclinada con su cruz, los broches y los hombros listos para abrir los brazos.',
        tip: 'Inclinar suavemente la cabeza da alegría y movimiento desde el primer trazo.',
        action: 'suave'
      },
      {
        title: 'Maniquí completo saltando en V',
        instruction:
          'Dibujá el torso en curva alegre, los dos brazos estirados en diagonal con óvalos para las palmas, la falda acampanada y las piernas dobladas en el aire.',
        tip: 'Doblar una pierna más que la otra hace que el salto se vea natural y divertido.',
        action: 'suave'
      },
      {
        title: 'Carita riendo y ojos chispeantes',
        instruction:
          'Bocetá los ojos bien abiertos llenos de brillo, las cejas altas y la boca abierta riendo con toda la energía.',
        tip: 'Seguí la inclinación de la cruz para que ojos y sonrisa acompañen el salto.',
        action: 'normal'
      },
      {
        title: 'Cabello bob volando con el salto',
        instruction:
          'Dibujá el flequillo y el bob con las puntas levantadas y abiertas hacia afuera por el viento del salto, y los broches arriba.',
        tip: 'Cuando alguien salta, las puntas del pelo siempre flotan un poquito hacia arriba.',
        action: 'normal'
      },
      {
        title: 'Buzo pastel, brazos abiertos y pollera',
        instruction:
          'Bocetá el buzo cómodo con cuello blanco, las mangas largas con arruguitas suaves, las dos manos abiertas con cinco dedos y la falda tableada.',
        tip: 'Abrir los vuelos de la pollera hacia afuera potencia la sensación de estar en el aire.',
        action: 'normal'
      },
      {
        title: 'Piernas flexionadas y zapatillas',
        instruction:
          'Completá el boceto dibujando las piernas dobladas en el aire, las medias cortitas y las zapatillas con suela y cordones.',
        tip: 'Incliná la punta de los pies hacia abajo para mostrar el impulso del salto.',
        action: 'normal'
      },
      {
        title: 'Tinta negra en cabeza y cabello',
        instruction:
          'Entintá firmes los ojos, la risa, las rayitas de rubor, el bob volando y ambos broches con líneas ágiles.',
        tip: 'Hacé puntas largas y finas en los mechones que flotan a los costados.',
        action: 'firme'
      },
      {
        title: 'Entintado del cuerpo y líneas de acción',
        instruction:
          'Repasá con tinta negra el buzo, las manos abiertas, la falda, las piernas, las zapatillas y las rayitas cortas de movimiento. Borrá las guías.',
        tip: 'Dos o tres rayitas curvas junto a la pollera y el brazo alcanzan para sentir el impulso.',
        action: 'firme'
      },
      {
        title: 'Color anime en cabeza y cabello',
        instruction:
          'Pintá el pelo rosa pastel con brillos claros, los ojos verde esmeralda, los broches oscuros con dorado y el rubor feliz.',
        tip: 'Dejá bien blancos los reflejos de los ojos para potenciar la alegría.',
        action: 'color'
      },
      {
        title: 'Buzo rosa, falda oscura y zapatillas',
        instruction:
          'Coloreá el buzo en rosa pastel con sombras debajo de los brazos, la falda en azul oscuro, las zapatillas en rojo y blanco y el tono piel.',
        tip: '¡Una pose de acción súper dinámica que parece fotograma de anime!',
        action: 'color'
      }
    ],
    strokes: []
  },
  {
    id: 'anime-pose-sentada',
    levelId: 'nivel-anime-cuerpo',
    order: 13,
    title: 'Sentada con su Cuaderno',
    subtitle: 'Chica de pelo castaño claro sentada dibujando en su cuaderno con buzo lila',
    emoji: '📓',
    category: 'anime-cuerpo',
    difficulty: 'Avanzado',
    durationMinutes: 18,
    materials: ANIME_MATERIALS,
    ...animeSteps('pose-sentada'),
    steps: [
      {
        title: 'Cabeza inclinada y eje superior',
        instruction:
          'Con lápiz celeste trazá la esfera de la cabeza inclinada mirando al frente, su cruz 3/4, la oreja derecha y la base del cuello.',
        tip: 'Ubicar la cabeza levemente hacia arriba a la derecha deja espacio abajo para las piernas.',
        action: 'suave'
      },
      {
        title: 'Maniquí sentado, cuaderno y lápiz',
        instruction:
          'Armá el torso inclinado hacia adelante, los brazos doblados sosteniendo un cuaderno abierto en V y un lápiz, las piernas dobladas y las pantuflas.',
        tip: 'Encajar primero el cuaderno abierto te guía exactamente dónde apoyar las manos.',
        action: 'suave'
      },
      {
        title: 'Ojos celestes y sonrisa tranquila',
        instruction:
          'Bocetá los ojos grandes mirando con dulzura, las cejas, la naricita y una sonrisa serena.',
        tip: 'Mantené las facciones suaves y concentradas, como alguien disfrutando dibujar.',
        action: 'normal'
      },
      {
        title: 'Pelo castaño en capas y hebilla estrella',
        instruction:
          'Dibujá el flequillo suave, la melena hasta los hombros con puntas livianas y la estrellita sujeta a la derecha.',
        tip: 'Dejá que algunos mechones caigan apenas sobre el cuello del buzo.',
        action: 'normal'
      },
      {
        title: 'Buzo holgado, manos y cuaderno',
        instruction:
          'Bocetá el buzo tejido con puños acanalados, la mano derecha agarrando el lápiz, la izquierda sosteniendo el cuaderno y las páginas abiertas.',
        tip: 'Dibujá las manos primero y después las mangas detrás para que todo encaje perfecto.',
        action: 'normal'
      },
      {
        title: 'Pollera tableada, medias y pantuflas',
        instruction:
          'Completá el boceto dibujando los pliegues de la falda cayendo al piso, las piernas flexionadas, las medias y las pantuflas cómodas.',
        tip: 'Las puntas de las pantuflas apuntan hacia la izquierda siguiendo la postura relajada.',
        action: 'normal'
      },
      {
        title: 'Tinta negra en cabeza y cabello',
        instruction:
          'Entintá firmes los ojos, la sonrisa, el cabello en capas con sus puntas finas y la hebilla de estrella.',
        tip: 'Agregá rayitas cortitas y finas de rubor debajo de cada ojo.',
        action: 'firme'
      },
      {
        title: 'Entintado completo de pose y cuaderno',
        instruction:
          'Repasá con tinta negra el buzo, las manos, el lápiz, las hojas del cuaderno, la falda, las medias y las pantuflas. Borrá las guías.',
        tip: 'Un par de líneas paralelas en el lomo del cuaderno muestran el grosor de las hojas.',
        action: 'firme'
      },
      {
        title: 'Color en pelo caramelo y ojos celestes',
        instruction:
          'Pintá el cabello en castaño caramelo con banda de brillo claro, los ojos en azul cielo brillante, la estrella dorada y el rostro con rubor.',
        tip: 'El celeste de los ojos combina hermoso con el castaño tibio del pelo.',
        action: 'color'
      },
      {
        title: 'Buzo lila, pollera azul y acabado final',
        instruction:
          'Coloreá el buzo en lila pastel con sombras en los pliegues, la falda en azul marino, el cuaderno color kraft, las pantuflas crema y el lápiz.',
        tip: '¡Un dibujo súper acogedor inspirado en Oli dibujando en su cuaderno!',
        action: 'color'
      }
    ],
    strokes: []
  },
  {
    id: 'anime-pose-vestido',
    levelId: 'nivel-anime-cuerpo',
    order: 14,
    title: 'Pose 3/4 con Vestido Casual',
    subtitle: 'Chica pelirroja de cuerpo entero con mano en la cintura y vestido amarillo con vuelo',
    emoji: '🌼',
    category: 'anime-cuerpo',
    difficulty: 'Intermedio',
    durationMinutes: 18,
    materials: ANIME_MATERIALS,
    ...animeSteps('pose-vestido'),
    steps: [
      {
        title: 'Cabeza, vincha y eje superior',
        instruction:
          'Con lápiz celeste trazá la cabeza con su cruz, el arco de la vincha arriba, el cuello y la línea de los hombros.',
        tip: 'Dejá espacio abajo para el vestido acampanado y las piernas completas.',
        action: 'suave'
      },
      {
        title: 'Maniquí con mano en la cintura',
        instruction:
          'Dibujá el torso, el brazo izquierdo doblado en triángulo hacia la cintura, el derecho estirado sosteniendo la pollera y las piernas en pose relajada.',
        tip: 'Apoyar el peso en una pierna y doblar suave la otra vuelve la postura súper viva.',
        action: 'suave'
      },
      {
        title: 'Carita radiante y ojos turquesa',
        instruction:
          'Bocetá los ojos grandes llenos de brillo, las cejas suaves, la naricita y la sonrisa abierta.',
        tip: 'Mantené el rostro bien alegre acompañando la pose con actitud.',
        action: 'normal'
      },
      {
        title: 'Bob ondulado y vincha con moñito',
        instruction:
          'Dibujá el flequillo liviano, el bob con ondas que se abren hacia afuera en las puntas y la vincha con su pequeño moño.',
        tip: 'Curvar las puntas hacia afuera hace que el pelo se vea esponjoso y simpático.',
        action: 'normal'
      },
      {
        title: 'Vestido con cuello de puntilla y vuelo',
        instruction:
          'Bocetá el cuello con puntilla, las manguitas con volado, la mano en la cintura, el lazo y la mano derecha levantando el vuelo de la falda.',
        tip: 'Estirar el borde del vestido crea pliegues suaves que apuntan hacia esa mano.',
        action: 'normal'
      },
      {
        title: 'Volados inferiores, medias y zapatos',
        instruction:
          'Completá el boceto dibujando el borde con volados ondulados en el ruedo, las medias cortitas con puntilla y los zapatos con tira.',
        tip: 'Para los volados, trazá una línea ondulada continua y sumá rayitas cortas hacia arriba.',
        action: 'normal'
      },
      {
        title: 'Tinta negra en cabeza y cabello',
        instruction:
          'Entintá firmes los ojos, la sonrisa, el bob ondulado, la vincha con su moño y las rayitas suaves de rubor.',
        tip: 'Dejá bien prolijas las ondas exteriores del peinado.',
        action: 'firme'
      },
      {
        title: 'Entintado completo del vestido y goma',
        instruction:
          'Repasá con tinta negra ambas manos, el cuello con puntilla, el cinturón con moño, los volados, las medias y los zapatos. Borrá las guías.',
        tip: 'Usá trazos livianos para los pliegues interiores de la tela.',
        action: 'firme'
      },
      {
        title: 'Color en pelo durazno y ojos turquesa',
        instruction:
          'Pintá el cabello en cobrizo durazno con banda de brillo claro, los ojos en verde turquesa, la vincha blanca y el rubor en las mejillas.',
        tip: 'El verde turquesa resalta muchísimo junto al pelo color durazno.',
        action: 'color'
      },
      {
        title: 'Vestido amarillo pastel y zapatos',
        instruction:
          'Coloreá el vestido en amarillo manteca con sombras doradas en los pliegues, el cinturón y cuello blancos, zapatos marrones y sombra en el piso.',
        tip: '¡Completaste toda la sección de cuerpo entero y posturas anime!',
        action: 'color'
      }
    ],
    strokes: []
  }
];

/** Sección 5: Animales Anime (4 lecciones · 10 pasos c/u) */
export const ANIME_ANIMALES_LESSONS: DrawingLesson[] = [
  {
    id: 'anime-gatito',
    levelId: 'nivel-anime-animales',
    order: 15,
    title: 'Gatito Anime con Moñito',
    subtitle: 'Michi sentado súper expresivo con ojos grandes esmeralda, moño rojo y cascabel dorado',
    emoji: '🐱',
    category: 'anime-animales',
    difficulty: 'Base',
    durationMinutes: 14,
    materials: ANIME_MATERIALS,
    ...animeSteps('gatito-anime'),
    steps: [
      {
        title: 'Círculo de la cabeza y orejas guía',
        instruction:
          'Con lápiz celeste trazá un círculo ligeramente inclinado con su cruz, dos triángulos para las orejas, dos óvalos de ojos y el circulito del cascabel.',
        tip: 'Inclinar apenitas la cabeza hacia un costado hace que el gatito se vea curioso y adorable.',
        action: 'suave'
      },
      {
        title: 'Cuerpo sentado, patitas y cola guía',
        instruction:
          'Agregá el óvalo grande del cuerpo sentado, las líneas rectas de las patitas delanteras con sus óvalos y la curva de la cola rodeando las patas.',
        tip: 'Unir las patitas al óvalo base te garantiza que el gatito se vea bien equilibrado.',
        action: 'suave'
      },
      {
        title: 'Ojos grandes, nariz y boquita ":3"',
        instruction:
          'Bocetá los ojos redondos estilo anime con sus brillos, la naricita triangular y la sonrisa gatuna en forma de "w".',
        tip: 'Dejá dos circulitos de brillo bien marcados dentro de cada ojo.',
        action: 'normal'
      },
      {
        title: 'Orejas, mejillas peludas y moñito',
        instruction:
          'Dibujá los pelitos dentro de las orejas, pequeños piquitos de pelo en las mejillas, los bigotes, el collar con moño y el cascabel.',
        tip: 'Con dos o tres piquitos de pelo en cada mejilla ya se ve súper esponjoso.',
        action: 'normal'
      },
      {
        title: 'Pecho esponjoso y patitas delanteras',
        instruction:
          'Bocetá el pelaje suave del pecho, las dos patitas delanteras apoyadas juntas y las divisiones redonditas de los deditos.',
        tip: 'Hacé líneas suaves y cortas en el pecho para sugerir pelito mullido.',
        action: 'normal'
      },
      {
        title: 'Cola esponjosa y manchitas guía',
        instruction:
          'Completá el boceto con la cola mullida abrazando las patitas, la pata trasera asomando y las marcas suaves de las rayitas del pelaje.',
        tip: 'Agregar el óvalo suave debajo de las patas le da un apoyo bien firme.',
        action: 'normal'
      },
      {
        title: 'Tinta negra en carita, orejas y moño',
        instruction:
          'Entintá firmes los ojos, la sonrisa gatuna, las orejas, los bigotes finitos, el moño y el cascabel con sus líneas limpias.',
        tip: 'Para los bigotes, empezá firme y soltá la punta rápido hacia afuera.',
        action: 'firme'
      },
      {
        title: 'Entintado completo y goma limpia',
        instruction:
          'Repasá con tinta negra el cuerpo, las patitas, la cola esponjosa y el borde de apoyo. Borrá con cuidado las guías celestes.',
        tip: 'Mantené las líneas interiores del pelaje más finitas que el contorno exterior.',
        action: 'firme'
      },
      {
        title: 'Color en carita, ojos esmeralda y moño',
        instruction:
          'Pintá los ojos en verde esmeralda brillante dejando los brillos blancos, las manchitas caramelo de la frente y orejas, el moño rojo y rubor rosado.',
        tip: 'Dejar el hocico y el centro de la frente en blanco crema resalta muchísimo los ojos.',
        action: 'color'
      },
      {
        title: 'Pelaje caramelo, cascabel dorado y sombra',
        instruction:
          'Completá pintando el cascabel en amarillo dorado brillante, las manchas caramelo en lomo y cola, crema suave en el pecho y la sombra en el piso.',
        tip: '¡Un michi anime digno de adoptar en el Refugio!',
        action: 'color'
      }
    ],
    strokes: []
  },
  {
    id: 'anime-perrito-esponjoso',
    levelId: 'nivel-anime-animales',
    order: 16,
    title: 'Perrito Esponjoso (Estilo Bond)',
    subtitle: 'Perro blanco gigante y peludito con orejas oscuras, moño negro y sonrisa bonachona',
    emoji: '🐶',
    category: 'anime-animales',
    difficulty: 'Base',
    durationMinutes: 15,
    materials: ANIME_MATERIALS,
    ...animeSteps('perrito-esponjoso'),
    steps: [
      {
        title: 'Cabeza redonda, hocico y orejas caídas',
        instruction:
          'Con lápiz celeste trazá un gran círculo para la cabeza con su cruz, el óvalo del hocico, las dos orejas caídas y el moñito del cuello.',
        tip: 'Hacé la cabeza bien ancha y amigable: ¡este perrito es una nube gigante!',
        action: 'suave'
      },
      {
        title: 'Cuerpo grandote, patas y cola guía',
        instruction:
          'Agregá el gran óvalo del pecho y cuerpo sentado, las patas delanteras firmes, el óvalo de la pata trasera y la curva de la cola levantada.',
        tip: 'Un pecho bien ancho transmite toda la ternura de un perro grande y abrazable.',
        action: 'suave'
      },
      {
        title: 'Ojos dulces, nariz grande y sonrisa',
        instruction:
          'Bocetá los ojos tiernos bajo pequeñas cejitas, la nariz redondita grande y la sonrisa bonachona bien curva.',
        tip: 'Dejar un pequeño puntito blanco en cada ojo le da mirada súper noble.',
        action: 'normal'
      },
      {
        title: 'Pelaje tipo nube en cabeza y moño',
        instruction:
          'Convertí la guía de la cabeza en mechones esponjosos de pelaje, delineá las orejas caídas y el moño elegante con su collar.',
        tip: 'Agrupá el pelaje en mechones grandes en vez de rayitas sueltas: queda bien anime.',
        action: 'normal'
      },
      {
        title: 'Pecho mullido y patitas delanteras',
        instruction:
          'Bocetá los mechones del pecho ancho, las dos patas firmes y los deditos redondos apoyados en el piso.',
        tip: 'Unos pocos piquitos de pelo en los costados muestran lo peludo que es.',
        action: 'normal'
      },
      {
        title: 'Cola esponjosa y patas traseras',
        instruction:
          'Completá el boceto dibujando la pata trasera flexionada y la cola enorme y peluda moviéndose contenta detrás.',
        tip: 'Hacé la cola bien curva hacia arriba para que parezca que la está moviendo.',
        action: 'normal'
      },
      {
        title: 'Tinta negra en carita, orejas y moño',
        instruction:
          'Entintá firmes las orejas caídas, los ojos, la nariz, la sonrisa amable, los mechones de la cabeza y el moño elegante.',
        tip: 'Sumá un par de rayitas suaves de pelito debajo de la barbilla.',
        action: 'firme'
      },
      {
        title: 'Entintado completo y goma limpia',
        instruction:
          'Repasá con tinta negra el cuerpo peludo, las cuatro patitas y la cola esponjosa. Borrá todas las guías celestes.',
        tip: 'Dejá el lomo con una curva limpia para contrastar con el pecho peludito.',
        action: 'firme'
      },
      {
        title: 'Orejas oscuras, moño negro y rubor',
        instruction:
          'Pintá las orejas en gris grafito degradado, el moño en negro suave con brillos, la nariz oscura y un rubor rosadito bajo los ojos.',
        tip: 'El rubor sutil bajo los ojos lo vuelve el perrito más bueno del mundo.',
        action: 'color'
      },
      {
        title: 'Blanco nube, patitas grises y sombra',
        instruction:
          'Dejá el cuerpo blanco cremita con sombras tibias en pecho y cola, pintá las puntas de las patas en gris degradado y agregá la sombra en el piso.',
        tip: '¡Borf! Te quedó igualito a un guardián de película anime.',
        action: 'color'
      }
    ],
    strokes: []
  },
  {
    id: 'anime-conejito-flores',
    levelId: 'nivel-anime-animales',
    order: 17,
    title: 'Conejito Anime con Flores',
    subtitle: 'Conejito de orejas caídas con florcita de cerezo, moño rosa y ojos violeta brillantes',
    emoji: '🐰',
    category: 'anime-animales',
    difficulty: 'Base',
    durationMinutes: 14,
    materials: ANIME_MATERIALS,
    ...animeSteps('conejito-flores'),
    steps: [
      {
        title: 'Cabeza redonda y orejas largas caídas',
        instruction:
          'Con lápiz celeste trazá el círculo de la cabeza con su cruz, dos óvalos bien largos colgando a los costados para las orejas y un círculo para la flor.',
        tip: 'Hacer las orejas bien largas hasta el pecho le da ese aire súper tierno.',
        action: 'suave'
      },
      {
        title: 'Cuerpo en pera, patitas y pompón',
        instruction:
          'Agregá la guía del moño en el cuello, el cuerpo redondito en forma de pera, los óvalos de las patitas y el círculo de la colita pompón.',
        tip: 'Mantené las formas bien redondeadas y suaves.',
        action: 'suave'
      },
      {
        title: 'Ojos grandes anime y hocico tierno',
        instruction:
          'Bocetá los dos ojos grandes con pestañitas y brillos, la naricita en forma de Y y la sonrisa suave.',
        tip: 'Curvar apenas las esquinas de la boquita hace que sonría con dulzura.',
        action: 'normal'
      },
      {
        title: 'Orejas suaves, flor de cerezo y moño',
        instruction:
          'Dibujá los cinco pétalos de la florcita junto a la oreja derecha, el contorno suave de ambas orejas caídas y el moño grande en el cuello.',
        tip: 'Hacé los pétalos de la flor redondeados con una pequeña muesquita en cada punta.',
        action: 'normal'
      },
      {
        title: 'Pecho peludito y patitas juntas',
        instruction:
          'Bocetá los pelitos del pecho y las dos patitas delanteras apoyadas juntitas al frente.',
        tip: 'Unos pocos mechoncitos suaves en el pecho bastan para dar textura de peluche.',
        action: 'normal'
      },
      {
        title: 'Pata trasera y colita pompón',
        instruction:
          'Completá el boceto dibujando el lomo suave, la patita trasera asomando abajo y la colita redonda bien esponjosa atrás.',
        tip: 'Hacé el contorno de la colita con pequeñas nubecitas para que parezca algodón.',
        action: 'normal'
      },
      {
        title: 'Tinta negra en carita, flor y moño',
        instruction:
          'Entintá firmes los ojos con sus brillos, las orejas largas, la florcita de cinco pétalos, el moño con sus cintas y las rayitas de rubor.',
        tip: 'Usá trazos continuos y fluidos a lo largo de toda la oreja.',
        action: 'firme'
      },
      {
        title: 'Entintado completo y goma limpia',
        instruction:
          'Repasá con tinta negra el cuerpo, las patitas, la cola pompón y el óvalo de apoyo. Borrá todas las guías celestes.',
        tip: 'Limpiá bien las guías alrededor del moño para que quede impecable.',
        action: 'firme'
      },
      {
        title: 'Ojos violeta, flor y moño rosa pastel',
        instruction:
          'Pintá los ojos en azul violáceo brillante, la florcita y el moño en rosa pastel, el interior de la oreja en durazno suave y el rubor en mejillas.',
        tip: 'Dejá bien blancos los reflejos de los ojos para darle mirada cristalina.',
        action: 'color'
      },
      {
        title: 'Pelaje blanco perlado y sombra final',
        instruction:
          'Sombreá muy suave el pelaje blanco con tono crema cálido en las curvas del cuerpo, patitas y cola, y agregá la sombra ovalada en el piso.',
        tip: '¡Sombreado crema en animales blancos es un truco top de ilustradores anime!',
        action: 'color'
      }
    ],
    strokes: []
  },
  {
    id: 'anime-chica-con-perrito',
    levelId: 'nivel-anime-animales',
    order: 18,
    title: 'Chica Anime con su Perrito',
    subtitle: 'Escena completa: chica estilo anime abrazando feliz a su perrito gigante esponjoso',
    emoji: '💖',
    category: 'anime-animales',
    difficulty: 'Maestría',
    durationMinutes: 20,
    materials: ANIME_MATERIALS,
    ...animeSteps('chica-con-perrito'),
    steps: [
      {
        title: 'Guías celestes de la chica',
        instruction:
          'A la izquierda de la hoja trazá en celeste la cabeza inclinada con su cruz, los broches, el trapecio del vestido y el brazo estirado hacia la derecha.',
        tip: 'Dejá toda la mitad derecha libre para encajar a su gran perrito amigo.',
        action: 'suave'
      },
      {
        title: 'Guías celestes del perrito abrazado',
        instruction:
          'Pegado a la derecha dibujá la cabeza redonda del perrito con su cruz y hocico, su oreja caída, el moño, el cuerpo ovalado, patas y cola.',
        tip: 'Que las dos cabezas casi se toquen transmite enseguida la calidez del abrazo.',
        action: 'suave'
      },
      {
        title: 'Carita y pelo bob de la chica',
        instruction:
          'Bocetá los ojos esmeralda brillantes, la gran sonrisa abierta, el flequillo en puntas, la melena bob y los dos broches de la chica.',
        tip: 'Incliná un poquito su cabeza hacia el perrito para mostrar todo su cariño.',
        action: 'normal'
      },
      {
        title: 'Vestido escolar y brazo abrazando',
        instruction:
          'Dibujá el cuello con broche, el vestido con sus bordados inferiores, la manga con puño ancho y la mano abierta abrazando el pecho del perrito.',
        tip: 'Sumá también los deditos de la otra mano asomando detrás del hombro del perro.',
        action: 'normal'
      },
      {
        title: 'Carita feliz y moño del perrito',
        instruction:
          'Bocetá los ojos nobles, la nariz grande, la sonrisa bonachona, el pelaje esponjoso de la cabeza, la oreja caída y el moño del perrito.',
        tip: 'Hacé que la cabeza del perro quede levemente apoyada contra el pelo de la chica.',
        action: 'normal'
      },
      {
        title: 'Pelaje, patas y cola del perrito',
        instruction:
          'Completá el boceto con los mechones mullidos del pecho y lomo, las patitas firmes sentadas y la cola peluda atrás.',
        tip: 'Revisá el encaje del brazo sobre el pecho del perro antes de pasar a tinta.',
        action: 'normal'
      },
      {
        title: 'Tinta negra en la chica completa',
        instruction:
          'Entintá primero toda la chica en primer plano: rostro, cabello bob, broches, vestido con sus bordados y el brazo que abraza.',
        tip: 'Entintar primero lo que está adelante evita cruzar sin querer líneas del perrito.',
        action: 'firme'
      },
      {
        title: 'Tinta negra en el perrito y goma',
        instruction:
          'Repasá con tinta negra el pelaje nube del perrito, su carita, el moño, las patas y la cola. Cuando seque, borrá todas las guías celestes.',
        tip: 'Dejá limpios los contornos donde se abrazan ambos personajes.',
        action: 'firme'
      },
      {
        title: 'Color anime completo de la chica',
        instruction:
          'Pintá el pelo rosa pastel con brillos, ojos verde esmeralda, rubor feliz, vestido negro grafito con bordados y puños dorados y cintas rojas.',
        tip: 'Los bordados dorados en los puños y el ruedo hacen que el vestido luzca de gala.',
        action: 'color'
      },
      {
        title: 'Color del perrito y obra terminada',
        instruction:
          'Completá el pelaje blanco cremita con sombras cálidas, la oreja y las puntas de las patas en gris grafito, el moño negro y rubor rosado.',
        tip: '¡Obra maestra nivel 10, Oli! Sacale foto para guardarla para siempre en Mi Galería.',
        action: 'color'
      }
    ],
    strokes: []
  }
];
