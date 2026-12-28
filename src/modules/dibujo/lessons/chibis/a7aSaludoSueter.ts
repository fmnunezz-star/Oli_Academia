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

/** Sección 7: Chibis Adorables — Lección A7a (30 micro-pasos) */
export const A7A_LESSON: DrawingLesson = {
  id: 'anime-chibi-saludo-sueter-celeste',
  code: 'A7a',
  levelId: 'nivel-anime-chibi',
  order: 40,
  title: 'Chibi Saludando Feliz',
  subtitle: 'Chibi sonriente de melena castaña con moño durazno, suéter celeste, pollera plisada crema y manito saludando',
  emoji: '👋',
  category: 'anime-chibi',
  difficulty: 'Base',
  durationMinutes: 18,
  materials: ANIME_MATERIALS,
  ...animeSteps('chibi-saludo-sueter-celeste'),
  steps: [
    {
      title: 'Óvalo grande de la cabeza chibi',
      instruction:
        'Con lápiz celeste bien suave trazá un óvalo ancho apenas inclinado hacia la izquierda en la mitad superior de la hoja para encajar la cabeza chibi.',
      tip: 'En el estilo chibi la cabeza ocupa casi la mitad del personaje: eso la hace súper tierna desde el primer trazo.',
      action: 'suave'
    },
    {
      title: 'Cruz central del rostro',
      instruction:
        'Dibujá el eje vertical acompañando la inclinación de la cabeza y cruzalo con una curva horizontal baja para ubicar los ojos.',
      tip: 'Poner la línea de los ojos por debajo del centro del óvalo deja una frente amplia y mejillas redonditas.',
      action: 'suave'
    },
    {
      title: 'Óvalos de ojos y volumen del flequillo',
      instruction:
        'Sobre la línea horizontal marcá dos óvalos grandes para los ojos y rodeá la cabeza con un arco externo que marque el volumen de la melena bob.',
      tip: 'Hacé el arco del pelo apenas más ancho a los lados para que la melena envuelva suave las mejillas.',
      action: 'suave'
    },
    {
      title: 'Trapecio del suéter y pollera',
      instruction:
        'Debajo de la barbilla trazá un trapecio cortito para el suéter celeste y una campana suave abajo para ubicar la pollera plisada.',
      tip: 'Un torso chiquito y compacto mantiene la proporción clásica chibi de dos cabezas de alto.',
      action: 'suave'
    },
    {
      title: 'Brazos abiertos y saludo arriba',
      instruction:
        'Sacá una guía curva del brazo izquierdo hacia abajo y otra del brazo derecho levantado hacia la derecha, con un circulito arriba para la mano que saluda.',
      tip: 'Levantar el codo con energía ya transmite todo el entusiasmo del saludo antes de dibujar los dedos.',
      action: 'suave'
    },
    {
      title: 'Piernitas, zapatos y base',
      instruction:
        'Completá las guías celestes bajando dos cilindros cortitos para las piernas, dos óvalos para los zapatos y una elipse suave en el piso.',
      tip: '¡Genial, Oli! Ya tenés toda la base celeste lista para pasar al boceto con lápiz grafito.',
      action: 'suave'
    },
    {
      title: 'Ojos ámbar grandes con estrellitas',
      instruction:
        'Con lápiz grafito dibujá ambos ojos grandes con pestaña superior gruesa, iris redondos, una estrellita brillante y dos reflejos en cada uno.',
      tip: 'Dejá los brillos bien limpios adentro del iris para que la mirada irradie alegría.',
      action: 'normal'
    },
    {
      title: 'Cejitas, sonrisa abierta y rubor',
      instruction:
        'Bocetá las dos cejas curvas bien arriba, la boquita abierta contenta con la línea suave de la lengua y las rayitas diagonales de rubor en ambas mejillas.',
      tip: 'Una sonrisa redondeada al centro y más alta en las comisuras da ese gesto dulce y sincero.',
      action: 'normal'
    },
    {
      title: 'Contorno de la carita y flequillo',
      instruction:
        'Delineá las mejillas gorditas con el mentón suave y trazá el flequillo recto dividido en mechones suaves con puntitas livianas sobre la frente.',
      tip: 'Dejá pequeñas aberturas entre los mechones para que se asome la piel de la frente y el pelo respire.',
      action: 'normal'
    },
    {
      title: 'Melena bob y moño durazno',
      instruction:
        'Dibujá la melena bob ondulada que rodea ambos lados del rostro hasta los hombros, sumando los mechoncitos sueltos laterales y el moño pequeño arriba a la derecha.',
      tip: 'Hacé las dos orejitas del moño redondeadas y las cintas cortitas siguiendo la curva del pelo.',
      action: 'normal'
    },
    {
      title: 'Suéter celeste y cuello redondo',
      instruction:
        'Sobre el trapecio del torso trazá el cuello acanalado del suéter, los hombros suaves, los pliegues livianos del pecho y el borde elástico de la cintura.',
      tip: 'Unas poquitas rayitas verticales en el cuello y en el borde inferior alcanzan para sugerir tejido suave.',
      action: 'normal'
    },
    {
      title: 'Manga levantada y mano saludando',
      instruction:
        'Bocetá la manga derecha subiendo hacia el costado con su puño acanalado y la manito abierta mostrando los cinco deditos separados en pleno saludo.',
      tip: 'Curvá apenas el pulgar hacia adentro y abrí los otros cuatro dedos en abanico.',
      action: 'normal'
    },
    {
      title: 'Manga izquierda y mano abierta',
      instruction:
        'Dibujá la manga izquierda inclinada hacia abajo con su puño tejido y la manito abierta acompañando el equilibrio del saludo.',
      tip: 'Hacé la mano izquierda un poquito más relajada y con los dedos juntos salvo el pulgar.',
      action: 'normal'
    },
    {
      title: 'Pollera plisada crema',
      instruction:
        'Debajo del suéter trazá la pollera acampanada con el borde inferior levemente ondulado y las líneas verticales suaves de cada tabla o pliegue.',
      tip: 'Acompañá el movimiento de la campana abriendo un poquito las rayitas hacia afuera.',
      action: 'normal'
    },
    {
      title: 'Piernitas y medias con volado',
      instruction:
        'Bajá ambas piernitas derechas y cerrá a media pantorrilla el borde ondulado tipo volado de las medias cortas.',
      tip: 'Unos arquitos pequeños en el borde superior hacen que las medias se vean súper tiernas.',
      action: 'normal'
    },
    {
      title: 'Zapatitos Mary Jane y sombra guía',
      instruction:
        'Terminá el boceto dibujando ambos zapatitos redondeados con la tirita superior y su hebilla, más el óvalo suave de apoyo debajo.',
      tip: 'Revisá de lejos que la cabeza, la pollera y los pies estén bien alineados antes de entintar.',
      action: 'normal'
    },
    {
      title: 'Tinta en ojos, sonrisa y rubor',
      instruction:
        'Con microfibra negra repasá firme los dos ojos (cuidando el contorno grueso de arriba y los brillos), las cejitas, la boca alegre y las rayitas del rubor.',
      tip: 'Apoyá el antebrazo firme sobre la mesa para que el trazo de las pestañas salga súper prolijo.',
      action: 'firme'
    },
    {
      title: 'Tinta en carita, melena y moño',
      instruction:
        'Entintá el contorno redondo de la cara, cada mechón del flequillo, la melena bob ondulada con sus pelitos sueltos y el moño arriba a la derecha.',
      tip: 'Seguí cada mecha hasta la punta soltando presión al final para un acabado estilo anime.',
      action: 'firme'
    },
    {
      title: 'Tinta en el suéter celeste',
      instruction:
        'Pasá a microfibra firme el cuello tejido, los hombros, el cuerpo del suéter y las marquitas del borde elástico inferior.',
      tip: 'Hacé las rayitas del tejido un poco más livianas que el contorno exterior del buzo.',
      action: 'firme'
    },
    {
      title: 'Tinta en ambos brazos y manitos',
      instruction:
        'Repasá con tinta negra las dos mangas con sus puños acanalados, la manito levantada saludando y la otra mano abierta hacia abajo.',
      tip: 'Trazá con cuidado las separaciones entre los deditos para que queden claros y delicados.',
      action: 'firme'
    },
    {
      title: 'Tinta en la pollera plisada',
      instruction:
        'Entintá el contorno exterior de la pollera, el borde inferior ondulado y cada línea vertical de las tablas.',
      tip: 'Mantené las líneas internas de los pliegues firmes pero livianas para conservar el vuelo.',
      action: 'firme'
    },
    {
      title: 'Tinta en piernitas y medias',
      instruction:
        'Repasá las líneas de las piernas y los bordes volados de ambas medias cortas.',
      tip: 'Dibujá cada onduleta del borde despacito para que las medias se vean prolijas y suaves.',
      action: 'firme'
    },
    {
      title: 'Tinta en los zapatitos Mary Jane',
      instruction:
        'Completá el entintado pasando a negro firme los dos zapatitos redondeados, la tirita superior y la suela.',
      tip: 'Dejá limpia la hebilla chiquita de cada zapato para que resalte al colorear.',
      action: 'firme'
    },
    {
      title: 'Goma limpia sobre toda la hoja',
      instruction:
        'Esperá a que seque bien la tinta y borrá con cuidado todas las guías celestes y el grafito que haya quedado debajo.',
      tip: 'Pasá la goma siempre en un mismo sentido cerca de la mano que saluda para no doblar el papel.',
      action: 'goma'
    },
    {
      title: 'Ojos miel, sonrisa y rubor rosado',
      instruction:
        'Pintá los iris en marrón cálido con degrade ámbar brillante abajo (respetando las estrellitas blancas), la boca en rosa suave y un rubor tierno en las mejillas.',
      tip: 'Dejar la parte baja del iris más dorada ilumina toda la carita chibi al instante.',
      action: 'color'
    },
    {
      title: 'Pelo castaño brillante y moño durazno',
      instruction:
        'Coloreá la melena bob y el flequillo en castaño cálido dejando una banda clara de brillo en la parte superior, y pintá el moño en rosa durazno suave.',
      tip: 'Sumar un tono castaño apenitas más oscuro cerca de las puntas y detrás del cuello da volumen real.',
      action: 'color'
    },
    {
      title: 'Piel cálida en carita, manos y piernas',
      instruction:
        'Aplicá un tono piel durazno muy suave en la cara, el cuello, ambas manitos y las piernas, con sombritas delicadas debajo del flequillo y la pollera.',
      tip: 'Apenas apoyes el lápiz en la piel para mantener ese acabado limpio y luminoso.',
      action: 'color'
    },
    {
      title: 'Suéter celeste pastel con sombras',
      instruction:
        'Pintá todo el suéter y sus puños en celeste pastel suave, oscureciendo apenas debajo del mentón, en los pliegues de los codos y en el borde acanalado.',
      tip: 'Los pliegues suaves debajo de los brazos hacen que el suéter parezca calentito y mullido.',
      action: 'color'
    },
    {
      title: 'Pollera crema, medias y zapatitos',
      instruction:
        'Coloreá la pollera plisada en crema marfil con sombras beige suaves en cada tabla, dejá las medias blancas con sombrita tibia y pintá los zapatitos en marrón caramelo.',
      tip: 'Usar beige clarito adentro de los pliegues resalta muchísimo las tablas sin ensuciar el crema.',
      action: 'color'
    },
    {
      title: 'Sombra en el piso y toque final',
      instruction:
        'Terminá sumando una sombra ovalada beige muy suave debajo de los zapatitos para que tu chibi saludando quede bien apoyada en la hoja.',
      tip: '¡Hermosa, Oli! Tu chibi saludando quedó súper alegre, dulce y lista para abrir la sección.',
      action: 'color'
    }
  ],
  strokes: []
};
