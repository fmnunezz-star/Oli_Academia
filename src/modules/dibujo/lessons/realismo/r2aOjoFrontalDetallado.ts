import type { DrawingLesson } from '../../types';

const REALISMO_MATERIALS = [
  'Lápiz celeste o HB suave',
  'Lápiz 2B',
  'Lápiz 4B–6B',
  'Difumino y goma moldeable'
];

const SLUG = 'ojo-frontal-detallado';

/** Nivel Realismo R2 — Lección R2a: Ojo Frontal Detallado (30 pasos) */
export const R2A_LESSON: DrawingLesson = {
  id: 'realismo-ojo-frontal-detallado',
  code: 'R2a',
  levelId: 'nivel-realismo-rasgos',
  order: 11,
  title: 'Ojo Frontal Detallado',
  subtitle: 'Estudio realista de ojo frontal a grafito con iris fibroso, reflejo de ventana, pestañas curvas y ceja expresiva',
  emoji: '👁️',
  category: 'realismo-rasgos',
  difficulty: 'Intermedio',
  durationMinutes: 30,
  materials: REALISMO_MATERIALS,
  coverImage: `./images/dibujo/realismo/${SLUG}-paso-30.webp`,
  stepImages: Array.from({ length: 30 }, (_, i) => `./images/dibujo/realismo/${SLUG}-paso-${i + 1}.webp`),
  steps: [
    {
      title: 'Ejes guía del ojo frontal',
      instruction:
        'Con lápiz celeste suave trazá una línea horizontal larga para alinear las comisuras y un eje vertical en el centro donde se ubicará la mirada.',
      tip: 'Casi no apoyes la punta: estas dos líneas son tu brújula para que el ojo quede bien derecho.',
      action: 'suave'
    },
    {
      title: 'Almendra del contorno palpebral',
      instruction:
        'Uní el lagrimal izquierdo (apenas más bajo) con la comisura externa derecha mediante dos curvas suaves: el arco superior sube rápido sobre el centro y el inferior cae más plano.',
      tip: 'El punto más alto del párpado superior nunca está exactamente en la mitad: correlo un poquito hacia el lagrimal.',
      action: 'suave'
    },
    {
      title: 'Triángulo del lagrimal y pliegue superior',
      instruction:
        'Encerrá la zona del lagrimal en el extremo izquierdo con un triangulito suave y trazá por arriba del ojo la curva ancha del pliegue del párpado.',
      tip: 'Dejá respirar un espacio constante entre la curva del ojo y su pliegue para sugerir el grosor real de la piel.',
      action: 'suave'
    },
    {
      title: 'Círculo del iris y centro de la pupila',
      instruction:
        'Dibujá el círculo completo del iris apenas oculto bajo el párpado superior y en el mismo centro marcá el circulito de la pupila con una cruz finita.',
      tip: 'Esconder un cachito la parte superior del iris evita que el ojo parezca asustado y le da mirada serena.',
      action: 'suave'
    },
    {
      title: 'Reflejo de ventana y abanico de pestañas',
      instruction:
        'Reservá arriba a la derecha de la pupila un cuadradito curvo dividido en cuatro paneles para la luz de la ventana y marcá cinco rayitas radiales guía para las pestañas.',
      tip: 'Proteger ese brillo blanco desde el arranque hace que el ojo parezca húmedo y vivo.',
      action: 'suave'
    },
    {
      title: 'Arco de la ceja y flecha de luz',
      instruction:
        'Ubicá el arco de la ceja bien por encima del pliegue, el borde inferior del párpado de abajo y una flecha celeste que recuerde que la luz entra desde arriba a la derecha.',
      tip: '¡Genial, Oli! Ya tenés el mapa anatómico completo listo para empezar el grafito HB.',
      action: 'suave'
    },
    {
      title: 'Lagrimal húmedo en HB',
      instruction:
        'Con lápiz HB bien afilado bocetá suavemente la cavidad interna del lagrimal izquierdo y el bordecito fino de la carúncula donde se juntan ambos párpados.',
      tip: 'Usá trazos livianos y curvos; más adelante vas a rescatar sus puntitos de brillo con la goma moldeable.',
      action: 'normal'
    },
    {
      title: 'Línea base del párpado superior',
      instruction:
        'Seguí la guía celeste superior con un trazo continuo en HB que acompañe la curvatura de la esfera del ojo hacia la comisura derecha.',
      tip: 'Imaginá que el párpado abraza una pelotita: por eso se oscurece y gira en los bordes.',
      action: 'normal'
    },
    {
      title: 'Párpado inferior y línea de agua',
      instruction:
        'Bocetá el contorno doble del párpado inferior: primero la línea interna clara de la línea de agua y apenas abajo el borde externo donde nacerán las pestañitas.',
      tip: 'Dejar esa franjita clara entre ambas líneas es el secreto para que el ojo tenga espesor real.',
      action: 'normal'
    },
    {
      title: 'Contorno del iris y borde limbal',
      instruction:
        'Delineá con HB la circunferencia visible del iris y dejá bien limpio el recuadro del reflejo de la ventana arriba a la derecha de la pupila.',
      tip: 'Girá un poquito la hoja si te ayuda a trazar el arco del iris más redondo y parejo.',
      action: 'normal'
    },
    {
      title: 'Pupila y primeras fibras radiales',
      instruction:
        'Ubicá la pupila redonda bien centrada y trazá suaves rayitas radiales que salgan hacia el borde del iris alrededor del reflejo blanco.',
      tip: 'No hagas todas las líneas iguales: alterná trazos largos, cortos y pequeñas ondas.',
      action: 'normal'
    },
    {
      title: 'Pliegue del párpado superior',
      instruction:
        'Dibujá en HB el arco profundo del pliegue palpebral por encima del ojo, dejando que se pierda suave cerca del lagrimal y se alargue hacia la sien.',
      tip: 'Las arrugas suaves siguen siempre la forma abombada del globo ocular.',
      action: 'normal'
    },
    {
      title: 'Inicio de la ceja sobre el puente',
      instruction:
        'Bocetá los pelitos del extremo izquierdo de la ceja con trazos finos y sueltos que nacen casi verticales y se inclinan gradualmente hacia la derecha.',
      tip: 'Levantá la punta del lápiz al final de cada pelito para que terminen afilados como pelos reales.',
      action: 'normal'
    },
    {
      title: 'Cuerpo y cola de la ceja',
      instruction:
        'Completá el arco central y la cola derecha de la ceja siguiendo la dirección natural del vello: hacia arriba en el lomo y curvándose abajo al final.',
      tip: 'Cruzá algunos pelitos livianamente entre sí para evitar el efecto de peine rígido.',
      action: 'normal'
    },
    {
      title: 'Trazado de pestañas superiores',
      instruction:
        'Sacá las pestañas desde la línea oscura del párpado superior en curvas ágiles: más cortas cerca del lagrimal, bien abiertas al centro y largas girando hacia la derecha.',
      tip: 'Acordate de que las pestañas bajan un instante y después se curvan hacia arriba.',
      action: 'normal'
    },
    {
      title: 'Pestañas inferiores delicadas',
      instruction:
        'Agregá pestañas más finas, cortas y separadas saliendo siempre desde el borde externo por debajo de la línea de agua.',
      tip: 'Nunca las pegues directamente contra el blanco del ojo: dejá siempre el escalón de la línea de agua.',
      action: 'normal'
    },
    {
      title: 'Arrugas suaves y bolsa inferior',
      instruction:
        'Con lápiz HB casi sin presionar insinuá los pliegues suaves de la piel bajo el párpado inferior y la zona de sombra hacia el lagrimal.',
      tip: 'Mantené estos trazos súper claros para poder fundirlos después con el difumino.',
      action: 'normal'
    },
    {
      title: 'Limpieza final del boceto HB',
      instruction:
        'Revisá las proporciones completas del ojo, corregí cualquier curva tímida y terminá de borrar los rastros visibles de la construcción celeste.',
      tip: '¡Qué linda estructura lograste, Oli! Ahora llega el lápiz 2B para darle carácter firme.',
      action: 'normal'
    },
    {
      title: 'Contornos firmes en lápiz 2B',
      instruction:
        'Pasá a lápiz 2B y repasá con seguridad el borde superior del ojo, el aro externo del iris y la curva principal del pliegue palpebral.',
      tip: 'Variá la presión: más firme en el centro oculto bajo las pestañas y liviano hacia las comisuras.',
      action: 'firme'
    },
    {
      title: 'Pupila negra y acentos profundos',
      instruction:
        'Rellená la pupila con capas parejas de 2B respetando el borde afilado del reflejo de la ventana y reforzá el nacimiento grueso de las pestañas superiores.',
      tip: 'Cuando la pupila queda bien oscura, el reflejo blanco salta de golpe y da vida instantánea.',
      action: 'firme'
    },
    {
      title: 'Bloqueo de sombra bajo el párpado',
      instruction:
        'Planteá la banda de sombra curva que proyecta el párpado superior sobre el iris y el blanco del ojo, junto con la cuenca izquierda pegada a la nariz.',
      tip: 'Todavía no difumines todo: pensá primero dónde vive la sombra y dónde respira la luz.',
      action: 'firme'
    },
    {
      title: 'Fibras del iris y raíz de la ceja',
      instruction:
        'Entrelazá los radios claros y oscuros del iris en 2B y afirmá los mechones más densos de la zona central de la ceja.',
      tip: 'Oscurecé ligeramente el anillo exterior del iris para darle profundidad de cristal.',
      action: 'firme'
    },
    {
      title: 'Conexión del pliegue y ojera suave',
      instruction:
        'Uní la sombra del pliegue superior con la esquina externa y marcá la transición del párpado inferior y los huecos bajo el lagrimal.',
      tip: 'Dejá la línea de agua superior e inferior bien protegidas del lápiz oscuro.',
      action: 'firme'
    },
    {
      title: 'Mapa tonal 2B terminado',
      instruction:
        'Revisá que todos los planos de luz y sombra estén claros y definidos: el iris texturado, la cuenca marcada y las pestañas seguras.',
      tip: 'Este dibujo ya se entiende perfecto en dos valores; ahora vamos a hacerlo aterciopelado.',
      action: 'firme'
    },
    {
      title: 'Primer difuminado en medios tonos',
      instruction:
        'Con el difumino limpio suavizá la piel del párpado superior, el blanco del ojo cerca de las esquinas y la sombra del costado nasal.',
      tip: 'El blanco del ojo nunca es blanco plano: tiene una suave sombra cilíndrica a ambos lados.',
      action: 'color'
    },
    {
      title: 'Profundidad 4B en el iris y pliegue',
      instruction:
        'Tomá el lápiz 4B y profundizá el aro limbal, la banda superior del iris, el surco del pliegue y las zonas más densas debajo de la ceja.',
      tip: 'Avanzá en capas circulares cortas para conservar el grano natural del papel.',
      action: 'color'
    },
    {
      title: 'Volumen de la piel y ojeras suaves',
      instruction:
        'Construí los medios tonos redondeados debajo del ojo y hacia la sien, acompañando con trazos envolventes las curvas suaves de la piel.',
      tip: 'Dejá la parte central del párpado inferior apenas más luminosa para sugerir su relieve.',
      action: 'color'
    },
    {
      title: 'Negros aterciopelados 6B',
      instruction:
        'Con 6B bien afilado sellá la pupila, los espacios entre pestañas en la base del párpado y los pelitos protagonistas de la ceja.',
      tip: 'Reservá el 6B solo para los acentos más oscuros: ahí es donde nace el realismo impactante.',
      action: 'color'
    },
    {
      title: 'Brillos con goma moldeable',
      instruction:
        'Pellizcá la goma moldeable en puntita fina y levantá luces limpias en el reflejo de la ventana, el lagrimal húmedo, la línea de agua y las crestas del iris.',
      tip: 'Un toque chiquito de luz sobre la humedad inferior termina de darle brillo cristalino.',
      action: 'color'
    },
    {
      title: 'Acabado realista final',
      instruction:
        'Evaluá todo el conjunto a un brazo de distancia, afiná cualquier pelito suelto de la ceja o pestaña y disfrutá tu ojo frontal realista terminado.',
      tip: '¡Brillante trabajo, Oli! Lograste una mirada profunda, húmeda y llena de textura real.',
      action: 'color'
    }
  ],
  strokes: []
};
