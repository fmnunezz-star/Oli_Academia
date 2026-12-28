import type { DrawingLesson } from '../../types';

const ROBLOX_DUO_MATERIALS = [
  'Lápiz celeste o HB suave',
  'Lápiz 2B y goma blanca',
  'Microfibra o marcador negro fino',
  'Lápices o marcadores de colores'
];

const SLUG = 'duo-amigas-signo-paz';

/** Lección B9a: Amigas Haciendo Paz (30 micro-pasos) */
export const B9A_LESSON: DrawingLesson = {
  id: `roblox-${SLUG}`,
  code: 'B9a',
  levelId: 'nivel-roblox-duos',
  order: 80,
  title: 'Amigas Haciendo Paz',
  subtitle: 'Dos mejores amigas Roblox en dúo posando lado a lado con signo de paz, cárdigan menta y buzo lavanda',
  emoji: '✌️',
  category: 'roblox-duos',
  difficulty: 'Intermedio',
  durationMinutes: 26,
  materials: ROBLOX_DUO_MATERIALS,
  coverImage: `./images/dibujo/roblox/${SLUG}-paso-30.webp`,
  stepImages: Array.from({ length: 30 }, (_, i) => `./images/dibujo/roblox/${SLUG}-paso-${i + 1}.webp`),
  steps: [
    {
      title: 'Dos cabezas y ejes verticales',
      instruction:
        'Con lápiz celeste suave dibujá dos cabezas redondeadas juntas a la misma altura, cada una partida por un eje vertical fino para centrar ambos rostros.',
      tip: 'Dejá buen aire arriba para la cola alta de la amiga derecha y espacio a los lados para los gestos de paz.',
      action: 'suave'
    },
    {
      title: 'Cruces faciales y líneas de hombros',
      instruction:
        'Trazá la línea horizontal curva de los ojos en cada rostro y marcá dos rectas suaves apenas por debajo de los mentones para ubicar los hombros del dúo.',
      tip: 'Que ambas amigas miren casi de frente y bien cerca hace que el abrazo visual sea inmediato.',
      action: 'suave'
    },
    {
      title: 'Torso, pollera y bloque del buzo',
      instruction:
        'Debajo de los hombros armá el torso angosto con pollera acampanada para la chica izquierda y el rectángulo más ancho del buzo con short para la amiga derecha.',
      tip: 'Comparar las dos siluetas desde ahora te ayuda a que cada ropa tenga personalidad propia.',
      action: 'suave'
    },
    {
      title: 'Brazos levantados para el signo de paz',
      instruction:
        'Sacá el brazo izquierdo hacia afuera con un círculo para la mano en V de la rubia, y hacé lo mismo hacia la derecha en la amiga de pelo castaño.',
      tip: 'Ubicá ambas manos a la altura de las mejillas para enmarcar las sonrisas con simetría alegre.',
      action: 'suave'
    },
    {
      title: 'Piernas Roblox y pisada encontrada',
      instruction:
        'Bajá los dos pares de piernas en bloques clásicos: la izquierda de la rubia y la derecha de la morocha apenas inclinadas hacia afuera con óvalos suaves para sus zapatillas.',
      tip: 'Apoyar las puntas hacia adentro en los pies exteriores le suma un ritmo tierno y dinámico.',
      action: 'suave'
    },
    {
      title: 'Siluetas de cabello y sombra del suelo',
      instruction:
        'Envolvé ambas cabezas con los volúmenes de la melena ondulada y la cola lateral larga, y trazá debajo una elipse celeste punteada para la sombra compartida.',
      tip: 'Dejá la cola de caballo cayendo con curva amplia por detrás del hombro derecho.',
      action: 'suave'
    },
    {
      title: 'Rostro de la amiga rubia',
      instruction:
        'Con lápiz de grafito definí las mejillas redondeadas de la chica izquierda, sus dos ojos grandes castaños con brillo, rubor sutil y una sonrisa serena.',
      tip: 'Dejá una curvita mínima para la boca y evitá marcar la nariz para sostener el estilo dulce.',
      action: 'normal'
    },
    {
      title: 'Guiño alegre de la amiga morocha',
      instruction:
        'Dibujá en la chica derecha el ojo abierto con pestaña firme, el guiño curvo cerrado con rubor rosado y la boca abierta en una risa franca.',
      tip: 'Combinar una sonrisa calma con un guiño efusivo le da mucha complicidad al dúo.',
      action: 'normal'
    },
    {
      title: 'Melena rubia ondulada y hebilla',
      instruction:
        'Bocetá el flequillo partido en suaves ondas sobre la frente de la chica izquierda, el volumen mullido hasta los hombros y la hebilla ovalada rosa en su costado.',
      tip: 'Abrí las puntas de abajo en rulos livianos para que no se vean rígidas ni pesadas.',
      action: 'normal'
    },
    {
      title: 'Cola alta lateral y colita lavanda',
      instruction:
        'Trazá el flequillo desmechado de la chica derecha, los mechones que enmarcan sus mejillas, la colita fruncida arriba y la cascada larga que cae detrás del brazo.',
      tip: 'Variá las líneas internas de la cola siguiendo el arco natural de la caída.',
      action: 'normal'
    },
    {
      title: 'Cárdigan menta y mano en V izquierda',
      instruction:
        'Definí el cárdigan corto abierto con botones pequeños sobre la remera crema y armá el gesto de paz izquierdo con dos dedos estirados y dos recogidos.',
      tip: 'Mantené los dedos gruesitos y redondeados para que respeten la estética blocky de Roblox.',
      action: 'normal'
    },
    {
      title: 'Buzo lavanda y mano en V derecha',
      instruction:
        'Dibujá la capucha, los cordones colgantes y el bolsillo frontal del buzo de la chica derecha, cerrando su mano levantada con la segunda señal de paz.',
      tip: 'Asegurate de que el pulgar cierre por delante de los dedos doblados en ambas manos.',
      action: 'normal'
    },
    {
      title: 'Pollera tableada crema',
      instruction:
        'Bajá los pliegues rectos y parejos de la pollera acampanada de la chica izquierda cuidando que cada tabla se ensanche apenas hacia el borde inferior.',
      tip: 'Dejá que el borde del cárdigan se apoye justo encima de la cintura para marcar el corte.',
      action: 'normal'
    },
    {
      title: 'Short de jean celeste',
      instruction:
        'Trazá la cintura, el cierre central, los bolsillos curvos y los dobladillos redondeados del short celeste que usa la chica derecha debajo del buzo.',
      tip: 'Al marcar dos pliegues breves en los costados el short gana textura de tela denim.',
      action: 'normal'
    },
    {
      title: 'Piernas, medias y zapatillas rosas',
      instruction:
        'Pasá en grafito las caras frontales y laterales de las piernas de la rubia, sus medias cortas acanaladas y las zapatillas rosas con puntera clara y cordones.',
      tip: 'La cara interior en perspectiva ayuda a distinguir enseguida el volumen cúbico Roblox.',
      action: 'normal'
    },
    {
      title: 'Piernas y plataformas crema',
      instruction:
        'Completá las piernas bloqueadas de la amiga derecha, sus medias blancas dobladas y los zapatos con suela alta redondeada más la correa del empeine.',
      tip: 'Verificá que los cuatro zapatos apoyen cómodos dentro de la misma sombra ovalada.',
      action: 'normal'
    },
    {
      title: 'Entintado de ambas caritas',
      instruction:
        'Con microfibra negra repasá el contorno de ambos mentones, los ojos expresivos, el guiño risueño y las sonrisas cuidando que las pupilas queden bien parejas.',
      tip: 'Rellená la pestaña superior con trazo seguro y dejá chispitas blancas en cada iris.',
      action: 'firme'
    },
    {
      title: 'Entintado de la melena rubia',
      instruction:
        'Pasá en limpio los mechones ondulados, la hebilla rosa y la línea divisoria del flequillo de la chica izquierda levantando la punta en cada rulo.',
      tip: 'Hacé el contorno exterior apenas más firme que las hebras internas.',
      action: 'firme'
    },
    {
      title: 'Entintado de la cola larga morocha',
      instruction:
        'Entintá el flequillo suave, la colita fruncida en la coronilla y las puntas largas de la melena derecha frenando el trazo donde cruzan la manga.',
      tip: 'Acompañá la curva fluida de la cola sin serruchar las líneas de contorno.',
      action: 'firme'
    },
    {
      title: 'Entintado de cárdigan y paz izquierda',
      instruction:
        'Definí en tinta el borde del cárdigan menta, sus botones mínimos, la remera interna y los dos dedos erguidos de la señal de paz izquierda.',
      tip: 'Revisá los pliegues finitos entre los dedos doblados antes de cerrar la muñeca.',
      action: 'firme'
    },
    {
      title: 'Entintado de buzo y paz derecha',
      instruction:
        'Repasá la capucha, los cordones, el bolsillo canguro, el puño elástico y la mano en paz derecha manteniendo líneas firmes y limpias.',
      tip: 'Los cordones finitos no necesitan presión fuerte para verse nítidos.',
      action: 'firme'
    },
    {
      title: 'Entintado de pollera y short denim',
      instruction:
        'Pasá en limpio las tablas de la pollera crema izquierda y las costuras, bolsillos y ruedos doblados del short celeste derecho.',
      tip: 'Dejá que las líneas de las tablas sigan una leve abertura radial desde la cintura.',
      action: 'firme'
    },
    {
      title: 'Entintado de piernas y cuatro calzados',
      instruction:
        'Entintá los bloques de las cuatro piernas, las líneas de las medias blancas, las zapatillas rosas con cordones y las plataformas crema con hebilla.',
      tip: 'Dejá un instante de secado en las suelas antes de pasar al borrado.',
      action: 'firme'
    },
    {
      title: 'Borrado completo de las guías',
      instruction:
        'Con la goma blanca eliminá todas las líneas celestes y los trazos de grafito sobrantes para dejar el dúo limpio y listo para el color.',
      tip: 'Sostené la hoja plana con la otra mano para no arrugar los contornos del centro.',
      action: 'goma'
    },
    {
      title: 'Piel clara, rubor y ojos brillantes',
      instruction:
        'Pintá la piel suave de ambos rostros, cuellos y manos con tonos durazno cálidos, sumá rubor en las mejillas y rellená los iris en marrón oscuro.',
      tip: 'Conservá los puntitos blancos intactos para que las miradas brillen al instante.',
      action: 'color'
    },
    {
      title: 'Cabello rubio miel y hebilla rosa',
      instruction:
        'Coloreá la melena izquierda en rubio miel pastel dejando bandas claras en la coronilla, profundizá las ondas internas y pintá la hebilla en rosa bebé.',
      tip: 'Usá trazos siguiendo la curva de cada onda para simular el brillo sedoso.',
      action: 'color'
    },
    {
      title: 'Cabello castaño y colita lavanda',
      instruction:
        'Aplicá castaño suave en la melena y la cola alta derecha dejando reflejos crema arriba, y dale tono lavanda delicado a la colita fruncida.',
      tip: 'Oscurecé apenas la zona debajo de la goma del pelo para dar sensación de volumen.',
      action: 'color'
    },
    {
      title: 'Cárdigan menta y pollera crema',
      instruction:
        'Pintá el cárdigan izquierdo en verde menta pastel con sombras bajo el brazo, dejá la remera y la pollera en crema tibio marcando la profundidad de cada tabla.',
      tip: 'Un sombreado apenas gris-arena dentro de cada pliegue hace que la pollera flote.',
      action: 'color'
    },
    {
      title: 'Buzo lavanda y short celeste',
      instruction:
        'Rellená el buzo derecho en lavanda suave reforzando pliegues del bolsillo y mangas, y coloreá el short denim en celeste claro con luces en los muslos.',
      tip: 'Un degradado sutil bajo la capucha separa enseguida el mentón de la tela.',
      action: 'color'
    },
    {
      title: 'Zapatillas, sombras 3D y piso',
      instruction:
        'Terminá pintando las zapatillas rosas, las plataformas crema, el biselado lateral de las piernas y la sombra gris suave horizontal debajo de los cuatro pies.',
      tip: 'Apoyar el color más firme cerca de las suelas termina de asentar a las dos amigas.',
      action: 'color'
    }
  ],
  strokes: []
};
