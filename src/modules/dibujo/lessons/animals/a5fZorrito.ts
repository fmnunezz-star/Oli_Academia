import type { DrawingLesson } from '../../types';

const ANIME_MATERIALS = [
  'Lápiz celeste o HB suave',
  'Lápiz 2B y goma blanca',
  'Microfibra o marcador negro fino',
  'Lápices o marcadores de colores'
];

const SLUG = 'zorrito-bufanda';

/** Lección A5f: Zorrito con Bufanda (promovida desde A5-1 · 30 micro-pasos) */
export const A5F_LESSON: DrawingLesson = {
  id: 'anime-zorrito-bufanda',
  code: 'A5f',
  levelId: 'nivel-anime-animales',
  order: 21,
  title: 'Zorrito con Bufanda',
  subtitle: 'Zorrito sentado súper tierno con cola esponjosa, ojos brillosos y bufanda tejida celeste',
  emoji: '🦊',
  category: 'anime-animales',
  difficulty: 'Base',
  durationMinutes: 20,
  materials: ANIME_MATERIALS,
  coverImage: `./images/dibujo/anime/${SLUG}-paso-30.webp`,
  stepImages: Array.from({ length: 30 }, (_, i) => `./images/dibujo/anime/${SLUG}-paso-${i + 1}.webp`),
  steps: [
    {
      title: 'Óvalo base de la cabeza',
      instruction:
        'Con lápiz celeste suave trazá un óvalo ancho apenas inclinado hacia la derecha para encajar la cabeza del zorrito.',
      tip: 'Sin apretar el lápiz: esa leve inclinación ya le da un aire dulce y curioso desde el principio.',
      action: 'suave'
    },
    {
      title: 'Eje vertical y línea de ojos',
      instruction:
        'Dibujá el eje vertical siguiendo la inclinación de la cabeza hasta la base del cuerpo y sumá una línea horizontal curva para los ojos.',
      tip: 'Usar el eje largo te ayuda a que la cabeza y el cuerpo queden bien equilibrados al sentarse.',
      action: 'suave'
    },
    {
      title: 'Óvalos de ojos y orejas triangulares',
      instruction:
        'Apoyá dos círculos suaves sobre la línea horizontal para los ojos y levantá arriba dos grandes triángulos curvos para las orejas de zorro.',
      tip: 'Hacé las orejas bien altas y abiertas: son la firma más linda de un zorrito kawaii.',
      action: 'suave'
    },
    {
      title: 'Óvalo del cuerpo sentado',
      instruction:
        'Debajo de la cabeza trazá un óvalo con forma de huevo un poquito inclinado para ubicar el pecho, la panza y la cadera sentada.',
      tip: 'Fijate que el cuerpo sea apenas más angosto que la cabeza para lograr esa proporción anime tan tierna.',
      action: 'suave'
    },
    {
      title: 'Bufanda en el cuello y cola esponjosa',
      instruction:
        'Envolvé el cuello con el contorno simple de la bufanda y su caída derecha, y dibujá al costado el rizo amplio de la cola con una marquita curva para la punta.',
      tip: 'Trazá la cola con una curva fluida hacia arriba, como si fuera una llamita gigante y mullida.',
      action: 'suave'
    },
    {
      title: 'Patitas, hocico y base del piso',
      instruction:
        'Bajá las guías rectas de las dos patitas delanteras, marcá los óvalos de las cuatro patitas, la cadera, la nariz y un óvalo finito para el piso.',
      tip: '¡Genial, Oli! Ya tenés el mapa celeste completo listo para pasar al boceto a lápiz.',
      action: 'suave'
    },
    {
      title: 'Ojos grandes con brillos',
      instruction:
        'Con lápiz grafito bocetá los dos ojos redondos estilo anime con pestañas gruesas arriba, iris oscuros y estrellitas blancas de brillo adentro.',
      tip: 'Respetá los huecos blancos dentro del iris: son los que hacen que la mirada brille de verdad.',
      action: 'normal'
    },
    {
      title: 'Cejitas, nariz, sonrisa y rubor',
      instruction:
        'Sumá dos cejitas cortas y curvas, las rayitas suaves sobre el hocico, la naricita ovalada, la boca abierta con lengüita y las líneas de rubor en ambas mejillas.',
      tip: 'Dibujá las rayitas de rubor bien juntitas y paralelas para que se vean delicadas.',
      action: 'normal'
    },
    {
      title: 'Orejas grandes con pelitos internos',
      instruction:
        'Delineá el contorno redondeado de ambas orejas grandes y agregá adentro los mechoncitos en zig-zag del pelaje mullido.',
      tip: 'Alterná piquitos grandes y chicos adentro de cada oreja para que parezcan súper suaves.',
      action: 'normal'
    },
    {
      title: 'Contorno esponjoso de la carita',
      instruction:
        'Completá la cabeza con los mechoncitos de la frente, las mejillas con puntitas suaves a los costados, el mentón y dos líneas cortas que separan el pelaje claro.',
      tip: 'Sacá las puntitas de las mejillas hacia afuera acompañando la curva del óvalo guía.',
      action: 'normal'
    },
    {
      title: 'Vuelta de la bufanda en el cuello',
      instruction:
        'Bocetá la parte de la bufanda que abraza el cuello con pliegues suaves y dibujá la textura tejida con pequeñas "V" repetidas.',
      tip: 'Curvá las hileras del tejido siguiendo el movimiento del cuello para que se sienta abrigadita.',
      action: 'normal'
    },
    {
      title: 'Caídas y flecos de la bufanda',
      instruction:
        'Agregá los dos extremos de la bufanda cayendo al frente con sus columnas de puntos tejidos y terminá abajo con los flequitos ordenados.',
      tip: 'Hacé el extremo de adelante apenitas más largo y curvo para que se note el volumen.',
      action: 'normal'
    },
    {
      title: 'Mechoncitos del pecho',
      instruction:
        'Debajo de la bufanda trazá el mechón mullido del pecho con puntas hacia abajo y los pelitos suaves del hombro izquierdo.',
      tip: 'Dejá que el pecho caiga apenas entre las dos patitas delanteras para darle aspecto esponjoso.',
      action: 'normal'
    },
    {
      title: 'Patitas delanteras con deditos',
      instruction:
        'Dibujá las dos patas delanteras derechitas bajando desde el pecho hasta apoyar sobre la línea del piso, cerrando cada pie con tres deditos curvos.',
      tip: 'Fijate que la patita de la derecha se apoye apenas un milímetro más abajo para respetar el ángulo.',
      action: 'normal'
    },
    {
      title: 'Patas traseras y cadera redonda',
      instruction:
        'Bocetá la patita trasera izquierda que asoma atrás, el costado del lomo debajo de la bufanda y la cadera derecha bien redondita con su pata apoyada.',
      tip: 'Una curva amplia en la cadera hace que el zorrito se vea cómodamente sentado.',
      action: 'normal'
    },
    {
      title: 'Cola esponjosa con punta en zig-zag',
      instruction:
        'Terminá el boceto trazando la gran cola esponjosa con mechones curvos hacia afuera y dibujá el borde en zig-zag que divide la punta blanca.',
      tip: '¡Espectacular! Tu zorrito en grafito ya está completo y listo para el entintado.',
      action: 'normal'
    },
    {
      title: 'Entintado de los ojos',
      instruction:
        'Con microfibra negra repasá con pulso firme ambos ojos grandes, dejando intactos los brillitos de estrellita y la parte clara del iris.',
      tip: 'Apoyá bien el costado de la mano sobre el papel para lograr pestañas suaves y parejas.',
      action: 'firme'
    },
    {
      title: 'Cejitas, nariz, boquita y rubor en tinta',
      instruction:
        'Pasá a tinta las cejitas finas, las rayitas del hocico, la naricita oscura, la sonrisa abierta con su lengüita y los trazos de rubor.',
      tip: 'Para las rayitas del rubor levantá la punta bien rápido así quedan livianas.',
      action: 'firme'
    },
    {
      title: 'Orejas y silueta de la cabeza en tinta',
      instruction:
        'Entintá en trazos continuos las orejas con sus mechones internos, los pelitos de la frente y el contorno esponjoso de las mejillas y la carita.',
      tip: 'Girar apenitas la hoja te facilita mucho hacer las curvas largas de las orejas.',
      action: 'firme'
    },
    {
      title: 'Bufanda tejida y flecos en tinta',
      instruction:
        'Delineá toda la bufanda: primero los bordes de la vuelta y las caídas, y después el patrón tejido en "V" junto con cada flequito.',
      tip: 'Mantené las líneas del tejido un poquito más livianas que el borde exterior para que no se empaste.',
      action: 'firme'
    },
    {
      title: 'Pecho mullido y patitas delanteras',
      instruction:
        'Repasá con tinta firme los mechoncitos del pecho esponjoso y bajá por las dos patitas delanteras marcando con cuidado cada dedito.',
      tip: 'No cierres del todo los mechones internos del pecho: así el pelaje respira y se ve natural.',
      action: 'firme'
    },
    {
      title: 'Cadera y patitas traseras en tinta',
      instruction:
        'Entintá la patita trasera que asoma a la izquierda, la curva redonda de la cadera derecha y su pie apoyado.',
      tip: 'Fijate que los bordes de las patas sigan firmes sobre el mismo plano del piso.',
      action: 'firme'
    },
    {
      title: 'Cola esponjosa en tinta firme',
      instruction:
        'Cerrá el entintado repasando la curva gigante de la cola, los pelitos salientes del costado y la línea en zig-zag de la punta clara.',
      tip: '¡Último trazo de tinta! Esperá unos segundos a que seque bien antes de borrar.',
      action: 'firme'
    },
    {
      title: 'Limpieza de guías celestes',
      instruction:
        'Pasá suavemente la goma blanca por todo el dibujo hasta quitar las líneas celestes y los restos de grafito, dejando solo la tinta limpia sobre el papel crema.',
      tip: 'Sostené la hoja con la otra mano para que no se arrugue mientras borrás cerca de los flecos.',
      action: 'goma'
    },
    {
      title: 'Ojos ámbar, nariz y lengüita',
      instruction:
        'Pintá los iris combinando marrón oscuro arriba y ámbar doradito abajo alrededor de los brillos blancos, rellená la nariz en marrón cacao y dale rosa suave a la lengüita.',
      tip: 'Dejar la parte baja del ojo más luminosa genera ese efecto brillante clásico del anime.',
      action: 'color'
    },
    {
      title: 'Zonas crema y rubor suave',
      instruction:
        'Rellená con crema cálido el hocico, la parte baja de las mejillas, el pecho mullido, los mechones internos de las orejas y la punta de la cola, y difuminá un rubor durazno en las mejillas.',
      tip: 'Pintá muy suavecito en las zonas crema para que después contrasten súper lindo con el naranja.',
      action: 'color'
    },
    {
      title: 'Base naranja plana del pelaje',
      instruction:
        'Aplicá una primera capa pareja de naranja durazno suave sobre la frente, el contorno de las orejas, las patitas, la cadera y la base de la cola.',
      tip: 'Dejá la bufanda sin pintar por ahora para que los colores cálidos no se mezclen con el celeste.',
      action: 'color'
    },
    {
      title: 'Sombras del pelaje y puntas oscuras',
      instruction:
        'Sumá volumen oscureciendo las puntas de las orejas en marrón tostado, el interior con durazno rosado, la parte baja de las patitas, la cadera y los bordes internos de la cola.',
      tip: 'Pensá en una luz suave que viene desde arriba: lo que queda debajo de la bufanda y los deditos va más oscuro.',
      action: 'color'
    },
    {
      title: 'Bufanda celeste tejida',
      instruction:
        'Pintá toda la bufanda en celeste invierno suave, marcando sombritas gris-azuladas en los pliegues, debajo del mentón y entre los flequitos del tejido.',
      tip: 'El celeste frío hace resaltar muchísimo el naranja cálido del pelaje del zorrito.',
      action: 'color'
    },
    {
      title: 'Sombra del piso y toque final',
      instruction:
        'Agregá un óvalo bien suave de beige claro debajo de las patitas y la cola para apoyar al personaje en el piso. ¡Tu zorrito con bufanda quedó listo!',
      tip: '¡Brillante, Oli! Firmá tu dibujo en una esquinita si te animás y guardalo en tu carpeta de obras.',
      action: 'color'
    }
  ],
  strokes: []
};
