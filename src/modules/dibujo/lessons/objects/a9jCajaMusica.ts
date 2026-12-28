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

/** Sección 9: Accesorios y Objetos Cute — Lección A9j (30 micro-pasos) */
export const A9J_LESSON: DrawingLesson = {
  id: 'anime-caja-musica-bailarina',
  code: 'A9j',
  levelId: 'nivel-anime-objetos',
  order: 69,
  title: 'Caja de Música con Bailarina',
  subtitle: 'Cajita celeste vintage con tapa nube abierta, terciopelo rosa, espejo dorado y bailarina girando',
  emoji: '🎵',
  category: 'anime-objetos',
  difficulty: 'Maestría',
  durationMinutes: 25,
  materials: ANIME_MATERIALS,
  ...animeSteps('caja-musica-bailarina'),
  steps: [
    {
      title: 'Óvalo base del cuerpo inferior',
      instruction:
        'Con lápiz celeste suave trazá un óvalo grande horizontal en la mitad baja de la hoja para encajar el cuerpo ancho de la caja de música.',
      tip: 'Asegurate de dejar bastante espacio arriba para abrir la tapa grande tipo nube.',
      action: 'suave'
    },
    {
      title: 'Óvalo superior y profundidad de la caja',
      instruction:
        'Subí los bordes laterales cortos y dibujá un segundo óvalo achatado arriba para el borde abierto, sumando tres marquitas donde irán las patitas doradas.',
      tip: 'Que las paredes bajen apenitas curvas hace que la cajita parezca de porcelana bombé.',
      action: 'suave'
    },
    {
      title: 'Tapa abierta en forma de nube',
      instruction:
        'Desde el borde trasero derecho levantá un óvalo inclinado hacia arriba formando la tapa abierta de la caja y marcá la bisagra central.',
      tip: 'Inclinarla un poquito atrás de la bailarina crea un escenario perfecto.',
      action: 'suave'
    },
    {
      title: 'Óvalo del espejo dentro de la tapa',
      instruction:
        'En la mitad derecha de la tapa abierta trazá un óvalo vertical siguiendo la inclinación para ubicar el espejo dorado barroco.',
      tip: 'Reservar ese espacio a la derecha deja el centro libre para la figurita.',
      action: 'suave'
    },
    {
      title: 'Eje y silueta de la bailarina',
      instruction:
        'En el medio del óvalo inferior marcá un cilindrito para la base giratoria y encima la guía liviana de la bailarina: cabeza, brazos en arco, tutú y piernitas.',
      tip: 'Una figura de líneas simples ayuda a equilibrar la postura en puntas antes de vestirla.',
      action: 'suave'
    },
    {
      title: 'Llave de cuerda y sombra ovalada',
      instruction:
        'Cerrá las guías celestes con el palito y óvalo de la llave a la derecha de la caja y la sombra ovalada amplia abajo de las patitas.',
      tip: '¡Súper estructura, Oli! Esta obra de maestría va a quedar espectacular.',
      action: 'suave'
    },
    {
      title: 'Bailarina: cabecita, rodete y brazos',
      instruction:
        'Con lápiz grafito bocetá la cabeza inclinada de la bailarina con su rodete prolijo, ojitos cerrados serenos y ambos brazos alzados formando una corona elegante.',
      tip: 'Curvar suave las muñecas y deditos le da mucha gracia clásica.',
      action: 'normal'
    },
    {
      title: 'Tutú vaporoso y piernitas en puntas',
      instruction:
        'Dibujá el corpiño ajustado, la falda ancha de tul en capas onduladas y las dos piernas cruzadas suavemente apoyando sus zapatillas de punta.',
      tip: 'Hacé el borde del tutú con ondas irregulares para que se vea súper liviano.',
      action: 'normal'
    },
    {
      title: 'Base giratoria y detalles del mecanismo',
      instruction:
        'Debajo de los pies dibujá el pequeño pedestal cilíndrico con su doble borde dorado y el soporte discreto del mecanismo adentro de la caja.',
      tip: 'Asegurate de que las zapatillas apoyen justo sobre el centro de la tapa redonda.',
      action: 'normal'
    },
    {
      title: 'Espejo ovalado con marco barroco',
      instruction:
        'En la derecha de la tapa interior bocetá el óvalo del cristal liso rodeado de un marco de volutas doradas con un pequeño moñito arriba.',
      tip: 'Simplificá las volutas en curvas simétricas para que se vean delicadas.',
      action: 'normal'
    },
    {
      title: 'Interior acolchado de la tapa',
      instruction:
        'Delineá el contorno festoneado tipo nube de la tapa abierta con su doble borde dorado y los gajos suaves acolchados en la tela interior.',
      tip: 'Unos botoncitos chiquitos en los pliegues convierten la tapa en terciopelo capitoné.',
      action: 'normal'
    },
    {
      title: 'Canto exterior de la tapa y bisagra',
      instruction:
        'A la derecha y arriba de la tapa trazá el espesor exterior celeste siguiendo el borde nube y la bisagra alargada donde une con la base.',
      tip: 'Mostrar el grosor del borde vuelve muchísimo más realista el objeto abierto.',
      action: 'normal'
    },
    {
      title: 'Interior capitoné de la base',
      instruction:
        'Rodeando la bailarina dibujá el borde festoneado superior de la caja y la pared interior acolchada con pliegues y botoncitos suaves.',
      tip: 'Hacé los pliegues curvos siguiendo la redondez interior de la cajita.',
      action: 'normal'
    },
    {
      title: 'Cuerpo exterior bombé y patitas',
      instruction:
        'Trazá los lóbulos curvos de la pared celeste exterior y las tres patitas doradas esculpidas (la del frente más grande, una izquierda y otra derecha).',
      tip: 'Las patitas en forma de garra curva sostienen la caja con mucho encanto vintage.',
      action: 'normal'
    },
    {
      title: 'Filigranas, perlitas y llave de cuerda',
      instruction:
        'Agregá los arabescos dorados con hileras de puntitos perlados sobre los paneles celestes y la llave de cuerda tallada saliendo del lado derecho.',
      tip: 'Curvá las filigranas siguiendo la panza de cada lóbulo.',
      action: 'normal'
    },
    {
      title: 'Notas musicales y destellitos',
      instruction:
        'Cerrá el boceto dibujando las tres notitas musicales flotando (una doble a la izquierda, una arriba y otra chiquita a la derecha) más puntitos luminosos.',
      tip: '¡Parece que casi se escucha la melodía! Lista para pasar a microfibra.',
      action: 'normal'
    },
    {
      title: 'Tinta en la bailarina y base',
      instruction:
        'Con microfibra negra firme pero delicada entintá a la bailarina completa desde el rodete y los brazos hasta el tutú ondulado, las zapatillas y su pedestal.',
      tip: 'Usá tu trazo más finito en la carita y las manos para mantener su dulzura.',
      action: 'firme'
    },
    {
      title: 'Tinta en notas y espejo dorado',
      instruction:
        'Entintá las tres notas musicales flotantes, el óvalo del cristal del espejo y los rulos ornamentados de su marco.',
      tip: 'Trazar una sola vez el óvalo del vidrio lo mantiene súper nítido.',
      action: 'firme'
    },
    {
      title: 'Tinta en la tapa nube abierta',
      instruction:
        'Repasá el borde festoneado dorado de la tapa, el grosor exterior derecho, las ondas interiores acolchadas y la bisagra trasera.',
      tip: 'Dejá más livianas las líneas de los pliegues capitoné que el borde exterior.',
      action: 'firme'
    },
    {
      title: 'Tinta en borde e interior inferior',
      instruction:
        'Entintá el borde ondulado de la caja abierta y la pared interior mullida que rodea la base giratoria.',
      tip: 'Saltá con cuidado los pies y el pedestal de la bailarina.',
      action: 'firme'
    },
    {
      title: 'Tinta en cuerpo bombé y patitas',
      instruction:
        'Pasá a negro firme los gajos curvos exteriores de la caja y las patitas doradas esculpidas abajo.',
      tip: 'Engrosá apenas la línea inferior de apoyo de cada patita para asentar el peso.',
      action: 'firme'
    },
    {
      title: 'Tinta en filigranas y perlitas',
      instruction:
        'Repasá con pulso suave los adornos dorados y los puntitos en relieve sobre el frente celeste de la caja.',
      tip: 'Esas decoraciones finitas son el sello mágico de una caja antigua.',
      action: 'firme'
    },
    {
      title: 'Tinta en la llave de cuerda',
      instruction:
        'Completá el entintado pasando la llave metálica ornamentada que asoma en el costado derecho de la caja.',
      tip: '¡Brillante, Oli! Lograste entintar una pieza súper compleja.',
      action: 'firme'
    },
    {
      title: 'Goma limpia sobre toda la hoja',
      instruction:
        'Esperá a que seque toda la tinta y borrá despacito los óvalos celestes y el lápiz grafito sobrante.',
      tip: 'Limpiá alrededor de los bracitos y las notas con mucho cuidado.',
      action: 'goma'
    },
    {
      title: 'Bailarina en tonos piel y rosa tul',
      instruction:
        'Pintá la piel de la bailarina en durazno clarito, su cabello en rubio miel suave y el corpiño junto con el tutú en rosa pastel con sombras rosadas en las capas.',
      tip: 'Dejar las puntas del tutú casi blancas lo hace lucir vaporoso.',
      action: 'color'
    },
    {
      title: 'Terciopelo rosa acolchado',
      instruction:
        'Coloreá todo el interior de la tapa y de la base en rosa terciopelo suave, oscureciendo delicadamente las hendiduras de cada pliegue capitoné.',
      tip: 'El centro claro en cada almohadilla da una sensación real de tela mullida.',
      action: 'color'
    },
    {
      title: 'Celeste pastel en caja y tapa',
      instruction:
        'Pintá los lóbulos exteriores de la caja y el borde trasero de la tapa en celeste pastel con sombritas gris azulado debajo del reborde y entre gajos.',
      tip: 'Un toque de brillo blanco en la curva izquierda del cuerpo imita porcelana laqueada.',
      action: 'color'
    },
    {
      title: 'Oro vintage en marcos, patitas y llave',
      instruction:
        'Coloreá los bordes dorados, las filigranas, las perlitas, las tres patitas, la llave de cuerda, el pedestal y el marco del espejo en amarillo dorado con sombras ocre.',
      tip: 'El contraste del dorado tibio con el celeste y el rosa es pura magia.',
      action: 'color'
    },
    {
      title: 'Espejo celeste, notas y brillos',
      instruction:
        'Pintá el espejo en gris celeste muy pálido con franjas blancas diagonales de reflejo, las notas en dorado suave y los destellitos luminosos dentro de la caja.',
      tip: 'Esas franjas diagonales blancas hacen que el espejo parezca reflejar luz de verdad.',
      action: 'color'
    },
    {
      title: 'Sombra en el piso y toque final',
      instruction:
        'Terminá pintando la sombra ovalada beige suave debajo de la caja y sus patitas para apoyar esta joyita musical sobre la hoja.',
      tip: '¡Felicitaciones, Oli! Cerraste la sección de objetos con una caja de música inolvidable.',
      action: 'color'
    }
  ],
  strokes: []
};
