import type { DrawingLesson } from '../types';
import { circlePath, ellipsePath } from './svgHelpers';

export const LEVEL_3_LESSONS: DrawingLesson[] = [
  {
    id: 'n3-loomis-34',
    levelId: 'nivel-3',
    order: 9,
    title: 'Personaje Anime en 3/4 (Mirando de Costado)',
    subtitle: 'Eje central curvo sobre la esfera, ojos en perspectiva y flequillo con volumen',
    emoji: '💫',
    category: 'angulos',
    difficulty: 'Intermedio',
    durationMinutes: 14,
    materials: ['Lápices HB, 2B y 4B', 'Goma', 'Hoja de dibujo', 'Opcional: lápiz rosa para el rubor'],
    steps: [
      {
        title: 'Esfera, eje curvo y mejilla suave en 3/4',
        instruction:
          'Con HB muy suave trazá la esfera de la cabeza y el óvalo lateral de la sien. Después curvamos la línea central hacia la derecha (¡como una pelota que gira!) y dibujamos la mejilla lejana con una curva suave hasta el mentón y el cuello.',
        tip: 'El secreto del 3/4 es curvar el eje vertical sobre la esfera: así tu personaje parece realmente girado en 3D.',
        action: 'suave'
      },
      {
        title: 'Ojos anime en perspectiva y sonrisa dulce',
        instruction:
          'Siguiendo la línea curva de los ojos, dibujá el ojo izquierdo bien abierto y el ojo derecho (el más lejano) un poquito más angosto por la perspectiva. Agregá la naricita justo sobre el eje curvo y una sonrisa tierna.',
        tip: '¡Truco pro de anime! El ojo más lejano tiene la misma altura, pero mide cerca de dos tercios del ancho del ojo cercano.',
        action: 'normal'
      },
      {
        title: 'Cabello envolviendo la cabeza, flequillo y hebilla',
        instruction:
          'Dibujá el cabello flotando un poquito por arriba de la esfera (para darle volumen) y cayendo en mechones curvos que rodean las mejillas. Sumá un flequillo en capas, una hebilla de estrellita y el moño del cuello.',
        tip: 'Pensá los mechones como cintas suaves que abrazan la cabeza, nunca como palitos rectos pegados al cráneo.',
        action: 'firme'
      },
      {
        title: 'Sombras suaves, rubor y brillos mágicos',
        instruction:
          'Sombreá suave el pelo detrás del cuello, debajo del mentón y la sombrita del flequillo sobre la frente. Agregá rubor en las mejillas y dejá con goma dos brillitos blancos en cada ojo, el halo en el pelo y estrellitas alrededor.',
        tip: 'Un brillo grande arriba y un puntito chico abajo hacen que los ojos anime se vean súper vivos y expresivos.',
        action: 'goma'
      }
    ],
    strokes: [
      // Step 0: cranial sphere + temple plane + curved 3/4 axes + smooth anime jaw/ear/neck
      { step: 0, kind: 'guide', d: circlePath(194, 124, 60), hideFromStep: 3 },
      { step: 0, kind: 'guide', d: ellipsePath(158, 128, 24, 34), hideFromStep: 3 },
      { step: 0, kind: 'guide', d: 'M 158 94 L 158 162 M 134 128 L 182 128', hideFromStep: 3 },
      { step: 0, kind: 'guide', d: 'M 212 66 Q 246 116 240 164 Q 236 190 225 212', hideFromStep: 3 },
      { step: 0, kind: 'guide', d: 'M 136 142 Q 204 152 254 140', hideFromStep: 3 },
      { step: 0, kind: 'ink', d: 'M 246 108 Q 251 124 248 136 Q 258 156 249 178 Q 241 198 226 212 Q 202 214 176 196 Q 158 184 152 162' },
      { step: 0, kind: 'ink', d: 'M 152 142 Q 137 142 138 162 Q 140 176 154 172' },
      { step: 0, kind: 'detail', d: 'M 148 150 Q 143 156 147 164', strokeWidth: 1.2 },
      { step: 0, kind: 'ink', d: 'M 164 190 Q 168 214 164 236 M 208 210 Q 206 226 212 238' },
      { step: 0, kind: 'ink', d: 'M 164 234 Q 134 242 114 268 M 212 236 Q 240 244 260 268 M 162 235 L 194 268 L 214 236' },

      // Step 1: perspective-adjusted anime eyes (far eye narrower), brows, nose & sweet smile
      { step: 1, kind: 'ink', d: 'M 174 146 Q 189 131 209 144 M 174 146 Q 170 143 169 139', strokeWidth: 3.3 },
      { step: 1, kind: 'detail', d: 'M 178 134 Q 191 126 205 134 M 180 163 Q 193 166 205 162', strokeWidth: 1.3 },
      { step: 1, kind: 'ink', d: ellipsePath(193, 150, 10.5, 12.5), fill: 'url(#g-iris)', strokeWidth: 1.6 },
      { step: 1, kind: 'ink', d: ellipsePath(194, 151, 4.5, 5.8), fill: '#0f172a', strokeWidth: 0.6 },
      { step: 1, kind: 'ink', d: 'M 225 143 Q 237 132 249 144 M 249 144 Q 252 141 253 138', strokeWidth: 3.1 },
      { step: 1, kind: 'detail', d: 'M 227 133 Q 237 127 246 134 M 228 161 Q 238 164 246 160', strokeWidth: 1.3 },
      { step: 1, kind: 'ink', d: ellipsePath(238, 149, 7.2, 11.8), fill: 'url(#g-iris)', strokeWidth: 1.6 },
      { step: 1, kind: 'ink', d: ellipsePath(239, 150, 3.2, 5.2), fill: '#0f172a', strokeWidth: 0.6 },
      { step: 1, kind: 'ink', d: 'M 175 126 Q 192 118 209 124 M 227 124 Q 238 118 248 125', strokeWidth: 1.7 },
      { step: 1, kind: 'ink', d: 'M 226 160 L 231 169 Q 228 172 224 171', strokeWidth: 1.8 },
      { step: 1, kind: 'ink', d: 'M 206 186 Q 222 195 234 186', strokeWidth: 1.9 },
      { step: 1, kind: 'detail', d: 'M 218 196 Q 223 198 228 196', strokeWidth: 1.2 },

      // Step 2: layered anime hair wrapping around skull, side bangs, star hairclip & collar bow
      { step: 2, kind: 'ink', d: 'M 192 50 Q 144 52 120 90 Q 100 132 104 190 Q 108 226 124 252 Q 134 234 136 206' },
      { step: 2, kind: 'ink', d: 'M 192 50 Q 246 52 266 94 Q 278 134 270 186 Q 264 218 248 242 Q 244 218 248 194' },
      { step: 2, kind: 'ink', d: 'M 190 50 Q 184 32 204 28 Q 194 40 198 51' },
      { step: 2, kind: 'ink', d: 'M 196 66 Q 178 96 170 134 Q 186 116 198 92 M 204 70 Q 208 106 216 136 Q 222 110 220 82 M 224 72 Q 242 98 250 132 Q 256 106 244 78' },
      { step: 2, kind: 'ink', d: 'M 156 96 Q 144 138 150 184 Q 158 214 172 228 Q 164 198 164 166' },
      { step: 2, kind: 'detail', d: 'M 136 96 Q 120 136 120 186 M 256 102 Q 264 138 258 184', strokeWidth: 1.2, opacity: 0.7 },
      { step: 2, kind: 'ink', d: 'M 162 94 L 165 100 L 172 101 L 166 105 L 168 112 L 162 108 L 156 112 L 158 105 L 152 101 L 159 100 Z', fill: '#fde68a', strokeWidth: 1.5 },
      { step: 2, kind: 'ink', d: 'M 194 260 L 178 252 Q 174 260 179 268 Z M 194 260 L 210 252 Q 214 260 209 268 Z', strokeWidth: 1.7 },
      { step: 2, kind: 'ink', d: circlePath(194, 260, 4), fill: '#fffdf8', strokeWidth: 1.6 },

      // Step 3: hair sheen, cast shadows, soft cheek blush, sparkling eye highlights & stars
      { step: 3, kind: 'shade', d: 'M 122 178 Q 140 174 164 194 L 164 236 Q 138 242 124 250 Q 110 218 122 178 Z', fill: '#334155', opacity: 0.4, soft: true },
      { step: 3, kind: 'shade', d: 'M 248 186 Q 264 178 268 190 Q 262 222 248 242 L 232 238 Q 244 212 248 186 Z', fill: '#334155', opacity: 0.36, soft: true },
      { step: 3, kind: 'shade', d: 'M 130 94 Q 158 52 194 52 Q 238 52 260 92 Q 232 82 194 84 Q 156 84 130 94 Z', fill: 'url(#g-hair-sheen)', opacity: 0.42, soft: true },
      { step: 3, kind: 'shade', d: 'M 166 196 Q 190 216 209 212 L 208 228 Q 184 226 166 212 Z', fill: '#334155', opacity: 0.44, soft: true },
      { step: 3, kind: 'shade', d: 'M 172 120 Q 196 112 220 120 Q 238 118 248 124 Q 222 132 172 128 Z', fill: '#64748b', opacity: 0.2, soft: true },
      { step: 3, kind: 'shade', d: ellipsePath(178, 170, 10, 5) + ' ' + ellipsePath(244, 168, 7, 4.5), fill: '#f472b6', opacity: 0.28, soft: true },
      { step: 3, kind: 'detail', d: 'M 173 172 L 177 167 M 179 173 L 183 168 M 241 170 L 244 166 M 246 170 L 249 166', strokeWidth: 1.1, opacity: 0.55 },
      { step: 3, kind: 'highlight', d: circlePath(188, 145, 3.6) + ' ' + circlePath(199, 156, 1.8), fill: '#ffffff', opacity: 0.98 },
      { step: 3, kind: 'highlight', d: ellipsePath(235, 145, 2.5, 3.3) + ' ' + circlePath(242, 155, 1.5), fill: '#ffffff', opacity: 0.98 },
      { step: 3, kind: 'highlight', d: 'M 152 80 Q 176 68 196 72 M 212 72 Q 232 72 246 84', strokeWidth: 3, opacity: 0.88, soft: true },
      { step: 3, kind: 'ink', d: 'M 294 74 Q 296 84 306 86 Q 296 88 294 98 Q 292 88 282 86 Q 292 84 294 74 Z M 106 70 Q 107.5 76.5 114 78 Q 107.5 79.5 106 86 Q 104.5 79.5 98 78 Q 104.5 76.5 106 70 Z', fill: '#fde68a', strokeWidth: 1.3 },
      { step: 3, kind: 'detail', d: circlePath(312, 114, 2.2), fill: '#1e293b', strokeWidth: 0.6 }
    ]
  },
  {
    id: 'n3-perfil-clasico',
    levelId: 'nivel-3',
    order: 10,
    title: 'Perfil Anime Bajo la Luna',
    subtitle: 'Ritmo de frente, naricita inclinada, labios suaves, oreja y cabello al viento',
    emoji: '🌙',
    category: 'angulos',
    difficulty: 'Intermedio',
    durationMinutes: 13,
    materials: ['Lápices HB, 2B y 4B', 'Goma', 'Hoja de dibujo', 'Opcional: lápiz amarillo suave'],
    steps: [
      {
        title: 'Esfera del cráneo y línea guía del perfil',
        instruction:
          'Con HB muy suave trazá la esfera de la cabeza y una línea vertical rozando el borde derecho para alinear la frente y el mentón. Marcá las guías horizontales de ojos, nariz y mentón, y la vertical del centro para ubicar la oreja.',
        tip: 'Fijate que el cráneo se extiende bastante hacia atrás: la oreja siempre queda justo detrás de la mitad de la cabeza.',
        action: 'suave'
      },
      {
        title: 'Silueta clásica del perfil anime',
        instruction:
          'Recorré el ritmo clásico del perfil: frente redondita → pequeña entradita sobre el ojo → naricita delicada e inclinada → labio superior apenas más adelantado que el inferior → mentón suave y cuello levemente inclinado.',
        tip: 'Si apoyás un lápiz imaginario desde la punta de la nariz hasta el mentón, los labios quedan apenitas por detrás. ¡Ese truco nunca falla!',
        action: 'normal'
      },
      {
        title: 'Ojo de perfil, cabello con moño y luna creciente',
        instruction:
          'Dibujá el ojo de costado (como un pétalo con pestañas largas mirando hacia la derecha), la oreja y el cabello flotando con una cinta atrás. A la derecha dibujá una luna creciente y estrellitas acompañándola.',
        tip: 'De perfil el iris se ve como un ovalito finito y vertical, porque estamos mirando la curva del ojo desde el costado.',
        action: 'firme'
      },
      {
        title: 'Sombras nocturnas y brillo de luz de luna',
        instruction:
          'Sombreá suavemente debajo de la mandíbula y en el cabello suelto que cae atrás. Dale un brillo suave a la luna, rubor tierno en la mejilla y levantá con goma el reflejo del ojo y la luz de luna sobre el flequillo y el perfil.',
        tip: 'Como la luna ilumina desde la derecha, la sombra descansa del lado izquierdo del cuello y atrás del moño.',
        action: 'goma'
      }
    ],
    strokes: [
      // Step 0: cranial sphere + facial profile vertical + thirds + ear axis
      { step: 0, kind: 'guide', d: circlePath(154, 128, 58), hideFromStep: 3 },
      { step: 0, kind: 'guide', d: 'M 212 66 L 212 224 M 154 68 L 154 214', hideFromStep: 3 },
      { step: 0, kind: 'guide', d: 'M 118 134 L 232 134 M 118 166 L 232 166 M 154 212 L 228 212', hideFromStep: 3 },

      // Step 1: classic anime side-profile rhythm + tilted neck & collar
      {
        step: 1,
        kind: 'ink',
        d: 'M 200 82 Q 212 104 208 130 L 224 158 Q 225 164 212 166 L 217 175 Q 214 179 210 180 L 215 186 Q 213 192 209 194 Q 213 204 204 212 Q 186 212 166 198 L 152 174'
      },
      { step: 1, kind: 'ink', d: 'M 122 184 Q 128 214 118 262 M 176 206 Q 176 232 186 258' },
      { step: 1, kind: 'ink', d: 'M 118 258 Q 148 274 204 268 M 134 248 Q 164 266 192 252' },

      // Step 2: side-view eye, ear, flowing hair with ribbon & dreamy crescent moon + stars
      { step: 2, kind: 'ink', d: 'M 186 144 Q 198 134 206 142 M 204 140 Q 210 135 213 134 M 201 138 Q 206 132 209 130', strokeWidth: 3 },
      { step: 2, kind: 'detail', d: 'M 188 156 Q 198 158 205 154 M 203 180 Q 207 181 210 180', strokeWidth: 1.3 },
      { step: 2, kind: 'ink', d: ellipsePath(202, 148, 3.8, 8.6), fill: 'url(#g-iris)', strokeWidth: 1.4 },
      { step: 2, kind: 'ink', d: 'M 188 125 Q 200 121 209 125', strokeWidth: 1.7 },
      { step: 2, kind: 'ink', d: 'M 150 144 Q 136 146 137 166 Q 140 180 152 176' },
      { step: 2, kind: 'detail', d: 'M 146 154 Q 142 160 146 168', strokeWidth: 1.2 },
      { step: 2, kind: 'ink', d: 'M 202 80 Q 196 56 154 54 Q 102 54 84 102 Q 72 138 86 178' },
      { step: 2, kind: 'ink', d: 'M 202 80 Q 214 100 214 126 Q 205 114 200 96 M 192 78 Q 198 106 194 134 Q 186 116 184 94' },
      { step: 2, kind: 'ink', d: 'M 164 104 Q 154 146 160 192 Q 168 218 178 232 Q 168 202 168 168' },
      { step: 2, kind: 'ink', d: 'M 92 166 Q 74 150 68 164 Q 70 176 92 170 M 92 166 Q 76 182 86 192 Q 98 188 94 170 M 90 172 Q 66 198 46 218 M 94 174 Q 76 208 62 234', strokeWidth: 1.9 },
      { step: 2, kind: 'ink', d: circlePath(93, 168, 4.5), fill: '#fffdf8', strokeWidth: 1.7 },
      { step: 2, kind: 'ink', d: 'M 96 164 Q 68 186 58 222 Q 52 248 70 264 Q 84 242 96 226 Q 108 210 112 184' },
      { step: 2, kind: 'detail', d: 'M 102 176 Q 82 204 78 242 M 136 86 Q 112 110 100 150', strokeWidth: 1.2, opacity: 0.7 },
      { step: 2, kind: 'ink', d: 'M 296 58 C 354 60 364 132 324 150 C 340 124 330 78 296 58 Z', strokeWidth: 2 },
      { step: 2, kind: 'ink', d: 'M 268 75 Q 270 84 279 86 Q 270 88 268 97 Q 266 88 257 86 Q 266 84 268 75 Z M 284 121 Q 285.5 126.5 291 128 Q 285.5 129.5 284 135 Q 282.5 129.5 277 128 Q 282.5 126.5 284 121 Z', fill: '#fde68a', strokeWidth: 1.3 },

      // Step 3: soft shadows, hair sheen, moon glow, blush & moonlight rim highlights
      { step: 3, kind: 'shade', d: 'M 152 194 Q 168 204 176 208 L 178 232 Q 152 224 136 208 Z', fill: '#334155', opacity: 0.42, soft: true },
      { step: 3, kind: 'shade', d: 'M 94 114 Q 112 62 158 58 Q 190 58 200 78 Q 168 78 134 94 Q 108 106 94 114 Z', fill: 'url(#g-hair-sheen)', opacity: 0.46, soft: true },
      { step: 3, kind: 'shade', d: 'M 96 168 Q 74 190 64 226 Q 60 246 72 260 Q 86 238 100 218 Q 108 196 106 178 Z', fill: '#475569', opacity: 0.36, soft: true },
      { step: 3, kind: 'shade', d: 'M 296 58 C 354 60 364 132 324 150 C 340 124 330 78 296 58 Z', fill: '#fde68a', opacity: 0.55 },
      { step: 3, kind: 'shade', d: ellipsePath(192, 166, 9, 5), fill: '#f472b6', opacity: 0.28, soft: true },
      { step: 3, kind: 'highlight', d: circlePath(203, 145, 2.3), fill: '#ffffff', opacity: 0.98 },
      { step: 3, kind: 'highlight', d: 'M 206 90 Q 213 108 210 124 M 132 72 Q 158 64 182 70', strokeWidth: 2.8, opacity: 0.88, soft: true },
      { step: 3, kind: 'detail', d: circlePath(256, 64, 2.2) + ' ' + circlePath(354, 72, 2.4) + ' ' + circlePath(292, 166, 2), fill: '#1e293b', strokeWidth: 0.5 }
    ]
  },
  {
    id: 'n3-luz-rembrandt',
    levelId: 'nivel-3',
    order: 11,
    title: 'Outfit Roblox "Dress to Impress" (Pliegues y Luz)',
    subtitle: 'Mangas abullonadas, cintura marcada, pollera tableada y sombras de caída',
    emoji: '👗',
    category: 'angulos',
    difficulty: 'Avanzado',
    durationMinutes: 14,
    materials: ['Lápices HB, 2B y 4B', 'Goma', 'Difumino o papel tissue', 'Hoja de dibujo'],
    steps: [
      {
        title: 'Eje de simetría, blusa y mangas abullonadas',
        instruction:
          'Con HB trazá el eje vertical central y las guías de hombros, cintura y ruedo. Encajá el torso ajustado en la cintura y dibujá las dos mangas abullonadas bien redondeadas (¡como nubecitas recogidas en el puño!).',
        tip: 'Fijate cómo la tela siempre "cae" por gravedad: se infla arriba y se junta en el elástico del puño y la cintura.',
        action: 'suave'
      },
      {
        title: 'Cuello con moño, pollera tableada y medias con moñitos',
        instruction:
          'Dibujá el cuello redondeado con un moño grande en el centro y el cinturón de la cintura. Trazá la pollera tableada haciendo un ritmo zig-zag en el borde (¡con puntilla debajo!) y completá las piernas con medias de moñito y zapatos Mary-Jane.',
        tip: 'Todas las líneas de los pliegues nacen desde la cintura y se abren en abanico hacia abajo: ¡así la pollera tiene vuelo real!',
        action: 'normal'
      },
      {
        title: 'Carterita estrella y pliegues de tensión en la tela',
        instruction:
          'Cruzá la correa desde el hombro izquierdo hasta una carterita con forma de estrella en el costado derecho. Agregá las arruguitas suaves que salen de los puños de las mangas y de la cintura ajustada.',
        tip: 'Los pliegues de tela nunca se dibujan al azar: siempre apuntan hacia el lugar donde la ropa aprieta o se frunce.',
        action: 'firme'
      },
      {
        title: 'Luz y sombra alternada en los pliegues y bajo el moño',
        instruction:
          'Con luz viniendo desde arriba a la izquierda, sombreá con 4B los pliegues hundidos de la pollera (¡uno claro, uno oscuro!), la sombra proyectada justo debajo del moño y la sombra bajo las mangas. Sacá brillos con goma en los pliegues delanteros y la punta de los zapatos.',
        tip: 'Alternar caras iluminadas y pliegues bien oscuros adentro es el secreto para que la ropa parezca de diseñadora.',
        action: 'goma'
      }
    ],
    strokes: [
      // Step 0: symmetry & proportion guides + blouse bodice & puffy sleeves
      { step: 0, kind: 'guide', d: 'M 190 22 L 190 282 M 142 56 L 238 56 M 164 122 L 216 122 M 118 198 Q 190 212 262 198', hideFromStep: 3 },
      { step: 0, kind: 'ink', d: 'M 178 32 Q 190 38 202 32 L 204 48 Q 190 54 176 48 Z', strokeWidth: 1.8 },
      { step: 0, kind: 'ink', d: 'M 156 56 L 168 122 L 212 122 L 224 56 Q 208 50 202 48 M 178 48 Q 172 50 156 56' },
      { step: 0, kind: 'ink', d: 'M 156 56 Q 126 58 122 82 Q 120 102 140 106 L 154 96 M 138 106 Q 146 111 155 103' },
      { step: 0, kind: 'ink', d: 'M 224 56 Q 254 58 258 82 Q 260 102 240 106 L 226 96 M 225 103 Q 234 111 242 106' },

      // Step 1: Peter Pan collar + bow, waist cinch, layered pleated skirt, bow socks & Mary-Janes
      { step: 1, kind: 'ink', d: 'M 176 48 Q 164 62 174 70 Q 184 72 190 62 M 204 48 Q 216 62 206 70 Q 196 72 190 62' },
      { step: 1, kind: 'ink', d: 'M 186 66 Q 168 56 164 68 Q 166 78 186 70 M 194 66 Q 212 56 216 68 Q 214 78 194 70 M 188 72 L 178 96 L 185 94 L 190 73 M 192 72 L 202 96 L 195 94 L 190 73', strokeWidth: 1.8 },
      { step: 1, kind: 'ink', d: circlePath(190, 68, 4.2), fill: '#fffdf8', strokeWidth: 1.7 },
      { step: 1, kind: 'ink', d: 'M 166 118 Q 190 124 214 118 L 216 128 Q 190 134 164 128 Z' },
      { step: 1, kind: 'ink', d: 'M 164 128 Q 142 158 122 192 L 144 198 L 149 193 L 172 201 L 178 196 L 202 201 L 208 196 L 231 198 L 236 193 L 258 192 Q 238 158 216 128' },
      { step: 1, kind: 'ink', d: 'M 171 129 L 144 198 M 176 130 L 149 193 M 183 131 L 172 201 M 188 131 L 178 196 M 195 131 L 202 201 M 200 131 L 208 196 M 207 130 L 231 198 M 211 129 L 236 193', strokeWidth: 1.6 },
      { step: 1, kind: 'detail', d: 'M 128 196 Q 138 209 148 202 Q 160 212 172 204 Q 186 213 200 205 Q 214 212 226 204 Q 238 209 250 196', strokeWidth: 1.5 },
      { step: 1, kind: 'ink', d: 'M 164 206 L 160 258 M 180 208 L 176 258 M 200 208 L 204 258 M 216 206 L 220 258' },
      { step: 1, kind: 'ink', d: 'M 159 232 Q 169 236 179 232 M 158 234 L 150 230 L 150 238 Z M 201 232 Q 211 236 221 232 M 222 234 L 230 230 L 230 238 Z', strokeWidth: 1.6 },
      { step: 1, kind: 'ink', d: 'M 158 258 Q 148 264 148 274 L 180 274 Q 182 264 176 258 Z M 158 264 Q 168 267 177 263 M 148 270 L 180 270' },
      { step: 1, kind: 'ink', d: 'M 204 258 Q 198 264 200 274 L 232 274 Q 232 264 222 258 Z M 203 263 Q 212 267 222 264 M 200 270 L 232 270' },

      // Step 2: star shoulder bag + gravity/tension folds on puffy sleeves and waist
      { step: 2, kind: 'ink', d: 'M 166 52 Q 204 94 252 134', strokeWidth: 2.3 },
      { step: 2, kind: 'detail', d: 'M 171 51 Q 209 92 257 132', strokeWidth: 1.2 },
      { step: 2, kind: 'ink', d: 'M 268 136 L 275 152 L 293 154 L 280 166 L 283 183 L 268 174 L 253 183 L 256 166 L 243 154 L 261 152 Z', fill: '#fef9c3', strokeWidth: 2 },
      { step: 2, kind: 'detail', d: 'M 268 144 L 272 154 L 283 156 L 275 163 L 277 174 L 268 168 L 259 174 L 261 163 L 253 156 L 264 154 Z', strokeWidth: 1.1, opacity: 0.65 },
      { step: 2, kind: 'ink', d: circlePath(292, 168, 3.5), strokeWidth: 1.4 },
      { step: 2, kind: 'detail', d: 'M 146 60 Q 134 74 136 92 M 151 64 Q 142 78 143 96 M 136 102 Q 138 92 144 86', strokeWidth: 1.3 },
      { step: 2, kind: 'detail', d: 'M 234 60 Q 246 74 244 92 M 229 64 Q 238 78 237 96 M 244 102 Q 242 92 236 86', strokeWidth: 1.3 },
      { step: 2, kind: 'detail', d: 'M 176 118 Q 178 106 174 98 M 190 120 L 190 104 M 204 118 Q 202 106 206 98', strokeWidth: 1.3 },
      { step: 2, kind: 'detail', d: circlePath(190, 96, 1.8) + ' ' + circlePath(190, 108, 1.8), fill: '#1e293b', strokeWidth: 0.5 },

      // Step 3: alternating pleat shadows, cast shadow under bow, sleeve volume & fabric highlights
      { step: 3, kind: 'shade', d: 'M 171 129 L 176 130 L 149 193 L 144 198 Z', fill: '#1e293b', opacity: 0.58 },
      { step: 3, kind: 'shade', d: 'M 183 131 L 188 131 L 178 196 L 172 201 Z', fill: '#1e293b', opacity: 0.58 },
      { step: 3, kind: 'shade', d: 'M 195 131 L 200 131 L 208 196 L 202 201 Z', fill: '#1e293b', opacity: 0.62 },
      { step: 3, kind: 'shade', d: 'M 207 130 L 211 129 L 236 193 L 231 198 Z', fill: '#1e293b', opacity: 0.62 },
      { step: 3, kind: 'shade', d: 'M 200 131 L 216 128 Q 238 158 258 192 L 208 196 Z', fill: 'url(#g-lr-soft)', opacity: 0.4, soft: true },
      { step: 3, kind: 'shade', d: 'M 168 72 Q 190 80 212 72 L 206 86 Q 190 90 174 86 Z', fill: '#1e293b', opacity: 0.45, soft: true },
      { step: 3, kind: 'shade', d: 'M 124 88 Q 134 104 152 98 L 144 106 Q 124 104 124 88 Z M 234 94 Q 248 96 256 80 Q 258 102 240 106 L 228 99 Z', fill: '#334155', opacity: 0.4, soft: true },
      { step: 3, kind: 'shade', d: 'M 166 118 Q 190 124 214 118 L 216 128 Q 190 134 164 128 Z', fill: '#475569', opacity: 0.42 },
      { step: 3, kind: 'shade', d: 'M 163 206 L 180 208 L 179 222 L 162 220 Z M 200 208 L 217 206 L 218 220 L 201 222 Z', fill: '#1e293b', opacity: 0.46, soft: true },
      { step: 3, kind: 'shade', d: 'M 268 162 L 293 154 L 280 166 L 283 183 L 268 174 Z', fill: '#64748b', opacity: 0.34, soft: true },
      { step: 3, kind: 'shade', d: 'M 158 258 Q 148 264 148 274 L 180 274 Q 182 264 176 258 Z M 204 258 Q 198 264 200 274 L 232 274 Q 232 264 222 258 Z', fill: '#1e293b', opacity: 0.62 },
      { step: 3, kind: 'shade', d: ellipsePath(190, 277, 60, 7), fill: '#334155', opacity: 0.32, soft: true },
      { step: 3, kind: 'highlight', d: 'M 162 142 L 146 188 M 181 142 L 174 190 M 196 142 L 200 190', strokeWidth: 2.8, opacity: 0.88, soft: true },
      { step: 3, kind: 'highlight', d: 'M 134 68 Q 144 62 152 66 M 230 66 Q 240 62 248 70', strokeWidth: 2.6, opacity: 0.88, soft: true },
      { step: 3, kind: 'highlight', d: ellipsePath(156, 267, 5, 2.5) + ' ' + ellipsePath(224, 267, 5, 2.5), fill: '#ffffff', opacity: 0.92 },
      { step: 3, kind: 'ink', d: 'M 304 128 Q 305.5 134 312 135.5 Q 305.5 137 304 143 Q 302.5 137 296 135.5 Q 302.5 134 304 128 Z', fill: '#fde68a', strokeWidth: 1.3 }
    ]
  },
  {
    id: 'n3-expresion-sonrisa',
    levelId: 'nivel-3',
    order: 12,
    title: 'Gatito Compañero de Heartopia',
    subtitle: 'Anatomía animal con formas suaves, colita en S, bufanda con cascabel y ojitos brillantes',
    emoji: '🐱',
    category: 'angulos',
    difficulty: 'Intermedio',
    durationMinutes: 12,
    materials: ['Lápices HB, 2B y 4B', 'Goma', 'Hoja de dibujo', 'Opcional: lápiz rosa y dorado'],
    steps: [
      {
        title: 'Formas suaves: cabeza redondita, cuerpo de pera y cola en S',
        instruction:
          'Con HB muy suave encajá la cabeza como un óvalo acostado, el cuerpito sentado como una pera blandita y una línea curva en forma de "S" a la derecha para la cola esponjosa.',
        tip: '¡Cualquier animalito se vuelve súper fácil cuando primero lo armás con círculos, peras y curvas suaves!',
        action: 'suave'
      },
      {
        title: 'Orejitas, patitas, bufanda con cascabel y cola peludita',
        instruction:
          'Definí las orejitas triangulares con puntas suaves y mechoncitos en las mejillas. Envolvé el cuello con una bufanda abrigada con cascabel, dibujá las patitas delanteras juntas y dale volumen mullido a la cola en S.',
        tip: 'Hacé las puntas de las orejas y las patitas bien redondeadas para lograr ese estilo acogedor de Heartopia.',
        action: 'normal'
      },
      {
        title: 'Ojitos kawaii brillantes, hociquito ":3" y bigotes',
        instruction:
          'Dibujá dos ojos grandes y redonditos bien expresivos, la naricita de triángulo tierno, la boquita en forma de "3" acostado (:3), rayitas de atigrado en la frente y bigotes largos y delicados.',
        tip: 'Ubicar la naricita y la boca apenitas debajo de la línea de los ojos hace que el gatito se vea súper dulce.',
        action: 'firme'
      },
      {
        title: 'Sombreado de volumen, mejillas rosadas y brillos en los ojos',
        instruction:
          'Sombreá suavemente el costado derecho del cuerpo, debajo de la bufanda y la pancita de la cola. Sumá rubor en las mejillas, luz suave en el borde izquierdo y dejá dos brillos bien blancos en cada ojo con la goma.',
        tip: 'Esa luz suave en el borde (rim light) y los brillos dobles en los ojos hacen que tu gatito parezca listo para saltar del papel.',
        action: 'goma'
      }
    ],
    strokes: [
      // Step 0: soft animal construction shapes (oval head + pear torso + S-curve tail spine)
      { step: 0, kind: 'guide', d: ellipsePath(186, 108, 56, 48), hideFromStep: 3 },
      { step: 0, kind: 'guide', d: 'M 186 58 L 186 158 M 130 112 L 242 112', hideFromStep: 3 },
      { step: 0, kind: 'guide', d: 'M 186 146 C 148 148 128 198 134 236 C 138 258 162 266 186 266 C 210 266 234 258 238 236 C 244 198 224 148 186 146 Z', hideFromStep: 3 },
      { step: 0, kind: 'guide', d: 'M 234 242 C 276 244 298 214 282 184 C 270 162 292 146 306 158', hideFromStep: 3 },
      { step: 0, kind: 'ink', d: 'M 94 265 L 296 265', strokeWidth: 1.4, opacity: 0.55 },

      // Step 1: fluffy head & ears, cozy scarf with bell, sitting body, paws & plush S-tail
      {
        step: 1,
        kind: 'ink',
        d: 'M 168 154 Q 148 150 136 136 Q 126 130 130 124 Q 122 118 128 114 Q 128 96 142 78 Q 134 52 136 40 Q 152 44 168 62 Q 180 57 186 60 Q 190 52 195 59 Q 200 58 204 62 Q 220 44 236 40 Q 238 52 230 78 Q 244 96 244 114 Q 250 118 242 124 Q 246 130 236 136 Q 224 150 204 154'
      },
      { step: 1, kind: 'detail', d: 'M 145 74 Q 140 56 141 50 Q 152 56 162 66 M 227 74 Q 232 56 231 50 Q 220 56 210 66', strokeWidth: 1.5 },
      { step: 1, kind: 'ink', d: 'M 150 150 Q 186 166 222 150 Q 228 160 220 168 Q 186 182 152 168 Q 144 160 150 150 Z' },
      { step: 1, kind: 'ink', d: 'M 158 168 Q 148 192 146 210 L 164 212 Q 168 194 172 172' },
      { step: 1, kind: 'detail', d: 'M 149 210 L 148 217 M 155 211 L 154 218 M 161 212 L 161 218', strokeWidth: 1.3 },
      { step: 1, kind: 'ink', d: circlePath(186, 178, 7.5), fill: '#fef3c7', strokeWidth: 1.8 },
      { step: 1, kind: 'detail', d: 'M 181 180 Q 186 183 191 180', strokeWidth: 1.3 },
      { step: 1, kind: 'ink', d: 'M 152 168 Q 130 194 128 228 Q 128 256 154 260 M 220 168 Q 242 194 244 228 Q 244 256 218 260' },
      { step: 1, kind: 'ink', d: 'M 164 202 Q 162 232 162 248 Q 154 254 156 262 Q 168 266 180 262 Q 184 254 180 246 L 180 212' },
      { step: 1, kind: 'ink', d: 'M 208 202 Q 210 232 210 248 Q 218 254 216 262 Q 204 266 192 262 Q 188 254 192 246 L 192 212' },
      { step: 1, kind: 'detail', d: 'M 164 256 L 164 263 M 172 256 L 172 263 M 200 256 L 200 263 M 208 256 L 208 263 M 180 234 Q 186 240 192 234', strokeWidth: 1.3 },
      { step: 1, kind: 'ink', d: 'M 238 248 C 284 256 312 224 298 186 C 292 170 302 158 310 164 C 320 156 310 138 292 142 C 270 146 262 172 274 194 C 282 210 266 232 242 230' },
      { step: 1, kind: 'detail', d: 'M 294 148 Q 302 144 306 150', strokeWidth: 1.3 },

      // Step 2: glossy kawaii eyes, cute :3 muzzle, whiskers, tabby stripes & scarf detail
      { step: 2, kind: 'ink', d: 'M 147 110 Q 160 95 176 108 M 196 108 Q 212 95 225 110', strokeWidth: 3.1 },
      { step: 2, kind: 'ink', d: ellipsePath(162, 114, 12.5, 14) + ' ' + ellipsePath(210, 114, 12.5, 14), fill: 'url(#g-iris)', strokeWidth: 1.8 },
      { step: 2, kind: 'ink', d: ellipsePath(163, 115, 6.5, 7.8) + ' ' + ellipsePath(209, 115, 6.5, 7.8), fill: '#0f172a', strokeWidth: 0.6 },
      { step: 2, kind: 'detail', d: 'M 156 92 Q 163 89 169 92 M 203 92 Q 209 89 216 92', strokeWidth: 1.5 },
      { step: 2, kind: 'ink', d: 'M 181 124 Q 186 122 191 124 Q 188 130 186 130 Q 184 130 181 124 Z', fill: '#fb7185', strokeWidth: 1.4 },
      { step: 2, kind: 'ink', d: 'M 174 134 Q 180 140 186 133 Q 192 140 198 134', strokeWidth: 1.9 },
      { step: 2, kind: 'detail', d: 'M 136 120 Q 116 116 104 118 M 136 128 Q 116 128 106 134 M 236 120 Q 256 116 268 118 M 236 128 Q 256 128 266 134', strokeWidth: 1.3 },
      { step: 2, kind: 'detail', d: 'M 186 64 Q 183 74 186 80 Q 189 74 186 64 Z M 176 67 Q 173 75 176 79 Q 179 75 176 67 Z M 196 67 Q 193 75 196 79 Q 199 75 196 67 Z', fill: '#475569', strokeWidth: 0.6, opacity: 0.55 },
      { step: 2, kind: 'detail', d: 'M 166 158 L 164 170 M 206 158 L 208 170 M 151 190 L 166 192 M 148 202 L 164 204', strokeWidth: 1.4, opacity: 0.7 },

      // Step 3: soft rim shading, scarf & rosy cheeks tint, glossy eye sparkles & floating heart
      { step: 3, kind: 'shade', d: 'M 228 84 Q 244 106 236 134 Q 218 152 190 154 Q 218 142 226 118 Q 230 98 228 84 Z', fill: '#64748b', opacity: 0.28, soft: true },
      { step: 3, kind: 'shade', d: 'M 154 168 Q 186 184 220 168 Q 240 198 242 232 Q 240 254 216 258 L 210 248 Q 222 220 210 192 Q 186 188 158 182 Z', fill: '#475569', opacity: 0.3, soft: true },
      { step: 3, kind: 'shade', d: 'M 240 246 C 282 254 308 224 298 188 Q 290 218 264 234 L 242 234 Z', fill: '#475569', opacity: 0.34, soft: true },
      { step: 3, kind: 'shade', d: 'M 150 150 Q 186 166 222 150 Q 228 160 220 168 Q 186 182 152 168 Z', fill: '#f472b6', opacity: 0.28 },
      { step: 3, kind: 'shade', d: 'M 145 73 Q 141 58 142 52 Q 151 57 160 66 Z M 227 73 Q 231 58 230 52 Q 221 57 212 66 Z', fill: '#f472b6', opacity: 0.26, soft: true },
      { step: 3, kind: 'shade', d: ellipsePath(146, 130, 9.5, 5.5) + ' ' + ellipsePath(226, 130, 9.5, 5.5), fill: '#f472b6', opacity: 0.36, soft: true },
      { step: 3, kind: 'shade', d: ellipsePath(192, 265, 76, 9), fill: '#334155', opacity: 0.34, soft: true },
      { step: 3, kind: 'highlight', d: circlePath(157, 108, 4.4) + ' ' + circlePath(168, 120, 2.2), fill: '#ffffff', opacity: 0.98 },
      { step: 3, kind: 'highlight', d: circlePath(205, 108, 4.4) + ' ' + circlePath(216, 120, 2.2), fill: '#ffffff', opacity: 0.98 },
      { step: 3, kind: 'highlight', d: 'M 138 56 Q 134 72 138 84 M 142 192 Q 136 212 138 232 M 286 150 Q 298 144 308 152', strokeWidth: 3, opacity: 0.85, soft: true },
      { step: 3, kind: 'ink', d: 'M 274 96 Q 262 86 264 78 Q 266 72 271 74 Q 274 75 274 79 Q 274 75 277 74 Q 282 72 284 78 Q 286 86 274 96 Z', fill: '#f472b6', strokeWidth: 1.4, opacity: 0.78 }
    ]
  }
];
