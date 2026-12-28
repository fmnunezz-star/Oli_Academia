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

/** Sección 6: Ropa y Outfits Anime — Lección A6f (30 micro-pasos) */
export const A6F_LESSON: DrawingLesson = {
  id: 'anime-look-invierno-bufanda',
  code: 'A6f',
  levelId: 'nivel-anime-ropa',
  order: 35,
  title: 'Look de Invierno con Bufanda y Gorro',
  subtitle: 'Suéter tejido crema con gorro y bufanda rosa, falda escocesa plisada y botitas abrigadas con corderito',
  emoji: '🧣',
  category: 'anime-ropa',
  difficulty: 'Intermedio',
  durationMinutes: 22,
  materials: ANIME_MATERIALS,
  ...animeSteps('look-invierno-bufanda'),
  steps: [
    {
      title: 'Eje central y gorro con pompón',
      instruction:
        'Con lápiz celeste suave trazá el eje vertical de simetría y ubicá arriba el óvalo redondeado del gorro con un circulito encima para el pompón.',
      tip: 'Dejá lugar abajo a la derecha para ubicar después las botitas de invierno.',
      action: 'suave'
    },
    {
      title: 'Cuello del maniquí y bufanda',
      instruction:
        'Debajo del gorro marcá el cuellito corto del maniquí y rodealo con una curva gruesa para la bufanda y su caída hacia la derecha.',
      tip: 'Hacé la bufanda bien mullida para que transmita sensación de abrigo inmediato.',
      action: 'suave'
    },
    {
      title: 'Caja amplia del suéter tejido',
      instruction:
        'Trazá un rectángulo de esquinas suaves para el cuerpo del suéter grueso bajando hasta la cadera alta.',
      tip: 'Mantené una silueta cómoda y calentita sin ajustar demasiado en la cintura.',
      action: 'suave'
    },
    {
      title: 'Mangas largas de invierno',
      instruction:
        'Desde ambos hombros bajá dos tubos rectos y suaves para las mangas largas que se cierran apenas en los puños.',
      tip: 'Comprobá que ambas mangas lleguen casi a la misma altura cerca del ruedo del suéter.',
      action: 'suave'
    },
    {
      title: 'Trapecio de la falda escocesa',
      instruction:
        'Debajo del suéter abrí un trapecio acampanado con diagonales suaves para las tablas de la falda a cuadros.',
      tip: 'Incliná apenas los costados hacia afuera para darle vuelo abrigado a la falda.',
      action: 'suave'
    },
    {
      title: 'Pedestal y guía de las botitas',
      instruction:
        'Cerrá la estructura celeste con el soporte vertical, la base circular y dos cajitas cortas a la derecha para las botitas de invierno.',
      tip: '¡Genial, Oli! Todo tu conjunto invernal ya está bien ubicado en la hoja.',
      action: 'suave'
    },
    {
      title: 'Gorro tejido rosa y pompón',
      instruction:
        'Con lápiz grafito bocetá el pompón mullido con onditas, la copa del gorro con sus trenzas suaves y el borde grueso doblado abajo.',
      tip: 'Agregá rayitas verticales curvas en el borde doblado para imitar el punto elástico.',
      action: 'normal'
    },
    {
      title: 'Bufanda envuelta alrededor del cuello',
      instruction:
        'Dibujá el cuello del maniquí asomando apenas y la bufanda gruesa envuelta en pliegues suaves alrededor de la garganta.',
      tip: 'Curvá las líneas de tejido siguiendo el giro de la tela para que se vea esponjosa.',
      action: 'normal'
    },
    {
      title: 'Punta de la bufanda con flecos',
      instruction:
        'Bajá el extremo delantero de la bufanda sobre el pecho derecho marcando sus rayas suaves, la textura tejida y los flecos sueltos abajo.',
      tip: 'Alternar un poco el largo y ángulo de cada fleco hace que se sienta real y liviano.',
      action: 'normal'
    },
    {
      title: 'Suéter crema con trenzas frontales',
      instruction:
        'Bocetá el cuerpo del suéter con dos grandes trenzas en relieve al frente y columnas verticales de punto trenzado en los costados.',
      tip: 'Dibujá cada trenza como pequeños ochos suaves repetidos de arriba hacia abajo.',
      action: 'normal'
    },
    {
      title: 'Manga izquierda tejida con puño',
      instruction:
        'Delineá la manga larga izquierda con su costura de hombro, las trenzas suaves bajando por el brazo y el puño acanalado.',
      tip: 'No hace falta marcar cada puntada: sugerir el trenzado con curvas livianas queda súper lindo.',
      action: 'normal'
    },
    {
      title: 'Manga derecha y cintura elástica',
      instruction:
        'Completá la manga derecha en espejo y dibujá la banda elástica acanalada en el borde inferior del suéter.',
      tip: 'Asegurate de que las rayitas verticales de la cintura sigan la curva del suéter.',
      action: 'normal'
    },
    {
      title: 'Tablas de la falda escocesa',
      instruction:
        'Bocetá las tablas verticales de la falda plisada en abanico y el ruedo ondulado que forman los pliegues en la base.',
      tip: 'Mantené las líneas limpias porque después los cuadros escoceses van a acompañarlas.',
      action: 'normal'
    },
    {
      title: 'Cuadrillé suave sobre la falda',
      instruction:
        'Trazá líneas finitas paralelas cruzándose sobre cada tabla siguiendo la inclinación de los pliegues para armar el estampado escocés.',
      tip: 'Curvá apenitas las líneas horizontales cerca del ruedo para respetar el vuelo de la tela.',
      action: 'normal'
    },
    {
      title: 'Pedestal de madera y base',
      instruction:
        'Bajá el palo vertical con su aro torneado y dibujá la base circular del maniquí apoyada en el piso.',
      tip: 'Fijate que el palo caiga bien alineado con el pompón del gorro arriba.',
      action: 'normal'
    },
    {
      title: 'Par de botitas con corderito',
      instruction:
        'A la derecha de la base bocetá las dos botitas cortitas de invierno con sus cañas mullidas de corderito y sus suelas redondeadas.',
      tip: 'Adelantá apenas la botita izquierda respecto a la derecha para darle volumen al par.',
      action: 'normal'
    },
    {
      title: 'Tinta en gorro y pompón',
      instruction:
        'Con microfibra negra repasá firme el contorno del gorro, las onditas del pompón y las líneas de tejido más importantes.',
      tip: 'Dejá más livianas las líneas internas del tejido para que no oscurezcan el gorro.',
      action: 'firme'
    },
    {
      title: 'Tinta en la bufanda con flecos',
      instruction:
        'Entintá los pliegues de la bufanda envuelta, el extremo colgante y cada uno de los flecos finitos de la punta.',
      tip: 'Soltá suavemente la mano al final de cada fleco para lograr puntas delicadas.',
      action: 'firme'
    },
    {
      title: 'Tinta en cuerpo del suéter tejido',
      instruction:
        'Pasá a negro firme la silueta del suéter y con trazos delgados definí las trenzas centrales y la cintura elástica.',
      tip: 'Usar línea fina en las trenzas hace que el suéter se vea suave y no rígido.',
      action: 'firme'
    },
    {
      title: 'Tinta en ambas mangas y puños',
      instruction:
        'Entintá el contorno de las dos mangas largas, sus detalles trenzados interiores y los puños acanalados en cada punta.',
      tip: 'Cuidá la unión limpia entre los hombros y la bufanda.',
      action: 'firme'
    },
    {
      title: 'Tinta en la falda plisada',
      instruction:
        'Repasá con microfibra firme todas las tablas de la falda y su ruedo curvo abajo, dejando sin tinta pesada el cuadrillé.',
      tip: 'Al no recargar el cuadrillé con negro fuerte, los colores cálidos se van a lucir muchísimo.',
      action: 'firme'
    },
    {
      title: 'Tinta en pedestal y base',
      instruction:
        'Entintá el palo torneado y la base circular de madera frenando justo antes del contorno de la botita izquierda.',
      tip: 'Mantené bien prolija la curva de apoyo en el frente.',
      action: 'firme'
    },
    {
      title: 'Tinta en ambas botitas invernales',
      instruction:
        'Terminá el entintado pasando a negro las dos botitas cortitas, sus cuellos mullidos tipo nube y las suelas gruesas.',
      tip: 'Las onditas cortitas en el borde superior dan al instante sensación de corderito tibio.',
      action: 'firme'
    },
    {
      title: 'Goma limpia sobre el conjunto',
      instruction:
        'Una vez seca la tinta, borrá suavemente toda la hoja con goma blanca hasta quitar las guías celestes y el grafito.',
      tip: '¡Qué abrigado quedó, Oli! Ahora vamos a llenarlo de tonos invierno súper acogedores.',
      action: 'goma'
    },
    {
      title: 'Madera cálida y cuello interior',
      instruction:
        'Pintá el soporte vertical y la base circular en madera miel con luz suave a la izquierda, y el cuellito en beige claro.',
      tip: 'Mantener la madera tibia une súper bien con los tonos tostados de la falda y las botas.',
      action: 'color'
    },
    {
      title: 'Gorro y bufanda rosa pastel',
      instruction:
        'Coloreá el gorro y la bufanda en rosa empolvado suave dejando en crema claro el pompón y las franjas rayadas de la bufanda.',
      tip: 'Sombreá suave entre los dobleces de la bufanda para resaltar su textura tejida.',
      action: 'color'
    },
    {
      title: 'Suéter tejido blanco crema',
      instruction:
        'Pintá el suéter completo en marfil crema cálido, sumando sombritas beige clarito alrededor de cada trenza y bajo la bufanda.',
      tip: 'Esas sombritas sutiles hacen que las trenzas de lana parezcan salir del papel.',
      action: 'color'
    },
    {
      title: 'Falda escocesa en camel y tostado',
      instruction:
        'Coloreá la falda en beige camel dibujando las rayas del cuadrillé en tonos tostado, crema y marrón suave siguiendo los pliegues.',
      tip: 'Oscurecer un poquito la cara interior de cada tabla mantiene la profundidad del plisado.',
      action: 'color'
    },
    {
      title: 'Botitas tostadas con corderito crema',
      instruction:
        'Pintá el cuerpo de las botitas en gamuza camel con suelas más oscuras y dejá los cuellos de corderito en crema suave con sombritas.',
      tip: 'El contraste entre gamuza tibia y borde claro hace que se vean súper calentitas.',
      action: 'color'
    },
    {
      title: 'Sombra en el piso y toque final',
      instruction:
        'Cerrá pintando la sombra ovalada beige bien suave debajo de la base del maniquí y ambas botitas.',
      tip: '¡Un look de invierno de película, Oli! Dan ganas de salir a pasear por la nieve.',
      action: 'color'
    }
  ],
  strokes: []
};
