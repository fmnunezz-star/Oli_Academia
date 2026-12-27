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
        title: 'Caja y óvalo guía',
        instruction: 'Trazá suave la caja rectangular, la cruz y el óvalo central.',
        action: 'suave'
      },
      {
        title: 'Arcos de pestañas',
        instruction: 'Dibujá el arco largo de arriba y la curvita suave de abajo.',
        tip: 'Dejar los costados apenas abiertos hace la mirada más dulce.',
        action: 'normal'
      },
      {
        title: 'Párpado y ceja',
        instruction: 'Trazá el pliegue fino del párpado y la ceja acompañando la curva.',
        action: 'normal'
      },
      {
        title: 'Iris y pestañitas',
        instruction: 'Contorneá el iris bajo el párpado y sumá pestañitas en las puntas.',
        tip: 'Tapar el borde superior del iris hace la mirada natural.',
        action: 'normal'
      },
      {
        title: 'Pestaña superior firme',
        instruction: 'Con 4B engrosá y rellená bien firme toda la pestaña superior.',
        action: 'firme'
      },
      {
        title: 'Degradado del iris',
        instruction: 'Sombreá el iris más oscuro arriba y agregá sombra bajo el párpado.',
        action: 'normal'
      },
      {
        title: 'Pupila y fibras',
        instruction: 'Pintá la pupila oscura al centro y trazá finas rayitas radiales.',
        action: 'firme'
      },
      {
        title: 'Media luna luminosa',
        instruction: 'Con goma sacá una media luna bien clarita en la base del iris.',
        tip: 'Oscuro arriba y luminoso abajo es el secreto del ojo brillante.',
        action: 'goma'
      },
      {
        title: 'Brillos y estrella',
        instruction: 'Levantá un brillo grande, uno chiquito y una estrellita adentro.',
        action: 'goma'
      },
      {
        title: 'Destellos mágicos',
        instruction: 'Terminá dibujando tres destellitos mágicos alrededor del ojo.',
        action: 'normal'
      }
    ],
    strokes: [
      // Step 0: proportion box, crosshair & iris guide
      {
        step: 0,
        kind: 'guide',
        d: 'M 72 86 L 328 86 L 328 228 L 72 228 Z M 58 156 L 342 156 M 202 62 L 202 246',
        hideFromStep: 8
      },
      { step: 0, kind: 'guide', d: ellipsePath(202, 160, 62, 64), hideFromStep: 8 },
      // Step 1: upper & lower lash curves
      {
        step: 1,
        kind: 'ink',
        d: 'M 84 156 C 108 106, 156 84, 210 88 C 262 92, 298 114, 328 144',
        strokeWidth: 2.8
      },
      {
        step: 1,
        kind: 'ink',
        d: 'M 122 214 Q 204 234 292 202',
        strokeWidth: 2
      },
      // Step 2: eyelid fold & delicate anime brow
      {
        step: 2,
        kind: 'ink',
        d: 'M 106 94 C 154 56, 248 58, 306 100',
        strokeWidth: 1.7
      },
      {
        step: 2,
        kind: 'ink',
        d: 'M 86 64 Q 194 26 322 64',
        strokeWidth: 2.4
      },
      // Step 3: tucked oval iris + outer & lower lash tips
      {
        step: 3,
        kind: 'ink',
        d: 'M 148 114 C 134 152, 142 216, 202 222 C 262 216, 270 152, 256 114 Q 202 98 148 114 Z',
        strokeWidth: 2.2
      },
      {
        step: 3,
        kind: 'ink',
        d: 'M 284 114 Q 306 94 324 92 M 302 126 Q 324 112 340 112 M 316 138 Q 336 132 348 136',
        strokeWidth: 2.2
      },
      {
        step: 3,
        kind: 'detail',
        d: 'M 252 214 Q 260 226 266 230 M 224 222 Q 230 234 234 238 M 186 224 Q 186 234 188 238',
        strokeWidth: 1.5,
        opacity: 0.78
      },
      // Step 5: top-to-bottom iris gradient & sclera shadow (kept before bold upper lash for clean layering)
      {
        step: 5,
        kind: 'shade',
        d: 'M 148 114 C 134 152, 142 216, 202 222 C 262 216, 270 152, 256 114 Q 202 98 148 114 Z',
        fill: 'url(#g-iris)',
        opacity: 0.88
      },
      {
        step: 5,
        kind: 'shade',
        d: 'M 148 114 Q 202 98 256 114 C 264 138, 262 156, 254 174 Q 202 156 150 174 C 142 156, 140 138, 148 114 Z',
        fill: 'url(#g-tb-soft)',
        opacity: 0.9
      },
      {
        step: 5,
        kind: 'shade',
        d: 'M 94 154 Q 124 114 150 112 L 144 146 Q 118 148 94 154 Z M 256 114 Q 286 122 310 148 Q 284 150 260 144 Z',
        fill: '#64748b',
        opacity: 0.28,
        soft: true
      },
      // Step 6: deep pupil
      {
        step: 6,
        kind: 'ink',
        d: ellipsePath(202, 162, 20, 24),
        fill: '#0f172a',
        strokeWidth: 0.8
      },
      // Step 4: bold filled upper lash
      {
        step: 4,
        kind: 'ink',
        d: 'M 80 158 C 102 104, 154 78, 212 82 C 266 86, 304 112, 334 144 C 316 148, 304 146, 294 140 C 274 114, 242 102, 204 102 C 158 102, 118 118, 88 160 Z',
        fill: '#0f172a',
        strokeWidth: 0.7
      },
      // Step 6: iris fibers
      {
        step: 6,
        kind: 'detail',
        d: 'M 162 178 L 178 170 M 174 200 L 188 184 M 188 210 L 195 190 M 202 214 L 202 190 M 216 210 L 209 190 M 230 200 L 216 184 M 242 178 L 226 170',
        strokeWidth: 1.2,
        opacity: 0.55
      },
      // Step 7: luminous crescent lower glow
      {
        step: 7,
        kind: 'highlight',
        d: 'M 158 188 Q 202 224 246 188 Q 202 206 158 188 Z',
        fill: '#ffffff',
        opacity: 0.92,
        soft: true
      },
      {
        step: 7,
        kind: 'highlight',
        d: 'M 174 202 Q 202 216 230 202',
        strokeWidth: 2.6,
        opacity: 0.85
      },
      // Step 8: double specular catchlights & inner star
      {
        step: 8,
        kind: 'highlight',
        d: ellipsePath(168, 136, 16, 13),
        fill: '#ffffff',
        opacity: 0.98
      },
      {
        step: 8,
        kind: 'highlight',
        d: circlePath(236, 184, 8),
        fill: '#ffffff',
        opacity: 0.96
      },
      {
        step: 8,
        kind: 'highlight',
        d: 'M 228 122 L 231 131 L 240 134 L 231 137 L 228 146 L 225 137 L 216 134 L 225 131 Z',
        fill: '#ffffff',
        opacity: 0.98
      },
      {
        step: 8,
        kind: 'highlight',
        d: circlePath(184, 154, 3.4),
        fill: '#ffffff',
        opacity: 0.95
      },
      // Step 9: outer magic sparkles
      {
        step: 9,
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
        title: 'Círculo y cruz guía',
        instruction: 'Trazá el círculo base, la cruz central y la línea de la boca.',
        action: 'suave'
      },
      {
        title: 'Carita y cuello',
        instruction: 'Dibujá las mejillas suaves, el mentón, las orejas y el cuello.',
        action: 'normal'
      },
      {
        title: 'Pelo y flequillo',
        instruction: 'Armá el pelo bob rodeando la cabeza y los mechones del flequillo.',
        action: 'normal'
      },
      {
        title: 'Ojos felices (^ ^)',
        instruction: 'Dibujá los dos arcos felices bien marcados con una pestañita afuera.',
        action: 'firme'
      },
      {
        title: 'Cejas y naricita',
        instruction: 'Sumá cejas relajadas, rayitas bajo los ojos y la naricita mínima.',
        tip: 'En anime un toquecito corto y una sombrita ya marcan la nariz.',
        action: 'normal'
      },
      {
        title: 'Sonrisa abierta',
        instruction: 'Trazá una sonrisa abierta en forma de "D" acostada y la lengua.',
        action: 'normal'
      },
      {
        title: 'Fondo y lengua',
        instruction: 'Sombreá oscuro el fondo de la boca y más clarito la lengua.',
        tip: 'Dejar la lengua clara hace la sonrisa mucho más expresiva.',
        action: 'firme'
      },
      {
        title: 'Sombras del pelo',
        instruction: 'Sombreá bajo el mentón, atrás del pelo y sumá líneas de mechones.',
        action: 'firme'
      },
      {
        title: 'Rubor con rayitas',
        instruction: 'Pintá dos óvalos suaves de rubor y trazá 4 rayitas diagonales.',
        tip: 'Las rayitas diagonales son el clásico truco del rubor kawaii.',
        action: 'normal'
      },
      {
        title: 'Brillos y destellos',
        instruction: 'Sacá puntitos de luz y brillo en el pelo, y sumá destellitos.',
        action: 'goma'
      }
    ],
    strokes: [
      // Step 0: head guide circle & cross
      { step: 0, kind: 'guide', d: circlePath(200, 130, 74), hideFromStep: 8 },
      {
        step: 0,
        kind: 'guide',
        d: 'M 200 32 L 200 264 M 114 152 L 286 152 M 146 190 L 254 190',
        hideFromStep: 8
      },
      // Step 1: cute anime face contour, ears & neck
      {
        step: 1,
        kind: 'ink',
        d: 'M 128 134 C 126 178, 144 218, 178 234 Q 200 244 222 234 C 256 218, 274 178, 272 134',
        strokeWidth: 2.3
      },
      {
        step: 1,
        kind: 'ink',
        d: 'M 127 148 C 114 148, 114 176, 129 180 M 273 148 C 286 148, 286 176, 271 180',
        strokeWidth: 2
      },
      {
        step: 1,
        kind: 'ink',
        d: 'M 184 238 L 182 268 M 216 238 L 218 268 M 148 282 Q 178 262 200 272 Q 222 262 252 282',
        strokeWidth: 2
      },
      // Step 2: outer bob hair silhouette & parted bangs
      {
        step: 2,
        kind: 'ink',
        d: 'M 120 218 C 102 162, 108 66, 152 44 Q 200 24 248 44 C 292 66, 298 162, 280 218 C 272 232, 256 236, 246 226 M 120 218 C 128 232, 144 236, 154 226',
        strokeWidth: 2.3
      },
      {
        step: 2,
        kind: 'ink',
        d: 'M 126 140 C 128 106, 140 82, 156 70 C 148 88, 146 102, 152 112 C 164 96, 178 78, 192 66 C 184 88, 186 104, 196 112 C 206 98, 212 80, 214 66 C 222 86, 232 102, 246 112 C 246 98, 244 84, 240 70 C 258 84, 270 106, 274 140',
        strokeWidth: 2
      },
      // Step 3: happy upturned ^ ^ eyes & lash flicks
      {
        step: 3,
        kind: 'ink',
        d: 'M 138 158 Q 164 126 188 158 Q 164 138 138 158 Z',
        fill: '#0f172a',
        strokeWidth: 1.2
      },
      {
        step: 3,
        kind: 'ink',
        d: 'M 212 158 Q 236 126 262 158 Q 236 138 212 158 Z',
        fill: '#0f172a',
        strokeWidth: 1.2
      },
      {
        step: 3,
        kind: 'ink',
        d: 'M 142 153 L 132 146 M 258 153 L 268 146',
        strokeWidth: 2.2
      },
      // Step 4: relaxed brows, cheek lift hints & tiny cute nose accent
      {
        step: 4,
        kind: 'ink',
        d: 'M 148 126 Q 166 118 184 125 M 216 125 Q 234 118 252 126',
        strokeWidth: 2
      },
      {
        step: 4,
        kind: 'detail',
        d: 'M 148 164 Q 164 159 180 164 M 220 164 Q 236 159 252 164',
        strokeWidth: 1.2,
        opacity: 0.52
      },
      {
        step: 4,
        kind: 'ink',
        d: 'M 199 169 L 201 174',
        strokeWidth: 2
      },
      {
        step: 4,
        kind: 'shade',
        d: ellipsePath(204, 173, 4, 2.5),
        fill: '#64748b',
        opacity: 0.35,
        soft: true
      },
      // Step 6: interior mouth & tongue fills (kept before Step 5 ink for clean outlines)
      {
        step: 6,
        kind: 'shade',
        d: 'M 176 190 Q 200 186 224 190 C 224 214, 214 224, 200 224 C 186 224, 176 214, 176 190 Z',
        fill: '#334155',
        opacity: 0.72
      },
      {
        step: 6,
        kind: 'shade',
        d: 'M 183 212 Q 200 202 217 212 Q 208 223 200 223 Q 192 223 183 212 Z',
        fill: '#f472b6',
        opacity: 0.58
      },
      // Step 5: open anime D-smile & tongue line
      {
        step: 5,
        kind: 'ink',
        d: 'M 174 189 Q 200 185 226 189 M 176 190 C 176 214, 186 224, 200 224 C 214 224, 224 214, 224 190',
        strokeWidth: 2.3
      },
      {
        step: 5,
        kind: 'detail',
        d: 'M 184 212 Q 200 204 216 212',
        strokeWidth: 1.3,
        opacity: 0.7
      },
      // Step 7: clean hair/neck shading & flow lines
      {
        step: 7,
        kind: 'shade',
        d: 'M 184 238 Q 200 250 216 238 L 217 254 Q 200 260 183 254 Z',
        fill: '#475569',
        opacity: 0.36,
        soft: true
      },
      {
        step: 7,
        kind: 'shade',
        d: 'M 122 184 C 128 206, 138 220, 152 228 C 138 232, 126 226, 120 216 Z M 278 184 C 272 206, 262 220, 248 228 C 262 232, 274 226, 280 216 Z',
        fill: '#334155',
        opacity: 0.36,
        soft: true
      },
      {
        step: 7,
        kind: 'detail',
        d: 'M 136 62 Q 124 88 120 120 M 264 62 Q 276 88 280 120',
        strokeWidth: 1.2,
        opacity: 0.45
      },
      // Step 8: kawaii rosy blush ovals & diagonal hatch marks
      {
        step: 8,
        kind: 'shade',
        d: ellipsePath(146, 178, 19, 10) + ' ' + ellipsePath(254, 178, 19, 10),
        fill: '#f472b6',
        opacity: 0.3,
        soft: true
      },
      {
        step: 8,
        kind: 'detail',
        d: 'M 132 182 L 139 173 M 140 183 L 147 173 M 148 183 L 155 173 M 156 182 L 162 174 M 238 182 L 245 173 M 246 183 L 253 173 M 254 183 L 261 173 M 262 182 L 268 174',
        strokeWidth: 1.4,
        opacity: 0.72
      },
      // Step 9: cheek glints, crown hair shine & floating sparkles
      {
        step: 9,
        kind: 'highlight',
        d: circlePath(142, 172, 3.2) + ' ' + circlePath(258, 172, 3.2),
        fill: '#ffffff',
        opacity: 0.92
      },
      {
        step: 9,
        kind: 'highlight',
        d: 'M 156 60 Q 200 46 244 60',
        strokeWidth: 5,
        opacity: 0.72,
        soft: true
      },
      {
        step: 9,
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
        title: 'Óvalo y cruz baja',
        instruction: 'Trazá un óvalo ancho para la cabeza y la línea de ojos bien baja.',
        tip: 'Ojos bien abajo y mejillas gorditas son el secreto chibi.',
        action: 'suave'
      },
      {
        title: 'Mejillas y pelo',
        instruction: 'Contorneá las mejillas redonditas, el pelo y el mechoncito arriba.',
        action: 'normal'
      },
      {
        title: 'Flequillo y hombros',
        instruction: 'Dibujá el flequillo arriba de la frente y el cuello del buzo.',
        action: 'normal'
      },
      {
        title: 'Manitos arriba',
        instruction: 'Sumá dos manitos chibi levantadas junto a las mejillas y sus puños.',
        action: 'normal'
      },
      {
        title: 'Cejas altas y ojos',
        instruction: 'Levantá bien las cejas y dibujá dos ojos ovalados súper abiertos.',
        tip: 'Subir las cejas bien alto muestra asombro al instante.',
        action: 'normal'
      },
      {
        title: 'Nariz y boquita "o"',
        instruction: 'Agregá un puntito de nariz y una boquita sorprendida en "o".',
        action: 'normal'
      },
      {
        title: 'Iris y pupilas',
        instruction: 'Rellená los ojos más oscuros arriba y pintá bien negras las pupilas.',
        action: 'firme'
      },
      {
        title: 'Sombras y rubor',
        instruction: 'Sombreá la boca y bajo el mentón, y sumá el rubor con rayitas.',
        action: 'normal'
      },
      {
        title: 'Brillos principales',
        instruction: 'Con goma sacá la media luna inferior y un brillo gigante por ojo.',
        action: 'goma'
      },
      {
        title: 'Estrellitas interiores',
        instruction: 'Sumá el brillito chico abajo y una estrellita adentro de cada ojo.',
        action: 'goma'
      },
      {
        title: 'Símbolos manga (¡!)',
        instruction: 'Dibujá el signo "!" a la derecha y chispas manga a la izquierda.',
        tip: 'Los símbolos manga alrededor multiplican cualquier emoción.',
        action: 'firme'
      }
    ],
    strokes: [
      // Step 0: wide chibi oval guide & low eye line
      { step: 0, kind: 'guide', d: ellipsePath(200, 144, 82, 72), hideFromStep: 9 },
      {
        step: 0,
        kind: 'guide',
        d: 'M 200 48 L 200 252 M 108 162 L 292 162',
        hideFromStep: 9
      },
      // Step 1: squishy chibi head, hair dome & ahoge
      {
        step: 1,
        kind: 'ink',
        d: 'M 122 140 C 114 184, 138 220, 200 222 C 262 220, 286 184, 278 140',
        strokeWidth: 2.4
      },
      {
        step: 1,
        kind: 'ink',
        d: 'M 114 166 C 102 124, 114 62, 162 48 Q 200 38 238 48 C 286 62, 298 124, 286 166',
        strokeWidth: 2.3
      },
      {
        step: 1,
        kind: 'ink',
        d: 'M 196 44 Q 206 20 224 30 Q 208 34 206 46',
        strokeWidth: 2.2
      },
      // Step 2: parted chibi bangs & cozy sweater neckline
      {
        step: 2,
        kind: 'ink',
        d: 'M 120 134 C 122 104, 134 80, 152 68 C 146 80, 146 88, 154 94 C 168 82, 184 70, 200 64 C 194 78, 198 88, 206 94 C 216 84, 224 74, 232 66 C 238 80, 244 88, 252 94 C 254 84, 254 76, 250 68 C 268 80, 278 104, 280 134',
        strokeWidth: 2
      },
      {
        step: 2,
        kind: 'ink',
        d: 'M 150 222 Q 154 252 152 276 M 250 222 Q 246 252 248 276 M 156 244 Q 200 262 244 244',
        strokeWidth: 2
      },
      // Step 3: raised chibi mitten-hands & sweater cuffs
      {
        step: 3,
        kind: 'ink',
        d: 'M 122 252 C 106 242, 104 218, 118 210 C 128 204, 140 212, 142 224 C 148 222, 154 228, 150 238 C 146 248, 134 256, 122 252 Z',
        fill: '#fffdf8',
        strokeWidth: 2.2
      },
      {
        step: 3,
        kind: 'ink',
        d: 'M 118 250 L 114 274 M 144 246 L 146 274',
        strokeWidth: 2
      },
      {
        step: 3,
        kind: 'ink',
        d: 'M 278 252 C 294 242, 296 218, 282 210 C 272 204, 260 212, 258 224 C 252 222, 246 228, 250 238 C 254 248, 266 256, 278 252 Z',
        fill: '#fffdf8',
        strokeWidth: 2.2
      },
      {
        step: 3,
        kind: 'ink',
        d: 'M 282 250 L 286 274 M 256 246 L 254 274',
        strokeWidth: 2
      },
      // Step 4: high arched eyebrows & super wide oval eyes
      {
        step: 4,
        kind: 'ink',
        d: 'M 140 116 Q 158 100 176 114 M 224 114 Q 242 100 260 116',
        strokeWidth: 2.3
      },
      {
        step: 4,
        kind: 'ink',
        d: ellipsePath(158, 162, 21, 26) + ' ' + ellipsePath(242, 162, 21, 26),
        strokeWidth: 2.4
      },
      {
        step: 4,
        kind: 'ink',
        d: 'M 134 154 Q 158 126 182 150 Q 158 137 134 154 Z M 218 150 Q 242 126 266 154 Q 242 137 218 150 Z',
        fill: '#0f172a',
        strokeWidth: 1
      },
      {
        step: 4,
        kind: 'ink',
        d: 'M 137 150 L 128 144 M 263 150 L 272 144',
        strokeWidth: 2
      },
      // Step 5: dot nose & surprised "o" mouth
      {
        step: 5,
        kind: 'ink',
        d: circlePath(200, 178, 1.8),
        fill: '#1e293b',
        strokeWidth: 1
      },
      {
        step: 5,
        kind: 'ink',
        d: ellipsePath(200, 199, 11, 13),
        strokeWidth: 2.4
      },
      // Step 6: glossy starry-eye shading & pupils
      {
        step: 6,
        kind: 'shade',
        d: ellipsePath(158, 162, 19.5, 24.5) + ' ' + ellipsePath(242, 162, 19.5, 24.5),
        fill: 'url(#g-iris)',
        opacity: 0.92
      },
      {
        step: 6,
        kind: 'shade',
        d: 'M 139 158 A 19.5 24 0 0 1 177 158 Q 158 166 139 158 Z M 223 158 A 19.5 24 0 0 1 261 158 Q 242 166 223 158 Z',
        fill: '#0f172a',
        opacity: 0.65
      },
      {
        step: 6,
        kind: 'ink',
        d: ellipsePath(158, 164, 8, 10) + ' ' + ellipsePath(242, 164, 8, 10),
        fill: '#0f172a',
        strokeWidth: 0.6
      },
      // Step 7: surprised "o" cavity, blush & chin shadow
      {
        step: 7,
        kind: 'shade',
        d: ellipsePath(200, 199, 9.5, 11.5),
        fill: '#334155',
        opacity: 0.68
      },
      {
        step: 7,
        kind: 'shade',
        d: ellipsePath(128, 188, 13, 8) + ' ' + ellipsePath(272, 188, 13, 8),
        fill: '#f472b6',
        opacity: 0.28,
        soft: true
      },
      {
        step: 7,
        kind: 'shade',
        d: 'M 164 222 Q 200 238 236 222 L 236 238 Q 200 248 164 238 Z',
        fill: '#475569',
        opacity: 0.34,
        soft: true
      },
      {
        step: 7,
        kind: 'detail',
        d: 'M 122 191 L 127 185 M 129 191 L 134 185 M 266 191 L 271 185 M 273 191 L 278 185',
        strokeWidth: 1.2,
        opacity: 0.65
      },
      // Step 8: luminous lower crescents & giant white catchlights
      {
        step: 8,
        kind: 'highlight',
        d: 'M 145 178 Q 158 188 171 178 Q 158 184 145 178 Z M 229 178 Q 242 188 255 178 Q 242 184 229 178 Z',
        fill: '#ffffff',
        opacity: 0.85,
        soft: true
      },
      {
        step: 8,
        kind: 'highlight',
        d: circlePath(150, 150, 6.8) + ' ' + circlePath(234, 150, 6.8),
        fill: '#ffffff',
        opacity: 0.98
      },
      // Step 9: lower catchlights & inner eye stars
      {
        step: 9,
        kind: 'highlight',
        d: circlePath(168, 174, 3.8) + ' ' + circlePath(252, 174, 3.8),
        fill: '#ffffff',
        opacity: 0.96
      },
      {
        step: 9,
        kind: 'highlight',
        d: 'M 157 167 L 159 173 L 165 175 L 159 177 L 157 183 L 155 177 L 149 175 L 155 173 Z M 241 167 L 243 173 L 249 175 L 243 177 L 241 183 L 239 177 L 233 175 L 239 173 Z',
        fill: '#ffffff',
        opacity: 0.98
      },
      // Step 10: manga exclamation mark, pop lines & sparkle burst
      {
        step: 10,
        kind: 'ink',
        d: 'M 314 54 L 326 56 L 318 96 L 312 95 Z',
        fill: '#1e293b',
        strokeWidth: 1.4
      },
      {
        step: 10,
        kind: 'ink',
        d: circlePath(314, 108, 4.8),
        fill: '#1e293b',
        strokeWidth: 1.4
      },
      {
        step: 10,
        kind: 'detail',
        d: 'M 336 62 L 352 50 M 342 80 L 360 76 M 336 98 L 352 106',
        strokeWidth: 2,
        opacity: 0.85
      },
      {
        step: 10,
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
        title: 'Guías de cabeza',
        instruction: 'Trazá el círculo base, el eje central y los triángulos de orejas.',
        action: 'suave'
      },
      {
        title: 'Carita y pelo',
        instruction: 'Contorneá la carita, el pelo, el flequillo y una expresión dulce.',
        action: 'normal'
      },
      {
        title: 'Vincha curva 3D',
        instruction: 'Trazá la vincha abrazando la curva de la cabeza, más fina al borde.',
        tip: 'Los accesorios siempre siguen la curva 3D de la cabeza.',
        action: 'normal'
      },
      {
        title: 'Orejita izquierda',
        instruction: 'Dibujá la orejita izquierda sobre la vincha con su centro peludito.',
        action: 'normal'
      },
      {
        title: 'Orejita derecha',
        instruction: 'Repetí la orejita derecha bien simétrica usando el eje central.',
        action: 'normal'
      },
      {
        title: 'Cintas del moño',
        instruction: 'Al costado derecho dibujá dos cintas cayendo con puntas en V.',
        action: 'normal'
      },
      {
        title: 'Lazos y nudo',
        instruction: 'Armá los dos lazos inflados del moño y cerrá con el nudo central.',
        action: 'normal'
      },
      {
        title: 'Sombra en orejas',
        instruction: 'Sombreá el interior de las orejitas, los pelitos y bajo la vincha.',
        action: 'normal'
      },
      {
        title: 'Pliegues 3D del moño',
        instruction: 'Con 4B oscurecé los pliegues junto al nudo y sumá un rubor suave.',
        tip: 'Oscurecer bien cerca del nudo hace que la tela parezca 3D.',
        action: 'firme'
      },
      {
        title: 'Hebillas de estrella',
        instruction: 'Prendé dos hebillas de estrellita en el flequillo izquierdo.',
        action: 'normal'
      },
      {
        title: 'Brillos y destellos',
        instruction: 'Levantá brillos de seda en el moño y vincha, y sumá destellitos.',
        action: 'goma'
      }
    ],
    strokes: [
      // Step 0: head sphere, symmetry axis & ear triangle guides
      { step: 0, kind: 'guide', d: circlePath(200, 192, 68), hideFromStep: 9 },
      {
        step: 0,
        kind: 'guide',
        d: 'M 200 26 L 200 286 M 126 154 L 122 46 L 184 124 M 274 154 L 278 46 L 216 124',
        hideFromStep: 9
      },
      // Step 1: anime head, framing hair, bangs & serene face
      {
        step: 1,
        kind: 'ink',
        d: 'M 136 184 C 136 226, 156 258, 184 268 Q 200 274 216 268 C 244 258, 264 226, 264 184',
        strokeWidth: 2.2
      },
      {
        step: 1,
        kind: 'ink',
        d: 'M 122 268 C 110 222, 114 154, 146 130 M 278 268 C 290 222, 286 154, 254 130',
        strokeWidth: 2.2
      },
      {
        step: 1,
        kind: 'ink',
        d: 'M 136 184 C 142 164, 154 150, 168 142 C 162 158, 166 170, 178 178 C 188 164, 198 150, 206 140 C 206 158, 214 170, 228 178 C 234 166, 238 154, 238 144 C 250 154, 260 166, 264 184',
        strokeWidth: 1.9
      },
      {
        step: 1,
        kind: 'detail',
        d: 'M 156 208 Q 170 198 184 208 M 216 208 Q 230 198 244 208 M 192 234 Q 200 241 208 234',
        strokeWidth: 1.9,
        opacity: 0.78
      },
      // Step 2: 3D curved headband wrapping across the crown
      {
        step: 2,
        kind: 'ink',
        d: 'M 126 178 Q 200 100 274 178 M 134 184 Q 200 116 266 184',
        strokeWidth: 2.4
      },
      // Step 3: left cat ear (outer + inner + base fluff)
      {
        step: 3,
        kind: 'ink',
        d: 'M 128 154 C 114 114, 114 64, 128 46 C 146 56, 174 88, 184 124',
        strokeWidth: 2.5
      },
      {
        step: 3,
        kind: 'ink',
        d: 'M 136 140 C 128 110, 128 76, 134 64 C 146 74, 166 96, 172 122 L 160 120 L 156 130 L 146 128 Z',
        strokeWidth: 1.8
      },
      // Step 4: right cat ear (outer + inner + base fluff)
      {
        step: 4,
        kind: 'ink',
        d: 'M 272 154 C 286 114, 286 64, 272 46 C 254 56, 226 88, 216 124',
        strokeWidth: 2.5
      },
      {
        step: 4,
        kind: 'ink',
        d: 'M 264 140 C 272 110, 272 76, 266 64 C 254 74, 234 96, 228 122 L 240 120 L 244 130 L 254 128 Z',
        strokeWidth: 1.8
      },
      // Step 5: flowing notched ribbon tails
      {
        step: 5,
        kind: 'ink',
        d: 'M 258 144 Q 252 180 244 214 L 258 204 L 268 218 Q 272 184 268 144 Z',
        fill: '#fffdf8',
        strokeWidth: 2.2
      },
      {
        step: 5,
        kind: 'ink',
        d: 'M 270 144 Q 290 176 312 208 L 296 204 L 290 220 Q 276 186 266 146 Z',
        fill: '#fffdf8',
        strokeWidth: 2.2
      },
      // Step 6: puffy bow loops & center knot
      {
        step: 6,
        kind: 'ink',
        d: 'M 256 134 C 232 98, 202 100, 206 124 C 210 144, 234 150, 256 142 Z',
        fill: '#fffdf8',
        strokeWidth: 2.4
      },
      {
        step: 6,
        kind: 'ink',
        d: 'M 272 134 C 306 112, 332 128, 322 154 C 312 174, 286 164, 270 144 Z',
        fill: '#fffdf8',
        strokeWidth: 2.4
      },
      {
        step: 6,
        kind: 'ink',
        d: ellipsePath(264, 138, 11, 10),
        fill: '#fffdf8',
        strokeWidth: 2.3
      },
      // Step 7: inner-ear shading & headband cast shadow
      {
        step: 7,
        kind: 'shade',
        d: 'M 136 140 C 128 110, 128 76, 134 64 C 146 74, 166 96, 172 122 L 160 120 L 156 130 L 146 128 Z',
        fill: 'url(#g-tb-soft)',
        opacity: 0.58
      },
      {
        step: 7,
        kind: 'shade',
        d: 'M 264 114 C 272 94, 272 74, 266 64 C 254 74, 238 92, 230 110 Q 248 106 264 114 Z',
        fill: 'url(#g-tb-soft)',
        opacity: 0.58
      },
      {
        step: 7,
        kind: 'shade',
        d: 'M 134 184 Q 186 124 238 160 L 234 168 Q 186 136 138 192 Z',
        fill: '#334155',
        opacity: 0.34,
        soft: true
      },
      // Step 8: 3D bow occlusion, tail shadows & fold creases
      {
        step: 8,
        kind: 'shade',
        d: 'M 252 134 Q 230 120 218 126 Q 230 142 252 140 Z M 275 135 Q 298 134 310 148 Q 292 162 273 144 Z',
        fill: '#0f172a',
        opacity: 0.58,
        soft: true
      },
      {
        step: 8,
        kind: 'shade',
        d: 'M 256 148 L 268 148 L 266 176 L 253 176 Z M 272 148 L 284 168 L 274 176 L 268 150 Z',
        fill: '#334155',
        opacity: 0.45,
        soft: true
      },
      {
        step: 8,
        kind: 'detail',
        d: 'M 252 135 Q 234 124 220 122 M 252 140 Q 234 136 222 138 M 275 135 Q 296 130 308 136 M 274 141 Q 294 144 306 152',
        strokeWidth: 1.5,
        opacity: 0.82
      },
      // Step 7: inner ear fluff wisps
      {
        step: 7,
        kind: 'detail',
        d: 'M 140 132 Q 146 116 152 110 M 154 126 Q 160 112 164 106 M 258 108 Q 254 96 248 92 M 248 106 Q 242 96 238 92',
        strokeWidth: 1.3,
        opacity: 0.72
      },
      // Step 8: soft cheek blush
      {
        step: 8,
        kind: 'shade',
        d: ellipsePath(156, 222, 11, 6) + ' ' + ellipsePath(244, 222, 11, 6),
        fill: '#f472b6',
        opacity: 0.24,
        soft: true
      },
      // Step 9: star hairclips on left bangs
      {
        step: 9,
        kind: 'ink',
        d: 'M 140 152 L 144 161 L 154 162 L 146 168 L 148 178 L 140 172 L 132 178 L 134 168 L 126 162 L 136 161 Z',
        fill: '#fffdf8',
        strokeWidth: 2
      },
      {
        step: 9,
        kind: 'ink',
        d: 'M 122 180 L 125 186 L 132 187 L 127 191 L 128 198 L 122 194 L 116 198 L 117 191 L 112 187 L 119 186 Z',
        fill: '#fffdf8',
        strokeWidth: 1.8
      },
      // Step 10: silky ribbon highlights & floating sparkles
      {
        step: 10,
        kind: 'highlight',
        d: 'M 218 112 Q 234 110 246 122 M 286 126 Q 306 124 316 138 M 168 134 Q 200 114 230 132',
        strokeWidth: 4,
        opacity: 0.88,
        soft: true
      },
      {
        step: 10,
        kind: 'highlight',
        d: circlePath(262, 135, 3.5),
        fill: '#ffffff',
        opacity: 0.92
      },
      {
        step: 10,
        kind: 'detail',
        d: 'M 86 58 L 89 67 L 98 70 L 89 73 L 86 82 L 83 73 L 74 70 L 83 67 Z M 328 54 L 331 62 L 339 65 L 331 68 L 328 76 L 325 68 L 317 65 L 325 62 Z M 340 166 L 342 171 L 347 173 L 342 175 L 340 180 L 338 175 L 333 173 L 338 171 Z',
        strokeWidth: 1.5,
        opacity: 0.85
      }
    ]
  }
];
