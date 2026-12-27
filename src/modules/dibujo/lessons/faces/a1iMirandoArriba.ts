import type { DrawingLesson } from '../../types';

const ANIME_MATERIALS = [
  'Lápiz celeste o HB suave',
  'Lápiz 2B y goma blanca',
  'Microfibra o marcador negro fino',
  'Lápices o marcadores de colores'
];

const SLUG = 'cara-mirando-arriba';

/** Lección A1i: Cara Mirando Arriba (promovida desde A1-5 · 30 micro-pasos) */
export const A1I_LESSON: DrawingLesson = {
  id: 'anime-cara-mirando-arriba',
  code: 'A1i',
  levelId: 'nivel-anime-caras',
  order: 34,
  title: 'Cara Mirando Arriba',
  subtitle: 'Rostro inclinado hacia el cielo con cabello rubio dorado y mirada curiosa',
  emoji: '🌤️',
  category: 'anime-caras',
  difficulty: 'Intermedio',
  durationMinutes: 20,
  materials: ANIME_MATERIALS,
  coverImage: `./images/dibujo/anime/${SLUG}-paso-30.webp`,
  stepImages: Array.from({ length: 30 }, (_, i) => `./images/dibujo/anime/${SLUG}-paso-${i + 1}.webp`),
  steps: [
    {
      title: 'Círculo base del cráneo',
      instruction:
        'Con lápiz celeste bien liviano trazá un círculo amplio desplazado apenitas hacia la derecha del centro para ubicar la cabeza en tres cuartos.',
      tip: 'No aprietes el lápiz: dejá aire arriba y a los costados para el volumen esponjoso del bob.',
      action: 'suave'
    },
    {
      title: 'Ejes curvos de la mirada hacia arriba',
      instruction:
        'Dibujá el eje vertical curvado ligeramente hacia la izquierda desde la coronilla hasta el mentón y cruzalo con una línea horizontal suavemente arqueada hacia arriba.',
      tip: 'Ese arco suave hacia arriba es el secreto para que la cara parezca mirar el cielo con naturalidad.',
      action: 'suave'
    },
    {
      title: 'Óvalos guía de ojos y cejas',
      instruction:
        'Ubicá dos óvalos sobre el eje horizontal —el izquierdo apenas más angosto por la perspectiva— y marcá dos arcos suaves arriba para situar las cejas.',
      tip: 'Separar bien los arcos de las cejas de los ojos abre la expresión y transmite asombro dulce.',
      action: 'suave'
    },
    {
      title: 'Mejillas, mentón y oreja en guía',
      instruction:
        'Bajá por la mejilla izquierda hasta un mentón chiquito y redondeado, subí la mandíbula hacia la derecha y dibujá una curvita lateral para la oreja.',
      tip: 'Acortá apenas el lado izquierdo del contorno para sostener el giro de tres cuartos.',
      action: 'suave'
    },
    {
      title: 'Naricita, sonrisa y arco del bob',
      instruction:
        'Agregá un trazo diminuto para la nariz, una media luna abierta para la sonrisa feliz y un gran arco exterior que envuelva el volumen total del cabello.',
      tip: 'Pensá el pelo como un casquito mullido separado del cráneo para que nunca quede aplastado.',
      action: 'suave'
    },
    {
      title: 'Cuello, escote marinero y hombros',
      instruction:
        'Trazá las dos líneas del cuello inclinado, el triángulo suave del escote marinero y la caída redondeada de ambos hombros hacia el borde inferior.',
      tip: '¡Impecable, Oli! Con todo el mapa celeste armado ya estás lista para bocetar en grafito.',
      action: 'suave'
    },
    {
      title: 'Contorno de mejillas y mentón',
      instruction:
        'Pasá al lápiz 2B y definí con un trazo continuo la curva dulce de la mejilla izquierda, el mentón delicado y la mandíbula derecha sobre tu guía celeste.',
      tip: 'Mové la muñeca fluida de arriba hacia abajo para que la línea de la cara salga suave y sin cortes.',
      action: 'normal'
    },
    {
      title: 'Oreja derecha y líneas del cuello',
      instruction:
        'Bocetá el contorno y los pliegues internos de la oreja derecha que asoma entre el pelo, y afirmá ambos bordes suaves del cuello bajo el mentón.',
      tip: 'Al mirar hacia arriba el cuello se alarga apenitas y se despega más claro de la mandíbula.',
      action: 'normal'
    },
    {
      title: 'Pestañas superiores e inferiores',
      instruction:
        'Delineá los arcos superiores bien arqueados y gruesos de ambos ojos con sus colitas externas, los párpados superiores finitos y los bordes inferiores.',
      tip: 'Controlá que la colita del ojo derecho apunte ligeramente hacia arriba acompañando la sonrisa.',
      action: 'normal'
    },
    {
      title: 'Iris, pupilas y brillitos',
      instruction:
        'Dentro de cada ojo dibujá el iris ovalado, la pupila centrada hacia arriba y los circulitos de luz que hacen que la mirada brille mirando al cielo.',
      tip: 'Dejá una franja blanca visible debajo del iris para reforzar la sensación de mirada elevada.',
      action: 'normal'
    },
    {
      title: 'Cejas, naricita, boca y rubor',
      instruction:
        'Sumá ambas cejas arqueadas, el palito cortito de la nariz, la boca abierta con su lengüita interior y las rayitas diagonales de rubor en ambas mejillas.',
      tip: 'Incliná todas las rayitas del rubor bien parejas y livianas para que sumen ternura sin recargar.',
      action: 'normal'
    },
    {
      title: 'Flequillo frontal en mechones',
      instruction:
        'Bocetá el flequillo cayendo desde la parte alta de la frente en mechones suaves con puntas livianas que se abren apenas entre las cejas.',
      tip: 'Variá el ancho de cada mechón para lograr un flequillo fresco y con movimiento natural.',
      action: 'normal'
    },
    {
      title: 'Mechones laterales del rostro',
      instruction:
        'Dibujá los mechones curvos que enmarcan la mejilla izquierda y los que bajan junto a la oreja derecha siguiendo el movimiento suave del bob.',
      tip: 'Curvar las puntas hacia el centro de la cara abrazando el mentón da un equilibrio precioso.',
      action: 'normal'
    },
    {
      title: 'Coronilla y puntas traseras del bob',
      instruction:
        'Completá el contorno superior redondeado de la coronilla, el mechón rebelde que vuela arriba a la izquierda y todas las puntas despeinadas detrás del cuello.',
      tip: 'Hacé que algunas puntas giren hacia afuera y otras hacia adentro para sumar aire y ligereza.',
      action: 'normal'
    },
    {
      title: 'Cuello marinero y doble cinta',
      instruction:
        'Trazá la solapa ancha en V del cuello marinero con sus líneas interiores paralelas bien prolijas para las dos franjas blancas características.',
      tip: 'Respetá la misma separación entre las cintas en ambos lados para que el uniforme se vea impecable.',
      action: 'normal'
    },
    {
      title: 'Camisa interior, hombros y mangas',
      instruction:
        'Cerrá el boceto dibujando el borde curvo de la camiseta interior, las líneas de clavícula, los hombros suaves y los pliegues livianos de las mangas.',
      tip: 'Revisá el equilibrio general del dibujo antes de pasar a la microfibra negra.',
      action: 'normal'
    },
    {
      title: 'Tinta en ojos, pestañas e iris',
      instruction:
        'Con microfibra negra repasá firme los arcos gruesos de pestañas, las colitas externas, el borde de cada iris, las pupilas y las burbujitas de brillo.',
      tip: 'Dejá secar unos segundos la tinta de los ojos antes de apoyar la mano para el resto de la cara.',
      action: 'firme'
    },
    {
      title: 'Tinta en cejas, nariz, boca y rubor',
      instruction:
        'Entintá las cejas finas, la naricita minimalista, la sonrisa abierta con su línea interior de lengua y las rayitas cortas de rubor con pulso muy liviano.',
      tip: 'Usá la punta apenas apoyada para las rayitas del rubor así quedan finísimas y delicadas.',
      action: 'firme'
    },
    {
      title: 'Tinta en rostro, oreja y cuello',
      instruction:
        'Repasá en un solo movimiento limpio el contorno de las mejillas y mentón, los pliegues de la oreja derecha, las líneas del cuello y la sombrita triangular bajo la barbilla.',
      tip: 'Esa sombrita negra diminuta justo bajo el mentón despega la cabeza con estilo manga profesional.',
      action: 'firme'
    },
    {
      title: 'Tinta en flequillo y laterales',
      instruction:
        'Pasá a tinta negra los mechones centrales del flequillo y las capas laterales del bob con trazos decididos que se afinan al llegar a cada punta.',
      tip: 'Levantá suavemente la lapicera al final de cada mechón para conseguir puntas afiladas y limpias.',
      action: 'firme'
    },
    {
      title: 'Tinta en coronilla y puntas del bob',
      instruction:
        'Entintá el arco principal de la coronilla, el mechoncito suelto de la izquierda, las hebras que flotan por afuera y todas las puntas traseras.',
      tip: 'Variar el largo de las líneas internas sugiere capas de pelo sin llenar la hoja de rayas.',
      action: 'firme'
    },
    {
      title: 'Tinta en cuello marinero y cintas',
      instruction:
        'Repasá la solapa marinera completa y seguí con calma las curvas paralelas de la doble franja blanca en ambos hombros.',
      tip: 'Girar apenitas la hoja te ayuda a lograr curvas más firmes y parejas en las cintas del cuello.',
      action: 'firme'
    },
    {
      title: 'Tinta en camisa y mangas',
      instruction:
        'Terminá el entintado repasando la camiseta interior, el escote, los bordes de ambos hombros y los pliegues suaves de las mangas.',
      tip: 'Mantené el grosor constante en la ropa para que toda la atención siga yendo a la mirada.',
      action: 'firme'
    },
    {
      title: 'Limpieza total con goma blanca',
      instruction:
        'Cuando te asegures de que la tinta secó por completo, pasá la goma blanca suavemente sobre toda la hoja para borrar las guías celestes y el grafito.',
      tip: 'Sostené firme el papel con la otra mano para que no se doble mientras borrás los bordes.',
      action: 'goma'
    },
    {
      title: 'Piel cálida, boca y rubor rosado',
      instruction:
        'Pintá el rostro, la frente que asoma entre el flequillo, la oreja, el cuello y el pecho en tono piel durazno, sumá la sombra suave bajo el mentón, el rubor rosado y la boca coral dejando los dientitos claros.',
      tip: 'Dejá los ojos totalmente en blanco en este paso para que el color celeste resalte enseguida.',
      action: 'color'
    },
    {
      title: 'Ojos azul cielo cristalinos',
      instruction:
        'Coloreá ambos iris en degradado azul cielo —más profundo arriba y luminoso abajo— respetando las pupilas oscuras y los brillos blancos bien nítidos.',
      tip: 'Esos destellos blancos sin pintar le dan vida inmediata a la expresión curiosa mirando arriba.',
      action: 'color'
    },
    {
      title: 'Base rubio dorado del cabello',
      instruction:
        'Aplicá una primera capa pareja de amarillo rubio dorado sobre toda la melena bob, el flequillo y el mechón superior sin salirte del borde negro.',
      tip: 'Pintá acompañando la caída de cada mechón para que la base quede lisa y súper prolija.',
      action: 'color'
    },
    {
      title: 'Luces y sombras del cabello rubio',
      instruction:
        'Sumá sombras dorado miel bajo el flequillo, detrás de las mejillas y en la nuca, y destacá brillos amarillo crema brillante en la parte alta de la coronilla.',
      tip: 'El contraste entre luces claras y puntas más cálidas hace que el rubio se vea sedoso y con volumen.',
      action: 'color'
    },
    {
      title: 'Cuello marinero celeste y franjas',
      instruction:
        'Rellená la solapa marinera con un celeste cielo suave y parejo dejando totalmente limpias en blanco las dos franjas paralelas que recorren el borde.',
      tip: 'Cuidar los bordes de las cintas blancas hace que el uniforme marinero quede súper nítido.',
      action: 'color'
    },
    {
      title: 'Sombras del uniforme y toque final',
      instruction:
        'Agregá el sombreado celeste grisáceo en los pliegues del cuello junto a la piel, completá el blanco suave de la blusa y las mangas, y pulí el contraste general del retrato.',
      tip: '¡Hermoso trabajo, Oli! Lograste una cara anime mirando hacia el cielo llena de luz y ternura.',
      action: 'color'
    }
  ],
  strokes: []
};
