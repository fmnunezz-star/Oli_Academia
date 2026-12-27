import type { DrawingLesson } from '../../types';

const ANIME_MATERIALS = [
  'Lápiz celeste o HB suave',
  'Lápiz 2B y goma blanca',
  'Microfibra o marcador negro fino',
  'Lápices o marcadores de colores'
];

const SLUG = 'pose-magica-varita';

/** Lección A4i: Pose Mágica con Varita (promovida desde A4-5 · 30 micro-pasos) */
export const A4I_LESSON: DrawingLesson = {
  id: 'anime-pose-magica-varita',
  code: 'A4i',
  levelId: 'nivel-anime-cuerpo',
  order: 63,
  title: 'Pose Mágica con Varita',
  subtitle: 'Pose mágica levantando una varita estrella dorada con vestido rosa y botas',
  emoji: '🪄',
  category: 'anime-cuerpo',
  difficulty: 'Intermedio',
  durationMinutes: 25,
  materials: ANIME_MATERIALS,
  coverImage: `./images/dibujo/anime/${SLUG}-paso-30.webp`,
  stepImages: Array.from({ length: 30 }, (_, i) => `./images/dibujo/anime/${SLUG}-paso-${i + 1}.webp`),
  steps: [
    // --- FASE 1: Guías suaves (1..6) ---
    {
      title: 'Círculo de la cabeza y mentón',
      instruction:
        'Con lápiz celeste bien liviano trazá un círculo en el tercio superior para el cráneo y cerralo abajo con una curva suave para la mandíbula y el mentón.',
      tip: 'Dejá bastante aire arriba a la derecha: después va a entrar la varita mágica levantada sin tocar el borde.',
      action: 'suave'
    },
    {
      title: 'Ejes del rostro y línea de acción',
      instruction:
        'Marcá el eje central de la cara apenas inclinado, las dos curvas para cejas y ojos, y bajá una línea de acción continua hasta el pie de apoyo.',
      tip: 'Esa curva larga desde la cabeza hasta la botita del piso es la que equilibra toda la pose para que no se caiga.',
      action: 'suave'
    },
    {
      title: 'Caja torácica, cintura y cadera',
      instruction:
        'Ubicá el cuello cortito, la barra de hombros inclinada con sus dos bolitas, el óvalo del torso, el anillo de la cintura y el trapecio de la cadera.',
      tip: 'Subí levemente el hombro derecho porque ese brazo va estirado hacia arriba sosteniendo la varita.',
      action: 'suave'
    },
    {
      title: 'Esqueleto de brazos y eje de la varita',
      instruction:
        'Trazá el brazo izquierdo en jarra apoyado sobre la cadera y el derecho bien alto con bolitas en codo y muñeca; prolongá la diagonal de la varita hasta un círculo guía para la estrella.',
      tip: 'Dividí el círculo de la punta con una cruz suave para que las cinco puntas de la estrella te salgan parejas.',
      action: 'suave'
    },
    {
      title: 'Esqueleto de piernas y línea de piso',
      instruction:
        'Dibujá la pierna izquierda doblada hacia atrás con su óvalo de zapato y la derecha firme hasta el piso, agregando la línea horizontal del suelo y una elipse para la sombra.',
      tip: 'Fijate que la rodilla flexionada queda a la misma altura que la rodilla extendida para mantener la proporción real.',
      action: 'suave'
    },
    {
      title: 'Volumen de ojos, coletas y pollera',
      instruction:
        'Sumá los óvalos de los ojos y la sonrisa, la cúpula del pelo con cuatro circulitos para las estrellas, el movimiento de ambas coletas y la campana abierta de la pollera.',
      tip: 'Con estas seis guías ya tenés toda la silueta mágica armada antes de apoyar el lápiz oscuro.',
      action: 'suave'
    },

    // --- FASE 2: Boceto a lápiz normal (7..16) ---
    {
      title: 'Contorno de mejillas, mentón y cuello',
      instruction:
        'Con lápiz 2B suave definí la curva dulce de las mejillas, el mentón redondeado y los dos lados finitos del cuello siguiendo la guía.',
      tip: 'Mantené el trazo liviano y continuo; las partes laterales de la cara van a quedar enmarcadas por los mechones.',
      action: 'normal'
    },
    {
      title: 'Ojos anime y cejas expresivas',
      instruction:
        'Dibujá ambas pestañas superiores arqueadas, los párpados finos, los iris redondos con pupila y reservá los círculos blancos para el brillo; sumá las cejas cortas arriba.',
      tip: 'Alineá los brillos de ambos ojos hacia el mismo lado superior para que la mirada quede coordinada y viva.',
      action: 'normal'
    },
    {
      title: 'Nariz chiquita y sonrisa abierta',
      instruction:
        'Agregá el puntito mínimo de la nariz en el centro y trazá la boca grande en forma de sonrisa feliz, con la curvita superior de los dientes y la lengua adentro.',
      tip: 'Incliná la boca apenas acompañando el eje facial para respetar el ladeo simpático de la cabeza.',
      action: 'normal'
    },
    {
      title: 'Flequillo y mechones laterales',
      instruction:
        'Bocetá los mechones en punta del flequillo cayendo entre las cejas y sobre los ojos, más las dos mechas curvas que abrazan las mejillas hacia abajo.',
      tip: 'Alterná mechones anchos y finitos para que el flequillo se vea suelto y natural, sin aspecto rígido.',
      action: 'normal'
    },
    {
      title: 'Cúpula, estrellas del pelo y coletas',
      instruction:
        'Cerrá la parte alta de la cabeza, dibujá los pares de hebillas en forma de estrella a cada lado y soltá las ondas largas de las dos coletas abriendo sus puntas.',
      tip: 'Curvá las coletas hacia afuera para acompañar el impulso alegre de la pose en un solo pie.',
      action: 'normal'
    },
    {
      title: 'Cuello bebé, moño y cuerpo del vestido',
      instruction:
        'Trazá el cuello blanco redondeado con bordes ondeados, el moño doble del pecho con sus cintas, el torso del vestido con arrugas suaves y la pretina de la cintura.',
      tip: 'Las pequeñas ondas del cuello bebé repiten el mismo ritmo que después vas a usar en el volado de la pollera.',
      action: 'normal'
    },
    {
      title: 'Mangas globito y ambos brazos',
      instruction:
        'Definí el volumen inflado y el puño fruncido de cada manga, el brazo izquierdo doblado apoyando la mano en la cintura y el brazo derecho elevado hacia arriba.',
      tip: 'Observá cómo el codo izquierdo apunta hacia afuera formando un triángulo limpio entre el brazo y el torso.',
      action: 'normal'
    },
    {
      title: 'Mano y varita de estrella',
      instruction:
        'Dibujá los dedos cerrados rodeando el palo finito, trazá las dos líneas paralelas de la varita dejando el centro hueco y construí la estrella facetada en la punta.',
      tip: 'Uní cada punta externa de la estrella con el centro para insinuar sus caras en relieve sin recargarla.',
      action: 'normal'
    },
    {
      title: 'Pollera acampanada y volado inferior',
      instruction:
        'Desplegá los pliegues radiales de la pollera saliendo desde la cintura y rematá todo el borde inferior con un volado festoneado lleno de curvas cortas.',
      tip: 'Al variar el ancho de cada tablón, la tela da la sensación real de movimiento y volumen.',
      action: 'normal'
    },
    {
      title: 'Medias, piernas y ambas botitas',
      instruction:
        'Completá el contorno suave de las medias blancas, el zapato rosa con correa y moño en el pie levantado y la botita con puño doblado y moñito en el pie firme.',
      tip: 'Apoyá la suela curva de la botita delantera sobre tu línea de piso para fijar bien el peso del personaje.',
      action: 'normal'
    },

    // --- FASE 3: Entintado firme (17..23) ---
    {
      title: 'Entintar ojos, cejas, nariz y sonrisa',
      instruction:
        'Con microfibra negra pasá en limpio las pestañas superiores más gruesas, el contorno de los iris, las pupilas, las cejas, la nariz y la sonrisa abierta.',
      tip: 'Hacé primero la expresión para asegurarte de que la carita conserve toda su alegría antes de entintar el resto.',
      action: 'firme'
    },
    {
      title: 'Entintar rostro, flequillo y mechas',
      instruction:
        'Repasá con trazo firme la mandíbula, el cuello, los mechones del flequillo y las mechas laterales que encuadran la cara.',
      tip: 'Afiná la presión al llegar a las puntitas del pelo para lograr terminaciones livianas y prolijas.',
      action: 'firme'
    },
    {
      title: 'Entintar cúpula, hebillas y coletas',
      instruction:
        'Delineá el contorno superior del cabello, las cuatro estrellitas sujetando las coletas y cada onda suelta de ambos lados.',
      tip: 'No unas las líneas internas hasta el borde: dejar pequeños cortes mantiene el pelo brillante y ligero.',
      action: 'firme'
    },
    {
      title: 'Entintar cuello, moño y torso',
      instruction:
        'Entintá el borde ondeado del cuello bebé, los lazos y colitas del moño del pecho, las costuras del vestido y la banda de la cintura.',
      tip: 'Mantené las arrugas internas de la tela apenas más finas que el contorno exterior para dar jerarquía al trazo.',
      action: 'firme'
    },
    {
      title: 'Entintar mangas, brazos y varita mágica',
      instruction:
        'Pasá a tinta las mangas globito con sus frunces, la mano en jarra, el brazo levantado, los dedos cerrados y la varita estrella completa.',
      tip: 'Usá una regla suave si querés que el palo de la varita te quede totalmente recto y prolijo.',
      action: 'firme'
    },
    {
      title: 'Entintar pollera y volado festoneado',
      instruction:
        'Remarcá el contorno abierto de la pollera, cada línea de pliegue principal y toda la fila continua de ondas del volado blanco.',
      tip: 'Girá un poco la hoja para acompañar con comodidad la curva larga del dobladillo sin que se te trabe la muñeca.',
      action: 'firme'
    },
    {
      title: 'Entintar piernas y botitas con moño',
      instruction:
        'Terminá el entintado repasando las dos piernas, las curvas suaves de las rodillas y todos los detalles de las suelas, puños y moños de ambos calzados.',
      tip: 'Cuidá la simetría en la puntera redondeada de la botita de apoyo para que quede firme sobre el suelo.',
      action: 'firme'
    },

    // --- FASE 4: Limpieza con goma (24) ---
    {
      title: 'Borrar guías y grafito sobrante',
      instruction:
        'Esperá un instante a que seque bien la tinta y pasá la goma blanca suave por toda la hoja hasta eliminar las líneas celestes del maniquí y los restos de lápiz.',
      tip: 'Sostené la hoja plana con la otra mano para no arrugar el papel al borrar cerca de la pollera y las coletas.',
      action: 'goma'
    },

    // --- FASE 5: Color final (25..30) ---
    {
      title: 'Piel, rubor, boca y ojos celestes',
      instruction:
        'Pintá cara, cuello y brazos en durazno claro con sombras suaves y rubor rosado en las mejillas; rellená la boca abierta y sumá el degradado celeste-azul en ambos ojos dejando blancos los brillos.',
      tip: 'Dejá la parte inferior del iris más clara para que los ojos parezcan húmedos y llenos de luz.',
      action: 'color'
    },
    {
      title: 'Base plana lila del cabello',
      instruction:
        'Aplicá un tono lavanda o lila parejo en toda la cúpula, el flequillo, las mechas laterales y ambas coletas, rodeando sin cubrir las cuatro estrellas.',
      tip: 'Pintá con trazos largos siguiendo la dirección en la que cae cada coleta para evitar rayas cruzadas.',
      action: 'color'
    },
    {
      title: 'Sombras y brillos del cabello lila',
      instruction:
        'Profundizá con violeta más oscuro la parte interna de las coletas, el bajo del flequillo y las zonas detrás de la cabeza, y dejá una banda de brillos lilas claros cruzando la cúpula.',
      tip: 'El contraste entre la raíz luminosa y las puntas más oscuras le da volumen real a todo el peinado.',
      action: 'color'
    },
    {
      title: 'Vestido rosa, volados, medias y botitas',
      instruction:
        'Coloreá mangas, torso, cintura y pollera en rosa pastel con sombras suaves entre pliegues; sombreado gris-rosado leve en cuello, volado y medias blancas, y rosa intenso con moñitos en ambos calzados.',
      tip: 'Dejá sin pintar todavía el moño del pecho, las estrellitas del pelo y la varita para destacar el dorado en el próximo paso.',
      action: 'color'
    },
    {
      title: 'Varita estrella, hebillas y moño dorados',
      instruction:
        'Pintá en amarillo crema y dorado la varita mágica marcando caras claras y oscuras en la estrella, más los pares de hebillas del cabello y el moño del pecho.',
      tip: 'Alternar tonos oro claro y ámbar en las cinco caras de la estrella crea enseguida efecto metálico en relieve.',
      action: 'color'
    },
    {
      title: 'Sombra en el piso y acabado final',
      instruction:
        'Agregá la elipse suave de sombra bajo la botita de apoyo para asentar la pose en el espacio y revisá el equilibrio general entre los tonos lilas, rosas y dorados.',
      tip: 'Con la sombra bien tenue y pareja en la base, tu personaje mágico parece recién aterrizado en la hoja.',
      action: 'color'
    }
  ],
  strokes: []
};
