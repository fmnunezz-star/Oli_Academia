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

/** Sección 10: Escenas y Fondos Anime — Lección A10i (promovida desde A10-9 · 30 micro-pasos) */
export const A10I_LESSON: DrawingLesson = {
  id: 'anime-habitacion-acogedora-artista',
  code: 'A10i',
  levelId: 'nivel-anime-escenas',
  order: 78,
  title: 'Habitación Acogedora de Artista',
  subtitle: 'Cuarto soleado en esquina con escritorio de acuarelas, caballete con nubes, cama con colcha patchwork y plantas',
  emoji: '🎨',
  category: 'anime-escenas',
  difficulty: 'Maestría',
  durationMinutes: 30,
  materials: ANIME_MATERIALS,
  ...animeSteps('habitacion-acogedora-artista'),
  steps: [
    {
      title: 'Rincón de paredes y techo en fuga',
      instruction:
        'Con lápiz celeste suave bajá la vertical de la esquina del cuarto un poquito a la derecha del centro y tirá diagonales hacia techo y piso en dos direcciones.',
      tip: 'Ubicar primero la esquina vertical ordena toda la habitación en segundos.',
      action: 'suave'
    },
    {
      title: 'Ventana izquierda con cortinas',
      instruction:
        'Sobre la pared izquierda dibujá un gran rectángulo en perspectiva siguiendo las líneas del techo y piso para encajar la ventana soleada.',
      tip: 'Revisá que el alféizar inferior siga la misma inclinación que el zócalo de abajo.',
      action: 'suave'
    },
    {
      title: 'Bloque inclinado del escritorio',
      instruction:
        'En el primer plano izquierdo trazá una mesa rectangular en ángulo con sus cuatro patas bajando derechas hacia el piso de madera.',
      tip: 'Hacer grande el escritorio deja espacio cómodo para todas las pinturas y pinceles.',
      action: 'suave'
    },
    {
      title: 'Caja de la cama y óvalo de la alfombra',
      instruction:
        'En la esquina derecha ubicá el bloque alargado de la cama siguiendo la fuga de la pared derecha, y delante dibujá el óvalo chato de la alfombra redonda.',
      tip: 'Fijate que el óvalo de la alfombra quede bien aplastado para apoyar plano en el suelo.',
      action: 'suave'
    },
    {
      title: 'Caballete entre escritorio y cama',
      instruction:
        'Justo en el medio, delante de la pared luminosa, trazá un trípode inclinado con un rectángulo derecho arriba para el lienzo del caballete.',
      tip: 'El caballete actúa como puente visual perfecto entre la zona de trabajo y la cama.',
      action: 'suave'
    },
    {
      title: 'Estante y marcos de la galería mural',
      instruction:
        'Completá las guías celestes ubicando los rectangulitos de los cuadros en ambas paredes, el estante chico junto al rincón y la canasta redonda bajo el escritorio.',
      tip: '¡Genial, Oli! Ya tenés tu propio estudio soñado armado con perspectiva perfecta.',
      action: 'suave'
    },
    {
      title: 'Escritorio con acuarelas y cuaderno',
      instruction:
        'Con lápiz grafito dibujá la tabla de madera del escritorio y encima: dos frascos con pinceles y lápices de colores, dos cajas abiertas de acuarelas, un trapito, un cuaderno abierto con flores y una taza.',
      tip: 'Apoyá los objetos más altos a la izquierda y dejá el centro despejado para el cuaderno abierto.',
      action: 'normal'
    },
    {
      title: 'Canasta con láminas y planta delantera',
      instruction:
        'Debajo del escritorio bocetá la canasta tejida llena de hojas de papel enrolladas y, en la esquina inferior izquierda, la maceta con una planta verde de hojas anchas.',
      tip: 'Los rollos de papel asomando le dan un toque auténtico de artista.',
      action: 'normal'
    },
    {
      title: 'Caballete con paisaje de nubes',
      instruction:
        'Entre la mesa y la cama dibujá las tres patas de madera del caballete, el travesaño horizontal y el lienzo pintado con suaves nubes pastel.',
      tip: 'Inclinar apenitas el lienzo hacia atrás apoya mucho más natural en el trípode.',
      action: 'normal'
    },
    {
      title: 'Cama acogedora con colcha patchwork',
      instruction:
        'Bocetá el respaldo y pie curvos de madera, dos almohadas esponjosas arriba y la colcha acolchada dividida en cuadritos suaves cayendo sobre el costado.',
      tip: 'Curvá las costuras de los cuadritos sobre el borde de la cama para mostrar el volumen.',
      action: 'normal'
    },
    {
      title: 'Alfombra trenzada y tablas del piso',
      instruction:
        'Dibujá los anillos concéntricos de la alfombra redonda frente a la cama y líneas diagonales suaves para las tablas largas de madera del suelo.',
      tip: 'Usá trazos livianos en las tablas para que la alfombra destaque limpia encima.',
      action: 'normal'
    },
    {
      title: 'Ventana abierta con macetas en el borde',
      instruction:
        'Detallá el marco de madera de la ventana, sus manijas, la planta colgante sostenida por cordones arriba a la derecha y las macetitas y vaso de lápices sobre el alféizar.',
      tip: 'Esa plantita colgando delante del cristal crea mucha profundidad.',
      action: 'normal'
    },
    {
      title: 'Cortinas livianas y barral superior',
      instruction:
        'Trazá el barral con perillas redondas y hacé caer la cortina izquierda atada con una cinta y la derecha cayendo con pliegues suaves hacia el rincón.',
      tip: 'Curvá los pliegues en la atadura para que la tela parezca juntarse de verdad.',
      action: 'normal'
    },
    {
      title: 'Cuadros de estrellas, flores y estante',
      instruction:
        'En la pared izquierda junto a la ventana dibujá el cuadro de estrellitas, el de flores arriba y la repisa con dos macetas chiquitas y un marco apoyado.',
      tip: 'Seguí la ligera inclinación de la pared izquierda en los bordes superiores de cada cuadro.',
      action: 'normal'
    },
    {
      title: 'Galería de la pared derecha y bocetos',
      instruction:
        'Completá la pared derecha con el cuadro floral vertical y tres marcos de lunas crecientes azules, más dos hojitas pegadas en el borde izquierdo junto a la ventana.',
      tip: 'Combinar marcos de distintos tamaños hace la galería de arte mucho más encantadora.',
      action: 'normal'
    },
    {
      title: 'Vista exterior suave por la ventana',
      instruction:
        'Terminá el boceto sugiriendo apenas la copa de árboles luminosos detrás del cristal y el zócalo recto bordeando la parte baja de las paredes.',
      tip: 'Mantener el jardín exterior muy suave hace brillar la luz de la mañana adentro.',
      action: 'normal'
    },
    {
      title: 'Tinta en escritorio y materiales de arte',
      instruction:
        'Con microfibra negra repasá firme el escritorio, los frascos con pinceles y lápices, las paletas de acuarela, el cuaderno abierto, la taza y el trapito.',
      tip: 'Usá un trazo bien fino en los floreros y lápices chiquitos para que todo se lea clarito.',
      action: 'firme'
    },
    {
      title: 'Tinta en canasta y planta del piso',
      instruction:
        'Entintá las líneas tejidas de la canasta con sus hojas enrolladas y las hojas grandes de la planta en la esquina inferior izquierda.',
      tip: 'Resaltar las hojas más cercanas al frente enmarca súper lindo el cuarto.',
      action: 'firme'
    },
    {
      title: 'Tinta en caballete y cama patchwork',
      instruction:
        'Repasá el caballete de madera (sin remarcar duro las nubes del cuadro), la cama completa, las almohadas mullidas y las costuras suaves de la colcha.',
      tip: 'Hacé las divisiones internas de la colcha más finitas que el contorno exterior.',
      action: 'firme'
    },
    {
      title: 'Tinta suave en alfombra y piso',
      instruction:
        'Entintá con trazos delicados los anillos de la alfombra redonda y líneas livianas para las tablitas de madera del piso.',
      tip: 'Evitá engrosar el piso así los muebles se apoyan livianos y firmes.',
      action: 'firme'
    },
    {
      title: 'Tinta en ventana, cortinas y plantas',
      instruction:
        'Repasá el barral, las dos cortinas, el marco de la ventana, la planta colgante y las macetitas y colores del alféizar.',
      tip: 'Cuidá los cortes donde las cortinas pasan por delante del marco de madera.',
      action: 'firme'
    },
    {
      title: 'Tinta en cuadros y repisa mural',
      instruction:
        'Entintá todos los marcos de la pared izquierda y derecha, las plantitas de la repisa y las hojitas pegadas en el extremo izquierdo.',
      tip: 'Mantené las rayitas interiores de las estrellitas y flores bien finas.',
      action: 'firme'
    },
    {
      title: 'Tinta mínima en techo y zócalos',
      instruction:
        'Terminá el entintado trazando muy suave las líneas de encuentro entre paredes y techo y el zócalo inferior, dejando el paisaje exterior sin negro.',
      tip: 'Las esquinas suaves conservan la luz cálida de la habitación.',
      action: 'firme'
    },
    {
      title: 'Goma limpia en el estudio de artista',
      instruction:
        'Esperá a que seque toda la tinta y borrá con goma blanca todas las guías celestes y líneas auxiliares de fuga.',
      tip: '¡Impresionante trabajo de perspectiva, Oli! Ahora llega la parte más divertida: dar color.',
      action: 'goma'
    },
    {
      title: 'Paredes crema, techo y luz solar',
      instruction:
        'Pintá las paredes en crema marfil cálido con sombritas apenas durazno en la esquina y bañá el cielo de la ventana en celeste luminoso con reflejos dorados.',
      tip: 'Dejar pasar haces suaves de luz sobre la pared derecha llena de vida el cuarto.',
      action: 'color'
    },
    {
      title: 'Piso miel y alfombra a rayas',
      instruction:
        'Coloreá las tablas del piso en madera miel cálida con sombreados bajo el escritorio y la cama, y alterná franjas crema y arena en la alfombra.',
      tip: 'La alfombra clara ilumina justo el centro entre los muebles oscuros.',
      action: 'color'
    },
    {
      title: 'Maderas cálidas y cortinas crema',
      instruction:
        'Pintá el escritorio, el caballete, la cama, los marcos y la ventana en madera avellana suave, y dale volumen a las cortinas en blanco crema tibio.',
      tip: 'Usar la misma familia de maderas cálidas hace que toda la pieza combine súper bien.',
      action: 'color'
    },
    {
      title: 'Colcha patchwork pastel y caballete',
      instruction:
        'Coloreá los cuadritos de la colcha alternando rosa pastel, menta, celeste, crema y durazno, y pintá el lienzo del caballete con nubecitas rosadas y cielo azul.',
      tip: 'El caballete repite los tonos suaves de la colcha y une todo el cuarto.',
      action: 'color'
    },
    {
      title: 'Materiales de arte y plantas verdes',
      instruction:
        'Pintá los frascos, los lápices multicolores, los cuadritos de acuarela, las florecitas del cuaderno y todas las hojas verdes de macetas y plantas colgantes.',
      tip: 'Esos puntitos vibrantes en las acuarelas le dan el alma creativa a tu escritorio.',
      action: 'color'
    },
    {
      title: 'Galería nocturna y brillos finales',
      instruction:
        'Terminá pintando los cuadros azules con estrellitas y lunas amarillas, los cuadros florales, la canasta con rollos blancos y los últimos reflejos de luz cálida.',
      tip: '¡El cuarto de artista más lindo del mundo, Oli! Te quedó súper acogedor e inspirador.',
      action: 'color'
    }
  ],
  strokes: []
};
