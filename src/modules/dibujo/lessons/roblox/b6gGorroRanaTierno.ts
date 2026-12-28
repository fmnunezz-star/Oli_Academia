import type { DrawingLesson } from '../../types';

const ROBLOX_ACCESSORY_MATERIALS = [
  'Lápiz celeste o HB suave',
  'Lápiz 2B y goma blanca',
  'Microfibra o marcador negro fino',
  'Lápices o marcadores de colores'
];

const SLUG = 'accesorio-gorro-rana-tierno';

/** Lección B6g: Gorro de Rana Tierno (30 micro-pasos) */
export const B6G_LESSON: DrawingLesson = {
  id: `roblox-${SLUG}`,
  code: 'B6g',
  levelId: 'nivel-roblox-accesorios',
  order: 56,
  title: 'Gorro de Rana Tierno',
  subtitle: 'Gorro tejido en verde salvia pastel con ojos saltones bordados, sonrisa dulce, rubor y margarita crema',
  emoji: '🐸',
  category: 'roblox-accesorios',
  difficulty: 'Intermedio',
  durationMinutes: 20,
  materials: ROBLOX_ACCESSORY_MATERIALS,
  coverImage: `./images/dibujo/roblox/${SLUG}-paso-30.webp`,
  stepImages: Array.from({ length: 30 }, (_, i) => `./images/dibujo/roblox/${SLUG}-paso-${i + 1}.webp`),
  steps: [
    {
      title: 'Eje inclinado y cúpula del gorro tejido',
      instruction:
        'Con lápiz celeste suave trazá un eje inclinado apenas hacia la izquierda y apoyá un óvalo ancho redondeado que enmarque toda la cúpula de lana.',
      tip: 'Dejá bastante margen arriba para acomodar las dos protuberancias redondas de los ojos.',
      action: 'suave'
    },
    {
      title: 'Banda ancha del puño doblado',
      instruction:
        'En la base del óvalo dibujá dos curvas paralelas amplias inclinadas hacia abajo a la derecha formando la franja gruesa del borde enrollado.',
      tip: 'Darle buena altura al doblez hace que el gorro se vea calentito y mullido.',
      action: 'suave'
    },
    {
      title: 'Elipse interior de la abertura',
      instruction:
        'Completá abajo una elipse suave siguiendo la inclinación del puño para señalar el hueco oscuro donde entraría la cabeza.',
      tip: 'Curvar ambos extremos hacia arriba asegura una perspectiva frontal realista.',
      action: 'suave'
    },
    {
      title: 'Bultos y círculos de los ojos de rana',
      instruction:
        'Sobre las dos esquinas altas del domo apoyá óvalos saltones y ubicá adentro sendos círculos más chicos para marcar el tamaño de las pupilas oscuras.',
      tip: 'Separar bien los ojos saltones le da al gorro la expresión clásica y graciosa de ranita.',
      action: 'suave'
    },
    {
      title: 'Encaje de la margarita y el rubor',
      instruction:
        'Anotá un círculo en la ladera derecha del gorro para la margarita tejida y dos óvalos chiquitos en los extremos del puño para las mejillas rosadas.',
      tip: 'Colocar la flor de un solo lado rompe la simetría y vuelve el gorro todavía más tierno.',
      action: 'suave'
    },
    {
      title: 'Sonrisa central y elipse de sombra',
      instruction:
        'Trazá una curvita chica entre las dos mejillas para la boca sonriente y cerrá abajo con una elipse horizontal punteada para la sombra proyectada.',
      tip: 'Centrar la boca justo en el eje inclinado mantiene simpática y derecha la carita.',
      action: 'suave'
    },
    {
      title: 'Ojo izquierdo con relieve de lana',
      instruction:
        'Con lápiz de grafito redondeá el bulto izquierdo con ondulación sutil de punto tejido, dibujá la pupila oscura con un brillito y el contorno del borde.',
      tip: 'Mantené el ojo apenas más alto que el derecho siguiendo la inclinación del gorro.',
      action: 'normal'
    },
    {
      title: 'Ojo derecho en relieve acolchado',
      instruction:
        'Construí el ojo derecho del mismo modo, agregando la ligera sombra curva en la base donde se cose firmemente sobre la cúpula tejida.',
      tip: 'Dejar un círculo blanco pequeño dentro del iris oscuro despierta al instante la mirada.',
      action: 'normal'
    },
    {
      title: 'Margarita crema con hojita y tallo',
      instruction:
        'Bocetá el botón redondo del centro de la flor, siete pétalos alargados y redondeados alrededor, y una ramita curva corta saliendo hacia abajo.',
      tip: 'Variar levemente el ángulo de los pétalos la hace parecer bordada a mano sobre la lana.',
      action: 'normal'
    },
    {
      title: 'Trenzas altas del lado izquierdo',
      instruction:
        'Empezá a sugerir las columnas verticales de punto trenzado en el sector alto izquierdo, haciendo que cada trenza siga la curva hacia el centro.',
      tip: 'Pensá cada eslabón del tejido como una V redondeada que se repite hacia arriba.',
      action: 'normal'
    },
    {
      title: 'Trenzas altas alrededor de la flor',
      instruction:
        'Continuá las columnas curvas del tejido en la mitad derecha pasando suavemente por detrás de los pétalos de la margarita sin encimarlos.',
      tip: 'Frenar las trenzas justo en el contorno de los pétalos resalta el relieve de la flor.',
      action: 'normal'
    },
    {
      title: 'Bajada media de trenzas izquierdas',
      instruction:
        'Extendé los puntos en forma de espiga descendiendo hacia el borde del doblez en el lado izquierdo, redondeando los bordes exteriores.',
      tip: 'Acortar y curvar un poquito los puntos del margen da realismo a la vuelta del gorro.',
      action: 'normal'
    },
    {
      title: 'Bajada media de trenzas derechas',
      instruction:
        'Completá el sector medio derecho del domo bajando las líneas del punto hasta apoyarse sobre el borde superior grueso del puño doblado.',
      tip: 'Alterná rayitas suaves para no recargar demasiado las zonas donde luego va la sombra.',
      action: 'normal'
    },
    {
      title: 'Lado izquierdo del puño, mejilla y boca',
      instruction:
        'Dibujá el grosor ondulado de la mitad izquierda del doblez con sus columnas alternadas, el óvalo de rubor suave y la sonrisa bordada en arco.',
      tip: 'Hacé el bordado de la boca bien limpio y grueso para que destaque sobre la lana.',
      action: 'normal'
    },
    {
      title: 'Lado derecho del puño y mejilla',
      instruction:
        'Continuá el borde doblado hasta la vuelta derecha, incluyendo el segundo parche ovalado de rubor y los relieves suaves de las costillas del tejido.',
      tip: 'Ensanchá apenas el extremo derecho inferior siguiendo la vista en tres cuartos.',
      action: 'normal'
    },
    {
      title: 'Abertura interior y revisión del tejido',
      instruction:
        'Cerrá la curva gruesa de la base inferior y sugerí el tejido más liso y apretado en el forro interno visible dentro del gorro.',
      tip: 'Revisá que las columnas de la cúpula y las del puño queden fluidas antes de entintar.',
      action: 'normal'
    },
    {
      title: 'Entintado de los dos ojos saltones',
      instruction:
        'Con microfibra negra pasá en limpio los dos bultos redondos con sus ondulaciones de lana, las pupilas oscuras con reflejo y sus arcos de base.',
      tip: 'Presioná parejo para rellenar las pupilas sin tapar el puntito blanco de brillo.',
      action: 'firme'
    },
    {
      title: 'Entintado nítido de la margarita',
      instruction:
        'Repasá el contorno de los siete pétalos de la margarita, el círculo central y el tallito delgado manteniendo las líneas limpias y separadas del fondo.',
      tip: 'Una tinta levemente más marcada alrededor de la flor la hace sobresalir de la textura tejida.',
      action: 'firme'
    },
    {
      title: 'Entintado del domo izquierdo tejido',
      instruction:
        'Entintá el borde exterior ondulado izquierdo de la cúpula y delineá las trenzas interiores con trazos muy finos para que se lea la textura sin ruido.',
      tip: 'Conviene interrumpir suavemente las líneas internas para no endurecer la lana.',
      action: 'firme'
    },
    {
      title: 'Entintado del domo derecho tejido',
      instruction:
        'Continuá por la silueta derecha del gorro y sus columnas de espigas alrededor del ojo y la margarita respetando siempre la curvatura de la cabeza.',
      tip: 'Dejá que la línea externa del borde sea claramente más firme que las rayitas de las trenzas.',
      action: 'firme'
    },
    {
      title: 'Entintado del puño izquierdo y sonrisa',
      instruction:
        'Pasá en limpio la curva superior e inferior izquierda del doblez, sus costillas suaves, el rubor sugerido y la sonrisa curva bien marcada.',
      tip: 'La boquita negra con puntas redondeadas es el corazón simpático de todo el accesorio.',
      action: 'firme'
    },
    {
      title: 'Entintado del puño derecho y costillas',
      instruction:
        'Completá el contorno abombado derecho de la solapa doblada, las separaciones suaves de los puntos y la segunda mejilla ovalada.',
      tip: 'En la zona del rubor dejá los trazos tejidos muy livianos para que el rosa quede limpio.',
      action: 'firme'
    },
    {
      title: 'Entintado de la abertura y borde final',
      instruction:
        'Cerrá la tinta marcando el labio grueso de la parte inferior del gorro y las rayitas finas del fondo hueco junto con cualquier línea pendiente.',
      tip: 'Revisá que el borde que envuelve la cabeza se vea mullido y continuo en toda la vuelta.',
      action: 'firme'
    },
    {
      title: 'Limpieza total de guías y grafito',
      instruction:
        'Con la goma blanca limpiá con suavidad todas las líneas celestes y trazos auxiliares hasta dejar el gorrito tejido reluciente sobre papel puro.',
      tip: 'Apoyá la mano con suavidad para no manchar los puntos chiquitos de las trenzas.',
      action: 'goma'
    },
    {
      title: 'Ojos saltones en verde salvia y espresso',
      instruction:
        'Pintá ambos bultos de los ojos en verde salvia pastel dejando un aro clarito alrededor de las pupilas espresso oscuras con brillo blanco.',
      tip: 'Dejar el centro más clarito alrededor del iris le da relieve de pelota de peluche.',
      action: 'color'
    },
    {
      title: 'Margarita crema con centro miel',
      instruction:
        'Rellená el centro de la flor con amarillo cálido suave y aplicá un susurro crema beige en las bases de cada pétalo dejando las puntas iluminadas.',
      tip: 'Esos pétalos claritos resaltan precioso sobre el fondo verde salvia tejido.',
      action: 'color'
    },
    {
      title: 'Lana verde salvia en toda la cúpula',
      instruction:
        'Coloreá el domo superior del gorro en verde matcha pastel, reforzando suavemente los costados y el pie de los ojos para lograr volumen redondo.',
      tip: 'Sombrear apenas un lado de cada trenza realza mágicamente la sensación de tejido grueso.',
      action: 'color'
    },
    {
      title: 'Puño tejido, mejillas rosas y sonrisa',
      instruction:
        'Pintá la franja doblada en verde salvia clarito y rellená las dos mejillas ovaladas con rosa bebé en rayitas diagonales muy delicadas.',
      tip: 'Dejá una banda de luz a lo largo del frente del puño para acentuar su espesor blando.',
      action: 'color'
    },
    {
      title: 'Interior en sombra verde grisácea',
      instruction:
        'Sombreá la cara interior curva con verde salvia más oscuro y gris lápiz suave, profundizando sobre todo en la parte izquierda del hueco.',
      tip: 'Un interior bien sombreado separa el borde frontal y da realismo tridimensional.',
      action: 'color'
    },
    {
      title: 'Sombra proyectada y toque final',
      instruction:
        'Rellená la elipse del suelo con grafito suave horizontal y revisá que el brillo de los ojos, la sonrisa y la margarita luzcan parejos y alegres.',
      tip: 'Difuminá el borde de la sombra para completar el acabado tierno del accesorio.',
      action: 'color'
    }
  ],
  strokes: []
};
