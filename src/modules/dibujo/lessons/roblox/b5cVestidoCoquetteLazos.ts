import type { DrawingLesson } from '../../types';

const ROBLOX_OUTFIT_MATERIALS = [
  'Lápiz celeste o HB suave',
  'Lápiz 2B y goma blanca',
  'Microfibra o marcador negro fino',
  'Lápices o marcadores de colores'
];

const SLUG = 'outfit-vestido-coquette-lazos';

/** Lección B5c: Vestido Coquette con Lazos (30 micro-pasos) */
export const B5C_LESSON: DrawingLesson = {
  id: `roblox-${SLUG}`,
  code: 'B5c',
  levelId: 'nivel-roblox-ropa',
  order: 42,
  title: 'Vestido Coquette con Lazos',
  subtitle: 'Vestido rosa rubor con escote de encaje, mangas abullonadas, corsé con cintas, moños de raso y doble volado',
  emoji: '🎀',
  category: 'roblox-ropa',
  difficulty: 'Intermedio',
  durationMinutes: 24,
  materials: ROBLOX_OUTFIT_MATERIALS,
  coverImage: `./images/dibujo/roblox/${SLUG}-paso-30.webp`,
  stepImages: Array.from({ length: 30 }, (_, i) => `./images/dibujo/roblox/${SLUG}-paso-${i + 1}.webp`),
  steps: [
    {
      title: 'Cabeza del maniquí y línea media',
      instruction:
        'Dibujá con lápiz celeste suave el bloque redondeado de la cabeza sin rostro, su arco superior y la línea de eje vertical que baja hasta la cintura del vestido.',
      tip: 'El eje te guía para que el corsé cruzado y el moño grande de la cintura queden bien alineados.',
      action: 'suave'
    },
    {
      title: 'Corsé del torso y mangas globo',
      instruction:
        'Armá un trapecio angosto para el corpiño ajustado y colocá un círculo a cada lado en los hombros para proyectar el volumen de las mangas abullonadas cortas.',
      tip: 'Las mangas redonditas arriba equilibran visualmente el vuelo amplio de la falda.',
      action: 'suave'
    },
    {
      title: 'Reserva del moño y falda acampanada',
      instruction:
        'Ubicá un rectángulo redondeado punteado en la cintura para el moño principal y abrí un gran trapecio curvo hacia abajo para toda la falda de dos volados.',
      tip: 'Exagerar apenas el ancho de la falda logra al toque el estilo romántico coquette.',
      action: 'suave'
    },
    {
      title: 'Brazos descubiertos y manos C',
      instruction:
        'Desde debajo de las mangas globo sacá dos cápsulas delgadas para los antebrazos blancos del maniquí y rematá cada una con un círculo para las manos C.',
      tip: 'Dejar los antebrazos desnudos destaca las cintas de las mangas cortas.',
      action: 'suave'
    },
    {
      title: 'Bloques de piernas y encaje bajo',
      instruction:
        'Prolongá las dos piernas cuadradas típicas de Roblox debajo del vestido dejando espacio abajo para las medias con puntilla.',
      tip: 'Conservá el quiebre sutil de las rodillas aunque el borde del vestido tape los muslos.',
      action: 'suave'
    },
    {
      title: 'Chatitas rosas y elipse del suelo',
      instruction:
        'Cerrá las piernas con dos cajas redondeadas para las bailarinas con tira y rodeá ambos pies con la elipse punteada de sombra en el piso.',
      tip: 'Chequeá que el espacio blanco entre los dos zapatos no quede ni muy pegado ni muy abierto.',
      action: 'suave'
    },
    {
      title: 'Contorno suave de la cabeza',
      instruction:
        'Con grafito definí todo el borde liso de la cabeza redondeada del maniquí, limpiando cualquier duda de las guías iniciales.',
      tip: 'Un trazo suave sin recargar el contorno mantiene la estética delicada del conjunto.',
      action: 'normal'
    },
    {
      title: 'Escote cuadrado y cintas del corsé',
      instruction:
        'Dibujá el cuello corto, el escote cuadrado con puntilla ondulada crema y las cintas finitas cruzadas en zigzag bajando por el centro del corpiño.',
      tip: 'Dejá una luz pequeñita entre cada cruce para que parezca un cordón de raso verdadero.',
      action: 'normal'
    },
    {
      title: 'Mangas abullonadas con moñitos',
      instruction:
        'Construí los pliegues hinchados de las dos mangas cortas, sus puños fruncidos y el moñito diminuto atado en el costado exterior de cada manga.',
      tip: 'Apuntá las colas de ambos moñitos hacia afuera para acompañar el movimiento de los brazos.',
      action: 'normal'
    },
    {
      title: 'Moño grande en la cintura',
      instruction:
        'Bocetá el moño protagonista en la cintura con una banda lisa alrededor, dos lazos inflados simétricos, nudo central y cintas que caen en punta.',
      tip: 'Marcá un par de rayitas internas saliendo del nudo para sugerir la tensión del raso.',
      action: 'normal'
    },
    {
      title: 'Doble volado con encaje y moñitos',
      instruction:
        'Abrí la falda con pliegues suaves, dibujá el segundo volante superpuesto con puntilla ondulada en los dos bordes y ubicá los dos moñitos laterales al frente.',
      tip: 'Hacé ondas cortas y repetidas en el encaje para que se lea tierno sin volverse confuso.',
      action: 'normal'
    },
    {
      title: 'Antebrazo y mano izquierda',
      instruction:
        'Trazá el brazo izquierdo liso del maniquí con la línea de articulación del codo, la muñeca fina y la mano C saliendo apenas por fuera del volado.',
      tip: 'Dejá el volado rosado por delante del borde de la mano si se tocan en ese punto.',
      action: 'normal'
    },
    {
      title: 'Antebrazo y mano derecha',
      instruction:
        'Completá el brazo derecho articulado en ángulo suave con su anilla de muñeca y la mano C abierta en perspectiva frontal.',
      tip: 'Respetar el brillo limpio del brazo blanco contrasta precioso con el vestido pastel.',
      action: 'normal'
    },
    {
      title: 'Bloques de piernas y rodillas',
      instruction:
        'Definí las aristas externas e internas de las dos piernas blancas junto con el corte horizontal de ambas rodillas debajo del borde del vestido.',
      tip: 'Dibujar apenas la cara lateral derecha da sensación de bloque sólido en 3D.',
      action: 'normal'
    },
    {
      title: 'Medias de encaje y bailarina izquierda',
      instruction:
        'Trazá la media izquierda con puntilla rizada arriba y textura acanalada suave, más la bailarina rosa redondeada con su tira y hebilla delicada.',
      tip: 'Hacé los voladitos de la media un poco más chiquitos que los del ruedo principal.',
      action: 'normal'
    },
    {
      title: 'Media de encaje y bailarina derecha',
      instruction:
        'Cerrá el boceto con la media derecha con puntilla, la segunda chatita rosa con correa sobre el empeine y el contorno suave de la sombra del piso.',
      tip: 'Asegurate de que ambas puntillas queden a la altura justa debajo de las rodillas.',
      action: 'normal'
    },
    {
      title: 'Entintado de cabeza lisa',
      instruction:
        'Con microfibra negra pasá en limpio el contorno completo de la cabeza redondeada cuidando las curvas de las mejillas y la base.',
      tip: 'Usá un trazo parejo para no romper la delicadeza de la ilustración.',
      action: 'firme'
    },
    {
      title: 'Entintado de corpiño y mangas',
      instruction:
        'Repasá el cuello, el escote de puntilla, el cordón cruzado del corsé, las mangas globo y los dos moñitos laterales usando la punta más liviana.',
      tip: 'En las puntillas conviene ir despacio con ondas seguidas y cortitas.',
      action: 'firme'
    },
    {
      title: 'Entintado de moño y falda de volados',
      instruction:
        'Entintá el moño central de la cintura, los pliegues abiertos de la falda, los dos moños frontales y el doble borde de encaje ondulado.',
      tip: 'Dejá que los trazos internos de los pliegues se afinen hacia arriba para dar soltura.',
      action: 'firme'
    },
    {
      title: 'Entintado de brazo y mano izquierda',
      instruction:
        'Definí los bordes del antebrazo izquierdo, la marca fina del codo, la muñeca y la mano C limpia.',
      tip: 'Frená la tinta justo donde la mano toca el encaje para respetar la superposición.',
      action: 'firme'
    },
    {
      title: 'Entintado de brazo y mano derecha',
      instruction:
        'Pasá en limpio el antebrazo derecho, su articulación, la anilla de muñeca y la silueta clara de la mano C derecha.',
      tip: 'Mantené el grosor un poco más fino en las líneas internas de la muñeca.',
      action: 'firme'
    },
    {
      title: 'Entintado de pierna y chatita izquierda',
      instruction:
        'Remarcá la pierna izquierda, la puntilla y el acanalado de la media, la correa fina y la puntera curva de la bailarina izquierda.',
      tip: 'Dejá un espacio limpio entre la tira y la base de la chatita para destacar la media blanca.',
      action: 'firme'
    },
    {
      title: 'Entintado de pierna y chatita derecha',
      instruction:
        'Terminá el entintado con la pierna derecha completa, la media derecha con puntilla y la bailarina rosa derecha apoyada pareja.',
      tip: 'Asegurate de cerrar bien la suela inferior en ambos zapatos.',
      action: 'firme'
    },
    {
      title: 'Limpieza de líneas auxiliares',
      instruction:
        'Con la goma blanca borrá todas las guías celestes y los restos de grafito hasta que el vestido coquette quede listo para recibir los pasteles.',
      tip: 'En las zonas de encaje borrá suavecito en una sola dirección para no doblar la hoja.',
      action: 'goma'
    },
    {
      title: 'Sombreado sutil de cabeza y brazos',
      instruction:
        'Aplicá un gris lavanda muy tenue en el costado de la cabeza, bajo el cuello y en las caras sombreadas de los dos antebrazos y manos C.',
      tip: 'Dejar mucha luz blanca en el maniquí hace resaltar los tonos rosados de la ropa.',
      action: 'color'
    },
    {
      title: 'Corpiño, mangas y puntilla crema',
      instruction:
        'Pintá el cuerpo del vestido y las mangas globo en rosa rubor pastel, conservando el encaje y el cordón cruzado en crema suave con apenas una sombra cálida.',
      tip: 'Reforzá un toque el rosa bajo el escote y en los costados del torso.',
      action: 'color'
    },
    {
      title: 'Moños y volados rosa pastel',
      instruction:
        'Coloreá la falda de dos pisos en rosa suave sombreando el interior de cada pliegue y destacá el moño de la cintura y los dos moñitos frontales con un rosa apenas más cálido.',
      tip: 'Dejá el centro de los lazos más clarito para simular el brillo sedoso de la cinta.',
      action: 'color'
    },
    {
      title: 'Piernas blancas y medias con puntilla',
      instruction:
        'Marcá los biseles de las piernas blancas en gris frío suave y pintá las medias en crema muy claro con rayitas verticales delicadas bajo el encaje.',
      tip: 'Respetá la luz del papel en los bordes rizados de la puntilla.',
      action: 'color'
    },
    {
      title: 'Bailarina izquierda rosa rubor',
      instruction:
        'Rellená la chatita izquierda con rosa rubor pastel, dejá el empeine blanco a la vista y reforzá suavemente la sombra en la punta y alrededor de la tira.',
      tip: 'Un toque de rosa apenas más intenso cerca de la suela redondea enseguida el calzado.',
      action: 'color'
    },
    {
      title: 'Bailarina derecha, sombra y detalles',
      instruction:
        'Pintá la chatita derecha igual que la izquierda, sumá el óvalo gris horizontal debajo de ambos pies y repasá el contraste suave entre los moños y el encaje crema.',
      tip: 'La sombra bien difuminada termina de enmarcar el vestido sobre el papel.',
      action: 'color'
    }
  ],
  strokes: []
};
