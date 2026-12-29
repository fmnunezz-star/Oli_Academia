import type { DrawingLesson } from '../../types';

const SLUG = 'princesa-arcoiris';

/** Lección P1i: Princesa del Arcoíris (promovida desde P1-3 · 30 micro-pasos) */
export const P1I_LESSON: DrawingLesson = {
  id: 'cuentos-princesa-arcoiris',
  code: 'P1i',
  levelId: 'nivel-cuentos',
  order: 9,
  title: 'Princesa del Arcoíris',
  subtitle: 'Melena rubia rizada, moño pastel, varita con cintas y vestido multicolor sobre nubes',
  emoji: '🌈',
  category: 'princesas',
  difficulty: 'Base',
  durationMinutes: 27,
  materials: ['Lápiz suave (HB)', 'Lápiz o fibra marrón', 'Lápices pastel arcoíris y dorado', 'Goma'],
  coverImage: `./images/dibujo/cuentos/${SLUG}-paso-30.webp`,
  stepImages: Array.from({ length: 30 }, (_, i) => `./images/dibujo/cuentos/${SLUG}-paso-${i + 1}.webp`),
  steps: [
    {
      title: 'Círculo de la cabeza',
      instruction:
        'Con lápiz suave dibujá un círculo redondeado arriba en el centro para la cabeza de la princesita alegre.',
      tip: 'Inclinalo apenas hacia la izquierda para darle energía de saltito feliz.',
      action: 'suave'
    },
    {
      title: 'Cruz facial, coronita y moño',
      instruction:
        'Marcá la cruz curva dentro del círculo, la orejita izquierda y arriba a la izquierda la silueta de la coronita con un óvalo inclinado para el gran moño.',
      tip: 'Ubicá la coronita sobre el moño pastel bien ladeada.',
      action: 'suave'
    },
    {
      title: 'Rizos del cabello y varita de cintas',
      instruction:
        'Rodeá la cabeza con curvas amplias para los rizos cortos y trazá a la derecha el palito inclinado de la varita con su moño y cintas ondeando.',
      tip: 'Dejá que las cintas caigan en curva suave hacia afuera como una brisa.',
      action: 'suave'
    },
    {
      title: 'Corpiño y brazos abiertos',
      instruction:
        'Trazá el torso pequeño, el bracito izquierdo abierto hacia abajo y el derecho doblado levantándose para sostener la varita.',
      tip: 'Abrir los brazos le da toda la alegría de estar jugando entre nubes.',
      action: 'suave'
    },
    {
      title: 'Campana del vestido multicolor',
      instruction:
        'Bajá dos curvas amplias desde la cintura y unilas abajo con un arco ancho para armar la falda en capas.',
      tip: 'Hacé la pollera bien esponjosa para que entren todos los volados arcoíris.',
      action: 'suave'
    },
    {
      title: 'Piernitas saltando y nubes guía',
      instruction:
        'Cerrá las guías con ambas piernitas dando un paso alegre y tres óvalos mullidos en la base para las nubes donde camina.',
      tip: '¡Todo encajado! Ahora empezá a bocetar con lápiz normal.',
      action: 'suave'
    },
    {
      title: 'Contorno de mejillas y orejita',
      instruction:
        'Con lápiz normal bocetá la forma redondita de las mejillas, el mentón tierno y el contorno de la orejita izquierda.',
      tip: 'Redondeá bien los cachetes para una expresión risueña.',
      action: 'normal'
    },
    {
      title: 'Flequillo liviano y despeinado',
      instruction:
        'Dibujá el flequillo suave cayendo sobre la frente con mechoncitos curvos y puntitas alegres.',
      tip: 'Separar un poquito los mechones mantiene el pelo fresco y liviano.',
      action: 'normal'
    },
    {
      title: 'Melena corta con rizos esponjosos',
      instruction:
        'Bocetá las ondas y rulitos cortos abriéndose a ambos lados de la cara como un halo esponjoso.',
      tip: 'Hacé puntitas girando hacia arriba y hacia afuera para dar volumen.',
      action: 'normal'
    },
    {
      title: 'Coronita chiquita y gran moño',
      instruction:
        'Dibujá la corona de tres puntas con bolitas apoyada sobre la vincha y el moño grande de dos lazadas con sus cintitas.',
      tip: 'Las lazadas anchas hacen que el moño se destaque enseguida.',
      action: 'normal'
    },
    {
      title: 'Corpiño y manguitas globo',
      instruction:
        'Trazá las dos manguitas globo fruncidas, el cuello redondeado y el corpiño ajustado del vestido.',
      tip: 'Unas rayitas cortas en el centro ayudan a dividir el frente del corpiño.',
      action: 'normal'
    },
    {
      title: 'Bracitos y manitos expresivas',
      instruction:
        'Bocetá el brazo izquierdo extendido con los dedos abiertos y la manito derecha cerrándose alrededor de la varita.',
      tip: 'Fijate que ambas manos tengan el mismo tamaño delicado.',
      action: 'normal'
    },
    {
      title: 'Varita mágica con moño y cintas',
      instruction:
        'Dibujá el palito recto de la varita, el moño en la punta y las cuatro cintas largas y onduladas cayendo hacia abajo a la derecha.',
      tip: 'Hacé que las cintas se crucen un poquito entre sí para dar movimiento real.',
      action: 'normal'
    },
    {
      title: 'Capas superiores del vestido',
      instruction:
        'Bocetá el primer sobrefaldón ondeado saliendo de la cintura y la capa de volados siguiente.',
      tip: 'Alterná ondas anchas y suaves como pétalos de flor.',
      action: 'normal'
    },
    {
      title: 'Capas inferiores y enagua de encaje',
      instruction:
        'Trazá la tercera capa amplia de la pollera y el borde inferior de voladito blanco con ondas cortitas.',
      tip: 'Cada capa baja un poquito más ancha que la anterior.',
      action: 'normal'
    },
    {
      title: 'Piernitas, zapatitos y nubes',
      instruction:
        'Completá el boceto dibujando ambas piernitas caminando, sus zapatitos simples y los bordes algodonosos de las nubes debajo.',
      tip: '¡Silueta completa! Ahora pasá al delineado marrón limpio.',
      action: 'normal'
    },
    {
      title: 'Ojitos brillantes mirando felices',
      instruction:
        'Con lápiz o fibra marrón delineá los ojos grandes y redondos con pestañas cortas y dos brillos blancos en cada iris.',
      tip: 'Dejá los circulitos de luz completamente limpios para que chispeen.',
      action: 'firme'
    },
    {
      title: 'Cejas, sonrisa abierta y rubor',
      instruction:
        'Trazá las cejas finitas, la naricita mínima, la sonrisa abierta bien alegre con lengüita y las rayitas de rubor en cada mejilla.',
      tip: 'Curvá las comisuras hacia arriba para que parezca reír de verdad.',
      action: 'firme'
    },
    {
      title: 'Corona dorada y moño de la vincha',
      instruction:
        'Repasá firme la coronita con sus perlitas en las puntas y el gran moño pastel con pliegues que salen del nudo central.',
      tip: 'Una doble línea en la vincha la integra con el cabello.',
      action: 'firme'
    },
    {
      title: 'Rizos definidos y flequillo',
      instruction:
        'Delineá toda la melena rizada con líneas fluidas de mechones internos y el flequillo delicado sobre la frente.',
      tip: 'Soltá la presión al cerrar cada rulo para que se vea sedoso.',
      action: 'firme'
    },
    {
      title: 'Corpiño, manguitas y brazos',
      instruction:
        'Repasá el cuello con puntilla, las manguitas globo fruncidas, el panel frontal del corpiño y ambos bracitos con sus manos.',
      tip: 'Marcá sutilmente el borde fruncido de cada manga.',
      action: 'firme'
    },
    {
      title: 'Varita y cintas flameantes',
      instruction:
        'Delineá el palito de la varita, el moño superior con sus pliegues y el doble borde continuo de las cuatro cintas largas.',
      tip: 'Terminá cada cinta en dos puntitas en forma de V para más fantasía.',
      action: 'firme'
    },
    {
      title: 'Volados completos, zapatitos y nubes',
      instruction:
        'Repasá todas las capas ondeadas de la falda, la puntilla inferior, las piernas con sus zapatitos y las curvas mullidas de las nubes.',
      tip: 'Usá trazos livianos en las nubes para que parezcan súper blanditas.',
      action: 'firme'
    },
    {
      title: 'Corazoncitos, brillos y goma',
      instruction:
        'Dibujá los corazoncitos flotantes, las estrellitas de cuatro puntas y puntitos alrededor, y borrá todas las guías celestes.',
      tip: 'Revisá que las nubes y las cintas queden bien limpias antes de pintar.',
      action: 'goma'
    },
    {
      title: 'Piel cálida y rubor rosado',
      instruction:
        'Pintá suave en durazno clarito el rostro, la oreja, el cuello, los brazos y las piernas, y sumá rubor rosado tierno en las mejillas.',
      tip: 'Difuminá los bordes del rubor en circulitos muy chiquitos.',
      action: 'color'
    },
    {
      title: 'Ojos castaños y boquita feliz',
      instruction:
        'Coloreá ambos ojos en castaño caramelo con brillos blancos limpios y pintá la sonrisa abierta en rosa coral suave.',
      tip: 'Oscurecé apenas la parte alta de cada ojo para más dulzura.',
      action: 'color'
    },
    {
      title: 'Cabello rubio miel rizado',
      instruction:
        'Pintá los rizos en rubio miel pastel dejando zonas casi blancas arriba como luces naturales del sol.',
      tip: 'Seguí las ondas de cada rulo con trazos curvos.',
      action: 'color'
    },
    {
      title: 'Coronita, moño y varita arcoíris',
      instruction:
        'Iluminá la corona en dorado, pintá el moño de la vincha y el moño de la varita combinando rosa, amarillo, celeste y lila, y teñí igual las cintas al viento.',
      tip: 'Fundí los tonos muy suavecito a lo largo de cada cinta.',
      action: 'color'
    },
    {
      title: 'Vestido multicolor en tonos pastel',
      instruction:
        'Coloreá el corpiño y las capas de la falda alternando lila, rosa durazno, amarillo manteca, menta y celeste lavanda dejando blanco el encaje del ruedo.',
      tip: 'Hacé las transiciones bien suaves como un arcoíris de acuarela.',
      action: 'color'
    },
    {
      title: 'Nubes de algodón, corazones y chispas',
      instruction:
        'Pintá los zapatitos en rosa lavanda, las nubes en blanco con sombritas celestes y rosas, los corazoncitos en pastel y las estrellitas en dorado.',
      tip: '¡Qué explosión de ternura y color, Oli! Tu Princesa del Arcoíris irradia alegría.',
      action: 'color'
    }
  ],
  strokes: []
};
