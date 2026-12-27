import type { DrawingLesson } from '../types';
import { A5F_LESSON } from './animals/a5fZorrito';
import { A5G_LESSON } from './animals/a5gShiba';
import { A5H_LESSON } from './animals/a5hPandaRojo';
import { A5I_LESSON } from './animals/a5iHamster';
import { A5J_LESSON } from './animals/a5jCalico';
import { A5K_LESSON } from './animals/a5kCiervito';
import { A5L_LESSON } from './animals/a5lBuho';
import { A5M_LESSON } from './animals/a5mAlpaca';
import { A5N_LESSON } from './animals/a5nGatitoAlado';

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

/** Sección 5: Animales Anime (14 lecciones · 30 micro-pasos c/u) */
export const ANIME_ANIMALES_LESSONS: DrawingLesson[] = [
  {
    id: 'anime-gatito',
    code: 'A5a',
    levelId: 'nivel-anime-animales',
    order: 15,
    title: 'Gatito Anime con Moñito',
    subtitle: 'Michi sentado súper expresivo con ojos grandes esmeralda, moño rojo y cascabel dorado',
    emoji: '🐱',
    category: 'anime-animales',
    difficulty: 'Base',
    durationMinutes: 18,
    materials: ANIME_MATERIALS,
    ...animeSteps('gatito-anime'),
    steps: [
      {
        title: 'Círculo base de la cabeza',
        instruction:
          'Con lápiz celeste suave trazá un círculo ligeramente inclinado hacia la izquierda para encajar la cabeza del gatito.',
        tip: 'No aprietes el lápiz: esa inclinación suave le da una pose curiosa y tierna desde el minuto uno.',
        action: 'suave'
      },
      {
        title: 'Cruz central y óvalos de ojos',
        instruction:
          'Dibujá la cruz central acompañando la inclinación de la cabeza y ubicá dos óvalos grandes y redondos para los ojos.',
        tip: 'Fijate que los dos óvalos queden apoyados sobre la misma línea horizontal para que la mirada salga pareja.',
        action: 'suave'
      },
      {
        title: 'Triángulos de orejas y cascabel',
        instruction:
          'Sumá dos triángulos puntiagudos arriba de la cabeza para las orejas y un circulito debajo de la barbilla para ubicar el cascabel.',
        tip: 'Dejá buen espacio entre ambas orejas para que después se luzca la frente atigrada.',
        action: 'suave'
      },
      {
        title: 'Óvalo grande del cuerpo',
        instruction:
          'Debajo de la cabeza trazá un óvalo grande y erguido que marca el pecho, el lomo y la postura sentada del michi.',
        tip: 'Hacé el óvalo del cuerpo apenas más alto que la cabeza para lograr esa proporción kawaii del anime.',
        action: 'suave'
      },
      {
        title: 'Patitas delanteras y sus óvalos',
        instruction:
          'Bajá las líneas rectas de las dos patitas delanteras juntas dentro del cuerpo y marcá dos óvalos en la base para los pies.',
        tip: 'Apoyar las patitas bien pegadas al centro hace que el gatito se vea súper ordenado y tierno.',
        action: 'suave'
      },
      {
        title: 'Curva de la cola y base',
        instruction:
          'Completá las guías celestes con la curva de la cola rodeando el costado derecho hacia adelante y la referencia del apoyo abajo.',
        tip: '¡Genial, Oli! Ya tenés toda la estructura celeste lista para empezar el boceto a lápiz.',
        action: 'suave'
      },
      {
        title: 'Ojos grandes anime con brillos',
        instruction:
          'Con lápiz grafito bocetá ambos ojos redondos estilo anime con pestañas gruesas arriba, iris oscuros y dos brillitos blancos en cada ojo.',
        tip: 'Dejá un brillo grande arriba a la izquierda y otro chiquito abajo a la derecha para darle vida a la mirada.',
        action: 'normal'
      },
      {
        title: 'Naricita, boquita ":3" y rubor',
        instruction:
          'En el centro dibujá la naricita triangular, la boquita feliz en forma de "w" (":3") y las rayitas diagonales de rubor en ambas mejillas.',
        tip: 'Curvá apenitas hacia arriba las puntas de la "w" para que el gatito sonría con dulzura.',
        action: 'normal'
      },
      {
        title: 'Orejas puntiagudas con pelitos',
        instruction:
          'Delineá las dos orejas con puntas suaves y agregá pequeños mechoncitos de pelaje saliendo desde adentro.',
        tip: 'Unos pocos piquitos irregulares adentro de cada oreja las hacen parecer súper mullidas.',
        action: 'normal'
      },
      {
        title: 'Carita esponjosa, rayitas y bigotes',
        instruction:
          'Dibujá el contorno esponjoso de las mejillas con piquitos de pelo, las rayitas atigradas en la frente y dos bigotes largos a cada lado.',
        tip: 'Trazá los bigotes con un movimiento liviano hacia afuera para que terminen bien finitos.',
        action: 'normal'
      },
      {
        title: 'Collar, moño y cascabel redondo',
        instruction:
          'Bocetá la cinta del collar alrededor del cuello, el moñito coqueto al frente y el cascabel redondo con su ranurita colgando del nudo.',
        tip: 'Curvá el collar siguiendo la forma redonda del cuello para que se vea abrazado de verdad.',
        action: 'normal'
      },
      {
        title: 'Pecho mullido y hombros',
        instruction:
          'Trazá los hombros suaves y varios piquitos cortos de pelaje mullido cayendo sobre el pecho debajo del cascabel.',
        tip: 'Usar mechoncitos suaves en lugar de líneas rectas le da textura de peluche al instante.',
        action: 'normal'
      },
      {
        title: 'Patitas delanteras juntas',
        instruction:
          'Dibujá ambas patitas delanteras bajando juntas hasta las puntas con deditos redondeados, más un poquito de la patita que asoma a la izquierda.',
        tip: 'Con solo dos rayitas cortas en cada pata ya se entienden los deditos gorditos del michi.',
        action: 'normal'
      },
      {
        title: 'Lomo curvo y pata trasera',
        instruction:
          'Bajá la curva suave del lomo hacia la derecha, sumá la pata trasera doblada y algunas marcas livianas de pelaje en el costado.',
        tip: 'Dejá que la pata trasera se asome redondeada justo detrás de la cola.',
        action: 'normal'
      },
      {
        title: 'Cola esponjosa enroscada',
        instruction:
          'Bocetá la cola gruesa y esponjosa enroscándose desde la derecha hasta abrazar el frente de las patitas delanteras.',
        tip: 'Agregá pequeños piquitos de pelo en la curva exterior de la cola para que se vea bien mullida.',
        action: 'normal'
      },
      {
        title: 'Óvalo de apoyo y cierre',
        instruction:
          'Cerrá el boceto a lápiz trazando el óvalo suave de apoyo debajo de las patas y revisando que todo quede equilibrado.',
        tip: 'Fijate si algún mechón necesita emprolijarse antes de pasar a la tinta negra.',
        action: 'normal'
      },
      {
        title: 'Tinta en ojos, nariz y boquita',
        instruction:
          'Pasá a microfibra negra firme en los ojos brillantes (respetando los círculos blancos), la naricita, la sonrisa ":3" y las rayitas de rubor.',
        tip: 'Marcá bien grueso el borde superior de cada ojo para lograr el trazo estilo marcador anime.',
        action: 'firme'
      },
      {
        title: 'Tinta en orejas, carita y bigotes',
        instruction:
          'Entintá ambas orejas con sus pelitos internos, las rayitas de la frente, el contorno peludito de la cara y los bigotes finos.',
        tip: 'Usá trazos un poquito más livianos en las marcas de la frente que en el contorno exterior.',
        action: 'firme'
      },
      {
        title: 'Tinta en collar, moño y cascabel',
        instruction:
          'Repasá con tinta negra bien limpia el collar, las lazadas del moñito y el cascabel redondo con su detalle central.',
        tip: 'Dejá un puntito blanco limpio sobre el cascabel para que después brille como metal.',
        action: 'firme'
      },
      {
        title: 'Tinta en pecho mullido y hombros',
        instruction:
          'Entintá el contorno de los hombros y los mechoncitos esponjosos del pecho con curvas suaves y seguras.',
        tip: 'Soltá apenitas la presión al final de cada pelito del pecho para que acabe fino.',
        action: 'firme'
      },
      {
        title: 'Tinta en patitas delanteras',
        instruction:
          'Pasá a tinta firme ambas patitas delanteras, la patita izquierda que asoma atrás y los deditos redondos.',
        tip: 'Apoyá las líneas de las patas parejitas sobre la base para que el gatito se vea bien firme.',
        action: 'firme'
      },
      {
        title: 'Tinta en lomo y pata trasera',
        instruction:
          'Entintá la curva del lomo, la pata trasera doblada y los pequeños trazos de pelaje en el flanco derecho.',
        tip: 'Hacé el contorno exterior bien firme y las rayitas internas más delicadas.',
        action: 'firme'
      },
      {
        title: 'Tinta en cola esponjosa',
        instruction:
          'Repasá con tinta negra toda la cola esponjosa enroscada cuidando sus mechones en la curva exterior.',
        tip: 'Mantené el trazo continuo a lo largo de la cola para que se sienta liviana y suave.',
        action: 'firme'
      },
      {
        title: 'Base de apoyo y goma limpia',
        instruction:
          'Terminá de repasar la línea de apoyo en el piso y, cuando la tinta esté bien seca, pasá la goma blanca para borrar todas las guías celestes.',
        tip: 'Limpiá despacito sin arrugar la hoja: ¡tu entintado negro quedó impecable para colorear!',
        action: 'goma'
      },
      {
        title: 'Ojos esmeralda, collar y cascabel',
        instruction:
          'Pintá los ojos en verde esmeralda (más profundo arriba y luminoso abajo, cuidando los brillos blancos), el collar y moño en rojo carmesí y el cascabel en amarillo dorado.',
        tip: 'El contraste entre ojos verde esmeralda y moño rojo hace que la carita salte del papel.',
        action: 'color'
      },
      {
        title: 'Orejas rosadas, naricita y rubor',
        instruction:
          'Coloreá el interior de ambas orejas en rosa suave, la naricita en rosado tierno y difuminá un rubor cálido sobre las mejillas.',
        tip: 'Presioná muy suave en las mejillas para que el rubor quede tierno y natural.',
        action: 'color'
      },
      {
        title: 'Base caramelo en cabeza y lomo',
        instruction:
          'Aplicá una base miel caramelo suave en las manchas de la frente, las orejas, los costados de las mejillas, el lomo, la pata trasera y la cola.',
        tip: 'Dejá el centro de la frente, el hocico, el pecho, las patitas delanteras y la punta de la cola libres para el crema.',
        action: 'color'
      },
      {
        title: 'Rayitas atigradas y sombras',
        instruction:
          'Sumá las rayitas atigradas en caramelo naranja más intenso sobre la frente, orejas, lomo y cola, más sombras tibias donde se pliega el pelaje.',
        tip: 'Esas rayitas más oscuras sobre la base caramelo le dan el clásico look atigrado de anime.',
        action: 'color'
      },
      {
        title: 'Pelaje crema en carita, pecho y patas',
        instruction:
          'Pintá el resto del pelaje en tono marfil crema cálido con sombritas suaves beige en el pecho, debajo del moño y en las patitas.',
        tip: 'Sombrear con beige tibio el pelaje claro le da volumen de peluche sin ensuciarlo.',
        action: 'color'
      },
      {
        title: 'Sombra en el piso y toque final',
        instruction:
          'Cerrá pintando la sombra ovalada del piso en beige cálido bien suave y sin bordes duros debajo de las patitas y la cola.',
        tip: '¡Un michi anime digno de adoptar, Oli! Te quedó súper tierno y expresivo.',
        action: 'color'
      }
    ],
    strokes: []
  },
  {
    id: 'anime-perrito-esponjoso',
    code: 'A5b',
    levelId: 'nivel-anime-animales',
    order: 16,
    title: 'Perrito Esponjoso (Estilo Bond)',
    subtitle: 'Perro blanco gigante y peludito con orejas oscuras, moño negro y sonrisa bonachona',
    emoji: '🐶',
    category: 'anime-animales',
    difficulty: 'Base',
    durationMinutes: 18,
    materials: ANIME_MATERIALS,
    ...animeSteps('perrito-esponjoso'),
    steps: [
      {
        title: 'Círculo de la cabeza y cruz',
        instruction:
          'Con lápiz celeste suave trazá un círculo bien redondo para la cabeza del perrito y su cruz central de simetría.',
        tip: 'Dejá buen espacio debajo y a la derecha porque este perrito gigante tiene un cuerpo grandote y cola esponjosa.',
        action: 'suave'
      },
      {
        title: 'Hocico ovalado y orejas caídas',
        instruction:
          'Sumá el óvalo del hocico con la marca de la nariz en el medio y dos arcos caídos a los costados de la cabeza para las orejas.',
        tip: 'Hacer las orejas caídas y redondeadas le da al instante una expresión noble y bonachona.',
        action: 'suave'
      },
      {
        title: 'Collar y guía del moño',
        instruction:
          'Trazá la curva del collar alrededor del cuello y encajá el moño grande elegante justo debajo de la barbilla.',
        tip: 'Fijate que el nudo del moño quede bien centrado debajo del hocico.',
        action: 'suave'
      },
      {
        title: 'Óvalo grande del pecho y lomo',
        instruction:
          'Dibujá un óvalo bien amplio para el pecho mullido y el lomo curvo sentado de nuestro perrito gigante.',
        tip: 'Cuanto más ancho y redondeado sea el pecho, más abrazable se va a ver.',
        action: 'suave'
      },
      {
        title: 'Patas delanteras y pata trasera',
        instruction:
          'Marcá las dos patas delanteras firmes con sus óvalos en el piso y el óvalo grande de la pata trasera doblada a la derecha.',
        tip: 'Unir las patas al óvalo del cuerpo garantiza que el perrito se siente con estabilidad.',
        action: 'suave'
      },
      {
        title: 'Cola levantada y cierre',
        instruction:
          'Sumá la curva grande y alegre de la cola levantada hacia arriba a la derecha para completar todas las guías celestes.',
        tip: '¡Excelente estructura! Ya parece una nube gigante lista para cobrar vida.',
        action: 'suave'
      },
      {
        title: 'Ojitos dulces, cejas y nariz',
        instruction:
          'Con lápiz grafito bocetá los dos ojitos oscuros ovalados con su puntito blanco de brillo, cejitas cortas y la nariz grande redondeada.',
        tip: 'Unos ojos chicos y brillantes junto a una nariz grandota son la firma de este perrito estilo Bond.',
        action: 'normal'
      },
      {
        title: 'Hocico y sonrisa bonachona',
        instruction:
          'Bajá la rayita corta desde la nariz, abrí la sonrisa amplia y amable y sumá la curva suave del mentón debajo.',
        tip: 'Curvá las comisuras de la boca hacia arriba para que parezca siempre feliz de verte.',
        action: 'normal'
      },
      {
        title: 'Pelaje nube de la cabeza',
        instruction:
          'Convertí el círculo guía de la cabeza en mechones grandes y esponjosos en la coronilla y ambas mejillas.',
        tip: 'Agrupá el pelaje en mechones grandes tipo nube en vez de muchas rayitas sueltas.',
        action: 'normal'
      },
      {
        title: 'Dos orejas caídas redondeadas',
        instruction:
          'Bocetá ambas orejas caídas a izquierda y derecha con contorno suave y puntas redondeadas.',
        tip: 'Dejá que las orejas caigan pesaditas siguiendo la forma natural de la cabeza.',
        action: 'normal'
      },
      {
        title: 'Collar y moño elegante',
        instruction:
          'Dibujá el collar asomando entre el pelo del cuello y el moño elegante con sus dos pliegues en cada ala.',
        tip: 'El pelito de la cabeza puede tapar apenas el borde superior del collar para verse más natural.',
        action: 'normal'
      },
      {
        title: 'Pecho mullido y lomo curvo',
        instruction:
          'Esculpí los mechones abundantes del pecho ancho con piquitos suaves y trazá la curva limpia del lomo bajando a la derecha.',
        tip: 'Contrastar un lomo limpio con un pecho muy peludito se ve súper profesional en anime.',
        action: 'normal'
      },
      {
        title: 'Patas delanteras firmes',
        instruction:
          'Bocetá las dos patas delanteras sólidas con deditos redondeados, pelito en los costados y la patita trasera interior asomando al medio.',
        tip: 'Hacé las patitas bien gorditas y firmes como las de un perro guardián gigante.',
        action: 'normal'
      },
      {
        title: 'Pata trasera doblada',
        instruction:
          'Dibujá el muslo esponjoso de la pata trasera doblada a la derecha y su patita delantera apoyada en el piso.',
        tip: 'Agregá dos o tres piquitos de pelaje en el borde del muslo para mantener la textura mullida.',
        action: 'normal'
      },
      {
        title: 'Gran cola esponjosa levantada',
        instruction:
          'Bocetá la cola enorme y súper peluda levantada a la derecha, llena de mechoncitos suaves en toda la curva.',
        tip: 'Inclinar la punta hacia arriba transmite toda la energía de un perrito moviendo la cola.',
        action: 'normal'
      },
      {
        title: 'Base de apoyo y cierre',
        instruction:
          'Completá el boceto trazando el óvalo suave de apoyo debajo de las cuatro patas y chequeando la limpieza de las líneas.',
        tip: 'Revisá que los mechones del pecho y la cola se vean bien parejos antes de entintar.',
        action: 'normal'
      },
      {
        title: 'Tinta en ojos, nariz y sonrisa',
        instruction:
          'Entintá firmes los ojitos nobles (cuidando el brillo blanco en cada uno), las cejas cortas, la nariz grande y la sonrisa bonachona.',
        tip: 'Una tinta limpia y bien negra en la expresión hace que la carita irradie ternura.',
        action: 'firme'
      },
      {
        title: 'Tinta en cabeza nube y orejas',
        instruction:
          'Repasá con microfibra negra el pelaje mullido de la coronilla, las mejillas peluditas y ambas orejas caídas.',
        tip: 'Usá un trazo firme y continuo tipo marcador en todo el contorno exterior.',
        action: 'firme'
      },
      {
        title: 'Tinta en collar y moño elegante',
        instruction:
          'Entintá con prolijidad el collar entre el pelaje y el moño grande con sus pliegues interiores.',
        tip: 'Hacé las rayitas de los pliegues del moño un poquito más finas que el borde.',
        action: 'firme'
      },
      {
        title: 'Tinta en pecho mullido y lomo',
        instruction:
          'Pasá a tinta negra los mechones esponjosos del pecho, los pelitos interiores y la curva suave del lomo.',
        tip: 'Dejá que los trazos interiores de pelaje sean cortos y livianos.',
        action: 'firme'
      },
      {
        title: 'Tinta en patas delanteras',
        instruction:
          'Entintá ambas patas delanteras firmes, sus deditos redondeados y la patita interior que se asoma detrás.',
        tip: 'Marcá firmes las curvas de apoyo en la base de cada patita.',
        action: 'firme'
      },
      {
        title: 'Tinta en pata trasera doblada',
        instruction:
          'Repasá con tinta negra el muslo peludito de la pata trasera derecha y sus deditos apoyados.',
        tip: 'Mantené bien limpios los pliegues donde la pata se dobla al sentarse.',
        action: 'firme'
      },
      {
        title: 'Tinta en gran cola esponjosa',
        instruction:
          'Entintá la gran cola peluda siguiendo cada mechón curvo hasta la punta levantada.',
        tip: 'Trazar cada piquito de un solo movimiento hace que la cola se vea liviana y alegre.',
        action: 'firme'
      },
      {
        title: 'Base de apoyo y goma limpia',
        instruction:
          'Repasá el óvalo de apoyo debajo de las patas y, cuando seque la tinta, borrá por completo todas las guías celestes y el grafito.',
        tip: '¡Impecable, Oli! Tu perrito quedó súper nítido y listo para los tonos suaves.',
        action: 'goma'
      },
      {
        title: 'Orejas grises, nariz y rubor',
        instruction:
          'Pintá ambas orejas caídas en gris grafito degradado (más oscuro en las puntas y suave hacia arriba), la nariz oscura y un rubor rosadito muy suave debajo de los ojos.',
        tip: 'Ese rubor apenas rosado debajo de los ojos lo vuelve el perrito más bueno del mundo.',
        action: 'color'
      },
      {
        title: 'Collar y moño negro elegante',
        instruction:
          'Coloreá el collar y el moño en negro grafito suave dejando sutiles reflejos claros en los pliegues de la tela.',
        tip: 'Dejar un brillito suave en el centro y en las alas del moño evita que se vea plano.',
        action: 'color'
      },
      {
        title: 'Pelaje blanco nube en cabeza y cola',
        instruction:
          'Pintá la cabeza y la gran cola esponjosa en blanco marfil cálido, sumando sombras gris crema suaves debajo del mentón y en la base de la cola.',
        tip: 'En animales blancos, usar marfil y gris crema suave da volumen real sin perder blancura.',
        action: 'color'
      },
      {
        title: 'Pelaje blanco en pecho, lomo y patas',
        instruction:
          'Completá el pelaje blanco nube en todo el pecho ancho, el lomo, la panza y las patas, agregando sombras tibias debajo del collar y entre las piernas.',
        tip: 'Acompañá la forma de los mechones del pecho con sombritas suaves.',
        action: 'color'
      },
      {
        title: 'Degradado gris en las cuatro patas',
        instruction:
          'Pintá un degradado suave de gris grafito oscuro en las puntas de las cuatro patitas, fundiéndolo hacia arriba con el pelaje blanco.',
        tip: 'Apretá un poco más abajo en los deditos y aflojá la presión al subir por la pata.',
        action: 'color'
      },
      {
        title: 'Sombra en el piso y toque final',
        instruction:
          'Terminá pintando la sombra ovalada del piso en beige cálido suave (sin contorno negro) y dando los últimos toques de luz.',
        tip: '¡Borf! Te quedó igualito a un guardián gigante de película anime, Oli.',
        action: 'color'
      }
    ],
    strokes: []
  },
  {
    id: 'anime-conejito-flores',
    code: 'A5c',
    levelId: 'nivel-anime-animales',
    order: 17,
    title: 'Conejito Anime con Flores',
    subtitle: 'Conejito de orejas caídas con florcita de cerezo, moño rosa y ojos violeta brillantes',
    emoji: '🐰',
    category: 'anime-animales',
    difficulty: 'Base',
    durationMinutes: 18,
    materials: ANIME_MATERIALS,
    ...animeSteps('conejito-flores'),
    steps: [
      {
        title: 'Círculo base de la cabeza',
        instruction:
          'Con lápiz celeste suave trazá un círculo bien redondito y mullido en la parte superior para la cabeza del conejito.',
        tip: 'Mantené el trazo bien liviano para que después sea facilísimo borrarlo con goma.',
        action: 'suave'
      },
      {
        title: 'Cruz central y óvalos de ojos',
        instruction:
          'Dibujá la cruz central de simetría y ubicá dos óvalos grandes y expresivos para los ojos estilo anime.',
        tip: 'Dejá buen espacio al centro para la naricita y la sonrisa dulce.',
        action: 'suave'
      },
      {
        title: 'Orejas largas caídas en guía',
        instruction:
          'Agregá dos óvalos bien largos y redondeados colgando a ambos costados de la cabeza hasta llegar a la altura del pecho.',
        tip: 'Hacer las orejas bien largas y caídas es lo que le da ese aire adorable de conejito belier.',
        action: 'suave'
      },
      {
        title: 'Guía de la florcita y el moño',
        instruction:
          'Trazá un circulito arriba a la derecha junto a la oreja para ubicar la flor de cerezo, y las formas base del moño grande debajo del cuello.',
        tip: 'Encajar la florcita y el moño en guía evita que después se encimen con las orejas.',
        action: 'suave'
      },
      {
        title: 'Cuerpo en pera y patitas',
        instruction:
          'Debajo del moño dibujá un cuerpo redondito en forma de pera y los óvalos de las patitas delanteras juntas y la patita trasera a la derecha.',
        tip: 'Hacé el cuerpo bien gordito abajo para que el conejito se vea tierno y estable.',
        action: 'suave'
      },
      {
        title: 'Colita pompón y cierre',
        instruction:
          'Sumá el círculo esponjoso de la colita pompón asomando a la derecha para cerrar todas las guías celestes.',
        tip: '¡Bárbaro! Ya tenés la silueta completa del conejito lista para bocetar.',
        action: 'suave'
      },
      {
        title: 'Ojos grandes anime con brillos',
        instruction:
          'Con lápiz grafito bocetá ambos ojos brillantes con pestañitas laterales, cejitas cortas, iris grandes y dos reflejos blancos en cada ojo.',
        tip: 'Unas pestañitas finas en la esquina externa hacen la mirada súper dulce y expresiva.',
        action: 'normal'
      },
      {
        title: 'Naricita en "Y", boquita y rubor',
        instruction:
          'Dibujá la clásica naricita de conejo en forma de "Y", la sonrisa suave y las rayitas diagonales de rubor en ambas mejillas.',
        tip: 'Hacé la boquita chiquita y curva para mantener un gesto delicado.',
        action: 'normal'
      },
      {
        title: 'Contorno suave de la cabeza',
        instruction:
          'Delineá la cabeza redondita con un par de pelitos finos en la coronilla y mejillas bien mullidas.',
        tip: 'Seguí el círculo celeste redondeando suave las mejillas para que parezca de peluche.',
        action: 'normal'
      },
      {
        title: 'Florcita de cerezo de cinco pétalos',
        instruction:
          'Sobre el circulito guía de la derecha dibujá la flor de cerezo de cinco pétalos con una pequeña muesquita en la punta de cada pétalo y su centro redondo.',
        tip: 'Esa pequeña muesca en la punta de cada pétalo es el secreto para dibujar flores de sakura.',
        action: 'normal'
      },
      {
        title: 'Dos orejas largas caídas',
        instruction:
          'Bocetá la oreja izquierda cayendo suave y doblándose apenas para mostrar su interior, y la oreja derecha larga cayendo lisa a su costado.',
        tip: 'Usá curvas largas y continuas a lo largo de toda la oreja para que se vea sedosa.',
        action: 'normal'
      },
      {
        title: 'Moño grande con dos cintas',
        instruction:
          'Dibujá la cinta del cuello, las dos lazadas mullidas del moño con sus arruguitas y las dos puntas cayendo sobre el pecho.',
        tip: 'Curvar un poquito las puntas de las cintas hace que el moño tenga movimiento.',
        action: 'normal'
      },
      {
        title: 'Pecho mullido y hombros',
        instruction:
          'Trazá los costados del pecho con mechoncitos cortos y suaves saliendo debajo del moño grande.',
        tip: 'Con poquitos piquitos de pelaje en el borde ya se siente súper suave.',
        action: 'normal'
      },
      {
        title: 'Patitas delanteras juntas',
        instruction:
          'Bocetá las dos patitas delanteras apoyadas juntitas al frente con deditos redondos y un poco de la patita trasera que asoma a la izquierda.',
        tip: 'Mantené las puntas de las patitas a la misma altura para que apoyen parejo.',
        action: 'normal'
      },
      {
        title: 'Lomo curvo y patita trasera',
        instruction:
          'Bajá la curva gordita del lomo a la derecha y dibujá la patita trasera doblada asomando adelante con sus deditos.',
        tip: 'Una curva bien redondita en el lomo resalta la silueta tierna del conejito.',
        action: 'normal'
      },
      {
        title: 'Colita pompón y base de apoyo',
        instruction:
          'Completá el boceto con la colita pompón de borde ondulado tipo algodón y el óvalo de apoyo debajo de las patitas.',
        tip: 'Hacé el contorno de la colita con pequeñas nubecitas para que parezca un pompón real.',
        action: 'normal'
      },
      {
        title: 'Tinta en ojos, naricita y rubor',
        instruction:
          'Pasá a tinta negra firme en los ojos grandes con sus brillos blancos bien nítidos, las pestañitas, la naricita en "Y", la sonrisa y el rubor.',
        tip: 'Engrosá un poquito la pestaña superior para que la mirada resalte muchísimo.',
        action: 'firme'
      },
      {
        title: 'Tinta en cabeza y flor de cerezo',
        instruction:
          'Entintá el contorno mullido de la cabeza con sus pelitos arriba y cada uno de los cinco pétalos de la florcita de cerezo.',
        tip: 'Dejá bien limpio el centro redondito de la flor para pintarlo de amarillo dorado.',
        action: 'firme'
      },
      {
        title: 'Tinta en ambas orejas largas',
        instruction:
          'Repasá con tinta negra continua ambas orejas largas caídas, incluyendo el pliegue suave del interior de la oreja izquierda.',
        tip: 'Mover toda la mano al trazar la oreja te ayuda a lograr curvas limpias sin cortes.',
        action: 'firme'
      },
      {
        title: 'Tinta en el moño grande y cintas',
        instruction:
          'Entintá el contorno firme del moño grande del cuello, el nudo central, las dos cintas colgando y las arruguitas finas.',
        tip: 'Hacé las arruguitas internas del moño más delgaditas que el borde exterior.',
        action: 'firme'
      },
      {
        title: 'Tinta en pecho y patitas delanteras',
        instruction:
          'Pasá a tinta negra el pecho mullido y las patitas delanteras juntas con sus deditos redondeados.',
        tip: 'Cuidá que las líneas del pecho no invadan las cintas del moño que van adelante.',
        action: 'firme'
      },
      {
        title: 'Tinta en lomo y patita trasera',
        instruction:
          'Entintá la curva del lomo, los pelitos suaves del costado y la patita trasera doblada.',
        tip: 'Usá un trazo continuo y seguro para toda la espalda redondeada.',
        action: 'firme'
      },
      {
        title: 'Tinta en la colita pompón',
        instruction:
          'Repasá con tinta negra las ondas esponjosas de la colita pompón a la derecha.',
        tip: 'Mantené las curvas bien redonditas para que se vea súper algodonosa.',
        action: 'firme'
      },
      {
        title: 'Base de apoyo y goma limpia',
        instruction:
          'Terminá de entintar el óvalo de apoyo y, una vez seca la tinta, borrá con goma blanca todas las guías celestes y el lápiz.',
        tip: 'Limpiá bien alrededor de la flor y el moño para que los colores pastel brillen puros.',
        action: 'goma'
      },
      {
        title: 'Ojos azul violáceo, nariz y rubor',
        instruction:
          'Pintá los ojos en azul violáceo brillante (índigo profundo arriba y lavanda luminoso abajo, cuidando los brillos blancos), la naricita y un rubor rosado tierno.',
        tip: 'El azul violáceo en los ojos combina de maravilla con el rosa pastel de la flor y el moño.',
        action: 'color'
      },
      {
        title: 'Flor de cerezo y gran moño rosa',
        instruction:
          'Coloreá los cinco pétalos de la flor de cerezo en rosa pastel con su centro en amarillo dorado suave, y pintá todo el moño grande en rosa pastel con sombras rosadas en los pliegues.',
        tip: 'Sumar un rosa apenas más intenso en el nudo y debajo de las lazadas da volumen real al moño.',
        action: 'color'
      },
      {
        title: 'Interior durazno de la oreja',
        instruction:
          'Pintá el interior visible de la oreja izquierda caída en tono durazno rosado clarito, difuminando el color bien suave.',
        tip: 'Colorear el interior de la oreja abierta le da profundidad y un toque súper tierno.',
        action: 'color'
      },
      {
        title: 'Pelaje perlado en cabeza y orejas',
        instruction:
          'Coloreá la cabeza y ambas orejas en blanco perlado crema muy suave, sumando el degradado durazno tibio en la punta de la oreja derecha y sombritas debajo de las mejillas.',
        tip: 'No hace falta tapar toda la hoja: dejar zonas casi blancas ilumina la carita.',
        action: 'color'
      },
      {
        title: 'Pelaje crema en cuerpo y colita',
        instruction:
          'Pintá el cuerpo, las patitas y la colita pompón en crema cálido con sombreado beige durazno suave debajo del moño, en la panza y en la base de la cola.',
        tip: 'Sombrear con crema tibio en animales blancos es un truco favorito de ilustradores anime.',
        action: 'color'
      },
      {
        title: 'Sombra en el piso y toque final',
        instruction:
          'Terminá reemplazando el borde inferior por una sombra ovalada suave en beige cálido debajo del conejito y últimos toques de brillo.',
        tip: '¡Qué ternura, Oli! Este conejito con flor de cerezo parece salido de un libro de arte anime.',
        action: 'color'
      }
    ],
    strokes: []
  },
  {
    id: 'anime-chica-con-perrito',
    code: 'A5d',
    levelId: 'nivel-anime-animales',
    order: 18,
    title: 'Chica Anime con su Perrito',
    subtitle: 'Escena completa: chica estilo anime abrazando feliz a su perrito gigante esponjoso',
    emoji: '💖',
    category: 'anime-animales',
    difficulty: 'Maestría',
    durationMinutes: 25,
    materials: ANIME_MATERIALS,
    ...animeSteps('chica-con-perrito'),
    steps: [
      {
        title: 'Cabeza de la chica, cruz y broches',
        instruction:
          'A la izquierda de la hoja trazá en lápiz celeste la cabeza inclinada hacia la derecha, la cruz central, los dos círculos de ojos y los triángulos de sus broches.',
        tip: 'Dejá toda la mitad derecha despejada para encajar cómodamente a su perrito gigante.',
        action: 'suave'
      },
      {
        title: 'Vestido trapecio y brazo abrazando',
        instruction:
          'Debajo de la cabeza dibujá el trapecio del vestido escolar y trazá el brazo curvándose hacia la derecha con un óvalo para la mano que abraza.',
        tip: 'Extender el brazo hacia la derecha conecta de inmediato a los dos personajes en la escena.',
        action: 'suave'
      },
      {
        title: 'Cabeza del perrito, hocico y oreja',
        instruction:
          'Pegada a la derecha dibujá la cabeza redonda del perrito con su cruz, el óvalo del hocico y su oreja caída derecha.',
        tip: 'Hacer que ambas cabezas casi se rocen transmite al instante todo el cariño del abrazo.',
        action: 'suave'
      },
      {
        title: 'Moño y gran óvalo del perrito',
        instruction:
          'Agregá el óvalo guía del moño debajo del mentón del perro y el gran óvalo de su cuerpo sentado apoyado junto a la chica.',
        tip: 'Fijate que el brazo de la chica pase justo por delante del pecho mullido del perrito.',
        action: 'suave'
      },
      {
        title: 'Patitas del perrito y piernas',
        instruction:
          'Sumá los óvalos de las patitas del perrito en la base y las marcas suaves de las rodillas de la chica asomando debajo del vestido.',
        tip: 'Alinear las patitas del perro abajo da una base sólida a toda la composición.',
        action: 'suave'
      },
      {
        title: 'Cola del perrito y cierre',
        instruction:
          'Completá las guías celestes con el óvalo curvo de la cola peluda a la extrema derecha.',
        tip: '¡Estructura de maestría lista! Dos personajes en una sola lámina perfectamente equilibrados.',
        action: 'suave'
      },
      {
        title: 'Carita feliz de la chica',
        instruction:
          'Con lápiz grafito bocetá los ojos grandes y brillantes de la chica, las cejas alegres, la naricita puntito, la sonrisa abierta feliz y las rayitas de rubor.',
        tip: 'Incliná ligeramente la expresión acompañando el giro cariñoso de su cabeza.',
        action: 'normal'
      },
      {
        title: 'Pelo bob y broches de la chica',
        instruction:
          'Dibujá el flequillo en puntas, el mechoncito rebelde arriba, la melena bob envolviendo las mejillas y los dos broches cónicos con borde ondeado.',
        tip: 'Dejá que el mechón derecho del bob toque suavemente la cabecita del perrito.',
        action: 'normal'
      },
      {
        title: 'Cuello, puño y brazo abrazando',
        instruction:
          'Bocetá el cuello blanco chiquito con broche redondo y dos cintitas cortas, el brazo estirado con puño ancho bordado, la mano abierta de cinco dedos abrazando y los deditos de la otra mano asomando sobre el hombro derecho del perro.',
        tip: 'Esos deditos asomando detrás del hombro del perrito hacen que el abrazo se sienta 100% real.',
        action: 'normal'
      },
      {
        title: 'Vestido con bordado y rodillas',
        instruction:
          'Dibujá el vestido escolar largo con sus líneas de pespunte verticales, el ruedo ancho ornamentado abajo y las rodillas asomando en el borde inferior.',
        tip: 'Dibujá el bordado del ruedo con pequeños arquitos repetidos siguiendo la curva de la tela.',
        action: 'normal'
      },
      {
        title: 'Carita noble del perrito',
        instruction:
          'Bocetá la expresión dulce del perrito: ojitos oscuros con brillito, cejas cortas, nariz grande redondeada y sonrisa bonachona.',
        tip: 'Una sonrisa tranquila en el perrito contrasta hermoso con la risa abierta de la chica.',
        action: 'normal'
      },
      {
        title: 'Cabeza peludita y oreja caída',
        instruction:
          'Transformá la cabeza del perro en mechones esponjosos y delineá su oreja caída derecha (la izquierda queda tapada detrás del pelo de la chica).',
        tip: 'Recordá que su oreja izquierda no se ve porque está pegadita a su amiga.',
        action: 'normal'
      },
      {
        title: 'Collar y moño del perrito',
        instruction:
          'Bocetá el collar y el moño elegante apoyados debajo de la barbilla del perrito, justo por encima del brazo que lo abraza.',
        tip: 'Hacé el moño con alas mullidas y pliegues suaves igual que en la clase anterior.',
        action: 'normal'
      },
      {
        title: 'Pecho mullido y lomo del perrito',
        instruction:
          'Dibujá los mechones peluditos del pecho por detrás del brazo de la chica y la curva limpia del lomo bajando hacia la derecha.',
        tip: 'Interrumpí las líneas del pecho al llegar al brazo para respetar qué está en primer plano.',
        action: 'normal'
      },
      {
        title: 'Patas delanteras y trasera',
        instruction:
          'Bocetá las dos patas delanteras firmes y la pata trasera sentada a la derecha con sus deditos redondos y mechones de pelaje.',
        tip: 'Fijate que las patitas apoyen firmes al lado del borde inferior del vestido.',
        action: 'normal'
      },
      {
        title: 'Cola esponjosa y cierre',
        instruction:
          'Completá el boceto a lápiz con la cola peluda enroscada a la extrema derecha y revisá el encaje completo de ambos personajes.',
        tip: '¡Qué escena increíble! Chequeá sobre todo el abrazo de la mano antes de entintar.',
        action: 'normal'
      },
      {
        title: 'Tinta en rostro de la chica',
        instruction:
          'Empezá a entintar por el personaje en primer plano: ojos grandes, pestañas gruesas, cejas, sonrisa abierta, contorno facial y rayitas de rubor.',
        tip: 'Entintar primero lo que está adelante evita cruzar sin querer líneas del fondo.',
        action: 'firme'
      },
      {
        title: 'Tinta en pelo bob y broches',
        instruction:
          'Repasá con tinta negra el flequillo en puntas, el mechoncito de arriba, la melena bob y ambos broches cónicos con su borde ondeado.',
        tip: 'Levantá suave la punta en cada mechón del flequillo para que termine fino.',
        action: 'firme'
      },
      {
        title: 'Tinta en brazo y mano abrazando',
        instruction:
          'Entintá el cuellito con el broche circular y cintas, la manga, el puño ancho bordado, la mano abierta de cinco dedos abrazando y los deditos sobre el hombro del perro.',
        tip: 'Trazá con cuidado los cinco dedos redondeados: son el corazón del abrazo.',
        action: 'firme'
      },
      {
        title: 'Tinta en vestido, bordado y piernas',
        instruction:
          'Pasá a tinta firme todo el vestido escolar, las rayitas de pespunte, el bordado ornamentado del ruedo y las rodillas en el borde inferior.',
        tip: 'Tomate un segundo extra en el bordado del ruedo para que luzca de gala.',
        action: 'firme'
      },
      {
        title: 'Tinta en cabeza y oreja del perrito',
        instruction:
          'Ahora pasá al perrito: entintá sus ojitos nobles, la nariz grande, la sonrisa bonachona, el pelaje de la cabeza y su oreja caída derecha.',
        tip: 'Dejá bien limpio el borde donde el pelo de la chica se apoya contra la cabecita del perro.',
        action: 'firme'
      },
      {
        title: 'Tinta en collar, moño y pecho',
        instruction:
          'Repasá con tinta negra el collar, el moño elegante, los mechones mullidos del pecho y la curva del lomo.',
        tip: 'Respetá la mano y el brazo de la chica frenando la tinta justo en su borde.',
        action: 'firme'
      },
      {
        title: 'Tinta en patas del perrito',
        instruction:
          'Entintá las patas delanteras firmes, la pata trasera sentada y los deditos redondos del perrito.',
        tip: 'Mantené el mismo grosor firme estilo marcador en ambos personajes para que se vean del mismo mundo.',
        action: 'firme'
      },
      {
        title: 'Cola del perrito y goma limpia',
        instruction:
          'Entintá la cola esponjosa a la derecha y, cuando toda la tinta esté bien seca, borrá por completo las guías celestes y el lápiz.',
        tip: '¡Un entintado digno de portada de manga, Oli! Ahora viene la parte más divertida: el color.',
        action: 'goma'
      },
      {
        title: 'Piel, ojos esmeralda y manos',
        instruction:
          'Pintá la piel durazno suave en rostro, cuello, la mano que abraza, los deditos sobre el hombro del perro y las rodillas; sumá ojos verde esmeralda con brillos, boca coral y rubor.',
        tip: 'Pintar primero todas las zonas de piel con el mismo tono mantiene a la chica súper armoniosa.',
        action: 'color'
      },
      {
        title: 'Cabello rosa pastel con brillos',
        instruction:
          'Coloreá la melena bob en rosa pastel dejando la banda de brillo clara en la coronilla y sombras rosa más profundo detrás del cuello.',
        tip: 'Oscurecer el pelo detrás del cuello le da volumen inmediato al bob.',
        action: 'color'
      },
      {
        title: 'Vestido negro, bordado dorado y broches',
        instruction:
          'Pintá el vestido y ambos broches en negro grafito, el puño, el ruedo ornamentado, los bordes de broches y el medallón en dorado brillante, las cintas cortas en rojo carmesí y una sombrita suave en el cuello blanco.',
        tip: 'El dorado sobre el negro grafito hace que el uniforme luzca verdaderamente elegante.',
        action: 'color'
      },
      {
        title: 'Oreja, nariz, moño y rubor del perrito',
        instruction:
          'Pintá la oreja caída derecha y la nariz del perrito en gris grafito degradado, el collar y el moño en negro suave con reflejos y un rubor rosadito bajo sus ojos.',
        tip: 'Con el rubor en ambos personajes se siente todavía más la alegría del momento.',
        action: 'color'
      },
      {
        title: 'Pelaje blanco cremita del perrito',
        instruction:
          'Coloreá todo el pelaje del perrito en blanco marfil cremita, agregando sombras cálidas gris beige en el pecho, detrás del brazo que lo abraza, en las patas y en la cola.',
        tip: 'Colocar una sombrita suave debajo del brazo de la chica integra a los dos personajes al 100%.',
        action: 'color'
      },
      {
        title: 'Patitas grises y sombra final',
        instruction:
          'Terminá pintando el degradado gris grafito en las puntas de las patitas del perrito y la sombra suave beige cálido en el piso.',
        tip: '¡Obra maestra nivel 10, Oli! Completaste toda la sección de Animales Anime: ¡sacale foto para Mi Galería!',
        action: 'color'
      }
    ],
    strokes: []
  },
  {
    id: 'anime-nutria-estrellita',
    code: 'A5e',
    levelId: 'nivel-anime-animales',
    order: 20,
    title: 'Nutria con Estrellita',
    subtitle: 'Nutria bebé chibi abrazando una estrellita dorada con ojitos brillantes y cola curva',
    emoji: '🦦',
    category: 'anime-animales',
    difficulty: 'Base',
    durationMinutes: 20,
    materials: ANIME_MATERIALS,
    ...animeSteps('nutria-estrellita'),
    steps: [
      {
        title: 'Óvalo base de la cabeza',
        instruction:
          'Con lápiz celeste bien liviano trazá un óvalo horizontal gordito en la parte superior del centro de la hoja.',
        tip: 'Hacé la cabeza un poquito más ancha que alta para darle el toque súper tierno de nutria bebé.',
        action: 'suave'
      },
      {
        title: 'Cruz central y línea de ojos',
        instruction:
          'Dibujá la línea vertical suave atravesando la cabeza hasta abajo y la línea horizontal curva a la altura de los ojos.',
        tip: 'Esta cruz te ayuda a centrar el hociquito, la estrellita y las dos patitas.',
        action: 'suave'
      },
      {
        title: 'Óvalos guía de ojos y orejitas',
        instruction:
          'Sumá dos círculos iguales para los ojos sobre la línea horizontal y dos arquitos chiquitos a los costados para las orejas.',
        tip: 'Las orejas de la nutria son bien redonditas y pequeñas, ubicadas bajito en los laterales.',
        action: 'suave'
      },
      {
        title: 'Cuerpo en pera sentadita',
        instruction:
          'Debajo de la cabeza trazá un óvalo grande y panzón apoyado sobre el piso para formar el cuerpo sentado.',
        tip: 'Dejá que la cabeza y el cuerpo se superpongan apenitas para que parezca bien rechonchita.',
        action: 'suave'
      },
      {
        title: 'Estrella y bracitos en guía',
        instruction:
          'En el centro del pecho dibujá una estrellita de cinco puntas suave y dos óvalos chiquitos a los costados marcando los bracitos.',
        tip: 'Mirá que las dos puntas del medio de la estrella queden justo donde apoyarán las patitas.',
        action: 'suave'
      },
      {
        title: 'Patitas traseras y cola curva',
        instruction:
          'Agregá dos óvalos abajo para las patitas sentadas y una curva larga y gruesa hacia la derecha para la cola.',
        tip: 'Afilá suave la cola hacia la punta que vuelve a tocar la base del cuerpo.',
        action: 'suave'
      },
      {
        title: 'Ojos grandes con destellos',
        instruction:
          'Pasá al lápiz 2B y dibujá los ojos redonditos bien expresivos, con pupilas oscuras y estrellitas blancas de brillo.',
        tip: 'Dejar dos o tres brillitos sin rellenar hace que la mirada brille como cristal.',
        action: 'normal'
      },
      {
        title: 'Cejitas, nariz, sonrisa y rubor',
        instruction:
          'Bocetá las dos cejitas en óvalo arriba, la naricita redondeada, la sonrisa abierta con lengua y las rayitas de rubor.',
        tip: 'Hacé la boca con forma de doble curvita suave tipo "W" para darle una sonrisa feliz.',
        action: 'normal'
      },
      {
        title: 'Contorno peludito de la cabeza',
        instruction:
          'Repasá la cabeza con el mechoncito de tres puntas arriba y la línea peludita en las mejillas que separa el hocico claro.',
        tip: 'Agregá dos o tres piquitos cortos en las mejillas para que el pelaje se vea mullido.',
        action: 'normal'
      },
      {
        title: 'Orejitas redondas y bigotes',
        instruction:
          'Definí el borde y los pliegues internos de ambas orejitas y trazá tres bigotes curvos saliendo de cada mejilla.',
        tip: 'Mové la muñeca rápido y liviano para que los bigotes terminen bien finitos.',
        action: 'normal'
      },
      {
        title: 'Estrellita de cinco puntas',
        instruction:
          'Sobre la guía dibujá la estrella con puntas redondeadas y tiernas, dejando libre el espacio donde se apoyan los deditos.',
        tip: 'Redondear las cinco puntas hace que la estrella combine con el estilo suave del personaje.',
        action: 'normal'
      },
      {
        title: 'Bracitos abrazando la estrella',
        instruction:
          'Bocetá los dos bracitos gorditos curvados hacia el pecho y los deditos redondeados sosteniendo firme cada lado de la estrella.',
        tip: 'Dibujá tres curvitas cortas por pata para sugerir los dedos sin recargar el trazo.',
        action: 'normal'
      },
      {
        title: 'Cuerpo y pelaje de la pancita',
        instruction:
          'Definí los hombros, los flancos redonditos, la base sentada y la línea suave de pelitos separando la pancita crema.',
        tip: 'Hacé trazos peluditos chiquitos en el borde izquierdo de la panza para darle textura.',
        action: 'normal'
      },
      {
        title: 'Patita trasera izquierda',
        instruction:
          'Bocetá la patita izquierda levantada con tres deditos redondos mirando al frente y las rayitas suaves entre cada dedo.',
        tip: 'Fijate que los deditos queden juntitos arriba y la planta redondeada abajo.',
        action: 'normal'
      },
      {
        title: 'Patita trasera derecha',
        instruction:
          'Dibujá ahora la patita derecha en espejo, apoyada sobre la panza con sus deditos redondos hacia arriba.',
        tip: 'Comparala con la izquierda para que tengan el mismo tamaño y ternura.',
        action: 'normal'
      },
      {
        title: 'Cola esponjosa curva',
        instruction:
          'Cerrá el boceto trazando el lomo de la cola gruesa y curva rodeando el costado derecho hasta apoyar detrás del pie.',
        tip: 'Una cola bien ancha y fluida equilibra el peso de la nutria sentadita.',
        action: 'normal'
      },
      {
        title: 'Tinta en ojos y estrellitas',
        instruction:
          'Con microfibra negra repasá firme ambos ojos, rellená las pupilas y cuidá mucho dejar limpios los brillitos en estrella.',
        tip: 'Girar la hoja un poquito te ayuda a redondear mejor el arco superior.',
        action: 'firme'
      },
      {
        title: 'Tinta en nariz, sonrisa y cejitas',
        instruction:
          'Entintá las cejas pequeñas, la naricita ovalada, la sonrisa abierta con su lengua y las rayitas diagonales del rubor.',
        tip: 'Mantené las líneas del rubor bien finitas para que luzcan dulces al colorear.',
        action: 'firme'
      },
      {
        title: 'Tinta en cabeza, orejas y bigotes',
        instruction:
          'Repasá en negro el contorno completo de la cabeza, el mechón superior, las orejitas y los seis bigotes largos.',
        tip: 'Asegurate de pasar los bigotes de un solo trazo seguro desde el cachete hacia afuera.',
        action: 'firme'
      },
      {
        title: 'Tinta en estrella y bracitos',
        instruction:
          'Entintá las curvas suaves de la estrellita de cinco puntas y los dos bracitos con sus deditos sosteniéndola.',
        tip: 'Repasá primero las patitas y después conectá las líneas de la estrella detrás de ellas.',
        action: 'firme'
      },
      {
        title: 'Tinta en cuerpo y pancita',
        instruction:
          'Pasá a tinta el lomo, los costados rechonchos y las líneas peluditas suaves que enmarcan la pancita.',
        tip: 'Dejá algunos tramos de la panza apenitas finos para que se vean suaves y algodonosos.',
        action: 'firme'
      },
      {
        title: 'Tinta en ambas patitas traseras',
        instruction:
          'Entintá la patita izquierda y la derecha con sus deditos redonditos y los pliegues internos bien definidos.',
        tip: 'Marcá firmes los bordes externos que apoyan sobre el suelo.',
        action: 'firme'
      },
      {
        title: 'Tinta en la cola esponjosa',
        instruction:
          'Completá el entintado repasando la gran cola curva y el pequeño pliegue interior donde se une a la cadera.',
        tip: 'Una sola línea curva continua hace que la cola se vea bien suave.',
        action: 'firme'
      },
      {
        title: 'Goma limpia sobre toda la hoja',
        instruction:
          'Esperá un ratito a que seque la tinta y borrá suavemente todas las guías celestes para dejar la nutria impecable.',
        tip: 'Pasá la goma despacio alrededor de los bigotes para no arrugar el papel.',
        action: 'goma'
      },
      {
        title: 'Ojos verde agua, nariz y boca',
        instruction:
          'Pintá la parte inferior de los iris en verde agua suave, la nariz en marrón chocolate y el interior de la boca en coral rosado.',
        tip: 'El contraste entre el verde agua y los brillos blancos le da magia a la mirada.',
        action: 'color'
      },
      {
        title: 'Rubor rosadito y pancita crema',
        instruction:
          'Coloreá el hocico, las mejillas inferiores y la pancita en crema clarito, y sumá rubor durazno rosado bajo los ojos.',
        tip: 'Difuminá apenas los bordes del rubor para que quede bien tierno.',
        action: 'color'
      },
      {
        title: 'Base marrón clarito del pelaje',
        instruction:
          'Dá una capa pareja de marrón claro suave en la cabeza, orejas, bracitos, espalda, patitas y toda la cola.',
        tip: 'Respetá la forma de la pancita crema y las dos cejitas claritas.',
        action: 'color'
      },
      {
        title: 'Sombras y luces del pelaje',
        instruction:
          'Agregá sombras suaves en marrón un poco más oscuro bajo la cabeza, brazos, cadera y cola, y dejá luz en la coronilla.',
        tip: 'También rellená las cejitas ovaladas en crema para que resalten sobre la frente.',
        action: 'color'
      },
      {
        title: 'Estrellita amarilla brillante',
        instruction:
          'Pintá la estrella en amarillo pastel luminoso dejando un borde cálido dorado abajo y un brillo clarito arriba.',
        tip: 'Ese degrade simple hace que la estrellita parezca brillar entre las manos de la nutria.',
        action: 'color'
      },
      {
        title: 'Sombra en el piso y toque final',
        instruction:
          'Terminá pintando la sombra ovalada beige suave debajo de la nutria y la cola para apoyarla en la hoja.',
        tip: '¡Preciosa, Oli! Tu nutria con estrellita quedó digna de sticker.',
        action: 'color'
      }
    ],
    strokes: []
  },
  A5F_LESSON,
  A5G_LESSON,
  A5H_LESSON,
  A5I_LESSON,
  A5J_LESSON,
  A5K_LESSON,
  A5L_LESSON,
  A5M_LESSON,
  A5N_LESSON
];
