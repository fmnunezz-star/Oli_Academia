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

/** Sección 8: Fantasía y Magia — Lección A8a (promovida desde A8-1 · 30 micro-pasos) */
export const A8A_LESSON: DrawingLesson = {
  id: 'anime-hada-bosque-alas-cristal',
  code: 'A8a',
  levelId: 'nivel-anime-fantasia',
  order: 50,
  title: 'Hada del Bosque con Alas de Cristal',
  subtitle: 'Hadita chibi flotando con coronita de margaritas, vestido de pétalos verdes y alas iridiscentes',
  emoji: '🧚',
  category: 'anime-fantasia',
  difficulty: 'Intermedio',
  durationMinutes: 22,
  materials: ANIME_MATERIALS,
  ...animeSteps('hada-bosque-alas-cristal'),
  steps: [
    {
      title: 'Óvalo base de la cabeza',
      instruction:
        'Con lápiz celeste suave trazá un óvalo redondeado en la parte superior central para encajar la cabeza de nuestra hadita del bosque.',
      tip: 'Dejá bastante espacio a los costados para las alas grandes de cristal y abajo para las piernas flotando.',
      action: 'suave'
    },
    {
      title: 'Cruz del rostro y eje del cuerpo',
      instruction:
        'Dibujá la cruz guía dentro de la cabeza y bajá una línea suave por el centro del torso para orientar su postura flotante.',
      tip: 'Incliná apenas el eje del torso para que se note el vuelo liviano y alegre.',
      action: 'suave'
    },
    {
      title: 'Corazón del vestido y cintura',
      instruction:
        'Debajo de la cabeza ubicá un pequeño trapecio para el corsé y una campana ancha en forma de pétalos para la falda del vestido.',
      tip: 'Unir el corsé angosto con una falda amplia resalta la silueta clásica de hada.',
      action: 'suave'
    },
    {
      title: 'Líneas guía de brazos abiertos',
      instruction:
        'Sacá dos líneas suaves en diagonal desde los hombros hacia afuera y abajo con pequeños óvalos en las puntas para las manos abiertas.',
      tip: 'Extender los brazos simétricos equilibra toda la pose en el aire.',
      action: 'suave'
    },
    {
      title: 'Piernas flotando y óvalo sombra',
      instruction:
        'Trazá la pierna izquierda estirada hacia abajo, la derecha flexionada suavemente hacia atrás y un óvalo horizontal chiquito en la base para la sombra.',
      tip: 'Dejar aire entre los piecitos y la sombra hace que el hada parezca flotar de verdad.',
      action: 'suave'
    },
    {
      title: 'Arcos grandes de alas de cristal',
      instruction:
        'Cerrá las guías celestes con dos arcos superiores bien altos tipo mariposa y dos arcos inferiores más cortos saliendo desde la espalda.',
      tip: '¡Genial, Oli! Ya tenés la estructura mágica completa para pasar al boceto con grafito.',
      action: 'suave'
    },
    {
      title: 'Ojos verde oliva y sonrisa dulce',
      instruction:
        'Con lápiz grafito bocetá ambos ojos grandes con pestañas finas, iris luminosos, brillos blancos, cejas cortas, naricita puntito, sonrisa suave y rubor.',
      tip: 'Dejá bien libres los circulitos de brillo dentro del iris para que la mirada resalte al pintar.',
      action: 'normal'
    },
    {
      title: 'Rostro, orejitas de elfo y flequillo',
      instruction:
        'Delineá el mentón delicado, el flequillo en mechones suaves sobre la frente y las dos orejitas puntiagudas asomando entre el pelo.',
      tip: 'Incliná las puntas de las orejas hacia afuera para dar el encanto típico de las hadas del bosque.',
      action: 'normal'
    },
    {
      title: 'Coronita de margaritas y hojas',
      instruction:
        'Sobre la parte alta de la cabeza dibujá varias margaritas de cinco y seis pétalos con centros redondos y hojitas verdes entre ellas.',
      tip: 'Alterná flores más grandes adelante y chiquitas a los costados para que la corona abrace la cabeza.',
      action: 'normal'
    },
    {
      title: 'Melena ondulada hasta los hombros',
      instruction:
        'Bocetá la parte superior redondeada del cabello y los bucles ondulados que caen a ambos lados de las mejillas sobre los hombros.',
      tip: 'Dejá que las puntas de los rizos se abran ligeramente hacia afuera como si la brisa las moviera.',
      action: 'normal'
    },
    {
      title: 'Corsé con breteles y moñito central',
      instruction:
        'Dibujá el cuello fino, los breteles delicados, los volados caídos sobre los hombros y el moño chiquito en el centro del escote.',
      tip: 'Acompañá la curva del pecho en la línea del escote para que el vestido se sienta cómodo y real.',
      action: 'normal'
    },
    {
      title: 'Falda de pétalos y moños laterales',
      instruction:
        'Agregá los dos moñitos en la cintura, el pétalo claro central al frente, los pétalos verdes laterales y la capa plisada de abajo.',
      tip: 'Alterná puntas suaves en forma de hoja con curvas redondas en la enagua para sumar movimiento.',
      action: 'normal'
    },
    {
      title: 'Brazos finos y manitos delicadas',
      instruction:
        'Trazá ambos brazos saliendo desde los volados hasta las muñecas, y dibujá los dedos finos y separados con gestos livianos.',
      tip: 'Curvar apenas los deditos les da un aire etéreo, como si lanzaran polvo de hadas.',
      action: 'normal'
    },
    {
      title: 'Piernas, pies y cintas cruzadas',
      instruction:
        'Bocetá ambas piernas en vuelo, los piecitos descalzos en punta y las cintas entrecruzadas alrededor de los tobillos terminadas en moñitos.',
      tip: 'Hacé las puntas de los dedos suaves y juntitas para reforzar la sensación de ingravidez.',
      action: 'normal'
    },
    {
      title: 'Alas superiores con nervaduras',
      instruction:
        'Sobre las guías altas dibujá las dos alas grandes de mariposa con puntas redondeadas y delicadas líneas curvas adentro como vitrales de cristal.',
      tip: 'Seguí la forma de abanico desde la espalda hacia la punta en cada nervadura.',
      action: 'normal'
    },
    {
      title: 'Alas inferiores y destellos mágicos',
      instruction:
        'Completá el boceto trazando ambas alas inferiores con puntitas redondeadas tipo gota, más las estrellitas de cuatro puntas flotando a los lados.',
      tip: 'Variá el tamaño de los destellos para que el aire alrededor del hada parezca brillar.',
      action: 'normal'
    },
    {
      title: 'Tinta en ojos, sonrisa y orejitas',
      instruction:
        'Con microfibra negra repasá firme los ojos, sus brillos internos, las cejitas, la nariz, la sonrisa dulce, la carita y las orejas de elfo.',
      tip: 'Engrosá un poquito la pestaña superior para darle ese acabado clásico de ilustración anime.',
      action: 'firme'
    },
    {
      title: 'Tinta en cabello y coronita floral',
      instruction:
        'Entintá cada margarita y hojita de la corona, el flequillo y las ondas sueltas del cabello alrededor de la cara.',
      tip: 'Usá un trazo más liviano en los mechoncitos interiores del pelo que en la silueta externa.',
      action: 'firme'
    },
    {
      title: 'Tinta en corsé y moños de cintura',
      instruction:
        'Pasá a negro firme los breteles finos, los volados caídos, el moñito del pecho, el corsé ajustado y los dos moños de la cintura.',
      tip: 'Cuidá los empalmes de las cintitas de cada moño para que se vean súper prolijos.',
      action: 'firme'
    },
    {
      title: 'Tinta en falda de pétalos y volados',
      instruction:
        'Repasá los contornos de todos los pétalos superiores, el pétalo central más claro y los pliegues suaves de la enagua inferior.',
      tip: 'Trazá cada curva de un solo movimiento fluido para que la tela parezca liviana.',
      action: 'firme'
    },
    {
      title: 'Tinta en brazos y manos abiertas',
      instruction:
        'Entintá ambos brazos, las muñecas y cada dedito de las manos abiertas en gesto gracioso.',
      tip: 'Alivianá la presión al llegar a las puntas de los dedos para lograr líneas elegantes.',
      action: 'firme'
    },
    {
      title: 'Tinta en piernas y cintas atadas',
      instruction:
        'Pasá a tinta negra las piernas cruzadas, los piecitos descalzos y las cintas entrecruzadas con sus moñitos en los tobillos.',
      tip: 'Fijate que las cintas abracen el tobillo por adelante sin cortar la línea de la pierna.',
      action: 'firme'
    },
    {
      title: 'Tinta en alas de cristal y destellos',
      instruction:
        'Completá el entintado repasando el borde de las cuatro alas, las finas nervaduras de cristal y las estrellitas flotantes.',
      tip: 'Dejá las líneas internas de las alas bien finitas para que luzcan translúcidas al colorear.',
      action: 'firme'
    },
    {
      title: 'Limpieza total con goma blanca',
      instruction:
        'Dejá secar bien la tinta y borrá despacio todas las guías celestes y el grafito hasta dejar el dibujo limpio sobre la hoja.',
      tip: '¡Qué impecable quedó, Oli! Ahora los colores pastel y los reflejos van a lucir mágicos.',
      action: 'goma'
    },
    {
      title: 'Piel, rubor y ojitos verde oliva',
      instruction:
        'Coloreá la piel en tono durazno claro con sombras rosaditas en cuello y rodillas, sumá rubor en mejillas y pintá los ojos en verde oliva dorado.',
      tip: 'Dejá las chispas blancas del ojo intactas para conservar esa mirada luminosa.',
      action: 'color'
    },
    {
      title: 'Cabello dorado y margaritas blancas',
      instruction:
        'Pintá el cabello en rubio miel degradado con sombras caramelo suave en las puntas, hojas verde salvia y centros amarillos en las margaritas.',
      tip: 'Dejá pequeños brillos claros en forma de arco a lo ancho de la coronilla.',
      action: 'color'
    },
    {
      title: 'Vestido de pétalos verde y crema',
      instruction:
        'Rellená el corsé y los pétalos en verde salvia pastel con bordes iluminados en amarillo crema, dejando el pétalo frontal bien clarito.',
      tip: 'Difuminá apenas más oscuro bajo la cintura para darle volumen a la falda.',
      action: 'color'
    },
    {
      title: 'Cintas de los tobillos y detalles',
      instruction:
        'Pintá los moñitos del vestido y las cintas de los tobillos en verde musgo pálido con sombras suaves donde se cruzan.',
      tip: 'Usá el mismo verde suave en las cintas y el vestido para mantener una paleta armónica.',
      action: 'color'
    },
    {
      title: 'Alas iridiscentes pastel de cristal',
      instruction:
        'Fundí celeste, lavanda, rosa y menta muy suavecitos dentro de las alas dejando zonas blancas y puntitos brillantes como reflejos de vidrio.',
      tip: 'Apenas apoyá el lápiz: la transparencia es el secreto de unas alas de cristal mágicas.',
      action: 'color'
    },
    {
      title: 'Destellos dorados y sombra flotante',
      instruction:
        'Coloreá las estrellitas flotantes en amarillo suave y pintá la sombra ovalada beige bien debajo de los piecitos para completar el vuelo.',
      tip: '¡Hermosa hadita, Oli! Parece salida de un claro encantado del bosque.',
      action: 'color'
    }
  ],
  strokes: []
};
