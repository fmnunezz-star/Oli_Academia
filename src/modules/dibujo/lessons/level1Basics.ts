import type { DrawingLesson } from '../types';
import { circlePath, ellipsePath } from './svgHelpers';

export const LEVEL_1_LESSONS: DrawingLesson[] = [
  {
    id: 'n1-cabeza-frontal',
    levelId: 'nivel-1',
    order: 1,
    title: 'Cabeza Anime Frontal',
    subtitle: 'Cráneo grande y redondo, cruz +, mentón suave, orejas pequeñas y cuello estilizado',
    emoji: '🫧',
    category: 'cabezas',
    difficulty: 'Base',
    durationMinutes: 10,
    materials: ['Lápiz HB y 2B', 'Goma blanca o moldeable', 'Hoja de dibujo'],
    viewBox: '0 0 360 360',
    steps: [
      {
        title: 'Esfera craneal grande y cruz central (+)',
        instruction:
          'Con lápiz HB bien suavecito trazá un círculo grande y parejo para el cráneo. Después marcá la cruz + en el centro-abajo: una línea vertical de simetría que baja hasta el mentón y una horizontal para la altura de los ojos.',
        tip: 'En el estilo anime el cráneo es amplio y redondeado: no lo achiques demasiado, así después entra bien el cabello.',
        action: 'suave'
      },
      {
        title: 'Mandíbula en ángulo y mentón suave',
        instruction:
          'Desde los costados de la esfera bajá dos líneas apenas curvas hacia adentro, quebrá suavemente a la altura de la mandíbula y unilas en un mentón delicado y apenas redondeado sobre el eje vertical.',
        tip: 'Fijate que el mentón no sea un pico duro: un giro suave hace que el rostro se vea armónico y moderno.',
        action: 'normal'
      },
      {
        title: 'Orejas pequeñas, cuello fino y clavículas',
        instruction:
          'Dibujá dos orejitas redondeadas entre la línea de los ojos y la nariz. Debajo del mentón trazá un cuello estilizado (más angosto que la mandíbula) que se abre en hombros apenas más anchos que la cabeza y marcá las clavículas.',
        tip: 'Mirando el maniquí anime, los hombros suaves son apenas un poquito más anchos que el cráneo.',
        action: 'normal'
      },
      {
        title: 'Contorno limpio y sombras suaves de volumen',
        instruction:
          'Repasá con 2B el contorno definitivo de la cabeza, las orejas y el cuello. Sumá una sombra suave bajo el mentón sobre el cuello, una penumbra sutil en el costado derecho y la cruz + prolija de referencia.',
        tip: 'La sombra triangular debajo del mentón separa al instante la cabeza del cuello y da sensación 3D.',
        action: 'firme'
      },
      {
        title: 'Toques de luz con goma y acabado de cuaderno',
        instruction:
          'Levantá con la goma un brillo suave en la parte superior izquierda del cráneo y un reflejo sutil en la mejilla y clavícula. Dejá el trazo exterior firme y las líneas internas bien delicadas.',
        tip: '¡Genial, Oli! Esta cabeza base es el punto de partida de casi todos tus personajes anime.',
        action: 'goma'
      }
    ],
    annotations: [
      {
        step: 0,
        hideFromStep: 4,
        targetX: 224,
        targetY: 84,
        labelX: 256,
        labelY: 64,
        text: 'Cráneo grande',
        align: 'start'
      },
      {
        step: 0,
        hideFromStep: 4,
        targetX: 180,
        targetY: 158,
        labelX: 98,
        labelY: 138,
        text: 'Cruz + al centro',
        align: 'end'
      },
      {
        step: 1,
        hideFromStep: 4,
        targetX: 180,
        targetY: 230,
        labelX: 102,
        labelY: 242,
        text: 'Mentón suave',
        align: 'end'
      },
      {
        step: 2,
        targetX: 252,
        targetY: 174,
        labelX: 260,
        labelY: 146,
        text: 'Oreja ojo-nariz',
        align: 'start'
      }
    ],
    strokes: [
      // Step 0: Big anime cranial sphere + symmetry cross + proportion ticks
      { step: 0, kind: 'guide', d: circlePath(180, 128, 66), hideFromStep: 3 },
      { step: 0, kind: 'guide', d: 'M 180 54 L 180 242', hideFromStep: 3 },
      { step: 0, kind: 'guide', d: 'M 110 158 L 250 158', hideFromStep: 3 },
      { step: 0, kind: 'guide', d: 'M 164 186 L 196 186 M 168 206 L 192 206', hideFromStep: 3 },
      // Initial top dome silhouette
      {
        step: 0,
        kind: 'ink',
        d: 'M 116 146 C 110 100 135 62 180 62 C 225 62 250 100 244 146',
        strokeWidth: 2.1
      },

      // Step 1: Angled anime jawline meeting a soft pointed chin
      {
        step: 1,
        kind: 'guide',
        d: 'M 126 198 L 234 198',
        hideFromStep: 3
      },
      {
        step: 1,
        kind: 'ink',
        d: 'M 116 146 C 116 170 120 186 126 198 Q 148 219 180 230 Q 212 219 234 198 C 240 186 244 170 244 146',
        strokeWidth: 2.2
      },

      // Step 2: Small rounded ears, slender neck, collarbones & subtle shoulder slope
      {
        step: 2,
        kind: 'guide',
        d: 'M 102 158 L 116 158 M 102 192 L 122 192 M 244 158 L 258 158 M 238 192 L 258 192',
        hideFromStep: 4
      },
      {
        step: 2,
        kind: 'ink',
        d: 'M 117 159 C 102 156 99 173 106 186 C 110 194 118 195 123 190 M 243 159 C 258 156 261 173 254 186 C 250 194 242 195 237 190',
        strokeWidth: 2.0
      },
      {
        step: 2,
        kind: 'detail',
        d: 'M 114 167 Q 108 175 113 184 M 246 167 Q 252 175 247 184',
        strokeWidth: 1.25
      },
      {
        step: 2,
        kind: 'ink',
        d: 'M 161 222 C 161 242 159 258 156 270 C 138 276 112 284 94 294 C 86 299 84 312 85 326 M 199 222 C 199 242 201 258 204 270 C 222 276 248 284 266 294 C 274 299 276 312 275 326',
        strokeWidth: 2.1
      },
      {
        step: 2,
        kind: 'detail',
        d: 'M 172 284 Q 152 280 134 284 M 188 284 Q 208 280 226 284 M 166 248 Q 174 268 178 280 M 194 248 Q 186 268 182 280',
        strokeWidth: 1.2,
        opacity: 0.72
      },

      // Step 3: Soft mannequin shading, chin cast shadow, clean anime crosshair detail
      {
        step: 3,
        kind: 'shade',
        d: 'M 116 146 C 110 100 135 62 180 62 C 225 62 250 100 244 146 C 244 170 240 186 234 198 Q 212 219 180 230 Q 148 219 126 198 C 120 186 116 170 116 146 Z',
        fill: 'url(#g-skin-soft)',
        opacity: 0.42
      },
      {
        step: 3,
        kind: 'shade',
        d: 'M 161 222 Q 180 234 199 222 L 204 270 C 222 276 248 284 266 294 L 275 326 L 85 326 L 94 294 C 112 284 138 276 156 270 Z',
        fill: 'url(#g-skin-soft)',
        opacity: 0.36
      },
      {
        step: 3,
        kind: 'shade',
        d: 'M 196 66 C 230 74 248 106 243 146 C 242 170 239 186 233 197 Q 212 218 180 229 Q 206 210 218 184 C 228 156 226 100 196 66 Z',
        fill: 'url(#g-lr-soft)',
        opacity: 0.34,
        soft: true
      },
      {
        step: 3,
        kind: 'shade',
        d: 'M 161 223 Q 180 233 199 223 L 200 246 Q 180 258 160 246 Z',
        fill: 'url(#g-tb-soft)',
        opacity: 0.56,
        soft: true
      },
      {
        step: 3,
        kind: 'detail',
        d: 'M 180 124 L 180 194 M 146 158 L 214 158',
        strokeWidth: 1.35,
        opacity: 0.62
      },
      {
        step: 3,
        kind: 'ink',
        d: 'M 116 146 C 110 100 135 62 180 62 C 225 62 250 100 244 146 C 244 170 240 186 234 198 Q 212 219 180 230 Q 148 219 126 198 C 120 186 116 170 116 146',
        strokeWidth: 2.3
      },

      // Step 4: Crisp highlights on cranium, cheek & collarbone
      {
        step: 4,
        kind: 'highlight',
        d: 'M 134 94 Q 152 74 178 72',
        strokeWidth: 3.4,
        opacity: 0.85,
        soft: true
      },
      {
        step: 4,
        kind: 'highlight',
        d: ellipsePath(146, 184, 10, 6),
        fill: '#ffffff',
        opacity: 0.52,
        soft: true
      },
      {
        step: 4,
        kind: 'highlight',
        d: 'M 142 280 Q 156 277 168 281',
        strokeWidth: 2.2,
        opacity: 0.72
      }
    ]
  },
  {
    id: 'n1-cabeza-tres-cuartos',
    levelId: 'nivel-1',
    order: 2,
    title: 'Cabeza Anime en 3/4',
    subtitle: 'Esfera girada, eje central curvo, mejilla anime suave, ojo lejano en escorzo y oreja',
    emoji: '💫',
    category: 'cabezas',
    difficulty: 'Base',
    durationMinutes: 12,
    materials: ['Lápiz HB y 2B', 'Goma blanca o moldeable', 'Hoja de dibujo'],
    viewBox: '0 0 360 360',
    steps: [
      {
        title: 'Esfera craneal y plano lateral girado',
        instruction:
          'Trazá la esfera del cráneo y dibujá un óvalo a la derecha (plano lateral donde va la oreja). Después curvando sobre la superficie izquierda, marcá el eje central y la línea curva de los ojos.',
        tip: 'Como la cabeza gira hacia la izquierda, el eje central ya no es recto: abraza la curva de la esfera.',
        action: 'suave'
      },
      {
        title: 'Contorno de mejilla anime y mandíbula en 3/4',
        instruction:
          'Del lado lejano (izquierda) entrá un poquito en la sien, sacá una mejilla redondeada y bajá suave al mentón. Del lado cercano (derecha) trazá una mandíbula más larga y fluida que sube hacia la oreja.',
        tip: 'Fijate en esa curvita dulce de la mejilla izquierda: ¡es la marca clásica del estilo anime en 3/4!',
        action: 'normal'
      },
      {
        title: 'Oreja, cuello en ángulo y encaje de ojos en escorzo',
        instruction:
          'Ubicá la oreja en la parte inferior del óvalo lateral y sacá el cuello inclinado suavemente desde detrás del mentón y la nuca. Marcá la ubicación de los ojos: el lejano más angosto por perspectiva y el cercano más ancho.',
        tip: 'El ojo más alejado se acorta a lo ancho, pero mantiene la misma altura sobre la línea curva.',
        action: 'normal'
      },
      {
        title: 'Volumen, sombra lateral y repaso de contorno',
        instruction:
          'Sombreá suavemente el plano derecho del cráneo y la sombra proyectada bajo la mandíbula sobre el cuello. Repasá con 2B el perfil de la cara, la oreja y las marcas sutiles de nariz y boca.',
        tip: 'El cuello nunca sale totalmente recto en 3/4: la curva de la nuca le da elegancia al instante.',
        action: 'firme'
      },
      {
        title: 'Luces con goma en frente y pómulo',
        instruction:
          'Levantá un brillo suave en la frente izquierda, en la curva de la mejilla cercana y en el borde superior del cráneo para destacar el giro tridimensional.',
        tip: 'El ángulo 3/4 es el favorito del manga porque muestra profundidad y personalidad al mismo tiempo.',
        action: 'goma'
      }
    ],
    annotations: [
      {
        step: 0,
        hideFromStep: 3,
        targetX: 136,
        targetY: 118,
        labelX: 112,
        labelY: 84,
        text: 'Eje central curvo',
        align: 'end'
      },
      {
        step: 1,
        hideFromStep: 4,
        targetX: 118,
        targetY: 178,
        labelX: 94,
        labelY: 192,
        text: 'Mejilla anime',
        align: 'end'
      },
      {
        step: 2,
        targetX: 126,
        targetY: 156,
        labelX: 94,
        labelY: 146,
        text: 'Ojo lejano fino',
        align: 'end'
      },
      {
        step: 2,
        targetX: 235,
        targetY: 176,
        labelX: 262,
        labelY: 176,
        text: 'Oreja en plano',
        align: 'start'
      }
    ],
    strokes: [
      // Step 0: Cranial sphere + side plane oval + curved center & eye line
      { step: 0, kind: 'guide', d: circlePath(186, 128, 66), hideFromStep: 3 },
      { step: 0, kind: 'guide', d: ellipsePath(214, 134, 28, 44), hideFromStep: 3 },
      {
        step: 0,
        kind: 'guide',
        d: 'M 156 66 Q 126 120 132 182 Q 137 208 149 230',
        hideFromStep: 3
      },
      {
        step: 0,
        kind: 'guide',
        d: 'M 116 154 Q 152 165 216 156',
        hideFromStep: 3
      },
      {
        step: 0,
        kind: 'ink',
        d: 'M 126 118 C 134 80 162 62 190 62 C 232 62 254 96 251 138 C 249 162 243 178 234 192',
        strokeWidth: 2.1
      },

      // Step 1: Classic 3/4 anime far-cheek contour & near jawline
      {
        step: 1,
        kind: 'ink',
        d: 'M 126 118 C 122 134 120 144 121 154 C 115 168 115 184 123 198 C 130 211 139 223 149 230 Q 178 225 204 205 Q 214 196 218 182',
        strokeWidth: 2.2
      },

      // Step 2: Ear, tilted 3/4 neck, shoulders & foreshortened eye placement cues
      {
        step: 2,
        kind: 'ink',
        d: 'M 218 164 C 232 154 244 167 237 185 C 232 196 221 198 214 190',
        strokeWidth: 2.0
      },
      {
        step: 2,
        kind: 'detail',
        d: 'M 222 170 Q 231 174 226 186',
        strokeWidth: 1.25
      },
      {
        step: 2,
        kind: 'ink',
        d: 'M 159 227 C 161 246 162 262 162 276 C 142 282 118 289 102 299 C 94 305 92 316 93 326 M 224 196 C 219 222 220 250 226 272 C 244 278 264 286 278 298 C 284 304 286 315 285 326',
        strokeWidth: 2.1
      },
      {
        step: 2,
        kind: 'detail',
        d: 'M 176 286 Q 158 282 142 288 M 196 286 Q 218 282 238 286',
        strokeWidth: 1.2,
        opacity: 0.72
      },
      // Foreshortened far eye vs full near eye placement arcs + tiny anime nose & smile
      {
        step: 2,
        kind: 'detail',
        d: 'M 121 153 Q 128 147 135 154 M 153 156 Q 170 146 188 157 M 122 165 Q 128 167 134 165 M 157 169 Q 170 172 184 168',
        strokeWidth: 1.65
      },
      {
        step: 2,
        kind: 'detail',
        d: 'M 121 142 Q 128 138 135 142 M 154 142 Q 171 135 190 143 M 136 178 Q 133 182 137 185 M 137 202 Q 147 206 158 201',
        strokeWidth: 1.35,
        opacity: 0.85
      },

      // Step 3: Shading planes + crisp final ink
      {
        step: 3,
        kind: 'shade',
        d: 'M 126 118 C 134 80 162 62 190 62 C 232 62 254 96 251 138 C 249 162 243 178 234 192 L 218 182 Q 214 196 204 205 Q 178 225 149 230 C 139 223 130 211 123 198 C 115 184 115 168 121 154 C 120 144 122 134 126 118 Z',
        fill: 'url(#g-skin-soft)',
        opacity: 0.42
      },
      {
        step: 3,
        kind: 'shade',
        d: 'M 159 227 Q 186 220 224 196 C 219 222 220 250 226 272 C 244 278 264 286 278 298 L 285 326 L 93 326 L 102 299 C 118 289 142 282 162 276 Z',
        fill: 'url(#g-skin-soft)',
        opacity: 0.35
      },
      {
        step: 3,
        kind: 'shade',
        d: 'M 206 66 C 238 76 254 106 250 140 C 248 164 242 180 232 194 L 216 184 Q 214 198 202 206 Q 204 156 196 106 Q 200 80 206 66 Z',
        fill: 'url(#g-lr-soft)',
        opacity: 0.42,
        soft: true
      },
      {
        step: 3,
        kind: 'shade',
        d: 'M 159 227 Q 186 220 212 204 L 216 232 Q 188 252 161 250 Z',
        fill: 'url(#g-tb-soft)',
        opacity: 0.56,
        soft: true
      },
      {
        step: 3,
        kind: 'ink',
        d: 'M 126 118 C 122 134 120 144 121 154 C 115 168 115 184 123 198 C 130 211 139 223 149 230 Q 178 225 204 205 Q 214 196 218 182',
        strokeWidth: 2.35
      },

      // Step 4: Highlights on forehead, cheek & cranium dome
      {
        step: 4,
        kind: 'highlight',
        d: 'M 142 92 Q 160 74 184 72',
        strokeWidth: 3.4,
        opacity: 0.84,
        soft: true
      },
      {
        step: 4,
        kind: 'highlight',
        d: ellipsePath(146, 184, 11, 7),
        fill: '#ffffff',
        opacity: 0.54,
        soft: true
      }
    ]
  },
  {
    id: 'n1-cabeza-perfil',
    levelId: 'nivel-1',
    order: 3,
    title: 'Cabeza Anime de Perfil y Cuello',
    subtitle: 'Esfera craneal + cuña facial, nariz y labios delicados, oreja centrada y cuello natural',
    emoji: '🌙',
    category: 'cabezas',
    difficulty: 'Base',
    durationMinutes: 12,
    materials: ['Lápiz HB y 2B', 'Goma blanca o moldeable', 'Hoja de dibujo'],
    viewBox: '0 0 360 360',
    steps: [
      {
        title: 'Esfera del cráneo y cuña facial al frente',
        instruction:
          'Dibujá la esfera craneal y bajá una línea vertical tangente por su borde izquierdo. Agregá la línea de ojos y una diagonal suave desde la base del mentón hasta el centro inferior del círculo para formar la cuña de la cara.',
        tip: 'De perfil la cabeza es un poquito más profunda hacia atrás: respetá bien la redondez de la nuca.',
        action: 'suave'
      },
      {
        title: 'Silueta anime: frente, nariz chiquita, labios y mentón',
        instruction:
          'Bajá la frente con curva suave, entrá apenas a la altura del ojo y sacá una naricita pequeña y delicada. Debajo dibujá el labio superior un pelín más salido que el inferior y cerrá en un mentón prolijo.',
        tip: 'En anime la nariz de perfil es chiquita y elegante; los labios se insinúan con curvas cortas y limpias.',
        action: 'normal'
      },
      {
        title: 'Oreja en el centro, ojo de perfil y cuello inclinado',
        instruction:
          'Colocá la oreja justo detrás de la línea media de la esfera (entre ojo y nariz) y un ojo triangular curvo apenas metido detrás del puente nasal. Sacá el cuello con inclinación natural hacia adelante desde la nuca y la garganta.',
        tip: '¡Fijate en la nuca! El cuello anime nunca cae como un tubo recto: se inclina suave hacia el frente.',
        action: 'normal'
      },
      {
        title: 'Sombra bajo la mandíbula y volumen craneal',
        instruction:
          'Sombreá la parte posterior del cráneo y proyectá la sombra de la mandíbula sobre la garganta con lápiz 2B. Repasá la silueta del perfil para que quede nítida y expresiva.',
        tip: 'Una línea apenas más firme en la pestaña y debajo del mentón hace que el perfil cobre vida.',
        action: 'firme'
      },
      {
        title: 'Brillo sutil en frente, nariz y coronilla',
        instruction:
          'Usá la goma para levantar un toque de luz en la curva de la frente, la puntita de la nariz y la parte superior de la cabeza.',
        tip: 'Practicar perfiles te va a ayudar muchísimo cuando dibujes cuerpos enteros caminando o mirando de lado.',
        action: 'goma'
      }
    ],
    annotations: [
      {
        step: 0,
        hideFromStep: 3,
        targetX: 128,
        targetY: 112,
        labelX: 98,
        labelY: 90,
        text: 'Cuña facial',
        align: 'end'
      },
      {
        step: 1,
        hideFromStep: 4,
        targetX: 112,
        targetY: 174,
        labelX: 92,
        labelY: 174,
        text: 'Nariz delicada',
        align: 'end'
      },
      {
        step: 2,
        targetX: 204,
        targetY: 174,
        labelX: 266,
        labelY: 162,
        text: 'Oreja al centro',
        align: 'start'
      },
      {
        step: 2,
        targetX: 224,
        targetY: 236,
        labelX: 250,
        labelY: 244,
        text: 'Cuello inclinado',
        align: 'start'
      }
    ],
    strokes: [
      // Step 0: Cranial sphere + front vertical tangent + jaw diagonal wedge + horizontal guides
      { step: 0, kind: 'guide', d: circlePath(194, 126, 66), hideFromStep: 3 },
      { step: 0, kind: 'guide', d: 'M 194 56 L 194 204 M 128 88 L 128 232', hideFromStep: 3 },
      { step: 0, kind: 'guide', d: 'M 112 156 L 236 156 M 112 186 L 220 186 M 134 228 L 194 192', hideFromStep: 3 },
      // Cranial dome & back silhouette
      {
        step: 0,
        kind: 'ink',
        d: 'M 134 100 C 146 70 170 60 196 60 C 236 60 261 92 260 130 C 259 162 246 184 231 196',
        strokeWidth: 2.1
      },

      // Step 1: Delicate anime profile silhouette (forehead -> nose -> lips -> chin -> jaw)
      {
        step: 1,
        kind: 'ink',
        d: 'M 134 100 C 128 118 126 134 127 148 C 124 156 122 162 113 174 C 111 177 114 181 125 184 C 126 188 122 192 121 195 C 123 197 128 198 131 198 C 126 200 123 203 124 206 C 126 209 128 211 127 215 C 127 222 131 227 139 228 C 154 228 168 224 178 217 Q 188 208 192 194',
        strokeWidth: 2.2
      },

      // Step 2: Profile ear, recessed anime eye, brow & natural slanted neck
      {
        step: 2,
        kind: 'ink',
        d: 'M 194 160 C 209 152 220 165 214 184 C 210 196 198 198 192 190',
        strokeWidth: 2.0
      },
      {
        step: 2,
        kind: 'detail',
        d: 'M 198 168 Q 208 172 203 185',
        strokeWidth: 1.25
      },
      // Recessed profile eye & brow
      {
        step: 2,
        kind: 'ink',
        d: 'M 134 154 Q 144 150 154 156 M 136 168 Q 146 169 153 166',
        strokeWidth: 2.0
      },
      {
        step: 2,
        kind: 'detail',
        d: 'M 137 154 C 134 159 135 165 139 167 M 131 143 Q 142 139 154 143',
        strokeWidth: 1.5
      },
      // Slanted natural neck & shoulder curve
      {
        step: 2,
        kind: 'ink',
        d: 'M 154 226 C 160 242 164 260 164 282 C 150 292 138 306 132 326 M 231 196 C 221 220 222 250 234 274 C 246 286 258 302 264 326',
        strokeWidth: 2.1
      },
      {
        step: 2,
        kind: 'detail',
        d: 'M 204 200 Q 194 242 174 278 M 164 282 Q 178 292 196 292',
        strokeWidth: 1.2,
        opacity: 0.65
      },

      // Step 3: Warm base tone, occiput & jaw-cast shading, crisp silhouette
      {
        step: 3,
        kind: 'shade',
        d: 'M 134 100 C 146 70 170 60 196 60 C 236 60 261 92 260 130 C 259 162 246 184 231 196 L 192 194 Q 188 208 178 217 C 168 224 154 228 139 228 C 131 227 127 222 127 215 C 128 211 126 209 124 206 C 123 203 126 200 131 198 C 128 198 123 197 121 195 C 122 192 126 188 125 184 C 114 181 111 177 113 174 C 122 162 124 156 127 148 C 126 134 128 118 134 100 Z',
        fill: 'url(#g-skin-soft)',
        opacity: 0.42
      },
      {
        step: 3,
        kind: 'shade',
        d: 'M 154 226 Q 190 218 231 196 C 221 220 222 250 234 274 C 246 286 258 302 264 326 L 132 326 C 138 306 150 292 164 282 C 164 260 160 242 154 226 Z',
        fill: 'url(#g-skin-soft)',
        opacity: 0.35
      },
      {
        step: 3,
        kind: 'shade',
        d: 'M 212 64 C 244 74 261 102 259 134 C 257 162 245 184 230 196 L 214 190 C 222 164 224 112 212 64 Z',
        fill: 'url(#g-lr-soft)',
        opacity: 0.38,
        soft: true
      },
      {
        step: 3,
        kind: 'shade',
        d: 'M 154 226 Q 178 220 192 200 L 198 228 Q 180 248 161 246 Z',
        fill: 'url(#g-tb-soft)',
        opacity: 0.56,
        soft: true
      },
      {
        step: 3,
        kind: 'ink',
        d: 'M 134 100 C 128 118 126 134 127 148 C 124 156 122 162 113 174 C 111 177 114 181 125 184 C 126 188 122 192 121 195 C 123 197 128 198 131 198 C 126 200 123 203 124 206 C 126 209 128 211 127 215 C 127 222 131 227 139 228 C 154 228 168 224 178 217 Q 188 208 192 194',
        strokeWidth: 2.35
      },

      // Step 4: Highlights on forehead, nose tip & crown
      {
        step: 4,
        kind: 'highlight',
        d: 'M 148 86 Q 168 70 192 68',
        strokeWidth: 3.2,
        opacity: 0.84,
        soft: true
      },
      {
        step: 4,
        kind: 'highlight',
        d: circlePath(117, 174, 2.6),
        fill: '#ffffff',
        opacity: 0.85
      }
    ]
  },
  {
    id: 'n1-cabeza-inclinada',
    levelId: 'nivel-1',
    order: 4,
    title: 'Cabeza Mirando Arriba y Abajo',
    subtitle: 'Curvatura de la línea de ojos, plano bajo el mentón, coronilla amplia y unión del cuello',
    emoji: '⬆️',
    category: 'cabezas',
    difficulty: 'Intermedio',
    durationMinutes: 14,
    materials: ['Lápiz HB y 2B', 'Goma blanca o moldeable', 'Hoja de dibujo'],
    viewBox: '0 0 360 360',
    steps: [
      {
        title: 'Dos esferas y el arco de ojos (arriba vs. abajo)',
        instruction:
          'Dibujá dos esferas parejas lado a lado. En la izquierda trazá la línea de ojos curvada hacia ARRIBA; en la derecha, curvada hacia ABAJO. Fijate cómo ese solo arco ya cambia hacia dónde mira la cabeza.',
        tip: 'Pensá la cabeza como una pelota con una banda elástica alrededor: si inclinás la pelota, la banda se curva.',
        action: 'suave'
      },
      {
        title: 'Mandíbula elevada y mentón agachado',
        instruction:
          'En la cabeza izquierda levantá la mandíbula y dibujá el plano triangular que se ve debajo del mentón. En la derecha alargá un poco la coronilla arriba y escondé el mentón bien cerca del pecho.',
        tip: 'Cuando alguien mira hacia arriba se ve la parte de abajo de la mandíbula y el cuello luce más largo.',
        action: 'normal'
      },
      {
        title: 'Regla de las orejas y unión del cuello',
        instruction:
          '¡Truco clave! Al mirar arriba (izquierda) las orejas BAJAN respecto a los ojos; al mirar abajo (derecha) las orejas SUBEN. Conectá el cuello cilíndrico a la izquierda y dejalo casi oculto tras el mentón a la derecha.',
        tip: 'Recordá la regla inversa: cara sube → orejas bajan; cara baja → orejas suben.',
        action: 'normal'
      },
      {
        title: 'Sombreado de planos y rasgos de guía',
        instruction:
          'Oscurecé suavemente el plano debajo del mentón en la cabeza izquierda (recibe menos luz) y la zona inferior de las mejillas en la derecha. Sumá las cruces curvas y referencias suaves de ojos.',
        tip: 'Sombrear el plano inferior de la mandíbula hace que la cabeza mirando arriba se lea al instante.',
        action: 'firme'
      },
      {
        title: 'Brillos en la frente y la coronilla',
        instruction:
          'Levantá con la goma la luz principal sobre el borde superior de la frente a la izquierda y un brillo amplio en toda la coronilla de la cabeza que mira hacia abajo.',
        tip: '¡Dominás los 4 ángulos básicos! Ya podés inclinar la cabeza de tus personajes en cualquier pose.',
        action: 'goma'
      }
    ],
    annotations: [
      {
        step: 0,
        hideFromStep: 4,
        targetX: 102,
        targetY: 140,
        labelX: 102,
        labelY: 54,
        text: 'Arriba: arco sube',
        align: 'middle'
      },
      {
        step: 0,
        hideFromStep: 4,
        targetX: 258,
        targetY: 186,
        labelX: 258,
        labelY: 54,
        text: 'Abajo: arco baja',
        align: 'middle'
      },
      {
        step: 2,
        targetX: 60,
        targetY: 180,
        labelX: 98,
        labelY: 326,
        text: 'Orejas bajan y cuello largo',
        align: 'middle'
      },
      {
        step: 2,
        targetX: 258,
        targetY: 232,
        labelX: 262,
        labelY: 326,
        text: 'Mentón tapa el cuello',
        align: 'middle'
      }
    ],
    strokes: [
      // Step 0: Divider + two cranial spheres + upward/downward eye arcs
      { step: 0, kind: 'guide', d: 'M 180 76 L 180 296', hideFromStep: 4 },
      // Left head (looking UP)
      { step: 0, kind: 'guide', d: circlePath(102, 152, 46), hideFromStep: 3 },
      { step: 0, kind: 'guide', d: 'M 102 100 L 102 214', hideFromStep: 3 },
      { step: 0, kind: 'guide', d: 'M 56 150 Q 102 126 148 150', hideFromStep: 3 },
      // Right head (looking DOWN)
      { step: 0, kind: 'guide', d: circlePath(258, 152, 46), hideFromStep: 3 },
      { step: 0, kind: 'guide', d: 'M 258 102 L 258 242', hideFromStep: 3 },
      { step: 0, kind: 'guide', d: 'M 212 174 Q 258 198 304 174', hideFromStep: 3 },
      // Top cranium contours
      {
        step: 0,
        kind: 'ink',
        d: 'M 58 156 C 55 124 74 106 102 106 C 130 106 149 124 146 156',
        strokeWidth: 2.0
      },
      {
        step: 0,
        kind: 'ink',
        d: 'M 212 162 C 209 124 228 104 258 104 C 288 104 307 124 304 162',
        strokeWidth: 2.0
      },

      // Step 1: Jaw contours (left lifted + underside chin plane; right tucked down chin)
      {
        step: 1,
        kind: 'ink',
        d: 'M 58 156 C 59 174 63 186 72 194 Q 87 204 102 206 Q 117 204 132 194 C 141 186 145 174 146 156',
        strokeWidth: 2.15
      },
      // Underside plane of jaw visible when looking up
      {
        step: 1,
        kind: 'detail',
        d: 'M 72 194 Q 102 218 132 194',
        strokeWidth: 1.5
      },
      // Right head jawline tucked low
      {
        step: 1,
        kind: 'ink',
        d: 'M 212 162 C 213 188 218 206 227 216 Q 242 229 258 234 Q 274 229 289 216 C 298 206 303 188 304 162',
        strokeWidth: 2.15
      },

      // Step 2: Ears (low on left, high on right) & necks/shoulders
      // Left head: ears low (y = 166..192) & long visible neck cylinder
      {
        step: 2,
        kind: 'ink',
        d: 'M 59 166 C 48 166 47 180 54 190 C 57 194 63 194 66 190 M 145 166 C 156 166 157 180 150 190 C 147 194 141 194 138 190',
        strokeWidth: 1.9
      },
      {
        step: 2,
        kind: 'ink',
        d: 'M 87 207 C 87 228 85 246 82 260 C 68 266 52 273 42 284 M 117 207 C 117 228 119 246 122 260 C 136 266 152 273 162 284',
        strokeWidth: 2.0
      },
      {
        step: 2,
        kind: 'detail',
        d: 'M 94 268 Q 78 264 66 268 M 110 268 Q 126 264 138 268',
        strokeWidth: 1.15,
        opacity: 0.72
      },
      // Right head: ears high (y = 148..174) & short tucked neck
      {
        step: 2,
        kind: 'ink',
        d: 'M 213 150 C 202 146 200 160 206 171 C 209 175 213 175 215 171 M 303 150 C 314 146 316 160 310 171 C 307 175 303 175 301 171',
        strokeWidth: 1.9
      },
      {
        step: 2,
        kind: 'ink',
        d: 'M 238 224 L 236 248 C 222 255 206 264 198 278 M 278 224 L 280 248 C 294 255 310 264 318 278',
        strokeWidth: 2.0
      },
      // Subtle orientation cross & eye-arc hints
      {
        step: 2,
        kind: 'detail',
        d: 'M 74 143 Q 84 137 92 142 M 112 142 Q 120 137 130 143 M 99 162 L 105 162 M 94 178 Q 102 175 110 178',
        strokeWidth: 1.35,
        opacity: 0.76
      },
      {
        step: 2,
        kind: 'detail',
        d: 'M 230 183 Q 239 189 248 185 M 268 185 Q 277 189 286 183 M 255 204 L 261 204 M 250 216 Q 258 220 266 216',
        strokeWidth: 1.35,
        opacity: 0.76
      },

      // Step 3: Shading planes highlighting tilt
      {
        step: 3,
        kind: 'shade',
        d: 'M 58 156 C 55 124 74 106 102 106 C 130 106 149 124 146 156 C 145 174 141 186 132 194 Q 117 204 102 206 Q 87 204 72 194 C 63 186 59 174 58 156 Z',
        fill: 'url(#g-skin-soft)',
        opacity: 0.42
      },
      {
        step: 3,
        kind: 'shade',
        d: 'M 72 194 Q 102 206 132 194 Q 102 218 72 194 Z',
        fill: 'url(#g-tb-soft)',
        opacity: 0.65,
        soft: true
      },
      {
        step: 3,
        kind: 'shade',
        d: 'M 87 207 Q 102 216 117 207 L 119 238 Q 102 246 85 238 Z',
        fill: 'url(#g-lr-soft)',
        opacity: 0.42,
        soft: true
      },
      {
        step: 3,
        kind: 'shade',
        d: 'M 212 162 C 209 124 228 104 258 104 C 288 104 307 124 304 162 C 303 188 298 206 289 216 Q 274 229 258 234 Q 242 229 227 216 C 218 206 213 188 212 162 Z',
        fill: 'url(#g-skin-soft)',
        opacity: 0.42
      },
      {
        step: 3,
        kind: 'shade',
        d: 'M 216 186 Q 258 214 300 186 C 298 204 294 212 288 217 Q 274 229 258 234 Q 242 229 228 217 C 222 212 218 204 216 186 Z',
        fill: 'url(#g-mannequin-tone)',
        opacity: 0.45,
        soft: true
      },
      {
        step: 3,
        kind: 'shade',
        d: 'M 237 228 Q 258 240 279 228 L 280 250 Q 258 260 236 250 Z',
        fill: 'url(#g-tb-soft)',
        opacity: 0.62,
        soft: true
      },

      // Step 4: Highlights on forehead (left) and large crown (right)
      {
        step: 4,
        kind: 'highlight',
        d: 'M 76 122 Q 96 112 120 116',
        strokeWidth: 3.0,
        opacity: 0.82,
        soft: true
      },
      {
        step: 4,
        kind: 'highlight',
        d: ellipsePath(252, 134, 22, 13),
        fill: '#ffffff',
        opacity: 0.6,
        soft: true
      }
    ]
  }
];
