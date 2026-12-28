import type { DrawingLesson } from '../../types';

const ANIME_MATERIALS = [
  'Lápiz celeste o HB suave',
  'Lápiz 2B y goma blanca',
  'Microfibra o marcador negro fino',
  'Lápices o marcadores de colores'
];

function animeSteps(slug: string): { coverImage: string; stepImages: string[] } {
  const base = `./images/dibujo/anime/${slug}`;
  return {
    coverImage: `${base}-paso-30.webp`,
    stepImages: Array.from({ length: 30 }, (_, i) => `${base}-paso-${i + 1}.webp`)
  };
}

/** Sección 9: Accesorios y Objetos Cute — Lección A9g (30 micro-pasos) */
export const A9G_LESSON: DrawingLesson = {
  id: 'anime-corona-flores-gemas',
  code: 'A9g',
  levelId: 'nivel-anime-objetos',
  order: 66,
  title: 'Corona de Flores y Gemas',
  subtitle: 'Tiara dorada con filigranas, corazón rosa central, gotas celestes, perlas y flores pastel',
  emoji: '👑',
  category: 'anime-objetos',
  difficulty: 'Maestría',
  durationMinutes: 24,
  materials: ANIME_MATERIALS,
  ...animeSteps('corona-flores-gemas'),
  steps: [
    {
      title: 'Eje vertical y elipse abierta',
      instruction:
        'Con lápiz celeste suave trazá el eje vertical de simetría al centro y un óvalo ancho inclinado para el aro abierto de la tiara.',
      tip: 'Recordá dejar la parte de atrás del óvalo abierta porque es una tiara de princesa.',
      action: 'suave'
    },
    {
      title: 'Curva triangular del contorno alto',
      instruction:
        'Sobre la mitad delantera del aro dibujá un arco en forma de triángulo suave bien alto en el medio que baja elegante hacia ambos costados.',
      tip: 'Comparar izquierda y derecha desde el eje central asegura que la corona salga pareja.',
      action: 'suave'
    },
    {
      title: 'Corazón central y pico de arriba',
      instruction:
        'Ubicá un corazón mediano justo sobre el eje central para la gema principal y un rombo chiquito arriba en la punta del pico.',
      tip: 'Estos dos puntos centrales actúan como ancla para organizar toda la filigrana.',
      action: 'suave'
    },
    {
      title: 'Óvalos guía de gemas laterales',
      instruction:
        'A izquierda y derecha sobre la base marcá dos gotas inclinadas para las gemas celestes grandes y dos circulitos cerca del frente para las flores.',
      tip: 'Mantené las gotas a la misma altura y distancia desde el centro.',
      action: 'suave'
    },
    {
      title: 'Arcos guía de las filigranas',
      instruction:
        'Trazá tres arcos simétricos ondulando hacia los costados para encajar los rulos dorados y señalar dónde cuelgan las gemitas de cristal.',
      tip: 'Pensar la corona en grandes ondas evita perderse con tantos detalles chiquitos.',
      action: 'suave'
    },
    {
      title: 'Círculos de flores y sombra ovalada',
      instruction:
        'Cerrá las guías celestes marcando los grupitos de flores en los extremos y el óvalo amplio debajo para apoyar la corona.',
      tip: '¡Genial, Oli! Ya tenés el mapa real para armar una tiara súper delicada.',
      action: 'suave'
    },
    {
      title: 'Aro frontal y extremos abiertos',
      instruction:
        'Con lápiz grafito delineá la banda principal curva de la tiara, su doble relieve frontal y las dos patitas traseras que se curvan abiertas hacia adentro.',
      tip: 'Agregá las pequeñas espirales doradas subiendo por los bordes traseros internos.',
      action: 'normal'
    },
    {
      title: 'Pico central y corazón facetado',
      instruction:
        'Dibujá la punta superior con la gema rosa en rombo, la gotita azul justo debajo, el corazón grande engarzado con sus facetas y la otra gotita abajo.',
      tip: 'Uní las tres joyas con rulos suaves abrazando el corazón.',
      action: 'normal'
    },
    {
      title: 'Filigranas centrales en espejo',
      instruction:
        'A izquierda y derecha del corazón bocetá las dos grandes volutas en forma de corazón abierto que forman el cuerpo principal del pico.',
      tip: 'Hacé primero una curva en el lado izquierdo y enseguida su espejo a la derecha.',
      action: 'normal'
    },
    {
      title: 'Arcos laterales y gotas celestes',
      instruction:
        'Continuá hacia afuera trazando los arcos dorados secundarios y las dos grandes gemas celestes con forma de gota enmarcadas en oro.',
      tip: 'Incliná las gotitas un poquito siguiendo el abanico de la tiara.',
      action: 'normal'
    },
    {
      title: 'Cristales colgantes y perlitas',
      instruction:
        'De los rulos medios bajá dos cadenitas diminutas sosteniendo cristales alargados en gota y repartí las perlas redondas sobre los arcos y el aro frontal.',
      tip: 'Esos cristales suspendidos le dan un toque de cuento de hadas.',
      action: 'normal'
    },
    {
      title: 'Flores de cerezo principales',
      instruction:
        'Dibujá las flores rosadas de cinco pétalos a ambos lados del corazón, abajo a la derecha y en los costados exteriores de la tiara.',
      tip: 'Mantené una pequeña muesquita en la punta de cada pétalo para que parezcan de sakura.',
      action: 'normal'
    },
    {
      title: 'Rositas crema y flores lila',
      instruction:
        'Alterná con las rositas crema enrolladas cerca de la base izquierda y derecha, más las florcitas lilas de cinco pétalos repartidas entre las volutas.',
      tip: 'Mezclar tres tipos de flores hace que el diseño parezca tejido a mano.',
      action: 'normal'
    },
    {
      title: 'Hojitas y capullos verdes',
      instruction:
        'Agregá pequeños brotes rosados cerrados y hojitas alargadas saliendo detrás de cada grupo floral para unir todo el ramo.',
      tip: 'Que las hojas se escondan apenas detrás de las flores las hace verse reales.',
      action: 'normal'
    },
    {
      title: 'Rulos finos sobre la banda frontal',
      instruction:
        'Decorá el interior del aro dorado con delicadas ondas en espiral corriendo entre las perlas redondas del frente.',
      tip: 'Trazalas muy livianitas para no recargar la base.',
      action: 'normal'
    },
    {
      title: 'Destellos alrededor y ajuste',
      instruction:
        'Cerrá el boceto sumando unos poquitos destellos sutiles arriba a la derecha y a los costados, revisando la simetría general.',
      tip: '¡Parece salida del castillo de una princesa anime! Ya podés entintar con calma.',
      action: 'normal'
    },
    {
      title: 'Tinta en el pico y corazón central',
      instruction:
        'Con microfibra negra firme entintá la gema en rombo de la punta, las dos gotitas azules y el corazón central facetado con su engarce dorado.',
      tip: 'Hacé las líneas de las facetas muy finitas para que el cristal se vea transparente.',
      action: 'firme'
    },
    {
      title: 'Tinta en filigranas y arcos dorados',
      instruction:
        'Repasá en negro limpio las volutas centrales simétricas y los grandes arcos dorados que se extienden a izquierda y derecha.',
      tip: 'Saltá los espacios donde apoyan las flores para que queden bien adelante.',
      action: 'firme'
    },
    {
      title: 'Tinta en gotas celestes y colgantes',
      instruction:
        'Entintá las dos gemas celestes grandes, las perlitas redondas y los dos cristales delicados que cuelgan debajo de los arcos.',
      tip: 'Mantené las cadenitas muy sutiles para que parezcan hilos finos de oro.',
      action: 'firme'
    },
    {
      title: 'Tinta en flores de cerezo y rosas',
      instruction:
        'Repasá con trazo fino las flores rosadas de cinco pétalos y los pétalos en espiral de las rositas crema.',
      tip: 'Un pulso liviano en los pétalos evita que tapen la elegancia de la tiara.',
      action: 'firme'
    },
    {
      title: 'Tinta en flores lila, hojas y brotes',
      instruction:
        'Definí las florcitas lilas, los pimpollos chiquitos y las hojitas puntiagudas entre las filigranas.',
      tip: 'Cuidá los empalmes chiquitos donde cada hoja asoma detrás de la flor.',
      action: 'firme'
    },
    {
      title: 'Tinta en el aro frontal e interior',
      instruction:
        'Entintá la banda curva del frente con sus ondas internas, perlas y las dos patitas traseras abiertas con sus rulos.',
      tip: 'Trazá el borde largo de la banda en un movimiento continuo para que luzca elegante.',
      action: 'firme'
    },
    {
      title: 'Tinta en destellos y limpieza fina',
      instruction:
        'Terminá pasando con delicadeza los pequeños destellos flotantes y completando cualquier curva chiquita de unión.',
      tip: '¡Súper logro, Oli! Este entintado de joyería tiene muchísimo mérito.',
      action: 'firme'
    },
    {
      title: 'Goma limpia sobre toda la hoja',
      instruction:
        'Cuando la tinta seque por completo, borrá con suavidad todo el eje central, los óvalos celestes y el lápiz grafito.',
      tip: 'Sostené firme el papel alrededor de los rulos para no doblar la hoja.',
      action: 'goma'
    },
    {
      title: 'Corazón rosa y rombo de la punta',
      instruction:
        'Pintá la gema de corazón central y el rombo superior en rosa cristalino brillante con facetas alternadas en fucsia suave y blanco puro.',
      tip: 'Dejar chispas blancas en las aristas enciende el brillo de cada joya.',
      action: 'color'
    },
    {
      title: 'Gemas celestes, cristales y perlas',
      instruction:
        'Coloreá las dos gotas grandes y las gotitas chicas en celeste hielo, los colgantes en lavanda azulado claro y las perlas en blanco nacarado con sombra gris tibio.',
      tip: 'Un puntito blanco nítido arriba a la izquierda de cada perla la hace lucir redondita.',
      action: 'color'
    },
    {
      title: 'Oro cálido en toda la tiara',
      instruction:
        'Pintá la estructura completa, los arabescos, los engarces y el aro interior en amarillo dorado con sombras ocre suave en los pliegues.',
      tip: 'Variar entre dorado pálido y miel cálida simula un metal brillante de verdad.',
      action: 'color'
    },
    {
      title: 'Flores rosadas, lilas y rosas crema',
      instruction:
        'Coloreá las flores de cerezo y brotes en rosa pastel, las florcitas pequeñas en lavanda suave y las mini rosas en marfil crema con centro durazno.',
      tip: 'Aplicar presión ligera deja el aspecto delicado de pétalos reales.',
      action: 'color'
    },
    {
      title: 'Hojitas salvia y destellos dorados',
      instruction:
        'Pintá todas las hojitas en verde salvia suave con la punta apenas más cálida y coloreá los destellitos alrededor en dorado claro.',
      tip: 'El verde salvia combina con el rosa y el dorado sin robarles protagonismo.',
      action: 'color'
    },
    {
      title: 'Sombra en el piso y toque final',
      instruction:
        'Terminá pintando la sombra ovalada beige suave debajo del aro abierto para apoyar tu corona real en el papel.',
      tip: '¡Una corona de verdadera maestría, Oli! Quedó digna de un baile de gala.',
      action: 'color'
    }
  ],
  strokes: []
};
