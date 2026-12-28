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

/** Sección 10: Escenas y Fondos Anime — Lección A10b (promovida desde A10-2 · 30 micro-pasos) */
export const A10B_LESSON: DrawingLesson = {
  id: 'anime-ventana-atardecer-gato',
  code: 'A10b',
  levelId: 'nivel-anime-escenas',
  order: 71,
  title: 'Ventana al Atardecer con Gato',
  subtitle: 'Gatito naranja mirando el pueblo dorado desde un ventanal arqueado con cortinas al viento y taza humeante',
  emoji: '🌇',
  category: 'anime-escenas',
  difficulty: 'Avanzado',
  durationMinutes: 26,
  materials: ANIME_MATERIALS,
  ...animeSteps('ventana-atardecer-gato'),
  steps: [
    {
      title: 'Gran arco central de la ventana',
      instruction:
        'Con lápiz celeste suave trazá el gran arco de medio punto de la ventana en el centro de la hoja y bajá sus dos laterales rectos hasta el asiento.',
      tip: 'Dejá bastante margen a los lados para ubicar después las hojas abiertas y las cortinas volando.',
      action: 'suave'
    },
    {
      title: 'Asiento acolchado y perspectiva del borde',
      instruction:
        'Debajo de la ventana marcá un rectángulo ancho y apenas inclinado para el banco acolchado donde se sienta el gatito.',
      tip: 'Inclinar suavemente el borde inferior le da volumen real a la repisa interior.',
      action: 'suave'
    },
    {
      title: 'Hojas abiertas y barra de cortina',
      instruction:
        'Arriba trazá la línea horizontal del barral y dibujá dos trapecios altos inclinados hacia adentro para las ventanas de madera abiertas.',
      tip: 'Las hojas abiertas en ángulo crean un marco teatral que guía la vista directo hacia el sol.',
      action: 'suave'
    },
    {
      title: 'Silueta sentada del gatito',
      instruction:
        'Sobre la parte izquierda del banco encajá un círculo para la cabeza del gatito mirando hacia la derecha, dos triángulos de orejas y un óvalo inclinado para el cuerpo.',
      tip: 'Dejá una curva larga envolviendo la base del cuerpo para su colita enroscada.',
      action: 'suave'
    },
    {
      title: 'Cilindros de la taza y la maceta',
      instruction:
        'A la derecha sobre el almohadón ubicá un cilindrito chiquito para la taza humeante y un trapecio invertido con un óvalo arriba para la maceta con planta.',
      tip: 'Apoyar taza y maceta casi sobre la misma línea del asiento hace que el equilibrio sea perfecto.',
      action: 'suave'
    },
    {
      title: 'Horizonte del sol y curvas de cortinas',
      instruction:
        'Completá las guías celestes marcando el horizonte bajo con el circulito del sol dentro del arco y dos grandes curvas en "S" para las cortinas flameando.',
      tip: '¡Bárbaro, Oli! Ya tenés el encuadre súper cálido listo para empezar a bocetar en grafito.',
      action: 'suave'
    },
    {
      title: 'Gatito sentado mirando por la ventana',
      instruction:
        'Con lápiz grafito dibujá al gatito de perfil mirando afuera con sus orejas paradas, su pecho esponjoso, la pata delantera firme y la cola gruesa rodeando su costado.',
      tip: 'Sugerí algunos mechoncitos suaves en el pecho y la curva del lomo para que se sienta tierno y mullido.',
      action: 'normal'
    },
    {
      title: 'Taza con vapor y maceta con hojitas',
      instruction:
        'Bocetá la taza cerámica con su asa a la izquierda y tres rizos suaves de vapor subiendo, más la maceta de barro con su plantita llena de hojas ovaladas.',
      tip: 'Dibujá el vapor con líneas onduladas bien livianas para que no parezcan sólidas.',
      action: 'normal'
    },
    {
      title: 'Banco acolchado y pliegues',
      instruction:
        'Definí el almohadón mullido del asiento con pequeñas costuras hundidas, curvas suaves debajo del gato y la base de madera inclinada al frente.',
      tip: 'Hacé que el almohadón se hunda apenas bajo el peso del gatito para mayor realismo.',
      action: 'normal'
    },
    {
      title: 'Marco arqueado de madera profunda',
      instruction:
        'Delineá las molduras gruesas del arco de madera mostrando el espesor interior de la pared en el costado izquierdo y el alféizar recto abajo.',
      tip: 'Agregar ese grosor interior al arco hace que la ventana se vea sólida y acogedora.',
      action: 'normal'
    },
    {
      title: 'Ventanas de madera abiertas',
      instruction:
        'Bocetá los marcos y travesaños en cruz de ambas hojas de madera abiertas, sumando el picaporte metálico curvo en el borde exterior derecho.',
      tip: 'Asegurate de que los travesaños respeten la inclinación de cada hoja.',
      action: 'normal'
    },
    {
      title: 'Cortina izquierda flameando al viento',
      instruction:
        'Dibujá el barral superior con su perilla y hacé caer la cortina izquierda con pliegues largos que se abren suavemente hacia adentro por la brisa.',
      tip: 'Los pliegues nacen angostos arriba en el barral y se abren amplios en el vuelo de abajo.',
      action: 'normal'
    },
    {
      title: 'Cortina derecha en movimiento',
      instruction:
        'Trazá la cortina derecha superponiéndose apenitas por delante de la ventana abierta, terminando en ondas suaves y dobladas cerca de la esquina inferior.',
      tip: 'Dejá algunas partes semitransparentes mostrando apenas las líneas de la ventana detrás.',
      action: 'normal'
    },
    {
      title: 'Cuadro y estantes en las paredes',
      instruction:
        'En la pared izquierda asomá el borde de un cuadrito enmarcado, y en la derecha bocetá dos estantes de madera con un ramito seco colgado, libros y otro cuadro floral.',
      tip: 'Estos pequeños detalles en las paredes hacen que la habitación parezca habitada de verdad.',
      action: 'normal'
    },
    {
      title: 'Pueblo de techos y chimeneas',
      instruction:
        'Dentro de la ventana dibujá los techitos inclinados de las casitas del pueblo, las chimeneas, ventanitas chiquitas y los árboles redondeados entre ellas.',
      tip: 'Simplificá las tejas en poquitas rayitas suaves para que el paisaje respire calma.',
      action: 'normal'
    },
    {
      title: 'Colinas lejanas, sol y nubes',
      instruction:
        'Terminá el boceto trazando las colinas suaves detrás del pueblo, el disco redondo del sol apoyado sobre el valle y nubes alargadas en lo alto.',
      tip: 'Mantené las líneas del cielo bien sutiles para que después el degradado dorado brille solo.',
      action: 'normal'
    },
    {
      title: 'Tinta en gatito, taza y maceta',
      instruction:
        'Con microfibra negra repasá firme el perfil del gatito con sus pelitos suaves, la taza cerámica (dejando el vapor suave sin negro grueso) y la maceta con cada hoja.',
      tip: 'Alivianá el trazo en el interior de la planta y en las rayitas del pelaje del michi.',
      action: 'firme'
    },
    {
      title: 'Tinta en el banco acolchado',
      instruction:
        'Entintá el almohadón con sus pliegues delicados y la estructura de madera inferior siguiendo la inclinación hacia el frente.',
      tip: 'Trazos largos y continuos dejan el asiento bien firme y prolijo.',
      action: 'firme'
    },
    {
      title: 'Tinta en el arco principal',
      instruction:
        'Repasá en negro seguro las molduras curvas del gran arco y la repisa recta de madera debajo del gatito.',
      tip: 'Girar la hoja te ayuda a dibujar el arco de arriba con una sola curva fluida.',
      action: 'firme'
    },
    {
      title: 'Tinta en las dos hojas de ventana',
      instruction:
        'Entintá los marcos y divisiones de las ventanas abiertas respetando dónde las cortinas pasan por delante.',
      tip: 'Interrumpir la línea justo cuando cruza una tela logra un efecto de superposición impecable.',
      action: 'firme'
    },
    {
      title: 'Tinta en cortinas y barral',
      instruction:
        'Repasá el barral superior y todos los pliegues fluidos y ondulantes de ambas cortinas flameando en la brisa.',
      tip: 'Usá trazos livianos en los pliegues interiores para que las cortinas parezcan bien finitas.',
      action: 'firme'
    },
    {
      title: 'Tinta en cuadros y estantes laterales',
      instruction:
        'Entintá los estantes derechos, el cuadrito floral, los libros apoyados, el ramito de hierbas colgando y el cuadro del borde izquierdo.',
      tip: 'Cuidá los trazos verticales cortitos para que los estantes queden bien derechos.',
      action: 'firme'
    },
    {
      title: 'Tinta en el pueblo lejano',
      instruction:
        'Cerrá el entintado repasando muy suave los techitos, chimeneas y árboles del pueblo afuera, dejando el sol y las nubes apenas sugeridos.',
      tip: 'No uses negro grueso en el horizonte para conservar esa atmósfera mágica de distancia.',
      action: 'firme'
    },
    {
      title: 'Goma limpia en toda la ventana',
      instruction:
        'Una vez seca la tinta, pasá la goma blanca con suavidad por toda la hoja para limpiar las guías celestes y el grafito.',
      tip: '¡Divino, Oli! La escena quedó súper nítida y lista para bañarla en luz de atardecer.',
      action: 'goma'
    },
    {
      title: 'Cielo dorado, durazno y sol',
      instruction:
        'Pintá el cielo en degradado desde lavanda claro arriba hacia durazno y amarillo oro brillante alrededor del sol blanco radiante.',
      tip: 'Dejar el centro del sol casi puro en blanco hace que toda la lámina ilumine.',
      action: 'color'
    },
    {
      title: 'Pueblo, techos terracota y colinas',
      instruction:
        'Coloreá las colinas en lila cálido suave, los techos del pueblo en teja terracota, las casitas en crema y los árboles en verde musgo bañado de oro.',
      tip: 'Sumar un toque de amarillo cerca del sol unifica todo el paisaje lejano.',
      action: 'color'
    },
    {
      title: 'Paredes, madera y marcos cálidos',
      instruction:
        'Pintá las paredes en crema beige suave, los marcos arqueados y ventanas en madera miel con sombras avellana y los adornitos de los estantes.',
      tip: 'Oscurecé un poco más los rincones alejados de la luz para que el ventanal destaque más.',
      action: 'color'
    },
    {
      title: 'Cortinas translúcidas y rayos de luz',
      instruction:
        'Coloreá las cortinas en blanco crema con sombritas durazno y tirá suaves veladuras doradas en diagonal atravesando el aire, las telas y el asiento.',
      tip: 'Esos haces de luz en diagonal son el secreto clásico del anime al atardecer.',
      action: 'color'
    },
    {
      title: 'Gatito naranja con borde iluminado',
      instruction:
        'Pintá el lomo y la cola del gatito con rayitas atigradas naranja caramelo, dejando su pecho y el contorno frente al sol en blanco crema brillante.',
      tip: 'Ese borde luminoso frente a la ventana hace que parezca bañado de sol de verdad.',
      action: 'color'
    },
    {
      title: 'Taza, maceta verde y toque final',
      instruction:
        'Terminá pintando la taza en crema rosado con su vapor blanco, la maceta terracota con hojitas verde salvia y las sombras tibias bajo cada objeto.',
      tip: '¡Qué paz transmite este atardecer, Oli! Te quedó súper cálido y acogedor.',
      action: 'color'
    }
  ],
  strokes: []
};
