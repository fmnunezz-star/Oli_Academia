import type { DrawingLesson } from '../../types';

const ROBLOX_DUO_MATERIALS = [
  'Lápiz celeste o HB suave',
  'Lápiz 2B y goma blanca',
  'Microfibra o marcador negro fino',
  'Lápices o marcadores de colores'
];

const SLUG = 'duo-salto-doble-alegre';

/** Lección B9f: Salto Doble Alegre (30 micro-pasos) */
export const B9F_LESSON: DrawingLesson = {
  id: `roblox-${SLUG}`,
  code: 'B9f',
  levelId: 'nivel-roblox-duos',
  order: 85,
  title: 'Salto Doble Alegre',
  subtitle: 'Dos amigas Roblox saltando en el aire con brazos arriba, rodete durazno, buzo manteca y sombras separadas',
  emoji: '⭐',
  category: 'roblox-duos',
  difficulty: 'Intermedio',
  durationMinutes: 26,
  materials: ROBLOX_DUO_MATERIALS,
  coverImage: `./images/dibujo/roblox/${SLUG}-paso-30.webp`,
  stepImages: Array.from({ length: 30 }, (_, i) => `./images/dibujo/roblox/${SLUG}-paso-${i + 1}.webp`),
  steps: [
    {
      title: 'Dos cabezas suspendidas en el aire',
      instruction:
        'Con lápiz celeste suave trazá las dos cabezas redondeadas un poco altas en la hoja, con sus ejes verticales apenas inclinados hacia el centro.',
      tip: 'Dejar aire por debajo de las zapatillas es el secreto para que el salto se sienta alto y liviano.',
      action: 'suave'
    },
    {
      title: 'Curvas de mirada y hombros alegres',
      instruction:
        'Ubicá la horizontal media de los ojos en cada óvalo y trazá debajo dos líneas cortas para los hombros dejando espacio para levantar los brazos.',
      tip: 'Situar la chica derecha un poquito más abajo hace que el doble salto luzca más espontáneo.',
      action: 'suave'
    },
    {
      title: 'Remera menta, short y conjunto lila',
      instruction:
        'Planteá los dos bloques del torso algo ensanchados por el envión junto con el trapecio del short blanco izquierdo y la pollera lila derecha.',
      tip: 'Incliná sutilmente las cinturas para acompañar la curva enérgica del brinco.',
      action: 'suave'
    },
    {
      title: 'Cuatro brazos arriba festejando',
      instruction:
        'Subí los dos brazos exteriores en diagonal con círculos para las manos en C abiertas y juntá en lo alto los brazos interiores celebrando juntos.',
      tip: 'Levantar los hombros y codos en V abierta contagia al toque toda la alegría del dibujo.',
      action: 'suave'
    },
    {
      title: 'Piernas dobladas y calzado en el aire',
      instruction:
        'Flexioná la pierna exterior de la chica izquierda y la derecha de su amiga hacia atrás en ángulo dinámico, cerrando los pies con cuatro óvalos inclinados.',
      tip: 'Dejar las rodillas dobladas en sentidos opuestos evita que la pose se vea rígida.',
      action: 'suave'
    },
    {
      title: 'Rodete alto, melena, estrella y sombras',
      instruction:
        'Trazá el rodete alto a la izquierda, las ondas de pelo abiertas a la derecha, una estrella arriba y dos elipses separadas bien abajo sobre el piso.',
      tip: 'Dos sombras suaves bien alejadas de los pies multiplican la sensación de altura.',
      action: 'suave'
    },
    {
      title: 'Expresión feliz de la amiga izquierda',
      instruction:
        'Con lápiz de grafito dibujá las mejillas, los ojos grandes brillantes, cejas arqueadas y la boquita abierta celebrando el salto.',
      tip: 'Un brillo blanco en la parte superior de cada iris enciende la mirada al instante.',
      action: 'normal'
    },
    {
      title: 'Guiño festivo de la amiga derecha',
      instruction:
        'Bocetá el ojo abierto brillante, el guiño curvo cerrado con pestañita hacia afuera y una gran sonrisa entusiasta en el rostro derecho.',
      tip: 'Acompañá el rubor de las mejillas con rayitas muy livianas y cortas.',
      action: 'normal'
    },
    {
      title: 'Rodete durazno alto y vincha blanca',
      instruction:
        'Definí la vincha ancha anudada arriba de la frente, los mechones sueltos junto a las orejas y el rodete esponjoso enrollado sobre la coronilla.',
      tip: 'Curvá los rizos alrededor del moño para darle sensación despeinada y tierna.',
      action: 'normal'
    },
    {
      title: 'Melena ondulada y hebilla mariposa',
      instruction:
        'Dibujá el flequillo largo partido en ondas, la hebilla con forma de mariposa celeste y las puntas sueltas flotando hacia afuera por el brinco.',
      tip: 'Abrí las puntas inferiores del cabello hacia los lados para sugerir el viento del salto.',
      action: 'normal'
    },
    {
      title: 'Remera menta y brazos celebrando',
      instruction:
        'Trazá la manga corta, el cuello y el cuerpo amplio de la remera izquierda junto con el brazo levantado en C y el brazo interior unido arriba.',
      tip: 'Mostrá las pinzas características de las manos Roblox bien definidas y redondeadas.',
      action: 'normal'
    },
    {
      title: 'Buzo manteca, manos unidas y estrella',
      instruction:
        'Definí la capucha, los cordones colgantes y el puño acanalado del buzo corto derecho junto con las dos manos unidas arriba y la estrellita flotante.',
      tip: 'Acordate de apoyar la mano derecha exterior abierta mirando hacia el cielo.',
      action: 'normal'
    },
    {
      title: 'Short blanco tableado con movimiento',
      instruction:
        'Dibujá los bolsillos laterales, la cintura firme y los pliegues amplios del short blanco izquierdo acompañando la separación de los muslos.',
      tip: 'Sumar dos cortes suaves arriba sugiere volumen sin recargar la prenda.',
      action: 'normal'
    },
    {
      title: 'Pollera denim lila con presillas',
      instruction:
        'Bocetá el botón metálico, el cierre central, las presillas y los bolsillos curvos de la minifalda lila de la chica derecha.',
      tip: 'La costura inferior del ruedo acompaña apenas el ángulo inclinado de la cadera.',
      action: 'normal'
    },
    {
      title: 'Piernas flexionadas y zapatillas rosas',
      instruction:
        'Trazá las caras frontales y laterales de las piernas izquierdas en salto, sus medias blancas acanaladas y las zapatillas altas rosas con cordones.',
      tip: 'Al inclinar las punteras hacia abajo los pies parecen realmente despegados del piso.',
      action: 'normal'
    },
    {
      title: 'Piernas derechas y zapatillas crema',
      instruction:
        'Completá las piernas de la amiga derecha, las medias dobladas y el par de zapatillas crema con sus cordones cruzados flotando sobre la sombra derecha.',
      tip: 'Revisá que ambas chicas queden a una altura visual equilibrada en el centro.',
      action: 'normal'
    },
    {
      title: 'Entintado de ambas caritas alegres',
      instruction:
        'Con microfibra negra pasá en limpio los contornos de las mejillas, los ojos grandes, el guiño risueño y ambas bocas abiertas felices.',
      tip: 'Usá trazo más delicado para la línea de la lengua dentro de la sonrisa.',
      action: 'firme'
    },
    {
      title: 'Entintado de rodete y vincha anudada',
      instruction:
        'Entintá el nudo de la vincha, los rizos alrededor del rostro y las vueltas mullidas del rodete alto de la chica izquierda.',
      tip: 'No cargues el interior del rodete con demasiadas rayas negras.',
      action: 'firme'
    },
    {
      title: 'Entintado de melena y mariposa',
      instruction:
        'Repasá en limpio la hebilla mariposa celeste, el flequillo y las mechas flotantes de la amiga derecha frenando justo donde empieza la manga.',
      tip: 'Levantá la microfibra en cada punta de rizo para un acabado más liviano.',
      action: 'firme'
    },
    {
      title: 'Entintado de remera menta y manos izquierda',
      instruction:
        'Definí el cuello, los pliegues suaves de la remera corta menta, el brazo alzado izquierdo con su mano en C y la unión interior con su amiga.',
      tip: 'Conservá bien limpia la curva interior de la mano en pinza.',
      action: 'firme'
    },
    {
      title: 'Entintado de buzo manteca y estrella',
      instruction:
        'Pasá en limpio la capucha, cordones, puños acanalados, brazo derecho elevado y los cinco picos nítidos de la estrellita superior.',
      tip: 'Un trazo suave en la estrella evita que robe atención a las caritas.',
      action: 'firme'
    },
    {
      title: 'Entintado de short y pollera lila',
      instruction:
        'Entintá los bolsillos y tablas del short blanco junto con las costuras, botón y bolsillos de la pollera lila.',
      tip: 'Las costuras del cierre pueden ir con la punta más liviana del marcador.',
      action: 'firme'
    },
    {
      title: 'Entintado de piernas y cuatro zapatillas',
      instruction:
        'Cerrá en tinta las cuatro piernas dobladas, los puños de las medias blancas y los cordones y suelas de las zapatillas rosas y crema.',
      tip: 'Asegurate de que no haya tinta húmeda antes de pasar la goma.',
      action: 'firme'
    },
    {
      title: 'Borrado total de las guías',
      instruction:
        'Con la goma blanca limpiá todas las líneas celestes y el lápiz sobrante dejando el salto limpio y luminoso sobre el papel crema.',
      tip: 'Cuidá los brazos estirados arriba para no doblar las esquinas de la hoja.',
      action: 'goma'
    },
    {
      title: 'Piel durazno, rubor y miradas',
      instruction:
        'Pintá la piel clara de ambos rostros, brazos y piernas, agregá rubor rosado tierno y rellená los iris en marrón chocolate dejando brillos blancos.',
      tip: 'Un toque suave de rosa en la boquita abierta termina de avivar las sonrisas.',
      action: 'color'
    },
    {
      title: 'Rodete durazno y melena chocolate',
      instruction:
        'Coloreá el cabello izquierdo en durazno pastel dejando la vincha blanca con sombra gris leve, y el derecho en castaño chocolate con mariposa celeste.',
      tip: 'El contraste entre rubio durazno y marrón oscuro separa al instante a las amigas.',
      action: 'color'
    },
    {
      title: 'Remera menta y short blanco',
      instruction:
        'Rellená la remera izquierda en verde menta suave reforzando sombras bajo las mangas, y dejá el short blanco con sombreados grises dentro de cada tabla.',
      tip: 'Mantené el centro de la remera un poco más claro para sugerir tela liviana.',
      action: 'color'
    },
    {
      title: 'Buzo manteca, pollera lila y estrella',
      instruction:
        'Pintá el buzo derecho en amarillo manteca cálido, la pollera en lila denim suave y la estrellita flotante en amarillo luminoso.',
      tip: 'Un degradado sutil bajo el borde de la capucha resalta los cordones.',
      action: 'color'
    },
    {
      title: 'Zapatillas rosas y crema',
      instruction:
        'Aplicá rosa pastel en las zapatillas izquierdas dejando suelas y punteras blancas, y crema beige cálido en el calzado derecho con cordones claritos.',
      tip: 'Un sombreado apenas más firme en el talón acompaña la dirección del salto.',
      action: 'color'
    },
    {
      title: 'Dos sombras en el piso y detalle final',
      instruction:
        'Pintá dos elipses grises separadas bien abajo sobre el suelo con trazos horizontales parejos y revisá que el salto se sienta liviano y equilibrado.',
      tip: 'Mantené los bordes de ambas sombras difuminados para reforzar la sensación de aire.',
      action: 'color'
    }
  ],
  strokes: []
};
