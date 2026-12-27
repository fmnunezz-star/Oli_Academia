import type { DrawingLesson } from '../../types';

const ANIME_MATERIALS = [
  'Lápiz celeste o HB suave',
  'Lápiz 2B y goma blanca',
  'Microfibra o marcador negro fino',
  'Lápices o marcadores de colores'
];

/** Sección 5: Animales Anime — A5i (30 micro-pasos) */
export const A5I_LESSON: DrawingLesson = {
  id: 'anime-hamster-semilla',
  code: 'A5i',
  levelId: 'nivel-anime-animales',
  order: 24,
  title: 'Hamstercito con Semilla',
  subtitle: 'Hamster gordito de cachetes esponjosos sentado de frente con su semilla de girasol rayada',
  emoji: '🐹',
  category: 'anime-animales',
  difficulty: 'Base',
  durationMinutes: 18,
  materials: ANIME_MATERIALS,
  coverImage: './images/dibujo/anime/hamster-semilla-paso-30.webp',
  stepImages: Array.from(
    { length: 30 },
    (_, i) => `./images/dibujo/anime/hamster-semilla-paso-${i + 1}.webp`
  ),
  steps: [
    {
      title: 'Óvalo ancho de la cabeza',
      instruction:
        'Con lápiz celeste suave trazá un óvalo bien ancho y redondeado para encajar la cabeza y los cachetes gorditos del hamstercito.',
      tip: 'Hacé el óvalo más ancho que alto para lograr desde el arranque esa silueta tierna llena de semillitas guardadas.',
      action: 'suave'
    },
    {
      title: 'Cruz central y línea de ojos',
      instruction:
        'Dibujá el eje vertical recto bien al centro de la hoja y una línea horizontal apenas curva a la altura media de la cabeza para alinear los ojos.',
      tip: 'Mantener el eje bien derecho te ayuda a que las orejas, las manitos y los pies queden súper simétricos.',
      action: 'suave'
    },
    {
      title: 'Guías de ojos y orejitas',
      instruction:
        'Sumá dos circulitos medianos sobre la línea horizontal para los ojos y dos arcos redondeados en las esquinas superiores para ubicar las orejas.',
      tip: 'Fijate que los ojos queden bien separados hacia los costados para dejar lugar a la naricita y el rubor.',
      action: 'suave'
    },
    {
      title: 'Óvalo gordito del cuerpo',
      instruction:
        'Debajo de la cabeza trazá un óvalo grande y redondeado, superpuesto apenitas al mentón, para construir el cuerpo gordito sentado.',
      tip: 'Dejá el cuerpo casi del mismo ancho que los cachetes inflados para que se vea como una bolita suave.',
      action: 'suave'
    },
    {
      title: 'Óvalo de semilla y bracitos',
      instruction:
        'En el centro del pecho dibujá un óvalo finito apenas inclinado para la semilla de girasol y dos óvalos acostados a los costados para las manitos.',
      tip: 'Inclinar apenitas la semilla le da un gesto natural y simpático, como si recién la estuviera acomodando.',
      action: 'suave'
    },
    {
      title: 'Patitas traseras y base',
      instruction:
        'Completá las guías celestes con dos óvalos inclinados hacia afuera abajo para las patitas traseras y un óvalo ancho chato en el piso como apoyo.',
      tip: '¡Genial, Oli! Ya tenés toda la estructura celeste armada y lista para pasar al boceto a lápiz.',
      action: 'suave'
    },
    {
      title: 'Ojos grandes con brillos',
      instruction:
        'Con lápiz grafito suave bocetá ambos ojos bien redondos estilo anime, dejando un brillo grande arriba, otro chiquito abajo y la medialuna clara inferior.',
      tip: 'Dejar las luces en blanco desde ahora hace que la mirada salga tibia y brillante al instante.',
      action: 'normal'
    },
    {
      title: 'Cejitas, nariz, sonrisa y rubor',
      instruction:
        'Sumá las cejitas finas arqueadas arriba de los ojos, la naricita triangular pequeña, la boquita en forma de "w" y las rayitas inclinadas de rubor en cada mejilla.',
      tip: 'Trazá la "w" bien cortita y suave para que la expresión quede súper dulce y tranquila.',
      action: 'normal'
    },
    {
      title: 'Orejitas redondas con pelitos',
      instruction:
        'Delineá ambas orejitas redondas siguiendo los arcos celestes y agregá tres o cuatro piquitos de pelaje adentro en la base de cada oreja.',
      tip: 'Esos mechoncitos cortos en el borde interno hacen que las orejas se vean mullidas y de peluche.',
      action: 'normal'
    },
    {
      title: 'Cabeza, mechón y cachetes gorditos',
      instruction:
        'Dibujá la curva superior de la cabeza con un mechoncito despeinado en el centro y bajá por ambos costados formando cachetes peluditos bien anchos.',
      tip: 'Alterná piquitos suaves en la parte externa de las mejillas para que no parezca un contorno rígido.',
      action: 'normal'
    },
    {
      title: 'Semilla de girasol rayada',
      instruction:
        'Sobre el óvalo central bocetá la gotita de la semilla de girasol con la punta fina hacia arriba y varias rayitas curvas verticales siguiendo su volumen.',
      tip: 'Curvá las líneas de las rayitas acompañando los bordes de la semilla para que se note bien gordita.',
      action: 'normal'
    },
    {
      title: 'Manitos abrazando la semilla',
      instruction:
        'Agregá los tres deditos redondos de cada manito sujetando los costados de la semilla y las curvas cortas de los bracitos metiéndose hacia el pecho.',
      tip: 'Hacé los deditos bien chiquitos y juntos para remarcar el tamaño diminuto de las patas delanteras.',
      action: 'normal'
    },
    {
      title: 'Costados esponjosos del cuerpo',
      instruction:
        'Bajá ambos flancos desde el pliegue debajo de los cachetes con curvas suaves y pequeños mechones de pelo saliendo hacia afuera en la pancita.',
      tip: 'Fijate que las caderas se ensanchen apenitas antes de cerrarse abajo para lograr la pose sentada.',
      action: 'normal'
    },
    {
      title: 'Patita trasera izquierda',
      instruction:
        'Bocetá la patita trasera izquierda inclinada sobre el óvalo celeste izquierdo, redondeando el talón y marcando las dos rayitas cortas de sus dedos.',
      tip: 'Apretá bien liviano en las divisiones de los dedos para que no se vean duros ni cuadrados.',
      action: 'normal'
    },
    {
      title: 'Patita trasera derecha',
      instruction:
        'Repetí la misma forma simétrica para la patita trasera derecha sobre su óvalo guía, cuidando que quede a la misma altura y ángulo que la izquierda.',
      tip: 'Compará las dos suelas de reojo para que ambas patitas se sientan apoyadas con el mismo peso.',
      action: 'normal'
    },
    {
      title: 'Pliegues de pancita y cierre',
      instruction:
        'Cerrá el boceto dibujando dos rayitas suaves de pelaje cerca de la pancita y la curva horizontal de abajo que une las dos patitas traseras.',
      tip: 'Revisá toda la silueta a lápiz: si los cachetes y la pancita se ven parejos, ya podés entintar.',
      action: 'normal'
    },
    {
      title: 'Tinta en ambos ojos brillantes',
      instruction:
        'Pasá a microfibra negra firme sobre los dos ojos redondos, rellenando la parte oscura superior con prolijidad y cuidando de no tapar los brillos blancos.',
      tip: 'Girar apenitas la hoja te ayuda a lograr curvas más parejas alrededor del iris.',
      action: 'firme'
    },
    {
      title: 'Tinta en cejas, nariz, boca y rubor',
      instruction:
        'Entintá con trazo liviano las cejitas arqueadas, la naricita chica, la sonrisa en "w" y las marquitas diagonales de rubor en ambas mejillas.',
      tip: 'Apoyá apenas la punta en las rayitas del rubor para que queden delicadas y no compitan con los ojos.',
      action: 'firme'
    },
    {
      title: 'Tinta en orejas, cabeza y cachetes',
      instruction:
        'Repasá con tinta negra segura el contorno de ambas orejas con sus pelitos internos, el mechón de la coronilla y toda la curva esponjosa de los cachetes.',
      tip: 'Hacé el contorno exterior bien continuo y soltá la presión en las puntas de los mechones.',
      action: 'firme'
    },
    {
      title: 'Tinta en semilla de girasol',
      instruction:
        'Delineá con firmeza el borde de la semilla de girasol y pasá más suave sobre las rayitas internas para que se distingan claras y nítidas.',
      tip: 'Usar un trazo apenas más fino adentro de la semilla deja el dibujo súper limpio para colorear.',
      action: 'firme'
    },
    {
      title: 'Tinta en manitos y bracitos',
      instruction:
        'Entintá los deditos redondos de las dos manitos abrazando la semilla y los arcos cortitos que dibujan los bracitos doblados sobre el pecho.',
      tip: 'Cuidá no cruzar la tinta por encima de la semilla donde ya se apoyan los dedos.',
      action: 'firme'
    },
    {
      title: 'Tinta en costados peluditos',
      instruction:
        'Repasá el contorno exterior de ambos costados del cuerpo gordito manteniendo los pequeños piquitos de pelaje suaves a lo largo de la curva.',
      tip: 'Un solo movimiento seguro desde el hombro hasta la cadera hace que el trazo salga súper prolijo.',
      action: 'firme'
    },
    {
      title: 'Tinta en patitas traseras y base',
      instruction:
        'Terminá el entintado pasando tinta firme en las dos patitas traseras con sus deditos, los dos pliegues de la pancita y la línea de apoyo inferior.',
      tip: 'Esperá unos segundos a que seque bien la tinta negra antes de pasar la goma.',
      action: 'firme'
    },
    {
      title: 'Líneas limpias y goma blanca',
      instruction:
        'Con la tinta bien seca, pasá suavemente la goma blanca por toda la hoja hasta borrar por completo los óvalos y cruces celestes de guía.',
      tip: 'Sostené firme el papel con la otra mano para no doblarlo: ¡quedó un entintado impecable!',
      action: 'goma'
    },
    {
      title: 'Ojos marrón chocolate y naricita',
      instruction:
        'Pintá el iris de ambos ojos en marrón chocolate (más oscuro arriba y más cálido abajo, respetando intactos los brillos blancos) y la naricita en rosa tierno.',
      tip: 'Ese degradado marrón suave en los ojos le da una mirada súper dulce y realista de anime.',
      action: 'color'
    },
    {
      title: 'Pelaje crema, orejitas y rubor',
      instruction:
        'Coloreá en crema suave el hocico, la parte baja de los cachetes y la pancita redonda; después pintá en rosa pastel el interior de las orejas, el rubor con sus rayitas coral, las manitos y las plantas de los pies.',
      tip: 'Difuminá muy despacito el rubor en las mejillas para que se funda con el pelaje crema sin bordes duros.',
      action: 'color'
    },
    {
      title: 'Base dorado miel del lomo',
      instruction:
        'Aplicá una capa pareja en amarillo durazno dorado suave sobre la frente, el borde externo de las orejas, la parte alta de los cachetes, los hombros y los costados del cuerpo.',
      tip: 'Respetá el contorno ondulado que separa el lomo dorado de la pancita y los cachetes color crema.',
      action: 'color'
    },
    {
      title: 'Manchita de frente y sombreado',
      instruction:
        'Sumá un toque apenas más tostado en el triángulo de pelo de la frente y sombreados cálidos color durazno en el borde externo de los flancos, debajo de los cachetes y debajo de cada bracito.',
      tip: 'Esas sombritas suaves hacen que el hamstercito se vea redondito y con volumen de peluche.',
      action: 'color'
    },
    {
      title: 'Semilla de girasol rayada a color',
      instruction:
        'Pintá la semilla de girasol alternando rayitas en marrón grisáceo oscuro y franjas finas en crema beige clarito, respetando bien los bordes de las dos manitos rosadas.',
      tip: 'Alternar oscuro y claro en franjas curvas hace que la semilla se vea súper real al instante.',
      action: 'color'
    },
    {
      title: 'Sombra del piso y toque final',
      instruction:
        'Terminá pintando un óvalo suave en beige cálido debajo de la pancita y las patitas para apoyarlo en el papel, y revisá que no falte ningún brillito ni borde.',
      tip: '¡Qué ternura de hamstercito, Oli! Guardá esta lámina porque te quedó digna de sticker.',
      action: 'color'
    }
  ],
  strokes: []
};
