import type { DrawingLesson } from '../types';
import { circlePath, ellipsePath } from './svgHelpers';

export const LEVEL_5_LESSONS: DrawingLesson[] = [
  {
    id: 'n5-mano-relajada-3-4',
    levelId: 'nivel-5',
    order: 17,
    title: 'Mano relajada en 3/4 con planos y nudillos',
    subtitle: 'Perspectiva en escalera, tendones del dorso y dedos naturales',
    emoji: '🤚',
    category: 'manos',
    difficulty: 'Avanzado',
    durationMinutes: 16,
    materials: ['Lápices HB, 2B y 4B', 'Difumino', 'Goma moldeable', 'Hoja de dibujo'],
    steps: [
      {
        title: 'Bloque en perspectiva del dorso + plano lateral',
        instruction:
          'Con HB dibujá la palma como una caja 3D vista en ángulo 3/4: se ve la cara ancha del dorso y la cara angosta lateral donde nace el índice y el pulgar.',
        tip: 'Una mano relajada SIEMPRE tiene los dedos en escalera suave (índice más alto, meñique más curvado abajo).',
        action: 'suave'
      },
      {
        title: 'Ritmo curvo de los 4 dedos escalonados',
        instruction:
          'Trazá la caída natural de cada dedo desde los nudillos: los dedos de atrás quedan parcialmente tapados por los de adelante (superposición = profundidad).',
        tip: 'Nunca dibujes los 4 dedos paralelos exactamente iguales: agrupar el mayor y el anular da muchísima naturalidad.',
        action: 'normal'
      },
      {
        title: 'Nudillos, tendones del dorso y sombra entre dedos',
        instruction:
          'Con 2B y 4B sombreá el plano lateral de la mano, la parte inferior de cada falange y las sombras oscuras en los huecos entre los dedos.',
        tip: 'Los tendones del dorso se sugieren apenas con una sombrita lateral y una luz suave arriba.',
        action: 'firme'
      },
      {
        title: 'Luces sobre nudillos y limpieza con goma',
        instruction:
          'Sacá con goma moldeable la luz sobre los nudillos, el borde superior del índice y el plano iluminado del dorso.',
        tip: 'Mirar tu propia mano apoyada sobre la mesa es la mejor referencia del mundo.',
        action: 'goma'
      }
    ],
    strokes: [
      // Step 0: 3D dorsal box + side plane + wrist
      { step: 0, kind: 'guide', d: 'M 74 118 L 194 94 L 222 146 L 106 176 Z', hideFromStep: 3 },
      { step: 0, kind: 'guide', d: 'M 106 176 L 222 146 L 210 176 L 94 200 Z', hideFromStep: 3 },
      { step: 0, kind: 'ink', d: 'M 42 126 Q 74 116 112 108 Q 162 94 198 98' },
      { step: 0, kind: 'ink', d: 'M 46 176 Q 82 184 118 192' },
      // Step 1: graceful staggered fingers + relaxed thumb below
      { step: 1, kind: 'ink', d: 'M 198 98 Q 246 98 292 114 Q 312 122 308 134 Q 302 144 276 138 L 216 128' },
      { step: 1, kind: 'ink', d: 'M 222 128 Q 272 134 316 156 Q 332 166 324 178 Q 316 186 286 174 L 218 152' },
      { step: 1, kind: 'ink', d: 'M 218 152 Q 262 168 296 192 Q 308 202 298 212 Q 288 218 262 202 L 204 172' },
      { step: 1, kind: 'ink', d: 'M 204 172 Q 240 194 264 218 Q 272 228 262 236 Q 250 240 226 220 L 178 188' },
      { step: 1, kind: 'ink', d: 'M 118 192 Q 156 218 196 238 Q 214 246 218 234 Q 220 222 198 208 L 166 186' },
      // Step 2: lateral plane shading, inter-finger occlusion & dorsal tendons
      { step: 2, kind: 'shade', d: 'M 118 192 Q 162 182 214 156 L 262 202 Q 238 228 196 238 Q 156 218 118 192 Z', fill: '#334155', opacity: 0.5, soft: true },
      { step: 2, kind: 'shade', d: 'M 216 128 L 284 140 L 278 152 L 214 140 Z M 216 152 L 282 178 L 272 190 L 208 166 Z', fill: '#0f172a', opacity: 0.55, soft: true },
      { step: 2, kind: 'detail', d: 'M 114 126 Q 156 116 196 106 M 118 144 Q 162 134 202 128 M 126 160 Q 166 152 202 150', strokeWidth: 1.5, opacity: 0.52 },
      // Step 3: knuckle & top-finger highlights
      { step: 3, kind: 'highlight', d: 'M 190 104 Q 236 104 282 118 M 112 114 Q 154 102 190 102', strokeWidth: 4.5, opacity: 0.85, soft: true },
      { step: 3, kind: 'highlight', d: circlePath(198, 108, 6) + ' ' + circlePath(210, 128, 5.5), fill: '#ffffff', opacity: 0.78, soft: true }
    ]
  },
  {
    id: 'n5-mano-escorzo',
    levelId: 'nivel-5',
    order: 18,
    title: 'Mano en escorzo (dedos hacia la cámara)',
    subtitle: 'Cilindros superpuestos y perspectiva dramática',
    emoji: '🫵',
    category: 'manos',
    difficulty: 'Maestría',
    durationMinutes: 18,
    materials: ['Lápices HB, 2B, 4B y 6B', 'Difumino', 'Goma moldeable', 'Hoja de dibujo'],
    steps: [
      {
        title: 'El truco del escorzo: círculos superpuestos',
        instruction:
          'Con HB encajá la palma más chica atrás y un cilindro de 3 círculos que crecen hacia adelante para el dedo índice apuntando directo hacia vos.',
        tip: 'En escorzo el secreto es dibujar la punta GIGANTE adelante y dejar que tape a las falanges de atrás.',
        action: 'suave'
      },
      {
        title: 'Dedos recogidos y pulgar rodeando el frente',
        instruction:
          'Dibujá los dedos doblados debajo como volúmenes compactos en sombra y el pulgar doblado al costado, respetando siempre qué parte tapa a cuál.',
        tip: 'No dibujes el largo "real" que sabés que tiene el dedo: dibujá el tamaño acortado que VES.',
        action: 'normal'
      },
      {
        title: 'Profundidad atmosférica: contraste fuerte adelante',
        instruction:
          'Con 4B/6B oscurecé los huecos de la palma cerrada atrás y marcá el contorno y sombra bajo la yema delantera para que el dedo salte fuera del papel.',
        tip: 'Más contraste y detalle adelante + tonos más suaves atrás = efecto 3D inmediato.',
        action: 'firme'
      },
      {
        title: 'Uña en perspectiva y brillo en la punta',
        instruction:
          'Sugerí la uña acortada en la parte superior del dedo delantero y sacá el brillo con goma moldeable sobre la falange más cercana.',
        tip: '¡Dominar el escorzo de manos es nivel de ilustrador profesional!',
        action: 'goma'
      }
    ],
    strokes: [
      // Step 0: foreshortened overlapping circles (small back -> huge front fingertip)
      { step: 0, kind: 'guide', d: circlePath(162, 134, 24) + ' ' + circlePath(188, 138, 32) + ' ' + circlePath(218, 142, 40), hideFromStep: 3 },
      { step: 0, kind: 'guide', d: circlePath(146, 178, 56), hideFromStep: 3 },
      // Step 1: foreshortened pointing index + curled fingers + thumb + wrist
      { step: 1, kind: 'ink', d: 'M 176 112 Q 214 96 248 114 Q 266 132 258 162 Q 246 184 214 184 Q 186 182 174 166' },
      { step: 1, kind: 'ink', d: 'M 142 122 Q 160 108 182 110' },
      { step: 1, kind: 'ink', d: 'M 190 182 Q 214 192 212 214 Q 208 232 180 232 L 146 226' },
      { step: 1, kind: 'ink', d: 'M 182 232 Q 198 242 192 258 Q 184 268 158 264 L 128 254' },
      { step: 1, kind: 'ink', d: 'M 124 128 Q 92 146 88 186 Q 88 228 118 254 L 84 276' },
      { step: 1, kind: 'ink', d: 'M 146 114 Q 158 76 196 74 Q 222 74 226 102' },
      // Step 2: strong depth shading (darker tucked palm & underside of pointing finger)
      { step: 2, kind: 'shade', d: 'M 122 152 Q 156 150 188 182 Q 178 224 128 246 Q 94 222 96 180 Z', fill: '#334155', opacity: 0.56, soft: true },
      { step: 2, kind: 'shade', d: 'M 180 156 Q 216 172 254 156 Q 244 186 212 186 Q 184 184 176 168 Z', fill: '#0f172a', opacity: 0.62, soft: true },
      { step: 2, kind: 'shade', d: 'M 150 226 L 194 232 L 188 248 L 142 242 Z', fill: '#0f172a', opacity: 0.6, soft: true },
      // Step 3: foreshortened nail + bright front highlight
      { step: 3, kind: 'ink', d: 'M 206 110 Q 228 104 246 116 Q 232 128 206 124 Z', strokeWidth: 1.5, opacity: 0.75 },
      { step: 3, kind: 'highlight', d: ellipsePath(224, 134, 22, 12), fill: '#ffffff', opacity: 0.9, soft: true },
      { step: 3, kind: 'highlight', d: 'M 164 88 Q 186 82 208 90', strokeWidth: 4, opacity: 0.75, soft: true }
    ]
  },
  {
    id: 'n5-mano-objeto-contacto',
    levelId: 'nivel-5',
    order: 19,
    title: 'Mano sosteniendo un objeto y sombra de contacto',
    subtitle: 'Adaptación de la palma, presión de yemas y oclusión',
    emoji: '☕',
    category: 'manos',
    difficulty: 'Avanzado',
    durationMinutes: 16,
    materials: ['Lápices HB, 2B y 4B', 'Difumino', 'Goma moldeable', 'Hoja de dibujo'],
    steps: [
      {
        title: 'Dibujá primero el cilindro del vaso/taza',
        instruction:
          'Con HB trazá el objeto completo (un vaso o taza en perspectiva con sus dos elipses). Siempre construimos el objeto primero para que los dedos lo abracen con precisión.',
        tip: 'Si dibujás la mano antes que el objeto, los dedos suelen quedar flotando sin agarrarlo de verdad.',
        action: 'suave'
      },
      {
        title: 'Dedos envolviendo la curvatura del vaso',
        instruction:
          'Dibujá los 4 dedos rodeando el frente siguiendo exactamente la curva de la elipse del vaso, y el pulgar sujetando por el lado izquierdo.',
        tip: 'Observá cómo las yemas se aplanan apenas al hacer presión contra el vidrio o cerámica.',
        action: 'normal'
      },
      {
        title: 'Sombra de contacto (oclusión) bajo cada dedo',
        instruction:
          'Con 4B/6B trazá una sombra fina y bien oscura justo donde cada dedo toca el vaso y debajo de la mano: ¡esa línea de oclusión hace que el agarre se sienta sólido!',
        tip: 'La sombra de contacto es lo que "pega" un objeto con otro en el dibujo realista.',
        action: 'firme'
      },
      {
        title: 'Sombreado cilíndrico del vaso y brillos',
        instruction:
          'Sombreá el cilindro del vaso, borrá los bordes del vaso que quedaron ocultos detrás de los dedos y sacá un reflejo vertical brillante en el vaso con goma.',
        tip: 'Mezclar textura de piel suave con el brillo liso del vaso queda espectacular.',
        action: 'goma'
      }
    ],
    strokes: [
      // Step 0: glass/cup cylinder full guide
      { step: 0, kind: 'guide', d: ellipsePath(200, 68, 66, 20) },
      { step: 0, kind: 'ink', d: 'M 134 68 L 146 244 Q 200 268 254 244 L 266 68' },
      { step: 0, kind: 'ink', d: ellipsePath(200, 68, 66, 20), strokeWidth: 2 },
      // Step 1: thumb on left & 4 fingers wrapping around right/front
      { step: 1, kind: 'ink', d: 'M 98 150 Q 126 130 162 134 Q 178 138 176 154 Q 172 168 144 166 L 114 168', fill: '#fcfaf5' },
      { step: 1, kind: 'ink', d: 'M 294 128 L 222 124 Q 202 126 202 140 Q 202 152 224 152 L 290 154', fill: '#fcfaf5' },
      { step: 1, kind: 'ink', d: 'M 296 154 L 214 152 Q 194 154 194 168 Q 194 180 218 180 L 292 180', fill: '#fcfaf5' },
      { step: 1, kind: 'ink', d: 'M 292 180 L 220 180 Q 202 182 202 194 Q 202 206 224 206 L 288 206', fill: '#fcfaf5' },
      { step: 1, kind: 'ink', d: 'M 284 206 L 232 206 Q 216 208 216 220 Q 216 230 236 230 L 280 228', fill: '#fcfaf5' },
      { step: 1, kind: 'ink', d: 'M 292 128 Q 318 158 318 202 L 326 254' },
      // Step 2: dark contact occlusion shadows under each wrapping finger + cup shading
      { step: 2, kind: 'shade', d: 'M 202 150 L 260 152 L 258 158 L 200 156 Z M 194 178 L 256 180 L 254 186 L 194 184 Z M 202 204 L 254 206 L 252 212 L 202 210 Z M 216 228 L 252 230 L 250 238 L 216 234 Z', fill: '#0f172a', opacity: 0.72, soft: true },
      { step: 2, kind: 'shade', d: 'M 140 166 L 176 164 Q 168 178 142 178 Z', fill: '#0f172a', opacity: 0.62, soft: true },
      // Step 3: cylindrical glass shading & vertical specular highlight
      { step: 3, kind: 'shade', d: 'M 136 74 L 166 84 L 174 248 L 146 244 Z', fill: '#64748b', opacity: 0.25, soft: true },
      { step: 3, kind: 'shade', d: 'M 234 84 L 264 74 L 254 244 L 228 248 Z', fill: '#334155', opacity: 0.35, soft: true },
      { step: 3, kind: 'highlight', d: 'M 176 92 L 180 236', strokeWidth: 7, opacity: 0.85, soft: true },
      { step: 3, kind: 'highlight', d: 'M 218 134 L 264 134 M 210 162 L 264 162 M 216 190 L 262 190', strokeWidth: 3.5, opacity: 0.72, soft: true }
    ]
  },
  {
    id: 'n5-proyecto-retrato-realista',
    levelId: 'nivel-5',
    order: 20,
    title: 'Proyecto Final: Retrato realista en 3/4',
    subtitle: 'Integración total: Loomis + rasgos sombreados + cabello + fondo tonal',
    emoji: '🏆',
    category: 'manos',
    difficulty: 'Maestría',
    durationMinutes: 25,
    materials: ['Lápices HB, 2B, 4B y 6B', 'Difumino', 'Goma moldeable y goma lápiz', 'Hoja de dibujo'],
    steps: [
      {
        title: 'Encaje Loomis 3/4 + cuello y clavículas',
        instruction:
          'Con HB muy suave encajá la cabeza en 3/4 (esfera, óvalo lateral, eje curvo), los hombros girados y la línea sutil de las clavículas.',
        tip: 'Tomate 3 minutos solo para comprobar proporciones antes de empezar a sombrear.',
        action: 'suave'
      },
      {
        title: 'Rasgos realistas con planos de luz y sombra',
        instruction:
          'Construí ambos ojos en perspectiva (con párpados y brillos), la nariz por planos suaves y los labios con el superior más oscuro que el inferior.',
        tip: 'Comprobá que las comisuras y los ojos sigan la misma inclinación del eje facial.',
        action: 'normal'
      },
      {
        title: 'Cabello realista con volumen, caída y brillos',
        instruction:
          'Bloqueá las masas del cabello por fuera del cráneo, oscurecé con 6B detrás del cuello y en la raíz, y reservá la banda de luz en la corona y las ondas frontales.',
        tip: 'Dejá algunos mechones finos cruzando suavemente cerca de la mejilla para dar naturalidad.',
        action: 'firme'
      },
      {
        title: 'Claroscuro del rostro, clavículas y fondo tonal',
        instruction:
          'Sombreá suavemente el lado lateral de la mejilla, bajo el mentón y el cuello. Tip de maestro: sombreá un halo gris suave en el FONDO detrás del lado iluminado de la cara para que la luz salte de la hoja.',
        tip: 'Fondo oscuro detrás de zona clara = máximo impacto realista sin usar líneas negras duras.',
        action: 'firme'
      },
      {
        title: 'Brillos finales con goma moldeable y firma',
        instruction:
          'Levantá los brillos en los ojos, punta de nariz, labio inferior, pómulo y ondas de cabello. Limpiá guías, firmá tu retrato y ¡sacale foto para Mi Carpeta!',
        tip: '¡Completaste los 5 niveles de la Academia de Dibujo Realista!',
        action: 'goma'
      }
    ],
    strokes: [
      // Step 0: Loomis 3/4 + neck + collarbones
      { step: 0, kind: 'guide', d: circlePath(192, 112, 58) + ' ' + ellipsePath(162, 114, 28, 38), hideFromStep: 4 },
      { step: 0, kind: 'guide', d: 'M 222 58 Q 246 108 232 206', hideFromStep: 4 },
      { step: 0, kind: 'ink', d: 'M 150 156 Q 154 188 182 204 Q 208 218 230 206 Q 244 182 246 150 Q 252 132 244 114' },
      { step: 0, kind: 'ink', d: 'M 158 192 L 154 242 Q 112 252 84 282 M 212 212 L 216 244 Q 262 254 294 282' },
      { step: 0, kind: 'detail', d: 'M 142 254 Q 176 266 196 258 M 248 256 Q 220 266 202 258', strokeWidth: 1.5, opacity: 0.55 },
      // Step 1: realistic 3/4 features
      { step: 1, kind: 'ink', d: 'M 192 114 Q 208 108 222 114 M 234 114 Q 244 110 250 114' },
      { step: 1, kind: 'ink', d: 'M 196 128 Q 208 120 220 128 Q 208 134 196 128 Z' },
      { step: 1, kind: 'ink', d: 'M 234 128 Q 241 122 248 128 Q 241 133 234 128 Z' },
      { step: 1, kind: 'detail', d: circlePath(209, 127, 4) + ' ' + circlePath(241, 127, 3.3), fill: '#0f172a' },
      { step: 1, kind: 'ink', d: 'M 230 124 L 244 154 Q 246 162 234 164 Q 224 165 220 160', strokeWidth: 1.7 },
      { step: 1, kind: 'ink', d: 'M 208 182 Q 226 186 240 180 M 214 176 Q 228 172 238 177 M 216 190 Q 228 194 236 188', strokeWidth: 1.6 },
      { step: 1, kind: 'shade', d: 'M 208 181 Q 224 172 240 180 Q 226 186 208 181 Z', fill: '#334155', opacity: 0.55 },
      // Step 2: realistic hair masses & 6B depth behind neck
      { step: 2, kind: 'ink', d: 'M 198 34 Q 118 40 108 138 Q 100 206 126 266 Q 146 242 148 188' },
      { step: 2, kind: 'ink', d: 'M 198 34 Q 260 40 264 110 Q 252 84 220 68 Q 186 86 168 134 Q 158 106 144 134' },
      { step: 2, kind: 'shade', d: 'M 198 34 Q 118 40 108 138 Q 100 206 126 266 L 154 242 L 156 188 Q 142 152 156 112 Q 178 72 218 66 Q 248 76 262 106 Q 258 40 198 34 Z', fill: 'url(#g-hair-sheen)', opacity: 0.85 },
      { step: 2, kind: 'shade', d: 'M 134 184 L 160 196 L 154 244 L 122 258 Z', fill: '#0f172a', opacity: 0.8, soft: true },
      // Step 3: facial chiaroscuro + atmospheric backdrop behind lit profile
      { step: 3, kind: 'shade', d: 'M 244 46 L 340 46 L 340 248 L 244 248 Q 258 164 244 46 Z', fill: '#475569', opacity: 0.28, soft: true },
      { step: 3, kind: 'shade', d: 'M 152 126 Q 172 122 186 146 L 194 198 L 182 206 Q 154 188 152 126 Z', fill: '#475569', opacity: 0.38, soft: true },
      { step: 3, kind: 'shade', d: 'M 158 194 Q 194 224 214 214 L 216 244 Q 178 242 154 226 Z', fill: '#1e293b', opacity: 0.52, soft: true },
      { step: 3, kind: 'detail', d: 'M 164 52 Q 124 88 122 162 M 142 198 Q 134 232 138 262 M 234 54 Q 256 76 258 104', strokeWidth: 1.3, opacity: 0.72 },
      // Step 4: crisp final highlights lifted with kneaded eraser
      { step: 4, kind: 'highlight', d: circlePath(211, 125, 1.8) + ' ' + circlePath(242, 125, 1.5), fill: '#ffffff', opacity: 0.98 },
      { step: 4, kind: 'highlight', d: 'M 232 128 L 240 154 M 220 186 Q 228 188 234 185 M 216 144 Q 224 148 228 154', strokeWidth: 3.2, opacity: 0.88, soft: true },
      { step: 4, kind: 'highlight', d: 'M 134 92 Q 168 62 216 58 M 118 168 Q 130 156 144 162', strokeWidth: 5.5, opacity: 0.75, soft: true }
    ]
  }
];
