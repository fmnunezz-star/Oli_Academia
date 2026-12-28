import type { DrawingLesson } from '../../types';

const ROBLOX_DUO_MATERIALS = [
  'Lápiz celeste o HB suave',
  'Lápiz 2B y goma blanca',
  'Microfibra o marcador negro fino',
  'Lápices o marcadores de colores'
];

const SLUG = 'duo-pijamada-almohadas-nubes';

/** Lección B9i: Pijamada con Almohadas (30 micro-pasos) */
export const B9I_LESSON: DrawingLesson = {
  id: `roblox-${SLUG}`,
  code: 'B9i',
  levelId: 'nivel-roblox-duos',
  order: 88,
  title: 'Pijamada con Almohadas',
  subtitle: 'Dos amigas Roblox en pijamas rayados y con lunares abrazando almohadas de nube y pantuflas de conejito',
  emoji: '☁️',
  category: 'roblox-duos',
  difficulty: 'Intermedio',
  durationMinutes: 25,
  materials: ROBLOX_DUO_MATERIALS,
  coverImage: `./images/dibujo/roblox/${SLUG}-paso-30.webp`,
  stepImages: Array.from({ length: 30 }, (_, i) => `./images/dibujo/roblox/${SLUG}-paso-${i + 1}.webp`),
  steps: [
    {
      title: 'Dos cabezas acogedoras y ejes suaves',
      instruction:
        'Con lápiz celeste suave dibujá dos cabezas redondeadas juntas con ejes verticales finitos dejando margen arriba para el rodete alto y el antifaz.',
      tip: 'Al ubicarlas bien cómodas una al lado de la otra ya se siente el clima de pijamada.',
      action: 'suave'
    },
    {
      title: 'Antifaz de descanso y línea de ojos',
      instruction:
        'Trazá la elipse curva del antifaz sobre la frente izquierda y marcá la horizontal media para los ojos cerrados sonrientes en ambas caras.',
      tip: 'Colocar el antifaz inclinado justo arriba del flequillo suma mucha ternura.',
      action: 'suave'
    },
    {
      title: 'Conjuntos rectos de pijama',
      instruction:
        'Planteá debajo de cada cabeza dos rectángulos amplios para las camisas de pijama holgadas manteniendo los hombros blandos y redondeados.',
      tip: 'La ropa de dormir se ve más cómoda cuando no la apretás demasiado al cuerpo.',
      action: 'suave'
    },
    {
      title: 'Dos almohadas de nube y manitos',
      instruction:
        'Apoyá dos óvalos grandes frente a los torsos para las almohadas esponjosas y marcá cuatro círculos chiquitos a los lados donde abrazan las manos.',
      tip: 'Hacer los óvalos bien mullidos prepara el terreno para los arcos de nube.',
      action: 'suave'
    },
    {
      title: 'Pantalones largos y cuatro pantuflas',
      instruction:
        'Bajá los bloques anchos de los pantalones hasta casi el piso y sumá cuatro óvalos grandes para las pantuflas de conejito y las esponjosas crema.',
      tip: 'Reservá un poquito de altura arriba de las pantuflas izquierdas para las orejas de conejo.',
      action: 'suave'
    },
    {
      title: 'Rodete, ondas oscuras y sombra oval',
      instruction:
        'Ubicá el círculo del rodete alto a la izquierda, las mechas largas onduladas a la derecha y cerrá en la base con una elipse suave del piso.',
      tip: 'Evitá agregar letras ni símbolos de sueño para mantener el papel súper limpio.',
      action: 'suave'
    },
    {
      title: 'Carita somnolienta izquierda',
      instruction:
        'Con lápiz de grafito definí las mejillas redondeadas, los arcos felices de ojos cerrados con pestañas livianas y una sonrisa calmada.',
      tip: 'Incliná apenas los ojos cerrados hacia abajo en las puntas para dar gesto acogedor.',
      action: 'normal'
    },
    {
      title: 'Carita risueña derecha',
      instruction:
        'Dibujá el mismo gesto tierno de descanso feliz en el rostro derecho sumando cejas relajadas y rubor tenue bajo los párpados.',
      tip: 'Sostener trazos suaves y parejos en ambos arcos mantiene la armonía del dúo.',
      action: 'normal'
    },
    {
      title: 'Rodete miel, antifaz y melena con lunitas',
      instruction:
        'Bocetá el rodete despeinado con la cinta del antifaz rosa a la izquierda y las ondas oscuras con dos hebillas de medialuna amarilla y una oval a la derecha.',
      tip: 'Curvar las medialunas siguiendo la caída del cabello las hace lucir muy delicadas.',
      action: 'normal'
    },
    {
      title: 'Contorno peludo de ambas nubes',
      instruction:
        'Transformá los dos óvalos del pecho en nubes mullidas dibujando ondas amplias alrededor y pequeños pliegues suaves hacia adentro.',
      tip: 'Alterná lóbulos grandes y medianos para que las almohadas parezcan bien esponjosas.',
      action: 'normal'
    },
    {
      title: 'Manitos C abrazando la nube izquierda',
      instruction:
        'Definí las mangas rayadas que rodean los costados del almohadón celeste y cerrá al frente ambas manitos redondeadas sujetándolo con cariño.',
      tip: 'Marcá una ligera hendidura donde la tela de la nube se hunde bajo los dedos.',
      action: 'normal'
    },
    {
      title: 'Manitos C abrazando la nube derecha',
      instruction:
        'Repetí la misma pose cómoda alrededor de la almohada crema agregando el cuello camisero del pijama menta con lunares suaves.',
      tip: 'Separar un poquitito las manos entre sí deja lucir toda la forma de la nube.',
      action: 'normal'
    },
    {
      title: 'Camisa de pijama rosa con rayas',
      instruction:
        'Trazá el cuello redondeado, las solapas chiquitas, el bajo holgado y las rayas verticales parejas en la camisa de la chica izquierda.',
      tip: 'Frená cada rayita donde la almohada o las mangas la cubren por delante.',
      action: 'normal'
    },
    {
      title: 'Camisa de pijama menta con lunares',
      instruction:
        'Dibujá el borde inferior, el cuello abierto y círculos pequeños repartidos con suavidad en la camisa verde menta de la amiga derecha.',
      tip: 'Espaciá los lunares al azar para lograr un estampado natural y dulce.',
      action: 'normal'
    },
    {
      title: 'Pantalones largos y pantuflas de conejo',
      instruction:
        'Completá el pantalón rayado izquierdo junto con las dos pantuflas de cabecita de conejo, orejas erguidas, ojitos mínimos y bigotes chiquitos.',
      tip: 'Dejar las orejas paradas sobre el ruedo rosa les da un aire súper simpático.',
      action: 'normal'
    },
    {
      title: 'Pantalón con lunares y pantuflas mullidas',
      instruction:
        'Cerrá el pantalón ancho derecho con sus lunares suaves y las dos pantuflas crema de textura peludita redondeada.',
      tip: 'Trazá el borde peludo con curvitas seguidas imitando vellón suave.',
      action: 'normal'
    },
    {
      title: 'Entintado de ambas caritas dormilonas',
      instruction:
        'Con microfibra negra pasá en limpio los contornos faciales, los cuatro arcos de ojos sonrientes, pestañas y boquitas serenas.',
      tip: 'Dejá una variación sutil en el grosor del párpado cerrado para sumar calidez.',
      action: 'firme'
    },
    {
      title: 'Entintado de peinados, antifaz y lunitas',
      instruction:
        'Entintá el antifaz acolchado, el rodete alto, las ondas oscuras largas y las hebillas de luna amarilla sin sobrecargar los mechones.',
      tip: 'Repasá las lunitas despacio para que las puntas queden prolijas.',
      action: 'firme'
    },
    {
      title: 'Entintado de las dos almohadas de nube',
      instruction:
        'Definí en tinta el borde festoneado esponjoso de ambas nubes y frená el trazo limpio donde se apoyan las mangas y los deditos.',
      tip: 'Al mantener las líneas interiores finitas las almohadas se ven súper suaves.',
      action: 'firme'
    },
    {
      title: 'Entintado de camisa rosa y mangas',
      instruction:
        'Pasá en limpio el cuello, las mangas dobladas, las manos y el contorno del pijama izquierdo dejando livianas las guías de las rayas.',
      tip: 'Es preferible no entintar fuerte las rayas blancas para que luzcan mejor con el color.',
      action: 'firme'
    },
    {
      title: 'Entintado de camisa menta y manos derechas',
      instruction:
        'Repasá el cuello camisero, las mangas, las manos en C y el borde de la camisa derecha reservando los lunares para la etapa del color.',
      tip: 'Así las telas estampadas conservan su aspecto suave de lápiz pastel.',
      action: 'firme'
    },
    {
      title: 'Entintado de pantalón y pantuflas de conejo',
      instruction:
        'Entintá el contorno del pantalón izquierdo, las orejas largas, las caritas mínimas y las suelas bajitas de las pantuflas de conejito.',
      tip: 'Hacé puntitos chiquitos y seguros para los ojos y naricitas de los conejos.',
      action: 'firme'
    },
    {
      title: 'Entintado de pantalón y pantuflas crema',
      instruction:
        'Cerrá con tinta el pantalón derecho y los contornos mullidos y suelas de las pantuflas crema esperando un instante antes de borrar.',
      tip: 'Mantené una curva pareja en ambas bases para apoyarlas cómodas.',
      action: 'firme'
    },
    {
      title: 'Limpieza de líneas celestes',
      instruction:
        'Con la goma blanca retirá todas las guías celestes y restos de lápiz hasta dejar el pijama dúo limpio y pronto para colorear.',
      tip: 'Presioná suave sobre las nubes blancas para que el papel quede impecable.',
      action: 'goma'
    },
    {
      title: 'Piel cálida y rubor suave',
      instruction:
        'Pintá la piel clara de ambos rostros, cuellos y manos abrazadas con durazno tierno y sumá mejillas rosadas difuminadas.',
      tip: 'Dejá un sombreadito leve bajo los dedos sobre las nubes.',
      action: 'color'
    },
    {
      title: 'Antifaz rosa, rodete, ondas y lunas',
      instruction:
        'Coloreá el pelo izquierdo en miel cálido con antifaz rosa pastel, el derecho en espresso profundo y pintá las hebillas de luna en amarillo suave.',
      tip: 'Reforzá un filo un poco más oscuro en el pliegue de la cinta del antifaz.',
      action: 'color'
    },
    {
      title: 'Sombra pastel en ambas almohadas',
      instruction:
        'Conservá casi blanco el centro de cada nube y sombreá los bordes y hendiduras con celeste bebé a la izquierda y lavanda crema a la derecha.',
      tip: 'Las almohadas claras se sienten más esponjosas cuando dejás mucho papel limpio.',
      action: 'color'
    },
    {
      title: 'Pijama rayado rosa y crema',
      instruction:
        'Pintá las franjas verticales del pijama izquierdo alternando rosa pastel y crema luminoso con sombras sutiles en los pliegues y bajo la nube.',
      tip: 'Guiá los trazos en la dirección de cada pierna para mantener ordenadas las rayas.',
      action: 'color'
    },
    {
      title: 'Pijama menta con lunares blancos',
      instruction:
        'Rellená el pijama derecho en verde menta suave rodeando los lunares blancos del papel, reforzando el tono cerca de la cintura y la nube.',
      tip: 'Oscurecer apenas bajo la camisa destaca enseguida la caída del pantalón.',
      action: 'color'
    },
    {
      title: 'Pantuflas y sombra suave del suelo',
      instruction:
        'Terminá pintando el interior rosa de las orejas de conejo, el volumen beige de las pantuflas crema y la sombra horizontal suave bajo los cuatro pies.',
      tip: 'Un sombreadito delicado bajo los talones redondea el clima cálido de pijamada.',
      action: 'color'
    }
  ],
  strokes: []
};
