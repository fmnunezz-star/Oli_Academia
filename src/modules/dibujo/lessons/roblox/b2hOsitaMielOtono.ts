import type { DrawingLesson } from '../../types';

const ROBLOX_AVATAR_MATERIALS = [
  'Lápiz celeste o HB suave',
  'Lápiz 2B y goma blanca',
  'Microfibra o marcador negro fino',
  'Lápices o marcadores de colores'
];

const SLUG = 'osita-miel-otono';

/** Lección B2h: Osita Miel de Otoño (promovida desde B2-8 · 30 micro-pasos) */
export const B2H_LESSON: DrawingLesson = {
  id: 'roblox-osita-miel-otono',
  code: 'B2h',
  levelId: 'nivel-roblox-avatares',
  order: 18,
  title: 'Osita Miel de Otoño',
  subtitle: 'Avatar otoñal con gorro tejido de orejitas de oso, suéter trenzado, mochila con ositos y pollera escocesa',
  emoji: '🧸',
  category: 'roblox-avatares',
  difficulty: 'Intermedio',
  durationMinutes: 24,
  materials: ROBLOX_AVATAR_MATERIALS,
  coverImage: `./images/dibujo/roblox/${SLUG}-paso-30.webp`,
  stepImages: Array.from({ length: 30 }, (_, i) => `./images/dibujo/roblox/${SLUG}-paso-${i + 1}.webp`),
  steps: [
    {
      title: 'Óvalo de la cabeza y eje simétrico',
      instruction:
        'Con lápiz celeste suave trazá el eje vertical centrado y ubicá arriba un óvalo ancho redondeado para la cabeza tierna del avatar otoñal.',
      tip: 'Dejá buen margen en la parte superior para el gorro tejido grueso y sus dos orejas redondas de oso.',
      action: 'suave'
    },
    {
      title: 'Cruz facial, ojos y línea de hombros',
      instruction:
        'Marcá la horizontal de los ojos a mitad de la cara, dos círculos grandes separados, la curvita guía de la sonrisa y una línea recta pareja para los hombros.',
      tip: 'Al ser una pose frontal bien simétrica, el eje vertical te ayuda a que todo quede equilibrado.',
      action: 'suave'
    },
    {
      title: 'Suéter mullido, pollera y base del piso',
      instruction:
        'Debajo planteá una caja acolchada para el suéter tejido, un trapecio acampanado para la pollera escocesa y la elipse suave abajo para la sombra del suelo.',
      tip: 'Hacé el suéter un poquitito ancho para que se note el volumen abrigado de la lana gruesa.',
      action: 'suave'
    },
    {
      title: 'Brazos en A y dos manos C abiertas',
      instruction:
        'Sacá ambos brazos en diagonal simétrica hacia abajo con dos herraduras C abiertas a los costados para lograr la postura cálida y acogedora.',
      tip: 'Compará la inclinación de ambos codos para asegurarte de que bajen al mismo ángulo.',
      action: 'suave'
    },
    {
      title: 'Piernas Roblox, medias y mocasines',
      instruction:
        'Bajá dos prismas sólidos firmes desde la pollera, marcá la altura de las medias acanaladas y cerrá abajo con dos bloques redondeados para los zapatos.',
      tip: 'Colocá el pie izquierdo un poquito más alto que el derecho para darle naturalidad a la pose.',
      action: 'suave'
    },
    {
      title: 'Gorro de oso, orejas, moños y melena',
      instruction:
        'Envolvé la parte alta con el óvalo grueso del gorro, sumá dos círculos chicos arriba para las orejas de oso, triángulos laterales para los moños y la onda del pelo.',
      tip: 'Ubicá las dos orejitas bien separadas hacia los lados para que se lean como orejas de osito enseguida.',
      action: 'suave'
    },
    {
      title: 'Contorno facial y ojos grandes color miel',
      instruction:
        'Con grafito definí las mejillas mullidas y dibujá ambos ojos amplios con pestañas superiores marcadas, iris redondos y doble circulito de brillo blanco.',
      tip: 'Asegurate de que el iris y los brillos caigan en el mismo sitio en ambos ojos.',
      action: 'normal'
    },
    {
      title: 'Cejas finitas, rubor y sonrisa tierna',
      instruction:
        'Sumá dos cejas suaves debajo del flequillo, insinuá el rubor cálido en ambas mejillas y trazá una curvita corta y serena para la sonrisa.',
      tip: 'La expresión calma hace juego perfecto con los colores suaves de otoño.',
      action: 'normal'
    },
    {
      title: 'Flequillo abullonado bajo el gorro',
      instruction:
        'Trazá el flequillo suave saliendo justo del borde tejido del gorro con aberturas sutiles que dejan asomar las cejas sobre la frente.',
      tip: 'Curvá apenas los mechones del centro hacia abajo y los costados hacia afuera.',
      action: 'normal'
    },
    {
      title: 'Ondas castañas largas a ambos lados',
      instruction:
        'Bocetá los rizos suaves de largo medio que bajan por detrás de los hombros hasta rozar la parte alta de las mangas con puntitas curvadas.',
      tip: 'Agrupá el cabello en mechas anchas en S para no recargar el borde del suéter.',
      action: 'normal'
    },
    {
      title: 'Gorro tejido con orejas y moños marrones',
      instruction:
        'Definí el borde doblado acanalado del gorro, las columnas trenzadas en la cúpula, las orejitas peluditas con su interior redondo y los dos moños de cinta al pie de cada oreja.',
      tip: 'Hacé el contorno de las orejas con ondulaciones diminutas para sugerir textura de peluche.',
      action: 'normal'
    },
    {
      title: 'Manos C y mangas del suéter trenzado',
      instruction:
        'Detallá ambas manos C con su borde de volumen interior, los puños acanalados con rayitas y el cuerpo holgado de las dos mangas tejidas.',
      tip: 'Una suave curva en cada hombro ayuda a sentir el peso mullido de la lana.',
      action: 'normal'
    },
    {
      title: 'Suéter trenzado y mini ositos en correas',
      instruction:
        'Planteá el cuello redondo acanalado, las columnas verticales de trenzas en el frente del suéter y dos correas finas con un mini osito colgando sobre cada hombro.',
      tip: 'Asomá también una orejita de la mochila detrás del hombro derecho para completar el guiño de oso.',
      action: 'normal'
    },
    {
      title: 'Pollera escocesa tableada de otoño',
      instruction:
        'Armá el abanico de tablas acampanadas y marcá con lápiz bien suave las franjas verticales y horizontales que cruzarán el estampado escocés.',
      tip: 'Curvá apenas las rayas horizontales siguiendo la forma redondeada de la falda.',
      action: 'normal'
    },
    {
      title: 'Piernas sólidas y medias acanaladas',
      instruction:
        'Definí los bloques rectos de ambos muslos con su bisel lateral y dibujá debajo las medias gruesas con el puño doblado y rayitas verticales suaves.',
      tip: 'Dejar las rayas de las medias bien espaciadas hace que se vean esponjosas y abrigadas.',
      action: 'normal'
    },
    {
      title: 'Mocasines marrones y sombra del piso',
      instruction:
        'Cerrá la base con los zapatos tipo guillermina de punta redonda, tira sobre el empeine con botoncito lateral y suela firme, sumando la guía del óvalo de sombra.',
      tip: 'Mostrando la cara lateral de ambos zapatos lográs más volumen tridimensional en los pies.',
      action: 'normal'
    },
    {
      title: 'Entintado de ojos, sonrisa y rostro',
      instruction:
        'Con microfibra negra pasá en limpio las pestañas gruesas, los iris con reflejos, las cejas delicadas, la sonrisa calma y la curva suave de las mejillas.',
      tip: 'Dejá que el contorno del rostro sea apenas más fino que las pestañas superiores.',
      action: 'firme'
    },
    {
      title: 'Entintado del flequillo y rizos miel',
      instruction:
        'Repasá en limpio el flequillo bajo el gorro y las ondas laterales hasta las mangas afinando el pulso al terminar cada puntita.',
      tip: 'Recordá frenar los trazos del pelo donde se crucen los mini ositos colgando en el pecho.',
      action: 'firme'
    },
    {
      title: 'Entintado del gorro, orejas y moños',
      instruction:
        'Entintá el borde doblado del gorro, las orejas peluditas y los dos moños de cinta con sus puntas caídas, dejando las trenzas suaves para definir con color.',
      tip: 'Usar trazos finos en el interior del tejido evita que el gorro quede recargado de tinta negra.',
      action: 'firme'
    },
    {
      title: 'Entintado de manos C y mangas tejidas',
      instruction:
        'Remarcá ambas manos C con su grosor interno, las mangas anchas del suéter y las rayitas suaves de los puños acanalados.',
      tip: 'Un trazo continuo en cada manga mantiene la silueta limpia y ordenada.',
      action: 'firme'
    },
    {
      title: 'Entintado del suéter y los mini ositos',
      instruction:
        'Pasá en limpio el cuello, el borde inferior del suéter, las correas de la mochila y los dos mini ositos colgantes con sus ojitos mínimos.',
      tip: 'Dejá las trenzas del centro del suéter sin tinta dura: así se funden mejor en crema suave.',
      action: 'firme'
    },
    {
      title: 'Entintado de tablas de la pollera',
      instruction:
        'Definí con línea limpia la cintura, el abanico de tablas y el borde inferior de la pollera dejando despejado el interior para el cuadriculado otoñal.',
      tip: 'Mantener el estampado escocés en lápices de color hace que la tela parezca tejida real.',
      action: 'firme'
    },
    {
      title: 'Entintado de piernas, medias y mocasines',
      instruction:
        'Cerrá el entintado con las piernas rectas, el borde acanalado de ambas medias y los mocasines redondeados con sus tiras, botoncito y suelas gruesas.',
      tip: 'Cuidá la línea curva de la tira sobre el empeine para que se apoye bien en cada zapato.',
      action: 'firme'
    },
    {
      title: 'Limpieza de todas las guías celestes',
      instruction:
        'Pasá la goma blanca suavemente por toda la hoja para quitar las guías celestes y el grafito suelto, dejando listo el dibujo sobre papel limpio.',
      tip: 'Tené cuidado en las trenzas del suéter para no arrastrar pelusa sobre el papel crema.',
      action: 'goma'
    },
    {
      title: 'Piel cálida, rubor y ojos miel',
      instruction:
        'Pintá la piel clara de cara, manos y muslos, sumá un rubor suave en las mejillas y coloreá los iris en marrón miel con degradé ámbar brillante.',
      tip: 'Dejá los brillos superiores en blanco puro y la parte baja del iris en dorado claro.',
      action: 'color'
    },
    {
      title: 'Melena castaña dorada con luces',
      instruction:
        'Rellená el flequillo y los rizos con castaño caramelo cálido, dejando una banda de luz suave en las ondas altas y sombras marrón debajo del gorro.',
      tip: 'Pintar siguiendo la curva de cada rizo hace que el cabello brille mucho más.',
      action: 'color'
    },
    {
      title: 'Gorro crema, orejas y moños cacao',
      instruction:
        'Aplicá crema avena sobre el gorro marcando trenzas y acanalado con beige suave, coloreá el interior de las orejas en tostado claro y los moños en marrón chocolate.',
      tip: 'Las sombras beige en los bordes de cada trenza crean al toque volumen real de lana tejida.',
      action: 'color'
    },
    {
      title: 'Suéter trenzado, mochila y ositos',
      instruction:
        'Pintá el suéter en crema cálido sombreando suavemente entre las trenzas, la cintura y bajo el mentón, y coloreá las correas y ambos mini ositos en caramelo cálido.',
      tip: 'Resaltá apenas las panzas de los mini ositos en beige claro para separarlos del suéter.',
      action: 'color'
    },
    {
      title: 'Pollera escocesa, medias y mocasines',
      instruction:
        'Armá el estampado escocés cruzando franjas marrón café, caramelo y rayas crema finitas sobre la pollera, dejá las medias crema y pintá los mocasines en marrón cacao brillante.',
      tip: 'Una rayita blanca o crema arriba de cada zapato simula el brillo del cuero pulido.',
      action: 'color'
    },
    {
      title: 'Sombra en el piso y acabado final',
      instruction:
        'Rellená el óvalo del suelo con beige grisáceo suave debajo de ambos mocasines y revisá que las trenzas del gorro y los moños estén prolijos.',
      tip: 'La sombra cálida armoniza con toda la paleta miel y cierra la postal de otoño.',
      action: 'color'
    }
  ],
  strokes: []
};
