import type { DrawingLesson } from '../types';
import { circlePath, ellipsePath } from './svgHelpers';

export const LEVEL_10_LESSONS: DrawingLesson[] = [
  {
    id: 'n10-vestir-maniqui',
    levelId: 'nivel-10',
    order: 37,
    title: 'Vestir el Maniquí: Top, Pollera y Pliegues',
    subtitle: 'Partiendo del maniquí base, drapear top, cárdigan, pollera tableada, medias y zapatos',
    emoji: '👗',
    category: 'personaje',
    difficulty: 'Avanzado',
    durationMinutes: 17,
    materials: ['Lápiz HB y 2B', 'Lápiz celeste pastel (opcional)', 'Goma moldeable'],
    viewBox: '0 0 320 440',
    annotations: [
      {
        step: 0,
        hideFromStep: 2,
        targetX: 160,
        targetY: 148,
        labelX: 234,
        labelY: 138,
        text: 'Maniquí\nbase',
        align: 'start'
      },
      {
        step: 2,
        hideFromStep: 4,
        targetX: 214,
        targetY: 162,
        labelX: 234,
        labelY: 174,
        text: 'Pliegue en\nel codo',
        align: 'start'
      },
      {
        step: 2,
        hideFromStep: 4,
        targetX: 196,
        targetY: 244,
        labelX: 234,
        labelY: 244,
        text: 'Tablas con\ncaída',
        align: 'start'
      },
      {
        step: 3,
        hideFromStep: 4,
        targetX: 138,
        targetY: 266,
        labelX: 84,
        labelY: 274,
        text: 'Sombra de\npollera',
        align: 'end'
      }
    ],
    steps: [
      {
        title: 'El maniquí anime completo como base',
        instruction:
          'Con HB muy suave construí el maniquí clásico de cuerpo entero: cabeza grande redondeada, hombros apenas más anchos, articulaciones circulares, torso corazón cuadrado, calzón pélvico, una mano en la cintura y piernas estilizadas.',
        tip: 'Vestir un personaje siempre empieza por dibujar el cuerpo debajo: la ropa sigue la gravedad y se apoya en hombros y cadera.',
        action: 'suave'
      },
      {
        title: 'Cuerpo limpio visible debajo de la ropa',
        instruction:
          'Con 2B pasá en limpio las zonas que van a quedar visibles: la cabeza con su cruz guía, el cuello, las manos, las piernas desde los muslos hasta los tobillos y la base de los pies.',
        tip: 'Fijate que no hace falta remarcar lo que después va a quedar tapado por el cárdigan o la pollera.',
        action: 'normal'
      },
      {
        title: 'Top ajustado, cárdigan y pollera tableada',
        instruction:
          'Drapéa la ropa separándola apenas un milímetro del maniquí: un top con cuello, un cárdigan abierto con pliegues en el codo doblado, una pollera tableada con borde ondulado en W, medias hasta las pantorrillas y mocasines sobre los pies.',
        tip: 'La tela nunca va pegada como pintura: siempre deja un aire chiquito en los hombros, las mangas y el vuelo de la pollera.',
        action: 'normal'
      },
      {
        title: 'Pliegues con gravedad y sombreado anime',
        instruction:
          'Trazá las líneas verticales de las tablas siguiendo la caída natural, rellená la pollera con `url(#g-anime-hair)` y sus pliegues internos con `url(#g-anime-hair-shadow)`, y agregá una sombra proyectada bien marcada debajo de la pollera sobre los muslos.',
        tip: 'La sombra que proyecta la pollera sobre los muslos despega la tela del cuerpo al instante.',
        action: 'firme'
      },
      {
        title: 'Limpieza de guías y brillos en la tela',
        instruction:
          'Borrá suavemente las líneas internas del maniquí y levantá brillos limpios con goma en el cuello, las solapas del cárdigan, los lomos de las tablas y las punteras de los zapatos.',
        tip: '¡Ahora ya sabés transformar cualquier maniquí en un outfit anime con caída real!',
        action: 'goma'
      }
    ],
    strokes: [
      // Step 0: Exact image.png anime ball-joint mannequin as clean cyan construction guides
      { step: 0, kind: 'guide', d: ellipsePath(160, 62, 26, 30), hideFromStep: 3 },
      { step: 0, kind: 'guide', d: 'M 160 36 L 160 88 M 138 64 L 182 64', hideFromStep: 3 },
      { step: 0, kind: 'guide', d: 'M 153 92 L 152 108 L 126 116 M 167 92 L 168 108 L 194 116', hideFromStep: 3 },
      // Boxy-heart torso + bust circles + pelvic brief
      {
        step: 0,
        kind: 'guide',
        d: 'M 132 122 Q 134 156 140 180 Q 160 190 180 180 Q 186 156 188 122',
        hideFromStep: 3
      },
      { step: 0, kind: 'guide', d: circlePath(146, 144, 13.5), hideFromStep: 3 },
      { step: 0, kind: 'guide', d: circlePath(174, 144, 13.5), hideFromStep: 3 },
      {
        step: 0,
        kind: 'guide',
        d: 'M 140 180 Q 126 198 126 216 L 156 244 L 164 244 L 194 216 Q 194 198 180 180',
        hideFromStep: 3
      },
      // Arms & legs skeleton lines
      { step: 0, kind: 'guide', d: 'M 126 118 L 114 182 L 106 238 M 194 118 L 222 162 L 188 198', hideFromStep: 3 },
      { step: 0, kind: 'guide', d: 'M 140 222 L 134 314 L 128 392 M 180 222 L 186 314 L 190 392', hideFromStep: 3 },
      // Ball-joint circles
      { step: 0, kind: 'guide', d: circlePath(126, 118, 8.5), hideFromStep: 3 },
      { step: 0, kind: 'guide', d: circlePath(194, 118, 8.5), hideFromStep: 3 },
      { step: 0, kind: 'guide', d: circlePath(114, 182, 6.5), hideFromStep: 3 },
      { step: 0, kind: 'guide', d: circlePath(222, 162, 6.5), hideFromStep: 3 },
      { step: 0, kind: 'guide', d: circlePath(106, 238, 4.5), hideFromStep: 3 },
      { step: 0, kind: 'guide', d: circlePath(188, 198, 4.5), hideFromStep: 3 },
      { step: 0, kind: 'guide', d: circlePath(134, 314, 8), hideFromStep: 3 },
      { step: 0, kind: 'guide', d: circlePath(186, 314, 8), hideFromStep: 3 },
      { step: 0, kind: 'guide', d: circlePath(128, 392, 5.5), hideFromStep: 3 },
      { step: 0, kind: 'guide', d: circlePath(190, 392, 5.5), hideFromStep: 3 },

      // Step 1: Clean anime body under-layer (head, neck, hands, thighs, calves)
      {
        step: 1,
        kind: 'ink',
        d: 'M 134 62 C 134 38 146 30 160 30 C 174 30 186 38 186 62 C 186 76 180 84 160 94 C 140 84 134 76 134 62 Z',
        fill: 'url(#g-skin-soft)'
      },
      { step: 1, kind: 'ink', d: 'M 134 62 Q 127 64 130 73 Q 133 77 137 75 M 186 62 Q 193 64 190 73 Q 187 77 183 75' },
      { step: 1, kind: 'detail', d: 'M 160 48 L 160 78 M 147 64 L 173 64', strokeWidth: 1.1, opacity: 0.42 },
      // Neck
      { step: 1, kind: 'ink', d: 'M 152 91 L 151 112 L 169 112 L 168 91 Z', fill: 'url(#g-skin-soft)' },
      // Hanging left hand (viewer's left)
      {
        step: 1,
        kind: 'ink',
        d: 'M 102 238 Q 96 254 99 268 Q 105 274 111 268 Q 114 260 112 254 Q 116 256 116 248 L 113 238 Z',
        fill: 'url(#g-skin-soft)'
      },
      // Left leg (viewer's left)
      {
        step: 1,
        kind: 'ink',
        d: 'M 126 248 Q 124 282 126 314 Q 120 338 122 356 L 123 392 L 134 392 Q 138 362 142 338 Q 144 324 142 314 Q 152 282 154 248 Z',
        fill: 'url(#g-skin-soft)'
      },
      // Right leg (viewer's right)
      {
        step: 1,
        kind: 'ink',
        d: 'M 166 248 Q 168 282 178 314 Q 176 324 178 338 Q 182 362 186 392 L 197 392 L 198 356 Q 200 338 194 314 Q 196 282 194 248 Z',
        fill: 'url(#g-skin-soft)'
      },

      // Step 2: Draped anime outfit — collared inner top, cropped cardigan, pleated skirt, hand on waist, socks & loafers!
      // Inner fitted top + collar
      {
        step: 2,
        kind: 'ink',
        d: 'M 148 110 Q 160 118 172 110 L 176 190 L 144 190 Z',
        fill: '#fcfaf5'
      },
      { step: 2, kind: 'ink', d: 'M 148 110 L 154 126 L 160 118 L 166 126 L 172 110', fill: '#fcfaf5' },
      // Cropped open cardigan + left sleeve + right bent sleeve
      {
        step: 2,
        kind: 'ink',
        d: 'M 148 110 L 122 114 Q 112 146 104 182 Q 98 212 98 238 L 114 239 Q 118 212 122 184 Q 128 160 132 138 L 136 188 L 152 190 L 152 124 Z',
        fill: '#f8fafc'
      },
      {
        step: 2,
        kind: 'ink',
        d: 'M 172 110 L 198 114 Q 218 136 234 162 Q 214 186 194 204 L 184 192 Q 200 176 214 162 Q 198 142 186 134 L 184 188 L 168 190 L 168 124 Z',
        fill: '#f8fafc'
      },
      // Hand resting over cardigan/skirt waist (viewer's right)
      {
        step: 2,
        kind: 'ink',
        d: 'M 184 192 Q 174 200 176 210 Q 186 216 196 208 Q 198 202 194 198 Z',
        fill: 'url(#g-skin-soft)'
      },
      // High-waisted pleated anime skirt with rhythmic W-hemline
      {
        step: 2,
        kind: 'ink',
        d: 'M 138 186 L 182 186 Q 198 220 206 254 Q 194 260 184 252 Q 172 262 160 254 Q 148 262 136 252 Q 126 260 114 254 Q 122 220 138 186 Z',
        fill: 'url(#g-anime-hair)'
      },
      // Waistband
      { step: 2, kind: 'ink', d: 'M 138 186 L 182 186 L 184 194 L 136 194 Z', fill: '#e0f2fe' },
      // Knee/calf socks
      {
        step: 2,
        kind: 'ink',
        d: 'M 122 344 Q 132 348 141 344 L 134 392 L 123 392 Z',
        fill: '#fcfaf5'
      },
      {
        step: 2,
        kind: 'ink',
        d: 'M 179 344 Q 188 348 198 344 L 197 392 L 186 392 Z',
        fill: '#fcfaf5'
      },
      // Anime loafers / Mary-Jane shoes over wedge feet
      {
        step: 2,
        kind: 'ink',
        d: 'M 123 392 Q 114 404 112 414 Q 124 418 140 414 Q 140 402 134 392 Q 128 398 123 392 Z',
        fill: '#334155'
      },
      {
        step: 2,
        kind: 'ink',
        d: 'M 186 392 Q 180 402 180 414 Q 196 418 208 414 Q 206 404 197 392 Q 192 398 186 392 Z',
        fill: '#334155'
      },

      // Step 3: Gravity skirt pleats, elbow tension creases & cast shadows
      // Skirt pleat lines
      {
        step: 3,
        kind: 'detail',
        d: 'M 144 194 L 136 252 M 154 194 L 152 256 M 166 194 L 168 256 M 176 194 L 184 252',
        strokeWidth: 1.5,
        stroke: '#1e293b'
      },
      // Inner pleat shadows on skirt
      {
        step: 3,
        kind: 'shade',
        d: 'M 138 194 L 144 194 L 136 252 L 126 256 Z M 154 194 L 160 194 L 160 254 L 152 256 Z M 176 194 L 182 194 L 194 256 L 184 252 Z',
        fill: 'url(#g-anime-hair-shadow)',
        opacity: 0.65
      },
      // Elbow & cardigan tension creases + buttons
      {
        step: 3,
        kind: 'detail',
        d: 'M 206 156 Q 214 164 222 162 M 202 166 Q 212 170 218 168 M 114 176 Q 118 182 110 186',
        strokeWidth: 1.3,
        opacity: 0.72
      },
      { step: 3, kind: 'detail', d: 'M 157 134 L 163 134 M 157 152 L 163 152 M 157 170 L 163 170', strokeWidth: 1.4, opacity: 0.5 },
      // Cast shadow from pleated skirt onto thighs (crucial depth cue!)
      {
        step: 3,
        kind: 'shade',
        d: 'M 126 254 L 154 254 L 152 272 Q 138 266 126 272 Z M 166 254 L 194 254 L 194 272 Q 180 266 168 272 Z',
        fill: 'url(#g-tb-soft)',
        opacity: 0.55,
        soft: true
      },
      // Neck cast shadow & cardigan side shading
      {
        step: 3,
        kind: 'shade',
        d: 'M 152 91 Q 160 98 168 91 L 168 102 Q 160 105 152 102 Z',
        fill: '#94a3b8',
        opacity: 0.55,
        soft: true
      },
      {
        step: 3,
        kind: 'shade',
        d: 'M 176 124 L 188 124 L 184 188 L 168 190 Z',
        fill: 'url(#g-mannequin-tone)',
        opacity: 0.42,
        soft: true
      },
      // Ground shadow under loafers
      { step: 3, kind: 'shade', d: ellipsePath(160, 417, 56, 6.5), fill: '#334155', opacity: 0.34, soft: true },

      // Step 4: Crisp highlights on collar, skirt pleats, knees & shoe tips
      { step: 4, kind: 'highlight', d: 'M 146 206 L 142 246 M 162 206 L 162 248 M 174 206 L 180 246', strokeWidth: 2.2, opacity: 0.8, soft: true },
      { step: 4, kind: 'highlight', d: 'M 126 120 L 116 168 M 120 406 Q 128 404 134 408 M 186 408 Q 194 404 200 406', strokeWidth: 2.4, opacity: 0.88, soft: true },
      { step: 4, kind: 'detail', d: 'M 131 312 Q 134 316 138 312 M 182 312 Q 186 316 189 312', strokeWidth: 1.2, opacity: 0.5 }
    ]
  },
  {
    id: 'n10-cuerpo-cabello-largo',
    levelId: 'nivel-10',
    order: 38,
    title: 'Personaje Completo: Cabello Largo Ondulado',
    subtitle: 'Contrapposto suave, rostro anime dulce, cabello largo con ondas en S y outfit casual',
    emoji: '🌊',
    category: 'personaje',
    difficulty: 'Avanzado',
    durationMinutes: 18,
    materials: ['Lápiz HB y 2B', 'Lápiz celeste pastel (opcional)', 'Goma moldeable'],
    viewBox: '0 0 320 440',
    annotations: [
      {
        step: 0,
        hideFromStep: 3,
        targetX: 160,
        targetY: 164,
        labelX: 234,
        labelY: 158,
        text: 'Pose en\ncurva S',
        align: 'start'
      },
      {
        step: 2,
        hideFromStep: 4,
        targetX: 96,
        targetY: 186,
        labelX: 76,
        labelY: 188,
        text: 'Ondas en\ncinta S',
        align: 'end'
      },
      {
        step: 3,
        hideFromStep: 4,
        targetX: 160,
        targetY: 42,
        labelX: 234,
        labelY: 46,
        text: 'Halo de\nluz',
        align: 'start'
      }
    ],
    steps: [
      {
        title: 'Maniquí completo en contrapposto',
        instruction:
          'Con HB trazá el maniquí en contrapposto suave: curva en S, hombros y cadera opuestos, peso sobre la pierna izquierda y la mano derecha subiendo con delicadeza cerca del pecho como para acariciar un mechón.',
        tip: 'Subir una mano suavemente hacia el cabello o la clavícula hace que el personaje se vea súper tierno y natural.',
        action: 'suave'
      },
      {
        title: 'Rostro anime y outfit casual sobre el cuerpo',
        instruction:
          'Con 2B dibujá el rostro dulce con ojos anime luminosos, cuello fino, un suéter cómodo con cuello redondo, pollera corta con pliegues suaves, piernas estilizadas, medias cortas y zapatillas.',
        tip: 'Dejá la manga del suéter un poquito holgada en el codo: ese contraste con las piernas finas es muy estilo anime.',
        action: 'normal'
      },
      {
        title: 'Cabello largo ondulado con cintas en S',
        instruction:
          'Dándole aire por encima del cráneo, trazá el flequillo partido enmechado que enmarca las mejillas y dejá caer grandes cintas onduladas en S detrás de los hombros y brazos hasta la cintura, con puntas finas y rizadas.',
        tip: 'Dibujá primero la silueta grande de las ondas como cintas anchas cayendo por detrás de los brazos y recién después separá los mechones internos.',
        action: 'normal'
      },
      {
        title: 'Tono celeste pastel, sombras y profundidad',
        instruction:
          'Pintá el cabello con `url(#g-anime-hair)` y marcá sombras frescas con `url(#g-anime-hair-shadow)` detrás del cuello y en los huecos de las ondas. Sombreá el suéter, debajo de la pollera y las zapatillas.',
        tip: 'La parte del pelo que queda detrás del cuello siempre es la más oscura: eso hace resaltar la cara al instante.',
        action: 'firme'
      },
      {
        title: 'Halo de seda, hebras sueltas y brillos',
        instruction:
          'Agregá el arco luminoso en la corona del cabello, hebras finas acompañando las ondas, destellitos en los ojos y toques de goma en el suéter y las zapatillas.',
        tip: '¡Mirá cómo unir maniquí + ropa + pelo ondulado convierte tus bocetos en un personaje completo!',
        action: 'goma'
      }
    ],
    strokes: [
      // Step 0: Contrapposto mannequin guides
      { step: 0, kind: 'guide', d: 'M 158 32 Q 168 122 154 186 Q 142 250 138 396', strokeWidth: 1.8, hideFromStep: 3 },
      { step: 0, kind: 'guide', d: ellipsePath(160, 64, 25, 29), hideFromStep: 3 },
      { step: 0, kind: 'guide', d: 'M 124 122 L 194 114 M 120 206 L 192 220', strokeWidth: 1.5, hideFromStep: 3 },
      { step: 0, kind: 'guide', d: 'M 124 122 L 114 184 L 108 238 M 194 114 L 214 166 L 184 152', hideFromStep: 3 },
      { step: 0, kind: 'guide', d: 'M 140 222 L 138 314 L 136 392 M 176 226 L 186 314 L 194 388', hideFromStep: 3 },
      { step: 0, kind: 'guide', d: circlePath(124, 122, 8), hideFromStep: 3 },
      { step: 0, kind: 'guide', d: circlePath(194, 114, 8), hideFromStep: 3 },
      { step: 0, kind: 'guide', d: circlePath(114, 184, 6), hideFromStep: 3 },
      { step: 0, kind: 'guide', d: circlePath(214, 166, 6), hideFromStep: 3 },
      { step: 0, kind: 'guide', d: circlePath(138, 314, 7.5), hideFromStep: 3 },
      { step: 0, kind: 'guide', d: circlePath(186, 314, 7.5), hideFromStep: 3 },

      // Back cascading wavy hair layer (Steps 2–4) placed BEFORE the body/arms so the bent right arm & sweater render cleanly in FRONT!
      {
        step: 2,
        kind: 'ink',
        d: 'M 140 42 Q 116 54 112 88 Q 96 118 104 150 Q 88 180 102 210 Q 92 228 102 244 Q 116 234 118 212 Q 128 188 122 160 Q 134 134 130 106 Q 134 86 140 74 Z',
        fill: 'url(#g-anime-hair)'
      },
      {
        step: 2,
        kind: 'ink',
        d: 'M 180 44 Q 208 58 212 92 Q 226 122 216 154 Q 230 184 216 214 Q 224 232 212 244 Q 198 232 198 210 Q 186 186 194 158 Q 186 130 190 104 Q 186 84 180 74 Z',
        fill: 'url(#g-anime-hair)'
      },
      // Back-hair wave hollow shadows & fine flowing strands (rendered behind sweater/arms)
      {
        step: 3,
        kind: 'shade',
        d: 'M 118 92 Q 132 94 140 108 L 128 134 Q 118 112 118 92 Z M 202 92 Q 188 94 180 108 L 192 134 Q 202 112 202 92 Z',
        fill: 'url(#g-anime-hair-shadow)',
        opacity: 0.72,
        soft: true
      },
      {
        step: 3,
        kind: 'shade',
        d: 'M 106 154 Q 118 162 122 184 Q 116 206 106 214 Q 96 190 106 154 Z M 214 156 Q 202 164 198 186 Q 204 208 214 216 Q 224 192 214 156 Z',
        fill: 'url(#g-anime-hair-shadow)',
        opacity: 0.58,
        soft: true
      },
      {
        step: 4,
        kind: 'detail',
        d: 'M 114 96 Q 104 130 110 164 Q 100 198 108 226 M 206 96 Q 216 130 208 164 Q 218 198 210 226',
        strokeWidth: 1.2,
        stroke: '#334155',
        opacity: 0.65
      },
      {
        step: 4,
        kind: 'highlight',
        d: 'M 102 138 Q 108 148 102 164 M 218 140 Q 212 150 218 166',
        strokeWidth: 3.2,
        opacity: 0.88,
        soft: true
      },

      // Step 1: Sweet anime face, sweater, bent right arm/hand in foreground, casual skirt, legs, socks & sneakers
      {
        step: 1,
        kind: 'ink',
        d: 'M 136 64 C 136 42 147 34 160 34 C 173 34 184 42 184 64 C 184 78 178 86 160 95 C 142 86 136 78 136 64 Z',
        fill: 'url(#g-skin-soft)'
      },
      { step: 1, kind: 'ink', d: 'M 153 93 L 152 114 L 168 114 L 167 93 Z', fill: 'url(#g-skin-soft)' },
      // Anime face features (expressive eyes, small nose dot, gentle smile)
      { step: 1, kind: 'ink', d: 'M 143 65 Q 148 61 153 65 M 167 65 Q 172 61 177 65', strokeWidth: 2.2 },
      { step: 1, kind: 'ink', d: ellipsePath(148, 69, 4, 4.8), fill: '#334155', strokeWidth: 1.2 },
      { step: 1, kind: 'ink', d: ellipsePath(172, 69, 4, 4.8), fill: '#334155', strokeWidth: 1.2 },
      { step: 1, kind: 'detail', d: 'M 144 58 Q 148 56 153 58 M 167 58 Q 172 56 176 58', strokeWidth: 1.2 },
      { step: 1, kind: 'detail', d: 'M 160 75 L 160 77 M 156 82 Q 160 85 164 82', strokeWidth: 1.4 },
      // Casual cozy knit sweater torso + left hanging sleeve
      {
        step: 1,
        kind: 'ink',
        d: 'M 144 112 Q 160 122 176 112 L 196 116 Q 192 152 182 188 Q 160 194 136 188 L 132 140 Q 124 166 120 188 Q 116 214 114 236 L 102 236 Q 104 210 108 182 Q 114 146 122 118 Z',
        fill: '#fcfaf5'
      },
      // Right bent sleeve reading as one continuous foreground limb (shoulder -> elbow -> cuff)
      {
        step: 1,
        kind: 'ink',
        d: 'M 188 116 Q 204 128 220 156 Q 224 164 216 170 Q 204 174 188 162 L 192 150 Q 202 156 208 156 Q 198 140 184 130',
        fill: '#fcfaf5'
      },
      // Delicate raised right hand seamlessly emerging from the cuff toward the collarbone
      {
        step: 1,
        kind: 'ink',
        d: 'M 192 150 Q 182 142 174 146 Q 172 152 178 156 Q 182 162 188 162 Z',
        fill: 'url(#g-skin-soft)'
      },
      // Relaxed left hand
      {
        step: 1,
        kind: 'ink',
        d: 'M 102 236 Q 96 250 100 264 Q 106 268 112 262 Q 116 252 114 236 Z',
        fill: 'url(#g-skin-soft)'
      },
      // High-waisted casual A-line skirt
      {
        step: 1,
        kind: 'ink',
        d: 'M 136 186 Q 160 192 182 186 Q 198 220 202 252 Q 164 260 116 250 Q 122 218 136 186 Z',
        fill: '#e2e8f0'
      },
      // Slim contrapposto legs
      {
        step: 1,
        kind: 'ink',
        d: 'M 124 250 Q 122 284 130 314 Q 124 338 128 362 L 130 390 L 142 390 Q 146 360 148 336 Q 148 322 146 314 Q 156 284 156 254 Z',
        fill: 'url(#g-skin-soft)'
      },
      {
        step: 1,
        kind: 'ink',
        d: 'M 164 254 Q 168 286 178 314 Q 180 338 186 362 L 188 386 L 200 386 Q 204 358 202 336 Q 200 322 195 312 Q 200 282 194 252 Z',
        fill: 'url(#g-skin-soft)'
      },
      // Crew socks + cute chunky anime sneakers
      { step: 1, kind: 'ink', d: 'M 128 368 Q 136 372 144 368 L 142 390 L 130 390 Z', fill: '#fcfaf5' },
      { step: 1, kind: 'ink', d: 'M 186 364 Q 194 368 202 364 L 200 386 L 188 386 Z', fill: '#fcfaf5' },
      {
        step: 1,
        kind: 'ink',
        d: 'M 130 390 Q 118 400 116 412 Q 130 416 148 412 Q 148 400 142 390 Z',
        fill: '#fcfaf5'
      },
      {
        step: 1,
        kind: 'ink',
        d: 'M 188 386 Q 184 398 188 408 Q 204 412 218 404 Q 214 394 200 386 Z',
        fill: '#fcfaf5'
      },

      // Step 2 (Foreground hair): Top crown + parted sweeping anime bangs + short cheek-framing locks
      {
        step: 2,
        kind: 'ink',
        d: 'M 134 74 Q 124 44 146 28 Q 164 22 182 32 Q 200 46 188 76 Q 184 62 178 52 Q 170 64 162 66 Q 158 54 156 46 Q 148 60 140 68 Q 138 78 136 88 Q 132 82 134 74 Z',
        fill: 'url(#g-anime-hair)'
      },
      {
        step: 2,
        kind: 'ink',
        d: 'M 136 68 Q 130 96 138 118 Q 142 104 142 84 M 184 68 Q 190 96 182 118 Q 178 104 178 84',
        fill: 'url(#g-anime-hair)'
      },

      // Step 3: Bangs shadow, sweater & skirt shading, cast shadows
      {
        step: 3,
        kind: 'shade',
        d: 'M 140 52 Q 160 60 182 54 Q 174 68 162 66 Q 150 64 140 68 Z',
        fill: 'url(#g-anime-hair-shadow)',
        opacity: 0.45,
        soft: true
      },
      {
        step: 3,
        kind: 'shade',
        d: 'M 164 118 L 184 120 L 182 188 L 160 190 Q 166 154 164 118 Z',
        fill: 'url(#g-mannequin-tone)',
        opacity: 0.36,
        soft: true
      },
      {
        step: 3,
        kind: 'shade',
        d: 'M 126 250 L 156 254 L 154 270 Q 140 264 126 268 Z M 164 254 L 194 252 L 196 268 Q 180 264 166 270 Z',
        fill: 'url(#g-tb-soft)',
        opacity: 0.52,
        soft: true
      },
      { step: 3, kind: 'detail', d: 'M 146 192 L 140 250 M 172 190 L 180 252 M 116 408 Q 132 412 148 408 M 188 404 Q 204 408 216 400', strokeWidth: 1.3 },
      { step: 3, kind: 'shade', d: ellipsePath(134, 416, 24, 5), fill: '#334155', opacity: 0.44, soft: true },
      { step: 3, kind: 'shade', d: ellipsePath(204, 410, 20, 4.5), fill: '#64748b', opacity: 0.28, soft: true },

      // Step 4: Silky crown halo, eye sparkles & sneaker highlights
      { step: 4, kind: 'highlight', d: 'M 140 44 Q 158 34 180 44', strokeWidth: 3.4, opacity: 0.9, soft: true },
      { step: 4, kind: 'highlight', d: circlePath(146.5, 67, 1.4) + ' ' + circlePath(170.5, 67, 1.4), fill: '#ffffff' },
      { step: 4, kind: 'highlight', d: 'M 122 400 Q 134 398 142 402 M 194 396 Q 204 394 210 398', strokeWidth: 2.2, opacity: 0.85, soft: true }
    ]
  },
  {
    id: 'n10-cuerpo-coletas-pose',
    levelId: 'nivel-10',
    order: 39,
    title: 'Personaje Completo: Coletas en Pose Dinámica',
    subtitle: 'Pose alegre con signo de paz, coletas altas estilo anime, blusa con moño y pollera tableada',
    emoji: '🎀',
    category: 'personaje',
    difficulty: 'Maestría',
    durationMinutes: 19,
    materials: ['Lápiz HB y 2B', 'Lápiz celeste pastel (opcional)', 'Goma moldeable'],
    viewBox: '0 0 320 440',
    annotations: [
      {
        step: 2,
        hideFromStep: 4,
        targetX: 122,
        targetY: 48,
        labelX: 76,
        labelY: 42,
        text: 'Nudo\nalto',
        align: 'end'
      },
      {
        step: 1,
        hideFromStep: 4,
        targetX: 204,
        targetY: 94,
        labelX: 246,
        labelY: 66,
        text: 'Mano en\nsigno V',
        align: 'start'
      },
      {
        step: 3,
        hideFromStep: 4,
        targetX: 158,
        targetY: 232,
        labelX: 236,
        labelY: 244,
        text: 'Pliegues\ny sombra',
        align: 'start'
      }
    ],
    steps: [
      {
        title: 'Pose juvenil del maniquí y arcos de coletas',
        instruction:
          'Con HB suave armá la pose alegre: cabeza inclinada, cadera levemente salida a la izquierda, mano izquierda en la cintura, brazo derecho alzado cerca de la mejilla y dos grandes arcos guía cayendo a los costados para las coletas altas.',
        tip: 'Hacer que las dos coletas se abran con el movimiento de la pose llena de vida toda la silueta.',
        action: 'suave'
      },
      {
        title: 'Guiño alegre, mano en V y uniforme anime',
        instruction:
          'Con 2B dibujá el rostro con guiño y sonrisa feliz, la mano derecha haciendo el signo de paz, la blusa con cuello marinero y moño en el pecho, la pollera tableada con vuelo, medias altas y mocasines.',
        tip: 'Las medias altas hasta debajo de la rodilla acentúan las líneas estilizadas del maniquí anime.',
        action: 'normal'
      },
      {
        title: 'Coletas altas estilo anime con volumen',
        instruction:
          'Construí el flequillo liviano en puntas suaves sobre los ojos, atá los dos moñitos altos a ambos lados de la cabeza y dejá caer las coletas largas por detrás de los brazos, afinándose y abriéndose en puntas limpias.',
        tip: 'Fijate cómo la coleta derecha pasa por detrás del brazo alzado para dejar bien protagonista la mano en signo de paz.',
        action: 'normal'
      },
      {
        title: 'Sombreado pastel en cabello y pollera',
        instruction:
          'Rellená las coletas y el flequillo con `url(#g-anime-hair)`, agregá sombras con `url(#g-anime-hair-shadow)` debajo de los nudos y detrás del cuello, y sombreá las tablas de la pollera y debajo del ruedo.',
        tip: 'Dejar las puntas internas de las coletas apenas más sombreadas les da volumen cilíndrico de verdad.',
        action: 'firme'
      },
      {
        title: 'Brillos luminosos, mechones y destellos',
        instruction:
          'Sumá hebras finas en las coletas, el arco de luz en la corona, brillo en el ojo abierto, pequeños destellos cerca del signo de paz y toques finales con goma moldeable.',
        tip: '¡Un personaje lleno de personalidad: pose + manos expresivas + coletas en perfecto equilibrio!',
        action: 'goma'
      }
    ],
    strokes: [
      // Step 0: Playful peace-pose mannequin + sweeping twintail motion arcs
      { step: 0, kind: 'guide', d: 'M 150 34 Q 160 126 146 196 Q 140 280 138 394', strokeWidth: 1.8, hideFromStep: 3 },
      { step: 0, kind: 'guide', d: ellipsePath(154, 66, 25, 29), hideFromStep: 3 },
      { step: 0, kind: 'guide', d: 'M 122 120 L 186 126 M 118 206 L 190 218', strokeWidth: 1.5, hideFromStep: 3 },
      { step: 0, kind: 'guide', d: 'M 122 120 L 88 168 L 120 202 M 186 126 L 222 158 L 204 106', hideFromStep: 3 },
      { step: 0, kind: 'guide', d: 'M 140 222 L 140 314 L 138 392 M 176 224 L 180 312 L 198 386', hideFromStep: 3 },
      // Twintail sweeping arc guides!
      { step: 0, kind: 'guide', d: 'M 124 48 Q 84 86 64 218 M 188 54 Q 244 92 262 210', strokeWidth: 1.6, hideFromStep: 3 },
      { step: 0, kind: 'guide', d: circlePath(122, 120, 8), hideFromStep: 3 },
      { step: 0, kind: 'guide', d: circlePath(186, 126, 8), hideFromStep: 3 },
      { step: 0, kind: 'guide', d: circlePath(88, 168, 6), hideFromStep: 3 },
      { step: 0, kind: 'guide', d: circlePath(222, 158, 6), hideFromStep: 3 },
      { step: 0, kind: 'guide', d: circlePath(140, 314, 7.5), hideFromStep: 3 },
      { step: 0, kind: 'guide', d: circlePath(180, 312, 7.5), hideFromStep: 3 },

      // Back twintails layer (Steps 2–4) placed BEFORE the arms & peace-sign V-hand so the raised arm & V-hand ALWAYS render cleanly in front!
      {
        step: 2,
        kind: 'ink',
        d: 'M 124 48 Q 98 54 84 96 Q 68 148 56 206 Q 68 212 76 196 Q 74 218 84 224 Q 96 198 100 156 Q 106 106 122 68 Z',
        fill: 'url(#g-anime-hair)'
      },
      {
        step: 2,
        kind: 'ink',
        d: 'M 188 54 Q 226 60 242 102 Q 258 152 268 206 Q 254 212 246 196 Q 246 218 234 222 Q 224 194 220 154 Q 214 106 188 70 Z',
        fill: 'url(#g-anime-hair)'
      },
      {
        step: 3,
        kind: 'shade',
        d: 'M 122 68 Q 106 106 100 156 Q 96 198 84 224 Q 84 188 92 142 Q 100 94 118 58 Z',
        fill: 'url(#g-anime-hair-shadow)',
        opacity: 0.62,
        soft: true
      },
      {
        step: 3,
        kind: 'shade',
        d: 'M 188 70 Q 214 106 220 154 Q 224 194 234 222 Q 236 184 228 138 Q 218 96 190 62 Z',
        fill: 'url(#g-anime-hair-shadow)',
        opacity: 0.62,
        soft: true
      },
      {
        step: 4,
        kind: 'detail',
        d: 'M 106 74 Q 88 126 72 192 M 214 78 Q 236 128 250 194',
        strokeWidth: 1.2,
        stroke: '#334155',
        opacity: 0.65
      },
      {
        step: 4,
        kind: 'highlight',
        d: 'M 98 86 Q 86 124 78 158 M 224 88 Q 238 126 248 162',
        strokeWidth: 3.2,
        opacity: 0.9,
        soft: true
      },

      // Step 1: Cheerful winking anime face, sailor/ribbon blouse, peace-sign hand (in foreground!), pleated skirt, knee-high socks & loafers
      {
        step: 1,
        kind: 'ink',
        d: 'M 130 62 C 134 38 148 34 160 36 C 174 39 182 50 178 72 C 175 86 168 92 150 98 C 132 86 127 76 130 62 Z',
        fill: 'url(#g-skin-soft)'
      },
      { step: 1, kind: 'ink', d: 'M 146 95 L 147 114 L 161 116 L 160 96 Z', fill: 'url(#g-skin-soft)' },
      // Wink & happy smile
      { step: 1, kind: 'ink', d: 'M 137 66 Q 143 62 149 67', strokeWidth: 2.2 },
      { step: 1, kind: 'ink', d: ellipsePath(143, 70, 3.8, 4.6), fill: '#334155', strokeWidth: 1.2 },
      { step: 1, kind: 'ink', d: 'M 161 70 Q 167 65 173 72', strokeWidth: 2.1 },
      { step: 1, kind: 'detail', d: 'M 150 81 Q 155 86 161 82', strokeWidth: 1.5 },
      // Left arm on hip + right arm raised cleanly in front of the right twintail
      {
        step: 1,
        kind: 'ink',
        d: 'M 122 116 Q 98 140 80 168 Q 96 188 118 206 L 124 196 Q 108 182 96 168 Q 112 146 130 132',
        fill: 'url(#g-skin-soft)'
      },
      {
        step: 1,
        kind: 'ink',
        d: 'M 186 122 Q 204 134 218 148 Q 226 154 224 146 Q 218 126 210 104 L 198 108 Q 204 126 210 142 Q 196 136 180 132',
        fill: 'url(#g-skin-soft)'
      },
      // Blouse with puffed short sleeves, sailor collar & chest ribbon
      {
        step: 1,
        kind: 'ink',
        d: 'M 134 114 Q 154 122 174 118 L 196 124 Q 200 136 190 144 L 180 138 L 176 192 Q 154 198 132 192 L 128 138 L 116 142 Q 112 128 122 116 Z',
        fill: '#fcfaf5'
      },
      { step: 1, kind: 'ink', d: 'M 136 114 L 154 140 L 174 118 L 166 134 L 154 142 L 142 132 Z', fill: '#e0f2fe' },
      // Cute chest ribbon
      {
        step: 1,
        kind: 'ink',
        d: 'M 154 140 L 144 136 L 142 146 L 154 144 L 166 146 L 164 136 Z M 151 144 L 146 160 L 152 156 M 157 144 L 162 160 L 156 156',
        fill: '#93c5fd',
        strokeWidth: 1.6
      },
      // Hand on hip & crisp foreground Peace-sign V hand
      {
        step: 1,
        kind: 'ink',
        d: 'M 124 196 Q 134 200 132 210 Q 124 216 116 210 Q 114 202 118 198 Z',
        fill: 'url(#g-skin-soft)'
      },
      {
        step: 1,
        kind: 'ink',
        d: 'M 198 108 Q 192 98 194 88 L 188 64 Q 192 60 196 64 L 202 84 L 208 60 Q 213 58 216 63 L 210 86 Q 218 88 218 96 Q 216 106 210 108 Z',
        fill: 'url(#g-skin-soft)'
      },
      {
        step: 1,
        kind: 'detail',
        d: 'M 205 88 Q 212 88 212 96 Q 206 98 204 94 M 194 94 Q 202 90 208 94 Q 208 100 198 100',
        strokeWidth: 1.4
      },
      // Slim legs + knee-high socks + loafers
      {
        step: 1,
        kind: 'ink',
        d: 'M 126 250 Q 124 282 132 314 Q 126 338 130 362 L 133 392 L 144 392 Q 148 362 150 338 Q 150 324 148 314 Q 156 282 156 252 Z',
        fill: 'url(#g-skin-soft)'
      },
      {
        step: 1,
        kind: 'ink',
        d: 'M 164 252 Q 168 282 172 312 Q 178 338 184 360 L 192 386 L 204 385 Q 204 358 198 334 Q 194 320 189 310 Q 194 282 192 250 Z',
        fill: 'url(#g-skin-soft)'
      },
      // Pleated anime skirt over hips
      {
        step: 1,
        kind: 'ink',
        d: 'M 132 190 L 176 190 Q 194 222 204 252 Q 192 260 180 252 Q 168 262 156 254 Q 144 262 132 252 Q 120 258 110 250 Q 120 220 132 190 Z',
        fill: '#334155'
      },
      // Knee-high socks
      { step: 1, kind: 'ink', d: 'M 129 330 Q 139 334 149 330 L 144 392 L 133 392 Z', fill: '#fcfaf5' },
      { step: 1, kind: 'ink', d: 'M 176 326 Q 186 330 196 326 L 204 385 L 192 386 Z', fill: '#fcfaf5' },
      // Loafers
      { step: 1, kind: 'ink', d: 'M 133 392 Q 124 404 122 412 Q 134 416 148 412 Q 150 402 144 392 Z', fill: '#1e293b' },
      { step: 1, kind: 'ink', d: 'M 192 386 Q 192 398 198 408 Q 210 410 216 404 Q 212 394 204 385 Z', fill: '#1e293b' },

      // Step 2 (Foreground hair): Top crown + spiky-soft bangs + twin hair ties
      {
        step: 2,
        kind: 'ink',
        d: 'M 126 70 Q 124 38 156 30 Q 186 34 186 68 Q 182 86 176 96 Q 176 74 174 60 Q 168 68 164 74 Q 162 58 156 54 Q 150 68 144 74 Q 142 60 138 56 Q 134 72 132 90 Q 126 82 126 70 Z',
        fill: 'url(#g-anime-hair)'
      },
      { step: 2, kind: 'ink', d: ellipsePath(122, 50, 7, 5), fill: '#60a5fa', strokeWidth: 1.6 },
      { step: 2, kind: 'ink', d: ellipsePath(188, 56, 7, 5), fill: '#60a5fa', strokeWidth: 1.6 },

      // Step 3: Bangs shadow, skirt pleats & leg/ground shading
      {
        step: 3,
        kind: 'shade',
        d: 'M 136 56 Q 156 64 176 60 Q 168 74 160 72 Q 148 70 136 74 Z',
        fill: 'url(#g-anime-hair-shadow)',
        opacity: 0.48,
        soft: true
      },
      {
        step: 3,
        kind: 'detail',
        d: 'M 140 192 L 132 252 M 152 194 L 150 256 M 164 194 L 166 256 M 174 192 L 182 252',
        strokeWidth: 1.5,
        stroke: '#94a3b8',
        opacity: 0.72
      },
      {
        step: 3,
        kind: 'shade',
        d: 'M 126 252 L 156 254 L 154 270 Q 140 264 126 268 Z M 164 252 L 192 252 L 194 268 Q 180 264 166 270 Z',
        fill: 'url(#g-tb-soft)',
        opacity: 0.54,
        soft: true
      },
      { step: 3, kind: 'shade', d: ellipsePath(136, 415, 22, 5), fill: '#334155', opacity: 0.44, soft: true },
      { step: 3, kind: 'shade', d: ellipsePath(206, 410, 16, 4), fill: '#64748b', opacity: 0.3, soft: true },

      // Step 4: Cheerful sparkles near peace sign, crown halo & highlights
      {
        step: 4,
        kind: 'detail',
        d: 'M 224 52 L 230 46 M 228 62 L 236 60 M 112 34 L 106 28',
        strokeWidth: 1.5,
        opacity: 0.65
      },
      { step: 4, kind: 'highlight', d: 'M 138 42 Q 158 34 176 44', strokeWidth: 3.2, opacity: 0.9, soft: true },
      { step: 4, kind: 'highlight', d: circlePath(141.5, 68.5, 1.4), fill: '#ffffff' },
      { step: 4, kind: 'highlight', d: 'M 142 204 L 138 242 M 162 204 L 164 244', strokeWidth: 2, opacity: 0.45, soft: true }
    ]
  },
  {
    id: 'n10-hoja-personaje-anime',
    levelId: 'nivel-10',
    order: 40,
    title: 'Hoja Final de tu Personaje Anime (OC)',
    subtitle: 'Hoja profesional de diseño: cuerpo entero del maniquí al acabado + rostro 3/4 + estudio de mano',
    emoji: '🏆',
    category: 'personaje',
    difficulty: 'Maestría',
    durationMinutes: 22,
    materials: ['Lápices HB, 2B y 4B', 'Lápiz celeste pastel (opcional)', 'Goma moldeable', 'Hoja A4 horizontal'],
    viewBox: '0 0 400 360',
    annotations: [
      {
        step: 0,
        hideFromStep: 3,
        targetX: 90,
        targetY: 144,
        labelX: 66,
        labelY: 112,
        text: 'Cuerpo\nentero',
        align: 'end'
      },
      {
        step: 0,
        hideFromStep: 3,
        targetX: 282,
        targetY: 64,
        labelX: 258,
        labelY: 28,
        text: 'Rostro\n3/4',
        align: 'end'
      },
      {
        step: 0,
        hideFromStep: 3,
        targetX: 280,
        targetY: 244,
        labelX: 264,
        labelY: 214,
        text: 'Mano\ndetalle',
        align: 'end'
      },
      {
        step: 3,
        hideFromStep: 5,
        targetX: 140,
        targetY: 42,
        labelX: 164,
        labelY: 28,
        text: '¡Tu hoja\nOC!',
        align: 'start'
      }
    ],
    steps: [
      {
        title: 'Diagramación de la hoja y estructuras base',
        instruction:
          'Con HB suave dividí la hoja horizontal en tres zonas como los estudios de anime: a la izquierda el maniquí de cuerpo entero (con marcas de proporción), arriba a la derecha un óvalo para el rostro 3/4 y abajo a la derecha el bloque base de una mano expresiva.',
        tip: 'Armar una hoja con tres vistas distintas demuestra todo lo que aprendiste: proporciones, rostro, cabello y manos.',
        action: 'suave'
      },
      {
        title: 'Cuerpo entero del personaje sobre el maniquí',
        instruction:
          'Con 2B vestí el maniquí de la izquierda en una pose segura con mano en cadera: rostro dulce, cárdigan con moño, pollera tableada, medias altas y mocasines bien plantados.',
        tip: 'Mantené el mismo estilo de ropa y proporciones que venís practicando para que el diseño se vea sólido y coherente.',
        action: 'normal'
      },
      {
        title: 'Primer plano 3/4 y estudio de mano detallada',
        instruction:
          'Arriba a la derecha dibujá el retrato en 3/4 con ojos grandes brillantes, pestañas definidas, sonrisa suave y busto con breteles. Abajo a la derecha detallá la mano abierta con palma, pulgar y dedos estilizados.',
        tip: 'Practicar una mano grande al lado del personaje ayuda a mantener consistente tu estilo de dedos y uñas.',
        action: 'normal'
      },
      {
        title: 'Peinado característico y sombreado pastel',
        instruction:
          'Dibujá el mismo peinado con flequillo y ondas largas tanto en el cuerpo entero como en el retrato 3/4. Aplicá `url(#g-anime-hair)` y `url(#g-anime-hair-shadow)` en el pelo, sombras suaves en ropa, piel y palma de la mano.',
        tip: 'Repetir exactamente el mismo flequillo y paleta en ambas vistas hace que el espectador reconozca a tu OC al instante.',
        action: 'firme'
      },
      {
        title: 'Acabado profesional de estudio y firma',
        instruction:
          'Limpiá las guías, agregá los halos de brillo en el cabello, destellos en los ojos, finas hebras sueltas y tres circulitos de paleta de color junto a estrellitas de cierre. ¡Felicitaciones, artista!',
        tip: '¡Guardá esta hoja como tu diploma de Oli Dibuja y animate a crear todos los personajes originales que imagines!',
        action: 'goma'
      }
    ],
    strokes: [
      // Step 0: Sheet layout dividers + proportion ticks + full-body mannequin (left) + 3/4 bust oval (top-right) + hand wedge (bottom-right)
      {
        step: 0,
        kind: 'detail',
        d: 'M 216 18 L 216 342 M 224 196 L 386 196',
        strokeWidth: 1.1,
        stroke: '#cbd5e1',
        opacity: 0.85
      },
      // Proportion height ticks on left side of full-body panel
      {
        step: 0,
        kind: 'guide',
        d: 'M 38 30 L 38 336 M 34 30 L 44 30 M 34 80 L 44 80 M 34 148 L 44 148 M 34 202 L 44 202 M 34 260 L 44 260 M 34 336 L 44 336',
        strokeWidth: 1.1,
        opacity: 0.55,
        hideFromStep: 3
      },
      // Left full-body mannequin skeleton & joints (cx = 116, y = 30..334)
      { step: 0, kind: 'guide', d: ellipsePath(116, 56, 21, 24), hideFromStep: 3 },
      { step: 0, kind: 'guide', d: 'M 116 32 L 116 80 M 96 58 L 136 58', hideFromStep: 3 },
      { step: 0, kind: 'guide', d: 'M 116 80 L 116 188 M 88 100 L 144 98 M 92 174 L 140 176', hideFromStep: 3 },
      { step: 0, kind: 'guide', d: 'M 88 100 L 76 148 L 72 192 M 144 98 L 166 138 L 140 162', hideFromStep: 3 },
      { step: 0, kind: 'guide', d: 'M 102 184 L 98 258 L 94 320 M 130 184 L 134 258 L 138 318', hideFromStep: 3 },
      { step: 0, kind: 'guide', d: circlePath(88, 100, 6.5), hideFromStep: 3 },
      { step: 0, kind: 'guide', d: circlePath(144, 98, 6.5), hideFromStep: 3 },
      { step: 0, kind: 'guide', d: circlePath(76, 148, 5), hideFromStep: 3 },
      { step: 0, kind: 'guide', d: circlePath(166, 138, 5), hideFromStep: 3 },
      { step: 0, kind: 'guide', d: circlePath(98, 258, 6), hideFromStep: 3 },
      { step: 0, kind: 'guide', d: circlePath(134, 258, 6), hideFromStep: 3 },
      // Top-right 3/4 closeup head & bust guide (cx = 304, cy = 88)
      { step: 0, kind: 'guide', d: ellipsePath(304, 86, 34, 38), hideFromStep: 3 },
      { step: 0, kind: 'guide', d: 'M 294 48 Q 284 86 296 124 M 272 88 Q 294 92 334 86', hideFromStep: 3 },
      { step: 0, kind: 'guide', d: 'M 294 124 L 292 146 L 258 156 M 314 124 L 316 146 L 350 156', hideFromStep: 3 },
      // Bottom-right hand construction guide (cx = 304, cy = 282)
      { step: 0, kind: 'guide', d: 'M 284 268 L 326 266 L 322 308 L 288 308 Z', hideFromStep: 3 },
      { step: 0, kind: 'guide', d: 'M 288 268 L 274 224 M 300 266 L 298 214 M 312 266 L 318 220 M 324 268 L 336 238 M 286 294 L 264 268', hideFromStep: 3 },

      // Step 1: Left panel — Full-body anime OC (face, cardigan + bow, pleated skirt, legs, socks & loafers)
      {
        step: 1,
        kind: 'ink',
        d: 'M 96 56 C 96 36 105 30 116 30 C 127 30 136 36 136 56 C 136 68 131 74 116 82 C 101 74 96 68 96 56 Z',
        fill: 'url(#g-skin-soft)'
      },
      { step: 1, kind: 'ink', d: 'M 111 80 L 110 96 L 122 96 L 121 80 Z', fill: 'url(#g-skin-soft)' },
      // Full-body cute anime face
      { step: 1, kind: 'ink', d: 'M 102 58 Q 106 55 110 58 M 122 58 Q 126 55 130 58', strokeWidth: 1.8 },
      { step: 1, kind: 'ink', d: circlePath(106, 61, 2.8) + ' ' + circlePath(126, 61, 2.8), fill: '#334155', strokeWidth: 1 },
      { step: 1, kind: 'detail', d: 'M 113 71 Q 116 74 119 71', strokeWidth: 1.3 },
      // Left hanging arm & hand
      {
        step: 1,
        kind: 'ink',
        d: 'M 88 98 Q 78 124 72 148 Q 68 170 68 192 L 77 192 Q 80 172 82 150 Q 88 128 94 110',
        fill: '#f8fafc'
      },
      {
        step: 1,
        kind: 'ink',
        d: 'M 68 192 Q 64 204 68 214 Q 73 216 77 210 Q 79 202 77 192 Z',
        fill: 'url(#g-skin-soft)'
      },
      // Right arm on hip
      {
        step: 1,
        kind: 'ink',
        d: 'M 144 96 Q 160 116 172 138 Q 158 156 142 168 L 136 158 Q 148 148 158 138 Q 146 122 138 112',
        fill: '#f8fafc'
      },
      // Cardigan + collared blouse + bow
      {
        step: 1,
        kind: 'ink',
        d: 'M 94 96 L 138 96 L 136 154 L 96 154 Z',
        fill: '#f8fafc'
      },
      { step: 1, kind: 'ink', d: 'M 106 96 L 116 116 L 126 96 Z', fill: '#fcfaf5' },
      { step: 1, kind: 'ink', d: 'M 116 114 L 108 111 L 108 119 L 116 117 L 124 119 L 124 111 Z', fill: '#93c5fd', strokeWidth: 1.4 },
      // Right hand on waist
      {
        step: 1,
        kind: 'ink',
        d: 'M 136 158 Q 128 164 130 172 Q 138 176 144 170 Z',
        fill: 'url(#g-skin-soft)'
      },
      // Legs + knee socks + loafers
      {
        step: 1,
        kind: 'ink',
        d: 'M 92 204 Q 90 232 92 258 Q 88 278 90 318 L 100 318 Q 104 288 106 258 Q 112 232 114 206 Z',
        fill: 'url(#g-skin-soft)'
      },
      {
        step: 1,
        kind: 'ink',
        d: 'M 118 206 Q 120 232 126 258 Q 128 288 132 318 L 142 318 Q 144 278 140 258 Q 142 232 140 204 Z',
        fill: 'url(#g-skin-soft)'
      },
      // Pleated skirt
      {
        step: 1,
        kind: 'ink',
        d: 'M 96 152 L 136 152 Q 148 180 154 206 Q 144 212 134 206 Q 124 212 116 206 Q 108 212 98 206 Q 88 212 78 206 Q 84 180 96 152 Z',
        fill: '#334155'
      },
      // Knee socks + shoes
      { step: 1, kind: 'ink', d: 'M 90 272 Q 98 275 105 272 L 100 318 L 90 318 Z', fill: '#fcfaf5' },
      { step: 1, kind: 'ink', d: 'M 127 272 Q 134 275 142 272 L 142 318 L 132 318 Z', fill: '#fcfaf5' },
      { step: 1, kind: 'ink', d: 'M 90 318 Q 82 328 82 336 Q 94 338 104 334 Q 104 326 100 318 Z', fill: '#1e293b' },
      { step: 1, kind: 'ink', d: 'M 132 318 Q 128 326 128 334 Q 140 338 150 334 Q 148 326 142 318 Z', fill: '#1e293b' },

      // Step 2: Top-right 3/4 portrait bust (image_2 style!) + Bottom-right expressive hand study
      // 3/4 bust & black tank straps (nod to image_2.png!)
      {
        step: 2,
        kind: 'ink',
        d: 'M 254 184 Q 258 156 286 148 L 292 146 L 294 122 L 314 122 L 316 146 L 322 148 Q 350 156 354 184 Z',
        fill: 'url(#g-skin-soft)'
      },
      { step: 2, kind: 'ink', d: 'M 274 152 L 284 150 L 286 184 L 274 184 Z M 324 150 L 334 152 L 334 184 L 322 184 Z', fill: '#1e293b' },
      // 3/4 head silhouette
      {
        step: 2,
        kind: 'ink',
        d: 'M 272 86 C 272 56 286 48 306 48 C 326 48 338 60 338 88 C 336 104 324 118 302 126 C 282 120 272 104 272 86 Z',
        fill: 'url(#g-skin-soft)'
      },
      { step: 2, kind: 'ink', d: 'M 336 88 Q 344 90 341 102 Q 337 106 332 103' },
      // Detailed expressive 3/4 anime eyes, eyebrows, nose & sweet smile
      { step: 2, kind: 'ink', d: 'M 276 86 Q 282 80 288 86 M 300 86 Q 308 80 318 86', strokeWidth: 2.5 },
      { step: 2, kind: 'ink', d: ellipsePath(282, 91, 4.5, 6), fill: 'url(#g-iris)', strokeWidth: 1.3 },
      { step: 2, kind: 'ink', d: ellipsePath(309, 91, 5.5, 6.5), fill: 'url(#g-iris)', strokeWidth: 1.3 },
      { step: 2, kind: 'detail', d: 'M 276 76 Q 282 73 288 76 M 302 76 Q 310 73 318 76', strokeWidth: 1.4 },
      { step: 2, kind: 'detail', d: 'M 290 100 L 289 102 M 288 110 Q 294 115 302 110', strokeWidth: 1.5 },
      // Bottom-right expressive open anime hand study (cx = 304, y = 212..334)
      {
        step: 2,
        kind: 'ink',
        d: 'M 290 334 L 288 308 Q 278 298 272 286 L 260 270 Q 256 263 263 261 Q 270 261 278 272 L 284 280 L 280 266 L 270 226 Q 270 218 276 218 Q 282 218 286 230 L 294 260 L 296 214 Q 298 208 304 208 Q 309 209 309 220 L 308 260 L 316 220 Q 318 214 324 216 Q 328 218 326 228 L 318 264 L 334 238 Q 338 232 343 236 Q 346 240 340 250 L 326 280 Q 326 298 318 308 L 318 334 Z',
        fill: 'url(#g-skin-soft)',
        strokeWidth: 2.1
      },
      // Delicate anime hand palm lines & knuckles
      {
        step: 2,
        kind: 'detail',
        d: 'M 284 280 Q 296 286 298 302 M 290 272 Q 306 268 320 274 M 294 284 Q 308 282 318 290',
        strokeWidth: 1.3,
        opacity: 0.7
      },

      // Step 3: Signature layered anime hairstyle on BOTH full-body & 3/4 closeup + pastel shadows!
      // Full-body hair (left OC)
      {
        step: 3,
        kind: 'ink',
        d: 'M 96 42 Q 78 56 78 90 Q 70 124 76 154 Q 68 172 74 186 Q 86 178 88 156 Q 94 126 92 92 Z',
        fill: 'url(#g-anime-hair)'
      },
      {
        step: 3,
        kind: 'ink',
        d: 'M 136 42 Q 154 56 154 90 Q 162 124 156 154 Q 164 172 158 186 Q 146 178 144 156 Q 138 126 140 92 Z',
        fill: 'url(#g-anime-hair)'
      },
      {
        step: 3,
        kind: 'ink',
        d: 'M 92 62 Q 88 34 116 24 Q 144 30 140 62 Q 136 74 134 80 Q 134 62 130 50 Q 124 58 120 62 Q 118 50 114 46 Q 108 58 104 62 Q 100 50 98 54 Q 96 66 96 78 Z',
        fill: 'url(#g-anime-hair)'
      },
      // 3/4 closeup hair (matching OC signature hairstyle!)
      {
        step: 3,
        kind: 'ink',
        d: 'M 272 64 Q 254 88 256 132 Q 250 162 258 184 L 274 184 Q 272 152 276 120 Z',
        fill: 'url(#g-anime-hair)'
      },
      {
        step: 3,
        kind: 'ink',
        d: 'M 336 62 Q 358 84 358 130 Q 364 162 356 184 L 336 184 Q 340 150 336 116 Z',
        fill: 'url(#g-anime-hair)'
      },
      {
        step: 3,
        kind: 'ink',
        d: 'M 268 88 Q 262 48 304 38 Q 348 42 346 90 Q 342 114 334 128 Q 336 96 330 74 Q 320 88 310 92 Q 306 74 298 66 Q 290 82 280 88 Q 276 74 274 68 Q 270 84 272 104 Z',
        fill: 'url(#g-anime-hair)'
      },
      // Cool hair shadows on both views + neck/skirt/hand shading
      {
        step: 3,
        kind: 'shade',
        d: 'M 294 122 Q 304 132 314 122 L 315 138 Q 304 142 293 136 Z',
        fill: '#94a3b8',
        opacity: 0.55,
        soft: true
      },
      {
        step: 3,
        kind: 'shade',
        d: 'M 274 74 Q 302 84 332 76 Q 320 94 310 92 Q 296 86 280 90 Z',
        fill: 'url(#g-anime-hair-shadow)',
        opacity: 0.52,
        soft: true
      },
      {
        step: 3,
        kind: 'shade',
        d: 'M 336 116 Q 344 148 340 184 L 352 184 Q 354 148 346 112 Z M 262 120 L 274 120 L 272 184 L 260 184 Z',
        fill: 'url(#g-anime-hair-shadow)',
        opacity: 0.52,
        soft: true
      },
      {
        step: 3,
        kind: 'shade',
        d: 'M 92 206 L 114 206 L 112 220 Q 102 216 92 220 Z M 118 206 L 140 206 L 140 220 Q 130 216 120 220 Z',
        fill: 'url(#g-tb-soft)',
        opacity: 0.52,
        soft: true
      },
      {
        step: 3,
        kind: 'shade',
        d: 'M 290 278 Q 306 276 322 284 Q 322 302 316 308 L 290 308 Q 294 294 290 278 Z',
        fill: 'url(#g-mannequin-tone)',
        opacity: 0.34,
        soft: true
      },
      { step: 3, kind: 'detail', d: 'M 102 154 L 96 206 M 112 154 L 112 208 M 122 154 L 124 208 M 130 154 L 136 206', strokeWidth: 1.2, stroke: '#94a3b8', opacity: 0.72 },
      { step: 3, kind: 'shade', d: ellipsePath(116, 338, 44, 5.5), fill: '#334155', opacity: 0.34, soft: true },

      // Step 4: Glossy hair halos, eye sparkles, mini palette swatches & celebratory stars!
      {
        step: 4,
        kind: 'detail',
        d: 'M 284 54 Q 272 86 266 146 M 332 58 Q 344 90 348 152',
        strokeWidth: 1.2,
        stroke: '#334155',
        opacity: 0.6
      },
      { step: 4, kind: 'highlight', d: 'M 102 38 Q 116 30 130 38 M 280 58 Q 304 46 332 58', strokeWidth: 3.4, opacity: 0.9, soft: true },
      { step: 4, kind: 'highlight', d: circlePath(280.5, 89, 1.8) + ' ' + circlePath(307, 89, 2), fill: '#ffffff' },
      { step: 4, kind: 'highlight', d: circlePath(105, 60, 1.1) + ' ' + circlePath(125, 60, 1.1), fill: '#ffffff' },
      // Mini color palette swatches at bottom-right corner (pro character sheet touch!)
      { step: 4, kind: 'ink', d: circlePath(362, 316, 6), fill: 'url(#g-anime-hair)', strokeWidth: 1.3 },
      { step: 4, kind: 'ink', d: circlePath(362, 332, 6), fill: 'url(#g-skin-soft)', strokeWidth: 1.3 },
      { step: 4, kind: 'ink', d: circlePath(378, 332, 6), fill: '#334155', strokeWidth: 1.3 },
      // Little studio finish stars
      {
        step: 4,
        kind: 'detail',
        d: 'M 180 42 L 184 34 L 188 42 L 196 46 L 188 50 L 184 58 L 180 50 L 172 46 Z M 368 48 L 371 42 L 374 48 L 380 51 L 374 54 L 371 60 L 368 54 L 362 51 Z',
        strokeWidth: 1.3,
        stroke: '#60a5fa',
        fill: '#e0f2fe'
      }
    ]
  }
];
