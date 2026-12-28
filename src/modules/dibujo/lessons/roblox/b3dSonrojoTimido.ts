import type { DrawingLesson } from '../../types';

const ROBLOX_FACE_MATERIALS = [
  'Lápiz celeste o HB suave',
  'Lápiz 2B y goma blanca',
  'Microfibra o marcador negro fino',
  'Lápices o marcadores de colores'
];

const SLUG = 'cara-sonrojo-timido';

/** Lección B3d: Sonrojo Tímido (promovida desde B3-4 · 30 micro-pasos) */
export const B3D_LESSON: DrawingLesson = {
  id: 'roblox-cara-sonrojo-timido',
  code: 'B3d',
  levelId: 'nivel-roblox-caras',
  order: 24,
  title: 'Sonrojo Tímido',
  subtitle: 'Cilindro cálido en tono sepia con cejas preocupadas, ojos ámbar y una gran banda de rubor',
  emoji: '🥰',
  category: 'roblox-caras',
  difficulty: 'Intermedio',
  durationMinutes: 20,
  materials: ROBLOX_FACE_MATERIALS,
  coverImage: `./images/dibujo/roblox/${SLUG}-paso-30.webp`,
  stepImages: Array.from({ length: 30 }, (_, i) => `./images/dibujo/roblox/${SLUG}-paso-${i + 1}.webp`),
  steps: [
    {
      title: 'Cilindro suave en 3/4',
      instruction:
        'Con lápiz celeste liviano dibujá el cilindro Roblox redondeado y alto, dejando espacio lateral a la derecha para la pared curva en perspectiva.',
      tip: 'Buscá esquinas blandas y parejas: esta carita se ve súper tierna cuando todo fluye suave.',
      action: 'suave'
    },
    {
      title: 'Óvalo superior y pared derecha',
      instruction:
        'Arriba marcá el óvalo del bisel y bajá una línea curva punteada a la derecha separando el frente del costado sombreado.',
      tip: 'Usá el lápiz apenas apoyado para que sea una guía fantasma súper fácil de borrar.',
      action: 'suave'
    },
    {
      title: 'Cruz desplazada hacia la izquierda',
      instruction:
        'Trazá el eje vertical corrido un poquito a la izquierda y una línea horizontal nivelada a la altura de la mirada.',
      tip: 'Ubicar el centro de la cara hacia la izquierda deja lucir perfecto el volumen derecho.',
      action: 'suave'
    },
    {
      title: 'Óvalos guía de ojos tiernos',
      instruction:
        'Apoyá dos óvalos grandes y redonditos sobre la línea horizontal, haciendo el izquierdo apenas más estrecho que el derecho.',
      tip: 'Unos ojos un poco más separados y bajitos suavizan enseguida la emoción tímida.',
      action: 'suave'
    },
    {
      title: 'Cejas tímidas y naricita',
      instruction:
        'Encima de cada ojo marcá dos cejas que suban suavemente hacia el centro y sumá una marquita curva chiquita para la nariz.',
      tip: 'Subir el extremo interior de las cejas transmite ternura y timidez.',
      action: 'suave'
    },
    {
      title: 'Banda ancha de rubor y boquita',
      instruction:
        'Cerrá las guías con una gran elipse punteada cruzando mejillas y nariz para el sonrojo y un ovalito chico abajo para la boca.',
      tip: '¡Súper claro! Esa banda corrida de lado a lado es la estrella del sonrojo tímido.',
      action: 'suave'
    },
    {
      title: 'Curva superior de la cabeza',
      instruction:
        'Con lápiz 2B definí la parte alta del cilindro y las esquinas superiores suaves siguiendo tu guía celeste.',
      tip: 'Mantené una presión liviana y cálida para preparar el estilo sepia de esta lámina.',
      action: 'normal'
    },
    {
      title: 'Costado izquierdo y media barbilla',
      instruction:
        'Bajá el contorno izquierdo y girá suave por la curva del mentón hasta encontrar la mitad inferior del rostro.',
      tip: 'Asegurate de que la esquina baja siga viéndose blandita y continua.',
      action: 'normal'
    },
    {
      title: 'Costado derecho y cierre inferior',
      instruction:
        'Definí el borde lateral derecho y terminá de unir la base redondeada de la barbilla cerrando la cabeza.',
      tip: 'Dejá intuido el volumen del cilindro antes de pasar a la expresión interna.',
      action: 'normal'
    },
    {
      title: 'Ceja izquierda tímida y pliegue',
      instruction:
        'Dibujá la ceja izquierda con la punta interna levantada y la marquita corta de gesto pegada arriba del entrecejo.',
      tip: 'Esa pequeña rayita junto a la ceja hace el gesto mucho más vergonzoso.',
      action: 'normal'
    },
    {
      title: 'Ceja derecha tímida y pliegue',
      instruction:
        'Bocetá la ceja derecha en espejo bajando suave hacia afuera y copiando la rayita fina cerca del centro.',
      tip: 'Revisá que las puntas internas de ambas cejas queden frente a frente.',
      action: 'normal'
    },
    {
      title: 'Mitad alta del ojo izquierdo',
      instruction:
        'Trazá el pliegue suave, la pestaña superior con su colita chiquita afuera y la parte alta del iris izquierdo.',
      tip: 'Dale un arco bien redondito para lograr esa mirada inocente y brillosa.',
      action: 'normal'
    },
    {
      title: 'Base del iris izquierdo',
      instruction:
        'Cerrá la mitad baja del iris izquierdo dejando reservados el brillo grande arriba y la chispita chiquita abajo.',
      tip: 'Respetá bien el blanco alrededor del iris para conservar dulzura.',
      action: 'normal'
    },
    {
      title: 'Mitad alta del ojo derecho',
      instruction:
        'Bocetá el ojo derecho un poquito más amplio con su pestaña curva, su colita externa sutil y la mitad alta del iris.',
      tip: 'Chequeá que el párpado superior baje en espejo con el lado izquierdo.',
      action: 'normal'
    },
    {
      title: 'Base del iris derecho',
      instruction:
        'Completá el iris derecho con su pupila centrada, ambos brillos en idéntica dirección y las pestañitas cortas de abajo.',
      tip: 'Mirar tu hoja un instante de lejos te ayuda a revisar la simetría.',
      action: 'normal'
    },
    {
      title: 'Naricita y boca abierta tímida',
      instruction:
        'Cerrá el boceto en grafito marcando la comita de la nariz y la boquita pequeña entreabierta con la lengüita suave debajo.',
      tip: 'Dejá la boca apenas curva para reforzar ese gesto dulce de timidez.',
      action: 'normal'
    },
    {
      title: 'Tinta en la curva superior',
      instruction:
        'Con microfibra repasá el arco alto del cilindro buscando trazos suaves y fluidos de punta a punta.',
      tip: 'Si tenés microfibra marrón oscuro, ¡queda increíble con esta paleta cálida!',
      action: 'firme'
    },
    {
      title: 'Tinta en ambos costados laterales',
      instruction:
        'Entintá las dos paredes curvas del cilindro sin apretar demasiado para mantener la suavidad de la cabeza.',
      tip: 'Apoyá la muñeca firme para que ambos lados se sientan igual de parejos.',
      action: 'firme'
    },
    {
      title: 'Tinta en la curva del mentón',
      instruction:
        'Cerrá el contorno exterior repasando toda la base redondeada de la barbilla con un solo movimiento continuo.',
      tip: 'Un trazo continuo evita cualquier escalón en la parte inferior.',
      action: 'firme'
    },
    {
      title: 'Tinta en cejas y marquitas',
      instruction:
        'Entintá ambas cejas levantadas al centro con puntas delicadas y repasá muy liviano las dos rayitas sobre el entrecejo.',
      tip: 'Alivianá la mano al llegar a los extremos exteriores.',
      action: 'firme'
    },
    {
      title: 'Tinta firme en el ojo izquierdo',
      instruction:
        'Delineá completo el ojo izquierdo: pestaña superior gruesa, iris ovalado, pupila central, brillos y pestañitas de abajo.',
      tip: 'Conservá los brillos blancos limpios para que los tonos miel resalten.',
      action: 'firme'
    },
    {
      title: 'Tinta firme en el ojo derecho',
      instruction:
        'Repasá completo el ojo derecho con idéntico grosor en el arco superior, borde del iris y pupila oscura.',
      tip: 'Menos presión abajo mantiene toda la mirada mucho más tierna.',
      action: 'firme'
    },
    {
      title: 'Tinta en nariz y boquita abierta',
      instruction:
        'Finalizá el entintado con la curvita de la nariz, el borde exterior de la boca tímida y la línea suave de la lengua.',
      tip: 'Esperá unos segundos a que seque toda la tinta antes de pasar la goma.',
      action: 'firme'
    },
    {
      title: 'Borrado suave de guías celestes',
      instruction:
        'Pasá la goma blanca livianamente por toda la lámina quitando las guías celestes y restos de grafito dejando la tinta limpia.',
      tip: '¡Mirá qué dulce se ve la expresión lista para llenarse de tonos miel y coral!',
      action: 'goma'
    },
    {
      title: 'Iris izquierdo en chocolate y miel',
      instruction:
        'Pintá el iris izquierdo en degradé de marrón chocolate arriba hacia miel dorado luminoso abajo, cuidando los brillos blancos.',
      tip: 'La parte baja bien clarita se ve como caramelo al sol.',
      action: 'color'
    },
    {
      title: 'Iris derecho en chocolate y miel',
      instruction:
        'Coloreá el iris derecho con el mismo degradé chocolate a miel dorada y rellená su pupila oscura bien centrada.',
      tip: 'Sumá una sombrita durazno suave sobre cada párpado superior.',
      action: 'color'
    },
    {
      title: 'Gran banda de rubor coral rayado',
      instruction:
        'Difuminá la franja ancha de rubor coral rosado cruzando ambas mejillas y el puente nasal con rayitas diagonales finas.',
      tip: 'Agregá dos puntitos blancos en los cachetes para aportar frescura.',
      action: 'color'
    },
    {
      title: 'Color rosa salmón en la boquita',
      instruction:
        'Rellená la boquita tímida en tono rosa salmón suave con sombrita oscura arriba y un dejito mínimo bajo el labio.',
      tip: 'Este tono tibio combina hermoso con el rubor cruzado de las mejillas.',
      action: 'color'
    },
    {
      title: 'Sombreado sepia en pared derecha',
      instruction:
        'Con lápiz marrón sepia clarito sombreá toda la pared lateral derecha usando rayitas diagonales suaves y parejas.',
      tip: 'Ese matiz marrón distingue al instante esta lámina de las caritas grises.',
      action: 'color'
    },
    {
      title: 'Bisel superior, base y acabado cálido',
      instruction:
        'Extendé el sombreado sepia tenue bajo el mentón, el borde izquierdo y el óvalo alto, integrando el contorno en marrón oscuro cálido.',
      tip: '¡Una dulzura total, Oli! Ya dominás el sonrojo tímido en tonos cálidos.',
      action: 'color'
    }
  ],
  strokes: []
};
