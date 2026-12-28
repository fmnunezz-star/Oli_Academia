import type { DrawingLesson } from '../../types';

const ROBLOX_PET_MATERIALS = [
  'Lápiz celeste o HB suave',
  'Lápiz 2B y goma blanca',
  'Microfibra o marcador negro fino',
  'Lápices o marcadores de colores'
];

const SLUG = 'mascota-unicornio-bebe-arcoiris';

/** Lección B8d: Unicornio Bebé Arcoíris (30 micro-pasos) */
export const B8D_LESSON: DrawingLesson = {
  id: 'roblox-mascota-unicornio-bebe-arcoiris',
  code: 'B8d',
  levelId: 'nivel-roblox-mascotas',
  order: 73,
  title: 'Unicornio Bebé Arcoíris',
  subtitle: 'Unicornio chibi sentado con cuerno espiral dorado, crin y cola arcoíris y dije de estrella',
  emoji: '🦄',
  category: 'roblox-mascotas',
  difficulty: 'Intermedio',
  durationMinutes: 24,
  materials: ROBLOX_PET_MATERIALS,
  coverImage: `./images/dibujo/roblox/${SLUG}-paso-30.webp`,
  stepImages: Array.from({ length: 30 }, (_, i) => `./images/dibujo/roblox/${SLUG}-paso-${i + 1}.webp`),
  steps: [
    {
      title: 'Óvalo amplio de la cabeza',
      instruction:
        'Con lápiz celeste trazá un óvalo ancho y tierno algo desplazado hacia la izquierda del centro para dejar lugar a la crin y a la cola arcoíris.',
      tip: 'Incliná apenas la figura hacia adelante para lograr la postura de potrillo curioso.',
      action: 'suave'
    },
    {
      title: 'Ejes faciales y círculos de ojos',
      instruction:
        'Bajá una curva vertical algo a la izquierda del centro, trazá la horizontal ocular y marcá dos círculos amplios para los ojos bien separados.',
      tip: 'La parte baja del óvalo se reserva para el hocico chiquito y sonriente.',
      action: 'suave'
    },
    {
      title: 'Cono del cuerno y orejitas',
      instruction:
        'Colocá un triángulo largo y angosto en lo alto de la frente para el cuerno y flanquealo con dos orejas ovaladas puntiagudas.',
      tip: 'Incliná ligeramente el cuerno hacia atrás para acompañar el giro 3/4 de la cabeza.',
      action: 'suave'
    },
    {
      title: 'Masas de la crin y collar estrella',
      instruction:
        'Envolvé el borde izquierdo del flequillo con un óvalo curvo, trazá la cascada de la crin cayendo por detrás de la nuca y anotá el collar con un círculo para la estrella.',
      tip: 'Simplificar la crin en dos grandes ondas ahora te facilita separar los colores después.',
      action: 'suave'
    },
    {
      title: 'Torso sentado y cuatro patitas',
      instruction:
        'Armá debajo del collar un cuerpo redondeado compacto, dos cápsulas rectas para las patas delanteras y dos óvalos abiertos hacia los lados para las patitas traseras sentadas.',
      tip: 'Mostrar las plantas lavanda hacia adelante le da el toque bebé irresistible.',
      action: 'suave'
    },
    {
      title: 'Volumen de la cola y sombra',
      instruction:
        'Dibujá a la derecha una curva amplia en forma de S para la cola arcoíris y encerrá el apoyo completo con una elipse suave en el piso.',
      tip: 'Cuidá que la curva final de la cola suba con gracia sin tocar el borde derecho.',
      action: 'suave'
    },
    {
      title: 'Ojos celestes con estrellitas',
      instruction:
        'Con grafito suave delineá los ojos grandes, agregá el párpado superior más grueso con pestañitas hacia afuera y dejá el espacio interior para los destellos.',
      tip: 'Unas cejas cortitas y muy finas arriba realzan la dulzura del unicornio bebé.',
      action: 'normal'
    },
    {
      title: 'Hocico suave, sonrisa y mentón',
      instruction:
        'Trazá la curvita mínima del orificio nasal, la sonrisa tranquila y la curva redondeada inferior del hocico y el mentón justo por encima del collar.',
      tip: 'Mantené las líneas del hocico bien livianas para que siga viéndose redondito y suave.',
      action: 'normal'
    },
    {
      title: 'Contorno redondeado de las mejillas',
      instruction:
        'Repasá la curva blanda del hocico frontal y la mejilla derecha uniendo ambos lados en el mentón justo sobre el collar.',
      tip: 'Redondeá suavemente el frente del cachete izquierdo para insinuar la forma del hociquito.',
      action: 'normal'
    },
    {
      title: 'Cuerno espiral con giros dorados',
      instruction:
        'Perfilá los lados rectos del cuerno con punta redondeada y trazá cuatro curvas diagonales paralelas para formar la clásica espiral mágica.',
      tip: 'Hacé cada banda un poquito más angosta a medida que te acercás a la punta.',
      action: 'normal'
    },
    {
      title: 'Orejitas suaves y parte interna',
      instruction:
        'Definí las dos orejas tipo hoja con punta delicada, marcando el interior cóncavo y apenas una línea suave de pelito en la base de cada una.',
      tip: 'Recordá que la oreja izquierda queda parcialmente escondida detrás del flequillo.',
      action: 'normal'
    },
    {
      title: 'Flequillo ondulado en franjas',
      instruction:
        'Construí el mechón rebelde que curva hacia la izquierda sobre la frente y dividilo con tres o cuatro líneas fluidas en secciones paralelas para los colores pastel.',
      tip: 'Llevá todas las curvas hacia una punta levantada para que el flequillo parezca liviano.',
      action: 'normal'
    },
    {
      title: 'Cascada de la crin al costado',
      instruction:
        'Bocetá los mechones largos que caen detrás de la oreja derecha hasta el lomo, abriendo dos puntitas curvadas hacia afuera y marcando sus franjas internas.',
      tip: 'Alterná ondas amplias y mechas chiquitas sueltas para evitar un bloque rígido.',
      action: 'normal'
    },
    {
      title: 'Collar rosado y dije de estrella',
      instruction:
        'Trazá la cinta del collar alrededor del cuello, el arito pequeño al frente y una estrella de cinco puntas gorditas y redondeadas descansando sobre el pecho.',
      tip: 'Suavizar las puntas de la estrella armoniza perfecto con la estética pastel.',
      action: 'normal'
    },
    {
      title: 'Cuerpo, patas y casquitos sentados',
      instruction:
        'Definí las patas frontales apoyadas firmes, la división curva de la panza y los cuatro casquitos ovalados con su franja horizontal bien marcada.',
      tip: 'Orientá las suelas de las patas traseras ligeramente hacia el frente para acentuar la pose sentada.',
      action: 'normal'
    },
    {
      title: 'Cola ondulada con franjas arcoíris',
      instruction:
        'Dibujá la cola tupida brotando del lomo con forma de S, rematala en punta curvada hacia arriba y trazá las líneas curvas internas para los tonos pastel.',
      tip: 'Seguí siempre el flujo paralelo de la cola al dividir las franjas de color.',
      action: 'normal'
    },
    {
      title: 'Entintado de ojos, nariz y sonrisa',
      instruction:
        'Con microfibra negra pasá en limpio las pestañas, el borde oscuro de los ojos dejando intactas las estrellitas interiores, las cejas cortas, la nariz y la sonrisa.',
      tip: 'Hacé más finito el trazo del labio y del orificio nasal para suavizar el rostro.',
      action: 'firme'
    },
    {
      title: 'Entintado del contorno facial',
      instruction:
        'Entintá el perfil blando de las mejillas y el hocico desde el borde del flequillo hasta llegar a la parte superior del collar.',
      tip: 'Llevá la línea en un solo movimiento largo para evitar marquitas o escalones.',
      action: 'firme'
    },
    {
      title: 'Entintado de cuerno y orejas',
      instruction:
        'Delineá la silueta y los giros en espiral del cuerno dorado junto con ambas orejas y sus pliegues rosados interiores.',
      tip: 'Usá presión delicada en las líneas internas del cuerno para que se integren bien al colorear.',
      action: 'firme'
    },
    {
      title: 'Entintado de flequillo y crin lateral',
      instruction:
        'Repasá con tinta pareja el contorno externo de todo el cabello y dejá bien finitas las curvas paralelas que separan los mechones arcoíris.',
      tip: 'Levantá la punta de la microfibra en el extremo de cada rizo para afilarlo.',
      action: 'firme'
    },
    {
      title: 'Entintado del collar y estrella',
      instruction:
        'Pasá en limpio la tira del collar, la pequeña argolla metálica y el contorno regordete de la estrella de cinco puntas en el pecho.',
      tip: 'Cuidá que las líneas del cuello frenen exactamente en el borde del collar.',
      action: 'firme'
    },
    {
      title: 'Entintado de cuerpo y casquitos',
      instruction:
        'Entintá las cuatro patitas, el vientre curvo y las divisiones de los casquitos lavanda mostrando las suelas ovaladas en las patas traseras.',
      tip: 'Engrosá apenas la línea inferior de apoyo para dar sensación de peso.',
      action: 'firme'
    },
    {
      title: 'Entintado de la cola arcoíris',
      instruction:
        'Remarcá el perímetro ondeante de la cola y usá trazos muy finos en las divisiones internas para preparar los tonos pastel.',
      tip: 'Respetá la punta levantada bien fluida sin hacer ángulos duros.',
      action: 'firme'
    },
    {
      title: 'Borrado total de las guías',
      instruction:
        'Con la tinta completamente seca, limpiá toda la hoja con la goma blanca hasta eliminar cada línea celeste y cualquier resto de lápiz.',
      tip: 'Borrá despacito entre los mechones de la crin para mantener el papel liso.',
      action: 'goma'
    },
    {
      title: 'Cuerno espiral dorado pastel',
      instruction:
        'Pintá el cuerno con amarillo manteca dorado dejando un lado ligeramente más iluminado y aplicando sombra ocre suave debajo de cada curva en espiral.',
      tip: 'Ese juego luz-sombra convierte una forma plana en un cuerno con relieve.',
      action: 'color'
    },
    {
      title: 'Crin arcoíris y orejas rosadas',
      instruction:
        'Coloreá las franjas del flequillo y la crin lateral en rosa pastel, durazno, amarillo claro, menta, celeste y lavanda, sumando rosa bebé dentro de las orejas.',
      tip: 'Mezclá apenitas cada banda con la vecina para lograr un acabado suave de cuento.',
      action: 'color'
    },
    {
      title: 'Ojos celestes y rubor en mejillas',
      instruction:
        'Rellená los iris en celeste grisáceo degradado cuidando las chispas blancas y difuminá rubor rosa pastel en las dos mejillas y apenas sobre el hociquito.',
      tip: 'Dejá la base inferior de cada iris un poco más clara para que refleje luz.',
      action: 'color'
    },
    {
      title: 'Collar rosado y estrella amarilla',
      instruction:
        'Pintá la cinta del collar en rosa pastel suave con sombreado bajo la mejilla y rellená el dije de estrella en amarillo cálido con borde sombreado.',
      tip: 'Resaltá el centro de la estrella dejando apenas menos presión con el lápiz.',
      action: 'color'
    },
    {
      title: 'Cuerpo crema y casquitos lavanda',
      instruction:
        'Conservá el blanco crema para el pelaje aplicando sombras gris frío bajo el mentón y el pecho, y pintá los cuatro casquitos en lavanda pastel.',
      tip: 'Oscurecé apenas la suela ovalada trasera para separarla del frente de la pata.',
      action: 'color'
    },
    {
      title: 'Cola arcoíris y sombra en el piso',
      instruction:
        'Repetí las franjas rosa, amarilla, menta, celeste y lavanda a lo largo de la cola y completá con la elipse gris suave bajo el unicornio.',
      tip: 'Revisá que las puntas de la crin y la cola combinen con la misma intensidad pastel.',
      action: 'color'
    }
  ],
  strokes: []
};
