import type { DrawingLesson } from '../../types';

const ANIME_MATERIALS = [
  'Lápiz celeste o HB suave',
  'Lápiz 2B y goma blanca',
  'Microfibra o marcador negro fino',
  'Lápices o marcadores de colores'
];

function animeSteps(slug: string): { coverImage: string; stepImages: string[] } {
  const base = `./images/dibujo/anime/${slug}`;
  return {
    coverImage: `${base}-paso-30.webp`,
    stepImages: Array.from({ length: 30 }, (_, i) => `${base}-paso-${i + 1}.webp`)
  };
}

/** Sección 7: Chibis Adorables — Lección A7d (30 micro-pasos) */
export const A7D_LESSON: DrawingLesson = {
  id: 'anime-chibi-abrazando-osito',
  code: 'A7d',
  levelId: 'nivel-anime-chibi',
  order: 43,
  title: 'Chibi Abrazando un Osito',
  subtitle: 'Chibi de pelo rosa pastel con coleta lateral y suéter crema trenzado abrazando un osito con moño celeste',
  emoji: '🧸',
  category: 'anime-chibi',
  difficulty: 'Base',
  durationMinutes: 20,
  materials: ANIME_MATERIALS,
  ...animeSteps('chibi-abrazando-osito'),
  steps: [
    {
      title: 'Óvalo de la cabeza y leve giro',
      instruction:
        'Con lápiz celeste suave trazá el óvalo grande de la cabeza un poquito inclinado hacia la derecha, dejando lugar a la izquierda para la coleta y a la derecha para el osito.',
      tip: 'Pensar en la ubicación del osito desde el paso uno evita que después quede apretado.',
      action: 'suave'
    },
    {
      title: 'Cruz guía del rostro tierno',
      instruction:
        'Dibujá el eje vertical acompañando el giro suave de la cabeza y la curva horizontal baja donde apoyarán los ojos.',
      tip: 'Fijate que el centro del rostro apunte con cariño hacia el osito que está abrazando.',
      action: 'suave'
    },
    {
      title: 'Ojos, coleta lateral y moño',
      instruction:
        'Marcá los dos óvalos de los ojos y dibujá a la izquierda una elipse alta y curva para la coleta lateral con un circulito arriba para el moño.',
      tip: 'Una coleta atada de costado le da al personaje una silueta asimétrica súper encantadora.',
      action: 'suave'
    },
    {
      title: 'Cuerpo del suéter largo crema',
      instruction:
        'Debajo de la cabeza trazá un trapecio acolchado para el suéter largo tejido y un arco ancho arriba para ubicar el cuello pétalo.',
      tip: 'Hacer el suéter largo hasta medio muslo refuerza ese aire cálido y de peluche.',
      action: 'suave'
    },
    {
      title: 'Dos óvalos para el osito de peluche',
      instruction:
        'Delante del costado derecho del cuerpo dibujá un óvalo redondo para la cabecita del osito (inclinada a la derecha) y otro más grande debajo para su pancita.',
      tip: 'Sumale dos circulitos para las orejas del oso y así ya ves la carita desde la guía celeste.',
      action: 'suave'
    },
    {
      title: 'Piernitas, botitas y base',
      instruction:
        'Completá las guías celestes con dos cilindros cortos para las piernas, los óvalos de las botitas abajo y la elipse de apoyo en el piso.',
      tip: '¡Genial, Oli! Ya tenés a la chibi y a su osito perfectamente encajados en la hoja.',
      action: 'suave'
    },
    {
      title: 'Ojos verde salvia y cejas dulces',
      instruction:
        'Con lápiz grafito bocetá ambos ojos grandes con pestaña superior gruesa, iris redondos llenos de brillitos suaves y dos cejitas finas arqueadas.',
      tip: 'Usar brillitos redondos y chiquitos le da una mirada súper dulce y soñadora.',
      action: 'normal'
    },
    {
      title: 'Sonrisa cerrada y rubor rosado',
      instruction:
        'Dibujá la boquita pequeña y tranquila mirando hacia el osito, más unas rayitas finitas de rubor en ambas mejillas.',
      tip: 'Dejá la sonrisa bien centrada respecto al eje que trazaste en la guía celeste.',
      action: 'normal'
    },
    {
      title: 'Contorno facial y flequillo rosa',
      instruction:
        'Delineá las mejillas suaves y el flequillo en puntas finas cayendo sobre la frente, sumando un par de mechones laterales que enmarcan el rostro.',
      tip: 'Variá el largo de cada puntita del flequillo para que parezca sedoso y liviano.',
      action: 'normal'
    },
    {
      title: 'Coleta lateral ondulada y moño',
      instruction:
        'Bocetá el pelo redondeado de la cabeza, la orejita izquierda, el moño de cintas en la sien y la gran coleta rizada cayendo hacia la izquierda.',
      tip: 'Hacé ondas suaves en las puntas de la coleta para que acompañen el abrazo.',
      action: 'normal'
    },
    {
      title: 'Cabecita del osito y moño celeste',
      instruction:
        'Sobre la guía derecha dibujá la carita peludita del osito con sus dos orejas redondas, el hocico ovalado, los ojitos botón, la naricita y el moño pequeño en su oreja derecha.',
      tip: 'Agregá curvitas muy suaves en las mejillas del osito para que se sienta blandito de peluche.',
      action: 'normal'
    },
    {
      title: 'Cuerpo, patitas y cola del osito',
      instruction:
        'Completá al osito dibujando su pancita redonda, los dos bracitos cortos, sus dos patitas gorditas con planta ovalada y la colita pequeña asomando atrás a la derecha.',
      tip: 'Incliná la patita izquierda hacia adelante como si estuviera colgando en pleno abrazo.',
      action: 'normal'
    },
    {
      title: 'Cuello pétalo y brazo abrazando',
      instruction:
        'Dibujá el cuello redondeado festoneado del suéter, la manga izquierda cruzando por delante del cuerpo y la manito abierta abrazando la panza del osito.',
      tip: 'Mostrar la mano de la chibi pasando por encima del osito hace que el abrazo parezca bien fuerte.',
      action: 'normal'
    },
    {
      title: 'Suéter largo con punto trenza',
      instruction:
        'Bocetá el contorno del suéter largo, el borde elástico de abajo y las líneas suaves de las trenzas verticales sobre el frente y la manga.',
      tip: 'Unas cuantas formas de "V" y óvalos verticales bastan para sugerir un suéter súper calentito.',
      action: 'normal'
    },
    {
      title: 'Piernitas y medias claras',
      instruction:
        'Trazá ambas piernitas derechas saliendo debajo del suéter hasta el borde doblado de las botitas.',
      tip: 'Mantené las dos piernas juntitas y paralelas para lograr una pose tranquila y tierna.',
      action: 'normal'
    },
    {
      title: 'Botitas marrones y apoyo guía',
      instruction:
        'Cerrá el boceto dibujando las dos botitas cortas con su borde doblado arriba y la suela redondita, más el óvalo de sombra en el piso.',
      tip: 'Revisá que las suelas apoyen parejo antes de pasar al entintado negro.',
      action: 'normal'
    },
    {
      title: 'Tinta en ojos, sonrisa y rubor',
      instruction:
        'Con microfibra negra repasá firme los dos ojos (cuidando los brillos), las cejas cortas, la sonrisa serena y las rayitas suaves del rubor.',
      tip: 'Mantener las líneas de la nariz y la boca bien delicadas hace que toda la atención vaya a los ojos.',
      action: 'firme'
    },
    {
      title: 'Tinta en cabeza, coleta y moño',
      instruction:
        'Entintá el contorno facial, el flequillo, el moño crema de la coleta y las ondas largas del cabello rosa hacia la izquierda.',
      tip: 'Empezá desde la coronilla hacia las puntas para conseguir trazos más fluidos.',
      action: 'firme'
    },
    {
      title: 'Tinta en el osito de peluche',
      instruction:
        'Repasá en negro firme la cabecita, las orejas, el moño celeste, la carita dulce, el cuerpo, los bracitos y las patitas del osito.',
      tip: 'Cuidá no entintar la parte de la panza del oso que queda tapada por la mano de la chibi.',
      action: 'firme'
    },
    {
      title: 'Tinta en cuello pétalo y brazo',
      instruction:
        'Entintá el cuello ondeado, la manga que cruza el cuerpo y los deditos abrazando suavemente al osito.',
      tip: 'Hacé cada curva del cuello pétalo redondita y pareja para que resalte bajo la barbilla.',
      action: 'firme'
    },
    {
      title: 'Tinta en el suéter trenzado',
      instruction:
        'Pasá a tinta negra el contorno amplio del suéter, el ruedo acanalado y las marquitas del tejido trenzado.',
      tip: 'Mantené las trenzas internas más finitas que el borde del suéter para no recargar el dibujo.',
      action: 'firme'
    },
    {
      title: 'Tinta en piernitas y medias',
      instruction:
        'Repasá los bordes suaves de ambas piernas debajo del ruedo del suéter.',
      tip: 'Un trazo continuo hasta el borde de cada bota hace que las piernas queden bien limpias.',
      action: 'firme'
    },
    {
      title: 'Tinta en ambas botitas marrones',
      instruction:
        'Completá el entintado pasando a negro firme los dos bordes doblados, la forma redondeada de las botitas y las suelas.',
      tip: 'Curvá apenas la línea de la suela hacia abajo para que las botas se vean apoyadas en el suelo.',
      action: 'firme'
    },
    {
      title: 'Goma limpia sobre toda la hoja',
      instruction:
        'Una vez seca la tinta, pasá la goma blanca por toda la hoja para eliminar las guías celestes y el grafito sobrante.',
      tip: 'Limpiá con especial cuidado alrededor del hocico del osito y de las ondas de la coleta.',
      action: 'goma'
    },
    {
      title: 'Ojos verde oliva, piel y rubor',
      instruction:
        'Pintá los iris en verde oliva salvia luminoso (respetando los brillos blancos), aplicá piel durazno suave en carita, mano y piernas, y difuminá el rubor.',
      tip: 'El verde salvia en los ojos resalta de maravilla al lado del pelo rosa pastel.',
      action: 'color'
    },
    {
      title: 'Pelo rosa pastel y moño crema',
      instruction:
        'Coloreá la cabeza y la coleta ondulada en rosa durazno pastel dejando bandas claras de brillo arriba y sombras rosadas suaves abajo, y pintá el moño en crema marfil.',
      tip: 'Dejar las puntas de la coleta apenitas más suaves crea un efecto luminoso y delicado.',
      action: 'color'
    },
    {
      title: 'Cuello durazno y suéter crema',
      instruction:
        'Pintá el cuello pétalo en durazno pastel clarito y el suéter largo en crema cálido, sumando sombritas beige en los pliegues y alrededor de cada trenza.',
      tip: 'Sombrear suavemente bajo el cuello y el osito le da muchísimo volumen al tejido.',
      action: 'color'
    },
    {
      title: 'Osito marrón suave y moño celeste',
      instruction:
        'Coloreá todo el peluche en marrón miel clarito con sombras apenas más tostadas en brazos y patitas, dejá el hocico en crema y pintá su moñito en celeste pastel.',
      tip: 'Un puntito rosado chiquito debajo de cada ojo del osito lo vuelve irresistible.',
      action: 'color'
    },
    {
      title: 'Botitas marrón cálido con sombras',
      instruction:
        'Pintá ambas botitas en marrón caramelo con el borde superior más claro y una línea oscura fina en la suela para darles volumen.',
      tip: 'Dejar una rayita clara en el empeine simula el brillo suave del cuero.',
      action: 'color'
    },
    {
      title: 'Sombra en el piso y toque final',
      instruction:
        'Terminá sumando una sombra ovalada beige suave debajo de las botitas y revisando los últimos brillos en los ojos y el pelo.',
      tip: '¡Adorables, Oli! Ese abrazo con el osito quedó súper cálido y lleno de ternura.',
      action: 'color'
    }
  ],
  strokes: []
};
