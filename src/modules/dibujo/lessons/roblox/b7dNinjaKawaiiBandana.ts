import type { DrawingLesson } from '../../types';

const ROBLOX_BOY_MATERIALS = [
  'Lápiz celeste o HB suave',
  'Lápiz 2B y goma blanca',
  'Microfibra o marcador negro fino',
  'Lápices o marcadores de colores'
];

const SLUG = 'chico-ninja-kawaii-bandana';

/** Lección B7d: Ninja Kawaii con Bandana (30 micro-pasos) */
export const B7D_LESSON: DrawingLesson = {
  id: 'roblox-chico-ninja-kawaii-bandana',
  code: 'B7d',
  levelId: 'nivel-roblox-chicos',
  order: 63,
  title: 'Ninja Kawaii con Bandana',
  subtitle: 'Avatar masculino Roblox en pose de acción con bandana índigo, túnica cruzada, faja coral y pergamino',
  emoji: '🥷',
  category: 'roblox-chicos',
  difficulty: 'Intermedio',
  durationMinutes: 24,
  materials: ROBLOX_BOY_MATERIALS,
  coverImage: `./images/dibujo/roblox/${SLUG}-paso-30.webp`,
  stepImages: Array.from({ length: 30 }, (_, i) => `./images/dibujo/roblox/${SLUG}-paso-${i + 1}.webp`),
  steps: [
    {
      title: 'Bloque guía de la cabeza',
      instruction:
        'Trazá con lápiz celeste un rectángulo redondeado amplio en el centro superior para la cabeza del chico ninja, cuidando de dejar buen aire hacia la derecha.',
      tip: 'Ese margen extra te guarda lugar para las cintas flotantes de la bandana y el pergamino.',
      action: 'suave'
    },
    {
      title: 'Eje, pelo en puntas y bandana',
      instruction:
        'Marcá la vertical central, sumá un óvalo grande arriba para el cabello despeinado en puntas y atravesá la frente con una banda levemente inclinada.',
      tip: 'Inclinar la bandana unos pocos grados le aporta muchísima energía a la pose de acción.',
      action: 'suave'
    },
    {
      title: 'Cintas al viento y pergamino',
      instruction:
        'Extendé dos líneas curvas onduladas saliendo de la bandana hacia la derecha y apoyá detrás del hombro un cilindro corto inclinado para el pergamino.',
      tip: 'Alterná las curvas de ambas cintas para que parezca que sopla viento fresco.',
      action: 'suave'
    },
    {
      title: 'Torso, faja y brazos en guardia',
      instruction:
        'Armá la caja del kimono con una tira en la cintura para la faja, levantá la cápsula del brazo izquierdo al frente y bajá el brazo derecho flexionado.',
      tip: 'Poner un puño adelante y el otro cerca de la cintura ya arma la clásica guardia ninja.',
      action: 'suave'
    },
    {
      title: 'Piernas abiertas en postura firme',
      instruction:
        'Bajá dos bloques gruesos bastante separados formando una base triangular estable sobre el papel.',
      tip: 'Las piernas abiertas equilibran el movimiento de las cintas y le dan carácter simpático.',
      action: 'suave'
    },
    {
      title: 'Vendas de tobillo y sombra base',
      instruction:
        'Encerrá la zona inferior de cada pierna con una cajita corta para las vendas crema y trazá debajo la sombra elíptica amplia del suelo.',
      tip: 'El pie derecho queda apenas más abajo que el izquierdo por la perspectiva dinámica.',
      action: 'suave'
    },
    {
      title: 'Ojos turquesa y sonrisa decidida',
      instruction:
        'Con grafito definí el contorno tierno de las mejillas, dos ojos grandes brillantes con cejas apenas inclinadas y una sonrisa cortita llena de ánimo.',
      tip: 'Inclinar solo un poquito las cejas hacia el centro logra un aire valiente sin perder lo kawaii.',
      action: 'normal'
    },
    {
      title: 'Puntas rebeldes del pelo oscuro',
      instruction:
        'Dibujá mechones puntiagudos desparejos abriéndose desde la coronilla hacia arriba y a los lados por encima de la cinta de tela.',
      tip: 'Usá curvas firmes con terminaciones en pico para marcar el contraste del estilo anime.',
      action: 'normal'
    },
    {
      title: 'Bandana, placa lisa y colitas',
      instruction:
        'Completá la banda índigo alrededor de la frente, la placa plateada curva con cuatro remaches chiquitos (totalmente lisa, sin letras) y las dos tiras onduladas.',
      tip: 'Dejar la placa metálica limpia y lisa respeta el diseño original y destaca los brillos.',
      action: 'normal'
    },
    {
      title: 'Pergamino enrollado con lacito',
      instruction:
        'Definí el extremo espiralado del pergamino que asoma detrás del hombro derecho, sus líneas de madera suave y el nudo del cordón que lo ata.',
      tip: 'Una espiral cortita adentro del óvalo superior alcanza para que se entienda al instante.',
      action: 'normal'
    },
    {
      title: 'Kimono cruzado con solapa',
      instruction:
        'Trazá el escote en V cruzando el lado izquierdo sobre el derecho, las costuras rectas del frente y el ancho del borde azul oscuro.',
      tip: 'Recordá respetar ese cruce clásico del kimono para que la prenda luzca prolija.',
      action: 'normal'
    },
    {
      title: 'Faja coral atada al frente',
      instruction:
        'Dibujá el cinto ancho alrededor de la cintura, el nudo central redondeado y las dos puntas de tela coral cayendo con pliegues sobre la cadera.',
      tip: 'Soltá apenas los extremos de la faja sobre el pantalón para transmitir movimiento.',
      action: 'normal'
    },
    {
      title: 'Puño izquierdo en perspectiva',
      instruction:
        'Armá la manga ancha izquierda con su puño doblado y el cubo biselado del brazo y puño adelantado mirando en tres dimensiones.',
      tip: 'Mostrar la cara cuadrada del frente y el costado del puño acentúa el estilo Roblox.',
      action: 'normal'
    },
    {
      title: 'Brazo derecho y puño junto al torso',
      instruction:
        'Bocetá la manga derecha doblada con su banda oscura y el segundo puño cúbico colocado justo delante de la faja derecha.',
      tip: 'Mantené las esquinas ligeramente suavizadas para que los puños se sientan tiernos.',
      action: 'normal'
    },
    {
      title: 'Pantalón ninja y vendas cruzadas',
      instruction:
        'Definí el volumen amplio de ambas piernas grises con pliegues suaves en las rodillas y dibujá las tiras diagonales superpuestas en los dos tobillos.',
      tip: 'Alterná diagonales suaves hacia izquierda y derecha para simular las vendas enrolladas.',
      action: 'normal'
    },
    {
      title: 'Zapatos ninja redondeados',
      instruction:
        'Cerrá ambos pies con calzado oscuro bajo, suela fina marcada y una curvita frontal tipo tabi bien apoyada dentro del óvalo base.',
      tip: 'Respetá la leve diferencia de altura entre los dos pies para mantener la profundidad.',
      action: 'normal'
    },
    {
      title: 'Entintado del rostro y la mirada',
      instruction:
        'Con microfibra negra pasá en limpio las mejillas, las cejas expresivas, el contorno grueso superior de los ojos, los iris y la sonrisa.',
      tip: 'Dejá una rayita blanca adentro de cada ojo para que el turquesa resalte después.',
      action: 'firme'
    },
    {
      title: 'Entintado de pelo, bandana y cintas',
      instruction:
        'Entintá cada mecha en punta, la banda de tela con sus arruguitas, la placa lisa con los cuatro remaches y las dos cintas flotantes.',
      tip: 'Hacé el trazo de las cintas con un solo movimiento continuo para que luzcan livianas.',
      action: 'firme'
    },
    {
      title: 'Entintado del kimono y pergamino',
      instruction:
        'Repasá la espiral del pergamino, su lacito, las solapas cruzadas en V del kimono y las arrugas sutiles cerca de los hombros.',
      tip: 'Frená la microfibra cuando la manga o el puño tapen el borde del torso.',
      action: 'firme'
    },
    {
      title: 'Entintado del brazo y puño izquierdo',
      instruction:
        'Definí en tinta el borde de la manga levantada, el puño doble en ángulo y las aristas biseladas de la mano bloqueada.',
      tip: 'Usá trazos rectos y limpios en las caras del cubo para lograr un look súper Roblox.',
      action: 'firme'
    },
    {
      title: 'Entintado del brazo y puño derecho',
      instruction:
        'Entintá la manga derecha doblada, su puño azul oscuro y las tres caras visibles del puño derecho adelantado.',
      tip: 'Interrumpí la línea de la faja justo detrás del puño para reforzar la superposición.',
      action: 'firme'
    },
    {
      title: 'Entintado de la faja coral',
      instruction:
        'Pasá en limpio el nudo central, los pliegues horizontales de la cintura y las dos puntas sueltas de la faja cayendo hacia abajo.',
      tip: 'Dejá un bordecito sutil en los dobleces para dar sensación de tela doblada.',
      action: 'firme'
    },
    {
      title: 'Entintado de pantalón, vendas y pies',
      instruction:
        'Remarcá ambas piernas del pantalón ninja, los cruces diagonales de las vendas y el contorno firme de los zapatos oscuros.',
      tip: 'Revisá que las suelas cierren prolijas antes de borrar el lápiz base.',
      action: 'firme'
    },
    {
      title: 'Limpieza con goma blanca',
      instruction:
        'Borrá suavemente todas las guías celestes y el grafito residual hasta dejar el contorno ninja nítido sobre el fondo crema.',
      tip: 'Esperá un segundo extra si pasaste varias veces la tinta sobre el cabello oscuro.',
      action: 'goma'
    },
    {
      title: 'Piel durazno y ojos turquesa',
      instruction:
        'Coloreá la cara y el cuello en durazno pastel, aplicá rubor suave en las mejillas y rellená los iris en celeste turquesa brillante con luz abajo.',
      tip: 'Un degradado sutil más oscuro arriba vuelve la mirada mucho más viva.',
      action: 'color'
    },
    {
      title: 'Pelo carbón y bandana índigo',
      instruction:
        'Pintá el cabello en gris carbón suave con brillos claros arriba, la bandana y sus cintas en azul índigo polvoriento y la placa en gris plata con brillo diagonal.',
      tip: 'No aprietes negro puro en el pelo para que sigan leyéndose todos los mechones en tinta.',
      action: 'color'
    },
    {
      title: 'Kimono azul pizarra y pergamino',
      instruction:
        'Rellená el cuerpo del kimono en azul grisáceo pastel, las solapas y puños en azul oscuro, y el pergamino trasero en beige cálido con su cordón marrón.',
      tip: 'Dejá las zonas superiores de los hombros apenas más claras para destacar el volumen.',
      action: 'color'
    },
    {
      title: 'Puños cálidos y sombreado',
      instruction:
        'Pintá ambos puños cuadrados en tono piel durazno dejando la cara superior más clara y la cara lateral en sombra suave para reforzar el efecto 3D.',
      tip: 'Ese juego de luz en tres caras es el secreto para que los bloques Roblox se vean geniales.',
      action: 'color'
    },
    {
      title: 'Faja coral y pantalón pizarra',
      instruction:
        'Coloreá la faja y su nudo en rojo coral pastel suave, y rellená las dos piernas del pantalón en gris pizarra profundo con trazos inclinados parejos.',
      tip: 'El acento coral encendido frente al azul frío le da un equilibrio precioso al traje.',
      action: 'color'
    },
    {
      title: 'Vendas crema, calzado y sombra',
      instruction:
        'Pintá las vendas de los tobillos en crema sombreado con beige, los zapatos en azul marino suave y completá el óvalo del suelo con grafito horizontal.',
      tip: 'Dejá la parte central del piso apenas más oscura justo bajo las suelas.',
      action: 'color'
    }
  ],
  strokes: []
};
