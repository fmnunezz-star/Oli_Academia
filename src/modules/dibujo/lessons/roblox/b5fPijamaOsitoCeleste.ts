import type { DrawingLesson } from '../../types';

const ROBLOX_OUTFIT_MATERIALS = [
  'Lápiz celeste o HB suave',
  'Lápiz 2B y goma blanca',
  'Microfibra o marcador negro fino',
  'Lápices o marcadores de colores'
];

const SLUG = 'outfit-pijama-osito-celeste';

/** Lección B5f: Pijama de Osito Celeste (30 micro-pasos) */
export const B5F_LESSON: DrawingLesson = {
  id: `roblox-${SLUG}`,
  code: 'B5f',
  levelId: 'nivel-roblox-ropa',
  order: 45,
  title: 'Pijama de Osito Celeste',
  subtitle: 'Conjunto celeste pastel con vivos crema, camisa de cuatro botones, bolsillo con osito, lunas y estrellas y pantuflas mullidas',
  emoji: '🌙',
  category: 'roblox-ropa',
  difficulty: 'Base',
  durationMinutes: 20,
  materials: ROBLOX_OUTFIT_MATERIALS,
  coverImage: `./images/dibujo/roblox/${SLUG}-paso-30.webp`,
  stepImages: Array.from({ length: 30 }, (_, i) => `./images/dibujo/roblox/${SLUG}-paso-${i + 1}.webp`),
  steps: [
    {
      title: 'Cabeza del maniquí y eje guía',
      instruction:
        'Trazá con lápiz celeste suave el bloque redondeado de la cabeza sin rostro, el arco superior y la línea vertical central que baja por el frente del pijama.',
      tip: 'Ese eje mantiene bien derecha la cartera vertical de los cuatro botones.',
      action: 'suave'
    },
    {
      title: 'Camisa de pijama y bolsillo de osito',
      instruction:
        'Armá el trapecio flojo de la camisa abierta un poco en las caderas y reservá en el pecho derecho un cuadradito punteado redondeado para el bolsillo con el osito.',
      tip: 'Ubicá el bolsillo apenas arriba del centro del pecho para que quede bien visible y tierno.',
      action: 'suave'
    },
    {
      title: 'Pantalón amplio y entrepierna',
      instruction:
        'Bajá dos piernas holgadas con forma cúbica suave de Roblox desde debajo de la camisa hasta los tobillos dejando aire cómodo entre ambas botamangas.',
      tip: 'Un pantalón de pijama suelto cae con líneas más blandas que un pantalón ajustado.',
      action: 'suave'
    },
    {
      title: 'Mangas largas y círculos de manos',
      instruction:
        'Extendé dos cápsulas gruesas hacia abajo y afuera para las mangas cómodas del pijama y ubicá los dos círculos de las manos C del maniquí en las puntas.',
      tip: 'Dejá un espacio pequeño entre las mangas y la cintura para que se luzca la caída del saco.',
      action: 'suave'
    },
    {
      title: 'Altura de botamangas con vivo crema',
      instruction:
        'Marcá una línea punteada horizontal cerca del tobillo en cada pierna para reservar la franja doblada del puño inferior con ribete crema.',
      tip: 'Chequeá que el borde de ambos puños siga la leve inclinación de cada pierna.',
      action: 'suave'
    },
    {
      title: 'Pantuflas de osito y óvalo del piso',
      instruction:
        'Apoyá dos óvalos mullidos bien anchos en la base para las pantuflas de peluche con orejas y rodeá el conjunto con la elipse punteada suave de sombra.',
      tip: 'Hacé las pantuflas un poquito más anchas que los tobillos para que se vean súper calentitas.',
      action: 'suave'
    },
    {
      title: 'Contorno liso de la cabeza',
      instruction:
        'Con lápiz de grafito pasá suave todo el perímetro redondeado de la cabeza sin rostro cuidando la simetría de los laterales.',
      tip: 'La cabeza limpia le da protagonismo total al cuello con vivo y al osito del bolsillo.',
      action: 'normal'
    },
    {
      title: 'Cuello con solapas y escote en V',
      instruction:
        'Definí el cuello blanco del maniquí y las dos solapas clásicas de pijama con muesca y ribete doble crema bajando hacia el cruce del pecho.',
      tip: 'Dibujá el ribete como una segunda línea bien pegadita y pareja al borde de la solapa.',
      action: 'normal'
    },
    {
      title: 'Botones, bolsillo y carita de osito',
      instruction:
        'Trazá la cartera delantera con sus cuatro botones redondos, el bolsillo cuadrado con ribete crema y la carita tierna de osito bordada con orejitas y sonrisa.',
      tip: 'Mantené los ojos y el hocico del osito mínimos y centrados para que se lean a distancia.',
      action: 'normal'
    },
    {
      title: 'Manga izquierda con puño ribeteado',
      instruction:
        'Bocetá la manga izquierda floja con dos arrugas largas en el codo y el puño inferior rodeado por dos líneas paralelas de vivo crema.',
      tip: 'Curvá apenas el puño hacia abajo para rodear correctamente la muñeca cilíndrica.',
      action: 'normal'
    },
    {
      title: 'Manga derecha con vivo y pliegues',
      instruction:
        'Armá la manga derecha un poco más adelantada con pliegues suaves de tela de algodón y su puño prolijo de doble ribete.',
      tip: 'Hacé que ambos puños tengan el mismo ancho aunque uno se vea más de frente.',
      action: 'normal'
    },
    {
      title: 'Manos C del maniquí',
      instruction:
        'Definí las dos muñecas cortas blancas y las manos C suaves que salen limpias de ambos puños del pijama.',
      tip: 'Conservá los cantos internos redondeados para sostener el aire amigable del conjunto.',
      action: 'normal'
    },
    {
      title: 'Pierna izquierda con lunas y estrellas',
      instruction:
        'Trazá los pliegues holgados de la pierna izquierda, la franja del ruedo con vivo crema y repartí tres o cuatro medias lunas y estrellitas pequeñas separadas.',
      tip: 'Variar el giro de las lunas hace que el estampado parezca realmente impreso en la tela.',
      action: 'normal'
    },
    {
      title: 'Pierna derecha con estampado nocturno',
      instruction:
        'Completá la pierna derecha más frontal con sus arrugas verticales suaves, el puño ribeteado y un puñado bien distribuido de lunas y estrellas chiquitas.',
      tip: 'Dejá bastante espacio celeste liso entre figura y figura para no recargar el pijama.',
      action: 'normal'
    },
    {
      title: 'Pantufla izquierda de osito peluche',
      instruction:
        'Dibujá la puntera mullida redondeada, dos orejitas chicas arriba, los ojitos puntito, el hocico sonriente y la parte trasera abierta de la pantufla izquierda.',
      tip: 'Usá curvas apenas peluditas en el contorno de las pantuflas para diferenciar el peluche del algodón.',
      action: 'normal'
    },
    {
      title: 'Pantufla derecha y sombra en el suelo',
      instruction:
        'Repetí la pantufla de osito derecha un poquito más frontal con sus orejas, hocico bordado y suela suave, ubicándola dentro del óvalo de sombra.',
      tip: 'Chequeá que las caritas de ambos ositos miren al frente con expresión simpática.',
      action: 'normal'
    },
    {
      title: 'Entintado del contorno de la cabeza',
      instruction:
        'Con microfibra negra pasá en limpio el perímetro liso de la cabeza redondeada cuidando las esquinas superiores suaves.',
      tip: 'Un trazo continuo de arriba a los lados deja un acabado mucho más prolijo.',
      action: 'firme'
    },
    {
      title: 'Entintado de cuello, camisa y bolsillo',
      instruction:
        'Repasá las solapas de pijama, los vivos dobles, los cuatro botones redondos, el bolsillo cuadrado y la carita tierna del osito bordado.',
      tip: 'Rellená con microfibra los ojitos y la naricita del osito con apenas un toque de punta.',
      action: 'firme'
    },
    {
      title: 'Entintado de manga y mano izquierda',
      instruction:
        'Entintá el contorno holgado de la manga izquierda, el doble ribete del puño y la silueta limpia de la mano C izquierda.',
      tip: 'Evitá apretar en la arruga del codo para que resalte más la forma exterior.',
      action: 'firme'
    },
    {
      title: 'Entintado de manga y mano derecha',
      instruction:
        'Pasá en limpio la manga derecha completa, sus pliegues suaves, el puño con vivo y el contorno nítido de la mano C derecha.',
      tip: 'Asegurate de cerrar prolijamente la curva donde entra la muñeca.',
      action: 'firme'
    },
    {
      title: 'Entintado de pierna izquierda del pantalón',
      instruction:
        'Remarcá las curvas holgadas de la pierna izquierda, el puño con doble vivo y los contornos limpios de las lunas y estrellas chiquitas.',
      tip: 'Hacé las lunas y estrellas con presión liviana para que no compitan con la silueta.',
      action: 'firme'
    },
    {
      title: 'Entintado de pierna derecha del pantalón',
      instruction:
        'Entintá la pierna derecha completa, los pliegues cerca de la rodilla, el puño inferior y sus estampados nocturnos pequeños.',
      tip: 'Mantené las líneas de la entrepierna sutiles y bien continuas.',
      action: 'firme'
    },
    {
      title: 'Entintado de las pantuflas de osito',
      instruction:
        'Finalizá la tinta repasando ambas pantuflas mullidas con sus orejitas redondas, ojos, hocicos y bases apoyadas firmes.',
      tip: 'Podés agregar dos o tres curvas cortitas en los costados para sugerir el peluche suave.',
      action: 'firme'
    },
    {
      title: 'Limpieza de guías celestes y lápiz',
      instruction:
        'Borrá cuidadosamente con goma blanca todas las guías celestes y el grafito sobrante hasta dejar el pijama impecable en tinta negra.',
      tip: 'Esperá unos segundos antes de pasar la goma sobre los ojitos de las pantuflas.',
      action: 'goma'
    },
    {
      title: 'Sombra fría en cabeza y manos',
      instruction:
        'Sombreá con gris muy suave el borde inferior y derecho de la cabeza blanca, la base del cuello y la parte interna de ambas manos C.',
      tip: 'Respetá el blanco luminoso del papel en toda la zona central de la cabeza.',
      action: 'color'
    },
    {
      title: 'Camisa celeste, vivos crema y osito',
      instruction:
        'Pintá el cuerpo de la camisa en celeste bebé pastel, mantené los vivos, botones y solapas en crema clarito y coloreá la carita del bolsillo en marrón miel.',
      tip: 'Oscurecé apenas debajo de las solapas y del bolsillo para que parezca tela superpuesta.',
      action: 'color'
    },
    {
      title: 'Mangas celestes con puños crema',
      instruction:
        'Coloreá ambas mangas del pijama en celeste bebé suave dejando luces al centro del brazo y respetando las bandas dobles en crema cálido.',
      tip: 'Usá trazos largos siguiendo el largo de la manga para un acabado bien parejo.',
      action: 'color'
    },
    {
      title: 'Pierna izquierda con lunas crema',
      instruction:
        'Rellená la pierna izquierda en celeste pastel reforzando la sombra interior de la entrepierna y dejá las lunas, estrellas y el ribete inferior en crema suave.',
      tip: 'Dejar un halo limpio alrededor de las lunitas hace que resalten enseguida.',
      action: 'color'
    },
    {
      title: 'Pierna derecha celeste pastel',
      instruction:
        'Pintá la pierna derecha con el mismo celeste suave, marcá los pliegues con un toque gris azulado y destacá las lunas y estrellas en crema cálido.',
      tip: 'Compará ambos lados para que mantengan exactamente la misma intensidad de celeste.',
      action: 'color'
    },
    {
      title: 'Pantuflas de osito y sombra final',
      instruction:
        'Coloreá ambas pantuflas en crema peluche con sombreado beige tostado bajo el hocico y la base, pintá la suela interna suave y rematá con la sombra gris del suelo.',
      tip: 'El crema cálido de las pantuflas equilibra divino con el celeste frío del pijama.',
      action: 'color'
    }
  ],
  strokes: []
};
