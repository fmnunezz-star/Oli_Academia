import type { DrawingLesson } from '../types';
import { circlePath, ellipsePath } from './svgHelpers';

export const LEVEL_2_LESSONS: DrawingLesson[] = [
  {
    id: 'n2-ojos-anime-base',
    levelId: 'nivel-2',
    order: 5,
    title: 'Ojos Anime Limpios y Proporcionados',
    subtitle: 'Separación de 1 ojo, pestaña superior con peso, iris curvo, brillo y ceja equilibrada',
    emoji: '✨',
    category: 'expresiones',
    difficulty: 'Base',
    durationMinutes: 12,
    materials: ['Lápices HB, 2B y 4B', 'Goma blanca o moldeable', 'Hoja de dibujo'],
    viewBox: '0 0 360 360',
    steps: [
      {
        title: 'Tres módulos iguales: la regla de 1 ojo de separación',
        instruction:
          'Con lápiz HB trazá las dos líneas horizontales de altura y dividí el ancho en tres bloques idénticos. Los bloques de los costados son tus ojos y el bloque del medio queda libre: ¡entre un ojo y otro siempre entra un ojo entero!',
        tip: 'Si dejás menos de un ojo en el medio la mirada queda bizca; si dejás mucho, los ojos se separan demasiado.',
        action: 'suave'
      },
      {
        title: 'Pestaña superior con peso y párpado inferior abierto',
        instruction:
          'Dibujá el arco superior bien expresivo, más gruesito en la parte alta y afinado hacia el lagrimal, con una colita suave hacia afuera. Abajo trazá solo una curva fina y liviana sin cerrar el ojo por completo.',
        tip: 'Dejar las esquinas internas y externas apenas abiertas hace que los ojos anime respiren y se vean modernos.',
        action: 'normal'
      },
      {
        title: 'Iris ovalado, pupila, pliegue del párpado y cejas',
        instruction:
          'Encajá un iris ovalado que quede apenas tapado por la pestaña superior (así la mirada luce natural y no asustada). Agregá la pupila al centro, un pliegue finito arriba y cejas limpias acompañando el arco.',
        tip: 'Fijate que la parte superior del iris se esconde un poquito bajo la pestaña: ¡ese es el secreto de una mirada viva!',
        action: 'normal'
      },
      {
        title: 'Degradado del iris y sombra superior de la pestaña',
        instruction:
          'Sombreá el iris más oscuro arriba y más luminoso abajo con trazos suaves, y proyectá una sombrita delgada debajo de la pestaña superior sobre lo blanco del ojo (esclerótica).',
        tip: 'Esa pequeña sombra arriba del ojo da profundidad real y hace que los brillos resalten el doble.',
        action: 'firme'
      },
      {
        title: 'Brillos cristalinos con goma',
        instruction:
          'Levantá con la goma un brillo ovalado principal arriba a la izquierda de cada iris, un puntito secundario abajo a la derecha y una luz media luna en la base del iris.',
        tip: '¡Colocá el brillo principal siempre del mismo lado en ambos ojos para que la luz sea coherente!',
        action: 'goma'
      }
    ],
    annotations: [
      {
        step: 0,
        hideFromStep: 4,
        targetX: 180,
        targetY: 168,
        labelX: 180,
        labelY: 274,
        text: '1 ojo de separación',
        align: 'middle'
      },
      {
        step: 1,
        hideFromStep: 4,
        targetX: 100,
        targetY: 141,
        labelX: 104,
        labelY: 70,
        text: 'Pestaña con peso',
        align: 'middle'
      },
      {
        step: 2,
        targetX: 256,
        targetY: 126,
        labelX: 256,
        labelY: 70,
        text: 'Pliegue y ceja',
        align: 'middle'
      },
      {
        step: 4,
        targetX: 98,
        targetY: 160,
        labelX: 96,
        labelY: 274,
        text: 'Brillo principal',
        align: 'middle'
      }
    ],
    strokes: [
      // Step 0: 3 equal horizontal eye-width boxes (66..142, 142..218, 218..294) + alignment lines
      {
        step: 0,
        kind: 'guide',
        d: 'M 48 140 L 312 140 M 48 198 L 312 198 M 180 96 L 180 236',
        hideFromStep: 3
      },
      {
        step: 0,
        kind: 'guide',
        d: 'M 66 140 L 142 140 L 142 198 L 66 198 Z M 142 140 L 218 140 L 218 198 L 142 198 Z M 218 140 L 294 140 L 294 198 L 218 198 Z',
        hideFromStep: 3
      },
      {
        step: 0,
        kind: 'guide',
        d: 'M 146 210 L 214 210 M 146 205 L 146 215 M 214 205 L 214 215',
        hideFromStep: 4
      },

      // Step 1: Expressive tapered modern anime upper lash ribbon + subtle open lower lid
      {
        step: 1,
        kind: 'ink',
        d: 'M 62 167 C 72 138 112 134 141 156 C 143 158 141 162 137 160 C 113 144 79 148 69 170 Z',
        fill: '#1e293b',
        strokeWidth: 1.4
      },
      {
        step: 1,
        kind: 'ink',
        d: 'M 298 167 C 288 138 248 134 219 156 C 217 158 219 162 223 160 C 247 144 281 148 291 170 Z',
        fill: '#1e293b',
        strokeWidth: 1.4
      },
      // Delicate outer lash flicks & subtle lower lid curves
      {
        step: 1,
        kind: 'ink',
        d: 'M 65 159 L 56 155 M 70 151 L 63 146 M 295 159 L 304 155 M 290 151 L 297 146',
        strokeWidth: 1.7
      },
      {
        step: 1,
        kind: 'ink',
        d: 'M 80 196 Q 108 202 132 194 M 280 196 Q 252 202 228 194',
        strokeWidth: 1.8
      },

      // Step 2: Curved irises, pupils, eyelid folds, brows & nose bridge hint
      {
        step: 2,
        kind: 'ink',
        d: ellipsePath(108, 171, 22, 24),
        strokeWidth: 2.0
      },
      {
        step: 2,
        kind: 'ink',
        d: ellipsePath(252, 171, 22, 24),
        strokeWidth: 2.0
      },
      {
        step: 2,
        kind: 'ink',
        d: ellipsePath(108, 173, 8.5, 10.5),
        fill: '#0f172a',
        strokeWidth: 1.0
      },
      {
        step: 2,
        kind: 'ink',
        d: ellipsePath(252, 173, 8.5, 10.5),
        fill: '#0f172a',
        strokeWidth: 1.0
      },
      {
        step: 2,
        kind: 'detail',
        d: 'M 74 134 Q 106 123 136 138 M 286 134 Q 254 123 224 138',
        strokeWidth: 1.45
      },
      {
        step: 2,
        kind: 'ink',
        d: 'M 62 115 Q 104 103 144 117 M 298 115 Q 256 103 216 117',
        strokeWidth: 2.2
      },
      {
        step: 2,
        kind: 'detail',
        d: 'M 178 218 Q 175 224 179 227',
        strokeWidth: 1.4,
        opacity: 0.72
      },

      // Step 3: Iris shading, upper lash cast shadow & radial fibers
      {
        step: 3,
        kind: 'shade',
        d: ellipsePath(108, 171, 21.5, 23.5),
        fill: 'url(#g-iris)',
        opacity: 0.72
      },
      {
        step: 3,
        kind: 'shade',
        d: ellipsePath(252, 171, 21.5, 23.5),
        fill: 'url(#g-iris)',
        opacity: 0.72
      },
      // Cast shadow across top of sclera & iris
      {
        step: 3,
        kind: 'shade',
        d: 'M 69 167 C 79 148 113 144 137 160 L 135 170 C 113 158 84 160 72 175 Z',
        fill: 'url(#g-tb-soft)',
        opacity: 0.45,
        soft: true
      },
      {
        step: 3,
        kind: 'shade',
        d: 'M 291 167 C 281 148 247 144 223 160 L 225 170 C 247 158 276 160 288 175 Z',
        fill: 'url(#g-tb-soft)',
        opacity: 0.45,
        soft: true
      },
      // Subtle radial iris detail strokes
      {
        step: 3,
        kind: 'detail',
        d: 'M 94 172 L 99 173 M 122 172 L 117 173 M 108 185 L 108 192 M 238 172 L 243 173 M 266 172 L 261 173 M 252 185 L 252 192',
        strokeWidth: 1.15,
        opacity: 0.65
      },

      // Step 4: Crisp specular catchlights & lower iris bounce glow
      {
        step: 4,
        kind: 'highlight',
        d: ellipsePath(98, 160, 6.2, 7.2) + ' ' + ellipsePath(242, 160, 6.2, 7.2),
        fill: '#ffffff',
        opacity: 0.96
      },
      {
        step: 4,
        kind: 'highlight',
        d: circlePath(119, 184, 3.0) + ' ' + circlePath(263, 184, 3.0),
        fill: '#ffffff',
        opacity: 0.92
      },
      {
        step: 4,
        kind: 'highlight',
        d: 'M 97 187 Q 108 193 118 187 M 241 187 Q 252 193 262 187',
        strokeWidth: 2.3,
        opacity: 0.72,
        soft: true
      }
    ]
  },
  {
    id: 'n2-boca-nariz-perfil',
    levelId: 'nivel-2',
    order: 6,
    title: 'Nariz Sutil y Bocas Anime',
    subtitle: 'Nariz minimalista con sombrita y 4 bocas expresivas ubicadas sobre la cruz de la cabeza',
    emoji: '😊',
    category: 'expresiones',
    difficulty: 'Base',
    durationMinutes: 10,
    materials: ['Lápiz HB y 2B', 'Goma blanca o moldeable', 'Hoja de dibujo'],
    viewBox: '0 0 360 360',
    steps: [
      {
        title: 'Mitad inferior del rostro y cruz de ubicación',
        instruction:
          'Arriba dibujá la curva del rostro con la cruz central: la nariz va justo sobre el eje vertical (a mitad de camino entre ojos y mentón) y la boca un poquito más arriba de la mitad entre nariz y mentón.',
        tip: 'Si bajás demasiado la boca hacia el mentón, el rostro pierde dulzura anime. ¡Dejale aire al mentón!',
        action: 'suave'
      },
      {
        title: 'Nariz anime minimalista y sonrisa base con corte suave',
        instruction:
          'Sobre el rostro superior marcá la nariz con un pequeño trazo curvo y un toque mínimo de sombra lateral. Dibujá la boca con una curvita limpia dejando un micro espacio abierto al centro y una rayita debajo para el labio inferior.',
        tip: 'Ese pequeño espacio sin tinta en el medio de la línea de la boca es un truco súper profesional del anime.',
        action: 'normal'
      },
      {
        title: 'Cuatro bocas expresivas en fila',
        instruction:
          'Abajo prepará 4 recuadros con su puntito de nariz arriba y practicá: 1) sonrisa tierna, 2) risa abierta en forma de D con lengua, 3) sorpresa redondita "o" y 4) boquita gatito "ω" bien traviesa.',
        tip: 'En la risa abierta, dibujá el borde de arriba casi recto (dientes) y la curva alegre abajo.',
        action: 'normal'
      },
      {
        title: 'Sombreado interior de bocas y toque suave de rubor',
        instruction:
          'Oscurecé el fondo interior de la risa abierta y la boca de sorpresa con 2B dejando la lengua en tono medio, y sumá una sombrita delicada en el costado de la nariz y bajo el labio inferior.',
        tip: 'Con apenas dos tonos de gris dentro de la boca abierta ya se entiende la profundidad sin recargar el dibujo.',
        action: 'firme'
      },
      {
        title: 'Brillo sutil en labio inferior y retoque limpio',
        instruction:
          'Levantá un puntito de luz con la goma en el centro del labio inferior del rostro principal y limpiá las guías para dejar tu muestrario impecable.',
        tip: '¡Menos es más! En el rostro anime, una nariz simple deja que toda la emoción viva en los ojos y la boca.',
        action: 'goma'
      }
    ],
    annotations: [
      {
        step: 0,
        hideFromStep: 4,
        targetX: 180,
        targetY: 132,
        labelX: 102,
        labelY: 126,
        text: 'Nariz sutil',
        align: 'end'
      },
      {
        step: 1,
        hideFromStep: 4,
        targetX: 180,
        targetY: 160,
        labelX: 262,
        labelY: 158,
        text: 'Boca sobre eje',
        align: 'start'
      },
      {
        step: 2,
        targetX: 139,
        targetY: 282,
        labelX: 100,
        labelY: 338,
        text: 'Sonrisa y risa abierta',
        align: 'middle'
      },
      {
        step: 2,
        targetX: 260,
        targetY: 282,
        labelX: 262,
        labelY: 338,
        text: 'Sorpresa y gatito ω',
        align: 'middle'
      }
    ],
    strokes: [
      // Step 0: Upper reference face contour + cross + 4 lower card boxes
      { step: 0, kind: 'guide', d: 'M 180 34 L 180 212 M 114 96 L 246 96 M 156 132 L 204 132 M 152 160 L 208 160', hideFromStep: 3 },
      {
        step: 0,
        kind: 'ink',
        d: 'M 118 68 C 116 112 120 142 130 164 Q 150 188 180 202 Q 210 188 230 164 C 240 142 244 112 242 68',
        strokeWidth: 2.1
      },
      // Ears & short neck cue
      {
        step: 0,
        kind: 'ink',
        d: 'M 118 106 C 106 106 105 122 112 134 C 115 140 120 140 124 136 M 242 106 C 254 106 255 122 248 134 C 245 140 240 140 236 136',
        strokeWidth: 1.85
      },
      {
        step: 0,
        kind: 'ink',
        d: 'M 164 196 L 161 218 M 196 196 L 199 218',
        strokeWidth: 1.9
      },
      // Simplified upper eye context lines
      {
        step: 0,
        kind: 'detail',
        d: 'M 134 94 Q 148 86 161 95 M 199 95 Q 212 86 226 94 M 141 104 Q 149 106 157 104 M 203 104 Q 211 106 219 104',
        strokeWidth: 1.5,
        opacity: 0.72
      },
      // 4 mouth practice card guides
      {
        step: 0,
        kind: 'guide',
        d: 'M 28 236 L 88 236 L 88 310 L 28 310 Z M 109 236 L 169 236 L 169 310 L 109 310 Z M 191 236 L 251 236 L 251 310 L 191 310 Z M 272 236 L 332 236 L 332 310 L 272 310 Z',
        hideFromStep: 4
      },

      // Step 1: Minimalist anime nose + clean broken-line smile on upper head
      {
        step: 1,
        kind: 'ink',
        d: 'M 180 128 Q 177 132 180 135',
        strokeWidth: 2.0
      },
      {
        step: 1,
        kind: 'ink',
        d: 'M 160 158 Q 168 164 176 164 M 184 164 Q 192 164 200 158',
        strokeWidth: 2.1
      },
      {
        step: 1,
        kind: 'detail',
        d: 'M 174 172 Q 180 175 186 172',
        strokeWidth: 1.35,
        opacity: 0.75
      },

      // Step 2: 4 expressive mouth cards (each with tiny nose reference dot above)
      // Clean subtle card frames
      {
        step: 2,
        kind: 'detail',
        d: 'M 32 240 L 84 240 Q 88 240 88 244 L 88 306 Q 88 310 84 310 L 32 310 Q 28 310 28 306 L 28 244 Q 28 240 32 240 Z M 113 240 L 165 240 Q 169 240 169 244 L 169 306 Q 169 310 165 310 L 113 310 Q 109 310 109 306 L 109 244 Q 109 240 113 240 Z M 195 240 L 247 240 Q 251 240 251 244 L 251 306 Q 251 310 247 310 L 195 310 Q 191 310 191 306 L 191 244 Q 191 240 195 240 Z M 276 240 L 328 240 Q 332 240 332 244 L 332 306 Q 332 310 328 310 L 276 310 Q 272 310 272 306 L 272 244 Q 272 240 276 240 Z',
        strokeWidth: 1.15,
        opacity: 0.45
      },
      // Tiny nose ticks above each of the 4 mouths
      {
        step: 2,
        kind: 'detail',
        d: 'M 58 254 Q 56 257 58 259 M 139 254 Q 137 257 139 259 M 221 254 Q 219 257 221 259 M 302 254 Q 300 257 302 259',
        strokeWidth: 1.5
      },
      // Mouth 1: Gentle warm smile (cx=58)
      {
        step: 2,
        kind: 'ink',
        d: 'M 42 278 Q 51 286 56 286 M 61 286 Q 66 286 74 278',
        strokeWidth: 2.1
      },
      {
        step: 2,
        kind: 'detail',
        d: 'M 53 293 Q 58 296 63 293',
        strokeWidth: 1.25
      },
      // Mouth 2: Joyful open D-laugh with teeth line & curved tongue (cx=139)
      {
        step: 2,
        kind: 'ink',
        d: 'M 120 272 Q 139 275 158 272 C 157 288 150 296 139 296 C 128 296 121 288 120 272 Z',
        strokeWidth: 2.1
      },
      {
        step: 2,
        kind: 'detail',
        d: 'M 122 278 Q 139 280 156 278 M 128 291 Q 139 284 150 291',
        strokeWidth: 1.4
      },
      // Mouth 3: Surprised oval "o" (cx=221)
      {
        step: 2,
        kind: 'ink',
        d: ellipsePath(221, 282, 8.5, 11.5),
        strokeWidth: 2.1
      },
      // Mouth 4: Playful cat-smile ω (cx=302)
      {
        step: 2,
        kind: 'ink',
        d: 'M 284 279 Q 293 289 302 279 Q 311 289 320 279',
        strokeWidth: 2.2
      },
      {
        step: 2,
        kind: 'detail',
        d: 'M 282 270 L 285 274 M 287 270 L 290 274 M 314 270 L 317 274 M 319 270 L 322 274',
        strokeWidth: 1.15,
        opacity: 0.72
      },

      // Step 3: Shading on face, nose shadow, inside open mouths
      {
        step: 3,
        kind: 'shade',
        d: 'M 118 68 C 116 112 120 142 130 164 Q 150 188 180 202 Q 210 188 230 164 C 240 142 244 112 242 68 Z',
        fill: 'url(#g-skin-soft)',
        opacity: 0.4
      },
      // Subtle triangular anime nose shadow
      {
        step: 3,
        kind: 'shade',
        d: 'M 180 120 L 188 134 L 180 137 Z',
        fill: 'url(#g-lr-soft)',
        opacity: 0.48,
        soft: true
      },
      // Lower lip shadow & cheek blush
      {
        step: 3,
        kind: 'shade',
        d: ellipsePath(180, 173, 7, 2.6),
        fill: '#64748b',
        opacity: 0.35,
        soft: true
      },
      {
        step: 3,
        kind: 'shade',
        d: ellipsePath(142, 130, 11, 5.5) + ' ' + ellipsePath(218, 130, 11, 5.5),
        fill: '#fda4af',
        opacity: 0.28,
        soft: true
      },
      // Open D-mouth interior dark shade + lighter tongue
      {
        step: 3,
        kind: 'shade',
        d: 'M 122 278 Q 139 280 156 278 C 155 289 149 295 139 295 C 129 295 123 289 122 278 Z',
        fill: '#334155',
        opacity: 0.75
      },
      {
        step: 3,
        kind: 'shade',
        d: 'M 128 291 Q 139 284 150 291 C 146 295 132 295 128 291 Z',
        fill: '#fda4af',
        opacity: 0.62
      },
      // Surprised "o" mouth interior shading
      {
        step: 3,
        kind: 'shade',
        d: ellipsePath(221, 282, 7.8, 10.6),
        fill: 'url(#g-tb-soft)',
        opacity: 0.78
      },

      // Step 4: Crisp lip shine & teeth highlight
      {
        step: 4,
        kind: 'highlight',
        d: 'M 176 168 Q 180 170 184 168',
        strokeWidth: 2.2,
        opacity: 0.85
      },
      {
        step: 4,
        kind: 'highlight',
        d: 'M 126 275 Q 139 277 152 275',
        strokeWidth: 2.2,
        opacity: 0.9
      }
    ]
  },
  {
    id: 'n2-expresiones-alegria',
    levelId: 'nivel-2',
    order: 7,
    title: 'Expresiones: Sonrisa, Guiño y Sorpresa',
    subtitle: 'Cómo transforman la emoción las cejas, los párpados y la boca sobre la misma cabeza',
    emoji: '😉',
    category: 'expresiones',
    difficulty: 'Intermedio',
    durationMinutes: 14,
    materials: ['Lápiz HB y 2B', 'Goma blanca o moldeable', 'Hoja de dibujo'],
    viewBox: '0 0 360 360',
    steps: [
      {
        title: 'Tres cabezas iguales con su cruz +',
        instruction:
          'Dibujá tres cabezas anime usando la misma esfera y mandíbula suave: una principal arriba (para el guiño) y dos abajo (sonrisa feliz a la izquierda y sorpresa a la derecha).',
        tip: 'Usar exactamente la misma base te demuestra que toda la magia de la emoción está en cejas, ojos y boca.',
        action: 'suave'
      },
      {
        title: 'Arriba: guiño juguetón y sonrisa brillante',
        instruction:
          'En la cabeza superior dejá el ojo izquierdo abierto y chispeante, y cerrá el derecho en un arco feliz hacia arriba (>). Subí un poquito la ceja del ojo abierto y agregá una sonrisa amplia.',
        tip: 'En un guiño alegre el párpado cerrado se curva hacia ARRIBA porque la mejilla empuja al sonreír.',
        action: 'normal'
      },
      {
        title: 'Abajo: sonrisa radiante (^ ^) y sorpresa total',
        instruction:
          'A la izquierda cerrá ambos ojos en arcos felices (^ ^) con boca abierta riendo. A la derecha subí las cejas bien alto, dibujá ojos grandes con pupilas chiquitas y una boca redonda en "O".',
        tip: '¡Truco anime! En la sorpresa, achicar el iris/pupila y dejar blanco alrededor transmite asombro al instante.',
        action: 'normal'
      },
      {
        title: 'Flequillo liviano, rubor y sombras suaves',
        instruction:
          'Agregá unos mechoncitos simples de flequillo para enmarcar cada frente, sombreá suavemente las bocas abiertas y el cuello, y pintá mejillas rosaditas en las dos expresiones alegres.',
        tip: 'Mantener el flequillo simple ayuda a que la atención siga puesta en las cejas y expresiones.',
        action: 'firme'
      },
      {
        title: 'Brillos en los ojos y chispitas de emoción',
        instruction:
          'Levantá los brillos blancos en el iris del guiño y en los ojos sorprendidos, y agregá rayitas cortas de asombro junto a la cabeza derecha.',
        tip: '¡Probalo frente al espejo! Ver cómo se mueven tus propias cejas hace tus dibujos mucho más expresivos.',
        action: 'goma'
      }
    ],
    annotations: [
      {
        step: 1,
        hideFromStep: 4,
        targetX: 202,
        targetY: 118,
        labelX: 248,
        labelY: 96,
        text: 'Guiño: arco sube',
        align: 'start'
      },
      {
        step: 1,
        hideFromStep: 4,
        targetX: 180,
        targetY: 146,
        labelX: 112,
        labelY: 138,
        text: 'Sonrisa abierta',
        align: 'end'
      },
      {
        step: 2,
        targetX: 98,
        targetY: 256,
        labelX: 98,
        labelY: 338,
        text: 'Alegre: ojos ^ ^',
        align: 'middle'
      },
      {
        step: 2,
        targetX: 262,
        targetY: 236,
        labelX: 262,
        labelY: 338,
        text: 'Sorpresa: cejas altas',
        align: 'middle'
      }
    ],
    strokes: [
      // Step 0: 3 matching anime head templates + crosses
      // Hero head (top center: cx=180, cy=96, r=44, chin=166)
      { step: 0, kind: 'guide', d: circlePath(180, 96, 44), hideFromStep: 3 },
      { step: 0, kind: 'guide', d: 'M 180 48 L 180 172 M 134 118 L 226 118', hideFromStep: 3 },
      {
        step: 0,
        kind: 'ink',
        d: 'M 137 110 C 134 76 152 52 180 52 C 208 52 226 76 223 110 C 223 128 220 139 214 146 Q 198 160 180 166 Q 162 160 146 146 C 140 139 137 128 137 110',
        strokeWidth: 2.0
      },
      {
        step: 0,
        kind: 'ink',
        d: 'M 137 116 C 127 115 126 127 131 135 C 134 140 139 140 142 137 M 223 116 C 233 115 234 127 229 135 C 226 140 221 140 218 137 M 168 162 L 166 184 M 192 162 L 194 184',
        strokeWidth: 1.8
      },

      // Bottom-left head (cx=98, cy=240, r=38, chin=300)
      { step: 0, kind: 'guide', d: circlePath(98, 240, 38), hideFromStep: 3 },
      { step: 0, kind: 'guide', d: 'M 98 198 L 98 304 M 58 258 L 138 258', hideFromStep: 3 },
      {
        step: 0,
        kind: 'ink',
        d: 'M 61 252 C 58 222 74 202 98 202 C 122 202 138 222 135 252 C 135 268 132 277 127 283 Q 114 295 98 300 Q 82 295 69 283 C 64 277 61 268 61 252',
        strokeWidth: 1.9
      },
      {
        step: 0,
        kind: 'ink',
        d: 'M 61 258 C 53 257 52 267 56 274 C 58 278 63 278 65 275 M 135 258 C 143 257 144 267 140 274 C 138 278 133 278 131 275 M 88 296 L 86 314 M 108 296 L 110 314',
        strokeWidth: 1.7
      },

      // Bottom-right head (cx=262, cy=240, r=38, chin=300)
      { step: 0, kind: 'guide', d: circlePath(262, 240, 38), hideFromStep: 3 },
      { step: 0, kind: 'guide', d: 'M 262 198 L 262 304 M 222 258 L 302 258', hideFromStep: 3 },
      {
        step: 0,
        kind: 'ink',
        d: 'M 225 252 C 222 222 238 202 262 202 C 286 202 302 222 299 252 C 299 268 296 277 291 283 Q 278 295 262 300 Q 246 295 233 283 C 228 277 225 268 225 252',
        strokeWidth: 1.9
      },
      {
        step: 0,
        kind: 'ink',
        d: 'M 225 258 C 217 257 216 267 220 274 C 222 278 227 278 229 275 M 299 258 C 307 257 308 267 304 274 C 302 278 297 278 295 275 M 252 296 L 250 314 M 272 296 L 274 314',
        strokeWidth: 1.7
      },

      // Step 1: Top hero — Joyful WINK expression
      // Left eye open & lively
      {
        step: 1,
        kind: 'ink',
        d: 'M 148 117 Q 158 108 169 116 M 151 127 Q 159 129 167 126',
        strokeWidth: 2.2
      },
      {
        step: 1,
        kind: 'ink',
        d: ellipsePath(159, 120, 6.2, 7.2),
        strokeWidth: 1.6
      },
      {
        step: 1,
        kind: 'ink',
        d: circlePath(159, 121, 2.7),
        fill: '#0f172a',
        strokeWidth: 0.8
      },
      // Right eye winking warmly upward
      {
        step: 1,
        kind: 'ink',
        d: 'M 191 120 Q 202 111 212 121',
        strokeWidth: 2.5
      },
      {
        step: 1,
        kind: 'detail',
        d: 'M 209 118 L 214 115 M 149 102 Q 159 97 169 102 M 192 104 Q 202 99 212 105',
        strokeWidth: 1.5
      },
      // Cute nose & happy open smile
      {
        step: 1,
        kind: 'ink',
        d: 'M 180 131 Q 178 133 180 135 M 166 142 Q 180 144 194 142 C 193 152 187 156 180 156 C 173 156 167 152 166 142 Z',
        strokeWidth: 1.9
      },

      // Step 2: Bottom-left (Happy ^ ^) & Bottom-right (Surprised O)
      // Happy ^ ^
      {
        step: 2,
        kind: 'ink',
        d: 'M 71 260 Q 79 250 88 260 M 108 260 Q 117 250 125 260',
        strokeWidth: 2.4
      },
      {
        step: 2,
        kind: 'detail',
        d: 'M 72 245 Q 80 241 88 245 M 108 245 Q 116 241 124 245 M 98 270 Q 96 272 98 274',
        strokeWidth: 1.4
      },
      {
        step: 2,
        kind: 'ink',
        d: 'M 86 280 Q 98 282 110 280 C 109 289 104 292 98 292 C 92 292 87 289 86 280 Z',
        strokeWidth: 1.85
      },
      // Surprised: high brows, wide round eyes, small pupils, "O" mouth
      {
        step: 2,
        kind: 'ink',
        d: 'M 235 239 Q 243 233 252 238 M 272 238 Q 281 233 289 239',
        strokeWidth: 1.8
      },
      {
        step: 2,
        kind: 'ink',
        d: ellipsePath(244, 259, 8.5, 10) + ' ' + ellipsePath(280, 259, 8.5, 10),
        strokeWidth: 1.9
      },
      {
        step: 2,
        kind: 'ink',
        d: circlePath(244, 260, 3.2) + ' ' + circlePath(280, 260, 3.2),
        fill: '#0f172a',
        strokeWidth: 0.8
      },
      {
        step: 2,
        kind: 'detail',
        d: 'M 262 271 Q 260 273 262 275',
        strokeWidth: 1.35
      },
      {
        step: 2,
        kind: 'ink',
        d: ellipsePath(262, 285, 5.5, 7.2),
        strokeWidth: 1.9
      },

      // Step 3: Light anime bangs, skin shading, mouth fills & warm blush
      {
        step: 3,
        kind: 'shade',
        d: 'M 137 110 C 134 76 152 52 180 52 C 208 52 226 76 223 110 C 223 128 220 139 214 146 Q 198 160 180 166 Q 162 160 146 146 C 140 139 137 128 137 110 Z',
        fill: 'url(#g-skin-soft)',
        opacity: 0.4
      },
      {
        step: 3,
        kind: 'shade',
        d: 'M 61 252 C 58 222 74 202 98 202 C 122 202 138 222 135 252 C 135 268 132 277 127 283 Q 114 295 98 300 Q 82 295 69 283 C 64 277 61 268 61 252 Z',
        fill: 'url(#g-skin-soft)',
        opacity: 0.4
      },
      {
        step: 3,
        kind: 'shade',
        d: 'M 225 252 C 222 222 238 202 262 202 C 286 202 302 222 299 252 C 299 268 296 277 291 283 Q 278 295 262 300 Q 246 295 233 283 C 228 277 225 268 225 252 Z',
        fill: 'url(#g-skin-soft)',
        opacity: 0.4
      },
      // Iris & open-mouth shading
      { step: 3, kind: 'shade', d: ellipsePath(159, 120, 6, 7), fill: 'url(#g-iris)', opacity: 0.65 },
      {
        step: 3,
        kind: 'shade',
        d: 'M 167 143 Q 180 145 193 143 C 192 152 187 155 180 155 C 173 155 168 152 167 143 Z',
        fill: '#fda4af',
        opacity: 0.65
      },
      {
        step: 3,
        kind: 'shade',
        d: 'M 87 281 Q 98 283 109 281 C 108 288 104 291 98 291 C 92 291 88 288 87 281 Z',
        fill: '#fda4af',
        opacity: 0.65
      },
      { step: 3, kind: 'shade', d: ellipsePath(262, 285, 5, 6.8), fill: '#475569', opacity: 0.58 },
      // Soft cheek blushes on joyful heads
      {
        step: 3,
        kind: 'shade',
        d: ellipsePath(151, 134, 7.5, 4) + ' ' + ellipsePath(209, 134, 7.5, 4) + ' ' + ellipsePath(74, 272, 7, 3.6) + ' ' + ellipsePath(122, 272, 7, 3.6),
        fill: '#fda4af',
        opacity: 0.38,
        soft: true
      },
      // Simple anime hair bangs framing foreheads (subtle, clean)
      {
        step: 3,
        kind: 'detail',
        d: 'M 140 94 Q 152 78 164 96 Q 178 72 192 96 Q 204 78 220 94 M 64 238 Q 76 222 88 238 Q 98 218 110 238 Q 122 224 132 238 M 228 236 Q 240 220 252 234 Q 262 216 274 234 Q 286 220 296 236',
        strokeWidth: 1.5,
        opacity: 0.72
      },

      // Step 4: Crisp eye catchlights & lively surprise marks
      {
        step: 4,
        kind: 'highlight',
        d: circlePath(156, 117, 2.3) + ' ' + circlePath(242, 256, 2.0) + ' ' + circlePath(278, 256, 2.0),
        fill: '#ffffff',
        opacity: 0.96
      },
      {
        step: 4,
        kind: 'detail',
        d: 'M 306 218 L 316 210 M 310 228 L 322 226 M 308 238 L 318 242',
        strokeWidth: 1.6,
        opacity: 0.78
      }
    ]
  },
  {
    id: 'n2-expresiones-actitud',
    levelId: 'nivel-2',
    order: 8,
    title: 'Expresiones: Seguridad, Timidez y Calma',
    subtitle: 'Cejas inclinadas, líneas de rubor sutiles, párpados relajados y sombreado limpio',
    emoji: '😌',
    category: 'expresiones',
    difficulty: 'Intermedio',
    durationMinutes: 14,
    materials: ['Lápiz HB y 2B', 'Goma blanca o moldeable', 'Hoja de dibujo'],
    viewBox: '0 0 360 360',
    steps: [
      {
        title: 'Tres cabezas base listas para el carácter',
        instruction:
          'Armá nuevamente las tres cabezas anime con su cruz +: arriba vamos a dibujar seguridad, abajo a la izquierda timidez y abajo a la derecha calma serena.',
        tip: 'Mantené el mentón y las orejas suaves y parejos en las tres para entrenar tu consistencia de personaje.',
        action: 'suave'
      },
      {
        title: 'Arriba: mirada segura y sonrisa de costado',
        instruction:
          'En la cabeza superior incliná una ceja firme hacia el entrecejo y levantá apenas la otra. Hacé párpados superiores rectos y seguros, y trazá una sonrisa asimétrica apenas elevada de un lado.',
        tip: 'Bajar el párpado superior sobre el iris crea al instante esa mirada decidida y confiada de protagonista.',
        action: 'normal'
      },
      {
        title: 'Abajo: timidez con rubor (///) y calma serena',
        instruction:
          'A la izquierda incliná las cejas hacia arriba en el centro, hacé los ojos mirando de costadito y dibujá rayitas diagonales de rubor (///) con una boquita pequeña. A la derecha bajá los párpados cerrados con curva suave y una sonrisa tranquila.',
        tip: 'Fijate en la dirección de las cejas: bajan al centro para seguridad y suben al centro para timidez.',
        action: 'normal'
      },
      {
        title: 'Sombras limpias y carácter en la mirada',
        instruction:
          'Agregá una sombra suave en la parte alta de los ojos seguros para dar intensidad, pintá el rubor rosado debajo de las rayitas de la cabeza tímida y sombreá delicadamente los cuellos.',
        tip: 'Un sombreado ordenado bajo el mentón y sobre el iris da acabado de manga profesional sin ensuciar la hoja.',
        action: 'firme'
      },
      {
        title: 'Toques de brillo en los ojos',
        instruction:
          'Levantá con la goma los destellos precisos en las pupilas de seguridad y timidez, y dejá el rostro en calma bien limpio y luminoso.',
        tip: '¡Ya tenés 6 expresiones distintas listas para usar en cualquier cuerpo entero o retrato que dibujes!',
        action: 'goma'
      }
    ],
    annotations: [
      {
        step: 1,
        hideFromStep: 4,
        targetX: 204,
        targetY: 102,
        labelX: 248,
        labelY: 94,
        text: 'Ceja en ángulo',
        align: 'start'
      },
      {
        step: 1,
        hideFromStep: 4,
        targetX: 192,
        targetY: 144,
        labelX: 112,
        labelY: 142,
        text: 'Sonrisa de lado',
        align: 'end'
      },
      {
        step: 2,
        targetX: 74,
        targetY: 274,
        labelX: 98,
        labelY: 338,
        text: 'Timidez: rubor ///',
        align: 'middle'
      },
      {
        step: 2,
        targetX: 262,
        targetY: 262,
        labelX: 262,
        labelY: 338,
        text: 'Calma: párpado suave',
        align: 'middle'
      }
    ],
    strokes: [
      // Step 0: 3 anime head templates + crosses
      // Top hero head (cx=180, cy=96, r=44, chin=166)
      { step: 0, kind: 'guide', d: circlePath(180, 96, 44), hideFromStep: 3 },
      { step: 0, kind: 'guide', d: 'M 180 48 L 180 172 M 134 118 L 226 118', hideFromStep: 3 },
      {
        step: 0,
        kind: 'ink',
        d: 'M 137 110 C 134 76 152 52 180 52 C 208 52 226 76 223 110 C 223 128 220 139 214 146 Q 198 160 180 166 Q 162 160 146 146 C 140 139 137 128 137 110',
        strokeWidth: 2.0
      },
      {
        step: 0,
        kind: 'ink',
        d: 'M 137 116 C 127 115 126 127 131 135 C 134 140 139 140 142 137 M 223 116 C 233 115 234 127 229 135 C 226 140 221 140 218 137 M 168 162 L 166 184 M 192 162 L 194 184',
        strokeWidth: 1.8
      },

      // Bottom-left head (cx=98, cy=240, r=38, chin=300)
      { step: 0, kind: 'guide', d: circlePath(98, 240, 38), hideFromStep: 3 },
      { step: 0, kind: 'guide', d: 'M 98 198 L 98 304 M 58 258 L 138 258', hideFromStep: 3 },
      {
        step: 0,
        kind: 'ink',
        d: 'M 61 252 C 58 222 74 202 98 202 C 122 202 138 222 135 252 C 135 268 132 277 127 283 Q 114 295 98 300 Q 82 295 69 283 C 64 277 61 268 61 252',
        strokeWidth: 1.9
      },
      {
        step: 0,
        kind: 'ink',
        d: 'M 61 258 C 53 257 52 267 56 274 C 58 278 63 278 65 275 M 135 258 C 143 257 144 267 140 274 C 138 278 133 278 131 275 M 88 296 L 86 314 M 108 296 L 110 314',
        strokeWidth: 1.7
      },

      // Bottom-right head (cx=262, cy=240, r=38, chin=300)
      { step: 0, kind: 'guide', d: circlePath(262, 240, 38), hideFromStep: 3 },
      { step: 0, kind: 'guide', d: 'M 262 198 L 262 304 M 222 258 L 302 258', hideFromStep: 3 },
      {
        step: 0,
        kind: 'ink',
        d: 'M 225 252 C 222 222 238 202 262 202 C 286 202 302 222 299 252 C 299 268 296 277 291 283 Q 278 295 262 300 Q 246 295 233 283 C 228 277 225 268 225 252',
        strokeWidth: 1.9
      },
      {
        step: 0,
        kind: 'ink',
        d: 'M 225 258 C 217 257 216 267 220 274 C 222 278 227 278 229 275 M 299 258 C 307 257 308 267 304 274 C 302 278 297 278 295 275 M 252 296 L 250 314 M 272 296 L 274 314',
        strokeWidth: 1.7
      },

      // Step 1: Top hero — Confident attitude (angled brows, sharp half-lids, cool smirk)
      {
        step: 1,
        kind: 'ink',
        d: 'M 147 104 Q 159 103 171 108 M 190 107 Q 202 99 214 103',
        strokeWidth: 2.1
      },
      {
        step: 1,
        kind: 'ink',
        d: 'M 147 116 L 171 118 M 151 126 Q 160 128 168 125 M 213 116 L 189 118 M 209 126 Q 200 128 192 125',
        strokeWidth: 2.2
      },
      {
        step: 1,
        kind: 'ink',
        d: ellipsePath(160, 121, 5.8, 5.5) + ' ' + ellipsePath(200, 121, 5.8, 5.5),
        strokeWidth: 1.5
      },
      {
        step: 1,
        kind: 'ink',
        d: circlePath(160, 121, 2.4) + ' ' + circlePath(200, 121, 2.4),
        fill: '#0f172a',
        strokeWidth: 0.8
      },
      {
        step: 1,
        kind: 'ink',
        d: 'M 180 132 Q 178 134 180 136 M 169 145 Q 183 148 195 140',
        strokeWidth: 2.0
      },

      // Step 2: Bottom-left (Shy with /// blush & sideways glance) & Bottom-right (Calm serene)
      // Shy head (cx=98)
      {
        step: 2,
        kind: 'ink',
        d: 'M 71 247 Q 79 245 87 241 M 109 241 Q 117 245 125 247',
        strokeWidth: 1.7
      },
      {
        step: 2,
        kind: 'ink',
        d: 'M 70 258 Q 79 251 89 257 M 73 267 Q 80 269 87 266 M 107 257 Q 117 251 126 258 M 109 266 Q 116 269 123 267',
        strokeWidth: 2.0
      },
      // Sideways glancing irises
      {
        step: 2,
        kind: 'ink',
        d: ellipsePath(82, 261, 5.2, 6.0) + ' ' + ellipsePath(119, 261, 5.2, 6.0),
        strokeWidth: 1.4
      },
      {
        step: 2,
        kind: 'ink',
        d: circlePath(83, 261, 2.2) + ' ' + circlePath(120, 261, 2.2),
        fill: '#0f172a',
        strokeWidth: 0.8
      },
      // Tiny hesitant mouth + anime /// blush lines
      {
        step: 2,
        kind: 'ink',
        d: 'M 98 272 Q 96 274 98 275 M 92 284 Q 98 281 104 284',
        strokeWidth: 1.8
      },
      {
        step: 2,
        kind: 'detail',
        d: 'M 70 272 L 66 278 M 75 272 L 71 278 M 80 272 L 76 278 M 116 272 L 112 278 M 121 272 L 117 278 M 126 272 L 122 278',
        strokeWidth: 1.25,
        stroke: '#e11d48',
        opacity: 0.72
      },

      // Calm head (cx=262): softly curved brows, serene downward-curved closed lids, gentle tiny smile
      {
        step: 2,
        kind: 'detail',
        d: 'M 236 244 Q 244 240 252 244 M 272 244 Q 280 240 288 244',
        strokeWidth: 1.45
      },
      {
        step: 2,
        kind: 'ink',
        d: 'M 234 259 Q 244 266 253 259 M 271 259 Q 280 266 290 259',
        strokeWidth: 2.2
      },
      {
        step: 2,
        kind: 'detail',
        d: 'M 236 254 Q 244 251 251 254 M 273 254 Q 280 251 288 254 M 262 271 Q 260 273 262 275',
        strokeWidth: 1.25,
        opacity: 0.72
      },
      {
        step: 2,
        kind: 'ink',
        d: 'M 253 283 Q 262 288 271 283',
        strokeWidth: 1.85
      },

      // Step 3: Clean shading, iris tones, shy blush glow & light bangs
      {
        step: 3,
        kind: 'shade',
        d: 'M 137 110 C 134 76 152 52 180 52 C 208 52 226 76 223 110 C 223 128 220 139 214 146 Q 198 160 180 166 Q 162 160 146 146 C 140 139 137 128 137 110 Z',
        fill: 'url(#g-skin-soft)',
        opacity: 0.4
      },
      {
        step: 3,
        kind: 'shade',
        d: 'M 61 252 C 58 222 74 202 98 202 C 122 202 138 222 135 252 C 135 268 132 277 127 283 Q 114 295 98 300 Q 82 295 69 283 C 64 277 61 268 61 252 Z',
        fill: 'url(#g-skin-soft)',
        opacity: 0.4
      },
      {
        step: 3,
        kind: 'shade',
        d: 'M 225 252 C 222 222 238 202 262 202 C 286 202 302 222 299 252 C 299 268 296 277 291 283 Q 278 295 262 300 Q 246 295 233 283 C 228 277 225 268 225 252 Z',
        fill: 'url(#g-skin-soft)',
        opacity: 0.4
      },
      // Iris gradients
      {
        step: 3,
        kind: 'shade',
        d: ellipsePath(160, 121, 5.5, 5.2) + ' ' + ellipsePath(200, 121, 5.5, 5.2) + ' ' + ellipsePath(82, 261, 5, 5.8) + ' ' + ellipsePath(119, 261, 5, 5.8),
        fill: 'url(#g-iris)',
        opacity: 0.65
      },
      // Cool brow-bridge & neck shadows
      {
        step: 3,
        kind: 'shade',
        d: 'M 148 116 L 171 118 L 169 122 L 149 121 Z M 212 116 L 189 118 L 191 122 L 211 121 Z',
        fill: 'url(#g-tb-soft)',
        opacity: 0.48
      },
      {
        step: 3,
        kind: 'shade',
        d: 'M 168 162 Q 180 169 192 162 L 193 175 Q 180 181 167 175 Z',
        fill: 'url(#g-tb-soft)',
        opacity: 0.5,
        soft: true
      },
      // Soft shy cheek blush
      {
        step: 3,
        kind: 'shade',
        d: ellipsePath(74, 274, 9, 4.5) + ' ' + ellipsePath(121, 274, 9, 4.5),
        fill: '#fda4af',
        opacity: 0.42,
        soft: true
      },
      // Light anime bangs
      {
        step: 3,
        kind: 'detail',
        d: 'M 140 94 Q 154 76 168 95 Q 182 74 196 95 Q 208 78 220 94 M 64 238 Q 76 222 88 237 Q 98 218 110 237 Q 122 224 132 238 M 228 238 Q 240 222 252 237 Q 262 218 274 237 Q 286 224 296 238',
        strokeWidth: 1.5,
        opacity: 0.72
      },

      // Step 4: Crisp highlights in irises
      {
        step: 4,
        kind: 'highlight',
        d: circlePath(158, 119, 1.9) + ' ' + circlePath(198, 119, 1.9) + ' ' + circlePath(80, 258, 2.0) + ' ' + circlePath(117, 258, 2.0),
        fill: '#ffffff',
        opacity: 0.96
      }
    ]
  }
];
