import type { DrawingLesson } from '../../types';

const SLUG = 'princesa-te';

/** Lección P1n: Princesa del Té (promovida desde P1-8 · 30 micro-pasos) */
export const P1N_LESSON: DrawingLesson = {
  id: 'cuentos-princesa-te',
  code: 'P1n',
  levelId: 'nivel-cuentos',
  order: 14,
  title: 'Princesa del Té',
  subtitle: 'Vestido rosa de encaje, tetera floral de porcelana y tacita humeante con espirales pastel',
  emoji: '🫖',
  category: 'princesas',
  difficulty: 'Intermedio',
  durationMinutes: 27,
  materials: ['Lápiz suave (HB)', 'Lápiz o fibra marrón', 'Lápices pastel (rosa, miel, menta, celeste)', 'Goma'],
  coverImage: `./images/dibujo/cuentos/${SLUG}-paso-30.webp`,
  stepImages: Array.from({ length: 30 }, (_, i) => `./images/dibujo/cuentos/${SLUG}-paso-${i + 1}.webp`),
  steps: [
    {
      title: 'Círculo de la cabeza',
      instruction:
        'Con lápiz muy suave trazá el círculo de la cabeza apenas inclinado hacia la izquierda en la mitad superior central.',
      tip: 'Dejá bastante espacio alrededor para la falda ancha y los rizos de vapor del té.',
      action: 'suave'
    },
    {
      title: 'Cruz facial, tiara y orejita',
      instruction:
        'Marcá la cruz curva mirando apenitas hacia la izquierda, el arco superior de la tiara delicada y la orejita derecha asomando abajo.',
      tip: 'Ubicá la tiara siguiendo suavemente la curva inclinada de la frente.',
      action: 'suave'
    },
    {
      title: 'Melena ondulada a los costados',
      instruction:
        'Trazá dos curvas suaves cayendo desde los costados de la cabeza hasta los hombros para reservar el lugar de sus rizos miel.',
      tip: 'Dejá la melena apenas más ancha del lado derecho por el giro de la carita.',
      action: 'suave'
    },
    {
      title: 'Corpiño y manguitas abullonadas',
      instruction:
        'Dibujá el torso pequeño girado suave hacia el frente y dos óvalos chiquitos en ambos hombros para las manguitas globo fruncidas.',
      tip: 'Dejá espacio frente a la cintura para sostener la tetera y la tacita.',
      action: 'suave'
    },
    {
      title: 'Guías de la tetera y la tacita',
      instruction:
        'Trazá a la izquierda un óvalo redondo para la tetera inclinada, una rayita punteada curva para el chorrito de té y al centro un óvalo chico para la taza.',
      tip: 'Asegurate de que el pico de la tetera apunte justo sobre el borde de la tacita.',
      action: 'suave'
    },
    {
      title: 'Campana amplia del vestido sentado',
      instruction:
        'Abrí dos curvas anchas desde la cintura hacia ambos lados y cerralas abajo con un arco suave formando la pollera sentada.',
      tip: '¡Todo ubicado! Ahora arrancá el boceto con lápiz normal.',
      action: 'suave'
    },
    {
      title: 'Mejillas dulces y orejita',
      instruction:
        'Con lápiz normal bocetá las mejillas redonditas, el mentón tierno y el contorno delicado de la orejita derecha.',
      tip: 'Usá un trazo continuo y liviano para que la carita se vea bien serena.',
      action: 'normal'
    },
    {
      title: 'Flequillo liviano a la izquierda',
      instruction:
        'Dibujá el flequillo suave cayendo sobre la frente con mechoncitos finos abiertos hacia la derecha.',
      tip: 'Separar un poquito los mechones le da frescura y ligereza.',
      action: 'normal'
    },
    {
      title: 'Rizos largos enmarcando los hombros',
      instruction:
        'Bocetá toda la melena castaña cayendo en ondas anchas a izquierda y derecha hasta cubrir la parte trasera de los hombros.',
      tip: 'Curvá las puntas hacia adentro y afuera para un acabado natural.',
      action: 'normal'
    },
    {
      title: 'Contorno base de la tiara',
      instruction:
        'Trazá la base curva de la tiara apoyada sobre el cabello con sus arcos suaves y puntita central.',
      tip: 'Mantenela chiquita y elegante siguiendo la forma de la cabeza.',
      action: 'normal'
    },
    {
      title: 'Corpiño, manguitas y moño del pecho',
      instruction:
        'Dibujá el escote cuadradito con encaje, las manguitas abullonadas con puños fruncidos, el corpiño ajustado y el moñito central.',
      tip: 'Trazá dos líneas verticales guía en el frente para ordenar la puntilla.',
      action: 'normal'
    },
    {
      title: 'Bracitos sosteniendo el juego de té',
      instruction:
        'Bocetá el brazo izquierdo levantado sujetando el asa de la tetera y el derecho doblado al frente tomando la tacita con cuidado.',
      tip: 'Hacé los deditos cortitos y redondeados para un gesto delicado.',
      action: 'normal'
    },
    {
      title: 'Tetera floral de porcelana',
      instruction:
        'Dibujá la panza redondita de la tetera inclinada, su tapita con perilla arriba, el asa curva a la izquierda y el pico estilizado apuntando abajo.',
      tip: 'Inclinar apenitas la tetera hace que parezca sirviendo de verdad.',
      action: 'normal'
    },
    {
      title: 'Tacita y chorrito tibio de té',
      instruction:
        'Bocetá la tacita redonda con su borde ovalado, la asita pequeña y una línea delgadita curvada del té cayendo desde el pico.',
      tip: 'Un pequeño óvalo adentro marca la superficie del té tibio.',
      action: 'normal'
    },
    {
      title: 'Pliegues amplios de la falda rosa',
      instruction:
        'Trazá los pliegues suaves de la falda extendida alrededor de la princesa y las dos líneas del sobrefaldón frontal.',
      tip: 'Mantené las curvas sueltas acompañando la postura sentada.',
      action: 'normal'
    },
    {
      title: 'Ruedo de encaje y moñitos laterales',
      instruction:
        'Cerrá el boceto dibujando el borde ondeado de encaje por todo el ruedo inferior y dos moñitos chiquitos en las esquinas de la falda.',
      tip: '¡Boceto completo! Ahora delineamos cada detalle con trazo marrón.',
      action: 'normal'
    },
    {
      title: 'Ojitos dulces y serenos',
      instruction:
        'Con lápiz o fibra marrón delineá los dos ojitos redondos y suaves con pestañas curvadas y dos brillitos blancos en cada iris.',
      tip: 'Orientá apenas la mirada hacia la tetera y la tacita.',
      action: 'firme'
    },
    {
      title: 'Cejas, sonrisa tranquila y rubor',
      instruction:
        'Repasá las cejas finitas, la naricita diminuta, la sonrisa cerrada amable y las rayitas suaves de rubor en las mejillas.',
      tip: 'Una sonrisita sutil transmite toda la elegancia de la hora del té.',
      action: 'firme'
    },
    {
      title: 'Tiara real de encaje dorado',
      instruction:
        'Delineá firme la tiara con sus rulitos finísimos, arcos calados y mini bolitas en las puntas.',
      tip: 'Trazá despacio para que los rulitos queden livianos y parejos.',
      action: 'firme'
    },
    {
      title: 'Cabello sedoso en ondas',
      instruction:
        'Repasá toda la cabellera con líneas fluidas de mechones internos desde la coronilla hasta los rulos inferiores.',
      tip: 'Alivianá el lápiz en las puntas para dar sensación de suavidad.',
      action: 'firme'
    },
    {
      title: 'Tetera y tacita pintadas con rosas',
      instruction:
        'Delineá la tetera y la tacita con el chorrito de té, sumando una mini rosita con hojitas en el costado de la porcelana.',
      tip: 'Ese pequeño detalle floral hace que el juego de té parezca antiguo.',
      action: 'firme'
    },
    {
      title: 'Corpiño, encajes y manos delicadas',
      instruction:
        'Repasá el cuello con puntilla, las manguitas fruncidas, el moñito del pecho y ambas manitos sujetando con delicadeza.',
      tip: 'Las mini ondas seguiditas imitan puntilla fina enseguida.',
      action: 'firme'
    },
    {
      title: 'Vestido de encaje y moñitos bajos',
      instruction:
        'Delineá todas las líneas de puntilla del vestido, las capas de volados, los dos moñitos inferiores y el ruedo completo ondeado.',
      tip: 'Seguí siempre el movimiento curvo de la falda sentada.',
      action: 'firme'
    },
    {
      title: 'Espirales mágicas, flores y goma',
      instruction:
        'Sumá las espirales suaves alrededor, florcitas chiquitas, pétalos y estrellitas de cuatro puntas, y borrá todas las guías celestes.',
      tip: '¡Hoja impecable! Ahora llega la acuarela pastel de la merienda.',
      action: 'goma'
    },
    {
      title: 'Piel durazno clarita y rubor',
      instruction:
        'Pintá suave en durazno pastel el rostro, el cuello, la oreja y ambas manitos, y agregá rubor rosado tibio en las mejillas.',
      tip: 'Aplicá el color con muy poca presión para una textura suave.',
      action: 'color'
    },
    {
      title: 'Ojos miel castaños y sonrisita',
      instruction:
        'Coloreá los iris en castaño miel degradado dejando intactos los brillitos blancos y marcá suave la sonrisa.',
      tip: 'Oscurecer un poquito la parte alta del ojo da mucha calidez.',
      action: 'color'
    },
    {
      title: 'Cabello castaño miel brillante',
      instruction:
        'Pintá todos los rizos en castaño miel claro dejando franjas más luminosas sobre las ondas superiores.',
      tip: 'Seguí la dirección de cada rulo con trazos curvos.',
      action: 'color'
    },
    {
      title: 'Tiara dorada y porcelana floral',
      instruction:
        'Iluminá la tiara en amarillo dorado, dejá blancas la tetera y la tacita con sombritas grises suaves, pintá sus rositas y hojitas y el té en ámbar tibio.',
      tip: 'Dejar mucha porcelana blanca la hace lucir brillante y real.',
      action: 'color'
    },
    {
      title: 'Vestido rosa pastel con encajes blancos',
      instruction:
        'Coloreá el corpiño, la falda y los tres moñitos en rosa pastel con sombras rosadas suaves entre pliegues, reservando blancos los encajes.',
      tip: 'Esa combinación de rosa suave y blanco puro parece una nubecita.',
      action: 'color'
    },
    {
      title: 'Espirales pastel, florcitas y chispas',
      instruction:
        'Pintá las espirales y florcitas alrededor alternando rosa, amarillo, menta y celeste pastel, y sumá los destellos dorados del té mágico.',
      tip: '¡Una merienda real de ensueño, Oli! Tu Princesa del Té te quedó divina.',
      action: 'color'
    }
  ],
  strokes: []
};
