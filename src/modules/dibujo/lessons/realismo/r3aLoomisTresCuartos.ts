import type { DrawingLesson } from '../../types';

const REALISMO_MATERIALS = [
  'Lápiz celeste o HB suave',
  'Lápiz 2B',
  'Lápiz 4B–6B',
  'Difumino y goma moldeable'
];

const SLUG = 'loomis-tres-cuartos';

/** Nivel Realismo R3 — Lección R3a: Loomis en 3/4 (30 pasos) */
export const R3A_LESSON: DrawingLesson = {
  id: 'realismo-loomis-tres-cuartos',
  code: 'R3a',
  levelId: 'nivel-realismo-cabeza',
  order: 20,
  title: 'Loomis en 3/4',
  subtitle: 'Construcción académica de cabeza en tres cuartos con esfera Loomis, plano temporal lateral, tercios faciales y sombreado sutil',
  emoji: '🎭',
  category: 'realismo-cabeza',
  difficulty: 'Avanzado',
  durationMinutes: 35,
  materials: REALISMO_MATERIALS,
  coverImage: `./images/dibujo/realismo/${SLUG}-paso-30.webp`,
  stepImages: Array.from({ length: 30 }, (_, i) => `./images/dibujo/realismo/${SLUG}-paso-${i + 1}.webp`),
  steps: [
    {
      title: 'Esfera base del cráneo Loomis',
      instruction:
        'Con lápiz celeste suave trazá un círculo limpio para la bola craneal Loomis y marcá un puntito en el centro para orientar todo el estudio.',
      tip: 'Mové el hombro en lugar de solo la muñeca: así el círculo sale mucho más redondo y liviano.',
      action: 'suave'
    },
    {
      title: 'Óvalo plano temporal y cruz',
      instruction:
        'Cortá el costado izquierdo de la esfera con un óvalo vertical ligeramente inclinado para el plano temporal y trazá su cruz perpendicular adentro.',
      tip: 'Esa cruz lateral te dice exacto hacia dónde mira e inclina la cabeza en tres cuartos.',
      action: 'suave'
    },
    {
      title: 'Eje central curvo del rostro',
      instruction:
        'Prolongá desde lo alto del cráneo el eje central facial que se curva hacia la derecha abrazando la frente, baja por el puente nasal y cae al mentón.',
      tip: 'Como la cabeza está en 3/4, el eje se desplaza hacia el costado derecho de la esfera.',
      action: 'suave'
    },
    {
      title: 'Tercios clásicos: pelo, cejas, nariz y mentón',
      instruction:
        'Trazá cuatro curvas paralelas siguiendo la perspectiva: nacimiento del pelo, línea de cejas, base de la nariz y el mentón a la misma distancia entre sí.',
      tip: 'La distancia entre pelo–cejas, cejas–nariz y nariz–mentón es la regla de oro Loomis.',
      action: 'suave'
    },
    {
      title: 'Mandíbula y caída del mentón',
      instruction:
        'Bajá desde la base del plano lateral la línea diagonal de la mandíbula, girá en el ángulo mandibular y conectala con el mentón y el pómulo derecho.',
      tip: 'El mentón nunca es un triángulo: dale un ancho firme al frente para un rostro realista.',
      action: 'suave'
    },
    {
      title: 'Cajas para oreja, ojos, nariz y boca',
      instruction:
        'Encajá la oreja en el cuadrante inferior-izquierdo de la cruz lateral, marcá la línea suave de ojos, la cuña de la nariz y el eje de la boca.',
      tip: '¡Genial, Oli! Toda tu estructura Loomis ya respira en tres dimensiones.',
      action: 'suave'
    },
    {
      title: 'Silueta craneal y pómulo en HB',
      instruction:
        'Con lápiz HB dibujá el contorno exterior de la frente, la curva saliente del pómulo derecho y la caída hacia el mentón siguiendo las guías.',
      tip: 'Recordá que en 3/4 se nota el salto entre ceja, cuenca del ojo, pómulo y mejilla.',
      action: 'normal'
    },
    {
      title: 'Arco de ambas cejas',
      instruction:
        'Bocetá las dos cejas sobre su línea guía: la izquierda más ancha y larga, y la derecha más cortita por la perspectiva del giro.',
      tip: 'Acompañar la inclinación de la línea Loomis asegura que queden perfectamente niveladas.',
      action: 'normal'
    },
    {
      title: 'Ojos en perspectiva 3/4',
      instruction:
        'Dibujá ambos ojos sobre la línea ocular: el izquierdo bien visible de frente casi completo y el derecho ligeramente más angosto junto al contorno.',
      tip: 'Dejá el espacio de un ojo entre ambos y chequeá que miren exactamente en la misma dirección.',
      action: 'normal'
    },
    {
      title: 'Nariz en cuña hacia la derecha',
      instruction:
        'Construí el puente nasal bajando desde el entrecejo, la punta redondeada hacia adelante, el ala izquierda visible y la fosa en la base.',
      tip: 'Usá planos rectos y livianos antes de redondear los bordes de la punta.',
      action: 'normal'
    },
    {
      title: 'Labios girados en tres cuartos',
      instruction:
        'Apoyá la boca en el primer tercio debajo de la nariz: la mitad izquierda más ancha y la mitad derecha recogiéndose rápido hacia la comisura.',
      tip: 'Alineá el centro del arco de cupido directo con el eje curvo facial.',
      action: 'normal'
    },
    {
      title: 'Contorno de mandíbula y mentón',
      instruction:
        'Definí el perfil firme del mentón, la línea de la mandíbula bajando hacia la izquierda y el ángulo redondeado que sube hacia la oreja.',
      tip: 'Esta línea separa la cara iluminada de la sombra profunda del cuello.',
      action: 'normal'
    },
    {
      title: 'Oreja encastrada en el cuadrante',
      instruction:
        'Dibujá la oreja justo entre la línea de cejas y la base de la nariz dentro del cuarto inferior izquierdo del círculo temporal.',
      tip: 'Incluí sus curvas C e Y en versión simple para mantener armonía con el retrato.',
      action: 'normal'
    },
    {
      title: 'Masas principales del cabello',
      instruction:
        'Envolvé el cráneo con ondas amplias de cabello peinadas hacia atrás, apoyadas apenas por fuera del círculo guía para darle volumen real.',
      tip: 'El cabello siempre tiene espesor: nunca lo pegues plano encima del hueso.',
      action: 'normal'
    },
    {
      title: 'Cuello y clavícula básica',
      instruction:
        'Bajá el cilindro inclinado del cuello desde debajo del mentón y la nuca, insinuando los tendones diagonales suaves hacia el hombro.',
      tip: 'El cuello sale ligeramente adelantado desde la base del cráneo, nunca vertical rígido.',
      action: 'normal'
    },
    {
      title: 'Planos laterales del rostro',
      instruction:
        'Marcá suavemente la faceta diagonal entre la sien, el pómulo izquierdo y el costado del maxilar para leer claramente las caras del rostro.',
      tip: 'Pensar la cabeza como una escultura facetada vuelve el sombreado súper fácil.',
      action: 'normal'
    },
    {
      title: 'Revisión global de alineación',
      instruction:
        'Chequeá que ojos, cejas, base nasal, comisuras y oreja compartan la misma inclinación y no se caiga ningún rasgo.',
      tip: 'Usar la herramienta espejo un segundo revela cualquier inclinación escondida.',
      action: 'normal'
    },
    {
      title: 'Suavizado de guías celestes',
      instruction:
        'Limpiá las líneas celestes más fuertes dejando si querés el susurro académico original antes de afirmar con lápiz 2B.',
      tip: '¡Qué retrato tan sólido lograste, Oli! El método Loomis hace maravillas.',
      action: 'normal'
    },
    {
      title: 'Contornos estructurales en 2B',
      instruction:
        'Con lápiz 2B afirmá el contorno del rostro, el puente y ala nasal, los párpados superiores, las cejas y el ángulo de la mandíbula.',
      tip: 'Usá trazos seguros y modulados: más firmes en las zonas en sombra.',
      action: 'firme'
    },
    {
      title: 'Acentos oscuros en rasgos clave',
      instruction:
        'Profundizá las pupilas, la fosa nasal visible, la línea de cierre de los labios y el hueco interno de la oreja.',
      tip: 'Con esos pocos acentos firmes la expresión ya cobra vida de inmediato.',
      action: 'firme'
    },
    {
      title: 'Bloqueo de plano lateral y cuello',
      instruction:
        'Planteá en un solo valor suave de 2B el plano lateral izquierdo de la mejilla y la sombra proyectada por la mandíbula sobre el cuello.',
      tip: 'Separar todo el lado en sombra del lado luminoso construye la cabeza en tres dimensiones.',
      action: 'firme'
    },
    {
      title: 'Sombras bajo ceja, nariz y labio',
      instruction:
        'Bloqueá las pequeñas cuencas debajo del arco ciliar, la cara derecha del puente nasal y la sombra bajo el labio inferior.',
      tip: 'Cada rasgo proyecta su pequeña pista de volumen hacia el mismo lado.',
      action: 'firme'
    },
    {
      title: 'Achurado académico en cabello y plano',
      instruction:
        'Agregá achurado paralelo muy fino acompañando el flujo del cabello y las facetas geométricas del plano temporal.',
      tip: 'Ese rayado diagonal clásico le da un aire hermoso de cuaderno de maestro.',
      action: 'firme'
    },
    {
      title: 'Estudio Loomis 2B terminado',
      instruction:
        'Verificá la firmeza de los ejes, los planos de sombra y la proporción entre cráneo y rostro.',
      tip: '¡Espectacular! Ahora suavizamos y enriquecemos con medios tonos y luz.',
      action: 'firme'
    },
    {
      title: 'Difuminado suave en planos medios',
      instruction:
        'Pasá suavemente el difumino por el cuello, el costado izquierdo del rostro y la cuenca nasal conservando visibles los trazos constructivos.',
      tip: 'No borres todo el carácter del lápiz: la mezcla entre grafito visible y tono suave queda preciosa.',
      action: 'color'
    },
    {
      title: 'Capas 4B en sombras principales',
      instruction:
        'Reforzá con 4B el lado sombreado debajo del pómulo, la pared de la oreja, el hueco debajo del labio y la base del cuello.',
      tip: 'Subí el contraste despacito para conservar ese aire luminoso y limpio del estudio.',
      action: 'color'
    },
    {
      title: 'Modelado de cabello y mechones',
      instruction:
        'Diferenciá los mechones más oscuros detrás de la oreja y cerca de la nuca respecto de la coronilla iluminada.',
      tip: 'Pensá el pelo en grandes bandas de luz y sombra antes de sumar hebras finas.',
      action: 'color'
    },
    {
      title: 'Acentos 6B en rasgos focales',
      instruction:
        'Tocá con 6B bien afilado las pupilas, la fosa nasal, el centro de los labios y el interior sombreado de la oreja.',
      tip: 'Apenas unos puntitos de 6B dan una nitidez increíble sin sobrecargar el estudio.',
      action: 'color'
    },
    {
      title: 'Luces levantadas con goma moldeable',
      instruction:
        'Rescatá brillos sutiles en la frente, el dorso de la nariz, el pómulo derecho y un puntito en cada iris.',
      tip: 'Limpiá también el margen alrededor para que el retrato respire limpio sobre el papel.',
      action: 'color'
    },
    {
      title: 'Loomis en 3/4 terminado',
      instruction:
        'Observá el giro equilibrado de la cabeza, las líneas guía integradas con sutileza y celebrá tu estudio académico completo.',
      tip: '¡Tremendo nivel, Oli! Dominar Loomis en 3/4 te abre las puertas a dibujar cualquier rostro.',
      action: 'color'
    }
  ],
  strokes: []
};
