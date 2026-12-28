import type { DrawingLesson } from '../../types';

const ROBLOX_HAIR_MATERIALS = [
  'Lápiz celeste o HB suave',
  'Lápiz 2B y goma blanca',
  'Microfibra o marcador negro fino',
  'Lápices o marcadores de colores'
];

const SLUG = 'peinado-medio-recogido-mono';

/** Lección B4i: Medio Recogido con Moño (30 micro-pasos) */
export const B4I_LESSON: DrawingLesson = {
  id: `roblox-${SLUG}`,
  code: 'B4i',
  levelId: 'nivel-roblox-peinados',
  order: 38,
  title: 'Medio Recogido con Moño',
  subtitle: 'Melena larga ondulada en rosa té con leche, mitad recogida y gran moño de raso rosa pastel',
  emoji: '🩷',
  category: 'roblox-peinados',
  difficulty: 'Intermedio',
  durationMinutes: 21,
  materials: ROBLOX_HAIR_MATERIALS,
  coverImage: `./images/dibujo/roblox/${SLUG}-paso-30.webp`,
  stepImages: Array.from({ length: 30 }, (_, i) => `./images/dibujo/roblox/${SLUG}-paso-${i + 1}.webp`),
  steps: [
    {
      title: 'Cabeza cilíndrica en el centro de la hoja',
      instruction:
        'Ubicá el bloque redondeado de la cabeza Roblox justo a mitad de altura con lápiz celeste suave para repartir el aire entre el gran moño arriba y las ondas abajo.',
      tip: 'Al equilibrar el moño y la melena larga, la figura luce bien armónica en el papel.',
      action: 'suave'
    },
    {
      title: 'Eje vertical y línea del flequillo',
      instruction:
        'Trazá el eje punteado central desde lo más alto del moño hasta debajo del mentón y cruzalo con una curva suave para nivelar el flequillo.',
      tip: 'En un moño protagonista, el eje te garantiza que ambas orejas del lazo midan igual.',
      action: 'suave'
    },
    {
      title: 'Óvalo base del cabello recogido arriba',
      instruction:
        'Envolvé la mitad superior del cráneo con un óvalo ancho donde irán el flequillo despeinado y las mechas tirantes hacia atrás.',
      tip: 'No subas demasiado este óvalo para dejarle protagonismo total al moño gigante.',
      action: 'suave'
    },
    {
      title: 'Arco abierto del flequillo frontal',
      instruction:
        'Marcá sobre la frente dos curvas livianas que se abren desde el centro para enmarcar los laterales de la carita en blanco.',
      tip: 'Un flequillo apenas separado en el centro suma mucha dulzura.',
      action: 'suave'
    },
    {
      title: 'Gran moño guía sobre la coronilla',
      instruction:
        'Apoyá arriba de la cúpula dos grandes óvalos horizontales ligeramente inclinados hacia afuera unidos por un circulito central para construir el moño gigante.',
      tip: 'Hacé los óvalos bien generosos: este moño es la estrella del peinado.',
      action: 'suave'
    },
    {
      title: 'Caída larga de las ondas y cintas del moño',
      instruction:
        'Sacá dos curvas onduladas largas por los costados bajando más allá del mentón y sumá dos triangulitos curvos saliendo detrás de la cabeza para las cintas.',
      tip: 'Esas colitas asomando completan al toque la silueta de medio recogido.',
      action: 'suave'
    },
    {
      title: 'Contorno facial del maniquí con lápiz',
      instruction:
        'Con lápiz 2B suave dibujá la curva limpia de las mejillas y el mentón redondeado, parando justo en el encuentro con los mechones frontales.',
      tip: 'Alivianá la presión para no dejar surcos donde después irá la goma.',
      action: 'normal'
    },
    {
      title: 'Lazo izquierdo del gran moño de raso',
      instruction:
        'Transformá el óvalo izquierdo superior en un lazo ancho con pliegues suaves hacia el nudo central y un borde gordito redondeado afuera.',
      tip: 'Un par de rayitas curvas adentro del lazo ya simulan el doblez real de la tela.',
      action: 'normal'
    },
    {
      title: 'Lazo derecho y nudo central acolchado',
      instruction:
        'Completá el lazo derecho simétrico con sus pliegues internos y cerrá el centro con un nudito en forma de almohada cuadrada un poco redondeada.',
      tip: 'Dejá que el nudo se superponga apenas al inicio de ambos lazos para dar grosor.',
      action: 'normal'
    },
    {
      title: 'Colas de cinta asomando a ambos lados',
      instruction:
        'Dibujá debajo de cada lazo la cola ancha de la cinta que cae hacia afuera y termina en dos piquitos recortados en V detrás de la melena.',
      tip: 'Inclinar las cintas hacia los costados da un aire juguetón y flotante.',
      action: 'normal'
    },
    {
      title: 'Coronilla media recogida y flequillo',
      instruction:
        'Bocetá las mechas que se peinan hacia atrás a los costados de la sien y los mechones finos del flequillo que caen en puntitas suaves sobre la frente.',
      tip: 'Curvar las patillas hacia atrás cuenta la historia de cómo está agarrado el medio recogido.',
      action: 'normal'
    },
    {
      title: 'Ondas superiores del lado izquierdo',
      instruction:
        'Empezá a bajar la melena izquierda desde debajo de la cinta con dos o tres ondas anchas en S que abrazan suavemente la mejilla.',
      tip: 'Dejá algunos pelitos finitos saliendo por fuera para hacer el cabello bien ligero.',
      action: 'normal'
    },
    {
      title: 'Puntas rizadas inferiores izquierdas',
      instruction:
        'Terminá la caída izquierda formando puntas curvas en espiral que miran hacia el centro y afuera, bajando bastante debajo del rostro.',
      tip: 'Alterná el giro de cada punta para que el cierre se vea natural.',
      action: 'normal'
    },
    {
      title: 'Ondas superiores del lado derecho',
      instruction:
        'Construí el lado derecho desde el borde de la cinta siguiendo curvas similares en espejo con buen volumen junto a la mejilla.',
      tip: 'No busques simetría rígida: pequeñas variaciones hacen que el dibujo se sienta vivo.',
      action: 'normal'
    },
    {
      title: 'Puntas inferiores derechas en S',
      instruction:
        'Rematá los mechones bajos derechos con rizos suaves y largos cuidando que el punto más bajo empate con la altura del lado izquierdo.',
      tip: 'Fijate que las ondas externas mantengan una silueta de campana delicada.',
      action: 'normal'
    },
    {
      title: 'Melena trasera debajo del mentón',
      instruction:
        'Rellená el espacio central debajo de la barbilla con mechas largas suaves que unen los dos costados y terminan en un fleco ondulado parejo.',
      tip: 'Trazá este fondo con líneas livianas para mostrar que va detrás del cuello.',
      action: 'normal'
    },
    {
      title: 'Entintado limpio de la cabeza Roblox',
      instruction:
        'Con microfibra negra pasá en limpio las mejillas suaves y la base curva del maniquí frenando contra las puntas del flequillo y las mechas laterales.',
      tip: 'Mantené el mentón firme y redondeado para sostener visualmente las ondas.',
      action: 'firme'
    },
    {
      title: 'Entintado de los lazos y nudo del moño',
      instruction:
        'Delineá primero el nudo acolchado, los dos lazos grandes y las arrugas delicadas del interior de la tela antes de seguir con el cabello.',
      tip: 'Apretar menos en los pliegues internos del raso mantiene el aspecto mullido.',
      action: 'firme'
    },
    {
      title: 'Entintado de las cintas tras el pelo',
      instruction:
        'Pasá a tinta ambas colas del moño recortadas en forma de golondrina levantando la punta justo donde desaparecen detrás de los mechones.',
      tip: 'Ese corte limpio vende al instante el cruce en capas.',
      action: 'firme'
    },
    {
      title: 'Entintado de flequillo y mechas recogidas',
      instruction:
        'Repasá en limpio la coronilla, el medio recogido de las sienes y cada mechón del flequillo afilando la presión al llegar abajo.',
      tip: 'Dejá espacios limpios sin líneas pesadas en las bandas de brillo frontales.',
      action: 'firme'
    },
    {
      title: 'Entintado de toda la caída izquierda',
      instruction:
        'Trazá con fluidez continua todas las ondas y puntas retorcidas del costado izquierdo desde el moño hasta abajo del todo.',
      tip: 'Las líneas exteriores un poquito más marcadas hacen resaltar la silueta.',
      action: 'firme'
    },
    {
      title: 'Entintado de toda la caída derecha',
      instruction:
        'Hacé lo mismo en el flanco derecho definiendo los rizos largos y las puntitas afiladas de la base para igualar el ritmo.',
      tip: 'Mové el brazo desde el hombro en las curvas largas para que salgan lisas.',
      action: 'firme'
    },
    {
      title: 'Entintado suave del pelo de atrás',
      instruction:
        'Terminá la tinta pasando en limpio las mechas traseras que cuelgan bajo el mentón con el trazo más liviano de tu microfibra.',
      tip: 'Así la melena delantera conserva todo el protagonismo sobre el fondo.',
      action: 'firme'
    },
    {
      title: 'Limpieza de guías en el medio recogido',
      instruction:
        'Usá la goma blanca con pasadas suaves para retirar los óvalos celestes del moño gigante, las marcas de la melena y el lápiz sobrante.',
      tip: 'Prestá atención alrededor de las puntas finas para no arrugar el papel.',
      action: 'goma'
    },
    {
      title: 'Sombra suave en la cara del maniquí',
      instruction:
        'Sombreá las mejillas interiores y debajo del mentón con gris clarito en trazos diagonales muy delicados, dejando iluminado el frente.',
      tip: 'Un degradé mínimo le da redondez cilíndrica antes de sumar los tonos rosados.',
      action: 'color'
    },
    {
      title: 'Moño gigante pintado en rosa pastel',
      instruction:
        'Coloreá ambos lazos, el nudo y las cintas en rosa bebé suave, acentuando un poco el tono en los dobleces del nudo y bajo las alas.',
      tip: 'Dejá claros los lomos superiores para imitar el brillo sedoso del raso.',
      action: 'color'
    },
    {
      title: 'Rosa té con leche en flequillo y corona',
      instruction:
        'Rellená la parte superior y el flequillo en castaño rosado suave (té con leche) dejando una franja horizontal clara en el medio para reflejar luz.',
      tip: 'El matiz rosado armoniza divino con el moño grande arriba.',
      action: 'color'
    },
    {
      title: 'Color y volumen en la caída izquierda',
      instruction:
        'Pintá las ondas izquierdas alternando sombra té oscuro en los huecos de cada curva y brillo crema pastel en los giros externos.',
      tip: 'Seguí siempre el vaivén en S del lápiz para mantener la textura de hebras.',
      action: 'color'
    },
    {
      title: 'Color y volumen en la caída derecha',
      instruction:
        'Completá el costado derecho con el mismo tono rosa té con leche y luces suaves, cuidando igualar la profundidad cerca de las mejillas.',
      tip: 'Comprobá que ambas colas inferiores se vean igual de sedosas y densas.',
      action: 'color'
    },
    {
      title: 'Fondo bajo mentón y retoque rosado',
      instruction:
        'Terminá rellenando las ondas traseras debajo de la cara en un tono apenas más sombreado para dar profundidad, y repasá suavemente los pliegues del moño rosa.',
      tip: 'Oscurecer un poquito atrás despega al instante la barbilla blanca del maniquí.',
      action: 'color'
    }
  ],
  strokes: []
};
