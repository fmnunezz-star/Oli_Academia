import type { DrawingLesson } from '../types';
import { circlePath, ellipsePath } from './svgHelpers';

export const LEVEL_9_LESSONS: DrawingLesson[] = [
  {
    id: 'n9-habitacion-cozy-perspectiva',
    levelId: 'nivel-9',
    order: 33,
    title: 'Tu Habitación Cozy de Heartopia (Perspectiva)',
    subtitle: 'Punto de fuga central, cama con peluche, ventana con lucecitas y alfombra',
    emoji: '🛏️',
    category: 'mundos',
    difficulty: 'Avanzado',
    durationMinutes: 16,
    materials: ['Lápices HB, 2B y 4B', 'Regla para las guías', 'Difumino', 'Goma moldeable', 'Hoja de dibujo'],
    steps: [
      {
        title: 'Horizonte y punto de fuga',
        instruction: 'Trazá suave el horizonte, el punto central y las diagonales de fuga.',
        tip: 'Todo lo que va hacia el fondo apunta al mismo punto.',
        action: 'suave'
      },
      {
        title: 'La caja del cuarto',
        instruction: 'Dibujá el marco, la pared del fondo y uní las cuatro esquinas.',
        action: 'normal'
      },
      {
        title: 'Ventana arqueada al fondo',
        instruction: 'Armá la ventana con arco, sus vidrios, la luna y el alféizar.',
        action: 'normal'
      },
      {
        title: 'Cortinas y guirnalda',
        instruction: 'Sumá las cortinas abiertas, el barral y las lucecitas colgantes.',
        action: 'normal'
      },
      {
        title: 'Cama en perspectiva',
        instruction: 'Encajá el respaldo, el colchón y la frazada siguiendo las fugas.',
        tip: 'Los lados de la cama apuntan al punto de fuga.',
        action: 'normal'
      },
      {
        title: 'Almohada, peluche y póster',
        instruction: 'Dibujá la almohada, el gatito peluche y el cuadrito de la pared.',
        action: 'normal'
      },
      {
        title: 'Escritorio a la derecha',
        instruction: 'Trazá la tapa del escritorio en fuga, el frente y las patas.',
        action: 'normal'
      },
      {
        title: 'Lámpara, plantita y estante',
        instruction: 'Agregá la lámpara, la maceta, tu cuaderno y el estante con libros.',
        action: 'normal'
      },
      {
        title: 'Alfombra ovalada central',
        instruction: 'Dibujá la alfombra ovalada en el centro del piso con sus anillos.',
        action: 'normal'
      },
      {
        title: 'Ambiente de paredes y cielo',
        instruction: 'Sombreá suave las paredes, el techo y el cielo nocturno.',
        action: 'suave'
      },
      {
        title: 'Sombras bajo los muebles',
        instruction: 'Oscurecé los costados y apoyos debajo de la cama y el escritorio.',
        tip: 'La sombra de contacto hace que los muebles pesen en el piso.',
        action: 'firme'
      },
      {
        title: 'Tablas del piso y pliegues',
        instruction: 'Trazá las tablas del piso fugando al centro y pliegues de cortina.',
        action: 'normal'
      },
      {
        title: 'Luces y brillos con goma',
        instruction: 'Levantá con goma los halos de lucecitas, reflejos y brillos suaves.',
        action: 'goma'
      }
    ],
    strokes: [
      // Step 0: 1-point perspective VP (200, 132), horizon & converging room rays
      {
        step: 0,
        kind: 'guide',
        d: 'M 18 132 L 382 132 M 200 120 L 200 144 ' + circlePath(200, 132, 4.5),
        hideFromStep: 12
      },
      {
        step: 0,
        kind: 'guide',
        d: 'M 200 132 L 28 14 M 200 132 L 372 14 M 200 132 L 20 242 M 200 132 L 380 242',
        hideFromStep: 12
      },
      {
        step: 0,
        kind: 'guide',
        d: 'M 200 132 L 121 201 M 200 132 L 290 167 M 200 132 L 116 286 M 200 132 L 284 286',
        hideFromStep: 12
      },
      // Step 1: Room outer frame, back wall (x: 92..308, y: 58..198) & 4 perspective corners
      {
        step: 1,
        kind: 'ink',
        d: 'M 20 14 L 380 14 L 380 286 L 20 286 Z',
        strokeWidth: 2
      },
      {
        step: 1,
        kind: 'ink',
        d: 'M 92 58 L 308 58 L 308 198 L 92 198 Z',
        strokeWidth: 2
      },
      {
        step: 1,
        kind: 'ink',
        d: 'M 92 58 L 28 14 M 308 58 L 372 14 M 92 198 L 20 242 M 308 198 L 380 242',
        strokeWidth: 1.9
      },

      // Step 2: Arched window centered on back wall (x: 162..238, y: 74..158)
      {
        step: 2,
        kind: 'ink',
        d: 'M 162 158 L 162 108 A 38 34 0 0 1 238 108 L 238 158 Z',
        fill: '#fffdf8',
        strokeWidth: 2
      },
      // Inner window frame, mullions, crescent moon & puffy cloud outside
      {
        step: 2,
        kind: 'ink',
        d: 'M 168 154 L 168 109 A 32 28 0 0 1 232 109 L 232 154 M 200 81 L 200 154 M 168 122 L 232 122',
        strokeWidth: 1.4
      },
      {
        step: 2,
        kind: 'detail',
        d: 'M 218 94 A 7 7 0 1 0 224 106 A 5.5 5.5 0 1 1 218 94 Z M 174 114 Q 178 108 184 111 Q 189 107 193 114 Z',
        strokeWidth: 1.2
      },
      // Windowsill ledge
      {
        step: 2,
        kind: 'ink',
        d: 'M 155 158 L 245 158 L 245 164 L 155 164 Z',
        fill: '#fffdf8',
        strokeWidth: 1.8
      },
      // Step 3: Soft parted curtains, rod & fairy lights
      {
        step: 3,
        kind: 'ink',
        d: 'M 154 74 L 168 74 Q 166 112 158 134 Q 168 148 164 176 L 148 176 Q 150 144 152 132 Q 148 104 154 74 Z',
        fill: '#fffdf8',
        strokeWidth: 1.7
      },
      {
        step: 3,
        kind: 'ink',
        d: 'M 246 74 L 232 74 Q 234 112 242 134 Q 232 148 236 176 L 252 176 Q 250 144 248 132 Q 252 104 246 74 Z',
        fill: '#fffdf8',
        strokeWidth: 1.7
      },
      // Curtain rod + tiebacks
      {
        step: 3,
        kind: 'ink',
        d: 'M 142 74 L 258 74 M 149 133 L 160 133 M 240 133 L 251 133',
        strokeWidth: 1.7
      },
      // Fairy lights draped along upper back wall + bulbs
      {
        step: 3,
        kind: 'ink',
        d: 'M 95 66 Q 146 88 200 68 Q 254 88 305 66',
        strokeWidth: 1.3
      },
      {
        step: 3,
        kind: 'ink',
        d:
          circlePath(116, 75, 2.6) +
          ' ' +
          circlePath(146, 79, 2.6) +
          ' ' +
          circlePath(176, 75, 2.6) +
          ' ' +
          circlePath(224, 75, 2.6) +
          ' ' +
          circlePath(254, 79, 2.6) +
          ' ' +
          circlePath(284, 75, 2.6),
        fill: '#fffdf8',
        strokeWidth: 1.2
      },
      // Step 5 (kept in original render order): Left-wall framed kitty poster in 1-point perspective
      {
        step: 5,
        kind: 'ink',
        d: 'M 40 72 L 76 89 L 76 135 L 40 136 Z',
        fill: '#fffdf8',
        strokeWidth: 1.7
      },
      {
        step: 5,
        kind: 'detail',
        d: 'M 48 112 Q 58 96 68 112 M 50 105 L 52 96 L 56 102 M 66 106 L 64 98 L 60 103',
        strokeWidth: 1.2
      },
      // Step 4: Cozy bed on the left in exact 1-point perspective
      // Wooden rounded headboard against back-left wall
      {
        step: 4,
        kind: 'ink',
        d: 'M 94 198 L 94 150 Q 123 138 152 150 L 152 198 Z',
        fill: '#fffdf8',
        strokeWidth: 2
      },
      // Mattress top & cozy quilt plane (back y=174, front y=201; left x=94->27, right x=152->121)
      {
        step: 4,
        kind: 'ink',
        d: 'M 94 174 L 152 174 L 121 201 L 27 201 Z',
        fill: '#fffdf8',
        strokeWidth: 2
      },
      // Bed front panel + right side receding toward VP (y_front_floor = 240)
      {
        step: 4,
        kind: 'ink',
        d: 'M 27 201 L 121 201 L 121 240 L 27 240 Z',
        fill: '#fffdf8',
        strokeWidth: 2
      },
      {
        step: 4,
        kind: 'ink',
        d: 'M 121 201 L 152 174 L 152 200 L 121 240 Z',
        fill: '#fffdf8',
        strokeWidth: 2
      },
      // Draped puffy duvet fold over the bed front & side
      {
        step: 4,
        kind: 'ink',
        d: 'M 27 216 Q 54 224 78 218 Q 102 225 121 217 Q 138 202 152 186',
        strokeWidth: 1.7
      },
      // Step 5: Fluffy pillow + adorable cat plushie sitting against the headboard
      {
        step: 5,
        kind: 'ink',
        d: 'M 98 175 Q 98 158 118 158 Q 144 158 147 175 Q 123 179 98 175 Z',
        fill: '#fffdf8',
        strokeWidth: 1.7
      },
      {
        step: 5,
        kind: 'ink',
        d: 'M 111 174 Q 108 160 115 153 L 116 146 L 122 151 Q 127 150 131 151 L 136 146 L 137 153 Q 143 160 139 174 Z',
        fill: '#fffdf8',
        strokeWidth: 1.7
      },
      {
        step: 5,
        kind: 'detail',
        d: 'M 119 161 Q 121 159 123 161 M 129 161 Q 131 159 133 161 M 124 164 Q 126 166 128 164',
        strokeWidth: 1.2
      },
      // Step 6: Cozy desk on the right in exact 1-point perspective
      {
        step: 6,
        kind: 'ink',
        d: 'M 256 154 L 306 154 L 370 167 L 290 167 Z',
        fill: '#fffdf8',
        strokeWidth: 2
      },
      // Desk front apron, drawer, and vertical legs
      {
        step: 6,
        kind: 'ink',
        d: 'M 290 167 L 370 167 L 370 183 L 290 183 Z M 290 183 L 290 238 M 298 183 L 298 238 M 362 183 L 362 238 M 370 183 L 370 238 M 256 154 L 256 198 M 263 161 L 263 198',
        fill: '#fffdf8',
        strokeWidth: 1.9
      },
      {
        step: 6,
        kind: 'ink',
        d: 'M 256 154 L 290 167 L 290 183 L 256 166 Z',
        fill: '#fffdf8',
        strokeWidth: 1.8
      },
      // Step 7: Desk lamp, succulent, sketchbook & floating shelf with books
      {
        step: 7,
        kind: 'ink',
        d: circlePath(330, 175, 2.5) + ' M 332 162 L 348 162 M 340 162 L 340 144 M 328 144 Q 340 128 352 144 Z',
        fill: '#fffdf8',
        strokeWidth: 1.6
      },
      {
        step: 7,
        kind: 'ink',
        d: 'M 272 158 L 284 158 L 282 148 L 274 148 Z M 278 148 Q 272 140 276 138 Q 279 143 280 137 Q 284 140 280 148',
        fill: '#fffdf8',
        strokeWidth: 1.4
      },
      {
        step: 7,
        kind: 'ink',
        d: 'M 296 163 L 320 163 L 312 155 L 289 155 Z',
        fill: '#fffdf8',
        strokeWidth: 1.3
      },
      // Right-wall floating shelf in perspective with tiny books
      {
        step: 7,
        kind: 'ink',
        d: 'M 326 98 L 366 86 L 366 92 L 326 103 Z',
        fill: '#fffdf8',
        strokeWidth: 1.6
      },
      {
        step: 7,
        kind: 'ink',
        d: 'M 334 95 L 334 78 L 342 75 L 342 93 M 342 93 L 342 72 L 351 69 L 351 90 M 351 90 L 351 77 L 359 74 L 359 88',
        fill: '#fffdf8',
        strokeWidth: 1.4
      },
      // Step 8: Cozy round rug in the center of the floor
      {
        step: 8,
        kind: 'ink',
        d: ellipsePath(204, 248, 66, 22),
        fill: '#fffdf8',
        strokeWidth: 2
      },
      {
        step: 8,
        kind: 'detail',
        d: ellipsePath(204, 248, 52, 16) + ' ' + ellipsePath(204, 248, 34, 10),
        strokeWidth: 1.2
      },

      // Step 9: Soft side-wall, ceiling & window night sky shading
      {
        step: 9,
        kind: 'shade',
        d: 'M 20 14 L 92 58 L 92 198 L 20 242 Z',
        fill: 'url(#g-lr-soft)',
        opacity: 0.34,
        soft: true
      },
      {
        step: 9,
        kind: 'shade',
        d: 'M 308 58 L 380 14 L 380 242 L 308 198 Z',
        fill: '#64748b',
        opacity: 0.24,
        soft: true
      },
      {
        step: 9,
        kind: 'shade',
        d: 'M 28 14 L 372 14 L 308 58 L 92 58 Z',
        fill: 'url(#g-tb-soft)',
        opacity: 0.25,
        soft: true
      },
      // Night sky tone inside window panes
      {
        step: 9,
        kind: 'shade',
        d: 'M 168 154 L 168 109 A 32 28 0 0 1 232 109 L 232 154 Z',
        fill: '#334155',
        opacity: 0.35
      },
      // Step 10: Furniture shadows & deep contact shadows
      {
        step: 10,
        kind: 'shade',
        d: 'M 121 201 L 152 174 L 152 200 L 121 240 Z',
        fill: '#475569',
        opacity: 0.45,
        soft: true
      },
      {
        step: 10,
        kind: 'shade',
        d: 'M 27 216 Q 54 224 78 218 Q 102 225 121 217 L 121 240 L 27 240 Z',
        fill: '#64748b',
        opacity: 0.32,
        soft: true
      },
      // Desk interior shadow & underside shadow
      {
        step: 10,
        kind: 'shade',
        d: 'M 256 166 L 290 183 L 370 183 L 370 238 L 290 238 L 256 198 Z',
        fill: '#334155',
        opacity: 0.38,
        soft: true
      },
      // Deep contact shadows grounding the bed, desk legs & rug
      {
        step: 10,
        kind: 'shade',
        d: 'M 24 240 L 126 240 L 156 202 L 152 198 L 121 240 L 27 240 Z',
        fill: '#0f172a',
        opacity: 0.52,
        soft: true
      },
      {
        step: 10,
        kind: 'shade',
        d: 'M 284 238 L 374 238 L 374 245 L 284 245 Z',
        fill: '#0f172a',
        opacity: 0.48,
        soft: true
      },
      // Step 11: Converging wooden floorboards + curtain folds
      {
        step: 11,
        kind: 'detail',
        d: 'M 128 198 L 56 266 M 164 198 L 136 244 M 200 198 L 200 226 M 236 198 L 264 244 M 272 198 L 348 268 M 200 270 L 200 286 M 148 270 L 116 286 M 252 270 L 284 286',
        strokeWidth: 1.1,
        opacity: 0.5
      },
      {
        step: 11,
        kind: 'detail',
        d: 'M 155 86 Q 154 112 153 130 M 157 142 Q 156 160 155 174 M 245 86 Q 246 112 247 130 M 243 142 Q 244 160 245 174',
        strokeWidth: 1.1,
        opacity: 0.55
      },

      // Step 12: Glowing fairy lights, window sheen, cozy bed & lamp highlights
      {
        step: 12,
        kind: 'highlight',
        d:
          circlePath(116, 75, 6) +
          ' ' +
          circlePath(146, 79, 6) +
          ' ' +
          circlePath(176, 75, 6) +
          ' ' +
          circlePath(224, 75, 6) +
          ' ' +
          circlePath(254, 79, 6) +
          ' ' +
          circlePath(284, 75, 6),
        fill: '#ffffff',
        opacity: 0.85,
        soft: true
      },
      {
        step: 12,
        kind: 'highlight',
        d: 'M 176 146 L 194 128 M 206 148 L 226 128 M 176 106 L 192 90',
        strokeWidth: 3.5,
        opacity: 0.78
      },
      {
        step: 12,
        kind: 'highlight',
        d: 'M 42 196 L 108 196 M 104 164 Q 122 160 140 164 M 332 138 Q 340 132 348 138',
        strokeWidth: 3.5,
        opacity: 0.82,
        soft: true
      },
      {
        step: 12,
        kind: 'highlight',
        d: ellipsePath(204, 248, 30, 9),
        fill: '#ffffff',
        opacity: 0.55,
        soft: true
      }
    ]
  },
  {
    id: 'n9-cafe-gatitos-heartopia',
    levelId: 'nivel-9',
    order: 34,
    title: 'Cafetería de Gatitos con Cupcakes',
    subtitle: 'Simetría de fachada, toldo a rayas, vidriera con cupcakes y luz interior cálida',
    emoji: '🧁',
    category: 'mundos',
    difficulty: 'Avanzado',
    durationMinutes: 16,
    materials: ['Lápices HB, 2B y 4B', 'Difumino', 'Goma moldeable', 'Hoja de dibujo'],
    steps: [
      {
        title: 'Eje central y guías',
        instruction: 'Trazá el eje de simetría y los bloques de puerta y vidriera.',
        tip: 'El eje central te ayuda a que todo quede parejo.',
        action: 'suave'
      },
      {
        title: 'Fachada, vereda y toldo',
        instruction: 'Dibujá la caja del local, la cornisa, la vereda y el toldo.',
        action: 'normal'
      },
      {
        title: 'Cartel de gatito arriba',
        instruction: 'Armá el cartel con orejas de gato y dibujale la carita dormida.',
        action: 'normal'
      },
      {
        title: 'Ondas y franjas del toldo',
        instruction: 'Dividí el toldo en franjas y cerrá el borde con ondas suaves.',
        action: 'normal'
      },
      {
        title: 'Puerta con cartelito',
        instruction: 'Construí la puerta arqueada, el cartel colgante y el picaporte.',
        action: 'normal'
      },
      {
        title: 'Vidriera, lámpara y torre',
        instruction: 'Trazá la vidriera grande, el zócalo, la lámpara y el pie doble.',
        action: 'normal'
      },
      {
        title: 'Cupcakes y gatito dulce',
        instruction: 'Dibujá los tres cupcakes abajo y el cupcake gatito en la cima.',
        tip: 'Hacé la base angosta y los rulos de crema cada vez más chicos.',
        action: 'normal'
      },
      {
        title: 'Gatito espiando adentro',
        instruction: 'Sumá un gatito curioso asomándose en la esquina de la vidriera.',
        action: 'normal'
      },
      {
        title: 'Macetas a los costados',
        instruction: 'Dibujá las dos macetas simétricas con arbustos a cada lado.',
        action: 'normal'
      },
      {
        title: 'Rayas y fondo de vidriera',
        instruction: 'Pintá las rayas del toldo, su sombra abajo y el interior oscuro.',
        tip: 'La sombra pegada al toldo hace que sobresalga hacia la calle.',
        action: 'firme'
      },
      {
        title: 'Sombras, flores y vereda',
        instruction: 'Sombreá macetas, zócalos y vereda; sumá florcitas y adoquines.',
        action: 'firme'
      },
      {
        title: 'Reflejos y luz cálida',
        instruction: 'Levantá reflejos diagonales en el vidrio y brillo en la lámpara.',
        action: 'goma'
      }
    ],
    strokes: [
      // Step 0: Symmetry axis & horizontal architectural guides
      {
        step: 0,
        kind: 'guide',
        d: 'M 200 14 L 200 286 M 36 82 L 364 82 M 36 122 L 364 122 M 36 236 L 364 236',
        hideFromStep: 10
      },
      {
        step: 0,
        kind: 'guide',
        d: 'M 86 138 L 152 138 L 152 266 L 86 266 Z M 172 138 L 314 138 L 314 236 L 172 236 Z',
        hideFromStep: 10
      },
      // Step 1: Storefront main facade, sidewalk & cornice
      {
        step: 1,
        kind: 'ink',
        d: 'M 68 58 L 332 58 L 332 266 L 68 266 Z',
        strokeWidth: 2.1
      },
      {
        step: 1,
        kind: 'ink',
        d: 'M 20 266 L 380 266',
        strokeWidth: 2.2
      },
      // Roof cornice trim
      {
        step: 1,
        kind: 'ink',
        d: 'M 60 52 L 340 52 L 336 60 L 64 60 Z',
        fill: '#fffdf8',
        strokeWidth: 1.9
      },
      // Step 2 (kept in original render order): Cat-ear storefront sign perched centered on top
      {
        step: 2,
        kind: 'ink',
        d: 'M 148 40 L 158 18 L 178 36 Q 200 33 222 36 L 242 18 L 252 40 Q 264 46 264 58 Q 264 74 246 74 L 154 74 Q 136 74 136 58 Q 136 46 148 40 Z',
        fill: '#fffdf8',
        strokeWidth: 2.1
      },
      // Step 1: Awning top silhouette trapezoid
      {
        step: 1,
        kind: 'ink',
        d: 'M 68 82 L 332 82 L 344 118 L 56 118 Z',
        fill: '#fffdf8',
        strokeWidth: 2
      },

      // Step 2: Inner cat ears & adorable sleeping kitty face on storefront sign
      {
        step: 2,
        kind: 'detail',
        d: 'M 155 37 L 160 25 L 171 36 M 245 37 L 240 25 L 229 36',
        strokeWidth: 1.3
      },
      {
        step: 2,
        kind: 'ink',
        d: 'M 183 54 Q 188 49 193 54 M 207 54 Q 212 49 217 54 M 196 59 Q 200 63 204 59 M 166 54 L 176 56 M 165 60 L 176 60 M 224 56 L 234 54 M 224 60 L 235 60',
        strokeWidth: 1.6
      },
      // Step 3: 8 awning stripe ribs + 8 scalloped valance loops
      {
        step: 3,
        kind: 'ink',
        d: 'M 101 82 L 92 118 M 134 82 L 128 118 M 167 82 L 164 118 M 200 82 L 200 118 M 233 82 L 236 118 M 266 82 L 272 118 M 299 82 L 308 118',
        strokeWidth: 1.6
      },
      {
        step: 3,
        kind: 'ink',
        d: 'M 56 118 A 18 12 0 0 0 92 118 A 18 12 0 0 0 128 118 A 18 12 0 0 0 164 118 A 18 12 0 0 0 200 118 A 18 12 0 0 0 236 118 A 18 12 0 0 0 272 118 A 18 12 0 0 0 308 118 A 18 12 0 0 0 344 118',
        fill: '#fffdf8',
        strokeWidth: 2
      },
      // Step 4: Left café door with arched glass pane, hanging OPEN sign & lower panel
      {
        step: 4,
        kind: 'ink',
        d: 'M 86 138 L 152 138 L 152 266 L 86 266 Z',
        fill: '#fffdf8',
        strokeWidth: 2
      },
      {
        step: 4,
        kind: 'ink',
        d: 'M 96 208 L 96 168 A 23 20 0 0 1 142 168 L 142 208 Z',
        fill: '#fffdf8',
        strokeWidth: 1.7
      },
      // Hanging sign + door handle + bottom door panel
      {
        step: 4,
        kind: 'ink',
        d: 'M 119 166 L 109 178 M 119 166 L 129 178 M 106 178 L 132 178 L 132 192 L 106 192 Z ' + circlePath(145, 214, 3),
        fill: '#fffdf8',
        strokeWidth: 1.4
      },
      {
        step: 4,
        kind: 'ink',
        d: 'M 96 220 L 142 220 L 142 256 L 96 256 Z',
        strokeWidth: 1.5
      },
      // Step 5: Display window, sill, wainscoting, pendant lamp & 2-tier cupcake stand
      {
        step: 5,
        kind: 'ink',
        d: 'M 172 138 L 314 138 L 314 236 L 172 236 Z',
        fill: '#fffdf8',
        strokeWidth: 2.1
      },
      {
        step: 5,
        kind: 'ink',
        d: 'M 166 236 L 320 236 L 320 244 L 166 244 Z M 176 250 L 240 250 L 240 262 L 176 262 Z M 248 250 L 310 250 L 310 262 L 248 262 Z',
        fill: '#fffdf8',
        strokeWidth: 1.7
      },
      // Hanging pendant lamp inside window
      {
        step: 5,
        kind: 'ink',
        d: 'M 250 138 L 250 148 M 238 156 Q 250 144 262 156 Z',
        fill: '#fffdf8',
        strokeWidth: 1.5
      },
      // 2-tier bakery cupcake stand inside the display window (cx = 250)
      {
        step: 5,
        kind: 'ink',
        d: 'M 206 218 L 294 218 L 290 223 L 210 223 Z M 246 223 L 244 235 M 254 223 L 256 235 M 234 235 L 266 235 M 224 190 L 276 190 L 273 194 L 227 194 Z M 248 194 L 248 218 M 252 194 L 252 218',
        fill: '#fffdf8',
        strokeWidth: 1.6
      },
      // Step 6: Lower tier 3 cupcakes + top tier signature kitty cupcake
      {
        step: 6,
        kind: 'ink',
        d: 'M 212 208 L 228 208 L 225 218 L 215 218 Z M 211 208 Q 211 200 220 199 Q 229 200 229 208 Z ' + circlePath(220, 197, 2.4),
        fill: '#fffdf8',
        strokeWidth: 1.4
      },
      {
        step: 6,
        kind: 'ink',
        d: 'M 242 208 L 258 208 L 255 218 L 245 218 Z M 241 208 Q 241 200 250 199 Q 259 200 259 208 Z ' + circlePath(250, 197, 2.4),
        fill: '#fffdf8',
        strokeWidth: 1.4
      },
      {
        step: 6,
        kind: 'ink',
        d: 'M 272 208 L 288 208 L 285 218 L 275 218 Z M 271 208 Q 271 200 280 199 Q 289 200 289 208 Z ' + circlePath(280, 197, 2.4),
        fill: '#fffdf8',
        strokeWidth: 1.4
      },
      // Top tier: signature Heartopia kitty cupcake! (cx = 250, y = 166..190)
      {
        step: 6,
        kind: 'ink',
        d: 'M 239 179 L 261 179 L 258 190 L 242 190 Z M 237 179 Q 237 169 243 168 L 244 162 L 248 167 Q 250 166 252 167 L 256 162 L 257 168 Q 263 169 263 179 Z',
        fill: '#fffdf8',
        strokeWidth: 1.5
      },
      // Step 7: Cute kitten peeking from bottom-left of bakery window
      {
        step: 7,
        kind: 'ink',
        d: 'M 176 236 Q 175 222 181 217 L 182 209 L 188 215 Q 192 214 195 215 L 201 209 L 202 217 Q 207 222 206 236 Z',
        fill: '#fffdf8',
        strokeWidth: 1.6
      },
      {
        step: 7,
        kind: 'detail',
        d: circlePath(186, 224, 1.5) + ' ' + circlePath(196, 224, 1.5) + ' M 189 228 Q 191 230 193 228',
        fill: '#1e293b',
        strokeWidth: 1
      },
      // Step 8: Symmetric potted plants flanking left & right of storefront
      {
        step: 8,
        kind: 'ink',
        d: 'M 32 240 L 60 240 L 56 266 L 36 266 Z M 29 235 L 63 235 L 62 241 L 30 241 Z',
        fill: '#fffdf8',
        strokeWidth: 1.8
      },
      {
        step: 8,
        kind: 'ink',
        d: 'M 33 235 Q 24 222 34 214 Q 36 202 46 204 Q 56 202 58 214 Q 68 222 59 235 Z',
        fill: '#fffdf8',
        strokeWidth: 1.7
      },
      {
        step: 8,
        kind: 'ink',
        d: 'M 340 240 L 368 240 L 364 266 L 344 266 Z M 337 235 L 371 235 L 370 241 L 338 241 Z',
        fill: '#fffdf8',
        strokeWidth: 1.8
      },
      {
        step: 8,
        kind: 'ink',
        d: 'M 341 235 Q 332 222 342 214 Q 344 202 354 204 Q 364 202 366 214 Q 376 222 367 235 Z',
        fill: '#fffdf8',
        strokeWidth: 1.7
      },

      // Step 9: Alternating striped awning, awning cast shadow & deep interior glass backdrops
      {
        step: 9,
        kind: 'shade',
        d: 'M 68 82 L 101 82 L 92 118 L 56 118 Z M 134 82 L 167 82 L 164 118 L 128 118 Z M 200 82 L 233 82 L 236 118 L 200 118 Z M 266 82 L 299 82 L 308 118 L 272 118 Z',
        fill: '#334155',
        opacity: 0.62
      },
      // Matching scalloped alternating shading
      {
        step: 9,
        kind: 'shade',
        d: 'M 56 118 A 18 12 0 0 0 92 118 Z M 128 118 A 18 12 0 0 0 164 118 Z M 200 118 A 18 12 0 0 0 236 118 Z M 272 118 A 18 12 0 0 0 308 118 Z',
        fill: '#1e293b',
        opacity: 0.68
      },
      // Cast shadow directly beneath awning across upper storefront wall
      {
        step: 9,
        kind: 'shade',
        d: 'M 68 124 L 332 124 L 332 142 L 68 142 Z',
        fill: '#0f172a',
        opacity: 0.45,
        soft: true
      },
      // Deep interior backdrop inside bakery window & door glass so cupcakes glow!
      {
        step: 9,
        kind: 'shade',
        d: 'M 173 139 L 313 139 L 313 235 L 173 235 Z',
        fill: 'url(#g-tb-soft)',
        opacity: 0.48
      },
      {
        step: 9,
        kind: 'shade',
        d: 'M 97 207 L 97 168 A 22 19 0 0 1 141 168 L 141 207 Z',
        fill: 'url(#g-tb-soft)',
        opacity: 0.44
      },
      // Step 10: Potted plants, lower wall panels, sidewalk shadow & cobblestone details
      {
        step: 10,
        kind: 'shade',
        d: 'M 33 235 Q 48 224 59 235 L 56 266 L 44 266 Z M 341 235 Q 356 224 367 235 L 364 266 L 352 266 Z',
        fill: '#475569',
        opacity: 0.42,
        soft: true
      },
      {
        step: 10,
        kind: 'shade',
        d: 'M 176 250 L 240 250 L 240 262 L 176 262 Z M 248 250 L 310 250 L 310 262 L 248 262 Z M 96 220 L 142 220 L 142 256 L 96 256 Z',
        fill: '#64748b',
        opacity: 0.28
      },
      // Sidewalk shadow & cobblestone details + tiny flowers on potted bushes
      {
        step: 10,
        kind: 'shade',
        d: 'M 32 266 L 368 266 L 364 274 L 36 274 Z',
        fill: '#0f172a',
        opacity: 0.35,
        soft: true
      },
      {
        step: 10,
        kind: 'detail',
        d: 'M 42 216 L 46 212 L 50 216 M 38 225 L 42 222 M 350 216 L 354 212 L 358 216 M 348 225 L 352 222 M 74 278 L 106 278 M 148 280 L 188 280 M 230 278 L 274 278 M 306 280 L 340 280',
        strokeWidth: 1.2,
        opacity: 0.55
      },

      // Step 11: Warm pendant lamp glow, crisp diagonal glass reflections & cupcake frosting highlights
      {
        step: 11,
        kind: 'highlight',
        d: circlePath(250, 160, 18),
        fill: '#ffffff',
        opacity: 0.65,
        soft: true
      },
      {
        step: 11,
        kind: 'highlight',
        d: 'M 182 178 L 216 144 M 186 192 L 232 146 M 278 228 L 306 200 M 102 184 L 124 162',
        strokeWidth: 4,
        opacity: 0.82
      },
      {
        step: 11,
        kind: 'highlight',
        d:
          circlePath(220, 203, 3.2) +
          ' ' +
          circlePath(250, 203, 3.2) +
          ' ' +
          circlePath(280, 203, 3.2) +
          ' ' +
          circlePath(250, 173, 4.5),
        fill: '#ffffff',
        opacity: 0.86,
        soft: true
      },
      {
        step: 11,
        kind: 'highlight',
        d: 'M 152 44 Q 200 38 248 44 M 72 86 L 328 86',
        strokeWidth: 2.5,
        opacity: 0.85
      }
    ]
  },
  {
    id: 'n9-jardin-nocturno-luciernagas',
    levelId: 'nivel-9',
    order: 35,
    title: 'Jardín Mágico con Puente, Luna y Luciérnagas',
    subtitle: '3 planos de profundidad, puente arqueado, reflejo lunar y luces con goma',
    emoji: '🌙',
    category: 'mundos',
    difficulty: 'Maestría',
    durationMinutes: 17,
    materials: ['Lápices HB, 2B, 4B y 6B', 'Difumino o algodón', 'Goma moldeable con punta fina', 'Hoja de dibujo'],
    steps: [
      {
        title: 'Marco y los tres planos',
        instruction: 'Trazá el recuadro y las guías del horizonte, el puente y la luna.',
        tip: 'Dividir en fondo, centro y frente da profundidad de película.',
        action: 'suave'
      },
      {
        title: 'Luna, colinas y estanque',
        instruction: 'Dibujá el disco de la luna, las colinas suaves y las orillas.',
        action: 'normal'
      },
      {
        title: 'Puente arqueado y baranda',
        instruction: 'Armá el arco del puente, las barandas curvas y los postes.',
        action: 'normal'
      },
      {
        title: 'Farol, gatito y nenúfares',
        instruction: 'Sumá el farolito colgante, el gatito mirando la luna y nenúfares.',
        action: 'normal'
      },
      {
        title: 'Hojas en primer plano',
        instruction: 'Enmarcá las esquinas con ramas y hojas tapando apenas los bordes.',
        action: 'normal'
      },
      {
        title: 'Cielo nocturno y cráteres',
        instruction: 'Sombreá parejo el cielo, dejá la luna clara y marcá sus cráteres.',
        action: 'firme'
      },
      {
        title: 'Colinas y agua oscura',
        instruction: 'Oscurecé la silueta de las colinas y cubrí todo el estanque.',
        action: 'firme'
      },
      {
        title: 'Puente y reflejo en agua',
        instruction: 'Sombreá el puente, su reflejo invertido y ondas en el estanque.',
        action: 'firme'
      },
      {
        title: 'Siluetas oscuras con 6B',
        instruction: 'Rellená con 6B firme todas las hojas de las esquinas.',
        tip: 'Más suave atrás y bien oscuro adelante multiplica el espacio.',
        action: 'firme'
      },
      {
        title: 'Reflejo lunar y farol',
        instruction: 'Levantá con goma el reflejo en el agua y el brillo del farolito.',
        action: 'goma'
      },
      {
        title: 'Luciérnagas y estrellas',
        instruction: 'Sacá puntitos brillantes con la punta de la goma por el jardín.',
        tip: 'Girar apenas la goma sobre lo oscuro enciende cada luciérnaga.',
        action: 'goma'
      }
    ],
    strokes: [
      // Step 0: 3 depth layer guides + outer scene frame
      {
        step: 0,
        kind: 'guide',
        d: 'M 18 184 L 382 184 M 76 196 Q 200 108 324 196 ' + circlePath(264, 84, 42),
        hideFromStep: 9
      },
      {
        step: 0,
        kind: 'guide',
        d: 'M 18 192 L 106 286 M 382 192 L 294 286',
        hideFromStep: 9
      },
      // Landscape frame
      {
        step: 0,
        kind: 'ink',
        d: 'M 18 16 L 382 16 L 382 284 L 18 284 Z',
        strokeWidth: 2
      },
      // Step 1: Full moon, distant hills & pond banks
      {
        step: 1,
        kind: 'ink',
        d: circlePath(264, 84, 42),
        strokeWidth: 1.8
      },
      // Distant rolling hills & garden treeline along horizon
      {
        step: 1,
        kind: 'ink',
        d: 'M 18 166 Q 68 142 128 160 Q 178 148 228 164 Q 294 146 382 162',
        strokeWidth: 1.5
      },
      // Pond water banks curving around left & right
      {
        step: 1,
        kind: 'ink',
        d: 'M 18 184 Q 76 184 104 206 Q 88 232 18 244 M 382 184 Q 324 184 296 206 Q 312 232 382 244',
        strokeWidth: 1.8
      },
      // Step 2: Arched garden bridge deck, handrail, posts & finials
      {
        step: 2,
        kind: 'ink',
        d: 'M 80 198 Q 200 122 320 198 M 88 210 Q 200 136 312 210',
        strokeWidth: 2.1
      },
      {
        step: 2,
        kind: 'ink',
        d: 'M 78 172 Q 200 94 322 172 M 82 184 Q 200 108 318 184',
        strokeWidth: 1.9
      },
      // Bridge posts + round finials
      {
        step: 2,
        kind: 'ink',
        d: 'M 84 166 L 84 208 M 126 144 L 126 180 M 164 130 L 164 162 M 200 124 L 200 156 M 236 130 L 236 162 M 274 144 L 274 180 M 316 166 L 316 208',
        strokeWidth: 1.7
      },
      {
        step: 2,
        kind: 'ink',
        d:
          circlePath(84, 163, 3.2) +
          ' ' +
          circlePath(126, 141, 3.2) +
          ' ' +
          circlePath(274, 141, 3.2) +
          ' ' +
          circlePath(316, 163, 3.2),
        fill: '#fffdf8',
        strokeWidth: 1.4
      },
      // Step 3: Garden lantern, tiny sitting cat gazing at moon & lily pads
      {
        step: 3,
        kind: 'ink',
        d: 'M 126 138 Q 134 132 138 140 M 133 142 L 143 142 L 142 154 L 134 154 Z',
        fill: '#fffdf8',
        strokeWidth: 1.4
      },
      // Tiny cat silhouette sitting on the bridge watching the moon (cx = 216, cy = 148)
      {
        step: 3,
        kind: 'ink',
        d: 'M 210 158 Q 208 149 213 144 L 213 139 L 216 142 Q 218 141 220 142 L 222 139 L 222 144 Q 226 149 224 158 Z M 224 156 Q 233 154 231 146',
        fill: '#1e293b',
        strokeWidth: 1.2
      },
      // Floating lily pads on the quiet pond
      {
        step: 3,
        kind: 'ink',
        d: ellipsePath(142, 238, 16, 5) + ' ' + ellipsePath(168, 252, 12, 4) + ' ' + ellipsePath(306, 248, 14, 4.5),
        fill: '#fffdf8',
        strokeWidth: 1.4
      },
      // Step 4: Foreground framing leaves (top-left, bottom-left & right clusters)
      {
        step: 4,
        kind: 'ink',
        d: 'M 18 16 Q 58 26 88 58 Q 62 56 36 42 M 18 32 Q 48 56 64 94 Q 44 82 28 58 M 48 16 Q 76 34 104 42 Q 86 24 66 16',
        strokeWidth: 1.7
      },
      {
        step: 4,
        kind: 'ink',
        d: 'M 18 214 Q 52 216 74 246 Q 48 250 18 240 Z M 26 246 Q 74 238 112 266 Q 78 282 26 284 Z M 18 252 Q 56 266 86 284 L 18 284 Z',
        strokeWidth: 1.8
      },
      {
        step: 4,
        kind: 'ink',
        d: 'M 382 16 Q 348 28 324 54 Q 350 52 382 38 Z M 382 218 Q 346 220 322 250 Q 348 256 382 246 Z M 374 248 Q 332 242 296 272 Q 332 284 382 284 L 382 248 Z',
        strokeWidth: 1.8
      },

      // Step 5: Night sky tonal wash, preserved moon & lunar craters
      {
        step: 5,
        kind: 'shade',
        d: 'M 18 16 L 382 16 L 382 184 L 18 184 Z',
        fill: '#1e293b',
        opacity: 0.64
      },
      {
        step: 5,
        kind: 'shade',
        d: 'M 18 16 L 382 16 L 382 104 L 18 104 Z',
        fill: 'url(#g-tb-soft)',
        opacity: 0.52,
        soft: true
      },
      // Preserve luminous moon surface + subtle lunar maria craters
      {
        step: 5,
        kind: 'shade',
        d: circlePath(264, 84, 41.5),
        fill: '#fffdf8',
        opacity: 0.94
      },
      {
        step: 5,
        kind: 'shade',
        d: ellipsePath(252, 74, 11, 8) + ' ' + ellipsePath(276, 94, 13, 9) + ' ' + circlePath(248, 96, 6),
        fill: '#94a3b8',
        opacity: 0.34,
        soft: true
      },
      // Step 6: Distant silhouetted hills & deep calm night pond water
      {
        step: 6,
        kind: 'shade',
        d: 'M 18 166 Q 68 142 128 160 Q 178 148 228 164 Q 294 146 382 162 L 382 184 L 18 184 Z',
        fill: '#1e293b',
        opacity: 0.62,
        soft: true
      },
      {
        step: 6,
        kind: 'shade',
        d: 'M 18 184 L 382 184 L 382 284 L 18 284 Z',
        fill: '#1e293b',
        opacity: 0.72
      },
      // Step 7: Bridge structure tone + mirrored arch reflection in water
      {
        step: 7,
        kind: 'shade',
        d: 'M 80 198 Q 200 122 320 198 L 312 210 Q 200 136 88 210 Z',
        fill: '#334155',
        opacity: 0.85
      },
      {
        step: 7,
        kind: 'shade',
        d: 'M 88 210 Q 200 264 312 210 L 302 204 Q 200 248 98 204 Z',
        fill: '#0f172a',
        opacity: 0.45,
        soft: true
      },
      // Step 8: Richest 6B dark foreground framing foliage (highest contrast for 3-layer depth!)
      {
        step: 8,
        kind: 'shade',
        d: 'M 18 16 Q 58 26 88 58 Q 62 56 36 42 L 18 32 Q 48 56 64 94 Q 44 82 28 58 L 18 68 Z',
        fill: '#0f172a',
        opacity: 0.88
      },
      {
        step: 8,
        kind: 'shade',
        d: 'M 18 214 Q 52 216 74 246 Q 94 252 112 266 Q 90 282 86 284 L 18 284 Z',
        fill: '#0f172a',
        opacity: 0.9
      },
      {
        step: 8,
        kind: 'shade',
        d: 'M 382 16 Q 348 28 324 54 Q 350 52 382 38 Z M 382 218 Q 346 220 322 250 Q 308 258 296 272 L 310 284 L 382 284 Z',
        fill: '#0f172a',
        opacity: 0.9
      },
      // Step 7 (kept in original render order): Fine water ripple texture lines
      {
        step: 7,
        kind: 'detail',
        d: 'M 118 216 L 146 216 M 182 222 L 218 222 M 266 220 L 296 220 M 148 266 L 194 266',
        strokeWidth: 1.1,
        opacity: 0.4
      },

      // Step 9: Moon halo, shimmering pond reflection, bridge rim light & lantern glow
      {
        step: 9,
        kind: 'highlight',
        d: circlePath(264, 84, 54),
        fill: '#ffffff',
        opacity: 0.24,
        soft: true
      },
      // Shimmering broken horizontal moonlight reflection ripples across pond
      {
        step: 9,
        kind: 'highlight',
        d: 'M 232 194 L 296 194 M 228 202 L 298 202 M 236 210 L 290 210 M 240 218 L 288 218 M 244 227 L 282 227 M 248 236 L 278 236 M 252 246 L 274 246 M 256 256 L 270 256 M 259 266 L 267 266',
        strokeWidth: 3.4,
        opacity: 0.92
      },
      // Rim moonlight catching the top edge of the arched bridge handrail & lantern glow
      {
        step: 9,
        kind: 'highlight',
        d: 'M 128 144 Q 200 100 284 146',
        strokeWidth: 2.4,
        opacity: 0.85,
        soft: true
      },
      {
        step: 9,
        kind: 'highlight',
        d: circlePath(138, 148, 12),
        fill: '#ffffff',
        opacity: 0.62,
        soft: true
      },
      // Step 10: Magical glowing fireflies (soft outer halos + crisp eraser cores & stars)
      {
        step: 10,
        kind: 'highlight',
        d:
          circlePath(76, 134, 7) +
          ' ' +
          circlePath(112, 102, 6.5) +
          ' ' +
          circlePath(158, 114, 6) +
          ' ' +
          circlePath(186, 178, 7) +
          ' ' +
          circlePath(122, 218, 6.5) +
          ' ' +
          circlePath(298, 152, 6) +
          ' ' +
          circlePath(338, 132, 7) +
          ' ' +
          circlePath(330, 198, 6.5) +
          ' ' +
          circlePath(224, 248, 6) +
          ' ' +
          circlePath(94, 246, 6.5),
        fill: '#ffffff',
        opacity: 0.42,
        soft: true
      },
      {
        step: 10,
        kind: 'highlight',
        d:
          circlePath(76, 134, 2.6) +
          ' ' +
          circlePath(112, 102, 2.3) +
          ' ' +
          circlePath(158, 114, 2.1) +
          ' ' +
          circlePath(186, 178, 2.6) +
          ' ' +
          circlePath(122, 218, 2.4) +
          ' ' +
          circlePath(298, 152, 2.1) +
          ' ' +
          circlePath(338, 132, 2.6) +
          ' ' +
          circlePath(330, 198, 2.3) +
          ' ' +
          circlePath(224, 248, 2.2) +
          ' ' +
          circlePath(94, 246, 2.5) +
          ' ' +
          circlePath(68, 76, 1.4) +
          ' ' +
          circlePath(146, 52, 1.5) +
          ' ' +
          circlePath(192, 42, 1.3) +
          ' ' +
          circlePath(342, 66, 1.4),
        fill: '#ffffff',
        opacity: 0.98
      }
    ]
  },
  {
    id: 'n9-mesa-dulces-bodegon',
    levelId: 'nivel-9',
    order: 36,
    title: 'Merienda Kawaii: Boba Tea, Torta y Macarons',
    subtitle: 'Elipses en perspectiva, cilindros, porción triangular y brillos con goma',
    emoji: '🧋',
    category: 'mundos',
    difficulty: 'Avanzado',
    durationMinutes: 14,
    materials: ['Lápices HB, 2B y 4B', 'Difumino', 'Goma moldeable', 'Hoja de dibujo'],
    steps: [
      {
        title: 'Mesa, ejes y elipses',
        instruction: 'Trazá el borde de la mesa y las guías del vaso, plato y macarons.',
        tip: 'La elipse de la base es un poquito más abierta que la de arriba.',
        action: 'suave'
      },
      {
        title: 'Vaso y tapa domo',
        instruction: 'Dibujá las paredes del vaso, la base curva y la tapa redonda.',
        action: 'normal'
      },
      {
        title: 'Sorbete, hielo y té',
        instruction: 'Sumá el sorbete ancho, la superficie del té y dos hielitos.',
        action: 'normal'
      },
      {
        title: 'Carita kawaii y perlas',
        instruction: 'Agregá una carita tierna al frente y las perlas de tapioca abajo.',
        action: 'normal'
      },
      {
        title: 'Plato y bloque de torta',
        instruction: 'Dibujá el plato ovalado y la porción triangular de torta encima.',
        action: 'normal'
      },
      {
        title: 'Crema y frutilla arriba',
        instruction: 'Trazá el relleno con frutillas, el copo de crema y la frutilla.',
        action: 'normal'
      },
      {
        title: 'Tres macarons apilados',
        instruction: 'Armá los tres macarons uno sobre otro, apenas corridos.',
        tip: 'Apilarlos levemente desalineados los hace ver súper naturales.',
        action: 'normal'
      },
      {
        title: 'Volumen del vaso y perlas',
        instruction: 'Sombreá el lado derecho del vaso y pintá bien oscuras las perlas.',
        action: 'firme'
      },
      {
        title: 'Sombreado de la torta',
        instruction: 'Dale tono al bizcochuelo, la frutilla y la sombra sobre el plato.',
        action: 'firme'
      },
      {
        title: 'Macarons y sombras de mesa',
        instruction: 'Sombreá los macarons, las bases en la mesa y sumá miguitas.',
        action: 'firme'
      },
      {
        title: 'Brillos en vaso y perlas',
        instruction: 'Levantá el reflejo largo del vaso y un punto blanco en cada perla.',
        tip: 'Un puntito blanco sobre oscuro da brillo gelatinoso al instante.',
        action: 'goma'
      },
      {
        title: 'Luces en torta y macarons',
        instruction: 'Terminá con brillos limpios en la frutilla, la crema y macarons.',
        action: 'goma'
      }
    ],
    strokes: [
      // Step 0: Construction axes, perspective ellipses & table edge
      {
        step: 0,
        kind: 'guide',
        d: 'M 118 28 L 118 258 ' + ellipsePath(118, 98, 44, 12) + ' ' + ellipsePath(118, 130, 41, 11) + ' ' + ellipsePath(118, 240, 31, 10),
        hideFromStep: 10
      },
      {
        step: 0,
        kind: 'guide',
        d: ellipsePath(242, 238, 68, 22) + ' M 342 180 L 336 266 ' + ellipsePath(338, 250, 26, 9),
        hideFromStep: 10
      },
      // Cozy tabletop edge line behind objects
      {
        step: 0,
        kind: 'ink',
        d: 'M 22 174 L 78 174 M 158 174 L 222 174 M 288 174 L 378 174',
        strokeWidth: 1.6
      },
      // Step 1: Boba Tea Cup cylinder walls + dome lid + rim ellipse
      {
        step: 1,
        kind: 'ink',
        d: 'M 76 98 L 87 240 A 31 10 0 0 0 149 240 L 160 98',
        fill: '#fffdf8',
        strokeWidth: 2.1
      },
      {
        step: 1,
        kind: 'ink',
        d: 'M 74 98 Q 76 52 118 52 Q 160 52 162 98',
        fill: '#fffdf8',
        strokeWidth: 2
      },
      {
        step: 1,
        kind: 'ink',
        d: ellipsePath(118, 98, 45, 12),
        fill: '#fffdf8',
        strokeWidth: 2
      },
      // Step 4 (kept in original render order): Dessert plate ellipse
      {
        step: 4,
        kind: 'ink',
        d: ellipsePath(242, 238, 68, 22),
        fill: '#fffdf8',
        strokeWidth: 2
      },

      // Step 2: Wide boba straw, ice cubes & tea surface ellipse
      {
        step: 2,
        kind: 'ink',
        d: 'M 122 86 L 136 28 A 7 3 0 0 1 150 31 L 136 86 Z',
        fill: '#fffdf8',
        strokeWidth: 1.9
      },
      {
        step: 2,
        kind: 'ink',
        d: ellipsePath(143, 30, 7.2, 2.8) + ' M 118 86 Q 129 90 140 86',
        strokeWidth: 1.6
      },
      // Subtle translucent straw continuation inside upper cup + milk tea ellipse + ice cubes
      {
        step: 2,
        kind: 'detail',
        d: 'M 120 110 L 116 130 M 133 110 L 129 130 M 92 126 L 106 122 L 108 134 L 94 136 Z M 128 124 L 142 120 L 144 132 L 130 134 Z',
        strokeWidth: 1.2,
        opacity: 0.65
      },
      {
        step: 2,
        kind: 'ink',
        d: 'M 79 130 A 39 10 0 0 0 157 130 M 79 130 A 39 10 0 0 1 157 130',
        strokeWidth: 1.5
      },
      // Step 3: Kawaii smiling face on cup + chewy tapioca pearls
      {
        step: 3,
        kind: 'ink',
        d: circlePath(106, 174, 2.4) + ' ' + circlePath(130, 174, 2.4),
        fill: '#1e293b',
        strokeWidth: 1
      },
      {
        step: 3,
        kind: 'ink',
        d: 'M 113 177 Q 116 181 118 178 Q 120 181 123 177',
        strokeWidth: 1.5
      },
      // Cluster of chewy tapioca pearls nestled at bottom of boba cup
      {
        step: 3,
        kind: 'ink',
        d:
          circlePath(95, 232, 6.5) +
          ' ' +
          circlePath(108, 238, 6.8) +
          ' ' +
          circlePath(122, 239, 6.8) +
          ' ' +
          circlePath(136, 236, 6.5) +
          ' ' +
          circlePath(142, 226, 6) +
          ' ' +
          circlePath(102, 222, 6.2) +
          ' ' +
          circlePath(116, 226, 6.5) +
          ' ' +
          circlePath(130, 223, 6.2) +
          ' ' +
          circlePath(110, 212, 5.8) +
          ' ' +
          circlePath(124, 213, 5.8),
        fill: '#fffdf8',
        strokeWidth: 1.5
      },
      // Step 4: Inner rim of dessert plate + triangular strawberry shortcake block
      {
        step: 4,
        kind: 'detail',
        d: ellipsePath(242, 238, 52, 15),
        strokeWidth: 1.2
      },
      // Main layered front face of cake wedge
      {
        step: 4,
        kind: 'ink',
        d: 'M 188 188 L 282 202 L 282 242 L 188 226 Z',
        fill: '#fffdf8',
        strokeWidth: 2
      },
      // Top creamy triangular face of cake wedge
      {
        step: 4,
        kind: 'ink',
        d: 'M 188 188 L 282 202 Q 290 184 268 168 L 188 188 Z',
        fill: '#fffdf8',
        strokeWidth: 2
      },
      // Curved frosted back edge of cake slice
      {
        step: 4,
        kind: 'ink',
        d: 'M 282 202 Q 292 188 274 170 L 278 212 Q 290 226 282 242 Z',
        fill: '#fffdf8',
        strokeWidth: 1.9
      },
      // Step 5: Wavy cream filling, sliced strawberries, rosette & whole strawberry
      {
        step: 5,
        kind: 'ink',
        d: 'M 188 205 Q 204 204 218 209 Q 234 208 250 214 Q 266 213 282 219 M 188 214 Q 204 214 218 218 Q 234 218 250 223 Q 266 222 282 228',
        strokeWidth: 1.5
      },
      {
        step: 5,
        kind: 'ink',
        d: 'M 206 206 Q 212 203 218 208 Q 212 217 206 206 Z M 234 211 Q 241 207 248 213 Q 241 222 234 211 Z M 262 215 Q 269 212 275 218 Q 269 226 262 215 Z',
        fill: '#fffdf8',
        strokeWidth: 1.3
      },
      // Whipped cream rosette + whole fresh strawberry perched on top of the cake!
      {
        step: 5,
        kind: 'ink',
        d: 'M 228 184 Q 226 174 238 172 Q 250 170 258 176 Q 264 184 252 188 Q 238 190 228 184 Z',
        fill: '#fffdf8',
        strokeWidth: 1.6
      },
      {
        step: 5,
        kind: 'ink',
        d: 'M 236 174 Q 234 156 246 150 Q 258 156 256 174 Q 246 180 236 174 Z M 238 156 L 246 150 L 254 156 M 242 152 L 246 144 L 250 152',
        fill: '#fffdf8',
        strokeWidth: 1.7
      },
      // Step 6: Stack of 3 Cozy Macarons on the right foreground
      {
        step: 6,
        kind: 'ink',
        d: 'M 314 252 Q 314 264 340 264 Q 366 264 366 252 Z M 315 247 L 365 247 L 365 253 L 315 253 Z M 314 247 Q 316 234 340 234 Q 364 234 366 247 Z',
        fill: '#fffdf8',
        strokeWidth: 1.8
      },
      // Middle macaron slightly offset left (cx = 334, cy = 224)
      {
        step: 6,
        kind: 'ink',
        d: 'M 309 226 Q 310 237 334 237 Q 358 237 359 226 Z M 310 221 L 358 221 L 358 227 L 310 227 Z M 309 221 Q 311 208 334 208 Q 357 208 359 221 Z',
        fill: '#fffdf8',
        strokeWidth: 1.8
      },
      // Top macaron slightly offset right (cx = 342, cy = 198)
      {
        step: 6,
        kind: 'ink',
        d: 'M 318 200 Q 319 211 342 211 Q 365 211 366 200 Z M 319 195 L 365 195 L 365 201 L 319 201 Z M 318 195 Q 320 182 342 182 Q 364 182 366 195 Z',
        fill: '#fffdf8',
        strokeWidth: 1.8
      },

      // Step 9 (kept in original render order): Cast shadows on tabletop beneath boba cup, plate & macaron stack
      {
        step: 9,
        kind: 'shade',
        d: ellipsePath(124, 248, 42, 11) + ' ' + ellipsePath(248, 250, 72, 18) + ' ' + ellipsePath(344, 265, 32, 8),
        fill: '#0f172a',
        opacity: 0.34,
        soft: true
      },
      // Step 7: Milk tea cylindrical shading, dome lid shading & glossy dark tapioca pearls
      {
        step: 7,
        kind: 'shade',
        d: 'M 79 130 A 39 10 0 0 0 157 130 L 149 240 A 31 10 0 0 1 87 240 Z',
        fill: 'url(#g-lr-soft)',
        opacity: 0.56,
        soft: true
      },
      // Subtle translucent dome lid right shading
      {
        step: 7,
        kind: 'shade',
        d: 'M 124 53 Q 158 55 161 97 L 136 106 Q 138 72 124 53 Z',
        fill: '#475569',
        opacity: 0.28,
        soft: true
      },
      // Rich dark glossy tapioca pearls!
      {
        step: 7,
        kind: 'shade',
        d:
          circlePath(95, 232, 6.3) +
          ' ' +
          circlePath(108, 238, 6.6) +
          ' ' +
          circlePath(122, 239, 6.6) +
          ' ' +
          circlePath(136, 236, 6.3) +
          ' ' +
          circlePath(142, 226, 5.8) +
          ' ' +
          circlePath(102, 222, 6) +
          ' ' +
          circlePath(116, 226, 6.3) +
          ' ' +
          circlePath(130, 223, 6) +
          ' ' +
          circlePath(110, 212, 5.6) +
          ' ' +
          circlePath(124, 213, 5.6),
        fill: '#0f172a',
        opacity: 0.88
      },
      // Step 8: Cake slice sponge, frosted back, strawberry shading & contact shadow on plate
      {
        step: 8,
        kind: 'shade',
        d: 'M 282 202 Q 292 188 274 170 L 278 212 Q 290 226 282 242 Z',
        fill: '#334155',
        opacity: 0.48,
        soft: true
      },
      {
        step: 8,
        kind: 'shade',
        d: 'M 188 188 L 282 202 L 282 216 L 188 203 Z M 188 215 L 282 228 L 282 242 L 188 226 Z',
        fill: '#64748b',
        opacity: 0.28
      },
      {
        step: 8,
        kind: 'shade',
        d: 'M 236 174 Q 234 156 246 150 Q 258 156 256 174 Q 246 180 236 174 Z',
        fill: '#334155',
        opacity: 0.56,
        soft: true
      },
      {
        step: 8,
        kind: 'shade',
        d: 'M 186 227 L 284 242 L 288 247 L 194 233 Z',
        fill: '#0f172a',
        opacity: 0.45,
        soft: true
      },
      // Step 9: Macaron domed shell shading + sponge crumbs & ruffled feet
      {
        step: 9,
        kind: 'shade',
        d: 'M 336 234 Q 362 235 366 247 L 366 254 Q 362 264 338 264 Z M 332 208 Q 355 209 359 221 L 359 227 Q 354 237 332 237 Z M 340 182 Q 362 183 366 195 L 366 201 Q 362 211 340 211 Z',
        fill: '#475569',
        opacity: 0.42,
        soft: true
      },
      {
        step: 9,
        kind: 'detail',
        d: 'M 196 196 L 198 196 M 222 200 L 224 200 M 256 205 L 258 205 M 204 222 L 206 222 M 242 228 L 244 228 M 268 232 L 270 232 M 320 250 L 323 250 M 330 250 L 333 250 M 342 250 L 345 250 M 354 250 L 357 250 M 316 224 L 319 224 M 328 224 L 331 224 M 340 224 L 343 224 M 325 198 L 328 198 M 338 198 L 341 198 M 350 198 L 353 198',
        strokeWidth: 1.3,
        opacity: 0.6
      },

      // Step 10: Crisp glossy glass streak on boba cup & specular dots on every tapioca pearl
      {
        step: 10,
        kind: 'highlight',
        d: 'M 86 116 L 94 218 M 84 88 Q 88 64 106 58 M 138 38 L 128 78',
        strokeWidth: 4.5,
        opacity: 0.88
      },
      {
        step: 10,
        kind: 'highlight',
        d:
          circlePath(93, 230, 1.8) +
          ' ' +
          circlePath(106, 236, 1.8) +
          ' ' +
          circlePath(120, 237, 1.8) +
          ' ' +
          circlePath(134, 234, 1.8) +
          ' ' +
          circlePath(140, 224, 1.7) +
          ' ' +
          circlePath(100, 220, 1.8) +
          ' ' +
          circlePath(114, 224, 1.8) +
          ' ' +
          circlePath(128, 221, 1.7) +
          ' ' +
          circlePath(108, 210, 1.6) +
          ' ' +
          circlePath(122, 211, 1.6),
        fill: '#ffffff',
        opacity: 0.96
      },
      // Step 11: Strawberry sheen, whipped cream highlight & domed macaron top highlights
      {
        step: 11,
        kind: 'highlight',
        d: 'M 240 160 Q 241 154 245 153 M 198 188 L 266 198',
        strokeWidth: 3.2,
        opacity: 0.88
      },
      {
        step: 11,
        kind: 'highlight',
        d: 'M 324 189 Q 332 184 342 186 M 316 215 Q 324 210 334 212 M 322 241 Q 330 236 340 238',
        strokeWidth: 3.2,
        opacity: 0.86,
        soft: true
      }
    ]
  }
];
