import type { DrawingLesson } from '../../types';

const ROBLOX_DUO_MATERIALS = [
  'Lápiz celeste o HB suave',
  'Lápiz 2B y goma blanca',
  'Microfibra o marcador negro fino',
  'Lápices o marcadores de colores'
];

const SLUG = 'duo-compartiendo-paraguas-pastel';

/** Lección B9c: Compartiendo Paraguas Pastel (30 micro-pasos) */
export const B9C_LESSON: DrawingLesson = {
  id: `roblox-${SLUG}`,
  code: 'B9c',
  levelId: 'nivel-roblox-duos',
  order: 82,
  title: 'Compartiendo Paraguas Pastel',
  subtitle: 'Dos amigas Roblox bajo un gran paraguas a rayas pastel con piloto amarillo, gorrito tejido y botas de lluvia',
  emoji: '☂️',
  category: 'roblox-duos',
  difficulty: 'Intermedio',
  durationMinutes: 26,
  materials: ROBLOX_DUO_MATERIALS,
  coverImage: `./images/dibujo/roblox/${SLUG}-paso-30.webp`,
  stepImages: Array.from({ length: 30 }, (_, i) => `./images/dibujo/roblox/${SLUG}-paso-${i + 1}.webp`),
  steps: [
    {
      title: 'Cúpula grande y mango central del paraguas',
      instruction:
        'Con lápiz celeste suave trazá el gran arco superior del paraguas, su borde inferior ondeado y un eje vertical largo bien al medio para ubicar la varilla.',
      tip: 'Empezar por el paraguas garantiza que las dos amigas entren cómodas y sin que la punta se corte arriba.',
      action: 'suave'
    },
    {
      title: 'Dos cabezas bajo el refugio',
      instruction:
        'A ambos lados de la varilla central dibujá dos cabezas redondeadas simétricas con sus líneas horizontales suaves para situar la altura de las miradas.',
      tip: 'La chica izquierda queda un poquito cubierta por el gorrito crema debajo del borde interior.',
      action: 'suave'
    },
    {
      title: 'Piloto acampanado, campera y pollera',
      instruction:
        'Planteá a la izquierda el trapecio del piloto de lluvia y a la derecha el bloque rectangular de la campera salvia junto con la pollera tableada azul.',
      tip: 'Dejá una distancia pareja entre ambas siluetas para que el palo baje recto entre las dos.',
      action: 'suave'
    },
    {
      title: 'Brazos sosteniendo el mango en J',
      instruction:
        'Sacá el brazo amarillo hacia adelante tocando el mango curvo inferior, dibujá la manito interior derecha en el centro y el brazo exterior derecho en postura relajada.',
      tip: 'Ubicar la curva en J justo en el pecho izquierdo vuelve la escena súper natural.',
      action: 'suave'
    },
    {
      title: 'Piernas rectas y cuatro botas de lluvia',
      instruction:
        'Bajá ambos pares de piernas sólidas en bloques Roblox y envolvé los tobillos con cuatro cajas altas redondeadas para las botas de goma.',
      tip: 'Las botas de lluvia tienen caña ancha y derecha, por eso sobresalen un poco de la pierna.',
      action: 'suave'
    },
    {
      title: 'Gorrito tejido, trenzas y sombra oval',
      instruction:
        'Agregá el arco del gorrito con pompón a la izquierda, las dos trenzas bajas a la derecha y cerrá en la base con la elipse celeste de la sombra del suelo.',
      tip: 'Mantener todo dentro de una sombra común une al grupo bajo el mismo paraguas.',
      action: 'suave'
    },
    {
      title: 'Gajos exteriores del paraguas pastel',
      instruction:
        'Con lápiz de grafito trazá la punta fina superior, el borde curvo de la cúpula y las costillas que dividen el frente en paneles amplios.',
      tip: 'Curvá las costillas hacia afuera para transmitir la forma de cúpula abombada.',
      action: 'normal'
    },
    {
      title: 'Interior sombreado y varilla central',
      instruction:
        'Dibujá los arcos festoneados del borde inferior con sus puntitas metálicas, el revés visible de la tela y la varilla recta que baja hasta la empuñadura.',
      tip: 'Las puntitas de las varillas en cada unión le dan un acabado muy realista.',
      action: 'normal'
    },
    {
      title: 'Rostros dulces de ambas amigas',
      instruction:
        'Bocetá las mejillas suaves y los ojos grandes brillantes con sonrisa calmada en las dos chicas mirando de frente bajo el refugio.',
      tip: 'Un ligero brillo blanco superior en cada iris ilumina las caritas bajo la sombra del paraguas.',
      action: 'normal'
    },
    {
      title: 'Gorrito crema y cabello castaño corto',
      instruction:
        'Definí el doblez acanalado y el pompón redondo del gorrito de la chica izquierda junto con las ondas cortas que asoman hacia los lados del rostro.',
      tip: 'Curvá las rayitas del tejido siguiendo la forma abombada del gorro.',
      action: 'normal'
    },
    {
      title: 'Melena oscura con dos trenzas y moños',
      instruction:
        'Dibujá el flequillo tupido de la chica derecha, los mechones lisos y las dos trenzas bajas sujetas con moñitos celestes antes de las puntas.',
      tip: 'Alterná óvalos diagonales entrelazados para que las trenzas salgan prolijas y fáciles.',
      action: 'normal'
    },
    {
      title: 'Piloto amarillo y ambas manos en el mango',
      instruction:
        'Bocetá la capucha caída, los cordones, los botones redondos y el bolsillo del piloto izquierdo mientras la mano delantera sostiene la curva del mango crema.',
      tip: 'Sumá los dos dobleces cortos de la manga en el codo para darle flexibilidad al impermeable.',
      action: 'normal'
    },
    {
      title: 'Campera verde salvia y brazo derecho',
      instruction:
        'Trazá la remera blanca interior, las solapas abiertas, los bolsillos inclinados, los botones y la manga derecha con el puño abotonado y la mano en C.',
      tip: 'Fijate que las trenzas caigan suavemente por delante de la solapa abierta.',
      action: 'normal'
    },
    {
      title: 'Pollera azul marino tableada',
      instruction:
        'Agregá los pliegues firmes de la pollera tableada debajo de la campera derecha dejando el borde ligeramente ondulado sobre los muslos.',
      tip: 'Abrí las líneas laterales un poquitito más que las centrales para dar movimiento.',
      action: 'normal'
    },
    {
      title: 'Calzas blancas y botas rosas de lluvia',
      instruction:
        'Marcá los bordes rectos de las calzas blancas izquierdas y las botas de lluvia rosas con suela gruesa, talón redondeado y brillos verticales suaves.',
      tip: 'Dejar un escaloncito fino en la suela enseguida sugiere goma impermeable.',
      action: 'normal'
    },
    {
      title: 'Medias blancas y botas amarillas',
      instruction:
        'Completá las medias acanaladas sobre los tobillos derechos y el par de botas amarillas manteca cuidando que apoyen parejo junto a las rosas.',
      tip: 'Asegurate de que las cuatro puntas miren un poco hacia el frente para sostener la estabilidad.',
      action: 'normal'
    },
    {
      title: 'Entintado completo del paraguas',
      instruction:
        'Con microfibra negra repasá la punta superior, las costillas radiales, los arcos del borde, el revés de la lona, la varilla y el mango curvo.',
      tip: 'Hacé más sutil el trazo de los arcos traseros internos para separarlos del frente.',
      action: 'firme'
    },
    {
      title: 'Entintado de ambos rostros sonrientes',
      instruction:
        'Entintá ambos óvalos de la cara, los cuatro ojos redondos con pestañas suaves, las cejas finas y las sonrisas tranquilas.',
      tip: 'Rellená con tinta firme la parte superior del iris y respetá los brillos blancos.',
      action: 'firme'
    },
    {
      title: 'Entintado del gorrito y las trenzas',
      instruction:
        'Pasá en limpio el pompón y las líneas del tejido del gorro izquierdo, las mechas castañas, el flequillo oscuro y las dos trenzas con sus moñitos.',
      tip: 'Usá trazos livianos en las divisiones internas de cada trenza.',
      action: 'firme'
    },
    {
      title: 'Entintado del piloto y agarre del mango',
      instruction:
        'Definí el cuello, cordones, botones, bolsillos y costuras del piloto amarillo junto con los dedos redondeados que abrazan el mango.',
      tip: 'Frená la línea de la varilla justo donde la mano la tapa por delante.',
      action: 'firme'
    },
    {
      title: 'Entintado de campera salvia y pollera',
      instruction:
        'Entintá las solapas, botones, manga derecha y mano en C de la amiga derecha, cerrando las tablas limpias de la pollera azul marino.',
      tip: 'Repasá cada pliegue en un solo trazo seguro de arriba hacia abajo.',
      action: 'firme'
    },
    {
      title: 'Entintado de calzas y botas rosas',
      instruction:
        'Pasá en limpio las líneas rectas de las piernas izquierdas, el borde superior curvo y las suelas firmes de las dos botas de lluvia rosas.',
      tip: 'Redondeá las esquinas de la puntera para lograr un look simpático y suave.',
      action: 'firme'
    },
    {
      title: 'Entintado de medias y botas amarillas',
      instruction:
        'Entintá los elásticos de las medias blancas derechas y las botas manteca con su suela gruesa manteniendo la altura igualada con el par izquierdo.',
      tip: 'Aguardá un par de segundos antes de borrar para cuidar la tinta fresca.',
      action: 'firme'
    },
    {
      title: 'Limpieza de las líneas guía',
      instruction:
        'Con la goma blanca borrá con suavidad las guías celestes y restos de lápiz hasta que la escena del paraguas quede limpia y definida.',
      tip: 'Limpiá primero alrededor del mango y la varilla para no manchar los paneles.',
      action: 'goma'
    },
    {
      title: 'Paneles pastel del paraguas',
      instruction:
        'Pintá los gajos alternando rosa bebé, crema suave y celeste pastel, y sombreá el interior curvo de la cúpula con tonos un poco más fríos y profundos.',
      tip: 'Dejar la varilla en gris suave separa el metal de la tela pastel.',
      action: 'color'
    },
    {
      title: 'Piel suave y rubor en ambos rostros',
      instruction:
        'Aplicá color durazno clarito en las caritas y manos de las dos amigas, sumando mejillas rosadas y ojos en tono café cálido.',
      tip: 'Un sombreadito leve bajo los flequillos y el borde del gorro aporta profundidad.',
      action: 'color'
    },
    {
      title: 'Gorrito crema y cabellos contrastados',
      instruction:
        'Dejá el gorro en crema cálido con rayitas beige en los huecos, pintá el pelo corto en caramelo suave y las trenzas en marrón espresso con moñitos celestes.',
      tip: 'Alternar tonos cálidos y oscuros hace que ambas cabezas resalten al instante.',
      action: 'color'
    },
    {
      title: 'Piloto amarillo pastel y detalles',
      instruction:
        'Rellená el impermeable izquierdo en amarillo pastel luminoso reforzando el tono bajo el cuello y dentro del bolsillo, y dejá el mango del paraguas en crema.',
      tip: 'Mantené las zonas altas de los hombros más claritas como si reflejaran luz.',
      action: 'color'
    },
    {
      title: 'Campera salvia y pollera azul marino',
      instruction:
        'Coloreá la campera derecha en verde salvia pastel, la remera en blanco tibio y la pollera en azul denim profundo con sombras finas entre las tablas.',
      tip: 'Oscurecé apenas la unión bajo la campera para separar ambas capas de ropa.',
      action: 'color'
    },
    {
      title: 'Botas de lluvia y sombra bajo los pies',
      instruction:
        'Terminá con las botas rosas a la izquierda, las manteca a la derecha dejando una franja de brillo en cada caña, y la sombra gris suave bajo el paraguas.',
      tip: 'La elipse parejita en el suelo cierra toda la composición de lluvia tierna.',
      action: 'color'
    }
  ],
  strokes: []
};
