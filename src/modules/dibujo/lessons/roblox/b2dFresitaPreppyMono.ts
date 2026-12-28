import type { DrawingLesson } from '../../types';

const ROBLOX_AVATAR_MATERIALS = [
  'Lápiz celeste o HB suave',
  'Lápiz 2B y goma blanca',
  'Microfibra o marcador negro fino',
  'Lápices o marcadores de colores'
];

const SLUG = 'fresita-preppy-mono';

/** Lección B2d: Fresita Preppy con Moño (promovida desde B2-4 · 30 micro-pasos) */
export const B2D_LESSON: DrawingLesson = {
  id: 'roblox-fresita-preppy-mono',
  code: 'B2d',
  levelId: 'nivel-roblox-avatares',
  order: 14,
  title: 'Fresita Preppy con Moño',
  subtitle: 'Avatar colegial con trenzas castañas, hebillas de frutilla, cárdigan rosa, pollera escocesa y carterita corazón',
  emoji: '🍓',
  category: 'roblox-avatares',
  difficulty: 'Base',
  durationMinutes: 22,
  materials: ROBLOX_AVATAR_MATERIALS,
  coverImage: `./images/dibujo/roblox/${SLUG}-paso-30.webp`,
  stepImages: Array.from({ length: 30 }, (_, i) => `./images/dibujo/roblox/${SLUG}-paso-${i + 1}.webp`),
  steps: [
    {
      title: 'Óvalo de la cabeza y eje suave',
      instruction:
        'Con lápiz celeste trazá el eje vertical apenas volcado hacia la derecha y ubicá arriba un óvalo ancho redondeado para la carita chibi de la chica fresita.',
      tip: 'Dejá espacio libre a ambos costados para las dos trenzas largas y el brazo derecho levantado saludando.',
      action: 'suave'
    },
    {
      title: 'Cruz facial, ojos y línea de hombros',
      instruction:
        'Marcá la horizontal de los ojos a mitad de la cara, dos círculos amplios y separados, la guía de la boca abierta y una recta corta para los hombros.',
      tip: 'Ubicar ambos ojos grandes y ligeramente separados multiplica la expresión alegre del estilo preppy.',
      action: 'suave'
    },
    {
      title: 'Bloque del cárdigan, pollera y piso',
      instruction:
        'Planteá un trapecio recto para el saco tejido, abrí debajo un trapecio acampanado para la pollera escocesa y trazá el óvalo horizontal del suelo abajo.',
      tip: 'Dejá que la línea de la pollera vuele un poquito hacia ambos costados para lograr la caída de tablas.',
      action: 'suave'
    },
    {
      title: 'Brazo saludando y mano C abajo',
      instruction:
        'Sacá el brazo izquierdo hacia abajo con una C abierta en la mano y flexioná el brazo derecho hacia arriba saludando con otra mano C orientada hacia la izquierda.',
      tip: 'Pensar las manos C como pequeñas herraduras simplifica enseguida el saludo clásico de Roblox.',
      action: 'suave'
    },
    {
      title: 'Piernas en paso y zapatillas anchas',
      instruction:
        'Bajá las dos piernas bloqueadas con la izquierda adelantada en un paso alegre y la derecha firme atrás, cerrando cada una con un rectángulo redondeado para las zapatillas.',
      tip: 'Adelantar apenas el pie izquierdo le da dinamismo a toda la postura sin perder estabilidad.',
      action: 'suave'
    },
    {
      title: 'Arco del pelo, trenzas, moño y bolso',
      instruction:
        'Envolvé la cabeza con el arco de la melena, sacá dos cilindros cortos sobre los hombros para las trenzas, el moño arriba a la derecha y la diagonal de la bandolera corazón.',
      tip: 'Anotar ya la correa cruzada sobre el pecho evita que después tapes las frutillas del cárdigan.',
      action: 'suave'
    },
    {
      title: 'Mejillas tiernas y ojos castaños grandes',
      instruction:
        'Con grafito definí el contorno mullido de las mejillas y dibujá los dos ojos bien abiertos con pestañas gruesas arriba, iris redondos y doble circulito de luz.',
      tip: 'Colocar el reflejo grande arriba a la izquierda en ambos ojos unifica el brillo de la mirada.',
      action: 'normal'
    },
    {
      title: 'Cejas suaves, rubor y sonrisa abierta',
      instruction:
        'Agregá dos cejas finas apenas arqueadas, rayitas cortas de rubor debajo de cada ojo y una boca abierta en forma de D con la lengüita curva adentro.',
      tip: 'Una sonrisa abierta en D transmite al toque energía colegial y simpática.',
      action: 'normal'
    },
    {
      title: 'Flequillo tupido con puntas suaves',
      instruction:
        'Bajá mechones del flequillo sobre la frente abriendo pequeñas separaciones entre las cejas, con curvas blanditas que acompañan la forma redonda de la cabeza.',
      tip: 'Evitá que todos los mechones terminen iguales: mezclá curvas finas y anchas para un look natural.',
      action: 'normal'
    },
    {
      title: 'Melena lateral y dos trenzas frontales',
      instruction:
        'Trazá el volumen ondulado a ambos lados de la cara y armá cada trenza entrelazando gajos en diagonal hasta las gomitas y las puntitas sueltas sobre el pecho.',
      tip: 'Hacer tres o cuatro cruces limpios en cada trenza ya da todo el efecto tejido sin recargar.',
      action: 'normal'
    },
    {
      title: 'Moño rosa arriba y broches de frutilla',
      instruction:
        'Dibujá el moño de cinta apoyado arriba a la derecha de la cabeza y ubicá los dos broches de frutilla con hojitas verdes y semillitas chiquitas a cada lado del flequillo.',
      tip: 'Incliná apenas los broches acompañando la curvatura de la cabeza para que se vean sujetos al pelo.',
      action: 'normal'
    },
    {
      title: 'Mangas tejidas y manos C de Roblox',
      instruction:
        'Definí los bordes sueltos de las dos mangas con sus puños acanalados y contorneá ambas manos C con sus curvas suaves y el espesor lateral interior.',
      tip: 'Agregar una rayita interior en la abertura de la mano C le da al toque el volumen tridimensional.',
      action: 'normal'
    },
    {
      title: 'Camisa con moño, cárdigan y frutillas',
      instruction:
        'Bocetá el cuello blanco de la camisa, sus botones chiquitos y el moño rosa al centro, luego el cárdigan abierto con relieves de trenza tejida y cuatro frutillas bordadas.',
      tip: 'Repartí dos frutillas en cada frente del cárdigan dejando el medio libre para los botones y la correa.',
      action: 'normal'
    },
    {
      title: 'Bandolera de corazón y pollera escocesa',
      instruction:
        'Trazá la correa diagonal que baja hacia la carterita en forma de corazón con su broche chiquito en la cadera derecha, y dividí la pollera en tablas con guías para el cuadriculado.',
      tip: 'Las líneas horizontales del cuadriculado se curvan un poquito acompañando el borde inferior de la pollera.',
      action: 'normal'
    },
    {
      title: 'Piernas sólidas y medias con volado',
      instruction:
        'Completá el contorno recto de las dos piernas Roblox marcando la arista vertical suave del muslo y sumá en ambos tobillos las medias blancas con borde de puntilla ondulada.',
      tip: 'Las ondas chiquitas arriba de las medias hacen juego perfecto con el estilo preppy.',
      action: 'normal'
    },
    {
      title: 'Zapatillas con moño y elipse del piso',
      instruction:
        'Dibujá las zapatillas anchas con puntera redonda, suela gruesa, lazos atados en moño y lengüeta visible, cerrando abajo con la guía de sombra horizontal.',
      tip: 'Observá cómo la zapatilla izquierda se muestra casi de costado mientras la derecha apunta más al frente.',
      action: 'normal'
    },
    {
      title: 'Entintado de ojos, cejas y sonrisa D',
      instruction:
        'Con microfibra negra pasá en limpio las pestañas, los iris, los brillos, las cejas finitas, la boca abierta y la línea curva de la cara.',
      tip: 'Dejá secar la tinta del labio inferior antes de seguir con las trenzas que caen por los costados.',
      action: 'firme'
    },
    {
      title: 'Entintado del flequillo y ambas trenzas',
      instruction:
        'Repasá en limpio el flequillo, el contorno lateral del pelo y los eslabones entrelazados de las dos trenzas hasta las puntas sueltas bajo las gomitas.',
      tip: 'Un trazo suave en los gajos internos de la trenza evita que el pelo se vea demasiado pesado.',
      action: 'firme'
    },
    {
      title: 'Entintado de moño y broches de frutilla',
      instruction:
        'Entintá el moño superior con sus pliegues de tela y los dos broches de frutilla marcando bien el contorno redondeado, el cabo de hojas y la pinza chiquita.',
      tip: 'No hace falta entintar cada semillita con negro: reservarlas para el color queda mucho más tierno.',
      action: 'firme'
    },
    {
      title: 'Entintado de mangas y manos C',
      instruction:
        'Remarcá las mangas del cárdigan con sus puños acanalados y contorneá firmemente las dos manos C cuidando el espesor de la abertura.',
      tip: 'Las líneas cortas en el puño sugieren tejido grueso sin llenar la manga de tinta.',
      action: 'firme'
    },
    {
      title: 'Entintado de camisa, cárdigan y correa',
      instruction:
        'Pasá en limpio el cuello de la camisa, el moño rosa del pecho, las vistas y botones del cárdigan, la correa diagonal y la carterita en forma de corazón.',
      tip: 'Frená la línea del cárdigan justo donde cruza la correa del bolso para mantener la lectura bien limpia.',
      action: 'firme'
    },
    {
      title: 'Entintado de tablas de la pollera',
      instruction:
        'Definí el borde de cintura, el abanico de tablas de la pollera y el borde inferior escalonado, dejando libres los interiores para pintar el cuadriculado.',
      tip: 'Dejar las líneas escocesas para el lápiz de color hace que la pollera quede delicada y realista.',
      action: 'firme'
    },
    {
      title: 'Entintado de piernas, medias y zapatillas',
      instruction:
        'Entintá las piernas rectas, las puntillas onduladas de ambas medias y los contornos completos de las zapatillas con sus suelas y moñitos de cordones.',
      tip: 'Trazá primero los cordones en moño y después la lengüeta de atrás para evitar líneas cruzadas.',
      action: 'firme'
    },
    {
      title: 'Limpieza de las líneas guía celestes',
      instruction:
        'Con la goma blanca borrá suavemente todas las guías celestes y restos de lápiz hasta dejar el entintado impecable sobre el papel crema.',
      tip: 'Pasá la goma en una sola dirección sobre la pollera y el cárdigan para no levantar pelusa en la hoja.',
      action: 'goma'
    },
    {
      title: 'Piel durazno, rubor y ojos castaños',
      instruction:
        'Pintá la piel clara de cara, manos y piernas, sumá rayitas de rubor rosado, rellená el interior coral de la boca y coloreá los iris en marrón castaño cálido.',
      tip: 'Dejá el fondo de los ojos y los brillos superiores blancos para encender enseguida la sonrisa.',
      action: 'color'
    },
    {
      title: 'Melena y trenzas castaño miel',
      instruction:
        'Rellená el flequillo, los costados y ambas trenzas en castaño miel cálido, sumando sombras caramelo bajo las puntas y una banda más clarita atravesando la copa.',
      tip: 'Esa franja clara curva sobre la cabeza simula el brillo natural del pelo sedoso.',
      action: 'color'
    },
    {
      title: 'Moño rosa y frutillas rojas',
      instruction:
        'Coloreá el moño superior y el del cuello en rosa pastel, pintá los broches y las frutillas del cárdigan en rojo brillante con hojitas verdes y puntos amarillos.',
      tip: 'Un reflejito claro arriba a la izquierda de cada frutilla las hace ver frescas y jugosas.',
      action: 'color'
    },
    {
      title: 'Cárdigan rosa y bandolera corazón',
      instruction:
        'Pintá el cárdigan en rosa chicle suave marcando trenzas y sombras en rosa más intenso, dejá la camisa blanca y rellená la correa y la carterita en rojo frambuesa.',
      tip: 'Sombrear suavemente bajo los bordes de la solapa del corazón le da volumen real a la carterita.',
      action: 'color'
    },
    {
      title: 'Pollera escocesa, medias y zapatillas',
      instruction:
        'Armá el estampado escocés cruzando rayas rosa pastel, frambuesa y líneas blancas sobre la pollera, dejá las medias blancas y pintá las suelas y lazos en rosa suave.',
      tip: 'Usá regla o pulso firme para las franjas diagonales de las tablas y se verá super prolijo.',
      action: 'color'
    },
    {
      title: 'Sombra en el piso y acabado final',
      instruction:
        'Rellená el óvalo del suelo con sombra gris cálida debajo de las dos zapatillas y repasá los brillos de los ojos y las semillitas de las frutillas.',
      tip: 'La sombra suave conecta el paso caminando con el papel y cierra la escena colegial.',
      action: 'color'
    }
  ],
  strokes: []
};
