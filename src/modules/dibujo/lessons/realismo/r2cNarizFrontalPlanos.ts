import type { DrawingLesson } from '../../types';

const REALISMO_MATERIALS = [
  'Lápiz celeste o HB suave',
  'Lápiz 2B',
  'Lápiz 4B–6B',
  'Difumino y goma moldeable'
];

const SLUG = 'nariz-frontal-planos';

/** Nivel Realismo R2 — Lección R2c: Nariz Frontal por Planos (30 pasos) */
export const R2C_LESSON: DrawingLesson = {
  id: 'realismo-nariz-frontal-planos',
  code: 'R2c',
  levelId: 'nivel-realismo-rasgos',
  order: 13,
  title: 'Nariz Frontal por Planos',
  subtitle: 'Construcción geométrica frontal de la nariz con tabique facetado, punta esférica, aletas y luz lateral izquierda',
  emoji: '👃',
  category: 'realismo-rasgos',
  difficulty: 'Intermedio',
  durationMinutes: 26,
  materials: REALISMO_MATERIALS,
  coverImage: `./images/dibujo/realismo/${SLUG}-paso-30.webp`,
  stepImages: Array.from({ length: 30 }, (_, i) => `./images/dibujo/realismo/${SLUG}-paso-${i + 1}.webp`),
  steps: [
    {
      title: 'Eje de simetría y línea de base',
      instruction:
        'Con lápiz celeste suave trazá un eje vertical justo por el centro de la nariz y una línea horizontal baja para alinear ambas fosas nasales.',
      tip: 'Apoyá lo mínimo el lápiz: esta cruz te asegura una nariz derecha y equilibrada.',
      action: 'suave'
    },
    {
      title: 'Trapecio de la glabela y puente',
      instruction:
        'Arriba dibujá la cuña abierta del entrecejo (glabela) y bajá un trapecio angosto que se ensancha muy levemente hacia la punta.',
      tip: 'Pensar la nariz como bloques planos te salva de dibujarla plana o con rayas duras.',
      action: 'suave'
    },
    {
      title: 'Esfera de la punta nasal',
      instruction:
        'En la base del puente encajá un círculo limpio para la bolita de la punta y marcá por debajo la pequeña cuña triangular que apunta al tabique.',
      tip: 'La punta nasal es una pelota de cartílago: va a tener brillo arriba y sombra abajo.',
      action: 'suave'
    },
    {
      title: 'Óvalos de las aletas laterales',
      instruction:
        'A cada lado de la bola central dibujá dos óvalos inclinados para las aletas y conectalos con diagonales suaves hacia lo alto del puente.',
      tip: 'Fijate que las aletas abrazan a la esfera un poquito más atrás y ligeramente más arriba.',
      action: 'suave'
    },
    {
      title: 'Arcos de fosas nasales y filtrum',
      instruction:
        'Dentro de la base trazá las dos comas suaves de las fosas nasales y bajá dos guías finitas debajo del tabique para ubicar el surco del filtrum.',
      tip: 'Las fosas nasales no son círculos: son rendijas alargadas e inclinadas hacia el centro.',
      action: 'suave'
    },
    {
      title: 'Dirección de la luz y franja brillante',
      instruction:
        'Dibujá la flecha celeste desde arriba a la izquierda y rodeá con trazos finos la franja vertical luminosa que recorre el puente hasta la punta.',
      tip: '¡Genial, Oli! Ya sabés exactamente qué caras reciben luz y cuáles caen en sombra.',
      action: 'suave'
    },
    {
      title: 'Sombras del entrecejo en HB',
      instruction:
        'Con lápiz HB bocetá las dos paredes inclinadas donde nacen las cejas arriba del tabique, más oscura la derecha por la dirección de la luz.',
      tip: 'Dejá que el medio del entrecejo respire en papel casi blanco.',
      action: 'normal'
    },
    {
      title: 'Plano luminoso izquierdo del puente',
      instruction:
        'Insinuá con rayitas muy suaves el borde izquierdo del puente nasal manteniendo limpia la franja clara que recibe la luz principal.',
      tip: 'En una nariz realista casi nunca se dibujan rayas negras largas a los costados: ¡mandan los planos!',
      action: 'normal'
    },
    {
      title: 'Plano lateral derecho en sombra',
      instruction:
        'Trazá con HB el borde del plano derecho que baja desde el entrecejo hacia la aleta derecha, más marcado para mostrar el cambio de ángulo.',
      tip: 'Ese salto entre la cara iluminada y la cara derecha es el que levanta la nariz del papel.',
      action: 'normal'
    },
    {
      title: 'Contorno inferior de la punta',
      instruction:
        'Dibujá la curva blanda debajo de la esfera central de la nariz y dejá asomar la puntita del tabique que baja entre las dos fosas.',
      tip: 'Variá la curva: abajo se aplana ligeramente antes de encontrarse con las fosas.',
      action: 'normal'
    },
    {
      title: 'Aleta izquierda en HB',
      instruction:
        'Definí el pliegue exterior redondeado de la aleta izquierda con un arco corto que envuelve la fosa del mismo lado.',
      tip: 'Como la luz llega desde este costado, el borde izquierdo se mantiene más liviano y delicado.',
      action: 'normal'
    },
    {
      title: 'Aleta derecha en HB',
      instruction:
        'Trazá la curva redondeada de la aleta derecha marcando un poquito más el pliegue exterior que separa la nariz de la mejilla.',
      tip: 'Compará que ambas aletas tengan un ancho armónico respecto al eje vertical.',
      action: 'normal'
    },
    {
      title: 'Fosas nasales y base oscura',
      instruction:
        'Encajá ambas fosas nasales con forma de gota acostada, bien pegadas al techo interno de cada aleta y afinándose hacia el centro.',
      tip: 'No hagas un contorno rígido abajo: las fosas se funden suavemente hacia la base.',
      action: 'normal'
    },
    {
      title: 'Nacimiento del filtrum',
      instruction:
        'Debajo del tabique insinuá el huequito suave del filtrum y la sombra diagonal chiquita que cae hacia la derecha.',
      tip: 'Un toque debajo de la nariz ayuda muchísimo a sentarla sobre el labio superior.',
      action: 'normal'
    },
    {
      title: 'Sombra propia bajo las aletas',
      instruction:
        'Agregá un sombreado suave en la cara inferior de la punta y en los bordes bajos de ambas aletas.',
      tip: 'Mantené una franja apenas más clara cerca del borde inferior para sugerir luz rebotada.',
      action: 'normal'
    },
    {
      title: 'Planos medios del dorso',
      instruction:
        'Conectá suavemente la pendiente lateral izquierda y la derecha del puente para que el cambio de la esfera a las aletas se vea continuo.',
      tip: 'Fijate cómo el puente es más suave arriba y más redondeado al llegar abajo.',
      action: 'normal'
    },
    {
      title: 'Refinamiento de simetría',
      instruction:
        'Chequeá el equilibrio entre las dos alas y el tabique central mientras retocás las curvas sutiles en HB.',
      tip: 'Si algo se ve torcido, mirá tu hoja a través del modo espejo o alejala un paso.',
      action: 'normal'
    },
    {
      title: 'Guías limpiadas y boceto listo',
      instruction:
        'Borrá despacito los trazos celestes para dejar el mapa facetado de la nariz bien limpio antes de entrar con el 2B.',
      tip: '¡Muy prolijo, Oli! Ahora vas a ver cómo cobra volumen real en un segundo.',
      action: 'normal'
    },
    {
      title: 'Acentos firmes en 2B',
      instruction:
        'Con lápiz 2B afirmá la parte inferior de la punta, las curvas de ambas aletas y los costados oscuros del puente derecho.',
      tip: 'Recordá dejar la franja luminosa del puente completamente a salvo del lápiz.',
      action: 'firme'
    },
    {
      title: 'Cavidad oscura de las fosas',
      instruction:
        'Profundizá el interior de ambas fosas nasales con 2B concentrando el negro en la parte superior y suavizándolo hacia la mejilla.',
      tip: 'Un degradado dentro de la fosa la vuelve hueca y tridimensional de verdad.',
      action: 'firme'
    },
    {
      title: 'Bloqueo de sombra derecha',
      instruction:
        'Planteá en un solo valor parejo la larga sombra lateral derecha del puente y la sombra proyectada debajo de la aleta derecha.',
      tip: 'Ese contraste limpio entre izquierda iluminada y derecha en sombra es pura magia.',
      action: 'firme'
    },
    {
      title: 'Sombra debajo de la bola nasal',
      instruction:
        'Rellená el plano inferior de la punta dejando un delgado borde de luz refleja justo arriba de la línea de contacto.',
      tip: 'La luz refleja que rebota desde el labio superior redondea mágicamente la punta.',
      action: 'firme'
    },
    {
      title: 'Entrecejo y filtrum conectados',
      instruction:
        'Afirmá el sombreado en la pared derecha del entrecejo y la sombra diagonal suave que nace bajo el tabique.',
      tip: 'Mantené todos los bordes ligeramente esfumados para evitar cortes duros.',
      action: 'firme'
    },
    {
      title: 'Estudio 2B por planos listo',
      instruction:
        'Verificá que la lectura de los cinco planos principales (frente, dos lados, abajo y punta) esté súper clara.',
      tip: '¡Perfecto! Ahora vamos a suavizar y potenciar con difumino, 4B y 6B.',
      action: 'firme'
    },
    {
      title: 'Difuminado de planos medios',
      instruction:
        'Pasá el difumino en movimientos cortos a lo largo del puente derecho, las aletas y la sombra del filtrum para fundir el grafito.',
      tip: 'Arrastrá apenitas de tono hacia el costado izquierdo para modelar su curvatura suave.',
      action: 'color'
    },
    {
      title: 'Modelado 4B en puente y alas',
      instruction:
        'Reforzá con 4B el lado derecho del tabique, el hueco de las fosas y el contorno inferior de la aleta derecha.',
      tip: 'Pensá siempre en el volumen de tres bolitas encastradas: una grande al centro y dos a los lados.',
      action: 'color'
    },
    {
      title: 'Sombra proyectada sobre la piel',
      instruction:
        'Oscurecé suave la sombra que proyecta la nariz hacia la derecha y abajo, desvaneciéndola hacia el labio superior.',
      tip: 'Cuanto más se aleja del objeto, más blando se vuelve el borde de la sombra.',
      action: 'color'
    },
    {
      title: 'Profundidad 6B en las fosas',
      instruction:
        'Tocá con lápiz 6B el fondo más escondido de ambas fosas nasales y el pliegue oscuro debajo de la aleta derecha.',
      tip: 'Un poquito de 6B bien localizado ancla la nariz al rostro con muchísimo realismo.',
      action: 'color'
    },
    {
      title: 'Brillos del puente con goma moldeable',
      instruction:
        'Levantá la tira de luz vertical por el puente y el brillito redondo en el lado izquierdo de la punta usando la goma moldeable limpia.',
      tip: 'Esos dos puntos de luz hacen que la piel se sienta viva y apenitas satinada.',
      action: 'color'
    },
    {
      title: 'Nariz frontal realista terminada',
      instruction:
        'Alejate un momento para admirar la suavidad de tus degradados y los planos construidos sin rayas duras.',
      tip: '¡Brillante, Oli! Dominar los planos de la nariz es clave para todo retrato realista.',
      action: 'color'
    }
  ],
  strokes: []
};
