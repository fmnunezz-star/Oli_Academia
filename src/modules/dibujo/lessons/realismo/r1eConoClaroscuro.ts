import type { DrawingLesson } from '../../types';

const REALISMO_MATERIALS = [
  'Lápiz HB',
  'Lápiz 2B',
  'Lápiz 4B–6B',
  'Difumino y goma moldeable'
];

const SLUG = 'cono-claroscuro';

/** Lección R1e: Cono en Claroscuro (30 micro-pasos a grafito) */
export const R1E_LESSON: DrawingLesson = {
  id: 'realismo-cono-claroscuro',
  code: 'R1e',
  levelId: 'nivel-realismo-base',
  order: 5,
  title: 'Cono en Claroscuro',
  subtitle: 'Vértice centrado, base elíptica, degradado radial en triángulo y sombra proyectada',
  emoji: '🔺',
  category: 'realismo-base',
  difficulty: 'Base',
  durationMinutes: 24,
  materials: REALISMO_MATERIALS,
  coverImage: `./images/dibujo/realismo/${SLUG}-paso-30.webp`,
  stepImages: Array.from({ length: 30 }, (_, i) => `./images/dibujo/realismo/${SLUG}-paso-${i + 1}.webp`),
  steps: [
    {
      title: 'Horizonte, eje central y vértice',
      instruction:
        'Con lápiz celeste suave trazá la línea horizontal de la mesa, el eje vertical central y el puntito exacto del vértice bien arriba.',
      tip: 'Asegurate de que el vértice caiga exactamente sobre el eje vertical para que el cono esté derecho.',
      action: 'suave'
    },
    {
      title: 'Ancho de la base sobre el eje',
      instruction:
        'Marcá abajo la línea horizontal del centro de la base con el mismo ancho hacia izquierda y derecha.',
      tip: 'Medir ambas mitades desde el eje asegura un cono armónico y estable.',
      action: 'suave'
    },
    {
      title: 'Aristas inclinadas izquierda y derecha',
      instruction:
        'Uní el vértice superior con los dos extremos de la base trazando dos diagonales firmes y simétricas.',
      tip: 'Si se parecen a una carpa perfectamente pareja, vas excelente.',
      action: 'suave'
    },
    {
      title: 'Elipse guía de la base curva',
      instruction:
        'Dibujá abajo la elipse suave redondeando bien los extremos donde se encuentran las diagonales.',
      tip: 'Fijate que las líneas laterales abracen tangencialmente la elipse sin formar puntitas filosas.',
      action: 'suave'
    },
    {
      title: 'Flecha de luz y rayo terminador',
      instruction:
        'Indicá la luz desde la izquierda con una flecha y trazá desde el vértice un rayo diagonal que baje hasta la base para marcar el terminador.',
      tip: 'En el cono todas las bandas de luz y sombra se abren como un abanico desde la punta.',
      action: 'suave'
    },
    {
      title: 'Triángulo de sombra proyectada',
      instruction:
        'Desde el borde derecho de la base extendé la silueta triangular suavizada de la sombra sobre la mesa.',
      tip: '¡Genial, Oli! Ya tenés tu cono perfectamente planteado para empezar en HB.',
      action: 'suave'
    },
    {
      title: 'Punta superior en lápiz HB',
      instruction:
        'Con lápiz HB bien afilado definí la curvita diminuta de la punta del cono en lo alto.',
      tip: 'Suavizar apenas el ápice en un micro-arco lo vuelve más real que un pinchazo afilado.',
      action: 'normal'
    },
    {
      title: 'Diagonal izquierda hacia la base',
      instruction:
        'Trazá suave la ladera izquierda bajando desde el vértice hacia la mesa sin apretar demasiado.',
      tip: 'Como recibe la luz de frente, esta orilla tiene que verse liviana y despejada.',
      action: 'normal'
    },
    {
      title: 'Diagonal derecha en lápiz HB',
      instruction:
        'Bajá el contorno derecho acompañando la guía celeste con pulso parejo hasta tocar la curva de la base.',
      tip: 'Hacé el movimiento de un solo tirón usando el hombro para que salga derechito.',
      action: 'normal'
    },
    {
      title: 'Empalme curvo izquierdo de la base',
      instruction:
        'Redondeá delicadamente el encuentro entre la diagonal izquierda y el comienzo de la elipse inferior.',
      tip: 'Ese giro continuo evita que la base parezca pegada con escuadra.',
      action: 'normal'
    },
    {
      title: 'Curva central de la elipse inferior',
      instruction:
        'Completá el arco delantero apoyado sobre la mesa siguiendo suavemente la guía inferior.',
      tip: 'Revisá que los dos lados de la curva suban simétricos hacia atrás.',
      action: 'normal'
    },
    {
      title: 'Empalme curvo derecho de la base',
      instruction:
        'Cerrá la curva derecha empalmando el arco de la elipse con la diagonal lateral.',
      tip: '¡Listo! Ya tiene toda la presencia sólida de un cono real.',
      action: 'normal'
    },
    {
      title: 'Eje radial de la luz principal',
      instruction:
        'Marcá muy sutil una línea inclinada desde el vértice hacia la parte izquierda-media de la base para reservar el brillo principal.',
      tip: 'Recordá que ese triángulo blanco se va afinando hasta desaparecer en la punta.',
      action: 'normal'
    },
    {
      title: 'Línea diagonal del terminador',
      instruction:
        'Insinuá el rayo del terminador abriéndose desde el vértice hacia la zona derecha-inferior.',
      tip: 'Ahí va a nacer el degradado más intenso hacia el lado oscuro.',
      action: 'normal'
    },
    {
      title: 'Horizonte detrás del cono',
      instruction:
        'Trazá suave la línea horizontal de la mesa a izquierda y derecha cuidando que coincidan en altura.',
      tip: 'Imaginá que cruza recta por detrás del cono.',
      action: 'normal'
    },
    {
      title: 'Borde trasero de la sombra proyectada',
      instruction:
        'Dibujá tenue el límite posterior de la sombra saliendo hacia la derecha sobre la mesa.',
      tip: 'Mantené ese borde relajado para difuminarlo más adelante.',
      action: 'normal'
    },
    {
      title: 'Borde frontal de la sombra proyectada',
      instruction:
        'Uní suavemente el frente de la sombra con el apoyo inferior del cono.',
      tip: 'Las sombras se vuelven más angostas y suaves al alejarse del objeto.',
      action: 'normal'
    },
    {
      title: 'Líneas radiales suaves de preparación',
      instruction:
        'Sumá dos o tres rayitas inclinadas ultra tenues acompañando la pendiente derecha del cono.',
      tip: '¡Excelente trabajo! Ahora pasamos al lápiz 2B para dar carácter.',
      action: 'normal'
    },
    {
      title: 'Vértice y laderas definidas en 2B',
      instruction:
        'Con lápiz 2B afirmá el contorno derecho y la punta, dejando liviano el lado izquierdo iluminado.',
      tip: 'Controlar la firmeza del trazo ya insinúa volumen antes de sombrear.',
      action: 'firme'
    },
    {
      title: 'Apoyo curvo firme de la base',
      instruction:
        'Repasá la base elíptica acentuando especialmente el contacto inferior derecho contra la mesa.',
      tip: 'Esa curvita oscura ancla inmediatamente el cono a la superficie.',
      action: 'firme'
    },
    {
      title: 'Bloqueo triangular del terminador',
      instruction:
        'Con el 2B acostado pintá suavemente la cuña de sombra propia que nace fina en la punta y se ensancha abajo a la derecha.',
      tip: 'Dejá sin tocar el triángulo luminoso del lado izquierdo.',
      action: 'firme'
    },
    {
      title: 'Horizonte discreto de la mesa',
      instruction:
        'Definí muy suavemente la línea de horizonte atrás para que enmarque el cono sin robar protagonismo.',
      tip: 'Que se sienta tranquila y atmosférica.',
      action: 'firme'
    },
    {
      title: 'Bloqueo de la sombra proyectada',
      instruction:
        'Cubrí con un gris parejo en 2B la huella proyectada hacia la derecha, más firme cerca de la base.',
      tip: 'Ya podés leer perfectamente la forma cónica en el espacio.',
      action: 'firme'
    },
    {
      title: 'Limpieza de guías celestes',
      instruction:
        'Quitá con la goma moldeable las guías celestes de construcción para dejar el bloqueo 2B bien limpio.',
      tip: 'Revisá que no quede grafito desprolijo en el brillo izquierdo.',
      action: 'goma'
    },
    {
      title: 'Base tonal radial con 2B',
      instruction:
        'Aplicá trazos largos e inclinados que salgan desde el vértice cubriendo suavemente el medio tono y la zona derecha en sombra.',
      tip: 'Acompañar la inclinación de las laderas hace que la superficie parezca girando.',
      action: 'color'
    },
    {
      title: 'Sombra propia profunda y proyectada',
      instruction:
        'Acentuá la franja del terminador diagonal y profundizá la sombra proyectada en la mesa dejando respirar el borde derecho.',
      tip: 'La pequeña luz reflejada en el borde derecho le da un toque súper profesional.',
      action: 'color'
    },
    {
      title: 'Degradado fino con 4B',
      instruction:
        'Con lápiz 4B construí la transición sedosa del lado derecho hacia la luz, afinando el trazo al subir hacia el vértice.',
      tip: 'Cuanto más cerca de la punta, más chiquito y controlado hacé el movimiento.',
      action: 'color'
    },
    {
      title: 'Acentos 6B en base y contacto',
      instruction:
        'Sumá lápiz 6B en el tramo de contacto más profundo de la base derecha y el arranque de la sombra proyectada.',
      tip: 'Esos pocos milímetros oscuros disparan la sensación de realismo.',
      action: 'color'
    },
    {
      title: 'Difuminado suave y textura de mesa',
      instruction:
        'Mezclá los grises con el difumino siguiendo las líneas radiales y sumá los trazos horizontales suaves de la mesa.',
      tip: 'Dejá la parte izquierda de la mesa clarita para contrastar con la sombra derecha.',
      action: 'color'
    },
    {
      title: 'Destello radial y acabado final',
      instruction:
        'Repasá con goma moldeable la franja de luz izquierda para dejarla radiante y limpiá suavemente los bordes exteriores. ¡Tu cono en claroscuro está impecable!',
      tip: '¡Genia, Oli! Ya dominás las tres formas curvas: esfera, cilindro y cono.',
      action: 'color'
    }
  ],
  strokes: []
};
