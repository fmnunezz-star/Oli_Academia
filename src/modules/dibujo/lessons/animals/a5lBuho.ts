import type { DrawingLesson } from '../../types';

const BUHO_MATERIALS = [
  'Lápiz celeste o HB suave',
  'Lápiz 2B y goma blanca',
  'Microfibra o marcador negro fino',
  'Lápices o marcadores de colores'
];

const BUHO_STEP_IMAGES = Array.from(
  { length: 30 },
  (_, i) => `./images/dibujo/anime/buho-gordito-paso-${i + 1}.webp`
);

/** Lección A5l: Búho Gordito Tierno (30 micro-pasos alineados 1:1) */
export const A5L_LESSON: DrawingLesson = {
  id: 'anime-buho-gordito',
  code: 'A5l',
  levelId: 'nivel-anime-animales',
  order: 27,
  title: 'Búho Gordito Tierno',
  subtitle:
    'Buhito lavanda bien esponjoso con ojos brillantes, bufanda amarilla tejida y patitas tiernas',
  emoji: '🦉',
  category: 'anime-animales',
  difficulty: 'Base',
  durationMinutes: 18,
  materials: BUHO_MATERIALS,
  coverImage: './images/dibujo/anime/buho-gordito-paso-30.webp',
  stepImages: BUHO_STEP_IMAGES,
  strokes: [],
  steps: [
    // Fase 1: Guías celestes suaves (pasos 1..6)
    {
      title: 'Óvalo gordito del cuerpo',
      instruction:
        'Con lápiz celeste bien suave trazá un óvalo vertical grandote y redondeado que encierre la cabeza y el cuerpo del búho.',
      tip: 'No aprietes el lápiz: hacerlo bien rechoncho es el secreto para que quede súper adorable desde el primer trazo.',
      action: 'suave'
    },
    {
      title: 'Cruz central y disco facial',
      instruction:
        'Sumá el eje vertical al medio, la línea horizontal de los ojos y dos arcos suaves que se unen en el centro para guiar el disco facial en forma de corazón.',
      tip: 'Fijate que los arcos suban parejos por encima de los ojos: le dan esa carita típica de búho tierno.',
      action: 'suave'
    },
    {
      title: 'Óvalos de ojos y rombo del pico',
      instruction:
        'Ubicá dos círculos amplios apoyados sobre la línea horizontal para los ojos y un rombo chiquito en el centro para el pico curvado.',
      tip: 'Dejá un espacio cómodo entre ambos ojos para que el piquito respire y la mirada se vea dulce.',
      action: 'suave'
    },
    {
      title: 'Triángulos de los mechones',
      instruction:
        'Dibujá dos triángulos curvos arriba a los costados del óvalo para marcar dónde van a nacer los mechones de las orejas.',
      tip: 'Inclinalos apenas hacia afuera para que la silueta se vea expresiva y simpática.',
      action: 'suave'
    },
    {
      title: 'Guías de la bufanda y su punta',
      instruction:
        'Trazá dos líneas curvas que cruzan el pecho para ubicar la bufanda y un rectángulo vertical del lado derecho con una marquita abajo para los flecos.',
      tip: 'Curvar la bufanda siguiendo el volumen del cuerpo hace que parezca abrazada de verdad al cuello.',
      action: 'suave'
    },
    {
      title: 'Alitas, pancita, patitas y cola',
      instruction:
        'Completá la estructura celeste con los óvalos de las alitas plegadas a los lados, el círculo interno de la pancita, dos óvalos chicos abajo para las patas y la punta de la colita atrás a la derecha.',
      tip: '¡Genial, Oli! Ya tenés todo el mapa celeste listo para pasar al boceto a grafito.',
      action: 'suave'
    },

    // Fase 2: Boceto en grafito suave (pasos 7..16)
    {
      title: 'Ojos redondos con destellos',
      instruction:
        'Con grafito liviano bocetá los dos ojos grandes con pestaña superior gruesa, borde del iris y los destellos internos en forma de estrellita y círculo.',
      tip: 'Dejá los brillos en blanco bien prolijos: después van a hacer que la mirada se ilumine al pintar.',
      action: 'normal'
    },
    {
      title: 'Pico curvado y rubor en rayitas',
      instruction:
        'Dibujá el piquito curvado hacia abajo con su agujerito chiquito, las plumitas finas al costado y las rayitas diagonales de rubor debajo de cada ojo.',
      tip: 'Trazá las rayitas del rubor bien livianas y paralelas para que queden delicadas.',
      action: 'normal'
    },
    {
      title: 'Contorno del disco facial',
      instruction:
        'Marcá la curva en corazón que rodea la cara del búho usando pequeños trazos plumosos en la frente y en los costados de las mejillas.',
      tip: 'Rompé un poquito las curvas con piquitos diminutos para que parezca plumaje mullido y no un borde plástico.',
      action: 'normal'
    },
    {
      title: 'Cabeza esponjosa y orejas',
      instruction:
        'Delineá la coronilla redondeada, los costados peluditos de la cabeza y los dos mechones de orejas terminados en punta suave con plumitas internas.',
      tip: 'Variá apenas el largo de cada mechón lateral para darle un aire natural y esponjoso.',
      action: 'normal'
    },
    {
      title: 'Vuelta tejida de la bufanda',
      instruction:
        'Bocetá el tramo horizontal de la bufanda que rodea el cuello, sumando sus pliegues suaves y las hileras de puntos tejidos en forma de "V".',
      tip: 'Seguí la curvatura de la banda al dibujar los puntitos para que se note la textura de lana tejida.',
      action: 'normal'
    },
    {
      title: 'Punta colgante y flecos',
      instruction:
        'Cerrá el nudo redondeado de la bufanda, bajá la tira colgante con sus puntos tejidos verticales y dibujá los flecos prolijos en la punta.',
      tip: 'No hace falta hacer todos los flecos idénticos: darles un leve vaivén les suma movimiento y ternura.',
      action: 'normal'
    },
    {
      title: 'Alitas plegadas con plumas',
      instruction:
        'Trazá ambas alitas apoyadas a los lados del cuerpo, sumando capas de plumitas redondeadas y puntas superpuestas sobre todo en el ala derecha.',
      tip: 'Superponer las plumas de arriba hacia abajo hace que el ala se sienta gordita y con volumen.',
      action: 'normal'
    },
    {
      title: 'Pecho y plumitas de la pancita',
      instruction:
        'Dibujá la curva redonda inferior del cuerpo y varias olitas suaves tipo "U" y "W" repartidas sobre la pancita para insinuar el plumaje esponjoso.',
      tip: 'Dejá zonas limpias entre cada mechoncito para que el pecho siga viéndose suave y liviano.',
      action: 'normal'
    },
    {
      title: 'Patitas con tres deditos',
      instruction:
        'Bocetá las dos patitas asomando debajo de la panza, cada una con tres deditos cortos redondeados y sus uñas chiquitas al frente.',
      tip: 'Orientá los dedos un poquito en abanico para que el búho se vea bien parado y estable.',
      action: 'normal'
    },
    {
      title: 'Colita trasera a la derecha',
      instruction:
        'Sumá la colita corta asomando por detrás del ala derecha para completar el boceto en grafito.',
      tip: 'Fijate cómo ese detallito asimétrico completa la silueta y le da mucha vida a la pose.',
      action: 'normal'
    },

    // Fase 3: Entintado progresivo firme (pasos 17..23)
    {
      title: 'Entintado firme de los ojos',
      instruction:
        'Con microfibra o lápiz negro firme repasá primero ambos ojos, engrosando suavemente el arco superior de las pestañas sin tapar los brillos.',
      tip: 'Apoyá la mano con calma: unos ojos bien nítidos se roban toda la expresión del dibujo.',
      action: 'firme'
    },
    {
      title: 'Tinta del pico y rayitas',
      instruction:
        'Definí el piquito curvo con su punta nítida, los plumoncitos alrededor y las rayitas finitas de rubor en ambas mejillas.',
      tip: 'Usá un trazo más liviano en las rayitas de las mejillas para que acompañen sin competir con la mirada.',
      action: 'firme'
    },
    {
      title: 'Contorno de cara, cabeza y orejas',
      instruction:
        'Pasá a tinta el disco facial en corazón, la coronilla, las mejillas esponjosas y los dos mechones de orejas de arriba.',
      tip: 'Soltá la muñeca en cada plumita para que las puntas queden finitas y limpias.',
      action: 'firme'
    },
    {
      title: 'Tinta de la vuelta de bufanda',
      instruction:
        'Entintá los bordes firmes de la bufanda que rodea el cuello y repasá con trazo liviano las hileras de puntos tejidos en "V".',
      tip: 'Diferenciar contorno firme y trama liviana hace que el tejido se vea súper delicado.',
      action: 'firme'
    },
    {
      title: 'Tinta de la punta y flecos',
      instruction:
        'Delineá el doblez del nudo, la tira colgante de la bufanda, sus puntos verticales y cada uno de los flecos de la base.',
      tip: 'Separá bien cada flequito abajo para que no se empasten al momento de colorear.',
      action: 'firme'
    },
    {
      title: 'Entintado de alas y pancita',
      instruction:
        'Repasá en negro firme el borde redondeado del cuerpo, ambas alitas con sus capas de plumas y los trazos cortos de la pancita esponjosa.',
      tip: 'Dejá las plumitas internas de la panza un poquito más finas que el contorno exterior para ganar profundidad.',
      action: 'firme'
    },
    {
      title: 'Patitas y colita a tinta',
      instruction:
        'Cerrá el entintado remarcando los tres deditos y uñas de cada patita y la colita corta asomando detrás del ala derecha.',
      tip: 'Dejá secar unos segundos la tinta antes de pasar la goma para no correr ningún trazo.',
      action: 'firme'
    },

    // Fase 4: Limpieza con goma (paso 24)
    {
      title: 'Limpieza total con goma',
      instruction:
        'Borrá con suavidad todas las guías celestes y los restos de grafito hasta que quede únicamente la tinta limpia sobre el papel crema.',
      tip: 'Sostené la hoja con la otra mano para que no se arrugue mientras limpiás los bordes más finos.',
      action: 'goma'
    },

    // Fase 5: Color progresivo fiel al original (pasos 25..30)
    {
      title: 'Ojos brillantes, pico y patitas',
      instruction:
        'Pintá los ojos con degradado de violeta oscuro arriba hacia ámbar miel abajo cuidando los brillos blancos, y rellená el pico y las patitas en tono durazno suave.',
      tip: 'Empezar por los ojos y los detalles cálidos hace que el búho cobre vida al instante.',
      action: 'color'
    },
    {
      title: 'Carita crema, panza y rubor',
      instruction:
        'Aplicá crema cálido en el disco facial y la pancita mullida dejando suavemente marcada la curva inferior, y sumá dos nubes rosadas suaves sobre las mejillas.',
      tip: 'Difuminá el borde del rubor para que se funda con el crema de la cara sin cortes duros.',
      action: 'color'
    },
    {
      title: 'Base lavanda grisácea plana',
      instruction:
        'Cubrí la coronilla, las orejas, las mejillas exteriores, ambas alitas, los costados del cuerpo y la colita con una capa pareja de lavanda grisáceo pastel.',
      tip: 'Respetá la curva natural del pecho crema para que los colores se encuentren bien prolijos.',
      action: 'color'
    },
    {
      title: 'Sombras suaves en el plumaje',
      instruction:
        'Sumá matices violeta suave debajo de la bufanda, en la punta de las orejas, entre las plumas de las alitas y en la colita para redondear el volumen del búho.',
      tip: 'Apretá apenitas más el color en las zonas escondidas o debajo de cada capa de plumas.',
      action: 'color'
    },
    {
      title: 'Bufanda tejida amarillo pastel',
      instruction:
        'Pintá toda la bufanda de amarillo manteca suave, aplicando un tono dorado un poco más cálido en los dobleces, los flecos y las sombritas del tejido.',
      tip: 'El amarillo pastel contrasta hermoso con el lavanda del plumaje y le da un aire súper abrigado.',
      action: 'color'
    },
    {
      title: 'Sombra del piso y toque final',
      instruction:
        'Agregá el óvalo beige suave debajo de las patitas para apoyar al búho en la hoja y suavizá con un toque final los contrastes de luz y color.',
      tip: '¡Hermoso trabajo, Oli! Tu búho gordito tierno quedó listo para enmarcar o regalar.',
      action: 'color'
    }
  ]
};
