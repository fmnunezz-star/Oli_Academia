import type { DrawingLesson } from '../types';
import { circlePath, ellipsePath } from './svgHelpers';

export const LEVEL_3_LESSONS: DrawingLesson[] = [
  {
    id: 'n3-loomis-tres-cuartos',
    levelId: 'nivel-3',
    order: 9,
    title: 'Cabeza en vista 3/4 (Método Loomis)',
    subtitle: 'El ángulo más expresivo y favorito de retratistas',
    emoji: '🧭',
    category: 'angulos',
    difficulty: 'Intermedio',
    durationMinutes: 16,
    materials: ['Lápices HB, 2B y 4B', 'Hoja de dibujo', 'Goma'],
    steps: [
      {
        title: 'Esfera + óvalo lateral de la sien + cruz',
        instruction:
          'Con HB trazá la esfera craneal y adentro a la izquierda dibujá el óvalo del plano lateral (sien) con una cruz en su centro: el eje vertical marca la oreja y el horizontal las cejas.',
        tip: 'Cuanto más grande se ve el óvalo lateral, más girada está la cabeza.',
        action: 'suave'
      },
      {
        title: 'Línea central curva y línea de mandíbula',
        instruction:
          'Trazá la línea central del rostro curvándose sobre la derecha de la esfera y bajando recta hasta el mentón. Uní la parte baja del óvalo lateral con el mentón para formar la mandíbula.',
        tip: 'La mandíbula tiene un quiebre claro justo debajo de la oreja antes de ir hacia el mentón.',
        action: 'suave'
      },
      {
        title: 'Rasgos en perspectiva (el ojo lejano más angosto)',
        instruction:
          'Ubicá los rasgos siguiendo las líneas curvas: el ojo derecho (más lejano) se dibuja más angosto por perspectiva, la nariz sobresale de la línea central y la boca se acorta del lado lejano.',
        tip: 'Chequeá que el pómulo lejano haga una ligera curva hacia afuera al costado del ojo.',
        action: 'normal'
      },
      {
        title: 'Oreja, cuello y planos de sombra en el lado lateral',
        instruction:
          'Ubicá la oreja en el cuadrante inferior izquierdo del óvalo lateral, trazá el cuello y sombreá suavemente el plano lateral de la sien, bajo el pómulo y debajo de la mandíbula.',
        tip: 'Separar el plano frontal iluminado del plano lateral sombreado da realismo instantáneo.',
        action: 'firme'
      }
    ],
    strokes: [
      // Step 0: sphere + side temple oval + cross
      { step: 0, kind: 'guide', d: circlePath(192, 120, 68), hideFromStep: 3 },
      { step: 0, kind: 'guide', d: ellipsePath(158, 124, 34, 46), hideFromStep: 3 },
      { step: 0, kind: 'guide', d: 'M 158 78 L 158 170 M 124 124 L 260 124', hideFromStep: 3 },
      // Step 1: curved center axis + jaw silhouette
      { step: 1, kind: 'guide', d: 'M 226 58 Q 254 114 238 232', hideFromStep: 3 },
      { step: 1, kind: 'ink', d: 'M 142 162 Q 134 94 170 60 Q 216 42 246 78 Q 256 102 252 126 Q 262 146 254 164 Q 252 198 238 228 Q 214 236 184 214 L 156 192' },
      // Step 2: 3/4 perspective features (far eye narrower, nose projecting)
      { step: 2, kind: 'ink', d: 'M 196 122 Q 214 116 230 122 M 242 122 Q 252 117 258 122' },
      { step: 2, kind: 'ink', d: 'M 200 138 Q 214 130 227 138 Q 214 144 200 138 Z' },
      { step: 2, kind: 'ink', d: 'M 242 138 Q 250 131 257 137 Q 250 143 242 138 Z' },
      { step: 2, kind: 'detail', d: circlePath(215, 137, 4.2) + ' ' + circlePath(250, 137, 3.6), fill: '#0f172a' },
      { step: 2, kind: 'ink', d: 'M 238 134 L 254 166 Q 258 176 244 178 Q 234 179 228 174' },
      { step: 2, kind: 'ink', d: 'M 214 200 Q 236 204 250 198 M 222 194 Q 238 190 248 195 M 222 208 Q 236 213 246 206', strokeWidth: 1.7 },
      // Step 3: ear, neck + lateral plane chiaroscuro
      { step: 3, kind: 'ink', d: 'M 156 134 Q 140 138 142 162 Q 144 180 158 178' },
      { step: 3, kind: 'ink', d: 'M 148 190 L 146 274 M 214 232 L 220 274' },
      { step: 3, kind: 'shade', d: 'M 142 96 Q 162 84 186 108 L 194 186 L 184 214 L 154 190 Z', fill: '#64748b', opacity: 0.34, soft: true },
      { step: 3, kind: 'shade', d: 'M 152 192 L 184 214 Q 204 232 216 232 L 218 258 Q 176 250 148 228 Z', fill: '#334155', opacity: 0.48, soft: true },
      { step: 3, kind: 'shade', d: 'M 228 176 L 244 178 Q 236 188 226 184 Z', fill: '#334155', opacity: 0.45, soft: true }
    ]
  },
  {
    id: 'n3-perfil-realista',
    levelId: 'nivel-3',
    order: 10,
    title: 'Rostro de perfil realista',
    subtitle: 'Inclinación de frente, escalón de labios y línea de mandíbula',
    emoji: '👤',
    category: 'angulos',
    difficulty: 'Intermedio',
    durationMinutes: 15,
    materials: ['Lápices HB, 2B y 4B', 'Hoja de dibujo', 'Goma'],
    steps: [
      {
        title: 'Esfera craneal + vertical del perfil',
        instruction:
          'Trazá la esfera y una línea vertical suave rozando el borde derecho para el plano facial. Marcá los 3 tercios (cejas, base nasal y mentón).',
        tip: 'Observá que la parte trasera del cráneo se extiende bastante detrás de la oreja.',
        action: 'suave'
      },
      {
        title: 'Silueta anatómica: frente, puente, labios y mentón',
        instruction:
          'Trazá la curva sutil de la frente, la entradita del entrecejo, la diagonal de la nariz y el escalón de los labios (el superior sobresale apenas respecto al inferior) hasta el mentón.',
        tip: 'El ángulo entre la nariz, el labio superior y el mentón sigue una línea diagonal suave hacia atrás.',
        action: 'normal'
      },
      {
        title: 'Ojo de perfil, oreja y cuello inclinado',
        instruction:
          'De perfil el ojo tiene forma triangular (como un trocito de torta mirando a la derecha) con la córnea apenas curva. Ubicá la oreja justo detrás de la línea media y el cuello levemente inclinado hacia adelante.',
        tip: '¡El cuello humano nunca sube totalmente vertical como un tubo! Siempre tiene una leve inclinación.',
        action: 'normal'
      },
      {
        title: 'Sombreado de profundidad y limpieza',
        instruction:
          'Sombreá suavemente la cuenca ocular, debajo de la nariz, el labio superior y el triángulo de sombra bajo la mandíbula para dar volumen real.',
        tip: 'Borrá las guías de HB y reforzá solo los acentos clave con 4B.',
        action: 'firme'
      }
    ],
    strokes: [
      // Step 0: cranium sphere + profile vertical + thirds
      { step: 0, kind: 'guide', d: circlePath(184, 120, 68), hideFromStep: 3 },
      { step: 0, kind: 'guide', d: 'M 252 52 L 252 240 M 184 52 L 184 236', hideFromStep: 3 },
      { step: 0, kind: 'guide', d: 'M 140 120 L 274 120 M 140 176 L 274 176 M 180 232 L 260 232', hideFromStep: 3 },
      // Step 1: realistic profile contour
      { step: 1, kind: 'ink', d: 'M 122 152 Q 112 86 164 56 Q 218 42 246 74 Q 254 96 248 118 L 244 128 L 268 168 Q 272 178 256 180 L 250 182 L 258 194 L 246 198 L 254 206 Q 252 214 244 216 Q 250 228 242 234 Q 222 238 198 228 L 184 218' },
      // Step 2: side-view eye, brow, ear & tilted neck
      { step: 2, kind: 'ink', d: 'M 232 122 Q 244 118 252 124' },
      { step: 2, kind: 'ink', d: 'M 224 138 Q 238 131 246 138 Q 238 145 224 138 Z' },
      { step: 2, kind: 'detail', d: ellipsePath(243, 138, 2.5, 5.5), fill: '#0f172a' },
      { step: 2, kind: 'ink', d: 'M 176 134 Q 160 138 162 162 Q 166 180 180 178 Q 186 168 182 150' },
      { step: 2, kind: 'ink', d: 'M 134 174 Q 144 214 136 274 M 214 234 L 218 274' },
      { step: 2, kind: 'detail', d: 'M 234 198 L 246 198', strokeWidth: 2 },
      // Step 3: profile shading planes
      { step: 3, kind: 'shade', d: 'M 184 218 L 214 234 L 216 254 Q 180 248 156 226 Z', fill: '#334155', opacity: 0.48, soft: true },
      { step: 3, kind: 'shade', d: 'M 122 152 Q 134 194 174 214 L 168 182 L 154 136 Z', fill: '#64748b', opacity: 0.3, soft: true },
      { step: 3, kind: 'shade', d: 'M 222 126 L 248 126 L 242 146 L 222 142 Z', fill: '#475569', opacity: 0.25, soft: true },
      { step: 3, kind: 'shade', d: 'M 244 178 L 266 176 Q 256 188 244 184 Z', fill: '#334155', opacity: 0.42, soft: true }
    ]
  },
  {
    id: 'n3-claroscuro-rembrandt',
    levelId: 'nivel-3',
    order: 11,
    title: 'Claroscuro y luz Rembrandt en el rostro',
    subtitle: 'Planos de luz lateral, sombra del pómulo y triángulo luminoso',
    emoji: '🌗',
    category: 'angulos',
    difficulty: 'Avanzado',
    durationMinutes: 16,
    materials: ['Lápices HB, 2B, 4B y 6B', 'Difumino', 'Goma moldeable', 'Hoja de dibujo'],
    steps: [
      {
        title: 'Encaje de planos (Cabeza de Asaro simplificada)',
        instruction:
          'Con HB trazá el contorno de la cabeza y dividí el rostro en facetas/planos: frente, plano frontal de la mejilla, plano lateral del pómulo y lado derecho de la nariz.',
        tip: 'Pensar la cara como una escultura de planos te dice EXACTAMENTE dónde empieza la sombra.',
        action: 'suave'
      },
      {
        title: 'Separación de familias: luz vs. sombra',
        instruction:
          'Con luz viniendo desde arriba a la izquierda, bloqueá con un tono parejo (2B) TODA la mitad en sombra (lado derecho de la frente, sien, costado derecho de nariz y mejilla), dejando un triángulo de luz en el pómulo derecho.',
        tip: 'Ese triangulito de luz bajo el ojo sombreado se llama "Luz Rembrandt" y da un drama increíble.',
        action: 'normal'
      },
      {
        title: 'Sombra de núcleo, cuenca ocular y bajo el mentón (4B/6B)',
        instruction:
          'Oscurecé con 4B/6B la cuenca del ojo derecho, la sombra proyectada de la nariz hacia la mejilla derecha, el labio superior y la sombra fuerte sobre el cuello.',
        tip: 'No tengas miedo a los negros profundos: el contraste hace que las zonas claras brillen solas.',
        action: 'firme'
      },
      {
        title: 'Suavizar bordes y resaltar luces máximas',
        instruction:
          'Difuminá las transiciones de los planos curvos (frente y mejilla) y limpiá con goma moldeable la luz de la frente izquierda, el puente nasal y el triángulo Rembrandt.',
        tip: 'Borde duro en la sombra de la nariz; borde suave en la mejilla curva.',
        action: 'goma'
      }
    ],
    strokes: [
      // Step 0: planar head construction
      { step: 0, kind: 'ink', d: 'M 140 104 Q 144 48 200 48 Q 256 48 260 104 L 258 156 Q 252 194 232 218 Q 214 234 200 235 Q 186 234 168 218 Q 148 194 142 156 Z' },
      { step: 0, kind: 'ink', d: 'M 168 220 L 164 276 M 232 220 L 236 276' },
      { step: 0, kind: 'guide', d: 'M 200 50 L 200 234 M 156 118 L 244 118 M 208 122 L 222 174 L 258 156', hideFromStep: 3 },
      // Step 1: shadow family block + Rembrandt triangle reserved
      { step: 1, kind: 'shade', d: 'M 204 50 Q 254 54 259 104 L 258 156 Q 252 194 232 218 Q 214 234 200 235 L 204 186 L 216 176 L 206 122 Z', fill: '#475569', opacity: 0.52, soft: true },
      { step: 1, kind: 'ink', d: 'M 158 134 Q 174 126 188 134 Q 174 141 158 134 Z M 212 134 Q 226 126 242 134 Q 226 141 212 134 Z' },
      { step: 1, kind: 'ink', d: 'M 192 174 Q 200 180 212 174 M 180 200 Q 200 205 220 200' },
      // Step 2: deep 4B/6B core shadows, eye socket, nose cast shadow, neck
      { step: 2, kind: 'shade', d: 'M 206 120 L 248 122 L 246 146 L 210 144 Z', fill: '#0f172a', opacity: 0.62, soft: true },
      { step: 2, kind: 'shade', d: 'M 206 172 L 234 186 L 220 198 L 200 182 Z', fill: '#0f172a', opacity: 0.58, soft: true },
      { step: 2, kind: 'shade', d: 'M 168 220 Q 200 248 232 220 L 236 274 L 164 274 Z', fill: '#1e293b', opacity: 0.68, soft: true },
      { step: 2, kind: 'shade', d: 'M 180 198 Q 200 192 220 198 Q 200 206 180 198 Z', fill: '#0f172a', opacity: 0.55 },
      // Step 3: Rembrandt cheek triangle & key highlights lifted with eraser
      { step: 3, kind: 'highlight', d: 'M 218 148 L 244 150 L 228 172 Z', fill: '#ffffff', opacity: 0.85, soft: true },
      { step: 3, kind: 'highlight', d: 'M 164 78 Q 186 72 194 106 Q 170 108 158 96 Z', fill: '#ffffff', opacity: 0.82, soft: true },
      { step: 3, kind: 'highlight', d: 'M 196 130 L 196 170', strokeWidth: 5, opacity: 0.85, soft: true }
    ]
  },
  {
    id: 'n3-expresion-realista',
    levelId: 'nivel-3',
    order: 12,
    title: 'Sonrisa realista y músculos faciales',
    subtitle: 'Cómo se elevan las mejillas y cambia el ojo al sonreír de verdad',
    emoji: '😄',
    category: 'angulos',
    difficulty: 'Avanzado',
    durationMinutes: 15,
    materials: ['Lápices HB, 2B y 4B', 'Difumino', 'Goma moldeable', 'Hoja de dibujo'],
    steps: [
      {
        title: 'Base de expresión: mejillas altas y arco labial',
        instruction:
          'Con HB trazá el rostro con las mejillas ligeramente más anchas y elevadas. En una sonrisa genuina, los músculos tiran las comisuras hacia arriba y atrás.',
        tip: 'Una sonrisa solo de boca parece falsa: la magia está en cómo empuja el párpado inferior hacia arriba.',
        action: 'suave'
      },
      {
        title: 'Ojos sonrientes (párpado inferior recto/curvo)',
        instruction:
          'Dibujá los ojos un poquito más entrecerrados, con el párpado inferior levantado por la mejilla y suaves arruguitas de expresión en los extremos externos.',
        tip: 'Esas finitas "patas de gallo" suaves transmiten alegría auténtica.',
        action: 'normal'
      },
      {
        title: 'Boca abierta: dientes como un bloque suave',
        instruction:
          'Dibujá los dientes superiores como UNA sola banda clara (¡sin rayas negras gruesas entre cada diente!) sombreando apenas las comisuras y oscureciendo bien el interior de la boca con 4B.',
        tip: 'Error típico: dibujar cada diente separado con lápiz negro. Sugerí las separaciones solo con toques finísimos en la encía.',
        action: 'firme'
      },
      {
        title: 'Pliegues nasolabiales y volumen de mejillas',
        instruction:
          'Sombreá suavemente los pliegues que bajan desde las aletas de la nariz hacia las comisuras y sacá luz con goma sobre lo alto de cada mejilla.',
        tip: 'Los pliegues nasolabiales se sugieren con sombra suave, jamás con una raya negra dura.',
        action: 'goma'
      }
    ],
    strokes: [
      // Step 0: smiling face envelope & cheek rise guides
      { step: 0, kind: 'ink', d: 'M 134 94 Q 140 44 200 44 Q 260 44 266 94 L 268 148 Q 262 192 238 220 Q 214 238 200 239 Q 186 238 162 220 Q 138 192 132 148 Z' },
      { step: 0, kind: 'guide', d: 'M 142 152 Q 168 142 188 158 M 258 152 Q 232 142 212 158', hideFromStep: 3 },
      // Step 1: smiling eyes with raised lower lids + brows
      { step: 1, kind: 'ink', d: 'M 152 128 Q 170 114 188 128 Q 170 126 152 128 Z' },
      { step: 1, kind: 'ink', d: 'M 212 128 Q 230 114 248 128 Q 230 126 212 128 Z' },
      { step: 1, kind: 'detail', d: circlePath(170, 124, 4.5) + ' ' + circlePath(230, 124, 4.5), fill: '#0f172a' },
      { step: 1, kind: 'ink', d: 'M 150 108 Q 170 98 188 106 M 212 106 Q 230 98 250 108' },
      { step: 1, kind: 'detail', d: 'M 142 132 Q 148 130 152 130 M 258 132 Q 252 130 248 130', strokeWidth: 1.2, opacity: 0.6 },
      { step: 1, kind: 'ink', d: 'M 186 164 Q 200 172 214 164' },
      // Step 2: realistic open smile with unified tooth band & dark mouth corners
      { step: 2, kind: 'ink', d: 'M 162 188 Q 200 198 238 188 Q 228 218 200 220 Q 172 218 162 188 Z' },
      { step: 2, kind: 'shade', d: 'M 164 190 Q 200 199 236 190 Q 228 216 200 218 Q 172 216 164 190 Z', fill: '#1e293b', opacity: 0.85 },
      { step: 2, kind: 'highlight', d: 'M 172 192 Q 200 200 228 192 L 224 204 Q 200 210 176 204 Z', fill: '#ffffff', opacity: 0.96 },
      { step: 2, kind: 'detail', d: 'M 200 196 L 200 205 M 188 195 L 188 203 M 212 195 L 212 203', strokeWidth: 0.8, opacity: 0.35 },
      { step: 2, kind: 'ink', d: 'M 168 186 Q 186 178 200 184 Q 214 178 232 186 M 176 224 Q 200 232 224 224', strokeWidth: 1.6 },
      // Step 3: soft nasolabial folds & elevated cheek highlights
      { step: 3, kind: 'shade', d: 'M 180 166 Q 162 178 156 194 Q 168 184 184 172 Z M 220 166 Q 238 178 244 194 Q 232 184 216 172 Z', fill: '#475569', opacity: 0.4, soft: true },
      { step: 3, kind: 'highlight', d: ellipsePath(162, 152, 16, 10) + ' ' + ellipsePath(238, 152, 16, 10), fill: '#ffffff', opacity: 0.82, soft: true }
    ]
  }
];
