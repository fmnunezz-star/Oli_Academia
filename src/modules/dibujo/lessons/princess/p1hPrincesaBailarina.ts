import type { DrawingLesson } from '../../types';

const SLUG = 'princesa-bailarina';

/** Lección P1h: Princesa Bailarina (promovida desde P1-2 · 30 micro-pasos) */
export const P1H_LESSON: DrawingLesson = {
  id: 'cuentos-princesa-bailarina',
  code: 'P1h',
  levelId: 'nivel-cuentos',
  order: 8,
  title: 'Princesa Bailarina',
  subtitle: 'Rodete alto con moño, brazos en arco, tutú esponjoso y zapatillas de punta',
  emoji: '🩰',
  category: 'princesas',
  difficulty: 'Base',
  durationMinutes: 26,
  materials: ['Lápiz suave (HB)', 'Lápiz o fibra marrón', 'Lápices pastel (rosa, castaño, dorado)', 'Goma'],
  coverImage: `./images/dibujo/cuentos/${SLUG}-paso-30.webp`,
  stepImages: Array.from({ length: 30 }, (_, i) => `./images/dibujo/cuentos/${SLUG}-paso-${i + 1}.webp`),
  steps: [
    {
      title: 'Círculo inclinado de la cabeza',
      instruction:
        'Con lápiz muy suave trazá el círculo de la cabeza apenas inclinado hacia la derecha para darle gracia y ritmo de danza.',
      tip: 'Dejá bastante espacio arriba para el rodete alto y abajo para las piernas en punta.',
      action: 'suave'
    },
    {
      title: 'Cruz facial, rodete y tiara',
      instruction:
        'Marcá la cruz curva siguiendo la inclinación del rostro, la orejita izquierda, un círculo arriba a la izquierda para el rodete alto y el arco guía de la tiara.',
      tip: 'Ese rodete bien alto en diagonal ya le da toda la postura clásica de bailarina.',
      action: 'suave'
    },
    {
      title: 'Corpiño y brazos en quinta posición',
      instruction:
        'Dibujá el torso pequeño y trazá dos curvas largas y gráciles abriendo ambos brazos hacia los costados y levantándolos en arco sobre la cabeza.',
      tip: 'Dejá los codos suaves y redondeados como si sostuvieran una burbuja de aire.',
      action: 'suave'
    },
    {
      title: 'Óvalo amplio del tutú',
      instruction:
        'Rodeá la cintura con un óvalo ancho y liviano bien abierto a izquierda y derecha para ubicar todo el volumen del tutú esponjoso.',
      tip: 'Hacelo casi horizontal para que la falda flote al girar.',
      action: 'suave'
    },
    {
      title: 'Piernas cruzadas y zapatillas en punta',
      instruction:
        'Bajá dos ejes suaves que se crucen en los tobillos y agregá dos óvalos alargados en la base para las zapatillas de punta.',
      tip: 'Fijate que la piernita del frente se apoya vertical firme sobre la punta.',
      action: 'suave'
    },
    {
      title: 'Líneas de giro y sombrita en el suelo',
      instruction:
        'Trazá dos arcos punteados alrededor de la bailarina para sugerir el giro del baile y un óvalo finito bajo las puntas como sombra.',
      tip: '¡Postura impecable! Ahora pasá al lápiz normal para bocetar con dulzura.',
      action: 'suave'
    },
    {
      title: 'Mejillas, mentón y orejita',
      instruction:
        'Con lápiz normal bocetá las mejillas redonditas giradas apenitas hacia la derecha, el mentón delicado y la curva de la orejita izquierda.',
      tip: 'Suavizá toda la línea de la mandíbula siguiendo la inclinación alegre de la cabeza.',
      action: 'normal'
    },
    {
      title: 'Flequillo partido al costado',
      instruction:
        'Dibujá el cabello peinado suave hacia atrás y el mechoncito curvo del flequillo cruzando la frente con puntas livianas.',
      tip: 'Sumá un par de rayitas sueltas en la sien y detrás de la oreja.',
      action: 'normal'
    },
    {
      title: 'Rodete alto y cinta del moño',
      instruction:
        'Bocetá el rodete redondito y mullido arriba a la izquierda rodeado por la cinta del moño y dos colitas largas flotando hacia afuera.',
      tip: 'Hacé las puntas de la cinta ondeando como si acabara de girar.',
      action: 'normal'
    },
    {
      title: 'Contorno base de la tiara',
      instruction:
        'Dibujá el arco delicado de la tiara apoyada delante del rodete siguiendo la curva de la cabecita.',
      tip: 'Dejala inclinada al mismo ángulo que la frente.',
      action: 'normal'
    },
    {
      title: 'Corpiño y breteles con volado',
      instruction:
        'Trazá el escote en arco, el corpiño ajustado y los breteles con voladitos suaves sobre ambos hombros.',
      tip: 'Un par de ondas chiquitas en cada hombro bastan para imitar tul.',
      action: 'normal'
    },
    {
      title: 'Brazo izquierdo elevado con delicadeza',
      instruction:
        'Bocetá el bracito izquierdo curvo saliendo hacia arriba y la manito relajada con los deditos largos y gráciles.',
      tip: 'Mantené la muñeca curva hacia adentro para una pose de ballet auténtica.',
      action: 'normal'
    },
    {
      title: 'Brazo derecho alto en arco',
      instruction:
        'Dibujá el bracito derecho levantándose aún más alto a la derecha con su mano suave acompañada de deditos abiertos.',
      tip: 'Compará ambos brazos para que formen un marco armonioso alrededor de la cara.',
      action: 'normal'
    },
    {
      title: 'Capas esponjosas del tutú',
      instruction:
        'Bocetá los volados anchos y arrugaditos de tul del tutú abriéndose en dos capas livianas desde la cintura.',
      tip: 'Variá la altura de las ondas para que parezca bien vaporoso.',
      action: 'normal'
    },
    {
      title: 'Piernitas cruzadas de ballet',
      instruction:
        'Dibujá las dos piernas suaves cruzándose apenas debajo del tutú con curvas naturales en las rodillas y pantorrillas.',
      tip: 'Que se note la piernita delantera tapando un poquito a la de atrás.',
      action: 'normal'
    },
    {
      title: 'Zapatillas de punta en equilibrio',
      instruction:
        'Cerrá el boceto trazando el contorno redondeado de ambas zapatillas de punta paradas con elegancia sobre el piso.',
      tip: '¡Boceto completo! Ahora delineamos todo con trazo firme marrón.',
      action: 'normal'
    },
    {
      title: 'Ojitos brillantes de alegría',
      instruction:
        'Con lápiz o fibra marrón delineá los dos ojitos grandes y luminosos con pestañas suaves y dos puntitos blancos en cada iris.',
      tip: 'Acompañá el ángulo inclinado de la cara dejando el ojo derecho apenas más alto.',
      action: 'firme'
    },
    {
      title: 'Cejas, sonrisa dulce y rubor',
      instruction:
        'Trazá las cejas arqueadas, la naricita chiquita, la sonrisa cerrada tierna y las rayitas suaves de rubor en las mejillas.',
      tip: 'Una expresión serena y feliz transmite la magia de bailar.',
      action: 'firme'
    },
    {
      title: 'Tiara real y hebras del rodete',
      instruction:
        'Repasá la tiara con sus rulitos y bolitas chiquitas, y dibujá las líneas curvas del cabello envuelto formando el rodete alto.',
      tip: 'Seguí la vuelta del moño con trazos cortitos para darle textura sedosa.',
      action: 'firme'
    },
    {
      title: 'Cabello peinado y cintas al viento',
      instruction:
        'Delineá todos los mechones del cabello, los rulos sueltos junto a la nuca y la cinta larga del rodete flameando a la izquierda.',
      tip: 'Alivianá la mano al terminar cada punta para lograr delicadeza.',
      action: 'firme'
    },
    {
      title: 'Corpiño, puntillas y manos gráciles',
      instruction:
        'Repasá firme el escote con mini puntilla, los volados de los hombros, el corpiño y ambos brazos con los deditos bien perfilados.',
      tip: 'Hacé el contorno de los dedos finitísimo para mantener ligereza.',
      action: 'firme'
    },
    {
      title: 'Capas de tul y pliegues del tutú',
      instruction:
        'Delineá las capas superpuestas del tutú con ondas delicadas, pliegues que nacen de la cintura y bordes etéreos de tul.',
      tip: 'Dejá espacios sueltos en algunas líneas internas para no endurecer la falda.',
      action: 'firme'
    },
    {
      title: 'Piernas y lazos de las zapatillas',
      instruction:
        'Repasá ambas piernas y trazá las cintas cruzadas en forma de X que abrazan los tobillos hasta las zapatillas de punta.',
      tip: 'Las tiras cruzadas son el toque más lindo de las zapatillas clásicas.',
      action: 'firme'
    },
    {
      title: 'Pétalos, espirales de giro y goma',
      instruction:
        'Agregá los pétalos flotando, las estrellitas de cuatro puntas y las espirales del baile alrededor, y borrá todas las guías celestes.',
      tip: 'Limpiá con cuidado el contorno de los brazos para dejar la hoja impecable.',
      action: 'goma'
    },
    {
      title: 'Piel durazno en rostro, brazos y piernas',
      instruction:
        'Pintá suave en durazno clarito la carita, la oreja, los brazos, el cuello y ambas piernas, y agregá rubor rosado tibio en las mejillas.',
      tip: 'Usá trazos livianos para que la piel se vea luminosa y cálida.',
      action: 'color'
    },
    {
      title: 'Ojos castaños y sonrisita coral',
      instruction:
        'Coloreá ambos ojos en castaño caramelo más profundo arriba y miel abajo dejando los brillos blancos, y pintá suave la boquita.',
      tip: 'La degradación suave da profundidad y vida a la mirada.',
      action: 'color'
    },
    {
      title: 'Cabello castaño cálido brillante',
      instruction:
        'Pintá el rodete y el resto del cabello en castaño avellana suave, dejando franjas más claritas arriba como reflejo de luz.',
      tip: 'Seguí la dirección de cada mechón alrededor del rodete.',
      action: 'color'
    },
    {
      title: 'Tiara dorada y cinta del rodete',
      instruction:
        'Iluminá la tiara real en amarillo dorado suave y coloreá el lazo con sus cintas al viento en rosa pastel satinado.',
      tip: 'Dejá pequeños toques claros en las puntas de la tiara.',
      action: 'color'
    },
    {
      title: 'Corpiño y zapatillas de punta rosas',
      instruction:
        'Pintá el corpiño y ambas zapatillas de punta con sus cintas cruzadas en rosa pastel, sombreando apenitas en rosa viejo los bordes.',
      tip: 'Esas sombritas suaves despegan los bracitos del cuerpo.',
      action: 'color'
    },
    {
      title: 'Tutú vaporoso, pétalos y giro mágico',
      instruction:
        'Completá el tutú con veladuras de rosa algodón y brillos blancos, pintá los pétalos, las estrellitas doradas, las ondas rosadas del giro y la sombra suave bajo las puntas.',
      tip: '¡Parece girar de verdad sobre la hoja, Oli! Qué bailarina tan hermosa.',
      action: 'color'
    }
  ],
  strokes: []
};
