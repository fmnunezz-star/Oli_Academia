import type { DrawingLesson } from '../types';
import { circlePath, ellipsePath } from './svgHelpers';

/**
 * Shared headless anime bust base (0 0 360 360) matching the clean catalog aesthetic
 * from image_2.png: rounded anime jawline, pointed chin, slender neck, collarbones & black straps.
 */
function standardBustGuides(partX = 180, partY = 82): DrawingLesson['strokes'] {
  return [
    { step: 0, kind: 'guide', d: circlePath(180, 146, 48), hideFromStep: 3 },
    {
      step: 0,
      kind: 'guide',
      d: 'M 180 54 L 180 230 M 132 158 Q 180 163 228 158',
      hideFromStep: 3
    },
    {
      step: 0,
      kind: 'guide',
      d: 'M 122 146 C 120 94, 146 72, 180 72 C 214 72, 240 94, 238 146',
      hideFromStep: 3
    },
    { step: 0, kind: 'guide', d: circlePath(partX, partY, 4.5), fill: '#38bdf8', hideFromStep: 3 }
  ];
}

function standardBustInk(): DrawingLesson['strokes'] {
  return [
    {
      step: 0,
      kind: 'ink',
      d: 'M 134 152 C 134 184, 148 206, 180 220 C 212 206, 226 184, 226 152',
      strokeWidth: 2
    },
    {
      step: 0,
      kind: 'ink',
      d: 'M 162 212 C 162 234, 159 246, 146 254 C 122 264, 96 270, 88 296 L 86 312 L 274 312 L 272 296 C 264 270, 238 264, 214 254 C 201 246, 198 234, 198 212',
      strokeWidth: 1.9
    },
    {
      step: 0,
      kind: 'detail',
      d: 'M 154 276 Q 168 279 175 284 M 206 276 Q 192 279 185 284',
      strokeWidth: 1.2,
      opacity: 0.55
    },
    {
      step: 0,
      kind: 'ink',
      d: 'M 124 263 L 137 258 L 143 312 L 128 312 Z M 236 263 L 223 258 L 217 312 L 232 312 Z',
      fill: '#1f2937',
      stroke: '#0f172a',
      strokeWidth: 0.9
    }
  ];
}

function standardBustShading(step = 3): DrawingLesson['strokes'] {
  return [
    {
      step,
      kind: 'shade',
      d: 'M 134 148 C 134 184, 148 206, 180 220 C 212 206, 226 184, 226 148 L 226 136 L 134 136 Z',
      fill: 'url(#g-skin-soft)',
      opacity: 0.44
    },
    {
      step,
      kind: 'shade',
      d: 'M 162 212 C 162 234, 159 246, 146 254 C 122 264, 96 270, 88 296 L 86 312 L 274 312 L 272 296 C 264 270, 238 264, 214 254 C 201 246, 198 234, 198 212 Q 180 222 162 212 Z',
      fill: 'url(#g-skin-soft)',
      opacity: 0.44
    },
    {
      step,
      kind: 'shade',
      d: 'M 162 212 Q 180 224 198 212 L 198 235 Q 180 248 162 235 Z',
      fill: '#d8a39d',
      opacity: 0.44
    },
    // Reinforce crisp charcoal-black tank straps above skin tint (just like image_2.png)
    {
      step,
      kind: 'shade',
      d: 'M 124 263 L 137 258 L 143 312 L 128 312 Z M 236 263 L 223 258 L 217 312 L 232 312 Z',
      fill: '#1e293b',
      opacity: 0.94
    }
  ];
}

export const LEVEL_4_LESSONS: DrawingLesson[] = [
  {
    id: 'n4-corto-rizado',
    levelId: 'nivel-4',
    order: 13,
    title: 'Corto Rizado y Despeinado Anime',
    subtitle: 'Puntas esponjosas que nacen de la coronilla, fleco en mechones y volumen dinámico',
    emoji: '🌀',
    category: 'pelos-cortos',
    difficulty: 'Intermedio',
    durationMinutes: 12,
    materials: ['Lápices HB y 2B', 'Lápiz celeste pastel (opcional)', 'Goma lápiz o común', 'Hoja de dibujo'],
    viewBox: '0 0 360 360',
    steps: [
      {
        title: 'Busto anime base, cráneo y volumen flotante',
        instruction:
          'Con HB suave dibujá el círculo del cráneo, la cruz central y el arco de volumen flotando bien ARRIBA de la cabeza. Marcá el punto de nacimiento en la coronilla y trazá el busto limpio (mandíbula en punta, cuello fino, hombros y breteles).',
        tip: 'Sin dibujar ojos te concentrás 100% en la silueta y el volumen del peinado, ¡igual que en las láminas de catálogo anime!',
        action: 'suave'
      },
      {
        title: 'Silueta exterior en mechones puntiagudos y esponjosos',
        instruction:
          'Rodeá el arco guía formando grupos de puntas afiladas y curvas que salen hacia afuera: dos mechoncitos rebeldes arriba en la coronilla y puntas despeinadas que abrazan los costados hasta las mejillas.',
        tip: 'Agrupá el cabello en puntas con curva suave de un lado y punta bien definida: así se ve anime real y no como una nube.',
        action: 'normal'
      },
      {
        title: 'Flequillo en capas y mechas hacia el rostro',
        instruction:
          'Desde la coronilla dejá caer el flequillo en 5 mechones puntiagudos: uno central más largo y dos a cada lado que se afinan hacia el centro, más mechitas cortas rodeando la mandíbula.',
        tip: 'Todas las líneas del fleco nacen en el mismo punto arriba: si seguís esa dirección, el pelo despeinado se ve ordenado y pro.',
        action: 'normal'
      },
      {
        title: 'Sombreado anime suave en puntas y bajo el fleco',
        instruction:
          'Pasá una base parejita y liviana sobre todo el cabello. Después oscurecé con 2B (o celeste más profundo) las puntas inferiores, los huecos detrás de la mandíbula, la sombra debajo del fleco y el triángulo bajo el mentón.',
        tip: 'Dejar la coronilla más clarita y sombrear las puntas bajas le da peso y volumen esponjoso al corte corto.',
        action: 'firme'
      },
      {
        title: 'Banda de brillo en la coronilla y pelitos sueltos',
        instruction:
          'Con la goma levantá una banda de luz cortada en mechoncitos sobre la curva alta de la cabeza y agregá 3 o 4 pelitos finos escapando de las puntas para darle aire y movimiento.',
        tip: 'Un par de hebras livianas afuera de la silueta hacen que el peinado se sienta suave y esponjoso al tacto.',
        action: 'goma'
      }
    ],
    annotations: [
      {
        step: 0,
        hideFromStep: 3,
        targetX: 180,
        targetY: 72,
        labelX: 344,
        labelY: 44,
        text: 'volumen sobre el cráneo',
        align: 'end'
      },
      {
        step: 0,
        hideFromStep: 3,
        targetX: 182,
        targetY: 92,
        labelX: 16,
        labelY: 48,
        text: 'punto de nacimiento',
        align: 'start'
      },
      {
        step: 1,
        targetX: 102,
        targetY: 132,
        labelX: 14,
        labelY: 138,
        text: 'puntas en grupos',
        align: 'start'
      },
      {
        step: 2,
        targetX: 180,
        targetY: 176,
        labelX: 346,
        labelY: 194,
        text: 'fleco convergente',
        align: 'end'
      }
    ],
    strokes: [
      ...standardBustGuides(182, 92),
      ...standardBustInk(),
      // Step 1: crisp tapered anime tousled spikes (faithful to image_2 "CORTO RIZADO")
      {
        step: 1,
        kind: 'ink',
        d: 'M 136 196 C 122 194, 114 186, 108 176 C 116 176, 120 172, 122 168 C 110 164, 102 154, 100 144 C 108 144, 114 140, 116 134 C 106 128, 100 118, 104 106 C 112 108, 118 106, 122 102 C 110 96, 104 86, 108 78 C 122 80, 134 80, 144 76 C 144 66, 150 58, 158 54 C 160 64, 166 68, 174 68 C 178 56, 188 46, 198 44 C 192 56, 194 64, 202 68 C 214 62, 226 64, 232 72 C 224 76, 224 80, 230 82 C 244 82, 252 90, 254 98 C 244 102, 240 106, 242 110 C 254 116, 258 128, 254 138 C 246 140, 242 144, 244 148 C 254 156, 254 168, 246 178 C 238 178, 234 180, 234 184 C 240 192, 232 198, 224 196'
      },
      // Step 2: layered pointed anime bangs radiating from crown + sharp cheek-hugging jaw tips
      {
        step: 2,
        kind: 'ink',
        d: 'M 134 136 C 126 164, 130 184, 142 200 C 144 184, 146 164, 150 146 M 148 118 C 144 144, 148 162, 156 172 C 162 156, 164 138, 166 122 M 166 112 C 168 148, 174 166, 180 178 C 186 166, 192 148, 194 112 M 194 122 C 196 138, 198 156, 204 172 C 212 162, 216 144, 212 118 M 210 146 C 214 164, 216 184, 218 200 C 230 184, 234 164, 226 136'
      },
      {
        step: 2,
        kind: 'ink',
        d: 'M 124 176 Q 124 192 134 198 M 236 176 Q 236 192 226 198',
        strokeWidth: 1.7
      },
      {
        step: 2,
        kind: 'detail',
        d: 'M 176 72 Q 158 84 148 106 M 184 72 Q 204 82 214 104 M 138 106 Q 122 122 126 146 M 222 106 Q 238 122 234 146 M 168 96 Q 160 116 158 136 M 192 96 Q 200 116 202 136',
        strokeWidth: 1.25,
        opacity: 0.78
      },
      // Step 3: soft bust skin + pastel ice-blue hair base + cool anime shadows + flow strands
      ...standardBustShading(3),
      {
        step: 3,
        kind: 'shade',
        d: 'M 136 196 C 122 194, 114 186, 108 176 C 116 176, 120 172, 122 168 C 110 164, 102 154, 100 144 C 108 144, 114 140, 116 134 C 106 128, 100 118, 104 106 C 112 108, 118 106, 122 102 C 110 96, 104 86, 108 78 C 122 80, 134 80, 144 76 C 144 66, 150 58, 158 54 C 160 64, 166 68, 174 68 C 178 56, 188 46, 198 44 C 192 56, 194 64, 202 68 C 214 62, 226 64, 232 72 C 224 76, 224 80, 230 82 C 244 82, 252 90, 254 98 C 244 102, 240 106, 242 110 C 254 116, 258 128, 254 138 C 246 140, 242 144, 244 148 C 254 156, 254 168, 246 178 C 238 178, 234 180, 234 184 C 240 192, 232 198, 224 196 L 218 200 C 216 182, 214 162, 212 148 Q 208 164 204 172 Q 198 152 194 136 Q 188 162 180 178 Q 172 162 166 136 Q 162 152 156 172 Q 152 164 148 148 C 146 162, 144 182, 142 200 Z',
        fill: 'url(#g-anime-hair)',
        opacity: 0.58
      },
      {
        step: 3,
        kind: 'shade',
        d: 'M 108 176 Q 122 166 134 158 L 142 200 C 128 198, 114 190, 108 176 Z M 246 178 Q 236 166 226 158 L 218 200 C 232 198, 242 190, 246 178 Z M 168 150 Q 180 166 192 150 L 180 178 Z',
        fill: 'url(#g-anime-hair-shadow)',
        opacity: 0.56
      },
      {
        step: 3,
        kind: 'shade',
        d: 'M 146 164 Q 162 178 180 182 Q 198 178 214 164 Q 198 186 180 186 Q 162 186 146 164 Z',
        fill: 'url(#g-anime-hair-shadow)',
        opacity: 0.24,
        soft: true
      },
      {
        step: 3,
        kind: 'detail',
        d: 'M 182 90 Q 174 128 180 166 M 174 94 Q 156 124 154 158 M 190 94 Q 206 124 206 158 M 148 86 Q 124 108 116 144 M 214 86 Q 236 108 242 144',
        strokeWidth: 1.15,
        opacity: 0.68
      },
      // Step 4: crisp anime crown highlight segments + dynamic flyaways
      {
        step: 4,
        kind: 'highlight',
        d: 'M 136 108 Q 146 98 156 102 M 164 96 Q 178 90 194 96 M 204 102 Q 214 98 224 108',
        strokeWidth: 4.5,
        opacity: 0.9,
        soft: true
      },
      {
        step: 4,
        kind: 'highlight',
        d: 'M 176 136 L 181 125 L 185 136 L 180 140 Z',
        fill: '#ffffff',
        opacity: 0.85
      },
      {
        step: 4,
        kind: 'detail',
        d: 'M 196 46 Q 208 42 216 48 M 104 114 Q 94 116 94 126 M 254 120 Q 264 122 262 134',
        strokeWidth: 1.15,
        opacity: 0.65
      }
    ]
  },
  {
    id: 'n4-corto-liso-bob',
    levelId: 'nivel-4',
    order: 14,
    title: 'Corto Liso y Bob con Fleco Recto',
    subtitle: 'Silueta curva que abraza las mejillas y flequillo liso en bloque con aberturas',
    emoji: '✂️',
    category: 'pelos-cortos',
    difficulty: 'Intermedio',
    durationMinutes: 11,
    materials: ['Lápices HB y 2B', 'Lápiz celeste pastel (opcional)', 'Goma limpia', 'Hoja de dibujo'],
    viewBox: '0 0 360 360',
    steps: [
      {
        title: 'Busto base y curva de aire sobre el cráneo',
        instruction:
          'Con HB trazá el círculo del cráneo, la línea media y el arco guía de volumen bien separado arriba de la cabeza. Dibujá la mandíbula suave, el cuello, los hombros y los breteles oscuros.',
        tip: 'En un corte bob lacio, dejar un arco bien redondeado arriba del cráneo evita que el pelo se vea aplastado.',
        action: 'suave'
      },
      {
        title: 'Silueta del bob abrazando las mejillas',
        instruction:
          'Dibujá el contorno liso cayendo desde la coronilla con una curva elegante hacia afuera y cerrándose hacia adentro a la altura del mentón: un lado bien redondito y el otro con una punta en capa suave.',
        tip: 'Esa pequeña asimetría entre la punta izquierda y la derecha hace que el bob anime se vea natural y vivo.',
        action: 'normal'
      },
      {
        title: 'Flequillo recto en bloque con aberturas chiquitas',
        instruction:
          'Trazá el borde horizontal del fleco liso por encima de la línea guía de los ojos y cortalo con 3 o 4 aberturas triangulares muy finitas. Agregá los dos mechones verticales que enmarcan las mejillas.',
        tip: 'Nunca hagas el flequillo recto como una regla cerrada: las mini aberturas en "V" le dan textura real de cabello.',
        action: 'normal'
      },
      {
        title: 'Tono suave anime y sombra bajo el fleco y la nuca',
        instruction:
          'Aplicá el tono base celeste o grafito clarito en todo el bob y oscurecé suavemente la cara interna de las puntas (debajo de las mejillas), el hueco tras el cuello y una franja fina debajo del fleco recto.',
        tip: 'La sombra interna en las puntas del bob es el secreto para que se sienta que el pelo envuelve la cabeza en 3D.',
        action: 'firme'
      },
      {
        title: 'Halo curvo de brillo lacio y hebras finas',
        instruction:
          'Con goma limpia levantá un arco continuo de brillo siguiendo la curva de la cabeza y dos destellitos en los laterales lisos. Sumá dos pelitos finos en las puntas.',
        tip: 'En el pelo lacio el brillo se ve mucho más limpio, ancho y continuo que en el pelo rizado.',
        action: 'goma'
      }
    ],
    annotations: [
      {
        step: 0,
        hideFromStep: 3,
        targetX: 180,
        targetY: 74,
        labelX: 344,
        labelY: 46,
        text: 'aire sobre el cráneo',
        align: 'end'
      },
      {
        step: 1,
        targetX: 105,
        targetY: 174,
        labelX: 14,
        labelY: 204,
        text: 'curva que abraza',
        align: 'start'
      },
      {
        step: 2,
        targetX: 180,
        targetY: 148,
        labelX: 346,
        labelY: 108,
        text: 'fleco recto en bloque',
        align: 'end'
      }
    ],
    strokes: [
      ...standardBustGuides(180, 78),
      ...standardBustInk(),
      // Step 1: sleek curved bob silhouette (image_2 "CORTE LISO / FLECO LISO")
      {
        step: 1,
        kind: 'ink',
        d: 'M 180 76 C 138 76, 114 102, 108 142 C 102 170, 96 190, 112 202 C 122 210, 134 206, 144 200'
      },
      {
        step: 1,
        kind: 'ink',
        d: 'M 180 76 C 222 76, 246 102, 252 142 C 258 166, 260 184, 244 198 C 236 206, 226 212, 218 214'
      },
      {
        step: 1,
        kind: 'ink',
        d: 'M 144 200 C 136 184, 134 162, 140 132 M 218 214 C 228 194, 232 168, 224 132',
        strokeWidth: 1.9
      },
      // Step 2: blunt straight bangs with crisp mini V-notches + cheek-framing curtains
      {
        step: 2,
        kind: 'ink',
        d: 'M 142 148 L 154 148 L 157 136 L 160 148 L 176 148 L 179 134 L 182 148 L 198 148 L 201 137 L 204 148 L 222 148'
      },
      {
        step: 2,
        kind: 'ink',
        d: 'M 142 124 C 138 152, 138 180, 146 202 M 222 124 C 228 152, 228 184, 220 212 M 244 156 C 246 176, 242 192, 230 204',
        strokeWidth: 1.85
      },
      {
        step: 2,
        kind: 'detail',
        d: 'M 150 116 L 148 144 M 168 112 L 168 144 M 190 112 L 190 144 M 212 116 L 214 144 M 126 112 C 118 142, 116 172, 124 196 M 234 112 C 242 142, 244 170, 236 192',
        strokeWidth: 1.2,
        opacity: 0.72
      },
      // Step 3: soft skin + pastel ice-blue hair base + inner bob & bang shadows
      ...standardBustShading(3),
      {
        step: 3,
        kind: 'shade',
        d: 'M 180 76 C 138 76, 114 102, 108 142 C 102 170, 96 190, 112 202 C 122 210, 134 206, 144 200 L 142 148 L 222 148 L 220 212 C 228 210, 236 206, 244 198 C 260 184, 258 166, 252 142 C 246 102, 222 76, 180 76 Z',
        fill: 'url(#g-anime-hair)',
        opacity: 0.58
      },
      {
        step: 3,
        kind: 'shade',
        d: 'M 104 174 C 112 178, 126 176, 138 172 L 144 200 C 132 208, 118 208, 112 202 C 102 194, 102 184, 104 174 Z M 252 170 C 242 178, 232 182, 224 182 L 218 214 C 228 210, 238 204, 244 198 C 254 188, 254 178, 252 170 Z',
        fill: 'url(#g-anime-hair-shadow)',
        opacity: 0.56
      },
      {
        step: 3,
        kind: 'shade',
        d: 'M 142 148 L 222 148 L 222 157 Q 182 155 142 157 Z',
        fill: 'url(#g-anime-hair-shadow)',
        opacity: 0.25,
        soft: true
      },
      {
        step: 3,
        kind: 'detail',
        d: 'M 180 78 C 166 94, 162 118, 160 144 M 180 78 C 194 94, 198 118, 200 144 M 156 86 C 132 108, 126 146, 130 192 M 204 86 C 228 108, 234 146, 230 194',
        strokeWidth: 1.15,
        opacity: 0.65
      },
      // Step 4: sleek continuous anime halo highlight + subtle flyaways
      {
        step: 4,
        kind: 'highlight',
        d: 'M 124 122 C 142 98, 218 98, 236 122 C 220 110, 140 110, 124 122 Z',
        fill: '#ffffff',
        opacity: 0.88
      },
      {
        step: 4,
        kind: 'highlight',
        d: 'M 114 156 Q 112 172 118 184 M 246 154 Q 248 168 242 180',
        strokeWidth: 4,
        opacity: 0.82,
        soft: true
      },
      {
        step: 4,
        kind: 'detail',
        d: 'M 106 178 Q 98 190 106 200 M 252 172 Q 260 184 252 194',
        strokeWidth: 1.1,
        opacity: 0.56
      }
    ]
  },
  {
    id: 'n4-corto-ondulado',
    levelId: 'nivel-4',
    order: 15,
    title: 'Corte Corto Ondulado y En Capas',
    subtitle: 'Ondas en "S" esponjosas que se abren a los costados y flequillo suave',
    emoji: '🌊',
    category: 'pelos-cortos',
    difficulty: 'Intermedio',
    durationMinutes: 12,
    materials: ['Lápices HB y 2B', 'Lápiz celeste pastel (opcional)', 'Goma moldeable o común', 'Hoja de dibujo'],
    viewBox: '0 0 360 360',
    steps: [
      {
        title: 'Busto anime, raya central y curvas guía en "S"',
        instruction:
          'Con HB trazá el cráneo, la línea central, el punto de raya arriba y dos curvas guía en forma de "S" abriéndose a la altura de las mejillas. Completá la mandíbula, cuello y busto con breteles.',
        tip: 'El corte ondulado tiene forma de campana liviana o nube: angosto arriba y más aireado cerca de las mejillas.',
        action: 'suave'
      },
      {
        title: 'Volumen esponjoso con ondas abiertas a los costados',
        instruction:
          'Construí la silueta externa siguiendo las curvas en "S": dejá que el cabello se infle suavemente hacia afuera a la altura de los oídos y se cierre con puntitas livianas hacia la mandíbula.',
        tip: 'Pensá cada costado como una ola suave que sube, se abre y gira hacia adentro en la punta.',
        action: 'normal'
      },
      {
        title: 'Flequillo suave en curvas y capas con vuelo',
        instruction:
          'Dibujá el flequillo con mechones curvos que se juntan en ondas suaves sobre la frente y sumá dos capas de puntitas asomando por debajo de las ondas laterales.',
        tip: 'En un corte ondulado el fleco también acompaña el ritmo curvo: evitá trazos completamente rectos.',
        action: 'normal'
      },
      {
        title: 'Sombreado debajo de cada onda y detrás de la mandíbula',
        instruction:
          'Pintá la base celeste o gris clarito sobre el cabello y sombreá con más fuerza la panza inferior de las ondas laterales, el hueco junto a la mandíbula y la sombra del cuello.',
        tip: 'Oscurecer la parte de abajo de cada lóbulo ondulado hace que el cabello parezca flotar esponjoso.',
        action: 'firme'
      },
      {
        title: 'Brillos en las crestas y mechoncitos al aire',
        instruction:
          'Con la goma levantá luces suaves en la parte más alta de cada onda y en la coronilla. Terminá con 3 o 4 mechoncitos ondulados sueltos escapando a los costados.',
        tip: 'Los brillos curvos acompañan siempre el lomo de la onda, nunca la parte hundida.',
        action: 'goma'
      }
    ],
    annotations: [
      {
        step: 0,
        hideFromStep: 3,
        targetX: 180,
        targetY: 80,
        labelX: 344,
        labelY: 48,
        text: 'raya central suave',
        align: 'end'
      },
      {
        step: 1,
        targetX: 100,
        targetY: 164,
        labelX: 14,
        labelY: 148,
        text: 'mechones en S',
        align: 'start'
      },
      {
        step: 2,
        targetX: 248,
        targetY: 194,
        labelX: 346,
        labelY: 226,
        text: 'capas hacia afuera',
        align: 'end'
      }
    ],
    strokes: [
      ...standardBustGuides(180, 82),
      {
        step: 0,
        kind: 'guide',
        d: 'M 150 86 C 122 108, 126 142, 102 168 C 94 178, 106 196, 126 200 M 210 86 C 238 108, 234 142, 258 168 C 266 178, 254 196, 234 200',
        hideFromStep: 3
      },
      ...standardBustInk(),
      // Step 1: fluffy wavy outward-flaring bob silhouette (image_2 "CORTE CORTO / ONDULADO")
      {
        step: 1,
        kind: 'ink',
        d: 'M 180 80 C 150 76, 126 94, 118 122 C 110 144, 92 154, 96 178 C 98 196, 116 202, 130 198 Q 124 208 138 210'
      },
      {
        step: 1,
        kind: 'ink',
        d: 'M 180 80 C 210 76, 234 94, 242 122 C 250 144, 268 154, 264 178 C 262 196, 244 202, 230 198 Q 236 208 222 210'
      },
      {
        step: 1,
        kind: 'ink',
        d: 'M 128 96 Q 114 102 108 112 M 232 96 Q 246 102 252 112',
        strokeWidth: 1.65
      },
      // Step 2: soft scalloped wavy bangs + layered inner curls & tips
      {
        step: 2,
        kind: 'ink',
        d: 'M 134 126 C 124 152, 130 178, 146 194 C 140 176, 142 154, 152 132 M 152 122 C 148 144, 154 162, 164 168 C 170 156, 174 140, 178 120 M 178 120 C 178 144, 178 162, 182 172 C 190 158, 194 142, 196 122 M 196 122 C 202 146, 206 164, 216 168 C 224 154, 224 138, 220 124 M 226 126 C 236 152, 230 178, 214 194 C 220 176, 218 154, 208 132'
      },
      {
        step: 2,
        kind: 'ink',
        d: 'M 106 170 C 108 186, 120 194, 134 190 M 254 170 C 252 186, 240 194, 226 190',
        strokeWidth: 1.8
      },
      {
        step: 2,
        kind: 'detail',
        d: 'M 180 82 C 164 96, 158 116, 162 142 M 180 82 C 196 96, 202 116, 198 142 M 156 88 C 134 106, 126 138, 114 166 M 204 88 C 226 106, 234 138, 246 166',
        strokeWidth: 1.25,
        opacity: 0.72
      },
      // Step 3: soft bust skin + pastel blue wavy mass + deep shadows under wavy lobes
      ...standardBustShading(3),
      {
        step: 3,
        kind: 'shade',
        d: 'M 180 80 C 150 76, 126 94, 118 122 C 110 144, 92 154, 96 178 C 98 196, 116 202, 130 198 Q 134 206 144 194 C 142 174, 146 156, 152 146 Q 158 164 164 168 Q 172 152 176 146 Q 178 164 182 172 Q 190 156 196 146 Q 204 164 216 168 Q 214 156 218 146 C 220 162, 222 178, 214 194 Q 226 206 230 198 C 244 202, 262 196, 264 178 C 268 154, 250 144, 242 122 C 234 94, 210 76, 180 80 Z',
        fill: 'url(#g-anime-hair)',
        opacity: 0.58
      },
      {
        step: 3,
        kind: 'shade',
        d: 'M 98 176 C 110 174, 126 170, 136 164 L 144 194 C 132 204, 108 202, 98 176 Z M 262 176 C 250 174, 234 170, 224 164 L 216 194 C 228 204, 252 202, 262 176 Z',
        fill: 'url(#g-anime-hair-shadow)',
        opacity: 0.58
      },
      {
        step: 3,
        kind: 'shade',
        d: 'M 148 162 Q 180 180 212 162 Q 180 186 148 162 Z',
        fill: 'url(#g-anime-hair-shadow)',
        opacity: 0.24,
        soft: true
      },
      {
        step: 3,
        kind: 'detail',
        d: 'M 122 148 C 110 164, 110 180, 122 188 M 238 148 C 250 164, 250 180, 238 188 M 168 112 Q 162 134 166 154 M 192 112 Q 198 134 194 154',
        strokeWidth: 1.15,
        opacity: 0.68
      },
      // Step 4: bouncy wave-crest highlights + delicate connected curl wisps
      {
        step: 4,
        kind: 'highlight',
        d: 'M 134 108 Q 154 94 174 102 M 186 102 Q 206 94 226 108 M 104 162 Q 112 146 126 146 M 256 162 Q 248 146 234 146',
        strokeWidth: 4.5,
        opacity: 0.9,
        soft: true
      },
      {
        step: 4,
        kind: 'detail',
        d: 'M 98 182 Q 92 196 104 204 M 262 182 Q 268 196 256 204 M 116 124 Q 104 134 102 146 M 244 124 Q 256 134 258 146',
        strokeWidth: 1.15,
        opacity: 0.62
      }
    ]
  },
  {
    id: 'n4-flequillos-y-volumen',
    levelId: 'nivel-4',
    order: 16,
    title: 'Flequillos Anime: Cuadrado, Diagonal y Hacia Atrás',
    subtitle: 'Cómo el nacimiento del cabello cambia la caída: fleco que cubre vs volumen elevado',
    emoji: '💫',
    category: 'pelos-cortos',
    difficulty: 'Avanzado',
    durationMinutes: 14,
    materials: ['Lápices HB y 2B', 'Lápiz celeste pastel (opcional)', 'Goma lápiz', 'Hoja de dibujo'],
    viewBox: '0 0 360 360',
    steps: [
      {
        title: 'Dos bustos gemelos y la dirección de nacimiento',
        instruction:
          'Con HB trazá dos cabezas anime iguales lado a lado con sus bustos limpios. A la izquierda marcá el punto arriba con flechas cayendo hacia abajo; a la derecha marcá la línea de frente despejada con arcos subiendo hacia atrás.',
        tip: 'El mismo rostro cambia por completo de personalidad solo con mover hacia dónde nace y viaja el flequillo.',
        action: 'suave'
      },
      {
        title: 'Siluetas opuestas: bob cuadrado vs copete elevado',
        instruction:
          'A la izquierda envolvé el cráneo con un corte bob redondeado y pegadito. A la derecha levantá una gran ola de volumen hacia atrás en tres gajos suaves bien arriba de la frente y dejá caer el cabello largo y lacio a los costados.',
        tip: 'Para el peinado hacia atrás el secreto es dibujar la "cresta" de volumen flotando alto sobre la línea del nacimiento.',
        action: 'normal'
      },
      {
        title: 'Fleco cuadrado en diagonal vs mechones peinados atrás',
        instruction:
          'En el busto izquierdo cortá el fleco en un bloque largo diagonal que cubre la zona de los ojos con finas aberturas. En el derecho trazá mechones curvos que nacen en la frente y se arquean hacia atrás en capas.',
        tip: 'En el fleco cuadrado mantené las puntas parejas en diagonal; en el volumen hacia atrás curvás las hebras como un abanico.',
        action: 'normal'
      },
      {
        title: 'Sombras de profundidad y volumen en ambos estilos',
        instruction:
          'Aplicá la base celeste o gris suave a los dos peinados. Oscurecé debajo del fleco cuadrado y en la nuca izquierda, y en el derecho sombreá la raíz del copete y las sombras detrás del cuello.',
        tip: 'Sombrear la base de la frente donde nace el copete hace que el volumen hacia atrás salte hacia adelante.',
        action: 'firme'
      },
      {
        title: 'Brillos siguiendo cada dirección y toque final',
        instruction:
          'Con goma levantá un brillo horizontal curvo sobre el bob cuadrado y reflejos en abanico sobre el lomo alto del copete peinado hacia atrás.',
        tip: 'Fijate cómo el brillo también obedece la forma del peinado: horizontal en el bob, radial en el volumen elevado.',
        action: 'goma'
      }
    ],
    annotations: [
      {
        step: 0,
        hideFromStep: 3,
        targetX: 100,
        targetY: 98,
        labelX: 14,
        labelY: 40,
        text: 'nace arriba y cae',
        align: 'start'
      },
      {
        step: 1,
        targetX: 260,
        targetY: 78,
        labelX: 346,
        labelY: 40,
        text: 'volumen hacia atrás',
        align: 'end'
      },
      {
        step: 2,
        targetX: 88,
        targetY: 170,
        labelX: 14,
        labelY: 222,
        text: 'fleco cuadrado',
        align: 'start'
      },
      {
        step: 2,
        targetX: 260,
        targetY: 122,
        labelX: 180,
        labelY: 336,
        text: 'frente despejada (sin fleco)',
        align: 'middle'
      }
    ],
    strokes: [
      // Step 0: dual skull guides, flow direction indicators & twin headless anime busts
      { step: 0, kind: 'guide', d: circlePath(100, 152, 38), hideFromStep: 3 },
      { step: 0, kind: 'guide', d: circlePath(260, 152, 38), hideFromStep: 3 },
      {
        step: 0,
        kind: 'guide',
        d: 'M 100 84 L 100 218 M 62 162 Q 100 166 138 162 M 260 64 L 260 218 M 222 162 Q 260 166 298 162',
        hideFromStep: 3
      },
      {
        step: 0,
        kind: 'guide',
        d: `${circlePath(100, 98, 4)} M 100 104 Q 88 134 86 164 M 100 104 Q 112 130 116 152 M 234 128 Q 246 92 260 76 M 286 128 Q 274 92 260 76`,
        hideFromStep: 3
      },
      {
        step: 0,
        kind: 'guide',
        d: 'M 180 54 L 180 314',
        opacity: 0.35
      },
      // Left bust (cx=100)
      {
        step: 0,
        kind: 'ink',
        d: 'M 64 156 C 64 182, 75 200, 100 210 C 125 200, 136 182, 136 156',
        strokeWidth: 1.9
      },
      {
        step: 0,
        kind: 'ink',
        d: 'M 86 204 C 86 222, 84 232, 74 238 C 56 246, 38 252, 32 274 L 30 288 L 170 288 L 168 274 C 162 252, 144 246, 126 238 C 116 232, 114 222, 114 204',
        strokeWidth: 1.8
      },
      {
        step: 0,
        kind: 'ink',
        d: 'M 56 246 L 66 242 L 70 288 L 58 288 Z M 144 246 L 134 242 L 130 288 L 142 288 Z',
        fill: '#1f2937',
        stroke: '#0f172a',
        strokeWidth: 0.8
      },
      // Right bust (cx=260)
      {
        step: 0,
        kind: 'ink',
        d: 'M 224 156 C 224 182, 235 200, 260 210 C 285 200, 296 182, 296 156',
        strokeWidth: 1.9
      },
      {
        step: 0,
        kind: 'ink',
        d: 'M 246 204 C 246 222, 244 232, 234 238 C 216 246, 198 252, 192 274 L 190 288 L 330 288 L 328 274 C 322 252, 304 246, 286 238 C 276 232, 274 222, 274 204',
        strokeWidth: 1.8
      },
      {
        step: 0,
        kind: 'ink',
        d: 'M 230 242 L 240 239 L 243 288 L 232 288 Z M 290 242 L 280 239 L 277 288 L 288 288 Z',
        fill: '#1f2937',
        stroke: '#0f172a',
        strokeWidth: 0.8
      },
      // Step 1: Left square bob silhouette (image_2 #4) & Right 3-ridge swept-back volume + long hair (image_3 #9)
      {
        step: 1,
        kind: 'ink',
        d: 'M 100 94 C 66 94, 48 118, 48 154 C 48 176, 56 190, 68 194 M 100 94 C 134 94, 152 118, 152 154 C 152 176, 144 190, 132 194'
      },
      {
        step: 1,
        kind: 'ink',
        d: 'M 224 128 C 212 112, 214 90, 230 82 Q 238 74 246 78 C 252 68, 268 68, 274 78 Q 282 74 290 82 C 306 90, 308 112, 296 128'
      },
      {
        step: 1,
        kind: 'ink',
        d: 'M 222 128 C 208 158, 204 222, 198 302 Q 210 284 216 254 Q 214 282 222 308 M 298 128 C 312 158, 316 222, 322 302 Q 310 284 304 254 Q 306 282 298 308'
      },
      // Step 2: Left eye-covering square-diagonal bangs + Right swept-back ridges & framing locks
      {
        step: 2,
        kind: 'ink',
        d: 'M 64 176 L 74 174 L 77 164 L 79 173 L 92 170 L 95 158 L 98 168 L 110 164 L 114 142 C 122 154, 128 168, 128 190 M 64 134 C 60 156, 62 176, 70 194 M 136 134 C 140 156, 138 178, 130 194'
      },
      {
        step: 2,
        kind: 'ink',
        d: 'M 224 128 Q 238 118 248 122 Q 260 112 272 122 Q 282 118 296 128'
      },
      {
        step: 2,
        kind: 'ink',
        d: 'M 226 128 C 222 164, 224 216, 222 308 M 294 128 C 298 164, 296 216, 298 308',
        strokeWidth: 1.8
      },
      {
        step: 2,
        kind: 'detail',
        d: 'M 100 96 C 84 116, 78 142, 76 170 M 100 96 C 94 120, 92 144, 92 166 M 100 96 C 110 116, 114 134, 114 148 M 120 104 C 132 124, 136 150, 134 184',
        strokeWidth: 1.15,
        opacity: 0.72
      },
      {
        step: 2,
        kind: 'detail',
        d: 'M 234 122 C 232 102, 240 86, 248 78 M 248 120 C 248 98, 254 80, 260 72 M 272 120 C 272 98, 266 80, 260 72 M 286 122 C 288 102, 280 86, 272 78 M 214 176 L 210 272 M 306 176 L 310 272',
        strokeWidth: 1.2,
        opacity: 0.78
      },
      // Step 3: soft bust skin + crisp black straps + pastel ice-blue anime shading on both hairstyles
      {
        step: 3,
        kind: 'shade',
        d: 'M 64 156 C 64 182, 75 200, 100 210 C 125 200, 136 182, 136 156 L 136 146 L 64 146 Z M 86 204 C 86 222, 84 232, 74 238 C 56 246, 38 252, 32 274 L 30 288 L 170 288 L 168 274 C 162 252, 144 246, 126 238 C 116 232, 114 222, 114 204 Q 100 214 86 204 Z',
        fill: 'url(#g-skin-soft)',
        opacity: 0.44
      },
      {
        step: 3,
        kind: 'shade',
        d: 'M 224 128 C 224 182, 235 200, 260 210 C 285 200, 296 182, 296 128 Q 260 116 224 128 Z M 246 204 C 246 222, 244 232, 234 238 C 216 246, 198 252, 192 274 L 190 288 L 330 288 L 328 274 C 322 252, 304 246, 286 238 C 276 232, 274 222, 274 204 Q 260 214 246 204 Z',
        fill: 'url(#g-skin-soft)',
        opacity: 0.44
      },
      {
        step: 3,
        kind: 'shade',
        d: 'M 86 204 Q 100 214 114 204 L 114 224 Q 100 234 86 224 Z M 246 204 Q 260 214 274 204 L 274 224 Q 260 234 246 224 Z',
        fill: '#d8a39d',
        opacity: 0.44
      },
      {
        step: 3,
        kind: 'shade',
        d: 'M 56 246 L 66 242 L 70 288 L 58 288 Z M 144 246 L 134 242 L 130 288 L 142 288 Z M 230 242 L 240 239 L 243 288 L 232 288 Z M 290 242 L 280 239 L 277 288 L 288 288 Z',
        fill: '#1e293b',
        opacity: 0.94
      },
      // Left bob pastel fill & shadow
      {
        step: 3,
        kind: 'shade',
        d: 'M 100 94 C 66 94, 48 118, 48 154 C 48 176, 56 190, 68 194 L 64 176 L 110 164 L 114 142 C 122 154, 128 168, 128 190 L 132 194 C 144 190, 152 176, 152 154 C 152 118, 134 94, 100 94 Z',
        fill: 'url(#g-anime-hair)',
        opacity: 0.58
      },
      {
        step: 3,
        kind: 'shade',
        d: 'M 50 164 C 54 178, 60 188, 68 194 L 64 176 Z M 150 164 C 146 178, 140 188, 132 194 L 128 170 Z M 66 176 L 110 164 L 112 171 L 68 182 Z',
        fill: 'url(#g-anime-hair-shadow)',
        opacity: 0.46
      },
      // Right swept-back volume + long hair pastel fill & shadows
      {
        step: 3,
        kind: 'shade',
        d: 'M 224 128 C 212 112, 214 90, 230 82 Q 238 74 246 78 C 252 68, 268 68, 274 78 Q 282 74 290 82 C 306 90, 308 112, 296 128 Q 282 118 272 122 Q 260 112 248 122 Q 238 118 224 128 Z',
        fill: 'url(#g-anime-hair)',
        opacity: 0.58
      },
      {
        step: 3,
        kind: 'shade',
        d: 'M 222 128 C 208 158, 204 222, 198 302 Q 210 284 216 254 Q 214 282 222 308 C 224 216, 222 164, 226 128 Z M 298 128 C 312 158, 316 222, 322 302 Q 310 284 304 254 Q 306 282 298 308 C 296 216, 298 164, 294 128 Z',
        fill: 'url(#g-anime-hair)',
        opacity: 0.58
      },
      {
        step: 3,
        kind: 'shade',
        d: 'M 226 126 Q 260 108 294 126 Q 260 120 226 126 Z M 224 190 L 244 206 L 244 236 L 222 252 Z M 296 190 L 276 206 L 276 236 L 298 252 Z',
        fill: 'url(#g-anime-hair-shadow)',
        opacity: 0.54
      },
      // Step 4: directional anime highlights on both hairstyles
      {
        step: 4,
        kind: 'highlight',
        d: 'M 64 134 C 78 114, 122 114, 136 134 C 122 124, 78 124, 64 134 Z',
        fill: '#ffffff',
        opacity: 0.88
      },
      {
        step: 4,
        kind: 'highlight',
        d: 'M 230 104 Q 246 86 260 82 Q 274 86 290 104',
        strokeWidth: 4.5,
        opacity: 0.9,
        soft: true
      },
      {
        step: 4,
        kind: 'highlight',
        d: 'M 210 218 L 214 248 M 310 218 L 306 248',
        strokeWidth: 3.2,
        opacity: 0.8,
        soft: true
      }
    ]
  }
];
