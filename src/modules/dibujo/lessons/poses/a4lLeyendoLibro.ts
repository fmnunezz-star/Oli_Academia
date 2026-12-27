import type { DrawingLesson } from '../../types';

const ANIME_MATERIALS = [
  'Lápiz celeste o HB suave',
  'Lápiz 2B y goma blanca',
  'Microfibra o marcador negro fino',
  'Lápices o marcadores de colores'
];

const SLUG = 'sentada-leyendo-libro';

/** Lección A4l: Sentada Leyendo un Libro (promovida desde A4-8 · 30 micro-pasos) */
export const A4L_LESSON: DrawingLesson = {
  id: 'anime-sentada-leyendo-libro',
  code: 'A4l',
  levelId: 'nivel-anime-cuerpo',
  order: 66,
  title: 'Sentada Leyendo un Libro',
  subtitle: 'Pose sentada leyendo un cuento abierto con cárdigan durazno y trenzas',
  emoji: '📖',
  category: 'anime-cuerpo',
  difficulty: 'Intermedio',
  durationMinutes: 24,
  materials: ANIME_MATERIALS,
  coverImage: `./images/dibujo/anime/${SLUG}-paso-30.webp`,
  stepImages: Array.from({ length: 30 }, (_, i) => `./images/dibujo/anime/${SLUG}-paso-${i + 1}.webp`),
  steps: [
    // --- FASE 1: Guías suaves (1..6) ---
    {
      title: 'Cabeza ovalada y cuello',
      instruction:
        'Con lápiz celeste suave dibujá el óvalo del cráneo en la parte alta del papel, extendé las curvas del mentón apenas inclinado hacia abajo y bajá dos líneas cortitas para el cuello.',
      tip: 'Dejá bastante espacio libre abajo para que entren cómodos el libro abierto, la pollera y las piernas cruzadas.',
      action: 'suave'
    },
    {
      title: 'Cruz del rostro, ojos y oreja',
      instruction:
        'Trazá el eje vertical apenas corrido a la izquierda y la curva horizontal de los ojos algo inclinada; sumá dos óvalos para la mirada, la curvita de la boca y la oreja derecha.',
      tip: 'Bajar la línea de los ojos en el centro refuerza la sensación de que está mirando concentrada hacia el cuento.',
      action: 'suave'
    },
    {
      title: 'Hombros, torso y eje central',
      instruction:
        'Ubicá dos bolitas suaves para los hombros, encerrá el tronco en un trapecio relajado hasta la cintura y bajá una línea punteada en el medio para alinear después los botones.',
      tip: 'Unos hombros apenas caídos transmiten calma y una postura cómoda de lectura.',
      action: 'suave'
    },
    {
      title: 'Brazos con codos y óvalos de manos',
      instruction:
        'Desde cada hombro trazá el brazo bajando hasta las bolitas de los codos y acercá los antebrazos hacia el regazo; cerrá ambas muñecas con dos óvalos suaves para las manos.',
      tip: 'La mano derecha queda apenitas más baja y adelantada que la izquierda por el leve giro del torso.',
      action: 'suave'
    },
    {
      title: 'Libro abierto y campana de la pollera',
      instruction:
        'Encajá el cuento abierto como una cuña inclinada sobre el regazo marcando la curva del lomo central; desde la cintura abrí una campana ancha para la pollera apoyada en las rodillas.',
      tip: 'Curvar las dos tapas hacia arriba hace que el libro se vea liviano y con páginas de verdad.',
      action: 'suave'
    },
    {
      title: 'Piernas cruzadas, zapatos, trenzas y sombra',
      instruction:
        'Trazá el cruce de ambas piernas hacia adelante, los óvalos de los zapatos, los ejes punteados donde caerán las trenzas, el arco de la coronilla y la elipse de sombra en el suelo.',
      tip: 'Asegurate de que ambos zapatos descansen sobre la misma elipse para que la pose quede bien asentada.',
      action: 'suave'
    },

    // --- FASE 2: Boceto a lápiz (7..16) ---
    {
      title: 'Contorno del rostro, oreja y cuello',
      instruction:
        'Con lápiz 2B redondeá las mejillas tiernas hasta el mentón, definí el borde interno de la oreja derecha y marcá los dos costados finos del cuello debajo de la pera.',
      tip: 'Mantené trazos livianos y curvos sin hacer ángulos duros en la mandíbula para conservar un aire dulce.',
      action: 'normal'
    },
    {
      title: 'Ojos grandes, pestañas y brillos',
      instruction:
        'Bocetá los dos ojos sobre la guía: engrosá la curva superior de las pestañas, redondeá los iris ovalados y reservá los circulitos internos para las luces y el centro.',
      tip: 'Incliná suavemente la mirada hacia la página derecha para que parezca que sigue leyendo tranquila.',
      action: 'normal'
    },
    {
      title: 'Cejas, puntito de nariz y sonrisa',
      instruction:
        'Agregá ambas cejas arqueadas bien arriba de los párpados, un puntito chiquito para la nariz y una sonrisa suave con una curvita leve en la comisura derecha.',
      tip: 'A veces un solo trazo fino basta para transmitir serenidad y alegría sin recargar la cara.',
      action: 'normal'
    },
    {
      title: 'Flequillo y mechones laterales',
      instruction:
        'Dibujá el flequillo en mechones afilados cayendo sobre la frente sin tapar los ojos, y dos mechones largos abrazando las mejillas a ambos lados del rostro.',
      tip: 'Variá el ancho de cada mechón para que el flequillo se vea suelto y natural.',
      action: 'normal'
    },
    {
      title: 'Coronilla, trenzas y moños',
      instruction:
        'Cerrá la parte alta del pelo por fuera del cráneo con un pelito suelto a la izquierda, bajá ambas trenzas en eslabones cruzados y ubicá los dos moños con sus puntas abiertas.',
      tip: 'Alternar la inclinación de cada gajo en forma de espiga le da volumen real a las trenzas.',
      action: 'normal'
    },
    {
      title: 'Cuello bebé y camisa con botones',
      instruction:
        'Definí el cuello redondeado estilo bebé de la camisa, la tira central vertical con sus tres botoncitos pequeños y dos pliegues suaves bajando hacia la cintura.',
      tip: 'Dejá una curvita limpia en cada solapa del cuello para enmarcar el mentón con prolijidad.',
      action: 'normal'
    },
    {
      title: 'Cárdigan tejido, puños y cartera',
      instruction:
        'Trazá el borde acanalado del cárdigan con rayitas cortas, sus dos botones grandes a la derecha, los pliegues en los codos y los puños tejidos ajustándose en las muñecas.',
      tip: 'Esas rayitas rítmicas en el borde y los puños comunican al instante la textura de la lana tejida.',
      action: 'normal'
    },
    {
      title: 'Ambas manos sosteniendo las hojas',
      instruction:
        'Bocetá los dedos apoyados con delicadeza sobre los bordes del cuento: la mano izquierda sujetando el margen y la derecha descansando con los dedos ligeramente curvos sobre la hoja.',
      tip: 'Dividir primero el bloque de los dedos te ayuda a ordenarlos sin que queden rígidos.',
      action: 'normal'
    },
    {
      title: 'Cuento abierto, lomo y tapas',
      instruction:
        'Definí las hojas curvadas hacia el centro, el espesor de varias páginas apiladas en los costados y la tapa dura finita que asoma por debajo formando el lomo redondeado.',
      tip: 'Seguir una misma curva en el borde superior e inferior de las páginas evita que el libro se vea chueco.',
      action: 'normal'
    },
    {
      title: 'Pollera tableada, piernas, medias y zapatos',
      instruction:
        'Cerrá los pliegues anchos de la pollera cayendo alrededor del regazo, definí las piernas cruzadas una sobre otra, las medias hasta el tobillo y los zapatos con tira y hebilla.',
      tip: 'Respetá qué pierna pasa por delante en el cruce para que toda la base sentada se entienda de un vistazo.',
      action: 'normal'
    },

    // --- FASE 3: Entintado firme (17..23) ---
    {
      title: 'Entintado de ojos, cejas y sonrisa',
      instruction:
        'Con microfibra negra repasá firme las pestañas superiores, los contornos del iris y pupila, ambas cejas, el puntito de la nariz y la sonrisa delicada.',
      tip: 'Usá el trazo más fino en el borde inferior de los ojos y en la boca para mantener la expresión tierna.',
      action: 'firme'
    },
    {
      title: 'Contorno firme de cara, oreja y cuello',
      instruction:
        'Definí en un trazo continuo la curva de las mejillas y el mentón, el dibujo interno de la oreja derecha y las dos líneas limpias del cuello.',
      tip: 'Girá un poco el cuaderno si te resulta más cómodo lograr la curva pareja del mentón.',
      action: 'firme'
    },
    {
      title: 'Líneas definidas de pelo, trenzas y moños',
      instruction:
        'Entintá el contorno de la coronilla, el flequillo liviano, cada eslabón entrelazado de las trenzas, sus puntas sueltas y los pliegues de ambos moños.',
      tip: 'Levantá rápido la punta al terminar cada mechón para que quede afinado y con movimiento.',
      action: 'firme'
    },
    {
      title: 'Contorno de camisa y cárdigan',
      instruction:
        'Repasá en negro el cuello bebé, la cartera de la camisa con sus botoncitos, los bordes acanalados del cárdigan, sus mangas con pliegues y los puños tejidos.',
      tip: 'Pasá las líneas de la tela por detrás de las trenzas sin cortarlas nunca por encima del pelo.',
      action: 'firme'
    },
    {
      title: 'Entintado de manos y libro abierto',
      instruction:
        'Definí primero cada dedo apoyado sobre las hojas y después entintá el borde de las páginas, el grosor rayado del papel y la tapa inferior con su lomo.',
      tip: 'Dibujar las manos antes del borde del libro asegura un solapamiento limpio sin líneas montadas.',
      action: 'firme'
    },
    {
      title: 'Pliegues firmes de la pollera',
      instruction:
        'Repasá la pretina, los dobleces verticales bajo el libro y el ruedo ondulado de la pollera abriéndose hacia ambos costados sobre el suelo.',
      tip: 'Hacé el trazo de los pliegues internos apenitas más liviano que la silueta exterior para ganar profundidad.',
      action: 'firme'
    },
    {
      title: 'Piernas cruzadas, medias y zapatos en tinta',
      instruction:
        'Entintá los contornos firmes de ambas piernas, el borde suave de las medias blancas y los zapatos redondeados con sus tiras y hebillas chiquitas.',
      tip: 'Dejá secar unos segundos antes de pasar a la goma para no arrastrar la tinta fresca.',
      action: 'firme'
    },

    // --- FASE 4: Limpieza con goma (24) ---
    {
      title: 'Borrado total de guías y lápiz',
      instruction:
        'Pasá la goma blanca con movimientos largos y suaves por toda la hoja hasta quitar por completo los óvalos celestes y los trazos de grafito debajo de la tinta negra.',
      tip: 'Sostené firme el papel con la otra mano para no doblar la hoja al borrar cerca de las esquinas.',
      action: 'goma'
    },

    // --- FASE 5: Color y acabado (25..30) ---
    {
      title: 'Piel, rubor, ojos turquesa, manos y piernas',
      instruction:
        'Pintá la piel clara de cara, oreja, cuello, manos y piernas con sombras durazno suaves bajo el mentón y el flequillo; sumá rayitas de rubor e iluminá los iris en verde turquesa.',
      tip: 'Dejá siempre bien blanco el brillo de los ojos y la esclerótica para que la mirada resalte al instante.',
      action: 'color'
    },
    {
      title: 'Pelo castaño claro y trenzas sombreadas',
      instruction:
        'Coloreá la coronilla, el flequillo y ambas trenzas en castaño miel cálido, oscureciendo el interior de los cruces y dejando pequeñas luces limpias en lo alto de la cabeza.',
      tip: 'Esas franjas de brillo sutil siguen la curva del cráneo y separan las mechas sin endurecer el pelo.',
      action: 'color'
    },
    {
      title: 'Cárdigan durazno, moños y camisa blanca',
      instruction:
        'Rellená el cárdigan y los dos moños de las trenzas en rosa durazno pastel sombreado bajo las mangas y el cuello; definí la camisa blanca con sombras beige muy suaves.',
      tip: 'Repetir el tono durazno en los moños une toda la parte superior del atuendo con mucha armonía.',
      action: 'color'
    },
    {
      title: 'Pollera verde salvia, medias y zapatos',
      instruction:
        'Pintá la pollera en verde salvia suave acentuando las sombras en cada tabla, sombreado leve en las medias blancas y cuero marrón claro cálido en ambos zapatos.',
      tip: 'Combinar verde salvia frío con durazno cálido crea una paleta serena y muy acogedora.',
      action: 'color'
    },
    {
      title: 'Cuento abierto, hojas crema y tapa azulada',
      instruction:
        'Coloreá las páginas abiertas en crema marfil cálido, sombreá suavemente el grosor de las hojas laterales y pintá las tapas duras y el lomo en celeste grisáceo.',
      tip: 'Contrastar la tapa fría con las hojas cálidas ayuda a que el libro se despegue del verde de la pollera.',
      action: 'color'
    },
    {
      title: 'Sombra en el suelo y acabado final',
      instruction:
        'Agregá la sombra elíptica beige suave debajo de la pollera y ambos zapatos, suavizá el tono cálido de la línea final y revisá cada borde para darla por terminada.',
      tip: '¡Felicitaciones! Tu dibujo leyendo tranquila su cuento quedó divino y listo para mostrar.',
      action: 'color'
    }
  ],
  strokes: []
};
