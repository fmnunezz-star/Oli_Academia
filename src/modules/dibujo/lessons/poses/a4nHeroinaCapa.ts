import type { DrawingLesson } from '../../types';

const ANIME_MATERIALS = [
  'Lápiz celeste o HB suave',
  'Lápiz 2B y goma blanca',
  'Microfibra o marcador negro fino',
  'Lápices o marcadores de colores'
];

const SLUG = 'heroina-capa-viento';

/** Lección A4n: Heroína con Capa al Viento (promovida desde A4-10 · 30 micro-pasos) */
export const A4N_LESSON: DrawingLesson = {
  id: 'anime-heroina-capa-viento',
  code: 'A4n',
  levelId: 'nivel-anime-cuerpo',
  order: 68,
  title: 'Heroína con Capa al Viento',
  subtitle: 'Pose valiente manos en la cintura con capa roja coral flotando y botas',
  emoji: '🦸‍♀️',
  category: 'anime-cuerpo',
  difficulty: 'Intermedio',
  durationMinutes: 25,
  materials: ANIME_MATERIALS,
  coverImage: `./images/dibujo/anime/${SLUG}-paso-30.webp`,
  stepImages: Array.from({ length: 30 }, (_, i) => `./images/dibujo/anime/${SLUG}-paso-${i + 1}.webp`),
  steps: [
    // --- FASE 1: Guías suaves (1..6) ---
    {
      title: 'Círculo del cráneo, eje y línea de ojos',
      instruction:
        'Con lápiz celeste suave dibujá el óvalo del cráneo centrado arriba, bajá un eje vertical derecho por toda la postura y sumá la curva suave donde van a apoyarse los ojos.',
      tip: 'Dejá bastante espacio hacia la derecha de la hoja porque ahí va a flamear la capa ancha al viento.',
      action: 'suave'
    },
    {
      title: 'Mandíbula, ojos, cejas, sonrisa y melena',
      instruction:
        'Trazá las mejillas hasta el mentón firme, ubicá dos óvalos parejos para los ojos, las cejas decididas, el puntito de la nariz, la sonrisa y un arco amplio para la melena.',
      tip: 'Mantené las dos mitades de la cara bien simétricas: la mirada frontal refuerza el gesto valiente.',
      action: 'suave'
    },
    {
      title: 'Cuello, hombros, torso y trapecio de la falda',
      instruction:
        'Bajá dos líneas cortas para el cuello, cruzá la barra horizontal de los hombros con sus bolitas guía, armá el bloque de la cintura y abrí el trapecio de la falda.',
      tip: 'Alineá los hombros bien derechos y simétricos para transmitir seguridad desde el primer esquema.',
      action: 'suave'
    },
    {
      title: 'Brazos en la cintura con codos y puños',
      instruction:
        'Sacá ambos brazos hacia afuera formando dos triángulos simétricos: marcá las bolitas de los codos y llevá los antebrazos hacia las caderas con óvalos para los puños.',
      tip: 'Usá el ángulo de los codos como referencia: mientras más abiertos, más heroica se ve la pose en jarra.',
      action: 'suave'
    },
    {
      title: 'Piernas abiertas, articulaciones y base',
      instruction:
        'Bajá las piernas separadas desde la falda con bolitas en caderas, rodillas y tobillos, cerrá cada pie con un óvalo firme y trazá una línea horizontal de suelo.',
      tip: 'Apoyar ambos pies a la misma altura le da a la heroína una postura estable, lista para despegar.',
      action: 'suave'
    },
    {
      title: 'Vuelo de la capa, broche y sombra guía',
      instruction:
        'Ubicá el circulito del broche cerca del hombro izquierdo, sacá la gran curva superior de la capa hacia la derecha, dibujá el borde ondulado inferior y sugerí el óvalo de sombra.',
      tip: 'Imaginá que sopla una ráfaga pareja de izquierda a derecha para que todas las ondas acompañen esa dirección.',
      action: 'suave'
    },

    // --- FASE 2: Boceto a lápiz normal (7..16) ---
    {
      title: 'Contorno de la cara, orejas, nariz y sonrisa',
      instruction:
        'Con lápiz 2B definí las mejillas redondeadas hacia el mentón, las orejitas apenas asomadas a los costados, el cuello corto, la nariz sutil y la sonrisa tranquila.',
      tip: 'Apretá suave en la nariz y la sonrisa: en el estilo anime esos rasgos pequeños se ven más frescos.',
      action: 'normal'
    },
    {
      title: 'Ojos grandes, iris, pestañas y cejas',
      instruction:
        'Dibujá los arcos gruesos de las pestañas superiores, los óvalos de ambos iris con sus reflejos circulares y las cejas apenas inclinadas hacia el centro con aire decidido.',
      tip: 'Chequeá que las dos pupilas miren exactamente al frente para sostener la expresión confiada.',
      action: 'normal'
    },
    {
      title: 'Flequillo y mechones frontales',
      instruction:
        'Bajá mechones puntiagudos desde la parte alta de la frente alternando largos distintos para enmarcar las cejas y dejar que los ojos se luzcan con claridad.',
      tip: 'Separar las puntas del flequillo en grupos de distinto ancho evita que el corte se vea rígido.',
      action: 'normal'
    },
    {
      title: 'Corona del pelo y puntas al viento',
      instruction:
        'Completá el contorno superior redondeado de la cabeza, las ondas de los costados que caen hasta la capa y los mechones sueltos de la derecha levantados por la brisa.',
      tip: 'Estirá hacia afuera las puntas del lado derecho para que el pelo combine con el movimiento de la capa.',
      action: 'normal'
    },
    {
      title: 'Broche redondo y capa sobre los hombros',
      instruction:
        'Marcá el broche circular con doble borde junto al cuello, dibujá los pliegues curvos que abrazan la garganta y cubrí ambos hombros con la tela caída de la capa.',
      tip: 'Hacé converger las arrugas cortas hacia el broche: así parece que el botón sostiene todo el peso.',
      action: 'normal'
    },
    {
      title: 'Mangas cortas, brazos y manos en la cintura',
      instruction:
        'Definí los puños de las mangas cortas, la curva firme de bíceps y antebrazos y los dedos cerrados en puños apoyados cómodamente sobre los costados de la cintura.',
      tip: 'Escondé parte de los nudillos detrás de la tela del cinturón para integrar bien las manos con el torso.',
      action: 'normal'
    },
    {
      title: 'Túnica superior, franjas y cinturón',
      instruction:
        'Armá el escote en V, las dos franjas verticales que bajan desde la clavícula hasta la cintura, el cinturón horizontal ancho y la hebilla rectangular con sus bordes dobles.',
      tip: 'Curvá apenas el cinturón hacia abajo al centro para acompañar el volumen real de la cintura.',
      action: 'normal'
    },
    {
      title: 'Falda acampanada, bordes y tablas',
      instruction:
        'Prolongá las franjas verticales abriéndolas en el panel delantero, dibujá las aletas laterales con su borde inferior y asomá las tablas oscuras por las aberturas.',
      tip: 'Sumá un par de rayitas diagonales livianas sobre la tela clara para sugerir tensión sin recargarla.',
      action: 'normal'
    },
    {
      title: 'Capa desplegada y pliegues al viento',
      instruction:
        'Llevá la línea superior en un barrido largo hasta la punta derecha, cerrá el vuelo inferior con ondas amplias, marcá el trozo que cae detrás de la falda y trazá dos pliegues internos.',
      tip: 'Dejá que el canto interno detrás del brazo izquierdo sea más angosto para sugerir profundidad.',
      action: 'normal'
    },
    {
      title: 'Calzas oscuras y botas altas con cordones',
      instruction:
        'Trazá el contorno firme de las calzas marcando apenas las rodillas y construí las botas altas con doblez superior, moños, cordones cruzados en equis y suelas bajas.',
      tip: 'Dibujá los cruces de los cordones de abajo hacia arriba siguiendo el eje inclinado de cada pantorrilla.',
      action: 'normal'
    },

    // --- FASE 3: Entintado firme (17..23) ---
    {
      title: 'Entintado de rostro, ojos y sonrisa',
      instruction:
        'Con microfibra negra pasá primero los párpados superiores con más grosor, delineá el iris y las cejas, y cerrá el contorno de la cara, cuello y sonrisa con un trazo continuo.',
      tip: 'Apoyá el codo en la mesa y girá la hoja si te queda más cómodo para lograr el mentón bien parejo.',
      action: 'firme'
    },
    {
      title: 'Entintado de la melena y puntas dinámicas',
      instruction:
        'Entintá el flequillo con puntas finas, la curva lisa de la corona y los mechones que vuelan a la derecha, cuidando que cada terminación afine el trazo.',
      tip: 'Levantá la microfibra rápido al final de cada mechón para sacar puntas livianas y expresivas.',
      action: 'firme'
    },
    {
      title: 'Entintado del broche y la capa flotante',
      instruction:
        'Delineá el broche circular, los pliegues que salen del cuello y toda la silueta ondulada de la capa desde el hombro hasta la punta derecha y la caída trasera.',
      tip: 'Un solo trazo largo y seguro en el lomo de la capa la hace lucir tensa y llena de energía.',
      action: 'firme'
    },
    {
      title: 'Entintado de mangas, brazos y manos',
      instruction:
        'Pasá en limpio las mangas cortas con su banda del borde, los ángulos decididos de los codos y los pequeños contornos curvos de los puños apoyados en la cadera.',
      tip: 'No remarques demasiado las rayitas entre los dedos: con líneas cortitas ya se entienden los puños.',
      action: 'firme'
    },
    {
      title: 'Entintado de túnica, cinturón y hebilla',
      instruction:
        'Entintá el escote en V, las franjas dobles verticales dejando el centro hueco, las dos tiras del cinturón y el rectángulo doble de la hebilla.',
      tip: 'Respetá la separación fina entre las líneas de cada franja para que después entre limpio el color azul.',
      action: 'firme'
    },
    {
      title: 'Entintado de la falda y sus tablas',
      instruction:
        'Delineá el ruedo de la túnica con sus bordes dobles, las aberturas laterales donde aparecen las tablas y las pequeñas líneas de doblez sobre la tela.',
      tip: 'Usá un trazo algo más fino en las arrugas internas para que no compitan con el contorno exterior.',
      action: 'firme'
    },
    {
      title: 'Entintado de calzas, cordones y botas',
      instruction:
        'Terminá el entintado con las calzas, los dobleces de cada bota, los lazos superiores, todos los cordones entrecruzados y el contorno limpio de las suelas.',
      tip: 'Dejá respirar los cruces blancos de los cordones sin mancharlos: ese detalle levanta toda la ilustración.',
      action: 'firme'
    },

    // --- FASE 4: Limpieza con goma (24) ---
    {
      title: 'Limpieza de guías celestes y boceto',
      instruction:
        'Esperá un minuto a que seque bien la tinta negra y pasá la goma blanca con movimientos suaves hasta borrar por completo las guías celestes y los restos de grafito.',
      tip: 'Sostené la hoja con la otra mano mientras borrás cerca de la capa para evitar arrugas o pliegues.',
      action: 'goma'
    },

    // --- FASE 5: Color final (25..30) ---
    {
      title: 'Piel cálida, rubor, brazos y ojos ámbar',
      instruction:
        'Pintá la cara, cuello, orejas y ambos brazos con un tono piel claro, sumá sombra suave bajo el mentón, rubor leve en las mejillas y rellená los iris en degradé ámbar.',
      tip: 'Dejá sin pintar la parte blanca de los ojos y los brillitos redondos de cada iris para conservar la vida.',
      action: 'color'
    },
    {
      title: 'Pelo azul oscuro con brillo y sombras',
      instruction:
        'Aplicá un gris azulado oscuro sobre toda la melena, reservá un reflejo más claro curvo en la parte superior y profundizá las sombras entre los mechones bajos y el cuello.',
      tip: 'Seguí siempre el sentido de crecimiento de cada mechón al colorear para evitar rayas cruzadas.',
      action: 'color'
    },
    {
      title: 'Túnica crema, cinturón, calzas y botas',
      instruction:
        'Coloreá la túnica en crema cálido con franjas azul pizarra, tablas oscuras y cinturón marrón con hebilla dorada; completá las calzas gris oscuro y las botas de cuero marrón.',
      tip: 'Pintá los bordes de las franjas con punta fina y oscurecé apenas la base de las suelas y bajo la falda.',
      action: 'color'
    },
    {
      title: 'Base plana rojo coral y broche dorado',
      instruction:
        'Cubrí toda la capa desplegada —incluyendo hombros, interior tras el brazo izquierdo y punta trasera— con un tono rojo coral parejo, y pintá el broche en amarillo dorado.',
      tip: 'No busques todavía los volúmenes: una primera capa pareja y prolija facilita muchísimo el sombreado.',
      action: 'color'
    },
    {
      title: 'Sombras profundas y pliegues de la capa',
      instruction:
        'Oscurecé la cara interna de la capa con un rojo terracota más profundo, marcá sombras suaves bajo el cuello, los pliegues largos y detrás de la falda para darle volumen real.',
      tip: 'Dejá el lomo superior y la curva más saliente en coral luminoso para resaltar el golpe de viento.',
      action: 'color'
    },
    {
      title: 'Sombra en el suelo y acabado final',
      instruction:
        'Pintá un óvalo suave gris beige debajo de ambas botas para apoyar firme a la heroína sobre el piso y revisá que los contornos negros se vean nítidos y sin manchas.',
      tip: 'Agrandá el óvalo apenas hacia los costados de cada suela para equilibrar toda la silueta con la capa.',
      action: 'color'
    }
  ],
  strokes: []
};
