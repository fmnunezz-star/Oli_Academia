import type { DrawingLesson } from '../../types';

const ROBLOX_HAIR_MATERIALS = [
  'Lápiz celeste o HB suave',
  'Lápiz 2B y goma blanca',
  'Microfibra o marcador negro fino',
  'Lápices o marcadores de colores'
];

const SLUG = 'peinado-cola-de-caballo-larga';

/** Lección B4g: Cola de Caballo Larga (30 micro-pasos) */
export const B4G_LESSON: DrawingLesson = {
  id: `roblox-${SLUG}`,
  code: 'B4g',
  levelId: 'nivel-roblox-peinados',
  order: 36,
  title: 'Cola de Caballo Larga',
  subtitle: 'Vista en 3/4 con cola alta ondulada en castaño caramelo dorado y colita scrunchie verde menta',
  emoji: '💫',
  category: 'roblox-peinados',
  difficulty: 'Intermedio',
  durationMinutes: 21,
  materials: ROBLOX_HAIR_MATERIALS,
  coverImage: `./images/dibujo/roblox/${SLUG}-paso-30.webp`,
  stepImages: Array.from({ length: 30 }, (_, i) => `./images/dibujo/roblox/${SLUG}-paso-${i + 1}.webp`),
  steps: [
    {
      title: 'Cabeza en 3/4 apenas hacia la izquierda',
      instruction:
        'Con lápiz celeste suave dibujá el bloque redondeado de la cabeza desplazado a la izquierda para dejar mucho espacio a la derecha donde caerá la cola de caballo.',
      tip: 'Planificar la asimetría desde el principio hace que la composición respire re lindo.',
      action: 'suave'
    },
    {
      title: 'Ejes curvos del ángulo tres cuartos',
      instruction:
        'Curvá levemente el eje vertical hacia el lado izquierdo del rostro y atravesalo con una línea horizontal sutil para marcar la perspectiva suave de tres cuartos.',
      tip: 'Esa leve curva del eje explica por qué vemos más volumen del pelo derecho.',
      action: 'suave'
    },
    {
      title: 'Óvalo inclinado de la cabellera recogida',
      instruction:
        'Envolvé la parte alta de la cabeza con un óvalo apenas inclinado hacia atrás marcando el pelo peinado que sube hacia el nudo superior.',
      tip: 'Pensá en cómo se tensan los mechones rumbo al scrunchie antes de dibujarlos.',
      action: 'suave'
    },
    {
      title: 'Flequillo cortina en perspectiva',
      instruction:
        'Desde la raya desplazada trazá dos alas curvas: la izquierda más corta y cerrada sobre el borde facial, y la derecha más larga abriendo hacia el pómulo.',
      tip: 'Variar el largo de las dos alas vende instantáneamente el giro de tres cuartos.',
      action: 'suave'
    },
    {
      title: 'Scrunchie alto y recorrido en S de la cola',
      instruction:
        'Colocá una elipse inclinada arriba a la derecha para la colita de tela y sacá una gran línea serpenteante que sube primero, baja ancha y termina curvándose hacia adentro.',
      tip: 'Cuanto más alto el arranque de la cola, más elegante y saltarín se ve el movimiento.',
      action: 'suave'
    },
    {
      title: 'Guías para las dos mechas finitas sueltas',
      instruction:
        'Agregá dos líneas cortitas onduladas delante de las mejillas izquierda y derecha para ubicar los rulos sueltos que suavizan el peinado recogido.',
      tip: 'Dejar esos mechones guía ahora evita olvidar el encuadre tierno del rostro.',
      action: 'suave'
    },
    {
      title: 'Contorno facial en 3/4 con grafito',
      instruction:
        'Con lápiz 2B suave dibujá el perímetro de la cabeza mostrando la mejilla izquierda más redondita y el costado derecho más recto hacia el mentón bajo.',
      tip: 'Cuidá que la curva de abajo sea bien continua de lado a lado.',
      action: 'normal'
    },
    {
      title: 'Coronilla tensada rumbo al recogido',
      instruction:
        'Bocetá el arco superior de la melena y líneas paralelas que suben suavemente desde la frente hasta reunirse justo en la base donde se colocará la colita.',
      tip: 'Trazar esas curvas juntas refuerza la sensación de cabello lacio y tirante.',
      action: 'normal'
    },
    {
      title: 'Ala izquierda del flequillo frontal',
      instruction:
        'Definí el mechón izquierdo que nace en la raya central y abraza el costado de la frente terminando en una puntita ligera cerca de la sien.',
      tip: 'Dejá que sobresalga apenas hacia afuera para balancear el gran volumen de la derecha.',
      action: 'normal'
    },
    {
      title: 'Ala derecha más amplia del flequillo',
      instruction:
        'Completá el lado derecho bajando mechones largos en arco que caen sobre la mejilla y se recogen suavemente debajo de la patilla.',
      tip: 'Sumar una línea media de división le da textura sedosa al flequillo grueso.',
      action: 'normal'
    },
    {
      title: 'Scrunchie arrugado verde menta',
      instruction:
        'Transformá la elipse alta en una colita de tela mullida dibujando ondas y pliegues gorditos alrededor del aro como si fuera una nube fruncida.',
      tip: 'Redondear los pliegues sin hacer esquinas agudas vuelve el scrunchie super suave.',
      action: 'normal'
    },
    {
      title: 'Arranque elevado de la cola de caballo',
      instruction:
        'Desde adentro del scrunchie sacá el arco alto de mechones que sube un poquito antes de doblarse con fuerza hacia el costado derecho.',
      tip: 'Ese pequeño salto hacia arriba le da energía y volumen a la cola alta.',
      action: 'normal'
    },
    {
      title: 'Tramo medio ondulado de la cola',
      instruction:
        'Bajá los mechones principales en una curva ancha que se abre suavemente hacia la derecha, separando una onda externa más fina para sumar ligereza.',
      tip: 'Mantené las líneas paralelas en el lomo para preparar el futuro brillo caramelo.',
      action: 'normal'
    },
    {
      title: 'Rizo final de la cola de caballo',
      instruction:
        'Cerrá la caída inferior retorciendo la punta hacia adentro en un gancho elegante y sumando dos puntitas sueltas que acompañan el giro.',
      tip: 'Dejar las mechas finales más delgadas evita que la cola termine pesada.',
      action: 'normal'
    },
    {
      title: 'Mechón suelto del lado izquierdo',
      instruction:
        'Trazá la mecha fina que cae desde debajo del flequillo izquierdo siguiendo la mejilla y enrollándose suavemente a la altura de la barbilla.',
      tip: 'Un doble trazo bien pegado al principio que se abre abajo basta para insinuar el rulo.',
      action: 'normal'
    },
    {
      title: 'Mechón derecho y cierre tras la mejilla',
      instruction:
        'Dibujá la mecha rizada que asoma frente al costado derecho de la cabeza junto con el perfil de cabello recogido que se mete detrás de la cara.',
      tip: 'Revisá que ambas mechas sueltas cuelguen más livianas que el volumen de la cola.',
      action: 'normal'
    },
    {
      title: 'Entintado del rostro cilíndrico en 3/4',
      instruction:
        'Con microfibra negra pasá en limpio el perfil redondeado del maniquí frenando contra los flequillos y el mechón rizado derecho.',
      tip: 'Mantené el grosor parejo en la base del mentón para dar estabilidad al busto.',
      action: 'firme'
    },
    {
      title: 'Entintado de la coronilla peinada atrás',
      instruction:
        'Entintá el borde superior y las líneas sutiles que llevan el cabello hacia la colita alta, cuidando detenerte justo en los frunces del scrunchie.',
      tip: 'Apretar menos en el interior deja el área lista para lucir reflejos cálidos.',
      action: 'firme'
    },
    {
      title: 'Entintado de ambas alas del flequillo',
      instruction:
        'Repasá en limpio la raya desplazada, los mechones cortos de la izquierda y el flequillo amplio de la derecha levantando la punta en cada terminación.',
      tip: 'Trazar de un solo golpe firme mantiene limpia la curva suave de las sienes.',
      action: 'firme'
    },
    {
      title: 'Entintado del scrunchie de tela fruncida',
      instruction:
        'Delineá cada onda redondeada del scrunchie y sus pliegues internos con cuidado de no cruzar las líneas del cabello que nacen detrás.',
      tip: 'Dejar la mayor parte de la colita en blanco hace que se note su color menta pastel.',
      action: 'firme'
    },
    {
      title: 'Entintado del arco superior de la cola',
      instruction:
        'Definí el lomo elevado y la primera curva descendente de la cola de caballo siguiendo el flujo natural que sale del centro de la tela.',
      tip: 'Un par de pelos finitos asomando sobre el arco suman mucho encanto natural.',
      action: 'firme'
    },
    {
      title: 'Entintado de las ondas inferiores de la cola',
      instruction:
        'Pasá a tinta toda la caída baja y la punta retorcida en S de la cola larga, dejando que las hebras sueltas terminen finitas como pluma.',
      tip: 'Cuidá la unión interna para que el volumen siga pareciendo una sola masa fluida.',
      action: 'firme'
    },
    {
      title: 'Entintado de los rizos sueltos finales',
      instruction:
        'Terminá el delineado repasando los dos mechones que abrazan las mejillas y la línea suave de pelo recogido que se esconde atrás de la mandíbula derecha.',
      tip: 'Comprobá que el contraste entre mechas finas y contorno grueso sea armónico.',
      action: 'firme'
    },
    {
      title: 'Borrado limpio de la cola y el scrunchie',
      instruction:
        'Retirá con goma blanca el eje curvo celeste, la elipse del scrunchie y el recorrido guía hasta dejar solo la tinta crispada sobre el papel crema.',
      tip: 'Barré suave hacia afuera para no marcar los rizos delgados cerca del mentón.',
      action: 'goma'
    },
    {
      title: 'Sombra cilíndrica en la cara en 3/4',
      instruction:
        'Sombreá el lado derecho curvo y la base del mentón del maniquí con gris lápiz muy suave, acentuando la vuelta en perspectiva de la cabeza.',
      tip: 'Mantener el frente izquierdo brillante refuerza el volumen tridimensional.',
      action: 'color'
    },
    {
      title: 'Castaño caramelo en flequillo y corona',
      instruction:
        'Pintá la frente, las alas del flequillo y la cabeza tirante en caramelo dorado cálido dejando una banda clara curvada sobre cada mechón principal.',
      tip: 'Sumar un toque sutil de marrón tostado cerca de la nuca despega la parte recogida.',
      action: 'color'
    },
    {
      title: 'Scrunchie fruncido en verde menta pastel',
      instruction:
        'Rellená el scrunchie con verde menta suave, marcando sombras salvia muy delicadas dentro de los frunces y dejando iluminados los lomos redondos de la tela.',
      tip: 'Ese verde fresco combina espectacular con el tono caramelo tibio del pelo.',
      action: 'color'
    },
    {
      title: 'Arranque brillante de la cola alta',
      instruction:
        'Coloreá la parte elevada y el tramo superior de la cola en caramelo miel con hebras crema sin cubrir en lo alto de la curva.',
      tip: 'Seguí el sentido curvo del arco con el lápiz para simular el reflejo brillante.',
      action: 'color'
    },
    {
      title: 'Sombras tostadas en la caída y punta',
      instruction:
        'Avanzá hacia la mitad baja y la punta enroscada mezclando castaño cobrizo suave en los huecos profundos con destellos dorados en las ondas externas.',
      tip: 'Oscurecer poquito el lado pegado al cuello hace que la cola salte al frente.',
      action: 'color'
    },
    {
      title: 'Mechas sueltas y toque dorado final',
      instruction:
        'Terminá coloreando los dos rulos sueltos de las mejillas en caramelo suave y repasá los brillos y sombras del scrunchie menta para cerrar la ilustración.',
      tip: 'Un toque final suave en la base del mentón equilibra toda la composición en 3/4.',
      action: 'color'
    }
  ],
  strokes: []
};
