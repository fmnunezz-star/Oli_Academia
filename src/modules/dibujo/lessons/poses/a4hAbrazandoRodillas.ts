import type { DrawingLesson } from '../../types';

const ANIME_MATERIALS = [
  'Lápiz celeste o HB suave',
  'Lápiz 2B y goma blanca',
  'Microfibra o marcador negro fino',
  'Lápices o marcadores de colores'
];

const SLUG = 'sentada-abrazando-rodillas';

/** Lección A4h: Sentada Abrazando Rodillas (promovida desde A4-4 · 30 micro-pasos) */
export const A4H_LESSON: DrawingLesson = {
  id: 'anime-sentada-abrazando-rodillas',
  code: 'A4h',
  levelId: 'nivel-anime-cuerpo',
  order: 62,
  title: 'Sentada Abrazando Rodillas',
  subtitle: 'Pose tranquila sentada abrazando las rodillas con buzo menta y zapatillas',
  emoji: '👟',
  category: 'anime-cuerpo',
  difficulty: 'Intermedio',
  durationMinutes: 22,
  materials: ANIME_MATERIALS,
  coverImage: `./images/dibujo/anime/${SLUG}-paso-30.webp`,
  stepImages: Array.from({ length: 30 }, (_, i) => `./images/dibujo/anime/${SLUG}-paso-${i + 1}.webp`),
  steps: [
    {
      title: 'Óvalo de la cabeza inclinado',
      instruction:
        'Con lápiz celeste bien suave dibujá un óvalo levemente inclinado hacia la izquierda en la mitad superior de la hoja para ubicar el cráneo.',
      tip: 'Dejá bastante espacio libre abajo para las piernas recogidas y las zapatillas apoyadas en el piso.',
      action: 'suave'
    },
    {
      title: 'Eje facial y línea de los ojos',
      instruction:
        'Trazá la línea central siguiendo la inclinación de la cabeza hasta el mentón y sumá dos arcos paralelos: uno principal para los ojos y otro más suave para la nariz.',
      tip: 'Cuando la cabeza se inclina, todo el eje sube del lado derecho y baja apenas del izquierdo.',
      action: 'suave'
    },
    {
      title: 'Ojos, cejas, rostro y oreja',
      instruction:
        'Marcá los dos óvalos de los ojos sobre la línea curva, las cejitas cortas, el punto de la nariz, la sonrisa tranquila, el borde de las mejillas y la oreja derecha.',
      tip: 'Hacé el ojo izquierdo apenas más chico por el giro en tres cuartos para darle profundidad al rostro.',
      action: 'suave'
    },
    {
      title: 'Cuello, hombros y torso reclinado',
      instruction:
        'Bajá dos rayitas suaves para el cuello, dibujá la barra de los hombros con sus bolitas y conectá el óvalo del pecho por una columna curva hasta la bolita de la cadera.',
      tip: 'Curvar la espalda hacia atrás hace que la postura sentada se sienta natural, relajada y cómoda.',
      action: 'suave'
    },
    {
      title: 'Piernas flexionadas y base de zapatillas',
      instruction:
        'Uní la cadera con dos rodillas bien altas cerca del pecho, bajá los cilindros de las pantorrillas hasta los tobillos, bocetá dos cuñas para las zapatillas y trazá la línea del piso.',
      tip: 'La rodilla derecha queda apenas más adelantada y tapa un poquito a la izquierda.',
      action: 'suave'
    },
    {
      title: 'Brazos abrazando, pelo bob y capucha',
      instruction:
        'Llevá los brazos desde los hombros rodeando las rodillas hasta un círculo guía para las manos, envolvé la cabeza con la silueta del corte bob y marcá la curva trasera del buzo.',
      tip: '¡Espectacular, Oli! Ya tenés la estructura celeste completa de toda la pose lista para bocetar.',
      action: 'suave'
    },
    {
      title: 'Contorno de cara, oreja y cuello',
      instruction:
        'Con lápiz grafito pasá en limpio las mejillas redondeadas, el mentón delicado, la oreja derecha con su pliegue interno y las líneas cortas del cuello.',
      tip: 'Trazá la mandíbula de un solo movimiento suave para que el perfil quede limpio y dulce.',
      action: 'normal'
    },
    {
      title: 'Ojos grandes y pupilas brillantes',
      instruction:
        'Delineá las pestañas superiores gruesas, los párpados inferiores cortitos y los círculos grandes de ambos iris con sus reflejos y pupilas.',
      tip: 'Mantené las dos pupilas mirando hacia el mismo lado para lograr una mirada serena y expresiva.',
      action: 'normal'
    },
    {
      title: 'Cejas, naricita, sonrisa y rubor',
      instruction:
        'Agregá los arcos finos de las cejas, un puntito chiquito para la nariz, la sonrisa curva y cuatro rayitas diagonales muy suaves en cada mejilla.',
      tip: 'Dibujá el rubor con presión mínima así queda delicado como un toque de acuarela.',
      action: 'normal'
    },
    {
      title: 'Flequillo y mechones sobre la frente',
      instruction:
        'Bocetá las puntas irregulares del flequillo cayendo suavemente sobre la frente y dejando asomar el espacio entre las cejas.',
      tip: 'Alterná mechones anchos y finitos para que el pelo se vea suelto y natural, no rígido.',
      action: 'normal'
    },
    {
      title: 'Silueta completa del pelo bob',
      instruction:
        'Cerrá la curva abombada de la coronilla, los mechones laterales que enmarcan las mejillas y las puntas cortas detrás de la oreja y sobre el cuello.',
      tip: 'Separar apenas la base de las puntas hacia adentro le da ese volumen típico del corte bob.',
      action: 'normal'
    },
    {
      title: 'Capucha, cuello del buzo y cordones',
      instruction:
        'Armá la tela acolchada de la capucha descansando detrás del cuello, el escote redondeado y los dos cordones cayendo por el frente.',
      tip: 'Dejá que un cordón tape levemente la curva del pecho y dale un pequeño remate en las puntas.',
      action: 'normal'
    },
    {
      title: 'Mangas y pliegues del buzo menta',
      instruction:
        'Dibujá la manga izquierda cruzando por delante de las rodillas, el codo redondeado, el bolsillo canguro lateral y la manga derecha asomando por detrás.',
      tip: 'Marcá pliegues en los codos y puños porque ahí es donde la tela del buzo se arruga al abrazar.',
      action: 'normal'
    },
    {
      title: 'Manos entrelazadas sobre la pierna',
      instruction:
        'Bocetá la mano superior curvándose alrededor de la pantorrilla y los dedos de la mano de abajo asomando relajados justo debajo.',
      tip: 'Pensá cada dedo como una salchichita simple que se envuelve siguiendo la curva de la pierna.',
      action: 'normal'
    },
    {
      title: 'Rodillas y pantalón flexionado',
      instruction:
        'Delineá las dos rodillas redondeadas sobre el antebrazo, la botamanga estrecha sobre los tobillos y la curva ancha del muslo apoyada hacia atrás.',
      tip: 'Verificá que la pierna que cruza detrás del brazo continúe alineada al reaparecer abajo.',
      action: 'normal'
    },
    {
      title: 'Medias cortas y zapatillas con cordones',
      instruction:
        'Completá el boceto con las medias arrugadas, las punteras blancas, las suelas planas, los ojales y los moños cruzados de ambas zapatillas.',
      tip: 'Cuidá que las dos suelas queden bien apoyadas sobre la misma inclinación del piso.',
      action: 'normal'
    },
    {
      title: 'Entintado de ojos y expresión',
      instruction:
        'Con microfibra negra afirmá primero las pestañas, los iris, las cejas, el puntito de la nariz y la sonrisa; dejá las rayitas del rubor bien finitas.',
      tip: 'Repasá la parte superior del ojo un poco más gruesa para destacar la mirada al instante.',
      action: 'firme'
    },
    {
      title: 'Entintado de rostro, oreja y cuello',
      instruction:
        'Entintá la curva del mentón y las mejillas con un trazo continuo, junto con el contorno de la oreja y las dos líneas finas del cuello.',
      tip: 'Apoyá la mano en un borde cómodo y girá un poco la hoja si te ayuda a hacer la curva parejita.',
      action: 'firme'
    },
    {
      title: 'Entintado del pelo bob',
      instruction:
        'Delineá el contorno exterior del pelo, las puntas del flequillo y las líneas cortas internas que sugieren el brillo y los mechones sueltos.',
      tip: 'Levantá la microfibra rápido al llegar a cada punta para que los pelos terminen bien afilados.',
      action: 'firme'
    },
    {
      title: 'Entintado de capucha y cordones',
      instruction:
        'Fijá la silueta gruesa de la capucha doblada sobre los hombros, los pliegues del cuello y los bordes paralelos de ambos cordones.',
      tip: 'Mantené una pequeña separación limpia entre cada cordón y el pecho del buzo.',
      action: 'firme'
    },
    {
      title: 'Entintado de mangas y buzo',
      instruction:
        'Pasá a tinta negra toda la tela del buzo, los puños ajustados, el bolsillo delantero y las arrugas profundas del codo y la espalda.',
      tip: 'Combiná líneas firmes en el contorno exterior con trazos más finos para las arrugas internas.',
      action: 'firme'
    },
    {
      title: 'Entintado de manos y pantalón',
      instruction:
        'Repasá con cuidado los dedos entrelazados, el borde del muslo, las rodillas flexionadas y las botamangas ajustadas sobre los tobillos.',
      tip: 'Tomate tu tiempo en las manos: unas líneas finas entre dedos hacen toda la diferencia.',
      action: 'firme'
    },
    {
      title: 'Entintado de medias y zapatillas',
      instruction:
        'Terminá la tinta marcando las medias, las tiras de las suelas, las costuras de lona y cada cruce de los cordones blancos.',
      tip: 'Asegurate de que no se cierre demasiado el espacio dentro de los moños para pintarlos cómodamente.',
      action: 'firme'
    },
    {
      title: 'Limpieza de guías y grafito',
      instruction:
        'Esperá unos segundos a que seque la tinta y pasá la goma blanca con suavidad sobre toda la hoja hasta eliminar las líneas celestes y el lápiz.',
      tip: 'Barré las migas con la mano abierta o un pincel limpio para no doblar la hoja.',
      action: 'goma'
    },
    {
      title: 'Piel cálida, manos, tobillos y ojos',
      instruction:
        'Pintá la piel del rostro, la oreja, el cuello, las manos entrelazadas y ambos tobillos con tono durazno suave, sumá rubor rosado y rellená los iris en castaño claro.',
      tip: 'Dejá bien blancos los brillos chiquitos de cada ojo y el fondo de la esclerótica.',
      action: 'color'
    },
    {
      title: 'Base plana del pelo oscuro',
      instruction:
        'Cubrí todo el corte bob con una capa pareja de castaño grisáceo oscuro sin apretar demasiado para no perder las líneas de tinta internas.',
      tip: 'Usá trazos largos en la misma dirección de los mechones así el color queda prolijo.',
      action: 'color'
    },
    {
      title: 'Sombras y brillos del pelo',
      instruction:
        'Sumá la franja brillante suave arriba de la coronilla y oscurecé ligeramente la parte baja del flequillo y las puntas detrás del cuello.',
      tip: 'Esos toques de luz vertical hacen que el pelo oscuro cobre vida y volumen al toque.',
      action: 'color'
    },
    {
      title: 'Buzo menta con pliegues suaves',
      instruction:
        'Rellená la capucha, los cordones y las mangas en verde menta pastel, luego reforzá con menta más grisáceo la sombra bajo la capucha, el codo y el bolsillo.',
      tip: 'Dejar la parte superior de la manga más clarita simula una luz suave viniendo desde arriba.',
      action: 'color'
    },
    {
      title: 'Pantalón azul, medias y zapatillas',
      instruction:
        'Coloreá el pantalón en azul pizarra oscuro con sombras más profundas debajo del brazo, dejá blancas las medias y pintá la lona de las zapatillas en el mismo menta suave.',
      tip: 'Mantener las punteras, los cordones y la suela en blanco puro crea un contraste fresquísimo.',
      action: 'color'
    },
    {
      title: 'Sombra en el piso y toque final',
      instruction:
        'Cerrá la lámina con una sombra ovalada muy clarita en beige debajo de las zapatillas y del pantalón para apoyar toda la figura sobre el suelo.',
      tip: '¡Brillante, Oli! Lograste una pose completa, tierna y súper natural lista para tu carpeta.',
      action: 'color'
    }
  ],
  strokes: []
};
