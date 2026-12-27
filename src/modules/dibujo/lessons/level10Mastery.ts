import type { DrawingLesson } from '../types';
import { circlePath, ellipsePath } from './svgHelpers';

/** Exact symmetrical 5-point star path centered at (cx, cy). */
function starPath(cx: number, cy: number, outerR: number, innerR: number): string {
  const pts: string[] = [];
  for (let i = 0; i < 10; i++) {
    const angle = (-90 + i * 36) * (Math.PI / 180);
    const rad = i % 2 === 0 ? outerR : innerR;
    const x = Math.round((cx + rad * Math.cos(angle)) * 10) / 10;
    const y = Math.round((cy + rad * Math.sin(angle)) * 10) / 10;
    pts.push(`${i === 0 ? 'M' : 'L'} ${x} ${y}`);
  }
  return `${pts.join(' ')} Z`;
}

/** Crisp 4-point anime sparkle centered at (cx, cy). */
function sparklePath(cx: number, cy: number, r: number): string {
  const m = Math.round(r * 0.22 * 10) / 10;
  return (
    `M ${cx} ${cy - r} Q ${cx + m} ${cy - m} ${cx + r} ${cy} ` +
    `Q ${cx + m} ${cy + m} ${cx} ${cy + r} ` +
    `Q ${cx - m} ${cy + m} ${cx - r} ${cy} ` +
    `Q ${cx - m} ${cy - m} ${cx} ${cy - r} Z`
  );
}

/** Smooth symmetrical heart path centered at (cx, cy). */
function heartPath(cx: number, cy: number, s: number): string {
  const r = (v: number) => Math.round(v * 10) / 10;
  const yTop = r(cy - s * 0.24);
  const yBot = r(cy + s * 0.85);
  return (
    `M ${cx} ${yBot} ` +
    `C ${r(cx - s * 1.15)} ${r(cy + s * 0.2)} ${r(cx - s * 1.05)} ${r(cy - s * 0.85)} ${r(cx - s * 0.45)} ${r(cy - s * 0.85)} ` +
    `C ${r(cx - s * 0.12)} ${r(cy - s * 0.85)} ${cx} ${r(cy - s * 0.52)} ${cx} ${yTop} ` +
    `C ${cx} ${r(cy - s * 0.52)} ${r(cx + s * 0.12)} ${r(cy - s * 0.85)} ${r(cx + s * 0.45)} ${r(cy - s * 0.85)} ` +
    `C ${r(cx + s * 1.05)} ${r(cy - s * 0.85)} ${r(cx + s * 1.15)} ${r(cy + s * 0.2)} ${cx} ${yBot} Z`
  );
}

export const LEVEL_10_LESSONS: DrawingLesson[] = [
  // ============================================================================
  // LESSON 37: Dos Mejores Amigas Sacándose una Selfie
  // ============================================================================
  {
    id: 'n10-mejores-amigas-selfie',
    levelId: 'nivel-10',
    order: 37,
    title: 'Dos Mejores Amigas Sacándose una Selfie',
    subtitle: 'Composición de dos personajes superpuestos, peinados contrastantes y química en escena',
    emoji: '📸',
    category: 'maestria',
    difficulty: 'Maestría',
    durationMinutes: 18,
    materials: ['Lápices HB, 2B y 4B', 'Difumino', 'Goma moldeable y goma lápiz', 'Hoja de dibujo'],
    steps: [
      {
        title: 'Marco tipo foto instantánea y cabezas inclinadas juntas',
        instruction:
          'Con HB suave trazá el recuadro de la foto y dos círculos que se inclinan uno hacia el otro en el centro: cuando dos personajes acercan sus cabezas formando una "V" suave, la escena transmite cariño al instante.',
        tip: 'Dejá que el hombro de la amiga de la izquierda pase apenas por DELANTE del de la derecha: esa superposición crea profundidad real.',
        action: 'suave'
      },
      {
        title: 'Rostros cómplices: guiño alegre y sonrisa brillante',
        instruction:
          'Dibujá los mentones suaves siguiendo la inclinación de cada eje. A la izquierda hacé un ojo bien abierto y un guiño pícaro con risa amplia; a la derecha, dos ojos grandes llenos de brillo y una sonrisa dulce.',
        tip: 'Combinar expresiones distintas (una más pícara y otra más tierna) hace que tus escenas tengan muchísima personalidad.',
        action: 'normal'
      },
      {
        title: 'Peinados contrastantes: corte bob corto + dos colitas altas',
        instruction:
          'El secreto de los grandes mangakas al dibujar dos personajes juntos es contrastar sus siluetas: dale un bob cortito y prolijo con hebilla de estrella a una, y dos colitas altas y saltarinas con moñitos a la otra.',
        tip: 'Si taparas los rostros y solo vieras las sombras, igual tendrías que distinguir quién es quién por el pelo.',
        action: 'normal'
      },
      {
        title: 'Manos en signo de paz (V) y corazón flotante',
        instruction:
          'Sumá los dos signos de paz junto a las mejillas (recordá tapar las líneas de atrás donde pasan los dedos) y coroná la selfie con un corazón flotante entre las dos cabezas y destellos en las esquinas.',
        tip: 'Incliná los dedos en "V" hacia los bordes del marco para abrir la composición como un abanico.',
        action: 'normal'
      },
      {
        title: 'Sombreado suave de volumen, rubor y brillos finales',
        instruction:
          'Con 2B y 4B sombreá el brillo del pelo, la sombra bajo los mentones y la unión entre los hombros para separarlas en capas. Con goma moldeable levantá los brillos de los ojos y las coronas de luz en ambos peinados.',
        tip: 'Un toque de sombra más oscuro justo donde un personaje toca al otro hace que la composición salte del papel.',
        action: 'firme'
      }
    ],
    strokes: [
      // Step 0: Polaroid frame + composition guides + shoulders overlap
      { step: 0, kind: 'ink', d: 'M 38 14 L 362 14 L 362 286 L 38 286 Z', strokeWidth: 1.7 },
      { step: 0, kind: 'ink', d: 'M 50 24 L 350 24 L 350 250 L 50 250 Z', strokeWidth: 1.3 },
      { step: 0, kind: 'guide', d: circlePath(148, 126, 39) + ' ' + circlePath(252, 130, 38), hideFromStep: 4 },
      { step: 0, kind: 'guide', d: 'M 155 86 L 141 178 M 110 132 L 188 136 M 245 92 L 258 179 M 214 136 L 291 132', hideFromStep: 4 },
      // Right girl's cardigan/shoulders (behind left girl)
      { step: 0, kind: 'ink', d: 'M 204 250 Q 214 206 244 198 Q 258 212 274 198 Q 316 206 334 250', fill: '#fffdf8' },
      { step: 0, kind: 'ink', d: 'M 244 176 L 244 200 M 268 174 L 270 198' },
      // Left girl's cozy sweater/shoulders (overlapping slightly in front!)
      { step: 0, kind: 'ink', d: 'M 64 250 Q 74 206 122 196 Q 142 212 162 196 Q 202 204 216 250', fill: '#fffdf8' },
      { step: 0, kind: 'ink', d: 'M 130 172 L 126 198 M 156 174 L 154 198' },
      { step: 0, kind: 'detail', d: 'M 122 196 Q 142 218 162 196 M 244 198 Q 258 216 274 198', strokeWidth: 1.4 },

      // Step 1: Faces & expressive features
      // Left girl face contour + neck collar + wink + big laugh
      { step: 1, kind: 'ink', d: 'M 110 120 Q 108 154 134 172 Q 144 179 158 174 Q 184 158 186 124 Q 182 90 148 87 Q 116 90 110 120 Z', fill: '#fffdf8' },
      { step: 1, kind: 'ink', d: 'M 118 130 Q 130 120 142 130', strokeWidth: 2.5 },
      { step: 1, kind: 'ink', d: ellipsePath(130, 135, 7.2, 8.2), fill: 'url(#g-iris)', strokeWidth: 1.5 },
      { step: 1, kind: 'detail', d: circlePath(130, 136, 3.6), fill: '#0f172a' },
      { step: 1, kind: 'ink', d: 'M 154 135 Q 165 124 176 136 M 172 135 L 179 132', strokeWidth: 2.4 },
      { step: 1, kind: 'ink', d: 'M 119 116 Q 130 110 141 116 M 156 118 Q 167 113 177 120', strokeWidth: 1.6 },
      { step: 1, kind: 'ink', d: 'M 145 144 Q 147 148 144 150', strokeWidth: 1.4 },
      { step: 1, kind: 'ink', d: 'M 131 156 Q 144 160 157 156 Q 154 169 143 169 Q 133 168 131 156 Z', fill: '#334155', strokeWidth: 1.6 },
      { step: 1, kind: 'detail', d: 'M 116 146 L 120 150 M 121 146 L 125 150 M 164 148 L 168 152 M 169 148 L 173 152', strokeWidth: 1.1, opacity: 0.55 },

      // Right girl face contour + two sparkling eyes + cute cat-smile
      { step: 1, kind: 'ink', d: 'M 215 128 Q 216 160 244 176 Q 257 182 269 175 Q 291 158 289 124 Q 282 94 248 92 Q 218 96 215 128 Z', fill: '#fffdf8' },
      { step: 1, kind: 'ink', d: 'M 224 134 Q 235 124 246 134 M 258 132 Q 269 122 280 132', strokeWidth: 2.5 },
      { step: 1, kind: 'ink', d: ellipsePath(235, 139, 6.8, 7.8) + ' ' + ellipsePath(269, 137, 6.8, 7.8), fill: 'url(#g-iris)', strokeWidth: 1.5 },
      { step: 1, kind: 'detail', d: circlePath(235, 140, 3.4) + ' ' + circlePath(269, 138, 3.4), fill: '#0f172a' },
      { step: 1, kind: 'ink', d: 'M 225 119 Q 236 113 246 118 M 259 117 Q 270 111 280 117', strokeWidth: 1.6 },
      { step: 1, kind: 'ink', d: 'M 252 147 Q 254 150 251 152', strokeWidth: 1.4 },
      { step: 1, kind: 'ink', d: 'M 240 160 Q 247 167 253 161 Q 260 167 266 159', strokeWidth: 1.8 },
      { step: 1, kind: 'detail', d: 'M 222 148 L 226 152 M 227 148 L 231 152 M 274 146 L 278 150 M 279 146 L 283 150', strokeWidth: 1.1, opacity: 0.55 },
      // Little bow on right girl's cardigan collar
      { step: 1, kind: 'ink', d: 'M 258 214 L 248 208 L 248 220 Z M 258 214 L 268 208 L 268 220 Z', fill: '#fffdf8', strokeWidth: 1.4 },

      // Step 2: Contrasting Hairstyles (Short Bob vs. High Twintails!)
      // Left girl: sleek short bob + side-swept bangs + star hairclip
      {
        step: 2,
        kind: 'ink',
        d: 'M 154 74 Q 104 74 94 124 Q 88 164 110 186 Q 124 184 124 166 Q 112 152 110 122 Q 124 102 140 117 Q 152 98 168 119 Q 178 106 186 124 Q 186 154 174 168 Q 174 184 186 184 Q 202 162 199 124 Q 194 78 154 74 Z',
        fill: '#fffdf8'
      },
      { step: 2, kind: 'ink', d: starPath(115, 102, 7.5, 3.2), fill: '#fffdf8', strokeWidth: 1.4 },
      { step: 2, kind: 'detail', d: 'M 134 80 Q 108 102 104 148 M 174 82 Q 192 108 190 152', strokeWidth: 1.2, opacity: 0.65 },

      // Right girl: high bouncy twintails + cute ties + fluffy bangs
      // Left twintail tucked gracefully behind/between heads
      {
        step: 2,
        kind: 'ink',
        d: 'M 214 96 Q 196 112 198 158 Q 202 184 214 196 Q 219 170 214 134 Z',
        fill: '#fffdf8'
      },
      // Right twintail swooping playfully outward
      {
        step: 2,
        kind: 'ink',
        d: 'M 288 98 Q 332 108 338 156 Q 340 192 318 214 Q 316 184 308 156 Q 300 128 286 114 Z',
        fill: '#fffdf8'
      },
      // Main crown & fluffy bangs
      {
        step: 2,
        kind: 'ink',
        d: 'M 248 80 Q 208 84 206 130 Q 214 114 226 120 Q 238 102 252 120 Q 264 102 276 120 Q 286 112 293 130 Q 294 84 248 80 Z',
        fill: '#fffdf8'
      },
      // Hair tie scrunchies
      { step: 2, kind: 'ink', d: ellipsePath(214, 96, 7, 5) + ' ' + ellipsePath(288, 98, 7, 5), fill: '#fffdf8', strokeWidth: 1.6 },
      { step: 2, kind: 'detail', d: 'M 304 114 Q 324 142 324 192 M 234 86 Q 222 102 222 116 M 266 86 Q 278 102 278 116', strokeWidth: 1.2, opacity: 0.65 },

      // Step 3: Matching Peace Signs (V) + Floating Heart + Polaroid Details
      // Left friend's peace hand (overlapping bob & sweater cleanly)
      {
        step: 3,
        kind: 'ink',
        d: 'M 80 192 L 70 156 Q 72 150 79 154 L 89 188 L 95 153 Q 101 151 104 157 L 98 192 Q 106 196 105 210 Q 102 222 88 222 Q 75 220 75 204 Q 75 196 80 192 Z',
        fill: '#fffdf8',
        strokeWidth: 2
      },
      { step: 3, kind: 'detail', d: 'M 84 198 Q 92 196 98 202 M 82 206 Q 90 206 96 212 M 79 221 L 78 250 M 96 220 L 98 250', strokeWidth: 1.4 },

      // Right friend's peace hand (matching V tilted outward!)
      {
        step: 3,
        kind: 'ink',
        d: 'M 302 192 L 296 157 Q 299 151 305 154 L 311 188 L 321 154 Q 328 152 330 159 L 320 193 Q 327 198 325 212 Q 322 222 310 222 Q 296 220 296 205 Q 296 197 302 192 Z',
        fill: '#fffdf8',
        strokeWidth: 2
      },
      { step: 3, kind: 'detail', d: 'M 302 202 Q 308 196 316 198 M 304 212 Q 310 206 318 206 M 304 221 L 302 250 M 321 220 L 323 250', strokeWidth: 1.4 },

      // Floating center heart & sparkles + Polaroid caption doodles
      { step: 3, kind: 'ink', d: heartPath(200, 54, 13), fill: '#fffdf8', strokeWidth: 1.9 },
      { step: 3, kind: 'detail', d: sparklePath(74, 52, 10) + ' ' + sparklePath(326, 48, 11) + ' ' + sparklePath(200, 34, 5), strokeWidth: 1.4 },
      { step: 3, kind: 'ink', d: heartPath(200, 268, 6.5), strokeWidth: 1.5 },
      { step: 3, kind: 'detail', d: 'M 138 268 Q 154 263 170 268 Q 178 271 184 267 M 216 268 Q 232 263 248 268 Q 256 271 262 267', strokeWidth: 1.4, opacity: 0.65 },

      // Step 4: Hair sheen, overlap occlusion, soft cheek blush & crisp highlights
      {
        step: 4,
        kind: 'shade',
        d: 'M 154 74 Q 104 74 94 124 Q 88 164 110 186 Q 124 184 124 166 Q 112 152 110 122 Q 124 102 140 117 Q 152 98 168 119 Q 178 106 186 124 Q 186 154 174 168 Q 174 184 186 184 Q 202 162 199 124 Q 194 78 154 74 Z',
        fill: 'url(#g-hair-sheen)',
        opacity: 0.72
      },
      {
        step: 4,
        kind: 'shade',
        d: 'M 248 80 Q 208 84 206 130 Q 214 114 226 120 Q 238 102 252 120 Q 264 102 276 120 Q 286 112 293 130 Q 294 84 248 80 Z',
        fill: 'url(#g-hair-sheen)',
        opacity: 0.52
      },
      {
        step: 4,
        kind: 'shade',
        d: 'M 288 98 Q 332 108 338 156 Q 340 192 318 214 Q 316 184 308 156 Q 300 128 286 114 Z M 214 96 Q 196 112 198 158 Q 202 184 214 196 Q 219 170 214 134 Z',
        fill: '#475569',
        opacity: 0.42,
        soft: true
      },
      // Contact/overlap shadows under chins & between shoulders
      {
        step: 4,
        kind: 'shade',
        d: 'M 128 174 Q 144 184 156 176 L 154 192 L 127 190 Z M 244 178 Q 258 186 269 176 L 269 192 L 244 192 Z',
        fill: '#1e293b',
        opacity: 0.45,
        soft: true
      },
      {
        step: 4,
        kind: 'shade',
        d: 'M 196 206 L 222 206 L 226 250 L 204 250 Z',
        fill: '#1e293b',
        opacity: 0.32,
        soft: true
      },
      // Subtle blush ovals & soft center heart shading
      {
        step: 4,
        kind: 'shade',
        d: ellipsePath(118, 148, 8, 4.5) + ' ' + ellipsePath(170, 150, 8, 4.5) + ' ' + ellipsePath(226, 150, 8, 4.5) + ' ' + ellipsePath(278, 148, 8, 4.5),
        fill: '#94a3b8',
        opacity: 0.35,
        soft: true
      },
      // Crisp lifted white eye catchlights & hair crown highlights
      {
        step: 4,
        kind: 'highlight',
        d:
          circlePath(127, 131, 2.5) + ' ' + circlePath(134, 139, 1.3) + ' ' +
          circlePath(232, 135, 2.4) + ' ' + circlePath(238, 142, 1.2) + ' ' +
          circlePath(266, 133, 2.4) + ' ' + circlePath(272, 140, 1.2),
        fill: '#ffffff',
        opacity: 0.98
      },
      {
        step: 4,
        kind: 'highlight',
        d: 'M 122 96 Q 152 84 180 98 M 224 98 Q 248 88 274 98 M 310 132 Q 324 150 324 174',
        strokeWidth: 4.2,
        opacity: 0.85,
        soft: true
      }
    ]
  },

  // ============================================================================
  // LESSON 38: Retrato Mágico a Contraluz (Luz de Borde)
  // ============================================================================
  {
    id: 'n10-contraluz-estelar',
    levelId: 'nivel-10',
    order: 38,
    title: 'Retrato Mágico a Contraluz (Luz de Borde)',
    subtitle: 'Iluminación anime dramática: rostro en penumbra y borde luminoso contra el cielo nocturno',
    emoji: '🌟',
    category: 'maestria',
    difficulty: 'Maestría',
    durationMinutes: 18,
    materials: ['Lápices HB, 2B, 4B y 6B', 'Difumino', 'Goma moldeable y goma lápiz', 'Hoja de dibujo'],
    steps: [
      {
        title: 'Encaje mirando al cielo y halo de luz trasera',
        instruction:
          'Con HB muy suave encajá el rostro en 3/4 mirando levemente hacia arriba y a la derecha, los hombros delicados y un gran círculo guía detrás de la cabeza: ¡de ahí va a venir toda la luz de estrella!',
        tip: 'En un contraluz la fuente de luz está DETRÁS del personaje, por eso los bordes se encienden como fuego blanco.',
        action: 'suave'
      },
      {
        title: 'Expresión serena y cabello largo flotando al viento',
        instruction:
          'Trazá los ojos serenos mirando hacia la luz, la nariz delicada y mechones largos de cabello que se sueltan al viento. Esos mechones finitos en el aire se van a ver increíbles cuando les saques luz de borde.',
        tip: 'Dibujá 3 o 4 mechones sueltos escapándose hacia el cielo: dan movimiento mágico al retrato.',
        action: 'normal'
      },
      {
        title: 'Cielo estrellado profundo detrás de la silueta',
        instruction:
          'Con 4B y 6B cubrí el fondo nocturno de forma pareja (más suave cerca del halo detrás de la cabeza y más oscuro en las esquinas), dejando la luna creciente y varias estrellas brillantes recortadas en blanco.',
        tip: 'Un fondo oscuro bien parejo es el secreto para que la luz blanca del último paso brille de verdad.',
        action: 'firme'
      },
      {
        title: 'Penumbra suave sobre el rostro y el cabello (contraluz)',
        instruction:
          'Acá viene el truco profesional: como la luz está atrás, sombreá el FRENTE del rostro, el cuello y el pelo con un tono gris medio suave usando 2B y difumino, dejando una franjita libre justo en el borde exterior.',
        tip: 'No tengas miedo de oscurecer el rostro un poco más de lo normal: cuanto más suave la penumbra frontal, más mágico el contraste.',
        action: 'firme'
      },
      {
        title: '¡Luz de borde (Rim Light) con goma lápiz!',
        instruction:
          'Con la goma moldeable en punta (o goma lápiz) levantá un filo blanco súper nítido recorriendo el contorno del pelo, la frente, la mejilla, el hombro y los mechones sueltos. Sumá destellos en los ojos y estrellas.',
        tip: '¡Mirá cómo ese único filo blanco enciende todo el dibujo como una escena de película anime!',
        action: 'goma'
      }
    ],
    strokes: [
      // NOTE: Step 2 starry backdrop & character base mask sit first in array order so they render
      // cleanly BEHIND Steps 0-1 ink lines when activeStep >= 2, and stay hidden on Steps 0-1!
      { step: 2, kind: 'shade', d: 'M 24 16 L 376 16 L 376 284 L 24 284 Z', fill: '#0f172a', opacity: 0.88 },
      { step: 2, kind: 'shade', d: circlePath(216, 134, 96), fill: '#cbd5e1', opacity: 0.24, soft: true },
      { step: 2, kind: 'shade', d: circlePath(216, 134, 58), fill: '#f8fafc', opacity: 0.22, soft: true },
      // Character silhouette mid-tone base (keeps character lighter than midnight sky on Step 2)
      {
        step: 2,
        kind: 'shade',
        d: 'M 192 64 Q 140 68 122 124 Q 98 166 78 242 L 106 284 L 296 284 Q 284 242 238 228 L 214 218 L 214 192 Q 238 178 244 146 Q 248 112 236 86 Q 222 66 192 64 Z',
        fill: '#cbd5e1',
        opacity: 0.94
      },

      // Step 0: Cinematic frame + Loomis 3/4 upward tilt + backlight halo guide + head/shoulders
      { step: 0, kind: 'ink', d: 'M 24 16 L 376 16 L 376 284 L 24 284 Z', strokeWidth: 1.8 },
      { step: 0, kind: 'guide', d: circlePath(216, 134, 96), hideFromStep: 3 },
      { step: 0, kind: 'guide', d: circlePath(192, 130, 46) + ' ' + ellipsePath(168, 134, 22, 30), hideFromStep: 3 },
      { step: 0, kind: 'guide', d: 'M 218 86 Q 244 128 232 192 M 176 130 Q 214 124 242 128', hideFromStep: 3 },
      { step: 0, kind: 'ink', d: 'M 162 164 Q 168 190 198 198 Q 224 202 236 184 Q 244 166 244 144 Q 246 124 238 104' },
      { step: 0, kind: 'ink', d: 'M 172 190 L 166 226 Q 124 240 100 284 M 214 196 L 218 228 Q 268 238 294 284' },
      { step: 0, kind: 'ink', d: 'M 152 234 Q 194 252 234 234 Q 224 268 192 272 Q 160 266 152 234 Z' },

      // Step 1: Serene anime features + dramatic wind-swept hair & floating strands
      { step: 1, kind: 'ink', d: 'M 192 114 Q 206 106 218 112 M 228 110 Q 237 106 243 110', strokeWidth: 1.6 },
      { step: 1, kind: 'ink', d: 'M 194 126 Q 207 117 219 125', strokeWidth: 2.5 },
      { step: 1, kind: 'ink', d: ellipsePath(207, 131, 6.8, 7.6), fill: 'url(#g-iris)', strokeWidth: 1.4 },
      { step: 1, kind: 'detail', d: circlePath(208, 131, 3.3), fill: '#0f172a' },
      { step: 1, kind: 'ink', d: 'M 229 124 Q 237 117 244 123', strokeWidth: 2.3 },
      { step: 1, kind: 'ink', d: ellipsePath(236, 129, 4.6, 6.8), fill: 'url(#g-iris)', strokeWidth: 1.3 },
      { step: 1, kind: 'detail', d: circlePath(237, 129, 2.3), fill: '#0f172a' },
      { step: 1, kind: 'ink', d: 'M 226 136 Q 236 146 232 152 Q 228 154 224 152', strokeWidth: 1.5 },
      { step: 1, kind: 'ink', d: 'M 212 168 Q 222 172 231 167 M 216 175 Q 223 177 228 174', strokeWidth: 1.5 },

      // Dramatic wind-swept hair masses billowing across the frame
      {
        step: 1,
        kind: 'ink',
        d: 'M 206 62 Q 142 58 116 116 Q 92 170 64 238 Q 92 234 114 198 Q 100 242 94 276 Q 128 248 142 198 Q 146 164 154 134'
      },
      {
        step: 1,
        kind: 'ink',
        d: 'M 206 62 Q 248 66 250 112 Q 242 94 222 86 Q 204 102 188 122 Q 186 96 166 118 Q 158 140 162 166'
      },
      // Floating wind-blown hair strands catching the starlight!
      {
        step: 1,
        kind: 'ink',
        d: 'M 142 78 Q 92 92 56 138 M 120 120 Q 78 148 48 192 M 234 72 Q 274 74 304 106 M 248 100 Q 284 112 310 144',
        strokeWidth: 1.7
      },

      // Step 2: Crescent moon & starry night sky twinkling stars
      {
        step: 2,
        kind: 'highlight',
        d: 'M 330 42 A 20 20 0 1 0 346 72 A 18 18 0 0 1 330 42 Z',
        fill: '#ffffff',
        opacity: 0.94
      },
      {
        step: 2,
        kind: 'highlight',
        d:
          sparklePath(72, 54, 11) + ' ' + sparklePath(306, 178, 9) + ' ' +
          sparklePath(96, 114, 6) + ' ' + sparklePath(280, 56, 7) + ' ' +
          circlePath(56, 84, 2) + ' ' + circlePath(122, 42, 1.8) + ' ' +
          circlePath(262, 38, 1.6) + ' ' + circlePath(344, 126, 2.1) + ' ' +
          circlePath(336, 224, 1.8) + ' ' + circlePath(52, 260, 1.7),
        fill: '#ffffff',
        opacity: 0.92
      },

      // Step 3: Soft front-facing shadow (contraluz mid-dark tones leaving rim edge clean!)
      {
        step: 3,
        kind: 'shade',
        d: 'M 164 118 Q 186 96 226 102 Q 236 134 232 178 Q 214 196 184 192 Q 162 176 164 118 Z',
        fill: '#475569',
        opacity: 0.56,
        soft: true
      },
      // Deeper hair mass & neck/collar shadow in front
      {
        step: 3,
        kind: 'shade',
        d: 'M 202 68 Q 146 66 122 122 Q 100 172 78 232 L 116 196 L 106 266 L 140 198 L 154 134 Q 178 92 222 86 Q 242 94 244 106 Q 240 72 202 68 Z',
        fill: '#1e293b',
        opacity: 0.72,
        soft: true
      },
      {
        step: 3,
        kind: 'shade',
        d: 'M 172 192 Q 198 206 214 198 L 218 230 L 284 284 L 110 284 L 166 226 Z',
        fill: '#334155',
        opacity: 0.68,
        soft: true
      },
      {
        step: 3,
        kind: 'detail',
        d: 'M 166 84 Q 124 126 104 196 M 136 144 Q 114 196 104 252 M 192 246 Q 192 262 194 282',
        strokeWidth: 1.2,
        opacity: 0.55
      },

      // Step 4: MAGIC RIM LIGHT! Double-layered glowing white outer halo + razor-crisp white edge
      // Layer A: Soft luminous bloom halo along hair, face profile & shoulders
      {
        step: 4,
        kind: 'highlight',
        d: 'M 148 68 Q 198 56 238 78 Q 252 94 248 118 M 242 122 Q 246 144 238 176 Q 228 192 214 196 M 218 228 Q 266 238 292 280 M 164 226 Q 124 240 102 280 M 142 78 Q 92 92 56 138 M 234 72 Q 274 74 304 106',
        strokeWidth: 7.5,
        opacity: 0.48,
        soft: true
      },
      // Layer B: Razor-crisp bright white kneaded-eraser rim edge!
      {
        step: 4,
        kind: 'highlight',
        d: 'M 148 68 Q 198 56 238 78 Q 252 94 248 116',
        strokeWidth: 3.1,
        opacity: 0.99
      },
      {
        step: 4,
        kind: 'highlight',
        d: 'M 242 122 Q 246 146 238 176 Q 228 192 215 196',
        strokeWidth: 2.8,
        opacity: 0.99
      },
      {
        step: 4,
        kind: 'highlight',
        d: 'M 220 229 Q 266 239 292 280 M 164 226 Q 124 240 102 280',
        strokeWidth: 2.7,
        opacity: 0.97
      },
      {
        step: 4,
        kind: 'highlight',
        d: 'M 142 78 Q 92 92 56 138 M 118 122 Q 78 148 50 190 M 234 72 Q 274 74 304 106 M 248 100 Q 284 112 308 142',
        strokeWidth: 2.2,
        opacity: 0.96
      },
      // Glowing eye catchlights & stardust motes floating near her cheek
      {
        step: 4,
        kind: 'highlight',
        d:
          circlePath(209, 128, 2.3) + ' ' + circlePath(205, 134, 1.1) + ' ' +
          circlePath(237, 127, 1.9) + ' ' +
          sparklePath(264, 152, 6) + ' ' + sparklePath(146, 178, 5) + ' ' +
          circlePath(256, 128, 1.8) + ' ' + circlePath(276, 184, 1.6),
        fill: '#ffffff',
        opacity: 0.99
      }
    ]
  },

  // ============================================================================
  // LESSON 39: Tu Primera Página de Manga (3 Viñetas)
  // ============================================================================
  {
    id: 'n10-pagina-manga-3-vinetas',
    levelId: 'nivel-10',
    order: 39,
    title: 'Tu Primera Página de Manga (3 Viñetas)',
    subtitle: 'Narrativa secuencial, cambios de plano, globo de diálogo y líneas cinéticas',
    emoji: '💬',
    category: 'maestria',
    difficulty: 'Maestría',
    durationMinutes: 18,
    materials: ['Lápices HB, 2B y 4B', 'Regla', 'Goma moldeable', 'Hoja de dibujo'],
    steps: [
      {
        title: 'Diagramación profesional: 3 viñetas y calles blancas',
        instruction:
          'Usá la regla con HB para trazar 3 viñetas con calles blancas prolijas entre ellas: arriba una viñeta panorámica para ubicar la historia, abajo a la izquierda un primer plano emotivo y a la derecha el remate feliz.',
        tip: 'Cambiar el tamaño de cámara entre viñetas (lejos → cerca → acción) hace que el lector SIENTA el ritmo de tu cómic.',
        action: 'suave'
      },
      {
        title: 'Viñeta 1 (Plano General): El encuentro en la vereda',
        instruction:
          'En la viñeta superior dibujá una vereda tranquila con pared bajita, farol y arbolito: nuestra protagonista camina desde la izquierda y descubre a un gatito curioso sentado sobre el muro.',
        tip: 'En un plano general no hace falta dibujar cada pestaña: priorizá siluetas claras para que se entienda la escena de un vistazo.',
        action: 'normal'
      },
      {
        title: 'Viñeta 2 (Primer Plano): Mirada estrellada y globo de diálogo',
        instruction:
          'En la viñeta inferior izquierda acercá la cámara al rostro: dibujá ojos enormes llenos de estrellitas mirando al gatito y sumá un globo de diálogo limpio con un corazón y signo de admiración.',
        tip: 'Mantené SIEMPRE el mismo peinado y flequillo en las 3 viñetas: esa continuidad hace que reconozcamos al personaje al instante.',
        action: 'normal'
      },
      {
        title: 'Viñeta 3 (Reacción Dinámica): Abrazo feliz y líneas cinéticas',
        instruction:
          'En la última viñeta dibujá el gran abrazo: ojos cerrados de pura alegría, el gatito ronroneando junto a su mejilla y líneas cinéticas de manga irradiando desde los bordes hacia el centro.',
        tip: 'Dejá un círculo limpio alrededor de las caras donde frenan las líneas cinéticas para que el abrazo brille con claridad.',
        action: 'normal'
      },
      {
        title: 'Tramas de grafito, contrastes manga y brillos',
        instruction:
          'Con 4B rellená el cabello oscuro en las 3 viñetas (¡truco clave del manga en blanco y negro!), agregá tramas suaves en el cielo y la pared, y levantá con goma las estrellitas de los ojos.',
        tip: 'Alternar blancos puros (el globo), grises suaves (fondo) y negros firmes (pelo) le da aspecto de manga impreso real.',
        action: 'firme'
      }
    ],
    strokes: [
      // Step 0: 3-Panel Manga Page Layout + gutters + camera guides
      { step: 0, kind: 'ink', d: 'M 24 18 L 376 18 L 376 134 L 24 134 Z', strokeWidth: 2.4 },
      { step: 0, kind: 'ink', d: 'M 24 146 L 194 146 L 194 282 L 24 282 Z', strokeWidth: 2.4 },
      { step: 0, kind: 'ink', d: 'M 206 146 L 376 146 L 376 282 L 206 282 Z', strokeWidth: 2.4 },
      // Guides inside each panel (horizon, close-up face circle, dynamic burst zone)
      { step: 0, kind: 'guide', d: 'M 26 98 L 374 98 M 118 52 L 118 130', hideFromStep: 4 },
      { step: 0, kind: 'guide', d: circlePath(90, 224, 42) + ' ' + 'M 48 224 L 132 224', hideFromStep: 4 },
      { step: 0, kind: 'guide', d: circlePath(292, 224, 44), hideFromStep: 4 },

      // Step 1: PANEL 1 (Top Wide: x 24..376, y 18..134) — Cozy street & cat encounter
      // Sidewalk perspective, low brick garden wall, cozy streetlamp, tree & clouds
      { step: 1, kind: 'ink', d: 'M 24 106 L 376 106 M 24 88 L 376 88', strokeWidth: 1.5 },
      { step: 1, kind: 'detail', d: 'M 72 88 L 72 106 M 176 88 L 176 106 M 244 88 L 244 106 M 332 88 L 332 106 M 24 120 L 376 120', strokeWidth: 1.1, opacity: 0.45 },
      // Fluffy tree bushes & classic streetlamp on the left
      { step: 1, kind: 'ink', d: 'M 24 68 Q 42 46 66 56 Q 86 44 102 64 Q 112 74 104 88', strokeWidth: 1.5 },
      { step: 1, kind: 'ink', d: 'M 64 106 L 64 42 Q 64 32 76 32 L 82 32', strokeWidth: 1.8 },
      { step: 1, kind: 'ink', d: 'M 76 32 L 88 32 L 86 44 L 78 44 Z', fill: '#fffdf8', strokeWidth: 1.4 },
      // Soft clouds on upper right
      { step: 1, kind: 'detail', d: 'M 294 42 Q 306 30 322 36 Q 338 28 352 40 Q 360 46 350 50 L 296 50 Q 288 48 294 42 Z', strokeWidth: 1.2, opacity: 0.65 },
      // Protagonist walking from left-center noticing the kitten (signature bob + side ponytail!)
      { step: 1, kind: 'ink', d: circlePath(146, 58, 14), fill: '#fffdf8', strokeWidth: 1.7 },
      { step: 1, kind: 'ink', d: 'M 134 54 Q 134 40 148 40 Q 162 42 161 58 Q 154 50 146 53 Q 140 50 134 54 Z', fill: '#fffdf8', strokeWidth: 1.6 },
      { step: 1, kind: 'ink', d: 'M 134 52 Q 118 54 118 70 Q 124 72 130 62', fill: '#fffdf8', strokeWidth: 1.5 },
      { step: 1, kind: 'ink', d: 'M 140 72 L 130 108 L 160 108 L 154 72 Z', fill: '#fffdf8', strokeWidth: 1.7 },
      { step: 1, kind: 'ink', d: 'M 152 78 L 168 92 M 138 108 L 134 134 M 150 108 L 156 134', strokeWidth: 1.8 },
      // Little exclamation curiosity mark above protagonist
      { step: 1, kind: 'ink', d: 'M 172 44 L 170 54 M 170 58 L 170 60', strokeWidth: 1.8 },
      // Tiny adorable stray kitten perched on the wall at (284, 74)
      { step: 1, kind: 'ink', d: ellipsePath(284, 77, 11, 10), fill: '#fffdf8', strokeWidth: 1.6 },
      { step: 1, kind: 'ink', d: circlePath(276, 63, 9), fill: '#fffdf8', strokeWidth: 1.6 },
      { step: 1, kind: 'ink', d: 'M 269 57 L 268 48 L 275 54 M 280 54 L 285 48 L 285 57', strokeWidth: 1.5 },
      { step: 1, kind: 'ink', d: 'M 294 82 Q 312 76 310 60 Q 308 52 302 56', strokeWidth: 1.6 },
      { step: 1, kind: 'detail', d: circlePath(273, 62, 1.5) + ' ' + circlePath(279, 62, 1.5), fill: '#0f172a' },
      // Musical note above kitten
      { step: 1, kind: 'ink', d: 'M 254 48 L 254 38 L 262 36 L 262 45', strokeWidth: 1.4 },
      { step: 1, kind: 'detail', d: circlePath(252, 49, 2.2) + ' ' + circlePath(260, 46, 2.2), fill: '#0f172a' },

      // Step 2: PANEL 2 (Bottom-Left Close-Up: x 24..194, y 146..282) — Sparkling Eyes + Speech Bubble
      // Close-up shoulders & neck
      { step: 2, kind: 'ink', d: 'M 40 282 Q 52 262 76 258 L 106 258 Q 130 264 142 282', fill: '#fffdf8', strokeWidth: 1.9 },
      { step: 2, kind: 'ink', d: 'M 78 248 L 78 262 M 102 248 L 102 262', strokeWidth: 1.8 },
      // Close-up face contour
      { step: 2, kind: 'ink', d: 'M 50 212 Q 50 246 82 256 Q 90 258 98 256 Q 130 246 130 212 Q 128 178 90 176 Q 52 178 50 212 Z', fill: '#fffdf8', strokeWidth: 2 },
      // Matching bob + side ponytail hairstyle (continuity with Panel 1!)
      {
        step: 2,
        kind: 'ink',
        d: 'M 90 166 Q 44 168 38 214 Q 36 244 52 260 Q 60 256 58 240 Q 52 224 52 204 Q 64 190 78 206 Q 90 188 104 206 Q 116 192 128 206 Q 128 228 122 242 Q 122 258 132 258 Q 144 242 140 212 Q 136 168 90 166 Z',
        fill: '#fffdf8',
        strokeWidth: 1.9
      },
      { step: 2, kind: 'ink', d: 'M 44 196 Q 28 204 28 238 Q 34 242 40 226', fill: '#fffdf8', strokeWidth: 1.7 },
      // Huge awestruck sparkling anime eyes!
      { step: 2, kind: 'ink', d: 'M 58 218 Q 70 208 82 218 M 98 218 Q 110 208 122 218', strokeWidth: 2.7 },
      { step: 2, kind: 'ink', d: ellipsePath(70, 224, 8.5, 9.5) + ' ' + ellipsePath(110, 224, 8.5, 9.5), fill: 'url(#g-iris)', strokeWidth: 1.6 },
      { step: 2, kind: 'detail', d: circlePath(70, 225, 4.2) + ' ' + circlePath(110, 225, 4.2), fill: '#0f172a' },
      { step: 2, kind: 'ink', d: 'M 60 205 Q 70 200 80 204 M 100 204 Q 110 200 120 205', strokeWidth: 1.5 },
      { step: 2, kind: 'ink', d: 'M 90 232 L 91 235', strokeWidth: 1.4 },
      { step: 2, kind: 'ink', d: ellipsePath(90, 245, 5.5, 4.5), fill: '#334155', strokeWidth: 1.6 },
      { step: 2, kind: 'detail', d: 'M 56 236 L 60 240 M 61 236 L 65 240 M 115 236 L 119 240 M 120 236 L 124 240', strokeWidth: 1.1, opacity: 0.6 },
      // Classic rounded manga speech bubble at upper-right of Panel 2
      {
        step: 2,
        kind: 'ink',
        d: 'M 148 154 Q 186 154 186 176 Q 186 198 154 198 Q 144 198 138 195 L 124 206 L 130 191 Q 116 186 116 176 Q 116 154 148 154 Z',
        fill: '#fffdf8',
        strokeWidth: 1.8
      },
      // Expressive heart + "!" inside the speech bubble
      { step: 2, kind: 'ink', d: heartPath(144, 176, 8.5), strokeWidth: 1.6 },
      { step: 2, kind: 'ink', d: 'M 164 166 L 163 179 M 163 184 L 163 186', strokeWidth: 2.3 },

      // Step 3: PANEL 3 (Bottom-Right Dynamic Reaction: x 206..376, y 146..282) — Happy Hug + Speed Lines!
      // Radiating manga speed lines from panel edges inward (stopping around center!)
      {
        step: 3,
        kind: 'detail',
        d:
          'M 208 148 L 246 182 M 234 148 L 260 176 M 264 148 L 276 172 M 298 148 L 296 170 M 332 148 L 318 176 M 374 148 L 336 186 ' +
          'M 374 176 L 344 198 M 374 208 L 348 214 M 374 240 L 348 232 M 374 274 L 342 252 ' +
          'M 208 178 L 238 198 M 208 212 L 234 218 M 208 248 L 236 238 M 208 278 L 240 256',
        strokeWidth: 1.2,
        opacity: 0.72
      },
      // Protagonist hugging the kitten happily!
      { step: 3, kind: 'ink', d: 'M 228 282 Q 238 250 264 246 L 314 246 Q 340 252 350 282', fill: '#fffdf8', strokeWidth: 2 },
      // Character head tilted joyfully right toward the kitten
      { step: 3, kind: 'ink', d: 'M 244 214 Q 246 244 274 252 Q 294 252 308 236 Q 314 214 306 192 Q 290 178 266 182 Q 244 188 244 214 Z', fill: '#fffdf8', strokeWidth: 2 },
      // Same recognizable bob + side ponytail hair!
      {
        step: 3,
        kind: 'ink',
        d: 'M 272 174 Q 236 178 232 216 Q 232 242 246 254 Q 254 250 252 234 Q 246 220 248 204 Q 260 192 272 206 Q 284 190 296 206 Q 306 196 312 208 Q 314 174 272 174 Z',
        fill: '#fffdf8',
        strokeWidth: 1.9
      },
      { step: 3, kind: 'ink', d: 'M 238 200 Q 222 208 224 238 Q 232 240 236 224', fill: '#fffdf8', strokeWidth: 1.7 },
      // Ecstatic closed happy eyes (^ ^) + big joyous smile
      { step: 3, kind: 'ink', d: 'M 256 220 Q 264 210 272 220 M 284 218 Q 292 208 300 218', strokeWidth: 2.4 },
      { step: 3, kind: 'ink', d: 'M 268 232 Q 280 236 290 231 Q 288 245 278 245 Q 269 244 268 232 Z', fill: '#334155', strokeWidth: 1.6 },
      // Kitten snuggled right against her cheek!
      { step: 3, kind: 'ink', d: ellipsePath(324, 240, 20, 17), fill: '#fffdf8', strokeWidth: 1.9 },
      { step: 3, kind: 'ink', d: 'M 308 228 L 306 212 L 318 223 M 332 223 L 342 212 L 341 229', fill: '#fffdf8', strokeWidth: 1.8 },
      // Kitten happy eyes, whiskers & cute :3 smile
      { step: 3, kind: 'ink', d: 'M 314 238 Q 318 234 322 238 M 328 238 Q 332 234 336 238', strokeWidth: 1.7 },
      { step: 3, kind: 'ink', d: 'M 320 245 Q 323 248 325 245 Q 327 248 330 245', strokeWidth: 1.4 },
      { step: 3, kind: 'detail', d: 'M 304 242 L 296 240 M 304 246 L 296 248 M 344 242 L 352 240 M 344 246 L 352 248', strokeWidth: 1.1 },
      // Embracing arms + hands cradling the kitten
      { step: 3, kind: 'ink', d: 'M 254 264 Q 282 276 312 268 Q 324 264 320 256 Q 310 254 300 258 M 336 260 Q 348 266 344 282', fill: '#fffdf8', strokeWidth: 1.9 },
      // Floating joy heart & sparkles in Panel 3
      { step: 3, kind: 'ink', d: heartPath(328, 192, 8.5), fill: '#fffdf8', strokeWidth: 1.6 },
      { step: 3, kind: 'detail', d: sparklePath(252, 166, 7) + ' ' + sparklePath(354, 212, 6), strokeWidth: 1.3 },

      // Step 4: Manga screentone shading, solid dark hair continuity & bright eye sparkles
      // Panel 1: sky wash, wall tone, dark hair continuity
      { step: 4, kind: 'shade', d: 'M 25 19 L 375 19 L 375 88 L 25 88 Z', fill: 'url(#g-tb-soft)', opacity: 0.22 },
      { step: 4, kind: 'shade', d: 'M 25 88 L 375 88 L 375 106 L 25 106 Z', fill: '#64748b', opacity: 0.26 },
      {
        step: 4,
        kind: 'shade',
        d: 'M 134 54 Q 134 40 148 40 Q 162 42 161 58 Q 154 50 146 53 Q 140 50 134 54 Z M 134 52 Q 118 54 118 70 Q 124 72 130 62 Z',
        fill: '#1e293b',
        opacity: 0.85
      },
      // Panel 2: dark hair tone + soft background mood vignette + blush
      {
        step: 4,
        kind: 'shade',
        d: 'M 90 166 Q 44 168 38 214 Q 36 244 52 260 Q 60 256 58 240 Q 52 224 52 204 Q 64 190 78 206 Q 90 188 104 206 Q 116 192 128 206 Q 128 228 122 242 Q 122 258 132 258 Q 144 242 140 212 Q 136 168 90 166 Z M 44 196 Q 28 204 28 238 Q 34 242 40 226 Z',
        fill: 'url(#g-hair-sheen)',
        opacity: 0.82
      },
      { step: 4, kind: 'shade', d: ellipsePath(60, 238, 8, 4.5) + ' ' + ellipsePath(120, 238, 8, 4.5), fill: '#94a3b8', opacity: 0.42, soft: true },
      // Panel 3: dark hair tone + kitten cute ear/cheek blush + joy glow
      {
        step: 4,
        kind: 'shade',
        d: 'M 272 174 Q 236 178 232 216 Q 232 242 246 254 Q 254 250 252 234 Q 246 220 248 204 Q 260 192 272 206 Q 284 190 296 206 Q 306 196 312 208 Q 314 174 272 174 Z M 238 200 Q 222 208 224 238 Q 232 240 236 224 Z',
        fill: 'url(#g-hair-sheen)',
        opacity: 0.82
      },
      { step: 4, kind: 'shade', d: ellipsePath(258, 228, 7, 4) + ' ' + ellipsePath(298, 226, 7, 4), fill: '#94a3b8', opacity: 0.4, soft: true },
      // Crisp white starry eye highlights in Panel 2 + hair shine arcs!
      {
        step: 4,
        kind: 'highlight',
        d:
          sparklePath(67, 220, 4.2) + ' ' + circlePath(74, 229, 1.8) + ' ' +
          sparklePath(107, 220, 4.2) + ' ' + circlePath(114, 229, 1.8),
        fill: '#ffffff',
        opacity: 0.99
      },
      {
        step: 4,
        kind: 'highlight',
        d: 'M 62 184 Q 90 174 118 184 M 252 190 Q 276 180 298 190',
        strokeWidth: 4,
        opacity: 0.82,
        soft: true
      }
    ]
  },

  // ============================================================================
  // LESSON 40: ¡Tu Personaje Original (OC) — Hoja Final!
  // ============================================================================
  {
    id: 'n10-hoja-personaje-oc',
    levelId: 'nivel-10',
    order: 40,
    title: '¡Tu Personaje Original (OC) — Hoja Final!',
    subtitle: 'Hoja de diseño profesional: cuerpo entero, retrato expresivo, mascota y emblema de Maestría',
    emoji: '👑',
    category: 'maestria',
    difficulty: 'Maestría',
    durationMinutes: 22,
    materials: ['Lápices HB, 2B, 4B y 6B', 'Difumino', 'Goma moldeable y goma lápiz', 'Regla', 'Hoja de dibujo'],
    steps: [
      {
        title: 'Hoja de diseño profesional y proporciones de cuerpo entero',
        instruction:
          'Con HB y regla dividí la hoja como un estudio de animación: a la izquierda el cuerpo entero de tu Personaje Original (con marcas de altura), arriba a la derecha un medallón para su retrato y abajo el espacio para su mascota y emblema.',
        tip: 'Usá el canon de 6 cabezas y media y dale un leve giro de cadera (contrapposto) para que tu OC se vea viva y segura.',
        action: 'suave'
      },
      {
        title: 'Cuerpo entero de tu OC: outfit, peinado y lápiz estelar',
        instruction:
          'Vestí el maniquí con su diseño único: peinado fluido con hebilla de estrella, chaquetita corta con lazo, pollera tableada, medias altas y borcegos. ¡Una mano en la cintura y la otra sosteniendo un lápiz mágico con estrella!',
        tip: 'Animate a personalizar detalles (el largo del pelo, la ropa o el accesorio): ¡es TU personaje original!',
        action: 'normal'
      },
      {
        title: 'Retrato de expresión en primer plano (arriba derecha)',
        instruction:
          'Dentro del medallón superior dibujá un zoom expresivo de su cara con ojos brillantes, sonrisa radiante y la misma hebilla de estrella. Esta vista demuestra que dominás la consistencia de diseño.',
        tip: 'Verificá que el flequillo y el accesorio coincidan exactamente con la figura de cuerpo entero de la izquierda.',
        action: 'normal'
      },
      {
        title: 'Mascota compañera y Emblema de Maestría (abajo derecha)',
        instruction:
          'Dibujá a su gatito compañero sentado con un moñito haciendo juego y la cola enroscada, y al lado creá el Emblema Oficial de Estrella y Corona que sella tu graduación de Nivel 10.',
        tip: 'Que la mascota comparta un detalle con tu OC (como el moño o la estrella) une todo el universo visual.',
        action: 'normal'
      },
      {
        title: 'Sombreado de estudio, luces finales y ¡tu firma!',
        instruction:
          'Con 2B y 4B sombreá el brillo del cabello, los pliegues de la pollera, la sombra bajo las botas y el gatito. Levantá los brillos blancos en ojos, pelo y estrella, ¡firmá tu hoja final y sacale foto para Mi Carpeta!',
        tip: '¡FELICITACIONES! Completaste los 10 niveles y las 40 lecciones de Oli Academia: ya sos una verdadera artista.',
        action: 'goma'
      }
    ],
    strokes: [
      // Step 0: Pro Character Sheet Layout + Height Ticks + Full-Body Mannequin & Right-Zone Guides
      { step: 0, kind: 'ink', d: 'M 14 12 L 386 12 L 386 288 L 14 288 Z', strokeWidth: 1.9 },
      { step: 0, kind: 'detail', d: 'M 218 18 L 218 282 M 224 156 L 380 156', strokeWidth: 1.2, opacity: 0.45 },
      // Classic character-sheet height proportion ticks along left edge
      {
        step: 0,
        kind: 'guide',
        d: 'M 24 34 L 24 276 M 20 34 L 29 34 M 20 75 L 28 75 M 20 134 L 28 134 M 20 176 L 28 176 M 20 224 L 28 224 M 20 276 L 29 276',
        hideFromStep: 4
      },
      // Full-body mannequin guide (left column, center x=116)
      { step: 0, kind: 'guide', d: circlePath(116, 56, 19), hideFromStep: 4 },
      { step: 0, kind: 'guide', d: 'M 116 75 L 116 142 M 94 90 L 138 90 M 100 134 L 132 134 M 104 142 L 101 268 M 128 142 L 138 268', hideFromStep: 4 },
      { step: 0, kind: 'guide', d: 'M 94 92 L 74 120 L 98 136 M 138 92 L 158 112 L 168 88', hideFromStep: 4 },
      // Portrait medallion & kitten guides on the right
      { step: 0, kind: 'ink', d: circlePath(302, 84, 58), strokeWidth: 1.7 },
      { step: 0, kind: 'guide', d: circlePath(302, 84, 34) + ' ' + circlePath(270, 206, 20) + ' ' + ellipsePath(270, 248, 19, 20), hideFromStep: 4 },

      // Step 1: Full-Body OC (Left Column: x 36..204, y 28..276)
      // Back flowing hair silhouette behind shoulders
      { step: 1, kind: 'ink', d: 'M 100 44 Q 80 76 84 128 Q 92 132 100 116 M 132 44 Q 152 76 148 126 Q 140 130 132 114', fill: '#fffdf8', strokeWidth: 1.7 },
      // Legs, knee-high socks & chunky lace-up boots
      { step: 1, kind: 'ink', d: 'M 98 172 L 96 226 L 96 258 M 112 172 L 109 226 L 108 258', strokeWidth: 1.8 },
      { step: 1, kind: 'ink', d: 'M 122 172 L 128 226 L 132 258 M 136 172 L 142 226 L 146 258', strokeWidth: 1.8 },
      // Knee-high sock tops
      { step: 1, kind: 'detail', d: 'M 96 224 Q 103 227 109 224 M 128 224 Q 135 227 142 224', strokeWidth: 1.5 },
      // Chunky hero boots
      {
        step: 1,
        kind: 'ink',
        d: 'M 94 252 L 109 252 L 111 274 Q 100 278 88 274 Q 87 264 94 258 Z M 130 252 L 146 252 L 154 274 Q 142 278 130 274 Z',
        fill: '#fffdf8',
        strokeWidth: 1.9
      },
      // Pleated skirt (flaring gracefully from waist y=134 to hem y=174)
      {
        step: 1,
        kind: 'ink',
        d: 'M 100 134 L 132 134 L 148 174 Q 116 180 84 174 Z',
        fill: '#fffdf8',
        strokeWidth: 1.9
      },
      { step: 1, kind: 'detail', d: 'M 106 136 L 98 174 M 116 136 L 116 176 M 126 136 L 134 174', strokeWidth: 1.2, opacity: 0.72 },
      // Arms: left hand on hip + right arm raised holding magical star artist pencil!
      { step: 1, kind: 'ink', d: 'M 95 90 Q 72 108 74 124 Q 84 134 100 136 L 100 128 Q 88 124 85 119 Q 88 108 98 102', fill: '#fffdf8', strokeWidth: 1.8 },
      { step: 1, kind: 'ink', d: 'M 137 90 Q 154 102 158 112 L 166 88 L 173 92 Q 164 120 154 122 Q 142 114 134 104', fill: '#fffdf8', strokeWidth: 1.8 },
      // Cropped hero jacket / capelet + collar bow
      {
        step: 1,
        kind: 'ink',
        d: 'M 95 88 Q 116 96 137 88 L 134 134 L 98 134 Z',
        fill: '#fffdf8',
        strokeWidth: 1.9
      },
      { step: 1, kind: 'ink', d: 'M 98 88 L 116 104 L 134 88 M 116 102 L 109 109 L 116 112 L 123 109 Z', strokeWidth: 1.5 },
      // Neck & head + signature hair + star clip + joyful expression
      { step: 1, kind: 'ink', d: 'M 111 75 L 111 89 M 121 75 L 121 89', strokeWidth: 1.7 },
      { step: 1, kind: 'ink', d: 'M 98 54 Q 98 72 116 78 Q 134 72 134 54 Q 132 38 116 36 Q 100 38 98 54 Z', fill: '#fffdf8', strokeWidth: 1.8 },
      {
        step: 1,
        kind: 'ink',
        d: 'M 116 28 Q 92 30 92 56 Q 100 46 108 54 Q 116 42 124 54 Q 132 46 139 56 Q 140 30 116 28 Z',
        fill: '#fffdf8',
        strokeWidth: 1.8
      },
      { step: 1, kind: 'ink', d: starPath(100, 44, 5.5, 2.3), fill: '#fffdf8', strokeWidth: 1.3 },
      { step: 1, kind: 'detail', d: circlePath(108, 59, 2.5) + ' ' + circlePath(124, 59, 2.5), fill: '#0f172a' },
      { step: 1, kind: 'ink', d: 'M 112 68 Q 116 72 120 68', strokeWidth: 1.4 },
      // Giant stylish Star Artist Pencil held in her raised right hand!
      { step: 1, kind: 'ink', d: 'M 154 128 L 182 46 L 188 48 L 160 130 Z', fill: '#fffdf8', strokeWidth: 1.7 },
      { step: 1, kind: 'ink', d: starPath(187, 38, 10.5, 4.5), fill: '#fffdf8', strokeWidth: 1.6 },
      { step: 1, kind: 'detail', d: sparklePath(199, 54, 5) + ' ' + sparklePath(172, 28, 4.5), strokeWidth: 1.2 },

      // Step 2: Zoomed Expression Portrait (Top-Right Medallion: center 302, 84, r=58)
      // Shoulders & matching collar inside medallion
      { step: 2, kind: 'ink', d: 'M 268 130 Q 302 122 336 130 M 291 117 L 290 134 M 313 117 L 314 134', strokeWidth: 1.8 },
      { step: 2, kind: 'ink', d: 'M 290 128 L 302 136 L 314 128', strokeWidth: 1.5 },
      // Zoomed face contour
      { step: 2, kind: 'ink', d: 'M 270 76 Q 270 110 302 122 Q 334 110 334 76 Q 330 46 302 44 Q 274 46 270 76 Z', fill: '#fffdf8', strokeWidth: 1.9 },
      // Matching bangs, framing locks & signature star hairclip!
      {
        step: 2,
        kind: 'ink',
        d: 'M 302 34 Q 260 36 256 80 Q 256 106 268 122 Q 276 118 274 102 Q 268 88 270 72 Q 282 58 294 74 Q 302 56 312 74 Q 324 58 334 72 Q 336 88 330 102 Q 328 118 336 122 Q 348 106 348 80 Q 344 36 302 34 Z',
        fill: '#fffdf8',
        strokeWidth: 1.9
      },
      { step: 2, kind: 'ink', d: starPath(274, 58, 7.5, 3.2), fill: '#fffdf8', strokeWidth: 1.4 },
      // Zoomed expressive anime eyes & joyful smile
      { step: 2, kind: 'ink', d: 'M 277 82 Q 287 73 297 82 M 307 82 Q 317 73 327 82', strokeWidth: 2.5 },
      { step: 2, kind: 'ink', d: ellipsePath(287, 87, 6.8, 7.6) + ' ' + ellipsePath(317, 87, 6.8, 7.6), fill: 'url(#g-iris)', strokeWidth: 1.5 },
      { step: 2, kind: 'detail', d: circlePath(287, 88, 3.4) + ' ' + circlePath(317, 88, 3.4), fill: '#0f172a' },
      { step: 2, kind: 'ink', d: 'M 279 70 Q 287 65 296 69 M 308 69 Q 317 65 325 70', strokeWidth: 1.5 },
      { step: 2, kind: 'ink', d: 'M 302 95 L 303 98', strokeWidth: 1.3 },
      { step: 2, kind: 'ink', d: 'M 292 106 Q 302 114 312 106', strokeWidth: 1.9 },
      { step: 2, kind: 'detail', d: 'M 274 97 L 278 100 M 279 97 L 283 100 M 321 97 L 325 100 M 326 97 L 330 100', strokeWidth: 1.1, opacity: 0.55 },

      // Step 3: Signature Kitten Companion + Official Mastery Star Badge (Bottom-Right)
      // Kitten curled fluffy tail
      { step: 3, kind: 'ink', d: 'M 288 262 Q 316 256 314 232 Q 312 216 301 220 Q 296 226 302 234 Q 305 246 288 252', fill: '#fffdf8', strokeWidth: 1.8 },
      // Kitten body & paws
      { step: 3, kind: 'ink', d: 'M 254 226 Q 244 252 252 268 L 288 268 Q 296 252 286 226 Z', fill: '#fffdf8', strokeWidth: 1.9 },
      { step: 3, kind: 'ink', d: ellipsePath(261, 266, 7.5, 4.5) + ' ' + ellipsePath(279, 266, 7.5, 4.5), fill: '#fffdf8', strokeWidth: 1.6 },
      // Kitten head & triangular ears
      { step: 3, kind: 'ink', d: 'M 251 196 L 246 174 L 263 188 M 289 196 L 294 174 L 277 188', fill: '#fffdf8', strokeWidth: 1.9 },
      { step: 3, kind: 'ink', d: ellipsePath(270, 206, 22, 19), fill: '#fffdf8', strokeWidth: 1.9 },
      { step: 3, kind: 'detail', d: 'M 252 191 L 250 181 L 259 188 M 288 191 L 290 181 L 281 188', strokeWidth: 1.2, opacity: 0.65 },
      // Kitten sparkly eyes, nose, :3 smile, whiskers & matching ribbon bow!
      { step: 3, kind: 'ink', d: circlePath(261, 205, 4.6) + ' ' + circlePath(279, 205, 4.6), fill: '#0f172a', strokeWidth: 1.3 },
      { step: 3, kind: 'ink', d: 'M 268 211 L 272 211 L 270 214 Z M 264 217 Q 267 220 270 217 Q 273 220 276 217', strokeWidth: 1.4 },
      { step: 3, kind: 'detail', d: 'M 248 208 L 236 205 M 248 213 L 236 215 M 292 208 L 304 205 M 292 213 L 304 215', strokeWidth: 1.1 },
      { step: 3, kind: 'ink', d: 'M 270 227 L 260 222 L 260 232 Z M 270 227 L 280 222 L 280 232 Z', fill: '#fffdf8', strokeWidth: 1.4 },

      // Official Mastery Star & Crown Badge (x: 326..374, y: 176..258)
      { step: 3, kind: 'ink', d: 'M 342 238 L 337 258 L 345 253 L 350 258 L 350 240 M 350 240 L 350 258 L 355 253 L 363 258 L 358 238', fill: '#fffdf8', strokeWidth: 1.6 },
      { step: 3, kind: 'ink', d: circlePath(350, 218, 23), fill: '#fffdf8', strokeWidth: 2 },
      { step: 3, kind: 'detail', d: circlePath(350, 218, 18.5), strokeWidth: 1.2, opacity: 0.65 },
      { step: 3, kind: 'ink', d: starPath(350, 218, 14.5, 6.2), fill: '#fffdf8', strokeWidth: 1.7 },
      // Tiny Mastery Crown atop the Star Badge!
      { step: 3, kind: 'ink', d: 'M 339 192 L 336 179 L 344 186 L 350 176 L 356 186 L 364 179 L 361 192 Z', fill: '#fffdf8', strokeWidth: 1.7 },

      // Step 4: Studio Shading, Ground Shadows & Grand Finale Highlights!
      // Ground contact shadows under boots & kitten
      { step: 4, kind: 'shade', d: ellipsePath(118, 276, 46, 5.5) + ' ' + ellipsePath(270, 270, 28, 4.5), fill: '#1e293b', opacity: 0.42, soft: true },
      // Hair sheen on both full-body OC & zoomed portrait
      {
        step: 4,
        kind: 'shade',
        d: 'M 116 28 Q 92 30 92 56 Q 100 46 108 54 Q 116 42 124 54 Q 132 46 139 56 Q 140 30 116 28 Z M 100 44 Q 80 76 84 128 Q 92 132 100 116 Z M 132 44 Q 152 76 148 126 Q 140 130 132 114 Z',
        fill: 'url(#g-hair-sheen)',
        opacity: 0.78
      },
      {
        step: 4,
        kind: 'shade',
        d: 'M 302 34 Q 260 36 256 80 Q 256 106 268 122 Q 276 118 274 102 Q 268 88 270 72 Q 282 58 294 74 Q 302 56 312 74 Q 324 58 334 72 Q 336 88 330 102 Q 328 118 336 122 Q 348 106 348 80 Q 344 36 302 34 Z',
        fill: 'url(#g-hair-sheen)',
        opacity: 0.78
      },
      // Outfit shading (skirt pleats, boots, portrait neck shadow, badge star & kitten soft depth)
      { step: 4, kind: 'shade', d: 'M 100 134 L 132 134 L 148 174 Q 116 180 84 174 Z', fill: 'url(#g-lr-soft)', opacity: 0.44 },
      {
        step: 4,
        kind: 'shade',
        d: 'M 94 252 L 109 252 L 111 274 Q 100 278 88 274 Q 87 264 94 258 Z M 130 252 L 146 252 L 154 274 Q 142 278 130 274 Z',
        fill: '#334155',
        opacity: 0.62
      },
      { step: 4, kind: 'shade', d: 'M 291 118 Q 302 126 313 118 L 313 130 L 291 130 Z', fill: '#1e293b', opacity: 0.42, soft: true },
      { step: 4, kind: 'shade', d: 'M 276 228 Q 290 248 286 266 L 274 266 Q 278 248 272 228 Z', fill: '#64748b', opacity: 0.28, soft: true },
      { step: 4, kind: 'shade', d: starPath(350, 218, 14.5, 6.2), fill: '#475569', opacity: 0.38 },
      // Crisp white final highlights across portrait eyes, kitten eyes, hair crowns & Mastery Star!
      {
        step: 4,
        kind: 'highlight',
        d:
          circlePath(284, 84, 2.3) + ' ' + circlePath(290, 90, 1.2) + ' ' +
          circlePath(314, 84, 2.3) + ' ' + circlePath(320, 90, 1.2) + ' ' +
          circlePath(259, 203, 1.7) + ' ' + circlePath(277, 203, 1.7) + ' ' +
          circlePath(107, 58, 1) + ' ' + circlePath(123, 58, 1),
        fill: '#ffffff',
        opacity: 0.99
      },
      {
        step: 4,
        kind: 'highlight',
        d: 'M 276 50 Q 302 40 328 50 M 102 36 Q 116 31 130 36 M 344 214 L 350 207 L 354 214',
        strokeWidth: 3.6,
        opacity: 0.85,
        soft: true
      }
    ]
  }
];
