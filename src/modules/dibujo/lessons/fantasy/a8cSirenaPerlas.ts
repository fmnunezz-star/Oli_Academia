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

/** Sección 8: Fantasía y Magia — Lección A8c (promovida desde A8-3 · 30 micro-pasos) */
export const A8C_LESSON: DrawingLesson = {
  id: 'anime-sirena-perlas-burbujas',
  code: 'A8c',
  levelId: 'nivel-anime-fantasia',
  order: 52,
  title: 'Sirena con Perlas y Burbujas',
  subtitle: 'Sirenita sentada de cabello rosa con estrella de mar, collar de perlas, escamas pastel y burbujas',
  emoji: '🧜‍♀️',
  category: 'anime-fantasia',
  difficulty: 'Intermedio',
  durationMinutes: 24,
  materials: ANIME_MATERIALS,
  ...animeSteps('sirena-perlas-burbujas'),
  steps: [
    {
      title: 'Óvalo de cabeza y cruz girada',
      instruction:
        'Con lápiz celeste suave dibujá un óvalo redondo arriba en el centro con la cruz facial apenas girada hacia la izquierda.',
      tip: 'Ese giro chiquito hace que la sirena parezca mirar hacia donde flotan las burbujas.',
      action: 'suave'
    },
    {
      title: 'Melena larga en ondas suaves',
      instruction:
        'Rodeá la cabeza con dos grandes curvas onduladas cayendo hasta la cintura para reservar el volumen de su cabello largo de sirena.',
      tip: 'Hacé el contorno del pelo bien amplio a la derecha para equilibrar la cola de abajo.',
      action: 'suave'
    },
    {
      title: 'Torso inclinado y cintura',
      instruction:
        'Debajo del cuello trazá un torso delicado inclinado levemente hacia la izquierda con una línea curva en la cintura.',
      tip: 'Mantener hombros angostos y una curva suave en la espalda le da mucha elegancia.',
      action: 'suave'
    },
    {
      title: 'Brazos apoyados sobre el regazo',
      instruction:
        'Bajá ambos brazos paralelos desde los hombros inclinándolos hacia la izquierda con dos óvalos suaves para las manos apoyadas.',
      tip: 'Esas manos juntitas sobre la cola generan una pose serena y súper tierna.',
      action: 'suave'
    },
    {
      title: 'Gran curva "S" de la cola marina',
      instruction:
        'Trazá un óvalo ancho doblado hacia la izquierda que regresa en una curva larga hacia la derecha terminando en dos pétalos grandes para la aleta.',
      tip: 'Fijate que la aleta se abra bien a la derecha para balancear toda la composición.',
      action: 'suave'
    },
    {
      title: 'Estrellita, burbujas y base sombra',
      instruction:
        'Marcá un circulito en la sien derecha para la estrella de mar, tres círculos de burbujas flotando a los lados y la sombra ovalada bajo la cola.',
      tip: '¡Genial, Oli! Toda la base celeste ya tiene movimiento marino listo para el grafito.',
      action: 'suave'
    },
    {
      title: 'Ojos turquesa y sonrisa radiante',
      instruction:
        'Con lápiz grafito bocetá ambos ojos grandes con pestañas finas y brillos blancos, cejas cortas, naricita puntito, sonrisa abierta feliz y rubor.',
      tip: 'Dejá la parte baja del iris despejada para ese degradado luminoso color mar.',
      action: 'normal'
    },
    {
      title: 'Carita suave y flequillo ligero',
      instruction:
        'Delineá la forma dulce de la mejilla y el flequillo en puntitas curvas sobre la frente con algunos mechoncitos sueltos en la coronilla.',
      tip: 'Los pelitos livianos arriba recuerdan la sensación de pelo flotando en el agua.',
      action: 'normal'
    },
    {
      title: 'Estrella de mar y tiras de perlas',
      instruction:
        'Bocetá la estrella de mar de cinco puntas en el costado derecho del pelo, dos arcos de perlitas chiquitas alrededor y una tira larga cayendo sobre el cabello.',
      tip: 'Dibujá cada perlita redonda y pareja dejando que sigan la caída de los mechones.',
      action: 'normal'
    },
    {
      title: 'Ondas largas de cabello rosado',
      instruction:
        'Convertí el volumen guía en mechones anchos ondulados cayendo a ambos lados hasta la altura de la cadera y las puntas rizadas.',
      tip: 'Hacé líneas fluidas en forma de "S" para que las olas del pelo se sientan sedosas.',
      action: 'normal'
    },
    {
      title: 'Collar de perlas y top con volados',
      instruction:
        'Trazá el collar corto de perlas en el cuello, el top estilo conchilla lavanda con sus voladitos crema en hombros y borde inferior.',
      tip: 'Usá curvas chiquitas tipo pétalo en los volados para que luzca delicado y marino.',
      action: 'normal'
    },
    {
      title: 'Torso, brazos y manos sobre la cola',
      instruction:
        'Dibujá la cintura suave, el ombligo diminuto, ambos brazos bajando juntos y las manos delicadas apoyadas suavemente sobre el inicio de la cola.',
      tip: 'Asegurate de que el borde superior de los dedos descanse natural sobre la curva.',
      action: 'normal'
    },
    {
      title: 'Volado de cintura y curva de la cola',
      instruction:
        'Agregá el borde ondeado de volados en la cadera y delineá todo el recorrido de la cola doblada hacia la izquierda y volviendo a la derecha.',
      tip: 'Hacé la curva gruesa cerca de las rodillas y afinándola con elegancia hacia la aleta.',
      action: 'normal'
    },
    {
      title: 'Aleta caudal translúcida abierta',
      instruction:
        'Bocetá las dos puntas curvas de la gran aleta derecha con bordes suaves ondulados y delicadas rayitas en abanico desde la base.',
      tip: 'Unas líneas radiales finitas le dan a la aleta un aspecto sedoso y liviano.',
      action: 'normal'
    },
    {
      title: 'Escamas en filas sobre la cola',
      instruction:
        'Agregá suavemente arcos chiquitos escalonados en hileras siguiendo la curvatura de la cola, dejando algunas zonas más despejadas para los brillos.',
      tip: 'No hace falta llenar cada centímetro: agrupar las escamas por zonas se ve más natural.',
      action: 'normal'
    },
    {
      title: 'Burbujas flotantes y chispas',
      instruction:
        'Completá el boceto dibujando varias burbujas redondas de distintos tamaños, cuatro estrellitas de cuatro puntas y puntitos alrededor.',
      tip: 'Poné un arquito chiquito dentro de cada burbuja para marcar el reflejo de luz.',
      action: 'normal'
    },
    {
      title: 'Tinta en ojos, sonrisa y carita',
      instruction:
        'Con microfibra negra repasá firme los ojos, brillos blancos, pestañas, nariz, sonrisa abierta, rubor y el contorno dulce del rostro.',
      tip: 'Cuidá la línea del mentón dejándola continua y delgada para mantener la ternura.',
      action: 'firme'
    },
    {
      title: 'Tinta en estrella, perlas y melena',
      instruction:
        'Entintá la estrella de mar, cada perlita de las tiras del cabello, el flequillo y todas las ondas largas hasta las puntas.',
      tip: 'Hacé las bolitas de las perlas con trazo muy liviano para que no se vean pesadas.',
      action: 'firme'
    },
    {
      title: 'Tinta en collar y top marino',
      instruction:
        'Pasá a negro firme el collar de perlas, el top en forma de conchilla y todos los voladitos de los hombros y la base.',
      tip: 'Resaltá las líneas verticales suaves de la conchilla con un trazo apenitas más fino.',
      action: 'firme'
    },
    {
      title: 'Tinta en torso, brazos y manitos',
      instruction:
        'Entintá los brazos estilizados, la cintura, el ombligo sutil y los deditos apoyados juntos sobre la cola.',
      tip: 'Trazá con cuidado las curvas entre dedo y dedo para que las manos se vean finas.',
      action: 'firme'
    },
    {
      title: 'Tinta en volado y borde de la cola',
      instruction:
        'Repasá el volado crema de la cadera y el contorno completo de la cola curvándose desde la izquierda hasta el arranque de la aleta.',
      tip: 'Seguí toda la curva con el brazo para evitar saltos en una línea tan larga.',
      action: 'firme'
    },
    {
      title: 'Tinta en escamas y gran aleta',
      instruction:
        'Entintá la aleta caudal con sus rayas internas finitas y repasá suavemente los arquitos de las escamas sobre la cola.',
      tip: 'Apoyá apenas la microfibra en las escamas para que acompañen sin recargar.',
      action: 'firme'
    },
    {
      title: 'Tinta en burbujas y destellos',
      instruction:
        'Terminá pasando suavemente a tinta las burbujas flotantes y las pequeñas chispas de luz a ambos lados.',
      tip: 'Un trazo muy liviano en las burbujas hace que parezcan de jabón y cristal.',
      action: 'firme'
    },
    {
      title: 'Limpieza total con goma blanca',
      instruction:
        'Una vez seca la tinta negra, borrá suavemente todas las guías celestes y restos de lápiz hasta dejar la hoja impecable.',
      tip: '¡Preciosa, Oli! Ahora vas a ver cómo brillan las escamas y el pelo coral pastel.',
      action: 'goma'
    },
    {
      title: 'Piel, rubor y ojitos turquesa',
      instruction:
        'Pintá la piel durazno suave con sombritas delicadas en cuello, cintura y brazos, agregá rubor y coloreá los ojos en turquesa agua brillante.',
      tip: 'Mezclá un celeste más claro en la base del iris para lograr ese efecto de agua cristalina.',
      action: 'color'
    },
    {
      title: 'Melena rosa coral degradada',
      instruction:
        'Coloreá el cabello en rosa durazno pastel degradando las puntas hacia un rosa malva suave con brillos claros en la parte alta.',
      tip: 'Dejá una banda casi blanca cruzando el flequillo para iluminar la cabeza.',
      action: 'color'
    },
    {
      title: 'Estrella dorada y perlas nacaradas',
      instruction:
        'Pintá la estrella de mar en crema dorado con puntitos suaves y sombreá apenas cada perla en gris rosado para dejar su lado brillante blanco.',
      tip: 'Ese puntito blanco sin pintar en cada perla le da aspecto de nácar real.',
      action: 'color'
    },
    {
      title: 'Top lavanda y volados crema',
      instruction:
        'Rellená el top de conchilla en periwinkle lavanda suave con sombritas en los pliegues y dejá todos los volados en blanco crema cálido.',
      tip: 'Un toque de lila clarito bajo cada volado realza la textura de la tela.',
      action: 'color'
    },
    {
      title: 'Cola menta, celeste y aleta nacarada',
      instruction:
        'Pintá la cola en degradado verde menta a celeste y lila pastel, y matizá la aleta translúcida con reflejos rosados, celestes y lavandas.',
      tip: 'Resaltá el brillo largo de la rodilla dejando un sector casi blanco.',
      action: 'color'
    },
    {
      title: 'Burbujas arcoíris y sombra en el piso',
      instruction:
        'Terminá matizando las burbujas con toques rosados y celestes, los destellos en amarillo claro y una sombra ovalada beige bajo la cola.',
      tip: '¡Una sirenita soñada, Oli! Brillan sus perlas, sus escamas y sus burbujas.',
      action: 'color'
    }
  ],
  strokes: []
};
