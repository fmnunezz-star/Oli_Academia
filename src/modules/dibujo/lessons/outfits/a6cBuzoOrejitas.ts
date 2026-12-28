import type { DrawingLesson } from '../../types';

const ANIME_MATERIALS = [
  'Lápiz celeste o HB suave',
  'Lápiz 2B y goma blanca',
  'Microfibra o marcador negro fino',
  'Lápices o marcadores de colores'
];

function animeSteps(slug: string): { coverImage: string; stepImages: string[] } {
  const base = `./images/dibujo/anime/${slug}`;
  return {
    coverImage: `${base}-paso-30.webp`,
    stepImages: Array.from({ length: 30 }, (_, i) => `${base}-paso-${i + 1}.webp`)
  };
}

/** Sección 6: Ropa y Outfits Anime — Lección A6c (30 micro-pasos) */
export const A6C_LESSON: DrawingLesson = {
  id: 'anime-buzo-oversize-orejitas',
  code: 'A6c',
  levelId: 'nivel-anime-ropa',
  order: 32,
  title: 'Buzo Oversize con Orejitas',
  subtitle: 'Buzo verde menta bien ancho con capucha de orejas de conejo, cordones con pompones y bolsillo canguro',
  emoji: '🧥',
  category: 'anime-ropa',
  difficulty: 'Base',
  durationMinutes: 18,
  materials: ANIME_MATERIALS,
  ...animeSteps('buzo-oversize-orejitas'),
  steps: [
    {
      title: 'Eje central y óvalo de la capucha',
      instruction:
        'Con lápiz celeste suave trazá el eje vertical de simetría y dibujá arriba un óvalo grande redondeado para la capucha suelta.',
      tip: 'Dejá buen espacio arriba para que la capucha alta envuelva cómodo al maniquí.',
      action: 'suave'
    },
    {
      title: 'Óvalos largos de las orejitas',
      instruction:
        'A ambos lados de la capucha bajá dos óvalos alargados y curvos que caen suaves hacia afuera como orejitas de conejo.',
      tip: 'Inclinar las puntas hacia afuera hace que las orejas se vean re tiernas y relajadas.',
      action: 'suave'
    },
    {
      title: 'Bloque amplio del buzo oversize',
      instruction:
        'Debajo de la capucha encajá un rectángulo redondeado bien ancho y cómodo para el cuerpo flojo del buzo.',
      tip: 'Al ser oversize, hacelo más ancho que un buzo común para lograr ese look abrigado.',
      action: 'suave'
    },
    {
      title: 'Mangas largas caídas a los costados',
      instruction:
        'Sacá dos tubos amplios desde los hombros caídos que bajan hasta las muñecas y se afinan apenas en el puño.',
      tip: 'Dejá los hombros bien redondeados y flojitos para que se note el corte amplio.',
      action: 'suave'
    },
    {
      title: 'Cordones, pompones y bolsillo',
      instruction:
        'Marcá los dos cordones verticales terminados en circulitos para los pompones y el trapecio redondeado del bolsillo canguro abajo.',
      tip: 'Asegurate de que el bolsillo quede centrado y con sus dos aberturas bien curvas.',
      action: 'suave'
    },
    {
      title: 'Voladito inferior y pedestal',
      instruction:
        'Sumá el arco corto del voladito que asoma debajo del buzo, el palo vertical del maniquí y el óvalo de la base.',
      tip: '¡Genial, Oli! Ya tenés toda la estructura celeste lista para empezar el boceto a lápiz.',
      action: 'suave'
    },
    {
      title: 'Capucha amplia y maniquí adentro',
      instruction:
        'Con lápiz grafito bocetá la forma mullida de la capucha abierta, sus pliegues internos y el cuellito del maniquí con su perilla asomando adentro.',
      tip: 'Curvá el borde de la capucha alrededor del cuello para que parezca abrigada y gruesa.',
      action: 'normal'
    },
    {
      title: 'Oreja de conejo izquierda',
      instruction:
        'Transformá el óvalo izquierdo en una oreja larga caída con punta redondeada y dibujá su parte interior clara apenas curva.',
      tip: 'Suavizá el nacimiento en la capucha con un pliegue corto para que se sienta cosida.',
      action: 'normal'
    },
    {
      title: 'Oreja de conejo derecha',
      instruction:
        'Bocetá la oreja derecha larga en espejo dejando ver su interior suave y acompañando la inclinación del otro lado.',
      tip: 'Comparala con la izquierda para que ambas caigan igual de tiernas.',
      action: 'normal'
    },
    {
      title: 'Cordones y pompones esponjosos',
      instruction:
        'Dibujá los dos cordones saliendo del borde de la capucha con una leve caída y rematalos en dos pompones de borde ondulado tipo nube.',
      tip: 'Las onditas cortitas alrededor de cada círculo convierten un botón en un pompón mullido.',
      action: 'normal'
    },
    {
      title: 'Hombros caídos y pecho del buzo',
      instruction:
        'Trazá el contorno superior redondeado del torso, las costuras bajas de los hombros y un par de pliegues flojos en la tela.',
      tip: 'Esas líneas suaves verticales le dan peso y caída real al algodón grueso.',
      action: 'normal'
    },
    {
      title: 'Manga izquierda amplia con puño',
      instruction:
        'Delineá toda la manga izquierda ancha y blandita bajando hasta el puño elastizado con arrugas suaves justo arriba de la muñeca.',
      tip: 'Dejá que la tela se abombe un poquito sobre el puño para lograr ese efecto mullido.',
      action: 'normal'
    },
    {
      title: 'Manga derecha amplia con puño',
      instruction:
        'Bocetá la manga derecha igual de holgada con sus pliegues internos, su caída suave y el puño acanalado en la punta.',
      tip: 'Con solo dos o tres curvas sobre el puño ya se entiende la tela amontonada.',
      action: 'normal'
    },
    {
      title: 'Bolsillo canguro y cintura elastizada',
      instruction:
        'Dibujá el bolsillo canguro delantero con sus aberturas curvas, la costura doble en el borde y la banda elástica del ruedo abajo.',
      tip: 'Curvá ligeramente la banda inferior hacia abajo al centro para abrazar el volumen del buzo.',
      action: 'normal'
    },
    {
      title: 'Voladito crema de la falda',
      instruction:
        'Justo debajo del elástico del buzo bocetá el borde plisado del voladito corto que asoma en pequeñas ondas suaves.',
      tip: 'Ese detalle abajo combina precioso con el corte oversize del abrigo.',
      action: 'normal'
    },
    {
      title: 'Pedestal, base redonda y sombra',
      instruction:
        'Cerrá el boceto trazando el soporte de madera torneada, la base circular y el óvalo suave donde apoya el maniquí.',
      tip: 'Revisá que las orejitas y las mangas se vean equilibradas antes de pasar a tinta.',
      action: 'normal'
    },
    {
      title: 'Tinta en capucha y cuello interior',
      instruction:
        'Con microfibra negra repasá firme la capucha, los pliegues internos y el cuellito del maniquí con su perilla de madera adentro.',
      tip: 'Alivianá el trazo en los pliegues internos para que la capucha no se vea recargada.',
      action: 'firme'
    },
    {
      title: 'Tinta en ambas orejitas largas',
      instruction:
        'Entintá el contorno de las dos orejas de conejo y la línea interior que separa el peluche claro del verde menta.',
      tip: 'Hacé cada curva externa de un solo trazo largo para que las orejas queden bien sedosas.',
      action: 'firme'
    },
    {
      title: 'Tinta en cordones y pompones',
      instruction:
        'Pasá a negro los dos cordones con cuidado y dibujá las pequeñas ondas esponjosas que rodean ambos pompones.',
      tip: 'Usá una línea apenas más fina en las onditas de los pompones para que se vean blanditos.',
      action: 'firme'
    },
    {
      title: 'Tinta en hombros y cuerpo flojo',
      instruction:
        'Repasá los hombros caídos, las costuras bajas y las arrugas suaves del frente del buzo.',
      tip: 'Mantené las líneas de pliegue cortas y sueltas para dar textura natural de buzo grueso.',
      action: 'firme'
    },
    {
      title: 'Tinta en mangas amplias y puños',
      instruction:
        'Entintá ambas mangas largas y sus puños acanalados marcando las ondas suaves de tela justo encima de cada muñeca.',
      tip: 'Apoyá bien firme el borde inferior de ambos puños para cerrar la silueta.',
      action: 'firme'
    },
    {
      title: 'Tinta en bolsillo, ruedo y voladito',
      instruction:
        'Definí en microfibra el bolsillo canguro, la banda elástica inferior y los pliegues del voladito corto que asoma abajo.',
      tip: 'Seguí las aberturas curvas del bolsillo con seguridad para que quede bien prolijo.',
      action: 'firme'
    },
    {
      title: 'Tinta en el soporte de madera',
      instruction:
        'Terminá el entintado pasando a negro el palo del maniquí y la base circular de apoyo.',
      tip: 'Una base derecha y limpia completa súper bien el look moderno del buzo.',
      action: 'firme'
    },
    {
      title: 'Goma limpia sobre toda la hoja',
      instruction:
        'Esperá a que seque la tinta y borrá con goma blanca todas las guías celestes y restos de grafito.',
      tip: '¡Qué tierno quedó, Oli! Ahora vamos a llenarlo de verde menta pastel.',
      action: 'goma'
    },
    {
      title: 'Madera cálida y cuello interior',
      instruction:
        'Pintá la perilla dentro de la capucha, el soporte y la base circular en madera miel, y el cuello del maniquí en beige suave.',
      tip: 'Mantener el tono del cuello clarito ayuda a que la capucha resalte alrededor.',
      action: 'color'
    },
    {
      title: 'Capucha y orejitas verde menta',
      instruction:
        'Coloreá la capucha y la parte externa de ambas orejas en verde menta pastel, sumando sombritas bajo los dobleces.',
      tip: 'Dejá el interior de las orejas limpio para pintarlo después en crema suave.',
      action: 'color'
    },
    {
      title: 'Cuerpo y mangas en verde menta',
      instruction:
        'Pintá todo el torso amplio, las mangas caídas y el bolsillo canguro en menta pastel parejo, oscureciendo suavemente los pliegues y puños.',
      tip: 'Apretá apenitas más el color debajo de los hombros y bajo la capucha para dar volumen real.',
      action: 'color'
    },
    {
      title: 'Interior crema, cordones y pompones',
      instruction:
        'Coloreá el interior de las orejas, los dos cordones y los pompones en blanco crema cálido con una sombrita suave abajo.',
      tip: 'Un toque apenas gris crema debajo de cada pompón los hace ver súper esponjosos.',
      action: 'color'
    },
    {
      title: 'Voladito crema bajo el buzo',
      instruction:
        'Pintá el voladito plisado que asoma en la base en crema marfil tibio, sombreando cada pliegue entre las ondas.',
      tip: 'Ese borde cálido equilibra el verde menta frío del buzo oversize.',
      action: 'color'
    },
    {
      title: 'Sombra en el piso y toque final',
      instruction:
        'Completá el dibujo pintando la sombra ovalada beige bien suave debajo de la base circular del maniquí.',
      tip: '¡Súper adorable, Oli! Este buzo con orejitas de conejo dan ganas de ponérselo ya.',
      action: 'color'
    }
  ],
  strokes: []
};
