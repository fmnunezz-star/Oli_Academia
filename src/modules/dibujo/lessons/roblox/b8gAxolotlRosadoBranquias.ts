import type { DrawingLesson } from '../../types';

const ROBLOX_PET_MATERIALS = [
  'Lápiz celeste o HB suave',
  'Lápiz 2B y goma blanca',
  'Microfibra o marcador negro fino',
  'Lápices o marcadores de colores'
];

const SLUG = 'mascota-axolotl-rosado-branquias';

/** Lección B8g: Axolotl Rosado Brillante (30 micro-pasos) */
export const B8G_LESSON: DrawingLesson = {
  id: 'roblox-mascota-axolotl-rosado-branquias',
  code: 'B8g',
  levelId: 'nivel-roblox-mascotas',
  order: 76,
  title: 'Axolotl Rosado Brillante',
  subtitle: 'Axolotl blocky rosado con tres branquias plumosas por lado, collar de perla y burbujas tornasol',
  emoji: '🫧',
  category: 'roblox-mascotas',
  difficulty: 'Intermedio',
  durationMinutes: 22,
  materials: ROBLOX_PET_MATERIALS,
  coverImage: `./images/dibujo/roblox/${SLUG}-paso-30.webp`,
  stepImages: Array.from({ length: 30 }, (_, i) => `./images/dibujo/roblox/${SLUG}-paso-${i + 1}.webp`),
  steps: [
    {
      title: 'Cabeza cubo ancha del axolotl',
      instruction:
        'En el centro superior trazá con lápiz celeste un bloque ancho con esquinas bien redondeadas para formar la simpática cabeza cúbica del axolotl.',
      tip: 'Dejá bastante margen a izquierda y derecha para las tres branquias abiertas.',
      action: 'suave'
    },
    {
      title: 'Ejes del rostro mirando a la derecha',
      instruction:
        'Bajá el eje vertical apenas corrido a la derecha por la vista 3/4, cruzalo con la línea ocular y marcá dos círculos redondos bien separados entre sí.',
      tip: 'En los axolotl los ojos separados le dan enseguida una carita serena y cómica.',
      action: 'suave'
    },
    {
      title: 'Guías radiales de las seis branquias',
      instruction:
        'Sacá tres cápsulas finas en abanico desde el costado izquierdo del cubo y tres cápsulas un poquito más cortas en perspectiva desde el costado derecho.',
      tip: 'Orientá las de arriba hacia el cielo, las del medio hacia los costados y las bajas apenas inclinadas.',
      action: 'suave'
    },
    {
      title: 'Collar, perla y cuerpo regordete',
      instruction:
        'Trazá la banda del collar con un circulito centrado para la perla y dibujá debajo un óvalo horizontal gordito para el torso sentado del axolotl.',
      tip: 'Mantené el torso un poco más angosto que la cabeza ancha para enfatizar el estilo chibi.',
      action: 'suave'
    },
    {
      title: 'Patitas cortas y patas traseras abiertas',
      instruction:
        'Bajá dos cápsulas chiquitas para las patas frontales y sumá dos óvalos inclinados hacia afuera a los lados para las patitas traseras sentadas.',
      tip: 'Apoyar las plantas abiertas hacia el frente resalta la pose tierna y estable.',
      action: 'suave'
    },
    {
      title: 'Cola con aleta, burbujas y sombra',
      instruction:
        'Trazá a la izquierda la silueta ondeante de la cola terminada en punta suave, agregá dos circulitos arriba para las burbujas y la elipse de sombra.',
      tip: 'Ubicá las burbujitas bien cerca de la branquia superior derecha para equilibrar la cola.',
      action: 'suave'
    },
    {
      title: 'Ojos brillantes bien separados',
      instruction:
        'Con lápiz 2B suave definí los dos ojos ovalados, reforzá suavemente el borde superior y reservá sus destellos luminosos en forma de estrellita y punto.',
      tip: 'Dejá el ojo derecho un poquito más angosto para acompañar el giro de la cara.',
      action: 'normal'
    },
    {
      title: 'Sonrisa amplia y dulce',
      instruction:
        'Dibujá justo entre ambos ojos una sonrisa curva limpia, amplia y tranquila sin nariz marcada para respetar la carita lisa del axolotl.',
      tip: 'Una sola línea fluida y suave ya transmite toda su ternura.',
      action: 'normal'
    },
    {
      title: 'Contorno redondeado del bloque 3/4',
      instruction:
        'Suavizá los bordes del cubo frontal, sugerí el plano superior ligeramente brillante y cerrá la curva de los cachetes hasta el collar.',
      tip: 'Frená apenas las líneas laterales en las zonas donde brotan las branquias.',
      action: 'normal'
    },
    {
      title: 'Tres branquias plumosas izquierdas',
      instruction:
        'Sobre las tres cápsulas izquierdas dibujá los tallos lisos redondeados y rodealos con pequeños flecos plumosos curvos tipo hojitas muy apretadas.',
      tip: 'Orientá los pelitos en ángulo diagonal hacia la punta de cada branquia.',
      action: 'normal'
    },
    {
      title: 'Tres branquias derechas en perspectiva',
      instruction:
        'Completá las tres branquias del costado derecho con la misma textura plumosa pero algo más cortas y vistas más de frente por el giro de la cabeza.',
      tip: 'Alterná levemente el tamaño de las hojitas para evitar un borde rígido.',
      action: 'normal'
    },
    {
      title: 'Burbujitas, collar aqua y dije de perla',
      instruction:
        'Redondeá las tres burbujas flotantes arriba a la derecha con sus brillitos mínimos, y debajo del mentón trazá la cinta curva del collar con el arito y la perla redonda.',
      tip: 'Una burbuja grande, una mediana y una chiquita arman un grupo natural mientras la perla centra el pecho.',
      action: 'normal'
    },
    {
      title: 'Costado izquierdo y pata trasera abierta',
      instruction:
        'Bajá la curva blanda del costado del cuerpo desde el collar y dibujá la patita trasera izquierda inclinada hacia adelante mostrando sus tres deditos redondos.',
      tip: 'Frená un poquito la curva del muslo para que la planta quede bien apoyada.',
      action: 'normal'
    },
    {
      title: 'Panza clarita y patas delanteras',
      instruction:
        'Trazá la curva ovalada del vientre y las dos patitas frontales cortitas apoyadas firmes una al lado de la otra debajo del dije de perla.',
      tip: 'Cuidá que las dos patitas frontales queden al mismo nivel sobre la sombra del suelo.',
      action: 'normal'
    },
    {
      title: 'Costado derecho y patita trasera',
      instruction:
        'Completá el contorno derecho del torso y dibujá la patita trasera derecha abierta hacia afuera con sus tres dedos en gotita.',
      tip: 'Incliná esa patita en espejo con la izquierda para equilibrar la pose sentada.',
      action: 'normal'
    },
    {
      title: 'Cola curva con cresta translúcida',
      instruction:
        'Completá la cola saliendo hacia la izquierda con punta levantada, distinguí el eje muscular central y rodealo con la aleta ondulada superior e inferior.',
      tip: 'Sumá tres o cuatro líneas muy livianas dentro de la aleta para sugerir movimiento.',
      action: 'normal'
    },
    {
      title: 'Entintado de ojos y sonrisa',
      instruction:
        'Con microfibra negra pasá en limpio los dos ojos oscuros respetando las chispas blancas y trazá de una sola pasada firme la sonrisa ancha.',
      tip: 'Si girás apenas el papel, la curva de la boca te sale mucho más pareja.',
      action: 'firme'
    },
    {
      title: 'Entintado del bloque cúbico',
      instruction:
        'Delineá el perímetro externo redondeado de la cabeza sin apretar fuerte en las aristas internas del cubo para mantener el aspecto suave.',
      tip: 'Frená la tinta en el nacimiento de cada tallo de branquia para lograr una unión limpia.',
      action: 'firme'
    },
    {
      title: 'Entintado de branquias izquierdas',
      instruction:
        'Repasá con pulso paciente las tres branquias plumosas de la izquierda, afinando el trazo hacia la punta de cada pequeño fleco.',
      tip: 'No hace falta cerrar con tinta dura el tallo interior: con unas curvitas basta.',
      action: 'firme'
    },
    {
      title: 'Entintado de branquias derechas y burbujas',
      instruction:
        'Pasá en limpio las tres branquias derechas en perspectiva y contorneá apenas las tres burbujitas flotantes con la línea más finita posible.',
      tip: 'Las burbujas entintadas ultra suaves parecen realmente translúcidas.',
      action: 'firme'
    },
    {
      title: 'Entintado del collar y perla',
      instruction:
        'Entintá la cinta del collar alrededor del cuello, el arito chiquito y la esfera limpia de la perla cuidando su contorno circular.',
      tip: 'No cierres con tinta el brillo ovalado de la perla: reservalo para el color.',
      action: 'firme'
    },
    {
      title: 'Entintado de torso y las cuatro patitas',
      instruction:
        'Remarcá las curvas suaves del cuerpo, la silueta de las dos patas delanteras y ambas patitas traseras con sus tres deditos redondeados.',
      tip: 'Usá trazos bien limpios dejando abierta la línea superior de la pancita.',
      action: 'firme'
    },
    {
      title: 'Entintado de cola y aleta ondulada',
      instruction:
        'Delineá la cola curva, la aleta superior e inferior con sus leves ondulaciones y apenas unas líneas finas adentro para sugerir su transparencia.',
      tip: 'Respetá la punta fina levantada para que la cola luzca grácil.',
      action: 'firme'
    },
    {
      title: 'Borrado completo de líneas guía',
      instruction:
        'Esperá a que la microfibra esté seca y borrá con goma blanca todas las guías celestes y restos de lápiz cuidando los bordes de las burbujas.',
      tip: 'Pasá la goma suavemente desde el centro hacia afuera entre cada branquia.',
      action: 'goma'
    },
    {
      title: 'Cabecita rosa pastel, ojos y rubor',
      instruction:
        'Pintá toda la cabeza en rosa bebé muy suave dejando un reflejo claro en la frente superior, rellená los ojos en espresso con chispas blancas y difuminá rubor cálido.',
      tip: 'Un brillo ovalado blanco arriba a la derecha le da textura brillante al cubo.',
      action: 'color'
    },
    {
      title: 'Branquias en degradado frambuesa',
      instruction:
        'Coloreá las seis branquias con rosa bebé en los tallos y un degradado rosa frambuesa pastel más intenso hacia los flecos externos.',
      tip: 'El cambio sutil de tono destaca enseguida las branquias frente a la carita clara.',
      action: 'color'
    },
    {
      title: 'Burbujitas con reflejos tornasol',
      instruction:
        'Sombreá muy delicado en celeste, lavanda y rosita mínimo en los bordes internos de las tres burbujas dejando el centro casi blanco.',
      tip: 'Usar apenas un toque de color pastel imita perfecto la luz arcoíris del jabón.',
      action: 'color'
    },
    {
      title: 'Collar aqua y perla iridiscente',
      instruction:
        'Rellená la banda del collar en celeste menta suave y dale a la perla un matiz nacarado en gris lavanda y menta dejando el centro luminoso.',
      tip: 'El contraste frío del collar aqua hace brillar muchísimo el rosado del cuerpo.',
      action: 'color'
    },
    {
      title: 'Cuerpo rosado y pancita crema',
      instruction:
        'Pintá las cuatro patitas y costados del cuerpo en rosa pastel con sombra leve bajo la barbilla, y dejá el óvalo del vientre en tono crema rosado muy clarito.',
      tip: 'Intensificá apenas la planta de las patitas traseras para mostrar su curvatura.',
      action: 'color'
    },
    {
      title: 'Cola con aleta y sombra del piso',
      instruction:
        'Coloreá el centro de la cola en rosa pastel dejando la aleta translúcida casi crema con borde rosita suave, y terminá con la elipse gris del suelo.',
      tip: 'Chequeá que las tres burbujas y el brillo de la perla resalten nítidos.',
      action: 'color'
    }
  ],
  strokes: []
};
