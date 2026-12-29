import type { DrawingLesson } from '../../types';

const REALISMO_MATERIALS = [
  'Lápiz HB',
  'Lápiz 2B',
  'Lápiz 4B–6B',
  'Difumino y goma moldeable'
];

const SLUG = 'escala-tonal-hb-6b';

/** Lección R1b: Escala Tonal HB a 6B (30 micro-pasos a grafito) */
export const R1B_LESSON: DrawingLesson = {
  id: 'realismo-escala-tonal-hb-6b',
  code: 'R1b',
  levelId: 'nivel-realismo-base',
  order: 2,
  title: 'Escala Tonal HB a 6B',
  subtitle: 'Seis casilleros cuadrados en degradado parejo desde el papel blanco hasta el grafito 6B',
  emoji: '🎚️',
  category: 'realismo-base',
  difficulty: 'Base',
  durationMinutes: 22,
  materials: REALISMO_MATERIALS,
  coverImage: `./images/dibujo/realismo/${SLUG}-paso-30.webp`,
  stepImages: Array.from({ length: 30 }, (_, i) => `./images/dibujo/realismo/${SLUG}-paso-${i + 1}.webp`),
  steps: [
    {
      title: 'Eje horizontal de referencia',
      instruction:
        'Con lápiz celeste suave trazá una línea horizontal larga justo en la mitad de la hoja para centrar toda la barra tonal.',
      tip: 'Un eje bien centrado hace que tu escala quede prolija como una lámina de taller.',
      action: 'suave'
    },
    {
      title: 'Rieles superior e inferior paralelos',
      instruction:
        'Dibujá dos líneas horizontales paralelas a la misma distancia arriba y abajo del eje central para marcar la altura de los casilleros.',
      tip: 'Podés usar una regla o medir con el ancho de un dedo para mantener el paralelismo.',
      action: 'suave'
    },
    {
      title: 'Extremos y división central',
      instruction:
        'Cerrá los bordes izquierdo y derecho de la tira y marcá la línea vertical del medio que divide la escala en tres cuadrados por lado.',
      tip: 'Partir por la mitad siempre hace más fácil repartir espacios parejos.',
      action: 'suave'
    },
    {
      title: 'División en seis cuadrados iguales',
      instruction:
        'Sumá dos líneas verticales a la izquierda y dos a la derecha hasta obtener seis casilleros exactamente del mismo tamaño.',
      tip: 'Comprobá a ojo que cada casillero se vea bien cuadrado, ni muy flaco ni muy ancho.',
      action: 'suave'
    },
    {
      title: 'Diagonales de control de proporción',
      instruction:
        'Trazá diagonales muy suaves dentro de cada casillero para chequear que los seis sean cuadrados idénticos.',
      tip: 'Si todas las diagonales tienen la misma inclinación, tu cuadrícula quedó perfecta.',
      action: 'suave'
    },
    {
      title: 'Flecha de progresión tonal',
      instruction:
        'Debajo de la barra dibujá la flecha horizontal de izquierda a derecha con puntitos cada vez más grandes para recordar el salto de blanco a 6B.',
      tip: '¡Súper prolijo, Oli! Ya tenés tu regla de valores lista para pasar al lápiz HB.',
      action: 'suave'
    },
    {
      title: 'Borde izquierdo del casillero blanco',
      instruction:
        'Con lápiz HB bien afilado trazá limpio el lado izquierdo del primer casillero que quedará sin sombrear.',
      tip: 'Este primer cuadrado representa el blanco puro del papel para luces máximas.',
      action: 'normal'
    },
    {
      title: 'Contorno superior e inferior del bloque 1',
      instruction:
        'Cerrá arriba y abajo el primer casillero siguiendo fielmente los rieles horizontales celestes.',
      tip: 'Mantené una presión uniforme y delicada para que la línea no se hunda en el papel.',
      action: 'normal'
    },
    {
      title: 'División entre blanco y tono HB',
      instruction:
        'Trazá la línea vertical entre el primer cuadrado y el segundo, bien derechita de riel a riel.',
      tip: 'Apoyá el meñique sobre la hoja para mantener el trazo firme y continuo.',
      action: 'normal'
    },
    {
      title: 'Contorno horizontal del bloque 2 (HB)',
      instruction:
        'Prolongá los bordes superior e inferior hacia la derecha para delimitar el segundo casillero.',
      tip: 'Mantené las líneas finas porque adentro irá el gris más clarito de toda la escala.',
      action: 'normal'
    },
    {
      title: 'División del segundo y tercer bloque',
      instruction:
        'Dibujá el tabique vertical que separa el tono HB claro del tercer casillero de valor claro-medio.',
      tip: 'Fijate que no queden esquinas abiertas ni pasadas de largo.',
      action: 'normal'
    },
    {
      title: 'Marco del casillero 3 (2B claro)',
      instruction:
        'Extendé arriba y abajo las líneas hasta cerrar el contorno del tercer cuadrado.',
      tip: 'Ya estás exactamente en la mitad de tu barra de valores.',
      action: 'normal'
    },
    {
      title: 'Línea media vertical en HB',
      instruction:
        'Trazá el borde vertical central que separa los tres tonos claros de los tres tonos oscuros.',
      tip: 'Esta línea marca el equilibrio entre luz y sombra en cualquier retrato o bodegón.',
      action: 'normal'
    },
    {
      title: 'Marco del casillero 4 (3B–4B medio)',
      instruction:
        'Continuá las líneas superior e inferior delimitando el cuarto casillero del centro derecho.',
      tip: 'Revisá que las dos líneas sigan perfectamente derechas.',
      action: 'normal'
    },
    {
      title: 'División del bloque 4 y bloque 5',
      instruction:
        'Agregá el borde vertical entre el tono medio y el quinto casillero de sombra profunda.',
      tip: 'Cada paso suma un poquito más de precisión en tu trazo.',
      action: 'normal'
    },
    {
      title: 'Marco del casillero 5 (5B oscuro)',
      instruction:
        'Trazá los lados horizontales del quinto cuadrado alineándolos con el resto de la escala.',
      tip: 'Este penúltimo cuadrado va a quedar bien intenso, casi llegando al negro del grafito.',
      action: 'normal'
    },
    {
      title: 'División antes del bloque 6',
      instruction:
        'Dibujá la vertical que abre el último casillero a la derecha de toda la lámina.',
      tip: 'Dejá el interior todavía en blanco para llenarlo después paso a paso.',
      action: 'normal'
    },
    {
      title: 'Cierre derecho del bloque 6 (6B)',
      instruction:
        'Completá el contorno superior, inferior y derecho del sexto cuadrado en HB.',
      tip: '¡Genial! Los seis cuadrados están limpios y parejos, listos para afirmar los bordes.',
      action: 'normal'
    },
    {
      title: 'Refuerzo de los bordes horizontales',
      instruction:
        'Con lápiz 2B repasá de punta a punta las líneas superior e inferior para dejar la tira bien nítida.',
      tip: 'No aprietes demasiado en el primer casillero blanco así se mantiene delicado.',
      action: 'firme'
    },
    {
      title: 'Bordes firmes de los bloques claros',
      instruction:
        'Definí con precisión las verticales de los primeros tres casilleros (Blanco, HB y 2B).',
      tip: 'Un marco prolijo ayuda a rellenar sin salirse de cada cuadrado.',
      action: 'firme'
    },
    {
      title: 'División central nítida',
      instruction:
        'Afirmá la línea vertical del medio que marca el salto hacia la mitad oscura de la escala.',
      tip: 'En tus futuros dibujos este valor medio va a ser tu mejor aliado.',
      action: 'firme'
    },
    {
      title: 'Bordes de los bloques 4 y 5',
      instruction:
        'Repasá en 2B los tabiques verticales que separan los tonos medios y oscuros.',
      tip: 'Revisá que las uniones en cada esquina queden cerradas y limpias.',
      action: 'firme'
    },
    {
      title: 'Cierre firme del casillero 6B',
      instruction:
        'Terminá de afirmar el marco del último casillero derecho antes de limpiar las guías celestes.',
      tip: 'Si se salió un milímetro alguna línea, ajustala suavemente ahora.',
      action: 'firme'
    },
    {
      title: 'Limpieza de líneas celestes',
      instruction:
        'Borrá suavemente la cuadrícula celeste, las diagonales y la flecha guía para dejar únicamente los seis cuadrados vacíos en papel limpio.',
      tip: 'Ahora llega lo más divertido: llenar cada cuadrado con su tono exacto de grafito.',
      action: 'goma'
    },
    {
      title: 'Casillero 2: tono muy claro HB',
      instruction:
        'Dejá el casillero 1 en blanco puro y sombreá el casillero 2 con lápiz HB acostado y presión pluma hasta lograr un gris muy suave y parejo.',
      tip: 'Acariciá el papel en una sola dirección y después cruzá apenitas sin dejar rayas duras.',
      action: 'color'
    },
    {
      title: 'Casillero 3: gris claro-medio 2B',
      instruction:
        'Rellená el tercer cuadrado con lápiz 2B logrando un tono claramente más oscuro que el anterior pero todavía luminoso.',
      tip: 'Chequeá entrecerrando los ojos que el salto entre el 2 y el 3 se note parejo.',
      action: 'color'
    },
    {
      title: 'Casillero 4: gris medio 3B–4B',
      instruction:
        'Sombreá el cuarto casillero en capas cruzadas suaves hasta alcanzar un gris medio equilibrado justo en el corazón de la escala.',
      tip: 'Es mejor dar dos capas livianas que una sola apretada que brille demasiado.',
      action: 'color'
    },
    {
      title: 'Casillero 5: sombra profunda 5B',
      instruction:
        'Oscurecé el quinto cuadrado con lápiz 4B–6B en trazo denso y compacto hasta lograr un gris carbón intenso y uniforme.',
      tip: 'Cuidá los bordecitos pegados al cuadrado anterior para mantener el contraste limpio.',
      action: 'color'
    },
    {
      title: 'Casillero 6: negro grafito 6B',
      instruction:
        'Rellená el último cuadrado a la derecha con lápiz 6B en varias pasadas cruzadas firmes hasta conseguir el tono más oscuro y aterciopelado.',
      tip: 'No rompas la punta: girá el lápiz a medida que pintás para llenar cada porito del papel.',
      action: 'color'
    },
    {
      title: 'Emparejado final de los seis saltos',
      instruction:
        'Mirando toda la tira, suavizá con difumino cualquier manchita y limpiá con goma moldeable los bordes exteriores. ¡Tu escala tonal HB a 6B quedó lista!',
      tip: '¡Qué orgullo, Oli! Guardá esta lámina cerca porque la vas a usar en todos tus dibujos realistas.',
      action: 'color'
    }
  ],
  strokes: []
};
