import type { DrawingLesson } from '../../types';

const ROBLOX_DUO_MATERIALS = [
  'Lápiz celeste o HB suave',
  'Lápiz 2B y goma blanca',
  'Microfibra o marcador negro fino',
  'Lápices o marcadores de colores'
];

const SLUG = 'duo-selfie-corazon-manos';

/** Lección B9h: Pose de Corazón con las Manos (30 micro-pasos) */
export const B9H_LESSON: DrawingLesson = {
  id: `roblox-${SLUG}`,
  code: 'B9h',
  levelId: 'nivel-roblox-duos',
  order: 87,
  title: 'Pose de Corazón con las Manos',
  subtitle: 'Dos mejores amigas Roblox juntando las manos al centro en forma de corazón con colita amarilla y pelo lila',
  emoji: '🫶',
  category: 'roblox-duos',
  difficulty: 'Intermedio',
  durationMinutes: 26,
  materials: ROBLOX_DUO_MATERIALS,
  coverImage: `./images/dibujo/roblox/${SLUG}-paso-30.webp`,
  stepImages: Array.from({ length: 30 }, (_, i) => `./images/dibujo/roblox/${SLUG}-paso-${i + 1}.webp`),
  steps: [
    {
      title: 'Dos cabezas bien juntas al centro',
      instruction:
        'Con lápiz celeste suave trazá dos cabezas redondeadas casi tocándose en el medio con ejes verticales finos para centrar el gesto compartido.',
      tip: 'Ubicar ambos rostros bien cerca hace que el corazón con las manos quede justo al eje.',
      action: 'suave'
    },
    {
      title: 'Curvas faciales y hombros enfrentados',
      instruction:
        'Marcá la horizontal de los ojos en cada óvalo y trazá debajo dos líneas cortas para los hombros dejando espacio cómodo en el pecho.',
      tip: 'Dejá el centro entre los mentones limpio para destacar luego las dos manos juntas.',
      action: 'suave'
    },
    {
      title: 'Cárdigan con pollera y buzo celeste',
      instruction:
        'Dibujá a la izquierda el torso del cárdigan crema con la pollera tableada, y a la derecha el rectángulo entero del buzo celeste con el short blanco.',
      tip: 'Contrastan lindo la pollera acampanada gris con las líneas rectas del buzo deportivo.',
      action: 'suave'
    },
    {
      title: 'Brazos doblados y óvalo del corazón',
      instruction:
        'Curvá ambos brazos exteriores hacia el frente hasta tocarse a la altura del pecho y marcá al medio un óvalo suave donde nacerá el corazón.',
      tip: 'Esa elipse guía evita que una mano salga más grande o más alta que la otra.',
      action: 'suave'
    },
    {
      title: 'Piernas Roblox y postura unida',
      instruction:
        'Bajá los dos pares de piernas anchas juntando las rodillas internas y agregá cuatro óvalos abajo para las zapatillas rosas y celestes.',
      tip: 'Inclinar suavemente el pie exterior izquierdo le da naturalidad a la foto.',
      action: 'suave'
    },
    {
      title: 'Melenas contrastadas y sombra común',
      instruction:
        'Planteá la cascada larga ondulada a la izquierda, el bob recto a la derecha y cerrá en la base con la elipse celeste punteada de apoyo.',
      tip: 'Hacé la melena lila un poco más suelta detrás del hombro para enmarcar el rostro.',
      action: 'suave'
    },
    {
      title: 'Guiño dulce de la amiga izquierda',
      instruction:
        'Con lápiz de grafito definí el ojo abierto en tono lila brillante, el guiño cerrado con pestaña hacia afuera, mejillas rosadas y sonrisa pequeña.',
      tip: 'Dejar un puntito blanco grande en el iris abierto mantiene la mirada chispeante.',
      action: 'normal'
    },
    {
      title: 'Sonrisa radiante de la amiga derecha',
      instruction:
        'Trazá ambos ojos marrones redondos con brillo, cejas suaves y la boquita abierta risueña mirando al frente como en una selfie.',
      tip: 'Mantené las dos cabezas a la misma altura para que la pose se vea equilibrada.',
      action: 'normal'
    },
    {
      title: 'Melena larga lila con moñito blanco',
      instruction:
        'Bocetá el flequillo largo en curvas livianas, el lazo chiquito blanco arriba a la izquierda y los mechones ondulados cayendo detrás del cárdigan.',
      tip: 'Curvá las puntas de abajo hacia afuera para dar volumen sedoso.',
      action: 'normal'
    },
    {
      title: 'Bob castaño oscuro con flequillo',
      instruction:
        'Definí el flequillo parejo sobre las cejas de la chica derecha, los mechones que rodean las mejillas y las puntas apenas curvas hacia adentro.',
      tip: 'Dejar la silueta más compacta evita que compita con el gesto central de las manos.',
      action: 'normal'
    },
    {
      title: 'Corazón simétrico con ambas manos',
      instruction:
        'Dentro del óvalo central dibujá los dos pulgares encontrándose abajo y los dedos curvándose arriba para cerrar un corazón clarísimo entre las dos amigas.',
      tip: 'Dejá el hueco blanco del corazón bien limpio y simétrico para que se lea al instante.',
      action: 'normal'
    },
    {
      title: 'Cárdigan crema y remera rosa',
      instruction:
        'Bocetá la manga izquierda doblada, el borde abierto con botones pequeños, la remera rosa palo interior y la muñeca izquierda llegando al corazón.',
      tip: 'Sumá un pliegue curvo suave en el codo doblado para mostrar la tela gruesa.',
      action: 'normal'
    },
    {
      title: 'Buzo celeste y colita amarilla en la muñeca',
      instruction:
        'Trazá la capucha, los cordones, el bolsillo canguro, la manga doblada y la colita fruncida amarilla envuelta en la muñeca derecha.',
      tip: 'Ese detalle amarillo chiquito resalta al lado del buzo celeste y el corazón.',
      action: 'normal'
    },
    {
      title: 'Pollera gris tableada',
      instruction:
        'Dibujá los pliegues firmes y parejos de la pollera acampanada izquierda deteniendo las líneas justas bajo el elástico del cárdigan.',
      tip: 'Abrí las tablas apenas en abanico hacia abajo para acompañar el vuelo.',
      action: 'normal'
    },
    {
      title: 'Short blanco con bolsillos y costuras',
      instruction:
        'Definí la pretina, el botón central, los bolsillos laterales curvos y los ruedos doblados del short blanco que combina con el buzo derecho.',
      tip: 'Marcá las líneas internas de tela bien suaves para no endurecer el short blanco.',
      action: 'normal'
    },
    {
      title: 'Piernas, medias y zapatillas combinadas',
      instruction:
        'Pasá en grafito las cuatro piernas en bloques sólidos, las medias blancas cortas y las zapatillas bajas rosas y celestes con cordones.',
      tip: 'Las caras interiores en ángulo terminan de darle peso Roblox a la foto.',
      action: 'normal'
    },
    {
      title: 'Entintado de ambas expresiones',
      instruction:
        'Con microfibra negra pasá en limpio los contornos de las caras, el guiño lila, los ojos brillantes marrones y las dos sonrisas felices.',
      tip: 'Cuidá la pestaña del guiño dejándola fina y levantada en la esquina.',
      action: 'firme'
    },
    {
      title: 'Entintado de la melena lila y el bob',
      instruction:
        'Entintá el moñito blanco, los mechones largos de la chica izquierda y el flequillo compacto del bob oscuro derecho sin apretar adentro.',
      tip: 'Respetá los cortes donde el pelo pasa por detrás de los hombros.',
      action: 'firme'
    },
    {
      title: 'Entintado del corazón con las manos',
      instruction:
        'Repasá con trazo seguro y pausado los dedos curvados y los pulgares unidos al centro para que la forma del corazón quede nítida y parejita.',
      tip: 'Esta es la estrella del dibujo: tomate tu tiempo en las curvas interiores.',
      action: 'firme'
    },
    {
      title: 'Entintado de cárdigan y manga izquierda',
      instruction:
        'Definí los bordes del cárdigan crema, sus botones mínimos, la remera rosa palo y los dobleces del puño izquierdo.',
      tip: 'Frená la línea del cárdigan donde el brazo y la mano pasan por delante.',
      action: 'firme'
    },
    {
      title: 'Entintado de buzo y scrunchie amarilla',
      instruction:
        'Pasá en limpio la capucha, cordones, bolsillo frontal, el puño derecho y los volados suaves de la colita amarilla en la muñeca.',
      tip: 'Dibujá la scrunchie con curvitas cortas en vez de un aro liso.',
      action: 'firme'
    },
    {
      title: 'Entintado de pollera y short blanco',
      instruction:
        'Entintá las tablas limpias de la pollera gris izquierda y los bolsillos, cierre y dobleces inferiores del short blanco derecho.',
      tip: 'Mantener delgadas las costuras del short lo conserva liviano.',
      action: 'firme'
    },
    {
      title: 'Entintado de piernas y cuatro zapatillas',
      instruction:
        'Cerrá con tinta las aristas de las cuatro piernas, las medias cortas y los cordones y suelas de las zapatillas rosas y celestes.',
      tip: 'Esperá un segundo a que seque la tinta antes de acercar la goma.',
      action: 'firme'
    },
    {
      title: 'Limpieza total de guías celestes',
      instruction:
        'Borrá cuidadosamente con la goma blanca todas las guías celestes y marcas de lápiz hasta dejar el corazón y el dúo impecables.',
      tip: 'Repasá bien el hueco central del corazón para que brille el papel crema.',
      action: 'goma'
    },
    {
      title: 'Piel durazno, rubor y ojos contrastados',
      instruction:
        'Pintá la piel clara de ambos rostros, manos y piernas, sumá rubor en las mejillas y coloreá el iris izquierdo en lila y los derechos en marrón.',
      tip: 'Un sombreadito durazno muy suave bajo los dedos resalta la unión de ambas manos.',
      action: 'color'
    },
    {
      title: 'Melena rosa lila y bob espresso',
      instruction:
        'Coloreá el cabello largo izquierdo en rosa lavanda pastel dejando el moñito blanco, y el bob derecho en marrón espresso con reflejos cálidos.',
      tip: 'Conservá bandas claras horizontales en la coronilla para dar volumen brillante.',
      action: 'color'
    },
    {
      title: 'Cárdigan crema, remera y pollera gris',
      instruction:
        'Rellená el cárdigan en crema cálido, la remera en rosa empolvado suave y la pollera en gris lavanda marcando profundidad entre cada tabla.',
      tip: 'Sombrear apenas debajo del brazo doblado despega la manga del pecho.',
      action: 'color'
    },
    {
      title: 'Buzo celeste, scrunchie y short blanco',
      instruction:
        'Pintá el buzo derecho en celeste pastel reforzando sombras del bolsillo, la colita en amarillo manteca y dejá el short blanco con sombreados grises leves.',
      tip: 'El acento amarillo de la muñeca atrae la mirada directo al corazón.',
      action: 'color'
    },
    {
      title: 'Zapatillas rosas y celestes',
      instruction:
        'Aplicá rosa pastel en el par izquierdo y celeste en el par derecho manteniendo blancas las suelas, punteras y medias cortas.',
      tip: 'Oscurecé apenas las caras internas de las piernas para acentuar el bloque 3D.',
      action: 'color'
    },
    {
      title: 'Sombra del piso y toque final',
      instruction:
        'Completá la elipse del suelo bajo las cuatro zapatillas con grafito horizontal suave y revisá que el corazón central quede luminoso y protagonista.',
      tip: 'Apoyar gris firme junto a las suelas cierra toda la composición de amistad.',
      action: 'color'
    }
  ],
  strokes: []
};
