import type { DrawingLesson } from '../types';

function cuentoSteps(slug: string): { coverImage: string; stepImages: string[] } {
  const base = `./images/dibujo/cuentos/${slug}`;
  return {
    coverImage: `${base}-paso-10.webp`,
    stepImages: Array.from({ length: 10 }, (_, i) => `${base}-paso-${i + 1}.webp`)
  };
}

export const PRINCESS_STORYBOOK_LESSONS: DrawingLesson[] = [
  {
    id: 'cuentos-princesa-estrellas',
    levelId: 'nivel-cuentos',
    order: 1,
    title: 'Princesita de las Estrellas',
    subtitle: 'Tiara dorada, coletas con moñitos, vestido lila y varita mágica',
    emoji: '👑',
    category: 'princesas',
    difficulty: 'Base',
    durationMinutes: 15,
    materials: ['Lápiz suave (HB)', 'Lápiz o fibra marrón', 'Lápices pastel o acuarela', 'Goma'],
    ...cuentoSteps('princesa-estrellas'),
    steps: [
      {
        title: 'Círculo de la cabeza y tiara guía',
        instruction:
          'Con lápiz muy suave hacé el círculo grande de la cabeza, la cruz central, la forma base de la coronita arriba y las marcas de las coletas.',
        tip: 'No aprietes el lápiz: son guías mágicas que después vas a borrar fácil.',
        action: 'suave'
      },
      {
        title: 'Vestido, brazos y varita en guía',
        instruction:
          'Sumá el triángulo acampanado del vestido, los bracitos, los óvalos de las coletas y la rayita diagonal de la varita mágica.',
        tip: 'Hacé la pollera bien amplia para que después entren todos los volados.',
        action: 'suave'
      },
      {
        title: 'Flequillo y contorno del rostro',
        instruction:
          'Bocetá el flequillo en mechones suaves sobre la frente y la curva redondita de las mejillas.',
        tip: 'Dejá el pelo apenas más ancho que el círculo guía para que se vea esponjoso.',
        action: 'normal'
      },
      {
        title: 'Tiara, coletas y estrella de la varita',
        instruction:
          'Dibujá el contorno de la tiara, las dos coletas con sus puntitas suaves y la estrella de cinco puntas en la varita.',
        tip: 'Curvá suavemente las puntas de las coletas hacia afuera.',
        action: 'normal'
      },
      {
        title: 'Manguitas globo y cintura del vestido',
        instruction:
          'Bocetá las manguitas globo con elástico, el corpiño del vestido y las manitos sosteniendo la varita.',
        tip: 'Unas rayitas cortas en los bordes de las mangas simulan el frunce de tela.',
        action: 'normal'
      },
      {
        title: 'Pollera acampanada completa a lápiz',
        instruction:
          'Terminá el boceto trazando el vuelo amplio de la falda con ondas suaves en el ruedo inferior.',
        tip: 'Revisá que los dos lados del vestido queden equilibrados.',
        action: 'normal'
      },
      {
        title: 'Ojitos brillantes, sonrisa y tiara fina',
        instruction:
          'Pasá a trazo firme los ojos grandes con dos brillitos blancos, la sonrisa feliz, los rizos de la tiara, los moñitos y estrellitas.',
        tip: 'Dejar dos puntitos blancos en cada ojo le da toda la chispa de cuento.',
        action: 'firme'
      },
      {
        title: 'Moño grande, volados y goma limpia',
        instruction:
          'Delineá el moño grande en la cintura, las capas de volados y puntillas del vestido y borrá todas las guías celestes.',
        tip: 'Dibujá los volados como ondas chiquitas siguiendo la curva del ruedo.',
        action: 'firme'
      },
      {
        title: 'Color pastel en cabello, tiara y varita',
        instruction:
          'Pintá suave el cabello en durazno pastel dejando brillitos de papel blanco, la tiara y la varita en dorado y los moñitos en rosa.',
        tip: 'Pintá en capas muy suaves para lograr efecto de acuarela de cuento.',
        action: 'color'
      },
      {
        title: 'Vestido lila y rosa con brillo mágico',
        instruction:
          'Coloreá el vestido combinando lila y rosa pastel, sombreá suave debajo del moño y sumá destellos tibios alrededor.',
        tip: '¡Una princesita de cuento lista para tu galería!',
        action: 'color'
      }
    ],
    strokes: []
  },
  {
    id: 'cuentos-gatito-corona',
    levelId: 'nivel-cuentos',
    order: 2,
    title: 'Gatito con Corona Real',
    subtitle: 'Michi esponjoso en almohadón rosa con corona dorada y moño de seda',
    emoji: '🐱',
    category: 'princesas',
    difficulty: 'Base',
    durationMinutes: 14,
    materials: ['Lápiz suave (HB)', 'Lápiz o fibra marrón', 'Lápices pastel (lila, rosa, dorado)', 'Goma'],
    ...cuentoSteps('gatito-corona'),
    steps: [
      {
        title: 'Cabecita inclinada, orejas y corona guía',
        instruction:
          'Trazá muy suave el círculo de la cabeza con su cruz inclinada, dos triángulos para las orejas y el espacio para la coronita.',
        tip: 'Inclinar un poquito la cruz hace que el gatito se vea curioso y tierno.',
        action: 'suave'
      },
      {
        title: 'Cuerpito, cola y almohadón real',
        instruction:
          'Sumá el óvalo del cuerpo sentado, la curva de la cola esponjosa y un óvalo ancho abajo para el almohadón.',
        tip: 'Hacé el almohadón bien mullido y más ancho que el cuerpito.',
        action: 'suave'
      },
      {
        title: 'Carita tierna y contornos suaves',
        instruction:
          'Bocetá las mejillas esponjosas con pelitos cortos y la ubicación de los ojitos grandes.',
        tip: 'Usá trazos curvos cortitos para sugerir pelito suave.',
        action: 'normal'
      },
      {
        title: 'Coronita real, orejas y moño de seda',
        instruction:
          'Dibujá la corona apoyada entre las orejas, los pelitos internos y el moño grande en el cuello.',
        tip: 'Agrandar las lazadas del moño le da aire elegante de palacio.',
        action: 'normal'
      },
      {
        title: 'Patitas apoyadas y almohadón',
        instruction:
          'Bocetá el pecho esponjoso, las dos patitas delanteras apoyadas cómodas y el borde del almohadón con sus borlas.',
        tip: 'Dejá que las patitas se hundan apenitas en la curva del almohadón.',
        action: 'normal'
      },
      {
        title: 'Cola esponjosa y detalles de cuento',
        instruction:
          'Completá el boceto con la cola mullida levantada y las arruguitas suaves en los bordes del almohadón.',
        tip: 'Revisá la silueta general antes de delinear.',
        action: 'normal'
      },
      {
        title: 'Ojos estrellados, bigotes y corona',
        instruction:
          'Delineá firme los ojitos redondos llenos de brillo, la naricita y sonrisa, los bigotes finitos, la corona y el moño.',
        tip: 'Dejá siempre dos circulitos blancos adentro de cada ojo.',
        action: 'firme'
      },
      {
        title: 'Almohadón, florcita y goma limpia',
        instruction:
          'Repasá el cuerpo, la cola, las borlas del almohadón, la florcita y las estrellitas. Borrá las guías celestes.',
        tip: 'Mantené las líneas del pelito livianas y prolijas.',
        action: 'firme'
      },
      {
        title: 'Acuarela lila y corona dorada',
        instruction:
          'Pintá manchitas lila muy suaves en la frente y orejas, los ojos brillantes, la corona en oro cálido y el moño rosa pastel.',
        tip: 'Dejá el centro de la carita en blanco papel para más dulzura.',
        action: 'color'
      },
      {
        title: 'Almohadón rosa y halo mágico',
        instruction:
          'Coloreá el almohadón en rosa pastel con sombras suaves, las borlas doradas, la colita lila y un resplandor tibio alrededor.',
        tip: '¡Un michi real digno de cuento de hadas!',
        action: 'color'
      }
    ],
    strokes: []
  },
  {
    id: 'cuentos-castillo-nubes',
    levelId: 'nivel-cuentos',
    order: 3,
    title: 'Castillo de Nubes y Luna',
    subtitle: 'Torres encantadas en las nubes, vitrales y luna creciente soñadora',
    emoji: '🏰',
    category: 'princesas',
    difficulty: 'Base',
    durationMinutes: 16,
    materials: ['Lápiz suave (HB)', 'Lápiz o fibra marrón', 'Lápices pastel o acuarela', 'Goma'],
    ...cuentoSteps('castillo-nubes'),
    steps: [
      {
        title: 'Torre central más alta y eje',
        instruction:
          'Con lápiz suave dibujá el rectángulo central alto y su techo triangular puntiagudo como corazón del castillo.',
        tip: 'Que la torre del medio sea la más alta le da silueta clásica de palacio.',
        action: 'suave'
      },
      {
        title: 'Torres laterales, nubes y luna',
        instruction:
          'Sumá los rectángulos y techos de las torres a los costados, el arco de la puerta, los círculos base de las nubes abajo y la luna arriba.',
        tip: 'Hacé círculos de distintos tamaños para que las nubes queden esponjosas.',
        action: 'suave'
      },
      {
        title: 'Torre principal y banderín',
        instruction:
          'Bocetá el contorno firme de la torre central, sus ventanitas en arco y el banderín flameando en la punta.',
        tip: 'Hacé ondear todos los banderines hacia el mismo lado como si soplara la brisa.',
        action: 'normal'
      },
      {
        title: 'Torres laterales y techos cónicos',
        instruction:
          'Dibujá los techos puntiagudos y banderines de las torres laterales con sus pequeños balcones.',
        tip: 'Curvá apenas la base de cada techo para que parezca redondo.',
        action: 'normal'
      },
      {
        title: 'Muros, almenas y puerta en arco',
        instruction:
          'Agregá las almenas cuadraditas arriba de los muros y el gran marco en arco de la puerta real.',
        tip: 'Dejá espacios parejos entre cada almena.',
        action: 'normal'
      },
      {
        title: 'Nubes algodonosas y luna creciente',
        instruction:
          'Uní los círculos inferiores en nubes mullidas y delineá suave la curva de la luna creciente arriba a la derecha.',
        tip: 'Curvas amplias y redondas hacen que las nubes parezcan de algodón.',
        action: 'normal'
      },
      {
        title: 'Vitrales, detalles de torres y banderines',
        instruction:
          'Delineá firme las torres, las rayitas de los vitrales en cada ventana y tres o cuatro ladrillitos sueltos por pared.',
        tip: 'Poner solo unos pocos ladrillos sueltos queda mucho más delicado.',
        action: 'firme'
      },
      {
        title: 'Puerta con corazón, luna dormida y goma',
        instruction:
          'Terminá de delinear la puerta de madera con su corazoncito, las nubes, la carita dormida en la luna y las estrellas. Borrá las guías.',
        tip: 'Alterná estrellitas de cuatro puntas y puntitos brillantes en el cielo.',
        action: 'firme'
      },
      {
        title: 'Techos lila y rosa, vitrales y luna dorada',
        instruction:
          'Pintá los techos combinando lila y rosa pastel, las paredes en crema tibio, los vitrales en arcoíris suave y la luna en amarillo dorado.',
        tip: 'Oscurecé un poquito debajo de cada techo para dar volumen.',
        action: 'color'
      },
      {
        title: 'Nubes de atardecer y cielo pastel',
        instruction:
          'Coloreá las nubes mezclando rosa algodón, celeste y lavanda muy suaves, y sumá el brillo tibio alrededor de las estrellas.',
        tip: '¡Un castillo mágico entre las nubes!',
        action: 'color'
      }
    ],
    strokes: []
  },
  {
    id: 'cuentos-hada-flores',
    levelId: 'nivel-cuentos',
    order: 4,
    title: 'Hada de las Flores',
    subtitle: 'Alitas de mariposa tornasoladas, corona floral y vestido de pétalos',
    emoji: '🦋',
    category: 'princesas',
    difficulty: 'Intermedio',
    durationMinutes: 16,
    materials: ['Lápiz suave (HB)', 'Lápiz o fibra marrón', 'Lápices pastel (menta, lila, rosa)', 'Goma'],
    ...cuentoSteps('hada-flores'),
    steps: [
      {
        title: 'Círculo de cabeza y corona guía',
        instruction:
          'Trazá muy suave el círculo de la cabeza con su cruz y un arco liviano arriba para ubicar la corona de flores.',
        tip: 'Mantené el trazo liviano para borrar fácil después.',
        action: 'suave'
      },
      {
        title: 'Alas de mariposa, manos y vestido',
        instruction:
          'Sumá dos gotas grandes atrás para las alas de mariposa, las manitos juntas al frente y el vestido acampanado.',
        tip: 'Las alas son más anchas arriba que abajo, igual que una mariposa real.',
        action: 'suave'
      },
      {
        title: 'Carita dulce y flequillo suave',
        instruction:
          'Bocetá el contorno tierno de la carita y el flequillo liviano cayendo sobre la frente.',
        tip: 'Hacé el flequillo con mechones curvos y delicados.',
        action: 'normal'
      },
      {
        title: 'Pelo ondulado y corona floral base',
        instruction:
          'Dibujá el pelo cortito con ondas en las puntas y las formas redondas de las flores más grandes en la corona.',
        tip: 'Primero ubicá las flores grandes y después completá con hojitas.',
        action: 'normal'
      },
      {
        title: 'Alas onduladas, breteles y manos',
        instruction:
          'Bocetá los bordes ondulados de las alas, los voladitos de los hombros y las manitos ahuecadas sosteniendo una flor.',
        tip: 'Dejá las manos abiertas con delicadeza debajo de la flor mágica.',
        action: 'normal'
      },
      {
        title: 'Pollera de pétalos en capas',
        instruction:
          'Completá el boceto trazando los pétalos grandes y suaves que forman la pollera del vestido de hada.',
        tip: 'Superponer pétalos crea un efecto súper mágico y liviano.',
        action: 'normal'
      },
      {
        title: 'Ojitos dulces y corona llena de flores',
        instruction:
          'Delineá firme los ojitos brillantes, la sonrisa dulce, cada florcita y hoja de la corona y los mechones del pelo.',
        tip: 'Agregá pequeños puntitos en el centro de cada flor.',
        action: 'firme'
      },
      {
        title: 'Venitas en alas, flor mágica y goma',
        instruction:
          'Repasá las alas con sus venitas finas, los pétalos del vestido y la flor brillando en sus manos. Borrá las guías celestes.',
        tip: 'Dibujá las venitas de las alas muy suavecitas para que parezcan translúcidas.',
        action: 'firme'
      },
      {
        title: 'Cabello durazno y corona de jardín',
        instruction:
          'Pintá el pelo en durazno pastel con reflejos claros, los ojos dulces y las flores de la corona en rosa, lila y amarillo con hojas menta.',
        tip: 'Alternar colores pastel en la corona la hace brillar.',
        action: 'color'
      },
      {
        title: 'Vestido de pétalos y alas tornasoladas',
        instruction:
          'Coloreá el vestido en verde menta, lila y rosa, las alas en arcoíris clarito dejando brillos blancos y un aura dorada en la flor de sus manos.',
        tip: '¡Parece que la flor de sus manos brilla de verdad!',
        action: 'color'
      }
    ],
    strokes: []
  },
  {
    id: 'cuentos-unicornio-cuento',
    levelId: 'nivel-cuentos',
    order: 5,
    title: 'Unicornio de Cuento',
    subtitle: 'Unicornio bebé saltando con crin pastel, cuerno dorado y collar de flores',
    emoji: '🦄',
    category: 'princesas',
    difficulty: 'Intermedio',
    durationMinutes: 16,
    materials: ['Lápiz suave (HB)', 'Lápiz o fibra marrón', 'Lápices pastel arcoíris y dorado', 'Goma'],
    ...cuentoSteps('unicornio-cuento'),
    steps: [
      {
        title: 'Cabeza redondita, orejas y cuerno',
        instruction:
          'Dibujá suave el círculo de la cabeza, el triángulo puntiagudo del cuerno al centro y dos triangulitos para las orejas.',
        tip: 'Un hocico bien redondito le da aire tierno de unicornio bebé.',
        action: 'suave'
      },
      {
        title: 'Cuerpo saltando, patitas y cola en S',
        instruction:
          'Agregá el óvalo del cuerpo, las cuatro patitas en pose de saltito feliz y una curva larga en S para la cola.',
        tip: 'Doblar las patitas delanteras hacia arriba lo hace parecer flotando.',
        action: 'suave'
      },
      {
        title: 'Hocico dulce y contorno de la cara',
        instruction:
          'Bocetá el contorno tierno del hocico, la boquita sonriente y el lugar de los ojos enormes.',
        tip: 'Mantené las curvas bien suaves y redondeadas.',
        action: 'normal'
      },
      {
        title: 'Crin ondulada, orejas y cuerno',
        instruction:
          'Dibujá los mechones grandes y rizados de la melena cayendo sobre la frente y el cuello, las orejas y el cuerno.',
        tip: 'Dibujá la crin en mechones grandes en forma de S antes de sumar detalles.',
        action: 'normal'
      },
      {
        title: 'Cuerpo y patitas con pezuñas',
        instruction:
          'Bocetá el lomo curvo, las patitas saltando con pelito suave arriba de cada pezuña y las flores base en el cuello.',
        tip: 'Hacé las pezuñitas pequeñas y redonditas.',
        action: 'normal'
      },
      {
        title: 'Cola larga con rulitos en las puntas',
        instruction:
          'Completá el boceto trazando los mechones largos y ondulados de la cola terminados en rulitos alegres.',
        tip: 'Repetí el mismo ritmo de ondas de la crin en la cola.',
        action: 'normal'
      },
      {
        title: 'Ojos estrellados, espiral y guirnalda',
        instruction:
          'Delineá firme los ojos enormes con pestañas y brillitos, las rayas en espiral del cuerno y las florcitas del cuello.',
        tip: 'Las rayitas diagonales en el cuerno crean el efecto espiral enseguida.',
        action: 'firme'
      },
      {
        title: 'Delineado completo, estrellas y goma',
        instruction:
          'Repasá el cuerpo, la melena, la cola rizada, las pezuñas y las estrellitas flotando. Borrá las guías celestes.',
        tip: 'Dejá limpias las curvas del cuerpo para que se vea perlado.',
        action: 'firme'
      },
      {
        title: 'Crin arcoíris pastel y cuerno dorado',
        instruction:
          'Pintá mechones intercalados de la crin en lila, rosa chicle y amarillo manteca, el cuerno dorado brillante y rubor rosado en la mejilla.',
        tip: 'Combinar tres tonos pastel distintos en la melena queda mágico.',
        action: 'color'
      },
      {
        title: 'Cuerpo perlado, cola arcoíris y oro',
        instruction:
          'Pintá la cola con los mismos colores pastel, las pezuñas doradas y dejá el cuerpo casi blanco con una sombrita lila muy suave.',
        tip: '¡Tu unicornio parece saltar directo desde un arcoíris!',
        action: 'color'
      }
    ],
    strokes: []
  },
  {
    id: 'cuentos-princesa-gatito',
    levelId: 'nivel-cuentos',
    order: 6,
    title: 'Princesita y su Gatito',
    subtitle: 'El dibujo favorito del cuaderno: princesita abrazando a su michi junto a una estrella',
    emoji: '💖',
    category: 'princesas',
    difficulty: 'Intermedio',
    durationMinutes: 18,
    materials: ['Lápiz suave (HB)', 'Lápiz o fibra marrón', 'Lápices pastel o acuarela', 'Goma'],
    ...cuentoSteps('princesa-gatito'),
    steps: [
      {
        title: 'Círculo guía del gatito a la izquierda',
        instruction:
          'Con lápiz suave trazá a la izquierda la cabecita, orejas y cuerpito sentado del gatito listo para recibir un abrazo.',
        tip: 'Dejá espacio al centro-derecha para la princesita y la estrella.',
        action: 'suave'
      },
      {
        title: 'Princesita sentada y estrella mágica',
        instruction:
          'Sumá el círculo grande de la princesita con sus coletas, su cuerpo sentado abrazando al michi y la estrella grande a la derecha.',
        tip: 'Que el brazo de la princesita toque el círculo del gatito hace el abrazo súper real.',
        action: 'suave'
      },
      {
        title: 'Carita tierna del gatito',
        instruction:
          'Bocetá las mejillas esponjosas, orejas y expresión dulce del gatito mirando con alegría.',
        tip: 'Pelitos cortitos en las mejillas lo hacen ver mullido.',
        action: 'normal'
      },
      {
        title: 'Gatito completo con colita levantada',
        instruction:
          'Dibujá el cuerpito, las patitas y la cola curva del gatito acurrucado junto a su amiga.',
        tip: 'Mantené las curvas suaves y cerraditas.',
        action: 'normal'
      },
      {
        title: 'Cabello, coletas y corona de la princesita',
        instruction:
          'Bocetá el flequillo, las dos coletas con moñitos, la tiara con corazón y el rostro feliz de la princesita.',
        tip: 'Incliná apenas su carita hacia el gatito.',
        action: 'normal'
      },
      {
        title: 'Vestido, abrazo y estrella del piso',
        instruction:
          'Completá el boceto con las manitos abrazando suave al michi, los pliegues del vestido, el zapatito y la estrella de cinco puntas.',
        tip: 'Cuidá que las manitos abracen con delicadeza el lomo del gatito.',
        action: 'normal'
      },
      {
        title: 'Delineado del gatito con bigotes',
        instruction:
          'Pasá a trazo firme los ojos brillantes, bigotes, patitas y cola del gatito junto con sus brillitos.',
        tip: 'Hacé que los ojos del michi miren felices hacia adelante.',
        action: 'firme'
      },
      {
        title: 'Princesita completa, estrella y goma',
        instruction:
          'Delineá la princesita entera, sus moños, volados, la estrella mágica y las estrellitas flotantes. Borrá las guías celestes.',
        tip: 'Repasá con delicadeza los volados del vestido y el corazón de la tiara.',
        action: 'firme'
      },
      {
        title: 'Acuarela crema para el gatito',
        instruction:
          'Pintá suave al gatito en tonos cremita y manchitas durazno/lila con rubor rosado en las mejillas.',
        tip: 'Dejá el pecho y las patitas bien claritas.',
        action: 'color'
      },
      {
        title: 'Vestido pastel y resplandor de estrella',
        instruction:
          'Coloreá a la princesita en rosa, lila y durazno, pintá la estrella del piso en amarillo dorado y sumá un resplandor tibio de cuento.',
        tip: '¡Una obra preciosa llena de amistad!',
        action: 'color'
      }
    ],
    strokes: []
  }
];
