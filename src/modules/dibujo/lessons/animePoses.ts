import type { DrawingLesson } from '../types';
import { A4E_LESSON } from './poses/a4eCorriendoMochila';
import { A4F_LESSON } from './poses/a4fParaguas';
import { A4G_LESSON } from './poses/a4gGirandoVestido';
import { A4H_LESSON } from './poses/a4hAbrazandoRodillas';
import { A4I_LESSON } from './poses/a4iPoseMagica';
import { A4J_LESSON } from './poses/a4jChibiSaludando';
import { A4K_LESSON } from './poses/a4kCaminandoBufanda';
import { A4L_LESSON } from './poses/a4lLeyendoLibro';
import { A4M_LESSON } from './poses/a4mPatines';
import { A4N_LESSON } from './poses/a4nHeroinaCapa';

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

/** Sección 4: Cuerpo Entero y Posturas (14 lecciones · 30 pasos c/u) */
export const ANIME_CUERPO_LESSONS: DrawingLesson[] = [
  {
    id: 'anime-uniforme-paz',
    code: 'A4a',
    levelId: 'nivel-anime-cuerpo',
    order: 11,
    title: 'De Pie: Uniforme y Signo de Paz',
    subtitle: 'Cuerpo entero proporcionado (~4 cabezas) con vestido escolar, medias altas y mano en V',
    emoji: '✌️',
    category: 'anime-cuerpo',
    difficulty: 'Intermedio',
    durationMinutes: 24,
    materials: ANIME_MATERIALS,
    ...animeSteps('uniforme-paz'),
    steps: [
      {
        title: 'Cabeza base y cruz central',
        instruction:
          'Con lápiz celeste suave trazá el círculo de la cabeza bien arriba en la hoja, la cruz central de simetría y la curva delicada del mentón.',
        tip: 'Dejá espacio libre debajo para unas 4 cabezas de altura así te entra todo el cuerpo entero cómodo.',
        action: 'suave'
      },
      {
        title: 'Broches, cuello y hombros',
        instruction:
          'Sumá los dos triangulitos guía de los broches a los costados de la cabeza, el cuello finito y la línea horizontal de los hombros con sus bolitas.',
        tip: 'Mantené los hombros apenas más anchos que la cabeza para conservar las proporciones anime.',
        action: 'suave'
      },
      {
        title: 'Brazo derecho levantado (paz)',
        instruction:
          'A la izquierda de tu hoja trazá el brazo derecho doblado hacia arriba con bolita en el codo y un óvalo cerca de la mejilla para la mano en V.',
        tip: 'Ubicá el óvalo de la mano justo a la altura del mentón: después vas a sacar los deditos desde ahí.',
        action: 'suave'
      },
      {
        title: 'Trapecio en A del vestido',
        instruction:
          'Desde los hombros bajá dos líneas abiertas en forma de A y cerralas abajo con una curva suave para encajar el volumen del vestido escolar.',
        tip: 'Hacer la línea del ruedo ligeramente curva hacia abajo da sensación de volumen real alrededor del cuerpo.',
        action: 'suave'
      },
      {
        title: 'Brazo izquierdo y mano guía',
        instruction:
          'Del otro lado trazá el brazo izquierdo extendido suavemente hacia afuera con su bolita de codo y la formita simple de la mano abierta.',
        tip: 'Fijate que el codo cae cerca de la mitad del torso y la mano apenas pasa la altura del ruedo.',
        action: 'suave'
      },
      {
        title: 'Piernas, rodillas y zapatos',
        instruction:
          'Completá el maniquí celeste bajando las dos piernas rectas y parejas, marcando las bolitas de las rodillas y dos óvalos iguales para los zapatos.',
        tip: 'Chequeá que ambos zapatos apoyen sobre la misma línea imaginaria para que quede bien parada.',
        action: 'suave'
      },
      {
        title: 'Rostro feliz: ojos y sonrisa',
        instruction:
          'Sobre las guías suaves bocetá con lápiz 2B los dos ojos grandes con sus iris y brillos, las cejas, el puntito de la nariz, la sonrisa abierta y el mentón.',
        tip: 'Dejá siempre un ojo de distancia en el centro para que la mirada quede dulce y simétrica.',
        action: 'normal'
      },
      {
        title: 'Flequillo, coronilla y broches',
        instruction:
          'Dibujá el flequillo en mechones puntiagudos cayendo sobre la frente, la coronilla con el mechoncito rebelde arriba y ambos broches cónicos con su borde.',
        tip: 'Subí el volumen superior del pelo un poquito por fuera del círculo celeste.',
        action: 'normal'
      },
      {
        title: 'Melena bob a los lados',
        instruction:
          'Bajá los mechones curvos del bob abrazando las mejillas hacia adentro en ambos costados, dejando libre el espacio donde va la mano levantada.',
        tip: 'Terminá cada mechón con una puntita fina y suave para lograr el movimiento clásico del bob anime.',
        action: 'normal'
      },
      {
        title: 'Mano en V y manga derecha',
        instruction:
          'Bocetá la mano derecha haciendo el signo de paz (índice y mayor abiertos en V, los otros dedos doblados sobre la palma), el puño y la manga doblada.',
        tip: 'Dibujar primero los dedos largos en V te ayuda a acomodar bien fácil el pulgar adelante.',
        action: 'normal'
      },
      {
        title: 'Cuello blanco y moño central',
        instruction:
          'Dibujá el cuello escolar redondeado con su borde interno, el broche redondito al centro y el moño con sus dos cintas cayendo parejas.',
        tip: 'Centrá el nudo del moño justo sobre el eje vertical celeste de la cabeza.',
        action: 'normal'
      },
      {
        title: 'Manga izquierda y mano abierta',
        instruction:
          'Del lado derecho de la hoja bocetá la manga larga con su puño ancho y la mano izquierda abierta con cinco deditos delgados y relajados.',
        tip: 'Curvá apenitas los dedos hacia afuera para que la postura se vea natural y simpática.',
        action: 'normal'
      },
      {
        title: 'Cuerpo del vestido y pliegues',
        instruction:
          'Definí los costados acampanados del vestido y trazá pliegues verticales suaves que nacen desde la zona media y se abren hacia abajo.',
        tip: 'Hacé los pliegues con trazos livianos y continuos sin apretar demasiado el lápiz.',
        action: 'normal'
      },
      {
        title: 'Ruedo del vestido con ribete',
        instruction:
          'Cerrá la parte inferior de la falda con una línea ondulada limpia y dibujá la franja paralela del ribete siguiendo todas las curvas del ruedo.',
        tip: 'Mantené siempre el mismo ancho entre las dos líneas del borde para que el ribete quede súper prolijo.',
        action: 'normal'
      },
      {
        title: 'Piernas y medias altas',
        instruction:
          'Bocetá el contorno suave de ambas piernas afinándose hacia los tobillos y marcá el borde superior de las medias altas justo debajo de cada rodilla.',
        tip: 'Curvá apenitas el borde de las medias siguiendo la redondez de la pierna.',
        action: 'normal'
      },
      {
        title: 'Zapatitos escolares con tira',
        instruction:
          'Terminá el boceto a lápiz dibujando los dos zapatitos redondeados con su tira cruzada sobre el empeine y la suela finita pareja.',
        tip: 'Revisá toda la figura completa antes de pasar a la microfibra negra.',
        action: 'normal'
      },
      {
        title: 'Tinta en ojos, sonrisa y rubor',
        instruction:
          'Con microfibra negra firme entintá las cejas, las pestañas superiores bien curvas, los iris con brillos, la naricita, la sonrisa, el mentón y las rayitas de rubor.',
        tip: 'Engrosá un poquito la curva superior de cada pestaña para darle mucha vida a la mirada.',
        action: 'firme'
      },
      {
        title: 'Tinta en mano en V y manga',
        instruction:
          'Entintá primero la mano haciendo el signo de paz, el puño decorado y toda la manga doblada antes de repasar el pelo que pasa por detrás.',
        tip: 'Así evitás cruzar líneas sin querer sobre los dedos de la mano en V.',
        action: 'firme'
      },
      {
        title: 'Tinta en flequillo, bob y broches',
        instruction:
          'Repasá con trazos largos y fluidos el flequillo en puntas, el mechoncito de arriba, toda la melena bob y los dos broches cónicos con su borde ondeado.',
        tip: 'Levantá suavemente la punta de la microfibra al terminar cada mechón para lograr puntitas filosas.',
        action: 'firme'
      },
      {
        title: 'Tinta en cuello, moño y manga',
        instruction:
          'Entintá el cuello escolar con su ribete interno, el broche central, el moño con sus cintas, la manga izquierda larga y la mano abierta.',
        tip: 'Usá trazos livianos en los dedos para que la mano quede delicada.',
        action: 'firme'
      },
      {
        title: 'Tinta en el vestido y ruedo',
        instruction:
          'Pasá a tinta negra los contornos del vestido acampanado, los pliegues internos de la tela y las líneas paralelas del ribete inferior.',
        tip: 'Dejá los pliegues interiores un poquito más finos que el borde exterior del vestido.',
        action: 'firme'
      },
      {
        title: 'Tinta en piernas y medias',
        instruction:
          'Repasá firmes los contornos limpios de ambas piernas y el borde curvo de las dos medias altas debajo de las rodillas.',
        tip: 'Un solo trazo continuo desde la falda hasta el tobillo deja las piernas impecables.',
        action: 'firme'
      },
      {
        title: 'Tinta en zapatitos escolares',
        instruction:
          'Entintá ambos zapatitos escolares con su tira sobre el empeine y la línea limpia de las suelas.',
        tip: 'Dejá unos segundos para que seque bien toda la tinta antes de usar la goma.',
        action: 'firme'
      },
      {
        title: 'Borrado de guías y lápiz',
        instruction:
          'Con goma blanca limpia borrá suavemente todo el maniquí celeste y el lápiz grafito hasta dejar solo el dibujo entintado impecable sobre el papel.',
        tip: 'Sostené la hoja con la otra mano mientras borrás para que el papel no se arrugue.',
        action: 'goma'
      },
      {
        title: 'Ojos esmeralda y broches',
        instruction:
          'Empezá el color pintando los ojos en degradado verde esmeralda (más oscuro arriba y luminoso abajo, respetando los brillos blancos) y los broches en negro grafito con borde dorado.',
        tip: 'Arrancar por los ojos y broches le da personalidad instantánea a tu dibujo.',
        action: 'color'
      },
      {
        title: 'Piel, manos, piernas y rubor',
        instruction:
          'Pintá con tono piel durazno suave el rostro, el cuello, ambas manos y las rodillas. Sumá coral rosado dentro de la boca y rubor cálido bajo las rayitas.',
        tip: 'Agregá una sombrita apenas más oscura debajo del mentón y bajo el ruedo sobre los muslos.',
        action: 'color'
      },
      {
        title: 'Moño rojo y detalles dorados',
        instruction:
          'Coloreá el moño en rojo vibrante y aplicá amarillo dorado parejo en el broche central, el borde del cuello blanco, ambos puños y la franja del ruedo.',
        tip: 'Pintar los detalles dorados antes del negro del vestido evita manchar el amarillo.',
        action: 'color'
      },
      {
        title: 'Vestido escolar negro grafito',
        instruction:
          'Rellená el cuerpo del vestido y ambas mangas en negro grafito suave, oscureciendo apenas el fondo de los pliegues para darle caída y volumen.',
        tip: 'Bordeá con cuidado los puños dorados, el cuello blanco y el moño rojo.',
        action: 'color'
      },
      {
        title: 'Cabello rosa pastel y brillos',
        instruction:
          'Pintá el flequillo y toda la melena bob en rosa pastel, dejando una banda clara de reflejo arriba y sombras rosa más profundas detrás del cuello.',
        tip: 'Oscurecer los mechones traseros separa al instante el frente de la cara del fondo del pelo.',
        action: 'color'
      },
      {
        title: 'Medias, zapatos y sombra',
        instruction:
          'Completá con una sombrita gris suave en el cuello y las medias blancas, pintá los zapatos en negro brillante con reflejo claro y sumá un óvalo beige suave en el piso.',
        tip: '¡Genial, Oli! Esa sombrita en el piso hace que el personaje se vea apoyado de verdad.',
        action: 'color'
      }
    ],
    strokes: []
  },
  {
    id: 'anime-pose-salto',
    code: 'A4b',
    levelId: 'nivel-anime-cuerpo',
    order: 12,
    title: 'Saltando Feliz en el Aire',
    subtitle: 'Pose dinámica en movimiento: brazos abiertos, rodillas dobladas y ropa al viento',
    emoji: '✨',
    category: 'anime-cuerpo',
    difficulty: 'Avanzado',
    durationMinutes: 26,
    materials: ANIME_MATERIALS,
    ...animeSteps('pose-salto'),
    steps: [
      {
        title: 'Cabeza inclinada y broches',
        instruction:
          'Con lápiz celeste trazá el círculo de la cabeza apenas inclinado hacia la izquierda, su cruz central siguiendo el ángulo y los dos triángulos de los broches.',
        tip: 'Inclinar suavemente la cabeza desde el principio ya transmite energía y alegría.',
        action: 'suave'
      },
      {
        title: 'Torso en curva del salto',
        instruction:
          'Dibujá el cuello, la línea de hombros, la caja torácica y la cadera formando una curva suave en el centro para marcar el impulso del salto.',
        tip: 'Pensá el torso como una línea elástica y viva, nunca como un bloque rígido.',
        action: 'suave'
      },
      {
        title: 'Brazo izquierdo abierto en V',
        instruction:
          'Estirá el brazo izquierdo en diagonal hacia arriba y afuera con bolitas en hombro y codo y un óvalo en la punta para la palma abierta.',
        tip: 'Alargar bien los brazos hacia arriba hace que el salto parezca altísimo.',
        action: 'suave'
      },
      {
        title: 'Brazo derecho abierto en V',
        instruction:
          'Trazá el brazo derecho hacia el otro lado completando una gran V alegre, con sus articulaciones y el óvalo para la mano derecha.',
        tip: 'Que un brazo quede apenitas distinto en altura vuelve la pose más espontánea.',
        action: 'suave'
      },
      {
        title: 'Falda abriéndose en el aire',
        instruction:
          'Rodeá la cadera con un abanico amplio que se abre hacia los costados para guiar el vuelo dinámico de la pollera en pleno salto.',
        tip: 'Cuando saltamos, la ropa siempre flota hacia afuera acompañando el movimiento.',
        action: 'suave'
      },
      {
        title: 'Piernas dobladas y pies',
        instruction:
          'Terminá el maniquí celeste con la pierna izquierda doblada hacia abajo y la derecha pateando alegre hacia atrás, marcando rodillas y óvalos de pies.',
        tip: 'Doblar una pierna más atrás que la otra crea una silueta de acción súper dinámica.',
        action: 'suave'
      },
      {
        title: 'Carita riendo y ojos alegres',
        instruction:
          'Con lápiz 2B bocetá el contorno del rostro inclinado, los ojos grandes chispeantes con iris y brillos, cejas altas, naricita y la boca bien abierta riendo.',
        tip: 'Alineá los ojos y la sonrisa con la inclinación de la cruz celeste.',
        action: 'normal'
      },
      {
        title: 'Flequillo, coronilla y broches',
        instruction:
          'Dibujá el flequillo despeinado en puntas, la coronilla con el mechoncito arriba y los dos broches cónicos con su borde interno festoneado.',
        tip: 'Hacé el flequillo liviano y suelto como si el viento lo moviera.',
        action: 'normal'
      },
      {
        title: 'Melena bob volando afuera',
        instruction:
          'Bocetá los costados del bob abriéndose hacia afuera con puntas levantadas por el impulso del salto.',
        tip: 'Levantar las puntas del cabello hacia arriba y afuera es el secreto para que se sienta en el aire.',
        action: 'normal'
      },
      {
        title: 'Cuello blanco y cuerpo del buzo',
        instruction:
          'Dibujá el cuello blanco redondeado asomando arriba y el buzo holgado con pliegues suaves en el pecho y su cintura elástica abajo.',
        tip: 'Dejá que el buzo tenga un poquito de volumen suelto sobre el maniquí celeste.',
        action: 'normal'
      },
      {
        title: 'Manga y mano izquierda abierta',
        instruction:
          'Bocetá la manga izquierda larga con arruguitas junto al puño y transformá el óvalo en una mano abierta con los cinco dedos bien estirados.',
        tip: 'Separar los dedos en abanico contagia entusiasmo en toda la pose.',
        action: 'normal'
      },
      {
        title: 'Manga y mano derecha abierta',
        instruction:
          'Hacé lo mismo del lado derecho: manga suelta con puño y mano derecha bien abierta mostrando los cinco dedos alegres.',
        tip: 'Verificá que el pulgar mire hacia arriba en ambas manos abiertas.',
        action: 'normal'
      },
      {
        title: 'Pollera tableada al vuelo',
        instruction:
          'Dibujá la pollera tableada abriéndose en pliegues amplios y ondulados alrededor de la cadera.',
        tip: 'Las líneas de los pliegues nacen juntas en la cintura y se separan en abanico hacia el borde.',
        action: 'normal'
      },
      {
        title: 'Pierna izquierda flexionada',
        instruction:
          'Definí el contorno suave de la pierna izquierda flexionada hacia abajo siguiendo la guía de la rodilla.',
        tip: 'Redondeá suavemente la rodilla y afiná la pantorrilla hacia el tobillo.',
        action: 'normal'
      },
      {
        title: 'Pierna derecha pateando atrás',
        instruction:
          'Bocetá la pierna derecha doblada hacia atrás con el tobillo apuntando hacia arriba por el envión del salto.',
        tip: 'Fijate cómo el muslo y la pantorrilla se superponen un poquito en perspectiva.',
        action: 'normal'
      },
      {
        title: 'Medias cortas y zapatillas',
        instruction:
          'Completá el boceto dibujando las medias cortitas en ambos tobillos y las dos zapatillas deportivas con puntera redonda, cordones y suela.',
        tip: 'Incliná las punteras siguiendo el arco del salto para mantener el dinamismo.',
        action: 'normal'
      },
      {
        title: 'Tinta en ojos, risa y rubor',
        instruction:
          'Con microfibra negra entintá cejas, pestañas superiores firmes, iris con sus brillos blancos, la risa abierta, el mentón y las rayitas de rubor.',
        tip: 'Mantené limpios los circulitos de brillo dentro de cada ojo para potenciar la alegría.',
        action: 'firme'
      },
      {
        title: 'Tinta en flequillo, bob y broches',
        instruction:
          'Entintá con trazos ágiles el flequillo, el mechoncito superior, toda la melena bob volando y ambos broches cónicos.',
        tip: 'Soltá suavemente el trazo en las puntas del cabello que vuelan hacia los costados.',
        action: 'firme'
      },
      {
        title: 'Tinta en cuello, buzo y mangas',
        instruction:
          'Repasá con tinta negra el cuello redondeado de la camisa, el contorno del buzo holgado, sus arruguitas suaves y ambas mangas largas con puños.',
        tip: 'Hacé las líneas de pliegues internos un poco más cortas y livianas que el contorno exterior.',
        action: 'firme'
      },
      {
        title: 'Tinta en ambas manos abiertas',
        instruction:
          'Entintá con calma los cinco deditos abiertos de la mano izquierda y de la mano derecha cuidando las puntas redondeadas.',
        tip: 'Tomate un segundo extra en cada dedo: las manos abiertas son protagonistas en esta pose.',
        action: 'firme'
      },
      {
        title: 'Tinta en la pollera tableada',
        instruction:
          'Pasá a tinta negra el vuelo completo de la pollera tableada y las líneas internas que marcan cada pliegue.',
        tip: 'Variá suavemente las ondas del borde inferior para que la tela parezca liviana.',
        action: 'firme'
      },
      {
        title: 'Tinta en piernas y medias',
        instruction:
          'Entintá ambas piernas flexionadas y el borde limpio de las dos medias cortas en los tobillos.',
        tip: 'Dejá que las líneas fluyan suaves acompañando la curva de cada pierna.',
        action: 'firme'
      },
      {
        title: 'Zapatillas y líneas de acción',
        instruction:
          'Entintá ambas zapatillas con sus cordones y suelas, y agregá las rayitas curvas de movimiento (3 junto a la cabeza, 2 bajo la muñeca derecha y 2 al lado de la pollera).',
        tip: 'Esas rayitas cortitas y sueltas le dan el efecto instantáneo de fotograma de anime.',
        action: 'firme'
      },
      {
        title: 'Borrado del maniquí celeste',
        instruction:
          'Cuando la tinta esté seca, borrá suavemente todo el maniquí celeste y el boceto a lápiz hasta dejar el entintado impecable.',
        tip: 'Como está saltando bien alto en el aire, ¡no lleva sombra en el piso!',
        action: 'goma'
      },
      {
        title: 'Piel, manos, piernas y rubor',
        instruction:
          'Pintá con tono piel cálido el rostro, ambas manos abiertas y las piernas. Sumá coral dentro de la boca riendo y un rubor rosado alegre en las mejillas.',
        tip: 'Sombreado suave debajo del borde de la pollera separa enseguida la tela de las piernas.',
        action: 'color'
      },
      {
        title: 'Ojos esmeralda y broches',
        instruction:
          'Coloreá los iris en degradado verde esmeralda dejando bien blancos los brillos, y pintá ambos broches en negro grafito con ribete amarillo dorado.',
        tip: 'Un verde bien luminoso en la parte baja del iris hace que los ojos chispeen de felicidad.',
        action: 'color'
      },
      {
        title: 'Cabello rosa pastel y sombras',
        instruction:
          'Pintá el cabello en rosa pastel dejando la corona clara de reflejos arriba y sombras rosadas más intensas en las capas de atrás.',
        tip: 'Usá un rosa apenitas más cálido e intenso en el pelo para que se distinga bien del buzo.',
        action: 'color'
      },
      {
        title: 'Buzo rosa bebé y cuello blanco',
        instruction:
          'Coloreá todo el buzo y las mangas en rosa bebé suave, agregando sombras rosadas debajo de los brazos y en los pliegues, y una sombrita leve en el cuello blanco.',
        tip: 'Dejá el cuello bien clarito para que enmarque la cara y contraste con el buzo.',
        action: 'color'
      },
      {
        title: 'Pollera tableada azul grafito',
        instruction:
          'Pintá la pollera tableada en azul grafito oscuro y reforzá con un tono más profundo el interior de los pliegues que quedan en sombra.',
        tip: 'El contraste oscuro de la pollera hace que el buzo pastel y las piernas resalten muchísimo.',
        action: 'color'
      },
      {
        title: 'Medias y zapatillas rojas',
        instruction:
          'Completá con una sombrita leve en las medias blancas y pintá las zapatillas en rojo brillante dejando punteras, cordones y suelas bien blancos.',
        tip: '¡Tremenda pose de acción en el aire, Oli! Parece sacada del opening de un anime.',
        action: 'color'
      }
    ],
    strokes: []
  },
  {
    id: 'anime-pose-sentada',
    code: 'A4c',
    levelId: 'nivel-anime-cuerpo',
    order: 13,
    title: 'Sentada con su Cuaderno',
    subtitle: 'Chica de pelo castaño claro sentada dibujando en su cuaderno con buzo lila',
    emoji: '📓',
    category: 'anime-cuerpo',
    difficulty: 'Avanzado',
    durationMinutes: 26,
    materials: ANIME_MATERIALS,
    ...animeSteps('pose-sentada'),
    steps: [
      {
        title: 'Cabeza en 3/4, cruz y oreja',
        instruction:
          'Con lápiz celeste trazá la esfera de la cabeza arriba al centro-derecha, su cruz curva en 3/4 mirando hacia el frente y la orejita asomando a la derecha.',
        tip: 'Ubicar la cabeza un poquito a la derecha deja lugar abajo a la izquierda para las piernas y pantuflas.',
        action: 'suave'
      },
      {
        title: 'Cuello y torso inclinado',
        instruction:
          'Sumá el cuello y el volumen del torso inclinado suavemente hacia adelante como quien está concentrada dibujando.',
        tip: 'Incliná la caja torácica apenas hacia el cuaderno para que la postura se vea natural y relajada.',
        action: 'suave'
      },
      {
        title: 'Cuaderno abierto en V y lápiz',
        instruction:
          'Encajá primero el trapecio abierto en V del cuaderno apoyado sobre el regazo y trazá la línea inclinada del lápiz arriba a la izquierda.',
        tip: 'Ubicar el cuaderno antes que los brazos te marca exactamente dónde van a apoyarse las manos.',
        action: 'suave'
      },
      {
        title: 'Brazos doblados al cuaderno',
        instruction:
          'Conectá ambos hombros con brazos doblados y bolitas en los codos: el brazo derecho sostiene el lápiz y el izquierdo afirma el cuaderno abierto.',
        tip: 'Fijate que el brazo del fondo (izquierda de la hoja) se ve más cortito por la perspectiva.',
        action: 'suave'
      },
      {
        title: 'Cadera y muslos sentados',
        instruction:
          'Trazá la cadera apoyada en el piso y los dos muslos saliendo hacia adelante en diagonal debajo del cuaderno.',
        tip: 'Marcar las bolitas de las rodillas te ayuda a doblar las piernas en el ángulo exacto.',
        action: 'suave'
      },
      {
        title: 'Piernas extendidas y pantuflas',
        instruction:
          'Completá el maniquí celeste bajando las pantorrillas hacia abajo a la izquierda y dibujando dos óvalos cómodos para las pantuflas.',
        tip: 'Dejá una pantufla apenas más adelantada que la otra para dar profundidad real.',
        action: 'suave'
      },
      {
        title: 'Ojos grandes, cejas y sonrisa',
        instruction:
          'Con lápiz 2B bocetá el contorno tierno de las mejillas y el mentón, los ojos grandes mirando con dulzura, las cejas finas, la naricita y la sonrisa serena.',
        tip: 'Una sonrisa cerrada cortita y suave transmite calma y concentración.',
        action: 'normal'
      },
      {
        title: 'Flequillo, coronilla y estrella',
        instruction:
          'Dibujá el flequillo liviano en mechones suaves sobre la frente, el volumen superior de la coronilla y la hebilla de estrella de cinco puntas a la derecha.',
        tip: 'Apoyá la estrellita siguiendo el ángulo del costado derecho de la cabeza.',
        action: 'normal'
      },
      {
        title: 'Melena castaña a los hombros',
        instruction:
          'Bajá la melena en capas hasta la altura de los hombros con puntas livianas que se abren suavemente junto al cuello del buzo.',
        tip: 'Variar el largo de las puntitas de los mechones hace que el pelo se vea esponjoso y natural.',
        action: 'normal'
      },
      {
        title: 'Manos, lápiz y cuaderno abierto',
        instruction:
          'Bocetá la mano agarrando el lápiz en punta, la otra mano sosteniendo el borde derecho y el cuaderno abierto con sus hojas curvas y tapa gruesa.',
        tip: 'Dibujar primero las manos y el cuaderno te facilita encajar las mangas detrás.',
        action: 'normal'
      },
      {
        title: 'Buzo holgado: cuello y torso',
        instruction:
          'Dibujá el cuello redondo acanalado y el torso amplio del buzo tejido con pliegues suaves cayendo hacia el regazo.',
        tip: 'Un buzo un poquito holgado crea arruguitas suaves muy acogedoras en la tela.',
        action: 'normal'
      },
      {
        title: 'Mangas largas y puños tejidos',
        instruction:
          'Completá las dos mangas amplias con pliegues en el codo, los puños acanalados con rayitas y el borde inferior tejido del buzo.',
        tip: 'Las rayitas paralelas cortas en cuello, puños y cintura imitan al instante la lana tejida.',
        action: 'normal'
      },
      {
        title: 'Pollera tableada sobre el piso',
        instruction:
          'Bocetá la pollera tableada abriéndose sobre el costado derecho con pliegues suaves que se doblan al apoyarse en el suelo.',
        tip: 'Hacé que el borde inferior siga una curva suave apoyada en el piso.',
        action: 'normal'
      },
      {
        title: 'Piernas dobladas sentadas',
        instruction:
          'Definí las curvas suaves de las rodillas y pantorrillas extendidas hacia la izquierda por debajo del cuaderno.',
        tip: 'Fijate cómo la pierna del frente tapa parcialmente a la de atrás.',
        action: 'normal'
      },
      {
        title: 'Medias blancas acanaladas',
        instruction:
          'Dibujá las medias hasta media pantorrilla con rayitas cortas en el puño superior rodeando ambos tobillos.',
        tip: 'Curvá el borde superior de cada media acompañando la forma cilíndrica de la pierna.',
        action: 'normal'
      },
      {
        title: 'Pantuflas cómodas redondeadas',
        instruction:
          'Terminá el boceto dibujando las dos pantuflas mullidas y redondeadas con su suela finita apuntando hacia abajo a la izquierda.',
        tip: 'Hacé las puntas bien redonditas para que se vean súper abrigadas y cómodas.',
        action: 'normal'
      },
      {
        title: 'Tinta en ojos, sonrisa y rubor',
        instruction:
          'Con microfibra negra firme entintá los ojos brillantes con sus dos reflejos, las cejas delicadas, la naricita, la sonrisa tranquila, el rostro y las rayitas de rubor.',
        tip: 'Usá trazos livianos y limpios en las cejas y en la sonrisa para mantener la expresión tierna.',
        action: 'firme'
      },
      {
        title: 'Tinta en cabello y estrella',
        instruction:
          'Entintá el flequillo, toda la melena en capas hasta los hombros con puntas finas y la hebilla de estrella a la derecha.',
        tip: 'Dejá el contorno de la estrella bien limpio y cerrado para pintarla de amarillo dorado.',
        action: 'firme'
      },
      {
        title: 'Tinta en manos, lápiz y cuaderno',
        instruction:
          'Pasá a tinta negra ambas manos, el lápiz de madera con su punta afilada y el cuaderno abierto marcando el grosor de las hojas y la tapa.',
        tip: 'Dos líneas finas paralelas en el borde del cuaderno muestran las páginas apiladas.',
        action: 'firme'
      },
      {
        title: 'Tinta en buzo tejido y puños',
        instruction:
          'Entintá el cuello acanalado, el cuerpo del buzo holgado, las mangas con sus pliegues y las rayitas prolijas de puños y cintura.',
        tip: 'Trazá los pliegues internos con líneas más cortas y sutiles que el contorno del buzo.',
        action: 'firme'
      },
      {
        title: 'Tinta en la pollera tableada',
        instruction:
          'Repasá con tinta negra todos los pliegues de la pollera tableada cayendo suavemente sobre el piso.',
        tip: 'Acompañá el quiebre de cada tabla en el borde inferior para que se vea con volumen.',
        action: 'firme'
      },
      {
        title: 'Tinta en piernas y medias',
        instruction:
          'Entintá las curvas limpias de ambas piernas y las dos medias con sus rayitas acanaladas en el borde superior.',
        tip: 'Hacé cada curva de la pierna de un trazo continuo y sereno.',
        action: 'firme'
      },
      {
        title: 'Tinta en las pantuflas',
        instruction:
          'Repasá firmes las dos pantuflas mullidas, su abertura superior y la línea limpia de las suelas.',
        tip: 'Esperá unos segundos a que seque toda la microfibra antes de pasar la goma.',
        action: 'firme'
      },
      {
        title: 'Borrado de guías y lápiz',
        instruction:
          'Con goma blanca borrá todo el maniquí celeste y el boceto de lápiz hasta dejar el dibujo en tinta negra súper limpio y listo para el color.',
        tip: 'Pasá suavemente el dorso de la mano o un pincel seco para retirar las miguitas de goma.',
        action: 'goma'
      },
      {
        title: 'Piel cálida, manos y piernas',
        instruction:
          'Pintá en tono piel durazno suave el rostro, ambas manos y las piernas, sumando sombras cálidas en rodillas, bajo el mentón y un rubor rosado tierno.',
        tip: 'Sombreado suave debajo del cuaderno separa al instante las piernas del papel.',
        action: 'color'
      },
      {
        title: 'Ojos celestes y estrella dorada',
        instruction:
          'Coloreá los iris en degradado azul cielo brillante (azul marino arriba y celeste luminoso abajo, dejando brillos blancos) y la hebilla estrella en amarillo dorado.',
        tip: '¡El celeste brillante de los ojos combina hermoso con el pelo castaño que viene después!',
        action: 'color'
      },
      {
        title: 'Cabello castaño caramelo',
        instruction:
          'Pintá toda la melena en castaño caramelo tibio dejando la banda clara de brillo en la coronilla y sombras castañas más oscuras detrás del cuello.',
        tip: 'Seguir la dirección de los mechones al colorear le da textura sedosa al pelo.',
        action: 'color'
      },
      {
        title: 'Buzo lila pastel con sombras',
        instruction:
          'Coloreá el buzo tejido en lila pastel suave y agregá sombras lavanda más profundas en los pliegues de los codos, bajo el brazo y en la cintura.',
        tip: 'Sombrear debajo de los pliegues vuelve el buzo súper suave y abrigado.',
        action: 'color'
      },
      {
        title: 'Pollera tableada azul marino',
        instruction:
          'Pintá la pollera en azul marino parejo y oscurecé con azul más profundo el fondo de cada pliegue y la zona bajo el buzo.',
        tip: 'Alternar tonos claros y oscuros en los pliegues hace que la pollera tableada cobre volumen.',
        action: 'color'
      },
      {
        title: 'Cuaderno, lápiz, pantuflas y sombra',
        instruction:
          'Terminá pintando la tapa del cuaderno en marrón kraft con hojas blancas, el lápiz de madera, las pantuflas en crema beige, sombrita en las medias y una sombra cálida en el piso.',
        tip: '¡Hermoso dibujo acogedor, Oli! Parece un autorretrato dibujando en tu cuaderno favorito.',
        action: 'color'
      }
    ],
    strokes: []
  },
  {
    id: 'anime-pose-vestido',
    code: 'A4d',
    levelId: 'nivel-anime-cuerpo',
    order: 14,
    title: 'Pose 3/4 con Vestido Casual',
    subtitle: 'Chica pelirroja de cuerpo entero con mano en la cintura y vestido amarillo con vuelo',
    emoji: '🌼',
    category: 'anime-cuerpo',
    difficulty: 'Intermedio',
    durationMinutes: 24,
    materials: ANIME_MATERIALS,
    ...animeSteps('pose-vestido'),
    steps: [
      {
        title: 'Cabeza, cruz central y vincha',
        instruction:
          'Con lápiz celeste trazá el círculo de la cabeza bien arriba, su cruz central, la curva del mentón y el arco suave de la vincha sobre la coronilla.',
        tip: 'Dejá espacio libre hacia abajo para unas 4 cabezas de altura así entra el vestido con vuelo.',
        action: 'suave'
      },
      {
        title: 'Cuello, hombros y torso base',
        instruction:
          'Sumá el cuello fino, la línea de hombros con sus bolitas y el torso esbelto bajando hasta la cintura.',
        tip: 'Marcar la cintura bien clara te va a guiar después el cinturón con moño.',
        action: 'suave'
      },
      {
        title: 'Brazo izquierdo a la cintura',
        instruction:
          'A la izquierda de tu hoja trazá el brazo doblado en triángulo con el codo hacia afuera y el óvalo de la mano apoyado con actitud en la cintura.',
        tip: 'Ese triángulo abierto entre brazo y cintura le da mucha gracia y personalidad a la pose.',
        action: 'suave'
      },
      {
        title: 'Brazo derecho sosteniendo falda',
        instruction:
          'Del otro lado estirá el brazo en diagonal hacia abajo y a la derecha con la bolita de codo y el óvalo de la mano lista para agarrar la pollera.',
        tip: 'Acompañá con una curva suave para que el brazo se vea relajado y femenino.',
        action: 'suave'
      },
      {
        title: 'Falda amplia con vuelo y cadera',
        instruction:
          'Trazá la cadera y envolvela con una falda amplia acampanada que se levanta y vuela hacia la mano derecha.',
        tip: 'Levantar el borde derecho hacia donde llega la mano explica al instante el gesto de sostener la tela.',
        action: 'suave'
      },
      {
        title: 'Piernas en pose 3/4 y pies',
        instruction:
          'Completá el maniquí celeste con la pierna izquierda recta sosteniendo el peso, la derecha flexionada dando un pasito atrás y los dos óvalos de los zapatos.',
        tip: 'Esta pose con peso en una sola pierna se llama contrapposto y hace que cualquier dibujo cobre vida.',
        action: 'suave'
      },
      {
        title: 'Carita alegre: ojos y sonrisa',
        instruction:
          'Con lápiz 2B bocetá el contorno dulce del rostro, los dos ojos grandes brillantes con iris, cejas suaves, naricita puntito y la sonrisa abierta feliz.',
        tip: 'Mantené ambos ojos bien nivelados sobre la línea horizontal de la cruz celeste.',
        action: 'normal'
      },
      {
        title: 'Flequillo y vincha con moñito',
        instruction:
          'Dibujá el flequillo liviano cayendo sobre la frente, la banda de la vincha abrazando la cabeza y el moñito coqueto apoyado a la derecha.',
        tip: 'Dejá espacios chiquitos entre mechones del flequillo para que se asomen las cejas.',
        action: 'normal'
      },
      {
        title: 'Bob ondulado con puntas afuera',
        instruction:
          'Bocetá la melena bob ondulada a ambos lados de las mejillas con puntas simpáticas que se curvan hacia afuera.',
        tip: 'Esas puntitas abiertas hacia afuera le dan un aire esponjoso, fresco y súper alegre.',
        action: 'normal'
      },
      {
        title: 'Cuello con puntilla y manguitas',
        instruction:
          'Dibujá el cuello Peter Pan redondeado con borde de puntilla ondeada y las dos manguitas cortas con volado sobre los hombros.',
        tip: 'Hacé pequeñas curvitas seguidas tipo nubecita para sugerir la puntilla del cuello.',
        action: 'normal'
      },
      {
        title: 'Corpiño, cinturón y moño blanco',
        instruction:
          'Bocetá el corpiño ajustado del vestido, la cinta del cinturón rodeando la cintura y el moño delantero con sus dos colitas cayendo suaves.',
        tip: 'Curvá el cinturón apenas hacia abajo en el centro para acompañar el volumen del cuerpo.',
        action: 'normal'
      },
      {
        title: 'Brazos y manos en la pose',
        instruction:
          'Definí los brazos estilizados: la mano izquierda apoyada sobre la cintura y los deditos de la mano derecha pellizcando el borde de la falda.',
        tip: 'Suavizá el codo y la muñeca para que ambos brazos se vean gráciles.',
        action: 'normal'
      },
      {
        title: 'Pollera acampanada y pliegues',
        instruction:
          'Dibujá el vuelo de la pollera desde la cintura hasta el borde inferior y trazá pliegues largos que apuntan suavemente hacia la mano derecha.',
        tip: 'Cuando alguien agarra una falda, los pliegues siempre nacen desde esa mano.',
        action: 'normal'
      },
      {
        title: 'Volado ondulado en el ruedo',
        instruction:
          'Recorré todo el borde inferior de la falda con un volado ondulado continuo agregando rayitas verticales cortas en cada curva.',
        tip: 'Una sola línea ondulada de punta a punta hace que el volado quede parejo y liviano.',
        action: 'normal'
      },
      {
        title: 'Piernas y medias con puntilla',
        instruction:
          'Bocetá ambas piernas en pose relajada y dibujá las medias cortitas en los tobillos rematadas con un borde ondeado de puntilla.',
        tip: 'Fijate que el pie derecho queda un poquito más arriba por estar dando un paso atrás.',
        action: 'normal'
      },
      {
        title: 'Zapatos escolares con tira',
        instruction:
          'Terminá el boceto a lápiz con ambos zapatos escolares de tira sobre el empeine: el izquierdo bien de frente y el derecho apenas girado en paso.',
        tip: 'Chequeá toda la proporción de pies a cabeza antes de pasar a la tinta negra.',
        action: 'normal'
      },
      {
        title: 'Tinta en ojos, sonrisa y rubor',
        instruction:
          'Con microfibra negra firme entintá las cejas, las pestañas superiores bien curvas, los iris con brillos, la naricita, la sonrisa abierta, el mentón y las rayitas de rubor.',
        tip: 'Dejá bien redondos los brillos blancos dentro de cada ojo para que la mirada resplandezca.',
        action: 'firme'
      },
      {
        title: 'Tinta en bob ondulado y vincha',
        instruction:
          'Entintá con trazos fluidos el flequillo, todas las ondas exteriores del bob con sus puntitas hacia afuera, la vincha y el moñito.',
        tip: 'Hacé el borde del bob en trazos largos y continuos para que las ondas queden prolijísimas.',
        action: 'firme'
      },
      {
        title: 'Tinta en cuello, hombros y brazos',
        instruction:
          'Repasá con tinta negra el cuello con puntilla, los voladitos de los hombros y ambos brazos completos con sus manos.',
        tip: 'Entintá primero la mano derecha sosteniendo la tela para no cruzar trazos con la falda.',
        action: 'firme'
      },
      {
        title: 'Tinta en corpiño, lazo y moño',
        instruction:
          'Pasá a tinta negra el corpiño del vestido, el cinturón de la cintura y el moño central con sus cintitas.',
        tip: 'Respetá los pliegues pequeños del nudo del moño para que se vea de tela real.',
        action: 'firme'
      },
      {
        title: 'Tinta en la falda y sus volados',
        instruction:
          'Entintá el contorno amplio de la pollera al viento, las líneas finas de los pliegues interiores y todo el volado ondulado del ruedo.',
        tip: 'Dejá los pliegues interiores más livianos que el contorno exterior del volado.',
        action: 'firme'
      },
      {
        title: 'Tinta en piernas y medias',
        instruction:
          'Repasá con trazos limpios ambas piernas y el borde de puntilla ondeada de las dos medias cortas.',
        tip: 'Mantené las curvas suaves y continuas desde el volado hasta los tobillos.',
        action: 'firme'
      },
      {
        title: 'Tinta en zapatos con tira',
        instruction:
          'Entintá ambos zapatos escolares con su tira cruzada, suela pareja y punta bien redondeada.',
        tip: 'Dejá secar unos segundos la tinta negra antes de pasar la goma.',
        action: 'firme'
      },
      {
        title: 'Borrado de guías y lápiz',
        instruction:
          'Con goma blanca limpia borrá suavemente todo el maniquí celeste y el boceto grafito hasta dejar solo el dibujo entintado impecable.',
        tip: '¡Mirá qué limpia quedó la pose 3/4 lista para llenarse de color veraniego!',
        action: 'goma'
      },
      {
        title: 'Piel cálida, brazos y piernas',
        instruction:
          'Pintá con tono piel durazno tibio el rostro, ambos brazos y las piernas. Sumá coral dentro de la sonrisa, rubor rosado en mejillas y sombras suaves bajo la falda.',
        tip: 'Un toque de sombra bajo los brazos y el volado da relieve inmediato a las piernas.',
        action: 'color'
      },
      {
        title: 'Ojos verde turquesa brillantes',
        instruction:
          'Coloreá los ojos en degradado verde turquesa (más profundo arriba y aguamarina luminoso abajo) dejando los brillos blancos súper nítidos.',
        tip: 'El verde turquesa crea un contraste espectacular con el cabello durazno que pintamos ahora.',
        action: 'color'
      },
      {
        title: 'Cabello cobrizo durazno y brillos',
        instruction:
          'Pintá toda la melena bob en cobrizo durazno cálido dejando una banda clara de reflejo arriba y sombras terracota suave en los mechones traseros.',
        tip: 'Bordeá con cuidado la vincha y su moñito para que queden bien blancos.',
        action: 'color'
      },
      {
        title: 'Base amarillo manteca del vestido',
        instruction:
          'Aplicá una base pareja amarillo manteca en el corpiño, la falda con vuelo y todo el volado inferior, dejando blancos el cuello, el cinturón y el moño.',
        tip: 'Dar primero una capa base suave y pareja es el secreto del coloreado anime profesional.',
        action: 'color'
      },
      {
        title: 'Sombras doradas y detalles blancos',
        instruction:
          'Sumá sombras amarillo dorado siguiendo cada pliegue de la falda y el volado, y agregá una sombrita crema suave en la vincha, el cuello, el cinturón, el moño y las medias blancas.',
        tip: 'Las sombras doradas transforman la base plana en una tela con movimiento y brillo solar.',
        action: 'color'
      },
      {
        title: 'Zapatos castaños y sombra final',
        instruction:
          'Completá pintando ambos zapatos escolares en marrón castaño con un reflejo claro en la puntera y sumá el óvalo beige suave de sombra en el piso.',
        tip: '¡Felicitaciones, Oli! Dominaste toda la sección de cuerpo entero y posturas anime.',
        action: 'color'
      }
    ],
    strokes: []
  },
  A4E_LESSON,
  A4F_LESSON,
  A4G_LESSON,
  A4H_LESSON,
  A4I_LESSON,
  A4J_LESSON,
  A4K_LESSON,
  A4L_LESSON,
  A4M_LESSON,
  A4N_LESSON
];
