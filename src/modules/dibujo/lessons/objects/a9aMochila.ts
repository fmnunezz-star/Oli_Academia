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

/** Sección 9: Accesorios y Objetos Cute — Lección A9a (30 micro-pasos) */
export const A9A_LESSON: DrawingLesson = {
  id: 'anime-mochila-escolar-llavero',
  code: 'A9a',
  levelId: 'nivel-anime-objetos',
  order: 60,
  title: 'Mochila Escolar con Llavero',
  subtitle: 'Mochila celeste y crema con cierres dorados, moño durazno, estrella y llavero de conejito',
  emoji: '🎒',
  category: 'anime-objetos',
  difficulty: 'Base',
  durationMinutes: 18,
  materials: ANIME_MATERIALS,
  ...animeSteps('mochila-escolar-llavero'),
  steps: [
    {
      title: 'Arco principal del cuerpo',
      instruction:
        'Con lápiz celeste bien suave trazá el contorno redondeado tipo arco de la mochila y una línea vertical central apenas inclinada para guiar la vista tres cuartos.',
      tip: 'No aprietes el lápiz: ensanchar apenitas la base hace que la mochila se vea firme y mullida.',
      action: 'suave'
    },
    {
      title: 'Manija superior y fuelle lateral',
      instruction:
        'Dibujá el arquito de la manija arriba y sumá el óvalo lateral derecho que marca el volumen y el grosor del fuelle.',
      tip: 'Esa curva extra a la derecha le da perspectiva 3D al instante.',
      action: 'suave'
    },
    {
      title: 'Panel frontal y cierre curvo',
      instruction:
        'Trazá el arco interno que separa el frente color crema de los costados celestes y la curva paralela del cierre principal arriba.',
      tip: 'Mantené una distancia pareja entre ambos arcos para que la costura luzca prolija.',
      action: 'suave'
    },
    {
      title: 'Caja guía del bolsillo frontal',
      instruction:
        'En la mitad inferior dibujá un rectángulo de esquinas bien redondeadas para encajar el bolsillo delantero y una rayita horizontal para su cierre.',
      tip: 'Dejá que el bolsillo siga la leve inclinación del frente de la mochila.',
      action: 'suave'
    },
    {
      title: 'Óvalos del moño, estrella y conejito',
      instruction:
        'Ubicá un círculo chiquito a la izquierda para la estrella del cierre, un óvalo arriba a la derecha del bolsillo para el moño y dos óvalos abajo para el llavero de conejito.',
      tip: 'Encajar cada accesorio primero te asegura que nada se encime ni quede apretado.',
      action: 'suave'
    },
    {
      title: 'Tira trasera, bolsillos y sombra',
      instruction:
        'Completá las guías celestes con la cinta curva de la correa derecha, los dos bolsillos laterales chiquitos y el óvalo suave de apoyo abajo.',
      tip: '¡Genial, Oli! Ya tenés toda la estructura geométrica lista para bocetar con grafito.',
      action: 'suave'
    },
    {
      title: 'Contorno principal y manija superior',
      instruction:
        'Con lápiz grafito delineá la forma redondeada general de la mochila y la manija curva de tela que sobresale arriba.',
      tip: 'Hacé el borde de la base apenitas curvo para que la mochila se sienta apoyada con volumen.',
      action: 'normal'
    },
    {
      title: 'Panel crema y cierre de arriba',
      instruction:
        'Bocetá el arco liso del frente crema, la franja celeste que lo rodea y los dientitos finos del cierre principal cruzando por arriba.',
      tip: 'Sugerir los dientitos del cierre con rayitas cortitas y parejas queda súper limpio.',
      action: 'normal'
    },
    {
      title: 'Doble tirador del cierre derecho',
      instruction:
        'Sobre el costado derecho del cierre grande dibujá las dos chapitas alargadas de los tiradores colgando una junto a la otra.',
      tip: 'Inclinarlos un poquito hacia afuera les da sensación de peso real.',
      action: 'normal'
    },
    {
      title: 'Bolsillos laterales izquierdo y derecho',
      instruction:
        'Trazá el bolsillo fino que asoma a la izquierda y el bolsillo más amplio a la derecha con su costura superior curva y un pequeño pliegue.',
      tip: 'Un solo pliegue curvo abajo del bolsillo lateral alcanza para transmitir que es de tela blanda.',
      action: 'normal'
    },
    {
      title: 'Correa derecha con hebilla',
      instruction:
        'Dibujá la correa acolchada saliendo detrás del costado derecho, la costurita en cruz cerca de la base y la cintita beige que baja desde la hebilla.',
      tip: 'Afilá apenas la curva al llegar a la hebilla para acompañar el giro de la mochila.',
      action: 'normal'
    },
    {
      title: 'Bolsillo delantero y cierre horizontal',
      instruction:
        'Definí el rectángulo acolchado del bolsillo frontal con sus esquinas redondeadas, las costuras de los costados y el cierre horizontal con dientitos.',
      tip: 'Hacé la tapa superior del bolsillo apenas abombada para que se vea con espacio adentro.',
      action: 'normal'
    },
    {
      title: 'Tirador con estrella de cinco puntas',
      instruction:
        'En el lado izquierdo del cierre delantero dibujá el tirador metálico y la estrellita de cinco puntas redondeadas colgando de su argolla.',
      tip: 'Redondear un poquito las puntas de la estrella le da el toque kawaii perfecto.',
      action: 'normal'
    },
    {
      title: 'Moño durazno sobre el bolsillo',
      instruction:
        'Sobre el borde derecho del cierre delantero bocetá el moño con su nudo chiquito, dos lazadas plisadas y las dos cintas cortas con muesca.',
      tip: 'Marcá una rayita corta dentro de cada lazada para sugerir el pliegue suave de la tela.',
      action: 'normal'
    },
    {
      title: 'Llavero de conejito y cadenita',
      instruction:
        'Bajá los eslabones finitos desde el moño y dibujá el peluche de conejito: orejas caídas, carita tierna con ojitos y naricita, cuerpito gordito, patitas y colita.',
      tip: 'Dejá las líneas del conejito bien suaves y redondeadas para que parezca súper esponjoso.',
      action: 'normal'
    },
    {
      title: 'Destellos arriba y óvalo del piso',
      instruction:
        'Cerrá el boceto sumando los dos destellos de cuatro puntas arriba a la izquierda y ubicando la sombra ovalada debajo de la mochila.',
      tip: '¡Súper prolijo! Revisá la proporción entre el moño, la estrella y el conejito antes de entintar.',
      action: 'normal'
    },
    {
      title: 'Tinta en contorno y manija',
      instruction:
        'Con microfibra negra firme repasá el perfil externo de la mochila, la manija superior y el borde liso del frente crema.',
      tip: 'Girar apenitas la hoja te ayuda a lograr un arco superior continuo y sin quiebres.',
      action: 'firme'
    },
    {
      title: 'Tinta en cierre grande y tiradores',
      instruction:
        'Entintá las líneas del cierre superior, los dientitos delicados y los dos tiradores metálicos del costado derecho.',
      tip: 'Alivianá la presión en los dientitos del cierre para que no queden más gruesos que el contorno.',
      action: 'firme'
    },
    {
      title: 'Tinta en bolsillos y correa derecha',
      instruction:
        'Pasá a negro firme ambos bolsillos laterales, la correa curva de la espalda, la costurita inferior y la hebilla con su cinta.',
      tip: 'Cuidá los empalmes donde la correa pasa por detrás del bolsillo lateral.',
      action: 'firme'
    },
    {
      title: 'Tinta en bolsillo frontal y cierre',
      instruction:
        'Repasá el contorno acolchado del bolsillo delantero, las líneas sutiles de costura lateral y el cierre horizontal.',
      tip: 'Saltá con cuidado la parte del bolsillo que queda tapada detrás del conejito y el moño.',
      action: 'firme'
    },
    {
      title: 'Tinta en estrella y moño',
      instruction:
        'Entintá la estrellita colgando del tirador izquierdo y todo el moño durazno con sus pliegues y puntas en "V".',
      tip: 'Hacé los pliegues internos del moño bien finitos para que se note la tela liviana.',
      action: 'firme'
    },
    {
      title: 'Tinta en cadenita y conejito',
      instruction:
        'Definí con cuidado los eslabones de la cadenita y el contorno mullido del conejito, sus ojitos, la boquita chiquita y sus orejas caídas.',
      tip: 'Asegurate de que el trazo en la cara del conejito sea delicado para mantener su expresión dulce.',
      action: 'firme'
    },
    {
      title: 'Tinta en destellos y detalles finales',
      instruction:
        'Completá el entintado con los dos destellos flotantes arriba a la izquierda y repasando cualquier curva cortada de la base.',
      tip: 'Mantené las puntas de cada estrella brillosa bien finitas y nítidas.',
      action: 'firme'
    },
    {
      title: 'Goma limpia sobre toda la hoja',
      instruction:
        'Esperá a que seque bien la microfibra y borrá suavemente todas las guías celestes y los restos de grafito.',
      tip: 'Sostené la hoja cerca del bolsillo para no doblarla mientras limpiás la cadenita del llavero.',
      action: 'goma'
    },
    {
      title: 'Celeste pastel en cuerpo y bolsillos',
      instruction:
        'Coloreá en celeste pastel las franjas exteriores, el bolsillo frontal, ambos bolsillos laterales y la correa derecha, sumando sombritas suaves abajo.',
      tip: 'Dejá un bordecito iluminado cerca del cierre para que la tela parezca acolchada.',
      action: 'color'
    },
    {
      title: 'Crema marfil en frente y manija',
      instruction:
        'Pintá el gran panel delantero, la manija superior y la cintita de la hebilla en tono crema muy suave con sombreado beige en el borde derecho.',
      tip: 'Un reflejo blanco ovalado arriba a la izquierda del frente le da un brillo re lindo.',
      action: 'color'
    },
    {
      title: 'Dorado en cierres, estrella y destellos',
      instruction:
        'Aplicá amarillo dorado cálido en los dientes de ambos cierres, los tiradores, la hebilla, la estrellita colgante y los dos destellos de arriba.',
      tip: 'Dejar un puntito claro arriba de la estrella hace que se vea metálica y brillante.',
      action: 'color'
    },
    {
      title: 'Moño durazno y mejillas rosadas',
      instruction:
        'Coloreá el moño en rosa durazno suave con sombras un poco más cálidas en el nudo y las arrugas, y sumá un rubor muy tierno en las mejillas del conejito.',
      tip: 'Pasá el lápiz apenas apoyado en el centro de las lazadas para dar volumen.',
      action: 'color'
    },
    {
      title: 'Sombras tiernas del llavero conejito',
      instruction:
        'Dale volumen al conejito blanco con sombras crema y gris rosado muy suavecito debajo de las orejas, en la pancita y en la colita.',
      tip: 'Dejar casi toda la carita limpia en blanco lo hace resaltar enseguida sobre el bolsillo celeste.',
      action: 'color'
    },
    {
      title: 'Sombra en el piso y toque final',
      instruction:
        'Cerrá pintando la sombra ovalada beige clarito debajo de la mochila (sin borde negro) para que quede bien apoyada.',
      tip: '¡Quedó preciosa, Oli! Con ese llavero de conejito dan ganas de llevarla al cole mañana mismo.',
      action: 'color'
    }
  ],
  strokes: []
};
