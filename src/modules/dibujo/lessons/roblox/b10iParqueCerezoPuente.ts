import type { DrawingLesson } from '../../types';

const ROBLOX_SCENE_MATERIALS = [
  'Lápiz celeste o HB suave',
  'Lápiz 2B y goma blanca',
  'Microfibra o marcador negro fino',
  'Lápices o marcadores de colores'
];

const SLUG = 'escena-parque-cerezo-puente';

/** Lección B10i: Parque de Cerezos y Puente (30 micro-pasos) */
export const B10I_LESSON: DrawingLesson = {
  id: 'roblox-escena-parque-cerezo-puente',
  code: 'B10i',
  levelId: 'nivel-roblox-escenas',
  order: 98,
  title: 'Parque de Cerezos y Puente',
  subtitle: 'Isla serena con dos árboles de sakura, puente arqueado coral, estanque con peces koi y farol de piedra',
  emoji: '🌸',
  category: 'roblox-escenas',
  difficulty: 'Intermedio',
  durationMinutes: 28,
  materials: ROBLOX_SCENE_MATERIALS,
  coverImage: `./images/dibujo/roblox/${SLUG}-paso-30.webp`,
  stepImages: Array.from({ length: 30 }, (_, i) => `./images/dibujo/roblox/${SLUG}-paso-${i + 1}.webp`),
  steps: [
    {
      title: 'Isla ovalada del parque de sakura',
      instruction:
        'Con lápiz celeste suave trazá el contorno en rombo redondeado del jardín y dibujá debajo la cuña curva de tierra flotante.',
      tip: 'Suavizar las esquinas del rombo crea al toque un ambiente más natural y relajado.',
      action: 'suave'
    },
    {
      title: 'Estanque curvo en diagonal',
      instruction:
        'Atravesando el centro de la isla marcá un óvalo sinuoso que entre por la izquierda y se esconda hacia atrás a la derecha.',
      tip: 'Esta curva divide el parque en dos orillas y prepara el cruce del puente.',
      action: 'suave'
    },
    {
      title: 'Arco principal del puente de madera',
      instruction:
        'Sobre el centro del agua dibujá dos arcos paralelos firmes uniendo la orilla izquierda con el camino derecho para ubicar la pasarela y las barandas.',
      tip: 'Un arco suave y cómodo transmite calma y deja espacio para lucir a los peces abajo.',
      action: 'suave'
    },
    {
      title: 'Troncos y nubes de ambos cerezos',
      instruction:
        'En cada lado del estanque levantá un tronco levemente inclinado y coroná los dos con grandes óvalos esponjosos: el izquierdo más alto y el derecho más chico.',
      tip: 'Alternar la altura de los dos árboles crea una composición muchísimo más armónica.',
      action: 'suave'
    },
    {
      title: 'Farolito de piedra y banco de parque',
      instruction:
        'Detrás del puente a la izquierda situá el prisma pequeño del farol de piedra y en la orilla derecha la cajita inclinada del banco de madera.',
      tip: 'Alineá el banco paralelo al ángulo de la orilla para que se integre perfecto al césped.',
      action: 'suave'
    },
    {
      title: 'Avatar conejita saludando en el puente',
      instruction:
        'En lo más alto del arco marcá la cabeza redondita con orejas de conejo y el torso chiquito del avatar saludando feliz desde arriba.',
      tip: 'Colocarla justo en el punto focal del puente convierte el retrato en una postal.',
      action: 'suave'
    },
    {
      title: 'Cerezo izquierdo con copos y flores',
      instruction:
        'Con grafito definí las ramas gruesas abriéndose desde el tronco y rodeá la gran copa con nubes onduladas y algunas florecitas completas de cinco pétalos.',
      tip: 'No dibujes cada flor por separado: agrupá las nubes y destacá solo cuatro o cinco flores.',
      action: 'normal'
    },
    {
      title: 'Cerezo derecho equilibrando el cuadro',
      instruction:
        'Bocetá el tronco curvo del árbol derecho con raíces suaves y la copa esponjosa dividida en tres o cuatro masas blandas de pétalos.',
      tip: 'Dejá asomar un par de ramas por debajo del follaje para que el árbol tenga estructura.',
      action: 'normal'
    },
    {
      title: 'Conejita soft saludando sobre el arco',
      instruction:
        'Dibujá sus orejas largas con el moñito rosa, la melena blanca, su sonrisa alegre, el vestido rosa pastel y el bracito izquierdo bien arriba.',
      tip: 'Sostener el otro brazo junto a la baranda ayuda a integrarla sobre el puente.',
      action: 'normal'
    },
    {
      title: 'Puente arqueado con postes y tablones',
      instruction:
        'Definí los cuatro postes redondeados de las esquinas, las barandas dobles en curva con barrotes verticales y las tablas transversales de la pasarela.',
      tip: 'Hacé que los barrotes apunten siempre derechitos hacia abajo aunque la baranda curve.',
      action: 'normal'
    },
    {
      title: 'Farol de piedra y arbustos izquierdos',
      instruction:
        'Terminá el techito escalonado y ventanita del farol japonés, las lajas planas detrás y dos arbustos redondos floridos junto al tronco izquierdo.',
      tip: 'Un par de líneas curvas leves en las raíces asienta el árbol firme entre los arbustos.',
      action: 'normal'
    },
    {
      title: 'Banco de madera y arbusto derecho',
      instruction:
        'Bocetá los listones del asiento y respaldo del banco con sus patas laterales y el arbusto redondeado pegado detrás del tronco derecho.',
      tip: 'Respetá la separación del espacio entre las tablas del respaldo para hacerlo liviano.',
      action: 'normal'
    },
    {
      title: 'Estanque con nenúfares y peces koi',
      instruction:
        'Dibujá el borde recortado del agua dejando ver el corte transparente al frente, cuatro hojitas redondas de loto y dos siluetas curvas de peces koi.',
      tip: 'Curvar los peces en forma de S simula un nado tranquilo bajo la superficie.',
      action: 'normal'
    },
    {
      title: 'Piedras planas, flores y césped',
      instruction:
        'Completá el sendero de cuatro piedras ovaladas bajando del puente a la derecha, las flores rosadas al frente y mechones suaves de pasto.',
      tip: 'Acostá bien cada piedra para que no parezca parada sobre la hierba.',
      action: 'normal'
    },
    {
      title: 'Borde de tierra y raíces colgando',
      instruction:
        'Armá el corte inferior bajo el césped y el estanque con grietas suaves, tonos rocosos y pequeñas raíces saliendo de ambos extremos.',
      tip: 'Dejar la orilla del agua un poco más hundida que la tierra refuerza el corte real.',
      action: 'normal'
    },
    {
      title: 'Pétalos flotando por la brisa',
      instruction:
        'Repartí pétalos chiquititos cayendo desde las dos copas, algunos posados sobre el pasto y otros navegando encima del estanque.',
      tip: 'Curvá apenas cada pétalo en forma de gota para sugerir movimiento en el viento.',
      action: 'normal'
    },
    {
      title: 'Entintado del cerezo izquierdo',
      instruction:
        'Con microfibra negra repasá el tronco rugoso, las ramas interiores, el contorno mullido de la copa y las florcitas destacadas.',
      tip: 'Usá trazos interrumpidos adentro de las nubes de flor para que sigan siendo blandas.',
      action: 'firme'
    },
    {
      title: 'Entintado del cerezo derecho',
      instruction:
        'Pasá en limpio el segundo tronco con sus raíces y el borde festoneado suave del follaje rosado.',
      tip: 'Mantené las curvas variadas alternando arcos anchos y chiquitos.',
      action: 'firme'
    },
    {
      title: 'Entintado del avatar y puente coral',
      instruction:
        'Definí con pulso preciso a la conejita saludando, los postes del puente, los barrotes verticales y cada tablón de la pasarela.',
      tip: 'Frená las líneas de la baranda trasera cuando pasen detrás de la pollera y el pelo.',
      action: 'firme'
    },
    {
      title: 'Entintado de farol y arbustos izquierdos',
      instruction:
        'Entintá las capas escalonadas del farolito de piedra, las losas del camino trasero y los dos arbustos verdes con flores.',
      tip: 'Un toque fino en las hojitas del suelo integra todo el rincón izquierdo.',
      action: 'firme'
    },
    {
      title: 'Entintado del banco y arbusto derecho',
      instruction:
        'Pasá en limpio cada listón horizontal del banco de madera, sus patas y el arbusto redondeado del fondo derecho.',
      tip: 'Dejá una línea firme en la base inferior del banco para apoyarlo sobre el pasto.',
      action: 'firme'
    },
    {
      title: 'Entintado del estanque, koi y nenúfares',
      instruction:
        'Repasá la orilla curva, el corte del agua, las hojas de loto con su muesca en V y las siluetas delicadas de los dos peces koi.',
      tip: 'Usá la presión más suave de la microfibra en los peces para que parezcan sumergidos.',
      action: 'firme'
    },
    {
      title: 'Entintado de tierra, piedras y pétalos',
      instruction:
        'Cerrá la tinta remarcando las piedras del caminito, el corte inferior de la isla con sus raíces y algunos pétalos finos flotando.',
      tip: 'Dejá los pétalos más chiquitos sin borde negro para pintarlos suave directo en rosa.',
      action: 'firme'
    },
    {
      title: 'Borrado de todas las guías celestes',
      instruction:
        'Con la goma blanca limpiá todas las líneas celestes y marcas de lápiz sobrantes hasta dejar el jardín sereno y limpio.',
      tip: 'Asegurate de que el centro claro del estanque quede impecable antes de pintar.',
      action: 'goma'
    },
    {
      title: 'Cerezo izquierdo en rosa sakura',
      instruction:
        'Degradá la copa izquierda desde crema rosado arriba hasta rosa pétalo suave abajo, marcando las florcitas destacadas y el tronco en marrón tibio.',
      tip: 'Dejar zonas casi blancas arriba imita la luz filtrándose entre las flores.',
      action: 'color'
    },
    {
      title: 'Cerezo derecho y contraste suave',
      instruction:
        'Pintá el segundo árbol con la misma gama rosa pastel apenas más liviana para sugerir profundidad y sombreá con suavidad entre las ramas internas.',
      tip: 'Oscurecé apenas la unión de la copa con el tronco para dar volumen.',
      action: 'color'
    },
    {
      title: 'Conejita soft y puente coral',
      instruction:
        'Coloreá las barandas y postes en rosa coral suave, los tablones en madera durazno clara y a nuestra conejita en rosa bebé y blanco con sombra fría.',
      tip: 'El tono coral más cálido despega enseguida el puente frente al agua celeste.',
      action: 'color'
    },
    {
      title: 'Estanque celeste, nenúfares y koi',
      instruction:
        'Rellená el agua en celeste cielo degradado dejando ondas blancas, pintá las hojas de loto en verde claro y dale toques coral suaves a los pececitos koi.',
      tip: 'Pasá el lápiz en trazos horizontales suaves para simular la calma del agua.',
      action: 'color'
    },
    {
      title: 'Césped pastel, farol y banco',
      instruction:
        'Pintá todo el jardín en verde manzana suave, el farol y las piedras en gris cálido y arena, y el banquito de madera en rosado madera claro.',
      tip: 'Dejá halos suaves más oscuros alrededor de las bases de los arbustos y del banco.',
      action: 'color'
    },
    {
      title: 'Corte de tierra y lluvia de pétalos',
      instruction:
        'Terminá la base flotante en marrón cacao con vetas cálidas y punteá los pétalos sueltos en rosa tierno cayendo por el aire y el agua.',
      tip: 'Unos pocos pétalos sobre el estanque conectan toda la parte alta con la base.',
      action: 'color'
    }
  ],
  strokes: []
};
