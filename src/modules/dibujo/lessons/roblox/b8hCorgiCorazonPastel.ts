import type { DrawingLesson } from '../../types';

const ROBLOX_PET_MATERIALS = [
  'Lápiz celeste o HB suave',
  'Lápiz 2B y goma blanca',
  'Microfibra o marcador negro fino',
  'Lápices o marcadores de colores'
];

const SLUG = 'mascota-corgi-corazon-pastel';

/** Lección B8h: Corgi con Collar de Corazón (30 micro-pasos) */
export const B8H_LESSON: DrawingLesson = {
  id: 'roblox-mascota-corgi-corazon-pastel',
  code: 'B8h',
  levelId: 'nivel-roblox-mascotas',
  order: 77,
  title: 'Corgi con Collar de Corazón',
  subtitle: 'Corgi caramelo blocky-chibi con franja blanca frontal, orejas grandes, colita pompón y dije corazón',
  emoji: '🐾',
  category: 'roblox-mascotas',
  difficulty: 'Base',
  durationMinutes: 20,
  materials: ROBLOX_PET_MATERIALS,
  coverImage: `./images/dibujo/roblox/${SLUG}-paso-30.webp`,
  stepImages: Array.from({ length: 30 }, (_, i) => `./images/dibujo/roblox/${SLUG}-paso-${i + 1}.webp`),
  steps: [
    {
      title: 'Cubo redondeado de la cabeza',
      instruction:
        'Trazá con lápiz celeste un bloque cuadrado con bordes blandos algo elevado en la hoja y sugerí una leve diagonal superior para la cabeza 3/4 del corgi.',
      tip: 'Dejá bastante margen arriba porque las orejas de corgi son grandes y erguidas.',
      action: 'suave'
    },
    {
      title: 'Ejes del rostro, ojos y nariz',
      instruction:
        'Bajá el eje vertical corrido a la izquierda según el giro 3/4, cruzá la línea horizontal de los ojos y situá dos círculos grandes junto al óvalo nasal.',
      tip: 'Ese eje central también te servirá después para centrar la franja blanca del corgi.',
      action: 'suave'
    },
    {
      title: 'Orejas grandes y bien erguidas',
      instruction:
        'Colocá dos triángulos anchos y redondeados en la punta sobre los lados del cráneo, abriendo ambos hacia afuera para lograr el gesto atento clásico.',
      tip: 'Las orejas de corgi sobresalen bastante respecto a la cabeza, no las hagas chiquitas.',
      action: 'suave'
    },
    {
      title: 'Collar curvo y guía del corazón',
      instruction:
        'Rodeá el cuello con una cinta ovalada inclinada siguiendo el pecho y colgá al frente un circulito mediano que reserva el espacio exacto para el corazón.',
      tip: 'Ubicar el dije apenas hacia la izquierda alinea todo con la vista 3/4.',
      action: 'suave'
    },
    {
      title: 'Cuerpo bajito y patas regordetas',
      instruction:
        'Planteá debajo del collar un torso compacto de cachorrito, dos cápsulas cortas para las patas frontales y un óvalo ancho atrás para la cadera doblada.',
      tip: 'Las patitas del corgi son bien cortitas y tiernas.',
      action: 'suave'
    },
    {
      title: 'Colita corta y elipse de sombra',
      instruction:
        'Sumá detrás de la cadera un pequeño óvalo inclinado hacia arriba para la colita pompón y dibujá en el piso la elipse punteada de apoyo.',
      tip: 'Asegurate de que la sombra abarque desde la pata izquierda hasta la base trasera.',
      action: 'suave'
    },
    {
      title: 'Ojos dulces con brillos estrella',
      instruction:
        'Con lápiz 2B suave redondeá ambos ojos oscuros, trazá un párpado superior apenas más grueso y guardá dos chispitas blancas en forma de estrella en cada iris.',
      tip: 'Un reflejo inferior pequeñito suma profundidad y brillo tierno.',
      action: 'normal'
    },
    {
      title: 'Hocico, lengua alegre y cejitas',
      instruction:
        'Definí la naricita oscura, la boca abierta en sonrisa con la lengua rosada asomando y las dos cejas ovaladas chiquitas flotando sobre la mirada.',
      tip: 'Respetá la franja central despejada entre los dos ojos para las manchas del pelaje.',
      action: 'normal'
    },
    {
      title: 'Contorno cubo y división de la frente',
      instruction:
        'Repasá las mejillas mullidas y la curva superior en 3/4, insinuando suavemente con dos líneas livianas la franja crema que baja desde la frente al hocico.',
      tip: 'Abrí ligeramente esa franja al llegar a las mejillas para copiar el pelaje real del corgi.',
      action: 'normal'
    },
    {
      title: 'Oreja izquierda grande y peludita',
      instruction:
        'Perfilá la oreja izquierda con punta blanda y dibujá su parte interna triangular acompañada por dos o tres mechoncitos cortos cerca de la entrada.',
      tip: 'Hacé el borde exterior apenitas más curvo hacia afuera para que no quede tieso.',
      action: 'normal'
    },
    {
      title: 'Oreja derecha y grosor lateral',
      instruction:
        'Construí la oreja derecha mostrando su perfil ancho y los pelitos de la base interior, cuidando que quede a la misma altura que la izquierda.',
      tip: 'Dejar la abertura interna algo más angosta acentúa la perspectiva.',
      action: 'normal'
    },
    {
      title: 'Collar rosa y dije de corazón mullido',
      instruction:
        'Detallá los bordes del collar alrededor del cuello, el arito plateado al frente y dibujá un corazón regordete con punta suave colgando del centro.',
      tip: 'Agregá una segunda línea muy sutil dentro del contorno derecho del corazón para darle relieve.',
      action: 'normal'
    },
    {
      title: 'Pecho esponjoso alrededor del dije',
      instruction:
        'Trazá los mechones crema que caen en pico debajo del collar formando la pechera peludita típica de los corgis, bordeando el corazón sin taparlo.',
      tip: 'Variá el largo de los mechones laterales para un acabado tierno y mullido.',
      action: 'normal'
    },
    {
      title: 'Pata delantera izquierda y calcetín',
      instruction:
        'Dibujá la pata izquierda un paso más atrás, redondeando los tres deditos y sugiriendo con una línea liviana el borde donde cambia a pelaje crema.',
      tip: 'Mantené las líneas de separación de los dedos cortitas y suaves.',
      action: 'normal'
    },
    {
      title: 'Pata delantera derecha en primer plano',
      instruction:
        'Perfilá la pata frontal derecha más ancha y cercana, con el mismo corte suave para el calcetín blanco y la garrita redondeada apoyada firme.',
      tip: 'Compará ambas bases para que la derecha baje apenas más por la vista 3/4.',
      action: 'normal'
    },
    {
      title: 'Cadera, pata trasera y colita pompón',
      instruction:
        'Completá el lomo curvo, el muslo trasero con su patita asomando y la colita corta terminada en tres o cuatro mechoncitos hacia arriba.',
      tip: 'Una cola bien pequeñita y levantada lo diferencia al instante del Shiba.',
      action: 'normal'
    },
    {
      title: 'Entintado de ojos, nariz y sonrisa',
      instruction:
        'Con microfibra negra pasá en limpio las pupilas dejando los brillos en estrella intactos, las pestañas cortitas, la nariz ovalada y la boquita con lengua.',
      tip: 'Dejá un diminuto reflejo blanco arriba en la nariz para darle volumen.',
      action: 'firme'
    },
    {
      title: 'Entintado de contorno de la cabeza',
      instruction:
        'Entintá las mejillas mullidas y la frente redondeada, evitando apretar fuerte en la arista superior o en las líneas de la franja blanca.',
      tip: 'Las divisiones de color del pelaje quedan muchísimo más lindas sin tinta negra.',
      action: 'firme'
    },
    {
      title: 'Entintado de las dos orejas atentas',
      instruction:
        'Repasá con tinta pareja el perímetro de las orejas grandes y afiná la presión en los mechoncitos de pelaje dentro de cada pabellón.',
      tip: 'Soltá la muñeca al terminar cada pelito interno para que quede puntiagudo.',
      action: 'firme'
    },
    {
      title: 'Entintado del collar y corazón',
      instruction:
        'Delineá la cinta del collar, la argollita metálica que lo sujeta y la silueta gordita del corazón colgando al frente.',
      tip: 'Apoyá despacio la punta en el valle superior del corazón para no redondearlo de más.',
      action: 'firme'
    },
    {
      title: 'Entintado de pechera y pata izquierda',
      instruction:
        'Pasá en limpio la pechera peludita bajo el collar y la pata delantera izquierda con las marquitas curvas de sus deditos.',
      tip: 'Dejá abierta la transición del calcetín blanco para pintarla suavemente.',
      action: 'firme'
    },
    {
      title: 'Entintado de pata derecha firme',
      instruction:
        'Remarcá el contorno de la pata delantera derecha adelantada y las divisiones cortas de los tres dedos apoyados en el suelo.',
      tip: 'Mantené una curva parejita en la parte baja de la garrita.',
      action: 'firme'
    },
    {
      title: 'Entintado de lomo y colita corta',
      instruction:
        'Cerrá en limpio la curva del lomo, la pata trasera flexionada y los mechoncitos levantados de la colita del corgi.',
      tip: 'Usá trazos livianos en los piquitos de la cola para que luzca mullida.',
      action: 'firme'
    },
    {
      title: 'Limpieza total de las líneas guía',
      instruction:
        'Asegurate de que la microfibra esté seca y borrá suavemente todas las guías celestes y los restos de grafito con goma blanca.',
      tip: 'Alrededor del dije corazón pasá la goma con golpecitos suaves para cuidar el trazo.',
      action: 'goma'
    },
    {
      title: 'Orejas y frente en tono caramelo',
      instruction:
        'Pintá las orejas externas y los costados de la frente en caramelo galleta pastel dejando intacta la franja central blanca y aplicando durazno en el interior de las orejas.',
      tip: 'Sombreá el plano lateral derecho un poquito más intenso para marcar el cubo 3D.',
      action: 'color'
    },
    {
      title: 'Ojos espresso, rubor y lengüita',
      instruction:
        'Coloreá ambos iris en marrón espresso con chispas blancas, dejá claras las mejillas y cejas, difuminá rubor rosado y pintá la lengua en rosa suave.',
      tip: 'El rubor sutil sobre el pelaje crema ilumina al toque toda la carita.',
      action: 'color'
    },
    {
      title: 'Collar rosa y dije de corazón',
      instruction:
        'Rellená el collar en rosa chicle pastel, dejá un reflejo gris claro en el arito y pintá el corazón con degradado rosa más profundo hacia la base.',
      tip: 'Un toque blanco arriba a la izquierda del corazón simula un brillo abultado.',
      action: 'color'
    },
    {
      title: 'Pechera crema y patas delanteras',
      instruction:
        'Aplicá sombra muy tenue en gris cálido en la pechera crema, pintá el tramo superior de las patas en caramelo claro y dejá los calcetines blancos.',
      tip: 'Difuminá la unión entre el caramelo y las patitas crema sin marcar líneas duras.',
      action: 'color'
    },
    {
      title: 'Cuerpo caramelo y pata trasera',
      instruction:
        'Coloreá el lomo y la pata trasera en tono caramelo cálido reforzando la sombra bajo el vientre y detrás de la pata delantera derecha.',
      tip: 'Mantené iluminada la garrita trasera para despegarla del fondo.',
      action: 'color'
    },
    {
      title: 'Colita pompón y sombra en el suelo',
      instruction:
        'Terminá la colita alternando base caramelo y punta crema esponjosa, y cerrá la ilustración con la elipse gris suave debajo de las patitas.',
      tip: 'Revisá el equilibrio entre el rosa del corazón y los tonos miel del corgi.',
      action: 'color'
    }
  ],
  strokes: []
};
