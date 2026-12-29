import type { DrawingLesson } from '../../types';

const REALISMO_MATERIALS = [
  'Lápiz HB',
  'Lápiz 2B',
  'Lápiz 4B–6B',
  'Difumino y goma moldeable'
];

const SLUG = 'cabeza-loomis-frontal';

/** Lección R1h: Cabeza Loomis Frontal (30 micro-pasos a grafito) */
export const R1H_LESSON: DrawingLesson = {
  id: 'realismo-cabeza-loomis-frontal',
  code: 'R1h',
  levelId: 'nivel-realismo-base',
  order: 8,
  title: 'Cabeza Loomis Frontal',
  subtitle: 'Esfera craneal, laterales planos, tercios faciales y planos anatómicos en grafito',
  emoji: '🗿',
  category: 'realismo-base',
  difficulty: 'Intermedio',
  durationMinutes: 30,
  materials: REALISMO_MATERIALS,
  coverImage: `./images/dibujo/realismo/${SLUG}-paso-30.webp`,
  stepImages: Array.from({ length: 30 }, (_, i) => `./images/dibujo/realismo/${SLUG}-paso-${i + 1}.webp`),
  steps: [
    {
      title: 'Esfera craneal y eje central',
      instruction:
        'Con lápiz celeste suave trazá el eje vertical de simetría al centro y un círculo amplio en la parte superior para la esfera base del método Loomis.',
      tip: 'Esta esfera representa el cráneo sin la mandíbula: todo el retrato nace desde acá.',
      action: 'suave'
    },
    {
      title: 'Líneas horizontales de los tercios',
      instruction:
        'Marcá cuatro líneas horizontales punteadas: nacimiento del pelo, cejas, base de la nariz y mentón, manteniendo tres espacios bien parejos.',
      tip: 'Es la regla mágica de Loomis: cejas a nariz mide lo mismo que nariz a mentón.',
      action: 'suave'
    },
    {
      title: 'Costados planos de la esfera',
      instruction:
        'Recortá suavemente los dos lados del círculo dibujando las elipses verticales angostas que representan los planos temporales planos.',
      tip: 'Imaginá que le cortás dos rebanadas finitas a una naranja a izquierda y derecha.',
      action: 'suave'
    },
    {
      title: 'Mandíbula, mentón y cuello',
      instruction:
        'Desde los lados planos bajá las dos líneas que se quiebran en las esquinas de la mandíbula y se cierran en la base del mentón junto con el cuello.',
      tip: 'Dejá el mentón con una pequeña base plana en lugar de una punta fina.',
      action: 'suave'
    },
    {
      title: 'Cuencas oculares, nariz y boca',
      instruction:
        'Ubicá los óvalos de las cuencas justo debajo de la línea de cejas, el prisma trapezoidal de la nariz hasta la línea nasal y la marquita de la boca.',
      tip: 'La boca no va a la mitad: se ubica un poquito más cerca de la nariz que del mentón.',
      action: 'suave'
    },
    {
      title: 'Ubicación de ambas orejas',
      instruction:
        'Encajá dos óvalos suaves a los costados exactamente entre la línea de las cejas y la base de la nariz.',
      tip: '¡Impecable, Oli! Tu estructura Loomis frontal ya tiene proporciones académicas reales.',
      action: 'suave'
    },
    {
      title: 'Cúpula superior del cráneo en HB',
      instruction:
        'Con lápiz HB definí limpio el arco superior de la cabeza acompañando la curva redonda de la esfera.',
      tip: 'Mantené el trazo liviano y continuo en todo el contorno craneal.',
      action: 'normal'
    },
    {
      title: 'Planos temporales a ambos lados',
      instruction:
        'Trazá suavemente las dos curvas internas que separan la frente frontal de los costados planos del cráneo.',
      tip: 'Esas líneas suaves te ayudan a sentir la cabeza como una escultura con volumen.',
      action: 'normal'
    },
    {
      title: 'Pómulos y líneas de mandíbula',
      instruction:
        'Bajá el contorno HB desde las sienes pasando por los pómulos hasta los ángulos simétricos de la mandíbula.',
      tip: 'Revisá izquierda y derecha respecto del eje central para conservar la simetría.',
      action: 'normal'
    },
    {
      title: 'Mentón y columnas del cuello',
      instruction:
        'Cerrá la base firme del mentón y trazá las dos líneas suaves que bajan desde atrás de la mandíbula formando el cuello.',
      tip: 'El cuello sale apenas más angosto que el ancho de la mandíbula.',
      action: 'normal'
    },
    {
      title: 'Arcos de las cejas y entrecejo',
      instruction:
        'Bocetá la forma angulosa de las cejas descansando sobre el borde superior de las cuencas oculares y la trapecio del entrecejo.',
      tip: 'En Loomis pensamos primero los planos del hueso antes de los pelitos.',
      action: 'normal'
    },
    {
      title: 'Cuencas y párpados sin pupilas',
      instruction:
        'Dibujá la forma almendrada de los párpados y los globos oculares limpios en blanco, típicos de una estatua o estudio estructural.',
      tip: 'No hace falta dibujar iris: dejar las órbitas claras ayuda a concentrarse en el volumen.',
      action: 'normal'
    },
    {
      title: 'Puente y planos laterales de la nariz',
      instruction:
        'Trazá las líneas rectas que bajan desde el entrecejo marcando el tabique frontal y los lados inclinados de la nariz.',
      tip: 'Imaginá la nariz como una cuña geométrica pegada sobre la cara.',
      action: 'normal'
    },
    {
      title: 'Punta, aletas y base nasal',
      instruction:
        'Cerrá el volumen inferior de la nariz con el bloque de la punta, las dos aletas redondeadas y la marquita de las fosas.',
      tip: 'Revisá que la base apoye justo sobre la tercera línea horizontal.',
      action: 'normal'
    },
    {
      title: 'Arco de Cupido y línea de los labios',
      instruction:
        'Dibujá la curva superior en M del labio superior, la línea serena que separa ambos labios y la curva llena del labio inferior.',
      tip: 'Alineá suavemente las comisuras con el centro de los ojos.',
      action: 'normal'
    },
    {
      title: 'Contorno y pliegues de ambas orejas',
      instruction:
        'Trazá las dos orejas encajadas entre la línea de cejas y la base nasal, insinuando el borde externo y la concha interior.',
      tip: 'Mantené las orejas un poquito pegadas a los lados del cráneo para que se vean equilibradas.',
      action: 'normal'
    },
    {
      title: 'Planos de mejillas y surco del mentón',
      instruction:
        'Marcá con líneas HB muy tenues los planos que descienden desde los pómulos hacia las comisuras y la sombrita bajo el labio inferior.',
      tip: 'Estas divisiones faciales hacen que el rostro deje de verse plano inmediatamente.',
      action: 'normal'
    },
    {
      title: 'Revisión global de simetría',
      instruction:
        'Compará los ojos, pómulos, ángulos de mandíbula y orejas a distancia antes de entrar con el lápiz 2B.',
      tip: '¡Impresionante, Oli! Tu busto anatómico ya se ve súper sólido y equilibrado.',
      action: 'normal'
    },
    {
      title: 'Contorno craneal y mandíbula en 2B',
      instruction:
        'Con lápiz 2B afirmá con limpieza la silueta exterior de la cabeza, las orejas y el descenso firme hacia el mentón.',
      tip: 'Dejá sutil el borde superior de la frente donde llega la luz.',
      action: 'firme'
    },
    {
      title: 'Cejas, órbitas y puente nasal firme',
      instruction:
        'Definí en 2B la fuerza de las cejas, el pliegue superior de cada párpado y la arista que esculpe el puente nasal.',
      tip: 'Las sombras debajo de las cejas ya construyen toda la profundidad de la mirada.',
      action: 'firme'
    },
    {
      title: 'Bloqueo de base nasal y labios',
      instruction:
        'Afirmá el plano inferior de la nariz, las fosas oscuras, el filtrum y la línea central entre ambos labios.',
      tip: 'Recordá que el labio superior suele ser más sombreado porque mira ligeramente hacia abajo.',
      action: 'firme'
    },
    {
      title: 'Planos laterales del rostro y cuello',
      instruction:
        'Marcá suave en 2B los planos sombreados de las sienes, los costados de las mejillas y la sombra bajo la mandíbula sobre el cuello.',
      tip: 'Un sombreado geométrico suave ya vuelve escultórica toda la cabeza.',
      action: 'firme'
    },
    {
      title: 'Orejas y líneas guía de tercios',
      instruction:
        'Definí el interior de ambas orejas en 2B y conservá bien sutiles las cruces suaves de alineación.',
      tip: '¡Muy fiel a una lámina clásica de Andrew Loomis!',
      action: 'firme'
    },
    {
      title: 'Limpieza suave de exceso celeste',
      instruction:
        'Aligerá las guías celestes sobrantes con la goma moldeable dejando nítidos los rasgos y los planos en 2B.',
      tip: 'En este estudio se pueden dejar rastros ultra suaves de los tercios para lucir la construcción.',
      action: 'goma'
    },
    {
      title: 'Primera capa tonal en planos en sombra',
      instruction:
        'Sombreá suave con 2B las sienes, debajo de las cejas, el costado izquierdo-derecho de la nariz, el labio superior y bajo el mentón.',
      tip: 'Respetá bien la frente, los pómulos altos y el dorso nasal como zonas luminosas.',
      action: 'color'
    },
    {
      title: 'Profundización de cuencas y mandíbula',
      instruction:
        'Oscurecé el hueco interior de los párpados, la parte inferior de la nariz y el cuello inmediatamente debajo de la barbilla.',
      tip: 'Ese triangulito de sombra proyectada despega el mentón del cuello de manera increíble.',
      action: 'color'
    },
    {
      title: 'Modelado de planos con 4B',
      instruction:
        'Con lápiz 4B afiná las transiciones alrededor de los pómulos, el tabique nasal, el hoyuelo bajo el labio inferior y los pliegues auriculares.',
      tip: 'Trazá con delicadeza siguiendo las direcciones de cada plano.',
      action: 'color'
    },
    {
      title: 'Acentos profundos 6B en fosas y boca',
      instruction:
        'Aplicá pequeños toques de 6B dentro de las fosas nasales, la comisura media de los labios, los pliegues de los párpados y el centro oscuro del cuello.',
      tip: 'Usá la punta bien afilada para no engrosar esos rasgos tan expresivos.',
      action: 'color'
    },
    {
      title: 'Difuminado suave conservando facetas',
      instruction:
        'Integrá con el difumino los medios tonos de la frente y mejillas sin borrar las aristas sutiles que muestran el volumen geométrico.',
      tip: 'Es hermoso dejar ver apenas la estructura constructiva del estudio.',
      action: 'color'
    },
    {
      title: 'Luces con goma moldeable y acabado',
      instruction:
        'Limpiá con goma moldeable la frente central, el puente de la nariz, los pómulos y la barbilla. ¡Tu cabeza Loomis frontal parece tallada en mármol!',
      tip: '¡Genia total, Oli! Dominar este mapa te va a hacer súper fácil cualquier retrato realista.',
      action: 'color'
    }
  ],
  strokes: []
};
