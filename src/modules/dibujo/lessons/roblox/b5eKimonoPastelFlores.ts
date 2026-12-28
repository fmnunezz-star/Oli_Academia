import type { DrawingLesson } from '../../types';

const ROBLOX_OUTFIT_MATERIALS = [
  'Lápiz celeste o HB suave',
  'Lápiz 2B y goma blanca',
  'Microfibra o marcador negro fino',
  'Lápices o marcadores de colores'
];

const SLUG = 'outfit-kimono-pastel-flores';

/** Lección B5e: Kimono Pastel de Flores (30 micro-pasos) */
export const B5E_LESSON: DrawingLesson = {
  id: `roblox-${SLUG}`,
  code: 'B5e',
  levelId: 'nivel-roblox-ropa',
  order: 44,
  title: 'Kimono Pastel de Flores',
  subtitle: 'Kimono rosa rubor y crema con cuello en V correcto, flores de cerezo, faja obi verde menta con cordón lila y sandalias',
  emoji: '🌸',
  category: 'roblox-ropa',
  difficulty: 'Intermedio',
  durationMinutes: 24,
  materials: ROBLOX_OUTFIT_MATERIALS,
  coverImage: `./images/dibujo/roblox/${SLUG}-paso-30.webp`,
  stepImages: Array.from({ length: 30 }, (_, i) => `./images/dibujo/roblox/${SLUG}-paso-${i + 1}.webp`),
  steps: [
    {
      title: 'Cabeza del maniquí y eje vertical',
      instruction:
        'Trazá con lápiz celeste suave el bloque redondeado de la cabeza sin rostro, su curva superior y la recta vertical de eje que baja por el centro del kimono.',
      tip: 'Ese eje central te ayuda a ordenar el cruce del cuello y el nudo frontal de la faja obi.',
      action: 'suave'
    },
    {
      title: 'Trapecio del pecho y cruce en V',
      instruction:
        'Ubicá el bloque del torso arriba de la cintura y cruzá dos diagonales formando una "y": el lado izquierdo de la hoja siempre cruza por encima del derecho.',
      tip: 'Recordá ese orden clásico en los kimonos tradicionales: izquierda sobre derecha.',
      action: 'suave'
    },
    {
      title: 'Banda ancha de la faja obi',
      instruction:
        'Marcá un rectángulo redondeado bien ancho rodeando la cintura para la faja obi y cruzá una línea punteada en el medio para reservar el cordón trenzado.',
      tip: 'Una faja firme y prolija le da estructura instantánea a toda la silueta.',
      action: 'suave'
    },
    {
      title: 'Mangas rectangulares caídas y manos',
      instruction:
        'Sacá dos bloques trapecio amplios hacia abajo desde ambos hombros para las mangas largas características del kimono y apoyá los círculos de las manos C.',
      tip: 'Las mangas del kimono cuelgan sueltas muy por debajo de la muñeca.',
      action: 'suave'
    },
    {
      title: 'Falda envuelta hasta los tobillos',
      instruction:
        'Prolongá un gran trapecio recto desde el obi hasta los tobillos y trazá adentro una línea punteada vertical inclinada para el cruce de la tela frontal.',
      tip: 'Mantené el volumen levemente cuadrado abajo para recordar el cuerpo Roblox.',
      action: 'suave'
    },
    {
      title: 'Sandalias zori y elipse de apoyo',
      instruction:
        'Dibujá debajo dos bloques redondeados chiquitos para las sandalias de madera con medias tabi y encerrá el apoyo en un óvalo punteado suave en el piso.',
      tip: 'Ubicá la sandalia izquierda apenas más adelantada hacia afuera para darle naturalidad.',
      action: 'suave'
    },
    {
      title: 'Cabeza lisa en grafito',
      instruction:
        'Con lápiz de grafito redondeá con limpieza el contorno de la cabeza lisa del maniquí cuidando que los bordes se vean equilibrados.',
      tip: 'Una cabeza despejada deja que las flores de cerezo y la faja sean las estrellas.',
      action: 'normal'
    },
    {
      title: 'Cuello blanco interior y solapa en V',
      instruction:
        'Definí el cuello corto, la tira blanca interior y las solapas anchas del kimono cruzando el lado izquierdo sobre el derecho con una flor de cerezo junto al hombro.',
      tip: 'Hacé el cruce sin arrugas apretadas para que la tela parezca seda o algodón firme.',
      action: 'normal'
    },
    {
      title: 'Faja obi, cordón trenzado y flor central',
      instruction:
        'Dibujá los dobleces suaves arriba y abajo de la faja obi, el cordón fino en zig-zag trenzado al medio y la flor de cinco pétalos centrada como broche.',
      tip: 'Mantené el broche bien simétrico: es el punto focal del medio del conjunto.',
      action: 'normal'
    },
    {
      title: 'Manga amplia izquierda con flores',
      instruction:
        'Bocetá la manga izquierda larga con su abertura recta adelante, el borde inferior redondeado, arrugas verticales y un par de flores de cerezo pequeñas.',
      tip: 'Dejá bastante espacio libre entre las flores para que el diseño luzca sereno y aireado.',
      action: 'normal'
    },
    {
      title: 'Manga amplia derecha con flores',
      instruction:
        'Armá la manga derecha caída con el mismo corte rectangular curvo en la base, mostrando cómo la tela cuelga detrás de la muñeca junto con dos florecitas sueltas.',
      tip: 'Conservá una inclinación parecida en ambas mangas para equilibrar la prenda.',
      action: 'normal'
    },
    {
      title: 'Manos C saliendo de las mangas',
      instruction:
        'Trazá las muñecas blancas del maniquí y las dos manos C suaves que asoman al frente desde la abertura amplia de cada manga.',
      tip: 'Asegurate de que el borde interno de la manga siga detrás de cada mano.',
      action: 'normal'
    },
    {
      title: 'Falda superior y cruce vertical',
      instruction:
        'Dibujá la tela que baja desde el obi con el panel frontal superpuesto a la izquierda, pliegues largos delicados y las florecitas que caen por el costado derecho.',
      tip: 'Un par de trazos verticales largos ya alcanzan para sugerir el peso del kimono.',
      action: 'normal'
    },
    {
      title: 'Ruedo inferior izquierdo y flores',
      instruction:
        'Definí la mitad izquierda del ruedo a la altura del tobillo, agregando las flores de cerezo con hojitas verdes chiquitas que decoran la esquina.',
      tip: 'Inclinar suavemente el borde inferior le da una ligera perspectiva de tres cuartos.',
      action: 'normal'
    },
    {
      title: 'Ruedo inferior derecho con ramillete',
      instruction:
        'Cerrá la mitad derecha del bajo con una curvatura suave hacia arriba, dibujando un ramillete pequeño de sakura con pétalos sueltos cerca de la base.',
      tip: 'No llenes todo el ruedo: tres o cuatro flores bien ubicadas se ven mucho más finas.',
      action: 'normal'
    },
    {
      title: 'Medias tabi y sandalias zori',
      instruction:
        'Completá abajo los tobillos con medias blancas tipo tabi y ambas sandalias planas de suela gruesa con tiras cruzadas en Y, más la sombra del piso.',
      tip: 'Dejá ver el espesor clarito de la suela lateral para dar sensación de volumen.',
      action: 'normal'
    },
    {
      title: 'Entintado del contorno de la cabeza',
      instruction:
        'Con microfibra negra pasá en limpio la cabeza lisa cuidando que la curva superior y el mentón queden bien fluidos.',
      tip: 'Repasá despacio en un solo trazo largo por costado para evitar cortes visibles.',
      action: 'firme'
    },
    {
      title: 'Entintado de cuello, obi y cordón',
      instruction:
        'Entintá el cuello en V superpuesto, la tira interior, los bordes de la faja obi, el cordón trenzado y la florecita central con la punta más finita.',
      tip: 'La flor del centro lleva trazos limpios y suaves para que no tape la textura del cordón.',
      action: 'firme'
    },
    {
      title: 'Entintado de manga y mano izquierda',
      instruction:
        'Repasá la silueta caída de la manga izquierda, el borde curvo de abajo, las líneas de abertura y la mano C izquierda.',
      tip: 'Dejá las flores de cerezo sin tinta pesada para que se fundan con el lápiz de color pastel.',
      action: 'firme'
    },
    {
      title: 'Entintado de manga y mano derecha',
      instruction:
        'Pasá en limpio la manga derecha caída, su pliegue interno, la muñeca y la curva limpia de la mano C derecha.',
      tip: 'Interrumpí el borde del fondo cuando pasa detrás del brazo del maniquí.',
      action: 'firme'
    },
    {
      title: 'Entintado de la falda superior y cruce',
      instruction:
        'Definí los pliegues largos debajo de la faja obi, la caída vertical del panel superpuesto y los costados del kimono hasta la mitad de la pierna.',
      tip: 'Mantené las líneas interiores apenas más finas que el borde exterior de la tela.',
      action: 'firme'
    },
    {
      title: 'Entintado del tobillo y sandalia izquierda',
      instruction:
        'Remarcá el ruedo izquierdo, la media blanca izquierda y la sandalia zori con su tira en Y y su base elevada en perspectiva.',
      tip: 'Cerrá bien la unión entre la suela de madera y el borde interior del pie.',
      action: 'firme'
    },
    {
      title: 'Entintado de ruedo y sandalia derecha',
      instruction:
        'Terminá la tinta con la mitad derecha del ruedo, el tobillo derecho y la segunda sandalia zori apoyada firme sobre la línea del piso.',
      tip: 'Verificá que la base derecha quede apenas más baja que la izquierda por el ángulo.',
      action: 'firme'
    },
    {
      title: 'Borrado de todas las guías previas',
      instruction:
        'Usá la goma blanca para limpiar todas las guías celestes y el grafito suelto hasta que el kimono quede despejado para pintar los degradados.',
      tip: 'Esperá un segundo a que seque la tinta antes de pasar la goma por el cordón del obi.',
      action: 'goma'
    },
    {
      title: 'Sombreado frío en cabeza y manos',
      instruction:
        'Aplicá un gris lavanda muy clarito a los costados de la cabeza blanca, bajo la base del cuello y en el hueco de ambas manos C.',
      tip: 'Conservá mucho blanco limpio en la frente para contrastar con el rosa del kimono.',
      action: 'color'
    },
    {
      title: 'Pecho rosa pastel y cuello blanco',
      instruction:
        'Pintá el cuerpo superior del kimono en rosa rubor suave dejando blanca la solapa interior, reforzando el tono bajo el cuello y sumando flores rosadas muy suaves.',
      tip: 'Usá trazos livianos para que las flores sigan integradas dentro de la tela.',
      action: 'color'
    },
    {
      title: 'Degradado suave en ambas mangas',
      instruction:
        'Coloreá las dos mangas amplias en rosa rubor arriba difuminando hacia un crema cálido en las puntas y tocá las hojitas de los cerezos en verde pastel.',
      tip: 'Aplicar la presión muy suavecita en la transición evita marcas bruscas entre ambos colores.',
      action: 'color'
    },
    {
      title: 'Faja obi menta, durazno y lila',
      instruction:
        'Pintá las bandas externas de la faja obi en verde menta suave, la franja central en durazno claro, el cordón trenzado en lila pastel y el broche en crema.',
      tip: 'Esa combinación fría-cálida hace que la cintura sea el detalle más lindo del kimono.',
      action: 'color'
    },
    {
      title: 'Falda degradada rosa a crema',
      instruction:
        'Rellená la falda bajando de rosa rubor bajo el obi a crema manteca cerca del ruedo, destacando los pliegues y pintando las flores de cerezo y sus hojitas.',
      tip: 'Oscurecé apenas la línea vertical del cruce para marcar la superposición de la tela.',
      action: 'color'
    },
    {
      title: 'Sandalias zori y sombra del piso',
      instruction:
        'Pintá las suelas en tono madera clara beige, las tiras en rosa pastel, dejá las medias tabi blancas y cerrá el piso con un óvalo gris horizontal suave.',
      tip: 'Revisá que las tiras rosas y el borde del cuello repitan armoniosamente la paleta.',
      action: 'color'
    }
  ],
  strokes: []
};
