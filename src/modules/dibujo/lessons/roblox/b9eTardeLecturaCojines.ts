import type { DrawingLesson } from '../../types';

const ROBLOX_DUO_MATERIALS = [
  'Lápiz celeste o HB suave',
  'Lápiz 2B y goma blanca',
  'Microfibra o marcador negro fino',
  'Lápices o marcadores de colores'
];

const SLUG = 'duo-tarde-lectura-cojines';

/** Lección B9e: Tarde de Lectura en Cojines (30 micro-pasos) */
export const B9E_LESSON: DrawingLesson = {
  id: `roblox-${SLUG}`,
  code: 'B9e',
  levelId: 'nivel-roblox-duos',
  order: 84,
  title: 'Tarde de Lectura en Cojines',
  subtitle: 'Dos amigas Roblox sentadas en almohadones pastel leyendo juntas con anteojos, suéter tejido y pilita de libros',
  emoji: '📚',
  category: 'roblox-duos',
  difficulty: 'Intermedio',
  durationMinutes: 27,
  materials: ROBLOX_DUO_MATERIALS,
  coverImage: `./images/dibujo/roblox/${SLUG}-paso-30.webp`,
  stepImages: Array.from({ length: 30 }, (_, i) => `./images/dibujo/roblox/${SLUG}-paso-${i + 1}.webp`),
  steps: [
    {
      title: 'Dos cabezas sentadas y ejes suaves',
      instruction:
        'Con lápiz celeste suave trazá las dos cabezas redondeadas juntas: la lectora izquierda apenas más alta y la amiga derecha levemente inclinada hacia el libro.',
      tip: 'Ubicar el grupo un poco más abajo en la hoja da aire al rodete alto con moño.',
      action: 'suave'
    },
    {
      title: 'Guías de ojos y anteojos redondos',
      instruction:
        'Marcá la horizontal de los ojos en cada cabeza y sumá dos círculos suaves en la amiga izquierda para reservar el lugar exacto de sus lentes.',
      tip: 'Dibujar los círculos ahora evita que las patillas se encimen luego con el pelo.',
      action: 'suave'
    },
    {
      title: 'Torsos sentados y dos cojines grandes',
      instruction:
        'Planteá los dos bloques del torso algo reclinados hacia adelante y dibujá debajo dos óvalos mullidos bien amplios que sirven de almohadones de lectura.',
      tip: 'Aplastá sutilmente la base de los cojines para que se noten apoyados sobre el piso.',
      action: 'suave'
    },
    {
      title: 'Libro abierto y libro cerrado en el cojín',
      instruction:
        'Ubicá un rectángulo en V abierta entre ambas chicas para el cuento principal, y otro más chico plano sobre el almohadón derecho para el segundo libro.',
      tip: 'Respetar la inclinación del lomo del libro abierto facilita que ambas puedan mirarlo.',
      action: 'suave'
    },
    {
      title: 'Piernas dobladas y pilita de libros',
      instruction:
        'Dibujá las piernas flexionadas al frente con los pies en medias apoyados hacia adentro y sumá abajo a la izquierda la caja chiquita de dos libros apilados.',
      tip: 'Las rodillas dobladas hacia el centro arman una escena súper tranquila y acogedora.',
      action: 'suave'
    },
    {
      title: 'Rodete con moño, bob y sombra amplia',
      instruction:
        'Marcá el rodete alto de la izquierda con mechones sueltos, el bob oscuro de la derecha y envolvé todo el conjunto con una elipse punteada de apoyo.',
      tip: 'Hacé la sombra lo bastante ancha para cubrir ambos cojines y la pilita delantera.',
      action: 'suave'
    },
    {
      title: 'Rostro con anteojos de la lectora',
      instruction:
        'Con lápiz de grafito definí las mejillas, los ojos castaños serenos, la sonrisa calma y los marcos finos redondos con su puente sobre la nariz.',
      tip: 'Apoyá los aros justo sobre la línea de los ojos sin tapar del todo las pestañas.',
      action: 'normal'
    },
    {
      title: 'Rostro curioso de la amiga derecha',
      instruction:
        'Trazá las mejillas rosadas, los ojos azul oscuro mirando hacia las páginas y una sonrisa pequeña que acompaña el momento de lectura compartida.',
      tip: 'Mover ambos iris apenas hacia la izquierda dirige la atención directo al cuento.',
      action: 'normal'
    },
    {
      title: 'Melena cobriza semirecogida con lazo',
      instruction:
        'Bocetá el rodete alto de rizos, el moño crema atado atrás con sus cintas colgando y las ondas sueltas que caen por delante del suéter tejido.',
      tip: 'Variá la dirección de los mechones para dar textura de pelo abultado y cálido.',
      action: 'normal'
    },
    {
      title: 'Bob azul oscuro con hebilla amarilla',
      instruction:
        'Dibujá el flequillo suave con algunas aberturas, las puntas curvas del corte hasta los hombros y la pequeña hebilla ovalada en amarillo pastel.',
      tip: 'Un flequillo desmechado en dos o tres mechas deja ver parte de la frente y el ojo.',
      action: 'normal'
    },
    {
      title: 'Libro abierto y manos sosteniendo tapas',
      instruction:
        'Definí las tapas gruesas del cuento celeste, el lomo con costuras, las hojas dobladas al medio y las dos manitos redondas que lo sostienen firme.',
      tip: 'Dejá todas las páginas completamente lisas y sin letras para mantener el trazo puro.',
      action: 'normal'
    },
    {
      title: 'Suéter crema trenzado',
      instruction:
        'Armá los relieves verticales tipo ochos en el suéter izquierdo junto con el cuello acanalado y las mangas mullidas detrás del libro abierto.',
      tip: 'Con pequeños arcos cruzados verticales ya sugerís toda la textura del tejido.',
      action: 'normal'
    },
    {
      title: 'Cárdigan lavanda, pollera y libro rosa',
      instruction:
        'Dibujá la remera blanca interior, el cárdigan abierto con botones, la pollera crema tableada y el librito cerrado rosa debajo de la mano izquierda de la derecha.',
      tip: 'Apoyar la palma suave sobre la tapa rosa une el cuerpo al cojín verde menta.',
      action: 'normal'
    },
    {
      title: 'Pantalones jean, piernas y medias',
      instruction:
        'Bocetá los pliegues en las rodillas del jean con botamangas dobladas a la izquierda, las piernas sentadas de la derecha y las medias rayadas junto a las rosas.',
      tip: 'Los pies sin zapatos le dan un aire casero muy tierno a la tarde de lectura.',
      action: 'normal'
    },
    {
      title: 'Cojín durazno y pilita de dos libros',
      instruction:
        'Definí las arrugas curvas del almohadón durazno donde se hunde el cuerpo y trazá con perspectiva limpia los dos libros apilados en la esquina delantera.',
      tip: 'Girar un poquitito el libro de arriba respecto al de abajo hace que la pila se vea natural.',
      action: 'normal'
    },
    {
      title: 'Cojín verde menta con volumen',
      instruction:
        'Cerrá los dobleces suaves de las esquinas y el contorno redondeado del cojín derecho bajo la pollera y el libro rosa.',
      tip: 'Usá trazos curvos que nazcan en los pliegues donde apoya el peso.',
      action: 'normal'
    },
    {
      title: 'Entintado de caritas y lentes finos',
      instruction:
        'Con microfibra negra pasá en limpio ambos mentones, los cuatro ojos, las sonrisas y los aros bien finitos de los anteojos redondos.',
      tip: 'Reducí la presión sobre los lentes para que no compitan con las pestañas oscuras.',
      action: 'firme'
    },
    {
      title: 'Entintado del rodete cobrizo y moño',
      instruction:
        'Entintá las mechas onduladas, el rodete trenzado arriba y las puntas sueltas del lazo crema levantando el pulso en cada curva.',
      tip: 'Reservá el trazo firme para la silueta externa del peinado.',
      action: 'firme'
    },
    {
      title: 'Entintado del bob oscuro y hebilla',
      instruction:
        'Repasá el flequillo suave, la hebilla amarilla lateral y el contorno redondeado del bob azul oscuro deteniéndote donde toca el hombro.',
      tip: 'Sumar unas pocas hebras largas adentro alcanza para sugerir brillo.',
      action: 'firme'
    },
    {
      title: 'Entintado de suéter y libro celeste',
      instruction:
        'Pasá en limpio las tapas, páginas, lomo y manos alrededor del cuento abierto, junto con los ochos delicados del suéter crema.',
      tip: 'Asegurate de mantener bien derecha la línea del lomo central del libro.',
      action: 'firme'
    },
    {
      title: 'Entintado de cárdigan, pollera y librito',
      instruction:
        'Entintá el cárdigan lavanda con botones, la remera blanca, las tablas crema de la pollera y el libro rosa cerrado apoyado en el cojín.',
      tip: 'Frená los pliegues del cárdigan donde el brazo apoya encima.',
      action: 'firme'
    },
    {
      title: 'Entintado de jeans, piernas y medias',
      instruction:
        'Definí en tinta los dobleces y botamangas del jean, las medias rosas lisas, las piernas derechas y las franjas de las medias pastel.',
      tip: 'Cuidá las esquinas redondeadas de los pies en medias para que queden blanditas.',
      action: 'firme'
    },
    {
      title: 'Entintado de cojines y pila de libros',
      instruction:
        'Cerrá con tinta los dos almohadones mullidos, sus arrugas de apoyo y los lomos y hojas finitas de los dos libros apilados en el piso.',
      tip: 'Verificá que la tinta esté seca antes de comenzar a limpiar el grafito.',
      action: 'firme'
    },
    {
      title: 'Borrado limpio de líneas celestes',
      instruction:
        'Con la goma blanca eliminá las guías celestes y el lápiz sobrante hasta que la escena de lectura quede clara y prolija sobre el papel crema.',
      tip: 'Repasá con cuidado alrededor de los lentes redondos para no doblar la hoja.',
      action: 'goma'
    },
    {
      title: 'Piel, rubor y miradas atentas',
      instruction:
        'Pintá la piel clara de ambos rostros, cuellos, manos y piernas sentadas, sumá rubor pastel y rellená los iris en marrón cálido y gris azulado.',
      tip: 'Conservá los brillos blancos pequeños dentro de los aros de los lentes.',
      action: 'color'
    },
    {
      title: 'Cabello cobrizo y bob azul oscuro',
      instruction:
        'Coloreá el pelo izquierdo en castaño cobrizo con lazo crema y el derecho en negro azulado suave, dando un toque manteca brillante a la hebilla lateral.',
      tip: 'Dejar reflejos más claros en la coronilla separa muy bien las dos cabezas.',
      action: 'color'
    },
    {
      title: 'Suéter tejido y cuento celeste',
      instruction:
        'Rellená el suéter en crema cálido con sombras beige suaves en los huecos del tejido y pintá la tapa del libro abierto en celeste pastel.',
      tip: 'Las hojas interiores quedan en blanco crema con un filo gris fino en el pliegue.',
      action: 'color'
    },
    {
      title: 'Cárdigan lavanda, pollera y libro rosa',
      instruction:
        'Pintá el cárdigan derecho en lavanda pastel, la pollera en crema con sombras en cada tabla y la tapa del librito cerrado en rosa suave.',
      tip: 'Mantené la remera interna luminosa para despegar la tela lavanda.',
      action: 'color'
    },
    {
      title: 'Jeans denim, cojines y medias pastel',
      instruction:
        'Coloreá los jeans en azul denim suave con luces en los muslos, las medias en rosa y franjas pastel, el cojín izquierdo en durazno y el derecho en menta.',
      tip: 'Oscurecé apenas la unión donde el peso apoya sobre los almohadones.',
      action: 'color'
    },
    {
      title: 'Pilita de libros y sombra del piso',
      instruction:
        'Terminá pintando los dos libros del suelo en gris azulado y terracota pastel, y trazá una sombra horizontal suave bajo los cojines y las medias.',
      tip: 'Esa base tranquila une cada elemento de la tarde de lectura.',
      action: 'color'
    }
  ],
  strokes: []
};
