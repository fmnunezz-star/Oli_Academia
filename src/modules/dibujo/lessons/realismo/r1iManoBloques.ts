import type { DrawingLesson } from '../../types';

const REALISMO_MATERIALS = [
  'Lápiz HB',
  'Lápiz 2B',
  'Lápiz 4B–6B',
  'Difumino y goma moldeable'
];

const SLUG = 'mano-bloques';

/** Lección R1i: Mano en Bloques (30 micro-pasos a grafito) */
export const R1I_LESSON: DrawingLesson = {
  id: 'realismo-mano-bloques',
  code: 'R1i',
  levelId: 'nivel-realismo-base',
  order: 9,
  title: 'Mano en Bloques',
  subtitle: 'Palma en facetas poligonales, pulgar articulado, dedos en prismas y cilindros de nudillos',
  emoji: '✋',
  category: 'realismo-base',
  difficulty: 'Intermedio',
  durationMinutes: 28,
  materials: REALISMO_MATERIALS,
  coverImage: `./images/dibujo/realismo/${SLUG}-paso-30.webp`,
  stepImages: Array.from({ length: 30 }, (_, i) => `./images/dibujo/realismo/${SLUG}-paso-${i + 1}.webp`),
  steps: [
    {
      title: 'Eje inclinado y bloque de muñeca',
      instruction:
        'Con lápiz celeste suave trazá el eje diagonal que sube desde la muñeca hacia los dedos medios y encajá abajo el rectángulo inclinado del antebrazo.',
      tip: 'Fijar primero la inclinación de la muñeca le da movimiento natural a toda la mano.',
      action: 'suave'
    },
    {
      title: 'Pentágono plano de la palma',
      instruction:
        'Sobre la muñeca dibujá la forma geométrica grande de la palma como un pentágono ancho, más abierto hacia la base de los dedos.',
      tip: 'No dibujes dedos todavía: una palma bien encajada resuelve el 70% de una mano difícil.',
      action: 'suave'
    },
    {
      title: 'Ejes radiales del pulgar y cuatro dedos',
      instruction:
        'Desde el costado izquierdo sacá el eje del pulgar y desde el borde superior inclinado abrí cuatro rayos en abanico para índice, mayor, anular y meñique.',
      tip: 'Los dedos nunca salen paralelos como un tenedor: se abren como rayos de abanico desde la muñeca.',
      action: 'suave'
    },
    {
      title: 'Arcos guía de nudillos y puntas',
      instruction:
        'Trazá tres arcos curvos suaves cruzando los cuatro rayos para alinear la altura de los nudillos medios y la escalera curva de las puntas.',
      tip: 'El dedo mayor siempre corona el arco más alto; el índice y el anular bajan un pelito a los lados.',
      action: 'suave'
    },
    {
      title: 'Círculos guía de articulaciones',
      instruction:
        'Marcá los circulitos chiquitos sobre los ejes de cada dedo donde irán los cilindros de las falanges medias y altas.',
      tip: 'Dividir cada dedo en tres bloques articulados vuelve facilísimo entender cómo se doblan.',
      action: 'suave'
    },
    {
      title: 'Diagonales facetadas de la palma',
      instruction:
        'Trazá las líneas diagonales internas dentro del pentágono para dividir el monte del pulgar, el centro hueco y la almohadilla inferior derecha.',
      tip: '¡Súper geométrico, Oli! Ya tenés tu mano robot lista para vestirse en lápiz HB.',
      action: 'suave'
    },
    {
      title: 'Contorno de la muñeca en HB',
      instruction:
        'Con lápiz HB trazá las caras planas de la muñeca bajando inclinadas en diagonal desde la base de la palma.',
      tip: 'Usá líneas rectas y nítidas para mantener la estética facetada de estudio anatómico.',
      action: 'normal'
    },
    {
      title: 'Bordes exteriores de la palma',
      instruction:
        'Definí los cantos planos de la palma separando el talón grueso de la mano, el costado izquierdo junto al pulgar y el borde exterior derecho.',
      tip: 'Pensá cada tramo como un plano chato de papel doblado.',
      action: 'normal'
    },
    {
      title: 'Triángulos interiores de la palma',
      instruction:
        'Dibujá suave en HB la red de triángulos planos que arma la montañita del pulgar, el hueco central y el canto derecho.',
      tip: 'Las facetas te ayudan a descubrir qué plano recibe luz y cuál mira hacia la sombra.',
      action: 'normal'
    },
    {
      title: 'Base triangular del pulgar',
      instruction:
        'Armá la cuña robusta que conecta el costado izquierdo de la palma con la articulación inferior del pulgar.',
      tip: 'El pulgar nace mucho más abajo que los otros dedos y gira mirando ligeramente hacia adentro.',
      action: 'normal'
    },
    {
      title: 'Bloques y articulación del pulgar',
      instruction:
        'Completá las dos falanges facetadas del pulgar con su cilindrito redondeado en la unión y la punta achatada hacia arriba.',
      tip: 'Mantené las caras rectas y marcá la pequeña cara lateral derecha que quedará en sombra.',
      action: 'normal'
    },
    {
      title: 'Tres bloques del dedo índice',
      instruction:
        'Construí el dedo índice como tres prismas rectos escalonados en diagonal hacia arriba, separados por dos pequeños anillos cilíndricos.',
      tip: 'Afilá suavemente el ancho desde la base hasta la yema del dedo.',
      action: 'normal'
    },
    {
      title: 'Prismas y cilindros del dedo mayor',
      instruction:
        'Dibujá el dedo medio siguiendo el mismo método de tres bloques, asegurándote de que sea el más largo y alto de los cuatro.',
      tip: 'Fijate que su ángulo quede apenitas más inclinado hacia la derecha que el índice.',
      action: 'normal'
    },
    {
      title: 'Tres bloques del dedo anular',
      instruction:
        'Bocetá el dedo anular un poquito más corto que el mayor, con sus dos cilindros de nudillos alineados sobre los arcos guía.',
      tip: 'Mantené la misma lógica de cara frontal iluminada y canto lateral derecho.',
      action: 'normal'
    },
    {
      title: 'Bloques cortos del dedo meñique',
      instruction:
        'Trazá el meñique más chiquito y abierto hacia la derecha respetando la escalera curva del abanico.',
      tip: 'Compará las separaciones entre los cuatro dedos para que respiren parejo.',
      action: 'normal'
    },
    {
      title: 'Espesor lateral de cada prisma',
      instruction:
        'Repasá los costados derechos finitos de cada falange para darle verdadero grosor 3D a todos los dedos.',
      tip: 'Agregar esa tira angosta lateral transforma líneas planas en cajas sólidas.',
      action: 'normal'
    },
    {
      title: 'Caras cilíndricas en los nudillos',
      instruction:
        'Acentuá los óvalos angostos donde giran los cilindros entre bloque y bloque de los cuatro dedos y el pulgar.',
      tip: 'Curvá apenas las tapas circulares siguiendo la perspectiva de la mano.',
      action: 'normal'
    },
    {
      title: 'Revisión global de ángulos y planos',
      instruction:
        'Chequeá el abanico completo y las diagonales internas antes de pasar a afirmar los contornos en 2B.',
      tip: '¡Parece una escultura moderna súper precisa, Oli!',
      action: 'normal'
    },
    {
      title: 'Contorno de muñeca y palma en 2B',
      instruction:
        'Con lápiz 2B repasá firme el borde exterior quebrado de la muñeca, el talón de la mano y el contorno del pulgar.',
      tip: 'Hacé cada quiebre bien recto y seguro para lucir la geometría limpia.',
      action: 'firme'
    },
    {
      title: 'Definición firme de índice y mayor',
      instruction:
        'Afirmá los bordes de las falanges y los cilindros de nudillos de los dedos índice y medio.',
      tip: 'Dejá un poquito más suaves las rayas internas de las caras iluminadas.',
      action: 'firme'
    },
    {
      title: 'Definición de anular y meñique',
      instruction:
        'Repasá con precisión en 2B los prismas de anular y meñique marcando sus cantos laterales oscuros.',
      tip: 'Ese grosor constante unifica todos los dedos en un mismo volumen.',
      action: 'firme'
    },
    {
      title: 'Facetas triangulares claras en palma',
      instruction:
        'Delineá limpio las aristas que cruzan la palma manteniendo suaves las caras mirando a la luz.',
      tip: 'Ya se ve con total claridad cómo se quiebra la superficie de la mano.',
      action: 'firme'
    },
    {
      title: 'Bloqueo de cantos laterales en sombra',
      instruction:
        'Sombreá livianito en 2B la tira derecha de cada dedo, la base de la muñeca y los triángulos hundidos junto al pulgar.',
      tip: 'Oscurecer solo los planos que miran lejos de la luz crea relieve inmediato.',
      action: 'firme'
    },
    {
      title: 'Limpieza de guías celestes',
      instruction:
        'Pasá suavemente la goma moldeable para borrar los arcos y ejes celestes dejando la arquitectura en 2B nítida y elegante.',
      tip: '¡Tu mano en bloques ya está súper legible y lista para los valores finales!',
      action: 'goma'
    },
    {
      title: 'Base tonal plana por facetas',
      instruction:
        'Asigná un gris muy claro a los planos medios del pulgar y la palma, dejando en blanco papel las caras que reciben luz directa.',
      tip: 'Trabajá cada polígono como un azulejo independiente para conservar las aristas limpias.',
      action: 'color'
    },
    {
      title: 'Sombra marcada en cantos derechos',
      instruction:
        'Profundizá el costado inferior derecho de cada falange, las tapas de los cilindros y el costado inclinado del talón de la mano.',
      tip: 'Fijate cómo el contraste en esos cantos dispara el volumen 3D.',
      action: 'color'
    },
    {
      title: 'Gradientes sutiles con 4B',
      instruction:
        'Con lápiz 4B construí una variación suave en el hueco triangular central de la palma, el monte del pulgar y los pliegues de la muñeca.',
      tip: 'Conservá los bordes bien rectos entre facetas vecinas.',
      action: 'color'
    },
    {
      title: 'Acentos profundos 6B en hendiduras',
      instruction:
        'Sumá trazos firmes 6B entre los dedos en su raíz, bajo los anillos cilíndricos y a lo largo del borde más oscuro del meñique y la muñeca.',
      tip: 'Solo necesitás oscuridad máxima en los planos escondidos de la luz.',
      action: 'color'
    },
    {
      title: 'Emparejado fino sin perder aristas',
      instruction:
        'Suavizá muy delicadamente con difumino dentro de cada faceta cuidando no borrar las líneas que dividen un plano del otro.',
      tip: 'Es el contraste entre planos rectos lo que hace tan didáctico este estudio.',
      action: 'color'
    },
    {
      title: 'Luces altas en facetas y cierre',
      instruction:
        'Limpiá con goma moldeable las caras frontales más luminosas de la palma y las yemas. ¡Dominaste la estructura de una mano en bloques!',
      tip: '¡Brillante, Oli! Ahora dibujar manos en cualquier pose te va a resultar muchísimo más fácil.',
      action: 'color'
    }
  ],
  strokes: []
};
