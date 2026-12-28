import type { DrawingLesson } from '../../types';

const ROBLOX_FACE_MATERIALS = [
  'Lápiz celeste o HB suave',
  'Lápiz 2B y goma blanca',
  'Microfibra o marcador negro fino',
  'Lápices o marcadores de colores'
];

const SLUG = 'cara-puchero-tierno';

/** Lección B3c: Puchero Tierno (promovida desde B3-3 · 30 micro-pasos) */
export const B3C_LESSON: DrawingLesson = {
  id: 'roblox-cara-puchero-tierno',
  code: 'B3c',
  levelId: 'nivel-roblox-caras',
  order: 23,
  title: 'Puchero Tierno',
  subtitle: 'Cabeza en giro suave con cachetes inflados, cejas fruncidas, ojos violetas y boquita apretada',
  emoji: '😤',
  category: 'roblox-caras',
  difficulty: 'Intermedio',
  durationMinutes: 20,
  materials: ROBLOX_FACE_MATERIALS,
  coverImage: `./images/dibujo/roblox/${SLUG}-paso-30.webp`,
  stepImages: Array.from({ length: 30 }, (_, i) => `./images/dibujo/roblox/${SLUG}-paso-${i + 1}.webp`),
  steps: [
    {
      title: 'Cilindro con mejilla inflada',
      instruction:
        'Trazá con lápiz celeste liviano el cilindro Roblox un poquito más compacto, haciendo sobresalir suave la curva baja del cachete izquierdo.',
      tip: 'Ese bultito tierno en la mejilla izquierda ya cuenta toda la historia del puchero.',
      action: 'suave'
    },
    {
      title: 'Óvalo superior y pared derecha',
      instruction:
        'Arriba marcá el óvalo del bisel y bajá una línea curva punteada a la derecha separando la cara del costado cilíndrico sombreado.',
      tip: 'Definir esa pared lateral te prepara perfecto para el sombreado rayado final.',
      action: 'suave'
    },
    {
      title: 'Eje inclinado en 3/4 y mirada',
      instruction:
        'Dibujá la línea vertical punteada desplazada a la izquierda con una leve inclinación y cruzala con la horizontal de los ojos.',
      tip: 'El eje inclinado hace que el enojo tierno se sienta con más actitud y movimiento.',
      action: 'suave'
    },
    {
      title: 'Óvalos de ojos más cerrados',
      instruction:
        'Ubicá los dos óvalos de los ojos un poco más achatados sobre la línea guía: el izquierdo más angosto y el derecho más ancho.',
      tip: 'Achatar apenitas la parte superior de los ojos vuelve la mirada decidida y protestona.',
      action: 'suave'
    },
    {
      title: 'Cejas fruncidas y naricita',
      instruction:
        'Trazá dos líneas en "V" bajando hacia el centro, dos marquitas cortas para el ceño fruncido y la comita diminuta de la nariz.',
      tip: 'Cuanto más cerca y más inclinadas bajen las cejas, más gracioso se ve el puchero.',
      action: 'suave'
    },
    {
      title: 'Boquita ondulada, pliegue y rubor',
      instruction:
        'Cerrá las guías celestes con la boquita ondulada fruncida, el paréntesis del cachete derecho y los óvalos punteados del rubor.',
      tip: '¡Genial, Oli! Toda la expresión ya se lee perfecta incluso antes del boceto en grafito.',
      action: 'suave'
    },
    {
      title: 'Curva superior de la cabeza',
      instruction:
        'Con lápiz 2B definí la parte alta del cilindro Roblox redondeando parejo las dos esquinas superiores.',
      tip: 'Mantené una curva fluida de lado a lado antes de bajar por las mejillas.',
      action: 'normal'
    },
    {
      title: 'Costado izquierdo y mejilla inflada',
      instruction:
        'Trazá la pared izquierda haciendo notar suave el cachete inflado y seguí girando por la barbilla hasta el centro.',
      tip: 'No marques un escalón brusco en el cachete: que sea un globo blandito y continuo.',
      action: 'normal'
    },
    {
      title: 'Costado derecho y cierre inferior',
      instruction:
        'Bajá el contorno lateral derecho y uní la base curva del mentón cerrando por completo la silueta de la cabeza.',
      tip: 'Comprobá que la forma siga sintiéndose cilíndrica y compacta.',
      action: 'normal'
    },
    {
      title: 'Ceja izquierda en V y ceño',
      instruction:
        'Dibujá la ceja izquierda bien inclinada hacia abajo en el centro y sumá las arruguitas diminutas del entrecejo.',
      tip: 'Esas dos rayitas cortitas comunican al instante ese "hmpf" súper tierno.',
      action: 'normal'
    },
    {
      title: 'Ceja derecha fruncida',
      instruction:
        'Bocetá la ceja derecha bajando firme hacia el medio para encontrar la izquierda y afiná su extremo exterior hacia arriba.',
      tip: 'Chequeá que ambas cejas tengan la misma energía decidida.',
      action: 'normal'
    },
    {
      title: 'Mitad alta del ojo izquierdo',
      instruction:
        'Trazá la pestaña superior gruesa del ojo izquierdo casi inclinada con su colita hacia afuera y la mitad superior del iris.',
      tip: 'Bajar un poquito el borde superior del iris refuerza el gesto de fastidio tierno.',
      action: 'normal'
    },
    {
      title: 'Base del iris izquierdo',
      instruction:
        'Completá la mitad inferior del iris izquierdo con sus brillos reservados y las pestañitas cortitas de abajo.',
      tip: 'Incluso en un puchero, unos ojos luminosos mantienen la carita adorable.',
      action: 'normal'
    },
    {
      title: 'Mitad alta del ojo derecho',
      instruction:
        'Dibujá el ojo derecho más ancho copiando el ángulo firme de la pestaña superior, su colita afilada y la zona alta del iris.',
      tip: 'Compará la inclinación de ambos ojos para que te miren igual de concentrados.',
      action: 'normal'
    },
    {
      title: 'Base del iris derecho',
      instruction:
        'Cerrá el iris derecho con su pupila, los dos brillitos alineados hacia la izquierda y las marquitas delicadas de abajo.',
      tip: 'Revisá que las pupilas estén a idéntica altura sobre la línea de mirada.',
      action: 'normal'
    },
    {
      title: 'Nariz, boca ondulada y paréntesis',
      instruction:
        'Cerrá el boceto en grafito marcando la naricita mínima, la boca en ola apretada, la curvita en ")" del cachete y el punto bajo el labio.',
      tip: 'Hacé el paréntesis derecho chiquito y curvo: ¡ese trazo es la clave del puchero!',
      action: 'normal'
    },
    {
      title: 'Tinta en la curva superior',
      instruction:
        'Con microfibra repasá con trazo seguro la coronilla y las curvas altas de ambos lados del cilindro.',
      tip: 'Un solo movimiento largo evita que la línea superior salga temblorosa.',
      action: 'firme'
    },
    {
      title: 'Tinta en ambos costados laterales',
      instruction:
        'Entintá las paredes laterales cuidando la curvatura suave de la mejilla izquierda inflada y la pared derecha limpia.',
      tip: 'Variá apenitas la presión al rodear el cachete para darle vida al contorno.',
      action: 'firme'
    },
    {
      title: 'Tinta en la base redondeada',
      instruction:
        'Cerrá la silueta repasando toda la curva inferior del mentón hasta unir limpiamente ambos costados.',
      tip: 'Girar la hoja un poquito te da mucho mejor ángulo para la barbilla.',
      action: 'firme'
    },
    {
      title: 'Tinta en cejas y ceño fruncido',
      instruction:
        'Delineá las dos cejas en V inclinada afinando sus puntas exteriores y repasá súper finito las arruguitas del entrecejo.',
      tip: 'Menos presión en las marquitas del ceño mantiene la expresión re tierna.',
      action: 'firme'
    },
    {
      title: 'Tinta firme en el ojo izquierdo',
      instruction:
        'Repasá completo el ojo izquierdo: pestaña superior, colita externa, iris ovalado, pupila, brillos y pestañitas de abajo.',
      tip: 'Dejá despejado el brillo blanco de arriba para que resalte con el violeta.',
      action: 'firme'
    },
    {
      title: 'Tinta firme en el ojo derecho',
      instruction:
        'Entintá el ojo derecho con la misma fuerza limpia: pestaña alada, pliegue sutil, contorno del iris y pupila central.',
      tip: 'Asegurate de que las dos colitas externas apunten levemente hacia arriba.',
      action: 'firme'
    },
    {
      title: 'Tinta en nariz, boca y cachete',
      instruction:
        'Finalizá el entintado repasando la rayita de la nariz, la boca ondulada, el pliegue ")" del cachete y el puntito bajo el labio.',
      tip: 'Aguardá unos segundos hasta que la tinta seque por completo antes de borrar.',
      action: 'firme'
    },
    {
      title: 'Borrado limpio de líneas celestes',
      instruction:
        'Pasá la goma blanca suave por toda la lámina quitando las guías celestes y restos de grafito para revelar el puchero súper nítido.',
      tip: '¡Mirá cuánta personalidad tiene ya solo en blanco y negro!',
      action: 'goma'
    },
    {
      title: 'Iris izquierdo en violeta y lila',
      instruction:
        'Pintá el iris izquierdo en degradé de violeta amatista arriba hacia lavanda clarito abajo, con pupila oscura y brillos blancos intactos.',
      tip: 'Fundir oscuro arriba hacia lila claro abajo da profundidad de gema.',
      action: 'color'
    },
    {
      title: 'Iris derecho en violeta y lila',
      instruction:
        'Coloreá el iris derecho con el mismo degradé amatista a lavanda respetando la luz redonda arriba y la chispita de abajo.',
      tip: 'Sumá una mínima sombrita rosada sobre el párpado para integrar la mirada.',
      action: 'color'
    },
    {
      title: 'Rubor rosado en ambos cachetes',
      instruction:
        'Aplicá un rubor durazno rosado difuminado con rayitas diagonales cálidas sobre ambas mejillas infladas y un toque blanco de luz.',
      tip: 'El rubor tibio hace que el enojo parezca mucho más gracioso y tierno.',
      action: 'color'
    },
    {
      title: 'Rubor en nariz y bajo el labio',
      instruction:
        'Sumá la franjita corta de rayitas rosadas sobre el puente de la nariz y un dejito cálido debajo de la boquita fruncida.',
      tip: 'Ese detalle en la nariz redondea enseguida el aire infantil del puchero.',
      action: 'color'
    },
    {
      title: 'Tramado gris en pared derecha',
      instruction:
        'Con lápiz gris trazá líneas diagonales suaves y cruzadas en la pared derecha del cilindro para darle volumen 3D de cuaderno.',
      tip: 'Conservá bien clarito el centro de la frente y el cachete izquierdo inflado.',
      action: 'color'
    },
    {
      title: 'Sombra final y acabado expresivo',
      instruction:
        'Acompañá la curva del mentón y el bisel superior con sombrita tenue y suavizá el contorno en grafito cálido.',
      tip: '¡Genia, Oli! Lograste el puchero más tierno y expresivo de toda la colección.',
      action: 'color'
    }
  ],
  strokes: []
};
