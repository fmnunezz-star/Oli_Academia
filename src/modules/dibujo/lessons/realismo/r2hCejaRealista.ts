import type { DrawingLesson } from '../../types';

const REALISMO_MATERIALS = [
  'Lápiz celeste o HB suave',
  'Lápiz 2B',
  'Lápiz 4B–6B',
  'Difumino y goma moldeable'
];

const SLUG = 'ceja-realista';

/** Nivel Realismo R2 — Lección R2h: Ceja Realista (30 pasos) */
export const R2H_LESSON: DrawingLesson = {
  id: 'realismo-ceja-realista',
  code: 'R2h',
  levelId: 'nivel-realismo-rasgos',
  order: 18,
  title: 'Ceja Realista',
  subtitle: 'Estudio detallado de ceja natural y arco orbital con dirección real de vellos desde la cabecera hasta la cola',
  emoji: '✏️',
  category: 'realismo-rasgos',
  difficulty: 'Intermedio',
  durationMinutes: 24,
  materials: REALISMO_MATERIALS,
  coverImage: `./images/dibujo/realismo/${SLUG}-paso-30.webp`,
  stepImages: Array.from({ length: 30 }, (_, i) => `./images/dibujo/realismo/${SLUG}-paso-${i + 1}.webp`),
  steps: [
    {
      title: 'Base horizontal y eje del arco',
      instruction:
        'Con lápiz celeste suave trazá una línea horizontal de referencia y una vertical ubicada cerca de dos tercios a la derecha donde nacerá el punto más alto de la ceja.',
      tip: 'Correr el pico de la ceja un poco hacia afuera es la clave para que se vea natural y expresiva.',
      action: 'suave'
    },
    {
      title: 'Tres puntos guía: inicio, pico y cola',
      instruction:
        'Marcá tres puntitos clave: el arranque mullido a la izquierda, la cima del arco en el eje vertical y la terminación fina de la cola a la derecha.',
      tip: 'La cola siempre termina apenas un poquito más baja o a la altura del nacimiento.',
      action: 'suave'
    },
    {
      title: 'Envolvente suave de la ceja',
      instruction:
        'Uní los tres puntos con dos curvas limpias que encierran el volumen completo: más ancha al principio y afinándose con elegancia hacia la cola.',
      tip: 'Tratála como un listón suave que envuelve el hueso de la frente, nunca como un bloque duro.',
      action: 'suave'
    },
    {
      title: 'Arco inferior del pliegue orbital',
      instruction:
        'Bien por debajo de la ceja dibujá el gran arco curvo de la cuenca orbital donde se esconde el párpado superior.',
      tip: 'Respetar la distancia entre la ceja y el pliegue te ayuda a sentir la protuberancia real del hueso.',
      action: 'suave'
    },
    {
      title: 'Espina central divisoria',
      instruction:
        'Trazá una línea punteada por el medio de la ceja que separa los pelos inferiores que suben de los superiores que bajan suavemente.',
      tip: '¡Ese truco secreto cambia todo! Los pelos de una ceja real se encuentran sobre esa espina.',
      action: 'suave'
    },
    {
      title: 'Flechas de dirección en tres zonas',
      instruction:
        'Agregá cinco flechitas cortas mostrando el remolino real: casi verticales al inicio, en abanico diagonal en el cuerpo y cayendo suaves en la cola.',
      tip: '¡Genial, Oli! Ahora vas a dibujar pelitos vivos con mucha naturalidad.',
      action: 'suave'
    },
    {
      title: 'Curva orbital en grafito HB',
      instruction:
        'Con lápiz HB bocetá la sombra arqueada del pliegue inferior que define el borde bajo de la cuenca del ojo.',
      tip: 'Usá trazos suaves y graduales para no cortar bruscamente la piel de arriba.',
      action: 'normal'
    },
    {
      title: 'Pelitos verticales en la cabecera',
      instruction:
        'Empezá por el extremo izquierdo con trazos ágiles que salen hacia arriba y apenas se curvan, dejando respirar la piel entre ellos.',
      tip: 'Apoyá el lápiz en la raíz y levantalo rápido en la punta: ¡eso hace que cada pelito termine fino!',
      action: 'normal'
    },
    {
      title: 'Transición diagonal del primer tramo',
      instruction:
        'Avanzá hacia la derecha acostando progresivamente el ángulo de los pelitos mientras empiezan a juntarse hacia la espina central.',
      tip: 'Mezclá trazos más cortitos y más largos para evitar una hilera uniforme.',
      action: 'normal'
    },
    {
      title: 'Cuerpo denso y arco superior',
      instruction:
        'Construí la zona más tupida justo debajo del pico del arco, cruzando los pelitos superiores que caen levemente sobre los inferiores que suben.',
      tip: 'Ese entrecruzamiento suave es exactamente lo que hace que la ceja se vea esponjosa.',
      action: 'normal'
    },
    {
      title: 'Cola afinada hacia la derecha',
      instruction:
        'Seguí acompañando las flechas en la cola derecha con trazos largos y finitos que se inclinan hacia abajo y se desvanecen sobre la sien.',
      tip: 'La cola siempre lleva menos pelos y se ve más delicada que el centro.',
      action: 'normal'
    },
    {
      title: 'Sombra interna pegada a la nariz',
      instruction:
        'Con HB clarito insinuá la sombra lateral suave que desciende a la izquierda desde la cabecera de la ceja hacia el puente nasal.',
      tip: 'Pensá en el volumen redondo del hueso frontal girando hacia adentro.',
      action: 'normal'
    },
    {
      title: 'Volumen luminoso bajo el arco',
      instruction:
        'Trazá apenas la suave curvatura del hueso de la ceja debajo de los pelos y dejala más iluminada hacia el centro-derecha.',
      tip: 'Proteger esa zona clara da relieve inmediato entre ceja y párpado.',
      action: 'normal'
    },
    {
      title: 'Caída hacia la sien derecha',
      instruction:
        'Agregá una sombra muy transparente bajando suavemente por debajo de la cola para envolver el costado orbital.',
      tip: 'Mantené todos los bordes de sombra súper esfumados.',
      action: 'normal'
    },
    {
      title: 'Pelitos sueltos de realismo',
      instruction:
        'Sumá unos pocos pelitos rebeldes y livianos que asomen por arriba del inicio y apenas fuera del contorno inferior.',
      tip: 'Tres o cuatro pelitos libres hacen toda la diferencia frente a una ceja recortada.',
      action: 'normal'
    },
    {
      title: 'Velo gris debajo de los pelos',
      instruction:
        'Agregá un sombreado suave en HB por detrás de la masa central de la ceja para que no parezcan rayas flotando en blanco.',
      tip: 'Una ceja realista combina masa suave de sombra + pelos individuales nítidos.',
      action: 'normal'
    },
    {
      title: 'Equilibrio del arco y cuenca',
      instruction:
        'Observá la relación entre el ángulo de la ceja y el pliegue curvo de abajo para asegurarte de que fluyan juntos.',
      tip: 'Si se siente armónico a simple vista, la base ya es sólida.',
      action: 'normal'
    },
    {
      title: 'Guías celestes borradas',
      instruction:
        'Borrá despacito los trazos celestes de ayuda para trabajar limpio con el lápiz 2B.',
      tip: '¡Qué linda textura natural ya tiene, Oli! Ahora profundizamos los contrastes.',
      action: 'normal'
    },
    {
      title: 'Pelos protagonistas en 2B',
      instruction:
        'Afilá el lápiz 2B y repasá los pelos más importantes en el cuerpo y sobre la espina central para darle densidad real.',
      tip: 'No remarques todos: dejá varios pelos HB claros atrás para crear profundidad.',
      action: 'firme'
    },
    {
      title: 'Sombra densa en el pliegue orbital',
      instruction:
        'Reforzá el surco curvo de la cuenca por debajo del arco donde la luz queda bloqueada por el hueso de la frente.',
      tip: 'Oscurecer apenas más el centro-izquierda ayuda a hundir el ojo naturalmente.',
      action: 'firme'
    },
    {
      title: 'Bloqueo de masa detrás del vello',
      instruction:
        'Sombreado 2B más firme justo en el corazón central de la ceja donde los pelos se superponen en varias capas.',
      tip: 'Conservá los bordes de la cabecera más livianos y aireados.',
      action: 'firme'
    },
    {
      title: 'Volumen bajo el entrecejo',
      instruction:
        'Conectá la sombra suave del costado izquierdo con el arranque del pliegue inferior.',
      tip: 'Sentí cómo se esculpe la órbita del ojo con apenas dos valores.',
      action: 'firme'
    },
    {
      title: 'Rítmica de cola y pelitos cruzados',
      instruction:
        'Definí algunas hebras finas y largas que se peinan hacia la punta derecha y cruzá sutilmente algunas sobre el arco.',
      tip: 'Mantené la mano suelta para que los trazos nunca queden tiesos.',
      action: 'firme'
    },
    {
      title: 'Estudio 2B completo',
      instruction:
        'Revisá que se entienda perfecto el relieve óseo debajo de una ceja liviana y esponjosa.',
      tip: 'Ahora sumamos difumino, 4B y 6B para el acabado realista definitivo.',
      action: 'firme'
    },
    {
      title: 'Difuminado de la piel y cuenca',
      instruction:
        'Pasá el difumino con suavidad por el pliegue orbital, el costado izquierdo y la sombra suave debajo del vello.',
      tip: 'Evitá frotar demasiado sobre la punta de los pelos para mantenerlos afilados.',
      action: 'color'
    },
    {
      title: 'Profundidad 4B en núcleo y cuenca',
      instruction:
        'Con 4B reforzá la espesura central de la espina y el tramo más hondo del arco orbital inferior.',
      tip: 'El cambio progresivo de densidad hace que la ceja luzca suave al tacto.',
      action: 'color'
    },
    {
      title: 'Modelado de la ceja huesuda',
      instruction:
        'Suavizá los medios tonos sobre el arco bajo la ceja para que la luz se deslice naturalmente hacia la cola.',
      tip: 'Dejá respirar el borde alto de la ceja contra el papel claro.',
      action: 'color'
    },
    {
      title: 'Acentos 6B en pelitos clave',
      instruction:
        'Con la punta finísima de un 6B dibujá algunos pelos oscuros selectos a lo largo del corazón central y debajo del pliegue más profundo.',
      tip: 'Menos es más: unos pocos pelos bien oscuros hacen resaltar toda la textura.',
      action: 'color'
    },
    {
      title: 'Pelitos claros con goma moldeable',
      instruction:
        'Pellizcá la goma moldeable en filo fino y sacá uno o dos brillos delgados en el arco de la piel y entre pelos iluminados.',
      tip: 'Ese truquito abre la textura y le da un brillo natural de fotografía.',
      action: 'color'
    },
    {
      title: 'Ceja realista terminada',
      instruction:
        'Mirá el flujo natural del vello, el volumen del hueso debajo y disfrutá tu ceja realista completamente terminada.',
      tip: '¡Genial, Oli! Aprendiste el secreto de las cejas reales: masa + dirección + aire.',
      action: 'color'
    }
  ],
  strokes: []
};
