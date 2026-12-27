import type { DrawingLesson } from '../../types';

const ANIME_MATERIALS = [
  'Lápiz celeste o HB suave',
  'Lápiz 2B y goma blanca',
  'Microfibra o marcador negro fino',
  'Lápices o marcadores de colores'
];

const SLUG = 'dudando-pensativa';

/** Lección A2j: Dudando Pensativa (promovida desde A2-7 · 30 micro-pasos) */
export const A2J_LESSON: DrawingLesson = {
  id: 'anime-dudando-pensativa',
  code: 'A2j',
  levelId: 'nivel-anime-expresiones',
  order: 45,
  title: 'Dudando Pensativa',
  subtitle: 'Cabeza ladeada, ceja arqueada y mano en el mentón con expresión curiosa',
  emoji: '🤔',
  category: 'anime-expresiones',
  difficulty: 'Intermedio',
  durationMinutes: 20,
  materials: ANIME_MATERIALS,
  coverImage: `./images/dibujo/anime/${SLUG}-paso-30.webp`,
  stepImages: Array.from({ length: 30 }, (_, i) => `./images/dibujo/anime/${SLUG}-paso-${i + 1}.webp`),
  steps: [
    {
      title: 'Óvalo ladeado de la cabeza',
      instruction:
        'Con lápiz celeste suave trazá un óvalo amplio inclinado levemente hacia la izquierda para marcar el cráneo de la chica pensativa.',
      tip: 'No aprietes el lápiz: esa inclinación de unos pocos grados ya transmite curiosidad desde el primer trazo.',
      action: 'suave'
    },
    {
      title: 'Eje inclinado y línea de ojos',
      instruction:
        'Dibujá el eje vertical siguiendo la inclinación del óvalo hasta el mentón y cruzalo con una línea horizontal ascendente para ubicar los ojos.',
      tip: 'Mantené ambas líneas formando una cruz perpendicular así los rasgos no se te tuercen.',
      action: 'suave'
    },
    {
      title: 'Óvalos oculares y cejas asimétricas',
      instruction:
        'Apoyá dos óvalos sobre la línea guía (el izquierdo un poco más bajo que el derecho) y marcá una ceja izquierda levemente fruncida junto con la derecha bien arqueada.',
      tip: 'La asimetría entre las dos cejas es el secreto principal de la cara de duda en el anime.',
      action: 'suave'
    },
    {
      title: 'Mandíbula, mentón y orejas',
      instruction:
        'Cerrá la parte baja de la cara uniendo las mejillas con un mentón suave y ladeado, y agregá dos arquitos chicos para las orejas a los costados.',
      tip: 'La oreja derecha asoma más arriba por el giro de la cabeza; la izquierda queda casi escondida.',
      action: 'suave'
    },
    {
      title: 'Nariz, boquita ondulada y melena guía',
      instruction:
        'Ubicá una rayita diminuta para la nariz, una curva ondulada cortita para la boca indecisa y trazá por fuera el arco continuo del volumen del pelo.',
      tip: 'Pensá la melena como un casco esponjoso que envuelve el cráneo dejando aire alrededor.',
      action: 'suave'
    },
    {
      title: 'Cuello, hombros y mano en el mentón',
      instruction:
        'Bajá las guías del cuello, el arco del escote, los hombros redondeados y sumá un óvalo bajo el mentón con el índice extendido y el antebrazo diagonal.',
      tip: '¡Impecable, Oli! Ya tenés toda la estructura celeste armada y bien equilibrada para bocetar.',
      action: 'suave'
    },
    {
      title: 'Contorno del rostro, orejas y cuello',
      instruction:
        'Con lápiz grafito delineá la curva fina de las mejillas y el mentón, las orejas que asoman entre el cabello y las líneas cortas del cuello.',
      tip: 'Hacé el trazo del mentón bien continuo para que luego la mano apoye con naturalidad.',
      action: 'normal'
    },
    {
      title: 'Párpados y pestañas superiores',
      instruction:
        'Bocetá la forma almendrada de ambos ojos engrosando la pestaña superior, sumando los piquitos laterales y unas rayitas delicadas en el borde inferior.',
      tip: 'Incliná levemente las pestañas siguiendo la línea celeste para conservar la mirada ladeada.',
      action: 'normal'
    },
    {
      title: 'Iris, pupilas y brillos circulares',
      instruction:
        'Dentro de cada ojo trazá el óvalo vertical del iris, la pupila central y el círculo de luz en la esquina superior izquierda.',
      tip: 'Dejá los brillos en la misma posición en ambos ojos para que la iluminación se sienta coherente.',
      action: 'normal'
    },
    {
      title: 'Cejas expresivas, nariz y boca dudosa',
      instruction:
        'Marcá la ceja izquierda más baja y pensativa, la derecha alta en arco curioso, el puntito suave de la nariz y la boquita ondulada hacia abajo.',
      tip: 'No unas del todo la línea de la boca: un pequeño corte en el medio le da un toque muy delicado.',
      action: 'normal'
    },
    {
      title: 'Mano apoyada en el mentón',
      instruction:
        'Dibujá el pulgar hacia arriba, el dedo índice estirado rozando el mentón, los tres dedos plegados uno sobre otro y la palma bajando hacia la muñeca.',
      tip: 'Agrupá primero los dedos doblados como tres almohaditas escalonadas para que no te queden rígidos.',
      action: 'normal'
    },
    {
      title: 'Flequillo sobre la frente',
      instruction:
        'Trazá los mechones sueltos del flequillo cayendo en curva sobre la frente y cruzando suavemente por encima de ambas cejas.',
      tip: 'Variá el largo y el grosor de cada punta para que el pelo se vea liviano y natural.',
      action: 'normal'
    },
    {
      title: 'Mechones laterales junto a las mejillas',
      instruction:
        'Bajá los mechones curvos que enmarcan los costados de la cara, rozando ambas mejillas y rodeando las orejas con puntas afiladas.',
      tip: 'Curvá las puntas internas hacia el cuello así abrazan la forma de la cabeza.',
      action: 'normal'
    },
    {
      title: 'Corona y puntas onduladas del pelo',
      instruction:
        'Completá toda la melena media trazando la parte alta redondeada, las líneas suaves de división y las puntas abiertas hacia afuera en los hombros.',
      tip: 'Soltá la muñeca en las puntas rebeldes de los costados para sumar movimiento.',
      action: 'normal'
    },
    {
      title: 'Cuello de la remera y puño acanalado',
      instruction:
        'Bocetá el borde redondo de la remera debajo del cuello, las solapas acanaladas del saco con sus rayitas paralelas y el puño tejido en la muñeca.',
      tip: 'Separá las rayitas del tejido siguiendo la curva del borde para que parezca lana de verdad.',
      action: 'normal'
    },
    {
      title: 'Saco de punto, pliegues y botones',
      instruction:
        'Terminá el grafito dibujando los hombros caídos, la manga doblada del brazo levantado, los pliegues suaves de la tela y los dos botones redondos.',
      tip: '¡Genial! Tu dibujo en grafito está listo y completo para pasar a la microfibra.',
      action: 'normal'
    },
    {
      title: 'Entintado de los ojos expresivos',
      instruction:
        'Con microfibra negra repasá ambos ojos con pulso firme, definiendo las pestañas curvas, los iris, las pupilas y el contorno de los brillos blancos.',
      tip: 'Apoyá el borde de la mano sobre el papel para que las curvas redondas del iris te salgan parejas.',
      action: 'firme'
    },
    {
      title: 'Cejas, nariz y boquita en tinta',
      instruction:
        'Pasá a tinta las dos cejas con su ángulo diferente, el puntito mínimo de la nariz y los trazos cortitos de la boca pensativa.',
      tip: 'Usá muy poca presión en la nariz y la boca para no endurecer la expresión dulce.',
      action: 'firme'
    },
    {
      title: 'Rostro, orejas, cuello y mano en tinta',
      instruction:
        'Delineá en firme el contorno de la cara, las dos orejas, el cuello y cada dedo de la mano apoyada en el mentón con el índice estirado.',
      tip: 'Girar apenitas la hoja te ayuda muchísimo a entintar los nudillos curvos sin temblar.',
      action: 'firme'
    },
    {
      title: 'Flequillo y mechones laterales en tinta',
      instruction:
        'Entintá los mechones del flequillo sobre la frente y las mechas internas que enmarcan las mejillas dejando puntas bien finitas.',
      tip: 'Levantá rápido la microfibra al final de cada mechón para conseguir terminaciones afiladas.',
      action: 'firme'
    },
    {
      title: 'Melena exterior y puntas en tinta',
      instruction:
        'Repasá la curva superior del cabello, las líneas internas que marcan el volumen y los mechones sueltos que caen sobre los hombros.',
      tip: 'Respetá los espacios abiertos entre las mechas del flequillo para que la cabeza conserve aire.',
      action: 'firme'
    },
    {
      title: 'Remera, cuello y puño acanalado en tinta',
      instruction:
        'Pasá a tinta el cuello redondo de la remera interior, las tiras acanaladas del saco y el puño tejido que rodea la muñeca.',
      tip: 'Mantené las rayitas del tejido un poco más suaves que el contorno principal de la ropa.',
      action: 'firme'
    },
    {
      title: 'Saco completo y botones en tinta firme',
      instruction:
        'Cerrá el entintado repasando las mangas, los hombros, las arruguitas suaves de la tela y los dos botones circulares del frente.',
      tip: '¡Último trazo de tinta! Esperá unos segundos a que seque bien antes de usar la goma.',
      action: 'firme'
    },
    {
      title: 'Limpieza de las guías celestes',
      instruction:
        'Pasá la goma blanca con suavidad por toda la hoja hasta borrar las líneas celestes y el grafito, dejando únicamente la tinta limpia sobre el papel crema.',
      tip: 'Sujetá la hoja con la otra mano para que no se doble al limpiar cerca del puño y el pelo.',
      action: 'goma'
    },
    {
      title: 'Piel cálida, mano y rubor rosado',
      instruction:
        'Pintá con tono piel durazno suave la cara, los huequitos de la frente, las orejas, el cuello y toda la mano; sumá dos óvalos difuminados de rubor rosado en las mejillas.',
      tip: 'Dejá sin pintar la parte blanca de los ojos y la remera interior para que se mantengan bien luminosas.',
      action: 'color'
    },
    {
      title: 'Ojos color oliva y pestañas oscuras',
      instruction:
        'Rellená las pestañas superiores y pupilas en marrón muy oscuro, y pintá los iris degradando de oliva oscuro arriba a miel doradito abajo alrededor de los brillos blancos.',
      tip: 'Respetar los puntitos blancos hace que la mirada pensativa se llene de vida enseguida.',
      action: 'color'
    },
    {
      title: 'Base castaña plana del pelo',
      instruction:
        'Aplicá una primera mano pareja de marrón castaño medio sobre toda la melena, desde el flequillo hasta las puntas de los costados y los mechones detrás del cuello.',
      tip: 'No te preocupes todavía por las luces: primero buscá un color parejo que no tape las orejas.',
      action: 'color'
    },
    {
      title: 'Sombras y brillos del cabello',
      instruction:
        'Profundizá el pelo oscureciendo los mechones internos cerca del cuello y debajo del flequillo, y agregá manchitas claras de brillo en la curva alta y sobre las sienes.',
      tip: 'Seguí siempre la dirección en que cae cada mechón para que el brillo se vea sedoso y natural.',
      action: 'color'
    },
    {
      title: 'Base verde salvia del saco',
      instruction:
        'Pintá de verde salvia suave los hombros, las mangas, el puño acanalado, las solapas y los dos botones del saco, dejando la remera interior blanca y despejada.',
      tip: 'El verde salvia combina divino con el castaño cálido del pelo y los ojos oliva.',
      action: 'color'
    },
    {
      title: 'Sombras finales y toque de luz',
      instruction:
        'Sumá las sombras verde oliva en los pliegues de las mangas, el puño y debajo del pelo, matizá la remera blanca con gris muy suave y realzá los botones. ¡Terminaste!',
      tip: '¡Brillante, Oli! Lograste una expresión pensativa súper tierna con una mano muy difícil.',
      action: 'color'
    }
  ],
  strokes: []
};
