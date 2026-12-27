import type { DrawingLesson } from '../../types';

const ANIME_MATERIALS = [
  'Lápiz celeste o HB suave',
  'Lápiz 2B y goma blanca',
  'Microfibra o marcador negro fino',
  'Lápices o marcadores de colores'
];

const SLUG = 'corte-hime';

/** Lección A3g: Corte Hime Clásico (promovida desde A3-3 · 30 micro-pasos) */
export const A3G_LESSON: DrawingLesson = {
  id: 'anime-corte-hime',
  code: 'A3g',
  levelId: 'nivel-anime-pelos',
  order: 51,
  title: 'Corte Hime Clásico',
  subtitle: 'Peinado japonés con flequillo recto, mechones a los costados y tono índigo',
  emoji: '🌙',
  category: 'anime-pelos',
  difficulty: 'Base',
  durationMinutes: 18,
  materials: ANIME_MATERIALS,
  coverImage: `./images/dibujo/anime/${SLUG}-paso-30.webp`,
  stepImages: Array.from({ length: 30 }, (_, i) => `./images/dibujo/anime/${SLUG}-paso-${i + 1}.webp`),
  steps: [
    {
      title: 'Círculo base del cráneo',
      instruction:
        'Con lápiz celeste bien liviano trazá un círculo centrado en la mitad superior de la hoja para ubicar el volumen principal de la cabeza.',
      tip: 'Apoyá el lápiz apenas sobre el papel y mové el hombro: así te sale más redondo y fácil de corregir.',
      action: 'suave'
    },
    {
      title: 'Eje de simetría y líneas de ojos y cejas',
      instruction:
        'Trazá un eje vertical bien derecho desde arriba hasta abajo y cruzalo con dos rectas horizontales suaves: una para los ojos y otra más arriba para las cejas.',
      tip: 'El corte hime luce muchísimo cuando los dos lados quedan espejados, así que guiate siempre por ese eje central.',
      action: 'suave'
    },
    {
      title: 'Óvalos guía de ojos y arcos de cejas',
      instruction:
        'Ubicá dos óvalos iguales sobre la línea horizontal de los ojos, dejando el ancho de un ojo en el medio, y dibujá dos arcos bajos para las cejas.',
      tip: 'Mantené las cejas bien cerca de los ojos para lograr una expresión dulce y serena.',
      action: 'suave'
    },
    {
      title: 'Curva de mejillas, mentón y orejas',
      instruction:
        'Bajá desde los costados del círculo con líneas suaves hasta un mentón redondeado, y sumá dos semicírculos simétricos a los lados para situar las orejas.',
      tip: 'No hagas la pera demasiado puntiaguda: una curva delicada armoniza con los cortes rectos del pelo.',
      action: 'suave'
    },
    {
      title: 'Guías de nariz, sonrisa y silueta hime',
      instruction:
        'Marcá una rayita corta para la nariz y una sonrisa curva, y después envolvé el cráneo con la cúpula del pelo, la línea recta del flequillo, los escalones a los costados y la caída larga.',
      tip: 'Fijate en el contraste del peinado: cúpula amplia arriba, flequillo derecho a la frente y escalones netos a la altura de las mejillas.',
      action: 'suave'
    },
    {
      title: 'Cuello, escote tejido y hombros',
      instruction:
        'Bajá dos curvas leves para el cuello, dibujá el arco doble del escote redondo del cárdigan, la tira central de botones y la caída pareja de los hombros.',
      tip: '¡Genial, Oli! Con todo el mapa celeste armado, ya podés empezar a bocetar con grafito sin perder proporciones.',
      action: 'suave'
    },
    {
      title: 'Boceto limpio de mejillas y mentón',
      instruction:
        'Con lápiz grafito repasá suavemente el contorno de las mejillas y el mentón sobre tus guías celestes, buscando un trazo parejo de lado a lado.',
      tip: 'Probá resolver cada mejilla en un movimiento continuo para que el óvalo facial se vea natural y fluido.',
      action: 'normal'
    },
    {
      title: 'Orejas asomando y bordes del cuello',
      instruction:
        'Bocetá el contorno exterior de ambas orejas detrás de la zona de las mejillas y definí las dos curvas suaves del cuello hasta la altura del collar.',
      tip: 'Dejá que las orejas apenas sobresalgan hacia afuera: en el corte hime se ven chiquitas y elegantes.',
      action: 'normal'
    },
    {
      title: 'Párpados y pestañas superiores',
      instruction:
        'Dibujá los arcos superiores oscuros de ambos ojos con una colita externa delicada, insinuando también los pliegues del párpado y unas pestañitas mínimas abajo.',
      tip: 'Engrosar apenas el borde superior enmarca la mirada antes de agregar el color del iris.',
      action: 'normal'
    },
    {
      title: 'Iris redondeados, pupilas y brillos',
      instruction:
        'Trazá dentro de cada ojo el círculo del iris, el borde interno de la pupila y las burbujitas blancas de luz ubicadas arriba a la izquierda.',
      tip: 'Reservá esos circulitos de brillo bien limpios desde el boceto para que después resalten como pequeños reflejos.',
      action: 'normal'
    },
    {
      title: 'Cejas suaves, naricita, sonrisa y rubor',
      instruction:
        'Definí las cejas apenas arqueadas, el trazo mínimo vertical de la nariz, la sonrisa tranquila en el centro y las rayitas inclinadas de rubor sobre cada mejilla.',
      tip: 'Apretá poquísimo en las líneas del rubor para que parezcan apenas insinuadas y bien tiernas.',
      action: 'normal'
    },
    {
      title: 'Flequillo recto clásico sobre la frente',
      instruction:
        'Bocetá el flequillo tupido con terminación horizontal pareja justo por debajo de las cejas, separando varios mechones con ranuras angostas y suaves.',
      tip: 'Dejá pequeñas aberturas triangulares en las puntas para que se asome un poquito de piel y no quede un bloque rígido.',
      action: 'normal'
    },
    {
      title: 'Mechones laterales escalonados (hime)',
      instruction:
        'Agregá los dos mechones frontales gruesos que caen rectos a los costados de la cara y terminan cortados en ángulo limpio a la altura de las mejillas.',
      tip: 'Ese escalón bien definido junto a las orejas es el sello tradicional del corte hime japonés.',
      action: 'normal'
    },
    {
      title: 'Coronilla abombada y melena larga recta',
      instruction:
        'Cerrá la cúpula amplia superior con dos líneas curvas de volumen y bajá las hebras largas y lacias por ambos lados hasta apoyarlas sobre los hombros.',
      tip: 'Sumá algunos mechones sueltos bien finos por fuera para darle movimiento y realismo a la caída lisa.',
      action: 'normal'
    },
    {
      title: 'Cuello de camisa y borde acanalado',
      instruction:
        'Bocetá las puntas abiertas del cuello de la camisa blanca, sus pliegues internos junto al escote y la banda curva del cárdigan con sus marquitas verticales de tejido.',
      tip: 'Seguí la curvatura del escote al ubicar las rayitas del elástico para que el tejido se sienta redondo.',
      action: 'normal'
    },
    {
      title: 'Cárdigan, botones y pliegues de mangas',
      instruction:
        'Completá el contorno de los hombros, las costuras suaves de las mangas y la tira central vertical del cárdigan con dos botones redondos bien alineados.',
      tip: 'Alineá los botones sobre tu eje central celeste para que el frente de la prenda quede impecable.',
      action: 'normal'
    },
    {
      title: 'Entintado preciso de los ojos',
      instruction:
        'Con microfibra negra pasá en limpio los arcos de pestañas, el contorno de los iris, las pupilas y las burbujas de brillo con mano tranquila.',
      tip: 'Girar un poco la hoja cuando entintás curvas te ayuda a lograr trazos mucho más firmes y parejos.',
      action: 'firme'
    },
    {
      title: 'Entintado fino de rasgos del rostro',
      instruction:
        'Remarcá suavemente las cejas, la naricita y la sonrisa, dejando las rayitas del rubor bien livianas para que sigan siendo delicadas.',
      tip: 'No presiones demasiado en la nariz: un toque cortito y limpio alcanza para mantener el estilo anime.',
      action: 'firme'
    },
    {
      title: 'Entintado del contorno facial, orejas y cuello',
      instruction:
        'Delineá de un tirón las mejillas, el mentón, las orejas y ambos bordes del cuello para separar con claridad la cara del fondo.',
      tip: 'Un trazo continuo evita quiebres o pelitos de tinta alrededor de la mandíbula.',
      action: 'firme'
    },
    {
      title: 'Entintado del flequillo y los mechones hime',
      instruction:
        'Repasá en negro nítido cada división del flequillo recto y el corte neto de los dos mechones laterales que enmarcan las mejillas.',
      tip: 'Cuidá la base pareja del flequillo y las esquinas limpias de los mechones laterales: ahí está todo el encanto del peinado.',
      action: 'firme'
    },
    {
      title: 'Entintado de la cúpula y melena trasera',
      instruction:
        'Definí el arco externo de la coronilla, las líneas internas de caída y las puntas largas de la melena apoyadas sobre los hombros.',
      tip: 'Dejá que las líneas de las hebras más largas se afinen hacia abajo para que la punta se vea liviana.',
      action: 'firme'
    },
    {
      title: 'Entintado del cuello de camisa y elástico',
      instruction:
        'Entintá las solapas en punta de la camisa, los dobleces centrales y el borde acanalado del cárdigan con sus rayitas cortas de punto.',
      tip: 'Hacé más livianas las líneas interiores de los pliegues y el tejido para no recargar el escote.',
      action: 'firme'
    },
    {
      title: 'Entintado del cárdigan y los botones',
      instruction:
        'Terminá la tinta pasando en limpio los botones circulares, la vista central, la caída de los hombros y las arrugas simples de las mangas.',
      tip: 'Repasá con calma las curvas de los botones para que queden bien redondos antes de borrar el lápiz.',
      action: 'firme'
    },
    {
      title: 'Limpieza con goma del dibujo base',
      instruction:
        'Esperá un instante a que seque la tinta y pasá la goma blanca con suavidad sobre toda la hoja para eliminar por completo las guías celestes y el grafito.',
      tip: 'Sostené firme el papel con la otra mano para que no se arrugue al borrar y obtené un entintado bien puro.',
      action: 'goma'
    },
    {
      title: 'Base cálida de piel, cuello y rubor',
      instruction:
        'Coloreá la cara, las orejas y el cuello con un tono durazno muy claro, sumá la sombra suave bajo el mentón y difuminá un rubor rosado sobre las mejillas.',
      tip: 'Cuidá de no pintar la parte blanca de los ojos y respetá las rayitas tibias del rubor sobre el rosado.',
      action: 'color'
    },
    {
      title: 'Iris violeta con brillos cristalinos',
      instruction:
        'Pintá ambos iris en tonos violeta y lavanda degradando desde un morado más profundo arriba hacia un lila luminoso abajo, preservando intactas las burbujas blancas.',
      tip: 'Ese contraste entre la parte superior oscura y la base lila clara le da profundidad y dulzura a la mirada.',
      action: 'color'
    },
    {
      title: 'Base plana índigo del cabello',
      instruction:
        'Cubrí con un color azul índigo apagado y parejo toda la masa del pelo: coronilla, flequillo recto, mechones laterales y caída trasera.',
      tip: 'Bordeá con cuidado los huequitos de piel que se asoman entre los flequillos y el blanco que queda entre las hebras.',
      action: 'color'
    },
    {
      title: 'Brillo de coronilla y sombras del pelo',
      instruction:
        'Sumá reflejos lavanda-grisáceos en forma de arco a lo ancho de la cabeza y el flequillo, oscurecé suavemente los pliegues internos y dejá un tinte tibio cerca de la frente.',
      tip: 'Los reflejos horizontales cortados en bloques siguen el estilo cel-shading clásico y resaltan el cabello lacio.',
      action: 'color'
    },
    {
      title: 'Camisa blanca, cuello tejido y cárdigan',
      instruction:
        'Sombreá suavemente los pliegues de la camisa blanca en gris azulado pálido y pintá de crema cálido el borde acanalado, los botones y el cuerpo del cárdigan.',
      tip: 'El crema suave equilibra el índigo frío del cabello y mantiene el conjunto luminoso y armonioso.',
      action: 'color'
    },
    {
      title: 'Sombras finales y detalles de terminación',
      instruction:
        'Aplicá las sombras suaves en las mangas, el elástico, la tira de botones y el contorno del cárdigan para redondear el volumen y comparar tu versión con la final.',
      tip: '¡Espectacular, Oli! Tu Corte Hime Clásico en tono índigo ya quedó prolijo, equilibrado y listo para tu galería.',
      action: 'color'
    }
  ],
  strokes: []
};
