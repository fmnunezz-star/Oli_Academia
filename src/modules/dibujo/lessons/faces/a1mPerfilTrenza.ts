import type { DrawingLesson } from '../../types';

const ANIME_MATERIALS = [
  'Lápiz celeste o HB suave',
  'Lápiz 2B y goma blanca',
  'Microfibra o marcador negro fino',
  'Lápices o marcadores de colores'
];

const SLUG = 'perfil-trenza-flor';

/** Lección A1m: Perfil con Trenza y Flor (promovida desde A1-10 · 30 micro-pasos) */
export const A1M_LESSON: DrawingLesson = {
  id: 'anime-perfil-trenza-flor',
  code: 'A1m',
  levelId: 'nivel-anime-caras',
  order: 38,
  title: 'Perfil con Trenza y Flor',
  subtitle: 'Perfil mirando a la izquierda con cabello índigo trenzado y flor de cerezo',
  emoji: '🌸',
  category: 'anime-caras',
  difficulty: 'Intermedio',
  durationMinutes: 20,
  materials: ANIME_MATERIALS,
  coverImage: `./images/dibujo/anime/${SLUG}-paso-30.webp`,
  stepImages: Array.from({ length: 30 }, (_, i) => `./images/dibujo/anime/${SLUG}-paso-${i + 1}.webp`),
  steps: [
    {
      title: 'Óvalo base del cráneo',
      instruction:
        'Con lápiz celeste suave trazá un óvalo amplio ubicado un poquito hacia la derecha para armar la caja del cráneo de perfil.',
      tip: 'Dejá buen margen a la izquierda porque ahí van a salir la nariz, los labios y la frente.',
      action: 'suave'
    },
    {
      title: 'Eje facial y guías horizontales',
      instruction:
        'Bajá el eje frontal curvo por la izquierda, sumá un eje vertical suave para la oreja y cruzá tres líneas horizontales para ojo, nariz y boca.',
      tip: 'En un perfil anime, la línea de los ojos cae casi a la mitad de la cabeza y la oreja se apoya cerca del centro del óvalo.',
      action: 'suave'
    },
    {
      title: 'Cuña del perfil y óvalo de oreja',
      instruction:
        'Encajá el contorno de frente, naricita respingada, labios, mentón y mandíbula hacia arriba, y apoyá el óvalo de la oreja detrás del centro.',
      tip: 'La nariz sale apenas afuera del óvalo y vuelve hacia adentro formando una curva dulce hasta el mentón.',
      action: 'suave'
    },
    {
      title: 'Guía del ojo, ceja y sonrisa',
      instruction:
        'Marcá el óvalo inclinado del ojo de perfil, el pequeño iris vertical adelante, el arco suave de la ceja y el trazo corto de la sonrisa.',
      tip: 'Acordate de que de perfil el ojo se ve más angosto y el iris se apoya pegadito al borde izquierdo.',
      action: 'suave'
    },
    {
      title: 'Cúpula del pelo, flor y trenza',
      instruction:
        'Envolvé el cráneo con un arco más grande para el volumen del cabello, trazá un círculo arriba de la oreja para la flor y dibujá la curva en S de la trenza.',
      tip: 'Tres óvalos chiquitos a lo largo de la curva en S te ayudan a medir el ritmo de los eslabones trenzados.',
      action: 'suave'
    },
    {
      title: 'Cuello, camisa y hombros',
      instruction:
        'Prolongá las dos líneas del cuello hacia abajo, dibujá la curva suave del cuello de la camisa y bajá las pendientes de ambos hombros hasta el borde.',
      tip: 'Fijate que el cuello se inclina apenas hacia adelante, acompañando la postura relajada de la cabeza.',
      action: 'suave'
    },
    {
      title: 'Contorno del perfil y mandíbula',
      instruction:
        'Con grafito liviano repasá la frente despejada, la punta firme de la nariz, los labios delicados, el mentón redondeado y la línea limpia de la mandíbula.',
      tip: 'Hacé el labio superior e inferior con entradas chiquitas para conservar el estilo tierno y simple.',
      action: 'normal'
    },
    {
      title: 'Oreja y líneas del cuello',
      instruction:
        'Definí el borde curvo de la oreja asomando debajo del espacio de la flor, marcá sus pliegues internos y trazá el frente y la nuca del cuello.',
      tip: 'Dos o tres líneas cortas adentro de la oreja alcanzan para sugerir volumen sin recargar el dibujo.',
      action: 'normal'
    },
    {
      title: 'Pestañas y párpado en perfil',
      instruction:
        'Dibujá la pestaña superior gruesa con su colita afilada hacia la derecha, el pliegue suave del párpado arriba y la línea sutil del borde inferior.',
      tip: 'De perfil la pestaña superior se curva hacia afuera formando una pequeña pestañita que le da mucha vida a la mirada.',
      action: 'normal'
    },
    {
      title: 'Iris violeta y brillo del ojo',
      instruction:
        'Adentro del ojo trazá el óvalo angosto del iris, la curva de la pupila central y reservá los dos circulitos para los brillos luminosos.',
      tip: 'Mantener el iris pegado al borde frontal hace que mire con calma hacia el frente izquierdo.',
      action: 'normal'
    },
    {
      title: 'Ceja, sonrisa y rayitas de rubor',
      instruction:
        'Agregá la ceja fina siguiendo el arco de la frente, alargá con suavidad la comisura de la sonrisa y trazá rayitas diagonales muy tenues en la mejilla.',
      tip: 'Las rayitas del rubor van paralelas y bien livianas para que acompañen la curva dulce del cachete.',
      action: 'normal'
    },
    {
      title: 'Flequillo y mechones frontales',
      instruction:
        'Bocetá los mechones sueltos del flequillo cayendo desde arriba de la frente con puntas afiladas y algún pelito liviano hacia la izquierda.',
      tip: 'Dejá pequeños triangulitos abiertos entre mechones para que se siga asomando el color piel y la ceja.',
      action: 'normal'
    },
    {
      title: 'Mechón lateral junto a la mejilla',
      instruction:
        'Trazá el mechón largo que nace cerca de la sien y baja en curva elegante rozando la mejilla hasta terminar en punta debajo de la mandíbula.',
      tip: 'Ese mechón lateral enmarca el rostro y separa con claridad la cara del espacio de la oreja.',
      action: 'normal'
    },
    {
      title: 'Flor de cerezo con cinco pétalos',
      instruction:
        'Dentro del círculo guía dibujá los cinco pétalos de sakura con su pequeña muesca en cada punta y sumá los finitos estambres saliendo del centro.',
      tip: 'Si apoyás la base de los pétalos inferiores sobre la oreja, la flor queda realmente enganchada atrás del oído.',
      action: 'normal'
    },
    {
      title: 'Melena trasera, trenza y colita',
      instruction:
        'Cerrá la cúpula alta de la cabeza, bajá el volumen curvo de la nuca y entrelazá los gajos diagonales de la trenza hasta el coletero y la punta suelta.',
      tip: 'Alterná curvas de izquierda a derecha en la trenza y marcá las zonas de brillo zigzagueante arriba de la melena.',
      action: 'normal'
    },
    {
      title: 'Camisa con cuello y pliegues',
      instruction:
        'Completá las solapas abiertas del cuello de la camisa, la franja doble que lo recorre, el hombro y los pliegues suaves de la manga.',
      tip: 'Cortá el dibujo del cuello de la camisa donde la trenza pasa por delante para lograr sensación de profundidad.',
      action: 'normal'
    },
    {
      title: 'Tinta firme en el ojo',
      instruction:
        'Con microfibra negra definí la pestaña gruesa de perfil, el párpado superior, el contorno preciso del iris y el borde del brillito principal.',
      tip: 'Usá una pasada continua en el arco superior de la pestaña para que el trazo salga limpio y expresivo.',
      action: 'firme'
    },
    {
      title: 'Tinta en ceja, sonrisa y rubor',
      instruction:
        'Repasá la ceja fina y la curva de la sonrisa con pulso suave, y apenas insinuá las rayitas diagonales del rubor sin apretar demasiado.',
      tip: 'Dejar las líneas del rubor finitas evita que pesen más que la mirada o el contorno de la boca.',
      action: 'firme'
    },
    {
      title: 'Tinta en perfil, oreja y cuello',
      instruction:
        'Entintá de un solo tirón el perfil desde la frente hasta el mentón y la mandíbula, después la oreja y las dos líneas limpias del cuello.',
      tip: 'Girar apenas la hoja te ayuda a sacar la curva de la nariz y el mentón más pareja y sin temblores.',
      action: 'firme'
    },
    {
      title: 'Tinta en flequillo y mechón lateral',
      instruction:
        'Pasá en tinta todos los mechones del flequillo y el largo mechón lateral que acompaña la mejilla, afinando bien la presión al llegar a cada punta.',
      tip: 'Soltar la microfibra de a poquito al final del trazo crea puntas de pelo livianas con acabado anime.',
      action: 'firme'
    },
    {
      title: 'Tinta en la flor de cerezo',
      instruction:
        'Delineá los cinco pétalos redondeados con su escote característico en la punta y trabajá con calma los finísimos estambres y puntitos del centro.',
      tip: 'Una línea más delgada en el interior de la flor ayuda a que se vea delicada frente al trazo fuerte del pelo.',
      action: 'firme'
    },
    {
      title: 'Tinta en la melena y la trenza',
      instruction:
        'Entintá la silueta amplia del cabello, los pelitos sueltos en la nuca, cada vuelta entrelazada de la trenza, el coletero y la puntita final.',
      tip: 'Aprovechá para dejar bien marcados los cabellos finos que se sueltan atrás y le dan movimiento natural.',
      action: 'firme'
    },
    {
      title: 'Tinta en la camisa y solapas',
      instruction:
        'Cerrá la etapa de tinta repasando las solapas del cuello, la tira decorativa, la línea del hombro y los pliegues suaves de la tela.',
      tip: 'Esperá unos segundos antes de pasar la mano por encima para que la tinta seque completamente sin manchar.',
      action: 'firme'
    },
    {
      title: 'Limpieza de líneas celestes',
      instruction:
        'Pasá la goma blanca con movimientos suaves por toda la hoja hasta borrar los óvalos, ejes y trazos celestes, dejando el entintado puro.',
      tip: 'Sostené la hoja plana con la otra mano cerca de donde borrás para que el papel no se doble ni se arrugue.',
      action: 'goma'
    },
    {
      title: 'Piel cálida, oreja y rubor',
      instruction:
        'Aplicá un tono durazno claro en la cara, frente, oreja y cuello, reforzá la sombra tibia bajo el mentón y difuminá el rubor rosado sobre las rayitas.',
      tip: 'Dejá la partecita blanca del ojo totalmente libre de color para que la mirada resalte al instante.',
      action: 'color'
    },
    {
      title: 'Ojo violeta brillante y ceja',
      instruction:
        'Coloreá el iris en degradado violeta más profundo arriba y lavanda luminoso abajo, oscurecé la pupila y pintá la ceja con un gris oscuro suave.',
      tip: 'Respetá intactos los puntitos blancos del brillo porque son la clave del efecto cristalino anime.',
      action: 'color'
    },
    {
      title: 'Base plana del cabello índigo',
      instruction:
        'Rellená de manera pareja todo el flequillo, la melena, el mechón lateral, la trenza y la punta con un azul índigo grisáceo medio.',
      tip: 'Pintá rodeando los bordes de la flor rosa y del cuello de la camisa para que ningún trazo se mezcle.',
      action: 'color'
    },
    {
      title: 'Luces y sombras en pelo y trenza',
      instruction:
        'Sumá la banda de reflejos lavanda-azulado en la parte alta y oscurecé con índigo profundo la nuca, el interior de cada vuelta trenzada y el coletero.',
      tip: 'Contrastar luz fría arriba y sombra oscura en cada cruce de la trenza le da un volumen increíble al peinado.',
      action: 'color'
    },
    {
      title: 'Flor de cerezo en rosa pastel',
      instruction:
        'Pintá los cinco pétalos con rosa muy claro en las puntas, cargá un rosado apenas más cálido en el centro y destacá suavemente los estambres.',
      tip: 'Usar poca presión hacia el borde de cada pétalo logra la sensación frágil y translúcida de la flor de cerezo.',
      action: 'color'
    },
    {
      title: 'Camisa crema y detalles finales',
      instruction:
        'Terminá pintando la camisa en tono crema suave, la franja del cuello en lila pastel, las sombras leves bajo el cuello y manga, y revisá los contrastes.',
      tip: 'El crema cálido y la franja lila combinan perfecto con el índigo del pelo y el rosa delicado de la flor.',
      action: 'color'
    }
  ],
  strokes: []
};
