import type { DrawingLesson } from '../../types';

const ROBLOX_MANNEQUIN_MATERIALS = [
  'Lápiz celeste o HB bien suave',
  'Lápiz 2B y goma blanca',
  'Microfibra o marcador negro fino',
  'Lápiz de grafito 4B y difumino'
];

const SLUG = 'maniqui-de-pie-frontal-clasica';

/** Lección B1a: De Pie Frontal Clásica (promovida desde B1-1 · 30 micro-pasos) */
export const B1A_LESSON: DrawingLesson = {
  id: 'roblox-maniqui-de-pie-frontal-clasica',
  code: 'B1a',
  levelId: 'nivel-roblox-maniquies',
  order: 1,
  title: 'De Pie Frontal Clásica',
  subtitle: 'Maniquí femenino base de frente con leve apoyo en la cadera y piernas en bloque',
  emoji: '🧍‍♀️',
  category: 'roblox-maniquies',
  difficulty: 'Base',
  durationMinutes: 16,
  materials: ROBLOX_MANNEQUIN_MATERIALS,
  coverImage: `./images/dibujo/roblox/${SLUG}-paso-30.webp`,
  stepImages: Array.from({ length: 30 }, (_, i) => `./images/dibujo/roblox/${SLUG}-paso-${i + 1}.webp`),
  steps: [
    {
      title: 'Bloque cilíndrico de la cabeza',
      instruction:
        'Con lápiz celeste bien suave trazá un rectángulo vertical casi cuadrado con esquinas bien redondeadas arriba del centro, apenas inclinado hacia la derecha.',
      tip: 'La cabeza clásica estilo Roblox es alta y mullida, como una almohadita con borde curvo.',
      action: 'suave'
    },
    {
      title: 'Ejes punteados y línea del cuerpo',
      instruction:
        'Marcá una cruz suave que divida la cabeza en mitades, corriendo un poquito el eje vertical a la derecha, y bajá una guía central para alinear cuello y torso.',
      tip: 'No hace falta apretar: esa cruz te sirve después para ubicar ojos, nariz y sonrisa.',
      action: 'suave'
    },
    {
      title: 'Cuello corto y torso reloj de arena',
      instruction:
        'Debajo de la cabeza apoyá un cilindro angosto para el cuello y armá el torso con dos trapecios suaves que se afinan en la cintura y se ensanchan en la cadera.',
      tip: 'Imaginate una copita estilizada: hombros definidos, cintura angosta y base curva firme.',
      action: 'suave'
    },
    {
      title: 'Cilindros de brazos y pinzas C',
      instruction:
        'Sacá desde cada hombro dos brazos inclinados suavemente hacia afuera, dividiendo brazo y antebrazo en la mitad, y cerrá cada punta con un arco en forma de C.',
      tip: 'La mano derecha del dibujo queda un poquito más abierta y adelantada para romper la rigidez.',
      action: 'suave'
    },
    {
      title: 'Bloques de muslos y eje de rodillas',
      instruction:
        'Bajo la cadera ubicá dos prismas anchos: el de la izquierda inclinado hacia afuera y el de la derecha bien vertical, marcando la bisagra horizontal de cada rodilla.',
      tip: 'Dejá que la esquina superior de cada muslo abrace suavemente el borde inferior del torso.',
      action: 'suave'
    },
    {
      title: 'Pantorrillas, pies y línea del suelo',
      instruction:
        'Prolongá ambos bloques hasta el piso apoyando el pie derecho firme abajo y el izquierdo apenas más atrás, y cerrá con un óvalo horizontal amplio para la sombra.',
      tip: 'Esta diferencia mínima de altura en las bases da la sensación realista de peso apoyado.',
      action: 'suave'
    },
    {
      title: 'Boceto suave del volumen cefálico',
      instruction:
        'Con lápiz 2B rodeá la cabeza respetando el frente recto, la curvatura mullida de la frente y el mentón ancho, redondeando sin que queden picos en las esquinas.',
      tip: 'Acompañá el movimiento de la muñeca en cada esquina para que los cuatro lados se vean parejos.',
      action: 'normal'
    },
    {
      title: 'Cuello cilíndrico y guías faciales tenues',
      instruction:
        'Definí los dos costados rectos del cuello debajo del mentón con su base curva, y dejá insinuadas con rayitas bien finitas la línea media de la cara y el eje ocular.',
      tip: 'Las rayitas punteadas mantienen la estética de maniquí técnico listo para personalizar.',
      action: 'normal'
    },
    {
      title: 'Hombros y parte alta del torso',
      instruction:
        'Trazá la línea suave de los hombros, cerrá los costados redondeados del pecho y dibujá dos marcas curvas laterales donde se encastrarán los brazos.',
      tip: 'El pecho baja en diagonal leve hacia la cintura; mantené ambos lados equilibrados.',
      action: 'normal'
    },
    {
      title: 'Cintura marcada y curva pélvica',
      instruction:
        'Afiná el talle cerca de la mitad del torso, sumá la línea punteada horizontal de la cintura y abrí la cadera con dos diagonales cortas que se unen en curva central.',
      tip: 'Ese remate redondeado abajo del torso diferencia al maniquí femenino clásico del bloque recto.',
      action: 'normal'
    },
    {
      title: 'Brazo izquierdo y unión del codo',
      instruction:
        'Contorneá el hombro redondeado, el segmento superior del brazo izquierdo que baja hacia afuera, el anillo del codo y el antebrazo más fino hasta la muñeca.',
      tip: 'El ancho se va afinando suavemente desde el hombro hacia el puño para dar armonía.',
      action: 'normal'
    },
    {
      title: 'Mano izquierda en forma de C',
      instruction:
        'Agregá el cilindro chiquito de la muñeca y dibujá la pinza en C clásica orientada hacia adentro y abajo, con grosor parejo en todo su arco y bordes romos.',
      tip: 'Pensá la pinza como una herradura gruesa con abertura clara en la base.',
      action: 'normal'
    },
    {
      title: 'Brazo derecho y mano abierta',
      instruction:
        'Repetí la estructura en el brazo derecho inclinándolo en espejo hacia el costado, marcá el anillo del codo, la muñeca estrecha y la mano en C apenas más ancha y girada.',
      tip: 'Notá cómo esta mano pasa cerquita del borde superior del muslo sin taparlo del todo.',
      action: 'normal'
    },
    {
      title: 'Muslos prismáticos con tope curvo',
      instruction:
        'Dibujá los dos muslos rectangulares en tres dimensiones: el izquierdo cayendo en diagonal con borde superior curvo y el derecho firme de frente con su cara lateral derecha.',
      tip: 'Dejá una línea central bien junta entre ambos muslos para que las piernas se sientan sólidas.',
      action: 'normal'
    },
    {
      title: 'Bisagras de rodillas y pantorrillas',
      instruction:
        'Marcá el pequeño hundimiento en escalón de cada rodilla y bajá los bloques inferiores de las piernas hasta la altura de los tobillos siguiendo la inclinación de cada muslo.',
      tip: 'La muesca lateral de la rodilla es la clave para que los bloques parezcan articulados.',
      action: 'normal'
    },
    {
      title: 'Bases de apoyo y óvalo de sombra',
      instruction:
        'Cerrá la planta izquierda mostrando el pequeño escalón de la base retrasada, alineá la base plana de la pierna derecha y dibujá con trazo liviano el óvalo del piso.',
      tip: 'Extender la sombra apenas más allá de los bordes de las piernas asienta bien el personaje.',
      action: 'normal'
    },
    {
      title: 'Entintado nítido de la cabeza',
      instruction:
        'Con microfibra negra pasá en limpio todo el perímetro redondeado de la cabeza en un recorrido firme, dejando limpias por dentro las marcas suaves de construcción.',
      tip: 'No entintes las líneas punteadas de la cruz: esas quedan delicadas en grafito.',
      action: 'firme'
    },
    {
      title: 'Entintado de cuello y silueta del torso',
      instruction:
        'Repasá con tinta los bordes del cuello, el contorno del pecho, el entalle de la cintura y la curva baja de la cadera con un trazo continuo y seguro.',
      tip: 'Asegurate de cerrar bien las esquinas donde nacen los hombros para un acabado prolijo.',
      action: 'firme'
    },
    {
      title: 'Entintado del brazo y mano izquierda',
      instruction:
        'Entintá el casquete del hombro izquierdo, ambos segmentos del brazo, la línea del codo, la muñeca y la curva completa de la mano en C.',
      tip: 'Dejá apenas más gruesa la línea exterior que la división interior del codo.',
      action: 'firme'
    },
    {
      title: 'Entintado del brazo y mano derecha',
      instruction:
        'Pasá en limpio el brazo derecho inclinado, su división central, el tubito de la muñeca y la pinza en C cuidando la curva interior donde apoya el dedo.',
      tip: 'Frená un instante al llegar a la punta del muslo para no cruzar líneas sin querer.',
      action: 'firme'
    },
    {
      title: 'Entintado de los topes de muslo',
      instruction:
        'Definí con microfibra los arcos superiores de los dos muslos donde se unen con la cadera y el trazo firme que separa ambas piernas desde el centro.',
      tip: 'Un trazo decisivo en la unión central realza la perspectiva de los bloques.',
      action: 'firme'
    },
    {
      title: 'Entintado de rodillas y caras laterales',
      instruction:
        'Remarcá las bisagras horizontales de ambas rodillas, el quiebre chiquito en el costado de cada bloque y los bordes verticales que arman el volumen lateral.',
      tip: 'Mantené bien paralelas las aristas de cada prisma para conservar el look clásico de juguete.',
      action: 'firme'
    },
    {
      title: 'Entintado de pies y apoyo frontal',
      instruction:
        'Entintá las bases redondeadas de los dos pies, incluyendo la pequeña banda del talón izquierdo apenas detrás y la línea firme del pie derecho apoyado adelante.',
      tip: 'Dejá secar unos segundos antes de pasar la goma para que no se corra la tinta.',
      action: 'firme'
    },
    {
      title: 'Limpieza de guías celestes',
      instruction:
        'Con goma blanca borrá delicadamente todos los trazos celestes de construcción y el excedente de lápiz, dejando la tinta negra limpia y las rayitas suaves interiores intactas.',
      tip: 'Sostené la hoja con la mano abierta mientras borrás para evitar arrugas en el papel.',
      action: 'goma'
    },
    {
      title: 'Sombra cilíndrica en la cabeza',
      instruction:
        'Con grafito suave sombreá el borde izquierdo, la base bajo el mentón y apenas el lateral derecho de la cabeza, reservando un brillo blanco limpio arriba a la derecha.',
      tip: 'Difuminá con pasadas circulares cortitas para lograr un acabado satinado como plástico liso.',
      action: 'color'
    },
    {
      title: 'Volumen bajo el cuello y en el pecho',
      instruction:
        'Oscurecé la franja inmediata bajo la cabeza dentro del cuello, aplicá un degradé gris claro bajo el busto y reforzá los costados de la cintura para sugerir redondez.',
      tip: 'Dejá bien iluminada la zona central superior del pecho para que sobresalga hacia adelante.',
      action: 'color'
    },
    {
      title: 'Degradé en brazos y huecos de manos',
      instruction:
        'Sombreá los laterales internos de ambos brazos y el pliegue debajo de los anillos del codo, y oscurecé suavemente el interior curvo de las dos pinzas en C.',
      tip: 'Dejar una línea finita de luz en la cara exterior hace que los tubos parezcan cilíndricos.',
      action: 'color'
    },
    {
      title: 'Trama suave en muslos y pliegue superior',
      instruction:
        'Aplicá trazos diagonales parejos de lápiz en el costado izquierdo del muslo inclinado y en la cara lateral del muslo derecho, marcando el degradé justo bajo cada cadera.',
      tip: 'Apretá un poco menos el lápiz en las caras frontales para que la luz venga desde arriba.',
      action: 'color'
    },
    {
      title: 'Pantorrillas, biseles de rodilla y bases',
      instruction:
        'Oscurecé la muesca sombreada de ambas rodillas, cubrí suavemente el frente de las pantorrillas dejando el borde superior iluminado y reforzá la parte baja junto a los pies.',
      tip: 'El contraste entre el borde claro de la rodilla y su sombra inferior define el bloque 3D.',
      action: 'color'
    },
    {
      title: 'Sombra en el piso y pulido final',
      instruction:
        'Rellená el óvalo del suelo con trazos horizontales suaves que se oscurezcan pegados a cada base y se aclaren hacia los bordes, revisando luces limpias y contornos.',
      tip: 'Esa sombra chata debajo de los pies es lo que termina de despegar tu maniquí del papel.',
      action: 'color'
    }
  ],
  strokes: []
};
