import type { DrawingLesson } from '../../types';

const ROBLOX_PET_MATERIALS = [
  'Lápiz celeste o HB suave',
  'Lápiz 2B y goma blanca',
  'Microfibra o marcador negro fino',
  'Lápices o marcadores de colores'
];

const SLUG = 'mascota-dragon-pastel-alitas';

/** Lección B8e: Dragón Pastel con Alitas (30 micro-pasos) */
export const B8E_LESSON: DrawingLesson = {
  id: 'roblox-mascota-dragon-pastel-alitas',
  code: 'B8e',
  levelId: 'nivel-roblox-mascotas',
  order: 74,
  title: 'Dragón Pastel con Alitas',
  subtitle: 'Dragoncito menta con cuernos crema, crestas lila, alitas rosadas desplegadas y cola de corazón',
  emoji: '🐉',
  category: 'roblox-mascotas',
  difficulty: 'Avanzado',
  durationMinutes: 26,
  materials: ROBLOX_PET_MATERIALS,
  coverImage: `./images/dibujo/roblox/${SLUG}-paso-30.webp`,
  stepImages: Array.from({ length: 30 }, (_, i) => `./images/dibujo/roblox/${SLUG}-paso-${i + 1}.webp`),
  steps: [
    {
      title: 'Óvalo principal de la cabeza',
      instruction:
        'En el centro superior trazá con lápiz celeste un óvalo ancho y mullido algo más angosto hacia la frente para armar la cabecita del dragoncito.',
      tip: 'Dejá bastante margen a ambos costados porque las alitas desplegadas se abren bastante.',
      action: 'suave'
    },
    {
      title: 'Ejes del rostro y círculos de ojos',
      instruction:
        'Bajá el eje vertical un poquito a la izquierda por la vista 3/4, cruzá la línea ocular y ubicá dos círculos grandes muy expresivos junto a la zona del hocico.',
      tip: 'El eje apenas corrido deja espacio natural para la oreja derecha y la cola trasera.',
      action: 'suave'
    },
    {
      title: 'Cuernos, aletas laterales y cresta',
      instruction:
        'Apoyá dos triangulitos curvos arriba para los cuernos, dos aletas chiquitas a los costados de la cabeza y un arco guía central para las tres crestas.',
      tip: 'Incliná ambos cuernos suavemente hacia arriba y afuera para que enmarquen el rostro.',
      action: 'suave'
    },
    {
      title: 'Collar, medallita, torso y panza',
      instruction:
        'Marcá el collar curvo con un círculo pequeño al frente, bajá un óvalo ancho para el cuerpo sentado y trazá dentro otro óvalo más angosto para la panza crema.',
      tip: 'Separar la panza desde las guías te asegura que quede centrada en el pecho.',
      action: 'suave'
    },
    {
      title: 'Siluetas abiertas de las alitas',
      instruction:
        'Sacá desde ambos hombros dos polígonos triangulares abiertos hacia afuera con la punta superior levantada para plantear el gesto simpático de las alas.',
      tip: 'Hacé el ala derecha un poco más ancha que la izquierda para respetar la perspectiva.',
      action: 'suave'
    },
    {
      title: 'Patitas, cola corazón y sombra',
      instruction:
        'Agregá dos cápsulas delanteras, dos óvalos abiertos para las patas traseras, la curva de la cola terminada en círculo a la derecha y la elipse de sombra.',
      tip: 'El círculo guía en la punta de la cola te reserva el lugar justo para el corazón.',
      action: 'suave'
    },
    {
      title: 'Ojos oscuros brillantes y cejas',
      instruction:
        'Con grafito suave dibujá los dos ojos circulares con párpado superior más ancho, pestañita corta hacia afuera, cejas mínimas y sus circulitos de brillo.',
      tip: 'Un ojo derecho apenas mayor aporta redondez a la carita en tres cuartos.',
      action: 'normal'
    },
    {
      title: 'Hocico suave, naricitas y sonrisa',
      instruction:
        'Insinuá el volumen chato del hocico redondeado, sumá dos puntitos curvos para las fosas nasales y trazá una sonrisa ondulada en forma de W abierta.',
      tip: 'Dejá la curvita de la boca centrada debajo de los dos orificios para mantener simetría.',
      action: 'normal'
    },
    {
      title: 'Contorno redondeado de las mejillas',
      instruction:
        'Uní frente, sienes y cachetes rechonchos siguiendo el óvalo guía hasta cerrar suavemente debajo de la sonrisa sobre el collar.',
      tip: 'Hacé las mejillas un poco más anchas que la frente para acentuar el aspecto bebé.',
      action: 'normal'
    },
    {
      title: 'Cuernos anillados y crestas lilas',
      instruction:
        'Definí los dos cuernos curvos con líneas transversales suaves para su textura y ubicá tres escamas redondeadas alineadas desde la frente hacia la coronilla.',
      tip: 'La cresta del medio va un poquito más grande que la delantera y la trasera.',
      action: 'normal'
    },
    {
      title: 'Aletas laterales como orejitas',
      instruction:
        'Dibujá a los costados de la cabeza dos orejitas con forma de abanico pequeño, marcando tres radios finitos y los bordes levemente festoneados.',
      tip: 'Ubicalas a la misma altura que las cejas para que se integren con la silueta.',
      action: 'normal'
    },
    {
      title: 'Collar lila y medallita redonda',
      instruction:
        'Detallá la tira curva del collar alrededor del cuello, el arito pequeño al frente y una medallita circular con relieve en el centro del pecho.',
      tip: 'Trazá una segunda línea muy pegada al borde de la medalla para darle espesor.',
      action: 'normal'
    },
    {
      title: 'Ala izquierda desplegada con arcos',
      instruction:
        'Bocetá la estructura del ala izquierda con la uñita chiquita en la cima, las varillas finas bajando en abanico y los arcos cóncavos en el borde inferior.',
      tip: 'Hacé los arcos de la membrana hacia adentro para lograr la forma clásica de dragón.',
      action: 'normal'
    },
    {
      title: 'Ala derecha más amplia con membranas',
      instruction:
        'Construí el ala derecha mostrando los cuatro huesos del abanico, el espolón superior y las ondas puntiagudas del borde inferior en perspectiva abierta.',
      tip: 'Buscá líneas largas y fluidas en las varillas para que las alitas luzcan livianas.',
      action: 'normal'
    },
    {
      title: 'Cuerpo, panza acanalada y garritas',
      instruction:
        'Dibujá la panza crema con líneas horizontales curvas espaciadas, ambas patas frontales con tres uñitas chiquitas y las patas traseras mostrando las almohadillas ovaladas.',
      tip: 'Seguí la redondez del cuerpo al curvar cada raya horizontal de la panza.',
      action: 'normal'
    },
    {
      title: 'Cola curva, crestas y corazón final',
      instruction:
        'Completá la cola subiendo en una curva elegante hacia la derecha, sumá pequeñas crestas sobre el lomo, líneas inferiores en la panza de la cola y el corazón en la punta.',
      tip: 'Girar el corazón siguiendo la inclinación de la cola hace que se sienta natural.',
      action: 'normal'
    },
    {
      title: 'Entintado de ojos, fosas y sonrisa',
      instruction:
        'Con microfibra negra pasá en limpio las pestañas, los ojos oscuros preservando los destellos blancos, los orificios nasales y la sonrisa tierna.',
      tip: 'Usá el trazo más delgadito en la nariz para conservar la suavidad del hocico.',
      action: 'firme'
    },
    {
      title: 'Entintado del contorno de la cabeza',
      instruction:
        'Delineá con pulso parejo las mejillas y la frente del dragoncito frenando justo donde nacen los cuernos y las aletas laterales.',
      tip: 'No remates el mentón con un trazo demasiado grueso para que apoye liviano sobre el collar.',
      action: 'firme'
    },
    {
      title: 'Entintado de cuernos, crestas y aletas',
      instruction:
        'Entintá ambos cuernos con sus rayitas curvas, las tres crestas ovaladas de la frente y los radios delicados de las dos orejas aleta.',
      tip: 'Mantené las líneas interiores mucho más finas que el contorno exterior.',
      action: 'firme'
    },
    {
      title: 'Entintado del collar y medallita',
      instruction:
        'Pasá en limpio la cinta del collar alrededor del cuello, la pequeña argolla y la medalla redonda cuidando su grosor parejo.',
      tip: 'El borde inferior de la medallita puede ir apenitas más firme para marcar la sombra.',
      action: 'firme'
    },
    {
      title: 'Entintado del ala izquierda',
      instruction:
        'Repasá la estructura del ala izquierda, la uñita superior, las varillas internas suaves y las curvas festoneadas de la membrana.',
      tip: 'Soltá la mano al bajar cada varilla hacia la punta para afinar el trazo.',
      action: 'firme'
    },
    {
      title: 'Entintado del ala derecha',
      instruction:
        'Delineá el ala derecha completa respetando las cuatro separaciones internas, el espolón y los bordes puntiagudos limpios.',
      tip: 'Compará ambos bordes de membrana para que se vean igual de delicados.',
      action: 'firme'
    },
    {
      title: 'Entintado de cuerpo, panza y cola corazón',
      instruction:
        'Cerrá en tinta el torso, las líneas suaves de la panza acanalada, las cuatro patitas con sus uñitas, la cola con crestas y la punta en forma de corazón.',
      tip: 'Reservá los trazos gruesos para las patas inferiores y el borde externo de la cola.',
      action: 'firme'
    },
    {
      title: 'Borrado total de las líneas guía',
      instruction:
        'Esperá unos segundos a que seque la tinta y borrá con goma blanca todas las guías celestes y el grafito de fondo hasta dejar el dragón impecable.',
      tip: 'Sostené firme el papel al limpiar cerca de las puntas finitas de las alas.',
      action: 'goma'
    },
    {
      title: 'Cuernos crema y crestas lila',
      instruction:
        'Pintá los cuernos con amarillo crema cálido sombreando suavemente sus anillos y rellená las tres crestas frontales en lila pastel suave.',
      tip: 'Dejá un brillo vertical clarito en el lado izquierdo de cada cuerno.',
      action: 'color'
    },
    {
      title: 'Cabecita menta, ojos y rubor',
      instruction:
        'Coloreá la cabeza y aletas laterales en verde menta aqua pastel, oscurecé los iris en marrón espresso con chispas blancas y difuminá rubor rosa en las mejillas.',
      tip: 'Apretá muy poco en la frente y el centro del hocico para darle luz natural.',
      action: 'color'
    },
    {
      title: 'Collar lavanda y medalla dorada',
      instruction:
        'Rellená el collar en lavanda pastel y la medallita redonda en amarillo dorado cálido con un destello claro arriba a la izquierda.',
      tip: 'Sombreado fino debajo del collar separa enseguida la cabeza del pecho.',
      action: 'color'
    },
    {
      title: 'Alitas menta y membranas rosadas',
      instruction:
        'Pintá el armazón superior de las alas en menta aqua, los espolones en crema y el interior de las membranas en rosa bebé degradado hacia las puntas.',
      tip: 'Trazos suaves que siguen el sentido de los huesos hacen que las alas se vean translúcidas.',
      action: 'color'
    },
    {
      title: 'Cuerpo menta y panza crema',
      instruction:
        'Coloreá las patas y costados del torso en verde menta pastel con sombras más frescas bajo los muslos, y pintá la panza acanalada y las uñas en crema cálido.',
      tip: 'Mantené las almohadillas ovaladas un poquito más oscuras para resaltar el volumen.',
      action: 'color'
    },
    {
      title: 'Cola corazón y sombra en el piso',
      instruction:
        'Terminá la cola en menta con la base crema y las crestas lilas, pintá el corazón final en rosa pastel y agregá la elipse gris suave bajo las patitas.',
      tip: 'Revisá que las alitas, las crestas y el corazón mantengan la misma armonía pastel.',
      action: 'color'
    }
  ],
  strokes: []
};
