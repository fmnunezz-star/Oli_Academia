import type { DrawingLesson } from '../../types';

const ANIME_MATERIALS = [
  'Lápiz celeste o HB suave',
  'Lápiz 2B y goma blanca',
  'Microfibra o marcador negro fino',
  'Lápices o marcadores de colores'
];

const SLUG = 'girando-vestido-largo';

/** Lección A4g: Girando con Vestido Largo (promovida desde A4-3 · 30 micro-pasos) */
export const A4G_LESSON: DrawingLesson = {
  id: 'anime-girando-vestido-largo',
  code: 'A4g',
  levelId: 'nivel-anime-cuerpo',
  order: 61,
  title: 'Girando con Vestido Largo',
  subtitle: 'Pose girando elegante con vestido lavanda de estrellas y pelo largo ondulado',
  emoji: '👗',
  category: 'anime-cuerpo',
  difficulty: 'Intermedio',
  durationMinutes: 24,
  materials: ANIME_MATERIALS,
  coverImage: `./images/dibujo/anime/${SLUG}-paso-30.webp`,
  stepImages: Array.from({ length: 30 }, (_, i) => `./images/dibujo/anime/${SLUG}-paso-${i + 1}.webp`),
  steps: [
    // --- FASE 1: Guías suaves (1..6) ---
    {
      title: 'Óvalo de la cabeza y ejes',
      instruction:
        'Con lápiz celeste suave trazá el óvalo de la cabeza en el tercio superior de la hoja, un eje vertical apenas inclinado y la línea horizontal de los ojos.',
      tip: 'Dejá bastante aire abajo y a los costados para que entren la falda abierta y las ondas del pelo sin apretar la hoja.',
      action: 'suave'
    },
    {
      title: 'Guías del rostro y cuello',
      instruction:
        'Dentro del óvalo ubicá dos círculos guía para los ojos, los arquitos de las cejas, la marquita de la nariz, la curva de la sonrisa, el cuello finito y el arco alto de la coronilla.',
      tip: 'Anotá el arco superior del pelo un poquito por fuera del cráneo: así ya calculás el volumen real de la melena.',
      action: 'suave'
    },
    {
      title: 'Hombros, torso y flujo del pelo',
      instruction:
        'Marcá la línea de hombros con dos bolitas articulares, bajá el trapecio del torso hasta el arco de la cintura con su eje central y trazá dos curvas sueltas a los lados para el vuelo del cabello.',
      tip: 'Imaginá que las ondas del pelo salen flotando en espejo porque el giro las empuja hacia afuera.',
      action: 'suave'
    },
    {
      title: 'Brazos extendidos y manos guía',
      instruction:
        'Desde cada hombro extendé los brazos hacia afuera y abajo con bolitas en los codos y muñecas, y cerrá cada punta con un óvalo liviano para ubicar las manos.',
      tip: 'Mantené las dos muñecas a una altura parecida: eso le da gracia y equilibrio natural al giro.',
      action: 'suave'
    },
    {
      title: 'Mangas, moño y campana de la falda',
      instruction:
        'Sumá dos óvalos para las mangas abullonadas, un óvalo chiquito en la cintura para el moño y abrí la campana ancha del vestido cerrándola con dos grandes curvas onduladas y sus ejes de pliegue.',
      tip: 'Pensá en una flor boca abajo: cuanto más abierta la campana, más rápido se siente que está girando.',
      action: 'suave'
    },
    {
      title: 'Piernas, zapatos y óvalo del piso',
      instruction:
        'Dibujá la pierna de apoyo casi recta con rodilla, tobillo y óvalo del zapato; levantá la otra hacia la derecha flexionada y encerrá la base con un óvalo suave para la sombra del piso.',
      tip: 'Chequeá que el zapato delantero apoye justo sobre el óvalo del suelo mientras el otro queda liviano en el aire.',
      action: 'suave'
    },

    // --- FASE 2: Boceto aditivo en grafito (7..16) ---
    {
      title: 'Contorno de mejillas, oreja y cuello',
      instruction:
        'Bajando la presión sobre las guías celestes, bocetá con lápiz 2B las mejillas redonditas, el mentón delicado, la orejita que asoma a la derecha, el cuello y las clavículas suaves.',
      tip: 'Hacé el contorno de la cara con una sola curva fluida de cada lado para que quede dulce y limpia.',
      action: 'normal'
    },
    {
      title: 'Ojos grandes, cejas y sonrisa',
      instruction:
        'Sobre las marcas del rostro dibujá las pestañas arqueadas, los dos iris redondos con sus brillitos circulares, las cejas finas, el puntito de la nariz y la boca abierta en una D alegre.',
      tip: 'Respetá el mismo tamaño de iris y dejá un espacio blanco fino arriba de la boca para sugerir los dientes.',
      action: 'normal'
    },
    {
      title: 'Flequillo y coronilla superior',
      instruction:
        'Trazá el borde alto del cabello superando apenitas el óvalo celeste, sumá el mechoncito suelto de la izquierda y repartí el flequillo en puntas suaves sobre la frente y entre las cejas.',
      tip: 'Alterná mechones anchos y finitos en el flequillo para evitar un corte rígido y lograr movimiento anime.',
      action: 'normal'
    },
    {
      title: 'Melena ondulada al vuelo',
      instruction:
        'Sacá las ondas largas del cabello hacia ambos costados siguiendo los arcos guía, dejando caer un mechón rizado sobre el pecho derecho y puntas livianas detrás de las mangas.',
      tip: 'Dibujá cada onda como una cinta que se afina hacia la punta: eso le da volumen y ligereza.',
      action: 'normal'
    },
    {
      title: 'Corpiño y mangas abullonadas',
      instruction:
        'Definí el escote cuadrado suave, los costados ajustados del torso con arruguitas mínimas cerca de la cintura y las dos mangas abullonadas terminadas en su puño fino.',
      tip: 'Apoyá las curvas de las mangas sobre los óvalos celestes y marcá dos o tres pliegues cortitos en los puños.',
      action: 'normal'
    },
    {
      title: 'Brazos y manos expresivas',
      instruction:
        'Conectá ambos brazos desde las mangas siguiendo las bolitas guía hasta las muñecas y dibujá los dedos largos y relajados ligeramente curvados hacia abajo.',
      tip: 'Separá primero el pulgar y después trazá los demás dedos escalonados para que las manos se vean elegantes.',
      action: 'normal'
    },
    {
      title: 'Cinturón y moño con cintas',
      instruction:
        'Envolvé la cintura con la faja horizontal, ubicá el nudo central apenas a la izquierda, armá los dos lazos inflados del moño y dejá caer ambas cintas con puntas en V.',
      tip: 'Incliná las dos cintas hacia el mismo costado que gira la falda para reforzar la sensación de movimiento.',
      action: 'normal'
    },
    {
      title: 'Falda acampanada y pliegues',
      instruction:
        'Trazá el vuelo exterior del vestido desde la cintura hasta las grandes curvas del ruedo, agregando líneas suaves de pliegues que nacen debajo del moño y de la faja.',
      tip: 'No hace falta llenar todo de rayas: unas pocas líneas largas bien elegidas muestran el peso de la tela.',
      action: 'normal'
    },
    {
      title: 'Ondas internas del ruedo',
      instruction:
        'Cerrá la parte de abajo de la falda dibujando los rulos del forro interno que asoman detrás de cada onda en los costados y en el centro.',
      tip: 'Imaginar el revés de la tela en cada curva hace que el vestido se vea tridimensional al instante.',
      action: 'normal'
    },
    {
      title: 'Piernas, medias con volados y zapatos',
      instruction:
        'Completá el boceto dibujando las dos piernas estilizadas, los puños con voladitos de las medias cortas y ambos zapatos Mary Jane con correa, hebilla y suela fina.',
      tip: 'Fijate que el zapato izquierdo apunta de frente en perspectiva y el derecho se muestra más de costado.',
      action: 'normal'
    },

    // --- FASE 3: Entintado firme progresivo (17..23) ---
    {
      title: 'Entintado de ojos y expresión',
      instruction:
        'Pasá la microfibra negra con pulso seguro por las pestañas superiores, el contorno de los iris dejando intactos los brillos blancos, las cejas, la nariz y la sonrisa.',
      tip: 'Engrosá apenas la curva superior del ojo para darle profundidad y foco a toda la mirada.',
      action: 'firme'
    },
    {
      title: 'Entintado de rostro, oreja y cuello',
      instruction:
        'Repasá con línea fina y continua el óvalo de las mejillas, el mentón, la oreja derecha, las dos líneas del cuello y las marquitas delicadas de la clavícula.',
      tip: 'Si apoyás la mano sobre un papel aparte mientras entintás, cuidás de no manchar el grafito fresco.',
      action: 'firme'
    },
    {
      title: 'Entintado completo del cabello',
      instruction:
        'Entintá el flequillo, la coronilla, el mechón sobre el pecho y todas las ondas laterales al vuelo en trazos largos, afinando la presión al llegar a cada punta.',
      tip: 'Arrancá los trazos desde la raíz hacia afuera para conseguir puntas súper prolijas y fluidas.',
      action: 'firme'
    },
    {
      title: 'Entintado de torso, mangas y manos',
      instruction:
        'Definí en negro el corpiño, las mangas abullonadas, los dos brazos extendidos y cada dedo de ambas manos con líneas suaves y parejas.',
      tip: 'En las manos usá la punta más liviana del marcador así los dedos no quedan recargados.',
      action: 'firme'
    },
    {
      title: 'Entintado del cinturón y moño',
      instruction:
        'Repasá la faja de la cintura, el nudo redondeado, los pliegues internos de los lazos y las dos cintas colgantes con sus cortes en V bien marcados.',
      tip: 'Respetá los bordes del moño por delante de la falda para que el volumen quede claramente separado.',
      action: 'firme'
    },
    {
      title: 'Entintado de la falda girando',
      instruction:
        'Entintá el vuelo exterior completo, los pliegues suaves de caída y las vueltas internas del forro en todo el ruedo ondulado del vestido.',
      tip: 'Girar apenas la hoja te ayuda a sacar las curvas largas de la falda en un solo trazo limpio.',
      action: 'firme'
    },
    {
      title: 'Entintado de piernas y zapatos',
      instruction:
        'Cerrá la tinta repasando ambas piernas, los volados ondulados de las medias blancas y todos los detalles de los zapatos Mary Jane: correas, hebilla y suelas.',
      tip: 'Revisá que cada línea de tinta quede bien unida antes de agarrar la goma blanca.',
      action: 'firme'
    },

    // --- FASE 4: Limpieza (24) ---
    {
      title: 'Limpieza con goma blanca',
      instruction:
        'Esperá unos segundos a que seque bien la tinta y borrá con suavidad todo el lápiz celeste y el grafito residual hasta dejar solo el dibujo puro en negro sobre papel crema.',
      tip: 'Pasá la goma en una sola dirección y retirá las virutas con un pincel seco para no doblar la hoja.',
      action: 'goma'
    },

    // --- FASE 5: Color progresivo (25..30) ---
    {
      title: 'Piel, rubor y ojos violetas',
      instruction:
        'Pintá con tono durazno claro la cara, la oreja, el cuello, los brazos y las piernas; sumá rubor rosado en las mejillas, el interior coral de la boca y los iris lavanda con sus brillos blancos.',
      tip: 'Apenas apoyá el color más suave debajo de los ojos y en la sombra de las rodillas para dar calidez.',
      action: 'color'
    },
    {
      title: 'Base rubia plana del cabello',
      instruction:
        'Cubrí de manera pareja todo el flequillo, la coronilla y las ondas flotantes del cabello con un rubio pastel uniforme, respetando los huecos de fondo entre los rizos.',
      tip: 'Pintá siguiendo la dirección de cada mechón para que la capa base quede lisa y prolija.',
      action: 'color'
    },
    {
      title: 'Luces y sombras del cabello rubio',
      instruction:
        'Profundizá el cabello sumando sombras miel detrás del cuello, debajo del flequillo y en las curvas internas de las ondas, dejando reflejos claros en la coronilla.',
      tip: 'Combinar tres valores cercanos de rubio genera un brillo anime súper luminoso sin recargar.',
      action: 'color'
    },
    {
      title: 'Base lavanda plana del vestido',
      instruction:
        'Aplicá un lavanda pastel parejo sobre el corpiño, las mangas abullonadas y toda la campana de la falda, dejando la faja y el moño en un blanco lila bien luminoso.',
      tip: 'Si usás marcadores, pasalos sin repasar dos veces el mismo borde para conservar la base uniforme.',
      action: 'color'
    },
    {
      title: 'Vestido estrellado, medias y zapatos',
      instruction:
        'Sumá las sombras violetas en los pliegues, el interior oscuro del ruedo y los lazos del moño; agregá estrellitas amarillo pálido sobre la falda, sombreá las medias blancas y pintá los zapatos lavanda.',
      tip: 'Los destellitos de cuatro puntas distribuidos de forma irregular hacen brillar todo el giro del vestido.',
      action: 'color'
    },
    {
      title: 'Sombra del piso y acabado final',
      instruction:
        'Terminá la ilustración agregando la sombra ovalada beige muy suave debajo de los zapatos y revisando la armonía entre las líneas cálidas, la piel y el vestido estrellado.',
      tip: '¡Felicitaciones! Ya terminaste Girando con Vestido Largo. Probá recrear esta pose con otros colores de vestido o más estrellas.',
      action: 'color'
    }
  ],
  strokes: []
};
