import type { DrawingLesson } from '../../types';

const ROBLOX_PET_MATERIALS = [
  'Lápiz celeste o HB suave',
  'Lápiz 2B y goma blanca',
  'Microfibra o marcador negro fino',
  'Lápices o marcadores de colores'
];

const SLUG = 'mascota-pinguino-gorrito-azul';

/** Lección B8i: Pingüino con Gorrito Azul (30 micro-pasos) */
export const B8I_LESSON: DrawingLesson = {
  id: 'roblox-mascota-pinguino-gorrito-azul',
  code: 'B8i',
  levelId: 'nivel-roblox-mascotas',
  order: 78,
  title: 'Pingüino con Gorrito Azul',
  subtitle: 'Pingüino regordete chibi con gorro celeste tejido a trenzas, pompón blanco y patitas palmeadas',
  emoji: '🐧',
  category: 'roblox-mascotas',
  difficulty: 'Base',
  durationMinutes: 20,
  materials: ROBLOX_PET_MATERIALS,
  coverImage: `./images/dibujo/roblox/${SLUG}-paso-30.webp`,
  stepImages: Array.from({ length: 30 }, (_, i) => `./images/dibujo/roblox/${SLUG}-paso-${i + 1}.webp`),
  steps: [
    {
      title: 'Óvalo redondeado de la cabeza',
      instruction:
        'En la parte media-alta trazá con lápiz celeste un óvalo horizontal ancho y simpático para la cabeza redondita del pingüino bebé.',
      tip: 'Dejá bastante margen arriba para el gorro tejido y su pompón esponjoso.',
      action: 'suave'
    },
    {
      title: 'Ejes del rostro, ojos y pico',
      instruction:
        'Bajá una curva vertical algo corrido a la izquierda por la pose 3/4, cruzá la línea ocular y ubicá los dos círculos de ojos junto al rombo central del pico.',
      tip: 'Poner el pico justo sobre el cruce de los ejes centra toda la expresión.',
      action: 'suave'
    },
    {
      title: 'Cúpula del gorrito, borde y pompón',
      instruction:
        'Apoyá sobre la cabeza una cúpula inclinada hacia la derecha, sumá una banda gruesa curva como puño doblado y un círculo grande arriba para el pompón.',
      tip: 'Inclinar apenitas el gorro le aporta frescura y onda de dibujo animado.',
      action: 'suave'
    },
    {
      title: 'Cuerpo tipo huevo y pancita blanca',
      instruction:
        'Bajá un óvalo bien gordito como un huevo sentado debajo de la cabeza y trazá dentro otro óvalo más angosto desplazado a la izquierda para la pancita.',
      tip: 'La silueta en pera o huevo hace que el pingüino se sienta súper achuchable.',
      action: 'suave'
    },
    {
      title: 'Aletas laterales abiertas',
      instruction:
        'Sacá desde ambos hombros dos cápsulas cortas inclinadas hacia afuera y abajo como si el pingüino balanceara los brazos contento.',
      tip: 'La aleta derecha puede quedar apenas más larga por la vista en tres cuartos.',
      action: 'suave'
    },
    {
      title: 'Patitas palmeadas y sombra en el suelo',
      instruction:
        'Agregá dos óvalos abiertos hacia adelante para las patitas naranjas sentadas y encerrá el apoyo con una elipse punteada debajo del cuerpo.',
      tip: 'Dejar la patita derecha un poquito más baja refuerza el ángulo 3/4.',
      action: 'suave'
    },
    {
      title: 'Ojos grandes con brillos estrellados',
      instruction:
        'Con grafito suave perfilá ambos ojos redondos bien separados y reservá dos chispitas blancas en cada iris oscuro sin necesidad de pestañas largas.',
      tip: 'Unos ojos limpios y bien redonditos van perfecto con los pingüinos chibi.',
      action: 'normal'
    },
    {
      title: 'Pico suave y redondeado',
      instruction:
        'Transformá el rombo guía en un piquito triangular blando de puntas redondas y trazá en el centro la línea curva que separa la parte superior e inferior.',
      tip: 'Curvá apenas la comisura hacia arriba para insinuar una sonrisa dulce.',
      action: 'normal'
    },
    {
      title: 'Antifaz blanco en forma de corazón',
      instruction:
        'Definí el contorno suave de las mejillas y dibujá alrededor de cada ojo el doble arco del antifaz crema que baja a encontrarse en la frente.',
      tip: 'Bajá la punta del arco entre los ojos justo encima del pico.',
      action: 'normal'
    },
    {
      title: 'Puño acanalado del gorrito azul',
      instruction:
        'Detallá el borde doblado del gorro con líneas verticales curvas y paralelas que acompañen la redondez de la frente de izquierda a derecha.',
      tip: 'Curvar las rayitas hacia afuera en cada borde crea volumen 3D inmediato.',
      action: 'normal'
    },
    {
      title: 'Trenzas tejidas en la copa del gorro',
      instruction:
        'Dividí la copa del gorrito en franjas hacia el pompón y dibujá en cada banda pequeños eslabones diagonales entrelazados simulando punto trenzado de lana.',
      tip: 'No hace falta que cada puntada sea perfecta: el ritmo parejo genera el efecto tejido.',
      action: 'normal'
    },
    {
      title: 'Pompón esponjoso de lana',
      instruction:
        'Reemplazá el círculo guía de la punta por un pompón repleto de nubecitas chiquitas y pelitos irregulares todo alrededor.',
      tip: 'Alterná curvas cortas y pequeñas puntas suaves para que parezca lana de verdad.',
      action: 'normal'
    },
    {
      title: 'Cuerpo regordete y pancita curva',
      instruction:
        'Perfilá los costados redondeados del cuerpo, la pequeña colita en punta que asoma abajo a la derecha y la curva amplia del vientre blanco.',
      tip: 'Usá un solo trazo largo por cada lado del cuerpo para mantener la forma suave.',
      action: 'normal'
    },
    {
      title: 'Aleta izquierda ligeramente abierta',
      instruction:
        'Bocetá la aleta izquierda afinándose hacia la punta redondeada y nacida suavemente bajo la curvatura de la mejilla.',
      tip: 'Sumá una curvita fina adentro cerca de la axila para separarla del pecho.',
      action: 'normal'
    },
    {
      title: 'Aleta derecha en perspectiva',
      instruction:
        'Dibujá la aleta derecha más ancha en su base sobre el costado pizarra y terminada en una puntita blanda algo separada del cuerpo.',
      tip: 'Incliná la aleta hacia afuera al mismo ángulo que la izquierda para dar equilibrio.',
      action: 'normal'
    },
    {
      title: 'Patitas palmeadas con tres dedos',
      instruction:
        'Convertí los óvalos inferiores en patitas palmeadas anchas con tres ondas en la punta superior y lados suaves apoyados sobre la sombra.',
      tip: 'Separar apenas la base entre las dos patitas deja ver el final de la pancita.',
      action: 'normal'
    },
    {
      title: 'Entintado de ojos y piquito',
      instruction:
        'Con microfibra negra pasá en limpio los ojos oscuros conservando sus brillos blancos y delineá el pico suave junto con su línea divisoria central.',
      tip: 'Rellená bien el fondo oscuro de cada ojo dejando nitidez en los puntos de luz.',
      action: 'firme'
    },
    {
      title: 'Entintado de cabeza y antifaz crema',
      instruction:
        'Entintá el borde redondeado de las mejillas y trazá suavemente el doble arco del antifaz blanco que enmarca ambos ojos.',
      tip: 'Podés usar una presión un poquito menor en la línea del antifaz para suavizarla.',
      action: 'firme'
    },
    {
      title: 'Entintado del puño doblado del gorro',
      instruction:
        'Remarcá el contorno del borde acanalado abrazando la cabeza y trazá las rayas verticales curvas con pulso liviano.',
      tip: 'Dejá algunas rayitas interrumpidas en el centro para no recargar el tejido.',
      action: 'firme'
    },
    {
      title: 'Entintado de trenzas y pompón',
      instruction:
        'Pasá en limpio la silueta externa de la copa del gorrito, los trazos suaves de sus trenzas de lana y el contorno mullido del pompón.',
      tip: 'Usá la punta finita de la microfibra en las texturas del tejido para mantener armonía.',
      action: 'firme'
    },
    {
      title: 'Entintado de cuerpo y pancita',
      instruction:
        'Delineá el vientre redondeado, la base curva entre las patas, la espalda y la pequeña colita puntiaguda atrás a la derecha.',
      tip: 'Respetá los cortes donde luego pasarán las patitas palmeadas en primer plano.',
      action: 'firme'
    },
    {
      title: 'Entintado de las dos aletas',
      instruction:
        'Repasá ambas aletas laterales cuidando sus puntas suaves y el pliegue curvo que las conecta con el cuerpo regordete.',
      tip: 'Un contorno continuo y parejo en cada aleta destaca la simpatía del gesto.',
      action: 'firme'
    },
    {
      title: 'Entintado de las patitas palmeadas',
      instruction:
        'Entintá las dos patitas palmeadas con sus tres deditos ondulados y reforzá apenas el apoyo inferior sobre el suelo.',
      tip: 'Dejá la separación del talón bien redondita para darle peso real.',
      action: 'firme'
    },
    {
      title: 'Borrado total de las líneas guía',
      instruction:
        'Cuando la tinta esté completamente seca, pasá la goma blanca por todo el dibujo hasta quitar las guías celestes y restos de lápiz.',
      tip: 'Borrá suavecito sobre el tejido del gorro para no dañar el papel.',
      action: 'goma'
    },
    {
      title: 'Pompón blanco con sombra fría',
      instruction:
        'Dejá casi todo el pompón en color papel crema y sombreá muy tenue en gris celeste en la base derecha para simular volumen de lana esponjosa.',
      tip: 'Cuanto más claro dejes el pompón, más contrastará con el gorrito azul.',
      action: 'color'
    },
    {
      title: 'Gorrito celeste tejido con relieve',
      instruction:
        'Pintá el gorro y su borde doblado en celeste pastel suave, intensificando el azul entre las trenzas y a los costados del puño acanalado.',
      tip: 'Aplicá sombreado vertical suave en las ranuras del borde para destacar el tejido.',
      action: 'color'
    },
    {
      title: 'Antifaz, ojos espresso, pico y rubor',
      instruction:
        'Coloreá la zona oscura de la cabeza en gris pizarra azulado, los ojos en marrón espresso con chispas blancas, el pico en durazno dorado y rubor rosado en mejillas.',
      tip: 'Dejá la parte superior del pico más luminosa para darle brillo.',
      action: 'color'
    },
    {
      title: 'Plumaje pizarra y pancita crema',
      instruction:
        'Rellená el lomo y la colita en gris pizarra pastel dejando el centro de la pancita crema con apenas sombra gris suave en los bordes internos.',
      tip: 'Trazos largos siguiendo la curva del cuerpo evitan rayitas cruzadas.',
      action: 'color'
    },
    {
      title: 'Aletas gris pizarra con luz suave',
      instruction:
        'Pintá ambas aletas en gris pizarra azulado un poquito más intenso cerca de las puntas y con leve reflejo claro en el borde superior.',
      tip: 'Esa luz superior despega las aletas del cuerpo oscuro.',
      action: 'color'
    },
    {
      title: 'Patitas naranjas y sombra final',
      instruction:
        'Coloreá ambas patitas palmeadas en naranja durazno cálido con sombra suave abajo y terminá con la elipse gris clara en el piso.',
      tip: 'El naranja de las patitas y el pico combina genial con el celeste del gorro.',
      action: 'color'
    }
  ],
  strokes: []
};
