import type { DrawingLesson } from '../../types';

const ROBLOX_BOY_MATERIALS = [
  'Lápiz celeste o HB suave',
  'Lápiz 2B y goma blanca',
  'Microfibra o marcador negro fino',
  'Lápices o marcadores de colores'
];

const SLUG = 'chico-soft-boy-cardigan';

/** Lección B7c: Soft Boy en Cárdigan (30 micro-pasos) */
export const B7C_LESSON: DrawingLesson = {
  id: 'roblox-chico-soft-boy-cardigan',
  code: 'B7c',
  levelId: 'nivel-roblox-chicos',
  order: 62,
  title: 'Soft Boy en Cárdigan',
  subtitle: 'Avatar masculino Roblox con pelo cortina miel, lentes redondos, cárdigan tejido y taza humeante',
  emoji: '☕',
  category: 'roblox-chicos',
  difficulty: 'Base',
  durationMinutes: 22,
  materials: ROBLOX_BOY_MATERIALS,
  coverImage: `./images/dibujo/roblox/${SLUG}-paso-30.webp`,
  stepImages: Array.from({ length: 30 }, (_, i) => `./images/dibujo/roblox/${SLUG}-paso-${i + 1}.webp`),
  steps: [
    {
      title: 'Óvalo cuadrado de la cabeza',
      instruction:
        'Dibujá con lápiz celeste un cuadrado de esquinas bien suaves para plantear la cabeza del soft boy, dejando buen aire arriba para las ondas del cabello.',
      tip: 'Recordá dejar la base de la mandíbula apenas más ancha para que se vea tierno.',
      action: 'suave'
    },
    {
      title: 'Eje, lentes redondos y pelo',
      instruction:
        'Trazá la vertical central, situá dos círculos simétricos para los lentes redondos y envolvé la parte superior con un óvalo ancho para el peinado cortina.',
      tip: 'Dejar ambos círculos bien nivelados asegura que los anteojos no queden inclinados.',
      action: 'suave'
    },
    {
      title: 'Torso ancho y abertura de camisa',
      instruction:
        'Bajá debajo de la cabeza un bloque amplio redondeado para el cárdigan tejido y marcá en el centro un rectángulo vertical fino para la camisa crema.',
      tip: 'La franja central recta ordena el cuello, los botones y el apoyo de la taza.',
      action: 'suave'
    },
    {
      title: 'Brazos curvos sosteniendo la taza',
      instruction:
        'Sacá dos cápsulas gruesas hacia los costados doblándose hacia el pecho y ubicá en el medio un cilindro redondeado para la taza de cerámica.',
      tip: 'Incliná apenas el hombro derecho un poquito más abajo para darle soltura al 3/4.',
      action: 'suave'
    },
    {
      title: 'Pantalones anchos en ligero 3/4',
      instruction:
        'Trazá dos trapecios gruesos con la pierna izquierda inclinada suavemente hacia afuera y la derecha más derecha cayendo al frente.',
      tip: 'Esa leve diagonal rompe la rigidez y transmite una postura tranquila de cafetería.',
      action: 'suave'
    },
    {
      title: 'Zapatos marrones y sombra ovalada',
      instruction:
        'Ubicá dos óvalos redondeados debajo de los botamangas para los zapatos y cerrá la base con una elipse suave de sombra horizontal.',
      tip: 'Hacé el zapato derecho un pelín más grande porque avanza apenas hacia quien mira.',
      action: 'suave'
    },
    {
      title: 'Mejillas suaves y sonrisa cálida',
      instruction:
        'Con lápiz de grafito definí el contorno de la cara redondeada y dibujá una curvita serena para la sonrisa justo por debajo de los anteojos.',
      tip: 'Mantener la boca cortita y centrada le da una expresión amable y relajada.',
      action: 'normal'
    },
    {
      title: 'Ojos miel y lentes dorados finos',
      instruction:
        'Dibujá los ojos grandes color miel con brillos claros, cejas suaves y repasá los dos aros finitos de los lentes unidos por el puente curvo central.',
      tip: 'Dejá que el marco finito tape apenas las puntitas de las mejillas para dar cercanía.',
      action: 'normal'
    },
    {
      title: 'Peinado cortina en ondas suaves',
      instruction:
        'Construí la raya al medio del cabello castaño claro abriendo dos ondas simétricas sobre la frente, mechones curvos laterales y el remolino arriba.',
      tip: 'Acompañá el movimiento en forma de S para que las ondas parezcan livianas y esponjosas.',
      action: 'normal'
    },
    {
      title: 'Cuello de camisa y tapeta con botones',
      instruction:
        'Armá las dos puntas del cuello doblado de la camisa, la franja vertical con dos botoncitos chicos y el escote en V que abre el cárdigan.',
      tip: 'Un par de líneas verticales finas bajo el cuello ya sugieren la caída suave de la camisa.',
      action: 'normal'
    },
    {
      title: 'Lado izquierdo del cárdigan tejido',
      instruction:
        'Bocetá la manga izquierda esponjosa, el frente tejido con sus franjas en zig-zag, la tira acanalada de los ojales y dos botones redondos abajo.',
      tip: 'No hace falta dibujar cada punto del tejido: insinuar el patrón en bandas alcanza.',
      action: 'normal'
    },
    {
      title: 'Lado derecho del cárdigan tejido',
      instruction:
        'Completá el costado derecho con la misma banda de punto verde salvia y beige, los dobleces del codo y el puño grueso que rodea la muñeca.',
      tip: 'Chequeá que el borde inferior del cárdigan quede alineado a ambos lados.',
      action: 'normal'
    },
    {
      title: 'Manitos, taza y rulitos de vapor',
      instruction:
        'Dibujá las dos manitos redondeadas abrazando el asa y el cuerpo de la taza crema, el borde elíptico oscuro del cacao y dos rulitos finos de vapor subiendo.',
      tip: 'Hacer el vapor apenas insinuado suma calidez sin tapar los botones de la camisa.',
      action: 'normal'
    },
    {
      title: 'Pierna izquierda del pantalón topo',
      instruction:
        'Definí el bolsillo inclinado de la cadera, la arruga geométrica en la rodilla y el contorno recto del botamanga inclinado hacia la izquierda.',
      tip: 'Respetá los quiebres suaves en la rodilla para mantener la esencia de bloque Roblox.',
      action: 'normal'
    },
    {
      title: 'Pierna derecha del pantalón topo',
      instruction:
        'Trazá la pierna derecha con la pretina y botón central, la bragueta, el bolsillo diagonal, el quiebre horizontal de la rodilla y la caída derecha abajo.',
      tip: 'Fijate que las líneas internas de la tela sigan el mismo ángulo que el contorno.',
      action: 'normal'
    },
    {
      title: 'Zapatos redondeados de cuero',
      instruction:
        'Cerrá ambos pies con dos zapatos bajos de puntera ancha y suela oscura marcada, apoyados de lleno dentro de la elipse del suelo.',
      tip: 'Dejar un leve talón visible en el pie derecho refuerza la perspectiva en 3/4.',
      action: 'normal'
    },
    {
      title: 'Entintado del rostro y los lentes',
      instruction:
        'Con microfibra negra pasá en limpio las mejillas, los ojos brillantes, la sonrisa y los marcos finitos de los lentes usando poquísima presión.',
      tip: 'Si presionás apenas la punta en los anteojos, los ojos siguen siendo protagonistas.',
      action: 'firme'
    },
    {
      title: 'Entintado del cabello ondulado',
      instruction:
        'Remarcá el volumen exterior del pelo cortina, los mechones que enmarcan las sienes y algunas líneas internas largas siguiendo la curva de cada onda.',
      tip: 'Levantá la microfibra hacia el final de cada mechón para lograr puntas suaves.',
      action: 'firme'
    },
    {
      title: 'Entintado de la camisa crema',
      instruction:
        'Entintá el cuello doblado, los bordes en V del cárdigan interior, la tapeta vertical de la camisa y sus dos botoncitos diminutos.',
      tip: 'Cortá las líneas de la camisa justo al llegar al vapor y al borde de la taza.',
      action: 'firme'
    },
    {
      title: 'Entintado del cárdigan y mangas',
      instruction:
        'Pasá en limpio la silueta mullida del cárdigan, los puños acanalados, el borde inferior tejido y los botones redondos sobre la cintura.',
      tip: 'Dejá el patrón geométrico de colores casi sin tinta para que el lápiz lo integre suave.',
      action: 'firme'
    },
    {
      title: 'Entintado de manos y taza de cacao',
      instruction:
        'Remarcá las dos manos bloqueadas, el asa curva, el cuerpo y boca ovalada de la taza crema manteniendo intacta la liviandad de las líneas del vapor.',
      tip: 'Podés omitir la tinta en el vapor para que parezca humo blanco real sobre el papel.',
      action: 'firme'
    },
    {
      title: 'Entintado de los pantalones anchos',
      instruction:
        'Entintá la pretina, el botón frontal, los bolsillos inclinados, los bordes firmes de ambas piernas y las marcas horizontales de las rodillas.',
      tip: 'Un trazo firme en los contornos exteriores resalta el contraste con el tejido mullido.',
      action: 'firme'
    },
    {
      title: 'Entintado final de los zapatos',
      instruction:
        'Definí ambos zapatos oscuros de punta redondeada con sus suelas finas prolijas antes de preparar toda la hoja para el borrado.',
      tip: 'Asegurate de dejar secar la tinta unos segundos antes de pasar la goma.',
      action: 'firme'
    },
    {
      title: 'Goma limpia en toda la hoja',
      instruction:
        'Borrá suavemente las guías celestes y restos de grafito con goma blanca hasta que solo sobreviva la tinta nítida y los rulitos tenues del vapor.',
      tip: 'Cuidá de no borrar demasiado fuerte sobre la zona del vapor si lo dejaste en lápiz.',
      action: 'goma'
    },
    {
      title: 'Piel suave, rubor y lentes dorados',
      instruction:
        'Pintá rostro y cuello en durazno pastel, aplicá rubor suave en las mejillas, pintá los ojos color ámbar miel y repasá los aros de los anteojos en dorado cálido.',
      tip: 'Un toque de sombra bajo la raya del pelo resalta enseguida la profundidad de la cara.',
      action: 'color'
    },
    {
      title: 'Melena miel con luces cálidas',
      instruction:
        'Coloreá el cabello con base castaño dorado dejando franjas más luminosas sobre las ondas superiores y sombras acarameladas cerca del cuello.',
      tip: 'Seguir siempre la dirección de cada rizo al pintar imita el brillo real del pelo.',
      action: 'color'
    },
    {
      title: 'Cárdigan avena y verde salvia',
      instruction:
        'Pintá el cárdigan en beige avena suave, alterná las guardas tejidas en verde salvia pastel y crema, y conservá marfil claro en la camisa interior.',
      tip: 'Oscurecé apenas la cara interna de las mangas y debajo del cuello para darle cuerpo.',
      action: 'color'
    },
    {
      title: 'Taza crema, cacao y manitos',
      instruction:
        'Rellená el interior de la taza con marrón cacao intenso, dejá el cuerpo cerámico en crema con sombrita beige y pintá las manitos en tono piel.',
      tip: 'Apenas una curva clara en el costado izquierdo de la taza da brillo de cerámica.',
      action: 'color'
    },
    {
      title: 'Pantalones topo cálido',
      instruction:
        'Coloreá ambos pantalones en tono topo khaki parejo, intensificando suavemente la sombra bajo el borde del cárdigan, la entrepierna y bajo las rodillas.',
      tip: 'Marcar contraste arriba y abajo de la línea de rodilla realza el bloque 3D Roblox.',
      action: 'color'
    },
    {
      title: 'Zapatos espresso y sombra del suelo',
      instruction:
        'Pintá los zapatos en marrón espresso con un brillo sutil en la puntera y completá la elipse del suelo con grafito suave extendido horizontalmente.',
      tip: 'Esos tonos tierra combinan increíble y dejan al soft boy con un aire acogedor.',
      action: 'color'
    }
  ],
  strokes: []
};
