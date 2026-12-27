import type { DrawingLesson } from '../../types';

const ANIME_MATERIALS = [
  'Lápiz celeste o HB suave',
  'Lápiz 2B y goma blanca',
  'Microfibra o marcador negro fino',
  'Lápices o marcadores de colores'
];

const SLUG = 'dormilona-bostezando';

/** Lección A2h: Dormilona Bostezando (promovida desde A2-5 · 30 micro-pasos) */
export const A2H_LESSON: DrawingLesson = {
  id: 'anime-dormilona-bostezando',
  code: 'A2h',
  levelId: 'nivel-anime-expresiones',
  order: 43,
  title: 'Dormilona Bostezando',
  subtitle: 'Carita tierna con bostezo, ojitos lagrimosos de sueño y pelo celeste pastel',
  emoji: '🥱',
  category: 'anime-expresiones',
  difficulty: 'Base',
  durationMinutes: 18,
  materials: ANIME_MATERIALS,
  coverImage: `./images/dibujo/anime/${SLUG}-paso-30.webp`,
  stepImages: Array.from({ length: 30 }, (_, i) => `./images/dibujo/anime/${SLUG}-paso-${i + 1}.webp`),
  steps: [
    {
      title: 'Círculo base de la cabeza',
      instruction:
        'Con lápiz celeste suave trazá un círculo amplio en el centro superior de la hoja para armar el cráneo.',
      tip: 'No aprietes el lápiz: esta base liviana después se borra fácil y ordena todas las proporciones.',
      action: 'suave'
    },
    {
      title: 'Eje vertical y línea de ojos',
      instruction:
        'Dibujá una línea vertical derechita justo por el medio del círculo y cruzala abajo con una curva suave para ubicar los ojos.',
      tip: 'Curvar apenas la línea horizontal ayuda a que la carita se vea redonda y tierna.',
      action: 'suave'
    },
    {
      title: 'Óvalos de ojos y cejas caídas',
      instruction:
        'Apoyá dos óvalos acostados sobre la línea horizontal, uno a cada lado del eje, y arriba marcá dos rayitas inclinadas hacia afuera para las cejas con sueño.',
      tip: 'Cuando las cejas suben hacia el centro y bajan hacia los costados, la expresión enseguida se nota cansadita.',
      action: 'suave'
    },
    {
      title: 'Mandíbula redondeada y orejas',
      instruction:
        'Bajá dos curvas dulces desde los lados del círculo hasta unirlas en el mentón, y sumá dos arquitos suaves a los costados para las orejas.',
      tip: 'Hacé el mentón cortito y bien redondeado: ese detalle es clave en un estilo anime kawaii.',
      action: 'suave'
    },
    {
      title: 'Nariz, óvalo del bostezo y volumen del pelo',
      instruction:
        'Marcá una rayita chiquita para la nariz, un óvalo grande abajo para el bostezo, un arco amplio por fuera del círculo para el cabello y el rizo del mechón rebelde arriba.',
      tip: 'Dejá bastante aire entre el círculo y el arco del pelo para que la melena se sienta esponjosa.',
      action: 'suave'
    },
    {
      title: 'Cuello, cuello redondo y hombros',
      instruction:
        'Trazá dos líneas curvas suaves para el cuello, dibujá los dos pétalos redondeados del cuello tipo bebé del pijama y abrí las curvas de ambos hombros hacia abajo.',
      tip: '¡Genial, Oli! Ya tenés toda la estructura celeste lista para pasar al boceto en grafito.',
      action: 'suave'
    },
    {
      title: 'Contorno de mejillas y mentón',
      instruction:
        'Con lápiz grafito delineá suavemente las mejillas gorditas y el mentón redondeado siguiendo la curva guía en forma de "U".',
      tip: 'Trazá cada lado de un solo movimiento liviano para que la línea salga pareja y sin serruchos.',
      action: 'normal'
    },
    {
      title: 'Orejas asomando y cuello',
      instruction:
        'Bocetá las dos orejitas curvas asomando a los costados y bajá las líneas suaves del cuello desde debajo del mentón.',
      tip: 'Fijate que ambas orejas arranquen más o menos a la altura de la línea de los ojos.',
      action: 'normal'
    },
    {
      title: 'Párpados pesados y pestañas',
      instruction:
        'Dibujá los párpados superiores bien espesos y a medio cerrar, sumá el pliegue cortito arriba y cerrá el borde exterior con pestañas caídas.',
      tip: 'Los párpados a mitad de altura son el secreto para que los ojos se vean adormilados.',
      action: 'normal'
    },
    {
      title: 'Iris con sueño y lagrimitas',
      instruction:
        'Adentro de cada ojo bocetá el iris medio escondido bajo el párpado con sus brillos redondos, y apoyá una gotita pequeña en cada esquina exterior.',
      tip: 'Esas lagrimitas chiquitas por bostezar hacen que la expresión quede súper real y adorable.',
      action: 'normal'
    },
    {
      title: 'Cejas preocupadas, nariz y rubor',
      instruction:
        'Repasá las dos cejas finitas inclinadas hacia arriba en el centro, colocá el puntito mínimo de la nariz y trazá las rayitas diagonales de rubor en ambas mejillas.',
      tip: 'Hacé las rayitas del rubor bien livianas y paralelas para que transmitan suavidad.',
      action: 'normal'
    },
    {
      title: 'Boca abierta en bostezo',
      instruction:
        'Bocetá el óvalo ancho del bostezo apenas más plano arriba, y dibujá la curva interior de la lengua apoyada en la base de la boca.',
      tip: 'Si dejás el borde de arriba un poquito recto y el de abajo redondo, el bostezo se entiende de un vistazo.',
      action: 'normal'
    },
    {
      title: 'Flequillo despeinado',
      instruction:
        'Armá los mechones del flequillo cayendo entre las cejas y sobre la frente con puntas finas de distintos largos.',
      tip: 'Alterná mechones anchos con puntitas finas para darle ese aire despeinado de recién despierta.',
      action: 'normal'
    },
    {
      title: 'Mechones laterales del bob',
      instruction:
        'Enmarcá la carita con las capas laterales del corte bob, curvando las puntas hacia adentro cerca del mentón y soltando algunas hacia afuera.',
      tip: 'Dejá asomar apenitas las orejas entre los mechones para que el volumen del cabello se vea natural.',
      action: 'normal'
    },
    {
      title: 'Corona del cabello y mechón rebelde',
      instruction:
        'Cerrá la parte de arriba de la melena siguiendo el arco guía, sumá puntitas sueltas en los costados y dibujá el rulo simpático del mechón rebelde sobre la coronilla.',
      tip: 'No hace falta que las dos mitades del pelo sean idénticas: la asimetría lo hace mucho más lindo.',
      action: 'normal'
    },
    {
      title: 'Cuello del pijama, botones y camisa',
      instruction:
        'Terminá el boceto trazando el cuello redondeado con su doble borde de ribete, la tira central, los dos botones redondos, los hombros y las arruguitas de las mangas.',
      tip: '¡Espectacular! Tu boceto completo en grafito ya está pronto para pasar a tinta negra.',
      action: 'normal'
    },
    {
      title: 'Entintado de ojos y lagrimitas',
      instruction:
        'Con microfibra negra repasá con pulso firme ambos párpados caídos, el iris, los círculos blancos de brillo y las pequeñas lagrimitas.',
      tip: 'Engrosá un poquito la pestaña superior para darle profundidad a la mirada dormilona.',
      action: 'firme'
    },
    {
      title: 'Cejas, nariz, rubor y bostezo en tinta',
      instruction:
        'Entintá las cejas finas, la rayita de la nariz, las líneas de rubor y el contorno completo de la boca bostezando con su lengua interior.',
      tip: 'Para las rayitas del rubor levantá la punta rápido así quedan finitas y delicadas.',
      action: 'firme'
    },
    {
      title: 'Carita, orejas y cuello en tinta',
      instruction:
        'Pasá a tinta limpia la curva continua de las mejillas y el mentón, los arcos de ambas orejas y las dos líneas suaves del cuello.',
      tip: 'Apoyá el costado de la mano en la hoja para que la curva del mentón salga súper fluida.',
      action: 'firme'
    },
    {
      title: 'Flequillo y mechones laterales en tinta',
      instruction:
        'Delineá todos los mechones del flequillo y los largos laterales del bob, afinando el trazo al llegar a cada puntita.',
      tip: 'Girar un poco el papel te ayuda mucho a acompañar las curvas hacia adentro del pelo.',
      action: 'firme'
    },
    {
      title: 'Silueta superior del pelo y rulo rebelde',
      instruction:
        'Repasá la corona del cabello, las puntitas despeinadas que se escapan hacia los lados y la curvatura alegre del mechón rebelde.',
      tip: 'Cuidá que las puntas terminen afiladas y limpias sin repasos dobles.',
      action: 'firme'
    },
    {
      title: 'Cuello redondeado y botones en tinta',
      instruction:
        'Entintá con cuidado los dos pétalos del cuello tipo bebé, la línea interior de su ribete, la tira del frente y ambos botones redondos.',
      tip: 'Dejá una separación parejita entre la línea de afuera y la de adentro del ribete para que quede prolijo.',
      action: 'firme'
    },
    {
      title: 'Hombros y pliegues del pijama',
      instruction:
        'Cerrá el entintado repasando las dos líneas suaves de los hombros, los brazos y las rayitas finas de arruga en las mangas.',
      tip: '¡Última línea de tinta! Esperá unos segundos a que seque bien antes de usar la goma.',
      action: 'firme'
    },
    {
      title: 'Limpieza de guías celestes',
      instruction:
        'Pasá suavemente la goma blanca por toda la hoja hasta borrar las guías celestes y el grafito, dejando únicamente la tinta negra bien limpia.',
      tip: 'Sostené el papel firme con la otra mano para que no se doble al borrar entre los mechones.',
      action: 'goma'
    },
    {
      title: 'Piel, rubor rosado y bostezo',
      instruction:
        'Pintá la carita, las orejas, el cuello y los espacios de frente en durazno bien clarito; difuminá un rubor rosado en las mejillas y coloreá la boca con marrón rojizo arriba y rosa en la lengua.',
      tip: 'Dejá los ojos bien blanquitos por dentro para que después el color lavanda resalte mucho más.',
      action: 'color'
    },
    {
      title: 'Ojos lavanda-celeste y lágrimas',
      instruction:
        'Coloreá cada iris pasando de azul lavanda oscuro arriba a celeste luminoso abajo respetando los brillitos blancos, y dale un reflejo suave translúcido a las lagrimitas.',
      tip: 'Mantener la parte baja del iris más clara logra ese brillo cristalino de ojos con sueño.',
      action: 'color'
    },
    {
      title: 'Base celeste pastel plana del cabello',
      instruction:
        'Aplicá una primera capa pareja de celeste pastel claro por todo el cabello bob y el mechón rebelde, sin invadir la cara, las orejas ni el cuello.',
      tip: 'Pintá en el mismo sentido de los mechones para que el trazo quede suave y uniforme.',
      action: 'color'
    },
    {
      title: 'Sombras y brillos del cabello',
      instruction:
        'Sumá volumen oscureciendo las puntas internas y los bordes debajo del flequillo con azul grisáceo suave, y dejá destellos blancos arriba para simular brillo.',
      tip: 'Alternar sombras suaves y brillos finitos le da mucha vida al corte bob despeinado.',
      action: 'color'
    },
    {
      title: 'Cuello amarillo pastel y ribete crema',
      instruction:
        'Pintá los dos pétalos redondeados del cuello del pijama en amarillo manteca pastel, dejando la tirita finita del borde en color crema bien claro.',
      tip: 'Ese contraste suave entre el amarillo cálido y el pelo celeste pastel se ve súper acogedor.',
      action: 'color'
    },
    {
      title: 'Pijama completo y toque final',
      instruction:
        'Rellená el resto de la camisa, las mangas y los dos botones en amarillo manteca pastel con sombritas suaves en los pliegues. ¡Tu dormilona bostezando quedó terminada!',
      tip: '¡Espectacular, Oli! Firmá tu dibujo abajo a un costado y guardalo con tus expresiones favoritas.',
      action: 'color'
    }
  ],
  strokes: []
};
