import type { DrawingLesson } from '../../types';

const ROBLOX_ACCESSORY_MATERIALS = [
  'Lápiz celeste o HB suave',
  'Lápiz 2B y goma blanca',
  'Microfibra o marcador negro fino',
  'Lápices o marcadores de colores'
];

const SLUG = 'accesorio-alas-hada-mariposa';

/** Lección B6f: Alas de Hada Mariposa (30 micro-pasos) */
export const B6F_LESSON: DrawingLesson = {
  id: `roblox-${SLUG}`,
  code: 'B6f',
  levelId: 'nivel-roblox-accesorios',
  order: 55,
  title: 'Alas de Hada Mariposa',
  subtitle: 'Alas Roblox translúcidas de mariposa en lila, rosa y celeste con broche corazón dorado y nervaduras finas',
  emoji: '🦋',
  category: 'roblox-accesorios',
  difficulty: 'Intermedio',
  durationMinutes: 22,
  materials: ROBLOX_ACCESSORY_MATERIALS,
  coverImage: `./images/dibujo/roblox/${SLUG}-paso-30.webp`,
  stepImages: Array.from({ length: 30 }, (_, i) => `./images/dibujo/roblox/${SLUG}-paso-${i + 1}.webp`),
  steps: [
    {
      title: 'Eje vertical y broche corazón central',
      instruction:
        'Con lápiz celeste suave trazá un eje punteado en el medio y ubicá cerca del centro una elipse chiquita donde se apoyará el broche corazón dorado.',
      tip: 'Dejá más aire hacia arriba y a la derecha porque el ala superior derecha se despliega amplia en 3/4.',
      action: 'suave'
    },
    {
      title: 'Óvalos de las dos alas superiores',
      instruction:
        'Desde el broche sacá dos elipses alargadas inclinadas hacia afuera y arriba: la izquierda más recogida por la perspectiva y la derecha mucho más abierta.',
      tip: 'La asimetría entre ambos lados ya transmite al toque el ángulo flotante de las alas.',
      action: 'suave'
    },
    {
      title: 'Óvalos de las dos alas inferiores',
      instruction:
        'Debajo de cada ala grande apoyá dos elipses más chicas inclinadas hacia abajo y afuera para reservar el espacio de las alas festoneadas con colitas.',
      tip: 'Asegurate de que las puntas bajas bajen por separado sin cruzar el eje central.',
      action: 'suave'
    },
    {
      title: 'Lazos curvos de las tiras traseras',
      instruction:
        'Trazá tres arcos livianos asomando por detrás del broche central para insinuar las cintas doradas que sujetarían las alas a la espalda del avatar.',
      tip: 'Dibujarlas suaves desde ahora te ayuda a respetar qué parte pasa por detrás de las membranas.',
      action: 'suave'
    },
    {
      title: 'Flujo radial de las venas superiores',
      instruction:
        'Desde el broche hacia las puntas de cada ala alta sacá una línea curva liviana que te marque la dirección elegante de las nervaduras internas.',
      tip: 'Las venas nunca van rectas: curvalas siguiendo el abanico suave del ala.',
      action: 'suave'
    },
    {
      title: 'Elipse punteada de sombra debajo',
      instruction:
        'Cerrá la estructura con una elipse horizontal suave bien centrada por debajo de las colitas largas para marcar la sombra flotante sobre la hoja.',
      tip: 'Separar bien la sombra de las puntas refuerza la sensación mágica de que están suspendidas.',
      action: 'suave'
    },
    {
      title: 'Broche corazón con marco biselado',
      instruction:
        'Con lápiz de grafito convertí la elipse central en un corazón simétrico acolchado, rodeándolo con un borde finísimo que simule el engarce metálico.',
      tip: 'Hacé el corazón bien prolijo porque actúa como punto focal donde convergen todas las alas.',
      action: 'normal'
    },
    {
      title: 'Cintas rizadas y arranque de nervaduras',
      instruction:
        'Bocetá las cintas enrolladas detrás del corazón, la colita curvada de abajo y el nacimiento de los tallos principales que salen de ambos costados.',
      tip: 'Marcá una rayita paralela adentro de cada cinta para distinguir el frente y el reverso.',
      action: 'normal'
    },
    {
      title: 'Punta y nervaduras del ala superior izquierda',
      instruction:
        'Definí el contorno curvo superior del ala izquierda y dividí su cara alta en celdas alargadas de mariposa rematadas con ventanitas cerca del borde.',
      tip: 'Afilá las celdas hacia el broche y redondeá las que tocan el margen externo.',
      action: 'normal'
    },
    {
      title: 'Borde bajo del ala superior izquierda',
      instruction:
        'Cerrá el arco redondeado inferior del ala izquierda, completando las venas suaves que regresan al corazón y el fino filete ornamental lila.',
      tip: 'Dejá un espacio aireado en el medio para que luego luzcan los brillos translúcidos.',
      action: 'normal'
    },
    {
      title: 'Punta amplia del ala superior derecha',
      instruction:
        'Extendé el lomo largo y elegante del ala superior derecha hacia arriba y afuera, dibujando la primera fila de venas y sus pequeñas gotitas de borde.',
      tip: 'Variar el tamaño de las celdas de borde vuelve el diseño orgánico y delicado.',
      action: 'normal'
    },
    {
      title: 'Abultamiento bajo del ala derecha alta',
      instruction:
        'Trazá la curva amplia inferior que retorna al broche dorado, cerrando la red de nervaduras internas y los reflejos suaves de la membrana.',
      tip: 'Verificá que la línea alta y baja se encuentren fluidas cerca del engarce.',
      action: 'normal'
    },
    {
      title: 'Festoneado del ala inferior izquierda',
      instruction:
        'Dibujá los bordes ondulados del ala baja izquierda dejando tres suaves lóbulos, junto con las venas delgadas que abren hacia el centro del dibujo.',
      tip: 'Ondular apenas los márgenes inferiores le aporta todo el aire fantástico de hada.',
      action: 'normal'
    },
    {
      title: 'Colita curva inferior izquierda',
      instruction:
        'Rematá la esquina más baja del ala izquierda con una gotita larga curvada suavemente hacia afuera y un par de celdas diminutas junto a la punta.',
      tip: 'Curvar el extremo hacia la izquierda compensa la diagonal de la punta superior.',
      action: 'normal'
    },
    {
      title: 'Cuerpo festoneado inferior derecho',
      instruction:
        'Bocetá el ala inferior derecha con sus ondulaciones laterales y el abanico de venas que se cruza delicadamente por delante de la cinta trasera.',
      tip: 'Al cruzar por delante, recordá suavizar la línea de la cinta para mostrar transparencia.',
      action: 'normal'
    },
    {
      title: 'Colita final derecha y ajuste de venas',
      instruction:
        'Cerrá la larga colita redondeada del ala inferior derecha, emparejá los dobleces de los bordes y revisá la simetría orgánica de las cuatro alas.',
      tip: 'Dejá listas las nervaduras con trazos livianos para variar grosores recién al entintar.',
      action: 'normal'
    },
    {
      title: 'Entintado del corazón y cintas centrales',
      instruction:
        'Con microfibra negra definí el corazón dorado con su doble borde, las cintas curvas traseras y los primeros haces de venas que salen del broche.',
      tip: 'Asegurate de dejar las cintas un poquito más delgadas que el marco del corazón.',
      action: 'firme'
    },
    {
      title: 'Entintado alto del ala izquierda',
      instruction:
        'Pasá en limpio el contorno superior del ala izquierda y las líneas largas internas respetando el doble filete suave de la punta lila.',
      tip: 'Usá pulso continuo al borde exterior y soltá presión en las divisiones finas de adentro.',
      action: 'firme'
    },
    {
      title: 'Entintado bajo del ala superior izquierda',
      instruction:
        'Cerrá el arco redondeado inferior de la misma ala y conectá las venas menores sin dejar que se empasten unas con otras cerca del engarce.',
      tip: 'Dejar un milímetro sin cerrar en algún cruce muy fino conserva la frescura translúcida.',
      action: 'firme'
    },
    {
      title: 'Entintado largo del ala superior derecha',
      instruction:
        'Repasá en un trazo elegante el borde alto y la punta amplia del ala derecha, agregando sus nervaduras curvas y las pequeñas celdas del borde.',
      tip: 'Girar la hoja te ayuda a lograr la curva amplia en un solo movimiento limpio.',
      action: 'firme'
    },
    {
      title: 'Entintado inferior del ala derecha alta',
      instruction:
        'Completá el contorno ondulado que vuelve desde la punta derecha hacia el broche central junto con el último abanico de venas internas.',
      tip: 'Mantené delicado el grosor de las curvas de adentro para resaltar la silueta externa.',
      action: 'firme'
    },
    {
      title: 'Entintado del ala inferior izquierda',
      instruction:
        'Entintá los lóbulos festoneados, las venitas en abanico y la larga colita redondeada del ala inferior izquierda con trazos suaves y parejos.',
      tip: 'Redondeá suavemente cada pequeña curva de la colita para evitar un borde filoso.',
      action: 'firme'
    },
    {
      title: 'Entintado final del ala inferior derecha',
      instruction:
        'Cerrá la tinta pasando en limpio el ala baja derecha, su borde ondulado, las venas finas y la colita inferior derecha hasta completar la mariposa.',
      tip: 'Revisá que no haya quedado ninguna punta de vena desconectada del borde principal.',
      action: 'firme'
    },
    {
      title: 'Borrado total de las elipses guía',
      instruction:
        'Con la goma blanca limpia retirás todas las guías celestes y restos de lápiz hasta que las alas luzcan livianas y nítidas en tinta pura.',
      tip: 'Al borrar con cuidado sobre tantas líneas finas evitás doblar la hoja o correr la tinta.',
      action: 'goma'
    },
    {
      title: 'Broche corazón en dorado champagne',
      instruction:
        'Pintá el corazón central y su marco biselado en amarillo champagne suave, reservando un destello crema sobre la panza superior izquierda.',
      tip: 'Un sombreado beige cálido abajo y a la derecha vuelve el metal inmediatamente tridimensional.',
      action: 'color'
    },
    {
      title: 'Cintas rizadas doradas por detrás',
      instruction:
        'Coloreá las cintas enrolladas detrás del broche en beige dorado pálido, atenuando las partes que quedan ocultas detrás de las alas translúcidas.',
      tip: 'Dejarlas más pálidas detrás de la membrana crea enseguida la ilusión de vidrio o tul.',
      action: 'color'
    },
    {
      title: 'Acuarela pastel en el ala alta izquierda',
      instruction:
        'Rellená los bordes del ala superior izquierda en lila pastel suave y fundí hacia el interior veladuras de rosa bebé y celeste cielo.',
      tip: 'Dejá manchitas circulares blancas en el centro para imitar el brillo nacarado de hada.',
      action: 'color'
    },
    {
      title: 'Degradé iridiscente en el ala alta derecha',
      instruction:
        'Aplicá el mismo juego mágico sobre el ala derecha: lila delicado en el borde festoneado, rosa empolvado en el medio y celeste suave cerca del broche.',
      tip: 'Superponé los lápices con presión muy liviana para que parezca un reflejo transparente.',
      action: 'color'
    },
    {
      title: 'Color lila y rosa en ala baja izquierda',
      instruction:
        'Pintá el ala inferior izquierda empezando con celeste agua junto al corazón, pasando por rosa suave y reforzando el lila en la colita curva.',
      tip: 'Sumar dos o tres puntitos blancos al final enciende el brillo de polvillo mágico.',
      action: 'color'
    },
    {
      title: 'Ala baja derecha, sombra y acabado mágico',
      instruction:
        'Completá el ala inferior derecha con la misma armonía pastel y pintá debajo la elipse suave de sombra para dejar las alas flotando terminadas.',
      tip: 'Mantené toda la paleta bien liviana para conservar el encanto translúcido del accesorio.',
      action: 'color'
    }
  ],
  strokes: []
};
