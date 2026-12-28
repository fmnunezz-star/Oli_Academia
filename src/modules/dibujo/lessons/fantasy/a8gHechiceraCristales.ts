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

/** Sección 8: Fantasía y Magia — Lección A8g (promovida desde A8-7 · 30 micro-pasos) */
export const A8G_LESSON: DrawingLesson = {
  id: 'anime-hechicera-cristales-estrellas',
  code: 'A8g',
  levelId: 'nivel-anime-fantasia',
  order: 56,
  title: 'Hechicera de Cristales y Estrellas',
  subtitle: 'Maga joven de cabello lavanda con trenza lateral sosteniendo una esfera de cristal brillante',
  emoji: '🔮',
  category: 'anime-fantasia',
  difficulty: 'Intermedio',
  durationMinutes: 23,
  materials: ANIME_MATERIALS,
  ...animeSteps('hechicera-cristales-estrellas'),
  steps: [
    {
      title: 'Óvalo de la cabeza y cruz',
      instruction:
        'Con lápiz celeste suave trazá un óvalo redondo arriba en el centro con la cruz facial apenas girada hacia la izquierda.',
      tip: 'Dejá bastante espacio vertical para su vestido largo y las botas abajo.',
      action: 'suave'
    },
    {
      title: 'Esfera mágica frente al pecho',
      instruction:
        'A la izquierda del pecho dibujá un círculo bien prolijo para ubicar la bola de cristal que va a sostener con ambas manos.',
      tip: 'Podés girarla apenas despacio para que el círculo te salga lo más parejo posible.',
      action: 'suave'
    },
    {
      title: 'Capita corta y cuerpo del vestido',
      instruction:
        'Marcá un trapecio chiquito sobre los hombros para la capita, la cintura angosta y una gran campana hasta las rodillas para la falda larga.',
      tip: 'Darle buen vuelo a la falda equilibra visualmente la trenza y la esfera.',
      action: 'suave'
    },
    {
      title: 'Brazos sosteniendo la esfera',
      instruction:
        'Trazá dos líneas suaves saliendo desde los hombros y curvándose al frente para abrazar la parte baja del círculo de cristal.',
      tip: 'Fijate que ambas manos confluyan justo debajo de la bola mágica.',
      action: 'suave'
    },
    {
      title: 'Trenza lateral y piernas rectas',
      instruction:
        'Sumá un óvalo inclinado bajando sobre el hombro derecho para la trenza y dos líneas paralelas debajo de la falda para las piernas.',
      tip: 'La trenza gruesa hacia adelante rompe la simetría y se ve súper elegante.',
      action: 'suave'
    },
    {
      title: 'Botitas y sombra ovalada',
      instruction:
        'Cerrá las guías celestes con dos óvalos suaves para las botas de hechicera y la sombra horizontal ancha debajo.',
      tip: '¡Genial, Oli! Ya tenés la postura serena y mágica perfectamente encajada.',
      action: 'suave'
    },
    {
      title: 'Ojos violeta y sonrisa dulce',
      instruction:
        'Con lápiz grafito bocetá los ojos grandes color violeta con brillos blancos, pestañas delicadas, cejas finas, naricita puntito, sonrisa calma y rubor.',
      tip: 'Acompañá la inclinación suave de la mirada dirigida hacia el frente.',
      action: 'normal'
    },
    {
      title: 'Flequillo y cabello lavanda',
      instruction:
        'Delineá la carita suave, el flequillo ligero en mechones finitos y el volumen redondeado de la melena cayendo a los costados.',
      tip: 'Agregá dos pelitos finos sueltos a la izquierda para darle naturalidad.',
      action: 'normal'
    },
    {
      title: 'Estrella hebilla y cadena perlada',
      instruction:
        'Sobre el lado derecho de la cabeza dibujá la hebilla en forma de estrella de cinco puntas y dos cadenitas finas con estrellitas colgando.',
      tip: 'Dejá que las cadenitas sigan suavemente la curva del cabello.',
      action: 'normal'
    },
    {
      title: 'Trenza gruesa con broche estelar',
      instruction:
        'Bocetá la trenza espesa cayendo desde detrás del hombro derecho hacia el pecho, terminando en una banda con estrella y mechón suelto.',
      tip: 'Usá cruces diagonales redondeados en pares para formar los eslabones de la trenza.',
      action: 'normal'
    },
    {
      title: 'Capita con broche ovalado',
      instruction:
        'Dibujá la capita corta sobre los hombros con un borde ondulado, el cuello cerrado y el broche de gema ovalada con dos cintas en el frente.',
      tip: 'Curvar la línea de la capita sobre el brazo muestra cómo cae la tela.',
      action: 'normal'
    },
    {
      title: 'Mangas anchas y manitos ahuecadas',
      instruction:
        'Trazá las mangas acampanadas crema adornadas con estrellitas en el borde y las dos manos delicadas sosteniendo con cuidado la esfera.',
      tip: 'Hacé los dedos finos y apenas separados abrazando la base redonda.',
      action: 'normal'
    },
    {
      title: 'Cinturón y dos lazos de cadera',
      instruction:
        'Bocetá la faja en la cintura y los dos moñitos laterales que sujetan las capas superiores del vestido abierto al centro.',
      tip: 'Esos moños en los costados definen con claridad las dos capas del atuendo.',
      action: 'normal'
    },
    {
      title: 'Falda larga en capas con estrellas',
      instruction:
        'Dibujá el panel central crema con pliegues verticales, los dos paneles lavanda abiertos con estrellas y bordes curvos, y el volado de abajo.',
      tip: 'Repartí las estrellitas chiquitas siguiendo la curva de cada paño de tela.',
      action: 'normal'
    },
    {
      title: 'Botitas con hebilla y puño doblado',
      instruction:
        'Trazá las piernas cortas y ambas botas bajas marrones con su puño superior doblado, tira con hebilla y suela marcada.',
      tip: 'Girar apenitas una bota hacia afuera le da una postura más relajada y natural.',
      action: 'normal'
    },
    {
      title: 'Esfera de cristal y destellos',
      instruction:
        'Completá el boceto repasando bien limpio el contorno de la bola mágica, un reflejo curvo adentro y tres chispas flotando junto a ella.',
      tip: 'Dibujá los brillos interiores bien livianos para que parezca pura luz.',
      action: 'normal'
    },
    {
      title: 'Tinta en ojos, sonrisa y carita',
      instruction:
        'Con microfibra negra firme entintá los ojos violeta (cuidando los brillos blancos), cejas, naricita, sonrisa suave y el borde de la cara.',
      tip: 'Mantené las rayitas del rubor sin tinta negra para que queden dulces.',
      action: 'firme'
    },
    {
      title: 'Tinta en cabello, hebilla y trenza',
      instruction:
        'Repasá el flequillo, la melena lavanda, la hebilla estelar con sus cadenitas y toda la trenza gruesa sobre el hombro.',
      tip: 'Entintá cada eslabón de la trenza con trazos seguros pero redondeados.',
      action: 'firme'
    },
    {
      title: 'Tinta en capita y broche central',
      instruction:
        'Entintá el borde ondeado de la capita, el cuello y la gema ovalada con sus cintas en el frente.',
      tip: 'Dejá el centro de la gema bien despejado para lograr efecto de joya.',
      action: 'firme'
    },
    {
      title: 'Tinta en mangas, manos y esfera',
      instruction:
        'Pasá a negro firme las mangas anchas con estrellitas, los dedos sosteniendo la esfera y bien finita la línea circular del cristal.',
      tip: 'Una línea sutil en la bola hace que luzca mágica y translúcida.',
      action: 'firme'
    },
    {
      title: 'Tinta en cinturón y falda larga',
      instruction:
        'Repasá la faja, los dos moños de cadera, todos los pliegues del vestido crema, los paneles lavanda estrellados y el volado inferior.',
      tip: 'Hacé más firmes los contornos de afuera y delicados los pliegues internos.',
      action: 'firme'
    },
    {
      title: 'Tinta en piernas y botitas',
      instruction:
        'Entintá ambas piernas y las botas marrones con sus puños doblados, correas, hebillas y suelas.',
      tip: 'Cuidá los empalmes de las hebillas chiquitas para que se vean prolijas.',
      action: 'firme'
    },
    {
      title: 'Tinta en chispas de la esfera',
      instruction:
        'Completá el entintado repasando apenas los destellos suaves flotando junto a la bola de cristal.',
      tip: 'Dejar pocas líneas suaves alrededor ayuda a que el resplandor destaque.',
      action: 'firme'
    },
    {
      title: 'Goma limpia en toda la página',
      instruction:
        'Esperá a que seque bien la microfibra y borrá con goma blanca todas las guías celestes y restos de lápiz.',
      tip: '¡Qué elegancia, Oli! Ya podés disfrutar pintando los violetas y el resplandor dorado.',
      action: 'goma'
    },
    {
      title: 'Piel, rubor y ojitos lavanda',
      instruction:
        'Pintá la piel en durazno claro con rubor suave en mejillas y manos, y coloreá los iris en violeta lavanda profundo arriba hacia claro abajo.',
      tip: 'Respetar las dos chispas blancas por ojo da un brillo encantador.',
      action: 'color'
    },
    {
      title: 'Cabello periwinkle y trenza',
      instruction:
        'Coloreá toda la melena y la trenza en lila celeste pastel con sombras azul violáceo suave en las puntas y una banda iluminada cruzando la coronilla.',
      tip: 'Pintá las estrellitas de la hebilla y la trenza en amarillo oro.',
      action: 'color'
    },
    {
      title: 'Capita, paneles y detalles dorados',
      instruction:
        'Rellená la capita, el cinturón y los paños exteriores del vestido en lavanda suave dejando crema marfil el centro y las mangas anchas.',
      tip: 'Resaltá las estrellitas y los bordes finos de las telas con amarillo dorado claro.',
      action: 'color'
    },
    {
      title: 'Botitas marrón topo con brillo',
      instruction:
        'Pintá ambas botas en marrón topo cálido con sombritas suaves bajo el puño doblado y pequeños reflejos en las punteras.',
      tip: 'Usá un tono grisáceo suave en el puño para contrastar con el cuero.',
      action: 'color'
    },
    {
      title: 'Esfera de cristal con luz pastel',
      instruction:
        'Matizá el interior de la bola con veladuras muy suaves de celeste, rosa y lavanda dejando estrellas blancas puras y un halo dorado tibio alrededor.',
      tip: 'Presioná apenas el lápiz para que el cristal parezca flotar entre reflejos.',
      action: 'color'
    },
    {
      title: 'Resplandor final y sombra suave',
      instruction:
        'Terminá sumando los toques amarillos en las chispas flotantes y difuminá una sombra ovalada beige suave bajo las botas.',
      tip: '¡Mágica y serena, Oli! Esta hechicera parece leer el futuro en su esfera.',
      action: 'color'
    }
  ],
  strokes: []
};
