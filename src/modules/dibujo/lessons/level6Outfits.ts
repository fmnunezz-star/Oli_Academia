import type { DrawingLesson } from '../types';
import { circlePath, ellipsePath } from './svgHelpers';

export const LEVEL_6_LESSONS: DrawingLesson[] = [
  {
    id: 'n6-vestido-princesa-anime',
    levelId: 'nivel-6',
    order: 21,
    title: 'Vestido Mágico con Volados y Moño Gigante',
    subtitle: 'Cintura ceñida, falda campana en capas, ondas con ritmo y moño anime',
    emoji: '🎀',
    category: 'outfits',
    difficulty: 'Avanzado',
    durationMinutes: 14,
    materials: ['Lápices HB, 2B y 4B', 'Difumino o algodón', 'Goma moldeable', 'Hoja de dibujo'],
    steps: [
      {
        title: 'Silueta reloj de arena',
        instruction: 'Con HB trazá el eje, el corsé angosto, la campana y los arcos guía.',
        tip: 'Cintura finita y falda ancha crean el efecto princesa.',
        action: 'suave'
      },
      {
        title: 'Corsé escote corazón',
        instruction: 'Con 2B dibujá los breteles y el corsé con escote corazón.',
        action: 'normal'
      },
      {
        title: 'Mangas globo y cintura',
        instruction: 'Sumá las dos mangas globo redondeadas y la banda de la cintura.',
        action: 'normal'
      },
      {
        title: 'Volados en tres pisos',
        instruction: 'Dibujá las tres capas de la falda con bordes ondulados suaves.',
        tip: 'Ondas más apretadas a los costados simulan giro 3D.',
        action: 'normal'
      },
      {
        title: 'Cintas del moño',
        instruction: 'Trazá las dos cintas cayendo con movimiento desde la cintura.',
        action: 'normal'
      },
      {
        title: 'Moño gigante central',
        instruction: 'Dibujá los dos lazos gorditos del moño y el nudo en el centro.',
        action: 'normal'
      },
      {
        title: 'Sombras bajo cada capa',
        instruction: 'Con 4B oscurecé debajo del moño y de cada piso de volados.',
        tip: 'La sombra pegada bajo cada volado hace flotar las capas.',
        action: 'firme'
      },
      {
        title: 'Pliegues y perla central',
        instruction: 'Trazá los pliegues radiales de la tela y la perla en el pecho.',
        action: 'normal'
      },
      {
        title: 'Brillos de satén',
        instruction: 'Borrá las guías y levantá luces en las crestas, lazos y mangas.',
        action: 'goma'
      },
      {
        title: 'Destellos mágicos ✨',
        instruction: 'Agregá brillitos estelares alrededor del vestido para darle magia.',
        action: 'normal'
      }
    ],
    strokes: [
      // Step 0: hourglass proportions & bell-skirt guides
      { step: 0, kind: 'guide', d: 'M 200 24 L 200 282 M 154 114 L 246 114', hideFromStep: 8 },
      { step: 0, kind: 'guide', d: 'M 164 56 L 236 56 L 226 114 L 174 114 Z', hideFromStep: 8 },
      { step: 0, kind: 'guide', d: 'M 174 114 Q 112 162 76 264 Q 200 284 324 264 Q 288 162 226 114', hideFromStep: 8 },
      { step: 0, kind: 'guide', d: 'M 118 170 Q 200 184 282 170 M 94 220 Q 200 236 306 220', hideFromStep: 8 },
      // Step 1: straps & sweetheart bodice
      { step: 1, kind: 'ink', d: 'M 170 54 L 166 34 M 230 54 L 234 34', strokeWidth: 2 },
      { step: 1, kind: 'ink', d: 'M 164 56 Q 182 44 200 66 Q 218 44 236 56 Q 232 86 226 112 Q 200 122 174 112 Q 168 86 164 56 Z' },
      // Step 2: puff sleeves & waist sash
      { step: 2, kind: 'ink', d: 'M 164 56 Q 134 46 126 74 Q 130 96 156 90 Q 164 84 166 72' },
      { step: 2, kind: 'ink', d: 'M 236 56 Q 266 46 274 74 Q 270 96 244 90 Q 236 84 234 72' },
      { step: 2, kind: 'ink', d: 'M 172 108 Q 200 118 228 108 L 228 122 Q 200 132 172 122 Z' },
      // Step 3: 3 ruffled bell-skirt tiers
      { step: 3, kind: 'ink', d: 'M 172 122 Q 136 142 118 170 Q 134 184 150 172 Q 168 188 184 174 Q 200 190 216 174 Q 232 188 250 172 Q 266 184 282 170 Q 264 142 228 122' },
      { step: 3, kind: 'ink', d: 'M 126 178 Q 106 198 94 220 Q 112 234 130 222 Q 148 238 166 224 Q 184 240 200 226 Q 216 240 234 224 Q 252 238 270 222 Q 288 234 306 220 Q 294 198 274 178' },
      { step: 3, kind: 'ink', d: 'M 102 228 Q 86 246 74 264 Q 92 278 110 264 Q 128 280 146 266 Q 164 282 182 268 Q 200 282 218 268 Q 236 282 254 266 Q 272 280 290 264 Q 308 278 326 264 Q 314 246 298 228' },
      // Step 4: giant bow ribbon tails
      { step: 4, kind: 'ink', d: 'M 194 124 Q 174 148 162 174 L 176 166 L 184 178 Q 192 152 198 128 Z', fill: '#fcfaf5' },
      { step: 4, kind: 'ink', d: 'M 206 124 Q 226 148 238 174 L 224 166 L 216 178 Q 208 152 202 128 Z', fill: '#fcfaf5' },
      // Step 5: giant kawaii ribbon bow loops & knot
      { step: 5, kind: 'ink', d: 'M 194 114 C 166 90, 134 98, 140 124 C 144 142, 174 138, 194 124 Z', fill: '#fcfaf5' },
      { step: 5, kind: 'ink', d: 'M 206 114 C 234 90, 266 98, 260 124 C 256 142, 226 138, 206 124 Z', fill: '#fcfaf5' },
      { step: 5, kind: 'ink', d: 'M 192 110 Q 200 106 208 110 L 208 126 Q 200 130 192 126 Z', fill: '#fcfaf5' },
      // Step 6: soft volume shading & cast shadows under each ruffle tier
      { step: 6, kind: 'shade', d: 'M 164 56 Q 182 44 200 66 Q 218 44 236 56 Q 232 86 226 112 Q 200 122 174 112 Q 168 86 164 56 Z', fill: 'url(#g-lr-soft)', opacity: 0.38 },
      { step: 6, kind: 'shade', d: 'M 126 178 Q 144 190 162 182 Q 182 194 200 186 Q 218 194 238 182 Q 256 190 274 178 L 284 194 Q 200 206 116 194 Z', fill: '#0f172a', opacity: 0.56, soft: true },
      { step: 6, kind: 'shade', d: 'M 102 228 Q 124 242 146 232 Q 174 246 200 234 Q 226 246 254 232 Q 276 242 298 228 L 308 244 Q 200 258 92 244 Z', fill: '#0f172a', opacity: 0.56, soft: true },
      { step: 6, kind: 'shade', d: 'M 142 126 Q 170 144 200 138 Q 230 144 258 126 Q 248 148 200 148 Q 152 148 142 126 Z', fill: '#1e293b', opacity: 0.52, soft: true },
      { step: 6, kind: 'shade', d: 'M 220 126 Q 270 156 320 264 L 250 268 Q 230 194 208 134 Z', fill: 'url(#g-lr-soft)', opacity: 0.34, soft: true },
      // Step 7: radial fold creases & bodice pearl gem
      { step: 7, kind: 'detail', d: 'M 180 62 L 184 106 M 220 62 L 216 106 M 190 118 Q 170 112 154 118 M 190 122 Q 172 124 156 128 M 210 118 Q 230 112 246 118 M 210 122 Q 228 124 244 128', strokeWidth: 1.25, opacity: 0.72 },
      { step: 7, kind: 'detail', d: 'M 150 172 Q 158 152 174 134 M 250 172 Q 242 152 226 134 M 130 222 Q 140 202 148 188 M 166 224 Q 172 204 178 190 M 234 224 Q 228 204 222 190 M 270 222 Q 260 202 252 188 M 110 264 Q 118 248 126 238 M 146 266 Q 152 250 158 240 M 182 268 Q 186 252 190 242 M 218 268 Q 214 252 210 242 M 254 266 Q 248 250 242 240 M 290 264 Q 282 248 274 238', strokeWidth: 1.3, opacity: 0.65 },
      { step: 7, kind: 'ink', d: circlePath(200, 74, 5), fill: '#fcfaf5', strokeWidth: 1.6 },
      // Step 8: satin crest highlights
      { step: 8, kind: 'highlight', d: 'M 140 64 Q 148 56 158 62 M 242 62 Q 252 56 260 64 M 176 66 Q 184 74 182 96', strokeWidth: 4.5, opacity: 0.88, soft: true },
      { step: 8, kind: 'highlight', d: 'M 150 110 Q 166 102 182 110 M 218 110 Q 234 102 250 110', strokeWidth: 4.5, opacity: 0.9, soft: true },
      { step: 8, kind: 'highlight', d: 'M 126 168 Q 134 176 142 168 M 160 172 Q 168 180 176 172 M 192 174 Q 200 182 208 174 M 224 172 Q 232 180 240 172 M 104 218 Q 112 226 122 218 M 140 222 Q 148 230 158 222 M 176 224 Q 184 232 194 224 M 210 224 Q 218 232 228 224 M 84 260 Q 94 270 104 260 M 120 264 Q 130 272 140 264 M 156 266 Q 166 274 176 266 M 192 268 Q 200 276 208 268', strokeWidth: 3.6, opacity: 0.85, soft: true },
      // Step 9: magical sparkles
      { step: 9, kind: 'detail', d: 'M 86 78 L 86 92 M 79 85 L 93 85 M 316 112 L 316 128 M 308 120 L 324 120 M 64 176 L 64 188 M 58 182 L 70 182 M 334 196 L 334 206 M 329 201 L 339 201', strokeWidth: 1.3, opacity: 0.65 }
    ]
  },
  {
    id: 'n6-outfit-streetwear-roblox',
    levelId: 'nivel-6',
    order: 22,
    title: 'Look Streetwear Roblox (Buzo Oversize y Cargo)',
    subtitle: 'Pliegues en codos y cintura, bolsillo canguro, cargos anchos y zapatillas chunky',
    emoji: '🧥',
    category: 'outfits',
    difficulty: 'Avanzado',
    durationMinutes: 13,
    materials: ['Lápices HB, 2B y 4B', 'Difumino', 'Goma moldeable', 'Hoja de dibujo'],
    steps: [
      {
        title: 'Bloques oversize',
        instruction: 'Con HB encajá el eje, el buzo ancho, las mangas y los cargos.',
        tip: 'Los hombros caídos hacen que el buzo se vea oversize.',
        action: 'suave'
      },
      {
        title: 'Capucha y mangas caídas',
        instruction: 'Con 2B dibujá la capucha holgada y ambas mangas amplias.',
        action: 'normal'
      },
      {
        title: 'Cuerpo y cintura del buzo',
        instruction: 'Cerrá los costados sueltos del buzo y la banda elástica inferior.',
        action: 'normal'
      },
      {
        title: 'Bolsillo canguro y parche',
        instruction: 'Sumá el bolsillo canguro, los cordones y la estrellita del pecho.',
        action: 'normal'
      },
      {
        title: 'Pantalón cargo ancho',
        instruction: 'Trazá la silueta bien holgada de las dos piernas del pantalón.',
        action: 'normal'
      },
      {
        title: 'Bolsillos 3D y cadena',
        instruction: 'Dibujá los bolsillos cargo con tapa a los costados y la cadena.',
        tip: 'Sacar los bolsillos un poco hacia afuera da volumen 3D.',
        action: 'normal'
      },
      {
        title: 'Zapatillas chunky',
        instruction: 'Completá abajo con las zapatillas y sus suelas bien gruesas.',
        action: 'normal'
      },
      {
        title: 'Sombras del buzo',
        instruction: 'Con 4B oscurecé adentro de la capucha, un costado y bajo el bolsillo.',
        action: 'firme'
      },
      {
        title: 'Sombras del pantalón',
        instruction: 'Sombreá bajo las tapas cargo, la cintura y entre las piernas.',
        action: 'firme'
      },
      {
        title: 'Pliegues y cordones',
        instruction: 'Trazá arrugas en codos y tobillos, las costillas del elástico y cordones.',
        tip: 'La tela gruesa hace pocos pliegues, pero bien marcados.',
        action: 'firme'
      },
      {
        title: 'Brillos y pespuntes',
        instruction: 'Borrá las guías, levantá luces en suelas y hombros y sumá pespuntes.',
        action: 'goma'
      }
    ],
    strokes: [
      // Step 0: oversized hoodie & cargo blocks
      { step: 0, kind: 'guide', d: 'M 200 22 L 200 282', hideFromStep: 10 },
      { step: 0, kind: 'guide', d: 'M 126 56 L 274 56 L 266 160 L 134 160 Z', hideFromStep: 10 },
      { step: 0, kind: 'guide', d: 'M 126 56 L 84 148 L 118 156 L 136 102 M 274 56 L 316 148 L 282 156 L 264 102', hideFromStep: 10 },
      { step: 0, kind: 'guide', d: 'M 134 160 L 122 250 L 194 250 L 198 182 M 266 160 L 278 250 L 206 250 L 202 182', hideFromStep: 10 },
      // Step 1: hood & dropped oversized sleeves
      { step: 1, kind: 'ink', d: 'M 160 54 Q 152 28 200 26 Q 248 28 240 54 Q 200 72 160 54 Z' },
      { step: 1, kind: 'ink', d: 'M 174 48 Q 200 62 226 48', strokeWidth: 1.8 },
      { step: 1, kind: 'ink', d: 'M 160 54 Q 124 56 110 82 Q 96 108 88 144 Q 86 154 96 156 L 116 154 Q 124 128 134 104' },
      { step: 1, kind: 'ink', d: 'M 240 54 Q 276 56 290 82 Q 304 108 312 144 Q 314 154 304 156 L 284 154 Q 276 128 266 104' },
      // Step 2: hoodie body & ribbed hem
      { step: 2, kind: 'ink', d: 'M 134 104 Q 130 132 134 150 Q 200 160 266 150 Q 270 132 266 104' },
      { step: 2, kind: 'ink', d: 'M 134 150 L 136 162 Q 200 170 264 162 L 266 150' },
      // Step 3: kangaroo pocket, drawstrings & chest star patch
      { step: 3, kind: 'ink', d: 'M 164 114 L 236 114 L 244 146 Q 200 152 156 146 Z' },
      { step: 3, kind: 'ink', d: 'M 188 64 Q 184 86 186 102 M 212 64 Q 216 86 214 102', strokeWidth: 1.8 },
      { step: 3, kind: 'ink', d: 'M 152 78 L 155 85 L 162 85 L 156 89 L 158 96 L 152 92 L 146 96 L 148 89 L 142 85 L 149 85 Z', strokeWidth: 1.4 },
      // Step 4: baggy cargo pants silhouette
      { step: 4, kind: 'ink', d: 'M 136 162 Q 128 196 122 238 Q 124 248 138 250 L 184 250 Q 194 246 194 236 L 198 186 L 202 186 L 206 236 Q 206 246 216 250 L 262 250 Q 276 248 278 238 Q 272 196 264 162' },
      // Step 5: 3D cargo pockets jutting out with flaps & chain
      { step: 5, kind: 'ink', d: 'M 122 192 L 150 196 L 148 228 L 120 224 Z', fill: '#fcfaf5' },
      { step: 5, kind: 'ink', d: 'M 120 190 L 152 194 L 150 204 L 120 200 Z', fill: '#fcfaf5' },
      { step: 5, kind: 'ink', d: 'M 278 192 L 250 196 L 252 228 L 280 224 Z', fill: '#fcfaf5' },
      { step: 5, kind: 'ink', d: 'M 280 190 L 248 194 L 250 204 L 280 200 Z', fill: '#fcfaf5' },
      { step: 5, kind: 'ink', d: 'M 244 164 Q 256 178 250 194', strokeWidth: 1.8 },
      // Step 6: Chunky Roblox platform sneakers
      { step: 6, kind: 'ink', d: 'M 134 250 Q 114 254 112 268 L 184 268 Q 186 258 180 250' },
      { step: 6, kind: 'ink', d: 'M 110 268 L 186 268 Q 188 278 176 280 L 118 280 Q 108 278 110 268 Z', fill: '#fcfaf5' },
      { step: 6, kind: 'ink', d: 'M 266 250 Q 286 254 288 268 L 216 268 Q 214 258 220 250' },
      { step: 6, kind: 'ink', d: 'M 290 268 L 214 268 Q 212 278 224 280 L 282 280 Q 292 278 290 268 Z', fill: '#fcfaf5' },
      // Step 7: hoodie depth shading
      { step: 7, kind: 'shade', d: 'M 168 46 Q 200 34 232 46 Q 200 66 168 46 Z', fill: '#0f172a', opacity: 0.62, soft: true },
      { step: 7, kind: 'shade', d: 'M 218 58 Q 268 62 290 82 L 308 152 L 284 154 L 266 104 L 266 150 L 222 154 Z', fill: 'url(#g-lr-soft)', opacity: 0.36, soft: true },
      { step: 7, kind: 'shade', d: 'M 156 146 Q 200 154 244 146 L 246 156 Q 200 162 154 156 Z', fill: '#1e293b', opacity: 0.5, soft: true },
      // Step 8: cargo pants cast shadows
      { step: 8, kind: 'shade', d: 'M 122 200 L 150 204 L 148 212 L 122 208 Z M 278 200 L 250 204 L 252 212 L 278 208 Z', fill: '#0f172a', opacity: 0.62, soft: true },
      { step: 8, kind: 'shade', d: 'M 186 168 L 214 168 L 212 246 L 204 246 L 200 186 L 196 246 L 188 246 Z', fill: '#1e293b', opacity: 0.45, soft: true },
      { step: 8, kind: 'shade', d: 'M 136 162 Q 200 172 264 162 L 266 176 Q 200 184 134 176 Z', fill: '#0f172a', opacity: 0.48, soft: true },
      // Step 9: Elbow, waist, and bunched cargo knee/ankle folds + cuff ribbing & laces
      { step: 9, kind: 'detail', d: 'M 102 112 Q 116 118 126 110 M 96 128 Q 112 134 122 128 M 298 112 Q 284 118 274 110 M 304 128 Q 288 134 278 128', strokeWidth: 1.5, opacity: 0.78 },
      { step: 9, kind: 'detail', d: 'M 140 138 Q 152 146 158 140 M 260 138 Q 248 146 242 140 M 136 226 Q 160 236 184 228 M 142 240 Q 162 246 180 240 M 264 226 Q 240 236 216 228 M 258 240 Q 238 246 220 240', strokeWidth: 1.45, opacity: 0.74 },
      { step: 9, kind: 'detail', d: 'M 148 154 L 148 164 M 168 156 L 168 166 M 188 158 L 188 168 M 212 158 L 212 168 M 232 156 L 232 166 M 252 154 L 252 164', strokeWidth: 1.1, opacity: 0.55 },
      { step: 9, kind: 'detail', d: 'M 90 144 Q 104 148 118 144 M 310 144 Q 296 148 282 144 M 130 258 L 146 258 M 136 263 L 152 263 M 270 258 L 254 258 M 264 263 L 248 263', strokeWidth: 1.3, opacity: 0.72 },
      // Step 10: crisp streetwear topstitch & kneaded-eraser highlights
      { step: 10, kind: 'highlight', d: 'M 128 64 Q 146 58 164 60 M 176 36 Q 200 30 224 36 M 168 120 L 232 120', strokeWidth: 4.5, opacity: 0.86, soft: true },
      { step: 10, kind: 'highlight', d: 'M 148 184 L 144 218 M 252 184 L 256 218', strokeWidth: 4, opacity: 0.78, soft: true },
      { step: 10, kind: 'highlight', d: 'M 118 274 L 176 274 M 224 274 L 282 274', strokeWidth: 4, opacity: 0.94, soft: true },
      { step: 10, kind: 'detail', d: 'M 164 120 L 159 142 M 236 120 L 241 142 M 126 272 Q 144 276 164 272 M 274 272 Q 256 276 236 272', strokeWidth: 1.1, opacity: 0.55 }
    ]
  },
  {
    id: 'n6-alas-hada-magica',
    levelId: 'nivel-6',
    order: 23,
    title: 'Alas de Hada y Varita Estelar',
    subtitle: 'Simetría de alas de mariposa, venas de cristal, transparencias y brillo estelar',
    emoji: '🧚',
    category: 'outfits',
    difficulty: 'Avanzado',
    durationMinutes: 14,
    materials: ['Lápices HB, 2B y 4B', 'Difumino', 'Goma moldeable', 'Hoja de dibujo'],
    steps: [
      {
        title: 'Ejes de simetría',
        instruction: 'Con HB trazá el eje de las alas y la guía de la varita.',
        tip: 'Medí con el lápiz desde el eje para espejar ambos lados.',
        action: 'suave'
      },
      {
        title: 'Broche y alas superiores',
        instruction: 'Con 2B dibujá el broche central y las dos alas grandes en curva.',
        action: 'normal'
      },
      {
        title: 'Alas inferiores en gota',
        instruction: 'Sumá las dos alas inferiores espejadas con forma de gota suave.',
        action: 'normal'
      },
      {
        title: 'Venas de cristal',
        instruction: 'Trazá venas curvas como vitrales saliendo desde el broche central.',
        tip: 'Curvá siempre las venas acompañando el borde del ala.',
        action: 'normal'
      },
      {
        title: 'Mango y moño de varita',
        instruction: 'Dibujá el mango fino de la varita, su bolita final y el moñito.',
        action: 'normal'
      },
      {
        title: 'Estrella de cinco puntas',
        instruction: 'Coroná la varita con una estrella de cinco puntas y sus líneas guía.',
        action: 'normal'
      },
      {
        title: 'Sombras en las alas',
        instruction: 'Sombreá suave las cuatro alas y oscurecé cerca del broche central.',
        tip: 'Dejar claro el centro logra el efecto de ala traslúcida.',
        action: 'firme'
      },
      {
        title: 'Facetas 3D de la varita',
        instruction: 'Con 4B sombreá la mitad derecha de cada punta y el costado del mango.',
        action: 'firme'
      },
      {
        title: 'Brillos iridiscentes',
        instruction: 'Borrá las guías y levantá curvas de luz en alas, estrella y mango.',
        action: 'goma'
      },
      {
        title: 'Polvo de hadas ✨',
        instruction: 'Sumá destellos de luz y puntitos de polvo de hadas flotando.',
        action: 'normal'
      }
    ],
    strokes: [
      // Step 0: symmetry axes & wand circle guide
      { step: 0, kind: 'guide', d: 'M 174 34 L 174 270 M 46 94 L 302 94 M 84 212 L 264 212', hideFromStep: 8 },
      { step: 0, kind: 'guide', d: circlePath(328, 86, 34) + ' M 328 86 L 292 272', hideFromStep: 8 },
      // Step 1: central clasp & upper symmetrical wings (mirror x' = 348 - x)
      { step: 1, kind: 'ink', d: ellipsePath(174, 152, 7, 19), fill: '#fcfaf5' },
      { step: 1, kind: 'ink', d: 'M 168 142 C 142 74, 86 34, 52 54 C 38 66, 52 108, 78 134 C 98 152, 134 158, 168 156 Z' },
      { step: 1, kind: 'ink', d: 'M 180 142 C 206 74, 262 34, 296 54 C 310 66, 296 108, 270 134 C 250 152, 214 158, 180 156 Z' },
      // Step 2: lower symmetrical teardrop wings (mirror x' = 348 - x)
      { step: 2, kind: 'ink', d: 'M 168 158 C 134 166, 86 186, 88 224 C 90 256, 126 266, 146 244 C 160 228, 168 196, 170 166 Z' },
      { step: 2, kind: 'ink', d: 'M 180 158 C 214 166, 262 186, 260 224 C 258 256, 222 266, 202 244 C 188 228, 180 196, 178 166 Z' },
      // Step 3: delicate stained-glass wing veins
      { step: 3, kind: 'detail', d: 'M 166 146 C 134 108, 92 78, 58 64 M 166 150 C 128 128, 94 114, 66 108 M 166 154 C 134 146, 108 142, 86 138', strokeWidth: 1.4, opacity: 0.85 },
      { step: 3, kind: 'detail', d: 'M 182 146 C 214 108, 256 78, 290 64 M 182 150 C 220 128, 254 114, 282 108 M 182 154 C 214 146, 240 142, 262 138', strokeWidth: 1.4, opacity: 0.85 },
      { step: 3, kind: 'detail', d: 'M 142 120 Q 112 96 86 98 Q 92 126 124 134 Z M 206 120 Q 236 96 262 98 Q 256 126 224 134 Z', strokeWidth: 1.25, opacity: 0.78 },
      { step: 3, kind: 'detail', d: 'M 166 164 C 142 182, 114 202, 102 232 M 168 168 C 154 196, 140 220, 128 248 M 182 164 C 206 182, 234 202, 246 232 M 180 168 C 194 196, 208 220, 220 248', strokeWidth: 1.35, opacity: 0.82 },
      // Step 4: Star Wand shaft, pommel & bow
      { step: 4, kind: 'ink', d: 'M 320 116 L 290 264 L 296 266 L 326 118 Z', fill: '#fcfaf5' },
      { step: 4, kind: 'ink', d: circlePath(292, 268, 6), fill: '#fcfaf5' },
      { step: 4, kind: 'ink', d: 'M 316 124 C 296 114, 292 134, 314 134 Z M 326 126 C 346 118, 348 138, 326 136 Z', fill: '#fcfaf5', strokeWidth: 1.8 },
      // Step 5: 5-point star & facet guidelines
      { step: 5, kind: 'ink', d: 'M 328 52 L 336 75 L 360 76 L 341 90 L 348 114 L 328 100 L 308 114 L 315 90 L 296 76 L 320 75 Z', fill: '#fcfaf5' },
      { step: 5, kind: 'detail', d: 'M 328 86 L 328 52 M 328 86 L 360 76 M 328 86 L 348 114 M 328 86 L 308 114 M 328 86 L 296 76', strokeWidth: 1.15, opacity: 0.65 },
      // Step 6: translucent edge shading on fairy wings & clasp
      { step: 6, kind: 'shade', d: 'M 168 142 C 142 74, 86 34, 52 54 C 38 66, 52 108, 78 134 C 98 152, 134 158, 168 156 Z', fill: 'url(#g-tb-soft)', opacity: 0.36, soft: true },
      { step: 6, kind: 'shade', d: 'M 180 142 C 206 74, 262 34, 296 54 C 310 66, 296 108, 270 134 C 250 152, 214 158, 180 156 Z', fill: 'url(#g-tb-soft)', opacity: 0.36, soft: true },
      { step: 6, kind: 'shade', d: 'M 168 158 C 134 166, 86 186, 88 224 C 90 256, 126 266, 146 244 C 160 228, 168 196, 170 166 Z', fill: '#475569', opacity: 0.24, soft: true },
      { step: 6, kind: 'shade', d: 'M 180 158 C 214 166, 262 186, 260 224 C 258 256, 222 266, 202 244 C 188 228, 180 196, 178 166 Z', fill: '#475569', opacity: 0.24, soft: true },
      { step: 6, kind: 'shade', d: 'M 164 134 Q 174 128 184 134 L 184 170 Q 174 176 164 170 Z', fill: '#1e293b', opacity: 0.45, soft: true },
      // Step 7: 3D star facets & shaft shading
      { step: 7, kind: 'shade', d: 'M 328 86 L 360 76 L 341 90 Z M 328 86 L 348 114 L 328 100 Z M 328 86 L 328 52 L 336 75 Z', fill: '#334155', opacity: 0.48 },
      { step: 7, kind: 'shade', d: 'M 323 118 L 293 265 L 296 266 L 326 118 Z', fill: '#1e293b', opacity: 0.45 },
      // Step 8: iridescent eraser highlights
      { step: 8, kind: 'highlight', d: 'M 72 72 Q 108 82 146 124 M 276 72 Q 240 82 202 124 M 88 124 Q 118 134 152 146 M 260 124 Q 230 134 196 146', strokeWidth: 5.5, opacity: 0.9, soft: true },
      { step: 8, kind: 'highlight', d: 'M 110 224 Q 126 196 154 176 M 238 224 Q 222 196 194 176', strokeWidth: 5, opacity: 0.86, soft: true },
      { step: 8, kind: 'highlight', d: circlePath(328, 86, 12), fill: '#ffffff', opacity: 0.85, soft: true },
      { step: 8, kind: 'highlight', d: 'M 321 124 L 292 256', strokeWidth: 2.2, opacity: 0.9 },
      // Step 9: magical stardust glow
      { step: 9, kind: 'detail', d: 'M 282 42 L 282 54 M 276 48 L 288 48 M 364 46 L 364 58 M 358 52 L 370 52 M 362 126 L 362 138 M 356 132 L 368 132 M 266 152 L 266 162 M 261 157 L 271 157 M 64 216 L 64 226 M 59 221 L 69 221', strokeWidth: 1.35, opacity: 0.72 },
      { step: 9, kind: 'detail', d: circlePath(292, 146, 2.2) + ' ' + circlePath(276, 174, 1.8) + ' ' + circlePath(354, 154, 2) + ' ' + circlePath(70, 178, 2), fill: '#334155', strokeWidth: 0.5, opacity: 0.55 }
    ]
  },
  {
    id: 'n6-mochila-accesorios-kawaii',
    levelId: 'nivel-6',
    order: 24,
    title: 'Accesorios Kawaii: Mochila Gatito y Auriculares',
    subtitle: 'Formas 3D redondeadas, cierres con profundidad, orejas de gatito y brillo glossy',
    emoji: '🎧',
    category: 'outfits',
    difficulty: 'Intermedio',
    durationMinutes: 12,
    materials: ['Lápices HB, 2B y 4B', 'Difumino', 'Goma moldeable', 'Hoja de dibujo'],
    steps: [
      {
        title: 'Guías 3D del set',
        instruction: 'Con HB encajá el volumen de la mochila y el arco de los auriculares.',
        action: 'suave'
      },
      {
        title: 'Cuerpo 3D de la mochila',
        instruction: 'Con 2B dibujá la manija, el frente redondeado y el costado lateral.',
        tip: 'Mostrar la franja lateral vuelve 3D la mochila al instante.',
        action: 'normal'
      },
      {
        title: 'Orejitas de la mochila',
        instruction: 'Sumá dos orejitas de gatito arriba y marcá su interior curvo.',
        action: 'normal'
      },
      {
        title: 'Bolsillo frontal y cierre',
        instruction: 'Dibujá el bolsillo delantero redondeado con su cierre y argolla.',
        action: 'normal'
      },
      {
        title: 'Cierre lateral y correa',
        instruction: 'Trazá el cierre envolviendo el costado, su tirador y la correa.',
        tip: 'Seguí la curva lateral para que el cierre abrace el volumen.',
        action: 'normal'
      },
      {
        title: 'Carita gatito (^ w ^)',
        instruction: 'Dibujá los ojitos felices, nariz, boquita, bigotes y rubor suave.',
        action: 'normal'
      },
      {
        title: 'Vincha y orejitas gamer',
        instruction: 'Trazá el arco doble de los auriculares y sus dos orejitas arriba.',
        action: 'normal'
      },
      {
        title: 'Almohadillas mullidas',
        instruction: 'Dibujá ambas copas ovaladas, las almohadillas internas y sus anillos.',
        action: 'normal'
      },
      {
        title: 'Sombras 3D de la mochila',
        instruction: 'Con 4B sombreá el costado lateral, bajo el bolsillo y el volumen.',
        action: 'firme'
      },
      {
        title: 'Sombras de apoyo',
        instruction: 'Sombreá el interior de la vincha, las almohadillas y la base en mesa.',
        tip: 'La sombra de apoyo evita que los objetos parezcan flotar.',
        action: 'firme'
      },
      {
        title: 'Corazón y detalles',
        instruction: 'Agregá el corazoncito en el bolsillo y los dientes del cierre.',
        action: 'normal'
      },
      {
        title: 'Brillos glossy y destellos',
        instruction: 'Borrá las guías, levantá brillos curvos y sumá dos destellos.',
        action: 'goma'
      }
    ],
    strokes: [
      // Step 0: 3D rounded backpack front+side guides & headphone arch guides
      { step: 0, kind: 'guide', d: 'M 66 122 C 66 64, 102 58, 136 58 C 186 58, 228 74, 228 128 L 230 228 C 230 256, 200 268, 136 268 C 82 268, 64 256, 64 228 Z', hideFromStep: 11 },
      { step: 0, kind: 'guide', d: 'M 136 56 L 136 268 M 82 172 L 190 172', hideFromStep: 11 },
      { step: 0, kind: 'guide', d: ellipsePath(308, 166, 48, 64) + ' ' + ellipsePath(268, 210, 18, 30) + ' ' + ellipsePath(348, 210, 18, 30), hideFromStep: 11 },
      // Step 1: Main 3D backpack body + handle + side depth gusset
      { step: 1, kind: 'ink', d: 'M 118 68 Q 134 38 154 68 M 125 68 Q 135 50 147 68' },
      { step: 1, kind: 'ink', d: 'M 68 122 C 66 72, 102 60, 136 60 C 170 60, 204 72, 204 122 L 208 232 C 208 258, 186 268, 136 268 C 86 268, 64 258, 64 232 Z' },
      { step: 1, kind: 'ink', d: 'M 164 64 C 202 68, 228 84, 228 128 L 232 224 C 232 248, 214 260, 192 264' },
      // Step 2: Cat ears on backpack
      { step: 2, kind: 'ink', d: 'M 78 86 Q 74 42 108 66', fill: '#fcfaf5' },
      { step: 2, kind: 'ink', d: 'M 164 66 Q 198 42 194 86', fill: '#fcfaf5' },
      { step: 2, kind: 'detail', d: 'M 84 80 Q 84 56 100 68 M 172 68 Q 188 56 188 80', strokeWidth: 1.4, opacity: 0.8 },
      // Step 3: Front pocket & front zipper
      { step: 3, kind: 'ink', d: 'M 84 196 Q 84 172 136 172 Q 188 172 188 196 L 190 236 Q 190 254 136 254 Q 82 254 82 236 Z', fill: '#fcfaf5' },
      { step: 3, kind: 'ink', d: 'M 92 184 Q 136 178 180 184', strokeWidth: 1.6 },
      { step: 3, kind: 'ink', d: circlePath(178, 191, 4.2), fill: '#fcfaf5', strokeWidth: 1.5 },
      // Step 4: Side wrapping zipper & peeking padded shoulder strap
      { step: 4, kind: 'ink', d: 'M 186 70 C 208 82, 218 104, 218 136 L 220 198', strokeWidth: 1.7 },
      { step: 4, kind: 'ink', d: circlePath(220, 204, 5), fill: '#fcfaf5', strokeWidth: 1.6 },
      { step: 4, kind: 'ink', d: 'M 66 138 Q 44 158 46 202 Q 48 234 66 244' },
      // Step 5: Kawaii cat face (^ w ^) & soft blush
      { step: 5, kind: 'ink', d: 'M 104 126 Q 112 116 120 126 M 152 126 Q 160 116 168 126', strokeWidth: 2.3 },
      { step: 5, kind: 'ink', d: 'M 132 132 L 140 132 L 136 136 Z', fill: '#1e293b', strokeWidth: 1.2 },
      { step: 5, kind: 'ink', d: 'M 126 140 Q 131 146 136 140 Q 141 146 146 140', strokeWidth: 1.9 },
      { step: 5, kind: 'detail', d: 'M 86 132 L 98 134 M 84 140 L 98 140 M 186 132 L 174 134 M 188 140 L 174 140', strokeWidth: 1.35, opacity: 0.78 },
      { step: 5, kind: 'shade', d: ellipsePath(106, 138, 8, 4.5) + ' ' + ellipsePath(166, 138, 8, 4.5), fill: '#64748b', opacity: 0.34, soft: true },
      // Step 6: Thick 3D headphone arch + cat ears on headphones
      { step: 6, kind: 'ink', d: 'M 262 186 C 254 126, 276 102, 308 102 C 340 102, 362 126, 354 186' },
      { step: 6, kind: 'ink', d: 'M 274 184 C 268 136, 284 116, 308 116 C 332 116, 348 136, 342 184' },
      { step: 6, kind: 'ink', d: 'M 272 116 Q 266 86 292 104', fill: '#fcfaf5' },
      { step: 6, kind: 'ink', d: 'M 344 116 Q 350 86 324 104', fill: '#fcfaf5' },
      { step: 6, kind: 'detail', d: 'M 276 112 Q 274 96 286 105 M 340 112 Q 342 96 330 105', strokeWidth: 1.3, opacity: 0.78 },
      // Step 7: Plush earcups & inner rings
      { step: 7, kind: 'ink', d: ellipsePath(268, 210, 18, 30), fill: '#fcfaf5' },
      { step: 7, kind: 'ink', d: 'M 278 184 C 292 190, 294 230, 278 236' },
      { step: 7, kind: 'ink', d: ellipsePath(348, 210, 18, 30), fill: '#fcfaf5' },
      { step: 7, kind: 'ink', d: 'M 338 184 C 324 190, 322 230, 338 236' },
      { step: 7, kind: 'detail', d: ellipsePath(264, 210, 10, 17) + ' ' + ellipsePath(352, 210, 10, 17), strokeWidth: 1.4, opacity: 0.78 },
      // Step 8: 3D backpack side depth shading, front pocket cast shadow & spherical volume
      { step: 8, kind: 'shade', d: 'M 164 64 C 202 68, 228 84, 228 128 L 232 224 C 232 248, 214 260, 192 264 L 208 232 L 204 122 C 204 88, 186 72, 164 64 Z', fill: 'url(#g-lr-soft)', opacity: 0.65, soft: true },
      { step: 8, kind: 'shade', d: 'M 84 236 Q 136 254 190 236 L 192 256 Q 136 266 80 254 Z', fill: '#0f172a', opacity: 0.45, soft: true },
      { step: 8, kind: 'shade', d: 'M 68 122 C 66 72, 102 60, 136 60 C 170 60, 204 72, 204 122 L 208 232 C 208 258, 186 268, 136 268 C 86 268, 64 258, 64 232 Z', fill: 'url(#g-sphere)', opacity: 0.24 },
      // Step 9: Headphone arch/earcup shading & grounded contact shadows
      { step: 9, kind: 'shade', d: 'M 274 184 C 268 136, 284 116, 308 116 C 332 116, 348 136, 342 184 L 348 184 C 354 132, 336 108, 308 108 C 280 108, 262 132, 268 184 Z', fill: '#334155', opacity: 0.42, soft: true },
      { step: 9, kind: 'shade', d: 'M 278 184 C 292 190, 294 230, 278 236 Z M 338 184 C 324 190, 322 230, 338 236 Z', fill: '#1e293b', opacity: 0.56, soft: true },
      { step: 9, kind: 'shade', d: ellipsePath(146, 274, 82, 8) + ' ' + ellipsePath(308, 246, 52, 7), fill: '#0f172a', opacity: 0.28, soft: true },
      // Step 10: Heart badge on front pocket & subtle zipper teeth
      { step: 10, kind: 'detail', d: 'M 136 212 C 132 204, 122 206, 124 214 C 126 220, 136 226, 136 226 C 136 226, 146 220, 148 214 C 150 206, 140 204, 136 212 Z', strokeWidth: 1.4, opacity: 0.75 },
      { step: 10, kind: 'detail', d: 'M 213 108 L 221 108 M 214 122 L 222 122 M 214 136 L 222 136 M 215 150 L 223 150 M 215 164 L 223 164', strokeWidth: 1.1, opacity: 0.65 },
      // Step 11: glossy specular highlights & sparkles
      { step: 11, kind: 'highlight', d: 'M 86 104 Q 98 76 132 72', strokeWidth: 5.5, opacity: 0.9, soft: true },
      { step: 11, kind: 'highlight', d: 'M 94 190 Q 116 178 148 180', strokeWidth: 4, opacity: 0.85, soft: true },
      { step: 11, kind: 'highlight', d: 'M 272 138 C 276 114, 294 106, 318 108', strokeWidth: 4.5, opacity: 0.92, soft: true },
      { step: 11, kind: 'highlight', d: 'M 260 196 Q 256 210 260 224 M 346 196 Q 342 210 346 224', strokeWidth: 3.2, opacity: 0.88, soft: true },
      { step: 11, kind: 'detail', d: 'M 238 78 L 238 90 M 232 84 L 244 84 M 52 96 L 52 106 M 47 101 L 57 101', strokeWidth: 1.25, opacity: 0.65 }
    ]
  }
];
