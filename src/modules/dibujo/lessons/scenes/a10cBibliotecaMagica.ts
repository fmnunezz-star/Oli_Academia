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

/** Sección 10: Escenas y Fondos Anime — Lección A10c (promovida desde A10-3 · 30 micro-pasos) */
export const A10C_LESSON: DrawingLesson = {
  id: 'anime-biblioteca-magica-madera',
  code: 'A10c',
  levelId: 'nivel-anime-escenas',
  order: 72,
  title: 'Biblioteca Mágica de Madera',
  subtitle: 'Sala circular con estanterías curvas, escalera rodante, sillón celeste, vitral gótico y orbe flotante',
  emoji: '📚',
  category: 'anime-escenas',
  difficulty: 'Maestría',
  durationMinutes: 30,
  materials: ANIME_MATERIALS,
  ...animeSteps('biblioteca-magica-madera'),
  steps: [
    {
      title: 'Columnas arqueadas de la sala circular',
      instruction:
        'Con lápiz celeste suave trazá cinco columnas verticales curvándose levemente hacia adentro arriba para sugerir la biblioteca circular con cúpula.',
      tip: 'No hace falta hacer las paredes rectas: esa curva sutil abraza al espectador adentro de la torre.',
      action: 'suave'
    },
    {
      title: 'Arcos curvos de las estanterías',
      instruction:
        'Entre columna y columna dibujá tres niveles de curvas paralelas suaves que siguen el piso y el techo en círculo para ubicar los estantes.',
      tip: 'Las curvas más cercanas al medio son casi horizontales y se inclinan más cerca de los bordes.',
      action: 'suave'
    },
    {
      title: 'Ventanal arqueado del vitral',
      instruction:
        'En el panel derecho del fondo encajá un gran rectángulo alto rematado con un arco en punta suave para el ventanal de vitral.',
      tip: 'Dejá buen margen de madera arriba y a los lados para que el arco respire con elegancia.',
      action: 'suave'
    },
    {
      title: 'Óvalo de la alfombra y caja del sillón',
      instruction:
        'En el piso central trazá un óvalo grande y chato para la alfombra redonda y, encima a la izquierda, un bloque en ángulo para el sillón de orejas.',
      tip: 'Hacer la alfombra bien ancha y baja ayuda a asentar el sillón y el escritorio sobre el mismo plano.',
      action: 'suave'
    },
    {
      title: 'Mesa escritorio, lámpara y orbe',
      instruction:
        'A la derecha del sillón dibujá el prisma liviano del escritorio con cuatro patas curvas y un circulito flotando arriba para la esfera mágica.',
      tip: 'Ubicá la esfera mágica alineada con los rayos de luz que entran desde el vitral.',
      action: 'suave'
    },
    {
      title: 'Diagonal guía de la escalera',
      instruction:
        'Cerrá la base celeste trazando dos líneas inclinadas paralelas apoyadas en la estantería izquierda y uniendo con el piso para la escalera rodante.',
      tip: '¡Espectacular estructura, Oli! Ahora ya tenés una biblioteca redonda súper equilibrada para bocetar.',
      action: 'suave'
    },
    {
      title: 'Sillón celeste con almohadón mullido',
      instruction:
        'Con lápiz grafito bocetá el sillón alto de respaldo alado con sus apoyabrazos redondeados, las cuatro patas cortas curvas y el almohadón crema inclinado en el asiento.',
      tip: 'Hacé el contorno de la tela blandito y redondeado para que den ganas de sentarse a leer.',
      action: 'normal'
    },
    {
      title: 'Escritorio de madera con libro abierto',
      instruction:
        'Dibujá el escritorio de patas curvadas con su cajoncito central y tirador redondo, y encima apoyá un libro grueso abierto de páginas onduladas.',
      tip: 'Dejá las páginas un poquito arqueadas al centro para que parezca un libro recién abierto.',
      action: 'normal'
    },
    {
      title: 'Lámpara dorada y esfera flotante',
      instruction:
        'Sobre la derecha del escritorio bocetá la lámpara de pie inclinado con pantalla cónica y, sobre el libro a la izquierda, la esfera mágica rodeada de estrellitas.',
      tip: 'Dejá el contorno del orbe bien delicado para que después se vea translúcido y flotando.',
      action: 'normal'
    },
    {
      title: 'Alfombra trenzada redonda',
      instruction:
        'Definí el óvalo de la alfombra con anillos concéntricos suaves que sugieren el tejido trenzado artesanal apoyado bajo el sillón.',
      tip: 'Seguí siempre la misma forma ovalada chata en cada vuelta para que quede plana en el piso.',
      action: 'normal'
    },
    {
      title: 'Escalera de madera con rueditas',
      instruction:
        'Sobre las diagonales izquierdas dibujá la escalera alta con sus escalones parejos, los ganchos superiores sobre la barra metálica y las rueditas en la base.',
      tip: 'Revisá que cada escalón acompañe la leve inclinación en perspectiva de la pared curva.',
      action: 'normal'
    },
    {
      title: 'Arcos y columnas del vitral gótico',
      instruction:
        'Bocetá el marco profundo del ventanal arqueado con sus nervaduras curvas arriba y la grilla de rombos delicados de vidrio emplomado.',
      tip: 'Usá trazos livianos para los rombos así los colores pastel del vitral brillan con claridad.',
      action: 'normal'
    },
    {
      title: 'Estructura de columnas y repisas curvas',
      instruction:
        'Definí el espesor de los arcos verticales, los zócalos en la base, los estantes horizontales curvos y la barra horizontal de latón para la escalera.',
      tip: 'Dibujar primero toda la carpintería ordenada hace que llenar los libros después sea facilísimo.',
      action: 'normal'
    },
    {
      title: 'Libros ordenados del lado izquierdo',
      instruction:
        'Llená las estanterías izquierdas y detrás de la escalera con hileras de libros de distintas alturas y grosores, algunos apenas inclinados.',
      tip: 'Alternar un libro más alto con uno más bajo le da vida y naturalidad a la biblioteca.',
      action: 'normal'
    },
    {
      title: 'Libros del fondo, plantas y lado derecho',
      instruction:
        'Completá los libros en el sector central y derecho sumando pequeñas macetas verdes con hiedras colgantes en las repisas del medio y la derecha.',
      tip: 'Las plantitas verdes rompen la monotonía de la madera y vuelven la sala súper mágica.',
      action: 'normal'
    },
    {
      title: 'Piso en espiga y bóveda del techo',
      instruction:
        'Cerrá el boceto trazando líneas suaves en espiga para el parquet de madera del piso y una curva amplia limpia para la cúpula crema arriba.',
      tip: 'Mantené las juntas del piso bien livianas para que no distraigan del sillón ni del escritorio.',
      action: 'normal'
    },
    {
      title: 'Tinta en sillón, escritorio y libro',
      instruction:
        'Con microfibra negra repasá firme el sillón celeste con su almohadón, el escritorio con su cajón y el libro abierto descansando encima.',
      tip: 'Estos son los protagonistas del primer plano, así que usá un trazo seguro y bien limpio.',
      action: 'firme'
    },
    {
      title: 'Tinta en lámpara, esfera y alfombra',
      instruction:
        'Entintá la lámpara de escritorio, los anillos delicados de la alfombra y un contorno finísimo sobre el orbe flotante.',
      tip: 'No hagas negro grueso alrededor de la esfera mágica para que conserve su aire luminoso.',
      action: 'firme'
    },
    {
      title: 'Tinta en la escalera rodante',
      instruction:
        'Repasá los largueros, cada escalón, los soportes de arriba y las rueditas redondas de la escalera apoyada a la izquierda.',
      tip: 'Fijate de frenar la tinta donde las patas se apoyan sobre la madera del piso.',
      action: 'firme'
    },
    {
      title: 'Tinta en el ventanal y sus vitrales',
      instruction:
        'Entintá las molduras curvas del gran ventanal, los arcos superiores y las líneas delicadas de los rombos de vidrio.',
      tip: 'Las líneas interiores del vitral van más finitas que el marco de madera.',
      action: 'firme'
    },
    {
      title: 'Tinta en columnas, arcos y estantes',
      instruction:
        'Repasá los pilares arqueados, la barra metálica donde corre la escalera, los zócalos y los frentes curvos de todas las repisas.',
      tip: 'Trazar por tramos cortos siguiendo la curva te mantiene el pulso bien firme.',
      action: 'firme'
    },
    {
      title: 'Tinta en libros y plantitas colgantes',
      instruction:
        'Entintá con paciencia los lomos de los libros en cada fila y las hojitas de las plantas y enredaderas que caen de las repisas.',
      tip: 'Agrupá algunos libros juntos sin marcar cada detallito para no sobrecargar la página.',
      action: 'firme'
    },
    {
      title: 'Tinta suave en el piso de parquet',
      instruction:
        'Terminá el entintado trazando líneas muy sutiles en espiga sobre el piso de madera y el arco limpio de la cúpula.',
      tip: 'Cuanto más liviana sea la línea del piso, más se lucirán los muebles.',
      action: 'firme'
    },
    {
      title: 'Goma limpia en toda la biblioteca',
      instruction:
        'Esperá a que seque toda la microfibra y borrá con cuidado las guías celestes y el lápiz grafito sobrante.',
      tip: '¡Tremendo trabajo de arquitectura, Oli! Tu biblioteca quedó digna de un cuento de fantasía.',
      action: 'goma'
    },
    {
      title: 'Luz del vitral y bóveda crema',
      instruction:
        'Pintá los rombos del vitral en celeste, menta, crema y rosa muy suaves dejando la luz del centro luminosa, y la cúpula superior en marfil cálido.',
      tip: 'Dejar el centro del vitral casi blanco crea una sensación mágica de luz solar.',
      action: 'color'
    },
    {
      title: 'Madera miel en columnas y estantes',
      instruction:
        'Coloreá toda la carpintería curva, la escalera y los estantes en madera miel y avellana cálida, oscureciendo apenas el interior de cada repisa.',
      tip: 'El fondo más sombreado hace que los libros coloridos salten hacia adelante.',
      action: 'color'
    },
    {
      title: 'Lomos pastel de libros y plantas',
      instruction:
        'Pintá las filas de libros alternando tonos pastel apagados de celeste, salvia, rosa, crema y lila, y rellená las plantitas en verde suave.',
      tip: 'Mantener los libros en tonos pastel evita que el fondo le robe protagonismo al sillón.',
      action: 'color'
    },
    {
      title: 'Piso en espiga y alfombra trenzada',
      instruction:
        'Coloreá el parquet en madera clara dorada con sombritas bajo el escritorio y el sillón, y pintá la alfombra trenzada en crema y arena suave.',
      tip: 'Acompañá el sentido de cada tablita con pinceladas cortitas y suaves.',
      action: 'color'
    },
    {
      title: 'Sillón celeste y escritorio cálido',
      instruction:
        'Pintá el sillón de orejas en celeste empolvado con almohadón marfil, el escritorio en nogal cálido y el libro abierto en crema suave.',
      tip: 'El celeste frío del sillón armoniza de diez con la madera dorada de toda la sala.',
      action: 'color'
    },
    {
      title: 'Lámpara encendida, orbe y rayos de sol',
      instruction:
        'Terminá encendiendo la lámpara en dorado brillante, la esfera flotante con reflejos celeste y rosa, destellos chiquitos y los rayos cálidos que cruzan la habitación.',
      tip: '¡Qué rincón más soñado para leer, Oli! Tu biblioteca mágica quedó extraordinaria.',
      action: 'color'
    }
  ],
  strokes: []
};
