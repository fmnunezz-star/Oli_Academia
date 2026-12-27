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

/** Sección 5: Animales Anime — Lección A5n (promovida desde A5-10 · 30 micro-pasos) */
export const A5N_LESSON: DrawingLesson = {
  id: 'anime-gatito-magico-alado',
  code: 'A5n',
  levelId: 'nivel-anime-animales',
  order: 29,
  title: 'Gatito Mágico Alado',
  subtitle: 'Michi blanco de fantasía con ojitos estrellados, collar lavanda con estrella dorada y alas pastel',
  emoji: '✨',
  category: 'anime-animales',
  difficulty: 'Intermedio',
  durationMinutes: 22,
  materials: ANIME_MATERIALS,
  ...animeSteps('gatito-magico-alado'),
  steps: [
    {
      title: 'Óvalo inclinado de la cabeza',
      instruction:
        'Con lápiz celeste bien suave trazá un óvalo ancho apenas inclinado hacia la izquierda para encajar la cabeza del gatito mágico.',
      tip: 'No aprietes el lápiz: esa inclinación liviana le da un aire curioso y dulce desde el primer trazo.',
      action: 'suave'
    },
    {
      title: 'Cruz guía del rostro',
      instruction:
        'Dibujá el eje vertical inclinado desde la coronilla hasta el cuello y cruzalo con una línea curva suave a la altura de los ojos.',
      tip: 'Fijate que las dos líneas acompañen la inclinación del óvalo para que la carita quede bien equilibrada.',
      action: 'suave'
    },
    {
      title: 'Óvalos de ojos y orejas triangulares',
      instruction:
        'Ubicá dos círculos suaves sobre la línea de los ojos y sumá dos triángulos de puntas redondeadas arriba de la cabeza para las orejas.',
      tip: 'Hacé la oreja derecha un poquito más alta para acompañar el giro alegre de la cabeza.',
      action: 'suave'
    },
    {
      title: 'Cuerpo sentado, collar y estrellita',
      instruction:
        'Debajo de la cabeza trazá un óvalo redondeado para el cuerpo sentado, marcá la curva del collar en el cuello y una estrellita chiquita colgando al frente.',
      tip: 'Usar un solo óvalo grande para el torso ayuda a lograr esa postura tierna y compacta.',
      action: 'suave'
    },
    {
      title: 'Patitas sentadas y curva de la cola',
      instruction:
        'Sumá los óvalos de las cuatro patitas en la base, las guías suaves de las patas delanteras y una curva en forma de "S" para la cola esponjosa a la izquierda.',
      tip: 'Asegurate de que las patitas queden apoyadas casi sobre la misma línea para que el michi no parezca flotar.',
      action: 'suave'
    },
    {
      title: 'Arcos guía de ambas alas',
      instruction:
        'Completá la estructura celeste sacando dos alas curvas desde los hombros hacia arriba y afuera, con una línea interna suave para guiar las plumitas.',
      tip: '¡Genial, Oli! Ya tenés toda la base celeste lista para empezar el boceto con lápiz grafito.',
      action: 'suave'
    },
    {
      title: 'Ojos grandes con estrellitas',
      instruction:
        'Con lápiz grafito dibujá ambos ojos grandes estilo anime con pestañas gruesas en el borde superior, iris redondos y dos estrellitas de cuatro puntas adentro.',
      tip: 'Dejá bien abiertos los espacios de los brillitos y los círculos chiquitos para que la mirada resalte después.',
      action: 'normal'
    },
    {
      title: 'Cejitas, naricita, sonrisa y rubor',
      instruction:
        'Bocetá las dos cejas cortitas y curvas, la nariz triangular chiquita, la boquita feliz en "w" y cuatro rayitas diagonales suaves debajo de cada ojo.',
      tip: 'Mantené las rayitas del rubor bien livianas y paralelas para que después queden súper delicadas.',
      action: 'normal'
    },
    {
      title: 'Orejas puntiagudas con mechoncitos',
      instruction:
        'Delineá el contorno externo e interno de ambas orejas y sumá mechoncitos suaves en zigzag saliendo desde el costado interior.',
      tip: 'Esos pelitos irregulares adentro le dan al gatito un aspecto esponjoso y de peluche.',
      action: 'normal'
    },
    {
      title: 'Carita esponjosa y bigotes',
      instruction:
        'Repasá el contorno completo de la cabeza con el mechoncito en la frente, los pelitos de las mejillas y dos bigotes finos a cada lado.',
      tip: 'Trazá cada bigote con un movimiento rápido y liviano para que la punta quede bien finita.',
      action: 'normal'
    },
    {
      title: 'Collar curvo y dije de estrella',
      instruction:
        'Dibujá la cinta del collar rodeando el cuello con suavidad, la argollita en el frente y el dije de estrella de cinco puntas redondeadas.',
      tip: 'Curvá las líneas del collar siguiendo el volumen del cuello para que se vea abrazado de verdad.',
      action: 'normal'
    },
    {
      title: 'Pecho mullido, lomo y patitas delanteras',
      instruction:
        'Trazá los hombros, la curvatura del lomo izquierdo, el pelaje suave del pecho y los tramos rectos que bajan hasta las patas delanteras.',
      tip: 'Usá piquitos suaves de pelaje en el pecho y la cadera para darle textura natural al gatito blanco.',
      action: 'normal'
    },
    {
      title: 'Las cuatro patitas con deditos',
      instruction:
        'Bocetá la patita trasera izquierda recogida, las dos delanteras juntitas al frente y los deditos que asoman atrás a la derecha.',
      tip: 'Marcá cada dedo con una curva redondita chiquita y líneas cortas hacia arriba para que queden tiernas.',
      action: 'normal'
    },
    {
      title: 'Cola esponjosa levantada',
      instruction:
        'Dibujá la cola curva y gordita subiendo por la izquierda con suaves ondas de pelaje a lo largo del borde inferior y la punta redondeada.',
      tip: 'Una cola ancha y con forma de "S" equilibra visualmente la postura sentadita del personaje.',
      action: 'normal'
    },
    {
      title: 'Ala izquierda con plumitas',
      instruction:
        'Sobre el arco izquierdo trazá la pluma larga de arriba y después encadená varias plumitas redondeadas en dos capas hacia la espalda.',
      tip: 'Hacé la pluma superior más larga y afilada, y redondeá las plumas de abajo para que se vea mágica y liviana.',
      action: 'normal'
    },
    {
      title: 'Ala derecha con plumitas',
      instruction:
        'Terminá el boceto dibujando el ala derecha en espejo con la pluma superior abierta hacia arriba y sus capas de plumitas suaves.',
      tip: 'Comparala de lejos con el ala izquierda para que las dos tengan el mismo vuelo y tamaño.',
      action: 'normal'
    },
    {
      title: 'Tinta en ojos y gestitos faciales',
      instruction:
        'Con microfibra negra repasá firme ambos ojos, las pestañas, los brillos en estrella, las cejitas, la nariz, la sonrisa y las líneas suaves del rubor.',
      tip: 'Girar apenas la hoja te ayuda a lograr curvas más limpias en el borde superior de cada ojo.',
      action: 'firme'
    },
    {
      title: 'Tinta en orejas, cabeza y bigotes',
      instruction:
        'Entintá el contorno completo de las orejas, el pelaje de la cabeza y los cuatro bigotes finitos saliendo de las mejillas.',
      tip: 'Pasá los bigotes de un solo trazo continuo y sin dudar para que queden súper elegantes.',
      action: 'firme'
    },
    {
      title: 'Tinta en collar y dije estrellado',
      instruction:
        'Repasá en negro firme los bordes curvos del collar, la argollita superior y las cinco puntas suaves de la estrella colgante.',
      tip: 'Cuidá los empalmes de la argolla con la estrella para que el dije quede bien prolijo.',
      action: 'firme'
    },
    {
      title: 'Tinta en pecho, lomo y patas',
      instruction:
        'Entintá los contornos peluditos del pecho, el lomo curvo, las líneas de las patas delanteras y los pequeños mechones internos.',
      tip: 'Alivianá apenitas la presión en los pelitos cortos del interior para que no compitan con el contorno.',
      action: 'firme'
    },
    {
      title: 'Tinta en todas las patitas',
      instruction:
        'Definí con microfibra las curvas redondeadas de las cuatro patitas y las rayitas que separan cada dedo.',
      tip: 'Dejá la base de apoyo firme para que el gatito se sienta bien asentado sobre el papel.',
      action: 'firme'
    },
    {
      title: 'Tinta en la cola esponjosa',
      instruction:
        'Repasá el contorno completo de la cola levantada respetando los piquitos de pelo suaves en la parte baja.',
      tip: 'Seguí toda la curva con un movimiento fluido del brazo para evitar líneas quebradas.',
      action: 'firme'
    },
    {
      title: 'Tinta en ambas alas mágicas',
      instruction:
        'Completá el entintado pasando a negro cada pluma superior y las capas redondeadas de las dos alas desplegadas.',
      tip: 'Empezá por las puntas largas y seguí pluma por pluma hacia el cuerpo para no rozar tinta fresca.',
      action: 'firme'
    },
    {
      title: 'Goma limpia sobre toda la hoja',
      instruction:
        'Esperá a que seque bien la microfibra y borrá con cuidado todas las guías celestes y el grafito sobrante.',
      tip: 'Sostené la hoja firme cerca de los bigotes y las puntas de las alas para no arrugar el papel.',
      action: 'goma'
    },
    {
      title: 'Ojos azul violeta y nariz rosada',
      instruction:
        'Pintá los iris en degrade azul celeste hacia violeta suave dejando intactas las estrellitas blancas, y rellená la naricita en rosa pastel.',
      tip: 'Dejar las chispas sin pintar hace que la mirada mágica brille de verdad.',
      action: 'color'
    },
    {
      title: 'Interior rosado de orejas y rubor',
      instruction:
        'Coloreá suavemente el interior de ambas orejas en rosa durazno clarito y difuminá un rubor rosado tierno debajo de los ojos sobre las rayitas.',
      tip: 'Pasá el lápiz apenas apoyado y en circulitos chiquitos para que el rubor se funda con el blanco.',
      action: 'color'
    },
    {
      title: 'Sombras suaves del pelaje blanco',
      instruction:
        'Dales volumen al cuerpo, las patas y la cola con sombras muy suaves en gris celeste y lavanda clarito bajo el cuello, la pancita y los pliegues.',
      tip: 'En un gatito blanco, dejar la mayor parte del papel limpio y sombrear solo los bordes lo hace ver súper mullido.',
      action: 'color'
    },
    {
      title: 'Alas mágicas celeste y rosa pastel',
      instruction:
        'Pintá las puntas y bordes inferiores de ambas alas en celeste pastel y fundí un toque de rosa muy suave cerca de la base de los hombros.',
      tip: 'Dejá el centro de las plumas casi blanco para que las alas parezcan iluminadas desde arriba.',
      action: 'color'
    },
    {
      title: 'Collar lavanda y estrella dorada',
      instruction:
        'Coloreá el collar en lila pastel suave y pintá el dije de estrella junto con su argollita en amarillo dorado con un brillito claro arriba.',
      tip: 'El dorado cálido de la estrella resalta muchísimo sobre el lavanda frío y el pelaje blanco.',
      action: 'color'
    },
    {
      title: 'Sombra en el piso y toque final',
      instruction:
        'Terminá sumando una sombra ovalada beige muy suave debajo de las patitas y la cola para apoyar a tu gatito mágico en la hoja.',
      tip: '¡Hermoso, Oli! Tu gatito mágico alado quedó tierno, luminoso y listo para un cuento.',
      action: 'color'
    }
  ],
  strokes: []
};
