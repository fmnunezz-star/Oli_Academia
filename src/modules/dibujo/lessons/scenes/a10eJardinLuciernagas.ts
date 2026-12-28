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

/** Sección 10: Escenas y Fondos Anime — Lección A10e (promovida desde A10-5 · 30 micro-pasos) */
export const A10E_LESSON: DrawingLesson = {
  id: 'anime-jardin-luciernagas-nocturno',
  code: 'A10e',
  levelId: 'nivel-anime-escenas',
  order: 74,
  title: 'Jardín de Luciérnagas Nocturno',
  subtitle: 'Arco de madera con rosas, sendero de piedras hacia una laguna con la luna reflejada, hortensias y luciérnagas',
  emoji: '✨',
  category: 'anime-escenas',
  difficulty: 'Avanzado',
  durationMinutes: 27,
  materials: ANIME_MATERIALS,
  ...animeSteps('jardin-luciernagas-nocturno'),
  steps: [
    {
      title: 'Gran arco central del jardín',
      instruction:
        'Con lápiz celeste suave ubicá la base de los dos postes del arco un poquito a la derecha del centro y unilos arriba con un medio círculo amplio.',
      tip: 'Desplazar el arco apenitas a la derecha deja el cielo izquierdo perfecto para lucir la luna creciente.',
      action: 'suave'
    },
    {
      title: 'Horizonte de la laguna y la luna',
      instruction:
        'Dentro del arco trazá la línea horizontal tranquila de la laguna y dibujá arriba a la izquierda la luna creciente en guía.',
      tip: 'Alinear el reflejo de la luna justo debajo en el agua le da magia instantánea a la escena.',
      action: 'suave'
    },
    {
      title: 'Curva guía del sendero de piedras',
      instruction:
        'Desde la base inferior abrí dos líneas suaves que se van angostando hacia el medio del arco para guiar el camino de piedras.',
      tip: 'Ese angostamiento crea una perspectiva súper natural que te invita a entrar al jardín.',
      action: 'suave'
    },
    {
      title: 'Óvalos de hortensias en primer plano',
      instruction:
        'En la esquina inferior izquierda y en la derecha encajá grupos de circulitos redondos para los pompones de hortensias grandes.',
      tip: 'Hacé las esferas de adelante más grandes que las del fondo para sentir la profundidad.',
      action: 'suave'
    },
    {
      title: 'Masas guía de arbustos y árboles',
      instruction:
        'Trazá contornos curvos detrás de las hortensias y a ambos costados del cielo para encajar los árboles nocturnos y la arboleda lejana.',
      tip: 'Dejá despejado el sector del cielo donde brillan la luna y las estrellas.',
      action: 'suave'
    },
    {
      title: 'Puntitos guía para rosas y luciérnagas',
      instruction:
        'Cerrá la base celeste sumando circulitos chiquitos trepando por el arco para las rosas y pequeños puntos flotando por el jardín para ubicar las luciérnagas.',
      tip: '¡Súper mágico, Oli! Ya tenés el plano nocturno listo para empezar el boceto a lápiz.',
      action: 'suave'
    },
    {
      title: 'Arco de madera con enrejado lateral',
      instruction:
        'Con lápiz grafito bocetá las columnas gruesas del arco con sus capiteles, las varillas curvas superiores y los paneles enrejados en rombo a cada costado.',
      tip: 'Mantené las rayitas del enrejado paralelas siguiendo el ángulo de cada lateral.',
      action: 'normal'
    },
    {
      title: 'Rosas y enredaderas trepando',
      instruction:
        'Enroscá tallos curvos alrededor de las columnas y la parte alta del arco, dibujando rositas redondas con pétalos en espiral y hojitas puntiagudas.',
      tip: 'No hace falta perfeccionar cada pétalo: un remolino suave de tres curvas ya sugiere una rosa.',
      action: 'normal'
    },
    {
      title: 'Sendero de piedras redondeadas',
      instruction:
        'Dibujá piedras planas y ovaladas siguiendo la perspectiva del camino: grandes abajo en primer plano y cada vez más chiquitas al acercarse al agua.',
      tip: 'Dejá aparecer unas briznas finas de pasto entre piedra y piedra para que se vea natural.',
      action: 'normal'
    },
    {
      title: 'Hortensias azules y lilas del primer plano',
      instruction:
        'Transformá los círculos guía de ambos lados en pompones llenos de florcitas chiquitas de cuatro pétalos, acompañados de hojas anchas y nervaduras.',
      tip: 'Sugerí más detalladas las florcitas de arriba y simplificá las de los bordes para ganar tiempo.',
      action: 'normal'
    },
    {
      title: 'Margaritas y pastito junto al camino',
      instruction:
        'Bocetá grupitos de margaritas blancas pequeñas y mechones de césped bordeando ambos costados de las piedras.',
      tip: 'Alternar margaritas abiertas y de perfil hace que el borde del sendero se sienta espontáneo.',
      action: 'normal'
    },
    {
      title: 'Laguna tranquila con juncos',
      instruction:
        'Dentro del arco definí la orilla curva de la laguna, los juncos altos en ambos lados, el reflejo de la luna creciente y unas ondinas finas en el agua.',
      tip: 'Mantené el contorno del agua muy sereno para reflejar la calma de la noche.',
      action: 'normal'
    },
    {
      title: 'Arbustos y árbol frondoso izquierdo',
      instruction:
        'Dibujá los arbustos redondos del plano medio y el árbol de ramas sinuosas que asoma en el borde izquierdo debajo del cielo estrellado.',
      tip: 'Agrupá el follaje en masas suaves tipo nube en vez de dibujar hojitas aisladas.',
      action: 'normal'
    },
    {
      title: 'Árboles del fondo y lado derecho',
      instruction:
        'Completá los árboles nocturnos de la derecha y las siluetas suaves de la arboleda lejana detrás de la laguna.',
      tip: 'Usá líneas más sencillas atrás para que se sientan envueltos en la niebla de la noche.',
      action: 'normal'
    },
    {
      title: 'Luciérnagas volando con alitas',
      instruction:
        'Sobre los puntos guía dibujá pequeñas luciérnagas de cuerpo ovalado con alitas finas desplegadas flotando entre las flores, el árbol y el arco.',
      tip: 'Ubicar algunas más grandes cerca de los arbustos crea sensación de vuelo tridimensional.',
      action: 'normal'
    },
    {
      title: 'Luna creciente y estrellas',
      instruction:
        'Cerrá el boceto repasando la forma curva limpia de la luna creciente en lo alto y sumando estrellitas de cuatro puntas de distintos tamaños.',
      tip: 'Dejá la luna bien limpia sin rayas internas para que después brille radiante.',
      action: 'normal'
    },
    {
      title: 'Tinta en el arco y sus rosas',
      instruction:
        'Con microfibra negra repasá firme las columnas, el enrejado lateral, las vigas curvas y todas las rosas y hojitas que trepan por el arco.',
      tip: 'Entintá primero las flores que van adelante y recién después interrumpí la madera por detrás.',
      action: 'firme'
    },
    {
      title: 'Tinta en el camino de piedras',
      instruction:
        'Entintá cada piedra plana del sendero cuidando que las de abajo tengan un trazo un poquito más seguro y las de atrás sean más livianas.',
      tip: 'Añadir un par de cortecitos suaves en el canto de cada piedra les da grosor real.',
      action: 'firme'
    },
    {
      title: 'Tinta en las hortensias grandes',
      instruction:
        'Repasá los contornos y florecitas principales de los pompones de hortensias a izquierda y derecha junto a sus hojas verdes grandes.',
      tip: 'No remarques negro pesado en todas las florcitas interiores para mantenerlas delicadas.',
      action: 'firme'
    },
    {
      title: 'Tinta en margaritas y césped',
      instruction:
        'Entintá las margaritas chiquitas, los tallos delgados y los mechones de pasto que acompañan el sendero.',
      tip: 'Unos trazos rápidos hacia arriba le dan ligereza a las briznas de hierba.',
      action: 'firme'
    },
    {
      title: 'Tinta en la laguna y los juncos',
      instruction:
        'Repasá las cañas de juncos y la orilla suave de la laguna, dejando sin contorno negro la luna reflejada.',
      tip: 'Dejar el agua casi sin líneas negras hace que los reflejos luzcan más mágicos.',
      action: 'firme'
    },
    {
      title: 'Tinta en los arbustos y árboles',
      instruction:
        'Entintá las copas redondeadas del árbol izquierdo, los arbustos medios y el costado derecho usando un trazo bien sutil atrás.',
      tip: 'Aflojar la presión en los árboles del fondo crea profundidad nocturna.',
      action: 'firme'
    },
    {
      title: 'Tinta mínima en luciérnagas',
      instruction:
        'Terminá el entintado marcando con línea finísima las alitas de las luciérnagas sin encerrar con negro su brillo alrededor.',
      tip: 'La luna y las estrellas quedan mil veces más lindas sin borde negro grueso.',
      action: 'firme'
    },
    {
      title: 'Goma limpia en el jardín nocturno',
      instruction:
        'Esperá a que seque toda la tinta y borrá con goma blanca todas las guías celestes y el lápiz grafito.',
      tip: '¡Qué calma hermosa, Oli! Ahora vas a pintar el degradado nocturno más lindo.',
      action: 'goma'
    },
    {
      title: 'Cielo índigo lavanda y luna creciente',
      instruction:
        'Pintá el cielo en azul violáceo suave arriba fundiéndose a lavanda rosado cerca del horizonte, dejando la luna creciente y las estrellas en crema brillante.',
      tip: 'Evitá apretar demasiado oscuro: un índigo pastel conserva la dulzura del estilo anime.',
      action: 'color'
    },
    {
      title: 'Laguna plateada y árboles nocturnos',
      instruction:
        'Coloreá la laguna en azul sereno con el reflejo blanco crema de la luna, y pintá los árboles en verde azulado apagado.',
      tip: 'Los verdes fríos armonizan de maravilla con la luz tibia de la noche.',
      action: 'color'
    },
    {
      title: 'Arco de madera y rosas pastel',
      instruction:
        'Pintá toda la estructura del arco en madera marrón grisácea suave y las rosas en rosa crema pastel con hojitas verde salvia.',
      tip: 'Sombreados apenas violetas en la madera hacen que se sienta bañada en luz de luna.',
      action: 'color'
    },
    {
      title: 'Sendero iluminado y pasto nocturno',
      instruction:
        'Coloreá las piedras en beige grisáceo con un sutil borde tibio arriba y pintá el pasto en verde musgo suave.',
      tip: 'Iluminar apenas el borde superior de cada piedra sugiere el brillo lunar.',
      action: 'color'
    },
    {
      title: 'Hortensias celestes y lavandas',
      instruction:
        'Pintá cada pompón de hortensia alternando celeste periwinkle, lila suave y un toque azulado en los bordes sombreados.',
      tip: 'Mezclar dos tonos cercanos dentro de la misma flor la hace ver súper frondosa.',
      action: 'color'
    },
    {
      title: 'Resplandor dorado de luciérnagas',
      instruction:
        'Terminá encendiendo cada luciérnaga en amarillo oro con halos luminosos suaves flotando sobre las flores, el agua y las estrellas del cielo.',
      tip: '¡Un jardín de cuento nocturno, Oli! Esas chispitas doradas parecen bailar de verdad.',
      action: 'color'
    }
  ],
  strokes: []
};
