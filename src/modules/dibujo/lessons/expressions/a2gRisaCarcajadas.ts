import type { DrawingLesson } from '../../types';

const ANIME_MATERIALS = [
  'Lápiz celeste o HB suave',
  'Lápiz 2B y goma blanca',
  'Microfibra o marcador negro fino',
  'Lápices o marcadores de colores'
];

const SLUG = 'risa-carcajadas';

/** Lección A2g: Risa a Carcajadas (promovida desde A2-4 · 30 micro-pasos) */
export const A2G_LESSON: DrawingLesson = {
  id: 'anime-risa-carcajadas',
  code: 'A2g',
  levelId: 'nivel-anime-expresiones',
  order: 42,
  title: 'Risa a Carcajadas',
  subtitle: 'Expresión radiante con ojos cerrados curvos y boca abierta de alegría',
  emoji: '😄',
  category: 'anime-expresiones',
  difficulty: 'Base',
  durationMinutes: 18,
  materials: ANIME_MATERIALS,
  coverImage: `./images/dibujo/anime/${SLUG}-paso-30.webp`,
  stepImages: Array.from({ length: 30 }, (_, i) => `./images/dibujo/anime/${SLUG}-paso-${i + 1}.webp`),
  steps: [
    {
      title: 'Círculo base del cráneo',
      instruction:
        'Con lápiz celeste muy suave dibujá un círculo centrado en la hoja para ubicar el volumen principal de la cabeza.',
      tip: 'No aprietes el lápiz: esta primera figura es solo tu guía liviana para armar la expresión.',
      action: 'suave'
    },
    {
      title: 'Eje vertical y línea de ojos',
      instruction:
        'Trazá un eje vertical justo por el medio de la cabeza y cruzalo con una línea horizontal suavemente arqueada hacia arriba.',
      tip: 'Esa leve curvatura ayuda a que toda la carita transmita alegría desde el primer trazo.',
      action: 'suave'
    },
    {
      title: 'Arcos guía de ojos y cejas',
      instruction:
        'Sobre la línea horizontal marcá dos arcos felices para los ojos cerrados y arriba ubicá dos arcos más livianos para las cejas.',
      tip: 'Fijate que ambos pares queden simétricos respecto del eje vertical central.',
      action: 'suave'
    },
    {
      title: 'Mandíbula, mentón y orejas',
      instruction:
        'Bajá las curvas suaves de las mejillas hasta unirlas en el mentón redondeado y sumá dos arcos en los costados para las orejas.',
      tip: 'Alineá las orejas a la altura de los ojos cerrados para mantener proporciones armónicas.',
      action: 'suave'
    },
    {
      title: 'Nariz, boca abierta y volumen del pelo',
      instruction:
        'Anotá una rayita chiquita para la nariz, trazá la forma de D ancha para la boca riendo con la curva superior de los dientes y rodeá la cabeza con el arco del pelo.',
      tip: 'Dejá bastante aire alrededor del círculo base para que la melena corta se vea esponjosa.',
      action: 'suave'
    },
    {
      title: 'Cuello, escote redondo y hombros',
      instruction:
        'Bajá las dos líneas del cuello, dibujá la curva amplia del escote redondo y extendé los hombros suavemente hasta el borde inferior.',
      tip: '¡Excelente! Ya tenés toda la estructura celeste lista para empezar el boceto a grafito.',
      action: 'suave'
    },
    {
      title: 'Contorno de mejillas y mentón',
      instruction:
        'Con lápiz grafito bocetá las mejillas redondeadas siguiendo las guías celestes hasta cerrar el mentón suave en el centro.',
      tip: 'Usá trazos largos y fluidos para que la línea de la cara quede limpia y simétrica.',
      action: 'normal'
    },
    {
      title: 'Orejas y líneas del cuello',
      instruction:
        'Definí el contorno externo y el pliegue interno de las dos orejas, y sumá los lados del cuello con la curva suave de la clavícula.',
      tip: 'Mantené los detalles internos de la oreja bien simples para no recargar el dibujo.',
      action: 'normal'
    },
    {
      title: 'Ojos cerrados curvos con pestañas',
      instruction:
        'Dibujá los dos arcos felices de los ojos bien cerrados, engrosando apenas la parte superior y sacando pequeñas pestañas hacia afuera.',
      tip: 'Incliná la puntita externa de las pestañas apenas hacia arriba para potenciar la risa.',
      action: 'normal'
    },
    {
      title: 'Cejas arqueadas, nariz y rubor',
      instruction:
        'Agregá las cejas finas acompañando el gesto alegre, la rayita mínima de la nariz y las diagonales cortas de rubor en ambas mejillas.',
      tip: 'Trazá las cuatro o cinco rayitas de rubor paralelas y livianitas para un efecto tierno.',
      action: 'normal'
    },
    {
      title: 'Boca abierta, dientes y lengua',
      instruction:
        'Bocetá el contorno ancho de la boca en plena carcajada, separá la franja curva de los dientes arriba y dibujá el arco redondeado de la lengua abajo.',
      tip: 'Hacé el borde superior un poquito curvo y el inferior bien abierto: ahí vive la energía de la risa.',
      action: 'normal'
    },
    {
      title: 'Flequillo central sobre la frente',
      instruction:
        'Bajá los mechones puntiagudos del flequillo central por delante de la frente y rozando apenas la parte superior de las cejas.',
      tip: 'Variá el ancho y la inclinación de cada punta para que el flequillo se vea natural y suelto.',
      action: 'normal'
    },
    {
      title: 'Mechones laterales junto a las orejas',
      instruction:
        'Trazá los mechones curvos que enmarcan las mejillas y caen a los costados de ambas orejas con movimiento hacia afuera.',
      tip: 'Pensá cada mechón como una cinta liviana que envuelve la cabeza sin tapar la expresión.',
      action: 'normal'
    },
    {
      title: 'Corona del cabello y remolino superior',
      instruction:
        'Completá el volumen redondeado de la parte superior de la cabeza y coroná todo con los dos mechoncitos rebeldes del remolino arriba.',
      tip: 'Ese mechón suelto en la punta le suma muchísimo carisma y frescura al personaje.',
      action: 'normal'
    },
    {
      title: 'Puntas sueltas de la melena corta',
      instruction:
        'Agregá las puntas escalonadas que asoman detrás de las orejas y alrededor de la mandíbula curvándose con soltura hacia ambos lados.',
      tip: 'Alterná puntas hacia adentro y hacia afuera para darle un aire despeinado y alegre.',
      action: 'normal'
    },
    {
      title: 'Cuello redondo y hombros de la remera',
      instruction:
        'Terminá el boceto dibujando el borde doble del cuello redondo, las curvas suaves de los hombros y los pliegues finitos de las mangas.',
      tip: 'Revisá que los dos hombros caigan a la misma altura antes de agarrar la microfibra.',
      action: 'normal'
    },
    {
      title: 'Entintado de ojos cerrados y pestañas',
      instruction:
        'Con microfibra negra pasá en limpio ambos ojos cerrados, rellenando con firmeza el arco oscuro superior y las pestañas externas.',
      tip: 'Apoyá la muñeca firme y hacé cada curva de un solo envión para que salga nítida.',
      action: 'firme'
    },
    {
      title: 'Entintado de cejas, rubor y boca',
      instruction:
        'Entintá las cejas arqueadas, la marquita de la nariz, las rayitas diagonales del rubor y toda la boca abierta con dientes y lengua.',
      tip: 'Cuidá que la línea interna de la lengua quede bien redonda y conectada al borde inferior.',
      action: 'firme'
    },
    {
      title: 'Entintado de cara, orejas y cuello',
      instruction:
        'Repasá con tinta firme las mejillas, el mentón, las dos orejas con sus pliegues internos y las líneas suaves del cuello.',
      tip: 'Dejá secar unos segundos la tinta antes de pasar a los mechones del cabello para no manchar.',
      action: 'firme'
    },
    {
      title: 'Entintado de flequillo y mechones laterales',
      instruction:
        'Definí con negro los mechones del flequillo y las mechas laterales que acompañan el contorno de las mejillas y las orejas.',
      tip: 'Soltá la presión en las puntitas para lograr terminaciones finas estilo anime.',
      action: 'firme'
    },
    {
      title: 'Entintado de corona y remolino superior',
      instruction:
        'Repasá la cúpula del cabello, las líneas internas de dirección y los mechoncitos simpáticos del remolino en lo alto.',
      tip: 'Seguí el sentido de caída del pelo desde la coronilla para mantener el volumen parejo.',
      action: 'firme'
    },
    {
      title: 'Entintado de puntas de la melena',
      instruction:
        'Entintá las capas inferiores del pelo corto alrededor del cuello y las orejas respetando cada puntita curva.',
      tip: 'Mantené el grosor parejo con los mechones superiores para que toda la melena se integre bien.',
      action: 'firme'
    },
    {
      title: 'Entintado de cuello y remera',
      instruction:
        'Completá la tinta en la banda redonda del cuello, ambos hombros y los pliegues livianos de las mangas de la remera.',
      tip: 'Hacé las rayitas de los pliegues un poco más livianas para sugerir tela suave.',
      action: 'firme'
    },
    {
      title: 'Limpieza total de guías y grafito',
      instruction:
        'Esperá un instante a que seque la microfibra y pasá la goma blanca con suavidad hasta borrar todo rastro celeste y de lápiz.',
      tip: 'Sostené la hoja firme con una mano mientras borrás para evitar que se arrugue el papel.',
      action: 'goma'
    },
    {
      title: 'Piel cálida, orejas, cuello y rubor',
      instruction:
        'Pintá la cara, los huequitos de la frente, el pecho y el cuello con durazno claro; agregá sombra suave bajo el mentón y en las orejas, y difuminá el rubor rosado en ambas mejillas.',
      tip: 'Pasá el lápiz rosado en círculos muy livianos sobre las mejillas para que las rayitas sigan resaltando.',
      action: 'color'
    },
    {
      title: 'Boca oscura, lengua rosada y dientes blancos',
      instruction:
        'Rellená el fondo de la boca con borravino oscuro, pintá la lengua en rosa cálido y dejá los dientes de arriba completamente blancos.',
      tip: 'Ese contraste fuerte dentro de la boca hace que la carcajada se sienta viva y súper expresiva.',
      action: 'color'
    },
    {
      title: 'Base plana del cabello dorado',
      instruction:
        'Aplicá una capa pareja de amarillo dorado suave por toda la melena, las puntas inferiores y el remolino de arriba.',
      tip: 'Respetá los bordes de la frente y las orejas para mantener impecable la piel que ya pintaste.',
      action: 'color'
    },
    {
      title: 'Luces y sombras del cabello',
      instruction:
        'Sumá tonos ámbar cálidos debajo de los mechones y detrás de las orejas, y dejá destellos amarillo crema en la parte alta de la cabeza.',
      tip: 'Dejá que la luz brille arriba donde da el sol y oscurecé las capas de abajo para dar volumen.',
      action: 'color'
    },
    {
      title: 'Cuello blanco y remera celeste plana',
      instruction:
        'Dejá limpia la banda blanca del cuello redondo y rellená toda la remera con una base uniforme de celeste pastel.',
      tip: 'Pintá con trazos parejos siguiendo la dirección de los hombros para evitar rayas desprolijas.',
      action: 'color'
    },
    {
      title: 'Sombras finales, tinta cálida y acabado',
      instruction:
        'Agregá sombritas azul grisáceas junto a las costuras del cuello y mangas, suavizá el tono de las líneas con marrón oscuro y unificá el rubor y los brillos del pelo.',
      tip: '¡Felicitaciones, Oli! Te quedó una risa a carcajadas luminosa y llena de vida.',
      action: 'color'
    }
  ],
  strokes: []
};
