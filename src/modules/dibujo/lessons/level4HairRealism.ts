import type { DrawingLesson } from '../types';

export const LEVEL_4_LESSONS: DrawingLesson[] = [
  {
    id: 'n4-pelo-lacio-brillo',
    levelId: 'nivel-4',
    order: 13,
    title: 'Pelo lacio realista y banda de brillo',
    subtitle: 'El método profesional: sombrear desde raíz y puntas hacia la luz',
    emoji: '✨',
    category: 'pelos',
    difficulty: 'Intermedio',
    durationMinutes: 15,
    materials: ['Lápices HB, 2B, 4B y 6B', 'Goma moldeable o goma lápiz', 'Difumino', 'Hoja de dibujo'],
    steps: [
      {
        title: 'Contorno de mechones + franja de brillo reservada',
        instruction:
          'Con HB suave dividí la caída del pelo en 4 mechones grandes y trazá una banda horizontal ondulada en el tercio medio: ¡esa es la zona donde pegará el brillo blanco!',
        tip: 'El brillo en el pelo lacio nunca es una línea recta: sube y baja siguiendo el volumen de cada mechón.',
        action: 'suave'
      },
      {
        title: 'Trazos largos desde arriba y desde abajo hacia el brillo',
        instruction:
          'Con lápiz 2B bien afilado hacé trazos rápidos y largos bajando desde la raíz (y subiendo desde abajo) que se desvanecen justo antes de tocar la banda de brillo.',
        tip: 'Levantá la punta del lápiz al final de cada trazo para que termine fino y suave, nunca cortado seco.',
        action: 'normal'
      },
      {
        title: 'Profundidad 4B/6B en raíces y divisiones entre mechones',
        instruction:
          'Con 4B y 6B oscurecé las raíces, las puntas más bajas y los huecos estrechos que separan un mechón de otro para dar sensación de densidad.',
        tip: 'Difuminá suavemente siguiendo la dirección vertical del pelo y volvé a pasar finos trazos afilados encima.',
        action: 'firme'
      },
      {
        title: 'Reflejos nítidos con goma + pelitos sueltos',
        instruction:
          'Con goma lápiz o goma moldeable en filo, levantá finas hebras brillantes atravesando la zona de luz y agregá 3 o 4 pelitos sueltos muy finos por fuera del borde.',
        tip: 'Esos pelitos sueltos ("flyaways") rompen la silueta dura y hacen que parezca una foto.',
        action: 'goma'
      }
    ],
    strokes: [
      // Step 0: 4 lock divisions + highlight band guide
      { step: 0, kind: 'ink', d: 'M 94 34 Q 84 150 96 266 M 156 34 Q 148 150 158 266 M 226 34 Q 232 150 222 266 M 298 34 Q 310 150 296 266', strokeWidth: 1.5, opacity: 0.7 },
      { step: 0, kind: 'guide', d: 'M 84 128 Q 124 116 154 134 Q 194 118 228 136 Q 264 120 308 132', hideFromStep: 3 },
      { step: 0, kind: 'guide', d: 'M 84 158 Q 124 146 154 164 Q 194 148 228 166 Q 264 150 308 162', hideFromStep: 3 },
      // Step 1: lustrous top-to-bottom sheen gradient across locks
      { step: 1, kind: 'shade', d: 'M 94 34 L 156 34 Q 148 150 158 266 L 96 266 Q 84 150 94 34 Z', fill: 'url(#g-hair-sheen)', opacity: 0.85 },
      { step: 1, kind: 'shade', d: 'M 156 34 L 226 34 Q 232 150 222 266 L 158 266 Q 148 150 156 34 Z', fill: 'url(#g-hair-sheen)', opacity: 0.92 },
      { step: 1, kind: 'shade', d: 'M 226 34 L 298 34 Q 310 150 296 266 L 222 266 Q 232 150 226 34 Z', fill: 'url(#g-hair-sheen)', opacity: 0.85 },
      // Step 2: deep 6B pockets between locks + fine directional strands
      { step: 2, kind: 'shade', d: 'M 150 34 L 162 34 Q 156 150 164 266 L 152 266 Q 144 150 150 34 Z', fill: '#0f172a', opacity: 0.72, soft: true },
      { step: 2, kind: 'shade', d: 'M 220 34 L 232 34 Q 238 150 228 266 L 216 266 Q 226 150 220 34 Z', fill: '#0f172a', opacity: 0.72, soft: true },
      { step: 2, kind: 'detail', d: 'M 112 36 Q 104 92 108 124 M 132 36 Q 126 90 128 122 M 176 36 Q 174 92 178 126 M 202 36 Q 204 94 202 126 M 252 36 Q 256 92 252 124 M 278 36 Q 282 94 278 126', strokeWidth: 1.3, opacity: 0.85 },
      { step: 2, kind: 'detail', d: 'M 110 166 Q 106 218 112 264 M 136 168 Q 134 218 138 264 M 178 168 Q 176 218 178 264 M 204 166 Q 206 218 202 264 M 252 166 Q 256 218 250 264 M 278 168 Q 284 218 276 264', strokeWidth: 1.3, opacity: 0.85 },
      // Step 3: crisp lifted white specular highlights + flyaway strands
      { step: 3, kind: 'highlight', d: 'M 102 140 Q 126 130 148 144 M 166 144 Q 194 132 218 146 M 238 144 Q 266 134 292 144', strokeWidth: 6, opacity: 0.92, soft: true },
      { step: 3, kind: 'highlight', d: 'M 122 120 L 120 162 M 192 124 L 194 164 M 266 122 L 264 162', strokeWidth: 2, opacity: 0.85 },
      { step: 3, kind: 'detail', d: 'M 90 78 Q 74 146 84 234 M 302 68 Q 324 144 312 242 M 154 58 Q 138 126 146 196', strokeWidth: 1, opacity: 0.6 }
    ]
  },
  {
    id: 'n4-ondas-oclusion',
    levelId: 'nivel-4',
    order: 14,
    title: 'Ondas realistas y sombras de oclusión',
    subtitle: 'Profundidad entre mechones superpuestos y curvas fluidas',
    emoji: '🌊',
    category: 'pelos',
    difficulty: 'Avanzado',
    durationMinutes: 16,
    materials: ['Lápices HB, 2B y 6B', 'Goma moldeable', 'Difumino', 'Hoja de dibujo'],
    steps: [
      {
        title: 'Esqueleto de cintas en "S" superpuestas',
        instruction:
          'Con HB trazá 3 mechones ondulados que se cruzan y pasan uno por encima del otro: definí claramente cuál está adelante y cuál queda por detrás.',
        tip: 'Cuando un mechón se mete detrás de otro, siempre se oscurece justo en el cruce.',
        action: 'suave'
      },
      {
        title: 'Tonos medios siguiendo cada curvatura',
        instruction:
          'Con 2B sombreá las zonas cóncavas (las "panzas" hacia adentro de cada onda) dejando claras las crestas que sobresalen hacia la luz.',
        tip: 'Cada onda funciona como un cilindro: cresta iluminada → degradado → sombra en la curva interna.',
        action: 'normal'
      },
      {
        title: 'Sombras de oclusión profundas (6B)',
        instruction:
          'Aplicá 6B en los huecos oscuros debajo de cada mechón superpuesto y en las capas traseras del cabello para disparar la sensación de volumen 3D.',
        tip: 'Ese contraste fuerte entre el mechón delantero claro y el fondo oscuro detrás es el secreto del cabello con volumen.',
        action: 'firme'
      },
      {
        title: 'Hebras brillantes y cabellos sueltos',
        instruction:
          'Levantá luces suaves sobre las crestas de cada onda con goma moldeable y sumá hebras finas que se despegan suavemente en las curvas.',
        tip: 'No dejes bordes recortados con tijera: suavizá con mechoncitos finos en las puntas.',
        action: 'goma'
      }
    ],
    strokes: [
      // Step 0: overlapping S-ribbons
      { step: 0, kind: 'guide', d: 'M 142 36 C 84 96, 206 146, 126 218 C 106 242, 128 264, 152 270', hideFromStep: 3 },
      { step: 0, kind: 'ink', d: 'M 122 36 C 68 96, 178 144, 104 214 C 86 238, 108 266, 144 274 C 128 248, 134 226, 152 208 C 218 146, 124 94, 166 36 Z' },
      { step: 0, kind: 'ink', d: 'M 196 36 C 148 92, 256 144, 184 214 C 166 238, 188 266, 224 274 C 210 248, 214 226, 232 208 C 296 146, 202 94, 242 36 Z' },
      { step: 0, kind: 'ink', d: 'M 256 36 C 218 92, 314 148, 252 216 C 236 240, 256 266, 290 272 C 276 248, 282 224, 298 206 C 354 144, 266 92, 300 36 Z' },
      // Step 1: mid-tone wave shading
      { step: 1, kind: 'shade', d: 'M 122 36 C 68 96, 178 144, 104 214 C 86 238, 108 266, 144 274 C 128 248, 134 226, 152 208 C 218 146, 124 94, 166 36 Z', fill: 'url(#g-hair-sheen)', opacity: 0.78 },
      { step: 1, kind: 'shade', d: 'M 196 36 C 148 92, 256 144, 184 214 C 166 238, 188 266, 224 274 C 210 248, 214 226, 232 208 C 296 146, 202 94, 242 36 Z', fill: 'url(#g-hair-sheen)', opacity: 0.85 },
      { step: 1, kind: 'shade', d: 'M 256 36 C 218 92, 314 148, 252 216 C 236 240, 256 266, 290 272 C 276 248, 282 224, 298 206 C 354 144, 266 92, 300 36 Z', fill: 'url(#g-hair-sheen)', opacity: 0.78 },
      // Step 2: deep 6B occlusion pockets between waves
      { step: 2, kind: 'shade', d: 'M 162 40 L 198 40 C 162 96, 236 144, 184 210 L 152 208 C 216 146, 126 94, 162 40 Z', fill: '#0f172a', opacity: 0.75, soft: true },
      { step: 2, kind: 'shade', d: 'M 238 40 L 258 40 C 224 94, 304 148, 252 214 L 230 208 C 292 146, 204 94, 238 40 Z', fill: '#0f172a', opacity: 0.75, soft: true },
      { step: 2, kind: 'detail', d: 'M 138 46 C 98 98, 184 146, 124 214 M 214 46 C 174 98, 264 146, 204 214 M 274 46 C 242 98, 322 148, 270 212', strokeWidth: 1.3, opacity: 0.78 },
      // Step 3: crest highlights & soft flyaways
      { step: 3, kind: 'highlight', d: 'M 114 96 Q 134 114 148 134 M 188 96 Q 210 116 226 136 M 252 96 Q 276 116 292 138 M 114 218 Q 130 204 146 196 M 192 218 Q 208 204 226 196', strokeWidth: 5, opacity: 0.88, soft: true },
      { step: 3, kind: 'detail', d: 'M 94 118 Q 74 166 96 224 M 316 112 Q 344 166 312 228', strokeWidth: 1.1, opacity: 0.6 }
    ]
  },
  {
    id: 'n4-rulos-realistas',
    levelId: 'nivel-4',
    order: 15,
    title: 'Rulos realistas: cilindro torcido y sombra interna',
    subtitle: 'Volumen tridimensional con luz reflejada y núcleo oscuro',
    emoji: '🌀',
    category: 'pelos',
    difficulty: 'Avanzado',
    durationMinutes: 16,
    materials: ['Lápices HB, 2B, 4B y 6B', 'Goma moldeable', 'Difumino', 'Hoja de dibujo'],
    steps: [
      {
        title: 'Hélice 3D (caras frontales y caras ocultas)',
        instruction:
          'Con HB trazá una espiral envolviendo un cilindro imaginario vertical: separá claramente las 3 bandas anchas que pasan por ADELANTE de las curvas que giran por DETRÁS.',
        tip: 'Pensá en una cinta ancha de raso enrollada: la cara interna siempre recibe mucha menos luz.',
        action: 'suave'
      },
      {
        title: 'Cara interna oscura (6B) para crear el hueco',
        instruction:
          'Con 4B/6B sombreá profundo las vueltas que pasan por atrás y el hueco interior del rulo. Al instante vas a ver aparecer el efecto espiral 3D.',
        tip: 'Cuanto más profundo el interior del rulo, más luminosa se ve la cara frontal.',
        action: 'firme'
      },
      {
        title: 'Degradado curvo en las caras frontales (2B)',
        instruction:
          'En cada banda delantera, sombreá los bordes izquierdo y derecho con 2B siguiendo la curva del rulo, dejando el centro más claro donde rebota la luz.',
        tip: 'Los trazos del lápiz SIEMPRE giran acompañando la dirección del rulo, nunca rectos hacia abajo.',
        action: 'normal'
      },
      {
        title: 'Brillos en la curva y rizos finos escapados',
        instruction:
          'Sacá con goma moldeable el brillo en la cresta de cada vuelta y agregá 3 o 4 rizos finitos y sueltos saliendo del contorno para realismo natural.',
        tip: 'El pelo con rulos reales siempre tiene pequeños rizos libres alrededor de la espiral principal.',
        action: 'goma'
      }
    ],
    strokes: [
      // Step 0: cylinder guide + front/back helix planes
      { step: 0, kind: 'guide', d: 'M 152 36 L 152 266 M 248 36 L 248 266', hideFromStep: 3 },
      { step: 0, kind: 'ink', d: 'M 156 66 Q 200 42 246 78 L 240 112 Q 198 76 150 98 Z' },
      { step: 0, kind: 'ink', d: 'M 154 134 Q 200 110 246 146 L 240 180 Q 198 144 148 166 Z' },
      { step: 0, kind: 'ink', d: 'M 158 202 Q 202 182 238 210 Q 222 248 192 272 Q 186 240 160 226 Z' },
      // Step 1: deep 6B back loops & inner spiral core
      { step: 1, kind: 'shade', d: 'M 150 98 Q 144 122 154 134 Q 196 116 240 112 Q 202 98 150 98 Z', fill: '#0f172a', opacity: 0.82, soft: true },
      { step: 1, kind: 'shade', d: 'M 148 166 Q 142 190 158 202 Q 198 184 240 180 Q 202 166 148 166 Z', fill: '#0f172a', opacity: 0.82, soft: true },
      { step: 1, kind: 'ink', d: 'M 150 98 Q 142 118 154 134 M 240 112 Q 250 130 246 146 M 148 166 Q 142 186 158 202 M 240 180 Q 246 196 238 210' },
      // Step 2: curved front band shading (2B) + directional strands
      { step: 2, kind: 'shade', d: 'M 156 66 Q 200 42 246 78 L 240 112 Q 198 76 150 98 Z', fill: 'url(#g-lr-soft)', opacity: 0.62 },
      { step: 2, kind: 'shade', d: 'M 154 134 Q 200 110 246 146 L 240 180 Q 198 144 148 166 Z', fill: 'url(#g-lr-soft)', opacity: 0.62 },
      { step: 2, kind: 'shade', d: 'M 158 202 Q 202 182 238 210 Q 222 248 192 272 Q 186 240 160 226 Z', fill: 'url(#g-lr-soft)', opacity: 0.65 },
      { step: 2, kind: 'detail', d: 'M 164 78 Q 200 60 234 90 M 162 146 Q 200 128 234 158 M 168 214 Q 200 200 224 222', strokeWidth: 1.3, opacity: 0.78 },
      // Step 3: specular crest highlights + wispy escaping ringlets
      { step: 3, kind: 'highlight', d: 'M 172 64 Q 196 56 218 70 M 170 132 Q 196 124 218 138 M 174 202 Q 196 194 216 206', strokeWidth: 5, opacity: 0.9, soft: true },
      { step: 3, kind: 'detail', d: 'M 144 74 Q 116 94 134 126 M 252 104 Q 282 128 258 166 M 142 186 Q 118 214 148 242 M 234 226 Q 262 246 236 268', strokeWidth: 1.1, opacity: 0.62 }
    ]
  },
  {
    id: 'n4-trenza-tension',
    levelId: 'nivel-4',
    order: 16,
    title: 'Trenza realista y tensión de mechones',
    subtitle: 'Cruces con volumen, sombras de pliegue y cabellos sueltos',
    emoji: '🎀',
    category: 'pelos',
    difficulty: 'Avanzado',
    durationMinutes: 15,
    materials: ['Lápices HB, 2B y 6B', 'Goma moldeable', 'Difumino', 'Hoja de dibujo'],
    steps: [
      {
        title: 'Eje central y segmentos alternados en "Y"',
        instruction:
          'Con HB trazá el eje curvo de la trenza y encajá los segmentos entrelazados en diagonal: cada gajo se mete claramente DEBAJO del siguiente.',
        tip: 'Que los gajos se vayan achicando progresivamente hacia la punta da proporción realista.',
        action: 'suave'
      },
      {
        title: 'Sombras profundas en cada cruce (6B)',
        instruction:
          'Con 6B oscurecé los pequeños triángulos de sombra justo donde cada gajo se mete debajo del otro. ¡Ahí nace el volumen real de la trenza!',
        tip: 'No remarques un borde uniforme alrededor: dejá el contraste máximo adentro de los cruces.',
        action: 'firme'
      },
      {
        title: 'Hebras tensas siguiendo la diagonal de cada gajo',
        instruction:
          'Con 2B afilado trazá líneas finas siguiendo la curva diagonal de cada gajo, más juntas cerca de los cruces oscuros y más abiertas en el lomo iluminado.',
        tip: 'Cada gajo de la trenza es un pequeño cilindro curvado con luz en el centro.',
        action: 'normal'
      },
      {
        title: 'Brillos en los lomos y pelitos finos escapados',
        instruction:
          'Sacá un toque de luz en la curva más alta de cada gajo con goma moldeable y agregá mechoncitos suaves escapando de la trenza y en la punta.',
        tip: 'Los pelitos finos sueltos alrededor hacen que la trenza se sienta real y no de plástico.',
        action: 'goma'
      }
    ],
    strokes: [
      // Step 0: curved braid axis + tapered interlocking segments
      { step: 0, kind: 'guide', d: 'M 200 28 Q 192 150 204 274', hideFromStep: 3 },
      { step: 0, kind: 'ink', d: 'M 152 38 Q 192 34 204 72 Q 170 86 146 62 Z' },
      { step: 0, kind: 'ink', d: 'M 248 54 Q 210 52 198 92 Q 230 104 252 80 Z' },
      { step: 0, kind: 'ink', d: 'M 156 84 Q 192 82 204 120 Q 172 132 150 110 Z' },
      { step: 0, kind: 'ink', d: 'M 244 104 Q 208 102 198 140 Q 228 150 248 128 Z' },
      { step: 0, kind: 'ink', d: 'M 162 132 Q 194 130 204 164 Q 176 174 158 156 Z' },
      { step: 0, kind: 'ink', d: 'M 238 150 Q 208 150 198 182 Q 224 190 242 172 Z' },
      { step: 0, kind: 'ink', d: 'M 168 176 Q 196 174 204 204 Q 180 212 164 196 Z' },
      { step: 0, kind: 'ink', d: 'M 184 214 Q 202 222 220 214 L 218 226 Q 202 232 186 226 Z', fill: '#334155' },
      { step: 0, kind: 'ink', d: 'M 188 226 Q 178 258 202 278 Q 226 258 216 226' },
      // Step 1: deep crossing occlusion shadows (6B)
      { step: 1, kind: 'shade', d: 'M 188 64 L 208 72 L 196 92 L 180 82 Z M 192 112 L 210 120 L 198 140 L 182 130 Z M 192 158 L 208 164 L 198 182 L 184 174 Z', fill: '#0f172a', opacity: 0.8, soft: true },
      { step: 1, kind: 'shade', d: 'M 188 226 L 216 226 Q 214 252 202 272 Q 190 252 188 226 Z', fill: 'url(#g-tb-soft)', opacity: 0.72 },
      // Step 2: directional tension strands inside each segment
      { step: 2, kind: 'detail', d: 'M 156 50 Q 178 52 196 70 M 242 66 Q 220 70 204 88 M 160 98 Q 180 100 196 118 M 238 116 Q 218 118 204 136 M 166 144 Q 184 146 198 162 M 232 162 Q 216 164 204 178 M 172 186 Q 186 188 198 202', strokeWidth: 1.4, opacity: 0.8 },
      // Step 3: highlights on each braid ridge + soft escaping hairs
      { step: 3, kind: 'highlight', d: 'M 162 48 Q 176 46 188 56 M 216 64 Q 230 62 240 72 M 166 94 Q 178 92 188 104 M 214 114 Q 226 112 236 122 M 172 142 Q 182 140 190 150 M 212 160 Q 224 158 232 166', strokeWidth: 4, opacity: 0.85, soft: true },
      { step: 3, kind: 'detail', d: 'M 148 72 Q 130 98 144 128 M 252 94 Q 270 124 252 154 M 184 246 Q 172 266 182 278 M 220 246 Q 234 264 222 278', strokeWidth: 1, opacity: 0.58 }
    ]
  }
];
