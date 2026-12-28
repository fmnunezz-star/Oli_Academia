import type { DrawingLesson } from '../../types';

const ROBLOX_ACCESSORY_MATERIALS = [
  'Lápiz celeste o HB suave',
  'Lápiz 2B y goma blanca',
  'Microfibra o marcador negro fino',
  'Lápices o marcadores de colores'
];

const SLUG = 'accesorio-bolso-nube-arcoiris';

/** Lección B6j: Bolso Nube con Arcoíris (30 micro-pasos) */
export const B6J_LESSON: DrawingLesson = {
  id: `roblox-${SLUG}`,
  code: 'B6j',
  levelId: 'nivel-roblox-accesorios',
  order: 59,
  title: 'Bolso Nube con Arcoíris',
  subtitle: 'Carterita Roblox de nube mullida con carita bordada feliz, cierre superior, estrella dorada y correa arcoíris',
  emoji: '🌈',
  category: 'roblox-accesorios',
  difficulty: 'Base',
  durationMinutes: 18,
  materials: ROBLOX_ACCESSORY_MATERIALS,
  coverImage: `./images/dibujo/roblox/${SLUG}-paso-30.webp`,
  stepImages: Array.from({ length: 30 }, (_, i) => `./images/dibujo/roblox/${SLUG}-paso-${i + 1}.webp`),
  steps: [
    {
      title: 'Eje central y arco alto de la correa',
      instruction:
        'Con lápiz celeste suave marcá un eje vertical en el medio de la hoja y trazá un lazo alto y elegante que guíe la correa arcoíris.',
      tip: 'Dejá bastante margen arriba del borde para que el arco entre entero con aire cómodo.',
      action: 'suave'
    },
    {
      title: 'Gran elipse guía del cuerpo nube',
      instruction:
        'En la mitad inferior dibujá una elipse ancha y mullida donde se apoyarán todos los bultos esponjosos del bolso en forma de nube.',
      tip: 'Asegurate de que las puntas de la correa bajen justo sobre los hombros laterales de la elipse.',
      action: 'suave'
    },
    {
      title: 'Arco del cierre y círculo de la estrella',
      instruction:
        'Sobre el hombro izquierdo trazá una línea curva siguiendo la redondez del bolso para el cierre y anotá un circulito abajo para la estrella dorada.',
      tip: 'Poner el cierre y la estrella en el costado izquierdo muestra enseguida la profundidad 3/4.',
      action: 'suave'
    },
    {
      title: 'Ubicación de ojos, sonrisa y rubores',
      instruction:
        'Sobre la cara frontal derecha marcá dos arquitos sonrientes, una curvita chiquita al medio para la boca y dos óvalos suaves para las mejillas.',
      tip: 'Agrupar los rasgos bien juntos y bajitos vuelve la carita súper dulce y kawaii.',
      action: 'suave'
    },
    {
      title: 'División interna del lomo de la nube',
      instruction:
        'Trazá un arco suave atravesando la parte alta para separar el frente acolchado de la cara trasera que pasa detrás del cierre dentado.',
      tip: 'Este arco invisible impide que la nube parezca un dibujo plano de una sola capa.',
      action: 'suave'
    },
    {
      title: 'Elipse punteada de sombra proyectada',
      instruction:
        'Cerrá la estructura con una elipse horizontal suave bien centrada por debajo de la base mullida para guiar la sombra flotante del bolso.',
      tip: 'Un espacio chiquito entre el bolso y la sombra refuerza la ilusión de estar suspendido.',
      action: 'suave'
    },
    {
      title: 'Curva alta y bandas de la correa',
      instruction:
        'Con lápiz de grafito dibujá el arco superior doblado de la tira mostrando sus dos caras en perspectiva y empezá a dividir las franjas del arcoíris.',
      tip: 'Anotar líneas paralelas livianas te ayuda a repartir parejos los colores pastel luego.',
      action: 'normal'
    },
    {
      title: 'Caída izquierda con sus franjas paralelas',
      instruction:
        'Bajá el grosor de la correa por el costado izquierdo siguiendo la curva del bolso hasta la altura donde se agarrará al anillo lateral.',
      tip: 'Variar ligeramente el ancho en la torsión superior da realismo de cinta textil flexible.',
      action: 'normal'
    },
    {
      title: 'Caída derecha de la correa arcoíris',
      instruction:
        'Continuá las líneas paralelas de la tira por el lado derecho descendiendo suavemente hasta llegar al costado trasero de la nube.',
      tip: 'Respetá que la cara izquierda se abre hacia vos y la derecha gira levemente de canto.',
      action: 'normal'
    },
    {
      title: 'Argolla metálica y pestaña izquierda',
      instruction:
        'Bocetá la lengüeta rosa que remata la correa izquierda, el aro redondo metálico y el soporte pequeño cosido al lateral del bolso.',
      tip: 'Este broche chiquito conecta la tira flexible con la tela mullida de la nube.',
      action: 'normal'
    },
    {
      title: 'Tirador del cierre y estrella dorada',
      instruction:
        'Colgado justo debajo del arranque izquierdo del cierre dibujá el deslizador metálico con un arito y una estrellita gordita de cinco puntas.',
      tip: 'Redondeá las cinco puntitas del dije para que combinen con la suavidad del peluche.',
      action: 'normal'
    },
    {
      title: 'Cierre dentado curvo por la parte alta',
      instruction:
        'Trazá la doble tira del cierre recorriendo el lomo curvo superior con pequeñas rayitas rítmicas y dibujá los dos bultos suaves que lo enmarcan.',
      tip: 'Frená las ondas del cierre cuando se escondan detrás de los puffs más altos del frente.',
      action: 'normal'
    },
    {
      title: 'Bultos esponjosos del lateral izquierdo',
      instruction:
        'Transformá el contorno izquierdo de la elipse en tres puffs mullidos y redondeados superpuestos con líneas suaves que marquen la costura hundida.',
      tip: 'Interrumpir los pliegues internos antes de llegar al borde crea sensación blandita.',
      action: 'normal'
    },
    {
      title: 'Carita feliz bordada al frente',
      instruction:
        'Definí los dos ojos cerrados en arco alegre con dos pestañitas finas en cada esquina exterior, la boquita curva chiquita y los óvalos del rubor.',
      tip: 'Incliná apenas los rasgos hacia arriba en la derecha siguiendo el volumen curvo del frente.',
      action: 'normal'
    },
    {
      title: 'Bultos superiores de la cara delantera',
      instruction:
        'Construí la serie de ondas suaves que forman el lomo superior del frente de la nube pasando delante del cierre y conectando con el broche derecho.',
      tip: 'Alterná puffs un poco más grandes y más chicos para lograr un contorno orgánico.',
      action: 'normal'
    },
    {
      title: 'Bultos bajos y contorno derecho final',
      instruction:
        'Cerrá la panza inferior y el lado derecho esponjoso de la nube, ajustando también la lengüeta pequeña y el aro metálico derecho.',
      tip: 'Verificá que todos los puffs inferiores mantengan una silueta equilibrada sobre la sombra.',
      action: 'normal'
    },
    {
      title: 'Entintado del doblez alto de la correa',
      instruction:
        'Con microfibra negra pasá en limpio la cima arqueada de la correa y sus líneas divisorias interiores bien finas y paralelas entre sí.',
      tip: 'Hacé el contorno exterior algo más grueso que las líneas que separan cada franja de color.',
      action: 'firme'
    },
    {
      title: 'Entintado de ambas caídas de la tira',
      instruction:
        'Entintá los tramos izquierdo y derecho de la correa descendiendo con fluidez hasta las lengüetas finales y cuidando la separación pareja de cada banda.',
      tip: 'Un movimiento continuo desde arriba hacia abajo evita quiebres molestos en la curva.',
      action: 'firme'
    },
    {
      title: 'Entintado del broche, cierre y estrella',
      instruction:
        'Repasá la pestaña y la argolla metálica izquierda, el deslizador pequeño y la estrellita dorada de puntas redondas que cuelga junto al puff.',
      tip: 'Cuidá el trazo finito alrededor del enganche metálico para mantener el detalle limpio.',
      action: 'firme'
    },
    {
      title: 'Entintado de la cremallera superior',
      instruction:
        'Pasá en limpio la doble curva del cierre con sus marquitas finas de dientes y el lomo de la mitad trasera de la nube que asoma arriba.',
      tip: 'Dejá sutiles las rayitas de la cremallera para no robar protagonismo a la carita feliz.',
      action: 'firme'
    },
    {
      title: 'Entintado de la expresión bordada',
      instruction:
        'Entintá con pulso seguro los dos ojos arqueados con sus pestañas cortitas y la sonrisa curva bien centrada entre las futuras mejillas rosadas.',
      tip: 'Un grosor parejo y oscuro en los ojitos asegura una carita tierna y bien legible.',
      action: 'firme'
    },
    {
      title: 'Entintado de los puffs izquierdos',
      instruction:
        'Repasá los bultos mullidos del costado y base izquierda, dejando más livianos los trazos internos que separan cada segmento del peluche.',
      tip: 'No encierres por completo los puffs internos para que la nube luzca esponjosa y fluida.',
      action: 'firme'
    },
    {
      title: 'Entintado final de los puffs derechos',
      instruction:
        'Cerrá la tinta repasando el resto del contorno ondulado superior, derecho e inferior junto con el aro derecho y cualquier línea pendiente.',
      tip: 'Asegurate de que las uniones entre ondas sean suaves y sin esquinas picudas.',
      action: 'firme'
    },
    {
      title: 'Limpieza total de guías celestes',
      instruction:
        'Con la goma blanca limpiá cuidadosamente el eje, las elipses celestes y restos de lápiz hasta que la nube y su tira queden listas para colorear.',
      tip: 'Al ser casi todo blanco crema, dejá el interior del bolso súper limpio de grafito.',
      action: 'goma'
    },
    {
      title: 'Colores pastel en la correa arcoíris',
      instruction:
        'Pintá las franjas paralelas de la tira en secuencia pastel suave: rosa, amarillo manteca, menta, celeste cielo y lila, atenuando la cara interna doblada.',
      tip: 'Presionar muy liviano mantiene la vibra dulce de algodones de azúcar del accesorio.',
      action: 'color'
    },
    {
      title: 'Estrella dorada y herrajes champagne',
      instruction:
        'Coloreá la estrellita colgante en amarillo dorado cálido con un destello crema, los dos aros metálicos en dorado suave y las lengüetas en rosa bebé.',
      tip: 'Ese puntito dorado junto al peluche celeste resalta enseguida con muchísima gracia.',
      action: 'color'
    },
    {
      title: 'Tira crema y sombra del cierre',
      instruction:
        'Aplicá un sombreado beige manteca muy suave sobre la cinta y los dientes de la cremallera superior para integrarlos limpiamente con el lomo blanco.',
      tip: 'Evitá usar tonos muy oscuros para conservar toda la liviandad de la nube.',
      action: 'color'
    },
    {
      title: 'Rubor rosa pastel en las mejillas',
      instruction:
        'Pintá los dos óvalos bajo los ojitos cerrados con rosa rubor suave en pequeñas rayitas diagonales fundidas suavemente hacia los bordes.',
      tip: 'Degradar las orillas de cada rubor imita al instante el bordado de felpa kawaii.',
      action: 'color'
    },
    {
      title: 'Sombras celeste cielo en la base mullida',
      instruction:
        'Conservá blanco crema casi toda la parte alta de la nube y sombreá suavemente con celeste cielo la panza inferior y los pliegues entre cada puff.',
      tip: 'Trazos circulares suaves en celeste dan un volumen esponjoso precioso sin ensuciar el blanco.',
      action: 'color'
    },
    {
      title: 'Sombra proyectada y cierre arcoíris',
      instruction:
        'Terminá pintando la elipse gris taupe debajo del bolso y revisá que el contraste entre el blanco nuboso, el oro y la correa quede luminoso.',
      tip: 'Difuminar los bordes de la sombra deja al bolsito flotando con dulzura sobre la página.',
      action: 'color'
    }
  ],
  strokes: []
};
