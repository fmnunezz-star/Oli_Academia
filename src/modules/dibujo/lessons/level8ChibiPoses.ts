import type { DrawingLesson } from '../types';
import { circlePath, ellipsePath } from './svgHelpers';

/** Crisp 4-point sparkle star centered at (cx, cy) */
function sparkle4(cx: number, cy: number, r: number): string {
  const inner = +(r * 0.28).toFixed(1);
  return (
    `M ${cx} ${cy - r} ` +
    `Q ${cx + inner} ${cy - inner} ${cx + r} ${cy} ` +
    `Q ${cx + inner} ${cy + inner} ${cx} ${cy + r} ` +
    `Q ${cx - inner} ${cy + inner} ${cx - r} ${cy} ` +
    `Q ${cx - inner} ${cy - inner} ${cx} ${cy - r} Z`
  );
}

/** Crisp 5-point star centered at (cx, cy) */
function star5(cx: number, cy: number, outerR: number, innerR: number): string {
  const pts: string[] = [];
  for (let i = 0; i < 10; i++) {
    const angle = -Math.PI / 2 + (i * Math.PI) / 5;
    const rad = i % 2 === 0 ? outerR : innerR;
    const x = +(cx + Math.cos(angle) * rad).toFixed(1);
    const y = +(cy + Math.sin(angle) * rad).toFixed(1);
    pts.push(`${i === 0 ? 'M' : 'L'} ${x} ${y}`);
  }
  return `${pts.join(' ')} Z`;
}

export const LEVEL_8_LESSONS: DrawingLesson[] = [
  {
    id: 'n8-linea-accion-salto',
    levelId: 'nivel-8',
    order: 29,
    title: 'Personaje Saltando de Alegría (Línea de Acción)',
    subtitle: 'Curva en C, torso arqueado, cabello volando y piernas recogidas en el aire',
    emoji: '⭐',
    category: 'poses',
    difficulty: 'Avanzado',
    durationMinutes: 15,
    materials: ['Lápices HB, 2B y 4B', 'Goma moldeable', 'Hoja de dibujo'],
    steps: [
      {
        title: 'La Línea de Acción en C antes de cualquier detalle',
        instruction:
          'Con HB muy suave trazá primero una gran curva en C que atraviese todo el salto: desde la mano levantada arriba, pasando por el torso arqueado, hasta el pie de atrás. Sumá la cabeza inclinada, los ejes opuestos de hombros y cadera, y la sombra chiquita bien abajo en el piso.',
        tip: 'En animación, si la Línea de Acción sola ya transmite alegría y movimiento, tu dibujo va a quedar vivo sí o sí.',
        action: 'suave'
      },
      {
        title: 'Cuerpo en el aire, expresión feliz y ropa con impulso',
        instruction:
          'Con 2B vestí la estructura: dibujá el rostro mirando hacia arriba con ojitos cerrados riendo, el brazo derecho estirado hacia el cielo, el izquierdo abierto para equilibrar, la pollera levantada por el aire y las dos piernas recogidas con zapatillas.',
        tip: 'Fijate que una rodilla sube bien alta y la otra queda flexionada atrás: la asimetría hace que el salto parezca real.',
        action: 'normal'
      },
      {
        title: 'Cabello con efecto de gravedad y volumen sombreado',
        instruction:
          'Agregá la cola de caballo y los mechones volando hacia abajo y atrás (el pelo siempre llega un instante después que el cuerpo). Con 4B sombreá debajo de la pollera, en los pliegues de las piernas y la sombra flotante en el suelo bien lejos de los pies.',
        tip: 'Cuanto más separada esté la sombra del piso respecto a las zapatillas, más alto se siente el salto.',
        action: 'firme'
      },
      {
        title: 'Estrellas de energía, líneas de impulso y brillos',
        instruction:
          'Dibujá arcos suaves de movimiento debajo de las zapatillas y estrellitas alrededor de la mano levantada. Con goma moldeable limpiá las guías y levantá brillos en el cabello, el buzo y las punteras de las zapatillas.',
        tip: '¡Las líneas de acción + el pelo rezagado son el secreto favorito de los estudios de anime!',
        action: 'goma'
      }
    ],
    strokes: [
      // Step 0: Sweeping C-curve Line of Action, head sphere, tilted shoulder/hip axes, limb sticks & ground shadow guide
      { step: 0, kind: 'guide', d: 'M 268 42 Q 178 96 178 158 Q 186 198 258 214', strokeWidth: 2, hideFromStep: 3 },
      { step: 0, kind: 'guide', d: circlePath(192, 70, 27), hideFromStep: 3 },
      { step: 0, kind: 'guide', d: 'M 196 44 Q 212 70 202 98 M 170 72 Q 198 66 218 70', hideFromStep: 3 },
      { step: 0, kind: 'guide', d: 'M 152 110 L 222 92 M 162 158 L 222 166', hideFromStep: 3 },
      { step: 0, kind: 'guide', d: 'M 218 94 Q 248 68 272 44 M 156 108 Q 124 114 102 140', hideFromStep: 3 },
      { step: 0, kind: 'guide', d: 'M 176 160 L 146 192 L 168 232 M 212 164 L 236 198 L 270 190', hideFromStep: 3 },
      { step: 0, kind: 'guide', d: ellipsePath(196, 272, 52, 9), hideFromStep: 2 },
      // Step 1: Joyful face, raised arms, hoodie, billowing skirt, tucked legs & sneakers
      { step: 1, kind: 'ink', d: 'M 170 64 Q 168 92 194 99 Q 218 96 220 72 Q 218 50 196 44' },
      { step: 1, kind: 'ink', d: 'M 183 70 Q 190 63 196 70 M 204 68 Q 210 61 215 68', strokeWidth: 2 },
      { step: 1, kind: 'ink', d: 'M 195 79 Q 205 78 209 82 Q 204 92 195 86 Z', fill: '#334155', strokeWidth: 1.6 },
      { step: 1, kind: 'detail', d: 'M 178 76 L 184 78 M 212 74 L 218 76', strokeWidth: 1.2, opacity: 0.55 },
      // Neck, torso hoodie & sleeves
      { step: 1, kind: 'ink', d: 'M 184 98 L 182 108 M 198 98 L 200 106' },
      { step: 1, kind: 'ink', d: 'M 162 110 Q 190 100 218 96 L 216 146 Q 190 150 164 146 Z', fill: '#fcfaf5' },
      // Right arm shooting up to reach the star
      { step: 1, kind: 'ink', d: 'M 214 98 Q 240 76 262 52 Q 270 42 276 48 Q 280 54 270 62 Q 246 88 220 112', fill: '#fcfaf5' },
      { step: 1, kind: 'ink', d: 'M 262 52 Q 266 38 274 40 Q 280 44 276 52 M 268 46 L 274 36' },
      // Left arm flung out for balance
      { step: 1, kind: 'ink', d: 'M 164 110 Q 134 114 110 134 Q 100 142 108 148 Q 116 152 126 142 Q 144 128 166 126', fill: '#fcfaf5' },
      { step: 1, kind: 'ink', d: 'M 106 138 Q 94 144 98 152 Q 106 156 114 148' },
      // Billowing pleated skirt floating upward slightly
      { step: 1, kind: 'ink', d: 'M 164 144 Q 144 166 136 176 Q 162 186 194 182 Q 222 184 242 170 Q 228 154 216 144 Z', fill: '#fcfaf5' },
      { step: 1, kind: 'detail', d: 'M 172 148 L 154 178 M 190 150 L 184 182 M 208 148 L 218 178', strokeWidth: 1.4 },
      // Front tucked leg (viewer's left) + sock + sneaker
      { step: 1, kind: 'ink', d: 'M 166 178 Q 146 186 142 198 Q 140 212 162 228 L 176 220 Q 162 204 164 196 Q 176 190 186 182', fill: '#fcfaf5' },
      { step: 1, kind: 'ink', d: 'M 160 226 Q 154 242 172 246 Q 190 248 192 236 Q 186 226 174 220 Z', fill: '#fcfaf5' },
      { step: 1, kind: 'detail', d: 'M 160 238 Q 176 244 191 238 M 164 212 L 174 206', strokeWidth: 1.4 },
      // Back trailing leg (viewer's right) bent back + sneaker
      { step: 1, kind: 'ink', d: 'M 196 182 Q 214 198 228 206 Q 244 210 264 196 L 258 184 Q 240 192 232 190 Q 222 182 214 176', fill: '#fcfaf5' },
      { step: 1, kind: 'ink', d: 'M 258 184 Q 272 172 284 184 Q 290 198 274 204 Q 262 204 258 194 Z', fill: '#fcfaf5' },
      { step: 1, kind: 'detail', d: 'M 268 178 Q 282 186 280 200 M 244 192 L 250 200', strokeWidth: 1.4 },
      // Step 2: Flying bangs, trailing ponytail (gravity delay) & tonal shadows
      { step: 2, kind: 'ink', d: 'M 164 68 Q 158 40 192 36 Q 222 36 224 62 Q 212 52 202 60 Q 192 48 182 62 Q 174 52 164 68 Z', fill: '#334155' },
      { step: 2, kind: 'ink', d: 'M 164 64 Q 134 54 106 72 Q 86 88 94 104 Q 114 96 128 84 Q 112 104 122 114 Q 142 100 162 82 Z', fill: '#475569' },
      { step: 2, kind: 'ink', d: 'M 166 78 Q 154 96 144 108 Q 158 102 170 90', fill: '#334155' },
      { step: 2, kind: 'detail', d: 'M 152 70 Q 126 68 104 86 M 156 76 Q 132 82 116 98', strokeWidth: 1.3, stroke: '#1e293b', opacity: 0.7 },
      // Shading under skirt, torso side, tucked knee & distant ground shadow
      { step: 2, kind: 'shade', d: 'M 142 174 Q 186 184 234 170 L 222 184 Q 182 194 152 184 Z', fill: '#1e293b', opacity: 0.55, soft: true },
      { step: 2, kind: 'shade', d: 'M 166 112 L 184 114 L 182 146 L 164 146 Z', fill: '#64748b', opacity: 0.38, soft: true },
      { step: 2, kind: 'shade', d: 'M 146 196 Q 158 206 168 224 L 160 228 Q 144 214 144 198 Z', fill: '#334155', opacity: 0.42, soft: true },
      { step: 2, kind: 'shade', d: ellipsePath(198, 272, 50, 8), fill: '#334155', opacity: 0.35, soft: true },
      // Step 3: Action arcs, floating stars & eraser highlights
      { step: 3, kind: 'detail', d: 'M 134 236 Q 146 254 172 258 M 248 222 Q 274 220 294 204 M 286 72 Q 294 56 290 40', strokeWidth: 1.5, opacity: 0.62 },
      { step: 3, kind: 'ink', d: star5(294, 34, 11, 4.8), fill: '#fcfaf5', strokeWidth: 1.7 },
      { step: 3, kind: 'ink', d: sparkle4(324, 74, 8) + ' ' + sparkle4(92, 166, 7), fill: '#fcfaf5', strokeWidth: 1.5 },
      { step: 3, kind: 'highlight', d: 'M 176 44 Q 196 38 214 48 M 118 72 Q 138 62 156 66', strokeWidth: 3.8, opacity: 0.88, soft: true },
      { step: 3, kind: 'highlight', d: 'M 170 232 Q 180 232 186 236 M 268 184 Q 276 184 280 190', strokeWidth: 3, opacity: 0.85, soft: true }
    ]
  },
  {
    id: 'n8-pose-baile-idol',
    levelId: 'nivel-8',
    order: 30,
    title: 'Pose Idol Anime Cantando con Micrófono',
    subtitle: 'Contrapposto, hombros y cadera opuestos, pollera con vuelo y notas musicales',
    emoji: '🎤',
    category: 'poses',
    difficulty: 'Avanzado',
    durationMinutes: 16,
    materials: ['Lápices HB, 2B y 4B', 'Goma moldeable', 'Goma lápiz', 'Hoja de dibujo'],
    steps: [
      {
        title: 'Contrapposto en S: hombros y cadera en ángulos opuestos',
        instruction:
          'Con HB trazá una curva en S desde la cabeza hasta el pie que sostiene el peso. Dibujá la línea de hombros bajando hacia la derecha y la línea de cadera subiendo hacia la derecha: ¡ese cruce opuesto es el contrapposto y hace que la pose baile sola!',
        tip: 'Si los hombros y la cadera quedan paralelos, el personaje parece rígido. Inclinarlos al revés da ritmo instantáneo.',
        action: 'suave'
      },
      {
        title: 'Rostro guiñando, mano con micrófono y silueta idol',
        instruction:
          'Con 2B dibujá la carita inclinada con un ojo brillante abierto, un guiño pícaro y boca cantando. Encajá el micrófono cerca de la boca, el otro brazo extendido hacia el público saludando, la pollera plisada con vuelo y la pierna libre en puntita de pie.',
        tip: 'Hacé el micrófono primero y después envolvélos con los deditos para que el agarre se vea natural.',
        action: 'normal'
      },
      {
        title: 'Coletas en movimiento, pliegues de pollera y sombras de escenario',
        instruction:
          'Sumá el flequillo anime, dos coletas onduladas acompañando el giro y un moñito en el cuello. Con 4B sombreá el interior de cada pliegue de la pollera, debajo del brazo, el cabello profundo y la sombra firme bajo las botas.',
        tip: 'Alternar pliegues oscuros y claros en la pollera crea un efecto 3D de tela liviana girando.',
        action: 'firme'
      },
      {
        title: 'Notas musicales flotantes y brillos con goma',
        instruction:
          'Agregá notas musicales flotando cerca del micrófono y destellos en la mano extendida. Limpiá las guías con goma moldeable y sacá brillos nítidos en el ojo abierto, el aro de luz del cabello y la rejilla del micrófono.',
        tip: '¡Las notas y destellos guían la mirada del espectador siguiendo el gesto del brazo!',
        action: 'goma'
      }
    ],
    strokes: [
      // Step 0: Contrapposto S-curve, tilted opposite shoulder & hip axes, head & limb guides
      { step: 0, kind: 'guide', d: 'M 192 40 Q 208 98 192 146 Q 174 186 176 266', strokeWidth: 2, hideFromStep: 3 },
      { step: 0, kind: 'guide', d: circlePath(192, 68, 26), hideFromStep: 3 },
      { step: 0, kind: 'guide', d: 'M 192 42 Q 196 68 188 94 M 168 68 Q 194 72 216 68', hideFromStep: 3 },
      // Opposite tilt lines: shoulders slope down-right, hips slope up-right (contrapposto!)
      { step: 0, kind: 'guide', d: 'M 152 104 L 234 118', strokeWidth: 1.8, hideFromStep: 3 },
      { step: 0, kind: 'guide', d: 'M 154 168 L 228 152', strokeWidth: 1.8, hideFromStep: 3 },
      // Arm & leg gesture guides
      { step: 0, kind: 'guide', d: 'M 162 108 L 138 134 L 164 102 M 226 116 Q 266 114 302 92', hideFromStep: 3 },
      { step: 0, kind: 'guide', d: 'M 176 164 L 174 266 M 208 158 L 226 214 L 210 264', hideFromStep: 3 },
      // Step 1: Winking idol face, mic + hand, outstretched gesturing arm, pleated skirt & legs
      { step: 1, kind: 'ink', d: 'M 168 64 Q 168 90 190 96 Q 214 92 216 66 Q 214 44 192 42' },
      // Open big anime eye (left) & playful winking eye (right) + singing mouth
      { step: 1, kind: 'ink', d: 'M 174 65 Q 181 58 189 65', strokeWidth: 2.4 },
      { step: 1, kind: 'ink', d: ellipsePath(181, 70, 5.2, 6.2), fill: '#1e293b', strokeWidth: 1.4 },
      { step: 1, kind: 'ink', d: 'M 198 67 Q 204 61 210 68', strokeWidth: 2.2 },
      { step: 1, kind: 'ink', d: 'M 186 80 Q 194 79 198 83 Q 194 90 186 86 Z', fill: '#334155', strokeWidth: 1.5 },
      // Neck, idol vest torso & collar bow
      { step: 1, kind: 'ink', d: 'M 184 95 L 184 106 M 198 95 L 199 107' },
      { step: 1, kind: 'ink', d: 'M 164 108 Q 194 104 222 114 L 212 156 Q 186 160 166 162 Z', fill: '#fcfaf5' },
      { step: 1, kind: 'ink', d: 'M 184 110 L 174 118 L 186 122 L 194 114 L 204 122 L 212 114 L 198 110 Z', fill: '#fcfaf5', strokeWidth: 1.6 },
      // Left arm bent up holding microphone
      { step: 1, kind: 'ink', d: 'M 164 108 Q 140 120 138 136 Q 138 148 156 134 L 168 118', fill: '#fcfaf5' },
      // Microphone head & handle
      { step: 1, kind: 'ink', d: circlePath(162, 92, 9), fill: '#e2e8f0', strokeWidth: 1.8 },
      { step: 1, kind: 'detail', d: 'M 154 90 L 170 94 M 156 85 L 168 98 M 160 83 L 164 101', strokeWidth: 1.1, opacity: 0.7 },
      { step: 1, kind: 'ink', d: 'M 159 101 L 150 128 L 157 130 L 166 101 Z', fill: '#334155', strokeWidth: 1.5 },
      { step: 1, kind: 'ink', d: 'M 150 112 Q 162 110 166 118 Q 164 126 152 124 Z', fill: '#fcfaf5', strokeWidth: 1.6 },
      // Right arm extended gracefully toward audience
      { step: 1, kind: 'ink', d: 'M 220 114 Q 258 116 292 94 Q 298 90 302 96 Q 294 108 258 128 L 218 128', fill: '#fcfaf5' },
      { step: 1, kind: 'ink', d: 'M 292 94 L 306 84 M 295 97 L 312 91 M 296 101 L 310 100 M 288 94 L 292 82', strokeWidth: 1.8 },
      // Swirling pleated idol skirt following hip tilt
      { step: 1, kind: 'ink', d: 'M 166 160 Q 140 186 132 204 Q 152 214 174 206 Q 196 212 218 202 Q 238 204 248 192 Q 232 174 212 154 Z', fill: '#fcfaf5' },
      { step: 1, kind: 'detail', d: 'M 174 162 L 152 208 M 188 160 L 178 206 M 202 158 L 208 204 M 210 156 L 234 198', strokeWidth: 1.4 },
      // Weight-bearing straight leg (left) + popped tiptoe leg (right) with idol boots
      { step: 1, kind: 'ink', d: 'M 166 206 L 166 264 L 180 264 L 184 206', fill: '#fcfaf5' },
      { step: 1, kind: 'ink', d: 'M 164 242 L 182 242 M 162 264 Q 154 274 172 274 L 184 272 L 182 262 Z', fill: '#334155' },
      { step: 1, kind: 'ink', d: 'M 196 204 Q 214 218 220 232 L 208 264 L 220 266 L 234 226 Q 226 210 214 200', fill: '#fcfaf5' },
      { step: 1, kind: 'ink', d: 'M 212 246 L 226 250 M 208 264 Q 204 276 218 274 L 224 264 Z', fill: '#334155' },
      // Step 2: Swirling idol twin-tails, bangs, skirt pleat shadows & grounded stage shadow
      { step: 2, kind: 'ink', d: 'M 164 66 Q 166 36 194 34 Q 224 38 222 68 Q 212 52 200 60 Q 190 48 180 60 Q 172 52 164 66 Z', fill: '#334155' },
      // Left swirling twin-tail
      { step: 2, kind: 'ink', d: 'M 166 56 Q 134 52 118 82 Q 108 106 120 124 Q 132 110 134 94 Q 144 108 148 96 Q 146 78 164 70 Z', fill: '#475569' },
      // Right swirling twin-tail
      { step: 2, kind: 'ink', d: 'M 220 58 Q 254 56 266 86 Q 274 114 256 130 Q 248 112 246 96 Q 236 112 230 98 Q 234 80 218 72 Z', fill: '#475569' },
      { step: 2, kind: 'detail', d: 'M 156 64 Q 132 70 122 106 M 228 66 Q 254 74 258 112', strokeWidth: 1.3, opacity: 0.7 },
      // Deep pleat shadows + torso side shade + stage floor shadow
      { step: 2, kind: 'shade', d: 'M 152 206 L 174 162 L 182 162 L 174 206 Z M 202 158 L 210 156 L 234 198 L 214 202 Z', fill: '#334155', opacity: 0.5, soft: true },
      { step: 2, kind: 'shade', d: 'M 166 114 L 182 116 L 180 160 L 166 160 Z', fill: '#64748b', opacity: 0.34, soft: true },
      { step: 2, kind: 'shade', d: ellipsePath(192, 276, 56, 9), fill: '#334155', opacity: 0.42, soft: true },
      // Step 3: Floating musical notes, sparkles & stage highlights
      // Eighth note near mic (left)
      { step: 3, kind: 'ink', d: ellipsePath(96, 86, 6, 4.5), fill: '#1e293b', strokeWidth: 1.2 },
      { step: 3, kind: 'ink', d: 'M 102 85 L 102 58 Q 116 62 114 74', strokeWidth: 2 },
      // Double beamed eighth notes near raised hand (top right)
      { step: 3, kind: 'ink', d: ellipsePath(318, 66, 5.5, 4) + ' ' + ellipsePath(342, 60, 5.5, 4), fill: '#1e293b', strokeWidth: 1.2 },
      { step: 3, kind: 'ink', d: 'M 323 65 L 323 40 L 347 34 L 347 59 M 323 46 L 347 40', strokeWidth: 2 },
      // Sparkles
      { step: 3, kind: 'ink', d: sparkle4(122, 46, 8) + ' ' + sparkle4(328, 118, 9) + ' ' + star5(88, 148, 7, 3.2), fill: '#fcfaf5', strokeWidth: 1.5 },
      // Highlights on open eye, hair crown sheen, mic mesh & skirt ridges
      { step: 3, kind: 'highlight', d: circlePath(179, 68, 2.3) + ' ' + circlePath(184, 73, 1.3), fill: '#ffffff', opacity: 0.98 },
      { step: 3, kind: 'highlight', d: 'M 176 44 Q 194 38 210 46 M 158 88 Q 162 86 165 89', strokeWidth: 3.5, opacity: 0.88, soft: true },
      { step: 3, kind: 'highlight', d: 'M 184 170 L 180 202 M 216 168 L 234 192', strokeWidth: 3, opacity: 0.72, soft: true }
    ]
  },
  {
    id: 'n8-sentada-dibujando',
    levelId: 'nivel-8',
    order: 31,
    title: 'Personaje Sentada Dibujando en su Cuaderno',
    subtitle: 'Piernas dobladas en superposición, espalda relajada y sombra de apoyo',
    emoji: '📖',
    category: 'poses',
    difficulty: 'Avanzado',
    durationMinutes: 15,
    materials: ['Lápices HB, 2B y 4B', 'Difumino', 'Goma moldeable', 'Hoja de dibujo'],
    steps: [
      {
        title: 'Espalda relajada en C, almohadón y cuaderno en perspectiva',
        instruction:
          'Con HB trazá una curva suave hacia adelante para la espalda sentada, la cabeza inclinada mirando hacia abajo y un óvalo grande para el almohadón en el piso. Encajá el bloque de las rodillas dobladas y el cuaderno abierto justo enfrente.',
        tip: 'Cuando alguien dibuja concentrado, los hombros se relajan hacia adelante y el mentón apunta directo a la hoja.',
        action: 'suave'
      },
      {
        title: 'Superposición de piernas dobladas, buzo y manos dibujando',
        instruction:
          'Con 2B definí la rodilla delantera tapando parte de la pierna de atrás (superposición = profundidad 3D). Dibujá el buzo holgado, la mano izquierda sosteniendo la hoja del cuaderno y la derecha agarrando el lápiz sobre el papel.',
        tip: 'No dibujes las dos piernas separadas al costado: que una cruce por delante de la otra hace la pose súper acogedora y natural.',
        action: 'normal'
      },
      {
        title: 'Cabello cayendo hacia adelante, pliegues y sombra de apoyo',
        instruction:
          'Agregá el rodete flojo atrás y mechones cayendo hacia la mejilla por la inclinación de la cabeza. Con 4B sombreá debajo de las rodillas, los pliegues del buzo, el costado del almohadón hundido por el peso y la sombra de contacto en el piso.',
        tip: 'Fijate cómo el almohadón se hunde apenas donde apoya el cuerpo: ¡ese detalle le da peso real al personaje!',
        action: 'firme'
      },
      {
        title: 'Boceto en la hojita, luces cálidas y destellos de inspiración',
        instruction:
          'Dibujá un miniboceto de estrellita en las páginas del cuaderno y un par de chispas de creatividad cerca del lápiz. Con goma moldeable sacá luces cálidas en la parte superior del pelo, el hombro, la rodilla y las hojas blancas.',
        tip: '¡Un personaje dibujando siempre transmite calma y personalidad!',
        action: 'goma'
      }
    ],
    strokes: [
      // Step 0: Relaxed curved spine, tilted head, cushion ellipse, overlapping folded legs & tilted sketchbook
      { step: 0, kind: 'guide', d: 'M 164 62 Q 118 124 138 208', strokeWidth: 2, hideFromStep: 3 },
      { step: 0, kind: 'guide', d: circlePath(176, 80, 27), hideFromStep: 3 },
      { step: 0, kind: 'guide', d: 'M 192 58 Q 204 82 186 106 M 162 84 Q 186 92 202 88', hideFromStep: 3 },
      { step: 0, kind: 'guide', d: ellipsePath(162, 232, 82, 24), hideFromStep: 2 },
      { step: 0, kind: 'guide', d: 'M 134 196 Q 194 172 222 196 Q 224 222 170 232', hideFromStep: 3 },
      { step: 0, kind: 'guide', d: 'M 218 208 L 306 184 L 334 218 L 244 246 Z', hideFromStep: 2 },
      // Step 1: Cozy seated character, overlapping bent legs, oversized sweater, hands & open sketchbook
      // Soft floor cushion
      { step: 1, kind: 'ink', d: 'M 86 226 Q 82 252 162 256 Q 238 254 242 230 Q 238 214 212 210 Q 112 206 86 226 Z', fill: '#fcfaf5' },
      // Back tucked leg peeking beneath the front knee
      { step: 1, kind: 'ink', d: 'M 148 218 Q 184 236 226 232 Q 236 228 232 218 Q 214 216 184 214', fill: '#fcfaf5' },
      // Front bent knee overlapping cleanly on top
      { step: 1, kind: 'ink', d: 'M 118 196 Q 158 176 202 180 Q 222 186 218 204 Q 206 222 166 228 Q 126 230 112 214 Z', fill: '#fcfaf5' },
      { step: 1, kind: 'ink', d: 'M 196 216 Q 214 216 224 226 Q 216 238 194 234 Z', fill: '#fcfaf5' },
      // Cozy oversized sweater torso leaning forward
      { step: 1, kind: 'ink', d: 'M 148 112 Q 114 134 110 184 Q 114 206 146 208 Q 178 204 192 184 Q 192 146 180 114 Q 164 106 148 112 Z', fill: '#fcfaf5' },
      // Head looking down in gentle 3/4 view
      { step: 1, kind: 'ink', d: 'M 156 70 Q 154 98 174 108 Q 194 112 202 92 Q 206 72 188 58', fill: '#fcfaf5' },
      { step: 1, kind: 'ink', d: 'M 176 82 Q 182 86 188 84 M 194 84 Q 198 86 201 84', strokeWidth: 2 },
      { step: 1, kind: 'ink', d: 'M 183 96 Q 189 99 194 95', strokeWidth: 1.6 },
      { step: 1, kind: 'detail', d: 'M 176 76 Q 184 74 190 77', strokeWidth: 1.3 },
      // Open sketchbook resting angled in front of her knees
      { step: 1, kind: 'ink', d: 'M 214 210 L 298 182 L 336 218 L 246 250 Z', fill: '#fcfaf5', strokeWidth: 2 },
      { step: 1, kind: 'ink', d: 'M 256 196 L 290 232 M 214 210 L 214 218 L 246 258 L 336 225 L 336 218', strokeWidth: 1.6 },
      // Far arm (left) reaching forward to steady sketchbook corner
      { step: 1, kind: 'ink', d: 'M 186 132 Q 214 152 238 186 Q 246 194 236 198 Q 226 198 218 188 Q 202 168 184 156', fill: '#fcfaf5' },
      // Near arm (right) resting over lap holding pencil on the page
      { step: 1, kind: 'ink', d: 'M 142 132 Q 162 164 198 184 L 244 202 Q 254 206 252 214 Q 244 220 232 214 L 184 196 Q 146 180 132 148', fill: '#fcfaf5' },
      // Drawing pencil held in right hand touching page
      { step: 1, kind: 'ink', d: 'M 244 208 L 274 188 L 278 193 L 248 213 L 240 215 Z', fill: '#475569', strokeWidth: 1.5 },
      // Step 2: Messy bun + forward-draping hair strands, sweater folds, cushion weight & floor shadow
      { step: 2, kind: 'ink', d: circlePath(136, 62, 16), fill: '#475569', strokeWidth: 2 },
      { step: 2, kind: 'ink', d: 'M 146 66 Q 154 44 184 48 Q 208 54 206 82 Q 198 68 188 74 Q 178 66 172 96 Q 162 114 150 112 Q 142 94 146 66 Z', fill: '#334155' },
      { step: 2, kind: 'detail', d: 'M 164 56 Q 166 82 156 106 M 126 56 Q 136 52 146 58', strokeWidth: 1.3, opacity: 0.7 },
      // Sweater folds & cushion creases
      { step: 2, kind: 'detail', d: 'M 122 174 Q 146 182 164 176 M 118 190 Q 142 198 164 192 M 102 234 Q 132 244 166 242', strokeWidth: 1.4, opacity: 0.65 },
      // Rich grounded shadows: under sweater waist, under folded knee, cushion underside & sketchbook contact shadow
      { step: 2, kind: 'shade', d: 'M 114 196 Q 152 206 188 186 Q 180 212 132 216 Z', fill: '#334155', opacity: 0.45, soft: true },
      { step: 2, kind: 'shade', d: 'M 90 236 Q 156 254 238 236 Q 230 256 160 258 Q 100 256 90 236 Z', fill: '#334155', opacity: 0.42, soft: true },
      { step: 2, kind: 'shade', d: ellipsePath(166, 260, 86, 10), fill: '#0f172a', opacity: 0.36, soft: true },
      { step: 2, kind: 'shade', d: 'M 218 220 L 246 258 L 338 226 L 330 236 L 246 266 L 214 226 Z', fill: '#0f172a', opacity: 0.44, soft: true },
      // Step 3: Tiny drawing on the open page, creative sparkles & warm top-right lamp highlights
      { step: 3, kind: 'detail', d: star5(290, 210, 9, 4) + ' M 234 218 Q 248 214 260 224', strokeWidth: 1.3, opacity: 0.65 },
      { step: 3, kind: 'ink', d: sparkle4(294, 152, 8) + ' ' + sparkle4(258, 140, 6), fill: '#fcfaf5', strokeWidth: 1.5 },
      { step: 3, kind: 'highlight', d: 'M 164 52 Q 184 50 198 62 M 130 50 Q 140 48 146 54', strokeWidth: 3.6, opacity: 0.85, soft: true },
      { step: 3, kind: 'highlight', d: 'M 164 184 Q 190 180 208 188 M 266 196 L 298 186', strokeWidth: 3.8, opacity: 0.88, soft: true }
    ]
  },
  {
    id: 'n8-chibi-patinando',
    levelId: 'nivel-8',
    order: 32,
    title: 'Chibi en Patines con Estela de Estrellas',
    subtitle: 'Inclinación diagonal de velocidad, bufanda al viento y ruedas en ángulo',
    emoji: '🛼',
    category: 'poses',
    difficulty: 'Avanzado',
    durationMinutes: 15,
    materials: ['Lápices HB, 2B y 4B', 'Goma moldeable', 'Hoja de dibujo'],
    steps: [
      {
        title: 'Inclinación diagonal de velocidad y proporción chibi',
        instruction:
          'Con HB trazá una diagonal bien inclinada hacia la derecha (¡si queda vertical, parece parado y no patinando!). Encajá la cabeza chibi grandota arriba, el cuerpito compacto inclinado, la pierna delantera deslizando y la de atrás levantada, más la curva del viento hacia la izquierda.',
        tip: 'En estilo chibi la cabeza ocupa casi la mitad de la altura total: eso hace que la pose sea súper expresiva y tierna.',
        action: 'suave'
      },
      {
        title: 'Rostro feliz, equilibrio con brazos y patines con ruedas',
        instruction:
          'Con 2B dibujá los ojotes brillantes mirando adelante, la sonrisa entusiasmada y los brazos abiertos para mantener el equilibrio. Sumá los patines clásicos de 4 ruedas: el delantero apoyado en el piso y el trasero levantado en ángulo mostrando sus rueditas.',
        tip: 'Usá circulitos prolijos para las ruedas y agregá el freno delantero en la punta de cada patín.',
        action: 'normal'
      },
      {
        title: 'Bufanda y cabello volando contra el viento + sombras',
        instruction:
          'Dibujá la bufanda con sus dos puntas flameando hacia la izquierda y los mechones del pelo en la EXACTA misma dirección del viento. Con 4B sombreá debajo de la bufanda, las botas, las ruedas y la sombra deslizándose bajo el patín delantero.',
        tip: 'Cuando el pelo y la bufanda apuntan al mismo lado, el cerebro "siente" la velocidad del viento al instante.',
        action: 'firme'
      },
      {
        title: 'Estela brillante de estrellas, líneas de velocidad y reflejos',
        instruction:
          'Trazá cintas curvas de movimiento y estrellitas saliendo detrás de las ruedas para coronar el deslizamiento. Con goma moldeable limpiá las guías y sacá los brillos grandes en los ojos chibi, el pelo y las ruedas.',
        tip: '¡Nivel 8 completado! Ya dominás poses con acción, contrapposto, peso y velocidad.',
        action: 'goma'
      }
    ],
    strokes: [
      // Step 0: Diagonal speed axis, large chibi head, compact tilted torso, wind vector & leg guides
      { step: 0, kind: 'guide', d: 'M 252 46 Q 222 134 170 226', strokeWidth: 2, hideFromStep: 3 },
      { step: 0, kind: 'guide', d: circlePath(240, 86, 36), hideFromStep: 3 },
      { step: 0, kind: 'guide', d: 'M 252 52 Q 264 88 244 122 M 210 88 Q 246 92 276 86', hideFromStep: 3 },
      { step: 0, kind: 'guide', d: ellipsePath(214, 152, 22, 28), hideFromStep: 3 },
      // Wind-direction guide sweeping left
      { step: 0, kind: 'guide', d: 'M 206 122 Q 138 110 74 134', strokeWidth: 1.7, hideFromStep: 3 },
      // Limb guides (front gliding leg + lifted kicking back leg + balancing arms)
      { step: 0, kind: 'guide', d: 'M 224 176 L 244 224 M 198 174 L 154 202', hideFromStep: 3 },
      { step: 0, kind: 'guide', d: 'M 234 138 L 284 128 M 194 142 L 150 158', hideFromStep: 3 },
      // Step 1: Expressive chibi face, arms, hoodie, skirt/shorts & angled roller skates with wheels
      { step: 1, kind: 'ink', d: 'M 206 84 Q 206 118 242 122 Q 276 118 276 84 Q 274 52 240 50' },
      // Big joyful chibi eyes looking forward-right + cute smile
      { step: 1, kind: 'ink', d: ellipsePath(236, 90, 6.8, 8.5) + ' ' + ellipsePath(260, 88, 6.2, 8.2), fill: '#1e293b', strokeWidth: 1.5 },
      { step: 1, kind: 'ink', d: 'M 244 102 Q 249 109 255 102', strokeWidth: 2 },
      { step: 1, kind: 'detail', d: 'M 222 98 L 228 100 M 266 96 L 272 98', strokeWidth: 1.2, opacity: 0.55 },
      // Hoodie torso & flared mini-skirt leaning forward
      { step: 1, kind: 'ink', d: 'M 196 130 Q 222 122 240 132 L 236 172 Q 212 178 190 170 Z', fill: '#fcfaf5' },
      { step: 1, kind: 'ink', d: 'M 190 168 Q 174 182 172 188 Q 204 196 244 186 Q 242 176 234 168 Z', fill: '#fcfaf5' },
      // Forward balancing arm (right) & back arm (left)
      { step: 1, kind: 'ink', d: 'M 236 136 Q 264 134 286 124 Q 294 122 294 130 Q 288 138 264 146 L 236 150', fill: '#fcfaf5' },
      { step: 1, kind: 'ink', d: 'M 196 136 Q 170 144 148 156 Q 142 162 148 168 Q 158 168 176 158 L 194 152', fill: '#fcfaf5' },
      // Front gliding leg + planted roller skate (right)
      { step: 1, kind: 'ink', d: 'M 216 188 L 230 220 L 246 216 L 236 186', fill: '#fcfaf5' },
      { step: 1, kind: 'ink', d: 'M 226 218 L 246 214 L 252 226 Q 270 224 274 236 Q 272 242 254 242 L 228 242 Z', fill: '#fcfaf5' },
      // Front skate plate, toe-stop & quad wheels
      { step: 1, kind: 'ink', d: 'M 228 242 L 274 242', strokeWidth: 2.2 },
      { step: 1, kind: 'ink', d: circlePath(236, 249, 6.2) + ' ' + circlePath(260, 249, 6.2), fill: '#334155', strokeWidth: 1.8 },
      { step: 1, kind: 'ink', d: circlePath(274, 246, 3.6), fill: '#475569', strokeWidth: 1.4 },
      // Back lifted leg + angled roller skate in mid-air (left)
      { step: 1, kind: 'ink', d: 'M 192 186 L 160 198 L 166 212 L 204 196', fill: '#fcfaf5' },
      { step: 1, kind: 'ink', d: 'M 164 196 L 154 214 L 142 210 Q 128 220 122 212 Q 118 204 134 196 L 152 186 Z', fill: '#fcfaf5' },
      // Back skate wheels angled in the air
      { step: 1, kind: 'ink', d: circlePath(146, 218, 6) + ' ' + circlePath(126, 208, 6), fill: '#334155', strokeWidth: 1.8 },
      { step: 1, kind: 'ink', d: circlePath(118, 198, 3.5), fill: '#475569', strokeWidth: 1.4 },
      // Step 2: Wind-blown chibi hair + trailing knit scarf + shading & gliding shadow
      { step: 2, kind: 'ink', d: 'M 204 86 Q 198 46 242 44 Q 280 46 280 82 Q 268 64 254 74 Q 242 60 228 74 Q 216 64 204 86 Z', fill: '#334155' },
      // Flying wind-swept hair locks streaming left
      { step: 2, kind: 'ink', d: 'M 206 72 Q 168 60 132 76 Q 154 84 170 80 Q 146 92 126 102 Q 162 104 202 92 Z', fill: '#475569' },
      // Chunky neck scarf + two lively ribbons streaming left with the wind
      { step: 2, kind: 'ink', d: 'M 202 122 Q 224 128 244 122 Q 248 134 224 138 Q 200 136 202 122 Z', fill: '#fcfaf5', strokeWidth: 2 },
      { step: 2, kind: 'ink', d: 'M 204 124 Q 154 110 92 124 Q 82 128 88 138 Q 146 126 202 136 Z', fill: '#fcfaf5', strokeWidth: 1.9 },
      { step: 2, kind: 'ink', d: 'M 196 132 Q 148 132 108 152 Q 102 158 112 162 Q 154 146 198 142 Z', fill: '#fcfaf5', strokeWidth: 1.8 },
      { step: 2, kind: 'detail', d: 'M 90 126 L 80 124 M 88 132 L 78 134 M 108 154 L 98 158 M 112 160 L 104 166', strokeWidth: 1.5 },
      // Shading under scarf, torso back, skates & gliding floor shadow
      { step: 2, kind: 'shade', d: 'M 106 136 Q 154 128 202 138 L 198 146 Q 152 142 110 154 Z', fill: '#334155', opacity: 0.42, soft: true },
      { step: 2, kind: 'shade', d: 'M 192 134 L 210 138 L 208 172 L 190 170 Z', fill: '#64748b', opacity: 0.36, soft: true },
      { step: 2, kind: 'shade', d: ellipsePath(248, 260, 44, 7), fill: '#334155', opacity: 0.44, soft: true },
      { step: 2, kind: 'shade', d: ellipsePath(146, 258, 28, 5), fill: '#64748b', opacity: 0.24, soft: true },
      // Step 3: Sparkling star motion trail, speed wind lines & chibi eye/wheel highlights
      { step: 3, kind: 'detail', d: 'M 42 246 Q 126 254 218 248 M 56 232 Q 126 238 192 224 M 44 146 Q 74 140 96 142 M 64 98 Q 92 92 118 92', strokeWidth: 1.6, opacity: 0.68 },
      { step: 3, kind: 'ink', d: star5(78, 224, 10, 4.4) + ' ' + star5(138, 238, 7.5, 3.4), fill: '#fcfaf5', strokeWidth: 1.6 },
      { step: 3, kind: 'ink', d: sparkle4(186, 236, 8) + ' ' + sparkle4(66, 178, 7) + ' ' + sparkle4(302, 104, 8), fill: '#fcfaf5', strokeWidth: 1.5 },
      // Glossy chibi eye catchlights + hair sheen + skate highlights
      { step: 3, kind: 'highlight', d: circlePath(233, 87, 2.6) + ' ' + circlePath(239, 94, 1.4) + ' ' + circlePath(257, 85, 2.5) + ' ' + circlePath(263, 92, 1.3), fill: '#ffffff', opacity: 0.98 },
      { step: 3, kind: 'highlight', d: 'M 220 54 Q 242 48 264 58 M 114 126 Q 154 118 190 126', strokeWidth: 3.8, opacity: 0.88, soft: true },
      { step: 3, kind: 'highlight', d: circlePath(236, 249, 2.1) + ' ' + circlePath(260, 249, 2.1) + ' ' + circlePath(146, 218, 2) + ' ' + circlePath(126, 208, 2), fill: '#ffffff', opacity: 0.9 }
    ]
  }
];
