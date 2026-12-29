import type { DrawingLesson } from '../../types';

const SLUG = 'princesa-flores';

/** Lección P1j: Princesa de las Flores (promovida desde P1-4 · 30 micro-pasos) */
export const P1J_LESSON: DrawingLesson = {
  id: 'cuentos-princesa-flores',
  code: 'P1j',
  levelId: 'nivel-cuentos',
  order: 10,
  title: 'Princesa de las Flores',
  subtitle: 'Corona de rosas y hojitas, larga melena castaña, ramito floral y vestido con moños verdes',
  emoji: '🌸',
  category: 'princesas',
  difficulty: 'Base',
  durationMinutes: 27,
  materials: ['Lápiz suave (HB)', 'Lápiz o fibra marrón', 'Lápices pastel (rosa, verde salvia, miel)', 'Goma'],
  coverImage: `./images/dibujo/cuentos/${SLUG}-paso-30.webp`,
  stepImages: Array.from({ length: 30 }, (_, i) => `./images/dibujo/cuentos/${SLUG}-paso-${i + 1}.webp`),
  steps: [
    {
      title: 'Círculo de la cabeza',
      instruction:
        'Con lápiz muy suave trazá un círculo amplio y redondito en la mitad superior de la hoja para la cabeza de la princesita.',
      tip: 'Dejá bastante espacio alrededor para su larga melena ondulada y el arco floral.',
      action: 'suave'
    },
    {
      title: 'Cruz facial y arco de la corona',
      instruction:
        'Marcá la cruz curva casi de frente dentro del círculo y trazá un arco amplio rodeando la frente para ubicar la corona de flores.',
      tip: 'Mantené el arco parejo a izquierda y derecha para que las rosas queden equilibradas.',
      action: 'suave'
    },
    {
      title: 'Guías largas de la melena',
      instruction:
        'Bajá dos curvas suaves bien anchas desde los costados de la cabeza hasta la cintura para reservar el volumen de su cabello largo y ondulado.',
      tip: 'Pensá en una cascada liviana que enmarca toda la parte superior del cuerpo.',
      action: 'suave'
    },
    {
      title: 'Torso y óvalo del ramo',
      instruction:
        'Trazá el corpiño chiquito, la curva suave de los bracitos abrazando el frente y un óvalo inclinado hacia la derecha para ubicar el ramito de flores.',
      tip: 'Que el ramo quede bien cerquita del pecho y caiga hacia la cintura.',
      action: 'suave'
    },
    {
      title: 'Campana larga del vestido',
      instruction:
        'Abrí dos curvas elegantes desde la cintura hasta casi abajo y unilas con un arco amplio para la silueta del vestido de gala.',
      tip: 'Dejá un espacio pequeño abajo para que asomen las puntitas de sus zapatitos.',
      action: 'suave'
    },
    {
      title: 'Capas de pétalos y zapatitos guía',
      instruction:
        'Marcá una línea punteada curva al medio para los volados, dos circulitos juntos abajo para los zapatitos y un óvalo plano como sombrita en el piso.',
      tip: '¡Guías terminadas! Ahora pasá al lápiz normal para darle forma al dibujo.',
      action: 'suave'
    },
    {
      title: 'Contorno dulce de mejillas',
      instruction:
        'Con lápiz normal bocetá las mejillas bien redonditas y el mentón delicado de frente.',
      tip: 'Simetría suave en ambos cachetes logra una carita súper tierna.',
      action: 'normal'
    },
    {
      title: 'Flequillo liviano y suelto',
      instruction:
        'Dibujá el flequillo suave cayendo sobre la frente con mechoncitos finos y puntitas aireadas.',
      tip: 'Curvá apenitas el centro hacia los lados para abrir la mirada.',
      action: 'normal'
    },
    {
      title: 'Cascada de ondas largas',
      instruction:
        'Bocetá toda la melena larga bajando en ondas gruesas y puntitas rizadas a izquierda y derecha hasta la altura de la cadera.',
      tip: 'Variá un poco el ancho de cada mechón para que parezca cabello real.',
      action: 'normal'
    },
    {
      title: 'Base de la corona de flores',
      instruction:
        'Trazá el contorno general de la guirnalda floral apoyada sobre la cabeza alternando círculos grandes para rosas y óvalos chiquitos para hojas.',
      tip: 'Ubicar primero los círculos grandes te ordena toda la corona sin amontonar.',
      action: 'normal'
    },
    {
      title: 'Corpiño y manguitas caídas',
      instruction:
        'Dibujá el escote suave con breteles caídos, el corpiño ajustado y las dos manguitas abullonadas fruncidas.',
      tip: 'Agregá la silueta chiquita del moño en el frente del pecho.',
      action: 'normal'
    },
    {
      title: 'Bracitos sosteniendo el ramo',
      instruction:
        'Bocetá ambos bracitos doblados al centro y las dos manitos suaves cruzándose para sostener los tallos del ramo.',
      tip: 'Hacé los deditos redondeados abrazando el papel del tallo.',
      action: 'normal'
    },
    {
      title: 'Ramo de rosas y margaritas',
      instruction:
        'Dibujá la silueta de los tallos verdes abajo y los círculos principales arriba donde irán las rosas, margaritas y hojitas del ramo.',
      tip: 'Mezclá flores grandes y chiquitas para un ramo bien fresco.',
      action: 'normal'
    },
    {
      title: 'Sobrefaldón en forma de pétalos',
      instruction:
        'Trazá los grandes pétalos superpuestos y ondulados que caen desde la cintura abriéndose como una flor.',
      tip: 'Hacé el pétalo central apenas más largo para darle equilibrio.',
      action: 'normal'
    },
    {
      title: 'Segunda capa del vestido',
      instruction:
        'Bocetá los pliegues amplios y bordes ondeados de la capa intermedia del vestido a ambos lados.',
      tip: 'Mantené las curvas largas y fluidas hasta los bordes.',
      action: 'normal'
    },
    {
      title: 'Ruedo largo y zapatitos juntos',
      instruction:
        'Cerrá el boceto trazando el ruedo ondulado inferior y las dos puntitas de los zapatitos asomando juntos en el centro.',
      tip: '¡Boceto listo! Ahora sumamos la nitidez del trazo marrón.',
      action: 'normal'
    },
    {
      title: 'Ojitos castaños brillantes',
      instruction:
        'Con lápiz o fibra marrón delineá los ojos grandes y tiernos con pestañas suaves y dos brillitos blancos bien nítidos en cada iris.',
      tip: 'Mantené ambos ojos a la misma altura mirando serena hacia adelante.',
      action: 'firme'
    },
    {
      title: 'Cejas, sonrisa dulce y rubor',
      instruction:
        'Repasá las cejas finitas, la naricita mínima, la sonrisa cerrada delicada, las rayitas de rubor y el contorno limpio del rostro.',
      tip: 'Una sonrisita tranquila encaja perfecto con la vibra de jardín.',
      action: 'firme'
    },
    {
      title: 'Corona de rosas y hojitas',
      instruction:
        'Delineá cada rosita con espirales suaves en el centro, las florcitas chiquitas de cinco pétalos y todas las hojitas puntiagudas de la corona.',
      tip: 'Trabajá despacio con la punta bien afilada para disfrutar cada pétalo.',
      action: 'firme'
    },
    {
      title: 'Cabello ondulado completo',
      instruction:
        'Repasá la melena larga con líneas suaves que acompañen cada rulo desde la coronilla hasta las puntas sueltas.',
      tip: 'Dejá que algunos mechoncitos se asomen apenas detrás del ramo.',
      action: 'firme'
    },
    {
      title: 'Rosas, margaritas y tallos del ramo',
      instruction:
        'Delineá cada rosa, margarita, pimpollo, hojita fina y los tallos verdes cruzados que sostienen sus manos.',
      tip: 'Alternar centros redondos y espirales hace que las flores se diferencien al instante.',
      action: 'firme'
    },
    {
      title: 'Corpiño, moño verde y manos',
      instruction:
        'Repasá el cuello fruncido, las manguitas abullonadas, el moñito del pecho y ambas manitos sosteniendo el ramo.',
      tip: 'Los voladitos del borde del corpiño se dibujan como mini ondas.',
      action: 'firme'
    },
    {
      title: 'Vestido de pétalos y moños laterales',
      instruction:
        'Delineá todas las capas de la falda en forma de pétalos, sumá los dos moñitos que recogen el sobrefaldón y repasá los dos zapatitos.',
      tip: 'Hacé las puntitas de las cintas de los moños cayendo suaves sobre la tela.',
      action: 'firme'
    },
    {
      title: 'Ramitas, pétalos flotantes y goma',
      instruction:
        'Dibujá las ramitas botánicas a ambos lados de la base, los pétalos rosados flotando y las chispas doradas, y borrá todas las guías celestes.',
      tip: 'Pasá la goma despacio cerca de la corona para dejarla impecable.',
      action: 'goma'
    },
    {
      title: 'Piel durazno clarita y rubor',
      instruction:
        'Pintá suave en durazno pastel el rostro, el cuello, los hombros y las manitos, y difuminá un rubor rosado tibio sobre cada mejilla.',
      tip: 'Usá presión muy suave para conservar la frescura de la acuarela.',
      action: 'color'
    },
    {
      title: 'Ojos castaños y boquita suave',
      instruction:
        'Coloreá ambos iris en castaño miel degradado cuidando los brillitos blancos y marcá suave la sonrisita.',
      tip: 'Hacé más oscurita la parte superior de cada ojo para darle luz.',
      action: 'color'
    },
    {
      title: 'Cabello miel castaño ondulado',
      instruction:
        'Pintá toda la larga melena en castaño miel cálido dejando franjas más claritas sobre la curva superior de cada onda.',
      tip: 'Seguí siempre el sentido del mechón para que el pelo brille natural.',
      action: 'color'
    },
    {
      title: 'Corona y ramo llenos de flores',
      instruction:
        'Coloreá las rosas en rosa pastel, las margaritas en blanco crema con centro amarillo y todas las hojitas y tallos en verde salvia suave.',
      tip: 'Dejar las margaritas casi blancas las hace resaltar hermoso.',
      action: 'color'
    },
    {
      title: 'Vestido rosa rubor y tres moños salvia',
      instruction:
        'Pintá el corpiño y las capas de pétalos en rosa rubor y crema suave, y coloreá los tres moñitos de la cintura y el sobrefaldón en verde salvia.',
      tip: 'Sombreá apenas debajo de los pétalos superiores para lograr profundidad.',
      action: 'color'
    },
    {
      title: 'Zapatitos, botánica y sombra suave',
      instruction:
        'Completá los zapatitos rosados, las ramitas florales a los costados, los pétalos flotantes, las chispitas doradas y una sombra beige suave debajo de los pies.',
      tip: '¡Un jardín entero en tu hoja, Oli! Tu Princesa de las Flores quedó preciosa.',
      action: 'color'
    }
  ],
  strokes: []
};
