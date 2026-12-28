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

/** Sección 8: Fantasía y Magia — Lección A8d (promovida desde A8-4 · 30 micro-pasos) */
export const A8D_LESSON: DrawingLesson = {
  id: 'anime-unicornio-crin-arcoiris',
  code: 'A8d',
  levelId: 'nivel-anime-fantasia',
  order: 53,
  title: 'Unicornio Anime con Crin Arcoíris',
  subtitle: 'Unicornio bebé sentado con cuerno en espiral dorado, ojos galaxia y crin y cola pastel',
  emoji: '🦄',
  category: 'anime-fantasia',
  difficulty: 'Base',
  durationMinutes: 20,
  materials: ANIME_MATERIALS,
  ...animeSteps('unicornio-crin-arcoiris'),
  steps: [
    {
      title: 'Óvalo grande de la cabeza',
      instruction:
        'Con lápiz celeste suave trazá un óvalo ancho redondeado apenas inclinado hacia la izquierda para encajar la cabeza tierna del unicornio.',
      tip: 'Hacé la cabeza bien grande respecto al cuerpo para conseguir esa proporción chibi adorable.',
      action: 'suave'
    },
    {
      title: 'Cruz facial y óvalos de ojos',
      instruction:
        'Dibujá el eje vertical y la curva horizontal siguiendo la inclinación y ubicá dos círculos grandes separados para los ojos.',
      tip: 'Dejá espacio cómodo entre los dos ojos para el hocico chiquito y la sonrisa alegre.',
      action: 'suave'
    },
    {
      title: 'Cono del cuerno y dos orejas',
      instruction:
        'Encima de la frente levantá un cono fino inclinado a la izquierda para el cuerno y sumá dos triángulos redondeados a los lados para las orejas.',
      tip: 'Dejá buena altura arriba de la hoja para que el cuerno no quede apretado.',
      action: 'suave'
    },
    {
      title: 'Volumen guía de la crin ondulada',
      instruction:
        'Envolvé ambos costados de la cabeza con grandes curvas suaves que marcan hasta dónde caerán los mechones de la crin arcoíris.',
      tip: 'Imaginala como dos nubes onduladas abrazando la carita.',
      action: 'suave'
    },
    {
      title: 'Óvalo del cuerpo y cuatro patitas',
      instruction:
        'Debajo de la cabeza ubicá un cuerpo gordito sentado con dos patitas rectas al frente y dos óvalos chiquitos a los costados para las patas traseras.',
      tip: 'Apoyá las cuatro pezuñas casi a la misma altura para que quede bien sentado.',
      action: 'suave'
    },
    {
      title: 'Curva de la cola y sombra',
      instruction:
        'Completá las guías celestes con una curva en "S" subiendo detrás a la derecha para la cola esponjosa y el óvalo de sombra en la base.',
      tip: '¡Súper prolijo, Oli! Ya tenemos al unicornio encajado para dibujar sus detalles.',
      action: 'suave'
    },
    {
      title: 'Ojos galaxia grandes y brillantes',
      instruction:
        'Con lápiz grafito bocetá ambos ojos redondos con pestañas curvas gruesas, iris luminosos, brillos blancos y dos estrellitas adentro de cada uno.',
      tip: 'Dejar chispitas blancas en distinta posición da una mirada mágica y súper viva.',
      action: 'normal'
    },
    {
      title: 'Hocico, sonrisita y rubor tierno',
      instruction:
        'Dibujá las dos cejas finas, las fosas nasales chiquitas, la boca abierta feliz con su lengüita y las rayitas diagonales de rubor en ambas mejillas.',
      tip: 'Curvá el contorno del hocico bien redondito para reforzar la expresión bebé.',
      action: 'normal'
    },
    {
      title: 'Cuerno mágico en espiral',
      instruction:
        'Transformá el cono superior en el cuerno redondeado con bandas diagonales curvas de abajo hacia arriba que forman el dibujo en espiral.',
      tip: 'Curvá cada rayita hacia arriba para que se note el volumen cilíndrico del cuerno.',
      action: 'normal'
    },
    {
      title: 'Dos orejas peluditas con interior',
      instruction:
        'Delineá ambas orejas puntiagudas pero suaves y dibujá el contorno interno dejando espacio para pintar de rosa clarito.',
      tip: 'Hacé las orejitas apenitas distintas en ángulo para acompañar la inclinación de la cabeza.',
      action: 'normal'
    },
    {
      title: 'Flequillo arcoíris y remolinos',
      instruction:
        'Bocetá los mechones curvos del flequillo cayendo entre las orejas y alrededor del cuerno con puntas sueltas en rulo.',
      tip: 'Combiná mechones anchos y finitos para que el pelo parezca súper esponjoso.',
      action: 'normal'
    },
    {
      title: 'Crin larga a izquierda y derecha',
      instruction:
        'Trazá las olas abundantes de la crin bajando a ambos costados de la carita hasta las puntas enroscadas sobre el pecho y hombros.',
      tip: 'Agregá líneas internas largas para separar después los distintos tonos del arcoíris.',
      action: 'normal'
    },
    {
      title: 'Pecho mullido y patitas delanteras',
      instruction:
        'Dibujá dos o tres mechoncitos suaves en el pecho y las dos patitas delanteras firmes terminadas en pezuñas redondeadas.',
      tip: 'Separar la pezuña con una sola línea curva le da estructura de caballito tierno.',
      action: 'normal'
    },
    {
      title: 'Patitas traseras y lomo sentado',
      instruction:
        'Bocetá la curva del lomo y ambas patas traseras asomando dobladas a izquierda y derecha con sus pezuñas ovaladas.',
      tip: 'Mostrá ligeramente inclinada la planta de las pezuñas traseras para darle realismo chibi.',
      action: 'normal'
    },
    {
      title: 'Gran cola esponjosa arcoíris',
      instruction:
        'Convertí la curva guía de la derecha en mechones rizados y mullidos que caen hacia la base con divisores suaves internos.',
      tip: 'Seguí las mismas curvas de la crin para que la melena y la cola combinen perfecto.',
      action: 'normal'
    },
    {
      title: 'Estrellitas flotantes y cierre',
      instruction:
        'Cerrá el boceto agregando destellos de cuatro puntas y puntitos mágicos distribuidos alrededor del unicornio.',
      tip: 'Poné estrellitas más grandes a los costados y más chiquitas arriba cerca del cuerno.',
      action: 'normal'
    },
    {
      title: 'Tinta en ojos, hocico y sonrisa',
      instruction:
        'Con microfibra negra repasá firme ambos ojos, las pestañas marcadas, las cejas, la nariz, la boca abierta y las rayitas suaves del rubor.',
      tip: 'Respetá los círculos y estrellitas blancas dentro de los ojos al entintar el borde.',
      action: 'firme'
    },
    {
      title: 'Tinta en cuerno y ambas orejas',
      instruction:
        'Entintá el contorno del cuerno con sus curvas en espiral y el borde exterior e interior de las dos orejas.',
      tip: 'Alivianá apenitas el pulso en las líneas internas del cuerno y las orejas.',
      action: 'firme'
    },
    {
      title: 'Tinta en el flequillo y remolinos',
      instruction:
        'Pasá a negro firme los mechones superiores que abrazan la base del cuerno y caen suaves sobre la frente.',
      tip: 'Seguí la dirección de cada rizo de un solo trazo seguro para que queden sedosos.',
      action: 'firme'
    },
    {
      title: 'Tinta en crin lateral arcoíris',
      instruction:
        'Entintá toda la melena ondulada de izquierda y derecha dejando finas las líneas que separan cada mechón de color.',
      tip: 'Esas líneas suaves hacen que los degradados pastel se vean súper ordenados.',
      action: 'firme'
    },
    {
      title: 'Tinta en pecho y patas delanteras',
      instruction:
        'Repasá los pelitos del pecho, las dos patas frontales y sus pezuñas redondeadas con contornos limpios.',
      tip: 'Dejá la base de apoyo firme para que el unicornio se sienta bien asentado.',
      action: 'firme'
    },
    {
      title: 'Tinta en patas traseras y lomo',
      instruction:
        'Entintá la curva suave del lomo y ambas patas traseras dobladas con sus pezuñas redondeadas.',
      tip: 'Mantené las curvas bien redondas para conservar el aire dulce de bebé.',
      action: 'firme'
    },
    {
      title: 'Tinta en cola y destellos mágicos',
      instruction:
        'Completá el entintado pasando a negro los mechones de la cola esponjosa y bien suaves las estrellitas flotantes.',
      tip: 'Repasá cada destello apenas rozando el papel para que luzcan livianitos.',
      action: 'firme'
    },
    {
      title: 'Goma limpia en toda la hoja',
      instruction:
        'Esperá a que seque bien la microfibra y borrá todas las guías celestes y trazos de grafito sobrantes.',
      tip: '¡Impecable, Oli! Ahora llega la parte más divertida: ¡pintar el arcoíris pastel!',
      action: 'goma'
    },
    {
      title: 'Ojos galaxia, boquita y orejas',
      instruction:
        'Pintá los ojos en degradado índigo y lavanda cuidando las chispas blancas, la lengüita en rosa coral, el rubor y el interior rosado de ambas orejas.',
      tip: 'Oscurecer apenitas la parte superior del iris hace que el brillo resalte muchísimo.',
      action: 'color'
    },
    {
      title: 'Cuerno dorado con destello pastel',
      instruction:
        'Coloreá el cuerno en amarillo oro suave con sombreado crema miel en cada espiral y un pequeño toque celeste y rosa muy tenue en las curvas.',
      tip: 'Dejá un hilo claro bajando por el frente del cuerno para que parezca pulido.',
      action: 'color'
    },
    {
      title: 'Crin superior rosa, durazno y cielo',
      instruction:
        'Pintá los mechones de arriba y el flequillo alternando rosa pastel, amarillo crema, durazno suave y celeste cielo fundidos entre sí.',
      tip: 'Superponé apenitas cada color sobre el siguiente para que no queden cortes bruscos.',
      action: 'color'
    },
    {
      title: 'Crin inferior y cola arcoíris pastel',
      instruction:
        'Completá los rizos bajos de la melena y toda la cola esponjosa con transiciones de menta, celeste, lavanda, amarillo y rosa.',
      tip: 'Podés dejar pequeños puntitos claros en los rizos como si tuvieran polvito mágico.',
      action: 'color'
    },
    {
      title: 'Pelaje crema y pezuñas lavanda',
      instruction:
        'Sombreá muy suave el cuerpo blanco crema con beige tibio bajo el cuello y la pancita, y pintá las cuatro pezuñas en violeta lavanda pastel.',
      tip: 'En personajes blancos, el papel limpio funciona como la luz principal.',
      action: 'color'
    },
    {
      title: 'Destellos dorados y sombra suave',
      instruction:
        'Terminá coloreando las estrellitas flotantes en amarillo dorado claro y la sombra ovalada beige bajo el unicornio y su cola.',
      tip: '¡Un unicornio bebé digno de un cuento de arcoíris, Oli!',
      action: 'color'
    }
  ],
  strokes: []
};
