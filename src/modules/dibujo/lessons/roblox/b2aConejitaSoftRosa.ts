import type { DrawingLesson } from '../../types';

const ROBLOX_AVATAR_MATERIALS = [
  'Lápiz celeste o HB suave',
  'Lápiz 2B y goma blanca',
  'Microfibra o marcador negro fino',
  'Lápices o marcadores de colores'
];

const SLUG = 'conejita-soft-rosa';

/** Lección B2a: Conejita Soft Rosa (promovida desde B2-1 · 30 micro-pasos) */
export const B2A_LESSON: DrawingLesson = {
  id: 'roblox-conejita-soft-rosa',
  code: 'B2a',
  levelId: 'nivel-roblox-avatares',
  order: 11,
  title: 'Conejita Soft Rosa',
  subtitle: 'Avatar Roblox pastel con orejas de conejo, dije de zanahoria, melena blanca y pollera con volados',
  emoji: '🐰',
  category: 'roblox-avatares',
  difficulty: 'Intermedio',
  durationMinutes: 24,
  materials: ROBLOX_AVATAR_MATERIALS,
  coverImage: `./images/dibujo/roblox/${SLUG}-paso-30.webp`,
  stepImages: Array.from({ length: 30 }, (_, i) => `./images/dibujo/roblox/${SLUG}-paso-${i + 1}.webp`),
  steps: [
    {
      title: 'Óvalo de la cabeza y eje central',
      instruction:
        'Con lápiz celeste bien suave trazá una línea vertical de eje en el centro de la hoja y apoyá arriba un óvalo ancho redondeado para la cabeza de la conejita.',
      tip: 'Dejá bastante margen arriba para las dos orejas largas de conejo y el mechón rebelde de la corona.',
      action: 'suave'
    },
    {
      title: 'Cruz facial, ojos y línea de hombros',
      instruction:
        'Marcá la horizontal de los ojos a la mitad del óvalo, situá dos guías cortas para el ojo abierto y el guiño, un puntito para la boca y una recta breve para los hombros.',
      tip: 'Dejar la línea de ojos bien horizontal evita que la carita se vea torcida cuando después sumes el flequillo.',
      action: 'suave'
    },
    {
      title: 'Bloque del torso, pollera y base del piso',
      instruction:
        'Debajo de los hombros armá un trapecio angosto para la remera rosa, una caja acampanada más ancha para la pollera de volados y un óvalo horizontal amplio para la sombra del suelo.',
      tip: 'El contraste entre el torso angosto y la pollera abierta ya define al toque la silueta soft del avatar.',
      action: 'suave'
    },
    {
      title: 'Brazos extendidos hacia los costados',
      instruction:
        'Desde ambos hombros sacá dos líneas casi horizontales hacia afuera con cajas chiquitas dobladas hacia abajo en las puntas para plantear la pose simpática con manos extendidas.',
      tip: 'El brazo derecho de la hoja queda un poquitito más caído que el izquierdo para darle vida al gesto.',
      action: 'suave'
    },
    {
      title: 'Piernas cuadradas Roblox y calzado',
      instruction:
        'Bajá dos prismas gruesos clásicos de Roblox: la pierna izquierda apenas inclinada hacia afuera en la cadera y la derecha más recta, sumando marcas para las rodillas y los zapatos bajos.',
      tip: 'Recordá que en Roblox las piernas son bloques sólidos con caras frontales y laterales bien marcadas.',
      action: 'suave'
    },
    {
      title: 'Volumen de la melena y orejas de conejo',
      instruction:
        'Envolvé la cabeza con el arco esponjoso del pelo largo que cae hasta la pollera y ubicá dos óvalos altos arriba para las orejas, con una gotita colgando de la punta izquierda.',
      tip: 'Anotar esa gotita ahora te guarda el lugar justo para el dije de zanahoria sin que se encime con el pelo.',
      action: 'suave'
    },
    {
      title: 'Contorno de mejillas y ojo abierto',
      instruction:
        'Con lápiz de grafito suavizá la parte baja del rostro redondeando las mejillas y dibujá el ojo izquierdo abierto de forma almendrada con párpado grueso y pupila oscura.',
      tip: 'El párpado apenas entrecerrado en el ojo abierto le da un aire tranquilo y tierno muy característico.',
      action: 'normal'
    },
    {
      title: 'Guiño derecho, rubor y boquita mínima',
      instruction:
        'Trazá el ojo derecho cerrado en un arco curvo sonriente con pestañita hacia afuera, insinuá el rubor suave bajo ambos ojos y dibujá una curvita diminuta para la sonrisa.',
      tip: 'Este diseño no lleva nariz marcada: mantener solo ojos, rubor y boquita deja la cara super dulce.',
      action: 'normal'
    },
    {
      title: 'Flequillo en capas y mechas laterales',
      instruction:
        'Bajá mechones finos partidos al medio sobre la frente, dejando asomar ambos ojos, y abrí puntitas afiladas hacia los costados a la altura de las mejillas.',
      tip: 'Curvar los mechones laterales en forma de ala hace que la melena blanca se sienta liviana y esponjosa.',
      action: 'normal'
    },
    {
      title: 'Melena larga ondulada y mechón superior',
      instruction:
        'Construí los rizos largos en forma de S que bajan por delante del torso hasta la pollera, completá el volumen trasero detrás de los brazos y coroná con el rulito central.',
      tip: 'Alterná ondas anchas y mechas sueltas que terminen en puntas distintas para lograr movimiento natural.',
      action: 'normal'
    },
    {
      title: 'Orejas de conejo y dije de zanahoria',
      instruction:
        'Definí el borde peludito y el interior alargado de las dos orejas erguidas, y colgá de la oreja izquierda un aro fino con la zanahoria chiquita y sus hojitas arriba.',
      tip: 'Incliná la oreja izquierda apenas hacia adentro y la derecha hacia afuera para romper la rigidez.',
      action: 'normal'
    },
    {
      title: 'Mangas cortas y manitos bloqueadas',
      instruction:
        'Bocetá las mangas cortitas que asoman entre el cabello y redondeá las manos cuadradas dobladas hacia adelante con tres marquitas suaves de dedos al frente.',
      tip: 'Las manos mantienen el frente recto y la palma plana hacia abajo, siguiendo la estética tierna del dibujo.',
      action: 'normal'
    },
    {
      title: 'Remera rosa y collar con dije',
      instruction:
        'Marcá el escote curvo y el cuerpo ajustado de la remera entre los mechones frontales, y sumá la cadenita fina que cae sobre el pecho con un dije curvo chiquito.',
      tip: 'Dejá que el cabello tape apenas los costados del torso para integrar el pelo con la ropa.',
      action: 'normal'
    },
    {
      title: 'Pollera de volados y dos moñitos',
      instruction:
        'Trazá la pretina firme en la cintura, apoyá dos moñitos pequeños de cinta en las esquinas del frente y dibujá los pliegues ondulados de la pollera acampanada.',
      tip: 'Empezá cada volado desde el borde de arriba para que los pliegues se abran parejos hacia abajo.',
      action: 'normal'
    },
    {
      title: 'Bloques de las piernas y líneas de rodilla',
      instruction:
        'Definí las aristas frontales y las caras interiores en perspectiva de las dos piernas Roblox, trazando el corte horizontal sutil de cada rodilla a la altura correcta.',
      tip: 'Mostrando un poquito la cara interna del bloque izquierdo y la cara lateral del derecho ganás volumen 3D.',
      action: 'normal'
    },
    {
      title: 'Zapatos planos y óvalo de sombra',
      instruction:
        'Cerrá la base de ambas piernas con los zapatos cuadrados tipo bloque de suela chata y borde bajo, y envolvé el apoyo con la silueta suave de la sombra en el suelo.',
      tip: 'Asegurate de que el zapato izquierdo avance apenas hacia adelante y los dos apoyen dentro de la misma elipse.',
      action: 'normal'
    },
    {
      title: 'Entintado del rostro y la expresión',
      instruction:
        'Con microfibra negra pasá en limpio el contorno suave de la cara, el ojo abierto, el guiño derecho con su pestaña y la boquita chiquita cuidando el grosor parejo.',
      tip: 'Rellená con tinta firme la pestaña superior de ambos ojos para que la mirada resalte enseguida.',
      action: 'firme'
    },
    {
      title: 'Entintado de flequillo y melena larga',
      instruction:
        'Repasá en limpio el flequillo, las puntas abiertas a los costados, el mechón superior y todas las ondas largas de la melena levantando el trazo al llegar a cada punta.',
      tip: 'Evitá apretar fuerte en las divisiones internas del pelo: así la silueta principal manda con claridad.',
      action: 'firme'
    },
    {
      title: 'Entintado de orejas y zanahoria',
      instruction:
        'Entintá el contorno mullido de las dos orejas de conejo, la línea suave del interior y el arito con la zanahoria colgante y sus hojitas dentadas.',
      tip: 'Trabajá despacio en el dije chiquito para que las hojas y la punta de la zanahoria queden bien nítidas.',
      action: 'firme'
    },
    {
      title: 'Entintado de brazos, mangas y manos',
      instruction:
        'Definí con pulso seguro los bordes de las mangas cortas y ambas manos cuadradas con sus tres separaciones suaves al frente.',
      tip: 'Donde un mechón pase por delante de la manga, frená la tinta justo en el borde para respetar la superposición.',
      action: 'firme'
    },
    {
      title: 'Entintado del torso y collar delicado',
      instruction:
        'Pasá en limpio el escote, los lados de la remera y la cadenita con el dije central usando la presión más finita posible de la microfibra.',
      tip: 'Un trazo apenas rozando el papel en la cadenita evita que parezca demasiado gruesa frente al rostro.',
      action: 'firme'
    },
    {
      title: 'Entintado de pollera, volados y moños',
      instruction:
        'Remarcá la pretina, los dos moñitos frontales con sus lazos caídos y las ondas continuas de los volados inferiores marcando cada doblez hacia arriba.',
      tip: 'Conectá los pliegues internos con líneas cortas y fluidas sin cruzarlas de lado a lado.',
      action: 'firme'
    },
    {
      title: 'Entintado de piernas y zapatos bloque',
      instruction:
        'Entintá las aristas exteriores e interiores de las dos piernas Roblox, los pliegues de las rodillas y la base chata de los dos zapatos cuadrados.',
      tip: 'Podés ayudarte deslizando el dedo a lo largo del borde de la hoja si querés lograr aristas bien derechas.',
      action: 'firme'
    },
    {
      title: 'Limpieza de todas las líneas guía',
      instruction:
        'Con la goma blanca borrá con cuidado todas las guías celestes y los restos de grafito hasta que el dibujo quede impecable en tinta limpia sobre el papel.',
      tip: 'Esperá unos segundos antes de borrar para asegurarte de que la microfibra esté seca del todo.',
      action: 'goma'
    },
    {
      title: 'Piel suave, rubor y ojo espresso',
      instruction:
        'Pintá la piel clarita del rostro, cuello y manos, sumá el rubor rosa pastel bajo el ojo abierto y el guiño, y oscurecé el iris del ojo izquierdo en tono espresso suave.',
      tip: 'Dejá un brillo mínimo en el centro oscuro del ojo abierto y difuminá el rubor hacia las mejillas.',
      action: 'color'
    },
    {
      title: 'Sombra fría en la melena blanca',
      instruction:
        'Conservá el blanco crema del papel para la mayor parte del cabello y sombreá con gris frío suave el interior de los mechones, detrás del cuello y bajo la nuca.',
      tip: 'En el pelo blanco menos es más: solo sombreá los huecos y las curvas para que brille con luz natural.',
      action: 'color'
    },
    {
      title: 'Orejas rosas y zanahoria naranja',
      instruction:
        'Coloreá el interior peludo de ambas orejas en rosa bebé pastel, pintá el cuerpo de la zanahoria en naranja cálido con una sombra chiquita y sus hojitas en verde suave.',
      tip: 'Esa manchita naranja chiquita resalta un montón frente a toda la paleta pastel blanca y rosa.',
      action: 'color'
    },
    {
      title: 'Remera rosa bebé y mangas',
      instruction:
        'Rellená la remera y las mangas cortas con rosa pastel parejo, reforzando apenas la sombra bajo el mentón, el cuello y a los costados tapados por el pelo.',
      tip: 'Mantené el centro del torso más clarito para dar sensación de volumen redondeado.',
      action: 'color'
    },
    {
      title: 'Pollera blanca, piernas y suelas rosas',
      instruction:
        'Pintá los zapatos planos en rosa bebé suave, y dale volumen a los volados de la pollera, los moños y los lados internos de las piernas blancas con gris lápiz delicado.',
      tip: 'Oscurecé apenas la cara interior de la pierna izquierda y el bisel lateral de la derecha para destacar el bloque 3D.',
      action: 'color'
    },
    {
      title: 'Sombra del piso y toque final',
      instruction:
        'Rellená el óvalo del suelo bajo los zapatos con grafito suave en trazos horizontales y revisá que los brillos del pelo blanco, el rubor y la zanahoria queden prolijos.',
      tip: 'La sombra bien centrada y difuminada termina de apoyar a la conejita sobre la hoja.',
      action: 'color'
    }
  ],
  strokes: []
};
