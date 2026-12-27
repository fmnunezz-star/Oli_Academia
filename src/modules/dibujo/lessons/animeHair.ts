import type { DrawingLesson } from '../types';
import { A3E_LESSON } from './hair/a3eColaAlta';
import { A3F_LESSON } from './hair/a3fOndasSirena';
import { A3G_LESSON } from './hair/a3gCorteHime';
import { A3H_LESSON } from './hair/a3hTrenzasGemelas';
import { A3I_LESSON } from './hair/a3iPixieModerno';
import { A3J_LESSON } from './hair/a3jMedioRecogido';
import { A3K_LESSON } from './hair/a3kRulosEsponjosos';
import { A3L_LESSON } from './hair/a3lMelenaBicolor';
import { A3M_LESSON } from './hair/a3mVinchaMechones';
import { A3N_LESSON } from './hair/a3nColetaBaja';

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

/** Sección 3: Pelos y Peinados Anime (14 lecciones · 30 pasos c/u) */
export const ANIME_PELOS_LESSONS: DrawingLesson[] = [
  {
    id: 'anime-bob-viento',
    code: 'A3a',
    levelId: 'nivel-anime-pelos',
    order: 7,
    title: 'Bob Corto al Viento',
    subtitle: 'Estudio de volumen trasero y mechones puntiagudos movidos por la brisa',
    emoji: '🌬️',
    category: 'anime-pelos',
    difficulty: 'Base',
    durationMinutes: 22,
    materials: ANIME_MATERIALS,
    ...animeSteps('bob-viento'),
    steps: [
      {
        title: 'Esfera base de la cabeza',
        instruction:
          'Con lápiz celeste suave trazá el círculo principal de la cabeza un poquito hacia la derecha de la hoja para dejar lugar al cabello al viento.',
        tip: 'No aprietes el lápiz: esta esfera es tu guía liviana sobre la que va a apoyarse todo el peinado.',
        action: 'suave'
      },
      {
        title: 'Cruz curva 3/4 hacia la derecha',
        instruction:
          'Trazá el eje vertical curvado hacia la derecha y la línea horizontal suave de los ojos acompañando la redondez de la cabeza.',
        tip: 'En giro 3/4 las líneas de la cruz se curvan como si rodearan una pelota.',
        action: 'suave'
      },
      {
        title: 'Mentón y óvalos de los ojos',
        instruction:
          'Sumá la curva dulce de la mejilla derecha, el mentón fino y dos óvalos guía para los ojos (el derecho apenas más angosto por la perspectiva).',
        tip: 'Fijate que ambos óvalos apoyan sobre la misma línea horizontal para que la mirada quede pareja.',
        action: 'suave'
      },
      {
        title: 'Envolvente del bob al viento',
        instruction:
          'Rodeá la cabeza por fuera con un gran volumen curvo que se abre y vuela hacia la izquierda empujado por la brisa.',
        tip: 'Pensá primero el cabello como una sola gran forma fluida antes de dibujar mechón por mechón.',
        action: 'suave'
      },
      {
        title: 'Triángulos guía de los broches',
        instruction:
          'Agregá los dos triángulos guía de los broches arriba: el izquierdo más grande y de frente, y el derecho más chico asomando atrás.',
        tip: 'Hacer el broche lejano más pequeño genera sensación 3D instantánea.',
        action: 'suave'
      },
      {
        title: 'Cuello y hombros en 3/4',
        instruction:
          'Cerrá las guías celestes con el cuello fino y la caída suave de los hombros girados hacia la derecha.',
        tip: 'Revisá el equilibrio entre el giro de la cara y el vuelo del pelo antes de pasar al lápiz 2B.',
        action: 'suave'
      },
      {
        title: 'Contorno facial en 3/4 y cejas',
        instruction:
          'Con lápiz 2B delineá la curva redondeada de la mejilla derecha, el mentón delicado y las dos cejas alegres arriba de la mirada.',
        tip: 'Mantené el trazo liviano y continuo desde la mejilla hasta la puntita del mentón.',
        action: 'normal'
      },
      {
        title: 'Ojos en perspectiva e iris',
        instruction:
          'Bocetá ambos ojos grandes con pestañas superiores curvas, iris ovalados, pupilas y los dos círculos de brillo en cada ojo.',
        tip: 'Dejá el ojo derecho un poquito más estrecho que el izquierdo para reforzar el ángulo 3/4.',
        action: 'normal'
      },
      {
        title: 'Naricita y sonrisa abierta',
        instruction:
          'Dibujá el pequeño puntito de la nariz sobre el eje curvo y una sonrisa abierta bien feliz con su borde superior suave.',
        tip: 'Ubicar la sonrisa apenas desplazada hacia la derecha acompaña de forma natural el giro de la cara.',
        action: 'normal'
      },
      {
        title: 'Flequillo en mechones curvos',
        instruction:
          'Desde la raíz superior bajá los mechones puntiagudos del flequillo cruzando la frente con distintos anchos y alturas.',
        tip: 'Intercalar mechones más anchos con puntitas finas hace que el flequillo anime cobre vida.',
        action: 'normal'
      },
      {
        title: 'Coronilla y mechón arriba',
        instruction:
          'Trazá el contorno superior de la coronilla separado de la esfera guía y agregá el simpático mechoncito rebelde arriba.',
        tip: 'Separar la coronilla del cráneo le da volumen esponjoso real al cabello.',
        action: 'normal'
      },
      {
        title: 'Broches con borde ondeado',
        instruction:
          'Detallá ambos broches cónicos con su doble borde ondeado interno (bien visible en el izquierdo y más sutil en el derecho).',
        tip: 'Apoyá la base de cada broche siguiendo la curva de la cabeza para que se sientan sujetos al pelo.',
        action: 'normal'
      },
      {
        title: 'Mechones delanteros del rostro',
        instruction:
          'Dibujá los mechones largos delanteros que abrazan ambos lados del rostro y caen en puntas curvas junto a la mejilla y al cuello.',
        tip: 'Curvar suavemente las puntas hacia adentro enmarca la sonrisa y da peso al corte bob.',
        action: 'normal'
      },
      {
        title: 'Melena bob volando al viento',
        instruction:
          'Esculpí las capas traseras del bob fluyendo hacia la izquierda con puntas afiladas que se abren con el impulso de la brisa.',
        tip: 'Hacé que todas las puntas apunten en la misma dirección del viento para que el movimiento sea creíble.',
        action: 'normal'
      },
      {
        title: 'Cuello blanco, broche y cintas',
        instruction:
          'Bocetá el cuello blanco chico, el broche circular en el centro del pecho y las dos cintitas cortas que caen debajo.',
        tip: 'Fijate que no es un moño con lazos sino un medallón redondo con dos cintitas cortas.',
        action: 'normal'
      },
      {
        title: 'Uniforme en 3/4 y tirantes',
        instruction:
          'Completá el boceto a lápiz con la manga delantera cayendo hacia la izquierda, el doble borde del escote, los tirantes y los dos botoncitos.',
        tip: 'Mantené las líneas del uniforme simples y prolijas para que el pelo al viento sea el protagonista.',
        action: 'normal'
      },
      {
        title: 'Tinta en ojos, pestañas e iris',
        instruction:
          'Con microfibra negra entintá las pestañas superiores bien gruesas y curvas, los iris redondos, las pupilas y los brillos limpios.',
        tip: 'Cuidá de no tapar con tinta los dos circulitos blancos de luz dentro de cada ojo.',
        action: 'firme'
      },
      {
        title: 'Tinta en rostro, sonrisa y rubor',
        instruction:
          'Repasá las cejas, el contorno de la mejilla y mentón, la naricita, la sonrisa abierta y sumá las rayitas diagonales de rubor bajo los ojos.',
        tip: 'Hacé las rayitas del rubor bien cortitas, livianas y paralelas entre sí.',
        action: 'firme'
      },
      {
        title: 'Tinta en flequillo y coronilla',
        instruction:
          'Entintá cada mechón del flequillo desde la raíz hasta su puntita fina, la curva superior de la coronilla y el mechoncito rebelde.',
        tip: 'Levantá suavemente la punta de la microfibra al final de cada mechón para que termine bien afilado.',
        action: 'firme'
      },
      {
        title: 'Tinta en ambos broches',
        instruction:
          'Pasá a tinta negra ambos broches cónicos remarcando con cuidado el borde interno ondeado.',
        tip: 'Girar apenas la hoja te ayuda a lograr ondas súper parejas en el borde del broche.',
        action: 'firme'
      },
      {
        title: 'Tinta en mechones al viento',
        instruction:
          'Entintá con trazos largos y fluidos todos los mechones del lado izquierdo que vuelan hacia afuera con la brisa.',
        tip: 'Mové toda la muñeca en un solo trazo continuo para que las curvas del viento no queden temblorosas.',
        action: 'firme'
      },
      {
        title: 'Tinta en bob derecho y fondo',
        instruction:
          'Repasá los mechones curvos que caen por el lado derecho del rostro y las puntitas traseras detrás del cuello.',
        tip: 'Usá una presión un poquito más suave en las líneas interiores del cabello que en el contorno exterior.',
        action: 'firme'
      },
      {
        title: 'Tinta en cuello, broche y cintas',
        instruction:
          'Entintá el cuello blanco redondeado, el broche circular central, las dos cintitas cortas y el escote en V.',
        tip: 'Dejá el broche bien redondito y limpio para luego pintarlo de dorado brillante.',
        action: 'firme'
      },
      {
        title: 'Uniforme completo y goma limpia',
        instruction:
          'Terminá de entintar las mangas, los tirantes con sus botones y la sombrita fina bajo el mentón. Cuando seque, borrá todas las guías celestes.',
        tip: 'Pasá la goma blanca suave en una sola dirección para no doblar la hoja y dejar el dibujo impecable.',
        action: 'goma'
      },
      {
        title: 'Piel cálida, boca y rubor',
        instruction:
          'Pintá el rostro y el cuello en tono piel durazno cálido, agregá la sombra suave bajo el mentón, la boca en coral rosado y un rubor tierno.',
        tip: 'Dejá un bordecito blanco arriba dentro de la boca para sugerir los dientes con naturalidad.',
        action: 'color'
      },
      {
        title: 'Ojos verde esmeralda',
        instruction:
          'Coloreá ambos iris en verde esmeralda degradado: más profundo arriba y verde menta luminoso abajo, cuidando los brillos blancos.',
        tip: 'Ese contraste entre oscuro arriba y luminoso abajo hace que los ojos brillen como gemas.',
        action: 'color'
      },
      {
        title: 'Base rosa pastel del bob',
        instruction:
          'Aplicá una base pareja de rosa pastel suave en todo el cabello bob, desde el mechoncito de arriba hasta las puntas volando a la izquierda.',
        tip: 'Pintá acompañando la dirección en la que fluye el viento para mantener la sensación de movimiento.',
        action: 'color'
      },
      {
        title: 'Sombras y brillos del bob',
        instruction:
          'Sumá la banda de luz clara en forma de corona arriba y sombras rosa más profundo en las capas traseras, detrás del cuello y bajo el flequillo.',
        tip: 'Oscurecer las capas de atrás separa al instante el cabello que vuela adelante del fondo.',
        action: 'color'
      },
      {
        title: 'Broches, medallón y cintas rojas',
        instruction:
          'Pintá los broches en negro grafito con borde ondeado amarillo dorado, el medallón central dorado y las dos cintas cortas en rojo vibrante.',
        tip: 'El rojo intenso de las cintitas y el dorado del broche iluminan enseguida todo el cuello blanco.',
        action: 'color'
      },
      {
        title: 'Uniforme oscuro y detalles',
        instruction:
          'Completá pintando el uniforme en negro grafito, los ribetes y botones en amarillo dorado y una sombrita gris muy suave en el cuello blanco.',
        tip: '¡Genial, Oli! Dominaste cómo dibujar y sombrear un bob corto lleno de brisa y movimiento.',
        action: 'color'
      }
    ],
    strokes: []
  },
  {
    id: 'anime-coletas-gemelas',
    code: 'A3b',
    levelId: 'nivel-anime-pelos',
    order: 8,
    title: 'Coletas Gemelas con Moños',
    subtitle: 'Chica rubia miel guiñando el ojo con coletas altas dinámicas y moños rojos',
    emoji: '🎀',
    category: 'anime-pelos',
    difficulty: 'Intermedio',
    durationMinutes: 24,
    materials: ANIME_MATERIALS,
    ...animeSteps('coletas-gemelas'),
    steps: [
      {
        title: 'Círculo craneal y volumen',
        instruction:
          'Con lápiz celeste suave trazá el círculo de la cabeza bien centrado y el arco superior del volumen de la coronilla.',
        tip: 'Dejá bastante aire libre a izquierda y derecha de la hoja para que entren cómodas las dos coletas altas.',
        action: 'suave'
      },
      {
        title: 'Cruz central de simetría',
        instruction:
          'Dibujá el eje vertical justo al medio de la cabeza y la línea horizontal de los ojos cruzándolo de lado a lado.',
        tip: 'Esta cruz asegura que el ojo abierto y el guiño queden exactamente a la misma altura.',
        action: 'suave'
      },
      {
        title: 'Mentón, orejas y guía de ojos',
        instruction:
          'Sumá las mejillas, el mentón simétrico, las dos orejitas a los costados, el óvalo del ojo izquierdo abierto y el arco del guiño derecho.',
        tip: 'Dibujar las orejas a la altura de la línea de los ojos mantiene las proporciones clásicas del anime.',
        action: 'suave'
      },
      {
        title: 'Guías de los dos moños altos',
        instruction:
          'Marcá arriba a ambos costados de la coronilla dos formas simples para ubicar los moños desde donde van a nacer las coletas.',
        tip: 'Poner los moños bien altos y simétricos le da al personaje una silueta alegre y energética.',
        action: 'suave'
      },
      {
        title: 'Gotas grandes de las coletas',
        instruction:
          'Desde cada moño bajá una gran gota curva abriéndose hacia afuera para definir el tamaño y el rebote de ambas coletas.',
        tip: 'Pensá cada coleta como una gran gota esponjosa: finita al nacer y más amplia hacia las puntas.',
        action: 'suave'
      },
      {
        title: 'Cuello, cuello escolar y hombros',
        instruction:
          'Terminá las guías celestes con el cuello, la doble curva del cuello redondeado del uniforme y los hombros simétricos.',
        tip: 'Verificá que ambas coletas tengan volumen parecido antes de pasar al lápiz 2B.',
        action: 'suave'
      },
      {
        title: 'Contorno facial, orejas y cejas',
        instruction:
          'Con lápiz 2B trazá la curva suave de las mejillas y el mentón, las orejitas asomando a los lados y las dos cejas alegres.',
        tip: 'Hacé el mentón delicado y redondeado para acompañar la sonrisa radiante.',
        action: 'normal'
      },
      {
        title: 'Ojo abierto y guiño derecho',
        instruction:
          'Bocetá el ojo izquierdo bien grande con pestañas, iris y brillos, y el ojo derecho cerrado en un guiño curvo feliz con pestañitas externas.',
        tip: 'Imaginá el guiño como una pequeña sonrisa invertida: curvo hacia arriba y con fuerza en el centro.',
        action: 'normal'
      },
      {
        title: 'Nariz, sonrisa y rayitas rubor',
        instruction:
          'Dibujá el puntito mínimo de la nariz, la sonrisa abierta alegre con borde superior suave y las rayitas diagonales de rubor en ambas mejillas.',
        tip: 'Las rayitas de rubor bajo el ojo guiñado acentúan muchísimo la simpatía del gesto.',
        action: 'normal'
      },
      {
        title: 'Flequillo y mechones laterales',
        instruction:
          'Trazá el flequillo en capas suaves cayendo sobre la frente y dos mechoncitos largos y finos bajando delante de las orejas.',
        tip: 'Dejá que los mechoncitos laterales se curven apenas hacia el mentón para enmarcar el rostro.',
        action: 'normal'
      },
      {
        title: 'Coronilla y volumen superior',
        instruction:
          'Dibujá el contorno superior de la coronilla y las líneas suaves que muestran cómo el cabello se recoge hacia los costados.',
        tip: 'Notá cómo las rayitas de la coronilla convergen suavemente hacia donde están atados los moños.',
        action: 'normal'
      },
      {
        title: 'Dos moños altos con cintas',
        instruction:
          'Detallá ambos moños altos con su nudo central, lazadas gorditas y dos cintas colgando hacia abajo con puntas cortadas en diagonal.',
        tip: 'Darle un poquito de curva a las cintas colgantes hace que parezcan de tela liviana.',
        action: 'normal'
      },
      {
        title: 'Coleta izquierda en forma de S',
        instruction:
          'Esculpí la coleta izquierda siguiendo tu gota guía con mechones ondulados en forma de S y varias puntitas sueltas que se abren.',
        tip: 'Alternar curvas grandes y mechones chiquitos evita que la coleta quede rígida como un bloque.',
        action: 'normal'
      },
      {
        title: 'Coleta derecha dinámica',
        instruction:
          'Dibujá la coleta derecha equilibrando el volumen con ondas livianas, mechones interiores y puntas dinámicas hacia afuera.',
        tip: 'No hace falta que sea un espejo exacto de la izquierda: pequeñas variaciones la vuelven súper natural.',
        action: 'normal'
      },
      {
        title: 'Cuello escolar trenzado',
        instruction:
          'Agregá los dos pelitos cortos detrás del cuello y dibujá el cuello redondeado del uniforme con su doble borde listo para el detalle trenzado.',
        tip: 'Esos dos pelitos chiquitos en la nuca son un secreto clásico para que el pelo recogido se vea real.',
        action: 'normal'
      },
      {
        title: 'Moño central y uniforme',
        instruction:
          'Completá el boceto dibujando el moño del pecho con sus cintas, las costuras verticales dobles y la caída de los hombros y mangas.',
        tip: 'Chequeá que el moño del pecho quede alineado justo debajo del mentón.',
        action: 'normal'
      },
      {
        title: 'Tinta en cejas, ojo y guiño',
        instruction:
          'Con microfibra negra entintá las cejas, la pestaña gruesa y el iris del ojo izquierdo abierto, y engrosá suavemente el centro del guiño derecho.',
        tip: 'Dar más grosor en la parte media del arco del guiño hace que se lea súper expresivo.',
        action: 'firme'
      },
      {
        title: 'Tinta en rostro, sonrisa y rubor',
        instruction:
          'Repasá el contorno facial, ambas orejas, la naricita, la sonrisa abierta y las rayitas diagonales de rubor en ambas mejillas.',
        tip: 'Usá trazos livianos y ágiles para las rayitas del rubor para que no compitan con los ojos.',
        action: 'firme'
      },
      {
        title: 'Tinta en flequillo y coronilla',
        instruction:
          'Entintá con soltura la coronilla, todo el flequillo en puntas y los dos mechones finos que caen delante de las orejas.',
        tip: 'Hacé las líneas interiores que indican la raíz del cabello un poco más finas que el borde exterior.',
        action: 'firme'
      },
      {
        title: 'Tinta en ambos moños altos',
        instruction:
          'Repasá ambos moños con sus nudos, pliegues interiores y cintas colgantes para que queden bien definidos antes de las coletas.',
        tip: 'Entintar primero los moños te ayuda a saber exactamente desde dónde salen los mechones de cada coleta.',
        action: 'firme'
      },
      {
        title: 'Tinta fluida en coleta izquierda',
        instruction:
          'Pasá a tinta negra toda la coleta izquierda con curvas continuas en S, terminando cada punta bien finita y sumando líneas internas.',
        tip: 'Trazar de arriba hacia abajo siguiendo la caída del cabello da líneas mucho más fluidas.',
        action: 'firme'
      },
      {
        title: 'Tinta fluida en coleta derecha',
        instruction:
          'Entintá la coleta derecha con la misma energía en sus ondas y puntas sueltas, más los dos mechoncitos detrás del cuello.',
        tip: 'Dejá que las líneas internas se afinen y desaparezcan antes de llegar a la punta del mechón.',
        action: 'firme'
      },
      {
        title: 'Tinta en cuello y moño central',
        instruction:
          'Repasá el cuello redondeado con su patrón trenzado a lo largo de todo el borde y el moño central con sus pliegues.',
        tip: 'Para el borde trenzado, repetí pequeños trazos diagonales en zigzag prolijitos dentro de la franja.',
        action: 'firme'
      },
      {
        title: 'Uniforme completo y goma limpia',
        instruction:
          'Entintá los hombros, las mangas, las líneas verticales del pecho y la sombra bajo el mentón. Cuando seque, borrá todas las guías celestes.',
        tip: 'Revisá que no quede ningún resto de lápiz celeste dentro de las coletas antes de pintar.',
        action: 'goma'
      },
      {
        title: 'Piel cálida, orejas y boca',
        instruction:
          'Pintá el rostro, el cuello y ambas orejas en tono piel durazno cálido, la sombra bajo el mentón, la boca coral y el rubor rosado.',
        tip: 'Recordá pintar también la puntita de las dos orejas que asoman detrás de los mechones laterales.',
        action: 'color'
      },
      {
        title: 'Ojo izquierdo ámbar dorado',
        instruction:
          'Coloreá el ojo izquierdo abierto en degradado ámbar dorado: castaño miel oscuro arriba y dorado luminoso abajo dejando brillos blancos.',
        tip: 'Los ojos ámbar cálido combinan de maravilla con el cabello rubio miel.',
        action: 'color'
      },
      {
        title: 'Base rubio miel del cabello',
        instruction:
          'Aplicá una base pareja de rubio miel cálido en la coronilla, el flequillo, los mechones laterales y las dos coletas esponjosas.',
        tip: 'Respetá los bordes de los dos moños altos para que luego el rojo quede bien limpio.',
        action: 'color'
      },
      {
        title: 'Sombras caramelo y brillos',
        instruction:
          'Sumá las bandas de brillo crema dorado en la coronilla y en ambas coletas, y sombras caramelo tostado en los pliegues internos y debajo de los moños.',
        tip: 'Repetir la franja de brillo en la cabeza y en las dos coletas unifica todo el peinado como en el anime.',
        action: 'color'
      },
      {
        title: 'Los tres moños rojo carmesí',
        instruction:
          'Pintá los dos moños altos del cabello y el moño central del uniforme en rojo carmesí vibrante con rojo más oscuro en los pliegues.',
        tip: 'Usar el mismo rojo en los tres moños crea un triángulo visual súper armónico en la composición.',
        action: 'color'
      },
      {
        title: 'Uniforme oscuro y ribete dorado',
        instruction:
          'Completá pintando el uniforme y el cuello redondeado en negro grafito oscuro, y destacá el ribete trenzado y las líneas verticales en dorado.',
        tip: '¡Preciosa, Oli! Ya sabés construir coletas gemelas con ondas en S, brillo y movimiento.',
        action: 'color'
      }
    ],
    strokes: []
  },
  {
    id: 'anime-pelo-largo-trenza',
    code: 'A3c',
    levelId: 'nivel-anime-pelos',
    order: 9,
    title: 'Pelo Largo con Trenza y Estrella',
    subtitle: 'Chica de cabello lavanda largo al viento con trencita lateral, hebilla estrella y cárdigan',
    emoji: '⭐',
    category: 'anime-pelos',
    difficulty: 'Intermedio',
    durationMinutes: 25,
    materials: ANIME_MATERIALS,
    ...animeSteps('pelo-largo-trenza'),
    steps: [
      {
        title: 'Círculo craneal y coronilla',
        instruction:
          'Con lápiz celeste suave trazá el círculo principal de la cabeza y la curva superior más alta que marca el volumen de la coronilla.',
        tip: 'Dejá bastante espacio libre hacia la izquierda y abajo para que la melena larga pueda flotar cómoda.',
        action: 'suave'
      },
      {
        title: 'Eje vertical y franja de ojos',
        instruction:
          'Trazá el eje vertical de simetría y las líneas horizontales suaves que marcan la altura exacta donde van a ubicarse los ojos.',
        tip: 'Mantener estas líneas bien livianas te facilita centrar una expresión serena y dulce.',
        action: 'suave'
      },
      {
        title: 'Mentón, oreja y óvalos de ojos',
        instruction:
          'Dibujá la curva de las mejillas y el mentón, la orejita asomando a la derecha y los dos óvalos grandes para los ojos.',
        tip: 'Fijate que en este peinado se ve solo la oreja derecha porque la melena tapa el lado izquierdo.',
        action: 'suave'
      },
      {
        title: 'Ondas largas hacia la izquierda',
        instruction:
          'Desde la coronilla bajá varias líneas largas en forma de S que se abren y flotan suavemente hacia la izquierda con la brisa.',
        tip: 'Las curvas largas en S son el truco para que el pelo largo se vea sedoso y nunca rígido.',
        action: 'suave'
      },
      {
        title: 'Caída larga por el lado derecho',
        instruction:
          'Por el lado derecho trazá la caída más tranquila del cabello descendiendo detrás de la oreja y acompañando el hombro.',
        tip: 'Contrastar un lado flotando al viento con otro más sereno da una composición de película anime.',
        action: 'suave'
      },
      {
        title: 'Cuello y línea de los hombros',
        instruction:
          'Completá las guías celestes con el cuello delicado, los hombros suaves y la caída natural de los brazos.',
        tip: 'Relajá la pendiente de los hombros para transmitir la calma del personaje.',
        action: 'suave'
      },
      {
        title: 'Rostro, orejita y sonrisa dulce',
        instruction:
          'Con lápiz 2B delineá la forma del rostro, la oreja derecha, el puntito suave de la nariz y la sonrisa cerrada bien tierna.',
        tip: 'Una sonrisa cortita y apenas curvada hacia arriba transmite dulzura y serenidad.',
        action: 'normal'
      },
      {
        title: 'Cejas y contorno de ambos ojos',
        instruction:
          'Bocetá las dos cejas finitas y los arcos de pestañas superiores e inferiores de ambos ojos bien simétricos.',
        tip: 'Dejá el trazo de las cejas delgado y relajado para conservar la mirada amable.',
        action: 'normal'
      },
      {
        title: 'Iris grandes, pupilas y brillos',
        instruction:
          'Dibujá dentro de cada ojo el iris ovalado, la pupila central y los dos circulitos de brillo en la misma posición en ambos ojos.',
        tip: 'Hacer el brillo grande arriba y uno chiquito abajo ilumina la mirada al instante.',
        action: 'normal'
      },
      {
        title: 'Flequillo liviano sobre la frente',
        instruction:
          'Desde la parte superior bajá mechones finitos y livianos para el flequillo, dejando pequeños huecos donde se asoman las cejas.',
        tip: 'Separar un poquito los mechones del flequillo hace que la frente respire y el peinado quede delicado.',
        action: 'normal'
      },
      {
        title: 'Coronilla y mechones del rostro',
        instruction:
          'Trazá la curva suave de la coronilla y los dos mechones delanteros largos que bajan enmarcando la cara a izquierda y derecha.',
        tip: 'Notá cómo el mechón derecho cae suave por delante del hombro afinándose en punta.',
        action: 'normal'
      },
      {
        title: 'Trencita lateral y estrella',
        instruction:
          'Sobre la sien derecha dibujá la trencita lateral apilando pequeños eslabones en forma de hojita y cerrala con la hebilla de estrella de cinco puntas.',
        tip: 'Apilar corazoncitos o gotitas inclinadas una debajo de la otra es la forma más fácil de dibujar una trenza.',
        action: 'normal'
      },
      {
        title: 'Ondas largas hacia la izquierda',
        instruction:
          'Esculpí toda la melena larga volando hacia la izquierda en varios mechones fluidos con puntas onduladas y livianas.',
        tip: 'Dejá algunos mechoncitos finos sueltos por fuera para darle aire y movimiento de seda.',
        action: 'normal'
      },
      {
        title: 'Caída larga derecha del cabello',
        instruction:
          'Completá los mechones largos que caen por el lado derecho detrás de la oreja y se curvan suavemente por detrás del hombro.',
        tip: 'Curvar apenas las puntas hacia adentro equilibra la melena que se abre hacia la izquierda.',
        action: 'normal'
      },
      {
        title: 'Blusa blanca y moño con cintas',
        instruction:
          'Dibujá el cuello de la camisa blanca y el moño central con sus dos cintas largas cayendo verticalmente por el pecho.',
        tip: 'Hacé las cintas del moño bien largas y rectas para dar elegancia al conjunto.',
        action: 'normal'
      },
      {
        title: 'Cárdigan abierto y botones',
        instruction:
          'Terminá el boceto a lápiz con el cárdigan tejido abierto, las rayitas verticales del borde acanalado, los botoncitos redondos y las mangas.',
        tip: 'Esas rayitas cortas en el borde del cárdigan imitan la textura abrigada del tejido de punto.',
        action: 'normal'
      },
      {
        title: 'Tinta en cejas, ojos e iris',
        instruction:
          'Con microfibra negra entintá firmes las cejas delicadas, las pestañas superiores curvas, los iris, las pupilas y los brillos nítidos.',
        tip: 'Mantené los brillos blancos completamente libres de tinta para que los ojos parezcan de cristal.',
        action: 'firme'
      },
      {
        title: 'Tinta en rostro, sonrisa y rubor',
        instruction:
          'Repasá el contorno facial, la orejita derecha, la nariz, la sonrisa cerrada dulce y agregá las rayitas diagonales de rubor bajo ambos ojos.',
        tip: 'Hacé las rayitas del rubor suavecitas y finas para acompañar el aire tierno del rostro.',
        action: 'firme'
      },
      {
        title: 'Tinta en flequillo y coronilla',
        instruction:
          'Entintá la coronilla y todos los mechones livianos del flequillo con trazos ágiles y puntas bien afinadas.',
        tip: 'Variar ligeramente el grosor entre el borde exterior y las líneas internas le da elegancia al lineart.',
        action: 'firme'
      },
      {
        title: 'Tinta en trencita y estrella',
        instruction:
          'Repasá con cuidado cada eslabón de la trencita lateral y las cinco puntas limpias de la hebilla de estrella.',
        tip: 'Dejá el interior de la estrella bien despejado para que luego el amarillo dorado brille muchísimo.',
        action: 'firme'
      },
      {
        title: 'Tinta en ondas hacia la izquierda',
        instruction:
          'Entintá con trazos largos y continuos cada onda de la melena larga que flota hacia la izquierda hasta sus puntas finas.',
        tip: 'Deslizá la mano completa sin frenar a mitad de curva para lograr ondas sedosas.',
        action: 'firme'
      },
      {
        title: 'Tinta en caída derecha del pelo',
        instruction:
          'Repasá los mechones delanteros y toda la caída larga del cabello por el lado derecho detrás de la oreja y el hombro.',
        tip: 'Fijate que los mechones que pasan por delante del cárdigan cortan limpiamente las líneas de la ropa.',
        action: 'firme'
      },
      {
        title: 'Tinta en blusa y moño con cintas',
        instruction:
          'Entintá el cuello de la blusa blanca y el moño oscuro con sus pliegues y cintas largas cayendo hacia abajo.',
        tip: 'Trazá bien derechas las líneas de las cintas largas para que el moño se vea prolijo.',
        action: 'firme'
      },
      {
        title: 'Cárdigan tejido y goma limpia',
        instruction:
          'Terminá de entintar el cárdigan abierto, el borde acanalado, los botoncitos y la sombra del cuello. Cuando seque, borrá todas las guías celestes.',
        tip: 'Al desaparecer el celeste vas a ver qué limpio y delicado luce todo el cabello largo.',
        action: 'goma'
      },
      {
        title: 'Piel clara, orejita y rubor',
        instruction:
          'Pintá el rostro, la frente entre el flequillo, la oreja derecha y el cuello en tono piel durazno claro, con sombra suave bajo el mentón y rubor rosado.',
        tip: 'No te olvides de los triangulitos de frente que se ven entre los mechones livianos del flequillo.',
        action: 'color'
      },
      {
        title: 'Ojos azul violáceo con brillo',
        instruction:
          'Coloreá ambos iris en degradado azul violáceo (índigo profundo arriba y celeste lavanda luminoso abajo) dejando limpios los brillos blancos.',
        tip: 'Este tono azul violáceo armoniza a la perfección con el cabello lila pastel.',
        action: 'color'
      },
      {
        title: 'Base lila lavanda de la melena',
        instruction:
          'Aplicá una base uniforme de lila lavanda pastel en toda la melena larga, la trencita y las puntas que caen sobre el cárdigan.',
        tip: 'Rodeá con cuidado la hebilla de estrella para mantenerla bien limpia antes de pintarla de dorado.',
        action: 'color'
      },
      {
        title: 'Sombras violeta y brillo sedoso',
        instruction:
          'Sumá destellos claros sedosos a lo largo de la coronilla y las ondas, y sombras violeta suave en los mechones traseros, la trenza y bajo el flequillo.',
        tip: 'Sombrear más los mechones que quedan detrás del cuello crea una sensación de profundidad preciosa.',
        action: 'color'
      },
      {
        title: 'Estrella dorada y moño grafito',
        instruction:
          'Pintá la hebilla de estrella en amarillo dorado luminoso y el moño con sus cintas largas en gris grafito oscuro.',
        tip: 'El moño oscuro en el centro y la estrellita dorada arriba funcionan como puntos focales súper claros.',
        action: 'color'
      },
      {
        title: 'Cárdigan crema y blusa blanca',
        instruction:
          'Completá pintando el cárdigan tejido en crema beige cálido con sombras tostadas en los pliegues, los botones claros y una sombra suave en la blusa blanca.',
        tip: '¡Hermoso, Oli! Esta paleta lavanda + crema beige parece salida de una película anime.',
        action: 'color'
      }
    ],
    strokes: []
  },
  {
    id: 'anime-rodetes-dobles',
    code: 'A3d',
    levelId: 'nivel-anime-pelos',
    order: 10,
    title: 'Rodetes Dobles con Flequillo',
    subtitle: 'Chica castaña con dos rodetes altos, cintas verde menta y ojos ámbar radiantes',
    emoji: '🍡',
    category: 'anime-pelos',
    difficulty: 'Intermedio',
    durationMinutes: 24,
    materials: ANIME_MATERIALS,
    ...animeSteps('rodetes-dobles'),
    steps: [
      {
        title: 'Círculo craneal y coronilla',
        instruction:
          'Con lápiz celeste suave trazá el círculo principal de la cabeza y el arco exterior un poquito más arriba para el volumen de la coronilla.',
        tip: 'Dejá espacio libre en las esquinas superiores izquierda y derecha para apoyar los dos rodetes altos.',
        action: 'suave'
      },
      {
        title: 'Cruz central de simetría',
        instruction:
          'Dibujá la línea vertical justo por el centro y las líneas horizontales de los ojos y la nariz bien derechitas.',
        tip: 'Como el retrato es 100% frontal, esta cruz recta es tu mejor aliada para la simetría.',
        action: 'suave'
      },
      {
        title: 'Mentón, orejas y óvalos de ojos',
        instruction:
          'Sumá la curva de las mejillas y el mentón, ambas orejas completas a los costados y los dos óvalos simétricos de los ojos.',
        tip: 'Fijate que en este peinado recogido las dos orejas quedan completamente a la vista.',
        action: 'suave'
      },
      {
        title: 'Círculos guía de ambos rodetes',
        instruction:
          'Arriba a izquierda y derecha de la cabeza trazá dos círculos bien redondos y del mismo tamaño para ubicar los rodetes dobles.',
        tip: 'Alejá un segundo tu hoja para chequear que los dos rodetes estén a la misma altura.',
        action: 'suave'
      },
      {
        title: 'Guías de moños en cada rodete',
        instruction:
          'Justo donde cada rodete toca la cabeza marcá dos formas simples abrazando la base para ubicar los moños de cinta.',
        tip: 'Los moños actúan como el lazo que une de forma natural cada rodete con la coronilla.',
        action: 'suave'
      },
      {
        title: 'Cuello, blusa y hombros',
        instruction:
          'Cerrá las guías celestes con el cuello, las dos solapas redondeadas del cuello de la blusa y la caída de los hombros.',
        tip: 'Con toda la estructura simétrica lista, ¡ya podés pasar al boceto con lápiz 2B!',
        action: 'suave'
      },
      {
        title: 'Contorno facial, orejas y cejas',
        instruction:
          'Con lápiz 2B delineá las mejillas suaves y el mentón, ambas orejas con su pequeño pliegue interior y las dos cejas livianas.',
        tip: 'Mantené las líneas del rostro limpias y redondeadas para transmitir frescura.',
        action: 'normal'
      },
      {
        title: 'Ojos grandes con iris y brillos',
        instruction:
          'Bocetá los dos ojos grandes con pestañas superiores curvas, párpados inferiores suaves, iris redondos, pupilas y brillos.',
        tip: 'Dejá siempre un ojo de distancia en el medio para que la mirada quede súper equilibrada.',
        action: 'normal'
      },
      {
        title: 'Naricita y sonrisa abierta',
        instruction:
          'Dibujá el puntito mínimo de la nariz en el centro y una sonrisa abierta bien grande y alegre con su curva superior suave.',
        tip: 'Hacer la boca apenas curvada arriba y redondita abajo le da muchísima energía feliz.',
        action: 'normal'
      },
      {
        title: 'Flequillo y mechones laterales',
        instruction:
          'Trazá el flequillo despeinado en mechones puntiagudos sobre la frente y dos mechones largos y delgados cayendo delante de las orejas.',
        tip: 'Curvá las puntitas de esos mechones laterales ligeramente hacia adentro, apuntando al mentón.',
        action: 'normal'
      },
      {
        title: 'Coronilla redondeada del cabello',
        instruction:
          'Dibujá el contorno superior de la coronilla siguiendo tu arco guía con una curva continua y esponjosa entre ambos rodetes.',
        tip: 'Separar suavemente la línea de la coronilla de la cabeza guía evita que el peinado se vea aplastado.',
        action: 'normal'
      },
      {
        title: 'Rodete izquierdo con ondas',
        instruction:
          'Transformá el círculo izquierdo en un rodete real dibujando líneas curvas enrolladas por dentro y un par de pelitos sueltos abajo.',
        tip: 'Las líneas curvas envolventes muestran cómo el cabello gira alrededor del rodete.',
        action: 'normal'
      },
      {
        title: 'Rodete derecho con ondas',
        instruction:
          'Dibujá el rodete derecho simétrico con ondas enrolladas hacia el centro y dos mechoncitos cortos escapando del borde inferior.',
        tip: 'Esos pelitos sueltos que salen del rodete le quitan rigidez y le dan encanto anime.',
        action: 'normal'
      },
      {
        title: 'Dos moños con cintas colgantes',
        instruction:
          'Detallá ambos moños en la base de cada rodete con su nudo, dos lazadas suaves y las cintas largas cayendo hacia los costados.',
        tip: 'Fijate que las cintas acompañan la curva lateral de la cabeza cayendo livianas.',
        action: 'normal'
      },
      {
        title: 'Cuello blanco y moñito central',
        instruction:
          'Sumá dos pelitos cortos detrás del cuello y bocetá el cuello redondeado de la blusa junto con el moñito central y sus cintas.',
        tip: 'Apoyar el moñito justo donde se juntan las dos solapas del cuello une todo el diseño.',
        action: 'normal'
      },
      {
        title: 'Puntillas verticales y blusa',
        instruction:
          'Completá el boceto dibujando las dos tiras verticales ondeadas de puntilla en el frente de la blusa, los hombros y las mangas.',
        tip: 'Hacé ondas cortitas y parejas a ambos lados del moño para lograr una puntilla súper prolija.',
        action: 'normal'
      },
      {
        title: 'Tinta en cejas, ojos e iris',
        instruction:
          'Con microfibra negra entintá las cejas, las pestañas superiores gruesas, el borde de ambos iris, las pupilas y los brillos limpios.',
        tip: 'Engrosar suavemente el arco superior de las pestañas hace que los ojos resalten al instante.',
        action: 'firme'
      },
      {
        title: 'Tinta en rostro, sonrisa y rubor',
        instruction:
          'Repasá el contorno del rostro, las dos orejas, la naricita, la sonrisa abierta y sumá las rayitas diagonales de rubor en ambas mejillas.',
        tip: 'Dibujá las rayitas del rubor bien parejas y delicadas debajo de cada ojo.',
        action: 'firme'
      },
      {
        title: 'Tinta en flequillo y coronilla',
        instruction:
          'Entintá la coronilla redondeada, todo el flequillo en puntas finas y los dos mechones largos delante de las orejas.',
        tip: 'Levantá suavemente la punta al terminar cada mechón para que las puntas queden finitas.',
        action: 'firme'
      },
      {
        title: 'Tinta en rodete y moño izquierdo',
        instruction:
          'Pasá a tinta negra el rodete izquierdo completo con su moño y cintas, haciendo las líneas enrolladas interiores más finitas que el borde.',
        tip: 'Usar trazo fino en las ondas internas del rodete le da textura sedosa sin recargarlo.',
        action: 'firme'
      },
      {
        title: 'Tinta en rodete y moño derecho',
        instruction:
          'Entintá el rodete derecho con sus ondas enrolladas, los pelitos sueltos y el moño de cinta simétrico.',
        tip: 'Chequeá que el grosor de línea coincida con el rodete izquierdo para mantener la armonía.',
        action: 'firme'
      },
      {
        title: 'Tinta en cuello redondeado',
        instruction:
          'Repasá el cuello, los dos mechoncitos cortos en la nuca y las dos solapas redondeadas del cuello de la blusa.',
        tip: 'Trazá la curva del cuello de la blusa de un solo movimiento suave para que quede bien limpia.',
        action: 'firme'
      },
      {
        title: 'Tinta en moño central y puntillas',
        instruction:
          'Entintá el moñito central con sus pliegues y cintas, y las dos franjas verticales de puntillas ondeadas.',
        tip: 'Mantené las ondas de la puntilla con un trazo fino y parejo.',
        action: 'firme'
      },
      {
        title: 'Blusa completa y goma limpia',
        instruction:
          'Terminá de entintar los hombros, las mangas de la blusa y la sombra fina bajo el mentón. Cuando seque, borrá todas las guías celestes.',
        tip: 'Con la hoja libre de guías celestes ya podés disfrutar del contraste súper limpio para pintar.',
        action: 'goma'
      },
      {
        title: 'Piel cálida, orejas y boca',
        instruction:
          'Pintá el rostro, ambas orejas y el cuello en tono piel durazno tibio, la sombra bajo el mentón, la boca coral y un rubor rosado cálido.',
        tip: 'Sumá una sombrita suave dentro de cada oreja y bajo la línea del flequillo.',
        action: 'color'
      },
      {
        title: 'Ojos miel ámbar con brillo',
        instruction:
          'Coloreá ambos ojos en degradado miel ámbar dorado: marrón espresso profundo arriba y ámbar dorado luminoso abajo con brillos blancos.',
        tip: 'Dejar bien luminosa la parte baja del iris hace que los ojos ámbar irradien alegría.',
        action: 'color'
      },
      {
        title: 'Base castaño chocolate del pelo',
        instruction:
          'Aplicá una base pareja de castaño chocolate en el flequillo, la coronilla, los mechones laterales y ambos rodetes altos.',
        tip: 'Esquivá con cuidado las cintas de los rodetes para que el verde menta pastel quede bien luminoso.',
        action: 'color'
      },
      {
        title: 'Sombras y brillos del cabello',
        instruction:
          'Agregá arcos de brillo castaño claro en la coronilla y sobre cada rodete, y sombras castaño espresso oscuro en la base de los rodetes y mechones traseros.',
        tip: 'Los arcos de luz claros sobre el pelo oscuro son clave para que el castaño brille con volumen.',
        action: 'color'
      },
      {
        title: 'Cintas y moño verde menta',
        instruction:
          'Pintá los dos moños con cintas de los rodetes y el moñito central de la blusa en verde menta pastel con sombras verde salvia suave.',
        tip: 'El contraste del cabello castaño chocolate con las cintas verde menta pastel queda adorable.',
        action: 'color'
      },
      {
        title: 'Blusa menta y cuello blanco',
        instruction:
          'Completá pintando el cuerpo y las mangas de la blusa en verde menta pastel con pliegues suaves, dejando bien blancos el cuello redondeado y las puntillas.',
        tip: '¡Felicitaciones, Oli! Dominaste las cuatro grandes familias de peinados anime paso a paso.',
        action: 'color'
      }
    ],
    strokes: []
  },
  A3E_LESSON,
  A3F_LESSON,
  A3G_LESSON,
  A3H_LESSON,
  A3I_LESSON,
  A3J_LESSON,
  A3K_LESSON,
  A3L_LESSON,
  A3M_LESSON,
  A3N_LESSON
];
