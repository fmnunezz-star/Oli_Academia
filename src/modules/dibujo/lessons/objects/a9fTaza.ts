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

/** Sección 9: Accesorios y Objetos Cute — Lección A9f (30 micro-pasos) */
export const A9F_LESSON: DrawingLesson = {
  id: 'anime-taza-te-nube-espuma',
  code: 'A9f',
  levelId: 'nivel-anime-objetos',
  order: 65,
  title: 'Taza de Té con Nube de Espuma',
  subtitle: 'Taza celeste menta con flores de cerezo, té verde, nube de espuma cremosa y cucharita dorada',
  emoji: '🍵',
  category: 'anime-objetos',
  difficulty: 'Base',
  durationMinutes: 18,
  materials: ANIME_MATERIALS,
  ...animeSteps('taza-te-nube-espuma'),
  steps: [
    {
      title: 'Eje vertical y óvalo del platito',
      instruction:
        'Con lápiz celeste suave trazá el eje vertical al centro y un óvalo ancho abajo para encajar el plato de cerámica.',
      tip: 'Un óvalo bien simétrico garantiza que el plato no se vea inclinado hacia un lado.',
      action: 'suave'
    },
    {
      title: 'Óvalo de la boca de la taza',
      instruction:
        'Arriba del plato dibujá un óvalo más chico y alargado para la abertura superior de la taza, alineado con el mismo eje.',
      tip: 'Fijate que tenga una apertura parecida al plato para que ambos se vean desde el mismo ángulo.',
      action: 'suave'
    },
    {
      title: 'Cuerpo redondeado y pie de la taza',
      instruction:
        'Bajá dos curvas suaves desde los extremos de la boca hacia el centro del plato y marcá el pequeño óvalo de la base donde apoya la taza.',
      tip: 'Asegurate de que el pie caiga bien al centro del platito.',
      action: 'suave'
    },
    {
      title: 'Curva del asa y guía de la espuma',
      instruction:
        'Sumá un medio óvalo elegante a la derecha para el asa de la taza y un domo esponjoso saliendo en el medio de la abertura para la nube de espuma.',
      tip: 'Hacé el asa liviana y con un poquito de vuelo hacia afuera.',
      action: 'suave'
    },
    {
      title: 'Diagonal de la cucharita',
      instruction:
        'Trazá una línea inclinada apoyada sobre el lado derecho del plato con un óvalo pequeño abajo para ubicar la cucharita dorada.',
      tip: 'La diagonal de la cuchara le da muchísima frescura y naturalidad al bodegón.',
      action: 'suave'
    },
    {
      title: 'Hilos de vapor y sombra ovalada',
      instruction:
        'Cerrá las guías celestes dibujando dos curvas en "S" subiendo desde la espuma para el vapor y el óvalo suave de la sombra debajo del plato.',
      tip: '¡Impecable, Oli! Ya tenés toda la estructura lista para bocetar a lápiz.',
      action: 'suave'
    },
    {
      title: 'Borde elíptico y superficie del té',
      instruction:
        'Con lápiz grafito delineá el doble borde dorado de la boca de la taza y la curva interior donde se junta el té verde.',
      tip: 'Dejar el borde un poquito más grueso al frente y atrás le da sensación de porcelana fina.',
      action: 'normal'
    },
    {
      title: 'Nube cremosa de espuma',
      instruction:
        'Sobre la abertura de la taza dibujá la montaña esponjosa de espuma con pliegues blandos, un piquito suave arriba y burbujitas diminutas.',
      tip: 'Hacé las curvas redonditas e irregulares para que parezca bien batida y suave.',
      action: 'normal'
    },
    {
      title: 'Cuerpo, franja media y pie de la taza',
      instruction:
        'Bajá las paredes curvas de la taza, agregá la franja horizontal que divide la parte crema de la menta y cerrá el pequeño pie escalonado abajo.',
      tip: 'Curvá la línea divisoria siguiendo exactamente la sonrisa del óvalo superior.',
      action: 'normal'
    },
    {
      title: 'Flores de cerezo pintadas',
      instruction:
        'En el costado derecho de la taza bocetá dos florcitas de cerezo de cinco pétalos con sus hojitas, puntitos y un pétalo suelto.',
      tip: 'Acompañar la curvatura de la taza hace que las flores se vean pintadas sobre la porcelana.',
      action: 'normal'
    },
    {
      title: 'Asa elegante con rizos',
      instruction:
        'Dibujá el asa curva a la derecha con pequeños adornos en punta arriba y abajo donde se une al cuerpo de la taza.',
      tip: 'Mantené el grosor del asa más fino en el medio y apenas más ancho en los extremos.',
      action: 'normal'
    },
    {
      title: 'Borde festoneado del plato',
      instruction:
        'Rodeando la taza trazá el platito con ondas suaves festoneadas a lo largo de todo su borde exterior y la línea interior que marca la moldura.',
      tip: 'Espaciá las ondas más anchas al frente y más juntitas en los costados por la perspectiva.',
      action: 'normal'
    },
    {
      title: 'Gajos interiores del platito',
      instruction:
        'Sumá las líneas curvas suaves que unen cada esquina de los festones con la base de la taza para formar los pétalos del plato.',
      tip: 'Hacé esas líneas bien livianitas porque son relieves sutiles de la cerámica.',
      action: 'normal'
    },
    {
      title: 'Cucharita dorada ornamentada',
      instruction:
        'Encima del costado derecho del plato dibujá la cucharita: la cuenquita ovalada abajo, el mango fino y el remate decorativo con rulos arriba.',
      tip: 'Interrumpí las líneas del plato que pasan justo por detrás de la cuchara.',
      action: 'normal'
    },
    {
      title: 'Hilos suaves de vapor y destellos',
      instruction:
        'Sobre la espuma trazá los dos hilitos curvados de vapor desvaneciéndose hacia arriba y dos destellitos de cuatro puntas arriba a la derecha.',
      tip: 'No hagas el vapor muy rígido: afiná los extremos para que se vea tibio y liviano.',
      action: 'normal'
    },
    {
      title: 'Control de óvalos y equilibrio',
      instruction:
        'Verificá que la taza descanse centrada dentro del platito y que la cuchara siga una diagonal armónica antes de entintar.',
      tip: '¡Qué escena tan acogedora! Ya podés pasar a microfibra.',
      action: 'normal'
    },
    {
      title: 'Tinta en boca, té y nube de espuma',
      instruction:
        'Con microfibra negra firme repasá el borde de la taza y la silueta de la nube de espuma, dejando bien suaves sus pliegues internos y las burbujitas del té.',
      tip: 'Usar trazos cortitos e interrumpidos dentro de la espuma la mantiene aireada.',
      action: 'firme'
    },
    {
      title: 'Tinta en cuerpo, pie y franja',
      instruction:
        'Entintá la curvatura completa de la taza, su pequeño pie apoyado y la línea fina curva que divide los dos colores de la porcelana.',
      tip: 'Cuidá la unión limpia donde el pie se apoya sobre el platito.',
      action: 'firme'
    },
    {
      title: 'Tinta en flores de cerezo',
      instruction:
        'Pasá con pulso liviano las dos florcitas de cinco pétalos, sus hojitas, puntitos y el pétalo suelto pintados en el frente.',
      tip: 'No aprietes la microfibra en estas flores para que luzcan delicadas como esmalte.',
      action: 'firme'
    },
    {
      title: 'Tinta en el asa ornamentada',
      instruction:
        'Repasá el contorno elegante del asa derecha incluyendo los bordes internos y sus pequeños rizos donde encaja en la taza.',
      tip: 'Dejá fluir la curva de un solo trazo largo para que no tiemble.',
      action: 'firme'
    },
    {
      title: 'Tinta en el plato festoneado',
      instruction:
        'Entintá todo el contorno ondulado del platito con su doble ribete dorado y las líneas suaves que marcan cada gajo.',
      tip: 'Saltá con cuidado la parte tapada detrás de la taza y de la cucharita.',
      action: 'firme'
    },
    {
      title: 'Tinta en la cucharita dorada',
      instruction:
        'Repasá la cuenquita ovalada, el mango fino y el remate tallado de la cucharita apoyada a la derecha.',
      tip: 'Engrosá apenas la parte inferior de la cuchara para reforzar su apoyo.',
      action: 'firme'
    },
    {
      title: 'Tinta en vapor y destellos',
      instruction:
        'Terminá el entintado trazando muy suavecitos los dos hilitos de vapor sobre la espuma y los dos destellos flotantes arriba a la derecha.',
      tip: 'Cuanto más sutil el trazo del vapor, más calentito se siente el té.',
      action: 'firme'
    },
    {
      title: 'Goma limpia sobre toda la hoja',
      instruction:
        'Esperá a que seque la tinta negra y borrá despacito todas las guías celestes y el lápiz grafito.',
      tip: '¡Hermosa línea, Oli! Parece vajilla de una cafetería mágica.',
      action: 'goma'
    },
    {
      title: 'Té matcha verde y espuma blanca',
      instruction:
        'Pintá el líquido en verde matcha pastel más oscuro cerca del borde y más claro junto a la espuma, dejando la nube de crema en blanco cálido con sombritas beige suaves.',
      tip: 'Unos puntitos claros en la orilla del té simulan burbujas reales.',
      action: 'color'
    },
    {
      title: 'Porcelana crema y celeste menta',
      instruction:
        'Coloreá la mitad superior de la taza, el asa y el borde del plato en crema marfil, y la parte inferior de la taza junto con los gajos del plato en verde menta pastel.',
      tip: 'Agregá un reflejo blanco curvo en la pancita menta de la taza para que brille como cerámica.',
      action: 'color'
    },
    {
      title: 'Flores de cerezo rosadas',
      instruction:
        'Pintá los pétalos de las flores pintadas en rosa pastel y blanco suave, los centros en dorado chiquito y las hojitas en verde salvia.',
      tip: 'Ese detalle rosado sobre el verde menta se ve súper tierno y primaveral.',
      action: 'color'
    },
    {
      title: 'Ribetes dorados de taza y plato',
      instruction:
        'Aplicá amarillo dorado suave en el borde superior, la línea divisoria, el pie de la taza, los filos del asa y todo el ribete festoneado del plato.',
      tip: 'Combinar dorado cálido con crema y menta le da un aire elegante de porcelana fina.',
      action: 'color'
    },
    {
      title: 'Cucharita dorada y destellos',
      instruction:
        'Coloreá la cucharita en amarillo dorado con sombreado ocre en el cuenco y reflejos claros en el mango, y dale un toque dorado al vapor y los destellos.',
      tip: 'Dejar un brillito claro en el centro del cuenco de la cuchara simula metal pulido.',
      action: 'color'
    },
    {
      title: 'Sombra en el piso y toque final',
      instruction:
        'Terminá pintando la sombra ovalada beige suave debajo del platito y una sombrita apenas más oscura justo bajo el pie de la taza.',
      tip: '¡Qué taza tan delicada, Oli! Dan ganas de prepararse una merienda ahora mismo.',
      action: 'color'
    }
  ],
  strokes: []
};
