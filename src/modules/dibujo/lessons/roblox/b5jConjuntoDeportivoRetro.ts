import type { DrawingLesson } from '../../types';

const ROBLOX_OUTFIT_MATERIALS = [
  'Lápiz celeste o HB suave',
  'Lápiz 2B y goma blanca',
  'Microfibra o marcador negro fino',
  'Lápices o marcadores de colores'
];

const SLUG = 'outfit-conjunto-deportivo-retro';

/** Lección B5j: Conjunto Deportivo Retro (30 micro-pasos) */
export const B5J_LESSON: DrawingLesson = {
  id: `roblox-${SLUG}`,
  code: 'B5j',
  levelId: 'nivel-roblox-ropa',
  order: 49,
  title: 'Conjunto Deportivo Retro',
  subtitle: 'Campera rompevientos color-block en crema, coral y menta con cierre, pantalón ancho con franjas laterales y zapatillas retro',
  emoji: '👟',
  category: 'roblox-ropa',
  difficulty: 'Intermedio',
  durationMinutes: 22,
  materials: ROBLOX_OUTFIT_MATERIALS,
  coverImage: `./images/dibujo/roblox/${SLUG}-paso-30.webp`,
  stepImages: Array.from({ length: 30 }, (_, i) => `./images/dibujo/roblox/${SLUG}-paso-${i + 1}.webp`),
  steps: [
    {
      title: 'Cabeza del maniquí y eje guía',
      instruction:
        'Trazá con lápiz celeste suave el bloque redondeado de la cabeza sin rostro, su curva superior y la línea vertical de eje para alinear el cierre y la cintura.',
      tip: 'Ese eje te ayuda a centrar el cierre metálico en V de la campera y el cordón del pantalón.',
      action: 'suave'
    },
    {
      title: 'Campera corta y línea del cierre',
      instruction:
        'Armá el trapecio cortito de la campera rompevientos dejando libre una franja mínima de cintura y bajá una línea punteada recta para marcar el cierre central.',
      tip: 'El corte cropped de la campera hace que el pantalón tiro alto luzca mucho más dinámico.',
      action: 'suave'
    },
    {
      title: 'Pantalón deportivo ancho retro',
      instruction:
        'Desde la cintura abrí las dos piernas anchas con caída abombada típica de jogger noventoso cubriendo los bloques Roblox hasta el elástico del tobillo.',
      tip: 'Ensanchá suavemente la parte externa de las caderas y recogé el ruedo abajo.',
      action: 'suave'
    },
    {
      title: 'Mangas deportivas y manos C',
      instruction:
        'Sacá dos cápsulas amplias hacia afuera para las mangas globo del rompevientos y rematá cada una con el círculo guía de las manos C blancas.',
      tip: 'El volumen redondeado arriba del puño recuerda enseguida a las camperas retro.',
      action: 'suave'
    },
    {
      title: 'Ejes de las franjas laterales',
      instruction:
        'Trazá dos líneas punteadas curvas bajando por el costado exterior de cada pierna del pantalón para ubicar las rayas deportivas crema y coral.',
      tip: 'Que las rayas acompañen el abombado de la tela refuerza la forma de las piernas.',
      action: 'suave'
    },
    {
      title: 'Zapatillas retro y elipse del suelo',
      instruction:
        'Cerrá la base con dos bloques redondeados para las zapatillas deportivas de suela curva y envolvé ambos apoyos con la elipse punteada suave de sombra.',
      tip: 'Asegurate de que asome una franja chiquita de medias blancas sobre el calzado.',
      action: 'suave'
    },
    {
      title: 'Contorno suave de la cabeza',
      instruction:
        'Con lápiz de grafito pasá limpio el borde liso de la cabeza redondeada del maniquí cuidando que los costados queden simétricos.',
      tip: 'Dejar la cabeza limpia hace brillar la paleta color-block del conjunto.',
      action: 'normal'
    },
    {
      title: 'Cuello alto, cierre y corte superior',
      instruction:
        'Dibujá el cuello blanco del maniquí, el cuello levantado abierto en V del rompevientos, la argolla metálica del cierre y el panel crema en forma de galón.',
      tip: 'Incliná las dos solapas abiertas del cuello hacia los hombros para darle actitud deportiva.',
      action: 'normal'
    },
    {
      title: 'Paneles coral y menta con elástico',
      instruction:
        'Bajá los bloques geométricos en V invertida del frente, el cierre hasta abajo, los dos bolsillos diagonales y la banda acanalada inferior con rayitas verticales.',
      tip: 'Usá trazos limpios en las costuras color-block para que el diseño se vea retro y nítido.',
      action: 'normal'
    },
    {
      title: 'Manga izquierda con dos rayas',
      instruction:
        'Bocetá la manga izquierda abullonada con sus dos rayas paralelas bajando por el brazo, el corte horizontal de color cerca del codo y el puño acanalado.',
      tip: 'Curvá apenas las rayas al cruzar los pliegues para darle movimiento natural.',
      action: 'normal'
    },
    {
      title: 'Manga derecha con franja y puño',
      instruction:
        'Armá la manga derecha en perspectiva más frontal respetando la doble franja deportiva, la división del codo y el puño elástico curvo.',
      tip: 'Hacé coincidir la altura del cambio de color entre una manga y la otra.',
      action: 'normal'
    },
    {
      title: 'Manos C del maniquí',
      instruction:
        'Definí ambas muñecas cortas blancas saliendo de los puños elásticos y trazá las dos manos C suaves en la pose abierta clásica.',
      tip: 'Verificá que la curvatura interna de ambas pinzas luzca prolija y equilibrada.',
      action: 'normal'
    },
    {
      title: 'Cintura elástica y cordón con lazo',
      instruction:
        'Dibujá la franja de cintura blanca del maniquí, la pretina fruncida de tiro alto del jogger con rayitas verticales y el cordón crema atado en moño centrado.',
      tip: 'Dejá caer los extremos del cordón con una ligera onda sobre el frente del pantalón.',
      action: 'normal'
    },
    {
      title: 'Pierna izquierda abombada y franjas',
      instruction:
        'Trazá la caída suelta de la pierna izquierda con pliegues suaves, el bolsillo de costado, la doble raya lateral vertical y el puño elástico sobre el tobillo.',
      tip: 'Hacé tres o cuatro arrugas cortas arriba del puño para mostrar cómo se recoge la tela.',
      action: 'normal'
    },
    {
      title: 'Pierna derecha abombada y franjas',
      instruction:
        'Completá la pierna derecha más recta al frente con su bolsillo lateral, la doble franja vertical continua, los pliegues del muslo y el elástico inferior.',
      tip: 'Asegurate de que el grosor de las dos franjas laterales sea parejo de arriba abajo.',
      action: 'normal'
    },
    {
      title: 'Medias y zapatillas retro con sombra',
      instruction:
        'Asomá las medias blancas cortas y dibujá ambas zapatillas deportivas con paneles curvos, cordones anchos, suela redondeada y el óvalo suave de sombra en el piso.',
      tip: 'Las suelas en varias capas curvas son el toque justo del estilo noventoso.',
      action: 'normal'
    },
    {
      title: 'Entintado del contorno de la cabeza',
      instruction:
        'Con microfibra negra pasá en limpio el perímetro liso de la cabeza cuidando que las esquinas superiores y el mentón se vean continuos.',
      tip: 'Usá un solo trazo seguro por cada costado para que se vea impecable.',
      action: 'firme'
    },
    {
      title: 'Entintado de la campera rompevientos',
      instruction:
        'Repasá el cuello parado, el cierre con su argolla, las divisiones geométricas color-block, los bolsillos y la pretina acanalada inferior.',
      tip: 'Marcá el cierre central con una línea firme para que divida bien el frente.',
      action: 'firme'
    },
    {
      title: 'Entintado de manga y mano izquierda',
      instruction:
        'Entintá la manga izquierda abullonada, las dos rayas que recorren el costado, el puño elástico y la mano C izquierda.',
      tip: 'Hacé apenas más finas las rayitas del elástico del puño.',
      action: 'firme'
    },
    {
      title: 'Entintado de manga y mano derecha',
      instruction:
        'Pasá en limpio la manga derecha con sus franjas deportivas, la costura media del codo, el puño fruncido y la mano C derecha.',
      tip: 'Cuidá la unión entre el borde del cuello crema y la manga derecha.',
      action: 'firme'
    },
    {
      title: 'Entintado de pierna izquierda del jogger',
      instruction:
        'Remarcá la pretina izquierda, el cordón central, el bolsillo lateral, los pliegues holgados, las franjas y el elástico del tobillo.',
      tip: 'Dejá fluir la línea exterior curva para reforzar la silueta abombada.',
      action: 'firme'
    },
    {
      title: 'Entintado de pierna derecha del jogger',
      instruction:
        'Entintá la pierna derecha completa, sus costuras de franja lateral, las arrugas cerca del elástico inferior y el borde del bolsillo.',
      tip: 'Cuidá que las dos franjas verticales queden bien paralelas.',
      action: 'firme'
    },
    {
      title: 'Entintado de medias y zapatillas retro',
      instruction:
        'Terminá la tinta repasando ambas medias blancas y las dos zapatillas retro con sus cordones, recortes curvos de color y suela gruesa.',
      tip: 'Mantené limpias las curvas de la puntera para no achatar el calzado.',
      action: 'firme'
    },
    {
      title: 'Borrado de todas las guías previas',
      instruction:
        'Con la goma blanca limpiá todas las líneas celestes y el grafito sobrante hasta dejar el conjunto deportivo nítido en tinta negra.',
      tip: 'Controlá que no queden rastros celestes dentro de las franjas crema antes de pintar.',
      action: 'goma'
    },
    {
      title: 'Sombra fría en cabeza, cintura y manos',
      instruction:
        'Sombreá con gris lavanda muy clarito el costado de la cabeza blanca, la franja descubierta de la cintura y el interior de ambas manos C.',
      tip: 'Ese sombreado suave diferencia la piel del maniquí de las franjas crema del traje.',
      action: 'color'
    },
    {
      title: 'Campera crema, coral y verde menta',
      instruction:
        'Pintá el panel superior del pecho en crema cálido, el bloque del centro y el cuello interno en coral durazno suave y los triángulos laterales en verde menta.',
      tip: 'Respetar la nitidez entre bloques de color es la clave del estilo deportivo retro.',
      action: 'color'
    },
    {
      title: 'Mangas deportivas a juego',
      instruction:
        'Coloreá la parte alta de las mangas en crema, el bloque del medio en verde menta y los antebrazos y puños en coral durazno dejando las dos rayas en crema limpio.',
      tip: 'Suavizá una pizca las arrugas de los puños para ganar volumen.',
      action: 'color'
    },
    {
      title: 'Pierna izquierda del jogger menta',
      instruction:
        'Pintá la mitad izquierda del pantalón en verde menta pastel dejando el cordón y la raya gruesa en crema, y la tira fina exterior en coral durazno.',
      tip: 'Reforzá un toque el verde en la entrepierna y junto al elástico del tobillo.',
      action: 'color'
    },
    {
      title: 'Pierna derecha del jogger menta',
      instruction:
        'Rellená la pierna derecha con el mismo verde menta parejo, respetando las dos franjas verticales en crema y coral y sombreando suavemente los pliegues.',
      tip: 'Mantené una luz vertical en el centro del muslo para sugerir la tela liviana.',
      action: 'color'
    },
    {
      title: 'Zapatillas retro y sombra final',
      instruction:
        'Combiná crema, verde menta y suela coral durazno en ambas zapatillas retro dejando las medias blancas y cerrá con la sombra horizontal gris del suelo.',
      tip: 'La repetición exacta de crema, menta y coral en las tres zonas une todo el diseño.',
      action: 'color'
    }
  ],
  strokes: []
};
