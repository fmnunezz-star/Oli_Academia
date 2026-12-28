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

/** Sección 7: Chibis Adorables — Lección A7c (30 micro-pasos) */
export const A7C_LESSON: DrawingLesson = {
  id: 'anime-chibi-dormida-nube',
  code: 'A7c',
  levelId: 'nivel-anime-chibi',
  order: 42,
  title: 'Chibi Dormida en una Nube',
  subtitle: 'Chibi acurrucada sobre una nube mullida con gorrito y pijama amarillo de estrellitas y pelo celeste pastel',
  emoji: '☁️',
  category: 'anime-chibi',
  difficulty: 'Base',
  durationMinutes: 19,
  materials: ANIME_MATERIALS,
  ...animeSteps('chibi-dormida-nube'),
  steps: [
    {
      title: 'Gran nube ovalada en el centro',
      instruction:
        'Con lápiz celeste suave trazá un óvalo ancho y bajo en la mitad inferior para encajar toda la nube mullida donde dormirá la chibi.',
      tip: 'Dejá bastante aire debajo de la nube porque después llevará una sombra flotante separada.',
      action: 'suave'
    },
    {
      title: 'Cabeza inclinada y cruz facial',
      instruction:
        'Encima de la mitad izquierda de la nube dibujá el óvalo de la cabeza inclinado hacia la izquierda y marcá la cruz facial acompañando ese ángulo.',
      tip: 'Inclinar la carita hacia la almohada transmite de inmediato una siesta súper profunda y tranquila.',
      action: 'suave'
    },
    {
      title: 'Arco del gorrito de dormir y pompón',
      instruction:
        'Rodeá la parte alta de la cabeza con un arco curvado hacia la derecha para el gorrito de dormir y sumá un circulito al final para el pompón.',
      tip: 'Dejá caer la punta del gorro suavemente hacia la derecha para acompañar el movimiento del cuerpo.',
      action: 'suave'
    },
    {
      title: 'Óvalo acurrucado del pijama',
      instruction:
        'Pegado a la derecha de la cabeza trazá un óvalo horizontal gordito para el cuerpito acurrucado en el pijama y un arco chiquito atrás para las piernas dobladas.',
      tip: 'Imaginar el cuerpo como un porotito blando ayuda a lograr una pose dormida súper natural.',
      action: 'suave'
    },
    {
      title: 'Almohada mullida bajo la cabeza',
      instruction:
        'Debajo de la mejilla y los mechones izquierdos dibujá un rectángulo redondeado inclinado para encajar la almohada blandita.',
      tip: 'La almohada se hunde apenas en la nube para que todo parezca bien cómodo.',
      action: 'suave'
    },
    {
      title: 'Estrellitas flotantes y sombra baja',
      instruction:
        'Cerrá las guías celestes ubicando dos rombitos suaves para las estrellitas (una a la izquierda y otra más grande a la derecha) y una línea elíptica baja para la sombra flotante.',
      tip: '¡Genial, Oli! Ya tenés el sueño completo planteado en celeste para empezar el boceto.',
      action: 'suave'
    },
    {
      title: 'Ojitos cerrados, sonrisa y rubor',
      instruction:
        'Con lápiz grafito bocetá ambos ojos cerrados con curvas hacia abajo y pestañitas suaves, cejas calmas, una sonrisa mínima feliz y rubor inclinado en las mejillas.',
      tip: 'Asegurate de alinear ambos ojos cerrados con la misma inclinación que dibujaste en la cruz.',
      action: 'normal'
    },
    {
      title: 'Contorno dulce de la carita',
      instruction:
        'Delineá la mejilla izquierda apoyándose suavemente sobre la almohada, el mentón redondito y la curva de la frente debajo del flequillo.',
      tip: 'Redondeá bien las mejillas para que la carita se vea apachuchada y relajada.',
      action: 'normal'
    },
    {
      title: 'Pelo celeste ondulado y flequillo',
      instruction:
        'Trazá el flequillo suave en mechoncitos y los rulos cortos del cabello celeste abriéndose a ambos lados de la cara y descansando sobre la almohada.',
      tip: 'Curvá las puntas de la izquierda hacia arriba siguiendo el apoyo suave sobre la almohada.',
      action: 'normal'
    },
    {
      title: 'Gorrito tejido y pompón esponjoso',
      instruction:
        'Bocetá el borde ancho acanalado del gorrito con rayitas suaves, la curva caída hacia la derecha y el pompón redondito con borde ondulado tipo algodón.',
      tip: 'Hacé el pompón como una mini nubecita para que parezca bien suavecito.',
      action: 'normal'
    },
    {
      title: 'Brazos abrazando y manito doblada',
      instruction:
        'Dibujá la manguita del pijama saliendo debajo del mentón con la manito pequeña apoyada sobre la almohada justo frente a la cara.',
      tip: 'Esconder el dedito pulgar y apoyar el puño blando bajo la mejilla da un toque extra tierno.',
      action: 'normal'
    },
    {
      title: 'Cuerpo acurrucado y piernitas',
      instruction:
        'Bocetá el lomo redondo del pijama, las piernitas dobladas hacia el pecho y los dos piececitos cubiertos con medias del pijama asomando a la derecha.',
      tip: 'Curvá bien el lomo y la rodilla para que la chibi quede hecha un bollito cálido.',
      action: 'normal'
    },
    {
      title: 'Estrellitas estampadas del pijama',
      instruction:
        'Sobre la tela del pijama dibujá suavemente varias estrellitas de cinco puntas cortadas o completas siguiendo el volumen curvo del cuerpo.',
      tip: 'Dibujá las estrellas apenitas inclinadas y algunas asomando desde los bordes para que parezca tela estampada real.',
      action: 'normal'
    },
    {
      title: 'Almohada blanda con pliegues',
      instruction:
        'Delineá las puntas blandas de la almohada con pequeñas arrugas donde apoya la cabecita y el brazo.',
      tip: 'Curvar hacia adentro los lados cortos de la almohada le da forma de cojín mullido.',
      action: 'normal'
    },
    {
      title: 'Nube esponjosa con ondas suaves',
      instruction:
        'Transformá el óvalo guía inferior en una gran nube de lóbulos amplios y redondeados rodeando todo el cuerpo y dejando el borde de arriba abierto donde se apoya.',
      tip: 'Combiná arcos grandes y medianos para que la nube no se vea simétrica ni rígida.',
      action: 'normal'
    },
    {
      title: 'Dos estrellitas brillantes y apoyo',
      instruction:
        'Cerrá el boceto trazando las dos estrellitas de cuatro puntas flotando a los lados (chiquita a la izquierda, más grande a la derecha) y la elipse suave de sombra abajo.',
      tip: 'Usá curvas cóncavas hacia el centro en cada estrellita para que destellen con suavidad.',
      action: 'normal'
    },
    {
      title: 'Tinta en expresión dormida y carita',
      instruction:
        'Con microfibra negra repasá firme ambos ojos cerrados con pestañitas, las cejas, la sonrisa diminuta, las rayitas de rubor y el contorno redondo de la carita.',
      tip: 'Un trazo delicado en las pestañas cerradas mantiene toda la paz del rostro dormido.',
      action: 'firme'
    },
    {
      title: 'Tinta en el pelo celeste ondulado',
      instruction:
        'Entintá el flequillo y los mechones ondulados que descansan hacia ambos lados sobre la almohada y la nube.',
      tip: 'Respetá las puntitas finas y curvas suaves en cada onda del cabello.',
      action: 'firme'
    },
    {
      title: 'Tinta en gorrito de dormir y pompón',
      instruction:
        'Repasá con tinta negra el borde acanalado del gorrito, la punta caída y el pompón mullido de la derecha.',
      tip: 'Hacé las rayitas internas del borde más delgaditas que el contorno principal del gorro.',
      action: 'firme'
    },
    {
      title: 'Tinta en bracito, pijama y estrellitas',
      instruction:
        'Entintá la manga doblada, la manito bajo el mentón, el cuerpo acurrucado y ambos piececitos del pijama.',
      tip: 'No hace falta entintar en negro fuerte las estrellitas del estampado: así lucen más suaves al colorear.',
      action: 'firme'
    },
    {
      title: 'Tinta en la almohada blandita',
      instruction:
        'Repasá el contorno de la almohada y sus pequeños pliegues bajo la mejilla y el brazo.',
      tip: 'Cuidá que las líneas de la almohada no crucen por encima del pelito ni de la mano.',
      action: 'firme'
    },
    {
      title: 'Tinta en la gran nube esponjosa',
      instruction:
        'Entintá cada lóbulo grande y suave de la nube con un trazo continuo y sereno.',
      tip: 'Girar la hoja al rodear los arcos ayuda a que las curvas queden bien redonditas.',
      action: 'firme'
    },
    {
      title: 'Tinta en las dos estrellitas del aire',
      instruction:
        'Completá el entintado repasando suavemente la estrellita izquierda y la estrellita derecha flotando alrededor.',
      tip: 'Dejalas con un trazo bien fino para que después se vean luminosas y mágicas.',
      action: 'firme'
    },
    {
      title: 'Goma limpia sobre toda la hoja',
      instruction:
        'Esperá a que seque bien la microfibra y borrá todas las guías celestes y el lápiz grafito sobrante.',
      tip: 'Limpiá bien dentro de la nube blanca para que luzca impecable y súper algodonosa.',
      action: 'goma'
    },
    {
      title: 'Piel suave y rubor rosadito',
      instruction:
        'Pintá la carita y la manito en tono piel durazno muy delicado con rubor rosado tibio sobre las mejillas y sombrita leve debajo del flequillo.',
      tip: 'Difuminar bien el rubor bajo los ojos cerrados crea un efecto súper cálido de siesta.',
      action: 'color'
    },
    {
      title: 'Cabello celeste lavanda pastel',
      instruction:
        'Coloreá todo el pelo en celeste lavanda muy clarito dejando luces casi blancas arriba y sombritas azuladas suaves detrás del cuello y en las ondas.',
      tip: 'Ese celeste frío combina hermoso con el amarillo tibio del gorro y del pijama.',
      action: 'color'
    },
    {
      title: 'Gorrito amarillo y pompón crema',
      instruction:
        'Pintá el gorrito de dormir en amarillo manteca pastel con sombritas ocre suaves en el borde acanalado y dejá el pompón en blanco crema con sombrita tibia.',
      tip: 'Hacer el borde acanalado apenas más dorado da sensación de lana calentita.',
      action: 'color'
    },
    {
      title: 'Pijama amarillo de estrellitas',
      instruction:
        'Coloreá todo el enterizo en amarillo pastel suave rodeando las estrellitas para que resalten en crema clarito, con sombritas en los pliegues y la pancita.',
      tip: 'Dejar las estrellitas más claras que el fondo hace que el estampado brille sin esforzarte.',
      action: 'color'
    },
    {
      title: 'Almohada crema y nube gris perlado',
      instruction:
        'Pintá la almohada en crema marfil suave con sombras beige y dale volumen a la gran nube dejando el centro blanco y sombreando toda la base en gris celeste muy clarito.',
      tip: 'Sombrear solo los bordes inferiores de la nube la hace ver flotante y súper mullida.',
      action: 'color'
    },
    {
      title: 'Estrellitas doradas y sombra flotante',
      instruction:
        'Terminá coloreando las dos estrellitas flotantes en amarillo dorado suave y pintando la sombra ovalada beige bien abajo, separada de la nube.',
      tip: '¡Qué paz transmite, Oli! Separar la sombra de la nube hace que tu chibi flote de verdad.',
      action: 'color'
    }
  ],
  strokes: []
};
