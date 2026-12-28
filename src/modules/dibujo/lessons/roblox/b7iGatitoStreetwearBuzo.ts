import type { DrawingLesson } from '../../types';

const ROBLOX_BOY_MATERIALS = [
  'Lápiz celeste o HB suave',
  'Lápiz 2B y goma blanca',
  'Microfibra o marcador negro fino',
  'Lápices o marcadores de colores'
];

const SLUG = 'chico-gatito-streetwear-buzo';

/** Lección B7i: Gatito Streetwear con Buzo (30 micro-pasos) */
export const B7I_LESSON: DrawingLesson = {
  id: 'roblox-chico-gatito-streetwear-buzo',
  code: 'B7i',
  levelId: 'nivel-roblox-chicos',
  order: 68,
  title: 'Gatito Streetwear con Buzo',
  subtitle: 'Avatar masculino Roblox con capucha de orejas de gato, parche de patita, joggers y manos en pose garrita',
  emoji: '🐱',
  category: 'roblox-chicos',
  difficulty: 'Intermedio',
  durationMinutes: 24,
  materials: ROBLOX_BOY_MATERIALS,
  coverImage: `./images/dibujo/roblox/${SLUG}-paso-30.webp`,
  stepImages: Array.from({ length: 30 }, (_, i) => `./images/dibujo/roblox/${SLUG}-paso-${i + 1}.webp`),
  steps: [
    {
      title: 'Bloque guía de la cabeza',
      instruction:
        'Trazá con lápiz celeste un rectángulo redondeado suave para la cabeza dentro de la abertura que después abrazará la capucha.',
      tip: 'Dejá bastante margen arriba para las dos orejas de gato mullidas.',
      action: 'suave'
    },
    {
      title: 'Eje vertical y flequillo interno',
      instruction:
        'Marcá la vertical guía del rostro y dibujá un óvalo chato arriba para calcular el flequillo castaño que se asoma desde la capucha.',
      tip: 'Asegurate de que el cabello no tape la futura línea de los ojos.',
      action: 'suave'
    },
    {
      title: 'Capucha amplia y orejas de gato',
      instruction:
        'Rodeá la cabeza con una gran elipse para la capucha crema y coroná los costados superiores con dos triángulos suaves redondeados para las orejas de gato.',
      tip: 'Separar bien las orejas en los laterales deja un perfil re tierno y equilibrado.',
      action: 'suave'
    },
    {
      title: 'Buzo ancho y brazos en garrita',
      instruction:
        'Armá la caja mullida del hoodie streetwear, levantá el brazo izquierdo hacia arriba y doblá el derecho hacia el frente rematando ambos en círculos para las manos en C.',
      tip: 'Esa pose con las manitos dobladas hacia adelante recuerda unas patitas de gato juguetonas.',
      action: 'suave'
    },
    {
      title: 'Piernas holgadas del jogger',
      instruction:
        'Bajá dos trapecios gruesos separados desde la pretina del buzo para plantear el pantalón cargo oscuro.',
      tip: 'El calce ancho en las pantorrillas contrasta genial con los puños cerrados.',
      action: 'suave'
    },
    {
      title: 'Zapatillas y sombra elíptica',
      instruction:
        'Agregá dos óvalos firmes abajo para las zapatillas streetwear y trazá por debajo la elipse suave de sombra en el piso.',
      tip: 'La puntera izquierda gira apenas hacia afuera para acompañar el ánimo divertido.',
      action: 'suave'
    },
    {
      title: 'Ojos verde esmeralda y sonrisa gatuna',
      instruction:
        'Con grafito definí las mejillas suaves, dos ojos grandes brillantes con reflejos blancos, cejas finas y una boquita chiquita en forma de w tierna.',
      tip: 'Esa curvita doble chiquita en la boca transforma al toque la cara en un gatito simpático.',
      action: 'normal'
    },
    {
      title: 'Flequillo castaño en capas',
      instruction:
        'Dibujá los mechones despeinados cayendo sobre la frente y asomando a ambos costados dentro del marco acolchado de la capucha.',
      tip: 'Dejá que algunos mechones rocen suavemente el borde interno de la capucha.',
      action: 'normal'
    },
    {
      title: 'Orejas peluditas de la capucha',
      instruction:
        'Definí el grosor acolchado de ambas orejas de gato, las curvas triangulares interiores y dos o tres pelitos suaves dentro de cada una.',
      tip: 'Un par de líneas zig-zag mínimas ya transmiten la textura mullida del peluche.',
      action: 'normal'
    },
    {
      title: 'Volumen envolvente de la capucha',
      instruction:
        'Completá el doble contorno esponjoso alrededor de la cara, los pliegues suaves sobre los hombros y la sombra del borde donde nace el cuello.',
      tip: 'Hacé el contorno exterior bien curvo para que la tela parezca gruesa y abrigada.',
      action: 'normal'
    },
    {
      title: 'Buzo crema, cordones y parche patita',
      instruction:
        'Armá el bolsillo canguro delantero, la cintura acanalada, los dos cordones terminados en dijes con forma de patita y el parche de huella de gato en el pecho derecho.',
      tip: 'Esas tres patitas chiquitas repiten el motivo del personaje con mucha coherencia.',
      action: 'normal'
    },
    {
      title: 'Brazo izquierdo y mano levantada',
      instruction:
        'Bocetá la manga izquierda lavanda arrugada en el codo, el puño ancho y la manito clásica Roblox en C mirando hacia arriba y adentro.',
      tip: 'Mostrar la cavidad de la C en tres dimensiones vuelve el gesto súper dinámico.',
      action: 'normal'
    },
    {
      title: 'Brazo derecho en pose garrita',
      instruction:
        'Completá la manga derecha doblada hacia el frente con su puño acanalado y la segunda mano en C adelantada frente al borde del buzo.',
      tip: 'Interrumpí el contorno del bolsillo canguro justo detrás de la mano derecha.',
      action: 'normal'
    },
    {
      title: 'Pierna izquierda del jogger cargo',
      instruction:
        'Definí el bolsillo lateral diagonal, el bolsillo cargo con tapita en la cadera, las arrugas anchas de la rodilla y el puño acanalado en el tobillo.',
      tip: 'Apilá dos curvitas suaves encima del puño para simular el elástico ajustado.',
      action: 'normal'
    },
    {
      title: 'Pierna derecha del jogger cargo',
      instruction:
        'Trazá la pierna derecha con su bolsillo lateral con solapa, el tiro central, los quiebres suaves de tela y el puño inferior lavanda.',
      tip: 'Mantené ambas rodillas bien alineadas para preservar la solidez Roblox.',
      action: 'normal'
    },
    {
      title: 'Zapatillas streetwear con paneles',
      instruction:
        'Cerrá la base con dos zapatillas anchas de puntera redonda, suela gruesa marcada, bandas laterales y dos tiras de cordones en cada empeine.',
      tip: 'Apoyá las suelas bien derechas dentro de la elipse guía del suelo.',
      action: 'normal'
    },
    {
      title: 'Entintado de la carita gatuna',
      instruction:
        'Con microfibra negra pasá en limpio las mejillas, los ojos grandes brillantes, las cejas cortas y la boquita en forma de w.',
      tip: 'Dejá libre el brillo redondeado de cada ojo para que el verde esmeralda resalte.',
      action: 'firme'
    },
    {
      title: 'Entintado de pelo y capucha felina',
      instruction:
        'Remarcá el flequillo despeinado, el borde grueso de la capucha, las dos orejas de gato y los pelitos chiquitos dentro de cada oreja.',
      tip: 'Variá apenas el grosor del contorno exterior para resaltar la suavidad del buzo.',
      action: 'firme'
    },
    {
      title: 'Entintado del buzo y las patitas',
      instruction:
        'Entintá el bolsillo canguro, la cintura rayada, los dos cordones con sus patitas colgantes y el parche redondo de huella en el pecho.',
      tip: 'Trabajá despacio en las almohadillas diminutas de las patitas para que queden parejas.',
      action: 'firme'
    },
    {
      title: 'Entintado del brazo y garrita izquierda',
      instruction:
        'Definí en tinta la manga izquierda arrugada, el puño y el volumen 3D de la mano en C levantada.',
      tip: 'Usá trazos lisos en los bordes redondeados de los deditos bloqueados.',
      action: 'firme'
    },
    {
      title: 'Entintado del brazo derecho',
      instruction:
        'Pasá en limpio la manga derecha flexionada, el puño lavanda y la mano en C colocada al frente del torso.',
      tip: 'Asegurate de que el contorno de la mano interrumpa limpio la tela del buzo detrás.',
      action: 'firme'
    },
    {
      title: 'Entintado de los joggers oscuros',
      instruction:
        'Remarcá ambas piernas del cargo jogger, las costuras de los bolsillos, los pliegues amplios sobre los puños y el elástico del tobillo.',
      tip: 'Dejá el centro de los muslos aireado para sombrearlo suave después.',
      action: 'firme'
    },
    {
      title: 'Entintado final de las zapatillas',
      instruction:
        'Entintá ambas zapatillas streetwear con sus paneles curvos, cordones y suelas firmes antes de limpiar todo el lápiz.',
      tip: 'Esperá unos segundos a que seque la tinta para evitar manchas con la goma.',
      action: 'firme'
    },
    {
      title: 'Limpieza total de guías',
      instruction:
        'Borrá suavemente con la goma blanca todas las guías celestes y el grafito sobrante hasta dejar el dibujo impecable sobre papel crema.',
      tip: 'Revisá el interior de las orejas para que el rosa pastel quede después bien puro.',
      action: 'goma'
    },
    {
      title: 'Piel durazno y ojos esmeralda',
      instruction:
        'Pintá la cara y el cuello en durazno pastel, aplicá rubor suave en las mejillas y degradá los iris en verde salvia esmeralda con brillos blancos.',
      tip: 'El verde suave de la mirada contrasta increíble con el lila de las mangas.',
      action: 'color'
    },
    {
      title: 'Pelo moca y capucha crema y rosa',
      instruction:
        'Coloreá el flequillo en castaño moca con luces cálidas, pintá el interior peludo de las orejas en rosa pastel y dejá la capucha crema con sombra gris cálida.',
      tip: 'Reforzá la sombra dentro de la capucha para que el cabello parezca bien metido adentro.',
      action: 'color'
    },
    {
      title: 'Buzo crema, mangas lila y manos',
      instruction:
        'Rellená las mangas, puños, cintura y dijes de patita en lavanda polvoriento, pintá la huella del pecho en rosa bebé, dejá crema el cuerpo y durazno en las manos.',
      tip: 'Las sombras suaves bajo los cordones y el bolsillo canguro dan profundidad al buzo.',
      action: 'color'
    },
    {
      title: 'Joggers carbón con puños lavanda',
      instruction:
        'Coloreá ambas piernas en gris carbón oscuro dejando los muslos apenas más luminosos y repetí lavanda suave en los dos puños elásticos inferiores.',
      tip: 'Usá trazos finos en diagonal para conservar la textura cálida de lápiz.',
      action: 'color'
    },
    {
      title: 'Zapatilla izquierda lavanda y crema',
      instruction:
        'Pintá las franjas de la zapatilla izquierda en lavanda pastel manteniendo puntera, cordones y suela en blanco crema con sombra gris sutil.',
      tip: 'Dejar la puntera clara ilumina enseguida la parte baja del personaje.',
      action: 'color'
    },
    {
      title: 'Zapatilla derecha y sombra final',
      instruction:
        'Completá la zapatilla derecha con el mismo juego lavanda y crema, y terminá la elipse del suelo en grafito suave extendido horizontalmente.',
      tip: 'Asegurate de que el rubor, las orejas rosas y las tres patitas resalten prolijas.',
      action: 'color'
    }
  ],
  strokes: []
};
