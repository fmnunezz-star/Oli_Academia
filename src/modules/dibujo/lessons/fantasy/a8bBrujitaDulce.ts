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

/** Sección 8: Fantasía y Magia — Lección A8b (promovida desde A8-2 · 30 micro-pasos) */
export const A8B_LESSON: DrawingLesson = {
  id: 'anime-brujita-dulce-gatito',
  code: 'A8b',
  levelId: 'nivel-anime-fantasia',
  order: 51,
  title: 'Brujita Dulce con Sombrero y Gatito',
  subtitle: 'Tierna aprendiz de bruja en vestido lila con sombrero de luna y un gatito negro con moño',
  emoji: '🧙‍♀️',
  category: 'anime-fantasia',
  difficulty: 'Intermedio',
  durationMinutes: 23,
  materials: ANIME_MATERIALS,
  ...animeSteps('brujita-dulce-gatito'),
  steps: [
    {
      title: 'Óvalo de la cabeza y cruz',
      instruction:
        'Con lápiz celeste suave trazá un círculo ancho en el centro para la cabeza de la brujita y marcá la cruz vertical y horizontal del rostro.',
      tip: 'Correla apenitas hacia la izquierda para dejar buen lugar al gatito negro a la derecha.',
      action: 'suave'
    },
    {
      title: 'Ala ancha y cono del sombrero',
      instruction:
        'Encajá arriba un gran óvalo inclinado para el ala del sombrero mágico y encima un triángulo curvo con la punta doblada hacia la derecha.',
      tip: 'Dejá bastante margen arriba porque este sombrero gigante es el protagonista del look.',
      action: 'suave'
    },
    {
      title: 'Torso y campana del vestido',
      instruction:
        'Debajo de la cabeza dibujá un rectángulo chiquito para el pecho y un trapecio acampanado amplio para la falda con vuelo.',
      tip: 'Una proporción chibi de cabeza grande y vestido corto se ve súper adorable.',
      action: 'suave'
    },
    {
      title: 'Brazos, piernas y zapatitos',
      instruction:
        'Sumá el brazo izquierdo flexionado junto al pecho, el derecho extendido hacia el costado, dos piernas rectas y dos óvalos para los zapatos.',
      tip: 'Apuntá la mano derecha hacia el gatito para conectar a los dos personajes.',
      action: 'suave'
    },
    {
      title: 'Óvalos base del gatito negro',
      instruction:
        'A la derecha de la brujita ubicá un óvalo redondo para la cabeza del gatito, otro debajo para su cuerpo sentado y una curva suave para la cola.',
      tip: 'Hacé el gatito más bajito que la falda así queda una dupla bien equilibrada.',
      action: 'suave'
    },
    {
      title: 'Sombra en el piso y destellos',
      instruction:
        'Completá las guías celestes con el óvalo ancho de sombra debajo de ambos y pequeños puntos donde irán las estrellas flotantes.',
      tip: '¡Bárbaro, Oli! Ya tenés el encaje completo para arrancar el boceto en grafito.',
      action: 'suave'
    },
    {
      title: 'Ojos brillantes y sonrisa alegre',
      instruction:
        'Con lápiz grafito bocetá ambos ojos grandes color ámbar con brillos en forma de estrella, cejas suaves, naricita diminuta, boca abierta feliz y rubor.',
      tip: 'Dejá los destellos superiores y rombos blancos bien despejados adentro de cada iris.',
      action: 'normal'
    },
    {
      title: 'Melena bob castaña y flequillo',
      instruction:
        'Dibujá la carita redonda, el flequillo con mechones suaves cayendo sobre la frente y el corte bob ondulado abriéndose a ambos lados.',
      tip: 'Agregá dos o tres mechoncitos sueltos en las puntas para que el pelo tenga movimiento.',
      action: 'normal'
    },
    {
      title: 'Ala del sombrero y copa doblada',
      instruction:
        'Transformá las guías superiores en el ala curva del sombrero con borde grueso y la copa inclinada hacia la derecha con pliegues suaves.',
      tip: 'Curvar la punta hacia abajo le da un aire simpático y de cuento.',
      action: 'normal'
    },
    {
      title: 'Luna, moño lila y estrella colgante',
      instruction:
        'Agregá la cinta alrededor del sombrero, la luna creciente dorada al frente, el moño grande a la derecha y la cadenita con estrella colgando de la punta.',
      tip: 'Dibujá la luna bien gordita en el centro para que resalte apenas se la vea.',
      action: 'normal'
    },
    {
      title: 'Cuello redondeado y mangas globito',
      instruction:
        'Bocetá el cuello Peter Pan crema con moñito lila, la pechera con botoncitos, las dos mangas abullonadas y el cinturón fino.',
      tip: 'Hacé pequeñas arrugas en el puño de cada manga para dar ese volumen tierno.',
      action: 'normal'
    },
    {
      title: 'Falda amplia con encaje y volados',
      instruction:
        'Dibujá los pliegues suaves de la falda lila, la tira ondeada de encaje crema cerca del borde y el volado de enagua asomando abajo.',
      tip: 'Seguí una curva parecida a una sonrisa en todo el borde para darle volumen tridimensional.',
      action: 'normal'
    },
    {
      title: 'Manitos, medias rayadas y zapatos',
      instruction:
        'Bocetá la manito cerrada cerca del pecho, la otra abierta hacia la derecha, las medias con franjas horizontales y los zapatitos Mary Jane con hebilla.',
      tip: 'Asegurate de que las rayas de las medias sigan una ligera curva acompañando la pierna.',
      action: 'normal'
    },
    {
      title: 'Carita y orejas del gatito negro',
      instruction:
        'Pasá al gatito y dibujá sus orejitas triangulares, los ojos redondos con brillo, la naricita, la sonrisa en "w" y un par de bigotes finos.',
      tip: 'Unos ojos apenas más chicos y redondos hacen que el gatito se vea súper tierno.',
      action: 'normal'
    },
    {
      title: 'Moño, cuerpo y cola del gatito',
      instruction:
        'Agregá el moño lila grande en el cuello del gatito, las patitas delanteras juntas, el lomo curvo y la cola levantada hacia la derecha.',
      tip: 'Curvá la punta de la cola hacia afuera para transmitir curiosidad y buena onda.',
      action: 'normal'
    },
    {
      title: 'Estrellas y chispas flotantes',
      instruction:
        'Cerrá el boceto dibujando tres estrellas de cinco puntas, tres destellos de cuatro puntas y algunos puntitos suaves a los lados del vestido.',
      tip: 'No hace falta sobrecargar: unas pocas chispas bien repartidas iluminan toda la escena.',
      action: 'normal'
    },
    {
      title: 'Tinta en rostro, ojos y sonrisa',
      instruction:
        'Con microfibra negra firme entintá los ojos brillantes, pestañas, cejitas, nariz, sonrisa abierta, rubor suave y el contorno de la cara.',
      tip: 'Cuidá los brillitos en forma de rombo dentro de los ojos para no taparlos con tinta.',
      action: 'firme'
    },
    {
      title: 'Tinta en la melena bob ondulada',
      instruction:
        'Repasá el flequillo y los mechones sueltos del cabello bob alrededor de las mejillas y el cuello.',
      tip: 'Soltá la presión en las puntas curvas del pelo para lograr un trazo limpio.',
      action: 'firme'
    },
    {
      title: 'Tinta en sombrero, luna y moño',
      instruction:
        'Entintá el ala ancha del sombrero, la copa doblada, la cinta con su luna creciente, el moño derecho y la estrella colgando de la punta.',
      tip: 'Usá trazos finitos para las cuentitas de la cadena así la estrella se ve liviana.',
      action: 'firme'
    },
    {
      title: 'Tinta en cuello, torso y manitos',
      instruction:
        'Pasá a negro el cuello crema, el moñito del pecho, la pechera con botones, las mangas abullonadas y ambas manos.',
      tip: 'Dibujá los dedos de la mano abierta con líneas cortas y suaves.',
      action: 'firme'
    },
    {
      title: 'Tinta en falda, encaje y zapatos',
      instruction:
        'Entintá los pliegues del vestido, el encaje ondeado, la enagua, las piernas con medias rayadas y los dos zapatos Mary Jane.',
      tip: 'Dejá los contornos exteriores más firmes y las ondas del encaje más delicadas.',
      action: 'firme'
    },
    {
      title: 'Tinta completa del gatito negro',
      instruction:
        'Repasá las orejitas, la cara, los ojos (protegiendo el brillo), el moño lila, las patitas y la cola levantada del compañero felino.',
      tip: 'Si querés, reservá sus bigotes para trazarlos al final de un solo movimiento rápido.',
      action: 'firme'
    },
    {
      title: 'Tinta en estrellas y chispas mágicas',
      instruction:
        'Terminá el entintado repasando suavemente las estrellas de cinco puntas y los destellos alrededor de la brujita.',
      tip: 'Con trazos livianos en los brillos flotantes el personaje principal sigue mandando.',
      action: 'firme'
    },
    {
      title: 'Goma limpia en toda la lámina',
      instruction:
        'Cuando la tinta seque por completo, borrá con goma blanca todas las guías celestes y restos de grafito.',
      tip: '¡Quedó nítida y encantadora, Oli! Ya podés empezar a dar vida con colores pastel.',
      action: 'goma'
    },
    {
      title: 'Piel, ojos ámbar y pelo castaño',
      instruction:
        'Coloreá la piel durazno suave con rubor en mejillas, los ojos en ámbar dorado y el cabello bob en castaño chocolate tibio con brillos claros.',
      tip: 'Dejá una bandita más clarita cruzando el cabello para lograr brillo anime.',
      action: 'color'
    },
    {
      title: 'Sombrero lila, luna y estrella dorada',
      instruction:
        'Pintá el sombrero en lavanda pastel con sombras violeta suave bajo el ala, el moño más clarito y la luna y la estrella colgante en amarillo oro.',
      tip: 'El contraste del dorado cálido sobre el violeta hace resaltar muchísimo el sombrero.',
      action: 'color'
    },
    {
      title: 'Vestido lavanda y detalles crema',
      instruction:
        'Rellená el vestido en lila pastel suave dejando el cuello, la pechera, el encaje ondeado y la enagua en tono crema marfil.',
      tip: 'Sombreá ligeramente dentro de cada pliegue de la falda para darle caída real.',
      action: 'color'
    },
    {
      title: 'Medias rayadas y zapatos marrones',
      instruction:
        'Alterná franjas blancas y lavanda clarito en las medias y pintá los zapatos Mary Jane en marrón cuero con un brillito en la punta.',
      tip: 'Dejá un toque clarito en el empeine para que el calzado parezca barnizado.',
      action: 'color'
    },
    {
      title: 'Gatito negro carbón con moño lila',
      instruction:
        'Coloreá el pelaje del gatito en gris carbón oscuro suave (sin tapar sus ojitos ni bigotes), sus ojos en ámbar y su moño en lila haciendo juego.',
      tip: 'Usar carbón suave en vez de negro puro permite distinguir los detalles del gatito.',
      action: 'color'
    },
    {
      title: 'Estrellas doradas y sombra del piso',
      instruction:
        'Terminá pintando las estrellas y destellos en amarillo pastel y difuminá una sombra ovalada beige bajo los zapatos y el gatito.',
      tip: '¡Magia pura, Oli! Esta brujita y su michi están listos para una noche de hechizos dulces.',
      action: 'color'
    }
  ],
  strokes: []
};
