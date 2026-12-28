import type { DrawingLesson } from '../../types';

const ROBLOX_HAIR_MATERIALS = [
  'Lápiz celeste o HB suave',
  'Lápiz 2B y goma blanca',
  'Microfibra o marcador negro fino',
  'Lápices o marcadores de colores'
];

const SLUG = 'peinado-trenzas-dobles-lazos';

/** Lección B4e: Trenzas Dobles con Lazos (30 micro-pasos) */
export const B4E_LESSON: DrawingLesson = {
  id: `roblox-${SLUG}`,
  code: 'B4e',
  levelId: 'nivel-roblox-peinados',
  order: 34,
  title: 'Trenzas Dobles con Lazos',
  subtitle: 'Cabello caramelo miel con dos trenzas tejidas, lazos amarillo manteca y margaritas chiquitas',
  emoji: '🌼',
  category: 'roblox-peinados',
  difficulty: 'Intermedio',
  durationMinutes: 22,
  materials: ROBLOX_HAIR_MATERIALS,
  coverImage: `./images/dibujo/roblox/${SLUG}-paso-30.webp`,
  stepImages: Array.from({ length: 30 }, (_, i) => `./images/dibujo/roblox/${SLUG}-paso-${i + 1}.webp`),
  steps: [
    {
      title: 'Cabeza cilíndrica en la parte superior media',
      instruction:
        'Ubicá el bloque redondeado de la cabeza Roblox apenas por encima de la mitad de la hoja con lápiz celeste suave para dar aire abajo a las dos trenzas largas.',
      tip: 'Dejar margen abajo evita apurar el tejido cerca del borde del papel.',
      action: 'suave'
    },
    {
      title: 'Raya media y horizontal de las mejillas',
      instruction:
        'Dividí el dibujo con una vertical punteada que suba hasta la corona y marcá una guía curva sutil a la altura media de la frente para simetrizar ambos flequillos.',
      tip: 'En un peinado simétrico de dos trenzas este eje te ordena todo el proceso.',
      action: 'suave'
    },
    {
      title: 'Óvalo base del volumen superior',
      instruction:
        'Rodeá la mitad alta de la cabeza con un óvalo amplio y mullido que marque el contorno exterior de la melena antes de bajar hacia el tejido.',
      tip: 'No lo hagas demasiado ancho a los costados: las trenzas se ven más lindas pegadas al rostro.',
      action: 'suave'
    },
    {
      title: 'Guías del flequillo partido en dos alas',
      instruction:
        'Desde el centro de la frente sacá dos curvas en abanico que caigan hacia afuera pasando justo por arriba de donde nacerán los laterales trenzados.',
      tip: 'Imaginá dos comas suaves abiertas para lograr el marco dulce del rostro.',
      action: 'suave'
    },
    {
      title: 'Cilindros guía de ambas trenzas',
      instruction:
        'Bajá dos cápsulas alargadas y derechas a cada lado del mentón que marquen el largo y el grosor total de cada trenza desde las mejillas hasta el lazo bajo.',
      tip: 'Hacelas ligeramente más angostas hacia abajo para que las trenzas se vean naturales.',
      action: 'suave'
    },
    {
      title: 'Marcas de moños bajos y hebillas altas',
      instruction:
        'Sumá dos elipses horizontales cerca de la punta de cada trenza para los lazos grandes y dos circulitos a la altura de las sienes para los moñitos y las margaritas.',
      tip: 'Asegurate de que las elipses bajas queden alineadas sobre la misma altura.',
      action: 'suave'
    },
    {
      title: 'Contorno limpio del rostro del maniquí',
      instruction:
        'Con lápiz 2B suave dibujá el perímetro de las mejillas y la curva ancha del mentón, deteniendo el trazo donde empiezan el flequillo y las mechas laterales.',
      tip: 'Dejá una línea parejita para que el cabello enmarque la carita sin taparla.',
      action: 'normal'
    },
    {
      title: 'Coronilla partida y nacimiento del pelo',
      instruction:
        'Bocetá las dos curvas suaves de lo alto de la cabeza con su pequeño valle en el centro y algunas líneas largas que se deslizan hacia ambos lados.',
      tip: 'Esa formita de corazón apenas sugerida arriba se ve super prolija en peinados partidos.',
      action: 'normal'
    },
    {
      title: 'Moñitos superiores y flores margarita',
      instruction:
        'Sobre cada sien armá un moño chiquito inclinado de cinta y pegá justo debajo una margarita pequeña con pétalos redondeados y botón central.',
      tip: 'Incliná levemente los moños acompañando la caída del cabello.',
      action: 'normal'
    },
    {
      title: 'Flequillo lateral izquierdo con punta abierta',
      instruction:
        'Definí el ala izquierda del flequillo que baja desde la raya media bordeando la margarita y remata en una puntita curva hacia afuera junto a la mejilla.',
      tip: 'Agregá una hebrita interna para darle volumen antes de comenzar la trenza.',
      action: 'normal'
    },
    {
      title: 'Flequillo lateral derecho simétrico',
      instruction:
        'Repetí el diseño en el flanco derecho rodeando el moñito y la flor opuesta, terminando el borde exterior en punta afilada hacia afuera.',
      tip: 'Revisá que las dos aberturas frontales dejen ver la misma cantidad de frente.',
      action: 'normal'
    },
    {
      title: 'Tramo tejido de la trenza izquierda',
      instruction:
        'Dentro de la cápsula izquierda dibujá los eslabones cruzados de una trenza de tres cabos en forma de gotas alternadas que bajan hacia el centro.',
      tip: 'Hacé primero una fila en diagonal y luego encastrá la opuesta como una espiga suave.',
      action: 'normal'
    },
    {
      title: 'Lazo bajo y mechón suelto izquierdo',
      instruction:
        'Al pie de la trenza izquierda armá el moño de cinta con dos lazos redondeados y colas en V, y dejá caer abajo una colita de pelo gordita y curvada.',
      tip: 'Apretar la forma del cabello justo en el nudo hace creer que la cinta realmente ata la trenza.',
      action: 'normal'
    },
    {
      title: 'Tramo tejido de la trenza derecha',
      instruction:
        'Armá la trenza derecha tejiendo los gajos inclinados con la misma cantidad de cruces que la izquierda para que ambas queden equilibradas.',
      tip: 'No te olvides de sumar el pequeño mechón lacio que cae junto a la mejilla antes del nudo.',
      action: 'normal'
    },
    {
      title: 'Lazo bajo de la trenza derecha',
      instruction:
        'Dibujá el moño inferior derecho sobre el cierre del tejido con sus lazos simétricos y dos colitas de cinta desplegadas hacia los costados.',
      tip: 'Comprobá con la mirada que los dos nudos estén nivelados en horizontal.',
      action: 'normal'
    },
    {
      title: 'Colita final derecha y mechones sueltos',
      instruction:
        'Cerrá la punta inferior derecha con el penacho de pelo que cuelga debajo del moño y repasá las hebras finitas que se escapan junto a ambas trenzas.',
      tip: 'Dejar un par de pelitos curvos afuera evita que las trenzas parezcan rígidas.',
      action: 'normal'
    },
    {
      title: 'Entintado del contorno del maniquí',
      instruction:
        'Con microfibra negra pasá en limpio las mejillas y el mentón del bloque Roblox sin cerrar por encima de los mechones del costado.',
      tip: 'Un trazo suave y firme en el mentón sostiene visualmente las trenzas.',
      action: 'firme'
    },
    {
      title: 'Entintado de la coronilla y raya central',
      instruction:
        'Entintá el borde superior abombado de la cabeza y la línea fina de la partición central, suavizando el trazo hacia las puntas de arriba.',
      tip: 'Mantener aire entre las líneas internas deja espacio para las luces doradas.',
      action: 'firme'
    },
    {
      title: 'Entintado del flequillo y accesorios altos',
      instruction:
        'Repasá primero los dos moñitos superiores y las dos margaritas, y después delineá en limpio ambos flequillos laterales y las mechas cortas de la cara.',
      tip: 'Detener la línea de cabello contra cada flor hace que los accesorios salten al frente.',
      action: 'firme'
    },
    {
      title: 'Entintado del tejido de la trenza izquierda',
      instruction:
        'Trazá en limpio cada gajo cruzado de la trenza izquierda siguiendo el ritmo alternado de espiga, cuidando que no se cierren demasiado negras las uniones.',
      tip: 'Un contorno apenas más marcado por fuera unifica toda la trenza.',
      action: 'firme'
    },
    {
      title: 'Entintado del moño bajo y punta izquierda',
      instruction:
        'Entintá con prolijidad el lazo inferior izquierdo, sus colas recortadas en V y el penacho final redondeado que se afila al llegar abajo.',
      tip: 'Hacé el nudo bien firme para que la cinta parezca abrazar el mechón.',
      action: 'firme'
    },
    {
      title: 'Entintado del tejido de la trenza derecha',
      instruction:
        'Definí los eslabones entrelazados de la trenza derecha y los pelitos finos sueltos alrededor manteniendo el mismo ritmo prolijo que en el lado opuesto.',
      tip: 'Frená cada línea justo en el cruce interior para que el trenzado se lea cristalino.',
      action: 'firme'
    },
    {
      title: 'Entintado del moño y cierre derecho',
      instruction:
        'Completá el entintado pasando en limpio el lazo inferior derecho, sus dos cintas sueltas y la puntita final del cabello caramelo.',
      tip: 'Revisá que las dos colitas de pelo terminen con curvas suaves y parecidas.',
      action: 'firme'
    },
    {
      title: 'Borrado limpio en trenzas y margaritas',
      instruction:
        'Con la goma blanca eliminá suavemente las cápsulas celestes, las elipses de los moños y las líneas de grafito dejando intacta cada puntada del trenzado.',
      tip: 'Pasá la goma a favor de las trenzas para cuidar las hebras finas del contorno.',
      action: 'goma'
    },
    {
      title: 'Sombra gris delicada en la cara',
      instruction:
        'Sombreá las mejillas laterales y la curva inferior del maniquí con gris muy suave para marcar el volumen redondo sin tapar la luminosidad blanca.',
      tip: 'Ese volumen sutil hace que ambas trenzas parezcan caer por delante.',
      action: 'color'
    },
    {
      title: 'Caramelo miel en coronilla y flequillo',
      instruction:
        'Pintá la parte superior y el flequillo en tonos miel caramelo suave, dejando franjas más cremitas en la curva media para simular brillo natural.',
      tip: 'Mezclar un poquito de ocre claro en las puntas evita que el castaño quede plano.',
      action: 'color'
    },
    {
      title: 'Moñitos manteca y margaritas blancas',
      instruction:
        'Coloreá los dos moños altos en amarillo manteca pastel y pintá el botón central de cada margarita, dejando apenas sombreados los pétalos blancos.',
      tip: 'Apretar poquito alrededor del nudo del moño crea pliegues dulces de cinta.',
      action: 'color'
    },
    {
      title: 'Color con relieve en la trenza izquierda',
      instruction:
        'Pintá cada gajo de la trenza izquierda oscureciendo apenas los huecos donde se cruza con el siguiente y dejando el lomo de cada eslabón más doradito.',
      tip: 'Ese contraste simple de luz y sombra vuelve el tejido tridimensional.',
      action: 'color'
    },
    {
      title: 'Color con relieve en la trenza derecha',
      instruction:
        'Aplicá el mismo juego de miel y caramelo suave en la trenza derecha respetando los mechones finitos sueltos del costado.',
      tip: 'Cuidá que ambos tejidos conserven la misma intensidad de tono.',
      action: 'color'
    },
    {
      title: 'Lazos bajos y puntas finales en color',
      instruction:
        'Terminá pintando los dos moños inferiores en amarillo manteca con sombras cálidas en los pliegues, y coloreá ambos penachos finales con pinceladas suaves hacia la punta.',
      tip: 'Dejar un brillito claro en el centro de los lazos completa el estilo tierno y artesanal.',
      action: 'color'
    }
  ],
  strokes: []
};
