import type { DrawingLesson } from '../../types';

const ROBLOX_BOY_MATERIALS = [
  'Lápiz celeste o HB suave',
  'Lápiz 2B y goma blanca',
  'Microfibra o marcador negro fino',
  'Lápices o marcadores de colores'
];

const SLUG = 'chico-gamer-hoodie-auriculares';

/** Lección B7b: Gamer con Hoodie y Auriculares (30 micro-pasos) */
export const B7B_LESSON: DrawingLesson = {
  id: 'roblox-chico-gamer-hoodie-auriculares',
  code: 'B7b',
  levelId: 'nivel-roblox-chicos',
  order: 61,
  title: 'Gamer con Hoodie y Auriculares',
  subtitle: 'Avatar masculino Roblox en buzo lavanda con auriculares inalámbricos y joystick pastel en mano',
  emoji: '🎮',
  category: 'roblox-chicos',
  difficulty: 'Intermedio',
  durationMinutes: 24,
  materials: ROBLOX_BOY_MATERIALS,
  coverImage: `./images/dibujo/roblox/${SLUG}-paso-30.webp`,
  stepImages: Array.from({ length: 30 }, (_, i) => `./images/dibujo/roblox/${SLUG}-paso-${i + 1}.webp`),
  steps: [
    {
      title: 'Contorno guía de la cabeza',
      instruction:
        'Trazá con lápiz celeste suave el rectángulo redondeado de la cabeza centrado en la hoja, guardando lugar arriba para el pelo esponjoso y la vincha.',
      tip: 'No presiones el lápiz todavía: estas líneas solo sirven de mapa inicial.',
      action: 'suave'
    },
    {
      title: 'Ejes de la cara y nube de pelo',
      instruction:
        'Marcá la vertical central, la horizontal de los ojos a media altura y un óvalo amplio por encima de la frente para calcular el volumen del cabello azulado.',
      tip: 'Apoyar la cruz guía bien centrada asegura que los dos ojos miren en la misma dirección.',
      action: 'suave'
    },
    {
      title: 'Arco y copas de auriculares',
      instruction:
        'Rodeá la cabeza con un arco grande para la vincha de los auriculares y ubicá dos óvalos verticales pegados a los costados para las almohadillas.',
      tip: 'Separá un poquito la vincha de la frente para que se vea apoyada sobre el flequillo.',
      action: 'suave'
    },
    {
      title: 'Buzo, brazos doblados y joystick',
      instruction:
        'Planteá la caja ancha del hoodie con las dos mangas dobladas hacia el centro y encajá justo delante de la cintura un rectángulo redondeado para el joystick.',
      tip: 'Ubicar el mando primero te ayuda a medir exactamente dónde agarran las dos manitos.',
      action: 'suave'
    },
    {
      title: 'Piernas rectas del jogger',
      instruction:
        'Bajá dos columnas anchas desde el borde del buzo dejando una separación prolija entre ambos pantalones grises.',
      tip: 'En Roblox el pantalón conserva lados bastante paralelos desde la cadera hasta el puño.',
      action: 'suave'
    },
    {
      title: 'Zapatillas frontales y elipse base',
      instruction:
        'Dibujá los dos óvalos redondeados de las zapatillas al pie de cada pierna y cerrá la base con una sombra elíptica finita en el piso.',
      tip: 'Las dos punteras apuntan ligeramente hacia afuera para dar equilibrio al frente.',
      action: 'suave'
    },
    {
      title: 'Ojos celestes y sonrisa tranquila',
      instruction:
        'Redondeá las mejillas suaves con grafito, dibujá los ojos grandes mirando al frente con doble brillo interior, cejas finas y una sonrisa cortita.',
      tip: 'En esta pose relajada las pupilas quedan apenas cubiertas arriba por el flequillo.',
      action: 'normal'
    },
    {
      title: 'Flequillo despeinado en capas',
      instruction:
        'Armá mechones curvos que caen sobre la frente dejando ver ambos ojos y agregá el remolino despeinado que sobresale en lo alto de la cabeza.',
      tip: 'Alternar mechones anchos con puntitas finas evita que el pelo parezca un casco rígido.',
      action: 'normal'
    },
    {
      title: 'Auriculares laterales y pelo de costado',
      instruction:
        'Definí el grosor redondeado de la vincha, las copas dobles de los auriculares con su almohadilla interna y las patillas oscuras que asoman abajo.',
      tip: 'Repetí la misma curva de la almohadilla a izquierda y derecha para mantener simetría.',
      action: 'normal'
    },
    {
      title: 'Capucha caída, cordones y corazoncito',
      instruction:
        'Bocetá el cuello voluminoso de la capucha descansando sobre los hombros, los dos cordones blancos paralelos y el corazoncito pastel en el pecho derecho.',
      tip: 'Colocar el corazón del lado derecho de la hoja rompe la simetría con un guiño re dulce.',
      action: 'normal'
    },
    {
      title: 'Manga izquierda y mano sujetando',
      instruction:
        'Trazá la manga ancha izquierda con su franja color crema, el puño acanalado en la muñeca y los deditos bloqueados abrazando el lateral izquierdo del mando.',
      tip: 'Dejá que la mano envuelva el agarre redondeado del control para que parezca real.',
      action: 'normal'
    },
    {
      title: 'Manga derecha y agarre opuesto',
      instruction:
        'Completá la manga derecha en espejo, respetando la franja crema en el antebrazo, el puño tejido y la manito derecha agarrando el otro extremo del joystick.',
      tip: 'Comprobá que ambos puños queden a la misma altura a los lados del control.',
      action: 'normal'
    },
    {
      title: 'Joystick, cruceta y botones',
      instruction:
        'Definí la silueta ergonómica del mando con dos agarres curvos, la cruceta izquierda, los dos palanquines redondos y los cuatro botoncitos pastel a la derecha.',
      tip: 'Dibujá la cruceta bien chiquita y prolija para que se lea clara incluso a distancia.',
      action: 'normal'
    },
    {
      title: 'Pierna izquierda del jogger',
      instruction:
        'Definí el bolsillo lateral diagonal, el pliegue horizontal en la rodilla y el puño grueso del tobillo izquierdo.',
      tip: 'Un par de líneas cortas junto al puño ya sugieren la caída suave de la tela de algodón.',
      action: 'normal'
    },
    {
      title: 'Pierna derecha del jogger',
      instruction:
        'Bocetá la pierna derecha con su bolsillo diagonal, línea sutil de rodilla, costura interior y puño acanalado encima de la zapatilla derecha.',
      tip: 'Mantené el ancho idéntico al de la pierna izquierda para respetar la estética Roblox.',
      action: 'normal'
    },
    {
      title: 'Zapatillas anchas con cordones',
      instruction:
        'Cerrá la parte baja con dos zapatillas frontales de puntera redondeada, suela baja marcada y dos tiras horizontales de cordones en el empeine.',
      tip: 'Hacé el frente de la suela bien horizontal para que el chico se sienta bien plantado.',
      action: 'normal'
    },
    {
      title: 'Entintado de la expresión gamer',
      instruction:
        'Con microfibra pasá en limpio el mentón suave, los bordes superiores gruesos de ambos ojos, los brillos circulares, las cejas y la sonrisa serena.',
      tip: 'Reservá las mejillas sin tinta para difuminar después un rubor durazno.',
      action: 'firme'
    },
    {
      title: 'Entintado de cabello y auriculares',
      instruction:
        'Remarcá el pelo en punta, el mechón rebelde superior, la vincha arqueada y las dos copas acolchadas de los auriculares inalámbricos.',
      tip: 'Usá trazos firmes y largos en el arco superior de los auriculares para que quede liso.',
      action: 'firme'
    },
    {
      title: 'Entintado de capucha y cordones',
      instruction:
        'Pasá en limpio los pliegues de la capucha, el escote interior, ambos cordones finos con sus puntas redondeadas y el corazoncito del pecho.',
      tip: 'Trazá el corazón con presión liviana para que combine con la dulzura del hoodie.',
      action: 'firme'
    },
    {
      title: 'Entintado de mangas y cintura',
      instruction:
        'Entintá el contorno grueso de las mangas dobladas, las bandas divisorias de color, los puños acanalados y la cintura elástica rayada del buzo.',
      tip: 'Frená cada trazo justo en los bordes del joystick y las manos que están por delante.',
      action: 'firme'
    },
    {
      title: 'Entintado del joystick y manos',
      instruction:
        'Definí con precisión ambas manos bloqueadas, el cuerpo del mando, la cruceta, los sticks circulares y los cuatro botones pequeños de la derecha.',
      tip: 'Si tenés pulso inquieto, apoyá la muñeca sobre la mesa antes de cerrar los círculos chiquitos.',
      action: 'firme'
    },
    {
      title: 'Entintado de los pantalones jogger',
      instruction:
        'Remarcá las piernas del pantalón gris, la costura central, los bolsillos laterales, las marcas suaves de rodilla y los puños doblados abajo.',
      tip: 'No recargues de líneas el interior: el sombreado a lápiz le dará toda la textura.',
      action: 'firme'
    },
    {
      title: 'Entintado de zapatillas frontales',
      instruction:
        'Entintá ambas punteras, los bordes de la suela, las lengüetas y los cordones de las zapatillas sin remarcar la sombra ovalada del suelo.',
      tip: 'Verificá que todos los vértices inferiores estén bien cerrados antes de pasar la goma.',
      action: 'firme'
    },
    {
      title: 'Borrado completo de las guías',
      instruction:
        'Pasá la goma blanca con movimientos suaves por toda la hoja hasta eliminar los trazos celestes y el grafito, dejando la tinta impecable.',
      tip: 'Barré las virutas de goma con cuidado usando el dorso de la mano o un pincel seco.',
      action: 'goma'
    },
    {
      title: 'Rostro durazno y ojos celestes',
      instruction:
        'Coloreá la piel en durazno pastel, difuminá un toque de rubor rosado en las mejillas y pintá los iris en celeste brillante más profundo hacia arriba.',
      tip: 'Dejar los brillos blancos limpios hace que la mirada parezca reflejar la pantalla del juego.',
      action: 'color'
    },
    {
      title: 'Pelo azul oscuro y auriculares lila',
      instruction:
        'Pintá el cabello en azul pizarra oscuro dejando vetas de luz arriba y combiná lavanda pastel con crema en la vincha y las almohadillas laterales.',
      tip: 'Presionar un poquito más en las puntas oscuras del pelo suma volumen instantáneo.',
      action: 'color'
    },
    {
      title: 'Hoodie periwinkle, crema y corazón',
      instruction:
        'Rellená el cuerpo del buzo y la capucha en lila celeste pastel, conservá crema en las bandas de las mangas y pintá el corazón del pecho en rosa suave.',
      tip: 'Sombreá ligeramente debajo de la capucha y cerca del joystick para despegar el volumen.',
      action: 'color'
    },
    {
      title: 'Joystick menta pastel y manitos',
      instruction:
        'Pintá el cuerpo del mando en verde menta suave con botones pastel de distintos colores, gris en la cruceta y los sticks, y tono durazno en las manos.',
      tip: 'El verde menta contrasta hermoso con el buzo lavanda y llama la atención al centro.',
      action: 'color'
    },
    {
      title: 'Pantalón jogger gris pizarra',
      instruction:
        'Coloreá las piernas del pantalón en gris pizarra parejo con trazos suaves cruzados, marcando sombras leves en los costados internos y bajo el buzo.',
      tip: 'Dejá el centro de los muslos apenas más claro para simular la luz frontal.',
      action: 'color'
    },
    {
      title: 'Zapatillas lavanda y sombra suave',
      instruction:
        'Pintá los laterales de las zapatillas en lavanda pastel dejando punteras y suelas crema, y completá el óvalo del piso con grafito difuminado.',
      tip: 'Un sombreado parejo bajo los dos talones termina de asentar al chico gamer en la hoja.',
      action: 'color'
    }
  ],
  strokes: []
};
