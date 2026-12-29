import type { DrawingLesson } from '../../types';

const SLUG = 'princesa-sol';

/** Lección P1k: Princesa del Sol (promovida desde P1-5 · 30 micro-pasos) */
export const P1K_LESSON: DrawingLesson = {
  id: 'cuentos-princesa-sol',
  code: 'P1k',
  levelId: 'nivel-cuentos',
  order: 11,
  title: 'Princesa del Sol',
  subtitle: 'Tiara solar con margaritas, sombrilla de encaje con sol colgante y vestido dorado',
  emoji: '☀️',
  category: 'princesas',
  difficulty: 'Intermedio',
  durationMinutes: 28,
  materials: ['Lápiz suave (HB)', 'Lápiz o fibra marrón', 'Lápices pastel (amarillo sol, miel, verde salvia)', 'Goma'],
  coverImage: `./images/dibujo/cuentos/${SLUG}-paso-30.webp`,
  stepImages: Array.from({ length: 30 }, (_, i) => `./images/dibujo/cuentos/${SLUG}-paso-${i + 1}.webp`),
  steps: [
    {
      title: 'Círculo inclinado de la cabeza',
      instruction:
        'Con lápiz muy suave trazá el círculo grande de la cabeza apenas inclinado hacia la izquierda dejando espacio arriba a la derecha para la sombrilla.',
      tip: 'Pensá desde ahora la composición diagonal para que la sombrilla entre cómoda.',
      action: 'suave'
    },
    {
      title: 'Cruz facial, tiara y margaritas',
      instruction:
        'Marcá la cruz curva dentro del rostro, el arco superior de la tiara solar y dos óvalos chiquitos a los costados para ubicar los ramilletes de margaritas.',
      tip: 'El eje vertical un poquito a la derecha marca su mirada radiante.',
      action: 'suave'
    },
    {
      title: 'Volumen de los rizos dorados',
      instruction:
        'Trazá curvas anchas abriéndose a ambos lados de la cabeza hasta los hombros para reservar el volumen esponjoso de su melena rizada.',
      tip: 'No aprietes el lápiz: después vas a llenar esa guía de rulos libres.',
      action: 'suave'
    },
    {
      title: 'Sombrilla abierta y dije solar',
      instruction:
        'Dibujá arriba a la derecha la cúpula inclinada de la sombrilla, bajá el palo largo en diagonal hasta la mano y sumá un circulito colgando para el dije de sol.',
      tip: 'Incliná la sombrilla hacia la esquina superior derecha para enmarcar el retrato.',
      action: 'suave'
    },
    {
      title: 'Torso y brazos en movimiento',
      instruction:
        'Trazá el corpiño pequeño, el bracito izquierdo bajando para levantar un poquito la falda y el bracito derecho flexionado arriba para sostener el mango.',
      tip: 'Esa doble pose de los brazos le da muchísimo encanto de cuento.',
      action: 'suave'
    },
    {
      title: 'Falda levantada y zapatitos',
      instruction:
        'Abrí la falda bien ancha y más levantada hacia la izquierda, y sumá dos óvalos abajo para los zapatitos dando un pasito alegre.',
      tip: '¡Composición equilibrada! Ahora arrancá el boceto con lápiz normal.',
      action: 'suave'
    },
    {
      title: 'Contorno de mejillas y perlas',
      instruction:
        'Con lápiz normal bocetá las mejillas redonditas, el mentón dulce y el lugar donde asomará cada arito de perla.',
      tip: 'Seguí la ligera inclinación de la cabeza para que la sonrisa se vea natural.',
      action: 'normal'
    },
    {
      title: 'Flequillo liviano partido suave',
      instruction:
        'Dibujá el flequillo cálido sobre la frente con mechoncitos ondulados y puntitas delicadas.',
      tip: 'Abrilo apenas a los lados para dejar ver toda la frente iluminada.',
      action: 'normal'
    },
    {
      title: 'Rizos largos a ambos lados',
      instruction:
        'Bocetá toda la cascada de rizos dorados cayendo en ondas amplias sobre los hombros y alrededor de la cintura.',
      tip: 'Curvá las puntas como resortes flojos para transmitir movimiento.',
      action: 'normal'
    },
    {
      title: 'Tiara de rayos y margaritas',
      instruction:
        'Trazá la base curva de la tiara con puntitas de rayo solar y ubicá los pétalos de las margaritas blancas con hojitas a ambos lados.',
      tip: 'Alternar puntas altas y chiquitas en la tiara recrea un sol naciente.',
      action: 'normal'
    },
    {
      title: 'Cúpula ondeada de la sombrilla',
      instruction:
        'Bocetá la parte superior curva de la sombrilla con sus gajos radiales y el borde inferior ondeado de encaje.',
      tip: 'Todos los gajos nacen desde la puntita superior del palo.',
      action: 'normal'
    },
    {
      title: 'Mango en J y sol colgante',
      instruction:
        'Dibujá el palo largo terminando en un mango curvo en forma de J y agregá la cadenita fina sosteniendo el solcito redondo con sus rayos.',
      tip: 'Colgar el sol vertical hace notar enseguida que pende quietito del encaje.',
      action: 'normal'
    },
    {
      title: 'Corpiño, manguitas y gran moño',
      instruction:
        'Bocetá el escote con puntilla, las manguitas globo fruncidas, el corpiño ajustado y el moño de cinta atado en la cintura con sus lazos largos.',
      tip: 'Incliná las cintas del moño hacia abajo siguiendo la caída del vestido.',
      action: 'normal'
    },
    {
      title: 'Bracitos y manitos en pose',
      instruction:
        'Dibujá la manito izquierda pellizcando con gracia el borde de la falda y la derecha tomando el mango curvo de la sombrilla.',
      tip: 'Curvá los deditos alrededor del mango para que el agarre se vea real.',
      action: 'normal'
    },
    {
      title: 'Vuelo superior de la falda',
      instruction:
        'Bocetá el sobrefaldón abierto al frente y los pliegues dinámicos que se levantan suaves desde la mano izquierda.',
      tip: 'Dejá que las curvas salgan todas desde el punto donde su mano toma la tela.',
      action: 'normal'
    },
    {
      title: 'Volados inferiores y zapatitos',
      instruction:
        'Cerrá el boceto trazando los volados anchos con puntillas en el ruedo y ambos zapatitos dando un pasito alegre debajo del vestido.',
      tip: '¡Boceto terminado! Ahora delineamos todo con trazo firme marrón.',
      action: 'normal'
    },
    {
      title: 'Ojitos dorados bien expresivos',
      instruction:
        'Con lápiz o fibra marrón delineá los ojos grandes con pestañas largas y curvadas, respetando dos brillitos blancos luminosos en cada iris.',
      tip: 'Esos ojos bien abiertos irradian energía de mañana soleada.',
      action: 'firme'
    },
    {
      title: 'Cejas, sonrisa abierta y aritos',
      instruction:
        'Trazá las cejas suaves, la naricita mínima, la sonrisa abierta feliz, el rubor y los dos aritos de perlita junto a los rizos.',
      tip: 'Un circulito mínimo alcanza para que las perlas luzcan súper finas.',
      action: 'firme'
    },
    {
      title: 'Tiara solar y ramilletes de margaritas',
      instruction:
        'Repasá firme la tiara de rayos con sus perlitas y delineá cada margarita y hojita de los costados con la punta bien afilada.',
      tip: 'Separá bien cada pétalo de las margaritas para que queden prolijas.',
      action: 'firme'
    },
    {
      title: 'Rizos sedosos completos',
      instruction:
        'Delineá toda la melena larga agregando líneas interiores fluidas que acompañen el vaivén de cada rizo.',
      tip: 'No cierres todos los trazos internos: dejar aire hace el pelo más brillante.',
      action: 'firme'
    },
    {
      title: 'Sombrilla de encaje y dije de sol',
      instruction:
        'Repasá la cúpula de la sombrilla, sus puntillas ondeadas, el palo, el mango en J y el solcito radiante que cuelga debajo.',
      tip: 'Dibujá los rayos del dije alternando rayitos largos y cortos.',
      action: 'firme'
    },
    {
      title: 'Corpiño, moño de cintura y brazos',
      instruction:
        'Delineá el cuello con puntilla, las manguitas abullonadas, el gran moño de cinta en la cintura y ambas manitos.',
      tip: 'Agregá dos pliegues cortitos desde el nudo del moño para darle volumen.',
      action: 'firme'
    },
    {
      title: 'Vestido con volados y zapatitos',
      instruction:
        'Repasá toda la falda levantada, las capas dobles de volados y puntillas del ruedo y ambos zapatitos con sus tiritas.',
      tip: 'Cuidá la fluidez del movimiento en el costado levantado.',
      action: 'firme'
    },
    {
      title: 'Chispas doradas y goma limpia',
      instruction:
        'Dibujá las estrellitas de cuatro puntas y puntitos flotantes a los costados, y borrá suavemente todas las guías celestes.',
      tip: 'Dejá limpia la sombrilla antes de empezar con el color pastel.',
      action: 'goma'
    },
    {
      title: 'Piel durazno luminosa y rubor',
      instruction:
        'Pintá suave en durazno clarito el rostro, el cuello, ambos brazos y las piernitas, y sumá un rubor rosado cálido en las mejillas.',
      tip: 'Dejá una pizquita de luz en la punta de la nariz y el mentón.',
      action: 'color'
    },
    {
      title: 'Ojos miel dorados y sonrisita',
      instruction:
        'Coloreá los iris en castaño ámbar arriba y miel dorada abajo cuidando los brillos blancos, y pintá la boquita en coral pastel.',
      tip: 'Ese toque ámbar combina hermoso con el brillo solar del dibujo.',
      action: 'color'
    },
    {
      title: 'Melena rubio sol con reflejos',
      instruction:
        'Pintá todos los rizos en rubio dorado suave dejando amplias luces crema sobre la coronilla y las ondas externas.',
      tip: 'Sombreá en miel un poquito debajo de la cara para dar profundidad.',
      action: 'color'
    },
    {
      title: 'Tiara, margaritas y sombrilla crema',
      instruction:
        'Iluminá la tiara solar y el sol colgante en dorado brillante, las margaritas con hojitas verde salvia y la sombrilla en crema manteca con un halo tibio bajo el dije.',
      tip: 'Ese resplandor suave alrededor del solcito le da verdadera magia.',
      action: 'color'
    },
    {
      title: 'Vestido amarillo manteca y moño durazno',
      instruction:
        'Coloreá el corpiño y las capas del vestido en amarillo pastel y crema, y pintá el lazo de la cintura en durazno dorado suave.',
      tip: 'Dejá blancos los encajes de las puntillas para que el vestido respire luz.',
      action: 'color'
    },
    {
      title: 'Zapatitos, destellos y luz solar',
      instruction:
        'Pintá los zapatitos en dorado crema, las estrellitas del fondo en amarillo brillante y sumá una bruma cálida de acuarela alrededor de toda la princesa.',
      tip: '¡Brilla como una mañana de sol, Oli! Te quedó radiante de punta a punta.',
      action: 'color'
    }
  ],
  strokes: []
};
