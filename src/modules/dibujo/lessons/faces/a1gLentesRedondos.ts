import type { DrawingLesson } from '../../types';

const ANIME_MATERIALS = [
  'Lápiz celeste o HB suave',
  'Lápiz 2B y goma blanca',
  'Microfibra o marcador negro fino',
  'Lápices o marcadores de colores'
];

const SLUG = 'rostro-lentes-redondos';

/** Lección A1g: Rostro con Lentes Redondos (promovida desde A1-3 · 30 micro-pasos) */
export const A1G_LESSON: DrawingLesson = {
  id: 'anime-rostro-lentes-redondos',
  code: 'A1g',
  levelId: 'nivel-anime-caras',
  order: 32,
  title: 'Rostro con Lentes Redondos',
  subtitle: 'Chica anime frontal con lentes redondos, melena lavanda y sonrisa cálida',
  emoji: '👓',
  category: 'anime-caras',
  difficulty: 'Base',
  durationMinutes: 20,
  materials: ANIME_MATERIALS,
  coverImage: `./images/dibujo/anime/${SLUG}-paso-30.webp`,
  stepImages: Array.from({ length: 30 }, (_, i) => `./images/dibujo/anime/${SLUG}-paso-${i + 1}.webp`),
  steps: [
    {
      title: 'Óvalo base de la cabeza',
      instruction:
        'Con lápiz celeste suave trazá un óvalo vertical centrado en la hoja para encajar el volumen principal del cráneo.',
      tip: 'Apoyá apenas el lápiz así después podés corregirlo y borrarlo fácil sin marcar el papel.',
      action: 'suave'
    },
    {
      title: 'Eje vertical y línea de ojos',
      instruction:
        'Bajá una línea vertical recta por el medio desde arriba hasta el pecho y cruzala con una horizontal a la altura media-baja para ubicar los ojos.',
      tip: 'Esta cruz es tu mejor aliada para que los dos lentes y las pupilas te queden súper simétricos.',
      action: 'suave'
    },
    {
      title: 'Ojos, aros guía y cejas',
      instruction:
        'Apoyá dos óvalos chicos para los ojos, rodealos con dos marcos redondeados más grandes para los lentes y sumá los dos arcos suaves de las cejas arriba.',
      tip: 'Dejá casi el ancho de un ojo libre entre los dos aros: ahí va a calzar el puente de los lentes.',
      action: 'suave'
    },
    {
      title: 'Mandíbula y orejas asomando',
      instruction:
        'Desde los costados de los aros bajá dos curvas suaves que se junten en un mentón dulce sobre el eje central y marcá dos arcos chiquitos para las orejas.',
      tip: 'Redondeá bien las mejillas para darle esa expresión amable y juvenil del estilo anime.',
      action: 'suave'
    },
    {
      title: 'Nariz, sonrisa y volumen del bob',
      instruction:
        'Ubicá una rayita mínima para la nariz, una curva suave para la sonrisa y dibujá el contorno envolvente de la melena bob por arriba y a los costados.',
      tip: 'Dejá bastante aire entre el óvalo del cráneo y el arco del pelo: la melena siempre tiene volumen propio.',
      action: 'suave'
    },
    {
      title: 'Cuello, hombros y guía del lazo',
      instruction:
        'Trazá el cuello simétrico, la caída suave de los hombros, la curva doble del cuello del suéter y dos triángulos simples para ubicar el moño.',
      tip: '¡Espectacular, Oli! Ya tenés toda la estructura celeste lista para empezar el boceto a lápiz.',
      action: 'suave'
    },
    {
      title: 'Contorno de la carita y mentón',
      instruction:
        'Con lápiz grafito pasá en limpio las mejillas y el mentón por debajo de los lentes, afinando la curva simétrica sobre el eje vertical.',
      tip: 'Si hacés el trazo en un solo movimiento continuo, la línea de la mandíbula queda mucho más pareja.',
      action: 'normal'
    },
    {
      title: 'Orejas, cuello y clavículas',
      instruction:
        'Agregá los pedacitos de orejas que se asoman detrás de las mejillas, las dos líneas del cuello y las marcas suaves de las clavículas.',
      tip: 'No cargues demasiado las clavículas: apenas dos curvas finas ya le dan volumen real al pecho.',
      action: 'normal'
    },
    {
      title: 'Ojos grandes, pestañas e iris',
      instruction:
        'Bocetá ambos ojos con pestañas superiores marcadas, iris redondos, pupilas centrales, circulitos de brillo y los dos puntitos de las pestañas inferiores.',
      tip: 'Fijate que los dos circulitos blancos grandes queden alineados en la misma dirección en ambos ojos.',
      action: 'normal'
    },
    {
      title: 'Cejas, nariz, sonrisa y rubor',
      instruction:
        'Dibujá los dos arcos finos de las cejas, la naricita vertical mínima, la sonrisa tranquila y las rayitas inclinadas del rubor en las mejillas.',
      tip: 'Hacé las rayitas del rubor cortitas y livianas para que se sientan tiernas y sutiles.',
      action: 'normal'
    },
    {
      title: 'Aros redondos, puente y patillas',
      instruction:
        'Trazá el doble contorno de los lentes redondos, el puente curvo del centro, las bisagras de los costados y las dos plaquetas de la nariz.',
      tip: 'Mantené el grosor parejo en todo el aro para que el armazón se vea delicado y bien construido.',
      action: 'normal'
    },
    {
      title: 'Flequillo sobre la frente',
      instruction:
        'Bajá los mechones del flequillo con puntas afiladas que se abran hacia los lados y rocen suavemente las cejas y el borde superior de los lentes.',
      tip: 'Alterná mechones anchos y finitos para que el flequillo se vea natural y con movimiento.',
      action: 'normal'
    },
    {
      title: 'Mechones laterales del bob',
      instruction:
        'Enmarcá la carita con las tiras internas de pelo que caen curvas a cada lado y se meten suavemente hacia adentro cerca del cuello.',
      tip: 'Dejá que las puntas se curven mirando hacia el mentón: esa forma abraza el rostro y le da marco.',
      action: 'normal'
    },
    {
      title: 'Contorno completo de la melena',
      instruction:
        'Completá la copa redonda desde la raya del medio, el contorno exterior del bob y las puntitas sueltas de abajo con sus pliegues internos.',
      tip: 'Empezá los trazos largos desde la coronilla así se nota que toda la melena nace del mismo punto.',
      action: 'normal'
    },
    {
      title: 'Cuello acanalado del suéter',
      instruction:
        'Dibujá el borde redondeado del cuello del suéter y repartí las rayitas radiales del tejido acanalado acompañando toda la curva.',
      tip: 'Cada rayita apunta hacia el centro de la cara: así el tejido sigue perfecto la forma del cuello.',
      action: 'normal'
    },
    {
      title: 'Lazo, botón y hombros del suéter',
      instruction:
        'Cerrá el boceto con el nudo y las dos vueltas del lazo, las cintas cayendo al frente, el botón redondo en la tira central y los hombros con pliegues.',
      tip: '¡Genial! Ya tenés todo el boceto en grafito completo y proporcionado para entintar.',
      action: 'normal'
    },
    {
      title: 'Tinta firme en ojos y pestañas',
      instruction:
        'Con microfibra negra pasá en limpio el arco grueso de las pestañas superiores, el borde de los iris, las pupilas y las pestañitas de abajo.',
      tip: 'Respirá tranquilo y apoyá la muñeca firme: los ojos son el foco que da vida a todo el retrato.',
      action: 'firme'
    },
    {
      title: 'Tinta en cejas, nariz y sonrisa',
      instruction:
        'Entintá las dos cejas delicadas, el puntito de la nariz, la sonrisa curva y repasá muy suavecito las rayitas diagonales del rubor.',
      tip: 'Para la nariz y la sonrisa usá la punta más fina para mantener una expresión dulce y serena.',
      action: 'firme'
    },
    {
      title: 'Tinta en los lentes redondos',
      instruction:
        'Delineá con calma el doble aro de ambos lentes, el puente central, las bisagras laterales y las dos plaquetas pequeñas junto a la nariz.',
      tip: 'Si girás apenas la hoja, tu mano acompaña mejor la curva redonda de cada lente.',
      action: 'firme'
    },
    {
      title: 'Tinta en carita, orejas y cuello',
      instruction:
        'Pasá a tinta limpia la curva de la mandíbula y el mentón, las orejas que asoman detrás del pelo, el cuello y las dos líneas de las clavículas.',
      tip: 'Asegurate de cortar la línea justo donde se esconde detrás del armazón o del pelo.',
      action: 'firme'
    },
    {
      title: 'Tinta en flequillo y mechones medios',
      instruction:
        'Entintá las puntas del flequillo y los mechones internos del bob que caen a ambos lados de los lentes y enmarcan el rostro.',
      tip: 'Aflojá la presión al llegar a cada punta para que los mechones terminen finitos y livianos.',
      action: 'firme'
    },
    {
      title: 'Tinta en la melena exterior',
      instruction:
        'Repasá la raya del medio, el contorno general de la cabeza, las curvas largas de los costados y todas las puntas inferiores de la melena.',
      tip: 'Podés darle apenas un poquito más de firmeza al borde exterior para destacar la silueta del pelo.',
      action: 'firme'
    },
    {
      title: 'Tinta en cuello, lazo y hombros',
      instruction:
        'Terminá el entintado con el cuello acanalado, el moño completo, las cintas, la tira con el botón redondo y el contorno suave de los hombros.',
      tip: 'Dejá secar unos segundos la microfibra antes de pasar la goma para no manchar el papel.',
      action: 'firme'
    },
    {
      title: 'Borrá las guías celestes y el lápiz',
      instruction:
        'Con goma blanca limpia pasá suave por toda la hoja hasta quitar los óvalos celestes y los restos de grafito, dejando la tinta pura y nítida.',
      tip: '¡Miralo qué prolijo! Ya parece una lámina lista para colorear.',
      action: 'goma'
    },
    {
      title: 'Base de piel, rubor y cuello',
      instruction:
        'Pintá la cara, los huequitos de la frente, las orejas, el cuello y el escote en durazno clarito, sumando sombra suave bajo el mentón y rubor rosado en las mejillas.',
      tip: 'Dejá en blanco el interior de los ojos y los aros vacíos de los lentes para colorearlos después.',
      action: 'color'
    },
    {
      title: 'Ojos celestes con brillos',
      instruction:
        'Rellená ambos iris en degradé celeste hacia azul profundo arriba, pintá las pupilas oscuras y conservá intactos los destellos blancos.',
      tip: 'Concentrá el azul más oscuro debajo del párpado superior para que la mirada se vea luminosa.',
      action: 'color'
    },
    {
      title: 'Color base lavanda del pelo',
      instruction:
        'Aplicá una primera capa pareja de color lavanda pastel por todo el bob, respetando la frente, las orejas, el cuello y los lentes.',
      tip: 'Pasá el lápiz o marcador siguiendo la caída curva de los mechones para preparar el sombreado.',
      action: 'color'
    },
    {
      title: 'Luces y sombras del pelo lavanda',
      instruction:
        'Sumá violeta apenas más oscuro debajo del flequillo, atrás del cuello y en las puntas, y dejá una franja de luz clarita en la curva superior de la melena.',
      tip: 'Esa banda clara curva le da al cabello anime el brillo sedoso que lo hace saltar de la hoja.',
      action: 'color'
    },
    {
      title: 'Armazón marrón y reflejos de cristal',
      instruction:
        'Coloreá los aros redondos, el puente y las patillas en marrón chocolate cálido, y agregá una banda diagonal translúcida blanca cruzando cada cristal.',
      tip: 'Ese reflejo diagonal sobre el iris hace que al instante se sientan como verdaderos lentes de vidrio.',
      action: 'color'
    },
    {
      title: 'Suéter crema, lazo celeste y toque final',
      instruction:
        'Completá el suéter y el cuello acanalado en crema suave con sombras sutiles en los pliegues, pintá el lazo en celeste apagado y dejá el botón clarito.',
      tip: '¡Impresionante, Oli! Terminaste un retrato anime súper dulce y prolijo con lentes redondos.',
      action: 'color'
    }
  ],
  strokes: []
};
