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

/** Sección 8: Fantasía y Magia — Lección A8h (promovida desde A8-8 · 30 micro-pasos) */
export const A8H_LESSON: DrawingLesson = {
  id: 'anime-kitsune-cola-flores',
  code: 'A8h',
  levelId: 'nivel-anime-fantasia',
  order: 57,
  title: 'Kitsune con Cola de Flores',
  subtitle: 'Zorrito mágico crema sentado con moño rosa, cascabel dorado y tres colas llenas de flores',
  emoji: '🦊',
  category: 'anime-fantasia',
  difficulty: 'Intermedio',
  durationMinutes: 22,
  materials: ANIME_MATERIALS,
  ...animeSteps('kitsune-cola-flores'),
  steps: [
    {
      title: 'Óvalo ancho de la cabeza',
      instruction:
        'Con lápiz celeste suave trazá un óvalo ancho y mullido apenas inclinado a la derecha para la cabeza del zorrito kitsune.',
      tip: 'Dejá bastante espacio alrededor para las orejas altas y las tres colas esponjosas.',
      action: 'suave'
    },
    {
      title: 'Cruz facial y óvalos de ojos',
      instruction:
        'Dibujá la cruz central acompañando la ligera inclinación y ubicá dos círculos amplios separados para sus ojitos brillantes.',
      tip: 'Dejarlos un poquito bajos hace que la frente se vea adorable y juvenil.',
      action: 'suave'
    },
    {
      title: 'Dos grandes orejas puntiagudas',
      instruction:
        'Arriba de la cabeza levantá dos triángulos altos y anchos con las puntas apenas redondeadas para las típicas orejas de kitsune.',
      tip: 'Las orejas bien grandes son la firma mágica de este zorrito.',
      action: 'suave'
    },
    {
      title: 'Cuerpo sentado y cascabel guía',
      instruction:
        'Debajo de la cabeza ubicá un óvalo en forma de pera para el cuerpo sentado, la línea del collar y un circulito al frente para el cascabel.',
      tip: 'Mantené el torso compacto para que las colas floreadas se luzcan al máximo.',
      action: 'suave'
    },
    {
      title: 'Patas delanteras y trasera derecha',
      instruction:
        'Trazá las guías rectas de las dos patitas delanteras juntas al frente y un óvalo inclinado a la derecha para la pata trasera doblada.',
      tip: 'Alineá las bases de las patitas para que el kitsune quede bien firme.',
      action: 'suave'
    },
    {
      title: 'Tres colas en abanico y sombra',
      instruction:
        'Completá las guías celestes con una curva subiendo a la izquierda y dos arcos grandes abriéndose a la derecha para las tres colas, más la sombra.',
      tip: '¡Súper armónico, Oli! Ya tenemos al espíritu zorro encajado en la hoja.',
      action: 'suave'
    },
    {
      title: 'Ojos ámbar y carita dulce',
      instruction:
        'Con lápiz grafito bocetá ambos ojos grandes con pestañas finas y chispas blancas, cejitas redondas, naricita oscura, sonrisa en "w" y rubor.',
      tip: 'Agregá una pequeña colita en la esquina externa del ojo para el aire elegante de zorro.',
      action: 'normal'
    },
    {
      title: 'Mejillas peluditas y coronilla',
      instruction:
        'Convertí el óvalo facial en piquitos suaves de pelaje saliendo de las mejillas y dos o tres mechoncitos en la parte alta de la frente.',
      tip: 'Usá curvas suaves entre cada mechón para que parezca bien mullido.',
      action: 'normal'
    },
    {
      title: 'Orejas altas con pelitos adentro',
      instruction:
        'Delineá el borde externo e interno de ambas orejas y sumá mechones irregulares blancos asomando desde la parte interior baja.',
      tip: 'Esos pelitos en zigzag hacen que las orejas se vean súper esponjosas.',
      action: 'normal'
    },
    {
      title: 'Moño rosa grande y cascabel',
      instruction:
        'Dibujá la cinta alrededor del cuello, el moño con dos lazadas gorditas y puntas cortadas en "V", y el cascabel redondo con su ranura al centro.',
      tip: 'Dejá que las cintitas caigan sobre el pelaje del pecho con movimiento suave.',
      action: 'normal'
    },
    {
      title: 'Pecho esponjoso y patas delanteras',
      instruction:
        'Bocetá la melena mullida en picos cayendo sobre el pecho, las dos patitas delanteras firmes y sus deditos redondos apoyados.',
      tip: 'Bastan dos rayitas curvas cortas en cada pata para sugerir los dedos tiernos.',
      action: 'normal'
    },
    {
      title: 'Lomo y pata trasera doblada',
      instruction:
        'Trazá la curva suave de la cadera a la derecha, la pata trasera recogida con sus deditos y la patita trasera opuesta asomando a la izquierda.',
      tip: 'Un par de mechones en el costado de la pierna completan el volumen del cuerpo.',
      action: 'normal'
    },
    {
      title: 'Cola izquierda curva con flores',
      instruction:
        'Delineá la cola esponjosa que se curva hacia la izquierda con puntita suave y dibujá una ramita verde con flores de cerezo y florcitas blancas.',
      tip: 'Variá los tamaños de las flores para que la enredadera luzca natural.',
      action: 'normal'
    },
    {
      title: 'Dos colas derechas en abanico',
      instruction:
        'Bocetá las dos colas grandes saliendo por la derecha (una apuntando hacia arriba y la otra abriéndose hacia afuera) con puntas suaves y curvas.',
      tip: 'Hacé que se superpongan un poquito para lograr profundidad real.',
      action: 'normal'
    },
    {
      title: 'Flores de cerezo sobre las colas',
      instruction:
        'Agregá ramitas verdes curvas, flores rosadas de cinco pétalos con muesca y florcitas blancas pequeñas adornando ambas colas derechas.',
      tip: 'Dejá algunas flores sobre el borde y otras adentro para integrar todo el conjunto.',
      action: 'normal'
    },
    {
      title: 'Pétalos sueltos y destellos',
      instruction:
        'Cerrá el boceto sumando cuatro pétalos rosados cayendo en el aire, dos destellos de cuatro puntas y puntitos mágicos alrededor.',
      tip: 'Esos pétalos flotando le dan un aire primaveral y poético hermoso.',
      action: 'normal'
    },
    {
      title: 'Tinta en ojos, nariz y sonrisa',
      instruction:
        'Con microfibra negra firme entintá los ojos brillantes, pestañas, cejitas, nariz oscura y la sonrisa dulce en "w".',
      tip: 'Respetá los destellos blancos y puntitos internos para que la mirada resalte.',
      action: 'firme'
    },
    {
      title: 'Tinta en carita y orejas altas',
      instruction:
        'Repasá los piquitos de la frente y mejillas, el contorno firme de las dos orejas y los pelitos más suaves de su interior.',
      tip: 'Alivianá el trazo en los mechoncitos interiores para dar sensación de volumen.',
      action: 'firme'
    },
    {
      title: 'Tinta en moño y cascabel dorado',
      instruction:
        'Pasá a negro firme la cinta del cuello, las lazadas y puntas del moño y el cascabel redondo con su argollita y ranura.',
      tip: 'Dejá un puntito limpio en el cascabel para conservar su brillo metálico.',
      action: 'firme'
    },
    {
      title: 'Tinta en pecho y las cuatro patas',
      instruction:
        'Entintá el pecho esponjoso, ambas patitas delanteras, la pata trasera derecha y los deditos redondeados apoyados.',
      tip: 'Mantené una línea continua en la base de cada patita para fijar bien el apoyo.',
      action: 'firme'
    },
    {
      title: 'Tinta en las tres colas esponjosas',
      instruction:
        'Repasá el contorno suave de la cola izquierda y de las dos grandes colas derechas interrumpiendo donde se cruzan las flores.',
      tip: 'Trazar cada punta en curva continua hace que el pelaje se sienta liviano.',
      action: 'firme'
    },
    {
      title: 'Tinta en flores de cerezo y hojas',
      instruction:
        'Entintá con presión liviana las ramitas verdes, las hojitas y cada flor rosada y blanca trepando por las tres colas.',
      tip: 'Usá trazos delicados en las flores para que luzcan frágiles y delicadas.',
      action: 'firme'
    },
    {
      title: 'Tinta en pétalos flotantes y chispas',
      instruction:
        'Terminá pasando muy suave a tinta los pétalos sueltos en el aire y los pequeños destellos mágicos.',
      tip: '¡Un toque sutil en el aire hace que todo el kitsune cobre vida!',
      action: 'firme'
    },
    {
      title: 'Limpieza total con goma blanca',
      instruction:
        'Una vez seca la tinta negra, borrá suavemente todas las guías celestes y restos de lápiz hasta dejar la hoja impecable.',
      tip: '¡Te quedó precioso, Oli! Ahora los tonos crema, durazno y sakura van a brillar.',
      action: 'goma'
    },
    {
      title: 'Ojos ámbar, nariz y rubor',
      instruction:
        'Coloreá los ojos en degradado marrón ámbar hacia dorado miel cuidando los brillos blancos, la nariz en marrón oscuro y rubor rosado suave en mejillas.',
      tip: 'Esa mirada dorada combina de maravilla con el pelaje crema cálido.',
      action: 'color'
    },
    {
      title: 'Puntas durazno de orejas y patitas',
      instruction:
        'Difuminá un degradado coral durazno suave en las puntas y bordes internos de las orejas y en la parte baja de todas las patitas.',
      tip: 'Apretá un poco más en la punta y soltá la presión al fundir con el crema.',
      action: 'color'
    },
    {
      title: 'Moño rosa y cascabel dorado',
      instruction:
        'Pintá el moño del cuello en rosa salmón pastel con sombras suaves en el nudo y coloreá el cascabel en amarillo oro con su brillito claro.',
      tip: 'Dejá una rayita blanca arriba en el cascabel para que brille como metal pulido.',
      action: 'color'
    },
    {
      title: 'Pelaje crema en cuerpo y tres colas',
      instruction:
        'Aplicá sombras muy tenues en crema manteca y beige cálido bajo la barbilla, el pecho, los muslos y las curvas bajas de las tres colas.',
      tip: 'Dejá casi blanco el centro de la cara y las puntas de las colas para dar suavidad.',
      action: 'color'
    },
    {
      title: 'Flores de cerezo y enredaderas',
      instruction:
        'Coloreá las flores grandes en rosa sakura con centros tibios, las florcitas en crema blanco y las hojitas y tallos en verde salvia suave.',
      tip: 'Matizar apenitas el centro de cada pétalo con rosa más intenso le da vida.',
      action: 'color'
    },
    {
      title: 'Pétalos al viento y sombra suave',
      instruction:
        'Terminá pintando los pétalos flotantes en rosa pastel, las chispas en dorado suave y una sombra ovalada beige bajo las patas y colas.',
      tip: '¡Un kitsune encantado lleno de primavera, Oli! Te quedó divino.',
      action: 'color'
    }
  ],
  strokes: []
};
