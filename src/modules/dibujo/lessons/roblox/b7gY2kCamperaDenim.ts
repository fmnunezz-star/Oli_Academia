import type { DrawingLesson } from '../../types';

const ROBLOX_BOY_MATERIALS = [
  'Lápiz celeste o HB suave',
  'Lápiz 2B y goma blanca',
  'Microfibra o marcador negro fino',
  'Lápices o marcadores de colores'
];

const SLUG = 'chico-y2k-campera-denim';

/** Lección B7g: Chico Y2K en Campera Denim (30 micro-pasos) */
export const B7G_LESSON: DrawingLesson = {
  id: 'roblox-chico-y2k-campera-denim',
  code: 'B7g',
  levelId: 'nivel-roblox-chicos',
  order: 66,
  title: 'Chico Y2K en Campera Denim',
  subtitle: 'Avatar masculino Roblox con pelo ceniza, hebilla de estrella, campera de jean celeste y cadena cargo',
  emoji: '⭐',
  category: 'roblox-chicos',
  difficulty: 'Intermedio',
  durationMinutes: 24,
  materials: ROBLOX_BOY_MATERIALS,
  coverImage: `./images/dibujo/roblox/${SLUG}-paso-30.webp`,
  stepImages: Array.from({ length: 30 }, (_, i) => `./images/dibujo/roblox/${SLUG}-paso-${i + 1}.webp`),
  steps: [
    {
      title: 'Bloque guía de la cabeza',
      instruction:
        'Trazá con lápiz celeste un rectángulo redondeado suave para la cabeza del avatar Y2K, dejando aire arriba para el cabello en capas despeinado.',
      tip: 'Inclinar la línea inferior apenas aporta actitud canchera sin romper la forma Roblox.',
      action: 'suave'
    },
    {
      title: 'Eje, volumen ceniza y hebilla',
      instruction:
        'Marcá la vertical central, envolvé la coronilla con una elipse amplia para el flequillo y reservá un circulito arriba a la derecha para la hebilla de estrella.',
      tip: 'Anotar esa estrella desde el boceto te asegura dejarle un mechón prolijo de apoyo.',
      action: 'suave'
    },
    {
      title: 'Campera corta y remera interior',
      instruction:
        'Armá la caja ancha y un poco cortita de la campera denim y separá en el medio la franja vertical donde asoma la remera blanca.',
      tip: 'Una campera apenas más corta que la cintura estiliza el jean ancho estilo Y2K.',
      action: 'suave'
    },
    {
      title: 'Brazo suelto y brazo en la cadera',
      instruction:
        'Trazá la cápsula izquierda cayendo recta con la mano en C y doblá el brazo derecho hacia afuera para apoyar el puño con soltura cerca de la cadera.',
      tip: 'Ese quiebre del codo derecho le da muchísimo carisma a la silueta.',
      action: 'suave'
    },
    {
      title: 'Jeans anchos cargo en bloque',
      instruction:
        'Bajá dos columnas anchas desde la cintura abriéndose apenas hacia los botamangas para plantear el calce suelto de los pantalones.',
      tip: 'En la estética Y2K los pantalones son bien amplios desde la rodilla hacia abajo.',
      action: 'suave'
    },
    {
      title: 'Zapatillas retro y sombra base',
      instruction:
        'Agregá dos óvalos firmes para las zapatillas robustas y completá el apoyo con una elipse suave extendida por debajo del suelo.',
      tip: 'Dejá la puntera izquierda girada un poquito hacia afuera para acompañar el ángulo.',
      action: 'suave'
    },
    {
      title: 'Ojos celestes y sonrisa confiada',
      instruction:
        'Con grafito definí las mejillas suaves, dos ojos grandes brillantes de mirada serena, cejas finas livianas y una sonrisa cortita segura.',
      tip: 'Mantener los ojos levemente entrecerrados arriba da un aire tranquilo y moderno.',
      action: 'normal'
    },
    {
      title: 'Flequillo ceniza y hebilla estrella',
      instruction:
        'Dibujá el pelo despeinado de mechas suaves en la coronilla, el remolino superior y la hebilla plateada de estrella con su arco fino prendida del costado derecho.',
      tip: 'Apoyá la estrella inclinada sobre un mechón para que parezca sujeta de verdad.',
      action: 'normal'
    },
    {
      title: 'Puntas laterales y mechones finos',
      instruction:
        'Completá los mechones livianos que caen sobre las sienes y detrás de las orejas conectando el flequillo con la parte baja del rostro.',
      tip: 'Dejar pequeñas aberturas entre las mechas sobre la frente aporta frescura.',
      action: 'normal'
    },
    {
      title: 'Remera blanca y borde interior',
      instruction:
        'Trazá el cuello redondo de la remera blanca, la caída lisa por el centro y el ruedo apenas más largo que asoma debajo de la campera.',
      tip: 'Un pliegue suave al costado del ruedo evita que se vea totalmente rígida.',
      action: 'normal'
    },
    {
      title: 'Campera denim con cuello y botones',
      instruction:
        'Definí el cuello doblado, las costuras verticales del denim, ambos bolsillos de pecho con solapa, los botoncitos metálicos y el parche de estrella en el pecho derecho.',
      tip: 'No te olvides de la estrella chiquita blanca cosida en el bolsillo derecho: es el sello Y2K.',
      action: 'normal'
    },
    {
      title: 'Brazo izquierdo y mano clásica C',
      instruction:
        'Armá la manga izquierda de jean con costura en el hombro, puño abotonado y la manito clásica Roblox en forma de C mirando al frente.',
      tip: 'Marcá bien la curva interna de la C para respetar la forma de bloque suave.',
      action: 'normal'
    },
    {
      title: 'Brazo derecho en la cadera',
      instruction:
        'Bocetá la manga derecha doblada en el codo con arrugas suaves, el puño abierto y la mano descansando relajada frente al bolsillo derecho.',
      tip: 'Mostrá el ancho de la muñeca saliendo apenas del puño denim.',
      action: 'normal'
    },
    {
      title: 'Pierna izquierda del jean cargo',
      instruction:
        'Dibujá el desgaste suave en el muslo, el bolsillo lateral inclinado, los pliegues holgados junto al tobillo y la costura gruesa del ruedo.',
      tip: 'Un par de rayitas horizontales en la rodilla ya sugieren el efecto jean gastado.',
      action: 'normal'
    },
    {
      title: 'Pierna derecha, cadena y estrella',
      instruction:
        'Trazá la pierna derecha con el bolsillo cargo lateral, la estrellita blanca cerca de la rodilla y los eslabones curvos de la cadena colgando de la cadera.',
      tip: 'Armá la cadena con óvalos chiquitos encadenados en una curva suelta.',
      action: 'normal'
    },
    {
      title: 'Zapatillas retro con franjas',
      instruction:
        'Cerrá ambos pies con zapatillas robustas de puntera ancha, paneles laterales celestes, suelas gruesas y cordones cortos horizontales.',
      tip: 'Hacé las suelas bien firmes para balancear el volumen de los jeans anchos.',
      action: 'normal'
    },
    {
      title: 'Entintado del rostro Y2K',
      instruction:
        'Con microfibra negra pasá en limpio las mejillas, el contorno superior de ambos ojos, los brillos, las cejas y la sonrisa canchera.',
      tip: 'Usá trazo firme en la pestaña superior y bien fino abajo para una mirada limpia.',
      action: 'firme'
    },
    {
      title: 'Entintado de pelo y hebilla estrella',
      instruction:
        'Remarcá cada mecha despeinada, los flequillos livianos y la hebilla plateada de estrella cuidando que sus cinco puntas queden prolijas.',
      tip: 'Levantá la punta de la microfibra rápido en los extremos del cabello.',
      action: 'firme'
    },
    {
      title: 'Entintado de la campera y remera',
      instruction:
        'Entintá el cuello doblado, las solapas de los bolsillos, las costuras dobles del frente, los botoncitos, la estrella del bolsillo y la remera interior.',
      tip: 'No remarques demasiado las líneas internas de costura para conservar un aire liviano.',
      action: 'firme'
    },
    {
      title: 'Entintado del brazo y mano en C',
      instruction:
        'Definí en tinta la manga izquierda recta, el puño con botón y las curvas parejas de la mano en C.',
      tip: 'Verificá que la línea del hombro conecte limpia con la silueta del torso.',
      action: 'firme'
    },
    {
      title: 'Entintado del brazo derecho',
      instruction:
        'Pasá en limpio la manga derecha flexionada, el codo redondeado, el puño y la mano descansando sobre la cadera.',
      tip: 'Cortá las costuras de la campera y del pantalón justo donde pasa el antebrazo.',
      action: 'firme'
    },
    {
      title: 'Entintado del jean, cadena y estrella',
      instruction:
        'Remarcá las piernas anchas, los bolsillos cargo, la cadena metálica eslabón por eslabón, el parche de estrella en la rodilla y los dobleces inferiores.',
      tip: 'Dibujar los eslabones bien pegaditos con punta fina deja una cadena súper detallada.',
      action: 'firme'
    },
    {
      title: 'Entintado final de las zapatillas',
      instruction:
        'Entintá ambas zapatillas retro con sus bandas celestes, cordones y suelas anchas antes de borrar las guías.',
      tip: 'Chequeá que las líneas de la suela apoyen parejas sobre la línea del piso.',
      action: 'firme'
    },
    {
      title: 'Borrado limpio de líneas guía',
      instruction:
        'Con la goma blanca quitá todo el lápiz celeste y el grafito residual hasta dejar nítido el dibujo Y2K sobre el papel crema.',
      tip: 'Borrá despacio alrededor de la cadena para no arrastrar restos de tinta fresca.',
      action: 'goma'
    },
    {
      title: 'Piel suave y ojos azul acero',
      instruction:
        'Coloreá rostro y cuello en durazno claro, difuminá un rubor sutil bajo los ojos y pintá los iris en azul acero degradado con brillos blancos.',
      tip: 'La paleta fría del ojo combina perfecto con la campera denim celeste.',
      action: 'color'
    },
    {
      title: 'Cabello ceniza y hebilla plata',
      instruction:
        'Pintá el pelo en rubio ceniza plata con sombras gris cálido suave bajo el flequillo y reservá brillo metálico claro en la hebilla de estrella.',
      tip: 'Dejar la parte superior casi color crema hace que las capas brillen con naturalidad.',
      action: 'color'
    },
    {
      title: 'Campera denim pastel y remera',
      instruction:
        'Rellená la campera y sus mangas en celeste denim lavado dejando la estrella blanca del bolsillo y la remera limpias, y pintá los botones en bronce suave.',
      tip: 'Sombrear los costados del denim con trazos diagonales imita la textura real del jean.',
      action: 'color'
    },
    {
      title: 'Jeans cargo gris azulado y cadena',
      instruction:
        'Coloreá ambos jeans en gris pizarra azulado con desgaste más claro en el centro de los muslos, estrella blanca intacta y gris plata en la cadena.',
      tip: 'Esas zonas gastadas suaves en el muslo le dan un toque súper realista de denim.',
      action: 'color'
    },
    {
      title: 'Zapatilla izquierda celeste y crema',
      instruction:
        'Pintá las franjas de la zapatilla izquierda en celeste pastel manteniendo la puntera, los cordones y la suela en crema con una sombra liviana.',
      tip: 'Mantener las suelas casi blancas hace resaltar el calzado contra la sombra.',
      action: 'color'
    },
    {
      title: 'Zapatilla derecha y sombra final',
      instruction:
        'Completá el color de la zapatilla derecha en espejo y rellená la elipse inferior con grafito horizontal suave para apoyar firme al chico Y2K.',
      tip: 'Revisá que las dos estrellas blancas y la hebilla se destaquen bien limpias.',
      action: 'color'
    }
  ],
  strokes: []
};
