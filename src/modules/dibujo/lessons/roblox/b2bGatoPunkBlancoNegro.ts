import type { DrawingLesson } from '../../types';

const ROBLOX_AVATAR_MATERIALS = [
  'Lápiz celeste o HB suave',
  'Lápiz 2B y goma blanca',
  'Microfibra o marcador negro fino',
  'Lápices o marcadores de colores'
];

const SLUG = 'gato-punk-blanco-negro';

/** Lección B2b: Gato Punk Blanco y Negro (promovida desde B2-2 · 30 micro-pasos) */
export const B2B_LESSON: DrawingLesson = {
  id: 'roblox-gato-punk-blanco-negro',
  code: 'B2b',
  levelId: 'nivel-roblox-avatares',
  order: 12,
  title: 'Gato Punk Blanco y Negro',
  subtitle: 'Avatar monocromo con gorro de orejas rayadas, parche cíclope, lentes negros y botas florales',
  emoji: '🖤',
  category: 'roblox-avatares',
  difficulty: 'Avanzado',
  durationMinutes: 28,
  materials: ROBLOX_AVATAR_MATERIALS,
  coverImage: `./images/dibujo/roblox/${SLUG}-paso-30.webp`,
  stepImages: Array.from({ length: 30 }, (_, i) => `./images/dibujo/roblox/${SLUG}-paso-${i + 1}.webp`),
  steps: [
    {
      title: 'Óvalo inclinado de la cabeza y eje',
      instruction:
        'Con lápiz celeste trazá un eje vertical ligeramente inclinado hacia la izquierda y ubicá un óvalo ancho arriba para la cabeza del avatar con actitud punk.',
      tip: 'Esa inclinación chiquita en la cabeza le da energía y hace que la pose saludando quede mucho más expresiva.',
      action: 'suave'
    },
    {
      title: 'Cruz facial, lentes y línea de hombros',
      instruction:
        'Acompañando la inclinación del eje, marcá dos rectángulos redondeados para los lentes grandes, una rayita para la boca y la diagonal suave de los hombros.',
      tip: 'Inclinar la línea de los hombros apenas al revés que la cabeza crea un balance super canchero.',
      action: 'suave'
    },
    {
      title: 'Corset, cadera y óvalo del suelo',
      instruction:
        'Armá un reloj de arena angosto para el top ajustado, una línea inclinada para el cinturón en la cadera y el óvalo horizontal amplio abajo para apoyar las botas.',
      tip: 'No busques detalles de ropa todavía; con esas figuras simples asegurás toda la proporción del cuerpo.',
      action: 'suave'
    },
    {
      title: 'Brazo saludando y mano en la cintura',
      instruction:
        'Sacá el brazo izquierdo hacia arriba con un círculo abierto en C para saludar y doblá el brazo derecho en ángulo apoyando el puño sobre la cadera.',
      tip: 'La mano en forma de C clásica de Roblox queda bien clarita si primero dibujás una dona abierta.',
      action: 'suave'
    },
    {
      title: 'Piernas Roblox inclinadas y plataformas',
      instruction:
        'Bajá dos bloques firmes levemente volcados hacia la derecha, marcá la altura de las rodillas y cerrá la base con dos bloques gruesos para las botas plataforma.',
      tip: 'El pie derecho queda apenas más abajo que el izquierdo para acompañar el movimiento de cadera.',
      action: 'suave'
    },
    {
      title: 'Gorro de gato, orejas y púas laterales',
      instruction:
        'Envolvé la parte alta de la cabeza con la cúpula del gorro, dos triángulos grandes para las orejas de gato, dos tiras colgantes a los lados y marcas para los auriculares con púas.',
      tip: 'El gorro ocupa casi todo el tercio superior del retrato, así que reservá buen espacio desde la parte alta.',
      action: 'suave'
    },
    {
      title: 'Rostro, lentes rectangulares y ojos cerrados',
      instruction:
        'Con grafito definí el contorno dulce de las mejillas y trazá el marco grueso de los lentes rectangulares, dibujando adentro ambos ojos cerrados en arcos felices con pestañas.',
      tip: 'Asegurate de que el puente de los lentes caiga justo en el eje inclinado entre ambos ojos.',
      action: 'normal'
    },
    {
      title: 'Pecas, rubor y sonrisa chica',
      instruction:
        'Sumá tres o cuatro pequitas chiquitas sobre el centro de la nariz, rayitas suaves de rubor debajo de los ojos y una curvita sonriente bien limpia.',
      tip: 'Las pecas entre los lentes multiplican al instante el encanto del rostro monocromo.',
      action: 'normal'
    },
    {
      title: 'Flequillo recto y mechas largas blancas',
      instruction:
        'Bajá mechones lacios y afilados desde el gorro rozando los lentes, y dejá caer varias mechas finas y largas por el costado izquierdo hasta la altura de la cadera.',
      tip: 'Dejá algunas puntitas del pelo despeinadas hacia afuera para reforzar la onda rebelde.',
      action: 'normal'
    },
    {
      title: 'Mechas derechas e integración del cabello',
      instruction:
        'Completá los mechones lacios que caen por delante del pecho y se abren sobre el lado derecho detrás de la tira del gorro.',
      tip: 'Variá el largo y la separación de las puntas para que el pelo parezca liviano y en movimiento.',
      action: 'normal'
    },
    {
      title: 'Gorro rayado, parche de ojo y auriculares',
      instruction:
        'Definí el puño tejido del gorro, las rayas en ambas orejas puntiagudas, el parche estrellado con un ojo central en la frente, las tiras con garritas y los auriculares de cuatro púas.',
      tip: 'Mantener el ojo del parche grande y bien centrado convierte el gorro en el protagonista absoluto del diseño.',
      action: 'normal'
    },
    {
      title: 'Mano C, mangas y muñequeras con tachas',
      instruction:
        'Detallá la mano izquierda en C levantada y la derecha cerrada sobre la cadera, sumando las mangas largas negras y las muñequeras anchas llenas de tachas y púas.',
      tip: 'Agregá una pulserita de eslabones debajo de la muñequera izquierda para repetir la textura metálica.',
      action: 'normal'
    },
    {
      title: 'Gargantilla, cadenas y corset ajustado',
      instruction:
        'Dibujá el choker con argolla en el cuello, las dos cadenas plateadas con un dije de rombo-cruz y una estrella abajo, y el top ajustado de escote blanco con varillas verticales.',
      tip: 'Curvá las varillas del corset acompañando la cintura para reforzar la sensación de volumen.',
      action: 'normal'
    },
    {
      title: 'Cinturón con tachas y cadena lateral',
      instruction:
        'Trazá el cinturón negro con tachas siguiendo la diagonal de la cadera y dejá colgar una cadenita fina de aros plateados sobre el frente de la pierna derecha.',
      tip: 'Asegurate de que la curva del cinturón abrace los bloques de las piernas en vez de quedar recta.',
      action: 'normal'
    },
    {
      title: 'Estampado floral y correa en rodillas',
      instruction:
        'Armá la silueta de las dos piernas Roblox con la correa oscura cruzando la rodilla izquierda y bocetá los grupos de flores oscuras en los muslos que bajan hacia las botas.',
      tip: 'Con sugerir pétalos redondos y hojas en contraste ya se lee el estampado rockero sin recargar.',
      action: 'normal'
    },
    {
      title: 'Botas plataforma, flecos florales y piso',
      instruction:
        'Dibujá las suelas gruesas y los frentes redondeados de ambas botas altas, los dos motivos florales blancos colgantes en cada frente y el contorno del óvalo de sombra.',
      tip: 'Respetá la forma ancha y firme de la suela plataforma para mantener el peso clásico del avatar.',
      action: 'normal'
    },
    {
      title: 'Entintado de lentes, ojos y sonrisa',
      instruction:
        'Con microfibra negra rellená el marco grueso de los lentes, las pestañas curvas cerradas, las pecas chiquitas, la sonrisa y la línea fina del mentón.',
      tip: 'Trazá primero el borde interno de los lentes para cuidar que queden simétricos alrededor de los ojos.',
      action: 'firme'
    },
    {
      title: 'Entintado del flequillo y melena lacia',
      instruction:
        'Pasá en limpio todos los mechones lacios del flequillo y las puntas largas afinando la presión al llegar a cada extremo para lograr líneas filosas.',
      tip: 'Levantá la punta de la microfibra de a poquito al final de cada mecha para no dejar remates gruesos.',
      action: 'firme'
    },
    {
      title: 'Entintado de gorro, parche y púas',
      instruction:
        'Repasá el gorro con las rayas de sus orejas, el borde dentado y el círculo del parche cíclope, las tiras largas con sus puntitas y las púas afiladas de ambos auriculares.',
      tip: 'Cuidá que las púas salgan perpendiculares al auricular para que mantengan simetría punk.',
      action: 'firme'
    },
    {
      title: 'Entintado de brazos, manos y muñequeras',
      instruction:
        'Entintá la mano C saludando, la mano apoyada en la cadera, las mangas ajustadas y el relieve de cada tacha y púa en las dos muñequeras.',
      tip: 'Dejá diminutos bordes blancos dentro de cada tacha antes de rellenar la base negra.',
      action: 'firme'
    },
    {
      title: 'Entintado de collares y top corset',
      instruction:
        'Definí el choker con argolla, las cadenitas con los dijes de rombo y estrella usando línea finita, y las costuras verticales del top escotado.',
      tip: 'Mantener las cadenas bien finitas hace que se destaquen sin confundirse con el pelo blanco.',
      action: 'firme'
    },
    {
      title: 'Entintado del cinturón y estampado',
      instruction:
        'Remarcá el cinturón con sus tachas, la cadena lateral de aros sobre el muslo derecho, la correa de la rodilla y los bordes principales de las flores oscuras.',
      tip: 'Trazar los contornos florales de forma suelta conserva la frescura de un estampado dibujado a mano.',
      action: 'firme'
    },
    {
      title: 'Entintado de botas plataforma y suelas',
      instruction:
        'Pasá en limpio las líneas rectas externas de las piernas, los bordes gruesos de las botas negras y el contorno limpio de las flores blancas colgantes en las canilleras.',
      tip: 'Reservá blanco limpio en la parte de las flores colgantes para que no desaparezcan al sombrear.',
      action: 'firme'
    },
    {
      title: 'Borrado total de líneas guía',
      instruction:
        'Con la goma blanca limpiá todas las líneas celestes y el grafito excedente hasta dejar el dibujo en blanco y negro nítido antes de empezar el sombreado.',
      tip: 'Sacudí los restos de goma con suavidad para no manchar los sectores blancos del pelo y los muslos.',
      action: 'goma'
    },
    {
      title: 'Piel clara, rubor y pequitas',
      instruction:
        'Aplicá un tono piel crema muy suave en el rostro, cuello, mano saludando y puño derecho, sumando el rubor rosado en rayitas diagonales bajo ambos lentes.',
      tip: 'Ese toque mínimo de rosa cálido es el único color vivo y resalta muchísimo contra el negro.',
      action: 'color'
    },
    {
      title: 'Sombra gris en la melena blanca',
      instruction:
        'Dejá brillante el pelo platino y agregá trazos muy livianos de gris plateado detrás de los lentes, cerca del cuello y en la caída interna de las mechas.',
      tip: 'Acompañá siempre el sentido vertical del pelo para conservar su brillo lacio.',
      action: 'color'
    },
    {
      title: 'Gorro carbón, orejas rayadas y parche',
      instruction:
        'Rellená el gorro y las tiras largas en grafito carbón texturado dejando más claras las rayas alternas de las orejas, el ojo gris del parche y las púas blancas.',
      tip: 'Podés dejar líneas verticales bien finitas en el puño del gorro para imitar la textura de punto tejido.',
      action: 'color'
    },
    {
      title: 'Corset oscuro, mangas y tachas',
      instruction:
        'Coloreá las mangas, el choker, el cinturón y los paneles del corset en negro grafito con luces grises verticales, manteniendo el escote y las tachas en contraste claro.',
      tip: 'Variar el gris entre los paneles centrales y los costados evita que todo se vuelva un bloque plano.',
      action: 'color'
    },
    {
      title: 'Estampado floral y botas oscuras',
      instruction:
        'Sombreá los estampados de rosas en gris y carbón alrededor de los muslos blancos y rellená las botas altas en negro profundo dejando nítidas las dos flores blancas colgantes.',
      tip: 'Apretá apenas más el lápiz en las suelas gruesas para dar peso visual abajo.',
      action: 'color'
    },
    {
      title: 'Sombra en el suelo y acabado final',
      instruction:
        'Completá el óvalo de sombra suave bajo ambas botas con trazos horizontales de grafito y verificá que los brillos de las púas, collares y lentes estén limpios.',
      tip: 'Un buen equilibrio entre negro carbón, grises suaves y papel blanco le da toda la fuerza punk.',
      action: 'color'
    }
  ],
  strokes: []
};
