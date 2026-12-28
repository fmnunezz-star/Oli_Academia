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

/** Sección 6: Ropa y Outfits Anime — Lección A6d (30 micro-pasos) */
export const A6D_LESSON: DrawingLesson = {
  id: 'anime-conjunto-patinadora-estelar',
  code: 'A6d',
  levelId: 'nivel-anime-ropa',
  order: 33,
  title: 'Conjunto de Patinadora Estelar',
  subtitle: 'Malla celeste y lavanda con estrellas doradas, falda translúcida en capas y patines blancos con cordones azules',
  emoji: '⛸️',
  category: 'anime-ropa',
  difficulty: 'Intermedio',
  durationMinutes: 22,
  materials: ANIME_MATERIALS,
  ...animeSteps('conjunto-patinadora-estelar'),
  steps: [
    {
      title: 'Eje central y cuello del maniquí',
      instruction:
        'Con lápiz celeste suave trazá el eje vertical en el medio de la hoja y ubicá arriba la perilla y el cuello del maniquí.',
      tip: 'Dejá lugar libre abajo a la derecha porque allí van a descansar los patines de hielo.',
      action: 'suave'
    },
    {
      title: 'Corpiño entallado y escote corazón',
      instruction:
        'Dibujá el trapecio ajustado del corpiño con el escote en forma de corazón y un piquito suave bajando en la cintura.',
      tip: 'Ese corte en "V" en la cintura estiliza muchísimo el traje de patinaje artístico.',
      action: 'suave'
    },
    {
      title: 'Óvalos de las mangas cortas',
      instruction:
        'Sumá dos óvalos pequeñitos y redondos sobre los costados de los hombros para encajar las mangas translúcidas.',
      tip: 'Trazá también dos breteles finitos subiendo desde el escote hacia cada hombro.',
      action: 'suave'
    },
    {
      title: 'Campana cortita de la falda',
      instruction:
        'Desde la cintura abrí una falda cortita bien acampanada y liviana con dos arcos suaves que marcan las dos capas de tul.',
      tip: 'Mantenela más corta y abierta que un vestido de fiesta para que se vea ágil como sobre hielo.',
      action: 'suave'
    },
    {
      title: 'Pedestal y base circular',
      instruction:
        'Bajá el palo vertical desde la falda hasta la base circular del maniquí y marcá la línea ovalada de apoyo.',
      tip: 'Dejá un espacio cómodo al costado derecho para acomodar el par de patines.',
      action: 'suave'
    },
    {
      title: 'Cajas guía de ambos patines',
      instruction:
        'A la derecha de la base trazá dos siluetas en forma de bota inclinada con sus líneas de cuchilla abajo para ubicar los patines.',
      tip: '¡Genial, Oli! Toda la composición con los patines ya está perfectamente equilibrada.',
      action: 'suave'
    },
    {
      title: 'Perilla torneada y hombros',
      instruction:
        'Con lápiz grafito definí la perilla de madera, el cuello de tela del maniquí y el nacimiento de los hombros descubiertos.',
      tip: 'Marcá sutilmente la costura vertical central del maniquí para acompañar la simetría.',
      action: 'normal'
    },
    {
      title: 'Escote corazón con estrellita central',
      instruction:
        'Bocetá el borde en forma de corazón, los breteles finos y la estrella dorada grande en el medio rodeada de estrellitas más chicas.',
      tip: 'Ubicar una estrella más grande en el centro crea un punto focal súper elegante.',
      action: 'normal'
    },
    {
      title: 'Mangas cortas translúcidas',
      instruction:
        'Dibujá ambas mangas abullonadas bien livianas con puños fruncidos y pequeñas onditas delicadas en los extremos.',
      tip: 'Usá curvas suaves y redonditas para que parezcan hechas de gasa brillante.',
      action: 'normal'
    },
    {
      title: 'Corpiño y guirnalda de cintura',
      instruction:
        'Delineá los costados entallados del corpiño, las costuras suaves y la fila de estrellitas doradas siguiendo el pico de la cintura.',
      tip: 'Alterná estrellas chiquitas pegaditas entre sí a lo largo de la curva en "V".',
      action: 'normal'
    },
    {
      title: 'Capa superior translúcida de la falda',
      instruction:
        'Trazá los pliegues suaves de la falda abierta desde la cintura formando ondas livianas en la capa de arriba.',
      tip: 'Hacé que los pliegues se abran como rayos suaves saliendo de las estrellitas.',
      action: 'normal'
    },
    {
      title: 'Segunda capa y destellos flotantes',
      instruction:
        'Completá el ruedo de la segunda capa de gasa ondulando debajo de la primera y sumá dos destellos de cuatro puntas a los costados.',
      tip: 'Esos brillitos flotando cerca de la falda refuerzan el aire mágico estelar.',
      action: 'normal'
    },
    {
      title: 'Pedestal de madera y base',
      instruction:
        'Bocetá el soporte vertical con su aro torneado y la base circular de madera saliendo limpiamente bajo la falda.',
      tip: 'Alineá el palo con la estrella del escote para que toda la figura quede derecha.',
      action: 'normal'
    },
    {
      title: 'Patín trasero con cordones',
      instruction:
        'Dibujá el patín que queda apenas atrás a la izquierda: la bota blanca, la lengüeta, los cordones cruzados con moño, el taco y la cuchilla.',
      tip: 'Mantené las curvas del empeine suaves para que la bota se vea cómoda y firme.',
      action: 'normal'
    },
    {
      title: 'Patín delantero en primer plano',
      instruction:
        'Delante del primero trazá el segundo patín un poquito más adelante y abajo con sus cordones celestes, suela, taco y hoja curva.',
      tip: 'Superponer apenitas los dos patines crea sensación real de profundidad.',
      action: 'normal'
    },
    {
      title: 'Revisión de estrellas y brillos',
      instruction:
        'Repasá en lápiz suave las estrellitas del escote, la cintura y los bordes de los patines para asegurarte de que todo se vea limpio.',
      tip: 'Revisá también la curvatura de ambas cuchillas para que apoyen sobre la misma línea.',
      action: 'normal'
    },
    {
      title: 'Tinta en perilla y cuello',
      instruction:
        'Con microfibra negra repasá firme la perilla de madera, el cuello del maniquí y los hombros despejados.',
      tip: 'Cuidá las líneas delgadas de las costuras interiores para que no pesen.',
      action: 'firme'
    },
    {
      title: 'Tinta en escote y guirnalda de estrellas',
      instruction:
        'Entintá los breteles, el escote corazón y cada estrellita dorada del pecho y de la cintura con mucha precisión.',
      tip: 'Una punta finita te permite cerrar limpias las puntas de las estrellas más chiquitas.',
      action: 'firme'
    },
    {
      title: 'Tinta en mangas translúcidas',
      instruction:
        'Pasá a negro ambas mangas cortas de gasa con sus puñitos fruncidos y los pliegues internos bien delicados.',
      tip: 'Hacé el contorno firme y las rayitas de frunce bien suaves.',
      action: 'firme'
    },
    {
      title: 'Tinta en falda estelar en capas',
      instruction:
        'Repasá los pliegues abiertos y las ondas de las dos capas de la falda, más los pequeños destellos flotantes a ambos lados.',
      tip: 'Mantené trazos fluidos para conservar esa sensación etérea de patinaje.',
      action: 'firme'
    },
    {
      title: 'Tinta en el soporte de madera',
      instruction:
        'Entintá las líneas derechas del palo central y los bordes suaves de la base circular.',
      tip: 'Frená justo antes del borde del patín que pasa por delante de la base.',
      action: 'firme'
    },
    {
      title: 'Tinta en ambos patines blancos',
      instruction:
        'Pasá a microfibra firme las dos botas, los cordones cruzados con sus moños y los detalles del tobillo.',
      tip: 'Respetá cada cruce de cordón para que el patín se vea súper detallado.',
      action: 'firme'
    },
    {
      title: 'Tinta en tacos y cuchillas metálicas',
      instruction:
        'Terminá el entintado definiendo las suelas marrones, los tacos y las cuchillas curvas de metal sobre el piso.',
      tip: 'Dejá un espacio limpio en el centro de las cuchillas para darle brillo plateado.',
      action: 'firme'
    },
    {
      title: 'Goma limpia sobre el conjunto',
      instruction:
        'Cuando la tinta esté completamente seca, pasá la goma blanca por toda la hoja para quitar todas las guías celestes y el grafito.',
      tip: '¡Qué elegancia, Oli! El traje y los patines quedaron listos para brillar en la pista.',
      action: 'goma'
    },
    {
      title: 'Madera cálida y cuello del maniquí',
      instruction:
        'Coloreá la perilla, el palo y la base circular en madera miel cálida y pintá suavemente el cuello en beige claro.',
      tip: 'Dejá un brillo claro vertical en el soporte para redondear la madera.',
      action: 'color'
    },
    {
      title: 'Degradado celeste lavanda del corpiño',
      instruction:
        'Pintá el corpiño y las mangas en degradado celeste bígaro hacia lavanda pastel, dejando chispitas claras de luz.',
      tip: 'Difuminar azul suave con lila pastel logra al instante un efecto mágico de hielo.',
      action: 'color'
    },
    {
      title: 'Falda translúcida en degrade pastel',
      instruction:
        'Coloreá las dos capas de la falda en celeste pastel arriba y lavanda rosado hacia los bordes, reforzando los pliegues internos.',
      tip: 'Pasá el lápiz apenas apoyado en el centro para simular tela translúcida brillante.',
      action: 'color'
    },
    {
      title: 'Estrellas doradas y destellos',
      instruction:
        'Pintá todas las estrellitas del escote, la cintura y los destellos flotantes en amarillo dorado brillante con sombras miel.',
      tip: 'El dorado tibio hace que todo el conjunto frío de celeste y lavanda se ilumine.',
      action: 'color'
    },
    {
      title: 'Patines blancos, cordones y cuchillas',
      instruction:
        'Coloreá las botas en blanco con sombreado suave celeste, los cordones en celeste pastel, las suelas en marrón y las cuchillas en gris plateado.',
      tip: 'Dejá una rayita blanca fina sobre cada cuchilla para que parezcan de acero pulido.',
      action: 'color'
    },
    {
      title: 'Sombra en el piso y toque final',
      instruction:
        'Cerrá pintando la sombra ovalada beige muy suave debajo de la base del maniquí y los patines.',
      tip: '¡Un conjunto digno de medalla de oro, Oli! Parece salido de un show sobre hielo.',
      action: 'color'
    }
  ],
  strokes: []
};
