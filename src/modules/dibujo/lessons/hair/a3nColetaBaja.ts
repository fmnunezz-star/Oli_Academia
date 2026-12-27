import type { DrawingLesson } from '../../types';

const BASE = './images/dibujo/anime/coleta-baja-scrunchie';

/** Sección 3: Pelos y Peinados Anime · A3n (promovida desde A3-10 · 30 pasos) */
export const A3N_LESSON: DrawingLesson = {
  id: 'anime-coleta-baja-scrunchie',
  code: 'A3n',
  levelId: 'nivel-anime-pelos',
  order: 58,
  title: 'Coleta Baja con Scrunchie',
  subtitle: 'Ondas castaño rosado atadas de costado con scrunchie lila esponjoso',
  emoji: '💜',
  category: 'anime-pelos',
  difficulty: 'Base',
  durationMinutes: 18,
  materials: [
    'Lápiz celeste o HB suave',
    'Lápiz 2B y goma blanca',
    'Microfibra o marcador negro fino',
    'Lápices o marcadores de colores'
  ],
  coverImage: `${BASE}-paso-30.webp`,
  stepImages: Array.from({ length: 30 }, (_, i) => `${BASE}-paso-${i + 1}.webp`),
  steps: [
    {
      title: 'Esfera base de la cabeza',
      instruction:
        'Con lápiz celeste suave trazá un círculo amplio apenas arriba del centro de la hoja para armar el cráneo antes de sumar el peinado.',
      tip: 'Dejá bastante aire abajo y a la izquierda para que la coleta baja caiga cómoda sobre el hombro.',
      action: 'suave'
    },
    {
      title: 'Cruz guía 3/4 hacia la derecha',
      instruction:
        'Dibujá el eje vertical curvado hacia la derecha y una línea horizontal suave a la altura media-baja donde van a apoyarse ambos ojos.',
      tip: 'Seguí la curvatura de la esfera: ese giro sutil hace que la mirada se sienta natural y tridimensional.',
      action: 'suave'
    },
    {
      title: 'Mandíbula, oreja y rasgos base',
      instruction:
        'Sumá el contorno suave de las mejillas hasta el mentón, el óvalo de la oreja izquierda, los dos óvalos de los ojos y marquitas leves para cejas, nariz y sonrisa.',
      tip: 'Hacé el óvalo del ojo derecho un poquito más angosto para acompañar el ángulo de tres cuartos.',
      action: 'suave'
    },
    {
      title: 'Volumen del cabello y flequillo',
      instruction:
        'Rodeá la esfera por fuera con un domo amplio que marque el grosor del pelo, trazá la curva guía del flequillo y sugerí dos mechones finos a los costados.',
      tip: 'Dejá un espacio visible entre el cráneo y el borde externo del pelo para que el peinado tenga cuerpo.',
      action: 'suave'
    },
    {
      title: 'Óvalo del scrunchie y onda en S',
      instruction:
        'Ubicá un óvalo inclinado detrás de la oreja izquierda para el scrunchie y bajá una guía en forma de S que marque el flujo de la coleta.',
      tip: 'Envolvé el eje central con dos curvas abiertas que se afinan hacia la punta rizada.',
      action: 'suave'
    },
    {
      title: 'Cuello, hombros y cárdigan',
      instruction:
        'Cerrá la etapa celeste trazando las dos líneas del cuello, el escote redondo de la remera, la caída relajada de los hombros y los bordes del cárdigan.',
      tip: 'Controlá la armonía general entre la cabeza, la coleta y el torso antes de pasar al grafito.',
      action: 'suave'
    },
    {
      title: 'Contorno de mejillas y mentón',
      instruction:
        'Con lápiz 2B suave definí la curva delicada de las mejillas desde los costados de la cara hasta el mentón redondeado.',
      tip: 'Un trazo liviano y continuo evita que la línea de la mandíbula se vea rígida o quebrada.',
      action: 'normal'
    },
    {
      title: 'Oreja izquierda y líneas del cuello',
      instruction:
        'Bocetá el pabellón de la oreja con sus pliegues internos curvos y trazá los dos lados del cuello junto con la sombrita suave de la clavícula.',
      tip: 'Simplificá el interior de la oreja en dos o tres curvas limpias para conservar el estilo anime.',
      action: 'normal'
    },
    {
      title: 'Pestañas y párpados superiores',
      instruction:
        'Definí el arco grueso de las pestañas superiores con sus pelitos finos hacia afuera, los pliegues del párpado y los toques sutiles de la línea inferior.',
      tip: 'Mantené el grosor concentrado arriba de cada ojo para lograr una expresión tierna y serena.',
      action: 'normal'
    },
    {
      title: 'Iris, pupilas y brillos circulares',
      instruction:
        'Completá el contorno ovalado de cada iris apoyado debajo de la pestaña superior, sumá la pupila centrada y reservá dos círculos de brillo en el sector izquierdo.',
      tip: 'No rellenes de negro el interior ahora: dejar los círculos huecos te ayuda a colorear con claridad después.',
      action: 'normal'
    },
    {
      title: 'Cejas, nariz delicada y sonrisa',
      instruction:
        'Bocetá las cejas arqueadas suavemente sobre los ojos, la nariz mínima con una rayita curva y la sonrisa tranquila con un guioncito bajo el labio inferior.',
      tip: 'La sonrisa queda más dulce si dejás el centro del trazo apenas sugerido y levantás un poco las comisuras.',
      action: 'normal'
    },
    {
      title: 'Flequillo abierto sobre la frente',
      instruction:
        'Trazá los mechones puntiagudos del flequillo cayendo desde arriba con distintas aberturas para dejar entrever apenas las cejas.',
      tip: 'Alterná mechones anchos y finos para que el flequillo luzca aireado y no como un bloque plano.',
      action: 'normal'
    },
    {
      title: 'Corona y mechones sueltos laterales',
      instruction:
        'Dibujá la bóveda exterior del cabello con líneas internas que nacen en la raya superior y agregá los dos mechones ondulados que enmarcan las mejillas.',
      tip: 'Curvá las puntas de ambos mechones hacia adentro y hacia afuera en una S sutil para dar frescura.',
      action: 'normal'
    },
    {
      title: 'Frunces del scrunchie esponjoso',
      instruction:
        'Reemplazá el óvalo guía por el borde ondulado del scrunchie y sumá pliegues curvos que convergen hacia el centro fruncido donde aprieta el elástico.',
      tip: 'Pensá cada rizo de la tela como una almohadita blanda que se pliega sobre la vecina.',
      action: 'normal'
    },
    {
      title: 'Ondas sueltas de la coleta baja',
      instruction:
        'Hacé nacer los mechones desde debajo del scrunchie y guialos en ondas suaves que bajan sobre el hombro izquierdo hasta rematar en puntas curvas.',
      tip: 'Soltá una pequeña mecha hacia la izquierda y otra fina atrás para sumar naturalidad y movimiento.',
      action: 'normal'
    },
    {
      title: 'Remera blanca y cárdigan tejido',
      instruction:
        'Terminá el boceto dibujando el cuello redondo de la remera con pliegues livianos, la caída de las mangas y las rayitas horizontales de la vista acanalada del cárdigan.',
      tip: 'Espaciá parejo las rayitas del borde y acompañá la curvatura suave de la tela al bajar.',
      action: 'normal'
    },
    {
      title: 'Entintado limpio de los ojos',
      instruction:
        'Con microfibra negra fina pasá en firme las pestañas superiores, los pliegues del párpado, los iris, las pupilas y los círculos de luz en ambos ojos.',
      tip: 'Mantené firme la muñeca en el arco del iris y aligerá la presión en los pelitos finos de las pestañas.',
      action: 'firme'
    },
    {
      title: 'Tinta en cejas, nariz y sonrisa',
      instruction:
        'Repasá en negro las cejas delgadas, la rayita de la nariz, la sonrisa amable y el pequeño guion debajo del labio inferior.',
      tip: 'Usá un trazo corto y liviano para que la expresión facial conserve su calidez y delicadeza.',
      action: 'firme'
    },
    {
      title: 'Contorno firme de cara, oreja y cuello',
      instruction:
        'Entintá de un solo tirón la línea de las mejillas y el mentón, los pliegues internos de la oreja y las líneas del cuello y clavícula.',
      tip: 'Girar apenas la hoja te permite acompañar la curva de la mandíbula con más soltura.',
      action: 'firme'
    },
    {
      title: 'Tinta del flequillo, corona y mechones',
      instruction:
        'Pasá a tinta negra el domo superior del pelo, el flequillo escalonado, los trazos suaves de la raya y los dos mechones finos que caen a los costados.',
      tip: 'Afiná la punta de cada mechón levantando la microfibra rápido al final del recorrido.',
      action: 'firme'
    },
    {
      title: 'Volados marcados del scrunchie',
      instruction:
        'Remarcá el contorno esponjoso del scrunchie y definí cada pliegue de tela con líneas limpias que se pierden hacia el interior.',
      tip: 'Dejar algunos pliegues apenas más cortos evita recargar la tela y realza el volumen suave.',
      action: 'firme'
    },
    {
      title: 'Líneas fluidas de la coleta ondulada',
      instruction:
        'Entintá las ondas principales de la coleta siguiendo la dirección de caída y rematá los rulos inferiores con terminaciones livianas y puntiagudas.',
      tip: 'Usá trazos más seguros en el borde exterior y líneas finitas para las divisiones internas del pelo.',
      action: 'firme'
    },
    {
      title: 'Tinta de la remera y el cárdigan',
      instruction:
        'Cerrá el entintado pasando la remera blanca, los pliegues sutiles, los hombros redondeados del cárdigan y cada rayita del borde acanalado.',
      tip: 'Esperá unos segundos a que seque bien toda la tinta antes de apoyar la goma blanca.',
      action: 'firme'
    },
    {
      title: 'Limpieza total de guías celestes',
      instruction:
        'Con la goma blanca borrá con suavidad todas las líneas celestes y los restos de grafito hasta que el dibujo quede puro en tinta negra sobre papel crema.',
      tip: 'Sostené firme la hoja desde una esquina para no arrugarla mientras terminás de limpiar.',
      action: 'goma'
    },
    {
      title: 'Piel cálida, rubor y sombreado suave',
      instruction:
        'Pintá el rostro, la oreja y el cuello con un tono durazno claro, aplicá una sombra suave bajo el mentón y el flequillo, y sumá un rubor rosado con rayitas en ambas mejillas.',
      tip: 'Dejá la parte blanca de los ojos sin pintar para que la mirada resalte limpia y luminosa.',
      action: 'color'
    },
    {
      title: 'Ojos ámbar dorado con reflejos',
      instruction:
        'Rellená los iris degradando desde marrón oscuro arriba hacia ámbar dorado abajo, definí las pupilas y dejá intactos los dos círculos blancos de luz.',
      tip: 'Concentrar el tono miel en la base del iris le da brillo cálido y mucha profundidad a la mirada.',
      action: 'color'
    },
    {
      title: 'Base plana castaño rosado del pelo',
      instruction:
        'Aplicá un castaño rosado parejo sobre todo el cabello: la corona, el flequillo, los dos mechones laterales y las ondas completas de la coleta.',
      tip: 'Respetá los bordes del scrunchie, la oreja y el rostro para mantener limpios los contrastes.',
      action: 'color'
    },
    {
      title: 'Luces y sombras en las ondas',
      instruction:
        'Modelá el volumen del pelo oscureciendo los huecos detrás del flequillo, bajo el scrunchie y en los pliegues internos, y reservá brillos rosado claro en la corona y curvas de la coleta.',
      tip: 'Colocá las franjas de luz siguiendo siempre el recorrido de cada onda para simular pelo sedoso.',
      action: 'color'
    },
    {
      title: 'Scrunchie lila y cuello de remera',
      instruction:
        'Coloreá el scrunchie con lila pastel sombreado en lavanda dentro de cada frunce y dale sombreado gris suave a los pliegues del cuello y el pecho de la remera blanca.',
      tip: 'Dejar los lomos superiores del scrunchie casi blancos multiplica su aspecto acolchado y esponjoso.',
      action: 'color'
    },
    {
      title: 'Cárdigan crema acanalado y cierre',
      instruction:
        'Completá el retrato pintando el cárdigan en beige crema cálido, sombreando con tostado claro las arrugas de las mangas y los bordes internos del tejido acanalado.',
      tip: 'Compará el equilibrio entre el lila suave del scrunchie, el pelo castaño rosado y los tonos neutros de la ropa.',
      action: 'color'
    }
  ],
  strokes: []
};
