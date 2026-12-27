import type { DrawingLesson } from '../types';
import { circlePath, ellipsePath } from './svgHelpers';

export const LEVEL_3_LESSONS: DrawingLesson[] = [
  {
    id: 'n3-torso-corazon-caja',
    levelId: 'nivel-3',
    order: 9,
    title: 'Torso Maniquí: Hombros, Pecho y "Corazón-Caja"',
    subtitle: 'Proporción cabeza-hombros, bolitas articulares, cintura estilizada y bloque de cadera',
    emoji: '📐',
    category: 'maniqui',
    difficulty: 'Base',
    durationMinutes: 12,
    materials: ['Lápices HB y 2B', 'Goma', 'Hoja de dibujo'],
    viewBox: '0 0 360 360',
    steps: [
      {
        title: 'Eje central, cabeza grande y ancho de hombros',
        instruction:
          'Con lápiz HB muy suave trazá la línea vertical de simetría, el círculo grande de la cabeza con su cruz (+) y las marcas horizontales de hombros, cintura y cadera. Fijate que los hombros son apenas un poquito más anchos que la cabeza.',
        tip: '¡Clave del estilo anime! Mantener la cabeza grande y los hombros delicados hace que el personaje se vea juvenil y armonioso al instante.',
        action: 'suave'
      },
      {
        title: 'Bolitas de hombros, círculos del pecho y "corazón-caja"',
        instruction:
          'Definí el contorno anime de la cabeza, las orejitas y el cuello fino. Colocá dos bolitas redondas para los hombros, dos círculos suaves para el pecho y afiná el torso hacia la cintura formando una especie de "corazón-caja" con punta suave abajo.',
        tip: 'Usá curvas livianas y sutiles: evitá líneas demasiado rígidas o cuadradas para conservar esa silueta fresca y natural.',
        action: 'normal'
      },
      {
        title: 'Bloque de cadera, codos y comienzo de extremidades',
        instruction:
          'Desde la cintura abrí suavemente las curvas de la cadera y cerrá el bloque pélvico en forma de trusa limpia. Sumá los segmentos tubulares de los brazos hasta las bolitas de los codos (justo a la altura de la cintura) y el arranque de los muslos.',
        tip: 'Pensar la cadera como un bloque limpio hace facilísimo encajar después las piernas y cualquier pose sin perder equilibrio.',
        action: 'firme'
      },
      {
        title: 'Volumen de maniquí en grafito y brillos suaves',
        instruction:
          'Con 2B muy liviano sombreá el costado derecho de cada forma (cabeza, pecho, cintura y cadera) y debajo del mentón. Levantá un toquecito de luz con la goma en el borde izquierdo para sentir el maniquí en 3D.',
        tip: 'Sombrear suavemente las bolitas articulares y el pecho te ayuda a recordar siempre que el cuerpo tiene volumen y no es plano.',
        action: 'goma'
      }
    ],
    annotations: [
      {
        step: 0,
        targetX: 214,
        targetY: 74,
        labelX: 254,
        labelY: 64,
        text: 'Cabeza grande',
        align: 'start'
      },
      {
        step: 1,
        targetX: 237,
        targetY: 148,
        labelX: 258,
        labelY: 130,
        text: 'Hombros >\ncabeza',
        align: 'start'
      },
      {
        step: 1,
        targetX: 148,
        targetY: 216,
        labelX: 106,
        labelY: 208,
        text: 'Corazón-caja',
        align: 'end'
      },
      {
        step: 2,
        targetX: 224,
        targetY: 270,
        labelX: 258,
        labelY: 268,
        text: 'Bloque de\ncadera',
        align: 'start'
      }
    ],
    strokes: [
      // Step 0: Symmetry axis, head sphere, width comparison dashes & proportion bars
      { step: 0, kind: 'guide', d: 'M 180 22 L 180 344', hideFromStep: 3 },
      { step: 0, kind: 'guide', d: circlePath(180, 74, 34), hideFromStep: 3 },
      { step: 0, kind: 'guide', d: 'M 146 74 L 146 154 M 214 74 L 214 154', hideFromStep: 2 },
      {
        step: 0,
        kind: 'guide',
        d: 'M 118 150 L 242 150 M 142 236 L 218 236 M 126 272 L 234 272',
        hideFromStep: 3
      },
      { step: 0, kind: 'guide', d: circlePath(136, 150, 13) + ' ' + circlePath(224, 150, 13), hideFromStep: 2 },

      // Step 1: Anime head + crosshairs + ears + neck + shoulder joints + chest circles + boxy-heart torso
      {
        step: 1,
        kind: 'ink',
        d: 'M 146 74 C 146 53 161 40 180 40 C 199 40 214 53 214 74 C 214 91 209 105 198 113 L 180 122 L 162 113 C 151 105 146 91 146 74 Z'
      },
      {
        step: 1,
        kind: 'ink',
        d: 'M 146 82 C 138 80 137 94 147 97 M 214 82 C 222 80 223 94 213 97',
        strokeWidth: 1.9
      },
      { step: 1, kind: 'detail', d: 'M 180 58 L 180 100 M 162 82 L 198 82', strokeWidth: 1.3, opacity: 0.72 },
      {
        step: 1,
        kind: 'ink',
        d: 'M 169 118 L 168 136 M 191 118 L 192 136 M 168 135 Q 152 138 136 145 M 192 135 Q 208 138 224 145'
      },
      // Shoulder ball-joints
      { step: 1, kind: 'ink', d: circlePath(136, 150, 13), strokeWidth: 2 },
      { step: 1, kind: 'ink', d: circlePath(224, 150, 13), strokeWidth: 2 },
      // Two soft chest circles + clean ribcage arch right underneath
      { step: 1, kind: 'ink', d: circlePath(161, 181, 17.5), strokeWidth: 1.9 },
      { step: 1, kind: 'ink', d: circlePath(199, 181, 17.5), strokeWidth: 1.9 },
      { step: 1, kind: 'ink', d: 'M 145 198 Q 180 192 215 198', strokeWidth: 1.8 },
      // Boxy-heart waist narrowing
      {
        step: 1,
        kind: 'ink',
        d: 'M 144 198 C 146 212 150 225 152 236 L 180 247 L 208 236 C 210 225 214 212 216 198'
      },
      // Subtle collarbone dashes
      {
        step: 1,
        kind: 'detail',
        d: 'M 152 154 Q 166 159 175 157 M 208 154 Q 194 159 185 157',
        strokeWidth: 1.3,
        opacity: 0.75
      },

      // Step 2: Pelvic brief block, upper arms with elbow joints, upper thighs
      {
        step: 2,
        kind: 'ink',
        d: 'M 152 236 C 142 248 136 258 136 270 Q 158 282 171 302 L 189 302 Q 202 282 224 270 C 224 258 218 248 208 236'
      },
      // Upper arms & elbow ball-joints (elbows sit right at waist height!)
      {
        step: 2,
        kind: 'ink',
        d: 'M 123 152 C 118 180 114 206 111 232 M 146 160 C 141 186 135 208 130 232'
      },
      {
        step: 2,
        kind: 'ink',
        d: 'M 237 152 C 242 180 246 206 249 232 M 214 160 C 219 186 225 208 230 232'
      },
      { step: 2, kind: 'ink', d: circlePath(120, 234, 10), strokeWidth: 1.9 },
      { step: 2, kind: 'ink', d: circlePath(240, 234, 10), strokeWidth: 1.9 },
      {
        step: 2,
        kind: 'ink',
        d: 'M 111 238 L 106 270 M 129 238 L 124 270 M 249 238 L 254 270 M 231 238 L 236 270',
        strokeWidth: 1.8
      },
      // Upper thigh flow
      {
        step: 2,
        kind: 'ink',
        d: 'M 136 270 C 127 296 126 320 128 342 M 171 302 C 169 318 166 332 162 342 M 224 270 C 233 296 234 320 232 342 M 189 302 C 191 318 194 332 198 342'
      },
      {
        step: 2,
        kind: 'detail',
        d: 'M 133 152 L 122 232 M 227 152 L 238 232 M 180 194 L 180 245',
        strokeWidth: 1.1,
        opacity: 0.45
      },

      // Step 3: Soft graphite mannequin shading & crisp rim highlights
      {
        step: 3,
        kind: 'shade',
        d: 'M 169 118 L 180 123 L 191 118 L 192 132 Q 180 136 168 132 Z',
        fill: 'url(#g-tb-soft)',
        opacity: 0.36,
        soft: true
      },
      {
        step: 3,
        kind: 'shade',
        d: 'M 192 44 C 207 49 214 62 214 74 C 214 91 209 105 198 113 L 180 122 C 192 106 198 84 192 44 Z',
        fill: 'url(#g-mannequin-tone)',
        opacity: 0.36,
        soft: true
      },
      {
        step: 3,
        kind: 'shade',
        d: 'M 180 192 Q 198 194 216 200 C 214 214 210 226 208 236 L 180 247 Z',
        fill: 'url(#g-lr-soft)',
        opacity: 0.3,
        soft: true
      },
      {
        step: 3,
        kind: 'shade',
        d: 'M 145 192 C 154 202 170 202 176 192 C 170 198 154 198 145 192 Z M 184 192 C 190 202 206 202 215 192 C 206 198 190 198 184 192 Z',
        fill: '#475569',
        opacity: 0.35,
        soft: true
      },
      {
        step: 3,
        kind: 'shade',
        d: 'M 180 247 L 208 236 C 218 248 224 258 224 270 Q 202 282 189 302 L 180 302 Z',
        fill: 'url(#g-mannequin-tone)',
        opacity: 0.34,
        soft: true
      },
      {
        step: 3,
        kind: 'shade',
        d: circlePath(136, 150, 12.5) + ' ' + circlePath(224, 150, 12.5) + ' ' + circlePath(120, 234, 9.5) + ' ' + circlePath(240, 234, 9.5),
        fill: 'url(#g-mannequin-tone)',
        opacity: 0.32
      },
      {
        step: 3,
        kind: 'highlight',
        d: 'M 154 58 C 150 68 150 82 156 94 M 148 176 Q 154 170 162 172 M 188 176 Q 194 170 202 172 M 142 252 Q 139 262 141 270',
        strokeWidth: 2.4,
        opacity: 0.88,
        soft: true
      }
    ]
  },
  {
    id: 'n3-brazos-articulaciones',
    levelId: 'nivel-3',
    order: 10,
    title: 'Brazos con Bolitas Articulares',
    subtitle: 'Brazo relajado largo vs. brazo doblado en la cadera con hombros, codos y muñecas',
    emoji: '💪',
    category: 'maniqui',
    difficulty: 'Base',
    durationMinutes: 12,
    materials: ['Lápices HB y 2B', 'Goma', 'Hoja de dibujo'],
    viewBox: '0 0 360 360',
    steps: [
      {
        title: 'Torso guía y líneas de largo de los brazos',
        instruction:
          'Con HB muy suave marcá un torso simple de referencia y dos líneas horizontales clave: la altura de la cintura (donde cae el codo) y la línea de la rodilla abajo. Trazá los ejes de un brazo relajado a la izquierda y uno doblado a la derecha.',
        tip: '¡Regla de oro del brazo! El codo queda a la altura de la cintura y, cuando el brazo cae relajado, la punta de los dedos llega casi hasta la rodilla.',
        action: 'suave'
      },
      {
        title: 'Bolitas de hombro, codo y muñeca',
        instruction:
          'Ubicá las tres bolitas en cada brazo: la más grande en el hombro, una mediana en el codo y una chiquita en la muñeca. Fijate que en el brazo doblado el antebrazo vuelve hacia la cadera sin perder el mismo largo.',
        tip: 'Si comparás el largo del brazo y el antebrazo con la punta de tu lápiz, te asegurás de que al doblarse no te queden ni muy cortos ni demasiado largos.',
        action: 'normal'
      },
      {
        title: 'Tubos suaves del brazo y manos simples',
        instruction:
          'Envolvé los ejes con curvas suaves y finitas (el antebrazo es apenitas más ancho cerca del codo y se afina hacia la muñeca). A la izquierda dibujá la mano relajada con el pulgar hacia adentro; a la derecha, la mano apoyada en la cadera.',
        tip: 'En el estilo maniquí anime las manos se simplifican primero como manoplas suaves del tamaño aproximado de la cara.',
        action: 'firme'
      },
      {
        title: 'Sombreado cilíndrico y luces en las articulaciones',
        instruction:
          'Sombreá suavemente el lado interno de cada segmento tubular y la parte baja de las bolitas articulares. Levantá con goma una línea finita de luz en el borde externo para darles volumen real.',
        tip: 'Tratar cada tramo del brazo como un cilindro suave te permite rotarlo a cualquier pose más adelante.',
        action: 'goma'
      }
    ],
    annotations: [
      {
        step: 0,
        targetX: 112,
        targetY: 150,
        labelX: 82,
        labelY: 144,
        text: 'Codo =\ncintura',
        align: 'end'
      },
      {
        step: 1,
        targetX: 262,
        targetY: 134,
        labelX: 280,
        labelY: 110,
        text: 'Codo\ndoblado',
        align: 'start'
      },
      {
        step: 2,
        targetX: 214,
        targetY: 184,
        labelX: 264,
        labelY: 194,
        text: 'Mano en\ncadera',
        align: 'start'
      },
      {
        step: 2,
        targetX: 98,
        targetY: 286,
        labelX: 82,
        labelY: 308,
        text: 'Casi a la\nrodilla',
        align: 'end'
      }
    ],
    strokes: [
      // Step 0: Reference torso guides, waist & knee horizontal guides, arm bone axes
      { step: 0, kind: 'guide', d: 'M 170 24 L 170 326', hideFromStep: 3 },
      { step: 0, kind: 'guide', d: 'M 88 150 L 222 150', hideFromStep: 3 },
      { step: 0, kind: 'guide', d: 'M 72 310 L 244 310', hideFromStep: 3 },
      { step: 0, kind: 'guide', d: 'M 126 66 L 112 150 L 100 230 L 97 284', hideFromStep: 2 },
      { step: 0, kind: 'guide', d: 'M 214 66 L 262 134 L 214 176', hideFromStep: 2 },
      {
        step: 0,
        kind: 'guide',
        d: circlePath(126, 66, 13) + ' ' + circlePath(112, 150, 10) + ' ' + circlePath(100, 230, 6.5),
        hideFromStep: 2
      },
      {
        step: 0,
        kind: 'guide',
        d: circlePath(214, 66, 13) + ' ' + circlePath(262, 134, 10) + ' ' + circlePath(214, 176, 6.5),
        hideFromStep: 2
      },

      // Step 1: Light reference mannequin torso + all 6 arm ball-joints
      {
        step: 1,
        kind: 'detail',
        d: 'M 159 26 L 158 44 Q 142 47 126 54 M 181 26 L 182 44 Q 198 47 214 54',
        strokeWidth: 1.5,
        opacity: 0.72
      },
      {
        step: 1,
        kind: 'detail',
        d: 'M 136 86 C 138 110 142 132 144 150 L 170 160 L 196 150 C 198 132 202 110 204 86',
        strokeWidth: 1.5,
        opacity: 0.72
      },
      {
        step: 1,
        kind: 'detail',
        d: circlePath(152, 98, 16) + ' ' + circlePath(188, 98, 16),
        strokeWidth: 1.3,
        opacity: 0.58
      },
      {
        step: 1,
        kind: 'detail',
        d: 'M 144 150 C 134 162 128 174 128 188 Q 148 200 162 218 L 178 218 Q 192 200 212 188 C 212 174 206 162 196 150',
        strokeWidth: 1.5,
        opacity: 0.72
      },
      {
        step: 1,
        kind: 'detail',
        d: 'M 128 188 C 120 228 120 270 124 310 M 162 218 C 158 252 152 282 146 310 M 212 188 C 220 228 220 270 216 310 M 178 218 C 182 252 188 282 194 310',
        strokeWidth: 1.4,
        opacity: 0.6
      },
      // Prominent arm ball-joints
      { step: 1, kind: 'ink', d: circlePath(126, 66, 13), strokeWidth: 2.1 },
      { step: 1, kind: 'ink', d: circlePath(112, 150, 10), strokeWidth: 2.1 },
      { step: 1, kind: 'ink', d: circlePath(100, 230, 6.5), strokeWidth: 2 },
      { step: 1, kind: 'ink', d: circlePath(214, 66, 13), strokeWidth: 2.1 },
      { step: 1, kind: 'ink', d: circlePath(262, 134, 10), strokeWidth: 2.1 },
      { step: 1, kind: 'ink', d: circlePath(214, 176, 6.5), strokeWidth: 2 },

      // Step 2: Smooth tubular arms + relaxed open hand (left) + bent hand on hip (right)
      // Left relaxed upper arm & forearm
      {
        step: 2,
        kind: 'ink',
        d: 'M 114 68 C 109 96 105 122 103 148 M 136 74 C 131 102 126 126 121 150'
      },
      {
        step: 2,
        kind: 'ink',
        d: 'M 103 154 C 96 180 94 204 94 229 M 121 154 C 118 180 112 204 106 230'
      },
      // Left relaxed anime open hand (hanging almost to knee!)
      {
        step: 2,
        kind: 'ink',
        d: 'M 94 234 C 86 248 84 264 88 278 C 91 287 101 289 106 282 C 110 276 110 267 108 260'
      },
      {
        step: 2,
        kind: 'ink',
        d: 'M 106 235 C 114 246 114 260 107 268 C 102 271 99 266 101 258',
        strokeWidth: 1.9
      },
      {
        step: 2,
        kind: 'detail',
        d: 'M 95 268 C 95 276 96 282 98 286 M 101 268 C 101 275 102 280 103 283',
        strokeWidth: 1.2,
        opacity: 0.72
      },
      // Right bent upper arm & forearm
      {
        step: 2,
        kind: 'ink',
        d: 'M 224 58 C 242 80 258 102 270 128 M 206 76 C 222 98 238 118 253 139'
      },
      {
        step: 2,
        kind: 'ink',
        d: 'M 271 139 C 254 156 236 170 219 181 M 253 130 C 238 144 224 157 210 170'
      },
      // Right hand resting cleanly on the hip (matching image.png)
      {
        step: 2,
        kind: 'ink',
        d: 'M 210 170 C 200 170 192 178 193 188 C 194 196 204 200 214 196 C 221 193 224 185 220 178',
        fill: '#fffdf8'
      },
      {
        step: 2,
        kind: 'detail',
        d: 'M 205 176 Q 212 184 218 192 M 120 74 L 111 146 M 110 156 L 101 226',
        strokeWidth: 1.2,
        opacity: 0.55
      },

      // Step 3: Cylindrical graphite shading on arms & joints + rim highlights
      {
        step: 3,
        kind: 'shade',
        d: 'M 126 68 L 136 74 C 131 102 126 126 121 150 L 112 150 C 116 124 121 96 126 68 Z',
        fill: 'url(#g-lr-soft)',
        opacity: 0.34,
        soft: true
      },
      {
        step: 3,
        kind: 'shade',
        d: 'M 112 154 L 121 154 C 118 180 112 204 106 230 L 100 230 C 104 204 108 180 112 154 Z',
        fill: 'url(#g-lr-soft)',
        opacity: 0.34,
        soft: true
      },
      {
        step: 3,
        kind: 'shade',
        d: 'M 206 76 L 214 68 C 230 88 246 110 262 134 L 253 139 C 238 118 222 98 206 76 Z',
        fill: 'url(#g-tb-soft)',
        opacity: 0.34,
        soft: true
      },
      {
        step: 3,
        kind: 'shade',
        d: 'M 262 134 L 271 139 C 254 156 236 170 219 181 L 214 176 C 230 163 246 149 262 134 Z',
        fill: 'url(#g-tb-soft)',
        opacity: 0.34,
        soft: true
      },
      {
        step: 3,
        kind: 'shade',
        d:
          circlePath(126, 66, 12.5) +
          ' ' +
          circlePath(112, 150, 9.5) +
          ' ' +
          circlePath(214, 66, 12.5) +
          ' ' +
          circlePath(262, 134, 9.5),
        fill: 'url(#g-mannequin-tone)',
        opacity: 0.32
      },
      {
        step: 3,
        kind: 'highlight',
        d: 'M 116 82 C 112 104 109 124 108 140 M 106 168 C 101 188 99 208 98 222 M 228 70 C 242 88 254 106 263 124',
        strokeWidth: 2.3,
        opacity: 0.88,
        soft: true
      }
    ]
  },
  {
    id: 'n3-piernas-muslos-pies',
    levelId: 'nivel-3',
    order: 11,
    title: 'Piernas, Rodillas y Curva de Pantorrilla',
    subtitle: 'Muslos curvos pero livianos, rodillas en bolita, pantorrilla marcada y pies en cuña',
    emoji: '🦵',
    category: 'maniqui',
    difficulty: 'Intermedio',
    durationMinutes: 13,
    materials: ['Lápices HB y 2B', 'Goma', 'Hoja de dibujo'],
    viewBox: '0 0 320 440',
    steps: [
      {
        title: 'Eje de equilibrio, cadera y bolitas de rodilla y tobillo',
        instruction:
          'Con HB muy suave trazá el eje vertical y las líneas de cadera, rodillas, tobillos y piso. Conectá los ejes de las piernas con un leve arco hacia adentro y ubicá las bolitas redondas en rodillas y tobillos.',
        tip: 'Fijate que la rodilla queda casi justo a mitad de camino entre la cadera y la planta del pie.',
        action: 'suave'
      },
      {
        title: 'Bloque de cadera y muslos redondeados',
        instruction:
          'Definí la cintura con su puntita suave, el bloque pélvico y las bolitas de las rodillas. Trazá los muslos bien curvos pero delgados (sin exagerar el grosor), afinándose de forma elegante al llegar a cada rodilla.',
        tip: 'Dejar un espacio liviano entre los muslos internos y las rodillas hace que la postura se vea súper natural y relajada.',
        action: 'normal'
      },
      {
        title: 'Pantorrillas con curva marcada, tobillos y pies en cuña',
        instruction:
          'Debajo de cada rodilla sacá la curva externa de la pantorrilla con una puntita suave y marcada (¡es uno de los pocos ángulos nítidos de este estilo!) y afiná la pierna hacia la bolita del tobillo. Cerrá con pies simples en forma de cuña.',
        tip: 'En los pies de maniquí no hace falta dibujar deditos todavía: una cuña pequeña o mediana bien apoyada en el piso ya da estabilidad.',
        action: 'firme'
      },
      {
        title: 'Sombreado de volumen, sombra en el piso y brillos',
        instruction:
          'Sombreá suavemente el lado interno y derecho de los muslos, el borde bajo de las rodillas y la caída de las pantorrillas. Sumá una sombrita ovalada en el piso bajo los pies y levantá brillos en el frente de las piernas.',
        tip: 'Un toque de sombra justo debajo de cada bolita de rodilla separa el muslo de la pantorrilla con muchísima claridad.',
        action: 'goma'
      }
    ],
    annotations: [
      {
        step: 1,
        targetX: 214,
        targetY: 146,
        labelX: 236,
        labelY: 134,
        text: 'Muslos\ncurvos',
        align: 'start'
      },
      {
        step: 1,
        targetX: 108,
        targetY: 234,
        labelX: 86,
        labelY: 228,
        text: 'Bolita de\nrodilla',
        align: 'end'
      },
      {
        step: 2,
        targetX: 221,
        targetY: 282,
        labelX: 236,
        labelY: 278,
        text: 'Curva\nmarcada',
        align: 'start'
      },
      {
        step: 2,
        targetX: 222,
        targetY: 404,
        labelX: 238,
        labelY: 396,
        text: 'Pies en\ncuña',
        align: 'start'
      }
    ],
    strokes: [
      // Step 0: Balance axis, proportion horizontals, leg axes & joint guide circles
      { step: 0, kind: 'guide', d: 'M 160 22 L 160 426', hideFromStep: 3 },
      {
        step: 0,
        kind: 'guide',
        d: 'M 94 78 L 226 78 M 96 234 L 224 234 M 96 374 L 224 374 M 72 418 L 248 418',
        hideFromStep: 3
      },
      { step: 0, kind: 'guide', d: 'M 124 92 L 122 234 L 114 374 M 196 92 L 198 234 L 206 374', hideFromStep: 2 },
      {
        step: 0,
        kind: 'guide',
        d:
          circlePath(122, 234, 13.5) +
          ' ' +
          circlePath(198, 234, 13.5) +
          ' ' +
          circlePath(114, 374, 8.5) +
          ' ' +
          circlePath(206, 374, 8.5),
        hideFromStep: 2
      },

      // Step 1: Waist chevron, pelvic brief, slim curvy thighs & knee ball-joints
      {
        step: 1,
        kind: 'ink',
        d: 'M 130 32 L 160 44 L 190 32 M 130 32 C 118 48 110 62 108 78 Q 134 92 152 114 L 168 114 Q 186 92 212 78 C 210 62 202 48 190 32'
      },
      // Left thigh (round & slim)
      {
        step: 1,
        kind: 'ink',
        d: 'M 108 78 C 98 124 100 178 109 230 M 152 114 C 148 156 141 196 135 230'
      },
      // Right thigh (round & slim)
      {
        step: 1,
        kind: 'ink',
        d: 'M 212 78 C 222 124 220 178 211 230 M 168 114 C 172 156 179 196 185 230'
      },
      // Knee ball-joints
      { step: 1, kind: 'ink', d: circlePath(122, 234, 13.5), strokeWidth: 2.1 },
      { step: 1, kind: 'ink', d: circlePath(198, 234, 13.5), strokeWidth: 2.1 },

      // Step 2: Pointyish outer calf contours, ankle ball-joints & simple wedge feet
      // Left calf (distinct sleek outer calf peak at 99, 282!)
      {
        step: 2,
        kind: 'ink',
        d: 'M 110 241 C 103 258 98 272 99 282 C 103 310 105 342 106 370 M 134 242 C 138 268 132 320 122 371'
      },
      // Right calf (distinct sleek outer calf peak at 221, 282!)
      {
        step: 2,
        kind: 'ink',
        d: 'M 210 241 C 217 258 222 272 221 282 C 217 310 215 342 214 370 M 186 242 C 182 268 188 320 198 371'
      },
      // Ankle ball-joints
      { step: 2, kind: 'ink', d: circlePath(114, 374, 8.5), strokeWidth: 2 },
      { step: 2, kind: 'ink', d: circlePath(206, 374, 8.5), strokeWidth: 2 },
      // Simple wedge feet (small/average anime size)
      {
        step: 2,
        kind: 'ink',
        d: 'M 106 379 C 98 394 84 404 84 414 C 90 420 112 419 123 412 L 122 380'
      },
      {
        step: 2,
        kind: 'ink',
        d: 'M 198 380 L 194 412 C 202 419 222 420 228 413 C 226 402 220 392 214 379'
      },
      // Subtle shin / thigh construction axis cues
      {
        step: 2,
        kind: 'detail',
        d: 'M 122 120 L 122 218 M 198 120 L 198 218 M 118 250 L 114 364 M 202 250 L 206 364',
        strokeWidth: 1.1,
        opacity: 0.45
      },

      // Step 3: Graphite shading, ground shadow & highlights
      {
        step: 3,
        kind: 'shade',
        d: 'M 134 90 Q 146 102 152 114 C 148 156 141 196 135 230 L 122 222 C 126 180 130 136 134 90 Z',
        fill: 'url(#g-lr-soft)',
        opacity: 0.3,
        soft: true
      },
      {
        step: 3,
        kind: 'shade',
        d: 'M 196 86 L 212 78 C 222 124 220 178 211 230 L 198 222 C 202 178 202 132 196 86 Z',
        fill: 'url(#g-lr-soft)',
        opacity: 0.34,
        soft: true
      },
      {
        step: 3,
        kind: 'shade',
        d: 'M 124 246 L 134 242 C 138 268 132 320 122 371 L 114 366 C 120 326 124 282 124 246 Z',
        fill: 'url(#g-lr-soft)',
        opacity: 0.32,
        soft: true
      },
      {
        step: 3,
        kind: 'shade',
        d: 'M 206 244 L 210 241 C 217 258 222 272 221 282 C 217 310 215 342 214 370 L 206 366 C 208 326 208 282 206 244 Z',
        fill: 'url(#g-lr-soft)',
        opacity: 0.34,
        soft: true
      },
      {
        step: 3,
        kind: 'shade',
        d:
          circlePath(122, 234, 13) +
          ' ' +
          circlePath(198, 234, 13) +
          ' ' +
          circlePath(114, 374, 8) +
          ' ' +
          circlePath(206, 374, 8),
        fill: 'url(#g-mannequin-tone)',
        opacity: 0.32
      },
      {
        step: 3,
        kind: 'shade',
        d: ellipsePath(106, 419, 26, 5) + ' ' + ellipsePath(210, 419, 26, 5),
        fill: '#475569',
        opacity: 0.24,
        soft: true
      },
      {
        step: 3,
        kind: 'highlight',
        d: 'M 111 118 C 107 152 108 186 113 214 M 184 128 C 185 160 187 192 190 214 M 106 276 C 107 306 109 334 110 356 M 194 278 C 194 308 197 336 200 356',
        strokeWidth: 2.3,
        opacity: 0.88,
        soft: true
      }
    ]
  },
  {
    id: 'n3-cuerpo-entero-base',
    levelId: 'nivel-3',
    order: 12,
    title: 'Cuerpo Entero Maniquí (Técnica Completa)',
    subtitle: 'La fórmula completa de cuerpo anime: cabeza grande, bolitas articulares y líneas suaves',
    emoji: '✨',
    category: 'maniqui',
    difficulty: 'Intermedio',
    durationMinutes: 16,
    materials: ['Lápices HB y 2B', 'Goma moldeable', 'Hoja de dibujo'],
    viewBox: '0 0 320 440',
    steps: [
      {
        title: 'Eje central y marcas de proporción (5,8 cabezas)',
        instruction:
          'Con HB muy suave trazá el eje vertical y las guías horizontales para cabeza, hombros, cintura, cadera, rodillas y tobillos. Marcá también los palitos simples de los brazos (uno cayendo recto y otro doblado a la cadera) y las piernas.',
        tip: 'Medir el cuerpo entero usando la altura de la cabeza (casi 6 cabezas en total) evita que el torso quede muy largo o las piernas muy cortas.',
        action: 'suave'
      },
      {
        title: 'Cabeza anime grande y las 10 bolitas articulares',
        instruction:
          'Dibujá la cabeza bien redondeada arriba, el mentón anime en punta suave, la cruz (+), las orejitas y el cuello fino. Colocá todas las bolitas articulares: hombros (apenas más anchos que la cabeza), codos, muñecas, rodillas y tobillos.',
        tip: '¡Mirá cómo cobran vida las articulaciones! Al ubicar primero las 10 bolitas, ya sabés exactamente dónde dobla cada parte del cuerpo.',
        action: 'normal'
      },
      {
        title: 'Torso "corazón-caja", pecho y bloque de cadera',
        instruction:
          'Uní el cuello con los hombros, dibujá los dos círculos suaves del pecho y bajá afinando hacia la cintura con la forma "corazón-caja". Debajo cerrá el bloque pélvico en forma de trusa bien limpia.',
        tip: 'Acordate de la regla del estilo: cuerpo delgado con líneas curvas y sutiles, casi sin ángulos duros.',
        action: 'normal'
      },
      {
        title: 'Brazos, manos, muslos, pantorrillas y pies',
        instruction:
          'Conectá las bolitas con curvas finas: el brazo izquierdo cae relajado hasta casi la rodilla con su mano abierta; el derecho apoya la mano en la cadera. Completá los muslos redondeados, la curva marcadita de la pantorrilla y los pies en cuña.',
        tip: 'Compará la mano abierta con la cara: tienen casi el mismo tamaño. ¡Ese detalle hace que tus figuras se vean súper profesionales!',
        action: 'firme'
      },
      {
        title: 'Sombreado de maniquí en grafito y luces finales',
        instruction:
          'Con 2B muy suave sombreá las bolitas articulares, debajo del pecho y el lado derecho del torso y piernas. Agregá una sombrita liviana bajo los pies y levantá brillos con la goma en el borde izquierdo.',
        tip: '¡Felicitaciones, Oli! Dominando este maniquí completo vas a poder girar y posar a cualquier personaje anime desde tu imaginación.',
        action: 'goma'
      }
    ],
    annotations: [
      {
        step: 0,
        targetX: 188,
        targetY: 52,
        labelX: 214,
        labelY: 40,
        text: 'Cabeza grande\n(1/6 alto)',
        align: 'start'
      },
      {
        step: 1,
        targetX: 207,
        targetY: 108,
        labelX: 226,
        labelY: 90,
        text: 'Hombros >\ncabeza',
        align: 'start'
      },
      {
        step: 2,
        targetX: 138,
        targetY: 162,
        labelX: 88,
        labelY: 154,
        text: 'Torso\ncorazón-caja',
        align: 'end'
      },
      {
        step: 3,
        targetX: 96,
        targetY: 272,
        labelX: 84,
        labelY: 284,
        text: 'Casi a la\nrodilla',
        align: 'end'
      },
      {
        step: 3,
        targetX: 206,
        targetY: 336,
        labelX: 222,
        labelY: 332,
        text: 'Curva\nmarcada',
        align: 'start'
      }
    ],
    strokes: [
      // Step 0: Centerline, horizontal head-proportion bars, stick axes for arms & legs
      { step: 0, kind: 'guide', d: 'M 160 18 L 160 428', hideFromStep: 4 },
      {
        step: 0,
        kind: 'guide',
        d: 'M 116 26 L 204 26 M 116 92 L 204 92 M 106 108 L 214 108 M 118 172 L 202 172 M 114 224 L 206 224 M 108 308 L 212 308 M 102 392 L 218 392 M 86 422 L 228 422',
        hideFromStep: 4
      },
      { step: 0, kind: 'guide', d: circlePath(160, 54, 28), hideFromStep: 3 },
      {
        step: 0,
        kind: 'guide',
        d: 'M 122 110 L 108 174 L 97 232 L 96 270 M 198 110 L 232 158 L 194 184',
        hideFromStep: 3
      },
      {
        step: 0,
        kind: 'guide',
        d: 'M 136 204 L 128 308 L 118 392 M 184 204 L 190 308 L 194 392',
        hideFromStep: 3
      },

      // Step 1: Big rounded anime head + crosshairs + ears + neck + ALL 10 ball-joints
      {
        step: 1,
        kind: 'ink',
        d: 'M 132 54 C 132 37 144 26 160 26 C 176 26 188 37 188 54 C 188 68 184 79 175 85 L 160 92 L 145 85 C 136 79 132 68 132 54 Z'
      },
      {
        step: 1,
        kind: 'ink',
        d: 'M 132 62 C 125 60 125 72 133 74 M 188 62 C 195 60 195 72 187 74',
        strokeWidth: 1.8
      },
      { step: 1, kind: 'detail', d: 'M 160 44 L 160 76 M 146 62 L 174 62', strokeWidth: 1.3, opacity: 0.72 },
      { step: 1, kind: 'ink', d: 'M 152 89 L 151 100 M 168 89 L 169 100' },
      // 10 Ball-joints: shoulders, elbows, wrists, knees, ankles
      { step: 1, kind: 'ink', d: circlePath(122, 110, 9.5), strokeWidth: 1.9 },
      { step: 1, kind: 'ink', d: circlePath(198, 110, 9.5), strokeWidth: 1.9 },
      { step: 1, kind: 'ink', d: circlePath(108, 174, 7.5), strokeWidth: 1.9 },
      { step: 1, kind: 'ink', d: circlePath(232, 158, 7.5), strokeWidth: 1.9 },
      { step: 1, kind: 'ink', d: circlePath(97, 232, 5.2), strokeWidth: 1.8 },
      { step: 1, kind: 'ink', d: circlePath(194, 184, 5.2), strokeWidth: 1.8 },
      { step: 1, kind: 'ink', d: circlePath(128, 308, 10), strokeWidth: 2 },
      { step: 1, kind: 'ink', d: circlePath(190, 308, 10), strokeWidth: 2 },
      { step: 1, kind: 'ink', d: circlePath(118, 392, 6), strokeWidth: 1.9 },
      { step: 1, kind: 'ink', d: circlePath(194, 392, 6), strokeWidth: 1.9 },

      // Step 2: Shoulder slopes, chest circles, boxy-heart waist & clean pelvic brief
      {
        step: 2,
        kind: 'ink',
        d: 'M 151 99 Q 136 101 122 106 M 169 99 Q 184 101 198 106'
      },
      {
        step: 2,
        kind: 'detail',
        d: 'M 138 112 Q 149 115 156 114 M 182 112 Q 171 115 164 114',
        strokeWidth: 1.2,
        opacity: 0.72
      },
      { step: 2, kind: 'ink', d: circlePath(145, 132, 14), strokeWidth: 1.8 },
      { step: 2, kind: 'ink', d: circlePath(175, 132, 14), strokeWidth: 1.8 },
      { step: 2, kind: 'ink', d: 'M 133 145 Q 160 140 187 145', strokeWidth: 1.7 },
      {
        step: 2,
        kind: 'ink',
        d: 'M 132 144 C 134 156 138 165 140 172 L 160 180 L 180 172 C 182 165 186 156 188 144'
      },
      {
        step: 2,
        kind: 'ink',
        d: 'M 140 172 C 132 182 126 192 126 202 Q 144 210 154 224 L 166 224 Q 176 210 194 202 C 194 192 188 182 180 172'
      },

      // Step 3: Both arms & hands + round slim thighs + pointyish calves + wedge feet
      // Left hanging relaxed arm + open hand (reaches almost to knee!)
      {
        step: 3,
        kind: 'ink',
        d: 'M 113 112 C 110 134 105 154 101 172 M 130 116 C 126 138 120 156 115 174'
      },
      {
        step: 3,
        kind: 'ink',
        d: 'M 101 176 C 95 196 93 214 92 231 M 115 176 C 112 196 106 214 102 232'
      },
      {
        step: 3,
        kind: 'ink',
        d: 'M 92 236 C 85 247 84 260 88 270 C 91 276 99 277 104 271 C 108 265 108 256 107 248 C 106 242 104 238 102 236'
      },
      {
        step: 3,
        kind: 'detail',
        d: 'M 98 256 C 96 263 97 269 101 268 M 93 264 L 94 274',
        strokeWidth: 1.25,
        opacity: 0.72
      },
      // Right bent arm + hand resting on hip
      {
        step: 3,
        kind: 'ink',
        d: 'M 206 106 C 218 122 230 138 238 154 M 192 118 C 204 134 214 148 225 162'
      },
      {
        step: 3,
        kind: 'ink',
        d: 'M 239 162 C 228 174 212 184 198 190 M 225 156 C 214 166 204 174 192 180'
      },
      {
        step: 3,
        kind: 'ink',
        d: 'M 192 180 C 183 179 177 186 179 194 C 181 200 189 203 196 199 C 201 196 202 189 198 184',
        fill: '#fffdf8'
      },
      // Round slim thighs
      {
        step: 3,
        kind: 'ink',
        d: 'M 126 202 C 116 232 115 268 119 304 M 154 224 C 150 254 142 282 137 305'
      },
      {
        step: 3,
        kind: 'ink',
        d: 'M 194 202 C 204 232 205 268 199 304 M 166 224 C 170 254 176 282 181 305'
      },
      // Lower legs with signature slightly pointy outer calf peak!
      {
        step: 3,
        kind: 'ink',
        d: 'M 119 312 C 113 324 109 332 110 338 C 112 356 112 374 113 389 M 136 313 C 138 332 132 362 124 390'
      },
      {
        step: 3,
        kind: 'ink',
        d: 'M 199 312 C 204 324 207 332 206 338 C 203 356 201 374 199 389 M 182 313 C 180 332 184 362 188 390'
      },
      // Simple wedge feet
      {
        step: 3,
        kind: 'ink',
        d: 'M 113 396 C 106 406 96 414 96 421 C 102 425 118 424 125 418 L 124 396'
      },
      {
        step: 3,
        kind: 'ink',
        d: 'M 189 396 L 184 418 C 186 424 204 424 209 418 L 200 396'
      },
      // Subtle mannequin center-limb axis lines
      {
        step: 3,
        kind: 'detail',
        d: 'M 118 118 L 108 169 M 106 180 L 98 228 M 134 226 L 128 298 M 186 226 L 190 298',
        strokeWidth: 1,
        opacity: 0.42
      },

      // Step 4: Soft graphite mannequin shading & crisp rim highlights
      {
        step: 4,
        kind: 'shade',
        d: 'M 168 30 C 181 34 188 44 188 54 C 188 68 184 79 175 85 L 160 92 C 170 78 175 56 168 30 Z',
        fill: 'url(#g-mannequin-tone)',
        opacity: 0.34,
        soft: true
      },
      {
        step: 4,
        kind: 'shade',
        d: 'M 152 89 L 160 93 L 168 89 L 169 100 Q 160 103 151 100 Z',
        fill: 'url(#g-tb-soft)',
        opacity: 0.36,
        soft: true
      },
      {
        step: 4,
        kind: 'shade',
        d: 'M 160 140 Q 174 142 188 146 C 186 156 182 165 180 172 L 160 180 Z',
        fill: 'url(#g-lr-soft)',
        opacity: 0.3,
        soft: true
      },
      {
        step: 4,
        kind: 'shade',
        d: 'M 160 180 L 180 172 C 188 182 194 192 194 202 Q 176 210 166 224 L 160 224 Z',
        fill: 'url(#g-mannequin-tone)',
        opacity: 0.34,
        soft: true
      },
      {
        step: 4,
        kind: 'shade',
        d: 'M 140 210 L 154 224 C 150 254 142 282 137 305 L 128 299 C 132 268 136 238 140 210 Z M 184 208 L 194 202 C 204 232 205 268 199 304 L 190 299 C 192 266 190 234 184 208 Z',
        fill: 'url(#g-lr-soft)',
        opacity: 0.3,
        soft: true
      },
      {
        step: 4,
        kind: 'shade',
        d: 'M 129 314 L 136 313 C 138 332 132 362 124 390 L 118 386 C 122 360 126 336 129 314 Z M 194 314 L 199 312 C 204 324 207 332 206 338 C 203 356 201 374 199 389 L 194 386 C 196 360 196 336 194 314 Z',
        fill: 'url(#g-lr-soft)',
        opacity: 0.32,
        soft: true
      },
      {
        step: 4,
        kind: 'shade',
        d:
          circlePath(122, 110, 9) +
          ' ' +
          circlePath(198, 110, 9) +
          ' ' +
          circlePath(108, 174, 7) +
          ' ' +
          circlePath(232, 158, 7) +
          ' ' +
          circlePath(128, 308, 9.5) +
          ' ' +
          circlePath(190, 308, 9.5),
        fill: 'url(#g-mannequin-tone)',
        opacity: 0.32
      },
      {
        step: 4,
        kind: 'shade',
        d: ellipsePath(154, 424, 68, 6.5),
        fill: '#475569',
        opacity: 0.22,
        soft: true
      },
      {
        step: 4,
        kind: 'highlight',
        d: 'M 139 42 C 136 52 136 62 140 72 M 136 128 Q 141 124 147 125 M 168 128 Q 173 124 179 125 M 122 232 C 120 256 120 278 123 296 M 176 238 C 178 260 180 280 183 296',
        strokeWidth: 2,
        opacity: 0.88,
        soft: true
      }
    ]
  }
];
