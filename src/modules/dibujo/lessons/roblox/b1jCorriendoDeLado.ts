import type { DrawingLesson } from '../../types';

const ROBLOX_MANNEQUIN_MATERIALS = [
  'Lápiz celeste o HB bien suave',
  'Lápiz 2B y goma blanca',
  'Microfibra o marcador negro fino',
  'Lápiz de grafito 4B y difumino'
];

const SLUG = 'maniqui-corriendo-de-lado';

/** Lección B1j: Corriendo de Lado (promovida desde B1-10 · 30 micro-pasos) */
export const B1J_LESSON: DrawingLesson = {
  id: 'roblox-maniqui-corriendo-de-lado',
  code: 'B1j',
  levelId: 'nivel-roblox-maniquies',
  order: 10,
  title: 'Corriendo de Lado',
  subtitle: 'Carrera lateral dinámica suspendida en el aire con gran zancada y braceo en ángulo',
  emoji: '🏃‍♀️',
  category: 'roblox-maniquies',
  difficulty: 'Intermedio',
  durationMinutes: 22,
  materials: ROBLOX_MANNEQUIN_MATERIALS,
  coverImage: `./images/dibujo/roblox/${SLUG}-paso-30.webp`,
  stepImages: Array.from({ length: 30 }, (_, i) => `./images/dibujo/roblox/${SLUG}-paso-${i + 1}.webp`),
  steps: [
    {
      title: 'Cabeza adelante en línea de carrera',
      instruction:
        'Con lápiz celeste suave trazá el bloque redondeado de la cabeza arriba y apenas hacia la derecha del centro, dejando buen margen libre atrás para la pierna extendida.',
      tip: 'Correr hacia la derecha te pide equilibrar toda la hoja entre el brazo delantero y el pie trasero.',
      action: 'suave'
    },
    {
      title: 'Cruz lateral y eje diagonal de impulso',
      instruction:
        'Marcá la cruz facial desplazando el eje vertical hacia el frente derecho y bajá la guía del tronco ligeramente inclinada hacia adelante para transmitir velocidad.',
      tip: 'Cuanto más inclinado va el eje del torso, más rápida y enérgica se siente la carrera.',
      action: 'suave'
    },
    {
      title: 'Cuello corto y torso ágil de perfil',
      instruction:
        'Dibujá el cilindro del cuello y armá el torso reloj de arena en vista lateral-3/4, con el pecho adelantado y la espalda entrando en curva limpia hacia la cintura.',
      tip: 'Asegurate de que la cadera también acompañe el empuje hacia adelante.',
      action: 'suave'
    },
    {
      title: 'Braceo amplio en forma de rayo',
      instruction:
        'Proyectá el brazo izquierdo cercano atrás y doblado hacia abajo, y el brazo derecho adelante doblado en ángulo hacia arriba, formando una dinámica línea en zigzag.',
      tip: 'Los codos bien doblados al correr transmiten mucha más fuerza que los brazos estirados.',
      action: 'suave'
    },
    {
      title: 'Gran zancada en tijera aérea',
      instruction:
        'Trazá el muslo derecho cercano lanzándose hacia adelante en diagonal larga y el muslo izquierdo trasero extendiéndose atrás con la rodilla doblada hacia arriba.',
      tip: 'Abrir ambas piernas en un ángulo amplio es la clave visual de una carrera explosiva.',
      action: 'suave'
    },
    {
      title: 'Pies en el aire y sombra ancha abajo',
      instruction:
        'Cerrá ambos bloques hasta los pies suspendidos sin tocar el suelo y dibujá bien abajo un óvalo horizontal alargado que abarque toda la apertura de la zancada.',
      tip: 'Que ninguno de los dos pies toque el piso confirma el momento exacto del vuelo al correr.',
      action: 'suave'
    },
    {
      title: 'Contorno redondeado de la cabeza',
      instruction:
        'Con lápiz 2B afiná la silueta de la cabeza manteniendo frente amplia a la derecha, parte trasera suave y esquinas parejas en las cuatro vueltas.',
      tip: 'Controlá que no se incline demasiado hacia atrás: tiene que mirar firme hacia su meta.',
      action: 'normal'
    },
    {
      title: 'Cuello cilíndrico y ejes suaves',
      instruction:
        'Definí el grosor lateral del cuello y dejá insinuadas con rayitas finas la cruz punteada facial orientada al frente derecho y la línea trasera vertical.',
      tip: 'Esas referencias sutiles ordenan la rotación de la cabeza sobre el torso inclinado.',
      action: 'normal'
    },
    {
      title: 'Hombros y pecho inclinado adelante',
      instruction:
        'Dibujá el hombro cercano redondeado, la caída curva del busto proyectada hacia la derecha y el arco marcado de la espalda entrando en la cintura.',
      tip: 'Recordá sumar la pequeña guía punteada horizontal siguiendo el ángulo del talle.',
      action: 'normal'
    },
    {
      title: 'Cintura angosta y base girada',
      instruction:
        'Afiná la cintura en perfil y trazá la base curva del torso abriendo una pequeña pestaña trasera y un frente firme sobre el disco superior del muslo.',
      tip: 'Esa leve curva en la parte posterior subraya el impulso del giro al correr.',
      action: 'normal'
    },
    {
      title: 'Brazo izquierdo lanzado hacia atrás',
      instruction:
        'Contorneá el hombro cercano, el brazo izquierdo echado atrás en diagonal, el pliegue suave del codo y el antebrazo bajando inclinado hasta la muñeca.',
      tip: 'Fijate cómo el antebrazo acompaña el ángulo del muslo delantero para equilibrar la figura.',
      action: 'normal'
    },
    {
      title: 'Mano trasera en C orientada abajo',
      instruction:
        'Sumá el tubito de la muñeca trasera y trazá la pinza en C orientada hacia abajo y atrás, con bordes curvos firmes y hueco interior despejado.',
      tip: 'Dejá bien separada esta mano de la pierna trasera para conservar limpia la silueta.',
      action: 'normal'
    },
    {
      title: 'Brazo derecho impulsado al frente',
      instruction:
        'Dibujá el brazo derecho saliendo por delante del pecho, doblado hacia arriba en el codo y terminando en una pinza en C elevada mirando al cielo y adelante.',
      tip: 'Levantar el puño delantero a la altura de la barbilla genera muchísima energía de carrera.',
      action: 'normal'
    },
    {
      title: 'Muslo delantero con enorme disco superior',
      instruction:
        'Trazá el muslo derecho cercano disparado hacia adelante destacando su gran curva circular superior en la cadera y las aristas largas hacia la rodilla.',
      tip: 'Este bloque ocupa el primer plano de la acción y marca toda la diagonal principal.',
      action: 'normal'
    },
    {
      title: 'Pantorrilla delantera y pie flexionado',
      instruction:
        'Marcá el quiebre de la rodilla adelantada y bajá el bloque inferior hasta el pie delantero con la punta inclinada hacia arriba como preparándose para aterrizar.',
      tip: 'Mostrar la cara inferior de la suela y el borde elevado del empeine añade mucho dinamismo.',
      action: 'normal'
    },
    {
      title: 'Pierna trasera doblada y sombra amplia',
      instruction:
        'Detrás de la cadera dibujá el muslo izquierdo extendido atrás, la rodilla doblada casi a noventa grados con el pie recogido atrás, y la sombra larga abajo.',
      tip: 'Alineá el talón trasero con el espacio vacío sobre el extremo izquierdo de la sombra.',
      action: 'normal'
    },
    {
      title: 'Entintado del contorno cefálico',
      instruction:
        'Con microfibra negra pasá en limpio toda la vuelta de la cabeza dejando intactas y suaves las líneas punteadas de dirección facial.',
      tip: 'Usá un movimiento ágil de muñeca para que las cuatro esquinas queden redondas y limpias.',
      action: 'firme'
    },
    {
      title: 'Entintado de cuello y torso dinámico',
      instruction:
        'Entintá el cuello, el hombro cercano, el pecho inclinado hacia la derecha, la curva trasera de la espalda y la base firme sobre la cadera.',
      tip: 'Cuidá la línea que separa el torso de la parte alta del brazo trasero.',
      action: 'firme'
    },
    {
      title: 'Entintado del brazo y pinza trasera',
      instruction:
        'Repasá el brazo izquierdo extendido atrás, su división de codo, el tubito de la muñeca y los bordes limpios de la pinza en C inferior.',
      tip: 'Dejá apenas más gruesa la línea exterior para destacar el brazo contra el papel blanco.',
      action: 'firme'
    },
    {
      title: 'Entintado del brazo y pinza delantera',
      instruction:
        'Pasá a tinta el brazo derecho subiendo frente al pecho, el codo doblado hacia adelante, la muñeca y la pinza en C abierta arriba.',
      tip: 'Resaltá el giro interior de la mano para leer bien que va empujando hacia adelante.',
      action: 'firme'
    },
    {
      title: 'Entintado del gran muslo delantero',
      instruction:
        'Definí con trazo decisivo el gran arco circular del muslo cercano, sus aristas frontales y laterales y la línea firme que lo separa del muslo de atrás.',
      tip: 'Ese contorno nítido superpone claramente la pierna principal por delante de todo.',
      action: 'firme'
    },
    {
      title: 'Entintado de rodilla y pie adelantado',
      instruction:
        'Remarcá el escalón de la rodilla delantera, los planos de la pantorrilla y el pie flexionado con su suela inclinada lista para pisar.',
      tip: 'Cuidá las esquinas de la suela porque es uno de los focos de movimiento más fuertes.',
      action: 'firme'
    },
    {
      title: 'Entintado de la pierna trasera en el aire',
      instruction:
        'Entintá el muslo y pantorrilla trasera que salen detrás de la cadera y cerrá el pie recogido con su puntera mirando hacia abajo.',
      tip: 'Esperá unos segundos a que seque completamente la microfibra antes de borrar.',
      action: 'firme'
    },
    {
      title: 'Borrado limpio de líneas celestes',
      instruction:
        'Con la goma blanca eliminá delicadamente las guías celestes y el lápiz sobrante dejando intacta la tinta negra y las líneas punteadas suaves.',
      tip: 'Prestá atención al aire blanco debajo de ambos pies para que quede impecable.',
      action: 'goma'
    },
    {
      title: 'Sombra cilíndrica en la cabeza lateral',
      instruction:
        'Sombreá suavemente la izquierda y la curva baja del mentón dejando el frente derecho de la cabeza luminoso con un brillo limpio que marca el avance.',
      tip: 'La luz alta lateral enfatiza hacia dónde está corriendo el personaje.',
      action: 'color'
    },
    {
      title: 'Sombra en cuello y torsión del torso',
      instruction:
        'Oscurecé debajo de la barbilla, aplicá un degradé sutil bajo el busto y reforzá la espalda y la zona cercana al encastre de los muslos.',
      tip: 'Mantener clara la arista delantera del pecho guía la vista en la dirección de la carrera.',
      action: 'color'
    },
    {
      title: 'Sombras tubulares en ambos brazos',
      instruction:
        'Sombreá los bordes inferiores de los dos brazos doblados, el interior de los codos y el hueco interno curvo de ambas pinzas en C.',
      tip: 'Un filo luminoso a lo largo de la cara superior mantiene la frescura de la luz.',
      action: 'color'
    },
    {
      title: 'Trama diagonal en muslo delantero',
      instruction:
        'Aplicá sombreado diagonal parejo en la amplia cara lateral del muslo derecho cercano, y oscurecé más la parte visible del muslo trasero para separarlos.',
      tip: 'Acompañar la inclinación de cada bloque con el rayado resalta la velocidad de la zancada.',
      action: 'color'
    },
    {
      title: 'Pantorrillas, suela alzada y pierna trasera',
      instruction:
        'Oscurecé la pantorrilla trasera recogida, la hendidura de cada rodilla y la suela visible inclinada del pie delantero dejando claro su empeine.',
      tip: 'El contraste entre la pierna trasera más oscura y el frente claro completa el efecto 3D.',
      action: 'color'
    },
    {
      title: 'Sombra ancha de carrera y acabado',
      instruction:
        'Rellená el óvalo largo bajo el vuelo con pasadas horizontales suaves más oscuras en el centro y difuminadas hacia ambos extremos, revisando limpieza general.',
      tip: 'Con este sprint lateral dominás toda la serie B1: ya estás lista para vestir tus avatares.',
      action: 'color'
    }
  ],
  strokes: []
};
