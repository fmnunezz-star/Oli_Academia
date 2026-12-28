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

/** Sección 7: Chibis Adorables — Lección A7h (30 micro-pasos) */
export const A7H_LESSON: DrawingLesson = {
  id: 'anime-chibi-cocinera-cupcake',
  code: 'A7h',
  levelId: 'nivel-anime-chibi',
  order: 47,
  title: 'Chibi Cocinera con Cupcake',
  subtitle: 'Chibi pastelera de dos trenzas con gorro de chef y moño rosa sosteniendo un cupcake con cereza y chispitas',
  emoji: '🧁',
  category: 'anime-chibi',
  difficulty: 'Base',
  durationMinutes: 20,
  materials: ANIME_MATERIALS,
  ...animeSteps('chibi-cocinera-cupcake'),
  steps: [
    {
      title: 'Óvalo centrado de la cabeza',
      instruction:
        'Con lápiz celeste suave trazá un óvalo bien redondo centrado apenas arriba del medio para encajar la cabeza de la pastelera.',
      tip: 'Dejá bastante espacio arriba de la cabeza porque el gorro de chef es alto y súper esponjoso.',
      action: 'suave'
    },
    {
      title: 'Cruz simétrica del rostro',
      instruction:
        'Marcá el eje vertical justo al centro y cruzalo con la línea curva horizontal baja para alinear ambos ojos y la sonrisa.',
      tip: 'En una pose frontal simétrica, centrar bien la cruz hace que el cupcake y el gorro queden impecables.',
      action: 'suave'
    },
    {
      title: 'Gorro de chef y óvalos de ojos',
      instruction:
        'Encima de la cabeza dibujá la banda curva del gorro y una nube ancha y redondita arriba; luego ubicá los dos óvalos grandes de los ojos.',
      tip: 'Anotá un circulito en la banda derecha para recordar dónde irá el moñito rosa.',
      action: 'suave'
    },
    {
      title: 'Dos trenzas y campana del vestido',
      instruction:
        'A ambos lados debajo de las mejillas trazá dos óvalos cortos para las trenzas; debajo del cuello dibujá la campana del vestido y el delantal.',
      tip: 'Dejar las trenzas apenas abiertas hacia afuera enmarca súper lindo el cupcake central.',
      action: 'suave'
    },
    {
      title: 'Óvalo guía del cupcake al frente',
      instruction:
        'Justo delante del pecho trazá un trapecio invertido para el pirotín y un triángulo redondeado encima para la crema y la cereza.',
      tip: 'Ubicar el cupcake en el centro exacto lo vuelve la estrella total del retrato.',
      action: 'suave'
    },
    {
      title: 'Piernitas, zapatitos y base',
      instruction:
        'Cerrá las guías celestes bajando dos cilindros cortitos para las piernas, dos óvalos para los zapatos y una elipse suave en el piso.',
      tip: '¡Bárbaro, Oli! Ya tenés toda la estructura pastelera armada en celeste.',
      action: 'suave'
    },
    {
      title: 'Ojos ámbar brillantes y sonrisa',
      instruction:
        'Con lápiz grafito bocetá ambos ojos grandes con estrellita dorada y circulitos blancos, cejas alegres, boquita abierta feliz con lengüita y el rubor en ambas mejillas.',
      tip: 'Alinear el centro de la sonrisa con la cereza del cupcake arma un eje súper armonioso.',
      action: 'normal'
    },
    {
      title: 'Carita redonda y flequillo castaño',
      instruction:
        'Delineá las mejillas suaves y el flequillo dividido en mechones curvos que enmarcan la frente y bajan a los costados.',
      tip: 'Dejá dos mechoncitos finos cayendo delante de las mejillas para un look cálido y tierno.',
      action: 'normal'
    },
    {
      title: 'Dos trencitas con puntas atadas',
      instruction:
        'Sobre los óvalos laterales dibujá ambas trenzas entrelazando óvalos en diagonal hacia abajo, con su colita cortita abierta al final de cada una.',
      tip: 'Solo tres o cuatro eslabones bien marcados por trenza ya las hacen súper claras y adorables.',
      action: 'normal'
    },
    {
      title: 'Gorro esponjoso de chef y moño',
      instruction:
        'Bocetá los cuatro lóbulos grandes y blanditos del gorro con pliegues suaves hacia la banda lisa y el moñito rosa en el lado derecho.',
      tip: 'Hacé el contorno del gorro bien abombado para que parezca recién almidonado.',
      action: 'normal'
    },
    {
      title: 'Cupcake con crema, chispitas y cereza',
      instruction:
        'Trazá el pirotín con sus rayitas verticales suaves, el remolino en capas de la crema pastelera, varias chispitas diminutas y la cereza redonda con tallito arriba.',
      tip: 'Dibujá la cereza como un circulito perfecto con un tallo finito curvo hacia la derecha.',
      action: 'normal'
    },
    {
      title: 'Brazos y manitos sosteniendo',
      instruction:
        'Bocetá las dos mangas cortas abullonadas del vestido y ambos brazos abrazando desde los costados el pirotín del cupcake con los deditos redondeados.',
      tip: 'Esconder un poquito los bordes inferiores del pirotín detrás de los dedos da volumen real.',
      action: 'normal'
    },
    {
      title: 'Delantal verde menta y bolsillo',
      instruction:
        'Debajo del cupcake dibujá la falda semicircular del delantal con su bolsillo crema redondeado al centro y el borde festoneado de volados abajo.',
      tip: 'Hacé los arquitos del encaje inferior bien parejos siguiendo la curva del delantal.',
      action: 'normal'
    },
    {
      title: 'Falda crema con ondas suaves',
      instruction:
        'Completá alrededor del delantal la falda del vestido crema con sus dos costados abiertos y pequeños pliegues curvos.',
      tip: 'Dejar asomar un poquito del vestido detrás del delantal enriquece muchísimo la silueta.',
      action: 'normal'
    },
    {
      title: 'Piernitas y medias blancas',
      instruction:
        'Dibujá ambas piernas derechas bajando juntas desde la falda hasta el borde liso de las medias cortas.',
      tip: 'Asegurate de que ambos bordes superiores de las medias queden exactamente a la misma altura.',
      action: 'normal'
    },
    {
      title: 'Zapatitos Mary Jane y apoyo guía',
      instruction:
        'Cerrá el boceto trazando los dos zapatitos redondeados con su tirita superior, la suela curva y el óvalo suave debajo en el piso.',
      tip: 'Revisá la simetría de las trenzas, el gorro y los pies antes de empezar a entintar.',
      action: 'normal'
    },
    {
      title: 'Tinta en ojos, sonrisa y rubor',
      instruction:
        'Con microfibra negra repasá firme ambos ojos (cuidando el contorno grueso y las estrellitas), las cejas, la boquita feliz y el rubor.',
      tip: 'Girar apenas la hoja al hacer los arcos superiores te da curvas súper limpias.',
      action: 'firme'
    },
    {
      title: 'Tinta en carita, flequillo y trenzas',
      instruction:
        'Entintá las mejillas, los mechones del flequillo y ambos lados del pelo hasta las dos trencitas con sus puntas atadas.',
      tip: 'Repasá cada eslabón de la trenza despacito para que el entrelazado quede clarísimo.',
      action: 'firme'
    },
    {
      title: 'Tinta en el gorro de chef y moño',
      instruction:
        'Repasá en negro firme la banda, el moño rosa de la derecha y los grandes pliegues redondeados del gorro de chef.',
      tip: 'Hacé las rayitas internas que suben desde la banda más finitas que el borde exterior.',
      action: 'firme'
    },
    {
      title: 'Tinta en el cupcake y sus detalles',
      instruction:
        'Entintá el pirotín acanalado, las curvas de la crema rosa y la cereza con su tallito fino.',
      tip: 'Dejá las chispitas de colores sin contorno negro para que después se vean bien dulces y brillantes.',
      action: 'firme'
    },
    {
      title: 'Tinta en manguitas y manitos',
      instruction:
        'Pasá a tinta negra las dos mangas abullonadas, los bracitos y los dedos que sostienen con cariño el cupcake.',
      tip: 'Cuidá los empalmes chiquitos entre las yemas de los dedos y el papel del pirotín.',
      action: 'firme'
    },
    {
      title: 'Tinta en delantal menta y vestido',
      instruction:
        'Entintá el contorno del delantal, su bolsillo redondeado, los arquitos del encaje y el borde ondulado del vestido crema.',
      tip: 'Trazá cada arquito del volado con calma para que todo el borde quede parejo y coqueto.',
      action: 'firme'
    },
    {
      title: 'Tinta en piernitas, medias y zapatos',
      instruction:
        'Completá el entintado pasando a negro firme ambas piernas, las medias cortas y los zapatitos Mary Jane con su tirita.',
      tip: 'Mantené las curvas del empeine suaves y redonditas para cerrar la silueta chibi.',
      action: 'firme'
    },
    {
      title: 'Goma limpia sobre toda la hoja',
      instruction:
        'Una vez seca la microfibra, pasá la goma blanca por toda la hoja para dejar solo el entintado limpio y sin rastros de celeste ni grafito.',
      tip: 'Pasá la goma bien suave alrededor del gorro blanco y el cupcake.',
      action: 'goma'
    },
    {
      title: 'Ojos ámbar, piel y rubor rosado',
      instruction:
        'Pintá los iris en marrón ámbar degradado con estrellita dorada, la boca en rosa suave y aplicá piel durazno delicada en rostro, manos y piernas con rubor.',
      tip: 'Ese tono cálido en la piel combina hermoso con los colores pastelería del dibujo.',
      action: 'color'
    },
    {
      title: 'Cabello castaño claro con brillos',
      instruction:
        'Coloreá el flequillo y las dos trencitas en castaño avellana claro dejando luces suaves arriba y sombras tibias adentro de cada eslabón.',
      tip: 'Sombrear los cruces de la trenza le da al instante un volumen mullido.',
      action: 'color'
    },
    {
      title: 'Gorro blanco crema y moño rosa',
      instruction:
        'Dejá el gorro de chef bien luminoso en blanco crema sombreando sus pliegues inferiores en beige tibio suave, y pintá el moñito en rosa pastel.',
      tip: 'Sombreado liviano en la base del gorro evita que se pierda contra el fondo claro.',
      action: 'color'
    },
    {
      title: 'Cupcake rosa con cereza y chispitas',
      instruction:
        'Pintá el pirotín en amarillo vainilla suave, la crema en rosa frutilla pastel, sumá chispitas celestes, amarillas y rosas, y dale brillo rojo vivo a la cereza.',
      tip: 'Dejar un puntito blanco sin pintar en la cereza hace que parezca recién glaseada.',
      action: 'color'
    },
    {
      title: 'Delantal menta, vestido y zapatos',
      instruction:
        'Coloreá el delantal en verde menta pastel dejando el bolsillo y el encaje en crema, el vestido en marfil cálido y los zapatitos en marrón chocolate.',
      tip: 'El verde menta junto al rosa de la crema arma una paleta clásica de pastelería kawaii.',
      action: 'color'
    },
    {
      title: 'Sombra en el piso y toque final',
      instruction:
        'Terminá sumando una sombra ovalada beige suave debajo de los zapatitos para apoyar bien firme a tu pequeña chef.',
      tip: '¡Para chuparse los dedos, Oli! Tu chibi cocinera con cupcake quedó digna de vidriera.',
      action: 'color'
    }
  ],
  strokes: []
};
