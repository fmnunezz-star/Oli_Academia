import type { DrawingLesson } from '../../types';

const REALISMO_MATERIALS = [
  'Lápiz celeste o HB suave',
  'Lápiz 2B',
  'Lápiz 4B–6B',
  'Difumino y goma moldeable'
];

const SLUG = 'cabeza-mirando-arriba';

/** Nivel Realismo R3 — Lección R3b: Cabeza Mirando Arriba (30 pasos) */
export const R3B_LESSON: DrawingLesson = {
  id: 'realismo-cabeza-mirando-arriba',
  code: 'R3b',
  levelId: 'nivel-realismo-cabeza',
  order: 21,
  title: 'Cabeza Mirando Arriba',
  subtitle: 'Estudio Loomis en contrapicado mirando hacia arriba y a la izquierda con plano inferior de la mandíbula y oreja descendida',
  emoji: '🌤️',
  category: 'realismo-cabeza',
  difficulty: 'Avanzado',
  durationMinutes: 35,
  materials: REALISMO_MATERIALS,
  coverImage: `./images/dibujo/realismo/${SLUG}-paso-30.webp`,
  stepImages: Array.from({ length: 30 }, (_, i) => `./images/dibujo/realismo/${SLUG}-paso-${i + 1}.webp`),
  steps: [
    {
      title: 'Esfera Loomis inclinada hacia atrás',
      instruction:
        'Trazá con lápiz celeste suave la esfera craneal en el centro-derecha de la hoja con un puntito guía en su centro.',
      tip: 'Cuando la cabeza mira hacia arriba, se ve mucha menos frente y muchísimo plano inferior del mentón.',
      action: 'suave'
    },
    {
      title: 'Plano temporal derecho y cruz',
      instruction:
        'Marcá el óvalo aplanado del costado derecho del cráneo bien inclinado hacia atrás y dividilo con su cruz perpendicular.',
      tip: 'Fijate cómo la línea horizontal de la cruz baja con fuerza hacia la derecha por la inclinación.',
      action: 'suave'
    },
    {
      title: 'Eje central curvo hacia el cielo',
      instruction:
        'Dibujá el eje central subiendo curvo desde el mentón hacia la izquierda por la boca, la nariz y la frente hasta perderse en lo alto del cráneo.',
      tip: 'Es el mismo eje Loomis, solo envuelto sobre una pelota inclinada hacia arriba.',
      action: 'suave'
    },
    {
      title: 'Elipses curvas de cejas, nariz y boca',
      instruction:
        'Trazá las líneas horizontales bien arqueadas hacia arriba: al envolver el rostro en contrapicado todas se curvan como puentes sobre la esfera.',
      tip: '¡Ojo con hacerlas rectas! Si las arqueás bien, el contrapicado se siente real al instante.',
      action: 'suave'
    },
    {
      title: 'Herradura inferior de la mandíbula y cuello',
      instruction:
        'Dibujá el gran arco en herradura debajo del mentón que muestra la cara inferior de la mandíbula y bajá los dos cilindros curvos del cuello.',
      tip: 'En esta vista vemos la base triangular debajo de la pera casi como un techo al revés.',
      action: 'suave'
    },
    {
      title: 'Oreja bajada, nariz y dirección de mirada',
      instruction:
        'Ubicá el óvalo de la oreja bien bajo a la derecha, la cuña triangular de la nariz mirando arriba y la flecha celeste apuntando hacia el cielo izquierdo.',
      tip: 'Regla mágica: cuando la cabeza mira arriba, la oreja siempre baja visualmente.',
      action: 'suave'
    },
    {
      title: 'Contorno del cráneo calvo en HB',
      instruction:
        'Con lápiz HB definí la cúpula limpia del cráneo, la sien derecha y el borde inclinado de la mejilla izquierda.',
      tip: 'Al no tener cabello, este estudio es ideal para entender puro volumen óseo.',
      action: 'normal'
    },
    {
      title: 'Cejas siguiendo el arco superior',
      instruction:
        'Bocetá ambas cejas bien arqueadas acompañando la elipse celeste superior, la derecha más visible y la izquierda escorzada hacia el contorno.',
      tip: 'Sentí el volumen saliente del hueso superciliar justo encima de los ojos.',
      action: 'normal'
    },
    {
      title: 'Cuencas y ojos elevados',
      instruction:
        'Dibujá los párpados y el globo suave de ambos ojos en contrapicado: los párpados inferiores se ven más planos y los superiores más redondeados.',
      tip: 'Como están sin pupilas oscuras, concentrate en leer perfecto el volumen esférico del ojo.',
      action: 'normal'
    },
    {
      title: 'Nariz vista desde abajo',
      instruction:
        'Trazá la nariz destacando su cara inferior triangular, las dos fosas nasales bien visibles y el dorso corto subiendo hacia el entrecejo.',
      tip: 'Desde abajo las fosas nasales se convierten en protagonistas absolutas de la forma.',
      action: 'normal'
    },
    {
      title: 'Labios en perspectiva ascendente',
      instruction:
        'Bocetá la boca bien arqueada hacia arriba: el labio superior se ve más corto y el inferior más curvado y ancho sobre el mentón.',
      tip: 'Mantené las comisuras envueltas en la curva cilíndrica de la mandíbula.',
      action: 'normal'
    },
    {
      title: 'Plano inferior de la mandíbula',
      instruction:
        'Definí el contorno firme del mentón y la gran arcada inferior donde la mandíbula se despega del cuello.',
      tip: 'Esta arista fuerte marca el cambio brusco entre rostro iluminado y plano oscuro de abajo.',
      action: 'normal'
    },
    {
      title: 'Oreja descendida y girada',
      instruction:
        'Dibujá la oreja en su posición baja a la derecha con sus curvas internas simplificadas respetando la inclinación hacia atrás.',
      tip: 'Compará su altura con la nariz: ¡vas a notar que baja mucho más que en una vista frontal!',
      action: 'normal'
    },
    {
      title: 'Volumen del pómulo y mejilla derecha',
      instruction:
        'Marcá el plano inclinado de la mejilla derecha y el salto de la sien hacia el costado sombreado del cráneo.',
      tip: 'Trazos livianos diagonales ayudan a describir esa vuelta hacia atrás.',
      action: 'normal'
    },
    {
      title: 'Cuello cilíndrico y clavículas',
      instruction:
        'Completá el frente redondeado del cuello con los músculos diagonales que bajan desde detrás de la oreja hacia el pecho.',
      tip: 'Sentí la garganta subiendo como un cilindro bajo la herradura de la mandíbula.',
      action: 'normal'
    },
    {
      title: 'Líneas suaves de estructura craneal',
      instruction:
        'Insinuá con suavidad los planos medios sobre la frente y el costado temporal para que el volumen óseo se lea claro.',
      tip: 'Una cabeza escultórica funciona aunque le quites toda la sombra oscura.',
      action: 'normal'
    },
    {
      title: 'Balance de elipses y escorzo',
      instruction:
        'Verificá que cejas, ojos, fosas nasales y labios compartan todos la misma curva ascendente hacia el cielo.',
      tip: 'Si un solo rasgo queda plano, rompe el truco del contrapicado.',
      action: 'normal'
    },
    {
      title: 'Limpieza de guías celestes',
      instruction:
        'Borrá suavemente los trazos celestes más intensos dejando apenas el susurro curvo del método Loomis.',
      tip: '¡Qué ángulo tan difícil y qué bien te quedó, Oli! Ahora llega el 2B.',
      action: 'normal'
    },
    {
      title: 'Contornos estructurales en 2B',
      instruction:
        'Repasá con lápiz 2B el contorno exterior de la cabeza, el arco mandibular inferior, los párpados y el borde de la oreja.',
      tip: 'Apretá apenas más en la cara inferior que queda oculta de la luz.',
      action: 'firme'
    },
    {
      title: 'Acentos oscuros en fosas y comisuras',
      instruction:
        'Profundizá ambas fosas nasales vistas desde abajo, la línea entre los labios y el hueco interno de la oreja.',
      tip: 'En contrapicado las sombras bajo nariz, labio y mandíbula son súper expresivas.',
      action: 'firme'
    },
    {
      title: 'Bloqueo de sombra bajo la mandíbula',
      instruction:
        'Cubrí con un tono 2B uniforme el gran plano inferior del mentón y la sombra proyectada hacia abajo sobre el cuello.',
      tip: 'Ese gran bloque oscuro despega la cabeza entera hacia adelante de golpe.',
      action: 'firme'
    },
    {
      title: 'Sombra de cejas, nariz y sien derecha',
      instruction:
        'Mapeá la sombra dentro de la cuenca derecha, el triángulo bajo la punta nasal y la banda lateral derecha del cráneo.',
      tip: 'Recordá que la luz llega desde arriba: las caras que miran al cielo brillan.',
      action: 'firme'
    },
    {
      title: 'Achurado curvo del cuello y mejilla',
      instruction:
        'Sumá achurado diagonal ligero acompañando la curva del cuello cilíndrico y la mejilla derecha en sombra.',
      tip: 'Las rayas que siguen la forma ayudan a tu ojo a leer el giro 3D.',
      action: 'firme'
    },
    {
      title: 'Estudio 2B en contrapicado listo',
      instruction:
        'Revisá que el contraste entre planos superiores iluminados y caras inferiores sombreadas sea inmediato.',
      tip: '¡Excelente escultura en papel! Ahora vamos a pulir los degradados.',
      action: 'firme'
    },
    {
      title: 'Difuminado de cuencas y cuello',
      instruction:
        'Pasá suavemente el difumino por la sombra bajo la mandíbula, la garganta y el plano lateral derecho del cráneo.',
      tip: 'Dejá respirar la luz limpia sobre la frente, el pómulo y la punta de la nariz.',
      action: 'color'
    },
    {
      title: 'Modelado 4B en planos inferiores',
      instruction:
        'Reforzá con 4B el arco más oscuro bajo la mandíbula, las sombras del cuello, la base nasal y la cuenca bajo el labio superior.',
      tip: 'Degradá con suavidad hacia la clavícula para dar profundidad.',
      action: 'color'
    },
    {
      title: 'Volumen del cráneo y oreja',
      instruction:
        'Con capas suaves integrá la sombra del costado derecho de la calva y las cavidades internas de la oreja baja.',
      tip: 'Cuidá la claridad sutil del borde posterior para sugerir luz ambiente.',
      action: 'color'
    },
    {
      title: 'Oscuros 6B bajo el mentón y fosas',
      instruction:
        'Sellá con 6B el fondo de ambas fosas nasales, la esquina interna de la boca, el pliegue mandibular más profundo y el surco de la oreja.',
      tip: 'Usalo solo en los rincones sin luz para que el contraste sea real y limpio.',
      action: 'color'
    },
    {
      title: 'Luces superiores con goma moldeable',
      instruction:
        'Levantá brillos delicados en lo alto de la frente, la cresta nasal, los pómulos y el arco del labio inferior que miran al cielo.',
      tip: 'Con esos brillos arriba parece que el aire luminoso baña toda la escena.',
      action: 'color'
    },
    {
      title: 'Cabeza mirando arriba terminada',
      instruction:
        'Contemplá la fuerza dramática del ángulo en contrapicado y disfrutá haber conquistado una de las poses más difíciles del retrato.',
      tip: '¡Bravo, Oli! Ya estás preparada para el reto final de iluminación Rembrandt.',
      action: 'color'
    }
  ],
  strokes: []
};
