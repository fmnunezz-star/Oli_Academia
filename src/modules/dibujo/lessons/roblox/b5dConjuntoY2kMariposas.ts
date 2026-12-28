import type { DrawingLesson } from '../../types';

const ROBLOX_OUTFIT_MATERIALS = [
  'Lápiz celeste o HB suave',
  'Lápiz 2B y goma blanca',
  'Microfibra o marcador negro fino',
  'Lápices o marcadores de colores'
];

const SLUG = 'outfit-conjunto-y2k-mariposas';

/** Lección B5d: Conjunto Y2K con Mariposas (30 micro-pasos) */
export const B5D_LESSON: DrawingLesson = {
  id: `roblox-${SLUG}`,
  code: 'B5d',
  levelId: 'nivel-roblox-ropa',
  order: 43,
  title: 'Conjunto Y2K con Mariposas',
  subtitle: 'Top corto lavanda con mariposa, bolero crema caído en hombros, jean cargo ancho con perlas y zapatillas plataforma',
  emoji: '🦋',
  category: 'roblox-ropa',
  difficulty: 'Intermedio',
  durationMinutes: 24,
  materials: ROBLOX_OUTFIT_MATERIALS,
  coverImage: `./images/dibujo/roblox/${SLUG}-paso-30.webp`,
  stepImages: Array.from({ length: 30 }, (_, i) => `./images/dibujo/roblox/${SLUG}-paso-${i + 1}.webp`),
  steps: [
    {
      title: 'Cabeza del maniquí y eje guía',
      instruction:
        'Trazá con lápiz celeste el bloque redondeado de la cabeza sin rostro, un arco sutil arriba y la línea vertical de eje para centrar el top y el tiro del pantalón.',
      tip: 'Ese eje te permite ubicar después la mariposa del pecho exactamente en el medio.',
      action: 'suave'
    },
    {
      title: 'Top corto y óvalo de la mariposa',
      instruction:
        'Marcá el trapecio cortito del top dejando libre una franja de cintura del maniquí y anotá un óvalo horizontal punteado en el centro para la mariposa bordada.',
      tip: 'Dejar esa franja libre entre el top y el pantalón define al instante la silueta Y2K.',
      action: 'suave'
    },
    {
      title: 'Pantalón cargo ancho y cadenita',
      instruction:
        'Armá la silueta acampanada del jean cargo cubriendo las dos piernas gruesas de Roblox y cruzá una curva punteada en la cadera para el cinturón de perlas.',
      tip: 'Hacé el botamanga bien ancho para que solo asomen las puntas de las zapatillas.',
      action: 'suave'
    },
    {
      title: 'Mangas del bolero caído y manos',
      instruction:
        'Bajá dos cápsulas desde los hombros algo caídos para las mangas del cárdigan corto crema y terminá cada una con el círculo guía de las manos C.',
      tip: 'Despegar un poquito la manga del hombro ya transmite el efecto off-shoulder.',
      action: 'suave'
    },
    {
      title: 'Bolsillos laterales y parche mariposa',
      instruction:
        'Ubicá un rectángulo vertical en el costado externo de cada pierna para los bolsillos cargo con solapa y un circulito punteado abajo en la pierna derecha para la segunda mariposa.',
      tip: 'Anotar ahora los parches evita que después te queden apretados contra las costuras.',
      action: 'suave'
    },
    {
      title: 'Plataformas chunkies y elipse del suelo',
      instruction:
        'Asomá dos bloques redondeados bajos debajo del jean para las zapatillas plataforma y rodealos con una elipse punteada suave de sombra en el piso.',
      tip: 'La parte de atrás del pie queda escondida dentro del botamanga ancho.',
      action: 'suave'
    },
    {
      title: 'Contorno limpio de la cabeza',
      instruction:
        'Con grafito definí el borde liso de la cabeza redondeada del maniquí con esquinas suaves y un grosor continuo.',
      tip: 'Dejá la cabeza totalmente despejada para destacar el conjunto moderno.',
      action: 'normal'
    },
    {
      title: 'Top lavanda acanalado y mariposa',
      instruction:
        'Dibujá el escote con ribete crema, las mangitas cortas, las rayitas verticales del tejido y la mariposa pastel simétrica en el centro del pecho.',
      tip: 'Hacé las alas superiores un poquito más grandes que las inferiores para un dibujo claro.',
      action: 'normal'
    },
    {
      title: 'Manga izquierda del bolero crema',
      instruction:
        'Trazá la parte izquierda del cárdigan abierto bajando por fuera del hombro, su solapa curva junto al pecho, las arrugas del codo y el puño acanalado.',
      tip: 'Mostrá una pizca del brazo blanco del maniquí asomando bajo la sisa caída.',
      action: 'normal'
    },
    {
      title: 'Manga derecha del bolero y botoncito',
      instruction:
        'Armá la manga derecha caída con sus pliegues tejidos suaves, el borde frontal con botoncito chiquito y el puño elástico antes de la muñeca.',
      tip: 'Las líneas curvas a lo largo del tejido acompañan la redondez de la manga.',
      action: 'normal'
    },
    {
      title: 'Manos C del maniquí',
      instruction:
        'Definí ambos puños con las muñecas blancas y dibujá las dos manos C abiertas hacia los costados con el trazo clásico Roblox.',
      tip: 'Compará la altura de las dos manos para mantener el balance de la pose.',
      action: 'normal'
    },
    {
      title: 'Cintura del jean y cadenita de perlas',
      instruction:
        'Bocetá el botón metálico, la bragueta, las presillas, los bolsillos delanteros y las dos tiras de perlitas redondas que cruzan y cuelgan sobre la cadera derecha.',
      tip: 'Dibujar cada perla pegadita y del mismo tamaño hace que el cinturón brille al instante.',
      action: 'normal'
    },
    {
      title: 'Pierna izquierda cargo y bolsillo lateral',
      instruction:
        'Trazá los pliegues amplios de la pierna izquierda del jean, el bolsillo lateral con solapa gruesa, las costuras dobles y la línea de doblez del ruedo.',
      tip: 'Alargá dos o tres arrugas diagonales desde la rodilla hacia el ruedo para darle peso al denim.',
      action: 'normal'
    },
    {
      title: 'Pierna derecha cargo y parche mariposa',
      instruction:
        'Completá la pierna derecha ancha con su bolsillo lateral con solapa, los pliegues internos junto a la entrepierna y la pequeña mariposa aplicada abajo.',
      tip: 'Incliná apenas la segunda mariposa para que parezca posada de forma natural.',
      action: 'normal'
    },
    {
      title: 'Plataforma izquierda con cordones',
      instruction:
        'Dibujá la puntera y la suela gruesa con relieve de la zapatilla izquierda asomando bajo el botamanga del jean.',
      tip: 'Dividí la plataforma en ondas suaves para separar la parte crema de la base lavanda.',
      action: 'normal'
    },
    {
      title: 'Plataforma derecha y sombra del piso',
      instruction:
        'Terminá el boceto con la zapatilla derecha plataforma de frente, sus cordones y franjas de suela, junto con el borde suave de la sombra en el suelo.',
      tip: 'Chequeá que las dos suelas tengan la misma altura para apoyar bien pareja.',
      action: 'normal'
    },
    {
      title: 'Entintado de la cabeza del maniquí',
      instruction:
        'Pasá microfibra negra por el perímetro de la cabeza cuidando un pulso continuo y delicado en la curva del mentón.',
      tip: 'Mantené una presión liviana en las esquinas redondeadas.',
      action: 'firme'
    },
    {
      title: 'Entintado del top y mariposa central',
      instruction:
        'Repasá el cuello, el escote, la mariposa central con sus antenitas finas y las rayitas suaves del top acanalado sin empastar los detalles.',
      tip: 'Donde la tela baja hacia la cintura dejá un trazo firme para resaltar el contraste.',
      action: 'firme'
    },
    {
      title: 'Entintado del bolero y ambas manos',
      instruction:
        'Entintá las dos mangas caídas del cárdigan crema, sus solapas abiertas, los puños acanalados y las siluetas limpias de las manos C.',
      tip: 'Dejá que el bolero pase por delante de la cadera en la esquina donde se superponen.',
      action: 'firme'
    },
    {
      title: 'Entintado de la manga derecha abierta',
      instruction:
        'Completá el contorno preciso de la manga derecha, la sisa donde asoma el brazo blanco, el pequeño botón y el cierre de la muñeca derecha.',
      tip: 'Evitá apretar demasiado en las arrugas internas de la manga.',
      action: 'firme'
    },
    {
      title: 'Entintado de cintura y cadena de perlas',
      instruction:
        'Repasá la pretina del jean, el botón, las presillas y cada una de las perlitas redondas del cinturón dejando un aire limpio entre las curvas.',
      tip: 'Trabajá despacio en las perlitas para que todas mantengan un tamaño armónico.',
      action: 'firme'
    },
    {
      title: 'Entintado de pierna y zapatilla izquierda',
      instruction:
        'Entintá los pliegues amplios de la pierna izquierda, la solapa del bolsillo cargo, el ruedo doble y la plataforma izquierda con su suela gruesa.',
      tip: 'Asegurate de que el ruedo monte ligeramente sobre la zapatilla.',
      action: 'firme'
    },
    {
      title: 'Entintado de pierna y zapatilla derecha',
      instruction:
        'Cerrá la tinta con la pierna derecha completa, su bolsillo lateral, la mariposa chiquita de abajo y la zapatilla derecha plataforma.',
      tip: 'Hacé las líneas de los pliegues internos algo más finas que el contorno exterior.',
      action: 'firme'
    },
    {
      title: 'Limpieza de guías y trazos de lápiz',
      instruction:
        'Borrá suavemente con la goma blanca todas las guías celestes y el grafito residual hasta dejar el conjunto Y2K nítido en tinta limpia.',
      tip: 'Cuidá la zona de la cadena de perlas para no arrugar el papel.',
      action: 'goma'
    },
    {
      title: 'Sombreado de cabeza, cintura y manos',
      instruction:
        'Sombreá con gris frío suave el borde de la cabeza, el cuello, la franja descubierta de la cintura y la parte interna de las manos C.',
      tip: 'Esos toques tenues separan al toque la piel blanca del maniquí de la ropa crema.',
      action: 'color'
    },
    {
      title: 'Top lavanda y mariposa pastel',
      instruction:
        'Pintá el top acanalado en lavanda pastel respetando el borde crema del cuello y rellená las alas de la mariposa en celeste cielo y rosa bebé.',
      tip: 'Dejá una rayita de luz en el medio del pecho para realzar la forma del torso.',
      action: 'color'
    },
    {
      title: 'Bolero crema con textura cálida',
      instruction:
        'Coloreá ambas mangas del cárdigan en crema cálido reforzando el tono beige suave bajo los pliegues, en los puños y en el doblez de la sisa.',
      tip: 'Seguir la dirección de los canales del tejido hace que se vea súper mullido.',
      action: 'color'
    },
    {
      title: 'Pierna izquierda denim y perlas rosas',
      instruction:
        'Pintá la mitad izquierda del pantalón en denim celeste claro marcando sombras suaves bajo el bolsillo cargo y en la entrepierna, y tocá las perlas en rosa nacarado.',
      tip: 'Los trazos en diagonal acompañan muy bien la caída floja del jean lavado.',
      action: 'color'
    },
    {
      title: 'Pierna derecha denim y mariposa chica',
      instruction:
        'Rellená la pierna derecha con el mismo denim celeste lavado, sombreá la solapa del bolsillo lateral y pintá la mariposa de abajo en rosa y celeste.',
      tip: 'Dejá el frente del muslo un poquito más luminoso para simular el desgaste del jean.',
      action: 'color'
    },
    {
      title: 'Plataformas lavanda y sombra del piso',
      instruction:
        'Pintá ambas zapatillas en crema y lavanda con la suela inferior violeta pastel, y rematá el piso con una sombra horizontal de grafito muy parejo.',
      tip: 'La repetición del lavanda arriba y abajo ata visualmente todo el outfit Y2K.',
      action: 'color'
    }
  ],
  strokes: []
};
