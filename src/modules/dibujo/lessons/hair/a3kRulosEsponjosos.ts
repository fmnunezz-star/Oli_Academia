import type { DrawingLesson } from '../../types';

const ANIME_MATERIALS = [
  'Lápiz celeste o HB suave',
  'Lápiz 2B y goma blanca',
  'Microfibra o marcador negro fino',
  'Lápices o marcadores de colores'
];

const SLUG = 'rulos-esponjosos';

/** Lección A3k: Rulos Esponjosos con Volumen (promovida desde A3-7 · 30 micro-pasos) */
export const A3K_LESSON: DrawingLesson = {
  id: 'anime-rulos-esponjosos',
  code: 'A3k',
  levelId: 'nivel-anime-pelos',
  order: 55,
  title: 'Rulos Esponjosos con Volumen',
  subtitle: 'Cabello lleno de rulos suaves y esponjosos en tono caramelo cobrizo',
  emoji: '🍁',
  category: 'anime-pelos',
  difficulty: 'Intermedio',
  durationMinutes: 22,
  materials: ANIME_MATERIALS,
  coverImage: `./images/dibujo/anime/${SLUG}-paso-30.webp`,
  stepImages: Array.from({ length: 30 }, (_, i) => `./images/dibujo/anime/${SLUG}-paso-${i + 1}.webp`),
  steps: [
    // --- FASE 1: Guías suaves (1..6) ---
    {
      title: 'Óvalo base del cráneo',
      instruction:
        'Con lápiz celeste suave trazá un óvalo centrado un poquito arriba de la mitad de la hoja para ubicar el volumen real del cráneo.',
      tip: 'No hagas el óvalo enorme: después los rulos van a crecer hacia afuera y necesitan aire en los costados.',
      action: 'suave'
    },
    {
      title: 'Eje de simetría y línea de ojos',
      instruction:
        'Bajá una línea vertical bien derechita justo por el medio del óvalo y cruzala con una horizontal suave apenas debajo del centro para los ojos.',
      tip: 'Como el personaje mira de frente, esta cruz te asegura que ambos ojos y las mejillas queden parejitos.',
      action: 'suave'
    },
    {
      title: 'Guías ovaladas de ojos y cejas',
      instruction:
        'Ubicá dos óvalos iguales sobre la línea horizontal, dejando entre ellos el espacio aproximado de un ojo, y sumá arriba dos arcos suaves para las cejas.',
      tip: 'Mantené las dos cejas arqueadas con suavidad: le dan enseguida una expresión tranquila y amigable.',
      action: 'suave'
    },
    {
      title: 'Curva de mejillas, mentón y orejitas',
      instruction:
        'Bajá desde los lados del óvalo con mejillas redonditas hasta un mentón dulce en el eje central y asomá dos pequeños arcos a los costados para las orejas.',
      tip: 'No cierres el mentón en punta: la curva tierna combina perfecto con la textura suave de los rulos.',
      action: 'suave'
    },
    {
      title: 'Nube esponjosa del cabello y sonrisa',
      instruction:
        'Marcá la naricita y el arco de la sonrisa, sumá una guía curva para el flequillo y rodeá toda la cabeza con una gran nube en forma de campana.',
      tip: 'Esa nube exterior es el secreto del volumen: dibujala bien ancha a los lados y con altura arriba de la coronilla.',
      action: 'suave'
    },
    {
      title: 'Cuello, escote doble y hombros',
      instruction:
        'Trazá dos líneas curvas suaves para el cuello, dos arcos concéntricos para la remera interior y el cuello del suéter, y prolongá ambos hombros hacia abajo.',
      tip: 'Dejá el cuello del suéter apenas más bajo adelante para que el tejido se sienta cómodo y real.',
      action: 'suave'
    },

    // --- FASE 2: Boceto a lápiz normal (7..16) ---
    {
      title: 'Contorno de mejillas y mentón',
      instruction:
        'Con lápiz 2B liviano repasá el contorno definitivo del rostro, suavizando las mejillas llenitas hasta unirlas con delicadeza en el mentón.',
      tip: 'Usá un trazo limpio y continuo desde cada costado hacia el centro para lograr simetría natural.',
      action: 'normal'
    },
    {
      title: 'Orejitas asomando y cuello',
      instruction:
        'Definí apenas el borde inferior de las orejas que se ven detrás de los mechones y marcá las dos curvas limpias que forman los costados del cuello.',
      tip: 'No dibujes toda la oreja completa: los rulos laterales van a tapar gran parte y solo asoma el lóbulo.',
      action: 'normal'
    },
    {
      title: 'Párpados superiores y pestañas',
      instruction:
        'Trazá el arco grueso de las pestañas superiores con dos o tres piquitos hacia afuera, el pliegue suave del párpado y los puntitos inferiores del ojo.',
      tip: 'Dale un poquito más de grosor al borde externo del ojo para que la mirada resalte al instante.',
      action: 'normal'
    },
    {
      title: 'Iris ovalados, pupila y brillos',
      instruction:
        'Dibujá ambos iris redondos apenas tocando el borde inferior, ubicá el arco central de la pupila y reservá dos circulitos de luz en la parte superior.',
      tip: 'Mantené los brillos ubicados hacia el mismo lado en los dos ojos para que la luz se vea coherente.',
      action: 'normal'
    },
    {
      title: 'Cejas, naricita, sonrisa y rubor',
      instruction:
        'Sumá las cejas arqueadas bien finas, una rayita vertical mínima para la nariz, una sonrisa amplia con un pequeño aire central y rayitas oblicuas de rubor.',
      tip: 'Trazá el rubor con muy poca presión: seis rayitas cortas y parejas en cada mejilla bastan para darle vida.',
      action: 'normal'
    },
    {
      title: 'Flequillo rizado sobre la frente',
      instruction:
        'Empezá a dar forma a los rulos frontales cayendo en ondas y rizos en forma de letra S o C que rozan las cejas y se enrollan sobre la frente.',
      tip: 'Alterná rulos cerrados con puntas abiertas hacia distintos lados para evitar que parezcan idénticos.',
      action: 'normal'
    },
    {
      title: 'Espirales delanteros sobre los hombros',
      instruction:
        'Construí los dos mechones rizados largos que bajan delante de cada oreja y serpentean sobre el suéter hasta terminar en puntas enroscadas.',
      tip: 'Pensá cada rulo como una cintita girando: primero se abre la curva y enseguida se estrecha hacia la punta.',
      action: 'normal'
    },
    {
      title: 'Coronilla y masa exterior de rulos',
      instruction:
        'Completá la silueta esponjosa alrededor de la campana guía sumando rulos abultados en la coronilla, capas laterales con puntas hacia afuera y rizos internos.',
      tip: 'Rompé el borde exterior con mechoncitos sueltos en gancho: eso transmite al toque ligereza y movimiento.',
      action: 'normal'
    },
    {
      title: 'Cuello salvia y borde acanalado',
      instruction:
        'Trazá la tirita fina de la remera interior pegada al cuello y dibujá debajo el borde ancho del suéter con líneas radiales cortitas para el tejido.',
      tip: 'Interrumpí el cuello donde lo cruzan los espirales delanteros para respetar qué capa va por delante.',
      action: 'normal'
    },
    {
      title: 'Hombros y tejido vertical del suéter',
      instruction:
        'Bajá los hombros con caída relajada, marcá los pliegues curvos de las axilas y llená el pecho con líneas verticales suaves que acompañen la forma del cuerpo.',
      tip: 'Curvá apenas las rayas en el borde de las mangas para dar sensación de volumen cilíndrico.',
      action: 'normal'
    },

    // --- FASE 3: Entintado firme (17..23) ---
    {
      title: 'Tinta firme en los ojos',
      instruction:
        'Repasá con microfibra negra las pestañas superiores, los pliegues, el contorno redondo del iris y los arcos finos de pupila y brillos.',
      tip: 'Dejá el interior del iris hueco y limpio: el color verde después se encarga de darle toda la profundidad.',
      action: 'firme'
    },
    {
      title: 'Tinta en cejas, boca y detalles',
      instruction:
        'Definí en negro seguro las cejas finitas, el puntito vertical de la nariz y la sonrisa suave, conservando muy delicadas las rayitas del rubor.',
      tip: 'Si dejás el rubor en trazo liviano, se va a fundir con el rosado mucho más lindo al pintar.',
      action: 'firme'
    },
    {
      title: 'Tinta en rostro, orejas y cuello',
      instruction:
        'Entintá de un solo movimiento fluido las mejillas, el mentón, las orejitas que asoman y las dos líneas curvas del cuello.',
      tip: 'Girar apenas la hoja te ayuda a lograr curvas de mejilla mucho más parejas y sin temblores.',
      action: 'firme'
    },
    {
      title: 'Tinta en flequillo y espirales frontales',
      instruction:
        'Pasá a tinta limpia los rizos del flequillo sobre la frente y las dos mechas en espiral que caen por delante de los hombros.',
      tip: 'Levantá la microfibra rápido al final de cada rulo para conseguir puntas afiladas y con onda.',
      action: 'firme'
    },
    {
      title: 'Tinta en coronilla y rulos externos',
      instruction:
        'Delineá toda la nube de rulos exteriores, los remolinos de la parte alta y los trazos curvos internos que separan un mechón del otro.',
      tip: 'Dejá algunas líneas internas sin cerrar del todo para que el cabello respire y se vea súper esponjoso.',
      action: 'firme'
    },
    {
      title: 'Tinta en cuello doble tejido',
      instruction:
        'Repasá el contorno firme de la remera interior y del cuello grueso del suéter, manteniendo más finas las rayitas radiales del elástico.',
      tip: 'Usar menor presión en las marcas del tejido hace que se lea la textura sin competir con la cara.',
      action: 'firme'
    },
    {
      title: 'Tinta en hombros y cuerpo del suéter',
      instruction:
        'Cerrá el entintado delineando hombros, pliegues de las mangas y las rayas verticales suaves que recorren todo el suéter hasta el borde inferior.',
      tip: 'Revisá que no te falte ninguna curva de rulo antes de pasar la goma blanca.',
      action: 'firme'
    },

    // --- FASE 4: Limpieza (24) ---
    {
      title: 'Borrado de guías celestes y grafito',
      instruction:
        'Esperá a que seque bien la tinta y borrá suave todo el trazado celeste y el lápiz sobrante hasta que solo queden tus líneas negras limpias.',
      tip: 'Pasá la goma sin frotar fuerte sobre el papel para conservar lisita la superficie antes de colorear.',
      action: 'goma'
    },

    // --- FASE 5: Color progresivo (25..30) ---
    {
      title: 'Piel durazno, sombra y rubor',
      instruction:
        'Pintá rostro, frente entre los rizos, orejas y cuello con durazno claro, agregando sombra cálida bajo el mentón y un rubor rosado suave en ambas mejillas.',
      tip: 'Respetá bien el blanco de la esclerótica de los ojos para que la mirada quede luminosa y limpia.',
      action: 'color'
    },
    {
      title: 'Ojos verde oliva y reflejos',
      instruction:
        'Rellená los iris en degradé de verde oscuro arriba a verde manzana luminoso abajo, manteniendo intactos los circulitos blancos de brillo.',
      tip: 'Aclarar bien la medialuna inferior crea ese efecto cristalino lleno de ternura.',
      action: 'color'
    },
    {
      title: 'Base plana caramelo cobrizo',
      instruction:
        'Cubrí parejo todo el volumen del cabello —flequillo, espirales y rulos exteriores— con un tono caramelo cobrizo uniforme sin apretar el trazo.',
      tip: 'Si usás lápices de colores, pintá suave en capas parejas para poder agregar luces y sombras después.',
      action: 'color'
    },
    {
      title: 'Luces doradas y volumen en cada rulo',
      instruction:
        'Profundizá con marrón cobrizo cálido por dentro de cada espiral, debajo del flequillo y detrás del cuello, rescatando brillos durazno claros en las curvas altas.',
      tip: 'Seguir la curva en C de cada rulo al sombrear multiplica al instante la sensación de cabello esponjoso.',
      action: 'color'
    },
    {
      title: 'Cuello interior salvia y borde crema',
      instruction:
        'Coloreá la tirita interna en verde salvia pastel y rellená el cuello tejido del suéter en crema suave, respetando los espirales que pasan por encima.',
      tip: 'Ese toque de verde salvia junto al caramelo del pelo repite el color de los ojos y unifica toda la paleta.',
      action: 'color'
    },
    {
      title: 'Suéter crema acanalado y cierre final',
      instruction:
        'Completá el cuerpo y las mangas en crema cálido con sombras beige suaves en los pliegues, el contorno del cuello y debajo de los rulos.',
      tip: '¡Quedaron increíbles tus Rulos Esponjosos con Volumen! Animate a probar esta misma técnica cambiando el largo o el color.',
      action: 'color'
    }
  ],
  strokes: []
};
