import type { DrawingLesson } from '../../types';

const ANIME_MATERIALS = [
  'Lápiz celeste o HB suave',
  'Lápiz 2B y goma blanca',
  'Microfibra o marcador negro fino',
  'Lápices o marcadores de colores'
];

const SLUG = 'medio-recogido-lazo';

/** Lección A3j: Medio Recogido con Lazo (promovida desde A3-6 · 30 micro-pasos) */
export const A3J_LESSON: DrawingLesson = {
  id: 'anime-medio-recogido-lazo',
  code: 'A3j',
  levelId: 'nivel-anime-pelos',
  order: 54,
  title: 'Medio Recogido con Lazo',
  subtitle: 'Melena lavanda hasta los hombros con medio recogido y lazo satinado',
  emoji: '🎀',
  category: 'anime-pelos',
  difficulty: 'Base',
  durationMinutes: 20,
  materials: ANIME_MATERIALS,
  coverImage: `./images/dibujo/anime/${SLUG}-paso-30.webp`,
  stepImages: Array.from({ length: 30 }, (_, i) => `./images/dibujo/anime/${SLUG}-paso-${i + 1}.webp`),
  steps: [
    {
      title: 'Óvalo guía del cráneo',
      instruction:
        'Con lápiz celeste suave dibujá un óvalo vertical apenas inclinado en el centro de la hoja para ubicar el volumen principal de la cabeza.',
      tip: 'Apenas rozá el papel con la punta: así estas líneas guía se borran solas al final.',
      action: 'suave'
    },
    {
      title: 'Eje en tres cuartos y línea de ojos',
      instruction:
        'Trazá el eje vertical curvo levemente corrido hacia la izquierda para marcar el giro suave en tres cuartos y cruzalo con una línea horizontal para los ojos.',
      tip: 'Curvar un poquito el eje central le da volumen real a la carita en vez de dejarla plana.',
      action: 'suave'
    },
    {
      title: 'Círculos guía de ojos y cejas',
      instruction:
        'Apoyá dos óvalos parejos sobre la línea horizontal para encajar ambos ojos y sumá dos arcos livianos arriba para proyectar las cejas.',
      tip: 'Fijate que el ojo de la izquierda quede apenas más angosto por la leve perspectiva.',
      action: 'suave'
    },
    {
      title: 'Mandíbula dulce y oreja asomando',
      instruction:
        'Bajá las mejillas desde los costados hasta unirlas en un mentón redondeado sobre el eje y trazá una curvita chica a la derecha para la oreja.',
      tip: 'Mantené las mejillas bien llenitas y suaves para transmitir una expresión tierna y serena.',
      action: 'suave'
    },
    {
      title: 'Nariz, sonrisa y silueta de la melena',
      instruction:
        'Ubicá una rayita corta para la nariz, el arco de la sonrisa y rodeá todo el cráneo con un contorno amplio que marque el largo hasta los hombros.',
      tip: 'Dejá bastante aire entre el óvalo base y la línea exterior: una melena suelta siempre tiene movimiento y volumen.',
      action: 'suave'
    },
    {
      title: 'Cuello, hombros, cuellito y lazo guía',
      instruction:
        'Sumá las líneas del cuello, la caída de los hombros, las solapas redondeadas del cuellito y las formas simples del lazo grande arriba con sus dos cintas.',
      tip: '¡Genial, Oli! Ya tenés el esqueleto celeste completo para pasar al boceto limpio a lápiz.',
      action: 'suave'
    },
    {
      title: 'Contorno limpio de mejillas y mentón',
      instruction:
        'Con lápiz grafito dibujá en limpio el borde de las mejillas y el mentón sobre tu guía celeste, suavizando la curva hacia la oreja.',
      tip: 'Intentá resolver cada lado de la mandíbula en un trazo largo y relajado.',
      action: 'normal'
    },
    {
      title: 'Oreja y líneas suaves del cuello',
      instruction:
        'Bocetá el contorno exterior e interior de la oreja derecha junto con las dos líneas del cuello y una marca liviana de las clavículas.',
      tip: 'Dejá el cuello un poquito más angosto abajo para que se sienta delicado y proporcionado.',
      action: 'normal'
    },
    {
      title: 'Párpados y pestañas expresivas',
      instruction:
        'Definí ambos ojos remarcando las pestañas superiores gruesas con una puntita hacia afuera, el pliegue suave del párpado y la base del ojo.',
      tip: 'Apretá apenas un poco más el lápiz sobre el borde superior para resaltar enseguida la mirada.',
      action: 'normal'
    },
    {
      title: 'Iris, pupilas y chispas de luz',
      instruction:
        'Dibujá los dos iris grandes dentro de cada ojo, la forma interna de la pupila y los óvalos chiquitos donde después van a quedar los brillos blancos.',
      tip: 'Ubicá el brillo principal en el mismo rincón arriba en los dos ojos para que miren hacia el mismo lado.',
      action: 'normal'
    },
    {
      title: 'Cejas finas, naricita y sonrisa',
      instruction:
        'Trazá los arcos delgados de las cejas, la rayita mínima vertical de la nariz y la curva tranquila de la sonrisa centrada en el rostro.',
      tip: 'Los rasgos chiquitos bien ubicados son el secreto para que la cara se vea súper dulce.',
      action: 'normal'
    },
    {
      title: 'Flequillo liviano en mechones',
      instruction:
        'Bajá el flequillo sobre la frente formando mechones curvos con puntas variadas que rocen las cejas sin tapar por completo los ojos.',
      tip: 'Alterná mechones anchos con otros más finitos para que el pelo parezca natural y liviano.',
      action: 'normal'
    },
    {
      title: 'Mechones laterales y melena ondulada',
      instruction:
        'Encuadrá la carita con los mechones que caen por las mejillas y construí el resto de la melena con ondas sueltas que se abren hacia los hombros.',
      tip: 'Hacé que algunas puntitas giren hacia afuera y otras hacia adentro para ganar dinamismo.',
      action: 'normal'
    },
    {
      title: 'Coronilla y cabello recogido hacia atrás',
      instruction:
        'Completá el volumen redondo de la coronilla, el bultito del medio recogido detrás del lazo y las rayitas curvas que se peinan hacia el nudo.',
      tip: 'Todas esas líneas de tensión nacen alrededor del rostro y convergen hacia el lugar donde ata el moño.',
      action: 'normal'
    },
    {
      title: 'Lazo grande y cintas flotando',
      instruction:
        'Dibujá el nudo central, las dos orejas hinchadas del lazo con sus pliegues internos y las cintas satinadas con corte en pico a ambos lados.',
      tip: 'Darle un poquito de curva a cada borde hace que la cinta se vea liviana como movida por el viento.',
      action: 'normal'
    },
    {
      title: 'Cuellito redondeado y blusa',
      instruction:
        'Cerrá el boceto con las dos solapas redondas del cuellito tipo bebé, la caída de los hombros y las líneas simples de los pliegues en las mangas.',
      tip: '¡Mirá cuánto avanzaste! El boceto en grafito ya tiene toda la silueta lista para entintar.',
      action: 'normal'
    },
    {
      title: 'Entintado preciso de los ojos',
      instruction:
        'Con microfibra negra pasá en limpio las pestañas superiores, los pliegues del párpado, los iris redondos y los circulitos de brillo de ambos ojos.',
      tip: 'Girar un poquito la hoja te ayuda a lograr curvas más parejas en las pestañas.',
      action: 'firme'
    },
    {
      title: 'Entintado de cejas, nariz y boca',
      instruction:
        'Remarcá con trazo firme y liviano las cejas, la puntita de la nariz y la sonrisa cuidando de no engrosar demasiado estas líneas chiquitas.',
      tip: 'Si usás punta fina en el rostro, las pestañas siguen siendo las protagonistas de la mirada.',
      action: 'firme'
    },
    {
      title: 'Contorno firme del rostro, oreja y cuello',
      instruction:
        'Entintá el borde de la carita, el mentón, los detalles internos de la oreja y las dos curvas suaves del cuello hasta llegar al cuellito.',
      tip: 'Deslizá la mano de corrido para evitar cortecitos o temblores en la línea de la mejilla.',
      action: 'firme'
    },
    {
      title: 'Entintado fluido del flequillo',
      instruction:
        'Pasá a negro todos los mechones del flequillo acompañando la caída natural desde la parte alta hasta las puntas afiladas sobre las cejas.',
      tip: 'Aflojá apenas la presión al terminar cada punta para que el trazo salga más delicado.',
      action: 'firme'
    },
    {
      title: 'Entintado de la coronilla y la melena',
      instruction:
        'Entintá el contorno superior, las hebras que suben al recogido, los mechones que enmarcan el rostro y las ondas sueltas de la melena.',
      tip: 'Dejá algunas líneas internas cortadas en el medio: ese truco anime sugiere brillo en el cabello.',
      action: 'firme'
    },
    {
      title: 'Entintado del lazo satinado y cintas',
      instruction:
        'Remarcá los dos bucles amplios del moño, el nudo del centro, sus dobleces suaves y las dos cintas largas que asoman a los costados.',
      tip: 'Cuidá los cortes en V de las puntas de cada cinta para que queden prolijos y bien simétricos.',
      action: 'firme'
    },
    {
      title: 'Entintado del cuellito y la blusa',
      instruction:
        'Terminá de entintar las solapas redondeadas del cuello, los hombros, las mangas y los pliegues livianos de la blusa antes de borrar.',
      tip: 'Esperá unos segundos a que se seque bien la tinta negra antes de apoyar la goma blanca.',
      action: 'firme'
    },
    {
      title: 'Limpieza con goma blanca',
      instruction:
        'Borrá suavemente todas las guías celestes y los trazos de lápiz que sobren hasta dejar únicamente tu dibujo limpio en tinta negra sobre papel blanco.',
      tip: 'Sostené la hoja firme con una mano mientras borrás para no arrugar ni doblar el papel.',
      action: 'goma'
    },
    {
      title: 'Piel cálida, oreja y rubor suave',
      instruction:
        'Pintá la cara, el cuello y la oreja con un tono piel clarito, sumá una sombrita apenas más rosada debajo del mentón y rayitas suaves de rubor en las mejillas.',
      tip: 'Dejá sin pintar la parte blanca de los ojos para que la mirada resalte limpia y luminosa.',
      action: 'color'
    },
    {
      title: 'Mirada rosada con degradado brillante',
      instruction:
        'Coloreá ambos iris pasando de un tono vino oscuro arriba a un rosado cálido abajo, respetando intactos los circulitos blancos de luz.',
      tip: 'Ese salto entre la sombra de arriba y el tono clarito abajo hace que los ojos parezcan de cristal.',
      action: 'color'
    },
    {
      title: 'Base plana lavanda del cabello',
      instruction:
        'Aplicá una primera capa pareja de color lavanda pastel sobre todo el cabello: coronilla, medio recogido, flequillo y ondas hasta los hombros.',
      tip: 'Pintá siguiendo el sentido largo de cada mechón para que no te queden marcas cruzadas.',
      action: 'color'
    },
    {
      title: 'Luces y sombras en la melena lavanda',
      instruction:
        'Profundizá con un violeta un poco más oscuro debajo del flequillo, detrás de la nuca y en los huecos de las ondas, dejando franjas más claras arriba como brillo.',
      tip: 'Combinar un tono base suave con una sola sombra fría ya logra ese acabado limpio de anime.',
      action: 'color'
    },
    {
      title: 'Lazo rosa satinado y cuellito crema',
      instruction:
        'Pintá el lazo grande y las dos cintas en rosa pastel con sombras rosadas en los pliegues y dale un sombreado beige súper suave a las solapas redondeadas del cuello.',
      tip: 'Dejá los centros de las orejas del moño apenas más claritos para imitar el brillo del raso.',
      action: 'color'
    },
    {
      title: 'Blusa crema terminada y detalles finales',
      instruction:
        'Completá la blusa con un tono crema muy clarito, sumá las sombras suaves bajo las mangas y revisá que cada contorno se vea limpio y definido.',
      tip: '¡Bravísimo, Oli! Tu chica con medio recogido y lazo satinado quedó digna de lámina de anime.',
      action: 'color'
    }
  ],
  strokes: []
};
