import type { DrawingLesson } from '../../types';

const ROBLOX_BOY_MATERIALS = [
  'Lápiz celeste o HB suave',
  'Lápiz 2B y goma blanca',
  'Microfibra o marcador negro fino',
  'Lápices o marcadores de colores'
];

const SLUG = 'chico-principe-estelar-capa';

/** Lección B7h: Príncipe Estelar con Capa (30 micro-pasos) */
export const B7H_LESSON: DrawingLesson = {
  id: 'roblox-chico-principe-estelar-capa',
  code: 'B7h',
  levelId: 'nivel-roblox-chicos',
  order: 67,
  title: 'Príncipe Estelar con Capa',
  subtitle: 'Avatar masculino Roblox real con cabello plata, corona dorada, túnica azul y capa forrada de estrellas',
  emoji: '👑',
  category: 'roblox-chicos',
  difficulty: 'Avanzado',
  durationMinutes: 28,
  materials: ROBLOX_BOY_MATERIALS,
  coverImage: `./images/dibujo/roblox/${SLUG}-paso-30.webp`,
  stepImages: Array.from({ length: 30 }, (_, i) => `./images/dibujo/roblox/${SLUG}-paso-${i + 1}.webp`),
  steps: [
    {
      title: 'Bloque base de la cabeza',
      instruction:
        'Trazá con lápiz celeste suave el rectángulo redondeado de la cabeza desplazado apenas a la izquierda del centro para dejar volar la capa a la derecha.',
      tip: 'Dejá bastante margen arriba para la corona inclinada sobre el cabello.',
      action: 'suave'
    },
    {
      title: 'Eje central y nube de pelo plata',
      instruction:
        'Marcá la línea vertical de simetría sobre la cara y rodeá la cabeza con una elipse amplia para el volumen ondulado del cabello.',
      tip: 'Mantené las curvas bien suaves: las ondas reales quedan más elegantes que las puntas duras.',
      action: 'suave'
    },
    {
      title: 'Corona inclinada de tres picos',
      instruction:
        'Apoyá arriba a la derecha un polígono corto inclinado para situar la corona dorada sobre el costado de la melena.',
      tip: 'Llevar la corona ligeramente ladeada la vuelve mucho más simpática y juvenil.',
      action: 'suave'
    },
    {
      title: 'Túnica real y pose noble',
      instruction:
        'Armá la caja del torso para la chaqueta principesca, doblá el brazo izquierdo hacia el pecho y dejá caer el brazo derecho abierto con mano en C.',
      tip: 'Apoyar una mano en la banda cruzada ya transmite enseguida postura de príncipe.',
      action: 'suave'
    },
    {
      title: 'Silueta abierta de la capa',
      instruction:
        'Desde ambos hombros extendé dos grandes triángulos curvos cayendo detrás del cuerpo para planear el vuelo ancho de la capa estelar.',
      tip: 'Hacé el ala derecha más desplegada para acompañar el ligero giro del personaje.',
      action: 'suave'
    },
    {
      title: 'Pantalones, botas y sombra base',
      instruction:
        'Bajá dos columnas firmes para los pantalones crema, ubicá el apoyo de las botas reales y cerrá abajo con la sombra ovalada del piso.',
      tip: 'Chequeá que las puntas inferiores de la capa floten por encima de la línea del suelo.',
      action: 'suave'
    },
    {
      title: 'Ojos violeta y sonrisa serena',
      instruction:
        'Con lápiz de grafito definí el borde suave de la cara, dos ojos grandes brillantes, cejas delicadas y una sonrisa tranquila y amable.',
      tip: 'Un brillo vertical chiquito dentro de cada ojo adelanta la magia estelar de la mirada.',
      action: 'normal'
    },
    {
      title: 'Ondas del cabello plateado',
      instruction:
        'Construí el flequillo ondulado partido ligeramente a un costado y los rizos esponjosos que envuelven las mejillas y sienes.',
      tip: 'Curvá las puntas hacia el rostro para enmarcar dulce la expresión.',
      action: 'normal'
    },
    {
      title: 'Corona dorada con perlas celestes',
      instruction:
        'Dibujá la base curva de la corona, las cinco puntas con bolitas en los extremos y el rombo celeste en el centro del frente.',
      tip: 'Repetí una línea fina paralela en la base de la corona para darle grosor metálico.',
      action: 'normal'
    },
    {
      title: 'Túnica, cuello alto y charreteras',
      instruction:
        'Armá el cuello alto bordado, el cinturón crema con hebilla cuadrada, los botones unidos por cordones horizontales, la banda diagonal y ambas charreteras con flecos.',
      tip: 'Distribuyí los cordones del pecho bien parejos para que la chaqueta luzca regal.',
      action: 'normal'
    },
    {
      title: 'Brazo izquierdo sobre la banda',
      instruction:
        'Bocetá la manga izquierda doblada hacia el pecho con su puño crema bordado y la manito redondeada apoyada firmemente sobre la banda diagonal.',
      tip: 'Interrumpí los cordones del pecho justo detrás del brazo y la mano.',
      action: 'normal'
    },
    {
      title: 'Brazo derecho y mano en C',
      instruction:
        'Trazá la manga derecha descendiendo con su puño amplio bordado y la clásica mano Roblox en forma de C abierta al frente.',
      tip: 'Asegurate de que el puño crema mantenga la misma curva a ambos lados.',
      action: 'normal'
    },
    {
      title: 'Caída izquierda de la capa',
      instruction:
        'Definí el pliegue exterior ondulado de la capa del lado izquierdo, su borde dorado grueso y dos chispitas estelares suaves en el forro interior.',
      tip: 'Terminá el borde inferior en una curva ondulada como si hubiera una brisa liviana.',
      action: 'normal'
    },
    {
      title: 'Caída derecha de la capa estelar',
      instruction:
        'Completá el ala derecha más ancha mostrando el exterior violeta, el borde dorado doble y el forro interior salpicado con estrellas y puntitos.',
      tip: 'Dejá bastante espacio libre entre las estrellitas para que el forro no se sature.',
      action: 'normal'
    },
    {
      title: 'Pantalones crema ajustados',
      instruction:
        'Definí el tiro central, las costuras suaves y los quiebres horizontales de las rodillas en ambas piernas antes de entrar en las botas.',
      tip: 'Los pliegues mínimos destacan la prolijidad del uniforme real.',
      action: 'normal'
    },
    {
      title: 'Botas reales con borde dorado',
      instruction:
        'Cerrá la base con dos botas altas oscuras de vuelta en pico, filete fino arriba y suelas gruesas apoyadas dentro de la elipse del suelo.',
      tip: 'El pico frontal en la caña de cada bota le da enseguida aire de cuento de príncipes.',
      action: 'normal'
    },
    {
      title: 'Entintado del rostro noble',
      instruction:
        'Con microfibra negra pasá en limpio las mejillas, las cejas livianas, las pestañas superiores gruesas, los iris brillantes y la sonrisa serena.',
      tip: 'Dejá bien libres los reflejos blancos dentro de ambos ojos.',
      action: 'firme'
    },
    {
      title: 'Entintado de cabello y corona',
      instruction:
        'Remarcá las ondas plateadas del pelo, los mechones laterales, los picos curvos de la corona, las bolitas de las puntas y el diamante frontal.',
      tip: 'Trabajá despacio en la corona para mantener los cinco picos bien simétricos.',
      action: 'firme'
    },
    {
      title: 'Entintado de túnica, banda y hebilla',
      instruction:
        'Entintá el cuello alto, las charreteras con flecos, los cordones finos del pecho, el cinturón con hebilla y el faldón partido de la chaqueta.',
      tip: 'Usá poquísima presión en los bordados de los puños y el cuello para que luzcan delicados.',
      action: 'firme'
    },
    {
      title: 'Entintado de brazos y puños',
      instruction:
        'Definí en tinta ambas mangas reales, los puños crema anchos, la mano sobre el pecho y la mano derecha en forma de C.',
      tip: 'Cortá el borde de la capa donde el codo derecho se superpone por delante.',
      action: 'firme'
    },
    {
      title: 'Entintado de la capa y estrellas',
      instruction:
        'Pasá en limpio las dos alas onduladas de la capa y sus ribetes dorados dobles sin recargar con tinta los puntitos y estrellitas del forro.',
      tip: 'Dejar las estrellas del forro casi sin tinta permite que brillen blancas al pintar.',
      action: 'firme'
    },
    {
      title: 'Entintado de los pantalones crema',
      instruction:
        'Repasá los bordes firmes de ambas piernas, el pliegue suave de la entrepierna y las líneas horizontales de las rodillas.',
      tip: 'Un trazo continuo de la cintura a la bota deja el pantalón bien elegante.',
      action: 'firme'
    },
    {
      title: 'Entintado final de botas reales',
      instruction:
        'Entintá las cañas en pico de ambas botas, las suelas oscuras y el pequeño tacón lateral antes de limpiar el dibujo.',
      tip: 'Asegurate de que todo el contorno inferior quede cerrado antes de borrar.',
      action: 'firme'
    },
    {
      title: 'Borrado completo con goma',
      instruction:
        'Pasá la goma blanca suavemente sobre todo el dibujo eliminando las guías celestes y el grafito sobrante hasta dejar impecables los trazos en tinta.',
      tip: 'Sostené los bordes del papel firme para no doblar la esquina inferior de la capa.',
      action: 'goma'
    },
    {
      title: 'Piel durazno y ojos índigo violeta',
      instruction:
        'Pintá cara y cuello en durazno pastel, sumá rubor delicado y degradá los iris en violeta índigo brillante respetando las luces blancas.',
      tip: 'Ese tono violeta suave realza muchísimo el cabello plateado.',
      action: 'color'
    },
    {
      title: 'Cabello plata y corona dorada',
      instruction:
        'Sombreá el pelo blanco plata con lavanda grisáceo súper suave en los huecos y pintá la corona en dorado cálido con perlas y rombo celeste.',
      tip: 'Conservar gran parte del cabello en crema luminoso lo hace ver brillante y sedoso.',
      action: 'color'
    },
    {
      title: 'Túnica azul real, oro y manos',
      instruction:
        'Pintá la chaqueta en azul real suave, las charreteras, cordones y hebilla en dorado miel, la banda y puños en crema marfil y ambas manos en piel durazno.',
      tip: 'Dejá el pecho ligeramente más luminoso para resaltar los cordones dorados.',
      action: 'color'
    },
    {
      title: 'Capa violeta y forro estelar',
      instruction:
        'Coloreá el exterior de la capa en violeta polvoriento, el ribete en dorado suave y el forro interior en degradado celeste nocturno cuidando dejar blancas las estrellas.',
      tip: 'Degradar de azul arriba a celeste luminoso abajo crea un efecto mágico precioso.',
      action: 'color'
    },
    {
      title: 'Pantalones crema con sombreado',
      instruction:
        'Reservá el crema claro del papel en los pantalones y agregá sombras suaves en beige grisáceo debajo de la túnica, en la entrepierna y bajo las rodillas.',
      tip: 'Un sombreado sutil separa enseguida los pantalones del forro claro de la capa.',
      action: 'color'
    },
    {
      title: 'Botas azul noche y sombra base',
      instruction:
        'Pintá las botas en azul marino profundo con ribetes dorados y brillo suave en las punteras, y completá el óvalo del suelo con grafito horizontal difuminado.',
      tip: 'El brillo claro sobre el empeine deja las botas como recién lustradas.',
      action: 'color'
    }
  ],
  strokes: []
};
