import type { DrawingLesson } from '../../types';

const ROBLOX_MANNEQUIN_MATERIALS = [
  'Lápiz celeste o HB bien suave',
  'Lápiz 2B y goma blanca',
  'Microfibra o marcador negro fino',
  'Lápiz de grafito 4B y difumino'
];

const SLUG = 'maniqui-saludando-con-la-mano';

/** Lección B1b: Saludando con la Mano (promovida desde B1-2 · 30 micro-pasos) */
export const B1B_LESSON: DrawingLesson = {
  id: 'roblox-maniqui-saludando-con-la-mano',
  code: 'B1b',
  levelId: 'nivel-roblox-maniquies',
  order: 2,
  title: 'Saludando con la Mano',
  subtitle: 'Pose alegre con brazo izquierdo en alto saludando y banda de cadera sombreada',
  emoji: '👋',
  category: 'roblox-maniquies',
  difficulty: 'Base',
  durationMinutes: 16,
  materials: ROBLOX_MANNEQUIN_MATERIALS,
  coverImage: `./images/dibujo/roblox/${SLUG}-paso-30.webp`,
  stepImages: Array.from({ length: 30 }, (_, i) => `./images/dibujo/roblox/${SLUG}-paso-${i + 1}.webp`),
  steps: [
    {
      title: 'Bloque inclinado de la cabeza',
      instruction:
        'Trazá con lápiz celeste suave el bloque redondeado de la cabeza arriba del centro, dándole una leve inclinación simpática hacia la derecha.',
      tip: 'Inclinar la cabeza hacia el lado opuesto de la mano alzada hace el saludo mucho más expresivo.',
      action: 'suave'
    },
    {
      title: 'Cruz facial y eje de postura',
      instruction:
        'Dibujá la cruz curva dentro de la cabeza respetando su inclinación y bajá una guía vertical central hasta el piso para equilibrar el peso sobre la pierna derecha.',
      tip: 'Mantener el centro de gravedad alineado evita que la figura parezca caerse de costado.',
      action: 'suave'
    },
    {
      title: 'Cuello y torso estilizado con pelvis',
      instruction:
        'Agregá el cilindro del cuello y construí el torso reloj de arena sumando abajo una franja curva tipo short que divide la cintura de los muslos.',
      tip: 'Esta franja pélvica te ayuda a entender cómo giran las piernas articuladas sin deformar el talle.',
      action: 'suave'
    },
    {
      title: 'Brazo izquierdo alzado en saludo',
      instruction:
        'Desde el hombro izquierdo sacá un segmento hacia arriba y afuera hasta el codo, doblá el antebrazo casi vertical y coroná con una pinza en C abierta hacia el cielo.',
      tip: 'Dejá buen aire entre la mano que saluda y el costado de la cabeza para que la silueta respire.',
      action: 'suave'
    },
    {
      title: 'Brazo derecho relajado y caderas',
      instruction:
        'Trazá el brazo derecho bajando recto en diagonal con su pinza C relajada cerca de la cadera, y cerrá la forma curva de las uniones superiores de ambos muslos.',
      tip: 'Contrastar un brazo alto con el otro descansando le da dinamismo inmediato a la pose.',
      action: 'suave'
    },
    {
      title: 'Piernas en apoyo y sombra del suelo',
      instruction:
        'Bajá el muslo y pantorrilla izquierda abiertos en diagonal y la pierna derecha derecha y firme hasta el suelo, cerrando con un óvalo horizontal chato bajo los pies.',
      tip: 'Verificá que la base derecha quede apenas más baja que el talón izquierdo.',
      action: 'suave'
    },
    {
      title: 'Silueta redondeada de la cabeza',
      instruction:
        'Con lápiz 2B perfilá las curvas continuas del cráneo cilíndrico, manteniendo parejo el arco superior y un leve giro en el mentón hacia la derecha.',
      tip: 'Girar ligeramente el cuaderno te facilita lograr arcos largos y prolijos en las esquinas.',
      action: 'normal'
    },
    {
      title: 'Líneas técnicas y cilindro del cuello',
      instruction:
        'Bajá las paredes rectas del cuello bajo el mentón con su base ovalada y trazá apenas perceptibles la cruz punteada facial y el eje vertical central.',
      tip: 'Dejá el eje vertical bien sutil para que sirva de guía sin ensuciar el dibujo terminado.',
      action: 'normal'
    },
    {
      title: 'Pecho, cintura y puntitos de hombro',
      instruction:
        'Contorneá el pecho suave, la cintura estrecha y marcá la línea curva bajo el busto junto con dos circulitos discretos en los hombros que indican las articulaciones.',
      tip: 'Esos puntitos guía te recuerdan desde dónde pivota cada brazo al dibujar poses nuevas.',
      action: 'normal'
    },
    {
      title: 'Banda pélvica articulada',
      instruction:
        'Definí el límite superior horizontal de la cadera y las dos curvas arqueadas donde encajan las piernas, cerrando el pequeño triángulo central redondeado.',
      tip: 'Imaginá esta pieza como un calzón de muñeco que conecta el torso con los muslos.',
      action: 'normal'
    },
    {
      title: 'Brazo saludando con codo marcado',
      instruction:
        'Dibujá el hombro izquierdo, el segmento superior que sube en diagonal, el pliegue ovalado del codo y el antebrazo elevado afinándose hacia la muñeca.',
      tip: 'Redondeá suavemente el exterior del codo para que el giro hacia arriba se sienta natural.',
      action: 'normal'
    },
    {
      title: 'Mano izquierda levantada en C',
      instruction:
        'Agregá la anilla de la muñeca alta y trazá la pinza en C grande mirando hacia arriba y levemente a la derecha, cuidando que el lomo izquierdo sea recto y firme.',
      tip: 'Una mano saludando bien definida transmite enseguida simpatía y movimiento.',
      action: 'normal'
    },
    {
      title: 'Brazo derecho extendido y pinza C',
      instruction:
        'Contorneá el brazo derecho descansado con su división media en el codo, la muñeca delgada y la pinza en C abierta hacia abajo al costado del muslo.',
      tip: 'Controlá que ambas pinzas tengan un tamaño parecido aunque estén en distinta altura.',
      action: 'normal'
    },
    {
      title: 'Muslos en ángulo y puntos guía',
      instruction:
        'Trazá los dos prismas de muslo saliendo de la banda pélvica, ubicá los circulitos articulares suaves en la parte alta y conservá la pierna derecha bien vertical.',
      tip: 'El ángulo abierto del muslo izquierdo acompaña la inclinación alegre de la cabeza.',
      action: 'normal'
    },
    {
      title: 'Rodillas y bloques de pantorrillas',
      instruction:
        'Marcá la hendidura horizontal de cada rodilla con el leve escalón hacia adentro y bajá los bloques inferiores de las piernas siguiendo el eje de cada muslo.',
      tip: 'Asegurate de que el costado derecho de la pierna derecha siga una línea casi vertical.',
      action: 'normal'
    },
    {
      title: 'Bases rectas y sombra ovalada',
      instruction:
        'Completá el borde inferior del pie izquierdo algo elevado en la esquina trasera, cerrá el pie derecho bien plano y apoyá el óvalo fino de la sombra en el suelo.',
      tip: 'No hace falta exagerar el ancho de la sombra: apenas sobresaliendo los lados alcanza.',
      action: 'normal'
    },
    {
      title: 'Entintado del contorno cefálico',
      instruction:
        'Repasá con microfibra el perímetro de la cabeza cuidando que las esquinas queden suaves y el trazo superior firme, sin entintar la cruz interior.',
      tip: 'Si parás a mitad de un costado, retomá en el mismo grosor para que no queden empalmes.',
      action: 'firme'
    },
    {
      title: 'Entintado del cuello y torso femenino',
      instruction:
        'Pasá en limpio las paredes del cuello, hombros, curva del busto, cintura entallada y contorno de la banda pélvica dejando limpias las líneas tenues interiores.',
      tip: 'Un trazo más delicado en las líneas internas de la cadera resalta la silueta exterior.',
      action: 'firme'
    },
    {
      title: 'Entintado del brazo alzado y saludo',
      instruction:
        'Entintá el brazo izquierdo levantado desde el hombro hasta la muñeca y definí con seguridad la pinza en C abierta hacia arriba cuidando sus bordes redondeados.',
      tip: 'Resaltar un poquito más el lomo exterior de la mano en alto guía la vista al gesto.',
      action: 'firme'
    },
    {
      title: 'Entintado del brazo y mano derecha',
      instruction:
        'Definí el hombro derecho, la línea del codo, la muñeca estrecha y la pinza en C inferior que baja pegada al muslo derecho.',
      tip: 'Cuidá la abertura interna de la herradura para mantener proporciones idénticas a la izquierda.',
      action: 'firme'
    },
    {
      title: 'Entintado de la franja de cadera',
      instruction:
        'Marcá limpiamente las curvas inferiores de la pelvis que separan el torso de las dos piernas, asegurándote de unir bien los vértices sobre la entrepierna.',
      tip: 'Mantené las dos uniones simétricas aunque la pierna izquierda salga inclinada.',
      action: 'firme'
    },
    {
      title: 'Entintado de muslos y bisagras',
      instruction:
        'Pasá a tinta las caras externas e internas de los dos muslos, el corte firme del medio y las líneas de pliegue de las rodillas en escalón.',
      tip: 'Alineá bien las dos aristas internas para que los bloques parezcan apoyarse uno junto al otro.',
      action: 'firme'
    },
    {
      title: 'Entintado de pantorrillas y pies',
      instruction:
        'Entintá los tramos bajos de ambas piernas, el reborde de la base izquierda inclinada y el apoyo firme y horizontal del pie derecho en el suelo.',
      tip: 'Esperá un momento a que seque la tinta antes de agarrar la goma blanca.',
      action: 'firme'
    },
    {
      title: 'Borrado de guías de construcción',
      instruction:
        'Borrá suavemente toda la base celeste y el lápiz sobrante dejando la figura nítida en tinta negra, conservando los puntitos de articulación y líneas suaves internas.',
      tip: 'Sacudí las migas de goma con un pincel seco o soplando suave para no manchar el grafito.',
      action: 'goma'
    },
    {
      title: 'Modelado suave de la cabeza',
      instruction:
        'Sombreá suavemente la izquierda y la curva inferior de la cabeza con grafito liviano, dejando un brillo claro grande en la frente derecha para simular luz cenital.',
      tip: 'Mantené las pasadas casi invisibles: la cabeza de este maniquí es luminosa y liviana.',
      action: 'color'
    },
    {
      title: 'Tono gris en la banda pélvica y cuello',
      instruction:
        'Aplicá sombra bajo el mentón, un gris medio muy sutil en el busto y rellená la banda pélvica completa con grafito uniforme algo más oscuro que el resto del torso.',
      tip: 'La pelvis sombreada hace que se lea al instante dónde termina el tronco y nacen las piernas.',
      action: 'color'
    },
    {
      title: 'Sombras tubulares en ambos brazos',
      instruction:
        'Oscurecé los bordes internos de los segmentos del brazo alzado, el pliegue del codo derecho y el hueco interno de ambas pinzas en C sin tapar la luz superior.',
      tip: 'Un toque chiquito de sombra dentro de la palma da mucha sensación de profundidad.',
      action: 'color'
    },
    {
      title: 'Volumen angular en los muslos',
      instruction:
        'Trazá sombreado diagonal bien liviano en la cara lateral y base del muslo izquierdo, dejando más luminoso el frente derecho con apenas una sombra pegada a la unión central.',
      tip: 'Variar el ángulo del rayado sigue la dirección real de cada bloque inclinado.',
      action: 'color'
    },
    {
      title: 'Degradé en pantorrillas y escalones',
      instruction:
        'Sostené el lápiz inclinado para sombrear el frente de la pantorrilla izquierda y el costado inferior de la derecha, acentuando la sombra bajo cada bisagra de rodilla.',
      tip: 'Dejá una franja finita bien blanca arriba de cada escalón para que parezca un bisel pulido.',
      action: 'color'
    },
    {
      title: 'Sombra proyectada y revisión final',
      instruction:
        'Oscurecé el óvalo bajo los pies con pasadas horizontales largas que se funden hacia el papel, y limpiá cualquier roce fuera de los bordes.',
      tip: 'Tu maniquí saludando ya está listo para vestir con cualquier avatar pastel de Roblox.',
      action: 'color'
    }
  ],
  strokes: []
};
