import type { DrawingLesson } from '../../types';

const REALISMO_MATERIALS = [
  'Lápiz celeste o HB suave',
  'Lápiz 2B',
  'Lápiz 4B–6B',
  'Difumino y goma moldeable'
];

const SLUG = 'labios-cerrados';

/** Nivel Realismo R2 — Lección R2f: Labios Cerrados (30 pasos) */
export const R2F_LESSON: DrawingLesson = {
  id: 'realismo-labios-cerrados',
  code: 'R2f',
  levelId: 'nivel-realismo-rasgos',
  order: 16,
  title: 'Labios Cerrados',
  subtitle: 'Boca serena cerrada con línea central en onda M, labios balanceados, brillos verticales y sombra suave bajo el mentón',
  emoji: '💋',
  category: 'realismo-rasgos',
  difficulty: 'Intermedio',
  durationMinutes: 26,
  materials: REALISMO_MATERIALS,
  coverImage: `./images/dibujo/realismo/${SLUG}-paso-30.webp`,
  stepImages: Array.from({ length: 30 }, (_, i) => `./images/dibujo/realismo/${SLUG}-paso-${i + 1}.webp`),
  steps: [
    {
      title: 'Eje vertical y línea de comisuras',
      instruction:
        'Trazá con lápiz celeste un eje vertical centrado y una línea horizontal que marque dónde se apoyarán ambas comisuras de la boca.',
      tip: 'Al igual que en un retrato, la simetría tranquila empieza con una cruz limpia.',
      action: 'suave'
    },
    {
      title: 'Filtrum y contorno del arco superior',
      instruction:
        'Ubicá el huequito del filtrum arriba y dibujá la silueta elegante del arco de cupido descendiendo suave hacia los extremos.',
      tip: 'Hacé ambos picos suaves y redondeados para lograr una expresión serena.',
      action: 'suave'
    },
    {
      title: 'Línea central en onda M',
      instruction:
        'Trazá la línea donde se cierran los labios: baja en las esquinas, sube apenitas en los laterales y desciende suave justo al centro.',
      tip: 'Evitá una raya recta aburrida: esa suave onda es lo que da personalidad y volumen.',
      action: 'suave'
    },
    {
      title: 'Curva base del labio inferior',
      instruction:
        'Cerrá la boca por debajo con una curva redondeada amplia y dibujá una guía punteada para la sombra corta hacia el mentón.',
      tip: 'El labio inferior siempre ocupa un poco más de altura que el superior en reposo.',
      action: 'suave'
    },
    {
      title: 'Almohadillas blandas de volumen',
      instruction:
        'Insinuá las tres almohadillas superiores y las dos inferiores como óvalos livianos para ubicar los puntos más altos de cada curva.',
      tip: 'Imaginá cómo se apoyan las dos almohaditas inferiores sosteniendo la bolita central de arriba.',
      action: 'suave'
    },
    {
      title: 'Líneas de flujo vertical y luz',
      instruction:
        'Agregá guías verticales curvas repartidas en ambos labios y una flecha celeste recordando que la luz llega desde arriba a la izquierda.',
      tip: '¡Genial, Oli! Ya tenés una base súper clara para pasar al lápiz HB.',
      action: 'suave'
    },
    {
      title: 'Picos del arco de cupido en HB',
      instruction:
        'Dibujá con trazos livianos la pequeña V del centro del labio superior y sus dos curvas descendiendo con dulzura.',
      tip: 'Mantené ese borde delicado: en la realidad lo define el cambio de tono más que una línea negra.',
      action: 'normal'
    },
    {
      title: 'Línea central de cierre',
      instruction:
        'Con lápiz HB bien afilado repasá la onda M de unión entre ambos labios, dejando que se hunda suavemente al centro y en las dos esquinas.',
      tip: 'La línea central es la verdadera protagonista expresiva de unos labios cerrados.',
      action: 'normal'
    },
    {
      title: 'Volumen izquierdo del labio superior',
      instruction:
        'Cerrá suavemente la mitad izquierda del labio superior con líneas muy finas que siguen el descenso hacia la comisura.',
      tip: 'Usá movimientos livianos como si acariciaras el papel.',
      action: 'normal'
    },
    {
      title: 'Volumen derecho del labio superior',
      instruction:
        'Completá la mitad derecha equilibrando el ancho y la altura respecto del eje vertical central.',
      tip: 'Compará ambas comisuras para que la sonrisa serena quede bien pareja.',
      action: 'normal'
    },
    {
      title: 'Curva central del labio inferior',
      instruction:
        'Bocetá el arco inferior bien lleno en el medio, respetando una amplia zona clara para el reflejo satinado.',
      tip: 'Fijate que la curva central acompaña el movimiento de las dos almohadillas.',
      action: 'normal'
    },
    {
      title: 'Laterales hacia las comisuras',
      instruction:
        'Alargá suavemente ambos lados del labio inferior hacia las esquinas de la boca, afinando los trazos a medida que se esconden.',
      tip: 'Dejar las esquinas laterales ligeramente abiertas da una apariencia muy real y dulce.',
      action: 'normal'
    },
    {
      title: 'Sombras pequeñas de las comisuras',
      instruction:
        'Insinuá con HB dos sombras blandas envolviendo el nacimiento de cada comisura sobre la piel de las mejillas.',
      tip: 'Esos hoyuelos suaves sugieren que los labios están hundidos en la curva de la cara.',
      action: 'normal'
    },
    {
      title: 'Columnas suaves del filtrum',
      instruction:
        'Trazá con sombreado tenue el huequito central arriba del arco de cupido para integrar la boca con la parte superior del rostro.',
      tip: 'Casi no aprietes el lápiz: un suspiro de gris alcanza.',
      action: 'normal'
    },
    {
      title: 'Sombra de apoyo bajo el labio',
      instruction:
        'Agregá un sombreado inicial suave en el arco curvo justo debajo del centro del labio inferior.',
      tip: 'Esa franjita ayuda a despegar el labio hacia adelante.',
      action: 'normal'
    },
    {
      title: 'Pliegues verticales delicados',
      instruction:
        'Dibujá rayitas verticales finas curvándose según el sitio de cada labio: derechas al medio y arqueadas en los costados.',
      tip: 'Casi todos los labios cerrados tienen pliegues más visibles en el centro del labio inferior.',
      action: 'normal'
    },
    {
      title: 'Suave tono unificador en HB',
      instruction:
        'Pasá una primera capa gris súper clara por todo el labio superior para diferenciar su plano del inferior.',
      tip: 'Así ya se siente qué parte mira hacia abajo y cuál mira hacia la luz.',
      action: 'normal'
    },
    {
      title: 'Limpieza de construcción celeste',
      instruction:
        'Borrá suavemente las guías celestes que queden a la vista y preparate para el lápiz 2B.',
      tip: '¡Divino boceto, Oli! Ahora vamos a darle firmeza y profundidad.',
      action: 'normal'
    },
    {
      title: 'Línea de unión firme en 2B',
      instruction:
        'Repasá con lápiz 2B la línea ondulada que separa ambos labios, concentrando la fuerza en las comisuras y en la hendidura central.',
      tip: 'No la hagas igual de oscura en toda su longitud: dejá respirar los medios laterales.',
      action: 'firme'
    },
    {
      title: 'Acentos profundos de esquina',
      instruction:
        'Oscurecé los dos rincones extremos donde se esconden los labios y el hueco sutil justo bajo el tubérculo central.',
      tip: 'Esos tres puntitos oscuros anclan toda la forma de la boca.',
      action: 'firme'
    },
    {
      title: 'Plano completo del labio superior',
      instruction:
        'Bloqueá con 2B el plano inclinado del labio superior respetando su degradado hacia el arco iluminado de arriba.',
      tip: 'Cuidá los bordecitos de luz sobre el perfil del arco de cupido.',
      action: 'firme'
    },
    {
      title: 'Sombra propia bajo el labio inferior',
      instruction:
        'Sombreado firme en la base inferior del labio y la sombra curva pegada justo debajo sobre la piel.',
      tip: 'Separar bien ambas zonas con una luz sutil evita que el labio parezca cortado.',
      action: 'firme'
    },
    {
      title: 'Pliegues definidos en sombra',
      instruction:
        'Reforzá las líneas verticales más marcadas cerca de la línea central y de la base curva inferior.',
      tip: 'Dejá casi sin tocar la franja brillante del centro del labio de abajo.',
      action: 'firme'
    },
    {
      title: 'Mapa tonal 2B terminado',
      instruction:
        'Evaluá la calma y el equilibrio del sombreado antes de entrar en el difuminado final.',
      tip: '¡Excelente estructura de valores, Oli! Vamos a pulir la piel.',
      action: 'firme'
    },
    {
      title: 'Difuminado suave de medios tonos',
      instruction:
        'Con el difumino integrá suavemente el labio superior, la zona del filtrum y las sombras blandas a los lados de las comisuras.',
      tip: 'Trabajá con toques muy livianos para no borrar tus texturas verticales.',
      action: 'color'
    },
    {
      title: 'Modelado 4B en el labio inferior',
      instruction:
        'Construí con 4B el degradado que va desde la línea central hacia el centro brillante y vuelve a oscurecerse en la curva de abajo.',
      tip: 'Esa doble transición es la clave para que el labio se sienta bien mullido.',
      action: 'color'
    },
    {
      title: 'Refinamiento de arrugas finas',
      instruction:
        'Afilá el lápiz y volvé a insinuar líneas sutiles de piel a lo largo del labio inferior y alrededor de la unión central.',
      tip: 'Usá trazos cortitos curvos, nunca rígidos ni espaciados idénticos.',
      action: 'color'
    },
    {
      title: 'Acentos aterciopelados 6B',
      instruction:
        'Con 6B profundizá el núcleo de las comisuras, la caída del centro de la onda M y la zona más densa bajo el labio inferior.',
      tip: 'Poquita cantidad pero bien puesta logra un contraste de estudio profesional.',
      action: 'color'
    },
    {
      title: 'Brillos verticales con goma moldeable',
      instruction:
        'Rescatá con la punta fina de la goma una serie de destellos chiquitos verticales sobre el centro del labio inferior y un halo fino sobre el arco de cupido.',
      tip: 'Esos reflejos partidos por las líneas de piel hacen que el labio brille de verdad.',
      action: 'color'
    },
    {
      title: 'Labios cerrados terminados',
      instruction:
        'Mirá tu dibujo desde lejos, suavizá cualquier transición brusca y celebrá tus labios cerrados llenos de volumen real.',
      tip: '¡Súper delicado, Oli! Lograste suavidad, volumen y naturalidad sin un solo trazo duro.',
      action: 'color'
    }
  ],
  strokes: []
};
