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

/** Sección 7: Chibis Adorables — Lección A7g (30 micro-pasos) */
export const A7G_LESSON: DrawingLesson = {
  id: 'anime-chibi-barquito-papel',
  code: 'A7g',
  levelId: 'nivel-anime-chibi',
  order: 46,
  title: 'Chibi en un Barquito de Papel',
  subtitle: 'Chibi marinera de pelo lavanda haciendo saludo naval dentro de un barquito de papel sobre el agua celeste',
  emoji: '⛵',
  category: 'anime-chibi',
  difficulty: 'Intermedio',
  durationMinutes: 20,
  materials: ANIME_MATERIALS,
  ...animeSteps('chibi-barquito-papel'),
  steps: [
    {
      title: 'Silueta geométrica del barquito',
      instruction:
        'Con lápiz celeste suave trazá un trapezoide ancho y bajo en la mitad inferior con dos puntas levantadas a izquierda y derecha para encajar el barquito de papel.',
      tip: 'Incliná apenas el barco hacia la derecha para que parezca mecerse suavemente sobre el agua.',
      action: 'suave'
    },
    {
      title: 'Óvalo de la cabeza chibi',
      instruction:
        'Encima del centro del barquito dibujá el óvalo ancho de la cabeza inclinado ligeramente hacia la izquierda.',
      tip: 'Asegurate de que haya buen aire arriba para el volumen redondeado del pelo lavanda.',
      action: 'suave'
    },
    {
      title: 'Cruz central del rostro marinero',
      instruction:
        'Marcá el eje vertical acompañando el leve giro de la cabeza y la línea curva horizontal baja donde apoyarán ambos ojos.',
      tip: 'La cruz te ayuda a mantener la mirada parejita aunque el barco esté un poco inclinado.',
      action: 'suave'
    },
    {
      title: 'Ojos y volumen de la melena bob',
      instruction:
        'Ubicá dos óvalos grandes para los ojos y rodeá la cabeza con un arco externo ancho para la melena corta con ondas hacia afuera.',
      tip: 'Marcá un circulito pequeño arriba a la derecha para recordar dónde irá el moñito crema.',
      action: 'suave'
    },
    {
      title: 'Torso marinero y saludo naval',
      instruction:
        'Dentro del espacio del barco trazá el trapecio del uniforme marinero, el brazo izquierdo subiendo hacia la sien para saludar y la línea del brazo derecho apoyándose adelante.',
      tip: 'Doblar el codo hacia afuera en el saludo naval deja la silueta clarísima desde el primer paso.',
      action: 'suave'
    },
    {
      title: 'Pliegues del papel y espejo de agua',
      instruction:
        'Cerrá las guías celestes marcando las diagonales internas de los dobleces del barquito y una elipse ancha abajo para ubicar las onditas celestes del agua.',
      tip: '¡Genial, Oli! Ya tenés toda la escena marinera lista para pasar al grafito.',
      action: 'suave'
    },
    {
      title: 'Ojos azul violeta y boca alegre',
      instruction:
        'Con lápiz grafito bocetá ambos ojos grandes con estrellita dorada y circulitos blancos, las cejas contentas, la sonrisa abierta con lengüita y el rubor en las mejillas.',
      tip: 'Dejar el iris bien abierto y redondo le da esa expresión soñadora de capitana chibi.',
      action: 'normal'
    },
    {
      title: 'Contorno de la carita y flequillo',
      instruction:
        'Delineá las mejillas redonditas y el flequillo ligero en mechones suaves que se abren apenas sobre la frente.',
      tip: 'Un par de mechoncitos despeinados sobre la ceja dan sensación de brisa marina.',
      action: 'normal'
    },
    {
      title: 'Melena lavanda ondulada y moñito',
      instruction:
        'Dibujá el cabello abombado arriba, la oreja derecha asomando, las puntas curvas hacia afuera en ambos lados y el moñito crema sujeto a la derecha.',
      tip: 'Curvar las puntas hacia afuera acompaña de maravilla el viento suave sobre el agua.',
      action: 'normal'
    },
    {
      title: 'Brazo levantado en saludo marinero',
      instruction:
        'Bocetá la manga corta del uniforme con sus dos rayitas marinas y la manito con los dedos juntitos rozando la sien derecha en un saludo naval.',
      tip: 'Poné el borde de la palma hacia afuera y juntá los dedos largos para que el saludo se lea al instante.',
      action: 'normal'
    },
    {
      title: 'Cuello marinero y moño amarillo',
      instruction:
        'Trazá el cuello ancho estilo sailor cayendo sobre los hombros con sus dos franjas paralelas y el moño amarillo pastel atado al centro del pecho.',
      tip: 'Hacé las puntas del moño cortitas y suaves siguiendo la caída de la tela.',
      action: 'normal'
    },
    {
      title: 'Manito apoyada y pollera asomando',
      instruction:
        'Dibujá el brazo derecho bajando con su manga corta, los deditos redondeados apoyados sobre el borde delantero del barquito y la pollera plisada asomando detrás.',
      tip: 'Curvar los deditos sobre el borde de papel conecta de verdad al personaje con el barco.',
      action: 'normal'
    },
    {
      title: 'Pared delantera del barquito',
      instruction:
        'Sobre las guías trazá con líneas limpias el frente triangular doblado del barquito, con sus dos esquinas exteriores altas y el borde inferior recto apenas inclinado.',
      tip: 'Apoyá la muñeca firme o usá líneas rápidas y seguras para que el papel parezca doblado con filo.',
      action: 'normal'
    },
    {
      title: 'Interior y bordes del papel doblado',
      instruction:
        'Bocetá las paredes interiores inclinadas del barquito detrás de la chibi y el borde superior por donde asoma la marinera.',
      tip: 'Mantener las líneas de los pliegues bien rectas refuerza al instante el aspecto de origami.',
      action: 'normal'
    },
    {
      title: 'Punta central y dobleces finos',
      instruction:
        'Agregá los pliegues verticales y diagonales del centro de la proa y popa que muestran cómo se une la hoja doblada.',
      tip: 'No recargues con arrugas: con tres o cuatro líneas rectas limpias ya se entiende todo el doblado.',
      action: 'normal'
    },
    {
      title: 'Onditas suaves del agua',
      instruction:
        'Cerrá el boceto dibujando el contorno ondeado del charquito celeste bajo la base del barquito y dos gotitas o pequeñas olas separadas a la derecha.',
      tip: 'Dejar el agua bien chata y ancha mantiene el barco flotando con total equilibrio.',
      action: 'normal'
    },
    {
      title: 'Tinta en ojos, sonrisa y rubor',
      instruction:
        'Con microfibra negra repasá firme ambos ojos (cuidando el contorno grueso y las estrellitas), las cejas, la boquita feliz y las rayitas del rubor.',
      tip: 'Dejá bien claros los brillos blancos para que la mirada resalte sobre el pelo pastel.',
      action: 'firme'
    },
    {
      title: 'Tinta en carita, melena y moñito',
      instruction:
        'Entintá el contorno facial, el flequillo, las puntas onduladas hacia afuera y el moñito crema arriba a la derecha.',
      tip: 'Seguí las puntas finas del pelo soltando presión al final de cada curva.',
      action: 'firme'
    },
    {
      title: 'Tinta en saludo marinero y cuello',
      instruction:
        'Repasá en negro firme la manga izquierda levantada con su mano saludando, el cuello sailor con sus dos franjas y el moño amarillo.',
      tip: 'Hacé las franjitas del cuello bien paralelas y delgaditas para que se vean prolijas.',
      action: 'firme'
    },
    {
      title: 'Tinta en brazo apoyado y pollera',
      instruction:
        'Entintá la otra manga corta, la manito agarrada al borde del barco y los pliegues visibles de la pollera detrás.',
      tip: 'Detené los trazos de la manga y la pollera justo donde empieza el borde del barquito.',
      action: 'firme'
    },
    {
      title: 'Tinta en el casco del barquito',
      instruction:
        'Pasá a tinta negra firme el contorno completo del barquito de papel con sus dos puntas elevadas y la base inclinada.',
      tip: 'Un trazo firme y continuo hace que las esquinas de origami se vean súper nítidas.',
      action: 'firme'
    },
    {
      title: 'Tinta en los dobleces internos',
      instruction:
        'Repasá con un trazo un poquito más fino los pliegues triangulares interiores y las líneas diagonales que arman el volumen del papel.',
      tip: 'Diferenciar el grosor del contorno externo y los pliegues le da aspecto de ilustración profesional.',
      action: 'firme'
    },
    {
      title: 'Tinta suave en los bordes finales',
      instruction:
        'Terminá el entintado emprolijando los encuentros entre los deditos, el borde del papel y las últimas esquinas del cuello marinero.',
      tip: 'No entintes el agua celeste en negro fuerte: sin contorno negro se verá mucho más fresca y translúcida.',
      action: 'firme'
    },
    {
      title: 'Goma limpia sobre toda la hoja',
      instruction:
        'Cuando la tinta seque bien, pasá la goma blanca por toda la hoja borrando por completo las guías celestes y el grafito.',
      tip: 'Limpiá con cuidado la superficie amplia del barquito para que el papel crema luzca impecable.',
      action: 'goma'
    },
    {
      title: 'Ojos violeta, piel y rubor',
      instruction:
        'Pintá los iris en azul violeta degradado con estrellita dorada, la boca en rosa suave y aplicá piel durazno delicada en rostro, brazos y manitos con rubor.',
      tip: 'El azul violeta en la mirada armoniza divino con el cabello lavanda.',
      action: 'color'
    },
    {
      title: 'Pelo lavanda pastel y moño crema',
      instruction:
        'Coloreá toda la melena en lila lavanda clarito dejando luces blancas en la coronilla y sombritas gris violeta en las puntas, y pintá el moñito en crema marfil.',
      tip: 'Dejar zonas muy claritas en los mechones frontales le da brillo suave y sedoso.',
      action: 'color'
    },
    {
      title: 'Uniforme marinero y moño amarillo',
      instruction:
        'Pintá el cuerpo de la camisa en blanco crema, el cuello, las franjas y la pollera en azul marino suave y el moño del pecho en amarillo manteca pastel.',
      tip: 'El amarillo pastel del moño aporta un puntito cálido precioso sobre el azul marino.',
      action: 'color'
    },
    {
      title: 'Caras iluminadas del barquito',
      instruction:
        'Aplicá un tono marfil crema muy clarito en las caras exteriores que reciben luz arriba, manteniendo limpios los filos doblados.',
      tip: 'No tapes todo con el mismo tono: variar la luz entre cara y cara crea volumen 3D de verdad.',
      action: 'color'
    },
    {
      title: 'Sombras beige en los dobleces',
      instruction:
        'Sombreá las paredes interiores y el triángulo lateral en sombra con beige cálido suave, intensificando apenitas junto a la base y detrás de la chibi.',
      tip: 'Usar beige clarito en lugar de gris frío mantiene la estética dulce y acogedora del dibujo.',
      action: 'color'
    },
    {
      title: 'Agua celeste pastel y toque final',
      instruction:
        'Terminá pintando el charquito y las pequeñas onditas bajo el barco en celeste aguamarina muy suave sin borde negro, con reflejos más claros al centro.',
      tip: '¡A navegar, Oli! Tu chibi marinera en barquito de papel quedó lista para un cuento de verano.',
      action: 'color'
    }
  ],
  strokes: []
};
