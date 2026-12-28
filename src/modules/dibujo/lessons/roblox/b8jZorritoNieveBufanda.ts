import type { DrawingLesson } from '../../types';

const ROBLOX_PET_MATERIALS = [
  'Lápiz celeste o HB suave',
  'Lápiz 2B y goma blanca',
  'Microfibra o marcador negro fino',
  'Lápices o marcadores de colores'
];

const SLUG = 'mascota-zorrito-nieve-bufanda';

/** Lección B8j: Zorrito de Nieve con Bufanda (30 micro-pasos) */
export const B8J_LESSON: DrawingLesson = {
  id: 'roblox-mascota-zorrito-nieve-bufanda',
  code: 'B8j',
  levelId: 'nivel-roblox-mascotas',
  order: 79,
  title: 'Zorrito de Nieve con Bufanda',
  subtitle: 'Zorrito ártico blocky blanco con bufanda azul tejida con flecos y gran cola con punta celeste hielo',
  emoji: '❄️',
  category: 'roblox-mascotas',
  difficulty: 'Intermedio',
  durationMinutes: 22,
  materials: ROBLOX_PET_MATERIALS,
  coverImage: `./images/dibujo/roblox/${SLUG}-paso-30.webp`,
  stepImages: Array.from({ length: 30 }, (_, i) => `./images/dibujo/roblox/${SLUG}-paso-${i + 1}.webp`),
  steps: [
    {
      title: 'Cubo blando de la cabeza',
      instruction:
        'Trazá con lápiz celeste un cuadrado ancho de esquinas súper suaves en la mitad superior de la hoja para construir la cabeza del zorrito de nieve.',
      tip: 'Dejá bastante margen a la derecha para la cola esponjosa curvada hacia arriba.',
      action: 'suave'
    },
    {
      title: 'Ejes del rostro mirando en 3/4',
      instruction:
        'Bajá el eje vertical apenas a la izquierda por la vista en tres cuartos, cruzalo con la línea de los ojos y situá dos círculos grandes junto al óvalo del hocico.',
      tip: 'Recordá que un zorrito lleva mejillas apenas más anchas que la frente.',
      action: 'suave'
    },
    {
      title: 'Orejas triangulares grandes de zorro',
      instruction:
        'Apoyá arriba dos triángulos altos y afilados con punta suave para las orejas del zorro ártico, inclinando ambos ligeramente hacia afuera.',
      tip: 'Hacé las bases bien anchas para que se unan firmes a la parte alta del cubo.',
      action: 'suave'
    },
    {
      title: 'Bufanda envuelta y tira colgante',
      instruction:
        'Dibujá alrededor del cuello un rectángulo redondeado grueso para la bufanda tejida y bajá desde el centro derecho un rectángulo vertical más angosto para la punta.',
      tip: 'Inclinar la tira colgante un poquito hacia la derecha acompaña la postura sentada.',
      action: 'suave'
    },
    {
      title: 'Torso compacto y patas sentadas',
      instruction:
        'Planteá debajo de la bufanda el cuerpo bajito, dos cápsulas gruesas para las patas frontales y un óvalo ancho atrás para la cadera doblada.',
      tip: 'Mantené las patitas cortitas y muy cerca una de la otra bajo los flecos.',
      action: 'suave'
    },
    {
      title: 'Cola grande curva y sombra base',
      instruction:
        'Trazá a la derecha una curva amplia en forma de llama o gota esponjosa para la cola ártica y encerrá las patas con la elipse punteada en el suelo.',
      tip: 'La punta curva hacia arriba ayuda a compensar el tamaño de las orejas.',
      action: 'suave'
    },
    {
      title: 'Ojos celestes hielo con brillos',
      instruction:
        'Con grafito suave perfilá ambos ojos grandes, engrosá un poquito el párpado superior con una pestaña lateral, sumá cejas finas y reservá sus chispitas blancas.',
      tip: 'El ojito derecho apenas más ancho y abierto acentúa la dulzura del giro 3/4.',
      action: 'normal'
    },
    {
      title: 'Nariz chiquita y sonrisa de zorro',
      instruction:
        'Dibujá la nariz ovalada pequeña arriba del óvalo guía y sacá debajo la dulce sonrisa en forma de W abierta.',
      tip: 'Apoyá muy liviano el lápiz en la boca para conservar la expresión delicada.',
      action: 'normal'
    },
    {
      title: 'Cabeza y mechones en las mejillas',
      instruction:
        'Suavizá las esquinas superiores del cráneo y abrí dos o tres piquitos de pelaje en cada cachete para dar el aire mullido característico del zorro ártico.',
      tip: 'Dejá que la frente se mantenga limpia para lucir el pelaje blanco nevado.',
      action: 'normal'
    },
    {
      title: 'Oreja izquierda con mechón interno',
      instruction:
        'Bocetá la oreja izquierda bien erguida con borde grueso de pelo y dibujá su cavidad interior suavemente delimitada por tres pelitos en la entrada.',
      tip: 'Redondeá apenas la puntita superior para no hacerla demasiado rígida.',
      action: 'normal'
    },
    {
      title: 'Oreja derecha en perspectiva',
      instruction:
        'Definí la oreja derecha mostrando su cara externa grisácea y la curva interior rosada parcialmente cubierta por los mechoncitos blancos.',
      tip: 'Comprobá que ambas puntas lleguen casi a la misma línea horizontal.',
      action: 'normal'
    },
    {
      title: 'Bufanda tejida alrededor del cuello',
      instruction:
        'Convertí la guía del cuello en dos vueltas mullidas de bufanda de lana, sumando trenzas en diagonal y puntadas suaves a lo largo de la vuelta superior e inferior.',
      tip: 'Curvar las puntadas acompañando el cuello le da volumen y abrigo real.',
      action: 'normal'
    },
    {
      title: 'Punta colgante con flecos de lana',
      instruction:
        'Detallá la tira vertical doblada hacia adelante con una trenza tejida en el centro y trazá seis o siete flecos cortitos sueltos en el borde inferior.',
      tip: 'Dejá un ligero ángulo abierto en los flecos para que se vean blanditos.',
      action: 'normal'
    },
    {
      title: 'Pecho peludito y pata izquierda',
      instruction:
        'Marcá los mechoncitos suaves que asoman bajo la bufanda junto al hombro izquierdo y bajá la patita delantera izquierda con las rayitas de sus deditos.',
      tip: 'Insinuá también el borde de la pata trasera derecha que aparece atrás.',
      action: 'normal'
    },
    {
      title: 'Pata delantera derecha en primer plano',
      instruction:
        'Dibujá la pata frontal derecha más adelantada debajo de los flecos de la bufanda, cuidando su base redondeada y sus tres dedos.',
      tip: 'Dejá apenas espacio entre los flecos y el inicio del empeine para mayor claridad.',
      action: 'normal'
    },
    {
      title: 'Lomo y gran cola con punta nevada',
      instruction:
        'Completá el muslo trasero flexionado y convertí la guía lateral en una cola gigantesca terminada en una curva hacia afuera con picos suaves tipo flama de nieve.',
      tip: 'Insinuá una línea ondeada livianita cerca de la punta para separar el tono celeste hielo.',
      action: 'normal'
    },
    {
      title: 'Entintado de ojos, nariz y sonrisa',
      instruction:
        'Con microfibra negra pasá en limpio las pestañas, los dos ojos dejando libres las chispas blancas, las cejitas cortas, la naricita y la sonrisa.',
      tip: 'Dejá un diminuto reflejo arriba en la nariz para que brille como botoncito.',
      action: 'firme'
    },
    {
      title: 'Entintado de cabeza y mejillas',
      instruction:
        'Entintá el contorno exterior de la cabeza cuadrada suave y los pelitos salientes de ambas mejillas, sin apretar en las aristas internas.',
      tip: 'Usá trazos largos en la frente y sueltos en las puntas de los cachetes.',
      action: 'firme'
    },
    {
      title: 'Entintado de ambas orejas de zorro',
      instruction:
        'Delineá con trazo parejo la silueta externa de ambas orejas y pasá con presión muy delicada las curvas interiores y sus pelitos.',
      tip: 'Así las orejas se sienten livianas y suaves como nieve.',
      action: 'firme'
    },
    {
      title: 'Entintado de la bufanda y los flecos',
      instruction:
        'Remarcá las dos vueltas de la bufanda, la tira colgante, los flecos del extremo y usá la punta más finita en las líneas internas del tejido trenzado.',
      tip: 'Evitá apretar demasiado en las trenzas para que no compitan con la mirada del zorrito.',
      action: 'firme'
    },
    {
      title: 'Entintado de pecho y pata izquierda',
      instruction:
        'Pasá en limpio los mechones del pecho bajo la bufanda, la patita delantera izquierda completa y el borde chiquito de la pata trasera al fondo.',
      tip: 'Frená la línea de la pata justo antes de tocar los flecos tejidos.',
      action: 'firme'
    },
    {
      title: 'Entintado de pata delantera derecha',
      instruction:
        'Delineá la pata frontal derecha adelantada, el empeine firme y las dos curvitas suaves que dividen los tres deditos.',
      tip: 'Asegurate de que el piso de cada patita se alinee con el óvalo de sombra.',
      action: 'firme'
    },
    {
      title: 'Entintado de lomo y cola ártica',
      instruction:
        'Cerrá en limpio la espalda, la patita trasera flexionada y toda la curva esponjosa de la gran cola dejando sin tinta dura la franja de la punta.',
      tip: 'Soltá la muñeca en los mechones finales de la cola para afilarlos.',
      action: 'firme'
    },
    {
      title: 'Borrado prolijo de líneas guía',
      instruction:
        'Esperá unos segundos a que seque la tinta y pasá la goma blanca con suavidad hasta limpiar todas las guías celestes y restos de lápiz.',
      tip: 'Borrá siguiendo el sentido vertical sobre los flecos para mantenerlos nítidos.',
      action: 'goma'
    },
    {
      title: 'Orejas rosadas y puntas gris hielo',
      instruction:
        'Pintá el interior de ambas orejas en rosa bebé pastel y aplicá gris glaciar suave en las puntas externas superiores dejando blanco el pelaje del centro.',
      tip: 'Ese detalle gris en las puntas le da el toque ártico real.',
      action: 'color'
    },
    {
      title: 'Ojos celestes, rubor y sombra fría',
      instruction:
        'Coloreá los iris en azul celeste degradado respetando sus destellos blancos, difuminá rubor rosado en mejillas y sombreá suavemente el lado derecho del cubo en celeste grisáceo.',
      tip: 'El plano frío del lateral ayuda a destacar el frente blanco luminoso.',
      action: 'color'
    },
    {
      title: 'Bufanda azul bígaro con trenzas',
      instruction:
        'Rellená toda la bufanda y sus flecos en azul bígaro pastel suave, marcando sombras azul más profundo entre las vueltas y alrededor del tejido trenzado.',
      tip: 'Dejá luces finitas arriba de cada trenza para que la lana parezca mullida.',
      action: 'color'
    },
    {
      title: 'Pecho blanco y patas delanteras',
      instruction:
        'Conservá blanco nieve el pecho y patas delanteras aplicando sombreado gris azulado muy tenue debajo de los flecos y entre las piernitas.',
      tip: 'En el pelo blanco conviene usar capas casi invisibles de lápiz.',
      action: 'color'
    },
    {
      title: 'Lomo y pata trasera en sombra glaciar',
      instruction:
        'Sombreá suavemente el muslo trasero, la base de la espalda y la zona detrás de la pata delantera derecha con gris azulado clarito.',
      tip: 'Mantené iluminado el borde superior del muslo para separarlo de la cola.',
      action: 'color'
    },
    {
      title: 'Cola celeste hielo y sombra final',
      instruction:
        'Degradá la punta de la cola en celeste glaciar pastel dejando crema esponjoso en el centro y completá el dibujo con la elipse gris suave del piso.',
      tip: 'Revisá que el azul de la bufanda y el hielo de la cola combinen armónicamente.',
      action: 'color'
    }
  ],
  strokes: []
};
