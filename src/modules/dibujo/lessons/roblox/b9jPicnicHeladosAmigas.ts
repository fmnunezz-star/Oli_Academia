import type { DrawingLesson } from '../../types';

const ROBLOX_DUO_MATERIALS = [
  'Lápiz celeste o HB suave',
  'Lápiz 2B y goma blanca',
  'Microfibra o marcador negro fino',
  'Lápices o marcadores de colores'
];

const SLUG = 'duo-picnic-helados-amigas';

/** Lección B9j: Tarde de Helados Juntas (30 micro-pasos) */
export const B9J_LESSON: DrawingLesson = {
  id: `roblox-${SLUG}`,
  code: 'B9j',
  levelId: 'nivel-roblox-duos',
  order: 89,
  title: 'Tarde de Helados Juntas',
  subtitle: 'Dos amigas Roblox compartiendo cucuruchos pastel con vestido a cuadros coral, blusa crema y pollera turquesa',
  emoji: '🍦',
  category: 'roblox-duos',
  difficulty: 'Intermedio',
  durationMinutes: 26,
  materials: ROBLOX_DUO_MATERIALS,
  coverImage: `./images/dibujo/roblox/${SLUG}-paso-30.webp`,
  stepImages: Array.from({ length: 30 }, (_, i) => `./images/dibujo/roblox/${SLUG}-paso-${i + 1}.webp`),
  steps: [
    {
      title: 'Dos cabezas lado a lado y ejes finos',
      instruction:
        'Con lápiz celeste suave dibujá ambas cabezas redondeadas separadas por un espacio cómodo en el centro y marcá sus ejes verticales.',
      tip: 'Dejá bastante margen a los costados exteriores para ubicar los dos cucuruchos altos.',
      action: 'suave'
    },
    {
      title: 'Líneas de mirada y hombros simétricos',
      instruction:
        'Trazá la curva horizontal media de los ojos en cada óvalo y dos líneas parejas por debajo de los mentones para situar los hombros.',
      tip: 'Mantener las dos caras bien alineadas hace que el dúo se vea armónico y alegre.',
      action: 'suave'
    },
    {
      title: 'Vestido a cuadros y blusa con pollera',
      instruction:
        'Armá a la izquierda el torso con el vestido acampanado de tiradores, y a la derecha la blusa abullonada junto con la pollera tableada.',
      tip: 'La silueta triangular equilibrada en ambas prendas unifica las dos figuras.',
      action: 'suave'
    },
    {
      title: 'Cucuruchos exteriores y brazos interiores',
      instruction:
        'Ubicá un triángulo invertido con círculo arriba a cada costado exterior para los helados y bajá los dos brazos interiores relajados con sus manos en C.',
      tip: 'Apoyar los cucuruchos cerca de las mejillas enmarca súper bien las sonrisas.',
      action: 'suave'
    },
    {
      title: 'Piernas Roblox, sandalias y Mary Jane',
      instruction:
        'Planteá los dos pares de piernas anchas rectas y cerrá abajo con óvalos suaves para las sandalias crema y los zapatos marrones con correa.',
      tip: 'Una leve abertura en los pies izquierdos le suma ritmo natural a la postura.',
      action: 'suave'
    },
    {
      title: 'Melena, rodetitos bajos y sombra larga',
      instruction:
        'Agregá la melena ondulada izquierda, los dos rodetitos bajos derechos con cintas y la elipse punteada amplia que une ambos pares de pies.',
      tip: 'Dejar los rodetes bajos a la altura de las mejillas crea una silueta bien distinta al lado izquierdo.',
      action: 'suave'
    },
    {
      title: 'Carita dulce de la amiga de pelo cobrizo',
      instruction:
        'Con lápiz de grafito definí las mejillas redondeadas, los ojos grandes castaños con brillo, rubor rosado y una sonrisa serena.',
      tip: 'Un trazo suave en la pestaña inferior deja la mirada abierta y tierna.',
      action: 'normal'
    },
    {
      title: 'Carita sonriente de la amiga derecha',
      instruction:
        'Dibujá en el rostro derecho los ojos oscuros brillantes, cejas livianas y la boca abierta feliz disfrutando de la tarde de helados.',
      tip: 'Cuidá que las pupilas queden ubicadas a la misma altura en ambas caras.',
      action: 'normal'
    },
    {
      title: 'Melena cobriza con hebilla de frutilla',
      instruction:
        'Bocetá el flequillo abierto suave, las puntas ondeadas sobre los hombros y la hebilla pequeña con forma de frutilla y hojitas verdes arriba.',
      tip: 'Ese detalle diminuto en el cabello anticipa los colores del helado rosa.',
      action: 'normal'
    },
    {
      title: 'Rodetes bajos oscuros con lazos durazno',
      instruction:
        'Armá el flequillo tupido recto, los dos rodetes bajos laterales y los moños en tono durazno atados a ambos lados de la cabeza.',
      tip: 'Inclinar las puntas de las cintas hacia abajo aporta fluidez a los lazos.',
      action: 'normal'
    },
    {
      title: 'Helado doble con cereza a la izquierda',
      instruction:
        'Definí el cono con textura de rombos, la bocha inferior de crema, la bocha superior de frutilla y la cereza con cabito encima, junto a la mano en C.',
      tip: 'Curvar los bordes inferiores de cada bocha da sensación de helado cremoso.',
      action: 'normal'
    },
    {
      title: 'Helado menta y espiral crema a la derecha',
      instruction:
        'Dibujá el cucurucho derecho con rombos suaves, la bocha de menta granizada con chispitas oscuras y el remolino alto de crema arriba.',
      tip: 'Sumar un pico curvado arriba termina el espiral en un toque clásico.',
      action: 'normal'
    },
    {
      title: 'Vestido coral sobre remera blanca',
      instruction:
        'Trazá la remera blanca interior, los tiradores del vestido y el vuelo amplio con pliegues leves reservando las líneas suaves para el cuadriculado.',
      tip: 'Dejar la manga corta y el brazo interior bien despejados conserva la limpieza.',
      action: 'normal'
    },
    {
      title: 'Blusa abullonada y pollera turquesa',
      instruction:
        'Dibujá el escote cuadrado, las mangas infladas con elástico suave y la pollera tableada que abre en seis pliegues parejos hacia abajo.',
      tip: 'Las mangas globito aportan dulzura vintage al lado de la pollera recta.',
      action: 'normal'
    },
    {
      title: 'Medias y sandalias crema con tiras',
      instruction:
        'Pasá en grafito las piernas izquierdas, las medias blancas acanaladas y las sandalias abiertas con tiras anchas y hebilla lateral.',
      tip: 'Dejá ver el bisel interior del bloque en cada pierna para reforzar la vista 3D.',
      action: 'normal'
    },
    {
      title: 'Medias altas y Mary Jane marrones',
      instruction:
        'Completá las piernas derechas, las medias blancas lisas y las chatitas redondeadas marrones con su correa clásica sobre el empeine.',
      tip: 'Asegurate de que las cuatro puntas apoyen firmes en la misma elipse del suelo.',
      action: 'normal'
    },
    {
      title: 'Entintado de los dos rostros felices',
      instruction:
        'Con microfibra negra repasá ambos mentones, los cuatro ojos expresivos, pestañas definidas y las sonrisas sin tapar los brillos.',
      tip: 'Dejá la línea superior de la pupila firme para enmarcar el iris.',
      action: 'firme'
    },
    {
      title: 'Entintado de cabellos, frutilla y lazos',
      instruction:
        'Entintá las ondas cobrizas y la frutilla con sus hojitas a la izquierda, más el flequillo, los rodetes bajos y los moños durazno a la derecha.',
      tip: 'Mantené las líneas del cabello interno más finas que el contorno exterior.',
      action: 'firme'
    },
    {
      title: 'Entintado de los dos cucuruchos',
      instruction:
        'Pasá en limpio los conos con sus líneas cruzadas, las bochas rizadas, la cereza con tallo y el remolino alto de vainilla sosteniéndose en ambas manos.',
      tip: 'Dibujá la trama de rombos con la presión más suave de la microfibra.',
      action: 'firme'
    },
    {
      title: 'Entintado del vestido y brazo izquierdo',
      instruction:
        'Definí el cuello de la remera blanca, los tiradores y bordes del vestido coral, la manga y el brazo relajado con su mano en C.',
      tip: 'Las rayitas de los cuadros lucirán mucho mejor pintadas a lápiz sin tinta gruesa.',
      action: 'firme'
    },
    {
      title: 'Entintado de blusa y pollera turquesa',
      instruction:
        'Repasá el escote cuadrado, los pliegues suaves de las mangas globito, el brazo interior derecho y las tablas firmes de la pollera.',
      tip: 'Cerrá el elástico de la cintura antes de bajar las líneas de las tablas.',
      action: 'firme'
    },
    {
      title: 'Entintado de piernas y sandalias crema',
      instruction:
        'Entintá las aristas frontales y laterales de las piernas izquierdas, el borde de las medias y las tiras y suelas de ambas sandalias.',
      tip: 'Respetá la pequeña curvatura del talón al cerrar la base.',
      action: 'firme'
    },
    {
      title: 'Entintado de piernas y Mary Jane',
      instruction:
        'Cerrá con tinta las piernas derechas, las medias altas y las suelas y hebillas de los zapatos marrones aguardando un segundo antes de borrar.',
      tip: 'Verificá que todos los detalles de los conos estén secos.',
      action: 'firme'
    },
    {
      title: 'Borrado completo de las guías',
      instruction:
        'Usá la goma blanca para limpiar todas las líneas celestes y el grafito sobrante hasta dejar a las dos amigas y sus helados impecables.',
      tip: 'Sujetá la hoja con firmeza alrededor de la cereza y el remolino.',
      action: 'goma'
    },
    {
      title: 'Piel durazno, rubor y miradas',
      instruction:
        'Coloreá la piel clara de ambos rostros, brazos y piernas con tonos cálidos, sumá mejillas rosadas y oscurecé los iris en café suave.',
      tip: 'Conservá los brillos blancos intactos dentro de las pupilas.',
      action: 'color'
    },
    {
      title: 'Melena cobriza, frutilla y lazos durazno',
      instruction:
        'Pintá el pelo izquierdo en castaño cobrizo con frutilla roja y hojitas verdes, y el derecho en espresso con lazos en durazno pastel.',
      tip: 'Un brillo claro curvo arriba de cada cabeza realza el volumen.',
      action: 'color'
    },
    {
      title: 'Helados pastel y conos dorados',
      instruction:
        'Rellená el cucurucho izquierdo con vainilla, frutilla rosa y cereza roja, y el derecho con menta granizada de chispitas chocolate y remolino crema sobre conos dorados.',
      tip: 'Un sombreado apenas marrón bajo cada bocha da relieve real sobre el waffle.',
      action: 'color'
    },
    {
      title: 'Vestido a cuadros coral',
      instruction:
        'Cruzá franjas suaves en coral rosado sobre el vestido izquierdo dejando cuadritos blancos en los cruces más claros, y conservá la remera blanca.',
      tip: 'Repasá una segunda capa muy liviana solo donde se cruzan dos rayas para lograr efecto vichy.',
      action: 'color'
    },
    {
      title: 'Blusa crema y pollera turquesa',
      instruction:
        'Pintá la blusa derecha en crema cálido con sombreado bajo las mangas abullonadas, y la pollera en turquesa pastel profundizando cada pliegue.',
      tip: 'Oscurecer levemente la cintura despega ambas prendas al instante.',
      action: 'color'
    },
    {
      title: 'Calzados y sombra del piso',
      instruction:
        'Terminá pintando las sandalias crema, los Mary Jane marrón tostado, el biselado sutil de las piernas y la sombra gris suave horizontal debajo del dúo.',
      tip: 'La sombra limpia unifica toda la tarde soleada de helados.',
      action: 'color'
    }
  ],
  strokes: []
};
