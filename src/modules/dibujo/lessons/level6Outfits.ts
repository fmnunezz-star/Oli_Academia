import type { DrawingLesson } from '../types';
import { circlePath, ellipsePath } from './svgHelpers';

/**
 * Shared headless anime bust base (0 0 360 360) for long-hair catalog lessons,
 * matching image_2.png & image_3.png with clean jawline, slender neck & crisp black tank straps.
 */
function longHairBustGuides(partX = 180, partY = 76): DrawingLesson['strokes'] {
  return [
    { step: 0, kind: 'guide', d: circlePath(180, 146, 48), hideFromStep: 3 },
    {
      step: 0,
      kind: 'guide',
      d: 'M 180 54 L 180 230 M 132 158 Q 180 163 228 158',
      hideFromStep: 3
    },
    {
      step: 0,
      kind: 'guide',
      d: 'M 122 146 C 120 94, 146 72, 180 72 C 214 72, 240 94, 238 146',
      hideFromStep: 3
    },
    { step: 0, kind: 'guide', d: circlePath(partX, partY, 4.5), fill: '#38bdf8', hideFromStep: 3 }
  ];
}

function getStrapsPath(narrowStraps: boolean): string {
  return narrowStraps
    ? 'M 134 259 L 145 256 L 149 312 L 137 312 Z M 226 259 L 215 256 L 211 312 L 223 312 Z'
    : 'M 126 262 L 138 258 L 143 312 L 130 312 Z M 234 262 L 222 258 L 217 312 L 230 312 Z';
}

function longHairBustInk(narrowStraps = false): DrawingLesson['strokes'] {
  return [
    {
      step: 0,
      kind: 'ink',
      d: 'M 134 152 C 134 184, 148 206, 180 220 C 212 206, 226 184, 226 152',
      strokeWidth: 2
    },
    {
      step: 0,
      kind: 'ink',
      d: 'M 162 212 C 162 234, 159 246, 146 254 C 122 264, 96 270, 88 296 L 86 312 L 274 312 L 272 296 C 264 270, 238 264, 214 254 C 201 246, 198 234, 198 212',
      strokeWidth: 1.9
    },
    {
      step: 0,
      kind: 'detail',
      d: 'M 154 276 Q 168 279 175 284 M 206 276 Q 192 279 185 284',
      strokeWidth: 1.2,
      opacity: 0.55
    },
    {
      step: 0,
      kind: 'ink',
      d: getStrapsPath(narrowStraps),
      fill: '#1f2937',
      stroke: '#0f172a',
      strokeWidth: 0.9
    }
  ];
}

function longHairBustShading(narrowStraps = false, step = 3): DrawingLesson['strokes'] {
  return [
    {
      step,
      kind: 'shade',
      d: 'M 134 148 C 134 184, 148 206, 180 220 C 212 206, 226 184, 226 148 L 226 130 L 134 130 Z',
      fill: 'url(#g-skin-soft)',
      opacity: 0.44
    },
    {
      step,
      kind: 'shade',
      d: 'M 162 212 C 162 234, 159 246, 146 254 C 122 264, 96 270, 88 296 L 86 312 L 274 312 L 272 296 C 264 270, 238 264, 214 254 C 201 246, 198 234, 198 212 Q 180 222 162 212 Z',
      fill: 'url(#g-skin-soft)',
      opacity: 0.44
    },
    {
      step,
      kind: 'shade',
      d: 'M 162 212 Q 180 224 198 212 L 198 235 Q 180 248 162 235 Z',
      fill: '#d8a39d',
      opacity: 0.44
    },
    // Reinforce crisp charcoal-black tank straps above skin tint (just like image_2.png)
    {
      step,
      kind: 'shade',
      d: getStrapsPath(narrowStraps),
      fill: '#1e293b',
      opacity: 0.94
    }
  ];
}

export const LEVEL_6_LESSONS: DrawingLesson[] = [
  {
    id: 'n6-cabello-largo-lacio',
    levelId: 'nivel-6',
    order: 21,
    title: 'Cabello Largo Lacio en Capas',
    subtitle: 'Raya al costado asimétrica, mechón barrido y cintas largas cayendo con gravedad',
    emoji: '💇‍♀️',
    category: 'pelos-largos',
    difficulty: 'Intermedio',
    durationMinutes: 13,
    materials: ['Lápices HB y 2B', 'Lápiz celeste pastel (opcional)', 'Goma lápiz', 'Hoja de dibujo'],
    viewBox: '0 0 360 360',
    steps: [
      {
        title: 'Busto anime, raya al costado y líneas de gravedad',
        instruction:
          'Con HB trazá el cráneo, la cruz guía y marcá el punto de raya corrido hacia la izquierda arriba de la cabeza. Tirá dos guías largas bajando más allá de los hombros y dibujá el busto limpio con breteles.',
        tip: 'Mover la raya apenas un poquito hacia un costado hace que el pelo largo lacio se vea muchísimo más elegante y natural.',
        action: 'suave'
      },
      {
        title: 'Masa larga cayendo en cintas lisas más allá de los hombros',
        instruction:
          'Desde la raya trazá el contorno exterior flotando sobre el cráneo y dejando caer dos grandes cortinas lisas que se abren apenas al pasar los hombros, terminando en puntas suaves y escalonadas.',
        tip: 'Mantené trazos largos y fluidos desde arriba hasta abajo, moviendo todo el brazo para que el pelo lacio no salga tembloroso.',
        action: 'normal'
      },
      {
        title: 'Mechón barrido diagonal y capas finas delante del hombro',
        instruction:
          'Desde la raya al costado cruzá un gran mechón barrido en diagonal despejando la frente hacia la sien derecha. Dividí el largo en 3 o 4 cintas suaves afinadas en punta y sumá un mechón fino cayendo adelante.',
        tip: 'Agrupá el largo en pocas cintas anchas con separaciones limpias: así se lee sedoso y liviano al instante.',
        action: 'normal'
      },
      {
        title: 'Tono anime suave y sombra profunda detrás del cuello',
        instruction:
          'Pintá la base celeste o grafito clarito en toda la melena larga. Después oscurecé con firmeza los huecos detrás del cuello y la mandíbula, y pasá una sombrita suave debajo del mechón barrido.',
        tip: 'Oscurecer el cabello que pasa por detrás del cuello hace que la cara y los hombros salten hacia adelante en 3D.',
        action: 'firme'
      },
      {
        title: 'Halo curvo de brillo sedoso y hebras sueltas',
        instruction:
          'Con goma levantá un arco limpio de brillo abrazando la coronilla (acompañando la raya al costado) y dos reflejos suaves a la altura de los hombros. Sumá un par de hebras largas livianas.',
        tip: 'En el pelo largo lacio, un segundo brillo más tenue en la zona media hace que la melena parezca seda brillante.',
        action: 'goma'
      }
    ],
    annotations: [
      {
        step: 0,
        hideFromStep: 3,
        targetX: 162,
        targetY: 76,
        labelX: 14,
        labelY: 46,
        text: 'raya al costado',
        align: 'start'
      },
      {
        step: 1,
        targetX: 254,
        targetY: 222,
        labelX: 348,
        labelY: 184,
        text: 'caída por gravedad',
        align: 'end'
      },
      {
        step: 2,
        targetX: 188,
        targetY: 118,
        labelX: 346,
        labelY: 88,
        text: 'mechón barrido',
        align: 'end'
      }
    ],
    strokes: [
      ...longHairBustGuides(162, 76),
      {
        step: 0,
        kind: 'guide',
        d: 'M 114 146 C 110 212, 102 274, 96 328 M 246 146 C 250 212, 258 274, 264 328',
        hideFromStep: 3
      },
      ...longHairBustInk(true),
      // Step 1: sleek asymmetrical long straight hair outer silhouette (image_2 "CABELLO LARGO" + image_3 #1)
      {
        step: 1,
        kind: 'ink',
        d: 'M 162 72 C 128 74, 114 104, 112 152 C 110 214, 102 274, 92 318 C 106 312, 118 306, 130 314'
      },
      {
        step: 1,
        kind: 'ink',
        d: 'M 162 72 C 208 66, 242 94, 246 150 C 250 212, 258 274, 268 318 C 254 312, 242 306, 230 314'
      },
      // Step 2: asymmetrical diagonal side-swept forehead bangs + layered sleek ribbons
      {
        step: 2,
        kind: 'ink',
        d: 'M 164 76 C 180 98, 206 116, 226 142 C 228 170, 228 224, 230 314'
      },
      {
        step: 2,
        kind: 'ink',
        d: 'M 162 76 C 154 102, 146 126, 134 152 C 132 198, 132 258, 130 314'
      },
      {
        step: 2,
        kind: 'ink',
        d: 'M 182 94 C 168 118, 152 136, 134 148 M 136 226 C 138 262, 134 290, 124 310 M 234 154 C 238 208, 242 264, 248 310',
        strokeWidth: 1.75
      },
      {
        step: 2,
        kind: 'detail',
        d: 'M 150 86 C 130 116, 122 184, 116 302 M 122 164 C 118 224, 112 276, 104 312 M 204 82 C 232 106, 238 176, 244 298 M 242 182 C 246 232, 252 278, 256 312',
        strokeWidth: 1.2,
        opacity: 0.72
      },
      // Step 3: soft bust skin + black straps + pastel ice-blue long hair fill + deep behind-neck shadows
      ...longHairBustShading(true, 3),
      {
        step: 3,
        kind: 'shade',
        d: 'M 162 72 C 128 74, 114 104, 112 152 C 110 214, 102 274, 92 318 C 106 312, 118 306, 130 314 C 132 258, 132 198, 134 152 C 150 136, 166 118, 180 96 C 196 112, 212 124, 226 142 C 228 170, 228 224, 230 314 C 242 306, 254 312, 268 318 C 258 274, 250 212, 246 150 C 242 94, 208 66, 162 72 Z',
        fill: 'url(#g-anime-hair)',
        opacity: 0.62
      },
      {
        step: 3,
        kind: 'shade',
        d: 'M 134 186 C 142 206, 152 214, 162 218 L 160 246 C 150 254, 138 258, 132 264 Z M 226 186 C 218 206, 208 214, 198 218 L 200 246 C 210 254, 222 258, 228 264 Z',
        fill: 'url(#g-anime-hair-shadow)',
        opacity: 0.64
      },
      {
        step: 3,
        kind: 'shade',
        d: 'M 136 148 C 154 134, 168 114, 178 100 C 194 112, 210 124, 224 142 C 208 130, 192 118, 176 108 C 166 124, 152 142, 136 156 Z',
        fill: 'url(#g-anime-hair-shadow)',
        opacity: 0.25,
        soft: true
      },
      {
        step: 3,
        kind: 'detail',
        d: 'M 162 76 C 144 106, 128 158, 126 266 M 176 80 C 204 94, 232 132, 236 264',
        strokeWidth: 1.15,
        opacity: 0.66
      },
      // Step 4: curved silky halo + lower sheen glints + delicate stray strands
      {
        step: 4,
        kind: 'highlight',
        d: 'M 122 124 C 142 96, 196 86, 236 122 C 202 100, 148 108, 122 124 Z',
        fill: '#ffffff',
        opacity: 0.88
      },
      {
        step: 4,
        kind: 'highlight',
        d: 'M 106 238 Q 116 232 128 242 M 232 242 Q 244 232 254 238',
        strokeWidth: 4.2,
        opacity: 0.82,
        soft: true
      },
      {
        step: 4,
        kind: 'detail',
        d: 'M 106 206 Q 94 252 88 296 M 254 206 Q 266 252 272 296',
        strokeWidth: 1.1,
        opacity: 0.6
      }
    ]
  },
  {
    id: 'n6-coletas-altas-bajas',
    levelId: 'nivel-6',
    order: 22,
    title: 'Coletas Altas (Twintails) y Caída Fluida',
    subtitle: 'Puntos de agarre arriba de las orejas, líneas de tensión y colitas largas afinadas',
    emoji: '🎀',
    category: 'pelos-largos',
    difficulty: 'Avanzado',
    durationMinutes: 14,
    materials: ['Lápices HB y 2B', 'Lápiz celeste pastel (opcional)', 'Goma lápiz', 'Hoja de dibujo'],
    viewBox: '0 0 360 360',
    steps: [
      {
        title: 'Busto anime, puntos de agarre altos y caída guía',
        instruction:
          'Con HB trazá el cráneo, la línea central y marcá dos circulitos bien arriba de las orejas para las colitas. Desde cada agarre lanzá una curva suave cayendo hacia afuera hasta abajo de los hombros, y completá el busto.',
        tip: 'Pensá cada colita como una fuente chiquita: primero sube un poquito al salir de la gomita y recién después cae con gravedad.',
        action: 'suave'
      },
      {
        title: 'Casquete liso, colitas atadas y cintas largas con vuelo',
        instruction:
          'Dibujá el arco liso de la coronilla hasta los agarres, agregá las gomitas y trazá cada coleta como una cinta larga que nace finita en el nudo, se ensancha apenas al bajar y termina en puntas suaves que giran hacia adentro.',
        tip: 'Que la coleta salga estrecha del agarre y se abra con suavidad hacia abajo le da peso y movimiento real.',
        action: 'normal'
      },
      {
        title: 'Flequillo suave en puntas, líneas de tensión y capas',
        instruction:
          'Dibujá un flequillo natural con mechones curvos de distintos largos (uno central más largo y laterales suaves) más dos mechas abrazando las mejillas. Sumá líneas de tensión viajando hacia las gomitas.',
        tip: 'Las líneas que tiran desde la coronilla hacia las gomitas hacen que se note de verdad que el pelo está atado tirante.',
        action: 'normal'
      },
      {
        title: 'Sombreado en el nudo de agarre y capas traseras',
        instruction:
          'Pasá la base celeste o grafito suave sobre la cabeza y las dos coletas. Oscurecé justo donde el pelo se aprieta junto a cada gomita, las cintas internas de cada coleta y la sombra bajo el flequillo.',
        tip: 'El pliegue apretado justo debajo de cada gomita siempre es más oscuro: ¡ese detalle da volumen 3D inmediato!',
        action: 'firme'
      },
      {
        title: 'Brillo en la coronilla, reflejos en las coletas y pelitos',
        instruction:
          'Con goma levantá un halo de brillo curvo arriba de la cabeza y reflejos horizontales suaves en la mitad de cada coleta. Terminá con 2 o 3 pelitos livianos flotando en las puntas.',
        tip: 'Los pelitos finitos que acompañan la curva de las coletas transmiten frescura y movimiento anime.',
        action: 'goma'
      }
    ],
    annotations: [
      {
        step: 0,
        hideFromStep: 3,
        targetX: 115,
        targetY: 110,
        labelX: 14,
        labelY: 58,
        text: 'punto de agarre',
        align: 'start'
      },
      {
        step: 2,
        targetX: 214,
        targetY: 94,
        labelX: 346,
        labelY: 52,
        text: 'tensión hacia la colita',
        align: 'end'
      },
      {
        step: 1,
        targetX: 74,
        targetY: 186,
        labelX: 12,
        labelY: 158,
        text: 'caída afinada',
        align: 'start'
      },
      {
        step: 2,
        targetX: 282,
        targetY: 314,
        labelX: 180,
        labelY: 344,
        text: 'puntas con vuelo',
        align: 'middle'
      }
    ],
    strokes: [
      ...longHairBustGuides(180, 78),
      {
        step: 0,
        kind: 'guide',
        d: `${circlePath(115, 110, 7)} ${circlePath(245, 110, 7)} M 115 110 C 86 106, 76 206, 58 324 M 245 110 C 274 106, 284 206, 302 324`,
        hideFromStep: 3
      },
      ...longHairBustInk(false),
      // Step 1: crown cap + elastic ties + iconic long anime twintails (image_2 "COLETAS")
      {
        step: 1,
        kind: 'ink',
        d: 'M 120 112 C 128 84, 152 74, 180 74 C 208 74, 232 84, 240 112'
      },
      {
        step: 1,
        kind: 'ink',
        d: `${ellipsePath(115, 110, 5.5, 9)} ${ellipsePath(245, 110, 5.5, 9)}`,
        fill: '#fffdf8',
        strokeWidth: 1.9
      },
      {
        step: 1,
        kind: 'ink',
        d: 'M 113 102 C 94 90, 82 114, 78 156 C 72 216, 62 276, 48 322 C 66 322, 82 314, 96 298 C 102 310, 112 314, 120 308 C 108 302, 102 290, 98 264 C 98 218, 102 162, 114 118'
      },
      {
        step: 1,
        kind: 'ink',
        d: 'M 247 102 C 266 90, 278 114, 282 156 C 288 216, 298 276, 312 322 C 294 322, 278 314, 264 298 C 258 310, 248 314, 240 308 C 252 302, 258 290, 262 264 C 262 218, 258 162, 246 118'
      },
      // Step 2: natural curved wispy bangs + cheek locks + tension lines + secondary twintail ribbons
      {
        step: 2,
        kind: 'ink',
        d: 'M 134 126 C 126 154, 130 182, 142 198 C 142 178, 144 156, 150 134 M 148 112 C 146 138, 150 156, 158 166 C 164 150, 166 132, 168 114 M 168 106 C 168 142, 174 162, 180 174 C 186 162, 192 142, 192 106 M 192 114 C 194 132, 196 150, 202 166 C 210 156, 214 138, 212 112 M 210 134 C 216 156, 218 178, 218 198 C 230 182, 234 154, 226 126'
      },
      {
        step: 2,
        kind: 'ink',
        d: 'M 104 116 C 92 170, 88 232, 96 298 M 256 116 C 268 170, 272 232, 264 298',
        strokeWidth: 1.65
      },
      {
        step: 2,
        kind: 'detail',
        d: 'M 176 76 Q 146 84 122 106 M 174 88 Q 148 94 124 112 M 184 76 Q 214 84 238 106 M 186 88 Q 212 94 236 112 M 96 114 C 84 168, 76 242, 64 310 M 264 114 C 276 168, 284 242, 296 310',
        strokeWidth: 1.2,
        opacity: 0.74
      },
      // Step 3: soft bust skin + black straps + pastel blue twintails fill + tie pinch & recessed ribbon shadows
      ...longHairBustShading(false, 3),
      {
        step: 3,
        kind: 'shade',
        d: 'M 120 112 C 128 84, 152 74, 180 74 C 208 74, 232 84, 240 112 L 226 126 C 232 154, 230 180, 218 198 C 218 176, 216 154, 210 136 Q 206 156 202 166 Q 196 146 192 132 Q 186 158 180 174 Q 174 158 168 132 Q 164 146 158 166 Q 154 156 150 136 C 144 154, 142 176, 142 198 C 130 180, 128 154, 134 126 Z',
        fill: 'url(#g-anime-hair)',
        opacity: 0.58
      },
      {
        step: 3,
        kind: 'shade',
        d: 'M 113 102 C 94 90, 82 114, 78 156 C 72 216, 62 276, 48 322 C 66 322, 82 314, 96 298 C 102 310, 112 314, 120 308 C 108 302, 102 290, 98 264 C 98 218, 102 162, 114 118 Z M 247 102 C 266 90, 278 114, 282 156 C 288 216, 298 276, 312 322 C 294 322, 278 314, 264 298 C 258 310, 248 314, 240 308 C 252 302, 258 290, 262 264 C 262 218, 258 162, 246 118 Z',
        fill: 'url(#g-anime-hair)',
        opacity: 0.6
      },
      {
        step: 3,
        kind: 'shade',
        d: 'M 112 104 C 102 114, 96 134, 96 158 C 104 142, 108 128, 114 118 Z M 248 104 C 258 114, 264 134, 264 158 C 256 142, 252 128, 246 118 Z',
        fill: 'url(#g-anime-hair-shadow)',
        opacity: 0.64
      },
      {
        step: 3,
        kind: 'shade',
        d: 'M 96 196 L 98 264 C 100 284, 104 296, 112 306 C 98 312, 88 310, 82 304 C 90 264, 94 230, 96 196 Z M 264 196 L 262 264 C 260 284, 256 296, 248 306 C 262 312, 272 310, 278 304 C 270 264, 266 230, 264 196 Z',
        fill: 'url(#g-anime-hair-shadow)',
        opacity: 0.52
      },
      {
        step: 3,
        kind: 'shade',
        d: 'M 150 158 Q 180 178 210 158 Q 180 184 150 158 Z',
        fill: 'url(#g-anime-hair-shadow)',
        opacity: 0.24,
        soft: true
      },
      {
        step: 3,
        kind: 'detail',
        d: 'M 94 120 C 86 178, 80 242, 74 302 M 266 120 C 274 178, 280 242, 286 302',
        strokeWidth: 1.15,
        opacity: 0.68
      },
      // Step 4: crisp crown highlight + twintail specular glints + breezy strands
      {
        step: 4,
        kind: 'highlight',
        d: 'M 136 112 C 154 94, 206 94, 224 112 C 206 102, 154 102, 136 112 Z',
        fill: '#ffffff',
        opacity: 0.88
      },
      {
        step: 4,
        kind: 'highlight',
        d: 'M 76 184 Q 86 178 96 186 M 66 260 Q 76 254 88 262 M 264 186 Q 274 178 284 184 M 272 262 Q 284 254 294 260',
        strokeWidth: 4.2,
        opacity: 0.86,
        soft: true
      },
      {
        step: 4,
        kind: 'detail',
        d: 'M 74 144 Q 60 184 56 232 M 286 144 Q 300 184 304 232',
        strokeWidth: 1.1,
        opacity: 0.6
      }
    ]
  },
  {
    id: 'n6-cebollas-rodete',
    levelId: 'nivel-6',
    order: 23,
    title: 'Cebollas Dobles y Fleco Cuadrado',
    subtitle: 'Dos rodetes despeinados con mechones sueltos, fleco recto y mechas que enmarcan',
    emoji: '🍡',
    category: 'pelos-largos',
    difficulty: 'Avanzado',
    durationMinutes: 14,
    materials: ['Lápices HB y 2B', 'Lápiz celeste pastel (opcional)', 'Goma lápiz', 'Hoja de dibujo'],
    viewBox: '0 0 360 360',
    steps: [
      {
        title: 'Busto anime y esferas guía de los dos rodetes',
        instruction:
          'Con HB trazá el cráneo, la cruz central y dos círculos gorditos apoyados arriba a los costados para las "cebollas" (rodetes dobles). Marcá también dos guías verticales bajando por los costados del rostro y completá el busto.',
        tip: 'Apoyar los rodetes bien cerquita del borde de la cabeza hace que se sientan parte del peinado y no flotando lejos.',
        action: 'suave'
      },
      {
        title: 'Casquete suave y silueta mullida de las cebollas',
        instruction:
          'Dibujá la curva limpia de la cabeza y envolvé cada esfera guía con gajos curvos y esponjosos en vez de un círculo rígido, formando dos rodetes despeinados llenos de volumen.',
        tip: 'Romper el borde del círculo con 2 o 3 ondas suaves convierte una "pelotita" plana en un rodete de pelo real.',
        action: 'normal'
      },
      {
        title: 'Fleco cuadrado recto, mechas largas y cintas sueltas',
        instruction:
          'Trazá el fleco cuadrado bien horizontal con 3 aberturas finas, dejá caer dos mechones largos y curvos enmarcando la mandíbula y sacá mechoncitos finos y curvos abrazando y escapando alrededor de cada rodete.',
        tip: 'Los mechones sueltos del rodete despeinado siempre siguen una curva suave y se afinan como cintas, ¡nunca como espinas rígidas!',
        action: 'normal'
      },
      {
        title: 'Sombreado en la unión de los rodetes y bajo el fleco',
        instruction:
          'Aplicá la base celeste o gris clarito sobre todo el peinado (incluyendo los mechones sueltos). Oscurecé la unión donde cada rodete se apoya en la cabeza, la panza inferior de las cebollas y la franja bajo el fleco recto.',
        tip: 'La sombra en el pliegue donde nace cada rodete lo despega de la cabeza y le da volumen esférico 3D.',
        action: 'firme'
      },
      {
        title: 'Brillos redondos en los rodetes y hebras livianas',
        instruction:
          'Con la goma levantá un brillo curvo arriba de cada rodete y una banda limpia a lo ancho del fleco cuadrado. Terminá con pelitos finos en espiral alrededor de las cebollas.',
        tip: 'Un brillo en arco sobre cada rodete confirma su forma redonda al instante.',
        action: 'goma'
      }
    ],
    annotations: [
      {
        step: 0,
        hideFromStep: 3,
        targetX: 108,
        targetY: 102,
        labelX: 14,
        labelY: 38,
        text: 'esfera base del rodete',
        align: 'start'
      },
      {
        step: 2,
        targetX: 282,
        targetY: 88,
        labelX: 346,
        labelY: 38,
        text: 'mechones sueltos',
        align: 'end'
      },
      {
        step: 2,
        targetX: 180,
        targetY: 148,
        labelX: 346,
        labelY: 188,
        text: 'fleco cuadrado',
        align: 'end'
      },
      {
        step: 2,
        targetX: 138,
        targetY: 222,
        labelX: 14,
        labelY: 224,
        text: 'mechas que enmarcan',
        align: 'start'
      }
    ],
    strokes: [
      ...longHairBustGuides(180, 82),
      {
        step: 0,
        kind: 'guide',
        d: `${circlePath(108, 104, 26)} ${circlePath(252, 104, 26)} M 136 146 L 142 238 M 224 146 L 218 238`,
        hideFromStep: 3
      },
      ...longHairBustInk(false),
      // Step 1: head cap + nestled twin fluffy messy buns (faithful to image_2 "CEBOLLAS / FLECO CUADRADO")
      {
        step: 1,
        kind: 'ink',
        d: 'M 130 124 C 138 90, 158 80, 180 80 C 202 80, 222 90, 230 124'
      },
      {
        step: 1,
        kind: 'ink',
        d: 'M 136 96 C 128 74, 104 70, 88 86 C 74 100, 78 124, 98 132 C 112 138, 126 130, 132 120'
      },
      {
        step: 1,
        kind: 'ink',
        d: 'M 224 96 C 232 74, 256 70, 272 86 C 286 100, 282 124, 262 132 C 248 138, 234 130, 228 120'
      },
      // Step 2: crisp square blunt bangs + long framing cheek locks + graceful curved messy-bun ribbons
      {
        step: 2,
        kind: 'ink',
        d: 'M 140 148 L 154 148 L 157 136 L 160 148 L 176 148 L 179 135 L 182 148 L 198 148 L 201 137 L 204 148 L 220 148'
      },
      {
        step: 2,
        kind: 'ink',
        d: 'M 140 124 C 134 156, 130 198, 142 238 C 146 218, 146 184, 144 148 M 220 124 C 226 156, 230 198, 218 238 C 214 218, 214 184, 216 148'
      },
      {
        step: 2,
        kind: 'ink',
        d: 'M 134 130 C 122 150, 122 172, 132 184 M 226 130 C 238 150, 238 172, 228 184',
        strokeWidth: 1.75
      },
      // Graceful curved sweeping strands off left & right messy buns (matching image_2 #6!)
      {
        step: 2,
        kind: 'ink',
        d: 'M 104 78 C 102 64, 114 56, 124 56 C 116 64, 116 74, 122 82 M 86 90 C 70 84, 62 96, 60 112 C 68 104, 76 102, 82 104 M 84 114 C 66 122, 62 142, 68 162 C 74 144, 82 134, 94 130 M 102 134 C 92 148, 92 162, 102 172 C 104 158, 110 146, 118 134',
        strokeWidth: 1.65
      },
      {
        step: 2,
        kind: 'ink',
        d: 'M 256 78 C 258 64, 246 56, 236 56 C 244 64, 244 74, 238 82 M 274 90 C 290 84, 298 96, 300 112 C 292 104, 284 102, 278 104 M 276 114 C 294 122, 298 142, 292 162 C 286 144, 278 134, 266 130 M 258 134 C 268 148, 268 162, 258 172 C 256 158, 250 146, 242 134',
        strokeWidth: 1.65
      },
      {
        step: 2,
        kind: 'detail',
        d: 'M 90 96 Q 108 82 126 94 M 86 114 Q 108 100 128 112 M 270 96 Q 252 82 234 94 M 274 114 Q 252 100 232 112 M 152 110 L 150 144 M 170 104 L 169 144 M 190 104 L 191 144 M 208 110 L 210 144',
        strokeWidth: 1.2,
        opacity: 0.74
      },
      // Step 3: soft bust skin + crisp black straps + pastel blue messy-bun & wisp shading
      ...longHairBustShading(false, 3),
      {
        step: 3,
        kind: 'shade',
        d: 'M 130 124 C 138 90, 158 80, 180 80 C 202 80, 222 90, 230 124 L 226 148 L 218 238 L 214 148 L 146 148 L 142 238 L 134 148 Z',
        fill: 'url(#g-anime-hair)',
        opacity: 0.58
      },
      {
        step: 3,
        kind: 'shade',
        d: 'M 136 96 C 128 74, 104 70, 88 86 C 74 100, 78 124, 98 132 C 112 138, 126 130, 132 120 Z M 224 96 C 232 74, 256 70, 272 86 C 286 100, 282 124, 262 132 C 248 138, 234 130, 228 120 Z',
        fill: 'url(#g-anime-hair)',
        opacity: 0.6
      },
      // Fill the messy bun loose strands with matching pastel blue so they blend organically!
      {
        step: 3,
        kind: 'shade',
        d: 'M 104 78 C 102 64, 114 56, 124 56 C 116 64, 116 74, 122 82 Z M 86 90 C 70 84, 62 96, 60 112 C 68 104, 76 102, 82 104 Z M 84 114 C 66 122, 62 142, 68 162 C 74 144, 82 134, 94 130 Z M 102 134 C 92 148, 92 162, 102 172 C 104 158, 110 146, 118 134 Z M 256 78 C 258 64, 246 56, 236 56 C 244 64, 244 74, 238 82 Z M 274 90 C 290 84, 298 96, 300 112 C 292 104, 284 102, 278 104 Z M 276 114 C 294 122, 298 142, 292 162 C 286 144, 278 134, 266 130 Z M 258 134 C 268 148, 268 162, 258 172 C 256 158, 250 146, 242 134 Z',
        fill: 'url(#g-anime-hair)',
        opacity: 0.56
      },
      {
        step: 3,
        kind: 'shade',
        d: 'M 94 116 C 108 122, 122 114, 134 98 L 132 122 C 120 134, 102 138, 88 128 Z M 266 116 C 252 122, 238 114, 226 98 L 228 122 C 240 134, 258 138, 272 128 Z',
        fill: 'url(#g-anime-hair-shadow)',
        opacity: 0.58
      },
      {
        step: 3,
        kind: 'shade',
        d: 'M 140 148 L 220 148 L 220 157 Q 180 155 140 157 Z M 136 184 L 144 190 L 142 238 L 134 210 Z M 224 184 L 216 190 L 218 238 L 226 210 Z',
        fill: 'url(#g-anime-hair-shadow)',
        opacity: 0.34,
        soft: true
      },
      // Step 4: curved highlights on buns & straight bangs + delicate curling flyaway hairs
      {
        step: 4,
        kind: 'highlight',
        d: 'M 88 92 Q 104 78 122 86 M 238 86 Q 256 78 272 92',
        strokeWidth: 4.5,
        opacity: 0.9,
        soft: true
      },
      {
        step: 4,
        kind: 'highlight',
        d: 'M 138 124 C 154 106, 206 106, 222 124 C 206 114, 154 114, 138 124 Z',
        fill: '#ffffff',
        opacity: 0.88
      },
      {
        step: 4,
        kind: 'detail',
        d: 'M 84 74 Q 72 64 82 56 M 276 74 Q 288 64 278 56 M 74 134 Q 68 152 78 164 M 286 134 Q 292 152 282 164',
        strokeWidth: 1.05,
        opacity: 0.62
      }
    ]
  },
  {
    id: 'n6-largo-ondulado-trenzas',
    levelId: 'nivel-6',
    order: 24,
    title: 'Cabello Largo Ondulado, Rulos y Trenzas',
    subtitle: 'Cascada de ondas en "S", rulos en espiral y el ritmo entrelazado en capas',
    emoji: '✨',
    category: 'pelos-largos',
    difficulty: 'Avanzado',
    durationMinutes: 15,
    materials: ['Lápices HB y 2B', 'Lápiz celeste pastel (opcional)', 'Goma moldeable o común', 'Hoja de dibujo'],
    viewBox: '0 0 360 360',
    steps: [
      {
        title: 'Busto anime y guías en "S" largas a cada lado',
        instruction:
          'Con HB trazá el cráneo, la raya central arriba y lanzá dos grandes ondas guía en forma de "S" bajando hasta pasar los hombros. Sumá una línea guía finita a la derecha para una trenza lateral y dibujá el busto.',
        tip: 'Todo peinado largo ondulado se vuelve fácil si primero dibujás el recorrido en "S" antes de pensar en los rulos.',
        action: 'suave'
      },
      {
        title: 'Silueta de cascada ondulada con volumen abajo',
        instruction:
          'Envolvé las curvas en "S" formando una melena larga y mullida que entra suavemente cerca del cuello y se abre en grandes ondas suaves cayendo sobre los hombros y el pecho.',
        tip: 'Hacé las ondas un poco más grandes y sueltas en las puntas de abajo: ¡eso le da peso romántico de anime!',
        action: 'normal'
      },
      {
        title: 'Flequillo cortina, rulos en espiral y trenza lateral',
        instruction:
          'Abrí el fleco en cortina desde la raya central abrazando las sienes. En las puntas bajas dibujá cintas girando en espiral (rulos) y sobre el lado derecho tejé una trencita fina con gajos alternados en forma de "Y".',
        tip: 'Para la trenza solo tenés que alternar gotitas a izquierda y derecha afinándolas hacia la punta, ¡como una espiguita!',
        action: 'normal'
      },
      {
        title: 'Sombreado en los valles de cada onda y detrás del cuello',
        instruction:
          'Pintá la base celeste o gris clarito sobre toda la melena y la trenza. Oscurecé el hueco detrás del cuello, la parte hundida de cada onda en "S", el interior de los rulos bajos y cada cruce de la trencita.',
        tip: 'Alternar valles oscuros y crestas claras es lo que hace que las ondas y los rulos parezcan rebotar en 3D.',
        action: 'firme'
      },
      {
        title: 'Brillos en las crestas onduladas y mechoncitos románticos',
        instruction:
          'Con goma levantá arcos de luz en la coronilla y sobre el lomo más alto de cada onda en "S". Agregá 3 o 4 rulitos sueltos livianos flotando afuera de la melena.',
        tip: 'Dejar las crestas bien luminosas frente a los valles sombreados hace que el cabello ondulado brille como seda.',
        action: 'goma'
      }
    ],
    annotations: [
      {
        step: 0,
        hideFromStep: 3,
        targetX: 102,
        targetY: 184,
        labelX: 14,
        labelY: 146,
        text: 'curva guía en S',
        align: 'start'
      },
      {
        step: 1,
        targetX: 274,
        targetY: 234,
        labelX: 350,
        labelY: 196,
        text: 'ondas largas',
        align: 'end'
      },
      {
        step: 2,
        targetX: 228,
        targetY: 186,
        labelX: 348,
        labelY: 122,
        text: 'ritmo de trenza',
        align: 'end'
      },
      {
        step: 2,
        targetX: 98,
        targetY: 294,
        labelX: 14,
        labelY: 342,
        text: 'puntas en rulo',
        align: 'start'
      }
    ],
    strokes: [
      ...longHairBustGuides(180, 76),
      {
        step: 0,
        kind: 'guide',
        d: 'M 134 98 C 102 128, 120 170, 96 208 C 76 242, 108 274, 88 322 M 226 98 C 258 128, 240 170, 264 208 C 284 242, 252 274, 272 322 M 228 150 L 228 258',
        hideFromStep: 3
      },
      ...longHairBustInk(true),
      // Step 1: lush cascading long wavy silhouette (image_2 "CABELLO LARGO / ONDULADO / RIZO")
      {
        step: 1,
        kind: 'ink',
        d: 'M 180 74 C 142 74, 118 98, 112 138 C 106 168, 92 184, 98 214 C 104 236, 76 254, 78 282 C 80 302, 90 318, 98 322 C 110 322, 118 312, 120 304 C 124 316, 132 320, 138 314'
      },
      {
        step: 1,
        kind: 'ink',
        d: 'M 180 74 C 218 74, 242 98, 248 138 C 254 168, 268 184, 262 214 C 256 236, 284 254, 282 282 C 280 302, 270 318, 262 322 C 250 322, 242 312, 240 304 C 236 316, 228 320, 222 314'
      },
      // Step 2: soft curtain bangs + layered spiral curl tips + delicate braided accent lock (image_3 #4 & #6)
      {
        step: 2,
        kind: 'ink',
        d: 'M 180 86 C 170 116, 152 136, 134 156 C 128 182, 136 204, 126 230 C 116 254, 138 272, 134 314'
      },
      {
        step: 2,
        kind: 'ink',
        d: 'M 180 86 C 190 116, 208 136, 226 156 C 232 182, 236 204, 242 230 C 248 254, 234 274, 234 314'
      },
      // Delicate curtain forehead wisps softening the hairline (image_2 #9)
      {
        step: 2,
        kind: 'ink',
        d: 'M 176 92 C 166 112, 156 128, 146 138 M 184 92 C 194 112, 204 128, 214 138',
        strokeWidth: 1.5
      },
      // Left & right overlapping lower ringlet spirals
      {
        step: 2,
        kind: 'ink',
        d: 'M 104 226 C 118 242, 94 264, 100 286 C 104 298, 118 300, 124 288 C 128 276, 116 266, 108 272 M 86 276 C 88 292, 102 304, 114 306',
        strokeWidth: 1.75
      },
      {
        step: 2,
        kind: 'ink',
        d: 'M 256 226 C 242 242, 266 264, 260 286 C 256 298, 242 300, 236 288 C 232 276, 244 266, 252 272 M 274 276 C 272 292, 258 304, 246 306',
        strokeWidth: 1.75
      },
      // Delicate braided side accent lock (interlocking teardrop/Y links along x=222..234, y=162..262)
      {
        step: 2,
        kind: 'ink',
        d: 'M 222 162 C 228 160, 234 166, 230 176 C 224 178, 220 172, 222 162 Z M 234 172 C 228 170, 222 178, 226 188 C 232 190, 236 182, 234 172 Z M 222 184 C 228 182, 234 190, 230 200 C 224 202, 220 194, 222 184 Z M 234 196 C 228 194, 222 202, 226 212 C 232 214, 236 206, 234 196 Z M 222 208 C 228 206, 234 214, 230 224 C 224 226, 220 218, 222 208 Z M 233 220 C 228 218, 223 226, 226 236 C 231 238, 235 230, 233 220 Z M 224 236 L 232 236 M 225 238 Q 222 250 230 262 Q 234 250 231 238',
        fill: '#fffdf8',
        strokeWidth: 1.55
      },
      {
        step: 2,
        kind: 'detail',
        d: 'M 164 84 C 142 104, 126 144, 114 194 M 196 84 C 218 104, 234 144, 246 194 M 120 166 C 106 196, 118 228, 98 258 M 240 166 C 254 196, 242 228, 262 258',
        strokeWidth: 1.2,
        opacity: 0.72
      },
      // Step 3: soft bust skin + black straps + pastel blue wavy mane fill + deep neck, wave & braid shadows
      ...longHairBustShading(true, 3),
      {
        step: 3,
        kind: 'shade',
        d: 'M 180 74 C 142 74, 118 98, 112 138 C 106 168, 92 184, 98 214 C 104 236, 76 254, 78 282 C 80 302, 90 318, 98 322 C 110 322, 118 312, 120 304 C 124 316, 132 320, 134 314 C 138 272, 116 254, 126 230 C 136 204, 128 182, 134 156 C 152 136, 170 116, 180 86 C 190 116, 208 136, 226 156 C 232 182, 236 204, 242 230 C 248 254, 234 274, 234 314 C 236 318, 238 312, 240 304 C 242 312, 250 322, 262 322 C 270 318, 280 302, 282 282 C 284 254, 256 236, 262 214 C 268 184, 254 168, 248 138 C 242 98, 218 74, 180 74 Z',
        fill: 'url(#g-anime-hair)',
        opacity: 0.6
      },
      {
        step: 3,
        kind: 'shade',
        d: 'M 134 188 C 144 208, 154 214, 162 218 L 160 246 C 148 256, 136 260, 128 264 L 126 230 Z M 226 188 C 216 208, 206 214, 198 218 L 200 246 C 212 256, 224 260, 232 264 L 234 230 Z',
        fill: 'url(#g-anime-hair-shadow)',
        opacity: 0.62
      },
      {
        step: 3,
        kind: 'shade',
        d: 'M 98 214 C 110 218, 122 214, 128 206 L 126 230 C 114 238, 102 234, 98 214 Z M 82 286 C 94 294, 110 296, 122 288 L 114 306 Q 98 318 86 312 Z M 262 214 C 250 218, 238 214, 232 206 L 234 230 C 246 238, 258 234, 262 214 Z M 278 286 C 266 294, 250 296, 238 288 L 246 306 Q 262 318 274 312 Z',
        fill: 'url(#g-anime-hair-shadow)',
        opacity: 0.54
      },
      {
        step: 3,
        kind: 'shade',
        d: 'M 225 174 L 231 176 L 227 184 Z M 225 196 L 231 198 L 227 206 Z M 225 220 L 231 222 L 227 230 Z',
        fill: 'url(#g-anime-hair-shadow)',
        opacity: 0.65
      },
      {
        step: 3,
        kind: 'detail',
        d: 'M 112 184 C 102 202, 114 226, 92 252 M 248 184 C 258 202, 246 226, 268 252',
        strokeWidth: 1.15,
        opacity: 0.66
      },
      // Step 4: glowing wave-crest highlights + delicate floating curl wisps
      {
        step: 4,
        kind: 'highlight',
        d: 'M 134 114 Q 154 94 174 102 M 186 102 Q 206 94 226 114',
        strokeWidth: 4.5,
        opacity: 0.9,
        soft: true
      },
      {
        step: 4,
        kind: 'highlight',
        d: 'M 104 186 Q 112 174 124 180 M 86 266 Q 98 256 112 264 M 236 180 Q 248 174 256 186 M 248 264 Q 262 256 274 266',
        strokeWidth: 4.2,
        opacity: 0.88,
        soft: true
      },
      {
        step: 4,
        kind: 'detail',
        d: 'M 90 198 Q 76 218 82 242 M 270 198 Q 284 218 278 242 M 82 296 Q 74 310 84 322 M 278 296 Q 286 310 276 322',
        strokeWidth: 1.1,
        opacity: 0.6
      }
    ]
  }
];
