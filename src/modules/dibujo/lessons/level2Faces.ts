import type { DrawingLesson } from '../types';
import { circlePath, ellipsePath } from './svgHelpers';

export const LEVEL_2_LESSONS: DrawingLesson[] = [
  {
    id: 'n2-ojo-realista',
    levelId: 'nivel-2',
    order: 5,
    title: 'Ojo Anime Brillante con Destellos',
    subtitle: 'Pestañas curvas con volumen, iris degradado y destellos mágicos',
    emoji: '⭐',
    category: 'rasgos',
    difficulty: 'Intermedio',
    durationMinutes: 12,
    materials: ['Lápiz HB y 2B', 'Lápiz 4B o 6B para pestañas', 'Goma con punta fina', 'Hoja de dibujo'],
    steps: [
      {
        title: 'Caja guía y arco de pestañas',
        instruction:
          'Con HB muy suave trazá una cajita rectangular, la cruz del centro y un óvalo grande para el iris. Arriba dibujá el arco elegante de la pestaña superior (más alto al medio y con colita hacia afuera) y abajo una curvita suave.',
        tip: 'En estilo anime, dejar los costados del ojo apenas abiertos hace que la mirada se vea súper dulce y expresiva.',
        action: 'suave'
      },
      {
        title: 'Pliegue del párpado, ceja e iris grande',
        instruction:
          'Con 2B dibujá el pliegue finito arriba del ojo, una ceja delicada acompañando la curva y el óvalo grande del iris bien metido debajo del párpado superior. Sumá tres pestañitas curvas en la punta.',
        tip: 'El iris casi siempre queda un poquito tapado arriba por las pestañas: ¡así nunca parece que el personaje está asustado!',
        action: 'normal'
      },
      {
        title: 'Degradado del iris, pupila y pestañas firmes',
        instruction:
          'Con 4B/6B engrosá la línea de las pestañas superiores y pintá la pupila en el centro. Sombreá el iris de arriba hacia abajo (bien oscuro arriba y más clarito abajo) y agregá una sombrita suave bajo el párpado.',
        tip: 'El secreto del ojo anime brillante es ese degradado: oscuro arriba y súper luminoso abajo.',
        action: 'firme'
      },
      {
        title: 'Media luna luminosa y destellos con goma',
        instruction:
          'Con la goma limpia sacá una media luna clarita abajo del iris, un brillo grande arriba a la izquierda, otro chiquito abajo a la derecha y una estrellita brillante. ¡Borrá las guías y sumá destellos!',
        tip: 'Combinar un brillo grande + uno chiquito + una estrellita le da vida mágica al instante.',
        action: 'goma'
      }
    ],
    strokes: [
      // Step 0: proportion box, crosshair, iris guide + upper & lower lash curves
      {
        step: 0,
        kind: 'guide',
        d: 'M 72 86 L 328 86 L 328 228 L 72 228 Z M 58 156 L 342 156 M 202 62 L 202 246',
        hideFromStep: 3
      },
      { step: 0, kind: 'guide', d: ellipsePath(202, 160, 62, 64), hideFromStep: 3 },
      {
        step: 0,
        kind: 'ink',
        d: 'M 84 156 C 108 106, 156 84, 210 88 C 262 92, 298 114, 328 144',
        strokeWidth: 2.8
      },
      {
        step: 0,
        kind: 'ink',
        d: 'M 122 214 Q 204 234 292 202',
        strokeWidth: 2
      },
      // Step 1: eyelid fold, delicate anime brow, tucked oval iris + outer lash tips
      {
        step: 1,
        kind: 'ink',
        d: 'M 106 94 C 154 56, 248 58, 306 100',
        strokeWidth: 1.7
      },
      {
        step: 1,
        kind: 'ink',
        d: 'M 86 64 Q 194 26 322 64',
        strokeWidth: 2.4
      },
      {
        step: 1,
        kind: 'ink',
        d: 'M 148 114 C 134 152, 142 216, 202 222 C 262 216, 270 152, 256 114 Q 202 98 148 114 Z',
        strokeWidth: 2.2
      },
      {
        step: 1,
        kind: 'ink',
        d: 'M 284 114 Q 306 94 324 92 M 302 126 Q 324 112 340 112 M 316 138 Q 336 132 348 136',
        strokeWidth: 2.2
      },
      {
        step: 1,
        kind: 'detail',
        d: 'M 252 214 Q 260 226 266 230 M 224 222 Q 230 234 234 238 M 186 224 Q 186 234 188 238',
        strokeWidth: 1.5,
        opacity: 0.78
      },
      // Step 2: top-to-bottom iris gradient, sclera shadow, bold filled upper lash & deep pupil
      {
        step: 2,
        kind: 'shade',
        d: 'M 148 114 C 134 152, 142 216, 202 222 C 262 216, 270 152, 256 114 Q 202 98 148 114 Z',
        fill: 'url(#g-iris)',
        opacity: 0.88
      },
      {
        step: 2,
        kind: 'shade',
        d: 'M 148 114 Q 202 98 256 114 C 264 138, 262 156, 254 174 Q 202 156 150 174 C 142 156, 140 138, 148 114 Z',
        fill: 'url(#g-tb-soft)',
        opacity: 0.9
      },
      {
        step: 2,
        kind: 'shade',
        d: 'M 94 154 Q 124 114 150 112 L 144 146 Q 118 148 94 154 Z M 256 114 Q 286 122 310 148 Q 284 150 260 144 Z',
        fill: '#64748b',
        opacity: 0.28,
        soft: true
      },
      {
        step: 2,
        kind: 'ink',
        d: ellipsePath(202, 162, 20, 24),
        fill: '#0f172a',
        strokeWidth: 0.8
      },
      {
        step: 2,
        kind: 'ink',
        d: 'M 80 158 C 102 104, 154 78, 212 82 C 266 86, 304 112, 334 144 C 316 148, 304 146, 294 140 C 274 114, 242 102, 204 102 C 158 102, 118 118, 88 160 Z',
        fill: '#0f172a',
        strokeWidth: 0.7
      },
      {
        step: 2,
        kind: 'detail',
        d: 'M 162 178 L 178 170 M 174 200 L 188 184 M 188 210 L 195 190 M 202 214 L 202 190 M 216 210 L 209 190 M 230 200 L 216 184 M 242 178 L 226 170',
        strokeWidth: 1.2,
        opacity: 0.55
      },
      // Step 3: luminous crescent lower glow, double specular catchlights, inner star & magic sparkles
      {
        step: 3,
        kind: 'highlight',
        d: 'M 158 188 Q 202 224 246 188 Q 202 206 158 188 Z',
        fill: '#ffffff',
        opacity: 0.92,
        soft: true
      },
      {
        step: 3,
        kind: 'highlight',
        d: 'M 174 202 Q 202 216 230 202',
        strokeWidth: 2.6,
        opacity: 0.85
      },
      {
        step: 3,
        kind: 'highlight',
        d: ellipsePath(168, 136, 16, 13),
        fill: '#ffffff',
        opacity: 0.98
      },
      {
        step: 3,
        kind: 'highlight',
        d: circlePath(236, 184, 8),
        fill: '#ffffff',
        opacity: 0.96
      },
      {
        step: 3,
        kind: 'highlight',
        d: 'M 228 122 L 231 131 L 240 134 L 231 137 L 228 146 L 225 137 L 216 134 L 225 131 Z',
        fill: '#ffffff',
        opacity: 0.98
      },
      {
        step: 3,
        kind: 'highlight',
        d: circlePath(184, 154, 3.4),
        fill: '#ffffff',
        opacity: 0.95
      },
      {
        step: 3,
        kind: 'detail',
        d: 'M 342 74 L 345 83 L 354 86 L 345 89 L 342 98 L 339 89 L 330 86 L 339 83 Z M 358 106 L 360 111 L 365 113 L 360 115 L 358 120 L 356 115 L 351 113 L 356 111 Z M 66 94 L 68 100 L 74 102 L 68 104 L 66 110 L 64 104 L 58 102 L 64 100 Z',
        strokeWidth: 1.4,
        opacity: 0.85
      }
    ]
  },
  {
    id: 'n2-nariz-planos',
    levelId: 'nivel-2',
    order: 6,
    title: 'Sonrisa Feliz Anime y Rubor Kawaii',
    subtitle: 'Ojos felices en arco, nariz chiquita, sonrisa abierta y rubor con rayitas',
    emoji: '😊',
    category: 'rasgos',
    difficulty: 'Intermedio',
    durationMinutes: 10,
    materials: ['Lápiz HB y 2B', 'Lápiz 4B', 'Lápiz rosa suave (opcional)', 'Goma y hoja blanca'],
    steps: [
      {
        title: 'Base de la carita y flequillo suave',
        instruction:
          'Con HB suave dibujá el círculo guía, la cruz del centro y la línea donde van los ojos. Contorneá la carita con mejillas suaves y mentón redondito, sumando las orejas y un flequillo liviano.',
        tip: 'Cuando alguien sonríe grande, las mejillas suben un poquito y hacen la carita aún más tierna.',
        action: 'suave'
      },
      {
        title: 'Ojos felices en arco (^ ^) y nariz chiquita',
        instruction:
          'Sobre la línea horizontal dibujá dos arcos bien alegres mirando hacia arriba (como "^ ^") con una pestañita en cada punta. En el centro marcá una naricita mínima con apenas una sombrita al costado.',
        tip: 'En anime la nariz no necesita líneas largas: un toquecito corto y una sombrita suave ya muestran el volumen.',
        action: 'normal'
      },
      {
        title: 'Sonrisa abierta radiante y sombreado',
        instruction:
          'Dibujá una sonrisa abierta en forma de "D" acostada: la línea de arriba apenas curvada y la de abajo bien alegre. Sombreá suave adentro de la boca, debajo del mentón y detrás del pelo con 2B/4B.',
        tip: 'Dejar la curvita de la lengua más clarita adentro de la sonrisa hace que se vea súper viva y feliz.',
        action: 'firme'
      },
      {
        title: 'Rubor kawaii con rayitas y destellos',
        instruction:
          'Debajo de cada ojo pintá un óvalo muy suavecito de rubor y trazá 4 rayitas diagonales paralelas bien prolijas. Sacá dos puntitos de luz en las mejillas con goma y agregá brillitos alrededor.',
        tip: '¡Esas rayitas diagonales sobre el rubor son el truco clásico del manga kawaii para mostrar alegría pura!',
        action: 'goma'
      }
    ],
    strokes: [
      // Step 0: head guide circle, cross, cute anime face contour, ears, neck & silky anime bob
      { step: 0, kind: 'guide', d: circlePath(200, 130, 74), hideFromStep: 3 },
      {
        step: 0,
        kind: 'guide',
        d: 'M 200 32 L 200 264 M 114 152 L 286 152 M 146 190 L 254 190',
        hideFromStep: 3
      },
      {
        step: 0,
        kind: 'ink',
        d: 'M 128 134 C 126 178, 144 218, 178 234 Q 200 244 222 234 C 256 218, 274 178, 272 134',
        strokeWidth: 2.3
      },
      {
        step: 0,
        kind: 'ink',
        d: 'M 127 148 C 114 148, 114 176, 129 180 M 273 148 C 286 148, 286 176, 271 180',
        strokeWidth: 2
      },
      {
        step: 0,
        kind: 'ink',
        d: 'M 184 238 L 182 268 M 216 238 L 218 268 M 148 282 Q 178 262 200 272 Q 222 262 252 282',
        strokeWidth: 2
      },
      // Outer bob hair silhouette with gentle tuck at chin
      {
        step: 0,
        kind: 'ink',
        d: 'M 120 218 C 102 162, 108 66, 152 44 Q 200 24 248 44 C 292 66, 298 162, 280 218 C 272 232, 256 236, 246 226 M 120 218 C 128 232, 144 236, 154 226',
        strokeWidth: 2.3
      },
      // Silky parted anime bangs sweeping naturally ABOVE the eyebrows
      {
        step: 0,
        kind: 'ink',
        d: 'M 126 140 C 128 106, 140 82, 156 70 C 148 88, 146 102, 152 112 C 164 96, 178 78, 192 66 C 184 88, 186 104, 196 112 C 206 98, 212 80, 214 66 C 222 86, 232 102, 246 112 C 246 98, 244 84, 240 70 C 258 84, 270 106, 274 140',
        strokeWidth: 2
      },
      // Step 1: happy upturned ^ ^ eyes, relaxed brows, cheek lift hints & tiny cute nose accent
      {
        step: 1,
        kind: 'ink',
        d: 'M 138 158 Q 164 126 188 158 Q 164 138 138 158 Z',
        fill: '#0f172a',
        strokeWidth: 1.2
      },
      {
        step: 1,
        kind: 'ink',
        d: 'M 212 158 Q 236 126 262 158 Q 236 138 212 158 Z',
        fill: '#0f172a',
        strokeWidth: 1.2
      },
      {
        step: 1,
        kind: 'ink',
        d: 'M 142 153 L 132 146 M 258 153 L 268 146',
        strokeWidth: 2.2
      },
      {
        step: 1,
        kind: 'ink',
        d: 'M 148 126 Q 166 118 184 125 M 216 125 Q 234 118 252 126',
        strokeWidth: 2
      },
      {
        step: 1,
        kind: 'detail',
        d: 'M 148 164 Q 164 159 180 164 M 220 164 Q 236 159 252 164',
        strokeWidth: 1.2,
        opacity: 0.52
      },
      {
        step: 1,
        kind: 'ink',
        d: 'M 199 169 L 201 174',
        strokeWidth: 2
      },
      {
        step: 1,
        kind: 'shade',
        d: ellipsePath(204, 173, 4, 2.5),
        fill: '#64748b',
        opacity: 0.35,
        soft: true
      },
      // Step 2: joyful open anime D-smile, interior tongue & clean hair/neck shading
      {
        step: 2,
        kind: 'shade',
        d: 'M 176 190 Q 200 186 224 190 C 224 214, 214 224, 200 224 C 186 224, 176 214, 176 190 Z',
        fill: '#334155',
        opacity: 0.72
      },
      {
        step: 2,
        kind: 'shade',
        d: 'M 183 212 Q 200 202 217 212 Q 208 223 200 223 Q 192 223 183 212 Z',
        fill: '#f472b6',
        opacity: 0.58
      },
      {
        step: 2,
        kind: 'ink',
        d: 'M 174 189 Q 200 185 226 189 M 176 190 C 176 214, 186 224, 200 224 C 214 224, 224 214, 224 190',
        strokeWidth: 2.3
      },
      {
        step: 2,
        kind: 'detail',
        d: 'M 184 212 Q 200 204 216 212',
        strokeWidth: 1.3,
        opacity: 0.7
      },
      {
        step: 2,
        kind: 'shade',
        d: 'M 184 238 Q 200 250 216 238 L 217 254 Q 200 260 183 254 Z',
        fill: '#475569',
        opacity: 0.36,
        soft: true
      },
      {
        step: 2,
        kind: 'shade',
        d: 'M 122 184 C 128 206, 138 220, 152 228 C 138 232, 126 226, 120 216 Z M 278 184 C 272 206, 262 220, 248 228 C 262 232, 274 226, 280 216 Z',
        fill: '#334155',
        opacity: 0.36,
        soft: true
      },
      {
        step: 2,
        kind: 'detail',
        d: 'M 136 62 Q 124 88 120 120 M 264 62 Q 276 88 280 120',
        strokeWidth: 1.2,
        opacity: 0.45
      },
      // Step 3: kawaii rosy blush ovals, diagonal hatch marks, cheek glints & floating sparkles
      {
        step: 3,
        kind: 'shade',
        d: ellipsePath(146, 178, 19, 10) + ' ' + ellipsePath(254, 178, 19, 10),
        fill: '#f472b6',
        opacity: 0.3,
        soft: true
      },
      {
        step: 3,
        kind: 'detail',
        d: 'M 132 182 L 139 173 M 140 183 L 147 173 M 148 183 L 155 173 M 156 182 L 162 174 M 238 182 L 245 173 M 246 183 L 253 173 M 254 183 L 261 173 M 262 182 L 268 174',
        strokeWidth: 1.4,
        opacity: 0.72
      },
      {
        step: 3,
        kind: 'highlight',
        d: circlePath(142, 172, 3.2) + ' ' + circlePath(258, 172, 3.2),
        fill: '#ffffff',
        opacity: 0.92
      },
      {
        step: 3,
        kind: 'highlight',
        d: 'M 156 60 Q 200 46 244 60',
        strokeWidth: 5,
        opacity: 0.72,
        soft: true
      },
      {
        step: 3,
        kind: 'detail',
        d: 'M 78 86 L 81 95 L 90 98 L 81 101 L 78 110 L 75 101 L 66 98 L 75 95 Z M 322 76 L 325 84 L 333 87 L 325 90 L 322 98 L 319 90 L 311 87 L 319 84 Z M 324 176 C 324 168, 314 168, 314 176 C 314 184, 324 190, 324 192 C 324 190, 334 184, 334 176 C 334 168, 324 168, 324 176 Z',
        strokeWidth: 1.5,
        opacity: 0.85
      }
    ]
  },
  {
    id: 'n2-labios-realistas',
    levelId: 'nivel-2',
    order: 7,
    title: 'Carita Chibi Sorprendida y Emociones',
    subtitle: 'Cejas altas, ojos estrellados súper grandes, boquita en "o" y símbolos manga',
    emoji: '😮',
    category: 'rasgos',
    difficulty: 'Intermedio',
    durationMinutes: 10,
    materials: ['Lápiz HB y 2B', 'Lápiz 4B', 'Goma con punta fina', 'Hoja de dibujo'],
    steps: [
      {
        title: 'Cabeza chibi redondita y manitos en las mejillas',
        instruction:
          'Con HB trazá un óvalo bien ancho y gordito para la cabeza chibi, la cruz central y la línea de ojos bien bajita. Dibujá las mejillas mullidas, el flequillo con mechoncito arriba y dos manitos chiquitas cerca de las mejillas.',
        tip: 'Truco chibi: cuanto más abajo ubicás los ojos y más redonditas las mejillas, ¡más adorable queda el personaje!',
        action: 'suave'
      },
      {
        title: 'Cejas bien altas, ojos gigantes y boquita en "o"',
        instruction:
          'Exagerá la emoción levantando las cejas bien arriba sobre la frente. Dibujá dos ojos ovalados súper grandes bien abiertos, un puntito de nariz y una boquita sorprendida en forma de "o".',
        tip: 'Subir mucho las cejas y abrir bien los ojos cuenta una historia de asombro antes de agregar ningún detalle.',
        action: 'normal'
      },
      {
        title: 'Ojos profundos, boquita y sombreado tierno',
        instruction:
          'Rellená los ojos con degradado oscuro arriba y pupila bien negra, engrosá los arcos superiores y sombreá suavemente adentro de la boquita en "o", las mejillas y debajo del mentón.',
        tip: 'Sostener el contraste entre los ojos bien oscuros y el papel clarito prepara el efecto "ojos estrellados".',
        action: 'firme'
      },
      {
        title: 'Estrellitas en los ojos y símbolos manga (¡!)',
        instruction:
          'Con goma limpia sacá brillos redondos grandes, una media luna clarita abajo y una estrellita dentro de cada ojo. Al costado dibujá un signo "¡!" y chispitas manga para que se note el "¡WOOOW!" al instante.',
        tip: 'Los símbolos manga alrededor de la cabeza (estrellitas, chispas, signos) multiplican la fuerza de cualquier emoción.',
        action: 'goma'
      }
    ],
    strokes: [
      // Step 0: wide chibi oval guide, low eye line + squishy chibi head, clean parted bangs, ahoge & cozy raised chibi hands
      { step: 0, kind: 'guide', d: ellipsePath(200, 144, 82, 72), hideFromStep: 3 },
      {
        step: 0,
        kind: 'guide',
        d: 'M 200 48 L 200 252 M 108 162 L 292 162',
        hideFromStep: 3
      },
      {
        step: 0,
        kind: 'ink',
        d: 'M 122 140 C 114 184, 138 220, 200 222 C 262 220, 286 184, 278 140',
        strokeWidth: 2.4
      },
      {
        step: 0,
        kind: 'ink',
        d: 'M 114 166 C 102 124, 114 62, 162 48 Q 200 38 238 48 C 286 62, 298 124, 286 166',
        strokeWidth: 2.3
      },
      {
        step: 0,
        kind: 'ink',
        d: 'M 196 44 Q 206 20 224 30 Q 208 34 206 46',
        strokeWidth: 2.2
      },
      // Soft parted chibi bangs sitting neatly ABOVE the high surprised eyebrows (y <= 92 in center!)
      {
        step: 0,
        kind: 'ink',
        d: 'M 120 134 C 122 104, 134 80, 152 68 C 146 80, 146 88, 154 94 C 168 82, 184 70, 200 64 C 194 78, 198 88, 206 94 C 216 84, 224 74, 232 66 C 238 80, 244 88, 252 94 C 254 84, 254 76, 250 68 C 268 80, 278 104, 280 134',
        strokeWidth: 2
      },
      // Tiny cozy sweater shoulders & neckline
      {
        step: 0,
        kind: 'ink',
        d: 'M 150 222 Q 154 252 152 276 M 250 222 Q 246 252 248 276 M 156 244 Q 200 262 244 244',
        strokeWidth: 2
      },
      // Cute little chibi mitten-hands raised near cheeks with cozy sweater cuffs
      {
        step: 0,
        kind: 'ink',
        d: 'M 122 252 C 106 242, 104 218, 118 210 C 128 204, 140 212, 142 224 C 148 222, 154 228, 150 238 C 146 248, 134 256, 122 252 Z',
        fill: '#fffdf8',
        strokeWidth: 2.2
      },
      {
        step: 0,
        kind: 'ink',
        d: 'M 118 250 L 114 274 M 144 246 L 146 274',
        strokeWidth: 2
      },
      {
        step: 0,
        kind: 'ink',
        d: 'M 278 252 C 294 242, 296 218, 282 210 C 272 204, 260 212, 258 224 C 252 222, 246 228, 250 238 C 254 248, 266 256, 278 252 Z',
        fill: '#fffdf8',
        strokeWidth: 2.2
      },
      {
        step: 0,
        kind: 'ink',
        d: 'M 282 250 L 286 274 M 256 246 L 254 274',
        strokeWidth: 2
      },
      // Step 1: high arched eyebrows (completely clear of bangs!), super wide oval starry eyes, dot nose & surprised "o" mouth
      {
        step: 1,
        kind: 'ink',
        d: 'M 140 116 Q 158 100 176 114 M 224 114 Q 242 100 260 116',
        strokeWidth: 2.3
      },
      {
        step: 1,
        kind: 'ink',
        d: ellipsePath(158, 162, 21, 26) + ' ' + ellipsePath(242, 162, 21, 26),
        strokeWidth: 2.4
      },
      {
        step: 1,
        kind: 'ink',
        d: 'M 134 154 Q 158 126 182 150 Q 158 137 134 154 Z M 218 150 Q 242 126 266 154 Q 242 137 218 150 Z',
        fill: '#0f172a',
        strokeWidth: 1
      },
      {
        step: 1,
        kind: 'ink',
        d: 'M 137 150 L 128 144 M 263 150 L 272 144',
        strokeWidth: 2
      },
      {
        step: 1,
        kind: 'ink',
        d: circlePath(200, 178, 1.8),
        fill: '#1e293b',
        strokeWidth: 1
      },
      {
        step: 1,
        kind: 'ink',
        d: ellipsePath(200, 199, 11, 13),
        strokeWidth: 2.4
      },
      // Step 2: glossy starry-eye shading, pupils, surprised "o" cavity, blush & soft shadows
      {
        step: 2,
        kind: 'shade',
        d: ellipsePath(158, 162, 19.5, 24.5) + ' ' + ellipsePath(242, 162, 19.5, 24.5),
        fill: 'url(#g-iris)',
        opacity: 0.92
      },
      {
        step: 2,
        kind: 'shade',
        d: 'M 139 158 A 19.5 24 0 0 1 177 158 Q 158 166 139 158 Z M 223 158 A 19.5 24 0 0 1 261 158 Q 242 166 223 158 Z',
        fill: '#0f172a',
        opacity: 0.65
      },
      {
        step: 2,
        kind: 'ink',
        d: ellipsePath(158, 164, 8, 10) + ' ' + ellipsePath(242, 164, 8, 10),
        fill: '#0f172a',
        strokeWidth: 0.6
      },
      {
        step: 2,
        kind: 'shade',
        d: ellipsePath(200, 199, 9.5, 11.5),
        fill: '#334155',
        opacity: 0.68
      },
      {
        step: 2,
        kind: 'shade',
        d: ellipsePath(128, 188, 13, 8) + ' ' + ellipsePath(272, 188, 13, 8),
        fill: '#f472b6',
        opacity: 0.28,
        soft: true
      },
      {
        step: 2,
        kind: 'shade',
        d: 'M 164 222 Q 200 238 236 222 L 236 238 Q 200 248 164 238 Z',
        fill: '#475569',
        opacity: 0.34,
        soft: true
      },
      {
        step: 2,
        kind: 'detail',
        d: 'M 122 191 L 127 185 M 129 191 L 134 185 M 266 191 L 271 185 M 273 191 L 278 185',
        strokeWidth: 1.2,
        opacity: 0.65
      },
      // Step 3: giant white eye catchlights, luminous lower crescents, inner eye stars & manga surprise symbols (! + sparkles)
      {
        step: 3,
        kind: 'highlight',
        d: 'M 145 178 Q 158 188 171 178 Q 158 184 145 178 Z M 229 178 Q 242 188 255 178 Q 242 184 229 178 Z',
        fill: '#ffffff',
        opacity: 0.85,
        soft: true
      },
      {
        step: 3,
        kind: 'highlight',
        d: circlePath(150, 150, 6.8) + ' ' + circlePath(234, 150, 6.8),
        fill: '#ffffff',
        opacity: 0.98
      },
      {
        step: 3,
        kind: 'highlight',
        d: circlePath(168, 174, 3.8) + ' ' + circlePath(252, 174, 3.8),
        fill: '#ffffff',
        opacity: 0.96
      },
      {
        step: 3,
        kind: 'highlight',
        d: 'M 157 167 L 159 173 L 165 175 L 159 177 L 157 183 L 155 177 L 149 175 L 155 173 Z M 241 167 L 243 173 L 249 175 L 243 177 L 241 183 L 239 177 L 233 175 L 239 173 Z',
        fill: '#ffffff',
        opacity: 0.98
      },
      // Manga exclamation mark + pop lines on top-right
      {
        step: 3,
        kind: 'ink',
        d: 'M 314 54 L 326 56 L 318 96 L 312 95 Z',
        fill: '#1e293b',
        strokeWidth: 1.4
      },
      {
        step: 3,
        kind: 'ink',
        d: circlePath(314, 108, 4.8),
        fill: '#1e293b',
        strokeWidth: 1.4
      },
      {
        step: 3,
        kind: 'detail',
        d: 'M 336 62 L 352 50 M 342 80 L 360 76 M 336 98 L 352 106',
        strokeWidth: 2,
        opacity: 0.85
      },
      // Sparkle burst on top-left
      {
        step: 3,
        kind: 'detail',
        d: 'M 76 62 L 80 74 L 92 78 L 80 82 L 76 94 L 72 82 L 60 78 L 72 74 Z M 56 106 L 58 112 L 64 114 L 58 116 L 56 122 L 54 116 L 48 114 L 54 112 Z M 94 46 L 86 34 M 64 48 L 52 38',
        strokeWidth: 1.6,
        opacity: 0.88
      }
    ]
  },
  {
    id: 'n2-oreja-anatomica',
    levelId: 'nivel-2',
    order: 8,
    title: 'Orejitas de Gatito, Moño y Accesorios',
    subtitle: 'Vincha 3D abrazando la cabeza, orejitas simétricas con pelito y moño con pliegues',
    emoji: '🎀',
    category: 'rasgos',
    difficulty: 'Intermedio',
    durationMinutes: 11,
    materials: ['Lápiz HB y 2B', 'Lápiz 4B para pliegues', 'Goma con punta fina', 'Hoja de dibujo'],
    steps: [
      {
        title: 'Cabeza base y vincha abrazando en 3D',
        instruction:
          'Con HB dibujá la silueta suave de la cabeza y la línea central. Trazá la vincha como una cinta curva que abraza el volumen redondo de la cabeza (más ancha arriba y afinándose al girar hacia los costados).',
        tip: 'Los accesorios nunca se apoyan planos: siempre copian la curva 3D de la cabeza para verse reales.',
        action: 'suave'
      },
      {
        title: 'Orejitas de gatito simétricas y moño grande',
        instruction:
          'Sobre la vincha dibujá dos orejitas triangulares suaves a la misma altura, con su triángulo interno y mechoncitos de pelito. Al costado de la oreja derecha armá un moño grande con nudo central, dos lazos inflados y cintas cayendo.',
        tip: 'Usá el eje central de la cabeza para revisar que ambas orejitas midan igual y apunten simétricas hacia afuera.',
        action: 'normal'
      },
      {
        title: 'Pliegues del moño, sombras y pelito interno',
        instruction:
          'Con 4B oscurecé bien adentro de los lazos del moño (justo donde se arruga contra el nudo), marcá dos pliegues en cada lazo, sombreá el interior de las orejitas y la sombra de la vincha sobre el pelo.',
        tip: 'Esas sombritas oscuras bien pegadas al nudo son lo que hace que el moño parezca de tela suave en 3D.',
        action: 'firme'
      },
      {
        title: 'Hebillas de estrella y brillos de seda',
        instruction:
          'Agregá dos hebillas de estrellita prendidas en el flequillo izquierdo. Con goma sacá brillos suaves sobre los lazos del moño, la curva de la vincha y las puntas peluditas de las orejas.',
        tip: '¡Ahora podés combinar estas orejitas, moños y hebillas para diseñar tus propios personajes de Anime o Heartopia!',
        action: 'goma'
      }
    ],
    strokes: [
      // Step 0: head sphere, symmetry axis, ear triangle guides + stylish anime head silhouette & 3D headband
      { step: 0, kind: 'guide', d: circlePath(200, 192, 68), hideFromStep: 3 },
      {
        step: 0,
        kind: 'guide',
        d: 'M 200 26 L 200 286 M 126 154 L 122 46 L 184 124 M 274 154 L 278 46 L 216 124',
        hideFromStep: 3
      },
      // Anime head & framing hair silhouette (serene cute character so accessories shine)
      {
        step: 0,
        kind: 'ink',
        d: 'M 136 184 C 136 226, 156 258, 184 268 Q 200 274 216 268 C 244 258, 264 226, 264 184',
        strokeWidth: 2.2
      },
      {
        step: 0,
        kind: 'ink',
        d: 'M 122 268 C 110 222, 114 154, 146 130 M 278 268 C 290 222, 286 154, 254 130',
        strokeWidth: 2.2
      },
      // Silky swept anime bangs cleanly below the headband curve
      {
        step: 0,
        kind: 'ink',
        d: 'M 136 184 C 142 164, 154 150, 168 142 C 162 158, 166 170, 178 178 C 188 164, 198 150, 206 140 C 206 158, 214 170, 228 178 C 234 166, 238 154, 238 144 C 250 154, 260 166, 264 184',
        strokeWidth: 1.9
      },
      {
        step: 0,
        kind: 'detail',
        d: 'M 156 208 Q 170 198 184 208 M 216 208 Q 230 198 244 208 M 192 234 Q 200 241 208 234',
        strokeWidth: 1.9,
        opacity: 0.78
      },
      // 3D curved headband wrapping across the crown
      {
        step: 0,
        kind: 'ink',
        d: 'M 126 178 Q 200 100 274 178 M 134 184 Q 200 116 266 184',
        strokeWidth: 2.4
      },
      // Step 1: symmetrical fluffy cat ears with inner-ear tufts + big sculpted ribbon bow (opaque cream fill cleanly layers in 3D!)
      // Left cat ear (outer + inner + base fluff)
      {
        step: 1,
        kind: 'ink',
        d: 'M 128 154 C 114 114, 114 64, 128 46 C 146 56, 174 88, 184 124',
        strokeWidth: 2.5
      },
      {
        step: 1,
        kind: 'ink',
        d: 'M 136 140 C 128 110, 128 76, 134 64 C 146 74, 166 96, 172 122 L 160 120 L 156 130 L 146 128 Z',
        strokeWidth: 1.8
      },
      // Right cat ear (outer + inner + base fluff)
      {
        step: 1,
        kind: 'ink',
        d: 'M 272 154 C 286 114, 286 64, 272 46 C 254 56, 226 88, 216 124',
        strokeWidth: 2.5
      },
      {
        step: 1,
        kind: 'ink',
        d: 'M 264 140 C 272 110, 272 76, 266 64 C 254 74, 234 96, 228 122 L 240 120 L 244 130 L 254 128 Z',
        strokeWidth: 1.8
      },
      // Flowing notched ribbon tails (drawn first behind loops with paper fill so they cleanly occlude hair/headband)
      {
        step: 1,
        kind: 'ink',
        d: 'M 258 144 Q 252 180 244 214 L 258 204 L 268 218 Q 272 184 268 144 Z',
        fill: '#fffdf8',
        strokeWidth: 2.2
      },
      {
        step: 1,
        kind: 'ink',
        d: 'M 270 144 Q 290 176 312 208 L 296 204 L 290 220 Q 276 186 266 146 Z',
        fill: '#fffdf8',
        strokeWidth: 2.2
      },
      // Left & right puffy bow loops (paper fill cleanly hides the headband & ear base behind the bow!)
      {
        step: 1,
        kind: 'ink',
        d: 'M 256 134 C 232 98, 202 100, 206 124 C 210 144, 234 150, 256 142 Z',
        fill: '#fffdf8',
        strokeWidth: 2.4
      },
      {
        step: 1,
        kind: 'ink',
        d: 'M 272 134 C 306 112, 332 128, 322 154 C 312 174, 286 164, 270 144 Z',
        fill: '#fffdf8',
        strokeWidth: 2.4
      },
      // Center ribbon knot on top
      {
        step: 1,
        kind: 'ink',
        d: ellipsePath(264, 138, 11, 10),
        fill: '#fffdf8',
        strokeWidth: 2.3
      },
      // Step 2: 3D bow fold shadows, inner-ear shading, headband cast shadow & fluff/fold creases
      {
        step: 2,
        kind: 'shade',
        d: 'M 136 140 C 128 110, 128 76, 134 64 C 146 74, 166 96, 172 122 L 160 120 L 156 130 L 146 128 Z',
        fill: 'url(#g-tb-soft)',
        opacity: 0.58
      },
      {
        step: 2,
        kind: 'shade',
        d: 'M 264 114 C 272 94, 272 74, 266 64 C 254 74, 238 92, 230 110 Q 248 106 264 114 Z',
        fill: 'url(#g-tb-soft)',
        opacity: 0.58
      },
      {
        step: 2,
        kind: 'shade',
        d: 'M 134 184 Q 186 124 238 160 L 234 168 Q 186 136 138 192 Z',
        fill: '#334155',
        opacity: 0.34,
        soft: true
      },
      // Deep 3D occlusion inside bow loops near the knot + shadows on ribbon tails right under the knot
      {
        step: 2,
        kind: 'shade',
        d: 'M 252 134 Q 230 120 218 126 Q 230 142 252 140 Z M 275 135 Q 298 134 310 148 Q 292 162 273 144 Z',
        fill: '#0f172a',
        opacity: 0.58,
        soft: true
      },
      {
        step: 2,
        kind: 'shade',
        d: 'M 256 148 L 268 148 L 266 176 L 253 176 Z M 272 148 L 284 168 L 274 176 L 268 150 Z',
        fill: '#334155',
        opacity: 0.45,
        soft: true
      },
      // Bow fold lines & inner ear fluff wisps
      {
        step: 2,
        kind: 'detail',
        d: 'M 252 135 Q 234 124 220 122 M 252 140 Q 234 136 222 138 M 275 135 Q 296 130 308 136 M 274 141 Q 294 144 306 152',
        strokeWidth: 1.5,
        opacity: 0.82
      },
      {
        step: 2,
        kind: 'detail',
        d: 'M 140 132 Q 146 116 152 110 M 154 126 Q 160 112 164 106 M 258 108 Q 254 96 248 92 M 248 106 Q 242 96 238 92',
        strokeWidth: 1.3,
        opacity: 0.72
      },
      {
        step: 2,
        kind: 'shade',
        d: ellipsePath(156, 222, 11, 6) + ' ' + ellipsePath(244, 222, 11, 6),
        fill: '#f472b6',
        opacity: 0.24,
        soft: true
      },
      // Step 3: cute star hairclips on left bangs, silky ribbon highlights & floating sparkles
      {
        step: 3,
        kind: 'ink',
        d: 'M 140 152 L 144 161 L 154 162 L 146 168 L 148 178 L 140 172 L 132 178 L 134 168 L 126 162 L 136 161 Z',
        fill: '#fffdf8',
        strokeWidth: 2
      },
      {
        step: 3,
        kind: 'ink',
        d: 'M 122 180 L 125 186 L 132 187 L 127 191 L 128 198 L 122 194 L 116 198 L 117 191 L 112 187 L 119 186 Z',
        fill: '#fffdf8',
        strokeWidth: 1.8
      },
      {
        step: 3,
        kind: 'highlight',
        d: 'M 218 112 Q 234 110 246 122 M 286 126 Q 306 124 316 138 M 168 134 Q 200 114 230 132',
        strokeWidth: 4,
        opacity: 0.88,
        soft: true
      },
      {
        step: 3,
        kind: 'highlight',
        d: circlePath(262, 135, 3.5),
        fill: '#ffffff',
        opacity: 0.92
      },
      {
        step: 3,
        kind: 'detail',
        d: 'M 86 58 L 89 67 L 98 70 L 89 73 L 86 82 L 83 73 L 74 70 L 83 67 Z M 328 54 L 331 62 L 339 65 L 331 68 L 328 76 L 325 68 L 317 65 L 325 62 Z M 340 166 L 342 171 L 347 173 L 342 175 L 340 180 L 338 175 L 333 173 L 338 171 Z',
        strokeWidth: 1.5,
        opacity: 0.85
      }
    ]
  }
];
