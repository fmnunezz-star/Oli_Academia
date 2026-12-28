import type { DrawingLesson } from '../../types';

const ROBLOX_PET_MATERIALS = [
  'Lápiz celeste o HB suave',
  'Lápiz 2B y goma blanca',
  'Microfibra o marcador negro fino',
  'Lápices o marcadores de colores'
];

const SLUG = 'mascota-conejito-nube-orejudo';

/** Lección B8c: Conejito Nube Orejudo (30 micro-pasos) */
export const B8C_LESSON: DrawingLesson = {
  id: 'roblox-mascota-conejito-nube-orejudo',
  code: 'B8c',
  levelId: 'nivel-roblox-mascotas',
  order: 72,
  title: 'Conejito Nube Orejudo',
  subtitle: 'Conejito blocky blanco con orejas altísimas, moño celeste, cuello de nube y colita pompón',
  emoji: '🐇',
  category: 'roblox-mascotas',
  difficulty: 'Intermedio',
  durationMinutes: 22,
  materials: ROBLOX_PET_MATERIALS,
  coverImage: `./images/dibujo/roblox/${SLUG}-paso-30.webp`,
  stepImages: Array.from({ length: 30 }, (_, i) => `./images/dibujo/roblox/${SLUG}-paso-${i + 1}.webp`),
  steps: [
    {
      title: 'Cubo 3/4 de la cabeza',
      instruction:
        'Trazá con lápiz celeste un cubo de esquinas suaves algo desplazado hacia abajo en la hoja, marcando la arista vertical izquierda para mostrar claramente la vista 3/4 derecha.',
      tip: 'Dejá bastante espacio vacío arriba porque las orejas largas ocupan casi la mitad del dibujo.',
      action: 'suave'
    },
    {
      title: 'Ejes del rostro mirando a la derecha',
      instruction:
        'Bajá el eje vertical cerca del centro de la cara frontal, cruzalo con la horizontal ocular y ubicá los dos círculos de los ojos bien juntos sobre el plano derecho.',
      tip: 'El ojo derecho va un poquito más angosto por el giro de perspectiva.',
      action: 'suave'
    },
    {
      title: 'Óvalos de las orejas largas',
      instruction:
        'Subí un óvalo muy largo e inclinado hacia atrás para la oreja izquierda erguida, y planteá la oreja derecha subiendo y doblándose en una curva graciosa hacia el costado.',
      tip: 'Dibujá la oreja caída en una sola curva fluida parecida a una cintita doblada.',
      action: 'suave'
    },
    {
      title: 'Moño en la oreja y cuello nube',
      instruction:
        'Anotá un circulito y dos óvalos chiquitos en la base de la oreja izquierda para el moño, y rodeá el cuello con un óvalo horizontal ancho para el collar esponjoso.',
      tip: 'El moño celeste va justo en la esquina del cubo para romper la línea recta.',
      action: 'suave'
    },
    {
      title: 'Torso redondeado y patitas sentadas',
      instruction:
        'Planteá debajo del cuello un cuerpo compacto tipo óvalo, dos cápsulas cortas para las patitas frontales y un óvalo lateral en la izquierda para el muslo doblado.',
      tip: 'Recordá mantener las patitas delanteras rectas y muy cortitas.',
      action: 'suave'
    },
    {
      title: 'Colita pompón y sombra en el suelo',
      instruction:
        'Agregá un círculo esponjoso atrás a la izquierda para la cola de algodón y encerrá la base de todo el conejito con una elipse punteada para la sombra.',
      tip: 'Asegurate de que el pompón quede bien redondo para contrastar con el cubo de la cabeza.',
      action: 'suave'
    },
    {
      title: 'Ojos celestes con destellos y pestañas',
      instruction:
        'Con grafito suave definí ambos ojos redondeados, trazá las cejas finas arqueadas arriba y ubicá dos destellos chiquitos dentro de cada iris junto a una pestaña lateral.',
      tip: 'Los ojos grandes mirando al frente multiplican la ternura en los diseños blocky.',
      action: 'normal'
    },
    {
      title: 'Nariz diminuta, pecas y sonrisa',
      instruction:
        'Dibujá la naricita triangular mínima, la boquita en forma de U doble bien chiquita y apenas tres o cuatro puntitos delicados de pecas sobre las mejillas.',
      tip: 'Tocá el papel apenitas para que las pecas queden casi imperceptibles y tiernas.',
      action: 'normal'
    },
    {
      title: 'Aristas suaves del bloque facial',
      instruction:
        'Reforzá el contorno redondeado del cubo, la curva de la frente plana y la suave transición entre la cara lateral grisácea y la cara frontal luminosa.',
      tip: 'Usá trazos firmes en el borde exterior y muy suavecitos en la arista vertical interna.',
      action: 'normal'
    },
    {
      title: 'Moño celeste con lazos y pliegues',
      instruction:
        'Detallá el nudito central del moño, los dos bucles abultados con sus dobleces interiores y las dos cintas cortas terminadas en piquito que caen sobre la esquina del cubo.',
      tip: 'Curvá las cintas inferiores sobre la mejilla para que parezcan apoyadas en la cabeza.',
      action: 'normal'
    },
    {
      title: 'Oreja izquierda larga y peludita',
      instruction:
        'Perfilá la oreja izquierda bien alta con leves pelitos en el borde externo y marcá su parte interior alargada saliendo detrás del moño.',
      tip: 'Incliná apenas el contorno hacia la derecha arriba para que tenga movimiento.',
      action: 'normal'
    },
    {
      title: 'Oreja derecha doblada en curva',
      instruction:
        'Bocetá la oreja derecha subiendo firme desde la cabeza y cayendo luego hacia afuera en una punta mullida redondeada, mostrando la sombra interna debajo del pliegue.',
      tip: 'Cuidá que la solapa caída cubra parte del trazo posterior de la misma oreja.',
      action: 'normal'
    },
    {
      title: 'Collar esponjoso en forma de nube',
      instruction:
        'Reemplazá el óvalo guía del cuello por ondas esponjosas de distintos tamaños que rodean todo el pecho como una bufanda natural de algodón.',
      tip: 'Juntá los arcos curvos en la parte central baja para darle mayor volumen.',
      action: 'normal'
    },
    {
      title: 'Patitas delanteras con deditos',
      instruction:
        'Dibujá ambas patas frontales paralelas y cortas bajo la nube del pecho, agregando las líneas cortas de los deditos y el borde de la pata trasera derecha al fondo.',
      tip: 'La pata delantera izquierda se apoya apenas más abajo que la derecha.',
      action: 'normal'
    },
    {
      title: 'Cadera redondeada y pata trasera',
      instruction:
        'Completá el contorno suave del costado izquierdo, el muslo flexionado y la patita trasera grande apoyada horizontalmente hacia la derecha.',
      tip: 'Respetá la separación curva entre el muslo y el inicio del abdomen.',
      action: 'normal'
    },
    {
      title: 'Cola de nube bien esponjosa',
      instruction:
        'Transformá el círculo guía de atrás en una colita repleta de nubecitas suaves redondeadas que asoman detrás del muslo.',
      tip: 'Variá ligeramente el tamaño de cada onda para que se vea esponjosa y natural.',
      action: 'normal'
    },
    {
      title: 'Entintado de ojos, nariz y boquita',
      instruction:
        'Pasá a microfibra negra las pestañas, los círculos de los ojos dejando sus brillos blancos libres, las cejitas mínimas, la nariz triangular y la sonrisa.',
      tip: 'Dejá sin entintar fuerte las pecas diminutas: con el lápiz de color se ven mejor.',
      action: 'firme'
    },
    {
      title: 'Entintado del bloque cúbico',
      instruction:
        'Entintá el contorno exterior de la cabeza cuadrada redondeada manteniendo una línea muy fina o suave en la arista vertical del costado.',
      tip: 'Así la cabeza se lee cúbica sin verse dura ni metálica.',
      action: 'firme'
    },
    {
      title: 'Entintado del moño en la oreja',
      instruction:
        'Remarcá con trazo prolijo el nudo central, los dos bucles y las colitas recortadas en V del moño apoyado en la esquina superior izquierda.',
      tip: 'Frená cada rayita de pliegue justo antes de tocar el borde exterior del bucle.',
      action: 'firme'
    },
    {
      title: 'Entintado de ambas orejas largas',
      instruction:
        'Delineá la silueta externa de la oreja izquierda erguida y la curva doblada de la oreja derecha usando trazos más finos para los bordes rosados internos.',
      tip: 'Interrumpí suavemente la tinta donde el moño pasa por delante de la oreja izquierda.',
      action: 'firme'
    },
    {
      title: 'Entintado del collar de nube',
      instruction:
        'Repasá todas las ondas acolchadas del cuello de nube uniendo cada arco con soltura y sumando alguna rayita interior mínima para dar relieve.',
      tip: 'Evitá sobrecargar de rayitas internas para que siga pareciendo livianito.',
      action: 'firme'
    },
    {
      title: 'Entintado de patitas delanteras',
      instruction:
        'Pasá en limpio las dos patas frontales rectas, las separaciones de sus deditos y la puntita de la pata trasera derecha asomando al costado.',
      tip: 'Asegurate de que el piso de cada patita apoye firme sobre la misma línea.',
      action: 'firme'
    },
    {
      title: 'Entintado de cadera y colita pompón',
      instruction:
        'Entintá la espalda, el muslo trasero izquierdo con su pata doblada y todas las ondas redondeadas de la cola de algodón.',
      tip: 'Trazá la cola con pulso liviano para conservar su aspecto esponjoso.',
      action: 'firme'
    },
    {
      title: 'Borrado prolijo de líneas guía',
      instruction:
        'Una vez seca la microfibra, borrá con goma blanca todas las marcas celestes y el grafito residual hasta dejar la hoja impecable.',
      tip: 'Cuidá los bordes del moño y el pompón pasando la goma siempre hacia afuera.',
      action: 'goma'
    },
    {
      title: 'Interior rosado de ambas orejas',
      instruction:
        'Pintá el interior alargado de las dos orejas con rosa bebé pastel y agregá apenas sombra gris azulada en los contornos blancos externos.',
      tip: 'Dejá el centro del pelaje blanco en color papel crema para que brille.',
      action: 'color'
    },
    {
      title: 'Moño celeste pastel con pliegues',
      instruction:
        'Rellená el moño y sus cintas en celeste pastel suave, intensificando el azul claro en el interior de los pliegues y debajo del nudito.',
      tip: 'Un brillo mínimo en la curva superior de cada bucle da sensación de cinta satinada.',
      action: 'color'
    },
    {
      title: 'Ojos celestes, pecas y rubor',
      instruction:
        'Coloreá ambos iris en azul celeste degradado con base clara y parte superior más oscura respetando los destellos, sumá pecas suaves y rubor rosado.',
      tip: 'La parte superior más profunda en el iris hace que la mirada parezca cristalina.',
      action: 'color'
    },
    {
      title: 'Sombra azulada del lado del cubo',
      instruction:
        'Sombreá muy liviano en celeste grisáceo sobre toda la cara lateral izquierda del cubo para separar claramente el plano sombreado de la carita frontal.',
      tip: 'Trazos diagonales finísimos sin apretar dejan un degradado limpio de lápiz.',
      action: 'color'
    },
    {
      title: 'Volumen suave en el cuello de nube',
      instruction:
        'Aplicá sombra celeste grisácea muy tenue debajo de cada curva de la nube y en los pliegues profundos junto al mentón.',
      tip: 'Dejá las crestas superiores de la nube bien claras para que resalten esponjosas.',
      action: 'color'
    },
    {
      title: 'Cuerpo, colita pompón y sombra',
      instruction:
        'Sombreá suavemente los huecos de la cola de algodón, la parte interna de las patitas y cerrá el apoyo con la elipse gris clara del suelo.',
      tip: 'Hacé una revisión final de los brillos celestes de los ojos y del moño.',
      action: 'color'
    }
  ],
  strokes: []
};
