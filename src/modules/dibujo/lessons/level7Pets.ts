import type { DrawingLesson } from '../types';
import { circlePath, ellipsePath } from './svgHelpers';

export const LEVEL_7_LESSONS: DrawingLesson[] = [
  {
    id: 'n7-gatito-durmiendo-nube',
    levelId: 'nivel-7',
    order: 25,
    title: 'Gatito Dormido en una Nube con Estrellas',
    subtitle: 'Cuerpo hecho bolita, patitas guardadas, nube con volumen y sombra suave',
    emoji: '☁️',
    category: 'mascotas',
    difficulty: 'Intermedio',
    durationMinutes: 12,
    materials: ['Lápiz HB y 2B', 'Goma moldeable', 'Difumino o papel tissue', 'Hoja de dibujo'],
    steps: [
      {
        title: 'Óvalo de cabeza y cruz',
        instruction: 'Con lápiz suave trazá el óvalo de la cabeza y la cruz facial.',
        action: 'suave'
      },
      {
        title: 'Cuerpo bolita y base nube',
        instruction: 'Sumá un óvalo grande a la derecha para el cuerpo y otro abajo para la nube.',
        tip: 'El cuerpo acurrucado forma una curva suave como medialuna.',
        action: 'suave'
      },
      {
        title: 'Cabecita y orejas redondas',
        instruction: 'Definí las orejas redondeadas, su interior y las mejillas suaves.',
        action: 'normal'
      },
      {
        title: 'Ojitos dormidos y nariz',
        instruction: 'Dibujá dos curvas cerradas con pestañitas y la nariz chiquita.',
        action: 'normal'
      },
      {
        title: 'Boquita en "w" y bigotes',
        instruction: 'Agregá la sonrisa en "w" bajo la nariz y los bigotes a los lados.',
        action: 'normal'
      },
      {
        title: 'Lomo curvo y patitas',
        instruction: 'Trazá el lomo en media luna y las dos patitas guardadas bajo la pera.',
        tip: 'Apoyar la carita sobre las patitas transmite mucha calma.',
        action: 'normal'
      },
      {
        title: 'Cola esponjosa y rayitas',
        instruction: 'Envolvé el cuerpo con la cola mullida y sumá rayitas en frente y lomo.',
        action: 'normal'
      },
      {
        title: 'Nube mullida alrededor',
        instruction: 'Rodeá al gatito con pompones redondos y curvas suaves de la nube.',
        action: 'normal'
      },
      {
        title: 'Luna, estrellas y "z z"',
        instruction: 'Dibujá la media luna, tres destellos flotando y las "z z" de sueño.',
        action: 'firme'
      },
      {
        title: 'Sombras suaves y rubor',
        instruction: 'Sombreá la base de la nube, el apoyo del gatito, la luna y el rubor.',
        tip: 'Concentrá la sombra abajo para que la nube parezca 3D.',
        action: 'firme'
      },
      {
        title: 'Brillos mágicos con goma',
        instruction: 'Levantá brillos en los pompones altos, la coronilla y las estrellas.',
        action: 'goma'
      }
    ],
    strokes: [
      // Guides: head oval, curled crescent body oval, cloud volume oval, face cross
      { step: 0, kind: 'guide', d: ellipsePath(152, 148, 44, 36), hideFromStep: 9 },
      { step: 1, kind: 'guide', d: ellipsePath(224, 166, 62, 40), hideFromStep: 9 },
      { step: 1, kind: 'guide', d: ellipsePath(200, 218, 124, 38), hideFromStep: 9 },
      { step: 0, kind: 'guide', d: 'M 114 152 Q 152 160 190 152 M 152 114 Q 154 148 152 182', hideFromStep: 6 },
      // Curled kitten head, ears, crescent back, tucked front paws & wrapped fluffy tail
      {
        step: 2,
        kind: 'ink',
        d: 'M 118 124 C 106 104 106 90 116 88 C 126 86 138 100 144 113 Q 155 110 166 113 C 174 99 184 86 193 90 C 201 94 198 110 190 124'
      },
      {
        step: 2,
        kind: 'ink',
        d: 'M 118 124 C 105 142 106 168 125 181 M 190 124 C 198 140 198 166 180 182 M 148 184 Q 153 186 158 184'
      },
      {
        step: 5,
        kind: 'ink',
        d: 'M 192 126 C 224 114 268 126 282 158 C 290 176 284 194 270 202'
      },
      // Tucked front paws under the chin
      {
        step: 5,
        kind: 'ink',
        d: 'M 124 185 C 122 177 136 174 146 181 C 152 186 148 197 136 197 C 128 197 125 192 124 185 Z',
        fill: '#fffdf8'
      },
      {
        step: 5,
        kind: 'ink',
        d: 'M 157 186 C 157 178 172 176 178 183 C 184 190 178 199 166 199 C 159 199 157 193 157 186 Z',
        fill: '#fffdf8'
      },
      {
        step: 5,
        kind: 'detail',
        d: 'M 132 190 L 131 196 M 139 190 L 139 196 M 164 191 L 164 198 M 171 190 L 172 197',
        strokeWidth: 1.3
      },
      // Fluffy curled tail wrapping around front
      {
        step: 6,
        kind: 'ink',
        d: 'M 272 184 C 282 204 256 220 220 216 C 198 214 190 202 198 195 C 206 188 220 196 238 196 C 254 196 264 190 264 180',
        fill: '#fffdf8'
      },
      // Peaceful closed eyes, whiskers, tabby stripes, fluffy cloud bed & stars/moon
      {
        step: 3,
        kind: 'ink',
        d: 'M 126 150 Q 136 160 146 150 M 160 150 Q 170 160 180 150',
        strokeWidth: 2.3
      },
      {
        step: 3,
        kind: 'detail',
        d: 'M 126 150 L 120 147 M 127 153 L 122 154 M 180 150 L 186 147 M 179 153 L 184 154',
        strokeWidth: 1.4
      },
      {
        step: 3,
        kind: 'ink',
        d: 'M 150 157 Q 153 155 156 157 Q 153 162 150 157 Z',
        fill: '#1e293b',
        strokeWidth: 1.2
      },
      {
        step: 4,
        kind: 'ink',
        d: 'M 145 164 Q 149 170 153 164 Q 157 170 161 164',
        strokeWidth: 1.8
      },
      {
        step: 4,
        kind: 'detail',
        d: 'M 114 154 Q 102 152 94 156 M 114 162 Q 102 164 95 168 M 192 154 Q 204 152 212 156 M 192 162 Q 204 164 211 168',
        strokeWidth: 1.3
      },
      // Inner ears & cute forehead/back tabby marks
      {
        step: 2,
        kind: 'detail',
        d: 'M 118 114 Q 114 100 120 96 Q 128 102 134 112 M 174 112 Q 182 100 188 98 Q 191 104 186 116',
        strokeWidth: 1.3
      },
      {
        step: 6,
        kind: 'detail',
        d: 'M 148 118 L 147 127 M 154 116 L 154 128 M 160 118 L 161 127 M 224 124 Q 222 136 226 144 M 238 125 Q 236 138 242 146 M 252 130 Q 250 142 256 150',
        strokeWidth: 1.5,
        opacity: 0.72
      },
      // Fluffy cloud silhouette wrapping gently around the kitten
      {
        step: 7,
        kind: 'ink',
        d: 'M 110 172 C 86 168 74 188 80 204 C 60 210 60 242 88 248 C 100 262 136 264 158 254 C 180 266 224 266 246 254 C 270 264 304 260 314 246 C 340 238 338 204 314 198 C 318 180 302 164 282 168'
      },
      {
        step: 7,
        kind: 'detail',
        d: 'M 98 202 Q 112 212 126 204 M 180 206 Q 190 212 198 208 M 268 208 Q 284 216 298 204',
        strokeWidth: 1.4,
        opacity: 0.65
      },
      // Crescent moon, kawaii 4-point sparkles & tiny sleepy "z z"
      {
        step: 8,
        kind: 'ink',
        d: 'M 328 46 C 310 50 302 68 310 84 C 318 98 338 100 348 88 C 334 90 322 82 320 68 C 318 58 322 50 328 46 Z',
        strokeWidth: 1.8
      },
      {
        step: 8,
        kind: 'ink',
        d: 'M 72 62 Q 74 74 84 76 Q 74 78 72 90 Q 70 78 60 76 Q 70 74 72 62 Z M 248 48 Q 250 56 258 58 Q 250 60 248 68 Q 246 60 238 58 Q 246 56 248 48 Z M 346 126 Q 348 132 354 134 Q 348 136 346 142 Q 344 136 338 134 Q 344 132 346 126 Z',
        strokeWidth: 1.6
      },
      {
        step: 8,
        kind: 'detail',
        d: 'M 206 94 L 216 94 L 206 104 L 216 104 M 222 78 L 230 78 L 222 86 L 230 86',
        strokeWidth: 1.4,
        opacity: 0.72
      },
      // Cloud underside shadow, kitten contact shadow, soft fur shading, blush & highlights
      {
        step: 9,
        kind: 'shade',
        d: 'M 74 226 C 78 242 96 254 136 256 C 166 256 184 264 218 262 C 254 260 296 258 318 242 C 330 232 330 218 324 214 C 314 234 280 246 246 242 C 222 252 178 252 156 242 C 126 248 92 244 74 226 Z',
        fill: '#94a3b8',
        opacity: 0.44,
        soft: true
      },
      {
        step: 9,
        kind: 'shade',
        d: ellipsePath(206, 208, 76, 12),
        fill: '#475569',
        opacity: 0.28,
        soft: true
      },
      {
        step: 9,
        kind: 'shade',
        d: 'M 196 154 C 218 144 256 150 276 178 C 274 196 256 202 224 198 C 206 196 196 182 196 154 Z',
        fill: '#64748b',
        opacity: 0.2,
        soft: true
      },
      {
        step: 9,
        kind: 'shade',
        d: ellipsePath(122, 162, 8, 4.5) + ' ' + ellipsePath(184, 162, 8, 4.5),
        fill: '#f472b6',
        opacity: 0.28,
        soft: true
      },
      {
        step: 9,
        kind: 'shade',
        d: 'M 328 46 C 310 50 302 68 310 84 C 318 98 338 100 348 88 C 334 90 322 82 320 68 C 318 58 322 50 328 46 Z',
        fill: '#cbd5e1',
        opacity: 0.45
      },
      // Crisp eraser highlights on top cloud puffs & kitten crown
      {
        step: 10,
        kind: 'highlight',
        d: 'M 86 192 Q 96 178 108 180 M 292 178 Q 306 176 312 190 M 140 120 Q 154 114 168 120 M 216 126 Q 242 122 264 136',
        strokeWidth: 2.8,
        opacity: 0.9,
        soft: true
      },
      {
        step: 10,
        kind: 'highlight',
        d: circlePath(72, 76, 3.2) + ' ' + circlePath(248, 58, 2.5),
        fill: '#ffffff',
        opacity: 0.95
      }
    ]
  },
  {
    id: 'n7-perrito-corgi-heartopia',
    levelId: 'nivel-7',
    order: 26,
    title: 'Perrito Corgi Esponjoso con Pañuelo',
    subtitle: 'Orejas grandes expresivas, hocico 3D, pechito peludo y pliegues de pañuelo',
    emoji: '🐶',
    category: 'mascotas',
    difficulty: 'Intermedio',
    durationMinutes: 13,
    materials: ['Lápiz HB y 2B', 'Goma moldeable', 'Difumino', 'Hoja de dibujo'],
    steps: [
      {
        title: 'Cabeza, hocico y ejes',
        instruction: 'Trazá el círculo de la cabeza, la cruz y el óvalo del hocico.',
        action: 'suave'
      },
      {
        title: 'Guías de orejas y cuerpo',
        instruction: 'Sumá dos triángulos grandes para las orejas y el óvalo del cuerpo.',
        tip: 'Las orejas del Corgi son casi tan altas como su cabeza.',
        action: 'suave'
      },
      {
        title: 'Orejas grandes y cachetes',
        instruction: 'Redondeá las orejas con su pliegue interno y marcá los cachetes peludos.',
        action: 'normal'
      },
      {
        title: 'Ojitos brillantes y cejas',
        instruction: 'Dibujá los dos ojos redondos oscuros y las cejitas ovaladas arriba.',
        action: 'normal'
      },
      {
        title: 'Nariz, sonrisa y pelaje',
        instruction: 'Agregá la nariz en botón, la sonrisa con lengüita y la marca del pelaje.',
        action: 'normal'
      },
      {
        title: 'Pañuelo con nudo y pliegues',
        instruction: 'Envolvé el cuello con el pañuelo, el pico con pliegues y el nudito.',
        tip: 'Los pliegues salen desde el cuello y se abren hacia la punta.',
        action: 'normal'
      },
      {
        title: 'Pechito esponjoso',
        instruction: 'Dibujá el mechón peludo del pecho asomando debajo del pañuelo.',
        action: 'normal'
      },
      {
        title: 'Patitas delanteras cortas',
        instruction: 'Trazá las dos patitas cortitas y firmes apoyadas al frente.',
        action: 'normal'
      },
      {
        title: 'Lomo, pata trasera y colita',
        instruction: 'Cerrá la espalda redondita, la pata de atrás, la cola pompón y los deditos.',
        action: 'normal'
      },
      {
        title: 'Sombreado del pelaje',
        instruction: 'Sombreá orejas, frente y lomo dejando blancos el hocico y el pecho.',
        tip: 'Ese contraste bicolor crea el look clásico de Corgi.',
        action: 'firme'
      },
      {
        title: 'Sombras de apoyo y rubor',
        instruction: 'Pintá suave el pañuelo, su sombra en el pecho, el piso y el rubor.',
        action: 'firme'
      },
      {
        title: 'Brillos en ojos y nariz',
        instruction: 'Levantá los destellos blancos en los ojos y el brillo de la nariz.',
        action: 'goma'
      }
    ],
    strokes: [
      // Construction guides (head, 3D snout oval, big ear triangles, sitting body)
      { step: 0, kind: 'guide', d: circlePath(188, 108, 46), hideFromStep: 10 },
      { step: 0, kind: 'guide', d: ellipsePath(188, 126, 22, 16), hideFromStep: 10 },
      { step: 0, kind: 'guide', d: 'M 188 58 L 188 156 M 142 108 L 234 108', hideFromStep: 6 },
      { step: 1, kind: 'guide', d: 'M 146 82 L 116 28 L 166 66 M 210 66 L 260 28 L 230 82', hideFromStep: 6 },
      { step: 1, kind: 'guide', d: ellipsePath(214, 206, 62, 50), hideFromStep: 10 },
      // Expressive big Corgi ears, fluffy cheeks, eyes, 3D snout, smile & coat mask
      {
        step: 2,
        kind: 'ink',
        d: 'M 146 84 C 128 64 114 40 120 30 C 128 22 152 44 166 66 Q 188 60 210 66 C 224 44 248 22 256 30 C 262 40 248 64 230 84'
      },
      {
        step: 2,
        kind: 'detail',
        d: 'M 144 76 C 134 62 126 46 128 40 C 136 42 148 56 156 68 M 232 76 C 242 62 250 46 248 40 C 240 42 228 56 220 68',
        strokeWidth: 1.5
      },
      {
        step: 2,
        kind: 'ink',
        d: 'M 146 84 C 132 96 128 116 138 128 C 142 136 148 142 156 146 M 230 84 C 244 96 248 116 238 128 C 234 136 228 142 220 146'
      },
      // Cute cheek fur tufts
      {
        step: 2,
        kind: 'detail',
        d: 'M 134 116 L 128 122 L 136 126 M 242 116 L 248 122 L 240 126',
        strokeWidth: 1.5
      },
      // Sparkly eyes + classic Corgi eyebrows
      { step: 3, kind: 'ink', d: circlePath(162, 108, 9.5), fill: '#1e293b' },
      { step: 3, kind: 'ink', d: circlePath(214, 108, 9.5), fill: '#1e293b' },
      {
        step: 3,
        kind: 'detail',
        d: ellipsePath(164, 91, 5.5, 3) + ' ' + ellipsePath(212, 91, 5.5, 3),
        strokeWidth: 1.3,
        opacity: 0.72
      },
      // 3D button nose, smile & tiny happy tongue
      {
        step: 4,
        kind: 'ink',
        d: 'M 180 117 Q 188 112 196 117 Q 197 125 188 128 Q 179 125 180 117 Z',
        fill: '#1e293b',
        strokeWidth: 1.4
      },
      {
        step: 4,
        kind: 'ink',
        d: 'M 173 130 Q 180 137 188 131 Q 196 137 203 130',
        strokeWidth: 1.9
      },
      {
        step: 4,
        kind: 'ink',
        d: 'M 183 134 Q 188 146 193 134',
        strokeWidth: 1.7
      },
      // Soft coat-blaze marking lines (separates fawn forehead from white snout)
      {
        step: 4,
        kind: 'detail',
        d: 'M 182 65 Q 178 94 166 114 Q 152 120 139 122 M 194 65 Q 198 94 210 114 Q 224 120 237 122',
        strokeWidth: 1.2,
        opacity: 0.52
      },
      // Bandana with 3D neck wrap & folds, fluffy chest ruff, plump body, short legs & puff tail
      {
        step: 5,
        kind: 'ink',
        d: 'M 148 144 Q 188 164 228 144 L 232 155 Q 188 175 144 155 Z',
        fill: '#fffdf8'
      },
      {
        step: 5,
        kind: 'ink',
        d: 'M 150 158 Q 168 182 188 194 Q 208 182 226 158',
        fill: '#fffdf8'
      },
      // Bandana side knot & cloth fold creases
      {
        step: 5,
        kind: 'ink',
        d: 'M 229 148 C 238 144 248 142 250 150 C 244 154 236 154 231 154 M 231 154 C 242 156 248 162 244 168 C 238 166 232 162 228 158',
        strokeWidth: 1.8
      },
      {
        step: 5,
        kind: 'detail',
        d: 'M 174 166 Q 180 178 186 188 M 190 168 L 188 190 M 204 166 Q 198 178 191 188',
        strokeWidth: 1.3,
        opacity: 0.72
      },
      // Fluffy chest fur tufts peeking under the bandana
      {
        step: 6,
        kind: 'ink',
        d: 'M 156 174 Q 152 192 164 202 Q 176 214 188 208 Q 200 214 212 202 Q 224 192 220 174'
      },
      {
        step: 6,
        kind: 'detail',
        d: 'M 172 198 Q 178 206 184 202 M 194 202 Q 200 206 206 198',
        strokeWidth: 1.3,
        opacity: 0.65
      },
      // Short stubby Corgi front legs
      {
        step: 7,
        kind: 'ink',
        d: 'M 156 196 C 150 218 150 242 154 256 C 156 264 176 264 178 254 C 180 242 178 224 178 212'
      },
      {
        step: 7,
        kind: 'ink',
        d: 'M 198 212 C 198 224 196 242 198 254 C 200 264 220 264 222 256 C 226 242 224 218 220 198'
      },
      // Plump sitting loaf back, rounded haunch, hind paw & fluffy cloud-puff tail
      {
        step: 8,
        kind: 'ink',
        d: 'M 228 162 C 254 168 276 190 274 222 C 272 240 264 248 256 250'
      },
      {
        step: 8,
        kind: 'ink',
        d: 'M 246 204 C 232 214 230 236 238 248 M 234 252 C 234 242 252 240 260 248 C 264 256 254 263 240 260 C 234 259 234 256 234 252 Z'
      },
      {
        step: 8,
        kind: 'ink',
        d: 'M 272 194 C 292 186 302 202 292 216 C 296 226 284 234 270 226'
      },
      {
        step: 8,
        kind: 'detail',
        d: 'M 161 255 L 161 262 M 169 255 L 169 262 M 205 255 L 205 262 M 213 255 L 213 262 M 244 253 L 244 260 M 251 252 L 252 259',
        strokeWidth: 1.3
      },
      // Two-tone Corgi coat shading, bandana shadow, ground shadow & bright highlights
      {
        step: 9,
        kind: 'shade',
        d: 'M 146 84 C 128 64 114 40 120 30 C 128 22 152 44 166 66 L 182 65 Q 178 94 166 114 Q 152 120 139 122 C 132 108 136 94 146 84 Z',
        fill: '#94a3b8',
        opacity: 0.34,
        soft: true
      },
      {
        step: 9,
        kind: 'shade',
        d: 'M 230 84 C 248 64 262 40 256 30 C 248 22 224 44 210 66 L 194 65 Q 198 94 210 114 Q 224 120 237 122 C 244 108 240 94 230 84 Z',
        fill: '#94a3b8',
        opacity: 0.34,
        soft: true
      },
      {
        step: 9,
        kind: 'shade',
        d: 'M 228 162 C 254 168 276 190 274 222 C 272 240 260 248 240 246 C 232 234 234 212 246 204 C 236 194 228 184 222 174 Z',
        fill: '#64748b',
        opacity: 0.3,
        soft: true
      },
      // Bandana soft tone & cast shadow beneath bandana onto fluffy chest
      {
        step: 10,
        kind: 'shade',
        d: 'M 148 144 Q 188 164 228 144 L 226 158 Q 208 182 188 194 Q 168 182 150 158 Z',
        fill: '#475569',
        opacity: 0.24,
        soft: true
      },
      {
        step: 10,
        kind: 'shade',
        d: 'M 156 172 Q 174 190 188 198 Q 202 190 220 172 Q 206 196 188 206 Q 170 196 156 172 Z',
        fill: '#334155',
        opacity: 0.26,
        soft: true
      },
      {
        step: 10,
        kind: 'shade',
        d: ellipsePath(146, 126, 7.5, 4) + ' ' + ellipsePath(230, 126, 7.5, 4),
        fill: '#f472b6',
        opacity: 0.26,
        soft: true
      },
      {
        step: 10,
        kind: 'shade',
        d: ellipsePath(206, 264, 76, 11),
        fill: '#334155',
        opacity: 0.28,
        soft: true
      },
      // Eye & nose specular highlights
      {
        step: 11,
        kind: 'highlight',
        d: circlePath(158, 104, 3.4) + ' ' + circlePath(166, 112, 1.6) + ' ' + circlePath(210, 104, 3.4) + ' ' + circlePath(218, 112, 1.6),
        fill: '#ffffff',
        opacity: 0.98
      },
      {
        step: 11,
        kind: 'highlight',
        d: ellipsePath(185, 117, 3.2, 1.8),
        fill: '#ffffff',
        opacity: 0.92
      }
    ]
  },
  {
    id: 'n7-conejito-pastel',
    levelId: 'nivel-7',
    order: 27,
    title: 'Conejito Pastel con Orejas Caídas',
    subtitle: 'Curvas de gravedad en orejas largas, cachetes suaves y patitas con corazón',
    emoji: '🐰',
    category: 'mascotas',
    difficulty: 'Intermedio',
    durationMinutes: 12,
    materials: ['Lápiz HB y 2B', 'Goma moldeable', 'Lápices pastel (opcional)', 'Hoja de dibujo'],
    steps: [
      {
        title: 'Cabeza y cuerpo en pera',
        instruction: 'Dibujá con lápiz suave un óvalo para la cabeza y una pera para el cuerpo.',
        action: 'suave'
      },
      {
        title: 'Curvas de orejas y detalles',
        instruction: 'Trazá dos curvas en "S" para las orejas y circulitos para corazón y cola.',
        tip: 'Las orejas caídas suben un poquito en la raíz antes de caer.',
        action: 'suave'
      },
      {
        title: 'Orejas largas caídas',
        instruction: 'Envolvé las guías para dar volumen a las orejas y marcá su pliegue.',
        action: 'normal'
      },
      {
        title: 'Cachetes y florcita',
        instruction: 'Cerrá los cachetes redondos y sumá una florcita de cuatro pétalos.',
        action: 'normal'
      },
      {
        title: 'Ojitos grandes con pestañas',
        instruction: 'Dibujá los dos ojos separados hacia los lados y agregá pestañitas.',
        tip: 'Separar los ojos hacia los cachetes crea un aire más bebé.',
        action: 'normal'
      },
      {
        title: 'Nariz en "Y" y bigotes',
        instruction: 'Agregá la nariz chiquita, la boquita en "Y" y cuatro bigotes finos.',
        action: 'normal'
      },
      {
        title: 'Cuerpo, corazón y patitas',
        instruction: 'Definí el cuerpo, dibujá el corazón en el pecho y las patitas abrazándolo.',
        tip: 'Superponer las patitas al borde del corazón da profundidad.',
        action: 'normal'
      },
      {
        title: 'Patas de atrás sentadas',
        instruction: 'Dibujá las dos patas traseras redondeadas con sus líneas de deditos.',
        action: 'normal'
      },
      {
        title: 'Colita pompón y destellos',
        instruction: 'Sumá la colita de algodón esponjosa a la derecha y dos chispitas.',
        action: 'normal'
      },
      {
        title: 'Sombras en orejas y cuerpo',
        instruction: 'Sombreá suave el interior de las orejas, bajo el mentón y la colita.',
        action: 'firme'
      },
      {
        title: 'Rubor, pelitos y piso',
        instruction: 'Pintá suave el corazón y el rubor, sumá sombra en el piso y pelitos.',
        action: 'firme'
      },
      {
        title: 'Brillos en ojos y corazón',
        instruction: 'Levantá los brillos blancos en los ojos y un reflejo sobre el corazón.',
        action: 'goma'
      }
    ],
    strokes: [
      // Head oval, pear body, S-curve gravity axes for lop ears, heart & cotton-tail guides
      { step: 0, kind: 'guide', d: ellipsePath(196, 114, 48, 42), hideFromStep: 10 },
      { step: 0, kind: 'guide', d: ellipsePath(196, 206, 48, 52), hideFromStep: 10 },
      { step: 1, kind: 'guide', d: 'M 156 84 C 134 94 128 148 124 202 M 236 84 C 258 94 264 148 268 202', hideFromStep: 6 },
      { step: 1, kind: 'guide', d: circlePath(196, 194, 22) + ' ' + circlePath(260, 230, 18), hideFromStep: 8 },
      // Long lop ears following gravity curves, soft chubby cheeks, mini daisy, sparkly eyes & Y bunny nose
      {
        step: 2,
        kind: 'ink',
        d: 'M 158 80 C 170 64 222 64 234 80'
      },
      // Left lop ear with gravity S-curve
      {
        step: 2,
        kind: 'ink',
        d: 'M 158 80 C 132 82 116 116 108 156 C 102 184 108 208 128 208 C 144 208 150 184 148 156 C 146 136 148 118 153 102'
      },
      {
        step: 2,
        kind: 'detail',
        d: 'M 122 186 C 122 162 128 134 142 108',
        strokeWidth: 1.5,
        opacity: 0.72
      },
      // Right lop ear with gravity S-curve
      {
        step: 2,
        kind: 'ink',
        d: 'M 234 80 C 260 82 276 116 284 156 C 290 184 284 208 264 208 C 248 208 242 184 244 156 C 246 136 244 118 239 102'
      },
      {
        step: 2,
        kind: 'detail',
        d: 'M 270 186 C 270 162 264 134 250 108',
        strokeWidth: 1.5,
        opacity: 0.72
      },
      // Soft rounded cheeks & chin
      {
        step: 3,
        kind: 'ink',
        d: 'M 153 104 C 144 122 146 146 170 154 Q 196 160 222 154 C 246 146 248 122 239 104'
      },
      // Cute 4-petal mini flower near left ear root
      {
        step: 3,
        kind: 'ink',
        d: 'M 150 76 C 144 68 152 62 156 70 C 162 64 168 72 160 78 C 166 84 158 90 154 82 C 146 88 140 80 150 76 Z',
        fill: '#fffdf8',
        strokeWidth: 1.6
      },
      { step: 3, kind: 'detail', d: circlePath(154, 76, 2.8), fill: '#64748b' },
      // Big dreamy bunny eyes + delicate eyelashes
      { step: 4, kind: 'ink', d: circlePath(172, 118, 9.2), fill: '#1e293b' },
      { step: 4, kind: 'ink', d: circlePath(220, 118, 9.2), fill: '#1e293b' },
      {
        step: 4,
        kind: 'detail',
        d: 'M 164 112 L 158 109 M 162 116 L 156 115 M 228 112 L 234 109 M 230 116 L 236 115',
        strokeWidth: 1.4
      },
      // Cute Y-shaped bunny nose & sweet whiskers
      {
        step: 5,
        kind: 'ink',
        d: 'M 191 124 Q 196 121 201 124 Q 196 130 191 124 Z',
        fill: '#1e293b',
        strokeWidth: 1.3
      },
      {
        step: 5,
        kind: 'ink',
        d: 'M 196 129 L 196 135 M 186 138 Q 191 142 196 135 Q 201 142 206 138',
        strokeWidth: 1.8
      },
      {
        step: 5,
        kind: 'detail',
        d: 'M 154 130 L 140 128 M 154 137 L 141 139 M 238 130 L 252 128 M 238 137 L 251 139',
        strokeWidth: 1.2,
        opacity: 0.65
      },
      // Soft pear body, plump heart, tiny hugging paws, rounded hind feet & puffy cotton tail
      {
        step: 6,
        kind: 'ink',
        d: 'M 166 154 C 150 178 146 212 154 242 M 226 154 C 242 178 246 212 238 242 M 184 252 Q 196 256 208 252'
      },
      // Plump heart held at chest
      {
        step: 6,
        kind: 'ink',
        d: 'M 196 222 C 172 206 166 184 176 174 C 184 166 194 172 196 181 C 198 172 208 166 216 174 C 226 184 220 206 196 222 Z',
        fill: '#fffdf8'
      },
      // Tiny front paws hugging the sides of the heart
      {
        step: 6,
        kind: 'ink',
        d: 'M 160 184 C 154 192 162 204 174 202 C 182 200 182 188 174 184 C 168 181 163 181 160 184 Z',
        fill: '#fffdf8'
      },
      {
        step: 6,
        kind: 'ink',
        d: 'M 232 184 C 238 192 230 204 218 202 C 210 200 210 188 218 184 C 224 181 229 181 232 184 Z',
        fill: '#fffdf8'
      },
      // Rounded sitting hind feet with cute toe lines
      {
        step: 7,
        kind: 'ink',
        d: 'M 152 246 C 146 258 164 266 180 258 C 188 254 188 242 178 238 C 166 234 156 238 152 246 Z',
        fill: '#fffdf8'
      },
      {
        step: 7,
        kind: 'ink',
        d: 'M 240 246 C 246 258 228 266 212 258 C 204 254 204 242 214 238 C 226 234 236 238 240 246 Z',
        fill: '#fffdf8'
      },
      {
        step: 7,
        kind: 'detail',
        d: 'M 160 254 L 163 261 M 169 253 L 171 260 M 232 254 L 229 261 M 223 253 L 221 260',
        strokeWidth: 1.3
      },
      // Puffy scalloped cotton-ball tail on right
      {
        step: 8,
        kind: 'ink',
        d: 'M 244 220 C 252 208 268 208 272 220 C 282 224 280 242 268 246 C 262 254 246 252 242 240'
      },
      // Floating tiny sparkles
      {
        step: 8,
        kind: 'detail',
        d: 'M 94 86 Q 96 94 104 96 Q 96 98 94 106 Q 92 98 84 96 Q 92 94 94 86 Z M 302 98 Q 304 104 310 106 Q 304 108 302 114 Q 300 108 294 106 Q 300 104 302 98 Z',
        strokeWidth: 1.4,
        opacity: 0.78
      },
      // Light fur shading on ears, under chin, belly, cotton tail, heart sheen & highlights
      {
        step: 9,
        kind: 'shade',
        d: 'M 142 108 C 128 134 122 162 122 186 C 122 198 134 204 142 196 C 148 182 148 156 146 130 Z',
        fill: '#94a3b8',
        opacity: 0.3,
        soft: true
      },
      {
        step: 9,
        kind: 'shade',
        d: 'M 250 108 C 264 134 270 162 270 186 C 270 198 258 204 250 196 C 244 182 244 156 246 130 Z',
        fill: '#94a3b8',
        opacity: 0.3,
        soft: true
      },
      {
        step: 9,
        kind: 'shade',
        d: 'M 170 156 Q 196 168 222 156 Q 214 170 196 172 Q 178 170 170 156 Z',
        fill: '#475569',
        opacity: 0.24,
        soft: true
      },
      {
        step: 9,
        kind: 'shade',
        d: 'M 244 234 C 254 242 268 240 276 232 C 276 244 260 252 244 244 Z',
        fill: '#64748b',
        opacity: 0.3,
        soft: true
      },
      // Heart pastel tint & soft blush on cheeks
      {
        step: 10,
        kind: 'shade',
        d: 'M 196 220 C 174 205 168 185 177 175 C 185 168 194 173 196 182 C 198 173 207 168 215 175 C 224 185 218 205 196 220 Z',
        fill: '#f472b6',
        opacity: 0.25,
        soft: true
      },
      {
        step: 10,
        kind: 'shade',
        d: ellipsePath(158, 134, 8.5, 4.5) + ' ' + ellipsePath(234, 134, 8.5, 4.5),
        fill: '#f472b6',
        opacity: 0.28,
        soft: true
      },
      {
        step: 10,
        kind: 'shade',
        d: ellipsePath(198, 265, 68, 10),
        fill: '#334155',
        opacity: 0.26,
        soft: true
      },
      // Delicate soft fur hatch touches on cheeks & cotton tail
      {
        step: 10,
        kind: 'detail',
        d: 'M 150 144 L 154 148 M 242 144 L 238 148 M 256 218 L 260 214 M 268 228 L 273 226',
        strokeWidth: 1.2,
        opacity: 0.55
      },
      // Specular highlights in eyes & glossy heart lobe
      {
        step: 11,
        kind: 'highlight',
        d: circlePath(169, 114, 3.3) + ' ' + circlePath(176, 122, 1.5) + ' ' + circlePath(217, 114, 3.3) + ' ' + circlePath(224, 122, 1.5),
        fill: '#ffffff',
        opacity: 0.98
      },
      {
        step: 11,
        kind: 'highlight',
        d: 'M 178 184 Q 182 176 189 178',
        strokeWidth: 2.6,
        opacity: 0.95
      }
    ]
  },
  {
    id: 'n7-dragon-bebe-kawaii',
    levelId: 'nivel-7',
    order: 28,
    title: 'Dragón Bebé Mágico de Adopt Me',
    subtitle: 'Anatomía fantástica chibi: cuernitos, panza con pliegues, alas de hada y cola corazón',
    emoji: '🐉',
    category: 'mascotas',
    difficulty: 'Avanzado',
    durationMinutes: 15,
    materials: ['Lápices HB, 2B y 4B', 'Goma moldeable', 'Difumino', 'Hoja de dibujo'],
    steps: [
      {
        title: 'Cabeza, hocico y cuerpo',
        instruction: 'Con lápiz suave encajá la cabeza grande, el hocico y la pera del cuerpo.',
        action: 'suave'
      },
      {
        title: 'Guías de alas y cola',
        instruction: 'Trazá dos arcos largos para las alas y una curva en "S" para la cola.',
        action: 'suave'
      },
      {
        title: 'Cabeza, cuernitos y orejas',
        instruction: 'Uní cabeza y hocico, sumá los cuernitos anillados y las orejas de hada.',
        action: 'normal'
      },
      {
        title: 'Ojos en 3/4 y sonrisa',
        instruction: 'Dibujá el ojo cercano más redondo, el lejano más angosto, nariz y sonrisa.',
        tip: 'Cambiar el ancho de los ojos da perspectiva 3/4 al instante.',
        action: 'normal'
      },
      {
        title: 'Cuerpo y panza con pliegues',
        instruction: 'Definí el torso gordito y trazá líneas curvas horizontales en la panza.',
        tip: 'Curvá las líneas hacia abajo para que la panza se vea 3D.',
        action: 'normal'
      },
      {
        title: 'Patitas chibi y deditos',
        instruction: 'Dibujá las patitas delanteras, las traseras sentadas y los deditos.',
        action: 'normal'
      },
      {
        title: 'Alas de hada-dragón',
        instruction: 'Desplegá las dos alas festoneadas y trazá sus nervaduras internas.',
        action: 'normal'
      },
      {
        title: 'Cola larga con corazón',
        instruction: 'Trazá la cola en "S", agregá las púas tiernas y cerrá con un corazón.',
        action: 'normal'
      },
      {
        title: 'Alas translúcidas',
        instruction: 'Aplicá un gris muy parejo y suave sobre las membranas de ambas alas.',
        tip: 'Un tono claro y uniforme hace que las alas parezcan de cristal.',
        action: 'firme'
      },
      {
        title: 'Volumen 3D del cuerpo',
        instruction: 'Sombreá la espalda, el muslo y bajo la mandíbula dejando la panza clara.',
        action: 'firme'
      },
      {
        title: 'Rubor, piso y chispas',
        instruction: 'Pintá el rubor y la punta corazón, sombreá el piso y sumá destellos.',
        action: 'firme'
      },
      {
        title: 'Brillos mágicos con goma',
        instruction: 'Sacá brillos blancos en los ojos, el hocico, el ala y el corazón.',
        action: 'goma'
      }
    ],
    strokes: [
      // Chibi fantasy anatomy guides (cranium, cute snout, pear body, wing arcs, swooping tail S-curve)
      { step: 0, kind: 'guide', d: ellipsePath(158, 98, 40, 34), hideFromStep: 10 },
      { step: 0, kind: 'guide', d: ellipsePath(126, 114, 22, 15), hideFromStep: 10 },
      { step: 0, kind: 'guide', d: ellipsePath(184, 190, 48, 54), hideFromStep: 10 },
      { step: 1, kind: 'guide', d: 'M 204 142 Q 256 90 316 74 M 198 130 Q 224 76 254 48', hideFromStep: 7 },
      { step: 1, kind: 'guide', d: 'M 228 222 C 266 242 308 238 326 196', hideFromStep: 8 },
      // Unified chibi dragon head & cute snout, baby horns, dragon side-ears, 3/4 sparkly eyes & smile
      {
        step: 2,
        kind: 'ink',
        d: 'M 140 68 C 158 58 186 64 196 86 C 202 104 196 124 176 132 C 156 138 128 136 114 126 C 102 118 104 102 120 98 C 124 84 130 74 140 68 Z'
      },
      // Tiny curved baby horns with subtle ring ridges
      {
        step: 2,
        kind: 'ink',
        d: 'M 140 67 C 132 52 136 38 147 34 C 146 44 150 54 156 62 M 170 64 C 174 48 186 38 197 38 C 189 48 186 58 184 68'
      },
      {
        step: 2,
        kind: 'detail',
        d: 'M 139 54 Q 144 52 149 54 M 138 45 Q 142 44 146 46 M 175 56 Q 180 54 185 57 M 181 47 Q 186 46 190 49',
        strokeWidth: 1.2,
        opacity: 0.72
      },
      // Cute elfin/dragon side-ears (near right ear & far left ear peeking)
      {
        step: 2,
        kind: 'ink',
        d: 'M 192 84 C 210 74 226 78 228 90 C 222 100 206 102 194 98 M 126 80 C 112 70 100 74 100 84 C 104 90 114 92 122 92'
      },
      {
        step: 2,
        kind: 'detail',
        d: 'M 198 92 Q 212 86 220 90',
        strokeWidth: 1.3,
        opacity: 0.7
      },
      // 3/4 perspective sparkly eyes + friendly tiny brows
      { step: 3, kind: 'ink', d: ellipsePath(136, 98, 7.2, 9.2), fill: '#1e293b' },
      { step: 3, kind: 'ink', d: ellipsePath(168, 100, 9.4, 10.4), fill: '#1e293b' },
      {
        step: 3,
        kind: 'detail',
        d: 'M 130 85 Q 136 81 142 84 M 162 84 Q 169 80 176 84 M 177 94 L 182 91',
        strokeWidth: 1.4
      },
      // Cute dragon nostrils & sweet smile
      {
        step: 3,
        kind: 'ink',
        d: circlePath(114, 110, 1.5) + ' ' + circlePath(124, 111, 1.5),
        fill: '#1e293b',
        strokeWidth: 1
      },
      {
        step: 3,
        kind: 'ink',
        d: 'M 114 121 Q 128 129 144 122',
        strokeWidth: 1.8
      },
      // Plump body, curved ribbed belly plate, chibi paws, fairy-dragon wings & heart-tipped tail
      {
        step: 4,
        kind: 'ink',
        d: 'M 146 134 C 132 158 130 202 150 232 C 164 246 196 248 214 236 M 186 128 C 210 144 230 174 234 208 C 236 224 228 236 214 236'
      },
      // Ribbed belly boundary & curved 3D belly segments
      {
        step: 4,
        kind: 'detail',
        d: 'M 150 136 C 168 156 174 198 164 238',
        strokeWidth: 1.6,
        opacity: 0.8
      },
      {
        step: 4,
        kind: 'detail',
        d: 'M 140 156 Q 152 162 164 156 M 136 174 Q 150 182 168 174 M 136 192 Q 152 200 170 192 M 140 210 Q 154 218 168 210 M 146 226 Q 156 232 166 226',
        strokeWidth: 1.4,
        opacity: 0.78
      },
      // Front chibi paws & sitting hind legs
      {
        step: 5,
        kind: 'ink',
        d: 'M 136 164 C 118 172 114 186 124 192 C 132 196 144 190 148 180',
        fill: '#fffdf8'
      },
      {
        step: 5,
        kind: 'ink',
        d: 'M 168 166 C 178 180 178 196 166 200 C 156 202 150 194 154 184',
        fill: '#fffdf8'
      },
      {
        step: 5,
        kind: 'ink',
        d: 'M 200 192 C 186 204 186 226 200 238 M 192 238 C 182 240 180 254 194 256 L 214 256 C 224 254 224 240 214 236',
        fill: '#fffdf8'
      },
      {
        step: 5,
        kind: 'ink',
        d: 'M 148 234 C 138 238 138 252 152 254 L 166 254 C 174 252 174 242 168 238',
        fill: '#fffdf8'
      },
      {
        step: 5,
        kind: 'detail',
        d: 'M 192 248 L 191 255 M 200 248 L 200 255 M 148 246 L 148 253 M 156 246 L 156 253',
        strokeWidth: 1.3
      },
      // Fairy-dragon wings (near wing with scalloped membrane + far wing peeking behind)
      {
        step: 6,
        kind: 'ink',
        d: 'M 204 144 C 234 106 274 74 316 74 C 324 102 316 128 302 146 C 292 138 280 142 272 156 C 262 146 248 150 238 164 C 228 154 218 158 214 166'
      },
      {
        step: 6,
        kind: 'detail',
        d: 'M 264 90 Q 284 116 302 146 M 256 96 Q 266 124 272 156 M 244 108 Q 242 134 238 164',
        strokeWidth: 1.4,
        opacity: 0.78
      },
      {
        step: 6,
        kind: 'ink',
        d: 'M 198 128 C 210 92 228 60 254 48 C 266 60 268 74 264 86'
      },
      {
        step: 6,
        kind: 'detail',
        d: 'M 254 48 Q 246 72 242 96',
        strokeWidth: 1.3,
        opacity: 0.68
      },
      // Swooping dragon tail + cute back spikes + magical heart-shaped tail tip
      {
        step: 7,
        kind: 'ink',
        d: 'M 232 212 C 258 228 292 232 312 212 C 318 206 322 198 320 192 M 224 234 C 256 248 300 248 322 222 C 328 214 330 202 326 194'
      },
      {
        step: 7,
        kind: 'ink',
        d: 'M 322 196 C 312 184 314 170 324 170 C 330 170 332 176 332 180 C 334 174 342 170 348 174 C 356 180 348 194 328 200 Z',
        fill: '#fffdf8'
      },
      {
        step: 7,
        kind: 'detail',
        d: 'M 250 220 Q 254 212 258 222 M 272 225 Q 276 217 280 226 M 294 222 Q 296 214 302 220',
        strokeWidth: 1.4,
        opacity: 0.75
      },
      // Translucent wing shading, 3D chibi body volume, heart-tip shading, sparkles & crisp highlights
      {
        step: 8,
        kind: 'shade',
        d: 'M 204 144 C 234 106 274 74 316 74 C 324 102 316 128 302 146 C 292 138 280 142 272 156 C 262 146 248 150 238 164 C 228 154 218 158 214 166 Z',
        fill: '#94a3b8',
        opacity: 0.28,
        soft: true
      },
      {
        step: 8,
        kind: 'shade',
        d: 'M 198 128 C 210 92 228 60 254 48 C 266 60 268 74 264 86 L 204 144 Z',
        fill: '#64748b',
        opacity: 0.24,
        soft: true
      },
      // 3D chibi shading along back, under jaw, thigh & horns (keeping ribbed belly light!)
      {
        step: 9,
        kind: 'shade',
        d: 'M 176 134 C 204 146 226 174 232 208 C 234 226 222 238 200 238 C 186 224 186 204 200 192 C 184 182 174 162 176 134 Z',
        fill: '#64748b',
        opacity: 0.28,
        soft: true
      },
      {
        step: 9,
        kind: 'shade',
        d: 'M 146 134 Q 168 144 188 130 Q 178 148 158 150 Q 146 146 146 134 Z',
        fill: '#334155',
        opacity: 0.28,
        soft: true
      },
      {
        step: 10,
        kind: 'shade',
        d: 'M 322 196 C 312 184 314 170 324 170 C 330 170 332 176 332 180 C 334 174 342 170 348 174 C 356 180 348 194 328 200 Z',
        fill: '#f472b6',
        opacity: 0.3,
        soft: true
      },
      {
        step: 10,
        kind: 'shade',
        d: ellipsePath(146, 114, 7, 4),
        fill: '#f472b6',
        opacity: 0.28,
        soft: true
      },
      {
        step: 10,
        kind: 'shade',
        d: ellipsePath(194, 260, 74, 11),
        fill: '#334155',
        opacity: 0.28,
        soft: true
      },
      // Magical sparkles around the baby dragon
      {
        step: 10,
        kind: 'detail',
        d: 'M 86 58 Q 88 66 96 68 Q 88 70 86 78 Q 84 70 76 68 Q 84 66 86 58 Z M 338 118 Q 340 124 346 126 Q 340 128 338 134 Q 336 128 330 126 Q 336 124 338 118 Z M 352 216 Q 354 221 359 223 Q 354 225 352 230 Q 350 225 345 223 Q 350 221 352 216 Z',
        strokeWidth: 1.5,
        opacity: 0.8
      },
      // Crisp specular highlights on eyes, snout bridge, wing edge & heart tip
      {
        step: 11,
        kind: 'highlight',
        d: circlePath(134, 94, 2.8) + ' ' + circlePath(164, 95, 3.6) + ' ' + circlePath(172, 104, 1.7),
        fill: '#ffffff',
        opacity: 0.98
      },
      {
        step: 11,
        kind: 'highlight',
        d: 'M 112 104 Q 118 100 124 102 M 234 114 Q 266 86 300 78 M 322 178 Q 326 174 330 178',
        strokeWidth: 2.3,
        opacity: 0.92
      }
    ]
  }
];
