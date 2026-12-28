import type { DrawingLesson } from '../../types';

const ROBLOX_MANNEQUIN_MATERIALS = [
  'Lápiz celeste o HB bien suave',
  'Lápiz 2B y goma blanca',
  'Microfibra o marcador negro fino',
  'Lápiz de grafito 4B y difumino'
];

const SLUG = 'maniqui-saltando-feliz';

/** Lección B1h: Saltando Feliz (promovida desde B1-8 · 30 micro-pasos) */
export const B1H_LESSON: DrawingLesson = {
  id: 'roblox-maniqui-saltando-feliz',
  code: 'B1h',
  levelId: 'nivel-roblox-maniquies',
  order: 8,
  title: 'Saltando Feliz',
  subtitle: 'Salto aéreo con brazos abiertos en V, piernas flexionadas atrás y sombra flotante abajo',
  emoji: '⭐',
  category: 'roblox-maniquies',
  difficulty: 'Intermedio',
  durationMinutes: 20,
  materials: ROBLOX_MANNEQUIN_MATERIALS,
  coverImage: `./images/dibujo/roblox/${SLUG}-paso-30.webp`,
  stepImages: Array.from({ length: 30 }, (_, i) => `./images/dibujo/roblox/${SLUG}-paso-${i + 1}.webp`),
  steps: [
    {
      title: 'Cabeza alta inclinada de alegría',
      instruction:
        'Con lápiz celeste suave dibujá el bloque redondeado de la cabeza arriba del centro con una inclinación divertida hacia la derecha para contagiar energía desde el inicio.',
      tip: 'Dejá bastante aire libre debajo de las piernas porque todo el personaje va a flotar en el aire.',
      action: 'suave'
    },
    {
      title: 'Cruz facial y eje de impulso vertical',
      instruction:
        'Marcá la cruz facial siguiendo la inclinación de la cabeza y bajá el eje central que une cuello, cintura y cadera en la cima del salto.',
      tip: 'Mantener el centro vertical alineado con la sombra de abajo refuerza la altura del salto.',
      action: 'suave'
    },
    {
      title: 'Cuello corto y torso liviano',
      instruction:
        'Armá el cilindro del cuello y el torso reloj de arena bien estirado hacia arriba, dejando curvas claras en pecho, cintura y cadera redondeada.',
      tip: 'En un salto alegre el torso se ve erguido y abierto hacia adelante.',
      action: 'suave'
    },
    {
      title: 'Brazos levantados en gran V',
      instruction:
        'Desde los hombros proyectá ambos brazos bien abiertos y hacia arriba en forma de V simétrica, terminando en dos círculos guía para las manos arriba de la cabeza.',
      tip: 'Esta V abierta multiplica al instante la sensación de festejo y emoción.',
      action: 'suave'
    },
    {
      title: 'Muslos adelantados y piernas dobladas atrás',
      instruction:
        'Trazá los muslos proyectados hacia adelante y abajo separándose apenas, y ubicá atrás de cada uno las pantorrillas dobladas hacia arriba y afuera en escorzo.',
      tip: 'Las dos rodillas apuntando al frente crean un salto clásico y súper expresivo.',
      action: 'suave'
    },
    {
      title: 'Sombra flotante separada del cuerpo',
      instruction:
        'Dejá una franja clara de papel vacío debajo de las rodillas y dibujá abajo del todo un óvalo horizontal chato para la sombra proyectada en el piso.',
      tip: 'Cuanto más grande sea el espacio blanco entre rodillas y sombra, más alto parecerá saltar.',
      action: 'suave'
    },
    {
      title: 'Contorno mullido de la cabeza',
      instruction:
        'Con lápiz 2B afiná la cabeza respetando su inclinación hacia la derecha y las cuatro esquinas suaves, manteniendo proporciones parejas en todo el frente.',
      tip: 'Observá que la base derecha del mentón desciende un poquito más que la izquierda.',
      action: 'normal'
    },
    {
      title: 'Cuello y ejes punteados suaves',
      instruction:
        'Definí el cuello cortito bajo la barbilla y dejá trazadas muy finitas la cruz punteada del rostro y el eje vertical sobre el centro del torso.',
      tip: 'Si después dibujás una cara feliz, esos ejes te garantizan que la mirada acompañe el salto.',
      action: 'normal'
    },
    {
      title: 'Hombros elevados y pecho abierto',
      instruction:
        'Trazá el arranque de los hombros apenas levantado por el impulso de los brazos, el contorno suave del pecho y los casquetes donde encastran los brazos.',
      tip: 'Al levantar los brazos, las uniones superiores se ven ligeramente más redondeadas.',
      action: 'normal'
    },
    {
      title: 'Cintura angosta y base curva',
      instruction:
        'Definí el entalle de la cintura con su línea punteada curva y cerrá la base pélvica sobre las cúpulas elevadas de ambos muslos.',
      tip: 'Dejá que el torso se sienta apenas comprimido entre dos muslos levantados con energía.',
      action: 'normal'
    },
    {
      title: 'Brazo izquierdo elevado y mano en C',
      instruction:
        'Contorneá el brazo izquierdo subiendo hacia arriba y a la izquierda con su división media en el codo, el tubito de la muñeca y la pinza en C abierta al cielo.',
      tip: 'Asegurate de que la pinza izquierda no tape la línea de la cabeza.',
      action: 'normal'
    },
    {
      title: 'Brazo derecho en alto y simetría',
      instruction:
        'Dibujá el brazo derecho elevándose hacia la derecha con el mismo grosor, la unión curva del codo, la muñeca estrecha y su pinza en C abierta arriba.',
      tip: 'Compará que ambas manos lleguen a alturas parecidas aunque se inclinen levemente.',
      action: 'normal'
    },
    {
      title: 'Muslos adelantados en perspectiva',
      instruction:
        'Trazá los dos muslos saliendo en diagonal hacia adelante con topes superiores bien curvos, caras frontales claras y paredes laterales sombreadas a los costados.',
      tip: 'Los muslos se acortan un poco en altura por venir inclinados hacia vos.',
      action: 'normal'
    },
    {
      title: 'Rodillas al frente y quiebre inferior',
      instruction:
        'Marcá los biseles frontales de ambas rodillas donde los muslos alcanzan su punto más cercano y dejá preparada la cara inferior sombreada bajo cada una.',
      tip: 'Dibujar bien los bordes inferiores de la rodilla vende el efecto de altura aérea.',
      action: 'normal'
    },
    {
      title: 'Pantorrillas y pies escondidos atrás',
      instruction:
        'Detrás de cada muslo sacá hacia los costados los bloques doblados de las pantorrillas y las punteras redondeadas de los pies recogidos hacia arriba.',
      tip: 'Mostrar solo las esquinas de pantorrillas y pies refuerza muchísimo la profundidad del salto.',
      action: 'normal'
    },
    {
      title: 'Óvalo amplio de sombra lejana',
      instruction:
        'Trazá suavemente el óvalo chato de la sombra bien abajo centrado debajo del eje del cuerpo, dejando aire limpio entre las rodillas y el suelo.',
      tip: 'Hacelo un poco más suave y difuminado que en las poses de pie porque el cuerpo está lejos del piso.',
      action: 'normal'
    },
    {
      title: 'Entintado de la cabeza inclinada',
      instruction:
        'Con microfibra negra pasá en limpio el contorno redondeado de la cabeza cuidando su inclinación dulce, sin entintar la cruz facial interior.',
      tip: 'Girar el cuaderno te ayuda a lograr curvas largas y suaves de una sola pasada.',
      action: 'firme'
    },
    {
      title: 'Entintado de cuello y torso',
      instruction:
        'Repasá el cilindro del cuello, los hombros, el busto, la cintura fina y la curva inferior sobre la cadera con trazo seguro.',
      tip: 'Mantené limpias las uniones internas para conservar el aire ligero de la pose.',
      action: 'firme'
    },
    {
      title: 'Entintado del brazo izquierdo en V',
      instruction:
        'Entintá el brazo izquierdo elevado, la anilla del codo, la muñeca delgada y los bordes redondeados de la pinza en C orientada hacia arriba.',
      tip: 'Un trazo preciso en la abertura de la herradura vuelve súper clara la mano en alto.',
      action: 'firme'
    },
    {
      title: 'Entintado del brazo derecho en V',
      instruction:
        'Definí el brazo derecho alzado en simetría con su división media, el tubito de la muñeca y la pinza en C cuidando que ambos bordes tengan igual grosor.',
      tip: 'Cuidá la separación visual entre el hombro derecho y el mentón de la cabeza.',
      action: 'firme'
    },
    {
      title: 'Entintado de las cúpulas de muslo',
      instruction:
        'Pasá a tinta los arcos superiores curvos de los dos muslos y la línea firme del centro donde casi se tocan por el ángulo del salto.',
      tip: 'Hacé bien decididas las curvas superiores para acentuar el impulso hacia adelante.',
      action: 'firme'
    },
    {
      title: 'Entintado de rodillas y caras bajas',
      instruction:
        'Remarcá las aristas frontales y las bases inferiores visibles de ambas rodillas donde los muslos se doblan con fuerza hacia atrás.',
      tip: 'Respetar las dos líneas inferiores en ángulo da mucha solidez geométrica.',
      action: 'firme'
    },
    {
      title: 'Entintado de pantorrillas dobladas',
      instruction:
        'Entintá las secciones traseras de ambas pantorrillas y las esquinitas de los pies que asoman detrás de los muslos recogidos.',
      tip: 'Dejá secar unos segundos la microfibra antes de usar la goma blanca.',
      action: 'firme'
    },
    {
      title: 'Borrado total de líneas celestes',
      instruction:
        'Con goma blanca borrá delicadamente toda la construcción celeste y trazos sobrantes dejando la silueta en tinta negra limpia y las rayitas punteadas finas.',
      tip: 'Cuidá que toda la franja vacía entre rodillas y sombra quede impecablemente blanca.',
      action: 'goma'
    },
    {
      title: 'Sombra ligera en la cabeza aérea',
      instruction:
        'Sombreá suavemente el borde izquierdo y la parte inferior de la cabeza manteniendo una zona de luz amplia en el frente superior derecho.',
      tip: 'Evitá apretar demasiado para que la figura mantenga una sensación liviana y festiva.',
      action: 'color'
    },
    {
      title: 'Volumen bajo el cuello y busto',
      instruction:
        'Oscurecé la franja bajo el mentón, aplicá gris sutil bajo el pecho y marcá los costados de la cintura para dar forma al torso en el aire.',
      tip: 'Un toque claro sobre los hombros sugiere luz brillante desde arriba.',
      action: 'color'
    },
    {
      title: 'Sombras tubulares en brazos en V',
      instruction:
        'Sombreá la cara inferior de ambos brazos alzados, los pliegues sutiles de los codos y el arco interno de las dos pinzas en C abiertas.',
      tip: 'Dejar luminosos los bordes superiores refuerza el efecto de luz solar en el salto.',
      action: 'color'
    },
    {
      title: 'Profundidad en muslos y caras bajas',
      instruction:
        'Aplicá trazos suaves en las paredes laterales externas de los dos muslos y oscurecé ligeramente la cara inferior doblada bajo cada rodilla.',
      tip: 'Esas caras inferiores oscuras son las que hacen sentir que las rodillas flotan arriba.',
      action: 'color'
    },
    {
      title: 'Sombreado de pantorrillas recogidas',
      instruction:
        'Pintá las pantorrillas y pies que asoman atrás con un gris medio un poco más oscuro para empujarlos claramente detrás de los muslos frontales.',
      tip: 'Hacer más oscura la zona posterior crea profundidad inmediata sin recargar líneas.',
      action: 'color'
    },
    {
      title: 'Sombra flotante suave y acabado',
      instruction:
        'Rellená el óvalo del piso bien abajo con pasadas horizontales ligeras que se difuminan rápido hacia las puntas, y revisá que el espacio aéreo esté impecable.',
      tip: 'Este salto feliz queda genial para celebrar victorias en cualquier juego tipo obby.',
      action: 'color'
    }
  ],
  strokes: []
};
