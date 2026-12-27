import type { DrawingLesson } from '../../types';

const ANIME_MATERIALS = [
  'Lápiz celeste o HB suave',
  'Lápiz 2B y goma blanca',
  'Microfibra o marcador negro fino',
  'Lápices o marcadores de colores'
];

const SLUG = 'pose-deportiva-patines';

/** Lección A4m: Pose Deportiva con Patines (promovida desde A4-9 · 30 micro-pasos) */
export const A4M_LESSON: DrawingLesson = {
  id: 'anime-pose-deportiva-patines',
  code: 'A4m',
  levelId: 'nivel-anime-cuerpo',
  order: 67,
  title: 'Pose Deportiva con Patines',
  subtitle: 'Pose dinámica patinando con campera de jean, rodete alto y patines pastel',
  emoji: '🛼',
  category: 'anime-cuerpo',
  difficulty: 'Intermedio',
  durationMinutes: 24,
  materials: ANIME_MATERIALS,
  coverImage: `./images/dibujo/anime/${SLUG}-paso-30.webp`,
  stepImages: Array.from({ length: 30 }, (_, i) => `./images/dibujo/anime/${SLUG}-paso-${i + 1}.webp`),
  steps: [
    // --- FASE 1: Guías suaves (1..6) ---
    {
      title: 'Cabeza ovalada y esfera del rodete',
      instruction:
        'Con lápiz celeste suave dibujá el óvalo de la cabeza en la zona alta, el contorno suave del mentón hacia la derecha y el círculo del rodete alto arriba a la izquierda.',
      tip: 'Dejá bastante espacio libre abajo para que entren cómodos el torso, las piernas flexionadas y los dos patines con sus ruedas.',
      action: 'suave'
    },
    {
      title: 'Ejes del rostro, columna y piso',
      instruction:
        'Trazá la cruz curva de la cara con dos óvalos guía para los ojos, la marca de la boca, una columna levemente inclinada hacia adelante y la línea horizontal del piso.',
      tip: 'Inclinar apenitas el eje del cuerpo transmite al instante la sensación de impulso sobre ruedas.',
      action: 'suave'
    },
    {
      title: 'Cuello, hombros y óvalo del torso',
      instruction:
        'Bajá dos rayitas cortas para el cuello, dibujá la barra de los hombros con sus bolitas articulares, encerrá la caja torácica en un óvalo y marcá la línea de la cintura.',
      tip: 'Mantené los hombros relajados y casi horizontales porque los brazos se van a abrir para equilibrar.',
      action: 'suave'
    },
    {
      title: 'Cadera y abanico de la pollera',
      instruction:
        'Sumá el óvalo de la cadera, las bolitas guía de las piernas y abrí un trapecio curvo desde la cintura para reservar el vuelo amplio de la pollera tableada.',
      tip: 'Dejar el borde de la pollera más alto del lado izquierdo ayuda a acompañar el giro del cuerpo.',
      action: 'suave'
    },
    {
      title: 'Brazos abiertos en equilibrio',
      instruction:
        'Extendé los dos brazos hacia los costados desde las bolitas de los hombros, agregá circulitos en codos y muñecas y cerrá cada extremo con un trapecio liviano para las manos.',
      tip: 'Separar bien ambos brazos le da un aire súper alegre y deportivo a la postura patinando.',
      action: 'suave'
    },
    {
      title: 'Piernas flexionadas y bloques de patines',
      instruction:
        'Trazá la pierna trasera levantando el talón y la delantera afirmada sobre el piso con círculos en rodillas y tobillos, sumá los bloques de las botas, los círculos de las ruedas y el arco del pelo.',
      tip: '¡Genial, Oli! Ya tenés el maniquí celeste completo de toda la pose listo para pasar al grafito.',
      action: 'suave'
    },

    // --- FASE 2: Boceto en grafito (7..16) ---
    {
      title: 'Contorno de cara, oreja y cuello',
      instruction:
        'Con lápiz grafito delineá las mejillas suaves, el mentón fino inclinado hacia la derecha, la oreja izquierda con su pliegue y las dos líneas cortas del cuello.',
      tip: 'Hacé el trazo de la mandíbula continuo y sin apretar para conservar la frescura del boceto.',
      action: 'normal'
    },
    {
      title: 'Ojos grandes y pupilas brillantes',
      instruction:
        'Dibujá los arcos superiores gruesos de las pestañas, los párpados inferiores cortitos y los dos óvalos grandes de los iris con sus pupilas y puntitos de brillo.',
      tip: 'Alineá los brillos en el mismo ángulo en ambos ojos para que la mirada quede dulce y enfocada.',
      action: 'normal'
    },
    {
      title: 'Cejas, naricita, sonrisa abierta y rubor',
      instruction:
        'Sumá las cejas arqueadas sobre los ojos, un puntito chiquito para la nariz, la boca abierta en una sonrisa contenta con la lengua y unas rayitas muy tenues de rubor.',
      tip: 'Dejá la parte superior de la boca bien limpia para marcar la curva de los dientes sin recargarla.',
      action: 'normal'
    },
    {
      title: 'Flequillo y mechones del costado',
      instruction:
        'Bocetá las puntas livianas del flequillo cayendo sobre la frente sin tapar los ojos, junto con los mechones curvos que enmarcan las mejillas y rozan la oreja.',
      tip: 'Alterná mechones anchos y finitos con movimiento curvo para evitar que el pelo se vea rígido.',
      action: 'normal'
    },
    {
      title: 'Coronilla, colita de tela y rodete alto',
      instruction:
        'Cerrá la curva de la coronilla, rodeá la base con los pliegues fruncidos de la colita de tela y armá el rodete alto con mechones en espiral y algún pelito suelto.',
      tip: 'No hace falta dibujar cada pelo: unas pocas curvas largas bien colocadas sugieren todo el volumen.',
      action: 'normal'
    },
    {
      title: 'Cuerpo, cuello y bolsillos de la campera',
      instruction:
        'Armá la campera de jean corta con su cuello doblado, las solapas abiertas, los dos bolsillos delanteros con tapita, las costuras verticales y los botoncitos.',
      tip: 'Seguí la curvatura del torso en las costuras para que la tela envuelva el cuerpo de forma real.',
      action: 'normal'
    },
    {
      title: 'Mangas arremangadas, manos y remera',
      instruction:
        'Completá las mangas con los puños doblados, los pliegues suaves de los codos, el cuello redondo de la remera interior y los dedos largos y relajados de cada mano.',
      tip: 'Pensá cada dedo como un cilindrito flexible que acompaña el gesto abierto de mantener el equilibrio.',
      action: 'normal'
    },
    {
      title: 'Pollera tableada en movimiento',
      instruction:
        'Definí la pretina ajustada en la cintura y bajá cada tabla recta pero abriéndose hacia los costados para terminar en un borde inferior quebrado y liviano.',
      tip: 'Incliná un poquito más las tablas de la izquierda para que parezca que la tela flamea al avanzar.',
      action: 'normal'
    },
    {
      title: 'Piernas flexionadas y medias rayadas',
      instruction:
        'Dibujá los muslos, la curva suave de ambas rodillas, las pantorrillas afinándose hacia los tobillos y el elástico superior de las dos medias cortas.',
      tip: 'Marcá una rayita mínima en la rodilla delantera para sugerir volumen sin endurecer la pierna.',
      action: 'normal'
    },
    {
      title: 'Patines clásicos con cordones y ruedas',
      instruction:
        'Cerrá el grafito con las botas altas de ambos patines, la lengüeta, los ojales, los cordones cruzados con moño, las suelas gruesas, los frenos delanteros y las ruedas redondas.',
      tip: 'Prestá atención a que el patín trasero quede inclinado en diagonal y el delantero bien apoyado en el piso.',
      action: 'normal'
    },

    // --- FASE 3: Entintado firme (17..23) ---
    {
      title: 'Entintado de ojos y expresión',
      instruction:
        'Con microfibra negra afirmá primero las pestañas superiores, los iris, las cejas, la naricita y la sonrisa abierta; mantené apenas insinuadas las rayitas del rubor.',
      tip: 'Engrosá apenitas el borde superior del ojo para darle fuerza y alegría a la mirada al instante.',
      action: 'firme'
    },
    {
      title: 'Entintado de rostro, oreja y cuello',
      instruction:
        'Pasá a tinta negra el contorno continuo de mejillas y mentón, el arco externo e interno de la oreja izquierda y las dos líneas finas que bajan hacia el cuello.',
      tip: 'Girar un poco la hoja te va a ayudar a que la curva del mentón salga limpia en un solo trazo.',
      action: 'firme'
    },
    {
      title: 'Entintado del pelo, scrunchie y rodete',
      instruction:
        'Delineá el flequillo, los mechones laterales sueltos, los pliegues redondeados del scrunchie y las líneas curvas que dibujan el rodete alto sin rellenarlo de negro.',
      tip: 'Levantá la punta rápido al llegar al final de cada mechón para conseguir terminaciones finitas.',
      action: 'firme'
    },
    {
      title: 'Entintado de la campera y la remera',
      instruction:
        'Entintá el cuello, las solapas, los bolsillos, los botones, las costuras verticales, las mangas dobladas y el escote y borde de la remera interior.',
      tip: 'Usá un trazo apenas más firme en el contorno exterior y más delicado en costuras y arrugas internas.',
      action: 'firme'
    },
    {
      title: 'Entintado de brazos y manos',
      instruction:
        'Repasá con calma ambos antebrazos y cada dedo extendido cuidando las puntas redondeadas y los pequeños espacios entre dedos.',
      tip: 'Trabajá las manos despacio: unas líneas limpias y suaves hacen que toda la pose luzca profesional.',
      action: 'firme'
    },
    {
      title: 'Entintado de pollera y piernas',
      instruction:
        'Fijá la pretina, cada pliegue recto de la pollera tableada, el borde inferior quebrado y los contornos largos y suaves de los muslos, rodillas y pantorrillas.',
      tip: 'Hacé coincidir las líneas internas de las tablas con las puntitas del borde de abajo para más realismo.',
      action: 'firme'
    },
    {
      title: 'Entintado de medias y patines',
      instruction:
        'Terminá la tinta marcando los bordes de las medias, las botas, los ojales, cada cruce de los cordones, los moños, las suelas, los frenos y el doble aro de las ruedas.',
      tip: 'Dejá bien abiertos los espacios dentro de los cordones y las ruedas para que después entren prolijos los colores.',
      action: 'firme'
    },

    // --- FASE 4: Limpieza con goma (24) ---
    {
      title: 'Limpieza de guías y grafito',
      instruction:
        'Esperá unos segundos a que seque bien la tinta negra y pasá la goma blanca con movimientos suaves por toda la hoja hasta borrar el celeste y el grafito.',
      tip: 'Retirá las migas con un pincel limpio o la palma abierta así no se arruga ni se mancha el dibujo.',
      action: 'goma'
    },

    // --- FASE 5: Color progresivo (25..30) ---
    {
      title: 'Piel durazno, manos, piernas y ojos',
      instruction:
        'Pintá el rostro, la oreja, el cuello, ambos antebrazos, las manos y las piernas en durazno claro con sombras suaves bajo el mentón y la pollera; sumá rubor, boca rosada e iris celestes.',
      tip: 'Dejá intacto el blanco puro de la esclerótica y los puntitos de brillo adentro de cada ojo.',
      action: 'color'
    },
    {
      title: 'Pelo oscuro, rodete y colita coral',
      instruction:
        'Coloreá todo el pelo y el rodete alto en gris carbón oscuro respetando las líneas de los mechones, sumá una luz suave arriba y pintá el scrunchie en rosado coral.',
      tip: 'Aplicá trazos siguiendo la dirección de los mechones para mantener un brillo sedoso y parejo.',
      action: 'color'
    },
    {
      title: 'Campera de jean celeste pastel',
      instruction:
        'Rellená el cuello, los paneles frontales, los bolsillos y las mangas de la campera en celeste jean suave, oscureciendo apenas las solapas, los pliegues del codo y el interior de los puños.',
      tip: 'Dejar los puños y la parte alta de las mangas un tono más clarito realza la luz que viene desde arriba.',
      action: 'color'
    },
    {
      title: 'Pollera coral, remera y medias rayadas',
      instruction:
        'Pintá la pollera tableada en coral rosado con sombra suave dentro de cada pliegue, y dejá la remera y las medias en blanco sumando sus rayitas en amarillo pastel y celeste menta.',
      tip: 'Repetir los tonos pastel en la remera y las medias conecta todo el look de arriba abajo.',
      action: 'color'
    },
    {
      title: 'Patines pastel menta y rosa',
      instruction:
        'Coloreá las botas en verde menta y rosado pastel dejando los cordones bien blancos, pintá las suelas en marrón claro, los frenos en crema y todas las ruedas en rosa chicle.',
      tip: 'Respetá los pequeños reflejos suaves en cada rueda para que parezcan de goma brillante.',
      action: 'color'
    },
    {
      title: 'Sombra en el piso y toque final',
      instruction:
        'Completá la lámina con una sombra ovalada muy suave en beige claro debajo de los dos patines para apoyar con firmeza toda la figura sobre la pista.',
      tip: '¡Tremendo trabajo, Oli! Tu patinadora quedó con una energía increíble y lista para tu carpeta.',
      action: 'color'
    }
  ],
  strokes: []
};
