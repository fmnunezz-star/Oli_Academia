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

/** Sección 7: Chibis Adorables — Lección A7e (30 micro-pasos) */
export const A7E_LESSON: DrawingLesson = {
  id: 'anime-chibi-saltando-globos',
  code: 'A7e',
  levelId: 'nivel-anime-chibi',
  order: 44,
  title: 'Chibi Saltando con Globos',
  subtitle: 'Chibi alegre de cola alta y scrunchy celeste saltando con vestido amarillo y tres globos pastel',
  emoji: '🎈',
  category: 'anime-chibi',
  difficulty: 'Intermedio',
  durationMinutes: 21,
  materials: ANIME_MATERIALS,
  ...animeSteps('chibi-saltando-globos'),
  steps: [
    {
      title: 'Cabeza inclinada y cola alta',
      instruction:
        'Con lápiz celeste suave dibujá la cabeza chibi inclinada ligeramente hacia la derecha en el centro-abajo de la hoja, dejando todo el cuadrante superior derecho libre para los globos.',
      tip: 'Ubicar la chibi más abajo que de costumbre deja que los globos floten bien alto y le da aire al salto.',
      action: 'suave'
    },
    {
      title: 'Cruz facial alegre y óvalos de ojos',
      instruction:
        'Trazá la cruz central acompañando la inclinación de la cara y ubicá dos óvalos grandes sobre la curva horizontal para los ojos.',
      tip: 'Inclinar apenas la mirada hacia los globos hace que la pose entera se sienta viva.',
      action: 'suave'
    },
    {
      title: 'Scrunchy y guía de la cola al viento',
      instruction:
        'En la coronilla izquierda dibujá un circulito para el scrunchy y sacá un arco amplio hacia la izquierda para encajar la cola de caballo saltando.',
      tip: 'Dejar la cola flotando hacia atrás cuenta en un segundo que está subiendo en el aire.',
      action: 'suave'
    },
    {
      title: 'Torso y falda amarilla con vuelo',
      instruction:
        'Debajo de la barbilla trazá un torso pequeño girado suave y una campana ancha y ondeada para el vuelo del vestido amarillo.',
      tip: 'Cuanto más abierta esté la base de la falda, más liviano se va a sentir el salto.',
      action: 'suave'
    },
    {
      title: 'Brazos abiertos y piernitas flexionadas',
      instruction:
        'Estirá una guía de brazo hacia atrás a la izquierda y otra hacia arriba a la derecha para sostener los hilos; abajo marcá dos ángulos cortos para las rodillas dobladas.',
      tip: 'Doblar ambas piernas hacia atrás es el secreto clásico de los saltos alegres en anime.',
      action: 'suave'
    },
    {
      title: 'Tres globos pastel, hilos y sombra baja',
      instruction:
        'Arriba a la derecha trazá tres óvalos superpuestos (durazno a la izquierda, celeste arriba y lila a la derecha), los tres hilitos bajando hasta la mano y la elipse de sombra bien abajo.',
      tip: '¡Genial, Oli! Ya tenés el salto entero y los globos equilibrados en la composición.',
      action: 'suave'
    },
    {
      title: 'Ojos castaños brillantes y boca feliz',
      instruction:
        'Con lápiz grafito bocetá ambos ojos grandes con brillos cálidos, cejitas elevadas de emoción, una sonrisa bien abierta con lengüita y el rubor en las mejillas.',
      tip: 'Subir un poco las cejas abre la mirada y multiplica la alegría de la expresión.',
      action: 'normal'
    },
    {
      title: 'Contorno de carita y flequillo',
      instruction:
        'Delineá las mejillas redonditas, la oreja izquierda asomando y el flequillo en puntas vivas que se abren un poquito por el movimiento del salto.',
      tip: 'Soltar un par de mechoncitos finos hacia los lados transmite el viento del brinco.',
      action: 'normal'
    },
    {
      title: 'Cola alta ondulada y scrunchy',
      instruction:
        'Bocetá el cabello recogido hacia arriba, el scrunchy arrugado celeste con pequeñas ondulaciones y la cola castaña abriéndose en rizos al viento hacia la izquierda.',
      tip: 'Curvá las puntas de la cola hacia arriba y afuera para que parezca liviana en el aire.',
      action: 'normal'
    },
    {
      title: 'Blusita abullonada y vestido amarillo',
      instruction:
        'Sobre el torso trazá la blusita crema de mangas cortas abombadas y el jumper amarillo con sus dos breteles anchos cayendo al pecho.',
      tip: 'Asegurate de que el borde superior del jumper abrace suave el volumen del torso.',
      action: 'normal'
    },
    {
      title: 'Falda amplia con pliegues en vuelo',
      instruction:
        'Dibujá la falda amarilla moviéndose hacia arriba con pliegues curvos y el borde inferior ondulado por la velocidad del salto.',
      tip: 'Llevá los pliegues en abanico desde la cintura hasta cada onda del ruedo.',
      action: 'normal'
    },
    {
      title: 'Brazo derecho extendido hacia atrás',
      instruction:
        'Bocetá el bracito que sale hacia atrás a la izquierda con la manga corta abullonada y la manito abierta ayudando a equilibrar el salto.',
      tip: 'Separar un poco los dedos de esa mano hace la postura mucho más dinámica.',
      action: 'normal'
    },
    {
      title: 'Brazo izquierdo sosteniendo los hilos',
      instruction:
        'Dibujá el brazo que se eleva a la derecha hacia los globos con la mano cerradita sujetando el manojo de hilos.',
      tip: 'Curvá los deditos alrededor de los hilitos para que parezca agarrarlos firme.',
      action: 'normal'
    },
    {
      title: 'Piernitas dobladas y zapatillas',
      instruction:
        'Bocetá ambas piernas flexionadas hacia atrás, las medias cortitas con borde volado y las zapatillas deportivas rosa coral con suela blanca y cordones.',
      tip: 'Inclinar las puntas de las zapatillas hacia abajo refuerza la sensación de despegue del piso.',
      action: 'normal'
    },
    {
      title: 'Los tres globos pastel superpuestos',
      instruction:
        'Definí el globo durazno al frente izquierda, el celeste detrás y más alto en el centro, y el lila a la derecha, cada uno con su nudito y una manchita ovalada de brillo.',
      tip: 'Dejar un óvalo chiquito de luz en la misma esquina de los tres globos da sensación de brillo de látex.',
      action: 'normal'
    },
    {
      title: 'Hilos sinuosos y elipse de sombra',
      instruction:
        'Cerrá el boceto trazando los tres hilitos curvos desde cada nudito hasta la mano cerrada (con las puntas colgando un poquito debajo) y la sombra baja en el piso.',
      tip: 'Curvá los hilos con dulzura como cuerdas livianas mecidas por la brisa.',
      action: 'normal'
    },
    {
      title: 'Tinta en expresión, cara y flequillo',
      instruction:
        'Con microfibra negra repasá firme ambos ojos, las cejas contentas, la sonrisa abierta, el rubor, el contorno del rostro y el flequillo.',
      tip: 'Engrosar apenas la parte alta de las pestañas hace que la mirada resalte a distancia.',
      action: 'firme'
    },
    {
      title: 'Tinta en scrunchy y cola al viento',
      instruction:
        'Entintá el pelo recogido, los pliegues redondeados del scrunchy y cada rizo ondulado de la cola de caballo.',
      tip: 'Seguí las curvas largas con soltura para mantener la energía del movimiento.',
      action: 'firme'
    },
    {
      title: 'Tinta en blusita y vestido amarillo',
      instruction:
        'Repasá los breteles del jumper, las mangas cortas abullonadas y los pliegues voladores de toda la falda.',
      tip: 'Hacé el contorno del vuelo bien firme y las rayitas internas de los pliegues un poco más finas.',
      action: 'firme'
    },
    {
      title: 'Tinta en ambos brazos y manitos',
      instruction:
        'Pasá a tinta negra el brazo izquierdo estirado atrás con su mano abierta y el brazo derecho elevado sujetando los hilos.',
      tip: 'Cuidá que los dedos que agarran los hilos queden bien definidos y prolijos.',
      action: 'firme'
    },
    {
      title: 'Tinta en piernitas y zapatillas',
      instruction:
        'Entintá ambas piernas dobladas, el borde volado de las medias y los detalles de las zapatillas deportivas con sus suelas y cordones.',
      tip: 'Mantené las líneas de los cordones bien cortitas y delicadas.',
      action: 'firme'
    },
    {
      title: 'Tinta en los tres globos pastel',
      instruction:
        'Repasá en negro firme el contorno redondeado de cada globo y sus tres nuditos inferiores.',
      tip: 'Empezá por el globo durazno que va al frente para no cruzar líneas sobre él.',
      action: 'firme'
    },
    {
      title: 'Tinta en los hilos de los globos',
      instruction:
        'Terminá el entintado pasando con trazo muy fino y continuo los tres hilitos desde los nudos hasta la mano y sus extremos sueltos.',
      tip: 'Apoyá la punta liviana de la microfibra para que los hilos queden súper delicados.',
      action: 'firme'
    },
    {
      title: 'Goma limpia sobre toda la hoja',
      instruction:
        'Una vez seca la tinta, borrá con suavidad todas las guías celestes y el grafito que haya quedado debajo.',
      tip: 'Cuidá pasar la goma despacito alrededor de los hilos finos para no arrugar la hoja.',
      action: 'goma'
    },
    {
      title: 'Ojos miel, sonrisa y piel luminosa',
      instruction:
        'Pintá los iris en castaño ámbar brillante, la boquita en rosa coral y aplicá tono piel durazno suave en rostro, brazos y piernas con rubor en las mejillas.',
      tip: 'Agregar una sombrita apenas más cálida bajo el flequillo resalta la sonrisa abierta.',
      action: 'color'
    },
    {
      title: 'Pelo castaño oscuro y scrunchy celeste',
      instruction:
        'Coloreá la cabeza y la cola alta en castaño chocolate cálido con una banda brillante arriba y sombritas profundas adentro, y pintá el scrunchy en celeste pastel.',
      tip: 'El celeste del scrunchy conecta visualmente la cabeza con el globo central.',
      action: 'color'
    },
    {
      title: 'Blusa crema y vestido amarillo pastel',
      instruction:
        'Pintá la blusita en crema suave y todo el vestido jumper en amarillo manteca pastel con sombras ocre clarito en cada pliegue volador.',
      tip: 'Oscurecer apenitas debajo del ruedo interno da profundidad real al vuelo de la falda.',
      action: 'color'
    },
    {
      title: 'Medias blancas y zapatillas coral',
      instruction:
        'Dejá las medias bien limpias con sombrita tibia y pintá las zapatillas deportivas en rosa coral suave con la suela y los cordones en blanco crema.',
      tip: 'El rosa coral de las zapatillas armoniza perfecto con el globo izquierdo.',
      action: 'color'
    },
    {
      title: 'Globos durazno, celeste y lila',
      instruction:
        'Coloreá cada globo en su tono pastel —durazno a la izquierda, celeste al centro y lila a la derecha— dejando bien limpio el óvalo de brillo y sombreando apenas el borde inferior.',
      tip: 'Degradar suavemente hacia el brillo hace que los globos parezcan flotantes y translúcidos.',
      action: 'color'
    },
    {
      title: 'Sombra flotante y toque final',
      instruction:
        'Terminá pintando la sombra ovalada beige bien separada abajo en el piso para confirmar que tu chibi está volando en el salto.',
      tip: '¡Qué alegría desborda, Oli! Tu chibi con globos quedó súper luminosa y dinámica.',
      action: 'color'
    }
  ],
  strokes: []
};
