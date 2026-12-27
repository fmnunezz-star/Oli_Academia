import type { DrawingLesson } from '../../types';

const ANIME_MATERIALS = [
  'Lápiz celeste o HB suave',
  'Lápiz 2B y goma blanca',
  'Microfibra o marcador negro fino',
  'Lápices o marcadores de colores'
];

const SLUG = 'saludando-paraguas';

/** Lección A4f: Saludando con Paraguas (promovida desde A4-2 · 30 micro-pasos) */
export const A4F_LESSON: DrawingLesson = {
  id: 'anime-saludando-paraguas',
  code: 'A4f',
  levelId: 'nivel-anime-cuerpo',
  order: 60,
  title: 'Saludando con Paraguas',
  subtitle: 'Pose de pie sosteniendo un paraguas celeste con botas de lluvia',
  emoji: '☂️',
  category: 'anime-cuerpo',
  difficulty: 'Intermedio',
  durationMinutes: 24,
  materials: ANIME_MATERIALS,
  coverImage: `./images/dibujo/anime/${SLUG}-paso-30.webp`,
  stepImages: Array.from({ length: 30 }, (_, i) => `./images/dibujo/anime/${SLUG}-paso-${i + 1}.webp`),
  steps: [
    // --- FASE 1: Guías suaves (1..6) ---
    {
      title: 'Círculo de la cabeza y ejes',
      instruction:
        'Con lápiz celeste suave trazá un círculo en la zona alta del centro, el eje vertical hasta el piso, la línea horizontal de ojos y una base en el suelo.',
      tip: 'No aprietes el lápiz: dejá bastante aire arriba del círculo porque ahí va a ir la copa abierta del paraguas.',
      action: 'suave'
    },
    {
      title: 'Trapecio del piloto y short',
      instruction:
        'Bajá dos rayitas cortas para el cuello y armá un trapecio en forma de A para el piloto impermeable, sumando una banda abajo para el short.',
      tip: 'Hacé la base del piloto bastante más ancha que los hombros para que caiga con volumen tierno de día de lluvia.',
      action: 'suave'
    },
    {
      title: 'Esqueleto de brazos, piernas y botas',
      instruction:
        'Trazá las líneas guía y bolitas articulares: el brazo izquierdo doblado agarrando el paraguas, el derecho levantado saludando y las dos piernas con sus óvalos de botas.',
      tip: 'Ubicá la bota derecha un poquitito girada hacia afuera para que la pose se sienta natural y alegre.',
      action: 'suave'
    },
    {
      title: 'Guías de la carita y sonrisa',
      instruction:
        'Definí con trazo celeste liviano el contorno de mejillas y mentón, dos óvalos iguales para los ojos, las cejas, el puntito de la nariz y la curva de la sonrisa.',
      tip: 'Mantené los ojos grandes y a la misma altura de la línea horizontal para una expresión dulce y equilibrada.',
      action: 'suave'
    },
    {
      title: 'Estructura del paraguas y mango en J',
      instruction:
        'Trazá el palo inclinado pasando por la mano izquierda hasta la punta superior, la curva en J del mango abajo, el gran arco de la copa y las varillas desde el centro.',
      tip: 'Incliná apenas el paraguas hacia la izquierda: así enmarca la cabeza sin taparle la cara.',
      action: 'suave'
    },
    {
      title: 'Volumen del pelo, capucha y dedos',
      instruction:
        'Envolvé el cráneo con el arco de la melena bob, marcá la curva de la capucha, los puños superiores de las botas y el abanico guía de los cinco dedos saludando.',
      tip: 'Abrir las rayitas de los dedos en abanico te asegura que la mano quede suelta, proporcionada y con actitud.',
      action: 'suave'
    },

    // --- FASE 2: Boceto a lápiz normal (7..16) ---
    {
      title: 'Contorno de cara, orejas y cuello',
      instruction:
        'Pasá al lápiz 2B y definí la curva suave de las mejillas, el mentón redondito, las dos orejitas asomando a los costados y el cuello fino.',
      tip: 'Usá un trazo continuo y liviano sobre la guía celeste para que la mandíbula se vea súper limpia.',
      action: 'normal'
    },
    {
      title: 'Ojos, pestañas, iris y brillitos',
      instruction:
        'Dibujá los arcos superiores más gruesos de las pestañas, el borde inferior, los iris ovalados grandes, las pupilas y dos circulitos de luz en cada ojo.',
      tip: 'Ubicá el brillo principal arriba a la izquierda en ambos ojos para que la mirada tenga vida y dirección.',
      action: 'normal'
    },
    {
      title: 'Cejas, naricita y boca abierta',
      instruction:
        'Sumá las cejas arqueadas suaves arriba de los ojos, un puntito chiquito para la nariz y la sonrisa abierta con la línea interior de la lengua.',
      tip: 'Dejá una curva limpia arriba de la boca y apenas un poquito más redonda abajo para una sonrisa bien feliz.',
      action: 'normal'
    },
    {
      title: 'Flequillo en mechones suaves',
      instruction:
        'Trazá los mechones del flequillo cayendo sobre la frente en puntas variadas, alternando algunos más largos y otros cortitos entre las cejas.',
      tip: 'Dejá asomar pequeños triangulitos de frente entre los mechones para darle ligereza al peinado.',
      action: 'normal'
    },
    {
      title: 'Contorno exterior de la melena bob',
      instruction:
        'Completá la silueta redondeada del cabello arriba y a los costados con mechones curvos que abrazan la cara y terminan cerca del cuello.',
      tip: 'Curvá ligeramente las puntas hacia adentro y afuera en el borde inferior para que el pelo tenga movimiento.',
      action: 'normal'
    },
    {
      title: 'Capucha, remera y botones del piloto',
      instruction:
        'Bocetá los pliegues suaves de la capucha alrededor del cuello, el escote de la remera interior, la solapa vertical del frente y los cuatro botones redondos.',
      tip: 'Alineá los botones sobre una sola recta vertical siguiendo el eje central del cuerpo.',
      action: 'normal'
    },
    {
      title: 'Mangas y ambas manos',
      instruction:
        'Definí las mangas anchas con sus puños doblados, los deditos cerrados que sujetan el mango del paraguas y los cinco dedos abiertos de la mano que saluda.',
      tip: 'Prestá atención al pulgar separado en la mano que saluda y a las uñas suaves en la que agarra el paraguas.',
      action: 'normal'
    },
    {
      title: 'Cuerpo del piloto, bolsillos y short',
      instruction:
        'Cerrá los costados acampanados del piloto hasta el ruedo inferior, agregá ambos bolsillos laterales con solapa y dibujá el contorno del short debajo.',
      tip: 'Curvá apenas el borde inferior del piloto hacia abajo en el medio para acompañar la forma cilíndrica del cuerpo.',
      action: 'normal'
    },
    {
      title: 'Piernas y botas de lluvia',
      instruction:
        'Trazá las piernas con rodillas suaves bajando hacia el interior de las botas, dibujá las cañas anchas con bordes doblados, el relieve del empeine y las suelas.',
      tip: 'Hacé la bota izquierda de frente y la derecha en tres cuartos para mostrar el taquito y darle profundidad.',
      action: 'normal'
    },
    {
      title: 'Paraguas, varillas y mango en J',
      instruction:
        'Terminá el boceto trazando los paños curvos de la copa del paraguas, las puntitas de las varillas, el palo central recto, el soporte superior y el mango curvo en J.',
      tip: 'Mantené las líneas del palo alineadas aunque el brazo y la mano pasen por delante.',
      action: 'normal'
    },

    // --- FASE 3: Entintado firme (17..23) ---
    {
      title: 'Entintado de ojos y expresión',
      instruction:
        'Con microfibra negra pasá en limpio las pestañas, los contornos del iris, las pupilas, las cejas, la naricita y la sonrisa abierta.',
      tip: 'Dejá los circulitos de brillo completamente en blanco para no perder el chispazo anime de la mirada.',
      action: 'firme'
    },
    {
      title: 'Entintado de rostro, cuello y pelo',
      instruction:
        'Entintá con trazos firmes y continuos la línea de la cara, las orejas, el cuello, el flequillo y toda la melena bob redondeada.',
      tip: 'Afilá apenas la presión al terminar cada punta de pelo para lograr mechones livianos y prolijos.',
      action: 'firme'
    },
    {
      title: 'Entintado de capucha y botones',
      instruction:
        'Repasá en tinta negra la capucha apoyada sobre los hombros, el borde de la remera interior, la franja delantera del piloto y los cuatro botones.',
      tip: 'Girá la hoja si te resulta más cómodo para hacer cada botón bien redondito.',
      action: 'firme'
    },
    {
      title: 'Entintado de mangas y manos',
      instruction:
        'Marcá en negro las mangas dobladas, los deditos que sostienen el paraguas y el contorno delicado de cada dedo de la mano que saluda.',
      tip: 'Andá despacio entre los dedos para no unir líneas sin querer y que la silueta quede nítida.',
      action: 'firme'
    },
    {
      title: 'Entintado del piloto y short',
      instruction:
        'Pasá en limpio los pliegues laterales del piloto, los dos bolsillos con solapa, el ruedo inferior y el borde del short oscuro.',
      tip: 'Usá trazos largos y seguros en los costados del piloto para que no queden peluditos.',
      action: 'firme'
    },
    {
      title: 'Entintado de piernas y botas',
      instruction:
        'Repasá el contorno de las piernas, los puños superiores de las botas de lluvia, la curva del empeine y el espesor firme de ambas suelas.',
      tip: 'Dejá dos rayitas mínimas cerca de las rodillas para sugerir la forma sin recargar la pierna.',
      action: 'firme'
    },
    {
      title: 'Entintado del paraguas completo',
      instruction:
        'Entintá los arcos exteriores del paraguas, las costuras entre paños, las varillas finas internas, el palo metálico, la punta y el mango en J.',
      tip: 'Apoyá el meñique en la hoja o usá un trazado ágil de un solo envío para que el palo quede derechito.',
      action: 'firme'
    },

    // --- FASE 4: Limpieza con goma (24) ---
    {
      title: 'Limpieza de guías celestes',
      instruction:
        'Esperá a que la tinta esté bien seca y borrá suavemente todo el lápiz celeste y las marcas de grafito sobrantes hasta dejar el dibujo en negro puro.',
      tip: 'Pasá la goma en una sola dirección y con suavidad para no arrugar el papel ni opacar la microfibra.',
      action: 'goma'
    },

    // --- FASE 5: Color y sombreado final (25..30) ---
    {
      title: 'Piel, ojos ámbar y rubor',
      instruction:
        'Pintá la carita, las orejas, el cuello, ambas manos y las piernas con tono durazno claro; sumá rubor rosado en las mejillas, boca rosada e iris miel-ámbar.',
      tip: 'Aplicá una sombrita suave debajo del mentón, del flequillo y en las rodillas; dejá la esclerótica bien blanca.',
      action: 'color'
    },
    {
      title: 'Cabello turquesa con brillos',
      instruction:
        'Coloreá la melena bob en verdeagua turquesa, reservando una franja luminosa horizontal cerca de la frente y oscureciendo las puntas internas cerca del cuello.',
      tip: 'Dejar esos brillos sin cubrir fuerte hace que el pelo parezca brillante y con volumen anime.',
      action: 'color'
    },
    {
      title: 'Piloto amarillo, remera y short',
      instruction:
        'Rellená el piloto con amarillo manteca pastel, sombreado con ocre suave bajo la capucha, las mangas y los bolsillos; pintá la remera blanca y el short azul oscuro.',
      tip: 'Resaltá el contraste entre el piloto cálido y el short frío para que la silueta se lea enseguida.',
      action: 'color'
    },
    {
      title: 'Botas de lluvia turquesa',
      instruction:
        'Pintá ambas botas con celeste turquesa brillante haciendo juego con el pelo, sumando suelas gris oscuro y reflejos blancos sobre las puntas y cañas.',
      tip: 'Esos destellos finos blancos transmiten al instante la textura lisa de la goma mojada.',
      action: 'color'
    },
    {
      title: 'Paraguas celeste y mango de madera',
      instruction:
        'Coloreá la copa del paraguas en celeste cielo claro, el interior un tono más frío azulado, las varillas y el palo en gris metálico y el mango en J en marrón madera.',
      tip: 'Dejar el lado interno del paraguas más oscuro que la parte de arriba le da sensación inmediata de bóveda.',
      action: 'color'
    },
    {
      title: 'Sombra en el piso y acabado final',
      instruction:
        'Agregá un óvalo suave beige bajo ambas botas para apoyar al personaje en el piso, integrá los últimos contrastes y revisá que cada contorno esté prolijo.',
      tip: '¡Felicitaciones! Tu personaje saludando bajo la lluvia quedó listo para lucirse en tu cuaderno.',
      action: 'color'
    }
  ],
  strokes: []
};
