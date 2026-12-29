import type { DrawingLesson } from '../../types';

const SLUG = 'princesa-luna';

/** Lección P1g: Princesa de la Luna (promovida desde P1-1 · 30 micro-pasos) */
export const P1G_LESSON: DrawingLesson = {
  id: 'cuentos-princesa-luna',
  code: 'P1g',
  levelId: 'nivel-cuentos',
  order: 7,
  title: 'Princesa de la Luna',
  subtitle: 'Cabello lavanda plateado, tiara lunar, vestido lila con estrellas y luna creciente luminosa',
  emoji: '🌙',
  category: 'princesas',
  difficulty: 'Base',
  durationMinutes: 26,
  materials: ['Lápiz suave (HB)', 'Lápiz o fibra marrón', 'Lápices pastel (lila, celeste, dorado)', 'Goma'],
  coverImage: `./images/dibujo/cuentos/${SLUG}-paso-30.webp`,
  stepImages: Array.from({ length: 30 }, (_, i) => `./images/dibujo/cuentos/${SLUG}-paso-${i + 1}.webp`),
  steps: [
    {
      title: 'Círculo de la cabeza',
      instruction:
        'Con lápiz muy suave trazá un círculo grandecito y redondeado en la parte superior central de la hoja para ubicar la cabeza de la princesita.',
      tip: 'Dejá buen aire arriba para la tiara con media luna y abajo para la falda larga.',
      action: 'suave'
    },
    {
      title: 'Cruz facial y tiara lunar',
      instruction:
        'Marcá la cruz curva apenas inclinada mirando un poquito hacia la derecha, sumá la orejita izquierda y dibujá arriba la silueta chiquita de la media luna de la tiara.',
      tip: 'Apoyá la curvita de la oreja bien abajo cerca de la mejilla.',
      action: 'suave'
    },
    {
      title: 'Volumen de la melena ondulada',
      instruction:
        'Rodeá la cabeza con líneas curvas suaves que bajen a ambos lados hasta la cintura para reservar el espacio amplio del cabello largo y ondulado.',
      tip: 'Dejá que las ondas se abran sueltas hacia afuera a la altura de los hombros.',
      action: 'suave'
    },
    {
      title: 'Torso, bracito y luna creciente',
      instruction:
        'Trazá el corpiño chiquito, la manguita izquierda con el brazo doblado hacia el frente y al lado un arco redondo para ubicar la luna creciente con su estrellita colgante.',
      tip: 'La luna se apoya suave frente al pecho con las puntas mirando hacia arriba y la derecha.',
      action: 'suave'
    },
    {
      title: 'Silueta acampanada de la falda',
      instruction:
        'Bajá dos curvas amplias desde la cintura hasta cerca del borde inferior y unilas con un arco ancho para armar la campana del vestido de gala.',
      tip: 'Como el vestido es largo, tapa los zapatitos y le da un porte muy sereno.',
      action: 'suave'
    },
    {
      title: 'Guías de volados y destellos',
      instruction:
        'Trazá dos líneas punteadas curvas cruzando la falda para ordenar las capas de volados y marcá con crucetas chiquitas dónde van a brillar las estrellitas del fondo.',
      tip: '¡Guías listas, Oli! Ahora pasá al lápiz normal para darle forma suave.',
      action: 'suave'
    },
    {
      title: 'Contorno de mejillas y orejita',
      instruction:
        'Con lápiz normal bocetá las mejillas redonditas, el mentón tierno y el contorno delicado de la orejita izquierda que asoma entre el pelo.',
      tip: 'Hacé el trazo liviano y continuo para que el rostro se vea bien dulce.',
      action: 'normal'
    },
    {
      title: 'Flequillo liviano en mechones',
      instruction:
        'Dibujá el flequillo aireado cayendo sobre la frente con mechoncitos finos curvados suave hacia la derecha.',
      tip: 'Dejá pequeñas ventanitas entre los mechones para darle movimiento.',
      action: 'normal'
    },
    {
      title: 'Ondas largas de la melena',
      instruction:
        'Bocetá la coronilla redondeada y toda la cascada de rulos suaves cayendo sobre la espalda y los hombros a ambos lados.',
      tip: 'Alterná curvas hacia adentro y hacia afuera para que el pelo parezca de nube.',
      action: 'normal'
    },
    {
      title: 'Arco base de la tiara lunar',
      instruction:
        'Trazá la base curva de la tiara apoyada sobre el cabello y definí la media luna chiquita que corona el centro.',
      tip: 'Seguí la curvatura de la cabeza para que la tiara quede bien asentada.',
      action: 'normal'
    },
    {
      title: 'Corpiño y manguitas fruncidas',
      instruction:
        'Dibujá el escote cuadradito suave, el corpiño ajustado y la manguita corta abullonada con sus voladitos en el hombro izquierdo.',
      tip: 'Usá curvas chiquitas en el borde de la manga para sugerir el elástico.',
      action: 'normal'
    },
    {
      title: 'Bracito y manito sosteniendo',
      instruction:
        'Bocetá el brazo izquierdo flexionado con delicadeza hacia el centro y las dos manitos suaves sosteniendo la base de la luna.',
      tip: 'Dibujá los deditos redondos y cortitos, bien tiernos.',
      action: 'normal'
    },
    {
      title: 'Luna creciente y estrella colgante',
      instruction:
        'Trazá el contorno gordito de la luna creciente apoyada en sus manos y dibujá la estrella de cinco puntas que cuelga de su punta superior.',
      tip: 'Redondeá apenas las puntitas de la estrella para que combine con el cuento.',
      action: 'normal'
    },
    {
      title: 'Sobrefaldón y vuelo superior',
      instruction:
        'Dibujá la abertura central en V del sobrefaldón y los primeros pliegues anchos bajando desde la cintura.',
      tip: 'Los pliegues acompañan la caída del vestido hacia cada costado.',
      action: 'normal'
    },
    {
      title: 'Capas medias de volados',
      instruction:
        'Bocetá la segunda hilera de volados ondeados abrazando ambos lados de la falda mientras dejan ver el panel central más clarito.',
      tip: 'Mantené las ondas amplias y parejas sin recargar demasiado todavía.',
      action: 'normal'
    },
    {
      title: 'Ruedo largo con puntillas',
      instruction:
        'Cerrá el boceto trazando la capa inferior del vestido con sus ondas largas y delicadas formando el ruedo completo.',
      tip: '¡Ya tenés toda la silueta armada! Ahora llega el trazo marrón definitivo.',
      action: 'normal'
    },
    {
      title: 'Ojitos grandes con brillos',
      instruction:
        'Con lápiz o fibra marrón delineá los dos ojos expresivos, pestañas superiores curvadas y los brillitos blancos bien nítidos en cada iris.',
      tip: 'Respetá esos puntos de luz sin rellenar para lograr una mirada mágica.',
      action: 'firme'
    },
    {
      title: 'Cejas, naricita y sonrisa serena',
      instruction:
        'Repasá las cejas finitas, el puntito suave de la nariz, la sonrisa cerrada dulce, las rayitas de rubor y la línea limpia de las mejillas.',
      tip: 'Una sonrisita sutil transmite toda la calma nocturna de esta princesa.',
      action: 'firme'
    },
    {
      title: 'Tiara lunar con filigranas',
      instruction:
        'Delineá firme la tiara dorada con sus rulitos delicados, bolitas chiquitas y la media luna central bien prolija.',
      tip: 'Afilá bien la punta o trazá despacio para que cada rulito quede limpio.',
      action: 'firme'
    },
    {
      title: 'Cabello sedoso y trencita lateral',
      instruction:
        'Repasá todos los mechones largos del cabello, el flequillo fino y la pequeña trenza o mechón recogido que sale al costado izquierdo.',
      tip: 'Alivianá la presión al final de cada rulo para lograr puntas delicadas.',
      action: 'firme'
    },
    {
      title: 'Corpiño, puntillas y manos',
      instruction:
        'Delineá el cuello con voladito, la manguita fruncida, el corpiño y ambas manos abrazando suave la luna.',
      tip: 'Las mini ondas seguiditas imitan puntilla fina al instante.',
      action: 'firme'
    },
    {
      title: 'Luna creciente y estrellita detallada',
      instruction:
        'Repasá con nitidez el contorno de la luna creciente, el ganchito superior y la estrella de cinco puntas que pende brillando.',
      tip: 'Dejá limpia la carita interna de la luna para que la luz se luzca.',
      action: 'firme'
    },
    {
      title: 'Capas de volados y estrellas del vestido',
      instruction:
        'Delineá todas las capas de volados con sus puntillas ondeadas, el panel central del vestido y las mini estrellitas repartidas sobre la tela.',
      tip: 'Seguí siempre el ritmo curvo del ruedo para que la pollera caiga natural.',
      action: 'firme'
    },
    {
      title: 'Destellos flotantes y goma limpia',
      instruction:
        'Sumá las estrellitas de cuatro puntas y puntitos flotando alrededor y borrá con suavidad cualquier resto de guía celeste.',
      tip: '¡Papel impecable! Ya podés pasar a pintar como acuarela de cuento.',
      action: 'goma'
    },
    {
      title: 'Piel durazno suave y rubor',
      instruction:
        'Pintá suave en durazno clarito el rostro, el cuello, la oreja y ambos brazos, y difuminá un rubor rosado tibio sobre las mejillas.',
      tip: 'Usá capas muy livianas para mantener esa dulzura pastel.',
      action: 'color'
    },
    {
      title: 'Ojos lavanda castaño y boquita',
      instruction:
        'Coloreá ambos iris en un tono violeta grisáceo oscuro arriba y malva claro abajo cuidando los brillos blancos, y tintá suave la sonrisa.',
      tip: 'Ese contraste suave hace que la mirada parezca reflejar la luna.',
      action: 'color'
    },
    {
      title: 'Cabello lavanda plateado',
      instruction:
        'Pintá toda la melena ondulada en lila grisáceo muy clarito con sombras lavanda en los rulos internos, dejando franjas blancas arriba como luz de luna.',
      tip: 'No cubras todo el blanco del papel: así el pelo brilla plateado.',
      action: 'color'
    },
    {
      title: 'Tiara, luna creciente y estrella doradas',
      instruction:
        'Iluminá la tiara lunar, la gran luna creciente de sus manos y la estrella colgante en amarillo manteca y dorado suave con reflejos bien claritos.',
      tip: 'Dejá el centro de la luna un poquito más claro para que parezca encendida.',
      action: 'color'
    },
    {
      title: 'Corpiño y capas lila del vestido',
      instruction:
        'Coloreá las manguitas, el corpiño y las capas superiores del vestido en lila pastel suave dejando crema clara en la parte central de la falda.',
      tip: 'Sombreá apenitas bajo cada volado para separar bien las telas.',
      action: 'color'
    },
    {
      title: 'Volados finales y halo lunar',
      instruction:
        'Terminá los volados inferiores alternando lavanda y crema marfil, pintá en dorado las estrellitas de la tela y del cielo, y sumá un halo tibio alrededor de la luna.',
      tip: '¡Mirá qué mágica quedó tu Princesa de la Luna, Oli! Pura paz de cuento.',
      action: 'color'
    }
  ],
  strokes: []
};
