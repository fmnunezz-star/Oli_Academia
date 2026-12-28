import type { DrawingLesson } from '../../types';

const ROBLOX_HAIR_MATERIALS = [
  'Lápiz celeste o HB suave',
  'Lápiz 2B y goma blanca',
  'Microfibra o marcador negro fino',
  'Lápices o marcadores de colores'
];

const SLUG = 'peinado-coletas-gemelas-altas';

/** Lección B4a: Coletas Gemelas Altas (30 micro-pasos) */
export const B4A_LESSON: DrawingLesson = {
  id: `roblox-${SLUG}`,
  code: 'B4a',
  levelId: 'nivel-roblox-peinados',
  order: 30,
  title: 'Coletas Gemelas Altas',
  subtitle: 'Maniquí Roblox con dos coletas onduladas en rubio frutilla, flequillo liviano y moños rosa pastel',
  emoji: '🎀',
  category: 'roblox-peinados',
  difficulty: 'Base',
  durationMinutes: 18,
  materials: ROBLOX_HAIR_MATERIALS,
  coverImage: `./images/dibujo/roblox/${SLUG}-paso-30.webp`,
  stepImages: Array.from({ length: 30 }, (_, i) => `./images/dibujo/roblox/${SLUG}-paso-${i + 1}.webp`),
  steps: [
    {
      title: 'Base cilíndrica del rostro Roblox',
      instruction:
        'Con lápiz celeste bien suave trazá en el centro de la hoja el rectángulo con esquinas bien redondeadas que forma la cabeza cilíndrica del maniquí Roblox.',
      tip: 'Dejá bastante espacio a los costados y abajo para que entren cómodas las dos coletas onduladas.',
      action: 'suave'
    },
    {
      title: 'Eje vertical y línea del flequillo',
      instruction:
        'Cortá la cabeza por la mitad con un eje vertical punteado hasta la corona y marcá una curva horizontal suave a la altura de la frente para ubicar las puntas del flequillo.',
      tip: 'El eje central te ayuda a que ambas coletas nazcan exactamente a la misma altura.',
      action: 'suave'
    },
    {
      title: 'Cúpula del volumen craneal',
      instruction:
        'Envolvé la mitad superior de la cabeza con un óvalo ancho que sobresalga por arriba y los costados del rostro, definiendo el volumen base de la cabellera.',
      tip: 'Separar el pelo del contorno del cráneo evita que el peinado se vea aplastado.',
      action: 'suave'
    },
    {
      title: 'Arco guía del flequillo abierto',
      instruction:
        'Sobre la frente dibujá dos curvas suaves que se abren desde el centro hacia las sienes para encajar el flequillo liviano sin tapar toda la carita en blanco.',
      tip: 'Variar el largo de las ondas en tu guía hace que los mechones caigan más naturales.',
      action: 'suave'
    },
    {
      title: 'Óvalos guía de las dos coletas altas',
      instruction:
        'Desde las esquinas superiores del cráneo sacá dos grandes curvas en forma de S hacia afuera y encerrá cada caída con un óvalo largo que baje bastante debajo del mentón.',
      tip: 'Incliná ligeramente cada óvalo hacia afuera para conseguir ese rebote clásico de coletas altas.',
      action: 'suave'
    },
    {
      title: 'Ubicación de moños y mechones finos',
      instruction:
        'Apoyá dos óvalos inclinados justo en el arranque de cada coleta para los moños de raso y sumá dos curvas cortitas que abracen las mejillas por adentro.',
      tip: 'Esas guías chiquitas aseguran que las cintas no queden perdidas entre tanto pelo.',
      action: 'suave'
    },
    {
      title: 'Contorno limpio del maniquí en grafito',
      instruction:
        'Con lápiz 2B suave dibujá el perfil definitivo de la parte baja de la cabeza redondeada, respetando la curva ancha de las mejillas y el mentón chato.',
      tip: 'Frená el trazo donde empiezan los mechones laterales para no invadir la silueta del cabello.',
      action: 'normal'
    },
    {
      title: 'Flequillo central en puntas suaves',
      instruction:
        'Bocetá los mechones del flequillo que bajan desde la raya media en mechas escalonadas y finas, terminando en puntitas livianas sobre la frente del maniquí.',
      tip: 'Dibujá mechones de distintos anchos para que el flequillo rubio se vea esponjoso.',
      action: 'normal'
    },
    {
      title: 'Corona redondeada y raya del peinado',
      instruction:
        'Definí el nacimiento superior del pelo en dos lóbulos parejos que se encuentran en la raya central, sumando hebras suaves hacia ambos nudos de las coletas.',
      tip: 'Curvar las líneas internas hacia arriba refuerza la sensación de que el cabello está tirante y recogido.',
      action: 'normal'
    },
    {
      title: 'Moño rosa izquierdo y sus cintas',
      instruction:
        'Construí el moño izquierdo sobre el nudo con su centro cuadradito, dos lazos inflados con dobleces interiores y dos colas largas con puntas cortadas en V.',
      tip: 'Dejá que la cola izquierda se apoye por delante de los mechones de la coleta para dar profundidad.',
      action: 'normal'
    },
    {
      title: 'Moño rosa derecho simétrico',
      instruction:
        'Replicá el moño del lado derecho en ángulo espejado, cuidando que los lazos queden redondeados y que las cintas caigan acompañando la curva externa del pelo.',
      tip: 'Compará la altura de ambos nudos con la mirada para mantener el equilibrio del peinado.',
      action: 'normal'
    },
    {
      title: 'Mechones que enmarcan las mejillas',
      instruction:
        'Trazá las mechas delgadas que se despegan a los costados de la cara, con una puntita abierta a la altura del ojo y una curva más larga que abraza el mentón.',
      tip: 'Dejá un poquito de espacio blanco entre estos mechones y la mandíbula para que respire el dibujo.',
      action: 'normal'
    },
    {
      title: 'Tramo superior de la coleta izquierda',
      instruction:
        'Empezá la caída izquierda sacando mechones arqueados bien altos desde debajo del moño que se abren hacia el costado y bajan formando ondas anchas y suaves.',
      tip: 'Agregá una o dos hebras sueltas por fuera del contorno para sumar movimiento aéreo.',
      action: 'normal'
    },
    {
      title: 'Puntas onduladas de la coleta izquierda',
      instruction:
        'Cerrá la parte inferior de la coleta izquierda con rizos en S que se retuercen hacia adentro y afuera, terminando en tres puntas afiladas de distintos largos.',
      tip: 'Cada mechón secundario puede curvarse en dirección opuesta para que el final no quede rígido.',
      action: 'normal'
    },
    {
      title: 'Tramo superior de la coleta derecha',
      instruction:
        'Dibujá la primera mitad de la coleta derecha repitiendo el volumen alto que nace detrás del lazo y se desliza en curvas amplias hacia el borde derecho.',
      tip: 'Mantené el grosor general parecido al de la coleta izquierda pero cambiá un poquito las ondas internas.',
      action: 'normal'
    },
    {
      title: 'Puntas finales de la coleta derecha',
      instruction:
        'Terminá la coleta derecha con mechas enroscadas que se cruzan suavemente hasta rematar en puntas finas, equilibrando la altura con el lado opuesto.',
      tip: 'Revisá que ambas puntas más bajas floten parejas sobre la misma horizontal imaginaria.',
      action: 'normal'
    },
    {
      title: 'Entintado del contorno facial del maniquí',
      instruction:
        'Con microfibra negra pasá en limpio el borde inferior redondeado de la cabeza sin apretar de más, logrando una curva limpia y continua entre ambos mechones laterales.',
      tip: 'Girar levemente la hoja ayuda a trazar el mentón ancho en un solo movimiento fluido.',
      action: 'firme'
    },
    {
      title: 'Entintado de la corona y el flequillo',
      instruction:
        'Repasá en limpio la raya del medio, el arco superior de la cabellera y cada mechón afilado del flequillo levantando la punta de la lapicera al llegar abajo.',
      tip: 'Dejá algunas líneas internas de brillo sin entintar para que después se luzcan en color.',
      action: 'firme'
    },
    {
      title: 'Entintado de los dos moños de cinta',
      instruction:
        'Definí con pulso prolijo los lazos, los nudos centrales y las puntas en forma de cola de golondrina de ambos moños antes de cerrar el pelo que pasa por detrás.',
      tip: 'Entintar primero los accesorios evita que una línea del cabello los atraviese por error.',
      action: 'firme'
    },
    {
      title: 'Entintado de las mechas laterales',
      instruction:
        'Pasá a tinta los mechones finos que enmarcan ambos lados del rostro, cuidando que las puntitas sueltas terminen bien delgadas y curvas.',
      tip: 'Un trazo suave en los bordes internos hace que las mechas luzcan livianas y sedosas.',
      action: 'firme'
    },
    {
      title: 'Entintado de toda la coleta izquierda',
      instruction:
        'Entintá el recorrido completo de la coleta izquierda desde el arranque alto hasta las puntas onduladas de abajo, respetando los pelos finos que flotan afuera.',
      tip: 'Marcá un poquito más firme el contorno exterior que las divisiones internas de los mechones.',
      action: 'firme'
    },
    {
      title: 'Entintado del tramo alto derecho',
      instruction:
        'Remarcá en limpio la curva superior y las ondas medias de la coleta derecha que nacen junto al moño, siguiendo el sentido natural de cada mechón.',
      tip: 'Frená la línea justo donde las cintas del moño cubren el nacimiento del cabello.',
      action: 'firme'
    },
    {
      title: 'Entintado del cierre de la coleta derecha',
      instruction:
        'Completá la tinta de las puntas inferiores derechas afinando el pulso en cada rizo final hasta que todo el peinado quede parejo y nítido.',
      tip: 'Chequeá que no haya quedado ningún trazo suelto abierto en las esquinas inferiores.',
      action: 'firme'
    },
    {
      title: 'Goma sobre las guías del peinado',
      instruction:
        'Usá la goma blanca con pasadas suaves para retirar los óvalos celestes de las coletas, el eje vertical y las marcas de grafito hasta dejar el cabello en tinta limpia.',
      tip: 'Sostené la hoja con la otra mano para no arrugar el papel cerca de los rizos largos.',
      action: 'goma'
    },
    {
      title: 'Sombreado suave del maniquí cilíndrico',
      instruction:
        'Aplicá lápiz gris clarito sobre los bordes redondeados y debajo del mentón del maniquí blanco, dejando todo el centro de la cara luminoso para destacar el peinado.',
      tip: 'Difuminar en diagonal hace que la cabeza se sienta redonda sin competir con el rubio.',
      action: 'color'
    },
    {
      title: 'Rubio frutilla en la corona y flequillo',
      instruction:
        'Rellená la parte superior y el flequillo en capas suaves de rubio miel con un toque durazno, conservando una franja casi blanca en la mitad como brillo de lápiz.',
      tip: 'Pintá siempre siguiendo la dirección de cada mechón para imitar el efecto de hebras finas.',
      action: 'color'
    },
    {
      title: 'Moños pintados en rosa pastel satinado',
      instruction:
        'Coloreá ambos moños en rosa bebé delicado, apretando apenas un poco más el lápiz dentro de los pliegues y debajo del nudo para simular tela satinada.',
      tip: 'Dejá diminutos destellos claros en la panza superior de cada lazo.',
      action: 'color'
    },
    {
      title: 'Color y volumen en los mechones del rostro',
      instruction:
        'Sombreá con durazno tostado suave los costados de las mechas que caen junto a las mejillas, aclarando el centro para acompañar el volumen cilíndrico de la cara.',
      tip: 'Oscurecer un poquito detrás de cada puntita genera separación natural sobre la piel blanca.',
      action: 'color'
    },
    {
      title: 'Base y brillos de la coleta izquierda',
      instruction:
        'Pintá la coleta izquierda en tonos rubio frutilla más intensos dentro de los huecos de las ondas, dejando sin rellenar por completo las crestas curvas de arriba.',
      tip: 'Alternar pasadas de ocre claro y rosa durazno enriquece el tono sin volverlo pesado.',
      action: 'color'
    },
    {
      title: 'Coleta derecha y retoque luminoso final',
      instruction:
        'Completá la coleta derecha igualando las sombras cálidas y los brillos crema del lado izquierdo, y reforzá con lápiz marrón suave los dobleces profundos bajo ambos moños.',
      tip: 'Un par de pasadas finas en las puntas finales armoniza todo el peinado de lado a lado.',
      action: 'color'
    }
  ],
  strokes: []
};
