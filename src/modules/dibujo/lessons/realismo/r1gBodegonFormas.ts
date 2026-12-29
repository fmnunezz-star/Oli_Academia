import type { DrawingLesson } from '../../types';

const REALISMO_MATERIALS = [
  'Lápiz HB',
  'Lápiz 2B',
  'Lápiz 4B–6B',
  'Difumino y goma moldeable'
];

const SLUG = 'bodegon-formas';

/** Lección R1g: Bodegón de Formas (30 micro-pasos a grafito) */
export const R1G_LESSON: DrawingLesson = {
  id: 'realismo-bodegon-formas',
  code: 'R1g',
  levelId: 'nivel-realismo-base',
  order: 7,
  title: 'Bodegón de Formas',
  subtitle: 'Composición de cilindro atrás, esfera al frente izquierda y cubo adelante derecha',
  emoji: '◻️',
  category: 'realismo-base',
  difficulty: 'Intermedio',
  durationMinutes: 30,
  materials: REALISMO_MATERIALS,
  coverImage: `./images/dibujo/realismo/${SLUG}-paso-30.webp`,
  stepImages: Array.from({ length: 30 }, (_, i) => `./images/dibujo/realismo/${SLUG}-paso-${i + 1}.webp`),
  steps: [
    {
      title: 'Horizonte y eje compositivo',
      instruction:
        'Con lápiz celeste suave trazá la línea horizontal del borde trasero de la mesa y un eje vertical central liviano para organizar los tres cuerpos.',
      tip: 'Plantear primero el escenario evita que algún objeto se quede sin espacio.',
      action: 'suave'
    },
    {
      title: 'Caja y elipses del cilindro atrás',
      instruction:
        'A la derecha del centro levantá las dos paredes verticales del cilindro más alto con sus elipses superior e inferior completas.',
      tip: 'Recordá dibujarlo entero por transparencia aunque después la esfera y el cubo tapen parte del frente.',
      action: 'suave'
    },
    {
      title: 'Círculo de la esfera adelante izquierda',
      instruction:
        'Trazá en primer plano a la izquierda el círculo grande de la esfera superponiéndose un poco sobre la base del cilindro.',
      tip: 'La superposición de objetos es el secreto más simple para crear profundidad inmediata.',
      action: 'suave'
    },
    {
      title: 'Bloque del cubo adelante derecha',
      instruction:
        'Encajá en primer plano a la derecha el cubo chiquito en perspectiva de dos puntos tapando ligeramente la esquina inferior derecha del cilindro.',
      tip: 'Fijate que las bases de la esfera y el cubo queden más abajo que la del cilindro porque están más cerca.',
      action: 'suave'
    },
    {
      title: 'Flecha de luz y curva terminadora',
      instruction:
        'Dibujá la flecha de luz llegando desde arriba a la izquierda y marcá el arco guía del terminador dentro de la esfera.',
      tip: 'Una sola luz ilumina a los tres cuerpos a la vez: así todo el bodegón se siente unido.',
      action: 'suave'
    },
    {
      title: 'Halo del fondo y sombras proyectadas',
      instruction:
        'Trazá un arco suave detrás de la esfera y el cilindro para el sombreado atmosférico del fondo y las huellas de sombra sobre la mesa.',
      tip: '¡Genial, Oli! Ya armaste una verdadera composición clásica de taller.',
      action: 'suave'
    },
    {
      title: 'Elipse superior del cilindro en HB',
      instruction:
        'Con lápiz HB definí limpio el óvalo de la tapa del cilindro alto cuidando que sus bordes sean redondos.',
      tip: 'Empezar por el objeto de atrás te ayuda a situar bien el resto.',
      action: 'normal'
    },
    {
      title: 'Paredes verticales visibles del cilindro',
      instruction:
        'Bajá los costados izquierdo y derecho del cilindro en HB frenando suavemente donde se cruzan con la esfera y el cubo.',
      tip: 'Dejá la pared izquierda bien clarita porque recibe luz de lleno.',
      action: 'normal'
    },
    {
      title: 'Base visible del cilindro atrás',
      instruction:
        'Trazá el tramito curvo inferior del cilindro que se asoma entre la esfera y el cubo sobre la mesa.',
      tip: 'Asegurate de que siga la curva continua de tu elipse guía.',
      action: 'normal'
    },
    {
      title: 'Contorno superior e izquierdo de la esfera',
      instruction:
        'Delineá en HB el arco grande iluminado de la esfera superponiendo limpio por delante del cilindro.',
      tip: 'Un trazo continuo y sereno destaca la redondez de la esfera frente al fondo.',
      action: 'normal'
    },
    {
      title: 'Base y borde derecho de la esfera',
      instruction:
        'Cerrá el arco derecho e inferior de la esfera definiendo el punto donde se apoya en la mesa más adelante que el cilindro.',
      tip: 'Corregí cualquier ondulación antes de pasar al cubo.',
      action: 'normal'
    },
    {
      title: 'Terminador sutil en la esfera',
      instruction:
        'Insinuá con línea muy suave la curvita de sombra propia del lado derecho de la esfera.',
      tip: 'También marcá apenas la zona luminosa reflejada en su borde inferior derecho.',
      action: 'normal'
    },
    {
      title: 'Tapa superior del cubo adelante',
      instruction:
        'Bocetá el rombo pequeño de la tapa del cubo en primer plano a la derecha tapando parte del cilindro.',
      tip: 'Mantené esas aristas muy finas porque la cara superior mira directo a la luz.',
      action: 'normal'
    },
    {
      title: 'Aristas frontales del cubo en HB',
      instruction:
        'Bajá las tres líneas verticales del cubo y uní sus aristas inferiores sobre la mesa.',
      tip: 'Revisá que las verticales queden paralelas a las paredes del cilindro.',
      action: 'normal'
    },
    {
      title: 'Verificación de escala entre los tres',
      instruction:
        'Compará los tamaños de cilindro, esfera y cubo asegurándote de que cada uno tenga su lugar claro y equilibrado.',
      tip: 'Si todos se apoyan con naturalidad en la mesa, tu dibujo ya funciona solo.',
      action: 'normal'
    },
    {
      title: 'Línea de horizonte detrás del grupo',
      instruction:
        'Trazá suave el borde de la mesa a izquierda de la esfera y a derecha del cubo manteniéndolo perfectamente alineado.',
      tip: 'Dejá libre el interior de los objetos para conservar limpia la composición.',
      action: 'normal'
    },
    {
      title: 'Contornos suaves de sombras en mesa',
      instruction:
        'Marcá tenuemente las sombras proyectadas que caen a la derecha de la esfera, sobre el cilindro y al costado del cubo.',
      tip: 'Observá cómo la sombra de la esfera incluso trepa un poquito por el costado del cilindro.',
      action: 'normal'
    },
    {
      title: 'Envolvente tenue del fondo sombreado',
      instruction:
        'Insinuá dónde irá el suave degradado del fondo detrás de la esfera iluminada para despegarla del papel.',
      tip: '¡Súper armónico! Ahora pasamos al 2B para ganar claridad de planos.',
      action: 'normal'
    },
    {
      title: 'Borde limpio del cilindro y esfera en 2B',
      instruction:
        'Con lápiz 2B definí con precisión el encuentro entre la esfera redonda y las paredes del cilindro detrás.',
      tip: 'Acá conviene dejar un poco más nítida la esfera para empujarla al primer plano.',
      action: 'firme'
    },
    {
      title: 'Aristas firmes del cubo pequeño',
      instruction:
        'Afirmá las líneas del cubo de primer plano conservando suave la tapa iluminada y más marcada la cara derecha.',
      tip: 'Recordá dejar bien clara la esquinita frontal entre ambas caras verticales.',
      action: 'firme'
    },
    {
      title: 'Bloqueo de sombra en esfera y cilindro',
      instruction:
        'Sombreá suavemente en 2B la banda de sombra propia del cilindro atrás y la media luna oscura de la esfera.',
      tip: 'Mantener ambas coherentes con la misma luz izquierda une toda la escena.',
      action: 'firme'
    },
    {
      title: 'Bloqueo del cubo y sombra en el fondo',
      instruction:
        'Cubrí con un tono base la cara derecha en sombra del cubo y el hueco oscuro que queda entre los tres cuerpos.',
      tip: 'La sombra que la esfera proyecta sobre el cilindro ayuda a separarlos de maravilla.',
      action: 'firme'
    },
    {
      title: 'Huellas de sombras de contacto',
      instruction:
        'Marcá las pequeñas líneas oscuras justo debajo de la base del cilindro, la esfera y el cubo sobre la mesa.',
      tip: 'Esos tres apoyos bien marcados evitan que los objetos floten.',
      action: 'firme'
    },
    {
      title: 'Limpieza de guías celestes',
      instruction:
        'Levantá suavemente todas las guías celestes con goma moldeable dejando nítido el bloqueo estructural en 2B.',
      tip: '¡Ya parece una fotografía en boceto de academia!',
      action: 'goma'
    },
    {
      title: 'Capa tonal general en 2B',
      instruction:
        'Empezá el modelado unificando con 2B suave el sombreado del fondo izquierdo, la cara derecha del cilindro, la esfera y el cubo.',
      tip: 'Dejá reservadas las tres zonas más luminosas casi en blanco papel.',
      action: 'color'
    },
    {
      title: 'Sombras propias y proyectadas cruzadas',
      instruction:
        'Profundizá el hueco oscuro entre la esfera y el cubo, la sombra que cae hacia el cilindro y las sombras proyectadas hacia la derecha.',
      tip: 'Contrastar la luz izquierda de la esfera con el fondo más gris la hace saltar del papel.',
      action: 'color'
    },
    {
      title: 'Degradados suaves con 4B',
      instruction:
        'Con lápiz 4B modelá la redondez aterciopelada de la esfera, el giro vertical del cilindro y el plano plano-oscuro del cubo.',
      tip: 'Combiná cada tipo de trazo con su forma: curvo en la esfera, vertical en el cilindro, recto en el cubo.',
      action: 'color'
    },
    {
      title: 'Acentos 6B en contactos y rincones',
      instruction:
        'Aplicá lápiz 6B en los puntos de contacto más profundos bajo los tres objetos y en el vértice oscuro del cubo.',
      tip: 'Pequeñas dosis de oscuridad máxima ordenan toda la profundidad.',
      action: 'color'
    },
    {
      title: 'Difuminado del fondo y textura de mesa',
      instruction:
        'Suavizá con el difumino la neblina diagonal del fondo detrás de la esfera y emparejá los trazos horizontales suaves de la mesa.',
      tip: 'Mantené los bordes del fondo desvaneciéndose suavemente hacia el papel crema.',
      action: 'color'
    },
    {
      title: 'Luces con goma moldeable y cierre',
      instruction:
        'Limpiá con la goma moldeable el brillo redondo de la esfera, el borde claro del cilindro y la tapa luminosa del cubo. ¡Tu bodegón clásico quedó espectacular!',
      tip: '¡Bravo, Oli! Ya combinaste esfera, cilindro y cubo en una escena real.',
      action: 'color'
    }
  ],
  strokes: []
};
