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

/** Sección 6: Ropa y Outfits Anime — Lección A6a (30 micro-pasos) */
export const A6A_LESSON: DrawingLesson = {
  id: 'anime-vestido-princesa-mono',
  code: 'A6a',
  levelId: 'nivel-anime-ropa',
  order: 30,
  title: 'Vestido de Princesa con Moño',
  subtitle: 'Vestido rosa pastel con mangas globo, escote de encaje, gran moño en la cintura y falda en capas',
  emoji: '👗',
  category: 'anime-ropa',
  difficulty: 'Intermedio',
  durationMinutes: 22,
  materials: ANIME_MATERIALS,
  ...animeSteps('vestido-princesa-mono'),
  steps: [
    {
      title: 'Eje central y cuello del maniquí',
      instruction:
        'Con lápiz celeste suave trazá la línea vertical de simetría en el medio de la hoja y encajá arriba la perilla y el cuello del maniquí.',
      tip: 'Un eje derechito desde el primer trazo hace que el vestido quede súper prolijo de los dos lados.',
      action: 'suave'
    },
    {
      title: 'Trapecio del corpiño y escote',
      instruction:
        'Dibujá un trapecio angostándose hacia la cintura para el corpiño y marcá el escote cuadrado bien centrado en el pecho.',
      tip: 'Dejá la cintura un poco más angosta que los hombros para lograr la silueta clásica de princesa.',
      action: 'suave'
    },
    {
      title: 'Óvalos de las mangas globo',
      instruction:
        'A cada costado de los hombros sumá un óvalo esponjoso apenas inclinado hacia afuera para ubicar las dos mangas cortas abullonadas.',
      tip: 'Hacé ambos óvalos del mismo tamaño y a la misma altura para mantener el equilibrio.',
      action: 'suave'
    },
    {
      title: 'Guía del moño en la cintura',
      instruction:
        'Justo donde termina el corpiño trazá el nudo central, dos triángulos redondeados para los lazos y las guías de las cintas que caen.',
      tip: 'Este moño es la estrella del diseño, así que dale buen tamaño sobre el frente.',
      action: 'suave'
    },
    {
      title: 'Campana amplia de la falda',
      instruction:
        'Desde la cintura abrí una gran forma acampanada con tres arcos suaves que marcan las sobrefaldas, el volado medio y el ruedo inferior.',
      tip: 'Curvá apenas los arcos hacia arriba en los costados para que la falda se sienta con mucho vuelo.',
      action: 'suave'
    },
    {
      title: 'Pedestal de madera y base',
      instruction:
        'Completá la estructura celeste bajando el palo central del pedestal hasta la base circular y un óvalo suave de apoyo.',
      tip: '¡Genial, Oli! Ya tenés toda la base celeste lista para empezar a bocetar con lápiz grafito.',
      action: 'suave'
    },
    {
      title: 'Perilla torneada y cuello de tela',
      instruction:
        'Con lápiz grafito definí la perilla de madera arriba, el cuellito curvo del maniquí y los hombros redondeados.',
      tip: 'Sumá dos rayitas suaves de costura sobre el cuello para darle aire real de taller de moda.',
      action: 'normal'
    },
    {
      title: 'Escote cuadrado con puntilla',
      instruction:
        'Bocetá el borde cuadrado del escote en "V" suave al centro y rodealo con pequeñas ondas delicadas de encaje.',
      tip: 'Hacé las onditas parejas pero livianas para que se vean delicadas y femeninas.',
      action: 'normal'
    },
    {
      title: 'Pechera central y cuatro botones',
      instruction:
        'Dibujá la franja vertical crema del centro con voladitos laterales y ubicá los cuatro botoncitos redondos alineados sobre el corpiño.',
      tip: 'Repasá suave las pinzas curvas a los costados para acompañar el ajuste de la cintura.',
      action: 'normal'
    },
    {
      title: 'Manga globo izquierda y moñito',
      instruction:
        'Transformá el óvalo izquierdo en una manga abullonada con pliegues en la costura, puño con voladito y un moño chiquito al costado.',
      tip: 'Curvá el volumen hacia arriba en el hombro para que parezca bien mullida.',
      action: 'normal'
    },
    {
      title: 'Manga globo derecha y moñito',
      instruction:
        'Repetí la manga globo sobre el lado derecho en espejo, sumando los frunces suaves, el puño ondeado y su moñito.',
      tip: 'Mirala un segundo junto a la izquierda para confirmar que el vuelo coincida.',
      action: 'normal'
    },
    {
      title: 'Gran moño de cintura y cintas',
      instruction:
        'Delineá el moño grande con pliegues en cada lazo, el nudo firme al medio y las dos cintas largas con puntas en "V" invertida.',
      tip: 'Ondulá apenas las cintas que caen para que parezcan apoyadas sobre la tela de la falda.',
      action: 'normal'
    },
    {
      title: 'Panel central y sobrefalda izquierda',
      instruction:
        'Trazá el panel crema del frente bajando entre los pliegues y abrí el paño izquierdo de la sobrefalda translúcida con encaje abajo.',
      tip: 'Usá líneas finas y fluidas saliendo desde debajo del moño para dar sensación de tela liviana.',
      action: 'normal'
    },
    {
      title: 'Sobrefalda derecha y pliegues',
      instruction:
        'Bocetá el paño derecho de la sobrefalda con su borde festoneado de puntilla y sumá los pliegues suaves hacia el ruedo.',
      tip: 'Acompañá la curva natural de la campana para que los dos lados se vean bien armónicos.',
      action: 'normal'
    },
    {
      title: 'Volado intermedio y ruedo crema',
      instruction:
        'Dibujá la capa rosa intermedia que asoma debajo de la sobrefalda y el último volado ondulado crema que bordea todo el largo.',
      tip: 'Alternar curvas grandes y chicas en el borde final hace que la falda parezca llena de enaguas.',
      action: 'normal'
    },
    {
      title: 'Pedestal, base redonda y sombra',
      instruction:
        'Cerrá el boceto dibujando el palo torneado del maniquí, la base circular con su grosor y la curva ovalada donde se apoya.',
      tip: 'Revisá la simetría general antes de tomar la microfibra negra.',
      action: 'normal'
    },
    {
      title: 'Tinta en perilla y cuello',
      instruction:
        'Con microfibra negra repasá firme la perilla torneada, el borde del cuello de tela y las costuras suaves del maniquí.',
      tip: 'Alivianá un poquito la presión en las líneas internas para que resalte la silueta.',
      action: 'firme'
    },
    {
      title: 'Tinta en escote y pechera central',
      instruction:
        'Entintá el escote cuadrado, la puntilla ondeada, los volados verticales del centro y los cuatro botoncitos redondos.',
      tip: 'Dejá bien chiquitos y limpios los botones para que después se distingan sobre el crema.',
      action: 'firme'
    },
    {
      title: 'Tinta en ambas mangas globo',
      instruction:
        'Pasá a negro las dos mangas abullonadas, los frunces del hombro, los puños con volado y sus pequeños moñitos laterales.',
      tip: 'Trazá primero el contorno externo firme y después las rayitas internas bien delicadas.',
      action: 'firme'
    },
    {
      title: 'Tinta en el moño central',
      instruction:
        'Repasá con tinta firme el nudo, los dos lazos mullidos con sus pliegues y las dos cintas cortadas en pico que caen sobre la falda.',
      tip: 'Cuidá los empalmes de las cintas con el nudo para que la tela parezca bien fruncida.',
      action: 'firme'
    },
    {
      title: 'Tinta en sobrefaldas y panel frontal',
      instruction:
        'Entintá los paños abiertos de la sobrefalda translúcida, su borde de encaje y el panel central crema con sus pliegues.',
      tip: 'Dejá trazos bien livianos en las líneas de caída de la tela para que no se vea pesada.',
      action: 'firme'
    },
    {
      title: 'Tinta en capas y volado final',
      instruction:
        'Definí en microfibra el volado rosa intermedio y todas las ondas suaves del ruedo crema en la base de la falda.',
      tip: 'Seguí cada onda con ritmo parejo de izquierda a derecha para no manchar tinta fresca.',
      action: 'firme'
    },
    {
      title: 'Tinta en el pedestal de madera',
      instruction:
        'Terminá el entintado repasando el palo central del maniquí y los bordes curvos de la base redonda.',
      tip: 'Mantené bien derechas las líneas verticales del soporte para darle firmeza al vestido.',
      action: 'firme'
    },
    {
      title: 'Goma limpia sobre toda la hoja',
      instruction:
        'Esperá unos segundos a que seque bien la tinta y borrá suavemente todas las guías celestes y los trazos de grafito.',
      tip: '¡Qué prolijo quedó, Oli! Ya tenés el vestido listo para brillar con sus colores pastel.',
      action: 'goma'
    },
    {
      title: 'Madera miel y cuello del maniquí',
      instruction:
        'Pintá la perilla superior, el pedestal y la base circular en tonos madera miel con sombritas tibias, y el cuello en beige crema muy suave.',
      tip: 'Dejá una franja más clara a un lado del palo para darle efecto redondeado de madera pulida.',
      action: 'color'
    },
    {
      title: 'Rosa pastel en corpiño y mangas',
      instruction:
        'Coloreá las mangas globo y los costados del corpiño en rosa pastel suave, reforzando apenas los pliegues con un rosa más cálido.',
      tip: 'Dejá bien blanca la zona de los encajes y el centro para que resalten después en crema.',
      action: 'color'
    },
    {
      title: 'Moño satinado de la cintura',
      instruction:
        'Pintá el gran moño central y sus cintas en rosa pastel satinado, sumando sombritas en los dobleces y brillos claros en las curvas altas.',
      tip: 'Ese contraste suave entre sombra y luz hace que la cinta parezca de raso verdadero.',
      action: 'color'
    },
    {
      title: 'Falda rosa translúcida y volado medio',
      instruction:
        'Aplicá rosa pastel suave en la sobrefalda y un rosa apenas más intenso en la capa intermedia, difuminando luces hacia el centro.',
      tip: 'Pasá el lápiz muy liviano siguiendo la dirección de los pliegues para darle movimiento.',
      action: 'color'
    },
    {
      title: 'Encajes y volado inferior crema',
      instruction:
        'Coloreá el escote de encaje, la pechera central, el panel delantero y el volado final en marfil crema cálido con sombritas beige.',
      tip: 'El marfil tibio junto al rosa pastel logra un efecto de vestido de cuento súper dulce.',
      action: 'color'
    },
    {
      title: 'Sombra en el piso y toque final',
      instruction:
        'Completá el dibujo pintando la sombra ovalada beige bien suave debajo de la base del maniquí para apoyarlo sobre la hoja.',
      tip: '¡Una obra de alta costura, Oli! Tu vestido de princesa con moño quedó precioso.',
      action: 'color'
    }
  ],
  strokes: []
};
