import type { DrawingLesson } from '../../types';

const ROBLOX_FACE_MATERIALS = [
  'Lápiz celeste o HB suave',
  'Lápiz 2B y goma blanca',
  'Microfibra o marcador negro fino',
  'Lápices o marcadores de colores'
];

const SLUG = 'cara-ojos-estrellitas';

/** Lección B3e: Ojos con Estrellitas (promovida desde B3-5 · 30 micro-pasos) */
export const B3E_LESSON: DrawingLesson = {
  id: 'roblox-cara-ojos-estrellitas',
  code: 'B3e',
  levelId: 'nivel-roblox-caras',
  order: 25,
  title: 'Ojos con Estrellitas',
  subtitle: 'Carita frontal súper entusiasta con enormes ojos violeta-rosa, estrellas doradas y risa abierta',
  emoji: '🤩',
  category: 'roblox-caras',
  difficulty: 'Base',
  durationMinutes: 20,
  materials: ROBLOX_FACE_MATERIALS,
  coverImage: `./images/dibujo/roblox/${SLUG}-paso-30.webp`,
  stepImages: Array.from({ length: 30 }, (_, i) => `./images/dibujo/roblox/${SLUG}-paso-${i + 1}.webp`),
  steps: [
    {
      title: 'Cilindro gordito frontal',
      instruction:
        'Con lápiz celeste suave trazá un cilindro Roblox frontal bien anchito y redondeado, tipo malvavisco esponjoso sin borde duro arriba.',
      tip: 'Dejar la coronilla bien redondita le suma un aire súper tierno y caricaturesco.',
      action: 'suave'
    },
    {
      title: 'Cruz central de simetría',
      instruction:
        'Bajá un eje vertical exacto por el medio y cruzalo con una horizontal recta un poquito debajo del centro para apoyar los ojazos.',
      tip: 'Con esta cruz es facilísimo lograr que los dos ojos enormes queden idénticos.',
      action: 'suave'
    },
    {
      title: 'Óvalo del brillo superior',
      instruction:
        'Arriba hacia la izquierda dibujá un óvalo punteado inclinado donde vivirá el brillo blanco principal de la cabeza lisa.',
      tip: 'Esta cabecita no lleva tapa marcada: se ve brillante y suavecita como porcelana.',
      action: 'suave'
    },
    {
      title: 'Dos óvalos enormes para los ojos',
      instruction:
        'Ubicá dos círculos ovalados bien grandes sobre la línea horizontal, casi tocando las mejillas y dejando lugar libre abajo.',
      tip: 'En la emoción de asombro feliz, agrandar los ojos multiplica la energía del gesto.',
      action: 'suave'
    },
    {
      title: 'Cejas altas y estrellas guía',
      instruction:
        'Trazá dos arcos altos y contentos para las cejas y, justo en el medio de cada ojo, dibujá una estrella de cuatro puntas como guía.',
      tip: 'Fijate que las dos estrellas caigan centradas dentro de cada círculo guía.',
      action: 'suave'
    },
    {
      title: 'Boca en D abierta y rubor',
      instruction:
        'Completá el mapa celeste con una gran boca abierta en "D" centrada abajo y dos óvalos punteados anchos para las mejillas.',
      tip: '¡Súper expresiva! Sin naricita la cara queda aún más kawaii y luminosa.',
      action: 'suave'
    },
    {
      title: 'Curva superior de la cabeza',
      instruction:
        'Con lápiz 2B pasá en limpio el arco superior bien ancho y las esquinas altas redondeadas del cilindro.',
      tip: 'Dejá despejada la zona del reflejo arriba a la izquierda.',
      action: 'normal'
    },
    {
      title: 'Costado izquierdo y media barbilla',
      instruction:
        'Bajá el contorno lateral izquierdo y redondeá suavemente la curva del mentón hasta tocar el eje vertical.',
      tip: 'Apoyá el antebrazo para lograr un solo arco limpio.',
      action: 'normal'
    },
    {
      title: 'Costado derecho y cierre inferior',
      instruction:
        'Trazá la pared derecha y completá la curva baja de la barbilla cerrando la silueta gordita del malvavisco.',
      tip: 'Compará ambos lados para que pesen exactamente igual.',
      action: 'normal'
    },
    {
      title: 'Ceja izquierda bien arqueada',
      instruction:
        'Bocetá la ceja izquierda alta y despejada, bien separada del ojo para reflejar pura fascinación.',
      tip: 'Afiná ligeramente ambos extremos para un trazo delicado.',
      action: 'normal'
    },
    {
      title: 'Ceja derecha simétrica',
      instruction:
        'Dibujá la ceja derecha en espejo cuidando que empiece y termine a la misma altura que la izquierda.',
      tip: 'Entrecerrá apenitas los ojos para revisar la simetría.',
      action: 'normal'
    },
    {
      title: 'Parte alta del ojo izquierdo',
      instruction:
        'Trazá el pliegue, la pestaña superior gruesa con su colita hacia arriba y la mitad superior del iris izquierdo con la punta alta de la estrella.',
      tip: 'Abrí bien la curva del párpado para que luzca grande y brillosa.',
      action: 'normal'
    },
    {
      title: 'Estrella y base del ojo izquierdo',
      instruction:
        'Completá el iris izquierdo cerrando toda la estrella gigante de cuatro puntas, la estrellita menor abajo y las pestañitas cortas.',
      tip: 'Curvar hacia adentro los lados de cada estrella le da un aire mágico.',
      action: 'normal'
    },
    {
      title: 'Parte alta del ojo derecho',
      instruction:
        'Repetí en espejo la mitad superior del ojo derecho: pliegue, pestaña alada gruesa y parte alta del iris.',
      tip: 'Revisá que las dos colitas apunten al mismo ángulo alegre.',
      action: 'normal'
    },
    {
      title: 'Estrella y base del ojo derecho',
      instruction:
        'Terminá el ojo derecho dibujando completa la estrella gigante, la chispita de abajo y los brillos ovalados alineados.',
      tip: 'Mantener las puntas finitas hace que los ojos destellen de emoción.',
      action: 'normal'
    },
    {
      title: 'Boca en D abierta, dientes y lengua',
      instruction:
        'Cerrá el boceto a lápiz con la gran sonrisa abierta en "D", la curvita de los dientes arriba y la lengua redonda abajo.',
      tip: 'Redondeá las esquinas de la risa para que se sienta dulce y franca.',
      action: 'normal'
    },
    {
      title: 'Tinta en la curva superior',
      instruction:
        'Con microfibra repasá la parte alta redondeada de la cabeza con un movimiento largo y firme.',
      tip: 'Dejá el trazo limpio y parejo sin repasar dos veces.',
      action: 'firme'
    },
    {
      title: 'Tinta en ambos costados laterales',
      instruction:
        'Entintá ambas paredes verticales y curvas del cilindro con simetría pareja hacia la zona baja de las mejillas.',
      tip: 'Girar la hoja un poquito te ayuda a sostener un buen pulso.',
      action: 'firme'
    },
    {
      title: 'Tinta en la curva del mentón',
      instruction:
        'Cerrá la silueta repasando de lado a lado toda la base redondeada bajo la gran sonrisa.',
      tip: 'Buscá una curva blanda y continua en todo el borde inferior.',
      action: 'firme'
    },
    {
      title: 'Tinta en ambas cejas',
      instruction:
        'Entintá las dos cejas arqueadas bien arriba con puntitas finas y elegantes.',
      tip: 'Aflojá la presión al llegar al final de cada curva.',
      action: 'firme'
    },
    {
      title: 'Tinta firme en el ojo izquierdo',
      instruction:
        'Delineá completo el ojo izquierdo: pestaña superior gruesa, iris grande, estrella central con trazo fino, estrellita menor y pestañas de abajo.',
      tip: 'Usá menos presión en la estrella interna para que el dorado se luzca después.',
      action: 'firme'
    },
    {
      title: 'Tinta firme en el ojo derecho',
      instruction:
        'Repasá completo el ojo derecho en espejo con igual limpieza en la pestaña alada, el contorno del iris y ambas estrellas.',
      tip: 'Chequeá que el blanco alrededor de los iris quede bien parejo.',
      action: 'firme'
    },
    {
      title: 'Tinta en la gran sonrisa abierta',
      instruction:
        'Finalizá el entintado con la boca en "D", la curvita fina de los dientes superiores y el arco suave de la lengua.',
      tip: 'Dejá secar unos segundos la microfibra antes de pasar la goma blanca.',
      action: 'firme'
    },
    {
      title: 'Borrado completo de guías celestes',
      instruction:
        'Pasá la goma blanca suave sobre toda la lámina quitando el óvalo, los ejes y estrellas celestes hasta dejar la tinta impecable.',
      tip: 'Limpiá despacio alrededor de las estrellas internas para cuidar sus puntas.',
      action: 'goma'
    },
    {
      title: 'Iris izquierdo violeta con estrella',
      instruction:
        'Pintá el iris izquierdo en degradé de ciruela violeta arriba hacia rosa orquídea abajo, rellenando las estrellas en amarillo dorado luminoso.',
      tip: 'Pintá desde el centro de la estrella hacia afuera para conservar las puntas brillantes.',
      action: 'color'
    },
    {
      title: 'Iris derecho violeta con estrella',
      instruction:
        'Coloreá el iris derecho con el mismo degradé ciruela a rosa orquídea y hacé resplandecer sus estrellas doradas y brillitos blancos.',
      tip: 'Sumá un dejo melocotón muy suave en la base de cada iris.',
      action: 'color'
    },
    {
      title: 'Rubor rosado en ambas mejillas',
      instruction:
        'Difuminá un rubor rosado tibio con rayitas diagonales bajo los extremos de ambos ojos y agregá dos puntitos blancos de frescura.',
      tip: 'Un rubor amplio multiplica la alegría de la sonrisa abierta.',
      action: 'color'
    },
    {
      title: 'Boca en ciruela y lengua coral',
      instruction:
        'Rellená el fondo de la boca en marrón ciruela, la lengua en coral rosado, dejá blancos los dientes arriba y sumá sombra mínima bajo el labio.',
      tip: 'Respetar la franjita blanca de los dientes ilumina toda la cara al instante.',
      action: 'color'
    },
    {
      title: 'Sombreado gris en pared derecha',
      instruction:
        'Sombreá la pared lateral derecha del cilindro con gris cálido suave cuidando de dejar blanquito el reflejo en la frente izquierda.',
      tip: 'Trabajá en capas livianas para mantener el estilo limpio de lápiz pastel.',
      action: 'color'
    },
    {
      title: 'Bisel, base y acabado luminoso',
      instruction:
        'Terminá con la sombra tenue en la base y el borde izquierdo, suavizando los contornos en marrón oscuro cálido.',
      tip: '¡Espectacular, Oli! Estos ojos con estrellitas irradian pura alegría.',
      action: 'color'
    }
  ],
  strokes: []
};
