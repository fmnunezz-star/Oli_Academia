import type { DrawingLesson } from '../../types';

const ANIME_MATERIALS = [
  'Lápiz celeste o HB suave',
  'Lápiz 2B y goma blanca',
  'Microfibra o marcador negro fino',
  'Lápices o marcadores de colores'
];

const SLUG = 'ojo-galaxia';

/** Lección A1h: Ojo Galaxia Cristalino (promovida desde A1-4 · 30 micro-pasos) */
export const A1H_LESSON: DrawingLesson = {
  id: 'anime-ojo-galaxia',
  code: 'A1h',
  levelId: 'nivel-anime-caras',
  order: 33,
  title: 'Ojo Galaxia Cristalino',
  subtitle: 'Ojo anime en primer plano con iris violeta-celeste y estrellitas brillantes',
  emoji: '🌌',
  category: 'anime-caras',
  difficulty: 'Intermedio',
  durationMinutes: 20,
  materials: ANIME_MATERIALS,
  coverImage: `./images/dibujo/anime/${SLUG}-paso-30.webp`,
  stepImages: Array.from({ length: 30 }, (_, i) => `./images/dibujo/anime/${SLUG}-paso-${i + 1}.webp`),
  steps: [
    {
      title: 'Almendra base del ojo',
      instruction:
        'Con lápiz celeste bien suave trazá una almendra grande en el centro de la hoja para definir el tamaño general y la leve inclinación del ojo.',
      tip: 'No aprietes el lápiz: dejá que el extremo derecho suba apenitas más que el izquierdo para dar una mirada expresiva.',
      action: 'suave'
    },
    {
      title: 'Eje vertical y línea de mirada',
      instruction:
        'Cruzá la almendra con un eje vertical derechito al centro y una línea horizontal levemente inclinada que conecte los dos extremos del ojo.',
      tip: 'Esta cruz celeste te va a guiar para que el iris, la pupila y la ceja queden siempre bien equilibrados.',
      action: 'suave'
    },
    {
      title: 'Curvas de párpado superior e inferior',
      instruction:
        'Ajustá dentro de la almendra un arco superior bien redondeado y una curva inferior más abierta y suave para enmarcar la apertura del ojo.',
      tip: 'Fijate que el párpado de arriba sea más curvo y marcado que la base de abajo.',
      action: 'suave'
    },
    {
      title: 'Óvalos del iris y la pupila',
      instruction:
        'Centrado sobre el eje vertical dibujá un óvalo vertical grande para el iris y, justo en el medio, uno más chico para la pupila.',
      tip: 'Que el borde superior del iris quede escondido apenas debajo del arco del párpado hace la mirada súper natural.',
      action: 'suave'
    },
    {
      title: 'Guía del pliegue y la ceja',
      instruction:
        'Arriba del párpado trazá una curva finita para el doble pliegue y, más arriba todavía, dos líneas paralelas arqueadas que encajen la ceja.',
      tip: 'Dejá bastante espacio entre el ojo y la ceja para lograr una expresión tranquila y luminosa.',
      action: 'suave'
    },
    {
      title: 'Ubicación de brillos y estrellas',
      instruction:
        'Marcá con trazo suave el óvalo punteado del brillo grande arriba a la izquierda, un circulito pegado a la pupila y tres crucecitas (+) donde irán las estrellas.',
      tip: '¡Genial, Oli! Ya tenés todo el mapa celeste listo para empezar a bocetar con grafito.',
      action: 'suave'
    },
    {
      title: 'Arco grueso del párpado superior',
      instruction:
        'Con lápiz 2B repasá el arco principal del párpado superior con una banda más ancha en el centro que se afina hacia ambos extremos.',
      tip: 'Pasá varias veces de manera suave hasta lograr un grosor parejo y curvo sin perder fluidez.',
      action: 'normal'
    },
    {
      title: 'Pestañas superiores y colita alada',
      instruction:
        'Sacá desde la banda superior las pestañitas en punta separadas entre sí y alargá hacia la derecha una colita alada bien elegante.',
      tip: 'Curvá cada punta siguiendo el movimiento del párpado, como pequeños pelitos con ritmo.',
      action: 'normal'
    },
    {
      title: 'Curva fina del párpado inferior',
      instruction:
        'Bocetá debajo del iris la línea delgada del párpado inferior, un poquito más cargada en el centro y liviana al abrirse hacia el costado derecho.',
      tip: 'Mantené esta línea mucho más finita que la de arriba para que todo el peso visual quede en las pestañas superiores.',
      action: 'normal'
    },
    {
      title: 'Pestañitas inferiores delicadas',
      instruction:
        'Sumá dos pestañas chiquitas hacia la izquierda y tres pelitos curvos espaciados sobre el lado derecho del párpado inferior.',
      tip: 'Apenas apoyá la punta y soltá rápido hacia afuera para que terminen bien finitas.',
      action: 'normal'
    },
    {
      title: 'Pliegue del párpado doble',
      instruction:
        'Trazá el doble pliegue curvo sobre el lado izquierdo y una rayita sutil acompañando la parte alta del párpado superior.',
      tip: 'Si dejás una pequeña interrupción suave en el medio del trazo se ve muchísimo más liviano y anime.',
      action: 'normal'
    },
    {
      title: 'Contorno circular del iris',
      instruction:
        'Definí en grafito limpio el borde exterior ovalado del iris desde la sombra del párpado superior hasta casi rozar el párpado de abajo.',
      tip: 'Mové la muñeca en un solo giro continuo para que el círculo quede redondito y simétrico.',
      action: 'normal'
    },
    {
      title: 'Óvalo central de la pupila',
      instruction:
        'Dibujá el contorno suave de la pupila en el centro exacto del iris, dejando abierto el espacio donde se cruza con el brillito redondo.',
      tip: 'Revisá que la distancia desde la pupila hasta el borde del iris sea pareja a izquierda y derecha.',
      action: 'normal'
    },
    {
      title: 'Brillos blancos y puntitos de luz',
      instruction:
        'Delineá muy suavecito el gran óvalo de luz arriba a la izquierda, el circulito pegado a la pupila y los dos reflejos chicos apoyados en los bordes del iris.',
      tip: 'Respetar esos espacios limpios desde el boceto te evita pintarlos sin querer más adelante.',
      action: 'normal'
    },
    {
      title: 'Estrellitas de cuatro puntas y destellos',
      instruction:
        'Sobre las crucecitas guía dibujá dos estrellas de cuatro puntas a la derecha, una chiquita abajo a la izquierda y varios circulitos diminutos como polvo estelar.',
      tip: 'Hacé los lados de cada estrella bien curvados hacia adentro para que parezcan destellos cristalinos.',
      action: 'normal'
    },
    {
      title: 'Ceja arqueada pelo por pelo',
      instruction:
        'Completá el boceto trazando la ceja larga y arqueada con rayitas inclinadas finas en el inicio que se afinan en una punta limpia hacia la derecha.',
      tip: '¡Espectacular! Tu ojo galaxia en grafito ya está completo y listo para el entintado.',
      action: 'normal'
    },
    {
      title: 'Párpado y pestañas superiores en tinta',
      instruction:
        'Con microfibra negra repasá con pulso firme el arco grueso superior, todas las puntas de las pestañas y la colita alada de la derecha.',
      tip: 'Girar apenitas la hoja te ayuda muchísimo a sacar curvas largas y puntas filosas.',
      action: 'firme'
    },
    {
      title: 'Párpado y pestañitas inferiores en tinta',
      instruction:
        'Entintá la línea fina del párpado inferior y remarcá con trazos ágiles cada una de las cinco pestañitas de abajo.',
      tip: 'No cargues demasiada tinta en la parte baja así la mirada sigue viéndose dulce y liviana.',
      action: 'firme'
    },
    {
      title: 'Pliegue del párpado en tinta',
      instruction:
        'Pasá suavemente la microfibra por el doble pliegue curvo y la línea finita superior dejando las puntas casi desvanecidas.',
      tip: 'Aflojá la presión al terminar cada rayita para que el trazo respire.',
      action: 'firme'
    },
    {
      title: 'Borde exterior del iris en tinta',
      instruction:
        'Delineá todo el contorno del iris en negro parejo respetando los pequeños huecos circulares de los reflejos laterales.',
      tip: 'Apoyá el costado de la mano sobre la hoja para mantener firme el giro del círculo.',
      action: 'firme'
    },
    {
      title: 'Pupila y brillos en tinta',
      instruction:
        'Repasá con cuidado el óvalo de la pupila, el gran óvalo de brillo, el circulito cercano y los dos reflejos chiquitos del borde.',
      tip: 'Dejá estas líneas internas bien delgaditas para que el color las integre con facilidad.',
      action: 'firme'
    },
    {
      title: 'Estrellas y chispitas galácticas en tinta',
      instruction:
        'Entintá las tres estrellas de cuatro puntas y los circulitos más pequeños flotando dentro del iris con la punta más fina que tengas.',
      tip: 'Un toque rápido y preciso evita que las estrellitas chiquitas se cierren con tinta.',
      action: 'firme'
    },
    {
      title: 'Ceja arqueada en tinta firme',
      instruction:
        'Cerrá el entintado repasando la curva superior e inferior de la ceja y los pelitos diagonales delicados del arranque.',
      tip: '¡Último trazo de tinta! Esperá unos segundos a que seque bien antes de pasar la goma.',
      action: 'firme'
    },
    {
      title: 'Limpieza de guías celestes',
      instruction:
        'Pasá suavemente la goma blanca sobre todo el papel para borrar las guías celestes y restos de grafito, dejando únicamente la tinta limpia.',
      tip: 'Sostené la hoja firme con la otra mano para no arrugar las esquinas al borrar.',
      action: 'goma'
    },
    {
      title: 'Tono durazno de piel y párpado',
      instruction:
        'Difuminá un tono durazno muy suave alrededor de todo el ojo y sumá una sombrita rosada cálida bajo el pliegue del párpado, cuidando que el interior del ojo siga blanco.',
      tip: 'Pintá en círculos bien flojitos hacia afuera para que el color se pierda solo en el papel crema.',
      action: 'color'
    },
    {
      title: 'Sombra suave en la esclerótica',
      instruction:
        'Sombreá en lavanda grisáceo súper tenue justo debajo de las pestañas superiores dentro de la parte blanca del ojo para darle volumen redondeado.',
      tip: 'Dejá el resto de la esclerótica bien limpia: ese contraste ya hace que el ojo parezca húmedo y vivo.',
      action: 'color'
    },
    {
      title: 'Base violeta plana del iris',
      instruction:
        'Aplicá una primera capa pareja de violeta azulado suave en todo el iris, rodeando sin pintar la pupila, los brillos circulares y las tres estrellas.',
      tip: 'Respetar el blanco del papel dentro de los brillos mantiene la luz lo más pura posible.',
      action: 'color'
    },
    {
      title: 'Degradé galaxia violeta, rosa y celeste',
      instruction:
        'Construí el cielo del iris oscureciendo arriba con índigo profundo, sumando nubes rosa lila a los costados y un brillo celeste turquesa bien luminoso abajo.',
      tip: 'Mezclá los tonos de forma gradual sin líneas duras para que el iris parezca de cristal.',
      action: 'color'
    },
    {
      title: 'Pupila profunda y estrellitas brillantes',
      instruction:
        'Oscurecé la pupila con azul violáceo aterciopelado, iluminá las estrellas con un toque amarillo crema y agregá chispitas blancas y puntitos celestes como galaxia.',
      tip: 'El centro oscuro junto a los destellos claros multiplica al instante el efecto mágico del ojo.',
      action: 'color'
    },
    {
      title: 'Ceja, pestañas marrones y brillo final',
      instruction:
        'Suavizá la ceja y las pestañas con marrón chocolate cálido y finas luces que acompañan cada pelito para integrar todo el ojo. ¡Tu ojo galaxia quedó listo!',
      tip: '¡Brillante, Oli! Cambiando el violeta por verde o dorado podés inventar toda una colección de ojos mágicos.',
      action: 'color'
    }
  ],
  strokes: []
};
