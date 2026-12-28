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

/** Sección 6: Ropa y Outfits Anime — Lección A6b (30 micro-pasos) */
export const A6B_LESSON: DrawingLesson = {
  id: 'anime-uniforme-escolar-marinero',
  code: 'A6b',
  levelId: 'nivel-anime-ropa',
  order: 31,
  title: 'Uniforme Escolar Marinero',
  subtitle: 'Clásico seifuku anime en tres cuartos con cuello celeste rayado, moño rojo coral y falda plisada azul',
  emoji: '🎀',
  category: 'anime-ropa',
  difficulty: 'Base',
  durationMinutes: 18,
  materials: ANIME_MATERIALS,
  ...animeSteps('uniforme-escolar-marinero'),
  steps: [
    {
      title: 'Eje inclinado y cuello del maniquí',
      instruction:
        'Con lápiz celeste suave trazá el eje vertical apenas girado hacia la izquierda y ubicá la perilla y el cuello del maniquí arriba.',
      tip: 'Ese leve giro tres cuartos le da muchísima naturalidad al uniforme escolar.',
      action: 'suave'
    },
    {
      title: 'Trapecio de la camisa marinera',
      instruction:
        'Dibujá la caja suave y recta de la blusa corta marcando la caída de los hombros y la línea baja a la altura de la cintura.',
      tip: 'La blusa marinera es holgada y casi cuadrada, así que no hace falta ajustarla al medio.',
      action: 'suave'
    },
    {
      title: 'Mangas cortas y guía en V del cuello',
      instruction:
        'Sumá los dos trapecios cortos para las mangas abiertas a los costados y trazá una gran "V" sobre el pecho para el cuello marinero.',
      tip: 'Hacé la manga izquierda apenas más cortita por el ángulo tres cuartos del maniquí.',
      action: 'suave'
    },
    {
      title: 'Guía del moño rojo al frente',
      instruction:
        'Justo en el vértice de la "V" dibujá el círculo del nudo, dos óvalos suaves para las lazadas y dos rayas para las cintas.',
      tip: 'Mantener el moño bien pegado al cruce del cuello evita que se vea caído.',
      action: 'suave'
    },
    {
      title: 'Trapecio de la falda plisada',
      instruction:
        'Debajo de la blusa abrí un trapecio firme para la falda escolar marcando las diagonales guía de sus tablas verticales.',
      tip: 'Hacé que todas las líneas de los pliegues se abran levemente hacia abajo en abanico.',
      action: 'suave'
    },
    {
      title: 'Pedestal de madera y base',
      instruction:
        'Cerrá las guías celestes bajando el palo vertical hasta la base circular del maniquí y el óvalo suave de apoyo.',
      tip: '¡Bárbaro, Oli! Ya tenés el uniforme bien encajado y listo para bocetar en grafito.',
      action: 'suave'
    },
    {
      title: 'Perilla, cuello y pecho del maniquí',
      instruction:
        'Con lápiz grafito definí la perilla torneada, el cuello de tela lino y el triángulo del maniquí que asoma dentro de la blusa.',
      tip: 'Seguí las costuras sutiles del maniquí para acompañar la perspectiva tres cuartos.',
      action: 'normal'
    },
    {
      title: 'Solapa marinera con doble raya',
      instruction:
        'Dibujá el cuello ancho marinero abrazando ambos hombros hasta cruzarse en el pecho y trazá sus dos líneas paralelas claras en el borde.',
      tip: 'Dejá que la solapa se curve con suavidad sobre la clavícula para verse real.',
      action: 'normal'
    },
    {
      title: 'Moño coral de cuatro partes',
      instruction:
        'Bocetá el nudo central arrugadito, las dos lazadas mullidas y las dos cintas anchas cayendo con puntas suaves sobre el pecho.',
      tip: 'Unas rayitas cortas saliendo del nudo hacen que la cinta parezca bien atada.',
      action: 'normal'
    },
    {
      title: 'Blusa marinera y manga izquierda',
      instruction:
        'Delineá la manga corta izquierda con su borde ovalado abierto y el costado izquierdo de la camisa cayendo recto.',
      tip: 'Usá curvas livianas donde la tela forma pliegues cerca de la axila.',
      action: 'normal'
    },
    {
      title: 'Manga derecha y ruedo de camisa',
      instruction:
        'Bocetá la manga corta derecha más cercana al frente, el costado derecho y la curva pareja del ruedo inferior sobre la falda.',
      tip: 'Curvar apenas hacia abajo el borde de la blusa acompaña la redondez del cuerpo.',
      action: 'normal'
    },
    {
      title: 'Primeras tablas de la falda',
      instruction:
        'Marcá el nacimiento de las tablas en la cintura y dibujá la mitad izquierda de la falda plisada con bordes rectos en abanico.',
      tip: 'Mantené un ancho parecido en cada tabla para que el uniforme se vea impecable.',
      action: 'normal'
    },
    {
      title: 'Tablas derechas y contorno final',
      instruction:
        'Completá las tablas plisadas hacia la derecha haciendo que acompañen la curvatura suave del lado frontal.',
      tip: 'Alterná tramos curvos y puntas marcadas abajo para darle grosor real al doblado.',
      action: 'normal'
    },
    {
      title: 'Pliegues y dobleces del ruedo',
      instruction:
        'Cerrá la línea inferior de la falda dibujando cada pequeño escalón del zigzag suave que forman las tablas vistas desde adelante.',
      tip: 'Ese pequeño zigzag en la base es el secreto para que una falda plisada se vea profesional.',
      action: 'normal'
    },
    {
      title: 'Pedestal vertical del maniquí',
      instruction:
        'Bajá las dos líneas paralelas del palo de madera con su aro torneado en el medio saliendo justo por debajo de la falda.',
      tip: 'Asegurate de que el soporte caiga alineado con el eje vertical de la perilla de arriba.',
      action: 'normal'
    },
    {
      title: 'Base circular y óvalo de apoyo',
      instruction:
        'Terminá el boceto trazando la base circular de madera con su borde redondeado y la línea suave de sombra abajo.',
      tip: 'Chequeá que las dos mitades de la base estén parejas antes de pasar a tinta.',
      action: 'normal'
    },
    {
      title: 'Tinta en perilla y cuello',
      instruction:
        'Repasá con microfibra negra firme la perilla superior, el cuello del maniquí y el triangulito interior del escote.',
      tip: 'Usá trazos limpios y suaves en las costuras interiores del maniquí.',
      action: 'firme'
    },
    {
      title: 'Tinta en el cuello marinero',
      instruction:
        'Entintá el contorno de la solapa marinera y dibujá bien finitas las dos líneas paralelas blancas que la recorren.',
      tip: 'Girar apenas la hoja te ayuda a mantener parejas las dos rayas del cuello.',
      action: 'firme'
    },
    {
      title: 'Tinta en el moño del uniforme',
      instruction:
        'Pasá a tinta firme el nudo central, las dos lazadas y las puntas de las cintas, cuidando los pliegues internos.',
      tip: 'Apretá menos la punta al dibujar las arruguitas dentro del moño.',
      action: 'firme'
    },
    {
      title: 'Tinta en blusa y mangas cortas',
      instruction:
        'Definí en negro ambas mangas cortas, los bordes rectos de la camisa marinera y el ruedo suave sobre la cintura.',
      tip: 'Mantené el trazo firme y continuo en los hombros para lograr un estilo anime súper nítido.',
      action: 'firme'
    },
    {
      title: 'Tinta en tablas de la falda',
      instruction:
        'Entintá cada línea vertical de las tablas plisadas de izquierda a derecha sin invadir el borde inferior de la camisa.',
      tip: 'Si usás un solo movimiento fluido por tabla te van a salir súper derechas.',
      action: 'firme'
    },
    {
      title: 'Tinta en el ruedo en zigzag',
      instruction:
        'Repasá con microfibra el contorno externo y cada doblez curvo del ruedo de la falda escolar.',
      tip: 'Marcá firmes los pliegues inferiores para dar sensación de tela pesada y bien planchada.',
      action: 'firme'
    },
    {
      title: 'Tinta en pedestal y base',
      instruction:
        'Completá el entintado pasando a negro el soporte de madera y la base circular del maniquí.',
      tip: 'Cuidá la curva ovalada de adelante para que la base apoye natural en el piso.',
      action: 'firme'
    },
    {
      title: 'Goma limpia sobre el uniforme',
      instruction:
        'Una vez seca la microfibra, pasá la goma blanca por toda la hoja hasta borrar por completo el lápiz celeste y el grafito.',
      tip: '¡Súper limpio! Este seifuku clásico ya está listo para recibir color.',
      action: 'goma'
    },
    {
      title: 'Madera cálida y tela del maniquí',
      instruction:
        'Coloreá la perilla, el soporte y la base circular en madera miel con luz suave a la izquierda, y el cuello en beige claro.',
      tip: 'Un sombreado ligero a un costado da volumen de madera torneada al instante.',
      action: 'color'
    },
    {
      title: 'Cuello marinero celeste cielo',
      instruction:
        'Pintá la solapa marinera en celeste cielo suave dejando bien blancas e intactas sus dos rayitas paralelas en el borde.',
      tip: 'Dejar el blanco puro del papel en las rayas hace que el cuello brille muchísimo.',
      action: 'color'
    },
    {
      title: 'Moño rojo coral vibrante',
      instruction:
        'Coloreá el moño en rojo coral suave con sombras más intensas en el nudo y debajo de las lazadas.',
      tip: 'El rojo coral sobre el celeste cielo es la combinación clásica más linda del anime.',
      action: 'color'
    },
    {
      title: 'Camisa en blanco crema suave',
      instruction:
        'Sombreá la blusa marinera con un marfil crema muy tibio, sumando sombritas gris cálido bajo el moño, las mangas y los costados.',
      tip: 'No hace falta pintar fuerte: dejar el frente bien claro mantiene la camisa fresca y luminosa.',
      action: 'color'
    },
    {
      title: 'Falda plisada azul marino',
      instruction:
        'Pintá la falda en azul pizarra marino, oscureciendo cada tabla en su cara interior para resaltar el ritmo de los pliegues.',
      tip: 'Alternar tonos claros y oscuros tabla por tabla le da un volumen increíble.',
      action: 'color'
    },
    {
      title: 'Sombra en el piso y toque final',
      instruction:
        'Terminá sumando una sombra ovalada beige suave debajo de la base del maniquí para completar la escena.',
      tip: '¡Perfecto, Oli! Te quedó un uniforme escolar marinero directo de tu anime favorito.',
      action: 'color'
    }
  ],
  strokes: []
};
