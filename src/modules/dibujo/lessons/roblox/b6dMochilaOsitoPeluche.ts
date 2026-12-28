import type { DrawingLesson } from '../../types';

const ROBLOX_ACCESSORY_MATERIALS = [
  'Lápiz celeste o HB suave',
  'Lápiz 2B y goma blanca',
  'Microfibra o marcador negro fino',
  'Lápices o marcadores de colores'
];

const SLUG = 'accesorio-mochila-osito-peluche';

/** Lección B6d: Mochila de Osito de Peluche (30 micro-pasos) */
export const B6D_LESSON: DrawingLesson = {
  id: `roblox-${SLUG}`,
  code: 'B6d',
  levelId: 'nivel-roblox-accesorios',
  order: 53,
  title: 'Mochila de Osito de Peluche',
  subtitle: 'Mochila Roblox de peluche miel con carita bordada, bolsillo frontal con moño rosa, manija y tiras crema',
  emoji: '🧸',
  category: 'roblox-accesorios',
  difficulty: 'Intermedio',
  durationMinutes: 22,
  materials: ROBLOX_ACCESSORY_MATERIALS,
  coverImage: `./images/dibujo/roblox/${SLUG}-paso-30.webp`,
  stepImages: Array.from({ length: 30 }, (_, i) => `./images/dibujo/roblox/${SLUG}-paso-${i + 1}.webp`),
  steps: [
    {
      title: 'Eje frontal y óvalo de la cabecita',
      instruction:
        'Con lápiz celeste suave marcá un eje vertical apenas adelantado hacia la izquierda y apoyá un óvalo ancho y tierno para la cabeza de la mochila osito.',
      tip: 'Correr un poquito el eje hacia la izquierda deja el espacio necesario para mostrar la espalda y las tiras.',
      action: 'suave'
    },
    {
      title: 'Orejas redondas y óvalo del hocico',
      instruction:
        'Ubicá un círculo en cada lado alto de la cabeza para las orejitas y dibujá al frente un óvalo horizontal chiquito para el hocico crema.',
      tip: 'Separar bien las orejas aumenta al toque la dulzura del osito de peluche.',
      action: 'suave'
    },
    {
      title: 'Cuerpo rechoncho y lateral en 3/4',
      instruction:
        'Debajo de la cabeza armá un óvalo grande para la pancita redonda y sacá hacia la derecha una curva profunda marcando la caja trasera de la mochila.',
      tip: 'Esa pared lateral derecha es la que transforma un peluche común en una mochila real.',
      action: 'suave'
    },
    {
      title: 'Brazos cortitos y patitas sentadas',
      instruction:
        'Planteá dos óvalos chicos a los lados para los bracitos blanditos y dos óvalos algo más anchos al frente y abajo para las patitas apoyadas.',
      tip: 'Inclinar apenas la patita izquierda hacia afuera logra una postura tierna y natural.',
      action: 'suave'
    },
    {
      title: 'Arco del bolsillo frontal y moño rosa',
      instruction:
        'Sobre la panza marcá un arco amplio para el bolsillo delantero con cierre y colocá un rectángulo redondeado en la izquierda para el moñito del tirador.',
      tip: 'Seguir la curvatura redondeada de la barriga integra el cierre sin que parezca pegado encima.',
      action: 'suave'
    },
    {
      title: 'Manija superior, tiras y sombra',
      instruction:
        'Coroná la cabeza con una elipse para la manija crema, trazá una curva larga a la derecha para la correa acolchada y sumá la sombra suave bajo las patitas.',
      tip: 'Hacer que la correa se curve hacia atrás y baje hasta la base le da mucha profundidad al diseño.',
      action: 'suave'
    },
    {
      title: 'Expresión dulce del hocico y los ojos',
      instruction:
        'Con lápiz de grafito bocetá el hocico crema con la nariz redondeada, la boquita en doble curva y dos ojitos oscuros brillantes bien separados.',
      tip: 'Dejar un brillito blanco chiquito arriba en cada ojo vuelve la mirada súper viva y amigable.',
      action: 'normal'
    },
    {
      title: 'Orejas mullidas y costura superior',
      instruction:
        'Definí el contorno felpudo de las dos orejas con sus centros crema ahuecados, la parte alta de la cabeza y la costura vertical sutil del peluche.',
      tip: 'Curvá un poco los trazos cortos de los costados para sugerir el pelo blandito del peluche.',
      action: 'normal'
    },
    {
      title: 'Mejillas peluditas del contorno facial',
      instruction:
        'Redondeá los cachetes esponjosos bajando desde las orejas hacia el pecho y dejá un espacio liviano debajo del hocico para el mentón suave.',
      tip: 'Dos mechoncitos leves en los bordes de los cachetes resaltan el efecto de peluche real.',
      action: 'normal'
    },
    {
      title: 'Manija superior y arranque de correas',
      instruction:
        'Dibujá la cinta doblada de la manija crema arriba de la cabeza y el nacimiento de la correa izquierda asomando apenas por detrás de la nuca.',
      tip: 'Mostrar el grosor interior de la manija evita que parezca una simple línea plana.',
      action: 'normal'
    },
    {
      title: 'Cierre principal y correa derecha acolchada',
      instruction:
        'Bajá el cierre dentado por el costado derecho de la mochila y dibujá la correa crema ancha con costura de refuerzo y su hebilla plástica.',
      tip: 'En el cruce de la correa dibujá un cuadradito con una cruz adentro para imitar la costura real.',
      action: 'normal'
    },
    {
      title: 'Punta de ajuste inferior de la correa',
      instruction:
        'Continuá la cinta angosta saliendo debajo de la hebilla con la puntita doblada hacia abajo y conectá la lengüeta lateral cosida al cuerpo.',
      tip: 'Este pequeño detalle realista hace que la mochila se vea súper cuidada y completa.',
      action: 'normal'
    },
    {
      title: 'Bracito izquierdo blando y redondeado',
      instruction:
        'Trazá el brazo corto que cae al costado izquierdo del oso con forma de gota mullida y sin dedos marcados, fiel al estilo de los peluches clásicos.',
      tip: 'Apoyá la base suavemente junto a la curva de la patita para unir todo el bloque.',
      action: 'normal'
    },
    {
      title: 'Bolsillo delantero, cierre y moño coqueto',
      instruction:
        'Definí el ribete del cierre curvo en la barriga, el tirador metálico chiquito, el moño rosa de dos colas atado al deslizador y la costura central.',
      tip: 'Marcá dientecitos cortos y parejos en el cierre para dar textura sin recargar el frente.',
      action: 'normal'
    },
    {
      title: 'Bracito derecho y bolsillo lateral oculto',
      instruction:
        'Bocetá el brazo derecho descansando frente a la costura lateral y sumá el borde curvo del bolsillito plano sobre el costado derecho de la mochila.',
      tip: 'Dejar que el brazo tape un poquito la unión del cierre refuerza la sensación de volumen.',
      action: 'normal'
    },
    {
      title: 'Patitas sentadas y óvalos de almohadilla',
      instruction:
        'Cerrá la base con las dos patitas redondas apoyadas al frente, incluyendo los óvalos crema en cada suela, y ajustá la curva de la cola trasera.',
      tip: 'La patita izquierda gira ligeramente hacia afuera y la derecha apunta más de frente.',
      action: 'normal'
    },
    {
      title: 'Entintado de la cabeza, ojos y hocico',
      instruction:
        'Con microfibra negra pasá en limpio el contorno felpudo de la cabeza, ambas orejas con su centro crema, los ojitos rellenos con brillo y la sonrisa.',
      tip: 'Conservá bien blanco el brillito circular dentro de cada ojo negro antes de rellenar.',
      action: 'firme'
    },
    {
      title: 'Entintado de la manija y correa trasera',
      instruction:
        'Repasá la asa superior doblada y el arranque de la correa izquierda que asoma detrás del contorno superior de la cabeza del osito.',
      tip: 'Mantené las dos líneas de la manija bien firmes y paralelas en toda la curva.',
      action: 'firme'
    },
    {
      title: 'Entintado del lateral, cierre y correa',
      instruction:
        'Definí el lomo derecho de la mochila, el cierre grande con sus marquitas finas, la correa crema acolchada, la hebilla y la punta suelta.',
      tip: 'Usá trazos livianos para los dientecitos del cierre y el bordado en cruz del tirante.',
      action: 'firme'
    },
    {
      title: 'Entintado del bracito izquierdo',
      instruction:
        'Pasá en limpio la silueta tierna del brazo izquierdo que baja junto al torso con una línea suave y levemente temblorosa para imitar la tela mullida.',
      tip: 'Frená el trazo superior en el cachete para mantener clara la superposición.',
      action: 'firme'
    },
    {
      title: 'Entintado del bolsillo frontal y moño',
      instruction:
        'Entintá el arco del bolsillo delantero, la tira del cierre, el deslizador y el delicado moño rosa de cintas con muescas en V.',
      tip: 'Cuidá el detalle chiquito del tirador metálico para que el moño cuelgue con naturalidad.',
      action: 'firme'
    },
    {
      title: 'Entintado del bracito y costado derecho',
      instruction:
        'Remarcá el brazo derecho, el borde curvo del bolsillo lateral y la pared trasera de la mochila bajando hacia la base de apoyo.',
      tip: 'Dejá apenas más gruesa la línea exterior para destacar toda la silueta sobre el papel.',
      action: 'firme'
    },
    {
      title: 'Entintado de patitas y suelas crema',
      instruction:
        'Cerrá la tinta repasando ambas patitas redondas, sus almohadillas ovaladas frontales y la unión inferior de la pancita entre ellas.',
      tip: 'La costura de las suelas va más finita que la curva que apoya en el piso.',
      action: 'firme'
    },
    {
      title: 'Limpieza de guías y trazos de boceto',
      instruction:
        'Con la goma blanca borrá todas las guías celestes y restos de grafito hasta que el osito, sus cierres y correas queden limpios en tinta pura.',
      tip: 'Revisá el interior del hocico y de la manija para que no quede ninguna mancha gris.',
      action: 'goma'
    },
    {
      title: 'Peluche miel en cabeza, orejas y rubor',
      instruction:
        'Pintá la cabeza y orejas en marrón miel cálido dejando las orejitas y el hocico en crema suave, y sumá dos rubores rosa pastel bajo los ojos.',
      tip: 'Usá trazos cortitos y suaves en el sentido del pelo para imitar el peluche afelpado.',
      action: 'color'
    },
    {
      title: 'Manija crema y tono suave de fondo',
      instruction:
        'Coloreá la manija superior y el asomo de la correa trasera en crema beige clarito, reforzando la cara interna de la asa con sombra suave.',
      tip: 'Oscurecer un poquito el interior de la cinta le da espesor de tela cosida.',
      action: 'color'
    },
    {
      title: 'Correa derecha, hebilla y lomo miel',
      instruction:
        'Pintá el lateral y el bolsillo trasero en miel apenas más tostado para marcar la sombra, la correa en crema suave y la hebilla en gris beige.',
      tip: 'Acentuar el tono del costado en 3/4 redondea todo el volumen de la mochila.',
      action: 'color'
    },
    {
      title: 'Panza miel, cierre crema y moño rosa',
      instruction:
        'Rellená el bolsillo frontal con peluche miel degradado, dejá la cinta del cierre en crema clarito y pintá el moño en rosa pastel brillante.',
      tip: 'Ese puntito rosa sobre los tonos miel le da un contraste tiernísimo.',
      action: 'color'
    },
    {
      title: 'Brazos y cuerpo en sombra cálida',
      instruction:
        'Sombreá suavemente los dos bracitos y la base lateral derecha reforzando con marrón avellana la zona donde el cuerpo se junta con las patitas.',
      tip: 'Dejá una pizca de luz sobre el lomo superior de cada brazo para que se lean bien gorditos.',
      action: 'color'
    },
    {
      title: 'Patitas, suelas crema y sombra final',
      instruction:
        'Pintá las dos patitas con sus óvalos crema al frente y rellená la sombra ovalada del suelo debajo de la mochila para apoyarla con ternura.',
      tip: 'Un toque de sombra justo bajo las suelas termina de asentar al osito sobre la hoja.',
      action: 'color'
    }
  ],
  strokes: []
};
