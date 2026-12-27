import type { DrawingLesson } from '../../types';

const ANIME_MATERIALS = [
  'Lápiz celeste o HB suave',
  'Lápiz 2B y goma blanca',
  'Microfibra o marcador negro fino',
  'Lápices o marcadores de colores'
];

const SLUG = 'corriendo-mochila';

/** Lección A4e: Corriendo con Mochila (promovida desde A4-1 · 30 micro-pasos) */
export const A4E_LESSON: DrawingLesson = {
  id: 'anime-corriendo-mochila',
  code: 'A4e',
  levelId: 'nivel-anime-cuerpo',
  order: 59,
  title: 'Corriendo con Mochila',
  subtitle: 'Cuerpo entero corriendo alegre con pollera al vuelo y mochila amarilla',
  emoji: '🎒',
  category: 'anime-cuerpo',
  difficulty: 'Intermedio',
  durationMinutes: 24,
  materials: ANIME_MATERIALS,
  coverImage: `./images/dibujo/anime/${SLUG}-paso-30.webp`,
  stepImages: Array.from({ length: 30 }, (_, i) => `./images/dibujo/anime/${SLUG}-paso-${i + 1}.webp`),
  steps: [
    // --- FASE 1: Guías suaves (1..6) ---
    {
      title: 'Cabeza ovalada y ejes de giro',
      instruction:
        'Con lápiz celeste suave trazá el óvalo de la cabeza en la zona alta, la cruz curva en tres cuartos mirando a la derecha y la línea inclinada de los ojos.',
      tip: 'Dejá bastante aire abajo para que entren cómodos el cuerpo entero, las piernas en carrera y la sombra.',
      action: 'suave'
    },
    {
      title: 'Línea de acción y torso',
      instruction:
        'Bajá una curva suave punteada que marque la inclinación hacia adelante, dibujá el cuello cortito, las bolitas de los hombros y el trapecio de la camisa hasta la cintura.',
      tip: 'Inclinar el tronco hacia adelante es el secreto para que la pose se sienta viva y con verdadero impulso.',
      action: 'suave'
    },
    {
      title: 'Brazos en carrera con bolitas',
      instruction:
        'Trazá el brazo de atrás estirado hacia abajo y el brazo de adelante flexionado hacia arriba, marcando las bolitas de los codos y dos óvalos para los puños.',
      tip: 'Los brazos siempre acompañan opuestos a las piernas: mientras uno avanza doblado, el otro se va hacia atrás.',
      action: 'suave'
    },
    {
      title: 'Cono al vuelo de la pollera',
      instruction:
        'Desde la cintura abrí una campana más ancha hacia la izquierda para la pollera flotando al correr, y sumá tres líneas punteadas siguiendo el movimiento de los pliegues.',
      tip: 'Desplazar el vuelo de la tela hacia atrás da sensación inmediata de velocidad y brisa.',
      action: 'suave'
    },
    {
      title: 'Zancada, rodillas y zapatillas',
      instruction:
        'Ubicá las bolitas de caderas y rodillas: una pierna doblada hacia atrás con la zapatilla levantada y la otra extendida al frente con el pie inclinado listo para pisar.',
      tip: 'Separar bien las dos zapatillas en altura evita que la carrera se vea rígida o pegada al piso.',
      action: 'suave'
    },
    {
      title: 'Mochila, coleta y rasgos guía',
      instruction:
        'Encajá el volumen de la mochila detrás de los hombros, el gomín con el arco de la coleta al viento, los óvalos de ojos, oreja y boca, y la elipse de sombra en el suelo.',
      tip: 'Todavía no aprietes el lápiz: si todas las piezas funcionan juntas ahora, el resto sale súper fácil.',
      action: 'suave'
    },

    // --- FASE 2: Boceto a lápiz (7..16) ---
    {
      title: 'Ojos grandes y pestañas',
      instruction:
        'Con lápiz 2B bocetá ambos ojos grandes sobre la línea guía: marcá la curva gruesa de las pestañas superiores, los iris ovalados y los huequitos para los brillos.',
      tip: 'El ojo derecho va apenitas más angosto por la vista en tres cuartos; así la cabeza gana volumen real.',
      action: 'normal'
    },
    {
      title: 'Rostro alegre, nariz y oreja',
      instruction:
        'Dibujá las cejas levantadas, el puntito mínimo de la nariz, la sonrisa bien abierta con la curvita de la lengua, el contorno dulce del mentón y la oreja izquierda.',
      tip: 'Subir un poco las cejas y redondear las mejillas contagia al instante la alegría de salir corriendo.',
      action: 'normal'
    },
    {
      title: 'Flequillo y mechones laterales',
      instruction:
        'Trazá el flequillo en mechones afilados cayendo sobre la frente sin tapar los ojos, y los mechones laterales curvados abrazando las mejillas hacia adelante.',
      tip: 'Alterná mechones anchos y finitos para que el pelo no quede parejo como un peine.',
      action: 'normal'
    },
    {
      title: 'Coronilla y coleta al viento',
      instruction:
        'Cerrá la parte alta de la cabeza por fuera del círculo guía, marcá la colita atada bien arriba y sacá mechones largos que ondean hacia la izquierda con puntas vivas.',
      tip: 'Acompañá cada curva de la coleta con el mismo impulso de la línea de acción para multiplicar el movimiento.',
      action: 'normal'
    },
    {
      title: 'Cuello, camisa escolar y moño',
      instruction:
        'Definí el cuello, el cuello blanco en punta de la camisa, el moño azul con su nudo central y dos cintas dobladas, más la caída floja de la blusa hasta la cintura.',
      tip: 'Sumá un par de rayitas cortas cerca del ruedo para sugerir la tela fruncida dentro de la pretina.',
      action: 'normal'
    },
    {
      title: 'Mangas cortas, brazos y puños',
      instruction:
        'Bocetá las dos mangas cortas siguiendo el movimiento de los hombros, los contornos finos de cada brazo y ambos puños cerrados con las curvas suaves de los dedos.',
      tip: 'En el puño delantero se ven los nudillos doblados; en el trasero dejá asomar apenitas el pulgar.',
      action: 'normal'
    },
    {
      title: 'Mochila escolar y correas',
      instruction:
        'Dibujá la mochila rectangular redondeada sobre la espalda con su tapa curva y manija superior, más las dos correas abrazando los hombros y la hebilla rectangular.',
      tip: 'Curvá las correas pegadas al pecho para que la mochila se sienta apoyada de verdad sobre el cuerpo.',
      action: 'normal'
    },
    {
      title: 'Pollera plisada en movimiento',
      instruction:
        'Marcá la pretina curva y bajá cada tabla de la pollera abriéndose hacia la izquierda en abanico, cerrando el borde inferior con escalones suaves y dinámicos.',
      tip: 'Las tablas del frente caen casi derechas mientras las de atrás se estiran bien en diagonal por la corrida.',
      action: 'normal'
    },
    {
      title: 'Piernas ágiles y medias cortas',
      instruction:
        'Trazá la pierna trasera flexionada y la pierna delantera firme hacia abajo, suavizando las rodillas y cerrando la curva del borde superior de cada media blanca.',
      tip: 'Curvá apenitas el elástico de las medias alrededor de la pantorrilla para marcar el volumen redondo de la pierna.',
      action: 'normal'
    },
    {
      title: 'Zapatillas deportivas y cordones',
      instruction:
        'Completá el boceto con las dos zapatillas: puntera curva, suela con rayitas de agarre, talón firme y los moños prolijos de los cordones atados sobre el empeine.',
      tip: 'En la suela delantera se ven más rayas porque el pie está inclinado mostrando la base al espectador.',
      action: 'normal'
    },

    // --- FASE 3: Entintado firme (17..23) ---
    {
      title: 'Entintar ojos y expresión',
      instruction:
        'Con microfibra negra pasá en limpio las pestañas, los bordes de los iris respetando los brillos en blanco, las cejas, el puntito de la nariz y la sonrisa abierta.',
      tip: 'Engrosá apenas la línea de las pestañas superiores para darle fuerza y frescura a la mirada.',
      action: 'firme'
    },
    {
      title: 'Entintar mejillas, mentón y oreja',
      instruction:
        'Delineá de un solo trazo continuo la curva de las mejillas y el mentón, más el contorno de la oreja izquierda con sus dos rayitas internas.',
      tip: 'Apoyá la mano con soltura y mové la muñeca en arco para que el contorno quede limpio sin serruchos.',
      action: 'firme'
    },
    {
      title: 'Entintar flequillo, coronilla y coleta',
      instruction:
        'Pasá en limpio todo el cabello: primero los mechones del flequillo y los laterales, y después la coronilla, el gomín y cada punta suelta de la coleta al viento.',
      tip: 'Afiná la presión al llegar al final de cada mechón para conseguir puntas livianas estilo anime.',
      action: 'firme'
    },
    {
      title: 'Entintar camisa, moño y brazos',
      instruction:
        'Entintá el cuello, el moño escolar con sus cintas, los bordes de la camisa, las mangas cortas y los brazos con ambos puños cerrados.',
      tip: 'Frená tu trazo justo antes de cruzar las correas de la mochila para no superponer líneas.',
      action: 'firme'
    },
    {
      title: 'Entintar mochila y correas',
      instruction:
        'Delineá la forma estructurada de la mochila, la tapa redondeada, las costuras de los costados, ambas correas firmes y la hebilla rectangular.',
      tip: 'Un trazo firme y prolijo en las esquinas redondeadas hace que la mochila se note resistente y bien armada.',
      action: 'firme'
    },
    {
      title: 'Entintar pollera plisada',
      instruction:
        'Pasá a tinta la pretina y cada tabla de la pollera desde arriba hacia el ruedo escalonado, marcando con nitidez los bordes que se abren al correr.',
      tip: 'Alterná líneas largas de borde con pliegues interiores un poquito más finos para que la tela respire.',
      action: 'firme'
    },
    {
      title: 'Entintar piernas, medias y zapatillas',
      instruction:
        'Terminá el entintado recorriendo ambas piernas, el borde de las medias y todos los detalles de las zapatillas: punteras, cordones en moño y suelas.',
      tip: 'Dejá que la tinta se seque unos segundos antes de pasar la goma para evitar cualquier manchón.',
      action: 'firme'
    },

    // --- FASE 4: Limpieza (24) ---
    {
      title: 'Borrar guías y grafito',
      instruction:
        'Con la goma blanca limpia borrá suavemente todas las guías celestes y el boceto en lápiz 2B hasta dejar únicamente el dibujo en tinta negra pura.',
      tip: 'Sostené la hoja plana con la otra mano y borrá en una sola dirección para no doblar el papel.',
      action: 'goma'
    },

    // --- FASE 5: Color final (25..30) ---
    {
      title: 'Piel, rubor, boca e iris oliva',
      instruction:
        'Pintá con tonos durazno claros la cara, oreja, cuello, brazos, manos y piernas. Sumá rubor suave en las mejillas, rosa cálido en la boca e iris verde oliva dejando brillos blancos.',
      tip: 'Reservá siempre la parte blanca de los ojos y los brillos chiquitos sin pintar para que la mirada resplandezca.',
      action: 'color'
    },
    {
      title: 'Base pareja del cabello castaño',
      instruction:
        'Cubrí todo el pelo —coronilla, flequillo, mechones laterales y coleta— con una capa pareja y lisa de marrón castaño medio respetando los bordes de tinta.',
      tip: 'Pintá acompañando la dirección de cada mechón para que la base quede uniforme y prolija.',
      action: 'color'
    },
    {
      title: 'Luces y sombras en el cabello',
      instruction:
        'Oscurecé la parte baja de la coleta, la nuca y debajo del flequillo con marrón más profundo, y dejá franjas cálidas iluminadas arriba de la cabeza.',
      tip: 'Dejar la luz concentrada en forma de arco sobre la coronilla aporta volumen y brillo sedoso.',
      action: 'color'
    },
    {
      title: 'Pollera celeste, uniforme y zapatillas',
      instruction:
        'Coloreá la pollera en azul celeste con sombras en el interior de los pliegues, el moño azul marino, la camisa y medias con sombreado suave, y las zapatillas rojas con puntera y suela grises.',
      tip: 'Sombreados suaves bajo las tablas hacen que la pollera parezca girar realmente en el aire.',
      action: 'color'
    },
    {
      title: 'Mochila amarilla y correas',
      instruction:
        'Pintá la mochila escolar y sus dos correas de amarillo dorado luminoso, agregando ocre cálido en los costados, bajo la tapa y alrededor de la hebilla.',
      tip: 'Ese toque de ocre suave convierte una caja amarilla plana en una mochila con cuerpo y relieve.',
      action: 'color'
    },
    {
      title: 'Sombra en el piso y toque final',
      instruction:
        'Agregá una elipse suave beige claro debajo de los pies para mostrar que está despegando del suelo en plena carrera, y repasá cualquier borde que necesite contraste.',
      tip: '¡Felicitaciones! Mantener la sombra separada de la zapatilla trasera acentúa el salto alegre de la corrida.',
      action: 'color'
    }
  ],
  strokes: []
};
