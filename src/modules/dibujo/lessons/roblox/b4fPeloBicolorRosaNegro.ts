import type { DrawingLesson } from '../../types';

const ROBLOX_HAIR_MATERIALS = [
  'Lápiz celeste o HB suave',
  'Lápiz 2B y goma blanca',
  'Microfibra o marcador negro fino',
  'Lápices o marcadores de colores'
];

const SLUG = 'peinado-pelo-bicolor-rosa-negro';

/** Lección B4f: Pelo Bicolor Rosa y Negro (30 micro-pasos) */
export const B4F_LESSON: DrawingLesson = {
  id: `roblox-${SLUG}`,
  code: 'B4f',
  levelId: 'nivel-roblox-peinados',
  order: 35,
  title: 'Pelo Bicolor Rosa y Negro',
  subtitle: 'Corte en capas estilo wolf-cut partido al medio en rosa chicle pastel y carbón suave con hebillas de corazón',
  emoji: '🖤',
  category: 'roblox-peinados',
  difficulty: 'Intermedio',
  durationMinutes: 20,
  materials: ROBLOX_HAIR_MATERIALS,
  coverImage: `./images/dibujo/roblox/${SLUG}-paso-30.webp`,
  stepImages: Array.from({ length: 30 }, (_, i) => `./images/dibujo/roblox/${SLUG}-paso-${i + 1}.webp`),
  steps: [
    {
      title: 'Contorno base del maniquí Roblox',
      instruction:
        'Ubicá el bloque redondeado de la cabeza en el medio de la hoja con lápiz celeste suave, dejando espacio parejo a ambos costados y abajo para las capas desmechadas.',
      tip: 'Este peinado funciona genial centrado porque divide el color en dos mitades exactas.',
      action: 'suave'
    },
    {
      title: 'Eje divisor exacto del teñido bicolor',
      instruction:
        'Marcá una vertical punteada que atraviese toda la coronilla y el mentón para separar la mitad rosa de la mitad negra, y sumá una curva leve en las sienes.',
      tip: 'Hacé el eje bien derecho: va a ser tu raya central definitiva del estilo split-dye.',
      action: 'suave'
    },
    {
      title: 'Óvalo amplio de la melena en capas',
      instruction:
        'Rodeá la cabeza con un óvalo esponjoso que defina la altura del volumen superior y el ensanchamiento suave a la altura de las mejillas.',
      tip: 'El corte wolf-cut necesita más cuerpo arriba y a los lados que un corte lacio clásico.',
      action: 'suave'
    },
    {
      title: 'Línea del flequillo desmechado en dos zonas',
      instruction:
        'Sobre la frente dibujá dos arcos suaves que se abren desde la raya del medio hacia afuera dejando despejado el centro bajo del rostro.',
      tip: 'Alterná las puntas del flequillo rosa y el negro para que el peinado se sienta dinámico.',
      action: 'suave'
    },
    {
      title: 'Curvas en S de las puntas hacia afuera',
      instruction:
        'Bajá dos líneas curvas largas por fuera de las mejillas que primero se cierran bajo el mentón y después abren sus colas en punta hacia los costados.',
      tip: 'Ese giro final hacia afuera es la firma inconfundible de los cortes en capas modernos.',
      action: 'suave'
    },
    {
      title: 'Rectángulo guía para las hebillas de corazón',
      instruction:
        'Reservá una cajita inclinada del lado izquierdo a la altura de la sien para ubicar juntas las dos hebillas metálicas en forma de corazón.',
      tip: 'Trazar ese espacio primero evita que el pelo se mezcle con los broches.',
      action: 'suave'
    },
    {
      title: 'Mentón y mejillas suaves en grafito',
      instruction:
        'Con lápiz 2B suave pasá en limpio la parte baja redondeada del rostro Roblox frenando donde arrancan las capas de las mejillas.',
      tip: 'Dejá la zona de la frente sin línea cerrada para que el flequillo caiga liviano.',
      action: 'normal'
    },
    {
      title: 'Coronilla de la mitad izquierda rosa',
      instruction:
        'Bocetá el volumen redondeado del lado izquierdo que nace bien junto a la raya media con hebras delgadas curvas hacia la sien.',
      tip: 'No hagas la raya con regla: darle un leve quiebre orgánico la hace más real.',
      action: 'normal'
    },
    {
      title: 'Coronilla de la mitad derecha carbón',
      instruction:
        'Dibujá el lóbulo derecho espejo completando el nacimiento superior y marcando la dirección de las mechas hacia el costado opuesto.',
      tip: 'Cuidá que ambos hemisferios queden de la misma altura sobre el cráneo.',
      action: 'normal'
    },
    {
      title: 'Dos hebillas de corazón sobre la sien izquierda',
      instruction:
        'Adentro de la cajita guía bocetá dos pinzas metálicas finas en diagonal rematadas por corazones gorditos apenas superpuestos en el lado rosa.',
      tip: 'Separar un poquito la inclinación de una hebilla y la otra les da un look más natural.',
      action: 'normal'
    },
    {
      title: 'Flequillo izquierdo en puntas afiladas',
      instruction:
        'Trazá los mechones escalonados del lado rosa que caen frente a la frente debajo de las hebillas, terminando en tres puntitas delgadas curvadas hacia adentro.',
      tip: 'Alivianá el largo cerca del centro para respetar el espíritu aireado del flequillo.',
      action: 'normal'
    },
    {
      title: 'Flequillo derecho del lado carbón',
      instruction:
        'Armá los mechones frontales derechos desde la raya media hacia la sien opuesta, curvando las puntas hacia el eje para equilibrar el dibujo.',
      tip: 'Dejá algunas separaciones mínimas entre mechas para que no parezca un bloque cerrado.',
      action: 'normal'
    },
    {
      title: 'Capas medias del lado rosa izquierdo',
      instruction:
        'Construí los mechones emplumados a la altura de la mejilla izquierda que salen hacia los costados con puntas afiladas en forma de aleta.',
      tip: 'Escalonar dos o tres niveles de puntas crea la textura característica del wolf-cut.',
      action: 'normal'
    },
    {
      title: 'Puntas largas volteadas del lado rosa',
      instruction:
        'Bajá la parte inferior izquierda rematándola en mechas largas curvas que se abren hacia afuera y una punta más larga que asoma cerca del cuello.',
      tip: 'Variá la dirección de la última puntita para lograr movimiento fresco.',
      action: 'normal'
    },
    {
      title: 'Capas medias del lado carbón derecho',
      instruction:
        'Repetí el escalonado emplumado sobre la sien y la mejilla derechas sacando puntas delgadas que equilibran el ancho de ambos lados.',
      tip: 'Dejá una hebrita suelta por afuera para emparejar el aire artesanal.',
      action: 'normal'
    },
    {
      title: 'Cierre inferior del lado carbón derecho',
      instruction:
        'Terminá la mitad derecha con las colas inferiores curvadas hacia afuera y hacia adentro bajo el mentón hasta igualar el largo con el lado rosa.',
      tip: 'Controlá de un vistazo que la silueta derecha e izquierda se sientan compensadas.',
      action: 'normal'
    },
    {
      title: 'Entintado del rostro redondeado',
      instruction:
        'Con microfibra negra repasá en limpio las mejillas y la base curva del maniquí deteniéndote contra las mechas de cada costado.',
      tip: 'Un trazo firme en la mandíbula destaca la carita blanca entre tanto cabello.',
      action: 'firme'
    },
    {
      title: 'Entintado de la coronilla rosa izquierda',
      instruction:
        'Pasá a tinta el borde superior y las curvas de raíz del hemisferio izquierdo levantando suavemente la punta hacia la raya del medio.',
      tip: 'Asegurate de mantener la partición limpia entre ambos colores.',
      action: 'firme'
    },
    {
      title: 'Entintado de la coronilla carbón derecha',
      instruction:
        'Entintá el contorno alto de la mitad derecha con líneas claras de dirección para no recargar el sector oscuro antes de sombrear en lápiz.',
      tip: 'Dejar espacios en blanco dentro de la zona negra garantiza que los brillos se vean increíbles.',
      action: 'firme'
    },
    {
      title: 'Entintado de hebillas y flequillo rosa',
      instruction:
        'Repasá primero las dos hebillas de corazón dejando sus contornos bien nítidos, y después delineá en limpio los mechones afilados del flequillo izquierdo.',
      tip: 'Usá la punta finita para los palitos interiores de cada clip metálico.',
      action: 'firme'
    },
    {
      title: 'Entintado del flequillo carbón derecho',
      instruction:
        'Definí mechón por mechón el flequillo derecho con curvas suaves y separaciones claras en las puntas.',
      tip: 'Afilá el remate de cada mechón para que ambas mitades compartan el mismo estilo.',
      action: 'firme'
    },
    {
      title: 'Entintado de las capas rosas completas',
      instruction:
        'Pasá en limpio todo el costado izquierdo emplumado desde debajo de las hebillas hasta las puntas volteadas inferiores.',
      tip: 'Marcá un poquito más grueso el contorno exterior que las rayitas de textura.',
      action: 'firme'
    },
    {
      title: 'Entintado de las capas carbón derechas',
      instruction:
        'Cerrá la tinta repasando el escalonado medio y las puntas inferiores del lado derecho hasta completar la silueta bicolor.',
      tip: 'Chequeá que las terminaciones salgan finas y fluidas sin bolitas de tinta.',
      action: 'firme'
    },
    {
      title: 'Goma blanca sobre el eje bicolor',
      instruction:
        'Borrá cuidadosamente el eje vertical celeste, el óvalo general y el grafito de apoyo para dejar impecable la división del pelo rosa y el lado carbón.',
      tip: 'Comprobá que la tinta alrededor de los corazoncitos esté seca antes de frotar.',
      action: 'goma'
    },
    {
      title: 'Volumen gris suave en la carita',
      instruction:
        'Sombreá los bordes laterales y bajo el mentón del maniquí con gris lápiz delicado manteniendo el centro blanco bien despejado.',
      tip: 'Este toque gris une visualmente la cara blanca con las dos mitades de color.',
      action: 'color'
    },
    {
      title: 'Rosa chicle pastel en la zona alta izquierda',
      instruction:
        'Pintá la corona y el flequillo izquierdos en rosa chicle suave dejando una franja horizontal iluminada sin apretar el lápiz sobre los mechones.',
      tip: 'Apenas más de rosa en la raya media y bajo las hebillas le da profundidad.',
      action: 'color'
    },
    {
      title: 'Capas inferiores pintadas en rosa pastel',
      instruction:
        'Extendé el rosa chicle hacia las capas emplumadas y las puntas volteadas izquierdas, sumando sombras rosa viejo detrás del rostro.',
      tip: 'Trabajá siempre a favor del rizo para conservar el brillo tipo lápiz de color.',
      action: 'color'
    },
    {
      title: 'Brillo plateado en las dos hebillas de corazón',
      instruction:
        'Rellená los corazoncitos y sus ganchos en gris plateado muy clarito dejando un destello blanco arriba para dar efecto metálico tierno.',
      tip: 'Sombreá un borde finito debajo de cada clip para que se sienta apoyado sobre el pelo.',
      action: 'color'
    },
    {
      title: 'Carbón texturado en la zona alta derecha',
      instruction:
        'Coloreá la corona y el flequillo derechos con lápiz negro carbón sin tapar las vetas blancas de brillo, dejando un efecto grafito sedoso en lugar de un bloque plano.',
      tip: 'Hacé pasadas largas paralelas siguiendo cada mechón para que se lean todas las capas.',
      action: 'color'
    },
    {
      title: 'Cierre en carbón suave y contraste final',
      instruction:
        'Terminá las puntas derechas en carbón pizarra degradando hacia gris claro en los brillos, y reforzá suavemente la sombra de la raya central entre rosa y negro.',
      tip: 'Compará las bandas de brillo de ambos lados para que parezcan iluminados por la misma luz.',
      action: 'color'
    }
  ],
  strokes: []
};
