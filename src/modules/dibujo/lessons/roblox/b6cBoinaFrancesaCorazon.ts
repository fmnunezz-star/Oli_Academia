import type { DrawingLesson } from '../../types';

const ROBLOX_ACCESSORY_MATERIALS = [
  'Lápiz celeste o HB suave',
  'Lápiz 2B y goma blanca',
  'Microfibra o marcador negro fino',
  'Lápices o marcadores de colores'
];

const SLUG = 'accesorio-boina-francesa-corazon';

/** Lección B6c: Boina Francesa con Corazón (30 micro-pasos) */
export const B6C_LESSON: DrawingLesson = {
  id: `roblox-${SLUG}`,
  code: 'B6c',
  levelId: 'nivel-roblox-accesorios',
  order: 52,
  title: 'Boina Francesa con Corazón',
  subtitle: 'Boina clásica de lana en rosa viejo pastel con tallo superior, banda ribeteada y parche de corazón bordado',
  emoji: '🩷',
  category: 'roblox-accesorios',
  difficulty: 'Base',
  durationMinutes: 18,
  materials: ROBLOX_ACCESSORY_MATERIALS,
  coverImage: `./images/dibujo/roblox/${SLUG}-paso-30.webp`,
  stepImages: Array.from({ length: 30 }, (_, i) => `./images/dibujo/roblox/${SLUG}-paso-${i + 1}.webp`),
  steps: [
    {
      title: 'Eje inclinado y gran óvalo de la copa',
      instruction:
        'Con lápiz celeste suave trazá un eje apenas inclinado hacia la izquierda y envolvelo con un óvalo ancho y mullido para la copa principal de la boina.',
      tip: 'Inclinar todo el sombrero unos pocos grados ya le da ese aire parisino coqueto y canchero.',
      action: 'suave'
    },
    {
      title: 'Tallito superior y base frontal del ala',
      instruction:
        'Sobre el centro alto del óvalo marcá una curvita corta para el cabito de lana y trazá una línea arqueada abajo separando el volumen del borde.',
      tip: 'Dejá que la copa sobresalga bastante por los costados más allá de la banda de abajo.',
      action: 'suave'
    },
    {
      title: 'Grosor del ribete y abertura interior',
      instruction:
        'Duplicá la curva inferior para dar altura a la banda ajustada de la cabeza y completá una elipse suave mostrando el interior hueco de la boina.',
      tip: 'Mantener el lado izquierdo un poco más elevado hace que se vea en perspectiva natural.',
      action: 'suave'
    },
    {
      title: 'Encaje ovalado y eje del parche corazón',
      instruction:
        'En la cara izquierda frontal apoyá un óvalo pequeño dividido al medio por una línea punteada para ubicar el parche acolchado en forma de corazón.',
      tip: 'Posicionar el corazón de costado lo integra mejor con la caída asimétrica de la tela.',
      action: 'suave'
    },
    {
      title: 'Flujo de los gajos y pliegues superiores',
      instruction:
        'Desde la base del tallito sacá dos líneas suaves en abanico hacia los lados sugiriendo cómo se junta la lana antes de inflarse en la copa.',
      tip: 'Pensar la tela como un paraguas blandito ayuda a que los pliegues salgan convincentes.',
      action: 'suave'
    },
    {
      title: 'Pliegue lateral y sombra proyectada',
      instruction:
        'Sumá una guía curva corta sobre la derecha del parche y dibujá una elipse ancha y chata debajo de la boina para marcar su sombra flotante.',
      tip: 'Hacer la sombra un poco más ancha que la banda equilibra el volumen grande de la copa.',
      action: 'suave'
    },
    {
      title: 'Tallito de lana curvado en la cima',
      instruction:
        'Con lápiz de grafito definí el pequeño cabito tubular saliendo del centro de la boina, con su punta redondeada ligeramente doblada hacia la derecha.',
      tip: 'Marcá una rayita corta en la base para mostrar dónde se frunce la tela alrededor.',
      action: 'normal'
    },
    {
      title: 'Parche de corazón con borde de cuentas',
      instruction:
        'Dibujá el corazón crema bien simétrico sobre su eje, rodealo por fuera con una fila de bolitas diminutas doradas y sumá puntadas rectas en el borde interno.',
      tip: 'Alterná las puntaditas siguiendo el contorno para lograr el encanto de un bordado hecho a mano.',
      action: 'normal'
    },
    {
      title: 'Lomo superior izquierdo de la copa',
      instruction:
        'Trazá la curva inflada que baja desde el tallito hacia la izquierda sobrepasando suavemente la línea del corazón y abriendo el perfil acolchado.',
      tip: 'Una curva continua sin quiebres transmite enseguida la suavidad del fieltro grueso.',
      action: 'normal'
    },
    {
      title: 'Lomo superior derecho y volumen alto',
      instruction:
        'Construí el lado derecho de la copa con pliegues suaves y hondos que nacen del centro y descienden amplios hacia el costado más caído.',
      tip: 'Indicá apenas las crestas y depresiones para después reforzarlas con lápiz de color.',
      action: 'normal'
    },
    {
      title: 'Pliegues blandos alrededor del corazón',
      instruction:
        'Definí el borde inferior redondeado del frente izquierdo que abraza la base del parche de corazón y se junta en suaves arrugas sobre la banda.',
      tip: 'Los pliegues cortitos arriba del ribete le dan peso real a la lana caída.',
      action: 'normal'
    },
    {
      title: 'Caída ancha de la lana hacia la derecha',
      instruction:
        'Trazá el abultamiento grande de la mitad derecha bajando hasta plegarse sobre el costado de la banda con un par de hundimientos diagonales.',
      tip: 'Curvá los dobleces siguiendo el volumen circular para que la boina no parezca plana.',
      action: 'normal'
    },
    {
      title: 'Borde exterior derecho bien redondeado',
      instruction:
        'Cerrá la panza del sombrero en la derecha curvando con suavidad hacia adentro hasta encontrarse con el borde trasero de la banda de apoyo.',
      tip: 'Controlá que no quede puntiaguda: la lana debe lucir esponjosa en todo su contorno.',
      action: 'normal'
    },
    {
      title: 'Franja izquierda de la banda ribeteada',
      instruction:
        'Bocetá el tramo izquierdo del anillo de la base, redondeando la vuelta exterior y agregando rayitas verticales muy sutiles que sugieren el tejido.',
      tip: 'Sostené el grosor parejo mientras la banda gira hacia la derecha en perspectiva.',
      action: 'normal'
    },
    {
      title: 'Franja derecha y curva interna del hueco',
      instruction:
        'Completá el frente derecho de la banda y marcá el arco oscuro del interior de la boina junto con la fina vuelta del forro de tela.',
      tip: 'Mostrar el grosor del borde inferior diferencia al toque un accesorio tridimensional.',
      action: 'normal'
    },
    {
      title: 'Afinado de los pliegues y puntadas',
      instruction:
        'Repasá visualmente las proporciones entre el parche, el tallo y los pliegues suaves de la derecha, limpiando cualquier raya sobrante del boceto.',
      tip: 'Verificá que la línea interna del borde cierre bien en ambos extremos ovalados.',
      action: 'normal'
    },
    {
      title: 'Entintado del parche de corazón bordado',
      instruction:
        'Con microfibra negra pasá en limpio el corazón central, cada bolita chiquita del contorno dorado y las puntadas finitas que lo cosen a la boina.',
      tip: 'Trabajá despacio en las perlitas del borde para mantenerlas parejitas y redondas.',
      action: 'firme'
    },
    {
      title: 'Entintado del tallo y lomo izquierdo',
      instruction:
        'Entintá el cabito doblado en la cima, la caída suave izquierda de la copa y el arranque de los dos pliegues que salen del centro.',
      tip: 'Dejá más livianas las líneas de los pliegues internos para que no compitan con la silueta.',
      action: 'firme'
    },
    {
      title: 'Entintado del lado derecho de la copa',
      instruction:
        'Repasá el amplio arco derecho de la boina con pulso firme y sugerí los dobleces curvos de la tela con trazos finos y afinados en las puntas.',
      tip: 'Cortar las rayas de pliegues antes de tocar el borde conserva una lectura aireada.',
      action: 'firme'
    },
    {
      title: 'Entintado de la base frente al parche',
      instruction:
        'Definí el contorno inferior izquierdo que se apoya sobre la banda de la cabeza y los pequeños frunces cercanos al parche del corazón.',
      tip: 'Frená cada arruga justo antes de la tira inferior para respetar la superposición.',
      action: 'firme'
    },
    {
      title: 'Entintado del abultamiento bajo derecho',
      instruction:
        'Trazá en limpio la gran panza caída de la derecha hasta la unión con la esquina trasera del ribete, manteniendo la línea fluida y orgánica.',
      tip: 'Si se curva en un solo movimiento largo se nota enseguida la blandura de la tela.',
      action: 'firme'
    },
    {
      title: 'Entintado del frente del ribete izquierdo',
      instruction:
        'Pasá en limpio el borde delantero y el giro de la banda izquierda, marcando apenas el grosor del borde doblado hacia el interior.',
      tip: 'Evitá remarcar muy fuertes las rayitas del tejido para no recargar el sombrerito.',
      action: 'firme'
    },
    {
      title: 'Entintado de la abertura y borde final',
      instruction:
        'Completá el contorno derecho de la banda, el fondo curvo del hueco interior y la línea del doblez inferior dejando la tinta impecable.',
      tip: 'Revisá que ambas esquinas del ribete queden redondeadas y sin picos.',
      action: 'firme'
    },
    {
      title: 'Limpieza completa de líneas guía',
      instruction:
        'Borrá suavemente con la goma blanca todas las elipses celestes y restos de lápiz hasta dejar la boina nítida sobre el papel crema.',
      tip: 'Cuidá la zona de las cuentas chiquitas barriendo las virutas hacia afuera.',
      action: 'goma'
    },
    {
      title: 'Color crema y borde dorado del corazón',
      instruction:
        'Pintá el parche de corazón en crema cálido con un susurro de rubor en el borde, el pespunte en marrón suave y las bolitas en dorado pastel.',
      tip: 'Dejá un diminuto toque de luz blanca en cada bolita para sugerir su brillo metálico.',
      action: 'color'
    },
    {
      title: 'Base rosa viejo en la copa izquierda',
      instruction:
        'Coloreá la parte izquierda y superior de la boina en rosa pastel empolvado, trazando en dirección curva para imitar la textura suave del fieltro.',
      tip: 'Respetá zonas más claritas sobre los lomos iluminados que miran hacia arriba.',
      action: 'color'
    },
    {
      title: 'Sombras de los pliegues en la derecha',
      instruction:
        'Rellená la caída derecha de la copa y profundizá con rosa más intenso cada pliegue hundido, fundiendo bien las transiciones con lápiz suave.',
      tip: 'Trabajá en capas finitas para evitar marcas duras y lograr textura de lana esponjosa.',
      action: 'color'
    },
    {
      title: 'Tono rosa intenso en la banda inferior',
      instruction:
        'Pintá la franja ribeteada del frente con un rosa apenas más oscuro que la copa, conservando sutiles líneas verticales que insinuen el tejido.',
      tip: 'Dejá un filete finito de luz justo bajo la unión con la copa para dar relieve.',
      action: 'color'
    },
    {
      title: 'Profundidad dentro del hueco de la boina',
      instruction:
        'Sombreá la cara interior curva con rosa malva y marrón suave, intensificando el tono hacia el lado izquierdo donde menos entra la luz.',
      tip: 'Una abertura bien sombreada da la ilusión inmediata de que se puede poner sobre la cabeza.',
      action: 'color'
    },
    {
      title: 'Sombra en la base y toque parisino',
      instruction:
        'Rellená la elipse del suelo con grafito suave en trazos horizontales y comprobá que el corazón crema resalte lindo frente al rosa empolvado.',
      tip: 'Difuminar suavemente los bordes de la sombra termina de completar el aire delicado.',
      action: 'color'
    }
  ],
  strokes: []
};
