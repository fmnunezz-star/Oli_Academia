import type { DrawingLesson } from '../../types';

const ROBLOX_SCENE_MATERIALS = [
  'Lápiz celeste o HB suave',
  'Lápiz 2B y goma blanca',
  'Microfibra o marcador negro fino',
  'Lápices o marcadores de colores'
];

const SLUG = 'escena-obby-colores-nubes';

/** Lección B10b: Obby de Colores en las Nubes (30 micro-pasos) */
export const B10B_LESSON: DrawingLesson = {
  id: 'roblox-escena-obby-colores-nubes',
  code: 'B10b',
  levelId: 'nivel-roblox-escenas',
  order: 91,
  title: 'Obby de Colores en las Nubes',
  subtitle: 'Pista flotante en zigzag con bloques pastel, plataformas a cuadros, arcoíris meta y avatar saltando',
  emoji: '🌈',
  category: 'roblox-escenas',
  difficulty: 'Intermedio',
  durationMinutes: 26,
  materials: ROBLOX_SCENE_MATERIALS,
  coverImage: `./images/dibujo/roblox/${SLUG}-paso-30.webp`,
  stepImages: Array.from({ length: 30 }, (_, i) => `./images/dibujo/roblox/${SLUG}-paso-${i + 1}.webp`),
  steps: [
    {
      title: 'Recorrido en zigzag por el cielo',
      instruction:
        'Con lápiz celeste suave trazá una curva en forma de S que arranque abajo a la izquierda, doble a la derecha, regrese a la izquierda y termine arriba en la meta.',
      tip: 'Esta línea invisible ordena todo el circuito para que los saltos suban con claridad.',
      action: 'suave'
    },
    {
      title: 'Nube de inicio y primeros cuatro cubos',
      instruction:
        'En el arranque apoyá un óvalo amplio para la nube baja y alineá cuatro bloquecitos en perspectiva que vayan trepando hacia el centro derecho.',
      tip: 'Mantené iguales las inclinaciones laterales de cada bloque para respetar la vista isométrica.',
      action: 'suave'
    },
    {
      title: 'Nube derecha y cubo rosa grande',
      instruction:
        'Sumá un óvalo esponjoso más chico en el costado derecho y ubicá encima un prisma rosa bien alto desde donde va a saltar el personaje.',
      tip: 'Alternar bloques chatos con cubos altos vuelve el obby mucho más divertido de recorrer.',
      action: 'suave'
    },
    {
      title: 'Plataformas medias y escalones flotantes',
      instruction:
        'Hacia el centro marcá una serie de losas delgadas en zigzag, la rampa rayada que sube a la izquierda y el tramito corto de escaloncitos rosados y celestes.',
      tip: 'Dejá una separación parejita entre cada tabla para que parezca un verdadero salto aéreo.',
      action: 'suave'
    },
    {
      title: 'Cubos lilas, nube meta y arco iris',
      instruction:
        'A la izquierda dibujá un óvalo con dos cubos grandes y arriba a la derecha colocá la nube alta coronada por un arco semicircular con su estrellita guía.',
      tip: 'Asegurate de que el arco de la meta quede bien centrado sobre la plataforma final.',
      action: 'suave'
    },
    {
      title: 'Avatar saltando de alegría',
      instruction:
        'Justo sobre el cubo rosa grande esbozá la cabeza redonda, el torso chiquito, los dos brazos abiertos hacia arriba y las piernitas dobladas en pleno brinco.',
      tip: 'Separar apenas las zapatillas del borde del cubo transmite al toque que está suspendida en el aire.',
      action: 'suave'
    },
    {
      title: 'Bloques de arranque en perspectiva',
      instruction:
        'Con grafito definí las tres caras visibles de cada cubo inicial: el rosa de salida, el durazno bajo, el amarillo alto y el crema plano que conecta con el bloque grande.',
      tip: 'Pintá apenas más firme la arista frontal de cada cubo para que salte de la hoja.',
      action: 'normal'
    },
    {
      title: 'Volumen algodonoso de la nube inferior',
      instruction:
        'Contorneá la nube de abajo con ondas redonditas encimadas y algunas pancitas internas que abracen suavemente la base de los primeros bloques.',
      tip: 'Curvas anchas afuera y más pequeñas en los costados logran una nube súper esponjosa.',
      action: 'normal'
    },
    {
      title: 'Nube derecha y bloque de salto',
      instruction:
        'Definí los rulos blandos de la nube derecha envolviendo el cubo rosa alto y trazá las caras lisas de esa plataforma protagonista.',
      tip: 'Hacé que la parte derecha de la nube asome más allá del cubo para equilibrar el peso visual.',
      action: 'normal'
    },
    {
      title: 'Avatar con dos colitas en pleno salto',
      instruction:
        'Bocetá el flequillo con sus dos colitas volando, la carita sonriente, la remera pastel, el short corto y las dos piernas Roblox en diagonal dinámica.',
      tip: 'Incliná las dos colitas hacia afuera para acompañar la energía del salto.',
      action: 'normal'
    },
    {
      title: 'Losas pastel y tablero rayado',
      instruction:
        'Armá la losa celeste, la verde menta, los escaloncitos angostos flotantes y el trampolín cuadrado decorado con franjas diagonales.',
      tip: 'Trazá primero la cara superior plana y después bajá el espesor chiquito en las esquinas.',
      action: 'normal'
    },
    {
      title: 'Cubos lilas y piso a cuadros',
      instruction:
        'Dibujá los dos cubos grandes de la izquierda con la cara superior del segundo dividida en una cuadrícula de rombos tipo tablero y su nube envolvente.',
      tip: 'Dividí cada lado en tres partes iguales para que los cuadritos queden parejos en perspectiva.',
      action: 'normal'
    },
    {
      title: 'Nube izquierda flotante y cubito suelto',
      instruction:
        'Sumá la nube más chica arriba a la izquierda y el mini bloque rosa inclinado que flota cerca de ella como adorno del recorrido.',
      tip: 'Dejar esa nube sin obstáculos encima da respiro al cielo y refuerza la altura.',
      action: 'normal'
    },
    {
      title: 'Tramo superior de barras angostas',
      instruction:
        'Trazá los tres escaloncitos largos —lila, amarillo y rosa— que suben ordenados como puente aéreo hacia la gran plataforma de llegada.',
      tip: 'Alineá los tres en la misma diagonal hacia arriba para guiar la mirada derecho a la estrella.',
      action: 'normal'
    },
    {
      title: 'Nube final, arco iris y estrella',
      instruction:
        'Definí el podio cuadrado sobre la nube superior, los dos arcos paralelos divididos en bandas de colores y la estrella dorada de cinco puntas en lo más alto.',
      tip: 'Mantené el grosor de las bandas del arco constante desde el suelo hasta el tope.',
      action: 'normal'
    },
    {
      title: 'Nube lateral y destellos mágicos',
      instruction:
        'Agregá la nube redondeada flotando a la derecha de la meta y repartí estrellitas de cuatro puntas y puntitos por todo el recorrido aéreo.',
      tip: 'Alterná destellos grandes y mínimos para crear un brillo equilibrado alrededor del obby.',
      action: 'normal'
    },
    {
      title: 'Entintado de nube baja y bloques iniciales',
      instruction:
        'Con microfibra negra repasá en limpio las aristas rectas de los primeros cuatro cubos pastel y los bordes curvos de la nube inferior.',
      tip: 'Frená la línea de los cubos donde la nube pasa por delante para que parezcan apoyados adentro.',
      action: 'firme'
    },
    {
      title: 'Entintado de la nube derecha y el avatar',
      instruction:
        'Pasá en limpio la gran plataforma rosa, su nube compañera y toda la silueta alegre de la nena Roblox con sus brazos en alto.',
      tip: 'Cuidá los trazos chiquitos de la sonrisa y los deditos para que el gesto quede impecable.',
      action: 'firme'
    },
    {
      title: 'Entintado de las losas centrales',
      instruction:
        'Entintá las placas celeste y verde, las rayas del cuadrado inclinado y cada escaloncito flotante de la zona media.',
      tip: 'Hacé las líneas de las rayas internas apenas más suaves que el borde exterior del bloque.',
      action: 'firme'
    },
    {
      title: 'Entintado de los cubos lilas y la cuadrícula',
      instruction:
        'Remarcá las paredes del cubo lila grande, las divisiones del tablero a cuadros y la nube esponjosa que los sostiene.',
      tip: 'Apoyá bien el costado de la mano para sacar diagonales limpias en los cuadritos.',
      action: 'firme'
    },
    {
      title: 'Entintado de la nube lejana y barras finales',
      instruction:
        'Pasá en limpio la nubecita de atrás, el bloque rosa suelto y los tres escalones angostos que conectan con la cima.',
      tip: 'Dejá que cada escalón flote nítido sobre el blanco limpio del cielo.',
      action: 'firme'
    },
    {
      title: 'Entintado del arco iris y la estrella meta',
      instruction:
        'Entintá la nube superior, el podio blanco, cada banda curva del arco iris y la estrella de cinco puntas en el centro.',
      tip: 'Pasá primero los contornos externos del arco y después las líneas internas bien juntitas.',
      action: 'firme'
    },
    {
      title: 'Entintado de destellos y nube derecha alta',
      instruction:
        'Cerrá la tinta repasando la nube lateral, las estrellitas de cuatro puntas y algunos remolinos finitos en las panzas de las nubes.',
      tip: 'Dejá los puntitos flotantes sin contorno negro para pintarlos directo con color pastel.',
      action: 'firme'
    },
    {
      title: 'Borrado de todas las guías celestes',
      instruction:
        'Borrá suavemente la línea curva de ruta y cada óvalo guía celeste con la goma blanca hasta dejar la tinta limpia y fresca.',
      tip: 'Revisá los interiores de las nubes: si no queda nada de lápiz se ven muchísimo más blancas.',
      action: 'goma'
    },
    {
      title: 'Bloques cálidos y sombra celeste inferior',
      instruction:
        'Coloreá los cubos iniciales en rosa, durazno, amarillo manteca y crema, y sombreá en celeste cielo muy suave la base de la nube baja.',
      tip: 'Oscurecé apenas la cara derecha de cada cubo para reforzar la dirección de la luz.',
      action: 'color'
    },
    {
      title: 'Nube derecha y avatar colorido',
      instruction:
        'Pintá el bloque protagonista en rosa suave, la nube en blanco crema con borde celeste y vestí al avatar con buzo lila-rosa, short celeste y pelito castaño claro.',
      tip: 'La parte alta de las nubes queda del color natural del papel para sentirse iluminada.',
      action: 'color'
    },
    {
      title: 'Losas menta, celeste y trampolín arcoíris',
      instruction:
        'Rellená la placa central en verde menta, la vecina en celeste, los escaloncitos en turquesa y corales, y alterná los colores pastel en la baldosa rayada.',
      tip: 'Usá presión parejita en las caras superiores y un poquito más firme en los cantos.',
      action: 'color'
    },
    {
      title: 'Cubos lilas y tablero amarillo-violeta',
      instruction:
        'Dale lavanda pastel al cubo grande y alterná cuadraditos lilas y amarillo manteca en la plataforma superior con sombra azulada en su nube.',
      tip: 'El contraste suave entre violeta y amarillo hace que esa curva del circuito resalte enseguida.',
      action: 'color'
    },
    {
      title: 'Arco meta, estrella dorada y puente',
      instruction:
        'Coloreá los tres peldaños en lila, amarillo y rosa, las bandas del arco iris en pastel suave y encendé la estrella de la cima con amarillo dorado.',
      tip: 'Dejá un diminuto brillo blanco en el centro de la estrella para que parezca luminosa.',
      action: 'color'
    },
    {
      title: 'Brillos del cielo y toque final etéreo',
      instruction:
        'Sombreá en celeste muy leve debajo del recorrido en diagonal y sumá puntitos pastel y toques amarillos en las estrellitas para terminar el mundo de nubes.',
      tip: 'Frotá muy suave el lápiz celeste siguiendo la dirección de los saltos para unir toda la escena.',
      action: 'color'
    }
  ],
  strokes: []
};
