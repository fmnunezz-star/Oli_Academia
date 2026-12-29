import type { DrawingLesson } from '../../types';

const REALISMO_MATERIALS = [
  'Lápiz celeste o HB suave',
  'Lápiz 2B',
  'Lápiz 4B–6B',
  'Difumino y goma moldeable'
];

const SLUG = 'ojo-tres-cuartos';

/** Nivel Realismo R2 — Lección R2b: Ojo en 3/4 (30 pasos) */
export const R2B_LESSON: DrawingLesson = {
  id: 'realismo-ojo-tres-cuartos',
  code: 'R2b',
  levelId: 'nivel-realismo-rasgos',
  order: 12,
  title: 'Ojo en 3/4',
  subtitle: 'Ojo realista girado en tres cuartos con iris ovalado en escorzo, sombra del puente nasal y ceja arqueada',
  emoji: '👀',
  category: 'realismo-rasgos',
  difficulty: 'Intermedio',
  durationMinutes: 30,
  materials: REALISMO_MATERIALS,
  coverImage: `./images/dibujo/realismo/${SLUG}-paso-30.webp`,
  stepImages: Array.from({ length: 30 }, (_, i) => `./images/dibujo/realismo/${SLUG}-paso-${i + 1}.webp`),
  steps: [
    {
      title: 'Ejes del ojo en tres cuartos',
      instruction:
        'Trazá con lápiz celeste una línea horizontal apenitas inclinada hacia abajo a la derecha y un eje vertical desplazado un poco a la izquierda para marcar el giro.',
      tip: 'Cuando el rostro gira en 3/4, el ojo se acorta un poco del lado más lejano.',
      action: 'suave'
    },
    {
      title: 'Abertura palpebral asimétrica',
      instruction:
        'Dibujá la almendra del ojo más recogida y curva a la izquierda (cerca del lagrimal) y más alargada hacia la comisura derecha.',
      tip: 'Fijate cómo el pico del párpado superior se corre hacia el lado izquierdo del dibujo.',
      action: 'suave'
    },
    {
      title: 'Lagrimal y pliegue en perspectiva',
      instruction:
        'Marcá el triangulito del lagrimal en el borde izquierdo y por encima trazá el arco amplio del pliegue palpebral envuelto hacia la sien.',
      tip: 'Pensá que la piel rodea una esfera girada: el pliegue se esconde antes del lado izquierdo.',
      action: 'suave'
    },
    {
      title: 'Iris ovalado por el escorzo',
      instruction:
        'Dibujá el iris como un óvalo apenitas más angosto horizontalmente que alto, inclinado levemente, con la pupila también ovalada y corrida apenas a la izquierda.',
      tip: 'Ese sutil achatamiento del círculo es lo que convence al ojo de que la mirada está girada en 3/4.',
      action: 'suave'
    },
    {
      title: 'Brillo izquierdo y ritmo de pestañas',
      instruction:
        'Reservá el reflejo curvo de ventana arriba a la izquierda de la pupila y trazá rayitas suaves indicando hacia dónde abren las pestañas.',
      tip: 'En la vista 3/4 las pestañas del extremo izquierdo parecen apuntar casi hacia vos.',
      action: 'suave'
    },
    {
      title: 'Ceja, tabique nasal y luz',
      instruction:
        'Completá el arco largo de la ceja, una curva suave bajando por el costado del puente nasal izquierdo y una flecha mostrando la luz superior izquierda.',
      tip: '¡Excelente estructura, Oli! Ahora pasá al grafito HB para ir construyendo cada forma.',
      action: 'suave'
    },
    {
      title: 'Rincón del lagrimal en HB',
      instruction:
        'Bocetá con suavidad la carúncula húmeda del lado izquierdo cuidando que abrace el inicio del blanco del ojo.',
      tip: 'No la encierres con un contorno pesado: su forma nace de pequeñas sombritas redondas.',
      action: 'normal'
    },
    {
      title: 'Arco del párpado superior',
      instruction:
        'Dibujá en HB la curva gruesa y limpia del párpado superior subiendo con fuerza sobre el iris ovalado y descendiendo suave hasta la derecha.',
      tip: 'Acompañá el grosor real del párpado cerca del nacimiento de las pestañas.',
      action: 'normal'
    },
    {
      title: 'Párpado inferior y borde húmedo',
      instruction:
        'Trazá la doble línea del párpado inferior: arriba la franjita clara de la línea de agua y debajo el borde redondeado que apoya sobre la mejilla.',
      tip: 'La parte derecha de la línea de agua se ve más ancha porque la mirás más de frente.',
      action: 'normal'
    },
    {
      title: 'Óvalo del iris en HB',
      instruction:
        'Pasá a grafito el óvalo vertical del iris y dejá limpio el hueco del reflejo luminoso arriba a la izquierda de la pupila.',
      tip: 'Compará las dos porciones blancas de esclerótica: el triángulo izquierdo es bien chiquito y el derecho más amplio.',
      action: 'normal'
    },
    {
      title: 'Pupila girada y textura radial',
      instruction:
        'Ubicá la pupila levemente desplazada hacia el lado izquierdo del iris y dibujá líneas finitas que se abran como rayos desparejos hacia el borde.',
      tip: 'En perspectiva, los rayos del lado izquierdo quedan más apretados que los del derecho.',
      action: 'normal'
    },
    {
      title: 'Pliegue palpebral y volumen superior',
      instruction:
        'Bocetá la curva alta del pliegue sobre el párpado móvil y una leve marca de la curva que gira hacia el costado externo del ojo.',
      tip: 'Esta zona recibe la sombra blanda que cae desde el hueso de la ceja.',
      action: 'normal'
    },
    {
      title: 'Cabecera despeinada de la ceja',
      instruction:
        'Trazá pelitos suaves y levantados en el inicio izquierdo de la ceja, dejando algunos pelitos sueltos que salen del arco para un toque natural.',
      tip: 'Hacé cada trazo veloz y liviano para que la punta se afine sola.',
      action: 'normal'
    },
    {
      title: 'Arco extendido de la ceja',
      instruction:
        'Seguí dibujando la ceja hacia la derecha acostando cada vez más los trazos hasta formar la cola fina que envuelve la sien.',
      tip: 'Observá cómo el lado derecho parece estirarse más largo que en la vista frontal.',
      action: 'normal'
    },
    {
      title: 'Pestañas en abanico 3/4',
      instruction:
        'Curvá las pestañas superiores desde la raíz: muy cortitas hacia adelante en el centro-izquierda y más largas peinándose hacia la derecha.',
      tip: 'Agrupá algunas puntas de a dos o tres para imitar la naturalidad real.',
      action: 'normal'
    },
    {
      title: 'Costado del puente nasal',
      instruction:
        'Insinuá con sombreado súper suave en HB el descenso del puente nasal del lado izquierdo del dibujo.',
      tip: 'Esa cuenca suave empuja el ojo hacia adentro y crea volumen instantáneo.',
      action: 'normal'
    },
    {
      title: 'Pliegues bajo la ojera y sien',
      instruction:
        'Agregá los trazos delgados de la bolsa inferior, las patitas suaves en la comisura externa y las pestañitas separadas de abajo.',
      tip: 'Usá un HB clarito para las arrugas de expresión: así no endurecen la mirada.',
      action: 'normal'
    },
    {
      title: 'Boceto HB listo para profundizar',
      instruction:
        'Controlá el óvalo del iris, la inclinación de las cejas y borrá suavemente los últimos restos de la guía celeste.',
      tip: '¡Súper bien, Oli! El escorzo ya se siente real antes de agregar sombras oscuras.',
      action: 'normal'
    },
    {
      title: 'Líneas firmes en 2B',
      instruction:
        'Con lápiz 2B repasá el párpado superior, el aro externo del iris ovalado y la parte más profunda del pliegue arriba del ojo.',
      tip: 'Enfocate en darle contraste nítido a la curva donde el ojo toca la sombra del párpado.',
      action: 'firme'
    },
    {
      title: 'Pupila intensa y base de pestañas',
      instruction:
        'Rellená la pupila en 2B cuidando los bordes limpios de la ventana de luz y afirmá la banda oscura donde nacen las pestañas de arriba.',
      tip: 'Ese contraste limpio entre negro y blanco despierta toda la expresión del retrato.',
      action: 'firme'
    },
    {
      title: 'Bloqueo de cuenca y sombra lateral',
      instruction:
        'Mapeá los grandes planos de sombra: la cuenca pegada al puente nasal izquierdo, la banda bajo la ceja y la sombra bajo el párpado superior.',
      tip: 'Pensá en grandes familias de valor antes de dedicarte a microdetalles.',
      action: 'firme'
    },
    {
      title: 'Estructura fina del iris y ceja',
      instruction:
        'Reforzá las estrías más marcadas del iris y los pelos centrales más oscuros de la ceja sin perder los claros entre mechones.',
      tip: 'Variar el grosor de los pelitos de la ceja le da muchísimo realismo táctil.',
      action: 'firme'
    },
    {
      title: 'Transición de comisura externa',
      instruction:
        'Conectá la sombra del pliegue con la comisura derecha y rodeá la base redondeada de la ojera inferior.',
      tip: 'El extremo derecho del blanco del ojo también se oscurece suave al girar hacia atrás.',
      action: 'firme'
    },
    {
      title: 'Estudio 2B equilibrado',
      instruction:
        'Revisá que la lectura de luz y sombra del ojo en 3/4 se entienda de lejos con fuerza y claridad.',
      tip: 'Ahora sumamos 4B, 6B y difumino para lograr textura real de piel y cristal.',
      action: 'firme'
    },
    {
      title: 'Difuminado suave en la cuenca',
      instruction:
        'Con difumino pasá suavemente sobre el puente nasal izquierdo, el párpado móvil y el sombreado del blanco del ojo.',
      tip: 'Mové el difumino siguiendo la dirección redonda de la cuenca.',
      action: 'color'
    },
    {
      title: 'Capas 4B en sombras principales',
      instruction:
        'Sumá lápiz 4B en la sombra superior del iris, el surco del pliegue y la curva profunda debajo de la esquina derecha.',
      tip: 'Respetá la transición progresiva: cuanto más suave el pasaje, más real la piel.',
      action: 'color'
    },
    {
      title: 'Volumen de mejilla y borde inferior',
      instruction:
        'Modelá la redondez debajo del párpado inferior y difuminá suave hacia el costado de la sien derecha.',
      tip: 'Observá cómo la parte media de la ojera brilla apenitas al atrapar la luz.',
      action: 'color'
    },
    {
      title: 'Acentos 6B de máximo contraste',
      instruction:
        'Con 6B profundizá la pupila, la raíz espesa de las pestañas y algunos pelitos oscuros en el arco de la ceja.',
      tip: 'Un poquito de 6B bien colocado multiplica la profundidad de todo el dibujo.',
      action: 'color'
    },
    {
      title: 'Toques finales de goma moldeable',
      instruction:
        'Rescatá brillos chiquitos en la ventana del iris, la humedad del lagrimal, el borde de la línea de agua y dos hilitos de luz sobre el párpado.',
      tip: 'Tocá y levantá con la goma sin arrastrar para conservar el papel limpito.',
      action: 'color'
    },
    {
      title: 'Ojo en 3/4 terminado',
      instruction:
        'Observá el giro convincente de la mirada, el degradado aterciopelado del puente nasal y disfrutá tu dibujo finalizado.',
      tip: '¡Impecable, Oli! Manejar un ojo girado en 3/4 es un salto enorme en realismo.',
      action: 'color'
    }
  ],
  strokes: []
};
