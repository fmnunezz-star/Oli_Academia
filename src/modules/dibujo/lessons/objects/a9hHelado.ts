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

/** Sección 9: Accesorios y Objetos Cute — Lección A9h (30 micro-pasos) */
export const A9H_LESSON: DrawingLesson = {
  id: 'anime-helado-triple-kawaii',
  code: 'A9h',
  levelId: 'nivel-anime-objetos',
  order: 67,
  title: 'Helado Triple Kawaii',
  subtitle: 'Cucurucho de tres bochas: menta con chips, vainilla y frutilla con cobertura, barquillo y cereza',
  emoji: '🍦',
  category: 'anime-objetos',
  difficulty: 'Base',
  durationMinutes: 16,
  materials: ANIME_MATERIALS,
  ...animeSteps('helado-triple-kawaii'),
  steps: [
    {
      title: 'Eje vertical y triángulo del cucurucho',
      instruction:
        'Con lápiz celeste suave trazá una línea vertical centrada y un triángulo invertido bien angosto y alto para encajar el cucurucho abajo.',
      tip: 'Asegurate de que la punta de abajo caiga justo sobre el eje para que el helado quede equilibrado.',
      action: 'suave'
    },
    {
      title: 'Bochas guía apiladas',
      instruction:
        'Sobre el cucurucho apilá tres círculos achatados uno arriba del otro para las tres bochas: menta abajo, vainilla al medio y frutilla arriba.',
      tip: 'Superponé apenitas cada círculo con el anterior para que parezcan bien apoyadas.',
      action: 'suave'
    },
    {
      title: 'Faja del servilletero de papel',
      instruction:
        'A mitad de altura del triángulo dibujá dos líneas curvas paralelas que marcan dónde irá la faja de papel que envuelve el cono.',
      tip: 'Curvar las líneas hacia abajo acompaña la forma redonda del cucurucho.',
      action: 'suave'
    },
    {
      title: 'Círculo de la cereza y cabito',
      instruction:
        'Arriba de la bocha superior trazá un circulito pequeño para la cereza brillante y una curva cortita subiendo hacia la derecha para su cabito.',
      tip: 'Dejar la cereza centrada corona toda la torre dulce.',
      action: 'suave'
    },
    {
      title: 'Rectángulo inclinado del barquillo',
      instruction:
        'A la derecha de la bocha de frutilla trazá un rectángulo angosto inclinado hacia afuera para ubicar el rollito de barquillo.',
      tip: 'Inclinarlo unos cuarenta grados le da dinamismo a la silueta vertical.',
      action: 'suave'
    },
    {
      title: 'Marcas de destellos y sombra ovalada',
      instruction:
        'Completá las guías celestes con el óvalo pequeño debajo de la punta del cono y las marquitas a los lados para los destellos.',
      tip: '¡Genial, Oli! Ya tenés la torre helada lista para bocetar a lápiz.',
      action: 'suave'
    },
    {
      title: 'Cereza brillante y cabito curvo',
      instruction:
        'Con lápiz grafito delineá la cereza redondita con su pequeña hendidura arriba y el cabito curvo afinándose hacia el medio y ensanchando en la punta.',
      tip: 'Un trazo suave para el cabito lo hace lucir natural y fresco.',
      action: 'normal'
    },
    {
      title: 'Barquillo rayado en espiral',
      instruction:
        'Detrás de la derecha de la bocha alta dibujá el cilindro del barquillo con su boca ovalada arriba y franjas diagonales en espiral.',
      tip: 'Curvar apenas las rayitas hace que el barquillo se vea redondo de verdad.',
      action: 'normal'
    },
    {
      title: 'Bocha de frutilla con glaseado',
      instruction:
        'Bocetá la bocha superior esponjosa con ondas suaves abajo y sumá la cobertura espesa derritiéndose con una gotita larga cayendo a la derecha.',
      tip: 'Hacer una gota más larga que las demás le da muchísima frescura al dibujo.',
      action: 'normal'
    },
    {
      title: 'Estrellitas y chispitas de colores',
      instruction:
        'Sobre el glaseado de frutilla repartí tres estrellitas gorditas de cinco puntas y varias chispitas alargadas en distintos ángulos.',
      tip: 'No las pongas en fila: desordenalas un poquito para que parezcan recién espolvoreadas.',
      action: 'normal'
    },
    {
      title: 'Bocha central de vainilla',
      instruction:
        'Debajo de la de frutilla dibujá la bocha de vainilla con un borde inferior bien ondulado y mullido abrazando la capa siguiente.',
      tip: 'Ensanchar un poquito las mejillas laterales le da sensación de helado cremoso.',
      action: 'normal'
    },
    {
      title: 'Bocha inferior de menta granizada',
      instruction:
        'Trazá la bocha de menta cayendo sobre el cucurucho con pliegues cremosos y repartí pequeños trocitos irregulares de chocolate por toda su superficie.',
      tip: 'Variar el tamaño y la forma de los chips hace que parezcan chocolate real picado.',
      action: 'normal'
    },
    {
      title: 'Contorno del cucurucho y punta',
      instruction:
        'Bajá los bordes del cono con su doblez frontal curvo debajo de la menta hasta cerrar en la punta redondeada de abajo.',
      tip: 'Un cucurucho ligeramente curvo en la punta se ve mucho más tierno que uno filoso.',
      action: 'normal'
    },
    {
      title: 'Faja de papel festoneada',
      instruction:
        'Rodeando la mitad baja del cucurucho dibujá el envoltorio de papel con pequeñas ondas arriba y un borde liso curvo abajo.',
      tip: 'Hacé que la faja sobresalga apenitas de los costados del cono para que se note el papel.',
      action: 'normal'
    },
    {
      title: 'Trama romboidal de waffle',
      instruction:
        'En las zonas descubiertas del cucurucho arriba y en la punta dibujá líneas diagonales paralelas cruzadas en dos direcciones formando rombos.',
      tip: 'Mantené las líneas de la rejilla bien suaves para que no opaquen la crema.',
      action: 'normal'
    },
    {
      title: 'Destellos laterales y cierre',
      instruction:
        'Cerrá el boceto sumando los tres destellitos de cuatro puntas flotando a la izquierda y derecha del helado.',
      tip: '¡Qué delicia, Oli! Todo quedó bien equilibrado para entintar.',
      action: 'normal'
    },
    {
      title: 'Tinta en cereza y barquillo',
      instruction:
        'Con microfibra negra firme repasá la cereza, su cabito curvo y el barquillo inclinado con sus franjas diagonales.',
      tip: 'Dejá un huequito limpio cerca de la izquierda de la cereza para el brillo blanco.',
      action: 'firme'
    },
    {
      title: 'Tinta en cobertura y chispitas',
      instruction:
        'Entintá el contorno de la bocha de frutilla, las curvas jugosas del glaseado cayendo y cada estrellita y chispita con trazo liviano.',
      tip: 'Hacer las chispas con líneas delgaditas evita que queden pesadas.',
      action: 'firme'
    },
    {
      title: 'Tinta en la bocha de vainilla',
      instruction:
        'Repasá los costados redondeados y los bordes ondulados inferiores de la bocha del medio.',
      tip: 'Variar levemente el ancho de la curva le da un toque súper orgánico y tierno.',
      action: 'firme'
    },
    {
      title: 'Tinta en menta y chips de chocolate',
      instruction:
        'Pasá a negro firme la bocha inferior con su caída sobre el cucurucho y repasá cada trocito irregular de chocolate.',
      tip: 'No aprietes demasiado en los chips: se verán todavía más ricos pintados de marrón.',
      action: 'firme'
    },
    {
      title: 'Tinta en faja de papel festoneada',
      instruction:
        'Entintá primero la faja de papel con sus ondas arriba y curva inferior porque pasa por delante del cono.',
      tip: 'Hacer primero lo que está adelante asegura empalmes súper limpios.',
      action: 'firme'
    },
    {
      title: 'Tinta en cucurucho y rejilla',
      instruction:
        'Repasá el contorno del waffle cone hasta la punta y dibujá muy finitas las líneas diagonales cruzadas en la parte alta y la puntita.',
      tip: 'Dejá la trama interior delicada para que no compita con el borde exterior.',
      action: 'firme'
    },
    {
      title: 'Tinta en destellos flotantes',
      instruction:
        'Terminá el entintado pasando suavemente los tres destellos de cuatro puntas que brillan a los costados.',
      tip: '¡Genial! Tu entintado quedó digno de una heladería japonesa.',
      action: 'firme'
    },
    {
      title: 'Goma limpia sobre toda la hoja',
      instruction:
        'Cuando seque por completo la microfibra, borrá con suavidad el eje vertical, los círculos celestes y las líneas auxiliares.',
      tip: 'Limpiá con cuidado sobre la punta del cono para no doblar la hoja.',
      action: 'goma'
    },
    {
      title: 'Cereza roja y barquillo tostado',
      instruction:
        'Pintá la cereza en rojo brillante dejando un reflejo blanco, el cabito en marrón rojizo y el barquillo alternando franjas crema y caramelo.',
      tip: 'El contraste de tonos cálidos arriba dirige enseguida la mirada a la cereza.',
      action: 'color'
    },
    {
      title: 'Frutilla rosa y cobertura brillante',
      instruction:
        'Coloreá la bocha superior en rosa pastel, el glaseado en rosa apenas más vivo con reflejos blancos y las estrellitas en amarillo, lila y celeste suave.',
      tip: 'Pintar la gota caída con un brillito lateral la hace lucir tentadora.',
      action: 'color'
    },
    {
      title: 'Vainilla crema y menta granizada',
      instruction:
        'Pintá la bocha del medio en amarillo vainilla muy tierno y la inferior en verde menta pastel rellenando los chips con marrón chocolate.',
      tip: 'Agregá una sombrita suave debajo de cada bocha para separar bien los tres sabores.',
      action: 'color'
    },
    {
      title: 'Cucurucho dorado con relieve',
      instruction:
        'Coloreá el waffle cone en beige miel tostado oscureciendo apenas un lado de cada rombo y debajo del borde de menta.',
      tip: 'Esos triangulitos sombreados hacen que el cucurucho se vea crocante.',
      action: 'color'
    },
    {
      title: 'Faja de papel crema y destellos',
      instruction:
        'Pintá el envoltorio en blanco crema suave con sombreado beige hacia el lado derecho, y dale un tono dorado cálido a los destellos.',
      tip: 'Dejar el centro iluminado resalta el volumen redondeado del cono.',
      action: 'color'
    },
    {
      title: 'Sombra en el piso y toque final',
      instruction:
        'Cerrá pintando la sombra ovalada beige clarito debajo de la punta del cucurucho para apoyar tu helado triple en la hoja.',
      tip: '¡Un helado triple kawaii increíble, Oli! Ideal para una tarde de verano.',
      action: 'color'
    }
  ],
  strokes: []
};
