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

/** Sección 8: Fantasía y Magia — Lección A8e (promovida desde A8-5 · 30 micro-pasos) */
export const A8E_LESSON: DrawingLesson = {
  id: 'anime-espiritu-luna-creciente',
  code: 'A8e',
  levelId: 'nivel-anime-fantasia',
  order: 54,
  title: 'Espíritu de la Luna Creciente',
  subtitle: 'Chibi de cabello plateado abrazando una estrella sentada dentro de una luna dorada con lazos',
  emoji: '🌙',
  category: 'anime-fantasia',
  difficulty: 'Maestría',
  durationMinutes: 25,
  materials: ANIME_MATERIALS,
  ...animeSteps('espiritu-luna-creciente'),
  steps: [
    {
      title: 'Gran arco exterior de la luna',
      instruction:
        'Con lápiz celeste suave trazá una "C" enorme bien abierta desde arriba al centro hasta subir hacia la derecha para la silueta externa de la luna creciente.',
      tip: 'Dejá márgenes parejos arriba y abajo para que toda la luna luzca centrada.',
      action: 'suave'
    },
    {
      title: 'Arco interior de la luna creciente',
      instruction:
        'Uní las dos puntas con una curva interna más cerrada dejando la parte izquierda y la base bien anchas para acomodar al espíritu adentro.',
      tip: 'Hacé las dos puntas de la luna finitas y elegantes para ese look soñador.',
      action: 'suave'
    },
    {
      title: 'Óvalo de la cabeza y cruz',
      instruction:
        'Dentro de la mitad superior de la curva lunar trazá un óvalo redondo con la cruz facial apenas girada hacia la derecha.',
      tip: 'Así la carita va a mirar tiernamente hacia la estrella que sostiene.',
      action: 'suave'
    },
    {
      title: 'Estrella almohadón sobre el pecho',
      instruction:
        'Justo delante de su pecho marcá un círculo suave y dentro las cinco puntas gorditas de la estrella que abraza.',
      tip: 'Encajar la estrella primero ayuda a acomodar bien sus brazos y la inclinación del vestido.',
      action: 'suave'
    },
    {
      title: 'Vestido recostado y piecitos',
      instruction:
        'Trazá un gran trapecio curvo acompañando la curva inferior de la luna para la falda larga y dos óvalos chiquitos a la derecha para los pies descalzos.',
      tip: 'Apoyá suavemente el borde inferior del vestido sobre la panza de la luna.',
      action: 'suave'
    },
    {
      title: 'Cintas del lazo y sombra flotante',
      instruction:
        'Agregá un óvalo para el moño trasero con dos cintas cayendo bajo la luna y una sombra horizontal difusa bien abajo en la hoja.',
      tip: '¡Hermoso encaje, Oli! Ya tenemos toda la escena celestial lista para bocetar.',
      action: 'suave'
    },
    {
      title: 'Ojos celeste violeta y sonrisa serena',
      instruction:
        'Con lápiz grafito bocetá ambos ojos dulces con brillos blancos, cejitas suaves, naricita mínima, una sonrisa tranquila y rubor en las mejillas.',
      tip: 'Una expresión calma y tierna combina perfecto con la magia de la noche.',
      action: 'normal'
    },
    {
      title: 'Flequillo suave y carita redonda',
      instruction:
        'Delineá el perfil de las mejillas y el flequillo ligero en mechoncitos redondeados cayendo sobre la frente.',
      tip: 'Dejá algunos pelitos finos escapando a la derecha como si flotaran suavemente.',
      action: 'normal'
    },
    {
      title: 'Lazo en el pelo y estrellita hebilla',
      instruction:
        'Sobre el lado izquierdo de la cabeza dibujá una estrellita de cinco puntas como broche y un moñito delicado con sus cintas sueltas.',
      tip: 'Esos adornitos chiquitos le dan personalidad celestial al peinado.',
      action: 'normal'
    },
    {
      title: 'Melena larga plateada flotando',
      instruction:
        'Bocetá las ondas largas del cabello cayendo hacia la izquierda y apoyándose en el interior de la luna con puntas suaves en "S".',
      tip: 'Agregá unas poquitas estrellitas diminutas salpicadas entre los mechones.',
      action: 'normal'
    },
    {
      title: 'Estrella gordita abrazada y manitos',
      instruction:
        'Definí las cinco puntas redonditas de la estrella almohadón, la manga abullonada crema del brazo y las dos manitos chiquitas sosteniéndola.',
      tip: 'Curvar los lados de la estrella hacia afuera la hace ver bien mullida y abrazable.',
      action: 'normal'
    },
    {
      title: 'Busto del vestido y cuello con estrella',
      instruction:
        'Dibujá la capita corta celeste sobre los hombros, el broche de estrella en el cuello y la caída suave de la cintura.',
      tip: 'Marcá un pequeño voladito crema siguiendo el borde de la capita.',
      action: 'normal'
    },
    {
      title: 'Falda larga, cadenita y piecitos',
      instruction:
        'Trazá los pliegues fluidos de la falda celeste con la guirnalda de perlas y estrellitas colgantes, el ruedo crema y los dos piecitos descalzos a la derecha.',
      tip: 'Dejá que los pliegues se acomoden como tela liviana apoyada en la luna.',
      action: 'normal'
    },
    {
      title: 'Gran moño trasero y cintas largas',
      instruction:
        'Bocetá el moño ancho en la espalda y sus dos cintas onduladas bajando y cruzando por delante de la luna hasta puntas en "V".',
      tip: 'Esas cintas saliendo de la luna le dan muchísima profundidad a todo el dibujo.',
      action: 'normal'
    },
    {
      title: 'Contorno fino de la luna creciente',
      instruction:
        'Repasá en grafito limpio ambas curvas de la luna asegurándote de interrumpir el trazo donde pasan el cabello, las cintas y la falda.',
      tip: 'Respetar las superposiciones hace que el espíritu parezca sentado de verdad en ella.',
      action: 'normal'
    },
    {
      title: 'Chispas nocturnas alrededor',
      instruction:
        'Cerrá el boceto dibujando pequeñas estrellas de cuatro puntas y circulitos mínimos flotando cerca de la luna.',
      tip: 'Dejá los destellos más grandes frente al espacio libre para equilibrar el dibujo.',
      action: 'normal'
    },
    {
      title: 'Tinta en ojos, sonrisa y carita',
      instruction:
        'Con microfibra negra repasá firme los ojos con sus reflejos blancos, las cejas, nariz, sonrisa serena, rubor y borde de la cara.',
      tip: 'Mantené las pestañas delicadas y un poquito más marcadas arriba.',
      action: 'firme'
    },
    {
      title: 'Tinta en cabello, broche y moñito',
      instruction:
        'Entintá la estrella del pelo, el moñito izquierdo, el flequillo y todas las ondas largas plateadas hasta las puntas.',
      tip: 'Trazá bien sueltos los mechones más finitos del interior para que se vea sedoso.',
      action: 'firme'
    },
    {
      title: 'Tinta en estrella abrazada y brazos',
      instruction:
        'Pasá a negro firme las puntas mullidas de la estrella almohadón, las manitos suaves que la sujetan y la manga abullonada.',
      tip: 'Cuidá los dedos chiquitos que abrazan el borde para que no se junten con la estrella.',
      action: 'firme'
    },
    {
      title: 'Tinta en vestido, adornos y piecitos',
      instruction:
        'Entintá la capita, el broche estelar, los pliegues del vestido, la cadenita de estrellas, los volados del ruedo y ambos piecitos descalzos.',
      tip: 'Hacé la cadenita colgante con puntitos chiquitos para que quede súper fina.',
      action: 'firme'
    },
    {
      title: 'Tinta en el moño y cintas largas',
      instruction:
        'Repasá el moño de la espalda y las dos cintas onduladas que se descuelgan por debajo del arco lunar.',
      tip: 'Seguí toda la curva de cada cinta de un tirón para darle fluidez.',
      action: 'firme'
    },
    {
      title: 'Tinta en la gran luna creciente',
      instruction:
        'Entintá limpiamente el arco exterior e interior de la luna respetando cada superposición con el cabello, la ropa y las cintas.',
      tip: 'Podés girar un poquito la hoja para que el arco largo te salga súper parejo.',
      action: 'firme'
    },
    {
      title: 'Tinta en destellos y chispas',
      instruction:
        'Terminá el entintado pasando con presión muy liviana los destellos de cuatro puntas que flotan alrededor.',
      tip: 'Cuanto más sutil sea la línea en las chispas, más mágicas se verán al colorear.',
      action: 'firme'
    },
    {
      title: 'Limpieza total con goma blanca',
      instruction:
        'Esperá a que la tinta seque bien y borrá suavemente las guías celestes y todo el grafito sobrante de la hoja.',
      tip: '¡Quedó de ensueño, Oli! Lista para los tonos lunares y celestes.',
      action: 'goma'
    },
    {
      title: 'Piel, rubor y ojitos celestiales',
      instruction:
        'Coloreá la piel en durazno bien suave con rubor rosado en mejillas y pintá los iris en azul celeste y violeta dejando intactos los brillitos blancos.',
      tip: 'Dejar un arco clarito en la parte baja del ojo le da luminosidad de luna.',
      action: 'color'
    },
    {
      title: 'Cabello lavanda plateado y moño',
      instruction:
        'Pintá la melena en blanco lavanda muy tenue con sombras lila grisáceo en los rizos y dejá un halo suave de luz arriba; pintá el moñito igual.',
      tip: 'Usar papel casi blanco en la parte alta logra ese aspecto plateado mágico.',
      action: 'color'
    },
    {
      title: 'Estrella dorada y destellos',
      instruction:
        'Rellená la estrella abrazada, la hebilla del pelo y los adornitos en amarillo manteca dorado con sombreado miel en los bordes bajos.',
      tip: 'Dejá la punta superior izquierda un poquito más clara para que parezca iluminada.',
      action: 'color'
    },
    {
      title: 'Vestido azul cielo y moño trasero',
      instruction:
        'Pintá la capita, la falda larga y las cintas traseras en azul lavanda pastel dejando las mangas, el encaje y los bordes de volados en blanco crema.',
      tip: 'Intensificá apenitas el celeste dentro de los pliegues para sumar volumen.',
      action: 'color'
    },
    {
      title: 'Luna creciente en amarillo crema',
      instruction:
        'Coloreá toda la luna creciente con un degradado suave de amarillo pálido arriba hacia crema dorado tibio en la parte inferior.',
      tip: 'Dejá una línea casi blanca por el borde interno para que irradie luz propia.',
      action: 'color'
    },
    {
      title: 'Chispas doradas y sombra suspendida',
      instruction:
        'Terminá pintando las chispas flotantes en amarillo suave y difuminá la sombra beige muy tenue bien debajo de la luna para mostrar que flota.',
      tip: '¡Una obra maestra nocturna, Oli! Tu espíritu lunar parece brillar en la oscuridad.',
      action: 'color'
    }
  ],
  strokes: []
};
