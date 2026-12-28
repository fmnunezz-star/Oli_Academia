import type { DrawingLesson } from '../../types';

const ROBLOX_FACE_MATERIALS = [
  'Lápiz celeste o HB suave',
  'Lápiz 2B y goma blanca',
  'Microfibra o marcador negro fino',
  'Lápices o marcadores de colores'
];

const SLUG = 'cara-gatito';

/** Lección B3i: Carita de Gatito (promovida desde B3-9 · 30 micro-pasos) */
export const B3I_LESSON: DrawingLesson = {
  id: 'roblox-cara-gatito',
  code: 'B3i',
  levelId: 'nivel-roblox-caras',
  order: 29,
  title: 'Carita de Gatito',
  subtitle: 'Cabeza inclinada con ojos felinos verde menta llenos de destellos, boca en w y bigotes',
  emoji: '🐱',
  category: 'roblox-caras',
  difficulty: 'Intermedio',
  durationMinutes: 20,
  materials: ROBLOX_FACE_MATERIALS,
  coverImage: `./images/dibujo/roblox/${SLUG}-paso-30.webp`,
  stepImages: Array.from({ length: 30 }, (_, i) => `./images/dibujo/roblox/${SLUG}-paso-${i + 1}.webp`),
  steps: [
    {
      title: 'Cilindro inclinado de costado',
      instruction:
        'Con lápiz celeste suave trazá el cilindro Roblox inclinado unos 12 grados hacia la izquierda, con la parte alta subiendo hacia la derecha.',
      tip: 'Ladear la cabecita le da de inmediato una actitud curiosa y juguetona de gatito.',
      action: 'suave'
    },
    {
      title: 'Cruz inclinada siguiendo el giro',
      instruction:
        'Trazá el eje vertical inclinado acompañando el ladeo y cruzalo con una horizontal que suba suave hacia el ojo derecho.',
      tip: 'Recordá girar toda la cruz junta: así los ojos y la boca nunca quedan chuecos.',
      action: 'suave'
    },
    {
      title: 'Óvalo inclinado de la tapa superior',
      instruction:
        'En la zona superior dibujá el óvalo del bisel inclinado en el mismo ángulo para mostrar la profundidad 3D de la cabeza.',
      tip: 'Como la cabeza también se inclina un poco hacia adelante, la tapa se ve bien clara.',
      action: 'suave'
    },
    {
      title: 'Óvalos guía de ojos felinos',
      instruction:
        'Sobre la línea horizontal inclinada ubicá dos óvalos iguales dejando despejada la frente sin dibujar cejas.',
      tip: 'Prescindir de cejas hace que los ojos alados de gatito se roben toda la atención.',
      action: 'suave'
    },
    {
      title: 'Boca en w y rubor nasal',
      instruction:
        'Debajo del cruce central marcá la pequeña "w" inclinada de la boca y un ovalito punteado en el puente de la nariz para el rubor.',
      tip: 'Hacé las dos curvitas de la "w" subiendo hacia la derecha igual que los ojos.',
      action: 'suave'
    },
    {
      title: 'Mejillas de rubor y cuatro bigotes',
      instruction:
        'Cerrá la guía celeste con dos óvalos punteados en las mejillas y dos rayitas cortas por lado marcando la dirección de los bigotes.',
      tip: '¡Adorables! Esos cuatro bigotes cortos le dan personalidad instantánea.',
      action: 'suave'
    },
    {
      title: 'Curva alta del cilindro inclinado',
      instruction:
        'Con lápiz 2B pasá en limpio el arco superior ladeado y las esquinas altas siguiendo la inclinación celeste.',
      tip: 'Girar tu hoja para enderezar la cabeza hace las curvas mucho más fáciles.',
      action: 'normal'
    },
    {
      title: 'Pared izquierda inclinada',
      instruction:
        'Bajá el contorno lateral izquierdo acompañando el ladeo del cilindro hasta acercarte a la mejilla baja.',
      tip: 'Mantené una curva blandita en la parte inferior izquierda.',
      action: 'normal'
    },
    {
      title: 'Pared derecha inclinada',
      instruction:
        'Trazá el borde derecho más elevado bajando con suavidad hacia el lado derecho del mentón.',
      tip: 'Compará el largo paralelo de ambas paredes respecto del eje inclinado.',
      action: 'normal'
    },
    {
      title: 'Base curva de la barbilla',
      instruction:
        'Cerrá la parte baja redondeada uniendo ambos costados en una curva continua que suba ligeramente hacia la derecha.',
      tip: 'Revisá que la silueta se sienta compacta y súper tierna.',
      action: 'normal'
    },
    {
      title: 'Parte alta del ojo izquierdo',
      instruction:
        'Bocetá el pliegue corto interno, la pestaña superior gruesa con su colita felina afilada hacia arriba y la mitad alta del iris izquierdo.',
      tip: 'Esa colita ascendente es la firma clásica de la mirada de gatito.',
      action: 'normal'
    },
    {
      title: 'Iris menta izquierdo y estrellitas',
      instruction:
        'Cerrá la mitad inferior del iris izquierdo dejando libres el brillo redondo grande, las dos estrellitas y las pestañitas cortas.',
      tip: 'Reservar bien el blanco hace que el verde menta resalte como gema.',
      action: 'normal'
    },
    {
      title: 'Parte alta del ojo derecho',
      instruction:
        'Dibujá el ojo derecho más alto sobre el eje inclinado repitiendo el pliegue interno y la pestaña felina alada.',
      tip: 'Comprobá que ambos lagrimales sigan derechitos la línea guía inclinada.',
      action: 'normal'
    },
    {
      title: 'Iris menta derecho y estrellitas',
      instruction:
        'Completá el iris derecho con su pupila, el brillo redondo principal y las chispitas en estrella en la misma dirección.',
      tip: 'Alinear las luces en ambos ojos une la mirada inclinada con naturalidad.',
      action: 'normal'
    },
    {
      title: 'Cuatro bigotes en las mejillas',
      instruction:
        'Trazá los dos bigotitos oscuros en la mejilla izquierda y los dos en la derecha abriéndose curvos hacia afuera.',
      tip: 'Separalos apenas con distinta inclinación para que luzcan ágiles y graciosos.',
      action: 'normal'
    },
    {
      title: 'Sonrisa gatuna en w inclinada',
      instruction:
        'Cerrá el boceto en grafito con la boquita en "w" redondita acompañando exactamente el ángulo de la cabeza.',
      tip: 'Curvá el piquito del medio hacia arriba para una expresión traviesa.',
      action: 'normal'
    },
    {
      title: 'Tinta en la curva superior',
      instruction:
        'Con microfibra repasá con trazo seguro la tapa alta redondeada siguiendo el ángulo inclinado.',
      tip: 'Un movimiento continuo evita bultitos en la curva superior.',
      action: 'firme'
    },
    {
      title: 'Tinta en el lado izquierdo y base',
      instruction:
        'Entintá la pared lateral izquierda y seguí por la mitad izquierda del mentón con presión pareja.',
      tip: 'Variá apenitas la presión al girar por la esquina baja.',
      action: 'firme'
    },
    {
      title: 'Tinta en el lado derecho y cierre',
      instruction:
        'Repasá la pared derecha inclinada y terminá de unir la base redondeada de la cabecita.',
      tip: 'Comprobá que el contorno exterior cierre limpio y continuo.',
      action: 'firme'
    },
    {
      title: 'Tinta firme en el ojo izquierdo',
      instruction:
        'Delineá completo el ojo izquierdo: pliegue interno fino, pestaña gruesa alada, iris ovalado, pupila, estrellitas y pestañitas de abajo.',
      tip: 'Afiná la punta levantando la microfibra rápido al final de la colita felina.',
      action: 'firme'
    },
    {
      title: 'Tinta firme en el ojo derecho',
      instruction:
        'Repasá completo el ojo derecho elevado con igual firmeza y simetría en la colita alada, el iris y los destellos.',
      tip: 'Mirá el conjunto inclinado de lejos para confirmar el equilibrio de las alas.',
      action: 'firme'
    },
    {
      title: 'Tinta en los cuatro bigotes',
      instruction:
        'Con la punta más finita entintá los dos bigotes de la mejilla izquierda y los dos de la derecha en trazos cortitos y ágiles.',
      tip: 'Despegar rápido la punta evita que los extremos queden redondeados.',
      action: 'firme'
    },
    {
      title: 'Tinta en la boca de gatito',
      instruction:
        'Finalizá el entintado con la sonrisa "w" inclinada y dale unos segundos a la microfibra para secar por completo.',
      tip: 'Esperar antes de borrar protege la nitidez de los bigotes finos.',
      action: 'firme'
    },
    {
      title: 'Borrado completo de guías celestes',
      instruction:
        'Pasá la goma blanca suave por toda la lámina quitando las líneas celestes y restos de lápiz para dejar limpia tu carita de gatito.',
      tip: '¡Mirá qué viva y juguetona se ve ya solo en tinta negra!',
      action: 'goma'
    },
    {
      title: 'Ojo izquierdo en verde menta',
      instruction:
        'Pintá el iris izquierdo en degradé de verde esmeralda profundo arriba hacia verde agua menta brillante abajo, cuidando las estrellitas.',
      tip: 'Ese tono menta luminoso hace que los ojos de gatito se vean súper pícaros.',
      action: 'color'
    },
    {
      title: 'Ojo derecho en verde menta',
      instruction:
        'Coloreá el iris derecho con el mismo degradé esmeralda a menta y rellená su pupila oscura dejando los brillos blancos.',
      tip: 'La media luna inferior bien clara logra ese efecto joya encantador.',
      action: 'color'
    },
    {
      title: 'Rubor rosado en ambas mejillas',
      instruction:
        'Difuminá un rubor rosado tibio alrededor de los bigotes en ambas mejillas sin tapar la nitidez de los trazos oscuros.',
      tip: 'Los cachetes rosados resaltan hermoso junto al verde menta.',
      action: 'color'
    },
    {
      title: 'Rubor suave en el puente nasal',
      instruction:
        'Agregá la franjita corta de rayitas diagonales rosadas entre ambos ojos para completar el gesto travieso.',
      tip: 'Trazos ultra livianos mantienen el puente dulce y natural.',
      action: 'color'
    },
    {
      title: 'Sombreado beige gris a la derecha',
      instruction:
        'Sombreá la pared lateral derecha del cilindro con gris cálido beige siguiendo la inclinación vertical de la cabeza.',
      tip: 'Conservá bien clara la zona alta de la frente donde pega la luz principal.',
      action: 'color'
    },
    {
      title: 'Bisel superior y acabado felino',
      instruction:
        'Extendé el sombreado tenue por el óvalo superior, la curva inferior y el borde izquierdo, suavizando los contornos en marrón oscuro cálido.',
      tip: '¡Miau, Oli! Te quedó la carita más simpática y juguetona de toda la sección B3.',
      action: 'color'
    }
  ],
  strokes: []
};
