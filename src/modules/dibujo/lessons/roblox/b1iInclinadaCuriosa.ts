import type { DrawingLesson } from '../../types';

const ROBLOX_MANNEQUIN_MATERIALS = [
  'Lápiz celeste o HB bien suave',
  'Lápiz 2B y goma blanca',
  'Microfibra o marcador negro fino',
  'Lápiz de grafito 4B y difumino'
];

const SLUG = 'maniqui-inclinada-y-curiosa';

/** Lección B1i: Inclinada y Curiosa (promovida desde B1-9 · 30 micro-pasos) */
export const B1I_LESSON: DrawingLesson = {
  id: 'roblox-maniqui-inclinada-y-curiosa',
  code: 'B1i',
  levelId: 'nivel-roblox-maniquies',
  order: 9,
  title: 'Inclinada y Curiosa',
  subtitle: 'Gesto pensativo con cabeza ladeada, mano izquierda en la mejilla y apoyo en la pierna derecha',
  emoji: '💫',
  category: 'roblox-maniquies',
  difficulty: 'Base',
  durationMinutes: 18,
  materials: ROBLOX_MANNEQUIN_MATERIALS,
  coverImage: `./images/dibujo/roblox/${SLUG}-paso-30.webp`,
  stepImages: Array.from({ length: 30 }, (_, i) => `./images/dibujo/roblox/${SLUG}-paso-${i + 1}.webp`),
  steps: [
    {
      title: 'Cabeza ladeada con curiosidad',
      instruction:
        'Trazá con lápiz celeste suave el bloque redondeado de la cabeza arriba del centro, inclinándolo claramente hacia la izquierda para lograr un gesto atento y tierno.',
      tip: 'Ladeando la cabeza unos grados conseguís toda la personalidad curiosa antes de sumar un solo rasgo.',
      action: 'suave'
    },
    {
      title: 'Cruz inclinada y eje de apoyo',
      instruction:
        'Dibujá la cruz facial siguiendo el ángulo inclinado de la cabeza y bajá un eje suave por el torso hasta la pierna derecha que carga casi todo el peso.',
      tip: 'Notá el contraste entre la cabeza que se inclina a la izquierda y el apoyo firme a la derecha.',
      action: 'suave'
    },
    {
      title: 'Cuello corto y torso femenino curvo',
      instruction:
        'Ubicá el cuello recto debajo de la cabeza ladeada y armá el torso reloj de arena con una pequeña curva suave en el pecho y cadera ancha inferior.',
      tip: 'Mantené los hombros apenas nivelados para que el ladeo de la cabeza destaque todavía más.',
      action: 'suave'
    },
    {
      title: 'Brazo izquierdo doblado hacia la mejilla',
      instruction:
        'Sacá el brazo izquierdo desde el hombro hacia abajo y afuera hasta el codo y doblá el antebrazo hacia arriba para que la pinza en C se acerque a la mejilla.',
      tip: 'Apoyar la mano junto al mentón o mejilla transmite enseguida duda o curiosidad dulce.',
      action: 'suave'
    },
    {
      title: 'Brazo derecho abierto y caderas',
      instruction:
        'Extendé el brazo derecho hacia afuera y abajo con su pinza C relajada, y marcá los dos bloques de muslo: el izquierdo abierto en diagonal y el derecho vertical.',
      tip: 'El brazo derecho relajado equilibra visualmente el gesto recogido de la mano en la mejilla.',
      action: 'suave'
    },
    {
      title: 'Pantorrillas con tobillos biselados y piso',
      instruction:
        'Prolongá ambos bloques hasta el piso dibujando una banda biselada en cada tobillo, apoyando el pie izquierdo algo atrás y el derecho adelante sobre el óvalo de sombra.',
      tip: 'Ese pequeño borde escalonado en el tobillo agrega un detalle técnico encantador.',
      action: 'suave'
    },
    {
      title: 'Contorno mullido de la cabeza inclinada',
      instruction:
        'Con lápiz 2B redondeá la cabeza conservando la inclinación hacia la izquierda y reservando el pequeño espacio inferior izquierdo donde asomará la pinza en C.',
      tip: 'Conviene trazar el contorno completo primero aunque luego la mano tape una parte pequeña.',
      action: 'normal'
    },
    {
      title: 'Cuello cilíndrico y ejes suaves',
      instruction:
        'Definí los dos costados rectos del cuello debajo del mentón y dejá dibujada con rayitas finas la cruz punteada inclinada del rostro.',
      tip: 'Cuando agregues ojos a este maniquí, acordate de alinearlos a esa misma diagonal.',
      action: 'normal'
    },
    {
      title: 'Hombros y parte alta del pecho',
      instruction:
        'Contorneá la línea suave de los hombros, el volumen redondeado del busto y las dos entradas curvas donde nacen los brazos en el torso.',
      tip: 'La parte superior del brazo izquierdo se acerca apenas al borde del pecho.',
      action: 'normal'
    },
    {
      title: 'Cintura angosta y base pélvica',
      instruction:
        'Afiná el talle cerca de la mitad del tronco, sumá la guía punteada curva de la cintura y cerrá la cadera en punta curva entre los dos muslos.',
      tip: 'Mantené equilibrado el ancho de la cadera respecto a los hombros para lograr buena proporción.',
      action: 'normal'
    },
    {
      title: 'Brazo izquierdo flexionado en ángulo cerrado',
      instruction:
        'Dibujá el segmento superior del brazo izquierdo bajando pegado al costado, la curva cerrada del codo abajo y el antebrazo subiendo hacia el borde del mentón.',
      tip: 'Redondear bien la vuelta externa del codo evita que el brazo doblado se vea rígido.',
      action: 'normal'
    },
    {
      title: 'Mano izquierda rozando la mejilla',
      instruction:
        'Agregá la muñeca corta y trazá la pinza en C apoyada suavemente frente a la esquina inferior izquierda de la cabeza, con su abertura mirando hacia arriba y adentro.',
      tip: 'Esta superposición de la mano sobre el borde facial crea una gran sensación de cercanía.',
      action: 'normal'
    },
    {
      title: 'Brazo y mano derecha relajados',
      instruction:
        'Contorneá el brazo derecho saliendo en diagonal con su división media en el codo, el tubito de la muñeca y la pinza en C abierta al costado de la cadera.',
      tip: 'Dejá que esta pinza gire ligeramente hacia afuera como acompañando la pregunta silenciosa.',
      action: 'normal'
    },
    {
      title: 'Muslos en contrapposto suave',
      instruction:
        'Trazá el muslo izquierdo saliendo en diagonal con su borde superior redondeado bien ancho y el muslo derecho bajando vertical con su cara lateral derecha a la vista.',
      tip: 'El contraste entre una pierna inclinada y la otra recta siempre produce poses elegantes.',
      action: 'normal'
    },
    {
      title: 'Rodillas y bloques de pantorrillas',
      instruction:
        'Marcá los cortes escalonados de ambas rodillas respetando la inclinación de cada pierna y bajá los bloques inferiores dejando lugar abajo para el reborde del tobillo.',
      tip: 'Verificá que ambas rodillas mantengan un grosor parejo en la vista frontal.',
      action: 'normal'
    },
    {
      title: 'Bandas de tobillo, pies y sombra',
      instruction:
        'Sumá el pequeño reborde escalonado sobre ambos pies como un puño de bota suave, cerrá las bases rectas apoyadas y trazá el óvalo horizontal de la sombra.',
      tip: 'Notá cómo la base derecha baja apenas más que la izquierda para acentuar la perspectiva.',
      action: 'normal'
    },
    {
      title: 'Entintado de la cabeza dejando lugar a la mano',
      instruction:
        'Con microfibra negra repasá la cabeza empezando desde la derecha y deteniéndote con cuidado donde la pinza en C se apoya sobre la mejilla izquierda.',
      tip: 'Frenar justo en el contorno de la mano evita tachones molestos y mantiene la superposición limpia.',
      action: 'firme'
    },
    {
      title: 'Entintado de cuello y torso',
      instruction:
        'Definí el cuello, los hombros, el busto, la cintura fina y la curva inferior sobre las caderas con línea fluida y sin interrupciones.',
      tip: 'No entintes las líneas punteadas del interior para que conserven su sutileza de boceto.',
      action: 'firme'
    },
    {
      title: 'Entintado del brazo y pinza curiosa',
      instruction:
        'Pasá en limpio el brazo izquierdo doblado, su codo redondeado, la muñeca y toda la curva de la pinza en C apoyada delante del borde del rostro.',
      tip: 'Un contorno firme en la mano la trae al primer plano como punto focal de la pose.',
      action: 'firme'
    },
    {
      title: 'Entintado del brazo y mano derecha',
      instruction:
        'Repasá el brazo derecho inclinado hacia afuera, el anillo del codo, la muñeca y la pinza en C inferior cuidando la abertura uniforme de sus dedos.',
      tip: 'Mantené una presión relajada para evitar engrosar demasiado la parte interna.',
      action: 'firme'
    },
    {
      title: 'Entintado de los muslos y la entrepierna',
      instruction:
        'Entintá el arco redondeado del muslo izquierdo, el borde del derecho y la línea firme del centro donde ambos prismas se encuentran.',
      tip: 'Una línea vertical bien segura en el medio afirma la postura de todo el cuerpo.',
      action: 'firme'
    },
    {
      title: 'Entintado de rodillas y pantorrillas',
      instruction:
        'Definí las bisagras escalonadas de las rodillas, los costados inclinados de la pierna izquierda y las líneas verticales firmes de la derecha.',
      tip: 'Mantené las aristas laterales bien paralelas a la cara frontal de cada bloque.',
      action: 'firme'
    },
    {
      title: 'Entintado de tobillos biselados y pies',
      instruction:
        'Pasá a tinta el reborde chiquito de ambos tobillos y las bases planas de los pies apoyados firme en el suelo antes de dejar secar la tinta.',
      tip: 'Ese pequeño bisel cerca del piso termina de dar un aire pulido de figura coleccionable.',
      action: 'firme'
    },
    {
      title: 'Borrado de líneas celestes',
      instruction:
        'Con la goma blanca eliminá delicadamente todos los trazos celestes y grafito sobrante hasta dejar la tinta negra pura y las rayitas punteadas finas.',
      tip: 'Al pasar por la zona de la mano y la mejilla sostené firme la hoja para no doblarla.',
      action: 'goma'
    },
    {
      title: 'Sombra en la cabeza y bajo la mano',
      instruction:
        'Sombreá suavemente la izquierda y base de la cabeza dejando luz arriba a la derecha, y agregá una sombra chiquita justo donde la pinza roza la mejilla.',
      tip: 'Esa sombrita de contacto debajo de la mano da realismo inmediato a la pose pensativa.',
      action: 'color'
    },
    {
      title: 'Sombra bajo el mentón y en el pecho',
      instruction:
        'Oscurecé la parte alta del cuello, aplicá un degradé sutil bajo el pecho y reforzá levemente los flancos de la cintura para sugerir volumen cilíndrico.',
      tip: 'Dejá la zona central del torso iluminada para que la mirada vaya hacia arriba al gesto.',
      action: 'color'
    },
    {
      title: 'Volumen tubular en ambos brazos',
      instruction:
        'Sombreá la cara interior del brazo doblado, el pliegue del codo izquierdo, la zona baja del brazo derecho y el hueco interno de ambas pinzas en C.',
      tip: 'Conservá un filo luminoso en la cara externa del antebrazo elevado.',
      action: 'color'
    },
    {
      title: 'Tonos suaves en los dos muslos',
      instruction:
        'Rellená con trama diagonal clara el flanco del muslo izquierdo inclinado y sombreá suavemente la cara lateral derecha del muslo vertical, marcando el encuentro.',
      tip: 'Aplicar grafito más parejo en la cara lateral resalta enseguida la geometría 3D.',
      action: 'color'
    },
    {
      title: 'Pantorrillas, tobillos y sombreado bajo',
      instruction:
        'Acentuá el escalón de ambas rodillas, cubrí suavemente el frente de las pantorrillas y oscurecé ligeramente el pequeño pliegue arriba de cada tobillo biselado.',
      tip: 'Dejá brillar la parte superior del empeine en ambos pies para cerrar el volumen.',
      action: 'color'
    },
    {
      title: 'Sombra proyectada y pulido final',
      instruction:
        'Rellená el óvalo del piso intensificando el tono justo debajo de los dos pies y difuminándolo hacia los extremos, revisando bordes limpios.',
      tip: 'Probá usar esta pose curiosa para avatares que descubren un secreto o piensan un plan.',
      action: 'color'
    }
  ],
  strokes: []
};
