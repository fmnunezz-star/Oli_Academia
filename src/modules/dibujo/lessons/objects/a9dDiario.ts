import type { DrawingLesson } from '../../types';

const ANIME_MATERIALS = [
  'Lápiz celeste o HB suave',
  'Lápiz 2B y goma blanca',
  'Microfibra o marcador negro fino',
  'Lápices o marcadores de colores'
];

function animeSteps(slug: string): { coverImage: string; stepImages: string[] } {
  const base = `./images/dibujo/anime/${slug}`;
  return {
    coverImage: `${base}-paso-30.webp`,
    stepImages: Array.from({ length: 30 }, (_, i) => `${base}-paso-${i + 1}.webp`)
  };
}

/** Sección 9: Accesorios y Objetos Cute — Lección A9d (30 micro-pasos) */
export const A9D_LESSON: DrawingLesson = {
  id: 'anime-diario-secreto-candado',
  code: 'A9d',
  levelId: 'nivel-anime-objetos',
  order: 63,
  title: 'Diario Secreto con Candado',
  subtitle: 'Cuaderno lila encantado con ornamentos dorados de lunas y estrellas, candado corazón y llavecita',
  emoji: '📔',
  category: 'anime-objetos',
  difficulty: 'Intermedio',
  durationMinutes: 20,
  materials: ANIME_MATERIALS,
  ...animeSteps('diario-secreto-candado'),
  steps: [
    {
      title: 'Plano inclinado de la tapa frontal',
      instruction:
        'Con lápiz celeste suave dibujá un rectángulo inclinado en perspectiva (un paralelogramo) que marca toda la tapa delantera del diario.',
      tip: 'Mantené paralelos los lados opuestos para que el libro no se deforme.',
      action: 'suave'
    },
    {
      title: 'Grosor del lomo y bloques de hojas',
      instruction:
        'Desde los bordes izquierdo, inferior y derecho bajá líneas paralelas cortas para crear el espesor tridimensional del diario y sus páginas.',
      tip: 'Usar el mismo ángulo hacia abajo en todas las esquinas da una perspectiva impecable.',
      action: 'suave'
    },
    {
      title: 'Guía del broche y cinta señaladora',
      instruction:
        'Trazá la banda curva que envuelve el borde derecho para el broche y un rectángulo finito asomando desde las páginas abajo a la izquierda.',
      tip: 'Ese pequeño señalador rompe la rectitud del borde y le da mucha vida al libro.',
      action: 'suave'
    },
    {
      title: 'Óvalo y corazón del candado',
      instruction:
        'Sobre el frente del broche dibujá un circulito para la chapa metálica y un pequeño corazón inclinado colgando debajo para el candado.',
      tip: 'Asegurate de que el candado siga la misma inclinación diagonal que la tapa.',
      action: 'suave'
    },
    {
      title: 'Guías de ornamentos en las esquinas',
      instruction:
        'Marcá cuatro pequeños triángulos suaves en las esquinas de la tapa para ubicar las filigranas de lunas y estrellas.',
      tip: 'Encajar los adornos en triángulos ayuda a que las cuatro esquinas queden balanceadas.',
      action: 'suave'
    },
    {
      title: 'Llavecita y sombra ovalada',
      instruction:
        'Completá las guías celestes con el palo inclinado y el círculo superior de la llave en la esquina inferior derecha, más el óvalo amplio de apoyo.',
      tip: '¡Súper claro! Ya tenés la perspectiva 3D perfecta para empezar a bocetar.',
      action: 'suave'
    },
    {
      title: 'Tapa frontal con esquinas redondeadas',
      instruction:
        'Con lápiz grafito delineá la tapa principal redondeando las esquinas, marcando la ranura larga de la bisagra paralela al lomo izquierdo.',
      tip: 'Esas dos líneas finitas pegadas al lomo hacen que la encuadernación parezca real.',
      action: 'normal'
    },
    {
      title: 'Lomo redondeado y dos nervios',
      instruction:
        'Trazá la curva acolchada del lomo a la izquierda y dibujá las dos bandas en relieve que lo abrazan cerca de arriba y de abajo.',
      tip: 'Curvá apenas las bandas para acompañar el cilindro del lomo.',
      action: 'normal'
    },
    {
      title: 'Bloque de páginas y contratapa',
      instruction:
        'Dibujá el grosor de las hojas abajo y a la derecha con rayitas finas suaves, curvas onduladas y el borde saliente de la tapa de atrás.',
      tip: 'No hace falta dibujar hoja por hoja: unas poquitas líneas largas bastan para sugerir volumen.',
      action: 'normal'
    },
    {
      title: 'Cinta señaladora con corte en "V"',
      instruction:
        'Saliendo de las páginas de abajo a la izquierda bocetá la cinta plana doblada suavemente y terminada en dos puntas en "V".',
      tip: 'Hacé las curvas un poquito blanditas para que se note que es tela sedosa.',
      action: 'normal'
    },
    {
      title: 'Correa lateral con pespuntes',
      instruction:
        'Dibujá la correa gruesa que abraza las páginas derechas y se engancha al frente, sumando las rayitas cortas de costura por todo su borde.',
      tip: 'Los pespuntes chiquitos le dan el toque clásico de diario secreto de cuero.',
      action: 'normal'
    },
    {
      title: 'Candado de corazón con cerradura',
      instruction:
        'En el extremo de la correa bocetá la placa dorada redondeada, el arco grueso metálico enlazado y el candado de corazón con su ojo de cerradura.',
      tip: 'Dejá el corazón un poco más ancho arriba para que se vea tierno y gordito.',
      action: 'normal'
    },
    {
      title: 'Ornamentos superiores de la tapa',
      instruction:
        'Sobre las dos esquinas de arriba dibujá los rulos delicados con estrellitas de cinco puntas, destellos chiquitos y la medialuna de la esquina izquierda.',
      tip: 'Mantené las curvas finas y aireadas para que parezcan grabadas en oro.',
      action: 'normal'
    },
    {
      title: 'Ornamentos inferiores de la tapa',
      instruction:
        'Completá las otras dos esquinas de la tapa con rulos simétricos, la medialuna abajo a la derecha y algunas chispitas cerca del candado.',
      tip: 'Dejá el centro de la portada bien despejado para que luzca el degradado pastel.',
      action: 'normal'
    },
    {
      title: 'Llavecita dorada en el frente',
      instruction:
        'A la derecha sobre el piso dibujá la llave en ángulo: la cabeza con forma de corazón calado, el tallo recto y los dientitos cuadrados al final.',
      tip: 'Asegurate de que la llave tenga el tamaño justo como para encajar en la cerradura del candado.',
      action: 'normal'
    },
    {
      title: 'Ajuste de perspectiva y sombra',
      instruction:
        'Revisá que los bordes de las páginas, el lomo y la llave se apoyen con coherencia dentro del óvalo de sombra.',
      tip: '¡Parece un diario mágico lleno de secretos! Listo para pasar a tinta negra.',
      action: 'normal'
    },
    {
      title: 'Tinta en tapa y lomo curvo',
      instruction:
        'Con microfibra negra firme repasá el contorno de la tapa frontal, el lomo redondeado con sus nervios y la ranura de la bisagra.',
      tip: 'Usá un trazo seguro en las diagonales largas para que el libro se vea bien estructurado.',
      action: 'firme'
    },
    {
      title: 'Tinta en páginas y contratapa',
      instruction:
        'Entintá el borde saliente de la tapa inferior, los bordes de las hojas y las líneas suaves que marcan el papel apilado.',
      tip: 'Dejá las rayitas internas de las hojas mucho más delgadas que el borde de la tapa.',
      action: 'firme'
    },
    {
      title: 'Tinta en señalador y correa',
      instruction:
        'Pasá a negro firme la cinta señaladora asomando abajo y la correa que abraza el diario con sus puntaditas de costura.',
      tip: 'Punteá con cuidado cada costurita para que todas tengan un largo parecido.',
      action: 'firme'
    },
    {
      title: 'Tinta en candado de corazón',
      instruction:
        'Repasá la placa metálica, el aro enlazado, el contorno gordito del candado en corazón y el pequeño ojo de la cerradura.',
      tip: 'Engrosá apenas la parte inferior derecha del corazón para insinuar su espesor.',
      action: 'firme'
    },
    {
      title: 'Tinta en ornamentos superiores',
      instruction:
        'Entintá con pulso bien liviano las filigranas, estrellitas y la medialuna grabadas en las dos esquinas altas.',
      tip: 'Apoyá el meñique sobre la hoja para tener precisión total en los rulos chiquitos.',
      action: 'firme'
    },
    {
      title: 'Tinta en ornamentos inferiores',
      instruction:
        'Repasá los grabados de las dos esquinas bajas y las chispitas alrededor del candado respetando el trazo fino.',
      tip: 'Cuidá que ninguna línea de adorno corte el contorno de la tapa.',
      action: 'firme'
    },
    {
      title: 'Tinta en la llavecita mágica',
      instruction:
        'Terminá el entintado pasando la cabeza calada en corazón, el cuerpo recto y los dientitos recortados de la llave.',
      tip: 'Dejá limpio el hueco central del corazón para que después resalte la sombra.',
      action: 'firme'
    },
    {
      title: 'Goma limpia sobre toda la hoja',
      instruction:
        'Esperá a que la microfibra esté seca y borrá con goma blanca todas las guías celestes y líneas auxiliares de grafito.',
      tip: '¡Qué prolijidad! Todas las líneas en perspectiva quedaron súper limpias.',
      action: 'goma'
    },
    {
      title: 'Degradado lila y rosa en la tapa',
      instruction:
        'Pintá la tapa en lila pastel suave difuminándolo hacia rosa clarito en el centro y lavanda más tibio en el lomo y la correa.',
      tip: 'Aplicar presión muy leve te deja lograr una transición sedosa y mágica.',
      action: 'color'
    },
    {
      title: 'Crema marfil en hojas y menta en cinta',
      instruction:
        'Coloreá las páginas en crema beige clarito con sombritas suaves bajo la tapa, y pintá la cinta señaladora en verde menta pastel.',
      tip: 'Ese toque menta hace que el conjunto lila y dorado resalte todavía más.',
      action: 'color'
    },
    {
      title: 'Dorado brillante en candado y placa',
      instruction:
        'Pintá la placa, la argolla y el corazón del candado en amarillo dorado con ocre cálido en los bordes y un reflejo blanco arriba.',
      tip: 'Oscurecé apenas la cerradura en marrón suave para que tenga profundidad real.',
      action: 'color'
    },
    {
      title: 'Grabados dorados en las cuatro esquinas',
      instruction:
        'Coloreá cada estrellita, medialuna y filigrana de la portada en amarillo dorado suave con delicadas chispas claras.',
      tip: 'Usá una punta bien afilada para no salirte de los rulos finos.',
      action: 'color'
    },
    {
      title: 'Llavecita dorada y luces finales',
      instruction:
        'Pintá la llave a juego con el candado en amarillo dorado y ocre suave, dejando un brillo claro a lo largo del tallo.',
      tip: 'Mantener el mismo tono metálico une visualmente la llave con el diario.',
      action: 'color'
    },
    {
      title: 'Sombra en el piso y toque final',
      instruction:
        'Terminá pintando la sombra ovalada beige suave debajo del diario y de la llavecita para apoyar todo en la mesa.',
      tip: '¡Qué hermoso diario secreto, Oli! Dan ganas de guardar ahí tus mejores ideas.',
      action: 'color'
    }
  ],
  strokes: []
};
