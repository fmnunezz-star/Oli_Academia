import type { DrawingLesson } from '../../types';

const ROBLOX_SCENE_MATERIALS = [
  'Lápiz celeste o HB suave',
  'Lápiz 2B y goma blanca',
  'Microfibra o marcador negro fino',
  'Lápices o marcadores de colores'
];

const SLUG = 'escena-heladeria-camion-pastel';

/** Lección B10h: Camión Heladero Pastel (30 micro-pasos) */
export const B10H_LESSON: DrawingLesson = {
  id: 'roblox-escena-heladeria-camion-pastel',
  code: 'B10h',
  levelId: 'nivel-roblox-escenas',
  order: 97,
  title: 'Camión Heladero Pastel',
  subtitle: 'Camioneta vintage menta y crema con helado gigante en el techo, toldo rosa, farol y nena con cucurucho',
  emoji: '🍦',
  category: 'roblox-escenas',
  difficulty: 'Intermedio',
  durationMinutes: 28,
  materials: ROBLOX_SCENE_MATERIALS,
  coverImage: `./images/dibujo/roblox/${SLUG}-paso-30.webp`,
  stepImages: Array.from({ length: 30 }, (_, i) => `./images/dibujo/roblox/${SLUG}-paso-${i + 1}.webp`),
  steps: [
    {
      title: 'Esquina empedrada en perspectiva',
      instruction:
        'Con lápiz celeste suave dibujá el rombo amplio de la vereda flotante y bajá tres líneas cortas verticales para cerrar el corte de tierra debajo.',
      tip: 'Dejá bastante margen arriba del rombo para el gran cucurucho del techo.',
      action: 'suave'
    },
    {
      title: 'Caja principal del camión heladero',
      instruction:
        'Ubicá un prisma rectangular grande inclinado sobre el centro del patio separando el frente del vehículo del lateral largo de atención.',
      tip: 'Mantené las líneas superiores e inferiores bien paralelas para lograr un camión sólido.',
      action: 'suave'
    },
    {
      title: 'Ruedas redondas y toldo lateral',
      instruction:
        'Marcá dos óvalos firmes para las llantas en el lado visible y sacá un plano inclinado chiquito a la derecha para el toldo de la ventanilla.',
      tip: 'Las ruedas tienen que quedar aplastadas siguiendo el ángulo del suelo.',
      action: 'suave'
    },
    {
      title: 'Helado gigante sobre el techo',
      instruction:
        'Inclinado arriba del techo trazá un triángulo largo para el cono de galleta y encima un óvalo alto terminado en rulito para el helado cremoso.',
      tip: 'Darle un poquito de inclinación al helado lo vuelve súper simpático y llamativo.',
      action: 'suave'
    },
    {
      title: 'Farol, banquito y cartel con ícono',
      instruction:
        'Levantá una vertical fina a la izquierda para el farol vintage, un óvalo bajo frente al mostrador para el banquito y un triángulo para el cartel caballete.',
      tip: 'Estos tres accesorios chicos rodean el camión y completan la escena de barrio.',
      action: 'suave'
    },
    {
      title: 'Avatar Roblox disfrutando su helado',
      instruction:
        'Delante de la ventanilla ubicá la cabeza redondita y el cuerpo cuadrado del personaje sosteniendo un cucurucho pequeño en la mano.',
      tip: 'Compará su estatura con la ventanilla para que el camión se sienta de escala real.',
      action: 'suave'
    },
    {
      title: 'Cucurucho de galleta y crema en espiral',
      instruction:
        'Con grafito dibujá el tramado en rombos sobre el cono, el borde ondulado de galleta, las vueltas suaves de crema derritiéndose y el palito de apoyo.',
      tip: 'Incliná la red de galleta siguiendo el eje del cono para que se vea redondo.',
      action: 'normal'
    },
    {
      title: 'Frente del camión, parabrisas y faros',
      instruction:
        'Definí el doble parabrisas con reflejo, los dos asientos adentro, el volante, la parrilla delantera, los faritos redondos y la patente en blanco sin letras.',
      tip: 'Dejar la patente vacía mantiene el dibujo limpio y sin texto.',
      action: 'normal'
    },
    {
      title: 'Lateral con corazones, toldo y dulces',
      instruction:
        'Armá la puerta de la cabina con espejo, el toldo rayado festoneado, el mostrador de madera con dos cucuruchos y dos paletas adentro, y confites y corazones.',
      tip: 'Esparcí las chispitas de colores en el techo y la trompa sin saturar.',
      action: 'normal'
    },
    {
      title: 'Farol de calle y arbusto florido',
      instruction:
        'Completá el farol clásico con su lámpara hexagonal encendida, la base torneada y el arbusto esponjoso con florcitas detrás.',
      tip: 'Una curva leve en la base del farol le aporta aire retro adorable.',
      action: 'normal'
    },
    {
      title: 'Banquito redondo frente al mostrador',
      instruction:
        'Dibujá el asiento acolchado circular y las cuatro patitas de madera apenas abiertas hacia afuera para que apoye firme sobre los adoquines.',
      tip: 'Dejá que las dos patas traseras se vean apenas más cortas en perspectiva.',
      action: 'normal'
    },
    {
      title: 'Detalles de la nena con cucurucho',
      instruction:
        'Bocetá su melena larga ondulada, su sonrisa feliz, el buzo pastel, la pollerita con volados, las piernas bloque y el heladito en espiral en su mano.',
      tip: 'Mantené las dos manos suaves y claras alrededor del cono diminuto.',
      action: 'normal'
    },
    {
      title: 'Cartel de helado y macetita verde',
      instruction:
        'Terminá el caballete de madera dibujando únicamente el ícono de un cucurucho —sin letras— y sumá la plantita en maceta al costado derecho.',
      tip: 'Un ícono bien centrado en el cartel se entiende mucho mejor que cualquier palabra.',
      action: 'normal'
    },
    {
      title: 'Empedrado de la plaza y pasto de borde',
      instruction:
        'Dividí el suelo alrededor del camión en adoquines suaves paralelos a la isla y reservá esquinas irregulares de césped en el frente y los costados.',
      tip: 'Hacé coincidir las juntas del empedrado con la dirección de las ruedas.',
      action: 'normal'
    },
    {
      title: 'Corte de tierra y sombra proyectada',
      instruction:
        'Dibujá los mechones de pasto colgando, la tierra con piedritas en los lados inferiores y la sombra pareja debajo de la plataforma.',
      tip: 'Sombrear suavemente bajo el chasis y las ruedas asienta el camión con realismo.',
      action: 'normal'
    },
    {
      title: 'Ajuste final de confites y ruedas',
      instruction:
        'Repasá las tazas centrales de las dos llantas, la línea divisoria del techo y la simetría de los faritos antes de comenzar la tinta.',
      tip: 'Verificá que el parabrisas y la ventanilla lateral respeten la misma altura.',
      action: 'normal'
    },
    {
      title: 'Entintado del helado gigante',
      instruction:
        'Con microfibra negra repasá en limpio las vueltas esponjosas de crema, la gota derretida y el tramado del cucurucho dejando líneas suaves en los pliegues.',
      tip: 'Un trazo apenas más delgado en la red de la galleta evita que se vea oscura.',
      action: 'firme'
    },
    {
      title: 'Entintado de la cabina y el frente',
      instruction:
        'Pasá en limpio las líneas rectas del techo, parabrisas, espejos, parrilla, faros, paragolpes y rueda delantera.',
      tip: 'Dejá finitas las líneas del interior de la cabina para dar sensación de vidrio transparente.',
      action: 'firme'
    },
    {
      title: 'Entintado del lateral y ventanilla dulce',
      instruction:
        'Entintá las ondas del toldo rosa, la madera del mostrador, los heladitos y paletas de adentro, la rueda trasera y el contorno de los corazones.',
      tip: 'Dejá las chispitas de colores sin borde negro para que luzcan más alegres al pintar.',
      action: 'firme'
    },
    {
      title: 'Entintado del farol, cartel y maceta',
      instruction:
        'Repasá el farol oscuro, el arbusto florido izquierdo, el caballete con su heladito y la maceta con hojitas del extremo derecho.',
      tip: 'Frená cada trazo limpiamente donde el arbusto toca la trompa del camión.',
      action: 'firme'
    },
    {
      title: 'Entintado del banquito y el avatar',
      instruction:
        'Pasá en limpio las cuatro patas del banquito redondo y toda la figura dulce del personaje sosteniendo su cono pastel.',
      tip: 'Trabajá despacito alrededor de la carita y la sonrisa.',
      action: 'firme'
    },
    {
      title: 'Entintado de adoquines y bordes verdes',
      instruction:
        'Repasá con trazo liviano los adoquines del patio y las curvas frescas de los bordes de césped alrededor de la vereda.',
      tip: 'Dejar la línea del piso finita permite que el camión menta domine la composición.',
      action: 'firme'
    },
    {
      title: 'Entintado final de la tierra flotante',
      instruction:
        'Cerrá la tinta marcando las vetas principales y piedritas del borde de tierra sin entintar la sombra exterior sobre el papel.',
      tip: 'Repasá una vez más las esquinas inferiores para cerrar bien todo el diorama.',
      action: 'firme'
    },
    {
      title: 'Limpieza con goma de líneas guía',
      instruction:
        'Con la goma blanca eliminá las guías celestes y todo el grafito viejo hasta dejar el camión reluciente sobre papel crema.',
      tip: 'Tené cuidado al borrar cerca de la crema blanca del helado gigante.',
      action: 'goma'
    },
    {
      title: 'Helado gigante de vainilla y frutilla',
      instruction:
        'Pintá las franjas de la crema en blanco vainilla y rosa frutilla suave, sombreá en rosado bajo cada rulo y dale miel dorada al cono de galleta.',
      tip: 'Dejar brillo crema arriba de cada vuelta lo hace ver súper tentador.',
      action: 'color'
    },
    {
      title: 'Camión menta y crema con chispitas',
      instruction:
        'Coloreá la parte baja y el techo en verde menta pastel, la franja alta en crema tibio, rayas rosa y blanco en el toldo y chispitas multicolores.',
      tip: 'Sombreá gris suave los neumáticos y la parrilla delantera para contrastar con los tonos pastel.',
      action: 'color'
    },
    {
      title: 'Farol, caballete y plantita',
      instruction:
        'Rellená el farol en gris grafito con luz amarilla tibia, los arbustos en verde pastel, la pizarra en gris suave con cono rosa y la maceta en terracota.',
      tip: 'Ese puntito amarillo en la lámpara equilibra los tonos dulces del camión.',
      action: 'color'
    },
    {
      title: 'Banquito rosa y avatar pastel',
      instruction:
        'Dale rosa bebé al asiento del banquito y madera a sus patas, pelo blanco sombreado al avatar, buzo rosa, pollera blanca y un cucurucho a juego.',
      tip: 'Degradá un poquito el rubor en sus mejillas para resaltar su expresión feliz.',
      action: 'color'
    },
    {
      title: 'Adoquines neutros y parches de pasto',
      instruction:
        'Pintá las piedras del patio alternando arena clarita y gris tibio y rellená las esquinas verdes en verde manzana pastel suave.',
      tip: 'Dejar el empedrado desaturado hace que el camión menta y el helado rosa brillen.',
      action: 'color'
    },
    {
      title: 'Tierra cacao y sombra final',
      instruction:
        'Completá el espesor inferior en marrón tierra cálido y repasá con grafito suave horizontal la sombra debajo de la base flotante.',
      tip: 'Asegurate de que las sombras de las ruedas y del banquito apoyen directo en el suelo.',
      action: 'color'
    }
  ],
  strokes: []
};
