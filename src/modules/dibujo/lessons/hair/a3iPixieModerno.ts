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

/** Sección 3: Peinados y Cortes Anime — A3i Pixie Corto Moderno (30 pasos) */
export const A3I_LESSON: DrawingLesson = {
  id: 'anime-pixie-corto-moderno',
  code: 'A3i',
  levelId: 'nivel-anime-pelos',
  order: 53,
  title: 'Pixie Corto Moderno',
  subtitle: 'Corte pixie en capas color durazno pastel con hebillas de alita',
  emoji: '🪶',
  category: 'anime-pelos',
  difficulty: 'Base',
  durationMinutes: 18,
  materials: ANIME_MATERIALS,
  ...animeSteps('pixie-corto-moderno'),
  steps: [
    {
      title: 'Círculo base del cráneo',
      instruction:
        'Con lápiz celeste bien liviano trazá un óvalo redondeado e inclinado apenas hacia la izquierda en la zona alta de la hoja.',
      tip: 'No aprietes la mina: mové toda la muñeca para que la curva salga fluida y fácil de borrar después.',
      action: 'suave'
    },
    {
      title: 'Ejes de simetría inclinados',
      instruction:
        'Marcá el eje vertical acompañando la inclinación del rostro y cruzalo con una línea horizontal un poco caída hacia la izquierda.',
      tip: 'Esa cruz torcidita le da vida a la pose de tres cuartos y ordena los dos ojos a la misma altura relativa.',
      action: 'suave'
    },
    {
      title: 'Óvalos guía de ojos y cejas',
      instruction:
        'Ubicá dos óvalos suaves sobre la línea de los ojos, dejando el ojo derecho apenas más ancho por el giro, y trazá los arcos de cejas arriba.',
      tip: 'Compará la distancia desde cada óvalo al eje central para que la mirada quede tierna y bien centrada.',
      action: 'suave'
    },
    {
      title: 'Contorno facial y oreja guía',
      instruction:
        'Bajá desde los costados del círculo formando las mejillas redondas hasta el mentón corto y sumá el óvalo inclinado de la oreja derecha.',
      tip: 'Fijate que el mentón caiga justo donde termina el eje vertical inclinado así el giro se siente natural.',
      action: 'suave'
    },
    {
      title: 'Nariz, sonrisa y volumen del pixie',
      instruction:
        'Anotá el punto de la nariz y la curva de la sonrisa, rodeá el cráneo con la silueta inflada del corte pixie y ubicá dos óvalos chicos para las alitas.',
      tip: 'Dejá bastante aire entre el círculo del cráneo y el borde del pelo para que el corte corto se vea esponjoso.',
      action: 'suave'
    },
    {
      title: 'Cuello, capucha y cordones guía',
      instruction:
        'Trazá dos líneas suaves para el cuello, rodealo con el cuello ancho de la capucha en V, bajá ambos hombros y marcá los dos cordones verticales.',
      tip: 'Curvá el borde de la capucha alrededor de los hombros sin pegarlo al cuello para dar sensación de tela mullida.',
      action: 'suave'
    },
    {
      title: 'Contorno del rostro y mentón',
      instruction:
        'Con lápiz 2B definí la línea limpia de las mejillas y el mentón delicado apoyándote en la guía celeste.',
      tip: 'Respirá y resolvé cada mejilla con un trazo continuo para que la curva quede bien pareja y sin serruchos.',
      action: 'normal'
    },
    {
      title: 'Oreja derecha y líneas del cuello',
      instruction:
        'Bocetá la oreja con su pliegue interno curvo y bajá las dos líneas suaves del cuello hasta desaparecer detrás de la capucha.',
      tip: 'Simplificá el interior de la oreja con dos curvinas delicadas: en estilo anime menos rayitas siempre se ve mejor.',
      action: 'normal'
    },
    {
      title: 'Párpados y pestañas superiores',
      instruction:
        'Dibujá los arcos gruesos de pestañas superiores con colitas externas bien definidas, los pliegues del párpado y los puntitos inferiores.',
      tip: 'Engrosá la parte alta del arco antes de bajar a las esquinas para conseguir una mirada expresiva y luminosa.',
      action: 'normal'
    },
    {
      title: 'Iris, pupilas y brillos ovalados',
      instruction:
        'Dentro de cada ojo trazá el contorno ovalado del iris, la pupila vertical al centro y los dos circulitos de brillo arriba a la izquierda.',
      tip: 'Alineá los brillos en el mismo cuadrante en ambos ojos para que la luz parezca venir de una sola ventana.',
      action: 'normal'
    },
    {
      title: 'Cejas, naricita y sonrisa suave',
      instruction:
        'Agregá los arcos finos de las cejas, el pequeño toque diagonal de la nariz sobre el eje y la sonrisa serena curvada hacia la derecha.',
      tip: 'Dejá que el labio inferior se insinúe sin dibujarlo completo: así la expresión queda súper dulce y relajada.',
      action: 'normal'
    },
    {
      title: 'Flequillo en capas suaves',
      instruction:
        'Trazá los mechones livianos del flequillo barriendo sobre la frente y entre las cejas, alternando puntas largas y finitas.',
      tip: 'Separá un poquito los mechones arriba de los ojos para que se alcance a ver el arco de las cejas por detrás.',
      action: 'normal'
    },
    {
      title: 'Mechones laterales que enmarcan',
      instruction:
        'Bocetá las capas laterales cayendo suavemente a los costados de las mejillas con puntas finas dobladas hacia adentro.',
      tip: 'Alterná mechones pegados a la mejilla con uno más suelto afuera para que el corte pixie se sienta dinámico.',
      action: 'normal'
    },
    {
      title: 'Hebillas de alita y nuca despeinada',
      instruction:
        'Dibujá las dos hebillas de ala con su rulito espiral y tres plumitas sobre el lateral derecho, y completá los picos cortos de la nuca.',
      tip: 'Acompañá la caída natural del pelo colocando la segunda alita paralela y apenas más abajo que la primera.',
      action: 'normal'
    },
    {
      title: 'Coronilla y capas superiores',
      instruction:
        'Cerrá la cúpula redondeada de la cabeza con los mechones superiores en arco, el pelito suelto a la izquierda y la punta fresca a la derecha.',
      tip: 'Hacé que todas las líneas internas nazcan cerca del remolino superior para darle volumen real al peinado.',
      action: 'normal'
    },
    {
      title: 'Buzo con capucha y cordones',
      instruction:
        'Completá los pliegues gruesos de la capucha alrededor del cuello, el escote en V, los ojales metálicos, los cordones colgantes y las mangas.',
      tip: 'Sumá curvas cortas en los dobleces de la capucha y las sisas para mostrar dónde se apoya la tela sobre los hombros.',
      action: 'normal'
    },
    {
      title: 'Entintado de ojos y pestañas',
      instruction:
        'Tomá la microfibra negra y repasá con firmeza las pestañas superiores, los pliegues del párpado, los iris, las pupilas y los brillitos.',
      tip: 'Cuidá no rellenar con tinta el interior de los brillos ni la esclerótica para que los ojos queden bien limpios.',
      action: 'firme'
    },
    {
      title: 'Entintado de cejas, nariz y boca',
      instruction:
        'Entintá las cejas delicadas, el puntito de la nariz y la curva limpia de la sonrisa sin presionar demasiado la punta.',
      tip: 'Un trazo liviano en los rasgos centrales evita que compitan con el peso de las pestañas.',
      action: 'firme'
    },
    {
      title: 'Entintado de rostro, oreja y cuello',
      instruction:
        'Pasá a tinta negra el contorno continuo de la cara, los pliegues de la oreja derecha y las dos líneas suaves del cuello.',
      tip: 'Girar un poco la hoja te va a ayudar a hacer la curva completa de la mandíbula sin frenar a mitad de camino.',
      action: 'firme'
    },
    {
      title: 'Entintado del flequillo y laterales',
      instruction:
        'Definí en negro cada mechón del flequillo y los mechones laterales afinando la presión al llegar a cada punta.',
      tip: 'Soltá la microfibra de golpe al terminar cada curva para lograr puntas filosas y livianas como cabello real.',
      action: 'firme'
    },
    {
      title: 'Entintado de coronilla y capas de nuca',
      instruction:
        'Repasá la cúpula superior del corte pixie, las mechas curvas que dan movimiento y los piquitos cortos que asoman en la nuca.',
      tip: 'Dejá algunas líneas internas un pelín más cortas que el borde externo para que el pelo respire luz.',
      action: 'firme'
    },
    {
      title: 'Entintado de las hebillas de alita',
      instruction:
        'Delineá con muchísima precisión los dos broches dorados, el espiral central de cada ala y el borde escalonado de sus plumas.',
      tip: 'Usá trazos cortitos y seguros en las alitas: son el detalle estrella que personaliza todo el peinado.',
      action: 'firme'
    },
    {
      title: 'Entintado final de la capucha',
      instruction:
        'Completá el entintado de la capucha, los ojales redondos, ambos cordones y los pliegues largos de los hombros y mangas.',
      tip: 'Variá apenas el grosor apretando más en la base de la capucha para separar bien el primer plano del cuello.',
      action: 'firme'
    },
    {
      title: 'Limpieza total con goma blanca',
      instruction:
        'Esperá a que seque bien la tinta y borrá con movimientos suaves todas las guías celestes y los restos de grafito.',
      tip: 'Sostené la hoja plana con la otra mano para que no se arrugue mientras limpiás los bordes más finitos.',
      action: 'goma'
    },
    {
      title: 'Piel, rubor y sombras cálidas',
      instruction:
        'Pintá la cara, los huequitos de la frente, la oreja y el cuello con tono piel durazno claro, sumando sombra suave bajo el mentón y rubor rosado en las mejillas.',
      tip: 'Dejá bien blancos los globos oculares y trazá unas rayitas diagonales rosaditas encima del rubor para el toque anime.',
      action: 'color'
    },
    {
      title: 'Ojos verde oliva brillantes',
      instruction:
        'Rellená los iris con verde oliva más oscuro arriba y lima clarito abajo, respetando sin pintar las burbujas blancas de brillo.',
      tip: 'Degradar de oscuro a claro de arriba hacia abajo hace que los ojos parezcan de vidrio y llenos de vida.',
      action: 'color'
    },
    {
      title: 'Base plana durazno pastel',
      instruction:
        'Aplicá un color durazno pastel parejo sobre todo el corte pixie, rodeando con cuidado las hebillas de alita y la piel de la frente.',
      tip: 'Pintá siguiendo la dirección de las capas con pasadas suaves para que no queden parches ni marcas cruzadas.',
      action: 'color'
    },
    {
      title: 'Luces y capas sombreadas del pelo',
      instruction:
        'Profundizá con coral rosado los mechones de la nuca, detrás de la oreja y bajo el flequillo, dejando destellos durazno clarito en la coronilla.',
      tip: 'Dejar un halo de luz cruzando la parte alta de la cabeza arma volumen al instante sin oscurecer el tono pastel.',
      action: 'color'
    },
    {
      title: 'Hebillas de alita y cuello de capucha',
      instruction:
        'Pintá las hebillas en dorado suave con plumas blanco crema y dale base marfil cálido a toda la capucha con sombras beige en sus dobleces.',
      tip: 'Un toque chiquito de ocre en el borde inferior de cada pluma despega las alitas sobre el pelo durazno.',
      action: 'color'
    },
    {
      title: 'Buzo completo y cordones finales',
      instruction:
        'Terminá de colorear el cuerpo del buzo crema con sus pliegues de hombro, sombreá los ojales metálicos y pintá los dos cordones en verde salvia.',
      tip: 'El verde salvia de los cordones repite sutilmente el tono de los ojos y unifica toda la paleta de colores.',
      action: 'color'
    }
  ],
  strokes: []
};
