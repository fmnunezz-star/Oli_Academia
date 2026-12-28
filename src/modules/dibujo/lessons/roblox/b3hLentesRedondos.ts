import type { DrawingLesson } from '../../types';

const ROBLOX_FACE_MATERIALS = [
  'Lápiz celeste o HB suave',
  'Lápiz 2B y goma blanca',
  'Microfibra o marcador negro fino',
  'Lápices o marcadores de colores'
];

const SLUG = 'cara-lentes-redondos';

/** Lección B3h: Lentes Redondos Pastel (promovida desde B3-8 · 30 micro-pasos) */
export const B3H_LESSON: DrawingLesson = {
  id: 'roblox-cara-lentes-redondos',
  code: 'B3h',
  levelId: 'nivel-roblox-caras',
  order: 28,
  title: 'Lentes Redondos Pastel',
  subtitle: 'Carita frontal con grandes anteojos redondos dorados, ojos miel cálidos y sombra de apoyo',
  emoji: '🤓',
  category: 'roblox-caras',
  difficulty: 'Intermedio',
  durationMinutes: 22,
  materials: ROBLOX_FACE_MATERIALS,
  coverImage: `./images/dibujo/roblox/${SLUG}-paso-30.webp`,
  stepImages: Array.from({ length: 30 }, (_, i) => `./images/dibujo/roblox/${SLUG}-paso-${i + 1}.webp`),
  steps: [
    {
      title: 'Cilindro frontal de la cabeza',
      instruction:
        'Con lápiz celeste liviano dibujá el cilindro Roblox frontal simétrico, dejando aire a los costados para que asomen las patillas de los lentes.',
      tip: 'Cuidá que la curva inferior quede bien centrada sobre la futura sombra de apoyo.',
      action: 'suave'
    },
    {
      title: 'Cruz central de simetría',
      instruction:
        'Bajá un eje vertical exacto por el medio y cruzalo con una horizontal recta donde apoyarán los centros de ambos aros y los ojos.',
      tip: 'Con anteojos redondos, esta cruz es fundamental para que los dos círculos midan lo mismo.',
      action: 'suave'
    },
    {
      title: 'Bisel superior y sombra del piso',
      instruction:
        'Arriba sugerí suavito el óvalo punteado del bisel y debajo del mentón trazá una elipse ancha para la sombra suave donde descansa la cabeza.',
      tip: 'La sombra en el piso le da peso y realismo de figurita apoyada en el escritorio.',
      action: 'suave'
    },
    {
      title: 'Dos círculos guía para los lentes',
      instruction:
        'Apoyá dos círculos grandes e idénticos sobre la línea horizontal, dejando un espacio central cómodo para el puente dorado.',
      tip: 'Practicar el círculo en el aire antes de apoyar el lápiz ayuda a sacarlo redondito.',
      action: 'suave'
    },
    {
      title: 'Ojos internos y arcos de cejas',
      instruction:
        'Dentro de cada aro dibujá un óvalo centrado para el iris y, justo por encima del borde superior de los lentes, dos arcos calmos para las cejas.',
      tip: 'Asegurate de que ambos ojos queden bien encuadrados dentro de los cristales.',
      action: 'suave'
    },
    {
      title: 'Puente, patillas y sonrisa',
      instruction:
        'Completá el mapa celeste marcando el arquito del puente central, las patillas saliendo hacia los costados y una sonrisa suave abajo.',
      tip: '¡Espectacular, Oli! Ya tenés toda la geometría lista para pasar al boceto a lápiz.',
      action: 'suave'
    },
    {
      title: 'Curva superior de la cabeza',
      instruction:
        'Con lápiz 2B definí el arco alto y las esquinas superiores suaves del cilindro siguiendo tu guía celeste.',
      tip: 'Mantené una curva pareja y relajada de punta a punta.',
      action: 'normal'
    },
    {
      title: 'Costados laterales sin patillas',
      instruction:
        'Bajá los bordes laterales dejando pequeños huecos donde cruzarán las patillas doradas de los lentes a ambos lados.',
      tip: 'Dejar esos cortes te evita borrar líneas encimadas después.',
      action: 'normal'
    },
    {
      title: 'Curva inferior del mentón',
      instruction:
        'Cerrá la base redondeada de la barbilla uniendo ambos costados con una sola curva suave y simétrica.',
      tip: 'Chequeá que el punto más bajo caiga justo sobre el eje vertical.',
      action: 'normal'
    },
    {
      title: 'Ambas cejas sobre los aros',
      instruction:
        'Dibujá las dos cejas arqueadas suavemente por encima del espacio donde irán los lentes redondos.',
      tip: 'Elevar un poquito las cejas evita que queden tapadas por el borde dorado.',
      action: 'normal'
    },
    {
      title: 'Ojo izquierdo dentro del cristal',
      instruction:
        'Bocetá el ojo izquierdo con su pestaña curva superior, un iris redondo grande, la pupila central y los brillos blancos.',
      tip: 'Dejá también un brillito chiquito abajo a la derecha para darle calidez a la mirada.',
      action: 'normal'
    },
    {
      title: 'Ojo derecho en espejo',
      instruction:
        'Repetí exactamente el mismo ojo dentro del área derecha cuidando que ambos iris queden a igual distancia del centro.',
      tip: 'Compará las dos mitades de frente antes de deslizar el armazón encima.',
      action: 'normal'
    },
    {
      title: 'Doble aro redondo izquierdo',
      instruction:
        'Trazá el doble contorno circular alrededor del ojo izquierdo manteniendo el grosor parejo en toda la vuelta.',
      tip: 'Girar apenitas la hoja hace mucho más fácil cerrar un aro redondo limpio.',
      action: 'normal'
    },
    {
      title: 'Doble aro redondo derecho',
      instruction:
        'Completá el aro derecho copiando exactamente el tamaño y grosor metálico del aro izquierdo.',
      tip: 'Fijate que los dos círculos apoyen a la misma altura sobre la línea horizontal.',
      action: 'normal'
    },
    {
      title: 'Puente curvo, plaquetas y patillas',
      instruction:
        'Uní ambos aros con el puente curvado central, sumá las dos plaquetas diminutas junto a la nariz y las patillas con bisagras afuera.',
      tip: 'Esas plaquetas chiquitas hacen que los anteojos parezcan de verdad.',
      action: 'normal'
    },
    {
      title: 'Sonrisa tranquila y cierre',
      instruction:
        'Cerrá el boceto en grafito dibujando la sonrisa dulce sobre el eje central y un toque tenue bajo el labio inferior.',
      tip: 'Una sonrisa chica equilibra perfecto el tamaño protagonista de los anteojos.',
      action: 'normal'
    },
    {
      title: 'Tinta en cabeza y cortes laterales',
      instruction:
        'Con microfibra repasá todo el contorno cilíndrico de la cabeza frenando limpio donde cruzarán las patillas de los lentes.',
      tip: 'Interrumpir la línea de la cara bajo la patilla crea sensación de capas reales.',
      action: 'firme'
    },
    {
      title: 'Tinta en ambas cejas',
      instruction:
        'Entintá ambas cejas arqueadas afinando sus extremos y cuidando su altura pareja arriba del armazón.',
      tip: 'Un trazo firme pero liviano acompaña el estilo delicado del anteojo.',
      action: 'firme'
    },
    {
      title: 'Tinta firme en el ojo izquierdo',
      instruction:
        'Delineá completo el ojo izquierdo: pestaña gruesa, colita externa, iris ovalado, pupila y brillitos blancos reservados.',
      tip: 'Usá buen pulso para que la mirada quede nítida detrás del cristal.',
      action: 'firme'
    },
    {
      title: 'Tinta firme en el ojo derecho',
      instruction:
        'Repasá completo el ojo derecho con idéntico grosor, simetría en la pestaña y brillos en la misma dirección.',
      tip: 'Dejá secar unos segundos antes de entintar los aros tan cerquita.',
      action: 'firme'
    },
    {
      title: 'Tinta en el aro redondo izquierdo',
      instruction:
        'Con mucha calma entintá el doble contorno circular del lente izquierdo manteniendo pareja la franja interior.',
      tip: 'Mové la hoja despacio mientras girás para no marcar esquinas en el círculo.',
      action: 'firme'
    },
    {
      title: 'Tinta en aro derecho, puente y patillas',
      instruction:
        'Completá el armazón entintando el doble aro derecho, el puente curvo central, las plaquetas finitas, las bisagras y ambas patillas.',
      tip: 'Cerrá limpias todas las uniones metálicas para que el lente se vea sólido.',
      action: 'firme'
    },
    {
      title: 'Tinta en la sonrisa serena',
      instruction:
        'Finalizá el entintado pasando a tinta limpia la sonrisa dulce del centro y el pequeño sombreado bajo el labio.',
      tip: 'Esperá unos segundos a que seque toda la microfibra antes de pasar la goma.',
      action: 'firme'
    },
    {
      title: 'Borrado completo de guías celestes',
      instruction:
        'Borrá suavemente las guías celestes y restos de lápiz con goma blanca para revelar los lentes redondos súper nítidos.',
      tip: '¡Mirá qué elegante y dulce quedó el lineart antes de darle calor con el dorado!',
      action: 'goma'
    },
    {
      title: 'Ambos iris en chocolate y miel',
      instruction:
        'Pintá los dos ojos en degradé de marrón chocolate arriba hacia ámbar miel dorado abajo, dejando blancos los brillitos.',
      tip: 'Los tonos miel combinan hermoso con el dorado pastel del armazón.',
      action: 'color'
    },
    {
      title: 'Armazón completo en dorado pastel',
      instruction:
        'Coloreá ambos aros redondos, el puente central, las bisagras y las patillas en dorado pastel metálico dejando una luz crema arriba.',
      tip: 'Ese puntito clarito sobre el borde superior simula el brillo real del metal.',
      action: 'color'
    },
    {
      title: 'Rubor suave bajo los cristales',
      instruction:
        'Difuminá rubor rosado durazno súper delicado con rayitas diagonales en la parte baja de cada lente y asomando suave en las mejillas.',
      tip: 'Bajar la intensidad del rubor deja que el dorado de los lentes brille primero.',
      action: 'color'
    },
    {
      title: 'Sombreado gris en la pared derecha',
      instruction:
        'Con gris cálido suave sombreá toda la pared derecha del cilindro detrás de la patilla para dar volumen 3D.',
      tip: 'Conservá bien blanca la frente y el área alrededor del puente.',
      action: 'color'
    },
    {
      title: 'Sombra suave sobre la mesa',
      instruction:
        'Pintá la elipse de sombra horizontal debajo del mentón en gris grafito difuminado para asentar firmemente la cabeza en la hoja.',
      tip: 'Oscurecé apenas la línea en contacto con la barbilla para dar peso real.',
      action: 'color'
    },
    {
      title: 'Acabado pastel y brillos limpios',
      instruction:
        'Completá las sombras tenues izquierda y del bisel alto, suavizando los contornos en marrón grafito cálido y revisando los destellos.',
      tip: '¡Genial, Oli! Tus lentes redondos pastel quedaron súper pro y adorables.',
      action: 'color'
    }
  ],
  strokes: []
};
