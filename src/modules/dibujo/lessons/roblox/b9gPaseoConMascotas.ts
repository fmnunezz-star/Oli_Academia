import type { DrawingLesson } from '../../types';

const ROBLOX_DUO_MATERIALS = [
  'Lápiz celeste o HB suave',
  'Lápiz 2B y goma blanca',
  'Microfibra o marcador negro fino',
  'Lápices o marcadores de colores'
];

const SLUG = 'duo-paseo-con-mascotas';

/** Lección B9g: Paseo con sus Mascotas (30 micro-pasos) */
export const B9G_LESSON: DrawingLesson = {
  id: `roblox-${SLUG}`,
  code: 'B9g',
  levelId: 'nivel-roblox-duos',
  order: 86,
  title: 'Paseo con sus Mascotas',
  subtitle: 'Dos amigas Roblox paseando juntas a un perrito crema y a un gatito durazno con correas pastel',
  emoji: '🐾',
  category: 'roblox-duos',
  difficulty: 'Intermedio',
  durationMinutes: 28,
  materials: ROBLOX_DUO_MATERIALS,
  coverImage: `./images/dibujo/roblox/${SLUG}-paso-30.webp`,
  stepImages: Array.from({ length: 30 }, (_, i) => `./images/dibujo/roblox/${SLUG}-paso-${i + 1}.webp`),
  steps: [
    {
      title: 'Dos cabezas centrales y ejes de paseo',
      instruction:
        'Con lápiz celeste suave trazá las dos cabezas redondeadas juntas en la mitad superior del papel dejando buen espacio a los costados para las mascotas.',
      tip: 'Ubicar a las amigas en el centro te deja lugar cómodo para el perrito y el gatito abajo.',
      action: 'suave'
    },
    {
      title: 'Líneas de mirada y boina inclinada',
      instruction:
        'Marcá la curva media de los ojos en cada rostro y sumá una elipse inclinada arriba de la cabeza derecha para plantear la boina menta.',
      tip: 'Inclinar apenas la boina hacia un lado aporta mucho encanto al peinado bob.',
      action: 'suave'
    },
    {
      title: 'Jardinera izquierda y suéter con pollera',
      instruction:
        'Armá el bloque rectangular de la jardinera y el cárdigan a la izquierda, y el suéter amplio con pollera acampanada a la derecha.',
      tip: 'Equilibrar dos siluetas parecidas ayuda a destacar las mascotas a los costados.',
      action: 'suave'
    },
    {
      title: 'Brazos exteriores y curvas de las correas',
      instruction:
        'Bajá ambos brazos exteriores sosteniendo dos curvas suaves en forma de lazo para marcar el recorrido de la correa celeste y la correa rosa.',
      tip: 'Dibujar el lazo antes de la mascota te asegura que ambas correas conecten justo al collar.',
      action: 'suave'
    },
    {
      title: 'Piernas Roblox en caminata',
      instruction:
        'Planteá los dos pares de piernas anchas con un paso suave hacia adelante, cerrando la base con botitas crema a la izquierda y mocasines a la derecha.',
      tip: 'Un paso corto y relajado transmite la calma del paseo compartido.',
      action: 'suave'
    },
    {
      title: 'Círculos del perrito, gatito y suelo',
      instruction:
        'Ubicá un círculo y óvalo a la izquierda para el cachorrito crema, otro par a la derecha para el gatito y la elipse horizontal larga de apoyo común.',
      tip: 'Mantené a ambas mascotas a la altura de las rodillas para conservar una escala súper tierna.',
      action: 'suave'
    },
    {
      title: 'Carita tierna de la chica de trenzas',
      instruction:
        'Con lápiz de grafito definí las mejillas, los ojos grandes castaños con brillo, rubor rosado y una sonrisa suave mirando al frente.',
      tip: 'Dejar la línea de la boca chiquita refuerza el aire tranquilo de la caminata.',
      action: 'normal'
    },
    {
      title: 'Carita alegre de la amiga con boina',
      instruction:
        'Dibujá en la chica derecha los ojos abiertos brillantes, cejas relajadas y una boquita sonriente abierta acompañando el gesto amable.',
      tip: 'Alternar sonrisa cerrada y abierta suma variedad natural entre las dos amigas.',
      action: 'normal'
    },
    {
      title: 'Trenzas rubias con moños rosas',
      instruction:
        'Bocetá el flequillo suave, dos trenzas gruesas cayendo sobre los hombros y cuatro moñitos rosas pequeños: dos arriba y dos atando las puntas.',
      tip: 'Apoyá las trenzas por delante del cárdigan para crear capas claras de profundidad.',
      action: 'normal'
    },
    {
      title: 'Boina verde menta y bob castaño',
      instruction:
        'Trazá la boina redonda con su rabito arriba, el flequillo despeinado sobre las cejas y las puntas curvas hacia adentro del corte bob derecho.',
      tip: 'Curvá el borde inferior de la boina para que abrace de verdad el contorno de la frente.',
      action: 'normal'
    },
    {
      title: 'Cárdigan rosa, jardinera y correa celeste',
      instruction:
        'Definí el punto acanalado y botones del cárdigan abierto, el peto de jean con bolsillo y el short, cerrando la mano en C que sostiene la correa celeste.',
      tip: 'Sumá los dos dobleces cortos cerca de la manga para dar suavidad a la lana.',
      action: 'normal'
    },
    {
      title: 'Suéter menta, pollera y correa rosa',
      instruction:
        'Armá el cuello acanalado, el tejido amplio del suéter, los pliegues de la pollera crema y la manito derecha agarrando el lazo rosa.',
      tip: 'Respetá una ligera curva suelta en ambas correas para que no se vean tensas.',
      action: 'normal'
    },
    {
      title: 'Botitas crema y piernas izquierdas',
      instruction:
        'Pasá en grafito las piernas sólidas de la chica izquierda, sus medias blancas y los botines crema con cordones y suela rosa.',
      tip: 'Incliná la puntera de la bota exterior hacia la izquierda acompañando la marcha.',
      action: 'normal'
    },
    {
      title: 'Mocasines marrones y piernas derechas',
      instruction:
        'Completá las piernas derechas, las medias acanaladas y los zapatos bajos estilo mocasín con hebilla sobre el empeine.',
      tip: 'Fijate que ambas suelas apoyen parejo sobre la misma línea del suelo.',
      action: 'normal'
    },
    {
      title: 'Cachorrito crema con collar celeste',
      instruction:
        'Bocetá las orejas caídas peluditas, la nariz redonda, la lengüita feliz, la cola levantada y las cuatro patitas en caminata junto al collar azul.',
      tip: 'Usá trazos cortos redondeados en la cabeza y el pecho para sugerir pelaje esponjoso.',
      action: 'normal'
    },
    {
      title: 'Gatito durazno con moño rosa',
      instruction:
        'Dibujá las orejas puntiagudas triangulares, la carita sonriente con ojos oscuros, el moñito rosa en el cuello, las rayas suaves y las cuatro patas trotando.',
      tip: 'Conectá la correa rosa justo detrás del nudo del collar para cerrar la historia.',
      action: 'normal'
    },
    {
      title: 'Entintado de los dos rostros',
      instruction:
        'Con microfibra negra repasá ambos mentones, ojos brillantes, pestañas definidas y las sonrisas cuidando que los brillos queden despejados.',
      tip: 'Dejá una línea muy fina en los bordes inferiores de los ojos para mantener dulzura.',
      action: 'firme'
    },
    {
      title: 'Entintado de trenzas, moños y boina',
      instruction:
        'Entintá el flequillo y las dos trenzas con sus cuatro moñitos a la izquierda, más la boina menta y el bob castaño a la derecha.',
      tip: 'Hacé más suaves las cruces internas de las trenzas que la silueta exterior.',
      action: 'firme'
    },
    {
      title: 'Entintado de cárdigan, jardinera y correa',
      instruction:
        'Pasá en limpio el cárdigan rosa, los tiradores y bolsillos del jean, la mano en C izquierda y la curva limpia de la correa celeste.',
      tip: 'Trazá la correa en un solo movimiento continuo para evitar quiebres.',
      action: 'firme'
    },
    {
      title: 'Entintado de suéter, pollera y correa rosa',
      instruction:
        'Repasá el suéter menta, las tablas de la pollera crema, la mano derecha y la correa rosa que baja hasta el gatito.',
      tip: 'Frená las tablas justo bajo el borde inferior del suéter.',
      action: 'firme'
    },
    {
      title: 'Entintado de piernas, botines y mocasines',
      instruction:
        'Entintá las cuatro piernas Roblox, las medias blancas, los botines con cordones y los mocasines redondeados con sus suelas.',
      tip: 'Cuidá los biseles laterales internos para que mantengan look cúbico limpio.',
      action: 'firme'
    },
    {
      title: 'Entintado del perrito crema',
      instruction:
        'Definí el contorno peludito del cachorro, las orejas caídas, los ojos redondos, el collar celeste y sus cuatro patitas en movimiento.',
      tip: 'Interrumpí levemente las rayas en el lomo para sugerir suavidad de pelo.',
      action: 'firme'
    },
    {
      title: 'Entintado del gatito con moño',
      instruction:
        'Cerrá con tinta las orejitas del gatito, su nariz chiquita, el moño rosa del collar, la colita curvada arriba y sus cuatro patitas blancas.',
      tip: 'Dejá secar las cuatro figuras un momento antes de pasar la goma.',
      action: 'firme'
    },
    {
      title: 'Limpieza de guías celestes',
      instruction:
        'Con la goma blanca borrá con cuidado todas las líneas guía celestes y restos de lápiz hasta dejar el paseo completo limpio sobre el papel crema.',
      tip: 'Sostené el borde alrededor de las correas finitas para no arrugar el papel.',
      action: 'goma'
    },
    {
      title: 'Piel clara, rubor y miradas',
      instruction:
        'Pintá la piel suave de ambos rostros, cuellos, manos y piernas, sumá rubor pastel y oscurecé los iris en tonos café tibios.',
      tip: 'Un toque rosado leve dentro de la boquita abierta resalta la sonrisa derecha.',
      action: 'color'
    },
    {
      title: 'Trenzas rubias, moños y boina menta',
      instruction:
        'Coloreá las trenzas en rubio miel con moñitos rosa bebé, el bob derecho en castaño cálido y la boina inclinada en verde menta suave.',
      tip: 'Marcá luces en arco arriba de ambas cabezas para realzar la textura del pelo.',
      action: 'color'
    },
    {
      title: 'Cárdigan rosa y jardinera celeste',
      instruction:
        'Pintá el cárdigan izquierdo en rosa pastel con sombras en los pliegues, la jardinera en denim celeste y la correa en azul cielo.',
      tip: 'Dejá la remera blanca interior iluminada para despegar el bolsillo del peto.',
      action: 'color'
    },
    {
      title: 'Suéter menta, pollera y correa rosa',
      instruction:
        'Rellená el suéter derecho en menta pastel, la pollera en crema tibio con gris suave dentro de cada tabla y pintá la segunda correa en rosa pastel.',
      tip: 'Combinar los colores de las correas con los abrigos arma una paleta súper armoniosa.',
      action: 'color'
    },
    {
      title: 'Botines, mocasines y biseles 3D',
      instruction:
        'Coloreá los botines crema con suelas rosas, los mocasines en marrón tostado cálido y reforzá apenas los laterales de las piernas con tono durazno.',
      tip: 'Un sombreado firme bajo las medias separa los bloques del resto de la pierna.',
      action: 'color'
    },
    {
      title: 'Perrito, gatito y sombra del paseo',
      instruction:
        'Terminá con el perrito en crema y collar azul, el gatito en durazno atigrado con moño rosa y las sombras horizontales suaves debajo de cada personaje.',
      tip: 'Las sombras chiquitas bajo las patas terminan de unir a las cuatro figuras en la calle.',
      action: 'color'
    }
  ],
  strokes: []
};
