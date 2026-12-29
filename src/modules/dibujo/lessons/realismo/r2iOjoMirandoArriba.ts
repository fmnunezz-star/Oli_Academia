import type { DrawingLesson } from '../../types';

const REALISMO_MATERIALS = [
  'Lápiz celeste o HB suave',
  'Lápiz 2B',
  'Lápiz 4B–6B',
  'Difumino y goma moldeable'
];

const SLUG = 'ojo-mirando-arriba';

/** Nivel Realismo R2 — Lección R2i: Ojo Mirando Arriba (30 pasos) */
export const R2I_LESSON: DrawingLesson = {
  id: 'realismo-ojo-mirando-arriba',
  code: 'R2i',
  levelId: 'nivel-realismo-rasgos',
  order: 19,
  title: 'Ojo Mirando Arriba',
  subtitle: 'Estudio expresivo de ojo dirigido hacia el cielo con iris elevado, esclerótica inferior visible y reflejo curvo luminoso',
  emoji: '🌟',
  category: 'realismo-rasgos',
  difficulty: 'Intermedio',
  durationMinutes: 28,
  materials: REALISMO_MATERIALS,
  coverImage: `./images/dibujo/realismo/${SLUG}-paso-30.webp`,
  stepImages: Array.from({ length: 30 }, (_, i) => `./images/dibujo/realismo/${SLUG}-paso-${i + 1}.webp`),
  steps: [
    {
      title: 'Ejes guía del ojo elevado',
      instruction:
        'Trazá con lápiz celeste la cruz de alineación: una horizontal pasando por las comisuras y un eje vertical central para orientar la mirada hacia arriba.',
      tip: 'Aunque la pupila mire hacia el cielo, las comisuras siguen marcando el plano base del ojo.',
      action: 'suave'
    },
    {
      title: 'Párpado superior bien abierto',
      instruction:
        'Dibujá el arco superior bastante más elevado y redondeado para acompañar la subida del iris y dejá la curva inferior más pareja y abierta.',
      tip: 'Al mirar hacia arriba, el párpado superior se levanta y muestra más blanco abajo.',
      action: 'suave'
    },
    {
      title: 'Lagrimal y pliegue alto',
      instruction:
        'Marcá el triangulito del lagrimal izquierdo y trazá el pliegue del párpado bien arqueado arriba, dejando aire suficiente sobre la abertura.',
      tip: 'Cuando el ojo se abre hacia arriba, el pliegue también sube siguiendo el globo ocular.',
      action: 'suave'
    },
    {
      title: 'Iris alto y flecha de mirada',
      instruction:
        'Encajá el círculo del iris subido contra el borde superior (dejando espacio claro abajo sobre el párpado inferior) y trazá la flecha celeste apuntando hacia arriba.',
      tip: 'Fijate cómo dejar una franja blanca limpia debajo del iris transmite al instante que mira al cielo.',
      action: 'suave'
    },
    {
      title: 'Reflejo de cielo y abanico de pestañas',
      instruction:
        'Reservá la media luna brillante arriba a la derecha de la pupila y trazá cinco rayitas radiales indicando la curvatura abierta de las pestañas.',
      tip: 'Ese reflejo amplio recuerda el cielo reflejado en la córnea húmeda.',
      action: 'suave'
    },
    {
      title: 'Grosor inferior y arco de la cuenca',
      instruction:
        'Agregá la línea de grosor por debajo del párpado inferior y el arco amplio de la cuenca superior donde empezará la sombra orbital.',
      tip: '¡Genial, Oli! Ya tenés toda la construcción lista para pasar al grafito HB.',
      action: 'suave'
    },
    {
      title: 'Lagrimal húmedo en HB',
      instruction:
        'Bocetá suavemente la cavidad interna del lagrimal izquierdo respetando sus bordes blandos y la forma redondeada de la carúncula.',
      tip: 'Dejá el centro limpio para resaltar después su brillo húmedo.',
      action: 'normal'
    },
    {
      title: 'Arco elevado del párpado superior',
      instruction:
        'Seguí con HB la gran curva del párpado superior abrazando la parte más alta del iris elevado hasta descender en la comisura derecha.',
      tip: 'Usá un trazo continuo y ágil para sentir la tensión de la mirada hacia arriba.',
      action: 'normal'
    },
    {
      title: 'Párpado inferior y línea de agua',
      instruction:
        'Trazá la doble línea del párpado inferior manteniendo bien visible la franja clara de la línea de agua que corre por debajo de la esclerótica.',
      tip: 'Al mirar arriba, esa línea húmeda inferior atrapa muy linda luz.',
      action: 'normal'
    },
    {
      title: 'Contorno del iris elevado',
      instruction:
        'Delineá el círculo completo del iris apenas recortado arriba por el párpado y apoyado con una luz blanca sutil encima del borde inferior.',
      tip: 'Ese airecito blanco abajo es lo que da la sensación inocente y soñadora.',
      action: 'normal'
    },
    {
      title: 'Pupila alta y fibras radiales',
      instruction:
        'Ubicá la pupila elevada, dejá bien despejado el reflejo brillante del cielo arriba a la derecha y trazá delicados rayos alrededor.',
      tip: 'Variá el largo de las fibras para imitar la trama real del iris.',
      action: 'normal'
    },
    {
      title: 'Pliegue palpebral bien arriba',
      instruction:
        'Dibujá el pliegue alto que acompaña la subida del ojo y se pierde con suavidad en ambos costados.',
      tip: 'Mantené el grosor más claro hacia la comisura derecha iluminada.',
      action: 'normal'
    },
    {
      title: 'Pestañas superiores hacia arriba',
      instruction:
        'Sacá pestañas ágiles desde la raíz del párpado superior en abanico abierto: cortitas a la izquierda, altas al centro y alargadas a la derecha.',
      tip: 'Recordá curvar cada pestaña con ligereza para que no parezcan púas rígidas.',
      action: 'normal'
    },
    {
      title: 'Pestañas inferiores finas',
      instruction:
        'Agregá las pestañitas delgadas y separadas saliendo siempre desde el borde externo por debajo de la línea de agua inferior.',
      tip: 'Dejá espacios desiguales entre ellas para que luzcan completamente reales.',
      action: 'normal'
    },
    {
      title: 'Sombra superior de la órbita',
      instruction:
        'Insinuá con HB súper liviano la gran sombra blanda que envuelve la parte superior izquierda de la cuenca sobre el pliegue.',
      tip: 'Esa atmósfera suave enmarca toda la expresión luminosa de la mirada.',
      action: 'normal'
    },
    {
      title: 'Arrugas suaves debajo del ojo',
      instruction:
        'Dibujá trazos curvos tenues siguiendo la bolsa inferior y el suave pliegue que baja hacia el costado del lagrimal.',
      tip: 'Mantené el lápiz inclinado para que el trazo quede sedoso y no rayado.',
      action: 'normal'
    },
    {
      title: 'Revisión de la dirección de mirada',
      instruction:
        'Alejate un pasito y confirmá que el ojo efectivamente mira hacia arriba con naturalidad antes de pasar al 2B.',
      tip: 'Si la pupila parece demasiado centrada, subila apenas un milímetro.',
      action: 'normal'
    },
    {
      title: 'Limpieza de guías celestes',
      instruction:
        'Borrá despacito todos los trazos celestes para dejar limpio el boceto en HB.',
      tip: '¡Hermosa mirada, Oli! Ahora vamos a potenciar el contraste con 2B.',
      action: 'normal'
    },
    {
      title: 'Contornos firmes en 2B',
      instruction:
        'Repasá con lápiz 2B el borde oscuro del párpado superior, el contorno circular del iris y la curva marcada del pliegue.',
      tip: 'Concentrá el trazo firme arriba donde cae la sombra del párpado.',
      action: 'firme'
    },
    {
      title: 'Pupila oscura y brillo nítido',
      instruction:
        'Rellená la pupila con 2B parejo cuidando el contorno afilado del reflejo curvo superior y afirmá la raíz de las pestañas de arriba.',
      tip: 'La pupila bien negra hace que el reflejo del cielo brille como agua.',
      action: 'firme'
    },
    {
      title: 'Bloqueo de sombra en la cuenca',
      instruction:
        'Mapeá la sombra superior del pliegue, el costado nasal izquierdo y el borde superior del iris bajo las pestañas.',
      tip: 'Respetá la zona clara del blanco inferior para mantener la mirada abierta.',
      action: 'firme'
    },
    {
      title: 'Fibras profundas del iris',
      instruction:
        'Reforzá el anillo limbal y los radios más contrastados alrededor de la pupila para dar sensación de profundidad cristalina.',
      tip: 'La parte baja del iris suele brillar un poquito más al atrapar la luz directa.',
      action: 'firme'
    },
    {
      title: 'Unión de bolsa inferior y comisura',
      instruction:
        'Conectá la sombra suave bajo el párpado inferior y la profundidad gris en ambos extremos del blanco del ojo.',
      tip: 'Dar sombra en las esquinas curvas recuerda que el globo ocular es una esfera.',
      action: 'firme'
    },
    {
      title: 'Mapa tonal 2B terminado',
      instruction:
        'Comprobá que todos los planos de luz y sombra sostengan la expresión de mirada al cielo.',
      tip: 'Ahora llegan el difumino, 4B y 6B para volverla sedosa y realista.',
      action: 'firme'
    },
    {
      title: 'Difuminado suave de la órbita',
      instruction:
        'Pasá el difumino suavemente por la cuenca superior, la sombra nasal y el sombreado delicado debajo del ojo.',
      tip: 'Degradá los bordes hacia el papel crema para crear atmósfera blanda.',
      action: 'color'
    },
    {
      title: 'Capas 4B en iris y párpado',
      instruction:
        'Profundizá con 4B el borde exterior del iris, la sombra que cae bajo el párpado superior y el hueco del pliegue.',
      tip: 'Cada capa suave aporta realismo sin perder la transparencia de la piel.',
      action: 'color'
    },
    {
      title: 'Volumen envolvente de la piel',
      instruction:
        'Modelá la redondez debajo de la línea de agua inferior y la sombra suave hacia la esquina derecha.',
      tip: 'Conservá bien brillante el centro de la línea de agua para un efecto húmedo.',
      action: 'color'
    },
    {
      title: 'Acentos 6B de alto contraste',
      instruction:
        'Sellá con 6B la pupila, la base más densa de las pestañas superiores y los pliegues internos junto al lagrimal.',
      tip: 'Con ese último empujón de contraste la mirada cobra emoción inmediata.',
      action: 'color'
    },
    {
      title: 'Reflejos rescatados con goma moldeable',
      instruction:
        'Levantá el brillo curvo superior dentro del iris, puntitos de humedad en el lagrimal y un toque fino en la línea de agua inferior.',
      tip: 'Pocas luces bien nítidas valen más que muchas manchas claras.',
      action: 'color'
    },
    {
      title: 'Ojo mirando arriba terminado',
      instruction:
        'Admirá tu mirada soñadora dirigida al cielo, revisá cualquier pelito final y disfrutá haber completado todo el nivel de rasgos.',
      tip: '¡Felicitaciones, Oli! Ya estás más que lista para pasar a cabezas completas en R3.',
      action: 'color'
    }
  ],
  strokes: []
};
