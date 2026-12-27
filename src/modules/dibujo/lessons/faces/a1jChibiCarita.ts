import type { DrawingLesson } from '../../types';

const ANIME_MATERIALS = [
  'Lápiz celeste o HB suave',
  'Lápiz 2B y goma blanca',
  'Microfibra o marcador negro fino',
  'Lápices o marcadores de colores'
];

const SLUG = 'chibi-carita-redonda';

/** Lección A1j: Chibi Carita Redonda (promovida desde A1-6 · 30 micro-pasos) */
export const A1J_LESSON: DrawingLesson = {
  id: 'anime-chibi-carita-redonda',
  code: 'A1j',
  levelId: 'nivel-anime-caras',
  order: 35,
  title: 'Chibi Carita Redonda',
  subtitle: 'Carita chibi súper tierna con mejillas redonditas, pelo durazno y hebilla estrella',
  emoji: '⭐',
  category: 'anime-caras',
  difficulty: 'Base',
  durationMinutes: 18,
  materials: ANIME_MATERIALS,
  coverImage: `./images/dibujo/anime/${SLUG}-paso-30.webp`,
  stepImages: Array.from({ length: 30 }, (_, i) => `./images/dibujo/anime/${SLUG}-paso-${i + 1}.webp`),
  steps: [
    {
      title: 'Círculo base de la cabeza',
      instruction:
        'Con lápiz celeste suave trazá un círculo bien grande y parejo en el centro de la hoja para armar el cráneo chibi.',
      tip: 'No aprietes el lápiz: mover el brazo suelto te ayuda a que el círculo salga más redondito.',
      action: 'suave'
    },
    {
      title: 'Eje vertical y línea de ojos',
      instruction:
        'Dividí el círculo con una línea vertical bien derechita en el medio y sumá un eje horizontal apenitas curvo en la mitad baja para ubicar los ojos.',
      tip: 'En los personajes chibi los ojos van bien abajo en la cara, así la cabeza se ve más tierna.',
      action: 'suave'
    },
    {
      title: 'Óvalos de ojos y guías de cejas',
      instruction:
        'Apoyá dos círculos grandes y simétricos sobre la línea horizontal, uno a cada lado del eje central, y marcá arriba dos arquitos suaves para las cejas.',
      tip: 'Dejá aproximadamente un ojo de distancia entre los dos óvalos para lograr una mirada súper armónica.',
      action: 'suave'
    },
    {
      title: 'Mejillas redonditas, mentón y orejas',
      instruction:
        'Prolongá los costados del círculo con curvas bien llenas y suaves que bajen hasta el mentón redondito, y dibujá dos orejitas curvas a los lados.',
      tip: 'Exagerá apenitas el redondeo de las mejillas: ese cachete suave es la clave del estilo chibi.',
      action: 'suave'
    },
    {
      title: 'Nariz, sonrisa, rubor y globo del pelo',
      instruction:
        'Ubicá un puntito chiquito para la nariz, una curva feliz para la sonrisa, dos óvalos livianos para el rubor y el arco amplio que envuelve el volumen del bob.',
      tip: 'Dejá espacio entre el círculo interno y el arco de afuera: todo ese aire es el volumen esponjoso del pelo.',
      action: 'suave'
    },
    {
      title: 'Cuello, buzo y círculo de la estrella',
      instruction:
        'Trazá los dos lados cortos del cuello, la curva del cuello del buzo, los hombros suaves hacia el borde inferior y un circulito guía arriba a la derecha para la hebilla.',
      tip: '¡Genial, Oli! Ya tenés todo el mapa celeste listo para empezar a bocetar con grafito.',
      action: 'suave'
    },
    {
      title: 'Contorno redondo de la carita',
      instruction:
        'Con lápiz grafito delineá la curva dulce de las mejillas y el mentón apoyándote sobre las líneas celestes.',
      tip: 'Hacé el trazo de abajo en una curva continua y liviana para que el cachete no quede plano.',
      action: 'normal'
    },
    {
      title: 'Orejitas chiquitas y cuello',
      instruction:
        'Bocetá las dos orejas pequeñas con su línea interna curva y trazá los dos costados cortitos del cuello justo debajo del mentón.',
      tip: 'Un cuello finito y corto resalta todavía más el tamaño adorable de la cabeza chibi.',
      action: 'normal'
    },
    {
      title: 'Pestañas gruesas y borde de los ojos',
      instruction:
        'Dibujá los arcos gruesos de las pestañas superiores con su colita delicada hacia afuera, los pliegues suaves de arriba y los pelitos chiquitos de abajo.',
      tip: 'Engrosá la pestaña del medio hacia el extremo exterior para abrir mucho más la expresión.',
      action: 'normal'
    },
    {
      title: 'Iris redondos y brillos con estrellitas',
      instruction:
        'Adentro de cada ojo trazá el óvalo del iris, la pupila central y los huecos vacíos de los brillos: un círculo grande arriba y una estrellita abajo.',
      tip: 'Mantené esos circulitos completamente en blanco adentro del lápiz para que después brillen solos.',
      action: 'normal'
    },
    {
      title: 'Cejas, naricita, sonrisa y rubor',
      instruction:
        'Sumá las cejas finitas y arqueadas, el puntito suave de la nariz, la sonrisa cortita en "u" y las cuatro rayitas inclinadas de rubor en cada mejilla.',
      tip: 'Trazá las rayitas de rubor paralelas y bien cortitas para que queden delicadas.',
      action: 'normal'
    },
    {
      title: 'Flequillo en capas sobre la frente',
      instruction:
        'Bajá varios mechones suaves desde el centro de la frente que se curven hacia adentro y caigan suavemente entre los ojos y sobre las cejas.',
      tip: 'Variá el largo y el ancho de cada punta del flequillo para que el pelo se vea liviano y natural.',
      action: 'normal'
    },
    {
      title: 'Mechones que enmarcan las mejillas',
      instruction:
        'Bocetá los dos mechones laterales largos que caen pegaditos a los costados de la cara y se curvan suavemente hacia adentro cerca del mentón.',
      tip: 'Dejá que esos mechones cubran apenas el nacimiento de las orejas para integrar bien el peinado.',
      action: 'normal'
    },
    {
      title: 'Melena bob y puntas hacia afuera',
      instruction:
        'Completá el contorno redondo de la cabeza, las líneas suaves de la raya al medio y las puntas onduladas que se abren hacia afuera a los lados del cuello.',
      tip: 'Curvá las puntitas inferiores en distintas direcciones como pequeñas olitas para darle mucho movimiento.',
      action: 'normal'
    },
    {
      title: 'Hebilla de estrella redondeada',
      instruction:
        'Dentro del círculo guía a la derecha dibujá la hebilla de cinco puntas bien gorditas y redondeadas, apenitas inclinada siguiendo la curva del pelo.',
      tip: 'Redondear las puntas de la estrella la vuelve mucho más dulce y combinada con el estilo chibi.',
      action: 'normal'
    },
    {
      title: 'Cuello acanalado y mangas del buzo',
      instruction:
        'Cerrá el boceto trazando el cuello redondo con sus marquitas verticales del tejido, los hombros suaves y los pliegues internos de las mangas.',
      tip: '¡Espectacular! Tu boceto a lápiz ya está completo y súper proporcionado para pasar a tinta.',
      action: 'normal'
    },
    {
      title: 'Entintado de los ojos brillantes',
      instruction:
        'Con microfibra negra repasá con pulso tranquilo las pestañas superiores, las pestañitas de abajo, los iris redondos y los contornos de cada brillito.',
      tip: 'Apoyá el costado de la mano sobre una hojita aparte para no arrastrar el grafito al entintar.',
      action: 'firme'
    },
    {
      title: 'Cejas, nariz, sonrisa y rubor en tinta',
      instruction:
        'Pasá a tinta firme las cejas curvas, el puntito mínimo de la nariz, la sonrisa dulce y las rayitas diagonales de rubor.',
      tip: 'Levantá rápido la punta de la microfibra en las rayitas de rubor así terminan bien finitas.',
      action: 'firme'
    },
    {
      title: 'Carita, orejas y cuello en tinta',
      instruction:
        'Delineá de una sola pasada fluida el borde redondo de las mejillas y el mentón, las dos orejitas y los costados del cuello.',
      tip: 'Girar apenitas el cuaderno te facilita muchísimo lograr una curva pareja en todo el mentón.',
      action: 'firme'
    },
    {
      title: 'Flequillo y mechones laterales en tinta',
      instruction:
        'Entintá todos los mechones del flequillo sobre la frente y las dos tiras laterales que abrazan las mejillas.',
      tip: 'Afilá las puntitas del cabello levantando la microfibra suavemente justo al final de cada curva.',
      action: 'firme'
    },
    {
      title: 'Melena bob y puntas en tinta firme',
      instruction:
        'Repasá la silueta amplia del bob desde la coronilla hasta las puntas onduladas de abajo junto con los trazos internos de división del pelo.',
      tip: 'Hacé las líneas interiores un poquito más livianas que el contorno exterior para dar sensación de volumen.',
      action: 'firme'
    },
    {
      title: 'Hebilla estrella en tinta limpia',
      instruction:
        'Delineá con mucho cuidado los cinco picos redondeados de la hebilla de estrella respetando su inclinación sobre el costado derecho.',
      tip: 'Un trazo firme y continuo deja la estrellita súper nítida para que resalte cuando pintes.',
      action: 'firme'
    },
    {
      title: 'Cuello y mangas del buzo en tinta',
      instruction:
        'Terminá el entintado repasando el cuello acanalado con sus rayitas cortas, las curvas de los hombros y las dos líneas de las mangas.',
      tip: '¡Último trazo de tinta! Esperá unos segundos a que seque bien antes de pasar la goma.',
      action: 'firme'
    },
    {
      title: 'Limpieza de guías y grafito',
      instruction:
        'Pasá la goma blanca con suavidad sobre toda la hoja para retirar las líneas celestes y los restos de lápiz hasta dejar solo la tinta limpia.',
      tip: 'Sostené la hoja firme con la otra mano para que no se doble al borrar cerca de las puntas del pelo.',
      action: 'goma'
    },
    {
      title: 'Piel suave, rubor, orejas y cuello',
      instruction:
        'Pintá la carita y la frente en tono piel muy clarito, sumá sombrita durazno suave en las orejas y el cuello, y difuminá un rubor rosado sobre las mejillas.',
      tip: 'Dejá sin pintar la parte blanca de los ojos: el papel crema hace que la mirada se vea fresca y luminosa.',
      action: 'color'
    },
    {
      title: 'Ojos degradados marrón y dorado',
      instruction:
        'Rellená los iris combinando marrón chocolate en la parte de arriba con ámbar doradito bien luminoso abajo, rodeando con cuidado los brillos blancos.',
      tip: 'Degradar de oscuro arriba hacia claro abajo genera esa profundidad cálida típica de los ojos chibi.',
      action: 'color'
    },
    {
      title: 'Base durazno plana en el pelo',
      instruction:
        'Aplicá una primera capa pareja de color durazno suave por toda la melena, el flequillo y las puntas onduladas, sin entrar en la hebilla estrella.',
      tip: 'Hacé trazos largos siguiendo la dirección del pelo para que la base quede bien lisa y uniforme.',
      action: 'color'
    },
    {
      title: 'Sombras cálidas y brillos del bob',
      instruction:
        'Dales volumen a los mechones oscureciendo las puntas y zonas bajo el flequillo en durazno más intenso, y dejá manchitas claras redondeadas arriba como reflejos de luz.',
      tip: 'Ubicar los reflejos en forma de corona a la misma altura hace que el pelo parezca suave y sedoso.',
      action: 'color'
    },
    {
      title: 'Estrella dorada y base crema del buzo',
      instruction:
        'Pintá la hebilla estrella con amarillo cálido y sombrita miel en el borde inferior, y cubrí todo el buzo con una capa pareja de color crema clarito.',
      tip: 'El amarillo miel de la estrella combina divino con el pelo durazno y levanta enseguida el costado derecho.',
      action: 'color'
    },
    {
      title: 'Cuello beige, sombritas y toque final',
      instruction:
        'Oscurecé el cuello acanalado en beige suave, marcá las sombritas delicadas cerca de las mangas y suavizá el contraste general para cerrar la lámina.',
      tip: '¡Hermoso trabajo, Oli! Tu chibi de carita redonda ya está lista para sumarse a tu galería de personajes.',
      action: 'color'
    }
  ],
  strokes: []
};
