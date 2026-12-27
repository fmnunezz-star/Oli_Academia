import type { DrawingLesson } from '../../types';

const ANIME_MATERIALS = [
  'Lápiz celeste o HB suave',
  'Lápiz 2B y goma blanca',
  'Microfibra o marcador negro fino',
  'Lápices o marcadores de colores'
];

const SLUG = 'trenzas-laterales-gemelas';

/** Lección A3h: Trenzas Laterales Gemelas (promovida desde A3-4 · 30 micro-pasos) */
export const A3H_LESSON: DrawingLesson = {
  id: 'anime-trenzas-laterales-gemelas',
  code: 'A3h',
  levelId: 'nivel-anime-pelos',
  order: 52,
  title: 'Trenzas Laterales Gemelas',
  subtitle: 'Dos trenzas doradas sobre los hombros con hebillas de margarita',
  emoji: '🌼',
  category: 'anime-pelos',
  difficulty: 'Intermedio',
  durationMinutes: 22,
  materials: ANIME_MATERIALS,
  coverImage: `./images/dibujo/anime/${SLUG}-paso-30.webp`,
  stepImages: Array.from({ length: 30 }, (_, i) => `./images/dibujo/anime/${SLUG}-paso-${i + 1}.webp`),
  steps: [
    {
      title: 'Óvalo base de la cabeza',
      instruction:
        'Con lápiz celeste bien liviano trazá un círculo apenitas ovalado en la zona alta central para marcar el volumen del cráneo.',
      tip: 'Dejá bastante aire arriba para la curva del pelo y abajo para las dos trenzas que caen sobre el pecho.',
      action: 'suave'
    },
    {
      title: 'Eje vertical y línea de los ojos',
      instruction:
        'Dividí el óvalo con una línea vertical bien derechita por el medio y cruzala en la mitad inferior con la guía horizontal de los ojos y una rayita suave para la boca.',
      tip: 'Usá el eje central como espejo: así te asegurás de que las trenzas queden simétricas a ambos lados.',
      action: 'suave'
    },
    {
      title: 'Óvalos guía de ojos y cejas',
      instruction:
        'Apoyá dos óvalos parejos sobre la línea de los ojos dejando espacio libre en el centro y trazá arriba dos arcos suaves para las cejas.',
      tip: 'Mantené la misma altura y tamaño en ambos óvalos para lograr una expresión alegre y frontal.',
      action: 'suave'
    },
    {
      title: 'Contorno de mejillas, mentón y orejas',
      instruction:
        'Bajá desde los costados del círculo afinando las mejillas hacia el mentón centrado y ubicá los dos arquitos de las orejas afuera de cada ojo.',
      tip: 'Las orejas arrancan a la altura de la mirada y terminan cerca de la línea de la nariz.',
      action: 'suave'
    },
    {
      title: 'Naricita, sonrisa, coronilla y margaritas',
      instruction:
        'Marcá el palito corto de la nariz, la media luna de la boca abierta, el arco amplio donde va a crecer el pelo y dos circulitos a los costados para las hebillas de margarita.',
      tip: 'Separar la coronilla del cráneo te da un peinado esponjoso que no queda pegado a la cabeza.',
      action: 'suave'
    },
    {
      title: 'Cuello, hombros y ejes de las trenzas',
      instruction:
        'Trazá los costados del cuello, la caída curva de los hombros, el arco del cuello de la blusa y dos ejes con óvalos alargados para cada trenza y su puntita.',
      tip: '¡Genial, Oli! Esos óvalos gemelos te marcan el grosor exacto de las trenzas antes de dibujar el tejido.',
      action: 'suave'
    },
    {
      title: 'Mandíbula, mejillas y mentón',
      instruction:
        'Pasá al lápiz 2B y dibujá con trazo limpio el contorno suave de las mejillas y el mentón sobre tu estructura celeste.',
      tip: 'Deslizá la muñeca en una sola curva continua para evitar ángulos duros en la pera.',
      action: 'normal'
    },
    {
      title: 'Orejas, cuello y clavículas',
      instruction:
        'Definí el borde y el pliegue interno de las dos orejas, bajá las líneas del cuello y sumá con presión leve las clavículas a los costados.',
      tip: 'Un par de trazos sutiles en la parte interna de la oreja alcanzan para darle volumen realista.',
      action: 'normal'
    },
    {
      title: 'Pestañas y contorno de los ojos',
      instruction:
        'Armá los arcos gruesos de las pestañas superiores con una pestañita afuera, el pliegue del párpado arriba y las rayitas finas del borde inferior.',
      tip: 'Engrosá apenas la curva superior justo sobre la parte alta de cada ojo para enmarcar la mirada.',
      action: 'normal'
    },
    {
      title: 'Iris, pupilas y brillos',
      instruction:
        'Dentro de cada ojo bocetá el iris ovalado, la pupila central y los tres circulitos de luz: uno grande arriba, uno diminuto al lado y otro abajo afuera.',
      tip: 'Dejá los circulitos de brillo bien despejados en el papel para que después resalten sobre el celeste.',
      action: 'normal'
    },
    {
      title: 'Cejas, naricita y sonrisa abierta',
      instruction:
        'Dibujá dos cejas finitas sobre los párpados, el puntito vertical de la nariz y la sonrisa amplia con la línea recta de los dientes de arriba y la curva de la lengua.',
      tip: 'Redondeá bien las comisuras de la boca para que la sonrisa se sienta fresca y espontánea.',
      action: 'normal'
    },
    {
      title: 'Flequillo en capas sobre la frente',
      instruction:
        'Trazá mechones curvos que caen en punta desde el centro de la frente, dejando asomar de a poquito las cejas y los costados de la piel.',
      tip: 'Alterná mechones anchos y finitos ligeramente inclinados para darle movimiento natural al flequillo.',
      action: 'normal'
    },
    {
      title: 'Hebillas de margarita y mechones laterales',
      instruction:
        'Dibujá las dos margaritas de ocho pétalos con sus trabas rectangulares a cada lado de la frente y hacé bajar los mechones finos que enmarcan las mejillas.',
      tip: 'Primero ubicá el círculo central de cada flor y después rodealo con pétalos parejos y redondeados.',
      action: 'normal'
    },
    {
      title: 'Coronilla y volumen superior del pelo',
      instruction:
        'Completá la cúpula del cabello con la raya al medio, las ondas esponjosas que bajan junto a las orejas y los dos mechoncitos sueltos detrás del cuello.',
      tip: 'Acompañá la dirección del crecimiento desde la coronilla hacia afuera para que los trazos fluyan.',
      action: 'normal'
    },
    {
      title: 'Trenzas laterales gemelas y gomitas',
      instruction:
        'Usando los óvalos celestes, entrelazá eslabones en forma de «V» alternados para armar las dos trenzas, cerralas con una gomita doble y rematá con puntitas sueltas.',
      tip: 'Intercalá la panza de cada gajo a izquierda y derecha: así las trenzas se ven gorditas y bien tejidas.',
      action: 'normal'
    },
    {
      title: 'Cuello Peter Pan y cárdigan abierto',
      instruction:
        'Dibujá los dos pétalos redondeados del cuello Peter Pan, los pliegues suaves de la blusa central y el borde del cárdigan con hombros y mangas.',
      tip: 'Recordá que las trenzas pasan por delante de la ropa: frená las líneas de los hombros justo al llegar al pelo.',
      action: 'normal'
    },
    {
      title: 'Entintado de ojos y pestañas',
      instruction:
        'Con microfibra negra firme repasá los arcos superiores de las pestañas, el borde inferior, los iris, las pupilas y el contorno de los brillos.',
      tip: 'Girá un poquito la hoja si te queda más cómodo hacer la curva de las pestañas sin temblar.',
      action: 'firme'
    },
    {
      title: 'Entintado de cejas, nariz y sonrisa',
      instruction:
        'Fijá en tinta oscura las dos cejas arqueadas, la marca diminuta de la nariz y todo el contorno de la sonrisa, los dientes y la lengua.',
      tip: 'Hacé el trazo inferior de la boca liviano y continuo para mantener la dulzura de la expresión.',
      action: 'firme'
    },
    {
      title: 'Entintado de rostro, orejas y cuello',
      instruction:
        'Delineá con seguridad el óvalo de la cara, las dos orejas, los costados del cuello y las clavículas usando tu boceto como guía.',
      tip: 'Mantené una presión pareja en toda la mandíbula para que el rostro quede prolijo y luminoso.',
      action: 'firme'
    },
    {
      title: 'Entintado de flequillo, margaritas y laterales',
      instruction:
        'Pasá a tinta negra las puntas del flequillo, las dos hebillas de margarita con cada pétalo bien cerrado y los mechones que caen junto a los cachetes.',
      tip: 'Cerrá bien las líneas de las flores para que después no se te escape el color al pintar el pelo.',
      action: 'firme'
    },
    {
      title: 'Entintado de la coronilla y mechones sueltos',
      instruction:
        'Consolidá en negro el contorno exterior de la cabeza, la raya central del cabello, las líneas interiores finas y los pelitos curvos de la nuca.',
      tip: 'Presioná un poco menos en los trazos internos del pelo para diferenciarlos del borde principal.',
      action: 'firme'
    },
    {
      title: 'Entintado de las trenzas y las gomitas',
      instruction:
        'Repasá uno por uno los gajos entrelazados de ambas trenzas gemelas, las gomitas redondeadas y las puntas sueltas en abanico.',
      tip: 'Avanzá de arriba hacia abajo en cada trenza para no saltearte ningún cruce del tejido.',
      action: 'firme'
    },
    {
      title: 'Entintado del cuello Peter Pan y el cárdigan',
      instruction:
        'Terminá el entintado definiendo los dos bordes del cuello redondeado, las arruguitas suaves de la blusa, la solapa del cárdigan y las mangas.',
      tip: 'Dejá que las líneas de los pliegues terminen en punta fina levantando rápido la microfibra.',
      action: 'firme'
    },
    {
      title: 'Limpieza de líneas guía celestes',
      instruction:
        'Esperá unos segundos a que seque bien la tinta y pasá la goma blanca suave por toda la hoja hasta borrar los círculos celestes y el grafito viejo.',
      tip: 'Sostené la hoja con la otra mano para que no se arrugue al borrar cerca de las puntas de las trenzas.',
      action: 'goma'
    },
    {
      title: 'Base de piel, rubor y boquita',
      instruction:
        'Pintá el rostro, las orejas, el cuello y el escote con tono durazno claro; sumá sombra suave bajo el mentón, rubor rosado con rayitas diagonales en las mejillas y rosado coral en la boca.',
      tip: 'Dejá completamente blancos los dientes de arriba y la parte blanca de los ojos para que la cara brille.',
      action: 'color'
    },
    {
      title: 'Ojos celestes y brillos blancos',
      instruction:
        'Rellená los dos iris con azul medio arriba, celeste luminoso abajo y pupila azul oscura, respetando los tres circulitos blancos de brillo.',
      tip: 'Degradar el tono hacia abajo le da efecto cristalino y mucha vida a la mirada.',
      action: 'color'
    },
    {
      title: 'Base plana del cabello dorado',
      instruction:
        'Aplicá una capa pareja de amarillo dorado suave por toda la coronilla, el flequillo, los mechones laterales, las dos trenzas y sus puntas.',
      tip: 'Esquivá con paciencia los pétalos de las margaritas y las gomitas para que queden bien limpios.',
      action: 'color'
    },
    {
      title: 'Sombras, tejido y brillos del pelo',
      instruction:
        'Sumá sombras miel cálido debajo del flequillo, detrás de las mejillas y en cada pliegue de las trenzas, y reservá franjas claras de brillo en la parte alta de la cabeza.',
      tip: 'Sombreando cada «V» en su costado interno, la trenza gana relieve al instante.',
      action: 'color'
    },
    {
      title: 'Margaritas, gomitas y blusa crema',
      instruction:
        'Pintá el centro amarillo de las dos margaritas, sus pétalos en blanco cálido, las gomitas en celeste pastel y el cuello Peter Pan junto con la blusa en tono crema suave.',
      tip: 'Dejar el cárdigan todavía en blanco hace que los detalles claros de la ropa y el pelo resalten.',
      action: 'color'
    },
    {
      title: 'Cárdigan verde menta y toque final',
      instruction:
        'Completá el cárdigan con verde menta pastel y sombras más frescas en los pliegues y debajo de las trenzas; revisá que toda la tinta y los brillos estén bien nítidos.',
      tip: '¡Espectacular, Oli! El verde menta contrasta divino con el dorado de las trenzas y el blanco de las margaritas.',
      action: 'color'
    }
  ],
  strokes: []
};
