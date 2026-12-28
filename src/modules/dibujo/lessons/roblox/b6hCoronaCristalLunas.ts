import type { DrawingLesson } from '../../types';

const ROBLOX_ACCESSORY_MATERIALS = [
  'Lápiz celeste o HB suave',
  'Lápiz 2B y goma blanca',
  'Microfibra o marcador negro fino',
  'Lápices o marcadores de colores'
];

const SLUG = 'accesorio-corona-cristal-lunas';

/** Lección B6h: Corona de Cristal y Lunas (30 micro-pasos) */
export const B6H_LESSON: DrawingLesson = {
  id: `roblox-${SLUG}`,
  code: 'B6h',
  levelId: 'nivel-roblox-accesorios',
  order: 57,
  title: 'Corona de Cristal y Lunas',
  subtitle: 'Tiara Roblox de filigrana champagne con perlas, cristales celestes y lila, luna creciente y estrella rosa',
  emoji: '👑',
  category: 'roblox-accesorios',
  difficulty: 'Intermedio',
  durationMinutes: 24,
  materials: ROBLOX_ACCESSORY_MATERIALS,
  coverImage: `./images/dibujo/roblox/${SLUG}-paso-30.webp`,
  stepImages: Array.from({ length: 30 }, (_, i) => `./images/dibujo/roblox/${SLUG}-paso-${i + 1}.webp`),
  steps: [
    {
      title: 'Eje simétrico y elipse de la base',
      instruction:
        'Con lápiz celeste suave trazá un eje vertical central y dibujá en el tercio bajo una elipse ancha horizontal para el aro metálico de la corona.',
      tip: 'Verificar primero la simetría de la elipse asegura que la tiara se vea elegante y derecha.',
      action: 'suave'
    },
    {
      title: 'Doble arco frontal para la fila de perlas',
      instruction:
        'Sobre la mitad delantera del aro trazá dos curvas paralelas que suben suavemente hacia el centro para enmarcar el borde con perlitas.',
      tip: 'Elevar un poco la parte frontal crea la postura majestuosa típica de las tiaras.',
      action: 'suave'
    },
    {
      title: 'Círculo de la luna creciente y estrella',
      instruction:
        'Centrado arriba de la corona dibujá un círculo mediano sobre el eje vertical y un circulito pequeño recostado adentro para guiar la estrella colgante.',
      tip: 'Dejar un espacio aireado entre la luna y la base da lugar a las filigranas centrales.',
      action: 'suave'
    },
    {
      title: 'Triángulos guía de los cinco cristales',
      instruction:
        'A ambos lados del eje planteá triángulos altos y medianos en abanico alternando alturas para ubicar los cuarzos facetados principales y el cristal central.',
      tip: 'Hacer más altos los dos cristales intermedios arma un perfil armonioso en arco.',
      action: 'suave'
    },
    {
      title: 'Curvas de los cristales exteriores',
      instruction:
        'Sumá en los extremos izquierdo y derecho dos guías curvas chiquitas que cierran la caída lateral de las puntas hacia el borde de la tiara.',
      tip: 'Inclinar las puntas hacia afuera acompaña la redondez natural de la corona.',
      action: 'suave'
    },
    {
      title: 'Arco guía de filigrana y sombra',
      instruction:
        'Trazá un arco punteado suave uniendo la altura media de los rulos dorados y dibujá abajo la elipse de sombra flotante centrada sobre el eje.',
      tip: 'Respetar ese arco invisible hace que los espirales metálicos se vean parejos.',
      action: 'suave'
    },
    {
      title: 'Fila de perlas en la mitad izquierda',
      instruction:
        'Con lápiz de grafito bocetá el borde izquierdo del anillo dorado y rellená la canaleta frontal con perlitas redondas bien juntas y parejas.',
      tip: 'Comenzá por la perla central y avanzá hacia afuera para mantener el ritmo equilibrado.',
      action: 'normal'
    },
    {
      title: 'Fila de perlas en la mitad derecha',
      instruction:
        'Continuá colocando las perlitas redondas a lo largo del tramo derecho, achicándolas apenas al acercarse al costado en perspectiva.',
      tip: 'Reducir suavemente las cuentas en los extremos vende al instante la curva circular.',
      action: 'normal'
    },
    {
      title: 'Aro interior trasero y rulos internos',
      instruction:
        'Definí el ancho liso del aro trasero visible por dentro de la abertura y agregá los dos delicados rulos simétricos que asoman cerca de las esquinas.',
      tip: 'Hacer más delgado el borde trasero ayuda a percibir enseguida la profundidad.',
      action: 'normal'
    },
    {
      title: 'Luna creciente y estrella colgante',
      instruction:
        'Transformá el círculo superior en una medialuna fina y elegante, dibujando el eslabón mínimo que sostiene la estrella de cinco puntas en el hueco.',
      tip: 'Afilar las puntas de la luna le aporta una silueta mágica y delicada.',
      action: 'normal'
    },
    {
      title: 'Cristales y filigrana del borde izquierdo',
      instruction:
        'Bocetá las puntas facetadas exteriores de la izquierda con sus aristas interiores rectas y los espirales dorados que abrazan la base.',
      tip: 'Trazar una arista central que se divide hacia arriba convierte un triángulo en cristal tallado.',
      action: 'normal'
    },
    {
      title: 'Cuarzo alto y rulos intermedios izquierdos',
      instruction:
        'Definí el cristal celeste alto de la izquierda, su vecino lila más bajito y los arcos simétricos de metal con pequeñas gotitas perladas en las uniones.',
      tip: 'Asegurate de que cada espiral apoye con naturalidad sobre la banda de perlas.',
      action: 'normal'
    },
    {
      title: 'Cristal central y rulos en corazón',
      instruction:
        'Dibujá el cuarzo lila en forma de rombo justo bajo la luna creciente, rodeado por dos filigranas enfrentadas que forman un delicado corazón dorado.',
      tip: 'Conectar ambos rulos bajo la luna une todo el diseño en una sola pieza coherente.',
      action: 'normal'
    },
    {
      title: 'Cristal alto y filigranas derechas',
      instruction:
        'Repetí en espejo las curvas doradas de la derecha abrazando el cristal lila alto y el celeste vecino con sus aristas geométricas bien limpias.',
      tip: 'Compará las alturas con el lado izquierdo para mantener una tiara real bien equilibrada.',
      action: 'normal'
    },
    {
      title: 'Cristales y cierre lateral derecho',
      instruction:
        'Terminá de bocetar las dos puntas cristalinas pequeñas y el último rulo dorado que remata el costado derecho contra la banda de perlas.',
      tip: 'Dejar las puntas más cortas hacia los bordes acentúa el enfoque en la luna central.',
      action: 'normal'
    },
    {
      title: 'Pulido de simetría y facetas',
      instruction:
        'Revisá que las aristas de todos los cuarzos sean nítidas, que ninguna perla quede aplastada y que los rulos dorados fluyan con suavidad.',
      tip: 'Borrá suavemente cualquier cruce molesto antes de tomar la microfibra fina.',
      action: 'normal'
    },
    {
      title: 'Entintado del frente de perlas',
      instruction:
        'Con microfibra negra pasá en limpio los bordes paralelos del frente metálico y dibujá cada perlita redonda con trazo firme y parejo.',
      tip: 'Un contorno bien limpio en las perlas es la clave para que luzcan como joyería fina.',
      action: 'firme'
    },
    {
      title: 'Entintado del aro trasero y rulos internos',
      instruction:
        'Repasá el borde curvo trasero visible por el hueco de la corona junto con los dos arabescos suaves que se esconden a los costados internos.',
      tip: 'Trabajá más liviana la línea interior que el borde delantero para conservar profundidad.',
      action: 'firme'
    },
    {
      title: 'Entintado de la luna y estrella colgante',
      instruction:
        'Definí con precisión el arco limpio de la medialuna, el diminuto enganche superior y los cinco picos suaves de la estrella que cuelga adentro.',
      tip: 'Frená suavemente en la punta de cada pico de la estrella para no redondearla de más.',
      action: 'firme'
    },
    {
      title: 'Entintado de cristales y rulos izquierdos',
      instruction:
        'Entintá las puntas facetadas del ala izquierda marcando sus aristas interiores más delgadas y definí las volutas doradas en relieve delante de los cuarzos.',
      tip: 'Recordá que el metal pasa por adelante: frená las líneas de los cristales al llegar a la filigrana.',
      action: 'firme'
    },
    {
      title: 'Entintado central bajo la luna',
      instruction:
        'Pasá en limpio el cristal romboidal del medio, los espirales en forma de corazón que sostienen la luna y los cristales altos flanqueándolos.',
      tip: 'Usá una presión ligera en las facetas internas para mantener el aspecto de hielo translúcido.',
      action: 'firme'
    },
    {
      title: 'Entintado del tramo intermedio derecho',
      instruction:
        'Repasá el cuarzo lila alto derecho, los arabescos simétricos frente a él y el borde superior del penúltimo cristal celeste con trazos rectos y nítidos.',
      tip: 'Apoyar el meñique en el papel te ayuda a tirar facetas rectas sin usar regla.',
      action: 'firme'
    },
    {
      title: 'Entintado del cristal exterior derecho',
      instruction:
        'Cerrá la tinta repasando el grupo de puntas exteriores de la derecha, el último rulo dorado lateral y cualquier detalle chiquito pendiente.',
      tip: 'Verificá que el extremo derecho quede igual de prolijo y definido que el izquierdo.',
      action: 'firme'
    },
    {
      title: 'Limpieza de guías y líneas auxiliares',
      instruction:
        'Pasá suavemente la goma blanca sobre todas las elipses, triángulos celestes y restos de lápiz hasta dejar la tiara impecable sobre el papel.',
      tip: 'Limpiá de adentro hacia afuera para cuidar el encaje delicado de la luna y los rulos.',
      action: 'goma'
    },
    {
      title: 'Luna en oro champagne y estrella rosa',
      instruction:
        'Pintá la medialuna creciente en dorado champagne pastel con reflejo crema al centro, y rellená la estrellita colgante en rosa pastel luminoso.',
      tip: 'Dejar un filo claro arriba de la luna le da un brillo metálico muy delicado.',
      action: 'color'
    },
    {
      title: 'Cristales celestes y lila lado izquierdo',
      instruction:
        'Coloreá las facetas de la izquierda alternando celeste hielo y lila lavanda muy suaves, dejando aristas blancas puras para simular el brillo del cuarzo.',
      tip: 'Pintá cada cara plana con un tono distinto y muy clarito para encender la transparencia.',
      action: 'color'
    },
    {
      title: 'Cristales derechos y centro nacarado',
      instruction:
        'Aplicá el mismo juego pastel de lila y celeste sobre el cristal central y las puntas derechas, reforzando apenas la base donde tocan el metal.',
      tip: 'Conservar destellos blancos verticales en las facetas crea ilusión inmediata de cristal real.',
      action: 'color'
    },
    {
      title: 'Oro champagne en filigrana y perlas',
      instruction:
        'Rellená los espirales metálicos y los bordes del anillo frontal en dorado champagne cálido, sombreando con beige la parte baja de cada perlita crema.',
      tip: 'Dejar el lomo superior de cada perla blanco puro hace que brillen todas en hilera.',
      action: 'color'
    },
    {
      title: 'Sombra suave dentro del aro trasero',
      instruction:
        'Pintá el interior del anillo metálico trasero con dorado más apagado y beige grisáceo, reforzando las dos esquinas internas cerca de los rulos.',
      tip: 'Este toque más oscuro empuja la parte trasera hacia atrás y resalta el frente brillante.',
      action: 'color'
    },
    {
      title: 'Sombra flotante y cierre real',
      instruction:
        'Terminá pintando la elipse de sombra gris debajo de la tiara y revisá que el brillo de las perlas, la luna y los cuarzos quede armonioso.',
      tip: 'Una sombra sutil y ancha sostiene visualmente toda la corona en el aire.',
      action: 'color'
    }
  ],
  strokes: []
};
