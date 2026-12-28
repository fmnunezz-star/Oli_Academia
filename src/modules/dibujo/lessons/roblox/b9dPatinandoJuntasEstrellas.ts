import type { DrawingLesson } from '../../types';

const ROBLOX_DUO_MATERIALS = [
  'Lápiz celeste o HB suave',
  'Lápiz 2B y goma blanca',
  'Microfibra o marcador negro fino',
  'Lápices o marcadores de colores'
];

const SLUG = 'duo-patinando-juntas-estrellas';

/** Lección B9d: Patinando Juntas con Estrellas (30 micro-pasos) */
export const B9D_LESSON: DrawingLesson = {
  id: `roblox-${SLUG}`,
  code: 'B9d',
  levelId: 'nivel-roblox-duos',
  order: 83,
  title: 'Patinando Juntas con Estrellas',
  subtitle: 'Dos amigas Roblox patinando tomadas de la mano sobre patines de cuatro ruedas con estrellas pastel',
  emoji: '🛼',
  category: 'roblox-duos',
  difficulty: 'Intermedio',
  durationMinutes: 27,
  materials: ROBLOX_DUO_MATERIALS,
  coverImage: `./images/dibujo/roblox/${SLUG}-paso-30.webp`,
  stepImages: Array.from({ length: 30 }, (_, i) => `./images/dibujo/roblox/${SLUG}-paso-${i + 1}.webp`),
  steps: [
    {
      title: 'Dos cabezas separadas en deslizamiento',
      instruction:
        'Con lápiz celeste suave dibujá las dos cabezas redondeadas un poco separadas entre sí con sus ejes verticales para dar espacio a los brazos unidos.',
      tip: 'Dejá bastante margen a izquierda y derecha para los brazos abiertos y los patines.',
      action: 'suave'
    },
    {
      title: 'Líneas de mirada y hombros inclinados',
      instruction:
        'Marcá la curva media de los ojos en cada cabeza y agregá las rectas de hombros con leve ritmo hacia el centro para transmitir movimiento alegre.',
      tip: 'Inclinando los torsos sutilmente hacia adentro el deslizamiento se siente más real.',
      action: 'suave'
    },
    {
      title: 'Buzo lila, pollera, chaqueta y short',
      instruction:
        'Armá a la izquierda el torso del buzo varsity con pollera amplia, y a la derecha la chaqueta corta manteca sobre el short de jean celeste.',
      tip: 'Variar el largo de las prendas le da frescura y contraste a las dos patinadoras.',
      action: 'suave'
    },
    {
      title: 'Brazos de equilibrio y manos tomadas',
      instruction:
        'Extendé ambos brazos exteriores hacia afuera para equilibrar el giro y uní las dos manos interiores bien al medio con un círculo suave donde se agarran.',
      tip: 'Hacer los brazos exteriores abiertos enseguida comunica la sensación de patinar.',
      action: 'suave'
    },
    {
      title: 'Piernas en movimiento y cuatro patines',
      instruction:
        'Planteá las piernas alternadas en paso de patinaje con los pies exteriores despegándose apenas y cuatro óvalos grandes abajo para las botas y ruedas.',
      tip: 'Incliná la bota exterior de cada amiga para mostrar el impulso hacia adelante.',
      action: 'suave'
    },
    {
      title: 'Peinados dinámicos, estrellas y sombra',
      instruction:
        'Ubicá el arco de la cola alta con moño a la izquierda, los dos rodetes esponjosos a la derecha, dos estrellitas sueltas y la sombra horizontal larga.',
      tip: 'Las dos estrellas pequeñas equilibran el aire libre a los costados de los hombros.',
      action: 'suave'
    },
    {
      title: 'Carita serena de la patinadora izquierda',
      instruction:
        'Con lápiz de grafito suavizá las mejillas de la chica izquierda y trazá sus grandes ojos gris-celestes brillantes con sonrisa dulce.',
      tip: 'Orientar apenas las pupilas hacia su amiga conecta enseguida a las dos figuras.',
      action: 'normal'
    },
    {
      title: 'Carita feliz de la patinadora derecha',
      instruction:
        'Dibujá en la amiga derecha sus ojos almendrados marrones con pestañas marcadas, cejas expresivas y boca abierta en una risa entusiasta.',
      tip: 'Mantené las mejillas redondeadas y un rubor tenue en el centro del rostro.',
      action: 'normal'
    },
    {
      title: 'Cola alta con moño menta',
      instruction:
        'Bocetá el flequillo suave, el moño grande en verde menta arriba y la cola larga ondulada que se abre hacia la izquierda por el envión.',
      tip: 'Curvá las puntas de la cola hacia afuera para reforzar la velocidad del paseo.',
      action: 'normal'
    },
    {
      title: 'Rodetes rizados y hebillas de estrella',
      instruction:
        'Armá los dos rodetes redondos de textura enrulada, los ricitos sueltos sobre la frente y tres pequeñas estrellitas sujetando las bases de los puffs.',
      tip: 'Trazá el borde exterior de cada rodete con curvas chiquitas en forma de nube.',
      action: 'normal'
    },
    {
      title: 'Buzo varsity lila y brazo extendido',
      instruction:
        'Definí las franjas blancas de las mangas, los puños acanalados, el cuello y la mano exterior en C junto con la estrellita que flota debajo de la cola.',
      tip: 'El borde grueso en el puño recuerda a los clásicos buzos colegiales retro.',
      action: 'normal'
    },
    {
      title: 'Chaqueta manteca, remera menta y manos juntas',
      instruction:
        'Dibujá las solapas, botones y bolsillos de la campera corta sobre la remera menta, resolviendo el agarre de ambas manos al centro y la estrella derecha.',
      tip: 'Simplificá el cruce de dedos mostrando dos curvas suaves que se abrazan.',
      action: 'normal'
    },
    {
      title: 'Pollera blanca tableada en vuelo',
      instruction:
        'Trazá la caída acampanada y los pliegues anchos de la pollera izquierda con una curvita de movimiento hacia el lado exterior.',
      tip: 'Curvar un poquito el ruedo acompañando la pierna trasera da más dinamismo.',
      action: 'normal'
    },
    {
      title: 'Short celeste con bolsillos y ruedo',
      instruction:
        'Definí la pretina con botón central, las costuras de los bolsillos y los dobleces del short denim que viste la patinadora derecha.',
      tip: 'Mantené las dos piernas bien definidas debajo del borde recto del jean.',
      action: 'normal'
    },
    {
      title: 'Medias a rayas y patines rosas',
      instruction:
        'Pasá en grafito las piernas izquierdas con medias altas rayadas y dibujá los dos patines rosas con cordones cruzados y cuatro ruedas crema por bota.',
      tip: 'Poné las dos ruedas delanteras un poquito más abajo para mostrar perspectiva.',
      action: 'normal'
    },
    {
      title: 'Medias cortas y patines celestes',
      instruction:
        'Completá las piernas derechas con medias blancas dobladas y ambos patines celestes con cordones, freno frontal y cuatro ruedas rosas por cada bota.',
      tip: 'Contá cuatro ruedas redondas en cada patín antes de pasar a la microfibra.',
      action: 'normal'
    },
    {
      title: 'Entintado de ambas expresiones',
      instruction:
        'Con microfibra negra repasá los mentones, ojos brillantes, pestañas definidas, cejas suaves y ambas sonrisas manteniendo los brillos blancos.',
      tip: 'Un contorno delicado en el borde interior de la boca abierta le suma frescura.',
      action: 'firme'
    },
    {
      title: 'Entintado de cola alta y moño menta',
      instruction:
        'Entintá el flequillo, el moño grande arriba y las mechas onduladas de la cola izquierda levantando la punta al terminar cada rizo.',
      tip: 'Dibujá la estrella flotante izquierda con un trazo liviano y continuo.',
      action: 'firme'
    },
    {
      title: 'Entintado de rodetes rizados y estrellas',
      instruction:
        'Pasá en limpio la silueta nubosa de los dos rodetes oscuros, los rulos cortos de la frente y las tres hebillas con forma de estrella.',
      tip: 'No hace falta sobrecargar de líneas el interior de los puffs: dejá aire para el color.',
      action: 'firme'
    },
    {
      title: 'Entintado del lado superior izquierdo',
      instruction:
        'Repasá el buzo lila con sus rayas de manga, la pollera blanca, el brazo exterior abierto y la parte izquierda del agarre central de manos.',
      tip: 'Asegurate de que las tablas de la pollera frenen justas bajo el elástico del buzo.',
      action: 'firme'
    },
    {
      title: 'Entintado del lado superior derecho',
      instruction:
        'Entintá la chaqueta manteca con sus bolsillos y botones, la remera menta, el short celeste, la mano derecha extendida y la estrella lateral.',
      tip: 'Fijate que las costuras finitas del jean tengan menos presión que el contorno.',
      action: 'firme'
    },
    {
      title: 'Entintado de piernas y patines rosas',
      instruction:
        'Definí las piernas izquierdas, las rayas de las medias altas, los cordones cruzados de las botas rosas y los aros concéntricos de las ocho ruedas crema.',
      tip: 'Una elipse chiquita en el centro de cada rueda crea el eje al instante.',
      action: 'firme'
    },
    {
      title: 'Entintado de piernas y patines celestes',
      instruction:
        'Cerrá con tinta las piernas derechas, las medias cortas, los patines celestes y sus ocho ruedas rosas listas para deslizarse.',
      tip: 'Revisá que las botas queden secas antes de acercar la goma blanca.',
      action: 'firme'
    },
    {
      title: 'Limpieza de guías celestes',
      instruction:
        'Borrá suavemente con la goma blanca todas las guías celestes y restos de lápiz hasta dejar impecables los contornos de las dos patinadoras y las ruedas.',
      tip: 'Cuidá los cordones finitos sosteniendo el papel firme alrededor de las botas.',
      action: 'goma'
    },
    {
      title: 'Dos tonos de piel y miradas brillantes',
      instruction:
        'Pintá la piel clara rosada a la izquierda y la piel morena cálida a la derecha con rubor suave en las mejillas, completando el iris gris azulado y el marrón.',
      tip: 'Los tonos distintos de piel hacen lucir increíble el contraste de todo el dúo.',
      action: 'color'
    },
    {
      title: 'Cola rubia fresa y puffs chocolate',
      instruction:
        'Coloreá la melena izquierda en rubio frutilla pastel con moño verde menta, y pintá los rodetes derechos en marrón chocolate dejando las hebillas en amarillo.',
      tip: 'Dejá arcos claros arriba de los puffs para simular el brillo natural de los rulos.',
      action: 'color'
    },
    {
      title: 'Buzo lila, pollera y estrella izquierda',
      instruction:
        'Aplicá lavanda suave en el buzo dejando blancas las bandas, sombreá con gris delicado las tablas de la pollera y rellená la estrella en amarillo manteca.',
      tip: 'Un sombreado sutil bajo el mentón separa el cuello de la prenda colegial.',
      action: 'color'
    },
    {
      title: 'Chaqueta crema, menta y short celeste',
      instruction:
        'Pintá la chaqueta derecha en manteca clarito, la remera en verde menta, el short en azul cielo suave y la estrellita derecha en amarillo cálido.',
      tip: 'Oscurecé apenas la sombra en los dobleces del denim para ganar textura.',
      action: 'color'
    },
    {
      title: 'Medias a rayas y patines rosas',
      instruction:
        'Coloreá las piernas izquierdas, las rayitas suaves de las medias altas y los patines rosas con sus cordones cruzados y ocho ruedas crema.',
      tip: 'Usá el tono más oscuro de la gama en las suelas y los talones para marcar volumen.',
      action: 'color'
    },
    {
      title: 'Patines celestes y sombra final',
      instruction:
        'Terminá pintando los patines derechos en celeste pastel con sus ruedas rosas y rellená la elipse suave del suelo con trazos horizontales muy livianos.',
      tip: 'Un gris más firme justo debajo de las ruedas de apoyo refuerza el movimiento.',
      action: 'color'
    }
  ],
  strokes: []
};
