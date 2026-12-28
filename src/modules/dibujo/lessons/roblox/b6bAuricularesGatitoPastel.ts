import type { DrawingLesson } from '../../types';

const ROBLOX_ACCESSORY_MATERIALS = [
  'Lápiz celeste o HB suave',
  'Lápiz 2B y goma blanca',
  'Microfibra o marcador negro fino',
  'Lápices o marcadores de colores'
];

const SLUG = 'accesorio-auriculares-gatito-pastel';

/** Lección B6b: Auriculares de Gatito Pastel (30 micro-pasos) */
export const B6B_LESSON: DrawingLesson = {
  id: `roblox-${SLUG}`,
  code: 'B6b',
  levelId: 'nivel-roblox-accesorios',
  order: 51,
  title: 'Auriculares de Gatito Pastel',
  subtitle: 'Auriculares gamer Roblox lila y celeste con orejas de gatito, almohadillas rosas, corazón y micrófono',
  emoji: '🎧',
  category: 'roblox-accesorios',
  difficulty: 'Intermedio',
  durationMinutes: 20,
  materials: ROBLOX_ACCESSORY_MATERIALS,
  coverImage: `./images/dibujo/roblox/${SLUG}-paso-30.webp`,
  stepImages: Array.from({ length: 30 }, (_, i) => `./images/dibujo/roblox/${SLUG}-paso-${i + 1}.webp`),
  steps: [
    {
      title: 'Eje central y arco superior de la vincha',
      instruction:
        'Con lápiz celeste suave marcá un eje vertical punteado en el medio y trazá el arco superior grande que da forma a la diadema de los auriculares.',
      tip: 'Dejá espacio libre arriba del arco para encajar las dos orejitas puntiagudas de gatito.',
      action: 'suave'
    },
    {
      title: 'Almohadilla interna y reguladores laterales',
      instruction:
        'Dibujá la curva interior más baja de la vincha acolchada y ubicá dos rectángulos redondeados a los costados para los reguladores metálicos o plásticos.',
      tip: 'El regulador derecho queda apenas más al frente para reforzar el giro en tres cuartos.',
      action: 'suave'
    },
    {
      title: 'Triángulos guía para las orejas de gatito',
      instruction:
        'Apoyá dos triángulos de puntas suaves sobre la parte alta de la diadema siguiendo la inclinación curva de los hombros del arco.',
      tip: 'No las pongas derechas hacia arriba: abrirlas un poco las hace mucho más expresivas.',
      action: 'suave'
    },
    {
      title: 'Óvalos de la copa y almohadilla izquierda',
      instruction:
        'Colgando del soporte izquierdo trazá un óvalo grande inclinado hacia adentro para la almohadilla visible y uno más angosto detrás para la carcasa.',
      tip: 'Mostrar la cara interior del lado izquierdo es clave para leer bien el volumen 3D.',
      action: 'suave'
    },
    {
      title: 'Almohadilla y copa derecha exterior',
      instruction:
        'En el lado derecho dibujá la elipse gruesa de la almohadilla mirando hacia adentro y la carcasa ovalada más redondeada enfrentada al frente.',
      tip: 'Superponé los dos óvalos para que se note cuál está adelante y cuál queda atrás.',
      action: 'suave'
    },
    {
      title: 'Círculo del corazón, micrófono y sombra',
      instruction:
        'Marcá un circulito en la tapa derecha para ubicar el corazón, curvando un brazo corto de micrófono hacia la izquierda, y apoyá abajo una elipse de sombra.',
      tip: 'Trazar el micrófono como una sola curva liviana asegura un recorrido elegante sin quiebres.',
      action: 'suave'
    },
    {
      title: 'Diadema lila y cojín superior crema',
      instruction:
        'Con lápiz de grafito definí el borde liso de la diadema, los nervios laterales que la recorren y el volumen acolchado crema que descansa por debajo.',
      tip: 'Marcá una sombra finita bajo el canto superior para separar la cinta dura del cojín blando.',
      action: 'normal'
    },
    {
      title: 'Oreja izquierda esculpida',
      instruction:
        'Redondeá las esquinas del triángulo izquierdo para formar una oreja de plástico grueso, añadiendo el marco biselado y el hueco triangular interno.',
      tip: 'Mostrar el grosor del borde externo hace que las orejas parezcan piezas sólidas de UGC.',
      action: 'normal'
    },
    {
      title: 'Oreja derecha en perspectiva',
      instruction:
        'Construí la oreja derecha un poquito más ancha de frente, respetando el doble borde de la carcasa blanca y el triángulo interior rosado.',
      tip: 'Seguí la curvatura de la vincha en la base para que parezca realmente encajada.',
      action: 'normal'
    },
    {
      title: 'Bloques deslizantes y soportes laterales',
      instruction:
        'Bocetá las dos piezas cuadradas de ajuste a ambos lados con sus horquillas curvas bajando hacia los ejes de cada copa.',
      tip: 'Incluí dos puntitos mínimos en la bisagra izquierda para sumar detalle industrial tierno.',
      action: 'normal'
    },
    {
      title: 'Almohadilla izquierda acolchada',
      instruction:
        'Transformá el óvalo izquierdo en una dona gordita con el hueco ovalado oscuro en el centro y pequeñas arrugas de costura radiales alrededor del aro.',
      tip: 'Las arruguitas cortas e irregulares imitan al instante la cuerina blandita.',
      action: 'normal'
    },
    {
      title: 'Carcasa trasera de la copa izquierda',
      instruction:
        'Cerrá el borde externo del auricular izquierdo con su anillo lila y el respaldo curvo celeste que asoma detrás de la almohadilla rosa.',
      tip: 'Mantené las curvas concéntricas con el óvalo frontal para que no pierda simetría.',
      action: 'normal'
    },
    {
      title: 'Almohadilla derecha de perfil',
      instruction:
        'Definí el grosor mullido de la espuma derecha que se ve de canto, agregando sus pliegues delicados y la sombra suave contra la copa celeste.',
      tip: 'Al verse de costado no hace falta mostrar el hueco central completo.',
      action: 'normal'
    },
    {
      title: 'Tapa celeste derecha y corazón central',
      instruction:
        'Trazá la tapa circular bombé de la copa derecha, la horquilla lila que la abraza por arriba y un corazón chiquito bien centrado en la cara lateral.',
      tip: 'Incliná ligeramente el corazón para que acompañe la perspectiva del disco ovalado.',
      action: 'normal'
    },
    {
      title: 'Brazo curvo y cápsula del micrófono',
      instruction:
        'Partí de la base redonda inferior de la copa derecha y sacá el tallo finito y flexible rematado en la cápsula ovalada con esponja del micrófono.',
      tip: 'Hacé la punta del micrófono bien redondeada y suave para conservar la estética pastel.',
      action: 'normal'
    },
    {
      title: 'Pulido final del boceto gamer',
      instruction:
        'Revisá que ambas copas cuelguen equilibradas de la diadema, retocá los pliegues de las almohadillas y limpiá trazos flojos antes de entintar.',
      tip: 'Verificar el grosor del tallo del micrófono asegura que no quede ni muy débil ni tosco.',
      action: 'normal'
    },
    {
      title: 'Entintado de la diadema superior',
      instruction:
        'Con microfibra negra pasá en limpio los bordes exteriores e interiores de la vincha acolchada y las costuras suaves del cojín crema.',
      tip: 'Hacé el contorno de la diadema en un solo trazo largo por tramo para lograr curvas limpias.',
      action: 'firme'
    },
    {
      title: 'Entintado de las dos orejas de gatito',
      instruction:
        'Repasá ambas orejas blancas respetando el grosor redondeado del marco y el contorno interno triangular sin apretar demasiado la punta.',
      tip: 'Redondear las tres esquinas de cada oreja evita un aspecto filoso o artificial.',
      action: 'firme'
    },
    {
      title: 'Entintado de reguladores y soportes',
      instruction:
        'Definí con trazos seguros las piezas deslizantes de ambos lados, sus tornillos chiquitos y las curvas suaves que se meten hacia cada copa.',
      tip: 'Frená cada trazo justo en los bordes del ajuste para que los encastres se vean nítidos.',
      action: 'firme'
    },
    {
      title: 'Entintado de la copa y espuma izquierda',
      instruction:
        'Entintá el contorno gordito de la almohadilla izquierda, el hueco interior ovalado, las microarrugas suaves y la carcasa celeste de respaldo.',
      tip: 'Las rayitas de los pliegues van mucho más finas que el borde principal de la copa.',
      action: 'firme'
    },
    {
      title: 'Entintado de la espuma derecha',
      instruction:
        'Pasá en limpio el costado mullido de la almohadilla derecha con trazos cortos en el borde interno donde se une con el aro celeste.',
      tip: 'Cuidá la continuidad del arco superior para que se sienta abrazando toda la tapa.',
      action: 'firme'
    },
    {
      title: 'Entintado de la tapa derecha y corazón',
      instruction:
        'Remarcá el contorno abombado del casco derecho, la horquilla lila que lo sostiene y las dos curvas dulces del corazón en el centro.',
      tip: 'Rotá un poco la hoja si te ayuda a dibujar el óvalo de la tapa en un trazo fluido.',
      action: 'firme'
    },
    {
      title: 'Entintado del micrófono y detalles finales',
      instruction:
        'Cerrá la tinta trazando el soporte redondo, el brazo curvado del micrófono y su cápsula crema junto con cualquier borde fino pendiente.',
      tip: 'Dejá dos líneas bien paralelas y delgadas en el brazo para imitar el cable flexible.',
      action: 'firme'
    },
    {
      title: 'Borrado de todas las guías celestes',
      instruction:
        'Pasá la goma blanca con suavidad sobre las líneas guía y los restos de grafito hasta que los auriculares queden relucientes solo en tinta negra.',
      tip: 'Sostené la hoja con la otra mano para no arrugarla al limpiar la zona curva central.',
      action: 'goma'
    },
    {
      title: 'Color lila en diadema y orejas blancas',
      instruction:
        'Pintá la vincha y los reguladores en lila pastel suave, el cojín superior en crema cálido y rellená los triángulos internos de las orejas con rosa bebé.',
      tip: 'Dejá una banda clarita a lo largo del lomo lila para simular el brillo plástico satinado.',
      action: 'color'
    },
    {
      title: 'Almohadilla izquierda en rosa pastel',
      instruction:
        'Coloreá la dona izquierda en rosa suave dejando luz en el frente, y sombreá el fondo interior ovalado con gris violáceo para dar profundidad real.',
      tip: 'Oscurecer apenas alrededor de las arruguitas levanta el efecto acolchado enseguida.',
      action: 'color'
    },
    {
      title: 'Carcasa izquierda en celeste cielo',
      instruction:
        'Aplicá celeste pastel sobre la parte visible trasera de la copa izquierda con un toque lila en el canto y en la pequeña bisagra curva.',
      tip: 'Fundí un poquito de rosa en los bordes para armonizar toda la paleta gamer kawaii.',
      action: 'color'
    },
    {
      title: 'Almohadilla derecha rosada y suave',
      instruction:
        'Pintá el perfil mullido de la espuma derecha en rosa pastel parejo, marcando una sombra suave en la base donde se conecta con la carcasa celeste.',
      tip: 'Respetá una rayita de luz cercana al borde frontal para mantenerla bien gordita.',
      action: 'color'
    },
    {
      title: 'Tapa celeste, brillos y corazón bicolor',
      instruction:
        'Rellená el casco derecho en celeste cielo con degradé lila en la parte inferior y pintá el corazón central combinando un destello rosa y celeste.',
      tip: 'Un trazo vertical blanco en la tapa imita enseguida el reflejo brillante de la pintura.',
      action: 'color'
    },
    {
      title: 'Micrófono, sombra del suelo y cierre',
      instruction:
        'Dale color lila al brazo del micrófono, crema suave a su punta, y terminá pintando la elipse de sombra gris debajo de los auriculares.',
      tip: 'Asegurate de que la sombra quede centrada entre ambas copas para dar apoyo equilibrado.',
      action: 'color'
    }
  ],
  strokes: []
};
