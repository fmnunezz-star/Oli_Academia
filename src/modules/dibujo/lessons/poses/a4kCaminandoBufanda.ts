import type { DrawingLesson } from '../../types';

const ANIME_MATERIALS = [
  'Lápiz celeste o HB suave',
  'Lápiz 2B y goma blanca',
  'Microfibra o marcador negro fino',
  'Lápices o marcadores de colores'
];

const SLUG = 'caminando-bufanda';

/** Lección A4k: Caminando con Bufanda (promovida desde A4-7 · 30 micro-pasos) */
export const A4K_LESSON: DrawingLesson = {
  id: 'anime-caminando-bufanda',
  code: 'A4k',
  levelId: 'nivel-anime-cuerpo',
  order: 65,
  title: 'Caminando con Bufanda',
  subtitle: 'Pose otoñal caminando con suéter crema, pollera escocesa y bufanda al viento',
  emoji: '🧣',
  category: 'anime-cuerpo',
  difficulty: 'Intermedio',
  durationMinutes: 24,
  materials: ANIME_MATERIALS,
  coverImage: `./images/dibujo/anime/${SLUG}-paso-30.webp`,
  stepImages: Array.from({ length: 30 }, (_, i) => `./images/dibujo/anime/${SLUG}-paso-${i + 1}.webp`),
  steps: [
    // --- FASE 1: Guías suaves (1..6) ---
    {
      title: 'Círculo de la cabeza y ejes guía',
      instruction:
        'Con lápiz celeste suave trazá el óvalo del cráneo arriba al centro de la hoja, el eje vertical apenas girado hacia la izquierda y la curva horizontal de los ojos.',
      tip: 'Dejá bastante aire hacia abajo porque el cuerpo completo en movimiento ocupa unas cinco cabezas y media.',
      action: 'suave'
    },
    {
      title: 'Mandíbula, ojos, oreja y corona',
      instruction:
        'Sumá la curva suave de las mejillas hacia el mentón, los óvalos de los ojos, cejas, boca, el arquito de la oreja derecha y el contorno amplio de la cabellera.',
      tip: 'Desplazá el eje de la nariz y la sonrisa apenas a la izquierda para darle un giro de tres cuartos dulce.',
      action: 'suave'
    },
    {
      title: 'Cuello, bufanda y vuelo de las puntas',
      instruction:
        'Bajá dos líneas cortas para el cuello, rodealo con un óvalo ancho para la bufanda y dibujá el recorrido de la caída frontal y la cola que flamea hacia la derecha.',
      tip: 'Curvá bien la cola trasera hacia arriba y afuera para que se sienta la brisa fresca de otoño.',
      action: 'suave'
    },
    {
      title: 'Torso del suéter y hombros',
      instruction:
        'Trazá la línea inclinada de los hombros con sus dos bolitas guía, bajá los costados del suéter en un bloque suave y cerralo con un ruedo apenas curvo.',
      tip: 'Mantené el bloque del suéter un poco holgado: así después el abrigo se ve calentito y natural.',
      action: 'suave'
    },
    {
      title: 'Brazos articulados y manos guía',
      instruction:
        'Armá ambos brazos con líneas y bolitas en los codos y muñecas: el izquierdo cae relajado hacia adelante con óvalo de mano abierta y el derecho sube doblado hasta la bufanda.',
      tip: 'El contraste entre un brazo estirado y otro flexionado hace que la caminata se vea súper espontánea.',
      action: 'suave'
    },
    {
      title: 'Pollera acampanada y piernas caminando',
      instruction:
        'Dibujá el trapecio abierto de la pollera, bajá las dos piernas en paso alternado con bolitas en rodillas y tobillos, y encerrá cada pie en un óvalo sobre una base diagonal.',
      tip: 'Incliná apenas hacia arriba el talón trasero: ese detalle solo transmite al instante que está dando un paso.',
      action: 'suave'
    },

    // --- FASE 2: Boceto a lápiz normal (7..16) ---
    {
      title: 'Contorno de la cara, mentón y oreja',
      instruction:
        'Con lápiz 2B repasá las mejillas redondeadas que convergen en un mentón delicado y cerrá la oreja derecha con su curvita interna.',
      tip: 'Suavizá la curva de la mejilla izquierda para respetar la perspectiva sutil de tres cuartos.',
      action: 'normal'
    },
    {
      title: 'Ojos expresivos, cejas, nariz y sonrisa',
      instruction:
        'Bocetá los dos ojos grandes con pestañas superiores arqueadas, iris ovalados y brillos internos; luego añadí las cejas finas, el puntito de la nariz y la sonrisa.',
      tip: 'Asegurate de que ambos iris miren hacia adelante y queden alineados sobre la misma altura.',
      action: 'normal'
    },
    {
      title: 'Flequillo sobre la frente y hebilla',
      instruction:
        'Dibujá los mechones sueltos del flequillo cayendo con distintos grosores sobre la frente y encajá la hebilla rectangular inclinada sobre el costado derecho.',
      tip: 'Intercalá puntitas cortas y largas en el flequillo para evitar que parezca una línea rígida.',
      action: 'normal'
    },
    {
      title: 'Melena ondulada y puntas al costado',
      instruction:
        'Definí el volumen superior de la coronilla y bajá las ondas suaves de ambos costados curvando las puntas hacia adentro y afuera alrededor de la bufanda.',
      tip: 'Despegá el borde del pelo un poquito por fuera del círculo celeste para darle cuerpo y movimiento.',
      action: 'normal'
    },
    {
      title: 'Bufanda abrigada, nudo y flecos al viento',
      instruction:
        'Bocetá las vueltas blandas de la bufanda abrazando el cuello, la tira delantera que cae recta y la punta trasera doblándose al viento con todos sus flecos separados.',
      tip: 'Variá apenas el largo y la dirección de cada fleco para que se sientan livianos y despeinados.',
      action: 'normal'
    },
    {
      title: 'Brazo levantado y mano sosteniendo la bufanda',
      instruction:
        'Dibujá la manga doblada del lado derecho con su puño acanalado, los pliegues en el codo y los dedos cerrados suavemente sobre el borde de la bufanda.',
      tip: 'Apoyá los nudillos en escalera suave para que la mano agarrada se vea cómoda y delicada.',
      action: 'normal'
    },
    {
      title: 'Suéter crema, hombros, pliegues y ruedo acanalado',
      instruction:
        'Trazá el cuerpo ancho del suéter con líneas simples de caída junto al pecho y a la cintura, y rematá el borde inferior con rayitas verticales del tejido.',
      tip: 'No recargues de arrugas: dos o tres trazos largos bastan para sugerir la lana gruesa.',
      action: 'normal'
    },
    {
      title: 'Brazo extendido, puño y mano abierta',
      instruction:
        'Del lado izquierdo bocetá la manga estirada hacia abajo con su puño tejido y los cinco dedos largos y relajados de la mano acompañando el balanceo.',
      tip: 'Curvá el meñique y el anular apenas más hacia adentro para lograr una postura de mano natural.',
      action: 'normal'
    },
    {
      title: 'Pollera escocesa plisada y borde ondulado',
      instruction:
        'Definí la cintura debajo del suéter, abrí los laterales de la pollera y marcá las tablas verticales hacia el ruedo ondulado que acompaña el movimiento.',
      tip: 'Incliná cada tabla hacia el centro de la cintura como rayos suaves para que el vuelo quede real.',
      action: 'normal'
    },
    {
      title: 'Piernas, medias largas y mocasines marrones',
      instruction:
        'Terminá el boceto dibujando los muslos con una marca chiquita en la rodilla, las medias altas justo debajo de ella y ambos mocasines con su tirita y suela.',
      tip: 'Mantené el empeine y la suela del zapato trasero bien inclinados siguiendo la dirección del paso.',
      action: 'normal'
    },

    // --- FASE 3: Entintado firme (17..23) ---
    {
      title: 'Entintado de ojos, cejas, nariz y boca',
      instruction:
        'Con microfibra negra firme delineá primero las pestañas superiores, el contorno de cada iris respetando los brillos blancos, las cejas, la nariz y la sonrisa.',
      tip: 'Engrosá apenas la curva de arriba del ojo para potenciar la dulzura de la mirada anime.',
      action: 'firme'
    },
    {
      title: 'Entintado de rostro, flequillo y hebilla',
      instruction:
        'Pasá en limpio la línea de las mejillas y el mentón, el borde de la oreja, cada mechón del flequillo y la hebilla rectangular inclinada.',
      tip: 'Soltá la presión de la microfibra al llegar a las puntas del flequillo para afinarlas con elegancia.',
      action: 'firme'
    },
    {
      title: 'Entintado de la melena ondulada',
      instruction:
        'Delineá la silueta exterior de la coronilla y todas las ondas laterales del cabello con trazos continuos y seguros.',
      tip: 'Girá un poco la hoja cuando necesites acompañar las curvas largas sin que te tiemble el pulso.',
      action: 'firme'
    },
    {
      title: 'Entintado de la bufanda, flecos y mano cercana',
      instruction:
        'Repasá en negro los pliegues principales de la bufanda, ambas tiras con sus flecos sueltos y la mano derecha sosteniendo el pliegue delantero.',
      tip: 'Dejá una mínima separación entre los dedos para que el agarre quede claro y no se empaste.',
      action: 'firme'
    },
    {
      title: 'Entintado del suéter, mangas y mano abierta',
      instruction:
        'Entintá el contorno del suéter, el ruedo acanalado, ambas mangas con sus puños tejidos y los deditos abiertos de la mano izquierda.',
      tip: 'Hacé las líneas de pliegue interiores más finas que el borde externo para dar jerarquía al dibujo.',
      action: 'firme'
    },
    {
      title: 'Entintado de la pollera y sus pliegues',
      instruction:
        'Marcá con pulso firme el vuelo lateral, las tablas verticales y el ruedo ondulado de la pollera manteniendo el interior bien limpio para los cuadros de color.',
      tip: 'Evitá entintar las rayas del estampado escocés: después van a lucir mucho más lindas pintadas en color.',
      action: 'firme'
    },
    {
      title: 'Entintado de piernas, medias y mocasines',
      instruction:
        'Cerrá la fase de tinta pasando en limpio los muslos, el borde superior de las medias largas y todos los detalles de los dos mocasines con su suela.',
      tip: 'Esperá unos segundos antes de pasar la goma para no arrastrar la tinta fresca sobre el papel.',
      action: 'firme'
    },

    // --- FASE 4: Limpieza con goma (24) ---
    {
      title: 'Limpieza de guías celestes y grafito',
      instruction:
        'Borrá suavemente todas las líneas celestes y los restos de lápiz 2B hasta dejar únicamente el dibujo entintado puro y limpio sobre la hoja.',
      tip: 'Sostené el papel con la otra mano y borrá en una sola dirección para no arrugar ni lastimar el grano.',
      action: 'goma'
    },

    // --- FASE 5: Color y sombras (25..30) ---
    {
      title: 'Piel, rubor, ojos ámbar, manos y piernas',
      instruction:
        'Pintá la cara, la oreja, ambas manos y los muslos con tono piel cálido, sumá rubor rosado con rayitas suaves en las mejillas y coloreá los iris en ámbar dorado.',
      tip: 'Respetá el blanco del papel en la esclerótica y en los brillitos de las pupilas para conservar la frescura.',
      action: 'color'
    },
    {
      title: 'Base plana del cabello castaño y hebilla',
      instruction:
        'Rellená toda la melena con una capa pareja de castaño cobrizo suave y pintá la hebilla lateral con un beige claro uniforme.',
      tip: 'Aplicá el color siguiendo la dirección de los mechones para que no queden marcas cruzadas.',
      action: 'color'
    },
    {
      title: 'Luces, mechas y sombras del cabello',
      instruction:
        'Oscurecé las zonas internas detrás de la cara, el flequillo y las puntas inferiores del cabello, y sumá reflejos más cálidos en la parte alta y en la hebilla.',
      tip: 'Dejá una corona de luz bien sutil en lo alto para resaltar la textura brillante del pelo anime.',
      action: 'color'
    },
    {
      title: 'Suéter crema y pollera escocesa bordó',
      instruction:
        'Coloreá el suéter en tono crema con sombras tibias bajo la bufanda y los brazos; luego pintá la pollera bordó alternando franjas finas claras y oscuras sobre cada tabla.',
      tip: 'Hacé que los cuadros horizontales sigan el pequeño saltito de cada pliegue para que parezca tela doblada real.',
      action: 'color'
    },
    {
      title: 'Bufanda mostaza, medias oscuras y mocasines',
      instruction:
        'Sumá el color mostaza cálido en toda la bufanda con sus flecos, rellená las medias altas en marrón oscuro y pintá los mocasines en cuero caramelo con suela sombreada.',
      tip: 'Reservá un toque de luz en la punta de cada zapato para dar sensación de cuero liso y volumen.',
      action: 'color'
    },
    {
      title: 'Sombra suave en el piso y toque final',
      instruction:
        'Agregá una sombra ovalada muy suave en beige bajo los dos zapatos para apoyar la caminata en el suelo y revisá que todas las líneas luzcan prolijas.',
      tip: '¡Listo! La sombra proyectada en el piso conecta ambos pies y termina de darle vida y movimiento a tu personaje.',
      action: 'color'
    }
  ],
  strokes: []
};
