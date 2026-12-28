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

/** Sección 7: Chibis Adorables — Lección A7f (30 micro-pasos) */
export const A7F_LESSON: DrawingLesson = {
  id: 'anime-chibi-pintora-pincel',
  code: 'A7f',
  levelId: 'nivel-anime-chibi',
  order: 45,
  title: 'Chibi Pintora con Pincel Gigante',
  subtitle: 'Chibi artista de boina verde salvia, delantal celeste manchadito y pincel gigante goteando pintura rosa',
  emoji: '🎨',
  category: 'anime-chibi',
  difficulty: 'Intermedio',
  durationMinutes: 21,
  materials: ANIME_MATERIALS,
  ...animeSteps('chibi-pintora-pincel'),
  steps: [
    {
      title: 'Óvalo de la cabeza chibi',
      instruction:
        'Con lápiz celeste suave trazá un óvalo ancho en el centro superior para encajar la cabeza de la pintora, dejando margen arriba para la boina.',
      tip: 'Dejá también un poco de espacio libre a la derecha porque las cerdas del pincel gigante suben hasta allí.',
      action: 'suave'
    },
    {
      title: 'Cruz central del rostro',
      instruction:
        'Dibujá el eje vertical centrado y la línea horizontal baja que ubicará la mirada alegre y el flequillo ondulado.',
      tip: 'Una pose frontal clara ayuda a que el pincel diagonal resalte muchísimo por contraste.',
      action: 'suave'
    },
    {
      title: 'Boina ladeada y óvalos de ojos',
      instruction:
        'Encima de la cabeza trazá un óvalo inclinado hacia la derecha para la boina artística con su pequeño cabito arriba, y ubicá los dos óvalos grandes de los ojos.',
      tip: 'Ladear la boina unos grados le da al instante ese look bohemio y creativo de pintora.',
      action: 'suave'
    },
    {
      title: 'Trapecio del delantal y vestido',
      instruction:
        'Debajo de la cabeza dibujá el trapecio del cuerpito vestido con delantal sobre la falda acampanada.',
      tip: 'Marcá suaves dos tirantes en los hombros para saber dónde cruza el delantal.',
      action: 'suave'
    },
    {
      title: 'Eje diagonal del pincel gigante',
      instruction:
        'Trazá una línea diagonal larga desde abajo a la izquierda hasta arriba a la derecha para el mango del pincel, con un óvalo gordo en la punta para las cerdas.',
      tip: 'Usar una línea guía recta desde el inicio garantiza que el mango del pincel no salga torcido.',
      action: 'suave'
    },
    {
      title: 'Piernitas, botitas y base',
      instruction:
        'Completá las guías celestes bajando dos cilindros cortos para las piernas, los óvalos de las botitas y una elipse suave en el piso.',
      tip: '¡Excelente, Oli! Ya tenés toda la estructura celeste lista para el boceto en grafito.',
      action: 'suave'
    },
    {
      title: 'Ojos turquesa brillantes y boca feliz',
      instruction:
        'Con lápiz grafito bocetá ambos ojos grandes con pestañas firmes, estrellitas brillantes y circulitos blancos, más las cejitas contentas, la boca abierta y el rubor.',
      tip: 'Dejá espacio limpio para las dos estrellitas doradas que iluminarán los iris verde agua.',
      action: 'normal'
    },
    {
      title: 'Carita redonda y flequillo ondulado',
      instruction:
        'Delineá las mejillas suaves y el flequillo en mechones ondulados que caen con gracia sobre la frente.',
      tip: 'Darle movimiento curvo a las puntas del flequillo combina hermoso con la melena rizada.',
      action: 'normal'
    },
    {
      title: 'Melena naranja miel hasta los hombros',
      instruction:
        'Dibujá ambos costados de la melena ondulada cayendo detrás de las mejillas y rozando los hombros con puntitas sueltas.',
      tip: 'Dejá asomar la oreja derecha entre los rizos justo cerca del mango del pincel.',
      action: 'normal'
    },
    {
      title: 'Boina verde salvia con cabito',
      instruction:
        'Sobre el óvalo superior bocetá la boina mullida con un par de pliegues curvos en la tela y su cabito cortito parado arriba.',
      tip: 'Hacé el borde inferior de la boina abrazando con suavidad la curvatura de la cabeza.',
      action: 'normal'
    },
    {
      title: 'Mango de madera y dos manitos',
      instruction:
        'Bocetá el mango grueso del pincel (más finito abajo y más ancho hacia arriba) y las dos manitos sujetándolo con firmeza frente al cuerpo.',
      tip: 'Fijate que los dedos de la mano izquierda descansen por delante del mango y la derecha lo rodee desde abajo.',
      action: 'normal'
    },
    {
      title: 'Virola plateada y cerdas con pintura',
      instruction:
        'Continuando el mango trazá el casquillo metálico con sus dos anillos, las cerdas anchas abiertas y la pintura espesa rosa goteando desde la punta hacia abajo.',
      tip: 'Curvar la punta de las cerdas hacia arriba y soltar una gota colgando da un efecto súper divertido.',
      action: 'normal'
    },
    {
      title: 'Blusa abullonada y delantal celeste',
      instruction:
        'Detrás del pincel dibujá el cuello redondo de la blusa crema, las mangas cortas abullonadas y los tirantes del delantal bajando hacia el pecho.',
      tip: 'Hacé las líneas del delantal bien claras detrás del mango para que el pincel quede claramente en primer plano.',
      action: 'normal'
    },
    {
      title: 'Falda del vestido y lacito trasero',
      instruction:
        'Trazá el borde inferior redondeado del delantal, el moño del lazo asomando atrás a la derecha y la falda crema con sus ondas suaves abajo.',
      tip: 'Anotá unas marquitas suaves en el delantal donde irán las manchitas de pintura de colores.',
      action: 'normal'
    },
    {
      title: 'Piernitas y medias crema',
      instruction:
        'Dibujá ambas piernas bajando parejas desde debajo del vestido hasta el borde de las medias cortas.',
      tip: 'Mantené una pequeña separación entre las piernas para darle una postura firme y decidida.',
      action: 'normal'
    },
    {
      title: 'Botitas con cordones y sombra guía',
      instruction:
        'Cerrá el boceto trazando las botitas marrones cortas con sus cordones cruzados y suelas redonditas, más el óvalo de apoyo debajo.',
      tip: 'Dos crucecitas chiquitas sobre cada empeine ya alcanzan para leer los cordones.',
      action: 'normal'
    },
    {
      title: 'Tinta en ojos, sonrisa y rubor',
      instruction:
        'Con microfibra negra repasá firme ambos ojos (cuidando el contorno grueso y las estrellitas), las cejas, la boca abierta feliz y el rubor.',
      tip: 'Alivianá apenitas la línea de la lengua para que la sonrisa se vea tierna y suave.',
      action: 'firme'
    },
    {
      title: 'Tinta en carita, melena y boina',
      instruction:
        'Entintá el contorno facial, el flequillo, las ondas de la melena y toda la boina verde salvia con su cabito superior.',
      tip: 'Curvá las líneas internas de la boina suavemente para acompañar el volumen de la tela.',
      action: 'firme'
    },
    {
      title: 'Tinta en pincel gigante y manitos',
      instruction:
        'Repasá en negro firme el mango de madera, las dos manitos sujetándolo, el casquillo metálico, las cerdas y la gotita de pintura rosa.',
      tip: 'Usar regla opcional o apoyar la muñeca en el papel ayuda a que los bordes del mango salgan derechos.',
      action: 'firme'
    },
    {
      title: 'Tinta en blusa y delantal celeste',
      instruction:
        'Entintá el cuello, las mangas abullonadas, los tirantes y el cuerpo del delantal cuidando detenerte justo en el borde del pincel.',
      tip: 'Mantener esas interrupciones limpias da una ilusión perfecta de profundidad.',
      action: 'firme'
    },
    {
      title: 'Tinta en falda y lacito del delantal',
      instruction:
        'Pasá a tinta negra la falda crema con su borde ondeado y el lacito atado atrás a la derecha.',
      tip: 'No entintes las manchitas de pintura del delantal: quedarán mucho más lindas hechas directo a color.',
      action: 'firme'
    },
    {
      title: 'Tinta en piernitas y medias',
      instruction:
        'Repasá las líneas de ambas piernas y los bordes superiores de las medias cortas.',
      tip: 'Un trazo seguro y liviano deja las piernas bien limpias y equilibradas.',
      action: 'firme'
    },
    {
      title: 'Tinta en las botitas con cordones',
      instruction:
        'Completá el entintado pasando a negro firme ambas botitas, las suelas y los cordones cruzados.',
      tip: 'Cuidá los espacios pequeñitos entre cada cruce de cordón para que no se empaste la tinta.',
      action: 'firme'
    },
    {
      title: 'Goma limpia sobre toda la hoja',
      instruction:
        'Esperá a que seque bien la tinta y borrá todas las guías celestes y el grafito sobrante.',
      tip: 'Pasá la goma con calma cerca de la gota de pintura rosa para conservar su borde nítido.',
      action: 'goma'
    },
    {
      title: 'Ojos turquesa, piel y sonrisa',
      instruction:
        'Pintá los iris en verde agua turquesa con brillos dorados y blancos, la boquita rosada y aplicá piel durazno suave en rostro, manos y piernas con rubor.',
      tip: 'Esos ojos aguamarina combinan precioso con el pelirrojo miel y la boina salvia.',
      action: 'color'
    },
    {
      title: 'Pelo naranja miel y boina salvia',
      instruction:
        'Coloreá la melena ondulada en naranja durazno miel dejando luces cálidas arriba, y pintá la boina en verde salvia pastel con sombrita abajo.',
      tip: 'Usar un toque apenas más oscuro donde apoya la boina resalta el volumen de la tela.',
      action: 'color'
    },
    {
      title: 'Blusa crema y delantal manchadito',
      instruction:
        'Pintá la blusa y falda en crema marfil y el delantal con su lazo en celeste pastel, sumando pequeñas manchitas alegres en amarillo, rosa y lila sobre el frente.',
      tip: 'Poner manchitas de distintos tamaños hace que el delantal parezca usado en pleno taller.',
      action: 'color'
    },
    {
      title: 'Pincel de madera y virola plateada',
      instruction:
        'Coloreá el mango gigante en marrón madera cálido dejando una veta más clara a lo largo, y pintá el casquillo metálico en gris plateado con brillo vertical.',
      tip: 'Esa franja clara de brillo en el metal hace que el pincel se vea súper realista.',
      action: 'color'
    },
    {
      title: 'Cerdas, pintura rosa y botitas',
      instruction:
        'Pintá la base de las cerdas en crema beige con rayitas suaves, la pintura espesa y su gota en rosa pastel brillante, y las botitas en marrón cálido.',
      tip: 'Dejar un brillito blanco sobre la pintura rosa le da aspecto fresco y recién mojado.',
      action: 'color'
    },
    {
      title: 'Sombra en el piso y toque final',
      instruction:
        'Terminá sumando una sombra ovalada beige suave debajo de las botitas y revisando los últimos brillos en la boina y los ojos.',
      tip: '¡Una artista con toda la onda, Oli! Tu chibi pintora quedó lista para llenar la hoja de color.',
      action: 'color'
    }
  ],
  strokes: []
};
