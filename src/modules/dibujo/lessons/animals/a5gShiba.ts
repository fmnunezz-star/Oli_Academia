import type { DrawingLesson } from '../../types';

const SHIBA_MATERIALS = [
  'Lápiz celeste o HB suave',
  'Lápiz 2B y goma blanca',
  'Microfibra o marcador negro fino',
  'Lápices o marcadores de colores'
];

function shibaStepImages(slug: string): { coverImage: string; stepImages: string[] } {
  const base = `./images/dibujo/anime/${slug}`;
  return {
    coverImage: `${base}-paso-30.webp`,
    stepImages: Array.from({ length: 30 }, (_, i) => `${base}-paso-${i + 1}.webp`)
  };
}

/** Lección A5g: Cachorrito Shiba Feliz (30 micro-pasos progresivos) */
export const A5G_LESSON: DrawingLesson = {
  id: 'anime-shiba-feliz',
  code: 'A5g',
  levelId: 'nivel-anime-animales',
  order: 22,
  title: 'Cachorrito Shiba Feliz',
  subtitle:
    'Perrito Shiba sentado súper tierno con mejillas rosadas, pañoleta roja y cola enrulada',
  emoji: '🐶',
  category: 'anime-animales',
  difficulty: 'Base',
  durationMinutes: 20,
  materials: SHIBA_MATERIALS,
  ...shibaStepImages('shiba-feliz'),
  strokes: [],
  steps: [
    // Fase 1: Guías (6 pasos · suave)
    {
      title: 'Óvalo ancho de la cabeza',
      instruction:
        'Con lápiz celeste suave trazá un óvalo ancho y apenas inclinado hacia la derecha para ubicar la carita regordeta del Shiba.',
      tip: 'No aprietes el lápiz: esa inclinación chiquita ya le da una postura alegre y curiosa desde el arranque.',
      action: 'suave'
    },
    {
      title: 'Cruz central inclinada y línea de ojos',
      instruction:
        'Dibujá una línea vertical curva acompañando el eje de la cabeza y cruzala con una línea horizontal suavemente inclinada para alinear la mirada.',
      tip: 'Fijate que las dos líneas sigan la inclinación del óvalo para que la cara se sienta natural y pareja.',
      action: 'suave'
    },
    {
      title: 'Triángulos de orejas y óvalos de ojos',
      instruction:
        'Sumá dos triángulos puntiagudos arriba de la cabeza para las orejas y marcá dos óvalos redondos apoyados sobre la línea de los ojos.',
      tip: 'Dejá un espacio cómodo entre las dos orejas para que se luzca la frente redondeada del cachorrito.',
      action: 'suave'
    },
    {
      title: 'Óvalo redondeado del cuerpo sentado',
      instruction:
        'Debajo de la cabeza trazá un óvalo gordito y algo inclinado que encaje el pecho, la panza y la cadera del perrito sentado.',
      tip: 'Hacé el cuerpo apenas más angosto que las mejillas esponjosas para mantener esa proporción kawaii.',
      action: 'suave'
    },
    {
      title: 'Guía de la pañoleta y su nudo',
      instruction:
        'Marcá una "V" suave alrededor del cuello para el frente de la pañoleta y un circulito con dos cintas cortas a la derecha para el nudo.',
      tip: 'Curvá el borde superior de la pañoleta siguiendo la redondez del cuello para que parezca envuelta de verdad.',
      action: 'suave'
    },
    {
      title: 'Óvalos de las patitas y espiral de la cola',
      instruction:
        'Completá las guías celestes con dos óvalos grandes al frente y dos más chicos a los lados para las patitas, más una curva en espiral para la cola derecha.',
      tip: '¡Genial, Oli! Ya tenés toda la estructura celeste armada para empezar a darle vida al boceto.',
      action: 'suave'
    },

    // Fase 2: Boceto (10 pasos · normal)
    {
      title: 'Ojos grandes y brillantes',
      instruction:
        'Con lápiz grafito bocetá ambos ojos redondos con párpados superiores oscuros, iris grandes y dos brillitos blancos circulares en cada mirada.',
      tip: 'Dejá los reflejos bien despejados dentro del ojo: son los que le dan esa chispa tierna de anime.',
      action: 'normal'
    },
    {
      title: 'Cejitas, nariz, sonrisa y rubor',
      instruction:
        'Dibujá los dos ovalitos de las cejas, la naricita redondeada en el centro, la boquita abierta con lengua y cuatro rayitas diagonales de rubor en cada mejilla.',
      tip: 'Curvá bien los extremos de la boca hacia arriba para que la sonrisa se sienta sincera y juguetona.',
      action: 'normal'
    },
    {
      title: 'Orejas puntiagudas con mechoncitos',
      instruction:
        'Delineá las dos orejas de puntas redondeadas, marcá su borde interno y sumá tres pequeños piquitos de pelaje esponjoso adentro de cada una.',
      tip: 'Redondear un poquito las puntas de las orejas hace que el cachorrito se vea mucho más suave.',
      action: 'normal'
    },
    {
      title: 'Contorno esponjoso de la cabeza',
      instruction:
        'Trazá la frente entre las orejas, las mejillas mullidas con piquitos de pelo a los costados y las dos líneas curvas que separan la zona crema del hocico.',
      tip: 'Dejá que las mejillas salgan apenas hacia afuera de tu óvalo celeste para lograr esa carita apretable.',
      action: 'normal'
    },
    {
      title: 'Pañoleta delantera con sus pliegues',
      instruction:
        'Bocetá el triángulo caído de la pañoleta debajo del mentón, uniendo ambos lados en la punta inferior y sumando dos arrugas curvas de tela.',
      tip: 'Un par de pliegues suaves alcanzan para que el género se note flojo y con movimiento.',
      action: 'normal'
    },
    {
      title: 'Nudo y puntas de la pañoleta',
      instruction:
        'Completá el costado derecho de la pañoleta dibujando el nudito apretado y las dos puntitas abiertas que se asoman detrás de la mejilla.',
      tip: 'Hacé una cinta mirando un poquito hacia arriba y otra hacia abajo para dar un toque dinámico.',
      action: 'normal'
    },
    {
      title: 'Pecho mullido y torso sentado',
      instruction:
        'Trazá los hombros suaves, la curva del lomo y varios mechoncitos cortos en forma de "W" cayendo sobre el pecho debajo de la pañoleta.',
      tip: 'Usá trazos cortitos y livianos en el pecho para transmitir ese pelaje esponjoso típico de los Shiba.',
      action: 'normal'
    },
    {
      title: 'Patitas delanteras con deditos',
      instruction:
        'Bajá las dos patitas delanteras firmes desde el pecho hasta la base, redondeá sus apoyos y dibujá dos rayitas curvas en cada pie para separar los deditos.',
      tip: 'Apoyá la patita delantera derecha un poquito más abajo que la izquierda para respetar la perspectiva.',
      action: 'normal'
    },
    {
      title: 'Patitas traseras apoyadas',
      instruction:
        'Agregá la patita trasera izquierda asomando al costado y el muslo redondeado con la patita trasera derecha doblada junto al frente.',
      tip: 'Fijate cómo el apoyo curvo de las cuatro patas deja sentir que el cachorrito está sentado bien cómodo.',
      action: 'normal'
    },
    {
      title: 'Cola esponjosa enrulada',
      instruction:
        'Dibujá la cola característica del Shiba saliendo por la derecha y enrulándose hacia adentro con mechones suaves todo alrededor del borde.',
      tip: 'Terminá el rulito interno con una curva limpia para que se entienda la vuelta completa del pelo.',
      action: 'normal'
    },

    // Fase 3: Tinta y goma (7 firme + 1 goma)
    {
      title: 'Ojos brillantes pasados a tinta',
      instruction:
        'Con la microfibra negra repasá ambos ojos con trazo seguro, rellenando el iris oscuro y cuidando no tapar ninguno de los brillitos blancos.',
      tip: 'Girá un poquito la hoja si te resulta más cómodo lograr curvas limpias alrededor de la pupila.',
      action: 'firme'
    },
    {
      title: 'Cejas, nariz, sonrisa y rubor en tinta',
      instruction:
        'Entintá las cejitas con línea finita, la nariz oscura dejando una curvita de luz arriba, la boca feliz con su lengua y las rayitas de rubor bien livianas.',
      tip: 'En las rayitas de rubor apoyá la punta apenas rozando el papel para que queden delicadas.',
      action: 'firme'
    },
    {
      title: 'Contorno de cabeza y orejas en tinta',
      instruction:
        'Pasá a tinta firme el contorno completo de ambas orejas con sus mechoncitos internos, la coronilla, las mejillas peludas y la separación curva del hocico.',
      tip: 'Usá un solo trazo continuo en la curvatura de la mejilla para que el dibujo se vea prolijo y profesional.',
      action: 'firme'
    },
    {
      title: 'Pañoleta completa y nudo en tinta',
      instruction:
        'Repasá en negro todo el contorno de la pañoleta, los pliegues diagonales del frente, el nudito lateral y sus dos puntas al viento.',
      tip: 'Marcá un poquito más el borde inferior de la pañoleta para separarla con claridad del pecho peludo.',
      action: 'firme'
    },
    {
      title: 'Pecho mullido y cuerpo en tinta',
      instruction:
        'Delineá los hombros, el lomo curvo, los mechoncitos suaves del pecho y el borde inferior de la pancita entre las dos patitas delanteras.',
      tip: 'Mantené las líneas interiores de pelo un toque más finas que el borde externo del cuerpo.',
      action: 'firme'
    },
    {
      title: 'Cuatro patitas y deditos en tinta',
      instruction:
        'Entintá con firmeza las dos patas delanteras, las dos traseras asomadas y las líneas cortitas que marcan cada dedito apoyado en el suelo.',
      tip: 'Redondeá bien las bases de cada dedo para que el peso del cachorrito se vea tierno y estable.',
      action: 'firme'
    },
    {
      title: 'Cola enrulada pasada a tinta',
      instruction:
        'Completá el entintado repasando todo el contorno esponjoso de la cola enrulada y la curvita del remolino interior.',
      tip: '¡Impecable! Esperá unos segundos a que seque bien la tinta antes de agarrar la goma.',
      action: 'firme'
    },
    {
      title: 'Limpieza total de líneas guía',
      instruction:
        'Con la goma blanca borrá suavemente todas las líneas celestes y restos de grafito hasta que el Shiba quede súper limpio en tinta negra sobre papel crema.',
      tip: 'Sostené la hoja con la otra mano mientras borrás para no doblar el papel en los bordes.',
      action: 'goma'
    },

    // Fase 4: Color (6 pasos · color)
    {
      title: 'Ojos oscuros, nariz, boquita y lengua',
      instruction:
        'Pintá los iris con marrón oscuro arriba y un tono miel abajo, la nariz en chocolate cálido dejando su brillo, el interior de la boca oscuro y la lengua rosadita.',
      tip: 'Ese degrade chiquito dentro del ojo lo llena al instante de dulzura y profundidad.',
      action: 'color'
    },
    {
      title: 'Mejillas, cejas, pecho, patitas y rubor',
      instruction:
        'Rellená con crema cálido las mejillas, el hocico, las dos cejitas, el pecho mullido y las puntas de las patitas; luego sumá rubor durazno suave sobre cada mejilla.',
      tip: 'Difuminá el rubor de adentro hacia afuera muy despacito para que se funda sobre el crema.',
      action: 'color'
    },
    {
      title: 'Base plana dorada del pelaje Shiba',
      instruction:
        'Aplicá una capa pareja de amarillo dorado cálido en la frente, los costados de la cara, la parte externa de las orejas, las patitas superiores y la cola.',
      tip: 'Pintá respetando el contorno de la pañoleta y dejando el interior de las orejas todavía sin pintar.',
      action: 'color'
    },
    {
      title: 'Sombras del pelaje e interior de orejas',
      instruction:
        'Sumá sombras tostadas suaves debajo de la pañoleta, en el muslo, los pliegues internos y el rulo de la cola; completá las orejas con rosa tierno y pelito crema.',
      tip: 'Dejar un toque de luz más clarita en la frente y la puntita de la cola le da volumen al pelaje.',
      action: 'color'
    },
    {
      title: 'Pañoleta roja con pliegues y nudo',
      instruction:
        'Pintá toda la pañoleta, el nudo y sus dos puntitas en rojo coral vibrante, oscureciendo apenas debajo del mentón y junto a las arrugas de la tela.',
      tip: 'El contraste entre el rojo coral y el dorado del pelo hace que la carita se robe toda la atención.',
      action: 'color'
    },
    {
      title: 'Sombra suave en el suelo y terminado final',
      instruction:
        'Agregá un óvalo de sombra beige muy suave debajo de las cuatro patitas y revisá los últimos brillitos para dejar terminado tu Cachorrito Shiba Feliz.',
      tip: '¡Felicitaciones, Oli! Te quedó un Shiba súper alegre y expresivo, listo para sumar a tu galería.',
      action: 'color'
    }
  ]
};
