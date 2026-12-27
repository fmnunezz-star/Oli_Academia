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
    coverImage: `${base}-paso-4.webp`,
    stepImages: [
      `${base}-paso-1.webp`,
      `${base}-paso-2.webp`,
      `${base}-paso-3.webp`,
      `${base}-paso-4.webp`
    ]
  };
}

/** Sección 1: Solo Caras y Ojos (3 lecciones) */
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
    durationMinutes: 12,
    materials: ANIME_MATERIALS,
    ...animeSteps('rostro-frontal'),
    steps: [
      {
        title: 'Círculo base, cruz y broches',
        instruction:
          'Con lápiz suave hacé un círculo bien redondo, la cruz central para alinear los ojos, la curva suave del mentón, dos triangulitos arriba para los broches y el cuello con los hombros.',
        tip: 'No aprietes el lápiz: estas líneas celestes te aseguran que los dos lados de la cara queden parejos.',
        action: 'suave'
      },
      {
        title: 'Flequillo, melena bob y rasgos',
        instruction:
          'Bocetá el flequillo en mechones puntiagudos, el pelo corto que abraza las mejillas, los ojos redondos grandes, la naricita puntito, la sonrisa abierta y el moño del cuello.',
        tip: 'Dejá el pelo un poquito por fuera del círculo guía para que tenga volumen anime real.',
        action: 'normal'
      },
      {
        title: 'Entintado manga bien limpio',
        instruction:
          'Repasá con tinta negra firme el contorno del pelo, las pestañas superiores bien curvas, los brillos dentro de los ojos, las rayitas de rubor y el cuello. Después borrá las guías.',
        tip: 'Hacé la pestaña de arriba más gruesa que la de abajo: ese es el secreto de una mirada bien anime.',
        action: 'firme'
      },
      {
        title: 'Color cel-shading y brillos',
        instruction:
          'Pintá el pelo en rosa pastel dejando una banda clara de brillo arriba, los ojos en verde esmeralda con dos brillos blancos bien nítidos, el uniforme oscuro con borde dorado y el moño rojo.',
        tip: 'Agregá una sombra cortita debajo del mentón y bajo el flequillo para darle efecto de serie anime.',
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
    durationMinutes: 10,
    materials: ANIME_MATERIALS,
    ...animeSteps('ojos-brillantes'),
    steps: [
      {
        title: 'Tres cajitas iguales de separación',
        instruction:
          'Trazá dos líneas horizontales y dividilas en tres bloques iguales: en los de los costados van los óvalos de los ojos y en el medio queda libre el ancho de un ojo exacto.',
        tip: 'Respetar un ojo de distancia en el centro hace que la mirada siempre quede armónica y natural.',
        action: 'suave'
      },
      {
        title: 'Pestañas curvas, iris y cejas',
        instruction:
          'Dibujá el arco superior de cada ojo con pestañitas finas en los costados, el pliegue del párpado arriba, las cejas livianas, el iris ovalado con su pupila y el puntito de la nariz.',
        tip: 'Hacé que la parte de arriba del iris toque la pestaña superior para que la expresión se vea tierna.',
        action: 'normal'
      },
      {
        title: 'Tinta negra y estrellitas internas',
        instruction:
          'Engrosá las pestañas superiores con tinta negra, marcá los óvalos de brillo blanco y las estrellitas dentro del iris, y sumá rayitas diagonales suaves debajo de cada ojo.',
        tip: 'Ubicá el brillo grande del mismo lado en los dos ojos para que la luz se vea real.',
        action: 'firme'
      },
      {
        title: 'Degradado esmeralda y rubor',
        instruction:
          'Pintá la mitad superior del iris verde oscuro y la parte de abajo verde menta luminoso, dejá intactos los brillos blancos, pintá las estrellitas de dorado y sumá rubor rosado.',
        tip: 'Cuanto más oscuro arriba y más claro abajo quede el iris, ¡más van a brillar los ojos como gemas!',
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
    durationMinutes: 12,
    materials: ANIME_MATERIALS,
    ...animeSteps('rostro-tres-cuartos'),
    steps: [
      {
        title: 'Esfera girada y cruz curva',
        instruction:
          'Dibujá el círculo de la cabeza y trazá la línea vertical curvada hacia la izquierda. Marcá el óvalo de cada ojo (el izquierdo un poquito más angosto por la perspectiva), la oreja y el cuello.',
        tip: 'Cuando la cara gira, el eje central ya no es recto: abraza la forma redonda de la cabeza.',
        action: 'suave'
      },
      {
        title: 'Mejilla anime, pelo y uniforme',
        instruction:
          'Redondeá la mejilla izquierda bajando hacia un mentón suave, dibujá el flequillo despeinado, los mechones bob a ambos lados, los dos broches, los ojos y la sonrisa dulce.',
        tip: 'El broche del lado lejano se ve más chiquito que el cercano: eso da sensación 3D enseguida.',
        action: 'normal'
      },
      {
        title: 'Delineado manga prolijo',
        instruction:
          'Pasá a tinta negra limpia todo el contorno del cabello, las pestañas, la sonrisa delicada, las rayitas de rubor, el cuello marinero y el moño. Borrá con cuidado las líneas celestes.',
        tip: 'Hacé terminar cada mechón de pelo en una puntita fina levantando el lápiz al final del trazo.',
        action: 'firme'
      },
      {
        title: 'Colores anime y sombra bajo el mentón',
        instruction:
          'Aplicá el rosa pastel en el pelo con brillos claros arriba, verde brillante en los ojos, sombra definida bajo el mentón y en el interior del bob, y el uniforme negro con borde dorado.',
        tip: 'Pintar un tono rosa apenas más oscuro detrás del cuello separa al instante el pelo del frente del de atrás.',
        action: 'color'
      }
    ],
    strokes: []
  }
];

/** Sección 2: Caras y Expresiones (3 lecciones) */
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
    durationMinutes: 12,
    materials: ANIME_MATERIALS,
    ...animeSteps('sonrisa-picara'),
    steps: [
      {
        title: 'Cabeza base y franja horizontal de ojos',
        instruction:
          'Trazá el círculo craneal, la cruz y dos líneas horizontales bien juntitas a la altura de los ojos para encajar la mirada entrecerrada. Sumá los triángulos de los broches y los hombros.',
        tip: 'El secreto de esta cara está en hacer la banda de los ojos bien angostita y relajada.',
        action: 'suave'
      },
      {
        title: 'Ojos entrecerrados y sonrisa ladeada',
        instruction:
          'Bocetá los párpados superiores casi rectos cortando la parte alta del iris, las cejas relajadas, la sonrisa finita más levantada de un lado, el flequillo y el uniforme.',
        tip: 'Que una punta de la boca suba un poquito más que la otra le da toda la actitud pícara.',
        action: 'normal'
      },
      {
        title: 'Tinta limpia y rayitas de rubor',
        instruction:
          'Entintá bien firme los párpados entrecerrados, el contorno del pelo, los broches, la sonrisa cómplice y varias rayitas diagonales en las mejillas. Borrá las líneas celestes.',
        tip: 'Dejá el iris mirando apenitas hacia un costado para que parezca que trama un plan secreto.',
        action: 'firme'
      },
      {
        title: 'Color anime y brillo sutil',
        instruction:
          'Coloreá el pelo rosa pastel con reflejos suaves, los ojos en verde esmeralda, un rubor cálido debajo de las rayitas y el uniforme oscuro con ribete dorado y moño rojo.',
        tip: '¡Esta expresión queda increíble para inventar historietas cortas en tu cuaderno!',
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
    durationMinutes: 14,
    materials: ANIME_MATERIALS,
    ...animeSteps('mirada-estrellitas'),
    steps: [
      {
        title: 'Cabeza y manoplas junto a las mejillas',
        instruction:
          'Dibujá el círculo con su cruz, el mentón, los broches arriba y dos formas simples tipo manopla a los costados de la cara para ubicar las dos manos levantadas con emoción.',
        tip: 'Encajar primero las manos como manoplas simples hace que después dibujar los dedos sea facilísimo.',
        action: 'suave'
      },
      {
        title: 'Estrellas en los ojos y deditos abiertos',
        instruction:
          'Bocetá los ojos enormes con una estrella de cuatro puntas brillante en el centro de cada uno, la sonrisa abierta feliz, el flequillo, las mangas y los cinco deditos de cada mano.',
        tip: 'Curvá levemente los dedos hacia arriba y hacé el pulgar mirando hacia la cara.',
        action: 'normal'
      },
      {
        title: 'Entintado y destellos flotando',
        instruction:
          'Repasá con tinta negra prolija el cabello, las manos, los puños decorados, los ojos estrellados y agregá cuatro destellos flotando a los costados de la cabeza. Borrá las guías.',
        tip: 'Alterná destellos más grandes y más chiquitos a cada lado para que se sienta pura energía.',
        action: 'firme'
      },
      {
        title: 'Color vibrante y estrellas doradas',
        instruction:
          'Pintá las estrellas de los ojos y los destellos de amarillo dorado bien brillante sobre el iris verde esmeralda, sumá rubor rosado intenso, pelo rosa y detalles dorados en los puños.',
        tip: 'Dejar un bordecito blanco alrededor de la estrella interna hace que los ojos parezcan encendidos.',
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
    durationMinutes: 14,
    materials: ANIME_MATERIALS,
    ...animeSteps('cara-sorpresa'),
    steps: [
      {
        title: 'Ojos grandes, boca abierta y palmas',
        instruction:
          'Trazá la cabeza con la cruz, dos círculos bien grandes para los ojos sorprendidos, un óvalo grande para la boca abierta y dos óvalos abajo a los costados para las palmas levantadas.',
        tip: 'Dejar bastante blanco alrededor del iris (pupila más chiquita) expresa sorpresa al instante.',
        action: 'suave'
      },
      {
        title: 'Cejas altas, manos abiertas y gotita',
        instruction:
          'Bocetá las cejas bien arriba, la lengua dentro de la boca abierta, una gotita en la mejilla, los cinco dedos bien separados en ambas manos, el pelo bob y el cuello del uniforme.',
        tip: 'Abrir los dedos en abanico refuerza el gesto cómico de "¡qué pasó!".',
        action: 'normal'
      },
      {
        title: 'Tinta negra y rayitas de impacto',
        instruction:
          'Entintá todas las líneas principales bien limpias y sumá rayitas cortas saliendo por encima de la cabeza a ambos lados como en el manga. Borrá las guías celestes.',
        tip: 'Hacé las líneas de impacto con trazos rápidos y sueltos para que tengan chispa.',
        action: 'firme'
      },
      {
        title: 'Color anime y gotita celeste',
        instruction:
          'Pintá el pelo rosa, los ojos verde esmeralda, la gotita en celeste brillante con un puntito blanco, el interior de la boca en tonos coral y el uniforme oscuro con ribete dorado.',
        tip: 'Un toque de blanco arriba de la gotita la hace brillar como si fuera de cristal.',
        action: 'color'
      }
    ],
    strokes: []
  }
];

/** Sección 3: Pelos y Peinados Anime (4 lecciones · distintas chicas) */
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
    durationMinutes: 13,
    materials: ANIME_MATERIALS,
    ...animeSteps('bob-viento'),
    steps: [
      {
        title: 'Cabeza 3/4 y silueta del viento',
        instruction:
          'Trazá la esfera craneal con la cruz girada hacia la derecha, ubicá los ojos, los triangulitos de los broches y envolvé la cabeza con una curva amplia que se abre hacia la izquierda.',
        tip: 'Pensá el pelo primero como una sola masa grande movida por el viento antes de dibujar mechones.',
        action: 'suave'
      },
      {
        title: 'Mechones en capas y puntas sueltas',
        instruction:
          'Dividí la melena bob en mechones curvos que fluyen hacia la izquierda con puntas finas, dibujá el flequillo en capas sobre la frente, la sonrisa alegre y el cuello del uniforme.',
        tip: 'Variar el grosor de los mechones (unos anchos y otros finitos) hace que el pelo se vea súper natural.',
        action: 'normal'
      },
      {
        title: 'Entintado fluido en el cabello',
        instruction:
          'Repasá cada mechón con tinta negra siguiendo el ritmo de la brisa de un solo trazo largo, definí las pestañas, los broches y la sonrisa. Borrá todas las guías celestes.',
        tip: 'Dejá algunas rayitas finas dentro del pelo siguiendo la misma curva para sugerir movimiento.',
        action: 'firme'
      },
      {
        title: 'Banda de brillo anime y sombras',
        instruction:
          'Pintá el bob en rosa pastel dejando una corona irregular de brillos casi blancos arriba, sombreá en rosa más profundo los mechones de atrás y pintá ojos esmeralda y uniforme.',
        tip: 'La sombra en los mechones traseros crea profundidad inmediata en cualquier peinado anime.',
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
    durationMinutes: 14,
    materials: ANIME_MATERIALS,
    ...animeSteps('coletas-gemelas'),
    steps: [
      {
        title: 'Cabeza, guiño y gotas para las coletas',
        instruction:
          'Trazá la cabeza con la cruz, marcá el ojo izquierdo abierto y un arco para el guiño derecho. A cada lado arriba dibujá un moño base y dos formas grandes de gota para las coletas.',
        tip: 'Hacer que las coletas salgan bien altas y se abran hacia afuera les da mucha alegría y movimiento.',
        action: 'suave'
      },
      {
        title: 'Mechones esponjosos, flequillo y guiño',
        instruction:
          'Esculpí las coletas con mechones sueltos y puntas en S, dibujá el flequillo suave, dos mechoncitos finos junto a las orejas, el ojo abierto, el guiño con pestañas y la sonrisa.',
        tip: 'Los dos mechoncitos delante de las orejas enmarcan el rostro y son un clásico del dibujo anime.',
        action: 'normal'
      },
      {
        title: 'Entintado manga y moños definidos',
        instruction:
          'Entintá con trazo firme el pelo, los moños con sus cintas colgando, las pestañas del guiño, el cuello marinero con doble costura y el moño central. Borrá las líneas celestes.',
        tip: 'Hacé el arco del ojo cerrado un poquito más grueso al medio para que el guiño sea súper expresivo.',
        action: 'firme'
      },
      {
        title: 'Rubio miel, ojos ámbar y moños rojos',
        instruction:
          'Pintá el cabello en rubio miel cálido con sombras caramelo y brillos claros en la coronilla y en cada coleta, el ojo abierto en tono ámbar dorado y los moños en rojo vibrante.',
        tip: 'Repetir el brillo claro tanto en la cabeza como en las coletas une todo el peinado bajo la misma luz.',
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
    durationMinutes: 15,
    materials: ANIME_MATERIALS,
    ...animeSteps('pelo-largo-trenza'),
    steps: [
      {
        title: 'Cabeza y caída larga hacia un costado',
        instruction:
          'Dibujá el círculo base con la cruz, los óvalos de los ojos, la oreja derecha y trazá líneas largas onduladas que caen sobre los hombros y vuelan suavemente hacia la izquierda.',
        tip: 'En el pelo largo, las ondas largas en forma de S evitan que quede rígido como una cortina.',
        action: 'suave'
      },
      {
        title: 'Trencita lateral, hebilla y cárdigan',
        instruction:
          'Bocetá el flequillo en capas, los mechones largos flotando a la izquierda, la trencita lateral formada por pequeños eslabones en zigzag con una estrellita, la mirada dulce y el cárdigan.',
        tip: 'Para dibujar la trenza fácil, pensala como corazoncitos o hojitas apiladas una debajo de la otra.',
        action: 'normal'
      },
      {
        title: 'Línea negra delicada y detalles de ropa',
        instruction:
          'Entintá con precisión cada mechón largo hasta la punta, la trenza, la estrella, los ojos con brillos, el moño del cuello, los botones y el borde tejido del cárdigan. Borrá las guías.',
        tip: 'Dejá líneas más finitas en los mechones que flotan atrás para que el frente sea el protagonista.',
        action: 'firme'
      },
      {
        title: 'Cabello lavanda pastel y cárdigan crema',
        instruction:
          'Pintá el pelo en lila lavanda con sombras violeta suave y reflejos luminosos, los ojos en azul violáceo brillante, la estrella dorada, el cárdigan en crema tibio y el moño oscuro.',
        tip: 'Combinar tonos fríos (lavanda y azul) con el cárdigan crema cálido crea una paleta digna de anime.',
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
    durationMinutes: 14,
    materials: ANIME_MATERIALS,
    ...animeSteps('rodetes-dobles'),
    steps: [
      {
        title: 'Cabeza y dos círculos altos para los rodetes',
        instruction:
          'Trazá la cabeza con su cruz, las orejas y el cuello. Arriba a izquierda y derecha apoyá dos círculos redonditos para los rodetes y marcá dónde van a ir atados los moños.',
        tip: 'Chequeá que los dos círculos de los rodetes queden a la misma altura y con el mismo tamaño.',
        action: 'suave'
      },
      {
        title: 'Ondas dentro de los rodetes y mechones',
        instruction:
          'Bocetá el flequillo en puntas, dos mechones largos enmarcando las mejillas, curvas suaves enrolladas dentro de cada rodete, los dos moños con cintas, los ojos y la sonrisa abierta.',
        tip: 'Un par de pelitos cortitos asomando detrás del cuello le da ese toque auténtico de peinado recogido.',
        action: 'normal'
      },
      {
        title: 'Entintado nítido y blusa con puntilla',
        instruction:
          'Pasá todo a tinta negra limpia: las ondas de los rodetes, los moños, las pestañas con brillo, las rayitas de rubor, el cuello blanco redondeado y las puntillas de la blusa. Borrá las guías.',
        tip: 'Hacé las líneas interiores de los rodetes un poco más finas que el contorno exterior.',
        action: 'firme'
      },
      {
        title: 'Castaño brillante y acentos menta',
        instruction:
          'Pintá el pelo en castaño chocolate dejando brillos claritos en la coronilla y en la parte alta de ambos rodetes, los ojos en miel dorado y los moños y la blusa en verde menta pastel.',
        tip: 'El verde menta pastel hace resaltar muchísimo el cabello castaño oscuro y los ojos cálidos.',
        action: 'color'
      }
    ],
    strokes: []
  }
];

/** Sección 4: Cuerpo Entero y Posturas (4 lecciones · distintas chicas y poses) */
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
    durationMinutes: 16,
    materials: ANIME_MATERIALS,
    ...animeSteps('uniforme-paz'),
    steps: [
      {
        title: 'Maniquí anime de cuerpo entero',
        instruction:
          'Dibujá la cabeza con su cruz, un trapecio en A para el vestido, cilindros simples con bolitas en hombros, codos y rodillas, una mano levantada hacia la cara y óvalos para los zapatos.',
        tip: 'Fijate en la proporción: el cuerpo entero mide unas cuatro cabezas de alto, ¡no es cabezón sino bien anime!',
        action: 'suave'
      },
      {
        title: 'Signo de paz, pelo bob y pliegues',
        instruction:
          'Bocetá el pelo bob con flequillo y broches, la cara feliz, los dedos en V del signo de paz, la otra mano suelta junto a la pollera, el cuello con moño, las medias y los zapatitos.',
        tip: 'Hacé el dedo índice y mayor largos en V y doblá los otros dos deditos sobre la palma.',
        action: 'normal'
      },
      {
        title: 'Entintado completo de pies a cabeza',
        instruction:
          'Repasá con tinta negra bien prolija toda la figura: el cabello, las manos, los pliegues suaves de la falda, los puños, las rodillas y los zapatos con hebilla. Borrá las guías del maniquí.',
        tip: 'Los pliegues de la falda nacen desde arriba y se abren suavemente hacia el ruedo.',
        action: 'firme'
      },
      {
        title: 'Uniforme oscuro, detalles dorados y sombra',
        instruction:
          'Pintá el vestido en negro grafito con sus ribetes dorados y moño rojo, el pelo rosa pastel, ojos esmeralda, medias blancas con sombrita gris suave y un óvalo de sombra bajo los zapatos.',
        tip: 'La sombrita ovalada en el piso hace que el personaje se vea apoyado de verdad y no flotando.',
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
    durationMinutes: 16,
    materials: ANIME_MATERIALS,
    ...animeSteps('pose-salto'),
    steps: [
      {
        title: 'Línea de acción y maniquí saltando',
        instruction:
          'Trazá la cabeza inclinada, un torso ligeramente curvo, los dos brazos estirados en diagonal hacia arriba como una gran V, la falda abierta en campana y las piernas dobladas en el aire.',
        tip: 'Inclinar un poquito la cabeza y doblar una pierna más que la otra da sensación real de salto.',
        action: 'suave'
      },
      {
        title: 'Pelo volando, buzo y falda tableada',
        instruction:
          'Bocetá las puntas del pelo volando hacia afuera, la risa feliz, las dos manos bien abiertas, el buzo cómodo con cuello blanco, los pliegues abiertos de la pollera y las zapatillas.',
        tip: 'Cuando alguien salta, tanto las puntas del pelo como la falda se levantan un poquito hacia afuera.',
        action: 'normal'
      },
      {
        title: 'Tinta dinámica y líneas de movimiento',
        instruction:
          'Entintá toda la pose con trazo seguro, agregá arruguitas en las mangas del buzo y sumá tres o cuatro rayitas cortas de movimiento junto al pelo, el brazo y la falda. Borrá las guías.',
        tip: 'No hace falta llenar de arrugas la ropa: con dos o tres pliegues cerca de los codos y la cintura alcanza.',
        action: 'firme'
      },
      {
        title: 'Outfit pastel y zapatillas rojas',
        instruction:
          'Pintá el buzo en rosa pastel con sombras limpias debajo de los brazos, la pollera en azul marino oscuro, el pelo rosa con brillos y las zapatillas en rojo y blanco.',
        tip: 'El contraste entre el buzo claro y la pollera oscura hace que la pose se lea súper clara a primera vista.',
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
    durationMinutes: 16,
    materials: ANIME_MATERIALS,
    ...animeSteps('pose-sentada'),
    steps: [
      {
        title: 'Maniquí sentado y cuaderno abierto',
        instruction:
          'Trazá la cabeza inclinada hacia el frente, el torso en bloque suave, los brazos doblados hacia las rodillas sosteniendo un cuaderno abierto y un lápiz, y las piernas flexionadas hacia la izquierda.',
        tip: 'Dibujar primero el cuaderno como dos rectángulos en V ayuda a ubicar justo las dos manos encima.',
        action: 'suave'
      },
      {
        title: 'Pelo en capas, hebilla estrella y ropa cómoda',
        instruction:
          'Bocetá el pelo castaño hasta los hombros con hebilla estrella, los ojos celestes, el buzo holgado con puños tejidos, las manos sosteniendo el lápiz y el cuaderno, la pollera y las pantuflas.',
        tip: 'Fijate cómo el buzo se pliega suavecito en la cintura al estar sentada: eso le da mucha naturalidad.',
        action: 'normal'
      },
      {
        title: 'Entintado prolijo de postura y detalles',
        instruction:
          'Repasá con tinta negra el cabello, la sonrisa tranquila, las hojas del cuaderno, los dedos agarrando el lápiz, las tablas de la falda, las medias y las pantuflas. Borrá las guías celestes.',
        tip: 'Trazá primero las manos y el cuaderno, y después las mangas detrás para que no se crucen líneas.',
        action: 'firme'
      },
      {
        title: 'Buzo lila, pelo caramelo y ojos celestes',
        instruction:
          'Coloreá el pelo en caramelo suave con brillos arriba, los ojos en azul cielo brillante, el buzo en lila pastel, la falda azul marino, el cuaderno en tono kraft y las pantuflas crema.',
        tip: '¡Esta chica dibujando en su cuaderno es casi un autorretrato de Oli practicando anime!',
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
    durationMinutes: 16,
    materials: ANIME_MATERIALS,
    ...animeSteps('pose-vestido'),
    steps: [
      {
        title: 'Maniquí con mano en la cintura',
        instruction:
          'Dibujá la cabeza con el arco de la vincha, el torso, el brazo izquierdo doblado en triángulo hacia la cintura, el derecho estirado tomando la punta de la pollera y las piernas en pose relajada.',
        tip: 'Apoyar el peso en una pierna y flexionar apenitas la otra vuelve cualquier pose de pie mucho más viva.',
        action: 'suave'
      },
      {
        title: 'Bob ondulado, vincha y vestido con vuelo',
        instruction:
          'Bocetá el bob ondulado con flequillo, la vincha con moñito, la sonrisa alegre, el cuello con puntilla, el cinturón con lazo, el vuelo de la pollera con volados, medias y zapatitos.',
        tip: 'Estirar la falda con una mano crea pliegues en abanico que apuntan justo hacia los dedos.',
        action: 'normal'
      },
      {
        title: 'Tinta limpia en volados y lazos',
        instruction:
          'Entintá el peinado ondulado, las pestañas, los deditos en la cintura y en la tela, el moño de la cintura, las ondas suaves del volado inferior y los zapatos con hebilla. Borrá las guías.',
        tip: 'Para los volados del borde, dibujá una línea ondulada como una "S" continua y sumá rayitas cortas hacia arriba.',
        action: 'firme'
      },
      {
        title: 'Vestido amarillo pastel y cabello durazno',
        instruction:
          'Pintá el vestido en amarillo manteca con sombras doradas suaves, el pelo en cobrizo durazno con brillo claro, los ojos verde turquesa, la vincha y el cuello blancos y los zapatos marrones.',
        tip: 'Agregar una sombra suave debajo del lazo y del cuello blanco le da volumen instantáneo al vestido.',
        action: 'color'
      }
    ],
    strokes: []
  }
];

/** Sección 5: Animales Anime (4 lecciones · mismo estilo limpio y expresivo) */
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
    durationMinutes: 12,
    materials: ANIME_MATERIALS,
    ...animeSteps('gatito-anime'),
    steps: [
      {
        title: 'Cabeza redonda, orejas y cuerpo sentado',
        instruction:
          'Con lápiz celeste trazá un círculo un poquito inclinado con su cruz, dos triángulos para las orejas, dos óvalos para los ojos, un óvalo grande para el cuerpo sentado, las patitas y la cola curva.',
        tip: 'Inclinar apenitas la cabeza hacia un costado hace que el gatito se vea curioso y adorable.',
        action: 'suave'
      },
      {
        title: 'Pelito suave, boquita ":3" y cascabel',
        instruction:
          'Bocetá las mejillas con pelitos cortitos, el interior de las orejas, los ojos grandes, la naricita y sonrisa en forma de "w", los bigotes, el moño con cascabel y la cola rodeando las patas.',
        tip: 'Hacé solo pequeños piquitos de pelo en las mejillas y el pecho: así queda esponjoso y limpio a la vez.',
        action: 'normal'
      },
      {
        title: 'Entintado manga nítido',
        instruction:
          'Repasá con tinta negra firme el contorno del gatito, los ojos con sus brillos, los bigotes bien finitos, el moño y el cascabel, y sumá rayitas de rubor. Borrá las guías celestes.',
        tip: 'Los bigotes se ven mejor si empezás el trazo firme y soltás el lápiz rápido hacia afuera.',
        action: 'firme'
      },
      {
        title: 'Manchitas caramelo, ojos verdes y oro',
        instruction:
          'Pintá manchitas suaves color caramelo en la frente, lomo y cola dejando el pecho y la carita color crema, los ojos en verde esmeralda brillante, el moño rojo y el cascabel dorado.',
        tip: 'Dejar bien blancos los brillos dentro de los ojos es lo que le da al gatito toda la magia anime.',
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
    durationMinutes: 13,
    materials: ANIME_MATERIALS,
    ...animeSteps('perrito-esponjoso'),
    steps: [
      {
        title: 'Círculos grandes de nube y moño',
        instruction:
          'Trazá con lápiz celeste un círculo grande para la cabeza con cruz y óvalo de hocico, dos orejas caídas, un óvalo enorme para el cuerpo sentado, las patas, la cola y el moñito del cuello.',
        tip: 'Este perrito es súper grandote y abrazable: hacé el pecho bien ancho y redondeado.',
        action: 'suave'
      },
      {
        title: 'Mechones esponjosos y carita tierna',
        instruction:
          'Convertí las guías en pelaje tipo nube dibujando piquitos de pelo hacia afuera en mejillas, pecho y cola. Sumá los ojos dulces, la nariz redondita, la sonrisa amable y el moño.',
        tip: 'Agrupá el pelaje en mechones grandes en vez de hacer muchas rayitas chiquitas: queda bien anime.',
        action: 'normal'
      },
      {
        title: 'Entintado limpio de pelaje y patas',
        instruction:
          'Pasá a tinta negra limpia todo el pelaje esponjoso, las orejas caídas, el moño, las cuatro patitas con sus deditos, la cola levantada y el óvalo de sombra abajo. Borrá las guías.',
        tip: 'Dejá espacios lisos en el lomo y concentrá los piquitos de pelo en el pecho y la cola.',
        action: 'firme'
      },
      {
        title: 'Blanco nube, orejas oscuras y moño negro',
        instruction:
          'Dejá el cuerpo blanco cremita con sombritas gris cálido suaves, pintá las orejas y las puntas de las patas en gris grafito degradado, el moño negro y un rubor rosadito en las mejillas.',
        tip: 'Un poquito de rubor debajo de los ojos hace que el perrito se vea el doble de tierno.',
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
    durationMinutes: 12,
    materials: ANIME_MATERIALS,
    ...animeSteps('conejito-flores'),
    steps: [
      {
        title: 'Cabeza, orejas largas caídas y cuerpo',
        instruction:
          'Trazá el círculo de la cabeza con la cruz, dos óvalos bien largos colgando a cada lado para las orejas caídas, un circulito para la flor, el cuerpo en forma de pera, patitas y cola pompón.',
        tip: 'Hacer las orejas bien largas hasta la altura del pecho le da al conejito ese look súper tierno.',
        action: 'suave'
      },
      {
        title: 'Ojos anime, florcita de cinco pétalos y moño',
        instruction:
          'Bocetá los ojos grandes con pestañas, la naricita en Y con sonrisa suave, la flor de cinco pétalos junto a la oreja derecha, el moño grande en el cuello, las patitas juntas y la colita.',
        tip: 'Dibujá la florcita apoyada justo donde nace la oreja derecha para equilibrar toda la silueta.',
        action: 'normal'
      },
      {
        title: 'Tinta negra limpia y delicada',
        instruction:
          'Entintá los contornos largos y suaves de las orejas, los cinco pétalos de la flor, los ojos con brillos, el moño con sus cintas, los pelitos del pecho y el pompón de la cola. Borrá las guías.',
        tip: 'Usá trazos bien continuos y redondeados en las orejas para que parezcan súper suaves.',
        action: 'firme'
      },
      {
        title: 'Blanco perlado, rosa pastel y ojos violeta',
        instruction:
          'Pintá el moño y la flor en rosa pastel, el interior de la oreja izquierda en durazno clarito, los ojos en violeta azulado brillante y sombreá muy suave el pelaje blanco en tono crema.',
        tip: 'En los personajes blancos, pintar las sombras en beige o lavanda clarito queda mucho más bonito que gris.',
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
    durationMinutes: 18,
    materials: ANIME_MATERIALS,
    ...animeSteps('chica-con-perrito'),
    steps: [
      {
        title: 'Dos personajes unidos en un abrazo',
        instruction:
          'Con lápiz celeste encajá primero a los dos amigos juntos: a la izquierda la cabeza y el trapecio del vestido de la chica con su brazo hacia la derecha; a la derecha la cabeza y el gran óvalo del perrito.',
        tip: 'Hacer que los dos círculos de las cabezas casi se toquen transmite enseguida la calidez del abrazo.',
        action: 'suave'
      },
      {
        title: 'Sonrisas felices, abrazo y pelaje',
        instruction:
          'Bocetá el pelo bob y broches de la chica, su sonrisa enorme, su mano abrazando el pecho peludo del perrito, la otra manito asomando detrás del hombro y la cara feliz del perro con su moño.',
        tip: 'Apoyar la mano derecha de la chica sobre el pelaje del perrito une los dos dibujos en una sola escena.',
        action: 'normal'
      },
      {
        title: 'Entintado maestro de la escena',
        instruction:
          'Pasá toda la escena a tinta negra bien prolija: primero la chica y su brazo en primer plano, después los mechones esponjosos del perrito detrás, el moño negro y los bordados del vestido. Borrá las guías.',
        tip: 'Entintar primero lo que está adelante (la manga y la mano) evita tachar líneas del perrito sin querer.',
        action: 'firme'
      },
      {
        title: 'Color anime completo (¡Obra maestra!)',
        instruction:
          'Pintá el pelo rosa y ojos esmeralda de la chica, su vestido negro con bordados dorados, el pelaje blanco nube del perrito con orejas y patitas oscuras, el moño negro y rubor feliz en los dos.',
        tip: '¡Felicitaciones, Oli! Cuando termines esta lámina sacale foto para guardarla en Mi Galería.',
        action: 'color'
      }
    ],
    strokes: []
  }
];
