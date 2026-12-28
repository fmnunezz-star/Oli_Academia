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

/** Sección 7: Chibis Adorables — Lección A7b (30 micro-pasos) */
export const A7B_LESSON: DrawingLesson = {
  id: 'anime-chibi-taza-chocolate',
  code: 'A7b',
  levelId: 'nivel-anime-chibi',
  order: 41,
  title: 'Chibi con Taza de Chocolate',
  subtitle: 'Chibi sentada de dos colitas y moños crema, cárdigan trenzado lila, medias rayadas y taza con malvaviscos',
  emoji: '☕',
  category: 'anime-chibi',
  difficulty: 'Base',
  durationMinutes: 20,
  materials: ANIME_MATERIALS,
  ...animeSteps('chibi-taza-chocolate'),
  steps: [
    {
      title: 'Óvalo redondeado de la cabeza',
      instruction:
        'Con lápiz celeste suave trazá un óvalo bien ancho y centrado en la parte alta para encajar la cabecita de la chibi sentada.',
      tip: 'Dejá bastante espacio abajo y a los lados para ubicar sus dos colitas esponjosas, las piernas y la taza.',
      action: 'suave'
    },
    {
      title: 'Cruz central del rostro',
      instruction:
        'Marcá el eje vertical justo en el centro del óvalo y cruzalo con una curva horizontal baja para ubicar la línea de los ojos.',
      tip: 'En una postura frontal y tranquila, mantener la cruz bien derecha logra una expresión súper serena.',
      action: 'suave'
    },
    {
      title: 'Ojos, colitas bajas y moños',
      instruction:
        'Ubicá los dos óvalos de los ojos y sumá dos círculos suaves a la altura de las mejillas exteriores para encajar las dos colitas esponjosas.',
      tip: 'Anotá dos moñitos chiquitos arriba de cada círculo para saber exactamente dónde se atan las colitas.',
      action: 'suave'
    },
    {
      title: 'Cárdigan sentado y vestido interno',
      instruction:
        'Debajo de la cabeza dibujá una campana amplia inclinada un poco hacia la derecha para marcar el cárdigan tejido y el cuerpo sentado.',
      tip: 'Ensanchar la base hace que la postura sentada sobre el piso se sienta cómoda y estable.',
      action: 'suave'
    },
    {
      title: 'Cilindro de la taza de chocolate',
      instruction:
        'Delante del pecho, un poquito hacia la izquierda, trazá un rectángulo redondeado con tapa ovalada para encajar la gran taza y un arco lateral para el asa.',
      tip: 'Hacé la taza casi del tamaño del torso: ese contraste chibi vuelve la escena re acogedora.',
      action: 'suave'
    },
    {
      title: 'Piernitas estiradas y base',
      instruction:
        'Completá las guías celestes con dos óvalos alargados saliendo hacia abajo a la izquierda para los pies con medias y la elipse de apoyo en el suelo.',
      tip: '¡Genial, Oli! Ya tenés toda la composición lista para empezar el boceto en grafito.',
      action: 'suave'
    },
    {
      title: 'Ojos dorados grandes y cejas suaves',
      instruction:
        'Con lápiz grafito bocetá ambos ojos redondos con pestañas oscuras arriba, iris grandes, estrellita brillante y puntitos blancos, más dos cejitas dulces.',
      tip: 'Hacé las cejas cortitas y apenas inclinadas para transmitir una mirada calmita y abrigada.',
      action: 'normal'
    },
    {
      title: 'Sonrisa tierna y rubor cálido',
      instruction:
        'Dibujá la boquita cerrada con una curva pequeña feliz y cuatro rayitas diagonales finitas debajo de cada ojo para el rubor.',
      tip: 'Una sonrisa chica y suave queda ideal cuando la chibi disfruta una bebida calentita.',
      action: 'normal'
    },
    {
      title: 'Carita redonda y flequillo despeinado',
      instruction:
        'Repasá el contorno suave de las mejillas y la barbilla, y trazá el flequillo rubio en mechones delicados que se curvan sobre la frente.',
      tip: 'Alterná mechones anchos y finitos en el flequillo para darle un toque mullido y natural.',
      action: 'normal'
    },
    {
      title: 'Cabello suelto, orejitas y moños',
      instruction:
        'Delineá el contorno abombado del pelo arriba, la oreja derecha asomando entre los mechones y los dos moños de cinta a ambos lados.',
      tip: 'Dejá que unos rulos finos caigan delante de las mejillas para enmarcar mejor la sonrisa.',
      action: 'normal'
    },
    {
      title: 'Dos colitas esponjosas y rizadas',
      instruction:
        'Sobre los círculos laterales dibujá ambas colitas cortitas llenas de ondas y mechones curvos saliendo desde cada moño.',
      tip: 'Curvá las puntas hacia adentro y hacia afuera en forma de "S" para que se vean suaves y rizadas.',
      action: 'normal'
    },
    {
      title: 'Taza rosa, asa y malvaviscos',
      instruction:
        'Bocetá la taza grande con el borde superior ovalado, el asa curva a la izquierda, el chocolate humeante y varios malvaviscos redonditos flotando encima.',
      tip: 'Superponé los malvaviscos con curvitas irregulares y dibujá dos hilillos ondulados suaves de vapor.',
      action: 'normal'
    },
    {
      title: 'Manitos sosteniendo la taza',
      instruction:
        'Dibujá la mano derecha abrazando el costado derecho de la taza con deditos gorditos y los deditos de la mano izquierda asomando detrás del asa.',
      tip: 'Curvá cada dedito alrededor de la taza para que parezca que la sostiene de verdad.',
      action: 'normal'
    },
    {
      title: 'Cárdigan tejido con trenzas',
      instruction:
        'Trazá el cárdigan abierto sobre el vestido, con los bordes delanteros tejidos, las mangas abombadas llenas de dibujitos de trenza y el ruedo acanalado.',
      tip: 'Podés dibujar cada trenza encadenando óvalos en diagonal suavemente a lo largo de la manga.',
      action: 'normal'
    },
    {
      title: 'Falda del vestido crema interno',
      instruction:
        'Dentro de la abertura del cárdigan bocetá los pliegues amplios y suaves del vestido crema que cae entre las piernitas.',
      tip: 'Solo dos o tres líneas curvas suaves alcanzan para mostrar que la tela descansa sobre el piso.',
      action: 'normal'
    },
    {
      title: 'Medias rayadas y pie apoyado',
      instruction:
        'Cerrá el boceto trazando los dos piececitos sentados hacia la izquierda con medias largas a rayitas y la línea ovalada de apoyo.',
      tip: 'Curvá cada rayita alrededor del tobillo y la punta del pie para sugerir el volumen redondo.',
      action: 'normal'
    },
    {
      title: 'Tinta en ojos, sonrisa y rubor',
      instruction:
        'Con microfibra negra repasá firme ambos ojos (cuidando el espesor de las pestañas y los brillos), las cejas, la boquita feliz y el rubor.',
      tip: 'Asegurate de dejar intactas las estrellitas blancas dentro del iris antes de pasar a colorear.',
      action: 'firme'
    },
    {
      title: 'Tinta en carita, flequillo y moños',
      instruction:
        'Entintá el contorno de las mejillas, los mechones del flequillo, el pelo de la coronilla y los dos moñitos crema a los costados.',
      tip: 'Trazá los mechones más finos de la frente con un toque bien liviano para que no se vean rígidos.',
      action: 'firme'
    },
    {
      title: 'Tinta en ambas colitas rizadas',
      instruction:
        'Repasá en negro firme las ondas esponjosas de la colita izquierda y la colita derecha.',
      tip: 'Soltá la presión al llegar a cada puntita rizada para que el trazo termine súper fino.',
      action: 'firme'
    },
    {
      title: 'Tinta en taza, asa y malvaviscos',
      instruction:
        'Entintá el contorno limpio de la taza, su asa curva, los malvaviscos flotando encima y las líneas suaves del vapor.',
      tip: 'Para el vapor usá trazos muy finitos o dejalo suave para que después se funda en tono crema.',
      action: 'firme'
    },
    {
      title: 'Tinta en manitos y vestido interno',
      instruction:
        'Pasá a tinta negra ambas manitos abrazando la taza y los pliegues suaves del vestido crema entre el cárdigan.',
      tip: 'Cuidá que las líneas del vestido no invadan el borde inferior de la taza.',
      action: 'firme'
    },
    {
      title: 'Tinta en el cárdigan trenzado',
      instruction:
        'Repasá el contorno amplio del cárdigan, los puños acanalados y las trenzas suaves marcadas sobre las mangas.',
      tip: 'Hacé el borde exterior firme y las líneas internas del tejido más delicadas.',
      action: 'firme'
    },
    {
      title: 'Tinta en medias rayadas y piececitos',
      instruction:
        'Terminá el entintado repasando ambos pies con sus medias largas y las rayitas curvas que las rodean.',
      tip: 'Usá curvas parejas y suaves en las puntas de los pies para conservar esa ternura acolchada.',
      action: 'firme'
    },
    {
      title: 'Goma limpia sobre toda la hoja',
      instruction:
        'Cuando la tinta seque por completo, borrá suavemente todas las guías celestes y los restos de grafito.',
      tip: 'Cuidá pasar la goma despacito alrededor de las trenzas del cárdigan y los malvaviscos.',
      action: 'goma'
    },
    {
      title: 'Ojos miel, rubor y piel suave',
      instruction:
        'Pintá los ojos en castaño miel con brillo ámbar abajo, difuminá el rubor rosadito y aplicá piel durazno muy suave en la carita y las manitos.',
      tip: 'Sombreado tibio muy leve debajo del flequillo realza al instante la suavidad del rostro.',
      action: 'color'
    },
    {
      title: 'Cabello rubio miel y moños crema',
      instruction:
        'Coloreá todo el pelo y las colitas rizadas en rubio miel pastel con brillos claros arriba y sombritas más cálidas en las ondas, y pintá los moños en crema marfil.',
      tip: 'Dejar la franja de luz sin apretar el lápiz hace que el pelo se vea sedoso y brillante.',
      action: 'color'
    },
    {
      title: 'Taza rosa, chocolate y malvaviscos',
      instruction:
        'Pintá la taza en rosa pastel suave con sombrita en la base y el asa, el chocolate en marrón cacao cálido y dejá los malvaviscos en blanco crema.',
      tip: 'Agregar una rayita clara en el costado izquierdo de la taza da brillo de cerámica al instante.',
      action: 'color'
    },
    {
      title: 'Cárdigan lila pastel trenzado',
      instruction:
        'Coloreá todo el cárdigan en lavanda lila pastel marcando sombritas un poquito más profundas adentro de las trenzas, bajo las mangas y junto a la taza.',
      tip: 'Sombreado suave alrededor de cada trenza hace que el tejido salte de la hoja.',
      action: 'color'
    },
    {
      title: 'Vestido crema y medias rayadas',
      instruction:
        'Pintá el vestido interior en crema cálido con sombritas beige, y alterná rayas rosa pastel y amarillo crema en ambas medias largas.',
      tip: 'Esas rayas pastel en las medias combinan hermoso con la taza rosa y el cárdigan lila.',
      action: 'color'
    },
    {
      title: 'Sombra en el piso y toque final',
      instruction:
        'Completá tu dibujo sumando la sombra ovalada beige suave debajo de la chibi sentada y repasando con suavidad el vapor sobre la taza.',
      tip: '¡Qué calma y ternura, Oli! Tu chibi con chocolate caliente quedó perfecta para un día de frío.',
      action: 'color'
    }
  ],
  strokes: []
};
