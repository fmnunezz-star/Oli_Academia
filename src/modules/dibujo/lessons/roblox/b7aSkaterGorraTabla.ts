import type { DrawingLesson } from '../../types';

const ROBLOX_BOY_MATERIALS = [
  'Lápiz celeste o HB suave',
  'Lápiz 2B y goma blanca',
  'Microfibra o marcador negro fino',
  'Lápices o marcadores de colores'
];

const SLUG = 'chico-skater-gorra-tabla';

/** Lección B7a: Skater con Gorra y Tabla (30 micro-pasos) */
export const B7A_LESSON: DrawingLesson = {
  id: 'roblox-chico-skater-gorra-tabla',
  code: 'B7a',
  levelId: 'nivel-roblox-chicos',
  order: 60,
  title: 'Skater con Gorra y Tabla',
  subtitle: 'Avatar masculino Roblox con gorra pastel hacia atrás, remera ranglán, pantalón cargo y tabla de skate',
  emoji: '🛹',
  category: 'roblox-chicos',
  difficulty: 'Intermedio',
  durationMinutes: 24,
  materials: ROBLOX_BOY_MATERIALS,
  coverImage: `./images/dibujo/roblox/${SLUG}-paso-30.webp`,
  stepImages: Array.from({ length: 30 }, (_, i) => `./images/dibujo/roblox/${SLUG}-paso-${i + 1}.webp`),
  steps: [
    {
      title: 'Bloque redondeado de la cabeza',
      instruction:
        'Con lápiz celeste suave trazá un rectángulo ancho de esquinas bien redondeadas para plantear la cabeza cilíndrica del chico skater en la zona alta central.',
      tip: 'Dejá bastante margen arriba para la copa de la gorra y abajo para toda la tabla apoyada.',
      action: 'suave'
    },
    {
      title: 'Cruz facial y gorra hacia atrás',
      instruction:
        'Marcá la cruz guía sobre el rostro, rodeá la coronilla con un óvalo amplio para la gorra dada vuelta y sumá la elipse lateral derecha donde cae la visera.',
      tip: 'Inclinar la visera hacia abajo y afuera le da ese aire relajado típico de los skaters Roblox.',
      action: 'suave'
    },
    {
      title: 'Caja recta del torso y hombros',
      instruction:
        'Trazá debajo de la cabeza una línea horizontal de hombros y bajá un bloque rectangular casi recto para el torso masculino del avatar.',
      tip: 'Los chicos Roblox mantienen la cintura firme y ancha, sin afinar los costados como en una silueta femenina.',
      action: 'suave'
    },
    {
      title: 'Brazos en cápsula y manito en C',
      instruction:
        'Sacá dos cápsulas hacia afuera para los brazos: el izquierdo termina en una manito en C abierta y el derecho se apoya sobre la elipse que sostiene la tabla.',
      tip: 'Controlá que los hombros queden simétricos antes de bajar ambos antebrazos.',
      action: 'suave'
    },
    {
      title: 'Piernas cargo y zapatillas anchas',
      instruction:
        'Bajá dos trapecios gruesos separados por un espacio angosto para las piernas del pantalón cargo y apoyá dos óvalos chatos para las zapatillas skate.',
      tip: 'Las piernas Roblox abren apenas hacia los tobillos para que la postura se sienta firme y canchera.',
      action: 'suave'
    },
    {
      title: 'Tabla inclinada y sombra del piso',
      instruction:
        'Agregá un rectángulo largo bien redondeado inclinado junto al costado derecho para la tabla de skate y cerrá con la elipse de sombra bajo ambos pies y la tabla.',
      tip: 'La punta inferior de la tabla apoya casi en la misma altura que las suelas para respetar el suelo.',
      action: 'suave'
    },
    {
      title: 'Rostro, ojos avellana y sonrisa',
      instruction:
        'Con lápiz de grafito suavizá la mandíbula redondeada, dibujá dos ojos redondos brillantes sobre la horizontal guía, cejas livianas y una sonrisa simpática.',
      tip: 'Un brillo circular chiquito en la parte alta de cada ojo enciende al instante la expresión amigable.',
      action: 'normal'
    },
    {
      title: 'Flequillo castaño y patillas',
      instruction:
        'Construí los mechones despeinados del flequillo cayendo entre los ojos y abrí puntitas cortas a ambos costados de la frente y junto a las orejas.',
      tip: 'Hacé puntas de distintos largos para que el pelo varonil se vea suelto y natural.',
      action: 'normal'
    },
    {
      title: 'Gorra trasera, broche y mechón superior',
      instruction:
        'Definí el borde curvo de la gorra verde menta y crema, la tira trasera con cuatro agujeritos, el mechón rebelde que asoma por la abertura y la visera hacia la derecha.',
      tip: 'Esas costuras suaves en los paneles de la gorra suman muchísimo detalle con pocas líneas.',
      action: 'normal'
    },
    {
      title: 'Remera ranglán y mangas cortas',
      instruction:
        'Dibujá el cuello redondo, las diagonales que separan las mangas ranglán del cuerpo crema y los pliegues suaves del ruedo sobre la cadera.',
      tip: 'Curvá apenas el borde inferior de la remera para acompañar el volumen del bloque.',
      action: 'normal'
    },
    {
      title: 'Brazo izquierdo, manga larga y mano C',
      instruction:
        'Bocetá la manga corta azul grisáceo, la manga larga blanca que sale por debajo con pliegues en el puño y la mano clásica Roblox en forma de C.',
      tip: 'Marcá el grosor interior de la C para que la mano parezca de juguete en 3D.',
      action: 'normal'
    },
    {
      title: 'Brazo derecho sujetando la tabla',
      instruction:
        'Trazá la manga ranglán derecha, la manga blanca interior y los dedos redondeados de la mano apoyados justo encima del canto superior de la tabla.',
      tip: 'Donde la mano tapa el borde del skate, interrumpí la línea de la tabla para dar profundidad.',
      action: 'normal'
    },
    {
      title: 'Pierna izquierda del pantalón cargo',
      instruction:
        'Definí el bolsillo lateral con tapita, el cierre central, la arruga de la rodilla y los dobleces flojos del botamanga sobre la zapatilla izquierda.',
      tip: 'Hacé pequeñas curvas apiladas cerca del tobillo para transmitir el peso de la tela cargo.',
      action: 'normal'
    },
    {
      title: 'Pierna derecha del pantalón cargo',
      instruction:
        'Completá la pierna derecha simétrica con su bolsillo lateral derecho, costuras verticales internas y los pliegues que caen antes del borde inferior.',
      tip: 'Chequeá que las dos rodillas queden alineadas horizontalmente.',
      action: 'normal'
    },
    {
      title: 'Tabla de skate con ejes y ruedas',
      instruction:
        'Dibujá el canto de madera de la tabla, la franja diagonal limpia en la base y los dos ejes metálicos con cuatro rueditas en perspectiva inclinada.',
      tip: 'Alineá los dos ejes paralelos al ancho inclinado de la tabla para que no se vean chuecos.',
      action: 'normal'
    },
    {
      title: 'Zapatillas skate y cordones',
      instruction:
        'Cerrá la base con las zapatillas bajas de puntera blanca, suela gruesa rayada, lengüeta acolchada y dos tiras suaves de cordones en cada empeine.',
      tip: 'Apoyá los talones dentro de la elipse guía del suelo para que el skater no flote.',
      action: 'normal'
    },
    {
      title: 'Entintado de la cara y sonrisa',
      instruction:
        'Con microfibra negra pasá en limpio el contorno de las mejillas, las pestañas superiores gruesas, los iris, las cejas cortas y la boquita curva.',
      tip: 'Dejá el rubor sin línea de tinta para pintarlo después con lápiz suave.',
      action: 'firme'
    },
    {
      title: 'Entintado de pelo, gorra y visera',
      instruction:
        'Entintá cada mechón del flequillo, el pelo que escapa por la abertura trasera, el botón superior, el broche ajustable y la visera lateral de la gorra.',
      tip: 'Trabajá con pulso liviano las costuras internas para que resalte el borde exterior.',
      action: 'firme'
    },
    {
      title: 'Entintado del torso ranglán',
      instruction:
        'Repasá el cuello redondo, las líneas ranglán de las mangas, el centro crema de la remera y los pliegues livianos cercanos a la cintura.',
      tip: 'Usá un trazo continuo en los costados del cuerpo para mantener la firmeza Roblox.',
      action: 'firme'
    },
    {
      title: 'Entintado de brazos, manos y mangas',
      instruction:
        'Definí en tinta los bordes de ambas mangas dobles, la mano izquierda en C y los nudillos suaves de la mano derecha agarrando la tabla.',
      tip: 'Frená la microfibra donde la manga corta se superpone con la blanca interior.',
      action: 'firme'
    },
    {
      title: 'Entintado del pantalón cargo',
      instruction:
        'Pasá en limpio la bragueta, las costuras de los costados, los bolsillos cargo con solapa y las arrugas anchas sobre las zapatillas.',
      tip: 'Variá apenas el grosor en los dobleces inferiores para dar peso al pantalón.',
      action: 'firme'
    },
    {
      title: 'Entintado de la tabla y ruedas',
      instruction:
        'Remarcá el contorno paralelo de la tabla, el grosor del borde, la banda diagonal, los dos ejes y las cuatro rueditas redondas.',
      tip: 'Podés girar la hoja para trazar los laterales largos de la tabla de una sola pasada.',
      action: 'firme'
    },
    {
      title: 'Entintado final de las zapatillas',
      instruction:
        'Entintá ambas zapatillas skate con sus punteras redondeadas, suelas planas, lengüetas y cordones prolijos sin tocar la sombra del piso.',
      tip: 'Revisá que ninguna línea clave del calzado haya quedado solo en grafito.',
      action: 'firme'
    },
    {
      title: 'Limpieza de guías y grafito',
      instruction:
        'Con la goma blanca borrá con suavidad todas las líneas celestes y el lápiz sobrante hasta dejar el dibujo en tinta limpia sobre el papel crema.',
      tip: 'Sostené la hoja plana con la otra mano para no arrugar las esquinas al borrar.',
      action: 'goma'
    },
    {
      title: 'Piel cálida, rubor y ojos avellana',
      instruction:
        'Pintá la cara y el cuello en tono durazno claro, aplicá rubor suave bajo los ojos y rellená ambos iris en marrón avellana degradado respetando los brillos.',
      tip: 'Dejá una sombrita apenas más oscura debajo del flequillo para sumar volumen.',
      action: 'color'
    },
    {
      title: 'Cabello castaño y gorra menta',
      instruction:
        'Coloreá el cabello en castaño medio con luces cálidas arriba y alterná verde menta pastel con paneles crema en la gorra y su visera trasera.',
      tip: 'Mantené el broche trasero en beige claro para separarlo del pelo castaño.',
      action: 'color'
    },
    {
      title: 'Remera ranglán y manos',
      instruction:
        'Pintá las mangas cortas y el cuello en azul petróleo pastel, conservá crema suave en el pecho y blanco grisáceo en las mangas interiores, sumando piel en ambas manos.',
      tip: 'Reforzá el pliegue interior de las mangas con un gris celeste súper delicado.',
      action: 'color'
    },
    {
      title: 'Pantalón cargo gris topo',
      instruction:
        'Rellená las dos piernas del cargo con gris topo cálido parejo, oscureciendo la entrepierna, debajo de las solapas de los bolsillos y cerca de las arrugas.',
      tip: 'Trazar en diagonal suave imita perfecto la textura de lápiz de color en cuaderno.',
      action: 'color'
    },
    {
      title: 'Tabla durazno y celeste',
      instruction:
        'Pintá la tabla de skate en durazno pastel con la franja diagonal celeste, los ejes en gris plata suave y las rueditas en crema cálido.',
      tip: 'El toque durazno de la tabla equilibra genial con los tonos fríos de la gorra y la remera.',
      action: 'color'
    },
    {
      title: 'Zapatillas menta y sombra final',
      instruction:
        'Coloreá las capelladas de las zapatillas en verde menta pastel dejando punteras y suelas blancas, y terminá el óvalo del suelo con grafito suave horizontal.',
      tip: 'Difuminá apenas los bordes exteriores de la sombra para apoyar bien al skater en la hoja.',
      action: 'color'
    }
  ],
  strokes: []
};
