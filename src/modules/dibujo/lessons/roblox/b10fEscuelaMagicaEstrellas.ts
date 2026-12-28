import type { DrawingLesson } from '../../types';

const ROBLOX_SCENE_MATERIALS = [
  'Lápiz celeste o HB suave',
  'Lápiz 2B y goma blanca',
  'Microfibra o marcador negro fino',
  'Lápices o marcadores de colores'
];

const SLUG = 'escena-escuela-magica-estrellas';

/** Lección B10f: Escuela Mágica de Estrellas (30 micro-pasos) */
export const B10F_LESSON: DrawingLesson = {
  id: 'roblox-escena-escuela-magica-estrellas',
  code: 'B10f',
  levelId: 'nivel-roblox-escenas',
  order: 95,
  title: 'Escuela Mágica de Estrellas',
  subtitle: 'Castillo flotante pastel con torres puntiagudas, lunas y estrellas doradas, patio empedrado y aprendiz',
  emoji: '🏰',
  category: 'roblox-escenas',
  difficulty: 'Avanzado',
  durationMinutes: 30,
  materials: ROBLOX_SCENE_MATERIALS,
  coverImage: `./images/dibujo/roblox/${SLUG}-paso-30.webp`,
  stepImages: Array.from({ length: 30 }, (_, i) => `./images/dibujo/roblox/${SLUG}-paso-${i + 1}.webp`),
  steps: [
    {
      title: 'Isla flotante en forma de diamante',
      instruction:
        'Con lápiz celeste suave dibujá el rombo base donde se apoya el castillo y bajá líneas anguladas hacia el vértice inferior para marcar la roca flotante.',
      tip: 'Dejar un buen aire arriba reserva espacio cómodo para las agujas más altas y la media luna.',
      action: 'suave'
    },
    {
      title: 'Cuerpo central del castillo y portón',
      instruction:
        'Ubicá el bloque principal con sus muros laterales simétricos, trazá el arco redondeado de la entrada central y agregá la escalera corta hacia el patio.',
      tip: 'Respetá la simetría entre los dos costados para que la escuela se vea imponente y ordenada.',
      action: 'suave'
    },
    {
      title: 'Agujas cónicas principales y torres laterales',
      instruction:
        'Levantá dos triángulos altos bien esbeltos para los tejados centrales más altos y dos conos medianos en las torres extremas izquierda y derecha.',
      tip: 'Alineá la punta exacta de cada cono con el centro vertical de su torre.',
      action: 'suave'
    },
    {
      title: 'Torres intermedias y reloj sin números',
      instruction:
        'Bajá los cilindros del frente que sostienen los torreones medios y marcá en el hastial del acceso el círculo chiquito del reloj mágico sin cifras.',
      tip: 'Alternar torres altas atrás y torres más bajitas adelante le da profundidad real al castillo.',
      action: 'suave'
    },
    {
      title: 'Árboles cúbicos y farolito frontal',
      instruction:
        'A cada costado del castillo planteá un bloque esponjoso estilo Roblox para los árboles verdes y un palito vertical al frente para la farola de estrella.',
      tip: 'Los árboles chiquitos en los extremos equilibran el peso de todas las agujas altas.',
      action: 'suave'
    },
    {
      title: 'Aprendiz mágica con sombrero y varita',
      instruction:
        'En el patio delante de la escalera dibujá un círculo para la cabeza, el triángulo inclinado del sombrero de brujita y el cuerpo pequeño del avatar.',
      tip: 'Colocarla un poquito hacia la derecha despeja la vista de la escalera y la puerta.',
      action: 'suave'
    },
    {
      title: 'Agujas lavanda con estrellas y media luna',
      instruction:
        'Con grafito definí las tejas suaves de todos los tejados puntiagudos, coronando las puntas con estrellas de cinco puntas, una media luna y dos banderines.',
      tip: 'Dejá algunas estrellitas apoyadas sobre las caras de los conos para sumar magia.',
      action: 'normal'
    },
    {
      title: 'Puerta doble, balcón, reloj y escalones',
      instruction:
        'Bocetá las dos hojas arqueadas de madera con tachas, los faroles colgantes, el ventanal con estrella, el relojito con agujas simples y la escalinata de piedra.',
      tip: 'Usá trazos cortitos y parejos en cada escalón siguiendo el ángulo del rombo.',
      action: 'normal'
    },
    {
      title: 'Torres izquierdas y ventanas luminosas',
      instruction:
        'Armá las almenas superiores, los ladrillitos suaves de la piedra crema y las ventanas en arco de toda la mitad izquierda del castillo.',
      tip: 'Variar el ancho de algunos ladrillos evita que los muros se vean rígidos como una grilla.',
      action: 'normal'
    },
    {
      title: 'Torres derechas y galerías de arcos',
      instruction:
        'Completá las murallas y torreones del costado derecho con almenas alineadas, ventanales ojivales y el techito inclinado lateral.',
      tip: 'Asegurate de que las alturas de las almenas repitan el ritmo del lado izquierdo.',
      action: 'normal'
    },
    {
      title: 'Árboles bloque y arbustos mágicos',
      instruction:
        'Definí los cubos suaves superpuestos de cada árbol verde, los troncos cortos y los arbustos redondos menta y lavanda pegados a las bases de las torres.',
      tip: 'Mezclar follaje cuadrado con arbustos redonditos mantiene el encanto Roblox.',
      action: 'normal'
    },
    {
      title: 'Detalles de la aprendiz mágica',
      instruction:
        'Terminá su sombrero puntiagudo, la melena larga, la carita dulce, el vestido pastel y la varita estrellada sostenida en su mano izquierda.',
      tip: 'Incliná la estrella de la varita apenas hacia afuera para que se lea clarísima.',
      action: 'normal'
    },
    {
      title: 'Patio de losas, canteros y faroles',
      instruction:
        'Dibujá el camino de piedras irregulares en el suelo, el murito bajo a la derecha, los maceteros con tulipanes y los dos faroles con punta de estrella.',
      tip: 'Dejá espacios de césped alrededor de los bordes para enmarcar el camino empedrado.',
      action: 'normal'
    },
    {
      title: 'Roca flotante inferior y raíces finas',
      instruction:
        'Cerrá la panza de la isla con facetas marcadas de tierra y piedra, pastos asomando arriba y pequeñas raíces y cubitos desprendidos flotando abajo.',
      tip: 'Esos diminutos bloques suspendidos hacen un guiño perfecto al mundo fantástico.',
      action: 'normal'
    },
    {
      title: 'Techos medios y destellos en el aire',
      instruction:
        'Sumá las líneas de tejas del tejado principal y repartí estrellitas de cuatro puntas alrededor de las agujas para envolver la escuela en brillo suave.',
      tip: 'Alterná destellos finos cerca de las torres con puntitos aislados en los costados.',
      action: 'normal'
    },
    {
      title: 'Últimos ajustes de magia y piedra',
      instruction:
        'Repasá las florecitas del césped, las grietas suaves en las caras sombreadas de la roca y el equilibrio general de las dos banderas al viento.',
      tip: 'Una revisión calma en lápiz te ahorra correcciones cuando entres con tinta.',
      action: 'normal'
    },
    {
      title: 'Entintado de cúpulas, banderas y lunas',
      instruction:
        'Con microfibra negra repasá en limpio cada tejado cónico, las banderitas onduladas, las estrellas de las cimas y la silueta de la media luna.',
      tip: 'Usá trazo bien finito en las estrellas chiquitas para que no se cierren las puntas.',
      action: 'firme'
    },
    {
      title: 'Entintado del acceso principal y reloj',
      instruction:
        'Pasá en limpio la doble puerta arqueada, los dos farolitos laterales, el ventanal con estrella, el reloj sin números y los peldaños de la entrada.',
      tip: 'Dejá los marcos firmes y apenas más delgaditas las agujas del reloj.',
      action: 'firme'
    },
    {
      title: 'Entintado de murallas y torres izquierdas',
      instruction:
        'Definí los contornos de las torres y almenas de la izquierda, sus ventanas en arco y algunas líneas breves de piedra para sugerir textura.',
      tip: 'No hace falta entintar cada ladrillo: tres o cuatro marcas sueltas bastan.',
      action: 'firme'
    },
    {
      title: 'Entintado del ala derecha del castillo',
      instruction:
        'Repasá las almenas, cornisas, torrecitas y ventanas derechas frenando la línea justo detrás del sombrero de la aprendiz mágica.',
      tip: 'Mantené las verticales bien derechas para que el castillo se vea sólido.',
      action: 'firme'
    },
    {
      title: 'Entintado de árboles y brujita pastel',
      instruction:
        'Entintá ambos árboles cúbicos, los arbustos de la base y la figura entera del avatar con su varita mágica de estrella.',
      tip: 'Concentrate en las pestañas diminutas y la sonrisa para darle vida al personaje.',
      action: 'firme'
    },
    {
      title: 'Entintado del patio, farolas y flores',
      instruction:
        'Pasá en limpio las piedras del camino, el murito bajo, los maceteros con tulipanes y los farolitos estrellados del frente.',
      tip: 'Aligerá la tinta en el empedrado para no competir con la arquitectura del fondo.',
      action: 'firme'
    },
    {
      title: 'Entintado de la roca y bloques flotantes',
      instruction:
        'Cerrá la tinta repasando el borde de pasto, las aristas angulosas de la roca flotante, las raíces y los dos cubitos sueltos debajo.',
      tip: 'Las estrellitas brillantes del aire quedan mejor apenas sugeridas o sin borde negro.',
      action: 'firme'
    },
    {
      title: 'Limpieza con goma de guías celestes',
      instruction:
        'Con la goma blanca eliminá todas las líneas celestes de construcción y el grafito excedente hasta que el castillo quede súper prolijo.',
      tip: 'Limpiá con cuidado entre las torres altas donde hay líneas muy juntas.',
      action: 'goma'
    },
    {
      title: 'Tejados lavanda y astros dorados',
      instruction:
        'Pintá los conos en lavanda y bígaro pastel más oscuros a la derecha, las banderas en lila y rosa claro y las estrellas y lunas en amarillo dorado.',
      tip: 'Dejar un rayito de papel crema en el lado izquierdo de cada cono simula volumen redondo.',
      action: 'color'
    },
    {
      title: 'Murallas crema y ventanas encendidas',
      instruction:
        'Coloreá las torres laterales en piedra crema cálida con sombra suave grisácea e iluminá los vidrios de las ventanas en amarillo manteca tibio.',
      tip: 'Ese amarillo suave en las ventanas enciende al instante el ambiente mágico.',
      action: 'color'
    },
    {
      title: 'Portón miel, reloj y escalinata',
      instruction:
        'Rellená la puerta doble en madera cálida, el vitral superior en celeste y amarillo, pintá la escalera en arena clara y sombreá con delicadeza bajo el balcón.',
      tip: 'Apretá un poquitito más en la base de la puerta para anclar la entrada.',
      action: 'color'
    },
    {
      title: 'Árboles menta y vestido de la aprendiz',
      instruction:
        'Pintá los árboles en verde pastel, los arbustos alternando menta y lila, y vestí a la aprendiz en lavanda claro con pelo blanco sombreado y varita dorada.',
      tip: 'Un resplandor amarillo mínimo alrededor de la varita realza el toque encantado.',
      action: 'color'
    },
    {
      title: 'Patio beige y faroles brillantes',
      instruction:
        'Dale arena y gris suave a las losas del camino, verde pastel al pasto, colores vivos suaves a los tulipanes y halo dorado tenue alrededor de las farolas.',
      tip: 'Dejá el contorno del halo bien difuminado para que parezca luz real.',
      action: 'color'
    },
    {
      title: 'Roca flotante y destellos finales',
      instruction:
        'Completá la base de tierra y piedra en marrón cacao y gris cálido, pintá los cubitos flotantes y repasá suave los brillos pastel del aire.',
      tip: 'Oscurecer el vértice inferior de la isla hace que el castillo flote majestuoso.',
      action: 'color'
    }
  ],
  strokes: []
};
