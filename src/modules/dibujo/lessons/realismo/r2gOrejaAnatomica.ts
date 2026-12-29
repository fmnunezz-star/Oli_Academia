import type { DrawingLesson } from '../../types';

const REALISMO_MATERIALS = [
  'Lápiz celeste o HB suave',
  'Lápiz 2B',
  'Lápiz 4B–6B',
  'Difumino y goma moldeable'
];

const SLUG = 'oreja-anatomica';

/** Nivel Realismo R2 — Lección R2g: Oreja Anatómica (30 pasos) */
export const R2G_LESSON: DrawingLesson = {
  id: 'realismo-oreja-anatomica',
  code: 'R2g',
  levelId: 'nivel-realismo-rasgos',
  order: 17,
  title: 'Oreja Anatómica',
  subtitle: 'Estudio anatómico de oreja derecha a grafito usando las curvas maestras C del hélix e Y del antihélix y la concha profunda',
  emoji: '👂',
  category: 'realismo-rasgos',
  difficulty: 'Intermedio',
  durationMinutes: 28,
  materials: REALISMO_MATERIALS,
  coverImage: `./images/dibujo/realismo/${SLUG}-paso-30.webp`,
  stepImages: Array.from({ length: 30 }, (_, i) => `./images/dibujo/realismo/${SLUG}-paso-${i + 1}.webp`),
  steps: [
    {
      title: 'Eje inclinado y tercios verticales',
      instruction:
        'Con lápiz celeste suave trazá el eje vertical inclinado hacia atrás y cruzalo con dos líneas horizontales suaves para dividir la oreja en tercios.',
      tip: 'Una oreja real casi nunca va completamente recta: siempre acompaña la inclinación suave de la cabeza.',
      action: 'suave'
    },
    {
      title: 'Óvalo envolvente inclinado',
      instruction:
        'Encajá toda la oreja dentro de un óvalo alto e inclinado, más ancho arriba en la curva superior y más angosto al llegar al lóbulo.',
      tip: 'Pensá en una gotita invertida o una letra D suave apoyada contra el costado de la cabeza.',
      action: 'suave'
    },
    {
      title: 'Curva C externa del hélix',
      instruction:
        'Sobre el óvalo trazá la gran curva en forma de C del hélix exterior: sube alta, gira redondeada por la derecha y desciende suave hasta el lóbulo.',
      tip: '¡Recordá el truco clásico! La oreja se entiende en segundos con una C afuera y una Y adentro.',
      action: 'suave'
    },
    {
      title: 'Curva Y interna del antihélix',
      instruction:
        'Dentro de la oreja dibujá la letra Y del antihélix: nace arriba de la concha, sube en un lomo suave y se bifurca en dos ramas hacia arriba y a la izquierda.',
      tip: 'Esa Y es una cresta elevada de cartílago: va a atrapar la luz mientras los surcos quedan oscuros.',
      action: 'suave'
    },
    {
      title: 'Cuenco de la concha y trago',
      instruction:
        'Marcá el óvalo hondo de la concha en el centro izquierdo y la pequeña pestañita curva del trago que protege el canal del oído.',
      tip: 'El trago y el antitrago forman una pequeña entrada con forma de llave.',
      action: 'suave'
    },
    {
      title: 'Lóbulo, grosor del borde y luz',
      instruction:
        'Encerrá la bolita carnosa del lóbulo abajo, marcá el grosor interno del borde del hélix y agregá la flecha de luz desde arriba a la derecha.',
      tip: '¡Excelente mapa anatómico, Oli! Ahora pasá al lápiz HB para dar forma al cartílago.',
      action: 'suave'
    },
    {
      title: 'Arco superior del hélix en HB',
      instruction:
        'Con lápiz HB bocetá el borde externo superior del hélix y su pliegue interior enrollado donde nace la fosa superior.',
      tip: 'Observá cómo el borde del hélix se enrolla como una manguerita alrededor de la parte alta.',
      action: 'normal'
    },
    {
      title: 'Descenso lateral derecho del hélix',
      instruction:
        'Prolongá el contorno externo e interno del hélix bajando por el costado derecho mientras se afina suavemente hacia el lóbulo.',
      tip: 'Variá apenas el espesor del reborde: más gordito arriba y más delgado en la parte media.',
      action: 'normal'
    },
    {
      title: 'Volumen redondeado del lóbulo',
      instruction:
        'Trazá la curva suave y blanda del lóbulo inferior, bien distinta al cartílago firme de la parte superior.',
      tip: 'La parte baja del lóbulo es puro tejido blando: evitá marcar aristas duras.',
      action: 'normal'
    },
    {
      title: 'Cresta en Y del antihélix',
      instruction:
        'Bocetá el tronco central del antihélix y sus dos ramitas superiores redondeadas que separan las cavidades de la oreja.',
      tip: 'No dibujes rayas finas planas: dale ancho propio a la cresta para que luego reciba luz.',
      action: 'normal'
    },
    {
      title: 'Borde de la concha central',
      instruction:
        'Definí el límite curvo que cae desde la raíz del hélix hacia el cuenco profundo de la concha.',
      tip: 'Imaginá un escalón curvo que mete el oído hacia adentro de la cabeza.',
      action: 'normal'
    },
    {
      title: 'Trago y antitrago en HB',
      instruction:
        'Dibujá la pequeña lengüeta del trago del lado izquierdo y el pequeño bulto del antitrago enfrente, abriendo la muesca inferior.',
      tip: 'Entre ambos asoma la sombrita oscura que sugiere el canal auditivo.',
      action: 'normal'
    },
    {
      title: 'Fosa triangular superior',
      instruction:
        'Marcá suavemente la depresión triangular que queda atrapada entre las dos ramas de la Y arriba de la oreja.',
      tip: 'Ese huequito recibe una de las sombras más ricas y delicadas de la oreja.',
      action: 'normal'
    },
    {
      title: 'Surco escafoide exterior',
      instruction:
        'Insinuá el canal largo y angosto que corre entre el hélix enrollado y el antihélix bajando por el costado derecho.',
      tip: 'Mantené ese canal continuo para que el reborde exterior se despegue de verdad.',
      action: 'normal'
    },
    {
      title: 'Sombra de apoyo bajo el lóbulo',
      instruction:
        'Con HB muy liviano trazá la suave transición donde el lóbulo proyecta sombra sobre la piel del cuello y la mandíbula.',
      tip: 'Esa sombrita blanda apoya la oreja contra la cabeza en lugar de dejarla flotando.',
      action: 'normal'
    },
    {
      title: 'Pliegues sutiles de cartílago',
      instruction:
        'Afiná los pequeños dobleces suaves junto al trago y el nacimiento interno de la hélice justo arriba del oído.',
      tip: 'Con trazos suaves respetás la textura blanda y orgánica de la anatomía.',
      action: 'normal'
    },
    {
      title: 'Revisión de proporciones C e Y',
      instruction:
        'Controlá que el alto de la concha, la altura del arco superior y la curva inferior del lóbulo mantengan equilibrio.',
      tip: 'Si el lóbulo se ve muy chiquito o gigante, este es el mejor momento para ajustarlo.',
      action: 'normal'
    },
    {
      title: 'Guías celestes borradas',
      instruction:
        'Borrá suavemente las líneas celestes de construcción para trabajar cómodo en la etapa de lápiz 2B.',
      tip: '¡Súper prolija, Oli! Ya parece una oreja esculpida antes de aplicar sombras densas.',
      action: 'normal'
    },
    {
      title: 'Contornos firmes en 2B',
      instruction:
        'Pasá a 2B y afirmá los bordes de sombra del hélix enrollado, el borde inferior del lóbulo y la curva interior de la concha.',
      tip: 'Dejá más livianos los contornos superiores donde pega la luz directa.',
      action: 'firme'
    },
    {
      title: 'Profundidad inicial en la concha',
      instruction:
        'Oscurecé el techo interno de la concha y el escondite debajo de la raíz del hélix para crear sensación real de cavidad.',
      tip: 'Ahí es donde se acumula la sombra más intensa de toda la oreja.',
      action: 'firme'
    },
    {
      title: 'Bloqueo de fosa y canal externo',
      instruction:
        'Planteá en un solo tono 2B la sombra de la fosa triangular superior y el canal angosto junto al hélix derecho.',
      tip: 'Mantener las crestas del antihélix despejadas es lo que genera el relieve 3D.',
      action: 'firme'
    },
    {
      title: 'Sombra debajo del lóbulo y antitrago',
      instruction:
        'Marcá el plano sombreado bajo el lóbulo sobre el cuello y el costado interior oscuro que rodea el trago.',
      tip: 'Fijate cómo el trago claro salta inmediatamente al poner un poco de oscuro detrás.',
      action: 'firme'
    },
    {
      title: 'Unión de transiciones medias',
      instruction:
        'Suavizá los bordes donde los huecos oscuros suben a encontrarse con la cresta iluminada del antihélix.',
      tip: 'Cuanto más redondeado es el cartílago, más gradual es la transición.',
      action: 'firme'
    },
    {
      title: 'Estudio 2B anatómico listo',
      instruction:
        'Comprobá de lejos que se lean al instante los tres niveles: borde enrollado, cresta media y cuenco profundo.',
      tip: '¡Genial! Ahora vamos a pulir el grafito para que se sienta real y tridimensional.',
      action: 'firme'
    },
    {
      title: 'Difuminado suave en los canales',
      instruction:
        'Con difumino unificá la fosa triangular, el cuenco de la concha y la sombra del cuello bajo el lóbulo.',
      tip: 'Girá suavemente el difumino dentro del cuenco para acompañar su forma cóncava.',
      action: 'color'
    },
    {
      title: 'Profundidad 4B en cavidades',
      instruction:
        'Reforzá con 4B el pliegue superior bajo el hélix enrollado, el surco del antihélix derecho y el fondo de la concha.',
      tip: 'Asegurate de conservar una pequeña luz refleja en la parte baja de la curva del hélix.',
      action: 'color'
    },
    {
      title: 'Modelado redondeado del lóbulo',
      instruction:
        'Construí el degradado blando alrededor de todo el lóbulo inferior y el trago para dar sensación carnosa.',
      tip: 'El lóbulo brilla suavecito porque atrapa la luz antes de girar hacia el cuello.',
      action: 'color'
    },
    {
      title: 'Oscuros 6B en el hueco del oído',
      instruction:
        'Con 6B sellá el rincón más profundo bajo la raíz del hélix y la entrada oscura detrás del trago.',
      tip: 'Un poquito de 6B bien dosificado convierte líneas en verdadero espacio hueco.',
      action: 'color'
    },
    {
      title: 'Crestas claras con goma moldeable',
      instruction:
        'Levantá luces suaves sobre la parte alta del hélix, la rama principal de la Y del antihélix y el borde brillante del trago.',
      tip: 'Ese contraste de crestas luminosas sobre huecos profundos da volumen escultórico.',
      action: 'color'
    },
    {
      title: 'Oreja anatómica terminada',
      instruction:
        'Evaluá las proporciones y la suavidad del degradado, retocá cualquier borde tímido y disfrutá tu oreja realista completa.',
      tip: '¡Brillante, Oli! Muchísimos dibujantes le esquivan a la oreja, y vos la dominaste increíble.',
      action: 'color'
    }
  ],
  strokes: []
};
