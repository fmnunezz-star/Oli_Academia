import type { DrawingLesson } from '../../types';

const ROBLOX_BOY_MATERIALS = [
  'Lápiz celeste o HB suave',
  'Lápiz 2B y goma blanca',
  'Microfibra o marcador negro fino',
  'Lápices o marcadores de colores'
];

const SLUG = 'chico-invierno-gorro-bufanda';

/** Lección B7f: Chico de Invierno con Bufanda (30 micro-pasos) */
export const B7F_LESSON: DrawingLesson = {
  id: 'roblox-chico-invierno-gorro-bufanda',
  code: 'B7f',
  levelId: 'nivel-roblox-chicos',
  order: 65,
  title: 'Chico de Invierno con Bufanda',
  subtitle: 'Avatar masculino Roblox abrigado con gorro de pompón, bufanda a rayas, campera puffer y botas peludas',
  emoji: '🧣',
  category: 'roblox-chicos',
  difficulty: 'Base',
  durationMinutes: 22,
  materials: ROBLOX_BOY_MATERIALS,
  coverImage: `./images/dibujo/roblox/${SLUG}-paso-30.webp`,
  stepImages: Array.from({ length: 30 }, (_, i) => `./images/dibujo/roblox/${SLUG}-paso-${i + 1}.webp`),
  steps: [
    {
      title: 'Bloque base de la cabeza',
      instruction:
        'Dibujá con lápiz celeste un rectángulo ancho de puntas suaves en el centro alto para ubicar la carita abrigada dejando bastante lugar para el pompón del gorro.',
      tip: 'Apoyar el gorro bastante arriba te da espacio cómodo para la bufanda mullida.',
      action: 'suave'
    },
    {
      title: 'Eje vertical y arco del flequillo',
      instruction:
        'Trazá la vertical central sobre la cabeza y añadí una elipse chata arriba de los ojos para planificar el flequillo castaño que asoma del gorro.',
      tip: 'Este flequillo suave evita que el gorro parezca apoyado directo sobre la piel.',
      action: 'suave'
    },
    {
      title: 'Gorro tejido, borde y pompón',
      instruction:
        'Envolvé la coronilla con una cúpula ovalada para el gorro, sumá un rectángulo curvo al frente para el doblez y coroná arriba con un círculo para el pompón.',
      tip: 'Incliná el pompón unos pocos milímetros hacia la derecha para darle frescura.',
      action: 'suave'
    },
    {
      title: 'Bufanda, campera puffer y brazos',
      instruction:
        'Rodeá el cuello con un óvalo ancho para la bufanda, bajá la caja acolchada de la campera y sacá dos cápsulas ligeramente abiertas para los brazos.',
      tip: 'La campera puffer es un poco más globosa en los costados que un buzo liso.',
      action: 'suave'
    },
    {
      title: 'Piernas rectas del pantalón',
      instruction:
        'Trazá dos trapecios gruesos casi paralelos debajo de la campera para plantear las piernas cómodas de invierno.',
      tip: 'Separá un poquito los tobillos para dejar lugar a las botas forradas.',
      action: 'suave'
    },
    {
      title: 'Botas con piel y elipse base',
      instruction:
        'Cerrá la base con dos óvalos grandes para las botas de nieve y dibujá la elipse suave de sombra por debajo de ambas suelas.',
      tip: 'Apoyá la bota derecha un poquitito más abajo para equilibrar la vista frontal en 3/4.',
      action: 'suave'
    },
    {
      title: 'Ojos cálidos y sonrisa invernal',
      instruction:
        'Con grafito definí las mejillas suaves, dos ojos grandes redondos con doble brillo claro, cejas livianas y una sonrisa cortita saliendo sobre la bufanda.',
      tip: 'Mantener las pupilas apenas asomando bajo el flequillo le da un aire muy tierno.',
      action: 'normal'
    },
    {
      title: 'Flequillo castaño despeinado',
      instruction:
        'Dibujá mechones cortos hacia el frente y pequeñas puntas asomando a ambos costados debajo del borde tejido del gorro.',
      tip: 'Mezclar puntas anchas y finas logra el efecto esponjoso del pelo debajo del abrigo.',
      action: 'normal'
    },
    {
      title: 'Trama del gorro y pompón peludito',
      instruction:
        'Trazá el borde rugoso del pompón redondo, las trenzas en forma de corazón sobre la copa celeste y las rayitas verticales del doblez crema.',
      tip: 'Hacé el contorno del pompón con curvas chiquitas cortadas para que se vea suave.',
      action: 'normal'
    },
    {
      title: 'Bufanda rayada con flecos',
      instruction:
        'Armá la vuelta acolchada de la bufanda alrededor del cuello y las dos tiras delanteras cruzadas con franjas alternadas y flecos finitos abajo.',
      tip: 'Dejá que la tira izquierda caiga un poco más larga que la derecha para más naturalidad.',
      action: 'normal'
    },
    {
      title: 'Cuerpo acolchado de la campera',
      instruction:
        'Dibujá las costuras horizontales suaves que marcan el relleno puffer, los dos bolsillos diagonales, el cierre central con deslizador y el borde del suéter abajo.',
      tip: 'Curvar apenas las costuras acolchadas hace que el pecho se sienta realmente mullido.',
      action: 'normal'
    },
    {
      title: 'Brazo izquierdo y manopla crema',
      instruction:
        'Bocetá la manga izquierda inflada con sus divisiones horizontales, el puño acanalado en la muñeca y la manopla redondeada con pulgar hacia adentro.',
      tip: 'Hacer la manopla tipo mitón acolchado refuerza enseguida la temática de frío.',
      action: 'normal'
    },
    {
      title: 'Brazo derecho y manopla opuesta',
      instruction:
        'Completá la manga derecha igual de globosa con sus franjas de costura, el puño tejido y la segunda manopla apuntando suavemente hacia afuera.',
      tip: 'Verificá que las dos manos queden casi a la misma altura a los lados.',
      action: 'normal'
    },
    {
      title: 'Pierna izquierda del pantalón',
      instruction:
        'Trazá el borde recto del pantalón crema izquierdo, el bolsillo superior sutil y el quiebre horizontal suave a la altura de la rodilla.',
      tip: 'Al ser tela gruesa de invierno, pocos pliegues bastan para leer el volumen.',
      action: 'normal'
    },
    {
      title: 'Pierna derecha del pantalón',
      instruction:
        'Definí la pierna derecha con el cierre central, bolsillo lateral, marca de rodilla y el botamanga apoyando justo sobre la piel de la bota.',
      tip: 'Alineá los dos quiebres de rodilla para mantener la simetría Roblox.',
      action: 'normal'
    },
    {
      title: 'Botas peludas de nieve',
      instruction:
        'Cerrá la base con los dos bordes mullidos de borreguito en forma de nubecita y las botas redondeadas de suela gruesa marrón.',
      tip: 'Dibujar el contorno del borreguito con curvitas desparejas lo hace ver bien esponjoso.',
      action: 'normal'
    },
    {
      title: 'Entintado del rostro tierno',
      instruction:
        'Con microfibra negra pasá en limpio el borde de las mejillas, las pestañas superiores gruesas, los iris brillantes y la sonrisita invernal.',
      tip: 'Reservá las mejillas sin línea negra para sumar un rubor de frío bien suave.',
      action: 'firme'
    },
    {
      title: 'Entintado de pelo y gorro tejido',
      instruction:
        'Entintá los mechones despeinados, las rayas del doblez, el trenzado sutil de la copa y el contorno mullido del pompón.',
      tip: 'No aprietes fuerte en las líneas internas del tejido para que no recarguen el gorro.',
      action: 'firme'
    },
    {
      title: 'Entintado de bufanda y flecos',
      instruction:
        'Remarcá las vueltas de la bufanda, las divisiones suaves entre las rayas y cada flequito inferior con trazos cortos separados.',
      tip: 'Interrumpí el cierre de la campera justo detrás de las dos tiras de la bufanda.',
      action: 'firme'
    },
    {
      title: 'Entintado de la campera y manoplas',
      instruction:
        'Pasá en limpio las curvas acolchadas de las mangas y el pecho, el cierre con su tirador chiquito, los bolsillos y ambas manoplas crema.',
      tip: 'Los arcos suaves en el borde de cada gajo le dan volumen real a la campera puffer.',
      action: 'firme'
    },
    {
      title: 'Entintado del pantalón invernal',
      instruction:
        'Entintá las piernas rectas, el tiro central, los bolsillos diagonales y las arrugas sutiles de las rodillas hasta tocar el borreguito.',
      tip: 'Usá pulso limpio y parejo para mantener la estructura firme Roblox.',
      action: 'firme'
    },
    {
      title: 'Entintado de la bota izquierda',
      instruction:
        'Definí en tinta el borde esponjoso de piel de la bota izquierda, la puntera ancha y la suela gruesa apoyada en el suelo.',
      tip: 'Cerrá la base con una curva muy suave para que apoye firme.',
      action: 'firme'
    },
    {
      title: 'Entintado final de la bota derecha',
      instruction:
        'Repasá el borreguito derecho, el cuerpo redondeado de la bota y la suela paralela antes de preparar la goma blanca.',
      tip: 'Asegurate de que ambos puños de borreguito tengan la misma suavidad.',
      action: 'firme'
    },
    {
      title: 'Limpieza de guías celestes',
      instruction:
        'Borrá suavemente todas las líneas guía y el grafito restante con la goma blanca hasta dejar la tinta impecable sobre el papel crema.',
      tip: 'Limpiá bien las zonas claras del gorro y las manoplas para que brillen al colorear.',
      action: 'goma'
    },
    {
      title: 'Rostro cálido y rubor de frío',
      instruction:
        'Pintá la cara en durazno pastel, marcá el rubor rosado un poco más intenso en ambas mejillas y coloreá los iris en castaño dulce respetando los brillos.',
      tip: 'Un rubor apenas más notorio transmite enseguida la sensación de tarde fresca.',
      action: 'color'
    },
    {
      title: 'Pelo cacao y gorro celeste',
      instruction:
        'Rellená el flequillo en marrón cacao suave con luces cálidas y combiná celeste polvo con crema en el pompón, la banda trenzada y el doblez del gorro.',
      tip: 'Dejar el pompón mayormente crema lo vuelve súper luminoso arriba de todo.',
      action: 'color'
    },
    {
      title: 'Bufanda rayada celeste y crema',
      instruction:
        'Alterná franjas celeste pastel y crema a lo largo de la vuelta del cuello y las dos tiras delanteras, sombreando suavemente el pliegue cruzado y los flecos.',
      tip: 'Oscurecé apenas debajo del mentón para despegar la cabeza de la bufanda.',
      action: 'color'
    },
    {
      title: 'Campera puffer y manoplas crema',
      instruction:
        'Coloreá cada gajo de la campera en azul pizarra pastel dejando el centro de cada almohadilla más claro, el suéter interior y las manoplas en crema cálido.',
      tip: 'Sombrear los bordes de cada línea acolchada da un efecto inflado genial.',
      action: 'color'
    },
    {
      title: 'Pantalones avena claro',
      instruction:
        'Pintá ambas piernas en tono avena claro con trazos suaves parejos, reforzando la sombra debajo de la campera, en la entrepierna y junto a las rodillas.',
      tip: 'Esos neutros claros armonizan precioso con el celeste frío del abrigo.',
      action: 'color'
    },
    {
      title: 'Botas cacao, borreguito y sombra',
      instruction:
        'Dejá los bordes de borreguito en crema suave, pintá las botas en marrón cacao degradado con suela más oscura y terminá la sombra del suelo en grafito horizontal.',
      tip: 'Ese contraste tierra en los pies cierra todo el conjunto de invierno con calidez.',
      action: 'color'
    }
  ],
  strokes: []
};
