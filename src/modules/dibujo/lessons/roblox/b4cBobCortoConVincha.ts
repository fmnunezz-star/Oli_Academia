import type { DrawingLesson } from '../../types';

const ROBLOX_HAIR_MATERIALS = [
  'Lápiz celeste o HB suave',
  'Lápiz 2B y goma blanca',
  'Microfibra o marcador negro fino',
  'Lápices o marcadores de colores'
];

const SLUG = 'peinado-bob-corto-con-vincha';

/** Lección B4c: Bob Corto con Vincha (30 micro-pasos) */
export const B4C_LESSON: DrawingLesson = {
  id: `roblox-${SLUG}`,
  code: 'B4c',
  levelId: 'nivel-roblox-peinados',
  order: 32,
  title: 'Bob Corto con Vincha',
  subtitle: 'Corte bob esponjoso castaño cacao con flequillo liviano, vincha acolchada rosa y margarita',
  emoji: '🌸',
  category: 'roblox-peinados',
  difficulty: 'Base',
  durationMinutes: 17,
  materials: ROBLOX_HAIR_MATERIALS,
  coverImage: `./images/dibujo/roblox/${SLUG}-paso-30.webp`,
  stepImages: Array.from({ length: 30 }, (_, i) => `./images/dibujo/roblox/${SLUG}-paso-${i + 1}.webp`),
  steps: [
    {
      title: 'Cabeza redondeada ligeramente a la izquierda',
      instruction:
        'Con lápiz celeste suave dibujá la base cilíndrica de la cabeza Roblox centrada apenas hacia la izquierda para dar lugar al volumen extra del corte bob en la derecha.',
      tip: 'No hace falta que sea altísima: el bob se luce compacto y bien redondito.',
      action: 'suave'
    },
    {
      title: 'Eje vertical y altura de ojos del maniquí',
      instruction:
        'Marcá la línea punteada central de arriba abajo y cruzala con una curva suave sobre el tercio alto del rostro para ubicar el remate del flequillo recto.',
      tip: 'Tener esa referencia evita que el flequillo baje demasiado y achique la cara.',
      action: 'suave'
    },
    {
      title: 'Cúpula grande de la melena corta',
      instruction:
        'Envolvé toda la cabeza con un óvalo ancho y mullido que abrace los costados y cierre un poquito por debajo del mentón, planteando el formato redondo del bob.',
      tip: 'Pensá en una campanita suave que se ensancha levemente en las mejillas.',
      action: 'suave'
    },
    {
      title: 'Arco de la vincha y círculo de la flor',
      instruction:
        'Atravesá la parte alta de la cúpula con una banda curva gruesa que descanse atrás del flequillo y dibujá un círculo chico del lado derecho para la margarita.',
      tip: 'Si la vincha abraza la curva real del cráneo, se va a ver apoyada y no flotando.',
      action: 'suave'
    },
    {
      title: 'Línea guía de las puntas del flequillo',
      instruction:
        'Sobre la frente trazá una curva despeinada que baje en diagonal leve hacia la derecha para marcar la silueta liviana del flequillo desmechado.',
      tip: 'Dejar las esquinas laterales un poco más largas enmarca super lindo el rostro.',
      action: 'suave'
    },
    {
      title: 'Curva de las puntas recogidas hacia adentro',
      instruction:
        'A los costados dibujá dos arcos que se meten suavemente hacia el mentón, definiendo el remate característico del bob corto a la altura de la barbilla.',
      tip: 'Esos giros suaves hacia adentro le dan el efecto peinado de salón al corte.',
      action: 'suave'
    },
    {
      title: 'Contorno facial del maniquí con grafito',
      instruction:
        'Con lápiz 2B suave dibujá el perímetro limpio de las mejillas redondas y el mentón bajo del maniquí, parando justo donde descansan los mechones del costado.',
      tip: 'Presioná poco para que después sea sencillísimo borrar el exceso de guías.',
      action: 'normal'
    },
    {
      title: 'Borde superior detrás de la vincha',
      instruction:
        'Bocetá el domo esponjoso del pelo castaño que asoma apenas por encima de la vincha acolchada, con una pequeña división natural casi en el centro.',
      tip: 'Sumar un par de hebras finas en lo alto rompe la rigidez del contorno redondo.',
      action: 'normal'
    },
    {
      title: 'Margarita blanca sobre el costado derecho',
      instruction:
        'Dentro del círculo guía dibujá el centro redondo de la flor y siete u ocho pétalos alargados y gorditos dispuestos en forma de abanico prolijo.',
      tip: 'No hagas todos los pétalos exactos de largo: una leve variación se ve más tierna.',
      action: 'normal'
    },
    {
      title: 'Vincha acolchada pastel detrás de la flor',
      instruction:
        'Cerrá la banda gruesa de la vincha con líneas paralelas suaves que se estrechan ligeramente al esconderse entre los mechones laterales de ambos lados.',
      tip: 'Dejá que los pétalos de la margarita monten sobre el borde de la vincha para darle relieve.',
      action: 'normal'
    },
    {
      title: 'Mitad izquierda del flequillo liviano',
      instruction:
        'Bajá mechones delgados y curvos desde el borde inferior de la vincha hacia el frente izquierdo, terminando en puntas separadas que dejen ver la frente blanca.',
      tip: 'Dejá pequeños triangulitos libres entre mechas para que el flequillo se sienta aireado.',
      action: 'normal'
    },
    {
      title: 'Mitad derecha del flequillo escalonado',
      instruction:
        'Completá el resto del flequillo abriendo los mechones suavemente hacia la sien derecha y enlazándolos con el arranque del mechón de la mejilla.',
      tip: 'Las líneas que nacen juntas bajo la vincha ordenan la caída de todo el frente.',
      action: 'normal'
    },
    {
      title: 'Volumen alto del lado izquierdo del bob',
      instruction:
        'Trazá los mechones arqueados que envuelven la parte superior izquierda, con una o dos hebras finitas sueltas que flotan por fuera de la curva principal.',
      tip: 'Darle un poquito de panza hacia afuera a esta altura evita que el corte quede chato.',
      action: 'normal'
    },
    {
      title: 'Puntas hacia adentro del lado izquierdo',
      instruction:
        'Cerrá la parte baja izquierda con tres o cuatro mechones afilados que se doblan hacia el mentón y dejan dos puntitas rebeldes apenas asomando atrás.',
      tip: 'Recordá que los mechones pegados a la cara suelen curvarse un poquito más rápido.',
      action: 'normal'
    },
    {
      title: 'Volumen superior del lado derecho',
      instruction:
        'Construí el flanco derecho que asoma detrás de la margarita y el final de la vincha, dibujando curvas suaves y paralelas con hebras ligeras afuera.',
      tip: 'Es normal que este costado quede un pelín más abombado para acompañar la vista natural.',
      action: 'normal'
    },
    {
      title: 'Remate en capas del lado derecho',
      instruction:
        'Terminá la caída inferior derecha formando puntas en capas que abrazan el ángulo de la mandíbula y se meten suavemente bajo el nivel del mentón.',
      tip: 'Equilibrá el largo total mirando de reojo ambos lados del bob antes de pasar a tinta.',
      action: 'normal'
    },
    {
      title: 'Entintado del contorno bajo del rostro',
      instruction:
        'Con microfibra negra definí limpiamente las mejillas redondas y la curva suave del mentón del maniquí, cuidando que ambos bordes terminen dentro del pelo.',
      tip: 'Una sola línea fluida y segura hace que la cabeza luzca pulida al instante.',
      action: 'firme'
    },
    {
      title: 'Entintado del domo superior y la vincha alta',
      instruction:
        'Repasá el borde del cabello detrás de la vincha y las curvas suaves superiores de la banda acolchada rosa, levantando la pluma justo al llegar a la flor.',
      tip: 'Respetar los pétalos en primer plano evita cruces molestos de tinta.',
      action: 'firme'
    },
    {
      title: 'Entintado de la margarita y extremos de la vincha',
      instruction:
        'Pasá en limpio el botón central y los pétalos de la margarita junto con los dos extremos angostos de la vincha que se meten entre las mechas.',
      tip: 'Usá la punta más liviana del marcador para los detalles chiquitos de la flor.',
      action: 'firme'
    },
    {
      title: 'Entintado de todo el flequillo desmechado',
      instruction:
        'Entintá mechón por mechón el flequillo desde el borde de la vincha hacia las puntas finas, dejando líneas interiores suaves para el futuro brillo.',
      tip: 'Afinar la presión al final de cada punta logra un acabado súper delicado.',
      action: 'firme'
    },
    {
      title: 'Entintado completo del costado izquierdo',
      instruction:
        'Trazá en limpio toda la curva izquierda del corte bob, desde los mechones altos hasta las puntas enroscadas bajo la mejilla y las hebras sueltas.',
      tip: 'No te apures en las puntitas abiertas de la base: son las que le dan personalidad al bob.',
      action: 'firme'
    },
    {
      title: 'Entintado del tramo alto derecho',
      instruction:
        'Delineá la caída superior derecha que baja junto a la margarita y la vincha, manteniendo separadas las ondas suaves y los pelos finos del borde exterior.',
      tip: 'Cuidá de no encimar la línea de pelo sobre los bordes inferiores de la flor.',
      action: 'firme'
    },
    {
      title: 'Entintado de las puntas derechas finales',
      instruction:
        'Cerrá la parte inferior derecha entintando cada capa que abraza el mentón hasta que toda la silueta corta y mullida quede definida con nitidez.',
      tip: 'Verificá que las líneas de las capas inferiores no queden demasiado pesadas en los huecos.',
      action: 'firme'
    },
    {
      title: 'Borrado prolijo sobre el bob y la vincha',
      instruction:
        'Pasá la goma blanca por toda la hoja para eliminar los arcos celestes de la vincha, la campana del bob y las rayas de grafito debajo de la tinta seca.',
      tip: 'Cuidá de sostener bien la hoja al pasar la goma sobre las puntas finas de abajo.',
      action: 'goma'
    },
    {
      title: 'Volumen gris sutil en el maniquí',
      instruction:
        'Sombreá las mejillas exteriores y la sombra bajo el mentón con gris clarito en trazos suaves, manteniendo el centro de la cara completamente luminoso.',
      tip: 'Este sombreado mínimo ya hace que el bob abrace el rostro en tres dimensiones.',
      action: 'color'
    },
    {
      title: 'Vincha acolchada en rosa pastel',
      instruction:
        'Pintá la vincha con rosa bebé parejo, reforzando un poco los extremos que se meten bajo el pelo y dejando una bandita clara en el arco superior.',
      tip: 'Evitá pintar por encima de los pétalos de la margarita para que conserve su blanco crema.',
      action: 'color'
    },
    {
      title: 'Margarita crema con centro amarillo suave',
      instruction:
        'Rellená el centro redondo de la flor en amarillo manteca pastel y sombreá apenas la base de cada pétalo con gris cálido muy suavecito.',
      tip: 'Pintar poquito en el blanco da sensación de volumen sin ensuciar la flor.',
      action: 'color'
    },
    {
      title: 'Castaño cacao en la corona y el flequillo',
      instruction:
        'Coloreá la parte alta y el flequillo en castaño cacao suave dejando una franja horizontal iluminada sin pintar fuerte a mitad de la frente.',
      tip: 'Las pasadas finas y juntas imitan el brillo sedoso de un corte lacio.',
      action: 'color'
    },
    {
      title: 'Color y capas en el lado izquierdo',
      instruction:
        'Rellená la caída izquierda del bob alternando castaño medio en los huecos profundos con una banda crema clara en la panza curva del cabello.',
      tip: 'Oscurecer los mechones más cercanos al cuello ayuda a redondear el corte.',
      action: 'color'
    },
    {
      title: 'Costado derecho y acabado sedoso final',
      instruction:
        'Completá el costado derecho con el mismo castaño cacao y brillo pastel, emparejando las sombras bajo el flequillo y alrededor de la vincha rosa.',
      tip: 'Un par de trazos suaves en las puntitas inferiores cierran el peinado con mucha prolijidad.',
      action: 'color'
    }
  ],
  strokes: []
};
