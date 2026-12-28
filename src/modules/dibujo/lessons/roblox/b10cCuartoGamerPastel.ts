import type { DrawingLesson } from '../../types';

const ROBLOX_SCENE_MATERIALS = [
  'Lápiz celeste o HB suave',
  'Lápiz 2B y goma blanca',
  'Microfibra o marcador negro fino',
  'Lápices o marcadores de colores'
];

const SLUG = 'escena-cuarto-gamer-pastel';

/** Lección B10c: Cuarto Gamer Pastel (30 micro-pasos) */
export const B10C_LESSON: DrawingLesson = {
  id: 'roblox-escena-cuarto-gamer-pastel',
  code: 'B10c',
  levelId: 'nivel-roblox-escenas',
  order: 92,
  title: 'Cuarto Gamer Pastel',
  subtitle: 'Habitación en corte isométrico con doble monitor, silla con orejas de conejo, cama patchwork y guirnaldas',
  emoji: '🖥️',
  category: 'roblox-escenas',
  difficulty: 'Avanzado',
  durationMinutes: 28,
  materials: ROBLOX_SCENE_MATERIALS,
  coverImage: `./images/dibujo/roblox/${SLUG}-paso-30.webp`,
  stepImages: Array.from({ length: 30 }, (_, i) => `./images/dibujo/roblox/${SLUG}-paso-${i + 1}.webp`),
  steps: [
    {
      title: 'Piso en rombo y espesor de madera',
      instruction:
        'Con lápiz celeste suave dibujá un rombo grande centrado para el piso de la pieza y bajá tres rectas cortas abajo para señalar el grosor del zócalo de madera.',
      tip: 'Si los cuatro lados del rombo guardan el mismo ángulo, los muebles van a encajar solitos.',
      action: 'suave'
    },
    {
      title: 'Esquina de dos paredes en corte',
      instruction:
        'Levantá tres líneas verticales altas desde las esquinas izquierda, trasera y derecha y uní sus puntas para formar el rincón de paredes estilo maqueta.',
      tip: 'Hacé el espesor de los muros un poquito grueso en los extremos para dar sensación de cuarto real.',
      action: 'suave'
    },
    {
      title: 'Escritorio y pantallas dobles',
      instruction:
        'Contra la pared izquierda apoyá una caja larga para el escritorio blanco y encima dos rectángulos inclinados paralelos al muro para los monitores.',
      tip: 'Dejar un espacio finito entre las dos pantallas logra una lectura súper prolija.',
      action: 'suave'
    },
    {
      title: 'Cama rectangular y alfombra redonda',
      instruction:
        'Junto a la pared derecha armá el prisma bajo de la cama y adelante sobre el piso trazá una elipse chata para ubicar la alfombra redonda.',
      tip: 'La elipse de la alfombra debe verse bien acostada para coincidir con la perspectiva del suelo.',
      action: 'suave'
    },
    {
      title: 'Guirnaldas, estantes y mesa de luz',
      instruction:
        'Colgá dos curvas suaves a lo largo de la parte alta de ambas paredes para las luces, más dos repisas cerca de la esquina y la cajita de la mesa de luz.',
      tip: 'Acompañar la inclinación del techo hace que la guirnalda abrace naturalmente el cuarto.',
      action: 'suave'
    },
    {
      title: 'Silla gamer de conejo y personaje',
      instruction:
        'Entre el escritorio y la cama situá la cabeza redonda del avatar, el respaldo de su silla con base ovalada abajo y las orejitas en lo alto.',
      tip: 'Dejala girada tres cuartos hacia adelante para lucir su sonrisa y sus accesorios.',
      action: 'suave'
    },
    {
      title: 'Tiras de lamparitas redondas',
      instruction:
        'Con grafito dibujá el doble cordón colgando en ondas cortas sobre cada pared y sumá las bolitas luminosas redondas espaciadas de manera parejita.',
      tip: 'Cada bombita cuelga derechito hacia abajo sin importar la curva del cable.',
      action: 'normal'
    },
    {
      title: 'Estantes con peluches y lámpara hongo',
      instruction:
        'Rellená las repisas flotantes con el peluche de estrella sonriente, el corazón, dos plantitas en maceta y un portarretrato, más la lámpara honguito abajo.',
      tip: 'Los adornos chiquitos redondos suavizan muchísimo las líneas rectas de la habitación.',
      action: 'normal'
    },
    {
      title: 'Monitores dobles con nubes suaves',
      instruction:
        'Definí el marco doble de cada monitor, las bases con patita apoyadas en la mesa y apenas dos nubecitas esponjosas adentro sin letras ni íconos.',
      tip: 'Cuidá que los cuatro bordes de las pantallas sean paralelos al plano de la pared izquierda.',
      action: 'normal'
    },
    {
      title: 'Escritorio, teclado pastel y mouse',
      instruction:
        'Cerrá las patas lisas del escritorio blanco y trazá sobre la tapa el teclado rectangular con hileras de teclas minúsculas y el mouse chiquito al lado.',
      tip: 'Basta sugerir las teclas con trazos finos ordenados en filas en perspectiva.',
      action: 'normal'
    },
    {
      title: 'Silla con orejas y avatar gamer',
      instruction:
        'Dibujá a nuestra conejita soft con sus orejas largas, su dije de zanahoria, la melena ondulada, los ojitos felices cerrados y la silla de ruedas con apoyabrazos.',
      tip: 'Curvá las rueditas hacia afuera siguiendo una elipse imaginaria en el piso.',
      action: 'normal'
    },
    {
      title: 'Cama de madera y manta patchwork',
      instruction:
        'Armá la cabecera con postes, dos almohadas rectas, un almohadón con forma de nube al frente y la colcha caída en pliegues con cuadrados de distintos colores.',
      tip: 'Dejá que la cuadrícula de la manta baje en curva por el costado para darle volumen blando.',
      action: 'normal'
    },
    {
      title: 'Alfombra circular y rincón frontal del piso',
      instruction:
        'Completá los anillos concéntricos de la alfombra debajo de la cama, rodeala de flequitos cortos y trazá las tablas vecinas del rincón frontal derecho.',
      tip: 'Donde la cama se apoya sobre la alfombra frená la línea para respetar el orden de los planos.',
      action: 'normal'
    },
    {
      title: 'Zócalos y espesor de las paredes',
      instruction:
        'Definí el doble borde superior y lateral del corte de los muros y marcá los zócalos bajitos corriendo junto al piso a ambos lados del rincón.',
      tip: 'Esos zócalos finos dan una terminación muy realista aunque el dibujo sea minimalista.',
      action: 'normal'
    },
    {
      title: 'Tablas de madera del resto del piso',
      instruction:
        'Trazá líneas paralelas al borde izquierdo para completar las tablas del centro y bajo el escritorio agregando cortes transversales alternados y vetas suaves.',
      tip: 'Alterná las juntas para que el piso parezca armado con tablones de verdad.',
      action: 'normal'
    },
    {
      title: 'Cantos del zócalo flotante y sombra',
      instruction:
        'Dibujá las franjas del borde exterior de la tarima y agregá debajo un rayado diagonal parejo para despegar el cuarto de la hoja crema.',
      tip: 'Hacé el rayado de la sombra bien abierto y liviano para no ensuciar el piso.',
      action: 'normal'
    },
    {
      title: 'Entintado de guirnaldas, repisas y lámpara',
      instruction:
        'Con microfibra negra repasá los cables finos de las luces, las bombitas, los peluches de estrella y corazón, las plantitas y el honguito de la mesa de luz.',
      tip: 'Apenas rozá el papel al entintar los cables para que se vean súper delicados.',
      action: 'firme'
    },
    {
      title: 'Entintado de monitores, escritorio y teclado',
      instruction:
        'Pasá en limpio las aristas rectas de la mesa, las dos pantallas con sus pies, el teclado chiquito y el mouse cuidando los ángulos paralelos.',
      tip: 'Dejá las nubes adentro de los monitores sin tinta negra para pintarlas suave después.',
      action: 'firme'
    },
    {
      title: 'Entintado del avatar y su silla gamer',
      instruction:
        'Entintá el pelo largo, las orejas de conejo con la zanahoria, la ropa pastel, las curvas de la silla gamer y sus cinco patitas con ruedas.',
      tip: 'Prestá atención al cruce entre los brazos, la pollera y los apoyabrazos para no mezclar líneas.',
      action: 'firme'
    },
    {
      title: 'Entintado de la cama y almohadón nube',
      instruction:
        'Repasá la estructura de madera, la cabecera, el almohadón con forma de nube, el borde ondulado de la colcha y las costuras suaves de cada cuadradito.',
      tip: 'Suavizá las curvas del borde inferior de la manta para que parezca tela caída.',
      action: 'firme'
    },
    {
      title: 'Entintado de la alfombra y tablas frontales',
      instruction:
        'Definí el óvalo exterior de la alfombra con sus flequitos cortos y las juntas principales de madera en la esquina frontal derecha del cuarto.',
      tip: 'Trazá el borde externo en movimientos largos para mantener la elipse bien continua.',
      action: 'firme'
    },
    {
      title: 'Entintado de paredes y piso de madera',
      instruction:
        'Remarcá el corte firme de las dos paredes, los zócalos y las juntas principales de las tablas del piso, interrumpiendo cada línea al tocar un mueble.',
      tip: 'Mantener líneas livianas en el suelo deja todo el protagonismo a la conejita y su cama.',
      action: 'firme'
    },
    {
      title: 'Entintado final del borde de la tarima',
      instruction:
        'Pasá en limpio la cara inferior y las esquinas gruesas de la base flotante sin entintar la sombra exterior del papel.',
      tip: 'Un doble grosor muy leve en la base inferior cierra la maqueta con prolijidad.',
      action: 'firme'
    },
    {
      title: 'Limpieza con goma de toda la estructura',
      instruction:
        'Con la goma blanca eliminá todas las guías celestes y marcas viejas de grafito hasta dejar el cuarto completamente nítido en tinta negra.',
      tip: 'Trabajá de arriba hacia abajo para no arrastrar restos de goma sobre zonas entintadas.',
      action: 'goma'
    },
    {
      title: 'Paredes crema-lila y luces pastel',
      instruction:
        'Pintá el muro izquierdo en crema amarillento muy suave, el derecho en lavanda pastel y cada lamparita en tonos amarillo, rosa, celeste y menta.',
      tip: 'Separar los dos muros con dos colores distintos potencia muchísimo la esquina 3D.',
      action: 'color'
    },
    {
      title: 'Adornos de repisa y lámpara cálida',
      instruction:
        'Coloreá la estrellita en amarillo pastel, el corazón en rosa, las hojas de las plantas en verde salvia, la mesa en menta y la cúpula del hongo en durazno suave.',
      tip: 'Agregá apenas un puntito blanco en la pantalla de la lamparita para darle sensación de luz.',
      action: 'color'
    },
    {
      title: 'Monitores con cielo nube y escritorio blanco',
      instruction:
        'Degradá el interior de ambas pantallas en rosa algodón y celeste cielo, sombreá en gris muy fino los lados del escritorio y pintá las teclas en rosa y crema.',
      tip: 'Dejar la tapa de la mesa bien luminosa ayuda a que el teclado pastel destaque enseguida.',
      action: 'color'
    },
    {
      title: 'Conejita soft y silla rosa pastel',
      instruction:
        'Pintá la silla gamer en rosa empolvado con costuras claras, el pelo de la nena en blanco con sombra fría, la zanahoria en naranja y el buzo en rosa bebé.',
      tip: 'Oscurecé apenas la base de las ruedas y el respaldo detrás de la cabeza para dar profundidad.',
      action: 'color'
    },
    {
      title: 'Colcha patchwork y alfombra arcoíris',
      instruction:
        'Alterná cuadrados rosa pastel y verde menta en la manta, madera miel en la cabecera y bandas súper suaves en la alfombra circular dejando la nube bien blanca.',
      tip: 'Dejá pequeñas líneas sin pintar en las costuras para imitar el acolchado mullido.',
      action: 'color'
    },
    {
      title: 'Madera tibia del piso y sombra externa',
      instruction:
        'Completá las tablas en miel y arena suave con el canto inferior apenas más oscuro y terminá con un sombreado gris horizontal muy liviano debajo de la maqueta.',
      tip: 'Variar levemente el tono de cada tablón vuelve el suelo súper acogedor.',
      action: 'color'
    }
  ],
  strokes: []
};
