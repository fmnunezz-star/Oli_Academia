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

/** Sección 6: Ropa y Outfits Anime — Lección A6i (30 micro-pasos) */
export const A6I_LESSON: DrawingLesson = {
  id: 'anime-pijama-estrellas-pantuflas',
  code: 'A6i',
  levelId: 'nivel-anime-ropa',
  order: 38,
  title: 'Pijama de Estrellas y Pantuflas',
  subtitle: 'Conjunto celeste pastel con cuello con vivo crema, estrellitas y lunas amarillas y pantuflas mullidas',
  emoji: '🌙',
  category: 'anime-ropa',
  difficulty: 'Base',
  durationMinutes: 18,
  materials: ANIME_MATERIALS,
  ...animeSteps('pijama-estrellas-pantuflas'),
  steps: [
    {
      title: 'Eje central y cuello del maniquí',
      instruction:
        'Con lápiz celeste suave trazá el eje vertical de simetría y ubicá arriba la perilla y el cuello del maniquí.',
      tip: 'Dejá un huequito cómodo abajo a la derecha para ubicar las pantuflas de peluche.',
      action: 'suave'
    },
    {
      title: 'Caja recta de la camisa de pijama',
      instruction:
        'Dibujá un rectángulo ligeramente abierto hacia abajo para la camisa suelta y marcá una "V" corta sobre el pecho para el cuello con solapas.',
      tip: 'Un pijama cómodo se dibuja flojito y con líneas suaves, nunca ajustado.',
      action: 'suave'
    },
    {
      title: 'Mangas largas relajadas',
      instruction:
        'Sacá dos tubos amplios inclinados apenas hacia afuera desde los hombros para las mangas largas cómodas del pijama.',
      tip: 'Dejá que las mangas se ensanchen muy suave hacia los puños para lograr caída natural.',
      action: 'suave'
    },
    {
      title: 'Bolsillo y guía del short',
      instruction:
        'Marcá el bolsillito cuadrado a la derecha del pecho y debajo de la camisa encajá el trapecio cortito del short dividido al medio.',
      tip: 'El bolsillo queda siempre un poquito por encima del nivel del codo.',
      action: 'suave'
    },
    {
      title: 'Pedestal de madera y base',
      instruction:
        'Bajá el soporte vertical entre las piernas del short hasta la base circular del maniquí y el óvalo suave de apoyo.',
      tip: 'Alineá el palo con la fila de botones del centro para que todo quede derecho.',
      action: 'suave'
    },
    {
      title: 'Óvalos guía de las pantuflas',
      instruction:
        'A la derecha de la base trazá dos óvalos mullidos apenas inclinados uno detrás del otro para ubicar las pantuflas con estrella.',
      tip: '¡Genial, Oli! Ya tenés el pijama entero listo para cobrar vida con grafito.',
      action: 'suave'
    },
    {
      title: 'Perilla torneada y pecho del maniquí',
      instruction:
        'Con lápiz grafito definí la perilla de madera, el cuellito del maniquí y el triangulito de tela visible dentro del cuello en "V".',
      tip: 'Curvá apenas el cuello para acompañar la redondez de la garganta.',
      action: 'normal'
    },
    {
      title: 'Solapas redonditas con vivo crema',
      instruction:
        'Bocetá ambas solapas de puntas suaves abrazando el cuello y trazá el doble borde fino que representa el vivo crema alrededor.',
      tip: 'Ese ribete doble es el detalle clásico que hace reconocer un pijama al instante.',
      action: 'normal'
    },
    {
      title: 'Cartera central, cinco botones y bolsillo',
      instruction:
        'Dibujá el cierre delantero recto con sus cinco botones chiquitos redondos y el bolsillo del pecho derecho con borde superior ribeteado.',
      tip: 'Espaciá los botones parejos entre sí desde el escote hasta el ruedo.',
      action: 'normal'
    },
    {
      title: 'Manga izquierda con puño ribeteado',
      instruction:
        'Delineá la manga larga izquierda con sus pliegues suaves de tela, la doble línea del vivo cerca del puño y el borde redondeado.',
      tip: 'Usá curvas livianas en la parte interna donde la manga cae junto al torso.',
      action: 'normal'
    },
    {
      title: 'Manga derecha y ruedo de camisa',
      instruction:
        'Bocetá la manga derecha en espejo con su puño ribeteado y cerrá el contorno de la camisa con su doble borde horizontal suave.',
      tip: 'Fijate que ambas mangas terminen exactamente a la misma altura.',
      action: 'normal'
    },
    {
      title: 'Short de pijama con vivo abajo',
      instruction:
        'Debajo de la camisa dibujá ambas piernas cortas y flojas del short con sus ondas leves y la doble raya del vivo crema en cada ruedo.',
      tip: 'Incluí dos o tres arruguitas verticales saliendo de la camisa para mostrar tela liviana.',
      action: 'normal'
    },
    {
      title: 'Estrellitas y lunas en la camisa',
      instruction:
        'Distribuí con soltura estrellitas redondeadas de cinco puntas y pequeñas lunas crecientes inclinadas por el frente, el bolsillo y las mangas.',
      tip: 'Mezclá distintas inclinaciones y cortá algunas en las costuras para que parezca tela estampada real.',
      action: 'normal'
    },
    {
      title: 'Estrellitas y lunas en el short',
      instruction:
        'Continuá el estampado de estrellas y medias lunas suaves sobre ambas piernas del short para unificar todo el conjunto.',
      tip: 'Dejá espacios celestes limpios entre cada dibujito para que el diseño respire.',
      action: 'normal'
    },
    {
      title: 'Pedestal de madera y base',
      instruction:
        'Dibujá el palo vertical con su aro torneado y la base circular de madera saliendo limpiamente bajo el short.',
      tip: 'Recordá frenar la base justo donde empieza la pantufla delantera.',
      action: 'normal'
    },
    {
      title: 'Par de pantuflas con estrella',
      instruction:
        'A la derecha bocetá dos pantuflas mullidas tipo peluche con bordes redondeados y una estrellita suave bordada en el empeine de cada una.',
      tip: 'Hacé el contorno de las pantuflas apenitas tembloroso y suave para sugerir textura esponjosa.',
      action: 'normal'
    },
    {
      title: 'Tinta en perilla, cuello y solapas',
      instruction:
        'Con microfibra negra repasá la perilla, el cuello del maniquí, ambas solapas y el doble trazado finito del vivo crema.',
      tip: 'Asegurate de mantener parejo el grosor del vivo alrededor de toda la solapa.',
      action: 'firme'
    },
    {
      title: 'Tinta en botones y bolsillo',
      instruction:
        'Entintá la línea recta delantera, los cinco botoncitos redondos y el bolsillo del pecho con su rayita doble superior.',
      tip: 'Dibujá los botones bien delicados para que queden tiernos sobre el estampado.',
      action: 'firme'
    },
    {
      title: 'Tinta en mangas y ruedo de camisa',
      instruction:
        'Pasá a negro firme el contorno de ambas mangas largas, sus puños con vivo y el ruedo recto de la camisa.',
      tip: 'Trazá cada costado en un solo movimiento largo para conservar la suavidad.',
      action: 'firme'
    },
    {
      title: 'Tinta en el short de pijama',
      instruction:
        'Repasá en microfibra las dos piernas cortas del short, los pliegues suaves y las líneas del vivo en el borde inferior.',
      tip: 'Cuidá los empalmes con la camisa para que se note que esta cuelga por delante.',
      action: 'firme'
    },
    {
      title: 'Tinta suave en estrellas y lunas',
      instruction:
        'Entintá delicadamente cada estrellita y luna creciente repartidas por la camisa, las mangas y el short.',
      tip: 'Usá una presión bien liviana en el estampado para que nunca compita con el contorno.',
      action: 'firme'
    },
    {
      title: 'Tinta en pedestal y base',
      instruction:
        'Definí el soporte vertical y la base circular de madera cuidando no cruzar por encima de las pantuflas.',
      tip: 'Una línea limpia y derecha abajo ordena todo el conjunto.',
      action: 'firme'
    },
    {
      title: 'Tinta en ambas pantuflas mullidas',
      instruction:
        'Terminá el entintado repasando el contorno blandito de las dos pantuflas, su abertura interior y las estrellitas de arriba.',
      tip: 'Hacé el interior apenas curvado para mostrar que son bien acolchaditas.',
      action: 'firme'
    },
    {
      title: 'Goma limpia sobre todo el pijama',
      instruction:
        'Cuando la tinta seque por completo, pasá la goma blanca con cuidado hasta borrar todo rastro de lápiz celeste y grafito.',
      tip: '¡Súper prolijo, Oli! Ya tenemos todo listo para una noche de estrellas pastel.',
      action: 'goma'
    },
    {
      title: 'Madera cálida y cuello interior',
      instruction:
        'Pintá la perilla, el pedestal y la base circular en madera miel con luz suave y el cuello del maniquí en beige claro.',
      tip: 'Mantener la madera tibia hace un contraste precioso con el celeste frío del pijama.',
      action: 'color'
    },
    {
      title: 'Camisa y mangas en celeste pastel',
      instruction:
        'Coloreá la camisa, el bolsillo y las mangas en celeste bebé suave dejando bien blancas las franjas del vivo, los botones y el estampado.',
      tip: 'Agregá sombritas apenas más azuladas bajo las solapas y a los lados de los brazos.',
      action: 'color'
    },
    {
      title: 'Short en celeste pastel',
      instruction:
        'Pintá ambas piernas del short en el mismo celeste suave, oscureciendo apenas debajo del ruedo de la camisa y en el pliegue central.',
      tip: 'Esa sombrita fina bajo la camisa crea al instante sensación de dos piezas separadas.',
      action: 'color'
    },
    {
      title: 'Estrellas y lunas amarillo pastel',
      instruction:
        'Coloreá todas las estrellitas y lunas crecientes en amarillo manteca pastel suave para iluminar todo el estampado.',
      tip: 'El amarillo clarito sobre celeste es la paleta más tierna para dormir.',
      action: 'color'
    },
    {
      title: 'Pantuflas crema y vivos suaves',
      instruction:
        'Pintá las pantuflas de peluche en crema marfil cálido con sombritas beige abajo y rellená las estrellas de arriba en amarillo pastel.',
      tip: 'Aprovechá ese mismo crema tibio para darle un toque suave a los vivos del pijama.',
      action: 'color'
    },
    {
      title: 'Sombra en el piso y toque final',
      instruction:
        'Cerrá pintando la sombra ovalada beige bien suave debajo de la base circular del maniquí y las dos pantuflas.',
      tip: '¡Qué ternura, Oli! Tu pijama de estrellas y pantuflas invita a soñar lindo.',
      action: 'color'
    }
  ],
  strokes: []
};
