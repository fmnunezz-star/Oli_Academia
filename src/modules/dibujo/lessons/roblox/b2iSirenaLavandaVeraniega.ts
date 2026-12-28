import type { DrawingLesson } from '../../types';

const ROBLOX_AVATAR_MATERIALS = [
  'Lápiz celeste o HB suave',
  'Lápiz 2B y goma blanca',
  'Microfibra o marcador negro fino',
  'Lápices o marcadores de colores'
];

const SLUG = 'sirena-lavanda-veraniega';

/** Lección B2i: Sirena Lavanda Veraniega (promovida desde B2-9 · 30 micro-pasos) */
export const B2I_LESSON: DrawingLesson = {
  id: 'roblox-sirena-lavanda-veraniega',
  code: 'B2i',
  levelId: 'nivel-roblox-avatares',
  order: 19,
  title: 'Sirena Lavanda Veraniega',
  subtitle: 'Avatar de playa con melena lavanda y agua, vincha de perlas, estrellas de mar, top con volados y sandalias',
  emoji: '🐚',
  category: 'roblox-avatares',
  difficulty: 'Intermedio',
  durationMinutes: 24,
  materials: ROBLOX_AVATAR_MATERIALS,
  coverImage: `./images/dibujo/roblox/${SLUG}-paso-30.webp`,
  stepImages: Array.from({ length: 30 }, (_, i) => `./images/dibujo/roblox/${SLUG}-paso-${i + 1}.webp`),
  steps: [
    {
      title: 'Óvalo de la cabeza y eje suave',
      instruction:
        'Con lápiz celeste trazá el eje vertical ligeramente inclinado y apoyá arriba un óvalo ancho redondeado para la carita dulce de la sirena de verano.',
      tip: 'Dejá bastante margen a los costados para el pelo ondulado y el brazo derecho levantado saludando.',
      action: 'suave'
    },
    {
      title: 'Cruz facial, ojos y línea de hombros',
      instruction:
        'Marcá la horizontal de los ojos a mitad de la cara, dos círculos amplios y separados, la guía mínima de la sonrisa y una recta pareja para los hombros.',
      tip: 'Mantener la línea de ojos limpia prepara la mirada brillante estilo playa.',
      action: 'suave'
    },
    {
      title: 'Top corto, pollera con vuelo y piso',
      instruction:
        'Planteá debajo un trapecio corto para el top dejando una franja de cintura, una campana doble para la pollera de volados y el óvalo horizontal del suelo abajo.',
      tip: 'Esa franja finita de piel entre el top y la pollera arma enseguida el conjunto veraniego.',
      action: 'suave'
    },
    {
      title: 'Brazo saludando y brazo relajado',
      instruction:
        'Sacá el brazo izquierdo en diagonal hacia abajo con una mano C abierta y levantá el brazo derecho hacia arriba saludando con otra mano C orientada hacia adentro.',
      tip: 'Las manos C clásicas de Roblox combinan super simpático con el movimiento suelto del pelo.',
      action: 'suave'
    },
    {
      title: 'Piernas Roblox y sandalias bajas',
      instruction:
        'Bajá dos prismas sólidos firmes, reservá una rayita en el tobillo derecho para la pulsera de perlas y cerrá abajo con bloques cortos para las sandalias.',
      tip: 'Dejar la sandalia izquierda un poquito más abajo que la derecha aporta dinamismo a la pose.',
      action: 'suave'
    },
    {
      title: 'Melena de sirena y vincha de perlas',
      instruction:
        'Envolvé la cabeza con un gran arco ondulado que cae hasta la cadera, marcá la curva de la vincha sobre la corona y ubicá pequeñas estrellas y caracoles en el cabello.',
      tip: 'Hacé las puntas del pelo bien abiertas y curvas como si flotaran cerca del mar.',
      action: 'suave'
    },
    {
      title: 'Contorno facial y ojos turquesa',
      instruction:
        'Con grafito definí las mejillas suaves y dibujá los dos ojos bien abiertos con pestañas superiores tupidas, iris redondos y doble reflejo circular de luz.',
      tip: 'Reservar dos brillos blancos bien claros les da ese efecto luminoso de agua turquesa.',
      action: 'normal'
    },
    {
      title: 'Cejas suaves, rubor y sonrisa tranquila',
      instruction:
        'Agregá cejas cortas y arqueadas, rayitas chiquitas de rubor bajo las pestañas y una curvita sonriente serena en el centro de la cara.',
      tip: 'Una expresión dulce resalta la paleta pastel lavanda y agua sin competir con los adornos.',
      action: 'normal'
    },
    {
      title: 'Raya al medio y ondas frontales',
      instruction:
        'Trazá el cabello partido al centro con dos ondas mullidas que abren la frente y mechones largos en S rozando ambas mejillas y el hombro.',
      tip: 'Curvá el mechón frontal izquierdo hacia afuera y hacia adentro para crear un vaivén de ola.',
      action: 'normal'
    },
    {
      title: 'Melena larga ondulada tipo olas',
      instruction:
        'Completá el volumen abundante que cae detrás de los hombros y se abre en rizos amplios hasta la altura del codo izquierdo y detrás del brazo levantado.',
      tip: 'Terminá varios mechones con puntas curvas hacia afuera para imitar el movimiento marino.',
      action: 'normal'
    },
    {
      title: 'Vincha de perlas, estrellas y caracoles',
      instruction:
        'Transformá la guía de la corona en una fila de perlitas redondas parejas, y dibujá dos caracoles acanalados, cuatro estrellas de mar de puntas redondeadas y perlitas sueltas.',
      tip: 'Alterná tamaños entre las estrellas grandes de arriba y las chiquitas en las puntas del pelo.',
      action: 'normal'
    },
    {
      title: 'Manos C y brazos lisos',
      instruction:
        'Detallá ambas manos C con el espesor interior curvo, los brazos rectos clásicos y las uniones de muñeca justo debajo de los voladitos.',
      tip: 'Mantener las muñecas rectas respeta la construcción auténtica de los avatares Roblox.',
      action: 'normal'
    },
    {
      title: 'Top veraniego con volados y perlas',
      instruction:
        'Dibujá los dos breteles finos, el collar de perlitas que cruza el pecho sobre los hombros descubiertos y el doble volado ondulado que cae hasta la cintura.',
      tip: 'Asegurate de que las ondas del volado caigan desparejas para dar sensación de tela liviana.',
      action: 'normal'
    },
    {
      title: 'Pollera doble de volados tornasol',
      instruction:
        'Armá la pretina recta en la cintura y trazá dos capas superpuestas de falda acampanada llenas de ondas suaves y pliegues que suben hacia el centro.',
      tip: 'Unir cada onda del borde con una línea suave hacia arriba arma al toque el efecto plisado.',
      action: 'normal'
    },
    {
      title: 'Piernas sólidas y tobillera de perlas',
      instruction:
        'Definí los bloques firmes de ambas piernas con sus biseles internos y trazá la cadena de perlitas redondas abrazando el tobillo derecho.',
      tip: 'Curvá apenas la tobillera hacia abajo para que envuelva el contorno cuadrado de la pierna.',
      action: 'normal'
    },
    {
      title: 'Sandalias plataforma y óvalo de sombra',
      instruction:
        'Cerrá la base con las dos sandalias bajas de tira ancha y suela gruesa dejando los deditos sugeridos en el frente, y trazá la elipse del piso.',
      tip: 'Recordá que la tira frontal acompaña la perspectiva redondeada de cada pie.',
      action: 'normal'
    },
    {
      title: 'Entintado de ojos, sonrisa y rostro',
      instruction:
        'Con microfibra negra pasá en limpio las pestañas gruesas, los iris, las cejas finitas, la sonrisa suave y la curva delicada del mentón.',
      tip: 'Repasá bien limpia la separación entre los brillos y la parte oscura de la pupila.',
      action: 'firme'
    },
    {
      title: 'Entintado del flequillo y melena marina',
      instruction:
        'Repasá en limpio la raya al medio, las ondas frontales y todos los rizos largos afinando la punta de la microfibra al llegar al final de cada curva.',
      tip: 'Cortá el trazo del pelo donde aparezcan las estrellas de mar y caracoles para mantenerlos claros.',
      action: 'firme'
    },
    {
      title: 'Entintado de perlas, estrellas y caracoles',
      instruction:
        'Entintá cada perlita redonda de la vincha, las líneas de abanico de ambos caracoles y las cinco puntas suaves de cada estrella de mar.',
      tip: 'Un trazo bien finísimo en las perlas evita que parezcan bolitas negras pesadas.',
      action: 'firme'
    },
    {
      title: 'Entintado de brazos y manos C',
      instruction:
        'Pasá en limpio los contornos rectos de los brazos, las líneas de las muñecas y las dos manos C cuidando el espesor interior curvo.',
      tip: 'Girá un poco la hoja en la mano levantada para trazar la herradura en un solo movimiento.',
      action: 'firme'
    },
    {
      title: 'Entintado del top y tira de perlas',
      instruction:
        'Remarcá los breteles finos, la fila de perlitas del escote que rodea los hombros y las dos capas onduladas del top con volados.',
      tip: 'Donde las ondas se cierran, agregá curvita corta hacia adentro para dar sensación de volumen.',
      action: 'firme'
    },
    {
      title: 'Entintado de la pollera doble',
      instruction:
        'Entintá la pretina, el borde festoneado de las dos capas de volados y las líneas suaves que marcan los pliegues principales de la tela.',
      tip: 'Dejá algunas rayitas de los pliegues más cortas y livianas para que la pollera se vea vaporosa.',
      action: 'firme'
    },
    {
      title: 'Entintado de piernas, tobillera y sandalias',
      instruction:
        'Cerrá el entintado con las piernas rectas, las perlitas de la tobillera derecha y las dos sandalias plataforma con sus tiras y suelas firmes.',
      tip: 'Dejá secar la tinta de la tobillera antes de acercar la mano para borrar.',
      action: 'firme'
    },
    {
      title: 'Borrado total de las guías celestes',
      instruction:
        'Con la goma blanca limpiá todas las guías celestes y restos de lápiz hasta dejar el papel luminoso y listo para el color degradé.',
      tip: 'Pasá la goma suavemente sobre las perlas chiquitas para no deformar sus contornos.',
      action: 'goma'
    },
    {
      title: 'Piel durazno, rubor y ojos turquesa',
      instruction:
        'Pintá la piel clara de cara, hombros, panza, brazos y piernas, sumá rubor rosado en mejillas y coloreá los iris en verde agua y turquesa con brillos blancos.',
      tip: 'Dejar la parte baja del iris en celeste menta bien clarito hace que los ojos parezcan de mar.',
      action: 'color'
    },
    {
      title: 'Melena ombré lavanda y aguamarina',
      instruction:
        'Coloreá la parte alta del cabello en lavanda pastel y fundilo suavemente hacia turquesa menta luminoso en las puntas onduladas de abajo.',
      tip: 'Mezclá los dos tonos en suaves pasadas verticales para lograr un degradé sin cortes duros.',
      action: 'color'
    },
    {
      title: 'Perlas crema, estrellas coral y caracoles',
      instruction:
        'Pintá las estrellas de mar en coral durazno suave con puntitos chiquitos, los caracoles en menta y lila, y sombreá cada perla con gris azulado mínimo.',
      tip: 'Dejar un brillito blanco en cada perla les da al instante aspecto nacarado real.',
      action: 'color'
    },
    {
      title: 'Top aguamarina y collar de perlas',
      instruction:
        'Rellená el top de volados en aguamarina pastel con sombras suaves bajo cada capa y repetí el toque nacarado en la fila de perlitas del escote.',
      tip: 'Reforzar la sombra justo debajo del borde superior resalta el doble volado.',
      action: 'color'
    },
    {
      title: 'Pollera tornasol, tobillera y sandalias',
      instruction:
        'Combiná franjas suaves de lavanda, celeste y menta en los pliegues de la pollera, sombreá la tobillera perlada y pintá las sandalias en aguamarina pastel.',
      tip: 'Alternar los tonos entre cada pliegue imita el reflejo tornasolado de las conchas de mar.',
      action: 'color'
    },
    {
      title: 'Sombra en el piso y brillos finales',
      instruction:
        'Rellená el óvalo del suelo con grafito suave debajo de ambas sandalias y revisá que las perlas, estrellas y ojos turquesa brillen limpios.',
      tip: 'La sombra sutil completa el aire fresco y liviano de toda la ilustración veraniega.',
      action: 'color'
    }
  ],
  strokes: []
};
