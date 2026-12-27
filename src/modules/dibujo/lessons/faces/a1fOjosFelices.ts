import type { DrawingLesson } from '../../types';

const ANIME_MATERIALS = [
  'Lápiz celeste o HB suave',
  'Lápiz 2B y goma blanca',
  'Microfibra o marcador negro fino',
  'Lápices o marcadores de colores'
];

const SLUG = 'ojos-felices-pestanas';

/** Lección A1f: Ojos Felices con Pestañas (promovida desde A1-2 · 30 micro-pasos) */
export const A1F_LESSON: DrawingLesson = {
  id: 'anime-ojos-felices-pestanas',
  code: 'A1f',
  levelId: 'nivel-anime-caras',
  order: 31,
  title: 'Ojos Felices con Pestañas',
  subtitle: 'Par de ojos anime cerrados sonriendo con pestañas delicadas y rubor tibio',
  emoji: '✨',
  category: 'anime-caras',
  difficulty: 'Base',
  durationMinutes: 15,
  materials: ANIME_MATERIALS,
  coverImage: `./images/dibujo/anime/${SLUG}-paso-30.webp`,
  stepImages: Array.from({ length: 30 }, (_, i) => `./images/dibujo/anime/${SLUG}-paso-${i + 1}.webp`),
  steps: [
    {
      title: 'Eje central y línea horizontal de ojos',
      instruction:
        'Con lápiz celeste bien liviano trazá un eje vertical punteado en el medio de la hoja, una línea horizontal para apoyar los ojos y marquitas simétricas con un ojo de espacio libre en el centro.',
      tip: 'No aprietes el lápiz: medir ese espacio central te asegura que los dos ojos queden bien separados y parejos.',
      action: 'suave'
    },
    {
      title: 'Arcos guía de ambos ojos cerrados',
      instruction:
        'Sobre cada segmento lateral dibujá un arco sonriente hacia arriba con doble curva suave y sumá dos rayitas cortas saliendo hacia afuera para la dirección de las pestañas.',
      tip: 'Pensá en dos puentes alegres que se inclinan apenas hacia el centro para transmitir una risa genuina.',
      action: 'suave'
    },
    {
      title: 'Línea superior y curvas de las cejas',
      instruction:
        'Arriba marcá una línea horizontal punteada como tope y trazá dos grandes arcos despejados para ubicar las cejas bien elevadas.',
      tip: 'Subir las cejas abre la expresión y hace que el gesto feliz se sienta súper luminoso.',
      action: 'suave'
    },
    {
      title: 'Guías de los pliegues del párpado',
      instruction:
        'Trazá un arquito corto justo por encima de la mitad interna de cada ojo y ayudate con unas rayitas punteadas hasta el lagrimal.',
      tip: 'Ese pequeño pliegue doble le da profundidad delicada a los párpados sin recargar el dibujo.',
      action: 'suave'
    },
    {
      title: 'Óvalos guía del rubor en mejillas',
      instruction:
        'Debajo de los extremos exteriores de cada ojo dibujá una línea guía horizontal punteada y apoyá dos óvalos suaves y simétricos para el rubor.',
      tip: 'Fijate que ambos óvalos tengan el mismo ancho y caigan a la misma altura a los costados.',
      action: 'suave'
    },
    {
      title: 'Rombos guía de los cuatro destellos',
      instruction:
        'Completá el mapa celeste ubicando cuatro rombitos con cruz adentro: a la izquierda uno grande arriba y uno chico abajo; a la derecha uno chico arriba y uno grande abajo.',
      tip: '¡Impecable, Oli! Variar tamaños y alturas hace que los brillos se vean mágicos y nada rígidos.',
      action: 'suave'
    },
    {
      title: 'Ojo cerrado izquierdo y pestañas',
      instruction:
        'Con lápiz 2B suave bocetá la silueta curva del ojo izquierdo cerrado, engrosándola en el centro y sacando dos pestañas delicadas hacia afuera y una puntita abajo.',
      tip: 'Mové la muñeca con soltura para que el arco superior quede continuo y sin quiebres.',
      action: 'normal'
    },
    {
      title: 'Ojo cerrado derecho y pestañas',
      instruction:
        'Repetí la misma forma en espejo sobre el lado derecho, cuidando que la curva más alta y el largo de las pestañas exteriores coincidan con el ojo izquierdo.',
      tip: 'Entrecerrá apenas los ojos para comparar ambos lados de un solo vistazo.',
      action: 'normal'
    },
    {
      title: 'Pliegue del párpado izquierdo',
      instruction:
        'Dibujá la línea finita del pliegue superior acompañando la curva interna del ojo izquierdo, dejando un pequeño respiro blanco entre ambas.',
      tip: 'Hacé el trazo bien liviano: es un detalle sutil que no debe competir con las pestañas.',
      action: 'normal'
    },
    {
      title: 'Pliegue del párpado derecho',
      instruction:
        'Trazá el pliegue equivalente sobre la mitad interna del ojo derecho manteniendo la misma distancia y suavidad.',
      tip: 'Terminar la curva apenitas más fina hacia los extremos le da un acabado bien anime.',
      action: 'normal'
    },
    {
      title: 'Ceja arqueada izquierda',
      instruction:
        'Seguí la guía celeste superior para dibujar el contorno hueco de la ceja izquierda, más ancho cerca del centro y afinándose hasta una punta fina afuera.',
      tip: 'Conservar las dos curvas suaves te permite rellenar la ceja después sin salirte del borde.',
      action: 'normal'
    },
    {
      title: 'Ceja arqueada derecha',
      instruction:
        'Bocetá la ceja derecha en espejo, controlando que los dos inicios interiores queden exactamente frente a frente sobre el eje central.',
      tip: 'Si una punta bajó un poquito más que la otra, aprovechá ahora que el grafito se ajusta fácil.',
      action: 'normal'
    },
    {
      title: 'Contorno del rubor izquierdo',
      instruction:
        'Repasá bien suavito el borde ovalado de la mejilla izquierda para delimitar dónde irá el color tibio.',
      tip: 'Trazalo apenas perceptible para que después desaparezca sin dejar marcas duras.',
      action: 'normal'
    },
    {
      title: 'Contorno del rubor derecho',
      instruction:
        'Marcá con la misma liviandad el óvalo del rubor derecho siguiendo exactamente la altura y proporción del izquierdo.',
      tip: 'Los óvalos horizontales suaves hacen que las mejillas se vean redonditas y tiernas.',
      action: 'normal'
    },
    {
      title: 'Rayitas diagonales de ambos rubores',
      instruction:
        'Adentro de cada óvalo dibujá cuatro rayitas cortas inclinadas en paralelo, bien juntitas hacia la parte superior central.',
      tip: 'Incliná todas las rayitas en el mismo ángulo para que el gesto se lea prolijo y expresivo.',
      action: 'normal'
    },
    {
      title: 'Cuatro estrellitas de brillo',
      instruction:
        'Dentro de cada rombo celeste trazá las puntas curvas de los cuatro destellos de cuatro lados, afinando bien cada vértice.',
      tip: '¡Genial! Ya tenés todo el boceto en grafito completo y equilibrado para empezar a entintar.',
      action: 'normal'
    },
    {
      title: 'Tinta en el ojo izquierdo',
      instruction:
        'Tomá la microfibra negra y repasá con trazo seguro todo el contorno del ojo izquierdo cerrado y las puntitas afiladas de sus pestañas.',
      tip: 'Apoyá el costado de la mano sobre el papel para lograr curvas limpias de un solo envío.',
      action: 'firme'
    },
    {
      title: 'Tinta en el ojo derecho',
      instruction:
        'Delineá con el mismo pulso firme el ojo derecho y sus pestañas exteriores, respetando el grosor simétrico respecto al otro lado.',
      tip: 'Si girás apenitas la hoja hacia el lado más cómodo, la curva del arco sale mucho más pareja.',
      action: 'firme'
    },
    {
      title: 'Tinta en ambos pliegues superiores',
      instruction:
        'Pasá suavemente a tinta las dos líneas curvas de los pliegues arriba de cada ojo sin apretar demasiado la punta.',
      tip: 'Aligerar la presión en estos trazos los mantiene finitos y delicados.',
      action: 'firme'
    },
    {
      title: 'Tinta en las dos cejas arqueadas',
      instruction:
        'Entintá el borde exterior de la ceja izquierda y la derecha siguiendo con cuidado sus puntas afiladas hacia afuera.',
      tip: 'Asegurate de cerrar bien ambos extremos para prepararlas antes del color.',
      action: 'firme'
    },
    {
      title: 'Contorno fino en ambos rubores',
      instruction:
        'Marcá muy finito con la microfibra el contorno ovalado de los dos rubores sobre las líneas suaves de grafito.',
      tip: 'Recordá que estos óvalos son una referencia suave: trazalos sin recargar.',
      action: 'firme'
    },
    {
      title: 'Tinta en las rayitas de rubor',
      instruction:
        'Repasá con movimientos cortitos y rápidos las cuatro rayitas diagonales dentro de la mejilla izquierda y las cuatro de la derecha.',
      tip: 'Despegar la punta en el final de cada rayita evita que se formen puntitos de tinta.',
      action: 'firme'
    },
    {
      title: 'Tinta en los cuatro destellos',
      instruction:
        'Cerrá la etapa de entintado repasando los bordes curvos de las cuatro estrellitas alrededor de la mirada.',
      tip: '¡Último trazo firme! Esperá unos segundos a que seque bien la tinta antes de pasar la goma.',
      action: 'firme'
    },
    {
      title: 'Borrado suave de líneas celestes',
      instruction:
        'Pasá la goma blanca con delicadeza por toda la lámina para quitar las guías celestes y restos de lápiz, dejando únicamente el dibujo limpio sobre el papel crema.',
      tip: 'Sujetá la hoja con la otra mano para que no se doble mientras limpiás cerca de las pestañas.',
      action: 'goma'
    },
    {
      title: 'Relleno marrón suave de las cejas',
      instruction:
        'Pintá el interior de ambas cejas con un marrón chocolate cálido y parejo, respetando el contorno limpio que armaste.',
      tip: 'Un marrón cálido en vez de negro puro hace que la expresión resulte mucho más dulce y suave.',
      action: 'color'
    },
    {
      title: 'Intensidad espresso en las pestañas',
      instruction:
        'Rellená los dos arcos cerrados y las pestañas exteriores con un marrón espresso profundo para dar peso y contraste a la sonrisa de los ojos.',
      tip: 'Cubrí bien las puntitas más finas sin desbordar la curva exterior de cada pestaña.',
      action: 'color'
    },
    {
      title: 'Base de rubor durazno en mejillas',
      instruction:
        'Aplicá un tono durazno rosado bien tibio dentro de ambos óvalos de rubor, fundiendo suave el borde ovalado y dejando las rayitas bien nítidas encima.',
      tip: 'Usá trazos circulares livianos para lograr ese efecto aterciopelado en las mejillas.',
      action: 'color'
    },
    {
      title: 'Sombra del párpado y rayitas coral',
      instruction:
        'Sumá la media luna rosada suavecita arriba de la mitad interna de cada pliegue del párpado y teñí las ocho rayitas de las mejillas en coral tibio.',
      tip: 'Ese pequeño toque rosado en los párpados conecta súper armonioso con el color del rubor.',
      action: 'color'
    },
    {
      title: 'Destellos dorados a los costados',
      instruction:
        'Coloreá el interior de las cuatro estrellitas con amarillo manteca dorado bien luminoso para enmarcar la alegría de los ojos.',
      tip: 'Pintá desde el centro hacia las puntas así conservás los vértices finitos y brillantes.',
      action: 'color'
    },
    {
      title: 'Acabado cálido y destellos luminosos',
      instruction:
        'Suavizá los bordes oscuros integrándolos en un marrón cálido uniforme y dejá que los cuatro destellos dorados brillen sin contorno duro. ¡Tus ojos felices quedaron divinos!',
      tip: '¡Brillante, Oli! Probalos después en una cara completa cambiando la inclinación de las cejas para inventar nuevas emociones.',
      action: 'color'
    }
  ],
  strokes: []
};
