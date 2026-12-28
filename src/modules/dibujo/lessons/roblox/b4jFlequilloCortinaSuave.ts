import type { DrawingLesson } from '../../types';

const ROBLOX_HAIR_MATERIALS = [
  'Lápiz celeste o HB suave',
  'Lápiz 2B y goma blanca',
  'Microfibra o marcador negro fino',
  'Lápices o marcadores de colores'
];

const SLUG = 'peinado-flequillo-cortina-suave';

/** Lección B4j: Flequillo Cortina Suave (30 micro-pasos) */
export const B4J_LESSON: DrawingLesson = {
  id: `roblox-${SLUG}`,
  code: 'B4j',
  levelId: 'nivel-roblox-peinados',
  order: 39,
  title: 'Flequillo Cortina Suave',
  subtitle: 'Corte medio en capas rubio vainilla con flequillo cortina emplumado y hebilla de tulipán coral',
  emoji: '🌷',
  category: 'roblox-peinados',
  difficulty: 'Base',
  durationMinutes: 18,
  materials: ROBLOX_HAIR_MATERIALS,
  coverImage: `./images/dibujo/roblox/${SLUG}-paso-30.webp`,
  stepImages: Array.from({ length: 30 }, (_, i) => `./images/dibujo/roblox/${SLUG}-paso-${i + 1}.webp`),
  steps: [
    {
      title: 'Base cilíndrica del maniquí Roblox',
      instruction:
        'Ubicá el bloque redondeado de la cabeza ligeramente hacia la izquierda con lápiz celeste suave para compensar la caída aireada del flequillo y las capas a la derecha.',
      tip: 'Dejá bastante margen abajo para las puntitas abiertas y la sombra sutil bajo el mentón.',
      action: 'suave'
    },
    {
      title: 'Raya media desplazada y guía horizontal',
      instruction:
        'Trazá la vertical punteada un poquito a la izquierda del centro y cruzala con una curva suave sobre el tercio alto del rostro para equilibrar ambas cortinas.',
      tip: 'Una raya orgánica apenas corrida se ve super moderna y natural.',
      action: 'suave'
    },
    {
      title: 'Óvalo amplio de la melena sedosa',
      instruction:
        'Envolvé la zona alta y media de la cabeza con un óvalo esponjoso que anticipe el ancho real del corte escalonado en capas.',
      tip: 'Conservar aire alrededor del cráneo evita que el peinado se sienta pegado.',
      action: 'suave'
    },
    {
      title: 'Alas abiertas del flequillo cortina',
      instruction:
        'Desde lo alto de la raya dibujá dos arcos largos en forma de ala que se deslizan sobre los costados de la frente y se levantan suavemente en las mejillas.',
      tip: 'Esas dos alas son la clave del flequillo cortina: curvas suaves y extremos hacia afuera.',
      action: 'suave'
    },
    {
      title: 'Silueta media con puntas hacia afuera',
      instruction:
        'Bajá dos líneas suaves por los laterales hasta debajo del mentón doblando las terminaciones hacia afuera para plantear el típico flip liviano en capas.',
      tip: 'Imaginá que el viento empuja suavemente las puntas inferiores.',
      action: 'suave'
    },
    {
      title: 'Elipse guía para la hebilla de tulipán',
      instruction:
        'Anotá una elipse inclinada arriba a la derecha, detrás del ala del flequillo, para guardar el espacio de la hebilla esmaltada en forma de tulipán coral.',
      tip: 'Reservar ese hueco te asegura que el accesorio quede nítido sobre el cabello claro.',
      action: 'suave'
    },
    {
      title: 'Rostro limpio del maniquí en grafito',
      instruction:
        'Con lápiz 2B suave dibujá el perímetro de las mejillas y la curva inferior del mentón, frenando justo donde descansan las puntas del flequillo cortina.',
      tip: 'Sumá una rayita levísima para insinuar el nacimiento del cuello bajo la barbilla.',
      action: 'normal'
    },
    {
      title: 'Coronilla abombada y nacimiento partido',
      instruction:
        'Bocetá los dos lóbulos superiores que salen de la raya media con hebras finas peinadas suavemente hacia los dos lados.',
      tip: 'Dale un poquito más de volumen al arco derecho para seguir la inclinación del retrato.',
      action: 'normal'
    },
    {
      title: 'Cortina izquierda emplumada y curva',
      instruction:
        'Construí el mechón izquierdo del flequillo en capas que se abren desde la raya y barren la sien hasta levantarse en una puntita fina hacia afuera.',
      tip: 'Separar una mecha interna más corta cerca del ojo le da mucho realismo.',
      action: 'normal'
    },
    {
      title: 'Hebilla de tulipán coral y palito',
      instruction:
        'Dentro de la elipse derecha dibujá el capullo gordito de un tulipán de tres pétalos con su tallito corto inclinado sobre un clip ovalado tipo broche.',
      tip: 'Curvá el contorno del clip acompañando la dirección del mechón rubio.',
      action: 'normal'
    },
    {
      title: 'Cortina derecha amplia tras la flor',
      instruction:
        'Armá el ala derecha del flequillo pasando suavemente debajo y por delante de la hebilla, terminando en una curva emplumada abierta junto al pómulo.',
      tip: 'Dejá que el tallo del tulipán se apoye natural sobre el pelo sin cortarlo brusco.',
      action: 'normal'
    },
    {
      title: 'Capas medias del lado izquierdo',
      instruction:
        'Bajá los mechones escalonados desde la mejilla izquierda abrazando el contorno del rostro con líneas largas y alguna hebra fina suelta por afuera.',
      tip: 'Mantené trazos paralelos con pequeños cortes para sugerir sedosidad.',
      action: 'normal'
    },
    {
      title: 'Puntas inferiores volteadas a la izquierda',
      instruction:
        'Rematá la caída izquierda formando dos o tres picos livianos que se abren hacia afuera como plumas y una capa corta que se mete detrás del cuello.',
      tip: 'Hacé las terminaciones distintas de largo para evitar el efecto tijeretazo recto.',
      action: 'normal'
    },
    {
      title: 'Capas medias del lado derecho',
      instruction:
        'Continuá el cabello derecho desde debajo de la hebilla de tulipán con ondas anchas y suaves que enmarcan el lado opuesto de la mandíbula.',
      tip: 'Agregá un par de mechones finos pegados a la mejilla para conectar la cortina con el resto.',
      action: 'normal'
    },
    {
      title: 'Puntas volteadas a la derecha',
      instruction:
        'Terminá la parte baja derecha abriendo las puntas en curvas hacia afuera y equilibrando su altura con el remate de la caída izquierda.',
      tip: 'Una puntita apenas más baja en la derecha refuerza la pose natural.',
      action: 'normal'
    },
    {
      title: 'Sombra del cuello y ajuste de capas',
      instruction:
        'Revisá el pequeño triángulo de sombra suave bajo el mentón y sumá las líneas internas más livianas para pulir el vuelo de todo el corte.',
      tip: 'Esa sombrita gris mínima despega de maravilla la barbilla del cabello trasero.',
      action: 'normal'
    },
    {
      title: 'Entintado del rostro cilíndrico limpio',
      instruction:
        'Con microfibra negra pasá en limpio el contorno suave de las mejillas y el mentón del maniquí frenando contra ambas alas del flequillo.',
      tip: 'Trazá la barbilla despacio para que quede bien redondita y centrada.',
      action: 'firme'
    },
    {
      title: 'Entintado de la coronilla y raya suave',
      instruction:
        'Repasá en limpio la cúpula superior del pelo y la abertura de la raya media suavizando la presión hacia los costados para dejar lugar a las luces crema.',
      tip: 'Alivianar las líneas internas evita que el rubio vainilla se vea duro.',
      action: 'firme'
    },
    {
      title: 'Entintado de la cortina izquierda',
      instruction:
        'Entintá de un solo movimiento elegante cada mechón del ala izquierda del flequillo, afilando las puntitas que se levantan en el borde exterior.',
      tip: 'Si levantás la punta al terminar, la curva sale super delicada.',
      action: 'firme'
    },
    {
      title: 'Entintado del tulipán y cortina derecha',
      instruction:
        'Repasá primero el broche, los pétalos y el tallito del tulipán coral con pulso fino, y luego delineá los mechones emplumados del ala derecha.',
      tip: 'Respetá el borde del tulipán para que ninguna línea de pelo lo atraviese.',
      action: 'firme'
    },
    {
      title: 'Entintado completo del costado izquierdo',
      instruction:
        'Delineá las capas medias, los pelitos sueltos exteriores y las puntas volteadas inferiores del lado izquierdo.',
      tip: 'Mantené el grosor un pelín más marcado afuera que en los quiebres interiores.',
      action: 'firme'
    },
    {
      title: 'Entintado completo del costado derecho',
      instruction:
        'Pasá a tinta toda la caída derecha desde la sien hasta los picos inferiores abiertos, cuidando la continuidad con las mechas del cuello.',
      tip: 'Chequeá que las puntas terminen bien nítidas y sin manchas de tinta.',
      action: 'firme'
    },
    {
      title: 'Entintado final del fondo y detalles',
      instruction:
        'Cerrá la etapa de tinta repasando la mecha corta detrás de la mandíbula izquierda y el borde suave de la base trasera junto al cuello.',
      tip: 'Con eso la estructura del corte en capas queda completa y sólida.',
      action: 'firme'
    },
    {
      title: 'Borrado prolijo sobre el flequillo cortina',
      instruction:
        'Con la goma blanca eliminá los arcos celestes de las alas, la elipse del broche y los trazos de grafito hasta dejar el cabello en tinta limpia.',
      tip: 'Borrá suavemente alrededor de la hebilla de tulipán para conservar el papel liso.',
      action: 'goma'
    },
    {
      title: 'Sombra gris delicada en rostro y cuello',
      instruction:
        'Sombreá las mejillas exteriores y la pequeña franja bajo el mentón con gris clarito, dejando toda la cara frontal blanca y luminosa.',
      tip: 'Dejar esa sombrita tenue bajo el mentón le da un aire re dulce al retrato.',
      action: 'color'
    },
    {
      title: 'Rubio vainilla en la corona y flequillo',
      instruction:
        'Pintá la parte superior y ambas alas del flequillo cortina en rubio vainilla cremoso, dejando grandes franjas casi marfil para marcar el brillo sedoso.',
      tip: 'Un poquito de beige cálido cerca de la raya media ayuda a dar profundidad.',
      action: 'color'
    },
    {
      title: 'Tulipán coral y tallo verde suave',
      instruction:
        'Coloreá el capullo en coral durazno pastel con un destello claro arriba, el tallito en verde salvia y el aro del clip en crema rosado muy delicado.',
      tip: 'Ese detalle cálido chiquito se convierte enseguida en el punto focal del peinado.',
      action: 'color'
    },
    {
      title: 'Color en capas del lado izquierdo',
      instruction:
        'Rellená la caída izquierda combinando vainilla suave afuera con sombrita topo pálido debajo del flequillo y en las puntitas volteadas.',
      tip: 'Pintá siempre en el sentido largo de la hebra para un acabado profesional.',
      action: 'color'
    },
    {
      title: 'Color en capas del lado derecho',
      instruction:
        'Aplicá el mismo degradé rubio vainilla y beige suave en el flanco derecho cuidando rodear con prolijidad la silueta de la hebilla coral.',
      tip: 'Compará ambos lados para equilibrar los brillos y el peso del color.',
      action: 'color'
    },
    {
      title: 'Pulido final del brillo y las puntas',
      instruction:
        'Terminá unificando las sombras suaves detrás de las mejillas, equilibrando el brillo cremoso sobre la raya media y repasando el matiz coral del tulipán.',
      tip: 'El contraste suave entre el vainilla claro y la flor coral cierra el look super elegante.',
      action: 'color'
    }
  ],
  strokes: []
};
