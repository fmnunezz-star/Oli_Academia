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

/** Sección 8: Fantasía y Magia — Lección A8i (promovida desde A8-9 · 30 micro-pasos) */
export const A8I_LESSON: DrawingLesson = {
  id: 'anime-princesa-nieves-copos',
  code: 'A8i',
  levelId: 'nivel-anime-fantasia',
  order: 58,
  title: 'Princesa de las Nieves con Copos',
  subtitle: 'Princesa invernal de cabello plateado celeste con tiara, vestido con piel suave y copos flotantes',
  emoji: '❄️',
  category: 'anime-fantasia',
  difficulty: 'Intermedio',
  durationMinutes: 23,
  materials: ANIME_MATERIALS,
  ...animeSteps('princesa-nieves-copos'),
  steps: [
    {
      title: 'Óvalo de la cabeza y cruz',
      instruction:
        'Con lápiz celeste suave trazá un óvalo redondo arriba en el centro con la cruz facial apenas girada hacia la izquierda.',
      tip: 'Dejá bastante margen arriba para su delicada tiara de cristal.',
      action: 'suave'
    },
    {
      title: 'Arco guía de la tiara',
      instruction:
        'Apoyá sobre la coronilla un arco angosto que termine en un pico central donde después irán las filigranas y la gema de hielo.',
      tip: 'Hacerla simétrica respecto a la cruz asegura que quede derechita.',
      action: 'suave'
    },
    {
      title: 'Capita y gran campana del vestido',
      instruction:
        'Debajo de la cabeza ubicá una capita redondeada, el corsé fino y una campana ancha y larga hasta las rodillas para la falda invernal.',
      tip: 'Una falda amplia y abombada le da todo el porte de princesa de cuento.',
      action: 'suave'
    },
    {
      title: 'Brazo alzado y brazo extendido',
      instruction:
        'Sacá el brazo izquierdo hacia arriba con la palma girada para sostener un copo en el aire, y el derecho relajado hacia afuera.',
      tip: 'Dejá un espacio libre arriba de la mano izquierda para el copo grande de nieve.',
      action: 'suave'
    },
    {
      title: 'Melena larga ondulada de fondo',
      instruction:
        'Rodeá la cabeza y los hombros con dos líneas curvas amplias que enmarquen el cabello cayendo detrás de la espalda.',
      tip: 'Hacé el volumen más ancho en el costado derecho para equilibrar el copo.',
      action: 'suave'
    },
    {
      title: 'Piernas, zapatitos y sombra',
      instruction:
        'Cerrá las guías celestes con dos piernas juntitas, óvalos para las chatitas, un circulito donde flotará el copo grande y la sombra ovalada.',
      tip: '¡Genial, Oli! Ya tenemos a la princesa invernal encajada a la perfección.',
      action: 'suave'
    },
    {
      title: 'Ojos celestes y sonrisa tranquila',
      instruction:
        'Con lápiz grafito bocetá ambos ojos grandes color cielo con brillos blancos, pestañas suaves, cejas finas, naricita puntito, sonrisa dulce y rubor.',
      tip: 'Dejá la base del iris bien luminosa para reflejar la frescura de la nieve.',
      action: 'normal'
    },
    {
      title: 'Tiara de hielo con filigranas',
      instruction:
        'Sobre el arco superior dibujá la corona delicada con un rombo central grande, arquitos calados y perlitas en las puntas.',
      tip: 'Hacé primero el eje central y copiá las curvas hacia ambos lados.',
      action: 'normal'
    },
    {
      title: 'Flequillo, trenza y melena ondulada',
      instruction:
        'Delineá la carita, el flequillo largo en puntas suaves, el pequeño torzado lateral derecho y las ondas largas del cabello plateado.',
      tip: 'Unos mechoncitos finos sueltos a los lados le dan suavidad de invierno.',
      action: 'normal'
    },
    {
      title: 'Cuello y capita con borde mullido',
      instruction:
        'Bocetá el cuello redondeado de piel blanca esponjosa, el moñito celeste al frente y la capita corta rematada también con ondas mullidas.',
      tip: 'Usá curvas chiquitas encadenadas tipo nube para imitar el peluche invernal.',
      action: 'normal'
    },
    {
      title: 'Corsé acordonado y mangas abrigadas',
      instruction:
        'Dibujá el centro crema con lazos en cruz, las dos mangas largas con puños de piel esponjosa y ambas manos abiertas con deditos finos.',
      tip: 'Cuidá la palma abierta mirando hacia arriba como si conjurara el copo.',
      action: 'normal'
    },
    {
      title: 'Sobrefalda con piel y dos moños',
      instruction:
        'Trazá los dos paños abiertos de la sobrefalda bordeados de piel blanca con un moñito celeste en cada costado.',
      tip: 'Hacé el borde ondeado de la piel siguiendo la curvatura amplia del vestido.',
      action: 'normal'
    },
    {
      title: 'Falda central con copos y ruedo',
      instruction:
        'Agregá la gran tira de piel mullida en el ruedo, la enagua plisada asomando debajo y los copos de nieve dibujados sobre el paño celeste.',
      tip: 'Ubicá un copo grande bien centrado y otros más chicos hacia los lados.',
      action: 'normal'
    },
    {
      title: 'Medias y chatitas con cintas',
      instruction:
        'Bocetá las dos piernas rectas y las chatitas celestes con cintas cruzadas sobre el empeine y pequeños moñitos a los costados.',
      tip: 'Esos moñitos combinan con los del vestido y cierran el diseño con armonía.',
      action: 'normal'
    },
    {
      title: 'Copo grande flotando sobre la mano',
      instruction:
        'Arriba de la palma levantada dibujá un copo de nieve de seis brazos simétricos con pequeñas ramitas en "V" en cada punta.',
      tip: 'Trazá primero una estrella de tres líneas cruzadas para que te salga súper derecho.',
      action: 'normal'
    },
    {
      title: 'Copos pequeños y destellos',
      instruction:
        'Completá el boceto agregando dos copos más chicos a izquierda y derecha del vestido y dos chispitas de cuatro puntas cerca de la mano.',
      tip: 'Variar el tamaño de los copos crea sensación de nevada suave.',
      action: 'normal'
    },
    {
      title: 'Tinta en ojos, sonrisa y tiara',
      instruction:
        'Con microfibra negra firme repasá los ojos brillantes, cejas, nariz, sonrisa, la carita y cada curvita delicada de la tiara de cristal.',
      tip: 'Usá tu trazo más fino en las filigranas de la corona para que luzca elegante.',
      action: 'firme'
    },
    {
      title: 'Tinta en flequillo y melena plateada',
      instruction:
        'Entintá los mechones del flequillo, el torzado lateral derecho y todas las ondas largas del cabello cayendo sobre los hombros.',
      tip: 'Hacé más sutiles las rayas internas del pelo para conservar la liviandad.',
      action: 'firme'
    },
    {
      title: 'Tinta en capita, cuello y moño',
      instruction:
        'Pasá a negro firme las ondas esponjosas del cuello, el moñito del pecho, la capita corta y su borde mullido.',
      tip: 'Alternar curvas más grandes y más chiquitas hace natural la textura de piel.',
      action: 'firme'
    },
    {
      title: 'Tinta en corsé, mangas y manos',
      instruction:
        'Repasá los lacitos cruzados del corsé, ambas mangas largas con puños mullidos y los deditos delicados de la mano levantada y la bajada.',
      tip: 'Cuidá el espacio entre los dedos para que las manos se vean súper finas.',
      action: 'firme'
    },
    {
      title: 'Tinta en falda, moños y ruedo',
      instruction:
        'Entintá los paños abiertos, los dos moñitos laterales, el borde grueso de piel en el ruedo y la enagua plisada inferior.',
      tip: 'Dejá sin tinta negra fuerte los copos dibujados sobre la tela para que queden blancos.',
      action: 'firme'
    },
    {
      title: 'Tinta en piernas y chatitas',
      instruction:
        'Pasá a tinta las piernas, las chatitas invernales, sus cintas entrecruzadas y los moñitos laterales.',
      tip: 'Mantené firmes las líneas de apoyo en la suela de ambos zapatitos.',
      action: 'firme'
    },
    {
      title: 'Tinta suave en copos flotantes',
      instruction:
        'Completá el entintado repasando muy suave los copos de nieve y las chispitas alrededor de la princesa.',
      tip: 'Si preferís, podés dejarlos súper claritos para darles look de hielo real.',
      action: 'firme'
    },
    {
      title: 'Limpieza total con goma blanca',
      instruction:
        'Cuando seque bien la tinta, borrá con goma blanca todas las guías celestes y restos de lápiz hasta dejar el dibujo impecable.',
      tip: '¡Parece salida de un palacio de cristal, Oli! Ya llega la magia de los colores fríos.',
      action: 'goma'
    },
    {
      title: 'Piel, rubor y ojitos azul hielo',
      instruction:
        'Coloreá la piel en durazno rosado bien claro con rubor suave en mejillas y pintá los iris en azul cielo degradado hacia blanco abajo.',
      tip: 'Respetá los brillos blancos para que la mirada luzca fresca y cristalina.',
      action: 'color'
    },
    {
      title: 'Cabello plateado y tiara celeste',
      instruction:
        'Pintá toda la melena en celeste glaciar muy clarito con sombras gris azulado en los rizos y matizá la tiara en plata celeste dejando brillos blancos.',
      tip: 'Dejar gran parte de la coronilla casi blanca logra el efecto de pelo de nieve.',
      action: 'color'
    },
    {
      title: 'Capita, mangas y falda periwinkle',
      instruction:
        'Coloreá la capita, las mangas y los paños exteriores en azul lavanda pálido y el paño central en celeste hielo respetando los copos blancos.',
      tip: 'Apretá apenas más bajo la cintura y los pliegues para darle volumen al vestido.',
      action: 'color'
    },
    {
      title: 'Bordes mullidos crema y moños',
      instruction:
        'Sombreá muy suave el borde bajo de toda la piel esponjosa en crema beige tibio dejando lo alto blanco, y pintá todos los moñitos en celeste.',
      tip: 'Ese toque crema tibio en los bordes mullidos equilibra los colores fríos del vestido.',
      action: 'color'
    },
    {
      title: 'Chatitas celestes con cintas',
      instruction:
        'Pintá ambas chatitas en celeste glaciar degradado con sombritas suaves en los talones y moñitos a juego.',
      tip: 'Dejá una puntita iluminada arriba de cada zapatito.',
      action: 'color'
    },
    {
      title: 'Copos brillantes y sombra en el piso',
      instruction:
        'Terminá matizando los copos flotantes en celeste hielo muy tenue y difuminá una sombra ovalada beige suave debajo de las chatitas.',
      tip: '¡Una princesa de las nieves espectacular, Oli! Todo brilla con magia invernal.',
      action: 'color'
    }
  ],
  strokes: []
};
