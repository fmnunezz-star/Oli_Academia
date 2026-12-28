import type { DrawingLesson } from '../../types';

const ROBLOX_PET_MATERIALS = [
  'Lápiz celeste o HB suave',
  'Lápiz 2B y goma blanca',
  'Microfibra o marcador negro fino',
  'Lápices o marcadores de colores'
];

const SLUG = 'mascota-panda-rojo-tierno';

/** Lección B8f: Panda Rojo Tierno (30 micro-pasos) */
export const B8F_LESSON: DrawingLesson = {
  id: 'roblox-mascota-panda-rojo-tierno',
  code: 'B8f',
  levelId: 'nivel-roblox-mascotas',
  order: 75,
  title: 'Panda Rojo Tierno',
  subtitle: 'Panda rojo blocky-chibi con mejillas peludas blancas, collar verde con hoja y cola anillada',
  emoji: '🦊',
  category: 'roblox-mascotas',
  difficulty: 'Intermedio',
  durationMinutes: 22,
  materials: ROBLOX_PET_MATERIALS,
  coverImage: `./images/dibujo/roblox/${SLUG}-paso-30.webp`,
  stepImages: Array.from({ length: 30 }, (_, i) => `./images/dibujo/roblox/${SLUG}-paso-${i + 1}.webp`),
  steps: [
    {
      title: 'Cubo redondeado amplio de la cabeza',
      instruction:
        'Trazá con lápiz celeste un cuadrado bien ancho y con esquinas curvas arriba del centro de la hoja para construir la cabeza característica del panda rojo.',
      tip: 'Dejá bastante espacio libre hacia la derecha porque la cola rayada es bien esponjosa.',
      action: 'suave'
    },
    {
      title: 'Ejes faciales, ojos y óvalo del hocico',
      instruction:
        'Bajá el eje vertical apenas corrido a la izquierda por la pose 3/4, cruzá la línea media de los ojos y situá dos círculos grandes junto al óvalo claro del hocico.',
      tip: 'Reservar ese óvalo amplio te garantiza que las manchas blancas queden simétricas.',
      action: 'suave'
    },
    {
      title: 'Triángulos de orejas con bordes anchos',
      instruction:
        'Sumá arriba dos triángulos grandes y algo redondeados para las orejas del panda rojo, inclinando la izquierda un poquito más hacia afuera.',
      tip: 'Las orejas de esta mascota son un poco más abiertas y separadas que las de un gato.',
      action: 'suave'
    },
    {
      title: 'Collar curvo y guía de la hojita',
      instruction:
        'Envolvé el cuello con una banda ovalada inclinada hacia la izquierda y colgá en el frente un óvalo puntiagudo inclinado para ubicar el dije de hojita.',
      tip: 'Apoyar la hojita un poco inclinada le aporta soltura y movimiento al pecho.',
      action: 'suave'
    },
    {
      title: 'Torso robusto y cuatro patas sentadas',
      instruction:
        'Armá el bloque compacto del cuerpo bajo el collar, bajá dos cápsulas gruesas para las patas delanteras y ubicá atrás el óvalo del muslo flexionado.',
      tip: 'Usá trazos cortos para sugerir el apoyo firme de las dos patas del frente.',
      action: 'suave'
    },
    {
      title: 'Óvalo alto de la cola y sombra',
      instruction:
        'Dibujá a la derecha un óvalo largo e inclinado hacia arriba para la cola tupida del panda rojo y marcá debajo una elipse punteada para la sombra.',
      tip: 'Esta cola grande equilibra toda la cabeza ancha en la composición.',
      action: 'suave'
    },
    {
      title: 'Ojos expresivos y pestañas cortas',
      instruction:
        'Con lápiz 2B suave redondeá ambos ojos, reforzá el párpado superior con una pestañita lateral y reservá dos o tres chispas blancas en cada iris.',
      tip: 'Mantené las pupilas bien centradas para lograr una mirada cálida y curiosa.',
      action: 'normal'
    },
    {
      title: 'Hocico blanco, nariz y cejas ovaladas',
      instruction:
        'Definí la naricita ovalada, la sonrisa serena en W suave, el borde inferior redondeado del hocico crema y las dos cejas ovaladas claras sobre los ojos.',
      tip: 'Esas cejas blancas son el sello inconfundible de la expresión del panda rojo.',
      action: 'normal'
    },
    {
      title: 'Cabeza y mechones en las mejillas',
      instruction:
        'Suavizá los ángulos superiores del cubo en 3/4 y abrí dos o tres piquitos mullidos en cada mejilla baja para armar el pelaje lateral característico.',
      tip: 'Alterná puntas cortitas y más salidas para romper la simetría artificial.',
      action: 'normal'
    },
    {
      title: 'Oreja izquierda con borde blanco peludo',
      instruction:
        'Bocetá la oreja izquierda bien abierta agregando un borde ancho para el pelaje blanco externo y tres pelitos sueltos saliendo del lado inferior.',
      tip: 'Dejá la base interior un poco abierta para que se funda con la frente.',
      action: 'normal'
    },
    {
      title: 'Oreja derecha y cavidad interna',
      instruction:
        'Trazá la oreja derecha en tres cuartos mostrando su ancho borde blanco, los mechoncitos inferiores y la curva oscura interna del pabellón.',
      tip: 'Revisá que ambas orejas queden firmes arriba de los costados del cubo.',
      action: 'normal'
    },
    {
      title: 'Collar verde y dije de hoja con nervadura',
      instruction:
        'Detallá la tira del collar alrededor del cuello, el arito chiquito en el frente y la hoja curva con una línea central y dos nervaduras finitas.',
      tip: 'Curvá apenas la nervadura central para que la hoja parezca real.',
      action: 'normal'
    },
    {
      title: 'Pecho oscuro y pata delantera izquierda',
      instruction:
        'Dibujá los pelitos en punta bajo el collar en el costado izquierdo y trazá la pata delantera izquierda con las marquitas cortas de sus deditos.',
      tip: 'Separar los dedos con dos líneas muy suaves deja la patita acolchada.',
      action: 'normal'
    },
    {
      title: 'Pata delantera derecha en primer plano',
      instruction:
        'Perfilá la pata derecha un poquito más ancha y cercana, cuidando el borde oscuro que sube hacia el pecho y la base redondeada de la garrita.',
      tip: 'Dejá un leve quiebre en la muñeca para sentir el apoyo sobre la hoja.',
      action: 'normal'
    },
    {
      title: 'Lomo canela y pata trasera flexionada',
      instruction:
        'Completá el contorno suave de la espalda, el muslo trasero doblado y la patita apoyada al costado bajo la cola.',
      tip: 'Marcá una curva sutil sobre el lomo para sugerir dónde cambia el tono del pelaje.',
      action: 'normal'
    },
    {
      title: 'Cola grande con anillos marcados',
      instruction:
        'Reemplazá el óvalo guía de atrás por una cola esponjosa con punta redondeada y trazá cuatro o cinco bandas curvas suaves para sus franjas alternadas.',
      tip: 'Curvá cada anillo siguiendo la cilindricidad de la cola.',
      action: 'normal'
    },
    {
      title: 'Entintado de ojos, nariz y sonrisa',
      instruction:
        'Con microfibra negra pasá en limpio las pestañas, el borde de ambos ojos cuidando sus brillos blancos, la naricita ovalada y la boquita dulce.',
      tip: 'Usá presión muy liviana en la sonrisa para no oscurecer demasiado el hocico blanco.',
      action: 'firme'
    },
    {
      title: 'Entintado de cabeza y mejillas peludas',
      instruction:
        'Entintá el contorno redondeado del cráneo y todos los mechones laterales de las mejillas con trazos fluidos que se afinen hacia la punta.',
      tip: 'Dejá la arista superior del cubo apenas insinuada para mantener suavidad.',
      action: 'firme'
    },
    {
      title: 'Entintado de ambas orejas esponjosas',
      instruction:
        'Pasá en limpio la silueta externa de ambas orejas y sus mechones blancos inferiores, reservando el trazo fino para las curvas interiores.',
      tip: 'Alivianar las líneas de adentro ayuda a leer mejor el contraste blanco y canela.',
      action: 'firme'
    },
    {
      title: 'Entintado del collar y hojita',
      instruction:
        'Repasá la tira del collar verde, la pequeña argolla colgante y la silueta de la hoja con sus nervaduras delicadas en el centro.',
      tip: 'Trazá la nervadura apenas apoyando la microfibra sobre el papel.',
      action: 'firme'
    },
    {
      title: 'Entintado de pecho y pata izquierda',
      instruction:
        'Remarcá los pelitos de transición en el costado del pecho, la pata delantera izquierda y sus deditos curvos sobre la línea del piso.',
      tip: 'Dejá pequeños cortes abiertos donde el pelaje se junta con el cuerpo.',
      action: 'firme'
    },
    {
      title: 'Entintado de pata derecha firme',
      instruction:
        'Delineá la pata frontal derecha en primer plano con su base redondeada y las curvas suaves que separan los tres deditos.',
      tip: 'Apoyá la mano con calma para que los dos lados de la pata queden parejos.',
      action: 'firme'
    },
    {
      title: 'Entintado de lomo y cola anillada',
      instruction:
        'Cerrá en tinta limpia el lomo, la patita trasera flexionada y todo el contorno de la cola esponjosa dejando suaves o sin tinta las rayas internas.',
      tip: 'Evitar tinta gruesa en los anillos hace que la transición de color sea súper natural.',
      action: 'firme'
    },
    {
      title: 'Borrado prolijo de líneas guía',
      instruction:
        'Una vez seca la microfibra, pasá la goma blanca con movimientos suaves por todo el dibujo hasta quitar las guías celestes y el grafito restante.',
      tip: 'Sostené el borde derecho del papel al borrar cerca de la cola grande.',
      action: 'goma'
    },
    {
      title: 'Frente canela y bordes blancos de orejas',
      instruction:
        'Pintá la frente, coronilla y centro oscuro de las orejas en naranja canela cálido, dejando crema los bordes peludos externos y durazno suave en la entrada.',
      tip: 'Respetá una pequeña luz clara en la arista superior del cubo.',
      action: 'color'
    },
    {
      title: 'Ojos espresso, franjas de mejillas y rubor',
      instruction:
        'Rellená ambos iris en marrón espresso con chispas blancas, dejá blancas las cejas y mejillas peludas, agregá las rayas rojizas bajo los ojos y difuminá rubor rosado.',
      tip: 'Las lágrimas canela suaves bajo cada ojo definen al instante al panda rojo.',
      action: 'color'
    },
    {
      title: 'Collar y hojita verde salvia',
      instruction:
        'Coloreá la cinta del collar y la hojita en verde salvia pastel, aplicando apenas un toque más oscuro en la base del cuello y a un lado de la nervadura.',
      tip: 'El verde suave resalta precioso contra todo el pelaje naranja canela.',
      action: 'color'
    },
    {
      title: 'Pecho y patas marrón chocolate',
      instruction:
        'Pintá el pecho central y las dos patas delanteras en chocolate cálido degradado, fundiendo suavemente la transición con el pelaje canela de los hombros.',
      tip: 'Trazos largos en dirección del pelaje evitan marcas rayadas en las patas.',
      action: 'color'
    },
    {
      title: 'Lomo canela y sombreado trasero',
      instruction:
        'Coloreá la espalda y la parte superior del muslo en canela cálido, degradando hacia chocolate suave en la base de la patita trasera.',
      tip: 'Asegurate de mantener un borde de luz en la curva alta del lomo.',
      action: 'color'
    },
    {
      title: 'Cola anillada y sombra del suelo',
      instruction:
        'Alterná franjas canela y crema a lo largo de la cola terminando en una punta marrón chocolate suave, y agregá la elipse gris debajo de las patas.',
      tip: 'Hacé coincidir el tono oscuro de la punta con el chocolate de las patitas.',
      action: 'color'
    }
  ],
  strokes: []
};
