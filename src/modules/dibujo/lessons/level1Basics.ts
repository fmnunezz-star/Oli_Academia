import type { DrawingLesson } from '../types';
import { circlePath, ellipsePath } from './svgHelpers';

export const LEVEL_1_LESSONS: DrawingLesson[] = [
  {
    id: 'n1-escala-tonal-esfera',
    levelId: 'nivel-1',
    order: 1,
    title: 'Esfera de Cristal Gatito (Luz y Sombra)',
    subtitle: 'Escala de 5 tonos (HB → 6B), luz reflejada y brillo de cristal con orejitas',
    emoji: '🔮',
    category: 'fundamentos',
    difficulty: 'Base',
    durationMinutes: 10,
    materials: ['Lápices HB, 2B y 4B/6B', 'Goma blanca o moldeable', 'Papel tissue o difumino', 'Hoja de dibujo'],
    steps: [
      {
        title: 'Círculo y luz guía',
        instruction: 'Trazá el círculo base, su cruz central y las flechas de luz.',
        tip: 'Usá lápiz HB suave así las guías se borran fácil.',
        action: 'suave'
      },
      {
        title: 'Orejitas y mesa',
        instruction: 'Dibujá las dos orejitas redondeadas y la línea de la mesa.',
        action: 'normal'
      },
      {
        title: 'Escala de 5 tonos',
        instruction: 'Dibujá la barra arriba y pintá los tonos de claro a oscuro.',
        tip: 'Dejá el primer casillero blanco y apretá más hacia la derecha.',
        action: 'normal'
      },
      {
        title: 'Sombra base suave',
        instruction: 'Marcá la curva donde termina la luz y sombreá suave esfera y orejas.',
        action: 'normal'
      },
      {
        title: 'Sombra de núcleo',
        instruction: 'Con 4B oscurecé la banda más profunda en el lado derecho.',
        tip: 'Dejá el borde abajo apenas claro para la luz reflejada.',
        action: 'firme'
      },
      {
        title: 'Sombra en la mesa',
        instruction: 'Sombreá la sombra proyectada, bien oscura justo bajo la base.',
        action: 'firme'
      },
      {
        title: 'Ojitos y orejas',
        instruction: 'Sumá el centro de las orejas, los ojitos felices (^ ^) y el rubor.',
        action: 'normal'
      },
      {
        title: 'Nariz, boca y bigotes',
        instruction: 'Agregá la naricita, la boquita en forma de "ω" y los bigotes.',
        action: 'normal'
      },
      {
        title: 'Contorno y brillos',
        instruction: 'Repasá el borde de la esfera y levantá los brillos con la goma.',
        action: 'goma'
      },
      {
        title: 'Estrellitas mágicas',
        instruction: 'Terminá decorando con estrellitas mágicas y puntitos alrededor.',
        action: 'normal'
      }
    ],
    strokes: [
      // 5-value scale box (Step 2)
      {
        step: 2,
        kind: 'ink',
        d: 'M 80 18 L 320 18 L 320 40 L 80 40 Z M 128 18 L 128 40 M 176 18 L 176 40 M 224 18 L 224 40 M 272 18 L 272 40',
        strokeWidth: 1.3,
        opacity: 0.78
      },
      // Step 0: circle guide, cross axes & light rays
      { step: 0, kind: 'guide', d: circlePath(196, 174, 68), hideFromStep: 8 },
      { step: 0, kind: 'guide', d: 'M 196 106 L 196 242 M 128 174 L 264 174', hideFromStep: 6 },
      {
        step: 0,
        kind: 'guide',
        d: 'M 48 70 L 92 102 M 82 102 L 92 102 L 90 92 M 72 56 L 106 82 M 96 82 L 106 82 L 104 72',
        hideFromStep: 8
      },
      // Step 1: desk horizon & cat ears outer contour
      { step: 1, kind: 'ink', d: 'M 40 226 L 146 226 M 246 226 L 360 226', strokeWidth: 1.5, opacity: 0.65 },
      {
        step: 1,
        kind: 'ink',
        d: 'M 142 133 Q 130 92 142 84 Q 154 78 175 109 M 250 133 Q 262 92 250 84 Q 238 78 217 109',
        strokeWidth: 2.2
      },
      // Step 2: 5-value scale fills
      { step: 2, kind: 'shade', d: 'M 128 18 L 176 18 L 176 40 L 128 40 Z', fill: '#cbd5e1', opacity: 0.75 },
      { step: 2, kind: 'shade', d: 'M 176 18 L 224 18 L 224 40 L 176 40 Z', fill: '#94a3b8', opacity: 0.85 },
      { step: 2, kind: 'shade', d: 'M 224 18 L 272 18 L 272 40 L 224 40 Z', fill: '#475569', opacity: 0.9 },
      { step: 2, kind: 'shade', d: 'M 272 18 L 320 18 L 320 40 L 272 40 Z', fill: '#0f172a', opacity: 0.95 },
      // Step 3: radial orb base shading + ear depth + terminator guide
      { step: 3, kind: 'shade', d: circlePath(196, 174, 68), fill: 'url(#g-sphere)', opacity: 0.76 },
      {
        step: 3,
        kind: 'shade',
        d: 'M 148 122 Q 141 98 147 93 Q 154 91 166 112 Z',
        fill: '#94a3b8',
        opacity: 0.35,
        soft: true
      },
      {
        step: 3,
        kind: 'shade',
        d: 'M 244 122 Q 251 98 245 93 Q 238 91 226 112 Z',
        fill: '#475569',
        opacity: 0.55,
        soft: true
      },
      { step: 3, kind: 'guide', d: 'M 234 118 Q 204 182 144 216', hideFromStep: 8 },
      // Step 4: core shadow
      {
        step: 4,
        kind: 'shade',
        d: 'M 244 126 A 66 66 0 0 1 154 226 Q 214 212 238 168 Q 248 148 244 126 Z',
        fill: '#1e293b',
        opacity: 0.42,
        soft: true
      },
      // Step 5: cast shadow + contact occlusion
      { step: 5, kind: 'shade', d: ellipsePath(250, 246, 78, 15), fill: '#334155', opacity: 0.48, soft: true },
      { step: 5, kind: 'shade', d: ellipsePath(206, 243, 34, 6.5), fill: '#0f172a', opacity: 0.85, soft: true },
      // Step 6: blush + inner ears + happy eyes
      {
        step: 6,
        kind: 'shade',
        d: ellipsePath(161, 188, 8.5, 4.5) + ' ' + ellipsePath(231, 188, 8.5, 4.5),
        fill: '#64748b',
        opacity: 0.28,
        soft: true
      },
      {
        step: 6,
        kind: 'ink',
        d: 'M 149 121 Q 142 99 148 94 Q 154 92 165 111 M 243 121 Q 250 99 244 94 Q 238 92 227 111',
        strokeWidth: 1.5
      },
      {
        step: 6,
        kind: 'ink',
        d: 'M 164 176 Q 173 165 182 176 M 210 176 Q 219 165 228 176',
        strokeWidth: 2.3
      },
      // Step 7: nose + cat mouth + whiskers
      {
        step: 7,
        kind: 'ink',
        d: ellipsePath(196, 181, 2.3, 1.6),
        fill: '#1e293b',
        strokeWidth: 0.6
      },
      {
        step: 7,
        kind: 'ink',
        d: 'M 185 189 Q 190.5 196 196 189 Q 201.5 196 207 189',
        strokeWidth: 2
      },
      {
        step: 7,
        kind: 'detail',
        d: 'M 139 179 L 152 181 M 140 189 L 153 188 M 253 179 L 240 181 M 252 189 L 239 188',
        strokeWidth: 1.4
      },
      // Step 8: crisp orb outline + rubber crystal highlights + reflected rim
      { step: 8, kind: 'ink', d: circlePath(196, 174, 68), strokeWidth: 1.8, opacity: 0.86 },
      { step: 8, kind: 'highlight', d: ellipsePath(162, 140, 15, 10), fill: '#ffffff', opacity: 0.94, soft: true },
      { step: 8, kind: 'highlight', d: circlePath(147, 156, 4.2), fill: '#ffffff', opacity: 0.96 },
      {
        step: 8,
        kind: 'highlight',
        d: 'M 248 200 A 60 60 0 0 1 188 234',
        strokeWidth: 4,
        opacity: 0.65,
        soft: true
      },
      // Step 9: floating stars & dots
      {
        step: 9,
        kind: 'detail',
        d: 'M 86 112 Q 87 123 98 124 Q 87 125 86 136 Q 85 125 74 124 Q 85 123 86 112 Z M 308 98 Q 309 111 322 112 Q 309 113 308 126 Q 307 113 294 112 Q 307 111 308 98 Z M 320 166 Q 321 173 328 174 Q 321 175 320 182 Q 319 175 312 174 Q 319 173 320 166 Z',
        strokeWidth: 1.4,
        fill: '#f8fafc'
      },
      {
        step: 9,
        kind: 'detail',
        d: circlePath(104, 168, 2.4) + ' ' + circlePath(292, 80, 2.2) + ' ' + circlePath(82, 182, 1.8),
        fill: '#475569',
        strokeWidth: 0.6
      }
    ]
  },
  {
    id: 'n1-loomis-frontal',
    levelId: 'nivel-1',
    order: 2,
    title: 'Cabeza Anime de Frente (Círculo y Cruz)',
    subtitle: 'Círculo base, cruz de simetría, ojos grandes anime y flequillo bob',
    emoji: '✨',
    category: 'fundamentos',
    difficulty: 'Base',
    durationMinutes: 12,
    materials: ['Lápiz HB y 2B', 'Hoja blanca', 'Goma limpia'],
    steps: [
      {
        title: 'Círculo base',
        instruction: 'Dibujá el círculo base bien suave en el centro de la hoja.',
        tip: 'Apretá suave el lápiz HB así después borrás la guía.',
        action: 'suave'
      },
      {
        title: 'Cruz y guías',
        instruction: 'Trazá el eje vertical, la franja de ojos y la marca del mentón.',
        action: 'suave'
      },
      {
        title: 'Mentón anime',
        instruction: 'Bajá desde los costados del círculo formando un mentón suave en V.',
        action: 'normal'
      },
      {
        title: 'Orejas y cuello',
        instruction: 'Sumá las orejas a la altura de los ojos, el cuello y los hombros.',
        action: 'normal'
      },
      {
        title: 'Pestañas y párpados',
        instruction: 'Dibujá los arcos gruesos de pestañas, las puntas y el párpado.',
        tip: 'Dejá un ojo de distancia entre ambos para lograr simetría.',
        action: 'firme'
      },
      {
        title: 'Iris y brillitos',
        instruction: 'Pintá los iris, agregá las pupilas oscuras y dos brillitos blancos.',
        action: 'normal'
      },
      {
        title: 'Cejas, nariz y boca',
        instruction: 'Trazá las cejas suaves, una naricita mínima y la sonrisa dulce.',
        action: 'normal'
      },
      {
        title: 'Flequillo anime',
        instruction: 'Dibujá los mechones del flequillo y los que enmarcan las mejillas.',
        action: 'normal'
      },
      {
        title: 'Corte bob',
        instruction: 'Armá el corte bob con volumen por fuera del círculo guía.',
        tip: 'El pelo siempre despega del cráneo para tener volumen real.',
        action: 'normal'
      },
      {
        title: 'Sombras y rubor',
        instruction: 'Sombreá el pelo, debajo del mentón y agregá un rubor suave.',
        action: 'firme'
      },
      {
        title: 'Brillo y destellos',
        instruction: 'Levantá el brillo curvo en el pelo con goma y sumá destellitos.',
        action: 'goma'
      }
    ],
    strokes: [
      // Step 0 & Step 1: Loomis-style anime circle + cross + eye band + chin mark
      { step: 0, kind: 'guide', d: circlePath(200, 126, 66), hideFromStep: 9 },
      { step: 1, kind: 'guide', d: 'M 200 40 L 200 242', hideFromStep: 9 },
      { step: 1, kind: 'guide', d: 'M 122 134 L 278 134 M 128 168 L 272 168', hideFromStep: 9 },
      { step: 1, kind: 'guide', d: 'M 178 224 L 222 224', hideFromStep: 9 },
      // Step 2: soft tapered anime chin
      {
        step: 2,
        kind: 'ink',
        d: 'M 136 144 Q 137 182 158 206 Q 180 223 200 225 Q 220 223 242 206 Q 263 182 264 144',
        strokeWidth: 2.2
      },
      // Step 3: ears + neck & collar
      {
        step: 3,
        kind: 'ink',
        d: 'M 136 150 Q 123 150 124 168 Q 126 184 140 183 M 264 150 Q 277 150 276 168 Q 274 184 260 183',
        strokeWidth: 1.9
      },
      {
        step: 3,
        kind: 'detail',
        d: 'M 133 159 Q 129 167 135 174 M 267 159 Q 271 167 265 174',
        strokeWidth: 1.2
      },
      {
        step: 3,
        kind: 'ink',
        d: 'M 183 218 L 181 252 M 217 218 L 219 252 M 181 250 Q 154 256 134 276 M 219 250 Q 246 256 266 276 M 176 252 Q 200 268 224 252',
        strokeWidth: 2
      },
      // Step 5 (iris & pupils stay earlier in array so lashes layer cleanly on top)
      {
        step: 5,
        kind: 'shade',
        d: ellipsePath(167, 155, 11.2, 13) + ' ' + ellipsePath(233, 155, 11.2, 13),
        fill: 'url(#g-iris)',
        opacity: 0.92
      },
      {
        step: 5,
        kind: 'ink',
        d: ellipsePath(167, 156, 4.4, 5.4) + ' ' + ellipsePath(233, 156, 4.4, 5.4),
        fill: '#0f172a',
        strokeWidth: 0.6
      },
      // Step 4: thick upper lashes, outer lashes, lower lid & eyelid crease
      {
        step: 4,
        kind: 'ink',
        d: 'M 147 148 Q 165 133 184 147 M 216 147 Q 235 133 253 148',
        strokeWidth: 3.4
      },
      {
        step: 4,
        kind: 'ink',
        d: 'M 148 148 L 142 143 M 151 144 L 146 139 M 252 148 L 258 143 M 249 144 L 254 139 M 153 168 Q 167 172 180 167 M 220 167 Q 233 172 247 168',
        strokeWidth: 1.5
      },
      {
        step: 4,
        kind: 'detail',
        d: 'M 152 135 Q 166 128 180 135 M 220 135 Q 234 128 248 135',
        strokeWidth: 1.2
      },
      // Step 6: eyebrows
      {
        step: 6,
        kind: 'ink',
        d: 'M 152 125 Q 167 119 182 124 M 218 124 Q 233 119 248 125',
        strokeWidth: 1.7
      },
      // Step 5: eye catchlights
      {
        step: 5,
        kind: 'highlight',
        d: circlePath(161, 148, 3.8) + ' ' + circlePath(227, 148, 3.8),
        fill: '#ffffff',
        opacity: 0.98
      },
      {
        step: 5,
        kind: 'highlight',
        d: circlePath(173, 162, 2) + ' ' + circlePath(239, 162, 2),
        fill: '#ffffff',
        opacity: 0.96
      },
      // Step 6: cute nose dot + sweet smile
      {
        step: 6,
        kind: 'ink',
        d: 'M 198 178 Q 200 181 202 178 M 189 197 Q 200 206 211 197',
        strokeWidth: 1.9
      },
      // Step 9: hair & neck shading + cheek blush (placed before hair ink to keep outlines crisp on top)
      {
        step: 9,
        kind: 'shade',
        d: 'M 200 42 Q 130 44 114 118 Q 106 180 128 228 Q 146 238 160 224 Q 144 196 140 144 Q 146 130 160 120 Q 170 132 176 124 Q 186 112 198 134 Q 210 118 222 128 Q 232 114 244 124 Q 254 134 260 144 Q 256 196 240 224 Q 254 238 272 228 Q 294 180 286 118 Q 270 44 200 42 Z',
        fill: 'url(#g-hair-sheen)',
        opacity: 0.3
      },
      {
        step: 9,
        kind: 'shade',
        d: 'M 142 184 L 182 218 L 180 246 L 136 228 Z M 258 184 L 218 218 L 220 246 L 264 228 Z',
        fill: '#1e293b',
        opacity: 0.42,
        soft: true
      },
      {
        step: 9,
        kind: 'shade',
        d: 'M 182 218 Q 200 236 218 218 L 219 238 Q 200 246 181 238 Z',
        fill: '#334155',
        opacity: 0.42,
        soft: true
      },
      {
        step: 9,
        kind: 'shade',
        d: ellipsePath(154, 177, 8, 4) + ' ' + ellipsePath(246, 177, 8, 4),
        fill: '#64748b',
        opacity: 0.24,
        soft: true
      },
      // Step 8: bob outer volume
      {
        step: 8,
        kind: 'ink',
        d: 'M 200 42 Q 130 44 114 118 Q 106 180 128 228 Q 146 238 160 224 Q 148 206 144 184',
        strokeWidth: 2.3
      },
      {
        step: 8,
        kind: 'ink',
        d: 'M 200 42 Q 270 44 286 118 Q 294 180 272 228 Q 254 238 240 224 Q 252 206 256 184',
        strokeWidth: 2.3
      },
      // Step 7: bangs + side framing strands
      {
        step: 7,
        kind: 'ink',
        d: 'M 137 146 Q 134 114 156 96 Q 149 118 156 132 Q 166 116 174 92 Q 173 116 182 130 Q 190 110 198 86 Q 196 116 203 136 Q 214 114 218 90 Q 222 114 230 128 Q 238 112 244 96 Q 252 116 246 132 Q 262 118 263 146',
        strokeWidth: 2
      },
      {
        step: 7,
        kind: 'ink',
        d: 'M 136 142 Q 130 178 144 206 M 264 142 Q 270 178 256 206',
        strokeWidth: 1.7
      },
      // Step 10: crown highlight
      {
        step: 10,
        kind: 'highlight',
        d: 'M 142 82 Q 200 66 258 82',
        strokeWidth: 6.5,
        opacity: 0.72,
        soft: true
      },
      // Step 8: hair flow detail
      {
        step: 8,
        kind: 'detail',
        d: 'M 184 54 Q 144 82 128 156 M 216 54 Q 256 82 272 156 M 198 42 Q 202 58 198 76',
        strokeWidth: 1.3,
        opacity: 0.68
      },
      // Step 10: floating sparkles
      {
        step: 10,
        kind: 'detail',
        d: 'M 90 92 Q 91 100 99 101 Q 91 102 90 110 Q 89 102 81 101 Q 89 100 90 92 Z M 310 118 Q 311 125 318 126 Q 311 127 310 134 Q 309 127 302 126 Q 309 125 310 118 Z',
        strokeWidth: 1.3,
        fill: '#f8fafc'
      }
    ]
  },
  {
    id: 'n1-mano-bloque',
    levelId: 'nivel-1',
    order: 3,
    title: 'Avatar Roblox / Chibi en Bloques 3D',
    subtitle: 'Construcción con bloques geométricos antes de dibujar buzo, auris y zapatillas',
    emoji: '🧱',
    category: 'fundamentos',
    difficulty: 'Base',
    durationMinutes: 12,
    materials: ['Lápiz HB y 2B', 'Hoja blanca', 'Goma'],
    steps: [
      {
        title: 'Eje y bloques base',
        instruction: 'Trazá el eje, el piso y los bloques de cabeza, torso y pollera.',
        tip: 'Los bloques simples mantienen a tu avatar bien equilibrado.',
        action: 'suave'
      },
      {
        title: 'Brazos y piernas',
        instruction: 'Sumá los bloques inclinados para brazos y dos bloques para piernas.',
        action: 'suave'
      },
      {
        title: 'Cabeza y buzo',
        instruction: 'Contorneá la cabeza, las mangas anchas del buzo y las manitos.',
        action: 'normal'
      },
      {
        title: 'Pollera y zapatillas',
        instruction: 'Dibujá el cuerpo del buzo, la pollera acampanada y las zapatillas.',
        tip: 'Dejá que la ropa sobresalga un poco de los bloques guía.',
        action: 'normal'
      },
      {
        title: 'Auriculares gatito',
        instruction: 'Armá la vincha de los auriculares, almohadillas y orejitas.',
        action: 'normal'
      },
      {
        title: 'Flequillo y mechones',
        instruction: 'Sumá el flequillo chibi y dos mechoncitos a los costados.',
        action: 'normal'
      },
      {
        title: 'Carita chibi',
        instruction: 'Pintá los ojos oscuros con su puntito blanco y trazá la sonrisa.',
        action: 'firme'
      },
      {
        title: 'Estrella y pliegues',
        instruction: 'Agregá la estrella del buzo, cordones, pliegues y suelas.',
        action: 'normal'
      },
      {
        title: 'Sombreado 3D',
        instruction: 'Sombreá el lado derecho del buzo, pollera, auri y estrella.',
        action: 'firme'
      },
      {
        title: 'Sombra y cordones',
        instruction: 'Marcá la sombra del piso, el rubor, cordones y centro de orejas.',
        tip: 'La sombra ovalada en el piso hace que el avatar parezca parado.',
        action: 'firme'
      },
      {
        title: 'Brillos y destellos',
        instruction: 'Sacá brillos en la vincha y zapatillas, y sumá estrellitas.',
        action: 'goma'
      }
    ],
    strokes: [
      // Step 0: balance line + head, torso & skirt construction blocks
      { step: 0, kind: 'guide', d: 'M 200 18 L 200 282 M 126 276 L 274 276', hideFromStep: 9 },
      {
        step: 0,
        kind: 'guide',
        d: 'M 162 72 Q 162 49 200 49 Q 238 49 238 72 L 238 94 Q 238 115 200 115 Q 162 115 162 94 Z M 164 86 L 236 86',
        hideFromStep: 9
      },
      {
        step: 0,
        kind: 'guide',
        d: 'M 174 120 L 226 120 L 240 184 L 160 184 Z M 164 184 L 236 184 L 248 216 L 152 216 Z',
        hideFromStep: 9
      },
      // Step 1: arm & leg blocks
      {
        step: 1,
        kind: 'guide',
        d: 'M 172 124 L 152 128 L 130 178 L 150 182 Z M 228 124 L 248 128 L 270 178 L 250 182 Z',
        hideFromStep: 9
      },
      {
        step: 1,
        kind: 'guide',
        d: 'M 168 216 L 190 216 L 190 268 L 164 268 Z M 210 216 L 232 216 L 236 268 L 210 268 Z',
        hideFromStep: 9
      },
      // Step 2: head, wide hoodie sleeves & chibi hands
      {
        step: 2,
        kind: 'ink',
        d: 'M 162 76 L 162 94 Q 162 115 200 115 Q 238 115 238 94 L 238 76',
        strokeWidth: 2.2
      },
      {
        step: 2,
        kind: 'ink',
        d: 'M 174 116 Q 200 130 226 116 M 172 118 Q 152 122 145 138 L 128 178 Q 134 185 148 184 L 160 152 M 228 118 Q 248 122 255 138 L 272 178 Q 266 185 252 184 L 240 152',
        strokeWidth: 2.2
      },
      {
        step: 2,
        kind: 'ink',
        d: 'M 132 181 Q 129 193 139 194 Q 147 194 147 184 M 268 181 Q 271 193 261 194 Q 253 194 253 184',
        strokeWidth: 2
      },
      // Step 3: hoodie body, skirt, legs & chunky sneakers
      {
        step: 3,
        kind: 'ink',
        d: 'M 161 148 L 158 182 Q 200 190 242 182 L 239 148 M 162 184 L 152 214 Q 200 223 248 214 L 238 184',
        strokeWidth: 2.2
      },
      {
        step: 3,
        kind: 'ink',
        d: 'M 169 217 L 166 254 M 191 218 L 190 254 M 209 218 L 210 254 M 231 217 L 234 254',
        strokeWidth: 2.1
      },
      {
        step: 3,
        kind: 'ink',
        d: 'M 165 252 Q 154 256 152 268 Q 152 276 164 276 L 190 276 Q 194 276 194 268 L 191 252 Z M 209 252 L 206 268 Q 206 276 210 276 L 236 276 Q 248 276 248 268 Q 246 256 235 252 Z',
        strokeWidth: 2.2
      },
      // Step 4: cat-ear headphones
      {
        step: 4,
        kind: 'ink',
        d: 'M 154 78 Q 154 32 200 32 Q 246 32 246 78 M 162 76 Q 162 42 200 42 Q 238 42 238 76',
        strokeWidth: 2.2
      },
      {
        step: 4,
        kind: 'ink',
        d: 'M 162 48 L 154 22 Q 156 18 162 21 L 180 36 M 238 48 L 246 22 Q 244 18 238 21 L 220 36',
        strokeWidth: 2.1
      },
      {
        step: 4,
        kind: 'ink',
        d: 'M 154 72 Q 144 72 144 88 Q 144 104 154 104 L 162 104 L 162 72 Z M 246 72 Q 256 72 256 88 Q 256 104 246 104 L 238 104 L 238 72 Z',
        strokeWidth: 2.1
      },
      // Step 5: chibi bangs & side hair locks
      {
        step: 5,
        kind: 'ink',
        d: 'M 162 75 Q 174 68 184 56 Q 186 68 194 74 Q 202 64 206 54 Q 214 66 224 72 Q 232 66 238 75',
        strokeWidth: 2
      },
      {
        step: 5,
        kind: 'ink',
        d: 'M 158 104 Q 152 114 158 122 Q 165 117 167 109 M 242 104 Q 248 114 242 122 Q 235 117 233 109',
        strokeWidth: 1.8
      },
      // Step 6: chibi eyes, highlights & smile
      {
        step: 6,
        kind: 'ink',
        d: ellipsePath(181, 87, 5.5, 6.8) + ' ' + ellipsePath(219, 87, 5.5, 6.8),
        fill: '#1e293b',
        strokeWidth: 0.6
      },
      {
        step: 6,
        kind: 'highlight',
        d: circlePath(179, 84, 2.2) + ' ' + circlePath(217, 84, 2.2),
        fill: '#ffffff',
        opacity: 0.98
      },
      {
        step: 6,
        kind: 'ink',
        d: 'M 193 98 Q 200 105 207 98',
        strokeWidth: 1.9
      },
      // Step 7: hoodie star, cords, cuffs, skirt pleats, socks & soles
      {
        step: 7,
        kind: 'ink',
        d: 'M 200 141 L 204 151 L 214 151 L 206 158 L 209 168 L 200 163 L 191 168 L 194 158 L 186 151 L 196 151 Z',
        strokeWidth: 1.8
      },
      {
        step: 7,
        kind: 'ink',
        d: 'M 190 124 L 188 142 M 210 124 L 212 142 M 160 174 Q 200 181 240 174 M 131 171 L 149 176 M 269 171 L 251 176',
        strokeWidth: 1.5
      },
      {
        step: 7,
        kind: 'ink',
        d: 'M 176 187 L 170 217 M 192 188 L 190 219 M 208 188 L 210 219 M 224 187 L 230 217 M 168 236 Q 179 239 190 236 M 210 236 Q 221 239 232 236 M 153 269 L 193 269 M 207 269 L 247 269',
        strokeWidth: 1.5
      },
      // Step 9: ground shadow (kept in original z-order)
      { step: 9, kind: 'shade', d: ellipsePath(200, 277, 66, 9), fill: '#334155', opacity: 0.42, soft: true },
      // Step 8: 3D block shading on hoodie, skirt, ear pad & star
      {
        step: 8,
        kind: 'shade',
        d: 'M 216 122 L 239 148 L 242 182 Q 226 186 214 186 Z M 242 126 L 255 138 L 272 178 Q 262 184 252 184 L 240 152 Z',
        fill: '#475569',
        opacity: 0.34,
        soft: true
      },
      {
        step: 8,
        kind: 'shade',
        d: 'M 208 188 L 238 184 L 248 214 L 210 219 Z M 162 184 L 176 187 L 170 217 L 152 214 Z',
        fill: '#334155',
        opacity: 0.32,
        soft: true
      },
      {
        step: 8,
        kind: 'shade',
        d: 'M 246 72 Q 256 72 256 88 Q 256 104 246 104 L 238 104 L 238 72 Z M 200 141 L 204 151 L 214 151 L 206 158 L 209 168 L 200 163 L 191 168 L 194 158 L 186 151 L 196 151 Z',
        fill: '#64748b',
        opacity: 0.32
      },
      // Step 9: cheek blush & headphone/sneaker details
      {
        step: 9,
        kind: 'shade',
        d: ellipsePath(171, 96, 4.5, 2.5) + ' ' + ellipsePath(229, 96, 4.5, 2.5),
        fill: '#64748b',
        opacity: 0.25,
        soft: true
      },
      {
        step: 9,
        kind: 'detail',
        d: 'M 164 42 L 159 28 L 173 37 Z M 236 42 L 241 28 L 227 37 Z M 168 258 L 182 258 M 166 263 L 180 263 M 218 258 L 232 258 M 220 263 L 234 263',
        strokeWidth: 1.3
      },
      // Step 10: highlights & sparkles
      {
        step: 10,
        kind: 'highlight',
        d: 'M 170 40 Q 190 34 210 38 M 158 264 Q 164 258 172 258 M 228 258 Q 236 258 242 264',
        strokeWidth: 2.6,
        opacity: 0.85
      },
      {
        step: 10,
        kind: 'detail',
        d: 'M 106 86 Q 107 94 115 95 Q 107 96 106 104 Q 105 96 97 95 Q 105 94 106 86 Z M 298 124 Q 299 131 306 132 Q 299 133 298 140 Q 297 133 290 132 Q 297 131 298 124 Z',
        strokeWidth: 1.3,
        fill: '#f8fafc'
      }
    ]
  },
  {
    id: 'n1-masas-cabello',
    levelId: 'nivel-1',
    order: 4,
    title: 'Casita Cozy de Heartopia (Formas y Volumen)',
    subtitle: 'Grandes siluetas primero (techo, casa, arbustos) y después profundidad con luz y sombra',
    emoji: '🏡',
    category: 'fundamentos',
    difficulty: 'Base',
    durationMinutes: 12,
    materials: ['Lápiz HB, 2B y 4B', 'Hoja blanca', 'Goma'],
    steps: [
      {
        title: 'Masas grandes guía',
        instruction: 'Encajá suave las masas de casa, techo, arbustos, nube y loma.',
        tip: 'Ubicar primero las formas grandes hace que todo entre cómodo.',
        action: 'suave'
      },
      {
        title: 'Techo y paredes',
        instruction: 'Dibujá el techo curvo con alero gruesito y bajá las paredes.',
        action: 'normal'
      },
      {
        title: 'Chimenea con corazón',
        instruction: 'Sumá la chimenea con su corazoncito y las nubecitas de humo.',
        action: 'normal'
      },
      {
        title: 'Nube y arbustos',
        instruction: 'Contorneá la nube del cielo y los arbustos mullidos a los lados.',
        action: 'normal'
      },
      {
        title: 'Puerta con arco',
        instruction: 'Dibujá la puerta con arco, las tablas de madera y el picaporte.',
        action: 'normal'
      },
      {
        title: 'Ventanas cozy',
        instruction: 'Agregá la ventana redonda del ático y dos ventanitas con maceteros.',
        action: 'normal'
      },
      {
        title: 'Caminito de piedras',
        instruction: 'Trazá el caminito de piedras más grandes adelante y chicas atrás.',
        tip: 'Achicar las piedras al fondo crea sensación de profundidad.',
        action: 'normal'
      },
      {
        title: 'Sombra bajo el techo',
        instruction: 'Con 4B marcá la sombra bajo el alero y el lado derecho de la casa.',
        tip: 'La sombra oscura bajo el techo despega la casita en 3D.',
        action: 'firme'
      },
      {
        title: 'Vidrios y arbustos',
        instruction: 'Sombreá el vidrio de las ventanas y la base curva de los arbustos.',
        action: 'normal'
      },
      {
        title: 'Tejas, flores y luz',
        instruction: 'Terminá con tejas, florcitas, pastito y brillos de sol con goma.',
        action: 'goma'
      }
    ],
    strokes: [
      // Step 0: big silhouette guide masses + soft garden hill
      {
        step: 0,
        kind: 'guide',
        d: 'M 122 152 L 278 152 L 278 236 L 122 236 Z M 90 156 L 200 58 L 310 156 Z',
        hideFromStep: 8
      },
      {
        step: 0,
        kind: 'guide',
        d: ellipsePath(90, 218, 42, 24) + ' ' + ellipsePath(310, 218, 42, 24) + ' ' + ellipsePath(72, 60, 34, 16),
        hideFromStep: 8
      },
      {
        step: 0,
        kind: 'ink',
        d: 'M 28 242 Q 112 232 178 236 M 222 236 Q 290 232 372 240',
        strokeWidth: 1.5,
        opacity: 0.65
      },
      // Step 1: curved cottage roof & walls
      {
        step: 1,
        kind: 'ink',
        d: 'M 90 154 Q 144 116 200 56 Q 256 116 310 154 Q 304 166 288 164 Q 242 136 200 88 Q 158 136 112 164 Q 96 166 90 154 Z',
        strokeWidth: 2.3
      },
      {
        step: 1,
        kind: 'ink',
        d: 'M 122 158 L 122 236 L 278 236 L 278 158',
        strokeWidth: 2.2
      },
      // Step 2: heart chimney + smoke puffs
      {
        step: 2,
        kind: 'ink',
        d: 'M 248 104 L 248 70 L 276 70 L 276 126 M 243 70 L 281 70 L 281 62 L 243 62 Z',
        strokeWidth: 2.1
      },
      {
        step: 2,
        kind: 'ink',
        d: 'M 262 94 C 254 88 254 80 259 80 C 261 80 262 82 262 83 C 262 82 263 80 265 80 C 270 80 270 88 262 94 Z',
        strokeWidth: 1.6
      },
      {
        step: 2,
        kind: 'ink',
        d: circlePath(266, 50, 6.5) + ' ' + ellipsePath(283, 36, 10.5, 8) + ' M 298 26 Q 296 16 306 16 Q 312 10 322 14 Q 332 14 332 24 Q 334 32 322 32 L 304 32 Q 296 32 298 26 Z',
        strokeWidth: 1.6
      },
      // Step 3: sky cloud & fluffy bushes
      {
        step: 3,
        kind: 'ink',
        d: 'M 44 74 Q 36 74 36 66 Q 36 57 46 56 Q 50 44 64 44 Q 76 44 82 53 Q 92 50 98 58 Q 106 60 106 68 Q 106 74 96 74 Z',
        strokeWidth: 1.7
      },
      {
        step: 3,
        kind: 'ink',
        d: 'M 52 240 Q 42 230 50 216 Q 56 202 72 204 Q 84 188 104 194 Q 122 196 126 212 Q 134 222 128 238 Z M 272 238 Q 266 222 274 212 Q 278 196 296 194 Q 316 188 328 204 Q 344 202 350 216 Q 358 230 348 240 Z',
        strokeWidth: 2.1
      },
      // Step 5: round attic window (kept in original array order)
      {
        step: 5,
        kind: 'ink',
        d: circlePath(200, 132, 15.5) + ' ' + circlePath(200, 132, 11.5) + ' M 200 120.5 L 200 143.5 M 188.5 132 L 211.5 132',
        strokeWidth: 1.7
      },
      // Step 4: arched wooden door
      {
        step: 4,
        kind: 'ink',
        d: 'M 176 236 L 176 198 A 24 24 0 0 1 224 198 L 224 236 M 181 236 L 181 199 A 19 19 0 0 1 219 199 L 219 236',
        strokeWidth: 2
      },
      {
        step: 4,
        kind: 'ink',
        d: 'M 194 182 L 194 236 M 206 182 L 206 236 ' + circlePath(211, 212, 2.3),
        strokeWidth: 1.4
      },
      // Step 5: side cottage windows
      {
        step: 5,
        kind: 'ink',
        d: 'M 136 178 L 162 178 L 162 204 L 136 204 Z M 149 178 L 149 204 M 136 191 L 162 191 M 132 204 L 166 204 L 164 211 L 134 211 Z',
        strokeWidth: 1.7
      },
      {
        step: 5,
        kind: 'ink',
        d: 'M 238 178 L 264 178 L 264 204 L 238 204 Z M 251 178 L 251 204 M 238 191 L 264 191 M 234 204 L 268 204 L 266 211 L 236 211 Z',
        strokeWidth: 1.7
      },
      // Step 6: stepping stone path
      {
        step: 6,
        kind: 'ink',
        d:
          ellipsePath(199, 246, 16, 5) +
          ' ' +
          ellipsePath(190, 259, 19, 6) +
          ' ' +
          ellipsePath(206, 273, 21, 6.5) +
          ' ' +
          ellipsePath(178, 283, 17, 5),
        strokeWidth: 1.7
      },
      // Step 7: eaves occlusion & right-side volume shading
      {
        step: 7,
        kind: 'shade',
        d: 'M 200 56 Q 256 116 310 154 Q 304 166 288 164 Q 242 136 200 88 Z',
        fill: '#475569',
        opacity: 0.34
      },
      {
        step: 7,
        kind: 'shade',
        d: 'M 122 158 Q 160 136 200 90 Q 240 136 278 158 L 278 174 Q 240 152 200 106 Q 160 152 122 174 Z',
        fill: '#1e293b',
        opacity: 0.36,
        soft: true
      },
      {
        step: 7,
        kind: 'shade',
        d: 'M 228 158 L 278 158 L 278 236 L 228 236 Z',
        fill: 'url(#g-lr-soft)',
        opacity: 0.25,
        soft: true
      },
      // Step 8: window glass & bush depth shading
      {
        step: 8,
        kind: 'shade',
        d: circlePath(200, 132, 11.5) + ' M 136 178 L 162 178 L 162 204 L 136 204 Z M 238 178 L 264 178 L 264 204 L 238 204 Z',
        fill: 'url(#g-tb-soft)',
        opacity: 0.42
      },
      {
        step: 8,
        kind: 'shade',
        d: 'M 54 224 Q 90 232 128 222 Q 132 232 128 238 L 52 240 Z M 272 222 Q 310 232 348 224 L 348 240 L 272 238 Z',
        fill: '#334155',
        opacity: 0.36,
        soft: true
      },
      // Step 9: roof shingles, flowers, grass & sunlight glints
      {
        step: 9,
        kind: 'detail',
        d: 'M 184 82 Q 192 88 200 80 Q 208 88 216 82 M 156 112 Q 166 118 174 108 M 226 108 Q 234 118 244 112 M 126 138 Q 136 144 146 134 M 254 134 Q 264 144 274 138',
        strokeWidth: 1.3,
        opacity: 0.72
      },
      {
        step: 9,
        kind: 'detail',
        d:
          circlePath(74, 218, 3.2) +
          ' ' +
          circlePath(104, 208, 3.5) +
          ' ' +
          circlePath(112, 226, 2.8) +
          ' ' +
          circlePath(292, 210, 3.4) +
          ' ' +
          circlePath(322, 220, 3.2) +
          ' ' +
          circlePath(306, 228, 2.6),
        fill: '#f8fafc',
        strokeWidth: 1.3
      },
      {
        step: 9,
        kind: 'detail',
        d: 'M 146 254 L 150 246 L 153 254 M 252 256 L 255 248 L 259 256 M 120 266 L 124 259 L 128 266',
        strokeWidth: 1.3,
        opacity: 0.7
      },
      {
        step: 9,
        kind: 'highlight',
        d: 'M 106 146 Q 152 112 194 66 M 194 126 L 200 122 M 140 186 L 146 181 M 242 186 L 248 181',
        strokeWidth: 2.8,
        opacity: 0.85
      }
    ]
  }
];
