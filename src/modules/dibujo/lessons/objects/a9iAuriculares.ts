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

/** Sección 9: Accesorios y Objetos Cute — Lección A9i (30 micro-pasos) */
export const A9I_LESSON: DrawingLesson = {
  id: 'anime-auriculares-orejas-gato',
  code: 'A9i',
  levelId: 'nivel-anime-objetos',
  order: 68,
  title: 'Auriculares con Orejas de Gato',
  subtitle: 'Auriculares crema y rosa pastel con orejitas kawaii, moño lateral y corazón lavanda brillante',
  emoji: '🎧',
  category: 'anime-objetos',
  difficulty: 'Intermedio',
  durationMinutes: 18,
  materials: ANIME_MATERIALS,
  ...animeSteps('auriculares-orejas-gato'),
  steps: [
    {
      title: 'Arco principal de la vincha',
      instruction:
        'Con lápiz celeste suave trazá un arco en forma de herradura apenas inclinado en vista tres cuartos para ubicar la vincha acolchada.',
      tip: 'Hacer el arco derecho un poquito más corto sugiere que los auriculares giran hacia la derecha.',
      action: 'suave'
    },
    {
      title: 'Triángulos guía de orejas de gato',
      instruction:
        'Sobre la parte alta del arco dibujá dos triángulos de puntas redondeadas acompañando la curvatura de la vincha.',
      tip: 'La oreja izquierda se ve más abierta hacia el frente y la derecha apenas de perfil.',
      action: 'suave'
    },
    {
      title: 'Óvalos de ambos auriculares',
      instruction:
        'En los extremos bajos de la herradura ubicá dos óvalos grandes inclinados: el izquierdo muestra su tapa exterior y el derecho mira hacia nosotros.',
      tip: 'Inclinar ambos óvalos siguiendo un mismo ángulo evita que se vean desalineados.',
      action: 'suave'
    },
    {
      title: 'Volumen de las almohadillas',
      instruction:
        'Sumá el segundo óvalo interno detrás del auricular izquierdo y el hueco ovalado al centro del derecho para indicar el grosor mullido.',
      tip: 'Esa profundidad doble transforma círculos planos en auriculares reales.',
      action: 'suave'
    },
    {
      title: 'Óvalos del moño y corazón luminoso',
      instruction:
        'Marcá un óvalo chiquito sobre la bisagra izquierda para el moño rosado y un corazón inclinado sobre la cara exterior del auricular izquierdo.',
      tip: 'Encajar el corazón siguiendo la perspectiva del óvalo lo hace ver pegado a la carcasa.',
      action: 'suave'
    },
    {
      title: 'Anillos dorados y sombra flotante',
      instruction:
        'Completá las guías celestes con las marquitas de los anillos dorados en la vincha y el óvalo achatado abajo para la sombra flotante.',
      tip: '¡Genial, Oli! Dejá aire entre los auriculares y la sombra para dar efecto de levitación.',
      action: 'suave'
    },
    {
      title: 'Vincha acolchada y unión metálica',
      instruction:
        'Con lápiz grafito delineá la banda superior curva con su grosor interno acolchado y los dos anillos dorados inclinados donde se deslizan los costados.',
      tip: 'Mantené las curvas paralelas a lo largo de la vincha para que luzca cómoda y firme.',
      action: 'normal'
    },
    {
      title: 'Orejitas de gato redondeadas',
      instruction:
        'Bocetá ambas orejas sobre la vincha con puntas suaves, su borde externo gruesito y el triángulo hundido del interior.',
      tip: 'Dejar un pelito mínimo o curva blandita en la base las integra naturalmente a la banda.',
      action: 'normal'
    },
    {
      title: 'Brazos y bisagras laterales',
      instruction:
        'Bajá los tramos lisos de ambos brazos desde los anillos metálicos hasta los pequeños ejes redondos de cada bisagra.',
      tip: 'Agregar una rayita fina de unión en el brazo derecho suma detalle tecnológico realista.',
      action: 'normal'
    },
    {
      title: 'Moño rosado sobre la bisagra izquierda',
      instruction:
        'Sobre el costado izquierdo bocetá el moño con su nudo central, dos lazadas plisadas y las dos cintas cortitas cortadas en "V" hacia abajo.',
      tip: 'Dejá que el moño se apoye justo delante de la unión con el auricular.',
      action: 'normal'
    },
    {
      title: 'Carcasa exterior y botoncitos',
      instruction:
        'Delineá la carcasa ovalada del auricular izquierdo con su anillo dorado perimetral y los dos botoncitos chiquitos en el borde inferior.',
      tip: 'Un solo óvalo paralelo por dentro arma al instante el marco elegante.',
      action: 'normal'
    },
    {
      title: 'Corazón luminoso lateral',
      instruction:
        'En el centro de la tapa izquierda trazá el corazón suave inclinado con una doble línea delgadita que simula un aro de luz.',
      tip: 'Hacé las puntas redondeadas y acompañá la inclinación de la carcasa.',
      action: 'normal'
    },
    {
      title: 'Almohadilla izquierda mullida',
      instruction:
        'Detrás de la carcasa izquierda bocetá la espuma redondeada de la almohadilla con cortas rayitas curvas de frunce en el borde.',
      tip: 'Esas arruguitas suaves hacen que parezca súper acolchadita.',
      action: 'normal'
    },
    {
      title: 'Almohadilla derecha en vista frontal',
      instruction:
        'En el auricular derecho dibujá la dona ovalada bien gordita con su hueco interior oscuro, la tela de adentro y arruguitas delicadas en los pliegues.',
      tip: 'Dibujar la parte de atrás de la carcasa asomando a la derecha completa el volumen 3D.',
      action: 'normal'
    },
    {
      title: 'Destellos flotantes',
      instruction:
        'Sumá un destello de cuatro puntas a la izquierda junto al brazo y dos destellitos arriba a la derecha cerca de la oreja.',
      tip: 'Los destellos equilibran toda la composición y resaltan el estilo gamer cute.',
      action: 'normal'
    },
    {
      title: 'Revisión de perspectiva',
      instruction:
        'Verificá que el eje entre ambos auriculares sea parejo y que el corazón acompañe la curva del plato antes de entintar.',
      tip: '¡Qué auriculares tan lindos! Ya estás lista para pasar a tinta negra.',
      action: 'normal'
    },
    {
      title: 'Tinta en orejas y vincha',
      instruction:
        'Con microfibra negra firme entintá ambas orejitas con su interior triangular, el arco acolchado de la vincha y los dos anillos metálicos.',
      tip: 'Mové la muñeca en un solo trazo largo para que la curva superior salga sedosa.',
      action: 'firme'
    },
    {
      title: 'Tinta en brazos y bisagras',
      instruction:
        'Repasá en negro limpio ambos brazos laterales y las pequeñas articulaciones donde se sujetan los auriculares.',
      tip: 'Alivianá apenitas la presión en las líneas finas internas de las bisagras.',
      action: 'firme'
    },
    {
      title: 'Tinta en el moño rosado',
      instruction:
        'Entintá el nudo, las lazadas, los pliegues internos y las dos puntitas en "V" del moño sujeto al lado izquierdo.',
      tip: 'Pasar primero el moño mantiene impecables las líneas que pasan por detrás.',
      action: 'firme'
    },
    {
      title: 'Tinta en carcasa izquierda y botones',
      instruction:
        'Repasá la carcasa ovalada izquierda, su anillo perimetral y los botoncitos laterales con cuidado (dejando bien suave el corazón luminoso).',
      tip: 'Trazar el corazón muy delicado ayuda a que después brille como luz neón.',
      action: 'firme'
    },
    {
      title: 'Tinta en almohadilla izquierda',
      instruction:
        'Pasá a negro firme el contorno gordito de la espuma izquierda agregando rayitas livianas para los frunces del cuero.',
      tip: 'No hace falta marcar demasiados pliegues: unos poquitos bien ubicados alcanzan.',
      action: 'firme'
    },
    {
      title: 'Tinta en auricular derecho completo',
      instruction:
        'Entintá la almohadilla ovalada derecha, la curva profunda del hueco central y la parte visible de su carcasa exterior.',
      tip: 'Asegurate de que el borde interno sea más fino que el contorno de afuera.',
      action: 'firme'
    },
    {
      title: 'Tinta en destellos y ajustes',
      instruction:
        'Terminá el entintado pasando con suavidad los tres destellos de cuatro puntas que flotan alrededor.',
      tip: '¡Impecable, Oli! Tu lineart quedó súper prolijo y moderno.',
      action: 'firme'
    },
    {
      title: 'Goma limpia sobre toda la hoja',
      instruction:
        'Esperá a que seque la microfibra y borrá con calma todas las guías celestes y el grafito sobrante.',
      tip: '¡Qué claridad! Ya está todo listo para los tonos pastel.',
      action: 'goma'
    },
    {
      title: 'Crema marfil en vincha y carcasas',
      instruction:
        'Coloreá la vincha exterior, las orejitas externas y ambas carcasas en crema marfil cálido con sombritas beige en los bordes curvos.',
      tip: 'Dejar franjas claras arriba de la vincha le da brillo plástico suave.',
      action: 'color'
    },
    {
      title: 'Rosa pastel en orejas y brazos',
      instruction:
        'Pintá el interior de ambas orejas de gato, el forro interno de la vincha y los tramos inferiores de los brazos en rosa pastel suave.',
      tip: 'Reforzá un poquito la sombra en la unión junto a la bisagra.',
      action: 'color'
    },
    {
      title: 'Almohadillas mullidas en rosa tierno',
      instruction:
        'Coloreá ambas almohadillas en rosa pastel, aplicando un rosa más tibio adentro del hueco derecho y cerca de las costuras para dar efecto mullido.',
      tip: 'Dejar el lomo de la dona clarito hace que se vea súper blanda.',
      action: 'color'
    },
    {
      title: 'Moño rosado y detalles dorados',
      instruction:
        'Pintá el moño en rosa pastel con sombreado en los pliegues, y coloreá ambos anillos de la vincha y el aro de la carcasa en amarillo dorado suave.',
      tip: 'Esos toques dorados elevan el diseño al estilo princesa gamer.',
      action: 'color'
    },
    {
      title: 'Corazón lavanda brillante y destellos',
      instruction:
        'Delineá el corazón de la tapa en lavanda lila luminoso dejando su centro bien blanco para simular luz LED, y pintá los destellos en dorado clarito.',
      tip: 'Difuminar apenas un halo lila alrededor del corazón crea el efecto brillante real.',
      action: 'color'
    },
    {
      title: 'Sombra en el piso y toque final',
      instruction:
        'Cerrá pintando la sombra ovalada beige suave bien separada abajo para que tus auriculares parezcan flotar.',
      tip: '¡Qué auriculares tan geniales, Oli! Con orejitas de gato y luz corazón quedan épicos.',
      action: 'color'
    }
  ],
  strokes: []
};
