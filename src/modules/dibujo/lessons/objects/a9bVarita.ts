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

/** Sección 9: Accesorios y Objetos Cute — Lección A9b (30 micro-pasos) */
export const A9B_LESSON: DrawingLesson = {
  id: 'anime-varita-magica-corazon-alado',
  code: 'A9b',
  levelId: 'nivel-anime-objetos',
  order: 61,
  title: 'Varita Mágica con Corazón Alado',
  subtitle: 'Báculo encantado con gema de corazón rosado, alitas blancas, moño lila y detalles dorados',
  emoji: '🪄',
  category: 'anime-objetos',
  difficulty: 'Intermedio',
  durationMinutes: 20,
  materials: ANIME_MATERIALS,
  ...animeSteps('varita-magica-corazon-alado'),
  steps: [
    {
      title: 'Eje inclinado del báculo',
      instruction:
        'Con lápiz celeste suave trazá una línea diagonal larga inclinada hacia la derecha para marcar el eje central de la varita mágica.',
      tip: 'Esa leve inclinación hace que el dibujo se vea dinámico y listo para lanzar un hechizo.',
      action: 'suave'
    },
    {
      title: 'Corazón guía en la punta',
      instruction:
        'En la parte alta del eje dibujá un corazón grande y simétrico inclinado junto con la línea para encajar la gema central.',
      tip: 'Fijate que la punta de abajo del corazón coincida justo con tu eje diagonal.',
      action: 'suave'
    },
    {
      title: 'Arcos guía de ambas alas',
      instruction:
        'Sacá dos curvas amplias desde los costados del corazón hacia arriba y afuera para ubicar el ala izquierda más erguida y la derecha más extendida.',
      tip: 'Respetar la inclinación del corazón te ayuda a que ambas alas salgan equilibradas.',
      action: 'suave'
    },
    {
      title: 'Medias lunas y óvalo del moño',
      instruction:
        'Marcá dos arquitos pequeños en la base del corazón para las medias lunas doradas y un rectángulo redondeado debajo para el moño lila.',
      tip: 'Ubicá el centro del moño directamente sobre la línea del eje para mantener la simetría.',
      action: 'suave'
    },
    {
      title: 'Mango largo y perla inferior',
      instruction:
        'Trazá dos líneas paralelas finas bajando desde el moño hasta abajo a la izquierda y cerrá la punta con un circulito para la perla final.',
      tip: 'Un mango bien derechito hace que la varita luzca elegante y mágica.',
      action: 'suave'
    },
    {
      title: 'Cintas del moño y sombra flotante',
      instruction:
        'Completá las guías celestes con dos curvas suaves para las colas del moño y un óvalo achatado bien abajo para la sombra flotante.',
      tip: '¡Espectacular! Dejá un espacio limpio entre la punta y la sombra para que parezca levitar.',
      action: 'suave'
    },
    {
      title: 'Marco dorado del corazón',
      instruction:
        'Con lápiz grafito delineá el contorno grueso del borde dorado que abraza la gema del corazón, dejando su doble línea interior.',
      tip: 'Redondeá bien las dos curvas superiores para que el corazón se vea dulce y regordete.',
      action: 'normal'
    },
    {
      title: 'Facetas geométricas de la gema',
      instruction:
        'Dentro del corazón trazá un polígono central más chico y conectá sus vértices hacia el borde con líneas rectas para armar las facetas de cristal.',
      tip: 'Hacé las líneas de las facetas muy livianas porque después se lucirán con color y brillo.',
      action: 'normal'
    },
    {
      title: 'Medias lunas y arabescos de la base',
      instruction:
        'Debajo del corazón bocetá las dos medias lunas abrazando los costados, los rulos dorados simétricos y la piedrita redonda del centro.',
      tip: 'Curvar los rulos hacia afuera conecta suavemente el corazón con las alas.',
      action: 'normal'
    },
    {
      title: 'Ala izquierda de plumas suaves',
      instruction:
        'Sobre el arco izquierdo dibujá la pluma larga de arriba y después encadená varias plumitas redondeadas bajando hacia la media luna.',
      tip: 'Superponé una fila cortita de plumas más chicas en la base para darle volumen.',
      action: 'normal'
    },
    {
      title: 'Ala derecha desplegada',
      instruction:
        'Bocetá el ala derecha en espejo, acompañando la inclinación con una pluma superior estilizada y capas de plumas suaves abajo.',
      tip: 'Compará el ancho de las dos alas mirándolas de lejos antes de seguir.',
      action: 'normal'
    },
    {
      title: 'Lazadas y nudo del moño lila',
      instruction:
        'Alrededor del collar superior del mango dibujá el nudo redondeado y las dos lazadas amplias con pequeños pliegues saliendo hacia los lados.',
      tip: 'Curvá un poquito los bordes superiores e inferiores del moño para que se vea de seda.',
      action: 'normal'
    },
    {
      title: 'Dos cintas onduladas del moño',
      instruction:
        'Trazá las dos colas del moño cayendo con movimiento suave, la izquierda más abierta y la derecha bajando junto al mango, con puntas en "V".',
      tip: 'Darles ligeras ondas distintas hace que el lazo parezca mecerse en el aire.',
      action: 'normal'
    },
    {
      title: 'Mango con arabescos dorados',
      instruction:
        'Delineá las barras del mango con sus anillos dorados debajo del moño y los pequeños arabescos en espiral cerca de la parte superior.',
      tip: 'Usá trazos bien delicados en las filigranas para que se vean finas y delicadas.',
      action: 'normal'
    },
    {
      title: 'Remate inferior y esfera nacarada',
      instruction:
        'Completá la base del mango dibujando los dos rulos dorados de abajo, el doble anillo y la esfera redondeada en la punta.',
      tip: 'Asegurate de que el diámetro de los anillos sobresalga apenas del mango.',
      action: 'normal'
    },
    {
      title: 'Destellos mágicos y burbujitas',
      instruction:
        'Terminá el boceto sumando las estrellitas de cuatro puntas y los circulitos diminutos flotando alrededor del corazón, las alas y el moño.',
      tip: 'Alternar destellos grandes y chiquitos llena la varita de energía mágica.',
      action: 'normal'
    },
    {
      title: 'Tinta en corazón y facetas',
      instruction:
        'Con microfibra negra firme repasá el marco dorado del corazón y definí con trazos mucho más finitos o dejá suaves las facetas internas de la gema.',
      tip: 'Engrosar el borde exterior del corazón hace que la joya salte del papel.',
      action: 'firme'
    },
    {
      title: 'Tinta en medias lunas y soporte',
      instruction:
        'Entintá las dos medias lunas, los rulos ornamentales bajo el corazón, la gemita redonda y el anillo dorado del cuello.',
      tip: 'Cerrá bien prolijos los empalmes de cada espiral dorada.',
      action: 'firme'
    },
    {
      title: 'Tinta en ambas alas angelicales',
      instruction:
        'Repasá en negro limpio cada pluma larga y redondeada del ala izquierda y después las del ala derecha.',
      tip: 'Empezá desde la punta exterior de cada pluma hacia adentro para lograr curvas finas.',
      action: 'firme'
    },
    {
      title: 'Tinta en moño lila y pliegues',
      instruction:
        'Entintá el nudo central, las dos lazadas redondeadas y los pliegues internos con un trazo liviano.',
      tip: 'Dejá que las líneas de las arrugas sean más finas que el borde externo de la cinta.',
      action: 'firme'
    },
    {
      title: 'Tinta en las dos cintas flotantes',
      instruction:
        'Pasá a tinta firme ambas cintas cayendo con ondas y definí sus terminaciones cortadas en "V".',
      tip: 'Trazá cada lado de la cinta de un solo movimiento continuo para que luzca sedosa.',
      action: 'firme'
    },
    {
      title: 'Tinta en mango y perla final',
      instruction:
        'Entintá los bordes largos y rectos del mango, los anillos dorados, las filigranas y la esfera perlada de la base.',
      tip: 'Apoyar una regla suavecita en los costados largos es un gran truco si querés máxima precisión.',
      action: 'firme'
    },
    {
      title: 'Tinta en destellos flotantes',
      instruction:
        'Terminá el entintado pasando con mucho cuidado los destellos de cuatro puntas y los circulitos mágicos que rodean la varita.',
      tip: 'Mantené las líneas de las estrellitas bien finas para que se vean luminosas.',
      action: 'firme'
    },
    {
      title: 'Goma limpia sobre toda la hoja',
      instruction:
        'Cuando la tinta esté bien seca, borrá suavemente todo el eje celeste, las guías y los restos de lápiz grafito.',
      tip: '¡Qué nitidez, Oli! Tu varita mágica quedó lista para brillar con colores pastel.',
      action: 'goma'
    },
    {
      title: 'Gema de corazón rosa facetado',
      instruction:
        'Pintá cada faceta del corazón alternando rosa claro, fucsia pastel y blanco puro para simular reflejos de cristal, dejando chispas blancas arriba y abajo.',
      tip: 'Alternar tonos fríos y claros en facetas vecinas logra un efecto de gema preciosa real.',
      action: 'color'
    },
    {
      title: 'Oro cálido en marco y arabescos',
      instruction:
        'Coloreá en amarillo dorado suave el marco del corazón, las medias lunas, los rulos, los anillos y las filigranas del mango.',
      tip: 'Sumá un poquito de ocre cálido en las curvas inferiores para darle brillo metálico.',
      action: 'color'
    },
    {
      title: 'Sombras perladas en ambas alas',
      instruction:
        'Manteniendo las alas bien blancas, agregá sombritas muy delicadas en lavanda rosado clarito en la parte baja de cada pluma.',
      tip: 'Dejar las puntas de las plumas sin pintar les da un aspecto súper liviano.',
      action: 'color'
    },
    {
      title: 'Moño y cintas en lavanda pastel',
      instruction:
        'Pintá el moño y sus cintas en lila pastel suave, oscureciendo apenitas debajo del nudo y dentro de los pliegues.',
      tip: 'Un toque de luz más clarita en la parte curva de las lazadas resalta la textura satinada.',
      action: 'color'
    },
    {
      title: 'Mango marfil y perla nacarada',
      instruction:
        'Coloreá el cuerpo del mango y la bolita final en crema marfil cálido con un sombreado beige rosado suave a lo largo del lado derecho.',
      tip: 'Dejar una línea blanca fina del lado izquierdo da la ilusión de un cilindro brillante.',
      action: 'color'
    },
    {
      title: 'Destellos dorados y sombra flotante',
      instruction:
        'Pintá las estrellitas flotantes en dorado suave y agregá una sombra ovalada beige clarito bien separada abajo para hacer levitar tu varita.',
      tip: '¡Misión cumplida, Oli! Esta varita mágica parece salida de tu anime favorito.',
      action: 'color'
    }
  ],
  strokes: []
};
