import type { DrawingLesson } from '../../types';

const ANIME_MATERIALS = [
  'Lápiz celeste o HB suave',
  'Lápiz 2B y goma blanca',
  'Microfibra o marcador negro fino',
  'Lápices o marcadores de colores'
];

const SLUG = 'guino-alegre';

/** Lección A2d: Guiño Alegre (promovida desde A2-1 · 30 micro-pasos) */
export const A2D_LESSON: DrawingLesson = {
  id: 'anime-guino-alegre',
  code: 'A2d',
  levelId: 'nivel-anime-expresiones',
  order: 39,
  title: 'Guiño Alegre',
  subtitle: 'Expresión anime con guiño cómplice, gran sonrisa y cabello coral',
  emoji: '😉',
  category: 'anime-expresiones',
  difficulty: 'Base',
  durationMinutes: 18,
  materials: ANIME_MATERIALS,
  coverImage: `./images/dibujo/anime/${SLUG}-paso-30.webp`,
  stepImages: Array.from({ length: 30 }, (_, i) => `./images/dibujo/anime/${SLUG}-paso-${i + 1}.webp`),
  steps: [
    {
      title: 'Círculo base de la cabeza',
      instruction:
        'Con lápiz celeste suave trazá un óvalo centrado y apenas más alto que ancho para encajar la parte superior de la cabeza.',
      tip: 'No aprietes la mano: esta figura liviana es el esqueleto que te ordena todo el retrato.',
      action: 'suave'
    },
    {
      title: 'Eje vertical y línea de ojos',
      instruction:
        'Dividí la cabeza al medio con un eje vertical recto hasta la altura del pecho y cruzalo con una línea de ojos suavemente curvada.',
      tip: 'Ese eje te asegura que la nariz, la boca y el moño queden bien alineados en el centro.',
      action: 'suave'
    },
    {
      title: 'Guía de ambos ojos y cejas',
      instruction:
        'Marcá a la izquierda un óvalo grande para el ojo abierto y a la derecha un arco suave para el guiño cerrado, con sus dos cejas arqueadas arriba.',
      tip: 'Fijate que el guiño quede apenas inclinado hacia afuera para transmitir alegría y picardía.',
      action: 'suave'
    },
    {
      title: 'Mandíbula, mentón y orejas',
      instruction:
        'Desde los costados del círculo bajá dos curvas simétricas hacia un mentón redondeado y sugerí las orejas a los lados con dos arcos cortos.',
      tip: 'Redondeá bien las mejillas: un contorno blando vuelve la expresión mucho más simpática.',
      action: 'suave'
    },
    {
      title: 'Nariz, sonrisa y volumen del cabello',
      instruction:
        'Anotá la rayita de la nariz, la forma en D de la sonrisa abierta, el casco amplio de la melena bob y un circulito arriba a la derecha para la hebilla.',
      tip: 'Dejá bastante aire alrededor del cráneo para que el corte bob tenga volumen y movimiento.',
      action: 'suave'
    },
    {
      title: 'Cuello, camisa, moño y hombros',
      instruction:
        'Trazá las líneas rectas del cuello, el óvalo central del moño con sus alas sugeridas, la curva del cuello de camisa y la caída de los hombros.',
      tip: '¡Impecable! Ya tenés toda la estructura celeste armada para empezar el boceto a grafito.',
      action: 'suave'
    },
    {
      title: 'Contorno del mentón y mejillas',
      instruction:
        'Con lápiz grafito definí con suavidad las curvas inferiores de las mejillas y la punta redondeada del mentón sobre la guía celeste.',
      tip: 'Mové la muñeca en un solo trazo fluido para que la mandíbula salga pareja de ambos lados.',
      action: 'normal'
    },
    {
      title: 'Orejas asomando y cuello',
      instruction:
        'Dibujá los bordes externos de las orejas, los lóbulos chiquitos junto al rostro y los dos costados verticales del cuello debajo de la pera.',
      tip: 'Recordá que gran parte de las orejas quedará escondida detrás de los mechones laterales.',
      action: 'normal'
    },
    {
      title: 'Ojo abierto y guiño cómplice',
      instruction:
        'Bocetá el párpado superior con su pestaña marcada y la curvita inferior del ojo izquierdo, y trazá el arco oscuro y las pestañitas del ojo que guiña.',
      tip: 'Engrosá un poquito la parte más alta de cada arco para destacar el gesto anime.',
      action: 'normal'
    },
    {
      title: 'Iris, pupila y brillos',
      instruction:
        'Dentro del ojo abierto dibujá el círculo grande del iris, la pupila central y las burbujas redondas de luz que quedarán blancas al pintar.',
      tip: 'Reservá esos dos brillitos limpios: le dan vida instantánea a la mirada.',
      action: 'normal'
    },
    {
      title: 'Cejas, nariz, sonrisa y rubor',
      instruction:
        'Sumá las dos cejas arqueadas, la marquita mínima de la nariz, la boca abierta con su curva superior de dientes y lengua, y las rayitas diagonales de rubor.',
      tip: 'Dibujá las rayitas de rubor bien cortas, livianas y paralelas debajo de cada ojo.',
      action: 'normal'
    },
    {
      title: 'Flequillo sobre la frente',
      instruction:
        'Trazá los mechones sueltos del flequillo cayendo en puntas hacia el centro, dejando asomar apenas los arcos de las cejas por debajo.',
      tip: 'Variá el largo y el grosor de cada punta para que el pelo se vea natural y ligero.',
      action: 'normal'
    },
    {
      title: 'Melena bob y mechones laterales',
      instruction:
        'Envolvé la cabeza con la corona redondeada y dibujá las capas del corte bob abriéndose en puntitas curvas hacia afuera a la altura del cuello.',
      tip: 'Seguí el sentido de gravedad del cabello y agregá algunos pelitos finos que se despegan.',
      action: 'normal'
    },
    {
      title: 'Hebilla con forma de estrella',
      instruction:
        'Sobre el sector derecho del flequillo ubicá la estrella de cinco puntas redondeadas y su trabita fina entrando hacia el cabello.',
      tip: 'Hacé las puntas de la estrella algo gorditas para que combine con el estilo tierno del rostro.',
      action: 'normal'
    },
    {
      title: 'Cuello de camisa y moño central',
      instruction:
        'Definí las dos solapas dobladas del cuello escolar y armá el moño con su nudo central, sus picos superiores, los lazos laterales y las dos cintas caídas.',
      tip: 'Agregá las líneas cortas de pliegue que salen del nudo para darle tela y volumen real.',
      action: 'normal'
    },
    {
      title: 'Hombros, mangas y pliegues',
      instruction:
        'Cerrá la parte inferior dibujando la caída de ambos hombros, las costuras de las mangas, la cartera central de botones y los pliegues suaves junto a las axilas.',
      tip: 'Con todo el boceto en grafito ya listo, respirá hondo antes de pasar a la microfibra.',
      action: 'normal'
    },
    {
      title: 'Entintado de ambos ojos',
      instruction:
        'Con microfibra negra repasá firme el contorno del ojo abierto, las pestañas, el iris con sus brillos y el trazo grueso del guiño derecho.',
      tip: 'Empezá por los ojos para asegurar que la expresión sea nítida antes de entintar el resto.',
      action: 'firme'
    },
    {
      title: 'Entintado de cejas, nariz, boca y rubor',
      instruction:
        'Entintá las dos cejas, la nariz chiquita, la boca sonriente con su lengua y las líneas diagonales de rubor usando una presión apenas más ligera.',
      tip: 'Las rayitas de rubor quedan mucho más delicadas si levantás rápido la punta al terminarlas.',
      action: 'firme'
    },
    {
      title: 'Entintado de rostro, orejas y cuello',
      instruction:
        'Repasá con un trazo seguro la línea curva de la mandíbula, las orejas que asoman entre los mechones y ambos costados del cuello.',
      tip: 'Si girás apenas la hoja, tu mano acompaña mejor la curva suave de las mejillas.',
      action: 'firme'
    },
    {
      title: 'Entintado del flequillo y la hebilla',
      instruction:
        'Definí con tinta firme las puntas del flequillo sobre la frente y repasá los contornos limpios de la hebilla con forma de estrella y su broche.',
      tip: 'Cortá las líneas de cabello justo donde toca la estrella para que el accesorio resalte arriba.',
      action: 'firme'
    },
    {
      title: 'Entintado de la melena bob',
      instruction:
        'Trazá con soltura la copa redondeada, los mechones internos curvos y las puntitas sueltas de toda la melena bob a ambos lados del rostro.',
      tip: 'Mantené trazos largos y continuos en los mechones externos para evitar líneas peludas.',
      action: 'firme'
    },
    {
      title: 'Entintado del cuello y el moño',
      instruction:
        'Pasá en limpio las solapas del cuello de la camisa, el nudo central, los cuatro pliegues del lazo y las puntas en ángulo de las cintas.',
      tip: 'Verificá que la tinta anterior esté bien seca antes de apoyar la mano sobre el centro.',
      action: 'firme'
    },
    {
      title: 'Entintado de hombros y camisa',
      instruction:
        'Completá el entintado repasando la silueta de los hombros, las líneas verticales de las mangas, la tira central de la camisa y los pliegues.',
      tip: 'Excelente: ya quedó el dibujo entero pasado a tinta y listo para limpiar las marcas previas.',
      action: 'firme'
    },
    {
      title: 'Limpieza con goma blanca',
      instruction:
        'Cuando la tinta esté totalmente seca, borrá despacio todas las líneas celestes y el grafito hasta dejar únicamente el dibujo limpio sobre el papel crema.',
      tip: 'Pasá la goma siempre en una sola dirección para no doblar ni marcar la hoja.',
      action: 'goma'
    },
    {
      title: 'Piel, rubor, orejas y boca',
      instruction:
        'Pintá el rostro, la frente entre el flequillo, las orejas y el cuello en tono durazno claro; agregá sombra bajo la pera, rubor rosado suave, interior oscuro en la boca y lengüita rosa.',
      tip: 'Dejá sin pintar la franja finita de los dientes superiores y la parte blanca del ojo abierto.',
      action: 'color'
    },
    {
      title: 'Iris esmeralda brillante',
      instruction:
        'Coloreá el ojo abierto con un degradado de verde esmeralda oscuro arriba y turquesa luminoso abajo, preservando intactos los círculos blancos de brillo.',
      tip: 'Oscurecer apenas la mitad superior bajo el párpado le da un efecto anime súper cristalino.',
      action: 'color'
    },
    {
      title: 'Base plana del cabello coral',
      instruction:
        'Cubrí toda la melena bob y el flequillo con una capa pareja de color coral durazno suave, dejando libres la piel de la frente y la hebilla estrella.',
      tip: 'Pintá acompañando la dirección de cada mechón para que la base quede lisa y sin rayones.',
      action: 'color'
    },
    {
      title: 'Luces y sombras del cabello',
      instruction:
        'Profundizá con coral más oscuro debajo del flequillo, junto al cuello y en las puntas internas, y sumá reflejos brillantes tipo cinta sobre la corona y el flequillo.',
      tip: 'Ese contraste de brillo claro arriba y sombra cálida abajo hace que el bob se vea voluminoso.',
      action: 'color'
    },
    {
      title: 'Hebilla estrella, moño y cuello',
      instruction:
        'Pintá la hebilla estrella y su pinza en amarillo manteca pastel, el moño escolar en turquesa con sombras verde azulado y sombreado lila suave en el cuello blanco.',
      tip: 'Apretá un poco más el lápiz turquesa cerca del nudo y debajo de los pliegues para dar relieve.',
      action: 'color'
    },
    {
      title: 'Sombras de la camisa y acabado final',
      instruction:
        'Rematá con sombras frescas muy sutiles en los pliegues de la camisa, las mangas y la cartera central, y repasá cualquier borde para que tu guiño alegre brille.',
      tip: '¡Felicitaciones, Oli! Te quedó un retrato anime súper expresivo, luminoso y lleno de chispa.',
      action: 'color'
    }
  ],
  strokes: []
};
