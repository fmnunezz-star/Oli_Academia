import type { DrawingLesson } from '../../types';

const ROBLOX_BOY_MATERIALS = [
  'Lápiz celeste o HB suave',
  'Lápiz 2B y goma blanca',
  'Microfibra o marcador negro fino',
  'Lápices o marcadores de colores'
];

const SLUG = 'chico-explorador-mochila-brujula';

/** Lección B7j: Explorador con Mochila (30 micro-pasos) */
export const B7J_LESSON: DrawingLesson = {
  id: 'roblox-chico-explorador-mochila-brujula',
  code: 'B7j',
  levelId: 'nivel-roblox-chicos',
  order: 69,
  title: 'Explorador con Mochila',
  subtitle: 'Avatar masculino Roblox con sombrero safari, brújula dorada, mochila con manta enrollada y botas de trekking',
  emoji: '🧭',
  category: 'roblox-chicos',
  difficulty: 'Avanzado',
  durationMinutes: 26,
  materials: ROBLOX_BOY_MATERIALS,
  coverImage: `./images/dibujo/roblox/${SLUG}-paso-30.webp`,
  stepImages: Array.from({ length: 30 }, (_, i) => `./images/dibujo/roblox/${SLUG}-paso-${i + 1}.webp`),
  steps: [
    {
      title: 'Contorno guía de la cabeza',
      instruction:
        'Trazá con lápiz celeste un rectángulo ancho redondeado para la cabeza del explorador, reservando buen margen arriba para la copa del sombrero safari.',
      tip: 'No subas demasiado la cabeza: la mochila y la manta ocupan espacio detrás de los hombros.',
      action: 'suave'
    },
    {
      title: 'Eje facial y volumen pelirrojo',
      instruction:
        'Marcá la línea vertical central y apoyá sobre la frente una elipse achatada para el cabello castaño cobrizo que asomará debajo del ala.',
      tip: 'Mantener el eje centrado facilita equilibrar el ala ancha del sombrero.',
      action: 'suave'
    },
    {
      title: 'Copa y ala del sombrero safari',
      instruction:
        'Dibujá encima de la cabeza un bloque curvo para la copa del sombrero y atravesá la base con una elipse ancha inclinada para el ala.',
      tip: 'Hacer el ala más ancha que la cabeza le da al instante silueta de aventurero.',
      action: 'suave'
    },
    {
      title: 'Manta, chaleco, brújula y correa',
      instruction:
        'Ubicá un cilindro largo horizontal detrás del cuello para la manta enrollada, armá el bloque del chaleco, un circulito para la brújula y la diagonal de la correa.',
      tip: 'Trazar la correa desde el hombro derecho a la cadera izquierda ordena todo el frente.',
      action: 'suave'
    },
    {
      title: 'Brazos y mochila asomando detrás',
      instruction:
        'Doblá el brazo izquierdo hacia la correa, abrí el derecho con mano en C y dibujá detrás a la derecha la curva redondeada de la mochila de lona.',
      tip: 'Mostrando un costado de la mochila detrás del torso ganás profundidad sin girar al personaje.',
      action: 'suave'
    },
    {
      title: 'Pantalones, botas y sombra base',
      instruction:
        'Bajá dos columnas anchas para los pantalones caqui con botamangas doblados y cerrá abajo con la elipse suave de sombra bajo ambas botas.',
      tip: 'Separar apenas las punteras afirma la pose entusiasta del explorador.',
      action: 'suave'
    },
    {
      title: 'Ojos verdes y sonrisa emocionada',
      instruction:
        'Con grafito definí las mejillas redondeadas, dos ojos grandes brillantes, cejas simpáticas y la boca abierta en una sonrisa lista para la aventura.',
      tip: 'Un arco suave adentro de la boca abierta transmite alegría genuina.',
      action: 'normal'
    },
    {
      title: 'Flequillo cobrizo despeinado',
      instruction:
        'Trazá mechones cortos hacia el frente y puntas alegres a los lados debajo del ala curva del sombrero safari.',
      tip: 'Curvar las puntas hacia afuera hace que el cabello se vea movido por la brisa.',
      action: 'normal'
    },
    {
      title: 'Sombrero safari con cinta',
      instruction:
        'Definí los pliegues suaves de la copa, la cinta beige que la rodea, el ojal metálico chiquito al costado y el espesor sombreado del ala ancha.',
      tip: 'Asegurate de que el ala se meta suavemente por detrás de las mechas del pelo.',
      action: 'normal'
    },
    {
      title: 'Manta enrollada con espiral',
      instruction:
        'Dibujá los dos extremos de la manta salvia que asoman detrás del cuello, la espiral enrollada del lado derecho y las tiras que la atan a la mochila.',
      tip: 'La espiral simple en la punta derecha vende al toque la idea de colchoneta de camping.',
      action: 'normal'
    },
    {
      title: 'Chaleco oliva, remera y brújula',
      instruction:
        'Armá el cuello doblado del chaleco, los dos bolsillos con solapa y botón, la remera crema debajo, el cordón fino y la brújula redonda con aguja simple (sin letras).',
      tip: 'Dejar la esfera de la brújula limpia solo con la aguja diagonal la vuelve súper clara.',
      action: 'normal'
    },
    {
      title: 'Brazo izquierdo, correa y morral',
      instruction:
        'Bocetá la manga corta izquierda con puño doblado, la mano agarrando la correa cruzada y el perfil del morral de lona cayendo junto a la cadera.',
      tip: 'Mostrá el doblez de la tapa del morral para distinguirlo de la pierna.',
      action: 'normal'
    },
    {
      title: 'Brazo derecho, mochila y mano en C',
      instruction:
        'Definí la manga derecha corta, el tirante de la mochila, la bolsa lateral asomando detrás del torso y la mano clásica Roblox en forma de C abierta.',
      tip: 'Cortá el borde de la mochila justo donde el brazo delantero pasa por delante.',
      action: 'normal'
    },
    {
      title: 'Pierna izquierda con dobladillo',
      instruction:
        'Trazá el borde recto del pantalón caqui izquierdo, el bolsillo superior sutil y el puño grueso doblado en el tobillo.',
      tip: 'Un doblez ancho en el ruedo le suma ese aire explorador súper simpático.',
      action: 'normal'
    },
    {
      title: 'Pierna derecha con dobladillo',
      instruction:
        'Completá la pierna derecha con el tiro central, el bolsillo diagonal, las arrugas suaves de la tela y el puño doblado gemelo sobre la bota.',
      tip: 'Chequeá que los dos dobladillos queden a la misma altura.',
      action: 'normal'
    },
    {
      title: 'Botas de trekking con cordones',
      instruction:
        'Cerrá la base con dos botas gruesas marrones de suela dentada, puntera redondeada y cordones cruzados sobre el empeine.',
      tip: 'Marcar pequeñas muescas en el borde inferior de la suela les da look de montaña.',
      action: 'normal'
    },
    {
      title: 'Entintado del rostro alegre',
      instruction:
        'Con microfibra negra pasá en limpio las mejillas, los ojos brillantes, las cejas expresivas y la sonrisa abierta con su lengüita.',
      tip: 'Trabajá con trazo parejo el borde superior de los ojos para destacar la mirada.',
      action: 'firme'
    },
    {
      title: 'Entintado de pelo y sombrero',
      instruction:
        'Entintá los mechones cobrizos, el ala curva del sombrero, la cinta lisa, el ojal chiquito y la copa suavemente doblada.',
      tip: 'Un trazo firme en el borde exterior del ala despega el sombrero de la hoja.',
      action: 'firme'
    },
    {
      title: 'Entintado de la manta enrollada',
      instruction:
        'Remarcá ambos lados de la manta salvia detrás de los hombros, los pliegues redondeados y la espiral del extremo derecho.',
      tip: 'Cortá el borde inferior de la manta justo en el cuello del chaleco.',
      action: 'firme'
    },
    {
      title: 'Entintado del chaleco y brújula',
      instruction:
        'Pasá en limpio el chaleco abierto, los bolsillos de solapa, los botoncitos, la remera interior, el cordón fino y la brújula con su aguja central.',
      tip: 'Usá presión liviana al entintar la agujita de la brújula para que no se empaste.',
      action: 'firme'
    },
    {
      title: 'Entintado de mochila, correa y manos',
      instruction:
        'Definí en tinta la correa diagonal, el morral izquierdo, la mano que la sujeta, la mochila trasera y el brazo derecho con su mano en C.',
      tip: 'Respetá cada cruce entre correa, chaleco y brazos para que el orden espacial sea perfecto.',
      action: 'firme'
    },
    {
      title: 'Entintado de los pantalones caqui',
      instruction:
        'Remarcá ambas piernas rectas, el tiro central, los bolsillos superiores y el espesor doblado de los dos botamangas.',
      tip: 'Dejá casi lisos los muslos para que las sombras suaves a lápiz hagan el resto.',
      action: 'firme'
    },
    {
      title: 'Entintado final de botas de trekking',
      instruction:
        'Entintá ambas botas con sus cordones cruzados, punteras firmes y suelas dentadas antes de preparar la goma.',
      tip: 'Repasá con calma las rayitas chiquitas de la suela para que queden parejas.',
      action: 'firme'
    },
    {
      title: 'Limpieza con goma blanca',
      instruction:
        'Borrá todas las líneas guía celestes y restos de grafito con suavidad hasta dejar nítido al explorador sobre el papel crema.',
      tip: 'Asegurate de limpiar bien el interior blanco de la brújula antes de colorear.',
      action: 'goma'
    },
    {
      title: 'Piel durazno y ojos verde avellana',
      instruction:
        'Coloreá la cara en durazno pastel, sumá rubor suave en las mejillas, boca coral clarito e iris verde avellana degradado con brillos limpios.',
      tip: 'El verde cálido de la mirada armoniza divino con toda la paleta safari.',
      action: 'color'
    },
    {
      title: 'Pelo cobrizo y sombrero verde oliva',
      instruction:
        'Pintá el cabello en castaño cobrizo con luces cálidas arriba, el sombrero en verde oliva salvia pastel y la cinta en beige suave.',
      tip: 'Oscurecé apenas la cara inferior del ala para proyectar sombra real sobre el pelo.',
      action: 'color'
    },
    {
      title: 'Manta enrollada verde salvia',
      instruction:
        'Rellená la manta enrollada en salvia pastel dejando sombrita dentro de la espiral derecha y detrás de las orejas del cabello.',
      tip: 'Hacer la parte alta más clara refuerza su forma cilíndrica.',
      action: 'color'
    },
    {
      title: 'Chaleco, mochila, brújula y brazos',
      instruction:
        'Pintá el chaleco en verde oliva suave, la remera en crema, la mochila, correa y morral en marrón canela, la brújula en dorado miel y la piel de ambos brazos y manos.',
      tip: 'Dejá un brillo mínimo en el aro metálico de la brújula para que parezca latón real.',
      action: 'color'
    },
    {
      title: 'Pantalones caqui con dobladillo',
      instruction:
        'Coloreá ambos pantalones en tono caqui beige parejo, marcando sombras suaves bajo el chaleco, entre las piernas y sobre los dobladillos.',
      tip: 'Dejar los dobladillos apenas más claros separa muy bien el pantalón de las botas.',
      action: 'color'
    },
    {
      title: 'Botas cacao y sombra del piso',
      instruction:
        'Pintá las botas de trekking en marrón cacao con suelas más oscuras y luces suaves en las punteras, y completá el óvalo del suelo con grafito horizontal.',
      tip: 'Con esos tonos naturaleza listos, tu explorador Roblox quedó listo para salir de aventura.',
      action: 'color'
    }
  ],
  strokes: []
};
