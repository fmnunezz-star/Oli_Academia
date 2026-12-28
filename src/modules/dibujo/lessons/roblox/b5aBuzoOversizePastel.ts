import type { DrawingLesson } from '../../types';

const ROBLOX_OUTFIT_MATERIALS = [
  'Lápiz celeste o HB suave',
  'Lápiz 2B y goma blanca',
  'Microfibra o marcador negro fino',
  'Lápices o marcadores de colores'
];

const SLUG = 'outfit-buzo-oversize-pastel';

/** Lección B5a: Buzo Oversize Pastel (30 micro-pasos) */
export const B5A_LESSON: DrawingLesson = {
  id: `roblox-${SLUG}`,
  code: 'B5a',
  levelId: 'nivel-roblox-ropa',
  order: 40,
  title: 'Buzo Oversize Pastel',
  subtitle: 'Outfit Roblox sobre maniquí con buzo lila y crema, capucha caída, bolsillo canguro, pollera plisada y zapatillas gruesas',
  emoji: '🧥',
  category: 'roblox-ropa',
  difficulty: 'Base',
  durationMinutes: 20,
  materials: ROBLOX_OUTFIT_MATERIALS,
  coverImage: `./images/dibujo/roblox/${SLUG}-paso-30.webp`,
  stepImages: Array.from({ length: 30 }, (_, i) => `./images/dibujo/roblox/${SLUG}-paso-${i + 1}.webp`),
  steps: [
    {
      title: 'Cabeza lisa del maniquí y eje central',
      instruction:
        'Con lápiz celeste suave trazá el bloque redondeado de la cabeza sin rostro, un arco sutil arriba para el volumen superior y la línea vertical de eje que baja por el centro del cuerpo.',
      tip: 'Dejar la cabeza completamente limpia te permite concentrar toda la atención en los pliegues y capas del buzo.',
      action: 'suave'
    },
    {
      title: 'Capucha caída, torso ancho y cordones',
      instruction:
        'Ubicá un óvalo horizontal detrás del cuello para la capucha, bajá un trapecio holgado para el cuerpo oversize del buzo y marcá dos líneas verticales cortas para los cordones del frente.',
      tip: 'El cuerpo del buzo se ensancha un poquito respecto al maniquí para transmitir ese calce cómodo y suelto.',
      action: 'suave'
    },
    {
      title: 'Elástico inferior, pollera y bolsillo canguro',
      instruction:
        'Dibujá la banda rectangular del puño inferior, el trapecio abierto de la pollera plisada que asoma debajo y un trapecio centrado con líneas punteadas para reservar el bolsillo canguro.',
      tip: 'Mantener el bolsillo un poco más angosto que el torso evita que la prenda pierda sensación de volumen lateral.',
      action: 'suave'
    },
    {
      title: 'Mangas abullonadas y manos bloqueadas',
      instruction:
        'Sacá dos cápsulas gruesas hacia afuera para las mangas oversize un poco inclinadas hacia abajo y apoyá dos círculos al final para ubicar las manos tipo C del maniquí.',
      tip: 'Agrandar el radio de las mangas ya marca la diferencia entre una remera pegada y un buzo de algodón grueso.',
      action: 'suave'
    },
    {
      title: 'Piernas cuadradas Roblox y medias',
      instruction:
        'Bajá dos bloques firmes desde la pollera para las piernas clásicas de Roblox, inclinando apenas la izquierda hacia afuera y marcando la altura de las rodillas y el borde de las medias.',
      tip: 'La leve apertura de la pierna izquierda le da un apoyo natural sin perder la estética cuadrada.',
      action: 'suave'
    },
    {
      title: 'Zapatillas gruesas y óvalo del piso',
      instruction:
        'Cerrá la base de cada pierna con dos cajas redondeadas para las zapatillas chunkies y rodeá ambos apoyos con un óvalo punteado suave para ubicar la sombra en el suelo.',
      tip: 'Asegurate de que las dos suelas descansen cómodamente dentro de la misma elipse horizontal.',
      action: 'suave'
    },
    {
      title: 'Contorno liso de la cabeza Roblox',
      instruction:
        'Con lápiz de grafito redondeá el contorno de la cabeza lisa del maniquí, afinando la curva del mentón y dejando la frente despejada y pareja.',
      tip: 'Usá trazos largos y continuos en los laterales para que la cabeza se vea suave y cilíndrica.',
      action: 'normal'
    },
    {
      title: 'Cuello del maniquí y pliegues de la capucha',
      instruction:
        'Definí el cuello corto y dibujá la capucha doble que envuelve la nuca con solapas curvas suaves a ambos lados y el cruce en V justo debajo del mentón.',
      tip: 'Curvar la tela donde apoya contra los hombros hace que la capucha se sienta mullida y pesada.',
      action: 'normal'
    },
    {
      title: 'Pecho del buzo, cordones y dije de corazón',
      instruction:
        'Trazá los paneles frontales del buzo, los dos cordones gruesos terminados en nuditos a distinta altura y el pequeño corazón bordado en el pecho derecho.',
      tip: 'Dejar un cordón apenas más bajo que el otro rompe la simetría rígida y suma realismo.',
      action: 'normal'
    },
    {
      title: 'Bolsillo canguro y cintura acanalada',
      instruction:
        'Dibujá la curva lateral de entrada a cada lado del bolsillo canguro, arrugas diagonales suaves en la panza y la pretina gruesa con rayitas verticales de punto morley.',
      tip: 'Las rayitas del elástico siguen la leve curva del frente para acompañar el volumen del torso.',
      action: 'normal'
    },
    {
      title: 'Volado de la pollera plisada crema',
      instruction:
        'Bajo el borde del buzo sacá los pliegues en abanico de la pollera tabla por tabla, marcando las líneas que se abren parejo y el doblez leve del borde inferior.',
      tip: 'Alternar caras anchas y angostas en los pliegues le da profundidad inmediata al ruedo.',
      action: 'normal'
    },
    {
      title: 'Manga izquierda oversize y manito C',
      instruction:
        'Bocetá la caída ancha de la manga izquierda con el corte diagonal del bloque crema, el frunce sobre el puño acanalado y la mano C asomando prolija debajo.',
      tip: 'Agregá dos o tres arruguitas cerca del codo para mostrar dónde se junta la tela.',
      action: 'normal'
    },
    {
      title: 'Manga derecha doblada y manito C',
      instruction:
        'Armá la manga derecha un poco más corta por la perspectiva, respetando la franja de color en el brazo, el puño acanalado curvo y la mano blanca del maniquí.',
      tip: 'Dejá que el puño envuelva la muñeca como un cilindro con grosor propio.',
      action: 'normal'
    },
    {
      title: 'Bloque de la pierna izquierda y media',
      instruction:
        'Trazá las aristas de la pierna izquierda blanca, la costura recta que divide el frente de la rodilla y el puño grueso de la media acanalada encima del calzado.',
      tip: 'Curvar apenas la media hacia abajo ayuda a que calce sobre la caña de la zapatilla.',
      action: 'normal'
    },
    {
      title: 'Zapatilla izquierda con cordones',
      instruction:
        'Dibujá la capellada redondeada, los cordones cruzados gruesos, la lengüeta acolchada y la suela chunky dividida por una línea limpia de base.',
      tip: 'Engrosá la puntera apenas en la curva frontal para conservar la onda urbana pastel.',
      action: 'normal'
    },
    {
      title: 'Pierna derecha, media y zapatilla derecha',
      instruction:
        'Completá la pierna derecha más frontal con su corte de rodilla, la segunda media acanalada, los cordones anchos y la suela redondeada junto al contorno de la sombra.',
      tip: 'Controlá que ambas suelas mantengan un espesor parecido aunque una esté más cerca.',
      action: 'normal'
    },
    {
      title: 'Entintado de la cabeza del maniquí',
      instruction:
        'Con microfibra negra pasá en limpio el perímetro liso de la cabeza redondeada cuidando un grosor parejo en las esquinas superiores y la base.',
      tip: 'Apoyá bien el pulso en las curvas inferiores para no achatar el mentón.',
      action: 'firme'
    },
    {
      title: 'Entintado de capucha, pecho y cordones',
      instruction:
        'Repasá el cuello, los bordes gruesos de la capucha, los dos cordones con sus nudos y el corazón bordado dejando una presión suave en los detalles chiquitos.',
      tip: 'Hacé el corazón con la punta liviana para que no se empaste cuando agregues color crema.',
      action: 'firme'
    },
    {
      title: 'Entintado de bolsillo, elástico y pollera',
      instruction:
        'Definí con tinta limpia el bolsillo canguro, las costuras acanaladas del ruedo y cada tabla recta de la pollera plisada hasta el borde inferior.',
      tip: 'Dejá algunas rayitas internas del elástico más finitas para que mande la silueta del buzo.',
      action: 'firme'
    },
    {
      title: 'Entintado de manga y mano izquierda',
      instruction:
        'Pasá en limpio la manga izquierda oversize, el bloque de color central, el puño acanalado y la silueta limpia de la mano C izquierda.',
      tip: 'Interrumpí el contorno del brazo donde lo cruza el pliegue superior de la tela.',
      action: 'firme'
    },
    {
      title: 'Entintado de manga y mano derecha',
      instruction:
        'Entintá la manga derecha con sus arrugas del codo, la división de color del brazo, el puño curvo y los bordes de la mano C derecha.',
      tip: 'Verificá que el borde interno de la muñeca cierre con una línea bien fina.',
      action: 'firme'
    },
    {
      title: 'Entintado de pierna y zapatilla izquierda',
      instruction:
        'Remarcá las aristas de la pierna izquierda, la media con sus pliegues de morley, la zapatilla izquierda, los cordones cruzados y la suela chunky.',
      tip: 'Las líneas derechas en los muslos refuerzan enseguida el volumen cúbico típico de Roblox.',
      action: 'firme'
    },
    {
      title: 'Entintado de pierna y zapatilla derecha',
      instruction:
        'Cerrá el entintado con la pierna derecha completa, la cara lateral en perspectiva, la media acanalada y los detalles de cordones y suela de la zapatilla derecha.',
      tip: 'Repasá la suela inferior con un trazo seguro para anclar bien el peso del maniquí.',
      action: 'firme'
    },
    {
      title: 'Limpieza de guías celestes y grafito',
      instruction:
        'Con goma blanca borrá todas las guías celestes y los restos de lápiz hasta dejar el outfit impecable en tinta limpia sobre el papel crema.',
      tip: 'Esperá un momento antes de pasar la goma para no correr la microfibra recién hecha.',
      action: 'goma'
    },
    {
      title: 'Sombreado suave en cabeza y manos',
      instruction:
        'Aplicá un gris lavanda muy clarito en el borde derecho e inferior de la cabeza lisa y dentro de ambas manos C para darle forma tridimensional al maniquí.',
      tip: 'Conservá el brillo blanco del papel en la frente y en el centro de los dedos.',
      action: 'color'
    },
    {
      title: 'Buzo lila y crema en capucha y pecho',
      instruction:
        'Pintá el cuerpo superior en lila pastel suave, la capucha y los cordones en crema manteca, y rellená el corazoncito con un tono cálido apenas sombreado.',
      tip: 'Reforzá un toque el lila bajo la capucha y junto a los cordones para crear relieve real.',
      action: 'color'
    },
    {
      title: 'Bloques de color en las mangas',
      instruction:
        'Coloreá las franjas superiores de ambas mangas en crema manteca y el resto junto con los puños acanalados en lila pastel, suavizando las arrugas del codo.',
      tip: 'Dejá una banda de luz en la parte alta del antebrazo para que la manga se note redondeada.',
      action: 'color'
    },
    {
      title: 'Bolsillo canguro y pollera manteca',
      instruction:
        'Sombreá los pliegues internos del bolsillo y la pretina en lila un poquito más profundo, y rellená la pollera plisada en crema suave oscureciendo cada doblez.',
      tip: 'Alternar una tabla clarita y otra sombreada multiplica la sensación de movimiento.',
      action: 'color'
    },
    {
      title: 'Piernas blancas, medias y zapatilla izquierda',
      instruction:
        'Marcá los biseles y la cara interna de las piernas blancas en gris frío suave, dale sombra a las medias y pintá la zapatilla izquierda en lila pastel con puntera crema.',
      tip: 'Mantené los cordones bien claritos para que resalten contra la capellada lavanda.',
      action: 'color'
    },
    {
      title: 'Zapatilla derecha, sombra y acabado',
      instruction:
        'Completá la zapatilla derecha con su combinación lila y crema, pintá el óvalo del suelo con grafito horizontal suave y revisá que todos los bordes pastel queden parejos.',
      tip: 'Difuminá apenas el contorno exterior de la sombra para que el outfit parezca apoyado en serio.',
      action: 'color'
    }
  ],
  strokes: []
};
