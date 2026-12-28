import type { DrawingLesson } from '../../types';

const ROBLOX_MANNEQUIN_MATERIALS = [
  'Lápiz celeste o HB bien suave',
  'Lápiz 2B y goma blanca',
  'Microfibra o marcador negro fino',
  'Lápiz de grafito 4B y difumino'
];

const SLUG = 'maniqui-sentada-en-el-piso';

/** Lección B1g: Sentada en el Piso (promovida desde B1-7 · 30 micro-pasos) */
export const B1G_LESSON: DrawingLesson = {
  id: 'roblox-maniqui-sentada-en-el-piso',
  code: 'B1g',
  levelId: 'nivel-roblox-maniquies',
  order: 7,
  title: 'Sentada en el Piso',
  subtitle: 'Postura sentada en 3/4 con brazo apoyado atrás, mano sobre la rodilla y piernas dobladas',
  emoji: '🪑',
  category: 'roblox-maniquies',
  difficulty: 'Intermedio',
  durationMinutes: 22,
  materials: ROBLOX_MANNEQUIN_MATERIALS,
  coverImage: `./images/dibujo/roblox/${SLUG}-paso-30.webp`,
  stepImages: Array.from({ length: 30 }, (_, i) => `./images/dibujo/roblox/${SLUG}-paso-${i + 1}.webp`),
  steps: [
    {
      title: 'Bloque de cabeza desplazado a la izquierda',
      instruction:
        'Con lápiz celeste trazá la cabeza redondeada arriba un poquito a la izquierda del centro para dejar espacio cómodo a las piernas estiradas hacia la derecha.',
      tip: 'Antes de empezar, pensá el encuadre en diagonal para que los pies no queden pegados al borde.',
      action: 'suave'
    },
    {
      title: 'Cruz facial y eje inclinado de asiento',
      instruction:
        'Dibujá la cruz facial orientada levemente a la derecha y bajá un eje desde el cuello hasta la cadera que se inclina un poquito hacia atrás como descansando.',
      tip: 'Esa leve inclinación hacia atrás vuelve mucho más creíble una postura sentada.',
      action: 'suave'
    },
    {
      title: 'Cuello y torso sentado en 3/4',
      instruction:
        'Ubicá el cuello corto y construí el torso reloj de arena girado hacia la derecha, marcando la curva amplia del pecho y el apoyo horizontal bajo la cadera.',
      tip: 'Asegurate de que la cadera descanse en la zona media-baja de la hoja.',
      action: 'suave'
    },
    {
      title: 'Brazos de soporte y descanso',
      instruction:
        'Sacá el brazo izquierdo recto hacia atrás y abajo hasta la línea del piso para sostener el peso, y adelantá el brazo derecho doblándolo hacia el muslo derecho.',
      tip: 'Usar un brazo de apoyo detrás equilibra al instante toda la silueta sentada.',
      action: 'suave'
    },
    {
      title: 'Muslos horizontales doblados a 90 grados',
      instruction:
        'Desde la cadera proyectá ambos muslos hacia la derecha casi paralelos al suelo con topes bien redondeados, mostrando el pliegue profundo de flexión.',
      tip: 'En la postura sentada las caderas forman un cilindro grande girado visto de costado.',
      action: 'suave'
    },
    {
      title: 'Pantorrillas diagonales, pies y sombra',
      instruction:
        'Bajá ambas pantorrillas inclinadas hacia la derecha hasta posar los dos pies en el suelo en distintos niveles, y marcá una sombra larga que una mano trasera y pies.',
      tip: 'Verificá que la mano izquierda apoyada y ambos pies compartan la misma perspectiva de piso.',
      action: 'suave'
    },
    {
      title: 'Cabeza redondeada y proporciones',
      instruction:
        'Con lápiz 2B perfilá el contorno alto de la cabeza con la esquina derecha algo más recogida por el giro en tres cuartos y curvas mullidas arriba y abajo.',
      tip: 'Anotá mentalmente que el mentón cae justo sobre el centro del torso girado.',
      action: 'normal'
    },
    {
      title: 'Cuello cilíndrico y ejes tenues',
      instruction:
        'Definí el cuello bajo la barbilla con su curva de base y conservá bien delicadas la cruz punteada facial y el eje curvo suave del pecho.',
      tip: 'Esas referencias sutiles ayudan después a inclinar la mirada hacia la rodilla o hacia el frente.',
      action: 'normal'
    },
    {
      title: 'Hombros y busto girado hacia la derecha',
      instruction:
        'Dibujá el hombro cercano redondeado a la izquierda, la curva suave del pecho hacia el frente derecho y la espalda afinándose hacia la cintura.',
      tip: 'Marcá la curvatura del busto más llena en el contorno derecho para marcar el volumen.',
      action: 'normal'
    },
    {
      title: 'Cintura doblada y apoyo de cadera',
      instruction:
        'Entallá la cintura con su línea punteada curva y cerrá la base del torso justo encima de los dos muslos flexionados, dibujando el borde posterior sobre el piso.',
      tip: 'Fijate cómo se aplasta suavemente el borde inferior del muslo cercano donde toca el suelo.',
      action: 'normal'
    },
    {
      title: 'Brazo izquierdo firme hacia atrás',
      instruction:
        'Contorneá el hombro cercano, el brazo izquierdo extendido en diagonal descendente hacia la izquierda, el anillo del codo y el antebrazo hasta la muñeca.',
      tip: 'Mantené el brazo casi recto para transmitir que carga parte del peso del torso.',
      action: 'normal'
    },
    {
      title: 'Mano izquierda apoyada en el suelo',
      instruction:
        'Sumá el cilindro de la muñeca y trazá la pinza en C descansando con ambas puntas cerca del suelo, mirando hacia abajo y levemente hacia el cuerpo.',
      tip: 'Que la mano se apoye sobre la línea del piso evita la sensación de brazo flotante.',
      action: 'normal'
    },
    {
      title: 'Brazo derecho y mano sobre el muslo',
      instruction:
        'Dibujá el brazo derecho saliendo por delante del torso hacia la derecha, con codo suave y la pinza en C apoyada de manera natural sobre la rodilla lejana.',
      tip: 'Dejá que los bordes curvos de la mano abracen suavemente la curva superior del muslo.',
      action: 'normal'
    },
    {
      title: 'Muslos horizontales en paralelo',
      instruction:
        'Construí el gran muslo izquierdo cercano con su enorme cúpula circular posterior y cara superior plana, y detrás mostrá parcialmente el muslo derecho paralelo.',
      tip: 'Hacé el muslo cercano más grande y despejado para crear sensación inmediata de cercanía.',
      action: 'normal'
    },
    {
      title: 'Pantorrillas dobladas en ángulo',
      instruction:
        'Marcá los pliegues redondeados de ambas rodillas y bajá los dos bloques de pantorrillas inclinados hacia la derecha, mostrando tanto sus frentes como sus paredes laterales.',
      tip: 'Alineá las diagonales de ambas piernas para que se vean cómodas y bien apoyadas.',
      action: 'normal'
    },
    {
      title: 'Pies en perspectiva y sombra corrida',
      instruction:
        'Cerrá el pie cercano más grande y adelantado abajo a la derecha, el pie lejano un poco más arriba detrás, y dibujá el rastro diagonal de sombra desde la mano.',
      tip: 'Unir con sombra mano, glúteo y piernas sienta el maniquí completamente sobre el suelo.',
      action: 'normal'
    },
    {
      title: 'Entintado del contorno cefálico',
      instruction:
        'Con microfibra negra pasá en limpio toda la silueta de la cabeza sin entintar la cruz facial, cuidando que cada curva fluya sin escalones.',
      tip: 'Mantené una línea exterior uniforme en toda la vuelta de la cabeza.',
      action: 'firme'
    },
    {
      title: 'Entintado de cuello y torso',
      instruction:
        'Entintá el cuello, el hombro cercano, el pecho en tres cuartos, la curva trasera de la cintura y la base apoyada sobre las caderas.',
      tip: 'Dejá bien definida la línea del vientre que encuentra la curva superior de los muslos.',
      action: 'firme'
    },
    {
      title: 'Entintado del brazo y mano de apoyo',
      instruction:
        'Repasá el brazo izquierdo extendido atrás, su división de codo, la muñeca y la pinza en C posada firme sobre el piso.',
      tip: 'Resaltar un poquito la base inferior de la pinza transmite peso y contacto real.',
      action: 'firme'
    },
    {
      title: 'Entintado del brazo y mano en la rodilla',
      instruction:
        'Definí el brazo derecho inclinado hacia adelante y los contornos limpios de la mano en C descansando sobre el encuentro de rodilla y muslo.',
      tip: 'Cuidá que los bordes de la pinza no atraviesen el plano frontal de la pantorrilla.',
      action: 'firme'
    },
    {
      title: 'Entintado de las cúpulas de los muslos',
      instruction:
        'Pasá a tinta el amplio arco circular trasero del muslo cercano, sus aristas hacia la rodilla y el pedacito visible del muslo lejano por detrás.',
      tip: 'Esa gran curva redonda posterior es el detalle estrella de la postura sentada.',
      action: 'firme'
    },
    {
      title: 'Entintado de rodillas y pantorrillas',
      instruction:
        'Remarcá la unión escalonada de ambas rodillas y las paredes prismáticas de las dos pantorrillas bajando hacia los tobillos en ángulo.',
      tip: 'Conservá paralelas las aristas inclinadas de ambas piernas para máxima solidez.',
      action: 'firme'
    },
    {
      title: 'Entintado de ambos pies apoyados',
      instruction:
        'Entintá el escalón de los empeines y las bases redondeadas de los dos pies descansando sobre el piso en distintos planos de profundidad.',
      tip: 'Esperá unos segundos a que seque completamente la microfibra antes de borrar.',
      action: 'firme'
    },
    {
      title: 'Borrado de guías celestes',
      instruction:
        'Borrá suavemente las líneas celestes y trazos auxiliares de lápiz, dejando la figura limpia en tinta negra con sus ejes punteados suaves intactos.',
      tip: 'Si ves alguna miguita cerca del suelo, barréla suave hacia afuera del dibujo.',
      action: 'goma'
    },
    {
      title: 'Volumen cilíndrico en la cabeza',
      instruction:
        'Con grafito liviano sombreá el costado izquierdo y la curva del mentón dejando el frente derecho y la corona bien despejados con luz cálida.',
      tip: 'Difuminá con suavidad para conservar la textura limpia de la cabeza clásica.',
      action: 'color'
    },
    {
      title: 'Sombra en cuello y torsión del torso',
      instruction:
        'Oscurecé la parte alta del cuello, aplicá un degradé bajo el busto y reforzá el costado izquierdo de la cintura y la parte baja junto a los muslos.',
      tip: 'Mantener clara la parte derecha del torso subraya la luz que llega desde arriba.',
      action: 'color'
    },
    {
      title: 'Sombras tubulares en ambos brazos',
      instruction:
        'Sombreá las caras inferiores de ambos brazos, las divisiones de los codos y el hueco interior de la mano apoyada en el suelo y la de la rodilla.',
      tip: 'El lado interno de la mano izquierda recibe menos luz por estar cerca del piso.',
      action: 'color'
    },
    {
      title: 'Sombreado redondeado en muslos sentados',
      instruction:
        'Aplicá trazos suaves envolventes sobre la cara lateral del muslo cercano y oscurecé más el muslo lejano para empujarlo hacia atrás en la composición.',
      tip: 'Seguí la curva circular de la cadera al sombrear para realzar su volumen cilíndrico.',
      action: 'color'
    },
    {
      title: 'Pantorrillas, caras laterales y empeines',
      instruction:
        'Oscurecé las caras internas inclinadas de ambas pantorrillas y la sombra bajo las rodillas, dejando iluminados los frentes rectos y la cara superior de los pies.',
      tip: 'Contrastá la luz brillante de los empeines con la base apoyada contra el piso.',
      action: 'color'
    },
    {
      title: 'Sombra continua de asiento y cierre',
      instruction:
        'Rellená la sombra larga diagonal en el piso empezando bajo la mano izquierda, reforzando bajo la cadera y difuminando suave hasta los pies.',
      tip: 'Esta pose sentada queda divina para dibujar personajes con mochila, libro o mascota.',
      action: 'color'
    }
  ],
  strokes: []
};
