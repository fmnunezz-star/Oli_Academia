import type { DrawingLesson } from '../types';
import { circlePath, ellipsePath } from './svgHelpers';

export const LEVEL_8_LESSONS: DrawingLesson[] = [
  {
    id: 'n8-pose-contrapposto',
    levelId: 'nivel-8',
    order: 29,
    title: 'Pose Contrapposto (Peso en una Pierna)',
    subtitle: 'Ejes opuestos de hombros y cadera, curva en S y apoyo natural del maniquí',
    emoji: '🧍‍♀️',
    category: 'poses-base',
    difficulty: 'Intermedio',
    durationMinutes: 14,
    materials: ['Lápiz HB y 2B', 'Goma moldeable', 'Hoja de dibujo'],
    viewBox: '0 0 320 440',
    annotations: [
      {
        step: 0,
        hideFromStep: 3,
        targetX: 192,
        targetY: 112,
        labelX: 230,
        labelY: 96,
        text: 'Hombros\ninclinados',
        align: 'start'
      },
      {
        step: 0,
        hideFromStep: 3,
        targetX: 122,
        targetY: 204,
        labelX: 84,
        labelY: 202,
        text: 'Cadera\nopuesta',
        align: 'end'
      },
      {
        step: 1,
        hideFromStep: 3,
        targetX: 136,
        targetY: 314,
        labelX: 84,
        labelY: 318,
        text: 'Pierna de\napoyo',
        align: 'end'
      }
    ],
    steps: [
      {
        title: 'Línea de acción en S y ejes opuestos',
        instruction:
          'Con lápiz HB muy suave trazá la curva en S del cuerpo y la línea vertical de gravedad desde la base del cuello hasta el pie izquierdo (el de apoyo). Incliná los hombros hacia la izquierda y la cadera al revés, hacia la derecha, marcando las articulaciones con círculos.',
        tip: 'El secreto del contrapposto es que el hombro alto queda del mismo lado que la cadera baja: así el cuerpo se equilibra solo.',
        action: 'suave'
      },
      {
        title: 'Volúmenes del maniquí anime',
        instruction:
          'Con 2B armá las formas del maniquí: cabeza redondeada grande con su cruz facial, torso tipo corazón cuadrado, calzón pélvico inclinado, brazo derecho apoyado en la cintura y piernas estilizadas con rodillas y pantorrillas suaves.',
        tip: 'Fijate que los hombros son apenas un poco más anchos que la cabeza, y la mano caída llega casi hasta la mitad del muslo.',
        action: 'normal'
      },
      {
        title: 'Contorno curvo y líneas limpias',
        instruction:
          'Uní los bloques con líneas curvas sutiles: marcá las clavículas, los codos, las manos expresivas, el quiebre suave en la parte externa de cada pantorrilla y los pies en cuña bien asentados.',
        tip: 'La pierna de apoyo cae firme y recta; la relajada flexiona un poquito la rodilla y abre el pie hacia afuera.',
        action: 'firme'
      },
      {
        title: 'Sombreado del maniquí y luces suaves',
        instruction:
          'Sumá sombreado suave en el costado derecho del torso, debajo de la pelvis y en la cara interna de los muslos. Agregá una sombra firme debajo del pie de apoyo y limpiá brillos con goma moldeable.',
        tip: 'Apoyar una sombra más oscura bajo el pie que carga el peso hace que el personaje se sienta realmente parado en el piso.',
        action: 'goma'
      }
    ],
    strokes: [
      // Step 0: S-curve Line of Action, gravity plumb line, opposite shoulder/hip axes & ball-joints
      { step: 0, kind: 'guide', d: 'M 156 32 Q 168 122 152 184 Q 140 240 136 396', strokeWidth: 1.8, hideFromStep: 3 },
      { step: 0, kind: 'guide', d: 'M 156 106 L 136 414', strokeWidth: 1.1, opacity: 0.55, hideFromStep: 3 },
      { step: 0, kind: 'guide', d: 'M 118 122 L 198 110 M 114 204 L 194 222', strokeWidth: 1.6, hideFromStep: 3 },
      { step: 0, kind: 'guide', d: ellipsePath(156, 62, 26, 30), hideFromStep: 3 },
      { step: 0, kind: 'guide', d: 'M 156 34 Q 158 64 154 92 M 132 64 Q 156 68 180 62', hideFromStep: 3 },
      // Skeleton sticks
      { step: 0, kind: 'guide', d: 'M 124 121 L 112 182 L 106 238 M 192 112 L 224 162 L 190 198', hideFromStep: 3 },
      { step: 0, kind: 'guide', d: 'M 138 220 L 136 314 L 134 392 M 176 226 L 188 314 L 196 388', hideFromStep: 3 },
      // Ball-joint circles (shoulders, elbows, wrists, knees, ankles)
      { step: 0, kind: 'guide', d: circlePath(124, 121, 8.5), hideFromStep: 3 },
      { step: 0, kind: 'guide', d: circlePath(192, 112, 8.5), hideFromStep: 3 },
      { step: 0, kind: 'guide', d: circlePath(112, 182, 6.5), hideFromStep: 3 },
      { step: 0, kind: 'guide', d: circlePath(224, 162, 6.5), hideFromStep: 3 },
      { step: 0, kind: 'guide', d: circlePath(106, 238, 4.5), hideFromStep: 3 },
      { step: 0, kind: 'guide', d: circlePath(190, 198, 4.5), hideFromStep: 3 },
      { step: 0, kind: 'guide', d: circlePath(136, 314, 8), hideFromStep: 3 },
      { step: 0, kind: 'guide', d: circlePath(188, 314, 8), hideFromStep: 3 },
      { step: 0, kind: 'guide', d: circlePath(134, 392, 5.5), hideFromStep: 3 },
      { step: 0, kind: 'guide', d: circlePath(196, 388, 5.5), hideFromStep: 3 },

      // Step 1: Mannequin volumes (head, ears, neck, boxy-heart ribcage, chest circles, pelvic brief, limbs)
      {
        step: 1,
        kind: 'ink',
        d: 'M 130 62 C 130 38 142 30 156 30 C 170 30 182 38 182 62 C 182 76 176 84 156 94 C 136 84 130 76 130 62 Z',
        fill: '#fcfaf5'
      },
      { step: 1, kind: 'ink', d: 'M 130 62 Q 123 64 126 73 Q 129 77 133 75 M 182 61 Q 189 63 186 72 Q 183 76 179 74' },
      { step: 1, kind: 'detail', d: 'M 156 48 L 155 78 M 143 65 L 169 64', strokeWidth: 1.1, opacity: 0.45 },
      // Neck & shoulders
      { step: 1, kind: 'ink', d: 'M 149 91 L 148 106 L 122 114 M 163 91 L 164 104 L 194 104' },
      // Boxy-heart torso + waist
      {
        step: 1,
        kind: 'ink',
        d: 'M 130 122 Q 134 154 139 178 Q 158 186 176 180 Q 182 152 186 118',
        fill: '#fcfaf5'
      },
      { step: 1, kind: 'detail', d: circlePath(146, 142, 13.5), opacity: 0.42 },
      { step: 1, kind: 'detail', d: circlePath(172, 138, 13.5), opacity: 0.42 },
      // Pelvic brief tilted in contrapposto
      {
        step: 1,
        kind: 'ink',
        d: 'M 139 178 Q 126 196 123 212 L 155 240 L 162 241 L 190 220 Q 186 200 176 180 Q 158 188 139 178 Z',
        fill: '#fcfaf5'
      },
      // Left hanging arm (viewer's left)
      {
        step: 1,
        kind: 'ink',
        d: 'M 122 114 Q 112 146 105 182 Q 100 212 101 238 L 111 239 Q 116 212 120 184 Q 128 156 132 130',
        fill: '#fcfaf5'
      },
      // Right bent arm on hip (viewer's right)
      {
        step: 1,
        kind: 'ink',
        d: 'M 194 104 Q 212 130 232 162 Q 214 184 192 204 L 184 194 Q 202 178 216 162 Q 198 138 184 124',
        fill: '#fcfaf5'
      },
      // Supporting straight leg (viewer's left)
      {
        step: 1,
        kind: 'ink',
        d: 'M 123 212 Q 118 256 128 312 Q 122 336 125 352 Q 128 372 129 392 L 140 392 Q 144 364 148 340 Q 148 324 145 312 Q 156 276 157 240',
        fill: '#fcfaf5'
      },
      // Relaxed bent leg (viewer's right)
      {
        step: 1,
        kind: 'ink',
        d: 'M 162 241 Q 168 278 179 314 Q 182 338 186 356 Q 190 374 191 388 L 202 388 Q 206 360 204 338 Q 202 324 197 312 Q 202 266 190 220',
        fill: '#fcfaf5'
      },

      // Step 2: Clean hands, wedge feet, subtle joint ovals & anatomical accents
      // Hanging hand (viewer's left)
      {
        step: 2,
        kind: 'ink',
        d: 'M 101 238 Q 95 254 98 268 Q 103 275 109 270 Q 112 262 110 256 Q 114 260 115 252 Q 114 244 111 239',
        fill: '#fcfaf5'
      },
      // Hand on hip (viewer's right)
      {
        step: 2,
        kind: 'ink',
        d: 'M 184 194 Q 174 202 176 212 Q 184 218 193 212 Q 196 206 192 200 Z',
        fill: '#fcfaf5'
      },
      // Supporting foot (viewer's left)
      {
        step: 2,
        kind: 'ink',
        d: 'M 129 392 Q 120 404 116 412 Q 126 416 144 414 Q 146 404 140 392 Z',
        fill: '#fcfaf5'
      },
      // Relaxed angled foot (viewer's right)
      {
        step: 2,
        kind: 'ink',
        d: 'M 191 388 Q 188 400 192 408 Q 208 411 218 405 Q 214 396 202 388 Z',
        fill: '#fcfaf5'
      },
      // Subtle mannequin joint rings & clavicles
      { step: 2, kind: 'detail', d: 'M 142 112 Q 152 114 156 112 Q 162 112 174 108', strokeWidth: 1.2, opacity: 0.65 },
      { step: 2, kind: 'detail', d: circlePath(124, 121, 8), opacity: 0.45 },
      { step: 2, kind: 'detail', d: circlePath(192, 112, 8), opacity: 0.45 },
      { step: 2, kind: 'detail', d: circlePath(136, 314, 7.5), opacity: 0.5 },
      { step: 2, kind: 'detail', d: circlePath(188, 314, 7.5), opacity: 0.5 },
      { step: 2, kind: 'detail', d: ellipsePath(134, 392, 5.5, 4), opacity: 0.55 },
      { step: 2, kind: 'detail', d: ellipsePath(196, 388, 5.5, 4), opacity: 0.55 },

      // Step 3: Mannequin shading, weight-bearing cast shadow & highlights
      {
        step: 3,
        kind: 'shade',
        d: 'M 164 118 L 185 118 Q 182 152 176 180 L 160 182 Q 166 150 164 118 Z',
        fill: 'url(#g-mannequin-tone)',
        opacity: 0.52,
        soft: true
      },
      {
        step: 3,
        kind: 'shade',
        d: 'M 149 91 Q 156 96 163 91 L 164 100 Q 156 102 148 100 Z',
        fill: '#64748b',
        opacity: 0.45,
        soft: true
      },
      {
        step: 3,
        kind: 'shade',
        d: 'M 164 182 L 176 180 Q 186 200 190 220 L 162 241 L 156 238 Q 170 214 164 182 Z',
        fill: 'url(#g-mannequin-tone)',
        opacity: 0.55,
        soft: true
      },
      {
        step: 3,
        kind: 'shade',
        d: 'M 140 242 L 156 240 Q 154 276 144 312 L 136 312 Q 144 274 140 242 Z',
        fill: 'url(#g-mannequin-tone)',
        opacity: 0.45,
        soft: true
      },
      {
        step: 3,
        kind: 'shade',
        d: 'M 184 228 L 190 222 Q 202 266 197 312 Q 204 342 202 388 L 195 388 Q 196 346 189 314 Q 192 268 184 228 Z',
        fill: 'url(#g-mannequin-tone)',
        opacity: 0.5,
        soft: true
      },
      // Ground shadows (stronger under supporting foot!)
      { step: 3, kind: 'shade', d: ellipsePath(132, 415, 24, 5.5), fill: '#334155', opacity: 0.48, soft: true },
      { step: 3, kind: 'shade', d: ellipsePath(204, 409, 20, 4.5), fill: '#64748b', opacity: 0.3, soft: true },
      // Crisp kneaded-eraser highlights
      { step: 3, kind: 'highlight', d: 'M 140 42 Q 152 34 164 38 M 126 238 Q 124 268 128 296', strokeWidth: 3.2, opacity: 0.85, soft: true },
      { step: 3, kind: 'highlight', d: 'M 114 134 Q 108 164 106 188 M 132 332 Q 130 356 132 378', strokeWidth: 2.6, opacity: 0.78, soft: true }
    ]
  },
  {
    id: 'n8-pose-caminando',
    levelId: 'nivel-8',
    order: 30,
    title: 'Cuerpo Caminando con Naturalidad',
    subtitle: 'Maniquí en 3/4 dando el paso, balanceo opuesto de brazos y talón despegado',
    emoji: '🚶‍♀️',
    category: 'poses-base',
    difficulty: 'Intermedio',
    durationMinutes: 15,
    materials: ['Lápiz HB y 2B', 'Goma moldeable', 'Hoja de dibujo'],
    viewBox: '0 0 320 440',
    annotations: [
      {
        step: 0,
        hideFromStep: 3,
        targetX: 232,
        targetY: 210,
        labelX: 238,
        labelY: 170,
        text: 'Brazo\nopuesto',
        align: 'start'
      },
      {
        step: 0,
        hideFromStep: 3,
        targetX: 108,
        targetY: 382,
        labelX: 82,
        labelY: 368,
        text: 'Talón\ndespegado',
        align: 'end'
      },
      {
        step: 1,
        hideFromStep: 3,
        targetX: 218,
        targetY: 400,
        labelX: 236,
        labelY: 374,
        text: 'Paso\nadelante',
        align: 'start'
      }
    ],
    steps: [
      {
        title: 'Inclinación al frente y ritmo del paso',
        instruction:
          'Con HB suave trazá la línea del piso y una línea de acción levemente inclinada hacia la derecha. Dibujá el paso amplio: pierna cercana adelante apoyando el pie, pierna lejana atrás despegando el talón, y los brazos balanceándose en sentido opuesto.',
        tip: 'Cuando la pierna cercana va hacia adelante, el brazo cercano se va hacia atrás: ese cruce natural evita que el personaje parezca un robot.',
        action: 'suave'
      },
      {
        title: 'Maniquí en perspectiva 3/4',
        instruction:
          'Con 2B construí la cabeza grande girada en 3/4 mirando hacia donde camina, el torso suavemente inclinado, la pelvis rotada y los tubos curvos de brazos, muslos y pantorrillas.',
        tip: 'Dibujá primero las partes más alejadas (brazo y pierna de atrás) más suaves para notar qué plano queda delante.',
        action: 'normal'
      },
      {
        title: 'Contorno fluido y pie que empuja',
        instruction:
          'Definí las líneas limpias del cuerpo: el perfil curvo de la pantorrilla, las manos relajadas acompañando el balanceo, el pie delantero apoyando firme y el pie trasero doblado en la punta.',
        tip: 'Doblar los dedos del pie trasero sobre el piso da sensación inmediata de impulso hacia adelante.',
        action: 'firme'
      },
      {
        title: 'Profundidad 3D, sombras y brillos',
        instruction:
          'Sombreá más la pierna y el brazo del fondo con `url(#g-mannequin-tone)` para separarlos del primer plano. Sumá la sombra en el suelo conectando ambos pies y levantá brillos suaves con goma.',
        tip: 'Oscurecer un poquito las extremidades que están detrás hace que la caminata se lea súper clara de un vistazo.',
        action: 'goma'
      }
    ],
    strokes: [
      // Step 0: Ground line, leaning Line of Action, 3/4 head oval, stride skeleton & ball-joints
      { step: 0, kind: 'guide', d: 'M 64 408 L 264 408', strokeWidth: 1.2, opacity: 0.55, hideFromStep: 3 },
      { step: 0, kind: 'guide', d: 'M 176 34 Q 172 126 164 210 L 116 382', strokeWidth: 1.8, hideFromStep: 3 },
      { step: 0, kind: 'guide', d: ellipsePath(172, 62, 25, 29), hideFromStep: 3 },
      { step: 0, kind: 'guide', d: 'M 182 34 Q 194 62 184 90 M 156 64 Q 182 66 196 62', hideFromStep: 3 },
      { step: 0, kind: 'guide', d: 'M 142 120 L 194 114 M 146 210 L 186 208', strokeWidth: 1.5, hideFromStep: 3 },
      // Arms skeleton (near swings back, far swings forward)
      { step: 0, kind: 'guide', d: 'M 144 120 L 116 178 L 96 228 M 192 114 L 214 166 L 234 210', hideFromStep: 3 },
      // Legs skeleton (near steps forward, far pushes back)
      { step: 0, kind: 'guide', d: 'M 156 212 L 188 304 L 208 386 M 176 210 L 146 302 L 110 380', hideFromStep: 3 },
      // Ball-joint circles
      { step: 0, kind: 'guide', d: circlePath(144, 120, 8.5), hideFromStep: 3 },
      { step: 0, kind: 'guide', d: circlePath(192, 114, 7.5), hideFromStep: 3 },
      { step: 0, kind: 'guide', d: circlePath(116, 178, 6.5), hideFromStep: 3 },
      { step: 0, kind: 'guide', d: circlePath(214, 166, 6), hideFromStep: 3 },
      { step: 0, kind: 'guide', d: circlePath(96, 228, 4.5), hideFromStep: 3 },
      { step: 0, kind: 'guide', d: circlePath(234, 210, 4.5), hideFromStep: 3 },
      { step: 0, kind: 'guide', d: circlePath(188, 304, 8), hideFromStep: 3 },
      { step: 0, kind: 'guide', d: circlePath(146, 302, 7.5), hideFromStep: 3 },
      { step: 0, kind: 'guide', d: circlePath(208, 386, 5.5), hideFromStep: 3 },
      { step: 0, kind: 'guide', d: circlePath(110, 380, 5.5), hideFromStep: 3 },

      // Step 1: Far limbs first, then torso, head, near limbs
      // Far arm swinging forward
      {
        step: 1,
        kind: 'ink',
        d: 'M 192 108 Q 208 134 220 164 Q 230 186 239 208 L 229 212 Q 218 190 208 168 Q 194 146 184 126',
        fill: '#fcfaf5'
      },
      // Far pushing leg (back)
      {
        step: 1,
        kind: 'ink',
        d: 'M 158 228 Q 146 266 138 300 Q 124 334 105 378 L 116 382 Q 134 348 148 326 Q 154 314 155 302 Q 168 268 182 224',
        fill: '#fcfaf5'
      },
      // Head 3/4 facing right
      {
        step: 1,
        kind: 'ink',
        d: 'M 148 60 C 148 38 160 31 174 31 C 188 31 198 42 197 62 C 196 76 190 86 178 93 C 164 90 150 78 148 60 Z',
        fill: '#fcfaf5'
      },
      { step: 1, kind: 'ink', d: 'M 149 62 Q 142 64 145 73 Q 148 77 152 74' },
      { step: 1, kind: 'detail', d: 'M 183 46 Q 188 64 182 78 M 168 64 Q 184 66 194 63', strokeWidth: 1.1, opacity: 0.45 },
      // Neck & 3/4 torso
      { step: 1, kind: 'ink', d: 'M 162 89 L 158 107 L 142 114 M 176 91 L 176 105 L 194 108' },
      {
        step: 1,
        kind: 'ink',
        d: 'M 146 122 Q 152 154 150 180 Q 168 186 184 178 Q 192 150 190 120',
        fill: '#fcfaf5'
      },
      { step: 1, kind: 'detail', d: circlePath(168, 140, 13), opacity: 0.38 },
      { step: 1, kind: 'detail', d: circlePath(186, 138, 12), opacity: 0.35 },
      // Pelvis brief in 3/4
      {
        step: 1,
        kind: 'ink',
        d: 'M 150 180 Q 142 198 142 216 L 166 238 L 188 220 Q 192 200 184 178 Q 168 186 150 180 Z',
        fill: '#fcfaf5'
      },
      // Near striding leg (forward)
      {
        step: 1,
        kind: 'ink',
        d: 'M 142 216 Q 156 264 180 306 Q 184 334 192 356 L 202 386 L 214 385 Q 210 356 206 332 Q 202 316 196 302 Q 192 258 176 220',
        fill: '#fcfaf5'
      },
      // Near arm swinging back (over torso side cleanly)
      {
        step: 1,
        kind: 'ink',
        d: 'M 142 114 Q 124 144 108 176 Q 98 202 90 226 L 101 230 Q 112 204 124 180 Q 138 152 152 128',
        fill: '#fcfaf5'
      },

      // Step 2: Clean hands, forward planted foot, rear heel-lifted foot & subtle joints
      // Near back-swinging hand
      {
        step: 2,
        kind: 'ink',
        d: 'M 90 226 Q 82 242 84 254 Q 90 258 96 252 Q 100 244 101 230',
        fill: '#fcfaf5'
      },
      // Far forward-swinging hand
      {
        step: 2,
        kind: 'ink',
        d: 'M 239 208 Q 248 220 246 234 Q 240 238 234 230 Q 230 222 229 212',
        fill: '#fcfaf5'
      },
      // Front striding foot (landing cleanly)
      {
        step: 2,
        kind: 'ink',
        d: 'M 202 386 Q 202 400 206 406 Q 224 408 238 403 Q 234 394 214 385 Z',
        fill: '#fcfaf5'
      },
      // Back pushing foot (heel lifted, toe bent on floor)
      {
        step: 2,
        kind: 'ink',
        d: 'M 105 378 Q 96 388 94 396 Q 92 406 108 406 Q 116 406 116 398 Q 114 390 116 382 Z',
        fill: '#fcfaf5'
      },
      { step: 2, kind: 'detail', d: 'M 94 398 Q 104 400 114 398', strokeWidth: 1.3, opacity: 0.7 },
      // Subtle joint rings
      { step: 2, kind: 'detail', d: circlePath(144, 120, 8), opacity: 0.45 },
      { step: 2, kind: 'detail', d: circlePath(188, 304, 7.5), opacity: 0.5 },
      { step: 2, kind: 'detail', d: circlePath(146, 302, 7), opacity: 0.42 },
      { step: 2, kind: 'detail', d: ellipsePath(208, 386, 5.5, 4), opacity: 0.5 },
      { step: 2, kind: 'detail', d: ellipsePath(110, 380, 5.5, 4), opacity: 0.45 },

      // Step 3: Depth shading (darker far limbs!), torso shadow, ground shadow & highlights
      {
        step: 3,
        kind: 'shade',
        d: 'M 192 108 Q 208 134 220 164 Q 230 186 239 208 L 229 212 Q 218 190 208 168 Q 194 146 184 126 Z',
        fill: 'url(#g-mannequin-tone)',
        opacity: 0.55,
        soft: true
      },
      {
        step: 3,
        kind: 'shade',
        d: 'M 158 228 Q 146 266 138 300 Q 124 334 105 378 L 116 382 Q 134 348 148 326 Q 154 314 155 302 Q 168 268 182 224 Z',
        fill: 'url(#g-mannequin-tone)',
        opacity: 0.62,
        soft: true
      },
      {
        step: 3,
        kind: 'shade',
        d: 'M 148 124 Q 154 154 152 180 L 166 182 Q 168 152 164 124 Z',
        fill: 'url(#g-mannequin-tone)',
        opacity: 0.42,
        soft: true
      },
      {
        step: 3,
        kind: 'shade',
        d: 'M 144 220 Q 158 266 180 306 L 188 304 Q 168 262 156 224 Z',
        fill: 'url(#g-mannequin-tone)',
        opacity: 0.36,
        soft: true
      },
      { step: 3, kind: 'shade', d: ellipsePath(162, 409, 76, 7), fill: '#334155', opacity: 0.36, soft: true },
      { step: 3, kind: 'highlight', d: 'M 164 38 Q 178 34 188 44 M 182 238 Q 192 266 194 294', strokeWidth: 3.2, opacity: 0.85, soft: true },
      { step: 3, kind: 'highlight', d: 'M 136 130 Q 124 156 112 178 M 204 334 Q 208 358 210 378', strokeWidth: 2.5, opacity: 0.78, soft: true }
    ]
  },
  {
    id: 'n8-pose-sentada',
    levelId: 'nivel-8',
    order: 31,
    title: 'Pose Sentada con Piernas Cruzadas',
    subtitle: 'Sentada sobre un cubo, muslos en escorzo, cruce elegante de piernas y manos apoyadas',
    emoji: '🪑',
    category: 'poses-base',
    difficulty: 'Avanzado',
    durationMinutes: 16,
    materials: ['Lápiz HB y 2B', 'Goma moldeable', 'Hoja de dibujo'],
    viewBox: '0 0 320 440',
    annotations: [
      {
        step: 0,
        hideFromStep: 3,
        targetX: 170,
        targetY: 264,
        labelX: 236,
        labelY: 222,
        text: 'Muslo en\nescorzo',
        align: 'start'
      },
      {
        step: 1,
        hideFromStep: 3,
        targetX: 118,
        targetY: 248,
        labelX: 82,
        labelY: 244,
        text: 'Mano de\napoyo',
        align: 'end'
      },
      {
        step: 2,
        hideFromStep: 3,
        targetX: 156,
        targetY: 282,
        labelX: 82,
        labelY: 300,
        text: 'Pierna en\n1er plano',
        align: 'end'
      }
    ],
    steps: [
      {
        title: 'Cubo de asiento y esqueleto en escorzo',
        instruction:
          'Con HB suave dibujá primero un cubo sencillo en perspectiva donde se sienta el personaje. Arriba trazá el eje del torso ligeramente inclinado, la pelvis apoyada sobre la cara superior y los muslos acortados por venir hacia vos, con las piernas cruzándose.',
        tip: 'Cuando alguien se sienta mirando hacia vos, los muslos se ven mucho más cortos que de pie: eso se llama escorzo.',
        action: 'suave'
      },
      {
        title: 'Maniquí sentado y brazos en descanso',
        instruction:
          'Con 2B armá la cabeza redondeada inclinada con dulzura, el torso en 3/4, el brazo izquierdo apoyando la palma sobre el borde del cubo y el derecho descansando suave sobre el muslo superior.',
        tip: 'Apoyar una mano en el asiento crea un triángulo visual súper estable y hace que la postura se sienta relajada.',
        action: 'normal'
      },
      {
        title: 'Cruce limpio de piernas y pies',
        instruction:
          'Definí las superposiciones con trazo firme: la pierna superior cruza por delante tapando parte del muslo inferior, su pie cuelga relajado con punta suave, mientras el pie de abajo se apoya firme en el suelo.',
        tip: 'Las líneas de superposición (donde una forma tapa a la otra) son el truco más rápido para que el cuerpo tenga volumen 3D.',
        action: 'firme'
      },
      {
        title: 'Sombras del cubo, profundidad y luces',
        instruction:
          'Sombreá la cara derecha del cubo, el hueco debajo de la pelvis y la pierna de abajo para despegarla de la de arriba. Sumá la sombra en el piso y levantá brillos en rodillas y hombros.',
        tip: 'Separar la pierna de adelante de la de atrás con una sombra suave hace que el cruce se entienda al instante.',
        action: 'goma'
      }
    ],
    strokes: [
      // Step 0: Isometric cube seat guide + torso spine + foreshortened crossed legs & arms guides
      {
        step: 0,
        kind: 'guide',
        d: 'M 98 248 L 178 228 L 242 254 L 162 276 Z M 98 248 L 98 344 L 162 372 L 162 276 M 242 254 L 242 350 L 162 372',
        strokeWidth: 1.3,
        hideFromStep: 3
      },
      { step: 0, kind: 'guide', d: 'M 160 44 Q 154 140 162 238', strokeWidth: 1.8, hideFromStep: 3 },
      { step: 0, kind: 'guide', d: ellipsePath(162, 74, 26, 29), hideFromStep: 3 },
      { step: 0, kind: 'guide', d: 'M 164 46 Q 168 74 162 102 M 138 76 Q 164 78 186 74', hideFromStep: 3 },
      { step: 0, kind: 'guide', d: 'M 128 130 L 194 134 M 136 234 L 194 236', strokeWidth: 1.5, hideFromStep: 3 },
      // Arms skeleton
      { step: 0, kind: 'guide', d: 'M 128 130 L 110 186 L 118 242 M 194 134 L 214 186 L 186 238', hideFromStep: 3 },
      // Foreshortened crossed legs skeleton
      { step: 0, kind: 'guide', d: 'M 148 240 L 176 296 L 184 382 M 184 238 L 156 282 L 130 368', hideFromStep: 3 },
      // Ball-joint circles
      { step: 0, kind: 'guide', d: circlePath(128, 130, 8.5), hideFromStep: 3 },
      { step: 0, kind: 'guide', d: circlePath(194, 134, 8.5), hideFromStep: 3 },
      { step: 0, kind: 'guide', d: circlePath(110, 186, 6.5), hideFromStep: 3 },
      { step: 0, kind: 'guide', d: circlePath(214, 186, 6.5), hideFromStep: 3 },
      { step: 0, kind: 'guide', d: circlePath(118, 242, 4.5), hideFromStep: 3 },
      { step: 0, kind: 'guide', d: circlePath(186, 238, 4.5), hideFromStep: 3 },
      { step: 0, kind: 'guide', d: circlePath(176, 296, 8), hideFromStep: 3 },
      { step: 0, kind: 'guide', d: circlePath(156, 282, 8.5), hideFromStep: 3 },
      { step: 0, kind: 'guide', d: circlePath(184, 382, 5.5), hideFromStep: 3 },
      { step: 0, kind: 'guide', d: circlePath(130, 368, 5.5), hideFromStep: 3 },

      // Step 1: Clean cube seat + head, torso, supporting arm, bottom leg
      {
        step: 1,
        kind: 'ink',
        d: 'M 98 248 L 178 228 L 242 254 L 162 276 Z',
        fill: '#f8fafc',
        strokeWidth: 1.8
      },
      {
        step: 1,
        kind: 'ink',
        d: 'M 98 248 L 162 276 L 162 372 L 98 344 Z',
        fill: '#fcfaf5',
        strokeWidth: 1.8
      },
      {
        step: 1,
        kind: 'ink',
        d: 'M 162 276 L 242 254 L 242 350 L 162 372 Z',
        fill: '#f1f5f9',
        strokeWidth: 1.8
      },
      // Head
      {
        step: 1,
        kind: 'ink',
        d: 'M 136 74 C 136 50 148 42 162 42 C 176 42 188 50 188 74 C 188 88 182 96 162 106 C 142 96 136 88 136 74 Z',
        fill: '#fcfaf5'
      },
      { step: 1, kind: 'ink', d: 'M 136 74 Q 129 76 132 85 Q 135 89 139 87 M 188 74 Q 195 76 192 85 Q 189 89 185 87' },
      { step: 1, kind: 'detail', d: 'M 164 58 L 163 88 M 150 76 L 176 75', strokeWidth: 1.1, opacity: 0.45 },
      // Neck & torso
      { step: 1, kind: 'ink', d: 'M 155 103 L 154 118 L 126 124 M 169 103 L 170 118 L 196 126' },
      {
        step: 1,
        kind: 'ink',
        d: 'M 134 132 Q 138 164 142 192 Q 162 200 180 194 Q 186 164 190 134',
        fill: '#fcfaf5'
      },
      { step: 1, kind: 'detail', d: circlePath(150, 154, 13.5), opacity: 0.38 },
      { step: 1, kind: 'detail', d: circlePath(176, 154, 13.5), opacity: 0.38 },
      // Pelvis seated on cube
      {
        step: 1,
        kind: 'ink',
        d: 'M 142 192 Q 132 214 134 238 Q 162 254 196 240 Q 194 216 180 194 Q 162 200 142 192 Z',
        fill: '#fcfaf5'
      },
      // Left supporting arm onto cube top
      {
        step: 1,
        kind: 'ink',
        d: 'M 126 124 Q 112 154 103 186 Q 106 214 112 242 L 124 242 Q 122 214 119 186 Q 128 158 136 138',
        fill: '#fcfaf5'
      },
      // Bottom leg (behind crossed leg)
      {
        step: 1,
        kind: 'ink',
        d: 'M 144 244 Q 158 272 168 296 Q 170 330 176 382 L 188 382 Q 194 348 190 318 Q 188 304 184 294 Q 190 264 182 242',
        fill: '#fcfaf5'
      },

      // Step 2: Top crossed leg in foreground, hands, shoes/feet & subtle joint details
      // Top crossed leg overlapping cleanly over bottom thigh
      {
        step: 2,
        kind: 'ink',
        d: 'M 196 240 Q 192 268 166 286 Q 152 326 136 368 L 124 366 Q 128 332 138 308 Q 142 294 146 282 Q 154 252 174 234',
        fill: '#fcfaf5'
      },
      // Right arm resting forward onto upper thigh
      {
        step: 2,
        kind: 'ink',
        d: 'M 196 126 Q 212 154 222 186 Q 208 214 192 240 L 182 234 Q 196 210 207 186 Q 196 160 188 140',
        fill: '#fcfaf5'
      },
      // Left hand flat on cube edge
      {
        step: 2,
        kind: 'ink',
        d: 'M 112 242 Q 106 250 112 256 Q 122 258 128 252 Q 128 244 124 242 Z',
        fill: '#fcfaf5'
      },
      // Right hand resting gracefully on crossed thigh
      {
        step: 2,
        kind: 'ink',
        d: 'M 182 234 Q 170 242 168 252 Q 176 256 186 250 Q 192 244 192 240 Z',
        fill: '#fcfaf5'
      },
      // Bottom planted foot
      {
        step: 2,
        kind: 'ink',
        d: 'M 176 382 Q 174 394 178 402 Q 196 404 208 398 Q 204 390 188 382 Z',
        fill: '#fcfaf5'
      },
      // Top hanging graceful foot
      {
        step: 2,
        kind: 'ink',
        d: 'M 124 366 Q 112 378 106 388 Q 114 394 128 388 Q 134 380 136 368 Z',
        fill: '#fcfaf5'
      },
      // Subtle joints
      { step: 2, kind: 'detail', d: circlePath(156, 282, 8), opacity: 0.48 },
      { step: 2, kind: 'detail', d: circlePath(176, 296, 7), opacity: 0.38 },
      { step: 2, kind: 'detail', d: ellipsePath(130, 368, 5, 3.8), opacity: 0.48 },
      { step: 2, kind: 'detail', d: ellipsePath(184, 382, 5, 3.8), opacity: 0.45 },

      // Step 3: Cube side shading, contact shadows, leg separation & highlights
      {
        step: 3,
        kind: 'shade',
        d: 'M 162 276 L 242 254 L 242 350 L 162 372 Z',
        fill: 'url(#g-mannequin-tone)',
        opacity: 0.48
      },
      {
        step: 3,
        kind: 'shade',
        d: 'M 134 238 Q 162 256 196 240 L 194 256 Q 162 270 134 252 Z',
        fill: '#475569',
        opacity: 0.36,
        soft: true
      },
      // Shadow on bottom leg to push it back behind foreground leg
      {
        step: 3,
        kind: 'shade',
        d: 'M 166 286 Q 170 330 176 382 L 188 382 Q 194 348 190 318 Q 186 296 180 282 Z',
        fill: 'url(#g-mannequin-tone)',
        opacity: 0.56,
        soft: true
      },
      {
        step: 3,
        kind: 'shade',
        d: 'M 170 134 L 190 134 Q 186 164 180 194 L 166 194 Q 172 162 170 134 Z',
        fill: 'url(#g-mannequin-tone)',
        opacity: 0.45,
        soft: true
      },
      // Ground shadow under cube and planted foot
      { step: 3, kind: 'shade', d: ellipsePath(172, 396, 78, 12), fill: '#334155', opacity: 0.28, soft: true },
      { step: 3, kind: 'highlight', d: 'M 148 52 Q 160 45 172 50 M 152 274 Q 164 260 182 246', strokeWidth: 3.2, opacity: 0.85, soft: true },
      { step: 3, kind: 'highlight', d: 'M 146 300 Q 138 328 130 354', strokeWidth: 2.6, opacity: 0.8, soft: true }
    ]
  },
  {
    id: 'n8-pose-saludo-paz',
    levelId: 'nivel-8',
    order: 32,
    title: 'Pose Juvenil: Mano en Cadera y Signo de Paz',
    subtitle: 'Cabeza inclinada con simpatía, cintura marcada y mano alzada haciendo la V cerca de la mejilla',
    emoji: '✌️',
    category: 'poses-base',
    difficulty: 'Avanzado',
    durationMinutes: 16,
    materials: ['Lápiz HB y 2B', 'Goma moldeable', 'Hoja de dibujo'],
    viewBox: '0 0 320 440',
    annotations: [
      {
        step: 0,
        hideFromStep: 3,
        targetX: 148,
        targetY: 46,
        labelX: 86,
        labelY: 44,
        text: 'Cabeza\ninclinada',
        align: 'end'
      },
      {
        step: 1,
        hideFromStep: 3,
        targetX: 204,
        targetY: 82,
        labelX: 234,
        labelY: 74,
        text: 'Signo de\npaz (V)',
        align: 'start'
      },
      {
        step: 1,
        hideFromStep: 3,
        targetX: 118,
        targetY: 202,
        labelX: 78,
        labelY: 202,
        text: 'Mano en\ncadera',
        align: 'end'
      }
    ],
    steps: [
      {
        title: 'Actitud en S y cabeza ladeada',
        instruction:
          'Con HB suave dibujá la curva en S juvenil: incliná la cabeza suavemente hacia la derecha, sacá un poco la cadera hacia la izquierda y marcá los dos brazos doblados — uno en jarra y el otro subiendo cerca de la mejilla.',
        tip: 'Inclinar apenas la cabeza hacia la mano del saludo multiplica al instante la ternura y frescura de la pose.',
        action: 'suave'
      },
      {
        title: 'Maniquí completo con mano en jarra',
        instruction:
          'Con 2B construí la cabeza anime inclinada, el torso estilizado, la pelvis con apoyo izquierdo firme, la pierna derecha en puntas relajadas y la manopla base donde irá el signo de paz.',
        tip: 'Dejá el codo del brazo levantado un poco abierto hacia afuera para que la silueta respire y se lea limpia.',
        action: 'normal'
      },
      {
        title: 'Detalle del signo de paz y contorno limpio',
        instruction:
          'Dibujá los dedos índice y mayor bien estirados en V junto a la mejilla, con el pulgar doblado sujetando los otros dos dedos. Limpiá los contornos de las piernas, clavículas y pies.',
        tip: 'En una mano haciendo la V, los dos dedos estirados tienen casi el mismo largo que la palma: ¡no los hagas cortitos!',
        action: 'firme'
      },
      {
        title: 'Sombreado anime, acentos y brillos',
        instruction:
          'Aplicá sombreado suave con `url(#g-mannequin-tone)` en el lado derecho del torso, muslos y pantorrillas. Agregá la sombra en el suelo, dos destellos sutiles cerca del saludo y brillos de goma.',
        tip: '¡Esta pose es una de las bases más versátiles para crear tus propios personajes anime después!',
        action: 'goma'
      }
    ],
    strokes: [
      // Step 0: Playful S-curve, tilted head, hip-pop axis & arms/legs ball-joints
      { step: 0, kind: 'guide', d: 'M 148 34 Q 160 124 146 196 Q 140 280 138 394', strokeWidth: 1.8, hideFromStep: 3 },
      { step: 0, kind: 'guide', d: ellipsePath(152, 66, 26, 29), hideFromStep: 3 },
      { step: 0, kind: 'guide', d: 'M 156 38 L 148 94 M 128 62 L 176 70', hideFromStep: 3 },
      { step: 0, kind: 'guide', d: 'M 120 120 L 186 126 M 116 206 L 190 218', strokeWidth: 1.5, hideFromStep: 3 },
      // Arms: left on hip, right raised near cheek
      { step: 0, kind: 'guide', d: 'M 120 120 L 86 168 L 118 202 M 186 126 L 222 158 L 204 106', hideFromStep: 3 },
      // Legs: left straight support, right playful bent toe-tap
      { step: 0, kind: 'guide', d: 'M 138 222 L 140 314 L 138 392 M 176 226 L 180 312 L 198 386', hideFromStep: 3 },
      // Ball-joint circles
      { step: 0, kind: 'guide', d: circlePath(120, 120, 8.5), hideFromStep: 3 },
      { step: 0, kind: 'guide', d: circlePath(186, 126, 8.5), hideFromStep: 3 },
      { step: 0, kind: 'guide', d: circlePath(86, 168, 6.5), hideFromStep: 3 },
      { step: 0, kind: 'guide', d: circlePath(222, 158, 6.5), hideFromStep: 3 },
      { step: 0, kind: 'guide', d: circlePath(118, 202, 4.5), hideFromStep: 3 },
      { step: 0, kind: 'guide', d: circlePath(204, 106, 4.5), hideFromStep: 3 },
      { step: 0, kind: 'guide', d: circlePath(140, 314, 8), hideFromStep: 3 },
      { step: 0, kind: 'guide', d: circlePath(180, 312, 8), hideFromStep: 3 },
      { step: 0, kind: 'guide', d: circlePath(138, 392, 5.5), hideFromStep: 3 },
      { step: 0, kind: 'guide', d: circlePath(198, 386, 5.5), hideFromStep: 3 },

      // Step 1: Tilted head, boxy-heart torso, pelvis, arms & legs
      {
        step: 1,
        kind: 'ink',
        d: 'M 128 60 C 132 36 146 32 158 34 C 172 37 182 48 178 72 C 175 86 168 92 148 98 C 130 85 125 75 128 60 Z',
        fill: '#fcfaf5'
      },
      { step: 1, kind: 'ink', d: 'M 127 60 Q 120 62 122 71 Q 125 75 129 73 M 178 70 Q 185 73 181 82 Q 178 85 174 82' },
      { step: 1, kind: 'detail', d: 'M 155 50 L 150 80 M 139 64 L 166 69', strokeWidth: 1.1, opacity: 0.45 },
      // Neck & torso
      { step: 1, kind: 'ink', d: 'M 145 94 L 146 110 L 118 114 M 159 96 L 160 112 L 188 120' },
      {
        step: 1,
        kind: 'ink',
        d: 'M 126 124 Q 130 156 136 180 Q 154 188 172 182 Q 178 156 182 128',
        fill: '#fcfaf5'
      },
      { step: 1, kind: 'detail', d: circlePath(142, 145, 13.5), opacity: 0.38 },
      { step: 1, kind: 'detail', d: circlePath(168, 147, 13.5), opacity: 0.38 },
      // Pelvis brief
      {
        step: 1,
        kind: 'ink',
        d: 'M 136 180 Q 122 198 120 214 L 154 242 L 162 242 L 188 220 Q 184 200 172 182 Q 154 188 136 180 Z',
        fill: '#fcfaf5'
      },
      // Left arm bent on hip (viewer's left)
      {
        step: 1,
        kind: 'ink',
        d: 'M 118 114 Q 96 140 78 168 Q 94 188 116 206 L 122 196 Q 106 182 94 168 Q 110 146 128 130',
        fill: '#fcfaf5'
      },
      // Right arm raised toward cheek (viewer's right)
      {
        step: 1,
        kind: 'ink',
        d: 'M 188 120 Q 210 138 230 158 Q 222 132 210 104 L 198 108 Q 208 132 214 152 Q 198 140 180 132',
        fill: '#fcfaf5'
      },
      // Supporting straight leg (viewer's left)
      {
        step: 1,
        kind: 'ink',
        d: 'M 120 214 Q 118 258 132 314 Q 126 338 129 354 Q 132 374 133 392 L 144 392 Q 148 364 150 340 Q 150 324 148 314 Q 158 276 156 242',
        fill: '#fcfaf5'
      },
      // Playful toe-tap leg (viewer's right)
      {
        step: 1,
        kind: 'ink',
        d: 'M 162 242 Q 166 278 172 312 Q 178 338 184 358 L 192 386 L 204 385 Q 204 358 198 334 Q 194 320 189 310 Q 196 266 188 220',
        fill: '#fcfaf5'
      },

      // Step 2: Crisp Peace-Sign Hand, Hip Hand, Feet & Subtle Joints
      // Hand on hip
      {
        step: 2,
        kind: 'ink',
        d: 'M 122 196 Q 132 200 132 210 Q 124 216 116 212 Q 112 206 116 200 Z',
        fill: '#fcfaf5'
      },
      // Peace-sign hand raised right near cheek!
      {
        step: 2,
        kind: 'ink',
        d: 'M 198 108 Q 192 98 194 88 L 188 62 Q 191 58 195 62 L 202 84 L 208 58 Q 212 56 215 61 L 210 86 Q 218 88 218 96 Q 216 106 210 108 Z',
        fill: '#fcfaf5'
      },
      // Folded ring/pinky fingers & tucked thumb on peace hand
      {
        step: 2,
        kind: 'ink',
        d: 'M 205 88 Q 212 88 212 96 Q 206 98 204 94 M 194 94 Q 202 90 208 94 Q 208 100 198 100',
        strokeWidth: 1.6
      },
      // Planted left foot
      {
        step: 2,
        kind: 'ink',
        d: 'M 133 392 Q 124 404 122 412 Q 134 416 148 412 Q 150 402 144 392 Z',
        fill: '#fcfaf5'
      },
      // Playful toe-tap right foot
      {
        step: 2,
        kind: 'ink',
        d: 'M 192 386 Q 192 398 198 408 Q 210 410 216 404 Q 212 394 204 385 Z',
        fill: '#fcfaf5'
      },
      { step: 2, kind: 'detail', d: 'M 140 116 Q 152 118 166 118', strokeWidth: 1.2, opacity: 0.65 },
      { step: 2, kind: 'detail', d: circlePath(140, 314, 7.5), opacity: 0.48 },
      { step: 2, kind: 'detail', d: circlePath(180, 312, 7.5), opacity: 0.48 },
      { step: 2, kind: 'detail', d: ellipsePath(138, 392, 5.2, 3.8), opacity: 0.5 },
      { step: 2, kind: 'detail', d: ellipsePath(198, 386, 5.2, 3.8), opacity: 0.5 },

      // Step 3: Shading, ground shadow, cheerful sparkles & highlights
      {
        step: 3,
        kind: 'shade',
        d: 'M 162 126 L 182 128 Q 178 156 172 182 L 158 184 Q 164 154 162 126 Z',
        fill: 'url(#g-mannequin-tone)',
        opacity: 0.48,
        soft: true
      },
      {
        step: 3,
        kind: 'shade',
        d: 'M 164 184 L 172 182 Q 184 200 188 220 L 162 242 L 156 238 Q 168 214 164 184 Z',
        fill: 'url(#g-mannequin-tone)',
        opacity: 0.5,
        soft: true
      },
      {
        step: 3,
        kind: 'shade',
        d: 'M 180 226 L 188 220 Q 196 266 189 310 Q 198 342 204 385 L 194 386 Q 188 344 181 312 Q 184 268 180 226 Z',
        fill: 'url(#g-mannequin-tone)',
        opacity: 0.48,
        soft: true
      },
      { step: 3, kind: 'shade', d: ellipsePath(136, 415, 22, 5), fill: '#334155', opacity: 0.45, soft: true },
      { step: 3, kind: 'shade', d: ellipsePath(206, 410, 16, 4), fill: '#64748b', opacity: 0.3, soft: true },
      // Tiny cheerful accent sparkles near the peace hand
      {
        step: 3,
        kind: 'detail',
        d: 'M 224 54 L 228 48 M 228 64 L 236 62 M 180 46 L 176 40',
        strokeWidth: 1.5,
        opacity: 0.65
      },
      { step: 3, kind: 'highlight', d: 'M 140 44 Q 154 38 166 44 M 126 244 Q 126 276 132 302', strokeWidth: 3.2, opacity: 0.85, soft: true },
      { step: 3, kind: 'highlight', d: 'M 192 66 L 194 82 M 209 64 L 207 82', strokeWidth: 2, opacity: 0.85 }
    ]
  }
];
