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

/** Sección 10: Escenas y Fondos Anime — Lección A10d (promovida desde A10-4 · 30 micro-pasos) */
export const A10D_LESSON: DrawingLesson = {
  id: 'anime-casita-arbol-farolitos',
  code: 'A10d',
  levelId: 'nivel-anime-escenas',
  order: 73,
  title: 'Casita del Árbol con Farolitos',
  subtitle: 'Cabaña de madera sobre un roble gigante con balcón florido, escalera de soga y faroles de papel encendidos',
  emoji: '🏡',
  category: 'anime-escenas',
  difficulty: 'Avanzado',
  durationMinutes: 28,
  materials: ANIME_MATERIALS,
  ...animeSteps('casita-arbol-farolitos'),
  steps: [
    {
      title: 'Eje del tronco y loma de pasto',
      instruction:
        'Con lápiz celeste suave dibujá la curva baja de la lomita de pasto y levantá el ancho tronco del roble abriéndose en raíces abajo.',
      tip: 'Ensanchar la base del tronco le da la fuerza necesaria para sostener toda la cabaña.',
      action: 'suave'
    },
    {
      title: 'Prisma inclinado de la casita',
      instruction:
        'Justo en la horqueta del árbol encajá un bloque visto en esquina con el frente mirando a la izquierda, la pared lateral derecha y el triángulo del techo.',
      tip: 'Mostrar dos paredes a la vez hace que la casita se sienta volumétrica y súper encantadora.',
      action: 'suave'
    },
    {
      title: 'Plataforma del balcón y escalera',
      instruction:
        'Rodeando la base de la cabaña trazá el rectángulo en perspectiva del balcón de madera y dos diagonales largas bajando hacia adelante para la escalera de soga.',
      tip: 'Las diagonales inclinadas invitan a subir directo a la casita desde el primer vistazo.',
      action: 'suave'
    },
    {
      title: 'Ramas gruesas hacia ambos lados',
      instruction:
        'Sacá cuatro ramas principales en curva desde detrás de la casita abriéndose en "Y" hacia arriba y afuera para sostener la gran copa.',
      tip: 'Dejá que las ramas se vayan afinando a medida que se alejan del tronco.',
      action: 'suave'
    },
    {
      title: 'Grandes nubes de la copa frondosa',
      instruction:
        'Arriba y a los costados dibujá grandes óvalos ondulados formando el contorno general de la copa verde del roble.',
      tip: 'Usar formas grandes primero evita perderse dibujando hojitas sueltas antes de tiempo.',
      action: 'suave'
    },
    {
      title: 'Arcos guía para guirnaldas y farolitos',
      instruction:
        'Completá las guías celestes colgando curvas suaves entre las ramas con pequeños circulitos donde irán los faroles redondos de papel.',
      tip: '¡Genial, Oli! Ya tenés toda la composición mágica encajada para bocetar en grafito.',
      action: 'suave'
    },
    {
      title: 'Techo de tejas, chimenea y humo',
      instruction:
        'Con lápiz grafito bocetá las tejas redondeadas del techo a dos aguas, las vigas triangulares del frente, la chimenea de piedra y la nubecita de humo subiendo.',
      tip: 'Las hileras curvas de tejas superpuestas le dan aire artesanal de cabaña de cuento.',
      action: 'normal'
    },
    {
      title: 'Paredes, ventanas y puerta redonda',
      instruction:
        'Dibujá la ventanita redonda del altillo, las dos ventanas en arco del frente, la ventana lateral y la puertita curva de madera con su manija.',
      tip: 'Sumar las vigas diagonales en la madera le da ese encanto clásico de casita del bosque.',
      action: 'normal'
    },
    {
      title: 'Balcón con baranda y jardineras',
      instruction:
        'Bocetá los tablones del deck, los soportes de madera que lo sostienen, los palitos de la baranda y las cajitas llenas de flores y enredaderas cayendo.',
      tip: 'Dejar que unas ramitas cuelguen por debajo de la baranda suaviza las líneas rectas.',
      action: 'normal'
    },
    {
      title: 'Escalera de soga y escalerita trasera',
      instruction:
        'Bajá las dos sogas firmes con sus escalones de madera atados y asomá detrás del tronco la baranda curva de una pequeña escalera lateral.',
      tip: 'Curvar apenas los nudos de cada escalón hace que la escalera parezca balancearse suave.',
      action: 'normal'
    },
    {
      title: 'Tronco nudoso y raíces firmes',
      instruction:
        'Dibujá la corteza rugosa del roble con surcos suaves, sus raíces largas abrazando la lomita y los pequeños nudos naturales del árbol.',
      tip: 'Acompañá el movimiento de las raíces con las líneas de la corteza hacia abajo.',
      action: 'normal'
    },
    {
      title: 'Ramas gruesas y nudos',
      instruction:
        'Terminá de definir las cuatro ramas robustas que salen en distintas direcciones, redondeando las uniones donde se apoya la plataforma.',
      tip: 'Esas ataduras de soga en las ramas sostienen visualmente las guirnaldas de luz.',
      action: 'normal'
    },
    {
      title: 'Guirnaldas de farolitos redondos',
      instruction:
        'Sobre las curvas celestes dibujá los cables colgando y cada farolito de papel ovalado con sus rayitas verticales suaves y tapitas arriba y abajo.',
      tip: 'Combiná faroles un poquito más grandes al frente y otros más chicos atrás.',
      action: 'normal'
    },
    {
      title: 'Copa frondosa de follaje mullido',
      instruction:
        'Convertí los óvalos de la copa en grandes grupos de hojas onduladas tipo nube superpuestas arriba y a los lados de la casita.',
      tip: 'Dejar algunos huequitos entre ramas permite que el cielo rosado respire adentro de la copa.',
      action: 'normal'
    },
    {
      title: 'Caminito de tierra, honguitos y tronco',
      instruction:
        'Al pie del roble bocetá el sendero sinuoso de tierra, dos grupitos de honguitos simpáticos, florecitas blancas y un tronquito musgoso abajo a la izquierda.',
      tip: 'Las florecitas del primer plano son más grandes que las del pasto cercano al árbol.',
      action: 'normal'
    },
    {
      title: 'Nubes rosadas y arbustos lejanos',
      instruction:
        'Cerrá el boceto dibujando el contorno suave de las nubes algodonosas al fondo y los arbustitos redondeados sobre la línea del horizonte.',
      tip: 'Usá trazos bien suaves en el cielo para que toda la atención quede en la cabaña.',
      action: 'normal'
    },
    {
      title: 'Tinta en techo, chimenea y paredes',
      instruction:
        'Con microfibra negra repasá firme las tejas del techo, la chimenea de piedras (dejando el humo sin borde duro), las ventanas arqueadas y la puerta de madera.',
      tip: 'Hacé el trazo de las ventanas bien limpio para que resalte el resplandor dorado adentro.',
      action: 'firme'
    },
    {
      title: 'Tinta en balcón, flores y escaleras',
      instruction:
        'Entintá la baranda, las cajitas con flores y enredaderas, la escalera de soga adelante y los escalones que asoman detrás del tronco.',
      tip: 'Mantené firmes las líneas de soporte para que el deck se sienta seguro.',
      action: 'firme'
    },
    {
      title: 'Tinta en tronco y raíces',
      instruction:
        'Repasá el contorno del gran tronco, las raíces extendidas sobre la lomita y unas cuantas líneas finas que marcan la textura de la corteza.',
      tip: 'Usá más grosor en el borde externo y trazos delicados adentro.',
      action: 'firme'
    },
    {
      title: 'Tinta en ramas y farolitos',
      instruction:
        'Entintá las ramas que sostienen la copa, los hilitos curvos de las guirnaldas y cada farolito de papel con sus detalles.',
      tip: 'Cuidá de no pasar tinta por el medio brillante de los faroles encendidos.',
      action: 'firme'
    },
    {
      title: 'Tinta en la copa verde',
      instruction:
        'Repasá las ondas suaves de los distintos racimos de hojas arriba y a los costados, dejando los grupos internos con trazos más livianos.',
      tip: 'No hace falta dibujar hoja por hoja: agrupar por masas hace el estilo anime súper limpio.',
      action: 'firme'
    },
    {
      title: 'Tinta en pradera y detalles del suelo',
      instruction:
        'Entintá el tronquito musgoso izquierdo, los honguitos, las hojitas y florecitas del primer plano y los bordes suaves del sendero.',
      tip: 'Variar el tamaño de las hojitas da mucha frescura al borde inferior.',
      action: 'firme'
    },
    {
      title: 'Tinta muy suave en arbustos lejanos',
      instruction:
        'Terminá el entintado sugiriendo apenas los arbustos bajitos del horizonte sin tocar las nubes del cielo.',
      tip: 'Dejar las nubes sin negro duro le da un volumen súper vaporoso.',
      action: 'firme'
    },
    {
      title: 'Goma limpia en la casita del árbol',
      instruction:
        'Cuando seque toda la tinta, pasá la goma blanca por completo para borrar todas las guías celestes y el lápiz grafito.',
      tip: '¡Precioso, Oli! Tu refugio en el árbol quedó súper prolijo y listo para cobrar vida.',
      action: 'goma'
    },
    {
      title: 'Cielo de atardecer pastel y nubes',
      instruction:
        'Pintá el cielo en celeste lavanda arriba bajando a durazno dorado suave cerca del horizonte y nubes crema rosadas en los costados.',
      tip: 'Ese fondo suave deja que la luz cálida de los faroles sea la gran estrella.',
      action: 'color'
    },
    {
      title: 'Copa frondosa en verdes salvia',
      instruction:
        'Coloreá la copa del árbol en capas de verde lima soleado arriba y verde bosque salvia más profundo debajo de las ramas y detrás de la casa.',
      tip: 'Sombreados más profundos atrás hacen destacar los farolitos luminosos.',
      action: 'color'
    },
    {
      title: 'Tronco cálido, pradera y sendero',
      instruction:
        'Pintá el tronco y las ramas en marrón corteza con reflejos musgosos en las raíces, el pasto en verde fresco y el caminito en arena cálida.',
      tip: 'Agregar un poquito de verde sobre la base del tronco lo integra perfecto al césped.',
      action: 'color'
    },
    {
      title: 'Casita de madera, tejas y chimenea',
      instruction:
        'Coloreá las paredes en crema cálido con vigas marrón madera, las tejas en ocre tostado, la chimenea gris con detalles terracota y el humo blanco suave.',
      tip: 'Dejar el techo apenas más brillante en el borde superior marca la luz del sol.',
      action: 'color'
    },
    {
      title: 'Ventanas encendidas y farolitos',
      instruction:
        'Pintá las ventanas de la casita en amarillo dorado radiante y cada farolito en tonos pastel crema, durazno, rosa y menta con un centro luminoso.',
      tip: 'Sumar un halo muy clarito alrededor de cada farol los hace parecer encendidos de verdad.',
      action: 'color'
    },
    {
      title: 'Flores del balcón, hongos y cierre',
      instruction:
        'Terminá pintando las flores rosadas y amarillas de las jardineras, los honguitos y las florecitas del primer plano junto a las sombras suaves bajo la cabaña.',
      tip: '¡Un escondite de ensueño, Oli! Qué lindo sería leer ahí mirando las estrellas.',
      action: 'color'
    }
  ],
  strokes: []
};
