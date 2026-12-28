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

/** Sección 6: Ropa y Outfits Anime — Lección A6e (30 micro-pasos) */
export const A6E_LESSON: DrawingLesson = {
  id: 'anime-kimono-pastel-cerezo',
  code: 'A6e',
  levelId: 'nivel-anime-ropa',
  order: 34,
  title: 'Kimono Pastel con Flores de Cerezo',
  subtitle: 'Kimono rosa durazno con mangas largas caídas, obi lavanda con cordón trenzado y flores de sakura',
  emoji: '👘',
  category: 'anime-ropa',
  difficulty: 'Intermedio',
  durationMinutes: 22,
  materials: ANIME_MATERIALS,
  ...animeSteps('kimono-pastel-cerezo'),
  steps: [
    {
      title: 'Eje central y cuello del maniquí',
      instruction:
        'Con lápiz celeste suave trazá el eje vertical de simetría y ubicá arriba la perilla y el cuello del maniquí.',
      tip: 'Esta prenda es muy equilibrada, así que guiarte por el eje te va a simplificar todo.',
      action: 'suave'
    },
    {
      title: 'Cuerpo recto y cuello cruzado',
      instruction:
        'Dibujá el rectángulo suave del torso hasta la altura de la rodilla y marcá la "Y" del cuello cruzado sobre el pecho.',
      tip: 'Acordate del cruce tradicional: el lado izquierdo del kimono se apoya por delante del derecho.',
      action: 'suave'
    },
    {
      title: 'Banda central del obi',
      instruction:
        'Justo en la cintura trazá un rectángulo horizontal ancho y firme que marca la faja obi abrazando el kimono.',
      tip: 'Hacé el obi bien generoso en el centro para darle elegancia auténtica japonesa.',
      action: 'suave'
    },
    {
      title: 'Manga larga caída izquierda',
      instruction:
        'Desde el hombro izquierdo abrí un trapecio largo que baja en diagonal y se redondea suavemente por debajo del obi.',
      tip: 'Estas mangas amplias son lo que vuelve al kimono tan delicado y de película anime.',
      action: 'suave'
    },
    {
      title: 'Manga larga caída derecha',
      instruction:
        'Repetí la misma manga amplia sobre el lado derecho cuidando que el pico externo y la punta redondeada queden parejos.',
      tip: 'Compará las dos puntas inferiores para asegurarte de que bajen hasta la misma altura.',
      action: 'suave'
    },
    {
      title: 'Pedestal de madera y apoyo',
      instruction:
        'Completá las guías celestes con el soporte vertical, la base circular y el óvalo suave de apoyo abajo.',
      tip: '¡Genial, Oli! Ya tenés toda la silueta tradicional lista para pasar al grafito.',
      action: 'suave'
    },
    {
      title: 'Perilla torneada y cuello interior',
      instruction:
        'Con lápiz grafito definí la perilla superior, el cuello de tela del maniquí y el cuello blanco interno que asoma en "V".',
      tip: 'Dejar esa franja fina blanca asomando adentro aporta un contraste súper elegante.',
      action: 'normal'
    },
    {
      title: 'Solapas cruzadas y hombros',
      instruction:
        'Bocetá ambas solapas anchas cruzándose en el pecho con la derecha por debajo y la izquierda por encima, junto a los hombros caídos.',
      tip: 'Curvá las solapas muy suave sobre el pecho para sentir el volumen de la tela.',
      action: 'normal'
    },
    {
      title: 'Obi ancho y faja superior',
      instruction:
        'Dibujá la franja superior plegada sobre el obi, el cuerpo central de la faja y sus dobleces horizontales suaves.',
      tip: 'Incliná apenas los bordes hacia afuera arriba y abajo para que abrace la cintura redonda.',
      action: 'normal'
    },
    {
      title: 'Cordón trenzado y nudo central',
      instruction:
        'En el medio del obi trazá el cordón fino trenzado con un pequeño lazo enrollado en forma de flor justo al centro.',
      tip: 'Hacé pequeñas rayitas diagonales en el cordón para sugerir el trenzado de seda.',
      action: 'normal'
    },
    {
      title: 'Manga izquierda y su caída',
      instruction:
        'Delineá la manga larga izquierda con sus pliegues internos, la abertura del brazo y la curva honda inferior.',
      tip: 'Suavizá el vértice de abajo para que la tela caiga pesadita y natural.',
      action: 'normal'
    },
    {
      title: 'Manga derecha y su caída',
      instruction:
        'Bocetá en espejo la manga derecha respetando la abertura exterior y el borde redondeado que se esconde tras la falda.',
      tip: 'Los pocos pliegues largos sobre la manga le dan movimiento sin recargarla.',
      action: 'normal'
    },
    {
      title: 'Falda recta del kimono',
      instruction:
        'Debajo del obi dibujá el doblez suave de la tela y la falda recta con su línea vertical de cruce y el ruedo liso.',
      tip: 'Mantené el borde inferior suave y horizontal para resaltar el contraste con las mangas.',
      action: 'normal'
    },
    {
      title: 'Flores de cerezo superiores',
      instruction:
        'Agregá suavemente las flores de sakura de cinco pétalos con muesca sobre el hombro derecho y algunos petalitos sueltos.',
      tip: 'Una pequeña muesquita en la punta de cada pétalo las identifica al instante como flores de cerezo.',
      action: 'normal'
    },
    {
      title: 'Flores de cerezo en falda y mangas',
      instruction:
        'Completá el estampado dibujando más flores de sakura en las puntas de ambas mangas y en la esquina inferior derecha de la falda.',
      tip: 'Agrupá flores grandes y chicas dejando zonas lisas para que el diseño respire.',
      action: 'normal'
    },
    {
      title: 'Pedestal, base circular y apoyo',
      instruction:
        'Cerrá el boceto dibujando el soporte torneado de madera, la base redonda y el óvalo suave de apoyo.',
      tip: 'Revisá que las flores y los pliegues queden delicados antes de tomar la microfibra.',
      action: 'normal'
    },
    {
      title: 'Tinta en perilla y cuellos cruzados',
      instruction:
        'Repasá con microfibra negra la perilla, el cuello del maniquí, la "V" del cuello interior blanco y ambas solapas cruzadas.',
      tip: 'Mantené los bordes rectos y firmes para lograr el acabado nítido de la seda.',
      action: 'firme'
    },
    {
      title: 'Tinta en el obi y cordón trenzado',
      instruction:
        'Entintá la faja obi completa, la tela plegada superior y el cordón fino con su nudo central delicado.',
      tip: 'Usá trazos bien ligeros en las marcas del trenzado para no saturar el centro.',
      action: 'firme'
    },
    {
      title: 'Tinta en ambas mangas amplias',
      instruction:
        'Pasá a negro firme las dos mangas largas caídas respetando sus aberturas y pliegues interiores suaves.',
      tip: 'Seguí toda la curva exterior en un solo trazo largo y seguro.',
      action: 'firme'
    },
    {
      title: 'Tinta en la falda del kimono',
      instruction:
        'Definí los bordes rectos de la falda debajo del obi, el cruce delantero y el ruedo suave horizontal.',
      tip: 'Dejá respirar los pliegues interiores con rayas delgaditas.',
      action: 'firme'
    },
    {
      title: 'Tinta delicada en flores del pecho',
      instruction:
        'Entintá con suavidad las flores de sakura del hombro derecho y los pequeños detalles del estampado superior.',
      tip: 'Alivianá la presión en los pétalos para que no compitan con el contorno del kimono.',
      action: 'firme'
    },
    {
      title: 'Tinta en flores de mangas y falda',
      instruction:
        'Repasá suavemente los cinco pétalos con muesca de las flores de cerezo ubicadas en ambas mangas y en la falda inferior.',
      tip: 'Dejá sus centros chiquititos listos para iluminar en amarillo suave.',
      action: 'firme'
    },
    {
      title: 'Tinta en pedestal y base',
      instruction:
        'Completá el entintado repasando el palo de madera y la base circular del maniquí.',
      tip: 'Un soporte firme y prolijo enmarca hermoso toda la prenda.',
      action: 'firme'
    },
    {
      title: 'Goma limpia sobre todo el kimono',
      instruction:
        'Esperá a que seque bien la tinta y borrá con cuidado todas las líneas celestes y el grafito sobrante.',
      tip: '¡Qué delicado quedó, Oli! Ahora vamos a pintar esos tonos pastel de primavera.',
      action: 'goma'
    },
    {
      title: 'Madera cálida y cuello interior',
      instruction:
        'Pintá la perilla, el soporte y la base en madera miel suave, y el cuello del maniquí en beige claro dejando bien blanco el cuello interior.',
      tip: 'Conservar puro el blanco del cuello interno realza muchísimo todo el kimono.',
      action: 'color'
    },
    {
      title: 'Base rosa durazno en pecho y mangas',
      instruction:
        'Coloreá la parte superior y ambas mangas en rosa durazno muy pastel, con sombritas suaves debajo del cruce y en el interior de las mangas.',
      tip: 'Dejá las flores de cerezo sin tapar demasiado para resaltar sus pétalos después.',
      action: 'color'
    },
    {
      title: 'Falda pastel con degrade suave',
      instruction:
        'Aplicá rosa durazno clarito en la falda del kimono, profundizando un tono tibio hacia el borde inferior y junto al obi.',
      tip: 'Difuminá suavemente para simular la caída brillante de la seda.',
      action: 'color'
    },
    {
      title: 'Obi lavanda y cordón dorado',
      instruction:
        'Pintá la faja obi en lila lavanda pastel, su borde superior en rosa pálido y el cordón trenzado con nudo en crema dorado suave.',
      tip: 'El lila pastel junto al rosa durazno crea una paleta armoniosa súper anime.',
      action: 'color'
    },
    {
      title: 'Flores de cerezo iluminadas',
      instruction:
        'Resaltá todas las flores de sakura en rosa más intenso con centro blanco rosado y puntitos amarillo claro, más petalitos flotantes.',
      tip: 'Esos contrastes finos en los pétalos hacen que el estampado parezca pintado a mano.',
      action: 'color'
    },
    {
      title: 'Sombra en el piso y toque final',
      instruction:
        'Terminá sumando una sombra ovalada beige muy suave debajo de la base del maniquí.',
      tip: '¡Hermoso, Oli! Tu kimono de cerezo parece listo para un festival de primavera.',
      action: 'color'
    }
  ],
  strokes: []
};
