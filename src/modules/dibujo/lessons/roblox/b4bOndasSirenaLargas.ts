import type { DrawingLesson } from '../../types';

const ROBLOX_HAIR_MATERIALS = [
  'Lápiz celeste o HB suave',
  'Lápiz 2B y goma blanca',
  'Microfibra o marcador negro fino',
  'Lápices o marcadores de colores'
];

const SLUG = 'peinado-ondas-sirena-largas';

/** Lección B4b: Ondas Sirena Largas (30 micro-pasos) */
export const B4B_LESSON: DrawingLesson = {
  id: `roblox-${SLUG}`,
  code: 'B4b',
  levelId: 'nivel-roblox-peinados',
  order: 31,
  title: 'Ondas Sirena Largas',
  subtitle: 'Melena larga ondulada en degradé celeste, menta y lavanda con hebilla de estrella de mar',
  emoji: '🌊',
  category: 'roblox-peinados',
  difficulty: 'Base',
  durationMinutes: 19,
  materials: ROBLOX_HAIR_MATERIALS,
  coverImage: `./images/dibujo/roblox/${SLUG}-paso-30.webp`,
  stepImages: Array.from({ length: 30 }, (_, i) => `./images/dibujo/roblox/${SLUG}-paso-${i + 1}.webp`),
  steps: [
    {
      title: 'Óvalo cilíndrico superior del maniquí',
      instruction:
        'Ubicá el maniquí Roblox un poquito más arriba del centro de la hoja con lápiz celeste suave para dejar todo el largo inferior libre para las ondas sirena.',
      tip: 'Pensar la ubicación desde el primer trazo evita que las puntas se corten abajo.',
      action: 'suave'
    },
    {
      title: 'Raya media y nivel de la frente',
      instruction:
        'Trazá un eje vertical punteado que suba hasta lo más alto de la coronilla y una guía curva suave sobre las mejillas para medir las mechas del flequillo partido.',
      tip: 'Una raya bien centrada ordena de entrada la caída simétrica de ambos laterales.',
      action: 'suave'
    },
    {
      title: 'Volumen envolvente de la corona',
      instruction:
        'Dibujá un óvalo amplio alrededor de la mitad superior de la cabeza marcando el colchón esponjoso donde nacen todas las ondas largas.',
      tip: 'Respetá bastante aire sobre la frente para que el cabello tenga altura de peinado de fantasía.',
      action: 'suave'
    },
    {
      title: 'Arcos abiertos del flequillo partido',
      instruction:
        'Desde la parte alta del eje central sacá dos curvas simétricas que se abren hacia las sienes dejando despejado el centro redondeado de la carita.',
      tip: 'Esas curvas en ala son la base del peinado de sirena antes de entrar en las ondas gruesas.',
      action: 'suave'
    },
    {
      title: 'Silueta en S de las caídas y el fondo',
      instruction:
        'Bajá dos líneas serpenteantes anchas por cada costado desde los pómulos hasta abajo del todo y cerrá un arco suave bajo el mentón para situar la melena trasera.',
      tip: 'Imaginá el agua moviéndose: las ondas más amplias se ven siempre más livianas.',
      action: 'suave'
    },
    {
      title: 'Círculo de la estrella y contorno inferior',
      instruction:
        'Reservá un círculo chico cerca de la sien izquierda para la hebilla de estrella de mar y dibujá una elipse suave punteada donde descansarán todas las puntas inferiores.',
      tip: 'Anotar el espacio de la estrella antes del boceto te ahorra borrar pelo encima.',
      action: 'suave'
    },
    {
      title: 'Rostro redondeado del maniquí en lápiz',
      instruction:
        'Con lápiz 2B suave pasá en limpio el contorno despejado de la frente recta, los laterales suaves y el mentón curvo del bloque Roblox.',
      tip: 'Fijate que la cara quede limpia y simétrica bajo el arco de las ondas frontales.',
      action: 'normal'
    },
    {
      title: 'Coronilla partida y ondas superiores',
      instruction:
        'Bocetá las dos mitades redondeadas que se juntan en la raya del medio, sumando líneas largas de mechones que caen suavemente desde arriba.',
      tip: 'Dale un pequeño hundimiento en la raya central para que se note el nacimiento real del cabello.',
      action: 'normal'
    },
    {
      title: 'Hebilla de estrella de mar en la sien',
      instruction:
        'Dentro del círculo izquierdo dibujá una estrella de cinco puntas gorditas y redondeadas, decorándola con puntitos suaves en el centro de cada brazo.',
      tip: 'Inclinarla un poquito acompañando el ángulo del pelo hace que parezca apoyada de verdad.',
      action: 'normal'
    },
    {
      title: 'Flequillo lateral izquierdo desplegado',
      instruction:
        'Definí el mechón frontal izquierdo que nace en la raya media y se curva hacia afuera rozando la parte baja de la estrella de mar en punta fina.',
      tip: 'Alterná una línea curva principal con una hebra fina que asome debajo.',
      action: 'normal'
    },
    {
      title: 'Flequillo lateral derecho simétrico',
      instruction:
        'Completá el mechón derecho abriéndolo en un arco espejo sobre la sien opuesta, afinando la punta para que acompañe la línea del pómulo.',
      tip: 'Cuidá que las aberturas de ambos lados sobre la frente mantengan un ancho parecido.',
      action: 'normal'
    },
    {
      title: 'Ondas medias del lado izquierdo',
      instruction:
        'Bajá tres mechones ondulados que se entrelazan desde las sienes hasta la mitad inferior del lado izquierdo, alternando curvas hacia afuera y hacia adentro.',
      tip: 'Dejá que un mechón pase apenas delante del otro para sumar textura de mar.',
      action: 'normal'
    },
    {
      title: 'Ondas medias del lado derecho',
      instruction:
        'Construí el bloque ondulado derecho siguiendo el mismo ritmo en S que el izquierdo, con mechas finitas que asoman por el borde exterior.',
      tip: 'No hace falta copiar cada curva idéntica: pequeñas diferencias lo hacen más real.',
      action: 'normal'
    },
    {
      title: 'Rizos finales inferiores izquierdos',
      instruction:
        'Cerrá la caída izquierda transformando cada onda en puntas curvadas tipo ola que flotan hacia los costados y hacia el centro abajo.',
      tip: 'Usá curvas en gancho chiquitas en las terminaciones para lograr el efecto sirena.',
      action: 'normal'
    },
    {
      title: 'Rizos finales inferiores derechos',
      instruction:
        'Rematá la base de la melena derecha con puntas espiraladas delgadas que se recogen en dirección al eje central sin taparlo.',
      tip: 'Asegurate de que el punto más bajo de ambos lados quede a una altura similar.',
      action: 'normal'
    },
    {
      title: 'Melena trasera debajo del mentón',
      instruction:
        'Uní los dos costados llenando el fondo bajo la barbilla con mechas largas suaves y onduladas que terminan en un fleco central en punta.',
      tip: 'Trazar estas líneas con menos fuerza te ayuda a distinguir que el pelo pasa por atrás.',
      action: 'normal'
    },
    {
      title: 'Entintado del bloque facial en limpio',
      instruction:
        'Con microfibra negra repasá la curva inferior del mentón y las paredes de la cabeza cilíndrica deteniéndote justo en los bordes del flequillo partido.',
      tip: 'Apoyá la muñeca firme sobre la mesa para que las curvas laterales salgan sin temblar.',
      action: 'firme'
    },
    {
      title: 'Entintado de la coronilla y la raya media',
      instruction:
        'Pasá a tinta el contorno superior abombado y las líneas de partición central de las ondas superiores, suavizando la presión hacia las sienes.',
      tip: 'Mantener aire entre las líneas internas le da brillo instantáneo a la melena pastel.',
      action: 'firme'
    },
    {
      title: 'Entintado de la estrella y mechas altas',
      instruction:
        'Repasá primero el borde redondeado de la estrella de mar con sus puntitos mínimos, y después entintá ambos lados del flequillo lateral abierto.',
      tip: 'Si dejás una rayita cortita en el lomo de la estrella, parece un accesorio nacarado.',
      action: 'firme'
    },
    {
      title: 'Entintado de las ondas medias izquierdas',
      instruction:
        'Delineá de un tirón largo las ondas gruesas y los mechones sueltos del flanco izquierdo para que el trazo conserve elasticidad marina.',
      tip: 'Levantá rápido la punta en las curvas que terminan hacia afuera.',
      action: 'firme'
    },
    {
      title: 'Entintado de las ondas medias derechas',
      instruction:
        'Hacé lo mismo sobre la caída derecha marcando los bordes exteriores con seguridad y manteniendo más finitos los quiebres interiores.',
      tip: 'Seguir el sentido de cada onda de arriba hacia abajo mantiene la fluidez.',
      action: 'firme'
    },
    {
      title: 'Entintado de la melena bajo el mentón',
      instruction:
        'Pasá en limpio las mechas largas que caen por detrás entre ambos lados, cuidando que no se cierren demasiado negras al cruzarse debajo de la cara.',
      tip: 'Alivianar el trazo atrás conserva la lectura de profundidad en dos planos.',
      action: 'firme'
    },
    {
      title: 'Entintado de las puntas inferiores sirena',
      instruction:
        'Completá el contorno de todas las puntas retorcidas de la base izquierda y derecha afinando cada gancho final sobre el papel.',
      tip: 'Repasá con calma las puntas que se cruzan para no engrosar las uniones.',
      action: 'firme'
    },
    {
      title: 'Limpieza de guías en la melena sirena',
      instruction:
        'Borrá despacio con goma blanca los óvalos celestes, la elipse punteada del fondo y el lápiz de construcción hasta dejar limpios la estrella de mar y cada rizo.',
      tip: 'Sacudí las virutas de goma suavemente con el dorso de la mano para no correr la tinta.',
      action: 'goma'
    },
    {
      title: 'Sombra cilíndrica en la carita blanca',
      instruction:
        'Sombreá con gris clarito los dos costados interiores y el bajo mentón del maniquí para redondear el volumen del rostro antes de sumar los tonos del océano.',
      tip: 'Un sombreado apenas insinuado mantiene intacto el brillo del centro.',
      action: 'color'
    },
    {
      title: 'Cielo y lavanda pastel en la corona',
      instruction:
        'Pintá la parte superior y el flequillo en celeste perlado suave con matices lilas junto a la raya media, y dale color arena crema a la estrella de mar.',
      tip: 'Presioná muy poquito cerca de la mitad del flequillo para respetar la banda de brillo.',
      action: 'color'
    },
    {
      title: 'Transición celeste hacia verde agua',
      instruction:
        'En el tramo medio de ambos laterales empezá a fundir el celeste con pasadas suaves de agua marina y menta clara siguiendo el vaivén de las ondas.',
      tip: 'Superponer ambos lápices en diagonal logra un degradé natural sin líneas cortantes.',
      action: 'color'
    },
    {
      title: 'Profundidad menta en la caída media',
      instruction:
        'Reforzá el sombreado fresco dentro de los pliegues traseros debajo del mentón y en los valles de cada rizo para que las olas delanteras se despeguen.',
      tip: 'Un toque de gris azulado suave bajo el mentón da profundidad sin oscurecer el estilo pastel.',
      action: 'color'
    },
    {
      title: 'Degradé lila en las puntas izquierdas',
      instruction:
        'Teñí las puntas retorcidas de la base izquierda con lavanda rosado delicado, dejando que se mezcle hacia arriba con el verde menta de las ondas medias.',
      tip: 'Usá trazos largos en la dirección del rizo para fundir los colores como acuarela seca.',
      action: 'color'
    },
    {
      title: 'Puntas derechas lilas y pulido final',
      instruction:
        'Completá las puntas derechas en lavanda suave, equilibrá los brillos crema en las curvas altas y repasá los puntitos durazno de la estrella de mar.',
      tip: 'Un contraste sutil entre la estrella cálida y el pelo frío hace que todo el conjunto brille.',
      action: 'color'
    }
  ],
  strokes: []
};
