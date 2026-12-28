import type { DrawingLesson } from '../../types';

const ROBLOX_AVATAR_MATERIALS = [
  'Lápiz celeste o HB suave',
  'Lápiz 2B y goma blanca',
  'Microfibra o marcador negro fino',
  'Lápices o marcadores de colores'
];

const SLUG = 'hada-pastel-estrellas';

/** Lección B2e: Hada Pastel de Estrellas (promovida desde B2-5 · 30 micro-pasos) */
export const B2E_LESSON: DrawingLesson = {
  id: 'roblox-hada-pastel-estrellas',
  code: 'B2e',
  levelId: 'nivel-roblox-avatares',
  order: 15,
  title: 'Hada Pastel de Estrellas',
  subtitle: 'Avatar mágico con alas tornasoladas, melena lavanda con mariposas, vestido escalonado y estrellas doradas',
  emoji: '🧚',
  category: 'roblox-avatares',
  difficulty: 'Avanzado',
  durationMinutes: 28,
  materials: ROBLOX_AVATAR_MATERIALS,
  coverImage: `./images/dibujo/roblox/${SLUG}-paso-30.webp`,
  stepImages: Array.from({ length: 30 }, (_, i) => `./images/dibujo/roblox/${SLUG}-paso-${i + 1}.webp`),
  steps: [
    {
      title: 'Óvalo de la cabeza y eje de simetría',
      instruction:
        'Con lápiz celeste suave trazá el eje vertical justo en el centro y dibujá arriba un óvalo ancho redondeado para la cabeza de nuestra hada Roblox.',
      tip: 'Dejá bastante espacio libre a derecha e izquierda porque las alas se abren mucho hacia los costados.',
      action: 'suave'
    },
    {
      title: 'Cruz facial, ojos y línea de hombros',
      instruction:
        'Marcá la línea horizontal de los ojos por la mitad del óvalo, situá dos círculos grandes separados, la guía de la sonrisa y una recta pareja para los hombros.',
      tip: 'Una pose frontal simétrica funciona genial para lucir los detalles de fantasía de este vestido.',
      action: 'suave'
    },
    {
      title: 'Corset, falda en campana y piso',
      instruction:
        'Planteá debajo un trapecio corto para el corset del vestido, un abanico amplio con forma de campana para la falda en capas y una elipse horizontal en el suelo.',
      tip: 'Asegurate de que el eje vertical parta el vestido exactamente a la mitad.',
      action: 'suave'
    },
    {
      title: 'Brazos alzados en gesto mágico',
      instruction:
        'Sacá ambos brazos en diagonal hacia arriba formando una V abierta y ubicá dos círculos abiertos para las manos C orientadas hacia el cielo.',
      tip: 'Esta pose abierta llena la hoja de alegría y deja ver las alas detrás de cada brazo.',
      action: 'suave'
    },
    {
      title: 'Piernas Roblox y calzado de bailarina',
      instruction:
        'Bajá dos prismas sólidos firmes desde la falda, marcá el sector medio para los calentadores mullidos y cerrá abajo con dos bloques redondeados para las zapatillas.',
      tip: 'Separá un poquito ambos pies para que la postura tenga un apoyo equilibrado y firme.',
      action: 'suave'
    },
    {
      title: 'Silueta de alas gigantes y melena lavanda',
      instruction:
        'Detrás de los hombros dibujá las dos alas superiores en forma de pétalo largo hacia arriba, dos alas inferiores más cortas con gotita y el arco esponjoso del pelo largo.',
      tip: 'Chequeá que las puntas de ambas alas superiores alcancen la misma altura a ambos lados del papel.',
      action: 'suave'
    },
    {
      title: 'Contorno facial y ojos violeta',
      instruction:
        'Con grafito definí las mejillas redondeadas y dibujá dos ojos bien grandes y dulces con pestañas tupidas arriba, iris redondos y doble reflejo brillante.',
      tip: 'Separar bien los brillos dentro de los iris les da un efecto mágico de cristal.',
      action: 'normal'
    },
    {
      title: 'Cejas finitas, rubor y sonrisa serena',
      instruction:
        'Agregá cejas curvas muy delicadas sobre cada ojo, suavizá dos zonas de rubor bajo las pestañas y trazá una curvita chiquita y tranquila para la sonrisa.',
      tip: 'Una sonrisa cerrada y sutil equilibra toda la fantasía de las alas y las estrellas.',
      action: 'normal'
    },
    {
      title: 'Flequillo partido y ondas laterales',
      instruction:
        'Trazá el cabello partido al centro con dos mechones mullidos abriéndose hacia los costados y curvas fluidas en S que rodean el rostro y rozan las mejillas.',
      tip: 'Hacé que los mechones que caen junto a los ojos formen arcos suaves que abran la mirada.',
      action: 'normal'
    },
    {
      title: 'Melena larga rizada sobre las alas',
      instruction:
        'Completá los rizos lavanda abundantes que descienden hasta la cintura abriéndose en puntas ondeadas delante de las alas y detrás de los brazos alzados.',
      tip: 'Alterná ondas pegadas a los hombros con puntitas rebeldes hacia afuera para lograr sensación etérea.',
      action: 'normal'
    },
    {
      title: 'Vincha floral y mariposas pastel',
      instruction:
        'Posá la vincha fina arriba de la frente llena de florecitas diminutas y distribuí cinco maripositas pequeñas descansando sobre la parte alta y las ondas del pelo.',
      tip: 'Incliná cada mariposa en un ángulo distinto para que parezcan haberse posado solas.',
      action: 'normal'
    },
    {
      title: 'Manos C y brazos con voladitos',
      instruction:
        'Detallá las dos manos C alzadas con su borde interno en volumen, los brazos lisos con sus puños de muñeca y las tiritas y voladitos caídos sobre los hombros.',
      tip: 'El detalle de la unión de muñeca recta mantiene el espíritu Roblox aunque el traje sea de cuento.',
      action: 'normal'
    },
    {
      title: 'Corset de estrellas y moñito central',
      instruction:
        'Dibujá el escote rizado en dos capas con un moño delicado en el pecho, las costuras verticales del corset y las estrellitas chiquitas bajando hacia la cintura.',
      tip: 'Dejá las líneas del corset apenas curvas siguiendo el volumen redondeado del torso.',
      action: 'normal'
    },
    {
      title: 'Falda en capas, moños y guirnaldas',
      instruction:
        'Armá las tres capas escalonadas de tul con bordes festoneados, sumá dos moñitos laterales y colgá delicadas cadenas de estrellitas doradas cruzando sobre la cadera.',
      tip: 'Trazá primero la curva de cada capa de abajo hacia arriba para calcular mejor las ondas del encaje.',
      action: 'normal'
    },
    {
      title: 'Alas de hada con nervaduras suaves',
      instruction:
        'Definí el borde ondulado de las cuatro alas con puntitas tipo gota abajo y trazá nervaduras suaves curvadas que se abren desde la espalda hacia los bordes exteriores.',
      tip: 'Mantener las líneas internas muy finitas conserva la transparencia mágica de las alas.',
      action: 'normal'
    },
    {
      title: 'Calentadores, cintas de bailarina y piso',
      instruction:
        'Agregá los calentadores arrugados a media pierna, los zapatos redondeados con tiras cruzadas y moños laterales, y cerrá la base con la elipse de sombra del piso.',
      tip: 'Variar las arrugas horizontales de los calentadores los hace ver blanditos y cómodos.',
      action: 'normal'
    },
    {
      title: 'Entintado de ojos, sonrisa y rostro',
      instruction:
        'Con microfibra negra pasá en limpio las pestañas gruesas, los iris redondos, las cejas delicadas, la sonrisa tranquila y el contorno suave de las mejillas.',
      tip: 'Reservá el trazo más grueso únicamente para el arco superior de las pestañas.',
      action: 'firme'
    },
    {
      title: 'Entintado de ondas lavanda y flequillo',
      instruction:
        'Repasá en limpio la raya del medio, el flequillo esponjoso y todas las mechas largas en S afinando la presión al llegar a cada puntita exterior.',
      tip: 'Dejá pausas finitas donde el cabello toque las mariposas o la vincha para no empastar los adornos.',
      action: 'firme'
    },
    {
      title: 'Entintado de vincha, flores y mariposas',
      instruction:
        'Entintá los pétalos chiquitos de la vincha y las alas delicadas de cada mariposa usando la presión más liviana posible de la microfibra.',
      tip: 'Un solo trazo curvo por cada alita mantiene el dibujo limpio y aéreo.',
      action: 'firme'
    },
    {
      title: 'Entintado de alas mágicas',
      instruction:
        'Definí el contorno exterior de las cuatro alas con las gotitas inferiores y repasá solo suavemente los arcos principales de sus nervaduras internas.',
      tip: 'Si dejás algunas venas apenas insinuadas sin tinta pesada, después se funden mejor con el pastel tornasol.',
      action: 'firme'
    },
    {
      title: 'Entintado de brazos, manos y corset',
      instruction:
        'Pasá en limpio ambas manos C alzadas, las tiritas y voladitos de los hombros, el moño del pecho y las líneas curvas del corset con sus estrellas.',
      tip: 'Controlá los espacios finos dentro de cada estrella para que las cinco puntas se lean bien.',
      action: 'firme'
    },
    {
      title: 'Entintado de falda en capas y guirnaldas',
      instruction:
        'Remarcá con ritmo constante los bordes rizados de cada capa de tul, los dos moñitos laterales y las cadenas finitas de estrellas sobre las caderas.',
      tip: 'No hace falta hacer todos los festones iguales: pequeñas variaciones vuelven más real el movimiento de la tela.',
      action: 'firme'
    },
    {
      title: 'Entintado de piernas, calentadores y zapatos',
      instruction:
        'Entintá los bloques de las piernas, los pliegues mullidos de los calentadores y las zapatillas de bailarina con sus cintas cruzadas y moñitos al costado.',
      tip: 'Dejá que las cintas pasen por encima del borde de cada zapato con trazo limpio y firme.',
      action: 'firme'
    },
    {
      title: 'Borrado final de las líneas celestes',
      instruction:
        'Con la goma blanca limpiá todas las líneas celestes y el grafito residual hasta dejar toda la ilustración lista y clara para recibir los colores pastel.',
      tip: 'Revisá sobre todo las alas grandes para no dejar marcas de lápiz que ensucien los tonos translúcidos.',
      action: 'goma'
    },
    {
      title: 'Piel cálida, rubor y ojos violeta',
      instruction:
        'Pintá la piel clara de cara, hombros, manos y muslos, sumá rubor rosado en mejillas y coloreá los iris en lavanda y violeta profundo dejando blancos los reflejos.',
      tip: 'Sumar una curvita más clara abajo del iris crea al instante ese efecto de ojos cristalinos.',
      action: 'color'
    },
    {
      title: 'Melena lavanda con luces lila',
      instruction:
        'Coloreá todo el cabello en lavanda pastel dejando franjas más claras en la curva superior y oscureciendo apenas detrás de la cara y entre los rizos.',
      tip: 'Una pizca de celeste pálido en alguna sombra fría armoniza super bien con las alas.',
      action: 'color'
    },
    {
      title: 'Alas tornasoladas, flores y mariposas',
      instruction:
        'Fundí tonos pastel suaves de lavanda, celeste cielo, menta y amarillo manteca dentro de las cuatro alas, salpicando puntitos de luz, y pintá flores y mariposas de colores.',
      tip: 'Dejá centros casi blancos en cada ala para lograr la sensación transparente de tul iridiscente.',
      action: 'color'
    },
    {
      title: 'Corset crema y menta con estrellas',
      instruction:
        'Rellená la base del corset en crema cálido, el voladito del escote en menta pastel, los moños en lavanda y todas las estrellas y cadenitas en amarillo dorado suave.',
      tip: 'El amarillo manteca contrasta muy lindo con el lila sin perder la dulzura pastel del traje.',
      action: 'color'
    },
    {
      title: 'Falda escalonada, calentadores y calzado',
      instruction:
        'Alterná lavanda, crema suave y celeste menta en los volados de la falda, dejá los calentadores crema con sombras lilas y pintá las zapatillas con reflejo tornasol.',
      tip: 'Oscurecé apenas la parte interna debajo de cada volado para separar bien las tres capas del tutú.',
      action: 'color'
    },
    {
      title: 'Sombra en el piso y brillos finales',
      instruction:
        'Completá el óvalo del suelo con grafito suave debajo de las dos zapatillas y repasá los brillos suaves de las alas, la vincha y las estrellas del vestido.',
      tip: 'Una sombra sutil y uniforme hace flotar la delicadeza pastel de toda el hada sobre el papel.',
      action: 'color'
    }
  ],
  strokes: []
};
