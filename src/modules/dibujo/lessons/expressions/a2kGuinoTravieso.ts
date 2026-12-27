import type { DrawingLesson } from '../../types';

const ANIME_MATERIALS = [
  'Lápiz celeste o HB suave',
  'Lápiz 2B y goma blanca',
  'Microfibra o marcador negro fino',
  'Lápices o marcadores de colores'
];

const SLUG = 'guino-travieso';

/** Lección A2k: Guiño Travieso (promovida desde A2-8 · 30 micro-pasos) */
export const A2K_LESSON: DrawingLesson = {
  id: 'anime-guino-travieso',
  code: 'A2k',
  levelId: 'nivel-anime-expresiones',
  order: 46,
  title: 'Guiño Travieso',
  subtitle: 'Guiño divertido sacando la lengüita con hebillas menta y pelo castaño',
  emoji: '😜',
  category: 'anime-expresiones',
  difficulty: 'Base',
  durationMinutes: 18,
  materials: ANIME_MATERIALS,
  coverImage: `./images/dibujo/anime/${SLUG}-paso-30.webp`,
  stepImages: Array.from({ length: 30 }, (_, i) => `./images/dibujo/anime/${SLUG}-paso-${i + 1}.webp`),
  steps: [
    {
      title: 'Círculo base del cráneo',
      instruction:
        'Con lápiz celeste suave trazá un óvalo amplio y centrado apenas inclinado para armar la cabeza del personaje.',
      tip: 'No aprietes el lápiz: esta primera esfera sirve para ordenar el volumen antes de dibujar los rasgos.',
      action: 'suave'
    },
    {
      title: 'Eje central y línea de ojos',
      instruction:
        'Dividí la cabeza con un eje vertical apenas inclinado hacia la derecha y cruzalo con una línea curva suave que suba un poco de ese lado.',
      tip: 'Esa leve inclinación hace que el guiño se sienta más suelto, alegre y dinámico desde el arranque.',
      action: 'suave'
    },
    {
      title: 'Guías del ojo abierto, el guiño y las cejas',
      instruction:
        'Ubicá a la izquierda un óvalo grande para el ojo abierto, a la derecha un arco cerrado para el guiño y dos curvas arriba para las cejas.',
      tip: 'Bajá un poquito la ceja derecha hacia el centro: ese gesto pícaro vende toda la expresión.',
      action: 'suave'
    },
    {
      title: 'Mandíbula, mentón y oreja',
      instruction:
        'Trazá los lados del rostro afinándolos hacia un mentón redondeado justo en el eje central, y sumá el arco pequeño de la oreja derecha.',
      tip: 'Dejá mejillas suaves y redonditas para mantener una estética juvenil y bien simpática.',
      action: 'suave'
    },
    {
      title: 'Nariz, sonrisa con lengüita y contorno del bob',
      instruction:
        'Marcá la naricita sobre el eje, dibujá el arco de la sonrisa con un circulito para la lengüita y envolvé todo con el arco grande del pelo bob.',
      tip: 'Separar el arco del cabello del cráneo te asegura un volumen esponjoso y natural en la melena.',
      action: 'suave'
    },
    {
      title: 'Cuello, hombros y triángulo marinero',
      instruction:
        'Agregá dos líneas cortas para el cuello, las curvas de los hombros bajando hacia los bordes y una gran V para encajar el cuello marinero.',
      tip: 'Chequeá que la punta de la V quede alineada con el mentón para que la postura se vea equilibrada.',
      action: 'suave'
    },
    {
      title: 'Boceto de la mandíbula y el mentón',
      instruction:
        'Con grafito suave definí las mejillas y el mentón siguiendo tu guía celeste, pasando con firmeza liviana por la curva inferior del rostro.',
      tip: 'Usá un solo trazo continuo de cada lado en lugar de pelitos cortitos para que la cara se vea prolija.',
      action: 'normal'
    },
    {
      title: 'Orejas, cuello y clavículas',
      instruction:
        'Bocetá la oreja derecha, el pequeño borde que asoma a la izquierda, los costados del cuello y las dos marquitas finas de las clavículas.',
      tip: 'Un par de trazos sutiles en las clavículas ya alcanzan para dar estructura sin recargar el dibujo.',
      action: 'normal'
    },
    {
      title: 'Contorno del ojo abierto y pestañas',
      instruction:
        'Definí el párpado superior bien arqueado con su pestaña saliente a la izquierda y sumá el trazo más fino del párpado inferior.',
      tip: 'Hacé el arco superior un poco más grueso en el borde externo para darle vida a la mirada.',
      action: 'normal'
    },
    {
      title: 'Iris y brillos del ojo abierto',
      instruction:
        'Dibujá el óvalo vertical del iris dentro del ojo izquierdo, marcá la pupila en el medio y reservá las dos burbujitas de brillo arriba.',
      tip: 'No rellenes todavía los brillos: dejarlos vacíos te guía después al pintar el verde esmeralda.',
      action: 'normal'
    },
    {
      title: 'Guiño, cejas, nariz, sonrisa y rayitas de rubor',
      instruction:
        'Trazá el ojo derecho cerrado con pestañas cortitas hacia afuera, las dos cejas, la nariz chiquita, la sonrisa sacando la lengüita y las rayitas en diagonal de las mejillas.',
      tip: 'Curvá apenas el extremo del guiño hacia arriba: así se ve risueño en vez de apretado.',
      action: 'normal'
    },
    {
      title: 'Flequillo sobre la frente',
      instruction:
        'Bocetá los mechones del flequillo cayendo desde arriba en curvas suaves que se afinan en punta sobre las cejas y entre los ojos.',
      tip: 'Alterná mechones anchos y finitos para que el flequillo se sienta ligero y con movimiento.',
      action: 'normal'
    },
    {
      title: 'Mechones laterales que enmarcan la cara',
      instruction:
        'Agregá los mechones largos que bajan pegaditos a los dos costados de las mejillas, dejando el espacio libre para la oreja y el rubor.',
      tip: 'Curvá ligeramente las puntas hacia el mentón para enmarcar todavía mejor la expresión traviesa.',
      action: 'normal'
    },
    {
      title: 'Melena bob exterior y hebillas',
      instruction:
        'Completá la corona redondeada, las puntas escalonadas del bob con algunos pelitos sueltos al costado y dibujá las dos hebillas rectangulares arriba a la derecha.',
      tip: 'Fijate que las dos hebillas vayan paralelas siguiendo la curvatura de la cabeza.',
      action: 'normal'
    },
    {
      title: 'Cuello marinero y panel interior',
      instruction:
        'Definí el contorno ancho del cuello marinero, las líneas finitas de su raya paralela al borde y el panel curvo blanco en el centro del escote.',
      tip: 'Acompañá el quiebre de la tela en el hombro para que el cuello no parezca rígido ni plano.',
      action: 'normal'
    },
    {
      title: 'Remera, mangas y puños',
      instruction:
        'Cerrá el boceto trazando el torso, las mangas cortas, los bordes de los puños y los pliegues suaves que caen cerca de las axilas.',
      tip: 'Revisá todo el dibujo antes de entintar: ahora es el momento más fácil para corregir proporciones.',
      action: 'normal'
    },
    {
      title: 'Entintado de los ojos y pestañas',
      instruction:
        'Con microfibra negra repasá con seguridad el ojo abierto con su iris y brillos, y oscurecé bien el arco y las pestañas del guiño derecho.',
      tip: 'Girá un poquito la hoja para que tu muñeca trace las curvas cerradas de un solo envión limpio.',
      action: 'firme'
    },
    {
      title: 'Entintado de cejas, nariz, boca y rubor',
      instruction:
        'Pasá en tinta las dos cejas, la puntita de la nariz, la sonrisa con la lengüita y las líneas finas del rubor en las mejillas.',
      tip: 'Hacé las rayitas del rubor bien finitas y cortas para que no compitan con la boca ni los ojos.',
      action: 'firme'
    },
    {
      title: 'Entintado del rostro, orejas y cuello',
      instruction:
        'Repasá en negro la mandíbula y el mentón, las orejas que asoman, los bordes del cuello y los trazos livianos de las clavículas.',
      tip: 'Mantené una presión pareja en el mentón para que la línea principal del rostro se vea firme y dulce.',
      action: 'firme'
    },
    {
      title: 'Entintado del flequillo y mechones internos',
      instruction:
        'Entintá los mechones del flequillo y los mechones laterales que caen junto a los ojos, dejando afinarse las puntas al levantar la microfibra.',
      tip: 'Soltar la presión al final de cada punta logra un acabado de manga mucho más delicado.',
      action: 'firme'
    },
    {
      title: 'Entintado de la melena bob y las hebillas',
      instruction:
        'Delineá todo el contorno exterior del pelo bob, las mechas sueltas, la parte alta de la corona y los rectángulos prolijos de las dos hebillas.',
      tip: 'Apoyá despacio los bordes rectos de las hebillas para que queden bien paralelas y definidas.',
      action: 'firme'
    },
    {
      title: 'Entintado del cuello marinero',
      instruction:
        'Repasá las líneas largas del cuello marinero hasta la V central, sus rayas interiores paralelas y la curva del panel del pecho.',
      tip: 'Si querés líneas largas sin temblar, mirá hacia el punto donde querés llegar y no solo a la punta.',
      action: 'firme'
    },
    {
      title: 'Entintado de la remera, mangas y puños',
      instruction:
        'Terminá el entintado pasando por los hombros, los costados del torso, los pliegues, las mangas y la franja de cada puño.',
      tip: 'Dejá secar la tinta unos segundos antes de apoyar la mano o usar la goma blanca.',
      action: 'firme'
    },
    {
      title: 'Borrado de las líneas guía',
      instruction:
        'Pasá la goma blanca con suavidad por toda la hoja hasta eliminar los trazos celestes y los restos de grafito, dejando solo la tinta limpia.',
      tip: 'Sujetá la esquina del papel con la otra mano para que no se doble al borrar cerca de las puntas del pelo.',
      action: 'goma'
    },
    {
      title: 'Piel, rubor suave y lengüita',
      instruction:
        'Pintá con tono durazno claro la cara, el cuello, las orejas, los bracitos que asoman y la sombrita debajo del mentón; sumá rubor rosado en las mejillas y coral a la lengüita.',
      tip: 'Dejá la esclerótica del ojo y el uniforme en blanco limpio para que los colores cálidos se destaquen.',
      action: 'color'
    },
    {
      title: 'Ojo verde esmeralda brillante',
      instruction:
        'Rellená el iris del ojo abierto mezclando verde esmeralda oscuro arriba, verde menta luminoso abajo y respetando en blanco los destellos de luz.',
      tip: 'Ese contraste de oscuro arriba y claro abajo le da brillo instantáneo al ojo anime.',
      action: 'color'
    },
    {
      title: 'Base castaña plana del pelo',
      instruction:
        'Aplicá una primera capa pareja de castaño medio en toda la melena bob y el flequillo, esquivando con cuidado las dos hebillas.',
      tip: 'Un color base uniforme te sirve de base limpia para armar los brillos y sombras del siguiente paso.',
      action: 'color'
    },
    {
      title: 'Luces y sombras de la melena',
      instruction:
        'Sumá volumen agregando reflejos castaño claro en zigzag sobre la parte alta del pelo y oscureciendo las puntas internas detrás de las mejillas y el cuello.',
      tip: 'Pensá en una luz suave viniendo desde arriba: los mechones externos brillan y los escondidos se oscurecen.',
      action: 'color'
    },
    {
      title: 'Hebillas, cuello marinero y puños menta',
      instruction:
        'Pintá las dos hebillas, el cuello marinero y los puños de las mangas con verde menta pastel, respetando en blanco la raya del cuello.',
      tip: 'Repetir el mismo verde menta en pelo, cuello y ojos une toda la paleta del personaje.',
      action: 'color'
    },
    {
      title: 'Sombras suaves y acabado final',
      instruction:
        'Sumá los pliegues gris claros en la remera y debajo del cuello marinero y dejá la raya blanca bien limpia sin bordes marcados. ¡Tu guiño travieso quedó espectacular!',
      tip: '¡Genial, Oli! Probá después repetir esta pose cambiando el color de las hebillas o la forma de la sonrisa.',
      action: 'color'
    }
  ],
  strokes: []
};
