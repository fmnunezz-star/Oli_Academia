import type { DrawingLesson } from '../../types';

const ROBLOX_AVATAR_MATERIALS = [
  'Lápiz celeste o HB suave',
  'Lápiz 2B y goma blanca',
  'Microfibra o marcador negro fino',
  'Lápices o marcadores de colores'
];

const SLUG = 'estrella-y2k-denim';

/** Lección B2g: Estrella Y2K en Denim (promovida desde B2-7 · 30 micro-pasos) */
export const B2G_LESSON: DrawingLesson = {
  id: 'roblox-estrella-y2k-denim',
  code: 'B2g',
  levelId: 'nivel-roblox-avatares',
  order: 17,
  title: 'Estrella Y2K en Denim',
  subtitle: 'Avatar Y2K con mechones rubios, broches de estrella, campera de jean corta, bolso estrella y calentadores',
  emoji: '⭐',
  category: 'roblox-avatares',
  difficulty: 'Base',
  durationMinutes: 22,
  materials: ROBLOX_AVATAR_MATERIALS,
  coverImage: `./images/dibujo/roblox/${SLUG}-paso-30.webp`,
  stepImages: Array.from({ length: 30 }, (_, i) => `./images/dibujo/roblox/${SLUG}-paso-${i + 1}.webp`),
  steps: [
    {
      title: 'Óvalo de la cabeza y eje centrado',
      instruction:
        'Con lápiz celeste trazá el eje vertical justo al medio de la hoja y dibujá arriba un óvalo ancho redondeado para la cabeza frontal del avatar Y2K.',
      tip: 'Dejá bastante espacio a la izquierda para el brazo saludando y abajo para los calentadores mullidos.',
      action: 'suave'
    },
    {
      title: 'Cruz facial, ojos y línea de hombros',
      instruction:
        'Marcá la línea horizontal de los ojos a mitad de la cabeza, dos círculos simétricos, la guía chiquita de la sonrisa y una recta pareja para los hombros.',
      tip: 'Mantener la carita frontal y despejada permite destacar mejor las estrellitas del pelo.',
      action: 'suave'
    },
    {
      title: 'Campera corta, pollera y base del piso',
      instruction:
        'Debajo planteá un bloque corto para la campera bomber, un trapecio acampanado para la pollera tableada de jean y un óvalo horizontal amplio abajo para apoyar los pies.',
      tip: 'Hacé el bloque de la campera bien cortito para dejar asomar la franja de la cintura Y2K.',
      action: 'suave'
    },
    {
      title: 'Brazo saludando y brazo relajado',
      instruction:
        'Levantá el brazo izquierdo con una herradura C abierta hacia arriba y bajá el brazo derecho en diagonal hacia afuera con su mano C orientada hacia abajo.',
      tip: 'Esta postura clásica asimétrica hace que el personaje se vea amigable y listo para la foto.',
      action: 'suave'
    },
    {
      title: 'Piernas Roblox, calentadores y zapatillas',
      instruction:
        'Bajá dos prismas sólidos firmes, reservá el tercio inferior para dos tubos arrugados de calentadores y cerrá abajo con bloques gruesos para las zapatillas.',
      tip: 'Separá levemente la base de ambos pies para lograr un apoyo seguro dentro de la sombra.',
      action: 'suave'
    },
    {
      title: 'Melena ondulada, broches y bolso estrella',
      instruction:
        'Envolvé la cabeza con el arco de la melena hasta los hombros, ubicá pares de estrellitas a los lados de la frente y trazá la diagonal hacia una estrella grande en la cadera derecha.',
      tip: 'Plantear la estrella del bolso desde el inicio te ayuda a calcular su tamaño exacto junto a la pollera.',
      action: 'suave'
    },
    {
      title: 'Mejillas suaves y ojos color miel',
      instruction:
        'Con grafito definí el contorno redondeado de la cara y dibujá dos ojos grandes con pestañas gruesas arriba, iris amplios y dos circulitos de luz blanca.',
      tip: 'Mantené las dos pupilas alineadas hacia el frente para lograr una mirada cálida y serena.',
      action: 'normal'
    },
    {
      title: 'Cejas delicadas, rubor y sonrisa tranquila',
      instruction:
        'Sumá dos cejas suaves y arqueadas, rayitas chiquitas de rubor bajo las pestañas y una curvita corta y dulce para la sonrisa.',
      tip: 'Una sonrisa simple combina genial con las líneas limpias y geométricas del estilo Y2K.',
      action: 'normal'
    },
    {
      title: 'Flequillo suave y dos mechones claros',
      instruction:
        'Trazá un flequillo partido y esponjoso sobre la frente y enmarcá ambos lados de las mejillas con dos mechones gruesos que se curvan suavemente hacia adentro.',
      tip: 'Esos dos mechones frontales van a ir pintados en rubio crema para recrear el toque Y2K.',
      action: 'normal'
    },
    {
      title: 'Melena castaña ondulada a los hombros',
      instruction:
        'Completá las ondas sueltas que caen por detrás de las orejas hasta rozar la campera, sacando algunas puntas ligeras hacia afuera a ambos lados.',
      tip: 'Alterná ondas suaves y picos abiertos para darle naturalidad a la melena media.',
      action: 'normal'
    },
    {
      title: 'Hebillas de estrella y trabita dorada',
      instruction:
        'Dibujá una estrella grande y una chiquita a cada lado de la frente respetando las cinco puntas parejas, más una hebilla ovalada chiquita bajo la estrella derecha.',
      tip: 'Incliná apenas cada estrella acompañando la forma curva de la cabeza.',
      action: 'normal'
    },
    {
      title: 'Manos C y mangas de la campera',
      instruction:
        'Detallá ambas manos C con su grosor interior tridimensional y trazá las mangas celestes redondeadas con sus puños tejidos y costuras curvas.',
      tip: 'Agregá dos o tres arruguitas suaves cerca de los codos para dar sensación de tela acolchada.',
      action: 'normal'
    },
    {
      title: 'Remera blanca, estrella y campera abierta',
      instruction:
        'Dibujá la remera corta de adentro con una estrella central de cinco puntas, la campera bomber abierta con su cierre vertical, bolsillos laterales y faja acanalada.',
      tip: 'Acordate de dibujar la tirita de la bandolera cruzando en diagonal justo por delante de la remera.',
      action: 'normal'
    },
    {
      title: 'Pollera de jean, cinturón y bolso estrella',
      instruction:
        'Construí el cinturón con hebilla cuadrada con estrella adentro, las tablas acampanadas de la pollera de denim y el bolso peluchito en forma de estrella apoyado en la cadera derecha.',
      tip: 'Redondeá levemente las cinco puntas del bolso estrella para que parezca blandito y de peluche.',
      action: 'normal'
    },
    {
      title: 'Piernas sólidas y calentadores arrugados',
      instruction:
        'Trazá los contornos firmes de ambos muslos y dibujá los calentadores tejidos con pliegues horizontales suaves y caídos alrededor de los tobillos.',
      tip: 'Variar el tamaño de cada arruga evita que los calentadores parezcan resortes rígidos.',
      action: 'normal'
    },
    {
      title: 'Zapatillas Y2K y óvalo de sombra',
      instruction:
        'Cerrá abajo con las zapatillas blancas de suela gruesa, recortes laterales y cordones sencillos, sumando la guía horizontal de la sombra en el suelo.',
      tip: 'La zapatilla izquierda se abre apenas en ángulo mientras la derecha mira casi de frente.',
      action: 'normal'
    },
    {
      title: 'Entintado de rostro y ojos miel',
      instruction:
        'Con microfibra negra pasá en limpio las pestañas, los iris con sus brillos, las cejas delicadas, la sonrisa dulce y la curva limpia de las mejillas.',
      tip: 'Mantené el grosor más marcado arriba de cada ojo para enmarcar enseguida la mirada.',
      action: 'firme'
    },
    {
      title: 'Entintado del flequillo y melena',
      instruction:
        'Repasá en limpio los mechones del flequillo, los dos mechones frontales gruesos y las ondas laterales afinando la punta al terminar cada mecha.',
      tip: 'Dejá espacios prolijos alrededor de las hebillas de estrella para no encimar tinta negra.',
      action: 'firme'
    },
    {
      title: 'Entintado de estrellas y hebillas',
      instruction:
        'Definí con trazo nítido las cuatro estrellas de cinco puntas y la trabita ovalada en el pelo usando una presión pareja y controlada.',
      tip: 'Girá un poquito la hoja en las puntas de las estrellas si te resulta más fácil cerrarlas parejas.',
      action: 'firme'
    },
    {
      title: 'Entintado de manos C y campera bomber',
      instruction:
        'Entintá ambas manos C, los puños acanalados, el cierre y bolsillos de la campera corta y la tirita diagonal de la bandolera.',
      tip: 'Recordá frenar la línea de la remera donde cruza la correa del bolso estrella.',
      action: 'firme'
    },
    {
      title: 'Entintado de remera y bolso estrella',
      instruction:
        'Pasá en limpio la estrella central de la remera y el contorno esponjoso del bolso estrella con su cierre superior y la sombra de la correa.',
      tip: 'Una línea apenas ondulada en el borde del bolso sugiere enseguida textura suave de peluche.',
      action: 'firme'
    },
    {
      title: 'Entintado de pollera y cinturón',
      instruction:
        'Remarcá el cinturón con su hebilla de estrella, cada una de las tablas ordenadas de la pollera y el borde inferior escalonado en abanico.',
      tip: 'Trazá primero la curva del borde inferior para decidir hasta dónde baja cada pliegue.',
      action: 'firme'
    },
    {
      title: 'Entintado de piernas, calentadores y calzado',
      instruction:
        'Cerrá el entintado con las piernas sólidas, los pliegues mullidos de los calentadores y las zapatillas gruesas con sus cordones y franjas laterales.',
      tip: 'Usá trazo firme y continuo en las suelas para apoyar bien la silueta completa.',
      action: 'firme'
    },
    {
      title: 'Borrado total de las líneas celestes',
      instruction:
        'Con la goma blanca limpiá todas las líneas guía celestes y restos de lápiz hasta dejar el dibujo impecable y listo para pintar.',
      tip: 'Revisá el interior del bolso estrella y la remera blanca para que queden bien luminosos.',
      action: 'goma'
    },
    {
      title: 'Piel durazno, rubor y ojos miel',
      instruction:
        'Pintá la piel clara de rostro, ombligo visible, manos y muslos, sumá rubor suave en mejillas y coloreá los iris en marrón miel con degradé cálido.',
      tip: 'Dejá blancos los reflejos redondos y un arco inferior más dorado para darle brillo de gema.',
      action: 'color'
    },
    {
      title: 'Melena castaña y mechones rubios Y2K',
      instruction:
        'Coloreá la melena en castaño dorado suave dejando los dos mechones frontales en rubio crema luminoso, y marcá una franja de luz sobre la copa.',
      tip: 'Ese contraste de mechones rubios enmarcando el rostro es la firma clásica de la estética Y2K.',
      action: 'color'
    },
    {
      title: 'Hebillas amarillas y celestes',
      instruction:
        'Pintá las dos estrellas grandes del pelo en amarillo manteca, las dos chicas en celeste cielo y la trabita ovalada en dorado suave.',
      tip: 'Mantené las estrellas bien limpias y brillantes sin sombras pesadas para que destaquen.',
      action: 'color'
    },
    {
      title: 'Campera celeste, estrella y bolso crema',
      instruction:
        'Rellená la campera corta en celeste pastel con sombreados en los pliegues, pintá la estrella de la remera en amarillo y dejá el bolso estrella en crema mullido.',
      tip: 'Una sombra gris cálida en el borde inferior del bolso estrella lo hace ver super esponjoso.',
      action: 'color'
    },
    {
      title: 'Pollera de jean, calentadores y zapatillas',
      instruction:
        'Coloreá la pollera en azul denim medio respetando las luces de las tablas, sombreá los calentadores crema con beige suave y pintá los recortes de las zapatillas en celeste.',
      tip: 'Usá trazos verticales finitos en la pollera para imitar la textura clásica de la tela de jean.',
      action: 'color'
    },
    {
      title: 'Sombra en el piso y acabado final',
      instruction:
        'Rellená el óvalo del suelo con grafito suave debajo de ambas zapatillas y controlá que los brillos de los ojos y las estrellas se vean nítidos.',
      tip: 'La sombra limpia bajo los pies termina de asentar al personaje Y2K sobre el papel.',
      action: 'color'
    }
  ],
  strokes: []
};
