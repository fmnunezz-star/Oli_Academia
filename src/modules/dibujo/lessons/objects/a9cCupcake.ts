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

/** Sección 9: Accesorios y Objetos Cute — Lección A9c (30 micro-pasos) */
export const A9C_LESSON: DrawingLesson = {
  id: 'anime-cupcake-anime-frutilla',
  code: 'A9c',
  levelId: 'nivel-anime-objetos',
  order: 62,
  title: 'Cupcake Anime con Frutilla',
  subtitle: 'Cupcake esponjoso con pirotín celeste plisado, crema bicolor, estrellitas y frutilla brillante',
  emoji: '🧁',
  category: 'anime-objetos',
  difficulty: 'Base',
  durationMinutes: 16,
  materials: ANIME_MATERIALS,
  ...animeSteps('cupcake-anime-frutilla'),
  steps: [
    {
      title: 'Eje central y trapecio del pirotín',
      instruction:
        'Con lápiz celeste suave trazá el eje vertical al centro y un trapecio invertido (más ancho arriba y angosto abajo) para encajar la base del cupcake.',
      tip: 'Que el eje pase justo por el medio te asegura que la base no quede torcida.',
      action: 'suave'
    },
    {
      title: 'Óvalos del borde y base del molde',
      instruction:
        'Dibujá un óvalo achatado arriba del trapecio para el borde del pirotín y una curva suave en la base para darle volumen cilíndrico.',
      tip: 'Cuanto más curva la base, más realista y tridimensional se ve el moldecito.',
      action: 'suave'
    },
    {
      title: 'Cúpula esponjosa del bizcochuelo',
      instruction:
        'Apenas por encima del óvalo del molde marcá un arco redondeado bajo que representa el bizcochuelo que asoma.',
      tip: 'No lo hagas muy alto porque encima va un copo enorme de crema batida.',
      action: 'suave'
    },
    {
      title: 'Pirámide guía del remolino de crema',
      instruction:
        'Construí tres óvalos apilados de mayor a menor formando un triángulo redondeado sobre el bizcochuelo para guiar las capas de crema.',
      tip: 'Dejar cada nivel apenas más angosto que el anterior logra el clásico remolino de pastelería.',
      action: 'suave'
    },
    {
      title: 'Óvalo inclinado de la frutilla',
      instruction:
        'Coronando la punta trazá un triángulo redondeado apenitas inclinado hacia la derecha para ubicar la frutilla fresca.',
      tip: 'Inclinarla un poquito le da una apariencia fresca y natural, no rígida.',
      action: 'suave'
    },
    {
      title: 'Guías de destellos y sombra ovalada',
      instruction:
        'Cerrá las guías celestes marcando los lugares de las estrellitas flotantes a los costados y un óvalo amplio debajo para la sombra.',
      tip: '¡Genial, Oli! Ya tenés la receta completa para dibujar un cupcake delicioso.',
      action: 'suave'
    },
    {
      title: 'Frutilla brillante y semillitas',
      instruction:
        'Con lápiz grafito delineá la forma redondeada de la frutilla arriba y ubicá sus semillitas ovaladas siguiendo la curvatura de la fruta.',
      tip: 'Acomodar las semillas en hileras curvas da sensación de volumen al instante.',
      action: 'normal'
    },
    {
      title: 'Corona superior de crema batida',
      instruction:
        'Justo debajo de la frutilla dibujá el primer rulo chiquito de crema con ondas cortas y pliegues suaves alrededor.',
      tip: 'Dejá que la frutilla se hunda apenitas en este copo para que se sienta apoyada de verdad.',
      action: 'normal'
    },
    {
      title: 'Segunda vuelta de crema en espiral',
      instruction:
        'Bocetá el giro medio de crema abrazando de izquierda a derecha con curvas suaves en zigzag diagonal.',
      tip: 'Usá trazos fluidos y ondulados en lugar de líneas rectas para que parezca bien cremosa.',
      action: 'normal'
    },
    {
      title: 'Base ancha del remolino',
      instruction:
        'Completá el remolino dibujando la vuelta inferior bien gordita que cae hacia adelante en la derecha y envuelve todo el cupcake.',
      tip: 'Alargar la punta izquierda y redondear la derecha crea un espiral súper apetitoso.',
      action: 'normal'
    },
    {
      title: 'Estrellitas y perlitas de azúcar',
      instruction:
        'Agregá sobre los pliegues de la crema las cuatro estrellitas chiquitas y varias perlitas redondas repartidas con equilibrio.',
      tip: 'Intercalar estrellas y puntitos evita que la decoración se vea repetitiva.',
      action: 'normal'
    },
    {
      title: 'Bizcochuelo esponjoso asomando',
      instruction:
        'Debajo de la crema dibujá los bordes redondeados del bizcochuelo con una línea ondulada irregular abajo donde toca el papel.',
      tip: 'Hacé pequeños puntitos muy suaves para sugerir la textura horneada de la masa.',
      action: 'normal'
    },
    {
      title: 'Borde zigzagueante del pirotín',
      instruction:
        'Delineá todos los piquitos suaves en zigzag del borde superior del pirotín abrazando el bizcochuelo a izquierda y derecha.',
      tip: 'Curvá los piquitos en los extremos para acompañar la redondez del molde.',
      action: 'normal'
    },
    {
      title: 'Contorno y curva inferior del molde',
      instruction:
        'Bajá los dos costados inclinados del pirotín hasta unirlos con la curva continua y firme de la base.',
      tip: 'Verificá que ambos lados tengan el mismo ángulo de inclinación.',
      action: 'normal'
    },
    {
      title: 'Pliegues verticales del pirotín',
      instruction:
        'Uní cada piquito del borde superior con la base mediante rayitas suaves que se abren apenas hacia arriba como un abanico.',
      tip: 'Dejar algunas líneas interrumpidas o más livianas en el centro hace que se vea súper natural.',
      action: 'normal'
    },
    {
      title: 'Destellos y confeti flotante',
      instruction:
        'Cerrá el boceto dibujando los destellos de cuatro puntas y puntitos diminutos a ambos lados sobre la crema.',
      tip: '¡Parece recién salido de una pastelería anime! Ya podés pasar a la tinta.',
      action: 'normal'
    },
    {
      title: 'Tinta en la frutilla y semillas',
      instruction:
        'Con microfibra negra firme repasá el contorno de la frutilla y definí suavemente cada semillita en su interior.',
      tip: 'Dejar las líneas de las semillas apenitas más finas evita que tapen el rojo brillante.',
      action: 'firme'
    },
    {
      title: 'Tinta en la vuelta alta de crema',
      instruction:
        'Entintá el primer rulo debajo de la frutilla cuidando las curvas en espiral y sus arruguitas internas.',
      tip: 'No aprietes demasiado en las líneas interiores para que la crema siga viéndose esponjosa.',
      action: 'firme'
    },
    {
      title: 'Tinta en las capas medias y bajas',
      instruction:
        'Repasá en negro limpio las vueltas grandes de crema hasta la base del remolino siguiendo el flujo curvo.',
      tip: 'Saltá las estrellitas y perlitas para entintarlas enteras y prolijas en el próximo paso.',
      action: 'firme'
    },
    {
      title: 'Tinta en estrellitas y perlitas',
      instruction:
        'Definí con pulso liviano las estrellitas de cinco puntas y los circulitos de las perlitas repartidos sobre el glaseado.',
      tip: 'Un trazo delicado mantiene las chispitas dulces y protagonistas sin recargar.',
      action: 'firme'
    },
    {
      title: 'Tinta en el bizcochuelo horneado',
      instruction:
        'Entintá los laterales del bizcochuelo, los bordes ondulados abajo y apenas unos puntitos finos de miga.',
      tip: 'Los puntitos chiquitos le dan textura instantánea a la masa dorada.',
      action: 'firme'
    },
    {
      title: 'Tinta en borde y paredes del pirotín',
      instruction:
        'Repasá todo el borde en zigzag, los costados inclinados y las líneas verticales suaves de los pliegues.',
      tip: 'Empezá por el contorno exterior más firme y dejá las rayas internas bien delgaditas.',
      action: 'firme'
    },
    {
      title: 'Tinta en destellos y detalles',
      instruction:
        'Completá el entintado pasando la base curva del molde y los destellos chiquitos que flotan junto al cupcake.',
      tip: 'Un cierre limpio abajo hace que tu cupcake quede bien plantado.',
      action: 'firme'
    },
    {
      title: 'Goma limpia sobre toda la hoja',
      instruction:
        'Esperá a que seque la tinta negra y borrá con calma todas las guías celestes y el lápiz grafito.',
      tip: 'Pasá la goma siguiendo los pliegues verticales para no arrugar la hoja.',
      action: 'goma'
    },
    {
      title: 'Frutilla roja y semillitas doradas',
      instruction:
        'Coloreá la frutilla en rojo rosado jugoso, más intenso abajo y luminoso arriba a la izquierda, dejando cada semillita en amarillo cálido.',
      tip: 'Un brillito casi blanco cerca del borde izquierdo hace que la frutilla parezca recién lavada.',
      action: 'color'
    },
    {
      title: 'Crema vainilla y rosa pastel',
      instruction:
        'Alterná franjas suaves de crema marfil y rosa frutilla dentro del remolino, respetando los blancos de luz en las partes altas de cada giro.',
      tip: 'Fundir las dos tintas bien suave logra el clásico efecto bicolor de repostería.',
      action: 'color'
    },
    {
      title: 'Bizcochuelo dorado horneado',
      instruction:
        'Pintá la masa del bizcochuelo en beige miel dorado, reforzando apenas el borde justo debajo de la crema para darle sombra.',
      tip: 'El contraste entre el beige tibio y el celeste del pirotín queda hermoso.',
      action: 'color'
    },
    {
      title: 'Pirotín celeste menta con pliegues',
      instruction:
        'Coloreá el molde en celeste menta pastel, marcando una sombrita más fresca en un lado de cada pliegue vertical y en la base.',
      tip: 'Alternar bandas claras y medias en los pliegues le da un volumen de papel real.',
      action: 'color'
    },
    {
      title: 'Estrellitas, perlitas y destellos',
      instruction:
        'Pintá las estrellitas de azúcar y los destellos flotantes en amarillo dorado suave, y dale toques pastel rosa, amarillo y menta a las perlitas.',
      tip: 'Dejá diminutos reflejos claros arriba de cada perlita para que luzcan brillosas.',
      action: 'color'
    },
    {
      title: 'Sombra en el piso y toque final',
      instruction:
        'Cerrá pintando la sombra ovalada beige suave debajo del pirotín y revisá los últimos brillitos en la frutilla.',
      tip: '¡Se ve tan rico que da hambre, Oli! Te quedó un cupcake anime de diez.',
      action: 'color'
    }
  ],
  strokes: []
};
