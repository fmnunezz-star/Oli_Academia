import type { DrawingLesson } from '../../types';

const ROBLOX_MANNEQUIN_MATERIALS = [
  'Lápiz celeste o HB bien suave',
  'Lápiz 2B y goma blanca',
  'Microfibra o marcador negro fino',
  'Lápiz de grafito 4B y difumino'
];

const SLUG = 'maniqui-vista-tres-cuartos-dulce';

/** Lección B1d: Vista en 3/4 Dulce (promovida desde B1-4 · 30 micro-pasos) */
export const B1D_LESSON: DrawingLesson = {
  id: 'roblox-maniqui-vista-tres-cuartos-dulce',
  code: 'B1d',
  levelId: 'nivel-roblox-maniquies',
  order: 4,
  title: 'Vista en 3/4 Dulce',
  subtitle: 'Giro suave en tres cuartos mostrando caras laterales, profundidad del torso y paso leve',
  emoji: '✨',
  category: 'roblox-maniquies',
  difficulty: 'Base',
  durationMinutes: 18,
  materials: ROBLOX_MANNEQUIN_MATERIALS,
  coverImage: `./images/dibujo/roblox/${SLUG}-paso-30.webp`,
  stepImages: Array.from({ length: 30 }, (_, i) => `./images/dibujo/roblox/${SLUG}-paso-${i + 1}.webp`),
  steps: [
    {
      title: 'Bloque de cabeza girado en 3/4',
      instruction:
        'Con lápiz celeste trazá la silueta redondeada de la cabeza arriba del centro, apenas más ancha en volumen que de frente para anticipar el giro hacia la derecha.',
      tip: 'La vista en 3/4 es la favorita en ilustración porque combina claridad frontal con volumen 3D.',
      action: 'suave'
    },
    {
      title: 'Eje vertical desplazado hacia la derecha',
      instruction:
        'Dibujá la línea vertical de la cara corrida claramente a la derecha del centro y sumá el eje horizontal de ojos curvando ligeramente hacia arriba en los extremos.',
      tip: 'Desplazar esa línea es el truco mágico que gira la cabeza al instante sin mover el contorno.',
      action: 'suave'
    },
    {
      title: 'Cuello y torso orientado en ángulo',
      instruction:
        'Ubicá el cuello corto centrado bajo la nuca y armá el torso reloj de arena haciendo un poquito más angosto el lado derecho lejano y más amplio el lado izquierdo cercano.',
      tip: 'Marcá también el eje vertical descentrado del torso para alinear la futura ropa.',
      action: 'suave'
    },
    {
      title: 'Brazos en balanceo suave',
      instruction:
        'Bajá el brazo izquierdo algo retrasado hacia afuera y adelantá ligeramente el brazo derecho inclinado hacia la derecha, cerrando ambos con guías redondas para las pinzas C.',
      tip: 'Esa pequeña diagonal entre las dos manos sugiere una pausa natural antes de dar un paso.',
      action: 'suave'
    },
    {
      title: 'Bloques de muslos en perspectiva',
      instruction:
        'Trazá el muslo izquierdo más retrasado inclinado a la izquierda mostrando su cara lateral redondeada, y proyectá el muslo derecho hacia adelante en diagonal suave.',
      tip: 'Notá cómo las esquinas frontales de cada bloque ya revelan dos caras distintas a la vez.',
      action: 'suave'
    },
    {
      title: 'Pantorrillas, pies y sombra en el piso',
      instruction:
        'Bajá ambas pantorrillas marcando el pie izquierdo algo atrás en la hoja y el derecho ligeramente adelantado y más grande, cerrando con el óvalo horizontal del suelo.',
      tip: 'El pie que se acerca apenas más abajo refuerza el efecto de profundidad en la escena.',
      action: 'suave'
    },
    {
      title: 'Contorno de cabeza suave y cilíndrico',
      instruction:
        'Con lápiz 2B redondeá la cabeza conservando el costado izquierdo más ancho y la curva derecha algo más contenida por el giro en tres cuartos.',
      tip: 'Dejá que la esquina inferior derecha se sienta apenas más redonda que la izquierda.',
      action: 'normal'
    },
    {
      title: 'Cuello cilíndrico y ejes faciales',
      instruction:
        'Definí las paredes del cuello con la sombra plana bajo el mentón y dejá punteadas con extrema suavidad las líneas curvas que cruzan el rostro.',
      tip: 'Esa cruz punteada indica exactamente hacia dónde miraría tu personaje si le sumás ojos.',
      action: 'normal'
    },
    {
      title: 'Torso en perspectiva de tres cuartos',
      instruction:
        'Construí el hombro cercano a la izquierda, la curva del pecho proyectada hacia la derecha y el costado derecho más comprimido bajando hacia la cintura fina.',
      tip: 'Hacé más marcada la curvatura del busto en el lado derecho del dibujo para enfatizar el giro.',
      action: 'normal'
    },
    {
      title: 'Cintura curva y encastre de cadera',
      instruction:
        'Trazá el talle estrecho con su línea punteada curva rodeando el cilindro, abrí la base de la cadera y dejá una curva suave abajo donde encastran ambos muslos.',
      tip: 'Curvar las horizontales alrededor del torso hace que deje de verse plano como cartón.',
      action: 'normal'
    },
    {
      title: 'Brazo y mano izquierda cercanos',
      instruction:
        'Definí el hombro cercano redondeado, el segmento superior del brazo izquierdo, la junta diagonal del codo, el antebrazo fino y la pinza en C orientada hacia el frente.',
      tip: 'El cilindro de la muñeca se ve ligeramente inclinado acompañando la vista 3/4.',
      action: 'normal'
    },
    {
      title: 'Brazo y mano derecha adelantados',
      instruction:
        'Dibujá el brazo derecho saliendo más atrás del torso y abriéndose hacia adelante en diagonal, terminando en una pinza en C bien visible de perfil tres cuartos.',
      tip: 'Fijate en la curva interior de la palma derecha: al girar se ve el espesor lateral del dedo.',
      action: 'normal'
    },
    {
      title: 'Muslo izquierdo con borde curvo lateral',
      instruction:
        'Trazá el muslo izquierdo destacando su amplio lomo lateral izquierdo curvo, la arista frontal vertical y la cara plana inclinada que mira hacia el centro.',
      tip: 'La parte superior redondeada de ese muslo es la clave para leer el bloque girado.',
      action: 'normal'
    },
    {
      title: 'Muslo derecho proyectado hacia adelante',
      instruction:
        'Construí el muslo derecho saliendo con ángulo abierto hacia la derecha, separando con una arista nítida su cara ancha frontal de su angosta pared lateral izquierda.',
      tip: 'Mantener paralelas las diagonales del muslo derecho le da firmeza geométrica al paso.',
      action: 'normal'
    },
    {
      title: 'Rodillas escalonadas y pantorrillas',
      instruction:
        'Marcá la bisagra doble en ángulo en cada rodilla respetando la perspectiva, y bajá los bloques inferiores de ambas piernas con sus muescas laterales en relieve.',
      tip: 'Asegurate de que las líneas de las rodillas quiebren dirección justo en la arista frontal.',
      action: 'normal'
    },
    {
      title: 'Pies en distinto plano y óvalo guía',
      instruction:
        'Cerrá la base del pie izquierdo apoyada un poco más arriba con su talón angular visible, dibujá la esquina inferior del pie derecho más cerca abajo y trazá la sombra.',
      tip: 'Ese escalonamiento sutil en el eje Y crea magia de profundidad instantánea.',
      action: 'normal'
    },
    {
      title: 'Entintado del contorno cefálico',
      instruction:
        'Repasá con microfibra el borde exterior de la cabeza buscando un trazo limpio y redondeado, dejando intactas y suavecitas las guías punteadas del rostro.',
      tip: 'Soltá la presión al doblar las esquinas inferiores para lograr un acabado limpio.',
      action: 'firme'
    },
    {
      title: 'Entintado de cuello y torso 3/4',
      instruction:
        'Entintá el cuello, la curva superior del hombro izquierdo, la línea sinuosa del pecho derecho, la cintura marcada y la unión baja sobre los muslos.',
      tip: 'Respetá la forma curva del pecho para que no pierda su dulce giro lateral.',
      action: 'firme'
    },
    {
      title: 'Entintado del brazo y pinza izquierda',
      instruction:
        'Pasá en limpio el brazo izquierdo cercano, la raya de unión del codo, la muñeca chiquita y el grosor firme de la pinza en C.',
      tip: 'Mantené una línea exterior segura para destacar la cercanía de este brazo respecto al cuerpo.',
      action: 'firme'
    },
    {
      title: 'Entintado del brazo y pinza derecha',
      instruction:
        'Entintá el brazo derecho proyectado al frente y definí cuidadosamente el arco interior y el borde posterior de su mano en C en tres cuartos.',
      tip: 'Dejá claros los ángulos chiquitos donde la muñeca entra en la pinza.',
      action: 'firme'
    },
    {
      title: 'Entintado de las cúpulas de muslo',
      instruction:
        'Definí con trazo decisivo el gran arco superior del muslo izquierdo, la unión central con el torso y el nacimiento angulado del muslo derecho.',
      tip: 'No omitas la arista interna del encuentro central porque ordena todo el volumen inferior.',
      action: 'firme'
    },
    {
      title: 'Entintado de aristas y rodillas 3D',
      instruction:
        'Repasá las aristas frontales y laterales de ambos bloques, sumando el pequeño escalón quebrado de cada rodilla que marca el cambio de plano.',
      tip: 'Controlar bien ese quiebre hace que los prismas parezcan construidos en 3D real.',
      action: 'firme'
    },
    {
      title: 'Entintado de pantorrillas y pies',
      instruction:
        'Entintá los tramos inferiores hasta los pies, marcando la pestaña del talón izquierdo trasero y el ángulo frontal afilado de la base derecha adelantada.',
      tip: 'Dejá reposar la tinta unos instantes antes de pasar la goma blanca.',
      action: 'firme'
    },
    {
      title: 'Limpieza de líneas celestes',
      instruction:
        'Borrá suavemente las guías celestes y los restos de lápiz hasta obtener la silueta nítida en tinta negra con sus líneas punteadas delicadas visibles.',
      tip: 'Pasá la goma en un solo sentido sobre las zonas delicadas para proteger el papel.',
      action: 'goma'
    },
    {
      title: 'Volumen cilíndrico en la cabeza',
      instruction:
        'Con grafito suave sombreá la cara lateral izquierda de la cabeza y la base curva del mentón, conservando un brillo luminoso hacia el lado derecho superior.',
      tip: 'Esta sombra lateral acompaña perfectamente el giro en 3/4 y resalta la redondez.',
      action: 'color'
    },
    {
      title: 'Sombra en cuello y volumen del torso',
      instruction:
        'Oscurecé debajo de la barbilla, aplicá un degradé sutil bajo el pecho hacia la cintura y reforzá suavemente la curva del lado izquierdo cercano del tronco.',
      tip: 'Mantener el lado derecho frontal iluminado deja clara la dirección de la luz.',
      action: 'color'
    },
    {
      title: 'Sombras tubulares en ambos brazos',
      instruction:
        'Sombreá las caras internas y zonas bajas de ambos brazos y sus antebrazos, sumando tonos suaves en los huecos interiores de las dos pinzas en C.',
      tip: 'El contraste entre la cara brillante exterior y el borde interno redondea los cilindros.',
      action: 'color'
    },
    {
      title: 'Planos sombreados de ambos muslos',
      instruction:
        'Aplicá trama diagonal liviana sobre toda la cara lateral del muslo derecho que mira hacia la izquierda y oscurecé suavemente el flanco del muslo izquierdo retrasado.',
      tip: 'Variar el gris entre cara frontal clara y cara lateral sombreada es la esencia del 3D.',
      action: 'color'
    },
    {
      title: 'Sombreado de rodillas, canillas y bases',
      instruction:
        'Acentuá el pliegue inferior bajo cada rodilla, cubrí la cara interna de la pantorrilla izquierda y sombreá los costados bajos y talón atrasado.',
      tip: 'Dejá una fina línea clara justo encima del escalón de la rodilla para simular el reflejo del borde.',
      action: 'color'
    },
    {
      title: 'Sombra en perspectiva y cierre',
      instruction:
        'Trazá el sombreado horizontal suave debajo de los dos pies ensanchándolo hacia la base derecha adelantada, y revisá que los brillos queden despejados.',
      tip: 'Esta vista 3/4 te va a servir muchísimo para diseñar tus propios avatares con onda.',
      action: 'color'
    }
  ],
  strokes: []
};
