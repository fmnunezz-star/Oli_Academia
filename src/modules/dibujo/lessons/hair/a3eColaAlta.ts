import type { DrawingLesson } from '../../types';

const ANIME_MATERIALS = [
  'Lápiz celeste o HB suave',
  'Lápiz 2B y goma blanca',
  'Microfibra o marcador negro fino',
  'Lápices o marcadores de colores'
];

const SLUG = 'cola-caballo-alta';

/** Lección A3e: Cola de Caballo Alta (promovida desde A3-1 · 30 micro-pasos) */
export const A3E_LESSON: DrawingLesson = {
  id: 'anime-cola-caballo-alta',
  code: 'A3e',
  levelId: 'nivel-anime-pelos',
  order: 49,
  title: 'Cola de Caballo Alta',
  subtitle: 'Peinado deportivo con cola alta flotando, scrunchie rojo y cabello castaño',
  emoji: '🌟',
  category: 'anime-pelos',
  difficulty: 'Base',
  durationMinutes: 20,
  materials: ANIME_MATERIALS,
  coverImage: `./images/dibujo/anime/${SLUG}-paso-30.webp`,
  stepImages: Array.from({ length: 30 }, (_, i) => `./images/dibujo/anime/${SLUG}-paso-${i + 1}.webp`),
  steps: [
    {
      title: 'Óvalo base de la cabeza',
      instruction:
        'Con lápiz celeste suave dibujá un óvalo vertical apenas desplazado a la izquierda para encajar el cráneo en tres cuartos.',
      tip: 'Dejá bastante espacio libre a la derecha y arriba: ahí va a lucirse la cola alta flotando.',
      action: 'suave'
    },
    {
      title: 'Eje vertical curvo y línea de ojos',
      instruction:
        'Trazá el eje central con una curva suave mirando hacia la izquierda y cruzalo con la línea inclinada de los ojos en la parte baja del óvalo.',
      tip: 'Curvar un poquito la cruz es el secreto para que la cara se sienta girada y natural.',
      action: 'suave'
    },
    {
      title: 'Óvalos guía de ojos y cejas',
      instruction:
        'Ubicá dos óvalos sobre la línea horizontal —el izquierdo apenas más angosto por la perspectiva— y marcá dos arcos suaves arriba para las cejas.',
      tip: 'Alineá los dos ojos siguiendo la leve inclinación de la línea celeste para mantener la simetría.',
      action: 'suave'
    },
    {
      title: 'Mandíbula, mentón y oreja derecha',
      instruction:
        'Desde los costados del óvalo bajá dos curvas suaves hacia el mentón sobre el eje central y sumá un arco chico a la derecha para la oreja.',
      tip: 'Redondeá bien las mejillas para lograr una expresión alegre, fresca y juvenil.',
      action: 'suave'
    },
    {
      title: 'Nariz, sonrisa, coronilla y scrunchie',
      instruction:
        'Marcá la naricita, el arco de la boca abierta, el volumen superior del pelo y un óvalo inclinado atrás arriba donde va a sujetarse el scrunchie.',
      tip: 'Ubicá ese óvalo bien alto en la parte trasera del cráneo: esa posición define una cola deportiva.',
      action: 'suave'
    },
    {
      title: 'Curva en S de la cola y uniforme',
      instruction:
        'Desde el óvalo del scrunchie lanzá una curva en «S» amplia hacia la derecha para la cola flotando, y cerrá con el cuello, hombros, V marinera y nudo del lazo.',
      tip: '¡Genial, Oli! Ya tenés toda la estructura celeste armada y llena de movimiento.',
      action: 'suave'
    },
    {
      title: 'Contorno de la cara y mentón',
      instruction:
        'Con lápiz grafito definí las mejillas y la mandíbula siguiendo las guías, afinando el mentón en una curva pareja y limpia.',
      tip: 'Girar apenas el papel te ayuda a lograr toda la curva de la mejilla de un solo tirón.',
      action: 'normal'
    },
    {
      title: 'Oreja derecha, cuello y clavículas',
      instruction:
        'Bocetá la oreja con sus pliegues internos, bajá las dos líneas suaves del cuello y sumá las rayitas cortas de las clavículas.',
      tip: 'Mantené las clavículas cortitas y livianas para no recargar la zona del escote.',
      action: 'normal'
    },
    {
      title: 'Párpados y pestañas',
      instruction:
        'Dibujá los arcos gruesos de las pestañas superiores con su rabito exterior, los pliegues suaves de los párpados y el borde inferior de cada ojo.',
      tip: 'Dejá el ojo izquierdo un poquitín más estrecho que el derecho para respetar la vista tres cuartos.',
      action: 'normal'
    },
    {
      title: 'Iris, pupilas y brillos',
      instruction:
        'Trazá los dos iris ovalados bien altos, reservá las burbujas de luz grande y chiquita en su interior y ubicá el contorno de las pupilas.',
      tip: 'Ubicar ambos brillos en la misma dirección hace que la mirada se vea enfocada y llena de vida.',
      action: 'normal'
    },
    {
      title: 'Cejas, nariz, boca abierta y rubor',
      instruction:
        'Completá los arcos finos de las cejas, la rayita mínima de la nariz, la boca abierta sonriendo y las rayitas diagonales del rubor en ambas mejillas.',
      tip: 'Separar apenas las rayitas inclinadas del rubor le da un toque tierno y súper expresivo.',
      action: 'normal'
    },
    {
      title: 'Flequillo sobre la frente',
      instruction:
        'Bajá los mechones del flequillo en abanico con puntas afiladas que se abran sobre las cejas sin tapar las miradas.',
      tip: 'Alterná mechones anchos con otros bien finitos para que el flequillo no parezca rígido.',
      action: 'normal'
    },
    {
      title: 'Mechones laterales que enmarcan',
      instruction:
        'Agregá las tiras finas curvas que caen por delante de las mejillas y la patilla cerca de la oreja para enmarcar el rostro.',
      tip: 'Dejá que esas dos mechas se abran apenas hacia adentro al final: dan mucha frescura al retrato.',
      action: 'normal'
    },
    {
      title: 'Coronilla y scrunchie fruncido',
      instruction:
        'Trazá las líneas del cabello peinado tenso hacia atrás rumbo al recogido y dibujá el scrunchie con ondas y pliegues fruncidos.',
      tip: 'Variar el tamaño de cada onda del scrunchie lo hace ver de tela real y bien esponjoso.',
      action: 'normal'
    },
    {
      title: 'Cola de caballo alta y puntas flotando',
      instruction:
        'Siguiendo la curva en «S», dibujá el arco elevado al salir del scrunchie, el cuerpo voluminoso de la cola y las puntas sueltas en movimiento.',
      tip: 'Pensá cada mechón como una cinta larga que se afina y gira en la punta para transmitir brisa.',
      action: 'normal'
    },
    {
      title: 'Cuello marinero, lazo y hombros',
      instruction:
        'Cerrá el boceto con la pechera triangular, la solapa marinera con su doble línea paralela, el nudo con moño y los pliegues suaves de las mangas.',
      tip: '¡Espectacular! Ya tenés todo el boceto en grafito completo y listo para entintar.',
      action: 'normal'
    },
    {
      title: 'Tinta firme en ojos y pestañas',
      instruction:
        'Con microfibra negra delineá el contorno grueso de las pestañas superiores, los pliegues finos, los iris, las pupilas y las burbujas de brillo.',
      tip: 'Apoyá el antebrazo en la mesa para tener pulso estable justo en el punto principal del dibujo.',
      action: 'firme'
    },
    {
      title: 'Tinta en cejas, nariz, boca y rubor',
      instruction:
        'Entintá las cejas delicadas, el toque curvo de la nariz, la sonrisa abierta y repasá muy liviano las rayitas diagonales de las mejillas.',
      tip: 'Usá la punta bien suave en el rubor y la nariz para conservar la expresión dulce del rostro.',
      action: 'firme'
    },
    {
      title: 'Tinta en cara, oreja, cuello y clavículas',
      instruction:
        'Pasá a tinta limpia la línea continua de la mandíbula y mentón, los detalles de la oreja, el cuello y las dos marcas de las clavículas.',
      tip: 'Frená el trazo justo donde las mechas finas cruzan por delante de las mejillas.',
      action: 'firme'
    },
    {
      title: 'Tinta en flequillo y mechones laterales',
      instruction:
        'Delineá cada punta del flequillo y las dos mechas curvas que enmarcan el rostro, levantando la pluma suave al final de cada trazo.',
      tip: 'Soltar la presión en los últimos milímetros produce puntas afiladas y limpias como en el manga.',
      action: 'firme'
    },
    {
      title: 'Tinta en coronilla y scrunchie',
      instruction:
        'Entintá la curva de la coronilla, las hebras que suben tensas hacia el recogido y todos los pliegues fruncidos del scrunchie.',
      tip: 'Marcá un poquito más el borde externo del scrunchie para separarlo con claridad del cabello.',
      action: 'firme'
    },
    {
      title: 'Tinta en la cola de caballo alta',
      instruction:
        'Repasá el contorno amplio de la cola alta, los mechones internos largos y las puntas sueltas curvándose en el aire.',
      tip: 'Trazos largos y decididos evitan que las curvas de la cola se vean temblorosas o quebradas.',
      action: 'firme'
    },
    {
      title: 'Tinta en cuello marinero, lazo y mangas',
      instruction:
        'Terminá el entintado repasando la pechera, las franjas paralelas del cuello marinero, el lazo central y el contorno de los hombros con sus pliegues.',
      tip: 'Esperá unos segundos a que seque bien la tinta antes de borrar para no correr ni una línea.',
      action: 'firme'
    },
    {
      title: 'Borrá las guías celestes y el grafito',
      instruction:
        'Pasá goma blanca limpia por toda la hoja con pasadas suaves hasta eliminar todas las líneas celestes y los rastros de lápiz.',
      tip: '¡Mirá qué nítida quedó la tinta negra! Ya parece una página lista para pintar.',
      action: 'goma'
    },
    {
      title: 'Base de piel, boca y rubor',
      instruction:
        'Coloreá la cara, los huecos de la frente, la oreja, el cuello y el escote en durazno clarito, sumá sombra suave bajo el mentón, boca rosada y rubor en las mejillas.',
      tip: 'Dejá la esclerótica de los ojos en blanco limpio para que la mirada resalte enseguida.',
      action: 'color'
    },
    {
      title: 'Ojos verde oliva con brillos',
      instruction:
        'Rellená los iris en verde oliva hacia dorado abajo, oscurecé la zona superior y la pupila y cuidá dejar intactos los destellos blancos.',
      tip: 'Ese contraste entre la parte oscura de arriba y el brillo oliva abajo ilumina toda la expresión.',
      action: 'color'
    },
    {
      title: 'Color base castaño del cabello',
      instruction:
        'Aplicá una primera capa pareja de marrón castaño medio en todo el flequillo, la coronilla, los mechones laterales y la cola alta.',
      tip: 'Pintá siempre siguiendo la dirección de cada mechón para preparar el volumen del siguiente paso.',
      action: 'color'
    },
    {
      title: 'Luces y sombras del cabello castaño',
      instruction:
        'Sumá tonos castaños oscuros debajo de los mechones y en la curva interior de la cola, y dejá una banda luminosa curva sobre el flequillo y el lomo de la cola.',
      tip: 'Esa mezcla de brillo suave y sombra profunda es lo que le da textura sedosa al cabello anime.',
      action: 'color'
    },
    {
      title: 'Scrunchie rojo y detalles azul marino',
      instruction:
        'Pintá el scrunchie en rojo coral con pliegues más oscuros en los huecos, y completá la doble franja marinera y el lazo en azul marino.',
      tip: 'El rojo del scrunchie contrasta hermoso con el pelo castaño y lleva la mirada directo al peinado.',
      action: 'color'
    },
    {
      title: 'Sombras del uniforme y toque final',
      instruction:
        'Agregá sombras sutiles grisáceas en la camisa blanca y los pliegues de las mangas para cerrar el retrato con luz y profundidad pareja.',
      tip: '¡Brillante, Oli! Terminaste una cola de caballo alta súper dinámica y llena de energía.',
      action: 'color'
    }
  ],
  strokes: []
};
