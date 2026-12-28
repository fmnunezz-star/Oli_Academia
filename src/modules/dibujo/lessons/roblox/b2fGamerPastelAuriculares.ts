import type { DrawingLesson } from '../../types';

const ROBLOX_AVATAR_MATERIALS = [
  'Lápiz celeste o HB suave',
  'Lápiz 2B y goma blanca',
  'Microfibra o marcador negro fino',
  'Lápices o marcadores de colores'
];

const SLUG = 'gamer-pastel-auriculares';

/** Lección B2f: Gamer Pastel con Auriculares (promovida desde B2-6 · 30 micro-pasos) */
export const B2F_LESSON: DrawingLesson = {
  id: 'roblox-gamer-pastel-auriculares',
  code: 'B2f',
  levelId: 'nivel-roblox-avatares',
  order: 16,
  title: 'Gamer Pastel con Auriculares',
  subtitle: 'Avatar con dos rodetes ombré, auriculares de gato, buzo oversize con corazón pixel y joystick rosa',
  emoji: '🎧',
  category: 'roblox-avatares',
  difficulty: 'Intermedio',
  durationMinutes: 24,
  materials: ROBLOX_AVATAR_MATERIALS,
  coverImage: `./images/dibujo/roblox/${SLUG}-paso-30.webp`,
  stepImages: Array.from({ length: 30 }, (_, i) => `./images/dibujo/roblox/${SLUG}-paso-${i + 1}.webp`),
  steps: [
    {
      title: 'Óvalo de la cabeza y eje vertical',
      instruction:
        'Con lápiz celeste suave trazá el eje vertical centrado y ubicá arriba un óvalo ancho redondeado para la cabeza alegre de la jugadora gamer.',
      tip: 'Dejá bastante margen arriba y a los costados para los dos rodetes esponjosos y las orejitas de los auriculares.',
      action: 'suave'
    },
    {
      title: 'Cruz facial, guiño y línea de hombros',
      instruction:
        'Marcá la horizontal de los ojos a mitad del óvalo, señalando un arco guiñado a la izquierda, un círculo amplio a la derecha, la sonrisa abierta y la línea de hombros.',
      tip: 'Ubicar ambos ojos parejos sobre la misma horizontal mantiene simpático el guiño.',
      action: 'suave'
    },
    {
      title: 'Buzo oversize, short y elipse del piso',
      instruction:
        'Debajo de los hombros armá un bloque ancho y blandito para el buzo con cierre, una franja corta para el short de jean y el óvalo del suelo abajo.',
      tip: 'Un torso apenas más ancho que la cadera ya transmite esa onda cómoda del buzo oversize.',
      action: 'suave'
    },
    {
      title: 'Brazos doblados y caja del joystick',
      instruction:
        'Sacá ambos codos hacia los costados y doblalos al frente hacia un óvalo alargado en el centro del pecho que va a marcar la posición del control rosa.',
      tip: 'Definir primero el bloque del joystick te asegura que las dos manitos lo agarren sin chocar.',
      action: 'suave'
    },
    {
      title: 'Piernas Roblox, medias altas y zapatillas',
      instruction:
        'Bajá dos prismas rectos y firmes, trazá la altura donde empiezan las medias rayadas y cerrá la base con dos bloques redondeados para las zapatillas gruesas.',
      tip: 'La zapatilla izquierda apunta un poquito hacia la izquierda y la derecha más al frente para dar perspectiva.',
      action: 'suave'
    },
    {
      title: 'Dos rodetes altos y vincha de auriculares',
      instruction:
        'Envolvé el cráneo con el arco de la vincha, sumá dos triangulitos de orejas de gato arriba, dos círculos grandes a los lados para los rodetes y las copas laterales.',
      tip: 'Fijate que los rodetes asomen por detrás de las orejas de gato sin quedar pegados demasiado arriba.',
      action: 'suave'
    },
    {
      title: 'Ojo derecho avellana y guiño izquierdo',
      instruction:
        'Con grafito redondeá las mejillas, trazá el ojo izquierdo cerrado en curva feliz con pestaña marcada y dibujá el ojo derecho grande con iris redondo y dos brillos blancos.',
      tip: 'El contraste entre el guiño pícaro y el ojo enorme abierto le da toda la chispa gamer.',
      action: 'normal'
    },
    {
      title: 'Cejas finitas, rubor y boca abierta',
      instruction:
        'Sumá dos cejas chiquitas expresivas, rayitas cortas de rubor bajo el guiño y el ojo abierto, y una boca feliz en forma de D con la lengüita curva adentro.',
      tip: 'Colocá la boca bien cerquita de los ojos para conservar el encanto chibi.',
      action: 'normal'
    },
    {
      title: 'Flequillo despeinado y mechas laterales',
      instruction:
        'Bajá mechones suaves y picados sobre la frente cubriendo parte de la vincha, y dejá caer dos tiras curvas que enmarcan ambos lados del rostro.',
      tip: 'Intercalá mechones finitos y medianos para que el flequillo se sienta aireado y suave.',
      action: 'normal'
    },
    {
      title: 'Rodetes esponjosos con remolinos suaves',
      instruction:
        'Transformá las guías circulares superiores en dos rodetes mullidos llenos de pliegues curvos y algún mechoncito suelto asomando por debajo de cada uno.',
      tip: 'Dibujar curvas en espiral muy suaves adentro sugiere volumen y textura de cabello atado.',
      action: 'normal'
    },
    {
      title: 'Auriculares gamer con orejas de gato',
      instruction:
        'Definí el grosor acolchado de la vincha, el borde interior triangular de las dos orejas de gato y las almohadillas redondas apoyadas justo sobre las orejas.',
      tip: 'Dale un poquito de relieve al aro exterior de cada copa para que parezcan auriculares reales.',
      action: 'normal'
    },
    {
      title: 'Manos sosteniendo el joystick pastel',
      instruction:
        'Bocetá la silueta ergonómica del control de videojuegos con sus dos mangos inferiores, dos palanquitas redondas, la cruceta izquierda y cuatro botoncitos a la derecha.',
      tip: 'Apoyá los pulgares y dedos redondeados abrazando suavemente las puntas de ambos mangos.',
      action: 'normal'
    },
    {
      title: 'Buzo con cierre, capucha y corazón pixel',
      instruction:
        'Dibujá la capucha caída detrás del cuello, los dos cordones largos, el cierre metálico central con su tirador, el puño tejido inferior y el corazón cuadriculado en el pecho derecho.',
      tip: 'Marcar las casillas chiquitas del corazón pixel con suavidad te ayuda a pintarlo colorido después.',
      action: 'normal'
    },
    {
      title: 'Mangas mullidas y short de jean',
      instruction:
        'Completá los pliegues holgados de ambas mangas dobladas sobre los codos y trazá debajo el short de denim con costuras cortas, pretina y el bolsillo lateral.',
      tip: 'Un par de líneas curvas en el doblez interno del codo muestran enseguida la tela abrigada.',
      action: 'normal'
    },
    {
      title: 'Piernas rectas y medias rayadas',
      instruction:
        'Definí el contorno firme de ambas piernas Roblox y marcá las franjas horizontales parejas de las medias altas que llegan hasta las zapatillas.',
      tip: 'Curvá un poquito las rayas hacia abajo para rodear el frente cuadrado de cada pierna.',
      action: 'normal'
    },
    {
      title: 'Zapatillas gruesas y óvalo de sombra',
      instruction:
        'Cerrá abajo con las zapatillas altas de punta redonda, suela gruesa, cordones anchos y lengüetas suaves, sumando la guía horizontal de la sombra en el suelo.',
      tip: 'Dejá la base izquierda ligeramente detrás de la derecha para lograr una postura relajada.',
      action: 'normal'
    },
    {
      title: 'Entintado de rostro, guiño y sonrisa',
      instruction:
        'Con microfibra negra pasá en limpio las pestañas gruesas, el guiño, el ojo derecho con sus brillos, la sonrisa abierta y la curva tierna del mentón.',
      tip: 'Rellená la parte alta del iris con trazo cuidadoso para resaltar las burbujas blancas de luz.',
      action: 'firme'
    },
    {
      title: 'Entintado de flequillo y dos rodetes',
      instruction:
        'Repasá en limpio los mechones picados del flequillo, las tiras laterales y los rizos esponjosos de ambos rodetes levantando la punta al cerrar cada rulo.',
      tip: 'Mantené las curvas interiores de los rodetes más livianas que el contorno exterior.',
      action: 'firme'
    },
    {
      title: 'Entintado de auriculares de gato',
      instruction:
        'Entintá la vincha curva, el triángulo interno de las orejitas de gato y las almohadillas redondas de ambos lados cuidando los bordes continuos.',
      tip: 'No te olvides de cortar la línea de la vincha cuando el flequillo pasa por delante.',
      action: 'firme'
    },
    {
      title: 'Entintado del joystick y las manos',
      instruction:
        'Pasá en limpio las manitos abrazando el control, la forma del joystick, las dos palanquitas, la cruceta y los cuatro botoncitos con línea bien fina.',
      tip: 'Los detalles chiquitos de los botones se leen mejor si no apretás demasiado la microfibra.',
      action: 'firme'
    },
    {
      title: 'Entintado del buzo, cierre y corazón pixel',
      instruction:
        'Remarcá la capucha, los cordones, el cierre central con sus dientes sutiles, las mangas anchas, el puño acanalado y el contorno escalonado del corazón pixel.',
      tip: 'Respetá los escalones rectos del corazón pixelado para que se note la estética retro gamer.',
      action: 'firme'
    },
    {
      title: 'Entintado del short y medias rayadas',
      instruction:
        'Definí el short de jean con su pretina y costuras, y repasá las líneas externas rectas de ambas piernas dejando las franjas de las medias limpias para el color.',
      tip: 'Si preferís, marcá solo los bordes de arriba de cada media en negro para que el rayado quede pastel.',
      action: 'firme'
    },
    {
      title: 'Entintado de zapatillas y cordones',
      instruction:
        'Pasá en limpio las dos zapatillas plataforma con sus suelas gruesas, talones acolchados y los lazos anchos sobre el empeine.',
      tip: 'Usá trazos largos y firmes en la suela para dar estabilidad a toda la figura.',
      action: 'firme'
    },
    {
      title: 'Limpieza final de líneas celestes',
      instruction:
        'Con la goma blanca borrá suavemente todas las líneas celestes y marcas de lápiz sobrantes hasta dejar el dibujo impecable para aplicar los colores pastel.',
      tip: 'Tené cuidado al pasar la goma sobre el corazón pixel y los botones chiquitos del control.',
      action: 'goma'
    },
    {
      title: 'Piel, rubor, boca y ojo avellana',
      instruction:
        'Pintá la piel clara de cara, manos y muslos, sumá el rubor rosado bajo ambos ojos, rellená el interior coral de la sonrisa y pintá el iris en castaño miel.',
      tip: 'Dejá blancos los brillos del ojo derecho y apenas una luz suave sobre la lengua.',
      action: 'color'
    },
    {
      title: 'Cabello ombré menta y durazno',
      instruction:
        'Aplicá un degradé suave de verde menta pastel en la parte alta del flequillo y los rodetes fundiéndolo hacia puntas durazno y rosa crema.',
      tip: 'Pasá primero los tonos bien claritos y fundí suavemente la unión en el medio para lograr el efecto ombré.',
      action: 'color'
    },
    {
      title: 'Auriculares blancos y detalles menta',
      instruction:
        'Coloreá la parte interna de las orejas de gato y las almohadillas en menta pastel clarito, manteniendo la estructura de los auriculares en blanco crema con sombra gris.',
      tip: 'Oscurecé apenas la parte de atrás de las copas para que se vean redondas y acolchadas.',
      action: 'color'
    },
    {
      title: 'Buzo crema, corazón arcoíris y joystick rosa',
      instruction:
        'Dejá el buzo en crema cálido con sombras lavanda en los puños y la capucha, pintá el corazón pixel en tonos arcoíris pastel y rellená el control en rosa bebé.',
      tip: 'Reservá amarillo, celeste, rosa y menta para los cuatro botoncitos chiquitos del joystick.',
      action: 'color'
    },
    {
      title: 'Short denim, medias arcoíris y zapatillas',
      instruction:
        'Pintá el short en azul jean lavado, alterná franjas pastel de menta, rosa, lavanda, manteca y blanco en ambas medias y sombreá las zapatillas blancas con gris lila.',
      tip: 'Sumá trazos finos en el jean para simular la textura del denim sin tapar las costuras.',
      action: 'color'
    },
    {
      title: 'Sombra del piso y toque final',
      instruction:
        'Rellená la elipse del suelo con grafito suave debajo de las dos zapatillas y repasá los brillos del joystick, el ojo abierto y los rodetes pastel.',
      tip: 'La sombra limpia bajo las zapatillas conecta al personaje con la hoja y equilibra los tonos suaves.',
      action: 'color'
    }
  ],
  strokes: []
};
