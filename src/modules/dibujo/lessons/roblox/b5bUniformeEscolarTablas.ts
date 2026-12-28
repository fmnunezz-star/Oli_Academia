import type { DrawingLesson } from '../../types';

const ROBLOX_OUTFIT_MATERIALS = [
  'Lápiz celeste o HB suave',
  'Lápiz 2B y goma blanca',
  'Microfibra o marcador negro fino',
  'Lápices o marcadores de colores'
];

const SLUG = 'outfit-uniforme-escolar-tablas';

/** Lección B5b: Uniforme Escolar con Tablas (30 micro-pasos) */
export const B5B_LESSON: DrawingLesson = {
  id: `roblox-${SLUG}`,
  code: 'B5b',
  levelId: 'nivel-roblox-ropa',
  order: 41,
  title: 'Uniforme Escolar con Tablas',
  subtitle: 'Outfit Roblox con camisa crema, chaleco tejido azul pizarra, moño rosa, pollera escocesa con tablas y zapatos Guillermina',
  emoji: '🎓',
  category: 'roblox-ropa',
  difficulty: 'Base',
  durationMinutes: 22,
  materials: ROBLOX_OUTFIT_MATERIALS,
  coverImage: `./images/dibujo/roblox/${SLUG}-paso-30.webp`,
  stepImages: Array.from({ length: 30 }, (_, i) => `./images/dibujo/roblox/${SLUG}-paso-${i + 1}.webp`),
  steps: [
    {
      title: 'Cabeza del maniquí y eje de simetría',
      instruction:
        'Trazá con lápiz celeste suave el bloque redondeado de la cabeza sin rostro, un arco guía arriba y la recta vertical que atraviesa el pecho hasta la pollera.',
      tip: 'Ese eje central te ayuda después a centrar el cuello de la camisa, el escote en V y el moño rosa.',
      action: 'suave'
    },
    {
      title: 'Caja del chaleco y reserva del moño',
      instruction:
        'Marcá un trapecio ajustado para el chaleco tejido desde los hombros hasta la cintura y un rectángulo punteado chico arriba para guardar el lugar del cuello y el moño.',
      tip: 'Afinar apenas la cintura del chaleco le da un calce prolijo sobre la pollera escolar.',
      action: 'suave'
    },
    {
      title: 'Pollera acampanada y ejes de tablas',
      instruction:
        'Desde la pretina abrí un trapecio ancho para la pollera y bajá tres rectas punteadas inclinadas en abanico para repartir parejo el ritmo de las tablas.',
      tip: 'Alinear cada tabla con el centro de la cadera evita que el plisado se tuerza hacia un costado.',
      action: 'suave'
    },
    {
      title: 'Mangas largas de camisa y manos C',
      instruction:
        'Extendé dos cápsulas más esbeltas desde ambos hombros para las mangas largas de la camisa y cerrá cada extremo con un círculo para las manos del maniquí.',
      tip: 'Mantené las mangas apenas separadas del torso para que luzca bien la silueta del chaleco.',
      action: 'suave'
    },
    {
      title: 'Piernas Roblox y altura de medias',
      instruction:
        'Bajá los bloques rectangulares de las dos piernas desde la pollera y marcá a media pantorrilla las líneas horizontales que separan la pierna blanca de las medias altas.',
      tip: 'Verificar que ambas medias queden a la misma altura ordena al toque todo el conjunto.',
      action: 'suave'
    },
    {
      title: 'Zapatos Guillermina y elipse de apoyo',
      instruction:
        'Dibujá dos bloques bajos redondeados para los zapatos escolares y trazá debajo el óvalo punteado de sombra que une ambos apoyos sobre el suelo.',
      tip: 'Dejá la base plana y estable antes de pasar al boceto definitivo en grafito.',
      action: 'suave'
    },
    {
      title: 'Cabeza lisa en grafito',
      instruction:
        'Con lápiz de grafito repasá suave el contorno limpio de la cabeza del maniquí, manteniendo esquinas suaves y un volumen parejo en ambos costados.',
      tip: 'No marques ninguna facción: el maniquí blanco resalta mucho mejor el uniforme.',
      action: 'normal'
    },
    {
      title: 'Cuello redondeado y moño rosa',
      instruction:
        'Definí el cuello corto de la camisa crema, el botón del escote y el moño de cinta con dos lazos llenitos, nudo central y cintas cortas con muesca en V.',
      tip: 'Hacé las puntas del moño apenas separadas para darle un aire coqueto y liviano.',
      action: 'normal'
    },
    {
      title: 'Chaleco azul con escote en V',
      instruction:
        'Trazá los bordes de las sisas del chaleco, el escote en V profundo con ribete tejido, la textura sutil de punto y el borde inferior acanalado sobre la cintura.',
      tip: 'Marcá el elástico de la cintura siguiendo una leve sonrisa hacia arriba en los extremos.',
      action: 'normal'
    },
    {
      title: 'Pollera escocesa con tablas definidas',
      instruction:
        'Construí tabla por tabla la pollera tableada en abanico y agregá suavemente las franjas verticales y cruzadas del estampado escocés siguiendo cada doblez.',
      tip: 'Que las líneas del cuadriculado se corten en cada pliegue es el secreto para que se vea real.',
      action: 'normal'
    },
    {
      title: 'Manga izquierda de la camisa y puño',
      instruction:
        'Dibujá la caída liviana de la manga izquierda con pliegues finitos cerca del codo y cerrala en un puño abotonado recto antes de la muñeca.',
      tip: 'La camisa de algodón tiene arrugas más largas y suaves que la tela de un buzo grueso.',
      action: 'normal'
    },
    {
      title: 'Mano izquierda del maniquí',
      instruction:
        'Definí el aro de la muñeca y la curva externa e interna de la mano C izquierda saliendo limpia del puño de la camisa.',
      tip: 'Conservá un grosor constante en la pinza de la mano para respetar el diseño Roblox.',
      action: 'normal'
    },
    {
      title: 'Manga y mano derecha en ángulo',
      instruction:
        'Bocetá la manga derecha con dos arrugas leves en la flexión, el puño firme con su botoncito mínimo y la mano C derecha apuntando hacia el frente.',
      tip: 'Incliná la mano derecha apenas en perspectiva para repetir la pose simpática de la base.',
      action: 'normal'
    },
    {
      title: 'Pierna izquierda descubierta y rodilla',
      instruction:
        'Trazá las aristas de la pierna izquierda blanca que asoman bajo la pollera junto con la marca horizontal sutil de la rodilla en perspectiva.',
      tip: 'Mostrá una fina franja lateral para que el bloque conserve profundidad tridimensional.',
      action: 'normal'
    },
    {
      title: 'Media rayada y zapato izquierdo',
      instruction:
        'Armá la media alta acanalada con dos rayitas paralelas cerca del borde superior y dibujá el zapato Guillermina redondeado con su tira fina y hebilla lateral.',
      tip: 'Dejá que la tira abrace el empeine con una curva suave de lado a lado.',
      action: 'normal'
    },
    {
      title: 'Pierna, media y zapato derecho',
      instruction:
        'Completá el lado derecho con la pierna blanca, la media a rayas alineada, el segundo zapato escolar con correa y hebilla pequeña y la elipse del suelo.',
      tip: 'Chequeá que las dos franjas azules de cada media queden paralelas entre sí.',
      action: 'normal'
    },
    {
      title: 'Entintado del contorno de la cabeza',
      instruction:
        'Con microfibra negra pasá en limpio la cabeza lisa del maniquí buscando una línea fina y pareja en toda la vuelta.',
      tip: 'Girar un poco la hoja te puede ayudar a lograr curvas superiores mucho más prolijas.',
      action: 'firme'
    },
    {
      title: 'Entintado de camisa, moño y chaleco',
      instruction:
        'Repasá el cuello, los pliegues del moño rosa, el escote en V, las sisas y las rayitas del elástico inferior del chaleco tejido.',
      tip: 'No cargues con tinta el centro del chaleco para que la textura pastel respire.',
      action: 'firme'
    },
    {
      title: 'Entintado de las tablas de la pollera',
      instruction:
        'Entintá cada tabla recta desde la cintura hasta el ruedo zigzagueante de la pollera, manteniendo el cuadriculado interno sin tinta para pintarlo después con suavidad.',
      tip: 'Dejar el estampado escocés solo en color evita que la pollera se vea recargada.',
      action: 'firme'
    },
    {
      title: 'Entintado de manga y mano izquierda',
      instruction:
        'Definí el hombro, las arrugas de la manga izquierda, el puño con botón y el borde limpio de la mano C izquierda.',
      tip: 'Asegurate de que el trazo del puño monte apenas sobre la muñeca del maniquí.',
      action: 'firme'
    },
    {
      title: 'Entintado de manga y mano derecha',
      instruction:
        'Pasá en limpio la manga derecha, su doblez interno, el puño ajustado y la silueta clara de la mano C derecha.',
      tip: 'Usá una presión liviana en los pliegues internos del codo.',
      action: 'firme'
    },
    {
      title: 'Entintado de pierna y zapato izquierdo',
      instruction:
        'Entintá las aristas de la pierna izquierda, la media alta con su borde elástico, el zapato Guillermina, la correa fina y la suela.',
      tip: 'Dejá una línea limpia para el interior del empeine antes de pintar el cuero marrón.',
      action: 'firme'
    },
    {
      title: 'Entintado de pierna y zapato derecho',
      instruction:
        'Finalizá la tinta repasando la pierna derecha, el corte de la rodilla, la segunda media y el zapato derecho con su hebilla cuadrada chiquita.',
      tip: 'Marcá con nitidez el ángulo de la suela derecha para afirmar el apoyo frontal.',
      action: 'firme'
    },
    {
      title: 'Borrado completo de las guías',
      instruction:
        'Pasá la goma blanca por todo el dibujo hasta quitar las líneas celestes y el grafito sobrante dejando un uniforme limpio en tinta negra.',
      tip: 'Sostené firme la esquina de la hoja mientras borrás para evitar arrugas.',
      action: 'goma'
    },
    {
      title: 'Sombra fría en cabeza y manos',
      instruction:
        'Sombreá suavemente los laterales y la base de la cabeza blanca junto con la cara interior de ambas manos C usando un gris muy delicado.',
      tip: 'Un sombreado bien sutil mantiene el protagonismo en las prendas del uniforme.',
      action: 'color'
    },
    {
      title: 'Chaleco azul pizarra y moño rosa',
      instruction:
        'Pintá el chaleco en azul pizarra pastel reforzando la sombra bajo el moño y en los costados, el cuello de la camisa en crema y el moño en rosa empolvado.',
      tip: 'Usá trazos finitos y parejos para imitar la textura de la lana tejida.',
      action: 'color'
    },
    {
      title: 'Camisa crema en ambas mangas',
      instruction:
        'Coloreá las dos mangas y puños en crema cálido dejando luces suaves en la parte superior y un sombreado beige delicado dentro de cada pliegue.',
      tip: 'No tapes por completo el blanco del papel en los hombros para lograr volumen.',
      action: 'color'
    },
    {
      title: 'Pollera escocesa bígaro y crema',
      instruction:
        'Alterná franjas bígaro pastel y líneas crema finitas para armar el escocés de la pollera y oscurecé suavemente el fondo de cada tabla.',
      tip: 'Si pasás el lápiz celeste un poquito más fuerte en los pliegues internos, la pollera cobra vida.',
      action: 'color'
    },
    {
      title: 'Piernas blancas y medias rayadas',
      instruction:
        'Sombreá los laterales de las piernas blancas en gris suave, mantené blancas las medias y pintá las dos rayitas superiores en celeste pastel bien prolijo.',
      tip: 'Hacé líneas verticales muy tenues en las medias para sugerir el tejido de algodón.',
      action: 'color'
    },
    {
      title: 'Zapatos marrones y sombra del piso',
      instruction:
        'Pintá ambos zapatos Guillermina en marrón espresso cálido dejando un brillo suave en la puntera, tocá las hebillas en gris claro y cerrá con la sombra horizontal del suelo.',
      tip: 'Ese pequeño brillo en el cuero marrón hace que los zapatos parezcan recién lustrados.',
      action: 'color'
    }
  ],
  strokes: []
};
