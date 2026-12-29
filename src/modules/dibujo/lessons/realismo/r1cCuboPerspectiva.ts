import type { DrawingLesson } from '../../types';

const REALISMO_MATERIALS = [
  'Lápiz HB',
  'Lápiz 2B',
  'Lápiz 4B–6B',
  'Difumino y goma moldeable'
];

const SLUG = 'cubo-perspectiva';

/** Lección R1c: Cubo en Perspectiva (30 micro-pasos a grafito) */
export const R1C_LESSON: DrawingLesson = {
  id: 'realismo-cubo-perspectiva',
  code: 'R1c',
  levelId: 'nivel-realismo-base',
  order: 3,
  title: 'Cubo en Perspectiva',
  subtitle: 'Perspectiva de dos puntos, tres caras con distinto valor tonal y sombra con tramado cruzado',
  emoji: '🧊',
  category: 'realismo-base',
  difficulty: 'Base',
  durationMinutes: 25,
  materials: REALISMO_MATERIALS,
  coverImage: `./images/dibujo/realismo/${SLUG}-paso-30.webp`,
  stepImages: Array.from({ length: 30 }, (_, i) => `./images/dibujo/realismo/${SLUG}-paso-${i + 1}.webp`),
  steps: [
    {
      title: 'Arista frontal y vértices guía',
      instruction:
        'Con lápiz celeste suave trazá el eje vertical central y marcá arriba y abajo los dos vértices de la arista más cercana a vos.',
      tip: 'Esa arista frontal es siempre la más alta y la protagonista de todo cubo en dos puntos.',
      action: 'suave'
    },
    {
      title: 'Líneas de fuga a izquierda y derecha',
      instruction:
        'Desde los dos puntos frontales sacá rayos suaves en diagonal hacia afuera a izquierda y derecha buscando dos puntos de fuga imaginarios.',
      tip: 'Fijate que las líneas de arriba y abajo converjan despacito: ese truquito crea la profundidad 3D.',
      action: 'suave'
    },
    {
      title: 'Aristas verticales laterales',
      instruction:
        'Bajá las dos líneas verticales paralelas a izquierda y derecha entre las líneas de fuga para encerrar las dos caras frontales del cubo.',
      tip: 'En perspectiva de dos puntos todas las aristas verticales se mantienen bien derechitas.',
      action: 'suave'
    },
    {
      title: 'Rombo de la cara superior',
      instruction:
        'Cerrá la cara de arriba trazando las dos aristas traseras hacia el vértice superior y completá las dos aristas inferiores visibles.',
      tip: 'Revisá que las diagonales superiores también apunten suavemente hacia sus mismos puntos de fuga.',
      action: 'suave'
    },
    {
      title: 'Diagonales internas y flecha de luz',
      instruction:
        'Trazá una cruz liviana dentro de la tapa superior para comprobar la simetría y dibujá arriba a la izquierda la flecha de dirección de la luz.',
      tip: 'Si la luz llega desde arriba a la izquierda, la tapa será la más clara y la cara derecha la más oscura.',
      action: 'suave'
    },
    {
      title: 'Huella de la sombra proyectada',
      instruction:
        'Desde la base del cubo proyectá en diagonal hacia la derecha el paralelogramo suave de la sombra sobre la mesa.',
      tip: '¡Bárbaro, Oli! Ya tenés tu cubo flotando perfecto en perspectiva listo para pasar al HB.',
      action: 'suave'
    },
    {
      title: 'Arista central más cercana en HB',
      instruction:
        'Con lápiz HB definí bien firme y derechita la arista vertical frontal que divide las dos caras laterales.',
      tip: 'Esta esquina se lleva todo el protagonismo porque está más cerca de tus ojos.',
      action: 'normal'
    },
    {
      title: 'Bordes inclinados de la cara izquierda',
      instruction:
        'Trazá arriba y abajo las dos aristas diagonales que salen de la esquina central hacia el costado izquierdo.',
      tip: 'Seguí las líneas de fuga celestes para que no te queden inclinadas de más.',
      action: 'normal'
    },
    {
      title: 'Aristas superiores e inferiores derechas',
      instruction:
        'Bocetá las dos líneas diagonales de la cara derecha convergiendo hacia la derecha con trazo liviano HB.',
      tip: 'Compará las pendientes de ambos lados para que el cubo se vea equilibrado.',
      action: 'normal'
    },
    {
      title: 'Arista vertical lateral izquierda',
      instruction:
        'Cerrá el borde exterior izquierdo del cubo bajando una vertical bien derecha desde arriba hasta la base.',
      tip: 'Chequeá que quede paralela al eje central celeste.',
      action: 'normal'
    },
    {
      title: 'Arista vertical lateral derecha',
      instruction:
        'Bajá el borde exterior derecho completando la forma cerrada de ambas caras verticales.',
      tip: '¡Ya empieza a sentirse sólido y tridimensional!',
      action: 'normal'
    },
    {
      title: 'Contorno delantero de la tapa superior',
      instruction:
        'Repasá en HB los dos lados delanteros del rombo de arriba asegurándote de que los vértices encajen limpios.',
      tip: 'Mantené las líneas suaves porque esta cara recibe la mayor cantidad de luz.',
      action: 'normal'
    },
    {
      title: 'Aristas traseras de la cara superior',
      instruction:
        'Uní los bordes lejanos izquierdo y derecho hacia el vértice superior trasero para cerrar completamente el cubo.',
      tip: 'Si el ángulo se ve natural y no torcido, tu perspectiva de dos puntos quedó impecable.',
      action: 'normal'
    },
    {
      title: 'Prolongaciones sutiles de fuga',
      instruction:
        'Sumá unos tramitos finísimos de prolongación en las esquinas exteriores como huella clásica de estudio en perspectiva.',
      tip: 'Esas marquitas suaves le dan un toque súper auténtico de cuaderno de arquitectura.',
      action: 'normal'
    },
    {
      title: 'Dirección base del sombreado izquierdo',
      instruction:
        'Marcá con trazos HB muy suaves la inclinación diagonal inicial sobre la cara izquierda en tono medio-claro.',
      tip: 'Todavía solo insinuás la dirección de la trama: dejá la superficie limpia y abierta.',
      action: 'normal'
    },
    {
      title: 'Dirección del tramado en la cara derecha',
      instruction:
        'Sugerí con líneas oblicuas livianas la cara derecha que va a llevar el tramado cruzado más denso.',
      tip: 'Respetá bien los bordes de cada plano sin invadir la cara superior.',
      action: 'normal'
    },
    {
      title: 'Contorno de la sombra proyectada en HB',
      instruction:
        'Delineá suavemente en HB el borde exterior de la sombra proyectada extendiéndose hacia la derecha sobre la superficie.',
      tip: 'Asegurate de que el ángulo acompañe el plano horizontal del piso.',
      action: 'normal'
    },
    {
      title: 'Revisión de vértices y luz frontal',
      instruction:
        'Comprobá la alineación de todas las aristas y dejá una mínima reserva blanca en el filo central donde rebota la luz entre ambas caras.',
      tip: '¡Genial! Ahora afirmamos los planos con el lápiz 2B.',
      action: 'normal'
    },
    {
      title: 'Arista central y canto luminoso en 2B',
      instruction:
        'Con lápiz 2B repasá nítidamente las caras alrededor de la arista vertical frontal conservando el hilito luminoso que la hace destacar.',
      tip: 'Contrastar plano oscuro contra filo claro hace que la esquina parezca tallada.',
      action: 'firme'
    },
    {
      title: 'Definición de la cara izquierda',
      instruction:
        'Afirmá las aristas y bloqueá un gris claro uniforme con tramado cruzado abierto sobre la cara frontal izquierda.',
      tip: 'Mantené las diagonales paralelas y relajadas para lograr un tejido limpio.',
      action: 'firme'
    },
    {
      title: 'Bloqueo firme de la cara derecha',
      instruction:
        'Repasá los bordes derechos en 2B y cubrí toda la cara derecha con un primer valor medio bien distinto al de la cara izquierda.',
      tip: 'Separar claramente tres valores distintos (tapa clara, izquierda media, derecha oscura) es la clave del cubo.',
      action: 'firme'
    },
    {
      title: 'Borde limpio de la cara superior',
      instruction:
        'Afirmá suavemente el rombo superior sin oscurecerlo, cuidando que siga siendo el plano más luminoso del cubo.',
      tip: 'Apenas una sombra de borde sutil le da textura de papel real.',
      action: 'firme'
    },
    {
      title: 'Forma base de la sombra en mesa',
      instruction:
        'Marcá en 2B el triángulo-paralelogramo de la sombra proyectada pegada al vértice inferior y al costado derecho.',
      tip: 'Dejá el contorno exterior suelto para que se funda suave con la mesa.',
      action: 'firme'
    },
    {
      title: 'Limpieza de guías celestes',
      instruction:
        'Levantá suavemente las guías celestes con la goma moldeable para que solo queden tus trazos de perspectiva y el bloqueo en 2B.',
      tip: 'Dejá limpitos los bordes exteriores así la hoja respira con elegancia.',
      action: 'goma'
    },
    {
      title: 'Primer tejido de tramado en ambos lados',
      instruction:
        'Sumá una nueva dirección de trazos diagonales finos en 2B sobre la cara derecha y muy suave sobre la cara izquierda.',
      tip: 'Cruzar líneas en ángulo abierto crea un tramado clásico súper agradable a la vista.',
      action: 'color'
    },
    {
      title: 'Oscurecimiento de la cara derecha y sombra',
      instruction:
        'Con más densidad de tramado empezá a profundizar la cara derecha, especialmente cerca de la arista central y abajo junto a la mesa.',
      tip: 'El mayor contraste justo junto a la esquina frontal atrae inmediatamente la mirada.',
      action: 'color'
    },
    {
      title: 'Textura cruzada 4B con ritmo',
      instruction:
        'Usá lápiz 4B afilado para sumar otra capa de trama cruzada pareja en la cara derecha y reforzar la sombra proyectada al costado.',
      tip: 'Levantá un poquito la punta al llegar a la parte trasera derecha para un degradado natural.',
      action: 'color'
    },
    {
      title: 'Acentos profundos 6B en la base',
      instruction:
        'Aplicá lápiz 6B en la línea de contacto de la arista frontal derecha con el piso y en el rincón más oscuro de la sombra proyectada.',
      tip: 'Fijate cómo esa línea profunda clava el cubo sobre la mesa.',
      action: 'color'
    },
    {
      title: 'Equilibrio final de los tres valores',
      instruction:
        'Compará los tres planos: suavizá la tapa casi blanca con difumino, equilibrá la trama suave izquierda y emparejá la riqueza oscura derecha.',
      tip: 'Si se te pasó alguna rayita fuera de la cara, limpiala con la esquina de la goma.',
      action: 'color'
    },
    {
      title: 'Filo de luz y líneas de fuga finales',
      instruction:
        'Rescatá con goma moldeable el destello angosto de la arista frontal y conservá tenues las rayitas de fuga hacia los lados. ¡Tu cubo en perspectiva se ve escultural!',
      tip: '¡Genial, Oli! Dominar el cubo te abre la puerta para dibujar casas, muebles y manos.',
      action: 'color'
    }
  ],
  strokes: []
};
