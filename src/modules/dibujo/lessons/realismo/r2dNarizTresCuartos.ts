import type { DrawingLesson } from '../../types';

const REALISMO_MATERIALS = [
  'Lápiz celeste o HB suave',
  'Lápiz 2B',
  'Lápiz 4B–6B',
  'Difumino y goma moldeable'
];

const SLUG = 'nariz-tres-cuartos';

/** Nivel Realismo R2 — Lección R2d: Nariz en 3/4 (30 pasos) */
export const R2D_LESSON: DrawingLesson = {
  id: 'realismo-nariz-tres-cuartos',
  code: 'R2d',
  levelId: 'nivel-realismo-rasgos',
  order: 14,
  title: 'Nariz en 3/4',
  subtitle: 'Estudio en tres cuartos orientado a la izquierda con arista iluminada, bola de la punta y aleta protagonista',
  emoji: '✨',
  category: 'realismo-rasgos',
  difficulty: 'Intermedio',
  durationMinutes: 26,
  materials: REALISMO_MATERIALS,
  coverImage: `./images/dibujo/realismo/${SLUG}-paso-30.webp`,
  stepImages: Array.from({ length: 30 }, (_, i) => `./images/dibujo/realismo/${SLUG}-paso-${i + 1}.webp`),
  steps: [
    {
      title: 'Eje inclinado del puente 3/4',
      instruction:
        'Con lápiz celeste trazá un eje diagonal que baje hacia la izquierda acompañando la caída del puente y una base casi horizontal para el ala visible.',
      tip: 'Cuando la cabeza gira en 3/4 hacia la izquierda, la punta se adelanta y tapa casi toda la otra aleta.',
      action: 'suave'
    },
    {
      title: 'Cuña de la glabela y perfil del puente',
      instruction:
        'Dibujá la cuña de arranque entre las cejas y trazá la línea continua del dorso que cae en leve curva hacia la punta izquierda.',
      tip: 'Observá cómo el puente entra apenas un poquito en la raíz antes de proyectarse hacia adelante.',
      action: 'suave'
    },
    {
      title: 'Plano lateral y esfera de la punta',
      instruction:
        'Separá con una guía punteada el frente iluminado de la pared derecha en sombra y encajá el círculo de la punta bien adelante a la izquierda.',
      tip: 'Ese quiebre diagonal marca el volumen antes de sombrear ni un milímetro.',
      action: 'suave'
    },
    {
      title: 'Aleta derecha en primer plano',
      instruction:
        'Agregá un óvalo ancho hacia la derecha de la punta para ubicar la aleta protagonista que mira hacia vos.',
      tip: 'Recordá que su borde posterior cae hacia adentro redondeando la curva sobre la mejilla.',
      action: 'suave'
    },
    {
      title: 'Fosa nasal en arco y base inferior',
      instruction:
        'Trazá el arco suave de la única fosa visible, la inclinación plana de la base de la punta y la caída del tabique hacia el labio.',
      tip: 'En 3/4 la fosa se ve como una gota curvada más ancha que en la vista frontal.',
      action: 'suave'
    },
    {
      title: 'Flecha de luz y brillo lateral',
      instruction:
        'Marcá la flecha de luz entrando desde arriba a la izquierda y rodeá la franja brillante a lo largo del borde frontal y la puntita.',
      tip: '¡Genial, Oli! Ya tenés todos los planos listos para dibujar con lápiz HB.',
      action: 'suave'
    },
    {
      title: 'Entrecejo y raíz superior en HB',
      instruction:
        'Bocetá las dos cuencas suaves de la parte superior donde nace el puente nasal, más densa la derecha que queda en sombra.',
      tip: 'Dejá una banda clarita separando ambas sombras en la parte más alta.',
      action: 'normal'
    },
    {
      title: 'Silueta limpia del dorso nasal',
      instruction:
        'Seguí con trazo liviano y continuo la silueta del puente izquierdo hasta rodear la punta redondeada.',
      tip: 'Curvá el lápiz muy suavemente al llegar a la bolita para no dejarla puntiaguda.',
      action: 'normal'
    },
    {
      title: 'Cara derecha en sombra',
      instruction:
        'Insinuá con líneas paralelas livianas la pared lateral derecha que desciende hacia la mejilla.',
      tip: 'Usá trazos en diagonal acompañando la inclinación del puente.',
      action: 'normal'
    },
    {
      title: 'Redondez de la punta en HB',
      instruction:
        'Bocetá la parte inferior de la punta y la curva blanda donde el cartílago gira hacia adentro buscando la fosa nasal.',
      tip: 'Mantené ese borde más definido abajo y bien suavecito en la parte iluminada.',
      action: 'normal'
    },
    {
      title: 'Curva de la aleta derecha',
      instruction:
        'Dibujá el pliegue en forma de C invertida que envuelve la aleta visible y la integra suavemente hacia el plano lateral.',
      tip: 'Dejá respirar el borde de arriba sin cerrarlo con una raya rígida.',
      action: 'normal'
    },
    {
      title: 'Contorno de la fosa nasal',
      instruction:
        'Trazá el arco alargado de la fosa oscura por debajo de la aleta, estrechándola hacia el centro y abriéndola suave hacia adelante.',
      tip: 'Observá que no toca el borde exterior de la aleta: dejá el grosor carnoso de la piel.',
      action: 'normal'
    },
    {
      title: 'Sombra debajo del tabique',
      instruction:
        'Insinuá el pequeño ángulo sombreado debajo del tabique y el inicio suave del filtrum.',
      tip: 'Este toque mínimo sitúa la nariz sobre el plano curvo del rostro.',
      action: 'normal'
    },
    {
      title: 'Transición de mejilla y dorso',
      instruction:
        'Con HB bien suave integrá la curva del costado nasal con la parte superior de la aleta visible.',
      tip: 'Pocas rayas y mucha observación de luces: así aparece el volumen solo.',
      action: 'normal'
    },
    {
      title: 'Balance de proporciones 3/4',
      instruction:
        'Compará el largo del puente con el ancho de la aleta y verificá que la punta mire con naturalidad hacia la izquierda.',
      tip: 'Mirar la proporción total ahora te evita corregir cuando el grafito ya esté oscuro.',
      action: 'normal'
    },
    {
      title: 'Bordes sutiles del ala',
      instruction:
        'Afilá suavemente el pliegue inferior que une la base de la fosa con el labio superior.',
      tip: 'Dejá el borde externo de la nariz suave del lado de la luz.',
      action: 'normal'
    },
    {
      title: 'Textura suave del boceto',
      instruction:
        'Sumá un sombreado inicial muy clarito para unir los planos principales de sombra antes de pasar al 2B.',
      tip: 'No aprietes todavía: pensalo como un velo gris transparente.',
      action: 'normal'
    },
    {
      title: 'Limpieza de guías celestes',
      instruction:
        'Retirá con cuidado las líneas celestes de construcción para trabajar con total nitidez sobre tu boceto HB.',
      tip: '¡Qué linda silueta, Oli! Ahora le damos cuerpo firme con 2B.',
      action: 'normal'
    },
    {
      title: 'Contornos estructurales en 2B',
      instruction:
        'Afirmá con 2B el borde inferior de la punta, la curva en C de la aleta y el ángulo del entrecejo derecho.',
      tip: 'El contorno que da a la luz siempre se mantiene fino y sutil.',
      action: 'firme'
    },
    {
      title: 'Acento oscuro de la fosa nasal',
      instruction:
        'Rellená el interior de la fosa en 2B dejando el fondo superior bien oscuro y esfumando suavemente el borde inferior.',
      tip: 'Ese pequeño vacío negro es el ancla más fuerte de la nariz en 3/4.',
      action: 'firme'
    },
    {
      title: 'Bloqueo de plano lateral derecho',
      instruction:
        'Cubrí con un valor parejo de 2B la cara derecha del puente nasal y la sombra proyectada bajo el ala.',
      tip: 'Dejá el quiebre luminoso en el borde izquierdo de la nariz intacto.',
      action: 'firme'
    },
    {
      title: 'Sombra propia bajo la punta',
      instruction:
        'Sombreado firme en la curva inferior de la bolita nasal cuidando una finita luz refleja justo al borde de la aleta.',
      tip: 'Esa claridad sutil separa la aleta redonda de la base oscura.',
      action: 'firme'
    },
    {
      title: 'Unión entre sombra lateral y ala',
      instruction:
        'Conectá la pared sombreada del puente con el volumen redondo de la aleta visible y el inicio del filtrum.',
      tip: 'Asegurate de que el brillo redondo de la aleta no desaparezca.',
      action: 'firme'
    },
    {
      title: 'Estudio 2B completo',
      instruction:
        'Revisá que la lectura de luz a la izquierda y sombra a la derecha funcione de golpe con solo mirar.',
      tip: 'Ya casi está: vamos a darle suavidad fotográfica con 4B, 6B y difumino.',
      action: 'firme'
    },
    {
      title: 'Difuminado de la cara lateral',
      instruction:
        'Con el difumino suavizá el degradado del costado derecho del puente y la base bajo el tabique para borrar rayitas sueltas.',
      tip: 'Acordate de difuminar siguiendo la forma curva de la nariz.',
      action: 'color'
    },
    {
      title: 'Modelado 4B en la esfera y aleta',
      instruction:
        'Con 4B construí el volumen envolvente debajo de la aleta y reforzá la sombra del entrecejo derecho.',
      tip: 'Las curvas suaves piden capas graduales, nunca apretar de una sola vez.',
      action: 'color'
    },
    {
      title: 'Transición bajo la nariz',
      instruction:
        'Profundizá la sombra proyectada debajo de la punta hacia la derecha para separar claramente la nariz del rostro.',
      tip: 'Perdé el borde inferior gradualmente hacia el color crema del papel.',
      action: 'color'
    },
    {
      title: 'Profundidad 6B en fosa y pliegue',
      instruction:
        'Con 6B bien afilado sellá el techo profundo de la fosa nasal y el pliegue más cerrado detrás de la aleta derecha.',
      tip: 'Un trazo preciso de 6B crea sensación inmediata de profundidad.',
      action: 'color'
    },
    {
      title: 'Luz de goma moldeable en arista',
      instruction:
        'Limpiá con la punta de la goma moldeable la franja de luz a lo largo del dorso y el pequeño destello brillante sobre la punta.',
      tip: 'Al contraste con la sombra derecha, ese brillo hace que la nariz salte del papel.',
      action: 'color'
    },
    {
      title: 'Nariz en 3/4 terminada',
      instruction:
        'Repasá la armonía general, verificá bordes blandos en la sombra y disfrutá tu nariz en tres cuartos lista.',
      tip: '¡Espectacular, Oli! Lograste volumen tridimensional súper convincente.',
      action: 'color'
    }
  ],
  strokes: []
};
