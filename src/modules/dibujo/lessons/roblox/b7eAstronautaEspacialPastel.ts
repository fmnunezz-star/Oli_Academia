import type { DrawingLesson } from '../../types';

const ROBLOX_BOY_MATERIALS = [
  'Lápiz celeste o HB suave',
  'Lápiz 2B y goma blanca',
  'Microfibra o marcador negro fino',
  'Lápices o marcadores de colores'
];

const SLUG = 'chico-astronauta-espacial-pastel';

/** Lección B7e: Astronauta Espacial Pastel (30 micro-pasos) */
export const B7E_LESSON: DrawingLesson = {
  id: 'roblox-chico-astronauta-espacial-pastel',
  code: 'B7e',
  levelId: 'nivel-roblox-chicos',
  order: 64,
  title: 'Astronauta Espacial Pastel',
  subtitle: 'Avatar masculino Roblox en traje espacial crema con casco burbuja transparente, mochila y saludo',
  emoji: '🚀',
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
        'Trazá con lápiz celeste suave un cuadrado redondeado en el centro alto para ubicar la cara del astronauta dejando lugar alrededor para el casco burbuja.',
      tip: 'No hagas la cabeza demasiado grande: el casco de vidrio va a sumar bastante volumen.',
      action: 'suave'
    },
    {
      title: 'Eje facial y volumen rubio',
      instruction:
        'Marcá la línea vertical guía sobre el rostro y dibujá un óvalo achatado arriba para el flequillo esponjoso dorado que se verá tras el visor.',
      tip: 'Mantener el eje centrado ayuda a ubicar la burbuja redonda con simetría.',
      action: 'suave'
    },
    {
      title: 'Casco burbuja y anillo del cuello',
      instruction:
        'Envolvé toda la cabeza con un círculo grande para la escafandra transparente y trazá abajo una elipse finita para el anillo coral del cuello.',
      tip: 'Apoyá los costados del círculo sobre dos óvalos chiquitos para prever las orejeras laterales.',
      action: 'suave'
    },
    {
      title: 'Traje espacial, mochila y saludo',
      instruction:
        'Armá la caja gruesa del torso, agregá el perfil redondeado de la mochila detrás a la derecha y levantá el brazo izquierdo en pose de saludo junto al otro caído.',
      tip: 'Hacé el brazo que saluda más alto y abierto para que el guante no se encime con el casco.',
      action: 'suave'
    },
    {
      title: 'Piernas rectas del traje espacial',
      instruction:
        'Bajá dos columnas acolchadas casi paralelas con una leve separación central para plantear las piernas del traje.',
      tip: 'Las piernas del traje espacial son un poquitito más gorditas que un pantalón común.',
      action: 'suave'
    },
    {
      title: 'Botas lunares y sombra ovalada',
      instruction:
        'Colocá dos óvalos bien redondeados abajo para las botas lunares y envolvé toda la base con la elipse horizontal de sombra.',
      tip: 'El pie derecho apoya unos milímetros más abajo para darle frescura al saludo.',
      action: 'suave'
    },
    {
      title: 'Ojos celestes y sonrisa abierta',
      instruction:
        'Con grafito redondeá la cara alegre, dibujá los ojos grandes con brillos altos, cejas levantadas y la boca abierta en una sonrisa muy contenta.',
      tip: 'Una lengüita curva bien chiquita dentro de la boca ya transmite entusiasmo espacial.',
      action: 'normal'
    },
    {
      title: 'Cabello rubio despeinado',
      instruction:
        'Trazá mechones esponjosos y suaves que caen sobre la frente y a los lados de las mejillas, respetando el espacio interior del visor.',
      tip: 'Redondeá levemente las puntas para acompañar la estética pastel tierna.',
      action: 'normal'
    },
    {
      title: 'Casco de vidrio, orejeras y brillo',
      instruction:
        'Definí el doble arco del casco transparente, las dos tapas ovaladas laterales, el reflejo curvo arriba a la izquierda y el anillo coral del cuello.',
      tip: 'Ese reflejo en medialuna dentro del vidrio hace que el casco parezca realmente transparente.',
      action: 'normal'
    },
    {
      title: 'Torso acolchado y panel geométrico',
      instruction:
        'Dibujá el cuerpo del traje con costuras verticales suaves, cinturón chato y los tres bloques geométricos simples en el pecho (sin letras ni números).',
      tip: 'Al dejar el panel con formas puras celestes y durazno se lee limpio y súper cute.',
      action: 'normal'
    },
    {
      title: 'Mochila espacial pastel',
      instruction:
        'Completá el contorno redondeado de la mochila asomando detrás del hombro y la cintura derecha con una división sutil horizontal.',
      tip: 'La mochila queda en segundo plano: trazala apenas más finita que el brazo delantero.',
      action: 'normal'
    },
    {
      title: 'Brazo izquierdo saludando y guante',
      instruction:
        'Bocetá la manga izquierda doblada hacia arriba, el puño acanalado coral y el guante azul acolchado abierto en saludo con pulgar separado.',
      tip: 'Dejar los dedos juntos tipo mitón adorable encaja perfecto con el look espacial chibi.',
      action: 'normal'
    },
    {
      title: 'Brazo derecho y guante en C',
      instruction:
        'Armá la manga derecha relajada con el parche cuadradito en el hombro, el puño acanalado coral y el guante azul en forma de C hacia abajo.',
      tip: 'Controlá que el tamaño de ambos guantes acolchados resulte parecido.',
      action: 'normal'
    },
    {
      title: 'Pierna izquierda y rodillera',
      instruction:
        'Definí el volumen recto de la pierna izquierda, la tira horizontal de la rodillera acolchada y la costura lateral.',
      tip: 'Redondear un poquito las esquinas de la rodillera ayuda a sentir la tela gruesa.',
      action: 'normal'
    },
    {
      title: 'Pierna derecha y rodillera',
      instruction:
        'Trazá la pierna derecha en paralelo, completando su rodillera redondeada y el borde inferior que se mete dentro de la bota lunar.',
      tip: 'Chequeá que ambas rodilleras queden casi a la misma altura.',
      action: 'normal'
    },
    {
      title: 'Botas lunares con puntera blanca',
      instruction:
        'Cerrá la base con dos botas gruesas de puntera blanca, borde coral y suela gruesa rayada apoyadas firmemente sobre el suelo.',
      tip: 'Hacé el empeine bien globoso para reforzar la idea de botas de gravedad cero.',
      action: 'normal'
    },
    {
      title: 'Entintado de la cara sonriente',
      instruction:
        'Con microfibra negra definí el contorno facial, los ojos redondos brillantes, las cejas contentas y la sonrisa abierta con su lengüita.',
      tip: 'Trabajá despacio la boca abierta para mantener simétricas las comisuras.',
      action: 'firme'
    },
    {
      title: 'Entintado de pelo y casco burbuja',
      instruction:
        'Pasá en limpio los mechones rubios interiores, el doble aro circular de la escafandra, las tapas laterales y el anillo coral bajo el mentón.',
      tip: 'Girar un poco la hoja te hace muchísimo más fácil cerrar curvas circulares largas.',
      action: 'firme'
    },
    {
      title: 'Entintado del torso y mochila',
      instruction:
        'Entintá el traje espacial, los tres bloques geométricos del pecho, la cintura marcada y la parte visible de la mochila trasera.',
      tip: 'Usá presión liviana en los cuadritos del panel para que no compitan con la cara.',
      action: 'firme'
    },
    {
      title: 'Entintado del brazo saludando',
      instruction:
        'Remarcá la manga levantada, las rayitas del puño coral y el guante celeste acolchado levantado saludando.',
      tip: 'Dejá limpia la separación entre el pulgar y la palma redondeada.',
      action: 'firme'
    },
    {
      title: 'Entintado del brazo derecho y guante',
      instruction:
        'Definí en tinta la manga derecha, el parche del hombro, el puño acanalado y el guante en forma de C.',
      tip: 'Cortá el trazo de la mochila detrás de la manga para dejar clara la profundidad.',
      action: 'firme'
    },
    {
      title: 'Entintado de piernas y rodilleras',
      instruction:
        'Repasá ambas piernas acolchadas, las rodilleras suaves y las costuras verticales laterales hasta llegar al borde de las botas.',
      tip: 'Dejá un espacio aireado sin líneas extra en el centro de los muslos.',
      action: 'firme'
    },
    {
      title: 'Entintado final de botas lunares',
      instruction:
        'Entintá ambas botas con sus punteras redondeadas, franjas coral y suelas gruesas antes de pasar la goma por todo el dibujo.',
      tip: 'Controlá que no quede ningún rincón abierto en el borde inferior de las suelas.',
      action: 'firme'
    },
    {
      title: 'Limpieza total de guías',
      instruction:
        'Con goma blanca borrá con suavidad las líneas celestes y el grafito sobrante hasta dejar impecable la escafandra y el traje sobre papel crema.',
      tip: 'Borrá siguiendo la curva del casco para no doblar la hoja.',
      action: 'goma'
    },
    {
      title: 'Piel durazno y ojos azul violáceo',
      instruction:
        'Pintá la carita en durazno pastel, sumá rubor rosado bajo ambos ojos, boca coral clarito e iris en azul violáceo brillante con reflejos blancos.',
      tip: 'Dejar un puntito luminoso bien nítido resalta muchísimo detrás del casco.',
      action: 'color'
    },
    {
      title: 'Cabello dorado suave',
      instruction:
        'Coloreá el flequillo y los mechones laterales en rubio miel pastel dejando zonas claras arriba y sombras doradas suaves cerca de las orejas.',
      tip: 'No cargues demasiado color así el casco sigue viéndose traslúcido.',
      action: 'color'
    },
    {
      title: 'Vidrio celeste y cuello coral',
      instruction:
        'Aplicá un velado celeste muy suave alrededor del borde interno del casco dejando blanco el brillo superior, pintá las orejeras en lavanda y el cuello en durazno coral.',
      tip: 'Dejar el centro sobre la cara casi sin azul conserva intacta la transparencia del vidrio.',
      action: 'color'
    },
    {
      title: 'Traje crema, guantes y mochila',
      instruction:
        'Sombreá con beige muy suave los pliegues del traje crema, pintá los bloques del pecho en celeste y durazno, la mochila en lavanda, los puños en coral y los guantes en celeste.',
      tip: 'Dejar las mangas y el torso mayormente crema hace que los detalles pastel brillen el doble.',
      action: 'color'
    },
    {
      title: 'Piernas del traje y rodilleras',
      instruction:
        'Sombreá suavemente las caras laterales e internas de las piernas crema con beige cálido y pintá las rodilleras con un gris azulado muy tenue.',
      tip: 'Un sombreado finito debajo de la cintura ayuda a despegar el torso de las piernas.',
      action: 'color'
    },
    {
      title: 'Botas coral y sombra del piso',
      instruction:
        'Pintá los laterales y suelas de las botas en coral pastel dejando punteras blancas limpias, y terminá la sombra del suelo en grafito horizontal suave.',
      tip: 'Revisá que los reflejos del casco y las punteras queden bien luminosos.',
      action: 'color'
    }
  ],
  strokes: []
};
