import type { DrawingLesson } from '../../types';

const ROBLOX_AVATAR_MATERIALS = [
  'Lápiz celeste o HB suave',
  'Lápiz 2B y goma blanca',
  'Microfibra o marcador negro fino',
  'Lápices o marcadores de colores'
];

const SLUG = 'boina-celeste-invierno';

/** Lección B2c: Boina Celeste de Invierno (promovida desde B2-3 · 30 micro-pasos) */
export const B2C_LESSON: DrawingLesson = {
  id: 'roblox-boina-celeste-invierno',
  code: 'B2c',
  levelId: 'nivel-roblox-avatares',
  order: 13,
  title: 'Boina Celeste de Invierno',
  subtitle: 'Avatar abrigado con boina con moño y pompones, lentes redondos, bufanda rayada y mangas mullidas',
  emoji: '🩵',
  category: 'roblox-avatares',
  difficulty: 'Intermedio',
  durationMinutes: 24,
  materials: ROBLOX_AVATAR_MATERIALS,
  coverImage: `./images/dibujo/roblox/${SLUG}-paso-30.webp`,
  stepImages: Array.from({ length: 30 }, (_, i) => `./images/dibujo/roblox/${SLUG}-paso-${i + 1}.webp`),
  steps: [
    {
      title: 'Óvalo de la cabeza y eje vertical',
      instruction:
        'Con lápiz celeste suave trazá el eje vertical en el centro de la hoja y dibujá arriba un óvalo redondeado para la cabeza de nuestro avatar de invierno.',
      tip: 'Dejá bastante aire arriba del óvalo para alojar la boina mullida, el moño grande y los pompones.',
      action: 'suave'
    },
    {
      title: 'Línea de ojos, lentes redondos y cuello',
      instruction:
        'Ubicá la horizontal de los ojos a mitad de la cabeza, trazá dos círculos parejos para los lentes redondos y marcá debajo una banda recta donde irá la bufanda.',
      tip: 'La bufanda va a tapar la boca y el mentón, así que concentrate en alinear bien los dos círculos de los ojos.',
      action: 'suave'
    },
    {
      title: 'Torso abrigado, volado y sombra del piso',
      instruction:
        'Planteá una caja ancha para el suéter invernal, abrí debajo un trapecio corto para la faldita con tablas y cerrá el alto total con una elipse suave en el suelo.',
      tip: 'Hacer el torso un poquito más esponjoso que en otros avatares ayuda a leer la ropa de abrigo.',
      action: 'suave'
    },
    {
      title: 'Mangas oversize caídas hacia afuera',
      instruction:
        'Desde los hombros dibujá dos cilindros gorditos inclinados hacia abajo: el izquierdo recto y el derecho apenas caído del hombro para ese estilo abrigado relajado.',
      tip: 'Las manos van escondidas adentro de los puños anchos, así que no hace falta plantear dedos.',
      action: 'suave'
    },
    {
      title: 'Piernas Roblox y postura firme',
      instruction:
        'Bajá dos prismas gruesos clásicos: la pierna izquierda derecha hacia abajo y la derecha apenas inclinada hacia afuera en diagonal, marcando la línea de rodilla y la suela.',
      tip: 'Dejar la suela derecha apenas en perspectiva vuelve mucho más natural toda la postura.',
      action: 'suave'
    },
    {
      title: 'Volumen de la melena y boina ladeada',
      instruction:
        'Envolvé ambos costados con ondas amplias de pelo largo hasta el puño del suéter y posá un óvalo ancho inclinado arriba para la boina con dos circulitos guía de los pompones.',
      tip: 'Mantené los dos pompones colgando hacia el lado izquierdo para balancear la caída del cabello.',
      action: 'suave'
    },
    {
      title: 'Lentes redondos y ojos grandes celestes',
      instruction:
        'Con grafito definí el aro finito y el puente de los lentes redondos, y adentro dibujá dos ojos grandes y brillantes con pestañas superiores tupidas y pupilas redondas.',
      tip: 'Reservá dos brillitos circulares iguales en cada iris para que la mirada parezca de nieve brillante.',
      action: 'normal'
    },
    {
      title: 'Mejillas rosadas y naricita mínima',
      instruction:
        'Redondeá apenas la curva visible de las mejillas sobre la bufanda, marcá un puntito mínimo para la nariz justo debajo del puente y sugerí el rubor suave.',
      tip: 'Como el mentón queda escondido, ese puntito de nariz y las mejillas sonrojadas dan toda la calidez.',
      action: 'normal'
    },
    {
      title: 'Flequillo suave y mechas sobre los lentes',
      instruction:
        'Trazá un flequillo tupido con curvita natural que cae sobre la frente y mechones ondulados que enmarcan ambos lados de los lentes hacia afuera.',
      tip: 'Dejá que un par de puntas rocen apenas la parte superior del aro para integrar el pelo con el rostro.',
      action: 'normal'
    },
    {
      title: 'Melena blanca larga con rizos en S',
      instruction:
        'Bocetá las ondas suaves y abundantes que caen sobre ambos hombros, abriendo puntitas curvas hacia afuera a la altura de las mangas y por detrás del suéter.',
      tip: 'No dibujes pelito por pelito: agrupá cada rizo en cintas curvas anchas que se afinan al final.',
      action: 'normal'
    },
    {
      title: 'Boina acolchada, moño y pompones',
      instruction:
        'Definí el pliegue esponjoso de la boina, posá el moño grande de cinta arriba a la izquierda y colgá de su nudo los dos pompones redondos y peluditos con hilitos cortos.',
      tip: 'Trazá el borde de cada pompón con ondulación chiquita para sugerir la textura suave de lana.',
      action: 'normal'
    },
    {
      title: 'Bufanda rayada con flecos',
      instruction:
        'Envolvé el cuello y la barbilla con la vuelta gruesa de la bufanda y dejá caer el extremo delantero hacia el lado izquierdo con sus rayas horizontales y flecos sueltos.',
      tip: 'Asegurate de que el borde superior tape exactamente la boca para lograr ese gesto abrigadito.',
      action: 'normal'
    },
    {
      title: 'Suéter con tablas y detalle central',
      instruction:
        'Completá el frente del suéter con su borde de voladitos en el cuello, la faja tejida en la cintura y el faldón inferior dividido en tablas parejas.',
      tip: 'Las líneas de las tablas siguen la leve curva de la cintura abriéndose hacia los costados.',
      action: 'normal'
    },
    {
      title: 'Campera celeste oversize y mangas caídas',
      instruction:
        'Dibujá las dos mangas acolchadas bien anchas con el hombro derecho caído, los puños acanalados con rayitas verticales y la abertura oscura donde se esconden las manos.',
      tip: 'Un par de pliegues curvos en los codos ya transmiten el grosor de la tela de invierno.',
      action: 'normal'
    },
    {
      title: 'Piernas cuadradas con bordado invernal',
      instruction:
        'Definí los bloques sólidos de las piernas con el quiebre horizontal de la rodilla derecha y sugerí suavemente los detalles de encaje y flores cerca de los tobillos.',
      tip: 'Dibujá los adornos del pantalón con lápiz apenas apoyado para que después se lean delicados.',
      action: 'normal'
    },
    {
      title: 'Zapatos plataforma y sombra suave',
      instruction:
        'Cerrá abajo con las suelas gruesas y los bordes planos de ambos zapatos Roblox y trazá el contorno de la elipse horizontal donde descansa el personaje.',
      tip: 'Cuidá que la suela derecha acompañe la inclinación diagonal de toda esa pierna.',
      action: 'normal'
    },
    {
      title: 'Entintado de ojos, lentes y pestañas',
      instruction:
        'Con microfibra pasá en limpio las pestañas gruesas, los iris, los brillos, el aro delicado de los lentes y el puntito de la nariz con pulso sereno.',
      tip: 'Para los lentes finos apoyá muy suave la punta así no compiten con el grosor de las pestañas.',
      action: 'firme'
    },
    {
      title: 'Entintado del flequillo y melena ondulada',
      instruction:
        'Repasá en limpio todos los mechones largos en ondas continuas y fluidas, afinando el trazo hacia cada rizo exterior que rodea los hombros.',
      tip: 'Girá un poco la hoja en las curvas grandes para que salgan suaves y sin cortes bruscos.',
      action: 'firme'
    },
    {
      title: 'Entintado de la boina, moño y pompones',
      instruction:
        'Entintá el contorno acolchado de la boina, el moño grande con los pliegues del lazo y el borde esponjoso de los dos pompones colgantes.',
      tip: 'Usá trazos cortitos y leves para sugerir el peluche de los pompones sin cerrar un círculo rígido.',
      action: 'firme'
    },
    {
      title: 'Entintado de la bufanda y sus flecos',
      instruction:
        'Pasá en limpio la vuelta que rodea el cuello, el borde del extremo colgante y cada uno de los flecos rectos en la punta inferior.',
      tip: 'No hace falta entintar rayas fuertes: dejar la separación limpia te deja pintarlas suaves luego.',
      action: 'firme'
    },
    {
      title: 'Entintado del suéter y mangas mullidas',
      instruction:
        'Remarcá las mangas acolchadas con sus pliegues de codo, los puños acanalados, el escote, la faja de cintura y las tablas ordenadas de la faldita.',
      tip: 'Recordá frenar la tinta en las mangas donde pasen por delante mechones sueltos del cabello.',
      action: 'firme'
    },
    {
      title: 'Entintado de los bloques de las piernas',
      instruction:
        'Entintá con firmeza las aristas rectas de ambas piernas y la marca sutil de la rodilla derecha dejando el interior despejado para los bordados pastel.',
      tip: 'Mantener las líneas de los bordados sin tinta negra gruesa conserva la estética de nieve suave.',
      action: 'firme'
    },
    {
      title: 'Entintado de suelas y zapatos plataforma',
      instruction:
        'Cerrá la base con los contornos nítidos de los dos zapatos gruesos y sus suelas dobles respetando la perspectiva de cada pie.',
      tip: 'Repasá despacio la esquina frontal de la suela derecha para que se vea firme y tridimensional.',
      action: 'firme'
    },
    {
      title: 'Limpieza total de guías celestes',
      instruction:
        'Pasá la goma blanca suavemente por toda la hoja para borrar las líneas celestes y el grafito suelto, dejando solo la tinta prolija sobre papel limpio.',
      tip: 'Sostené el papel plano desde arriba mientras borrás para evitar que se arrugue en la bufanda.',
      action: 'goma'
    },
    {
      title: 'Piel, rubor durazno y ojos celestes',
      instruction:
        'Pintá la piel clarita del sector visible de la cara, difuminá rubor durazno rosado bajo los lentes y coloreá los iris en celeste cielo con degradé más profundo arriba.',
      tip: 'Dejá intactos los dos brillitos blancos en cada ojo y pasá ocre suave sobre los aros metálicos.',
      action: 'color'
    },
    {
      title: 'Sombras hielo en el pelo blanco',
      instruction:
        'Conservá la melena nieve bien luminosa y sumá sombras celeste grisáceo muy suaves debajo del flequillo, detrás de los hombros y dentro de los rizos largos.',
      tip: 'Acompañar las mechas con un celestito pálido hace que el pelo parezca reflejar el cielo de invierno.',
      action: 'color'
    },
    {
      title: 'Boina celeste pastel y pompones blancos',
      instruction:
        'Coloreá la boina y el moño en celeste pastel suave dejando brillos arriba y sombreado más marcado junto al pliegue, y dale un borde gris clarito a los pompones blancos.',
      tip: 'Una sombra leve en la parte baja de cada pompón les da volumen redondo de peluche.',
      action: 'color'
    },
    {
      title: 'Bufanda rayada, suéter y mangas',
      instruction:
        'Alterná franjas celeste pastel y blanco puro en la bufanda, y pintá las mangas mullidas, el suéter y las tablas con celeste hielo dejando sombras en los pliegues.',
      tip: 'Oscurecé apenas la abertura interna de los puños para que las mangas se sientan profundas y abrigadas.',
      action: 'color'
    },
    {
      title: 'Pantalón crema, bordados y zapatos',
      instruction:
        'Trazá un baño crema muy suave sobre ambas piernas, pintá los delicados motivos florales y el encaje inferior en celeste acuarela y rematá las suelas en gris azulado claro.',
      tip: 'Mantené los tonos bien pálidos para que todo el conjunto conserve la armonía fría de invierno.',
      action: 'color'
    },
    {
      title: 'Sombra del piso y toque final',
      instruction:
        'Rellená el óvalo del suelo bajo los pies con grafito suave y parejo, revisá los brillos de los ojos y verificá que los bordes de las mangas queden impecables.',
      tip: 'La sombra gris bajo las suelas ancla al avatar en la hoja y resalta la luz pastel de toda la paleta.',
      action: 'color'
    }
  ],
  strokes: []
};
