import type { DrawingLesson } from '../../types';

const ANIME_MATERIALS = [
  'Lápiz celeste o HB suave',
  'Lápiz 2B y goma blanca',
  'Microfibra o marcador negro fino',
  'Lápices o marcadores de colores'
];

const SLUG = 'perfil-lateral-dulce';

/** Lección A1e: Perfil Lateral Dulce (promovida desde A1-1 · 30 micro-pasos) */
export const A1E_LESSON: DrawingLesson = {
  id: 'anime-perfil-lateral-dulce',
  code: 'A1e',
  levelId: 'nivel-anime-caras',
  order: 30,
  title: 'Perfil Lateral Dulce',
  subtitle: 'Perfil anime mirando a la derecha con cabello menta suave y florcita',
  emoji: '🌼',
  category: 'anime-caras',
  difficulty: 'Base',
  durationMinutes: 18,
  materials: ANIME_MATERIALS,
  coverImage: `./images/dibujo/anime/${SLUG}-paso-30.webp`,
  stepImages: Array.from({ length: 30 }, (_, i) => `./images/dibujo/anime/${SLUG}-paso-${i + 1}.webp`),
  steps: [
    // --- FASE 1: Guías suaves (1..6) ---
    {
      title: 'Círculo base del cráneo',
      instruction:
        'Con lápiz celeste suave trazá un círculo apenas ovalado en el centro-alto de la hoja para ubicar el volumen del cráneo.',
      tip: 'No aprietes la mano: este círculo va a sostener tanto el perfil de la cara como toda la melena bob.',
      action: 'suave'
    },
    {
      title: 'Ejes del perfil y línea de ojos',
      instruction:
        'Sumá un eje vertical al costado de la cabeza, una curva suave adelante para el frente y dos líneas horizontales para marcar ceja y ojos.',
      tip: 'En un perfil anime la línea vertical del centro te indica dónde nace la oreja y el frente ordena nariz y mentón.',
      action: 'suave'
    },
    {
      title: 'Óvalo de la oreja y cuña del ojo',
      instruction:
        'Apoyá un óvalo vertical para la oreja sobre el eje central y dibujá adelante una cuña triangular con el óvalo del iris de perfil.',
      tip: 'Fijate que el ojo visto de costado se achica hacia adelante y toma una forma triangular súper expresiva.',
      action: 'suave'
    },
    {
      title: 'Guía de nariz, mentón y mandíbula',
      instruction:
        'Proyectá desde la frente una curva que baja hacia la nariz respingada, entra suave a los labios, baja al mentón y vuelve hasta la oreja.',
      tip: 'Agregá dos rayitas horizontales cortas para fijar la base de la nariz y la altura de la sonrisa.',
      action: 'suave'
    },
    {
      title: 'Volumen del corte bob y hebilla',
      instruction:
        'Envolvé el cráneo con un arco más amplio para el cabello, trazá el bajo del corte, un circulito para la flor y un óvalo suave para el rubor.',
      tip: 'Dejá bastante aire entre el cráneo y el arco exterior: ese espacio es lo que le da soltura y volumen al pelo.',
      action: 'suave'
    },
    {
      title: 'Cuello, solapas y hombros',
      instruction:
        'Bajá el cilindro inclinado del cuello, dibujá la curva del cuello redondeado de la camisa y prolongá hombro y pecho hacia el borde inferior.',
      tip: 'El cuello anime se inclina levemente hacia adelante para acompañar con naturalidad la postura de la cabeza.',
      action: 'suave'
    },

    // --- FASE 2: Boceto a lápiz normal (7..16) ---
    {
      title: 'Silueta del perfil',
      instruction:
        'Con lápiz 2B suave definí la frente, el puente cóncavo, la nariz respingada, el labio, el mentón dulce y la curva limpia de la mandíbula.',
      tip: 'Buscá un trazo continuo y liviano: la puntita de la nariz chiquita es la clave de este perfil tierno.',
      action: 'normal'
    },
    {
      title: 'Oreja y pliegues internos',
      instruction:
        'Delineá el contorno redondeado de la oreja sobre el óvalo guía y agregá con líneas cortas el pliegue superior y el lóbulo.',
      tip: 'No recargues de rayas el interior: dos curvas simples bien colocadas ya le dan volumen real.',
      action: 'normal'
    },
    {
      title: 'Contorno del ojo y pestañas',
      instruction:
        'Trazá la pestaña superior gruesa con su colita hacia atrás, el pliegue del párpado, los puntitos inferiores y la pestaña lejana que asoma en el borde.',
      tip: 'Ese pequeño pelito del otro ojo asomando por el puente de la nariz le suma mucha profundidad al perfil.',
      action: 'normal'
    },
    {
      title: 'Iris, pupila y brillo',
      instruction:
        'Dibujá el iris como un óvalo angosto pegado al borde derecho del ojo, ubicá la pupila en el medio y reservá un circulito arriba para la luz.',
      tip: 'Mantené el óvalo bien fino y vertical: así parece que el ojo está realmente curvado sobre la cara.',
      action: 'normal'
    },
    {
      title: 'Ceja, sonrisa y rayitas de rubor',
      instruction:
        'Agregá la ceja fina siguiendo el arco de la frente, la comisura delicada de la sonrisa y cuatro rayitas diagonales muy suaves en la mejilla.',
      tip: 'Hacé las rayitas del rubor cortitas y parejas para que acompañen la curva del pómulo sin pesar.',
      action: 'normal'
    },
    {
      title: 'Mechones del flequillo',
      instruction:
        'Armá los mechones delanteros cayendo desde la parte alta sobre la frente con puntas curvas que rozan la ceja y el costado del rostro.',
      tip: 'Variá un poco el ancho de cada mechón para que el flequillo se vea fresco y natural.',
      action: 'normal'
    },
    {
      title: 'Mechón lateral delante de la oreja',
      instruction:
        'Trazá el mechón largo que nace cerca de la coronilla, baja pegado delante de la oreja y se afina en una punta curva junto a la mejilla.',
      tip: 'Este mechón enmarca el rostro y conecta de forma suave el cabello con la mandíbula y el cuello.',
      action: 'normal'
    },
    {
      title: 'Hebilla con florcita margarita',
      instruction:
        'Sobre el mechón arriba de la oreja dibujá el centro redondo de la flor, sus ocho pétalos parejos y la traba fina inclinada hacia atrás.',
      tip: 'Apoyá la margarita siguiendo la curva del pelo para que parezca realmente prendida en la cabeza.',
      action: 'normal'
    },
    {
      title: 'Melena bob trasera y puntas',
      instruction:
        'Cerrá la cúpula de la cabeza, dejá caer la melena con una leve onda hacia adentro y terminá con puntas sueltas en la nuca y bajo el mentón.',
      tip: 'Agregá algunas líneas internas largas siguiendo el movimiento para sugerir los distintos mechones.',
      action: 'normal'
    },
    {
      title: 'Cuello, solapa redondeada y camisa',
      instruction:
        'Completá el contorno del cuello, las dos solapas redondeadas tipo Peter Pan, el hombro curvo y los pliegues suaves de la manga y el pecho.',
      tip: 'Dejá que las líneas de la camisa caigan relajadas fuera del encuadre para completar la escena.',
      action: 'normal'
    },

    // --- FASE 3: Entintado firme (17..23) ---
    {
      title: 'Tinta en ojo, iris y pestañas',
      instruction:
        'Repasá con microfibra firme la pestaña superior, las pestañitas finas, el contorno del iris, la pupila y la pestaña del ojo lejano.',
      tip: 'Engrosá apenas la curva superior del ojo y dejá el resto finito para lograr una mirada limpia y brillante.',
      action: 'firme'
    },
    {
      title: 'Tinta en ceja, sonrisa y rubor',
      instruction:
        'Definí en negro seguro la ceja arqueada y la sonrisa cortita, manteniendo muy livianas las cuatro rayitas del rubor en la mejilla.',
      tip: 'Levantá un poquito la punta al final de la sonrisa para que la expresión quede súper dulce.',
      action: 'firme'
    },
    {
      title: 'Tinta en perfil y oreja',
      instruction:
        'Entintá de un solo tirón la línea de frente, nariz, labios y mentón, y cerrá después el contorno y los pliegues internos de la oreja.',
      tip: 'Mové la muñeca y no solo los dedos para que la curva del mentón salga pareja y sin temblores.',
      action: 'firme'
    },
    {
      title: 'Tinta en florcita y traba',
      instruction:
        'Delineá con mucha precisión cada pétalo de la margarita, su circulito central y los dos bordes rectos de la hebilla metálica.',
      tip: 'Tomate un segundo extra en los pétalos chiquitos: son el detalle protagonista del peinado.',
      action: 'firme'
    },
    {
      title: 'Tinta en flequillo y mechón lateral',
      instruction:
        'Pasá a tinta limpia los mechones frontales sobre la frente y el largo mechón lateral que abraza la mejilla y el borde de la oreja.',
      tip: 'Afiná la presión al llegar a cada punta para que los extremos terminen livianos y afilados.',
      action: 'firme'
    },
    {
      title: 'Tinta en melena bob trasera',
      instruction:
        'Repasá la línea superior de la cabeza, el barrido posterior del corte bob, sus mechones internos y las puntitas asomando bajo la nuca.',
      tip: 'Dejá que las rayas internas nazcan suaves y no crucen de punta a punta para conservar la frescura del pelo.',
      action: 'firme'
    },
    {
      title: 'Tinta en cuello, solapas y camisa',
      instruction:
        'Terminá el entintado pasando en negro el cuello, las solapas redondeadas, el hombro y las costuras suaves de la manga y el frente.',
      tip: 'Verificá que no quede ningún tramo sin definir antes de pasar la goma de borrar.',
      action: 'firme'
    },

    // --- FASE 4: Limpieza (24) ---
    {
      title: 'Limpieza de líneas guía',
      instruction:
        'Cuando la tinta esté bien seca, borrá suavemente todo el celeste y el grafito de base hasta dejar el dibujo limpio sobre el papel crema.',
      tip: 'Sostené firme la hoja con la otra mano y borrá en una sola dirección para no doblar el papel.',
      action: 'goma'
    },

    // --- FASE 5: Color progresivo (25..30) ---
    {
      title: 'Piel, oreja, cuello y rubor',
      instruction:
        'Aplicá el tono durazno suave en rostro, frente, oreja y cuello, agregando sombra cálida bajo el mentón y un rubor rosado difuminado en la mejilla.',
      tip: 'Dejá sin pintar la parte blanca del ojo para que la mirada resalte al instante sobre la piel tibia.',
      action: 'color'
    },
    {
      title: 'Iris verde azulado y brillo',
      instruction:
        'Coloreá el iris en degradé verde menta hacia verde oscuro arriba, reforzá la pupila y dejá intactos el brillo circular y la esclerótica blanca.',
      tip: 'Aclarar el borde inferior del iris crea ese efecto cristalino típico de los ojos anime.',
      action: 'color'
    },
    {
      title: 'Base plana del cabello menta',
      instruction:
        'Cubrí parejo toda la melena bob, el flequillo y el mechón lateral con un tono verde menta pastel uniforme, rodeando con cuidado la florcita y la cara.',
      tip: 'Si trabajás con lápices, pintá suave siguiendo el sentido de cada mechón para evitar marcas cruzadas.',
      action: 'color'
    },
    {
      title: 'Luces y sombras del cabello',
      instruction:
        'Sumá sombras salvia entre los mechones, bajo las puntas y detrás de la oreja, y rescatá reflejos luminosos en la coronilla y el flequillo.',
      tip: 'Dejar bandas blancas en zigzag sobre la curva alta de la cabeza hace brillar el cabello al instante.',
      action: 'color'
    },
    {
      title: 'Florcita, hebilla y solapa',
      instruction:
        'Pintá el centro amarillo tibio de la margarita, conservá sus pétalos blancos, dale tono suave a la traba y sombreá apenas el cuello redondeado.',
      tip: 'El contraste chiquito del amarillo junto al menta pastel ilumina toda la zona de la oreja.',
      action: 'color'
    },
    {
      title: 'Sombreado final y camisa completa',
      instruction:
        'Completá el color crema de la camisa y la manga, agregá sombras beige suaves en los pliegues y revisá que todo el conjunto quede armónico.',
      tip: '¡Listo tu Perfil Lateral Dulce! Podés probar cambiar el color del pelo o la florcita en tu próxima práctica.',
      action: 'color'
    }
  ],
  strokes: []
};
