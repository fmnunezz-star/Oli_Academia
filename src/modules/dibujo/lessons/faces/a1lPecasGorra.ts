import type { DrawingLesson } from '../../types';

const ANIME_MATERIALS = [
  'Lápiz celeste o HB suave',
  'Lápiz 2B y goma blanca',
  'Microfibra o marcador negro fino',
  'Lápices o marcadores de colores'
];

const SLUG = 'cara-pecas-gorra';

/** Lección A1l: Cara con Pecas y Gorra (promovida desde A1-9 · 30 micro-pasos) */
export const A1L_LESSON: DrawingLesson = {
  id: 'anime-cara-pecas-gorra',
  code: 'A1l',
  levelId: 'nivel-anime-caras',
  order: 37,
  title: 'Cara con Pecas y Gorra',
  subtitle: 'Vista 3/4 simpática con pequitas, pelo castaño miel y gorra pastel',
  emoji: '🧢',
  category: 'anime-caras',
  difficulty: 'Intermedio',
  durationMinutes: 20,
  materials: ANIME_MATERIALS,
  coverImage: `./images/dibujo/anime/${SLUG}-paso-30.webp`,
  stepImages: Array.from({ length: 30 }, (_, i) => `./images/dibujo/anime/${SLUG}-paso-${i + 1}.webp`),
  steps: [
    {
      title: 'Óvalo base de la cabeza',
      instruction:
        'Con lápiz celeste bien suave trazá un círculo ligeramente ovalado en el centro de la hoja para ubicar el cráneo.',
      tip: 'No aprietes el lápiz: dejá lugar arriba para sumar la copa de la gorra y abajo para el cuello y los hombros.',
      action: 'suave'
    },
    {
      title: 'Eje 3/4 y línea de los ojos',
      instruction:
        'Dibujá el eje vertical curvo un poquito corrido hacia la izquierda para la vista 3/4 y cruzalo con la línea curva de los ojos.',
      tip: 'Esa leve curvatura en los ejes es la clave para que la cabeza gire con naturalidad y no se vea plana.',
      action: 'suave'
    },
    {
      title: 'Óvalos guía de ojos y cejas',
      instruction:
        'Apoyá dos óvalos sobre la línea horizontal, haciendo el ojo izquierdo apenas más angosto por la perspectiva, y sumá los arcos de las cejas.',
      tip: 'Fijate en la separación entre ambos óvalos: mantener ese aire en el medio logra una mirada dulce y equilibrada.',
      action: 'suave'
    },
    {
      title: 'Contorno del mentón, mejillas y oreja',
      instruction:
        'Bajá desde los costados del círculo marcando mejillas suaves hasta unirlas en el mentón redondeado, y ubicá el óvalo de la oreja derecha.',
      tip: 'La oreja se apoya justo entre la altura de los ojos y la base de la nariz para respetar la proporción anime.',
      action: 'suave'
    },
    {
      title: 'Guía de la gorra, naricita y sonrisa',
      instruction:
        'Envolvé la parte alta de la cabeza con la curva de la gorra, su botón arriba, la costura central y la visera hacia la izquierda; agregá las marcas de nariz y boca.',
      tip: 'Proyectá la visera un poco más allá del borde de la cara para darle volumen real en tres cuartos.',
      action: 'suave'
    },
    {
      title: 'Cuello, hombros y volumen del pelo',
      instruction:
        'Trazá dos líneas cortas para el cuello, el arco del cuello redondo de la remera, la caída de los hombros y las curvas externas donde va a flotar el pelo.',
      tip: '¡Genial, Oli! Ya tenés toda la estructura celeste armada para empezar el boceto limpio en grafito.',
      action: 'suave'
    },
    {
      title: 'Mandíbula, mejillas y mentón',
      instruction:
        'Tomá el lápiz 2B y repasá suavemente el contorno definitivo de las mejillas y el mentón sobre tu guía celeste.',
      tip: 'Uní la curva de un solo movimiento liviano para que el perfil de la cara se vea terso y continuo.',
      action: 'normal'
    },
    {
      title: 'Oreja derecha, cuello y clavículas',
      instruction:
        'Definí el borde y los pliegues internos de la oreja derecha, bajá los dos costados del cuello y sugerí con rayitas suaves las clavículas.',
      tip: 'Los trazos cortos en el interior de la oreja alcanzan para sugerir profundidad sin recargarla.',
      action: 'normal'
    },
    {
      title: 'Pestañas y contorno de los ojos',
      instruction:
        'Dibujá los arcos gruesos de las pestañas superiores con una colita hacia afuera y marcá sutilmente el borde inferior de ambos ojos.',
      tip: 'Asegurate de que el ojo más cercano a vos se vea un poquito más ancho que el del lado izquierdo.',
      action: 'normal'
    },
    {
      title: 'Iris grandes, pupilas y brillos',
      instruction:
        'Dentro de cada ojo bocetá el iris ovalado, la pupila central y los dos circulitos blancos de brillo arriba a la izquierda.',
      tip: 'Dejar los brillos bien limpios desde el boceto te evita pintarlos sin querer cuando llegues al color.',
      action: 'normal'
    },
    {
      title: 'Cejas arqueadas, nariz y sonrisa',
      instruction:
        'Sumá dos cejas finas y simpáticas sobre los ojos, el puntito diminuto de la nariz junto al eje y una sonrisa suave y abierta hacia las mejillas.',
      tip: 'La sonrisa acompaña la curva de la cara: ligeramente más larga del lado derecho en la vista 3/4.',
      action: 'normal'
    },
    {
      title: 'Copa, costura y visera de la gorra',
      instruction:
        'Dibujá el botón superior, los paneles de la copa de la gorra, la costura delantera, el panel lateral derecho y la visera curva con su borde inferior.',
      tip: 'Primero armá la línea que envuelve la frente y después sumá el grosor del borde delantero de la visera.',
      action: 'normal'
    },
    {
      title: 'Flequillo asomando bajo la visera',
      instruction:
        'Sacá mechones curvos y puntas irregulares desde debajo de la visera cayendo sobre la frente y rozando apenas las cejas.',
      tip: 'Alterná mechones anchos y finitos para que el flequillo se vea suelto, fresco y natural.',
      action: 'normal'
    },
    {
      title: 'Mechones ondulados a los costados',
      instruction:
        'Completá la melena hasta los hombros dibujando ondas en forma de S, mechones que enmarcan las mejillas y puntas livianas hacia afuera.',
      tip: 'No dibujes pelo duro ni recto: dejá que las ondas respiren con distintos grosores y curvas.',
      action: 'normal'
    },
    {
      title: 'Cuello redondo de la remera',
      instruction:
        'Bocetá el elástico doble del cuello redondo siguiendo el contorno curvo del pecho entre las puntas del pelo.',
      tip: 'Dibujá la costura paralela por dentro manteniendo siempre el mismo espesor a lo largo de la curva.',
      action: 'normal'
    },
    {
      title: 'Hombros, mangas y pliegues suaves',
      instruction:
        'Cerrá la silueta de la remera bajando ambos hombros, las costuras de las mangas y dos o tres pliegues livianos cerca del pecho y la axila.',
      tip: 'Con pocos pliegues bien ubicados la tela ya se siente blandita y con movimiento natural.',
      action: 'normal'
    },
    {
      title: 'Tinta firme en ambos ojos',
      instruction:
        'Pasá a la microfibra negra y entintá primero las pestañas gruesas, el contorno inferior de los ojos, los iris, las pupilas y los brillos.',
      tip: 'Hacé el trazo con calma: unos ojos nítidos y simétricos le dan vida inmediata a todo el retrato.',
      action: 'firme'
    },
    {
      title: 'Tinta en cejas, nariz y sonrisa',
      instruction:
        'Remarcá con pulso liviano las cejas arqueadas, el pequeño trazo de la nariz y la curva dulce de la sonrisa.',
      tip: 'Usá menos presión en la nariz y en los extremos de la boca para que la expresión quede súper delicada.',
      action: 'firme'
    },
    {
      title: 'Tinta en rostro, oreja y cuello',
      instruction:
        'Entintá el contorno de las mejillas y el mentón, los detalles de la oreja derecha, las líneas del cuello y las clavículas.',
      tip: 'Intentá dibujar cada curva de la mandíbula de una sola pasada continua para que el borde quede prolijo.',
      action: 'firme'
    },
    {
      title: 'Tinta en la gorra completa',
      instruction:
        'Definí con línea firme el botón, la copa, la costura central, el panel lateral derecho y los dos bordes curvos de la visera.',
      tip: 'Apoyá bien la muñeca y girá un poquito la hoja si te queda más cómodo seguir el arco grande de la gorra.',
      action: 'firme'
    },
    {
      title: 'Tinta en flequillo y pelo ondulado',
      instruction:
        'Entintá todo el flequillo debajo de la visera y cada mechón ondulado de la melena con terminaciones afinadas en las puntas.',
      tip: 'Levantá rápido la punta de la microfibra al llegar a cada rizo para conseguir terminaciones finitas y elegantes.',
      action: 'firme'
    },
    {
      title: 'Tinta en el cuello de la remera',
      instruction:
        'Repasá con microfibra el doble borde del cuello redondo evitando pisar los mechones de pelo que pasan por delante.',
      tip: 'Frená justo al chocar con un mechón y retomá del otro lado para respetar las capas de profundidad.',
      action: 'firme'
    },
    {
      title: 'Tinta en hombros, mangas y pliegues',
      instruction:
        'Terminá el entintado pasando por ambos hombros, las costuras de las mangas y los pliegues suaves de la remera.',
      tip: 'Dejá secar unos segundos la tinta antes de agarrar la goma para no correr ningún trazo negro.',
      action: 'firme'
    },
    {
      title: 'Limpieza de guías celestes',
      instruction:
        'Borrá suavemente con goma blanca todas las guías celestes y restos de lápiz hasta dejar el dibujo en tinta negra pura y limpia.',
      tip: 'Sujetá la hoja con la otra mano para que no se arrugue mientras limpiás los bordes del pelo y la gorra.',
      action: 'goma'
    },
    {
      title: 'Piel, rubor, pequitas y oreja',
      instruction:
        'Pintá la cara, el cuello y la oreja con piel durazno clara; sumá sombra suave bajo el mentón, rubor rosado con rayitas diagonales y muchas pequitas sobre nariz y mejillas.',
      tip: 'Hacé las pequitas con puntitos irregulares y presión bien liviana en tonos castaños claros para que queden tiernas.',
      action: 'color'
    },
    {
      title: 'Ojos verde agua brillantes',
      instruction:
        'Rellená los iris con verde agua degradado, más oscuro arriba cerca de las pestañas y bien luminoso abajo, conservando los brillos blancos intactos.',
      tip: 'Ese contraste entre la sombra superior y el destello inferior hace que la mirada parezca de cristal.',
      action: 'color'
    },
    {
      title: 'Base plana del pelo castaño miel',
      instruction:
        'Cubrí todo el flequillo y las ondas del cabello con una capa pareja de castaño miel cálido respetando las líneas de tinta y los huecos blancos entre mechones.',
      tip: 'Pintá acompañando la dirección de cada rizo para que la base quede uniforme y sin marcas cruzadas.',
      action: 'color'
    },
    {
      title: 'Sombras y brillos del pelo',
      instruction:
        'Oscurecé debajo de la visera y en los pliegues internos del pelo con un marrón más profundo, y reservá luces cálidas en las ondas principales.',
      tip: 'Sombreado debajo de la gorra y brillo en las curvas externas: así la melena gana volumen real enseguida.',
      action: 'color'
    },
    {
      title: 'Gorra pastel crema y coral',
      instruction:
        'Pintá el frente de la gorra en tono crema cálido y dale color rosado coral pastel a la visera, el panel lateral derecho y el botón superior.',
      tip: 'Mantené una sombra suavecita debajo del borde de la visera para que despegue con naturalidad del flequillo.',
      action: 'color'
    },
    {
      title: 'Remera crema y acabado final',
      instruction:
        'Completá la remera en color crema suave con sombras sutiles en las mangas y pliegues para darle el toque final a tu retrato.',
      tip: '¡Espectacular, Oli! Terminaste una carita anime con gorra pastel y pequitas súper expresiva y luminosa.',
      action: 'color'
    }
  ],
  strokes: []
};
