import type { DrawingLesson } from '../../types';

const ROBLOX_HAIR_MATERIALS = [
  'Lápiz celeste o HB suave',
  'Lápiz 2B y goma blanca',
  'Microfibra o marcador negro fino',
  'Lápices o marcadores de colores'
];

const SLUG = 'peinado-rulos-esponjosos-pastel';

/** Lección B4h: Rulos Esponjosos Pastel (30 micro-pasos) */
export const B4H_LESSON: DrawingLesson = {
  id: `roblox-${SLUG}`,
  code: 'B4h',
  levelId: 'nivel-roblox-peinados',
  order: 37,
  title: 'Rulos Esponjosos Pastel',
  subtitle: 'Volumen de nube rizada en durazno algodón de azúcar con un moñito celeste pastel en la sien',
  emoji: '☁️',
  category: 'roblox-peinados',
  difficulty: 'Intermedio',
  durationMinutes: 22,
  materials: ROBLOX_HAIR_MATERIALS,
  coverImage: `./images/dibujo/roblox/${SLUG}-paso-30.webp`,
  stepImages: Array.from({ length: 30 }, (_, i) => `./images/dibujo/roblox/${SLUG}-paso-${i + 1}.webp`),
  steps: [
    {
      title: 'Cabeza redondeada baja en el centro',
      instruction:
        'Ubicá el bloque cilíndrico del maniquí Roblox en la parte baja central de la hoja con lápiz celeste suave para darle mucho espacio arriba y a los lados a los rulos.',
      tip: 'Al ser una melena bien esponjosa, dejar aire alrededor evita que toque los márgenes.',
      action: 'suave'
    },
    {
      title: 'Eje vertical y línea del flequillo rizado',
      instruction:
        'Trazá el eje punteado desde la parte alta del cabello hasta el mentón y sumá una curva leve a la altura alta de la cara para frenar el flequillo.',
      tip: 'Así garantizás que los rulos encuadren la carita de forma pareja.',
      action: 'suave'
    },
    {
      title: 'Gran nube ovalada de volumen rizado',
      instruction:
        'Rodeá la cabeza entera con un óvalo ancho y gordito en forma de nube que sobresalga generosamente por arriba, izquierda y derecha.',
      tip: 'Ese contorno grande ya transmite el look algodonoso antes de dibujar un solo rulo.',
      action: 'suave'
    },
    {
      title: 'Arco guía sobre la frente',
      instruction:
        'Dibujá una curva ondulada suave cruzando la parte alta de la carita para definir hasta dónde bajarán los bucles del flequillo frontal.',
      tip: 'Dejar la curva un poco despareja hace que los rulos se sientan más juguetones.',
      action: 'suave'
    },
    {
      title: 'Cuatro círculos guía para los costados',
      instruction:
        'Repartí dos círculos suaves a la izquierda y dos a la derecha pegados a las mejillas y mandíbula para balancear la simetría esponjosa de ambos laterales.',
      tip: 'Apoyar círculos te ayuda a que un lado de la nube no quede más chato que el otro.',
      action: 'suave'
    },
    {
      title: 'Óvalo inclinado para el moño celeste',
      instruction:
        'Marcá una elipse inclinada arriba a la izquierda dentro de los rulos para reservar el lugarcito donde va a lucirse el pequeño moño de cinta celeste.',
      tip: 'Este detalle contrasta divino con todo el volumen en tono durazno.',
      action: 'suave'
    },
    {
      title: 'Rostro redondeado del maniquí con lápiz',
      instruction:
        'Con lápiz 2B suave dibujá el perímetro bajo de las mejillas y el mentón ancho, frenando justo donde asoman los bucles rizados alrededor.',
      tip: 'Hacé líneas suaves y redondas para que combinen con el aire tierno del peinado.',
      action: 'normal'
    },
    {
      title: 'Cúpula de rulos en la parte superior',
      instruction:
        'Empezá por arriba dibujando ondas grandes tipo pétalos en espiral que nacen desde un remolino central y dejan algunos rulitos sueltos apuntando hacia afuera.',
      tip: 'Alterná rulos grandes con otros más chicos para evitar que parezcan una flor repetida.',
      action: 'normal'
    },
    {
      title: 'Moñito de cinta celeste en la sien',
      instruction:
        'Dentro de la elipse izquierda bocetá el nudo central chiquito, dos lazos inflados con doblez suave y dos puntitas cortas recortadas en V.',
      tip: 'Incliná el moño siguiendo la curvatura redonda de la cabeza.',
      action: 'normal'
    },
    {
      title: 'Flequillo lleno de bucles sobre la frente',
      instruction:
        'Armá el flequillo encadenando cuatro o cinco rulos gorditos que caen hacia abajo en rizos cerrados de distintos largos rozando el tope de la frente.',
      tip: 'Curvar las puntas en direcciones alternadas da mucha gracia y volumen natural.',
      action: 'normal'
    },
    {
      title: 'Masa superior izquierda de rulos',
      instruction:
        'Llená el costado izquierdo arriba alrededor del moño con espirales anchas y arcos superpuestos que se abren hacia el borde exterior de la nube.',
      tip: 'Permití que un par de puntas se curven hacia arriba como resortes livianos.',
      action: 'normal'
    },
    {
      title: 'Rulos bajos del lado izquierdo',
      instruction:
        'Completá la mitad inferior izquierda rodeando el borde de la mejilla con tirabuzones redonditos que terminan bajo el nivel del mentón.',
      tip: 'Unir algunos rulos entre sí hace que la melena se lea continua y no hecha de bolitas sueltas.',
      action: 'normal'
    },
    {
      title: 'Masa superior derecha de la nube',
      instruction:
        'Construí el flanco alto derecho llenando el volumen con rizos anchos y ondas abiertas que flotan en ritmo parejo al otro costado.',
      tip: 'Variá un poco el tamaño de las curvas para mantener frescura en el dibujo.',
      action: 'normal'
    },
    {
      title: 'Rulos bajos del lado derecho',
      instruction:
        'Bajá los tirabuzones finales de la parte derecha abrazando la mandíbula y equilibrando el largo total con la esquina izquierda.',
      tip: 'Revisá que las últimas puntas dibujen una silueta bien redondeada abajo.',
      action: 'normal'
    },
    {
      title: 'Rulos intermedios detrás del moño',
      instruction:
        'Agregá los mechones curvos que conectan la sien izquierda con el remolino superior justo alrededor y por debajo de las cintas del moño.',
      tip: 'Esos trazos cortos atan el accesorio al cabello para que no parezca pegado encima.',
      action: 'normal'
    },
    {
      title: 'Ajuste de espirales y pelitos sueltos',
      instruction:
        'Sumá diminutas comas y rizos finitos internos en las uniones de la nube rizada para darle textura esponjosa antes de empezar con la microfibra.',
      tip: 'Dejá claros los espacios entre capas para que después entre luz pastel.',
      action: 'normal'
    },
    {
      title: 'Entintado del rostro cilíndrico en limpio',
      instruction:
        'Con microfibra negra definí limpiamente las mejillas y la curva inferior del mentón del maniquí sin cruzar las puntas de los rulos.',
      tip: 'Una base firme resalta un montón al lado de los rizos ligeros y aireados.',
      action: 'firme'
    },
    {
      title: 'Entintado del contorno alto de rulos',
      instruction:
        'Pasá a tinta los bucles de la coronilla y el remolino superior levantando la mano suavemente en cada puntita que apunta hacia afuera.',
      tip: 'No remarques demasiado las líneas interiores para conservar la suavidad de nube.',
      action: 'firme'
    },
    {
      title: 'Entintado del moñito de cinta celeste',
      instruction:
        'Repasá con pulso seguro los dos lazos, el nudo y las colas recortadas en V del moño celeste antes de entintar el pelo que pasa por detrás.',
      tip: 'Asegurate de mantener intacto el hueco interno de cada lazo.',
      action: 'firme'
    },
    {
      title: 'Entintado de los rulos del flequillo',
      instruction:
        'Delineá cada tirabuzón que cae sobre la frente con trazos ágiles en forma de C y S alternadas para que mantengan su rebote elástico.',
      tip: 'Alivianar el grosor al llegar al rizo final evita que el flequillo se vea pesado.',
      action: 'firme'
    },
    {
      title: 'Entintado de toda la nube rizada izquierda',
      instruction:
        'Entintá desde las sienes hasta los bucles inferiores del lado izquierdo respetando la superposición de los rizos del frente sobre los del fondo.',
      tip: 'Parar la línea justo donde empieza un rulo más cercano crea profundidad enseguida.',
      action: 'firme'
    },
    {
      title: 'Entintado del lado superior derecho',
      instruction:
        'Repasá en limpio la parte alta y media de los rulos derechos con curvas sueltas y redondeadas que equilibren el ritmo del lado opuesto.',
      tip: 'Girar la hoja un poquito te deja trazar las espirales mucho más cómodas.',
      action: 'firme'
    },
    {
      title: 'Entintado final de los rulos bajos derechos',
      instruction:
        'Completá el contorno de los rizos inferiores derechos y las últimas hebras finas para que toda la melena quede limpia y pareja.',
      tip: 'Hacé una revisión rápida buscando que no quede ningún círculo guía marcado.',
      action: 'firme'
    },
    {
      title: 'Goma blanca sobre la nube de círculos',
      instruction:
        'Borrá suavemente los cuatro círculos celestes, el óvalo de la nube y las marcas de grafito hasta que los bucles y el moño brillen en tinta pura.',
      tip: 'Trabajá por sectores pequeños para no doblar la hoja entre tantos rizos.',
      action: 'goma'
    },
    {
      title: 'Volumen gris muy suave en la cara',
      instruction:
        'Sombreá las mejillas laterales y el bajo mentón del maniquí con gris delicado dejando el centro de la cara totalmente claro y despejado.',
      tip: 'Un sombreado sutil ya hace que la nube de rulos abrace el rostro.',
      action: 'color'
    },
    {
      title: 'Durazno pastel en coronilla y flequillo',
      instruction:
        'Pintá los rizos superiores y los bucles frontales en durazno algodón de azúcar muy suave, conservando el centro de cada onda en tono crema claro.',
      tip: 'Usar movimientos circulares chiquitos acompaña perfecto la textura rizada.',
      action: 'color'
    },
    {
      title: 'Moñito en celeste cielo pastel',
      instruction:
        'Rellená el moño con celeste suave apretando apenas dentro de los dobleces del nudo y dejando un toque de papel blanco en la parte alta de cada lazo.',
      tip: 'Ese celeste frío sobre durazno tibio hace que el accesorio resalte a primera vista.',
      action: 'color'
    },
    {
      title: 'Sombras cálidas en los rulos izquierdos',
      instruction:
        'Coloreá la caída rizada izquierda alternando durazno claro afuera y sombrita terracota pastel adentro de los huecos de cada espiral.',
      tip: 'Pintar poquito más oscuro atrás de las mejillas dispara el volumen 3D.',
      action: 'color'
    },
    {
      title: 'Color esponjoso en los rulos derechos',
      instruction:
        'Repetí la mezcla de durazno claro y sombras suaves dentro de las curvas del lado derecho manteniendo la misma luminosidad pareja.',
      tip: 'Dejar destellos crema en las crestas externas evita que la nube se vuelva plana.',
      action: 'color'
    },
    {
      title: 'Pulido de brillos y retoque en los bucles',
      instruction:
        'Terminá equilibrando los huecos internos más profundos con un pase delicado de durazno tostado y revisá que el moñito celeste y la carita blanca queden limpios.',
      tip: 'Un último toque suave bajo el flequillo une todo el cabello con mucha ternura.',
      action: 'color'
    }
  ],
  strokes: []
};
