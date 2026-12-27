import type { DrawingLesson } from '../../types';

const ANIME_MATERIALS = [
  'Lápiz celeste o HB suave',
  'Lápiz 2B y goma blanca',
  'Microfibra o marcador negro fino',
  'Lápices o marcadores de colores'
];

const SLUG = 'emocion-genial';

/** Lección A2i: Emoción ¡Genial! (promovida desde A2-6 · 30 micro-pasos) */
export const A2I_LESSON: DrawingLesson = {
  id: 'anime-emocion-genial',
  code: 'A2i',
  levelId: 'nivel-anime-expresiones',
  order: 44,
  title: 'Emoción ¡Genial!',
  subtitle: 'Ojos llenos de destellos, sonrisa enorme y cabello fucsia pastel con vincha',
  emoji: '🤩',
  category: 'anime-expresiones',
  difficulty: 'Base',
  durationMinutes: 18,
  materials: ANIME_MATERIALS,
  coverImage: `./images/dibujo/anime/${SLUG}-paso-30.webp`,
  stepImages: Array.from({ length: 30 }, (_, i) => `./images/dibujo/anime/${SLUG}-paso-${i + 1}.webp`),
  steps: [
    {
      title: 'Óvalo base de la cabeza',
      instruction:
        'Con lápiz celeste suave trazá un óvalo vertical bien centrado en la hoja para ubicar el volumen principal de la cabeza.',
      tip: 'No aprietes el lápiz: así después vas a poder borrar las líneas guía sin dejar marca.',
      action: 'suave'
    },
    {
      title: 'Eje vertical y líneas del rostro',
      instruction:
        'Dividí el óvalo al medio con un eje vertical largo y sumá la línea horizontal de los ojos junto con marcas finitas para las cejas y la boca.',
      tip: 'Ese eje central te garantiza que la expresión alegre quede simétrica y balanceada.',
      action: 'suave'
    },
    {
      title: 'Óvalos de ojos y arcos de cejas',
      instruction:
        'Apoyá dos óvalos grandes sobre la línea de ojos y dibujá encima un par de arcos altos para preparar unas cejas bien entusiasmadas.',
      tip: 'Dejá aproximadamente un ojo de distancia entre ambos óvalos para lograr la proporción anime.',
      action: 'suave'
    },
    {
      title: 'Contorno de mandíbula y orejitas',
      instruction:
        'Bajá suavemente desde las mejillas hacia un mentón redondeado en el eje central y agregá dos arquitos chicos a los costados para las orejas.',
      tip: 'Un mentón cortito y dulce acompaña súper bien la energía de una sonrisa gigante.',
      action: 'suave'
    },
    {
      title: 'Nariz, sonrisa, vincha y bob',
      instruction:
        'Marcá el puntito de la nariz, la boca abierta bien amplia, el arco de la vincha y el contorno general del pelo bob con puntas abiertas.',
      tip: 'Pensá el pelo como un casco mullido que siempre se despega un poco del óvalo del cráneo.',
      action: 'suave'
    },
    {
      title: 'Cuello, hombros y guías de destellos',
      instruction:
        'Trazá el cuello recto, la "V" del cuello de camisa, la caída suave de los hombros y dos rombos flotantes para ubicar los destellos laterales.',
      tip: '¡Genial, Oli! Ya tenés el mapa celeste completo listo para arrancar el boceto en grafito.',
      action: 'suave'
    },
    {
      title: 'Contorno de la carita y orejas',
      instruction:
        'Con lápiz grafito definí las mejillas suaves, el mentón firme en la base y el borde chiquito de ambas orejas que asoma bajo el pelo.',
      tip: 'Redondeá las mejillas para que la cara se sienta tierna y relajada al sonreír.',
      action: 'normal'
    },
    {
      title: 'Pestañas y párpados expresivos',
      instruction:
        'Bocetá los arcos gruesos de las pestañas superiores con sus piquitos laterales, los pliegues finos del párpado y los trazos cortitos debajo.',
      tip: 'Engrosá apenitas el borde de arriba: eso enfoca enseguida la emoción de la mirada.',
      action: 'normal'
    },
    {
      title: 'Iris grandes con estrellitas',
      instruction:
        'Completá el interior de ambos ojos con iris redondos bien grandes y dibujá adentro las estrellas de cuatro puntas y los brillos circulares.',
      tip: 'Dejá claros y despejados los destellos internos para que no se pierdan al entintar.',
      action: 'normal'
    },
    {
      title: 'Cejas, nariz, rubor y boca abierta',
      instruction:
        'Sumá las cejas arqueadas, la naricita vertical mínima, las rayitas diagonales de rubor en ambas mejillas y la sonrisa enorme con dientes y lengua.',
      tip: 'Hacé las rayitas del rubor bien livianas y paralelas para que el gesto quede re dulce.',
      action: 'normal'
    },
    {
      title: 'Flequillo suave sobre la frente',
      instruction:
        'Dibujá los mechones del flequillo cayendo desde arriba hacia las cejas con puntas afiladas y pequeños espacios que dejan ver la frente.',
      tip: 'Variá el ancho de cada mechón para que el flequillo se mueva con naturalidad.',
      action: 'normal'
    },
    {
      title: 'Vincha y curva superior del pelo',
      instruction:
        'Trazá la vincha curva apoyada sobre la coronilla y cerrá la parte alta del cabello con el volumen redondeado que la abraza.',
      tip: 'Seguí la curvatura del cráneo en ambas líneas de la vincha para darle sensación 3D.',
      action: 'normal'
    },
    {
      title: 'Mechones laterales con puntas hacia afuera',
      instruction:
        'Bajá los mechones de los dos costados en curvas fluidas que se abren en las puntas, formando el corte bob alegre y lleno de movimiento.',
      tip: 'Soltá la muñeca en las puntitas exteriores así quedan livianas y bien afiladas.',
      action: 'normal'
    },
    {
      title: 'Cuello y solapas de la camisa',
      instruction:
        'Agregá los bordes del cuello y las dos solapas puntiagudas de la camisa blanca con la pequeña abertura triangular en el centro.',
      tip: 'Fijate que ambas solapas bajen a la misma altura para que la camisa quede prolija.',
      action: 'normal'
    },
    {
      title: 'Buzo de cuello redondo y hombros',
      instruction:
        'Bocetá el elástico curvo del cuello del buzo, los hombros redondeados, las costuras de las mangas y los pliegues suaves a los costados.',
      tip: 'Con pocas líneas curvas en los brazos ya sugerís la tela sin recargar el dibujo.',
      action: 'normal'
    },
    {
      title: 'Destellos flotantes a los costados',
      instruction:
        'Terminá el boceto dibujando dos estrellas de cuatro puntas curvadas: una más chiquita a la izquierda y otra más alta a la derecha.',
      tip: '¡Espectacular! Tu dibujo en grafito ya rebalsa emoción y está listo para entintar.',
      action: 'normal'
    },
    {
      title: 'Ojos y estrellitas en tinta',
      instruction:
        'Con microfibra negra repasá ambos ojos con pulso parejo: primero las pestañas gruesas, después los iris y con cuidado cada brillito estrellado.',
      tip: 'Apoyá el costado de la mano en la hoja para lograr curvas lisas y sin temblores.',
      action: 'firme'
    },
    {
      title: 'Cejas, rubor y sonrisa entintados',
      instruction:
        'Pasá a tinta fina las cejas altas, el puntito de la nariz, las marquitas rápidas de rubor y toda la sonrisa abierta separando dientes y lengua.',
      tip: 'En las rayitas del rubor usá trazos cortitos y suaves así quedan bien delicados.',
      action: 'firme'
    },
    {
      title: 'Mandíbula, mentón y orejas en tinta',
      instruction:
        'Delineá de una sola pasada firme el arco continuo de las mejillas y el mentón junto con los bordes chiquitos de las dos orejas.',
      tip: 'Girar un poquito el cuaderno te facilita mucho hacer una mandíbula bien pareja.',
      action: 'firme'
    },
    {
      title: 'Flequillo, vincha y coronilla en tinta',
      instruction:
        'Entintá los mechones del flequillo, las dos curvas de la vincha y el contorno superior del cabello manteniendo limpios los encuentros.',
      tip: 'Respirá hondo antes de trazar la coronilla larga para mantener la curva fluida.',
      action: 'firme'
    },
    {
      title: 'Caída y puntas del bob en tinta',
      instruction:
        'Repasá los mechones laterales y todas las puntas acampanadas del bob, cuidando de afinar el trazo justo al terminar cada mecha.',
      tip: 'Combinar líneas firmes afuera y más livianas adentro le da mucha vida al cabello.',
      action: 'firme'
    },
    {
      title: 'Cuello de camisa y buzo en tinta',
      instruction:
        'Delineá el cuello, las solapas de la camisa, el borde redondo del buzo y los pliegues suaves de los hombros y las mangas.',
      tip: 'Dejá respirar los pliegues internos sin cerrar del todo las líneas cerca del pecho.',
      action: 'firme'
    },
    {
      title: 'Destellos flotantes en tinta firme',
      instruction:
        'Cerrá el entintado pasando con precisión las dos estrellitas de cuatro puntas que flotan afuera del cabello.',
      tip: '¡Último trazo de tinta! Esperá unos segundos a que seque bien antes de usar la goma.',
      action: 'firme'
    },
    {
      title: 'Limpieza de guías celestes',
      instruction:
        'Pasá suavemente la goma blanca por toda la hoja hasta eliminar las líneas celestes y el grafito, dejando solamente la tinta negra limpia.',
      tip: 'Sostené el papel desde un borde para que no se doble al borrar cerca de las puntas.',
      action: 'goma'
    },
    {
      title: 'Piel cálida, rubor y boca abierta',
      instruction:
        'Pintá la cara, las orejas, el cuello y la frente en durazno claro, difuminá rubor rosado en las mejillas y dale color a la boca dejando los dientes blancos.',
      tip: 'Una sombrita suave debajo del mentón y el flequillo ya despega el volumen de la cabeza.',
      action: 'color'
    },
    {
      title: 'Ojos estrellados violeta y dorado',
      instruction:
        'Rellená la mitad superior de los iris con violeta intenso y fundila hacia abajo con dorado cálido, manteniendo bien blancas las estrellas y brillos.',
      tip: 'Ese contraste de violeta y amarillo enciende al instante la expresión de asombro feliz.',
      action: 'color'
    },
    {
      title: 'Base fucsia pastel del cabello',
      instruction:
        'Aplicá una primera capa pareja de rosa fucsia pastel sobre el flequillo, la coronilla y los mechones laterales, respetando la vincha sin pintar.',
      tip: 'Usá trazos largos siguiendo la dirección en la que cae el pelo para que quede uniforme.',
      action: 'color'
    },
    {
      title: 'Luces y sombras del bob',
      instruction:
        'Sumá profundidad oscureciendo las puntas bajas y la zona detrás del cuello con fucsia profundo, y marcá reflejos rosados claros sobre la curva del pelo.',
      tip: 'Acordate de la luz superior: los brillos forman una cinta curva horizontal en el flequillo y costados.',
      action: 'color'
    },
    {
      title: 'Vincha crema, camisa y destellos',
      instruction:
        'Pintá la vincha en crema vainilla suave, sombreado gris-rosado mínimo bajo las solapas blancas de la camisa y amarillo luminoso en ambos destellos.',
      tip: 'Dejar las solapas casi blancas hace que el rostro y el pelo fucsia resalten muchísimo.',
      action: 'color'
    },
    {
      title: 'Buzo rosa y toque final',
      instruction:
        'Completá el buzo en rosa empolvado suave con sombritas en los pliegues y debajo de la camisa para equilibrar toda la paleta. ¡Tu dibujo quedó increíble!',
      tip: '¡Brillante, Oli! Guardá esta expresión en tu colección de rostros llenos de alegría.',
      action: 'color'
    }
  ],
  strokes: []
};
