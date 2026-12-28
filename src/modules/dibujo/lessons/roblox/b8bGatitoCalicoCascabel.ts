import type { DrawingLesson } from '../../types';

const ROBLOX_PET_MATERIALS = [
  'Lápiz celeste o HB suave',
  'Lápiz 2B y goma blanca',
  'Microfibra o marcador negro fino',
  'Lápices o marcadores de colores'
];

const SLUG = 'mascota-gatito-calico-cascabel';

/** Lección B8b: Gatito Calico con Cascabel (30 micro-pasos) */
export const B8B_LESSON: DrawingLesson = {
  id: 'roblox-mascota-gatito-calico-cascabel',
  code: 'B8b',
  levelId: 'nivel-roblox-mascotas',
  order: 71,
  title: 'Gatito Calico con Cascabel',
  subtitle: 'Gatito blocky-chibi tricolor con manchas durazno y gris cálido, bigotes finos y cascabel dorado',
  emoji: '🐈',
  category: 'roblox-mascotas',
  difficulty: 'Base',
  durationMinutes: 20,
  materials: ROBLOX_PET_MATERIALS,
  coverImage: `./images/dibujo/roblox/${SLUG}-paso-30.webp`,
  stepImages: Array.from({ length: 30 }, (_, i) => `./images/dibujo/roblox/${SLUG}-paso-${i + 1}.webp`),
  steps: [
    {
      title: 'Cabeza cuadrada muy redondeada',
      instruction:
        'Dibujá en lápiz celeste un bloque ancho con esquinas súper suaves en la zona superior de la hoja para armar la cabecita del gatito calico.',
      tip: 'Buscá un ancho generoso en las mejillas porque eso le da el aspecto tierno tipo Adopt Me.',
      action: 'suave'
    },
    {
      title: 'Ejes del rostro, ojos y hocico',
      instruction:
        'Trazá la vertical central levemente inclinada hacia la izquierda, cruzá la horizontal media para situar los dos círculos oculares y marcá un óvalo bajo para la boquita felina.',
      tip: 'Dejar ambos ojos a la misma altura garantiza una sonrisa bien equilibrada.',
      action: 'suave'
    },
    {
      title: 'Orejas triangulares de gatito',
      instruction:
        'Ubicá dos triángulos altos y apenas redondeados sobre las esquinas del cráneo, abriendo la oreja derecha un poquito más por la vista 3/4.',
      tip: 'Respetá una buena separación entre las dos bases para mantener la silueta dulce.',
      action: 'suave'
    },
    {
      title: 'Collar curvo y círculo del cascabel',
      instruction:
        'Envolvé el cuello con una banda ovalada inclinada siguiendo el cuerpo y colgá justo al frente un circulito mediano para el cascabel.',
      tip: 'Apoyar el círculo del cascabel pegadito a la curva del collar evita que parezca flotando.',
      action: 'suave'
    },
    {
      title: 'Torso compacto y patitas delanteras',
      instruction:
        'Armá debajo del collar un cuerpo regordete tipo cilindro inclinado, bajá dos cápsulas gruesas para las patas frontales y marcá el óvalo del muslo trasero.',
      tip: 'Mantené las patitas cortitas y juntas para conservar el aire de cachorrito.',
      action: 'suave'
    },
    {
      title: 'Cola curva, bigotes y sombra base',
      instruction:
        'Trazá la curva de la cola rodeando el costado hacia el frente, dos guías cortitas de bigotes por mejilla y la elipse amplia del apoyo en el suelo.',
      tip: 'Prolongá la sombra hasta envolver toda la punta esponjosa de la cola.',
      action: 'suave'
    },
    {
      title: 'Ojos grandes con brillos felinos',
      instruction:
        'Con grafito suave perfilá los dos ojos circulares, engrosá apenas el borde superior sumando pestañitas cortas en los extremos y dejá listos los brillos internos.',
      tip: 'Incluí dos puntitos luminosos opuestos dentro de cada pupila para dar vida.',
      action: 'normal'
    },
    {
      title: 'Nariz triangular, boquita en W y bigotes',
      instruction:
        'Dibujá la naricita rosa con forma de triángulo blando, sacá debajo la clásica sonrisa en W del gatito y trazá tres bigotes curvos muy finitos en cada mejilla.',
      tip: 'Soltá la muñeca al trazar cada bigote para que se afine hacia la punta.',
      action: 'normal'
    },
    {
      title: 'Contorno de cabeza y divisiones calico',
      instruction:
        'Definí las mejillas rechonchas y la frente suave, e insinuá con líneas livianitas los bordes curvos donde después irán la mancha durazno y la mancha parda.',
      tip: 'Las curvas suaves de las manchas acompañan la redondez de la frente.',
      action: 'normal'
    },
    {
      title: 'Oreja izquierda y mechoncitos internos',
      instruction:
        'Bocetá la oreja izquierda con la punta suavizada, dibujá la parte interna triangular y marcá un par de pelitos cortitos en la esquina inferior.',
      tip: 'Incliná la oreja apenas hacia afuera para lograr frescura en la postura.',
      action: 'normal'
    },
    {
      title: 'Oreja derecha más ancha en 3/4',
      instruction:
        'Trazá la oreja derecha mostrando su perfil lateral peludito y cerrá la curva interior dejando el borde superior un poquito más grueso.',
      tip: 'Compará ambas puntas con la mirada para que queden parejas en altura.',
      action: 'normal'
    },
    {
      title: 'Collar y detalle del cascabel redondo',
      instruction:
        'Detallá los bordes del collar con su argollita frontal, dibujá la hendidura horizontal del cascabel y sumá la ranura vertical con el puntito inferior.',
      tip: 'Con solo dos curvas cruzadas y un puntito el cascabel ya parece metálico.',
      action: 'normal'
    },
    {
      title: 'Pecho suave y pata delantera izquierda',
      instruction:
        'Marcá los pelitos del pecho que asoman junto al costado y bajá la patita delantera izquierda un poquito atrás con las rayitas de sus deditos.',
      tip: 'Insinuá también la puntita de la pata trasera derecha que se ve al fondo.',
      action: 'normal'
    },
    {
      title: 'Pata delantera derecha redondeada',
      instruction:
        'Trazá la pata frontal derecha más al frente y redondeada, separándola con suavidad del vientre blanco y cerrando los tres dedos con curvas chiquitas.',
      tip: 'Cuidá que ambos apoyos queden casi alineados sobre el mismo plano horizontal.',
      action: 'normal'
    },
    {
      title: 'Lomo con manchas y patita trasera',
      instruction:
        'Completá el contorno del lomo, dibujá el muslo trasero recogido y marcá suavemente las formas redondeadas de las manchas calico en la espalda y la cadera.',
      tip: 'Dejá que las manchas abracen la curva del costado para enfatizar el volumen.',
      action: 'normal'
    },
    {
      title: 'Cola esponjosa enrollada al frente',
      instruction:
        'Dibujá la cola curva saliendo detrás del muslo y descansando delante con punta blanca redondeada, separando con líneas suaves sus futuras franjas de color.',
      tip: 'Engrosá apenas la punta redondeada para que se vea bien mullida.',
      action: 'normal'
    },
    {
      title: 'Entintado de ojos, nariz y sonrisa W',
      instruction:
        'Con microfibra negra repasá los ojos brillantes preservando los destellos blancos, las pestañas cortas, la naricita triangular y la boquita en forma de W.',
      tip: 'Usá un trazo ultra fino en la sonrisa para no recargar el centro de la cara.',
      action: 'firme'
    },
    {
      title: 'Entintado de cabeza y bigotes finos',
      instruction:
        'Pasá en limpio el contorno redondeado de la cara y los tres bigotes delicados de cada costado con trazos rápidos y livianos.',
      tip: 'Evitá entintar fuerte los límites de las manchas del pelaje: eso queda mejor pintado directamente.',
      action: 'firme'
    },
    {
      title: 'Entintado de ambas orejas felinas',
      instruction:
        'Definí con tinta pareja el contorno exterior de las dos orejas y los pelitos internos usando apenas la punta de la microfibra.',
      tip: 'Un ligero doble borde en la punta externa le aporta grosor de oreja real.',
      action: 'firme'
    },
    {
      title: 'Entintado del collar y cascabel',
      instruction:
        'Remarcá el collar alrededor del cuello, el arito metálico y la esfera del cascabel con su banda central, la ranura vertical y el agujerito.',
      tip: 'Girar ligeramente el papel te ayuda a lograr el círculo del cascabel bien parejito.',
      action: 'firme'
    },
    {
      title: 'Entintado de pecho y pata izquierda',
      instruction:
        'Entintá el borde peludo del pecho, la patita izquierda completa con sus dedos y el borde de la pata trasera derecha que asoma.',
      tip: 'Frená la línea de la pata justo antes de tocar el pecho para sugerir pelaje.',
      action: 'firme'
    },
    {
      title: 'Entintado de pata delantera derecha',
      instruction:
        'Pasá en limpio la pata frontal más cercana con su base redondeada y las dos curvas chiquitas que dividen los tres deditos.',
      tip: 'Mantené el mismo grosor de tinta que usaste en el contorno de la cabeza.',
      action: 'firme'
    },
    {
      title: 'Entintado de lomo y cola curva',
      instruction:
        'Entintá la espalda redondeada, el muslo trasero recogido y toda la silueta de la cola abrazando el frente de las patitas.',
      tip: 'No entintes las franjas internas de la cola: reservá esas separaciones para el color.',
      action: 'firme'
    },
    {
      title: 'Limpieza de todas las guías previas',
      instruction:
        'Con la goma blanca borrá delicadamente las líneas celestes y el grafito restante para que el gatito calico quede reluciente sobre la hoja crema.',
      tip: 'Pasá la goma siguiendo el sentido de los bigotes para no arrugar esa zona.',
      action: 'goma'
    },
    {
      title: 'Mancha durazno y oreja izquierda',
      instruction:
        'Rellená la oreja izquierda y la gran mancha curva de la frente en naranja durazno pastel suave, dejando blanca la franja central y rosado el interior de la oreja.',
      tip: 'Sombreá con trazos inclinados y presión muy pareja para lograr textura de lápiz.',
      action: 'color'
    },
    {
      title: 'Mancha chocolate grisáceo y oreja derecha',
      instruction:
        'Coloreá la oreja derecha y la mancha amplia de la sien en gris topo cálido muy suave, agregando rosado pastel adentro de la oreja derecha.',
      tip: 'Dejá el borde superior con un brillo clarito para marcar el plano de la cabeza.',
      action: 'color'
    },
    {
      title: 'Ojos espresso, nariz rosa y rubor',
      instruction:
        'Pintá el interior de los ojos en marrón espresso cuidando los brillos, rellená la naricita de rosa bebé y difuminá rubor cálido bajo las mejillas.',
      tip: 'El rubor sutil bajo los bigotes ilumina toda la expresión dulce del gatito.',
      action: 'color'
    },
    {
      title: 'Collar rosa coral y cascabel dorado',
      instruction:
        'Coloreá el collar en rosa coral pastel y pintá el cascabel con amarillo miel dorado dejando un circulito blanco de brillo metálico en el costado izquierdo.',
      tip: 'Oscurecé apenas debajo de la banda central del cascabel para darle redondez.',
      action: 'color'
    },
    {
      title: 'Sombras crema en pecho y patitas',
      instruction:
        'Mantené blanco crema el resto del cuerpo y aplicá gris cálido súper liviano bajo el mentón, entre las patas delanteras y sobre la pancita.',
      tip: 'Usar apenas sombreado en el pelaje blanco destaca mucho más las manchas de color.',
      action: 'color'
    },
    {
      title: 'Manchas del lomo, cola y sombra',
      instruction:
        'Sumá las manchas durazno y gris topo en la espalda y las franjas de la cola dejando la puntita blanca, y cerrá con la sombra gris suave en el suelo.',
      tip: 'Revisá que el brillo dorado del cascabel resalte limpio frente al pecho claro.',
      action: 'color'
    }
  ],
  strokes: []
};
