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
        title: 'Barra tonal, dirección de luz y esfera gatito',
        instruction:
          'Con lápiz HB muy suavecito dibujá la barra de 5 casilleros arriba, la línea de la mesa, el círculo base de tu esfera de cristal y dos orejitas de gatito redondeadas. Marcá con flechas suaves que la luz viene de arriba a la izquierda.',
        tip: 'Apretá muy poquito el lápiz en el encaje: así después podés borrar las guías sin dejar marcas en la hoja.',
        action: 'suave'
      },
      {
        title: 'Escala de 5 valores y primera capa de sombra',
        instruction:
          'Pintá los 5 casilleros de la barra de izquierda a derecha: blanco papel, gris clarito (HB), gris medio (2B), oscuro (4B) y bien profundo (6B). Luego marcá la curva donde termina la luz (terminador) y sombreá parejo la esfera con 2B.',
        tip: 'Si pasás el lápiz en capas suaves sin apuro, el degradado queda sedoso como cristal de verdad.',
        action: 'normal'
      },
      {
        title: 'Sombra de núcleo, sombra en la mesa y carita kawaii',
        instruction:
          'Con 4B/6B oscurecé la banda más fuerte dentro de la esfera (sombra de núcleo) y la sombra proyectada sobre la mesa, bien oscura justo donde apoya la base. Después agregá los ojitos felices (^ ^), la boquita "ω" y los bigotes.',
        tip: '¡Truco secreto de artista! Dejá el borde inferior derecho un poquito más claro: ahí rebota la luz de la mesa (luz reflejada).',
        action: 'firme'
      },
      {
        title: 'Brillo mágico con goma y estrellitas flotantes',
        instruction:
          'Suavizá las sombras con papel tissue, repasá prolijo el contorno y levantá con la goma un brillo grande arriba a la izquierda y un hilito de luz reflejada abajo a la derecha. Terminá con estrellitas mágicas alrededor.',
        tip: 'El contraste entre la sombra oscura y el brillo bien blanco de la goma hace que la esfera parezca 3D.',
        action: 'goma'
      }
    ],
    strokes: [
      // Step 0: 5-value scale box + light rays + sphere & cat ears + desk horizon
      {
        step: 0,
        kind: 'ink',
        d: 'M 80 18 L 320 18 L 320 40 L 80 40 Z M 128 18 L 128 40 M 176 18 L 176 40 M 224 18 L 224 40 M 272 18 L 272 40',
        strokeWidth: 1.3,
        opacity: 0.78
      },
      { step: 0, kind: 'guide', d: circlePath(196, 174, 68), hideFromStep: 3 },
      { step: 0, kind: 'guide', d: 'M 196 106 L 196 242 M 128 174 L 264 174', hideFromStep: 2 },
      {
        step: 0,
        kind: 'guide',
        d: 'M 48 70 L 92 102 M 82 102 L 92 102 L 90 92 M 72 56 L 106 82 M 96 82 L 106 82 L 104 72',
        hideFromStep: 3
      },
      { step: 0, kind: 'ink', d: 'M 40 226 L 146 226 M 246 226 L 360 226', strokeWidth: 1.5, opacity: 0.65 },
      {
        step: 0,
        kind: 'ink',
        d: 'M 142 133 Q 130 92 142 84 Q 154 78 175 109 M 250 133 Q 262 92 250 84 Q 238 78 217 109',
        strokeWidth: 2.2
      },
      // Step 1: 5-value scale fills + radial orb base shading + ear depth + terminator guide
      { step: 1, kind: 'shade', d: 'M 128 18 L 176 18 L 176 40 L 128 40 Z', fill: '#cbd5e1', opacity: 0.75 },
      { step: 1, kind: 'shade', d: 'M 176 18 L 224 18 L 224 40 L 176 40 Z', fill: '#94a3b8', opacity: 0.85 },
      { step: 1, kind: 'shade', d: 'M 224 18 L 272 18 L 272 40 L 224 40 Z', fill: '#475569', opacity: 0.9 },
      { step: 1, kind: 'shade', d: 'M 272 18 L 320 18 L 320 40 L 272 40 Z', fill: '#0f172a', opacity: 0.95 },
      { step: 1, kind: 'shade', d: circlePath(196, 174, 68), fill: 'url(#g-sphere)', opacity: 0.76 },
      {
        step: 1,
        kind: 'shade',
        d: 'M 148 122 Q 141 98 147 93 Q 154 91 166 112 Z',
        fill: '#94a3b8',
        opacity: 0.35,
        soft: true
      },
      {
        step: 1,
        kind: 'shade',
        d: 'M 244 122 Q 251 98 245 93 Q 238 91 226 112 Z',
        fill: '#475569',
        opacity: 0.55,
        soft: true
      },
      { step: 1, kind: 'guide', d: 'M 234 118 Q 204 182 144 216', hideFromStep: 3 },
      // Step 2: core shadow + cast shadow + occlusion + cute kawaii cat face (^ ω ^)
      {
        step: 2,
        kind: 'shade',
        d: 'M 244 126 A 66 66 0 0 1 154 226 Q 214 212 238 168 Q 248 148 244 126 Z',
        fill: '#1e293b',
        opacity: 0.42,
        soft: true
      },
      { step: 2, kind: 'shade', d: ellipsePath(250, 246, 78, 15), fill: '#334155', opacity: 0.48, soft: true },
      { step: 2, kind: 'shade', d: ellipsePath(206, 243, 34, 6.5), fill: '#0f172a', opacity: 0.85, soft: true },
      {
        step: 2,
        kind: 'shade',
        d: ellipsePath(161, 188, 8.5, 4.5) + ' ' + ellipsePath(231, 188, 8.5, 4.5),
        fill: '#64748b',
        opacity: 0.28,
        soft: true
      },
      {
        step: 2,
        kind: 'ink',
        d: 'M 149 121 Q 142 99 148 94 Q 154 92 165 111 M 243 121 Q 250 99 244 94 Q 238 92 227 111',
        strokeWidth: 1.5
      },
      {
        step: 2,
        kind: 'ink',
        d: 'M 164 176 Q 173 165 182 176 M 210 176 Q 219 165 228 176',
        strokeWidth: 2.3
      },
      {
        step: 2,
        kind: 'ink',
        d: ellipsePath(196, 181, 2.3, 1.6),
        fill: '#1e293b',
        strokeWidth: 0.6
      },
      {
        step: 2,
        kind: 'ink',
        d: 'M 185 189 Q 190.5 196 196 189 Q 201.5 196 207 189',
        strokeWidth: 2
      },
      {
        step: 2,
        kind: 'detail',
        d: 'M 139 179 L 152 181 M 140 189 L 153 188 M 253 179 L 240 181 M 252 189 L 239 188',
        strokeWidth: 1.4
      },
      // Step 3: crisp orb outline + rubber crystal highlights + reflected rim + floating stars
      { step: 3, kind: 'ink', d: circlePath(196, 174, 68), strokeWidth: 1.8, opacity: 0.86 },
      { step: 3, kind: 'highlight', d: ellipsePath(162, 140, 15, 10), fill: '#ffffff', opacity: 0.94, soft: true },
      { step: 3, kind: 'highlight', d: circlePath(147, 156, 4.2), fill: '#ffffff', opacity: 0.96 },
      {
        step: 3,
        kind: 'highlight',
        d: 'M 248 200 A 60 60 0 0 1 188 234',
        strokeWidth: 4,
        opacity: 0.65,
        soft: true
      },
      {
        step: 3,
        kind: 'detail',
        d: 'M 86 112 Q 87 123 98 124 Q 87 125 86 136 Q 85 125 74 124 Q 85 123 86 112 Z M 308 98 Q 309 111 322 112 Q 309 113 308 126 Q 307 113 294 112 Q 307 111 308 98 Z M 320 166 Q 321 173 328 174 Q 321 175 320 182 Q 319 175 312 174 Q 319 173 320 166 Z',
        strokeWidth: 1.4,
        fill: '#f8fafc'
      },
      {
        step: 3,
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
        title: 'Círculo base y cruz de proporciones',
        instruction:
          'Con HB muy suave dibujá un círculo grande para la cabeza y trazá una cruz bien derecha en el centro. Agregá una línea horizontal más abajo para el alto de los ojos y una rayita cortita para ubicar el mentón.',
        tip: 'La cruz es tu brújula: te ayuda a que los dos ojos queden a la misma altura y la carita bien simétrica.',
        action: 'suave'
      },
      {
        title: 'Mentón anime suave, orejas y cuello',
        instruction:
          'Desde los costados del círculo bajá con curvas suaves hacia el mentón en puntita dulce (sin hacerlo cuadrado). Sumá las orejitas justo a la altura de los ojos, el cuello fino y el escote de la remera.',
        tip: 'Fijate que en estilo anime el mentón queda un poquito más abajo del círculo, formando una V suavecita.',
        action: 'normal'
      },
      {
        title: 'Ojos grandes anime, naricita y sonrisa',
        instruction:
          'Dentro de la franja de la cruz dibujá dos ojos grandes dejando un ojo de espacio entre medio. Engrosá las pestañas de arriba, pintá el iris con degradado y dejá dos brillitos bien blancos. Agregá una naricita chiquita y una sonrisa tierna.',
        tip: 'Las pestañas de arriba bien marcadas y los brillitos blancos son lo que le dan vida al instante a cualquier ojo anime.',
        action: 'normal'
      },
      {
        title: 'Flequillo bob, volumen del pelo y sombras suaves',
        instruction:
          'Dibujá el corte bob con volumen por fuera del círculo (el pelo nunca va pegado al cráneo) y mechones de flequillo sobre la frente. Sombreá suave debajo del mentón y atrás del cuello, y sacá un brillo en curva en la corona.',
        tip: 'Borrá suavemente el círculo y la cruz guía cuando termines: ¡vas a ver qué profesional queda tu personaje!',
        action: 'firme'
      }
    ],
    strokes: [
      // Step 0: Loomis-style anime circle + cross + eye band + chin mark (all hidden on final step)
      { step: 0, kind: 'guide', d: circlePath(200, 126, 66), hideFromStep: 3 },
      { step: 0, kind: 'guide', d: 'M 200 40 L 200 242', hideFromStep: 3 },
      { step: 0, kind: 'guide', d: 'M 122 134 L 278 134 M 128 168 L 272 168', hideFromStep: 3 },
      { step: 0, kind: 'guide', d: 'M 178 224 L 222 224', hideFromStep: 3 },
      // Step 1: soft tapered anime chin + ears + neck & collar
      {
        step: 1,
        kind: 'ink',
        d: 'M 136 144 Q 137 182 158 206 Q 180 223 200 225 Q 220 223 242 206 Q 263 182 264 144',
        strokeWidth: 2.2
      },
      {
        step: 1,
        kind: 'ink',
        d: 'M 136 150 Q 123 150 124 168 Q 126 184 140 183 M 264 150 Q 277 150 276 168 Q 274 184 260 183',
        strokeWidth: 1.9
      },
      {
        step: 1,
        kind: 'detail',
        d: 'M 133 159 Q 129 167 135 174 M 267 159 Q 271 167 265 174',
        strokeWidth: 1.2
      },
      {
        step: 1,
        kind: 'ink',
        d: 'M 183 218 L 181 252 M 217 218 L 219 252 M 181 250 Q 154 256 134 276 M 219 250 Q 246 256 266 276 M 176 252 Q 200 268 224 252',
        strokeWidth: 2
      },
      // Step 2: expressive big anime eyes + cute nose dot + sweet smile + eyebrows
      {
        step: 2,
        kind: 'shade',
        d: ellipsePath(167, 155, 11.2, 13) + ' ' + ellipsePath(233, 155, 11.2, 13),
        fill: 'url(#g-iris)',
        opacity: 0.92
      },
      {
        step: 2,
        kind: 'ink',
        d: ellipsePath(167, 156, 4.4, 5.4) + ' ' + ellipsePath(233, 156, 4.4, 5.4),
        fill: '#0f172a',
        strokeWidth: 0.6
      },
      {
        step: 2,
        kind: 'ink',
        d: 'M 147 148 Q 165 133 184 147 M 216 147 Q 235 133 253 148',
        strokeWidth: 3.4
      },
      {
        step: 2,
        kind: 'ink',
        d: 'M 148 148 L 142 143 M 151 144 L 146 139 M 252 148 L 258 143 M 249 144 L 254 139 M 153 168 Q 167 172 180 167 M 220 167 Q 233 172 247 168',
        strokeWidth: 1.5
      },
      {
        step: 2,
        kind: 'detail',
        d: 'M 152 135 Q 166 128 180 135 M 220 135 Q 234 128 248 135',
        strokeWidth: 1.2
      },
      {
        step: 2,
        kind: 'ink',
        d: 'M 152 125 Q 167 119 182 124 M 218 124 Q 233 119 248 125',
        strokeWidth: 1.7
      },
      {
        step: 2,
        kind: 'highlight',
        d: circlePath(161, 148, 3.8) + ' ' + circlePath(227, 148, 3.8),
        fill: '#ffffff',
        opacity: 0.98
      },
      {
        step: 2,
        kind: 'highlight',
        d: circlePath(173, 162, 2) + ' ' + circlePath(239, 162, 2),
        fill: '#ffffff',
        opacity: 0.96
      },
      {
        step: 2,
        kind: 'ink',
        d: 'M 198 178 Q 200 181 202 178 M 189 197 Q 200 206 211 197',
        strokeWidth: 1.9
      },
      // Step 3: graceful anime bob haircut + sweeping bangs + hair sheen & soft shading + sparkles
      {
        step: 3,
        kind: 'shade',
        d: 'M 200 42 Q 130 44 114 118 Q 106 180 128 228 Q 146 238 160 224 Q 144 196 140 144 Q 146 130 160 120 Q 170 132 176 124 Q 186 112 198 134 Q 210 118 222 128 Q 232 114 244 124 Q 254 134 260 144 Q 256 196 240 224 Q 254 238 272 228 Q 294 180 286 118 Q 270 44 200 42 Z',
        fill: 'url(#g-hair-sheen)',
        opacity: 0.3
      },
      {
        step: 3,
        kind: 'shade',
        d: 'M 142 184 L 182 218 L 180 246 L 136 228 Z M 258 184 L 218 218 L 220 246 L 264 228 Z',
        fill: '#1e293b',
        opacity: 0.42,
        soft: true
      },
      {
        step: 3,
        kind: 'shade',
        d: 'M 182 218 Q 200 236 218 218 L 219 238 Q 200 246 181 238 Z',
        fill: '#334155',
        opacity: 0.42,
        soft: true
      },
      {
        step: 3,
        kind: 'shade',
        d: ellipsePath(154, 177, 8, 4) + ' ' + ellipsePath(246, 177, 8, 4),
        fill: '#64748b',
        opacity: 0.24,
        soft: true
      },
      {
        step: 3,
        kind: 'ink',
        d: 'M 200 42 Q 130 44 114 118 Q 106 180 128 228 Q 146 238 160 224 Q 148 206 144 184',
        strokeWidth: 2.3
      },
      {
        step: 3,
        kind: 'ink',
        d: 'M 200 42 Q 270 44 286 118 Q 294 180 272 228 Q 254 238 240 224 Q 252 206 256 184',
        strokeWidth: 2.3
      },
      {
        step: 3,
        kind: 'ink',
        d: 'M 137 146 Q 134 114 156 96 Q 149 118 156 132 Q 166 116 174 92 Q 173 116 182 130 Q 190 110 198 86 Q 196 116 203 136 Q 214 114 218 90 Q 222 114 230 128 Q 238 112 244 96 Q 252 116 246 132 Q 262 118 263 146',
        strokeWidth: 2
      },
      {
        step: 3,
        kind: 'ink',
        d: 'M 136 142 Q 130 178 144 206 M 264 142 Q 270 178 256 206',
        strokeWidth: 1.7
      },
      {
        step: 3,
        kind: 'highlight',
        d: 'M 142 82 Q 200 66 258 82',
        strokeWidth: 6.5,
        opacity: 0.72,
        soft: true
      },
      {
        step: 3,
        kind: 'detail',
        d: 'M 184 54 Q 144 82 128 156 M 216 54 Q 256 82 272 156 M 198 42 Q 202 58 198 76',
        strokeWidth: 1.3,
        opacity: 0.68
      },
      {
        step: 3,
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
        title: 'Eje de equilibrio y bloques 3D base',
        instruction:
          'Trazá primero una línea vertical bien derecha en el centro (eje de equilibrio) y la línea del piso. Encima armá tu avatar con bloques simples: cabeza redondeada, torso trapecio, pollera, cilindros para los brazos y dos bloques para las piernas.',
        tip: 'Todos los diseñadores de videojuegos empiezan con bloques simples para que el personaje quede equilibrado y no se caiga de costado.',
        action: 'suave'
      },
      {
        title: 'Silueta del outfit: buzo oversize, pollera y zapatillas',
        instruction:
          'Usando tus bloques como molde, vestí al personaje: dibujá el buzo oversize con mangas anchas, manitos redondas, pollera acampanada, piernas y zapatillas chunky bien apoyadas en el piso.',
        tip: 'Fijate cómo la ropa envuelve los bloques y sobresale un poquito en las mangas y la pollera para dar sensación de tela.',
        action: 'normal'
      },
      {
        title: 'Auriculares con orejitas de gato, carita y estrella',
        instruction:
          'Agregá la vincha curva de los auriculares rodeando la cabeza, las orejitas de gatito arriba y las almohadillas a los costados. Sumá el flequillo, los ojos chibi brillantes, la sonrisa, los cordones, la estrella del buzo y los pliegues de la pollera.',
        tip: 'En los ojos chibi bien oscuros, un solo puntito blanco arriba a la izquierda los hace brillar al instante.',
        action: 'normal'
      },
      {
        title: 'Sombreado 3D, piso y detalles gamer',
        instruction:
          'Sombreá el lado derecho de los bloques (buzo, mangas, pollera y auriculares) para dar volumen 3D y agregá la sombra ovalada debajo de las zapatillas. Terminá con cordones, brillos en los auris y destellitos.',
        tip: '¡Mirá cómo la sombra en el piso hace que tu avatar parezca parado de verdad en la pantalla!',
        action: 'firme'
      }
    ],
    strokes: [
      // Step 0: balance line + geometric 3D construction blocks (hidden on final step)
      { step: 0, kind: 'guide', d: 'M 200 18 L 200 282 M 126 276 L 274 276', hideFromStep: 3 },
      {
        step: 0,
        kind: 'guide',
        d: 'M 162 72 Q 162 49 200 49 Q 238 49 238 72 L 238 94 Q 238 115 200 115 Q 162 115 162 94 Z M 164 86 L 236 86',
        hideFromStep: 3
      },
      {
        step: 0,
        kind: 'guide',
        d: 'M 174 120 L 226 120 L 240 184 L 160 184 Z M 164 184 L 236 184 L 248 216 L 152 216 Z',
        hideFromStep: 3
      },
      {
        step: 0,
        kind: 'guide',
        d: 'M 172 124 L 152 128 L 130 178 L 150 182 Z M 228 124 L 248 128 L 270 178 L 250 182 Z',
        hideFromStep: 3
      },
      {
        step: 0,
        kind: 'guide',
        d: 'M 168 216 L 190 216 L 190 268 L 164 268 Z M 210 216 L 232 216 L 236 268 L 210 268 Z',
        hideFromStep: 3
      },
      // Step 1: character outfit silhouette wrapped over blocks
      {
        step: 1,
        kind: 'ink',
        d: 'M 162 76 L 162 94 Q 162 115 200 115 Q 238 115 238 94 L 238 76',
        strokeWidth: 2.2
      },
      {
        step: 1,
        kind: 'ink',
        d: 'M 174 116 Q 200 130 226 116 M 172 118 Q 152 122 145 138 L 128 178 Q 134 185 148 184 L 160 152 M 228 118 Q 248 122 255 138 L 272 178 Q 266 185 252 184 L 240 152',
        strokeWidth: 2.2
      },
      {
        step: 1,
        kind: 'ink',
        d: 'M 132 181 Q 129 193 139 194 Q 147 194 147 184 M 268 181 Q 271 193 261 194 Q 253 194 253 184',
        strokeWidth: 2
      },
      {
        step: 1,
        kind: 'ink',
        d: 'M 161 148 L 158 182 Q 200 190 242 182 L 239 148 M 162 184 L 152 214 Q 200 223 248 214 L 238 184',
        strokeWidth: 2.2
      },
      {
        step: 1,
        kind: 'ink',
        d: 'M 169 217 L 166 254 M 191 218 L 190 254 M 209 218 L 210 254 M 231 217 L 234 254',
        strokeWidth: 2.1
      },
      {
        step: 1,
        kind: 'ink',
        d: 'M 165 252 Q 154 256 152 268 Q 152 276 164 276 L 190 276 Q 194 276 194 268 L 191 252 Z M 209 252 L 206 268 Q 206 276 210 276 L 236 276 Q 248 276 248 268 Q 246 256 235 252 Z',
        strokeWidth: 2.2
      },
      // Step 2: cat-ear headphones, smooth chibi bangs, face, hoodie star, skirt pleats & soles
      {
        step: 2,
        kind: 'ink',
        d: 'M 154 78 Q 154 32 200 32 Q 246 32 246 78 M 162 76 Q 162 42 200 42 Q 238 42 238 76',
        strokeWidth: 2.2
      },
      {
        step: 2,
        kind: 'ink',
        d: 'M 162 48 L 154 22 Q 156 18 162 21 L 180 36 M 238 48 L 246 22 Q 244 18 238 21 L 220 36',
        strokeWidth: 2.1
      },
      {
        step: 2,
        kind: 'ink',
        d: 'M 154 72 Q 144 72 144 88 Q 144 104 154 104 L 162 104 L 162 72 Z M 246 72 Q 256 72 256 88 Q 256 104 246 104 L 238 104 L 238 72 Z',
        strokeWidth: 2.1
      },
      {
        step: 2,
        kind: 'ink',
        d: 'M 162 75 Q 174 68 184 56 Q 186 68 194 74 Q 202 64 206 54 Q 214 66 224 72 Q 232 66 238 75',
        strokeWidth: 2
      },
      {
        step: 2,
        kind: 'ink',
        d: 'M 158 104 Q 152 114 158 122 Q 165 117 167 109 M 242 104 Q 248 114 242 122 Q 235 117 233 109',
        strokeWidth: 1.8
      },
      {
        step: 2,
        kind: 'ink',
        d: ellipsePath(181, 87, 5.5, 6.8) + ' ' + ellipsePath(219, 87, 5.5, 6.8),
        fill: '#1e293b',
        strokeWidth: 0.6
      },
      {
        step: 2,
        kind: 'highlight',
        d: circlePath(179, 84, 2.2) + ' ' + circlePath(217, 84, 2.2),
        fill: '#ffffff',
        opacity: 0.98
      },
      {
        step: 2,
        kind: 'ink',
        d: 'M 193 98 Q 200 105 207 98',
        strokeWidth: 1.9
      },
      {
        step: 2,
        kind: 'ink',
        d: 'M 200 141 L 204 151 L 214 151 L 206 158 L 209 168 L 200 163 L 191 168 L 194 158 L 186 151 L 196 151 Z',
        strokeWidth: 1.8
      },
      {
        step: 2,
        kind: 'ink',
        d: 'M 190 124 L 188 142 M 210 124 L 212 142 M 160 174 Q 200 181 240 174 M 131 171 L 149 176 M 269 171 L 251 176',
        strokeWidth: 1.5
      },
      {
        step: 2,
        kind: 'ink',
        d: 'M 176 187 L 170 217 M 192 188 L 190 219 M 208 188 L 210 219 M 224 187 L 230 217 M 168 236 Q 179 239 190 236 M 210 236 Q 221 239 232 236 M 153 269 L 193 269 M 207 269 L 247 269',
        strokeWidth: 1.5
      },
      // Step 3: 3D block shading, ground shadow, headphone/sneaker details & sparkles
      { step: 3, kind: 'shade', d: ellipsePath(200, 277, 66, 9), fill: '#334155', opacity: 0.42, soft: true },
      {
        step: 3,
        kind: 'shade',
        d: 'M 216 122 L 239 148 L 242 182 Q 226 186 214 186 Z M 242 126 L 255 138 L 272 178 Q 262 184 252 184 L 240 152 Z',
        fill: '#475569',
        opacity: 0.34,
        soft: true
      },
      {
        step: 3,
        kind: 'shade',
        d: 'M 208 188 L 238 184 L 248 214 L 210 219 Z M 162 184 L 176 187 L 170 217 L 152 214 Z',
        fill: '#334155',
        opacity: 0.32,
        soft: true
      },
      {
        step: 3,
        kind: 'shade',
        d: 'M 246 72 Q 256 72 256 88 Q 256 104 246 104 L 238 104 L 238 72 Z M 200 141 L 204 151 L 214 151 L 206 158 L 209 168 L 200 163 L 191 168 L 194 158 L 186 151 L 196 151 Z',
        fill: '#64748b',
        opacity: 0.32
      },
      {
        step: 3,
        kind: 'shade',
        d: ellipsePath(171, 96, 4.5, 2.5) + ' ' + ellipsePath(229, 96, 4.5, 2.5),
        fill: '#64748b',
        opacity: 0.25,
        soft: true
      },
      {
        step: 3,
        kind: 'detail',
        d: 'M 164 42 L 159 28 L 173 37 Z M 236 42 L 241 28 L 227 37 Z M 168 258 L 182 258 M 166 263 L 180 263 M 218 258 L 232 258 M 220 263 L 234 263',
        strokeWidth: 1.3
      },
      {
        step: 3,
        kind: 'highlight',
        d: 'M 170 40 Q 190 34 210 38 M 158 264 Q 164 258 172 258 M 228 258 Q 236 258 242 264',
        strokeWidth: 2.6,
        opacity: 0.85
      },
      {
        step: 3,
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
        title: 'Grandes siluetas primero (sin detalles todavía)',
        instruction:
          'Con HB muy suave encajá primero las formas grandes de todo el paisaje: el rectángulo de la casita, el triángulo curvo del techo, dos óvalos a los costados para los arbustos, una nube mullida y la loma suave del jardín.',
        tip: '¡Regla de oro del dibujo! Si primero ubicás las masas grandes, todo entra cómodo en la hoja y queda súper armonioso.',
        action: 'suave'
      },
      {
        title: 'Techo curvo cozy, chimenea con corazón y arbustos',
        instruction:
          'Dale forma de cuento al techo con bordes curvos gruesitos que sobresalen. Dibujá las paredes, la chimenea con un corazoncito soltando nubecitas de humo, la nube del cielo y el contorno mullido de los arbustos.',
        tip: 'Hacer el techo un poquito curvo hacia afuera le da al toque ese estilo tierno y acogedor de Heartopia.',
        action: 'normal'
      },
      {
        title: 'Ventana redonda, puerta con arco y caminito de piedras',
        instruction:
          'Agregá la ventana redonda en el ático, la puerta de madera con arco y picaporte, dos ventanitas con maceteros a los costados y un caminito serpenteante de piedras redondas hacia adelante.',
        tip: 'Hacé las piedras más grandes adelante y más chiquitas cerca de la puerta: ¡ese truco crea profundidad de perspectiva!',
        action: 'normal'
      },
      {
        title: 'Luz, sombra de volumen, tejas y florcitas',
        instruction:
          'Con 2B/4B marcá la sombra debajo del alero del techo, oscurecé suavemente el lado derecho de la casita y la base curva de los arbustos. Terminá con líneas de tejas, florcitas, pastito y brillos en el techo y ventanas.',
        tip: 'La sombra bien marcada justo debajo del techo separa el techo de la pared y hace que la casita salte en 3D.',
        action: 'firme'
      }
    ],
    strokes: [
      // Step 0: big silhouette guide masses (hidden on final step) + soft garden hill
      {
        step: 0,
        kind: 'guide',
        d: 'M 122 152 L 278 152 L 278 236 L 122 236 Z M 90 156 L 200 58 L 310 156 Z',
        hideFromStep: 3
      },
      {
        step: 0,
        kind: 'guide',
        d: ellipsePath(90, 218, 42, 24) + ' ' + ellipsePath(310, 218, 42, 24) + ' ' + ellipsePath(72, 60, 34, 16),
        hideFromStep: 3
      },
      {
        step: 0,
        kind: 'ink',
        d: 'M 28 242 Q 112 232 178 236 M 222 236 Q 290 232 372 240',
        strokeWidth: 1.5,
        opacity: 0.65
      },
      // Step 1: lush curved cottage roof, walls, heart chimney + smoke puffs, sky cloud & fluffy bushes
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
      {
        step: 1,
        kind: 'ink',
        d: 'M 248 104 L 248 70 L 276 70 L 276 126 M 243 70 L 281 70 L 281 62 L 243 62 Z',
        strokeWidth: 2.1
      },
      {
        step: 1,
        kind: 'ink',
        d: 'M 262 94 C 254 88 254 80 259 80 C 261 80 262 82 262 83 C 262 82 263 80 265 80 C 270 80 270 88 262 94 Z',
        strokeWidth: 1.6
      },
      {
        step: 1,
        kind: 'ink',
        d: circlePath(266, 50, 6.5) + ' ' + ellipsePath(283, 36, 10.5, 8) + ' M 298 26 Q 296 16 306 16 Q 312 10 322 14 Q 332 14 332 24 Q 334 32 322 32 L 304 32 Q 296 32 298 26 Z',
        strokeWidth: 1.6
      },
      {
        step: 1,
        kind: 'ink',
        d: 'M 44 74 Q 36 74 36 66 Q 36 57 46 56 Q 50 44 64 44 Q 76 44 82 53 Q 92 50 98 58 Q 106 60 106 68 Q 106 74 96 74 Z',
        strokeWidth: 1.7
      },
      {
        step: 1,
        kind: 'ink',
        d: 'M 52 240 Q 42 230 50 216 Q 56 202 72 204 Q 84 188 104 194 Q 122 196 126 212 Q 134 222 128 238 Z M 272 238 Q 266 222 274 212 Q 278 196 296 194 Q 316 188 328 204 Q 344 202 350 216 Q 358 230 348 240 Z',
        strokeWidth: 2.1
      },
      // Step 2: round attic window, arched wooden door, side cottage windows & stepping stone path
      {
        step: 2,
        kind: 'ink',
        d: circlePath(200, 132, 15.5) + ' ' + circlePath(200, 132, 11.5) + ' M 200 120.5 L 200 143.5 M 188.5 132 L 211.5 132',
        strokeWidth: 1.7
      },
      {
        step: 2,
        kind: 'ink',
        d: 'M 176 236 L 176 198 A 24 24 0 0 1 224 198 L 224 236 M 181 236 L 181 199 A 19 19 0 0 1 219 199 L 219 236',
        strokeWidth: 2
      },
      {
        step: 2,
        kind: 'ink',
        d: 'M 194 182 L 194 236 M 206 182 L 206 236 ' + circlePath(211, 212, 2.3),
        strokeWidth: 1.4
      },
      {
        step: 2,
        kind: 'ink',
        d: 'M 136 178 L 162 178 L 162 204 L 136 204 Z M 149 178 L 149 204 M 136 191 L 162 191 M 132 204 L 166 204 L 164 211 L 134 211 Z',
        strokeWidth: 1.7
      },
      {
        step: 2,
        kind: 'ink',
        d: 'M 238 178 L 264 178 L 264 204 L 238 204 Z M 251 178 L 251 204 M 238 191 L 264 191 M 234 204 L 268 204 L 266 211 L 236 211 Z',
        strokeWidth: 1.7
      },
      {
        step: 2,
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
      // Step 3: eaves occlusion, right-side volume shading, bush depth, roof shingles, flowers & sunlight glints
      {
        step: 3,
        kind: 'shade',
        d: 'M 200 56 Q 256 116 310 154 Q 304 166 288 164 Q 242 136 200 88 Z',
        fill: '#475569',
        opacity: 0.34
      },
      {
        step: 3,
        kind: 'shade',
        d: 'M 122 158 Q 160 136 200 90 Q 240 136 278 158 L 278 174 Q 240 152 200 106 Q 160 152 122 174 Z',
        fill: '#1e293b',
        opacity: 0.36,
        soft: true
      },
      {
        step: 3,
        kind: 'shade',
        d: 'M 228 158 L 278 158 L 278 236 L 228 236 Z',
        fill: 'url(#g-lr-soft)',
        opacity: 0.25,
        soft: true
      },
      {
        step: 3,
        kind: 'shade',
        d: circlePath(200, 132, 11.5) + ' M 136 178 L 162 178 L 162 204 L 136 204 Z M 238 178 L 264 178 L 264 204 L 238 204 Z',
        fill: 'url(#g-tb-soft)',
        opacity: 0.42
      },
      {
        step: 3,
        kind: 'shade',
        d: 'M 54 224 Q 90 232 128 222 Q 132 232 128 238 L 52 240 Z M 272 222 Q 310 232 348 224 L 348 240 L 272 238 Z',
        fill: '#334155',
        opacity: 0.36,
        soft: true
      },
      {
        step: 3,
        kind: 'detail',
        d: 'M 184 82 Q 192 88 200 80 Q 208 88 216 82 M 156 112 Q 166 118 174 108 M 226 108 Q 234 118 244 112 M 126 138 Q 136 144 146 134 M 254 134 Q 264 144 274 138',
        strokeWidth: 1.3,
        opacity: 0.72
      },
      {
        step: 3,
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
        step: 3,
        kind: 'detail',
        d: 'M 146 254 L 150 246 L 153 254 M 252 256 L 255 248 L 259 256 M 120 266 L 124 259 L 128 266',
        strokeWidth: 1.3,
        opacity: 0.7
      },
      {
        step: 3,
        kind: 'highlight',
        d: 'M 106 146 Q 152 112 194 66 M 194 126 L 200 122 M 140 186 L 146 181 M 242 186 L 248 181',
        strokeWidth: 2.8,
        opacity: 0.85
      }
    ]
  }
];
