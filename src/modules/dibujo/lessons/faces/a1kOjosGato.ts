import type { DrawingLesson } from '../../types';

const ANIME_MATERIALS = [
  'Lápiz celeste o HB suave',
  'Lápiz 2B y goma blanca',
  'Microfibra o marcador negro fino',
  'Lápices o marcadores de colores'
];

const SLUG = 'ojos-gato-brillantes';

/** Lección A1k: Ojos de Gato Brillantes (promovida desde A1-8 · 30 micro-pasos) */
export const A1K_LESSON: DrawingLesson = {
  id: 'anime-ojos-gato-brillantes',
  code: 'A1k',
  levelId: 'nivel-anime-caras',
  order: 36,
  title: 'Ojos de Gato Brillantes',
  subtitle: 'Par de ojos anime almendrados verde esmeralda con mirada pícara felina',
  emoji: '🐱',
  category: 'anime-caras',
  difficulty: 'Base',
  durationMinutes: 16,
  materials: ANIME_MATERIALS,
  coverImage: `./images/dibujo/anime/${SLUG}-paso-30.webp`,
  stepImages: Array.from({ length: 30 }, (_, i) => `./images/dibujo/anime/${SLUG}-paso-${i + 1}.webp`),
  steps: [
    {
      title: 'Eje horizontal y línea media',
      instruction:
        'Con lápiz celeste suave trazá una línea horizontal larga y una vertical al medio, y marcá cuatro rayitas cortas para separar bien ambos ojos.',
      tip: 'Dejar un espacio parecido al ancho de un ojo en el centro logra una mirada equilibrada y simétrica.',
      action: 'suave'
    },
    {
      title: 'Marcos almendrados felinos',
      instruction:
        'Sobre las marcas guía dibujá dos formas almendradas suaves con la punta exterior levantada un poquito hacia arriba, bien estilo gatito.',
      tip: 'Inclinar la curva externa hacia arriba es el secreto para que la mirada se vea pícara y expresiva.',
      action: 'suave'
    },
    {
      title: 'Círculos guía de los iris',
      instruction:
        'Ubicá un círculo grande centrado en cada almendra, dejando un poquito más de aire blanco hacia las puntas de afuera.',
      tip: 'Si hacés los dos círculos del mismo tamaño, ambos ojos van a mirar exactamente hacia el frente.',
      action: 'suave'
    },
    {
      title: 'Pupilas verticales y marcas de luz',
      instruction:
        'Adentro de cada iris dibujá un óvalo vertical alargado para la pupila felina y dos circulitos suaves arriba a la izquierda para los brillos.',
      tip: 'No aprietes el lápiz: estas marcas celestes solo te guían para no tapar el brillo después.',
      action: 'suave'
    },
    {
      title: 'Arcos de cejas y pliegues',
      instruction:
        'Trazá arriba dos arcos suaves y elegantes para las cejas, más dos curvitas cortitas justo encima de la parte interna de cada ojo.',
      tip: 'Subí suavemente la parte media de las cejas para reforzar la expresión despierta y juguetona.',
      action: 'suave'
    },
    {
      title: 'Colitas aladas y óvalos del rubor',
      instruction:
        'Prolongá hacia afuera y arriba dos palitos guía para las pestañas aladas y dibujá dos óvalos suaves debajo de los ojos para ubicar el rubor.',
      tip: '¡Genial, Oli! Ya tenés el mapa celeste completo listo para empezar el boceto a lápiz.',
      action: 'suave'
    },
    {
      title: 'Contorno de la ceja izquierda',
      instruction:
        'Con lápiz grafito bocetá el contorno hueco de la ceja izquierda, más gruesita adentro y bien afinada en la cola exterior.',
      tip: 'Usá trazos largos y continuos en lugar de rayitas cortas para que el arco quede súper prolijo.',
      action: 'normal'
    },
    {
      title: 'Contorno de la ceja derecha',
      instruction:
        'Repetí la misma forma hueca y arqueada en la ceja derecha, buscando que ambos extremos internos queden a la misma altura.',
      tip: 'Alejá un segundo el cuaderno para comparar las dos cejas juntas antes de seguir.',
      action: 'normal'
    },
    {
      title: 'Pliegues de ambos párpados',
      instruction:
        'Dibujá los trazos curvos finitos de los pliegues superiores siguiendo las guías cortas que marcaste arriba de cada ojo.',
      tip: 'Este doble pliegue chiquito le da profundidad natural al párpado sin recargar el dibujo.',
      action: 'normal'
    },
    {
      title: 'Pestaña superior alada izquierda',
      instruction:
        'Trazá el contorno hueco de la banda gruesa de pestañas superiores en el ojo izquierdo, sacando la punta principal alada y dos piquitos arriba.',
      tip: 'Afilá bien las puntitas exteriores como si fueran pinceladas rápidas hacia arriba.',
      action: 'normal'
    },
    {
      title: 'Pestaña superior alada derecha',
      instruction:
        'Bocetá ahora la banda alada hueca en el ojo derecho en espejo con el izquierdo, cuidando el grosor del arco y los piquitos de la esquina.',
      tip: 'Mantener el centro del delineado más ancho abre todavía más la mirada felina.',
      action: 'normal'
    },
    {
      title: 'Pestañas inferiores y piquitos',
      instruction:
        'Marcá la curva finita del borde inferior de cada ojo y agregá afuera dos pestañitas chiquitas separadas en cada lado.',
      tip: 'No unas toda la línea inferior con la punta de afuera: dejar ese respiro blanco hace el ojo más luminoso.',
      action: 'normal'
    },
    {
      title: 'Bordes finales de ambos iris',
      instruction:
        'Repasá con lápiz el contorno redondeado de ambos iris dejando que la parte de arriba quede suavemente escondida bajo la pestaña.',
      tip: 'Cortar el borde superior debajo del párpado logra que el ojo se sienta vivo y relajado.',
      action: 'normal'
    },
    {
      title: 'Pupilas verticales de gatito',
      instruction:
        'Delineá con suavidad los dos óvalos verticales bien centrados en cada iris, con lados curvos y puntas redondeadas.',
      tip: 'Si hacés las pupilas finitas y verticales, al instante salta a la vista el aire de gatito.',
      action: 'normal'
    },
    {
      title: 'Contorno de brillos del iris',
      instruction:
        'Dibujá adentro de cada ojo el círculo grande de luz arriba a la izquierda, un puntito pegado al costado y un circulito chico abajo a la derecha.',
      tip: 'Poner el brillo principal del mismo lado en ambos ojos hace que la luz venga coherente y real.',
      action: 'normal'
    },
    {
      title: 'Rayitas diagonales del rubor',
      instruction:
        'Dentro de cada óvalo guía trazá cinco rayitas diagonales paralelas bien delicadas para sugerir el rubor de las mejillas.',
      tip: 'Hacé las líneas del borde exterior un poquito más cortas que las del medio para que se vean tiernas.',
      action: 'normal'
    },
    {
      title: 'Entintado de cejas y pliegues',
      instruction:
        'Con microfibra negra pasá en limpio el contorno hueco de ambas cejas y las líneas finitas de los pliegues superiores.',
      tip: 'Apoyá la mano con soltura y dejá sin rellenar las cejas todavía: les damos color más adelante.',
      action: 'firme'
    },
    {
      title: 'Tinta y relleno en pestaña izquierda',
      instruction:
        'Delineá con firmeza la banda superior del ojo izquierdo y rellenala toda de negro parejo, afinando bien el ala y cada piquito.',
      tip: 'Rellenar la pestaña gruesa de una vez le da un contraste anime súper nítido a la mirada.',
      action: 'firme'
    },
    {
      title: 'Tinta y relleno en pestaña derecha',
      instruction:
        'Hacé lo mismo en el ojo derecho: entintá con precisión el contorno alado y rellená toda la franja superior sin salirte.',
      tip: 'Controlá que ambas puntas aladas terminen igual de finitas y levantadas.',
      action: 'firme'
    },
    {
      title: 'Entintado de pestañas inferiores',
      instruction:
        'Pasá la microfibra por la línea curva inferior de cada ojo y por las pestañitas cortas externas con un trazo liviano.',
      tip: 'Usá menos presión que arriba para que la parte inferior se sienta suave y delicada.',
      action: 'firme'
    },
    {
      title: 'Entintado del borde de los iris',
      instruction:
        'Entintá en limpio el contorno curvo de ambos iris conectándolo prolijamente con la pestaña superior e inferior.',
      tip: 'Girar apenas la hoja te ayuda a que la curva larga del iris te salga sin temblar.',
      action: 'firme'
    },
    {
      title: 'Entintado de pupilas y brillos',
      instruction:
        'Pasá tinta fina por los dos óvalos verticales de las pupilas y por todos los circulitos de brillo dentro de cada iris.',
      tip: 'Dejá que la tinta se seque un segundo antes de apoyar la mano sobre el centro del ojo.',
      action: 'firme'
    },
    {
      title: 'Entintado de rayitas del rubor',
      instruction:
        'Repasá suavemente con trazo finito las diagonales de rubor debajo de cada ojo para terminar toda la línea de tinta.',
      tip: 'Un toque liviano en las mejillas mantiene el foco principal en los ojos brillantes.',
      action: 'firme'
    },
    {
      title: 'Limpieza de guías celestes',
      instruction:
        'Esperá a que seque bien la tinta y borrá con goma blanca todas las guías celestes y restos de lápiz hasta dejar el papel limpio.',
      tip: 'Pasá la goma siempre en una sola dirección para no arrugar la hoja cerca de las pestañas.',
      action: 'goma'
    },
    {
      title: 'Esclera blanca y sombras suaves',
      instruction:
        'Pintá el blanco de los ojos agregando una franja gris lavanda bien suave arriba bajo la pestaña, y sombreá el pliegue del párpado con durazno claro.',
      tip: 'Esa sombrita lavanda arriba es un truco anime clásico para darle volumen al globo ocular.',
      action: 'color'
    },
    {
      title: 'Base verde esmeralda en iris',
      instruction:
        'Rellená todo el interior de ambos iris con una capa plana y pareja de verde esmeralda medio, dejando visibles los contornos de pupila y brillos.',
      tip: 'Coloreá en circulitos suaves para que el tono esmeralda quede liso y sin rayas.',
      action: 'color'
    },
    {
      title: 'Sombra superior y pupilas oscuras',
      instruction:
        'Oscurecé la mitad superior y el anillo externo de cada iris con verde bosque profundo, y rellená las pupilas felinas de verde muy oscuro.',
      tip: 'Oscurecer arriba debajo de la pestaña hace que la zona inferior parezca brillar como una gema.',
      action: 'color'
    },
    {
      title: 'Brillo luminoso verde menta',
      instruction:
        'Aplicá un degradé brillante verde menta claro en la medialuna inferior de ambos iris para encender la luz interna de la mirada.',
      tip: 'Dejá que el verde claro abrace por abajo a la pupila oscura para lograr el efecto cristalino.',
      action: 'color'
    },
    {
      title: 'Destellos blancos y tono en cejas',
      instruction:
        'Dejá relucir en blanco puro todos los brillos y puntitos de luz de los ojos, rellená las cejas de marrón chocolate y suavizá el negro de las pestañas al mismo tono cálido.',
      tip: 'Usar marrón oscuro en vez de negro puro vuelve el resultado mucho más dulce y armonioso.',
      action: 'color'
    },
    {
      title: 'Rubor durazno y toque final',
      instruction:
        'Difuminá un rubor durazno rosado bien suavecito sobre ambas mejillas y teñí con rosa cálido las rayitas diagonales para terminar tus ojos de gato.',
      tip: '¡Espectacular, Oli! Mirá cómo brillan esos ojos esmeralda con luz propia.',
      action: 'color'
    }
  ],
  strokes: []
};
