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

/** Sección 10: Escenas y Fondos Anime — Lección A10g (promovida desde A10-7 · 30 micro-pasos) */
export const A10G_LESSON: DrawingLesson = {
  id: 'anime-playa-caracolas-olas',
  code: 'A10g',
  levelId: 'nivel-anime-escenas',
  order: 76,
  title: 'Playa con Caracolas y Olas',
  subtitle: 'Costa pastel al amanecer con dunas verdes, olas turquesa espumosas, gaviotas, estrella coral y caracolas en la arena',
  emoji: '🐚',
  category: 'anime-escenas',
  difficulty: 'Intermedio',
  durationMinutes: 22,
  materials: ANIME_MATERIALS,
  ...animeSteps('playa-caracolas-olas'),
  steps: [
    {
      title: 'Horizonte marino bien limpio',
      instruction:
        'Con lápiz celeste suave trazá una línea horizontal bien derecha alrededor del tercio superior para separar el cielo del mar.',
      tip: 'Un horizonte recto y tranquilo hace que toda la playa transmita calma inmediata.',
      action: 'suave'
    },
    {
      title: 'Curva en "S" de la orilla',
      instruction:
        'Desde el lado izquierdo cerca del horizonte bajá una gran curva en forma de "S" abriendo hacia la esquina inferior derecha para marcar la espuma del mar.',
      tip: 'Esa diagonal curva da muchísima profundidad desde la arena cercana hasta la costa lejana.',
      action: 'suave'
    },
    {
      title: 'Silueta de las dunas y costa lejana',
      instruction:
        'A la izquierda arriba trazá unas lomitas suaves que se angostan y se pierden en punta sobre el horizonte marino.',
      tip: 'Hacé las dunas más altas en el borde izquierdo y bien bajitas al acercarse al centro.',
      action: 'suave'
    },
    {
      title: 'Óvalos de las caracolas y la estrella',
      instruction:
        'En el ángulo inferior izquierdo ubicá tres óvalos inclinados para la caracola espiral, la vieira rosada y la caracola puntuda, más una estrella de cinco puntas al centro.',
      tip: 'Dejá bastante aire alrededor de cada conchilla para que respiren limpias sobre la arena.',
      action: 'suave'
    },
    {
      title: 'Diagonal guía de las olas rompiendo',
      instruction:
        'Sobre el mar dibujá dos arcos suaves paralelos a la orilla que marcan la cresta de la ola principal rompiendo hacia la derecha.',
      tip: 'Acompañar la curva de la costa con las crestas hace que el agua se mueva con armonía.',
      action: 'suave'
    },
    {
      title: 'Nubes esponjosas y par de gaviotas',
      instruction:
        'Cerrá la base celeste marcando grandes nubes algodonosas bajas sobre las dunas y el horizonte, más dos curvitas en "M" arriba para las gaviotas.',
      tip: '¡Qué aire tan fresco, Oli! Ya tenés el paisaje costero encajado y listo para bocetar.',
      action: 'suave'
    },
    {
      title: 'Caracola en espiral izquierda',
      instruction:
        'Con lápiz grafito dibujá la caracola gordita en espiral de la esquina inferior izquierda con sus vueltas suaves en la punta y su abertura sombreada.',
      tip: 'Curvá las líneas de crecimiento alrededor del caparazón para que se sienta bien redondo.',
      action: 'normal'
    },
    {
      title: 'Vieira abanico y caracola alargada',
      instruction:
        'Al lado bocetá la conchilla tipo abanico con sus rayitas saliendo desde la base y, un poquito más arriba a la derecha, la caracola cónica puntuda enroscada.',
      tip: 'Dejá unas muescas onduladas en el borde de la vieira para que quede súper delicada.',
      action: 'normal'
    },
    {
      title: 'Estrella de mar coral y piedritas',
      instruction:
        'En el centro inferior dibujá la estrella de mar de cinco puntas gorditas y un poquito curva, más las almejitas chiquitas y piedritas lisas repartidas sobre la arena.',
      tip: 'Inclinar apenitas la estrella le da una postura natural como si el mar la acabara de dejar.',
      action: 'normal'
    },
    {
      title: 'Borde de espuma en la arena',
      instruction:
        'Sobre la gran curva en "S" trazá la espuma blanca ondulante de la orilla con pequeñas bahías curvas y el límite suave de la arena húmeda detrás.',
      tip: 'Combinar curvas anchas con recortes chiquitos hace que la espuma se vea súper real.',
      action: 'normal'
    },
    {
      title: 'Encaje de la espuma cercana',
      instruction:
        'Entre la orilla y las olas agregá las vetas caladas tipo encaje que deja la ola anterior al retirarse hacia el mar.',
      tip: 'Dejá huecos ovalados alargados siguiendo la curva del agua.',
      action: 'normal'
    },
    {
      title: 'Ola principal rompiendo en cresta',
      instruction:
        'Bocetá el rulo verde agua de la ola más grande levantándose al centro-derecha con un borde espumoso burbujeante y gotitas salpicando arriba.',
      tip: 'Hacé el contorno de la cresta esponjoso como nubecitas livianas.',
      action: 'normal'
    },
    {
      title: 'Olas lejanas y línea de mar',
      instruction:
        'Sumá dos líneas de olitas más chiquitas acercándose al horizonte y unas rayitas muy cortas para marcar destellos sobre la superficie plana.',
      tip: 'Cuanto más cerca del horizonte, más finas y juntas van las líneas de olas.',
      action: 'normal'
    },
    {
      title: 'Dunas arenosas con pastito costero',
      instruction:
        'Dibujá los suaves lomos de las dunas a la izquierda y agregá mechones finos de pasto alto inclinado por la brisa marina sobre la arena.',
      tip: 'Curvar las espigas de pasto hacia la derecha cuenta que corre una brisa suave desde el mar.',
      action: 'normal'
    },
    {
      title: 'Nubes bajas y horizonte lejano',
      instruction:
        'Bocetá los bordes redondos y suaves de las grandes nubes que descansan detrás de las dunas y las nubes más chiquitas sobre el agua a la derecha.',
      tip: 'Usá trazos muy ligeros en el cielo para no endurecer la atmósfera luminosa.',
      action: 'normal'
    },
    {
      title: 'Dos gaviotas volando en lo alto',
      instruction:
        'Terminá el boceto dibujando las dos gaviotas blancas con alas en curva suave planeando en la parte alta del cielo izquierdo.',
      tip: 'Hacé una un poco más grande que la otra para sugerir que vuelan a distinta distancia.',
      action: 'normal'
    },
    {
      title: 'Tinta en las caracolas principales',
      instruction:
        'Con microfibra negra repasá firme la caracola en espiral, la vieira abanico, la caracola cónica y la almejita más cercana.',
      tip: 'Las conchillas del frente llevan el trazo más nítido de toda la lámina.',
      action: 'firme'
    },
    {
      title: 'Tinta en estrella coral y piedritas',
      instruction:
        'Entintá el contorno gordito de la estrella de mar, unos puntitos sutiles de textura y las piedritas lisas repartidas en la arena.',
      tip: 'Dejá casi sin línea negra la cara iluminada de cada piedrita para que parezca tocada por el sol.',
      action: 'firme'
    },
    {
      title: 'Tinta muy suave en la orilla',
      instruction:
        'Sugerí con trazos finos y cortados el contorno ondulante de la espuma y las onditas sutiles donde se apoya el agua sobre la arena.',
      tip: 'Cortar la línea de a ratos hace que la espuma se vea liviana y brillante.',
      action: 'firme'
    },
    {
      title: 'Tinta delicada en la ola principal',
      instruction:
        'Repasá apenas los bordes del rulo principal de la ola y las salpicaduras de agua sin encerrar todo en negro pesado.',
      tip: 'En playas estilo anime, menos tinta negra en el agua da muchísima más transparencia.',
      action: 'firme'
    },
    {
      title: 'Tinta en dunas y pasto costero',
      instruction:
        'Entintá las briznas finas de pasto marino en la duna izquierda y una línea muy sutil sobre las lomas cercanas.',
      tip: 'Lanzá cada hojita de pasto de un solo movimiento rápido hacia arriba.',
      action: 'firme'
    },
    {
      title: 'Tinta mínima en el horizonte',
      instruction:
        'Marcá una línea finísima y casi invisible para la costa lejana detrás de las dunas sin apretar la punta.',
      tip: 'Dejar el horizonte etéreo agranda visualmente todo el océano.',
      action: 'firme'
    },
    {
      title: 'Tinta finísima en las dos gaviotas',
      instruction:
        'Cerrá el entintado repasando delicadamente la silueta superior de las dos gaviotas en el cielo, dejando las nubes libres de negro.',
      tip: 'Esas dos pinceladas mínimas le dan movimiento a todo el cielo.',
      action: 'firme'
    },
    {
      title: 'Goma limpia en la playa',
      instruction:
        'Esperá a que seque bien la tinta y pasá la goma blanca suave sobre toda la lámina para borrar las guías celestes y el grafito.',
      tip: '¡Qué calma tan limpia, Oli! Tu playa está lista para llenarse de turquesas y arena dorada.',
      action: 'goma'
    },
    {
      title: 'Cielo celeste pastel y nubes crema',
      instruction:
        'Pintá el cielo en celeste claro arriba degradando a crema cálido en el horizonte, y dale volumen a las nubes con blanco tibio y sombritas arena muy suaves.',
      tip: 'Dejar las crestas de las nubes en blanco limpio las hace brillar al sol.',
      action: 'color'
    },
    {
      title: 'Dunas verdes y costa lejana',
      instruction:
        'Coloreá la península lejana en gris azulado tenue, las dunas en arena clarita y el pasto costero en verde salvia y oliva suave.',
      tip: 'Los tonos suaves al fondo te permiten reservar la mayor intensidad para el mar.',
      action: 'color'
    },
    {
      title: 'Mar turquesa y ola translúcida',
      instruction:
        'Pintá el océano en bandas de azul cerúleo al fondo y verde turquesa aguamarina en la ola principal que se curva hacia la orilla.',
      tip: 'Usá amarillo verdoso muy suave adentro de la ola alta para mostrar la luz atravesándola.',
      action: 'color'
    },
    {
      title: 'Espuma blanca y brillitos del agua',
      instruction:
        'Dejá blanca toda la cresta espumosa, las salpicaduras y el encaje calado sobre la orilla húmeda, sumando puntitos brillantes sobre el mar.',
      tip: 'Esos contrastes blancos junto al turquesa hacen que el agua parezca refrescante de verdad.',
      action: 'color'
    },
    {
      title: 'Arena dorada y arena húmeda',
      instruction:
        'Coloreá la playa en crema manteca luminoso y sumá una franja beige rosado más cálida justo detrás de la espuma donde moja el agua.',
      tip: 'Pintá con trazos largos paralelos a la orilla para que la arena quede bien parejita.',
      action: 'color'
    },
    {
      title: 'Estrella coral, caracolas y sombras',
      instruction:
        'Terminá pintando la estrella en coral salmón, la vieira en rosa perla, las caracolas en crema y tostado, las piedritas suaves y la sombra cortita debajo de cada una.',
      tip: '¡Parece que se escucha el sonido de las olas, Oli! Qué playa más pacífica.',
      action: 'color'
    }
  ],
  strokes: []
};
