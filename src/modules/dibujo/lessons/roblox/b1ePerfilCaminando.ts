import type { DrawingLesson } from '../../types';

const ROBLOX_MANNEQUIN_MATERIALS = [
  'Lápiz celeste o HB bien suave',
  'Lápiz 2B y goma blanca',
  'Microfibra o marcador negro fino',
  'Lápiz de grafito 4B y difumino'
];

const SLUG = 'maniqui-perfil-lateral-caminando';

/** Lección B1e: Perfil Lateral Caminando (promovida desde B1-5 · 30 micro-pasos) */
export const B1E_LESSON: DrawingLesson = {
  id: 'roblox-maniqui-perfil-lateral-caminando',
  code: 'B1e',
  levelId: 'nivel-roblox-maniquies',
  order: 5,
  title: 'Perfil Lateral Caminando',
  subtitle: 'Paso dinámico de costado hacia la derecha con braceo opuesto y rodillas flexionadas',
  emoji: '🚶‍♀️',
  category: 'roblox-maniquies',
  difficulty: 'Intermedio',
  durationMinutes: 20,
  materials: ROBLOX_MANNEQUIN_MATERIALS,
  coverImage: `./images/dibujo/roblox/${SLUG}-paso-30.webp`,
  stepImages: Array.from({ length: 30 }, (_, i) => `./images/dibujo/roblox/${SLUG}-paso-${i + 1}.webp`),
  steps: [
    {
      title: 'Bloque de cabeza en perfil casi puro',
      instruction:
        'Con lápiz celeste trazá el cilindro redondeado de la cabeza arriba del centro mirando hacia la derecha, ligeramente más angosto que en vista frontal.',
      tip: 'Aunque es perfil lateral, la cabeza clásica tipo cilindro conserva su ancho firme.',
      action: 'suave'
    },
    {
      title: 'Línea facial lateral y eje de caminata',
      instruction:
        'Marcá la guía vertical de perfil cerca del borde derecho de la cabeza, cruzala con la altura de los ojos y bajá un eje leve que conecte cuello y cadera.',
      tip: 'El eje vertical atravesando el lado izquierdo marca el lugar donde irían oreja o pelo.',
      action: 'suave'
    },
    {
      title: 'Cuello y torso fino de costado',
      instruction:
        'Dibujá el cuello corto y el torso angosto en perfil reloj de arena: curva suave en el pecho hacia la derecha y espalda ligeramente arqueada entrando en la cintura.',
      tip: 'Un torso más estilizado en lateral destaca enseguida la postura natural al caminar.',
      action: 'suave'
    },
    {
      title: 'Braceo opuesto de caminata',
      instruction:
        'Trazá el brazo izquierdo cercano balanceándose hacia atrás y el brazo derecho adelantándose por delante del torso, cerrando ambos extremos con pequeños arcos para las manos.',
      tip: 'Al caminar, los brazos siempre oscilan en dirección contraria para equilibrar las piernas.',
      action: 'suave'
    },
    {
      title: 'Zancada amplia en tijera',
      instruction:
        'Desde la cadera sacá el muslo cercano hacia atrás con flexión de rodilla en diagonal y el muslo delantero hacia el frente bajando casi recto hacia el paso.',
      tip: 'Separar bien los bloques de las piernas en tijera hace que la caminata se vea fluida y real.',
      action: 'suave'
    },
    {
      title: 'Apoyo de pies y línea del piso',
      instruction:
        'Ubicá el pie trasero elevado de talón apoyando solo la punta sobre el piso y el pie delantero completamente apoyado plano con la puntera hacia la derecha.',
      tip: 'Agregá el óvalo horizontal suave que abarca desde el talón de atrás hasta la punta delantera.',
      action: 'suave'
    },
    {
      title: 'Contorno redondeado del perfil cefálico',
      instruction:
        'Con lápiz 2B perfilá el contorno parejo de la cabeza cuidando las curvas de la frente, la parte posterior y la base curva del mentón.',
      tip: 'Al quedar despejada la cara derecha podés notar claramente la rotación del cilindro.',
      action: 'normal'
    },
    {
      title: 'Cuello cilíndrico y ejes suaves',
      instruction:
        'Definí el grosor lateral del cuello y mantené muy delicadas la cruz de perfil y la línea vertical sobre el lateral izquierdo de la cabeza.',
      tip: 'Esas referencias sutiles ayudan después a colocar cabello lateral o accesorios.',
      action: 'normal'
    },
    {
      title: 'Pecho proyectado y espalda curva',
      instruction:
        'Trazá la silueta del torso en perfil: hombro cercano redondo, caída curva del busto hacia la derecha y entrada bien marcada en la cintura trasera.',
      tip: 'Recordá sumar la pequeña guía punteada curva en la cintura para sugerir el volumen redondo.',
      action: 'normal'
    },
    {
      title: 'Cintura baja y encastre de la cadera',
      instruction:
        'Cerrá la curva inferior del torso donde se acopla la articulación de la pierna cercana, definiendo el arco superior de la cadera en diagonal.',
      tip: 'Esta zona funciona como bisagra: imaginá un disco circular oculto dentro del muslo.',
      action: 'normal'
    },
    {
      title: 'Brazo trasero en extensión',
      instruction:
        'Contorneá el hombro cercano, el brazo izquierdo echado atrás, la junta curva del codo y el antebrazo bajando con leve inclinación hasta la muñeca.',
      tip: 'Dejá que el brazo trasero se cruce suavemente sobre el contorno inferior de la espalda.',
      action: 'normal'
    },
    {
      title: 'Mano trasera en C de perfil',
      instruction:
        'Agregá el cilindro de la muñeca trasera y dibujá la pinza en C orientada hacia abajo, mostrando tanto el lomo curvado izquierdo como el borde interno abierto.',
      tip: 'Redondeá las dos puntas de la pinza para conservar el diseño suave tipo muñeco.',
      action: 'normal'
    },
    {
      title: 'Brazo delantero y mano adelantada',
      instruction:
        'Dibujá el brazo derecho saliendo por delante del pecho hacia la derecha, con la unión del codo, muñeca inclinada y pinza en C más abierta mirando al frente.',
      tip: 'Este brazo queda más alto y despejado, equilibrando la pierna delantera que avanza.',
      action: 'normal'
    },
    {
      title: 'Muslo trasero con tope circular',
      instruction:
        'Trazá el muslo izquierdo cercano inclinado levemente atrás destacando su amplia cúpula superior redondeada, la pared plana lateral y la cara frontal estrecha.',
      tip: 'La curva superior tipo disco muestra cómo gira toda la pierna hacia atrás al despegar.',
      action: 'normal'
    },
    {
      title: 'Pantorrilla trasera y flexión de rodilla',
      instruction:
        'Marcá el corte escalonado de la rodilla doblada y prolongá la pantorrilla hacia atrás y abajo hasta el pie trasero inclinado que despega el talón.',
      tip: 'El quiebre hacia atrás en la rodilla es lo que le da naturalidad al despegue del paso.',
      action: 'normal'
    },
    {
      title: 'Pierna delantera completa y sombra',
      instruction:
        'Trazá la pierna derecha adelantada pasando parcialmente por detrás en la cadera, flexionando su rodilla en ángulo hacia el pie plano al frente, y cerrá la sombra ovalada.',
      tip: 'Dibujá la pestaña del zapato tipo bloque sobresaliendo limpiamente hacia la derecha.',
      action: 'normal'
    },
    {
      title: 'Entintado nítido de la cabeza',
      instruction:
        'Repasá con microfibra el perímetro continuo de la cabeza con pulso firme, dejando sin entintar la cruz suave de perfil y la línea trasera.',
      tip: 'Un solo trazo curvo en cada esquina evita saltos visibles en la silueta.',
      action: 'firme'
    },
    {
      title: 'Entintado del cuello y torso lateral',
      instruction:
        'Entintá el contorno del cuello, la silueta delantera del pecho, la curva trasera de la espalda y el arco firme de unión con la cadera.',
      tip: 'Cuidá no entintar la pequeña línea punteada que cruza la cintura.',
      action: 'firme'
    },
    {
      title: 'Entintado del brazo y mano traseros',
      instruction:
        'Pasá a tinta el hombro cercano, el brazo que va hacia atrás, su división media, la muñeca y la curva completa de la pinza en C trasera.',
      tip: 'El contorno exterior bien firme separa el brazo de la zona clara de la espalda.',
      action: 'firme'
    },
    {
      title: 'Entintado del brazo y mano delanteros',
      instruction:
        'Entintá el segmento delantero del brazo derecho, su codo, el tubito de la muñeca y la pinza en C levantada frente al personaje.',
      tip: 'Resaltá la apertura interior de la pinza derecha para mantener su volumen claro.',
      action: 'firme'
    },
    {
      title: 'Entintado de los muslos en tijera',
      instruction:
        'Definí el arco superior redondeado del muslo cercano, sus aristas de bloque y el borde del muslo delantero que asoma detrás rumbo al frente.',
      tip: 'Dejá que el contorno del muslo cercano corte con nitidez delante del trasero.',
      action: 'firme'
    },
    {
      title: 'Entintado de rodillas flexionadas',
      instruction:
        'Remarcá el pliegue en ángulo de la rodilla trasera y la muesca marcada hacia adelante en la rodilla delantera, cuidando que cada arista mantenga perspectiva.',
      tip: 'Fijate cómo el pequeño escalón de ambas rodillas repite el lenguaje de los bloques anteriores.',
      action: 'firme'
    },
    {
      title: 'Entintado de pantorrillas y pies en paso',
      instruction:
        'Entintá la pantorrilla trasera con la punta apoyada y talón en el aire, y la pierna derecha bajando hasta el pie plano extendido hacia la derecha.',
      tip: 'Esperá unos segundos a que seque completamente la microfibra antes de borrar.',
      action: 'firme'
    },
    {
      title: 'Borrado limpio de líneas guía',
      instruction:
        'Con la goma blanca eliminá los trazos celestes y grafito excedente dejando la silueta nítida en tinta negra y conservando las rayitas punteadas suaves.',
      tip: 'Trabajá desde el centro hacia los bordes para no arrastrar tinta fresca.',
      action: 'goma'
    },
    {
      title: 'Sombra cilíndrica en la cabeza lateral',
      instruction:
        'Sombreá levemente el costado izquierdo posterior y la curva inferior del mentón dejando el frente derecho de la cabeza luminoso con un brillo vertical limpio.',
      tip: 'Este degradé suave hace girar el cilindro hacia la dirección en la que camina.',
      action: 'color'
    },
    {
      title: 'Volumen bajo el cuello y espalda',
      instruction:
        'Oscurecé la parte alta del cuello, aplicá gris suave bajo el pecho y a lo largo del costado izquierdo del torso, dejando clara la arista frontal derecha.',
      tip: 'Un sombreado más contenido en la espalda resalta el avance del pecho hacia la derecha.',
      action: 'color'
    },
    {
      title: 'Degradé en brazos en movimiento',
      instruction:
        'Aplicá sombras suaves en los bordes inferiores de ambos brazos, el pliegue interno del codo trasero y el hueco interior de cada pinza en C.',
      tip: 'La luz alta pega en el borde superior de cada cilindro y los redondea al instante.',
      action: 'color'
    },
    {
      title: 'Sombras en muslos en tijera',
      instruction:
        'Rellená con trama diagonal clara el plano lateral del muslo cercano y oscurecé bastante más el muslo delantero en la zona que queda detrás del cercano.',
      tip: 'Hacer más oscura la pierna de atrás ayuda muchísimo a separar ambas piernas en perfil.',
      action: 'color'
    },
    {
      title: 'Pantorrillas, muescas de rodilla y suelas',
      instruction:
        'Sombreá el reborde bajo cada rodilla, el lateral de la pantorrilla trasera en el aire y la pared lateral de la pierna delantera, preservando una luz limpia en los pies.',
      tip: 'Contrastá el pie trasero levantado con la base chata del pie delantero apoyado.',
      action: 'color'
    },
    {
      title: 'Sombra alargada y pulido final',
      instruction:
        'Rellená el óvalo del suelo con pasadas horizontales continuas que se intensifican bajo la punta trasera y el pie delantero, revisando bordes limpios.',
      tip: 'Con este perfil caminando ya podés animar escenas enteras de avatares en movimiento.',
      action: 'color'
    }
  ],
  strokes: []
};
