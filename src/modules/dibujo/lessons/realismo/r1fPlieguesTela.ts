import type { DrawingLesson } from '../../types';

const REALISMO_MATERIALS = [
  'Lápiz HB',
  'Lápiz 2B',
  'Lápiz 4B–6B',
  'Difumino y goma moldeable'
];

const SLUG = 'pliegues-tela';

/** Lección R1f: Pliegues de Tela (30 micro-pasos a grafito) */
export const R1F_LESSON: DrawingLesson = {
  id: 'realismo-pliegues-tela',
  code: 'R1f',
  levelId: 'nivel-realismo-base',
  order: 6,
  title: 'Pliegues de Tela',
  subtitle: 'Puntos de sujeción, pliegues catenarios en U, caída tubular y contraste entre crestas y valles',
  emoji: '🧣',
  category: 'realismo-base',
  difficulty: 'Intermedio',
  durationMinutes: 28,
  materials: REALISMO_MATERIALS,
  coverImage: `./images/dibujo/realismo/${SLUG}-paso-30.webp`,
  stepImages: Array.from({ length: 30 }, (_, i) => `./images/dibujo/realismo/${SLUG}-paso-${i + 1}.webp`),
  steps: [
    {
      title: 'Eje vertical y barra de sujeción',
      instruction:
        'Con lápiz celeste suave trazá el eje vertical central y arriba una línea horizontal cortita que marca desde qué altura cuelga la tela.',
      tip: 'Toda tela colgada obedece a la gravedad: un eje derecho mantiene los pliegues bien balanceados.',
      action: 'suave'
    },
    {
      title: 'Dos puntos superiores de agarre',
      instruction:
        'Marcá dos circulitos arriba a izquierda y derecha donde la tela queda pellizcada y sostenida por dos clavos o broches imaginarios.',
      tip: 'Casi todos los pliegues nacen y se irradian como abanicos desde esos dos puntos de tensión.',
      action: 'suave'
    },
    {
      title: 'Silueta envolvente exterior',
      instruction:
        'Bajá dos curvas suaves que se abren hacia los costados desde los agarres y se quiebran suavemente hacia el borde inferior.',
      tip: 'Pensá primero en la forma grande de la capa antes de preocuparte por cada arruguita.',
      action: 'suave'
    },
    {
      title: 'Arcos colgantes en U del centro',
      instruction:
        'Entre los dos puntos superiores trazá tres curvas en forma de U cada vez más profundas que guían los pliegues centrales tipo bufanda o cortina.',
      tip: 'Cuanto más baja una U, más suelta y pesada se siente la tela.',
      action: 'suave'
    },
    {
      title: 'Ejes de pliegues tubulares laterales',
      instruction:
        'Trazá líneas curvas largas descendiendo desde cada agarre por izquierda y derecha para ubicar la caída de los tubos laterales.',
      tip: 'Alternar curvas suaves y espacios anchos hace que la tela parezca natural y blanda.',
      action: 'suave'
    },
    {
      title: 'Ruedo asimétrico inferior',
      instruction:
        'Cerrá la guía marcando el recorrido en zig-zag suave con las cuatro puntas colgantes que bajan hasta el centro derecho.',
      tip: '¡Súper claro, Oli! Ya entendiste la física de la tela y estás lista para el HB.',
      action: 'suave'
    },
    {
      title: 'Pellizcos y arranque superior en HB',
      instruction:
        'Con lápiz HB bocetá las entraditas y arrugas juntitas donde se frunce la tela en ambos agarres superiores.',
      tip: 'Usá trazos cortos y apretaditos cerca del agarre porque ahí la tela se comprime.',
      action: 'normal'
    },
    {
      title: 'Primer pliegue superior en U',
      instruction:
        'Trazá el borde curvo del pliegue más alto y chiquito que cuelga justo en el escote central de la tela.',
      tip: 'Dejá que el trazo respire y se curve suave como un columpio.',
      action: 'normal'
    },
    {
      title: 'Segundo pliegue central ancho',
      instruction:
        'Dibujá debajo la curva amplia del segundo pliegue catenario que cae con un poquito más de peso hacia el centro.',
      tip: 'Notá cómo se ensancha en la pancita de abajo y se afina hacia ambos agarres.',
      action: 'normal'
    },
    {
      title: 'Tercer pliegue en cascada central',
      instruction:
        'Prolongá el tercer gran pliegue central envolviendo a los dos anteriores en una U profunda y sedosa.',
      tip: 'Si se cruzan líneas livianas no pasa nada: el HB te deja ajustar el ritmo.',
      action: 'normal'
    },
    {
      title: 'Borde exterior izquierdo del paño',
      instruction:
        'Bajá en HB la curva suave y abierta del lado izquierdo hasta la punta lateral más ancha.',
      tip: 'Dejá un leve movimiento ondulado para que no se vea rígido como cartón.',
      action: 'normal'
    },
    {
      title: 'Borde exterior derecho del paño',
      instruction:
        'Trazá la caída amplia del lado derecho acompañando el volumen cilíndrico del borde exterior.',
      tip: 'Compará el ancho de ambos lados para que la tela caiga equilibrada.',
      action: 'normal'
    },
    {
      title: 'Pliegue tubular vertical izquierdo',
      instruction:
        'Dibujá la arruga larga que baja desde el agarre izquierdo separando el ala exterior del cuerpo central.',
      tip: 'Cada tubo tiene una cresta luminosa en el frente y un valle oscuro atrás.',
      action: 'normal'
    },
    {
      title: 'Pliegue tubular vertical derecho',
      instruction:
        'Trazá la caída gemela derecha marcando dónde la tela se dobla hacia adentro y vuelve a salir.',
      tip: 'Observá cómo estas curvas acompañan la gravedad hacia abajo.',
      action: 'normal'
    },
    {
      title: 'Punta doblada inferior izquierda',
      instruction:
        'Bocetá las solapas escalonadas que cuelgan por debajo del ala izquierda mostrando el revés en sombra de la tela.',
      tip: 'Las curvitas dobladas en forma de gancho le dan muchísimo realismo al paño.',
      action: 'normal'
    },
    {
      title: 'Punta doblada inferior derecha',
      instruction:
        'Dibujá la vuelta inferior derecha donde la tela se repliega hacia adentro formando una esquina elegante.',
      tip: 'Uní la solapa con el pliegue vertical sin cortes bruscos.',
      action: 'normal'
    },
    {
      title: 'Contorno del ruedo diagonal inferior',
      instruction:
        'Trazá el borde bajo más largo que cruza en diagonal desde la izquierda hacia la punta central derecha.',
      tip: 'Ese ruedo asimétrico llena de gracia todo el estudio.',
      action: 'normal'
    },
    {
      title: 'Crestas internas y zonas de valle',
      instruction:
        'Insinuá suavemente con HB los valles más profundos entre pliegue y pliegue antes de entrar con el lápiz 2B.',
      tip: '¡Genial! Ya se lee el movimiento completo como si soplara una brisa suave.',
      action: 'normal'
    },
    {
      title: 'Afirmado de los agarres superiores',
      instruction:
        'Con lápiz 2B definí los pliegues apretaditos de los dos extremos superiores y los primeros dobleces oscuros.',
      tip: 'Fijate que en las entradas profundas la oscuridad aparece bien nítida.',
      action: 'firme'
    },
    {
      title: 'Contornos curvos de la cascada central',
      instruction:
        'Repasá en 2B los bordes del escote central y marcá suave la sombra interna bajo cada pliegue en U.',
      tip: 'Mantené las crestas superiores bien claras y limpias.',
      action: 'firme'
    },
    {
      title: 'Definición de tubos laterales',
      instruction:
        'Afirmá las líneas largas que bajan por los costados izquierdo y derecho bloqueando apenas el inicio de las sombras.',
      tip: 'Alivianá la presión al pasar por el centro de una curva iluminada.',
      action: 'firme'
    },
    {
      title: 'Puntas plegadas y revés del ruedo',
      instruction:
        'Definí firme en 2B las esquinas dobladas inferiores y los huecos oscuros del reverso de la tela.',
      tip: 'Mostrar la cara interior en sombra enseña de golpe el grosor del tejido.',
      action: 'firme'
    },
    {
      title: 'Bloqueo tonal inicial de los valles',
      instruction:
        'Rellená con un gris parejo en 2B los valles más hundidos entre los pliegues para separar los planos de luz y sombra.',
      tip: 'Entrecerrá los ojos: ya se distingue perfecto qué parte sale y cuál se hunde.',
      action: 'firme'
    },
    {
      title: 'Limpieza de guías celestes',
      instruction:
        'Pasá la goma moldeable suave para levantar todas las guías celestes y dejar el mapa de pliegues impecable en 2B.',
      tip: '¡Qué elegancia ya tiene solo en línea y bloqueo!',
      action: 'goma'
    },
    {
      title: 'Primera capa tonal suave en 2B',
      instruction:
        'Sombread los costados en sombra de cada pliegue tubular y debajo de las U centrales dejando brillar las lomas superiores.',
      tip: 'Cada pliegue se sombrea igual que el cilindro que ya practicaste.',
      action: 'color'
    },
    {
      title: 'Profundización de valles y reversos',
      instruction:
        'Oscurecé las grietas internas bajo el escote central y el revés de las puntas inferiores para dar profundidad inmediata.',
      tip: 'Cuanto más profunda la arruga, más nítida y oscura se ve la sombra.',
      action: 'color'
    },
    {
      title: 'Modelado sedoso con 4B',
      instruction:
        'Con lápiz 4B construí transiciones curvas continuas que acompañen la caída vertical de los tubos y la curva en U del centro.',
      tip: 'Evitá rayar atravesando el pliegue de forma rígida: seguí su flujo natural.',
      action: 'color'
    },
    {
      title: 'Acentos profundos 6B en hendiduras',
      instruction:
        'Aplicá 6B únicamente en los rincones más cerrados cerca de los agarres y dentro de los dobleces inferiores.',
      tip: 'Esos pequeños toques oscuros hacen que la tela se sienta pesada y táctil.',
      action: 'color'
    },
    {
      title: 'Difuminado suave entre luces y sombras',
      instruction:
        'Acariciá los degradados con el difumino para lograr la textura aterciopelada del algodón grueso sin borrar la estructura.',
      tip: 'Cuidá que los bordes de cada loma mantengan suavidad y no parezcan recortados.',
      action: 'color'
    },
    {
      title: 'Crestas luminosas con goma moldeable',
      instruction:
        'Rescatá con la punta de la goma moldeable las crestas más claras de los pliegues frontales y los bordes iluminados. ¡Tus pliegues de tela cobran vida!',
      tip: '¡Brillante, Oli! Este truco te va a servir para vestidos, capas, cortinas y bufandas.',
      action: 'color'
    }
  ],
  strokes: []
};
