import type { DrawingLesson } from '../../types';

const ROBLOX_MANNEQUIN_MATERIALS = [
  'Lápiz celeste o HB bien suave',
  'Lápiz 2B y goma blanca',
  'Microfibra o marcador negro fino',
  'Lápiz de grafito 4B y difumino'
];

const SLUG = 'maniqui-manos-en-la-cintura';

/** Lección B1c: Manos en la Cintura (promovida desde B1-3 · 30 micro-pasos) */
export const B1C_LESSON: DrawingLesson = {
  id: 'roblox-maniqui-manos-en-la-cintura',
  code: 'B1c',
  levelId: 'nivel-roblox-maniquies',
  order: 3,
  title: 'Manos en la Cintura',
  subtitle: 'Postura simétrica y segura con codos hacia afuera, pies firmes y pelvis marcada',
  emoji: '💁‍♀️',
  category: 'roblox-maniquies',
  difficulty: 'Base',
  durationMinutes: 16,
  materials: ROBLOX_MANNEQUIN_MATERIALS,
  coverImage: `./images/dibujo/roblox/${SLUG}-paso-30.webp`,
  stepImages: Array.from({ length: 30 }, (_, i) => `./images/dibujo/roblox/${SLUG}-paso-${i + 1}.webp`),
  steps: [
    {
      title: 'Eje vertical y bloque de cabeza recto',
      instruction:
        'Comenzá trazando una recta vertical bien derecha por el centro exacto de la hoja y ubicá arriba el rectángulo redondeado de la cabeza totalmente simétrico.',
      tip: 'Al ser una pose frontal pura, ese eje central garantiza que ambos lados queden espejados.',
      action: 'suave'
    },
    {
      title: 'Cruz facial simétrica y nivel de hombros',
      instruction:
        'Marcá la línea horizontal de los ojos a la mitad de la cabeza y extendé una guía finita bajo el cuello para alinear las dos articulaciones de los hombros.',
      tip: 'Podés agregar pequeñas crucecitas de registro afuera de hombros, codos y rodillas.',
      action: 'suave'
    },
    {
      title: 'Cuello, pecho y banda pélvica',
      instruction:
        'Armá el cilindro corto del cuello, dibujá el torso reloj de arena simétrico centrado en la guía y sumá la pieza curva inferior de la cadera tipo short.',
      tip: 'Compará el ancho de la cintura a izquierda y derecha del eje antes de avanzar.',
      action: 'suave'
    },
    {
      title: 'Triángulos de brazos en jarra',
      instruction:
        'Desde los hombros abrí ambos brazos en diagonal hasta dos codos en punta a la altura de la cintura, y devolvé los antebrazos hacia adentro formando dos triángulos simétricos.',
      tip: 'Esta figura triangular a los lados del cuerpo le da muchísima presencia y actitud al maniquí.',
      action: 'suave'
    },
    {
      title: 'Piernas abiertas en A y rodillas',
      instruction:
        'Bajá los dos muslos separados suavemente hacia los costados para formar una postura estable en A, marcando una línea horizontal alineada en ambas rodillas.',
      tip: 'Verificar que ambas rodillas queden a la misma altura evita que una pierna se vea más larga.',
      action: 'suave'
    },
    {
      title: 'Pies en bloque biselado y suelo',
      instruction:
        'Cerrá las pantorrillas abiertas hasta dos pies rectangulares bien planos y orientados levemente hacia adelante, dentro de un óvalo suave horizontal de sombra.',
      tip: 'En esta pose se ve claramente la carita inclinada del empeine sobre cada pie.',
      action: 'suave'
    },
    {
      title: 'Cabeza frontal de curvas parejas',
      instruction:
        'Con lápiz 2B afiná el contorno de la cabeza manteniendo bien verticales ambos lados y simétricas las curvas superiores e inferiores respecto al eje central.',
      tip: 'Si mirás el dibujo un segundo de lejos o invertido vas a detectar enseguida cualquier desnivel.',
      action: 'normal'
    },
    {
      title: 'Cuello recto y marcas suaves',
      instruction:
        'Definí el cuello cortito debajo del mentón con su sombra interna incipiente y conservá con trazos tenues la cruz punteada facial y el eje vertical por el pecho.',
      tip: 'Las rayas largas y finitas afuera de los codos y rodillas también ayudan como referencia técnica.',
      action: 'normal'
    },
    {
      title: 'Contorno superior del torso simétrico',
      instruction:
        'Trazá la línea plana de los hombros, cerrá las curvas del pecho en forma de reloj de arena y marcá los arcos laterales donde se enganchan los brazos.',
      tip: 'Mantené una leve curva en la parte alta del talle para insinuar volumen sin exagerar.',
      action: 'normal'
    },
    {
      title: 'Cintura angosta y short pélvico',
      instruction:
        'Definí el quiebre de la cintura a ambos lados, trazá el borde horizontal superior de la pelvis y dibujá las dos aberturas arqueadas que abrazan cada muslo.',
      tip: 'Notá cómo las curvas pélvicas se juntan abajo formando una puntita redondeada al centro.',
      action: 'normal'
    },
    {
      title: 'Brazo y mano izquierda apoyada',
      instruction:
        'Contorneá el hombro izquierdo, el brazo que baja en ángulo, el quiebre del codo puntiagudo, el antebrazo entrando a la cintura y la pinza en C apoyada sobre la cadera.',
      tip: 'El hueco triangular entre el brazo y la cintura queda bien nítido y equilibrado.',
      action: 'normal'
    },
    {
      title: 'Brazo y mano derecha en espejo',
      instruction:
        'Dibujá el lado derecho copiando la misma altura del codo, la inclinación del antebrazo, el aro estrecho de la muñeca y la pinza en C sujetando el borde lateral pélvico.',
      tip: 'Apoyá la vista en las crucecitas de registro exteriores para alinear codos y muñecas.',
      action: 'normal'
    },
    {
      title: 'Cara frontal y lateral de muslos',
      instruction:
        'Trazá los dos muslos separados con una abertura en V entre ellos, agregando las caras internas inclinadas que le dan grosor tridimensional a cada pierna.',
      tip: 'La perspectiva frontal centrada te deja ver las paredes internas de los dos bloques a la vez.',
      action: 'normal'
    },
    {
      title: 'Cortes de rodilla en perspectiva',
      instruction:
        'Marcá la franja horizontal inclinada de cada rodilla sumando la pequeña muesca triangular externa que separa el muslo de la pantorrilla.',
      tip: 'Mantené el grosor de las dos rodillas idéntico para que el maniquí se sienta bien plantado.',
      action: 'normal'
    },
    {
      title: 'Pantorrillas sólidas hacia el piso',
      instruction:
        'Continuá las paredes externas e internas de ambas pantorrillas abriéndolas ligeramente hacia abajo hasta la base de los tobillos.',
      tip: 'Las caras interiores oscuras de ambos bloques ayudan a entender la profundidad hacia atrás.',
      action: 'normal'
    },
    {
      title: 'Pies biselados adelante y sombra',
      instruction:
        'Cerrá la cara superior inclinada de cada pie como un pequeño escalón hacia el frente, marcá sus bases redondeadas y el óvalo suave de la sombra conectando ambos.',
      tip: 'Esta forma de pie tipo zapatito bloque le da una base súper estable a la pose heroica.',
      action: 'normal'
    },
    {
      title: 'Entintado simétrico de la cabeza',
      instruction:
        'Con microfibra negra definí todo el contorno de la cabeza sin entintar la cruz suave interna, controlando que las dos mejillas caigan bien rectas y parejas.',
      tip: 'Apoyá el meñique sobre la hoja para deslizar la mano con más estabilidad.',
      action: 'firme'
    },
    {
      title: 'Entintado de cuello y torso',
      instruction:
        'Pasá a tinta el cuello, los hombros, el pecho entallado, la cintura y la parte externa de la cadera pélvica con líneas limpias y seguras.',
      tip: 'No remarques demasiado las líneas divisorias interiores para priorizar la silueta externa.',
      action: 'firme'
    },
    {
      title: 'Entintado del brazo y codo izquierdo',
      instruction:
        'Repasá el brazo izquierdo en jarra, el aro de la unión del codo, la muñeca chiquita y los bordes firmes de la mano en C abrazando la cadera.',
      tip: 'Cuidá la unión donde la mano se posa sobre la franja pélvica sin cruzar rayas.',
      action: 'firme'
    },
    {
      title: 'Entintado del brazo y codo derecho',
      instruction:
        'Definí el brazo derecho en espejo, verificando que ambos codos tengan exactamente la misma curvatura exterior y ambas muñecas el mismo grosor.',
      tip: 'Un buen trazo limpio en los huecos triangulares interiores realza la actitud segura.',
      action: 'firme'
    },
    {
      title: 'Entintado de la banda pélvica',
      instruction:
        'Trazá con precisión el borde superior curvo del short pélvico y los dos arcos inferiores pegados al comienzo de los muslos.',
      tip: 'Dejá una línea bien cerrada en el centro inferior donde se encuentran las dos caderas.',
      action: 'firme'
    },
    {
      title: 'Entintado de muslos y rodillas',
      instruction:
        'Remarcá ambos muslos desde la pelvis hasta las rodillas incluyendo sus caras internas sombreadas y la pequeña muesca de bisagra en cada lado.',
      tip: 'Mantené bien derechas las aristas interiores que se enfrentan en el medio.',
      action: 'firme'
    },
    {
      title: 'Entintado de pantorrillas y empeines',
      instruction:
        'Pasá en limpio las dos pantorrillas y cada pie biselado con su frente ancho, la arista superior del empeine y sus costados hacia atrás.',
      tip: 'Esperá un segundo de secado antes de borrar las guías celestes.',
      action: 'firme'
    },
    {
      title: 'Borrado de guías celestes y cruces',
      instruction:
        'Con la goma blanca eliminá con cuidado las líneas celestes de construcción y el excedente de grafito dejando la tinta negra limpia y las finitas cruces de referencia.',
      tip: 'Si querés conservar un look súper técnico, dejá apenas insinuados los ejes centrales grises.',
      action: 'goma'
    },
    {
      title: 'Sombra suave lateral en la cabeza',
      instruction:
        'Acentuá levemente los dos bordes verticales y la base inferior de la cabeza con grafito muy parejo, manteniendo el frente y la parte alta luminosos.',
      tip: 'Como la luz viene de frente arriba, el centro queda casi del blanco del papel.',
      action: 'color'
    },
    {
      title: 'Tono medio en la banda pélvica',
      instruction:
        'Sombreá bajo la barbilla, aplicá un gris finísimo debajo del busto y pintá toda la pieza de la cadera en grafito suave más oscuro para destacarla del torso.',
      tip: 'Dejá apenas más intensas las dos esquinas internas de la pelvis junto a cada muslo.',
      action: 'color'
    },
    {
      title: 'Sombreado interior de brazos en jarra',
      instruction:
        'Marcá sombras delicadas en los bordes internos de brazos y antebrazos, dejando claras las caras exteriores que reciben luz, y sombreá el hueco de las pinzas C.',
      tip: 'Este juego de luz en el borde externo despega los brazos de la pared blanca.',
      action: 'color'
    },
    {
      title: 'Caras internas oscuras de los muslos',
      instruction:
        'Rellená con grafito más firme las paredes internas enfrentadas de ambos muslos y aplicá un degradé liviano junto al borde superior bajo la pelvis.',
      tip: 'Diferenciar tono frontal y lateral hace que los bloques salten del papel en 3D.',
      action: 'color'
    },
    {
      title: 'Profundidad en rodillas, piernas y pies',
      instruction:
        'Sombreá la hendidura de ambas rodillas, continuá el gris más oscuro por las caras internas de las pantorrillas y dejá luminosas las caras inclinadas de los empeines.',
      tip: 'Asegurate de que las sombras de las dos piernas tengan la misma intensidad por la simetría.',
      action: 'color'
    },
    {
      title: 'Sombra central del suelo y acabado',
      instruction:
        'Rellená con lápiz suave el óvalo del piso intensificando el tono justo debajo de cada pie y entre ambos, y repasá que no queden manchitas sueltas.',
      tip: 'La pose simétrica con manos en la cintura es ideal para probar diseños de ropa y armaduras.',
      action: 'color'
    }
  ],
  strokes: []
};
