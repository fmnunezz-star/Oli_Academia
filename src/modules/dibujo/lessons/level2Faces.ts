import type { DrawingLesson } from '../types';
import { circlePath, ellipsePath } from './svgHelpers';

export const LEVEL_2_LESSONS: DrawingLesson[] = [
  {
    id: 'n2-ojo-realista',
    levelId: 'nivel-2',
    order: 5,
    title: 'Ojo realista: párpados, iris y luz',
    subtitle: 'Volumen del globo ocular, fibras del iris y sombra proyectada',
    emoji: '👁️',
    category: 'rasgos',
    difficulty: 'Intermedio',
    durationMinutes: 16,
    materials: ['Lápices HB, 2B y 6B', 'Goma moldeable con punta', 'Difumino', 'Hoja de dibujo'],
    steps: [
      {
        title: 'Globo ocular y forma asimétrica del ojo',
        instruction:
          'Con HB suave marcá la esfera oculta del ojo y su abertura: el punto más alto del párpado superior está hacia adentro (izquierda) y el más bajo del inferior hacia afuera (derecha). Agregá la carúncula en el lagrimal.',
        tip: 'El ojo real NO es una almendra simétrica: esa ligera inclinación le da anatomía verdadera.',
        action: 'suave'
      },
      {
        title: 'Grosor del párpado inferior y pliegue superior',
        instruction:
          'Dibujá el doble borde finito del párpado inferior (la línea de agua que atrapa la luz) y el pliegue profundo del párpado superior siguiendo la curvatura de la esfera.',
        tip: 'Mostrar el grosor del párpado inferior separa al instante un ojo amateur de uno realista.',
        action: 'normal'
      },
      {
        title: 'Iris con fibras radiales y pupila profunda (6B)',
        instruction:
          'Pintá la pupila en negro profundo (6B), oscurecé el anillo exterior del iris (limbo) y trazá rayitas radiales hacia el centro. ¡Sombreada SIEMPRE la parte superior del iris bajo el párpado!',
        tip: 'Lo blanco del ojo (esclerótica) nunca es blanco puro: sombrealo suave en los bordes porque es una esfera.',
        action: 'firme'
      },
      {
        title: 'Sombras de la cuenca y pestañas curvas',
        instruction:
          'Difuminá la sombra del pliegue superior y bajo el párpado inferior. Dibujá pestañas finas y curvas que nacen del borde (más largas y tupidas hacia afuera, cortitas y espaciadas abajo).',
        tip: 'Las pestañas se agrupan en pequeños mechoncitos en "V", nunca como una cerca de palitos iguales.',
        action: 'firme'
      },
      {
        title: 'Brillos de ventana y línea de agua con goma',
        instruction:
          'Con la goma moldeable afilada sacá el reflejo nítido de luz sobre el iris/pupila, un brillito húmedo en el lagrimal y luz suave sobre el borde del párpado inferior.',
        tip: 'Si el brillo tiene una forma suave de ventana o rectángulo curvo, el ojo se ve húmedo y vivo.',
        action: 'goma'
      }
    ],
    strokes: [
      // Step 0: eyeball sphere guide + asymmetrical aperture + tear duct
      { step: 0, kind: 'guide', d: circlePath(200, 152, 74), hideFromStep: 4 },
      { step: 0, kind: 'guide', d: 'M 72 158 L 328 152', hideFromStep: 4 },
      { step: 0, kind: 'ink', d: 'M 94 162 Q 110 156 120 144 Q 178 96 254 118 Q 288 130 306 154 Q 266 196 196 194 Q 140 192 114 172 Q 100 172 94 162 Z' },
      { step: 0, kind: 'ink', d: circlePath(200, 150, 44), strokeWidth: 1.8 },
      // Step 1: waterline thickness + upper lid crease + eyebrow arch
      { step: 1, kind: 'detail', d: 'M 118 168 Q 198 188 296 154', strokeWidth: 1.3, opacity: 0.75 },
      { step: 1, kind: 'ink', d: 'M 104 128 Q 186 72 296 122', strokeWidth: 2 },
      { step: 1, kind: 'detail', d: 'M 108 194 Q 198 220 296 184', strokeWidth: 1.2, opacity: 0.5 },
      // Step 2: realistic shaded iris, pupil, cast lid shadow & sclera sphere shading
      { step: 2, kind: 'shade', d: circlePath(200, 150, 43), fill: 'url(#g-iris)', opacity: 0.92 },
      { step: 2, kind: 'shade', d: 'M 116 154 Q 140 120 162 122 L 156 178 Q 134 176 116 154 Z M 242 122 Q 278 128 302 154 Q 274 178 242 180 Z', fill: '#64748b', opacity: 0.25, soft: true },
      { step: 2, kind: 'shade', d: 'M 122 142 Q 200 100 296 148 L 288 162 Q 200 126 128 156 Z', fill: '#0f172a', opacity: 0.42, soft: true },
      { step: 2, kind: 'ink', d: circlePath(200, 150, 16), fill: '#0f172a' },
      { step: 2, kind: 'detail', d: 'M 176 130 L 188 140 M 224 130 L 212 140 M 164 156 L 182 154 M 236 156 L 218 154 M 178 178 L 190 164 M 222 178 L 210 164 M 200 186 L 200 168', strokeWidth: 1.2, opacity: 0.65 },
      // Step 3: deep socket shading + natural grouped eyelashes + realistic brow hairs
      { step: 3, kind: 'shade', d: 'M 104 128 Q 186 72 296 122 Q 252 94 188 88 Q 136 96 104 128 Z', fill: '#334155', opacity: 0.42, soft: true },
      { step: 3, kind: 'ink', d: 'M 116 146 Q 180 96 262 120 Q 290 130 308 154', strokeWidth: 3.6 },
      { step: 3, kind: 'ink', d: 'M 254 118 Q 272 94 288 86 M 266 122 Q 288 100 306 96 M 280 130 Q 302 114 318 112 M 292 140 Q 312 130 326 132 M 226 112 Q 240 90 252 84 M 196 110 Q 206 90 214 86', strokeWidth: 2 },
      { step: 3, kind: 'detail', d: 'M 264 176 Q 272 192 280 196 M 242 184 Q 248 198 254 202 M 216 190 Q 220 202 224 206 M 186 192 Q 188 202 188 206', strokeWidth: 1.4, opacity: 0.7 },
      { step: 3, kind: 'shade', d: 'M 94 82 Q 186 44 304 76 Q 204 62 94 82 Z', fill: '#334155', opacity: 0.55, soft: true },
      { step: 3, kind: 'detail', d: 'M 112 78 L 128 66 M 136 72 L 154 60 M 162 66 L 184 56 M 194 62 L 218 56 M 228 62 L 254 62 M 262 66 L 288 70', strokeWidth: 1.5, opacity: 0.75 },
      // Step 4: crisp window highlight + wet tear-duct glint + waterline highlight
      { step: 4, kind: 'highlight', d: 'M 174 128 Q 186 122 196 132 L 188 148 Q 176 144 170 138 Z', fill: '#ffffff', opacity: 0.96 },
      { step: 4, kind: 'highlight', d: circlePath(218, 164, 4.5), fill: '#ffffff', opacity: 0.9 },
      { step: 4, kind: 'highlight', d: 'M 104 161 Q 110 159 114 163 M 148 182 Q 204 190 264 174', strokeWidth: 2.2, opacity: 0.85, soft: true }
    ]
  },
  {
    id: 'n2-nariz-planos',
    levelId: 'nivel-2',
    order: 6,
    title: 'Nariz realista por planos de luz',
    subtitle: 'Cómo lograr volumen real SIN dibujar líneas negras a los costados',
    emoji: '👃',
    category: 'rasgos',
    difficulty: 'Intermedio',
    durationMinutes: 14,
    materials: ['Lápices HB, 2B y 4B', 'Difumino o servilleta', 'Goma moldeable', 'Hoja de dibujo'],
    steps: [
      {
        title: 'Estructura geométrica: trapecio y 3 esferas',
        instruction:
          'Con HB muy suave trazá el puente (un prisma angosto que se ensancha abajo), una esfera central para la punta y dos esferas más chicas para las aletas.',
        tip: 'Visualizar la nariz como planos (frente, dos costados y base) te permite sombrearla con precisión.',
        action: 'suave'
      },
      {
        title: 'Fosas nasales y plano inferior en sombra',
        instruction:
          'Con 4B definí las fosas nasales (como dos comitas acostadas, NUNCA dos agujeros redondos) y sombreá suavemente toda la base inferior de la nariz.',
        tip: 'Lo único realmente oscuro en una nariz realista son las fosas nasales y la sombra justo debajo de las aletas.',
        action: 'firme'
      },
      {
        title: 'Sombrear los planos laterales (¡sin contornos!)',
        instruction:
          'Con 2B y difumino, creá el volumen del puente sombreando suavemente los planos laterales (más oscuro a la derecha si la luz viene de la izquierda). Borrá cualquier línea dura del tabique.',
        tip: 'Una nariz realista se define con sombras suaves, NO con dos rayas bajando desde las cejas.',
        action: 'normal'
      },
      {
        title: 'Sombra proyectada y brillos en puente y punta',
        instruction:
          'Agregá la sombra proyectada debajo hacia la derecha y sacá con goma moldeable el brillo vertical en el tabique y el puntito luminoso en la punta.',
        tip: 'Ese pequeño reflejo en la punta le da una sensación increíble de piel real.',
        action: 'goma'
      }
    ],
    strokes: [
      // Step 0: geometric bridge planes + 3 spheres
      { step: 0, kind: 'guide', d: 'M 184 52 L 216 52 L 228 168 L 172 168 Z', hideFromStep: 3 },
      { step: 0, kind: 'guide', d: circlePath(200, 174, 30), hideFromStep: 3 },
      { step: 0, kind: 'guide', d: circlePath(158, 190, 18) + ' ' + circlePath(242, 190, 18), hideFromStep: 3 },
      // Step 1: nostrils + underside plane shadow
      { step: 1, kind: 'ink', d: 'M 158 202 Q 170 192 184 202 Q 172 208 158 202 Z', fill: '#0f172a' },
      { step: 1, kind: 'ink', d: 'M 242 202 Q 230 192 216 202 Q 228 208 242 202 Z', fill: '#0f172a' },
      { step: 1, kind: 'shade', d: 'M 146 196 Q 172 216 200 218 Q 228 216 254 196 Q 232 188 200 196 Q 168 188 146 196 Z', fill: '#334155', opacity: 0.58, soft: true },
      { step: 1, kind: 'ink', d: 'M 144 178 Q 134 196 150 208 M 256 178 Q 266 196 250 208', strokeWidth: 2 },
      // Step 2: soft lateral shading planes (no hard outlines!)
      { step: 2, kind: 'shade', d: 'M 212 58 L 244 68 L 260 184 L 234 192 L 218 158 Z', fill: 'url(#g-lr-soft)', opacity: 0.65, soft: true },
      { step: 2, kind: 'shade', d: 'M 184 62 L 154 72 L 146 178 L 168 182 L 178 152 Z', fill: '#94a3b8', opacity: 0.34, soft: true },
      { step: 2, kind: 'shade', d: 'M 176 184 Q 200 204 226 184 Q 214 214 200 216 Q 186 214 176 184 Z', fill: '#475569', opacity: 0.45, soft: true },
      // Step 3: cast shadow below + crisp kneaded-eraser highlights
      { step: 3, kind: 'shade', d: 'M 176 216 Q 212 222 264 212 Q 248 238 200 232 Q 180 228 176 216 Z', fill: '#334155', opacity: 0.48, soft: true },
      { step: 3, kind: 'highlight', d: 'M 192 78 L 194 152', strokeWidth: 7, opacity: 0.85, soft: true },
      { step: 3, kind: 'highlight', d: ellipsePath(194, 174, 13, 10), fill: '#ffffff', opacity: 0.92, soft: true },
      { step: 3, kind: 'highlight', d: 'M 150 186 Q 154 180 162 184', strokeWidth: 3.5, opacity: 0.72, soft: true }
    ]
  },
  {
    id: 'n2-labios-realistas',
    levelId: 'nivel-2',
    order: 7,
    title: 'Labios realistas con volumen y brillos',
    subtitle: 'Estructura de 5 óvalos, comisuras profundas y texturas suaves',
    emoji: '👄',
    category: 'rasgos',
    difficulty: 'Intermedio',
    durationMinutes: 14,
    materials: ['Lápices HB, 2B y 4B', 'Difumino', 'Goma moldeable', 'Hoja de dibujo'],
    steps: [
      {
        title: 'Los 5 volúmenes ocultos de los labios',
        instruction:
          'Con HB suave dibujá la línea central ligeramente ondulada, 3 óvalos para el labio superior (el tubérculo central más bajo) y 2 almohadillas grandes para el labio inferior.',
        tip: 'Estos 5 volúmenes explican por qué los labios nunca son planos.',
        action: 'suave'
      },
      {
        title: 'Línea de cierre y comisuras oscuras (4B)',
        instruction:
          'La línea donde se tocan ambos labios es la más oscura de toda la boca, especialmente en las comisuras (extremos) y justo debajo del tubérculo central.',
        tip: 'Evitá remarcar con línea negra todo el contorno exterior de los labios: hacelo apenas sugerido.',
        action: 'firme'
      },
      {
        title: 'Sombreado: labio superior más oscuro que el inferior',
        instruction:
          'Con luz desde arriba, el labio superior mira hacia abajo → sombrealo más oscuro con 2B. El labio inferior mira hacia arriba → dejalo más claro, sombreando solo su base y la sombra debajo del labio.',
        tip: 'Agregá pliegues muy sutiles siguiendo la curva vertical de cada almohadilla.',
        action: 'normal'
      },
      {
        title: 'Brillos húmedos con goma moldeable',
        instruction:
          'Con goma moldeable sacá dos brillos curvos sobre las almohadillas del labio inferior y un toquecito de luz justo sobre el arco de Cupido (borde del labio superior).',
        tip: 'Esa sombrita suave debajo del labio inferior es la que empuja la boca hacia adelante en 3D.',
        action: 'goma'
      }
    ],
    strokes: [
      // Step 0: 5 volume ovals + centerline
      { step: 0, kind: 'guide', d: 'M 86 154 Q 150 144 200 160 Q 250 144 314 154', hideFromStep: 3 },
      { step: 0, kind: 'guide', d: circlePath(200, 140, 18) + ' ' + ellipsePath(146, 138, 30, 14) + ' ' + ellipsePath(254, 138, 30, 14), hideFromStep: 3 },
      { step: 0, kind: 'guide', d: ellipsePath(166, 178, 34, 22) + ' ' + ellipsePath(234, 178, 34, 22), hideFromStep: 3 },
      // Step 1: deep parting line & dark corners
      { step: 1, kind: 'ink', d: 'M 88 154 Q 146 144 200 162 Q 254 144 312 154', strokeWidth: 3.4 },
      { step: 1, kind: 'shade', d: ellipsePath(92, 155, 10, 5) + ' ' + ellipsePath(308, 155, 10, 5), fill: '#0f172a', opacity: 0.72, soft: true },
      { step: 1, kind: 'ink', d: 'M 94 152 Q 144 106 180 112 Q 200 124 220 112 Q 256 106 306 152', strokeWidth: 1.5, opacity: 0.7 },
      { step: 1, kind: 'ink', d: 'M 104 162 Q 148 214 200 212 Q 252 214 296 162', strokeWidth: 1.4, opacity: 0.65 },
      // Step 2: upper lip darker, lower lip lighter + cast shadow underneath + fine creases
      { step: 2, kind: 'shade', d: 'M 92 153 Q 144 106 180 112 Q 200 124 220 112 Q 256 106 308 153 Q 254 144 200 162 Q 146 144 92 153 Z', fill: 'url(#g-tb-soft)', opacity: 0.78, soft: true },
      { step: 2, kind: 'shade', d: 'M 102 158 Q 148 214 200 212 Q 252 214 298 158 Q 254 148 200 164 Q 146 148 102 158 Z', fill: '#94a3b8', opacity: 0.34, soft: true },
      { step: 2, kind: 'shade', d: 'M 122 198 Q 200 228 278 198 Q 242 238 200 236 Q 158 238 122 198 Z', fill: '#334155', opacity: 0.54, soft: true },
      { step: 2, kind: 'detail', d: 'M 148 164 Q 144 186 150 202 M 176 168 Q 174 190 178 206 M 200 170 L 200 208 M 224 168 Q 226 190 222 206 M 252 164 Q 256 186 250 202', strokeWidth: 1.1, opacity: 0.45 },
      // Step 3: luminous lower-lip & Cupid's bow highlights
      { step: 3, kind: 'highlight', d: 'M 146 174 Q 168 168 186 178 Q 168 186 146 182 Z', fill: '#ffffff', opacity: 0.92, soft: true },
      { step: 3, kind: 'highlight', d: 'M 214 178 Q 232 168 254 174 Q 252 184 218 186 Z', fill: '#ffffff', opacity: 0.9, soft: true },
      { step: 3, kind: 'highlight', d: 'M 176 108 Q 200 120 224 108', strokeWidth: 3.5, opacity: 0.8, soft: true }
    ]
  },
  {
    id: 'n2-oreja-anatomica',
    levelId: 'nivel-2',
    order: 8,
    title: 'Oreja anatómica con relieve',
    subtitle: 'Hélix, antihélix en "Y", trago y sombras internas profundas',
    emoji: '👂',
    category: 'rasgos',
    difficulty: 'Intermedio',
    durationMinutes: 12,
    materials: ['Lápices HB, 2B y 4B', 'Difumino', 'Goma moldeable', 'Hoja de dibujo'],
    steps: [
      {
        title: 'Silueta en forma de "C" inclinada',
        instruction:
          'Con HB encajá la forma externa de la oreja inclinada ligeramente hacia atrás: ancha arriba y afinándose hacia el lóbulo redondeado abajo.',
        tip: 'La oreja suele tener la misma inclinación que el puente de la nariz.',
        action: 'suave'
      },
      {
        title: 'El borde exterior (hélix) y la "Y" interna (antihélix)',
        instruction:
          'Dibujá el reborde enrollado exterior (hélix) que envuelve la oreja y adentro una cresta en forma de "Y" (antihélix). En el borde izquierdo marcá la aletita del trago.',
        tip: 'Recordar la letra "Y" adentro de una "C" hace que nunca te pierdas dibujando orejas.',
        action: 'normal'
      },
      {
        title: 'Cavidad oscura (concha) y sombras bajo el borde',
        instruction:
          'Con 4B oscurecé bien la cavidad profunda (concha) junto al trago y el surco debajo del borde enrollado del hélix.',
        tip: 'Ese contraste fuerte dentro de la concha es lo que da la sensación de profundidad real.',
        action: 'firme'
      },
      {
        title: 'Luces sobre las crestas con goma',
        instruction:
          'Sacá con goma moldeable la luz sobre el borde redondeado del hélix, la cresta de la "Y" y el lóbulo suave de abajo.',
        tip: '¡Una oreja bien sombreada eleva muchísimo cualquier retrato de perfil o 3/4!',
        action: 'goma'
      }
    ],
    strokes: [
      // Step 0: tilted ear envelope
      { step: 0, kind: 'guide', d: 'M 164 46 L 246 46 L 222 254 L 146 254 Z', hideFromStep: 3 },
      { step: 0, kind: 'ink', d: 'M 160 108 C 166 56, 236 42, 254 94 C 266 132, 248 188, 224 224 C 204 256, 168 258, 162 224' },
      // Step 1: helix rim, antihelix Y & tragus
      { step: 1, kind: 'ink', d: 'M 176 116 C 182 76, 228 68, 238 104 C 244 134, 230 176, 212 204' },
      { step: 1, kind: 'ink', d: 'M 188 102 Q 214 114 218 148 Q 218 184 196 198' },
      { step: 1, kind: 'ink', d: 'M 172 138 Q 194 126 212 136' },
      { step: 1, kind: 'ink', d: 'M 158 146 Q 178 158 176 178 Q 174 194 160 198 Q 176 208 190 196' },
      // Step 2: deep concha shadow & helix groove
      { step: 2, kind: 'shade', d: 'M 176 146 Q 204 140 212 162 Q 210 194 186 196 Q 174 186 176 146 Z', fill: '#0f172a', opacity: 0.72, soft: true },
      { step: 2, kind: 'shade', d: 'M 184 82 Q 226 76 238 112 Q 224 94 192 98 Z', fill: '#334155', opacity: 0.56, soft: true },
      { step: 2, kind: 'shade', d: 'M 234 106 Q 248 136 226 186 Q 222 152 224 120 Z', fill: '#475569', opacity: 0.45, soft: true },
      { step: 2, kind: 'shade', d: 'M 164 218 Q 190 250 220 222 Q 202 254 176 248 Z', fill: '#64748b', opacity: 0.4, soft: true },
      // Step 3: highlights on helix ridge, antihelix & lobe
      { step: 3, kind: 'highlight', d: 'M 178 72 Q 226 56 248 98 Q 254 134 236 176', strokeWidth: 4.5, opacity: 0.82, soft: true },
      { step: 3, kind: 'highlight', d: 'M 204 118 Q 216 148 202 184 M 182 222 Q 196 232 208 220', strokeWidth: 3.5, opacity: 0.75, soft: true }
    ]
  }
];
