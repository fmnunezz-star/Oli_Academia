import type { DrawingLesson } from '../../types';

const ROBLOX_OUTFIT_MATERIALS = [
  'Lápiz celeste o HB suave',
  'Lápiz 2B y goma blanca',
  'Microfibra o marcador negro fino',
  'Lápices o marcadores de colores'
];

const SLUG = 'outfit-jardinera-denim-dulce';

/** Lección B5g: Jardinera Denim Dulce (30 micro-pasos) */
export const B5G_LESSON: DrawingLesson = {
  id: `roblox-${SLUG}`,
  code: 'B5g',
  levelId: 'nivel-roblox-ropa',
  order: 46,
  title: 'Jardinera Denim Dulce',
  subtitle: 'Jardinera de jean celeste con arándanos bordados, remera crema de mangas globo, medias rayadas y zapatillas de lona',
  emoji: '🫐',
  category: 'roblox-ropa',
  difficulty: 'Base',
  durationMinutes: 22,
  materials: ROBLOX_OUTFIT_MATERIALS,
  coverImage: `./images/dibujo/roblox/${SLUG}-paso-30.webp`,
  stepImages: Array.from({ length: 30 }, (_, i) => `./images/dibujo/roblox/${SLUG}-paso-${i + 1}.webp`),
  steps: [
    {
      title: 'Cabeza del maniquí y línea central',
      instruction:
        'Trazá con lápiz celeste suave el bloque redondeado de la cabeza sin rostro, su arco superior y la línea de eje vertical que atraviesa la pechera y el short.',
      tip: 'Alinear el eje te ayuda a centrar el bolsillo del pecho y el par de arándanos bordados.',
      action: 'suave'
    },
    {
      title: 'Pechera de jean y bolsillo cuadrado',
      instruction:
        'Ubicá el trapecio del torso para la pechera de la jardinera y dibujá un cuadrado punteado en el medio para reservar el bolsillo con bordado.',
      tip: 'Dejá visibles los dos ángulos superiores donde después se engancharán los tiradores.',
      action: 'suave'
    },
    {
      title: 'Short de jean con botamangas',
      instruction:
        'Debajo de la cintura abrí un trapecio corto dividido en dos muslos anchos para marcar el volumen clásico de la jardinera denim con puño doblado.',
      tip: 'Hacé el borde doblado apenas más ancho que el muslo para mostrar el grosor del jean.',
      action: 'suave'
    },
    {
      title: 'Mangas cortas globo y brazos C',
      instruction:
        'Agregá un círculo a cada hombro para las mangas globo de la remera crema y bajá cápsulas finas hasta los círculos guía de las manos C blancas.',
      tip: 'El contraste entre la manga globito y el brazo fino le da mucha dulzura al conjunto.',
      action: 'suave'
    },
    {
      title: 'Piernas cuadradas y altura de medias',
      instruction:
        'Prolongá los bloques sólidos de las piernas Roblox debajo del short de jean dejando lugar en la parte baja para las medias cortas a rayas.',
      tip: 'Marcá con suavidad la línea horizontal de ambas rodillas justo sobre el borde de las medias.',
      action: 'suave'
    },
    {
      title: 'Zapatillas de lona y elipse del piso',
      instruction:
        'Cerrá las piernas con dos cajas redondeadas para las zapatillas bajas de lona y encerrá ambos pies dentro de una elipse punteada de sombra en el suelo.',
      tip: 'Asegurate de que ambas punteras miren con naturalidad hacia adelante.',
      action: 'suave'
    },
    {
      title: 'Contorno liso de la cabeza',
      instruction:
        'Con lápiz de grafito suavizá el contorno completo de la cabeza redondeada del maniquí cuidando que los costados queden bien equilibrados.',
      tip: 'No marques facciones ni cabello para que destaque cada detalle de la jardinera.',
      action: 'normal'
    },
    {
      title: 'Remera crema y mangas rizadas',
      instruction:
        'Dibujá el cuello redondo acanalado de la remera crema, las dos mangas globo con líneas finitas de tejido y los puños ondulados tipo lechuga sobre el brazo.',
      tip: 'Hacé ondas pequeñitas en el borde de cada manga para transmitir un acabado liviano.',
      action: 'normal'
    },
    {
      title: 'Tiradores, broches y arándanos bordados',
      instruction:
        'Bocetá los dos tiradores rectos sobre los hombros con sus hebillas metálicas y botones redondos, la pechera con pespunte y el bolsillo con dos arándanos y sus hojitas.',
      tip: 'Superponé apenas un arándano delante del otro para dar volumen inmediato al bordado.',
      action: 'normal'
    },
    {
      title: 'Short de jean, bolsillos y botamangas',
      instruction:
        'Armá la cintura con presillas, la bragueta simulada, los bolsillos curvos laterales con botón metálico, costuras pespunteadas y los dos puños doblados abajo.',
      tip: 'Agregá arrugas cortitas saliendo de la entrepierna para que la tela parezca jean real.',
      action: 'normal'
    },
    {
      title: 'Antebrazo y mano izquierda',
      instruction:
        'Trazá el brazo izquierdo blanco del maniquí desde debajo de la manga globo con la articulación del codo, muñeca y mano C limpia.',
      tip: 'Usá rectas suaves en los costados del brazo para conservar el estilo de juguete articulado.',
      action: 'normal'
    },
    {
      title: 'Antebrazo y mano derecha',
      instruction:
        'Completá el brazo derecho inclinado apenas hacia afuera con su anilla de muñeca y la mano C en perspectiva frontal.',
      tip: 'Revisá que las dos manos mantengan un grosor similar.',
      action: 'normal'
    },
    {
      title: 'Bloques de piernas y rodillas',
      instruction:
        'Definí las aristas rectas y el bisel lateral de las dos piernas blancas que asoman entre el dobladillo del short y las medias.',
      tip: 'Dejar un plano lateral bien claro acentúa al toque el carácter Roblox.',
      action: 'normal'
    },
    {
      title: 'Media izquierda y zapatilla de lona',
      instruction:
        'Dibujá la media izquierda acanalada con dos rayitas finas cerca del borde superior y la zapatilla de lona celeste con puntera blanca, cordones y lazo.',
      tip: 'Hacé el lazo bien redondito encima del empeine para sumar encanto escolar.',
      action: 'normal'
    },
    {
      title: 'Media derecha y zapatilla de lona',
      instruction:
        'Repetí la media derecha a la misma altura y armá la segunda zapatilla de lona con cordones cruzados, ojales discretos y suela plana blanca.',
      tip: 'Alineá los talones con la elipse del suelo para que el peso caiga equilibrado.',
      action: 'normal'
    },
    {
      title: 'Refinado de pespuntes y sombra del suelo',
      instruction:
        'Sumá los últimos puntitos de costura en los dobladillos y la pechera y definí el óvalo suave de la sombra debajo de las dos zapatillas.',
      tip: 'Unos pocos pespuntes cortitos bastan para que la jardinera se reconozca como denim.',
      action: 'normal'
    },
    {
      title: 'Entintado del contorno de la cabeza',
      instruction:
        'Con microfibra negra pasá en limpio todo el perímetro liso de la cabeza redondeada buscando curvas limpias sin cortes.',
      tip: 'Respirá tranquilo y trazá cada costado en un solo gesto continuo.',
      action: 'firme'
    },
    {
      title: 'Entintado de remera, pechera y arándanos',
      instruction:
        'Repasá el cuello y mangas de la remera crema, los tiradores con broches metálicos, la pechera y el bolsillo con los dos arándanos y sus hojitas.',
      tip: 'Trabajá despacio sobre las hebillas y los arándanos para no cerrar los brillos.',
      action: 'firme'
    },
    {
      title: 'Entintado del short y botamangas',
      instruction:
        'Entintá la pretina, las presillas, los bolsillos curvos, la costura central y los dos dobladillos gruesos del short de jean.',
      tip: 'Usá un trazo algo más liviano en las líneas de pespunte interior.',
      action: 'firme'
    },
    {
      title: 'Entintado de brazo y mano izquierda',
      instruction:
        'Pasá en limpio el antebrazo izquierdo, la marca suave del codo, la muñeca y la mano C izquierda.',
      tip: 'Cuidá que el puño rizado crema quede por delante del inicio del brazo.',
      action: 'firme'
    },
    {
      title: 'Entintado de brazo y mano derecha',
      instruction:
        'Entintá el antebrazo derecho, su articulación, la anilla de muñeca y la curva completa de la mano C derecha.',
      tip: 'Mantené limpio el interior blanco de las pinzas.',
      action: 'firme'
    },
    {
      title: 'Entintado de pierna y zapatilla izquierda',
      instruction:
        'Remarcá las aristas de la pierna izquierda, la media rayada y la zapatilla izquierda con sus cordones, lazo y puntera blanca.',
      tip: 'Dejá sin entintar el centro blanco de los cordones para que se lean con claridad.',
      action: 'firme'
    },
    {
      title: 'Entintado de pierna y zapatilla derecha',
      instruction:
        'Cerrá la tinta con la pierna derecha completa, su media acanalada y la zapatilla derecha de lona con lazo y suela firme.',
      tip: 'Marcá con nitidez el borde inferior de la suela para apoyar el maniquí.',
      action: 'firme'
    },
    {
      title: 'Borrado de las guías celestes',
      instruction:
        'Con la goma blanca limpiá todas las líneas celestes y el grafito sobrante hasta que la jardinera quede perfecta en tinta limpia.',
      tip: 'Borrá en movimientos suaves cerca de las puntillas de las mangas.',
      action: 'goma'
    },
    {
      title: 'Sombra fría en cabeza y brazos',
      instruction:
        'Sombreá suavemente los laterales y la base de la cabeza blanca junto con las caras internas de ambos brazos y manos C en gris muy tenue.',
      tip: 'Un sombreado ligero hace resaltar los colores pasteles de la prenda.',
      action: 'color'
    },
    {
      title: 'Remera crema acanalada',
      instruction:
        'Pintá el cuello y ambas mangas globo en amarillo crema manteca reforzando con beige suave las sombras bajo los tiradores y en los puños rizados.',
      tip: 'Seguí las rayitas del tejido para sumar textura delicada.',
      action: 'color'
    },
    {
      title: 'Jardinera denim celeste y arándanos',
      instruction:
        'Coloreá la pechera, los tiradores y el short en jean celeste lavado con trazos inclinados, hebillas en gris claro, arándanos en azul violeta y hojitas verdes.',
      tip: 'Dejá el medio de los muslos un poco más claro para lograr el típico desgaste denim.',
      action: 'color'
    },
    {
      title: 'Piernas blancas y medias rayadas',
      instruction:
        'Sombreá los biseles de las piernas blancas en gris suave, rellená las medias en crema claro y trazá las dos rayitas de cada media en azul bígaro pastel.',
      tip: 'Unos palitos verticales muy finitos sugieren el punto suave del algodón.',
      action: 'color'
    },
    {
      title: 'Zapatilla izquierda celeste y blanca',
      instruction:
        'Pintá la lona de la zapatilla izquierda en celeste cielo pastel manteniendo blancos la puntera, los cordones y la suela, con una sombrita gris mínima en la base.',
      tip: 'Dejar la puntera blanca bien limpia le da al toque el estilo clásico de lona.',
      action: 'color'
    },
    {
      title: 'Zapatilla derecha y sombra del suelo',
      instruction:
        'Completá la zapatilla derecha en celeste y blanco, sumá el óvalo gris horizontal bajo los dos pies y revisá el brillo de los arándanos del bolsillo.',
      tip: 'La repetición del celeste arriba y en las zapatillas equilibra todo el outfit.',
      action: 'color'
    }
  ],
  strokes: []
};
