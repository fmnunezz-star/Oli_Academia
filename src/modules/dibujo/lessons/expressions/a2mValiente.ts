import type { DrawingLesson } from '../../types';

const ANIME_MATERIALS = [
  'Lápiz celeste o HB suave',
  'Lápiz 2B y goma blanca',
  'Microfibra o marcador negro fino',
  'Lápices o marcadores de colores'
];

const SLUG = 'valiente-decidida';

/** Lección A2m: Valiente y Decidida (promovida desde A2-10 · 30 micro-pasos) */
export const A2M_LESSON: DrawingLesson = {
  id: 'anime-valiente-decidida',
  code: 'A2m',
  levelId: 'nivel-anime-expresiones',
  order: 48,
  title: 'Valiente y Decidida',
  subtitle: 'Mirada decidida con ojos ámbar brillantes, sonrisa firme y pelo ciruela oscuro',
  emoji: '💪',
  category: 'anime-expresiones',
  difficulty: 'Base',
  durationMinutes: 18,
  materials: ANIME_MATERIALS,
  coverImage: `./images/dibujo/anime/${SLUG}-paso-30.webp`,
  stepImages: Array.from({ length: 30 }, (_, i) => `./images/dibujo/anime/${SLUG}-paso-${i + 1}.webp`),
  steps: [
    {
      title: 'Óvalo base de la cabeza',
      instruction:
        'Con lápiz celeste bien suave dibujá un óvalo centrado en la parte superior de la hoja para ubicar el volumen del cráneo.',
      tip: 'Apenas apoyá el lápiz: cuanto más liviano te salga este primer óvalo, más fácil va a ser ajustar las proporciones.',
      action: 'suave'
    },
    {
      title: 'Cruz central de simetría',
      instruction:
        'Trazá una línea vertical derecha por el centro del óvalo y una horizontal a la altura media-baja para guiar los ojos.',
      tip: 'Al mirar de frente, mantener la cruz bien perpendicular hace que los dos lados queden parejitos.',
      action: 'suave'
    },
    {
      title: 'Guías de ojos y cejas firmes',
      instruction:
        'Ubicá dos óvalos iguales sobre la línea horizontal y trazá arriba dos arcos inclinados hacia el centro para sugerir las cejas decididas.',
      tip: 'Ese ángulo apenas diagonal hacia el puente de la nariz ya transmite valentía y foco al instante.',
      action: 'suave'
    },
    {
      title: 'Mandíbula, mentón y orejas',
      instruction:
        'Bajá desde los lados del óvalo con curvas suaves que se encuentren en un mentón fino sobre el eje, y sumá dos arquitos laterales para las orejas.',
      tip: 'Mantené el mentón firme pero delicado para que el rostro conserve frescura anime.',
      action: 'suave'
    },
    {
      title: 'Nariz, sonrisa y volumen del bob',
      instruction:
        'Marcá el puntito de la nariz en el eje, dibujá la curva amplia de la sonrisa firme y envolvé la cabeza con la cúpula abierta del corte bob.',
      tip: 'Dejá buen espacio entre el óvalo del cráneo y el arco exterior para que la melena se vea con cuerpo y movimiento.',
      action: 'suave'
    },
    {
      title: 'Cuello, solapas y hombros',
      instruction:
        'Trazá las dos líneas del cuello, el cuello alto en V de la campera deportiva, la curva de la remera interior, la raya del cierre y ambos hombros.',
      tip: 'Revisá que las solapas y los hombros bajen simétricos a cada costado antes de pasar al grafito.',
      action: 'suave'
    },
    {
      title: 'Contorno de mejillas y mentón',
      instruction:
        'Con lápiz 2B suave repasá el borde de las mejillas bajando hacia la punta del mentón en una curva limpia y segura.',
      tip: 'Hacé el trazo de corrido y sin cortar a mitad de camino para lograr una línea bien fluida.',
      action: 'normal'
    },
    {
      title: 'Orejas, cuello y clavículas',
      instruction:
        'Definí con grafito las dos orejas asomando entre los mechones, los costados del cuello y las curvitas suaves de las clavículas.',
      tip: 'Las clavículas se insinúan con dos rayitas finas y cortas: así se siente el volumen del pecho sin recargar.',
      action: 'normal'
    },
    {
      title: 'Pestañas y párpados decididos',
      instruction:
        'Dibujá la línea superior gruesita de cada ojo con su pestaña externa hacia afuera, el borde inferior leve y los pliegues del párpado.',
      tip: 'Dejar la curva superior apenas más recta refuerza esa mirada segura y enfocada.',
      action: 'normal'
    },
    {
      title: 'Iris, pupilas y reflejos',
      instruction:
        'Completá los dos iris redondos centrados en el ojo, marcá la pupila interior y reservá los circulitos vacíos donde irán los brillos.',
      tip: 'Comprobá que ambos iris miren recto hacia adelante y queden exactamente a la misma altura.',
      action: 'normal'
    },
    {
      title: 'Cejas, nariz y sonrisa firme',
      instruction:
        'Sumá las cejas afiladas inclinadas hacia el centro, el pequeño trazo vertical de la nariz, la sonrisa cerrada con sus extremos elevados y la marquita del labio inferior.',
      tip: 'Una sonrisa tranquila con cejas inclinadas logra el equilibrio perfecto entre confianza y calidez.',
      action: 'normal'
    },
    {
      title: 'Flequillo inclinado en puntas',
      instruction:
        'Dibujá los mechones del flequillo cruzando en diagonal la frente con puntas finitas que caigan justo por encima del entrecejo.',
      tip: 'Alterná grosores en cada mechón y dejá respirar pequeños triángulos de piel en la frente.',
      action: 'normal'
    },
    {
      title: 'Mechones laterales del rostro',
      instruction:
        'Trazá los mechones largos que caen pegados a las mejillas y por delante de las orejas hasta rozar la parte alta del cuello.',
      tip: 'Acompañá la curva de los pómulos para que el pelo abrace bien la cara.',
      action: 'normal'
    },
    {
      title: 'Coronilla y puntas del bob',
      instruction:
        'Cerrá la cúpula redondeada del cabello arriba, marcá las divisiones suaves de la raya y abrí las puntas inferiores hacia afuera.',
      tip: 'Las puntitas abiertas en los extremos le dan muchísima energía y dinamismo a la silueta.',
      action: 'normal'
    },
    {
      title: 'Cuello alto y remera interior',
      instruction:
        'Definí las solapas dobladas del cuello deportivo con su borde doble fino y trazá el escote redondo de la remera blanca debajo.',
      tip: 'Alineá las puntas del cuello a la misma altura para que la campera se vea prolija y bien cosida.',
      action: 'normal'
    },
    {
      title: 'Campera deportiva, franjas y cierre',
      instruction:
        'Completá las costuras diagonales de los hombros, las franjas laterales, el corte en V del pecho, las arrugas de las mangas y el tirador metálico del cierre.',
      tip: 'Chequeá todo el boceto en grafito: si las dos mitades se ven equilibradas, ya estás lista para entintar.',
      action: 'normal'
    },
    {
      title: 'Entintado de ojos y pestañas',
      instruction:
        'Con microfibra negra pasá en firme las pestañas superiores, los contornos de los iris, los anillos de las pupilas y los reflejos inferiores.',
      tip: 'Engrosá un poquito el borde superior de cada ojo para que la mirada gane protagonismo.',
      action: 'firme'
    },
    {
      title: 'Entintado de cejas, nariz y sonrisa',
      instruction:
        'Repasá en negro las cejas afiladas, el palito delicado de la nariz, la sonrisa firme y la rayita suave bajo el labio inferior.',
      tip: 'Aflojá la presión al entintar la nariz y la boca para mantener la expresión fresca y natural.',
      action: 'firme'
    },
    {
      title: 'Entintado de rostro, orejas y cuello',
      instruction:
        'Definí con trazo seguro el borde de la mandíbula, el mentón, las dos orejas, los laterales del cuello y las clavículas.',
      tip: 'Apoyá bien la muñeca y girá la hoja si te queda más cómodo para lograr curvas suaves.',
      action: 'firme'
    },
    {
      title: 'Entintado de flequillo y laterales',
      instruction:
        'Entintá los mechones diagonales del flequillo y las mechas laterales que enmarcan las mejillas hasta el borde de la campera.',
      tip: 'Afiná la punta al llegar al final de cada mechón para que las puntas queden bien livianas.',
      action: 'firme'
    },
    {
      title: 'Entintado de coronilla y puntas',
      instruction:
        'Pasá en negro toda la cúpula exterior del cabello, las líneas internas suaves de dirección y las puntas sueltas que se abren a los costados.',
      tip: 'Combiná arcos largos continuos en la coronilla con trazos rápidos y decididos en las puntas.',
      action: 'firme'
    },
    {
      title: 'Entintado de solapas y remera',
      instruction:
        'Repasá los dobleces del cuello alto, la línea finita del ribete inferior, el borde en V de la abertura y el cuello redondo de la remera interior.',
      tip: 'Frená justo en cada esquina de las solapas para que los ángulos queden bien marcados.',
      action: 'firme'
    },
    {
      title: 'Entintado de campera y cierre',
      instruction:
        'Terminá de entintar las franjas de los hombros, los cortes diagonales del pecho, los pliegues de las mangas y cada detalle del cierre central.',
      tip: 'Esperá unos segundos a que seque toda la tinta negra antes de pasar la goma blanca.',
      action: 'firme'
    },
    {
      title: 'Limpieza con goma blanca',
      instruction:
        'Borrá suavemente las líneas guía celestes y los restos de grafito hasta dejar el dibujo impecable solo en tinta negra.',
      tip: 'Sostené la hoja plana con la otra mano para evitar dobleces mientras limpiás los rincones.',
      action: 'goma'
    },
    {
      title: 'Piel, sombras y rubor suave',
      instruction:
        'Pintá el rostro, la frente entre el flequillo, las orejas y el cuello en durazno claro, sumá sombra debajo del mentón y un rubor rosado muy sutil en las mejillas.',
      tip: 'Dejá la parte blanca de los ojos sin pintar para conservar toda la luz de la expresión.',
      action: 'color'
    },
    {
      title: 'Ojos ámbar dorados brillantes',
      instruction:
        'Coloreá los iris pasando de ámbar oscuro arriba hacia dorado miel en la base, rodeando las pupilas y dejando los brillitos totalmente blancos.',
      tip: 'Oscurecer el tercio superior del iris hace que el tono dorado inferior resplandezca mucho más.',
      action: 'color'
    },
    {
      title: 'Base plana ciruela del cabello',
      instruction:
        'Rellená de forma pareja todo el bob, el flequillo y las puntas con un tono ciruela oscuro uniforme respetando el contorno de las orejas.',
      tip: 'Avanzá siguiendo la caída de los mechones para cubrir toda la zona sin dejar huequitos claros.',
      action: 'color'
    },
    {
      title: 'Brillos lila y sombras del pelo',
      instruction:
        'Agregá la corona de reflejos lila cruzando la coronilla y el flequillo, y sumá sombras profundas detrás del cuello y en la cara interna de las puntas.',
      tip: 'Esos destellos en forma de zigzag sobre el ciruela oscuro le dan textura sedosa al cabello anime.',
      action: 'color'
    },
    {
      title: 'Cuello bordó y remera blanca',
      instruction:
        'Pintá las solapas del cuello alto en rojo bordó con su ribete gris clarito y sombreá apenas con gris suave el escote de la remera blanca.',
      tip: 'El contraste entre el cuello bordó y la remera clara enmarca la cara y destaca la sonrisa.',
      action: 'color'
    },
    {
      title: 'Campera deportiva y cierre final',
      instruction:
        'Completá el cuerpo crema de la campera, las franjas y el panel en V bordó, el cierre metálico gris y las sombras de los pliegues para terminar tu personaje valiente.',
      tip: '¡Espectacular! Podés probar otros colores de ojos y campera para crear todo un equipo deportivo.',
      action: 'color'
    }
  ],
  strokes: []
};
