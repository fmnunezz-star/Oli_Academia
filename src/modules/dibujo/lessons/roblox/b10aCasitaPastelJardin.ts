import type { DrawingLesson } from '../../types';

const ROBLOX_SCENE_MATERIALS = [
  'Lápiz celeste o HB suave',
  'Lápiz 2B y goma blanca',
  'Microfibra o marcador negro fino',
  'Lápices o marcadores de colores'
];

const SLUG = 'escena-casita-pastel-jardin';

/** Lección B10a: Casita Pastel con Jardín (30 micro-pasos) */
export const B10A_LESSON: DrawingLesson = {
  id: 'roblox-escena-casita-pastel-jardin',
  code: 'B10a',
  levelId: 'nivel-roblox-escenas',
  order: 90,
  title: 'Casita Pastel con Jardín',
  subtitle: 'Diorama isométrico de una casita rosa con techo de tejas, cerca blanca, árbol frutal y avatar saludando',
  emoji: '🏡',
  category: 'roblox-escenas',
  difficulty: 'Intermedio',
  durationMinutes: 28,
  materials: ROBLOX_SCENE_MATERIALS,
  coverImage: `./images/dibujo/roblox/${SLUG}-paso-30.webp`,
  stepImages: Array.from({ length: 30 }, (_, i) => `./images/dibujo/roblox/${SLUG}-paso-${i + 1}.webp`),
  steps: [
    {
      title: 'Base isométrica del terreno flotante',
      instruction:
        'Con lápiz celeste suave dibujá un rombo grande en perspectiva para el jardín y bajá tres líneas cortas verticales que cierren el espesor de tierra debajo.',
      tip: 'Si las dos diagonales de cada par corren paralelas, la isla entera ya se siente firme en tres dimensiones.',
      action: 'suave'
    },
    {
      title: 'Caja principal de las paredes',
      instruction:
        'Apoyá sobre el fondo del rombo una caja rectangular en perspectiva formando la esquina frontal de la casita, con el muro izquierdo más corto y el derecho más amplio.',
      tip: 'Mantené las tres aristas verticales bien derechitas para que la casa no se incline.',
      action: 'suave'
    },
    {
      title: 'Techo a dos aguas, buhardilla y chimenea',
      instruction:
        'Ubicá el triángulo del techo en la pared izquierda, prolongá la cumbrera en diagonal, sumá el techito chico sobre la entrada, la caja de la chimenea y el óvalo del humo.',
      tip: 'Dejá espacio libre arriba de la chimenea para que el humito flote cómodo sin tocar el borde.',
      action: 'suave'
    },
    {
      title: 'Puerta en arco, ventanas y sendero',
      instruction:
        'Planteá el rectángulo arqueado de la puerta en el frente, los marcos de las ventanas a los lados y dos curvas suaves que marquen el camino hacia el portón.',
      tip: 'Hacé que las líneas superiores de las ventanas sigan la misma inclinación que el piso de la pared.',
      action: 'suave'
    },
    {
      title: 'Cerca frontal, manzano y arbustos',
      instruction:
        'Trazá la línea guía en ángulo para la cerca blanca del frente, apoyá un óvalo esponjoso con su tronco a la derecha para el árbol y otro bloque curvo para los arbustos izquierdos.',
      tip: 'Ubicar el árbol un poquito detrás de la cerca genera profundidad al instante.',
      action: 'suave'
    },
    {
      title: 'Avatar Roblox saludando en la entrada',
      instruction:
        'Al costado del caminito marcá un círculo chico para la cabeza y un bloquecito rectangular para el torso del avatar con un bracito levantado saludando.',
      tip: 'Compará su altura con la puerta: tiene que llegar justo hasta la mitad del marco para respetar la escala.',
      action: 'suave'
    },
    {
      title: 'Paredes, ventanas y puerta arqueada',
      instruction:
        'Con grafito definí las tablas del frente, el zócalo de ladrillos claritos, el arco de madera de la puerta con su picaporte y los maceteros llenos de flores bajo cada ventana.',
      tip: 'Dividí los vidrios con cruces suaves paralelas a los bordes de la pared.',
      action: 'normal'
    },
    {
      title: 'Tejas redondeadas y alero del techo',
      instruction:
        'Bocetá las filas escalonadas de tejas con forma de escama en toda la caída del techo rosa y en la buhardilla chica, rematando el borde grueso del alero.',
      tip: 'Intercalá las curvas de cada fila como ladrillitos para que el techo se vea súper prolijo.',
      action: 'normal'
    },
    {
      title: 'Chimenea de ladrillos y nube de humo',
      instruction:
        'Definí el cuerpo rectangular de la chimenea con su cornisa arriba, marcá algunas líneas suaves de ladrillos y contorneá el rulito de humo blando subiendo en diagonal.',
      tip: 'El humo queda más liviano si lo trazás con arcos redonditos y sin apretar el lápiz.',
      action: 'normal'
    },
    {
      title: 'Copa frondosa y manzanitas del árbol',
      instruction:
        'Dibujá el tronco con raíces finas en la base y rodeá la copa de ondas esponjosas salpicadas con siete manzanas chiquitas y algunas hojitas.',
      tip: 'Variá el tamaño de las curvas del follaje para que no parezca una pelota perfecta.',
      action: 'normal'
    },
    {
      title: 'Arbustos izquierdos y tulipanes del jardín',
      instruction:
        'Armá los arbustos redondos y el cubo podado estilo Roblox en la esquina izquierda, sumando las flores chiquitas y los tulipanes parados sobre el pasto.',
      tip: 'Intercalar un arbusto cúbico con otros redonditos le da un guiño re tierno al estilo del juego.',
      action: 'normal'
    },
    {
      title: 'Detalles del avatar saludando',
      instruction:
        'Terminá la melena larga, la carita sonriente, el buzo pastel, la pollerita con tablitas y las piernas bloque del personaje con el brazo derecho bien arriba.',
      tip: 'Dejá rasgos simples y redonditos porque a esta escala chiquita la silueta dice todo.',
      action: 'normal'
    },
    {
      title: 'Piedras irregulares del caminito',
      instruction:
        'Rellená el recorrido desde la puerta hasta la salida con lajas redondeadas de distintos tamaños dejando pequeños espacios de césped entre una y otra.',
      tip: 'Aplastá cada piedra en sentido horizontal para que se acueste bien sobre el suelo.',
      action: 'normal'
    },
    {
      title: 'Cerca de madera blanca y portón curvo',
      instruction:
        'Trazá cada tabla vertical terminada en punta a lo largo de la cerca, el par de listones horizontales detrás y el portón central con la parte superior en arco.',
      tip: 'Respetá la perspectiva acercando apenas la separación entre tablas hacia las esquinas más lejanas.',
      action: 'normal'
    },
    {
      title: 'Borde de pasto y tierra del frente izquierdo',
      instruction:
        'Recorré el filo del terreno con mechones de césped colgando apenas sobre la tierra y dibujá grietas, piedritas y ondas en el corte lateral izquierdo.',
      tip: 'Hacer el pasto un poco irregular sobre el corte de tierra da sensación de diorama artesanal.',
      action: 'normal'
    },
    {
      title: 'Lado derecho de la isla y sombra proyectada',
      instruction:
        'Cerrá el espesor derecho del terreno con más vetas de tierra, pastitos sueltos en el borde y las líneas diagonales suaves de la sombra debajo de la isla.',
      tip: 'Un sombreado parejo afuera y más marcado bajo las esquinas hace que el diorama flote de verdad.',
      action: 'normal'
    },
    {
      title: 'Entintado de fachada, puerta y ventanas',
      instruction:
        'Con microfibra negra repasá en limpio los contornos de las paredes, la puerta en arco, el picaporte, los marcos de cada ventana y los maceteros floridos.',
      tip: 'Mantené las esquinas de la casa bien firmes y reservá el trazo más finito para los barrotes de los vidrios.',
      action: 'firme'
    },
    {
      title: 'Entintado del techo, chimenea y humo',
      instruction:
        'Pasá en limpio el contorno de la buhardilla, las líneas de tejas curvas y los ladrillos de la chimenea, dejando el humito con un borde apenas rozando el papel.',
      tip: 'No hace falta cerrar cada línea del humo: los pequeños huecos lo vuelven mucho más etéreo.',
      action: 'firme'
    },
    {
      title: 'Entintado del manzano y los arbustos',
      instruction:
        'Entintá el tronco, la copa con sus manzanas, los arbustos del costado izquierdo y los tallos delicados de los tulipanes del frente.',
      tip: 'Agrupá el follaje en pequeños arcos continuos para conservar el ritmo suave del boceto.',
      action: 'firme'
    },
    {
      title: 'Entintado del avatar de la entrada',
      instruction:
        'Definí con pulso firme el pelo, los ojitos felices, la ropa y las piernas cuadradas de la chica Roblox cuidando no tapar las flores que quedan atrás.',
      tip: 'Usá la punta bien vertical de la microfibra para que la carita diminuta quede súper nítida.',
      action: 'firme'
    },
    {
      title: 'Entintado del camino de lajas',
      instruction:
        'Repasá cada piedra del sendero desde el escalón de la puerta hasta el acceso del portón usando curvas cerradas pero blanditas.',
      tip: 'Alternar trazos finitos entre piedra y piedra evita que el piso compita con la casita.',
      action: 'firme'
    },
    {
      title: 'Entintado de la cerca y el portón',
      instruction:
        'Pasá en limpio los postes gruesos, el arco del portón y cada tabla de la cerca frenando la tinta donde se cruzan con los tulipanes y la muñeca.',
      tip: 'Respirá tranquilo en las tablas repetidas para mantener todas las puntitas alineadas.',
      action: 'firme'
    },
    {
      title: 'Entintado del borde de tierra y pastos',
      instruction:
        'Remarcá el césped ondulado que cae sobre el corte del terreno, las grietas de la tierra y los detalles finales de las rocas incrustadas.',
      tip: 'Dejá la sombra externa únicamente a lápiz para no endurecer el efecto flotante del diorama.',
      action: 'firme'
    },
    {
      title: 'Borrado total de las guías celestes',
      instruction:
        'Con la goma blanca limpiá todas las líneas celestes de perspectiva y los restos de grafito hasta que el dibujo quede impecable sobre el papel crema.',
      tip: 'Sostené la hoja firme con la otra mano para no arrugarla al borrar cerca de las esquinas.',
      action: 'goma'
    },
    {
      title: 'Techo rosa empolvado y chimenea crema',
      instruction:
        'Pintá las tejas en rosa pastel con un toque más intenso en la parte baja de cada escama, la chimenea en crema cálido y un gris apenas visible en la base del humo.',
      tip: 'Dejar la parte alta de cada teja casi blanca ilumina el techo como si le diera el sol de la mañana.',
      action: 'color'
    },
    {
      title: 'Fachada crema, puerta de madera y ventanas',
      instruction:
        'Rellená los muros con crema suave, el zócalo en rosa ladrillo, la puerta en madera miel clarita y los cristales en celeste grisáceo muy sutil con flores rosadas y amarillas.',
      tip: 'Sombreadito tenue bajo el alero separa enseguida el techo de las paredes.',
      action: 'color'
    },
    {
      title: 'Follaje verde menta y manzanas rosadas',
      instruction:
        'Coloreá la copa del árbol y los arbustos en verde pastel degradando hacia tonos más oscuros abajo, el tronco en marrón tibio y las manzanas y tulipanes en rosa coral.',
      tip: 'Punteá toquecitos amarillos en las flores pequeñas para encender el rincón izquierdo.',
      action: 'color'
    },
    {
      title: 'Color del avatar en tonos pastel',
      instruction:
        'Dale piel clarita a la nena Roblox, pelo rubio crema suave, buzo rosa bebé, pollera blanca con sombra fría y zapatitos a juego para integrarla al jardín.',
      tip: 'Usá trazos cortitos y suaves en el personaje para no salirte de sus contornos.',
      action: 'color'
    },
    {
      title: 'Piedras beige y cerca marfil sombreada',
      instruction:
        'Pintá las lajas del sendero en arena y gris tibio alternados, y sombreá con delicadeza las caras laterales de las tablas blancas de la cerca y el portón.',
      tip: 'Dejar el frente de la cerca en blanco del papel la hace resaltar contra el pasto verde.',
      action: 'color'
    },
    {
      title: 'Césped, corte de tierra y sombra final',
      instruction:
        'Completá el pasto en verde manzana pastel, el borde de tierra en marrón cacao y la sombra suave en grafito horizontal debajo de toda la base flotante.',
      tip: 'Una pasada final muy leve bajo el lado derecho unifica todo el diorama de cuento.',
      action: 'color'
    }
  ],
  strokes: []
};
