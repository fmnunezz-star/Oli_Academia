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

/** Sección 7: Chibis Adorables — Lección A7i (30 micro-pasos) */
export const A7I_LESSON: DrawingLesson = {
  id: 'anime-chibi-paraguas-gotitas',
  code: 'A7i',
  levelId: 'nivel-anime-chibi',
  order: 48,
  title: 'Chibi con Paraguas y Gotitas',
  subtitle: 'Chibi de pelo azul noche con piloto amarillo, botas verde agua y paraguas celeste rodeada de gotitas',
  emoji: '☔',
  category: 'anime-chibi',
  difficulty: 'Intermedio',
  durationMinutes: 20,
  materials: ANIME_MATERIALS,
  ...animeSteps('chibi-paraguas-gotitas'),
  steps: [
    {
      title: 'Cúpula inclinada del paraguas',
      instruction:
        'Con lápiz celeste suave trazá un gran arco abombado en la parte superior apenas inclinado hacia la derecha para encajar la cúpula del paraguas abierto.',
      tip: 'Dejá buen margen a ambos lados de la cúpula para las cuatro gotitas celestes que caerán alrededor.',
      action: 'suave'
    },
    {
      title: 'Eje del palo y mango curvo en "J"',
      instruction:
        'Desde la punta superior del paraguas bajá una diagonal suave hacia la izquierda que pase detrás del rostro y termine en una curva en "J" para el mango.',
      tip: 'Alinear la puntita de arriba con el palo inferior asegura que el paraguas no parezca partido.',
      action: 'suave'
    },
    {
      title: 'Óvalo de la cabeza bajo el paraguas',
      instruction:
        'Debajo de la cúpula trazá el óvalo grande de la cabeza chibi inclinado apenas hacia la izquierda y marcá la cruz facial con la curva baja de los ojos.',
      tip: 'Meté la parte alta de la cabeza ligeramente bajo el arco para que se sienta resguardada de la lluvia.',
      action: 'suave'
    },
    {
      title: 'Óvalos de ojos y volumen del bob',
      instruction:
        'Sobre la línea horizontal marcá dos óvalos grandes para los ojos y dibujá el contorno redondeado del pelo bob corto envolviendo la cara.',
      tip: 'Un corte bob compacto queda genial debajo del paraguas porque deja lucir todas las varillas.',
      action: 'suave'
    },
    {
      title: 'Trapecio del piloto y capucha',
      instruction:
        'Debajo de la barbilla trazá el trapecio amplio del piloto impermeable amarillo y un arco suave atrás a la derecha para la capucha caída.',
      tip: 'Hacé la base del piloto bien ancha para darle ese aspecto acogedor de abrigo para lluvia.',
      action: 'suave'
    },
    {
      title: 'Botas, base y posición de gotitas',
      instruction:
        'Completá las guías celestes con dos cilindros cortos para las botas verde agua, la elipse suave del piso y cuatro marquitas de gota (dos a la izquierda y dos a la derecha).',
      tip: '¡Perfecto, Oli! Toda la escena lluviosa está equilibrada y lista para pasar a grafito.',
      action: 'suave'
    },
    {
      title: 'Ojos azul grisáceo y sonrisa feliz',
      instruction:
        'Con lápiz grafito bocetá ambos ojos grandes con brillos blancos y estrellita dorada, cejitas suaves, una sonrisa abierta contenta y rubor con rayitas en las mejillas.',
      tip: 'Hacer una expresión bien alegre convierte un día de lluvia en una aventura súper dulce.',
      action: 'normal'
    },
    {
      title: 'Carita redonda y flequillo oscuro',
      instruction:
        'Delineá las mejillas suaves y el flequillo del pelo bob dividido en mechas redondeadas con puntitas finas sobre la frente.',
      tip: 'Anotá dos estrellitas pequeñitas a los costados del cabello que después brillarán en dorado.',
      action: 'normal'
    },
    {
      title: 'Melena bob azul noche redondeada',
      instruction:
        'Dibujá ambos costados del bob curvándose hacia adentro a la altura del mentón, dejando asomar la oreja derecha entre los mechones.',
      tip: 'Curvar las puntas hacia el cuello enmarca divino el rostro y protege la nuca.',
      action: 'normal'
    },
    {
      title: 'Cúpula celeste y borde festoneado',
      instruction:
        'Sobre el arco guía trazá las cuatro divisiones curvas de la tela del paraguas con bordes festoneados entre cada varilla y la puntita de madera arriba.',
      tip: 'Curvá cada tramo inferior hacia arriba en un arco suave para que la tela parezca tensa de verdad.',
      action: 'normal'
    },
    {
      title: 'Varillas, palo y mango en "J"',
      instruction:
        'Bocetá las puntitas cortas de las varillas en cada esquina del borde, el tramo visible del palo cerca del hombro y el mango curvo de madera sujeto abajo a la izquierda.',
      tip: 'Hacé el gancho inferior del mango gordito y redondeado para que combine con el estilo chibi.',
      action: 'normal'
    },
    {
      title: 'Dos manitos agarrando el mango',
      instruction:
        'Dibujá la manga izquierda doblada al frente y ambas manitos cerradas una sobre otra sosteniendo el palo del paraguas.',
      tip: 'Una mano un poquito más arriba que la otra transmite al instante el gesto real de sostener un paraguas.',
      action: 'normal'
    },
    {
      title: 'Cuello y capucha del piloto',
      instruction:
        'Detrás de los hombros trazá la capucha caída hacia la derecha con su doblez blandito y el borde del cuello cerrado bajo el mentón.',
      tip: 'Dejar un pliegue chiquito en la tela doblada de la capucha le da textura de piloto impermeable.',
      action: 'normal'
    },
    {
      title: 'Frente del piloto, botones y bolsillos',
      instruction:
        'Bocetá el abrigo amplio con la solapa vertical central, dos botones redondos, dos bolsillos inclinados con tapita y el ruedo curvo abajo.',
      tip: 'Mantené las líneas del piloto bastante limpias para resaltar los dos botones y bolsillitos.',
      action: 'normal'
    },
    {
      title: 'Botas de lluvia verde agua',
      instruction:
        'Dibujá ambas botas de goma cortitas saliendo debajo del piloto con el borde superior redondeado, la caña ancha y la suela gruesa plana.',
      tip: 'Hacer las botas apenas más anchas que las piernas logra ese aspecto tierno de botitas de lluvia.',
      action: 'normal'
    },
    {
      title: 'Cuatro gotitas y elipse de apoyo',
      instruction:
        'Cerrá el boceto trazando dos gotitas celestes a la izquierda (una mediana y una chiquita abajo) y dos a la derecha, más el óvalo suave bajo las botas.',
      tip: 'Estirá apenas la punta superior de cada gota para que parezca caer con dulzura.',
      action: 'normal'
    },
    {
      title: 'Tinta en ojos, sonrisa y rubor',
      instruction:
        'Con microfibra negra repasá firme ambos ojos (cuidando el espesor de las pestañas y los brillos), las cejas, la boca abierta y las rayitas del rubor.',
      tip: 'Mantené el interior de los ojos bien limpio antes de rellenar los tonos azul grisáceo.',
      action: 'firme'
    },
    {
      title: 'Tinta en carita y melena bob',
      instruction:
        'Entintá el contorno facial, los mechones del flequillo y toda la melena bob azul noche, dejando libres las dos estrellitas doradas diminutas.',
      tip: 'No entintes en negro las dos estrellitas del pelo: al pintarlas directo en amarillo brillarán mucho más.',
      action: 'firme'
    },
    {
      title: 'Tinta en cúpula y varillas del paraguas',
      instruction:
        'Repasá en negro firme el arco superior del paraguas, la punta de madera, las divisiones curvas de los paneles y el borde festoneado con sus puntitas.',
      tip: 'Girar la hoja te ayuda a trazar la gran curva superior de una sola pasada continua.',
      action: 'firme'
    },
    {
      title: 'Tinta en palo, mango y manitos',
      instruction:
        'Entintá las manitos sosteniendo el paraguas, el tramo del palo visible y todo el mango curvo en "J".',
      tip: 'Cuidá que los dedos queden delante del palo para mantener clara la profundidad.',
      action: 'firme'
    },
    {
      title: 'Tinta en el piloto amarillo',
      instruction:
        'Pasá a tinta negra la capucha caída, la manga doblada, la solapa frontal, los dos botones redondos, ambos bolsillitos y el ruedo curvo.',
      tip: 'Usá un trazo un poquito más fino en la costura del bolsillo y la solapa.',
      action: 'firme'
    },
    {
      title: 'Tinta en las botas de lluvia',
      instruction:
        'Repasá en negro firme el borde superior, las cañas y las suelas redonditas de ambas botas de lluvia.',
      tip: 'Mantené una curva suave y pareja en la base de cada bota para que apoye firme.',
      action: 'firme'
    },
    {
      title: 'Tinta fina en las cuatro gotitas',
      instruction:
        'Completá el entintado repasando delicadamente las cuatro gotitas flotantes a ambos lados del paraguas.',
      tip: 'Un trazo liviano en las gotas las hace ver livianas y transparentes.',
      action: 'firme'
    },
    {
      title: 'Goma limpia sobre toda la hoja',
      instruction:
        'Esperá a que seque bien la tinta y borrá con cuidado todas las guías celestes y los restos de lápiz grafito.',
      tip: 'Limpiá bien las zonas amplias del paraguas celeste para que el color quede luminoso.',
      action: 'goma'
    },
    {
      title: 'Ojos azul grisáceo, piel y rubor',
      instruction:
        'Pintá los iris en azul grisáceo degradado con estrellita dorada, la boquita en rosa suave y aplicá piel durazno delicada en rostro y manos con rubor.',
      tip: 'La mirada azul suave combina de maravilla con el paraguas celeste y el pelo oscuro.',
      action: 'color'
    },
    {
      title: 'Pelo azul noche con estrellitas',
      instruction:
        'Coloreá la melena bob en azul pizarra oscuro dejando reflejos celeste grisáceo suaves en la parte alta y pintá las dos estrellitas diminutas en amarillo dorado.',
      tip: 'Esos reflejos suaves evitan que el cabello oscuro se vea plano debajo del paraguas.',
      action: 'color'
    },
    {
      title: 'Paraguas celeste y mango de madera',
      instruction:
        'Pintá cada panel del paraguas en celeste pastel suave dejando brillos casi blancos arriba a la izquierda y sombras más profundas bajo la curva, y coloreá punta y mango en marrón madera.',
      tip: 'Esas manchas claras arriba simulan la luz del cielo reflejada sobre la tela mojada.',
      action: 'color'
    },
    {
      title: 'Piloto amarillo pastel con sombras',
      instruction:
        'Coloreá todo el piloto, la capucha, los botones y los bolsillos en amarillo manteca pastel con sombritas ocre tibio bajo los pliegues y la barbilla.',
      tip: 'El amarillo del piloto contrasta precioso con la lluvia celeste.',
      action: 'color'
    },
    {
      title: 'Botas verde agua y gotitas celestes',
      instruction:
        'Pintá ambas botas de goma en verde agua turquesa dejando un brillito vertical al frente, y rellená las cuatro gotitas en celeste clarito con un destello blanco.',
      tip: 'Ese brillito vertical hace que las botas parezcan de goma brillante recién salida de un charco.',
      action: 'color'
    },
    {
      title: 'Sombra en el piso y toque final',
      instruction:
        'Terminá sumando una sombra ovalada beige suave debajo de las botas para apoyar bien firme a tu chibi en su día de lluvia.',
      tip: '¡Qué ternura lluviosa, Oli! Tu chibi con paraguas celeste quedó súper fresca y luminosa.',
      action: 'color'
    }
  ],
  strokes: []
};
