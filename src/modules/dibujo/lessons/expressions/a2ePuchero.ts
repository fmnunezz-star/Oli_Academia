import type { DrawingLesson } from '../../types';

const ANIME_MATERIALS = [
  'Lápiz celeste o HB suave',
  'Lápiz 2B y goma blanca',
  'Microfibra o marcador negro fino',
  'Lápices o marcadores de colores'
];

const SLUG = 'puchero-enojadito';

/** Lección A2e: Puchero Enojadito (promovida desde A2-2 · 30 micro-pasos) */
export const A2E_LESSON: DrawingLesson = {
  id: 'anime-puchero-enojadito',
  code: 'A2e',
  levelId: 'nivel-anime-expresiones',
  order: 40,
  title: 'Puchero Enojadito',
  subtitle: 'Expresión tierna con cachetes inflados, ceño fruncido y pelo azul marino',
  emoji: '😤',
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
        'Con lápiz celeste bien suave dibujá un óvalo ancho en el centro superior de la hoja para ubicar el volumen principal del cráneo.',
      tip: 'Apenas apoyá el lápiz: si sale flojito y parejo, después podés corregirlo sin dejar marcas.',
      action: 'suave'
    },
    {
      title: 'Cruz central de simetría',
      instruction:
        'Trazá una línea vertical derechita por el medio del óvalo y una horizontal a la altura media-baja para marcar el eje de los ojos.',
      tip: 'Esta cruz es tu brújula para que los ojos, las orejas y el puchero queden bien centrados.',
      action: 'suave'
    },
    {
      title: 'Guías de ojos y cejas en V',
      instruction:
        'Apoyá dos óvalos iguales sobre la línea horizontal y trazá arriba dos diagonales que bajen hacia el entrecejo formando una V suave.',
      tip: 'Esa inclinación hacia el centro ya le da al dibujo el gesto tiernamente enojado.',
      action: 'suave'
    },
    {
      title: 'Cachetes inflados y orejas',
      instruction:
        'Bajá desde los lados del óvalo con curvas bien redondas hacia el mentón para armar los cachetes hinchados y sumá dos arquitos laterales para las orejas.',
      tip: 'Hacé la mandíbula más anchita y redondeada de lo normal: así se nota al toque que retiene el aire.',
      action: 'suave'
    },
    {
      title: 'Nariz, puchero y arco del bob',
      instruction:
        'Marcá el puntito de la nariz en el eje, dibujá la boquita en arco hacia abajo con la curva del cachete inflado y envolvé la cabeza con el arco del corte bob y la cajita de la hebilla.',
      tip: 'Dejá buen aire entre el óvalo interno y el contorno del pelo para que el bob se vea mullido.',
      action: 'suave'
    },
    {
      title: 'Cuello, camisa y chaleco en V',
      instruction:
        'Trazá dos líneas cortas para el cuello, el triángulo del cuello de la camisa, los hombros redondeados con sus mangas y las diagonales del chaleco en V.',
      tip: 'Mantené las líneas suaves y simétricas a ambos lados del eje central antes de pasar al grafito.',
      action: 'suave'
    },
    {
      title: 'Contorno de mejillas y mentón',
      instruction:
        'Con lápiz 2B suave repasá el borde inferior de los cachetes inflados uniendo las mejillas con la curva redondita del mentón.',
      tip: 'Usá un solo trazo limpio y continuo para que el rostro quede tierno y parejo.',
      action: 'normal'
    },
    {
      title: 'Orejas y líneas del cuello',
      instruction:
        'Definí con grafito las dos orejas asomando entre los mechones y bajá las dos curvas suaves del cuello desde debajo del mentón.',
      tip: 'No hagas las orejas demasiado grandes: apenas un detalle curvo alcanza para enmarcar la cara.',
      action: 'normal'
    },
    {
      title: 'Pestañas y párpados expresivos',
      instruction:
        'Dibujá el borde superior gruesito de ambos ojos, la colita de la pestaña hacia afuera y la línea cortita del párpado superior.',
      tip: 'Aplastá apenas la curva de arriba para reforzar el gesto de miradita seria.',
      action: 'normal'
    },
    {
      title: 'Iris redondos y brillos',
      instruction:
        'Completá ambos iris redondos bien simétricos, marcá la pupila central y reservá dos circulitos vacíos adentro para los reflejos de luz.',
      tip: 'Cuidá que los dos iris miren exactamente hacia el frente a la misma altura.',
      action: 'normal'
    },
    {
      title: 'Cejas fruncidas, nariz y puchero',
      instruction:
        'Sumá las cejas rectas inclinadas hacia el centro con las marquitas del entrecejo, el puntito de la nariz, la boca de puchero con su curva derecha y las rayitas diagonales del rubor.',
      tip: 'La pequeña curva vertical al costado de la boca es el truco clave para que parezca que infla los cachetes.',
      action: 'normal'
    },
    {
      title: 'Flequillo en puntas finas',
      instruction:
        'Dibujá los mechones del flequillo cayendo sobre la frente con puntas triangulares variadas y pequeños huequitos entre sí.',
      tip: 'Alterná mechones más anchos y otros finitos para que el pelo se sienta natural y con movimiento.',
      action: 'normal'
    },
    {
      title: 'Mechones laterales y hebilla',
      instruction:
        'Trazá los mechones que enmarcan los cachetes a cada costado y apoyá la hebilla rectangular inclinada sobre el lado derecho.',
      tip: 'Guiá los mechones siguiendo la curva redondeada de la cara para potenciar el volumen del bob.',
      action: 'normal'
    },
    {
      title: 'Melena bob y coronilla completa',
      instruction:
        'Cerrá la cúpula redondeada del pelo por arriba, dibujá las líneas suaves de la raya central y terminá las puntas curvadas hacia adentro abajo.',
      tip: 'Las puntitas hacia adentro abrazan los hombros y le dan el clásico estilo escolar anime.',
      action: 'normal'
    },
    {
      title: 'Cuello de camisa y cartera central',
      instruction:
        'Definí las dos solapas puntiagudas del cuello de la camisa, la abertura central y la tira finita de los botones.',
      tip: 'Prestá atención a las esquinas rectas del cuello para que se note bien doblado sobre el pecho.',
      action: 'normal'
    },
    {
      title: 'Chaleco en V y mangas',
      instruction:
        'Completá el borde doble del escote en V del chaleco, las tiras de los hombros, los costados del torso y las arrugas suaves de las mangas.',
      tip: 'Revisá todo el boceto en grafito: si los dos lados se ven equilibrados, ya estás lista para entintar.',
      action: 'normal'
    },
    {
      title: 'Entintado de ojos y pestañas',
      instruction:
        'Con microfibra negra pasá en firme las pestañas superiores, el contorno de los iris, las pupilas y las líneas inferiores suaves.',
      tip: 'Engrosá apenas la línea superior del ojo para darle mucha fuerza a la mirada.',
      action: 'firme'
    },
    {
      title: 'Entintado de cejas y puchero',
      instruction:
        'Repasá en negro las cejas fruncidas, las marquitas del entrecejo, la nariz, la boca de puchero y con trazos muy finitos las rayitas del rubor.',
      tip: 'Levantá apenas la presión al entintar el rubor y la nariz para que queden delicados.',
      action: 'firme'
    },
    {
      title: 'Entintado de cara, orejas y cuello',
      instruction:
        'Pasá en firme la curva suave de los cachetes inflados, el mentón, las dos orejas y los bordes laterales del cuello.',
      tip: 'Mové la muñeca con firmeza pero sin apuro para lograr un contorno bien liso.',
      action: 'firme'
    },
    {
      title: 'Entintado de flequillo y hebilla',
      instruction:
        'Entintá los mechones del flequillo, los largos laterales junto a las mejillas y los bordes bien rectos de la hebilla rectangular.',
      tip: 'Asegurate de cerrar bien las esquinitas de la hebilla antes de pasar al contorno exterior.',
      action: 'firme'
    },
    {
      title: 'Entintado de melena y puntas',
      instruction:
        'Definí en negro todo el contorno exterior del corte bob, las divisiones superiores del cabello y las puntitas dobladas hacia adentro.',
      tip: 'Combiná trazos fluidos largos para la curva externa y cortes secos en cada punta.',
      action: 'firme'
    },
    {
      title: 'Entintado del cuello de camisa',
      instruction:
        'Repasá las dos puntas del cuello doblado, el pliegue interno debajo del mentón y la línea vertical de la abertura central.',
      tip: 'Apoyá bien la punta de la microfibra en cada ángulo del cuello para que se vea prolijo.',
      action: 'firme'
    },
    {
      title: 'Entintado del chaleco y mangas',
      instruction:
        'Terminá de entintar el escote en V del chaleco, las sisas en los hombros, los costados del cuerpo y los pliegues suaves de las mangas.',
      tip: 'Esperá unos segundos a que se seque toda la tinta antes de acercar la goma.',
      action: 'firme'
    },
    {
      title: 'Limpieza con goma blanca',
      instruction:
        'Borrá suavemente todas las líneas guía celestes y los restos de grafito hasta dejar el dibujo limpio solo en tinta negra.',
      tip: 'Sostené la hoja firme con la otra mano para que el papel no se arrugue al borrar.',
      action: 'goma'
    },
    {
      title: 'Piel, sombras y rubor rosado',
      instruction:
        'Pintá la cara, las orejas y el cuello con durazno claro, sumá sombra suave bajo el mentón y difuminá rubor rosado sobre ambos cachetes tiñendo en coral las rayitas.',
      tip: 'Dejá la parte blanca de los ojos completamente sin pintar para mantener la frescura de la mirada.',
      action: 'color'
    },
    {
      title: 'Ojos azul grisáceo brillantes',
      instruction:
        'Coloreá ambos iris en degradé de azul oscuro arriba hacia celeste grisáceo abajo, respetando bien los brillitos blancos.',
      tip: 'La parte más oscura arriba del iris hace que el reflejo inferior brille mucho más.',
      action: 'color'
    },
    {
      title: 'Base plana azul marino del pelo',
      instruction:
        'Rellená de manera pareja toda la melena bob y el flequillo con un tono azul marino grisáceo suave sin pintar la hebilla.',
      tip: 'Seguí la dirección de crecimiento de los mechones para que el trazo quede parejo y ordenado.',
      action: 'color'
    },
    {
      title: 'Brillos y sombras del cabello',
      instruction:
        'Agregá bandas de luz celeste grisáceo cruzando la coronilla y el flequillo, y oscurecé apenas detrás de las orejas y junto al cuello.',
      tip: 'Alternar tonos fríos claros y oscuros le da volumen sedoso al pelo corto.',
      action: 'color'
    },
    {
      title: 'Hebilla dorada y camisa blanca',
      instruction:
        'Pintá la hebilla rectangular en amarillo pastel con un brillito arriba y aplicá sombras gris clarito en los pliegues del cuello y las mangas blancas.',
      tip: 'El toque amarillo sobre el pelo azul marino genera un contraste alegre que resalta al instante.',
      action: 'color'
    },
    {
      title: 'Chaleco azul celeste final',
      instruction:
        'Completá el chaleco escolar en V con un tono azul lavanda parejo y revisá cada borde para dejar listo tu puchero enojadito.',
      tip: '¡Genial! Probá cambiar el color de la hebilla o del chaleco para inventar tus propias variantes.',
      action: 'color'
    }
  ],
  strokes: []
};
