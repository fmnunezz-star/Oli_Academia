import type { DrawingLesson } from '../../types';

const ROBLOX_HAIR_MATERIALS = [
  'Lápiz celeste o HB suave',
  'Lápiz 2B y goma blanca',
  'Microfibra o marcador negro fino',
  'Lápices o marcadores de colores'
];

const SLUG = 'peinado-rodetes-altos-espaciales';

/** Lección B4d: Rodetes Altos Espaciales (30 micro-pasos) */
export const B4D_LESSON: DrawingLesson = {
  id: `roblox-${SLUG}`,
  code: 'B4d',
  levelId: 'nivel-roblox-peinados',
  order: 33,
  title: 'Rodetes Altos Espaciales',
  subtitle: 'Dos rodetes esponjosos en lavanda pastel con hebillas de estrellitas doradas y mechas rizadas',
  emoji: '✨',
  category: 'roblox-peinados',
  difficulty: 'Base',
  durationMinutes: 19,
  materials: ROBLOX_HAIR_MATERIALS,
  coverImage: `./images/dibujo/roblox/${SLUG}-paso-30.webp`,
  stepImages: Array.from({ length: 30 }, (_, i) => `./images/dibujo/roblox/${SLUG}-paso-${i + 1}.webp`),
  steps: [
    {
      title: 'Cabeza Roblox amplia en el centro bajo',
      instruction:
        'Trazá con lápiz celeste suave el bloque redondeado de la cabeza un poco hacia abajo del centro, así te sobra espacio arriba para los dos rodetes altos.',
      tip: 'Al ser un peinado bien despejado en la frente, la carita se luce más grandecita.',
      action: 'suave'
    },
    {
      title: 'Eje vertical y línea guía de las sienes',
      instruction:
        'Dibujá el eje central punteado desde la coronilla hasta el mentón y sumá una curva horizontal liviana en la parte alta del rostro para equilibrar el flequillo.',
      tip: 'Comprobar la simetría acá evita que un rodete te quede más alto que el otro.',
      action: 'suave'
    },
    {
      title: 'Base ovalada del cabello recogido',
      instruction:
        'Envolvé la zona superior del cráneo con un óvalo amplio que sirva de apoyo a la masa principal de cabello tirante y al nacimiento del flequillo.',
      tip: 'Mantener un contorno liso ayuda a apoyar los dos bollos sin que se hundan.',
      action: 'suave'
    },
    {
      title: 'Arcos en cortina para la frente',
      instruction:
        'Desde la raya media trazá dos curvas largas hacia los costados abriéndolas como una cortina despeinada que deja visible el centro alto de la frente.',
      tip: 'Pensá en dos pétalos alargados que se alejan suavemente del centro.',
      action: 'suave'
    },
    {
      title: 'Dos grandes óvalos para los rodetes',
      instruction:
        'Apoyá arriba a la izquierda y arriba a la derecha dos óvalos bien gorditos e inclinados hacia afuera para definir el tamaño juguetón de los rodetes espaciales.',
      tip: 'Mientras más redondos y parejos queden, más tierno y kawaii se va a leer el look.',
      action: 'suave'
    },
    {
      title: 'Círculos para estrellas y ondas sueltas',
      instruction:
        'Anotá un circulito en la base interior de cada rodete para las hebillas de estrella y bajá dos líneas sinuosas largas junto a las mejillas para los rulos sueltos.',
      tip: 'Ubicar esos accesorios ya en la etapa de guía asegura que resalten bien.',
      action: 'suave'
    },
    {
      title: 'Contorno facial del maniquí en grafito',
      instruction:
        'Con lápiz 2B suave repasá el perfil redondeado del rostro, desde la frente despejada que asoma entre el flequillo hasta la base ancha del mentón.',
      tip: 'Dejá bien suaves las líneas cerca de la sien donde caerán los mechones largos.',
      action: 'normal'
    },
    {
      title: 'Coronilla tirante con raya al medio',
      instruction:
        'Bocetá los dos arcos suaves de la parte superior de la cabeza y trazá hebras delgadas que viajan desde el centro hacia ambos rodetes recogidos.',
      tip: 'Dibujar esas curvas bien direccionadas hace que se entienda cómo está atado el pelo.',
      action: 'normal'
    },
    {
      title: 'Flequillo cortina izquierdo en capas',
      instruction:
        'Construí el ala izquierda del flequillo con dos mechas gorditas y una punta exterior que se levanta hacia la mejilla en un rizo liviano.',
      tip: 'Superponer una capa cortita por adentro le da mucho movimiento al frente.',
      action: 'normal'
    },
    {
      title: 'Flequillo cortina derecho espejado',
      instruction:
        'Armá la curva derecha simétrica desde la raya central hacia la sien opuesta, cerrando en puntitas afiladas que se abren con gracia.',
      tip: 'Dejá el pequeño hueco blanco triangular en el nacimiento del flequillo para respetar el estilo.',
      action: 'normal'
    },
    {
      title: 'Rodete izquierdo esponjoso con giros',
      instruction:
        'Transformá el óvalo superior izquierdo en un bollo mullido hecho de gajos curvos y algunas hebras finas sueltas alrededor de la silueta exterior.',
      tip: 'Sumar dos o tres pelitos escapados le da el toque esponjoso de dibujo a mano.',
      action: 'normal'
    },
    {
      title: 'Rodete derecho esponjoso simétrico',
      instruction:
        'Dibujá el rodete derecho con la misma variedad de gajos girando alrededor del centro y mechas finitas asomando en la parte alta y baja.',
      tip: 'Chequeá que ambos rodetes tengan el mismo tamaño y despeguen igual de la cabeza.',
      action: 'normal'
    },
    {
      title: 'Hebillas de estrellitas en ambos lados',
      instruction:
        'Sobre la base de cada rodete dibujá una estrella de cuatro puntas inflada y una estrellita más chiquita justo al lado, acompañando el giro del cabello.',
      tip: 'Redondear apenas las puntas de cada estrella las vuelve más dulces y pastel.',
      action: 'normal'
    },
    {
      title: 'Mecha rizada suelta izquierda',
      instruction:
        'Desde detrás del flequillo izquierdo bajá una cinta fina de pelo en forma de S que se abre cerca del pómulo y se enrolla hacia adentro abajo.',
      tip: 'Podés agregar una segunda hebra cortita que acompañe la curva exterior.',
      action: 'normal'
    },
    {
      title: 'Mecha rizada suelta derecha',
      instruction:
        'Trazá la mecha ondulada derecha copiando el movimiento espejo de la otra mejilla, logrando que ambas puntas inferiores miren hacia el centro.',
      tip: 'Variar un poquitito el grosor del rizo al bajar le aporta ligereza.',
      action: 'normal'
    },
    {
      title: 'Ajuste de patillas y bordes inferiores',
      instruction:
        'Completá el contorno sutil del pelo recogido detrás de los mechones sueltos a los lados del rostro para que el peinado se sienta completo alrededor del cráneo.',
      tip: 'Un par de líneas rápidas ahí atrás terminan de sostener toda la estructura.',
      action: 'normal'
    },
    {
      title: 'Entintado del rostro cilíndrico limpio',
      instruction:
        'Con microfibra negra delineá el mentón y las mejillas suaves del maniquí, frenando siempre justo en el borde del flequillo y los mechones sueltos.',
      tip: 'Asegurate de dejar limpia la parte superior de la frente donde nace la raya.',
      action: 'firme'
    },
    {
      title: 'Entintado de la coronilla y el cabello tirante',
      instruction:
        'Pasá a tinta el contorno superior de la cabeza y unas pocas líneas delgadas de dirección hacia los costados para dejar lugar a las luces lilas.',
      tip: 'Menos líneas pesadas en lo alto mantiene el aspecto sedoso del peinado.',
      action: 'firme'
    },
    {
      title: 'Entintado de las dos alas del flequillo',
      instruction:
        'Repasá en limpio ambos mechones del flequillo en cortina, afinando cada puntita curva hacia los costados y cuidando el pequeño arco de la raya.',
      tip: 'Mové la lapicera con firmeza de arriba hacia abajo para que las curvas no se quiebren.',
      action: 'firme'
    },
    {
      title: 'Entintado del rodete izquierdo y sus estrellas',
      instruction:
        'Entintá primero la estrella grande y la chiquita del lado izquierdo, y después cerrá los gajos mullidos y las hebras sueltas del rodete alrededor.',
      tip: 'Hacer primero las estrellitas mantiene impecable su contorno frente a las hebras.',
      action: 'firme'
    },
    {
      title: 'Entintado del rodete derecho y sus estrellas',
      instruction:
        'Repasá con pulso parejo las dos estrellas del rodete derecho y dibujá en limpio las capas esponjosas y los pelitos curvos del contorno.',
      tip: 'No rellenes con tinta los centros de las estrellas para conservar su brillo pastel.',
      action: 'firme'
    },
    {
      title: 'Entintado del rizo suelto izquierdo',
      instruction:
        'Definí el rulo sinuoso izquierdo desde debajo del flequillo hasta su gancho final, además de la curvita recogida que se ve detrás del pómulo.',
      tip: 'Afiná la presión justo en la puntita final para lograr un rizo aéreo.',
      action: 'firme'
    },
    {
      title: 'Entintado del rizo suelto derecho',
      instruction:
        'Terminá la tinta pasando en limpio el mechón ondulado derecho y la línea posterior del recogido para cerrar todo el contorno en equilibrio.',
      tip: 'Revisá que las uniones con las mejillas se vean prolijas y sin manchas.',
      action: 'firme'
    },
    {
      title: 'Limpieza total de guías celestes',
      instruction:
        'Retirá suavemente con la goma blanca los dos óvalos de los rodetes, los círculos de las estrellas y el grafito suelto hasta que brille solo la tinta limpia.',
      tip: 'Pasá la goma despacio sobre las hebras delgadas que flotan arriba de cada bollo.',
      action: 'goma'
    },
    {
      title: 'Sombra sutil en el contorno del rostro',
      instruction:
        'Pintá con lápiz gris muy suave los bordes redondeados y el bajo mentón del maniquí blanco, dejando bien iluminado el centro limpio de la carita.',
      tip: 'Un degradado delicado hacia adentro realza la forma cilíndrica de Roblox.',
      action: 'color'
    },
    {
      title: 'Lavanda suave en coronilla y flequillo',
      instruction:
        'Coloreá la parte alta y las alas del flequillo en lila lavanda clarito, reservando bandas casi crema en las zonas curvas donde pega la luz de frente.',
      tip: 'Pintar con pasadas paralelas a cada mechón hace que el cabello se sienta satinado.',
      action: 'color'
    },
    {
      title: 'Volumen violeta en el rodete izquierdo',
      instruction:
        'Rellená el rodete izquierdo alternando lavanda claro en el frente con violeta polvoriento más suave en los huecos de cada gajo y bajo la base.',
      tip: 'Respetá sin pintar los brillos suaves de la parte más redonda del bollo.',
      action: 'color'
    },
    {
      title: 'Volumen violeta en el rodete derecho',
      instruction:
        'Pintá el rodete derecho con la misma combinación de lavanda y violeta suave, cuidando rodear con delicadeza las dos hebillas sin mancharlas.',
      tip: 'Oscurecer un poquito justo debajo del rodete lo despega de la cabeza.',
      action: 'color'
    },
    {
      title: 'Estrellitas doradas en amarillo manteca',
      instruction:
        'Coloreá las cuatro estrellitas con amarillo pastel luminoso y un borde inferior apenas dorado cálido para darles efecto de hebilla brillante.',
      tip: 'Ese toque amarillo sobre el lavanda genera un contraste dulce super atractivo.',
      action: 'color'
    },
    {
      title: 'Rizos laterales y retoque final lila',
      instruction:
        'Terminá pintando los dos mechones rizados sueltos en lavanda con sombrita gris violeta detrás de las mejillas y reforzá los reflejos suaves de la raya media.',
      tip: 'Un último vistazo simétrico asegura que ambos lados se sientan igual de esponjosos.',
      action: 'color'
    }
  ],
  strokes: []
};
