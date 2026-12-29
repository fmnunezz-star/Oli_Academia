import type { DrawingLesson } from '../../types';

const REALISMO_MATERIALS = [
  'Lápiz celeste o HB suave',
  'Lápiz 2B',
  'Lápiz 4B–6B',
  'Difumino y goma moldeable'
];

const SLUG = 'luz-rembrandt';

/** Nivel Realismo R3 — Lección R3c: Luz Rembrandt (30 pasos) */
export const R3C_LESSON: DrawingLesson = {
  id: 'realismo-luz-rembrandt',
  code: 'R3c',
  levelId: 'nivel-realismo-cabeza',
  order: 22,
  title: 'Luz Rembrandt',
  subtitle: 'Retrato realista en claroscuro con luz lateral alta, sombra dramática y el icónico triángulo iluminado en la mejilla',
  emoji: '🕯️',
  category: 'realismo-cabeza',
  difficulty: 'Maestría',
  durationMinutes: 40,
  materials: REALISMO_MATERIALS,
  coverImage: `./images/dibujo/realismo/${SLUG}-paso-30.webp`,
  stepImages: Array.from({ length: 30 }, (_, i) => `./images/dibujo/realismo/${SLUG}-paso-${i + 1}.webp`),
  steps: [
    {
      title: 'Óvalo del rostro y eje 3/4',
      instruction:
        'Con lápiz celeste suave dibujá el óvalo inclinado del rostro y trazá el eje vertical desplazado un poco hacia la izquierda para la vista tres cuartos.',
      tip: 'Antes de pensar en la luz dramática, asegurá un encaje tranquilo y bien proporcionado.',
      action: 'suave'
    },
    {
      title: 'Líneas de cejas, ojos, nariz y boca',
      instruction:
        'Dividí el óvalo con horizontales suaves: cejas, ojos, base de la nariz, abertura de los labios y apoyo del mentón.',
      tip: 'Hacé el eje apenas inclinado para respetar la naturalidad viva de la pose.',
      action: 'suave'
    },
    {
      title: 'Volumen exterior del cabello y hombros',
      instruction:
        'Rodeá la cabeza con una gran nube punteada para la melena larga y trazá dos curvas amplias descendiendo hacia ambos hombros.',
      tip: 'Pensá el pelo como un marco grande antes de dibujar un solo mechón.',
      action: 'suave'
    },
    {
      title: 'Rayo de luz clave superior izquierdo',
      instruction:
        'Dibujá arriba a la izquierda el punto de luz y la flecha diagonal apuntando hacia el rostro: esta es la lámpara clásica del esquema Rembrandt.',
      tip: 'Colocar la luz a 45° de costado y arriba es el secreto de los retratos de museo.',
      action: 'suave'
    },
    {
      title: 'Línea terminadora de sombra',
      instruction:
        'Trazá la frontera ondulada que separa luz y sombra recorriendo la frente derecha, bajando junto a la nariz, rodeando la mejilla derecha y cayendo al cuello.',
      tip: 'Respetar esa frontera desde el principio mantiene el contraste cinematográfico intacto.',
      action: 'suave'
    },
    {
      title: 'El icónico triángulo Rembrandt',
      instruction:
        'Justo debajo del ojo derecho (en el lado sombreado) marcá un pequeño triángulo luminoso que se forma entre la sombra nasal y la de la mejilla.',
      tip: '¡Esa ventanita triangular de luz sobre la mejilla en sombra es la firma del maestro Rembrandt!',
      action: 'suave'
    },
    {
      title: 'Silueta facial en lápiz HB',
      instruction:
        'Con lápiz HB definí el contorno izquierdo iluminado de la frente, la mejilla y el mentón suave hasta la línea de la mandíbula derecha.',
      tip: 'Del lado que recibe la luz mantené la línea liviana y respirable.',
      action: 'normal'
    },
    {
      title: 'Cejas y mirada serena',
      instruction:
        'Bocetá ambas cejas suaves y los dos ojos alineados mirando hacia la izquierda, con el izquierdo más cerca del contorno y el derecho bien abierto al frente.',
      tip: 'Cuidá los pequeños reflejos blancos dentro de ambos iris desde el comienzo.',
      action: 'normal'
    },
    {
      title: 'Nariz con arista iluminada',
      instruction:
        'Trazá el dorso de la nariz mirando a la izquierda, la punta redondeada, el ala derecha y las dos fosas suaves.',
      tip: 'Recordá que su costado derecho proyectará la sombra diagonal hacia la mejilla.',
      action: 'normal'
    },
    {
      title: 'Labios serenos y filtrum',
      instruction:
        'Dibujá la boca relajada siguiendo la inclinación guía, con un suave arco de cupido y labio inferior lleno.',
      tip: 'Alineá las comisuras con calma para sostener la expresión dulce y pensativa.',
      action: 'normal'
    },
    {
      title: 'Oreja asomando a la derecha',
      instruction:
        'Encajá la oreja derecha en el espacio entre la línea de ojos y la base nasal, parcialmente enmarcada por el cabello.',
      tip: 'No le pongas tanto detalle como a los ojos: vive en sombra y acompaña.',
      action: 'normal'
    },
    {
      title: 'Mechones izquierdos iluminados',
      instruction:
        'Bocetá las ondas de cabello que caen junto a la mejilla izquierda separándolas en tres o cuatro grandes cintas sueltas.',
      tip: 'Mantené esos trazos fluidos y largos para sentir el movimiento natural.',
      action: 'normal'
    },
    {
      title: 'Coronilla y raya del pelo',
      instruction:
        'Dibujá la raya suave en lo alto y los mechones que salen hacia ambos lados rodeando el volumen craneal.',
      tip: 'Variá las curvas para que el cabello nunca luzca simétrico ni rígido.',
      action: 'normal'
    },
    {
      title: 'Cabello largo del lado en sombra',
      instruction:
        'Completá la masa espesa de melena que cae detrás de la oreja derecha hasta apoyarse sobre el hombro derecho.',
      tip: 'Este gran sector va a volverse súper profundo para hacer brillar la cara.',
      action: 'normal'
    },
    {
      title: 'Cuello, clavículas y breteles',
      instruction:
        'Bajá las curvas suaves del cuello, las sombras ligeras de las clavículas y los dos breteles finitos sobre los hombros.',
      tip: 'Los hombros se pierden suave hacia el papel en los extremos para enfocar la mirada en el rostro.',
      action: 'normal'
    },
    {
      title: 'Frontera del triángulo en HB',
      instruction:
        'Pasá suavemente a HB el contorno invisible del triángulo luminoso bajo el ojo derecho y la sombra diagonal junto a la nariz.',
      tip: 'No lo encierres con raya dura: solo reservá ese espacio limpio del lápiz.',
      action: 'normal'
    },
    {
      title: 'Revisión de parecido y expresión',
      instruction:
        'Alejate un segundo y mirá si los ojos, nariz y labios transmiten la misma calma serena antes de oscurecer.',
      tip: 'Corregir un milímetro ahora es infinitamente más fácil que sobre el 6B.',
      action: 'normal'
    },
    {
      title: 'Limpieza de guías celestes',
      instruction:
        'Borrá despacito los trazos celestes de construcción para dejar listo un retrato HB súper limpio.',
      tip: '¡Precioso encaje, Oli! Ahora llega el dramatismo del claroscuro.',
      action: 'normal'
    },
    {
      title: 'Contornos firmes en 2B',
      instruction:
        'Con lápiz 2B afirmá los párpados superiores, las cejas, la base nasal, el cierre de los labios y la caída del cabello.',
      tip: 'Conservá bien delicado el borde izquierdo iluminado de la mejilla.',
      action: 'firme'
    },
    {
      title: 'Acentos oscuros focales',
      instruction:
        'Profundizá las pupilas, las fosas nasales, la comisura oscura entre labios y el rincón escondido bajo la oreja.',
      tip: 'Estos primeros negros fijan la escala completa de valores del retrato.',
      action: 'firme'
    },
    {
      title: 'Gran familia de sombras bloqueadas',
      instruction:
        'Cubrí con un valor parejo de 2B el costado derecho de la cara, la sombra del cuello, la masa oscura del pelo derecho y el costado de la nariz.',
      tip: '¡Acá nace Rembrandt! Protegé intactos la mitad izquierda iluminada y el triángulo de la mejilla.',
      action: 'firme'
    },
    {
      title: 'Sombra diagonal bajo la nariz y pómulo',
      instruction:
        'Afirmá la cuña de sombra que la nariz arroja hacia la derecha y la curva envolvente debajo del pómulo derecho.',
      tip: 'Fijate cómo esas dos sombras abrazan y hacen aparecer solita la ventanita triangular de luz.',
      action: 'firme'
    },
    {
      title: 'Bandas oscuras del cabello',
      instruction:
        'Separá en 2B los mechones profundos detrás del cuello y en la melena izquierda que se esconden tras los rizos iluminados.',
      tip: 'Dejar franjas claras arriba de la cabeza sugiere el brillo natural del pelo.',
      action: 'firme'
    },
    {
      title: 'Mapa chiaroscuro 2B listo',
      instruction:
        'Miralo desde lejos: deberías distinguir de inmediato el gran contraste entre luz izquierda y sombra derecha con el triángulo iluminado.',
      tip: '¡Increíble, Oli! Ahora vamos a llevarlo a calidad de galería con difumino, 4B y 6B.',
      action: 'firme'
    },
    {
      title: 'Difuminado aterciopelado del rostro',
      instruction:
        'Con difumino suavizá la sombra derecha de la mejilla, la transición en la frente y el degradado bajo la mandíbula hacia el cuello.',
      tip: 'Cuidá los bordes suaves entre la luz y la sombra sobre las formas redondas de la cara.',
      action: 'color'
    },
    {
      title: 'Profundidad 4B en sombras y melena',
      instruction:
        'Con 4B construí valores más ricos en la mejilla derecha, la sien, debajo del mentón y las olas gruesas de la melena.',
      tip: 'Avanzá en capas pacientes: el verdadero claroscuro nunca apura los negros.',
      action: 'color'
    },
    {
      title: 'Textura realista de hebras y piel',
      instruction:
        'Acompañá el flujo del cabello con hebras finas en 4B sobre las bandas oscuras y pulí los medios tonos de las clavículas.',
      tip: 'Combiná mechones afilados con bordes blandos que se funden en el aire.',
      action: 'color'
    },
    {
      title: 'Negros cinematográficos 6B',
      instruction:
        'Con 6B profundizá las sombras más densas del cabello detrás del cuello y las orejas, el fondo de las pupilas, la fosa nasal y el centro de los labios.',
      tip: 'Al oscurecer el pelo junto al rostro, la luz de la piel parece encenderse desde adentro.',
      action: 'color'
    },
    {
      title: 'Triángulo y brillos con goma moldeable',
      instruction:
        'Rescatá con la goma moldeable el centro del triángulo Rembrandt en la mejilla, la frente izquierda, el puente nasal, la puntita del labio y los brillos del ojo.',
      tip: 'Asegurate de que el triángulo sea más tenue que la luz principal de la frente para máxima naturalidad.',
      action: 'color'
    },
    {
      title: 'Retrato en luz Rembrandt terminado',
      instruction:
        'Alejate unos pasos para disfrutar tu obra maestra de luz y sombra, y firmá con orgullo este gran final de R3.',
      tip: '¡Espectacular, Oli! Lograste luz de estudio clásico y emoción real en puro grafito.',
      action: 'color'
    }
  ],
  strokes: []
};
