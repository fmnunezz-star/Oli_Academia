import type { DrawingLesson } from '../../types';

const ROBLOX_PET_MATERIALS = [
  'Lápiz celeste o HB suave',
  'Lápiz 2B y goma blanca',
  'Microfibra o marcador negro fino',
  'Lápices o marcadores de colores'
];

const SLUG = 'mascota-shiba-sonriente-panuelo';

/** Lección B8a: Shiba Sonriente con Pañuelo (30 micro-pasos) */
export const B8A_LESSON: DrawingLesson = {
  id: 'roblox-mascota-shiba-sonriente-panuelo',
  code: 'B8a',
  levelId: 'nivel-roblox-mascotas',
  order: 70,
  title: 'Shiba Sonriente con Pañuelo',
  subtitle: 'Perrito Shiba blocky-chibi en 3/4 con orejas paradas, pañuelo coral anudado y colita enroscada',
  emoji: '🐕',
  category: 'roblox-mascotas',
  difficulty: 'Base',
  durationMinutes: 20,
  materials: ROBLOX_PET_MATERIALS,
  coverImage: `./images/dibujo/roblox/${SLUG}-paso-30.webp`,
  stepImages: Array.from({ length: 30 }, (_, i) => `./images/dibujo/roblox/${SLUG}-paso-${i + 1}.webp`),
  steps: [
    {
      title: 'Cubo redondeado de la cabeza',
      instruction:
        'Con lápiz celeste suave trazá un cuadrado ancho con esquinas muy redondeadas en la parte alta de la hoja y sugerí una leve línea superior para el plano 3D del Shiba.',
      tip: 'Dejá bastante margen arriba para las orejas triangulares y abajo para las patitas sentadas.',
      action: 'suave'
    },
    {
      title: 'Cruz facial, ojos y hocico',
      instruction:
        'Bajá el eje vertical corrido un poquito hacia la izquierda por la vista 3/4, cruzalo con la guía de los ojos y situá dos círculos grandes junto al óvalo chiquito de la nariz.',
      tip: 'Mantener el ojo izquierdo apenas más cerca del borde ayuda a que la carita gire con naturalidad.',
      action: 'suave'
    },
    {
      title: 'Triángulos de las orejas paradas',
      instruction:
        'Apoyá arriba dos triángulos de puntas suaves para las orejas del Shiba, inclinando la derecha un poco hacia afuera para acompañar el giro de la cabeza.',
      tip: 'Abrí bien la base de cada triángulo para que se integren cómodamente con el cubo del cráneo.',
      action: 'suave'
    },
    {
      title: 'Franja del pañuelo y nudo frontal',
      instruction:
        'Rodeá la unión entre cabeza y pecho con una banda curva para el pañuelo, sumá un circulito en el frente como nudo y dos puntitas triangulares cayendo hacia abajo.',
      tip: 'El pañuelo apenas más caído del lado izquierdo sigue la perspectiva del cuello.',
      action: 'suave'
    },
    {
      title: 'Bloque del cuerpo y patas sentadas',
      instruction:
        'Planteá un cuerpo compacto y regordete bajo el pañuelo, dos cápsulas gruesas para las patas delanteras rectas y un óvalo ancho atrás para el muslo flexionado.',
      tip: 'Asegurate de que la pata delantera derecha baje un poquito más que la izquierda para dar profundidad.',
      action: 'suave'
    },
    {
      title: 'Cola enroscada y óvalo de sombra',
      instruction:
        'Agregá un óvalo esponjoso detrás del lomo con un rulito interior para la cola típica del Shiba y trazá una elipse suave en el piso debajo de las patas.',
      tip: 'Ese óvalo punteado te ordena el apoyo antes de empezar a detallar con grafito.',
      action: 'suave'
    },
    {
      title: 'Ojos brillantes y pestañitas curvas',
      instruction:
        'Con lápiz 2B suave redondeá los ojos grandes del Shiba, marcá los párpados superiores apenas más gruesos con una pestañita lateral y reservá los circulitos de brillo.',
      tip: 'Dejar dos o tres destellos chiquitos dentro de cada iris logra la mirada alegre tipo mascota.',
      action: 'normal'
    },
    {
      title: 'Hocico, naricita, lengua y cejas ovaladas',
      instruction:
        'Definí la nariz ovalada, dibujá la sonrisa abierta en forma de U con la lengüita asomando y ubicá sobre los ojos las dos manchitas ovaladas clásicas de los Shiba.',
      tip: 'Curvá apenas el labio inferior bajo la lengua para darle expresión sonriente y dulce.',
      action: 'normal'
    },
    {
      title: 'Contorno del cubo y mejillas peludas',
      instruction:
        'Suavizá los ángulos del cráneo respetando la arista superior en 3/4, redondeá bien las mejillas crema del frente y cerrá la mandíbula hacia el pañuelo.',
      tip: 'Usá trazos largos y livianos para que la cabeza se sienta mullida y a la vez blocky.',
      action: 'normal'
    },
    {
      title: 'Oreja izquierda y pliegue interno',
      instruction:
        'Bocetá la oreja izquierda erguida con borde redondeado y marcá el triángulo interior junto a dos o tres pelitos cortos en la base.',
      tip: 'No cierres la base interna con una línea rígida: los pelitos dan textura suave.',
      action: 'normal'
    },
    {
      title: 'Oreja derecha y profundidad interior',
      instruction:
        'Construí la oreja derecha mostrando su cara externa en el costado y dibujá la cavidad rosada más angosta con pequeños flequillos en la entrada.',
      tip: 'Asegurate de que ambas puntas queden casi a la misma altura para mantener equilibrio.',
      action: 'normal'
    },
    {
      title: 'Pañuelo anudado y sus pliegues',
      instruction:
        'Detallá la tela curva del pañuelo alrededor del cuello, el nudo central arrugado y las dos puntas sueltas que descansan sobre el pecho con ligeras rayitas de tensión.',
      tip: 'Marcá dos curvitas finas saliendo del nudo para que la tela parezca realmente atada.',
      action: 'normal'
    },
    {
      title: 'Pecho esponjoso en forma de nube',
      instruction:
        'Trazá los mechones suaves que sobresalen debajo del pañuelo bajando en punta hacia el centro del pecho entre las dos patas delanteras.',
      tip: 'Alterná picos cortos y largos en los costados del pecho para que el pelaje se vea natural.',
      action: 'normal'
    },
    {
      title: 'Pata delantera izquierda y deditos',
      instruction:
        'Dibujá el borde externo e interno de la pata izquierda apoyada un poquito atrás, cerrando la patita redondeada con dos líneas cortas que separan los dedos.',
      tip: 'Redondeá bien el contorno exterior de la almohadilla frontal para darle peso.',
      action: 'normal'
    },
    {
      title: 'Pata delantera derecha en primer plano',
      instruction:
        'Definí la pata delantera derecha un poco más ancha y adelantada, cuidando el pliegue bajo el pecho y las divisiones curvas de sus tres deditos.',
      tip: 'Esta patita es el apoyo visual principal del perrito sentado, hacela bien firme.',
      action: 'normal'
    },
    {
      title: 'Pata trasera y cola peluda enroscada',
      instruction:
        'Completá el lomo curvo, el muslo trasero con su patita asomando al costado y el espiral peludito de la cola con puntas suaves en toda la curva externa.',
      tip: 'Orientá los pelitos de la cola siguiendo la dirección del rizo hacia arriba y atrás.',
      action: 'normal'
    },
    {
      title: 'Entintado de ojos, nariz y sonrisa',
      instruction:
        'Con microfibra negra pasá en limpio las pestañas, el contorno de ambos ojos oscuros dejando sus brillos intactos, la naricita y la boca sonriente con la lengua.',
      tip: 'Rellená la nariz dejando un pequeño reflejo ovalado arriba para que brille.',
      action: 'firme'
    },
    {
      title: 'Entintado del contorno de la cabeza',
      instruction:
        'Repasá en tinta limpia el perímetro redondeado del cráneo y las mejillas suaves, evitando apretar fuerte en la arista superior para que siga siendo sutil.',
      tip: 'Una línea apenas interrumpida o fina en la parte alta del cubo conserva el toque pastel.',
      action: 'firme'
    },
    {
      title: 'Entintado de las dos orejas',
      instruction:
        'Delineá con trazo seguro el exterior grueso de las dos orejas y usá presión muy suave en las curvas interiores y los pelitos de la entrada.',
      tip: 'Levantá rápido la microfibra en la punta de cada mechón interno para afinarlo.',
      action: 'firme'
    },
    {
      title: 'Entintado del pañuelo coral y nudo',
      instruction:
        'Pasá en limpio la banda del pañuelo alrededor del cuello, el nudo central, las dos puntas colgantes y los pliegues suaves de la tela.',
      tip: 'Frená cada trazo interno justo antes del nudo para que los planos queden súper prolijos.',
      action: 'firme'
    },
    {
      title: 'Entintado de pecho y pata izquierda',
      instruction:
        'Entintá el contorno dentado del pecho peludo bajo el pañuelo y la pata delantera izquierda con las dos rayitas curvas de sus deditos.',
      tip: 'Seguí con soltura el movimiento de cada mechón sin hacer picos rígidos.',
      action: 'firme'
    },
    {
      title: 'Entintado de pata derecha adelantada',
      instruction:
        'Remarcá el trazo de la pata delantera derecha, el empeine redondeado y la separación sutil con el vientre y la patita trasera que asoma.',
      tip: 'Un trazo continuo de la rodilla a la garrita hace que la postura se lea firme y tierna.',
      action: 'firme'
    },
    {
      title: 'Entintado de lomo y cola enroscada',
      instruction:
        'Cerrá en limpio la curva del lomo, la patita trasera flexionada y los rizos esponjosos de la cola del Shiba cuidando el huequito central.',
      tip: 'Repasá la punta más peluda de la cola con trazos cortitos y suaves.',
      action: 'firme'
    },
    {
      title: 'Borrado total de líneas guía',
      instruction:
        'Esperá a que seque la tinta y pasá la goma blanca con suavidad para eliminar las guías celestes y los trazos de grafito hasta dejar el Shiba limpio.',
      tip: 'Sostené la hoja firme al borrar cerca de las orejas y la cola para no doblarla.',
      action: 'goma'
    },
    {
      title: 'Pelaje miel en frente y orejas',
      instruction:
        'Pintá la frente, el costado derecho del cubo y la parte externa de las orejas con naranja miel pastel, dejando blancas las cejas ovaladas y aplicando durazno suave dentro de las orejas.',
      tip: 'Sombreá un poco más intenso el plano lateral de la cabeza para resaltar el volumen 3D.',
      action: 'color'
    },
    {
      title: 'Ojos espresso, rubor y boquita',
      instruction:
        'Coloreá ambos iris en marrón espresso degradado dejando los destellos blancos, difuminá rubor rosado sobre las mejillas crema y pintá la lengüita en rosa cálido.',
      tip: 'Aplicá el rubor con trazos diagonales muy livianos para imitar lápiz de color real.',
      action: 'color'
    },
    {
      title: 'Pañuelo coral con pliegues suaves',
      instruction:
        'Rellená la banda del pañuelo, el nudo y las dos puntas en rojo coral pastel, oscureciendo apenas los dobleces debajo del mentón y alrededor del nudo.',
      tip: 'Dejá un leve brillo claro en el borde superior del lazo para darle textura de tela.',
      action: 'color'
    },
    {
      title: 'Pecho crema y patas delanteras',
      instruction:
        'Sombreá muy delicado en gris cálido y crema bajo el pañuelo para el pecho peludo, y pintá de miel suave el frente superior de ambas patas dejando puntas claras.',
      tip: 'La transición suave entre el naranja miel y las patitas crema une todo el cuerpo.',
      action: 'color'
    },
    {
      title: 'Cuerpo miel y pata trasera',
      instruction:
        'Coloreá el lomo y la pata trasera en tono miel cálido reforzando la sombra bajo el vientre y detrás de la pata delantera derecha.',
      tip: 'Dejá el dedito y el contorno inferior del muslo un poco más iluminados.',
      action: 'color'
    },
    {
      title: 'Cola enroscada y sombra final',
      instruction:
        'Pintá la cara externa de la cola en naranja miel dejando la puntita esponjosa en crema, y terminá con la elipse gris suave bajo las cuatro patas.',
      tip: 'Revisá que las chispas blancas de los ojos y el rubor queden bien nítidos al terminar.',
      action: 'color'
    }
  ],
  strokes: []
};
