import type { DrawingLesson } from '../types';
import { circlePath, ellipsePath } from './svgHelpers';

export const LEVEL_5_LESSONS: DrawingLesson[] = [
  {
    id: 'n5-mano-relajada',
    levelId: 'nivel-5',
    order: 17,
    title: 'Mano Anime Haciendo Signo de Paz (✌️)',
    subtitle: 'Trapecio de palma, cuña del pulgar, 3 falanges y puño cozy',
    emoji: '✌️',
    category: 'manos',
    difficulty: 'Avanzado',
    durationMinutes: 14,
    materials: ['Lápiz HB y 2B', 'Lápiz 4B para sombras', 'Goma blanca o moldeable', 'Hoja de dibujo'],
    steps: [
      {
        title: 'Trapecio de la palma, cuña del pulgar y 3 nudillos',
        instruction:
          'Con lápiz HB bien suave dibujá la palma como un trapecio amigable (un poquito más ancho arriba), agregá la cuña triangular del pulgar a la izquierda y marcá con circulitos las 3 articulaciones de los dos dedos que forman la V.',
        tip: 'Truco de ilustrador anime: el dedo mayor siempre es un poquito más largo que el índice. ¡Mirate tu propia mano haciendo ✌️!',
        action: 'suave'
      },
      {
        title: 'Dedos en V súper prolijos, dedos doblados y pulgar',
        instruction:
          'Con lápiz 2B trazá el índice y el mayor bien estirados en una V abierta, después dibujá el anular y el meñique doblados como capsulitas suaves contra la palma, y cruzá el pulgar por encima abrazándolos.',
        tip: 'El pulgar tapa un poquito la base del anular: esa superposición hace que la mano se vea natural y en 3D.',
        action: 'normal'
      },
      {
        title: 'Puño de suéter cozy, pliegues y sombra bajo los dedos',
        instruction:
          'Sumá un puño de suéter tejidito saliendo de la muñeca, agregá las marquitas suaves en las articulaciones y con 4B sombreá el hueco debajo de los dedos doblados y el borde del puño.',
        tip: 'La sombrita suave debajo de los dedos doblados y del pulgar es el secreto para que no se vean planos.',
        action: 'firme'
      },
      {
        title: 'Brillos suaves y destellos anime alrededor ✨',
        instruction:
          'Borrá las líneas guía con goma, levantá un brillito limpio sobre el borde izquierdo de los dedos en V y decorá alrededor con destellos de cuatro puntas estilo anime.',
        tip: '¡Esta pose ✌️ sirve para casi todos tus personajes de Anime, Roblox y Heartopia!',
        action: 'goma'
      }
    ],
    strokes: [
      // Step 0: Friendly palm trapezoid + thumb wedge + 3 finger joints + curled finger ovals
      {
        step: 0,
        kind: 'guide',
        d: 'M 156 152 L 236 160 L 224 226 L 168 224 Z M 168 220 L 136 184 L 156 156 Z',
        hideFromStep: 3
      },
      {
        step: 0,
        kind: 'guide',
        d: 'M 168 152 L 142 52 M 196 152 L 216 44',
        hideFromStep: 3
      },
      {
        step: 0,
        kind: 'guide',
        d:
          circlePath(168, 152, 6.5) +
          ' ' +
          circlePath(156, 114, 5.5) +
          ' ' +
          circlePath(148, 82, 4.8) +
          ' ' +
          circlePath(196, 152, 6.5) +
          ' ' +
          circlePath(205, 112, 5.5) +
          ' ' +
          circlePath(212, 76, 4.8),
        hideFromStep: 3
      },
      {
        step: 0,
        kind: 'guide',
        d: ellipsePath(214, 174, 12, 17) + ' ' + ellipsePath(235, 182, 10, 15),
        hideFromStep: 3
      },

      // Step 1: Crisp V-fingers, palm silhouette, curled ring & pinky, overlapping thumb
      {
        step: 1,
        kind: 'ink',
        d: 'M 155 154 Q 146 118 138 84 Q 133 60 136 48 Q 141 41 150 45 Q 157 50 161 76 Q 169 112 181 148'
      },
      {
        step: 1,
        kind: 'ink',
        d: 'M 181 148 Q 192 108 202 68 Q 207 43 216 39 Q 226 41 227 56 Q 224 96 210 156'
      },
      {
        step: 1,
        kind: 'ink',
        d: 'M 155 154 Q 134 172 138 198 Q 144 220 168 228 L 166 238 M 244 176 Q 248 202 230 226 L 226 238'
      },
      {
        step: 1,
        kind: 'ink',
        d: 'M 204 156 Q 215 150 225 158 Q 230 172 224 188 Q 215 196 204 190 Q 198 176 204 156 Z',
        fill: '#fffdf8'
      },
      {
        step: 1,
        kind: 'ink',
        d: 'M 226 164 Q 236 160 245 169 Q 248 184 240 198 Q 231 203 224 194 Q 221 180 226 164 Z',
        fill: '#fffdf8'
      },
      {
        step: 1,
        kind: 'ink',
        d: 'M 142 184 Q 154 164 178 166 Q 200 168 214 176 Q 220 184 210 192 Q 194 196 172 192 Q 156 192 148 202',
        fill: '#fffdf8'
      },

      // Step 2: Cozy sweater cuff, joint creases & soft shading under curled fingers
      {
        step: 2,
        kind: 'ink',
        d: 'M 156 236 Q 196 244 236 234 Q 244 236 248 286 L 144 286 Q 148 238 156 236 Z',
        fill: '#fffdf8'
      },
      {
        step: 2,
        kind: 'detail',
        d: 'M 158 242 Q 196 250 234 240 M 164 245 L 158 284 M 180 247 L 176 284 M 196 248 L 196 284 M 212 247 L 216 284 M 228 244 L 234 284',
        strokeWidth: 1.25,
        opacity: 0.55
      },
      {
        step: 2,
        kind: 'detail',
        d: 'M 142 84 Q 150 82 157 84 M 151 116 Q 159 114 166 116 M 204 78 Q 213 76 221 79 M 196 112 Q 206 110 215 113 M 176 206 Q 198 208 218 200 M 158 198 Q 170 212 178 222',
        strokeWidth: 1.2,
        opacity: 0.52
      },
      {
        step: 2,
        kind: 'shade',
        d: 'M 188 192 Q 214 196 240 198 Q 232 214 206 214 Q 186 212 184 198 Z',
        fill: '#1e293b',
        opacity: 0.36,
        soft: true
      },
      {
        step: 2,
        kind: 'shade',
        d: 'M 206 160 Q 222 162 225 186 Q 214 192 204 186 Z M 227 168 Q 241 170 242 194 Q 232 198 224 190 Z',
        fill: '#475569',
        opacity: 0.24,
        soft: true
      },
      {
        step: 2,
        kind: 'shade',
        d: 'M 164 236 Q 196 244 230 234 L 228 246 Q 196 254 162 246 Z',
        fill: '#1e293b',
        opacity: 0.36,
        soft: true
      },
      {
        step: 2,
        kind: 'shade',
        d: 'M 212 242 L 244 236 L 248 286 L 214 286 Z',
        fill: '#64748b',
        opacity: 0.24,
        soft: true
      },

      // Step 3: Clean highlights + cute floating anime sparkles
      {
        step: 3,
        kind: 'highlight',
        d: 'M 140 56 Q 147 92 158 134 M 211 48 Q 204 86 192 132 M 162 174 Q 182 172 200 178',
        strokeWidth: 3.6,
        opacity: 0.86,
        soft: true
      },
      {
        step: 3,
        kind: 'detail',
        d: 'M 96 68 Q 97 82 110 84 Q 97 86 96 100 Q 95 86 82 84 Q 95 82 96 68 Z M 286 66 Q 287 77 298 78 Q 287 79 286 90 Q 285 79 274 78 Q 285 77 286 66 Z M 292 138 Q 293 145 300 146 Q 293 147 292 154 Q 291 147 284 146 Q 291 145 292 138 Z',
        fill: '#fffdf8',
        strokeWidth: 1.5
      },
      {
        step: 3,
        kind: 'detail',
        d: circlePath(112, 126, 2.5) + ' ' + circlePath(264, 114, 2.2) + ' ' + circlePath(106, 56, 2),
        fill: '#1e293b',
        strokeWidth: 0.5
      }
    ]
  },
  {
    id: 'n5-mano-escorzo',
    levelId: 'nivel-5',
    order: 18,
    title: 'Mano Saludando en 3D (Efecto Escorzo)',
    subtitle: 'Formas superpuestas: mano gigante adelante y manga chiquita atrás',
    emoji: '👋',
    category: 'manos',
    difficulty: 'Maestría',
    durationMinutes: 15,
    materials: ['Lápices HB, 2B y 4B', 'Difumino o algodón', 'Goma moldeable', 'Hoja de dibujo'],
    steps: [
      {
        title: 'La magia del escorzo: círculos que crecen hacia vos',
        instruction:
          'Con HB trazá un círculo chiquito atrás para la manga, uno mediano en la muñeca y un óvalo BIEN GRANDE adelante para la palma abierta, más un arco en abanico donde van a llegar las puntas de los dedos.',
        tip: 'En perspectiva 3D (escorzo), lo que está más cerca de la cámara se dibuja mucho más grande y tapa lo que queda atrás.',
        action: 'suave'
      },
      {
        title: 'Mano abierta saludando por delante de la manga',
        instruction:
          'Con 2B dibujá los 5 dedos bien abiertos y alegres creciendo desde la palma grande, haciendo que la base de la mano TAPE el borde del puño de atrás. ¡Ahí nace la ilusión 3D!',
        tip: 'No tengas miedo de hacer la mano bien protagonista: cuanto más contraste de tamaño con la manga, más salta fuera del papel.',
        action: 'normal'
      },
      {
        title: 'Sombra de profundidad en la manga y centro de la palma',
        instruction:
          'Con 4B oscurecé suavemente la manga que se aleja atrás y marcá una sombra más profunda justo debajo del talón de la palma. Agregá un sombreado suave en el huequito de la palma y las líneas expresivas.',
        tip: 'Más oscuro y suave atrás + contornos nítidos y claros adelante = profundidad instantánea.',
        action: 'firme'
      },
      {
        title: 'Brillos en las yemas, curvas de saludo y estrellitas ✨',
        instruction:
          'Sacá con goma los brillos en las puntas de los dedos más cercanos, dibujá las curitas de movimiento de saludo a los costados y sumá estrellitas mágicas.',
        tip: '¡Dominar el escorzo hace que tus personajes de Anime y Roblox parezcan salidos de una portada!',
        action: 'goma'
      }
    ],
    strokes: [
      // Step 0: Foreshortening depth circles (small back sleeve -> medium wrist -> HUGE front palm) + receding sleeve
      {
        step: 0,
        kind: 'guide',
        d:
          circlePath(106, 236, 26) +
          ' ' +
          circlePath(158, 200, 36) +
          ' ' +
          ellipsePath(210, 158, 54, 48),
        hideFromStep: 3
      },
      {
        step: 0,
        kind: 'guide',
        d: 'M 106 124 Q 186 24 298 92',
        hideFromStep: 3
      },
      {
        step: 0,
        kind: 'ink',
        d: 'M 52 222 Q 86 206 128 196 L 172 244 Q 134 268 88 282'
      },
      {
        step: 0,
        kind: 'ink',
        d: 'M 124 194 Q 112 218 132 244 Q 150 262 176 244 Q 160 220 148 196 Z',
        fill: '#fffdf8'
      },

      // Step 1: BIG foreground open waving hand overlapping the receding sleeve!
      {
        step: 1,
        kind: 'ink',
        d: 'M 158 200 Q 132 178 108 144 Q 100 130 112 121 Q 124 116 142 138 L 164 152 Q 152 110 144 74 Q 142 54 155 52 Q 168 52 174 72 L 188 126 Q 190 82 192 48 Q 194 36 206 36 Q 218 38 220 54 L 218 124 Q 230 86 242 58 Q 248 48 259 53 Q 268 60 262 78 L 242 136 Q 262 108 278 92 Q 289 84 297 93 Q 302 104 288 122 L 264 158 Q 268 192 240 216 Q 206 232 158 200 Z',
        fill: '#fffdf8'
      },
      {
        step: 1,
        kind: 'detail',
        d: 'M 178 164 Q 206 154 242 162 M 168 176 Q 192 184 202 206 M 186 138 Q 212 132 238 144',
        strokeWidth: 1.3,
        opacity: 0.54
      },

      // Step 2: Atmospheric depth shading (darker receding sleeve + overlap shadow + soft palm hollow)
      {
        step: 2,
        kind: 'shade',
        d: 'M 54 222 Q 86 206 126 196 L 168 244 Q 132 268 88 282 Z',
        fill: '#334155',
        opacity: 0.42,
        soft: true
      },
      {
        step: 2,
        kind: 'shade',
        d: 'M 124 196 Q 142 196 164 214 Q 174 226 172 244 Q 152 256 134 242 Q 124 222 124 196 Z',
        fill: '#0f172a',
        opacity: 0.5,
        soft: true
      },
      {
        step: 2,
        kind: 'shade',
        d: ellipsePath(214, 178, 30, 22),
        fill: '#64748b',
        opacity: 0.2,
        soft: true
      },
      {
        step: 2,
        kind: 'shade',
        d: 'M 164 198 Q 204 226 244 210 Q 258 194 260 174 Q 246 200 212 206 Q 182 206 164 198 Z',
        fill: '#334155',
        opacity: 0.26,
        soft: true
      },
      {
        step: 2,
        kind: 'detail',
        d: 'M 78 236 Q 102 228 118 214 M 96 256 Q 118 248 134 236 M 148 92 Q 158 90 166 92 M 196 82 Q 206 80 216 82 M 234 92 Q 244 92 252 96',
        strokeWidth: 1.2,
        opacity: 0.48
      },

      // Step 3: Closest fingertip highlights + cheerful waving arcs + magic stars
      {
        step: 3,
        kind: 'highlight',
        d:
          ellipsePath(156, 64, 5, 8) +
          ' ' +
          ellipsePath(206, 48, 6, 9) +
          ' ' +
          ellipsePath(254, 65, 5, 8) +
          ' ' +
          ellipsePath(116, 132, 6, 7),
        fill: '#ffffff',
        opacity: 0.9,
        soft: true
      },
      {
        step: 3,
        kind: 'detail',
        d: 'M 94 94 Q 84 116 90 138 M 80 100 Q 72 118 76 134 M 304 68 Q 318 86 314 110 M 318 76 Q 328 92 324 108',
        strokeWidth: 1.7,
        opacity: 0.72
      },
      {
        step: 3,
        kind: 'detail',
        d: 'M 118 54 Q 119 64 129 65 Q 119 66 118 76 Q 117 66 107 65 Q 117 64 118 54 Z M 316 142 Q 317 151 326 152 Q 317 153 316 162 Q 315 153 306 152 Q 315 151 316 142 Z',
        fill: '#fffdf8',
        strokeWidth: 1.45
      },
      {
        step: 3,
        kind: 'detail',
        d: circlePath(92, 68, 2.3) + ' ' + circlePath(292, 48, 2.2) + ' ' + circlePath(302, 186, 2),
        fill: '#1e293b',
        strokeWidth: 0.5
      }
    ]
  },
  {
    id: 'n5-mano-apoyada',
    levelId: 'nivel-5',
    order: 19,
    title: 'Manitos con Taza Gatito de Heartopia',
    subtitle: 'Dedos rodeando un cilindro 3D, sombra de contacto y vapor tibio',
    emoji: '☕',
    category: 'manos',
    difficulty: 'Maestría',
    durationMinutes: 15,
    materials: ['Lápices HB, 2B y 4B', 'Difumino', 'Goma blanca o moldeable', 'Hoja de dibujo'],
    steps: [
      {
        title: 'Primero el cilindro de la taza gatito de Heartopia',
        instruction:
          'Con HB construí el cilindro de la taza usando dos elipses (arriba y abajo). Sumá dos orejitas de gatito saliendo del borde superior y dibujá su carita feliz (^ w ^) bien centrada.',
        tip: '¡Regla de oro! Siempre dibujá el objeto primero y recién después las manos, así los dedos se apoyan de verdad.',
        action: 'suave'
      },
      {
        title: 'Manitos con suéter abrazando la curva de la taza',
        instruction:
          'Con 2B dibujá cuatro deditos de cada lado rodeando suavemente los costados de la taza siguiendo su curva hacia abajo, saliendo desde dos puños de suéter bien calentitos.',
        tip: 'Fijate que los dedos nunca son rectos: siguen la misma sonrisa curva que la elipse de la taza.',
        action: 'normal'
      },
      {
        title: 'Sombra de contacto en cada yema y volumen de cerámica',
        instruction:
          'Con 4B trazá una sombrita bien oscura justo debajo de cada dedito donde toca la cerámica (¡esa es la sombra de contacto!), sombreá el chocolate caliente adentro y el costado curvo de la taza.',
        tip: 'La sombra de contacto es lo que "pega" los dedos a la taza para que parezca que la sostienen de verdad.',
        action: 'firme'
      },
      {
        title: 'Brillo de cerámica y vaporcito con forma de corazón ☁️',
        instruction:
          'Levantá un reflejo vertical bien brillante sobre la cerámica con goma, limpiá las guías y dibujá el vapor tibio subiendo con un corazoncito flotando arriba.',
        tip: '¡Parece una escena directa de una tarde cozy en tu casita de Heartopia!',
        action: 'goma'
      }
    ],
    strokes: [
      // Step 0: 3D cylinder mug guide + cat ears + rim + adorable Heartopia cat face
      {
        step: 0,
        kind: 'guide',
        d: ellipsePath(200, 114, 64, 18) + ' ' + ellipsePath(200, 238, 56, 16),
        hideFromStep: 3
      },
      {
        step: 0,
        kind: 'ink',
        d: 'M 150 104 Q 152 78 164 80 Q 174 86 178 98 M 222 98 Q 226 86 236 80 Q 248 78 250 104',
        fill: '#fffdf8'
      },
      {
        step: 0,
        kind: 'detail',
        d: 'M 156 100 L 163 87 L 171 97 M 229 97 L 237 87 L 244 100',
        strokeWidth: 1.25,
        opacity: 0.65
      },
      {
        step: 0,
        kind: 'ink',
        d: 'M 136 114 L 144 238 Q 200 264 256 238 L 264 114'
      },
      {
        step: 0,
        kind: 'ink',
        d: ellipsePath(200, 114, 64, 18),
        fill: '#fffdf8',
        strokeWidth: 2
      },
      {
        step: 0,
        kind: 'detail',
        d: 'M 145 116 Q 200 129 255 116 M 149 120 Q 200 132 251 120',
        strokeWidth: 1.3,
        opacity: 0.72
      },
      {
        step: 0,
        kind: 'ink',
        d: 'M 178 175 Q 185 166 192 175 M 208 175 Q 215 166 222 175 M 191 188 Q 195 194 200 188 Q 205 194 209 188',
        strokeWidth: 1.9
      },
      {
        step: 0,
        kind: 'detail',
        d: 'M 197 181 L 203 181 L 200 185 Z',
        fill: '#1e293b',
        strokeWidth: 0.8
      },
      {
        step: 0,
        kind: 'detail',
        d: 'M 173 181 L 164 179 M 173 187 L 165 189 M 227 181 L 236 179 M 227 187 L 235 189',
        strokeWidth: 1.2,
        opacity: 0.75
      },

      // Step 1: Cozy sweater cuffs + 4 curved fingers wrapping each side of the cylinder
      {
        step: 1,
        kind: 'ink',
        d: 'M 42 184 Q 76 160 112 152 Q 122 186 114 238 Q 78 248 44 268',
        fill: '#fffdf8'
      },
      {
        step: 1,
        kind: 'ink',
        d: 'M 358 184 Q 324 160 288 152 Q 278 186 286 238 Q 322 248 356 268',
        fill: '#fffdf8'
      },
      // Left 4 wrapping fingers (curving gently downward with cylinder)
      {
        step: 1,
        kind: 'ink',
        d: 'M 110 156 Q 132 156 149 162 Q 157 166 154 174 Q 150 180 135 178 L 108 175 Z',
        fill: '#fffdf8'
      },
      {
        step: 1,
        kind: 'ink',
        d: 'M 108 176 Q 134 177 153 183 Q 160 187 157 195 Q 153 201 136 199 L 108 196 Z',
        fill: '#fffdf8'
      },
      {
        step: 1,
        kind: 'ink',
        d: 'M 108 197 Q 132 198 150 204 Q 157 208 154 216 Q 150 222 135 219 L 110 216 Z',
        fill: '#fffdf8'
      },
      {
        step: 1,
        kind: 'ink',
        d: 'M 112 217 Q 132 218 146 223 Q 152 227 149 234 Q 145 239 133 237 L 114 235 Z',
        fill: '#fffdf8'
      },
      // Right 4 wrapping fingers
      {
        step: 1,
        kind: 'ink',
        d: 'M 290 156 Q 268 156 251 162 Q 243 166 246 174 Q 250 180 265 178 L 292 175 Z',
        fill: '#fffdf8'
      },
      {
        step: 1,
        kind: 'ink',
        d: 'M 292 176 Q 266 177 247 183 Q 240 187 243 195 Q 247 201 264 199 L 292 196 Z',
        fill: '#fffdf8'
      },
      {
        step: 1,
        kind: 'ink',
        d: 'M 292 197 Q 268 198 250 204 Q 243 208 246 216 Q 250 222 265 219 L 290 216 Z',
        fill: '#fffdf8'
      },
      {
        step: 1,
        kind: 'ink',
        d: 'M 288 217 Q 268 218 254 223 Q 248 227 251 234 Q 255 239 267 237 L 286 235 Z',
        fill: '#fffdf8'
      },

      // Step 2: Dark contact occlusion shadows under fingertips + hot cocoa + cylindrical shading + knit ribs
      {
        step: 2,
        kind: 'shade',
        d: 'M 138 178 L 155 175 L 154 181 L 138 182 Z M 139 199 L 158 196 L 156 202 L 140 204 Z M 141 219 L 155 217 L 153 223 L 142 224 Z M 143 237 L 151 235 L 150 241 L 144 242 Z',
        fill: '#0f172a',
        opacity: 0.68,
        soft: true
      },
      {
        step: 2,
        kind: 'shade',
        d: 'M 262 178 L 245 175 L 246 181 L 262 182 Z M 261 199 L 242 196 L 244 202 L 260 204 Z M 259 219 L 245 217 L 247 223 L 258 224 Z M 257 237 L 249 235 L 250 241 L 256 242 Z',
        fill: '#0f172a',
        opacity: 0.68,
        soft: true
      },
      {
        step: 2,
        kind: 'shade',
        d: 'M 149 120 Q 200 132 251 120 Q 200 109 149 120 Z',
        fill: '#334155',
        opacity: 0.56
      },
      {
        step: 2,
        kind: 'shade',
        d: 'M 226 128 L 260 118 L 252 238 Q 236 248 220 250 Z',
        fill: '#475569',
        opacity: 0.28,
        soft: true
      },
      {
        step: 2,
        kind: 'shade',
        d: 'M 138 118 L 166 128 L 170 250 Q 154 246 144 238 Z',
        fill: '#64748b',
        opacity: 0.18,
        soft: true
      },
      {
        step: 2,
        kind: 'shade',
        d: ellipsePath(200, 258, 60, 9),
        fill: '#1e293b',
        opacity: 0.26,
        soft: true
      },
      {
        step: 2,
        kind: 'shade',
        d: ellipsePath(177, 182, 5, 2.8) + ' ' + ellipsePath(223, 182, 5, 2.8),
        fill: '#64748b',
        opacity: 0.24,
        soft: true
      },
      {
        step: 2,
        kind: 'detail',
        d: 'M 94 156 Q 104 190 96 242 M 76 164 Q 84 196 76 250 M 306 156 Q 296 190 304 242 M 324 164 Q 316 196 324 250',
        strokeWidth: 1.25,
        opacity: 0.52
      },

      // Step 3: Ceramic gloss highlight + warm rising steam curls with a cute heart!
      {
        step: 3,
        kind: 'highlight',
        d: 'M 164 134 L 168 232',
        strokeWidth: 5.5,
        opacity: 0.85,
        soft: true
      },
      {
        step: 3,
        kind: 'highlight',
        d: 'M 122 164 L 144 166 M 120 184 L 146 186 M 256 166 L 278 164 M 254 186 L 280 184',
        strokeWidth: 2.8,
        opacity: 0.72,
        soft: true
      },
      {
        step: 3,
        kind: 'detail',
        d: 'M 176 96 Q 168 78 180 64 Q 190 52 182 38 M 224 94 Q 234 76 220 62 Q 210 50 218 36 M 200 100 Q 194 86 200 74',
        strokeWidth: 1.7,
        opacity: 0.72
      },
      {
        step: 3,
        kind: 'detail',
        d: 'M 200 62 C 200 54 188 48 188 56 C 188 63 200 71 200 71 C 200 71 212 63 212 56 C 212 48 200 54 200 62 Z',
        fill: '#fffdf8',
        strokeWidth: 1.6,
        opacity: 0.9
      },
      {
        step: 3,
        kind: 'detail',
        d: 'M 246 46 Q 247 53 254 54 Q 247 55 246 62 Q 245 55 238 54 Q 245 53 246 46 Z',
        fill: '#fffdf8',
        strokeWidth: 1.35
      },
      {
        step: 3,
        kind: 'detail',
        d: circlePath(154, 56, 2.2) + ' ' + circlePath(252, 74, 1.8),
        fill: '#1e293b',
        strokeWidth: 0.5
      }
    ]
  },
  {
    id: 'n5-retrato-final',
    levelId: 'nivel-5',
    order: 20,
    title: '¡Tu Personaje Anime / Heartopia Completo!',
    subtitle: 'Gran proyecto final: cabeza 3/4, ojos con brillos, pelo con vincha de gatito, ropa y mano ✌️',
    emoji: '👑',
    category: 'manos',
    difficulty: 'Maestría',
    durationMinutes: 20,
    materials: ['Lápices HB, 2B, 4B y 6B', 'Difumino', 'Goma moldeable y goma lápiz', 'Hoja de dibujo'],
    steps: [
      {
        title: 'Encaje 3/4 de la cabeza, hombros y pose de la mano',
        instruction:
          'Con HB bien suave dibujá el círculo de la cabeza en ángulo 3/4 con su eje curvo, el mentón delicado, el cuello, los hombros y la guía chiquita de la mano levantada a la derecha.',
        tip: '¡Estás juntando todo lo que aprendiste en los 5 niveles! Tomate un minuto para revisar que la pose te guste.',
        action: 'suave'
      },
      {
        title: 'Ojos anime brillantes, naricita y sonrisa feliz',
        instruction:
          'Construí los dos ojos anime grandes (el de la derecha un poquito más angosto por el giro 3/4) con pestañas marcadas, iris sombreado, naricita suave, sonrisa alegre y rayitas de rubor.',
        tip: 'Asegurate de que ambos ojos sigan la misma línea guía para que la mirada quede súper expresiva.',
        action: 'normal'
      },
      {
        title: 'Pelo con movimiento, brillo y vincha de orejitas de gatito',
        instruction:
          'Dibujá el flequillo en mechones suaves sobre la frente, el pelo largo cayendo a los costados con sombra oscura atrás del cuello y coroná la cabeza con una vincha de orejitas de gatito.',
        tip: 'Dibujá el pelo SIEMPRE un poco más grande que el círculo del cráneo para que tenga volumen de anime.',
        action: 'firme'
      },
      {
        title: 'Cardigan cozy con moño + manito haciendo ✌️',
        instruction:
          'Sumá el cuello del cardigan con un moñito lindo en el centro, pliegues suaves en las mangas y terminá la manito levantada haciendo el signo de paz ✌️ con su puño de suéter.',
        tip: 'Agregá una sombra suave debajo del mentón y en los pliegues del cardigan para dar volumen 3D.',
        action: 'firme'
      },
      {
        title: 'Brillos mágicos en ojos, pelo y lluvia de estrellas ✨',
        instruction:
          'Con goma limpia sacá dos puntitos de brillo en cada ojo y el halo luminoso en el pelo, borrá las guías, decorá con estrellas estilo portada de manga y ¡firmá tu obra maestra!',
        tip: '¡FELICITACIONES! Completaste los 5 niveles de Oli Dibuja. ¡Sacale foto para guardarla en Mi Carpeta!',
        action: 'goma'
      }
    ],
    strokes: [
      // Step 0: 3/4 head construction + curved axis + pose guide for peace-sign hand + clean jawline & shoulders
      {
        step: 0,
        kind: 'guide',
        d:
          circlePath(186, 118, 52) +
          ' M 206 68 Q 222 122 204 186 M 148 132 Q 198 138 234 130',
        hideFromStep: 4
      },
      {
        step: 0,
        kind: 'guide',
        d: 'M 278 188 L 318 192 L 312 224 L 284 222 Z M 288 188 L 274 138 M 302 188 L 318 136',
        hideFromStep: 4
      },
      {
        step: 0,
        kind: 'ink',
        d: 'M 140 126 Q 144 166 176 180 Q 196 190 206 186 Q 228 172 232 146 Q 236 134 233 124'
      },
      {
        step: 0,
        kind: 'ink',
        d: 'M 164 176 L 164 206 M 196 186 L 198 206 M 164 204 Q 124 214 102 246 L 94 290 M 198 204 Q 236 212 258 242 L 266 290'
      },

      // Step 1: Sparkling 3/4 anime eyes, delicate nose, joyful smile & manga blush lines
      {
        step: 1,
        kind: 'shade',
        d: ellipsePath(182, 136, 11, 13) + ' ' + ellipsePath(221, 135, 8.5, 12),
        fill: 'url(#g-iris)',
        opacity: 0.92
      },
      {
        step: 1,
        kind: 'detail',
        d: circlePath(182, 137, 4.8) + ' ' + circlePath(221, 136, 3.8),
        fill: '#0f172a',
        strokeWidth: 0.6
      },
      {
        step: 1,
        kind: 'ink',
        d: 'M 164 128 Q 180 112 197 126 M 211 126 Q 222 114 232 125',
        strokeWidth: 3.3
      },
      {
        step: 1,
        kind: 'detail',
        d: 'M 164 128 Q 158 125 156 121 M 232 125 Q 236 122 238 119 M 168 148 Q 182 152 194 146 M 213 146 Q 222 149 230 144 M 164 110 Q 178 104 192 109 M 212 109 Q 222 104 232 109',
        strokeWidth: 1.45
      },
      {
        step: 1,
        kind: 'ink',
        d: 'M 206 146 Q 209 151 205 154 M 192 164 Q 204 174 216 163',
        strokeWidth: 1.8
      },
      {
        step: 1,
        kind: 'detail',
        d: 'M 157 154 L 160 148 M 162 155 L 165 149 M 167 155 L 170 149 M 222 152 L 225 147 M 227 152 L 230 147',
        strokeWidth: 1.15,
        opacity: 0.52
      },

      // Step 2: Glossy anime hair masses, bangs, neck occlusion & adorable cat-ear headband!
      {
        step: 2,
        kind: 'shade',
        d: 'M 186 58 Q 116 64 106 146 Q 98 206 112 272 Q 134 256 138 204 Q 132 162 140 120 Q 152 96 164 110 Q 174 88 188 110 Q 198 90 212 108 Q 222 92 234 114 Q 244 150 236 184 Q 242 214 248 232 Q 258 176 252 126 Q 246 62 186 58 Z',
        fill: 'url(#g-hair-sheen)',
        opacity: 0.72
      },
      {
        step: 2,
        kind: 'shade',
        d: 'M 134 176 L 164 190 L 162 212 L 122 234 Z',
        fill: '#0f172a',
        opacity: 0.62,
        soft: true
      },
      {
        step: 2,
        kind: 'ink',
        d: 'M 186 58 Q 116 64 106 146 Q 98 206 112 272 Q 134 256 138 204 Q 132 162 140 120 M 186 58 Q 246 62 252 126 Q 258 176 248 232 Q 238 214 234 168'
      },
      {
        step: 2,
        kind: 'ink',
        d: 'M 138 118 Q 152 96 164 114 Q 174 88 188 116 Q 198 90 212 114 Q 222 92 234 118'
      },
      {
        step: 2,
        kind: 'ink',
        d: 'M 140 120 Q 134 158 148 192 Q 154 176 150 152 M 234 120 Q 244 152 234 186 Q 228 170 232 150',
        strokeWidth: 1.8
      },
      {
        step: 2,
        kind: 'ink',
        d: 'M 138 78 Q 132 42 152 38 Q 168 46 174 62 M 206 60 Q 218 42 234 40 Q 246 48 236 80',
        fill: '#fffdf8'
      },
      {
        step: 2,
        kind: 'ink',
        d: 'M 134 92 Q 186 44 238 88',
        strokeWidth: 3.1
      },
      {
        step: 2,
        kind: 'detail',
        d: 'M 145 72 Q 144 52 153 48 Q 161 54 166 64 M 213 62 Q 221 50 230 49 Q 236 55 231 72',
        strokeWidth: 1.35,
        opacity: 0.65
      },

      // Step 3: Cozy bow cardigan with folds + raised peace-sign hand ✌️ + tonal shadows
      {
        step: 3,
        kind: 'shade',
        d: 'M 164 182 Q 186 196 198 188 L 198 206 Q 180 202 164 204 Z',
        fill: '#1e293b',
        opacity: 0.42,
        soft: true
      },
      {
        step: 3,
        kind: 'shade',
        d: 'M 102 246 Q 134 236 154 288 L 94 290 Z M 258 242 Q 226 238 214 288 L 266 290 Z',
        fill: '#475569',
        opacity: 0.25,
        soft: true
      },
      {
        step: 3,
        kind: 'ink',
        d: 'M 164 204 Q 150 228 176 232 L 184 218 L 194 232 Q 214 226 200 204',
        fill: '#fffdf8'
      },
      {
        step: 3,
        kind: 'ink',
        d: 'M 179 222 Q 162 212 162 226 Q 162 236 179 227 M 189 222 Q 206 212 206 226 Q 206 236 189 227 M 181 229 L 172 252 M 187 229 L 196 252',
        fill: '#fffdf8',
        strokeWidth: 1.85
      },
      {
        step: 3,
        kind: 'ink',
        d: circlePath(184, 224, 4.8),
        fill: '#fffdf8',
        strokeWidth: 1.8
      },
      {
        step: 3,
        kind: 'detail',
        d:
          'M 184 244 L 184 290 M 122 246 Q 140 258 144 286 M 242 244 Q 226 256 224 286 ' +
          circlePath(184, 260, 2.3) +
          ' ' +
          circlePath(184, 276, 2.3),
        strokeWidth: 1.35,
        opacity: 0.65
      },
      // Raised peace-sign hand ✌️ & cozy sleeve cuff
      {
        step: 3,
        kind: 'ink',
        d: 'M 278 232 Q 298 238 320 232 L 328 290 L 270 290 Z',
        fill: '#fffdf8'
      },
      {
        step: 3,
        kind: 'ink',
        d: 'M 278 190 Q 272 162 268 142 Q 268 132 276 132 Q 282 134 284 148 L 294 184 L 308 142 Q 312 130 320 133 Q 326 138 322 152 L 310 190',
        fill: '#fffdf8'
      },
      {
        step: 3,
        kind: 'ink',
        d: 'M 278 190 Q 268 204 274 220 L 282 234 M 322 200 Q 324 218 314 234'
      },
      {
        step: 3,
        kind: 'ink',
        d: 'M 304 190 Q 312 186 318 194 Q 318 206 310 210 Q 302 208 304 190 Z M 316 194 Q 324 192 328 200 Q 326 212 318 214 Q 313 210 316 194 Z',
        fill: '#fffdf8'
      },
      {
        step: 3,
        kind: 'ink',
        d: 'M 274 206 Q 288 196 306 202 Q 312 208 304 214 Q 290 216 278 216 Z',
        fill: '#fffdf8'
      },
      {
        step: 3,
        kind: 'shade',
        d: 'M 294 212 Q 312 214 322 216 L 316 226 Q 300 226 292 220 Z',
        fill: '#1e293b',
        opacity: 0.38,
        soft: true
      },
      {
        step: 3,
        kind: 'detail',
        d: 'M 284 240 L 280 288 M 298 242 L 298 288 M 312 240 L 316 288',
        strokeWidth: 1.2,
        opacity: 0.5
      },

      // Step 4: Sparkling anime eye catchlights, glossy hair halo & starry magazine-cover atmosphere!
      {
        step: 4,
        kind: 'highlight',
        d:
          circlePath(177, 130, 3.6) +
          ' ' +
          circlePath(187, 142, 1.8) +
          ' ' +
          circlePath(217, 130, 2.8) +
          ' ' +
          circlePath(225, 141, 1.5),
        fill: '#ffffff',
        opacity: 0.98
      },
      {
        step: 4,
        kind: 'highlight',
        d: 'M 142 90 Q 186 68 230 88 M 114 162 Q 124 156 132 162',
        strokeWidth: 4.5,
        opacity: 0.82,
        soft: true
      },
      {
        step: 4,
        kind: 'detail',
        d: 'M 76 70 Q 77 84 90 86 Q 77 88 76 102 Q 75 88 62 86 Q 75 84 76 70 Z M 306 58 Q 307 70 318 72 Q 307 74 306 86 Q 305 74 294 72 Q 305 70 306 58 Z M 68 164 Q 69 173 78 174 Q 69 175 68 184 Q 67 175 58 174 Q 67 173 68 164 Z M 348 144 Q 349 151 356 152 Q 349 153 348 160 Q 347 153 340 152 Q 347 151 348 144 Z',
        fill: '#fffdf8',
        strokeWidth: 1.45
      },
      {
        step: 4,
        kind: 'detail',
        d:
          circlePath(98, 54, 2.3) +
          ' ' +
          circlePath(276, 50, 2.2) +
          ' ' +
          circlePath(336, 108, 2) +
          ' ' +
          circlePath(82, 224, 2.2) +
          ' ' +
          circlePath(346, 206, 2),
        fill: '#1e293b',
        strokeWidth: 0.5
      }
    ]
  }
];
