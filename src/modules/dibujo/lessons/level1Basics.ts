import type { DrawingLesson } from '../types';
import { circlePath, ellipsePath } from './svgHelpers';

export const LEVEL_1_LESSONS: DrawingLesson[] = [
  {
    id: 'n1-escala-tonal-esfera',
    levelId: 'nivel-1',
    order: 1,
    title: 'Escala tonal y esfera realista (HB → 6B)',
    subtitle: 'Sombra de núcleo, luz reflejada y transición sin líneas duras',
    emoji: '⚪',
    category: 'fundamentos',
    difficulty: 'Base',
    durationMinutes: 12,
    materials: ['Lápices HB, 2B y 4B/6B', 'Goma moldeable', 'Difumino o papel tissue', 'Hoja de dibujo'],
    steps: [
      {
        title: 'Encaje suave + dirección de luz',
        instruction:
          'Con lápiz HB muy suave encajá la esfera sobre una superficie horizontal y una barra de 5 valores arriba. Definí la luz viniendo desde arriba a la izquierda.',
        tip: 'En realismo evitamos dejar un borde negro grueso alrededor: el contorno aparece por contraste de valores.',
        action: 'suave'
      },
      {
        title: 'Escala de 5 valores y plano de sombra base',
        instruction:
          'Rellená la barra de 5 valores (de blanco a 6B). En la esfera, marcá la línea divisoria (terminador) entre la zona de luz y la de sombra y aplicá un gris parejo en toda la sombra con 2B.',
        tip: 'No busques el negro de golpe: construí por capas suaves en ángulo cruzado.',
        action: 'normal'
      },
      {
        title: 'Sombra de núcleo y sombra proyectada',
        instruction:
          'Con 4B/6B oscurecé el corazón de la sombra (la banda más oscura justo después del terminador) y la sombra de oclusión pegada a la base donde la esfera toca la mesa.',
        tip: '¡Clave del realismo! El borde inferior derecho NO es el más oscuro: dejalo un tono más claro para la luz reflejada de la mesa.',
        action: 'firme'
      },
      {
        title: 'Difuminado, luz reflejada y brillo con goma',
        instruction:
          'Suavizá las transiciones con papel tissue o difumino, limpiá el contorno exterior y levantá el punto de brillo máximo arriba a la izquierda con goma moldeable.',
        tip: 'La luz reflejada en el borde de sombra es lo que hace que la esfera parezca flotar en 3D.',
        action: 'goma'
      }
    ],
    strokes: [
      // Step 0: 5-value bar + sphere guide + table + light rays
      { step: 0, kind: 'guide', d: 'M 75 24 L 325 24 L 325 48 L 75 48 Z M 125 24 L 125 48 M 175 24 L 175 48 M 225 24 L 225 48 M 275 24 L 275 48' },
      { step: 0, kind: 'guide', d: circlePath(192, 162, 74), hideFromStep: 3 },
      { step: 0, kind: 'guide', d: 'M 54 78 L 88 104 M 72 64 L 100 84' },
      { step: 0, kind: 'ink', d: 'M 38 236 L 362 236', strokeWidth: 1.5, opacity: 0.7 },
      // Step 1: value scale tones + mid sphere gradient
      { step: 1, kind: 'shade', d: 'M 125 24 L 175 24 L 175 48 L 125 48 Z', fill: '#cbd5e1', opacity: 0.7 },
      { step: 1, kind: 'shade', d: 'M 175 24 L 225 24 L 225 48 L 175 48 Z', fill: '#94a3b8', opacity: 0.85 },
      { step: 1, kind: 'shade', d: 'M 225 24 L 275 24 L 275 48 L 225 48 Z', fill: '#475569', opacity: 0.9 },
      { step: 1, kind: 'shade', d: 'M 275 24 L 325 24 L 325 48 L 275 48 Z', fill: '#0f172a', opacity: 0.95 },
      { step: 1, kind: 'shade', d: circlePath(192, 162, 74), fill: 'url(#g-sphere)', opacity: 0.82 },
      // Step 2: core shadow band + cast shadow & occlusion
      { step: 2, kind: 'shade', d: 'M 234 102 A 72 72 0 0 1 146 220 Q 214 202 234 102 Z', fill: '#1e293b', opacity: 0.42, soft: true },
      { step: 2, kind: 'shade', d: ellipsePath(248, 240, 86, 16), fill: '#334155', opacity: 0.52, soft: true },
      { step: 2, kind: 'shade', d: ellipsePath(210, 237, 38, 7), fill: '#0f172a', opacity: 0.85, soft: true },
      // Step 3: crisp subtle contour, specular highlight & reflected light rim
      { step: 3, kind: 'ink', d: circlePath(192, 162, 74), strokeWidth: 1.1, opacity: 0.45 },
      { step: 3, kind: 'highlight', d: ellipsePath(158, 128, 16, 11), fill: '#ffffff', opacity: 0.92, soft: true },
      { step: 3, kind: 'highlight', d: 'M 244 198 A 66 66 0 0 1 182 228', strokeWidth: 3.5, opacity: 0.55, soft: true }
    ]
  },
  {
    id: 'n1-loomis-frontal',
    levelId: 'nivel-1',
    order: 2,
    title: 'Cabeza frontal con Método Loomis',
    subtitle: 'Esfera craneal, planos laterales y regla exacta de los 3 tercios',
    emoji: '📐',
    category: 'fundamentos',
    difficulty: 'Base',
    durationMinutes: 14,
    materials: ['Lápiz HB y 2B', 'Hoja blanca', 'Goma'],
    steps: [
      {
        title: 'Esfera craneal y recorte de sienes',
        instruction:
          'Con HB suave trazá la esfera craneal y cortá dos líneas rectas muy suaves a los costados: la cabeza humana NO es redonda, es aplanada en las sienes.',
        tip: 'Ese recorte lateral evita que las caras salgan "infladas" o demasiado anchas.',
        action: 'suave'
      },
      {
        title: 'Los 3 tercios exactos (pelo, cejas, nariz, mentón)',
        instruction:
          'Marcá el eje central y 4 marcas horizontales iguales: nacimiento del pelo, línea de cejas (centro de la esfera), base de la nariz (borde inferior de la esfera) y mentón.',
        tip: 'La distancia de cejas a nariz mide exactamente lo mismo que de nariz a mentón.',
        action: 'suave'
      },
      {
        title: 'Mandíbula, pómulos y bloque de ojos',
        instruction:
          'Desde la línea de la nariz, quebrá los costados hacia adentro para formar el ángulo de la mandíbula y el mentón. Ubicá los ojos apenas por debajo de la línea de cejas.',
        tip: 'Entre ojo y ojo cabe exactamente el ancho de un ojo; las comisuras de la boca caen bajo el centro de cada pupila.',
        action: 'normal'
      },
      {
        title: 'Cuello, orejas y sombreado de planos básicos',
        instruction:
          'Ubicá las orejas entre cejas y base de nariz. Agregá el cuello (músculos esternocleidomastoideos en V suave) y sombreá sutilmente sienes, cuencas oculares y bajo el mentón.',
        tip: 'Esta estructura es la base que vamos a usar en todos los retratos realistas.',
        action: 'firme'
      }
    ],
    strokes: [
      // Step 0: cranium sphere + shaved temple planes
      { step: 0, kind: 'guide', d: circlePath(200, 118, 66), hideFromStep: 3 },
      { step: 0, kind: 'guide', d: 'M 142 78 L 142 162 M 258 78 L 258 162' },
      { step: 0, kind: 'guide', d: 'M 200 38 L 200 264' },
      // Step 1: rule of thirds horizontal lines
      { step: 1, kind: 'guide', d: 'M 134 74 L 266 74' },
      { step: 1, kind: 'guide', d: 'M 130 122 L 270 122' },
      { step: 1, kind: 'guide', d: 'M 138 178 L 262 178' },
      { step: 1, kind: 'guide', d: 'M 164 232 L 236 232' },
      // Step 2: anatomical jaw, cheekbones & facial landmark placements
      { step: 2, kind: 'ink', d: 'M 142 96 Q 146 52 200 52 Q 254 52 258 96 L 258 148 Q 254 186 236 212 Q 216 232 200 233 Q 184 232 164 212 Q 146 186 142 148 Z' },
      { step: 2, kind: 'ink', d: 'M 156 123 Q 174 118 189 124 M 211 124 Q 226 118 244 123' },
      { step: 2, kind: 'ink', d: 'M 160 137 Q 174 129 187 137 Q 174 143 160 137 Z M 213 137 Q 226 129 240 137 Q 226 143 213 137 Z' },
      { step: 2, kind: 'detail', d: circlePath(174, 136, 4.2) + ' ' + circlePath(226, 136, 4.2), fill: '#1e293b' },
      { step: 2, kind: 'ink', d: 'M 190 175 Q 200 182 210 175' },
      { step: 2, kind: 'ink', d: 'M 180 201 Q 200 206 220 201 M 186 196 Q 200 192 214 196 M 189 208 Q 200 214 211 208', strokeWidth: 1.7 },
      // Step 3: ears, neck anatomy + light structural plane shading
      { step: 3, kind: 'ink', d: 'M 142 132 Q 130 136 132 160 Q 134 176 144 176 M 258 132 Q 270 136 268 160 Q 266 176 256 176' },
      { step: 3, kind: 'ink', d: 'M 168 220 L 164 274 M 232 220 L 236 274' },
      { step: 3, kind: 'shade', d: 'M 142 96 L 154 114 L 154 176 L 142 148 Z M 258 96 L 246 114 L 246 176 L 258 148 Z', fill: '#64748b', opacity: 0.25, soft: true },
      { step: 3, kind: 'shade', d: 'M 168 220 Q 200 246 232 220 L 232 246 Q 200 258 168 246 Z', fill: '#334155', opacity: 0.42, soft: true },
      { step: 3, kind: 'shade', d: 'M 156 126 Q 174 126 190 132 Q 174 146 156 138 Z M 244 126 Q 226 126 210 132 Q 226 146 244 138 Z', fill: '#64748b', opacity: 0.22, soft: true },
      { step: 3, kind: 'detail', d: 'M 176 242 Q 196 262 200 274 M 224 242 Q 204 262 200 274', strokeWidth: 1.3, opacity: 0.55 }
    ]
  },
  {
    id: 'n1-estructura-mano-base',
    levelId: 'nivel-1',
    order: 3,
    title: 'Anatomía base de la mano y falanges',
    subtitle: 'Bloque 3D de la palma, arcos de articulaciones y proporciones reales',
    emoji: '✋',
    category: 'fundamentos',
    difficulty: 'Base',
    durationMinutes: 12,
    materials: ['Lápiz HB y 2B', 'Hoja blanca', 'Goma'],
    steps: [
      {
        title: 'Caja trapezoidal de la palma + cuña del pulgar',
        instruction:
          'Con HB encajá la palma como una caja ligeramente más ancha arriba y con un borde superior en arco (los nudillos NO forman una línea recta). Sumá el músculo triangular del pulgar a un costado.',
        tip: 'El dedo del medio mide casi exactamente lo mismo que el largo de la palma.',
        action: 'suave'
      },
      {
        title: 'Los 3 arcos de falanges',
        instruction:
          'Trazá tres arcos curvos arriba de la palma: nudillos base, segunda articulación y puntas. Dividí cada dedo en 3 segmentos (falanges) que se afinan hacia la punta.',
        tip: 'Notá cómo las articulaciones de los dedos siguen curvas concéntricas, jamás horizontales rígidas.',
        action: 'suave'
      },
      {
        title: 'Volumen de dedos, tendones y uñas',
        instruction:
          'Con 2B definí cada dedo con ligeros estrechamientos entre articulaciones, la membrana inclinada entre dedos y el volumen suave de las yemas o uñas.',
        tip: 'Los dedos tienen lados ligeramente planos, no son tubos perfectamente redondos.',
        action: 'normal'
      },
      {
        title: 'Sombreado de planos y pliegues de la palma',
        instruction:
          'Sombreá el lado derecho de cada dedo y la concavidad central de la palma con 2B/4B para separar los planos de luz y dar volumen real.',
        tip: 'Más adelante en el Nivel 5 vamos a girar esta misma estructura en perspectiva y escorzo.',
        action: 'firme'
      }
    ],
    strokes: [
      // Step 0: palm block + thumb wedge + wrist
      { step: 0, kind: 'guide', d: 'M 150 150 Q 202 134 252 156 L 242 238 L 160 238 Z', hideFromStep: 3 },
      { step: 0, kind: 'guide', d: 'M 150 166 L 114 206 L 160 236 Z', hideFromStep: 3 },
      { step: 0, kind: 'ink', d: 'M 164 238 L 160 282 M 238 238 L 242 282' },
      // Step 1: 3 phalanx joint arches + finger axes
      { step: 1, kind: 'guide', d: 'M 138 112 Q 200 72 266 126', hideFromStep: 3 },
      { step: 1, kind: 'guide', d: 'M 138 78 Q 202 24 274 102', hideFromStep: 3 },
      { step: 1, kind: 'guide', d: 'M 162 146 L 154 66 M 192 140 L 198 44 M 220 144 L 234 62 M 244 154 L 266 102', hideFromStep: 3 },
      // Step 2: realistic contoured hand silhouette
      { step: 2, kind: 'ink', d: 'M 160 238 Q 132 224 116 198 Q 98 172 108 160 Q 118 152 134 170 L 146 184 L 148 148 L 145 72 Q 146 58 156 58 Q 166 58 168 74 L 174 136 L 182 136 L 186 48 Q 188 34 199 34 Q 210 34 210 50 L 208 136 L 216 136 L 224 62 Q 226 50 237 52 Q 246 56 244 70 L 236 142 L 244 144 L 256 100 Q 260 90 270 94 Q 278 100 272 116 L 254 172 Q 252 214 238 238' },
      // Step 3: realistic graphite shading on palm & right side of fingers
      { step: 3, kind: 'shade', d: 'M 174 166 Q 208 176 244 176 Q 246 218 234 236 L 184 236 Q 170 212 174 166 Z', fill: '#64748b', opacity: 0.28, soft: true },
      { step: 3, kind: 'shade', d: 'M 160 64 L 167 74 L 173 136 L 164 136 Z M 202 38 L 209 50 L 207 136 L 198 136 Z M 237 56 L 243 70 L 236 142 L 228 142 Z M 266 98 L 272 114 L 254 172 L 246 168 Z', fill: '#475569', opacity: 0.34, soft: true },
      { step: 3, kind: 'detail', d: 'M 150 96 Q 158 94 166 96 M 188 80 Q 198 78 208 80 M 224 94 Q 232 96 240 94 M 156 178 Q 196 190 242 178 M 154 190 Q 182 206 180 234', strokeWidth: 1.4, opacity: 0.75 }
    ]
  },
  {
    id: 'n1-masas-cabello',
    levelId: 'nivel-1',
    order: 4,
    title: 'Cabello por bloques 3D (antes del detalle)',
    subtitle: 'Cómo agrupar el pelo en grandes volúmenes de luz y sombra',
    emoji: '💇‍♀️',
    category: 'fundamentos',
    difficulty: 'Base',
    durationMinutes: 10,
    materials: ['Lápiz HB, 2B y 4B', 'Hoja blanca', 'Goma'],
    steps: [
      {
        title: 'Cráneo + separación en 3 masas',
        instruction:
          'Encajá el cráneo y separá el cabello en 3 bloques grandes con volumen por fuera de la cabeza: bloque frontal (flequillo), bloque lateral y bloque trasero.',
        tip: 'El error más común al buscar realismo es empezar dibujando cien rayitas sueltas. Primero siempre van las masas.',
        action: 'suave'
      },
      {
        title: 'Subdivisión en mechones con ritmo',
        instruction:
          'Dividí cada masa en mechones de distintos anchos (unos anchos, otros finos) siguiendo el flujo de la gravedad y apoyándose sobre los hombros.',
        tip: 'Variar el grosor de los mechones evita que el cabello parezca artificial o repetitivo.',
        action: 'normal'
      },
      {
        title: 'Sombra en la raíz, detrás del cuello y entre bloques',
        instruction:
          'Con 4B oscurecé las zonas donde un bloque tapa a otro: detrás del cuello, debajo del flequillo y en el nacimiento de la raya.',
        tip: 'La parte de atrás del cuello siempre es la zona más oscura del cabello.',
        action: 'firme'
      },
      {
        title: 'Reserva de luz en la corona',
        instruction:
          'Dejá limpia la franja curva superior donde pega la luz y limpiá las guías internas del cráneo con goma.',
        tip: 'En el Nivel 4 vamos a llevar esto a realismo fotográfico con brillos especulares y texturas.',
        action: 'goma'
      }
    ],
    strokes: [
      // Step 0: skull + 3 big hair mass guides
      { step: 0, kind: 'guide', d: circlePath(200, 120, 58), hideFromStep: 3 },
      { step: 0, kind: 'ink', d: 'M 148 134 Q 154 192 186 210 Q 200 218 214 210 Q 246 192 252 134' },
      { step: 0, kind: 'ink', d: 'M 182 212 L 178 264 M 218 212 L 222 264' },
      { step: 0, kind: 'guide', d: 'M 118 164 Q 114 44 200 40 Q 286 44 282 164', hideFromStep: 3 },
      // Step 1: subdivided rhythmic locks
      { step: 1, kind: 'ink', d: 'M 218 46 Q 124 44 116 146 Q 110 214 134 264 Q 154 234 150 166' },
      { step: 1, kind: 'ink', d: 'M 218 46 Q 282 54 284 152 Q 288 216 264 264 Q 246 232 250 166' },
      { step: 1, kind: 'ink', d: 'M 216 64 Q 182 88 164 136 Q 154 114 142 138' },
      { step: 1, kind: 'ink', d: 'M 216 64 Q 238 96 254 140' },
      // Step 2: deep occlusion behind neck & under bangs
      { step: 2, kind: 'shade', d: 'M 148 176 L 182 212 L 178 262 L 136 262 Z M 252 176 L 218 212 L 222 262 L 264 262 Z', fill: '#0f172a', opacity: 0.72, soft: true },
      { step: 2, kind: 'shade', d: 'M 218 46 Q 130 52 118 148 Q 132 108 176 76 Q 204 62 218 46 Z', fill: '#334155', opacity: 0.48, soft: true },
      { step: 2, kind: 'shade', d: 'M 218 46 Q 278 58 282 150 Q 268 110 236 74 Z', fill: '#334155', opacity: 0.45, soft: true },
      // Step 3: highlight halo + delicate flow strands
      { step: 3, kind: 'highlight', d: 'M 146 88 Q 200 66 254 88', strokeWidth: 8, opacity: 0.65, soft: true },
      { step: 3, kind: 'detail', d: 'M 184 56 Q 140 86 132 162 M 234 58 Q 268 92 268 164 M 154 186 Q 144 222 146 254 M 248 186 Q 256 222 254 254', strokeWidth: 1.4, opacity: 0.7 }
    ]
  }
];
