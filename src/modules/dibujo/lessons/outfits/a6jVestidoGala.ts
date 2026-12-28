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

/** Sección 6: Ropa y Outfits Anime — Lección A6j (30 micro-pasos) */
export const A6J_LESSON: DrawingLesson = {
  id: 'anime-vestido-gala-volados',
  code: 'A6j',
  levelId: 'nivel-anime-ropa',
  order: 39,
  title: 'Vestido de Gala con Volados',
  subtitle: 'Gran vestido de fiesta crema y durazno con hombros descubiertos, encaje dorado, moño coral y volados en cascada',
  emoji: '✨',
  category: 'anime-ropa',
  difficulty: 'Maestría',
  durationMinutes: 25,
  materials: ANIME_MATERIALS,
  ...animeSteps('vestido-gala-volados'),
  steps: [
    {
      title: 'Eje central y busto del maniquí',
      instruction:
        'Con lápiz celeste suave trazá el eje vertical de simetría y ubicá arriba la perilla, el cuello y la forma suave de los hombros descubiertos.',
      tip: 'Este gran vestido llega bien abajo y es súper ancho, así que dale todo el espacio lateral que necesita.',
      action: 'suave'
    },
    {
      title: 'Escote caído y corpiño ajustado',
      instruction:
        'Cruzando los brazos dibujá el arco suave del volado de hombros caídos y debajo encajá el trapecio entallado del corpiño hasta la cintura.',
      tip: 'Asegurate de que el volado de los hombros abrace bien parejo ambos lados.',
      action: 'suave'
    },
    {
      title: 'Guía del moño de la cintura',
      instruction:
        'Sobre la cintura marcá la cinta horizontal estrecha, el nudo central y dos triángulos pequeños para los lazos y cintas del moño.',
      tip: 'Un moño delicado marca la transición hermosa hacia la gran falda real.',
      action: 'suave'
    },
    {
      title: 'Gran campana de la falda larga',
      instruction:
        'Desde la cintura abrí dos curvas amplísimas bajando hasta casi la base de la hoja para encajar el volumen majestuoso del vestido.',
      tip: 'Hacé las curvas bien generosas y redondeadas para sentir el peso de las enaguas.',
      action: 'suave'
    },
    {
      title: 'Arcos guía de volados en cascada',
      instruction:
        'Dentro de la falda trazá tres bandas curvas escalonadas abriéndose a los lados para ordenar las cascadas de volados y el panel central.',
      tip: 'Separar las capas en guía evita que te pierdas cuando dibujes las ondas.',
      action: 'suave'
    },
    {
      title: 'Base asomando bajo el vestido',
      instruction:
        'Completá las guías celestes marcando apenas la puntita del soporte y el óvalo pequeño de la base circular debajo del ruedo.',
      tip: '¡Impresionante, Oli! Ya tenés la arquitectura completa del gran vestido de gala.',
      action: 'suave'
    },
    {
      title: 'Perilla torneada y hombros descubiertos',
      instruction:
        'Con lápiz grafito definí la perilla de madera, el cuellito curvo del maniquí y sus hombros descubiertos con sus costuras sutiles.',
      tip: 'Dejá esas líneas muy delicadas para que el protagonista siga siendo el vestido.',
      action: 'normal'
    },
    {
      title: 'Volado de hombros caídos y escote corazón',
      instruction:
        'Bocetá el volado ondulado que cae sobre ambos hombros, el escote en forma de corazón al centro y la delicada puntilla del borde.',
      tip: 'Variá apenas el ritmo de las onditas sobre cada brazo para que se sientan suaves y reales.',
      action: 'normal'
    },
    {
      title: 'Corpiño bordado con encaje',
      instruction:
        'Delineá las costuras verticales ajustadas del corpiño y sugerí con trazos finitos los motivos curvos de encaje y filigrana en el frente.',
      tip: 'No hace falta dibujar cada rulito: líneas en "S" finas ya crean un efecto de gala lujoso.',
      action: 'normal'
    },
    {
      title: 'Cinturón satinado y moño central',
      instruction:
        'Dibujá el cinturón liso abrazando la cintura y el moño coral bien formado con pliegues suaves en sus lazos y puntas en pico que caen.',
      tip: 'Hacé el nudo bien chiquito y firme para resaltar la caída elegante de las cintas.',
      action: 'normal'
    },
    {
      title: 'Cascada superior de volados crema',
      instruction:
        'Bajo el moño abrí la primera capa de volados crema en dos alas suaves que se separan al frente con puntilla fina en el borde.',
      tip: 'Acompañá el movimiento de la campana con ondas amplias que giran hacia los costados.',
      action: 'normal'
    },
    {
      title: 'Cascada media de volados rosa durazno',
      instruction:
        'Dibujá la segunda capa ondulada abriéndose aún más a izquierda y derecha con pliegues profundos que se pliegan en "S" hacia adentro.',
      tip: 'Esas curvas en espiral suave en las orillas son el secreto de los volados de gala.',
      action: 'normal'
    },
    {
      title: 'Panel central liso y pliegues',
      instruction:
        'En la abertura delantera trazá el paño central liso bajando suavemente desde debajo del moño con líneas verticales ligeras.',
      tip: 'Dejar el centro más calmado hace que todos los volados laterales se luzcan el doble.',
      action: 'normal'
    },
    {
      title: 'Última gran cascada del ruedo',
      instruction:
        'Bocetá el vuelo amplio inferior con ondas generosas a ambos lados y una tira fina de volado crema asomando por debajo de todo el borde.',
      tip: 'Mantené el ancho bien equilibrado entre el vuelo izquierdo y el derecho.',
      action: 'normal'
    },
    {
      title: 'Base del maniquí y destellos mágicos',
      instruction:
        'Cerrá abajo la puntita del palo y la base redonda del maniquí asomando bajo el ruedo, y sumá dos destellos chiquitos a los costados.',
      tip: 'Esos dos brillitos de cuatro puntas completan el aire real de cuento de hadas.',
      action: 'normal'
    },
    {
      title: 'Revisión de curvas y bordados',
      instruction:
        'Revisá suavemente en lápiz la simetría de los tres niveles de volados y la fluidez del escote antes de pasar a la tinta negra.',
      tip: 'Emparejar ahora cualquier onda te va a dejar un entintado espectacular.',
      action: 'normal'
    },
    {
      title: 'Tinta en perilla y hombros descubiertos',
      instruction:
        'Con microfibra negra repasá la perilla superior, el cuello y la línea curva de los hombros descubiertos del maniquí.',
      tip: 'Alivianá el pulso en las costuras interiores del maniquí.',
      action: 'firme'
    },
    {
      title: 'Tinta en escote caído y corpiño',
      instruction:
        'Entintá el volado de los hombros, el escote corazón y las costuras del corpiño manteniendo ultra finos los trazos del encaje central.',
      tip: 'Dejar muy delicada la filigrana evita que el pecho se oscurezca demasiado.',
      action: 'firme'
    },
    {
      title: 'Tinta en el cinturón y moño',
      instruction:
        'Pasá a negro firme el cinturón de cintura, los lazos doblados del moño y las dos puntas en pico que caen sobre el frente.',
      tip: 'Cuidá los empalmes internos para que la cinta parezca atada con suavidad.',
      action: 'firme'
    },
    {
      title: 'Tinta en volados superiores crema',
      instruction:
        'Repasá la primera cascada de volados con su puntilla delicada y sus suaves pliegues internos.',
      tip: 'Empezá desde el centro hacia los lados para mantener curvas bien fluidas.',
      action: 'firme'
    },
    {
      title: 'Tinta en cascada media y panel frontal',
      instruction:
        'Definí en microfibra las curvas en "S" de la segunda capa de volados y las rayas largas finitas del panel delantero.',
      tip: 'Dejá que las líneas del panel central apenas rocen la hoja para conservar su dulzura.',
      action: 'firme'
    },
    {
      title: 'Tinta en gran vuelo inferior y ruedo',
      instruction:
        'Entintá la gran capa inferior con todas sus ondas profundas, el volado crema del borde y los dos pequeños destellos flotantes.',
      tip: 'Seguí onda por onda sin apurarte para lograr un borde real de vestido de baile.',
      action: 'firme'
    },
    {
      title: 'Tinta en la base del maniquí',
      instruction:
        'Terminá el entintado repasando la puntita del soporte y el borde ovalado de la base circular debajo del vestido.',
      tip: 'Frená limpio en el borde del volado crema para que la falda caiga por delante.',
      action: 'firme'
    },
    {
      title: 'Goma limpia sobre toda la gala',
      instruction:
        'Una vez completamente seca la tinta, pasá la goma blanca despacio por toda la hoja hasta borrar guías celestes y grafito.',
      tip: '¡Qué maravilla, Oli! Este vestido de gala quedó digno de un baile real.',
      action: 'goma'
    },
    {
      title: 'Madera cálida y cuello del maniquí',
      instruction:
        'Pintá la perilla superior y la pequeña base inferior en madera miel suave, y el cuello y hombros del maniquí en beige crema.',
      tip: 'Esos tonos cálidos armonizan precioso con la paleta champán y durazno.',
      action: 'color'
    },
    {
      title: 'Escote, corpiño y filigrana dorada',
      instruction:
        'Coloreá el escote y el corpiño en crema champán hacia durazno claro, resaltando el encaje con suaves sombras beige doradas.',
      tip: 'Dejar el centro del pecho más luminoso le da un volumen delicado de alta costura.',
      action: 'color'
    },
    {
      title: 'Cinturón y moño rosa durazno',
      instruction:
        'Pintá el cinturón y el moño en rosa coral pastel con sombritas cálidas dentro del nudo y bajo los dobleces de los lazos.',
      tip: 'Ese pequeño toque coral en la cintura ilumina todo el vestido.',
      action: 'color'
    },
    {
      title: 'Volados superiores y panel en crema',
      instruction:
        'Aplicá marfil crema luminoso en la primera cascada y el panel central, fundiendo un rubor durazno suave hacia abajo y en los pliegues.',
      tip: 'Pasar el lápiz apenas apoyado mantiene el aspecto etéreo de la gasa de baile.',
      action: 'color'
    },
    {
      title: 'Degrade rosa durazno en volados bajos',
      instruction:
        'Pintá las dos grandes capas inferiores en degradado suave de rosa pastel hacia durazno miel en el ruedo, dejando el volado final en crema claro y destellos dorados.',
      tip: 'Ese degrade cálido al final de la falda hace que parezca iluminada por luces mágicas.',
      action: 'color'
    },
    {
      title: 'Sombra en el piso y toque final',
      instruction:
        'Completá la lámina pintando la sombra ovalada beige muy suave debajo de la base del maniquí y los últimos brillitos suaves.',
      tip: '¡Bravo, Oli! Cerraste toda la sección de ropa anime con un vestido de gala inolvidable.',
      action: 'color'
    }
  ],
  strokes: []
};
