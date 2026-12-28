import type { DrawingLesson } from '../../types';

const ROBLOX_FACE_MATERIALS = [
  'Lápiz celeste o HB suave',
  'Lápiz 2B y goma blanca',
  'Microfibra o marcador negro fino',
  'Lápices o marcadores de colores'
];

const SLUG = 'cara-sonrisa-brillante';

/** Lección B3a: Sonrisa Brillante (promovida desde B3-1 · 30 micro-pasos) */
export const B3A_LESSON: DrawingLesson = {
  id: 'roblox-cara-sonrisa-brillante',
  code: 'B3a',
  levelId: 'nivel-roblox-caras',
  order: 21,
  title: 'Sonrisa Brillante',
  subtitle: 'Cabeza cilíndrica Roblox en giro suave con ojos celestes llenos de estrellitas y pecas tiernas',
  emoji: '😊',
  category: 'roblox-caras',
  difficulty: 'Base',
  durationMinutes: 18,
  materials: ROBLOX_FACE_MATERIALS,
  coverImage: `./images/dibujo/roblox/${SLUG}-paso-30.webp`,
  stepImages: Array.from({ length: 30 }, (_, i) => `./images/dibujo/roblox/${SLUG}-paso-${i + 1}.webp`),
  steps: [
    {
      title: 'Cilindro base de la cabeza',
      instruction:
        'Con lápiz celeste bien liviano trazá la silueta redondeada del cilindro Roblox, con lados casi verticales y esquinas bien curvas arriba y abajo.',
      tip: 'No aprietes el lápiz: pensá en un malvavisco gordito apoyado en el centro de la hoja.',
      action: 'suave'
    },
    {
      title: 'Óvalo superior y arco de la base',
      instruction:
        'Arriba dibujá el óvalo aplastado del bisel superior y abajo sumá un arco punteado curvo para sentir el volumen 3D completo del cilindro.',
      tip: 'Esa elipse invisible abajo te ayuda a ubicar la cabeza como un objeto con cuerpo real.',
      action: 'suave'
    },
    {
      title: 'Eje en 3/4 y línea de ojos',
      instruction:
        'Trazá la línea vertical punteada corrida apenitas hacia la izquierda y cruzala con la horizontal curva casi a la mitad para ubicar la mirada.',
      tip: 'Correr el eje un poquito a la izquierda hace que la cabecita parezca girar suavemente.',
      action: 'suave'
    },
    {
      title: 'Línea de cejas y óvalos de ojos',
      instruction:
        'Marcá una línea guía punteada arriba para las cejas y apoyá dos óvalos sobre la línea media: el izquierdo apenas más angosto que el derecho.',
      tip: 'Dejá casi el ancho de un ojo libre en el centro para que la mirada quede dulce y equilibrada.',
      action: 'suave'
    },
    {
      title: 'Guías de cejas y naricita',
      instruction:
        'Sobre la franja alta trazá ambos arcos suaves de las cejas y sumá una marquita curva diminuta sobre el eje para ubicar la nariz.',
      tip: 'Despejar bien la frente le aporta frescura y mucha alegría a la sonrisa.',
      action: 'suave'
    },
    {
      title: 'Sonrisa y óvalos del rubor',
      instruction:
        'Completá el mapa celeste dibujando el arco dulce de la sonrisa y dos óvalos punteados bajo los ojos para ubicar el rubor y las pecas.',
      tip: '¡Bárbaro, Oli! Ya tenés toda la estructura cilíndrica lista para empezar el boceto a lápiz.',
      action: 'suave'
    },
    {
      title: 'Parte alta del contorno cilíndrico',
      instruction:
        'Con lápiz 2B definí la curva superior y los hombros altos del cilindro apoyándote con soltura en tu guía celeste.',
      tip: 'Usá un movimiento continuo de muñeca para que la coronilla quede bien redondeada.',
      action: 'normal'
    },
    {
      title: 'Costado izquierdo y base izquierda',
      instruction:
        'Bajá el contorno izquierdo del cilindro y girá suavemente por la curva baja del mentón hasta llegar a la mitad de la cara.',
      tip: 'Mantené el trazo liviano y parejo para empalmar fácil con el otro lado.',
      action: 'normal'
    },
    {
      title: 'Costado derecho y cierre inferior',
      instruction:
        'Definí la pared derecha del cilindro y uní la curva inferior del mentón cerrando por completo la silueta exterior.',
      tip: 'Fijate que las dos esquinas inferiores se sientan blandas y bien equilibradas.',
      action: 'normal'
    },
    {
      title: 'Ceja izquierda arqueada',
      instruction:
        'Bocetá la ceja izquierda con una curva suave apenas más gruesa hacia el centro y más cortita por el leve giro 3/4.',
      tip: 'Respetá la guía celeste para que no quede demasiado pegada al ojo.',
      action: 'normal'
    },
    {
      title: 'Ceja derecha simétrica',
      instruction:
        'Dibujá la ceja derecha un poquito más larga acompañando el ancho del lado cercano y afinando la punta hacia afuera.',
      tip: 'Compará ambos inicios sobre el eje central para lograr una expresión pareja.',
      action: 'normal'
    },
    {
      title: 'Parte superior del ojo izquierdo',
      instruction:
        'Trazá el pliegue suave, la pestaña superior gruesa con su colita externa y la mitad alta del iris izquierdo.',
      tip: 'Curvá bien el arco superior para darle ese aire tierno de avatar anime.',
      action: 'normal'
    },
    {
      title: 'Base del iris y pestañas izquierdas',
      instruction:
        'Completá el ojo izquierdo cerrando la mitad baja del iris, las estrellitas de brillo reservadas y las pestañitas cortas de abajo.',
      tip: 'Dejá bastante espacio blanco en los destellos para que resalte el celeste después.',
      action: 'normal'
    },
    {
      title: 'Parte superior del ojo derecho',
      instruction:
        'Bocetá el ojo derecho un poquito más amplio con su pliegue, la pestaña alada superior y la parte alta del iris.',
      tip: 'Comprobá que ambas pestañas superiores alcancen la misma altura.',
      action: 'normal'
    },
    {
      title: 'Base del iris y pestañas derechas',
      instruction:
        'Cerrá la mitad inferior del iris derecho con sus brillitos alineados hacia arriba a la izquierda y las marquitas delicadas abajo.',
      tip: 'Alinear los brillos en la misma dirección hace que la mirada cobre vida.',
      action: 'normal'
    },
    {
      title: 'Naricita, sonrisa y cierre del boceto',
      instruction:
        'Terminá el boceto en grafito sumando la pequeña sombra de la nariz, la sonrisa dulce con comisuras levantadas y los detalles finales.',
      tip: 'Agregá una marquita muy tenue bajo la boca para insinuar el labio inferior.',
      action: 'normal'
    },
    {
      title: 'Tinta en la curva superior',
      instruction:
        'Con microfibra repasá firme el arco superior del cilindro y las esquinas altas siguiendo limpio tu boceto en grafito.',
      tip: 'Girar un poquito la hoja te ayuda a sacar una curva larga sin temblores.',
      action: 'firme'
    },
    {
      title: 'Tinta en ambos costados laterales',
      instruction:
        'Entintá las dos paredes verticales y curvas de la cabeza Roblox hasta acercarte a la zona baja de las mejillas.',
      tip: 'Conservá el mismo grosor de línea en los dos bordes para que se vea prolija.',
      action: 'firme'
    },
    {
      title: 'Tinta en la curva del mentón',
      instruction:
        'Cerrá el contorno exterior repasando con pulso seguro toda la base redondeada de la barbilla de lado a lado.',
      tip: 'Evitá frenar en el medio de la curva para que no queden puntitas ni quiebres.',
      action: 'firme'
    },
    {
      title: 'Tinta en ambas cejas',
      instruction:
        'Pasá a tinta limpia las dos cejas arqueadas engrosando apenas la parte interna y afinando suavemente las puntas exteriores.',
      tip: 'Un solo trazo curvo por ceja logra un acabado mucho más natural.',
      action: 'firme'
    },
    {
      title: 'Tinta firme en el ojo izquierdo',
      instruction:
        'Delineá por completo el ojo izquierdo: pestaña superior gruesa, colita externa, pliegue, iris, pupila, estrellitas y pestañitas de abajo.',
      tip: 'Mantené las líneas de los brillos bien finitas para que no ensucien la luz blanca.',
      action: 'firme'
    },
    {
      title: 'Tinta firme en el ojo derecho',
      instruction:
        'Entintá completo el ojo derecho copiando el grosor limpio de la pestaña alada, el contorno del iris y sus chispitas internas.',
      tip: 'Chequeá que las dos pupilas miren derechito al mismo punto.',
      action: 'firme'
    },
    {
      title: 'Tinta en nariz, sonrisa y ajustes',
      instruction:
        'Cerrá el entintado marcando la rayita curva de la nariz, la sonrisa feliz de lado a lado y cualquier detallito final del borde.',
      tip: 'Esperá unos segundos a que seque bien la tinta antes de acercar la goma.',
      action: 'firme'
    },
    {
      title: 'Borrado de guías celestes',
      instruction:
        'Pasá la goma blanca suave en una sola dirección para quitar todas las líneas celestes y restos de lápiz, dejando la carita impecable sobre papel crema.',
      tip: '¡Mirá qué prolija queda la cabeza cilíndrica cuando solo brilla la tinta!',
      action: 'goma'
    },
    {
      title: 'Ojo izquierdo en celeste cielo',
      instruction:
        'Pintá el iris izquierdo en degradé de azul marino profundo arriba hacia celeste luminoso abajo, dejando en blanco el óvalo y las estrellitas.',
      tip: 'Respetar esos destellos sin pintar hace que el ojo brille como un cristal.',
      action: 'color'
    },
    {
      title: 'Ojo derecho en celeste cielo',
      instruction:
        'Coloreá el iris derecho con el mismo degradé azul marino hacia celeste cielo y rellená su pupila oscura cuidando las estrellitas.',
      tip: 'Fundí bien los dos tonos azules al centro para lograr un acabado suave.',
      action: 'color'
    },
    {
      title: 'Rubor durazno en ambas mejillas',
      instruction:
        'Difuminá un rubor durazno rosado suave en los dos cachetes con rayitas diagonales cálidas y dos puntitos blancos de frescura.',
      tip: 'Usá trazos livianos y circulares para que los bordes se pierdan sin líneas duras.',
      action: 'color'
    },
    {
      title: 'Pecas suaves y sombra labial',
      instruction:
        'Repartí delicadas pequitas naranjita suave cruzando el puente de la nariz y sumá un toque rosado tenue debajo de la sonrisa.',
      tip: 'Alterná tamaños y espacios en las pecas para que se vean tiernas y reales.',
      action: 'color'
    },
    {
      title: 'Sombreado gris en la pared derecha',
      instruction:
        'Sombreá la pared lateral derecha del cilindro con lápiz gris cálido en trazos curvos suaves, apretando apenas más hacia el borde exterior.',
      tip: 'Dejar el centro de la frente blanquito dispara el volumen 3D al instante.',
      action: 'color'
    },
    {
      title: 'Bisel superior, base y acabado final',
      instruction:
        'Extendé una sombra tenue por el óvalo superior, la curva inferior del mentón y el borde izquierdo, suavizando las líneas en marrón grafito cálido.',
      tip: '¡Genial, Oli! Esta sonrisa brillante ya parece salida de un avatar súper pro de Roblox.',
      action: 'color'
    }
  ],
  strokes: []
};
