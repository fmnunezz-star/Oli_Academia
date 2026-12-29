import type { DrawingLesson } from '../../types';

const REALISMO_MATERIALS = [
  'Lápiz celeste o HB suave',
  'Lápiz 2B',
  'Lápiz 4B–6B',
  'Difumino y goma moldeable'
];

const SLUG = 'labios-entreabiertos';

/** Nivel Realismo R2 — Lección R2e: Labios Entreabiertos (30 pasos) */
export const R2E_LESSON: DrawingLesson = {
  id: 'realismo-labios-entreabiertos',
  code: 'R2e',
  levelId: 'nivel-realismo-rasgos',
  order: 15,
  title: 'Labios Entreabiertos',
  subtitle: 'Boca realista ligeramente abierta mostrando los dientes superiores, arco de cupido definido y texturas suaves',
  emoji: '👄',
  category: 'realismo-rasgos',
  difficulty: 'Intermedio',
  durationMinutes: 30,
  materials: REALISMO_MATERIALS,
  coverImage: `./images/dibujo/realismo/${SLUG}-paso-30.webp`,
  stepImages: Array.from({ length: 30 }, (_, i) => `./images/dibujo/realismo/${SLUG}-paso-${i + 1}.webp`),
  steps: [
    {
      title: 'Cruz central y comisuras',
      instruction:
        'Con lápiz celeste suave trazá el eje vertical de simetría, la línea horizontal de la abertura y dos puntitos bien separados para las comisuras.',
      tip: 'Antes de pensar en la forma de los labios, fijá siempre su ancho y centro.',
      action: 'suave'
    },
    {
      title: 'Filtrum y arco de cupido',
      instruction:
        'Bajá el surco suave del filtrum hasta la pequeña V del arco de cupido y abrí desde sus picos los dos contornos curvos hacia las comisuras.',
      tip: 'La hendidura del centro es el secreto de una boca con forma expresiva y real.',
      action: 'suave'
    },
    {
      title: 'Curva plena del labio inferior',
      instruction:
        'Uní ambas comisuras por debajo con una curva ancha y generosa y marcá apenas más abajo el hueco de la sombra bajo el labio.',
      tip: 'El labio inferior suele ser más grueso y redondeado que el superior.',
      action: 'suave'
    },
    {
      title: 'Cinco almohadillas de volumen',
      instruction:
        'Encajá tres óvalos en el labio superior (el tubérculo central más dos laterales) y dos almohadillas anchas en el labio inferior.',
      tip: 'Pensar la boca como almohaditas blandas te ayuda a sombrear con volumen real.',
      action: 'suave'
    },
    {
      title: 'Abertura y bloque de dientes',
      instruction:
        'Separá ambas líneas interiores para abrir suavemente la boca y marcá las divisiones ligeras de los cuatro dientes superiores visibles.',
      tip: 'Recordá que los dientes se envuelven en curva como un cilindro: nunca son cuadraditos planos.',
      action: 'suave'
    },
    {
      title: 'Dirección de las arruguitas y luz',
      instruction:
        'Marcá pequeñas guías verticales curvas que acompañen el volumen de cada almohadilla y una flecha celeste de luz entrando desde arriba a la izquierda.',
      tip: '¡Genial, Oli! Con estas guías tus labios van a verse carnosos y súper naturales.',
      action: 'suave'
    },
    {
      title: 'Arco de cupido en HB',
      instruction:
        'Con lápiz HB bien liviano definí la doble curva del arco de cupido en la parte más alta del labio superior.',
      tip: 'No traces una raya filosa: el borde superior del labio es un escaloncito blando de luz.',
      action: 'normal'
    },
    {
      title: 'Abertura oscura entre los labios',
      instruction:
        'Bocetá el contorno interior donde ambos labios se separan, más hundido y marcado cerca de las comisuras y abriendo el arco central.',
      tip: 'Prestá atención al grosor oscuro debajo de las esquinas antes de tocar los dientes.',
      action: 'normal'
    },
    {
      title: 'Mitad izquierda del labio superior',
      instruction:
        'Dibujá el volumen superior izquierdo desde el pico de cupido hasta la comisura izquierda siguiendo la forma inclinada del óvalo guía.',
      tip: 'Usá trazos suaves y cortos para ir sugiriendo el relieve.',
      action: 'normal'
    },
    {
      title: 'Mitad derecha del labio superior',
      instruction:
        'Completá el lado derecho del labio superior cuidando la simetría y marcando apenas la caída del tubérculo en el centro.',
      tip: 'El centro del labio superior suele descender un poquito frente a los dientes.',
      action: 'normal'
    },
    {
      title: 'Dientes superiores sutiles',
      instruction:
        'Bocetá con HB muy claro los dos dientes centrales y los dos laterales que asoman entre los labios, dejando sus separaciones apenitas sugeridas.',
      tip: 'Truco de oro: ¡no remarques los dientes con líneas negras gruesas o parecen postizos!',
      action: 'normal'
    },
    {
      title: 'Almohadilla central del labio inferior',
      instruction:
        'Trazá la base curva central del labio inferior y reservá arriba una franjita suave donde caerá el brillo de la piel.',
      tip: 'El labio inferior siempre mira hacia arriba y atrapa la luz principal.',
      action: 'normal'
    },
    {
      title: 'Laterales del labio inferior',
      instruction:
        'Completá las curvas de ambos costados del labio inferior subiendo suave hasta fundirse en las comisuras.',
      tip: 'Acordate de que el borde exterior del labio inferior se desvanece un poco en los extremos.',
      action: 'normal'
    },
    {
      title: 'Hoyuelos en ambas comisuras',
      instruction:
        'Insinuá con trazos envolventes las pequeñas sombras redondas que se forman en los dos rincones externos de la boca.',
      tip: 'Esas sombritas en las esquinas le dan vida y profundidad instantánea a la expresión.',
      action: 'normal'
    },
    {
      title: 'Surco del filtrum',
      instruction:
        'Dibujá muy suavemente las dos columnitas del filtrum subiendo hacia la base invisible de la nariz.',
      tip: 'Un sombreado sutil en el huequito central define el arco de cupido sin contornos duros.',
      action: 'normal'
    },
    {
      title: 'Sombra debajo del labio inferior',
      instruction:
        'Marcá el plano inclinado oscuro que queda justo bajo el borde del labio inferior hacia el mentón.',
      tip: 'Esa sombra curva es la que empuja el labio inferior hacia adelante.',
      action: 'normal'
    },
    {
      title: 'Pliegues verticales finos',
      instruction:
        'Trazá delicadas líneas curvas verticales repartidas sobre ambos labios siguiendo siempre el volumen redondeado de las almohadillas.',
      tip: 'Curvá las rayitas hacia afuera a los lados y rectas al centro para reforzar el volumen 3D.',
      action: 'normal'
    },
    {
      title: 'Limpieza de guías celestes',
      instruction:
        'Retirá despacio los trazos celestes sobrantes para dejar tu dibujo en HB listo para la etapa 2B.',
      tip: '¡Qué buena expresión lograste, Oli! Ahora vamos a crear contraste firme.',
      action: 'normal'
    },
    {
      title: 'Contorno firme de abertura en 2B',
      instruction:
        'Con lápiz 2B repasá la línea oscura que rodea el interior abierto de la boca y las dos comisuras.',
      tip: 'Este plano interior es el más profundo del dibujo y hace resaltar los labios y los dientes.',
      action: 'firme'
    },
    {
      title: 'Interior sombreado bajo los labios',
      instruction:
        'Oscurecé la cavidad profunda detrás de los dientes y los extremos laterales entre ambos labios con capas firmes de 2B.',
      tip: 'Los dientes laterales siempre reciben más sombra que los dos centrales.',
      action: 'firme'
    },
    {
      title: 'Bloqueo de plano superior en sombra',
      instruction:
        'Como el labio superior mira ligeramente hacia abajo, cubrilo con un tono 2B más parejo que el labio inferior.',
      tip: 'Recordá esa regla maestra: labio superior más oscuro, labio inferior más luminoso.',
      action: 'firme'
    },
    {
      title: 'Refuerzo de comisuras y hendidura inferior',
      instruction:
        'Profundizá los pliegues en las esquinas de la boca y bloqueá la banda de sombra curva debajo del labio inferior.',
      tip: 'Cuidá la claridad central de la almohadilla inferior para que brille.',
      action: 'firme'
    },
    {
      title: 'Arrugas características en 2B',
      instruction:
        'Acercá algunas líneas verticales más definidas en las zonas sombreadas de ambos labios y en la unión con el borde.',
      tip: 'No cubras todo con líneas oscuras: dejá espacios claros en la zona del brillo.',
      action: 'firme'
    },
    {
      title: 'Estudio 2B equilibrado',
      instruction:
        'Chequeá el contraste entre labio superior, dientes sutiles, cavidad interior y labio inferior iluminado.',
      tip: '¡Genial! Ahora sumamos difumino, 4B y 6B para darle textura aterciopelada.',
      action: 'firme'
    },
    {
      title: 'Difuminado suave de labios y dientes',
      instruction:
        'Con difumino unificá los medios tonos del labio superior, las mejillas vecinas y un velo muy ligero sobre los dientes laterales.',
      tip: 'Los dientes nunca van blanco puro en las puntas: tienen una sombra curva que los mete adentro.',
      action: 'color'
    },
    {
      title: 'Volumen 4B en zonas curvas',
      instruction:
        'Profundizá con 4B la base inferior del labio de abajo, la sombra proyectada bajo él y las partes bajas del labio superior.',
      tip: 'Degradá siempre desde la sombra oscura hacia el centro luminoso.',
      action: 'color'
    },
    {
      title: 'Textura realista de pliegues',
      instruction:
        'Volvé a dibujar delicadas grietas verticales y micro-sombras en las zonas medias para que se sienta la piel real de los labios.',
      tip: 'Alterná presiones suaves con trazos firmes cortitos cerca de la línea interna.',
      action: 'color'
    },
    {
      title: 'Oscuros 6B en comisuras y abertura',
      instruction:
        'Sellá con 6B el fondo interno más escondido a los lados de los dientes, el borde bajo las comisuras y la sombra central pegada al mentón.',
      tip: 'Con esos toques profundos la boca gana volumen real de inmediato.',
      action: 'color'
    },
    {
      title: 'Brillos con goma moldeable',
      instruction:
        'Levantá delicados toques de luz sobre la zona carnosa central del labio inferior, dos chispitas en el arco de cupido y el centro de los dientes.',
      tip: 'Hacé pequeños trazos verticales finos con la goma para imitar brillos naturales entre arruguitas.',
      action: 'color'
    },
    {
      title: 'Labios entreabiertos terminados',
      instruction:
        'Observá la textura sedosa, los dientes integrados con naturalidad y disfrutá tu dibujo realista terminado.',
      tip: '¡Hermoso trabajo, Oli! Dibujar labios entreabiertos sin endurecer los dientes es todo un arte.',
      action: 'color'
    }
  ],
  strokes: []
};
