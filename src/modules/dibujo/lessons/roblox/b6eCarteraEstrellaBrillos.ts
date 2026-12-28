import type { DrawingLesson } from '../../types';

const ROBLOX_ACCESSORY_MATERIALS = [
  'Lápiz celeste o HB suave',
  'Lápiz 2B y goma blanca',
  'Microfibra o marcador negro fino',
  'Lápices o marcadores de colores'
];

const SLUG = 'accesorio-cartera-estrella-brillos';

/** Lección B6e: Cartera Estrella con Brillos (30 micro-pasos) */
export const B6E_LESSON: DrawingLesson = {
  id: `roblox-${SLUG}`,
  code: 'B6e',
  levelId: 'nivel-roblox-accesorios',
  order: 54,
  title: 'Cartera Estrella con Brillos',
  subtitle: 'Carterita Roblox en forma de estrella amarilla acolchada con cadena dorada, dije rosa y destellos',
  emoji: '⭐',
  category: 'roblox-accesorios',
  difficulty: 'Base',
  durationMinutes: 18,
  materials: ROBLOX_ACCESSORY_MATERIALS,
  coverImage: `./images/dibujo/roblox/${SLUG}-paso-30.webp`,
  stepImages: Array.from({ length: 30 }, (_, i) => `./images/dibujo/roblox/${SLUG}-paso-${i + 1}.webp`),
  steps: [
    {
      title: 'Eje vertical y arco de la cadena',
      instruction:
        'Con lápiz celeste suave trazá un eje central vertical y dibujá arriba una curva alta en forma de U invertida para guiar la caída de la cadena dorada.',
      tip: 'Dejá bastante margen arriba de la estrella para que la correa entre entera sin cortarse.',
      action: 'suave'
    },
    {
      title: 'Polígono guía de la estrella frontal',
      instruction:
        'En la mitad inferior encajá una estrella de cinco puntas apenas girada hacia la derecha, suavizando mentalmente las esquinas porque el bolso es acolchado.',
      tip: 'Unir primero las diez esquinas con rectas livianas evita que las puntas salgan desparejas.',
      action: 'suave'
    },
    {
      title: 'Fuelle lateral en perspectiva izquierda',
      instruction:
        'Desde la punta superior y las puntas izquierdas sacá una banda paralela hacia atrás y abajo para plantear el espesor rígido de la carterita.',
      tip: 'Desplazar todas las puntas hacia la misma dirección izquierda mantiene firme la vista 3/4.',
      action: 'suave'
    },
    {
      title: 'Línea del cierre y ubicación del dije',
      instruction:
        'Trazá un arco suave siguiendo el borde del fuelle izquierdo para el cierre superior y marcá un círculo pequeño donde colgará el dije de estrellita.',
      tip: 'Poner el dije en el lado izquierdo equilibra el peso visual frente a la punta derecha amplia.',
      action: 'suave'
    },
    {
      title: 'Círculos guía para los tres destellos',
      instruction:
        'Anotá tres circulitos chiquitos: dos sobre la cara amarilla brillante y uno flotando apenas al costado derecho para ubicar los destellos de cuatro puntas.',
      tip: 'Distribuir los brillos en triángulo evita que se vean alineados o amontonados.',
      action: 'suave'
    },
    {
      title: 'Elipse horizontal de sombra flotante',
      instruction:
        'Dibujá debajo de la punta inferior izquierda una elipse suave punteada que servirá como referencia para la sombra proyectada de la cartera.',
      tip: 'Mantené la sombra alineada bajo el centro de gravedad de la estrella para que flote con naturalidad.',
      action: 'suave'
    },
    {
      title: 'Eslabones superiores del arco dorado',
      instruction:
        'Con lápiz de grafito convertí la cima del arco en eslabones ovalados entrelazados, alternando unos vistos de frente y otros de canto más finito.',
      tip: 'Alternar el ancho de cada argolla hace que la cadena se vea inmediatamente realista y tejida.',
      action: 'normal'
    },
    {
      title: 'Bajada izquierda de la cadena y argolla',
      instruction:
        'Continuá dibujando los eslabones descendiendo hacia el costado izquierdo y conectalos a un aro metálico redondo cosido a la orejita del fuelle.',
      tip: 'Asegurate de que el último eslabón enganche justo dentro del aro para que no parezca suelto.',
      action: 'normal'
    },
    {
      title: 'Bajada derecha de la cadena y argolla',
      instruction:
        'Armá la cadena derecha bajando en curva suave hasta su argolla metálica sujeta justo detrás del borde superior derecho de la estrella.',
      tip: 'Esconder parcialmente la hebilla derecha refuerza el giro tridimensional del bolso.',
      action: 'normal'
    },
    {
      title: 'Punta superior y cierre dentado curvo',
      instruction:
        'Redondeá la punta más alta de la estrella frontal con un relieve acolchado, y trazá por dentro del fuelle la tira crema con rayitas cortas del cierre.',
      tip: 'Curvá ligeramente los bordes exteriores para que la cartera parezca mullida y no de cartón.',
      action: 'normal'
    },
    {
      title: 'Fuelle izquierdo grueso y costura',
      instruction:
        'Definí el lomo redondeado de la punta izquierda del bolso, incluyendo el ribete de costura que separa el frente de la franja lateral en perspectiva.',
      tip: 'Repetí la misma curva suave tanto en el borde frontal como en el trasero.',
      action: 'normal'
    },
    {
      title: 'Deslizador metálico y dije de estrella',
      instruction:
        'Bocetá el tirador metálico asomando sobre el cierre superior, un eslabón chiquito y el dije de estrella gordita colgando hacia abajo.',
      tip: 'Trazar el dije un poquito más inclinado que el bolso le da sensación de estar colgado.',
      action: 'normal'
    },
    {
      title: 'Base izquierda y punta inferior',
      instruction:
        'Bajá por la panza izquierda del fuelle hasta cerrar la base de la punta inferior izquierda con una curva bien blanda y su borde doble de ribete.',
      tip: 'Mantené el grosor del fuelle algo más visible abajo para acentuar el volumen del bolso.',
      action: 'normal'
    },
    {
      title: 'Punta derecha y destello doble frontal',
      instruction:
        'Construí el pico derecho redondeado y el costado lateral superior, dibujando adentro el par de destellos finos de cuatro puntas con trazos livianos.',
      tip: 'Hacé cada lado del brillo curvado hacia adentro para lograr chispitas limpias y mágicas.',
      action: 'normal'
    },
    {
      title: 'Punta inferior derecha y brillo restante',
      instruction:
        'Cerrá el borde inferior uniendo el valle central con la punta derecha redondeada y sumá la sombra inferior del fuelle más los otros dos destellos.',
      tip: 'Recordá mostrar la fina franja de debajo en la curva media para completar el efecto 3D.',
      action: 'normal'
    },
    {
      title: 'Revisión de la silueta y los brillos',
      instruction:
        'Controlá que las cinco puntas luzcan parejas y mullidas, que la cadena se sienta liviana y que los eslabones se entrelacen sin saltos.',
      tip: 'Si un eslabón quedó muy grueso, emparejalo antes de tomar la microfibra.',
      action: 'normal'
    },
    {
      title: 'Entintado del arco alto de la cadena',
      instruction:
        'Con microfibra negra pasá en limpio los eslabones superiores con mucha precisión, respetando qué aro pasa por arriba y cuál por debajo.',
      tip: 'Usá la punta bien liviana para que la cadena dorada luzca delicada y femenina.',
      action: 'firme'
    },
    {
      title: 'Entintado de ambas caídas de cadena',
      instruction:
        'Entintá los tramos izquierdo y derecho bajando hasta sus dos argollas metálicas y las lengüetas cortas que se cosen al lateral del bolso.',
      tip: 'Conservá un pequeñito espacio blanco dentro de cada eslabón para poder teñirlo luego de dorado.',
      action: 'firme'
    },
    {
      title: 'Entintado de la punta alta y el cierre',
      instruction:
        'Repasá la punta superior redondeada de la estrella, la curva trasera del fuelle y las marquitas chiquitas y parejas del cierre crema.',
      tip: 'Las líneas de costura y dientes van muy suaves frente al grosor de la silueta externa.',
      action: 'firme'
    },
    {
      title: 'Entintado del fuelle izquierdo y dije',
      instruction:
        'Definí el lomo izquierdo, el ribete de unión, el deslizador metálico del cierre y la estrellita colgante con su contorno prolijo.',
      tip: 'Dejá el contorno del dije bien nítido porque va a ser el único acento rosa del diseño.',
      action: 'firme'
    },
    {
      title: 'Entintado de la base inferior izquierda',
      instruction:
        'Entintá con pulso continuo la caída lateral izquierda y la punta inferior acolchada hasta la curva del valle bajo de la estrella.',
      tip: 'Mantené fluido el encuentro entre el frente y el fuelle para conservar la suavidad del cuero.',
      action: 'firme'
    },
    {
      title: 'Entintado del costado y punta derecha',
      instruction:
        'Pasá en limpio la punta derecha amplia, el valle superior y la base inferior derecha incluyendo la pestaña de espesor que asoma debajo.',
      tip: 'Frená donde nacen los destellos para no tapar su centro con trazos gruesos.',
      action: 'firme'
    },
    {
      title: 'Entintado suave de los tres destellos',
      instruction:
        'Cerrá la tinta dibujando con la presión mínima los destellos de cuatro puntas sobre el bolso y el que flota a la derecha, junto con cualquier línea pendiente.',
      tip: 'Si un destello queda bien fino, luego en color se verá mucho más etéreo y brillante.',
      action: 'firme'
    },
    {
      title: 'Borrado completo de las guías celestes',
      instruction:
        'Con la goma blanca limpiá todas las líneas guía y restos de grafito hasta dejar la carterita y su cadena brillando limpias sobre el fondo crema.',
      tip: 'Sujetá la hoja con suavidad alrededor de la cadena fina para evitar pliegues.',
      action: 'goma'
    },
    {
      title: 'Dorado pastel en toda la cadena',
      instruction:
        'Pintá cada eslabón de la cadena y ambas argollas metálicas en amarillo dorado clarito, dejando pequeñitos reflejos crema en la curva superior.',
      tip: 'Trabajá con punta bien afilada para no salirse al fondo blanco entre los eslabones.',
      action: 'color'
    },
    {
      title: 'Sombra durazno en el fuelle izquierdo',
      instruction:
        'Coloreá la pared lateral izquierda y la tira del cierre con amarillo manteca más cálido y toques durazno suave para mostrar el grosor en sombra.',
      tip: 'Degradar hacia un tono tostado cerca de la base resalta la curva acolchada del bolso.',
      action: 'color'
    },
    {
      title: 'Dije de estrella en rosa esmaltado',
      instruction:
        'Rellená la estrellita colgante en rosa pastel suave con un brillito claro en la parte superior y pintá el deslizador metálico en gris perla.',
      tip: 'Dejar un filo blanco fino por dentro del dije imita al toque el esmalte brillante.',
      action: 'color'
    },
    {
      title: 'Luz amarilla manteca en la cara alta',
      instruction:
        'Aplicá amarillo manteca muy suave sobre la parte superior y derecha del frente, dejando el centro casi blanco crema para simular el acabado charol.',
      tip: 'Usá trazos ligeros y circulares para que el color luzca bien parejo y luminoso.',
      action: 'color'
    },
    {
      title: 'Degradé cálido en la base y destellos',
      instruction:
        'Reforzá suavemente con ocre melocotón los bordes bajos y la curva del valle inferior, y tocá los contornos de las estrellitas de brillo con rosa suave.',
      tip: 'Contornear los destellos en rosa pastel deja su centro blanco súper resplandeciente.',
      action: 'color'
    },
    {
      title: 'Sombra proyectada y cierre final',
      instruction:
        'Rellená la elipse del suelo con lápiz gris taupe suave y revisá que el contraste entre el oro, el amarillo pastel y el dije rosa quede equilibrado.',
      tip: 'Un sombreado más suave en los bordes de la elipse termina de levantar la cartera en el aire.',
      action: 'color'
    }
  ],
  strokes: []
};
