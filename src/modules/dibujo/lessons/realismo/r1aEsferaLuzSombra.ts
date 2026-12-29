import type { DrawingLesson } from '../../types';

const REALISMO_MATERIALS = [
  'Lápiz HB',
  'Lápiz 2B',
  'Lápiz 4B–6B',
  'Difumino y goma moldeable'
];

const SLUG = 'esfera-luz-sombra';

/** Lección R1a: Esfera con Luz y Sombra (30 micro-pasos a grafito) */
export const R1A_LESSON: DrawingLesson = {
  id: 'realismo-esfera-luz-sombra',
  code: 'R1a',
  levelId: 'nivel-realismo-base',
  order: 1,
  title: 'Esfera con Luz y Sombra',
  subtitle: 'Luz superior izquierda, terminador curvo, luz reflejada y sombra proyectada en grafito',
  emoji: '⚪',
  category: 'realismo-base',
  difficulty: 'Base',
  durationMinutes: 25,
  materials: REALISMO_MATERIALS,
  coverImage: `./images/dibujo/realismo/${SLUG}-paso-30.webp`,
  stepImages: Array.from({ length: 30 }, (_, i) => `./images/dibujo/realismo/${SLUG}-paso-${i + 1}.webp`),
  steps: [
    {
      title: 'Línea de horizonte y eje vertical',
      instruction:
        'Con lápiz celeste muy suave trazá la línea horizontal del plano de mesa detrás del centro y un eje vertical derechito que divida la hoja a la mitad.',
      tip: 'Apoyá apenas la punta: estas guías solo sirven para apoyar la esfera en el espacio.',
      action: 'suave'
    },
    {
      title: 'Cuadrado contenedor y eje horizontal',
      instruction:
        'Marcá el eje horizontal medio y encerrá el espacio de la esfera en un cuadrado liviano con los cuatro lados iguales.',
      tip: 'Encajar primero un cuadrado ayuda muchísimo a que el círculo salga bien redondo y centrado.',
      action: 'suave'
    },
    {
      title: 'Círculo guía de la esfera',
      instruction:
        'Trazá un círculo amplio que roce los cuatro puntos medios del cuadrado guía y marcá suavemente el puntito del centro.',
      tip: 'Girá un poco la muñeca haciendo varias pasadas aireadas antes de elegir la mejor curva.',
      action: 'suave'
    },
    {
      title: 'Flecha de luz y óvalo de brillo',
      instruction:
        'Dibujá arriba a la izquierda la flecha que indica desde dónde llega la luz y encerrá un óvalo chiquito en la zona superior izquierda de la esfera para el brillo máximo.',
      tip: 'Recordá siempre de dónde viene la luz: todo el volumen depende de respetar esa única dirección.',
      action: 'suave'
    },
    {
      title: 'Curva guía del terminador',
      instruction:
        'Trazá dentro de la esfera el arco curvo que separa la cara iluminada de la cara en sombra y sumá el ecuador suave para sentir la redondez 3D.',
      tip: 'La línea del terminador nunca es recta: abraza la pancita de la esfera como un meridiano.',
      action: 'suave'
    },
    {
      title: 'Óvalo de la sombra proyectada',
      instruction:
        'Apoyado en la base inferior trazá un óvalo estirado hacia la derecha para ubicar la sombra proyectada sobre la mesa.',
      tip: '¡Genial, Oli! Ya tenés el mapa completo de luz y volumen listo para pasar al lápiz HB.',
      action: 'suave'
    },
    {
      title: 'Contorno superior del círculo en HB',
      instruction:
        'Con lápiz HB empezá a limpiar el arco superior del círculo por encima de la guía celeste, con trazo liviano y continuo.',
      tip: 'Usá el brazo y no solo los dedos para que el contorno quede suave y sin escaloncitos.',
      action: 'normal'
    },
    {
      title: 'Arco izquierdo en la zona de luz',
      instruction:
        'Prolongá el contorno HB hacia la izquierda, bien delicado y clarito porque es el lado que recibe toda la luz.',
      tip: 'Una línea apenas susurrada en el lado iluminado hace que la esfera parezca real, no un dibujo plano.',
      action: 'normal'
    },
    {
      title: 'Arco derecho de la esfera',
      instruction:
        'Cerrá la curva derecha siguiendo fielmente el círculo guía, sin apretar de más el grafito todavía.',
      tip: 'Compará las dos mitades a distancia para chequear que estén bien simétricas.',
      action: 'normal'
    },
    {
      title: 'Base curva apoyada en la mesa',
      instruction:
        'Uní el arco inferior donde la esfera toca la superficie, formando el punto exacto de apoyo en el centro de abajo.',
      tip: 'Revisá que no quede achatada abajo: la curva sigue redondita hasta tocar la mesa.',
      action: 'normal'
    },
    {
      title: 'Cierre fino de la silueta completa',
      instruction:
        'Repasá visualmente todo el borde circular en HB suavizando cualquier bache para dejar una silueta impecable.',
      tip: 'Si ves alguna partecita torcida, corregila ahora que el HB se borra facilísimo.',
      action: 'normal'
    },
    {
      title: 'Línea curva del terminador en HB',
      instruction:
        'Marcá con lápiz muy suave la banda curva del terminador en el lado derecho-inferior donde termina la luz y arranca la sombra propia.',
      tip: 'Esta zona es el corazón del claroscuro: no la dibujes como un borde duro, solo ubicala suave.',
      action: 'normal'
    },
    {
      title: 'Borde de la luz reflejada',
      instruction:
        'Dejá reservada una medialuna angosta pegada al borde inferior derecho para la luz reflejada que rebota desde la mesa.',
      tip: 'Dejar esa franja un pelito más clara hace que la esfera se vea realmente volumétrica.',
      action: 'normal'
    },
    {
      title: 'Línea de horizonte detrás de la esfera',
      instruction:
        'Trazá suave la línea horizontal de la mesa a izquierda y derecha, cuidando que ambos tramos queden a la misma altura detrás del volumen.',
      tip: 'Imaginá que la línea pasa derechita por detrás de la esfera aunque no la dibujes adentro.',
      action: 'normal'
    },
    {
      title: 'Contorno superior de la sombra en mesa',
      instruction:
        'Bocetá el borde suave trasero del óvalo de sombra proyectada saliendo desde el costado derecho de la base hacia afuera.',
      tip: 'Como la luz baja desde arriba a la izquierda, la sombra siempre se estira hacia el lado opuesto.',
      action: 'normal'
    },
    {
      title: 'Contorno frontal de la sombra proyectada',
      instruction:
        'Completá la curva delantera del óvalo de sombra sobre la mesa, uniendo bien el punto de contacto debajo de la esfera.',
      tip: 'Mantené el borde exterior muy tenue porque las sombras proyectadas se difuminan al alejarse.',
      action: 'normal'
    },
    {
      title: 'Primeras líneas direccionales curvas',
      instruction:
        'Sumá unas poquitas líneas guía en HB acompañando la curvatura de la esfera en el sector derecho en sombra.',
      tip: 'Trazar en la dirección de la forma prepara el terreno para un sombreado súper natural.',
      action: 'normal'
    },
    {
      title: 'Revisión de equilibrio y superficie',
      instruction:
        'Agregá un par de trazos horizontales muy suaves sugeridos en la mesa para integrar la esfera al espacio antes de pasar al 2B.',
      tip: '¡Espectacular! Tu estructura HB está lista para ganar firmeza con el lápiz 2B.',
      action: 'normal'
    },
    {
      title: 'Borde de la esfera en trazo 2B',
      instruction:
        'Con lápiz 2B afilado afirmá el contorno exterior de la esfera, dejándolo apenas más suave arriba a la izquierda donde pega la luz.',
      tip: 'Controlar el grosor del borde según la luz es un secreto de los dibujantes realistas.',
      action: 'firme'
    },
    {
      title: 'Asiento firme de la base y contacto',
      instruction:
        'Definí con más firmeza el tramo inferior donde la esfera apoya sobre la mesa, marcando el punto más oscuro de contacto.',
      tip: 'Justo ahí casi no entra luz: por eso se ve una rayita profunda y nítida.',
      action: 'firme'
    },
    {
      title: 'Bloqueo de la media luna del terminador',
      instruction:
        'Con el 2B acostado sombreá livianito la banda curva de la sombra propia, dejando sin manchar el brillo superior izquierdo.',
      tip: 'Trabajá primero un solo valor gris parejo para entender bien el mapa de luz y sombra.',
      action: 'firme'
    },
    {
      title: 'Línea de horizonte y plano trasero',
      instruction:
        'Repasá con delicadeza el borde del horizonte de la mesa para que el fondo se sienta sereno y no compita con la esfera.',
      tip: 'Que la línea de atrás quede siempre más sutil que la esfera del primer plano.',
      action: 'firme'
    },
    {
      title: 'Huella base de la sombra proyectada',
      instruction:
        'Bloqueá suavemente en 2B la silueta ovalada de la sombra proyectada hacia la derecha, más firme pegada a la base.',
      tip: 'Todavía no oscurezcas al máximo: en los últimos pasos sumamos profundidad con 4B y 6B.',
      action: 'firme'
    },
    {
      title: 'Limpieza de guías celestes',
      instruction:
        'Pasá la goma moldeable con toquecitos suaves para levantar las guías celestes y dejar limpio el mapa de contornos y sombra en 2B.',
      tip: 'Al dar golpecitos en lugar de frotar fuerte protegés la textura del papel.',
      action: 'goma'
    },
    {
      title: 'Base tonal suave con 2B',
      instruction:
        'Empezá el modelado tonal aplicando una capa liviana y pareja de 2B sobre toda la zona derecha e inferior en sombra, rodeando el brillo blanco.',
      tip: 'Dejá el papel puro en la parte más luminosa superior izquierda: ese es tu blanco más brillante.',
      action: 'color'
    },
    {
      title: 'Sombra propia y sombra proyectada',
      instruction:
        'Profundizá el corazón del terminador y el interior de la sombra proyectada en la mesa, cuidando mantener clara la curvita de luz reflejada.',
      tip: 'Fijate cómo el contraste entre sombra propia y reflejo despega la esfera del papel.',
      action: 'color'
    },
    {
      title: 'Transición de medios tonos con 4B',
      instruction:
        'Con lápiz 4B construí el degradado envolvente desde la zona oscura hacia el medio tono con trazos cruzados suaves que sigan la esfera.',
      tip: 'Soltá la presión de a poquito al acercarte a la luz para que no quede un escalón.',
      action: 'color'
    },
    {
      title: 'Acentos profundos con 6B',
      instruction:
        'Sumá el lápiz 6B en la sombra de contacto debajo de la esfera y en el tramo más oscuro del terminador curvo.',
      tip: 'Solo necesitás el 6B en zonas chiquitas: así tu esfera gana muchísimo peso real.',
      action: 'color'
    },
    {
      title: 'Difuminado y textura de la mesa',
      instruction:
        'Uní las transiciones con el difumino en circulitos muy suaves y completá los trazos horizontales tenues sobre la superficie de la mesa.',
      tip: 'El difumino no empuja fuerte: acaricia el grafito para que se vuelva aterciopelado.',
      action: 'color'
    },
    {
      title: 'Brillo con goma moldeable y cierre',
      instruction:
        'Tocá con la punta de la goma moldeable el brillo superior izquierdo y limpiá suavemente la luz reflejada inferior derecha. ¡Tu esfera realista ya brilla con luz propia!',
      tip: '¡Hermoso estudio, Oli! Con esta esfera ya dominás los 5 elementos clave del claroscuro.',
      action: 'color'
    }
  ],
  strokes: []
};
