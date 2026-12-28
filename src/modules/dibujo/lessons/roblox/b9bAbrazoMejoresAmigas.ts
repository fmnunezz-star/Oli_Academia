import type { DrawingLesson } from '../../types';

const ROBLOX_DUO_MATERIALS = [
  'Lápiz celeste o HB suave',
  'Lápiz 2B y goma blanca',
  'Microfibra o marcador negro fino',
  'Lápices o marcadores de colores'
];

const SLUG = 'duo-abrazo-mejores-amigas';

/** Lección B9b: Abrazo de Mejores Amigas (30 micro-pasos) */
export const B9B_LESSON: DrawingLesson = {
  id: `roblox-${SLUG}`,
  code: 'B9b',
  levelId: 'nivel-roblox-duos',
  order: 81,
  title: 'Abrazo de Mejores Amigas',
  subtitle: 'Dos amigas Roblox abrazándose de hombro con bob durazno, suéter manteca y jardinera celeste de jean',
  emoji: '🤗',
  category: 'roblox-duos',
  difficulty: 'Intermedio',
  durationMinutes: 25,
  materials: ROBLOX_DUO_MATERIALS,
  coverImage: `./images/dibujo/roblox/${SLUG}-paso-30.webp`,
  stepImages: Array.from({ length: 30 }, (_, i) => `./images/dibujo/roblox/${SLUG}-paso-${i + 1}.webp`),
  steps: [
    {
      title: 'Dos cabezas bien juntas al centro',
      instruction:
        'Con lápiz celeste suave trazá dos cabezas redondeadas tocándose apenas por la mejilla y marcá el eje vertical de cada una para que se inclinen con cariño.',
      tip: 'Juntar las sienes desde el boceto inicial ya transmite el abrazo sin necesidad de dibujar corazones.',
      action: 'suave'
    },
    {
      title: 'Guías de ojos cerrados y hombros',
      instruction:
        'Dibujá la curva horizontal media para las dos sonrisas felices y trazá la línea pareja de hombros justo debajo de cada mentón.',
      tip: 'Dejá ambas cabezas casi del mismo tamaño para equilibrar el peso del dúo.',
      action: 'suave'
    },
    {
      title: 'Suéter manteca, pollera y jardinera',
      instruction:
        'Planteá a la izquierda un torso cuadrado con pollera acampanada y a la derecha el bloque rectangular entero de la jardinera de jean sobre el vestido.',
      tip: 'La silueta continua de la jardinera contrasta súper lindo con el corte de cintura de la pollera.',
      action: 'suave'
    },
    {
      title: 'Brazos exteriores y manos en los hombros',
      instruction:
        'Bajá ambos brazos exteriores en diagonal con círculos para las manos en C, y marcá dos circulitos pequeños apoyados sobre los hombros opuestos para el abrazo.',
      tip: 'Esas dos manitos asomando desde atrás resuelven el abrazo de forma clara y súper tierna.',
      action: 'suave'
    },
    {
      title: 'Piernas Roblox y calzado cercano',
      instruction:
        'Trazá los dos pares de piernas anchas juntando las rodillas internas y agregá óvalos suaves para las chatitas con correa y las zapatillas celestes.',
      tip: 'Incliná la pierna exterior izquierda apenas hacia afuera para que el dúo se vea espontáneo.',
      action: 'suave'
    },
    {
      title: 'Bob esponjoso, ondas largas y piso',
      instruction:
        'Definí el globo redondeado del bob corto a la izquierda, la caída larga ondulada a la derecha y cerrá abajo con la elipse punteada del suelo.',
      tip: 'Mantené holgado el margen superior para la vincha celeste y los mechones sueltos.',
      action: 'suave'
    },
    {
      title: 'Carita feliz de la amiga izquierda',
      instruction:
        'Con lápiz de grafito dibujá las mejillas tiernas de la chica izquierda, sus ojos cerrados en dos arcos alegres, pestañitas suaves y una sonrisa pequeña.',
      tip: 'Un trazo suave en los extremos de cada ojo cerrado logra una risa súper cálida.',
      action: 'normal'
    },
    {
      title: 'Carita risueña de la amiga derecha',
      instruction:
        'Marcá el mismo gesto de ojos cerrados sonrientes en la amiga derecha junto con sus cejas relajadas y las mejillas sonrojadas.',
      tip: 'Espejar apenas el arco de ambas sonrisas refuerza la sensación de amistad cómplice.',
      action: 'normal'
    },
    {
      title: 'Bob durazno con hebillas de perla',
      instruction:
        'Bocetá el flequillo tupido del corte bob izquierdo, las puntas curvas hacia adentro y afuera alrededor del rostro y las dos hebillas finitas con perlas.',
      tip: 'Agrupá el flequillo en mechones desparejos en vez de trazos iguales tipo peine.',
      action: 'normal'
    },
    {
      title: 'Melena castaña y vincha ancha celeste',
      instruction:
        'Armá la raya al medio de la amiga derecha, la vincha ancha que cruza la cabeza y las ondas largas que caen por detrás del brazo blanco.',
      tip: 'Curvá el contorno de la vincha acompañando el volumen esférico de la coronilla.',
      action: 'normal'
    },
    {
      title: 'Suéter tejido y brazo abrazador izquierdo',
      instruction:
        'Trazá el cuello acanalado, el puño y el bajo del suéter manteca junto con la manga izquierda, la mano en C abierta y la mano amiga sobre el hombro.',
      tip: 'Respetá la forma de pinza curva característica de las manos Roblox.',
      action: 'normal'
    },
    {
      title: 'Pechera de la jardinera y brazo derecho',
      instruction:
        'Definí los tiradores con hebillas, el bolsillo delantero del peto, la manga blanca de la remera interior y la otra manito abrazando el hombro contrario.',
      tip: 'Mantené las dos correas alineadas con el centro del hombro para que se sientan reales.',
      action: 'normal'
    },
    {
      title: 'Pollera blanca tableada',
      instruction:
        'Dibujá la caída acampanada de la pollera izquierda con seis pliegues suaves que abren hacia el borde inferior y se apoyan junto a la jardinera.',
      tip: 'Incliná apenas los pliegues laterales acompañando la curva del ruedo.',
      action: 'normal'
    },
    {
      title: 'Falda denim de la jardinera',
      instruction:
        'Bocetá la pretina con presillas, el cierre central y los bolsillos laterales curvos del vestido de jean que baja recto hasta la mitad de los muslos.',
      tip: 'Dejá visibles las líneas finas de costura para transmitir el carácter denim.',
      action: 'normal'
    },
    {
      title: 'Piernas izquierdas y chatitas con correa',
      instruction:
        'Construí los bloques de las piernas de la chica izquierda, sus medias blancas dobladas y los zapatos bajos estilo Mary Jane con hebilla redondeada.',
      tip: 'Dejá ver el bisel interior del muslo derecho para acentuar el volumen 3D.',
      action: 'normal'
    },
    {
      title: 'Piernas derechas y zapatillas con cordones',
      instruction:
        'Cerrá las dos piernas de la amiga derecha, las medias cortitas acanaladas y las zapatillas bajas con suela gruesa blanca y tres cruces de cordones.',
      tip: 'El apoyo cercano entre los cuatro pies refuerza la postura unida del abrazo.',
      action: 'normal'
    },
    {
      title: 'Entintado de los ojos cerrados y sonrisas',
      instruction:
        'Con microfibra negra repasá ambos contornos faciales, los cuatro arcos de ojos alegres con pestañas gruesas en las puntas y las dos boquitas suaves.',
      tip: 'Un poquito más de grosor en el centro del párpado cerrado aporta dulzura inmediata.',
      action: 'firme'
    },
    {
      title: 'Entintado del bob rosa y perlas',
      instruction:
        'Entintá la silueta esponjosa del bob izquierdo, los mechones del flequillo y los dos alfileres finitos con cabecita redonda perlada.',
      tip: 'Dibujá las perlas con trazo muy liviano para que no se vean pesadas.',
      action: 'firme'
    },
    {
      title: 'Entintado de vincha y pelo largo',
      instruction:
        'Pasá en limpio la vincha celeste, la raya central y las mechas onduladas largas de la amiga derecha frenando justo donde asoman los hombros.',
      tip: 'Variá la presión al llegar a las puntas inferiores del cabello.',
      action: 'firme'
    },
    {
      title: 'Entintado del suéter y manos izquierda',
      instruction:
        'Definí en tinta el cuello acanalado, el tejido del suéter manteca, la manga amplia izquierda, la mano en C y los dedos de la mano que abraza.',
      tip: 'Marcá dos rayitas cortas en los pliegues del codo para darle naturalidad a la tela.',
      action: 'firme'
    },
    {
      title: 'Entintado de la jardinera y manga blanca',
      instruction:
        'Repasá la remera blanca interior, las correas con hebillas, el bolsillo del pecho y el contorno limpio de la manga y la mano derecha.',
      tip: 'Fijate que las manitos en ambos hombros tengan el mismo tamaño y grosor.',
      action: 'firme'
    },
    {
      title: 'Entintado de pollera y falda denim',
      instruction:
        'Entintá las tablas limpias de la pollera izquierda y los bolsillos, pespuntes y presillas de la jardinera derecha.',
      tip: 'Si dejás finas las rayas de costura, la prenda luce ligera y prolija.',
      action: 'firme'
    },
    {
      title: 'Entintado de piernas y calzados',
      instruction:
        'Cerrá con tinta los cuatro bloques de piernas, las medias blancas, las chatitas con correa y las zapatillas bajas con sus cordones.',
      tip: 'Cuidá que las suelas mantengan una curva suave hacia el piso.',
      action: 'firme'
    },
    {
      title: 'Limpieza total de guías celestes',
      instruction:
        'Usá la goma blanca para retirar todas las líneas celestes y marcas de grafito hasta que el dúo abrazado quede impecable sobre el papel crema.',
      tip: 'Soplá suavemente las migas de goma en lugar de frotar con la palma.',
      action: 'goma'
    },
    {
      title: 'Piel durazno y mejillas sonrojadas',
      instruction:
        'Coloreá ambos rostros, manos y orejas con piel clara cálida y sumá rubor rosa pastel en rayitas diagonales muy delicadas bajo los ojos cerrados.',
      tip: 'Mantené el rubor difuminado hacia afuera para un efecto tierno y limpio.',
      action: 'color'
    },
    {
      title: 'Bob durazno rosa y melena castaña',
      instruction:
        'Pintá el cabello izquierdo en rosa durazno suave respetando luces claras en la corona, y el derecho en castaño cálido dejando celeste bebé para la vincha.',
      tip: 'Las perlas de las hebillas quedan preciosas dejando el papel casi blanco.',
      action: 'color'
    },
    {
      title: 'Suéter manteca y sombra de mangas',
      instruction:
        'Rellená el suéter izquierdo en amarillo manteca pastel con sombreado leve bajo los brazos y en el puño acanalado, reservando blanco grisáceo para la pollera.',
      tip: 'Trazos verticales suaves acentúan la caída acogedora del tejido.',
      action: 'color'
    },
    {
      title: 'Jardinera celeste denim y remera blanca',
      instruction:
        'Pintá toda la jardinera derecha en celeste jean pastel más intenso junto a las costuras y bolsillos, y dejá la remera interior en blanco con sombras grises.',
      tip: 'Reservá un brillo más clarito en el centro de la falda para marcar volumen.',
      action: 'color'
    },
    {
      title: 'Piernas, medias y zapatos pastel',
      instruction:
        'Sumá un sombreado sutil en los biseles laterales de las piernas, chatitas en beige tostado cálido y zapatillas en celeste pastel con suelas blancas.',
      tip: 'Mantener las suelas bien claras ayuda a despegar los zapatos de la sombra.',
      action: 'color'
    },
    {
      title: 'Sombra compartida y cierre del dúo',
      instruction:
        'Completá el óvalo del suelo con grafito suave en pasadas horizontales y revisá los reflejos del pelo, las perlas y el rubor de ambas amigas.',
      tip: 'Concentrá el gris más firme justo debajo de las suelas para anclar el abrazo.',
      action: 'color'
    }
  ],
  strokes: []
};
