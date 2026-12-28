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

/** Sección 10: Escenas y Fondos Anime — Lección A10h (promovida desde A10-8 · 30 micro-pasos) */
export const A10H_LESSON: DrawingLesson = {
  id: 'anime-puente-lago-lotos',
  code: 'A10h',
  levelId: 'nivel-anime-escenas',
  order: 77,
  title: 'Puente sobre Lago de Lotos',
  subtitle: 'Puente japonés arqueado color coral con nenúfares, flores de loto, peces koi, farol de piedra y sauces llorones',
  emoji: '🪷',
  category: 'anime-escenas',
  difficulty: 'Avanzado',
  durationMinutes: 28,
  materials: ANIME_MATERIALS,
  ...animeSteps('puente-lago-lotos'),
  steps: [
    {
      title: 'Arco central del puente japonés',
      instruction:
        'Con lápiz celeste suave trazá una curva amplia de izquierda a derecha que se eleva al centro para marcar la panza inferior del puente arqueado.',
      tip: 'Hacé el lado izquierdo un poquito más ancho y cercano que el derecho para lograr perspectiva.',
      action: 'suave'
    },
    {
      title: 'Línea superior y postes en guía',
      instruction:
        'Acompañá el arco con dos curvas paralelas arriba para la baranda y marcá los cinco postes verticales repartidos parejos desde la entrada izquierda hasta la derecha.',
      tip: 'Los postes del medio quedan más separados entre sí y los últimos más cerquita.',
      action: 'suave'
    },
    {
      title: 'Orillas del lago y horizonte trasero',
      instruction:
        'Trazá las orillas curvas de ambas riberas con piedras a izquierda y derecha y la franja baja de árboles suaves detrás del puente.',
      tip: 'Dejá que el espejo de agua ocupe casi toda la mitad inferior para lucir los reflejos y lotos.',
      action: 'suave'
    },
    {
      title: 'Óvalos de nenúfares y flores de loto',
      instruction:
        'Repartí óvalos bien chatos sobre el agua para las hojas de nenúfar (más grandes adelante y chicos atrás) y circulitos encima para las flores de loto.',
      tip: 'Ubicar las flores grandes en ambas esquinas inferiores enmarca hermoso el reflejo central.',
      action: 'suave'
    },
    {
      title: 'Farolito de piedra y peces koi',
      instruction:
        'Sobre la orilla derecha encajá el bloque chico del farol japonés y, en el agua despejada del centro, trazá tres curvas cortas para los peces koi.',
      tip: 'Curvar un poquito el cuerpo de cada pez lo hace sentir nadando con calma.',
      action: 'suave'
    },
    {
      title: 'Troncos y arcos de sauces llorones',
      instruction:
        'Completá las guías celestes sacando un tronco inclinado en cada esquina superior y líneas colgantes curvas para enmarcar el cielo con ramas de sauce.',
      tip: '¡Espectacular encuadre, Oli! Ya tenés este jardín zen listo para bocetar en grafito.',
      action: 'suave'
    },
    {
      title: 'Tablas y estructura curva del puente',
      instruction:
        'Con lápiz grafito dibujá el costado arqueado de madera oscura bajo el puente, los tablones planos que suben por la entrada izquierda y los pernos chiquitos de la viga.',
      tip: 'Incliná las rayitas de los tablones hacia el centro del arco para acompañar la subida.',
      action: 'normal'
    },
    {
      title: 'Postes torneados y doble baranda',
      instruction:
        'Definí los cinco postes principales con sus remates en forma de gota redondeada, la doble baranda curva en ambos lados y los barrotitos intermedios.',
      tip: 'Cuidá de no encimar la baranda de atrás sobre la que queda adelante.',
      action: 'normal'
    },
    {
      title: 'Lotos grandes del primer plano',
      instruction:
        'Bocetá las flores de loto rosadas abiertas abajo a la izquierda y abajo a la derecha con pétalos puntiagudos en capas, centro redondo y un capullo alto a cada costado.',
      tip: 'Alternar flores abiertas y pimpollos cerrados hace el estanque súper natural.',
      action: 'normal'
    },
    {
      title: 'Loto blanco, hojas de nenúfar y peces',
      instruction:
        'Dibujá el loto blanco cerca del centro izquierdo, las hojitas circulares de nenúfar con su corte en "V" y los tres pececitos koi anaranjados con aletas suaves.',
      tip: 'Mantener el corte triangular en cada hoja las vuelve al instante hojas de nenúfar.',
      action: 'normal'
    },
    {
      title: 'Rocas musgosas y piedras de paso',
      instruction:
        'A la izquierda trazá las lajas planas que llegan hasta la entrada del puente, las rocas redondeadas en la ribera y los juncos altos en la esquina inferior.',
      tip: 'Acompañar las rocas con mechones de pastito las apoya firmes sobre el borde del lago.',
      action: 'normal'
    },
    {
      title: 'Farolito de piedra en la orilla derecha',
      instruction:
        'Sobre la ribera derecha bocetá el tradicional farol de piedra con su base curva, la ventanita de luz al medio y el techito inclinado tipo pagoda.',
      tip: 'Las curvas suaves del techito de piedra combinan de diez con el puente japonés.',
      action: 'normal'
    },
    {
      title: 'Arbustos floridos junto a ambas riberas',
      instruction:
        'Completá las orillas con pequeños arbustos redondeados llenos de florcitas blancas y rosadas detrás de las piedras y junto al farol.',
      tip: 'Sugerir ramilletes chicos mantiene la lectura tranquila alrededor del puente.',
      action: 'normal'
    },
    {
      title: 'Troncos y ramas de los sauces',
      instruction:
        'Dibujá el tronco robusto que nace a la izquierda con sus ramas abriéndose hacia arriba y el árbol equivalente inclinado desde la esquina derecha.',
      tip: 'Esos dos árboles formando arco arriba atraen la vista directo hacia el centro del puente.',
      action: 'normal'
    },
    {
      title: 'Cortinas de hojitas de sauce llorón',
      instruction:
        'De las ramas superiores bajá varas finas con pares de hojitas alargadas y puntiagudas cayendo con gracia sobre el cielo claro.',
      tip: 'Dejá despejado el centro superior para que entren los rayos dorados del sol.',
      action: 'normal'
    },
    {
      title: 'Vegetación suave del fondo',
      instruction:
        'Terminá el boceto dibujando siluetas muy livianas de los árboles y arbustos lejanos que asoman detrás de las barandas del puente.',
      tip: 'Usá el lápiz apenas apoyado atrás para separar primer plano y fondo.',
      action: 'normal'
    },
    {
      title: 'Tinta en puente, postes y barandas',
      instruction:
        'Con microfibra negra repasá firme el arco inferior, los tablones visibles, los cinco postes con sus cabecitas redondeadas y las barandas curvas.',
      tip: 'Empezá por la baranda delantera y recién después entintá la que queda atrás.',
      action: 'firme'
    },
    {
      title: 'Tinta en flores de loto y nenúfares',
      instruction:
        'Entintá las flores de loto rosadas y blancas, los pimpollos altos y las hojas planas de nenúfar flotando por el lago.',
      tip: 'Usá trazos bien delicados para las nervaduras radiales de cada hoja verde.',
      action: 'firme'
    },
    {
      title: 'Tinta delicada en peces koi',
      instruction:
        'Repasá suavemente la silueta y colas fluidas de los tres pececitos koi evitando marcar líneas duras en los reflejos del agua.',
      tip: 'El reflejo del puente queda mucho más real sin contorno negro.',
      action: 'firme'
    },
    {
      title: 'Tinta en piedras, juncos y ribera izquierda',
      instruction:
        'Entintá las piedras de paso, las rocas musgosas, las hojitas de juncos en primer plano y los arbustitos floridos de la izquierda.',
      tip: 'Variar el grosor de las hojas largas de los juncos les da frescura.',
      action: 'firme'
    },
    {
      title: 'Tinta en el farol de piedra derecho',
      instruction:
        'Repasá firme el farol japonés sobre la ribera derecha, su ventanita cuadrada y las plantas que lo abrazan.',
      tip: 'Dejá limpia la abertura central para llenarla después de luz cálida.',
      action: 'firme'
    },
    {
      title: 'Tinta en troncos y hojas de sauce',
      instruction:
        'Entintá los troncos superiores a ambos costados y todas las ramitas colgantes con sus hojitas alargadas de sauce.',
      tip: 'Trazos livianos en los tallos del sauce mantienen la sensación de movimiento al viento.',
      action: 'firme'
    },
    {
      title: 'Tinta suave en árboles lejanos',
      instruction:
        'Cerrá el entintado sugiriendo apenas la arboleda lejana detrás del puente sin remarcar las nubes luminosas.',
      tip: 'Así la luz dorada del cielo va a envolver todo el parque.',
      action: 'firme'
    },
    {
      title: 'Goma limpia en el lago de lotos',
      instruction:
        'Cuando seque toda la tinta, pasá la goma blanca con delicadeza para limpiar todas las guías celestes y el grafito.',
      tip: '¡Qué composición tan serena, Oli! Tu puente japonés quedó de película.',
      action: 'goma'
    },
    {
      title: 'Cielo dorado y rayos de luz',
      instruction:
        'Pintá el cielo en crema cálido radiante degradando hacia durazno suave arriba y lanzá rayos diagonales claritos desde la parte superior derecha.',
      tip: 'Ese sol tibio baña de magia toda la parte trasera del puente.',
      action: 'color'
    },
    {
      title: 'Arboleda de fondo y sauces verdes',
      instruction:
        'Coloreá la arboleda lejana en verde pastel amarillento y pintá los troncos de los sauces en gris marrón con hojitas verde oliva luminosas.',
      tip: 'Dejar más claritos los árboles lejanos mantiene intacta la luz solar.',
      action: 'color'
    },
    {
      title: 'Puente coral salmón y madera',
      instruction:
        'Pintá las barandas y postes en rojo coral pastel con reflejos crema arriba, la viga arqueada en madera marrón y los tablones en ocre cálido.',
      tip: 'Un coral suave estilo acuarela luce mucho más elegante que un rojo saturado.',
      action: 'color'
    },
    {
      title: 'Agua verde azulada y reflejo del puente',
      instruction:
        'Coloreá el lago en verde azulado suave con zonas claras donde pega la luz y pintá el reflejo ondulado del puente en tonos coral apagados bajo el arco.',
      tip: 'Romper el reflejo con rayitas horizontales hace que el agua parezca viva.',
      action: 'color'
    },
    {
      title: 'Nenúfares, lotos pastel y peces koi',
      instruction:
        'Pintá las hojas de nenúfar en verde salvia, las flores de loto en rosa perla y blanco con centro amarillo y los tres peces en naranja dorado y crema.',
      tip: 'El naranja brillante de los koi resalta al instante sobre el agua fresca.',
      action: 'color'
    },
    {
      title: 'Piedras musgosas, farol y cierre',
      instruction:
        'Terminá pintando las rocas y el caminito en gris musgoso con florcitas suaves, el farol derecho encendido en ámbar y pequeños destellos claros en el estanque.',
      tip: '¡Un rincón de paz absoluta, Oli! Tu lago de lotos quedó verdaderamente mágico.',
      action: 'color'
    }
  ],
  strokes: []
};
