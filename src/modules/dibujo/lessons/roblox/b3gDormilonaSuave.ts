import type { DrawingLesson } from '../../types';

const ROBLOX_FACE_MATERIALS = [
  'Lápiz celeste o HB suave',
  'Lápiz 2B y goma blanca',
  'Microfibra o marcador negro fino',
  'Lápices o marcadores de colores'
];

const SLUG = 'cara-dormilona-suave';

/** Lección B3g: Dormilona Suave (promovida desde B3-7 · 30 micro-pasos) */
export const B3G_LESSON: DrawingLesson = {
  id: 'roblox-cara-dormilona-suave',
  code: 'B3g',
  levelId: 'nivel-roblox-caras',
  order: 27,
  title: 'Dormilona Suave',
  subtitle: 'Carita frontal relajada con ojos entrecerrados lavanda, cejas calmas y pequeño suspiro',
  emoji: '😴',
  category: 'roblox-caras',
  difficulty: 'Base',
  durationMinutes: 16,
  materials: ROBLOX_FACE_MATERIALS,
  coverImage: `./images/dibujo/roblox/${SLUG}-paso-30.webp`,
  stepImages: Array.from({ length: 30 }, (_, i) => `./images/dibujo/roblox/${SLUG}-paso-${i + 1}.webp`),
  steps: [
    {
      title: 'Cilindro frontal equilibrado',
      instruction:
        'Con lápiz celeste liviano dibujá el cilindro Roblox frontal bien simétrico, con lados rectos apenas suavizados y esquinas blandas.',
      tip: 'Al estar derechita de frente, usá todo el brazo para que ambos costados pesen igual.',
      action: 'suave'
    },
    {
      title: 'Cruz central de calma y simetría',
      instruction:
        'Trazá un eje vertical exacto al medio y una línea horizontal nivelada a la altura de los párpados caídos.',
      tip: 'Una cruz bien derechita refuerza al instante esa sensación tranquila y relajada.',
      action: 'suave'
    },
    {
      title: 'Óvalo punteado del bisel superior',
      instruction:
        'Arriba marcá apenitas el óvalo punteado suave del bisel para insinuar el volumen redondeado de la tapa del cilindro.',
      tip: 'Mantenelo ultra liviano: acá queremos que todo respire suavidad.',
      action: 'suave'
    },
    {
      title: 'Cajitas chatas para ojos dormidos',
      instruction:
        'Sobre la línea horizontal dibujá dos rectángulos redondeados bien bajitos y alargados a la misma distancia del eje central.',
      tip: 'Hacer la forma de los ojos horizontal y angosta es el truco clave del gesto dormilón.',
      action: 'suave'
    },
    {
      title: 'Cejas bajas y relajadas',
      instruction:
        'Por encima de cada ojo marcá dos arcos suaves y planitos, bien descansados y cercanos al párpado.',
      tip: 'Bajar las cejas y quitarles arco exagerado transmite enseguida fiaca y sueño dulce.',
      action: 'suave'
    },
    {
      title: 'Pequeño arco de suspiro y rubor',
      instruction:
        'Cerrá la guía celeste con una media lunita hacia arriba debajo del eje para la boca entreabierta y dos óvalos punteados de rubor.',
      tip: '¡Súper clara! Toda la expresión ya transmite calma antes de empezar con grafito.',
      action: 'suave'
    },
    {
      title: 'Curva superior de la cabeza',
      instruction:
        'Con lápiz 2B definí el arco alto y las esquinas superiores suaves apoyándote en la guía celeste.',
      tip: 'Redondeá suavemente el trazo para que toda la cabeza se sienta serena.',
      action: 'normal'
    },
    {
      title: 'Costado izquierdo y media barbilla',
      instruction:
        'Bajá el contorno izquierdo y girá suave por la base del mentón hasta encontrar la línea vertical central.',
      tip: 'Mantené una presión uniforme y liviana en el lápiz.',
      action: 'normal'
    },
    {
      title: 'Costado derecho y cierre inferior',
      instruction:
        'Trazá la pared derecha y uní la base redondeada de la barbilla cerrando toda la silueta frontal.',
      tip: 'Compará las dos mitades para confirmar que lucen espejadas.',
      action: 'normal'
    },
    {
      title: 'Ceja izquierda relajada',
      instruction:
        'Bocetá la ceja izquierda plana y suave sobre el ojo, afinando apenitas sus dos extremos.',
      tip: 'No arquees demasiado la ceja así conserva el aire soñoliento.',
      action: 'normal'
    },
    {
      title: 'Ceja derecha en espejo',
      instruction:
        'Dibujá la ceja derecha igual de bajita y tranquila, alineada frente a frente con la izquierda.',
      tip: 'Revisá la distancia desde el centro de la cara para equilibrar ambos lados.',
      action: 'normal'
    },
    {
      title: 'Párpado caído y pliegue izquierdo',
      instruction:
        'Trazá los pliegues superiores paralelos y la barra pesada y casi recta de la pestaña izquierda sobre la línea media.',
      tip: 'Dejar la línea bien pesada y derechita hace que el ojo parezca listo para cerrarse.',
      action: 'normal'
    },
    {
      title: 'Medio iris lavanda izquierdo',
      instruction:
        'Asomando debajo de la pestaña izquierda dibujá solo la mitad inferior del iris, la pupila medio tapada y dos marquitas mínimas abajo.',
      tip: 'Cortar el iris por la mitad logra enseguida esa mirada soñolienta súper tierna.',
      action: 'normal'
    },
    {
      title: 'Párpado caído y pliegue derecho',
      instruction:
        'Repetí en espejo el doble pliegue y la pestaña superior caída del ojo derecho exactamente a la misma altura.',
      tip: 'Nivelar los dos párpados horizontales vuelve la expresión súper pacífica.',
      action: 'normal'
    },
    {
      title: 'Medio iris lavanda derecho',
      instruction:
        'Completá la mitad baja visible del iris derecho con su pupila parcialmente cubierta y dos pestañitas mínimas.',
      tip: 'Un ojo con sueño luce más calmo cuando los brillos no son exagerados.',
      action: 'normal'
    },
    {
      title: 'Boquita de suspiro hacia arriba',
      instruction:
        'Cerrá el boceto en grafito con la pequeña boca en arco hacia arriba entreabierta y la curvita suave de la lengua.',
      tip: 'Esa formita de "n" chiquita parece un bostecito tierno o un suspiro suave.',
      action: 'normal'
    },
    {
      title: 'Tinta en la curva superior',
      instruction:
        'Con microfibra repasá con trazo continuo la parte alta redondeada del cilindro de punta a punta.',
      tip: 'Apoyá la mano con calma para mantener la línea limpia y serena.',
      action: 'firme'
    },
    {
      title: 'Tinta en ambos costados laterales',
      instruction:
        'Entintá las dos paredes laterales de la cabeza Roblox cuidando que queden parejas y ligeramente suaves.',
      tip: 'No aprietes de más para mantener la ligereza del estilo dormilón.',
      action: 'firme'
    },
    {
      title: 'Tinta en la curva del mentón',
      instruction:
        'Cerrá la silueta exterior repasando toda la curva inferior de la barbilla hasta empalmar ambos costados.',
      tip: 'Un movimiento largo de lado a lado deja la base redondita e impecable.',
      action: 'firme'
    },
    {
      title: 'Tinta en ambas cejas bajas',
      instruction:
        'Delineá ambas cejas suaves y planitas afinando delicadamente sus extremos exteriores.',
      tip: 'Soltá la presión al final para no dejar puntitos gruesos.',
      action: 'firme'
    },
    {
      title: 'Tinta firme en el ojo izquierdo',
      instruction:
        'Repasá completo el ojo izquierdo: pliegues finos arriba, barra firme del párpado caído, borde del medio iris y marquitas bajas.',
      tip: 'Engrosar apenas la línea del párpado le da peso real al ojo cansado.',
      action: 'firme'
    },
    {
      title: 'Tinta firme en el ojo derecho',
      instruction:
        'Entintá completo el ojo derecho en espejo cuidando la misma fuerza en la pestaña caída y la suavidad del iris visible.',
      tip: 'Verificá que ambos párpados queden perfectamente nivelados.',
      action: 'firme'
    },
    {
      title: 'Tinta en la boquita entreabierta',
      instruction:
        'Finalizá el entintado con el arco superior de la boca dormilona y la curvita delicada de la lengua abajo.',
      tip: 'Esperá unos segundos a que seque toda la tinta antes de acercar la goma.',
      action: 'firme'
    },
    {
      title: 'Borrado completo de guías celestes',
      instruction:
        'Pasá la goma blanca suave por toda la hoja quitando los ejes y cajitas celestes hasta dejar únicamente la tinta limpia.',
      tip: '¡Mirá qué calma y dulzura transmite ya tu dibujo en blanco y negro!',
      action: 'goma'
    },
    {
      title: 'Iris izquierdo en lavanda suave',
      instruction:
        'Pintá la mitad visible del iris izquierdo en lavanda pastel con violeta apagado pegado arriba bajo el párpado caído.',
      tip: 'Esa sombrita fina bajo la pestaña da un volumen bellísimo.',
      action: 'color'
    },
    {
      title: 'Iris derecho en lavanda suave',
      instruction:
        'Coloreá el iris derecho con el mismo tono lavanda y sombra violeta superior respetando un destello muy tenue abajo.',
      tip: 'El color lavanda transmite calma, sueño y dulzura al instante.',
      action: 'color'
    },
    {
      title: 'Rubor rosado clarito rayado',
      instruction:
        'Aplicá un rubor rosado muy sutil con rayitas diagonales espaciadas sobre ambas mejillas bajo los ojos dormilones.',
      tip: 'Mantené el rubor bien liviano para no quitarle serenidad a la expresión.',
      action: 'color'
    },
    {
      title: 'Boquita en rosa viejo suave',
      instruction:
        'Rellená la pequeña boca de suspiro con rosa viejo apagado y sombrita oscura apenas marcada en el borde superior.',
      tip: 'Combinar rosa viejo con lavanda arma una paleta nocturna preciosa.',
      action: 'color'
    },
    {
      title: 'Tramado malva gris a la derecha',
      instruction:
        'Con lápiz gris malva suave trazá un sombreado diagonal cruzado en la pared derecha del cilindro para dar volumen 3D tranquilo.',
      tip: 'Usá trazos livianos que acompañen la curva del borde lateral.',
      action: 'color'
    },
    {
      title: 'Sombra final y acabado sereno',
      instruction:
        'Extendé la sombra tenue bajo el mentón, el borde izquierdo y la tapa alta, suavizando los trazos oscuros en marrón grisáceo.',
      tip: '¡Hermoso trabajo, Oli! Te salió una expresión súper dulce y relajada.',
      action: 'color'
    }
  ],
  strokes: []
};
