import type { DrawingLesson } from '../../types';

const ROBLOX_SCENE_MATERIALS = [
  'Lápiz celeste o HB suave',
  'Lápiz 2B y goma blanca',
  'Microfibra o marcador negro fino',
  'Lápices o marcadores de colores'
];

const SLUG = 'escena-cafe-gatitos-dulce';

/** Lección B10d: Café de Gatitos Dulce (30 micro-pasos) */
export const B10D_LESSON: DrawingLesson = {
  id: 'roblox-escena-cafe-gatitos-dulce',
  code: 'B10d',
  levelId: 'nivel-roblox-escenas',
  order: 93,
  title: 'Café de Gatitos Dulce',
  subtitle: 'Cafetería pastel en esquina con orejas de gato en el techo, toldo rayado, vitrina dulce y dos gatitos',
  emoji: '🧁',
  category: 'roblox-escenas',
  difficulty: 'Avanzado',
  durationMinutes: 30,
  materials: ROBLOX_SCENE_MATERIALS,
  coverImage: `./images/dibujo/roblox/${SLUG}-paso-30.webp`,
  stepImages: Array.from({ length: 30 }, (_, i) => `./images/dibujo/roblox/${SLUG}-paso-${i + 1}.webp`),
  steps: [
    {
      title: 'Patio en rombo y borde de tierra',
      instruction:
        'Con lápiz celeste suave trazá el rombo ancho de la vereda y bajá tres aristas cortas para definir el espesor del bloque flotante.',
      tip: 'Este diorama es más alargado hacia los costados, así que mantené los ángulos abiertos y cómodos.',
      action: 'suave'
    },
    {
      title: 'Cubo central de la cafetería',
      instruction:
        'En el centro del patio apoyá el bloque en esquina del local con dos muros visibles: el izquierdo reservado a la vitrina y el derecho a la puerta y ventana.',
      tip: 'Dejá bastante margen frente al muro izquierdo para acomodar las mesitas de afuera.',
      action: 'suave'
    },
    {
      title: 'Azotea plana y par de orejas de gato',
      instruction:
        'Cerrá el techo chato con un rombo superior paralelo al piso y apoyá arriba dos triángulos redondeados bien simpáticos como orejas de gatito.',
      tip: 'Incliná la oreja izquierda y la derecha siguiendo la misma línea del frente del techo.',
      action: 'suave'
    },
    {
      title: 'Toldo inclinado y cartelito colgante',
      instruction:
        'Sacá dos planos inclinados hacia afuera para el toldo que rodea la esquina y colgá del costado izquierdo un rectángulo chiquito para el cartel con patita.',
      tip: 'Prolongar el toldo un poquito más allá de las paredes da sombra y encanto de café europeo.',
      action: 'suave'
    },
    {
      title: 'Mesitas redondas y canteros con flores',
      instruction:
        'Ubicá dos óvalos chicos en la vereda izquierda para las mesas, más un par de cajas cuadradas contra las esquinas del local para los maceteros frondosos.',
      tip: 'Al dejar espacio entre ambas mesas el patio respira y se entiende mejor la circulación.',
      action: 'suave'
    },
    {
      title: 'Dos gatitos y camarera con bandeja',
      instruction:
        'Frente a la entrada trazá dos óvalos bajitos para los gatitos descansando y a la derecha marcá la cabeza y torso del avatar llevando una bandeja.',
      tip: 'Alineá los pies del personaje sobre las mismas diagonales del empedrado.',
      action: 'suave'
    },
    {
      title: 'Cornisa del techo y orejas esculpidas',
      instruction:
        'Con grafito definí el borde hundido de la terraza superior, el grosor crema del borde y el hueco interno rosado de ambas orejas de gato.',
      tip: 'Darle un canto visible a cada oreja las vuelve tridimensionales en lugar de planas.',
      action: 'normal'
    },
    {
      title: 'Franjas y ondas festoneadas del toldo',
      instruction:
        'Dividí el toldo en rayas paralelas iguales y redondeá cada punta inferior formando un volado de curvas suaves alrededor de toda la esquina.',
      tip: 'Hacé coincidir cada curva del borde inferior con una franja para que el toldo quede impecable.',
      action: 'normal'
    },
    {
      title: 'Cartel de huella y mostrador de dulces',
      instruction:
        'Dibujá la varilla con la patita de gato en el cartel —sin palabras— y dentro de la ventana abierta acomodá tres donas glaseadas y tres cupcakes con crema.',
      tip: 'Sugerir las donas y los cupcakes con arcos simples los mantiene tiernos y muy legibles.',
      action: 'normal'
    },
    {
      title: 'Entrada abierta y ventana cuadrada',
      instruction:
        'Definí el marco de la puerta dejando ver un pedacito del piso de madera y mostrador interior, los ladrillos bajos pastel y la ventana en cruz de la derecha.',
      tip: 'Mostrar un rincón adentro del local hace que el dibujo parezca una casita de muñecas.',
      action: 'normal'
    },
    {
      title: 'Dos jardineras cuadradas con florecitas',
      instruction:
        'Bocetá las macetas bajas a cada extremo del local y llenalas de arbustos redondos con florcitas de cinco pétalos y hojitas asomando.',
      tip: 'Intercalá hojas más grandes en el borde para tapar apenas el borde recto de la maceta.',
      action: 'normal'
    },
    {
      title: 'Mesitas de café y cuatro banquitos',
      instruction:
        'Terminá las dos mesitas redondas con pata central, una taza humeante en cada una y dos banquitos bajitos redondos acompañando cada mesa.',
      tip: 'Variá apenas el giro de las tazas para que el conjunto no se vea rígido.',
      action: 'normal'
    },
    {
      title: 'Dos gatitos descansando en el patio',
      instruction:
        'Dibujá al gatito crema acostado con ojitos cerrados y cola curvada, y al gatito gris sentado al lado con orejitas puntiagudas y patitas guardadas.',
      tip: 'Hacé sus caritas bien chiquitas y simples con una sonrisa en forma de u.',
      action: 'normal'
    },
    {
      title: 'Avatar camarera con rodetes y bandeja',
      instruction:
        'Completá el personaje con sus dos rodetes altos, flequillo, sonrisa amplia, uniforme pastel y una bandeja cuadrada con tacita y galletita.',
      tip: 'Asegurate de que ambos bracitos sostengan la bandeja desde los costados en ángulo.',
      action: 'normal'
    },
    {
      title: 'Empedrado del patio y bordes de pasto',
      instruction:
        'Dividí el suelo en adoquines redondeados paralelos a los lados del rombo y enmarcá las esquinas de la isla con bloques irregulares de césped.',
      tip: 'No hace falta dibujar los adoquines uno por uno a regla: una leve variación los hace naturales.',
      action: 'normal'
    },
    {
      title: 'Corte de tierra y sombra proyectada',
      instruction:
        'Cerrá la base con mechones de pasto colgando, texturas de tierra y piedritas, más el óvalo amplio de sombra suave debajo de la cafetería.',
      tip: 'Mantener las raíces y grietas discretas dirige la mirada directo hacia los gatitos y los dulces.',
      action: 'normal'
    },
    {
      title: 'Entintado de techo, orejas y toldo',
      instruction:
        'Con microfibra negra repasá el borde de la azotea, las dos orejas de gato y el toldo rayado con sus ondas festoneadas bien parejas.',
      tip: 'Usá el trazo más delgadito en las divisiones internas de las rayas para conservar ligereza.',
      action: 'firme'
    },
    {
      title: 'Entintado del cartel y la vitrina dulce',
      instruction:
        'Pasá en limpio la patita del cartel colgante, el mostrador de madera, las donas, los cupcakes y la vitrina de vidrio detrás.',
      tip: 'Respirá suave al entintar los espirales de crema chiquititos para que no se empasten.',
      action: 'firme'
    },
    {
      title: 'Entintado del muro derecho e interior',
      instruction:
        'Definí el marco de la puerta, el interior del café, los zócalos de ladrillo pastel y la ventana cuadrada en cruz del lado derecho.',
      tip: 'Frená cada línea justo en el toldo y en los gatitos para que las capas queden cristalinas.',
      action: 'firme'
    },
    {
      title: 'Entintado de canteros y dos gatitos',
      instruction:
        'Repasá ambas macetas floridas y las siluetas dulces del gatito crema y el gatito gris con sus bigotes mínimos y colitas en arco.',
      tip: 'Cuidá los ojos cerrados sonrientes de los gatitos con un toque bien liviano de la punta.',
      action: 'firme'
    },
    {
      title: 'Entintado de mesas, tazas y banquitos',
      instruction:
        'Entintá las dos mesas redondas, las patas centrales, las tazas pequeñas y los cuatro taburetes redondos cuidando que apoyen derechos sobre el patio.',
      tip: 'Si dejás una rayita fina de distancia bajo las tazas se lee al toque la superficie de la mesa.',
      action: 'firme'
    },
    {
      title: 'Entintado de la chica camarera',
      instruction:
        'Pasá en limpio los rodetes gemelos, la sonrisa, el traje pastel, los bracitos sosteniendo la bandeja y las piernas bloque.',
      tip: 'Mantené la carita despejada con trazos limpios y precisos.',
      action: 'firme'
    },
    {
      title: 'Entintado del empedrado y la base',
      instruction:
        'Repasá los adoquines del piso, los parches verdes de pasto y el corte de tierra de todo el perímetro, dejando la sombra exterior a lápiz.',
      tip: 'Entintá el empedrado suavemente para no recargar el suelo bajo las mesitas.',
      action: 'firme'
    },
    {
      title: 'Borrado completo de las guías',
      instruction:
        'Con la goma blanca limpiá todas las guías celestes y los trazos de grafito sobrantes hasta que todo el café brille sobre papel limpio.',
      tip: 'Usá movimientos cortos cerca de las donas y los gatitos para evitar manchas.',
      action: 'goma'
    },
    {
      title: 'Techo crema, orejas y toldo rayado',
      instruction:
        'Pintá el techo en beige suave, el interior de las orejas en rosa chicle pastel y alterná rayas crema y rosa claro en todo el toldo.',
      tip: 'Oscurecé apenas la parte curva inferior de cada onda del toldo para marcar la sombra.',
      action: 'color'
    },
    {
      title: 'Paredes pastel, cartel y dulces',
      instruction:
        'Coloreá las paredes en crema cálido con ladrillitos rosa, la patita en rosa, la vitrina en celeste suave y las donas y cupcakes en rosa, chocolate y crema.',
      tip: 'Esos diminutos toques de color en la repostería dan vida instantánea a toda la fachada.',
      action: 'color'
    },
    {
      title: 'Jardineras verdes y florcitas',
      instruction:
        'Rellená los arbustos de las macetas en verde salvia pastel, las flores en rosa y amarillo claro y las cajas de madera en arena suave.',
      tip: 'Degradá un poquito más oscuro hacia la base del follaje para despegarlo de la pared.',
      action: 'color'
    },
    {
      title: 'Mesitas de madera y taburetes menta',
      instruction:
        'Pintá la superficie de las mesas en miel tibio, las tazas en blanco con sombra fría y el asiento de los cuatro banquitos en verde menta pastel.',
      tip: 'El verde menta equilibra divinamente toda la gama rosa y crema del edificio.',
      action: 'color'
    },
    {
      title: 'Gatitos y uniforme del personaje',
      instruction:
        'Dale tono crema con manchitas durazno a un gatito, gris suave al otro, pelo castaño tibio a la camarera y ropita pastel en lila, rosa y celeste.',
      tip: 'Usá una pizca de rosa bebé en las orejas de ambos gatitos para hacerlos aún más tiernos.',
      action: 'color'
    },
    {
      title: 'Empedrado, pasto, tierra y sombra',
      instruction:
        'Completá los adoquines alternando gris y beige suave, las esquinas de césped en verde pastel, el borde de tierra en marrón cálido y la sombra horizontal bajo el patio.',
      tip: 'Variar ligeramente el tono de cada piedra vuelve el suelo mucho más artesanal.',
      action: 'color'
    }
  ],
  strokes: []
};
