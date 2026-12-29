import type { DrawingLesson } from '../types';
import { P1G_LESSON } from './princess/p1gPrincesaLuna';
import { P1H_LESSON } from './princess/p1hPrincesaBailarina';
import { P1I_LESSON } from './princess/p1iPrincesaArcoiris';
import { P1J_LESSON } from './princess/p1jPrincesaFlores';
import { P1K_LESSON } from './princess/p1kPrincesaSol';
import { P1L_LESSON } from './princess/p1lPrincesaLectura';
import { P1M_LESSON } from './princess/p1mPrincesaConejito';
import { P1N_LESSON } from './princess/p1nPrincesaTe';
import { P1O_LESSON } from './princess/p1oPrincesaSonadora';

function cuentoSteps(slug: string): { coverImage: string; stepImages: string[] } {
  const base = `./images/dibujo/cuentos/${slug}`;
  return {
    coverImage: `${base}-paso-30.webp`,
    stepImages: Array.from({ length: 30 }, (_, i) => `${base}-paso-${i + 1}.webp`)
  };
}

export const PRINCESS_STORYBOOK_LESSONS: DrawingLesson[] = [
  {
    id: 'cuentos-princesa-estrellas',
    code: 'P1a',
    levelId: 'nivel-cuentos',
    order: 1,
    title: 'Princesita de las Estrellas',
    subtitle: 'Tiara dorada, coletas con moñitos, vestido lila y varita mágica',
    emoji: '👑',
    category: 'princesas',
    difficulty: 'Base',
    durationMinutes: 25,
    materials: ['Lápiz suave (HB)', 'Lápiz o fibra marrón', 'Lápices pastel o acuarela', 'Goma'],
    ...cuentoSteps('princesa-estrellas'),
    steps: [
      {
        title: 'Círculo de la cabeza',
        instruction:
          'Con lápiz muy suave trazá un círculo grande y redondito en la mitad superior de la hoja para la cabeza estilo chibi.',
        tip: 'No aprietes el lápiz: estas guías celestes se borran facilísimo al final.',
        action: 'suave'
      },
      {
        title: 'Cruz facial y coronita arriba',
        instruction:
          'Dibujá la cruz curva dentro del círculo para ubicar la carita y marcá la silueta chiquita de la coronita justo arriba.',
        tip: 'Incliná apenitas la línea vertical para darle un gesto dulce y vivaz.',
        action: 'suave'
      },
      {
        title: 'Óvalos de coletas y orejita',
        instruction:
          'Sumá dos óvalos chiquitos cayendo abajo a los costados de la cabeza para las coletas bajas y la curvita de la oreja derecha.',
        tip: 'Ubicalas bien bajas, cerca del nivel del mentón.',
        action: 'suave'
      },
      {
        title: 'Cuello y corpiño guía',
        instruction:
          'Trazá el cuellito corto y un bloque pequeño abajo para marcar el corpiño del vestido de princesa.',
        tip: 'En estilo chibi el torso es chiquito en comparación con la cabeza.',
        action: 'suave'
      },
      {
        title: 'Falda acampanada guía',
        instruction:
          'Abrí dos líneas en diagonal desde la cintura y unilas abajo con una curva amplia formando la campana de la falda.',
        tip: 'Hacé la pollera bien ancha para que después entren todas las capas de volados.',
        action: 'suave'
      },
      {
        title: 'Brazos, manos y varita',
        instruction:
          'Completá las guías con el bracito izquierdo levantado sosteniendo la línea diagonal de la varita y el bracito derecho abierto hacia afuera.',
        tip: 'Fijate que la varita apunte en diagonal hacia arriba a la izquierda.',
        action: 'suave'
      },
      {
        title: 'Contorno de mejillas y oreja',
        instruction:
          'Ahora con lápiz normal bocetá la curva redondita de las mejillas, el mentón tierno y el contorno de la orejita derecha.',
        tip: 'Suavizá bien la línea de la mandíbula para una carita de cuento.',
        action: 'normal'
      },
      {
        title: 'Flequillo suave en mechones',
        instruction:
          'Dibujá el flequillo liviano cayendo sobre la frente con mechoncitos curvos y puntitas delicadas.',
        tip: 'Dejá pequeños espacios entre los mechones para que se vea aireado.',
        action: 'normal'
      },
      {
        title: 'Volumen superior del cabello',
        instruction:
          'Trazá la coronilla redondeada por fuera del círculo guía y los mechones laterales que enmarcan las mejillas.',
        tip: 'Darle un poquito de aire por arriba del círculo hace que el pelo parezca esponjoso.',
        action: 'normal'
      },
      {
        title: 'Contorno base de la tiara',
        instruction:
          'Bocetá el arco de la tiara real apoyada arriba de la cabeza siguiendo la curva de la coronilla.',
        tip: 'Mantené las curvas simétricas a ambos lados del centro.',
        action: 'normal'
      },
      {
        title: 'Coletas esponjosas a los lados',
        instruction:
          'Dibujá ambas coletas bajas con mechones suaves y puntitas curvándose alegres hacia afuera.',
        tip: 'Hacé la coleta derecha un poquito más visible y suelta.',
        action: 'normal'
      },
      {
        title: 'Corpiño y manguitas globo',
        instruction:
          'Bocetá las manguitas globo bien mullidas en los hombros y la forma ajustada del corpiño hasta la cintura.',
        tip: 'Unas rayitas cortas en el borde de cada manga sugieren el elástico fruncido.',
        action: 'normal'
      },
      {
        title: 'Bracitos y manitos',
        instruction:
          'Dibujá la manito izquierda cerrada para sostener la varita y el bracito derecho extendido con su mano abierta.',
        tip: 'Hacé los deditos cortitos y redondeados, bien delicados.',
        action: 'normal'
      },
      {
        title: 'Varita mágica con estrella',
        instruction:
          'Trazá el palito fino de la varita cruzando por su manito izquierda y coronala con una estrella gordita de cinco puntas.',
        tip: 'Redondeá apenitas las puntas de la estrella para que combine con el estilo tierno.',
        action: 'normal'
      },
      {
        title: 'Vuelo amplio de la falda',
        instruction:
          'Bocetá los costados amplios de la pollera cayendo desde la cintura y un pliegue suave hacia abajo.',
        tip: 'Revisá que los dos lados del vestido queden equilibrados.',
        action: 'normal'
      },
      {
        title: 'Ondas del ruedo de la pollera',
        instruction:
          'Cerrá el boceto a lápiz trazando las ondas suaves y continuas en el borde inferior del vestido.',
        tip: 'Ya tenés lista toda la silueta: ahora llega la magia del delineado marrón.',
        action: 'normal'
      },
      {
        title: 'Ojitos brillantes con pestañas',
        instruction:
          'Con lápiz o fibra marrón trazá los dos ojitos grandes bien expresivos, con pestañas curvas y dos brillitos blancos en cada iris.',
        tip: 'Dejar esos circulitos blancos sin rellenar le da toda la chispa de cuento.',
        action: 'firme'
      },
      {
        title: 'Cejas, sonrisa feliz y contorno',
        instruction:
          'Delineá las cejas finitas, la naricita diminuta, la sonrisa abierta feliz, las rayitas de rubor y el contorno limpio de las mejillas.',
        tip: 'Curvá las comisuras hacia arriba para una sonrisa radiante.',
        action: 'firme'
      },
      {
        title: 'Tiara real con rulitos',
        instruction:
          'Repasá la tiara con trazo firme marrón sumando sus rulitos delicados, perlas pequeñas y la estrellita central arriba.',
        tip: 'Trazá los rulitos despacio para que queden finitos y parejos.',
        action: 'firme'
      },
      {
        title: 'Cabello y moñitos en coletas',
        instruction:
          'Delineá todo el cabello, el flequillo en puntitas, las coletas esponjosas y los dos moñitos que sujetan cada coleta.',
        tip: 'Alivianá el lápiz al terminar cada mechón para lograr puntas finitas.',
        action: 'firme'
      },
      {
        title: 'Corpiño, puntillas y bracitos',
        instruction:
          'Repasá el cuello con puntilla ondeada, las manguitas globo con sus voladitos, el corpiño y ambos bracitos con sus manitos.',
        tip: 'Dibujá las puntillas como mini ondas pegaditas unas a otras.',
        action: 'firme'
      },
      {
        title: 'Moño grande en la cintura',
        instruction:
          'Delineá el moño grande en el centro de la cintura con sus dos lazadas amplias y las cintas cayendo sobre la pollera.',
        tip: 'Agregá dos pliegues cortitos desde el nudo central para darle volumen.',
        action: 'firme'
      },
      {
        title: 'Capas de volados del vestido',
        instruction:
          'Trazá todas las capas superpuestas de volados, el sobrefaldón ondeado y las puntillas finas en el ruedo del vestido.',
        tip: 'Seguí siempre la curva general de la campana para que los volados se vean naturales.',
        action: 'firme'
      },
      {
        title: 'Varita, estrellitas y goma',
        instruction:
          'Delineá la varita mágica con su estrella, sumá los destellos de cuatro puntas flotando alrededor y borrá todas las guías celestes.',
        tip: 'Usá la goma con suavidad para que el trazo marrón quede impecable.',
        action: 'goma'
      },
      {
        title: 'Piel cálida, brazos y rubor',
        instruction:
          'Pintá suave la piel de la carita, el cuello, la oreja y ambos brazos en durazno clarito, y sumá un rubor rosado tierno en las mejillas.',
        tip: 'Aplicá el color en capas muy livianas, como acuarela de libro de cuentos.',
        action: 'color'
      },
      {
        title: 'Ojos castaños y sonrisita',
        instruction:
          'Coloreá ambos ojos en castaño caramelo (más oscuro arriba y miel cálido abajo, respetando los brillos blancos) y la boquita en coral suave.',
        tip: 'Ese degradado oscuro arriba y luminoso abajo hace que la mirada brille.',
        action: 'color'
      },
      {
        title: 'Cabello durazno pastel',
        instruction:
          'Pintá el cabello y ambas coletas en durazno pastel cálido, dejando franjas más claritas en la coronilla como reflejo de luz.',
        tip: 'Seguí la dirección de cada mechón para que el pelo se vea sedoso.',
        action: 'color'
      },
      {
        title: 'Tiara dorada, moñitos y varita',
        instruction:
          'Iluminá la tiara real y la varita estrella con amarillo dorado brillante, y pintá los dos moñitos de las coletas en rosa pastel.',
        tip: 'Dejá un toquecito claro en el centro de la estrella para que parezca brillar.',
        action: 'color'
      },
      {
        title: 'Corpiño lila y moño de cintura',
        instruction:
          'Coloreá las manguitas globo y el corpiño en lila lavanda pastel dejando blanca la puntilla del cuello, y pintá el gran moño central en rosa pastel.',
        tip: 'Sombreá apenitas debajo del nudo del moño para despegarlo del vestido.',
        action: 'color'
      },
      {
        title: 'Falda en capas y destellos',
        instruction:
          'Completá la pollera combinando lila arriba y rosa pastel abajo con puntillas blancas, pintá las estrellitas en dorado y sumá el halo tibio alrededor.',
        tip: '¡Hermoso, Oli! Tu princesita de las estrellas parece salida de un cuento ilustrado.',
        action: 'color'
      }
    ],
    strokes: []
  },
  {
    id: 'cuentos-gatito-corona',
    code: 'P1b',
    levelId: 'nivel-cuentos',
    order: 2,
    title: 'Gatito con Corona Real',
    subtitle: 'Michi esponjoso en almohadón rosa con corona dorada y moño de seda',
    emoji: '🐱',
    category: 'princesas',
    difficulty: 'Base',
    durationMinutes: 24,
    materials: ['Lápiz suave (HB)', 'Lápiz o fibra marrón', 'Lápices pastel (lila, rosa, dorado)', 'Goma'],
    ...cuentoSteps('gatito-corona'),
    steps: [
      {
        title: 'Círculo de la cabecita',
        instruction:
          'Con lápiz muy suave trazá un círculo bien redondito arriba del centro para la cabeza del gatito.',
        tip: 'Hacé el círculo liviano para poder ajustarlo con pelitos más adelante.',
        action: 'suave'
      },
      {
        title: 'Cruz facial inclinada',
        instruction:
          'Marcá una cruz suave apenas inclinada hacia la izquierda dentro del círculo para ubicar ojos y hocico.',
        tip: 'Inclinar un poquito la cruz le da esa expresión curiosa y súper tierna.',
        action: 'suave'
      },
      {
        title: 'Orejas y coronita arriba',
        instruction:
          'Dibujá dos triángulos a los costados de la cabeza para las orejas y un trapecio pequeño arriba para ubicar la coronita.',
        tip: 'Dejá la coronita apenitas ladeada siguiendo la inclinación de la cabecita.',
        action: 'suave'
      },
      {
        title: 'Óvalo del cuerpo sentado',
        instruction:
          'Debajo de la cabeza trazá un óvalo suave y mullido que marque el cuerpo sentadito del michi.',
        tip: 'Hacelo un poco más angosto arriba y más gordito abajo.',
        action: 'suave'
      },
      {
        title: 'Curva de la cola levantada',
        instruction:
          'Sacá desde la derecha del cuerpito una línea curva en forma de S hacia arriba para guiar la cola alegre.',
        tip: 'Que la punta de la cola se curve suavecito hacia afuera.',
        action: 'suave'
      },
      {
        title: 'Óvalo del almohadón real',
        instruction:
          'Trazá un óvalo ancho y acostado debajo del cuerpo para definir el gran almohadón donde se sienta el gatito.',
        tip: 'Hacé el almohadón bien amplio para que sobresalga cómodo a ambos lados.',
        action: 'suave'
      },
      {
        title: 'Mejillas esponjosas y carita',
        instruction:
          'Con lápiz normal bocetá los mechoncitos cortos de pelito en ambas mejillas y el contorno suave de la carita.',
        tip: 'Dos o tres puntitas cortas por lado alcanzan para que parezca bien mullido.',
        action: 'normal'
      },
      {
        title: 'Orejas puntiagudas del gatito',
        instruction:
          'Dibujá las dos orejitas triangulares con puntas suaves y la parte superior peludita de la cabeza entre ellas.',
        tip: 'Curvá apenitas los bordes externos de cada oreja para más dulzura.',
        action: 'normal'
      },
      {
        title: 'Contorno base de la coronita',
        instruction:
          'Bocetá la silueta de la corona real con sus puntitas coronadas por bolitas apoyada entre las orejas.',
        tip: 'Hacé la punta del medio un poquito más alta que las laterales.',
        action: 'normal'
      },
      {
        title: 'Gran moño de seda en el cuello',
        instruction:
          'Dibujá el moño grande en el cuello con su nudo central, dos lazadas amplias y dos cintas cortas cayendo sobre el pecho.',
        tip: 'Hacer el moño bien generoso le da todo el aire elegante de palacio.',
        action: 'normal'
      },
      {
        title: 'Pecho y patitas delanteras',
        instruction:
          'Bocetá el pecho esponjoso debajo del moño y las dos patitas delanteras juntitas con deditos redondos apoyados abajo.',
        tip: 'Fijate que las dos patitas terminen a la misma altura sobre el almohadón.',
        action: 'normal'
      },
      {
        title: 'Lomo curvo y patita trasera',
        instruction:
          'Trazá la espalda curva hacia la derecha, el costado mullido y la patita trasera asomando acurrucada.',
        tip: 'Sumá un par de mechoncitos cortitos cerca de la cadera.',
        action: 'normal'
      },
      {
        title: 'Cola esponjosa levantada',
        instruction:
          'Envolvé la guía de la cola con un contorno grueso, suave y con pelitos en la base para que se vea súper esponjosa.',
        tip: 'Hacé la punta de la cola bien redondeada y liviana.',
        action: 'normal'
      },
      {
        title: 'Almohadón real mullido',
        instruction:
          'Completá el boceto trazando el contorno acolchado del almohadón con sus pliegues suaves donde se hunden las patitas.',
        tip: 'Esas arruguitas alrededor de las patitas hacen que parezca realmente blandito.',
        action: 'normal'
      },
      {
        title: 'Ojitos grandes y brillantes',
        instruction:
          'Con lápiz o fibra marrón delineá los dos ojos enormes y redondos con pestañas cortitas y dos brillos blancos en cada uno.',
        tip: 'Acompañá la inclinación de la cabeza para que el ojo derecho quede apenas más abajo.',
        action: 'firme'
      },
      {
        title: 'Naricita, sonrisa y bigotes',
        instruction:
          'Trazá la naricita triangular pequeña, la boquita feliz en forma de ":3" con lengüita y tres bigotes finitos de cada lado.',
        tip: 'Dibujá los bigotes con un trazo liviano y veloz de adentro hacia afuera.',
        action: 'firme'
      },
      {
        title: 'Cabeza peludita y orejas',
        instruction:
          'Repasá toda la cabecita con pelitos cortos en la frente y las mejillas, y definí el interior esponjoso de ambas orejas.',
        tip: 'Dejá los trazos del pelito cortitos y delicados para no recargar la cara.',
        action: 'firme'
      },
      {
        title: 'Corona real con perlitas',
        instruction:
          'Delineá la corona de cinco puntas con sus perlitas en lo alto, el rombo central y los rulitos ornamentales.',
        tip: 'Hacé los detalles interiores con la punta bien afilada.',
        action: 'firme'
      },
      {
        title: 'Moño de seda con cintas',
        instruction:
          'Repasá firme el moño de seda del cuello, agregando los pliegues internos en cada lazada y el borde de las cintas.',
        tip: 'Las líneas de pliegue salen todas desde el nudo del centro.',
        action: 'firme'
      },
      {
        title: 'Pecho y patitas delanteras',
        instruction:
          'Delineá los mechones suaves del pecho y las dos patitas delanteras con las marcas chiquitas de sus dedos.',
        tip: 'Mantené las patitas bien redonditas donde tocan el almohadón.',
        action: 'firme'
      },
      {
        title: 'Cuerpo, patita trasera y cola',
        instruction:
          'Repasá el lomo, la patita trasera doblada y toda la cola mullida levantada a la derecha.',
        tip: 'Seguí el trazo continuo en la cola para que luzca elegante y suave.',
        action: 'firme'
      },
      {
        title: 'Almohadón real con costuras',
        instruction:
          'Delineá el contorno del almohadón real, la costura que recorre el borde y las líneas finas de pliegues.',
        tip: 'Dejá pequeños cortes en las arruguitas para que se vea liviano.',
        action: 'firme'
      },
      {
        title: 'Tres borlas del almohadón',
        instruction:
          'Agregá las tres borlas mullidas colgando en la punta izquierda, el frente central y la punta derecha del almohadón.',
        tip: 'Cada borla lleva un nudito redondo arriba y flequitos sueltos abajo.',
        action: 'firme'
      },
      {
        title: 'Florcita, pétalos, brillos y goma',
        instruction:
          'Delineá la florcita de cinco pétalos a la izquierda, los pétalos sueltos y las estrellitas flotantes, y borrá todas las guías celestes.',
        tip: 'Limpiá bien las rayitas de la frente y el almohadón para preparar la acuarela.',
        action: 'goma'
      },
      {
        title: 'Manchitas lila del pelaje',
        instruction:
          'Pintá suave en lila lavanda pastel las manchitas atigradas de la frente, el borde de las orejas, el lomo y la cola, dejando blancos la carita y el pecho.',
        tip: 'Dejar el hocico y el pecho en blanco papel hace resaltar la dulzura del michi.',
        action: 'color'
      },
      {
        title: 'Ojos violeta, orejitas y rubor',
        instruction:
          'Coloreá los ojos en violeta perlado dejando blancos los brillos, y pintá en rosa suave el interior de las orejas, la naricita, la lengüita y el rubor.',
        tip: 'Difuminá el rubor en circulitos muy suaves debajo de cada ojo.',
        action: 'color'
      },
      {
        title: 'Corona y borlas doradas',
        instruction:
          'Pintá la corona real y las tres borlas del almohadón en amarillo dorado luminoso con una sombrita ocre suave.',
        tip: 'Dejá pequeñas luces claritas en las perlitas de la corona.',
        action: 'color'
      },
      {
        title: 'Moño de seda rosa pastel',
        instruction:
          'Coloreá el moño del cuello en rosa pastel satinado, oscureciendo apenas cerca del nudo y debajo de las lazadas.',
        tip: 'Dejar el centro de cada lazada más clarito crea brillo de seda.',
        action: 'color'
      },
      {
        title: 'Almohadón real rosa pastel',
        instruction:
          'Pintá todo el almohadón en rosa pastel con sombras rosadas más profundas en el borde inferior y debajo de las patitas.',
        tip: 'La sombra justo bajo el cuerpo apoya al gatito de verdad sobre el almohadón.',
        action: 'color'
      },
      {
        title: 'Florcita, pétalos y halo mágico',
        instruction:
          'Pintá la florcita y los pétalos en rosa tierno, las estrellitas en dorado y sumá un halo cálido de acuarela alrededor de tu michi real.',
        tip: '¡Un gatito digno de palacio, Oli! Te quedó súper tierno y luminoso.',
        action: 'color'
      }
    ],
    strokes: []
  },
  {
    id: 'cuentos-castillo-nubes',
    code: 'P1c',
    levelId: 'nivel-cuentos',
    order: 3,
    title: 'Castillo de Nubes y Luna',
    subtitle: 'Torres encantadas en las nubes, vitrales y luna creciente soñadora',
    emoji: '🏰',
    category: 'princesas',
    difficulty: 'Base',
    durationMinutes: 26,
    materials: ['Lápiz suave (HB)', 'Lápiz o fibra marrón', 'Lápices pastel o acuarela', 'Goma'],
    ...cuentoSteps('castillo-nubes'),
    steps: [
      {
        title: 'Torre central más alta',
        instruction:
          'Con lápiz suave dibujá el rectángulo central alto y su techo triangular bien puntiagudo como corazón del castillo.',
        tip: 'Que esta torre sea la más alta le da la silueta mágica de palacio.',
        action: 'suave'
      },
      {
        title: 'Torres intermedias a los lados',
        instruction:
          'Sumá dos torres más finitas y medianas pegadas a izquierda y derecha de la torre central, cada una con su techito en triángulo.',
        tip: 'Hacé la izquierda un poquito más alta que la derecha para un toque de cuento.',
        action: 'suave'
      },
      {
        title: 'Torres exteriores izquierda y derecha',
        instruction:
          'Dibujá las dos torres exteriores simétricas a cada costado, con sus cuerpos cilíndricos y techos triangulares.',
        tip: 'Cuidá que las líneas verticales bajen bien derechitas.',
        action: 'suave'
      },
      {
        title: 'Muros centrales y puerta en arco',
        instruction:
          'Uní todas las torres con los muros del frente y trazá abajo en el medio el arco alto de la puerta real.',
        tip: 'Centrá bien la puerta justo debajo de la torre principal.',
        action: 'suave'
      },
      {
        title: 'Luna creciente arriba a la derecha',
        instruction:
          'Trazá un círculo suave arriba a la derecha y recortalo por dentro con otra curva para formar la luna creciente.',
        tip: 'Hacela gordita y amigable mirando hacia la torre central.',
        action: 'suave'
      },
      {
        title: 'Círculos guía de las nubes',
        instruction:
          'Envolvé toda la base del castillo con círculos y óvalos superpuestos de distintos tamaños para guiar las nubes.',
        tip: 'Alternar círculos grandes y medianos hace que las nubes queden bien mullidas.',
        action: 'suave'
      },
      {
        title: 'Torre central y su banderín',
        instruction:
          'Con lápiz normal bocetá la torre principal con su techo cónico, la pequeña lucarna, las almenas y el banderín flameando hacia la derecha.',
        tip: 'Curvá apenitas la base del techo para mostrar que la torre es redonda.',
        action: 'normal'
      },
      {
        title: 'Torres intermedias a los lados',
        instruction:
          'Bocetá las dos torres intermedias con sus techos puntiagudos, sus balconcitos y sus muros superiores.',
        tip: 'Mantené sus líneas limpias detrás de las almenas del frente.',
        action: 'normal'
      },
      {
        title: 'Torre exterior izquierda y banderín',
        instruction:
          'Dibujá la torre exterior izquierda con su techo cónico, el banderín ondeando hacia la derecha, el balcón con almenas y la pared.',
        tip: 'Todos los banderines flamean hacia el mismo lado porque sopla la misma brisa.',
        action: 'normal'
      },
      {
        title: 'Torre exterior derecha y banderín',
        instruction:
          'Bocetá la torre exterior derecha en espejo con su techo puntiagudo, su banderín al viento y su corona de almenas.',
        tip: 'Fijate que tenga la misma altura que la torre exterior izquierda.',
        action: 'normal'
      },
      {
        title: 'Muros con almenas cuadraditas',
        instruction:
          'Trazá los muros del frente y la fila prolija de almenas cuadraditas coronando el castillo.',
        tip: 'Dejá espacios parejos entre cada almena para que se vea ordenado.',
        action: 'normal'
      },
      {
        title: 'Gran arco de la puerta real',
        instruction:
          'Bocetá el marco doble en arco apuntado de la puerta central y las almenas sobre la entrada.',
        tip: 'Un doble borde alrededor del arco hace que el portón parezca de piedra tallada.',
        action: 'normal'
      },
      {
        title: 'Luna creciente en el cielo',
        instruction:
          'Definí con trazo limpio la curva exterior e interior de la luna creciente arriba a la derecha.',
        tip: 'Terminá ambas puntas de la luna bien redondeadas y suaves.',
        action: 'normal'
      },
      {
        title: 'Nubes algodonosas en la base',
        instruction:
          'Uní los círculos guía inferiores formando curvas amplias y suaves de nubes algodonosas que abrazan el castillo.',
        tip: 'Trazá solo el contorno exterior y algunas curvas internas para sugerir volumen.',
        action: 'normal'
      },
      {
        title: 'Torre central, estrellita y banderín',
        instruction:
          'Con lápiz o fibra marrón delineá la torre central, su vitral en arco, la estrellita en la punta del techo y el banderín.',
        tip: 'Agregá las finas rayitas de vitral dentro de la ventanita alta.',
        action: 'firme'
      },
      {
        title: 'Torres intermedias con detalles',
        instruction:
          'Repasá las dos torres intermedias con sus techos cónicos, almenas pequeñitas y algunos ladrillos sueltos.',
        tip: 'Dibujar solo unos pocos ladrillos sueltos queda mucho más delicado que llenar la pared.',
        action: 'firme'
      },
      {
        title: 'Torre exterior izquierda y banderín',
        instruction:
          'Delineá la torre izquierda completa con su techo, banderín, almenas, ventanitas estrechas y detalles de piedra.',
        tip: 'Cuidá que las aristas del techo lleguen bien nítidas hasta la punta.',
        action: 'firme'
      },
      {
        title: 'Torre exterior derecha y banderín',
        instruction:
          'Delineá la torre derecha completa con su techo cónico, banderín ondeando, almenas y pequeños ladrillos.',
        tip: 'Mantené el mismo grosor suave de línea marrón que en la torre izquierda.',
        action: 'firme'
      },
      {
        title: 'Muros, almenas y ladrillitos',
        instruction:
          'Repasá todos los muros centrales, las hileras de almenas cuadraditas y pequeños grupos de ladrillos sueltos.',
        tip: 'Dejá limpio el espacio de las tres ventanas grandes para el paso siguiente.',
        action: 'firme'
      },
      {
        title: 'Ventanas en arco y vitrales',
        instruction:
          'Delineá las tres grandes ventanas en arco apuntado del frente y trazá las líneas finitas en rombos de cada vitral.',
        tip: 'Hacé primero la cruz central del vitral y después las diagonales suaves.',
        action: 'firme'
      },
      {
        title: 'Puerta de madera con corazón',
        instruction:
          'Delineá el gran portón en arco con sus tablas verticales de madera, las bisagras a la izquierda, la manija y un corazoncito tallado arriba.',
        tip: 'Ese pequeño corazón en la puerta es el detalle más mágico del palacio.',
        action: 'firme'
      },
      {
        title: 'Nubes mullidas en la base',
        instruction:
          'Repasá todas las curvas suaves de las nubes algodonosas sosteniendo el castillo desde abajo.',
        tip: 'Usá un trazo continuo y liviano para que las nubes parezcan livianas en el cielo.',
        action: 'firme'
      },
      {
        title: 'Luna creciente con carita dormida',
        instruction:
          'Delineá la luna creciente y sumale su ojito cerrado soñador con pestañitas dormidas y una mini sonrisa tranquila.',
        tip: 'Una curvita suave hacia abajo alcanza para que la luna se vea plácidamente dormida.',
        action: 'firme'
      },
      {
        title: 'Estrellitas en el cielo y goma',
        instruction:
          'Dibujá las estrellitas de cuatro puntas y puntitos brillantes alrededor del castillo, y borrá todas las guías celestes.',
        tip: 'Alterná estrellitas grandes y chiquitas para llenar el cielo de magia.',
        action: 'goma'
      },
      {
        title: 'Paredes del castillo en crema',
        instruction:
          'Pintá todas las paredes y torres del castillo en crema marfil cálido, sombreando suave debajo de los techos y almenas.',
        tip: 'Un toque de rosa beige muy suave en las sombras le da textura de piedra de cuento.',
        action: 'color'
      },
      {
        title: 'Cinco techos en rosa y lila',
        instruction:
          'Coloreá los cinco techos cónicos mezclando rosa pastel y lila lavanda, más iluminados al centro y más profundos en el borde derecho.',
        tip: 'Dejar una franja clara bajando por cada cono crea sensación de volumen redondo.',
        action: 'color'
      },
      {
        title: 'Puerta de madera y vitrales',
        instruction:
          'Pintá la puerta en madera miel cálida con su corazoncito rosado, y rellená todos los vitrales con amarillo manteca y tonos pastel luminosos.',
        tip: 'El amarillo tibio en los vitrales hace parecer que hay luces encendidas adentro.',
        action: 'color'
      },
      {
        title: 'Luna dorada y tres banderines',
        instruction:
          'Iluminá la luna dormida, la estrellita de la torre central y los tres banderines flameando en amarillo dorado cálido.',
        tip: 'Agregá un puntito de rubor rosado muy suave en la mejilla de la luna.',
        action: 'color'
      },
      {
        title: 'Nubes en blanco, rosa y lavanda',
        instruction:
          'Coloreá las nubes de la base dejando el borde superior bien blanco y difuminando rosa algodón y lavanda suave en la parte inferior.',
        tip: 'Mezclá los tonos con trazos circulares livianos para lograr textura algodonosa.',
        action: 'color'
      },
      {
        title: 'Estrellitas y cielo pastel mágico',
        instruction:
          'Pintá las estrellitas del cielo en dorado y creá un resplandor suave de acuarela celeste, lavanda y durazno detrás del castillo.',
        tip: '¡Un verdadero castillo flotando entre las nubes, Oli! Te quedó soñado.',
        action: 'color'
      }
    ],
    strokes: []
  },
  {
    id: 'cuentos-hada-flores',
    code: 'P1d',
    levelId: 'nivel-cuentos',
    order: 4,
    title: 'Hada de las Flores',
    subtitle: 'Alitas de mariposa tornasoladas, corona floral y vestido de pétalos',
    emoji: '🦋',
    category: 'princesas',
    difficulty: 'Intermedio',
    durationMinutes: 28,
    materials: ['Lápiz suave (HB)', 'Lápiz o fibra marrón', 'Lápices pastel (menta, lila, rosa)', 'Goma'],
    ...cuentoSteps('hada-flores'),
    steps: [
      {
        title: 'Círculo de la cabeza',
        instruction:
          'Con lápiz muy suave trazá el círculo grande de la cabeza un poquito por encima del centro de la hoja.',
        tip: 'Hacelo livianito para que después puedas dibujar la corona de flores encima.',
        action: 'suave'
      },
      {
        title: 'Cruz facial, orejita y arco guía',
        instruction:
          'Marcá la cruz curva mirando apenitas hacia la izquierda, el arco superior donde apoyará la corona floral y la orejita derecha.',
        tip: 'El arco superior te ayuda a ubicar todas las florcitas parejas.',
        action: 'suave'
      },
      {
        title: 'Alas de mariposa atrás',
        instruction:
          'Trazá atrás de la espalda la silueta grande del ala derecha de mariposa (arriba ancha y abajo más chica) y la puntita del ala izquierda.',
        tip: 'Las alas de mariposa siempre tienen el lóbulo superior más grande que el inferior.',
        action: 'suave'
      },
      {
        title: 'Torso y manitos juntas al frente',
        instruction:
          'Sumá el torso pequeño girado suavemente hacia la izquierda y ambos bracitos con las manitos ahuecadas juntas delante del pecho.',
        tip: 'Dejá un espacio libre arriba de las palmas para la flor mágica.',
        action: 'suave'
      },
      {
        title: 'Pollera acampanada guía',
        instruction:
          'Dibujá la campana amplia del vestido cayendo desde la cintura hacia los costados.',
        tip: 'Hacela bien abierta para que después se llene de pétalos superpuestos.',
        action: 'suave'
      },
      {
        title: 'Rodillas arrodilladas abajo',
        instruction:
          'Cerrá las guías trazando las dos rodillas redondeadas y las piernas arrodilladas cómodamente debajo del vestido.',
        tip: 'Apoyar bien ambas rodillas le da una postura serena y equilibrada.',
        action: 'suave'
      },
      {
        title: 'Contorno de la carita y oreja',
        instruction:
          'Con lápiz normal bocetá la curva dulce de las mejillas, el mentón tierno y el contorno de la orejita derecha.',
        tip: 'Mantené la mejilla izquierda bien redondita porque la cabeza gira apenas hacia ese lado.',
        action: 'normal'
      },
      {
        title: 'Flequillo liviano sobre la frente',
        instruction:
          'Dibujá el flequillo suave en mechoncitos ondulados cayendo sobre la frente.',
        tip: 'Hacé puntitas livianas que se abran un poco al centro.',
        action: 'normal'
      },
      {
        title: 'Melena ondulada en las puntas',
        instruction:
          'Trazá la coronilla redondeada y la melena cortita que termina en ondas y rulitos alegres a los lados del cuello.',
        tip: 'Curvá las puntas hacia adentro y hacia afuera para que el pelo se vea esponjoso.',
        action: 'normal'
      },
      {
        title: 'Contorno de las alas de mariposa',
        instruction:
          'Bocetá los bordes ondulados y gráciles del ala izquierda detrás del pelo y de la gran ala doble derecha.',
        tip: 'Hacé las curvas largas y fluidas en un solo movimiento.',
        action: 'normal'
      },
      {
        title: 'Breteles con voladitos y corpiño',
        instruction:
          'Dibujá los breteles con voladitos en ambos hombros y el contorno ajustado del corpiño del vestido.',
        tip: 'Los voladitos sobre los hombros parecen pétalos chiquitos.',
        action: 'normal'
      },
      {
        title: 'Bracitos y manitos ahuecadas',
        instruction:
          'Bocetá ambos bracitos y las dos manitos abiertas con delicadeza sosteniendo el aire frente al pecho.',
        tip: 'Curvá suavemente los deditos hacia arriba como formando un cuenco.',
        action: 'normal'
      },
      {
        title: 'Pollera de pétalos en capas',
        instruction:
          'Trazá los grandes pétalos superpuestos y ondulados que caen formando la pollera del vestido de hada.',
        tip: 'Variar el largo de cada pétalo hace que la pollera parezca una flor abierta.',
        action: 'normal'
      },
      {
        title: 'Rodillas arrodilladas en la base',
        instruction:
          'Completá el boceto a lápiz definiendo las curvas suaves de ambas rodillas arrodilladas asomando bajo el vestido.',
        tip: '¡Silueta completa! Ahora sumamos la carita, la corona y las flores en trazo marrón.',
        action: 'normal'
      },
      {
        title: 'Ojitos castaños brillantes',
        instruction:
          'Con lápiz o fibra marrón trazá los dos ojos grandes y dulces con pestañas suaves y dos brillitos blancos bien nítidos en cada uno.',
        tip: 'Hacé que miren con ternura apenas hacia abajo, hacia la flor de sus manos.',
        action: 'firme'
      },
      {
        title: 'Cejas, sonrisa dulce y rostro',
        instruction:
          'Delineá las cejas finitas, la naricita mínima, la sonrisa cerrada tierna y el contorno limpio de las mejillas y la oreja.',
        tip: 'Una sonrisita cortita y suave transmite toda la paz del hada.',
        action: 'firme'
      },
      {
        title: 'Corona de flores y hojitas',
        instruction:
          'Dibujá toda la corona de flores rodeando la cabeza, alternando florcitas de cinco pétalos con centro redondo y hojitas puntiagudas.',
        tip: 'Ubicá primero las flores más grandes y rellená los huecos con hojitas.',
        action: 'firme'
      },
      {
        title: 'Cabello ondulado completo',
        instruction:
          'Repasá todo el cabello ondulado, el flequillo y los mechoncitos sueltos que nacen debajo de la corona floral.',
        tip: 'Dejá que algunos mechones se superpongan apenitas sobre las hojas.',
        action: 'firme'
      },
      {
        title: 'Flor mágica y manitos ahuecadas',
        instruction:
          'Delineá la flor mágica de pétalos abiertos flotando justo sobre sus manos y repasá con prolijidad ambas manitos y bracitos.',
        tip: 'Dibujá la flor con trazos delicados para que parezca liviana y luminosa.',
        action: 'firme'
      },
      {
        title: 'Corpiño, breteles y lazos',
        instruction:
          'Repasá el corpiño, los breteles con volados, el moñito pequeño del frente y el lazo de cinta en la cadera derecha.',
        tip: 'Marcá dos rayitas suaves en la cintura para sugerir el frunce de la tela.',
        action: 'firme'
      },
      {
        title: 'Pollera de pétalos ondulados',
        instruction:
          'Delineá todas las capas dobles de pétalos y el ruedo ondulado de la pollera con sus pliegues delicados.',
        tip: 'Superponer una segunda capa de pétalos abajo le da muchísimo volumen.',
        action: 'firme'
      },
      {
        title: 'Alas de mariposa con venitas',
        instruction:
          'Repasá el contorno ondulado de ambas alas y trazá adentro venitas curvas muy finas para que parezcan translúcidas.',
        tip: 'No aprietes el lápiz en las venitas: cuanto más finas, más reales se ven.',
        action: 'firme'
      },
      {
        title: 'Rodillas arrodilladas abajo',
        instruction:
          'Delineá limpiamente las dos rodillas y piernas arrodilladas que descansan debajo de los pétalos.',
        tip: 'Mantené las curvas suaves y continuas.',
        action: 'firme'
      },
      {
        title: 'Pétalos, destellos y goma',
        instruction:
          'Sumá los pétalos sueltos y las estrellitas de cuatro puntas flotando a los lados, y borrá con cuidado todas las guías celestes.',
        tip: 'Borrá despacito entre las flores de la corona para no manchar el papel.',
        action: 'goma'
      },
      {
        title: 'Piel, ojos castaños y rodillas',
        instruction:
          'Pintá suave en durazno clarito el rostro, los brazos, las manos y las rodillas, sumá rubor rosado y coloreá los ojos en castaño cálido brillante.',
        tip: 'Respetá siempre los dos brillos blancos en cada ojo.',
        action: 'color'
      },
      {
        title: 'Cabello durazno pastel',
        instruction:
          'Coloreá toda la melena ondulada en durazno pastel cálido, dejando reflejos más claritos sobre las ondas y sombras coral suaves en las puntas.',
        tip: 'Acompañá el movimiento curvo de cada rulo con el lápiz.',
        action: 'color'
      },
      {
        title: 'Corona de flores y hojitas menta',
        instruction:
          'Pintá las florcitas de la corona combinando rosa pastel, amarillo manteca, crema y lila, y las hojitas en verde menta suave.',
        tip: 'Intercalar colores claritos hace que la corona parezca un jardín en miniatura.',
        action: 'color'
      },
      {
        title: 'Vestido de pétalos menta, lila y rosa',
        instruction:
          'Coloreá el corpiño y los pétalos superiores en verde menta pastel, y fundí las capas inferiores en lila lavanda y rosa tierno.',
        tip: 'Dejá bordes muy claritos en las puntas de los pétalos para que se vean etéreos.',
        action: 'color'
      },
      {
        title: 'Alas de mariposa tornasoladas',
        instruction:
          'Pintá ambas alas de mariposa con veladuras suaves de celeste, menta, lavanda y rosa pastel, dejando amplias luces blancas.',
        tip: 'Mezclar esos cuatro tonos bien claritos logra el brillo tornasolado.',
        action: 'color'
      },
      {
        title: 'Flor mágica, pétalos y brillos',
        instruction:
          'Iluminá la flor mágica de sus manos con amarillo crema y un resplandor dorado alrededor, pintá los pétalos flotantes en rosa y los destellos en oro.',
        tip: '¡Mirá cómo brilla la flor en sus manos, Oli! Un hada de cuento inolvidable.',
        action: 'color'
      }
    ],
    strokes: []
  },
  {
    id: 'cuentos-unicornio-cuento',
    code: 'P1e',
    levelId: 'nivel-cuentos',
    order: 5,
    title: 'Unicornio de Cuento',
    subtitle: 'Unicornio bebé saltando con crin pastel, cuerno dorado y collar de flores',
    emoji: '🦄',
    category: 'princesas',
    difficulty: 'Intermedio',
    durationMinutes: 28,
    materials: ['Lápiz suave (HB)', 'Lápiz o fibra marrón', 'Lápices pastel arcoíris y dorado', 'Goma'],
    ...cuentoSteps('unicornio-cuento'),
    steps: [
      {
        title: 'Círculo de la cabeza',
        instruction:
          'Con lápiz muy suave trazá el círculo grande de la cabeza del unicornio bebé un poco arriba a la izquierda.',
        tip: 'Una cabeza grandecita respecto del cuerpo es el secreto del estilo bebé tierno.',
        action: 'suave'
      },
      {
        title: 'Cruz facial mirando a la izquierda',
        instruction:
          'Dibujá la cruz curva dentro del círculo desplazada hacia la izquierda para marcar hacia dónde mira el unicornio.',
        tip: 'La línea horizontal te indica justo la altura de sus ojos enormes.',
        action: 'suave'
      },
      {
        title: 'Cuerno puntiagudo y orejitas',
        instruction:
          'Sumá el triángulo alargado del cuerno saliendo de la frente y dos triangulitos curvos a los lados para las orejas.',
        tip: 'Incliná el cuerno un poquito hacia la izquierda acompañando la cabeza.',
        action: 'suave'
      },
      {
        title: 'Óvalo del cuerpo saltando',
        instruction:
          'Trazá el cuello suave y el óvalo del cuerpo inclinado en pose de saltito alegre.',
        tip: 'Hacé el cuerpo gordito y compacto para que se vea juguetón.',
        action: 'suave'
      },
      {
        title: 'Patitas delanteras levantadas',
        instruction:
          'Dibujá las dos patitas delanteras dobladas hacia arriba en el aire, como dando un saltito feliz.',
        tip: 'Flexionar las rodillas delanteras hace que parezca flotando.',
        action: 'suave'
      },
      {
        title: 'Patitas traseras y cola en S',
        instruction:
          'Agregá las dos patitas traseras impulsándose hacia abajo y una curva larga en forma de S a la derecha para la cola.',
        tip: 'Dejá la cola bien suelta y con ritmo ondulado.',
        action: 'suave'
      },
      {
        title: 'Hocico dulce y contorno facial',
        instruction:
          'Con lápiz normal bocetá el hocico bien redondito mirando a la izquierda y la curva suave de la mejilla y la mandíbula.',
        tip: 'Redondeá bien el hocico sin ángulos duros para más ternura.',
        action: 'normal'
      },
      {
        title: 'Cuerno y ambas orejitas',
        instruction:
          'Dibujá el contorno limpio del cuerno cónico en la frente y ambas orejitas puntiagudas asomando entre el pelo.',
        tip: 'La oreja derecha se ve más de frente y un poco más grande.',
        action: 'normal'
      },
      {
        title: 'Crin ondulada sobre la frente',
        instruction:
          'Bocetá los mechones grandes y curvos de la crin cayendo con movimiento sobre la frente alrededor del cuerno.',
        tip: 'Pensá en ondas grandes en forma de S antes de sumar detalles finos.',
        action: 'normal'
      },
      {
        title: 'Melena rizada a los costados',
        instruction:
          'Trazá las largas ondas esponjosas de la melena cayendo a izquierda y derecha del cuello con puntitas enruladas.',
        tip: 'Dejá que las puntas floten hacia afuera acompañando el salto.',
        action: 'normal'
      },
      {
        title: 'Pecho curvo y lomo del cuerpito',
        instruction:
          'Bocetá el contorno suave del pecho, la pancita redonda y el lomo curvo del unicornio bebé.',
        tip: 'Usá curvas continuas y limpias para que el cuerpito se vea perlado.',
        action: 'normal'
      },
      {
        title: 'Patitas delanteras con pezuñas',
        instruction:
          'Dibujá las dos patitas delanteras levantadas con sus mechoncitos de pelito suave sobre cada pezuña redondita.',
        tip: 'Esos pelitos en los tobillos le dan aire de caballito mágico.',
        action: 'normal'
      },
      {
        title: 'Patitas traseras con pezuñas',
        instruction:
          'Bocetá las dos patitas traseras estiradas hacia abajo con pelito en los tobillos y sus pezuñas pequeñas.',
        tip: 'Fijate que la pata trasera del fondo quede apenas más corta por la perspectiva.',
        action: 'normal'
      },
      {
        title: 'Cola larga con rulitos',
        instruction:
          'Completá el boceto trazando los mechones largos, ondulados y con rulitos alegres en las puntas de la cola.',
        tip: 'Repetí el mismo ritmo de ondas de la crin para que todo combine.',
        action: 'normal'
      },
      {
        title: 'Ojitos grandes con pestañas',
        instruction:
          'Con lápiz o fibra marrón trazá los dos ojos enormes y expresivos con pestañas curvadas y dos brillos blancos en cada iris.',
        tip: 'El ojo izquierdo es un poquito más angosto por el giro de la carita.',
        action: 'firme'
      },
      {
        title: 'Hocico, naricita y sonrisa feliz',
        instruction:
          'Delineá el contorno del hocico, el puntito suave de la nariz, la boquita abierta sonriente y las rayitas finas de rubor.',
        tip: 'Curvá bien alegre la boquita para que el unicornio se vea riendo.',
        action: 'firme'
      },
      {
        title: 'Cuerno en espiral y orejitas',
        instruction:
          'Repasá el cuerno agregando sus rayitas diagonales curvas en espiral, y delineá ambas orejas con su contorno interno.',
        tip: 'Curvar apenas las rayas del cuerno crea el volumen de espiral al instante.',
        action: 'firme'
      },
      {
        title: 'Guirnalda de flores en el cuello',
        instruction:
          'Dibujá la delicada guirnalda rodeando el cuello con florcitas chiquitas de cinco pétalos y hojitas pequeñas entre ellas.',
        tip: 'Hacé las flores bien juntitas siguiendo la curva del cuello.',
        action: 'firme'
      },
      {
        title: 'Crin ondulada sobre la frente',
        instruction:
          'Delineá con trazo fluido los mechones rizados de la crin sobre la frente, sumando líneas internas suaves de pelo.',
        tip: 'Acompañá la curva natural de cada mechón sin cortar el trazo.',
        action: 'firme'
      },
      {
        title: 'Melena rizada a los lados',
        instruction:
          'Repasá todas las ondas largas y rizadas de la melena cayendo a izquierda y derecha alrededor de la guirnalda.',
        tip: 'Terminá cada rulo en una puntita liviana y prolija.',
        action: 'firme'
      },
      {
        title: 'Cuerpo y patitas delanteras',
        instruction:
          'Delineá el pecho, el lomo y las dos patitas delanteras saltando con el pelito en los tobillos y sus pezuñas.',
        tip: 'Mantené las líneas del cuerpo bien limpias y serenas.',
        action: 'firme'
      },
      {
        title: 'Patitas traseras con pezuñas',
        instruction:
          'Repasá ambas patitas traseras, los pelitos suaves arriba de los tobillos y las dos pezuñas inferiores.',
        tip: 'Cuidá que las cuatro pezuñas tengan el mismo estilo redondeado.',
        action: 'firme'
      },
      {
        title: 'Cola rizada y estrellitas del anca',
        instruction:
          'Delineá toda la cola ondulada con sus mechones internos y dibujá dos mini estrellitas de cuatro puntas en el anca.',
        tip: 'Esas dos estrellitas en el costado son su marca mágica.',
        action: 'firme'
      },
      {
        title: 'Destellos mágicos y goma limpia',
        instruction:
          'Sumá las estrellitas de cuatro puntas flotando en el cielo alrededor del unicornio y borrá todas las guías celestes.',
        tip: 'Pasá la goma con calma por el cuerpito para dejarlo impecable.',
        action: 'goma'
      },
      {
        title: 'Ojos violetas, orejita y rubor',
        instruction:
          'Pintá los ojos en violeta lavanda brillante dejando blancos los brillos, y coloreá en rosa suave el interior de la oreja derecha, la boquita y el rubor.',
        tip: 'Oscurecé un poco la parte alta de cada ojo para que la mirada resplandezca.',
        action: 'color'
      },
      {
        title: 'Cuerno y cuatro pezuñas doradas',
        instruction:
          'Iluminá el cuerno en espiral y las cuatro pezuñas con amarillo dorado cálido, dejando pequeños toques claritos de brillo.',
        tip: 'Sombrear suave un costado de cada pezuña les da brillo metálico.',
        action: 'color'
      },
      {
        title: 'Crin arcoíris en tonos pastel',
        instruction:
          'Coloreá los mechones de la crin alternando lila lavanda, rosa pastel y amarillo manteca suave con transiciones delicadas.',
        tip: 'Mezclar esos tres tonos pastel hace que la crin parezca de algodón de azúcar.',
        action: 'color'
      },
      {
        title: 'Cola rizada en colores pastel',
        instruction:
          'Pintá la cola larga repitiendo el mismo arcoíris pastel de amarillo manteca, rosa y lila lavanda a lo largo de sus ondas.',
        tip: 'Seguí el sentido de cada mechón para fundir un color con el siguiente.',
        action: 'color'
      },
      {
        title: 'Guirnalda floral y cuerpo perlado',
        instruction:
          'Pintá las florcitas del cuello en rosa, amarillo y lila con hojitas verde menta, y dejá el cuerpo blanco perlado con sombritas lila suaves abajo.',
        tip: 'Usá muy poquito color en el cuerpo: el blanco del papel le da ese brillo perlado.',
        action: 'color'
      },
      {
        title: 'Estrellitas doradas y halo mágico',
        instruction:
          'Pintá en dorado las estrellitas del anca y las del cielo, y sumá un halo pastel muy suave alrededor de tu unicornio saltando.',
        tip: '¡Parece que salta directo desde un arcoíris, Oli! Te quedó espectacular.',
        action: 'color'
      }
    ],
    strokes: []
  },
  {
    id: 'cuentos-princesa-gatito',
    code: 'P1f',
    levelId: 'nivel-cuentos',
    order: 6,
    title: 'Princesita y su Gatito',
    subtitle: 'El dibujo favorito del cuaderno: princesita abrazando a su michi junto a una estrella',
    emoji: '💖',
    category: 'princesas',
    difficulty: 'Intermedio',
    durationMinutes: 30,
    materials: ['Lápiz suave (HB)', 'Lápiz o fibra marrón', 'Lápices pastel o acuarela', 'Goma'],
    ...cuentoSteps('princesa-gatito'),
    steps: [
      {
        title: 'Círculo de la cabeza de la princesita',
        instruction:
          'Con lápiz muy suave trazá el círculo grande de la cabeza de la princesita en la parte superior central de la hoja.',
        tip: 'Dejá espacio abajo a la izquierda para su gatito y a la derecha para la estrella.',
        action: 'suave'
      },
      {
        title: 'Cruz facial, corona y coletas',
        instruction:
          'Sumá la cruz curva dentro del rostro, el arco chiquito de la coronita arriba y dos óvalos a los costados para sus coletas bajas.',
        tip: 'Incliná suavemente la cabeza hacia la izquierda, acercándola a donde irá el michi.',
        action: 'suave'
      },
      {
        title: 'Cuerpo, brazos abrazando y piernas',
        instruction:
          'Trazá el torso inclinado hacia el gatito, los brazos extendidos hacia la izquierda para abrazarlo, la falda sentada y las rodillas dobladas.',
        tip: 'Que las manos lleguen bien hasta la izquierda hará que el abrazo se vea súper real.',
        action: 'suave'
      },
      {
        title: 'Cabecita y orejas del gatito',
        instruction:
          'Justo dentro del abrazo, a la izquierda, dibujá el círculo de la cabeza del gatito, su cruz suave y dos triangulitos para las orejas.',
        tip: 'Pegá la cabecita del michi al brazo de la princesita para que se vea acurrucado.',
        action: 'suave'
      },
      {
        title: 'Cuerpito y cola del gatito',
        instruction:
          'Agregá el óvalo del cuerpito sentado del gatito y su colita levantada en curva a la izquierda.',
        tip: 'Hacé al gatito gordito y bien apoyado al mismo nivel que las rodillas de la princesita.',
        action: 'suave'
      },
      {
        title: 'Estrella mágica en el piso',
        instruction:
          'Completá las guías celestes dibujando una estrella gordita de cinco puntas apoyada en el piso a la derecha.',
        tip: 'Con las tres figuras encajadas, toda la escena queda súper equilibrada.',
        action: 'suave'
      },
      {
        title: 'Cabecita y orejas del gatito',
        instruction:
          'Con lápiz normal bocetá las mejillas mullidas, la frente y las dos orejitas puntiagudas del gatito.',
        tip: 'Sumá pelitos cortitos en las mejillas para que parezca bien esponjoso.',
        action: 'normal'
      },
      {
        title: 'Cuerpito, patitas y cola del gatito',
        instruction:
          'Dibujá el lomo curvo, las patitas sentadas y la cola esponjosa levantada del gatito acurrucado.',
        tip: 'Dejá el espacio libre donde la manito de la princesita abraza su lomo.',
        action: 'normal'
      },
      {
        title: 'Rostro, flequillo y cabello',
        instruction:
          'Bocetá el contorno tierno del rostro de la princesita, su flequillo en mechoncitos suaves y el volumen del cabello alrededor.',
        tip: 'Hacé el flequillo con curvas livianas que acompañen la inclinación de su cabeza.',
        action: 'normal'
      },
      {
        title: 'Contorno de la tiara y coletas',
        instruction:
          'Dibujá el contorno base de la tiara arriba de la cabeza y las dos coletas bajas con puntitas onduladas.',
        tip: 'Curvá las coletas hacia afuera para darles movimiento alegre.',
        action: 'normal'
      },
      {
        title: 'Corpiño y brazos abrazando',
        instruction:
          'Bocetá el cuello redondeado, las mangas con puñitos y los dos brazos rodeando con cariño al gatito.',
        tip: 'Dibujá la manito bien suave apoyada sobre el costado del michi.',
        action: 'normal'
      },
      {
        title: 'Pliegues del vestido acampanado',
        instruction:
          'Trazá el vuelo amplio de la falda cayendo con pliegues suaves sobre las rodillas hacia la derecha.',
        tip: 'Hacé que la tela acompañe la curva de las piernas arrodilladas.',
        action: 'normal'
      },
      {
        title: 'Rodillas dobladas y zapatito',
        instruction:
          'Bocetá las dos rodillas apoyadas en el piso, las piernas recogidas abajo y el zapatito asomando a la derecha.',
        tip: 'Mantené las curvas bien suaves y redondeadas.',
        action: 'normal'
      },
      {
        title: 'Estrella de cinco puntas en el piso',
        instruction:
          'Definí el contorno suave y gordito de la estrella de cinco puntas apoyada junto a la falda.',
        tip: '¡Boceto completo! Ahora le damos vida a los dos amigos con el trazo marrón.',
        action: 'normal'
      },
      {
        title: 'Carita del gatito con bigotes',
        instruction:
          'Con lápiz o fibra marrón delineá los ojitos brillantes del gatito, su naricita, sonrisa ":3", bigotes finos y las tres rayitas atigradas en la frente.',
        tip: 'Dejá siempre un brillito blanco dentro de cada ojito del michi.',
        action: 'firme'
      },
      {
        title: 'Cuerpo, patitas y cola del gatito',
        instruction:
          'Repasá el cuerpo peludito, las patitas pequeñas y la cola levantada con un par de mechones suaves.',
        tip: 'Fijate de no cruzar por encima de la manito que lo está abrazando.',
        action: 'firme'
      },
      {
        title: 'Ojitos brillantes y sonrisa',
        instruction:
          'Delineá la carita feliz de la princesita: ojitos grandes con pestañas y dos brillos blancos, cejas, sonrisa abierta y rayitas de rubor.',
        tip: 'Su sonrisa bien abierta transmite toda la alegría del abrazo.',
        action: 'firme'
      },
      {
        title: 'Tiara real con corazoncito',
        instruction:
          'Repasá la tiara real con sus rulitos delicados, perlas pequeñas y el corazoncito tallado justo en el centro.',
        tip: 'Hacé el corazón bien prolijo porque es el centro brillante de la corona.',
        action: 'firme'
      },
      {
        title: 'Cabello, flequillo y coletas',
        instruction:
          'Delineá todo el flequillo, la coronilla, las coletas esponjosas con sus colitas redondas y los mechones sueltos.',
        tip: 'Trazá mechones finos desde las puntas hacia adentro para dar textura sedosa.',
        action: 'firme'
      },
      {
        title: 'Cuello con moño y abrazo',
        instruction:
          'Repasá el cuello con puntilla, el moñito del pecho, las mangas abullonadas con puños fruncidos y las manitos abrazando al gatito.',
        tip: 'Marcá bien los deditos suaves que envuelven al michi.',
        action: 'firme'
      },
      {
        title: 'Vestido con volados y gran moño',
        instruction:
          'Delineá el vestido con sus pliegues, el ruedo de puntillas ondeadas y el gran moño de cinta atado atrás a la derecha.',
        tip: 'Las cintas del moño trasero cayendo hacia la estrella unen toda la escena.',
        action: 'firme'
      },
      {
        title: 'Rodillas, medias y zapatito',
        instruction:
          'Repasá ambas rodillas, el borde ondeado de las medias cortas y el zapatito con correa a la derecha.',
        tip: 'Un par de curvitas chiquitas en el borde de la media simulan puntilla.',
        action: 'firme'
      },
      {
        title: 'Estrella mágica en el piso',
        instruction:
          'Delineá la estrella de cinco puntas con una estrellita interior suave y tres rayitas cortas de brillo alrededor.',
        tip: 'Esas rayitas externas muestran que la estrella irradia luz propia.',
        action: 'firme'
      },
      {
        title: 'Estrellitas flotantes y goma',
        instruction:
          'Dibujá los destellos de cuatro puntas flotando a los costados de la princesita y borrá todas las guías celestes.',
        tip: 'Revisá que las caritas de los dos amigos queden bien limpias antes de pintar.',
        action: 'goma'
      },
      {
        title: 'Gatito crema y durazno atigrado',
        instruction:
          'Pintá al gatito en tono crema cálido con manchitas y rayitas atigradas en durazno naranja suave en orejas, frente, lomo y cola, ojos marrones y rubor.',
        tip: 'Dejá el hocico y el pechito bien claritos para resaltar su dulzura.',
        action: 'color'
      },
      {
        title: 'Piel, ojos castaños y sonrisa',
        instruction:
          'Pintá la piel de la princesita (rostro, mano y rodillas) en durazno clarito con rubor rosado, ojos en castaño cálido brillante y boquita coral.',
        tip: 'Mantené los brillos blancos de los ojos completamente limpios.',
        action: 'color'
      },
      {
        title: 'Cabello durazno y tiara dorada',
        instruction:
          'Coloreá todo el cabello y coletas en durazno pastel dejando luces claras arriba, y pintá la tiara en amarillo dorado con su corazoncito rosado.',
        tip: 'Usá trazos livianos y curvos siguiendo cada mechón del pelo.',
        action: 'color'
      },
      {
        title: 'Vestido rosa y crema, moños y zapatito',
        instruction:
          'Pintá la blusa y mangas en crema suave, la pollera, ambos moños y el zapatito en rosa pastel con puntillas y medias blancas.',
        tip: 'Sombreá un poquito en rosa lavanda bajo los pliegues del vestido.',
        action: 'color'
      },
      {
        title: 'Estrella dorada en el piso',
        instruction:
          'Iluminá la estrella del piso en amarillo dorado brillante, dejando el centro bien claro y un poquito más cálido hacia las puntas.',
        tip: 'Ese contraste de luz al centro hace que parezca encendida.',
        action: 'color'
      },
      {
        title: 'Destellos y bruma pastel de cuento',
        instruction:
          'Pintá las estrellitas flotantes en dorado y envolvé toda la escena con una bruma suave de acuarela durazno y rosa alrededor de la estrella y los amigos.',
        tip: '¡Una obra llena de ternura y amistad, Oli! Tu cuaderno de cuentos brilla.',
        action: 'color'
      }
    ],
    strokes: []
  },
  P1G_LESSON,
  P1H_LESSON,
  P1I_LESSON,
  P1J_LESSON,
  P1K_LESSON,
  P1L_LESSON,
  P1M_LESSON,
  P1N_LESSON,
  P1O_LESSON
];
