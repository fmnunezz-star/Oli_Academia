import type { DrawingLesson } from '../types';
import { circlePath, ellipsePath } from './svgHelpers';

export const LEVEL_7_LESSONS: DrawingLesson[] = [
  {
    id: 'n7-cuerpo-tres-cuartos',
    levelId: 'nivel-7',
    order: 25,
    title: 'Cuerpo Entero en 3/4',
    subtitle: 'Giro de 45° con solapamiento de pecho, hombro lejano más chico y piernas en profundidad',
    emoji: '🔄',
    category: 'angulos-cuerpo',
    difficulty: 'Intermedio',
    durationMinutes: 15,
    materials: ['Lápices HB y 2B', 'Goma moldeable', 'Hoja de dibujo'],
    viewBox: '0 0 320 440',
    steps: [
      {
        title: 'Eje curvo en 3/4 y perspectiva de hombros y pies',
        instruction:
          'Con lápiz HB muy suave trazá el eje vertical de equilibrio y curvá la línea central del rostro y del torso hacia la derecha (como si el cuerpo girara 45°). Marcá las guías de hombros, cintura, cadera y las dos líneas de piso escalonadas: el pie más lejano apoya apenitas más arriba.',
        tip: '¡Secreto instantáneo de 3D! Cuando un personaje gira en 3/4, el lado más lejano se ve más angosto y el pie de atrás sube un poquito en la hoja.',
        action: 'suave'
      },
      {
        title: 'Cabeza en 3/4 y bolitas articulares en profundidad',
        instruction:
          'Dibujá la cabeza anime girada hacia la derecha con su cruz curva y la oreja visible del lado izquierdo. Ubicá las bolitas articulares: el hombro izquierdo queda adelante y completo, mientras que el hombro derecho se achica y se esconde apenas detrás del torso.',
        tip: 'Hacer la bolita del hombro y la rodilla lejana un milímetro más chica ayuda muchísimo a que el ojo sienta la distancia.',
        action: 'normal'
      },
      {
        title: 'Torso con solapamiento, brazos y piernas escalonadas',
        instruction:
          'Construí el torso "corazón-caja" haciendo que el círculo del pecho cercano tape apenas al lejano. Trazá la cadera girada, el brazo cercano relajado adelante, el brazo lejano apoyando la mano en la cadera y las piernas con curvas suaves y pantorrilla marcada.',
        tip: 'El solapamiento (que una forma tape a la de atrás) es el recurso más poderoso del manga para dar profundidad sin esfuerzo.',
        action: 'firme'
      },
      {
        title: 'Sombreado 3D en el lado lejano y brillos en el borde frontal',
        instruction:
          'Con 2B muy suave sombreá el costado derecho que se aleja, la pierna de atrás y debajo del mentón. Agregá las sombras de apoyo en el piso a dos alturas y levantá con goma un brillo limpio sobre el lado izquierdo iluminado.',
        tip: 'Dejar la pierna y el hombro de atrás un tono más grises que los de adelante hace que la figura se despegue del papel.',
        action: 'goma'
      }
    ],
    annotations: [
      {
        step: 0,
        targetX: 175,
        targetY: 56,
        labelX: 212,
        labelY: 40,
        text: 'Eje curvo\n3/4',
        align: 'start'
      },
      {
        step: 1,
        targetX: 194,
        targetY: 108,
        labelX: 218,
        labelY: 92,
        text: 'Hombro\natrás',
        align: 'start'
      },
      {
        step: 2,
        targetX: 152,
        targetY: 136,
        labelX: 102,
        labelY: 128,
        text: 'Pecho\nen 3D',
        align: 'end'
      },
      {
        step: 2,
        targetX: 196,
        targetY: 400,
        labelX: 220,
        labelY: 390,
        text: 'Pie atrás\nmás alto',
        align: 'start'
      }
    ],
    strokes: [
      // Step 0: 3/4 curved torso & face centerlines, foreshortened guides, staggered floor levels
      { step: 0, kind: 'guide', d: 'M 158 18 L 158 428', hideFromStep: 3 },
      { step: 0, kind: 'guide', d: circlePath(156, 54, 27), hideFromStep: 2 },
      {
        step: 0,
        kind: 'guide',
        d: 'M 164 30 Q 179 58 170 91 M 162 104 Q 174 138 166 178 Q 168 202 164 222',
        hideFromStep: 3
      },
      {
        step: 0,
        kind: 'guide',
        d: 'M 114 110 L 204 108 M 126 174 L 194 170 M 116 308 L 206 300 M 116 424 L 176 424 M 168 410 L 220 410',
        hideFromStep: 3
      },
      {
        step: 0,
        kind: 'guide',
        d: 'M 128 112 L 116 174 L 122 232 M 186 108 L 212 158 L 184 184 M 144 204 L 140 308 L 136 396 M 176 202 L 186 300 L 184 384',
        hideFromStep: 2
      },

      // Step 1: 3/4 turned anime head + near/far foreshortened ball-joints
      {
        step: 1,
        kind: 'ink',
        d: 'M 134 74 C 127 64 127 46 136 35 C 147 24 168 24 178 36 C 185 45 186 58 183 70 C 181 80 176 87 170 92 C 161 91 148 86 141 78'
      },
      {
        step: 1,
        kind: 'ink',
        d: 'M 138 61 C 130 60 130 73 139 75',
        strokeWidth: 1.8
      },
      {
        step: 1,
        kind: 'detail',
        d: 'M 166 42 Q 176 62 170 84 M 148 63 Q 168 68 183 61',
        strokeWidth: 1.25,
        opacity: 0.72
      },
      { step: 1, kind: 'ink', d: 'M 143 82 L 144 102 M 162 90 L 165 103' },
      // Far ball-joints (slightly smaller for perspective)
      { step: 1, kind: 'ink', d: circlePath(186, 108, 8), strokeWidth: 1.8 },
      { step: 1, kind: 'ink', d: circlePath(212, 158, 7), strokeWidth: 1.8 },
      { step: 1, kind: 'ink', d: circlePath(184, 184, 4.8), strokeWidth: 1.7 },
      { step: 1, kind: 'ink', d: circlePath(186, 300, 9), strokeWidth: 1.9 },
      { step: 1, kind: 'ink', d: circlePath(184, 384, 5.5), strokeWidth: 1.8 },
      // Near ball-joints (foreground, full size)
      { step: 1, kind: 'ink', d: circlePath(128, 112, 9.5), strokeWidth: 2 },
      { step: 1, kind: 'ink', d: circlePath(116, 174, 7.5), strokeWidth: 2 },
      { step: 1, kind: 'ink', d: circlePath(122, 232, 5.2), strokeWidth: 1.9 },
      { step: 1, kind: 'ink', d: circlePath(140, 308, 9.8), strokeWidth: 2 },
      { step: 1, kind: 'ink', d: circlePath(136, 396, 6), strokeWidth: 1.9 },

      // Step 2: Overlapping 3/4 torso, far arm & leg behind, near arm & leg in front
      // Far arm behind torso
      {
        step: 2,
        kind: 'ink',
        d: 'M 193 106 C 204 122 212 138 218 154 M 184 116 C 194 132 200 146 206 160'
      },
      {
        step: 2,
        kind: 'ink',
        d: 'M 218 162 C 208 173 196 182 186 188 M 206 156 C 198 165 190 173 182 179'
      },
      // Far leg (stepped slightly back & higher on page)
      {
        step: 2,
        kind: 'ink',
        d: 'M 188 198 C 196 230 197 264 194 296 M 166 222 C 170 250 174 276 178 296'
      },
      {
        step: 2,
        kind: 'ink',
        d: 'M 194 304 C 198 316 199 326 198 332 C 195 350 192 368 189 381 M 178 304 C 176 326 177 354 179 382'
      },
      {
        step: 2,
        kind: 'ink',
        d: 'M 179 387 L 178 408 C 184 412 204 412 211 407 C 208 398 198 392 189 387'
      },
      // Torso shoulder slope, far chest then near overlapping chest
      {
        step: 2,
        kind: 'ink',
        d: 'M 144 101 Q 134 103 126 106 M 165 102 Q 176 102 186 104'
      },
      { step: 2, kind: 'ink', d: circlePath(177, 134, 12.5), strokeWidth: 1.8 },
      { step: 2, kind: 'ink', d: circlePath(152, 136, 14), fill: '#fffdf8', strokeWidth: 1.9 },
      { step: 2, kind: 'ink', d: 'M 138 148 Q 164 140 186 146', strokeWidth: 1.7 },
      // 3/4 boxy-heart waist & turned pelvic brief
      {
        step: 2,
        kind: 'ink',
        d: 'M 138 146 C 140 158 142 166 142 174 L 166 180 L 180 170 C 182 162 184 154 186 144'
      },
      {
        step: 2,
        kind: 'ink',
        d: 'M 142 174 C 133 184 128 192 128 202 Q 148 210 160 224 L 169 222 Q 178 210 188 198 C 188 188 184 178 180 170'
      },
      // Far hand peeking cleanly on right hip
      {
        step: 2,
        kind: 'ink',
        d: 'M 183 180 C 176 180 172 186 175 193 C 178 198 186 199 190 194',
        fill: '#fffdf8',
        strokeWidth: 1.8
      },
      // Near leg (foreground, lower on ground)
      {
        step: 2,
        kind: 'ink',
        d: 'M 128 202 C 122 234 124 270 131 304 M 160 224 C 158 254 154 282 149 305'
      },
      {
        step: 2,
        kind: 'ink',
        d: 'M 131 312 C 125 324 122 334 123 340 C 126 358 128 376 130 392 M 148 313 C 150 334 146 364 142 393'
      },
      {
        step: 2,
        kind: 'ink',
        d: 'M 130 399 L 128 421 C 136 426 158 425 166 420 C 162 411 152 404 142 399'
      },
      // Near arm (foreground, gently curved forward)
      {
        step: 2,
        kind: 'ink',
        d: 'M 119 114 C 115 136 112 156 109 173 M 136 118 C 131 140 127 158 123 175'
      },
      {
        step: 2,
        kind: 'ink',
        d: 'M 109 178 C 110 198 113 216 117 231 M 123 178 C 126 198 127 216 127 231'
      },
      {
        step: 2,
        kind: 'ink',
        d: 'M 117 236 C 114 248 116 260 121 269 C 126 274 132 273 133 266 C 134 259 133 250 129 242 M 127 236 C 133 243 135 253 131 259',
        fill: '#fffdf8'
      },
      // Subtle collarbone & torso twist detail
      {
        step: 2,
        kind: 'detail',
        d: 'M 142 114 Q 154 117 162 115 M 168 114 Q 176 114 182 112 M 166 146 L 166 178',
        strokeWidth: 1.15,
        opacity: 0.58
      },

      // Step 3: 3D depth shading (far side darker) & bright front-edge highlights
      {
        step: 3,
        kind: 'shade',
        d: 'M 188 198 C 196 230 197 264 194 296 L 178 296 C 174 276 170 250 166 222 Z M 194 304 C 198 316 199 326 198 332 C 195 350 192 368 189 381 L 179 382 C 177 354 176 326 178 304 Z',
        fill: '#64748b',
        opacity: 0.24,
        soft: true
      },
      {
        step: 3,
        kind: 'shade',
        d: 'M 166 142 L 186 146 C 184 156 182 164 180 170 L 166 180 Z M 166 180 L 180 170 C 184 178 188 188 188 198 Q 178 210 169 222 L 160 224 Z',
        fill: 'url(#g-lr-soft)',
        opacity: 0.34,
        soft: true
      },
      {
        step: 3,
        kind: 'shade',
        d: 'M 143 82 Q 154 91 162 90 L 165 103 Q 154 105 144 102 Z',
        fill: 'url(#g-tb-soft)',
        opacity: 0.36,
        soft: true
      },
      {
        step: 3,
        kind: 'shade',
        d: 'M 144 212 L 160 224 C 158 254 154 282 149 305 L 140 299 C 142 270 144 240 144 212 Z M 142 314 L 148 313 C 150 334 146 364 142 393 L 136 388 C 139 362 141 336 142 314 Z',
        fill: 'url(#g-lr-soft)',
        opacity: 0.28,
        soft: true
      },
      {
        step: 3,
        kind: 'shade',
        d:
          circlePath(128, 112, 9) +
          ' ' +
          circlePath(186, 108, 7.5) +
          ' ' +
          circlePath(140, 308, 9.3) +
          ' ' +
          circlePath(186, 300, 8.5),
        fill: 'url(#g-mannequin-tone)',
        opacity: 0.3
      },
      {
        step: 3,
        kind: 'shade',
        d: ellipsePath(148, 424, 24, 4.5) + ' ' + ellipsePath(194, 410, 22, 4),
        fill: '#475569',
        opacity: 0.24,
        soft: true
      },
      {
        step: 3,
        kind: 'highlight',
        d: 'M 134 44 C 132 52 133 60 136 68 M 144 130 Q 150 125 156 127 M 130 232 C 128 258 130 280 134 298 M 128 338 C 129 356 131 372 133 386',
        strokeWidth: 2.1,
        opacity: 0.88,
        soft: true
      }
    ]
  },
  {
    id: 'n7-cuerpo-perfil',
    levelId: 'nivel-7',
    order: 26,
    title: 'Cuerpo Entero de Perfil',
    subtitle: 'Columna en curva "S", línea de plomada de oreja a tobillo y ritmo natural de piernas',
    emoji: '📏',
    category: 'angulos-cuerpo',
    difficulty: 'Intermedio',
    durationMinutes: 15,
    materials: ['Lápices HB y 2B', 'Goma moldeable', 'Hoja de dibujo'],
    viewBox: '0 0 320 440',
    steps: [
      {
        title: 'Línea de plomada y columna en curva "S"',
        instruction:
          'Con HB muy suave trazá una línea vertical perfecta ("plomada"): pasa por la oreja, el hombro, la cadera y llega al tobillo para que el cuerpo no parezca caerse. Dibujá al lado la curva suave en "S" de la espalda y el ritmo contrario de la pierna.',
        tip: 'Un cuerpo de perfil NUNCA es un palo recto: la espalda entra en la cintura, la cadera sale atrás y la pantorrilla equilibra hacia atrás.',
        action: 'suave'
      },
      {
        title: 'Cabeza de perfil y bolitas alineadas en equilibrio',
        instruction:
          'Definí el perfil anime clásico mirando a la derecha: frente redondita, naricita delicada, labios suaves, mentón y oreja justo sobre la plomada. Ubicá las bolitas de hombro, codo (apenas atrás), muñeca (apenas adelante), rodilla y tobillo.',
        tip: 'Fijate que el cuello se inclina muy suavemente hacia adelante: ese detalle chiquito hace que la postura se vea súper natural.',
        action: 'normal'
      },
      {
        title: 'Contorno de torso, brazo relajado y pierna en "S"',
        instruction:
          'Envolvé el torso con el pecho suave adelante y la curva en "S" de la espalda atrás. Conectá el brazo relajado cayendo por el costado (tapando apenas la cintura) y dibujá la pierna: muslo hacia adelante, pantorrilla marcada hacia atrás y pie en cuña.',
        tip: 'El truco de las piernas de perfil es el ritmo "S": el frente del muslo empuja suave hacia adelante y la pantorrilla responde hacia atrás.',
        action: 'firme'
      },
      {
        title: 'Volumen de perfil, sombra en el piso y brillos frontales',
        instruction:
          'Sombreá suavemente la parte trasera de la cabeza, espalda, glúteos y pantorrilla, y marcá una sombrita sutil de la otra pierna apenas asomada. Levantá con goma una luz fina a lo largo del frente iluminado.',
        tip: 'Asomar apenitas el borde del otro pie o pierna detrás le da al perfil muchísima más estabilidad y realismo.',
        action: 'goma'
      }
    ],
    annotations: [
      {
        step: 0,
        targetX: 156,
        targetY: 42,
        labelX: 112,
        labelY: 36,
        text: 'Plomada\nvertical',
        align: 'end'
      },
      {
        step: 0,
        targetX: 141,
        targetY: 162,
        labelX: 108,
        labelY: 154,
        text: 'Curva S\nespalda',
        align: 'end'
      },
      {
        step: 2,
        targetX: 168,
        targetY: 256,
        labelX: 202,
        labelY: 246,
        text: 'Brazo con\ncurva',
        align: 'start'
      },
      {
        step: 2,
        targetX: 138,
        targetY: 340,
        labelX: 108,
        labelY: 336,
        text: 'Pantorrilla\natrás',
        align: 'end'
      }
    ],
    strokes: [
      // Step 0: Vertical plumb line (ear -> shoulder -> hip -> ankle) & S-curve spine + leg rhythm
      { step: 0, kind: 'guide', d: 'M 156 18 L 156 428', hideFromStep: 3 },
      { step: 0, kind: 'guide', d: ellipsePath(152, 54, 27, 26), hideFromStep: 2 },
      {
        step: 0,
        kind: 'guide',
        d: 'M 148 84 Q 154 100 140 132 Q 134 156 144 176 Q 148 188 136 212',
        hideFromStep: 3
      },
      {
        step: 0,
        kind: 'guide',
        d: 'M 154 112 L 147 174 L 158 232 M 154 206 Q 164 256 158 308 Q 148 352 156 394',
        hideFromStep: 2
      },
      {
        step: 0,
        kind: 'guide',
        d: 'M 122 112 L 194 112 M 126 174 L 186 174 M 126 308 L 190 308 M 124 422 L 204 422',
        hideFromStep: 3
      },

      // Step 1: Classic anime profile head, neck & plumb-aligned ball-joints
      {
        step: 1,
        kind: 'ink',
        d: 'M 138 78 C 124 68 122 48 133 35 C 145 24 166 26 176 40 C 179 46 179 54 177 60 L 183 67 Q 183 70 177 71 L 179 75 L 176 77 L 178 81 Q 177 86 173 88 Q 162 88 152 80'
      },
      {
        step: 1,
        kind: 'ink',
        d: 'M 152 60 C 146 60 146 72 153 73',
        strokeWidth: 1.8
      },
      {
        step: 1,
        kind: 'detail',
        d: 'M 154 62 L 180 62',
        strokeWidth: 1.2,
        opacity: 0.65
      },
      {
        step: 1,
        kind: 'ink',
        d: 'M 139 78 Q 142 92 140 104 M 164 88 Q 165 98 168 106'
      },
      // Plumb-aligned ball joints (shoulder, elbow, wrist, knee, ankle)
      { step: 1, kind: 'ink', d: circlePath(154, 112, 9.5), strokeWidth: 2 },
      { step: 1, kind: 'ink', d: circlePath(147, 174, 7.5), strokeWidth: 2 },
      { step: 1, kind: 'ink', d: circlePath(158, 232, 5.2), strokeWidth: 1.9 },
      { step: 1, kind: 'ink', d: circlePath(158, 308, 9.5), strokeWidth: 2 },
      { step: 1, kind: 'ink', d: circlePath(156, 394, 6), strokeWidth: 1.9 },

      // Step 2: S-curve torso, side-profile leg rhythm, wedge foot & foreground relaxed arm
      // Subtle far-leg edge behind for stability
      {
        step: 2,
        kind: 'detail',
        d: 'M 176 232 C 181 262 178 288 171 308 M 170 322 L 166 392 M 166 398 L 196 416 C 194 420 184 420 174 420',
        strokeWidth: 1.35,
        opacity: 0.5
      },
      // Back & front torso contours
      {
        step: 2,
        kind: 'ink',
        d: 'M 140 104 C 132 122 132 144 140 162 C 144 170 144 176 142 182 C 130 194 128 210 134 224'
      },
      {
        step: 2,
        kind: 'ink',
        d: 'M 168 106 C 174 116 184 126 183 138 C 182 148 174 152 170 152 C 168 164 169 174 172 188 C 175 200 175 212 172 224'
      },
      // Side pelvic brief band
      {
        step: 2,
        kind: 'detail',
        d: 'M 142 182 Q 158 186 172 184 M 134 224 Q 152 214 172 222',
        strokeWidth: 1.4,
        opacity: 0.72
      },
      // Profile thigh & knee-to-ankle S-rhythm (front quad forward, back calf swept back!)
      {
        step: 2,
        kind: 'ink',
        d: 'M 172 220 C 178 250 176 280 167 304 M 134 224 C 135 256 143 284 148 306'
      },
      {
        step: 2,
        kind: 'ink',
        d: 'M 167 314 C 166 342 164 368 162 390 M 149 314 C 142 326 137 336 138 344 C 142 362 146 376 150 390'
      },
      // Profile wedge foot pointing right
      {
        step: 2,
        kind: 'ink',
        d: 'M 150 398 C 145 406 144 416 146 421 L 190 422 C 193 418 190 412 182 409 L 162 397'
      },
      // Profile arm with soft cream mask so it overlaps the waist cleanly
      {
        step: 2,
        kind: 'ink',
        d: 'M 146 116 C 142 136 140 156 140 173 L 154 173 C 157 156 160 136 162 116',
        fill: '#fffdf8'
      },
      {
        step: 2,
        kind: 'ink',
        d: 'M 141 178 C 144 198 148 216 153 231 L 163 230 C 160 214 157 196 154 178',
        fill: '#fffdf8'
      },
      {
        step: 2,
        kind: 'ink',
        d: 'M 153 236 C 151 248 153 262 158 270 C 163 275 169 272 169 264 C 169 255 167 244 163 236 M 162 240 C 168 247 169 256 165 262',
        fill: '#fffdf8'
      },
      // Re-draw elbow & wrist rings cleanly above arm fill
      { step: 2, kind: 'ink', d: circlePath(147, 174, 7.5), strokeWidth: 1.9 },
      { step: 2, kind: 'ink', d: circlePath(158, 232, 5.2), strokeWidth: 1.8 },

      // Step 3: Back-side graphite shading & front rim highlights
      {
        step: 3,
        kind: 'shade',
        d: 'M 138 78 C 124 68 122 48 133 35 C 140 28 150 26 156 28 C 144 38 140 58 146 78 Z',
        fill: 'url(#g-mannequin-tone)',
        opacity: 0.36,
        soft: true
      },
      {
        step: 3,
        kind: 'shade',
        d: 'M 140 104 C 132 122 132 144 140 162 C 144 170 144 176 142 182 C 130 194 128 210 134 224 L 148 220 C 144 202 146 184 150 166 C 146 144 146 122 150 104 Z',
        fill: 'url(#g-mannequin-tone)',
        opacity: 0.36,
        soft: true
      },
      {
        step: 3,
        kind: 'shade',
        d: 'M 134 224 C 135 256 143 284 148 306 L 156 300 C 152 276 148 250 148 224 Z M 149 314 C 142 326 137 336 138 344 C 142 362 146 376 150 390 L 156 386 C 154 366 152 340 154 314 Z',
        fill: 'url(#g-mannequin-tone)',
        opacity: 0.36,
        soft: true
      },
      {
        step: 3,
        kind: 'shade',
        d:
          circlePath(154, 112, 9) +
          ' ' +
          circlePath(147, 174, 7) +
          ' ' +
          circlePath(158, 308, 9) +
          ' ' +
          circlePath(156, 394, 5.5),
        fill: 'url(#g-mannequin-tone)',
        opacity: 0.32
      },
      {
        step: 3,
        kind: 'shade',
        d: ellipsePath(168, 423, 36, 5),
        fill: '#475569',
        opacity: 0.24,
        soft: true
      },
      {
        step: 3,
        kind: 'highlight',
        d: 'M 173 42 C 176 48 176 54 174 58 M 177 124 C 180 130 180 138 176 144 M 172 238 C 174 260 172 280 167 296 M 164 328 C 164 348 162 366 160 382',
        strokeWidth: 2,
        opacity: 0.88,
        soft: true
      }
    ]
  },
  {
    id: 'n7-cuerpo-espalda',
    levelId: 'nivel-7',
    order: 27,
    title: 'Cuerpo Entero de Espalda (Mirando Atrás)',
    subtitle: 'Omóplatos sutiles, columna central, cabeza girada sobre el hombro y ritmo posterior',
    emoji: '🦋',
    category: 'angulos-cuerpo',
    difficulty: 'Avanzado',
    durationMinutes: 16,
    materials: ['Lápices HB y 2B', 'Goma moldeable', 'Hoja de dibujo'],
    viewBox: '0 0 320 440',
    steps: [
      {
        title: 'Eje de columna, hombros y giro de cabeza',
        instruction:
          'Con HB muy suave trazá la línea central de la columna y las barras horizontales de hombros, cintura, cadera, rodillas y tobillos. Ubicá la esfera de la cabeza girada ligeramente hacia la derecha para mirar por sobre el hombro.',
        tip: 'Girar la cabeza hacia un costado cuando el cuerpo está de espalda vuelve la pose súper expresiva y elegante.',
        action: 'suave'
      },
      {
        title: 'Cabeza mirando atrás y bolitas articulares',
        instruction:
          'Dibujá la nuca redondeada, la mejilla y el mentón asomando hacia la derecha con la orejita visible. Colocá las 10 bolitas articulares: hombros, codos (el derecho doblado a la cadera), muñecas, rodillas y tobillos.',
        tip: 'Desde atrás la nuca tapa gran parte de la mandíbula: solo se asoma una curva suave de la mejilla mirando hacia el costado.',
        action: 'normal'
      },
      {
        title: 'Omóplatos, espalda, brazos y piernas desde atrás',
        instruction:
          'Uní el cuello con los hombros y marcá la línea suave de la columna junto a dos curvas sutiles para los omóplatos. Cerrá la cintura fina, la espalda de la cadera, los brazos, el pliegue horizontal detrás de cada rodilla, las pantorrillas y los talones.',
        tip: 'Detrás de las rodillas no se ve la rótula redonda sino un pliegue suavecito, y los gemelos bajan afinándose hasta el tendón de Aquiles.',
        action: 'firme'
      },
      {
        title: 'Sombreado dorsal, volumen de pantorrillas y luces',
        instruction:
          'Sombreá suavemente el hueco de la columna, debajo de los omóplatos, el borde inferior de la cadera y la cara derecha de las piernas. Levantá con goma luces livianas sobre el hombro izquierdo y las pantorrillas.',
        tip: 'Usar trazos de sombra muy suaves en la espalda mantiene la anatomía femenina delicada y fiel al estilo anime.',
        action: 'goma'
      }
    ],
    annotations: [
      {
        step: 1,
        targetX: 184,
        targetY: 70,
        labelX: 212,
        labelY: 46,
        text: 'Mirando\natrás',
        align: 'start'
      },
      {
        step: 2,
        targetX: 176,
        targetY: 132,
        labelX: 222,
        labelY: 112,
        text: 'Omóplatos',
        align: 'start'
      },
      {
        step: 2,
        targetX: 158,
        targetY: 156,
        labelX: 88,
        labelY: 148,
        text: 'Línea de\ncolumna',
        align: 'end'
      },
      {
        step: 2,
        targetX: 190,
        targetY: 308,
        labelX: 222,
        labelY: 302,
        text: 'Pliegue\nrodilla',
        align: 'start'
      }
    ],
    strokes: [
      // Step 0: Spine centerline, proportion bars, stick axes for back pose
      { step: 0, kind: 'guide', d: 'M 160 18 L 160 428', hideFromStep: 3 },
      { step: 0, kind: 'guide', d: circlePath(158, 54, 28), hideFromStep: 2 },
      {
        step: 0,
        kind: 'guide',
        d: 'M 106 110 L 214 110 M 118 172 L 202 172 M 114 222 L 206 222 M 108 308 L 212 308 M 102 392 L 218 392',
        hideFromStep: 3
      },
      {
        step: 0,
        kind: 'guide',
        d: 'M 120 110 L 106 174 L 96 232 M 200 110 L 232 158 L 194 184 M 136 206 L 130 308 L 120 392 M 184 206 L 190 308 L 194 392',
        hideFromStep: 2
      },

      // Step 1: Head turned 3/4 over right shoulder + 10 ball-joints
      {
        step: 1,
        kind: 'ink',
        d: 'M 142 78 C 132 70 129 56 132 44 C 137 30 152 24 168 27 C 181 30 188 42 187 57 C 187 68 184 79 178 86 L 170 89 C 165 86 162 82 162 76'
      },
      {
        step: 1,
        kind: 'ink',
        d: 'M 161 60 C 154 60 154 72 162 73',
        strokeWidth: 1.8
      },
      {
        step: 1,
        kind: 'detail',
        d: 'M 140 76 Q 152 84 162 78',
        strokeWidth: 1.3,
        opacity: 0.72
      },
      { step: 1, kind: 'ink', d: 'M 148 80 L 148 100 M 168 86 L 170 100' },
      // 10 Ball-joints
      { step: 1, kind: 'ink', d: circlePath(120, 110, 9.5), strokeWidth: 1.9 },
      { step: 1, kind: 'ink', d: circlePath(200, 110, 9.5), strokeWidth: 1.9 },
      { step: 1, kind: 'ink', d: circlePath(106, 174, 7.5), strokeWidth: 1.9 },
      { step: 1, kind: 'ink', d: circlePath(232, 158, 7.5), strokeWidth: 1.9 },
      { step: 1, kind: 'ink', d: circlePath(96, 232, 5.2), strokeWidth: 1.8 },
      { step: 1, kind: 'ink', d: circlePath(194, 184, 5.2), strokeWidth: 1.8 },
      { step: 1, kind: 'ink', d: circlePath(130, 308, 9.8), strokeWidth: 1.9 },
      { step: 1, kind: 'ink', d: circlePath(190, 308, 9.8), strokeWidth: 1.9 },
      { step: 1, kind: 'ink', d: circlePath(120, 392, 6), strokeWidth: 1.9 },
      { step: 1, kind: 'ink', d: circlePath(194, 392, 6), strokeWidth: 1.9 },

      // Step 2: Back torso, subtle shoulder blades, spine, arms, legs from behind & heels
      {
        step: 2,
        kind: 'ink',
        d: 'M 148 99 Q 134 101 120 106 M 170 99 Q 186 101 200 106'
      },
      {
        step: 2,
        kind: 'ink',
        d: 'M 130 120 C 132 142 136 158 140 172 C 131 182 125 192 125 204 C 126 214 142 226 160 220 C 178 226 194 214 195 204 C 195 192 189 182 180 172 C 184 158 188 142 190 120'
      },
      // Curved spine line, subtle shoulder blades (omóplatos) & lower back waist cues
      {
        step: 2,
        kind: 'detail',
        d: 'M 160 100 Q 158 140 160 180 M 160 198 L 160 220',
        strokeWidth: 1.4,
        opacity: 0.72
      },
      {
        step: 2,
        kind: 'detail',
        d: 'M 135 118 Q 148 134 146 146 M 185 118 Q 172 134 174 146 M 150 184 Q 160 188 170 184',
        strokeWidth: 1.35,
        opacity: 0.72
      },
      // Left arm (relaxed hanging, back view)
      {
        step: 2,
        kind: 'ink',
        d: 'M 111 112 C 107 134 103 154 99 172 M 128 118 C 124 138 118 156 113 174'
      },
      {
        step: 2,
        kind: 'ink',
        d: 'M 99 176 C 94 196 92 214 91 231 M 113 176 C 110 196 105 214 101 232'
      },
      {
        step: 2,
        kind: 'ink',
        d: 'M 91 236 C 85 247 84 260 88 270 C 92 275 99 275 103 269 C 106 263 107 254 105 246 C 104 242 103 238 101 236'
      },
      {
        step: 2,
        kind: 'detail',
        d: 'M 102 246 C 107 250 108 256 104 260',
        strokeWidth: 1.25,
        opacity: 0.72
      },
      // Right bent arm (hand resting on back of hip)
      {
        step: 2,
        kind: 'ink',
        d: 'M 208 106 C 220 122 230 138 238 154 M 194 118 C 204 134 214 148 225 162'
      },
      {
        step: 2,
        kind: 'ink',
        d: 'M 239 162 C 228 174 212 184 198 190 M 225 156 C 214 166 204 174 192 180'
      },
      {
        step: 2,
        kind: 'ink',
        d: 'M 192 180 C 183 180 178 186 180 194 C 182 200 190 202 197 198 C 201 195 202 189 198 184',
        fill: '#fffdf8'
      },
      // Legs from behind: thighs, back-of-knee creases, sleek calves, Achilles & heels
      {
        step: 2,
        kind: 'ink',
        d: 'M 125 204 C 117 236 117 270 121 304 M 156 222 C 151 254 144 282 139 305'
      },
      {
        step: 2,
        kind: 'ink',
        d: 'M 195 204 C 203 236 203 270 199 304 M 164 222 C 169 254 176 282 181 305'
      },
      // Popliteal (back-of-knee) subtle creases
      {
        step: 2,
        kind: 'detail',
        d: 'M 123 309 Q 130 305 137 309 M 183 309 Q 190 305 197 309',
        strokeWidth: 1.4,
        opacity: 0.78
      },
      // Calves from behind with crisp outer curve & Achilles hint
      {
        step: 2,
        kind: 'ink',
        d: 'M 121 312 C 114 324 110 332 111 338 C 114 356 114 374 115 389 M 139 313 C 142 328 142 338 140 344 C 136 360 130 376 125 390'
      },
      {
        step: 2,
        kind: 'ink',
        d: 'M 199 312 C 206 324 210 332 209 338 C 206 356 203 374 200 389 M 181 313 C 178 328 178 338 180 344 C 184 360 187 376 189 390'
      },
      {
        step: 2,
        kind: 'detail',
        d: 'M 126 350 L 121 388 M 192 350 L 194 388',
        strokeWidth: 1.15,
        opacity: 0.55
      },
      // Heels / wedge feet seen from behind
      {
        step: 2,
        kind: 'ink',
        d: 'M 115 396 C 110 406 104 414 106 421 C 112 424 123 424 127 419 L 125 396'
      },
      {
        step: 2,
        kind: 'ink',
        d: 'M 189 396 L 187 419 C 192 424 203 424 208 420 C 208 412 204 404 200 396'
      },

      // Step 3: Soft back-view graphite shading & highlights
      {
        step: 3,
        kind: 'shade',
        d: 'M 164 28 C 178 31 187 42 187 57 C 187 68 184 79 178 86 L 166 84 C 172 68 172 46 164 28 Z',
        fill: 'url(#g-mannequin-tone)',
        opacity: 0.34,
        soft: true
      },
      {
        step: 3,
        kind: 'shade',
        d: 'M 160 102 L 190 120 C 188 142 184 158 180 172 C 189 182 195 192 195 204 C 194 214 178 226 160 220 Z',
        fill: 'url(#g-lr-soft)',
        opacity: 0.3,
        soft: true
      },
      {
        step: 3,
        kind: 'shade',
        d: 'M 126 206 Q 144 222 160 218 Q 176 222 194 206 Q 180 226 160 223 Q 140 226 126 206 Z',
        fill: '#475569',
        opacity: 0.3,
        soft: true
      },
      {
        step: 3,
        kind: 'shade',
        d: 'M 142 222 L 156 222 C 151 254 144 282 139 305 L 130 298 C 134 270 138 244 142 222 Z M 186 218 L 195 204 C 203 236 203 270 199 304 L 190 298 C 192 268 190 242 186 218 Z',
        fill: 'url(#g-lr-soft)',
        opacity: 0.3,
        soft: true
      },
      {
        step: 3,
        kind: 'shade',
        d: 'M 131 314 L 139 313 C 142 328 142 338 140 344 C 136 360 130 376 125 390 L 120 386 C 125 362 129 338 131 314 Z M 195 314 L 199 312 C 206 324 210 332 209 338 C 206 356 203 374 200 389 L 194 386 C 196 360 196 336 195 314 Z',
        fill: 'url(#g-lr-soft)',
        opacity: 0.32,
        soft: true
      },
      {
        step: 3,
        kind: 'shade',
        d:
          circlePath(120, 110, 9) +
          ' ' +
          circlePath(200, 110, 9) +
          ' ' +
          circlePath(130, 308, 9.3) +
          ' ' +
          circlePath(190, 308, 9.3),
        fill: 'url(#g-mannequin-tone)',
        opacity: 0.3
      },
      {
        step: 3,
        kind: 'shade',
        d: ellipsePath(156, 424, 64, 6),
        fill: '#475569',
        opacity: 0.22,
        soft: true
      },
      {
        step: 3,
        kind: 'highlight',
        d: 'M 139 40 C 136 50 137 60 142 70 M 136 126 C 137 142 140 154 143 164 M 124 236 C 122 258 122 278 125 296 M 118 334 C 119 354 120 370 120 382',
        strokeWidth: 2,
        opacity: 0.88,
        soft: true
      }
    ]
  },
  {
    id: 'n7-proporciones-variadas',
    levelId: 'nivel-7',
    order: 28,
    title: 'Variaciones de Proporción (5,5 vs 6,5 Cabezas)',
    subtitle: 'Comparativa lado a lado: canon juvenil dulce (5,5 cabezas) vs. canon estilizado (6,5 cabezas)',
    emoji: '⚖️',
    category: 'angulos-cuerpo',
    difficulty: 'Avanzado',
    durationMinutes: 16,
    materials: ['Lápices HB y 2B', 'Regla (opcional)', 'Goma', 'Hoja de dibujo'],
    viewBox: '0 0 400 340',
    steps: [
      {
        title: 'Reglas de cabezas lado a lado sobre el mismo piso',
        instruction:
          'Con HB muy suave trazá una sola línea de piso abajo y dos ejes verticales: a la izquierda dividí la altura en 5,5 cabezas (canon juvenil súper tierno) y a la derecha en 6,5 cabezas (personaje anime más alto y estilizado).',
        tip: 'Cambiar cuántas cabezas entran en el cuerpo te permite diseñar al instante chicas más jóvenes (5,5) o adolescentes altas (6,5) con exactamente el mismo método.',
        action: 'suave'
      },
      {
        title: 'Maniquí juvenil de 5,5 cabezas (cabeza grande)',
        instruction:
          'Sobre el eje izquierdo armá el maniquí juvenil: cabeza bien grande (ocupa casi 1/5,5 del alto), hombros apenas más anchos que la cabeza, torso "corazón-caja" compacto y piernas de unas 2,5 cabezas con todas sus bolitas articulares.',
        tip: 'Fijate cómo en el canon de 5,5 cabezas la cadera cae justo a mitad del cuerpo: ¡eso crea esa silueta fresca y adorable!',
        action: 'normal'
      },
      {
        title: 'Maniquí estilizado de 6,5 cabezas (piernas largas)',
        instruction:
          'Sobre el eje derecho construí la versión de 6,5 cabezas: cabeza un poquito más chica en relación al total, cuello y cintura más esbeltos y piernas bien largas (¡3 cabezas enteras desde la cadera hasta el piso!).',
        tip: 'Compará las dos figuras lado a lado: las bolitas articulares y las curvas son las mismas, lo que cambia es el ritmo de largos.',
        action: 'firme'
      },
      {
        title: 'Volumen en grafito y comparación final',
        instruction:
          'Sombreá suavemente ambos maniquíes del lado derecho, agregá las sombritas de apoyo sobre el piso común y levantá brillos con goma en los bordes iluminados para admirar el contraste de proporciones.',
        tip: '¡Súper logro, Oli! Ahora elegís vos la altura y edad de cada personaje que inventes simplemente eligiendo su canon de cabezas.',
        action: 'goma'
      }
    ],
    annotations: [
      {
        step: 0,
        targetX: 108,
        targetY: 68,
        labelX: 84,
        labelY: 38,
        text: '5,5\ncabezas',
        align: 'end'
      },
      {
        step: 1,
        targetX: 98,
        targetY: 250,
        labelX: 78,
        labelY: 244,
        text: 'Piernas\n2,5 cab.',
        align: 'end'
      },
      {
        step: 0,
        targetX: 295,
        targetY: 48,
        labelX: 318,
        labelY: 34,
        text: '6,5\ncabezas',
        align: 'start'
      },
      {
        step: 2,
        targetX: 304,
        targetY: 246,
        labelX: 322,
        labelY: 240,
        text: 'Piernas\n3 cab.',
        align: 'start'
      }
    ],
    strokes: [
      // Step 0: Shared ground line + vertical axes + 5.5-head ruler (left) vs 6.5-head ruler (right)
      { step: 0, kind: 'guide', d: 'M 42 314 L 358 314', hideFromStep: 3 },
      { step: 0, kind: 'guide', d: 'M 128 38 L 128 320 M 276 20 L 276 320', hideFromStep: 3 },
      // Left 5.5-head horizontal ticks (unit = 48px: y = 50, 98, 146, 194, 242, 290, 314)
      {
        step: 0,
        kind: 'guide',
        d: 'M 86 50 L 172 50 M 86 98 L 172 98 M 86 146 L 172 146 M 86 194 L 172 194 M 86 242 L 172 242 M 86 290 L 172 290',
        hideFromStep: 3
      },
      { step: 0, kind: 'guide', d: circlePath(128, 70, 20), hideFromStep: 2 },
      // Right 6.5-head horizontal ticks (unit = 44px: y = 28, 72, 116, 160, 204, 248, 292, 314)
      {
        step: 0,
        kind: 'guide',
        d: 'M 232 28 L 320 28 M 232 72 L 320 72 M 232 116 L 320 116 M 232 160 L 320 160 M 232 204 L 320 204 M 232 248 L 320 248 M 232 292 L 320 292',
        hideFromStep: 3
      },
      { step: 0, kind: 'guide', d: circlePath(276, 47, 18.5), hideFromStep: 2 },

      // Step 1: Left Figure — Youthful 5.5-head anime mannequin (cx = 128, y = 50..314)
      {
        step: 1,
        kind: 'ink',
        d: 'M 108 70 C 108 58 117 50 128 50 C 139 50 148 58 148 70 C 148 80 145 88 139 93 L 128 98 L 117 93 C 111 88 108 80 108 70 Z',
        strokeWidth: 1.9
      },
      {
        step: 1,
        kind: 'ink',
        d: 'M 108 75 C 103 74 103 83 109 84 M 148 75 C 153 74 153 83 147 84',
        strokeWidth: 1.5
      },
      { step: 1, kind: 'detail', d: 'M 128 62 L 128 86 M 118 76 L 138 76', strokeWidth: 1.1, opacity: 0.7 },
      {
        step: 1,
        kind: 'ink',
        d: 'M 122 96 L 121 104 Q 111 106 101 109 M 134 96 L 135 104 Q 145 106 155 109',
        strokeWidth: 1.8
      },
      // Left figure ball-joints
      {
        step: 1,
        kind: 'ink',
        d:
          circlePath(101, 112, 6.5) +
          ' ' +
          circlePath(155, 112, 6.5) +
          ' ' +
          circlePath(92, 158, 5.2) +
          ' ' +
          circlePath(176, 146, 5.2) +
          ' ' +
          circlePath(86, 200, 3.8) +
          ' ' +
          circlePath(152, 166, 3.8) +
          ' ' +
          circlePath(108, 250, 7) +
          ' ' +
          circlePath(148, 250, 7) +
          ' ' +
          circlePath(102, 296, 4.5) +
          ' ' +
          circlePath(152, 296, 4.5),
        strokeWidth: 1.6
      },
      // Left figure chest circles, boxy-heart waist & pelvic brief
      { step: 1, kind: 'ink', d: circlePath(118, 129, 9.8) + ' ' + circlePath(138, 129, 9.8), strokeWidth: 1.5 },
      { step: 1, kind: 'ink', d: 'M 109 138 Q 128 134 147 138', strokeWidth: 1.4 },
      {
        step: 1,
        kind: 'ink',
        d: 'M 109 138 C 110 146 113 153 114 158 L 128 164 L 142 158 C 143 153 146 146 147 138',
        strokeWidth: 1.8
      },
      {
        step: 1,
        kind: 'ink',
        d: 'M 114 158 C 108 166 104 173 104 180 Q 117 185 124 194 L 132 194 Q 139 185 152 180 C 152 173 148 166 142 158',
        strokeWidth: 1.8
      },
      // Left figure arms & hands
      {
        step: 1,
        kind: 'ink',
        d: 'M 95 114 C 93 130 90 144 87 156 M 106 118 C 103 132 100 146 97 158 M 87 161 C 84 174 83 187 82 199 M 97 161 C 95 174 92 187 89 200',
        strokeWidth: 1.7
      },
      {
        step: 1,
        kind: 'ink',
        d: 'M 82 203 C 79 211 79 220 82 226 C 85 229 89 228 90 222 C 91 216 90 209 88 203',
        strokeWidth: 1.6
      },
      {
        step: 1,
        kind: 'ink',
        d: 'M 161 110 C 168 121 175 132 180 143 M 151 118 C 158 129 164 139 171 149 M 180 149 C 173 157 163 164 154 169 M 171 145 C 164 152 158 158 150 163',
        strokeWidth: 1.7
      },
      {
        step: 1,
        kind: 'ink',
        d: 'M 150 163 C 144 163 141 168 143 173 C 145 177 150 178 154 175',
        fill: '#fffdf8',
        strokeWidth: 1.6
      },
      // Left figure legs, pointyish calves & wedge feet
      {
        step: 1,
        kind: 'ink',
        d: 'M 104 180 C 98 202 98 224 102 246 M 124 194 C 121 214 117 232 114 247 M 152 180 C 158 202 158 224 154 246 M 132 194 C 135 214 139 232 142 247',
        strokeWidth: 1.8
      },
      {
        step: 1,
        kind: 'ink',
        d: 'M 102 253 C 98 260 95 266 96 270 C 98 279 98 287 99 294 M 114 254 C 115 266 111 281 106 294 M 154 253 C 158 260 161 266 160 270 C 158 279 156 287 155 294 M 142 254 C 141 266 144 281 148 294',
        strokeWidth: 1.8
      },
      {
        step: 1,
        kind: 'ink',
        d: 'M 99 299 C 94 305 88 309 89 313 C 93 315 103 315 107 311 L 106 299 M 148 299 L 146 311 C 149 315 159 315 162 312 L 156 299',
        strokeWidth: 1.8
      },

      // Step 2: Right Figure — Taller stylized 6.5-head anime mannequin (cx = 276, y = 28..314)
      {
        step: 2,
        kind: 'ink',
        d: 'M 257.5 47 C 257.5 36 265.5 28 276 28 C 286.5 28 294.5 36 294.5 47 C 294.5 56 292 63 286 68 L 276 72 L 266 68 C 260 63 257.5 56 257.5 47 Z',
        strokeWidth: 1.9
      },
      {
        step: 2,
        kind: 'ink',
        d: 'M 257.5 52 C 253 51 253 59 258 60 M 294.5 52 C 299 51 299 59 294 60',
        strokeWidth: 1.5
      },
      { step: 2, kind: 'detail', d: 'M 276 40 L 276 62 M 266 52 L 286 52', strokeWidth: 1.1, opacity: 0.7 },
      {
        step: 2,
        kind: 'ink',
        d: 'M 270 70 L 269 81 Q 258 83 246 87 M 282 70 L 283 81 Q 294 83 306 87',
        strokeWidth: 1.8
      },
      // Right figure ball-joints
      {
        step: 2,
        kind: 'ink',
        d:
          circlePath(246, 90, 6.5) +
          ' ' +
          circlePath(306, 90, 6.5) +
          ' ' +
          circlePath(236, 144, 5.2) +
          ' ' +
          circlePath(326, 130, 5.2) +
          ' ' +
          circlePath(230, 192, 3.8) +
          ' ' +
          circlePath(300, 152, 3.8) +
          ' ' +
          circlePath(256, 246, 7) +
          ' ' +
          circlePath(296, 246, 7) +
          ' ' +
          circlePath(250, 296, 4.5) +
          ' ' +
          circlePath(300, 296, 4.5),
        strokeWidth: 1.6
      },
      // Right figure chest circles, longer sleek waist & pelvic brief
      { step: 2, kind: 'ink', d: circlePath(266, 109, 9.8) + ' ' + circlePath(286, 109, 9.8), strokeWidth: 1.5 },
      { step: 2, kind: 'ink', d: 'M 257 118 Q 276 114 295 118', strokeWidth: 1.4 },
      {
        step: 2,
        kind: 'ink',
        d: 'M 256 118 C 258 128 261 137 262 144 L 276 150 L 290 144 C 291 137 294 128 296 118',
        strokeWidth: 1.8
      },
      {
        step: 2,
        kind: 'ink',
        d: 'M 262 144 C 256 152 252 160 252 168 Q 265 174 272 182 L 280 182 Q 287 174 300 168 C 300 160 296 152 290 144',
        strokeWidth: 1.8
      },
      // Right figure arms & hands
      {
        step: 2,
        kind: 'ink',
        d: 'M 240 92 C 237 110 234 126 231 142 M 251 96 C 248 114 244 128 241 144 M 231 147 C 228 162 227 177 226 191 M 241 147 C 239 162 236 177 233 192',
        strokeWidth: 1.7
      },
      {
        step: 2,
        kind: 'ink',
        d: 'M 226 195 C 223 203 223 212 226 218 C 229 221 233 220 234 214 C 235 208 234 201 232 195',
        strokeWidth: 1.6
      },
      {
        step: 2,
        kind: 'ink',
        d: 'M 312 88 C 319 101 325 114 330 127 M 302 96 C 309 109 315 121 321 133 M 330 133 C 322 142 312 150 302 156 M 321 129 C 314 137 306 144 298 149',
        strokeWidth: 1.7
      },
      {
        step: 2,
        kind: 'ink',
        d: 'M 298 149 C 292 149 289 154 291 159 C 293 163 298 164 302 161',
        fill: '#fffdf8',
        strokeWidth: 1.6
      },
      // Right figure long slender legs (3 full heads!) + pointyish calves + wedge feet
      {
        step: 2,
        kind: 'ink',
        d: 'M 252 168 C 246 194 246 218 250 242 M 272 182 C 269 204 265 224 262 243 M 300 168 C 306 194 306 218 302 242 M 280 182 C 283 204 287 224 290 243',
        strokeWidth: 1.8
      },
      {
        step: 2,
        kind: 'ink',
        d: 'M 250 249 C 246 257 243 263 244 268 C 246 278 246 287 247 294 M 262 250 C 263 264 259 280 254 294 M 302 249 C 306 257 309 263 308 268 C 306 278 304 287 303 294 M 290 250 C 289 264 292 280 296 294',
        strokeWidth: 1.8
      },
      {
        step: 2,
        kind: 'ink',
        d: 'M 247 299 C 242 305 236 309 237 313 C 241 315 251 315 255 311 L 254 299 M 296 299 L 294 311 C 297 315 307 315 310 312 L 304 299',
        strokeWidth: 1.8
      },
      // Subtle permanent height comparison marks on the outer margins
      {
        step: 2,
        kind: 'detail',
        d: 'M 42 314 L 358 314 M 92 50 L 106 50 M 242 28 L 256 28 M 196 194 L 210 194 M 196 182 L 210 182',
        strokeWidth: 1.1,
        opacity: 0.45
      },

      // Step 3: Soft graphite mannequin shading & crisp rim highlights on both figures
      {
        step: 3,
        kind: 'shade',
        d: 'M 128 134 L 147 138 C 146 146 143 153 142 158 L 128 164 Z M 128 164 L 142 158 C 148 166 152 173 152 180 Q 139 185 132 194 L 128 194 Z',
        fill: 'url(#g-lr-soft)',
        opacity: 0.3,
        soft: true
      },
      {
        step: 3,
        kind: 'shade',
        d: 'M 144 186 L 152 180 C 158 202 158 224 154 246 L 148 242 C 150 222 148 204 144 186 Z M 151 254 L 154 253 C 158 260 161 266 160 270 C 158 279 156 287 155 294 L 151 292 Z',
        fill: 'url(#g-lr-soft)',
        opacity: 0.3,
        soft: true
      },
      {
        step: 3,
        kind: 'shade',
        d: 'M 276 114 L 296 118 C 294 128 291 137 290 144 L 276 150 Z M 276 150 L 290 144 C 296 152 300 160 300 168 Q 287 174 280 182 L 276 182 Z',
        fill: 'url(#g-lr-soft)',
        opacity: 0.3,
        soft: true
      },
      {
        step: 3,
        kind: 'shade',
        d: 'M 292 174 L 300 168 C 306 194 306 218 302 242 L 296 238 C 298 216 296 196 292 174 Z M 299 250 L 302 249 C 306 257 309 263 308 268 C 306 278 304 287 303 294 L 299 292 Z',
        fill: 'url(#g-lr-soft)',
        opacity: 0.3,
        soft: true
      },
      {
        step: 3,
        kind: 'shade',
        d:
          circlePath(101, 112, 6) +
          ' ' +
          circlePath(155, 112, 6) +
          ' ' +
          circlePath(108, 250, 6.5) +
          ' ' +
          circlePath(148, 250, 6.5) +
          ' ' +
          circlePath(246, 90, 6) +
          ' ' +
          circlePath(306, 90, 6) +
          ' ' +
          circlePath(256, 246, 6.5) +
          ' ' +
          circlePath(296, 246, 6.5),
        fill: 'url(#g-mannequin-tone)',
        opacity: 0.3
      },
      {
        step: 3,
        kind: 'shade',
        d: ellipsePath(126, 315, 44, 4.5) + ' ' + ellipsePath(274, 315, 44, 4.5),
        fill: '#475569',
        opacity: 0.22,
        soft: true
      },
      {
        step: 3,
        kind: 'highlight',
        d: 'M 114 60 C 112 68 112 76 115 82 M 102 204 C 101 218 102 230 104 240 M 263 38 C 261 46 261 54 264 60 M 250 192 C 249 208 250 222 252 236',
        strokeWidth: 1.9,
        opacity: 0.88,
        soft: true
      }
    ]
  }
];
