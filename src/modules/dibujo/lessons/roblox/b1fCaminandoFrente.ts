import type { DrawingLesson } from '../../types';

const ROBLOX_MANNEQUIN_MATERIALS = [
  'Lápiz celeste o HB bien suave',
  'Lápiz 2B y goma blanca',
  'Microfibra o marcador negro fino',
  'Lápiz de grafito 4B y difumino'
];

const SLUG = 'maniqui-caminando-de-frente';

/** Lección B1f: Caminando de Frente (promovida desde B1-6 · 30 micro-pasos) */
export const B1F_LESSON: DrawingLesson = {
  id: 'roblox-maniqui-caminando-de-frente',
  code: 'B1f',
  levelId: 'nivel-roblox-maniquies',
  order: 6,
  title: 'Caminando de Frente',
  subtitle: 'Avance frontal hacia vos con pie izquierdo elevado en escorzo y pierna de apoyo firme',
  emoji: '👟',
  category: 'roblox-maniquies',
  difficulty: 'Base',
  durationMinutes: 18,
  materials: ROBLOX_MANNEQUIN_MATERIALS,
  coverImage: `./images/dibujo/roblox/${SLUG}-paso-30.webp`,
  stepImages: Array.from({ length: 30 }, (_, i) => `./images/dibujo/roblox/${SLUG}-paso-${i + 1}.webp`),
  steps: [
    {
      title: 'Bloque de cabeza frontal inclinado',
      instruction:
        'Con lápiz celeste trazá la cabeza redondeada arriba del centro con una inclinación mínima hacia la derecha que acompañe el balanceo de caminar hacia adelante.',
      tip: 'Un giro casi imperceptible de la cabeza evita que la caminata frontal se vea robótica.',
      action: 'suave'
    },
    {
      title: 'Cruz facial y eje de peso corporal',
      instruction:
        'Trazá la cruz curva de la cara desplazando apenas el centro vertical hacia la derecha y bajá la guía recta hasta la pierna derecha que sostiene todo el peso.',
      tip: 'Visualizar el peso apoyado sobre un solo lado hace que el paso se sienta convincente.',
      action: 'suave'
    },
    {
      title: 'Cuello corto y torso reloj de arena',
      instruction:
        'Ubicá el cilindro del cuello y construí el torso con hombros firmes, cintura entallada y base redondeada que reparte la cadera sobre ambos bloques inferiores.',
      tip: 'Dejá la línea punteada central suave para controlar la alineación con las piernas.',
      action: 'suave'
    },
    {
      title: 'Brazos abiertos para equilibrar el paso',
      instruction:
        'Extendé ambos brazos un poquito más separados del cuerpo que en la pose de pie, marcando las mitades de los codos y dos círculos guía para las pinzas C.',
      tip: 'Abrir los brazos le da ritmo y energía al instante a la caminata hacia el espectador.',
      action: 'suave'
    },
    {
      title: 'Pierna elevada en escorzo y apoyo recto',
      instruction:
        'Trazá la pierna izquierda más corta y elevada hacia adelante en escorzo y la derecha bien vertical bajando derecha hasta la línea del piso.',
      tip: 'Al levantar una pierna hacia vos se ve más corta en altura pero igual de ancha.',
      action: 'suave'
    },
    {
      title: 'Suela levantada y óvalo del suelo',
      instruction:
        'Marcá la base inclinada del pie izquierdo flotando sobre el suelo, cerrá el pie derecho apoyado plano y trazá debajo el óvalo amplio de la sombra proyectada.',
      tip: 'Ese pequeño espacio entre el pie levantado y la sombra hace que la caminata cobre vida.',
      action: 'suave'
    },
    {
      title: 'Boceto limpio de la cabeza cilíndrica',
      instruction:
        'Con lápiz 2B redondeá la silueta alta de la cabeza manteniendo frentes amplios y esquinas parejas, con apenas una inclinación sutil hacia la derecha.',
      tip: 'Cuidá que los cuatro arcos de esquina tengan curvas suaves y parecidas.',
      action: 'normal'
    },
    {
      title: 'Cuello y ejes punteados suaves',
      instruction:
        'Dibujá los costados rectos del cuello, su unión curva al torso y dejá insinuada con rayitas cortas la cruz guía sobre el centro del rostro.',
      tip: 'Un trazo suave en la cruz mantiene el estilo limpio de maniquí para practicar.',
      action: 'normal'
    },
    {
      title: 'Hombros y parte superior del pecho',
      instruction:
        'Definí los hombros, los costados inclinados del pecho y las dos curvas laterales donde encajan los casquetes de ambos brazos.',
      tip: 'Mantené una curva sutil bajo el busto para conservar la forma femenina estilizada.',
      action: 'normal'
    },
    {
      title: 'Cintura angosta y base curva',
      instruction:
        'Afiná el entalle central con su línea punteada horizontal y cerrá la cadera bajando dos diagonales cortas que se unen en un arco firme sobre los muslos.',
      tip: 'Dejá que la línea de la cadera descanse limpia sobre la parte superior de cada pierna.',
      action: 'normal'
    },
    {
      title: 'Brazo y mano izquierda separados',
      instruction:
        'Contorneá el hombro izquierdo, el brazo que cae hacia afuera, el aro del codo, el antebrazo fino, la muñeca y la pinza en C orientada hacia el frente.',
      tip: 'Este brazo queda más desplegado al costado para acompañar la pierna que avanza.',
      action: 'normal'
    },
    {
      title: 'Brazo y mano derecha en balanceo',
      instruction:
        'Dibujá el brazo derecho abriéndose hacia la derecha, con la división media en el codo, el cilindro de la muñeca y la pinza en C mirando hacia abajo.',
      tip: 'Compará ambos tamaños de mano para que se vean iguales aunque apunten distinto.',
      action: 'normal'
    },
    {
      title: 'Muslo izquierdo inclinado hacia vos',
      instruction:
        'Trazá el muslo izquierdo saliendo hacia adelante y la izquierda: acortá su alto por el escorzo y abrí su cara lateral interna oscura para ganar volumen.',
      tip: 'Mostrar la pared interna del bloque levantado explica enseguida la dirección del paso.',
      action: 'normal'
    },
    {
      title: 'Pantorrilla y pie izquierdo en el aire',
      instruction:
        'Marcá la bisagra de la rodilla izquierda, dibujá la pantorrilla corta que viene hacia el frente y cerrá abajo el plano rectangular oscuro de la planta elevada.',
      tip: 'Ver parte de la suela por debajo es el secreto para que un pie parezca venir hacia vos.',
      action: 'normal'
    },
    {
      title: 'Pierna derecha recta de soporte',
      instruction:
        'Construí el muslo y la pantorrilla derechos bien verticales con su cara lateral externa, el pequeño escalón de rodilla alineado y la base derecha horizontal.',
      tip: 'Mantené recta la arista interior derecha para subrayar la firmeza del apoyo.',
      action: 'normal'
    },
    {
      title: 'Óvalo de sombra bajo el paso',
      instruction:
        'Completá el contorno suave del óvalo de sombra en el piso asegurándote de que pase por debajo del pie elevado izquierdo y abrace el pie derecho firme.',
      tip: 'Dejá una banda clara entre la planta izquierda y el suelo para acentuar el despegue.',
      action: 'normal'
    },
    {
      title: 'Entintado del bloque cefálico',
      instruction:
        'Con microfibra negra repasá el perímetro de la cabeza buscando un trazo continuo y pulido, dejando las guías punteadas sin entintar.',
      tip: 'Variá la presión con calma para no marcar quiebres en la parte más ancha.',
      action: 'firme'
    },
    {
      title: 'Entintado de cuello y torso',
      instruction:
        'Definí el cuello, los hombros, el busto, la cintura fina y la curva inferior del torso con línea limpia y decidida.',
      tip: 'Controlá los puntos de encuentro donde se unen hombros y brazos para evitar huecos.',
      action: 'firme'
    },
    {
      title: 'Entintado del brazo y mano izquierda',
      instruction:
        'Entintá el segmento superior e inferior del brazo izquierdo, la división del codo, la muñeca chiquita y la curva cerrada de la pinza en C.',
      tip: 'Un contorno levemente más firme afuera separa la pinza con claridad del fondo.',
      action: 'firme'
    },
    {
      title: 'Entintado del brazo y mano derecha',
      instruction:
        'Pasá a tinta el brazo derecho extendido, su anilla central, el puño y la pinza en C cuidando el espesor de los dedos curvos.',
      tip: 'Dejá una pausa breve antes de seguir si girás el cuaderno para trazar curvas cómodas.',
      action: 'firme'
    },
    {
      title: 'Entintado del encuentro de muslos',
      instruction:
        'Remarcá el arco superior de ambos muslos, la unión con la cadera y la línea firme vertical donde se encuentran cerca de la entrepierna.',
      tip: 'Esa arista central bien clara ordena la perspectiva de las dos piernas.',
      action: 'firme'
    },
    {
      title: 'Entintado de la pierna elevada y suela',
      instruction:
        'Definí la rodilla, las aristas frontales y laterales del muslo y pantorrilla izquierda, y marcá con nitidez el reborde inferior que muestra la planta levantada.',
      tip: 'Destacá la esquina redondeada del empeine que avanza hacia el espectador.',
      action: 'firme'
    },
    {
      title: 'Entintado de la pierna derecha apoyada',
      instruction:
        'Pasá en limpio la pierna derecha recta, el escalón de la rodilla, su cara lateral y la base plana firme que apoya sobre el suelo.',
      tip: 'Dejá secar unos segundos la tinta antes de acercar la goma blanca.',
      action: 'firme'
    },
    {
      title: 'Limpieza total de guías celestes',
      instruction:
        'Borrá delicadamente todos los trazos celestes y el lápiz sobrante dejando la figura nítida en tinta negra y conservando sus rayitas punteadas finas.',
      tip: 'Pasá la goma sin frotar fuerte sobre el borde inferior para no ensuciar la hoja.',
      action: 'goma'
    },
    {
      title: 'Sombreado lateral en la cabeza',
      instruction:
        'Sombreá suavemente el borde izquierdo y la base curva del mentón de la cabeza con grafito liviano, preservando el brillo limpio arriba a la derecha.',
      tip: 'Graduá la presión de más oscuro en la orilla a casi blanco hacia el centro.',
      action: 'color'
    },
    {
      title: 'Volumen bajo el cuello y busto',
      instruction:
        'Aplicá un tono firme bajo la barbilla, un gris suave debajo de la línea del pecho y un ligero degradé en los costados de la cintura para dar volumen.',
      tip: 'La parte alta del pecho se mantiene clara para capturar la luz principal.',
      action: 'color'
    },
    {
      title: 'Sombras suaves en brazos y manos',
      instruction:
        'Oscurecé los bordes internos de ambos brazos, las marcas bajo los codos y el arco interior de cada pinza en C respetando el filo blanco superior.',
      tip: 'Dejar brillar la cara externa del brazo ayuda a mantener sensación de cilindro liso.',
      action: 'color'
    },
    {
      title: 'Profundidad en muslo y cara interna',
      instruction:
        'Sombreá en diagonal suave la pared lateral del muslo izquierdo elevado y la cara externa derecha del muslo de apoyo, reforzando la sombra bajo la cadera.',
      tip: 'Diferenciar tono frontal y lateral hace muy evidente el ángulo hacia adelante.',
      action: 'color'
    },
    {
      title: 'Suela en escorzo y pantorrillas',
      instruction:
        'Oscurecé la planta visible debajo del pie izquierdo levantado, acentuá la hendidura de ambas rodillas y cubrí con gris parejo la pantorrilla derecha.',
      tip: 'La suela en sombra es el truco visual definitivo para despegar el pie del suelo.',
      action: 'color'
    },
    {
      title: 'Sombra en el piso y toque final',
      instruction:
        'Rellená el óvalo del suelo más oscuro debajo de la base apoyada y más difuminado bajo el pie izquierdo elevado, revisando brillos y limpieza.',
      tip: 'Lograr un escorzo tan claro como este te abre las puertas para dibujar cualquier acción.',
      action: 'color'
    }
  ],
  strokes: []
};
