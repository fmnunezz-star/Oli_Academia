import type { DrawingLesson } from '../../types';

const ROBLOX_FACE_MATERIALS = [
  'Lápiz celeste o HB suave',
  'Lápiz 2B y goma blanca',
  'Microfibra o marcador negro fino',
  'Lápices o marcadores de colores'
];

const SLUG = 'cara-guino-gatito';

/** Lección B3b: Guiño Dulce de Gatito (promovida desde B3-2 · 30 micro-pasos) */
export const B3B_LESSON: DrawingLesson = {
  id: 'roblox-cara-guino-gatito',
  code: 'B3b',
  levelId: 'nivel-roblox-caras',
  order: 22,
  title: 'Guiño Dulce de Gatito',
  subtitle: 'Carita frontal con un ojo esmeralda abierto, guiño coqueto, boca en w y base de cuello',
  emoji: '😉',
  category: 'roblox-caras',
  difficulty: 'Base',
  durationMinutes: 18,
  materials: ROBLOX_FACE_MATERIALS,
  coverImage: `./images/dibujo/roblox/${SLUG}-paso-30.webp`,
  stepImages: Array.from({ length: 30 }, (_, i) => `./images/dibujo/roblox/${SLUG}-paso-${i + 1}.webp`),
  steps: [
    {
      title: 'Cilindro frontal de la cabeza',
      instruction:
        'Con lápiz celeste liviano dibujá el cilindro frontal simétrico de la cabeza Roblox, con bordes suaves y las esquinas bien redondeadas.',
      tip: 'Al estar completamente de frente, compará ambos lados para que queden espejados.',
      action: 'suave'
    },
    {
      title: 'Óvalo superior, cuello y sombra',
      instruction:
        'Arriba marcá el óvalo del bisel superior, abajo el arquito de la base del cuello y la elipse punteada donde apoyará la sombra en el piso.',
      tip: 'Ese pequeño cilindro inferior le da firmeza y hace que la cabeza se sienta apoyada.',
      action: 'suave'
    },
    {
      title: 'Cruz central perfectamente recta',
      instruction:
        'Trazá un eje vertical justo por la mitad y una línea horizontal derechita a la altura de los ojos para alinear el ojo abierto y el guiño.',
      tip: 'Esta cruz asegura que el guiño caiga exactamente frente al centro del otro ojo.',
      action: 'suave'
    },
    {
      title: 'Óvalo del ojo y arco del guiño',
      instruction:
        'A la izquierda trazá un óvalo grande para el ojo abierto y, a la derecha sobre la misma línea, un arco cerrado feliz con puntita hacia afuera.',
      tip: 'Curvar el arco del guiño hacia arriba lo hace verse pícaro y re dulce.',
      action: 'suave'
    },
    {
      title: 'Guías simétricas de las cejas',
      instruction:
        'Marcá la línea horizontal punteada arriba y dibujá dos arcos gemelos despejados para ubicar ambas cejas a la misma altura.',
      tip: 'Aunque un ojo esté guiñando, mantener las cejas parejas conserva la dulzura del gesto.',
      action: 'suave'
    },
    {
      title: 'Boca en w y óvalos del rubor',
      instruction:
        'Cerrá la guía celeste con una pequeña formita de "w" al centro sobre el eje y dos óvalos punteados bajo los ojos para las mejillas.',
      tip: '¡Impecable! La estructura frontal ya está súper pareja para pasar al grafito.',
      action: 'suave'
    },
    {
      title: 'Curva superior de la cabeza',
      instruction:
        'Con lápiz 2B definí el arco superior y las dos esquinas altas del cilindro siguiendo suave las guías celestes.',
      tip: 'Deslizá el brazo entero en las curvas largas para que el trazo salga fluido.',
      action: 'normal'
    },
    {
      title: 'Costados laterales del cilindro',
      instruction:
        'Bajá los bordes izquierdo y derecho de la cabeza Roblox con trazos parejos y rectos hasta el comienzo de las mejillas bajas.',
      tip: 'Dejá despejado el interior de la cara para dibujar los rasgos cómodamente.',
      action: 'normal'
    },
    {
      title: 'Curva inferior del mentón',
      instruction:
        'Cerrá la base redondeada de la barbilla uniendo ambos costados en un solo movimiento suave y simétrico.',
      tip: 'Revisá que la parte más baja caiga exactamente sobre el eje central.',
      action: 'normal'
    },
    {
      title: 'Ceja izquierda arqueada',
      instruction:
        'Bocetá la ceja izquierda con una curva dulce apenas más gruesa en el medio y afinándose hacia afuera.',
      tip: 'Respetá la separación despejada sobre el ojo abierto.',
      action: 'normal'
    },
    {
      title: 'Ceja derecha sobre el guiño',
      instruction:
        'Dibujá la ceja derecha en espejo cuidando que empiece y termine a exactamente la misma altura que la izquierda.',
      tip: 'Unas cejas simétricas unen de inmediato el ojo abierto con el guiño.',
      action: 'normal'
    },
    {
      title: 'Mitad alta del ojo abierto',
      instruction:
        'Trazá el pliegue suave, la pestaña superior gruesa con su colita afilada a la izquierda y la parte superior del iris.',
      tip: 'Hacé la esquina externa un poco más alta para acompañar el aire gatuno.',
      action: 'normal'
    },
    {
      title: 'Iris y pestañas bajas izquierdas',
      instruction:
        'Completá la mitad inferior del iris izquierdo dejando sus brillos blancos reservados y sumá las pestañitas mínimas de abajo.',
      tip: 'Guardá dos chispitas chiquitas abajo para que el verde brille como cristal.',
      action: 'normal'
    },
    {
      title: 'Arco completo del guiño derecho',
      instruction:
        'Del lado derecho dibujá el párpado cerrado como una curva feliz que se abre hacia afuera en tres pestañas plumosas.',
      tip: 'Una sola línea curva segura te garantiza un guiño limpio y expresivo.',
      action: 'normal'
    },
    {
      title: 'Base cilíndrica del cuello',
      instruction:
        'Debajo del mentón bocetá el pequeño collar redondeado del cuello que sostiene firme toda la cabeza Roblox.',
      tip: 'No hagas la base muy ancha: debe quedar contenida justo bajo el centro del mentón.',
      action: 'normal'
    },
    {
      title: 'Sonrisa gatuna en w',
      instruction:
        'Terminá el boceto a lápiz con la boquita en forma de "w" redondita sobre el eje central y puntitas hacia arriba.',
      tip: 'Redondeá bien el piquito del medio para lograr el clásico gesto tierno de gatito.',
      action: 'normal'
    },
    {
      title: 'Tinta en la curva superior',
      instruction:
        'Con microfibra repasá limpia la parte alta redondeada del cilindro desde la esquina izquierda hasta la derecha.',
      tip: 'Apoyá bien el costado de la mano para sacar una curva sin saltos.',
      action: 'firme'
    },
    {
      title: 'Tinta en costados y mentón',
      instruction:
        'Entintá ambas paredes laterales y la curva inferior del mentón cerrando firme el cuerpo principal de la cabeza.',
      tip: 'Mantené el grosor parejo para darle presencia limpia al muñequito frontal.',
      action: 'firme'
    },
    {
      title: 'Tinta en la base del cuello',
      instruction:
        'Repasá con trazo firme el arquito redondeado del cuello justo debajo de la barbilla dejando bien clara la unión.',
      tip: 'Ese detalle abajo completa la estructura 3D del busto.',
      action: 'firme'
    },
    {
      title: 'Tinta en ambas cejas',
      instruction:
        'Delineá las dos cejas arqueadas con puntas finitas y parejas a izquierda y derecha.',
      tip: 'Soltá suavemente la punta al final de cada ceja para afilar el extremo.',
      action: 'firme'
    },
    {
      title: 'Tinta firme en el ojo izquierdo',
      instruction:
        'Entintá completo el ojo abierto izquierdo: pestaña superior gruesa, colita alada, iris ovalado, pupila, brillos y pestañitas de abajo.',
      tip: 'Asegurate de dejar los brillitos blancos sin manchas para el paso del color.',
      action: 'firme'
    },
    {
      title: 'Tinta firme en el guiño derecho',
      instruction:
        'Repasá el arco cerrado del guiño engrosando el centro y afinando cada pestañita curva que se abre hacia la derecha.',
      tip: 'Despegá rápido la punta al final de cada pestaña para que quede bien filosa.',
      action: 'firme'
    },
    {
      title: 'Tinta en la boquita w y cierre',
      instruction:
        'Pasá a tinta limpia la sonrisa "w" de gatito y dejá todo el contorno revisado antes de borrar las guías.',
      tip: 'Esperá unos segundos a que seque toda la tinta negra antes de pasar la goma.',
      action: 'firme'
    },
    {
      title: 'Borrado completo de guías celestes',
      instruction:
        'Borrá suavemente las líneas celestes de construcción y restos de lápiz con goma blanca para dejar impecable tu guiño gatuno.',
      tip: 'Sujetá la hoja firme para no arrugarla mientras limpiás alrededor del cuello.',
      action: 'goma'
    },
    {
      title: 'Iris verde esmeralda y menta',
      instruction:
        'Pintá el ojo abierto izquierdo en degradé de verde bosque arriba hacia verde menta brillante abajo, con pupila oscura y brillos blancos intactos.',
      tip: 'Fundí ambos verdes en el centro para lograr un efecto gema súper luminoso.',
      action: 'color'
    },
    {
      title: 'Rubor coral bajo el ojo abierto',
      instruction:
        'Aplicá un halo de rubor coral rosado con rayitas diagonales cálidas sobre la mejilla izquierda y un puntito blanco de luz.',
      tip: 'Difuminá suavecito el borde para que parezca un toque de lápiz pastel.',
      action: 'color'
    },
    {
      title: 'Rubor coral bajo el guiño',
      instruction:
        'Repetí el mismo rubor coral rayado en la mejilla derecha debajo del guiño con su brillito blanco simétrico.',
      tip: 'El rubor tibio en ambas mejillas armoniza precioso con el ojo esmeralda.',
      action: 'color'
    },
    {
      title: 'Sombreado gris en la pared derecha',
      instruction:
        'Sombreá la pared lateral derecha del cilindro en gris cálido suave usando trazos curvos ordenados desde arriba hasta el mentón.',
      tip: 'Dejar bien iluminado el medio de la frente destaca la redondez frontal.',
      action: 'color'
    },
    {
      title: 'Sombra del cuello y del piso',
      instruction:
        'Pintá la sombra horizontal difuminada debajo de la base del cuello y oscurecé sutilmente el borde inferior bajo la barbilla.',
      tip: 'Suavizá los extremos laterales de la sombra para integrarla en el papel crema.',
      action: 'color'
    },
    {
      title: 'Acabado final cálido y brillante',
      instruction:
        'Completá la sombra tenue izquierda y del bisel alto, suavizando las cejas y contornos en marrón oscuro cálido para un acabado impecable.',
      tip: '¡Divino, Oli! Ese guiño dulce de gatito quedó súper simpático y expresivo.',
      action: 'color'
    }
  ],
  strokes: []
};
