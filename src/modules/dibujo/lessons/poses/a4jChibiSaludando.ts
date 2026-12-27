import type { DrawingLesson } from '../../types';

const ANIME_MATERIALS = [
  'Lápiz celeste o HB suave',
  'Lápiz 2B y goma blanca',
  'Microfibra o marcador negro fino',
  'Lápices o marcadores de colores'
];

const SLUG = 'chibi-saludando-feliz';

/** Lección A4j: Chibi Saludando Feliz (promovida desde A4-6 · 30 micro-pasos) */
export const A4J_LESSON: DrawingLesson = {
  id: 'anime-chibi-saludando-feliz',
  code: 'A4j',
  levelId: 'nivel-anime-cuerpo',
  order: 64,
  title: 'Chibi Saludando Feliz',
  subtitle: 'Cuerpo entero chibi de dos cabezas y media saludando con jardinero y boina',
  emoji: '🤗',
  category: 'anime-cuerpo',
  difficulty: 'Base',
  durationMinutes: 20,
  materials: ANIME_MATERIALS,
  coverImage: `./images/dibujo/anime/${SLUG}-paso-30.webp`,
  stepImages: Array.from({ length: 30 }, (_, i) => `./images/dibujo/anime/${SLUG}-paso-${i + 1}.webp`),
  steps: [
    {
      title: 'Óvalo de la cabeza y eje de 2,5 cabezas',
      instruction:
        'Con lápiz celeste bien suave trazá un óvalo grande arriba del centro y una línea vertical de eje con marcas para medir dos cabezas y media hasta la línea del suelo.',
      tip: 'Apenas apoyá el lápiz: en el estilo chibi la cabeza ocupa casi la mitad del alto total del personaje.',
      action: 'suave'
    },
    {
      title: 'Cruz facial y línea de hombros',
      instruction:
        'Dibujá la línea horizontal de los ojos apenas por debajo del centro del óvalo, marcá guías suaves para cejas y boca, y agregá una recta corta para los hombros.',
      tip: 'Mantener las horizontales paralelas al suelo asegura que la carita quede bien pareja y alegre.',
      action: 'suave'
    },
    {
      title: 'Óvalos de ojos, cejas, orejas y sonrisa',
      instruction:
        'Ubicá dos óvalos grandes y simétricos sobre el eje de ojos, sumá los arcos de las cejas, las orejitas laterales, el puntito de la nariz y la curva de la boca abierta.',
      tip: 'Separar bien ambos ojos hacia los lados multiplica la expresión dulce y tierna del chibi.',
      action: 'suave'
    },
    {
      title: 'Contorno chibi, torso y short',
      instruction:
        'Redondeá las mejillas bien rellenitas hasta un mentón chiquito y armá debajo dos bloques geométricos simples: un trapecio para la pechera del torso y una caja corta para el short.',
      tip: 'No busques detalles de ropa todavía; con estas cajas livianas ya resolvés la postura firme.',
      action: 'suave'
    },
    {
      title: 'Brazos alzados y manos saludando',
      instruction:
        'Desde los hombros sacá dos líneas inclinadas hacia arriba para los brazos, dibujá las mangas anchitas, un círculo en cada palma y cinco rayos abiertos para los dedos.',
      tip: 'Dejar las dos manos simétricas y con los dedos bien separados transmite entusiasmo al instante.',
      action: 'suave'
    },
    {
      title: 'Piernas, botas, pelo y boina inclinada',
      instruction:
        'Bajá dos piernas cortitas hasta bloques redondeados de botas apoyados en el suelo, envolvé el cráneo con el arco de la melena y posá un óvalo inclinado para la boina.',
      tip: 'Inclinar la boina hacia un costado rompe la simetría rígida y hace que el diseño sea mucho más simpático.',
      action: 'suave'
    },
    {
      title: 'Mejillas redondas, mentón y orejas',
      instruction:
        'Con lápiz de grafito repasá el contorno blando de las mejillas hacia el mentón y definí las dos orejitas chicas que asoman a la altura de los ojos.',
      tip: 'Suavizá bien las esquinas de la mandíbula: un trazo continuo y curvo da aspecto esponjoso.',
      action: 'normal'
    },
    {
      title: 'Pestañas y arcos de los ojos',
      instruction:
        'Construí la pestaña superior gruesa y curva de cada ojo, sumá la colita exterior delicada, el pliegue cortito del párpado y la línea fina inferior.',
      tip: 'Variar el grosor para que el centro del arco sea más ancho enmarca la mirada con estilo anime.',
      action: 'normal'
    },
    {
      title: 'Iris grandes, pupilas y brillos',
      instruction:
        'Dibujá los círculos redondos de cada iris, reservá dos burbujas blancas de luz y marcá el arquito inferior suave que da sensación de reflejo brillante.',
      tip: 'Si los brillos caen del mismo lado en ambos ojos, la mirada se ve mucho más viva y enfocada.',
      action: 'normal'
    },
    {
      title: 'Cejas, naricita y boca abierta',
      instruction:
        'Definí las cejas suaves y arqueadas, apoyá un puntito mínimo para la nariz y cerrá la boca abierta feliz con el borde curvo de los dientes arriba.',
      tip: 'Dejá el trazo inferior de la boca más liviano y chiquito para mantener la dulzura infantil.',
      action: 'normal'
    },
    {
      title: 'Flequillo suave en puntas',
      instruction:
        'Bajá varios mechones del flequillo sobre la frente con puntas triangulares variadas, dejando asomar las cejas y los ojos entre cada abertura.',
      tip: 'Evitá que todos los picos midan lo mismo: alternar mechones anchos y finos da movimiento natural.',
      action: 'normal'
    },
    {
      title: 'Mechones laterales y volumen de la melena',
      instruction:
        'Trazá el contorno esponjoso de los costados de la melena abriendo puntitas rebeldes hacia afuera y cerrando las curvas debajo de las orejas hasta la nuca.',
      tip: 'Acompañá siempre la caída curva alrededor de la cabeza para que el pelo no parezca plano.',
      action: 'normal'
    },
    {
      title: 'Boina inclinada con tallito',
      instruction:
        'Bocetá la curva mullida de la boina apoyada en la parte superior derecha del cabello, agregá el pliegue diagonal del borde y rematá arriba con el tallito.',
      tip: 'Hacé que la copa se ensanche un poquito más hacia el costado caído para lograr volumen realista.',
      action: 'normal'
    },
    {
      title: 'Remera rayada y manos abiertas',
      instruction:
        'Dibujá el cuello redondo de la remera, los puños rectos de ambas mangas levantadas y contorneá cada palma con sus cinco deditos redondeados bien abiertos.',
      tip: 'No hace falta entintar las rayas ahora: dejar las mangas limpias te permite pintarlas parejas después.',
      action: 'normal'
    },
    {
      title: 'Jardinero denim, bolsillo y botones',
      instruction:
        'Construí los tiradores con hebillas metálicas y botones redondos, la pechera con su bolsillo curvo cosido, la cintura con presillas y las botamangas dobladas del short.',
      tip: 'Agregá pespuntes chiquitos en el bolsillo y pliegues breves en la entrepierna para sugerir tela gruesa.',
      action: 'normal'
    },
    {
      title: 'Piernas, medias y botas con cordones',
      instruction:
        'Completá el contorno suave de las piernas cortas, el puño de cada media, la forma redonda de las botas, las suelas dobles y los moños de los cordones.',
      tip: 'Asegurate de que las dos suelas apoyen a la misma altura para que la postura quede equilibrada.',
      action: 'normal'
    },
    {
      title: 'Entintado de ojos y expresión',
      instruction:
        'Con microfibra negra pasá en limpio las pestañas, los iris, los reflejos, las cejas, la naricita y la sonrisa con pulso seguro y continuo.',
      tip: 'Girá un poco la hoja si te resulta más cómodo lograr el arco parejo de las pestañas superiores.',
      action: 'firme'
    },
    {
      title: 'Entintado del rostro y las orejas',
      instruction:
        'Definí con línea fina y nítida el óvalo suave de las mejillas, el mentón redondeado y las dos orejitas sin apretar demasiado la muñeca.',
      tip: 'Un trazo más delicado en el contorno de la piel hace que la mirada resalte como protagonista.',
      action: 'firme'
    },
    {
      title: 'Entintado de la melena pelirroja',
      instruction:
        'Remarcá el flequillo y los mechones laterales afinando la presión al llegar a cada punta para conseguir curvas ágiles y livianas.',
      tip: 'Levantá la microfibra de a poquito al final de cada mechón para que terminen en puntas filosas.',
      action: 'firme'
    },
    {
      title: 'Entintado de la boina y su tallito',
      instruction:
        'Cerrá el contorno externo de la boina, marcá con nitidez el pliegue superior que curva la tela y definí el tallito en la parte alta.',
      tip: 'Un solo trazo continuo en la copa de la boina evita que aparezcan quiebres o pelitos de tinta.',
      action: 'firme'
    },
    {
      title: 'Entintado de remera y manos',
      instruction:
        'Entintá el escote redondo, los bordes de ambas mangas rayadas y los dedos abiertos de las dos manos cuidando bien las uniones de los puños.',
      tip: 'Repasá despacio los espacios entre cada dedo para mantener las separaciones claras y parejas.',
      action: 'firme'
    },
    {
      title: 'Entintado del jardinero short',
      instruction:
        'Pasá en limpio los tiradores, las hebillas, los botones, el bolsillo central con sus puntadas, la cintura, los bolsillos laterales y los dobleces del short.',
      tip: 'Respetá los detalles chiquitos de los botones con línea bien finita para que no se empasten.',
      action: 'firme'
    },
    {
      title: 'Entintado de piernas, medias y botas',
      instruction:
        'Remarcá las piernas, los bordes de las medias y ambas botas con sus lengüetas, suelas, costuras y lazos entrecruzados de los cordones.',
      tip: 'Dejá secar unos segundos la tinta de los cordones antes de acercar la mano para evitar manchas.',
      action: 'firme'
    },
    {
      title: 'Limpieza final de trazos guía',
      instruction:
        'Con la goma blanca borrá suavemente todas las líneas celestes y el grafito sobrante hasta dejar el dibujo en tinta negra pura sobre papel limpio.',
      tip: 'Sostené la hoja plana con la otra mano mientras pasás la goma para que no se arrugue.',
      action: 'goma'
    },
    {
      title: 'Piel, rubor, boca y ojos verdes',
      instruction:
        'Pintá la piel clara de rostro, orejas, cuello, manos y piernas, sumá el rubor rosado con rayitas en mejillas, el interior coral de la boca y los iris verde brillante.',
      tip: 'Reservá el blanco puro del papel para la esclerótica de los ojos, los dientes y las burbujas de luz.',
      action: 'color'
    },
    {
      title: 'Base plana del pelo pelirrojo',
      instruction:
        'Rellená toda la silueta del flequillo y la melena con una capa pareja de color naranja durazno cálido evitando salirte del contorno entintado.',
      tip: 'Pintar primero un tono plano uniforme te permite construir las luces y sombras sin dejar manchas.',
      action: 'color'
    },
    {
      title: 'Luces y sombras cálidas en la melena',
      instruction:
        'Sumá tonos cobre y terracota suaves debajo de la boina, detrás de las orejas y en los mechones internos, iluminando el centro de la copa con durazno claro.',
      tip: 'Dejá que las sombras sigan la dirección de cada mechón para darle brillo y profundidad al cabello.',
      action: 'color'
    },
    {
      title: 'Boina verde oliva y remera rayada',
      instruction:
        'Coloreá la boina en verde oliva con una luz suave arriba y sombra junto al pliegue, y trazá franjas beige horizontales bien parejas sobre la remera crema.',
      tip: 'Acompañá la inclinación de las mangas al pintar cada raya para que la tela parezca envolver el brazo.',
      action: 'color'
    },
    {
      title: 'Jardinero azul, medias y botas marrones',
      instruction:
        'Pintá el jardinero en azul denim con sombras celestes oscuras y dobleces más claros, los herrajes en ocre dorado, las medias crema y las botas en marrón cálido.',
      tip: 'Oscurecé apenas las suelas y los pliegues internos de las botas para darles volumen firme.',
      action: 'color'
    },
    {
      title: 'Sombra en el suelo y acabado final',
      instruction:
        'Agregá un óvalo suave de sombra beige justo debajo de ambas botas para apoyar el personaje en el piso y revisá que todos los bordes y brillos queden limpios.',
      tip: 'La sombra bajo los pies conecta la pose saludando con el papel y cierra toda la ilustración.',
      action: 'color'
    }
  ],
  strokes: []
};
