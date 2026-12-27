import type { DrawingLesson } from '../types';
import { circlePath, ellipsePath } from './svgHelpers';

export const LEVEL_9_LESSONS: DrawingLesson[] = [
  {
    id: 'n9-pose-salto-alegria',
    levelId: 'nivel-9',
    order: 33,
    title: 'Salto Dinámico de Cuerpo Entero',
    subtitle: 'Gran curva en C, rodilla recogida en el aire, brazos abiertos y sombra lejana en el suelo',
    emoji: '✨',
    category: 'poses-accion',
    difficulty: 'Avanzado',
    durationMinutes: 16,
    materials: ['Lápiz HB, 2B y 4B', 'Goma moldeable', 'Hoja de dibujo'],
    viewBox: '0 0 320 440',
    annotations: [
      {
        step: 0,
        hideFromStep: 3,
        targetX: 156,
        targetY: 162,
        labelX: 232,
        labelY: 160,
        text: 'Línea de\nacción C',
        align: 'start'
      },
      {
        step: 1,
        hideFromStep: 3,
        targetX: 102,
        targetY: 262,
        labelX: 78,
        labelY: 274,
        text: 'Rodilla\nrecogida',
        align: 'end'
      },
      {
        step: 0,
        hideFromStep: 3,
        targetX: 164,
        targetY: 414,
        labelX: 230,
        labelY: 404,
        text: 'Sombra\nlejana',
        align: 'start'
      }
    ],
    steps: [
      {
        title: 'Línea de acción en C y altura del salto',
        instruction:
          'Con HB suave trazá una gran curva en C que atraviese todo el cuerpo en el aire: desde la mano derecha estirada al cielo, por el pecho arqueado, hasta el pie trasero. Marcá las articulaciones circulares y dibujá el óvalo de sombra bien abajo en el piso.',
        tip: 'Cuanto mayor sea el espacio vacío entre los pies y la sombra del suelo, más alto se siente el salto.',
        action: 'suave'
      },
      {
        title: 'Maniquí suspendido con piernas asimétricas',
        instruction:
          'Con 2B armá la cabeza mirando hacia arriba, el torso arqueado, los brazos bien abiertos para equilibrar, la rodilla izquierda recogida bien arriba y la derecha estirada atrás con los pies en punta.',
        tip: 'Nunca dobles las dos piernas igual en un salto: una recogida y otra estirada crean una silueta llena de energía.',
        action: 'normal'
      },
      {
        title: 'Contorno fluido, manos abiertas y aire',
        instruction:
          'Definí las líneas curvas del cuerpo con seguridad, abrí bien los dedos de ambas manos celebrando el salto, y sumá dos arcos livianos debajo de los pies para mostrar el impulso.',
        tip: 'Los pies apuntando hacia abajo siguen la dirección de la gravedad y hacen el salto mucho más elegante.',
        action: 'firme'
      },
      {
        title: 'Volumen, sombra distante y brillos',
        instruction:
          'Sombreá la parte inferior del torso, brazos y piernas con `url(#g-mannequin-tone)`, pintá la sombra flotante en el piso bien suave y levantá brillos en el borde superior con goma moldeable.',
        tip: '¡Una sombra suave y chica en el suelo le avisa al ojo al instante que el personaje está volando!',
        action: 'goma'
      }
    ],
    strokes: [
      // Step 0: Sweeping C-curve Line of Action, tilted head, arched torso, wide arms, airborne legs & far ground shadow
      { step: 0, kind: 'guide', d: 'M 268 48 Q 166 108 156 184 Q 162 260 264 328', strokeWidth: 1.9, hideFromStep: 3 },
      { step: 0, kind: 'guide', d: ellipsePath(162, 70, 25, 29), hideFromStep: 3 },
      { step: 0, kind: 'guide', d: 'M 170 42 Q 178 68 164 96 M 142 64 Q 168 58 188 62', hideFromStep: 3 },
      { step: 0, kind: 'guide', d: 'M 124 122 L 190 108 M 132 214 L 188 220', strokeWidth: 1.5, hideFromStep: 3 },
      // Arms flung wide
      { step: 0, kind: 'guide', d: 'M 190 108 L 228 84 L 264 56 M 124 122 L 84 134 L 50 156', hideFromStep: 3 },
      // Airborne legs (tucked front knee + trailing back leg)
      { step: 0, kind: 'guide', d: 'M 142 218 L 102 262 L 134 326 M 178 222 L 210 286 L 252 320', hideFromStep: 3 },
      // Ball-joint circles
      { step: 0, kind: 'guide', d: circlePath(124, 122, 8.5), hideFromStep: 3 },
      { step: 0, kind: 'guide', d: circlePath(190, 108, 8.5), hideFromStep: 3 },
      { step: 0, kind: 'guide', d: circlePath(84, 134, 6.5), hideFromStep: 3 },
      { step: 0, kind: 'guide', d: circlePath(228, 84, 6.5), hideFromStep: 3 },
      { step: 0, kind: 'guide', d: circlePath(50, 156, 4.5), hideFromStep: 3 },
      { step: 0, kind: 'guide', d: circlePath(264, 56, 4.5), hideFromStep: 3 },
      { step: 0, kind: 'guide', d: circlePath(102, 262, 8), hideFromStep: 3 },
      { step: 0, kind: 'guide', d: circlePath(210, 286, 8), hideFromStep: 3 },
      { step: 0, kind: 'guide', d: circlePath(134, 326, 5.5), hideFromStep: 3 },
      { step: 0, kind: 'guide', d: circlePath(252, 320, 5.5), hideFromStep: 3 },
      // Distant ground shadow guide
      { step: 0, kind: 'guide', d: ellipsePath(164, 414, 58, 9), hideFromStep: 3 },

      // Step 1: Head looking slightly up, arched torso, wide arms & airborne mannequin legs
      {
        step: 1,
        kind: 'ink',
        d: 'M 138 66 C 140 42 154 36 168 40 C 182 44 190 56 186 78 C 182 90 172 96 152 98 C 138 88 136 78 138 66 Z',
        fill: '#fcfaf5'
      },
      { step: 1, kind: 'ink', d: 'M 137 68 Q 130 70 132 79 Q 135 82 140 80' },
      { step: 1, kind: 'detail', d: 'M 168 50 L 164 80 M 152 64 Q 168 60 182 62', strokeWidth: 1.1, opacity: 0.45 },
      // Neck & arched boxy-heart torso
      { step: 1, kind: 'ink', d: 'M 150 96 L 148 112 L 122 116 M 164 96 L 166 108 L 190 102' },
      {
        step: 1,
        kind: 'ink',
        d: 'M 130 126 Q 136 156 140 180 Q 158 188 176 182 Q 182 152 184 116',
        fill: '#fcfaf5'
      },
      { step: 1, kind: 'detail', d: circlePath(148, 144, 13.5), opacity: 0.38 },
      { step: 1, kind: 'detail', d: circlePath(172, 138, 13), opacity: 0.38 },
      // Pelvis brief
      {
        step: 1,
        kind: 'ink',
        d: 'M 140 180 Q 128 198 130 218 L 158 240 L 166 240 L 190 222 Q 186 202 176 182 Q 158 188 140 180 Z',
        fill: '#fcfaf5'
      },
      // Right arm shooting up-right
      {
        step: 1,
        kind: 'ink',
        d: 'M 190 102 Q 210 92 224 78 Q 242 66 260 52 L 268 60 Q 250 76 234 90 Q 212 108 186 118',
        fill: '#fcfaf5'
      },
      // Left arm flung wide-left
      {
        step: 1,
        kind: 'ink',
        d: 'M 122 116 Q 100 122 82 128 Q 64 138 46 152 L 54 162 Q 70 150 88 142 Q 108 138 128 132',
        fill: '#fcfaf5'
      },
      // Tucked front leg (viewer's left)
      {
        step: 1,
        kind: 'ink',
        d: 'M 130 218 Q 106 236 94 260 Q 94 276 112 298 L 128 328 L 140 324 Q 130 296 122 278 Q 116 268 112 262 Q 136 250 158 240',
        fill: '#fcfaf5'
      },
      // Trailing back leg (viewer's right)
      {
        step: 1,
        kind: 'ink',
        d: 'M 166 240 Q 182 266 202 288 Q 220 306 248 324 L 256 314 Q 236 296 222 284 Q 214 276 214 268 Q 204 242 190 222',
        fill: '#fcfaf5'
      },

      // Step 2: Open joyful hands, pointed airborne feet, subtle joints & jump arcs
      // Raised right hand open
      {
        step: 2,
        kind: 'ink',
        d: 'M 260 52 Q 266 38 274 40 Q 274 46 284 42 Q 286 48 278 52 Q 284 56 276 60 Q 272 62 268 60 Z',
        fill: '#fcfaf5'
      },
      // Flung left hand open
      {
        step: 2,
        kind: 'ink',
        d: 'M 46 152 Q 34 150 32 158 Q 38 160 32 166 Q 38 170 46 164 Q 50 164 54 162 Z',
        fill: '#fcfaf5'
      },
      // Pointed tucked foot
      {
        step: 2,
        kind: 'ink',
        d: 'M 128 328 Q 124 342 128 352 Q 138 352 144 342 Q 144 332 140 324 Z',
        fill: '#fcfaf5'
      },
      // Pointed trailing foot
      {
        step: 2,
        kind: 'ink',
        d: 'M 248 324 Q 260 332 276 334 Q 280 326 270 318 Q 262 314 256 314 Z',
        fill: '#fcfaf5'
      },
      // Subtle joints & air-motion arcs
      { step: 2, kind: 'detail', d: circlePath(102, 262, 7.5), opacity: 0.48 },
      { step: 2, kind: 'detail', d: circlePath(210, 286, 7.5), opacity: 0.48 },
      { step: 2, kind: 'detail', d: 'M 94 334 Q 112 362 146 368 M 228 340 Q 256 352 284 344', strokeWidth: 1.4, opacity: 0.58 },

      // Step 3: Shading on underside of limbs, distant floor shadow & bright highlights
      {
        step: 3,
        kind: 'shade',
        d: 'M 134 148 Q 138 168 140 180 L 176 182 Q 160 166 134 148 Z',
        fill: 'url(#g-mannequin-tone)',
        opacity: 0.45,
        soft: true
      },
      {
        step: 3,
        kind: 'shade',
        d: 'M 130 218 L 158 240 L 166 240 L 186 226 Q 162 224 130 218 Z',
        fill: 'url(#g-mannequin-tone)',
        opacity: 0.48,
        soft: true
      },
      {
        step: 3,
        kind: 'shade',
        d: 'M 98 264 Q 108 282 128 328 L 136 324 Q 124 294 114 268 Z',
        fill: 'url(#g-mannequin-tone)',
        opacity: 0.46,
        soft: true
      },
      {
        step: 3,
        kind: 'shade',
        d: 'M 176 244 Q 192 268 206 288 Q 224 306 248 324 L 252 318 Q 226 298 208 280 Q 194 260 182 242 Z',
        fill: 'url(#g-mannequin-tone)',
        opacity: 0.46,
        soft: true
      },
      // Distant ground shadow way down at y = 414!
      { step: 3, kind: 'shade', d: ellipsePath(164, 414, 56, 8.5), fill: '#334155', opacity: 0.32, soft: true },
      // Highlights on top edges catching light
      { step: 3, kind: 'highlight', d: 'M 150 44 Q 164 40 176 48 M 196 102 Q 222 86 254 58', strokeWidth: 3.2, opacity: 0.86, soft: true },
      { step: 3, kind: 'highlight', d: 'M 122 228 Q 106 242 98 258 M 190 232 Q 204 256 212 276', strokeWidth: 2.6, opacity: 0.8, soft: true }
    ]
  },
  {
    id: 'n9-pose-corriendo',
    levelId: 'nivel-9',
    order: 34,
    title: 'Carrera en Diagonal (Impulso)',
    subtitle: 'Columna inclinada hacia adelante, codos bombeando a 90° y zancada explosiva',
    emoji: '🏃‍♀️',
    category: 'poses-accion',
    difficulty: 'Avanzado',
    durationMinutes: 16,
    materials: ['Lápiz HB, 2B y 4B', 'Goma moldeable', 'Hoja de dibujo'],
    viewBox: '0 0 320 440',
    annotations: [
      {
        step: 0,
        hideFromStep: 3,
        targetX: 190,
        targetY: 148,
        labelX: 98,
        labelY: 94,
        text: 'Torso\ninclinado',
        align: 'end'
      },
      {
        step: 0,
        hideFromStep: 3,
        targetX: 244,
        targetY: 166,
        labelX: 244,
        labelY: 204,
        text: 'Codo a\n90°',
        align: 'start'
      },
      {
        step: 1,
        hideFromStep: 3,
        targetX: 66,
        targetY: 362,
        labelX: 112,
        labelY: 406,
        text: 'Empuje\ntrasero',
        align: 'start'
      }
    ],
    steps: [
      {
        title: 'Eje diagonal de velocidad y articulaciones',
        instruction:
          'Con HB trazá una diagonal fuerte desde la cabeza inclinada hasta el pie trasero que empuja: esa línea recta manda todo el impulso. Marcá los círculos articulares con los codos doblados a 90° y la rodilla delantera subiendo con fuerza.',
        tip: 'Cuanto más inclinado esté el torso hacia adelante, más rápida se siente la carrera.',
        action: 'suave'
      },
      {
        title: 'Maniquí en plena zancada',
        instruction:
          'Con 2B construí la cabeza mirando decidida hacia la derecha, el torso diagonal, el brazo cercano bombeando hacia atrás, el lejano hacia adelante, y las piernas abiertas en gran zancada.',
        tip: 'Acordate del cruce opuesto: la rodilla cercana sube adelante y el brazo cercano empuja hacia atrás.',
        action: 'normal'
      },
      {
        title: 'Contorno dinámico, puños y líneas de impulso',
        instruction:
          'Definí las líneas limpias de las piernas, los puños semicerrados de carrera, el pie trasero empujando en punta y unas pocas líneas diagonales de velocidad detrás de la espalda.',
        tip: 'Extender casi por completo la pierna trasera en línea con la columna hace que el sprint se vea profesional.',
        action: 'firme'
      },
      {
        title: 'Separación de planos, sombra y brillos',
        instruction:
          'Oscurecé con `url(#g-mannequin-tone)` el brazo y la pierna más lejanos para dar profundidad, agregá la sombra alargada en el piso y levantá brillos rápidos en la cabeza y muslo delantero.',
        tip: 'Contrastar los planos cercanos (claros) con los lejanos (sombreados) evita que la pose se confunda.',
        action: 'goma'
      }
    ],
    strokes: [
      // Step 0: Diagonal sprint thrust line, tilted head, pumping 90-deg arms, explosive stride & ball-joints
      { step: 0, kind: 'guide', d: 'M 228 60 L 184 166 L 146 232 L 62 366', strokeWidth: 1.9, hideFromStep: 3 },
      { step: 0, kind: 'guide', d: ellipsePath(216, 76, 24, 28), hideFromStep: 3 },
      { step: 0, kind: 'guide', d: 'M 228 50 Q 238 76 226 102 M 202 74 Q 226 78 240 76', hideFromStep: 3 },
      { step: 0, kind: 'guide', d: 'M 174 132 L 218 124 M 136 218 L 176 226', strokeWidth: 1.5, hideFromStep: 3 },
      // Arms: near pumps back, far pumps forward
      { step: 0, kind: 'guide', d: 'M 174 132 L 126 158 L 96 128 M 218 124 L 244 166 L 278 150', hideFromStep: 3 },
      // Legs: near drives knee forward, far pushes fully extended back
      { step: 0, kind: 'guide', d: 'M 164 226 L 228 266 L 200 344 M 142 222 L 106 294 L 64 362', hideFromStep: 3 },
      // Ball-joint circles
      { step: 0, kind: 'guide', d: circlePath(174, 132, 8.5), hideFromStep: 3 },
      { step: 0, kind: 'guide', d: circlePath(218, 124, 7.5), hideFromStep: 3 },
      { step: 0, kind: 'guide', d: circlePath(126, 158, 6.5), hideFromStep: 3 },
      { step: 0, kind: 'guide', d: circlePath(244, 166, 6), hideFromStep: 3 },
      { step: 0, kind: 'guide', d: circlePath(96, 128, 4.5), hideFromStep: 3 },
      { step: 0, kind: 'guide', d: circlePath(278, 150, 4.5), hideFromStep: 3 },
      { step: 0, kind: 'guide', d: circlePath(228, 266, 8), hideFromStep: 3 },
      { step: 0, kind: 'guide', d: circlePath(106, 294, 7.5), hideFromStep: 3 },
      { step: 0, kind: 'guide', d: circlePath(200, 344, 5.5), hideFromStep: 3 },
      { step: 0, kind: 'guide', d: circlePath(64, 362, 5.5), hideFromStep: 3 },

      // Step 1: Far arm & far leg first, then head, torso, pelvis, near leg & near arm
      // Far forward-pumping arm
      {
        step: 1,
        kind: 'ink',
        d: 'M 220 118 Q 238 140 250 166 Q 266 160 282 152 L 276 142 Q 260 150 246 156 Q 234 134 216 116',
        fill: '#fcfaf5'
      },
      // Far back-pushing leg (long diagonal extension)
      {
        step: 1,
        kind: 'ink',
        d: 'M 134 222 Q 116 258 98 292 Q 78 326 58 358 L 69 365 Q 92 336 112 308 Q 116 300 118 292 Q 138 262 156 232',
        fill: '#fcfaf5'
      },
      // Head leaning forward-right
      {
        step: 1,
        kind: 'ink',
        d: 'M 194 70 C 198 48 212 44 226 48 C 240 52 246 66 240 86 C 236 96 226 104 212 106 C 198 98 190 86 194 70 Z',
        fill: '#fcfaf5'
      },
      { step: 1, kind: 'ink', d: 'M 194 72 Q 187 72 188 81 Q 191 85 196 83' },
      { step: 1, kind: 'detail', d: 'M 228 60 L 222 90 M 212 76 Q 228 79 238 77', strokeWidth: 1.1, opacity: 0.45 },
      // Neck & forward-leaning torso
      { step: 1, kind: 'ink', d: 'M 200 98 L 190 116 L 172 126 M 214 104 L 208 118 L 220 120' },
      {
        step: 1,
        kind: 'ink',
        d: 'M 176 134 Q 166 162 154 186 Q 170 198 188 194 Q 204 166 214 134',
        fill: '#fcfaf5'
      },
      { step: 1, kind: 'detail', d: circlePath(186, 154, 13), opacity: 0.38 },
      { step: 1, kind: 'detail', d: circlePath(206, 152, 12), opacity: 0.35 },
      // Pelvis brief
      {
        step: 1,
        kind: 'ink',
        d: 'M 154 186 Q 140 202 134 222 L 158 246 L 184 234 Q 192 214 188 194 Q 170 198 154 186 Z',
        fill: '#fcfaf5'
      },
      // Near front-driving leg (high knee thrust!)
      {
        step: 1,
        kind: 'ink',
        d: 'M 152 232 Q 186 254 218 274 Q 208 308 194 342 L 206 346 Q 222 316 232 288 Q 238 274 236 262 Q 214 242 184 226',
        fill: '#fcfaf5'
      },
      // Near back-pumping arm (90-degree bend!)
      {
        step: 1,
        kind: 'ink',
        d: 'M 172 126 Q 146 138 122 152 Q 108 138 92 122 L 84 132 Q 104 152 126 168 Q 154 156 180 142',
        fill: '#fcfaf5'
      },

      // Step 2: Running fists, pushing feet, subtle joints & speed lines
      // Near back fist
      {
        step: 2,
        kind: 'ink',
        d: 'M 84 132 Q 76 124 80 116 Q 88 112 96 120 Q 98 126 92 130 Z',
        fill: '#fcfaf5'
      },
      // Far forward fist
      {
        step: 2,
        kind: 'ink',
        d: 'M 276 142 Q 288 136 294 144 Q 294 152 284 156 Q 278 156 276 150 Z',
        fill: '#fcfaf5'
      },
      // Front airborne/landing foot
      {
        step: 2,
        kind: 'ink',
        d: 'M 194 342 Q 192 356 198 364 Q 216 368 228 360 Q 222 352 206 346 Z',
        fill: '#fcfaf5'
      },
      // Back pushing toe-off foot
      {
        step: 2,
        kind: 'ink',
        d: 'M 58 358 Q 44 366 40 378 Q 48 386 64 380 Q 70 374 69 365 Z',
        fill: '#fcfaf5'
      },
      { step: 2, kind: 'detail', d: circlePath(228, 266, 7.5), opacity: 0.48 },
      { step: 2, kind: 'detail', d: circlePath(106, 294, 7), opacity: 0.42 },
      { step: 2, kind: 'detail', d: circlePath(126, 158, 6), opacity: 0.48 },
      // Speed / momentum lines
      { step: 2, kind: 'detail', d: 'M 54 114 L 84 108 M 42 204 L 88 196 M 32 302 L 72 294', strokeWidth: 1.4, opacity: 0.52 },

      // Step 3: Depth shading on far limbs, torso shadow, elongated ground shadow & highlights
      {
        step: 3,
        kind: 'shade',
        d: 'M 220 118 Q 238 140 250 166 Q 266 160 282 152 L 276 142 Q 260 150 246 156 Q 234 134 216 116 Z',
        fill: 'url(#g-mannequin-tone)',
        opacity: 0.56,
        soft: true
      },
      {
        step: 3,
        kind: 'shade',
        d: 'M 134 222 Q 116 258 98 292 Q 78 326 58 358 L 69 365 Q 92 336 112 308 Q 116 300 118 292 Q 138 262 156 232 Z',
        fill: 'url(#g-mannequin-tone)',
        opacity: 0.62,
        soft: true
      },
      {
        step: 3,
        kind: 'shade',
        d: 'M 154 186 Q 170 198 188 194 L 184 234 L 158 246 L 134 222 Q 144 202 154 186 Z',
        fill: 'url(#g-mannequin-tone)',
        opacity: 0.34,
        soft: true
      },
      {
        step: 3,
        kind: 'shade',
        d: 'M 152 232 Q 186 254 218 274 L 222 264 Q 190 244 162 228 Z',
        fill: 'url(#g-mannequin-tone)',
        opacity: 0.36,
        soft: true
      },
      { step: 3, kind: 'shade', d: ellipsePath(142, 392, 92, 9), fill: '#334155', opacity: 0.32, soft: true },
      { step: 3, kind: 'highlight', d: 'M 206 54 Q 222 50 232 60 M 184 232 Q 208 246 226 262', strokeWidth: 3.2, opacity: 0.86, soft: true },
      { step: 3, kind: 'highlight', d: 'M 164 134 L 128 152 M 224 282 Q 214 312 204 338', strokeWidth: 2.5, opacity: 0.78, soft: true }
    ]
  },
  {
    id: 'n9-pose-giro-cabello',
    levelId: 'nivel-9',
    order: 35,
    title: 'Giro Elegante con Cabello en Movimiento',
    subtitle: 'Torsión en la cintura, brazos livianos y cabello anime largo volando en curva S',
    emoji: '🌀',
    category: 'poses-accion',
    difficulty: 'Avanzado',
    durationMinutes: 17,
    materials: ['Lápiz HB y 2B', 'Lápiz celeste pastel (opcional)', 'Goma moldeable'],
    viewBox: '0 0 320 440',
    annotations: [
      {
        step: 0,
        hideFromStep: 3,
        targetX: 162,
        targetY: 180,
        labelX: 234,
        labelY: 196,
        text: 'Torsión en\ncintura',
        align: 'start'
      },
      {
        step: 2,
        hideFromStep: 4,
        targetX: 64,
        targetY: 204,
        labelX: 62,
        labelY: 268,
        text: 'Pelo en\narco S',
        align: 'middle'
      },
      {
        step: 1,
        hideFromStep: 4,
        targetX: 174,
        targetY: 404,
        labelX: 228,
        labelY: 392,
        text: 'Pie de\npivote',
        align: 'start'
      }
    ],
    steps: [
      {
        title: 'Espiral de torsión y curva guía del cabello',
        instruction:
          'Con HB suave trazá el eje vertical con una curva de giro en la cintura: los hombros rotan hacia adelante-derecha mientras la cadera gira hacia la izquierda. Sumá una gran curva en S saliendo de la cabeza para el vuelo del cabello.',
        tip: 'Girar el torso y la cadera en direcciones distintas le da elegancia de bailarina a cualquier personaje.',
        action: 'suave'
      },
      {
        title: 'Maniquí en torsión y pie de pivote',
        instruction:
          'Con 2B dibujá la cabeza mirando con gracia hacia adelante, los brazos livianos abriéndose como cintas, la cintura afinada por el giro y la pierna derecha actuando como pivote mientras la izquierda roza el suelo.',
        tip: 'Mantené las manos sueltas y con dedos suaves: en un giro, las muñecas acompañan el movimiento con retraso.',
        action: 'normal'
      },
      {
        title: 'Gran masa de cabello en arco S',
        instruction:
          'Envolvé la cabeza dejando volumen sobre el cráneo, trazá un flequillo ligero en puntas y dibujá los mechones largos abriéndose en una cinta en S que barre detrás del hombro izquierdo.',
        tip: 'El cabello siempre llega un segundo tarde en un giro: eso hace que vuele hacia el lado opuesto de la rotación.',
        action: 'normal'
      },
      {
        title: 'Tono celeste anime y sombras del giro',
        instruction:
          'Pintá el cabello con `url(#g-anime-hair)` y agregá sombras frescas con `url(#g-anime-hair-shadow)` en los mechones internos y detrás del cuello. Sumá volumen `url(#g-mannequin-tone)` al maniquí.',
        tip: 'Oscurecer la capa interna del pelo que pasa por detrás del cuerpo crea al instante profundidad y movimiento.',
        action: 'firme'
      },
      {
        title: 'Hebras sueltas, halo de giro y brillos',
        instruction:
          'Agregá mechoncitos finos sueltos siguiendo la curva del viento, un arco suave de giro alrededor del pie de pivote y brillos luminosos en el arco superior del cabello.',
        tip: '¡Tres o cuatro hebras finas despegadas del bloque principal le dan vida mágica al cabello en movimiento!',
        action: 'goma'
      }
    ],
    strokes: [
      // Step 0: Twisting spine, counter-rotated shoulders/hips, graceful arms, pivot legs & S-arc hair guide
      { step: 0, kind: 'guide', d: 'M 170 34 Q 178 118 162 180 Q 152 246 174 396', strokeWidth: 1.8, hideFromStep: 3 },
      { step: 0, kind: 'guide', d: ellipsePath(170, 66, 25, 29), hideFromStep: 3 },
      { step: 0, kind: 'guide', d: 'M 136 122 L 198 114 M 130 212 L 188 220', strokeWidth: 1.5, hideFromStep: 3 },
      // Spiral waist twist indicator
      { step: 0, kind: 'guide', d: 'M 138 168 Q 162 182 184 172', strokeWidth: 1.3, hideFromStep: 3 },
      // Sweeping S-arc hair motion guide
      { step: 0, kind: 'guide', d: 'M 164 42 Q 112 52 94 126 Q 82 186 48 228', strokeWidth: 1.7, hideFromStep: 4 },
      // Arms & legs skeleton
      { step: 0, kind: 'guide', d: 'M 136 122 L 100 152 L 72 126 M 198 114 L 236 146 L 266 174', hideFromStep: 3 },
      { step: 0, kind: 'guide', d: 'M 174 222 L 176 314 L 174 392 M 142 220 L 134 308 L 116 386', hideFromStep: 3 },
      // Ball-joint circles
      { step: 0, kind: 'guide', d: circlePath(136, 122, 8), hideFromStep: 3 },
      { step: 0, kind: 'guide', d: circlePath(198, 114, 8), hideFromStep: 3 },
      { step: 0, kind: 'guide', d: circlePath(100, 152, 6), hideFromStep: 3 },
      { step: 0, kind: 'guide', d: circlePath(236, 146, 6), hideFromStep: 3 },
      { step: 0, kind: 'guide', d: circlePath(72, 126, 4.5), hideFromStep: 3 },
      { step: 0, kind: 'guide', d: circlePath(266, 174, 4.5), hideFromStep: 3 },
      { step: 0, kind: 'guide', d: circlePath(176, 314, 7.5), hideFromStep: 3 },
      { step: 0, kind: 'guide', d: circlePath(134, 308, 7.5), hideFromStep: 3 },
      { step: 0, kind: 'guide', d: circlePath(174, 392, 5.5), hideFromStep: 3 },
      { step: 0, kind: 'guide', d: circlePath(116, 386, 5.5), hideFromStep: 3 },

      // Step 2 back hair mass placed in Step 2/3, so let's build Step 1 mannequin cleanly first!
      // Step 1: Head, twisting torso, graceful arms, pivot & trailing legs
      {
        step: 1,
        kind: 'ink',
        d: 'M 146 66 C 146 42 158 36 172 36 C 186 36 196 46 195 68 C 194 82 186 90 170 96 C 154 90 146 80 146 66 Z',
        fill: '#fcfaf5'
      },
      { step: 1, kind: 'detail', d: 'M 176 52 L 174 82 M 160 68 Q 176 70 190 67', strokeWidth: 1.1, opacity: 0.42 },
      // Neck & twisting boxy-heart torso
      { step: 1, kind: 'ink', d: 'M 162 94 L 160 110 L 134 116 M 176 94 L 178 108 L 200 108' },
      {
        step: 1,
        kind: 'ink',
        d: 'M 142 124 Q 146 154 146 180 Q 164 188 180 180 Q 186 150 192 120',
        fill: '#fcfaf5'
      },
      { step: 1, kind: 'detail', d: circlePath(158, 144, 13), opacity: 0.36 },
      { step: 1, kind: 'detail', d: circlePath(182, 140, 13), opacity: 0.36 },
      // Pelvis rotated opposite
      {
        step: 1,
        kind: 'ink',
        d: 'M 146 180 Q 134 198 130 214 L 158 242 L 166 242 L 190 220 Q 188 200 180 180 Q 164 188 146 180 Z',
        fill: '#fcfaf5'
      },
      // Left graceful arm lifting softly
      {
        step: 1,
        kind: 'ink',
        d: 'M 134 116 Q 114 132 96 146 Q 84 136 74 122 L 66 130 Q 82 146 100 160 Q 120 146 140 132',
        fill: '#fcfaf5'
      },
      {
        step: 1,
        kind: 'ink',
        d: 'M 66 130 Q 56 122 54 112 Q 62 110 66 116 Q 68 110 74 114 Q 76 120 74 122 Z',
        fill: '#fcfaf5'
      },
      // Right graceful arm floating outward
      {
        step: 1,
        kind: 'ink',
        d: 'M 200 108 Q 220 124 240 142 Q 254 156 270 170 L 262 178 Q 246 164 232 152 Q 214 138 192 124',
        fill: '#fcfaf5'
      },
      {
        step: 1,
        kind: 'ink',
        d: 'M 270 170 Q 282 176 286 186 Q 278 190 272 184 Q 266 186 262 178 Z',
        fill: '#fcfaf5'
      },
      // Trailing/sweeping leg (viewer's left)
      {
        step: 1,
        kind: 'ink',
        d: 'M 130 214 Q 124 256 126 306 Q 116 336 110 384 L 122 386 Q 130 354 140 326 Q 144 316 142 306 Q 154 270 158 242',
        fill: '#fcfaf5'
      },
      {
        step: 1,
        kind: 'ink',
        d: 'M 110 384 Q 100 396 98 406 Q 108 410 120 402 Q 124 394 122 386 Z',
        fill: '#fcfaf5'
      },
      // Pivot leg (viewer's right)
      {
        step: 1,
        kind: 'ink',
        d: 'M 166 242 Q 166 278 168 314 Q 166 346 168 392 L 180 392 Q 186 356 188 334 Q 186 320 184 312 Q 194 268 190 220',
        fill: '#fcfaf5'
      },
      {
        step: 1,
        kind: 'ink',
        d: 'M 168 392 Q 164 404 166 414 Q 180 416 188 410 Q 186 400 180 392 Z',
        fill: '#fcfaf5'
      },
      { step: 1, kind: 'detail', d: circlePath(176, 314, 7.2), opacity: 0.45 },
      { step: 1, kind: 'detail', d: circlePath(134, 308, 7.2), opacity: 0.42 },

      // Step 2: Sweeping S-arc anime hair silhouette + layered bangs framing face
      // Back sweeping S-curve ribbon (viewer's left)
      {
        step: 2,
        kind: 'ink',
        d: 'M 148 48 Q 112 52 90 102 Q 72 146 58 184 Q 44 218 38 232 Q 56 228 72 208 Q 68 234 82 246 Q 98 224 108 186 Q 118 144 134 114 Q 144 96 156 88 Z',
        fill: 'url(#g-anime-hair)'
      },
      // Secondary trailing tail curling behind right shoulder
      {
        step: 2,
        kind: 'ink',
        d: 'M 192 52 Q 214 68 214 102 Q 204 124 190 132 Q 194 104 188 86 Z',
        fill: 'url(#g-anime-hair)'
      },
      // Top crown + wispy bangs framing the face
      {
        step: 2,
        kind: 'ink',
        d: 'M 142 66 Q 138 34 170 28 Q 202 30 202 64 Q 198 84 192 94 Q 192 74 190 58 Q 182 68 176 74 Q 174 60 168 54 Q 162 66 156 76 Q 152 64 150 56 Q 146 72 146 88 Q 140 78 142 66 Z',
        fill: 'url(#g-anime-hair)'
      },

      // Step 3: Cool pastel hair shadows + mannequin shading
      {
        step: 3,
        kind: 'shade',
        d: 'M 134 114 Q 118 144 108 186 Q 98 224 82 246 Q 82 216 94 176 Q 108 134 128 98 Z',
        fill: 'url(#g-anime-hair-shadow)',
        opacity: 0.65,
        soft: true
      },
      {
        step: 3,
        kind: 'shade',
        d: 'M 148 56 Q 168 62 192 58 Q 184 74 176 74 Q 168 64 156 76 Z',
        fill: 'url(#g-anime-hair-shadow)',
        opacity: 0.55,
        soft: true
      },
      {
        step: 3,
        kind: 'shade',
        d: 'M 192 64 Q 210 82 204 116 L 190 132 Q 196 102 188 84 Z',
        fill: 'url(#g-anime-hair-shadow)',
        opacity: 0.52,
        soft: true
      },
      // Mannequin shading
      {
        step: 3,
        kind: 'shade',
        d: 'M 142 124 Q 146 154 146 180 L 160 184 Q 158 154 154 124 Z',
        fill: 'url(#g-mannequin-tone)',
        opacity: 0.42,
        soft: true
      },
      {
        step: 3,
        kind: 'shade',
        d: 'M 130 214 Q 124 256 126 306 Q 116 336 110 384 L 120 385 Q 128 346 138 310 Q 144 268 148 232 Z',
        fill: 'url(#g-mannequin-tone)',
        opacity: 0.45,
        soft: true
      },
      { step: 3, kind: 'shade', d: ellipsePath(150, 415, 52, 7.5), fill: '#334155', opacity: 0.34, soft: true },

      // Step 4: Fine flowing hair strands, twirl arc at pivot foot & luminous highlights
      {
        step: 4,
        kind: 'detail',
        d: 'M 132 60 Q 100 84 82 146 Q 68 188 52 216 M 118 82 Q 96 128 84 198 M 102 68 Q 74 102 58 144',
        strokeWidth: 1.3,
        stroke: '#334155',
        opacity: 0.72
      },
      {
        step: 4,
        kind: 'detail',
        d: 'M 64 198 Q 48 214 42 242 M 94 220 Q 98 242 110 250',
        strokeWidth: 1.2,
        stroke: '#475569',
        opacity: 0.65
      },
      // Subtle spin motion arc around pivot foot
      {
        step: 4,
        kind: 'detail',
        d: 'M 138 408 Q 168 424 206 410 M 198 394 Q 214 402 206 410',
        strokeWidth: 1.3,
        opacity: 0.55
      },
      // Glossy hair crown & S-ribbon highlights
      { step: 4, kind: 'highlight', d: 'M 152 44 Q 170 36 190 46 M 112 76 Q 92 108 78 148', strokeWidth: 3.6, opacity: 0.9, soft: true },
      { step: 4, kind: 'highlight', d: 'M 176 244 Q 182 276 180 304', strokeWidth: 2.6, opacity: 0.78, soft: true }
    ]
  },
  {
    id: 'n9-pose-escorzo-mano',
    levelId: 'nivel-9',
    order: 36,
    title: 'Pose con Mano hacia Cámara (Escorzo)',
    subtitle: 'Mano gigante en primer plano, anillos apilados en el brazo y cuerpo que se aleja en perspectiva',
    emoji: '🖐️',
    category: 'poses-accion',
    difficulty: 'Maestría',
    durationMinutes: 18,
    materials: ['Lápiz HB, 2B y 4B', 'Goma moldeable', 'Hoja de dibujo'],
    viewBox: '0 0 320 440',
    annotations: [
      {
        step: 0,
        hideFromStep: 3,
        targetX: 214,
        targetY: 140,
        labelX: 230,
        labelY: 64,
        text: 'Mano cerca\n(grande)',
        align: 'start'
      },
      {
        step: 0,
        hideFromStep: 3,
        targetX: 184,
        targetY: 178,
        labelX: 226,
        labelY: 234,
        text: 'Anillos de\nescorzo',
        align: 'start'
      },
      {
        step: 1,
        hideFromStep: 4,
        targetX: 176,
        targetY: 366,
        labelX: 218,
        labelY: 368,
        text: 'Pierna\nmás chica',
        align: 'start'
      }
    ],
    steps: [
      {
        title: 'Anillos de profundidad y escala extrema',
        instruction:
          'Con HB suave dibujá primero un gran óvalo en el frente-derecha para la mano enorme que viene hacia vos. Detrás apilá círculos cada vez más chicos (muñeca, codo, hombro) y construí el resto del maniquí más pequeño alejándose en perspectiva.',
        tip: 'En escorzo extremo, la mano cerca de la cámara puede ser ¡incluso más grande que la cabeza del personaje!',
        action: 'suave'
      },
      {
        title: 'Maniquí que se aleja detrás del brazo',
        instruction:
          'Con 2B dibujá la cabeza mirando al frente por encima del brazo, el torso inclinado hacia nosotros, el brazo izquierdo extendido atrás para equilibrar y las piernas reduciendo su tamaño hacia el fondo.',
        tip: 'Fijate que el antebrazo se acorta muchísimo porque apunta directo a tus ojos: solo asoman sus cilindros apilados.',
        action: 'normal'
      },
      {
        title: 'Mano protagonista en primer plano',
        instruction:
          'Sobre el óvalo gigante trazá la palma abierta, la base redondeada del pulgar y los cinco dedos bien separados apuntando hacia la cámara, con nudillos y yemas suaves.',
        tip: 'Dibujá la mano con líneas un poquito más gruesas que el resto del cuerpo: el grosor de línea multiplica el efecto 3D.',
        action: 'normal'
      },
      {
        title: 'Contraste de planos y sombreado de impacto',
        instruction:
          'Sombreá las partes más alejadas (brazo trasero y pierna de atrás) con tono suave y marcá sombras definidas en los pliegues de la palma, entre los dedos y debajo del antebrazo.',
        tip: 'Cuanto más cerca está un volumen de la cámara, mayor contraste tiene entre sus luces y sombras.',
        action: 'firme'
      },
      {
        title: 'Líneas de enfoque y brillos en los dedos',
        instruction:
          'Limpiá los anillos guía, sumá unas líneas sutiles de enfoque alrededor de la mano protagonista y levantá brillos limpios en las yemas de los dedos y el borde de la palma.',
        tip: '¡Dominar el escorzo de una mano hacia cámara es uno de los trucos favoritos de las portadas de manga!',
        action: 'goma'
      }
    ],
    strokes: [
      // Step 0: Giant foreground hand oval, stacked foreshortening rings (wrist -> elbow -> shoulder) & receding mannequin
      { step: 0, kind: 'guide', d: ellipsePath(214, 152, 54, 58), strokeWidth: 1.8, hideFromStep: 3 },
      // Stacked foreshortening rings!
      { step: 0, kind: 'guide', d: circlePath(198, 188, 17), strokeWidth: 1.5, hideFromStep: 3 },
      { step: 0, kind: 'guide', d: circlePath(184, 174, 14), strokeWidth: 1.5, hideFromStep: 3 },
      { step: 0, kind: 'guide', d: circlePath(166, 140, 11), strokeWidth: 1.5, hideFromStep: 3 },
      // Receding mannequin skeleton
      { step: 0, kind: 'guide', d: ellipsePath(128, 82, 23, 26), hideFromStep: 3 },
      { step: 0, kind: 'guide', d: 'M 128 56 L 130 108 M 106 82 L 150 82', hideFromStep: 3 },
      { step: 0, kind: 'guide', d: 'M 128 110 Q 126 172 132 232', strokeWidth: 1.6, hideFromStep: 3 },
      { step: 0, kind: 'guide', d: 'M 98 138 L 166 140 M 106 232 L 154 234', hideFromStep: 3 },
      // Back balancing arm & receding legs
      { step: 0, kind: 'guide', d: 'M 98 138 L 68 182 L 50 226', hideFromStep: 3 },
      { step: 0, kind: 'guide', d: 'M 114 236 L 106 312 L 102 384 M 148 236 L 164 306 L 176 368', hideFromStep: 3 },
      { step: 0, kind: 'guide', d: circlePath(98, 138, 7.5), hideFromStep: 3 },
      { step: 0, kind: 'guide', d: circlePath(68, 182, 5.5), hideFromStep: 3 },
      { step: 0, kind: 'guide', d: circlePath(50, 226, 4), hideFromStep: 3 },
      { step: 0, kind: 'guide', d: circlePath(106, 312, 7), hideFromStep: 3 },
      { step: 0, kind: 'guide', d: circlePath(164, 306, 6.2), hideFromStep: 3 },
      { step: 0, kind: 'guide', d: circlePath(102, 384, 5), hideFromStep: 3 },
      { step: 0, kind: 'guide', d: circlePath(176, 368, 4.5), hideFromStep: 3 },

      // Step 1: Receding body (smaller back leg, front planted leg, back arm, torso, head, compressed forearm)
      // Back receding leg (noticeably smaller for depth!)
      {
        step: 1,
        kind: 'ink',
        d: 'M 136 244 Q 148 278 158 306 Q 164 334 170 368 L 180 366 Q 178 336 174 316 Q 172 304 170 298 Q 166 266 156 234',
        fill: '#fcfaf5'
      },
      {
        step: 1,
        kind: 'ink',
        d: 'M 170 368 Q 168 378 172 384 Q 186 386 194 380 Q 190 372 180 366 Z',
        fill: '#fcfaf5'
      },
      // Front planted leg (viewer's left)
      {
        step: 1,
        kind: 'ink',
        d: 'M 104 234 Q 96 274 99 312 Q 94 340 97 384 L 108 384 Q 114 352 116 326 Q 116 314 114 308 Q 126 274 130 246',
        fill: '#fcfaf5'
      },
      {
        step: 1,
        kind: 'ink',
        d: 'M 97 384 Q 86 396 84 404 Q 98 408 114 404 Q 114 394 108 384 Z',
        fill: '#fcfaf5'
      },
      // Back balancing arm (smaller, receding)
      {
        step: 1,
        kind: 'ink',
        d: 'M 98 132 Q 78 154 62 180 Q 52 202 46 224 L 55 228 Q 64 206 74 184 Q 88 164 104 146',
        fill: '#fcfaf5'
      },
      {
        step: 1,
        kind: 'ink',
        d: 'M 46 224 Q 38 238 42 248 Q 48 250 54 242 Q 56 234 55 228 Z',
        fill: '#fcfaf5'
      },
      // Receding torso & pelvis
      {
        step: 1,
        kind: 'ink',
        d: 'M 104 142 Q 108 172 114 198 Q 130 204 146 198 Q 152 172 158 142',
        fill: '#fcfaf5'
      },
      {
        step: 1,
        kind: 'ink',
        d: 'M 114 198 Q 104 214 104 234 L 130 250 L 136 250 L 156 234 Q 154 214 146 198 Q 130 204 114 198 Z',
        fill: '#fcfaf5'
      },
      // Head looking straight ahead past the reaching hand
      {
        step: 1,
        kind: 'ink',
        d: 'M 105 82 C 105 60 116 54 128 54 C 140 54 151 60 151 82 C 151 94 145 102 128 110 C 111 102 105 94 105 82 Z',
        fill: '#fcfaf5'
      },
      { step: 1, kind: 'ink', d: 'M 105 82 Q 99 84 101 92 Q 104 95 108 93 M 151 82 Q 157 84 155 92 Q 152 95 148 93' },
      { step: 1, kind: 'detail', d: 'M 129 68 L 129 94 M 116 83 L 142 83', strokeWidth: 1.1, opacity: 0.45 },
      { step: 1, kind: 'ink', d: 'M 122 108 L 120 124 L 96 132 M 134 108 L 136 124 L 166 132' },
      // Foreshortened reaching upper-arm & forearm cylinders behind palm!
      {
        step: 1,
        kind: 'ink',
        d: 'M 156 132 Q 174 134 184 156 Q 198 164 212 184 Q 204 204 184 202 Q 168 196 164 178 Q 154 166 148 150',
        fill: '#fcfaf5'
      },
      { step: 1, kind: 'detail', d: 'M 164 176 Q 178 168 190 174', strokeWidth: 1.3, opacity: 0.55 },
      { step: 1, kind: 'detail', d: circlePath(106, 312, 6.8), opacity: 0.45 },
      { step: 1, kind: 'detail', d: circlePath(164, 306, 6), opacity: 0.38 },

      // Step 2: HUGE Foreground Open Hand reaching directly toward viewer! (Bolder strokeWidth: 2.5)
      {
        step: 2,
        kind: 'ink',
        d: 'M 186 202 Q 168 202 154 192 Q 148 184 158 176 Q 168 170 180 174 Q 178 158 178 144 L 170 112 Q 170 100 180 100 Q 188 100 190 112 L 196 138 L 204 98 Q 206 88 216 90 Q 224 92 222 104 L 216 138 L 234 108 Q 240 100 248 106 Q 254 112 246 124 L 230 150 L 254 132 Q 262 128 268 136 Q 272 144 260 154 L 238 174 Q 242 192 224 204 Q 206 212 186 202 Z',
        fill: '#fcfaf5',
        strokeWidth: 2.5
      },
      // Palm creases, thumb pad & finger joint lines
      {
        step: 2,
        kind: 'detail',
        d: 'M 180 174 Q 194 178 200 194 M 188 162 Q 208 156 228 164 M 196 174 Q 214 172 228 182',
        strokeWidth: 1.5,
        opacity: 0.72
      },
      {
        step: 2,
        kind: 'detail',
        d: 'M 176 122 Q 182 120 188 122 M 206 114 Q 212 112 218 114 M 234 126 Q 240 124 244 128 M 252 146 Q 256 144 260 148',
        strokeWidth: 1.2,
        opacity: 0.62
      },

      // Step 3: Depth shading (soft recessed background limbs + strong foreground hand shading)
      {
        step: 3,
        kind: 'shade',
        d: 'M 98 132 Q 78 154 62 180 Q 52 202 46 224 L 55 228 Q 64 206 74 184 Q 88 164 104 146 Z',
        fill: 'url(#g-mannequin-tone)',
        opacity: 0.56,
        soft: true
      },
      {
        step: 3,
        kind: 'shade',
        d: 'M 136 244 Q 148 278 158 306 Q 164 334 170 368 L 180 366 Q 178 336 174 316 Q 166 266 156 234 Z',
        fill: 'url(#g-mannequin-tone)',
        opacity: 0.6,
        soft: true
      },
      // Forearm shadow tucked right behind the giant hand
      {
        step: 3,
        kind: 'shade',
        d: 'M 164 178 Q 174 196 196 202 L 198 188 Q 182 180 166 168 Z',
        fill: '#475569',
        opacity: 0.48,
        soft: true
      },
      // Palm hollow & underside finger shading on foreground hand
      {
        step: 3,
        kind: 'shade',
        d: 'M 188 164 Q 208 162 228 172 Q 236 188 220 202 Q 202 208 186 200 Q 194 184 188 164 Z',
        fill: 'url(#g-mannequin-tone)',
        opacity: 0.5,
        soft: true
      },
      { step: 3, kind: 'shade', d: ellipsePath(100, 406, 22, 4.5), fill: '#334155', opacity: 0.42, soft: true },
      { step: 3, kind: 'shade', d: ellipsePath(180, 386, 18, 3.8), fill: '#64748b', opacity: 0.3, soft: true },

      // Step 4: Dramatic radial focus lines around the hand + bright fingertip highlights
      {
        step: 4,
        kind: 'detail',
        d: 'M 254 84 L 266 72 M 278 118 L 294 110 M 276 176 L 292 184 M 158 92 L 152 78',
        strokeWidth: 1.5,
        opacity: 0.55
      },
      {
        step: 4,
        kind: 'highlight',
        d: 'M 176 108 L 182 132 M 210 98 L 208 128 M 242 110 L 230 138 M 258 138 L 244 156',
        strokeWidth: 2.8,
        opacity: 0.88,
        soft: true
      },
      { step: 4, kind: 'highlight', d: 'M 158 182 Q 168 176 178 182 M 114 66 Q 126 58 138 64', strokeWidth: 3, opacity: 0.84, soft: true }
    ]
  }
];
