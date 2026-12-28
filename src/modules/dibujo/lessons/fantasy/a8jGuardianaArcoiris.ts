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

/** Sección 8: Fantasía y Magia — Lección A8j (promovida desde A8-10 · 30 micro-pasos) */
export const A8J_LESSON: DrawingLesson = {
  id: 'anime-guardiana-arcoiris-baculo',
  code: 'A8j',
  levelId: 'nivel-anime-fantasia',
  order: 59,
  title: 'Guardiana del Arcoíris con Báculo',
  subtitle: 'Heroína mágica con cola alta, báculo de arcoíris con nubes y cinta luminosa flotando',
  emoji: '🌈',
  category: 'anime-fantasia',
  difficulty: 'Maestría',
  durationMinutes: 26,
  materials: ANIME_MATERIALS,
  ...animeSteps('guardiana-arcoiris-baculo'),
  steps: [
    {
      title: 'Óvalo de la cabeza y cruz',
      instruction:
        'Con lápiz celeste suave trazá un óvalo ancho en la zona alta derecha con la cruz facial apenas girada hacia la izquierda.',
      tip: 'Dejá buen espacio a la izquierda para encajar el báculo alto y su gran arcoíris.',
      action: 'suave'
    },
    {
      title: 'Cola alta y gran moño superior',
      instruction:
        'Arriba a la derecha marcá dos óvalos suaves para el moño enorme y la cola esponjosa cayendo alegremente hacia el costado.',
      tip: 'Ese peinado bien alto transmite energía y alegría desde el primer boceto.',
      action: 'suave'
    },
    {
      title: 'Torso y falda en capas',
      instruction:
        'Debajo de la cabeza ubicá un torso cortito con cintura marcada y una campana ancha acampanada para la falda mágica con volados.',
      tip: 'Incliná apenas la cadera para darle dinamismo de pose heroica.',
      action: 'suave'
    },
    {
      title: 'Línea del báculo y arco superior',
      instruction:
        'A la izquierda trazá una línea diagonal larga bajando de arriba a la derecha hacia el centro, con un semicírculo arriba para el arcoíris del báculo.',
      tip: 'Mantener el báculo recto y firme hace que se vea verdaderamente mágico.',
      action: 'suave'
    },
    {
      title: 'Brazos y pose alegre de piernas',
      instruction:
        'Conectá el brazo izquierdo hacia el palo del báculo, abrí el derecho hacia afuera, y trazá la pierna izquierda firme y la derecha levantada atrás.',
      tip: 'Ese pasito con un pie alzado le da vida y movimiento al dibujo.',
      action: 'suave'
    },
    {
      title: 'Cinta envolvente y sombra ovalada',
      instruction:
        'Cerrá las guías celestes con un lazo ancho en forma de "S" rodeando la espalda de lado a lado y la sombra ovalada debajo de las botitas.',
      tip: '¡Espectacular encaje, Oli! Ahora vamos a detallar esta heroína del arcoíris.',
      action: 'suave'
    },
    {
      title: 'Ojos arcoíris y sonrisa radiante',
      instruction:
        'Con lápiz grafito bocetá ambos ojos grandes llenos de brillos blancos, pestañas marcadas, cejitas alegres, naricita puntito, sonrisa abierta y rubor.',
      tip: 'La boca bien abierta y las cejas elevadas muestran entusiasmo puro.',
      action: 'normal'
    },
    {
      title: 'Flequillo y cola alta con moño',
      instruction:
        'Delineá la carita, el flequillo largo, los rizos laterales con puntas suaves, el moño grande en lo alto y la cola esponjosa cayendo a la derecha.',
      tip: 'Hacé las puntas de la cola curvas y sueltas para que parezca mecerse en el viento.',
      action: 'normal'
    },
    {
      title: 'Cuello marinero y mangas cortas',
      instruction:
        'Bocetá el cuello estilo marinero con borde ondeado, el moñito del pecho, las dos mangas cortas abullonadas y el cinturón con moño a la derecha.',
      tip: 'Esos pliegues chiquitos en la cintura preparan el vuelo de la falda.',
      action: 'normal'
    },
    {
      title: 'Falda mágica en doble volado',
      instruction:
        'Dibujá las dos capas acampanadas llenas de ondas, la banda interior de colores arcoíris y el volado blanco asomando abajo.',
      tip: 'Alterná curvas hacia adentro y afuera para que la falda gire con naturalidad.',
      action: 'normal'
    },
    {
      title: 'Brazos y manos expresivas',
      instruction:
        'Trazá el brazo izquierdo con los deditos cerrados sosteniendo el báculo y el derecho abierto con la palma extendida hacia la derecha.',
      tip: 'Asegurate de que los dedos abracen por delante el palo dorado.',
      action: 'normal'
    },
    {
      title: 'Piernas y botitas con alitas',
      instruction:
        'Bocetá la pierna izquierda apoyada recta, la derecha flexionada atrás y las dos botitas arcoíris con pequeñas alitas blancas en los costados.',
      tip: 'Un par de plumitas cortas en cada bota completa el aire celestial del look.',
      action: 'normal'
    },
    {
      title: 'Remate arcoíris con nubes y estrella',
      instruction:
        'En la punta del báculo dibujá el arco de cuatro franjas curvas, dos nubecitas esponjosas en los extremos y arriba una estrella alada dorada.',
      tip: 'Agregá las volutas y el collarín dorado justo debajo del arcoíris.',
      action: 'normal'
    },
    {
      title: 'Vara dorada y punta inferior',
      instruction:
        'Delineá los dos bordes paralelos del palo del báculo pasando por detrás de la mano y cerralo abajo con un pequeño remate en forma de rombo.',
      tip: 'Mantener el mismo grosor arriba y abajo hace que parezca bien torneado.',
      action: 'normal'
    },
    {
      title: 'Gran cinta arcoíris envolvente',
      instruction:
        'Trazá la cinta translúcida que nace junto al báculo, serpentea por detrás de la espalda y vuelve a aparecer con curva ancha a la derecha.',
      tip: 'Dejá espacios finos internos para pintar después sus franjas pastel.',
      action: 'normal'
    },
    {
      title: 'Chispas y destellos mágicos',
      instruction:
        'Cerrá el boceto dibujando pequeñas estrellas de cuatro puntas y puntitos flotando alrededor del báculo y la cinta.',
      tip: 'Agrupá algunos destellos cerca de la estrella superior para destacar el brillo.',
      action: 'normal'
    },
    {
      title: 'Tinta en ojos, sonrisa y carita',
      instruction:
        'Con microfibra negra firme entintá ambos ojos (protegiendo los brillitos blancos), pestañas, cejas, naricita, sonrisa abierta y contorno del rostro.',
      tip: 'Alivianá el trazo en el interior de la boca para que quede bien alegre.',
      action: 'firme'
    },
    {
      title: 'Tinta en cabello, moño y cola',
      instruction:
        'Repasá el flequillo, las puntas curvas del pelo lateral, el gran moño arcoíris de arriba y la cola alta esponjosa.',
      tip: 'Hacé las líneas de los mechones internos más finas que la silueta.',
      action: 'firme'
    },
    {
      title: 'Tinta en vestido, lazos y volados',
      instruction:
        'Entintá el cuello marinero, el moño del pecho, las mangas abullonadas, el cinturón con moño lateral y todas las capas onduladas de la falda.',
      tip: 'Seguí las ondas de un solo trazo fluido para que la tela parezca liviana.',
      action: 'firme'
    },
    {
      title: 'Tinta en brazos y manos',
      instruction:
        'Pasá a negro firme ambos brazos, los dedos sosteniendo el báculo y la mano derecha extendida en el aire.',
      tip: 'Cuidá que los nudillos queden delante del palo para dar profundidad real.',
      action: 'firme'
    },
    {
      title: 'Tinta en piernas y botitas aladas',
      instruction:
        'Entintá ambas piernas, los detalles de las botitas acordonadas y las pequeñas alitas blancas en los laterales.',
      tip: 'Hacé bien firmes las curvas de la suela apoyada en el suelo.',
      action: 'firme'
    },
    {
      title: 'Tinta completa del báculo mágico',
      instruction:
        'Repasá la estrella alada superior, el arcoíris con sus divisiones finitas, las nubes, los adornos dorados y la vara larga hasta la punta.',
      tip: 'Usá regla opcional solo para chequear que los dos lados del palo queden parejos.',
      action: 'firme'
    },
    {
      title: 'Tinta suave en cinta y chispas',
      instruction:
        'Terminá pasando con presión muy liviana a tinta la cinta envolvente del fondo y las estrellitas flotantes.',
      tip: 'Al hacerla más suave, la cinta parecerá hecha de pura luz.',
      action: 'firme'
    },
    {
      title: 'Goma limpia en toda la hoja',
      instruction:
        'Esperá a que la microfibra seque por completo y borrá todas las guías celestes y restos de lápiz grafito.',
      tip: '¡Brilla incluso en blanco y negro, Oli! Ahora a disfrutar con el arcoíris pastel.',
      action: 'goma'
    },
    {
      title: 'Piel, rubor y ojitos arcoíris',
      instruction:
        'Coloreá la piel durazno suave con rubor en mejillas, la lengüita rosa y pintá los iris mezclando celeste cielo arriba con dorado pastel abajo.',
      tip: 'Respetar los brillitos blancos hace que los ojos parezcan joyas luminosas.',
      action: 'color'
    },
    {
      title: 'Pelo durazno y puntas arcoíris',
      instruction:
        'Pintá el cabello en rubio durazno claro fundiendo tonos rosa, menta y celeste pastel en las puntas de la cola y melena, y el moño igual.',
      tip: 'Dejá una banda casi blanca cruzando la frente para ese brillo típico anime.',
      action: 'color'
    },
    {
      title: 'Vestido crema con volados arcoíris',
      instruction:
        'Rellená el cuerpo del vestido en crema marfil con el cuello bordeado en rosa, cinturón dorado y las capas bajas de la falda en franjas pastel arcoíris.',
      tip: 'Mantené todos los colores bien claritos para que el conjunto luzca etéreo.',
      action: 'color'
    },
    {
      title: 'Botitas arcoíris con alitas blancas',
      instruction:
        'Pintá ambas botas con degradados suaves de celeste, rosa, amarillo y menta, dejando bien blanquitas las alitas y cordones.',
      tip: 'Un sombreado lavanda tenue bajo las plumitas hace resaltar cada alita.',
      action: 'color'
    },
    {
      title: 'Báculo dorado y arcoíris con nubes',
      instruction:
        'Coloreá la vara, los adornos y la estrella superior en amarillo dorado suave, el arco con franjas pastel y sombritas lavanda muy leves en las nubes.',
      tip: 'Dejá un halo amarillo difuso alrededor de la estrella de la punta.',
      action: 'color'
    },
    {
      title: 'Cinta luminosa y sombra en el piso',
      instruction:
        'Terminá matizando la cinta flotante en rosa, amarillo, menta y lila translúcidos, los destellos dorados y una sombra ovalada beige bajo las botitas.',
      tip: '¡Súper épica, Oli! Completaste toda la colección de Fantasía y Magia.',
      action: 'color'
    }
  ],
  strokes: []
};
