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

/** Sección 8: Fantasía y Magia — Lección A8f (promovida desde A8-6 · 30 micro-pasos) */
export const A8F_LESSON: DrawingLesson = {
  id: 'anime-dragon-bebe-nubes',
  code: 'A8f',
  levelId: 'nivel-anime-fantasia',
  order: 55,
  title: 'Dragón Bebé de Nubes Pastel',
  subtitle: 'Dragoncito celeste sentado con cuernitos dorados, melena de nube, alas cortas y patitas rosadas',
  emoji: '🐉',
  category: 'anime-fantasia',
  difficulty: 'Intermedio',
  durationMinutes: 22,
  materials: ANIME_MATERIALS,
  ...animeSteps('dragon-bebe-nubes'),
  steps: [
    {
      title: 'Óvalo ancho de la cabeza',
      instruction:
        'Con lápiz celeste suave trazá un óvalo grande y redondeado en la zona alta del centro para encajar la cabeza tierna del dragón bebé.',
      tip: 'Dejá bastante margen a la izquierda para la cola rizada y las alas pequeñas.',
      action: 'suave'
    },
    {
      title: 'Cruz facial y óvalos de ojos',
      instruction:
        'Dibujá la cruz guía girada suavemente hacia la derecha y ubicá dos círculos amplios para los ojitos brillantes.',
      tip: 'Inclinar la cruz hacia la derecha da una pose simpática de tres cuartos.',
      action: 'suave'
    },
    {
      title: 'Cuernitos, orejas y cresta nube',
      instruction:
        'Encajá dos arcos ramificados arriba para los cuernos, dos triángulos a los lados para las orejas y una nubecita sobre la frente.',
      tip: 'Hacé los cuernitos cortitos y redondeados para que parezca un bebé amigable.',
      action: 'suave'
    },
    {
      title: 'Cuerpo rechoncho y collar nube',
      instruction:
        'Debajo de la cabeza ubicá un óvalo ancho con forma de pera para la panza sentada y rodeá el cuello con una franja esponjosa para el collar nube.',
      tip: 'Una pancita bien redonda hace que el dragoncito se vea súper abrazable.',
      action: 'suave'
    },
    {
      title: 'Patas sentadas y cola curva',
      instruction:
        'Marcá los óvalos de las dos patitas traseras dobladas al frente y sacá una curva gruesa hacia la izquierda terminando en un pompón tipo nube.',
      tip: 'Apoyá ambas patitas y la base de la cola casi en la misma línea horizontal.',
      action: 'suave'
    },
    {
      title: 'Alitas y nubecitas flotantes',
      instruction:
        'Cerrá las guías celestes con dos arcos triangulares curvos saliendo de la espalda para las alas, dos óvalos de nubecitas laterales y la sombra.',
      tip: '¡Genial, Oli! Ya tenés toda la estructura lista para empezar con grafito.',
      action: 'suave'
    },
    {
      title: 'Ojos aqua estrellados y sonrisita',
      instruction:
        'Con lápiz grafito bocetá ambos ojos grandes llenos de estrellitas y brillos blancos, cejas cortas, naricita con dos puntitos, boca abierta feliz y rubor.',
      tip: 'Cuidá los destellos blancos grandes y chiquitos adentro de cada iris.',
      action: 'normal'
    },
    {
      title: 'Cuernitos ramificados y orejas',
      instruction:
        'Definí ambos cuernos dorados con una pequeña rama cada uno y trazá las dos orejitas puntiagudas con el hueco interior redondeado.',
      tip: 'Redondeá todas las puntas de los cuernos para conservar ese encanto infantil.',
      action: 'normal'
    },
    {
      title: 'Cresta y mejillas de nube esponjosa',
      instruction:
        'Dibujá el copete mullido de rizos tipo nube sobre la frente (con un rulo suave) y los mechones algodonosos en ambas mejillas.',
      tip: 'Alterná ondas grandes y chiquitas para imitar la textura de una nube real.',
      action: 'normal'
    },
    {
      title: 'Gran collar nube en el cuello',
      instruction:
        'Bocetá la melena gordita en forma de nube rodeando todo el cuello con un pequeño rulo en espiral en el lado derecho.',
      tip: 'Hacé el contorno inferior bien ondeado sobre el arranque del pecho.',
      action: 'normal'
    },
    {
      title: 'Brazos cortitos y panza rayada',
      instruction:
        'Dibujá las dos patitas delanteras apoyadas sobre la barriga con tres garritas blancas chiquitas cada una y las rayas curvas de la panza crema.',
      tip: 'Seguí una curva horizontal suave en cada franja de la barriga para mostrar su volumen.',
      action: 'normal'
    },
    {
      title: 'Patitas traseras con almohadillas',
      instruction:
        'Bocetá los dos muslos gorditos sentados, las plantas redondas mirando adelante con una almohadilla ovalada y tres uñitas cortas arriba de cada pata.',
      tip: 'Mostrar la planta rosada en el frente le da muchísima ternura al dragoncito.',
      action: 'normal'
    },
    {
      title: 'Escamas sutiles sobre el cuerpo',
      instruction:
        'Agregá pequeños arquitos en grupos discretos sobre los bracitos, los muslos y el costado de la cola.',
      tip: 'Con pocos grupitos suaves ya se siente la textura mágica de dragón bebé.',
      action: 'normal'
    },
    {
      title: 'Cola celeste con punta de nube',
      instruction:
        'Delineá la cola curva con sus pequeñas crestas redondeadas por el lomo, el borde crema por abajo y el penacho algodonoso en la punta.',
      tip: 'Agregá un pequeño rulo interno dentro del penacho para conectarlo con la melena.',
      action: 'normal'
    },
    {
      title: 'Dos alitas curvas de dragón',
      instruction:
        'Bocetá ambas alas cortas saliendo de la espalda con el hueso superior arqueado, dos varillas internas y el borde inferior con arcos cóncavos.',
      tip: 'Hacé el ala derecha apenitas más corta por la perspectiva de tres cuartos.',
      action: 'normal'
    },
    {
      title: 'Nubecitas flotantes y destellos',
      instruction:
        'Completá el boceto dibujando dos nubecitas chiquitas con puntita flotando a izquierda y derecha, más cuatro destellos dorados de cuatro puntas.',
      tip: 'Esas nubecitas recuerdan pequeñas exhalaciones de vapor mágico.',
      action: 'normal'
    },
    {
      title: 'Tinta en ojos, hocico y sonrisa',
      instruction:
        'Con microfibra negra repasá firme ambos ojos brillantes, cejitas, fosas nasales, boca abierta feliz y las rayitas suaves del rubor.',
      tip: 'Dejá los brillos en estrella y los círculos blancos totalmente limpios de tinta.',
      action: 'firme'
    },
    {
      title: 'Tinta en cuernos, orejas y cresta',
      instruction:
        'Entintá ambos cuernitos, las orejas con sus bordes internos, el copete de nube sobre la frente y las mejillas esponjosas.',
      tip: 'Hacé el rulo de la frente bien fino para mantener la textura liviana.',
      action: 'firme'
    },
    {
      title: 'Tinta en el collar nube',
      instruction:
        'Pasá a negro firme las ondas redondeadas de toda la bufanda de nube alrededor del cuello con su pequeño rulo central.',
      tip: 'Trazá cada curvita continua para que parezca algodón suavecito.',
      action: 'firme'
    },
    {
      title: 'Tinta en bracitos, panza y escamas',
      instruction:
        'Entintá los bracitos delanteros, las uñitas, las rayas curvas del vientre y con trazo muy liviano las escamas chiquitas.',
      tip: 'Las escamas finitas le dan detalle sin competir con la carita.',
      action: 'firme'
    },
    {
      title: 'Tinta en patitas traseras',
      instruction:
        'Repasá ambos muslos sentados, las plantas redondeadas con su almohadilla ovalada y las tres garritas de cada pie.',
      tip: 'Cuidá la unión de las plantas con la curva del piso para que quede bien asentado.',
      action: 'firme'
    },
    {
      title: 'Tinta en cola, penacho y alitas',
      instruction:
        'Entintá la cola con sus crestas suaves, el penacho de nube en la punta y las dos alitas con sus varillas internas.',
      tip: 'Hacé el contorno de las alas firme y las varillas interiores un poquito más finas.',
      action: 'firme'
    },
    {
      title: 'Tinta en nubecitas y destellos',
      instruction:
        'Completá el entintado repasando suavemente las dos nubecitas flotantes y los destellos alrededor del dragón.',
      tip: 'Alivianar la presión en los elementos del aire crea profundidad en la hoja.',
      action: 'firme'
    },
    {
      title: 'Goma limpia en todo el dibujo',
      instruction:
        'Cuando la tinta esté seca, pasá la goma blanca despacio para borrar todas las guías celestes y restos de lápiz.',
      tip: '¡Quedó súper tierno, Oli! Ya podés llenarlo de colores cielo y algodón.',
      action: 'goma'
    },
    {
      title: 'Ojos aqua dorados, lengua y orejas',
      instruction:
        'Pintá los iris en degradado aqua celeste a dorado abajo cuidando las estrellitas blancas, la boquita en rosa, el rubor y el interior rosado de las orejas.',
      tip: 'El toque dorado abajo en el iris hace que sus ojitos brillen como gemas.',
      action: 'color'
    },
    {
      title: 'Cuernitos color miel dorado',
      instruction:
        'Coloreá ambos cuernos ramificados en amarillo durazno dorado con sombritas tibias en la base junto a la cresta.',
      tip: 'Dejá una rayita clarita arriba de cada rama para simular volumen redondeado.',
      action: 'color'
    },
    {
      title: 'Cuerpo, brazos y cola celeste cielo',
      instruction:
        'Pintá la cabeza, el cuerpo, las patitas y la cola en celeste pastel suave con sombras azul grisáceo bajo la cabeza y alrededor de las escamas.',
      tip: 'Mantené el hocico y la frente apenitas más claros para atraer la mirada a la cara.',
      action: 'color'
    },
    {
      title: 'Nubes blancas con sombra lavanda',
      instruction:
        'Sombreá muy suave el borde inferior de la cresta, el collar, las mejillas, el penacho y las nubecitas en lavanda crema dejando el resto blanco.',
      tip: 'Dejar el centro blanco hace que toda la melena parezca una nube esponjosa.',
      action: 'color'
    },
    {
      title: 'Panza crema, alas y almohadillas',
      instruction:
        'Pintá las franjas del vientre y las membranas internas de las alas en crema manteca, los bordes externos en celeste y las almohadillas en rosa pastel.',
      tip: 'Dejá bien blanquitas las seis garritas para que resalten contra el celeste.',
      action: 'color'
    },
    {
      title: 'Destellos dorados y sombra en el piso',
      instruction:
        'Terminá pintando los destellos flotantes en amarillo suave y difuminá una sombra ovalada beige bajo la cola y las patitas sentadas.',
      tip: '¡Adorabilísimo, Oli! Tu dragón bebé de nubes parece listo para volar.',
      action: 'color'
    }
  ],
  strokes: []
};
