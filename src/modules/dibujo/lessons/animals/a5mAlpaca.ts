import type { DrawingLesson } from '../../types';

const ANIME_MATERIALS = [
  'Lápiz celeste o HB suave',
  'Lápiz 2B y goma blanca',
  'Microfibra o marcador negro fino',
  'Lápices o marcadores de colores'
];

function alpacaStepImages(slug: string): string[] {
  const base = `./images/dibujo/anime/${slug}`;
  return Array.from({ length: 30 }, (_, i) => `${base}-paso-${i + 1}.webp`);
}

export const A5M_LESSON: DrawingLesson = {
  id: 'anime-alpaca-esponjosa',
  code: 'A5m',
  levelId: 'nivel-anime-animales',
  order: 28,
  title: 'Alpaca Esponjosa',
  subtitle: 'Alpaquita chibi recostada con nube de lana crema, ojitos brillantes y moño turquesa pastel',
  emoji: '🦙',
  category: 'anime-animales',
  difficulty: 'Base',
  durationMinutes: 20,
  materials: ANIME_MATERIALS,
  coverImage: './images/dibujo/anime/alpaca-esponjosa-paso-30.webp',
  stepImages: alpacaStepImages('alpaca-esponjosa'),
  steps: [
    {
      title: 'Óvalo grande de la cabeza esponjosa',
      instruction:
        'Con lápiz celeste suave trazá un óvalo ancho y redondeado en la mitad superior izquierda de la hoja para encerrar toda la lana de la cabeza.',
      tip: 'No aprietes el lápiz: dejá aire arriba para las orejas altas y espacio a la derecha para el lomo y la cola.',
      action: 'suave'
    },
    {
      title: 'Eje central, línea de ojos y carita',
      instruction:
        'Dibujá el eje vertical suave, la línea horizontal apenas inclinada a la altura de la mirada y un óvalo más chico adentro para ubicar la carita despejada.',
      tip: 'Fijate que el óvalo interior quede un poquito más abajo del centro de la cabeza para que el flequillo sea bien esponjoso.',
      action: 'suave'
    },
    {
      title: 'Guías de orejas altas y ojos',
      instruction:
        'Sumá dos arcos altos arriba del óvalo para las orejas y marcá dos óvalos parejos dentro de la carita sobre la línea de los ojos.',
      tip: 'Incliná apenas cada oreja hacia afuera para que la expresión se sienta tierna y curiosa.',
      action: 'suave'
    },
    {
      title: 'Cuello mullido y óvalo del cuerpo',
      instruction:
        'Bajá las líneas suaves del cuello y trazá un óvalo horizontal grande hacia la derecha que organice el pecho y el cuerpo recostado.',
      tip: 'Mantené el cuerpo compacto y bajito: esa proporción redondeada hace que la alpaca parezca un peluche.',
      action: 'suave'
    },
    {
      title: 'Guía del moño y círculo de la cola',
      instruction:
        'Marcá la curva de la cinta en el cuello con un circulito central, dos trapecios laterales, dos cintas abajo y un círculo en el extremo derecho para la colita.',
      tip: 'Usá líneas rectas y livianas para el moño ahora; más adelante vas a curvarlas para que parezca tela suave.',
      action: 'suave'
    },
    {
      title: 'Óvalos de patitas y línea de piso',
      instruction:
        'Ubicá dos óvalos adelante para las patitas recogidas, otro óvalo más atrás para la pierna doblada y una curva suave abajo como referencia del piso.',
      tip: '¡Genial, Oli! Ya tenés toda la estructura celeste armada y lista para pasar al boceto en grafito.',
      action: 'suave'
    },
    {
      title: 'Ojos grandes estilo anime',
      instruction:
        'Con lápiz grafito bocetá ambos ojos redondos con pestañas superiores curvas, una pestañita afuera y circulitos vacíos adentro para los brillos.',
      tip: 'Dejá el brillo grande arriba a la izquierda y una estrellita abajo a la derecha para encender la mirada.',
      action: 'normal'
    },
    {
      title: 'Naricita, boquita "w" y rubor',
      instruction:
        'Dibujá la naricita chica en el centro, la boquita feliz con forma de "w" y las cuatro rayitas diagonales de rubor en cada mejilla.',
      tip: 'Hacé las rayitas del rubor bien cortitas y paralelas para que las mejillas se vean cálidas y delicadas.',
      action: 'normal'
    },
    {
      title: 'Contorno de la carita y flequillo',
      instruction:
        'Trazá curvas suaves tipo nube alrededor de la cara formando el flequillo esponjoso arriba de los ojos y los rizos que enmarcan las mejillas.',
      tip: 'Variá apenas el tamaño de cada onda para que el flequillo no se vea rígido ni repetitivo.',
      action: 'normal'
    },
    {
      title: 'Orejas altas con contorno interno',
      instruction:
        'Delineá las dos orejas altas y redondeadas sumando el contorno interno y unos pelitos chiquitos adentro de la oreja derecha.',
      tip: 'Engrosá apenas la curva superior de cada oreja al apoyarla sobre las guías celestes.',
      action: 'normal'
    },
    {
      title: 'Nube esponjosa de la cabeza',
      instruction:
        'Rodeá toda la cabeza con ondas suaves encadenadas como una nube y agregá un mechoncito curvo sobre la frente.',
      tip: 'Girar la hoja o mover la muñeca suave te ayuda a que las ondas salgan redonditas y fluidas.',
      action: 'normal'
    },
    {
      title: 'Cinta del cuello y moño con puntas',
      instruction:
        'Bocetá la cinta abrazando el cuello, el nudo central redondeado, ambos lazos con sus pliegues internos y las dos puntas cortadas en "V".',
      tip: 'Dejá que las puntas del moño cuelguen sobre el pecho y doblá apenas los lazos para dar sensación de tela.',
      action: 'normal'
    },
    {
      title: 'Pecho mullido de lana',
      instruction:
        'Trazá la fila de onditas esponjosas que baja por el costado izquierdo del pecho debajo del moño hasta encontrarse con las patitas.',
      tip: 'Acompañá la caída del cuello con curvas cortas y suaves para que el pecho se vea súper acolchonado.',
      action: 'normal'
    },
    {
      title: 'Patitas delanteras recogidas',
      instruction:
        'Dibujá la patita izquierda chiquita y la patita delantera derecha más redonda doblada al frente, con pequeños mechones y la uñita asomando.',
      tip: 'Fijate cómo una patita apoya delante de la otra: eso arma al instante la profundidad de la pose recostada.',
      action: 'normal'
    },
    {
      title: 'Lomo y patitas traseras con pezuña',
      instruction:
        'Uní el cuello con el lomo ondulado, bajá la curva del muslo trasero bien redondito y completá la patita plegada con su pezuña chiquita.',
      tip: 'Las dos rayitas curvas adentro del muslo alcanzan para separar la pierna sin recargar el pelaje.',
      action: 'normal'
    },
    {
      title: 'Colita esponjosa de pompón',
      instruction:
        'Cerrá el extremo derecho con un pompón redondito hecho de ondas cortas para la cola y chequeá que todo el boceto quede armónico.',
      tip: '¡Hermoso boceto! Revisá las proporciones antes de empezar a pasar en limpio con tinta firme.',
      action: 'normal'
    },
    {
      title: 'Entintar ojos y brillos',
      instruction:
        'Con microfibra o lápiz 2B firme repasá ambos ojos rellenando la pupila oscura con prolijidad y cuidando dejar limpios los brillos blancos.',
      tip: 'Trabajá despacito alrededor de las estrellitas de luz para que no se cierren con la tinta.',
      action: 'firme'
    },
    {
      title: 'Entintar naricita, sonrisa y rubor',
      instruction:
        'Pasá en limpio la naricita, la curva dulce de la sonrisa y las rayitas diagonales de rubor en ambas mejillas.',
      tip: 'Usá un trazo cortito y liviano en el rubor para mantenerlo delicado junto a los ojos más intensos.',
      action: 'firme'
    },
    {
      title: 'Entintar carita, flequillo y orejas',
      instruction:
        'Delineá firme las ondas que enmarcan el rostro, el flequillo esponjoso y ambas orejas con sus pliegues internos.',
      tip: 'Unir cada arquito con un frenito suave en la punta deja los rizos súper prolijos estilo kawaii.',
      action: 'firme'
    },
    {
      title: 'Entintar la nube de la cabeza',
      instruction:
        'Repasá el contorno exterior de la nube de lana alrededor de la cabeza y el mechoncito interno de la frente.',
      tip: 'Mantené una presión pareja para que la silueta se destaque limpia sobre el papel.',
      action: 'firme'
    },
    {
      title: 'Entintar el moño y la cinta',
      instruction:
        'Marcá firme el borde de la cinta del cuello, el nudo, los pliegues internos de ambos lazos y las puntas en "V" del moño.',
      tip: 'Hacé apenitas más finas las rayitas de los pliegues internos para que se distingan del borde exterior.',
      action: 'firme'
    },
    {
      title: 'Entintar pecho y patitas delanteras',
      instruction:
        'Delineá el costado mullido del pecho y las dos patitas delanteras recogidas respetando las onditas suaves de la lana.',
      tip: 'Evitá cortar los trazos largos en el medio: girá la hoja para sacar curvas continuas y seguras.',
      action: 'firme'
    },
    {
      title: 'Entintar lomo, patas traseras y colita',
      instruction:
        'Terminá el entintado firme repasando el lomo, el muslo plegado, la pezuña trasera y el pompón de la colita.',
      tip: 'Dejá secar la tinta unos segundos antes de pasar la goma para evitar manchas.',
      action: 'firme'
    },
    {
      title: 'Borrar las guías celestes',
      instruction:
        'Con la goma blanca limpia borrá suavemente todas las líneas y óvalos celestes hasta que quede solo el dibujo en tinta nítida sobre la hoja crema.',
      tip: 'Sostené el papel firme con la otra mano para que no se doble mientras limpiás el centro y las patitas.',
      action: 'goma'
    },
    {
      title: 'Color de ojos chocolate y nariz',
      instruction:
        'Pintá el degradé marrón chocolate en el iris de cada ojo conservando los brillitos blancos y rellená la naricita con un rosa suave.',
      tip: 'Dejá la parte de abajo de cada iris un poquito más clara para lograr un efecto cristalino súper dulce.',
      action: 'color'
    },
    {
      title: 'Carita cálida, mejillas e interior de orejas',
      instruction:
        'Aplicá un tono crema rosado bien clarito en la carita, difuminá el rubor sobre las mejillas y pintá el interior de ambas orejas en rosa durazno.',
      tip: 'Usá pasadas circulares bien suaves en el rubor para que se funda con la piel sin bordes duros.',
      action: 'color'
    },
    {
      title: 'Base crema plana en toda la lana',
      instruction:
        'Cubrí con un color crema marfil parejo la nube de la cabeza, las orejas por fuera, el pecho, el cuerpo, las patitas y la colita, respetando el moño en blanco.',
      tip: 'No aprietes el lápiz en esta capa base: así después las sombras cálidas se integran muchísimo mejor.',
      action: 'color'
    },
    {
      title: 'Luces, sombras de lana y pezuñas',
      instruction:
        'Sumá sombras durazno-beige suaves debajo de cada rizo, detrás de las patitas y en la cola, y pintá ambas pezuñitas en marrón grisáceo.',
      tip: 'Imaginá que la luz viene de arriba a la izquierda: la coronilla y el lomo quedan claritos y la base se oscurece suave.',
      action: 'color'
    },
    {
      title: 'Collar y moño turquesa pastel',
      instruction:
        'Pintá la cinta y el moño en turquesa pastel dejando franjas más luminosas en la parte alta de los lazos y sombras verdosas suaves en los pliegues y el nudo.',
      tip: 'Contrastar la lana tibia con el moño turquesa frío hace que la alpaquita resalte enseguida.',
      action: 'color'
    },
    {
      title: 'Sombra suave del piso y acabado final',
      instruction:
        'Agregá el óvalo beige clarito de sombra apoyado debajo de la alpaca y chequeá los últimos toques de suavidad. ¡Tu Alpaca Esponjosa está lista!',
      tip: '¡Felicitaciones, Oli! Te quedó súper tierna, mullida y prolija; si querés, guardá una foto en tu galería.',
      action: 'color'
    }
  ],
  strokes: []
};
