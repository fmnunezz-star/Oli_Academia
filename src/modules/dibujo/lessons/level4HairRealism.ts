import type { DrawingLesson } from '../types';
import { circlePath, ellipsePath } from './svgHelpers';

export const LEVEL_4_LESSONS: DrawingLesson[] = [
  {
    id: 'n4-cabello-lacio',
    levelId: 'nivel-4',
    order: 13,
    title: 'Flequillo Anime y Banda de Brillo (Halo)',
    subtitle: 'Volumen que flota sobre el cráneo, mechones en cinta y halo brillante',
    emoji: '✨',
    category: 'pelos',
    difficulty: 'Avanzado',
    durationMinutes: 13,
    materials: ['Lápices HB, 2B y 4B (o 6B)', 'Goma lápiz o goma común con punta', 'Hoja de dibujo'],
    steps: [
      {
        title: 'El volumen del pelo siempre flota arriba del cráneo',
        instruction:
          'Con HB suave dibujá el círculo guía de la cabeza y la mandíbula. Después trazá la coronilla del pelo ¡un buen espacio POR ARRIBA del cráneo! y dejá caer dos masas largas y sedosas.',
        tip: 'El secreto número 1 del pelo anime: jamás lo pegues aplastado al cráneo. Dejar aire arriba le da volumen suave al instante.',
        action: 'suave'
      },
      {
        title: 'Flequillo en cintas puntiagudas (nunca 100 palitos)',
        instruction:
          'Desde la raya central dibujá 5 mechones de flequillo con forma de cintas que se afinan en punta, más dos mechones largos abrazando las mejillas y los ojitos suaves de referencia.',
        tip: 'En vez de dibujar cien rayitas sueltas, agrupá el cabello en pocos mechones grandes y elegantes con puntas vivas.',
        action: 'normal'
      },
      {
        title: 'Degradado sedoso y sombras en la raya y detrás del cuello',
        instruction:
          'Sombreá las masas de pelo siguiendo la curva desde la raya hacia abajo con 2B, y apretá con 4B/6B bien oscuro en la raíz, debajo del flequillo y detrás del cuello para dar profundidad.',
        tip: 'Oscurecer el hueco detrás del cuello y la mandíbula hace que la cara y los mechones delanteros salten hacia adelante.',
        action: 'firme'
      },
      {
        title: 'Halo de brillo anime en zig-zag y pelitos sueltos',
        instruction:
          'Con la goma limpia levantá la famosa banda de brillo anime en forma de zig-zag curvada sobre la coronilla. Sumá destellitos de estrella y 3 pelitos sueltos livianos (¡y un rulito rebelde arriba!).',
        tip: 'El halo brillante siempre acompaña la curva redonda de la cabeza: sube en el centro y baja en los costados.',
        action: 'goma'
      }
    ],
    strokes: [
      // Step 0: skull guide + floating hair volume + outer sleek silhouette & face base
      { step: 0, kind: 'guide', d: circlePath(200, 126, 52), hideFromStep: 3 },
      {
        step: 0,
        kind: 'guide',
        d: 'M 200 66 L 200 200 M 148 136 Q 200 142 252 136 M 136 106 Q 200 80 264 106',
        hideFromStep: 3
      },
      {
        step: 0,
        kind: 'ink',
        d: 'M 198 46 C 148 42, 114 76, 108 138 C 102 194, 96 238, 86 274 Q 112 268 128 248 Q 134 268 150 278'
      },
      {
        step: 0,
        kind: 'ink',
        d: 'M 198 46 C 248 42, 286 76, 292 138 C 298 194, 304 238, 314 274 Q 288 268 272 248 Q 266 268 250 278'
      },
      {
        step: 0,
        kind: 'ink',
        d: 'M 154 138 C 154 172, 174 196, 200 202 C 226 196, 246 172, 246 138',
        strokeWidth: 1.9
      },
      {
        step: 0,
        kind: 'ink',
        d: 'M 186 198 L 184 224 M 214 198 L 216 224 M 156 244 Q 184 226 200 234 Q 216 226 244 244',
        strokeWidth: 1.7
      },
      // Step 1: wispy parted bangs grouped in tapered ribbons + cheek locks + soft anime face
      {
        step: 1,
        kind: 'ink',
        d: 'M 152 88 Q 136 136 146 188 Q 152 206 164 218 Q 156 188 158 148 M 248 88 Q 264 136 254 188 Q 248 206 236 218 Q 244 188 242 148'
      },
      {
        step: 1,
        kind: 'ink',
        d: 'M 164 78 Q 154 108 162 132 Q 170 112 178 82 M 178 76 Q 174 108 184 136 Q 190 112 196 72 M 196 72 Q 198 106 202 130 Q 208 106 210 76 M 210 76 Q 218 108 224 136 Q 228 110 226 78 M 226 78 Q 238 106 238 132 Q 246 108 240 82'
      },
      {
        step: 1,
        kind: 'ink',
        d: 'M 150 278 Q 156 242 158 214 M 250 278 Q 244 242 242 214',
        strokeWidth: 1.9
      },
      {
        step: 1,
        kind: 'detail',
        d: 'M 168 148 Q 178 141 188 148 M 212 148 Q 222 141 232 148 M 199 167 L 201 169 M 192 180 Q 200 186 208 180',
        strokeWidth: 1.5,
        opacity: 0.72
      },
      {
        step: 1,
        kind: 'detail',
        d: `${ellipsePath(179, 154, 4.2, 5.2)} ${ellipsePath(221, 154, 4.2, 5.2)}`,
        fill: '#334155',
        strokeWidth: 0.6,
        opacity: 0.55
      },
      // Step 2: silky sheen gradient + deep part & behind-neck occlusion shadows + flow strands
      {
        step: 2,
        kind: 'shade',
        d: 'M 198 46 C 148 42, 114 76, 108 138 C 102 194, 96 238, 86 274 Q 112 268 128 248 Q 134 268 150 278 Q 156 232 158 190 Q 146 154 156 124 Q 176 132 200 128 Q 224 132 244 124 Q 254 154 242 190 Q 244 232 250 278 Q 266 268 272 248 Q 288 268 314 274 C 304 238, 298 194, 292 138 C 286 76, 248 42, 198 46 Z',
        fill: 'url(#g-hair-sheen)',
        opacity: 0.78
      },
      {
        step: 2,
        kind: 'shade',
        d: 'M 152 178 Q 166 206 184 214 L 184 232 Q 168 240 154 252 Q 152 214 152 178 Z M 248 178 Q 234 206 216 214 L 216 232 Q 232 240 246 252 Q 248 214 248 178 Z',
        fill: '#0f172a',
        opacity: 0.72,
        soft: true
      },
      {
        step: 2,
        kind: 'shade',
        d: 'M 184 50 Q 198 44 212 50 Q 204 70 198 84 Q 192 70 184 50 Z',
        fill: '#0f172a',
        opacity: 0.65,
        soft: true
      },
      {
        step: 2,
        kind: 'shade',
        d: 'M 162 128 Q 182 138 200 132 Q 218 138 238 128 Q 218 144 200 138 Q 182 144 162 128 Z',
        fill: '#475569',
        opacity: 0.34,
        soft: true
      },
      {
        step: 2,
        kind: 'detail',
        d: 'M 184 54 C 142 66, 122 118, 114 252 M 166 64 C 134 94, 126 154, 124 246 M 214 54 C 258 66, 278 118, 286 252 M 234 64 C 266 94, 274 154, 276 246 M 136 168 Q 134 218 140 264 M 264 168 Q 266 218 260 264',
        strokeWidth: 1.25,
        opacity: 0.72
      },
      // Step 3: classic anime zig-zag specular halo + lower glints + star sparkles + wispy flyaways
      {
        step: 3,
        kind: 'highlight',
        d: 'M 122 114 L 136 98 L 144 104 L 162 86 L 174 94 L 194 78 L 204 86 L 224 80 L 234 92 L 254 86 L 264 102 L 278 112 L 270 120 L 258 110 L 248 100 L 232 106 L 220 94 L 202 100 L 192 92 L 172 108 L 160 100 L 144 116 L 134 110 L 126 122 Z',
        fill: '#ffffff',
        opacity: 0.94
      },
      {
        step: 3,
        kind: 'highlight',
        d: 'M 104 202 Q 118 196 130 206 M 270 206 Q 282 196 296 202',
        strokeWidth: 4.5,
        opacity: 0.85,
        soft: true
      },
      {
        step: 3,
        kind: 'detail',
        d: 'M 110 64 Q 110 74 120 74 Q 110 74 110 84 Q 110 74 100 74 Q 110 74 110 64 Z M 292 64 Q 292 72 300 72 Q 292 72 292 80 Q 292 72 284 72 Q 292 72 292 64 Z M 278 47 Q 278 52 283 52 Q 278 52 278 57 Q 278 52 273 52 Q 278 52 278 47 Z',
        fill: '#ffffff',
        strokeWidth: 1.2,
        opacity: 0.9
      },
      {
        step: 3,
        kind: 'detail',
        d: 'M 112 104 Q 90 148 96 204 M 288 104 Q 310 148 304 204 M 196 46 Q 204 28 218 34',
        strokeWidth: 1.15,
        opacity: 0.65
      }
    ]
  },
  {
    id: 'n4-cabello-ondas',
    levelId: 'nivel-4',
    order: 14,
    title: 'Coletas Dobles (Twintails) con Moños',
    subtitle: 'Punto de tensión en los moños y cintas onduladas en S con movimiento',
    emoji: '🎀',
    category: 'pelos',
    difficulty: 'Avanzado',
    durationMinutes: 14,
    materials: ['Lápices HB, 2B y 4B (o 6B)', 'Goma moldeable o goma lápiz', 'Hoja de dibujo'],
    steps: [
      {
        title: 'Cabeza, puntos de agarre y curvas guía en "S"',
        instruction:
          'Con HB trazá el círculo de la cabeza, marcá los dos puntos donde van las colitas y lanzá dos curvas grandes en forma de "S" hacia afuera para darle vuelo y alegría al peinado.',
        tip: 'Pensá que todos los pelos de la cabeza viajan tirantes hacia esos dos puntos de agarre como imanes.',
        action: 'suave'
      },
      {
        title: 'Moños coquetos y cintas dobles superpuestas',
        instruction:
          'Dibujá los moños en cada agarre y construí cada coleta con dos cintas onduladas en "S": una más ancha adelante y otra que asoma por detrás afinándose en puntas bailarinas.',
        tip: 'Superponer una cinta delantera y otra trasera es el truco pro para que las twintails anime tengan volumen 3D.',
        action: 'normal'
      },
      {
        title: 'Tensión hacia los moños y sombras detrás de cada lazo',
        instruction:
          'Sombreá las ondas con 2B y oscurecé con 4B/6B justo donde el pelo se aprieta detrás de cada moño y en los mechones traseros. Trazá líneas tensas saliendo desde la coronilla hacia los lazos.',
        tip: 'Cuanto más oscuro queda el mechón que pasa por detrás, más luminosa y rebotona se ve la onda de adelante.',
        action: 'firme'
      },
      {
        title: 'Brillos en las crestas y mechoncitos al viento',
        instruction:
          'Levantá brillos suaves con la goma en la panza más alta de cada onda y en la coronilla. Agregá mechoncitos finos flotando afuera para que parezca que acaba de girar.',
        tip: 'Un par de pelitos escapados en las curvas dan movimiento instantáneo, ¡como personaje de anime o Roblox!',
        action: 'goma'
      }
    ],
    strokes: [
      // Step 0: head guide + pinch points + sweeping S-curve action lines + head/crown outline
      { step: 0, kind: 'guide', d: circlePath(200, 112, 42), hideFromStep: 3 },
      {
        step: 0,
        kind: 'guide',
        d: `${circlePath(146, 84, 9)} ${circlePath(254, 84, 9)}`,
        hideFromStep: 3
      },
      {
        step: 0,
        kind: 'guide',
        d: 'M 146 84 C 84 72, 58 148, 102 196 C 122 220, 96 254, 68 270 M 254 84 C 316 72, 342 148, 298 196 C 278 220, 304 254, 332 270',
        hideFromStep: 3
      },
      {
        step: 0,
        kind: 'ink',
        d: 'M 152 80 C 160 54, 182 46, 200 50 C 218 46, 240 54, 248 80'
      },
      {
        step: 0,
        kind: 'ink',
        d: 'M 162 118 C 162 150, 178 172, 200 176 C 222 172, 238 150, 238 118',
        strokeWidth: 1.9
      },
      {
        step: 0,
        kind: 'ink',
        d: 'M 189 174 L 188 194 M 211 174 L 212 194 M 164 214 Q 186 196 200 204 Q 214 196 236 214',
        strokeWidth: 1.7
      },
      // Step 1: cute bangs + dynamic front/back S-ribbons + iconic bows
      {
        step: 1,
        kind: 'ink',
        d: 'M 160 96 Q 152 132 162 168 M 240 96 Q 248 132 238 168 M 164 88 Q 166 108 174 122 Q 180 104 186 84 Q 192 108 200 124 Q 208 104 214 84 Q 220 108 226 122 Q 234 104 236 88'
      },
      {
        step: 1,
        kind: 'ink',
        d: 'M 136 82 C 86 64, 42 118, 64 172 C 78 206, 114 222, 66 272 C 102 254, 124 224, 112 188 C 98 152, 92 124, 134 98 Z'
      },
      {
        step: 1,
        kind: 'ink',
        d: 'M 134 98 C 106 128, 112 162, 126 192 C 138 218, 136 248, 116 268 C 126 244, 118 220, 102 204'
      },
      {
        step: 1,
        kind: 'ink',
        d: 'M 264 82 C 314 64, 358 118, 336 172 C 322 206, 286 222, 334 272 C 298 254, 276 224, 288 188 C 302 152, 308 124, 266 98 Z'
      },
      {
        step: 1,
        kind: 'ink',
        d: 'M 266 98 C 294 128, 288 162, 274 192 C 262 218, 264 248, 284 268 C 274 244, 282 220, 298 204'
      },
      // Left & Right Bows
      {
        step: 1,
        kind: 'ink',
        d: 'M 148 79 C 154 58, 174 64, 166 80 C 160 86, 152 84, 148 82 M 142 86 C 122 86, 120 106, 136 102 C 144 98, 145 92, 145 88 M 142 90 Q 134 110 124 122 M 148 90 Q 146 112 142 124',
        fill: '#fffdf8',
        strokeWidth: 2
      },
      {
        step: 1,
        kind: 'ink',
        d: circlePath(146, 84, 5.5),
        fill: '#fffdf8',
        strokeWidth: 2
      },
      {
        step: 1,
        kind: 'ink',
        d: 'M 252 79 C 246 58, 226 64, 234 80 C 240 86, 248 84, 252 82 M 258 86 C 278 86, 280 106, 264 102 C 256 98, 255 92, 255 88 M 258 90 Q 266 110 276 122 M 252 90 Q 254 112 258 124',
        fill: '#fffdf8',
        strokeWidth: 2
      },
      {
        step: 1,
        kind: 'ink',
        d: circlePath(254, 84, 5.5),
        fill: '#fffdf8',
        strokeWidth: 2
      },
      {
        step: 1,
        kind: 'detail',
        d: 'M 174 134 Q 182 128 190 134 M 210 134 Q 218 128 226 134 M 193 156 Q 200 162 207 156',
        strokeWidth: 1.5,
        opacity: 0.72
      },
      {
        step: 1,
        kind: 'detail',
        d: `${ellipsePath(182, 139, 3.6, 4.4)} ${ellipsePath(218, 139, 3.6, 4.4)}`,
        fill: '#334155',
        strokeWidth: 0.6,
        opacity: 0.55
      },
      // Step 2: silky sheen on front ribbons + darker recessed back ribbons + pinch shadows + tension lines
      {
        step: 2,
        kind: 'shade',
        d: 'M 134 84 C 86 64, 42 118, 64 172 C 78 206, 114 222, 66 272 C 102 254, 124 224, 112 188 C 98 152, 92 124, 134 98 Z',
        fill: 'url(#g-hair-sheen)',
        opacity: 0.78
      },
      {
        step: 2,
        kind: 'shade',
        d: 'M 266 84 C 314 64, 358 118, 336 172 C 322 206, 286 222, 334 272 C 298 254, 276 224, 288 188 C 302 152, 308 124, 266 98 Z',
        fill: 'url(#g-hair-sheen)',
        opacity: 0.78
      },
      {
        step: 2,
        kind: 'shade',
        d: 'M 164 78 C 174 52, 186 48, 200 50 C 214 48, 226 52, 236 78 L 236 112 Q 218 122 200 120 Q 182 122 164 112 Z',
        fill: 'url(#g-hair-sheen)',
        opacity: 0.65
      },
      {
        step: 2,
        kind: 'shade',
        d: 'M 134 98 C 106 128, 112 162, 126 192 C 138 218, 136 248, 116 268 C 126 244, 118 220, 102 204 Q 112 194 112 188 C 98 152, 96 126, 134 98 Z',
        fill: '#1e293b',
        opacity: 0.56,
        soft: true
      },
      {
        step: 2,
        kind: 'shade',
        d: 'M 266 98 C 294 128, 288 162, 274 192 C 262 218, 264 248, 284 268 C 274 244, 282 220, 298 204 Q 288 194 288 188 C 302 152, 304 126, 266 98 Z',
        fill: '#1e293b',
        opacity: 0.56,
        soft: true
      },
      {
        step: 2,
        kind: 'shade',
        d: 'M 128 84 C 110 86, 98 100, 104 116 C 114 108, 124 102, 132 100 Z M 272 84 C 290 86, 302 100, 296 116 C 286 108, 276 102, 268 100 Z',
        fill: '#0f172a',
        opacity: 0.72,
        soft: true
      },
      {
        step: 2,
        kind: 'detail',
        d: 'M 200 50 Q 178 58 158 76 M 196 60 Q 178 68 162 82 M 200 50 Q 222 58 242 76 M 204 60 Q 222 68 238 82',
        strokeWidth: 1.2,
        opacity: 0.72
      },
      {
        step: 2,
        kind: 'detail',
        d: 'M 124 88 C 86 80, 62 126, 80 172 C 92 204, 110 226, 82 256 M 276 88 C 314 80, 338 126, 320 172 C 308 204, 290 226, 318 256',
        strokeWidth: 1.25,
        opacity: 0.75
      },
      // Step 3: bouncy wave-crest highlights + crown sheen + windswept flyaways
      {
        step: 3,
        kind: 'highlight',
        d: 'M 78 108 Q 64 134 74 162 M 104 204 Q 106 226 90 246 M 322 108 Q 336 134 326 162 M 296 204 Q 294 226 310 246 M 176 68 Q 200 58 224 68',
        strokeWidth: 5,
        opacity: 0.9,
        soft: true
      },
      {
        step: 3,
        kind: 'detail',
        d: 'M 60 124 Q 36 154 50 198 M 340 124 Q 364 154 350 198 M 78 254 Q 56 266 48 256 M 322 254 Q 344 266 352 256',
        strokeWidth: 1.15,
        opacity: 0.62
      }
    ]
  },
  {
    id: 'n4-cabello-rulos',
    levelId: 'nivel-4',
    order: 15,
    title: 'Rodetes Kawaii (Space Buns) y Rulos 3D',
    subtitle: 'Volumen esférico en los rodetes y el truco de la cinta paralela para rulos 3D',
    emoji: '🍡',
    category: 'pelos',
    difficulty: 'Avanzado',
    durationMinutes: 14,
    materials: ['Lápices HB, 2B y 4B (o 6B)', 'Goma moldeable o goma común', 'Hoja de dibujo'],
    steps: [
      {
        title: 'Esferas de los rodetes y dos ondas paralelas guía',
        instruction:
          'Con HB trazá el círculo de la cabeza y dos círculos gorditos bien arriba para los rodetes (estilo Heartopia y Roblox). A los costados de las mejillas dibujá dos ondas paralelas que serán la base de los rulos.',
        tip: '¡El truco de la cinta para rulos! Si dibujás dos ondas iguales una al lado de la otra, después solo hay que unir sus curvas.',
        action: 'suave'
      },
      {
        title: 'Uní las curvas en rulos 3D + hebillas kawaii',
        instruction:
          'Conectá los giros de tus ondas paralelas para formar 3 bandas en espiral a cada lado, sumá las colitas que abrazan cada rodete, el flequillo suave y unas hebillas kawaii en cruz y estrellita.',
        tip: 'Fijate que cada banda delantera del rulo se inclina en diagonal y se afina hacia la punta como un resorte suave.',
        action: 'normal'
      },
      {
        title: 'Rodetes redondos en 3D y hueco oscuro adentro del rulo',
        instruction:
          'Sombreá los rodetes como si fueran dos esferas esponjosas con sombra proyectada abajo, y oscurecé con 4B/6B el hueco interno detrás de cada vuelta del rulo para crear efecto 3D mágico.',
        tip: 'El interior del rulo casi no recibe luz: oscurecer ese hueco hace que las bandas delanteras brillen solas.',
        action: 'firme'
      },
      {
        title: 'Brillos curvos en cada vuelta y pelitos esponjosos',
        instruction:
          'Con goma levantá un brillo curvo arriba de cada rodete y en el centro de cada onda del rulo. Terminá con unos rulitos chiquitos y pelitos esponjosos escapando del peinado.',
        tip: 'Los pelitos livianos alrededor de los rodetes hacen que el cabello se vea súper suave y abrazable.',
        action: 'goma'
      }
    ],
    strokes: [
      // Step 0: head & double space-bun sphere guides + parallel wave curl guides + main contours
      { step: 0, kind: 'guide', d: circlePath(200, 146, 46), hideFromStep: 3 },
      {
        step: 0,
        kind: 'guide',
        d: `${circlePath(136, 72, 33)} ${circlePath(264, 72, 33)}`,
        hideFromStep: 3
      },
      {
        step: 0,
        kind: 'guide',
        d: 'M 118 148 Q 98 172 120 196 Q 142 220 116 244 Q 112 258 130 272 M 144 148 Q 124 172 146 196 Q 162 220 140 244 Q 134 258 130 272 M 282 148 Q 302 172 280 196 Q 258 220 284 244 Q 288 258 270 272 M 256 148 Q 276 172 254 196 Q 238 220 260 244 Q 266 258 270 272',
        hideFromStep: 3
      },
      {
        step: 0,
        kind: 'ink',
        d: 'M 150 100 C 120 108, 98 90, 102 64 C 106 38, 136 30, 158 46 C 170 56, 174 74, 168 90'
      },
      {
        step: 0,
        kind: 'ink',
        d: 'M 250 100 C 280 108, 302 90, 298 64 C 294 38, 264 30, 242 46 C 230 56, 226 74, 232 90'
      },
      {
        step: 0,
        kind: 'ink',
        d: 'M 168 90 Q 200 82 232 90 M 150 102 C 138 118, 134 140, 138 158 M 250 102 C 262 118, 266 140, 262 158'
      },
      {
        step: 0,
        kind: 'ink',
        d: 'M 154 148 C 154 182, 174 206, 200 210 C 226 206, 246 182, 246 148',
        strokeWidth: 1.9
      },
      {
        step: 0,
        kind: 'ink',
        d: 'M 188 208 L 187 230 M 212 208 L 213 230 M 164 248 Q 186 232 200 240 Q 214 232 236 248',
        strokeWidth: 1.7
      },
      // Step 1: scrunchies + parted bangs + kawaii clips + left & right 3D ribbon curls + cute face
      {
        step: 1,
        kind: 'ink',
        d: 'M 148 104 Q 158 92 170 90 Q 174 98 164 108 Q 154 112 148 104 Z M 252 104 Q 242 92 230 90 Q 226 98 236 108 Q 246 112 252 104 Z',
        fill: '#fffdf8',
        strokeWidth: 1.9
      },
      {
        step: 1,
        kind: 'ink',
        d: 'M 154 116 Q 158 136 168 148 Q 174 130 180 110 Q 188 136 198 150 Q 206 130 214 110 Q 222 136 230 148 Q 240 132 246 116'
      },
      // Left 3D spiral ribbon curl
      {
        step: 1,
        kind: 'ink',
        d: 'M 146 146 Q 124 138 108 156 L 114 176 Q 130 158 152 164 Z M 148 190 Q 126 182 108 200 L 114 220 Q 132 202 152 208 Z M 144 232 Q 124 226 112 242 Q 116 262 134 274 Q 130 256 146 248 Z'
      },
      {
        step: 1,
        kind: 'ink',
        d: 'M 108 156 Q 100 176 108 200 M 152 164 Q 158 178 148 190 M 108 200 Q 100 222 112 242 M 152 208 Q 156 222 144 232',
        strokeWidth: 1.9
      },
      // Right 3D spiral ribbon curl
      {
        step: 1,
        kind: 'ink',
        d: 'M 254 146 Q 276 138 292 156 L 286 176 Q 270 158 248 164 Z M 252 190 Q 274 182 292 200 L 286 220 Q 268 202 248 208 Z M 256 232 Q 276 226 288 242 Q 284 262 266 274 Q 270 256 254 248 Z'
      },
      {
        step: 1,
        kind: 'ink',
        d: 'M 292 156 Q 300 176 292 200 M 248 164 Q 242 178 252 190 M 292 200 Q 300 222 288 242 M 248 208 Q 244 222 256 232',
        strokeWidth: 1.9
      },
      // Kawaii crossed hairpins & star clip
      {
        step: 1,
        kind: 'ink',
        d: 'M 156 122 L 174 116 M 158 115 L 172 124',
        strokeWidth: 2.3
      },
      {
        step: 1,
        kind: 'ink',
        d: 'M 234 112 Q 234 120 242 120 Q 234 120 234 128 Q 234 120 226 120 Q 234 120 234 112 Z',
        fill: '#fffdf8',
        strokeWidth: 1.6
      },
      // Soft kawaii anime eyes, smile & cheek blush
      {
        step: 1,
        kind: 'detail',
        d: 'M 172 166 Q 180 159 188 166 M 212 166 Q 220 159 228 166 M 193 188 Q 200 194 207 188 M 166 180 L 163 185 M 171 180 L 168 185 M 231 180 L 228 185 M 236 180 L 233 185',
        strokeWidth: 1.45,
        opacity: 0.72
      },
      {
        step: 1,
        kind: 'detail',
        d: `${ellipsePath(180, 172, 4, 4.8)} ${ellipsePath(220, 172, 4, 4.8)}`,
        fill: '#334155',
        strokeWidth: 0.6,
        opacity: 0.55
      },
      // Step 2: 3D sphere shading on space buns + cast shadows + deep inner curl hollows + strand swirls
      {
        step: 2,
        kind: 'shade',
        d: circlePath(136, 72, 32),
        fill: 'url(#g-sphere)',
        opacity: 0.78
      },
      {
        step: 2,
        kind: 'shade',
        d: circlePath(264, 72, 32),
        fill: 'url(#g-sphere)',
        opacity: 0.78
      },
      {
        step: 2,
        kind: 'shade',
        d: 'M 168 92 Q 200 84 232 92 L 244 126 Q 222 142 200 140 Q 178 142 156 126 Z',
        fill: 'url(#g-hair-sheen)',
        opacity: 0.55
      },
      {
        step: 2,
        kind: 'shade',
        d: 'M 148 106 Q 162 114 176 98 Q 164 120 148 114 Z M 252 106 Q 238 114 224 98 Q 236 120 252 114 Z',
        fill: '#0f172a',
        opacity: 0.62,
        soft: true
      },
      // Deep 6B inner hollow shadows behind front spiral curl bands
      {
        step: 2,
        kind: 'shade',
        d: 'M 114 176 Q 108 188 108 200 Q 128 184 148 190 Q 152 176 152 164 Q 130 162 114 176 Z M 114 220 Q 108 232 112 242 Q 128 228 144 232 Q 152 220 152 208 Q 132 206 114 220 Z',
        fill: '#0f172a',
        opacity: 0.8,
        soft: true
      },
      {
        step: 2,
        kind: 'shade',
        d: 'M 286 176 Q 292 188 292 200 Q 272 184 252 190 Q 248 176 248 164 Q 270 162 286 176 Z M 286 220 Q 292 232 288 242 Q 272 228 256 232 Q 248 220 248 208 Q 268 206 286 220 Z',
        fill: '#0f172a',
        opacity: 0.8,
        soft: true
      },
      // Soft gradient shading on front bands of the curls
      {
        step: 2,
        kind: 'shade',
        d: 'M 146 146 Q 124 138 108 156 L 114 176 Q 130 158 152 164 Z M 148 190 Q 126 182 108 200 L 114 220 Q 132 202 152 208 Z M 144 232 Q 124 226 112 242 Q 116 262 134 274 Q 130 256 146 248 Z',
        fill: 'url(#g-lr-soft)',
        opacity: 0.55
      },
      {
        step: 2,
        kind: 'shade',
        d: 'M 254 146 Q 276 138 292 156 L 286 176 Q 270 158 248 164 Z M 252 190 Q 274 182 292 200 L 286 220 Q 268 202 248 208 Z M 256 232 Q 276 226 288 242 Q 284 262 266 274 Q 270 256 254 248 Z',
        fill: 'url(#g-lr-soft)',
        opacity: 0.55
      },
      // Swirl texture on buns & directional flow lines on curls
      {
        step: 2,
        kind: 'detail',
        d: 'M 114 60 Q 134 42 156 56 M 108 78 Q 134 56 164 74 M 120 94 Q 138 78 158 88 M 286 60 Q 266 42 244 56 M 292 78 Q 266 56 236 74 M 280 94 Q 262 78 242 88 M 118 160 Q 132 150 144 156 M 118 204 Q 132 194 144 200 M 282 160 Q 268 150 256 156 M 282 204 Q 268 194 256 200',
        strokeWidth: 1.2,
        opacity: 0.72
      },
      // Step 3: glossy curved highlights on space buns & curls + cute escaping ringlets
      {
        step: 3,
        kind: 'highlight',
        d: 'M 114 58 Q 126 44 146 48 M 244 54 Q 258 44 276 50 M 118 154 Q 130 146 142 152 M 118 198 Q 130 190 142 196 M 118 238 Q 128 232 138 238 M 258 152 Q 270 146 282 154 M 258 196 Q 270 190 282 198 M 262 238 Q 272 232 282 238',
        strokeWidth: 4.5,
        opacity: 0.9,
        soft: true
      },
      {
        step: 3,
        kind: 'detail',
        d: 'M 102 68 Q 88 52 98 40 M 298 68 Q 312 52 302 40 M 102 184 Q 84 204 98 228 M 298 184 Q 316 204 302 228',
        strokeWidth: 1.15,
        opacity: 0.62
      }
    ]
  },
  {
    id: 'n4-trenza-tension',
    levelId: 'nivel-4',
    order: 16,
    title: 'Trenza Fantasía con Flores y Estrellitas',
    subtitle: 'Gajos entrelazados en Y que se afinan, sombras en cada cruce y florcitas tejidas',
    emoji: '🌸',
    category: 'pelos',
    difficulty: 'Avanzado',
    durationMinutes: 13,
    materials: ['Lápices HB, 2B y 4B (o 6B)', 'Goma lápiz o goma común', 'Hoja de dibujo'],
    steps: [
      {
        title: 'Eje curvo y gajos en gotita que se afinan',
        instruction:
          'Con HB trazá un eje suavemente curvo (para que la trenza caiga con gracia) y encajá gajos alternados con forma de gotita o "Y" cada vez más chiquitos hasta el moño y la punta.',
        tip: 'Que la trenza se vaya afinando de arriba hacia abajo y siga una curva suave hace que se vea súper natural.',
        action: 'suave'
      },
      {
        title: 'Sombras profundas en cada cruce (4B/6B)',
        instruction:
          'Sombreá el volumen de los gajos con 2B y meté triángulos bien oscuros con 4B/6B justo donde cada mechón se esconde debajo del siguiente. ¡Ahí nace el efecto entrelazado real!',
        tip: 'Hacé primero la sombra de la trenza antes de dibujar las flores, así los pétalos te quedan limpios y luminosos.',
        action: 'firme'
      },
      {
        title: 'Florcitas tejidas, estrellitas y hebras tensas',
        instruction:
          'Tejé 3 florcitas de cinco pétalos, hojitas chiquitas y dos estrellitas entre los cruces de la trenza. Después trazá hebras finas con 2B siguiendo la curva diagonal de cada gajo.',
        tip: 'Cada gajo de la trenza se comporta como una almohadita curva: las líneas siempre abrazan su inclinación.',
        action: 'normal'
      },
      {
        title: 'Brillos en los lomos y pelitos románticos sueltos',
        instruction:
          'Levantá un toque de luz con la goma en el lomo más alto de cada gajo y dibujá mechoncitos ondulados sueltos y destellos mágicos alrededor de tu trenza fantasía.',
        tip: 'Esos pelitos escapados y florcitas convierten una trenza clásica en un peinado de cuento anime.',
        action: 'goma'
      }
    ],
    strokes: [
      // Step 0: gentle S-curved braid axis + taper guides + interlocking teardrop/Y segments + bow & tip
      {
        step: 0,
        kind: 'guide',
        d: 'M 206 24 C 186 92, 220 156, 198 224 C 194 246, 202 266, 212 282',
        hideFromStep: 3
      },
      {
        step: 0,
        kind: 'guide',
        d: 'M 142 32 C 138 100, 168 164, 182 222 M 262 32 C 254 100, 238 164, 216 222',
        hideFromStep: 3
      },
      {
        step: 0,
        kind: 'ink',
        d: 'M 144 26 Q 162 42 152 58 M 260 26 Q 242 42 250 58'
      },
      // 8 interlocking teardrop/Y braid segments tapering gracefully toward the bow
      {
        step: 0,
        kind: 'ink',
        d: 'M 152 38 C 174 30, 198 44, 204 72 C 180 84, 152 78, 144 58 C 142 48, 146 42, 152 38 Z'
      },
      {
        step: 0,
        kind: 'ink',
        d: 'M 250 48 C 228 42, 204 56, 196 86 C 220 98, 246 92, 254 72 C 256 60, 254 52, 250 48 Z'
      },
      {
        step: 0,
        kind: 'ink',
        d: 'M 148 78 C 172 72, 196 86, 204 114 C 182 126, 156 120, 148 100 C 144 90, 146 82, 148 78 Z'
      },
      {
        step: 0,
        kind: 'ink',
        d: 'M 248 92 C 226 86, 204 100, 198 128 C 220 138, 244 132, 250 114 C 252 104, 250 96, 248 92 Z'
      },
      {
        step: 0,
        kind: 'ink',
        d: 'M 158 122 C 180 116, 202 128, 208 154 C 188 164, 166 160, 158 142 C 154 134, 156 126, 158 122 Z'
      },
      {
        step: 0,
        kind: 'ink',
        d: 'M 244 136 C 224 132, 204 144, 198 170 C 218 178, 238 174, 244 156 C 246 148, 246 140, 244 136 Z'
      },
      {
        step: 0,
        kind: 'ink',
        d: 'M 168 164 C 186 158, 204 170, 208 194 C 190 202, 172 198, 166 182 C 164 174, 166 168, 168 164 Z'
      },
      {
        step: 0,
        kind: 'ink',
        d: 'M 232 178 C 216 174, 202 184, 196 208 C 212 214, 228 210, 234 196 C 236 188, 234 182, 232 178 Z'
      },
      // Cute ribbon bow & silky tapered tail
      {
        step: 0,
        kind: 'ink',
        d: 'M 192 216 C 170 202, 162 224, 184 226 C 190 226, 193 222, 193 220 M 204 216 C 226 202, 234 224, 212 226 C 206 226, 203 222, 203 220 M 193 224 Q 178 242 168 254 M 203 224 Q 218 242 228 254',
        fill: '#fffdf8',
        strokeWidth: 2
      },
      {
        step: 0,
        kind: 'ink',
        d: circlePath(198, 218, 5.5),
        fill: '#fffdf8',
        strokeWidth: 2
      },
      {
        step: 0,
        kind: 'ink',
        d: 'M 186 224 C 178 246, 188 268, 214 282 C 218 264, 216 244, 210 224'
      },
      // Step 1: soft braid volume shading + deep occlusion triangles tucked inside every crossing
      {
        step: 1,
        kind: 'shade',
        d: 'M 152 38 C 174 30, 198 44, 204 72 C 180 84, 152 78, 144 58 Z M 250 48 C 228 42, 204 56, 196 86 C 220 98, 246 92, 254 72 Z M 148 78 C 172 72, 196 86, 204 114 C 182 126, 156 120, 148 100 Z M 248 92 C 226 86, 204 100, 198 128 C 220 138, 244 132, 250 114 Z M 158 122 C 180 116, 202 128, 208 154 C 188 164, 166 160, 158 142 Z M 244 136 C 224 132, 204 144, 198 170 C 218 178, 238 174, 244 156 Z M 168 164 C 186 158, 204 170, 208 194 C 190 202, 172 198, 166 182 Z M 232 178 C 216 174, 202 184, 196 208 C 212 214, 228 210, 234 196 Z',
        fill: 'url(#g-lr-soft)',
        opacity: 0.48
      },
      {
        step: 1,
        kind: 'shade',
        d: 'M 188 64 L 208 72 L 196 90 L 180 80 Z M 190 106 L 208 114 L 198 132 L 182 122 Z M 192 146 L 210 154 L 198 172 L 184 162 Z M 192 186 L 210 194 L 198 210 L 184 202 Z',
        fill: '#0f172a',
        opacity: 0.78,
        soft: true
      },
      {
        step: 1,
        kind: 'shade',
        d: 'M 186 226 L 210 226 C 214 246, 216 264, 214 280 C 190 266, 180 246, 186 226 Z',
        fill: 'url(#g-tb-soft)',
        opacity: 0.68
      },
      // Step 2: directional tension strands + woven little blossoms, leaves & star charms (on top of shadows!)
      {
        step: 2,
        kind: 'detail',
        d: 'M 152 48 Q 176 46 196 68 M 150 60 Q 174 62 192 76 M 248 60 Q 224 62 204 82 M 246 72 Q 224 76 206 90 M 154 90 Q 178 90 196 110 M 154 102 Q 176 104 194 118 M 244 104 Q 222 106 204 124 M 164 134 Q 186 134 202 150 M 240 148 Q 220 150 204 166 M 172 174 Q 190 176 204 190 M 226 188 Q 212 190 202 204 M 194 232 Q 194 256 208 274 M 204 230 Q 208 252 212 272',
        strokeWidth: 1.3,
        opacity: 0.76
      },
      // Woven blossoms (3 five-petal flowers with crisp paper-white petals & dark centers)
      {
        step: 2,
        kind: 'ink',
        d: 'M 212 72 Q 224 64 228 70 Q 222 76 212 74 M 192 84 Q 180 90 176 84 Q 184 78 192 82 M 152 140 Q 140 134 138 142 Q 144 146 152 144',
        fill: '#e2e8f0',
        strokeWidth: 1.4
      },
      {
        step: 2,
        kind: 'ink',
        d: 'M 202 68 C 208 60, 216 68, 208 75 C 218 76, 216 86, 206 83 C 208 92, 196 92, 198 83 C 188 86, 186 76, 196 75 C 188 68, 196 60, 202 68 Z',
        fill: '#fffdf8',
        strokeWidth: 1.7
      },
      {
        step: 2,
        kind: 'ink',
        d: 'M 162 137 C 167 130, 174 137, 168 143 C 176 144, 174 153, 166 150 C 167 158, 157 158, 158 150 C 150 153, 148 144, 156 143 C 150 137, 157 130, 162 137 Z',
        fill: '#fffdf8',
        strokeWidth: 1.65
      },
      {
        step: 2,
        kind: 'ink',
        d: 'M 232 175 C 236 169, 242 175, 237 180 C 244 181, 242 188, 235 186 C 236 193, 228 193, 229 186 C 222 188, 220 181, 227 180 C 222 175, 228 169, 232 175 Z',
        fill: '#fffdf8',
        strokeWidth: 1.6
      },
      {
        step: 2,
        kind: 'detail',
        d: `${circlePath(202, 78, 3.1)} ${circlePath(162, 146, 2.7)} ${circlePath(232, 182, 2.4)}`,
        fill: '#334155',
        strokeWidth: 0.7
      },
      // Two woven little star charms
      {
        step: 2,
        kind: 'ink',
        d: 'M 242 106 Q 242 114 250 114 Q 242 114 242 122 Q 242 114 234 114 Q 242 114 242 106 Z M 174 191 Q 174 198 181 198 Q 174 198 174 205 Q 174 198 167 198 Q 174 198 174 191 Z',
        fill: '#fffdf8',
        strokeWidth: 1.5
      },
      // Step 3: ridge highlights + romantic loose curly tendrils + floating magical sparkles
      {
        step: 3,
        kind: 'highlight',
        d: 'M 158 46 Q 174 42 188 52 M 216 58 Q 232 54 244 64 M 158 88 Q 174 84 188 94 M 214 100 Q 230 96 240 106 M 176 130 Q 188 128 198 136 M 214 144 Q 228 140 238 150 M 176 172 Q 188 168 198 176',
        strokeWidth: 4.2,
        opacity: 0.88,
        soft: true
      },
      {
        step: 3,
        kind: 'detail',
        d: 'M 144 68 C 118 88, 120 116, 138 134 C 128 152, 114 168, 132 186 M 256 76 C 280 98, 276 128, 256 146 C 272 162, 274 184, 254 198 M 182 248 Q 166 266 178 280',
        strokeWidth: 1.15,
        opacity: 0.62
      },
      {
        step: 3,
        kind: 'detail',
        d: 'M 124 54 Q 124 60 130 60 Q 124 60 124 66 Q 124 60 118 60 Q 124 60 124 54 Z M 278 66 Q 278 72 284 72 Q 278 72 278 78 Q 278 72 272 72 Q 278 72 278 66 Z M 266 226 Q 266 231 271 231 Q 266 231 266 236 Q 266 231 261 231 Q 266 231 266 226 Z',
        fill: '#ffffff',
        strokeWidth: 1.1,
        opacity: 0.88
      }
    ]
  }
];
