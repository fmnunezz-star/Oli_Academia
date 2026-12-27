import type { DrawingLesson } from '../../types';

const ANIME_MATERIALS = [
  'Lápiz celeste o HB suave',
  'Lápiz 2B y goma blanca',
  'Microfibra o marcador negro fino',
  'Lápices o marcadores de colores'
];

const SLUG = 'lagrimas-emocion';

/** Lección A2l: Lágrimas de Emoción (promovida desde A2-9 · 30 micro-pasos) */
export const A2L_LESSON: DrawingLesson = {
  id: 'anime-lagrimas-emocion',
  code: 'A2l',
  levelId: 'nivel-anime-expresiones',
  order: 47,
  title: 'Lágrimas de Emoción',
  subtitle: 'Sonrisa luminosa con lágrimas brillantes de felicidad y pelo rubio durazno',
  emoji: '🥹',
  category: 'anime-expresiones',
  difficulty: 'Base',
  durationMinutes: 18,
  materials: ANIME_MATERIALS,
  coverImage: `./images/dibujo/anime/${SLUG}-paso-30.webp`,
  stepImages: Array.from({ length: 30 }, (_, i) => `./images/dibujo/anime/${SLUG}-paso-${i + 1}.webp`),
  steps: [
    {
      title: 'Círculo base del cráneo',
      instruction:
        'Con lápiz celeste bien suave trazá un círculo ligeramente ovalado en el centro superior de la hoja para ubicar el volumen principal de la cabeza.',
      tip: 'Sin apretar el lápiz: dejá bastante aire arriba para el pelo y abajo para el cuello y los hombros.',
      action: 'suave'
    },
    {
      title: 'Eje vertical y línea de los ojos',
      instruction:
        'Dividí la cabeza por la mitad con una línea vertical derechita hasta el mentón y sumá un arco horizontal suave a la altura media-baja para alinear los ojos.',
      tip: 'Al ser una vista frontal simétrica, el eje central te asegura que ambos ojos y orejas queden parejos.',
      action: 'suave'
    },
    {
      title: 'Óvalos oculares y cejas arqueadas',
      instruction:
        'Apoyá dos óvalos grandes sobre la línea de los ojos dejando un espacio de un ojo entre medio y dibujá arriba dos cejitas inclinadas hacia el centro.',
      tip: 'Levantar el extremo interno de las cejas es el secreto clave para transmitir emoción y ternura a la vez.',
      action: 'suave'
    },
    {
      title: 'Contorno de mejillas, mentón y orejas',
      instruction:
        'Bajá suavemente desde los costados del círculo formando las mejillas redondeadas hasta cerrar en el mentón, y marcá dos arcos laterales para las orejas.',
      tip: 'Ubicá las orejas a la misma altura que los ojos para mantener proporciones anime equilibradas.',
      action: 'suave'
    },
    {
      title: 'Sonrisa, gotitas y silueta del peinado',
      instruction:
        'Trazá la rayita de la nariz, una boca abierta en forma de D sonriente, las guías de las lágrimas cayendo por las mejillas, el domo del pelo, los mechones ondulados y la colita baja a la derecha.',
      tip: 'Pensá en el volumen del pelo como una capa mullida que flota apenas por fuera del círculo del cráneo.',
      action: 'suave'
    },
    {
      title: 'Cuello, cuello camisa y hombros',
      instruction:
        'Prolongá el cuello hacia abajo, armá los triángulos del cuello de la camisa abierta, el arco redondo del buzo y las dos líneas suaves de los hombros hasta el borde.',
      tip: '¡Genial, Oli! Ya tenés el mapa celeste completo listo para pasar al boceto a lápiz.',
      action: 'suave'
    },
    {
      title: 'Contorno del rostro y mentón',
      instruction:
        'Con lápiz grafito delineá la curva limpia de las mejillas y el mentón sobre tu guía celeste, con una terminación suave y delicada.',
      tip: 'Hacé el trazo continuo desde un costado hasta la punta del mentón para lograr líneas más fluidas.',
      action: 'normal'
    },
    {
      title: 'Orejas y líneas del cuello',
      instruction:
        'Bocetá el borde y el pliegue interno de ambas orejas junto con las dos líneas laterales del cuello bajando hacia la camisa.',
      tip: 'Mantené las orejas un poquito pegadas a la cabeza y el cuello fino para sostener el aire dulce del personaje.',
      action: 'normal'
    },
    {
      title: 'Pestañas, párpados y borde de lágrimas',
      instruction:
        'Dibujá el contorno de los ojos con las pestañas superiores bien marcadas, las pestañitas externas curvas, el pliegue del párpado y la línea húmeda inferior.',
      tip: 'Engrosá la curva superior del ojo: en el anime eso potencia enseguida la expresividad de la mirada.',
      action: 'normal'
    },
    {
      title: 'Iris grandes, pupilas y brillos',
      instruction:
        'Dentro de cada ojo bocetá el iris redondo, la pupila central y los círculos grandes y chiquitos de brillo que hacen parecer los ojos llenos de agua.',
      tip: 'Respetá los brillos bien redonditos y amplios: son los que le dan esa luz emotiva irresistible.',
      action: 'normal'
    },
    {
      title: 'Cejas emotivas, nariz, boca y lágrimas',
      instruction:
        'Sumá las cejas levantadas en el centro, la naricita vertical, la sonrisa abierta con su línea superior de dientes, la lengua y las lágrimas resbalando por ambas mejillas.',
      tip: 'Al combinar cejas emocionadas con una sonrisa grande abierta, nace al instante esa expresión de felicidad total.',
      action: 'normal'
    },
    {
      title: 'Flequillo frontal sobre la frente',
      instruction:
        'Trazá los mechones sueltos y livianos del flequillo cayendo desde arriba en puntas curvas suaves que enmarcan las cejas sin taparlas del todo.',
      tip: 'Variá el ancho y la dirección de cada punta del flequillo para que el pelo se vea natural y aéreo.',
      action: 'normal'
    },
    {
      title: 'Mechones ondulados a los costados',
      instruction:
        'Agregá los dos mechoncitos largos y ondulados que bajan a ambos lados del rostro acompañando el movimiento de las mejillas y el cuello.',
      tip: 'Curvá las puntas con una "S" relajada para darle dinamismo y suavidad al marco de la cara.',
      action: 'normal'
    },
    {
      title: 'Copa del pelo y colita baja',
      instruction:
        'Completá el contorno exterior de la cabeza con la raya del pelo, los mechones internos del flequillo superior y la colita baja recogida detrás del cuello a la derecha.',
      tip: 'No te olvides del mechoncito pequeño que asoma apenas a la izquierda detrás del mentón.',
      action: 'normal'
    },
    {
      title: 'Cuello de camisa con solapas',
      instruction:
        'Bocetá las dos puntas del cuello blanco de la camisa dobladas sobre el escote y las líneas internas que forman la abertura en V sobre el cuello.',
      tip: 'Compará que ambas puntas del cuello caigan simétricas y con la misma inclinación.',
      action: 'normal'
    },
    {
      title: 'Buzo acanalado y pliegues de mangas',
      instruction:
        'Terminá el boceto dibujando el borde redondo del buzo con sus rayitas acanaladas cortas, los hombros suaves y los pliegues verticales cerca de las axilas.',
      tip: '¡Espectacular! Tu dibujo en grafito ya está completo y listo para el entintado.',
      action: 'normal'
    },
    {
      title: 'Entintado de ojos y brillos',
      instruction:
        'Con microfibra negra repasá ambos ojos con pulso firme, rellenando las pestañas gruesas y dejando limpios los brillos blancos del iris y el borde húmedo.',
      tip: 'Apoyá el costado de la mano sobre la hoja para controlar mejor las curvas cerradas de las pestañas.',
      action: 'firme'
    },
    {
      title: 'Cejas, nariz, sonrisa y lágrimas en tinta',
      instruction:
        'Pasá a tinta las cejas expresivas, el toque de la nariz, la boca abierta con dientes y lengua, y los contornos finos de las lágrimas brillantes en las mejillas.',
      tip: 'Para las lágrimas usá un trazo ultra liviano así siguen transmitiendo transparencia y delicadeza.',
      action: 'firme'
    },
    {
      title: 'Rostro, orejas y cuello en tinta',
      instruction:
        'Delineá con líneas limpias y continuas la curva del mentón y las mejillas, los detalles internos de las orejas y ambos lados del cuello.',
      tip: 'Girar un poquito la hoja te ayuda muchísimo a que el mentón salga redondo y simétrico.',
      action: 'firme'
    },
    {
      title: 'Flequillo y mechones ondulados en tinta',
      instruction:
        'Entintá los mechones del flequillo dejando aflorar la curva de las cejas por detrás, y repasá las dos ondas laterales que enmarcan el rostro.',
      tip: 'Afiná la presión al llegar a la punta de cada mechón para conseguir finales puntiagudos estilo anime.',
      action: 'firme'
    },
    {
      title: 'Silueta del cabello y colita en tinta',
      instruction:
        'Repasá la cúpula completa del pelo, las divisiones suaves de la parte superior y la colita baja atada con su pequeña gomita a la derecha.',
      tip: 'Dejá que las líneas internas sean apenas más livianas que el borde exterior para dar sensación de volumen.',
      action: 'firme'
    },
    {
      title: 'Cuello de camisa en tinta firme',
      instruction:
        'Entintá ambas solapas de la camisa, sus dobleces internos y el encuentro central en V manteniendo bordes prolijos y geométricos.',
      tip: 'Marcá bien las puntas inferiores del cuello: son el detalle que le da nitidez al atuendo.',
      action: 'firme'
    },
    {
      title: 'Buzo acanalado y hombros en tinta',
      instruction:
        'Cerrá el entintado repasando la banda curva del buzo con sus rayitas acanaladas, los hombros redondeados y los pliegues suaves de las mangas.',
      tip: '¡Último trazo de tinta! Esperá unos segundos a que seque bien antes de pasar la goma.',
      action: 'firme'
    },
    {
      title: 'Limpieza de guías celestes',
      instruction:
        'Pasá la goma blanca con movimientos suaves por toda la hoja hasta borrar las líneas celestes y el grafito, dejando únicamente la tinta limpia sobre el papel crema.',
      tip: 'Sostené firme el papel con la otra mano para no arrugar los hombros ni el pelo mientras borrás.',
      action: 'goma'
    },
    {
      title: 'Piel, boca, sombras suaves y rubor',
      instruction:
        'Pintá la piel clara de la carita, frente, orejas y cuello, sombreá bajo el mentón, rellená el interior rosado de la boca dejando dientes blancos y sumá rubor durazno con rayitas diagonales.',
      tip: 'Mantené las lágrimas y la parte blanca del ojo bien limpias sin color para que destaquen después.',
      action: 'color'
    },
    {
      title: 'Ojos turquesa y lágrimas brillantes',
      instruction:
        'Coloreá ambos iris combinando turquesa oscuro arriba y verde agua luminoso abajo alrededor de las chispas blancas, y dale destellos perlados a las lágrimas sobre las mejillas.',
      tip: 'El contraste entre el rubor cálido y los ojos turquesa fríos hace que la mirada se robe toda la escena.',
      action: 'color'
    },
    {
      title: 'Base plana del pelo rubio durazno',
      instruction:
        'Aplicá una primera capa pareja de rubio durazno suave sobre todo el cabello: copa, flequillo, mechones ondulados y colita baja.',
      tip: 'Pintá siempre en la dirección de cada mechón para dejar la base lisa antes de sombrear.',
      action: 'color'
    },
    {
      title: 'Sombras y brillos del cabello',
      instruction:
        'Sumá volumen oscureciendo bajo el flequillo, detrás de las orejas y en la colita con durazno tostado, y reservá arcos luminosos crema en la curva superior del pelo.',
      tip: 'Dejar un halo clarito en la parte alta simula la luz suave cayendo desde arriba sobre la cabeza.',
      action: 'color'
    },
    {
      title: 'Cuello de camisa y base del buzo coral',
      instruction:
        'Sombreadito gris rosado en los pliegues internos del cuello blanco y una capa plana de coral durazno pareja sobre todo el buzo y las mangas.',
      tip: 'Dejá el cuello blanco bien fresco para que contraste lindo con el tono cálido del buzo.',
      action: 'color'
    },
    {
      title: 'Sombras acanaladas y toque final',
      instruction:
        'Terminá marcando las sombras cálidas en la banda acanalada, debajo de las puntas de la camisa y en los pliegues de las mangas. ¡Tus lágrimas de emoción quedaron listas!',
      tip: '¡Brillante, Oli! Firmá tu dibujo en una esquinita y guardalo en tu carpeta de expresiones anime.',
      action: 'color'
    }
  ],
  strokes: []
};
