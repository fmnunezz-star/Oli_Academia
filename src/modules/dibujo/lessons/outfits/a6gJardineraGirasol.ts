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

/** Sección 6: Ropa y Outfits Anime — Lección A6g (30 micro-pasos) */
export const A6G_LESSON: DrawingLesson = {
  id: 'anime-jardinera-bolsillos-girasol',
  code: 'A6g',
  levelId: 'nivel-anime-ropa',
  order: 36,
  title: 'Jardinera de Jardinería con Bolsillos',
  subtitle: 'Jardinera verde salvia con camisa amarilla pastel, girasol bordado, bolsillos laterales y palita de jardín',
  emoji: '🌻',
  category: 'anime-ropa',
  difficulty: 'Intermedio',
  durationMinutes: 20,
  materials: ANIME_MATERIALS,
  ...animeSteps('jardinera-bolsillos-girasol'),
  steps: [
    {
      title: 'Eje central y cuello del maniquí',
      instruction:
        'Con lápiz celeste suave trazá el eje vertical en el medio de la hoja y ubicá arriba la perilla y el cuello del maniquí.',
      tip: 'Este conjunto es simétrico salvo por las cositas en los bolsillos, así que el eje te ayuda un montón.',
      action: 'suave'
    },
    {
      title: 'Cuello y mangas de la camisa',
      instruction:
        'Dibujá el cuello redondo suave alrededor de la garganta y dos óvalos chiquitos a los hombros para las mangas abullonadas de la camisa.',
      tip: 'Mantené las mangas cortitas y livianas para que la jardinera sea la protagonista.',
      action: 'suave'
    },
    {
      title: 'Pechera y tirantes de la jardinera',
      instruction:
        'Sobre el pecho encajá el trapecio de la pechera con su bolsillito cuadrado y dos tiras rectas subiendo hacia los hombros.',
      tip: 'Poné dos circulitos donde los tirantes se prenden con botones a la pechera.',
      action: 'suave'
    },
    {
      title: 'Short amplio y bolsillos laterales',
      instruction:
        'Bajá un rectángulo ancho dividido en dos piernas cortas para el short doblado y marcá dos curvas grandes en la cadera para los bolsillos.',
      tip: 'Hacer los bolsillos bien generosos deja lugar para el girasol y la palita.',
      action: 'suave'
    },
    {
      title: 'Guía del girasol y la palita',
      instruction:
        'En el bolsillo izquierdo trazá un circulito para el girasol que asoma y en el bolsillo derecho un palito inclinado para la palita de jardín.',
      tip: 'Inclinar ambos objetos apenas hacia afuera hace que el diseño se vea fresco y divertido.',
      action: 'suave'
    },
    {
      title: 'Pedestal de madera y apoyo',
      instruction:
        'Completá la base celeste bajando el soporte vertical entre las piernas hasta la base circular y su óvalo de apoyo.',
      tip: '¡Genial, Oli! Ya tenés el outfit completo listo para empezar el boceto a lápiz.',
      action: 'suave'
    },
    {
      title: 'Perilla torneada y cuello del maniquí',
      instruction:
        'Con lápiz grafito definí la perilla superior de madera y el cuellito de tela beige con sus costuras sutiles.',
      tip: 'Usá líneas finitas en las costuras del maniquí para no restar protagonismo a la ropa.',
      action: 'normal'
    },
    {
      title: 'Cuello bobo y botones de camisa',
      instruction:
        'Bocetá el cuello redondo tipo Peter Pan con borde festoneado de puntilla suave y la pequeña cartera central con dos botoncitos.',
      tip: 'Las onditas cortitas en el borde del cuello le dan un aire campestre súper dulce.',
      action: 'normal'
    },
    {
      title: 'Mangas abullonadas con volado',
      instruction:
        'Dibujá ambas mangas cortas de la camisa con frunces suaves arriba y pequeños volados ondeados alrededor de cada puño.',
      tip: 'Asegurate de que ambos puños queden a la misma altura a los costados de la pechera.',
      action: 'normal'
    },
    {
      title: 'Pechera, tirantes y bolsillo con girasol',
      instruction:
        'Delineá los tirantes con sus botones de madera, la pechera de jean suave y el bolsillo central decorado con un pequeño girasol bordado.',
      tip: 'Hacé el girasol del centro bien redondito con pétalos chiquitos y dos hojitas.',
      action: 'normal'
    },
    {
      title: 'Pretina, pasacintos y botones laterales',
      instruction:
        'Bajá la cintura de la jardinera dibujando la pretina con sus pasacintos, la costura delantera pespunteada y un botón a cada cadera.',
      tip: 'Agregar líneas punteadas suaves en las costuras hace que la tela parezca mezclilla real.',
      action: 'normal'
    },
    {
      title: 'Girasol asomando del bolsillo izquierdo',
      instruction:
        'Bocetá el girasol fresco saliendo del bolsillo izquierdo con su centro redondo, corona de pétalos puntiagudos y tallito con hojas.',
      tip: 'Curvá el tallo hacia adentro del bolsillo para que se note bien guardado.',
      action: 'normal'
    },
    {
      title: 'Palita de jardín en el bolsillo derecho',
      instruction:
        'En el bolsillo derecho dibujá la pala triangular de metal asomando apenas y su mango torneado de madera inclinado hacia afuera.',
      tip: 'Agregá una pequeña curva de sombra en la boca del bolsillo abrazando la herramienta.',
      action: 'normal'
    },
    {
      title: 'Bolsillos laterales y piernas del short',
      instruction:
        'Delineá ambos bolsillos amplios curvos con su costura pespunteada y las dos piernas holgadas del short con ruedos doblados.',
      tip: 'Darle un poquito de grosor a los ruedos doblados hace que la jardinera se vea firme y cómoda.',
      action: 'normal'
    },
    {
      title: 'Pedestal central de madera',
      instruction:
        'Bajá las dos líneas paralelas del palo de madera con su aro torneado asomando limpiamente entre ambas piernas del short.',
      tip: 'Mantené el soporte centrado respecto al cuello y la costura central de la jardinera.',
      action: 'normal'
    },
    {
      title: 'Base circular y óvalo de apoyo',
      instruction:
        'Cerrá el boceto dibujando la base redonda del maniquí con su reborde inferior y el óvalo suave de apoyo.',
      tip: 'Revisá el tamaño de los pétalos y de la palita antes de entintar.',
      action: 'normal'
    },
    {
      title: 'Tinta en perilla, cuello y camisa',
      instruction:
        'Con microfibra negra repasá la perilla, el cuello del maniquí, el cuello festoneado de la camisa y sus dos botoncitos centrales.',
      tip: 'Alivianá el pulso en las onditas del cuello para que queden súper delicadas.',
      action: 'firme'
    },
    {
      title: 'Tinta en mangas cortas con volado',
      instruction:
        'Entintá ambas mangas abullonadas de la camisa con sus frunces y los voladitos de los extremos.',
      tip: 'Trazá primero el contorno exterior firme y después las rayitas internas finas.',
      action: 'firme'
    },
    {
      title: 'Tinta en pechera, tirantes y girasol bordado',
      instruction:
        'Pasá a negro los tirantes, los botones redondos, la pechera y el bolsillo central con su pequeño girasol bordado.',
      tip: 'Dejá bien finitas las rayitas de pespunte alrededor del bolsillo.',
      action: 'firme'
    },
    {
      title: 'Tinta en el girasol y la palita',
      instruction:
        'Entintá con detalle el girasol que asoma a la izquierda y la palita de metal con mango de madera en el bolsillo derecho.',
      tip: 'Dibujá cada pétalo del girasol bien definido para que resalte apenas lo pintes de amarillo.',
      action: 'firme'
    },
    {
      title: 'Tinta en pretina y bolsillos laterales',
      instruction:
        'Repasá la cintura, los pasacintos, la costura delantera y los dos bolsillos laterales amplios con sus costuras suaves.',
      tip: 'Recordá frenar las líneas de la pretina justo detrás del tallo y de la palita.',
      action: 'firme'
    },
    {
      title: 'Tinta en piernas y ruedos doblados',
      instruction:
        'Definí en microfibra el contorno del short, los pliegues suaves de la tela y ambos botamangas doblados abajo.',
      tip: 'Marcá firme la base de cada doblez para dar buen peso a la jardinera.',
      action: 'firme'
    },
    {
      title: 'Tinta en pedestal y base',
      instruction:
        'Terminá el entintado pasando a negro el palo vertical y la base circular de madera.',
      tip: 'Cuidá la simetría de la base para enmarcar el outfit completo.',
      action: 'firme'
    },
    {
      title: 'Goma limpia sobre toda la hoja',
      instruction:
        'Esperá a que seque bien la microfibra y borrá suavemente todo el lápiz celeste y el grafito sobrante.',
      tip: '¡Hermoso, Oli! Qué lista quedó la jardinera para recibir sus colores campestres.',
      action: 'goma'
    },
    {
      title: 'Madera cálida y cuello del maniquí',
      instruction:
        'Pintá la perilla, el pedestal y la base en madera miel con luz suave y el cuello del maniquí en beige claro.',
      tip: 'Aprovechá el mismo tono cálido para pintar los cuatro botones de la jardinera.',
      action: 'color'
    },
    {
      title: 'Camisa en amarillo manteca pastel',
      instruction:
        'Coloreá el cuello festoneado, el frente y ambas mangas abullonadas en amarillo manteca clarito con sombritas cálidas en los pliegues.',
      tip: 'Ese amarillo pastel suave ilumina muchísimo el verde salvia de la jardinera.',
      action: 'color'
    },
    {
      title: 'Pechera y tirantes verde salvia',
      instruction:
        'Pintá los tirantes, la pechera y el bolsillo central en verde salvia pastel, sumando sombritas suaves bajo el cuello y el bolsillo.',
      tip: 'Dejá bien limpio el girasol bordado para resaltarlo después en amarillo intenso.',
      action: 'color'
    },
    {
      title: 'Short y bolsillos en verde salvia',
      instruction:
        'Coloreá la pretina, los bolsillos amplios y ambas piernas dobladas en verde salvia, reforzando el tono entre las piernas y debajo de los bolsillos.',
      tip: 'Oscurecer un poquito dentro de los bolsillos da profundidad inmediata.',
      action: 'color'
    },
    {
      title: 'Girasoles dorados y palita de jardín',
      instruction:
        'Pintá ambos girasoles en amarillo dorado brillante con centro marrón cálido y tallos verdes, y la palita con mango madera y hoja gris plateada.',
      tip: 'Un toque de brillo claro en la punta de la palita la hace lucir metálica de verdad.',
      action: 'color'
    },
    {
      title: 'Sombra en el piso y toque final',
      instruction:
        'Terminá sumando una sombra ovalada beige muy suave debajo de la base circular del maniquí.',
      tip: '¡Qué linda vibra de primavera, Oli! Tu jardinera quedó lista para regar flores.',
      action: 'color'
    }
  ],
  strokes: []
};
