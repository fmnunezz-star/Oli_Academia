import type { DrawingLesson } from '../../types';

const ROBLOX_OUTFIT_MATERIALS = [
  'Lápiz celeste o HB suave',
  'Lápiz 2B y goma blanca',
  'Microfibra o marcador negro fino',
  'Lápices o marcadores de colores'
];

const SLUG = 'outfit-tapado-invierno-bufanda';

/** Lección B5h: Tapado de Invierno y Bufanda (30 micro-pasos) */
export const B5H_LESSON: DrawingLesson = {
  id: `roblox-${SLUG}`,
  code: 'B5h',
  levelId: 'nivel-roblox-ropa',
  order: 47,
  title: 'Tapado de Invierno y Bufanda',
  subtitle: 'Tapado beige camel cruzado de seis botones con lazo, bufanda tejida rayada rosa y crema, calzas tejidas y botitas con corderito',
  emoji: '🧣',
  category: 'roblox-ropa',
  difficulty: 'Intermedio',
  durationMinutes: 24,
  materials: ROBLOX_OUTFIT_MATERIALS,
  coverImage: `./images/dibujo/roblox/${SLUG}-paso-30.webp`,
  stepImages: Array.from({ length: 30 }, (_, i) => `./images/dibujo/roblox/${SLUG}-paso-${i + 1}.webp`),
  steps: [
    {
      title: 'Cabeza del maniquí y eje guía',
      instruction:
        'Trazá con lápiz celeste suave el bloque redondeado de la cabeza sin rostro, su arco superior y la línea vertical de eje para centrar las solapas y el lazo.',
      tip: 'El eje te sirve para alinear las dos columnas de botones del tapado cruzado.',
      action: 'suave'
    },
    {
      title: 'Bufanda envuelta y punta con flecos',
      instruction:
        'Ubicá un óvalo grueso horizontal justo bajo la cabeza para las vueltas de la bufanda y un bloque vertical corto en el costado derecho para el extremo que cae.',
      tip: 'Hacé la bufanda bien mullida para transmitir calor invernal al instante.',
      action: 'suave'
    },
    {
      title: 'Torso del tapado y falda acampanada',
      instruction:
        'Armá el rectángulo ajustado del torso bajo la bufanda y abrí desde la cintura un trapecio en línea A que llega hasta medio muslo.',
      tip: 'Ceñir un poquito la cintura antes de abrir el faldón le da un corte súper elegante.',
      action: 'suave'
    },
    {
      title: 'Mangas de abrigo y manos C',
      instruction:
        'Extendé dos cápsulas gruesas hacia abajo para las mangas del tapado de lana y cerrá cada extremo con un círculo para ubicar las manos C blancas.',
      tip: 'Asegurate de que las mangas se vean más amplias que los brazos pelados del maniquí.',
      action: 'suave'
    },
    {
      title: 'Piernas Roblox con calzas de punto',
      instruction:
        'Bajá los bloques rectangulares de las dos piernas desde el ruedo del tapado hasta el arranque de las botitas de invierno.',
      tip: 'Mostrá apenas la leve inclinación de la pierna izquierda para mantener el dinamismo.',
      action: 'suave'
    },
    {
      title: 'Botitas con corderito y sombra',
      instruction:
        'Dibujá dos cajas altas redondeadas para las botas de tobillo con puño mullido y envolvé ambos apoyos con la elipse punteada suave de sombra.',
      tip: 'Dejar las suelas apoyadas parejas dentro del óvalo estabiliza todo el abrigo.',
      action: 'suave'
    },
    {
      title: 'Contorno suave de la cabeza',
      instruction:
        'Con lápiz de grafito definí el contorno limpio de la cabeza lisa del maniquí redondeando suavemente la base sobre la bufanda.',
      tip: 'La bufanda abraza apenas el borde inferior del mentón, así que dejala pasar por delante.',
      action: 'normal'
    },
    {
      title: 'Vueltas de la bufanda tejida',
      instruction:
        'Trazá los pliegues hinchados de la bufanda alrededor del cuello marcando el relieve de las rayas transversales y la textura acogedora de punto grueso.',
      tip: 'Curvar las rayas siguiendo la vuelta del cuello suma muchísimo volumen real.',
      action: 'normal'
    },
    {
      title: 'Cola caída de la bufanda con flecos',
      instruction:
        'Definí el extremo delantero de la bufanda que cae sobre la solapa derecha, sumá sus franjas rayadas y dibujá los flecos sueltos bien juntitos en la punta.',
      tip: 'Dejá algunos flecos levemente inclinados para evitar que se vean rígidos.',
      action: 'normal'
    },
    {
      title: 'Solapas, botones y lazo en la cintura',
      instruction:
        'Armá las solapas anchas del tapado cruzado, la doble hilera de tres pares de botones redondos (seis en total) y el cinturón de tela atado en moño centrado.',
      tip: 'Ubicá el primer par arriba del lazo y los otros dos pares bajando ordenados por el frente.',
      action: 'normal'
    },
    {
      title: 'Faldón en A y bolsillos ojales',
      instruction:
        'Dibujá los pliegues abiertos de la falda del tapado, la costura vertical del cruce cruzando bajo el moño y los dos bolsillos diagonales a los costados.',
      tip: 'Dejar que las cintas del moño cuelguen por delante del faldón refuerza las capas.',
      action: 'normal'
    },
    {
      title: 'Manga y mano izquierda con puño',
      instruction:
        'Trazá la manga izquierda de lana con pliegues suaves, el puño ancho ajustado por una trabilla con botoncito y la mano C blanca asomando prolija.',
      tip: 'El borde grueso del puño comunica al toque el peso de la tela de invierno.',
      action: 'normal'
    },
    {
      title: 'Manga y mano derecha con trabilla',
      instruction:
        'Bocetá la manga derecha en perspectiva suave con su trabilla abotonada en el puño y la mano C derecha abierta hacia adelante.',
      tip: 'Conservá el mismo espesor de puño en ambas mangas.',
      action: 'normal'
    },
    {
      title: 'Calzas acanaladas en ambas piernas',
      instruction:
        'Definí el contorno recto de las dos piernas Roblox con rayitas verticales suaves para sugerir las medias o calzas tejidas abrigadas.',
      tip: 'Marcá las rayitas separadas y finitas para no recargar antes del color.',
      action: 'normal'
    },
    {
      title: 'Botita izquierda con corderito',
      instruction:
        'Dibujá la nube rizada del puño de corderito, el cuerpo redondeado de la botita izquierda, las costuras suaves y la suela gruesa plana.',
      tip: 'Usá arquitos cortitos y desparejos en el borde del corderito para lograr un aire mullido.',
      action: 'normal'
    },
    {
      title: 'Botita derecha y sombra del piso',
      instruction:
        'Completá la botita derecha de perfil tres cuartos con su borde peludito de corderito, puntera curva, suela marcada y el óvalo suave debajo.',
      tip: 'Chequeá que ambos puños de corderito queden equilibrados en grosor y altura.',
      action: 'normal'
    },
    {
      title: 'Entintado del contorno de la cabeza',
      instruction:
        'Con microfibra negra pasá en limpio el contorno completo de la cabeza redondeada frenando prolijo donde apoya sobre la bufanda.',
      tip: 'Dejar la línea limpia sin sobresalir refuerza la superposición de la bufanda.',
      action: 'firme'
    },
    {
      title: 'Entintado de bufanda y flecos',
      instruction:
        'Repasá los pliegues envolventes de la bufanda y el extremo que cae con cada fleco finito en la punta, dejando las franjas interiores solo sugeridas.',
      tip: 'Entintar liviano el interior evita que la bufanda se vea pesada frente al rostro.',
      action: 'firme'
    },
    {
      title: 'Entintado del tapado, botones y moño',
      instruction:
        'Entintá las solapas anchas, los seis botones redondos, el lazo de la cintura, los bolsillos diagonales y el ruedo en A del abrigo.',
      tip: 'Agregá dos puntitos mínimos dentro de cada botón para simular el hilo.',
      action: 'firme'
    },
    {
      title: 'Entintado de manga y mano izquierda',
      instruction:
        'Pasá en limpio la manga izquierda, el puño ancho con trabilla abotonada y la silueta limpia de la mano C izquierda.',
      tip: 'Usá trazos seguros en los hombros para mostrar el corte sastre del tapado.',
      action: 'firme'
    },
    {
      title: 'Entintado de manga y mano derecha',
      instruction:
        'Repasá la manga derecha, su pliegue suave en el codo, la trabilla del puño y el contorno de la mano C derecha.',
      tip: 'Asegurate de que el extremo de la bufanda quede delante del hombro derecho.',
      action: 'firme'
    },
    {
      title: 'Entintado de calzas y botita izquierda',
      instruction:
        'Remarcá las líneas de la pierna izquierda, la nube rizada de corderito y el cuerpo firme con suela de la botita izquierda.',
      tip: 'Dejá las rayitas de las calzas bien sutiles para no tapar el crema cálido después.',
      action: 'firme'
    },
    {
      title: 'Entintado de pierna y botita derecha',
      instruction:
        'Cerrá la tinta con la pierna derecha, el borde mullido de corderito y la segunda botita de invierno apoyada derecha sobre el piso.',
      tip: 'Repasá la base inferior de ambas suelas con pulso firme.',
      action: 'firme'
    },
    {
      title: 'Borrado de todas las guías previas',
      instruction:
        'Con la goma blanca eliminá todas las guías celestes y el grafito residual hasta dejar el abrigo invernal listo para el sombreado.',
      tip: 'Sostené el papel cerca de los flecos para que no se doble al borrar.',
      action: 'goma'
    },
    {
      title: 'Sombreado frío en cabeza y manos',
      instruction:
        'Sombreá con gris lavanda muy clarito los bordes de la cabeza blanca y el interior de ambas manos C para integrar el maniquí con el invierno.',
      tip: 'Mantené iluminada la frente y el dorso de las manos.',
      action: 'color'
    },
    {
      title: 'Bufanda rayada rosa y crema',
      instruction:
        'Alterná franjas en rosa empolvado y crema cálido a lo largo de la bufanda y los flecos, sombreando los pliegues debajo del mentón y en la caída.',
      tip: 'Hacé rayitas cortas en V para simular la textura suave de la lana tejida.',
      action: 'color'
    },
    {
      title: 'Mangas del tapado en camel pastel',
      instruction:
        'Pintá ambas mangas en beige camel suave con luces en la parte alta del brazo y sombras cálidas debajo de las trabillas y en los codos.',
      tip: 'Los botones de las trabillas van en marrón cálido para repetir el frente.',
      action: 'color'
    },
    {
      title: 'Cuerpo camel, moño y botones',
      instruction:
        'Coloreá todo el cuerpo y faldón del tapado en beige avena pastel, reforzando el tono bajo la bufanda, dentro de los pliegues y bajo el lazo, y pintá los seis botones en marrón.',
      tip: 'Conservá los bordes de las solapas un poquito más claros para definir la estructura.',
      action: 'color'
    },
    {
      title: 'Calzas crema y puños de corderito',
      instruction:
        'Rellená las calzas en crema cálido dejando las rayas tejidas suaves y aplicá un toque beige muy tenue bajo los rizos blancos de ambos puños de corderito.',
      tip: 'El blanco crema del corderito se lee más mullido si dejás los bordes bien luminosos.',
      action: 'color'
    },
    {
      title: 'Botitas caramelo y sombra del piso',
      instruction:
        'Pintá ambas botitas en marrón caramelo con un brillo suave en la puntera y la suela un tono más oscura, y terminá con la sombra gris horizontal en el suelo.',
      tip: 'Revisá el equilibrio entre el rosa de la bufanda y los tonos tostados del tapado y las botas.',
      action: 'color'
    }
  ],
  strokes: []
};
