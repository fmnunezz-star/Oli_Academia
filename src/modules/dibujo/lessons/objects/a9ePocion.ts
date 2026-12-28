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

/** Sección 9: Accesorios y Objetos Cute — Lección A9e (30 micro-pasos) */
export const A9E_LESSON: DrawingLesson = {
  id: 'anime-frasco-pocion-estrellitas',
  code: 'A9e',
  levelId: 'nivel-anime-objetos',
  order: 64,
  title: 'Frasco de Poción con Estrellitas',
  subtitle: 'Botellita redonda con corcho, moño durazno, dije estrellado y líquido pastel galáctico',
  emoji: '🧪',
  category: 'anime-objetos',
  difficulty: 'Base',
  durationMinutes: 18,
  materials: ANIME_MATERIALS,
  ...animeSteps('frasco-pocion-estrellitas'),
  steps: [
    {
      title: 'Eje vertical y círculo del frasco',
      instruction:
        'Con lápiz celeste suave trazá el eje vertical al centro y un círculo bien redondo ocupando la mitad inferior para el cuerpo de cristal.',
      tip: 'Si te ayuda, marcá primero los puntos arriba, abajo, izquierda y derecha para lograr un círculo parejo.',
      action: 'suave'
    },
    {
      title: 'Cilindro del cuello y boca ancha',
      instruction:
        'Subí dos líneas cortas desde la parte alta del círculo para armar el cuello y sumá un óvalo horizontal arriba para el labio de vidrio.',
      tip: 'Mantener el cuello alineado con el eje evita que la botella quede chueca.',
      action: 'suave'
    },
    {
      title: 'Tapón de corcho cónico',
      instruction:
        'Encajá un trapecio invertido con óvalo superior justo adentro del cuello para ubicar el tapón de corcho.',
      tip: 'Dibujá también su base curva invisible un poco más abajo dentro del cuello transparente.',
      action: 'suave'
    },
    {
      title: 'Nivel del líquido en el interior',
      instruction:
        'A dos tercios de altura del círculo trazá un óvalo ancho y achatado para señalar la superficie de la poción mágica.',
      tip: 'Curvar la superficie hacia adelante hace que el frasco se lea inmediatamente como tridimensional.',
      action: 'suave'
    },
    {
      title: 'Cinta, moño y dije de estrella',
      instruction:
        'Rodeando el cuello dibujá una banda suave, ubicá las lazadas del moño cargadas hacia la derecha y un circulito debajo para la estrella colgante.',
      tip: 'Correr apenas el moño hacia un costado le da un aire encantador y artesanal.',
      action: 'suave'
    },
    {
      title: 'Destellos exteriores y sombra ovalada',
      instruction:
        'Cerrá las guías celestes con el óvalo achatado del piso y unas marquitas suaves a izquierda y derecha para los destellos flotantes.',
      tip: '¡Genial, Oli! Ya tenés lista la botella mágica para bocetarla con detalle.',
      action: 'suave'
    },
    {
      title: 'Tapón de corcho texturado',
      instruction:
        'Con lápiz grafito delineá la forma del corcho con su tapa ovalada plana, los costados que bajan dentro del vidrio y pequeños huequitos porosos.',
      tip: 'Solo unos pocos circulitos irregulares ya convierten un cilindro en corcho real.',
      action: 'normal'
    },
    {
      title: 'Cuello de cristal y reborde',
      instruction:
        'Dibujá el reborde grueso redondeado en la boca del frasco con su doble línea de espesor de vidrio y los lados curvos bajando hacia los hombros.',
      tip: 'Mostrar la curva trasera del cuello detrás del corcho da mucha credibilidad al cristal.',
      action: 'normal'
    },
    {
      title: 'Contorno redondo del cuerpo de vidrio',
      instruction:
        'Trazá el perfil exterior del frasco bien redondito y añadí una curva fina por dentro siguiendo el borde para representar el espesor del vidrio.',
      tip: 'Hacé la base apenas aplanada en el centro para que la botellita apoye firme.',
      action: 'normal'
    },
    {
      title: 'Moño durazno y cintas onduladas',
      instruction:
        'Bocetá la cinta ajustada alrededor del cuello, el nudo central, ambas lazadas plisadas y las dos cintas flotantes cortadas en "V" hacia la derecha y abajo.',
      tip: 'Dejá que el lazo y las cintas pasen claramente por delante del vidrio.',
      action: 'normal'
    },
    {
      title: 'Argollita y estrella colgante',
      instruction:
        'Colgando debajo del nudo dibujá un pequeño aro fino y la estrellita de cinco puntas redondeadas apoyada sobre el hombro de la botella.',
      tip: 'Redondeá las puntas apenas para que combine con la estética tierna del frasco.',
      action: 'normal'
    },
    {
      title: 'Superficie ondulada del líquido',
      instruction:
        'Sobre el óvalo guía interior trazá la superficie de la poción con dos o tres ondas concéntricas muy delicadas.',
      tip: 'Interrumpir la línea detrás de la punta del moño mantiene limpia la superposición.',
      action: 'normal'
    },
    {
      title: 'Estrellitas y lunas flotando adentro',
      instruction:
        'Repartí dentro de la poción algunas estrellitas chiquitas, tres medialunas delicadas y pequeñas chispas de cuatro puntas.',
      tip: 'Colocalas en distintas alturas y ángulos para que parezcan flotar sin peso.',
      action: 'normal'
    },
    {
      title: 'Burbujas internas y reflejo curvo',
      instruction:
        'Dibujá grupitos de burbujas redondas subiendo dentro del líquido y marcá muy suave la franja curva de brillo a la izquierda del vidrio.',
      tip: 'Una sola franja gruesa curvada a la izquierda cuenta toda la historia del brillo del cristal.',
      action: 'normal'
    },
    {
      title: 'Destellos y burbujitas exteriores',
      instruction:
        'Sumá dos destellos de cuatro puntas y puntitos pastel flotando afuera a ambos lados del cuello y del frasco.',
      tip: 'Dejalos bien espaciados para enmarcar la silueta redonda.',
      action: 'normal'
    },
    {
      title: 'Control de simetría y base',
      instruction:
        'Repasá visualmente que las curvas del frasco y el grosor del vidrio se vean parejos antes de entintar.',
      tip: '¡Parece una poción sacada de un taller de alquimia pastel!',
      action: 'normal'
    },
    {
      title: 'Tinta en el tapón de corcho',
      instruction:
        'Con microfibra negra firme entintá el borde del corcho y marcá los poros chiquitos con trazos livianos e irregulares.',
      tip: 'No remarques demasiado el tramo inferior del corcho que queda visto a través del vidrio.',
      action: 'firme'
    },
    {
      title: 'Tinta en boca y cuello de vidrio',
      instruction:
        'Repasá el labio grueso superior, la curva trasera detrás del corcho y el espesor del cuello hasta la cinta.',
      tip: 'Un trazo suave en la línea interior de espesor refuerza la sensación de transparencia.',
      action: 'firme'
    },
    {
      title: 'Tinta en cinta, moño y estrellita',
      instruction:
        'Entintá el moño durazno completo con sus pliegues internos, ambas cintas ondeantes, la argolla y la estrellita colgante.',
      tip: 'Empezar por el moño te evita cruzar líneas sobre el vidrio que va detrás.',
      action: 'firme'
    },
    {
      title: 'Tinta en silueta redonda del frasco',
      instruction:
        'Pasá a negro firme todo el contorno circular del cuerpo, su base suavemente curva y la línea fina de doble espesor abajo.',
      tip: 'Mové todo el antebrazo para dibujar un arco largo y continuo sin temblor.',
      action: 'firme'
    },
    {
      title: 'Tinta en el líquido y reflejos',
      instruction:
        'Definí muy suavemente el contorno de la superficie del líquido, las ondas y las burbujitas redondas subiendo por la derecha.',
      tip: 'Mantené las líneas del agua súper finas para que se vean líquidas y livianas.',
      action: 'firme'
    },
    {
      title: 'Tinta en estrellitas y lunas internas',
      instruction:
        'Repasá delicadamente las estrellitas, medialunas y destellos pequeños flotando adentro de la poción mágica.',
      tip: 'Dejar las líneas bien delgaditas permite que luego brillen dentro del color pastel.',
      action: 'firme'
    },
    {
      title: 'Tinta en destellos exteriores',
      instruction:
        'Completá el entintado con las estrellitas de cuatro puntas y circulitos que flotan alrededor del frasco.',
      tip: '¡Súper prolijo! Cuidá no apoyar la mano sobre el dibujo todavía.',
      action: 'firme'
    },
    {
      title: 'Goma limpia sobre toda la hoja',
      instruction:
        'Esperá a que seque bien la tinta y borrá con calma todas las guías celestes y el lápiz grafito.',
      tip: 'Dejá el papel bien blanquito porque los tonos transparentes lo necesitan puro.',
      action: 'goma'
    },
    {
      title: 'Corcho cálido y reflejos del vidrio',
      instruction:
        'Pintá el corcho en beige tostado con sombritas marrones en el lado derecho y los poros, y sumá un tinte celeste grisáceo muy leve en el borde grueso del vidrio.',
      tip: 'Dejar el centro superior del vidrio casi blanco le da una transparencia mágica.',
      action: 'color'
    },
    {
      title: 'Moño durazno y estrella dorada',
      instruction:
        'Coloreá la cinta y el moño en rosa durazno suave con sombreado en los pliegues, y pintá la estrellita colgante y su argolla en amarillo dorado.',
      tip: 'El toque cálido del moño combina increíble con el líquido pastel frío.',
      action: 'color'
    },
    {
      title: 'Degradado mágico de la poción',
      instruction:
        'Pintá el líquido mezclando rosa durazno abajo a la izquierda, lavanda suave en el centro y celeste hielo hacia la derecha y la base.',
      tip: 'Hacé círculos bien suaves para que los tres colores se fundan sin cortes bruscos.',
      action: 'color'
    },
    {
      title: 'Superficie y luces brillantes',
      instruction:
        'Reforzá el brillo blanco curvo del vidrio a la izquierda, pintá reflejitos claros en las ondas del líquido y dale un halo luminoso a las burbujas.',
      tip: 'Dejar el papel limpio en esas zonas hace que la poción parezca brillar desde adentro.',
      action: 'color'
    },
    {
      title: 'Estrellitas, lunas y polvo mágico',
      instruction:
        'Coloreá las estrellitas y medialunas internas en amarillo dorado suave, y los destellos y burbujitas de afuera en dorado, rosa y celeste pastel.',
      tip: 'Pequeños puntitos blancos salpicados adentro terminan de crear el efecto galáctico.',
      action: 'color'
    },
    {
      title: 'Sombra en el piso y toque final',
      instruction:
        'Cerrá pintando la sombra ovalada beige suave debajo del frasco para que apoye firme sobre la hoja.',
      tip: '¡Qué poción tan mágica, Oli! Parecería cumplir deseos con solo destaparla.',
      action: 'color'
    }
  ],
  strokes: []
};
