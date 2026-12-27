import type { DrawingLesson } from '../types';
import { circlePath, ellipsePath } from './svgHelpers';

export const LEVEL_5_LESSONS: DrawingLesson[] = [
  {
    id: 'n5-mano-abierta-proporcion',
    levelId: 'nivel-5',
    order: 17,
    title: 'Mano Abierta (Regla: Tamaño de la Cara)',
    subtitle: 'Palma en pentágono, triángulo del pulgar y 4 dedos en abanico comparados con la cara',
    emoji: '✋',
    category: 'manos',
    difficulty: 'Intermedio',
    durationMinutes: 14,
    materials: ['Lápiz HB y 2B', 'Goma blanca o moldeable', 'Hoja de dibujo'],
    viewBox: '0 0 360 360',
    steps: [
      {
        title: 'Referencia de la cara, muñeca y palma en pentágono',
        instruction:
          'A la izquierda bocetá suavemente el tamaño de una cara anime (del nacimiento del pelo al mentón) y sacá dos líneas horizontales de medida. A la derecha dibujá la bolita de la muñeca y una palma con forma de pentágono suave.',
        tip: '¡Regla de oro del maniquí anime! La mano abierta mide casi exactamente lo mismo que el rostro.',
        action: 'suave'
      },
      {
        title: 'Triángulo del pulgar y abanico de arcos para los dedos',
        instruction:
          'Pegado al costado izquierdo de la palma trazá el triángulo blando de donde nace el pulgar. Arriba dibujá un arco amplio para las puntas de los 4 dedos: el dedo medio toca la línea superior de la frente.',
        tip: 'Los dedos nunca terminan en línea recta: siguen una curva en abanico con el dedo medio como punto más alto.',
        action: 'suave'
      },
      {
        title: 'Contorno estilizado de los 5 dedos anime',
        instruction:
          'Dibujá los 4 dedos afinándolos suavemente hacia las puntas redondeadas y dejando una pequeña curvita en cada unión (membrana). Trazá el pulgar inclinado hacia afuera con su curva blanda en la base.',
        tip: 'En el estilo anime simplificamos los nudillos: usá líneas limpias y suaves con apenas una marca en las articulaciones.',
        action: 'normal'
      },
      {
        title: 'Pliegues sutiles de la palma y sombreado suave',
        instruction:
          'Sumá la curva principal de la palma alrededor de la base del pulgar, una línea suave de pliegue y sombreado delicado en el hueco de la palma y entre los dedos para dar volumen.',
        tip: 'Con solo dos o tres líneas finas dentro de la palma la mano ya se siente viva y tridimensional.',
        action: 'firme'
      },
      {
        title: 'Toques de luz en yemas y almohadilla del pulgar',
        instruction:
          'Levantá con la goma pequeños brillos suaves en la almohadilla del pulgar y en las puntas de los dedos, y repasá el contorno definitivo con seguridad.',
        tip: 'Cuando dudes qué tan grande dibujar una mano en un cuerpo entero, comparala mentalmente con la cara.',
        action: 'goma'
      }
    ],
    annotations: [
      {
        step: 0,
        hideFromStep: 4,
        targetX: 164,
        targetY: 88,
        labelX: 180,
        labelY: 42,
        text: 'Mano abierta = tamaño cara',
        align: 'middle'
      },
      {
        step: 0,
        hideFromStep: 3,
        targetX: 256,
        targetY: 230,
        labelX: 274,
        labelY: 244,
        text: 'Palma en caja',
        align: 'start'
      },
      {
        step: 1,
        hideFromStep: 4,
        targetX: 254,
        targetY: 102,
        labelX: 274,
        labelY: 78,
        text: 'Dedos en arco',
        align: 'start'
      },
      {
        step: 2,
        targetX: 184,
        targetY: 226,
        labelX: 130,
        labelY: 316,
        text: 'Triángulo del pulgar',
        align: 'middle'
      }
    ],
    strokes: [
      // Step 0: Ghost anime face size reference (hairline y=88 to chin y=266) + height brackets + wrist ball & pentagon palm
      {
        step: 0,
        kind: 'guide',
        d: 'M 92 88 L 236 88 M 92 266 L 248 266',
        hideFromStep: 4
      },
      // Subtle ghost anime face silhouette kept gently visible as proportion cue
      {
        step: 0,
        kind: 'detail',
        d: 'M 48 164 C 44 114 64 74 92 74 C 120 74 140 114 136 164 C 136 196 131 218 124 232 Q 109 254 92 266 Q 75 254 60 232 C 53 218 48 196 48 164',
        strokeWidth: 1.35,
        opacity: 0.34
      },
      {
        step: 0,
        kind: 'detail',
        d: 'M 92 126 L 92 216 M 62 174 L 122 174 M 60 88 Q 92 84 124 88',
        strokeWidth: 1.15,
        opacity: 0.28
      },
      // Wrist ball & pentagon palm guide
      { step: 0, kind: 'guide', d: circlePath(232, 272, 15), hideFromStep: 3 },
      {
        step: 0,
        kind: 'guide',
        d: 'M 216 266 L 200 214 L 202 186 L 222 178 L 244 182 L 262 194 L 266 232 L 248 266 Z',
        hideFromStep: 3
      },

      // Step 1: Thumb triangle + knuckle & fingertip fan arcs
      {
        step: 1,
        kind: 'guide',
        d: 'M 214 260 L 178 220 L 200 206 Z',
        hideFromStep: 3
      },
      {
        step: 1,
        kind: 'guide',
        d: 'M 184 108 Q 224 76 286 134 M 190 144 Q 228 126 274 160 M 198 186 Q 230 174 264 194',
        hideFromStep: 3
      },
      // Forearm base & palm contour start
      {
        step: 1,
        kind: 'ink',
        d: 'M 216 324 L 218 268 M 248 324 L 246 268',
        strokeWidth: 2.0
      },

      // Step 2: Clean tapered anime fingers + thumb + outer palm silhouette
      {
        step: 2,
        kind: 'ink',
        d: 'M 218 268 C 204 256 186 240 178 220 C 170 204 162 188 158 178 C 156 171 164 168 170 174 C 178 184 188 198 196 206 C 199 198 200 190 200 184 C 196 156 190 124 188 106 C 188 99 197 98 201 105 C 205 124 210 154 213 180 C 214 150 214 114 215 95 C 216 87 227 87 228 95 C 230 116 231 150 232 180 C 236 152 240 122 242 106 C 244 99 253 101 254 108 C 254 128 251 158 249 186 C 258 166 266 146 271 134 C 274 128 283 131 281 139 C 276 156 268 178 262 198 C 268 224 264 250 246 268',
        strokeWidth: 2.2
      },

      // Step 3: Palm creases, knuckle hints & soft shading
      {
        step: 3,
        kind: 'shade',
        d: 'M 218 268 C 204 256 186 240 178 220 C 170 204 162 188 158 178 C 156 171 164 168 170 174 C 178 184 188 198 196 206 C 199 198 200 190 200 184 C 196 156 190 124 188 106 C 188 99 197 98 201 105 C 205 124 210 154 213 180 C 214 150 214 114 215 95 C 216 87 227 87 228 95 C 230 116 231 150 232 180 C 236 152 240 122 242 106 C 244 99 253 101 254 108 C 254 128 251 158 249 186 C 258 166 266 146 271 134 C 274 128 283 131 281 139 C 276 156 268 178 262 198 C 268 224 264 250 246 268 L 248 324 L 216 324 Z',
        fill: 'url(#g-skin-soft)',
        opacity: 0.44
      },
      {
        step: 3,
        kind: 'shade',
        d: ellipsePath(232, 224, 18, 22),
        fill: 'url(#g-mannequin-tone)',
        opacity: 0.36,
        soft: true
      },
      {
        step: 3,
        kind: 'shade',
        d: 'M 244 194 C 258 206 266 230 256 258 L 246 268 C 248 244 248 214 244 194 Z',
        fill: 'url(#g-lr-soft)',
        opacity: 0.34,
        soft: true
      },
      // Clean palm creases & subtle joint ticks
      {
        step: 3,
        kind: 'detail',
        d: 'M 200 208 Q 222 224 220 256 M 208 204 Q 232 206 254 218 M 192 142 L 201 141 M 217 134 L 227 134 M 242 142 L 251 144 M 263 162 L 271 165',
        strokeWidth: 1.25,
        opacity: 0.72
      },
      {
        step: 3,
        kind: 'ink',
        d: 'M 218 268 C 204 256 186 240 178 220 C 170 204 162 188 158 178 C 156 171 164 168 170 174 C 178 184 188 198 196 206 C 199 198 200 190 200 184 C 196 156 190 124 188 106 C 188 99 197 98 201 105 C 205 124 210 154 213 180 C 214 150 214 114 215 95 C 216 87 227 87 228 95 C 230 116 231 150 232 180 C 236 152 240 122 242 106 C 244 99 253 101 254 108 C 254 128 251 158 249 186 C 258 166 266 146 271 134 C 274 128 283 131 281 139 C 276 156 268 178 262 198 C 268 224 264 250 246 268',
        strokeWidth: 2.3
      },

      // Step 4: Crisp highlights on thumb pad & fingertips
      {
        step: 4,
        kind: 'highlight',
        d: ellipsePath(202, 234, 8, 12),
        fill: '#ffffff',
        opacity: 0.48,
        soft: true
      },
      {
        step: 4,
        kind: 'highlight',
        d: circlePath(194, 106, 2.2) + ' ' + circlePath(221, 95, 2.4) + ' ' + circlePath(247, 108, 2.2) + ' ' + circlePath(275, 138, 2.0),
        fill: '#ffffff',
        opacity: 0.82
      }
    ]
  },
  {
    id: 'n5-mano-en-cadera',
    levelId: 'nivel-5',
    order: 18,
    title: 'Mano en la Cadera y Mano Relajada',
    subtitle: 'Las dos poses clásicas del maniquí anime: muñeca apoyada en cintura y mano colgando suave',
    emoji: '💃',
    category: 'manos',
    difficulty: 'Intermedio',
    durationMinutes: 14,
    materials: ['Lápiz HB y 2B', 'Goma blanca o moldeable', 'Hoja de dibujo'],
    viewBox: '0 0 360 360',
    steps: [
      {
        title: 'Curva de cadera, antebrazos y bolitas de muñeca',
        instruction:
          'A la izquierda trazá la curva suave de cintura-cadera del maniquí y bajá el antebrazo doblado hasta la bolita de la muñeca. A la derecha bajá el antebrazo relajado junto al muslo y marcá su bolita de muñeca.',
        tip: 'Usar la bolita de la muñeca antes de dibujar la mano evita que el brazo quede quebrado o duro.',
        action: 'suave'
      },
      {
        title: 'Bloques simplificados tipo mitón para ambas manos',
        instruction:
          'En la cadera (izquierda) encajá la mano como una almohadita curva que abraza el borde de la cintura hacia adelante. En la mano relajada (derecha) trazá una forma de gota suave con el pulgar cayendo hacia adentro.',
        tip: 'Pensar la mano primero como un mitón blando te permite acertar la pose antes de preocuparte por cada dedo.',
        action: 'suave'
      },
      {
        title: 'Dedos curvados siguiendo la cadera y caída natural',
        instruction:
          'A la izquierda separá suavemente los dedos apoyados sobre la cadera y dejá asomar apenas el pulgar por detrás. A la derecha dibujá los dedos relajados cayendo escalonados en curva suave hacia adentro.',
        tip: '¡Fijate en la mano relajada! En reposo los dedos nunca quedan tiesos como palitos: siempre se curvan un poquito.',
        action: 'normal'
      },
      {
        title: 'Sombra de contacto y volumen del maniquí',
        instruction:
          'Sombreá suavemente la parte inferior de la mano sobre la cadera (sombra de apoyo) y el interior curvado de los dedos de la mano relajada. Repasá los contornos principales con 2B.',
        tip: 'Esa sombrita fina debajo de la mano apoyada hace que realmente se sienta posada sobre la cintura.',
        action: 'firme'
      },
      {
        title: 'Brillos en el dorso de la mano y la muñeca',
        instruction:
          'Levantá un toque de luz en la curva superior del dorso de ambas manos y en el borde de la cadera para darle acabado limpio de lámina anime.',
        tip: 'Estas dos manos te van a servir en el 90% de tus poses de pie: ¡ya están listas para el cuerpo entero!',
        action: 'goma'
      }
    ],
    annotations: [
      {
        step: 0,
        hideFromStep: 4,
        targetX: 114,
        targetY: 168,
        labelX: 100,
        labelY: 54,
        text: 'Bolita de muñeca',
        align: 'middle'
      },
      {
        step: 2,
        targetX: 86,
        targetY: 204,
        labelX: 98,
        labelY: 332,
        text: 'Envuelve la cadera',
        align: 'middle'
      },
      {
        step: 0,
        hideFromStep: 4,
        targetX: 256,
        targetY: 148,
        labelX: 260,
        labelY: 54,
        text: 'Mano relajada',
        align: 'middle'
      },
      {
        step: 2,
        targetX: 258,
        targetY: 274,
        labelX: 262,
        labelY: 332,
        text: 'Dedos en curva suave',
        align: 'middle'
      }
    ],
    strokes: [
      // Step 0: Divider + left waist/hip mannequin + wrist ball; right forearm/thigh + wrist ball
      { step: 0, kind: 'guide', d: 'M 180 76 L 180 302', hideFromStep: 4 },
      // Left: Mannequin torso-to-hip curve (like image.png)
      {
        step: 0,
        kind: 'ink',
        d: 'M 48 86 C 52 124 54 152 50 182 C 42 222 44 266 52 300 M 102 86 C 98 118 94 142 96 160 C 110 182 122 214 120 256 C 118 274 114 288 110 300',
        strokeWidth: 1.9
      },
      {
        step: 0,
        kind: 'detail',
        d: 'M 52 178 Q 76 190 96 174 M 50 236 Q 82 260 116 232',
        strokeWidth: 1.2,
        opacity: 0.45
      },
      // Left bent forearm + wrist ball joint
      { step: 0, kind: 'guide', d: circlePath(114, 168, 12), hideFromStep: 3 },
      {
        step: 0,
        kind: 'ink',
        d: 'M 150 106 L 110 156 M 162 124 L 125 174',
        strokeWidth: 2.0
      },
      // Right: Hanging forearm + subtle thigh side guide + wrist ball
      {
        step: 0,
        kind: 'detail',
        d: 'M 206 146 C 202 198 204 252 214 298',
        strokeWidth: 1.4,
        opacity: 0.36
      },
      { step: 0, kind: 'guide', d: circlePath(256, 148, 12), hideFromStep: 3 },
      {
        step: 0,
        kind: 'ink',
        d: 'M 248 82 L 245 146 M 272 82 L 267 148',
        strokeWidth: 2.0
      },

      // Step 1: Mitten-block construction guides for both hands
      {
        step: 1,
        kind: 'guide',
        d: 'M 106 160 Q 78 172 76 202 Q 86 226 114 222 Q 128 208 125 176 Z',
        hideFromStep: 3
      },
      {
        step: 1,
        kind: 'guide',
        d: 'M 245 150 C 232 184 228 216 238 246 C 246 274 264 282 276 260 C 286 226 282 184 267 150 Z',
        hideFromStep: 3
      },

      // Step 2: Clean anime hand-on-hip & relaxed hanging hand contours
      // Left hand wrapping the hip (matches image.png!)
      {
        step: 2,
        kind: 'ink',
        d: 'M 110 156 C 98 162 84 174 79 194 C 76 206 81 218 92 222 C 102 226 114 222 121 212 C 127 202 128 188 125 174',
        strokeWidth: 2.25
      },
      // Subtle thumb tucking behind waist + curved fingers wrapping onto hip
      {
        step: 2,
        kind: 'ink',
        d: 'M 104 159 Q 94 152 86 159 Q 84 166 90 169',
        strokeWidth: 1.85
      },
      {
        step: 2,
        kind: 'detail',
        d: 'M 84 198 Q 92 208 106 212 M 92 206 Q 100 215 113 216 M 102 211 Q 108 218 117 218',
        strokeWidth: 1.35
      },
      // Right relaxed hanging hand (thumb inside toward thigh, gracefully curled fingers)
      {
        step: 2,
        kind: 'ink',
        d: 'M 245 146 C 237 166 230 188 230 208 C 230 222 234 234 240 236 C 246 238 249 230 248 218 C 247 208 249 198 253 190',
        strokeWidth: 2.15
      },
      {
        step: 2,
        kind: 'ink',
        d: 'M 267 148 C 279 178 286 214 278 248 C 274 264 266 276 256 278 C 248 279 243 272 246 260 C 248 250 250 238 250 228',
        strokeWidth: 2.2
      },
      // Staggered curved relaxed fingers behind index
      {
        step: 2,
        kind: 'ink',
        d: 'M 248 268 C 242 264 239 252 243 238 M 257 278 C 264 276 269 264 270 248 M 265 270 C 272 264 276 252 276 238',
        strokeWidth: 1.8
      },

      // Step 3: Shading planes + contact shadows
      // Left hip mannequin tone + hand skin tone + cast shadow on hip
      {
        step: 3,
        kind: 'shade',
        d: 'M 48 86 L 102 86 C 98 118 94 142 96 160 C 110 182 122 214 120 256 L 110 300 L 52 300 C 44 266 42 222 50 182 C 54 152 52 124 48 86 Z',
        fill: 'url(#g-mannequin-tone)',
        opacity: 0.34
      },
      {
        step: 3,
        kind: 'shade',
        d: 'M 150 106 L 162 124 L 125 174 C 128 188 127 202 121 212 C 114 222 102 226 92 222 C 81 218 76 206 79 194 C 84 174 98 162 110 156 Z',
        fill: 'url(#g-skin-soft)',
        opacity: 0.56
      },
      {
        step: 3,
        kind: 'shade',
        d: 'M 80 210 Q 98 228 118 214 L 116 226 Q 94 236 78 220 Z',
        fill: 'url(#g-tb-soft)',
        opacity: 0.52,
        soft: true
      },
      // Right relaxed hand fill + inner curled-finger shadow
      {
        step: 3,
        kind: 'shade',
        d: 'M 248 82 L 272 82 L 267 148 C 279 178 286 214 278 248 C 274 264 266 276 256 278 C 248 279 243 272 246 260 C 242 254 240 246 242 236 C 234 234 230 222 230 208 C 230 188 237 166 245 146 Z',
        fill: 'url(#g-skin-soft)',
        opacity: 0.5
      },
      {
        step: 3,
        kind: 'shade',
        d: 'M 246 226 C 254 228 264 238 264 256 C 262 270 254 276 247 272 C 244 264 245 244 246 226 Z',
        fill: 'url(#g-lr-soft)',
        opacity: 0.42,
        soft: true
      },

      // Step 4: Clean highlights on back of hands & wrist curve
      {
        step: 4,
        kind: 'highlight',
        d: 'M 110 168 Q 96 176 90 192',
        strokeWidth: 2.8,
        opacity: 0.78,
        soft: true
      },
      {
        step: 4,
        kind: 'highlight',
        d: 'M 270 176 Q 277 204 272 232',
        strokeWidth: 2.8,
        opacity: 0.78,
        soft: true
      }
    ]
  },
  {
    id: 'n5-manos-expresivas',
    levelId: 'nivel-5',
    order: 19,
    title: 'Manos Expresivas: Paz, Puño y Señalando',
    subtitle: 'Arcos de nudillos y cilindros de dedos para tres gestos dinámicos de personajes anime',
    emoji: '✌️',
    category: 'manos',
    difficulty: 'Avanzado',
    durationMinutes: 16,
    materials: ['Lápiz HB y 2B', 'Goma blanca o moldeable', 'Hoja de dibujo'],
    viewBox: '0 0 360 360',
    steps: [
      {
        title: 'Bloques de palma, bolitas de muñeca y ejes de gestos',
        instruction:
          'Distribuí 3 manos en la hoja: arriba a la izquierda la palma compacta con los ejes en V (paz), arriba a la derecha un bloque firme con arco de nudillos (puño) y abajo una palma de perfil con línea larga hacia la derecha (señalando).',
        tip: 'Siempre bloqueá primero la palma y la dirección del gesto antes de dibujar ningún dedo.',
        action: 'suave'
      },
      {
        title: 'Dedos extendidos y cilindros plegados',
        instruction:
          'En la paz extendé índice y medio bien abiertos y doblá anular y meñique en ovalitos. En el puño apilá 4 bloques cortitos para los dedos doblados. Abajo construí el índice señalando como 3 cilindros encadenados.',
        tip: 'Dividir un dedo extendido en tres pequeños cilindros te ayuda a darle grosor parejo y articulaciones naturales.',
        action: 'normal'
      },
      {
        title: 'El pulgar que cierra y completa cada gesto',
        instruction:
          'Cruzá el pulgar por encima de los dedos doblados en el signo de paz y trabalo firme al frente del puño cerrado. En la mano que señala, apoyá el pulgar suave arriba mientras los otros 3 dedos caen en escalera abajo.',
        tip: '¡El pulgar es el héroe oculto de las manos! Trabar bien el pulgar da fuerza al puño y soltura a la paz.',
        action: 'normal'
      },
      {
        title: 'Volumen, sombras entre dedos y repaso 2B',
        instruction:
          'Sombreá los pliegues debajo del pulgar, el interior de los dedos doblados y la base inferior de la mano señalando. Repasá los contornos exteriores con trazo firme.',
        tip: 'Oscurecer un poquito los dedos que quedan doblados atrás separa al instante los dedos protagonistas.',
        action: 'firme'
      },
      {
        title: 'Toques de luz en nudillos y yemas',
        instruction:
          'Levantá pequeños brillos con la goma sobre los nudillos del puño, las puntas de la V de paz y el borde superior del dedo que señala.',
        tip: '¡Espectacular, Oli! Con estos 3 gestos tus personajes anime pueden festejar, luchar o señalar aventuras.',
        action: 'goma'
      }
    ],
    annotations: [
      {
        step: 0,
        hideFromStep: 4,
        targetX: 96,
        targetY: 82,
        labelX: 100,
        labelY: 36,
        text: 'Paz: dedos en V',
        align: 'middle'
      },
      {
        step: 1,
        hideFromStep: 4,
        targetX: 262,
        targetY: 94,
        labelX: 262,
        labelY: 36,
        text: 'Puño: arco nudillos',
        align: 'middle'
      },
      {
        step: 2,
        targetX: 264,
        targetY: 142,
        labelX: 288,
        labelY: 204,
        text: 'Pulgar traba',
        align: 'middle'
      },
      {
        step: 2,
        targetX: 224,
        targetY: 242,
        labelX: 214,
        labelY: 336,
        text: 'Señalando: cilindros',
        align: 'middle'
      }
    ],
    strokes: [
      // Step 0: Geometric blocks, wrist balls, V-axes, knuckle arch & pointing axis
      // Peace sign guides (top-left)
      { step: 0, kind: 'guide', d: circlePath(98, 174, 11), hideFromStep: 3 },
      { step: 0, kind: 'guide', d: 'M 76 124 L 126 126 L 124 168 L 78 168 Z M 84 124 L 72 60 M 104 124 L 118 58', hideFromStep: 3 },
      // Fist guides (top-right)
      { step: 0, kind: 'guide', d: circlePath(262, 176, 12), hideFromStep: 3 },
      { step: 0, kind: 'guide', d: 'M 228 102 Q 262 86 296 106 L 292 164 L 232 164 Z', hideFromStep: 3 },
      // Pointing hand guides (bottom)
      { step: 0, kind: 'guide', d: circlePath(122, 268, 12), hideFromStep: 3 },
      { step: 0, kind: 'guide', d: 'M 124 242 L 180 240 L 184 292 L 126 290 Z M 176 244 L 274 238 M 208 236 L 208 254 M 240 235 L 240 251', hideFromStep: 3 },

      // Step 1: Extended fingers & folded finger cylinders
      // Peace: V-fingers + wrist
      {
        step: 1,
        kind: 'ink',
        d: 'M 86 196 L 86 172 C 76 164 74 146 78 128 L 66 68 C 65 59 75 56 80 65 L 94 122 L 111 62 C 114 54 125 57 123 66 L 110 124',
        strokeWidth: 2.1
      },
      {
        step: 1,
        kind: 'ink',
        d: 'M 110 124 C 118 124 123 130 121 142 M 120 132 C 128 134 131 142 128 156 C 126 164 118 170 110 174 L 110 196',
        strokeWidth: 2.0
      },
      // Fist: 4 folded finger blocks + wrist
      {
        step: 1,
        kind: 'ink',
        d: 'M 248 196 L 248 168 C 234 166 228 154 228 138 L 229 104 C 230 94 245 92 246 102 L 246 132 M 246 100 C 248 90 263 90 264 100 L 264 132 M 264 102 C 266 93 280 94 280 104 L 280 138 M 280 108 C 282 100 295 102 295 112 L 293 150 C 292 162 284 168 276 170 L 276 196',
        strokeWidth: 2.1
      },
      // Pointing hand: forearm, palm back & extended index finger
      {
        step: 1,
        kind: 'ink',
        d: 'M 72 256 L 122 252 C 136 244 156 239 174 239 L 266 234 C 276 234 277 246 266 248 L 182 256',
        strokeWidth: 2.15
      },
      {
        step: 1,
        kind: 'ink',
        d: 'M 72 282 L 124 284 C 142 296 168 300 186 294',
        strokeWidth: 2.1
      },

      // Step 2: Locking thumbs & curled lower fingers + joint details
      // Peace thumb locking over folded ring/pinky
      {
        step: 2,
        kind: 'ink',
        d: 'M 77 152 C 80 136 92 132 109 138 C 115 141 113 150 103 150 C 93 150 86 155 83 164 M 110 148 C 116 148 120 156 116 164',
        strokeWidth: 2.1
      },
      // Fist thumb wrapping firmly across front
      {
        step: 2,
        kind: 'ink',
        d: 'M 229 148 C 232 132 248 128 272 132 C 280 134 281 146 270 150 C 254 152 242 154 234 160 M 278 144 Q 286 146 292 142',
        strokeWidth: 2.2
      },
      // Pointing hand thumb resting top + curled middle/ring/pinky stacked below
      {
        step: 2,
        kind: 'ink',
        d: 'M 134 246 C 146 228 164 222 180 226 C 186 228 186 236 176 239',
        strokeWidth: 2.05
      },
      {
        step: 2,
        kind: 'ink',
        d: 'M 182 256 C 198 256 202 268 188 272 L 164 272 M 184 272 C 196 274 196 284 182 286 L 160 284 M 180 286 C 188 288 188 296 174 296',
        strokeWidth: 2.0
      },
      {
        step: 2,
        kind: 'detail',
        d: 'M 75 94 L 84 92 M 106 90 L 115 92 M 208 239 L 208 250 M 240 238 L 240 248',
        strokeWidth: 1.2,
        opacity: 0.72
      },

      // Step 3: Warm skin fills & folded-finger depth shading
      {
        step: 3,
        kind: 'shade',
        d: 'M 86 196 L 86 172 C 76 164 74 146 78 128 L 66 68 C 65 59 75 56 80 65 L 94 122 L 111 62 C 114 54 125 57 123 66 L 110 124 C 122 126 130 136 128 156 C 126 164 118 170 110 174 L 110 196 Z',
        fill: 'url(#g-skin-soft)',
        opacity: 0.45
      },
      {
        step: 3,
        kind: 'shade',
        d: 'M 104 140 L 126 136 C 129 148 125 162 114 168 L 96 162 Z',
        fill: 'url(#g-mannequin-tone)',
        opacity: 0.44,
        soft: true
      },
      {
        step: 3,
        kind: 'shade',
        d: 'M 248 196 L 248 168 C 234 166 228 154 228 138 L 229 104 C 230 92 246 92 264 94 C 280 94 295 102 295 112 L 293 150 C 292 162 284 168 276 170 L 276 196 Z',
        fill: 'url(#g-skin-soft)',
        opacity: 0.45
      },
      {
        step: 3,
        kind: 'shade',
        d: 'M 232 146 L 276 146 L 292 144 C 291 160 282 168 264 168 L 240 166 Z',
        fill: 'url(#g-tb-soft)',
        opacity: 0.44,
        soft: true
      },
      {
        step: 3,
        kind: 'shade',
        d: 'M 72 256 L 122 252 C 136 244 148 224 180 226 L 176 239 L 266 234 C 276 234 277 246 266 248 L 186 256 C 200 264 196 290 174 296 C 154 298 136 292 124 284 L 72 282 Z',
        fill: 'url(#g-skin-soft)',
        opacity: 0.45
      },
      {
        step: 3,
        kind: 'shade',
        d: 'M 156 264 L 194 260 C 196 278 188 294 170 296 L 146 290 Z',
        fill: 'url(#g-mannequin-tone)',
        opacity: 0.42,
        soft: true
      },

      // Step 4: Crisp highlights on fingertips, fist knuckles & pointing index ridge
      {
        step: 4,
        kind: 'highlight',
        d: circlePath(73, 66, 2.2) + ' ' + circlePath(117, 63, 2.2),
        fill: '#ffffff',
        opacity: 0.85
      },
      {
        step: 4,
        kind: 'highlight',
        d: 'M 236 100 L 242 100 M 252 98 L 260 98 M 270 100 L 276 101',
        strokeWidth: 2.3,
        opacity: 0.82
      },
      {
        step: 4,
        kind: 'highlight',
        d: 'M 188 240 L 258 237',
        strokeWidth: 2.2,
        opacity: 0.8
      }
    ]
  },
  {
    id: 'n5-pies-y-calzado-base',
    levelId: 'nivel-5',
    order: 20,
    title: 'Pies Anime en Cuña (Frente, Perfil y Puntillas)',
    subtitle: 'Bolita del tobillo y cuña estilizada pequeña o mediana en vista frontal, perfil y puntillas',
    emoji: '🩰',
    category: 'manos',
    difficulty: 'Avanzado',
    durationMinutes: 14,
    materials: ['Lápiz HB y 2B', 'Goma blanca o moldeable', 'Hoja de dibujo'],
    viewBox: '0 0 360 360',
    steps: [
      {
        title: 'Líneas de piso, pantorrillas y bolitas de tobillo',
        instruction:
          'Marcá dos líneas de apoyo en la hoja y dibujá 3 tobillos con su bolita circular: arriba a la izquierda de frente, arriba a la derecha de perfil y abajo inclinado hacia adelante para las puntillas.',
        tip: 'Igual que en el maniquí anime, la bolita del tobillo une la pierna fina con la cuña del pie sin rigidez.',
        action: 'suave'
      },
      {
        title: 'Cuñas estilizadas pequeñas o medianas',
        instruction:
          'De frente (arriba izquierda) bajá un trapecio suave apenas más redondeado del lado interno. De perfil (arriba derecha) trazá una cuña triangular con talón redondo atrás y empeine en rampa. Abajo arqueá el empeine bien inclinado hasta los dedos apoyados.',
        tip: 'En el anime los pies suelen ser pequeños o medianos y simples: pensalos como cuñas blandas antes de agregar calzado.',
        action: 'normal'
      },
      {
        title: 'Arco de la planta, tobillo y detalle de dedos o base',
        instruction:
          'Levantá un arco sutil en la mitad de la planta del pie de perfil y un arco más marcado en el pie en puntillas. Agregá pequeñas marcas suaves de los dedos o la línea base donde calza una zapatilla.',
        tip: 'Fijate que la planta del pie nunca es una tabla totalmente plana: ese pequeño arco la hace ver natural y ligera.',
        action: 'normal'
      },
      {
        title: 'Sombra en el piso y volumen del empeine',
        instruction:
          'Sombreá suavemente la zona debajo del arco y proyectá una sombra fina sobre el piso en las 3 vistas. Repasá los contornos principales con lápiz 2B.',
        tip: 'La sombra pegada a la suela ancla el personaje al suelo para que no parezca flotando.',
        action: 'firme'
      },
      {
        title: 'Toques de luz en el empeine y punta',
        instruction:
          'Levantá un brillo suave con la goma a lo largo del empeine en las tres vistas para destacar la inclinación de cada plano.',
        tip: '¡Completaste manos y pies! Con esto cerrás toda la construcción de extremidades de tus personajes anime.',
        action: 'goma'
      }
    ],
    annotations: [
      {
        step: 0,
        hideFromStep: 4,
        targetX: 92,
        targetY: 132,
        labelX: 92,
        labelY: 42,
        text: 'Frente: cuña suave',
        align: 'middle'
      },
      {
        step: 0,
        hideFromStep: 4,
        targetX: 226,
        targetY: 132,
        labelX: 256,
        labelY: 42,
        text: 'Bolita de tobillo',
        align: 'middle'
      },
      {
        step: 2,
        targetX: 250,
        targetY: 180,
        labelX: 266,
        labelY: 212,
        text: 'Arco sutil en planta',
        align: 'middle'
      },
      {
        step: 2,
        targetX: 184,
        targetY: 286,
        labelX: 122,
        labelY: 300,
        text: 'Puntillas: empeine',
        align: 'end'
      }
    ],
    strokes: [
      // Step 0: Floor lines, lower shins, ankle circle joints & wedge construction guides
      { step: 0, kind: 'guide', d: 'M 42 186 L 146 186 M 186 186 L 322 186 M 116 320 L 268 320', hideFromStep: 4 },
      { step: 0, kind: 'guide', d: circlePath(92, 132, 14) + ' ' + circlePath(226, 132, 14) + ' ' + circlePath(162, 254, 13), hideFromStep: 3 },
      // Shins (front, side, tiptoe)
      {
        step: 0,
        kind: 'ink',
        d: 'M 78 66 C 79 90 80 112 79 130 M 106 66 C 105 90 104 112 105 130',
        strokeWidth: 2.0
      },
      {
        step: 0,
        kind: 'ink',
        d: 'M 213 66 C 216 92 216 112 213 130 M 239 66 C 237 92 237 112 238 130',
        strokeWidth: 2.0
      },
      {
        step: 0,
        kind: 'ink',
        d: 'M 146 212 C 149 228 151 240 150 254 M 174 212 C 175 228 175 240 174 252',
        strokeWidth: 2.0
      },
      // Geometric wedge guides
      {
        step: 0,
        kind: 'guide',
        d: 'M 78 134 L 64 184 L 120 184 L 106 134 Z M 212 134 L 202 184 L 304 184 L 238 134 Z M 150 254 L 144 276 L 198 318 L 238 318 L 210 296 L 174 252 Z',
        hideFromStep: 3
      },

      // Step 1: Stylized clean anime wedge feet contours (front, side, tiptoe)
      // Top-left: Front wedge foot (matches image.png!)
      {
        step: 1,
        kind: 'ink',
        d: 'M 79 130 C 75 148 67 166 64 178 C 63 183 68 186 76 186 L 110 186 C 118 186 122 182 120 174 C 117 160 110 144 105 130',
        strokeWidth: 2.2
      },
      // Top-right: Side profile wedge foot with heel & subtle sole arch
      {
        step: 1,
        kind: 'ink',
        d: 'M 213 130 C 212 146 204 162 202 174 C 201 182 206 186 216 186 Q 248 177 278 186 L 296 186 C 304 186 306 178 300 172 C 284 162 254 148 238 130',
        strokeWidth: 2.2
      },
      // Bottom: Tiptoe 3/4 dynamic anime foot
      {
        step: 1,
        kind: 'ink',
        d: 'M 150 254 C 145 264 142 272 146 279 C 152 288 174 294 190 312 C 194 317 199 319 208 319 L 232 319 C 240 319 242 313 236 308 C 228 302 216 300 208 292 C 196 278 184 264 174 252',
        strokeWidth: 2.2
      },

      // Step 2: Ankle hints, subtle sole/toe structure & crisp ground anchor lines
      {
        step: 2,
        kind: 'detail',
        d: 'M 78 134 Q 92 140 106 134 M 98 179 L 98 185 M 86 180 L 86 185 M 75 181 L 75 185',
        strokeWidth: 1.25,
        opacity: 0.72
      },
      {
        step: 2,
        kind: 'detail',
        d: 'M 218 142 Q 224 146 230 142 M 286 178 Q 294 176 300 180',
        strokeWidth: 1.25,
        opacity: 0.72
      },
      {
        step: 2,
        kind: 'detail',
        d: 'M 156 260 Q 164 264 170 258 M 204 308 Q 214 312 224 312',
        strokeWidth: 1.25,
        opacity: 0.72
      },
      // Ground reference lines
      {
        step: 2,
        kind: 'detail',
        d: 'M 48 187 L 138 187 M 192 187 L 314 187 M 128 320 L 258 320',
        strokeWidth: 1.3,
        opacity: 0.52
      },

      // Step 3: Warm mannequin/skin tones, arch shadow & floor contact shadows
      {
        step: 3,
        kind: 'shade',
        d: 'M 78 66 L 106 66 L 105 130 C 110 144 117 160 120 174 C 122 182 118 186 110 186 L 76 186 C 68 186 63 183 64 178 C 67 166 75 148 79 130 Z',
        fill: 'url(#g-skin-soft)',
        opacity: 0.44
      },
      {
        step: 3,
        kind: 'shade',
        d: 'M 213 66 L 239 66 L 238 130 C 254 148 284 162 300 172 C 306 178 304 186 296 186 L 278 186 Q 248 177 216 186 C 206 186 201 182 202 174 C 204 162 212 146 213 130 Z',
        fill: 'url(#g-skin-soft)',
        opacity: 0.44
      },
      {
        step: 3,
        kind: 'shade',
        d: 'M 146 212 L 174 212 L 174 252 C 184 264 196 278 208 292 C 216 300 228 302 236 308 C 242 313 240 319 232 319 L 208 319 C 199 319 194 317 190 312 C 174 294 152 288 146 279 C 142 272 145 264 150 254 Z',
        fill: 'url(#g-skin-soft)',
        opacity: 0.44
      },
      // Arch & ankle shading
      {
        step: 3,
        kind: 'shade',
        d: 'M 66 174 L 118 174 C 119 182 116 186 108 186 L 74 186 C 66 186 64 182 66 174 Z',
        fill: 'url(#g-mannequin-tone)',
        opacity: 0.36,
        soft: true
      },
      {
        step: 3,
        kind: 'shade',
        d: 'M 148 274 C 162 278 182 288 198 308 L 194 314 C 176 296 154 290 146 279 Z',
        fill: 'url(#g-tb-soft)',
        opacity: 0.48,
        soft: true
      },
      // Floor cast shadows
      {
        step: 3,
        kind: 'shade',
        d: ellipsePath(92, 188, 32, 4.2) + ' ' + ellipsePath(252, 188, 52, 4.5) + ' ' + ellipsePath(214, 321, 32, 4.2),
        fill: '#475569',
        opacity: 0.32,
        soft: true
      },

      // Step 4: Dorsal highlights on all 3 feet
      {
        step: 4,
        kind: 'highlight',
        d: 'M 90 148 L 88 172 M 244 148 L 284 170 M 176 264 L 204 294',
        strokeWidth: 2.6,
        opacity: 0.8,
        soft: true
      }
    ]
  }
];
