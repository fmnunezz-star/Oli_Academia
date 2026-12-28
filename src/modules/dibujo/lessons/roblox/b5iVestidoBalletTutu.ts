import type { DrawingLesson } from '../../types';

const ROBLOX_OUTFIT_MATERIALS = [
  'Lápiz celeste o HB suave',
  'Lápiz 2B y goma blanca',
  'Microfibra o marcador negro fino',
  'Lápices o marcadores de colores'
];

const SLUG = 'outfit-vestido-ballet-tutu';

/** Lección B5i: Vestido de Ballet con Tutú (30 micro-pasos) */
export const B5I_LESSON: DrawingLesson = {
  id: `roblox-${SLUG}`,
  code: 'B5i',
  levelId: 'nivel-roblox-ropa',
  order: 48,
  title: 'Vestido de Ballet con Tutú',
  subtitle: 'Malla rosa pastel con escote corazón y mangas de tul, moño central, tutú vaporoso en capas, medias crema y zapatillas con cintas',
  emoji: '🩰',
  category: 'roblox-ropa',
  difficulty: 'Intermedio',
  durationMinutes: 22,
  materials: ROBLOX_OUTFIT_MATERIALS,
  coverImage: `./images/dibujo/roblox/${SLUG}-paso-30.webp`,
  stepImages: Array.from({ length: 30 }, (_, i) => `./images/dibujo/roblox/${SLUG}-paso-${i + 1}.webp`),
  steps: [
    {
      title: 'Cabeza del maniquí y eje central',
      instruction:
        'Dibujá con lápiz celeste suave el bloque redondeado de la cabeza sin rostro, su arco superior y la línea de eje vertical que atraviesa la malla hasta el tutú.',
      tip: 'Ese eje garantiza que el escote corazón y el moño de la cintura queden perfectamente alineados.',
      action: 'suave'
    },
    {
      title: 'Corpiño de la malla y alitas de tul',
      instruction:
        'Armá el trapecio entallado de la malla de ballet y agregá dos óvalos punteados pequeños sobre los hombros para proyectar las manguitas voladas de tul.',
      tip: 'Las alitas inclinadas hacia arriba aportan al instante esa sensación liviana de bailarina.',
      action: 'suave'
    },
    {
      title: 'Óvalo amplio del tutú y moño',
      instruction:
        'Trazá un gran óvalo horizontal alrededor de la cadera para el vuelo abierto del tutú y reservá arriba en el medio un rectángulo punteado para el moño de raso.',
      tip: 'El tutú se abre mucho más hacia los costados que hacia abajo: así flota sobre las piernas.',
      action: 'suave'
    },
    {
      title: 'Brazos articulados del maniquí y manos',
      instruction:
        'Bajá dos cápsulas delgadas desde las manguitas de tul hasta los círculos de las manos C blancas ligeramente abiertas hacia los lados.',
      tip: 'Dejar los brazos despejados destaca toda la forma del cuerpo de la bailarina.',
      action: 'suave'
    },
    {
      title: 'Piernas Roblox cubiertas con medias',
      instruction:
        'Prolongá los dos bloques rectos de las piernas Roblox debajo del tutú hasta los tobillos donde se atarán las cintas cruzadas.',
      tip: 'Conservá los bordes limpios de las rodillas para mantener la proporción típica del avatar.',
      action: 'suave'
    },
    {
      title: 'Zapatillas de ballet y sombra',
      instruction:
        'Cerrá la base con dos bloques bajitos redondeados para las puntas de ballet y ubicá debajo la elipse punteada suave de la sombra en el suelo.',
      tip: 'Asegurate de que las zapatillas apoyen planas y firmes dentro del mismo óvalo.',
      action: 'suave'
    },
    {
      title: 'Contorno liso de la cabeza',
      instruction:
        'Con grafito definí el contorno completo de la cabeza redondeada del maniquí manteniendo líneas suaves y parejas en toda la vuelta.',
      tip: 'La pureza de la cabeza blanca combina hermoso con la delicadeza del tul.',
      action: 'normal'
    },
    {
      title: 'Malla con escote corazón y breteles',
      instruction:
        'Dibujá el cuello blanco, los dos breteles planos sobre los hombros, el escote corazón fruncido suave al centro y los costados entallados de la malla.',
      tip: 'Hacé tres arruguitas diminutas en el centro del escote para mostrar el frunce del corpiño.',
      action: 'normal'
    },
    {
      title: 'Manguitas voladas de tul',
      instruction:
        'Armá las dos manguitas rizadas saliendo de los breteles con bordes ondulados muy finos y pliegues radiales abiertos hacia afuera.',
      tip: 'Dejá algunas ondas más chiquitas que otras para imitar la tela traslúcida.',
      action: 'normal'
    },
    {
      title: 'Cinturilla y moño de raso central',
      instruction:
        'Definí la cinta horizontal que abraza la cintura y dibujá en el frente el moño chiquito con lazos suaves, nudo central y dos puntas cortadas en V.',
      tip: 'Mantené el moño proporcionado y coqueto para que no tape la abertura del tutú.',
      action: 'normal'
    },
    {
      title: 'Capas vaporosas del tutú',
      instruction:
        'Trazá las ondas superpuestas de tul formando dos o tres capas escalonadas, con líneas radiales finitas que nacen desde la cintura y caen abiertas en abanico.',
      tip: 'Desfasar las ondas de la capa superior respecto de la inferior crea profundidad de inmediato.',
      action: 'normal'
    },
    {
      title: 'Antebrazo y mano izquierda',
      instruction:
        'Dibujá el brazo izquierdo blanco del maniquí con las uniones sutiles de la articulación y la mano C saliendo justo debajo del borde izquierdo del tutú.',
      tip: 'Dejá el tul semitransparente pasando por delante del inicio de la muñeca.',
      action: 'normal'
    },
    {
      title: 'Antebrazo y mano derecha',
      instruction:
        'Completá el brazo derecho inclinado apenas hacia afuera con su anilla de muñeca y la mano C blanca apoyada frente al borde del tutú.',
      tip: 'Respetar esa superposición hace que la falda parezca realmente envolver la figura.',
      action: 'normal'
    },
    {
      title: 'Bloques de piernas en medias opacas',
      instruction:
        'Trazá los lados firmes de las dos piernas Roblox cubiertas con medias lisas hasta las zapatillas insinuando apenas el pliegue de cada rodilla.',
      tip: 'Con pocas líneas interiores las medias opacas se ven suaves y elegantes.',
      action: 'normal'
    },
    {
      title: 'Zapatilla izquierda con cintas cruzadas',
      instruction:
        'Bocetá la puntera redonda de satén, el empeine alto y dos tiras de cinta que se cruzan en X subiendo por el tobillo hasta un moñito lateral.',
      tip: 'Acompañá con una curva suave la redondez de la pierna al envolver las cintas.',
      action: 'normal'
    },
    {
      title: 'Zapatilla derecha, moño y sombra',
      instruction:
        'Repetí la zapatilla derecha de ballet con sus cintas cruzadas y moñito atado hacia afuera, cerrando el contorno sutil de la sombra en el suelo.',
      tip: 'Mantené las dos X de las cintas alineadas a una altura similar en ambas piernas.',
      action: 'normal'
    },
    {
      title: 'Entintado del contorno de la cabeza',
      instruction:
        'Con microfibra negra pasá en limpio el perímetro liso de la cabeza cuidando las esquinas superiores suaves.',
      tip: 'Usá una presión ligera y continua para armonizar con el estilo etéreo del ballet.',
      action: 'firme'
    },
    {
      title: 'Entintado de malla, alitas y moño',
      instruction:
        'Repasá los breteles, el escote corazón fruncido, las manguitas rizadas de tul, la cinturilla y el moño de raso del centro.',
      tip: 'Apenas rozá el papel en los pliegues internos del tul para que siga viéndose liviano.',
      action: 'firme'
    },
    {
      title: 'Entintado de las capas del tutú',
      instruction:
        'Entintá el borde ondulado inferior del tutú y las curvas del segundo nivel dejando las líneas internas radiales mucho más suaves o apenas insinuadas.',
      tip: 'Evitar tinta pesada en el interior conserva la magia translúcida del tul pastel.',
      action: 'firme'
    },
    {
      title: 'Entintado de brazo y mano izquierda',
      instruction:
        'Pasá en limpio el brazo izquierdo blanco, la raya del codo, la muñeca y la curva suave de la mano C izquierda.',
      tip: 'Frená el contorno exactamente donde el brazo entra bajo la falda de tul.',
      action: 'firme'
    },
    {
      title: 'Entintado de brazo y mano derecha',
      instruction:
        'Entintá el antebrazo derecho, su articulación, la muñeca y el contorno prolijo de la mano C derecha frente al tutú.',
      tip: 'Mantené la misma fineza de línea en ambos brazos para equilibrar la figura.',
      action: 'firme'
    },
    {
      title: 'Entintado de pierna y zapatilla izquierda',
      instruction:
        'Remarcá las aristas de la pierna izquierda, el contorno limpio de las cintas cruzadas, el moñito lateral y la zapatilla de satén izquierda.',
      tip: 'Hacé el cruce superior de la cinta en limpio sobre la parte de atrás.',
      action: 'firme'
    },
    {
      title: 'Entintado de pierna y zapatilla derecha',
      instruction:
        'Cerrá la tinta repasando la pierna derecha completa, las cintas entrecruzadas con su moño exterior y la base pareja de la zapatilla derecha.',
      tip: 'Asegurá un trazo continuo en la suela para anclar bien la bailarina.',
      action: 'firme'
    },
    {
      title: 'Limpieza de guías celestes y grafito',
      instruction:
        'Con la goma blanca borrá todas las guías celestes y los restos de lápiz hasta dejar el vestido de ballet limpio sobre el papel crema.',
      tip: 'Pasá la goma muy suave en la zona ancha del tutú para cuidar las ondas finas.',
      action: 'goma'
    },
    {
      title: 'Sombra sutil en cabeza y brazos',
      instruction:
        'Aplicá un gris lavanda muy clarito en los bordes sombreados de la cabeza blanca, bajo el cuello y en las caras internas de ambos brazos y manos C.',
      tip: 'Dejá que la luz blanca del papel brille limpia en la frente y los antebrazos.',
      action: 'color'
    },
    {
      title: 'Malla rosa pastel y alitas de tul',
      instruction:
        'Pintá el corpiño en rosa pálido suave reforzando apenas bajo el escote y los lados, y tocá las manguitas de tul con un velado rosa casi transparente.',
      tip: 'Usar trazos finos y cruzados bien livianos imita la suavidad del tejido elástico.',
      action: 'color'
    },
    {
      title: 'Tutú en capas rosa rubor y marfil',
      instruction:
        'Coloreá el tutú con un degradado suave de rosa rubor cerca de la cintura hacia marfil clarito en los vuelos exteriores, marcando cada pliegue del tul.',
      tip: 'Destacá apenas el moño de la cintura en un rosa un poquito más cálido.',
      action: 'color'
    },
    {
      title: 'Medias opacas color crema',
      instruction:
        'Rellená ambas piernas con crema muy pálido dejando apenas una sombrita cálida gris bajo el borde del tutú y en la cara interior de la rodilla.',
      tip: 'Esa diferencia sutil distingue las medias crema de la cabeza blanca del maniquí.',
      action: 'color'
    },
    {
      title: 'Zapatilla izquierda de satén rosa',
      instruction:
        'Pintá la zapatilla izquierda, sus cintas cruzadas y el moño lateral en rosa rubor pastel dejando un toque de luz en la puntera satinada.',
      tip: 'Sombreá apenas debajo de cada cinta para dar sensación de relieve sobre la media.',
      action: 'color'
    },
    {
      title: 'Zapatilla derecha y sombra final',
      instruction:
        'Completá la zapatilla derecha con su brillo satinado y cintas rosas, y cerrá el conjunto con una sombra ovalada de grafito bien suave debajo de los pies.',
      tip: 'La delicadeza de los tonos rosa y marfil logra un look de ballet súper clásico.',
      action: 'color'
    }
  ],
  strokes: []
};
