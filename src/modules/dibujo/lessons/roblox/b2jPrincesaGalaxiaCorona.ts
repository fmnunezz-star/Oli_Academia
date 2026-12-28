import type { DrawingLesson } from '../../types';

const ROBLOX_AVATAR_MATERIALS = [
  'Lápiz celeste o HB suave',
  'Lápiz 2B y goma blanca',
  'Microfibra o marcador negro fino',
  'Lápices o marcadores de colores'
];

const SLUG = 'princesa-galaxia-corona';

/** Lección B2j: Princesa Galaxia con Corona (promovida desde B2-10 · 30 micro-pasos) */
export const B2J_LESSON: DrawingLesson = {
  id: 'roblox-princesa-galaxia-corona',
  code: 'B2j',
  levelId: 'nivel-roblox-avatares',
  order: 20,
  title: 'Princesa Galaxia con Corona',
  subtitle: 'Avatar real con tiara de estrellas, melena índigo galáctica, capa nocturna, varita dorada y vestido en capas',
  emoji: '👑',
  category: 'roblox-avatares',
  difficulty: 'Avanzado',
  durationMinutes: 28,
  materials: ROBLOX_AVATAR_MATERIALS,
  coverImage: `./images/dibujo/roblox/${SLUG}-paso-30.webp`,
  stepImages: Array.from({ length: 30 }, (_, i) => `./images/dibujo/roblox/${SLUG}-paso-${i + 1}.webp`),
  steps: [
    {
      title: 'Óvalo de la cabeza y eje real',
      instruction:
        'Con lápiz celeste suave trazá el eje vertical centrado y ubicá arriba un óvalo ancho redondeado para la cabeza serena de la princesa galaxia.',
      tip: 'Reservá espacio libre encima de la cabeza para la tiara alta con su estrella central.',
      action: 'suave'
    },
    {
      title: 'Cruz facial, ojos y línea de hombros',
      instruction:
        'Marcá la línea horizontal de los ojos a mitad de la cabeza, dos círculos amplios separados, la guía mínima de la sonrisa y una recta pareja para los hombros.',
      tip: 'Al mantener la cabeza bien derecha, la tiara y el broche del pecho quedan perfectamente alineados.',
      action: 'suave'
    },
    {
      title: 'Capa, vestido acampanado y piso',
      instruction:
        'Armá un arco amplio en los hombros para la capita nocturna, un corset corto, una falda larga en campana y el óvalo horizontal del suelo abajo.',
      tip: 'Fijate que el vuelo de la falda supere el ancho de los hombros para lograr aire de vestido real.',
      action: 'suave'
    },
    {
      title: 'Brazos en diagonal y varita mágica',
      instruction:
        'Sacá ambos brazos en diagonal hacia abajo con sus manos C abiertas y trazá una recta inclinada atravesando la mano izquierda con una estrella arriba para la varita.',
      tip: 'Dejá la punta de la varita bien separada del cabello izquierdo para que su estrella luzca entera.',
      action: 'suave'
    },
    {
      title: 'Piernas Roblox y zapatos reales',
      instruction:
        'Bajá dos prismas sólidos cortos desde la falda y cerralos abajo con dos bloques redondeados para los zapatos bajos tipo guillermina.',
      tip: 'El zapato derecho baja apenas un poco más que el izquierdo acompañando la leve perspectiva.',
      action: 'suave'
    },
    {
      title: 'Melena galáctica y silueta de la corona',
      instruction:
        'Envolvé el cráneo con ondas largas que caen detrás de los brazos y dibujá un arco en punta arriba para planificar el contorno simétrico de la corona.',
      tip: 'Una guía triangular chiquita en la base te asegura que la estrella central quede exactamente en el eje.',
      action: 'suave'
    },
    {
      title: 'Contorno facial y ojos estrellados',
      instruction:
        'Con grafito redondeá las mejillas tiernas y trazá dos ojos grandes con pestañas gruesas arriba, iris redondos y una estrellita de cuatro puntas brillando dentro de cada ojo.',
      tip: 'Sumar un brillito circular chiquito junto a la estrella multiplica el efecto mágico de la mirada.',
      action: 'normal'
    },
    {
      title: 'Cejas finitas, rubor y sonrisa dulce',
      instruction:
        'Agregá cejas suaves arqueadas, rayitas cortas de rubor debajo de cada ojo y una curvita sonriente serena en el centro de la cara.',
      tip: 'Una sonrisa tranquila equilibra la majestuosidad de la corona y la capa estrellada.',
      action: 'normal'
    },
    {
      title: 'Flequillo ladeado y mechones frontales',
      instruction:
        'Dibujá un flequillo largo barrido suavemente hacia un costado sobre la frente y mechones ondulados que caen a ambos lados enmarcando las mejillas.',
      tip: 'Dejá que el barrido del flequillo deje asomar parte de ambas cejas para mantener la expresión abierta.',
      action: 'normal'
    },
    {
      title: 'Melena larga ondulada y trenza lateral',
      instruction:
        'Construí los rizos abundantes que bajan por detrás de la capita hasta el brazo derecho, sumando una trenza chiquita recogida en la sien derecha con dos estrellas decorativas.',
      tip: 'Las dos estrellitas al costado de la cabeza suman un detalle asimétrico encantador.',
      action: 'normal'
    },
    {
      title: 'Tiara dorada con estrella y arabescos',
      instruction:
        'Transformá la guía superior en una tiara delicada con una gran estrella central de cinco puntas, dos estrellas chiquitas a los lados y rulos curvos que la sostienen.',
      tip: 'Armá la base siguiendo la curva redondeada de la cabeza para que parezca apoyada de verdad.',
      action: 'normal'
    },
    {
      title: 'Manos C y varita de estrella dorada',
      instruction:
        'Detallá ambas manos C con su grosor interior, los brazos lisos con sus muñecas rectas y la varita mágica con palo fino y una estrella facetada de cinco puntas en la punta.',
      tip: 'Unir cada punta con una línea recta hacia el centro crea el efecto facetado brillante de la varita.',
      action: 'normal'
    },
    {
      title: 'Capita estrellada y broche central',
      instruction:
        'Definí la capa corta de bordes redondeados sobre los hombros con su ribete inferior fino, fijada justo al centro del pecho con una estrella brillante de cinco puntas.',
      tip: 'Sugerí ya un par de puntitos de luz sobre la capa para distribuir el cielo estrellado.',
      action: 'normal'
    },
    {
      title: 'Vestido real, lazo en la cintura y capas',
      instruction:
        'Bocetá el corset central crema con puntilla vertical, la faja de la cintura, un moño grande con estrella y dos cintas largas a la derecha, y la sobrefalda rizada sobre la falda larga.',
      tip: 'Hacer el borde de la sobrefalda con arcos amplios asimétricos le da movimiento de cuento.',
      action: 'normal'
    },
    {
      title: 'Piernas sólidas y borde de los zapatos',
      instruction:
        'Definí los dos bloques rectos de las piernas bajo el vuelo del vestido y ubicá las tiras curvas sobre el empeine de cada zapato con una estrellita lateral en el derecho.',
      tip: 'Dejá una luz mínima bajo el último volado para que la falda parezca separada de las piernas.',
      action: 'normal'
    },
    {
      title: 'Suelas doradas y elipse del piso',
      instruction:
        'Cerrá abajo con las suelas firmes redondeadas de ambos zapatos reales y trazá el contorno de la sombra ovalada horizontal debajo de los pies.',
      tip: 'Mostrando un poquito la cara lateral del zapato ganás volumen sin romper el estilo Roblox.',
      action: 'normal'
    },
    {
      title: 'Entintado de ojos estrellados y rostro',
      instruction:
        'Con microfibra negra pasá en limpio las pestañas, los iris cuidando de dejar sin tinta las estrellas centrales, las cejas, la sonrisa y la curva de la cara.',
      tip: 'Al no cerrar con negro fuerte las estrellas de los ojos, brillan mucho más con el amarillo final.',
      action: 'firme'
    },
    {
      title: 'Entintado del flequillo y melena ondulada',
      instruction:
        'Repasá en limpio el flequillo ladeado, el mechón trenzado, las estrellas del costado y todas las ondas largas afinando la presión al llegar a cada punta.',
      tip: 'Levantá despacio la punta en cada rizo exterior para lograr curvas fluidas y mágicas.',
      action: 'firme'
    },
    {
      title: 'Entintado de la tiara de estrellas',
      instruction:
        'Entintá la estrella central, los arabescos curvos y las estrellitas laterales de la corona usando la presión más precisa y delicada de la microfibra.',
      tip: 'Trabajá despacio en los rulos chiquitos para que queden despejados y parejos.',
      action: 'firme'
    },
    {
      title: 'Entintado de manos C y varita mágica',
      instruction:
        'Pasá en limpio ambas manos C, los brazos rectos, el palo fino de la varita y las cinco puntas rectas y facetadas de su estrella superior.',
      tip: 'Apoyar la mano firme en el costado te ayuda a trazar bien derecha la varita.',
      action: 'firme'
    },
    {
      title: 'Entintado de capita, broche y corset',
      instruction:
        'Remarcá el borde curvo y el ribete de la capita nocturna, la estrella central del pecho, el escote y las líneas suaves verticales del corset crema.',
      tip: 'Respetá la separación limpia donde el pelo cae sobre el borde superior de la capa.',
      action: 'firme'
    },
    {
      title: 'Entintado del moño, cintas y falda',
      instruction:
        'Entintá el moño de la cintura con sus dos cintas largas estrelladas, los volados asimétricos de la sobrefalda y las ondas suaves del ruedo inferior.',
      tip: 'Trazar los pliegues internos con líneas cortas deja la falda liviana y elegante.',
      action: 'firme'
    },
    {
      title: 'Entintado de piernas y zapatos reales',
      instruction:
        'Cerrá el entintado con las dos piernas rectas y ambos zapatos con sus tiras curvas, la estrellita lateral y las suelas gruesas.',
      tip: 'Verificá que los contornos inferiores de las suelas queden firmes y bien nivelados.',
      action: 'firme'
    },
    {
      title: 'Limpieza final de las guías celestes',
      instruction:
        'Con la goma blanca borrá suavemente todas las líneas guía celestes y el grafito suelto hasta dejar la ilustración impecable y lista para colorear.',
      tip: 'Tené cuidado al borrar sobre la corona y las estrellas de la varita para no arrastrar tinta.',
      action: 'goma'
    },
    {
      title: 'Piel durazno, rubor y ojos galaxia',
      instruction:
        'Pintá la piel clara de cara, brazos y piernas, sumá rubor suave en mejillas y coloreá los iris en violeta profundo dejando doradas y brillantes las estrellitas internas.',
      tip: 'Añadir un arco lavanda clarito abajo del iris enciende toda la mirada de galaxia.',
      action: 'color'
    },
    {
      title: 'Cabello degradé índigo a lavanda',
      instruction:
        'Coloreá la parte alta del cabello en azul índigo cósmico fundiéndolo hacia lavanda pastel en las puntas largas, y reservá puntitos y destellos blancos de estrellas.',
      tip: 'Dejar destellos diminutos de cuatro puntas a lo largo de las ondas crea el efecto nebulosa.',
      action: 'color'
    },
    {
      title: 'Tiara, varita y estrellas doradas',
      instruction:
        'Pintá la corona completa, la estrella de la varita, el broche del pecho y las hebillas laterales en amarillo dorado con suaves sombras ocre para dar brillo metálico.',
      tip: 'Alterná caras claras y tostadas en la estrella facetada de la varita para que parezca de oro real.',
      action: 'color'
    },
    {
      title: 'Capita estrellada y corset crema',
      instruction:
        'Rellená la capa en azul nocturno salpicado de puntitos blancos y estrellas mínimas, rematá su borde en dorado y dejá el corset central en crema nacarado.',
      tip: 'Una sombra sutil bajo el broche de estrella hace que la capa se despegue del pecho.',
      action: 'color'
    },
    {
      title: 'Vestido galaxia, lazo y zapatos lavanda',
      instruction:
        'Fundí azul índigo claro y lavanda en la sobrefalda y el moño de la cintura dejando el centro crema, salpicá polvito estelar y pintá los zapatos en lavanda con suelas doradas.',
      tip: 'Mantener la sobrefalda más oscura que el centro crema realza todas las capas del vestido.',
      action: 'color'
    },
    {
      title: 'Sombra en el piso y destellos finales',
      instruction:
        'Rellená la elipse del suelo con grafito suave debajo de ambos zapatos y agregá algún puntito blanco extra en el cabello, la capa y la falda para cerrar la magia.',
      tip: 'Ese equilibrio entre sombras suaves y destellos dorados corona a la princesa galaxia.',
      action: 'color'
    }
  ],
  strokes: []
};
