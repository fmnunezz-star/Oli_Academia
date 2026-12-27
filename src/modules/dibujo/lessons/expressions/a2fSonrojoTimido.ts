import type { DrawingLesson } from '../../types';

const ANIME_MATERIALS = [
  'Lápiz celeste o HB suave',
  'Lápiz 2B y goma blanca',
  'Microfibra o marcador negro fino',
  'Lápices o marcadores de colores'
];

const SLUG = 'sonrojo-timido';

/** Lección A2f: Sonrojo Tímido (promovida desde A2-3 · 30 micro-pasos) */
export const A2F_LESSON: DrawingLesson = {
  id: 'anime-sonrojo-timido',
  code: 'A2f',
  levelId: 'nivel-anime-expresiones',
  order: 41,
  title: 'Sonrojo Tímido',
  subtitle: 'Mirada dulce y tímida con mejillas sonrojadas y ondas color lila',
  emoji: '😳',
  category: 'anime-expresiones',
  difficulty: 'Base',
  durationMinutes: 18,
  materials: ANIME_MATERIALS,
  coverImage: `./images/dibujo/anime/${SLUG}-paso-30.webp`,
  stepImages: Array.from({ length: 30 }, (_, i) => `./images/dibujo/anime/${SLUG}-paso-${i + 1}.webp`),
  steps: [
    {
      title: 'Círculo base del cráneo',
      instruction:
        'Con lápiz celeste bien liviano trazá un círculo apenas ovalado en la zona superior central de la hoja.',
      tip: 'Apoyá la mano suave y girá el brazo: un trazo flojito siempre es más fácil de corregir y borrar.',
      action: 'suave'
    },
    {
      title: 'Eje central y guías de ojos y cejas',
      instruction:
        'Dividí el círculo con una línea vertical bien derecha que baje hasta el pecho, y sumá dos curvas horizontales: una para los ojos y otra más arriba para las cejas.',
      tip: 'El eje vertical es tu brújula de simetría para que los dos lados de la cara queden espejados.',
      action: 'suave'
    },
    {
      title: 'Óvalos guía de los ojos y cejas tímidas',
      instruction:
        'Ubicá dos óvalos iguales apoyados sobre la línea media dejando espacio en el centro, y trazá arriba dos cejitas inclinadas hacia abajo en los extremos externos.',
      tip: 'Esas cejas levemente caídas hacia afuera ya transmiten dulzura y timidez antes de dibujar un solo detalle.',
      action: 'suave'
    },
    {
      title: 'Guía de mejillas, mentón y orejas',
      instruction:
        'Desde los costados del círculo bajá con curvas redondeadas formando las mejillas hasta el mentón cortito, y agregá dos arcos chiquitos a los lados para las orejas.',
      tip: 'Hacé las mejillas mullidas y el mentón delicado para conservar el aire tierno del personaje.',
      action: 'suave'
    },
    {
      title: 'Ejes de nariz, sonrisa y volumen ondulado',
      instruction:
        'Marcá una rayita vertical chiquita para la nariz, una curva muy sutil para la sonrisa, la cúpula amplia del pelo con ondas laterales y un circulito para la hebilla de perla.',
      tip: 'Dejá bastante aire arriba del cráneo: el cabello con ondas necesita volumen para verse esponjoso y natural.',
      action: 'suave'
    },
    {
      title: 'Cuello, escote redondo y hombros',
      instruction:
        'Bajá dos curvas suaves para el cuello, dibujá la doble banda del escote redondo del suéter y extendé la caída pareja de los dos hombros.',
      tip: '¡Genial, Oli! Ya tenés todo el mapa celeste completo listo para pasar al boceto con grafito.',
      action: 'suave'
    },
    {
      title: 'Boceto de mejillas y mentón',
      instruction:
        'Con lápiz grafito repasá suavemente el contorno limpio de las mejillas y el mentón redondeado siguiendo la curva inferior de tu guía.',
      tip: 'Intentá dibujar cada cachete en un solo trazo continuo para que la línea salga serena y pareja.',
      action: 'normal'
    },
    {
      title: 'Orejas delicadas y líneas del cuello',
      instruction:
        'Bocetá las dos orejas asomando entre el pelo con sus curvitas internas, sumá los bordes del cuello y marcá las dos rayitas suaves de las clavículas.',
      tip: 'La oreja derecha queda un poquito más descubierta por el peinado recogido con la hebilla.',
      action: 'normal'
    },
    {
      title: 'Párpados y pestañas superiores',
      instruction:
        'Dibujá los arcos superiores bien marcados de ambos ojos con una colita externa chiquita, e insinuá apenas el párpado inferior y los pliegues.',
      tip: 'Engrosá apenas la pestaña de arriba: ese contraste le da mucha expresividad a la mirada tímida.',
      action: 'normal'
    },
    {
      title: 'Iris grandes, pupilas y brillos',
      instruction:
        'Trazá dentro de cada ojo el círculo grande del iris, la pupila central redondeada y las burbujitas blancas de brillo en la parte superior.',
      tip: 'Dejá los brillos bien limpios desde el boceto: son los que hacen que la mirada parezca húmeda y brillante.',
      action: 'normal'
    },
    {
      title: 'Cejas expresivas, naricita y sonrisa',
      instruction:
        'Definí las cejas suaves inclinadas hacia los costados, el puntito corto de la nariz sobre el eje central y la sonrisita tímida con dos curvas delicadas.',
      tip: 'Separar apenas los dos trazos del centro de la sonrisa vuelve la expresión mucho más dulce y ligera.',
      action: 'normal'
    },
    {
      title: 'Flequillo inclinado sobre la frente',
      instruction:
        'Bocetá los mechones del flequillo peinados hacia un costado, dejando asomar un poquito de frente y cruzando suavemente por delante de las cejas.',
      tip: 'Alterná mechones anchos con puntitas finas para que el flequillo se mueva con gracia.',
      action: 'normal'
    },
    {
      title: 'Coronilla, trenza lateral y hebilla de perla',
      instruction:
        'Cerrá la cúpula superior del cabello con líneas curvas de brillo, armá el mechón retorcido en el costado derecho y dibujá la hebilla metálica con su perla redonda.',
      tip: 'La perla pequeña funciona como punto focal simpático y ordena la caída del costado recogido.',
      action: 'normal'
    },
    {
      title: 'Ondas largas y rulos laterales',
      instruction:
        'Desplegá todos los mechones ondulados que caen a ambos lados del rostro, curvando las puntas hacia adentro y hacia afuera con soltura.',
      tip: 'Seguí un ritmo en forma de "S" suave en cada mechón: así las ondas lucen elásticas y no rígidas.',
      action: 'normal'
    },
    {
      title: 'Cuello tejido acanalado',
      instruction:
        'Dibujá el borde curvo del escote redondo del suéter y marcá todas las rayitas cortas verticales que simulan el punto elástico tejido.',
      tip: 'Incliná las rayitas acompañando la curva del cuello para que se sienta el volumen cilíndrico.',
      action: 'normal'
    },
    {
      title: 'Hombros y pliegues del suéter',
      instruction:
        'Completá el boceto trazando los hombros redondeados, el contorno exterior de las mangas y las dos diagonales suaves de pliegues bajo las axilas.',
      tip: '¡Impecable! Ya tenés todo el dibujo armado en grafito antes de empezar el entintado.',
      action: 'normal'
    },
    {
      title: 'Entintado firme de ojos y pestañas',
      instruction:
        'Con microfibra negra definí con trazo seguro las pestañas gruesas superiores, el borde inferior, los iris, las pupilas y las burbujitas de brillo.',
      tip: 'Respirá hondo antes de trazar los arcos de las pestañas para mantener un grosor limpio y simétrico.',
      action: 'firme'
    },
    {
      title: 'Entintado de cejas, nariz y sonrisa',
      instruction:
        'Pasá a tinta negra las cejas tímidas, la rayita mínima de la nariz y la sonrisa suave respetando su delicadeza original.',
      tip: 'Con la punta bien finita lográs que la expresión quede tierna y sin trazos pesados.',
      action: 'firme'
    },
    {
      title: 'Entintado de rostro, orejas y cuello',
      instruction:
        'Delineá de manera continua el óvalo de las mejillas y el mentón, las curvitas de ambas orejas, las paredes del cuello y las marcas de clavícula.',
      tip: 'Si girás apenas la hoja para seguir la curva del mentón, la línea sale muchísimo más pareja.',
      action: 'firme'
    },
    {
      title: 'Entintado del flequillo frontal',
      instruction:
        'Repasá cada mechón del flequillo con trazos ágiles que se afinen hacia la punta, cuidando dónde se cruza sobre las cejas.',
      tip: 'Levantá rápido la microfibra al terminar cada punta para lograr ese acabado afilado estilo anime.',
      action: 'firme'
    },
    {
      title: 'Entintado de coronilla, trenza y hebilla',
      instruction:
        'Entintá el contorno superior redondeado de la cabeza, las ondas de la trenza recogida a la derecha, el palito de la hebilla y el circulito limpio de la perla.',
      tip: 'Mantené las líneas interiores de brillo un poquito más delgadas que el borde exterior del pelo.',
      action: 'firme'
    },
    {
      title: 'Entintado de ondas y puntas del cabello',
      instruction:
        'Definí todos los mechones largos ondulados a ambos costados y los pequeños mechones internos que descansan cerca del cuello.',
      tip: 'Acompañá el ritmo fluido de cada curva para que las puntas rizadas se vean livianas y con movimiento.',
      action: 'firme'
    },
    {
      title: 'Entintado del cuello tejido y suéter',
      instruction:
        'Terminá el entintado repasando las dos líneas del escote redondo, sus rayitas verticales del tejido elástico, los hombros y los pliegues suaves de las mangas.',
      tip: 'Dejá que la tinta se seque unos segundos antes de apoyar la mano o pasar la goma.',
      action: 'firme'
    },
    {
      title: 'Limpieza con goma blanca',
      instruction:
        'Borrá suavemente todas las guías celestes y los restos de grafito hasta dejar únicamente el dibujo limpio en tinta negra sobre el papel.',
      tip: 'Sostené la hoja firme con la otra mano y pasá la goma en un solo sentido para no arrugar el papel.',
      action: 'goma'
    },
    {
      title: 'Piel durazno, sombras y sonrojo rosado',
      instruction:
        'Pintá la cara, las orejas y el cuello con durazno claro, sombreá suavemente debajo del mentón y sumá el degradé rosado con rayitas diagonales sobre mejillas y nariz.',
      tip: 'Difuminá el sonrojo desde el centro hacia afuera y dejá el blanco de los ojos bien intacto.',
      action: 'color'
    },
    {
      title: 'Ojos violeta con brillos',
      instruction:
        'Rellená ambos iris con violeta suave en la base y un tono morado más profundo en la mitad superior y el centro de la pupila, preservando las luces blancas.',
      tip: 'Dejar la parte baja del iris más luminosa crea ese efecto cristalino tan tierno del anime.',
      action: 'color'
    },
    {
      title: 'Base plana lila del cabello',
      instruction:
        'Aplicá una capa pareja de lila pastel sobre todo el flequillo, la coronilla, la trenza y las ondas largas, dejando sin pintar el circulito blanco de la perla.',
      tip: 'Pintá siguiendo la dirección de los mechones con poca presión para que el color quede bien liso.',
      action: 'color'
    },
    {
      title: 'Luces y sombras en las ondas lilas',
      instruction:
        'Sumá profundidad con violeta agrisado debajo del flequillo, detrás del cuello y en los rizos internos, y realzá la corona con franjas suaves de brillo lavanda claro.',
      tip: 'Alternar mechas claras y sombreadas es el secreto para que el pelo ondulado gane volumen real.',
      action: 'color'
    },
    {
      title: 'Hebilla perlada y cuello acanalado',
      instruction:
        'Dales vida a la hebilla con su perla luminosa y pintá únicamente la banda elástica del cuello del suéter en crema suave con delicadas sombritas junto al pelo.',
      tip: 'Separar el cuello tejido del cuerpo del suéter te ayuda a controlar el sombreado con mucha prolijidad.',
      action: 'color'
    },
    {
      title: 'Suéter crema y terminación final',
      instruction:
        'Completá el cuerpo, los hombros y las mangas del suéter en crema cálido con sombritas sutiles en los pliegues y dejá que la base se funda suavemente con el fondo.',
      tip: '¡Hermoso trabajo, Oli! El contraste entre el suéter crema cálido y las ondas lilas resalta increíble ese sonrojo tímido.',
      action: 'color'
    }
  ],
  strokes: []
};
