import type { DrawingLesson } from '../../types';

const ROBLOX_SCENE_MATERIALS = [
  'Lápiz celeste o HB suave',
  'Lápiz 2B y goma blanca',
  'Microfibra o marcador negro fino',
  'Lápices o marcadores de colores'
];

const SLUG = 'escena-islas-flotantes-puentes';

/** Lección B10j: Islas Flotantes con Puentes (30 micro-pasos) */
export const B10J_LESSON: DrawingLesson = {
  id: 'roblox-escena-islas-flotantes-puentes',
  code: 'B10j',
  levelId: 'nivel-roblox-escenas',
  order: 99,
  title: 'Islas Flotantes con Puentes',
  subtitle: 'Tres islas aéreas con glorieta pastel, cerezo, cristal estrellado, picnic, cascada y puentes de cuerda',
  emoji: '✨',
  category: 'roblox-escenas',
  difficulty: 'Avanzado',
  durationMinutes: 30,
  materials: ROBLOX_SCENE_MATERIALS,
  coverImage: `./images/dibujo/roblox/${SLUG}-paso-30.webp`,
  stepImages: Array.from({ length: 30 }, (_, i) => `./images/dibujo/roblox/${SLUG}-paso-${i + 1}.webp`),
  steps: [
    {
      title: 'Tres óvalos flotando en el cielo',
      instruction:
        'Con lápiz celeste suave trazá un óvalo grande en el centro superior para la isla principal y dos óvalos más chicos abajo a izquierda y derecha.',
      tip: 'Escalonar la altura entre las tres islas le da movimiento y fantasía a todo el archipiélago.',
      action: 'suave'
    },
    {
      title: 'Conos rocosos debajo de cada isla',
      instruction:
        'Bajá desde los extremos de cada óvalo dos curvas irregulares en forma de triángulo rocoso para insinuar la profundidad de tierra flotando en el aire.',
      tip: 'Hacé la base central bien robusta y las dos laterales apenas más estrechas.',
      action: 'suave'
    },
    {
      title: 'Glorieta octagonal y cerezo central',
      instruction:
        'Sobre la isla mayor apoyá la cajita del templete con techo piramidal y a su izquierda ubicá el tronco corto y óvalo esponjoso del cerezo.',
      tip: 'Esta pareja de techo y árbol arma una silueta súper equilibrada en lo alto.',
      action: 'suave'
    },
    {
      title: 'Puentes curvos y cascada vertical',
      instruction:
        'Trazá dos bandas arqueadas suaves conectando la isla del medio con las islas bajas y bajá un rectángulo angosto por el frente para la cascada.',
      tip: 'Dejá que cada puente tenga una ligera comba hacia abajo para sentirse colgante.',
      action: 'suave'
    },
    {
      title: 'Cristal estrellado, picnic y farol',
      instruction:
        'A la izquierda planteá un rombo estrellado sobre su pedestal, y a la derecha el cuadrado en perspectiva de la manta de picnic con el palo de un farol.',
      tip: 'Cada islita tiene un mini rincón con historia propia para que recorras la imagen.',
      action: 'suave'
    },
    {
      title: 'Avatar saludando sobre el puente',
      instruction:
        'Sobre el puente izquierdo marcá el círculo de la cabeza con orejas de conejo y el bloquecito del cuerpo del personaje saludando hacia adelante.',
      tip: 'Dejarla justo en el cruce del puente guía al toque el ojo por todo el mapa.',
      action: 'suave'
    },
    {
      title: 'Glorieta pastel con columnas y barandas',
      instruction:
        'Con grafito definí el techo de gajos octogonales coronado por una perilla redonda, las columnas blancas, las barandas con barrotes y los dos escaloncitos.',
      tip: 'Alineá las esquinas de las barandas siguiendo los mismos ángulos que el techo.',
      action: 'normal'
    },
    {
      title: 'Cerezo florido en la cima',
      instruction:
        'Dibujá el tronco suave con dos ramitas y las masas mullidas de flores rosadas con algunas florcitas individuales y pétalos volando.',
      tip: 'Permití que una nubecita del árbol toque apenas el borde de la glorieta para unirlos.',
      action: 'normal'
    },
    {
      title: 'Conejita con bufanda celeste',
      instruction:
        'Bocetá al avatar con sus orejas largas, cabello ondulado, bufanda celeste pastel, vestido blanco y azul y brazo levantado en saludo.',
      tip: 'Apoyá sus pies justito sobre los tablones inclinados del puente.',
      action: 'normal'
    },
    {
      title: 'Puente colgante izquierdo de madera',
      instruction:
        'Trazá los tablones curvados paralelos, los postes en los cuatro extremos y las sogas colgantes con barrotes cruzados que unen ambas orillas.',
      tip: 'Separar ligeramente las tablas entre sí le da ese look auténtico de puente de aventura.',
      action: 'normal'
    },
    {
      title: 'Puente colgante derecho hacia el picnic',
      instruction:
        'Construí el segundo puente en espejo descendiendo hacia la derecha con sus postes firmes, pasamanos de cuerda y tablones en perspectiva.',
      tip: 'Mantené el grosor de las maderas parecido al del puente izquierdo para lograr coherencia.',
      action: 'normal'
    },
    {
      title: 'Isla izquierda con cristal estrella',
      instruction:
        'Armá los escalones de piedra gris, la gema de cuatro puntas brillando arriba, el arbusto florido, el caminito de lajas y las facetas rocosas debajo.',
      tip: 'Marcar las caras internas del cristal con líneas rectas lo hace lucir facetado y mágico.',
      action: 'normal'
    },
    {
      title: 'Isla derecha con picnic y farolito',
      instruction:
        'Dibujá la manta a cuadros con su canasta de mimbre, el soporte de madera con el farol colgando, el arbolito tierno y el corte rocoso inferior.',
      tip: 'Hacé el farol ligeramente inclinado como si lo meciera la brisa de altura.',
      action: 'normal'
    },
    {
      title: 'Cascada cayendo hacia la niebla',
      instruction:
        'Trazá las líneas verticales del agua deslizándose desde la orilla central y terminando en rulos de espuma suave y neblina en el vacío.',
      tip: 'Dejá espacios finitos blancos entre las rayas para imitar el brillo del agua cayendo.',
      action: 'normal'
    },
    {
      title: 'Roca central, sendero y enredaderas',
      instruction:
        'Completá el camino de piedras desde la glorieta hacia el puente, tulipanes, flores chiquitas, facetas de roca y enredaderas colgando bajo el borde.',
      tip: 'Esas ramitas colgantes rompen la simetría de la piedra y dan vida silvestre.',
      action: 'normal'
    },
    {
      title: 'Nubes mullidas, mariposa y pajaritos',
      instruction:
        'Envolvé la base de las tres islas con nubes suaves flotando, agregá dos pajaritos lejanos, una mariposita cerca del techo y estrellitas alrededor del cristal.',
      tip: 'Dejar las nubes más bajas apenas esbozadas genera sensación de gran altitud.',
      action: 'normal'
    },
    {
      title: 'Entintado de glorieta y cerezo',
      instruction:
        'Con microfibra negra repasá el techo octagonal, las columnas, las barandas, el tronco y el contorno algodonoso del cerezo.',
      tip: 'Usá trazos livianitos en los listones del techo para conservar la dulzura pastel.',
      action: 'firme'
    },
    {
      title: 'Entintado del avatar en el puente',
      instruction:
        'Pasá en limpio a la conejita saludando, sus orejas, bufanda celeste, melena y zapatitos frenando las líneas donde toca la cuerda del puente.',
      tip: 'Cuidá la carita diminuta para que sus ojitos felices queden cristalinos.',
      action: 'firme'
    },
    {
      title: 'Entintado de ambos puentes de cuerda',
      instruction:
        'Definí cada poste, las sogas curvas y la secuencia ordenada de tablones tanto en el puente izquierdo como en el derecho.',
      tip: 'Hacé el trazo de las cuerdas apenas más finito que los postes de madera.',
      action: 'firme'
    },
    {
      title: 'Entintado de la isla del cristal',
      instruction:
        'Repasá las facetas agudas del cristal de estrella, su base escalonada, los arbustos, las piedras del suelo y las rocas flotantes de abajo.',
      tip: 'Las líneas cortas y precisas en el cristal potencian su brillo mágico.',
      action: 'firme'
    },
    {
      title: 'Entintado de la isla del picnic',
      instruction:
        'Entintá la manta, la canasta de mimbre, el farol colgante, el arbolito de brotes y las paredes rocosas de la isla derecha.',
      tip: 'Dejá los cuadros internos de la manta sin borde negro para pintarlos suave en rosa.',
      action: 'firme'
    },
    {
      title: 'Entintado de roca central y cascada',
      instruction:
        'Pasá en limpio las lajas del sendero, los tulipanes, las enredaderas colgantes, las facetas de piedra y el borde de la cascada.',
      tip: 'Dejá las líneas de caída del agua bien separadas para que respire el brillo.',
      action: 'firme'
    },
    {
      title: 'Entintado final de nubes y detallitos',
      instruction:
        'Remarcá con trazo finísimo las nubes redondas, los pajaritos en V y la mariposa, dejando los destellos dorados sin tinta negra.',
      tip: 'Mantené las nubes más livianas que las rocas para separar el cielo de la tierra.',
      action: 'firme'
    },
    {
      title: 'Limpieza con goma de guías celestes',
      instruction:
        'Con la goma blanca borrá los óvalos guía y las marcas celestes junto con el grafito viejo hasta dejar el mundo flotante impecable.',
      tip: 'Revisá los cruces debajo de los puentes para borrar bien cualquier línea atravesada.',
      action: 'goma'
    },
    {
      title: 'Glorieta marfil y cerezo rosado',
      instruction:
        'Pintá el techo de la glorieta en rosa crema suave degradado, la madera en arena tibia y la copa del cerezo en tonos pétalo pastel.',
      tip: 'Dejar la cara frontal de las columnas en crema luminoso realza la arquitectura.',
      action: 'color'
    },
    {
      title: 'Conejita y puentes de madera miel',
      instruction:
        'Coloreá al avatar en blanco y celeste pastel, y dale madera cálida más oscura a los postes y pasamanos de ambos puentes colgantes.',
      tip: 'Sombrear suavemente cada tablón alternado aporta textura rústica súper linda.',
      action: 'color'
    },
    {
      title: 'Isla izquierda y cristal mágico',
      instruction:
        'Degradá el cristal de estrella en amarillo oro, celeste y aguamarina con destellitos alrededor, el pedestal en gris frío y el pasto en verde pastel.',
      tip: 'Dejar las puntas superiores muy claras hace que el cristal parezca brillar solo.',
      action: 'color'
    },
    {
      title: 'Manta a cuadros, canasta y farol cálido',
      instruction:
        'Pintá los cuadritos del mantel en rosa coral y blanco, la canasta en mimbre miel, el farol con luz amarilla tibiecita y la roca en marrón suave.',
      tip: 'Un toque amarillo tenue alrededor de la lámpara enciende toda la isla derecha.',
      action: 'color'
    },
    {
      title: 'Roca central, sendero y cascada',
      instruction:
        'Coloreá el césped central en verde manzana claro, las piedras del camino en crema y gris, la cascada en turquesa pastel y la roca en marrón cacao.',
      tip: 'Pintá más oscuro el hueco debajo de los bordes de pasto para resaltar el volumen.',
      action: 'color'
    },
    {
      title: 'Nubes celestes y destellos finales',
      instruction:
        'Sombreá en celeste cielo muy sutil bajo todas las nubes y la neblina de la cascada, completando las estrellitas amarillas y los pétalos sueltos.',
      tip: 'Una pasada livianita de azul en la base de las nubes unifica todo el cielo soñado.',
      action: 'color'
    }
  ],
  strokes: []
};
