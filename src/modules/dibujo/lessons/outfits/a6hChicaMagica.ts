import type { DrawingLesson } from '../../types';

const ANIME_MATERIALS = [
  'Lápiz celeste o HB suave',
  'Lápiz 2B y goma blanca',
  'Microfibra o marcador negro fino',
  'Lápices o marcadores de colores'
];

function animeSteps(slug: string): { coverImage: string; stepImages: string[] } {
  const base = `./images/dibujo/anime/${slug}`;
  return {
    coverImage: `${base}-paso-30.webp`,
    stepImages: Array.from({ length: 30 }, (_, i) => `${base}-paso-${i + 1}.webp`)
  };
}

/** Sección 6: Ropa y Outfits Anime — Lección A6h (30 micro-pasos) */
export const A6H_LESSON: DrawingLesson = {
  id: 'anime-traje-chica-magica-alas',
  code: 'A6h',
  levelId: 'nivel-anime-ropa',
  order: 37,
  title: 'Traje de Chica Mágica con Alas',
  subtitle: 'Vestido mágico rosa y lavanda con borde dorado, moño con corazón, alas emplumadas y varita estrellada',
  emoji: '🪄',
  category: 'anime-ropa',
  difficulty: 'Maestría',
  durationMinutes: 25,
  materials: ANIME_MATERIALS,
  ...animeSteps('traje-chica-magica-alas'),
  steps: [
    {
      title: 'Eje central y cuello del maniquí',
      instruction:
        'Con lápiz celeste suave trazá el eje vertical de simetría y ubicá la perilla y el cuello del maniquí bien arriba al centro.',
      tip: 'Dejá bastante espacio a izquierda y derecha arriba para desplegar las dos alas mágicas.',
      action: 'suave'
    },
    {
      title: 'Arcos guía de ambas alas',
      instruction:
        'Desde detrás de los hombros sacá dos arcos amplios subiendo hacia afuera en espejo y una línea suave interna para ordenar las plumas.',
      tip: 'Compará las dos puntas de arriba para que ambas alas tengan exactamente el mismo vuelo.',
      action: 'suave'
    },
    {
      title: 'Corpiño, mangas y guía del moño',
      instruction:
        'Encajá el trapecio del corpiño con punta suave en la cintura, dos óvalos chicos para las mangas globo y el centro del moño con corazón.',
      tip: 'Marcar desde ahora el gran moño del pecho ayuda a que el escote quede bien centrado.',
      action: 'suave'
    },
    {
      title: 'Campana mágica de la falda',
      instruction:
        'Abrí una falda acampanada y esponjosa con tres arcos: la sobrefalda de pétalos rosa, la capa lavanda media y el volado final crema.',
      tip: 'Dale buena amplitud lateral para lograr la silueta clásica de chica mágica anime.',
      action: 'suave'
    },
    {
      title: 'Pedestal y base circular',
      instruction:
        'Bajá el palo vertical desde la falda hasta la base circular del maniquí y marcá su óvalo suave de apoyo.',
      tip: 'Dejá libre la zona derecha del soporte porque ahí va a apoyarse la varita.',
      action: 'suave'
    },
    {
      title: 'Eje diagonal de la varita estrellada',
      instruction:
        'Apoyada en diagonal contra la base a la derecha trazá la recta de la varita y un circulito arriba para encajar su estrella.',
      tip: '¡Súper, Oli! Ya tenés esta pieza de maestría armada y lista para bocetar en grafito.',
      action: 'suave'
    },
    {
      title: 'Perilla torneada y cuello de tela',
      instruction:
        'Con lápiz grafito definí la perilla de madera, el cuello curvo del maniquí y el destello chiquito flotando arriba a la derecha.',
      tip: 'El destello de cuatro puntas suma un toque mágico inmediato junto al hombro.',
      action: 'normal'
    },
    {
      title: 'Ala izquierda con plumas en capas',
      instruction:
        'Sobre el arco izquierdo dibujá la pluma larga superior y después encadená varias plumas redondeadas en dos capas hacia el hombro.',
      tip: 'Hacé la punta de arriba más estilizada y redondeá las plumas bajas para dar sensación de suavidad.',
      action: 'normal'
    },
    {
      title: 'Ala derecha con plumas en capas',
      instruction:
        'Bocetá el ala derecha en espejo cuidando que las capas de plumas abiertas repitan el ritmo y tamaño del ala izquierda.',
      tip: 'Alejar un segundo la vista te ayuda a chequear que ambas alas se vean bien simétricas.',
      action: 'normal'
    },
    {
      title: 'Escote, breteles y volados laterales',
      instruction:
        'Dibujá los dos breteles anchos, el escote recto rodeado de volados plisados crema y las tiras de encaje que bajan hacia el pico de la cintura.',
      tip: 'Seguí la forma del corpiño en "V" para que las tiras abracen el torso.',
      action: 'normal'
    },
    {
      title: 'Moño rosa con gema de corazón',
      instruction:
        'En el centro del pecho bocetá el gran moño de lazos anchos y cintas cortas rematado en el medio por un broche de corazón con borde dorado.',
      tip: 'Hacer el broche apenas inclinado o simétrico al centro le da un brillo protagonista.',
      action: 'normal'
    },
    {
      title: 'Mangas globo con moñitos lavanda',
      instruction:
        'Transformá los dos óvalos laterales en mangas blancas abullonadas con puñitos fruncidos y un moño chiquito colgando en cada manga.',
      tip: 'Agregá unos pocos pliegues suaves cerca del hombro para mostrar el volumen de la tela.',
      action: 'normal'
    },
    {
      title: 'Sobrefalda rosa y panel delantero',
      instruction:
        'Abrí la sobrefalda superior en forma de pétalos con borde dorado que se separan al centro dejando ver el paño plisado crema.',
      tip: 'El corte en punta invertida sobre la cintura continúa perfecto el pico del corpiño.',
      action: 'normal'
    },
    {
      title: 'Capa lavanda y volado inferior',
      instruction:
        'Bocetá la capa intermedia lavanda con su cinta dorada en el borde, el volado final crema y un destello chiquito a la izquierda de la cintura.',
      tip: 'Alternar curvas amplias en las capas con onditas chicas en el ruedo se ve súper mágico.',
      action: 'normal'
    },
    {
      title: 'Pedestal de madera y base',
      instruction:
        'Dibujá el soporte central con su aro torneado y la base circular de madera saliendo por debajo de los volados.',
      tip: 'Fijate que el palo quede centrado justo debajo de la abertura del panel crema.',
      action: 'normal'
    },
    {
      title: 'Varita estrellada apoyada en la base',
      instruction:
        'Sobre el eje diagonal derecho bocetá la estrella grande de cinco puntas con relieve interior, el mango fino y la bolita redondeada al final.',
      tip: 'Un doble borde dentro de la estrella la hace brillar como una auténtica varita de cristal.',
      action: 'normal'
    },
    {
      title: 'Tinta en perilla, cuello y alas',
      instruction:
        'Con microfibra negra repasá la perilla, el cuello del maniquí y todas las plumas de ambas alas, dejando más livianos los trazos internos.',
      tip: 'Empezá por la pluma de arriba de cada lado para no apoyar la mano sobre tinta fresca.',
      action: 'firme'
    },
    {
      title: 'Tinta en corpiño, encajes y moño',
      instruction:
        'Entintá los breteles, las tiras plisadas de encaje, el contorno del corpiño y el moño grande con su gema de corazón al centro.',
      tip: 'Hacé bien prolijo el borde doble del corazón para que después luzca en dorado.',
      action: 'firme'
    },
    {
      title: 'Tinta en ambas mangas globo',
      instruction:
        'Pasá a negro firme las dos mangas blancas abullonadas, sus puños ondeados y los pequeños moños laterales.',
      tip: 'Usá trazos cortos y delicados en los pliegues interiores.',
      action: 'firme'
    },
    {
      title: 'Tinta en sobrefalda y panel crema',
      instruction:
        'Repasá la sobrefalda de pétalos con su cinta doble dorada en el borde y los pliegues del panel frontal crema.',
      tip: 'Seguí las curvas largas con un movimiento continuo para conservar el vuelo.',
      action: 'firme'
    },
    {
      title: 'Tinta en capa lavanda y volado final',
      instruction:
        'Definí en microfibra la capa lavanda intermedia con su borde dorado, todas las ondas del ruedo crema y los destellos flotantes.',
      tip: 'Respirá tranquilo y trazá onda por onda de izquierda a derecha.',
      action: 'firme'
    },
    {
      title: 'Tinta en el pedestal de madera',
      instruction:
        'Entintá el palo vertical y la base circular frenando justo antes del contorno de la varita que cruza por delante.',
      tip: 'Respetar esa superposición hace que la varita se vea apoyada de verdad.',
      action: 'firme'
    },
    {
      title: 'Tinta en la varita estrellada',
      instruction:
        'Completá el entintado pasando a negro la gran estrella de cinco puntas, el mango fino y la bolita final de la varita.',
      tip: 'Mantené las líneas del mango bien paralelas y rectas.',
      action: 'firme'
    },
    {
      title: 'Goma limpia sobre el traje mágico',
      instruction:
        'Esperá a que seque completamente la microfibra y borrá con goma blanca todas las guías celestes y el grafito.',
      tip: '¡Espectacular, Oli! Tenés una base digna de póster anime lista para colorear.',
      action: 'goma'
    },
    {
      title: 'Madera cálida y cuello del maniquí',
      instruction:
        'Pintá la perilla, el pedestal y la base en madera miel con luz suave y el cuellito en beige claro.',
      tip: 'Dejar un reflejo claro en el soporte realza el contraste junto a la varita.',
      action: 'color'
    },
    {
      title: 'Alas mágicas en crema y rosa suave',
      instruction:
        'Coloreá ambas alas dejando casi blanco el centro de las plumas y fundiendo sombras cálidas rosa crema en los bordes y bases.',
      tip: 'Cuanto más blanco quede en el centro, más luminosas y livianas se sienten las alas.',
      action: 'color'
    },
    {
      title: 'Corpiño, moño y mangas pastel',
      instruction:
        'Pintá el corpiño en degradado rosa a lavanda, el moño en rosa pastel, las mangas en blanco suave con moñitos lila y el corazón en oro y rosa.',
      tip: 'Dejá los encajes bien claros en marfil crema para que se destaquen los colores.',
      action: 'color'
    },
    {
      title: 'Falda rosa y lavanda con borde dorado',
      instruction:
        'Aplicá rosa pastel brillante en la sobrefalda, lila lavanda en la capa media, crema suave en el panel y ruedo, y oro cálido en todas las cintas del borde.',
      tip: 'Ese ribete dorado alrededor de cada capa une todo el look de chica mágica.',
      action: 'color'
    },
    {
      title: 'Varita estrellada y destellos',
      instruction:
        'Pintá la varita en rosa pastel con su estrella central rosada, el borde en amarillo dorado brillante y los destellos flotantes en oro suave.',
      tip: 'Agregá una chispita clara dentro de la estrella para que parezca brillar con magia.',
      action: 'color'
    },
    {
      title: 'Sombra en el piso y toque final',
      instruction:
        'Terminá sumando una sombra ovalada beige suave debajo de la base circular y la punta de la varita.',
      tip: '¡Nivel Maestría superado, Oli! Tu traje de chica mágica quedó absolutamente mágico.',
      action: 'color'
    }
  ],
  strokes: []
};
