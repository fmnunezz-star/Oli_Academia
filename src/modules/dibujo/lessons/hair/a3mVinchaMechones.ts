import type { DrawingLesson } from '../../types';

const ANIME_MATERIALS = [
  'Lápiz celeste o HB suave',
  'Lápiz 2B y goma blanca',
  'Microfibra o marcador negro fino',
  'Lápices o marcadores de colores'
];

const SLUG = 'vincha-mechones-largos';

/** Lección A3m: Vincha y Mechones Largos (promovida desde A3-9 · 30 micro-pasos) */
export const A3M_LESSON: DrawingLesson = {
  id: 'anime-vincha-mechones-largos',
  code: 'A3m',
  levelId: 'nivel-anime-pelos',
  order: 57,
  title: 'Vincha y Mechones Largos',
  subtitle: 'Melena sedosa rubio crema recogida con vincha pastel a cuadros',
  emoji: '💛',
  category: 'anime-pelos',
  difficulty: 'Base',
  durationMinutes: 20,
  materials: ANIME_MATERIALS,
  coverImage: `./images/dibujo/anime/${SLUG}-paso-30.webp`,
  stepImages: Array.from({ length: 30 }, (_, i) => `./images/dibujo/anime/${SLUG}-paso-${i + 1}.webp`),
  steps: [
    // --- FASE 1: Guías suaves (1..6) ---
    {
      title: 'Óvalo base del cráneo',
      instruction:
        'Con lápiz celeste muy liviano trazá un óvalo vertical en el centro de la hoja para ubicar el volumen principal de la cabeza.',
      tip: 'Dejá bastante margen arriba y a los costados: la vincha y los mechones largos van a necesitar ese aire.',
      action: 'suave'
    },
    {
      title: 'Eje de simetría y alturas del rostro',
      instruction:
        'Bajá un eje vertical justo por el centro del óvalo y cruzalo con guías horizontales para cejas, ojos, nariz y sonrisa.',
      tip: 'Como la cara está de frente, el eje te ayuda a que ambos lados queden bien parejos desde el principio.',
      action: 'suave'
    },
    {
      title: 'Óvalos de ojos y arcos de cejas',
      instruction:
        'Ubicá dos óvalos iguales sobre la línea de ojos, dejando espacio de un ojo entre ambos, y coroná cada uno con el arco suave de la ceja.',
      tip: 'Mantené las cejas bien despegadas de los ojos para lograr una expresión dulce y serena.',
      action: 'suave'
    },
    {
      title: 'Contorno de mandíbula y orejas',
      instruction:
        'Desde los costados del óvalo proyectá dos curvas parejas que se unen en el mentón redondeado y sumá las orejas a la altura de los ojos.',
      tip: 'Fijate que la curva de las mejillas sea suave y simpática, sin ángulos bruscos hacia el mentón.',
      action: 'suave'
    },
    {
      title: 'Arcos de vincha, moño y melena',
      instruction:
        'Envolvé el cráneo con el arco exterior del cabello, sumá la franja curva de la vincha con el nudo arriba y esbozá la caída larga y los mechones laterales.',
      tip: 'Separá bien el contorno de la melena respecto del cráneo para darle volumen sedoso y movimiento.',
      action: 'suave'
    },
    {
      title: 'Cuello, solapas y hombros',
      instruction:
        'Bajá las dos líneas del cuello, marcá el contorno redondeado de las solapas, prolongá los hombros suaves y trazá la línea central de la cartera.',
      tip: 'Apoyá el inicio del cuello por debajo del mentón para sostener la postura prolija y natural de frente.',
      action: 'suave'
    },

    // --- FASE 2: Boceto a lápiz normal (7..16) ---
    {
      title: 'Mejillas y mentón en grafito',
      instruction:
        'Con lápiz 2B suave delineá las mejillas desde la altura de los ojos hasta unir ambos lados en el mentón delicado.',
      tip: 'Buscá un trazo continuo y seguro que siga con fidelidad la simetría de tus líneas celestes.',
      action: 'normal'
    },
    {
      title: 'Orejas y costados del cuello',
      instruction:
        'Definí el arco externo y el pequeño pliegue interior de cada oreja, y bajá con trazo liviano las dos líneas laterales del cuello.',
      tip: 'Dos curvas chiquitas dentro de cada oreja alcanzan para sugerir volumen sin recargar el boceto.',
      action: 'normal'
    },
    {
      title: 'Párpados y pestañas superiores',
      instruction:
        'Trazá el pliegue fino del párpado, la línea superior gruesa con su colita hacia afuera y las dos pestañas chiquitas que se asoman en cada esquina.',
      tip: 'Resaltar un poco el arco superior de las pestañas enmarca al instante la mirada tierna del personaje.',
      action: 'normal'
    },
    {
      title: 'Iris huecos, pupila y brillos',
      instruction:
        'Dibujá el contorno redondo de cada iris, reservá el brillo grande arriba a la izquierda con su burbuja vecina, el puntito inferior y la curva en U de la pupila.',
      tip: 'Dejá el interior del iris bien despejado y hueco: así en la fase de color el degradado celeste va a lucir impecable.',
      action: 'normal'
    },
    {
      title: 'Cejas, nariz, sonrisa y rubor',
      instruction:
        'Sumá las cejas finas arqueadas, el pequeño trazo vertical de la nariz, la sonrisa partida suavemente al medio y cinco rayitas diagonales por mejilla.',
      tip: 'Usá muy poca presión en las rayitas del rubor para que acompañen la curva del pómulo con delicadeza.',
      action: 'normal'
    },
    {
      title: 'Raíces peinadas sobre la frente',
      instruction:
        'Trazá las curvitas finas de cabello que nacen en la frente y se peinan hacia atrás por debajo del borde interno de la vincha.',
      tip: 'Variá el largo y la separación de cada pelito para que la melena recogida se vea fresca y realista.',
      action: 'normal'
    },
    {
      title: 'Vincha curva y moño central',
      instruction:
        'Definí el nudo redondeado arriba en el medio, los dos lazos cortos que salen hacia los lados y las curvas paralelas de la vincha hasta detrás de las orejas.',
      tip: 'No dibujes todavía los cuadritos con grafito: el estampado pastel va a aparecer directo al pintar.',
      action: 'normal'
    },
    {
      title: 'Mechones ondulados junto a la cara',
      instruction:
        'Dibujá los dos mechones finitos en forma de S que se desprenden delante de las orejas, rozan las mejillas y afinan sus puntas en el aire.',
      tip: 'Dejá que cada ondulación respire separada del contorno facial para aportar soltura y dulzura.',
      action: 'normal'
    },
    {
      title: 'Melena larga, corona y puntas',
      instruction:
        'Cerrá la cúpula de cabello por encima de la vincha, bajá la masa larga a ambos costados de los hombros y sumá los mechones sueltos que caen por fuera.',
      tip: 'Hacé que las líneas internas sigan la misma curva hacia abajo para transmitir la caída pesada y sedosa.',
      action: 'normal'
    },
    {
      title: 'Cuello redondeado y mangas',
      instruction:
        'Completá las solapas estilo Peter Pan, el cruce suave de la cartera delantera, la caída de los hombros y los pliegues cortos de ambas mangas.',
      tip: 'Curvá bien las puntas de las dos solapas para repetir el aire dulce y armónico del peinado.',
      action: 'normal'
    },

    // --- FASE 3: Entintado firme (17..23) ---
    {
      title: 'Entintado de ojos y brillos',
      instruction:
        'Con microfibra negra pasá firme por las pestañas gruesas, el pliegue del párpado, el borde de los iris y las líneas delicadas de cada brillo.',
      tip: 'Apoyá la mano con tranquilidad antes de entintar las pestañas para mantener el pulso limpio y simétrico.',
      action: 'firme'
    },
    {
      title: 'Entintado de cejas y expresión',
      instruction:
        'Repasá con punta fina las cejas, la rayita mínima de la nariz, la sonrisa partida y las diez rayitas del rubor bien livianas.',
      tip: 'Apenas rozá el papel en el rubor y la nariz: ese contraste de grosores vuelve más delicado el rostro.',
      action: 'firme'
    },
    {
      title: 'Entintado de rostro, orejas y cuello',
      instruction:
        'Delineá de un tirón las mejillas, el mentón suave, el contorno de ambas orejas y las dos líneas laterales del cuello hasta las solapas.',
      tip: 'Girar un poquito la hoja te ayuda a lograr curvas más parejas desde las sienes hasta la pera.',
      action: 'firme'
    },
    {
      title: 'Entintado de frente y ondas laterales',
      instruction:
        'Fijá con trazo bien fino los pelitos peinados hacia atrás sobre la frente y afiná hacia la punta los dos mechones ondulados que enmarcan la cara.',
      tip: 'Levantá apenas la microfibra al final de cada mechón para conseguir puntas livianas y naturales.',
      action: 'firme'
    },
    {
      title: 'Entintado de vincha y moño',
      instruction:
        'Entintá el nudo central, sus pliegues internos, las orejitas del lazo y las bandas paralelas de la vincha hasta perderse detrás de cada oreja.',
      tip: 'Asegurá un trazo continuo en ambos bordes de la vincha para que el estampado quede contenido con prolijidad.',
      action: 'firme'
    },
    {
      title: 'Entintado de la melena larga',
      instruction:
        'Repasá la corona superior, el contorno exterior de la melena, las divisiones suaves de los mechones y las hebras finas que se despegan en los bordes.',
      tip: 'Dejá que el contorno externo sea apenas más firme que las rayas internas para separar el pelo del fondo.',
      action: 'firme'
    },
    {
      title: 'Entintado del cuello y la blusa',
      instruction:
        'Terminá el entintado pasando firme por las dos solapas redondeadas, el borde central de la cartera, los hombros y las costuras de las mangas.',
      tip: 'Esperá unos segundos antes de pasar la goma para que la tinta seque por completo y no se corra.',
      action: 'firme'
    },

    // --- FASE 4: Limpieza con goma (24) ---
    {
      title: 'Borrado total de líneas guía',
      instruction:
        'Pasá la goma blanca suavemente sobre toda la hoja para levantar los rastros celestes y el grafito, dejando solo la tinta negra bien nítida.',
      tip: 'Sostené la hoja con la otra mano mientras borrás para evitar arrugas o dobleces cerca del borde.',
      action: 'goma'
    },

    // --- FASE 5: Color progresivo (25..30) ---
    {
      title: 'Piel durazno, sombras y rubor',
      instruction:
        'Pintá cara, frente, orejas y cuello con tono piel bien claro, sumá la sombra suave bajo el mentón y difuminá un rubor rosado sobre las mejillas.',
      tip: 'Dejá la parte blanca de ambos ojos completamente limpia para que la mirada resalte al máximo.',
      action: 'color'
    },
    {
      title: 'Ojos celeste cristalino',
      instruction:
        'Aplicá azul oscuro en la parte superior del iris y pupila, degradá hacia celeste luminoso en la base y preservá intactos los tres brillos blancos.',
      tip: 'Ese salto entre la sombra profunda arriba y el celeste claro abajo crea el típico brillo anime de agua.',
      action: 'color'
    },
    {
      title: 'Base plana rubio crema',
      instruction:
        'Rellená toda la melena, los pelitos peinados hacia atrás y los dos mechones ondulados con un tono rubio crema parejo y suave.',
      tip: 'Cuidá de no invadir la vincha ni las solapas blancas; así los colores pastel siguientes se lucen limpios.',
      action: 'color'
    },
    {
      title: 'Sombras y brillos sedosos',
      instruction:
        'Sumá franjas doradas suaves en las capas internas, detrás de los mechones y bajo la vincha, y reservá destellos crema claros a mitad de la melena.',
      tip: 'Seguir la dirección de cada mechón al sombrear le da un acabado satinado y lleno de volumen.',
      action: 'color'
    },
    {
      title: 'Vincha a cuadros y cuello salmón',
      instruction:
        'Dibujá sobre la vincha y el moño la trama pastel amarillo crema y blanco en diagonal, y pintá ambas solapas redondeadas en tono durazno suave.',
      tip: 'Curvá apenas el trazado de los cuadritos acompañando la forma de la cabeza para que la tela envuelva de verdad.',
      action: 'color'
    },
    {
      title: 'Blusa durazno y acabado final',
      instruction:
        'Completá hombros, cartera y mangas con el mismo tono durazno claro, reforzá sutilmente los pliegues y disfrutá tu retrato terminado.',
      tip: 'Alejá un instante la hoja para chequear el equilibrio entre el amarillo pastel de la vincha, el rubio y los ojos celestes.',
      action: 'color'
    }
  ],
  strokes: []
};
