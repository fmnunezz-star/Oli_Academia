import type { DrawingLesson } from '../../types';

const ROBLOX_ACCESSORY_MATERIALS = [
  'Lápiz celeste o HB suave',
  'Lápiz 2B y goma blanca',
  'Microfibra o marcador negro fino',
  'Lápices o marcadores de colores'
];

const SLUG = 'accesorio-anteojos-corazon-y2k';

/** Lección B6i: Anteojos de Corazón Y2K (30 micro-pasos) */
export const B6I_LESSON: DrawingLesson = {
  id: `roblox-${SLUG}`,
  code: 'B6i',
  levelId: 'nivel-roblox-accesorios',
  order: 58,
  title: 'Anteojos de Corazón Y2K',
  subtitle: 'Lentes Roblox Y2K en rosa chicle con forma de corazón, cristales lila translúcidos, brillo diagonal y estrellas',
  emoji: '😎',
  category: 'roblox-accesorios',
  difficulty: 'Base',
  durationMinutes: 18,
  materials: ROBLOX_ACCESSORY_MATERIALS,
  coverImage: `./images/dibujo/roblox/${SLUG}-paso-30.webp`,
  stepImages: Array.from({ length: 30 }, (_, i) => `./images/dibujo/roblox/${SLUG}-paso-${i + 1}.webp`),
  steps: [
    {
      title: 'Línea inclinada y óvalo del aro izquierdo',
      instruction:
        'Con lápiz celeste suave trazá un eje inclinado hacia abajo a la derecha y dibujá a la izquierda un óvalo inclinado para encajar el primer corazón.',
      tip: 'Inclinar todo el eje unos grados transforma unos anteojos planos en una vista 3/4 moderna.',
      action: 'suave'
    },
    {
      title: 'Aro derecho más grande y puente nasal',
      instruction:
        'Sobre el mismo eje planteá un óvalo un poquito más grande en la derecha porque está más cerca, uniéndolos con una curvita corta para el puente.',
      tip: 'La diferencia sutil de tamaño entre ambos aros le da una perspectiva muy convincente.',
      action: 'suave'
    },
    {
      title: 'Óvalos interiores para los dos cristales',
      instruction:
        'Copiá por dentro de cada aro un óvalo más chico para reservar el grosor mullido y ancho del marco plástico de estilo Y2K.',
      tip: 'Dejar un marco generoso alrededor del vidrio es justo lo que define la onda retro 2000.',
      action: 'suave'
    },
    {
      title: 'Guías curvas de ambas patillas',
      instruction:
        'Sacá una patilla curva saliendo detrás del aro izquierdo hacia el fondo y otra desde el costado derecho inclinada hacia afuera y doblada al final.',
      tip: 'Respetá la fuga hacia atrás para que las dos puntas de las patillas parezcan paralelas.',
      action: 'suave'
    },
    {
      title: 'Remaches de estrella y brillos del cristal',
      instruction:
        'Ubicá un circulito en cada esquina exterior para las estrellitas doradas y trazá dos rayas diagonales livianas que guiarán los reflejos de los lentes.',
      tip: 'Alinear ambos brillos en la misma diagonal hace que la luz se sienta real y coherente.',
      action: 'suave'
    },
    {
      title: 'Elipse punteada de sombra inferior',
      instruction:
        'Dibujá por debajo de los dos corazones una elipse ancha punteada para ubicar la sombra proyectada de los anteojos flotando en el espacio.',
      tip: 'Desplazar la sombra ligeramente hacia la derecha equilibra el largo de la patilla frontal.',
      action: 'suave'
    },
    {
      title: 'Marco izquierdo en forma de corazón',
      instruction:
        'Con lápiz de grafito convertí el óvalo izquierdo en un corazón grueso y redondeado, dejando un pequeño resalte lateral donde se ubica la estrellita.',
      tip: 'Marcá la hendidura superior suave para que luzca plástica y simpática, no afilada.',
      action: 'normal'
    },
    {
      title: 'Cristal izquierdo y brillo diagonal',
      instruction:
        'Trazá el borde interno del lente siguiendo el corazón del marco, mostrá el canto interno lateral del plástico y sumá la estrellita más dos bandas de brillo.',
      tip: 'Mostrar el grosor del borde interior del aro izquierdo suma muchísimo volumen 3D.',
      action: 'normal'
    },
    {
      title: 'Puente nasal grueso en perspectiva',
      instruction:
        'Construí el pequeño puente curvo entre ambos corazones con su grosor superior e inferior redondeado uniendo limpiamente los dos aros.',
      tip: 'Mantené el puente un poco elevado cerca de la curva media para darle estilo clásico.',
      action: 'normal'
    },
    {
      title: 'Marco derecho ancho con bisel frontal',
      instruction:
        'Dibujá el corazón derecho algo más amplio y simétrico, redondeando bien la punta inferior y abriendo el canto lateral hacia la bisagra dorada.',
      tip: 'Compará las puntas inferiores: la derecha cae más abajo acompañando el eje inclinado.',
      action: 'normal'
    },
    {
      title: 'Cristal derecho, reflejo y estrellita',
      instruction:
        'Definí el hueco del lente derecho con el espesor del borde interno izquierdo, la pequeña estrella dorada del borde externo y el reflejo diagonal doble.',
      tip: 'Respetá una pequeña separación entre las dos rayitas de luz para que parezca vidrio pulido.',
      action: 'normal'
    },
    {
      title: 'Primer tramo de la patilla trasera',
      instruction:
        'Partí de la parte alta detrás del aro izquierdo y extendé la patilla hacia la derecha siguiendo el ángulo de perspectiva sin perder el ancho parejo.',
      tip: 'Suavizá los bordes porque esa patilla queda ligeramente más lejos del espectador.',
      action: 'normal'
    },
    {
      title: 'Curva final de la patilla trasera',
      instruction:
        'Completá el doblez redondeado que baja hacia adentro en el extremo de la patilla posterior hasta rematar en la puntita lisa que apoya en la oreja.',
      tip: 'Asegurate de que caiga limpia detrás de los corazones sin chocar con el lente derecho.',
      action: 'normal'
    },
    {
      title: 'Bisagra dorada y brazo frontal',
      instruction:
        'Agregá la pequeña pieza rectangular de la bisagra en el costado derecho del marco y extendé el brazo plano que se inclina hacia arriba y atrás.',
      tip: 'Afilá apenas el brazo conforme avanza hacia la curva de la oreja.',
      action: 'normal'
    },
    {
      title: 'Tramo de subida de la patilla derecha',
      instruction:
        'Ajustá el ancho del tramo derecho hasta la altura superior del doblez donde comienza a inclinarse la punta de apoyo.',
      tip: 'Mantené las dos líneas superiores paralelas para conservar el aspecto sólido del acetato.',
      action: 'normal'
    },
    {
      title: 'Punta curvada derecha y repaso final',
      instruction:
        'Terminá la curva caída del extremo frontal derecho y revisá que ambos corazones, el puente y las dos patillas formen un conjunto súper armonioso.',
      tip: 'Chequeá que las dos estrellitas queden a alturas coherentes sobre el eje inclinado.',
      action: 'normal'
    },
    {
      title: 'Entintado del aro y cristal izquierdo',
      instruction:
        'Con microfibra negra pasá en limpio el marco corazón izquierdo, el canto interno del lente, la curva de la cara trasera y la pequeña estrella del costado.',
      tip: 'Evitá entintar las líneas de los brillos blancos: después se verán mucho más reales en color.',
      action: 'firme'
    },
    {
      title: 'Entintado del puente nasal',
      instruction:
        'Definí con trazos cortos y seguros las dos curvas del puente uniendo ambos aros y cuidando que los encuentros sean suaves y limpios.',
      tip: 'No hagas el puente demasiado fino o los anteojos perderán el aspecto robusto Y2K.',
      action: 'firme'
    },
    {
      title: 'Entintado del corazón y lente derecho',
      instruction:
        'Repasá el contorno externo ancho del corazón derecho, el filo interno del cristal, el grosor del borde y la segunda estrella decorativa.',
      tip: 'Tirar el contorno en dos curvas largas desde la muesca superior evita bordes temblorosos.',
      action: 'firme'
    },
    {
      title: 'Entintado completo de la patilla trasera',
      instruction:
        'Pasá en limpio la patilla que sale detrás del aro izquierdo con su grosor fino, la curva superior y la punta redondeada que desciende al fondo.',
      tip: 'Usá una línea apenas más liviana atrás para ayudar a leer cuál brazo está más cerca.',
      action: 'firme'
    },
    {
      title: 'Entintado de la bisagra y brazo frontal',
      instruction:
        'Entintá el rectángulo metálico de la bisagra derecha y los bordes limpios del brazo frontal hasta el arranque del doblez superior.',
      tip: 'Dejá una rayita vertical limpia en la unión de la bisagra para separar el metal del plástico.',
      action: 'firme'
    },
    {
      title: 'Entintado de la curva media del brazo',
      instruction:
        'Definí el giro suave que prepara la bajada de la patilla frontal derecha manteniendo bien limpia la separación de ambas líneas paralelas.',
      tip: 'Frená justo en el vértice para rematar el gancho de la punta en el siguiente trazo.',
      action: 'firme'
    },
    {
      title: 'Entintado final del gancho derecho',
      instruction:
        'Cerrá la tinta dibujando la punta curva redondeada que baja en el extremo derecho junto con cualquier arista chiquita que necesitaba refuerzo.',
      tip: 'Una puntita lisa y bien cerrada termina el accesorio con prolijidad de producto real.',
      action: 'firme'
    },
    {
      title: 'Limpieza de todas las guías celestes',
      instruction:
        'Con la goma blanca borrá con suavidad las elipses celestes, el eje inclinado y los restos de grafito hasta dejar los anteojos limpios en tinta.',
      tip: 'Dejá bien libres de manchas el centro de los cristales para que el tinte pastel quede parejo.',
      action: 'goma'
    },
    {
      title: 'Marco izquierdo en rosa chicle pastel',
      instruction:
        'Pintá todo el marco del corazón izquierdo y el puente en rosa bebé pastel, reservando bordes iluminados claritos y pintando la estrellita en oro suave.',
      tip: 'Acentuar la curva inferior con un tono más cálido imita el espesor del plástico brillante.',
      action: 'color'
    },
    {
      title: 'Cristal izquierdo lila con brillo blanco',
      instruction:
        'Rellená el lente izquierdo en degradé lila arriba hacia rosa muy suave abajo, dejando intactas dos franjas blancas diagonales para el reflejo.',
      tip: 'Usá trazos largos e inclinados en la misma dirección de la luz para lograr un efecto cristalino.',
      action: 'color'
    },
    {
      title: 'Marco derecho rosa y estrella dorada',
      instruction:
        'Coloreá el corazón derecho en rosa pastel parejo destacando el bisel lateral más claro, sombreando la base y pintando la estrellita en dorado champagne.',
      tip: 'Un filito blanco en la parte alta del corazón simula el brillo típico del acetato nuevo.',
      action: 'color'
    },
    {
      title: 'Cristal derecho en degradé rosado',
      instruction:
        'Aplicá el mismo degradé lila violáceo arriba hacia rosa translúcido abajo en el lente derecho, cuidando las dos bandas diagonales de luz blanca.',
      tip: 'Difuminá suavemente la transición al medio para imitar unos lentes con filtro real.',
      action: 'color'
    },
    {
      title: 'Patillas rosas y bisagra dorada',
      instruction:
        'Pintá ambas patillas en rosa pastel con un leve sombreado interior más cálido y rellená la bisagra del lado derecho en tono dorado suave.',
      tip: 'Mantener la patilla trasera apenas más suave ayuda a que se aleje visualmente.',
      action: 'color'
    },
    {
      title: 'Sombra proyectada y toque Y2K final',
      instruction:
        'Rellená la elipse del suelo con lápiz gris suave horizontal y revisá el brillo blanco de ambos cristales para dejar listos los anteojos.',
      tip: 'El contraste entre el reflejo limpio y el degradé lila termina de darle look de catálogo.',
      action: 'color'
    }
  ],
  strokes: []
};
