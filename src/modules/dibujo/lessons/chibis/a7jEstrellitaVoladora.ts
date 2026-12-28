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

/** Sección 7: Chibis Adorables — Lección A7j (30 micro-pasos) */
export const A7J_LESSON: DrawingLesson = {
  id: 'anime-chibi-estrellita-voladora',
  code: 'A7j',
  levelId: 'nivel-anime-chibi',
  order: 49,
  title: 'Chibi Estrellita Voladora',
  subtitle: 'Chibi rubia flotando con buzo celeste de estrellas, bufanda lila al viento y una estrella dorada gigante',
  emoji: '⭐',
  category: 'anime-chibi',
  difficulty: 'Intermedio',
  durationMinutes: 21,
  materials: ANIME_MATERIALS,
  ...animeSteps('chibi-estrellita-voladora'),
  steps: [
    {
      title: 'Óvalo de la cabeza apenas inclinado',
      instruction:
        'Con lápiz celeste suave dibujá el óvalo grande de la cabeza en el centro superior, inclinado apenitas hacia la izquierda y dejando aire a la derecha para el pelo largo al viento.',
      tip: 'Pensar en la dirección del vuelo desde el principio hace que pelo, bufanda y piernas fluyan juntos.',
      action: 'suave'
    },
    {
      title: 'Cruz guía del rostro sonriente',
      instruction:
        'Trazá el eje vertical acompañando la inclinación suave y la curva horizontal baja que ubicará ambos ojos mirando hacia adelante.',
      tip: 'Dejá buen espacio debajo para la gran estrella amarilla que abrazará al frente.',
      action: 'suave'
    },
    {
      title: 'Melena flotando y hebillitas',
      instruction:
        'Ubicá los dos óvalos grandes de los ojos y extendé una onda amplia hacia la derecha para encajar la melena rubia volando con dos marquitas arriba para las hebillitas de estrella.',
      tip: 'Abrir el pelo hacia atrás transmite al instante la velocidad suave del vuelo.',
      action: 'suave'
    },
    {
      title: 'Túnica diagonal y bufanda al viento',
      instruction:
        'Debajo de la cabeza dibujá una campana inclinada hacia la derecha para el buzo celeste de estrellas y una cinta curva saliendo del cuello hacia atrás para la bufanda lila.',
      tip: 'La diagonal del cuerpo es el secreto para que no parezca parada sino planeando por el cielo.',
      action: 'suave'
    },
    {
      title: 'Guía circular de la estrella gigante',
      instruction:
        'Delante a la izquierda, apoyada junto a su pecho, trazá un círculo amplio y dividilo con cinco marcas suaves para encajar la gran estrella esponjosa de cinco puntas.',
      tip: 'Usar un círculo guía te asegura que las cinco puntas de la estrella queden bien equilibradas.',
      action: 'suave'
    },
    {
      title: 'Piernitas voladoras, chispas y sombra',
      instruction:
        'Cerrá las guías celestes con dos piernas flexionadas hacia atrás a la derecha, tres rombitos para las chispas flotando y la elipse de sombra bien abajo separada del cuerpo.',
      tip: '¡Genial, Oli! Ya tenés el vuelo mágico completo listo para pasar al grafito.',
      action: 'suave'
    },
    {
      title: 'Ojos miel brillantes y boca alegre',
      instruction:
        'Con lápiz grafito bocetá ambos ojos grandes color miel con estrellita y circulitos blancos, cejitas suaves, la sonrisa abierta feliz y rayitas de rubor en ambas mejillas.',
      tip: 'Dejá las pestañas superiores bien expresivas para destacar la carita dulce entre tanto brillo.',
      action: 'normal'
    },
    {
      title: 'Carita redonda y flequillo suave',
      instruction:
        'Delineá las mejillas gorditas, la oreja derecha asomando y el flequillo rubio cayendo en mechones curvos sobre la frente.',
      tip: 'Dejá que un mechón fino del costado vuele apenas hacia atrás acompañando el viento.',
      action: 'normal'
    },
    {
      title: 'Melena larga al viento y hebillitas',
      instruction:
        'Dibujá la gran cabellera ondulada abriéndose hacia la derecha en mechas sedosas y trazá las dos hebillitas con forma de estrella (una más grande y otra chiquita) arriba a la derecha.',
      tip: 'Curvar las puntas de las ondas hacia arriba hace que el pelo parezca flotar sin peso.',
      action: 'normal'
    },
    {
      title: 'Gran estrella esponjosa abrazada',
      instruction:
        'Sobre el círculo izquierdo bocetá la estrella gigante de cinco puntas bien redondeadas y gorditas, como un almohadón mágico blando.',
      tip: 'Redondear cada punta evita ángulos duros y vuelve a la estrella súper abrazable.',
      action: 'normal'
    },
    {
      title: 'Bufanda lila volando atrás',
      instruction:
        'Trazá la bufanda gruesa rodeando el cuello con pliegues blandos y su punta larga ondeando suavemente hacia la derecha sobre el cabello.',
      tip: 'Acompañar la curva de la bufanda con la dirección del pelo unifica toda la corriente de aire.',
      action: 'normal'
    },
    {
      title: 'Bracito y manito abrazando la estrella',
      instruction:
        'Dibujá la manga celeste extendida hacia adelante con la manito pequeña apoyada sobre el borde derecho de la estrella gigante.',
      tip: 'Separar apenas los deditos abrazando la forma curva da un agarre súper tierno y natural.',
      action: 'normal'
    },
    {
      title: 'Túnica celeste con estrellitas',
      instruction:
        'Bocetá el cuerpo ancho del suéter largo inclinándose hacia la derecha, el ruedo suave abajo y varias estrellitas de cinco puntas repartidas sobre la tela.',
      tip: 'Incliná las estrellitas del estampado acompañando la caída del buzo para que se vean pintadas en la tela.',
      action: 'normal'
    },
    {
      title: 'Piernitas flexionadas en el aire',
      instruction:
        'Dibujá la pierna inferior estirada hacia atrás en diagonal y la otra pierna flexionada más arriba a la derecha para reforzar el efecto de vuelo.',
      tip: 'Alinear los deditos de los pies hacia atrás hace que la pose parezca flotar con ligereza.',
      action: 'normal'
    },
    {
      title: 'Medias blancas y zapatitos crema',
      instruction:
        'Trazá las medias cortitas sobre ambos tobillos y los dos zapatitos redondeados con tirita baja apuntando suavemente hacia el aire.',
      tip: 'Dejar los zapatos bien simples ayuda a que el foco quede en la carita y la estrella gigante.',
      action: 'normal'
    },
    {
      title: 'Chispas mágicas y sombra flotante',
      instruction:
        'Cerrá el boceto trazando tres estrellitas de cuatro puntas flotando a la derecha (una mediana arriba, otra grande al centro y una chiquita abajo) y la sombra baja en el suelo.',
      tip: 'Revisá que las distancias entre las chispas se vean naturales y aireadas.',
      action: 'normal'
    },
    {
      title: 'Tinta en ojos, sonrisa y rubor',
      instruction:
        'Con microfibra negra repasá firme ambos ojos (cuidando el contorno grueso y los brillos), las cejas, la boca abierta y las rayitas suaves del rubor.',
      tip: 'Un trazo seguro en las curvas de los ojos hace que la mirada brille desde el primer vistazo.',
      action: 'firme'
    },
    {
      title: 'Tinta en carita, melena y hebillitas',
      instruction:
        'Entintá el contorno facial, el flequillo, las ondas largas flotando hacia la derecha y las dos hebillitas de estrella arriba.',
      tip: 'Aflojá la presión al llegar a la puntita de cada onda para lograr un acabado ligero y sedoso.',
      action: 'firme'
    },
    {
      title: 'Tinta en la gran estrella esponjosa',
      instruction:
        'Repasá en negro firme todo el contorno suave y redondeado de la estrella gigante deteniéndote justo detrás de los deditos que la abrazan.',
      tip: 'Hacé cada curva de las puntas de una sola pasada continua para que quede bien redondita.',
      action: 'firme'
    },
    {
      title: 'Tinta en bufanda lila y manguita',
      instruction:
        'Entintá los pliegues suaves de la bufanda en el cuello, su punta volando a la derecha, la manga celeste y la manito sobre la estrella.',
      tip: 'Usá trazos un poco más delgaditos en los pliegues internos de la bufanda.',
      action: 'firme'
    },
    {
      title: 'Tinta en el buzo celeste de estrellas',
      instruction:
        'Pasá a tinta negra el contorno amplio del suéter largo y su ruedo ondulado abajo.',
      tip: 'Dejá sin tinta negra las estrellitas estampadas en la tela para que después luzcan súper dulces y suaves.',
      action: 'firme'
    },
    {
      title: 'Tinta en piernitas, medias y zapatos',
      instruction:
        'Repasá ambas piernas flexionadas en el aire, el borde de las medias y los zapatitos redondeados.',
      tip: 'Mantené las curvas de los zapatos delicadas y ligeras para conservar la sensación de vuelo.',
      action: 'firme'
    },
    {
      title: 'Tinta suave en las tres chispas',
      instruction:
        'Completá el entintado repasando apenas las tres estrellitas de cuatro puntas que flotan a la derecha.',
      tip: 'Trazar las chispas con presión muy liviana evita que compitan con la protagonista.',
      action: 'firme'
    },
    {
      title: 'Goma limpia sobre toda la hoja',
      instruction:
        'Una vez seca la tinta, pasá la goma blanca con suavidad para eliminar por completo las guías celestes y el grafito.',
      tip: 'Limpiá bien dentro de la estrella gigante para que el amarillo pastel luzca purísimo.',
      action: 'goma'
    },
    {
      title: 'Ojos miel, piel y rubor cálido',
      instruction:
        'Pintá los iris en dorado miel degradado con brillos blancos, la boca en rosa suave y aplicá piel durazno delicada en rostro, manito y piernas con rubor.',
      tip: 'Ese dorado cálido en los ojos hace eco con la gran estrella y el pelo rubio.',
      action: 'color'
    },
    {
      title: 'Pelo rubio durazno y hebillitas',
      instruction:
        'Coloreá la melena larga al viento en rubio durazno pastel dejando bandas claras arriba y sombritas melocotón en las ondas, y pintá las dos hebillitas en amarillo dorado.',
      tip: 'Dejar zonas muy claras cerca de las puntas refuerza la ligereza del cabello flotando.',
      action: 'color'
    },
    {
      title: 'Gran estrella amarilla esponjosa',
      instruction:
        'Pintá la estrella gigante en amarillo pastel luminoso dejando un brillo casi blanco en la cara superior y sombritas ocre tibio en los bordes de abajo y junto a la mano.',
      tip: 'Ese degradado suave convierte una estrella plana en un almohadón suave de luz.',
      action: 'color'
    },
    {
      title: 'Bufanda lila y túnica de estrellas',
      instruction:
        'Coloreá la bufanda al viento en lila pastel suave y la túnica en celeste lavanda dejando las estrellitas estampadas en amarillo manteca clarito.',
      tip: 'Mezclar celeste lavanda y lila pastel crea un cielo nocturno súper dulce en la ropa.',
      action: 'color'
    },
    {
      title: 'Medias, zapatitos y chispas doradas',
      instruction:
        'Dejá las medias blancas con sombrita tibia, pintá los zapatitos en crema dorado suave y rellená las tres chispitas flotantes de la derecha en amarillo muy clarito.',
      tip: 'Un toque sutil en las chispas deja el protagonismo total en tu chibi voladora.',
      action: 'color'
    },
    {
      title: 'Sombra flotante y cierre de sección',
      instruction:
        'Terminá pintando la sombra ovalada beige grisáceo bien abajo, separada de los pies, para hacer volar a tu chibi estrellita por toda la hoja.',
      tip: '¡Felicitaciones, Oli! Completaste toda la sección de Chibis Adorables con una escena mágica.',
      action: 'color'
    }
  ],
  strokes: []
};
