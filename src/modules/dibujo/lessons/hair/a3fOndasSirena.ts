import type { DrawingLesson } from '../../types';

const ANIME_MATERIALS = [
  'Lápiz celeste o HB suave',
  'Lápiz 2B y goma blanca',
  'Microfibra o marcador negro fino',
  'Lápices o marcadores de colores'
];

const SLUG = 'ondas-largas-sirena';

/** Lección A3f: Ondas Largas de Sirena (promovida desde A3-2 · 30 micro-pasos) */
export const A3F_LESSON: DrawingLesson = {
  id: 'anime-ondas-largas-sirena',
  code: 'A3f',
  levelId: 'nivel-anime-pelos',
  order: 50,
  title: 'Ondas Largas de Sirena',
  subtitle: 'Melena larga ondulada en tono aguamarina con hebilla de perla',
  emoji: '🐚',
  category: 'anime-pelos',
  difficulty: 'Intermedio',
  durationMinutes: 22,
  materials: ANIME_MATERIALS,
  coverImage: `./images/dibujo/anime/${SLUG}-paso-30.webp`,
  stepImages: Array.from({ length: 30 }, (_, i) => `./images/dibujo/anime/${SLUG}-paso-${i + 1}.webp`),
  steps: [
    {
      title: 'Óvalo base del cráneo',
      instruction:
        'Con lápiz celeste suave trazá un óvalo vertical centrado en la hoja para ubicar el volumen principal de la cabeza.',
      tip: 'Apoyá apenas la punta así después podés corregir y borrar las guías sin dejar surcos en el papel.',
      action: 'suave'
    },
    {
      title: 'Eje de simetría y línea de ojos',
      instruction:
        'Bajá una línea vertical recta por el medio desde arriba hasta el pecho y cruzala con una horizontal a la altura de los ojos.',
      tip: 'Esta cruz central te ayuda a que las ondas de los dos lados y la mirada te queden bien equilibradas.',
      action: 'suave'
    },
    {
      title: 'Óvalos guía de ojos y cejas',
      instruction:
        'A ambos lados del eje dibujá dos óvalos suaves para encajar los ojos y sumá arriba dos arcos finitos para marcar las cejas.',
      tip: 'Dejá aproximadamente el ancho de un ojo libre en el medio para respetar las proporciones dulces del anime.',
      action: 'suave'
    },
    {
      title: 'Mandíbula, mentón y orejas',
      instruction:
        'Desde los costados del óvalo bajá dos curvas suaves que se unan en un mentón delicado sobre el eje y marcá el asomo de ambas orejas.',
      tip: 'La oreja derecha se ve un poquito más que la izquierda porque el mechón frontal tapa casi toda la otra.',
      action: 'suave'
    },
    {
      title: 'Rasgos, hebilla y silueta ondulada',
      instruction:
        'Ubicá una rayita chiquita para la nariz, la sonrisa curva, el trazo inclinado de la hebilla de perlas y el contorno envolvente de la melena con sus ondas en S.',
      tip: 'Dejá bastante aire entre el óvalo del cráneo y el arco exterior del pelo para que la melena tenga volumen real.',
      action: 'suave'
    },
    {
      title: 'Cuello, hombros, escote y lazo',
      instruction:
        'Trazá el cuello simétrico, la caída suave de los hombros, el escote redondeado de la blusa y una guía simple de rombo y lazos en el centro.',
      tip: '¡Bárbaro, Oli! Ya tenés toda la estructura celeste armada para empezar a pasar el boceto en grafito.',
      action: 'suave'
    },
    {
      title: 'Contorno de mejillas y mentón',
      instruction:
        'Con lápiz grafito pasá en limpio las mejillas redondeadas y el mentón dulce, apoyándolo justo sobre el eje vertical.',
      tip: 'Hacé cada costado en un trazo continuo y liviano para que la carita se vea suave y pareja.',
      action: 'normal'
    },
    {
      title: 'Orejas, cuello y clavículas',
      instruction:
        'Bocetá las orejas que asoman detrás de los mechones, las dos líneas curvas del cuello y los trazos delicados de las clavículas.',
      tip: 'Apenas insinuá las clavículas con dos líneas finitas: eso solo ya le da volumen real al pecho.',
      action: 'normal'
    },
    {
      title: 'Pestañas superiores y párpados',
      instruction:
        'Dibujá el arco grueso de las pestañas superiores en ambos ojos, las colitas exteriores levantadas y las marquitas suaves de abajo.',
      tip: 'Acomodá las dos pestañas a la misma altura mirando la cruz celeste para lograr una mirada serena.',
      action: 'normal'
    },
    {
      title: 'Iris, pupilas y círculos de luz',
      instruction:
        'Dentro de cada ojo trazá el círculo del iris, la pupila ovalada en el centro y los dos circulitos de brillo arriba a la izquierda.',
      tip: 'Repetir la misma posición del brillo en los dos ojos le da una expresión tierna y bien enfocada.',
      action: 'normal'
    },
    {
      title: 'Cejas suaves, naricita y sonrisa',
      instruction:
        'Agregá los dos arcos finitos de las cejas, la rayita mínima vertical de la nariz y la curva tranquila de la sonrisa.',
      tip: 'Dibujá las cejas con poquita presión así no compiten con el protagonismo de los ojos y las ondas.',
      action: 'normal'
    },
    {
      title: 'Flequillo liviano sobre la frente',
      instruction:
        'Bajá los mechones del flequillo en punta, abriéndolos suave hacia los costados y dejando entrever la frente entre las mechas.',
      tip: 'Alterná mechones anchos y finitos para que el flequillo se vea sedoso y con movimiento natural.',
      action: 'normal'
    },
    {
      title: 'Hebilla de perlas y ondas frontales',
      instruction:
        'Colocá las cuatro perlas redondas inclinadas sobre la sien derecha y bajá los dos mechones internos en forma de S que caen sobre el pecho.',
      tip: 'Dibujá las perlas bien pegaditas entre sí siguiendo una diagonal suave hacia la oreja.',
      action: 'normal'
    },
    {
      title: 'Coronilla y cascada de ondas largas',
      instruction:
        'Completá el arco superior de la coronilla y toda la melena larga ondulada que se abre hacia afuera en rizos y puntas con forma de ola.',
      tip: 'Imaginá el recorrido como una letra S larga: así cada mechón acompaña al de al lado sin verse rígido.',
      action: 'normal'
    },
    {
      title: 'Escote con frunces y moño central',
      instruction:
        'Trazá el doble borde del escote redondeado, las rayitas radiales del frunce suave y el lazo anudado con las cintas cayendo hacia abajo.',
      tip: 'Orientá cada frunce hacia el centro de la cara para que la tela acompañe la curva real del cuello.',
      action: 'normal'
    },
    {
      title: 'Hombros, mangas y pliegues de la blusa',
      instruction:
        'Cerrá el boceto con la caída de los hombros, las costuras de las mangas y los pliegues suaves de la tela junto al torso.',
      tip: '¡Genial! Ya tenés el dibujo entero en grafito, proporcionado y listo para la tinta final.',
      action: 'normal'
    },
    {
      title: 'Tinta firme en ojos completos',
      instruction:
        'Con microfibra negra delineá el arco grueso de las pestañas superiores, el borde de cada iris, las pupilas y las pestañitas inferiores.',
      tip: 'Apoyá la muñeca cómoda antes de pasar el trazo: los ojos limpios son el alma del retrato.',
      action: 'firme'
    },
    {
      title: 'Tinta en cejas, nariz y sonrisa',
      instruction:
        'Pasá a tinta las dos cejas delicadas, el toque mínimo de la nariz y la sonrisa suave con pulso liviano.',
      tip: 'Usá la punta fina sin apretar demasiado para que estos rasgos mantengan toda su dulzura.',
      action: 'firme'
    },
    {
      title: 'Tinta en rostro, orejas y cuello',
      instruction:
        'Entintá el contorno de las mejillas y el mentón, las orejas que asoman detrás del pelo, el cuello y las dos líneas de las clavículas.',
      tip: 'Frená justo donde la línea de la cara o del cuello se esconde detrás de un mechón ondulado.',
      action: 'firme'
    },
    {
      title: 'Tinta en flequillo y hebilla de perlas',
      instruction:
        'Repasá en negro los mechones del flequillo y contorneá una por una las cuatro perlitas redondas de la hebilla lateral.',
      tip: 'Aflojá la presión al salir de cada punta del flequillo para que termine afilada y liviana.',
      action: 'firme'
    },
    {
      title: 'Tinta en las ondas que enmarcan la cara',
      instruction:
        'Delineá los dos mechones internos en forma de S que bajan delante de los hombros y se curvan en espiral hacia las puntas.',
      tip: 'Acompañá cada curva moviendo el antebrazo entero: las ondas largas te van a salir mucho más fluidas.',
      action: 'firme'
    },
    {
      title: 'Tinta en coronilla y ondas exteriores',
      instruction:
        'Entintá el arco de la cabeza, las divisiones internas de la melena y el contorno ondulado exterior hasta las últimas puntas de abajo.',
      tip: 'Apretá apenas un poquito más en la silueta de afuera para darle fuerza a la forma de sirena.',
      action: 'firme'
    },
    {
      title: 'Tinta en escote, lazo y blusa',
      instruction:
        'Terminá el entintado con el doble borde del escote, los frunces, el moño completo, sus cintas, los hombros y las mangas.',
      tip: 'Esperá unos segundos a que seque bien la tinta antes de pasar la goma para no arrastrar manchas.',
      action: 'firme'
    },
    {
      title: 'Borrá las guías celestes y el lápiz',
      instruction:
        'Pasá la goma blanca con suavidad por toda la hoja hasta eliminar los óvalos celestes y el grafito, dejando solamente la tinta pura y limpia.',
      tip: '¡Mirá qué prolijo quedó! Ya parece una lámina lista para llenar de color.',
      action: 'goma'
    },
    {
      title: 'Base de piel, rubor y rayitas suaves',
      instruction:
        'Pintá el rostro, los huequitos de la frente, las orejas, el cuello y el escote en durazno clarito, sumando sombra bajo el mentón y rubor rosado con sus rayitas.',
      tip: 'Dejá sin pintar la parte blanca de los ojos, la blusa y las perlas para trabajarlos en sus propios pasos.',
      action: 'color'
    },
    {
      title: 'Ojos aguamarina con destellos',
      instruction:
        'Rellená los iris en degradé de petróleo oscuro arriba hacia aguamarina luminoso abajo, oscurecé las pupilas y dejá intactos los brillos blancos.',
      tip: 'El contraste entre la parte alta oscura y el brillo de abajo hace que los ojos parezcan de cristal.',
      action: 'color'
    },
    {
      title: 'Color base aguamarina del pelo',
      instruction:
        'Aplicá una primera capa pareja de verde aguamarina pastel por toda la melena ondulada, respetando la frente, las orejas, el cuello y la hebilla.',
      tip: 'Mové el lápiz o marcador siguiendo la caída curva de las ondas para preparar mejor el sombreado.',
      action: 'color'
    },
    {
      title: 'Brillos y sombras en las ondas',
      instruction:
        'Oscurecé con verde azulado suave debajo del flequillo, atrás del cuello y en los huecos internos de cada ola, dejando franjas más claras en la parte curva.',
      tip: 'Alternar sombra y luz en cada curva es el secreto para que las ondas largas parezcan reales y brillantes.',
      action: 'color'
    },
    {
      title: 'Hebilla de perlas, escote y lazo',
      instruction:
        'Coloreá las cuatro perlitas con crema cálido y un toque de sombra abajo, pintá el borde del escote en marfil y dale volumen al lazo del centro.',
      tip: 'Dejá un puntito casi blanco arriba de cada perla para simular su brillo nacarado.',
      action: 'color'
    },
    {
      title: 'Blusa crema y acabado final',
      instruction:
        'Completá la blusa y las mangas en tono crema suave con sombras sutiles en los pliegues y debajo de los mechones que caen sobre los hombros.',
      tip: '¡Espectacular, Oli! Lograste unas ondas largas de sirena llenas de movimiento, luz y delicadeza.',
      action: 'color'
    }
  ],
  strokes: []
};
