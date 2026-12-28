import type { DrawingLesson } from '../types';
import { A1E_LESSON } from './faces/a1ePerfilDulce';
import { A1F_LESSON } from './faces/a1fOjosFelices';
import { A1G_LESSON } from './faces/a1gLentesRedondos';
import { A1H_LESSON } from './faces/a1hOjoGalaxia';
import { A1I_LESSON } from './faces/a1iMirandoArriba';
import { A1J_LESSON } from './faces/a1jChibiCarita';
import { A1K_LESSON } from './faces/a1kOjosGato';
import { A1L_LESSON } from './faces/a1lPecasGorra';
import { A1M_LESSON } from './faces/a1mPerfilTrenza';
import { A2D_LESSON } from './expressions/a2dGuinoAlegre';
import { A2E_LESSON } from './expressions/a2ePuchero';
import { A2F_LESSON } from './expressions/a2fSonrojoTimido';
import { A2G_LESSON } from './expressions/a2gRisaCarcajadas';
import { A2H_LESSON } from './expressions/a2hDormilona';
import { A2I_LESSON } from './expressions/a2iEmocionGenial';
import { A2J_LESSON } from './expressions/a2jDudando';
import { A2K_LESSON } from './expressions/a2kGuinoTravieso';
import { A2L_LESSON } from './expressions/a2lLagrimas';
import { A2M_LESSON } from './expressions/a2mValiente';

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

function animePhaseVideos(slug: string, count = 4): string[] {
  const base = `./videos/dibujo/anime/${slug}`;
  return Array.from({ length: count }, (_, i) => `${base}-fase-${i + 1}.mp4`);
}

/** Sección 1: Solo Caras y Ojos (13 lecciones · 30 pasos c/u) */
export const ANIME_CARAS_LESSONS: DrawingLesson[] = [
  {
    id: 'anime-rostro-frontal',
    code: 'A1a',
    levelId: 'nivel-anime-caras',
    order: 1,
    title: 'Rostro Anime Frontal',
    subtitle: 'Cabeza frontal estilo anime moderno: flequillo en puntas, broches y sonrisa feliz',
    emoji: '🌸',
    category: 'anime-caras',
    difficulty: 'Base',
    durationMinutes: 18,
    materials: ANIME_MATERIALS,
    ...animeSteps('rostro-frontal'),
    phaseVideos: animePhaseVideos('rostro-frontal'),
    steps: [
      {
        title: 'Círculo base de la cabeza',
        instruction:
          'Con lápiz celeste bien liviano trazá un círculo redondo en la parte superior del centro de la hoja.',
        tip: 'No aprietes el lápiz: mové toda la mano suave para que el círculo salga parejo y fácil de borrar.',
        action: 'suave'
      },
      {
        title: 'Cruz central de simetría',
        instruction:
          'Trazá una línea vertical derechita pasando por el centro del círculo y una horizontal a la altura de los ojos.',
        tip: 'Esta cruz es tu mapa maestro para que el lado izquierdo y el derecho queden espejados.',
        action: 'suave'
      },
      {
        title: 'Óvalos guía de los ojos',
        instruction:
          'Dibujá dos óvalos iguales apoyados sobre la línea horizontal, dejando un ojo de espacio libre en el medio.',
        tip: 'Fijate que queden a la misma distancia del eje vertical para lograr una mirada equilibrada.',
        action: 'suave'
      },
      {
        title: 'Curva del mentón y mejillas',
        instruction:
          'Bajá suavemente desde los costados del círculo formando las mejillas redonditas hasta unirlas en el mentón.',
        tip: 'Hacé el mentón delicado y cortito: eso le da el toque tierno del anime moderno.',
        action: 'suave'
      },
      {
        title: 'Triángulos guía de los broches',
        instruction:
          'Sumá dos triangulitos simétricos asomando arriba a izquierda y derecha del círculo de la cabeza.',
        tip: 'Mirá que las dos puntas apunten hacia afuera con la misma inclinación.',
        action: 'suave'
      },
      {
        title: 'Cuello y hombros en guía',
        instruction:
          'Debajo del mentón trazá dos rayitas cortas para el cuello fino y la caída suave de ambos hombros.',
        tip: 'Los hombros son apenas un poquito más anchos que la cabeza para mantener proporciones anime.',
        action: 'suave'
      },
      {
        title: 'Contorno del mentón y mandíbula',
        instruction:
          'Pasá al lápiz 2B y definí con línea limpia la curva de las mejillas y el mentón sobre tu guía celeste.',
        tip: 'Hacé el trazo continuo de lado a lado para que la carita se vea suave y natural.',
        action: 'normal'
      },
      {
        title: 'Pestañas y contorno de ojos',
        instruction:
          'Bocetá los arcos superiores de pestañas sobre cada óvalo con una colita externa y dos pestañitas chicas.',
        tip: 'Dibujá primero el arco de un ojo y enseguida el otro para copiar exactamente la altura.',
        action: 'normal'
      },
      {
        title: 'Iris grandes y brillitos',
        instruction:
          'Dentro de cada ojo dibujá el iris ovalado grande, la pupila al centro y dos circulitos de brillo blanco.',
        tip: 'Ubicá el brillo grande arriba hacia la izquierda en ambos ojos para que la luz sea coherente.',
        action: 'normal'
      },
      {
        title: 'Cejas, naricita y sonrisa',
        instruction:
          'Sumá las cejas arqueadas arriba, el puntito chiquito de la nariz sobre el eje y la sonrisa abierta feliz.',
        tip: 'Agregá una rayita horizontal arriba dentro de la boca para marcar los dientitos.',
        action: 'normal'
      },
      {
        title: 'Flequillo en puntas',
        instruction:
          'Dibujá mechones puntiagudos cayendo desde la frente hacia las cejas, alternando puntas largas y cortas.',
        tip: 'Un flequillo variado se ve mucho más natural que puntas todas del mismo tamaño.',
        action: 'normal'
      },
      {
        title: 'Coronilla y mechoncito arriba',
        instruction:
          'Trazá el contorno superior del pelo un poquito por fuera del círculo guía y sumá el mechoncito suelto arriba.',
        tip: 'Ese pelito parado en la punta (ahoge) le da frescura y simpatía al personaje.',
        action: 'normal'
      },
      {
        title: 'Broches con borde ondeado',
        instruction:
          'Sobre los triángulos guía dibujá ambos broches cónicos con su doble borde ondeado en la parte interior.',
        tip: 'Hacé las onditas parejas y redondeadas siguiendo la curva de la cabeza.',
        action: 'normal'
      },
      {
        title: 'Melena bob a los costados',
        instruction:
          'Bajá los mechones curvos del bob abrazando las mejillas a ambos lados y sumá las puntas traseras detrás del cuello.',
        tip: 'Curvar las puntas hacia adentro enmarca la carita y da volumen al peinado.',
        action: 'normal'
      },
      {
        title: 'Cuello y puntita del cuello blanco',
        instruction:
          'Definí las dos líneas limpias del cuello debajo del mentón y el nacimiento del cuello escolar.',
        tip: 'Mantené el cuello finito y centrado respecto de la barbilla.',
        action: 'normal'
      },
      {
        title: 'Moño central y uniforme',
        instruction:
          'Completá el boceto a lápiz dibujando el cuello blanco redondeado, el moño central con cintas y los hombros del uniforme.',
        tip: 'Fijate que las dos líneas verticales y los botoncitos queden simétricos antes de entintar.',
        action: 'normal'
      },
      {
        title: 'Tinta en ojos, pestañas e iris',
        instruction:
          'Con microfibra negra repasá firme las pestañas superiores bien gruesas, los iris, las pupilas y los circulitos de brillo.',
        tip: 'Engrosar el arco superior de las pestañas le da vida instantánea a la mirada.',
        action: 'firme'
      },
      {
        title: 'Tinta en cejas, sonrisa y rubor',
        instruction:
          'Entintá las cejas, el contorno del mentón, la naricita, la sonrisa abierta y las rayitas diagonales de rubor bajo los ojos.',
        tip: 'Hacé las rayitas del rubor bien cortitas, finitas y todas inclinadas para el mismo lado.',
        action: 'firme'
      },
      {
        title: 'Tinta en flequillo y coronilla',
        instruction:
          'Repasá con trazos sueltos el flequillo en puntas, la curva superior de la coronilla y el mechoncito rebelde.',
        tip: 'Levantá suavemente la punta del marcador al llegar a cada punta del flequillo para que termine finita.',
        action: 'firme'
      },
      {
        title: 'Tinta en ambos broches',
        instruction:
          'Entintá los contornos de los dos broches triangulares y el detalle festoneado de su borde interior.',
        tip: 'Girar apenitas la hoja te ayuda a hacer las onditas mucho más prolijas.',
        action: 'firme'
      },
      {
        title: 'Tinta en melena bob lateral',
        instruction:
          'Pasá a tinta negra los mechones laterales del bob y las capas que caen detrás del cuello con curvas fluidas.',
        tip: 'Un solo movimiento largo por mechón evita que la línea salga temblorosa.',
        action: 'firme'
      },
      {
        title: 'Tinta en cuello blanco y moño',
        instruction:
          'Entintá el cuello blanco redondeado, el nudo del moño, sus dos lazadas y las cintas cayendo hacia abajo.',
        tip: 'Marcá los pliegues chiquitos cerca del nudo para que el moño tenga volumen.',
        action: 'firme'
      },
      {
        title: 'Tinta en hombros del uniforme',
        instruction:
          'Repasá los hombros del uniforme escolar y las líneas verticales que enmarcan el pecho.',
        tip: 'Mantené el grosor parejo en toda la ropa para que se vea bien limpia.',
        action: 'firme'
      },
      {
        title: 'Botones, ribete y goma limpia',
        instruction:
          'Rellená la sombra negra bajo el mentón, entintá los botoncitos finales y, cuando seque bien la tinta, borrá todas las guías celestes.',
        tip: 'Pasá la goma blanca suave en una sola dirección para no doblar la hoja.',
        action: 'goma'
      },
      {
        title: 'Piel cálida, boca y rubor',
        instruction:
          'Pintá el rostro y el cuello en tono piel durazno suave, el interior de la boca en coral respetando los dientes blancos y un rubor rosado tibio.',
        tip: 'Sumá una sombrita durazno más oscura debajo del mentón para despegar la cabeza del cuello.',
        action: 'color'
      },
      {
        title: 'Ojos verde esmeralda',
        instruction:
          'Coloreá ambos iris en degradado verde esmeralda: verde bosque oscuro arriba y verde menta brillante abajo, dejando los brillos en blanco.',
        tip: 'Dejar los puntitos de brillo sin pintar hace que los ojos destellen como gemas.',
        action: 'color'
      },
      {
        title: 'Base rosa pastel del cabello',
        instruction:
          'Dá una capa pareja de rosa pastel sobre todo el cabello bob, flequillo y coronilla sin tapar los broches.',
        tip: 'Pintá siguiendo el sentido en que caen los mechones para lograr un acabado prolijo.',
        action: 'color'
      },
      {
        title: 'Sombras y brillos del cabello',
        instruction:
          'Agregá sombras en rosa más oscuro detrás del cuello y bajo el flequillo, y destacá la banda clara de brillo en la coronilla.',
        tip: 'Oscurecer el pelo trasero crea profundidad instantánea detrás de la carita.',
        action: 'color'
      },
      {
        title: 'Broches, moño rojo y cuello blanco',
        instruction:
          'Pintá ambos broches en negro grafito con su borde ondeado en amarillo dorado, el moño en rojo vibrante y una sombrita gris suave en el cuello blanco.',
        tip: 'El rojo del moño y el dorado de los broches iluminan enseguida el frente del dibujo.',
        action: 'color'
      },
      {
        title: 'Uniforme oscuro y toque final',
        instruction:
          'Completá pintando el uniforme en negro grafito y repasá con amarillo dorado los ribetes verticales y ambos botoncitos.',
        tip: '¡Espectacular, Oli! Ya dominás el rostro anime frontal paso a paso.',
        action: 'color'
      }
    ],
    strokes: []
  },
  {
    id: 'anime-ojos-brillantes',
    code: 'A1b',
    levelId: 'nivel-anime-caras',
    order: 2,
    title: 'Ojos Anime Brillantes',
    subtitle: 'Ojos grandes estilo joya con pestañas curvas, destellos dorados y regla de separación',
    emoji: '💚',
    category: 'anime-caras',
    difficulty: 'Base',
    durationMinutes: 16,
    materials: ANIME_MATERIALS,
    ...animeSteps('ojos-brillantes'),
    steps: [
      {
        title: 'Eje vertical central',
        instruction:
          'Con lápiz celeste suave trazá una línea vertical larga justo en el centro de la hoja para dividir izquierda y derecha.',
        tip: 'Este eje va a ser tu espejo: todo lo que dibujes de un lado se refleja del otro.',
        action: 'suave'
      },
      {
        title: 'Franja horizontal de altura',
        instruction:
          'Trazá dos líneas horizontales paralelas que marcan arriba y abajo la altura exacta donde van a vivir los ojos.',
        tip: 'Mantené las dos líneas bien derechitas para que ningún ojo quede más alto que el otro.',
        action: 'suave'
      },
      {
        title: 'Tres cajitas iguales',
        instruction:
          'Dividí la franja con cuatro rayitas verticales formando tres cajitas idénticas: ojo izquierdo, espacio central y ojo derecho.',
        tip: 'La regla de "un ojo de separación en el medio" es el secreto número uno del manga.',
        action: 'suave'
      },
      {
        title: 'Óvalo guía del ojo izquierdo',
        instruction:
          'Dentro de la cajita izquierda dibujá un óvalo vertical para el iris y el arco curvo del párpado superior.',
        tip: 'Dejá que el óvalo toque suave tanto la línea de arriba como la de abajo.',
        action: 'suave'
      },
      {
        title: 'Óvalo guía del ojo derecho',
        instruction:
          'Repetí exactamente el mismo óvalo y arco curvo dentro de la cajita derecha copiando la proporción del izquierdo.',
        tip: 'Compará las dos cajitas antes de seguir para confirmar que los iris miden lo mismo.',
        action: 'suave'
      },
      {
        title: 'Arcos de cejas y marca de nariz',
        instruction:
          'Sumá arriba los dos arcos suaves de las cejas y, bien abajo sobre el eje central, una rayita curva chiquita para la nariz.',
        tip: 'Con estas seis guías ya tenés la estructura 100% simétrica.',
        action: 'suave'
      },
      {
        title: 'Ceja izquierda arqueada',
        instruction:
          'Con lápiz 2B bocetá la ceja izquierda con una curva elegante, apenas más gruesa hacia el centro y afinándose afuera.',
        tip: 'Seguí la guía celeste sin apretar demasiado el lápiz.',
        action: 'normal'
      },
      {
        title: 'Ceja derecha simétrica',
        instruction:
          'Dibujá la ceja derecha en espejo cuidando que empiece y termine a la misma altura que la izquierda.',
        tip: 'Mirá el espacio entre el inicio de cada ceja y el eje central para que queden parejitas.',
        action: 'normal'
      },
      {
        title: 'Pliegues de ambos párpados',
        instruction:
          'Trazá una línea curva finita por encima de cada ojo para marcar el pliegue suave del párpado superior.',
        tip: 'Ese arco fino le da profundidad y suavidad a la mirada anime.',
        action: 'normal'
      },
      {
        title: 'Pestaña superior izquierda',
        instruction:
          'Bocetá el arco grueso de la pestaña superior izquierda sacando la colita externa hacia afuera y dos pestañitas cortas.',
        tip: 'Hacé el arco bien curvo y terminá la colita en una punta limpia y estilizada.',
        action: 'normal'
      },
      {
        title: 'Pestaña superior derecha',
        instruction:
          'Copiá la misma pestaña superior en el ojo derecho con su colita externa y sus dos pestañitas en espejo.',
        tip: 'Chequeá que las dos colitas apunten al mismo ángulo hacia arriba.',
        action: 'normal'
      },
      {
        title: 'Contorno del iris izquierdo',
        instruction:
          'Definí a lápiz el óvalo grande del iris izquierdo encajado justo debajo de la pestaña superior.',
        tip: 'Dejar que la pestaña tape apenitas la parte más alta del iris hace la mirada más natural.',
        action: 'normal'
      },
      {
        title: 'Contorno del iris derecho',
        instruction:
          'Trazá el óvalo del iris derecho con el mismo ancho y alto que el izquierdo.',
        tip: 'Alejá un segundo tu hoja para chequear que ambos iris miren derecho al frente.',
        action: 'normal'
      },
      {
        title: 'Pupila del ojo izquierdo',
        instruction:
          'Dibujá un óvalo vertical más chico justo en el centro del iris izquierdo para la pupila.',
        tip: 'Mantené la pupila bien centrada para que el personaje te mire directo a los ojos.',
        action: 'normal'
      },
      {
        title: 'Pupila del ojo derecho',
        instruction:
          'Repetí el óvalo de la pupila en el centro exacto del iris derecho.',
        tip: 'Fijate que ambas pupilas queden exactamente a la misma altura.',
        action: 'normal'
      },
      {
        title: 'Párpados inferiores y naricita',
        instruction:
          'Cerrá el boceto a lápiz con el borde inferior suave de ambos ojos, tres pestañitas chiquitas abajo y la marquita de la nariz.',
        tip: 'Las pestañas de abajo siempre son mucho más cortas y delicadas que las de arriba.',
        action: 'normal'
      },
      {
        title: 'Tinta en cejas y pliegues',
        instruction:
          'Con microfibra negra rellená limpias ambas cejas arqueadas y repasá con trazo finito los dos pliegues de los párpados.',
        tip: 'Usá menos presión en el pliegue del párpado para que quede mucho más fino que la ceja.',
        action: 'firme'
      },
      {
        title: 'Pestaña superior izquierda',
        instruction:
          'Entintá con firmeza y rellená de negro el arco grueso de la pestaña superior izquierda junto con sus pestañitas externas.',
        tip: 'Hacer el arco superior bien negro y parejo enmarca el ojo como en un manga profesional.',
        action: 'firme'
      },
      {
        title: 'Pestaña superior derecha',
        instruction:
          'Repasá y rellená la pestaña superior derecha buscando el mismo grosor y colita que lograste en la izquierda.',
        tip: 'Tomate un segundo para igualar el grosor en la curva más alta de ambos ojos.',
        action: 'firme'
      },
      {
        title: 'Iris, pupila y borde izquierdo',
        instruction:
          'Entintá el borde ovalado del iris izquierdo, su pupila central, la línea inferior del ojo y sus tres pestañitas cortas.',
        tip: 'Mantené el trazo del iris fino para que el protagonista siga siendo el brillo interior.',
        action: 'firme'
      },
      {
        title: 'Iris, pupila y borde derecho',
        instruction:
          'Hacé lo mismo en el ojo derecho: entintá el iris, la pupila, el párpado inferior y sus pestañitas.',
        tip: 'Comprobá que la curva inferior de los dos ojos quede bien simétrica.',
        action: 'firme'
      },
      {
        title: 'Brillos ovalados y estrellitas',
        instruction:
          'Agregá dentro de cada iris un óvalo grande de brillo arriba a la izquierda, uno chico abajo a la derecha y tres estrellitas de cuatro puntas.',
        tip: 'Colocar los brillos en la misma posición en ambos ojos simula una fuente de luz real.',
        action: 'firme'
      },
      {
        title: 'Rayitas de rubor en mejillas',
        instruction:
          'Debajo de cada ojo trazá unas nueve rayitas diagonales paralelas bien finitas para el clásico rubor anime.',
        tip: 'Mantené todas las rayitas con la misma inclinación y separación pareja.',
        action: 'firme'
      },
      {
        title: 'Naricita y borrado de guías',
        instruction:
          'Entintá la pequeña curva vertical de la nariz al centro y, cuando seque toda la tinta, borrá por completo las cajitas y ejes celestes.',
        tip: '¡Mirá qué limpio y brillante se ve el lineart una vez que desaparecen las guías!',
        action: 'goma'
      },
      {
        title: 'Base verde esmeralda en iris',
        instruction:
          'Pintá ambos iris con una base pareja de verde esmeralda medio cuidando de dejar sin pintar los óvalos de brillo blanco.',
        tip: 'Una capa suave y uniforme prepara el terreno para el degradado estilo joya.',
        action: 'color'
      },
      {
        title: 'Sombra pino arriba y pupilas',
        instruction:
          'Oscurecé la mitad superior de ambos iris con verde pino profundo y rellená las pupilas bien oscuras al centro.',
        tip: 'La sombra superior imita la que proyectan las pestañas sobre el ojo.',
        action: 'color'
      },
      {
        title: 'Luz verde menta inferior',
        instruction:
          'Iluminá la media luna inferior de cada iris con verde menta aguamarina bien luminoso fundiéndolo suave hacia arriba.',
        tip: 'Cuanto más oscuro arriba y más clarito abajo quede el iris, ¡más brilla como cristal!',
        action: 'color'
      },
      {
        title: 'Estrellitas doradas y blanco',
        instruction:
          'Pintá las estrellitas de cuatro puntas en amarillo dorado, dejá los brillos en blanco puro y sumá una sombrita gris suave arriba en la parte blanca del ojo.',
        tip: 'Esa sombrita gris muy tenue bajo la pestaña le da volumen esférico al ojo.',
        action: 'color'
      },
      {
        title: 'Color en cejas, pliegue y nariz',
        instruction:
          'Suavizá las cejas con un toque marrón oscuro cálido, pintá una sombrita durazno sobre cada pliegue del párpado y un toquecito suave junto a la nariz.',
        tip: 'Los tonos tibios sobre el párpado integran los ojos con la piel de la carita.',
        action: 'color'
      },
      {
        title: 'Rubor rosado en ambas mejillas',
        instruction:
          'Terminá sumando un halo suave y difuminado de rubor rosado cálido sobre las mejillas tiñendo de rosa coral las rayitas diagonales.',
        tip: '¡Genial, Oli! Ya sabés dibujar y pintar ojos anime brillantes como una profesional.',
        action: 'color'
      }
    ],
    strokes: []
  },
  {
    id: 'anime-rostro-tres-cuartos',
    code: 'A1c',
    levelId: 'nivel-anime-caras',
    order: 3,
    title: 'Rostro Anime en 3/4',
    subtitle: 'Cabeza girada suavemente con mejilla redondita, eje curvo y sonrisa tierna',
    emoji: '🌷',
    category: 'anime-caras',
    difficulty: 'Base',
    durationMinutes: 18,
    materials: ANIME_MATERIALS,
    ...animeSteps('rostro-tres-cuartos'),
    steps: [
      {
        title: 'Esfera base de la cabeza',
        instruction:
          'Con lápiz celeste suave trazá el círculo base de la cabeza en la zona superior central de tu hoja.',
        tip: 'Pensá este círculo como una pelotita en 3D que vamos a girar suavemente hacia la izquierda.',
        action: 'suave'
      },
      {
        title: 'Cruz curva en 3/4',
        instruction:
          'Trazá la línea vertical curvada hacia la izquierda y la horizontal acompañando suavemente la redondez de la esfera.',
        tip: 'En 3/4 la cruz ya no es recta: se curva igual que las líneas dibujadas sobre un globo.',
        action: 'suave'
      },
      {
        title: 'Óvalos de ojos en perspectiva',
        instruction:
          'Dibujá los dos óvalos guía sobre la línea de los ojos: el de la izquierda un poquito más angosto y el de la derecha más amplio.',
        tip: 'Hacer el ojo más lejano apenas más angosto crea el efecto de giro al instante.',
        action: 'suave'
      },
      {
        title: 'Mejilla 3/4, mentón y oreja',
        instruction:
          'Marcá la curva redondita de la mejilla izquierda, el mentón fino y un arquito a la derecha donde va la oreja en guía.',
        tip: 'La oreja nos ayuda a ubicar la mandíbula, aunque después el cabello bob la va a cubrir.',
        action: 'suave'
      },
      {
        title: 'Triángulos de broches en 3/4',
        instruction:
          'Agregá los dos triángulos guía de los broches: el izquierdo más chiquito y asomando atrás, y el derecho grande en primer plano.',
        tip: 'Cambiar el tamaño de los broches por perspectiva hace que el dibujo se vea súper tridimensional.',
        action: 'suave'
      },
      {
        title: 'Cuello girado y hombros',
        instruction:
          'Completá las guías celestes bajando el cuello desde la base del mentón y trazando los hombros girados en 3/4.',
        tip: 'Fijate que el hombro derecho se ve más ancho que el izquierdo por el ángulo del cuerpo.',
        action: 'suave'
      },
      {
        title: 'Contorno facial en 3/4',
        instruction:
          'Con lápiz 2B definí la mejilla izquierda bien redondita y llevá la línea de la mandíbula suave hasta el mentón.',
        tip: 'Evitá hacer esquinas duras en la mejilla: una curva continua queda mucho más tierna.',
        action: 'normal'
      },
      {
        title: 'Ojo izquierdo en escorzo',
        instruction:
          'Bocetá el ojo izquierdo más angosto con su pestaña superior curva, el iris ovalado, la pupila y los brillos.',
        tip: 'Aunque sea más angosto por el giro, mantiene la misma altura que el ojo derecho.',
        action: 'normal'
      },
      {
        title: 'Ojo derecho más amplio',
        instruction:
          'Dibujá el ojo derecho más grande y abierto con su pestaña curva, colita externa, iris y brillitos.',
        tip: 'Asegurate de que ambos ojos miren en la misma dirección alegre hacia adelante.',
        action: 'normal'
      },
      {
        title: 'Cejas, naricita y sonrisa',
        instruction:
          'Sumá ambas cejas suaves, el puntito de la nariz sobre el eje curvo y una sonrisa cerrada bien dulce.',
        tip: 'En 3/4 la nariz y el centro de la boca se desplazan un poquito hacia la izquierda siguiendo la cruz.',
        action: 'normal'
      },
      {
        title: 'Flequillo en puntas',
        instruction:
          'Dibujá los mechones puntiagudos del flequillo cruzando la frente y acompañando el giro de la cabeza.',
        tip: 'Dejá que las puntas del flequillo se inclinen suave hacia los costados.',
        action: 'normal'
      },
      {
        title: 'Coronilla y mechoncito arriba',
        instruction:
          'Trazá el volumen superior del cabello por fuera del círculo guía y sumá el mechoncito rebelde en lo más alto.',
        tip: 'Ese volumen extra sobre la cabeza hace que el peinado se vea esponjoso.',
        action: 'normal'
      },
      {
        title: 'Broches cónicos en 3/4',
        instruction:
          'Detallá el broche izquierdo pequeño asomando tras el pelo y el broche derecho grande con su borde ondeado bien visible.',
        tip: 'En el broche derecho se ven perfecto las onditas internas porque está de frente a nosotros.',
        action: 'normal'
      },
      {
        title: 'Melena bob izquierda y derecha',
        instruction:
          'Bajá los mechones curvos del bob: el lado izquierdo más compacto y el derecho más ancho con capas que tapan la oreja.',
        tip: 'Al cubrir la oreja con el pelo del lado derecho la perspectiva queda súper natural.',
        action: 'normal'
      },
      {
        title: 'Cuello escolar y moño central',
        instruction:
          'Bocetá el cuello, el cuello redondeado del uniforme con su doble borde y el moño central con sus cintas.',
        tip: 'El moño también acompaña el giro y queda un poquito desplazado hacia la izquierda del pecho.',
        action: 'normal'
      },
      {
        title: 'Hombros, mangas y pespuntes',
        instruction:
          'Completá el boceto a lápiz trazando los hombros, las mangas cayendo suave y las líneas de costura en rayitas.',
        tip: 'Revisá el equilibrio general del busto antes de agarrar la microfibra.',
        action: 'normal'
      },
      {
        title: 'Tinta en ambos ojos e iris',
        instruction:
          'Con tinta negra firme repasá las pestañas superiores de ambos ojos, los bordes de los iris, las pupilas y los brillos.',
        tip: 'Hacé las pestañas superiores un poquito más gruesas que el resto de los trazos.',
        action: 'firme'
      },
      {
        title: 'Tinta en cejas, sonrisa y rubor',
        instruction:
          'Entintá las cejas, la curva de mejilla y mentón, la naricita, la sonrisa dulce cerrada y las rayitas diagonales de rubor.',
        tip: 'Un trazo liviano y curvo en la sonrisa conserva toda la dulzura del gesto.',
        action: 'firme'
      },
      {
        title: 'Tinta en flequillo y coronilla',
        instruction:
          'Repasá el flequillo en puntas, la coronilla y el mechoncito superior con líneas limpias y continuas.',
        tip: 'Acompañá el movimiento curvo de cada mechón para que las puntas queden finitas.',
        action: 'firme'
      },
      {
        title: 'Tinta en ambos broches',
        instruction:
          'Pasá a tinta negra ambos broches cónicos y las onditas del borde interior del broche derecho.',
        tip: 'Fijate que el broche izquierdo quede detrás de la línea del cabello.',
        action: 'firme'
      },
      {
        title: 'Tinta en melena bob lateral',
        instruction:
          'Entintá todos los mechones del bob a izquierda y derecha, más las capas que se asoman detrás del cuello.',
        tip: 'Usá trazos largos desde la coronilla hacia abajo para que el pelo fluya con soltura.',
        action: 'firme'
      },
      {
        title: 'Tinta en cuello y moño',
        instruction:
          'Repasá el cuello redondeado con su doble línea de borde y el moño central con todos sus pliegues.',
        tip: 'Dejá la separación del doble borde bien pareja para pintarla después de dorado.',
        action: 'firme'
      },
      {
        title: 'Tinta en uniforme y mangas',
        instruction:
          'Entintá los hombros, las mangas y los pespuntes verticales del uniforme en 3/4.',
        tip: 'Hacé los pespuntes en rayitas cortitas y parejas.',
        action: 'firme'
      },
      {
        title: 'Sombra mentón y goma limpia',
        instruction:
          'Pintá la sombrita negra fina justo bajo el mentón y, con la tinta seca, borrá todas las guías celestes incluida la oreja guía.',
        tip: 'Esa sombrita negra pegada al mentón es un truco clásico del anime para dar relieve.',
        action: 'goma'
      },
      {
        title: 'Piel cálida, cuello y rubor',
        instruction:
          'Pintá el rostro y el cuello en piel durazno cálida, agregá la sombra suave del cuello y un rubor rosado en ambas mejillas.',
        tip: 'Difuminá el rubor justo sobre las rayitas diagonales para un acabado tierno.',
        action: 'color'
      },
      {
        title: 'Ojos verde esmeralda',
        instruction:
          'Coloreá ambos ojos en degradado verde esmeralda: oscuro arriba y menta luminoso abajo, respetando los brillos blancos.',
        tip: 'Dejá los brillos bien nítidos para que la mirada en 3/4 cobre vida.',
        action: 'color'
      },
      {
        title: 'Base rosa pastel del cabello',
        instruction:
          'Aplicá una base pareja de rosa pastel en todo el bob: flequillo, coronilla y ambos costados.',
        tip: 'Cuidá los bordes alrededor de la carita y los broches para mantener la tinta limpia.',
        action: 'color'
      },
      {
        title: 'Sombras y brillos del cabello',
        instruction:
          'Sumá sombras rosa más oscuro detrás del cuello y en las capas interiores, y dejá la banda de brillo clarito en la coronilla.',
        tip: 'Oscurecer el fondo del pelo detrás del cuello separa al instante el frente de atrás.',
        action: 'color'
      },
      {
        title: 'Broches con dorado y moño rojo',
        instruction:
          'Pintá ambos broches en negro grafito con su borde ondeado dorado y coloreá el moño central en rojo intenso con sombra bordó.',
        tip: 'Agregá rojo más oscuro en los pliegues cerca del nudo para darle volumen al moño.',
        action: 'color'
      },
      {
        title: 'Uniforme negro y ribete dorado',
        instruction:
          'Completá pintando el uniforme y el cuello redondeado en negro grafito, y resaltá el ribete continuo y los pespuntes en amarillo dorado.',
        tip: '¡Hermoso ángulo 3/4, Oli! Es el ángulo favorito de las portadas de manga.',
        action: 'color'
      }
    ],
    strokes: []
  },
  {
    id: 'anime-chico',
    code: 'A1d',
    levelId: 'nivel-anime-caras',
    order: 19,
    title: 'Rostro de Chico Anime',
    subtitle: 'Chico anime en giro suave: pelo castaño revuelto, ojos ámbar y campera deportiva',
    emoji: '⚡',
    category: 'anime-caras',
    difficulty: 'Base',
    durationMinutes: 20,
    materials: ANIME_MATERIALS,
    ...animeSteps('chico-anime'),
    steps: [
      {
        title: 'Círculo base del cráneo',
        instruction:
          'Con lápiz celeste bien suave trazá un círculo ligeramente ancho centrado arriba para la base de la cabeza.',
        tip: 'Dejá bastante margen arriba y a los costados para el pelo despeinado y los hombros.',
        action: 'suave'
      },
      {
        title: 'Cruz inclinada de simetría',
        instruction:
          'Trazá el eje vertical apenitas inclinado hacia la izquierda y la línea horizontal de los ojos subiendo suave hacia la derecha.',
        tip: 'Ese leve giro le da una pose natural y canchera, como mirando en tres cuartos muy suave.',
        action: 'suave'
      },
      {
        title: 'Óvalos guía de ojos y cejas',
        instruction:
          'Dibujá dos óvalos iguales apoyados sobre la línea de ojos y dos arcos finos arriba marcando la altura de las cejas.',
        tip: 'Hacé el ojo derecho apenitas más ancho porque mira ligeramente hacia la izquierda.',
        action: 'suave'
      },
      {
        title: 'Mandíbula, mentón y oreja',
        instruction:
          'Bajá los costados del rostro en una mandíbula más firme hasta el mentón redondeado y sumá la guía de la oreja derecha.',
        tip: 'Para chicos anime, la mandíbula y el mentón son un poquito más angulosos que en las chicas.',
        action: 'suave'
      },
      {
        title: 'Guía de nariz, boca y volumen',
        instruction:
          'Marcá la naricita a un costado del eje, la media luna de la sonrisa y un arco grande arriba para el volumen del pelo.',
        tip: 'El arco superior te ayuda a imaginar cuánto sobresale el cabello por encima del cráneo.',
        action: 'suave'
      },
      {
        title: 'Cuello, cuello alto y hombros',
        instruction:
          'Debajo del mentón trazá el cuello más firme, la caja curva del cuello alto deportivo y la caída ancha de los hombros.',
        tip: 'Hacé los hombros amplios y decididos para lograr la silueta deportiva del personaje.',
        action: 'suave'
      },
      {
        title: 'Contorno del mentón y mejillas',
        instruction:
          'Pasá al lápiz 2B y definí con trazo limpio el contorno de las mejillas, la mandíbula y el mentón sobre tu guía celeste.',
        tip: 'Dejá la línea suave y continua desde la sien izquierda hasta la base de la oreja derecha.',
        action: 'normal'
      },
      {
        title: 'Oreja derecha y cuello',
        instruction:
          'Dibujá el contorno de la oreja visible con sus curvitas internas y las dos líneas laterales del cuello firme.',
        tip: 'La oreja se apoya justo entre la altura del ojo y la punta de la nariz.',
        action: 'normal'
      },
      {
        title: 'Párpados y contorno de ojos',
        instruction:
          'Bocetá los arcos superiores más gruesos de ambos ojos y una pequeña línea inferior marcando la mirada despierta.',
        tip: 'En los varones anime las pestañas superiores suelen ser limpias y firmes, sin colitas largas.',
        action: 'normal'
      },
      {
        title: 'Iris ámbar y brillos internos',
        instruction:
          'Dentro de cada ojo dibujá el iris ovalado, la pupila centrada y dos destellos blancos de distinto tamaño.',
        tip: 'Alineá los brillos arriba a la izquierda en ambos ojos para que la mirada tenga energía.',
        action: 'normal'
      },
      {
        title: 'Cejas, nariz, sonrisa y rubor',
        instruction:
          'Sumá las cejas arqueadas, el trazo cortito de la nariz, la sonrisa abierta con dientes y lengua, y las rayitas de rubor.',
        tip: 'Una boca en forma de medialuna con los dientitos arriba transmite alegría al instante.',
        action: 'normal'
      },
      {
        title: 'Flequillo en puntas variadas',
        instruction:
          'Bocetá los mechones del flequillo cayendo desde la frente en puntas de distinto largo, cruzando apenitas las cejas.',
        tip: 'Alternar mechones anchos y finos hace que el peinado se vea dinámico y moderno.',
        action: 'normal'
      },
      {
        title: 'Mechones laterales y patillas',
        instruction:
          'Agregá las patillas despeinadas que abrazan las mejillas y los mechones cortos que caen delante de la oreja.',
        tip: 'Curvar las puntas hacia afuera y hacia adentro le da mucho movimiento al pelo.',
        action: 'normal'
      },
      {
        title: 'Coronilla, remolino y nuca',
        instruction:
          'Completá la silueta superior del cabello siguiendo el arco guía, sumá mechones sueltos en la coronilla y puntas en la nuca.',
        tip: 'Unos mechoncitos en ángulo por detrás del cuello cierran muy bien el corte varonil.',
        action: 'normal'
      },
      {
        title: 'Cuello alto deportivo con franjas',
        instruction:
          'Dibujá el cuello parado abierto en V con sus solapas dobladas y las dos franjas paralelas que lo recorren.',
        tip: 'Fijate que las franjas sigan la curva del cuello como un cinturón envolvente.',
        action: 'normal'
      },
      {
        title: 'Cierre y hombros de la campera',
        instruction:
          'Cerrá el boceto trazando el cierre central con su tirador, la remera interior, las costuras raglán y las franjas de los hombros.',
        tip: 'Las líneas diagonales desde el cuello hacia las axilas dan aspecto bien deportivo.',
        action: 'normal'
      },
      {
        title: 'Tinta en ojos, iris y brillos',
        instruction:
          'Con microfibra negra entintá firme los arcos superiores de ambos ojos, los iris ovalados y las pupilas respetando los brillos.',
        tip: 'Engrosar levemente la parte superior del ojo hace que la expresión resalte enseguida.',
        action: 'firme'
      },
      {
        title: 'Tinta en cejas, nariz y sonrisa',
        instruction:
          'Pasá a tinta negra las cejas expresivas, la naricita, el contorno de la sonrisa, los dientes, la lengua y el rubor.',
        tip: 'Hacé las rayitas del rubor bien livianas y paralelas debajo de cada ojo.',
        action: 'firme'
      },
      {
        title: 'Tinta en mandíbula, oreja y cuello',
        instruction:
          'Entintá el contorno limpio del rostro, el mentón, el detalle interior de la oreja derecha y los bordes del cuello.',
        tip: 'Apoyá firme la muñeca para sacar la curva del mentón de un solo trazo seguro.',
        action: 'firme'
      },
      {
        title: 'Tinta en flequillo y patillas',
        instruction:
          'Repasá en negro los mechones frontales del flequillo y las patillas laterales terminando cada punta bien fina.',
        tip: 'Levantá la microfibra de a poquito al final de cada mechón para afinar el cierre.',
        action: 'firme'
      },
      {
        title: 'Tinta en coronilla y pelo de nuca',
        instruction:
          'Entintá toda la silueta superior del cabello, los trazos interiores de la coronilla y las puntas cortas de la nuca.',
        tip: 'Variar un poquito el grosor entre contorno exterior e interior suma volumen profesional.',
        action: 'firme'
      },
      {
        title: 'Tinta en cuello alto y franjas',
        instruction:
          'Repasá el cuello parado deportivo, la abertura frontal y las líneas dobles de las franjas blancas.',
        tip: 'Respetá la pequeña perspectiva del cuello para que parezca que rodea de verdad el cuello.',
        action: 'firme'
      },
      {
        title: 'Tinta en cierre y mangas',
        instruction:
          'Entintá el cierre vertical, el tirador metálico, el escote de la remera y las costuras diagonales de la campera.',
        tip: 'Hacé los trazos largos de los hombros bien fluidos antes de borrar las guías.',
        action: 'firme'
      },
      {
        title: 'Goma limpia sobre toda la hoja',
        instruction:
          'Cuando seque bien la tinta negra, pasá la goma blanca suave por toda la hoja hasta borrar las guías celestes.',
        tip: 'Sostené la hoja con la otra mano para que no se arrugue mientras limpiás.',
        action: 'goma'
      },
      {
        title: 'Piel cálida, boca y rubor',
        instruction:
          'Pintá el rostro, la oreja y el cuello en durazno claro, agregá sombra cálida bajo el mentón, rubor suave y el interior coral de la boca.',
        tip: 'Dejá los dientitos de arriba bien blancos para que la sonrisa ilumine la cara.',
        action: 'color'
      },
      {
        title: 'Ojos color ámbar dorado',
        instruction:
          'Coloreá ambos iris en degradado ámbar: marrón dorado arriba y miel brillante abajo, cuidando dejar intactos los destellos blancos.',
        tip: 'El contraste entre la pupila oscura y la parte miel inferior le da brillo cristalino.',
        action: 'color'
      },
      {
        title: 'Base castaña del cabello',
        instruction:
          'Aplicá una capa pareja de castaño cálido sobre todo el pelo despeinado, respetando la frente, las orejas y las puntas finas.',
        tip: 'Pintá en la misma dirección de cada mechón para que quede prolijo y uniforme.',
        action: 'color'
      },
      {
        title: 'Sombras y brillos del cabello',
        instruction:
          'Sumá sombras en marrón más oscuro cerca de la nuca y bajo el flequillo, y agregá destellos claros en la coronilla.',
        tip: 'Alternar tonos claros y oscuros en los mechones da volumen de anime moderno.',
        action: 'color'
      },
      {
        title: 'Cuello azul marino y franjas',
        instruction:
          'Pintá las bandas azul marino del cuello alto deportivo dejando bien limpias y brillantes las franjas blancas paralelas.',
        tip: 'Usá trazos cortos en el interior del cuello para no pasarte hacia la piel.',
        action: 'color'
      },
      {
        title: 'Hombros, cierre y toque final',
        instruction:
          'Completá pintando los paneles raglán azul marino de los hombros, las sombras grises de la campera blanca y el cierre plateado.',
        tip: '¡Genial, Oli! Ya sabés dibujar un chico anime completo con mucha expresión.',
        action: 'color'
      }
    ],
    strokes: []
  },
  A1E_LESSON,
  A1F_LESSON,
  A1G_LESSON,
  A1H_LESSON,
  A1I_LESSON,
  A1J_LESSON,
  A1K_LESSON,
  A1L_LESSON,
  A1M_LESSON
];

/** Sección 2: Caras y Expresiones (13 lecciones · 30 pasos c/u) */
export const ANIME_EXPRESIONES_LESSONS: DrawingLesson[] = [
  {
    id: 'anime-sonrisa-picara',
    code: 'A2a',
    levelId: 'nivel-anime-expresiones',
    order: 4,
    title: 'Sonrisa Pícara ("Heh")',
    subtitle: 'La expresión más divertida: ojos entrecerrados cómplices y sonrisa de costado',
    emoji: '😏',
    category: 'anime-expresiones',
    difficulty: 'Base',
    durationMinutes: 18,
    materials: ANIME_MATERIALS,
    ...animeSteps('sonrisa-picara'),
    steps: [
      {
        title: 'Círculo base de la cabeza',
        instruction:
          'Con lápiz celeste suave trazá el círculo base de la cabeza bien centrado en la hoja.',
        tip: 'Mantener la cabeza frontal y simétrica hará que la sonrisa torcida resalte el doble.',
        action: 'suave'
      },
      {
        title: 'Cruz y franja angosta de ojos',
        instruction:
          'Trazá el eje vertical central y dos líneas horizontales bien juntitas formando una franja angosta para los ojos.',
        tip: 'Esa franja bien angosta es el secreto de la famosa mirada entrecerrada "heh".',
        action: 'suave'
      },
      {
        title: 'Guías de ojos entrecerrados',
        instruction:
          'Dentro de esa franja angosta encajá la forma achatada de ambos ojos y marcá las dos cejas relajadas arriba.',
        tip: 'Fijate que el párpado superior queda casi plano, tapando la mitad de arriba del ojo.',
        action: 'suave'
      },
      {
        title: 'Curva de mejillas y mentón',
        instruction:
          'Bajá suavemente desde el círculo dibujando las mejillas redonditas hasta unirlas en el mentón simétrico.',
        tip: 'Un rostro suave y tierno hace que la cara pícara resulte todavía más graciosa.',
        action: 'suave'
      },
      {
        title: 'Triángulos guía de los broches',
        instruction:
          'Sumá los dos triangulitos guía de los broches a izquierda y derecha en la parte alta de la cabeza.',
        tip: 'Controlá que ambos triángulos salgan a la misma altura del círculo.',
        action: 'suave'
      },
      {
        title: 'Cuello y hombros en guía',
        instruction:
          'Trazá las líneas guía del cuello fino y la caída suave de ambos hombros debajo del rostro.',
        tip: 'Con las guías listas ya podés pasar al lápiz 2B con total confianza.',
        action: 'suave'
      },
      {
        title: 'Contorno facial y mentón',
        instruction:
          'Con lápiz 2B repasá limpio el contorno de las mejillas y el mentón sobre tu guía celeste.',
        tip: 'Mantené una curva continua y pareja de lado a lado.',
        action: 'normal'
      },
      {
        title: 'Ojos entrecerrados cómplices',
        instruction:
          'Bocetá los párpados superiores bien rectos y gruesos, los iris angostos asomando por debajo y los párpados inferiores.',
        tip: 'Los párpados casi planos mirando de reojo transmiten seguridad y picardía.',
        action: 'normal'
      },
      {
        title: 'Cejas, naricita y sonrisa "heh"',
        instruction:
          'Dibujá las dos cejas bajas y relajadas, el puntito de la nariz y la sonrisa cerrada subiendo más alta del lado derecho.',
        tip: 'Levantar solo una comisura de la boca es la clave del gesto cómplice.',
        action: 'normal'
      },
      {
        title: 'Flequillo en puntas',
        instruction:
          'Trazá los mechones puntiagudos del flequillo cayendo cerquita de las cejas sobre la frente.',
        tip: 'Dejá que alguna puntita del flequillo roce apenas la altura de las cejas.',
        action: 'normal'
      },
      {
        title: 'Coronilla y mechoncito arriba',
        instruction:
          'Dibujá el contorno superior del cabello con volumen y el mechoncito rebelde parado en la coronilla.',
        tip: 'Subí la curva del pelo un poquito por encima del círculo celeste.',
        action: 'normal'
      },
      {
        title: 'Broches con borde ondeado',
        instruction:
          'Detallá ambos broches cónicos sobre las guías triangulares dibujando su borde interior ondeado.',
        tip: 'Hacé las onditas simétricas de los dos lados.',
        action: 'normal'
      },
      {
        title: 'Melena bob izquierda',
        instruction:
          'Bajá los mechones curvos del lado izquierdo del bob abrazando la mejilla con puntas limpias hacia adentro.',
        tip: 'Hacé trazos largos y fluidos desde arriba hacia la punta.',
        action: 'normal'
      },
      {
        title: 'Melena bob derecha',
        instruction:
          'Dibujá la melena bob del lado derecho en espejo y sumá las puntitas que se ven detrás del cuello.',
        tip: 'Compará el ancho de ambos lados para que el peinado quede parejo.',
        action: 'normal'
      },
      {
        title: 'Cuello escolar redondeado',
        instruction:
          'Bocetá el cuello y el cuello redondeado del uniforme con su doble borde y la línea de pespunte en rayitas.',
        tip: 'Fijate que las rayitas del pespunte siguen la misma curva redondeada del cuello.',
        action: 'normal'
      },
      {
        title: 'Moño central y uniforme',
        instruction:
          'Completá el boceto a lápiz agregando el moño central con sus cintas, los hombros y las costuras verticales del uniforme.',
        tip: 'Antes de entintar chequeá que la mirada y la sonrisa tengan toda la actitud pícara.',
        action: 'normal'
      },
      {
        title: 'Tinta en ojos entrecerrados',
        instruction:
          'Con microfibra negra entintá bien firmes las cejas relajadas, los párpados superiores gruesos y planos, las pestañitas y los iris angostos.',
        tip: 'Darle un poquito más de grosor al párpado superior refuerza el gesto confiado.',
        action: 'firme'
      },
      {
        title: 'Tinta en rostro, sonrisa y rubor',
        instruction:
          'Repasá el mentón, la naricita, la sonrisa ladeada más alta a la derecha y las rayitas diagonales de rubor en ambas mejillas.',
        tip: 'Un trazo firme y limpio en la sonrisa hace que la expresión destaque desde lejos.',
        action: 'firme'
      },
      {
        title: 'Tinta en flequillo y coronilla',
        instruction:
          'Entintá los mechones puntiagudos del flequillo, la coronilla y el mechoncito rebelde de arriba.',
        tip: 'Terminá cada punta levantando suave el marcador para lograr puntas bien finas.',
        action: 'firme'
      },
      {
        title: 'Tinta en ambos broches',
        instruction:
          'Repasá ambos broches cónicos con su borde festoneado bien definido.',
        tip: 'Mantené las curvas del borde ondeado prolijas y parejas.',
        action: 'firme'
      },
      {
        title: 'Tinta en melena bob lateral',
        instruction:
          'Pasá a tinta negra toda la melena bob de ambos lados y los mechones traseros detrás del cuello.',
        tip: 'Respirá tranquilo y trazá cada curva exterior de un solo envión suave.',
        action: 'firme'
      },
      {
        title: 'Tinta en cuello y moño',
        instruction:
          'Entintá el cuello redondeado del uniforme con su doble borde y pespuntes, más el moño central con sus cintas.',
        tip: 'Respetá el espacio del borde del cuello para pintarlo de dorado más adelante.',
        action: 'firme'
      },
      {
        title: 'Tinta en hombros del uniforme',
        instruction:
          'Repasá los hombros, las mangas y las costuras verticales con pespuntes del uniforme.',
        tip: 'Mantené todas las rayitas de costura cortitas y parejas.',
        action: 'firme'
      },
      {
        title: 'Sombra mentón y goma limpia',
        instruction:
          'Rellená la sombra negra fina debajo del mentón y, cuando la tinta esté bien seca, borrá todas las guías celestes.',
        tip: 'La carita queda súper nítida y lista para cobrar vida con el color.',
        action: 'goma'
      },
      {
        title: 'Piel cálida, cuello y rubor',
        instruction:
          'Pintá el rostro y el cuello en piel durazno cálida, agregá la sombra suave bajo el mentón y un rubor rosado tierno sobre las mejillas.',
        tip: 'El rubor suavecito hace que la cara pícara sea todavía más divertida y adorable.',
        action: 'color'
      },
      {
        title: 'Iris angostos verde esmeralda',
        instruction:
          'Coloreá los iris estrechos en verde esmeralda (más oscuro arriba, más luminoso abajo) dejando un puntito de brillo blanco en cada ojo.',
        tip: 'Aunque el iris sea angosto, ese puntito blanco le da toda la chispa cómplice.',
        action: 'color'
      },
      {
        title: 'Base rosa pastel del cabello',
        instruction:
          'Pintá todo el cabello bob con una base pareja de rosa pastel cuidando los contornos de la cara y los broches.',
        tip: 'Usá trazos parejos a lo largo de los mechones.',
        action: 'color'
      },
      {
        title: 'Sombras y brillos del cabello',
        instruction:
          'Sumá sombras en rosa más oscuro bajo el flequillo y detrás del cuello, y dejá la banda de luz clarita en lo alto de la coronilla.',
        tip: 'El contraste entre el rosa claro de arriba y el oscuro de atrás da efecto serie anime.',
        action: 'color'
      },
      {
        title: 'Broches con dorado y moño rojo',
        instruction:
          'Coloreá los dos broches en negro grafito con su borde ondeado dorado y el moño central en rojo vibrante.',
        tip: 'Sumá un toque bordó en los pliegues del moño para darle relieve.',
        action: 'color'
      },
      {
        title: 'Uniforme negro y ribete dorado',
        instruction:
          'Terminá pintando el uniforme y el cuello redondeado en negro grafito y repasá con amarillo dorado el borde del cuello y los pespuntes.',
        tip: '¡Genial, Oli! Lograste la expresión "heh" más famosa del anime.',
        action: 'color'
      }
    ],
    strokes: []
  },
  {
    id: 'anime-mirada-estrellitas',
    code: 'A2b',
    levelId: 'nivel-anime-expresiones',
    order: 5,
    title: 'Mirada de Estrellitas',
    subtitle: 'Emoción pura ("waku waku"): ojos con estrellas doradas, manitos felices y destellos',
    emoji: '🤩',
    category: 'anime-expresiones',
    difficulty: 'Intermedio',
    durationMinutes: 20,
    materials: ANIME_MATERIALS,
    ...animeSteps('mirada-estrellitas'),
    steps: [
      {
        title: 'Círculo base de la cabeza',
        instruction:
          'Con lápiz celeste liviano trazá el círculo principal de la cabeza bien centrado en la parte alta de la hoja.',
        tip: 'Dejá suficiente lugar abajo y a los costados para las manitos levantadas y los destellos.',
        action: 'suave'
      },
      {
        title: 'Cruz central de simetría',
        instruction:
          'Dibujá el eje vertical central y la línea horizontal de los ojos cruzando el círculo.',
        tip: 'Esta cruz te asegura que las estrellas de ambos ojos queden perfectamente alineadas.',
        action: 'suave'
      },
      {
        title: 'Óvalos grandes de los ojos',
        instruction:
          'Trazá dos óvalos bien grandes y redondos a ambos lados del eje central para alojar los ojos emocionados.',
        tip: 'Hacerlos un poquito más grandes que de costumbre multiplica la sensación de asombro feliz.',
        action: 'suave'
      },
      {
        title: 'Curva de mejillas y mentón',
        instruction:
          'Bajá suavemente desde el círculo dibujando las mejillas y el mentón delicado.',
        tip: 'Mantené una curva redondita y dulce.',
        action: 'suave'
      },
      {
        title: 'Triángulos guía de los broches',
        instruction:
          'Sumá los dos triángulos guía de los broches a izquierda y derecha en lo alto de la cabeza.',
        tip: 'Cuidá que ambos queden a la misma altura e inclinación.',
        action: 'suave'
      },
      {
        title: 'Manoplas levantadas y hombros',
        instruction:
          'Trazá el cuello, los hombros y dos formas ovaladas tipo manopla levantadas justo al costado de las mejillas con sus brazos.',
        tip: 'Encajar las manos primero como manoplas simples hace que después los dedos salgan facilísimo.',
        action: 'suave'
      },
      {
        title: 'Rostro, cejas y borde de ojos',
        instruction:
          'Con lápiz 2B definí el mentón, las cejas altas emocionadas y los arcos curvos de pestañas rodeando ambos ojos.',
        tip: 'Subir las cejas bien alto expresa entusiasmo al instante.',
        action: 'normal'
      },
      {
        title: 'Estrellas en ojos y sonrisa',
        instruction:
          'Dibujá el contorno de los iris, una gran estrella de cuatro puntas con brillitos dentro de cada ojo, la naricita y la sonrisa abierta feliz.',
        tip: 'Curvá apenitas hacia adentro los cuatro lados de cada estrella para que parezca destellar.',
        action: 'normal'
      },
      {
        title: 'Flequillo en puntas y coronilla',
        instruction:
          'Bocetá el flequillo en mechones puntiagudos sobre la frente, el volumen superior de la coronilla y el mechoncito suelto arriba.',
        tip: 'Dejá que el flequillo enmarque las cejas sin taparlas del todo.',
        action: 'normal'
      },
      {
        title: 'Broches y 4 destellos flotantes',
        instruction:
          'Detallá ambos broches cónicos con borde ondeado y dibujá cuatro destellos de cuatro puntas flotando afuera (2 a la izquierda y 2 a la derecha).',
        tip: 'Alternar destellos medianos y chiquitos llena la escena de magia y emoción.',
        action: 'normal'
      },
      {
        title: 'Melena bob a los costados',
        instruction:
          'Bajá los mechones curvos del bob a izquierda y derecha rodeando la cabeza y asomando por detrás de las manoplas.',
        tip: 'No hace falta dibujar pelo donde pasan las manos: las manitos van en primer plano.',
        action: 'normal'
      },
      {
        title: 'Mano izquierda con 5 dedos',
        instruction:
          'Transformá la manopla izquierda en una mano abierta con cinco deditos suavemente separados y el pulgar mirando hacia la cara.',
        tip: 'Hacé las puntas de los dedos redondeadas y el dedo medio apenas más largo.',
        action: 'normal'
      },
      {
        title: 'Mano derecha con 5 dedos',
        instruction:
          'Dibujá la mano derecha en espejo con sus cinco deditos levantados y el pulgar hacia adentro.',
        tip: 'Fijate que ambas manos queden a la misma altura junto a las mejillas.',
        action: 'normal'
      },
      {
        title: 'Cuello del uniforme y moño',
        instruction:
          'Bocetá el cuello, el cuello redondeado del uniforme con doble borde y el moño central con sus cintas.',
        tip: 'Mantené el moño bien centrado debajo de la barbilla.',
        action: 'normal'
      },
      {
        title: 'Puños bordados en las muñecas',
        instruction:
          'Dibujá ambos puños anchos debajo de las muñecas con sus bandas y adornos circulares bordados.',
        tip: 'Seguí la curva cilíndrica de cada muñeca al trazar los bordes del puño.',
        action: 'normal'
      },
      {
        title: 'Mangas y hombros del uniforme',
        instruction:
          'Completá el boceto a lápiz con las mangas levantadas, los hombros y las costuras verticales del vestido escolar.',
        tip: 'Revisá que los cinco dedos de cada mano se vean claros antes de entintar.',
        action: 'normal'
      },
      {
        title: 'Tinta en cejas y ojos estrellados',
        instruction:
          'Con microfibra negra repasá firme las cejas altas, las pestañas gruesas, los iris y las estrellas de cuatro puntas con brillitos adentro.',
        tip: 'Dejá el interior de cada estrella bien limpio y abierto para pintarlo de dorado.',
        action: 'firme'
      },
      {
        title: 'Tinta en rostro, sonrisa y rubor',
        instruction:
          'Entintá el contorno de mejillas y mentón, la naricita, la sonrisa abierta con dientes y las rayitas diagonales de rubor.',
        tip: 'Las rayitas de rubor bien parejas suman alegría a la expresión "waku waku".',
        action: 'firme'
      },
      {
        title: 'Tinta en ambas manos abiertas',
        instruction:
          'Repasá con líneas nítidas todos los dedos y las palmas de ambas manos levantadas antes de entintar el pelo que va detrás.',
        tip: 'Entintar primero lo que está adelante evita cruzar trazos sin querer.',
        action: 'firme'
      },
      {
        title: 'Tinta en flequillo y coronilla',
        instruction:
          'Entintá el flequillo en puntas, la coronilla y el mechoncito superior con trazos sueltos.',
        tip: 'Levantá suave la punta en cada mechón del flequillo para que termine fino.',
        action: 'firme'
      },
      {
        title: 'Tinta en broches y 4 destellos',
        instruction:
          'Repasá ambos broches cónicos con su borde ondeado y los cuatro destellos flotantes a los costados de la cabeza.',
        tip: 'Un trazo bien finito en los destellos externos los hace brillar con delicadeza.',
        action: 'firme'
      },
      {
        title: 'Tinta en melena bob lateral',
        instruction:
          'Entintá la melena bob a izquierda y derecha frenando limpiamente donde aparecen las manos en primer plano.',
        tip: 'Mantené las puntas inferiores del bob bien fluidas.',
        action: 'firme'
      },
      {
        title: 'Tinta en puños, cuello y moño',
        instruction:
          'Repasá los puños anchos bordados, las mangas, el cuello redondeado con su doble borde, el moño y el uniforme.',
        tip: 'Tomate tu tiempo con los adornitos de los puños para que queden súper prolijos.',
        action: 'firme'
      },
      {
        title: 'Sombra mentón y goma limpia',
        instruction:
          'Rellená la sombrita negra debajo del mentón y, cuando seque toda la tinta, borrá las guías celestes y las manoplas.',
        tip: '¡Mirá cuánto resaltan las manitos y las estrellas sobre la hoja limpia!',
        action: 'goma'
      },
      {
        title: 'Piel en rostro, manitos y boca',
        instruction:
          'Pintá el rostro, el cuello y ambas manos en piel durazno suave, el interior de la boca en coral (dejando los dientes blancos) y el rubor rosado.',
        tip: 'Agregá una sombrita cálida bajo el mentón y en la base de las palmas.',
        action: 'color'
      },
      {
        title: 'Ojos esmeralda y estrellas oro',
        instruction:
          'Pintá el fondo de los iris en degradado verde esmeralda y rellená tanto las dos estrellas internas como los cuatro destellos externos en amarillo dorado brillante.',
        tip: 'Dejar un bordecito blanco alrededor de las estrellas internas hace que parezcan encendidas.',
        action: 'color'
      },
      {
        title: 'Base rosa pastel del cabello',
        instruction:
          'Cubrí todo el cabello bob con una capa pareja de rosa pastel cuidando los bordes alrededor de las manos y la cara.',
        tip: 'Pintá con calma entre los dedos para no manchar la piel de las manitos.',
        action: 'color'
      },
      {
        title: 'Sombras y brillos del cabello',
        instruction:
          'Sumá sombras en rosa más oscuro en las capas internas detrás del cuello y destacá la banda luminosa de brillo arriba.',
        tip: 'Ese contraste le da volumen real a la melena bob.',
        action: 'color'
      },
      {
        title: 'Broches, moño rojo y puños oro',
        instruction:
          'Pintá los broches en negro con borde dorado, el moño central en rojo vibrante y los dos puños anchos bordados en amarillo dorado.',
        tip: 'Combinar amarillo dorado claro y ocre suave en los puños imita un bordado brillante.',
        action: 'color'
      },
      {
        title: 'Uniforme negro y ribete dorado',
        instruction:
          'Terminá coloreando el uniforme, las mangas y el cuello redondeado en negro grafito, y repasá en amarillo dorado el ribete del cuello y los bordes.',
        tip: '¡Emoción "waku waku" al 100%, Oli! Quedó radiante.',
        action: 'color'
      }
    ],
    strokes: []
  },
  {
    id: 'anime-cara-sorpresa',
    code: 'A2c',
    levelId: 'nivel-anime-expresiones',
    order: 6,
    title: 'Cara de Sorpresa Cómic',
    subtitle: 'Expresión cómica de anime: ojos bien abiertos, gotita, líneas de impacto y manos en alto',
    emoji: '😲',
    category: 'anime-expresiones',
    difficulty: 'Intermedio',
    durationMinutes: 20,
    materials: ANIME_MATERIALS,
    ...animeSteps('cara-sorpresa'),
    steps: [
      {
        title: 'Círculo base de la cabeza',
        instruction:
          'Con lápiz celeste suave trazá el círculo base de la cabeza al centro y la rayita guía del mechoncito arriba.',
        tip: 'Dejá bastante aire a izquierda y derecha abajo porque las manos van abiertas bien afuera.',
        action: 'suave'
      },
      {
        title: 'Cruz central de simetría',
        instruction:
          'Trazá el eje vertical y la línea horizontal de los ojos cruzando el círculo de la cabeza.',
        tip: 'Mantener la cara centrada hace que el sobresalto sea súper expresivo.',
        action: 'suave'
      },
      {
        title: 'Círculos grandes de ojos y cejas',
        instruction:
          'Dibujá dos círculos bien grandes y abiertos para los ojos asombrados, sus iris chiquitos adentro y las cejas levantadas arriba.',
        tip: 'El truco clásico de la sorpresa es hacer el ojo gigante y el iris bien chiquito en el medio.',
        action: 'suave'
      },
      {
        title: 'Mentón y óvalo de la boca',
        instruction:
          'Bajá la curva de las mejillas y el mentón, y trazá un óvalo grande abajo en el centro para la boca sorprendida.',
        tip: 'Hacé el óvalo de la boca amplio para que se note el "¡oh!" al instante.',
        action: 'suave'
      },
      {
        title: 'Broches, cuello y hombros',
        instruction:
          'Agregá los dos triángulos guía de los broches arriba, el cuello finito y la línea amplia de los hombros.',
        tip: 'Verificá que ambos broches queden a la misma altura.',
        action: 'suave'
      },
      {
        title: 'Óvalos abiertos de las palmas',
        instruction:
          'Trazá dos óvalos grandes bien separados a izquierda y derecha abajo para ubicar las dos manos levantadas en señal de susto.',
        tip: 'Dejá espacio libre alrededor de cada óvalo para abrir los cinco dedos como abanicos.',
        action: 'suave'
      },
      {
        title: 'Contorno facial y cejas altas',
        instruction:
          'Con lápiz 2B definí el contorno suave de las mejillas y el mentón, más las dos cejas arqueadas bien altas.',
        tip: 'Cuanto más arriba suben las cejas, mayor es la cara de sorpresa.',
        action: 'normal'
      },
      {
        title: 'Ojos abiertos con iris chicos',
        instruction:
          'Bocetá los bordes redondos de ambos ojos con sus pestañas y dibujá los iris bien chiquitos con dos puntitos de brillo adentro.',
        tip: 'Dejar mucho blanco alrededor del iris comunica asombro instantáneo.',
        action: 'normal'
      },
      {
        title: 'Boca sorprendida y gotita',
        instruction:
          'Dibujá la naricita puntito, la boca abierta con banda de dientes arriba y lengua curva abajo, y una gotita cómica en la mejilla derecha.',
        tip: 'La gotita en forma de lágrima sobre la mejilla es un recurso súper clásico del cómic anime.',
        action: 'normal'
      },
      {
        title: 'Flequillo en puntas y coronilla',
        instruction:
          'Trazá el flequillo en puntas cayendo sobre la frente, el volumen superior de la coronilla y el mechoncito parado arriba.',
        tip: 'Dejá un poquito de espacio entre las puntas del flequillo y las cejas levantadas.',
        action: 'normal'
      },
      {
        title: 'Broches y 5 rayitas de impacto',
        instruction:
          'Detallá los dos broches cónicos con su borde ondeado y trazá cinco rayitas cortas de impacto arriba (2 a la izquierda y 3 a la derecha).',
        tip: 'Hacé las cinco rayitas rápidas y saliendo hacia afuera desde la cabeza para dar energía.',
        action: 'normal'
      },
      {
        title: 'Melena bob abierta por el susto',
        instruction:
          'Bajá los mechones laterales del bob abriendo apenitas las puntas hacia afuera para acompañar el sobresalto.',
        tip: 'Abrir un poco el pelo hacia los costados hace que hasta el peinado parezca sorprendido.',
        action: 'normal'
      },
      {
        title: 'Mano izquierda en abanico',
        instruction:
          'Sobre el óvalo izquierdo dibujá la palma abierta con los cinco dedos bien separados en forma de abanico.',
        tip: 'El pulgar queda apuntando hacia adentro, cerca del cuerpo.',
        action: 'normal'
      },
      {
        title: 'Mano derecha en abanico',
        instruction:
          'Dibujá la mano derecha simétrica con sus cinco dedos bien abiertos en abanico.',
        tip: 'Separá bien cada dedito para reforzar el gesto cómico de "¡qué susto!".',
        action: 'normal'
      },
      {
        title: 'Cuello blanco, medallón y cintas',
        instruction:
          'Bocetá el cuello, el cuello blanco redondeado, el broche circular (medallón) al centro y dos cintitas cortas colgando abajo.',
        tip: 'Fijate que en esta lección no lleva moño con lazadas, sino un medallón redondo con dos cintitas.',
        action: 'normal'
      },
      {
        title: 'Uniforme, botones y puños',
        instruction:
          'Completá el boceto a lápiz con los hombros del uniforme, los tirantes con dos botoncitos y los puños bordados en las muñecas.',
        tip: 'Revisá que los diez dedos y las cinco rayitas de impacto estén bien prolijos antes de entintar.',
        action: 'normal'
      },
      {
        title: 'Tinta en cejas y ojos abiertos',
        instruction:
          'Con microfibra negra repasá firme las cejas altas, el contorno bien redondo de ambos ojos, las pestañas y los iris chiquitos.',
        tip: 'Mantené el blanco del ojo súper limpio alrededor de cada iris.',
        action: 'firme'
      },
      {
        title: 'Tinta en rostro, boca y gotita',
        instruction:
          'Entintá el contorno del mentón, la naricita, la boca abierta con dientes y lengua, el rubor suave y la gotita en la mejilla derecha.',
        tip: 'Usá un trazo fino y delicado para la gotita para que se vea transparente.',
        action: 'firme'
      },
      {
        title: 'Tinta en flequillo y 5 rayitas',
        instruction:
          'Repasá el flequillo en puntas, la coronilla, el mechoncito superior y las cinco rayitas de impacto (2 a la izquierda y 3 a la derecha).',
        tip: 'Trazá cada rayita de impacto de un solo golpe rápido y seguro.',
        action: 'firme'
      },
      {
        title: 'Tinta en broches y melena bob',
        instruction:
          'Pasá a tinta negra ambos broches cónicos con borde ondeado y toda la melena bob abriéndose hacia los costados.',
        tip: 'Dejá las puntas inferiores del cabello bien finitas y dinámicas.',
        action: 'firme'
      },
      {
        title: 'Tinta en ambas manos abiertas',
        instruction:
          'Entintá con líneas prolijas todos los dedos abiertos en abanico y las palmas de ambas manos.',
        tip: 'Redondeá con cuidado cada yema de los dedos para que las manos se vean tiernas.',
        action: 'firme'
      },
      {
        title: 'Tinta en cuello, medallón y cintas',
        instruction:
          'Repasá el cuello blanco redondeado, los círculos concéntricos del medallón central y las dos cintitas cortas.',
        tip: 'Hacé bien redondito el broche del centro para que brille cuando lo pintes de dorado.',
        action: 'firme'
      },
      {
        title: 'Tinta en uniforme y botones',
        instruction:
          'Entintá los hombros del uniforme, los tirantes con sus dos botoncitos y los puños decorados junto a las muñecas.',
        tip: 'Mantené rectas y paralelas las líneas del ribete del pecho.',
        action: 'firme'
      },
      {
        title: 'Sombra mentón y goma limpia',
        instruction:
          'Rellená la sombrita negra debajo del mentón y, cuando la tinta esté bien seca, borrá todas las guías celestes.',
        tip: '¡Mirá qué fuerza cómica tiene el dibujo una vez limpio!',
        action: 'goma'
      },
      {
        title: 'Piel en rostro, manos y boca',
        instruction:
          'Pintá el rostro, el cuello y ambas manos en piel durazno suave, sumá rubor leve y coloreá la boca en borravino oscuro con lengua rosada y dientes blancos.',
        tip: 'Dejar la gotita sin pintar de piel permite que después brille bien celeste.',
        action: 'color'
      },
      {
        title: 'Ojos esmeralda y gotita celeste',
        instruction:
          'Coloreá los iris chiquitos en verde esmeralda dejando sus brillos blancos y pintá la gotita en celeste clarito con un punto blanco.',
        tip: 'Ese puntito blanco dentro de la gotita celeste la hace lucir como cristal.',
        action: 'color'
      },
      {
        title: 'Base rosa pastel del cabello',
        instruction:
          'Aplicá una base pareja de rosa pastel sobre todo el cabello bob, flequillo y coronilla.',
        tip: 'Cuidá los bordes alrededor de las cejas y los broches.',
        action: 'color'
      },
      {
        title: 'Sombras y brillos del cabello',
        instruction:
          'Sumá sombras en rosa más oscuro detrás del cuello y en los mechones internos, y destacá la banda clara de brillo en la coronilla.',
        tip: 'Las sombras oscuras detrás del cuello hacen que la cabeza sobresalga del fondo.',
        action: 'color'
      },
      {
        title: 'Broches, medallón y cintas rojas',
        instruction:
          'Pintá los dos broches en negro con borde dorado, el medallón circular en amarillo dorado, las dos cintitas cortas en rojo vibrante y una sombrita suave en el cuello blanco.',
        tip: 'El rojo de las cintas y el dorado del medallón resaltan muchísimo sobre el cuello blanco.',
        action: 'color'
      },
      {
        title: 'Uniforme oscuro y puños dorados',
        instruction:
          'Completá pintando el uniforme en negro grafito y resaltá en amarillo dorado los ribetes del pecho, ambos botones y los puños bordados.',
        tip: '¡Brillante, Oli! Tenés una cara de sorpresa digna de tu propia historieta manga.',
        action: 'color'
      }
    ],
    strokes: []
  },
  A2D_LESSON,
  A2E_LESSON,
  A2F_LESSON,
  A2G_LESSON,
  A2H_LESSON,
  A2I_LESSON,
  A2J_LESSON,
  A2K_LESSON,
  A2L_LESSON,
  A2M_LESSON
];
