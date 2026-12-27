import type { DrawingLesson } from '../../types';

const ANIME_MATERIALS = [
  'Lápiz celeste o HB suave',
  'Lápiz 2B y goma blanca',
  'Microfibra o marcador negro fino',
  'Lápices o marcadores de colores'
];

const SLUG = 'melena-bicolor-degradada';

/** Lección A3l: Melena Bicolor Degradada (promovida desde A3-8 · 30 micro-pasos) */
export const A3L_LESSON: DrawingLesson = {
  id: 'anime-melena-bicolor-degradada',
  code: 'A3l',
  levelId: 'nivel-anime-pelos',
  order: 56,
  title: 'Melena Bicolor Degradada',
  subtitle: 'Cabello largo lacio degradado de azul marino a celeste cielo en las puntas',
  emoji: '💎',
  category: 'anime-pelos',
  difficulty: 'Intermedio',
  durationMinutes: 20,
  materials: ANIME_MATERIALS,
  coverImage: `./images/dibujo/anime/${SLUG}-paso-30.webp`,
  stepImages: Array.from({ length: 30 }, (_, i) => `./images/dibujo/anime/${SLUG}-paso-${i + 1}.webp`),
  steps: [
    // --- FASE 1: Guías suaves (1..6) ---
    {
      title: 'Óvalo base del cráneo',
      instruction:
        'Con lápiz celeste suave trazá un óvalo centrado en la parte alta de la hoja, dejando buen aire abajo para la melena larga.',
      tip: 'No aprietes la mano: esta forma liviana va a sostener tanto el rostro como el volumen superior del cabello.',
      action: 'suave'
    },
    {
      title: 'Cruz curva de simetría 3/4',
      instruction:
        'Dibujá el eje vertical apenas curvado hacia la derecha y la línea horizontal suave de los ojos siguiendo la redondez del cráneo.',
      tip: 'Curvar un poquito ambos ejes te ayuda a lograr el giro dulce de tres cuartos sin deformar la cara.',
      action: 'suave'
    },
    {
      title: 'Óvalos guía de ojos y cejas',
      instruction:
        'Ubicá dos óvalos para los ojos sobre la línea horizontal (el derecho un poco más angosto) y dos arquitos livianos arriba para las cejas.',
      tip: 'Chequeá que las dos pupilas imaginarias queden a la misma altura para que la mirada resulte armónica.',
      action: 'suave'
    },
    {
      title: 'Contorno guía de mandíbula y oreja',
      instruction:
        'Uní las mejillas en un mentón redondeado siguiendo la curva del eje vertical y sumá el arco de la oreja izquierda sobre el borde.',
      tip: 'Mantené las curvas suaves y fluidas; el mentón anime no necesita quedar filoso para verse estilizado.',
      action: 'suave'
    },
    {
      title: 'Nariz, sonrisa y envolvente larga',
      instruction:
        'Marcá una rayita para la nariz, una curva chica para la sonrisa y rodeá toda la cabeza con el gran contorno de la melena cayendo hacia abajo.',
      tip: 'Pensá primero el cabello largo como una capa continua que se abre apenas hacia la izquierda en las puntas.',
      action: 'suave'
    },
    {
      title: 'Cuello, hombros y escote en V',
      instruction:
        'Trazá dos líneas livianas para el cuello, el ángulo en V del chaleco sobre el pecho y las curvas caídas de ambos hombros.',
      tip: 'Con estas guías listas ya podés pasar al boceto sabiendo dónde van a apoyar los mechones delanteros.',
      action: 'suave'
    },

    // --- FASE 2: Boceto en grafito (7..16) ---
    {
      title: 'Definir mejillas y mentón',
      instruction:
        'Con lápiz HB suave dibujá la línea limpia de las mejillas y el mentón sobre tu guía celeste, dejando despejada la zona del flequillo.',
      tip: 'Usá trazos cortos y seguros para que la curva inferior del rostro quede pareja de lado a lado.',
      action: 'normal'
    },
    {
      title: 'Oreja izquierda y base del cuello',
      instruction:
        'Bocetá el contorno de la oreja con su pliegue interior sencillo y bajá las dos líneas delicadas del cuello desde debajo de la mandíbula.',
      tip: 'No cargues la oreja de detalles: dos curvinas suaves adentro alcanzan para darle volumen natural.',
      action: 'normal'
    },
    {
      title: 'Pestañas superiores y párpados',
      instruction:
        'Trazá el arco grueso de las pestañas superiores, los piquitos laterales, los párpados finos y la línea mínima del borde inferior.',
      tip: 'Asegurate de que el ojo derecho siga siendo apenas más estrecho para sostener la perspectiva 3/4.',
      action: 'normal'
    },
    {
      title: 'Iris ovalados y destellos',
      instruction:
        'Dibujá ambos iris redondos bien pegados al párpado superior y dejá reservado el contorno interno de los reflejos luminosos.',
      tip: 'Dejar el interior del iris hueco durante el boceto evita manchar el papel antes de aplicar el celeste y el azul.',
      action: 'normal'
    },
    {
      title: 'Cejas suaves, nariz y sonrisa',
      instruction:
        'Completá el rostro con las dos cejas finas apenas arqueadas, un toque diminuto en la punta de la nariz y la sonrisa tranquila.',
      tip: 'Fijate que una pequeña interrupción en la línea de la sonrisa le da frescura y un aire bien anime.',
      action: 'normal'
    },
    {
      title: 'Flequillo frontal afilado',
      instruction:
        'Dibujá los mechones del flequillo naciendo desde arriba de la frente y cayendo en puntas suaves entre las cejas y los ojos.',
      tip: 'Variá el grosor y la dirección de cada punta para que el flequillo tenga movimiento y no parezca una cortina rígida.',
      action: 'normal'
    },
    {
      title: 'Mechones largos que enmarcan',
      instruction:
        'Bajá los dos mechones laterales rozando las mejillas y extendelos por delante de los hombros hasta terminar en puntas dobles finitas.',
      tip: 'Acompañá la curva natural del busto cuando los mechones se apoyan sobre el frente del chaleco.',
      action: 'normal'
    },
    {
      title: 'Coronilla y caída larga trasera',
      instruction:
        'Completá la cúpula de la cabeza, las divisiones suaves entre mechas y la masa trasera que se abre hacia la izquierda en puntas lacias.',
      tip: 'Soltá la muñeca desde el codo al trazar las mechas largas así las líneas salen limpias de una sola pasada.',
      action: 'normal'
    },
    {
      title: 'Cuello de camisa y abertura frontal',
      instruction:
        'Bocetá las dos solapas abiertas de la camisa blanca, el pliegue central del escote y las pequeñas sombras lineales del pecho.',
      tip: 'Hacé que las solapas se quiebren con ángulos suaves alrededor del cuello para mostrar grosor de tela.',
      action: 'normal'
    },
    {
      title: 'Chaleco tejido en V y mangas',
      instruction:
        'Terminá el boceto trazando el borde acanalado del escote en V, las tiras tejidas de ambas sisas, las rayitas del punto y los pliegues de las mangas.',
      tip: 'Separar las rayitas del tejido de forma pareja hace que el chaleco se lea enseguida como prenda tejida.',
      action: 'normal'
    },

    // --- FASE 3: Entintado firme (17..23) ---
    {
      title: 'Entintar ojos y pestañas',
      instruction:
        'Pasá microfibra negra firme sobre las pestañas superiores, los párpados y el contorno limpio de los dos iris.',
      tip: 'Rellená apenas el grosor superior de cada pestaña para concentrar el peso expresivo en la mirada.',
      action: 'firme'
    },
    {
      title: 'Entintar cejas, nariz y sonrisa',
      instruction:
        'Repasá con pulso liviano las cejas arqueadas, el toquecito de la nariz y la sonrisa delicada.',
      tip: 'Usá una presión más suave que en las pestañas para mantener limpia y dulce la expresión de la cara.',
      action: 'firme'
    },
    {
      title: 'Entintar rostro, oreja y cuello',
      instruction:
        'Definí con un solo trazo continuo la mandíbula, la oreja izquierda y las líneas laterales del cuello.',
      tip: 'Girar un poco la hoja te puede ayudar a que el arco de la mejilla derecha salga bien parejo.',
      action: 'firme'
    },
    {
      title: 'Entintar flequillo y mechas frontales',
      instruction:
        'Delineá el flequillo y los mechones que caen sobre el pecho, afinando la presión al llegar a cada punta.',
      tip: 'Levantar la microfibra de golpe al final de cada mechón logra terminaciones finísimas estilo manga.',
      action: 'firme'
    },
    {
      title: 'Entintar coronilla y melena trasera',
      instruction:
        'Repasá el contorno exterior de la cabeza, las divisiones suaves de luz y todas las puntas largas traseras.',
      tip: 'Dejá espacios limpios entre mechones internos para no sobrecargar de negro la zona azul marino.',
      action: 'firme'
    },
    {
      title: 'Entintar cuello de camisa y pliegues',
      instruction:
        'Pasá tinta sobre las solapas de la camisa y las líneas centrales del escote manteniendo trazos finos y ordenados.',
      tip: 'Con un trazo más delgado en los pliegues internos la camisa se ve liviana y prolija.',
      action: 'firme'
    },
    {
      title: 'Entintar chaleco tejido y mangas',
      instruction:
        'Delineá el contorno del chaleco, las tiras acanaladas con sus rayitas cortas y los pliegues suaves de las mangas blancas.',
      tip: 'Revisá que no te falte ninguna rayita del ribete en V ni de las sisas antes de dejar secar la tinta.',
      action: 'firme'
    },

    // --- FASE 4: Limpieza con goma (24) ---
    {
      title: 'Borrar guías celestes y grafito',
      instruction:
        'Esperá a que la tinta esté bien seca y pasá la goma blanca con suavidad sobre toda la hoja hasta dejar el lineart puro y limpio.',
      tip: 'Sostené la hoja firme con la otra mano para no arrugar el papel cuando borres cerca de las puntas del pelo.',
      action: 'goma'
    },

    // --- FASE 5: Color y degradado bicolor (25..30) ---
    {
      title: 'Piel, sombra del cuello y rubor',
      instruction:
        'Pintá el rostro, la oreja y el cuello con tono durazno claro; sumá sombra rosada bajo el mentón y rubor suave con rayitas en las mejillas.',
      tip: 'Dejá bien blancos los globos oculares y la camisa para que el color piel resalte con naturalidad.',
      action: 'color'
    },
    {
      title: 'Ojos azul zafiro con brillos',
      instruction:
        'Coloreá ambos iris degradando de azul marino arriba hacia celeste vibrante abajo, cuidando dejar intactos los destellos blancos.',
      tip: 'Contrastar la parte superior oscura con el celeste brillante inferior hace que la mirada se vea húmeda y viva.',
      action: 'color'
    },
    {
      title: 'Base plana azul marino del cabello',
      instruction:
        'Aplicá una capa pareja de azul marino profundo en toda la melena larga, desde la coronilla hasta la última punta.',
      tip: 'Esta base uniforme sirve como guía perfecta antes de levantar el degradado celeste y los brillos superiores.',
      action: 'color'
    },
    {
      title: 'Degradado celeste y brillos de luz',
      instruction:
        'Fundí un celeste cielo luminoso en la mitad inferior y las puntas, y sumá reflejos celestes y blancos en la coronilla y el flequillo.',
      tip: 'Trabajá la transición con pasadas largas en la misma dirección de los mechones para lograr un ombré sedoso.',
      action: 'color'
    },
    {
      title: 'Camisa blanca y bordes del chaleco',
      instruction:
        'Agregá un sombreado gris muy suave en la camisa blanca y las mangas, y pintá de celeste pastel las tiras acanaladas del escote en V y las sisas.',
      tip: 'Usar apenas un toque de gris azulado en los pliegues separa el blanco de la camisa del fondo crema del papel.',
      action: 'color'
    },
    {
      title: 'Chaleco celeste completo y toque final',
      instruction:
        'Rellená el cuerpo del chaleco con celeste pastel, reforzá las sombras bajo las mechas del pelo y revisá el brillo total de la melena.',
      tip: '¡Tu Melena Bicolor Degradada quedó lista! Probá también degradar de violeta a rosa o de verde bosque a menta.',
      action: 'color'
    }
  ],
  strokes: []
};
