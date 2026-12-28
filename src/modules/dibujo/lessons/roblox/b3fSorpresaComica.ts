import type { DrawingLesson } from '../../types';

const ROBLOX_FACE_MATERIALS = [
  'Lápiz celeste o HB suave',
  'Lápiz 2B y goma blanca',
  'Microfibra o marcador negro fino',
  'Lápices o marcadores de colores'
];

const SLUG = 'cara-sorpresa-comica';

/** Lección B3f: Sorpresa Cómica (promovida desde B3-6 · 30 micro-pasos) */
export const B3F_LESSON: DrawingLesson = {
  id: 'roblox-cara-sorpresa-comica',
  code: 'B3f',
  levelId: 'nivel-roblox-caras',
  order: 26,
  title: 'Sorpresa Cómica',
  subtitle: 'Cabeza compacta en 3/4 con ojos turquesa bien abiertos, cejas altísimas y boca en O',
  emoji: '😮',
  category: 'roblox-caras',
  difficulty: 'Base',
  durationMinutes: 16,
  materials: ROBLOX_FACE_MATERIALS,
  coverImage: `./images/dibujo/roblox/${SLUG}-paso-30.webp`,
  stepImages: Array.from({ length: 30 }, (_, i) => `./images/dibujo/roblox/${SLUG}-paso-${i + 1}.webp`),
  steps: [
    {
      title: 'Cilindro compacto en 3/4',
      instruction:
        'Con lápiz celeste liviano dibujá un cilindro Roblox apenas más chiquito y redondito, reservando la pared curva derecha en perspectiva.',
      tip: 'Al redondear bien las esquinas superiores la carita se siente inocente y cómica.',
      action: 'suave'
    },
    {
      title: 'Eje corrido y línea de mirada',
      instruction:
        'Trazá el eje vertical punteado desplazado un poquito hacia la izquierda y una horizontal suave casi al medio para centrar los ojos abiertos.',
      tip: 'Desplazar la cruz deja lucir el costado sombreado que da volumen al cilindro.',
      action: 'suave'
    },
    {
      title: 'Reflejo superior y pared derecha',
      instruction:
        'Marcá arriba a la izquierda un óvalo punteado para la luz brillante de la cabeza lisa y una línea curva sutil indicando el giro derecho.',
      tip: 'Esta cabecita no lleva tapa marcada: pensala como una pieza bien lisa y brillante.',
      action: 'suave'
    },
    {
      title: 'Dos óvalos altos para los ojos',
      instruction:
        'Dibujá dos óvalos bien abiertos sobre la línea horizontal, dejando un poco más de blanco alrededor que en otras expresiones.',
      tip: 'Ver más parte blanca alrededor del iris dispara al instante la cara de sorpresa.',
      action: 'suave'
    },
    {
      title: 'Cejas altísimas en arco',
      instruction:
        'Subí bien arriba dos arcos curvos y despegados de los ojos para ubicar las cejas levantadas con gesto de "¡no lo puedo creer!".',
      tip: 'Cuanto mayor sea la distancia entre cejas y ojos, más divertida resulta la sorpresa.',
      action: 'suave'
    },
    {
      title: 'Óvalo vertical de boca en O',
      instruction:
        'Completá el mapa celeste con un pequeño óvalo vertical parado sobre el eje para la boca en "O" y dos óvalos punteados altos de rubor.',
      tip: '¡Bárbaro, Oli! Sin dibujar nariz la expresión queda súper clara y graciosa.',
      action: 'suave'
    },
    {
      title: 'Curva superior de la cabeza',
      instruction:
        'Con lápiz 2B definí el arco alto y las esquinas superiores bien redonditas apoyándote en la guía celeste.',
      tip: 'Dejá limpia la frente para que se luzcan las cejas levantadas.',
      action: 'normal'
    },
    {
      title: 'Costado izquierdo y media barbilla',
      instruction:
        'Bajá el contorno izquierdo del cilindro y girá suave por la base hasta tocar el centro del mentón.',
      tip: 'Mantené una curva continua y fluida sin quiebres duros.',
      action: 'normal'
    },
    {
      title: 'Costado derecho y cierre inferior',
      instruction:
        'Trazá la pared derecha y terminá de unir la base redondeada cerrando la cabecita compacta en 3/4.',
      tip: 'Controlá que ambos lados acompañen la redondez del cilindro.',
      action: 'normal'
    },
    {
      title: 'Ceja izquierda alta',
      instruction:
        'Bocetá la ceja izquierda arqueada bien arriba, apenitas más cortita por el suave giro de la cabeza.',
      tip: 'Afiná sus puntas para conservar una expresión liviana y simpática.',
      action: 'normal'
    },
    {
      title: 'Ceja derecha simétrica',
      instruction:
        'Dibujá la ceja derecha bien despejada siguiendo la misma altura curva en espejo.',
      tip: 'Las cejas altísimas abren inmediatamente todo el rostro.',
      action: 'normal'
    },
    {
      title: 'Mitad alta del ojo izquierdo',
      instruction:
        'Trazá el pliegue suave, el arco redondo superior sin colita larga y la parte alta del iris izquierdo.',
      tip: 'Quitar las colitas largas de las pestañas vuelve la mirada más asombrada.',
      action: 'normal'
    },
    {
      title: 'Iris y base del ojo izquierdo',
      instruction:
        'Cerrá la mitad inferior del iris izquierdo un poquito más chico que el párpado, con sus dos circulitos de brillo y borde suave.',
      tip: 'Dejar aire blanco alrededor del iris aumenta el susto cómico.',
      action: 'normal'
    },
    {
      title: 'Mitad alta del ojo derecho',
      instruction:
        'Bocetá el ojo derecho un poquito más ancho copiando el arco alto limpio y la mitad superior del iris.',
      tip: 'Comprobá que ambos arcos superiores alcancen la misma altura.',
      action: 'normal'
    },
    {
      title: 'Iris y base del ojo derecho',
      instruction:
        'Completá el iris derecho con su pupila, el brillo grande arriba a la izquierda, la chispita menor y la curvita sutil inferior.',
      tip: 'Asegurate de que ambos ojos miren al frente con idéntica frescura.',
      action: 'normal'
    },
    {
      title: 'Boca en O y lengüita',
      instruction:
        'Cerrá el boceto en grafito con el ovalito vertical de la boca abierta en "O" y la curvita interna baja para la lengua.',
      tip: 'Redondeá bien la base de la "O" para que sea cómica y adorable.',
      action: 'normal'
    },
    {
      title: 'Tinta en la curva superior',
      instruction:
        'Con microfibra repasá con trazo seguro y continuo el arco alto del cilindro y sus esquinas superiores.',
      tip: 'Girar suavemente la hoja te facilita sacar una curva impecable.',
      action: 'firme'
    },
    {
      title: 'Tinta en ambos costados laterales',
      instruction:
        'Entintá las dos paredes verticales y curvas del cilindro con el mismo grosor limpio de línea.',
      tip: 'Conservá el equilibrio entre la pared izquierda y la derecha.',
      action: 'firme'
    },
    {
      title: 'Tinta en la base redondeada',
      instruction:
        'Cerrá el contorno exterior repasando toda la curva del mentón de lado a lado sin detenerte en el medio.',
      tip: 'Un trazo firme de una sola pasada hace el borde mucho más prolijo.',
      action: 'firme'
    },
    {
      title: 'Tinta en ambas cejas altas',
      instruction:
        'Entintá las dos cejas arqueadas bien arriba afinando delicadamente los extremos de cada arco.',
      tip: 'Levantá suavemente la punta al final para darles terminación liviana.',
      action: 'firme'
    },
    {
      title: 'Tinta firme en el ojo izquierdo',
      instruction:
        'Delineá completo el ojo izquierdo: arco superior grueso, iris ovalado fino, pupila, brillos reservados y curvita sutil de abajo.',
      tip: 'Mantené liviano el borde inferior para que el blanco resalte.',
      action: 'firme'
    },
    {
      title: 'Tinta firme en el ojo derecho',
      instruction:
        'Repasá completo el ojo derecho repitiendo la misma curva limpia en el párpado, el iris ovalado y la pupila central.',
      tip: 'Revisá que la distancia entre el iris y el párpado sea parecida en ambos.',
      action: 'firme'
    },
    {
      title: 'Tinta en la boca en O',
      instruction:
        'Finalizá el entintado con el contorno firme de la boca en "O" y la línea finita que separa la lengua del fondo.',
      tip: 'Esperá unos segundos a que seque bien la tinta antes de borrar.',
      action: 'firme'
    },
    {
      title: 'Borrado completo de guías celestes',
      instruction:
        'Pasá la goma blanca suave sobre todo el dibujo para quitar las líneas celestes y restos de grafito dejando la sorpresa impecable.',
      tip: '¡Qué simpática queda la carita lista para el color turquesa!',
      action: 'goma'
    },
    {
      title: 'Ojo izquierdo en verde turquesa',
      instruction:
        'Pintá el iris izquierdo en degradé de verde petróleo oscuro arriba hacia turquesa agua luminoso abajo, con sus brillos blancos intactos.',
      tip: 'Cuidá no salirte hacia el blanco del ojo para mantener el gesto despierto.',
      action: 'color'
    },
    {
      title: 'Ojo derecho en verde turquesa',
      instruction:
        'Coloreá el iris derecho con el mismo degradé petróleo a turquesa y rellená su pupila oscura respetando los dos destellos.',
      tip: 'La parte baja bien clara hace que la mirada resplandezca sorprendida.',
      action: 'color'
    },
    {
      title: 'Rubor rosado en ambas mejillas',
      instruction:
        'Difuminá un rubor durazno rosado suave con rayitas diagonales en los óvalos altos a los costados de cada ojo.',
      tip: 'Mantené los bordes difusos para un efecto suave y alegre.',
      action: 'color'
    },
    {
      title: 'Boca en espresso y lengua coral',
      instruction:
        'Rellená el fondo superior de la boca en "O" en marrón espresso oscuro y la lengüita baja en coral durazno suave.',
      tip: 'Ese contraste interior oscuro y lengua clara le da mucha profundidad a la "O".',
      action: 'color'
    },
    {
      title: 'Tramado gris en la pared derecha',
      instruction:
        'Sombreá la pared lateral derecha del cilindro con rayitas diagonales ordenadas en gris cálido para lograr volumen 3D.',
      tip: 'Conservá intacto el brillo blanco alto arriba a la izquierda.',
      action: 'color'
    },
    {
      title: 'Sombra inferior y acabado pastel',
      instruction:
        'Completá con la sombra tenue bajo el mentón y el borde izquierdo, suavizando los contornos en marrón grafito cálido.',
      tip: '¡Genial, Oli! Esta sorpresa cómica es perfecta para cualquier escena divertida de Roblox.',
      action: 'color'
    }
  ],
  strokes: []
};
