import type { DrawingLesson } from '../../types';

const REALISMO_MATERIALS = [
  'Lápiz HB',
  'Lápiz 2B',
  'Lápiz 4B–6B',
  'Difumino y goma moldeable'
];

const SLUG = 'cilindro-sombra';

/** Lección R1d: Cilindro con Sombra (30 micro-pasos a grafito) */
export const R1D_LESSON: DrawingLesson = {
  id: 'realismo-cilindro-sombra',
  code: 'R1d',
  levelId: 'nivel-realismo-base',
  order: 4,
  title: 'Cilindro con Sombra',
  subtitle: 'Elipses simétricas, gradiente curvo vertical, luz reflejada y sombra proyectada',
  emoji: '🥫',
  category: 'realismo-base',
  difficulty: 'Base',
  durationMinutes: 24,
  materials: REALISMO_MATERIALS,
  coverImage: `./images/dibujo/realismo/${SLUG}-paso-30.webp`,
  stepImages: Array.from({ length: 30 }, (_, i) => `./images/dibujo/realismo/${SLUG}-paso-${i + 1}.webp`),
  steps: [
    {
      title: 'Eje vertical y niveles de elipses',
      instruction:
        'Con lápiz celeste suave trazá el eje vertical de simetría y dos líneas horizontales arriba y abajo para situar la boca y la base.',
      tip: 'Un eje vertical limpio evita que tu cilindro parezca inclinado como una torre de Pisa.',
      action: 'suave'
    },
    {
      title: 'Paredes del rectángulo guía',
      instruction:
        'Trazá a la misma distancia izquierda y derecha las dos líneas verticales que marcan el ancho del cilindro.',
      tip: 'Comprobá que los lados izquierdo y derecho tengan idéntico ancho desde el eje.',
      action: 'suave'
    },
    {
      title: 'Elipse completa superior',
      instruction:
        'Encajá arriba una elipse suave y redondeada en las puntas tocando los bordes izquierdo y derecho del rectángulo.',
      tip: '¡Cuidado con hacer esquinas puntiagudas como un ojo! Las puntas de toda elipse siempre son curvas.',
      action: 'suave'
    },
    {
      title: 'Elipse inferior apenas más abierta',
      instruction:
        'Dibujá la elipse de la base un poquitito más abierta verticalmente que la de arriba porque se encuentra más lejos de la línea de tus ojos.',
      tip: 'Trazá toda la elipse aunque la curva trasera después no se vea: así queda simétrica.',
      action: 'suave'
    },
    {
      title: 'Flecha de luz y banda del terminador',
      instruction:
        'Agregá la flecha de luz llegando desde la izquierda y marcá dos líneas verticales suaves para ubicar el brillo y el terminador vertical.',
      tip: 'En un cilindro vertical tanto la luz como la sombra viajan como franjas verticales suaves.',
      action: 'suave'
    },
    {
      title: 'Huella de la sombra proyectada',
      instruction:
        'Extendé hacia la derecha desde la base el óvalo suave de la sombra proyectada sobre la mesa.',
      tip: '¡Excelente, Oli! Ya tenés construida la caja transparente del cilindro.',
      action: 'suave'
    },
    {
      title: 'Arco trasero de la elipse superior',
      instruction:
        'Con lápiz HB delineá con delicadeza el borde lejano superior de la tapa redonda.',
      tip: 'Al estar más lejos y recibir luz, dejá esa línea bien sutil y limpia.',
      action: 'normal'
    },
    {
      title: 'Arco delantero de la tapa',
      instruction:
        'Completá el borde frontal de la elipse superior uniendo suavemente ambas curvas laterales.',
      tip: 'Cuidá que las dos mitades a izquierda y derecha del eje se vean gemelas.',
      action: 'normal'
    },
    {
      title: 'Borde lateral izquierdo en HB',
      instruction:
        'Bajá el contorno recto izquierdo desde la elipse superior hasta la base con trazo liviano.',
      tip: 'Este costado recibe luz directa: mantenelo fino y limpio.',
      action: 'normal'
    },
    {
      title: 'Borde lateral derecho en HB',
      instruction:
        'Trazá la pared vertical derecha paralela al eje central celeste.',
      tip: 'Compará ambos bordes de arriba abajo para asegurar que no se abran ni se cierren.',
      action: 'normal'
    },
    {
      title: 'Curva frontal de la base',
      instruction:
        'Dibujá en HB la curva visible inferior del cilindro apoyándose redonda sobre la mesa.',
      tip: 'Nunca la dibujes recta: es la que le cuenta al ojo que el objeto es redondo.',
      action: 'normal'
    },
    {
      title: 'Unión de esquinas curvas en la base',
      instruction:
        'Redondeá delicadamente las transiciones entre las paredes verticales y la elipse inferior.',
      tip: 'Que la línea fluya continua sin frenos bruscos en los costados.',
      action: 'normal'
    },
    {
      title: 'Franja de luz central izquierda',
      instruction:
        'Insinuá con trazos HB muy suaves dónde caerá la columna más luminosa sobre el cuerpo del cilindro.',
      tip: 'La luz máxima no queda pegada al borde izquierdo sino apenitas hacia adentro.',
      action: 'normal'
    },
    {
      title: 'Vertical guía del terminador',
      instruction:
        'Trazá muy tenue la línea vertical en la zona derecha donde comienza el giro hacia la sombra propia.',
      tip: 'Te servirá para saber dónde concentrar el grafito más intenso.',
      action: 'normal'
    },
    {
      title: 'Reserva del reflejo lateral derecho',
      instruction:
        'Dejá marcada una franja finita junto al borde derecho para la luz reflejada que vuelve desde la mesa.',
      tip: 'Ese pequeño respiro luminoso es lo que redondea mágicamente el cuerpo.',
      action: 'normal'
    },
    {
      title: 'Contorno superior de la sombra proyectada',
      instruction:
        'Bocetá suave la salida de la sombra desde la mitad derecha del cilindro hacia afuera.',
      tip: 'Recordá mantener el borde trasero difuso y liviano.',
      action: 'normal'
    },
    {
      title: 'Curva frontal de la sombra proyectada',
      instruction:
        'Completá el contorno suave inferior de la sombra hasta volver a la base del cilindro.',
      tip: 'Asegurate de que parezca apoyada bien plana sobre la mesa.',
      action: 'normal'
    },
    {
      title: 'Trazos verticales suaves de orientación',
      instruction:
        'Sumá algunas rayitas verticales ligeras sobre el costado derecho para preparar el sombreado.',
      tip: '¡Muy bien! Toda la silueta del cilindro está equilibrada y lista para el 2B.',
      action: 'normal'
    },
    {
      title: 'Contorno limpio de la tapa en 2B',
      instruction:
        'Con lápiz 2B definí el borde de la elipse superior dejando más tenue la curva trasera.',
      tip: 'La variación de presión le da aire y profundidad a la boca del cilindro.',
      action: 'firme'
    },
    {
      title: 'Definición de ambos lados verticales',
      instruction:
        'Repasá firmemente la pared derecha y con mucha suavidad la pared izquierda que mira a la luz.',
      tip: 'Evitá recargar el contorno de la izquierda para que parezca bañado de claridad.',
      action: 'firme'
    },
    {
      title: 'Base de apoyo firme y curva',
      instruction:
        'Afirmá la elipse inferior poniendo un poco más de peso en el punto donde apoya y hacia el lado derecho.',
      tip: 'Ahí nace la sombra de contacto que asienta el cilindro con realismo.',
      action: 'firme'
    },
    {
      title: 'Bloqueo vertical del terminador',
      instruction:
        'Sombreá en 2B suave la franja de sombra propia vertical del costado derecho manteniendo clara la tapa superior.',
      tip: 'La tapa plana recibe casi toda la luz, por eso siempre contrasta con el lado en sombra.',
      action: 'firme'
    },
    {
      title: 'Bloqueo inicial de la sombra en mesa',
      instruction:
        'Llená suavemente en 2B la huella ovalada de la sombra proyectada hacia la derecha.',
      tip: 'Pegada a la base dejala un poquito más concentrada.',
      action: 'firme'
    },
    {
      title: 'Limpieza de guías celestes',
      instruction:
        'Retirá las líneas celestes con goma moldeable dando toquecitos suaves hasta dejar impecable tu cilindro en 2B.',
      tip: 'Revisá que las elipses luzcan bien limpias antes de empezar el degradado final.',
      action: 'goma'
    },
    {
      title: 'Primera capa tonal vertical en 2B',
      instruction:
        'Construí con trazos verticales y curvas suaves una capa liviana de gris desde el centro hacia la derecha.',
      tip: 'Dejá la columna clara izquierda casi en papel blanco para resaltar el brillo.',
      action: 'color'
    },
    {
      title: 'Profundización de sombra propia y proyectada',
      instruction:
        'Reforzá el corazón vertical oscuro cerca de la derecha y el comienzo de la sombra proyectada sobre la superficie.',
      tip: 'Fijate cómo al oscurecer ese centro la orillita derecha vuelve a lucir luminosa.',
      action: 'color'
    },
    {
      title: 'Degradado continuo con 4B',
      instruction:
        'Con lápiz 4B suavizá el paso entre luz, medio tono y sombra propia mezclando trazos verticales muy juntitos y curvas sutiles.',
      tip: 'La clave de los cuerpos redondos es que no se note dónde empieza ni dónde termina un tono.',
      action: 'color'
    },
    {
      title: 'Sombra de contacto 6B en la base',
      instruction:
        'Aplicá acentos de lápiz 6B pegados a la parte inferior derecha y en la base de la sombra proyectada.',
      tip: 'Ese pequeño toque intenso da una sensación enorme de peso y realismo.',
      action: 'color'
    },
    {
      title: 'Difuminado suave y matiz de la tapa',
      instruction:
        'Integrá los grises con el difumino respetando la dirección vertical y dale un velo muy tenue a la tapa para sugerir textura de yeso o papel.',
      tip: 'Mantené la tapa siempre mucho más clara que la sombra lateral.',
      action: 'color'
    },
    {
      title: 'Brillos con goma moldeable y cierre',
      instruction:
        'Limpiá con goma moldeable la franja de luz máxima vertical y el reflejo del borde derecho. ¡Tu cilindro quedó súper liso y tridimensional!',
      tip: '¡Impecable, Oli! Este ejercicio te va a servir para tazas, jarrones, brazos y troncos.',
      action: 'color'
    }
  ],
  strokes: []
};
