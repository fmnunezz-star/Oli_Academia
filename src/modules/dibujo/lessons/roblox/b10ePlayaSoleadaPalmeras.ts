import type { DrawingLesson } from '../../types';

const ROBLOX_SCENE_MATERIALS = [
  'Lápiz celeste o HB suave',
  'Lápiz 2B y goma blanca',
  'Microfibra o marcador negro fino',
  'Lápices o marcadores de colores'
];

const SLUG = 'escena-playa-soleada-palmeras';

/** Lección B10e: Playa Soleada con Palmeras (30 micro-pasos) */
export const B10E_LESSON: DrawingLesson = {
  id: 'roblox-escena-playa-soleada-palmeras',
  code: 'B10e',
  levelId: 'nivel-roblox-escenas',
  order: 94,
  title: 'Playa Soleada con Palmeras',
  subtitle: 'Isla flotante de arena dorada con corte de agua turquesa, dos palmeras, sombrilla y castillo de arena',
  emoji: '🏖️',
  category: 'roblox-escenas',
  difficulty: 'Intermedio',
  durationMinutes: 26,
  materials: ROBLOX_SCENE_MATERIALS,
  coverImage: `./images/dibujo/roblox/${SLUG}-paso-30.webp`,
  stepImages: Array.from({ length: 30 }, (_, i) => `./images/dibujo/roblox/${SLUG}-paso-${i + 1}.webp`),
  steps: [
    {
      title: 'Cubo isométrico de la isla de arena',
      instruction:
        'Con lápiz celeste suave dibujá el rombo superior de la playa y bajá las tres verticales largas que muestran el corte grueso de arena, tierra y piedra.',
      tip: 'Este diorama es más profundo en la base para lucir bien el bloque de agua transparente.',
      action: 'suave'
    },
    {
      title: 'Orilla curva y bloque de agua',
      instruction:
        'Trazá una diagonal suave a través del frente derecho para separar la arena del mar y bajá las verticales que marcan la espesura celeste del agua.',
      tip: 'Hacé el frente del agua ligeramente más bajo que la arena para dar la idea de ola poco profunda.',
      action: 'suave'
    },
    {
      title: 'Curva de troncos y copas de palmeras',
      instruction:
        'Desde los dos costados traseros sacá dos arcos graciosos hacia arriba para los troncos y coroná cada uno con un óvalo amplio para sus hojas.',
      tip: 'Si inclinás levemente las palmeras hacia lados distintos la playa se ve súper viva.',
      action: 'suave'
    },
    {
      title: 'Sombrilla y castillo de arena',
      instruction:
        'En el centro marcá un óvalo abovedado con su palo inclinado para la sombrilla y al lado un bloquecito rectangular con mástil para el castillo de arena.',
      tip: 'Ubicá la sombrilla más baja que las palmeras para escalonar las alturas con armonía.',
      action: 'suave'
    },
    {
      title: 'Toalla, estrella de mar y pelota',
      instruction:
        'Acostá un paralelogramo paralelo al borde de la arena para la toalla, un círculo pequeño para la estrella de mar y otro círculo a la derecha para la pelota.',
      tip: 'Alinear la toalla con la perspectiva de la orilla hace que repose plana sobre el suelo.',
      action: 'suave'
    },
    {
      title: 'Avatar de verano junto a la orilla',
      instruction:
        'Cerca de la espuma dibujá la cabeza redondita con ala de sombrero y el cuerpo compacto del personaje Roblox parado mirando al mar.',
      tip: 'Usá proporciones bien chiquitas frente al castillo y a la pelota para mantener la magia de maqueta.',
      action: 'suave'
    },
    {
      title: 'Palmera izquierda con cocos y hojas',
      instruction:
        'Con grafito dividí el tronco en anillos curvos, sumá tres cocos chiquitos debajo de la copa y sacá hojas largas arqueadas terminadas en punta.',
      tip: 'Abrí pequeños recortes triangulares en el borde de cada hoja para darle textura de palmera.',
      action: 'normal'
    },
    {
      title: 'Palmera derecha equilibrando la isla',
      instruction:
        'Armá la segunda palmera con sus segmentos de corteza, tres cocos redondeados y hojas que se abren en abanico cuidando no tapar el castillo.',
      tip: 'Variá la dirección y caída de las hojas respecto de la izquierda para que se sientan naturales.',
      action: 'normal'
    },
    {
      title: 'Sombrilla de playa rayada',
      instruction:
        'Definí el casquete redondeado dividido en gajos curvos alternados, el botoncito de arriba y el palo inclinado clavado firmemente en la arena.',
      tip: 'Hacé las puntas de la tela apenas festoneadas para acompañar la brisa marina.',
      action: 'normal'
    },
    {
      title: 'Castillo de arena con torres y banderín',
      instruction:
        'Bocetá las tres torrecitas almenadas, el arco diminuto de la entrada, las ventanitas y una banderita triangular flameando arriba.',
      tip: 'La bandera orientada hacia la derecha coincide con el movimiento de las olas.',
      action: 'normal'
    },
    {
      title: 'Toalla con flecos, caracoles y pelota',
      instruction:
        'Dibujá los dibujos geométricos suaves y flequitos de la toalla, la estrella de cinco puntas, dos caracoles estriados y los gajos curvos de la pelota playera.',
      tip: 'Dejá espacios vacíos de arena entre los objetos para que la playa respire.',
      action: 'normal'
    },
    {
      title: 'Avatar Roblox con sombrerito de paja',
      instruction:
        'Completá el sombrero de ala, la carita sonriente, la remera de rayas claras, el short y las piernas bloque del personaje cerca del agua.',
      tip: 'Un trazo suave en los brazos abiertos le da un aire re relajado de vacaciones.',
      action: 'normal'
    },
    {
      title: 'Ondas y granitos en la arena',
      instruction:
        'Agregá dunas leves alrededor del tronco de las palmeras, pequeños puntitos de arena y un par de piedritas claras para enriquecer la superficie.',
      tip: 'No recargues de puntos la zona de la toalla y el castillo para que se lean impecables.',
      action: 'normal'
    },
    {
      title: 'Olas de espuma y corte transparente del mar',
      instruction:
        'Trazá las crestas onduladas de espuma llegando a la orilla y dentro del corte lateral dibujá la profundidad del agua dejando ver las piedras sumergidas.',
      tip: 'Mostrar la arena y las rocas a través del corte de agua le da un efecto vidrio precioso.',
      action: 'normal'
    },
    {
      title: 'Capas de arena y tierra izquierda',
      instruction:
        'Dividí el lateral izquierdo del bloque en dos estratos: arena clarita arriba y tierra más oscura con piedras redondeadas abajo.',
      tip: 'Curvar un poquito el límite entre capas hace que la isla se sienta orgánica.',
      action: 'normal'
    },
    {
      title: 'Cierre de piedra y sombra flotante',
      instruction:
        'Terminá el borde inferior bajo el mar con una franja de arena y tierra rocosa, más una sombra gris tenue diagonal flotando debajo del diorama.',
      tip: 'El suave sombreado bajo las esquinas termina de elevar la isla en el aire.',
      action: 'normal'
    },
    {
      title: 'Entintado de la palmera izquierda',
      instruction:
        'Con microfibra negra repasá en limpio los segmentos del tronco, los cocos y cada hoja curvada con sus muescas finas.',
      tip: 'Levantá rápido la punta de la microfibra en el extremo de cada hoja para afilarlas.',
      action: 'firme'
    },
    {
      title: 'Entintado de la palmera derecha',
      instruction:
        'Pasá en limpio el segundo tronco anillado, los cocos y las hojas frondosas sin encimarlas con la sombrilla ni el castillo.',
      tip: 'Variá la presión entre el contorno exterior y las nervaduras internas finitas.',
      action: 'firme'
    },
    {
      title: 'Entintado de sombrilla y castillo',
      instruction:
        'Remarcá el gajo exterior de la sombrilla, su vara recta, las almenas del castillo, el portón pequeño y el banderín de la torre central.',
      tip: 'Hacé líneas bien cortas y cuidadas en los cuadraditos de las almenas.',
      action: 'firme'
    },
    {
      title: 'Entintado de toalla, props y avatar',
      instruction:
        'Entintá los flequitos y borde de la toalla, la estrella, los caracoles, los gajos de la pelota y toda la figura simpática del avatar con su sombrero.',
      tip: 'Dejá los motivos internos de la toalla sin tinta pesada para sugerir tela estampada.',
      action: 'firme'
    },
    {
      title: 'Entintado suave del relieve de arena',
      instruction:
        'Repasá las ondas suaves alrededor de las bases de las palmeras y el contorno ondulado que une la playa con la espuma.',
      tip: 'Mantener líneas livianas en la arena impide que el suelo se vea duro.',
      action: 'firme'
    },
    {
      title: 'Entintado del mar y sus olas',
      instruction:
        'Pasá en limpio los cantos del bloque de agua, las ondas de la superficie dejando huecos blancos para la espuma y las piedritas debajo del mar.',
      tip: 'Las líneas cortadas en la espuma reflejan mejor la luz del sol.',
      action: 'firme'
    },
    {
      title: 'Entintado de los estratos de tierra',
      instruction:
        'Cerrá la tinta repasando el perímetro inferior de la isla, la separación entre arena y tierra y las rocas incrustadas en los lados.',
      tip: 'Dejá la sombra del piso únicamente a lápiz gris para mantener el aire liviano.',
      action: 'firme'
    },
    {
      title: 'Limpieza total de guías celestes',
      instruction:
        'Con la goma blanca borrá el rombo inicial y los óvalos celestes junto con los restos de grafito hasta lograr un contorno nítido y limpio.',
      tip: 'Cuidá la zona de la espuma blanca para que quede reluciente.',
      action: 'goma'
    },
    {
      title: 'Palmeras en verde salvia y madera cálida',
      instruction:
        'Pintá las hojas de ambas palmeras en verde pastel con sombra suave cerca de la base, los cocos en marrón nuez y los troncos alternando beige y tostado.',
      tip: 'Dejar la parte superior de cada hoja más clarita simula la luz del mediodía.',
      action: 'color'
    },
    {
      title: 'Sombrilla coral y castillo arena',
      instruction:
        'Alterná gajos coral pastel y blanco crema en la sombrilla, coloreá el castillo en arena dorada con sombritas suaves y la bandera en amarillo brillante.',
      tip: 'Oscurecé apenas la abertura del arquito para darle profundidad al castillo.',
      action: 'color'
    },
    {
      title: 'Toalla, estrella, caracoles y pelota',
      instruction:
        'Dale coral vibrante suave a la estrella, rosa perlado a los caracoles, tonos pastel a los dibujos de la toalla y gajos suaves de arcoíris a la pelota.',
      tip: 'Los pequeños contrastes coral y celeste alegran al instante toda la zona de arena.',
      action: 'color'
    },
    {
      title: 'Avatar veraniego y arena dorada',
      instruction:
        'Coloreá el sombrerito en paja crema, la remera en blanco con franja celeste, el short en turquesa claro y extendé arena cálida pareja por toda la playa.',
      tip: 'Usá trazos muy suaves debajo de la sombrilla y del avatar para sugerir sombra fresca.',
      action: 'color'
    },
    {
      title: 'Agua turquesa cristalina y espuma',
      instruction:
        'Pintá el bloque del mar en turquesa aguamarina pastel respetando las crestas blancas de espuma y agregá gris verdoso suave sobre las piedras del fondo.',
      tip: 'Dejar las esquinas frontales del corte un poquito más azules realza la transparencia.',
      action: 'color'
    },
    {
      title: 'Capas de tierra y sombra final',
      instruction:
        'Terminá las franjas laterales en ocre arenoso y marrón tierra con piedras grises, sumando una sombra horizontal clarita debajo de la isla flotante.',
      tip: 'Revisá que las ondas blancas del mar destaquen bien frente a la arena y al turquesa.',
      action: 'color'
    }
  ],
  strokes: []
};
