import type { DrawingLesson } from '../../types';

const REALISMO_MATERIALS = [
  'Lápiz HB',
  'Lápiz 2B',
  'Lápiz 4B–6B',
  'Difumino y goma moldeable'
];

const SLUG = 'masas-cabello';

/** Lección R1j: Masas de Cabello (30 micro-pasos a grafito) */
export const R1J_LESSON: DrawingLesson = {
  id: 'realismo-masas-cabello',
  code: 'R1j',
  levelId: 'nivel-realismo-base',
  order: 10,
  title: 'Masas de Cabello',
  subtitle: 'Volumen craneal en tres cuartos trasero, rodete trenzado, cascada de ondas y líneas de flujo',
  emoji: '💇‍♀️',
  category: 'realismo-base',
  difficulty: 'Intermedio',
  durationMinutes: 30,
  materials: REALISMO_MATERIALS,
  coverImage: `./images/dibujo/realismo/${SLUG}-paso-30.webp`,
  stepImages: Array.from({ length: 30 }, (_, i) => `./images/dibujo/realismo/${SLUG}-paso-${i + 1}.webp`),
  steps: [
    {
      title: 'Óvalo craneal y eje del cuello',
      instruction:
        'Con lápiz celeste suave trazá el óvalo del cráneo ligeramente girado en vista tres cuartos trasero y la línea guía vertical del cuello.',
      tip: 'Recordá que el cabello siempre envuelve con volumen el cráneo que hay debajo.',
      action: 'suave'
    },
    {
      title: 'Oreja, perfil derecho y hombros',
      instruction:
        'Ubicá el óvalo pequeño de la oreja derecha, la curva suave de la mejilla y mandíbula en perfil y las dos caídas diagonales de los hombros.',
      tip: 'Insinuar apenas el perfil de espalda le da mucha elegancia y naturalidad al retrato.',
      action: 'suave'
    },
    {
      title: 'Masa envolvente de la coronilla',
      instruction:
        'Dibujá por fuera del cráneo una cúpula amplia y mullida que marca el volumen total del cabello peinado hacia atrás.',
      tip: 'Pensá en grandes cintas o masas antes de dibujar un solo pelito suelto.',
      action: 'suave'
    },
    {
      title: 'Óvalo del rodete bajo trenzado',
      instruction:
        'En la nuca izquierda-baja encajá un óvalo acostado e inclinado para ubicar el nudo flojo o rodete del peinado.',
      tip: 'Dejarlo levemente asimétrico hace que el recogido se sienta suave y natural.',
      action: 'suave'
    },
    {
      title: 'Masa de la cola ondulada inferior',
      instruction:
        'Debajo del rodete trazá un óvalo vertical en forma de gota para contener el rizo de puntas que cae sobre la espalda.',
      tip: 'Ahora tenés divididas las tres grandes masas: coronilla, rodete y cascada inferior.',
      action: 'suave'
    },
    {
      title: 'Curvas de flujo sobre el cabello',
      instruction:
        'Trazá líneas punteadas largas en S cruzando la coronilla hacia el rodete y girando alrededor del nudo para guiar la dirección del peinado.',
      tip: '¡Súper claro, Oli! Con estas masas el pelo realista deja de dar miedo y fluye solo.',
      action: 'suave'
    },
    {
      title: 'Cuello y caída de hombros en HB',
      instruction:
        'Con lápiz HB dibujá suave la línea curva de la nuca, el cuello largo hacia la derecha y el comienzo de ambos hombros.',
      tip: 'Dejá esos contornos limpios y livianos para que el cabello sea el gran protagonista.',
      action: 'normal'
    },
    {
      title: 'Perfil sutil y oreja derecha',
      instruction:
        'Bocetá la curva delicada de la frente, las pestañitas mínimas, la mejilla en tres cuartos trasero y el contorno de la oreja semioculta.',
      tip: 'Apenas insinuar las pestañas y el labio sugiere toda una cara sin recargar.',
      action: 'normal'
    },
    {
      title: 'Contorno superior de la coronilla',
      instruction:
        'Trazá la cúpula alta del pelo acompañando la curva generosa de tu guía celeste con líneas largas y fluidas.',
      tip: 'Soltá la mano al llegar a los extremos para que el pelo parezca liviano.',
      action: 'normal'
    },
    {
      title: 'Bandas curvas de la parte alta',
      instruction:
        'Dividí la parte superior en tres o cuatro grandes mechones ondulados que barren hacia atrás en dirección a la nuca.',
      tip: 'Cada mechón es como una cinta con grosor propio: evitá hacer rayas rectas repetidas.',
      action: 'normal'
    },
    {
      title: 'Onda lateral que abraza la oreja',
      instruction:
        'Dibujá el mechón sedoso que nace cerca de la frente derecha, pasa sobre la oreja y se enrolla hacia el rodete.',
      tip: 'Notá cómo esta cinta se superpone sobre las otras dando profundidad.',
      action: 'normal'
    },
    {
      title: 'Contorno trasero izquierdo del pelo',
      instruction:
        'Trazá la silueta izquierda ondulada de la cabeza bajando suavemente hacia la base del recogido.',
      tip: 'Agregá uno o dos pelitos sueltos suaves para romper la rigidez del borde.',
      action: 'normal'
    },
    {
      title: 'Lazadas del rodete flojo en HB',
      instruction:
        'Bocetá el nudo central dividiéndolo en dos o tres cintas gruesas entrelazadas que giran sobre sí mismas.',
      tip: 'Marcá claro qué cinta pasa por arriba y cuál se esconde por debajo.',
      action: 'normal'
    },
    {
      title: 'Ondas principales de la cascada',
      instruction:
        'Dibujá debajo del rodete las curvas en S grandes que forman el rizo suelto que descansa cerca del cuello.',
      tip: 'Mantené las curvas amplias y en movimiento, no todas iguales.',
      action: 'normal'
    },
    {
      title: 'Puntas sueltas y rizos finales',
      instruction:
        'Cerrá la masa inferior con terminaciones en punta curvada hacia adentro y algunos mechones delicados escapándose hacia la espalda.',
      tip: 'Las puntitas livianas aligeran todo el peinado.',
      action: 'normal'
    },
    {
      title: 'Separación de mechones internos',
      instruction:
        'Sumá algunas divisiones suaves siguiendo las flechas celestes para subdividir cada banda en mechones secundarios.',
      tip: 'Seguí siempre el sentido del crecimiento y del recogido.',
      action: 'normal'
    },
    {
      title: 'Líneas de tensión junto a la oreja',
      instruction:
        'Agregá pequeños trazos finos detrás de la oreja y en la nuca sugeridos para unir el pelo con la piel.',
      tip: 'Esos cabellitos tenues en la nuca dan un realismo inmediato.',
      action: 'normal'
    },
    {
      title: 'Revisión de masas y ritmo global',
      instruction:
        'Alejá un poquito la vista para comprobar que la coronilla, el rodete y la cola formen una silueta hermosa y equilibrada.',
      tip: '¡Qué movimiento tan lindo! Ahora pasamos al lápiz 2B para esculpir luces y sombras.',
      action: 'normal'
    },
    {
      title: 'Perfil, oreja y hombros en 2B',
      instruction:
        'Con lápiz 2B afirmá suavemente el borde del cuello, los hombros y la oreja derecha manteniendo delicado el perfil facial.',
      tip: 'Apretá un poquito más debajo de la mandíbula donde el cabello da sombra.',
      action: 'firme'
    },
    {
      title: 'Contorno firme de coronilla y ondas',
      instruction:
        'Repasá en 2B las divisiones principales entre las grandes cintas superiores respetando su flujo curvo.',
      tip: 'Dejá claros los espacios anchos de la coronilla: allí va a brillar la luz.',
      action: 'firme'
    },
    {
      title: 'Definición de pliegues del rodete',
      instruction:
        'Afirmá las curvas que entrelazan el rodete marcando claramente los huecos oscuros entre cada lazada.',
      tip: 'La sombra justo donde una cinta se mete bajo otra crea un volumen 3D precioso.',
      action: 'firme'
    },
    {
      title: 'Rizos bajos y mechones sueltos en 2B',
      instruction:
        'Delineá las curvas en S de la cascada inferior variando entre trazos firmes en los huecos y finísimos en los pelitos sueltos.',
      tip: 'No repases todo igual: variar el grosor hace que el cabello parezca sedoso.',
      action: 'firme'
    },
    {
      title: 'Bloqueo tonal de sombras por masa',
      instruction:
        'Sombreá suavemente en 2B los sectores hundidos bajo la coronilla, el cuello junto al pelo y los recovecos del rodete.',
      tip: 'Todavía pensá en masas grandes de sombra, no en pelos individuales.',
      action: 'firme'
    },
    {
      title: 'Limpieza suave de guías celestes',
      instruction:
        'Pasá la goma moldeable con delicadeza para retirar las líneas celestes dejando limpia toda tu arquitectura de cabello en 2B.',
      tip: '¡Mirá cómo ya tiene cuerpo y dirección sin haber pintado aún las sombras finales!',
      action: 'goma'
    },
    {
      title: 'Primera capa sedosa siguiendo cada cinta',
      instruction:
        'Con 2B afilado trazá hebras largas paralelas en las raíces y extremos de cada cinta dejando en blanco el lomo más curvado para el brillo.',
      tip: 'El secreto del cabello brillante es dejar una banda luminosa cruzando las ondas.',
      action: 'color'
    },
    {
      title: 'Profundización bajo ondas y nuca',
      instruction:
        'Oscurecé las uniones entre la coronilla y el rodete, los huecos internos del nudo y la sombra suave sobre el cuello detrás de la oreja.',
      tip: 'Esa sombrita en la piel apoya el pelo de verdad sobre la nuca.',
      action: 'color'
    },
    {
      title: 'Modelado de hebras con 4B',
      instruction:
        'Usá lápiz 4B bien afilado para dar profundidad a las curvas cerradas de la cascada y superponer hebras más finas sobre la dirección del rizo.',
      tip: 'Soltá la presión al acercarte al centro brillante de cada onda.',
      action: 'color'
    },
    {
      title: 'Acentos profundos 6B entre lazadas',
      instruction:
        'Aplicá pequeños toques de 6B únicamente en los bolsillos más profundos del rodete, detrás del rizo inferior y bajo la oreja.',
      tip: 'Esos contrastes bien ubicados hacen que el peinado se sienta denso y suave.',
      action: 'color'
    },
    {
      title: 'Difuminado suave y pelitos aireados',
      instruction:
        'Suavizá las masas con difumino respetando la dirección del peinado y sumá finísimos pelitos libres alrededor de la nuca y la coronilla.',
      tip: 'Unos pocos cabellos sueltos le devuelven vida natural al dibujo.',
      action: 'color'
    },
    {
      title: 'Brillos con goma moldeable y cierre',
      instruction:
        'Pasá el filo de la goma moldeable siguiendo la curva de cada cinta para sacar reflejos sedosos en la coronilla y el rodete. ¡Tu estudio de masas de cabello quedó precioso!',
      tip: '¡Felicitaciones, Oli! Completaste las 10 lecciones base de Línea Realismo R1.',
      action: 'color'
    }
  ],
  strokes: []
};
