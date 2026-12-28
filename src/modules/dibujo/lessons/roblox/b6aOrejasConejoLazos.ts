import type { DrawingLesson } from '../../types';

const ROBLOX_ACCESSORY_MATERIALS = [
  'Lápiz celeste o HB suave',
  'Lápiz 2B y goma blanca',
  'Microfibra o marcador negro fino',
  'Lápices o marcadores de colores'
];

const SLUG = 'accesorio-orejas-conejo-lazos';

/** Lección B6a: Orejas de Conejo con Lazos (30 micro-pasos) */
export const B6A_LESSON: DrawingLesson = {
  id: `roblox-${SLUG}`,
  code: 'B6a',
  levelId: 'nivel-roblox-accesorios',
  order: 50,
  title: 'Orejas de Conejo con Lazos',
  subtitle: 'Vincha Roblox acolchada en rosa pastel con orejas mullidas, una doblada, moños satinados y perlas',
  emoji: '🐰',
  category: 'roblox-accesorios',
  difficulty: 'Base',
  durationMinutes: 18,
  materials: ROBLOX_ACCESSORY_MATERIALS,
  coverImage: `./images/dibujo/roblox/${SLUG}-paso-30.webp`,
  stepImages: Array.from({ length: 30 }, (_, i) => `./images/dibujo/roblox/${SLUG}-paso-${i + 1}.webp`),
  steps: [
    {
      title: 'Eje vertical y arco exterior de la vincha',
      instruction:
        'Con lápiz celeste suave trazá una línea vertical punteada en el centro de la hoja y dibujá una herradura ancha que marque el contorno exterior de la vincha.',
      tip: 'Dejá bastante aire arriba del arco para que entren las dos orejas altas sin acercarse al borde.',
      action: 'suave'
    },
    {
      title: 'Arco interior y puntas redondeadas',
      instruction:
        'Copiá por dentro una segunda curva paralela más angosta para darle grosor a la vincha acolchada y cerrá las dos puntas inferiores con curvas chiquitas.',
      tip: 'Separar más los costados que la parte superior logra la perspectiva frontal en 3/4 de la vincha.',
      action: 'suave'
    },
    {
      title: 'Óvalo de la oreja izquierda erguida',
      instruction:
        'Sobre el hombro izquierdo del arco apoyá un óvalo largo inclinado hacia afuera para la oreja parada y marcá adentro otro óvalo fino para la zona rosada.',
      tip: 'La inclinación suave le da una silueta natural y simpática en lugar de parecer rígida.',
      action: 'suave'
    },
    {
      title: 'Base y punta doblada de la oreja derecha',
      instruction:
        'En el lado derecho planteá un óvalo más corto vertical para el arranque de la oreja, su interior angosto y un óvalo inclinado cayendo hacia afuera para la punta doblada.',
      tip: 'Pensar la oreja caída como dos volúmenes encadenados hace mucho más fácil entender el pliegue.',
      action: 'suave'
    },
    {
      title: 'Encaje de los dos moños y cintas',
      instruction:
        'Ubicá un óvalo inclinado a la base de cada oreja para el cuerpo de los moños y bajá dos líneas curvas hacia afuera marcando la caída larga de las cintas.',
      tip: 'Incliná cada moño siguiendo la dirección del arco para que queden bien apoyados sobre la vincha.',
      action: 'suave'
    },
    {
      title: 'Círculos de perlas y sombra del suelo',
      instruction:
        'Anotá un círculo pequeño en el centro de cada moño para ubicar las perlas y trazá debajo una elipse horizontal punteada que servirá de sombra suave.',
      tip: 'Alinear la elipse con el centro de la vincha hace que flote con equilibrio y sin inclinarse.',
      action: 'suave'
    },
    {
      title: 'Puente superior de la vincha',
      instruction:
        'Con lápiz de grafito bocetá el tramo central del arco superior de la vincha, suavizando las curvas que pasan justo entre los dos moños satinados.',
      tip: 'Frená los trazos en los bordes de cada nudo para respetar que los moños van por delante.',
      action: 'normal'
    },
    {
      title: 'Pata izquierda de la vincha con bisel',
      instruction:
        'Definí el grosor acolchado de la pata izquierda bajando hasta la punta redondeada, y sumá una línea interna fina para mostrar el canto interior en sombra.',
      tip: 'Apenas afinar el ancho al llegar a la punta le aporta elegancia y realismo al accesorio.',
      action: 'normal'
    },
    {
      title: 'Pata derecha de la vincha en 3/4',
      instruction:
        'Construí el lado derecho de la vincha con un leve ángulo hacia atrás, marcando claramente la cara interna cóncava que acompaña la vuelta de la cabeza.',
      tip: 'Compará las dos puntas inferiores: la derecha queda apenas más arriba por la perspectiva.',
      action: 'normal'
    },
    {
      title: 'Lazo izquierdo y par de perlas',
      instruction:
        'Dibujá las dos orejitas infladas del moño izquierdo, los pliegues convergentes hacia el nudo central y las dos perlitas redondas juntas debajo del centro.',
      tip: 'Curvar los bordes superiores de cada lazo le da aspecto mullido de cinta de raso.',
      action: 'normal'
    },
    {
      title: 'Lazo derecho y par de perlas',
      instruction:
        'Trazá el moño derecho con pliegues sutiles hacia adentro, el nudo angosto y sus dos perlitas brillosas encajadas justo encima del borde de la vincha.',
      tip: 'Variá levemente el tamaño entre un bucle y el otro para que no se vea copiado en espejo.',
      action: 'normal'
    },
    {
      title: 'Colas de cinta con corte en V',
      instruction:
        'Bajá las cintas sueltas desde ambos moños rodeando apenas el costado de la vincha y rematá cada extremo con una muesca triangular bien prolija.',
      tip: 'Curvá las cintas hacia afuera con suavidad para acompañar el movimiento de la oreja caída.',
      action: 'normal'
    },
    {
      title: 'Pelaje y centro de la oreja izquierda',
      instruction:
        'Reemplazá el óvalo izquierdo con mechoncitos peludos irregulares en todo el contorno, y dibujá el borde curvo y los pliegues suaves del hueco interno.',
      tip: 'Alterná pelitos más largos y otros más cortitos en dirección hacia la punta para lograr textura suave.',
      action: 'normal'
    },
    {
      title: 'Tramo erguido de la oreja derecha',
      instruction:
        'Bocetá el arranque mullido de la oreja derecha que sube desde el moño, sumando los mechones finitos del costado y el interior rosado ahuecado.',
      tip: 'Dejá que el contorno del lado derecho se abra listo para enganchar la parte que se dobla.',
      action: 'normal'
    },
    {
      title: 'Punta doblada de la oreja derecha',
      instruction:
        'Construí el pliegue curvo superior de la oreja caída y dejá caer el extremo esponjoso hacia el costado con trazos livianos en forma de nube peluda.',
      tip: 'Un par de líneas curvas en el doblez dejan muy claro qué parte se apoya por delante.',
      action: 'normal'
    },
    {
      title: 'Ajuste general del boceto de la vincha',
      instruction:
        'Revisá el encastre de ambas orejas detrás de los lazos, pulí los pliegues de raso y verificá que las perlitas y las puntas inferiores queden parejas.',
      tip: 'Si un mechón tapa demasiado un moño, retocalo ahora antes de pasar la microfibra.',
      action: 'normal'
    },
    {
      title: 'Entintado del cuerpo de la vincha',
      instruction:
        'Con microfibra negra pasá en limpio las dos patas de la vincha, el puente central y el bisel interior con trazos firmes y continuos hasta cada punta.',
      tip: 'Apoyá la muñeca firme para que la curva del arco no tiemble ni se quiebre en la parte baja.',
      action: 'firme'
    },
    {
      title: 'Entintado del moño y cinta izquierda',
      instruction:
        'Repasá los pliegues del lazo izquierdo, el nudo central, las dos perlitas redondas y la cola larga terminada en V manteniendo la tinta limpia y sin empastar.',
      tip: 'En las perlas basta con un contorno circular bien finito para conservar su brillo delicado.',
      action: 'firme'
    },
    {
      title: 'Entintado del moño y cinta derecha',
      instruction:
        'Entintá el moño derecho con sus dobleces internos, sus perlitas gemelas y la cinta que cae hacia la derecha por encima del contorno de la vincha.',
      tip: 'Respetá la superposición frenando justo donde la cinta cruza por delante del arco.',
      action: 'firme'
    },
    {
      title: 'Entintado superior de la oreja izquierda',
      instruction:
        'Definí con trazos rápidos y livianos la mitad alta de la oreja izquierda erguida, marcando cada grupito de pelo y la curva superior del centro.',
      tip: 'Soltá la punta de la microfibra al final de cada mechón para que termine bien afilado.',
      action: 'firme'
    },
    {
      title: 'Entintado inferior de la oreja izquierda',
      instruction:
        'Completá la base peluda que se apoya detrás del lazo izquierdo y entintá suavemente las líneas internas que sugieren el volumen ahuecado de la oreja.',
      tip: 'Las líneas de adentro van más delgadas que el borde exterior para dar profundidad.',
      action: 'firme'
    },
    {
      title: 'Entintado del tramo derecho erguido',
      instruction:
        'Pasá en limpio la parte vertical de la oreja derecha, el interior aterciopelado y los pelitos que asoman justo por detrás del moño derecho.',
      tip: 'No cierres la curva alta demasiado gruesa: prepará el pase fluido hacia la punta caída.',
      action: 'firme'
    },
    {
      title: 'Entintado de la punta doblada final',
      instruction:
        'Cerrá la tinta repasando el extremo caído de la oreja derecha, los mechones suaves del borde curvo y cada línea de pelaje que faltaba reforzar.',
      tip: 'Dejá que la oreja caída tenga curvas redondeadas y livianas para que se sienta blandita.',
      action: 'firme'
    },
    {
      title: 'Limpieza total de guías y grafito',
      instruction:
        'Con goma blanca limpia borrá suavemente todas las guías celestes y los trazos de lápiz hasta dejar las orejas, moños y vincha impecables sobre el papel.',
      tip: 'Barré las virutas con cuidado para no arrastrar microfibra fresca sobre los moños.',
      action: 'goma'
    },
    {
      title: 'Color rosa bebé en la vincha',
      instruction:
        'Pintá la vincha en rosa pastel suave dejando más luz en la frente del arco y reforzando un rosa apenas más cálido sobre el canto interior en sombra.',
      tip: 'Degradar el tono de claro a medio le da al toque sensación acolchada de tela.',
      action: 'color'
    },
    {
      title: 'Lazos satinados y perlas nacaradas',
      instruction:
        'Rellená los dos moños y sus colas en rosa chicle muy clarito, sombreando los dobleces cerca del nudo y dejando puntos blancos puros sobre las cuatro perlas.',
      tip: 'Mantener las zonas abombadas casi crema imita el reflejo sedoso del raso.',
      action: 'color'
    },
    {
      title: 'Sombra crema y rosa en oreja izquierda',
      instruction:
        'Pintá el hueco interior de la oreja izquierda en rosa rubor vertical y sombreá el pelaje blanco con beige crema suave únicamente en los bordes inferiores.',
      tip: 'Dejar el centro blanco limpio del papel hace que el pelo parezca realmente esponjoso.',
      action: 'color'
    },
    {
      title: 'Interior aterciopelado de oreja derecha',
      instruction:
        'Aplicá rosa pastel suave dentro del pliegue erguido de la oreja derecha, marcando un poquito más de sombra cerca del doblez donde cae el pelaje.',
      tip: 'Usá trazos finos en vertical siguiendo la forma natural del cuenco de la oreja.',
      action: 'color'
    },
    {
      title: 'Volumen crema en la punta doblada',
      instruction:
        'Sombreá la base y el borde inferior de la punta doblada derecha con crema cálido suave para separarla bien del fondo y destacar la curva caída.',
      tip: 'Reservá el lomo superior iluminado para que el volumen gire hacia adelante.',
      action: 'color'
    },
    {
      title: 'Sombra flotante y acabado final',
      instruction:
        'Rellená la elipse del piso con lápiz gris taupe suave y revisá los brillos de las perlas y la suavidad del pelaje para dar por terminada la vincha.',
      tip: 'Una sombra difuminada bien centrada termina de hacer lucir el accesorio como pieza UGC.',
      action: 'color'
    }
  ],
  strokes: []
};
