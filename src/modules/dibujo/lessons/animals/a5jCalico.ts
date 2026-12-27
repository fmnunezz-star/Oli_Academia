import type { DrawingLesson } from '../../types';

const ANIME_MATERIALS = [
  'Lápiz celeste o HB suave',
  'Lápiz 2B y goma blanca',
  'Microfibra o marcador negro fino',
  'Lápices o marcadores de colores'
];

function animeSteps(slug: string): { coverImage: string; stepImages: string[] } {
  const base = `./images/dibujo/anime/${slug}`;
  return {
    coverImage: `${base}-paso-30.webp`,
    stepImages: Array.from({ length: 30 }, (_, i) => `${base}-paso-${i + 1}.webp`)
  };
}

/** Lección A5j: Gatito Calicó Dormilón (30 micro-pasos progresivos) */
export const A5J_LESSON: DrawingLesson = {
  id: 'anime-gatito-calico-dormilon',
  code: 'A5j',
  levelId: 'nivel-anime-animales',
  order: 25,
  title: 'Gatito Calicó Dormilón',
  subtitle:
    'Gatito calicó acurrucado y dormidito sobre una nube esponjosa con manchitas naranjas y marrones',
  emoji: '🐱',
  category: 'anime-animales',
  difficulty: 'Base',
  durationMinutes: 18,
  materials: ANIME_MATERIALS,
  ...animeSteps('gatito-calico-dormilon'),
  steps: [
    {
      title: 'Óvalo inclinado de la cabeza',
      instruction:
        'Con lápiz celeste bien liviano trazá un óvalo gordito ligeramente inclinado hacia arriba a la derecha para ubicar la cabeza del gatito.',
      tip: 'Esa inclinación suave hace que parezca apoyadito y re cómodo mientras duerme.',
      action: 'suave'
    },
    {
      title: 'Ejes guía del rostro inclinado',
      instruction:
        'Dibujá la línea vertical curva en el medio de la cabeza y la línea horizontal siguiendo la misma inclinación para alinear los ojitos.',
      tip: 'Fijate que las dos líneas formen una cruz suave que acompañe el ángulo del óvalo.',
      action: 'suave'
    },
    {
      title: 'Triángulos de orejas y arcos de ojos',
      instruction:
        'Sumá dos triángulos arriba para las orejas con un arquito adentro en cada una y dos curvitas bajas sobre la línea guía de los ojos.',
      tip: 'Dejá la oreja derecha un poquito más alta y puntuda por la inclinación de la cabecita.',
      action: 'suave'
    },
    {
      title: 'Óvalo del cuerpo acurrucado',
      instruction:
        'Al costado derecho de la cabeza trazá un óvalo grande y redondeado, inclinado apenitas hacia abajo, para armar el lomo dormido.',
      tip: 'Superponé apenas los dos óvalos para que la cabeza descanse bien cerquita del cuerpo.',
      action: 'suave'
    },
    {
      title: 'Patitas delanteras y cola curva',
      instruction:
        'Agregá dos ovalitos debajo del mentón para las patas delanteras y una curva ancha en forma de "C" abrazando la parte baja del cuerpo.',
      tip: 'La colita envuelve al gatito como una bufanda mullida para darle sensación de abrigo.',
      action: 'suave'
    },
    {
      title: 'Base ovalada y ondas de la nube',
      instruction:
        'Rodeá la parte inferior con un óvalo ancho y achatado y sumá arquitos redondeados alrededor para imaginar el colchón de nube.',
      tip: 'Hacé las ondas de distintos tamaños para que la nube se vea súper esponjosa y natural.',
      action: 'suave'
    },
    {
      title: 'Ojitos cerrados con pestañas',
      instruction:
        'Pasá al lápiz 2B y dibujá los dos ojos cerrados en curva dulce hacia abajo, engrosando suave el borde externo con una pestañita.',
      tip: 'Seguí justo la línea guía inclinada para que ambos ojitos queden bien parejitos.',
      action: 'normal'
    },
    {
      title: 'Naricita y sonrisa dormilona',
      instruction:
        'Sobre el eje central bocetá una nariz triangular bien chiquita con puntas redondeadas y una boca en forma de doble curvita feliz.',
      tip: 'Dejá el trazo de la sonrisa livianito para transmitir pura calma de siesta.',
      action: 'normal'
    },
    {
      title: 'Contorno peludito de la cabeza',
      instruction:
        'Repasá la cabeza con el mechoncito despeinado en la frente y piquitos cortos de pelaje en los dos cachetes y el mentón.',
      tip: 'Interrumpí suave el contorno donde luego se apoyan las orejas y los bigotes.',
      action: 'normal'
    },
    {
      title: 'Orejitas y mechones internos',
      instruction:
        'Definí el borde redondeado de cada oreja, los triángulos internos y tres piquitos de pelo saliendo desde la base de adentro.',
      tip: 'No hagas las puntas como pinches: redondearlas apenas le da el estilo tierno anime.',
      action: 'normal'
    },
    {
      title: 'Bigotes curvos en ambas mejillas',
      instruction:
        'Trazá tres bigotes finitos saliendo hacia abajo a la izquierda y dos bigotes largos hacia afuera en la mejilla derecha.',
      tip: 'Soltá la muñeca en un movimiento rápido para que cada bigote termine finito.',
      action: 'normal'
    },
    {
      title: 'Patita delantera izquierda',
      instruction:
        'Bocetá la patita izquierda escondida debajo del cachete, con su borde mullido y dos rayitas curvas separando los deditos.',
      tip: 'Fijate que los deditos queden juntitos y apoyen suave sobre la nube.',
      action: 'normal'
    },
    {
      title: 'Patita delantera derecha',
      instruction:
        'Dibujá ahora la patita derecha junto al bracito corto que sale del pecho, marcando las dos separaciones redondas de los deditos.',
      tip: 'Hacé el bracito un poquito más estirado que el izquierdo para acompañar la pose.',
      action: 'normal'
    },
    {
      title: 'Lomo curvado y cadera',
      instruction:
        'Seguí el contorno del lomo con pelitos cortos arriba, bajá por la curva redonda de la cola y agregá la línea interna del muslo.',
      tip: 'Ese arquito curvo en el costado sugiere la patita trasera doblada sin recargar el dibujo.',
      action: 'normal'
    },
    {
      title: 'Cola esponjosa enrollada',
      instruction:
        'Completá la cola gruesa rodeando el frente con su punta redondeada, el borde superior peludito y dos piquitos cerca de la punta.',
      tip: 'Mantené el mismo ancho suave desde la cadera hasta la punta para que se vea bien mullida.',
      action: 'normal'
    },
    {
      title: 'Nube esponjosa con ondas suaves',
      instruction:
        'Cerrá el boceto repasando todos los copos redondeados de la nube alrededor del gatito y los pliegues chiquitos cerca de los costados.',
      tip: 'Asegurate de que las ondas abracen las patitas y la cola para que parezca hundirse en ella.',
      action: 'normal'
    },
    {
      title: 'Tinta en ojitos, nariz y boca',
      instruction:
        'Con microfibra negra entintá firme los dos ojitos cerrados con sus pestañas, la naricita redondeada y la sonrisa en doble curva.',
      tip: 'Tomate un segundo para rellenar prolijito las curvas de los ojos sin apurarte.',
      action: 'firme'
    },
    {
      title: 'Tinta en la cabeza y cachetes',
      instruction:
        'Repasá en negro el contorno completo de la cabeza, el mechón suave de la frente y los pelitos mullidos de ambos cachetes.',
      tip: 'Con trazos seguros y continuos los mechoncitos quedan súper limpios y expresivos.',
      action: 'firme'
    },
    {
      title: 'Tinta en ambas orejas',
      instruction:
        'Entintá las dos orejas triangulares con sus puntas redondeadas, el borde del triángulo interior y los mechoncitos internos.',
      tip: 'Hacé las líneas de adentro un poquito más finas para dar sensación de profundidad.',
      action: 'firme'
    },
    {
      title: 'Tinta en los bigotes finitos',
      instruction:
        'Pasá la microfibra muy suave por los bigotes de la mejilla izquierda y los de la derecha con un solo trazo liviano cada uno.',
      tip: 'Apoyá apenas la punta del marcador así los bigotes no quedan demasiado gruesos.',
      action: 'firme'
    },
    {
      title: 'Tinta en las dos patitas delanteras',
      instruction:
        'Repasá firme la patita izquierda, el bracito y la patita derecha, marcando las rayitas cortas que separan cada dedito.',
      tip: 'Respetá la curva baja de ambas patas para que se sientan cómodamente apoyadas.',
      action: 'firme'
    },
    {
      title: 'Tinta en el lomo y la cola',
      instruction:
        'Entintá el contorno del lomo con su textura suave de pelo, el arco interno de la cadera y la cola esponjosa enrollada al frente.',
      tip: 'Girar apenitas la hoja te ayuda a sacar la curva larga de la cola de un solo tirón.',
      action: 'firme'
    },
    {
      title: 'Tinta en la nube esponjosa',
      instruction:
        'Terminá el entintado repasando cada copo redondeado de la nube inferior y las curvitas chiquitas donde apoya el gatito.',
      tip: 'Dejá fluir cada arco hasta el encuentro con el siguiente para marcar lindos pliegues.',
      action: 'firme'
    },
    {
      title: 'Goma limpia sobre las guías',
      instruction:
        'Esperá unos segundos a que seque bien la tinta y borrá suavemente todo el lápiz celeste y grafito para dejar la hoja impecable.',
      tip: 'Pasá la goma despacito cerca de los bigotes y orejas para no doblar el papel.',
      action: 'goma'
    },
    {
      title: 'Nariz, rubor y orejas rosadas',
      instruction:
        'Pintá la naricita en rosa tierno, sumá rubor durazno con rayitas suaves en cada cachete y rellená el interior de ambas orejas en rosado.',
      tip: 'Difuminá apenas los bordes del rubor para que el gatito se vea bien calentito.',
      action: 'color'
    },
    {
      title: 'Base crema y sombras suaves',
      instruction:
        'Dá una capa clarita en blanco crema sobre el pelaje y agregá sombras suaves beige bajo el mentón, las patitas y el costado del cuerpo.',
      tip: 'Dejar limpio el resto del pelaje ayuda a que luego resalten los colores calicó.',
      action: 'color'
    },
    {
      title: 'Manchitas naranjas calicó',
      instruction:
        'Coloreá en naranja durazno suave la oreja y lado izquierdo de la cabeza, una pintita en la pata derecha, el medio del lomo, la grupa y bandas de la cola.',
      tip: 'Dejá los bordes de cada mancha apenitas irregulares para imitar pelo esponjoso.',
      action: 'color'
    },
    {
      title: 'Manchitas marrones calicó',
      instruction:
        'Agregá ahora los parches en marrón suave sobre la oreja y frente derecha, dos manchitas en la espalda, la punta de la cola y una franja intermedia.',
      tip: 'Alternar blanco, naranja y marrón es el secreto para lograr el clásico pelaje calicó.',
      action: 'color'
    },
    {
      title: 'Nube pastel y sombras inferiores',
      instruction:
        'Pintá la nube en blanco crema muy suave y sombreado delicado en beige rosado por la panza inferior y los pliegues entre cada copo.',
      tip: 'Sumar sombra sólo abajo le da volumen de algodón flotando en el aire.',
      action: 'color'
    },
    {
      title: 'Sombra en el piso y toque final',
      instruction:
        'Terminá con una sombra ovalada beige clarito debajo de la nube flotante y suavizá los bordes exteriores para un acabado dulce.',
      tip: '¡Hermoso, Oli! Tu gatito calicó dormilón quedó listo para soñar en la nube.',
      action: 'color'
    }
  ],
  strokes: []
};
