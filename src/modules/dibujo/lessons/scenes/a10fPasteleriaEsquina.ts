import type { DrawingLesson } from '../../types';

const ANIME_MATERIALS = [
  'Lápiz celeste o HB suave',
  'Lápiz 2B y goma blanca',
  'Microfibra o marcador negro fino',
  'Lápices o marcadores de colores'
];

function animeSteps(slug: string): { coverImage: string; stepImages: string[] } {
  const base = `./images/dibujo/anime/${slug}`;
  return {
    coverImage: `${base}-paso-30.webp`,
    stepImages: Array.from({ length: 30 }, (_, i) => `${base}-paso-${i + 1}.webp`)
  };
}

/** Sección 10: Escenas y Fondos Anime — Lección A10f (promovida desde A10-6 · 30 micro-pasos) */
export const A10F_LESSON: DrawingLesson = {
  id: 'anime-pasteleria-pastel-esquina',
  code: 'A10f',
  levelId: 'nivel-anime-escenas',
  order: 75,
  title: 'Pastelería Pastel de Esquina',
  subtitle: 'Local europeo en dos puntos de fuga con fachada rosa y crema, toldo a rayas, vitrina dulce, mesita y bici menta',
  emoji: '🍰',
  category: 'anime-escenas',
  difficulty: 'Maestría',
  durationMinutes: 30,
  materials: ANIME_MATERIALS,
  ...animeSteps('pasteleria-pastel-esquina'),
  steps: [
    {
      title: 'Arista central de la esquina en dos fugas',
      instruction:
        'Con lápiz celeste suave trazá la línea vertical de la esquina del edificio apenas a la derecha del centro y marcá dos rayos bajando hacia izquierda y derecha desde el techo.',
      tip: 'Esa perspectiva en dos puntos hace que la pastelería se vea súper sólida como una esquina real.',
      action: 'suave'
    },
    {
      title: 'Bloques de las dos fachadas y cornisa',
      instruction:
        'Bajá las paredes exteriores izquierda y derecha para cerrar el cubo del local, y trazá la línea media horizontal en perspectiva que separa planta baja y primer piso.',
      tip: 'Recordá que todas las líneas horizontales de cada pared apuntan al mismo punto de fuga.',
      action: 'suave'
    },
    {
      title: 'Toldo curvo y gran vitrina izquierda',
      instruction:
        'Sobre la pared izquierda dibujá un prisma inclinado para el toldo saliente y el rectángulo grande de la vidriera curva abajo.',
      tip: 'Hacé sobresalir el toldo hacia la vereda para que invite a refugiarse y mirar los dulces.',
      action: 'suave'
    },
    {
      title: 'Puerta arqueada y ventanas superiores',
      instruction:
        'Ubicá los cuatro rectángulos altos de las ventanas de arriba, la puerta en arco a la derecha y la ventanita al costado.',
      tip: 'Comprobar que los bordes superiores e inferiores sigan la fuga mantiene todo derechito.',
      action: 'suave'
    },
    {
      title: 'Curva de la vereda, mesita y bici',
      instruction:
        'En la calle marcá la curva redondeada del cordón de la esquina, los óvalos de la mesita con sus dos sillitas a la izquierda y dos círculos alineados para la bici a la derecha.',
      tip: 'Encajar las dos ruedas como óvalos un poquito inclinados asegura que la bici apoye firme.',
      action: 'suave'
    },
    {
      title: 'Macetas y edificios vecinos al fondo',
      instruction:
        'Completá las guías celestes con las cajas de las macetas en la vereda y las siluetas simples de las casitas que siguen por ambas calles.',
      tip: '¡Genial, Oli! Ya tenés una arquitectura en dos fugas súper firme para bocetar.',
      action: 'suave'
    },
    {
      title: 'Mesita de café, sillitas y macetas',
      instruction:
        'Con lápiz grafito bocetá la mesa redonda de hierro con patas curvas, las dos sillas de respaldo arqueado a los lados y las macetas con arbolitos y flores junto al zócalo.',
      tip: 'Curvar las patitas de hierro le da ese encanto parisino súper delicado.',
      action: 'normal'
    },
    {
      title: 'Bicicleta menta con canasta de flores',
      instruction:
        'Sobre la derecha dibujá la bici vintage de ruedas finas con rayos, asiento curvo, manubrio alto y una canastita de mimbre rebosante de flores pastel.',
      tip: 'Trazá primero el triángulo del cuadro para unir ruedas, asiento y manubrio bien derecho.',
      action: 'normal'
    },
    {
      title: 'Toldo a rayas y gran vidriera curva',
      instruction:
        'Dibujá los festones ondulados del toldo, sus franjas en perspectiva, el marco curvo de la gran vidriera y los tres estantes interiores con tres lámparas colgando.',
      tip: 'Dejá las franjas del toldo ligeramente más angostas hacia el fondo de la calle.',
      action: 'normal'
    },
    {
      title: 'Vitrina llena de tortas, cupcakes y panes',
      instruction:
        'Dentro de la vidriera bocetá tortas con frutillas arriba, hileras de cupcakes con crema, macarons coloridos, medialunas doradas y panes en el mostrador.',
      tip: 'No hace falta dibujar cada miguita: formas redondas y conitos bien ordenados se ven riquísimos.',
      action: 'normal'
    },
    {
      title: 'Puerta menta en arco y campanita',
      instruction:
        'En la pared derecha dibujá el marco de piedra en arco, la puerta panelada con vidrios arriba, el picaporte redondo y la pequeña campanita dorada sobre el umbral.',
      tip: 'Esos escaloncitos de piedra frente a la puerta conectan perfecto con la vereda.',
      action: 'normal'
    },
    {
      title: 'Ventana derecha y enredadera trepadora',
      instruction:
        'Bocetá la ventana en arco junto a la bici con su jardinera de flores y una enredadera de hojas tiernas envolviendo la parte superior.',
      tip: 'Dejar que las ramitas se crucen por encima de la moldura rompe la rigidez del muro.',
      action: 'normal'
    },
    {
      title: 'Cuatro ventanas del piso superior',
      instruction:
        'Dibujá las dos ventanas de la fachada izquierda y las dos de la derecha con sus arcos de ladrillo, vidrios divididos y cajones repletos de florcitas.',
      tip: 'Alternar margaritas blancas y flores rosadas en cada balcón da variedad.',
      action: 'normal'
    },
    {
      title: 'Cornisa del techo y piedras de esquina',
      instruction:
        'Detallá las molduras salientes de la azotea, los desagües laterales y los bloques de piedra alternados largos y cortos en las tres aristas verticales.',
      tip: 'Alternar piedra larga y corta en las esquinas le da un toque clásico irresistible.',
      action: 'normal'
    },
    {
      title: 'Vereda de lajas y calle adoquinada',
      instruction:
        'Trazá las losas curvas de la vereda rodeando la esquina y las hileras suaves de adoquines siguiendo ambas calles hacia el fondo.',
      tip: 'Simplificá los adoquines en los extremos para que el centro se sienta protagonista.',
      action: 'normal'
    },
    {
      title: 'Edificios vecinos, árboles y nubes',
      instruction:
        'Terminá el boceto con los edificios sencillos en las esquinas opuestas, los árboles verdes asomando por los costados y un par de nubes suaves en el cielo.',
      tip: 'Usá trazos finos y livianos en el fondo para reforzar la perspectiva.',
      action: 'normal'
    },
    {
      title: 'Tinta en mesita, sillas y macetas',
      instruction:
        'Con microfibra negra repasá firme la mesita de café, las dos sillitas de hierro y todas las macetas con sus arbolitos y hojitas al frente.',
      tip: 'Cuidá no pasar tinta gruesa por detrás de los muebles de la vereda.',
      action: 'firme'
    },
    {
      title: 'Tinta en la bicicleta con flores',
      instruction:
        'Entintá el cuadro fino de la bici, los neumáticos, el manubrio, el asiento y la canasta llena de florecitas.',
      tip: 'Sugerí apenas unos pocos rayos dentro de cada rueda para mantener el trazo liviano.',
      action: 'firme'
    },
    {
      title: 'Tinta en toldo y vidriera dulce',
      instruction:
        'Repasá el toldo a rayas, el gran ventanal curvo, las tres lámparas colgantes y la silueta clara de las tortas, cupcakes y medialunas.',
      tip: 'Usá una línea bien finita en los postres pequeños para que la vidriera no se vea pesada.',
      action: 'firme'
    },
    {
      title: 'Tinta en puerta menta y ventana derecha',
      instruction:
        'Entintá la puerta arqueada, la campanita, la ventana lateral, la jardinera y las hojitas de la enredadera.',
      tip: 'Mantené bien derechas las líneas verticales de los marcos.',
      action: 'firme'
    },
    {
      title: 'Tinta en piso alto, molduras y piedras',
      instruction:
        'Repasá la cornisa superior, las piedras alternadas de las esquinas y las cuatro ventanas altas con sus cajones floridos.',
      tip: 'Repasar los bordes en orden de arriba abajo te ayuda a no manchar con la mano.',
      action: 'firme'
    },
    {
      title: 'Tinta en vereda y adoquines',
      instruction:
        'Entintá el borde redondeado del cordón, las divisiones suaves de las baldosas y unas pocas líneas ligeras en los adoquines.',
      tip: 'No remarques demasiado el piso así no compite con la vidriera iluminada.',
      action: 'firme'
    },
    {
      title: 'Tinta suave en callejones vecinos',
      instruction:
        'Terminá el entintado trazando con línea delicada los edificios de los costados y los árboles lejanos, dejando las nubes libres de negro.',
      tip: 'La suavidad del fondo empuja tu pastelería directo al frente de la escena.',
      action: 'firme'
    },
    {
      title: 'Goma limpia en la pastelería',
      instruction:
        'Una vez seca la microfibra, pasá la goma blanca por toda la hoja para limpiar las guías celestes y líneas de fuga.',
      tip: '¡Qué nivel de detalle, Oli! Parece una ilustración profesional de revista.',
      action: 'goma'
    },
    {
      title: 'Cielo celeste y edificios vecinos',
      instruction:
        'Pintá el cielo en azul pastel con nubes crema y coloreá suavemente los edificios lejanos y árboles de ambas calles laterales.',
      tip: 'Apagá apenitas el color en las casas vecinas para destacar el pastel luminoso del local.',
      action: 'color'
    },
    {
      title: 'Fachada rosa pastel y amarilla crema',
      instruction:
        'Coloreá la pared izquierda en rosa rubor suave, la pared derecha en amarillo manteca pastel y las piedras de esquina y cornisas en beige terracota claro.',
      tip: 'Usar dos tonos distintos en cada pared refuerza la esquina soleada en segundos.',
      action: 'color'
    },
    {
      title: 'Toldo a rayas, puerta menta y bici',
      instruction:
        'Pintá las rayas del toldo en rosa pastel y crema, y dale vida a la puerta y la bicicleta con un hermoso verde menta vintage.',
      tip: 'El verde menta es el contraste perfecto para el rosa rubor y el crema.',
      action: 'color'
    },
    {
      title: 'Vitrina cálida llena de dulces',
      instruction:
        'Iluminá el interior de la vidriera en dorado suave desde las tres lámparas y pintá las tortas rosadas, frutillas rojas, cupcakes, macarons pastel y croissants miel.',
      tip: 'Dejá brillitos diagonales blancos sobre el cristal curvo para mostrar el reflejo del vidrio.',
      action: 'color'
    },
    {
      title: 'Flores, plantas y muebles de hierro',
      instruction:
        'Coloreá todas las jardineras, macetas y la enredadera en verde salvia y florcitas rosadas, y pintá la mesita y sillas en bronce oscuro suave.',
      tip: 'Los toques verdes unen todos los rincones de la fachada.',
      action: 'color'
    },
    {
      title: 'Vereda de piedra, adoquines y sombras',
      instruction:
        'Terminá pintando las baldosas en crema soleado, los adoquines en gris beige pastel y las sombritas largas bajo la mesita, la bici y las macetas.',
      tip: '¡Una pastelería encantadora, Oli! Ya dan ganas de sentarse a tomar un té con torta.',
      action: 'color'
    }
  ],
  strokes: []
};
