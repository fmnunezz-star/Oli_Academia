import type { DrawingLesson } from '../../types';

const SLUG = 'princesa-conejito';

/** Lección P1m: Princesa con Conejito (promovida desde P1-7 · 30 micro-pasos) */
export const P1M_LESSON: DrawingLesson = {
  id: 'cuentos-princesa-conejito',
  code: 'P1m',
  levelId: 'nivel-cuentos',
  order: 13,
  title: 'Princesa con Conejito',
  subtitle: 'Princesita guiñando el ojo en vestido menta y rosa abrazando a su conejito con moño',
  emoji: '🐰',
  category: 'princesas',
  difficulty: 'Intermedio',
  durationMinutes: 29,
  materials: ['Lápiz suave (HB)', 'Lápiz o fibra marrón', 'Lápices pastel (menta, rosa, miel, crema)', 'Goma'],
  coverImage: `./images/dibujo/cuentos/${SLUG}-paso-30.webp`,
  stepImages: Array.from({ length: 30 }, (_, i) => `./images/dibujo/cuentos/${SLUG}-paso-${i + 1}.webp`),
  steps: [
    {
      title: 'Círculo de la cabeza de la princesita',
      instruction:
        'Con lápiz muy suave trazá el círculo grande de la cabeza en la mitad superior central, inclinado apenitas hacia la derecha donde estará el conejito.',
      tip: 'Dejá bastante espacio abajo a los lados para la falda ancha y el gran moño de la cintura.',
      action: 'suave'
    },
    {
      title: 'Cruz facial, tiara y moñitos',
      instruction:
        'Marcá la cruz curva dentro del círculo mirando al conejito, el arco guía de la tiara arriba y dos óvalos chiquitos a los costados para los moñitos rosados del pelo.',
      tip: 'Inclinar suavemente la cruz acerca su sonrisa hacia su amigo peludo.',
      action: 'suave'
    },
    {
      title: 'Cabecita y orejas largas del conejito',
      instruction:
        'Pegadita abajo a la derecha de su mejilla dibujá un círculo gordito para la cabeza del conejito y dos óvalos largos apuntando hacia arriba a la derecha para sus orejas.',
      tip: 'Hacé las orejitas un poquito abiertas entre sí para una pose súper dulce.',
      action: 'suave'
    },
    {
      title: 'Cuerpo mullido y colita del conejo',
      instruction:
        'Debajo de su cabecita agregá un óvalo redondo y tierno para el cuerpo del conejito, un circulito atrás para la cola pompona y la curva del cabello izquierdo de la princesita.',
      tip: 'Un conejito bien redondito parece súper blandito para abrazar.',
      action: 'suave'
    },
    {
      title: 'Corpiño, abrazo y moño trasero',
      instruction:
        'Trazá el torso chiquito de la princesita, el brazo izquierdo extendiéndose para rodear al conejito y el óvalo del moño grande en la espalda a la izquierda.',
      tip: 'Que el brazo pase justo por delante del pecho del conejito.',
      action: 'suave'
    },
    {
      title: 'Falda amplia apoyada en el suelo',
      instruction:
        'Envolvé toda la escena inferior con dos curvas anchas formando la campana sentada del vestido y un arco inferior amplio que la sostenga.',
      tip: '¡Qué abrazo tan lindo! Ahora empezá el boceto con lápiz normal.',
      action: 'suave'
    },
    {
      title: 'Mejillas tiernas de la princesita',
      instruction:
        'Con lápiz normal bocetá la forma redondita de las mejillas y el mentón dulce girado apenas hacia la cabeza del conejito.',
      tip: 'Suavizá la curva de la mandíbula cerca de donde se apoya el conejito.',
      action: 'normal'
    },
    {
      title: 'Flequillo liviano sobre la frente',
      instruction:
        'Dibujá el flequillo cálido cayendo en mechoncitos finos y aireados hacia el costado derecho.',
      tip: 'Dejá puntitas delicadas con espacio entre ellas.',
      action: 'normal'
    },
    {
      title: 'Melena ondulada y dos moñitos',
      instruction:
        'Bocetá los rizos suaves cayendo detrás de la oreja izquierda y dibujá los dos moñitos de cinta colocados a cada lado de la cabeza.',
      tip: 'Hacé el moño derecho más pequeñito por el giro de la cabecita.',
      action: 'normal'
    },
    {
      title: 'Contorno base de la tiara',
      instruction:
        'Trazá el arco elegante de la tiara apoyada arriba de la frente acompañando la inclinación de la cabeza.',
      tip: 'Curvala bien alrededor del volumen de la coronilla.',
      action: 'normal'
    },
    {
      title: 'Cabecita y orejas del conejito',
      instruction:
        'Bocetá las mejillas mullidas con pelitos suaves del conejito y el contorno largo de sus dos orejas doblándose tiernamente.',
      tip: 'Agregá la curvita interna que marca el centro de cada oreja.',
      action: 'normal'
    },
    {
      title: 'Cuerpo, patitas y cola pompona',
      instruction:
        'Dibujá el lomo curvo del conejito, sus patitas delanteras y traseras redondeadas y su colita esponjosa atrás a la derecha.',
      tip: 'Dejá el lugar libre por donde pasa el bracito que lo abraza.',
      action: 'normal'
    },
    {
      title: 'Corpiño y abrazo de la princesita',
      instruction:
        'Bocetá el cuello con puntilla, las manguitas globo, el corpiño ajustado y los bracitos abrazando con cariño el costado y frente del conejito.',
      tip: 'Curvá los deditos suaves sobre el pelaje para transmitir ternura.',
      action: 'normal'
    },
    {
      title: 'Gran moño rosado en la espalda',
      instruction:
        'Dibujá el moño grande atado en la parte trasera izquierda de la cintura con sus lazadas anchas y una cinta flotando hacia afuera.',
      tip: 'Ese moño grande equilibra visualmente al conejito del otro lado.',
      action: 'normal'
    },
    {
      title: 'Vuelo izquierdo de la falda',
      instruction:
        'Bocetá las capas onduladas y los pliegues amplios de la pollera abriéndose cómodamente hacia la izquierda.',
      tip: 'Acompañá la caída de la tela doblada sobre el piso.',
      action: 'normal'
    },
    {
      title: 'Ruedo derecho y piecitos asomando',
      instruction:
        'Cerrá el boceto trazando el resto del ruedo con volados a la derecha y los deditos o puntitas de los pies descansando abajo.',
      tip: '¡Boceto completo! Ahora delineamos a los dos amigos con trazo marrón.',
      action: 'normal'
    },
    {
      title: 'Ojo brillante y guiño feliz',
      instruction:
        'Con lápiz o fibra marrón delineá el ojo izquierdo bien grande con dos brillitos blancos y trazá el ojito derecho cerrado en un guiño alegre curvo.',
      tip: 'Ese guiño cómplice convierte al dibujo en una escena inolvidable.',
      action: 'firme'
    },
    {
      title: 'Cejas, sonrisa abierta y rubor',
      instruction:
        'Repasá las cejas finas, la naricita mínima, la sonrisa abierta radiante y las rayitas de rubor sobre las mejillas.',
      tip: 'Hacé la comisura bien alegre siguiendo el guiño del ojo.',
      action: 'firme'
    },
    {
      title: 'Tiara real y moñitos del pelo',
      instruction:
        'Delineá firme la tiara con sus rulitos y perlas, y repasá los dos moñitos laterales con sus pequeños pliegues y cintitas.',
      tip: 'Usá trazos cortitos para que los moños parezcan de tela liviana.',
      action: 'firme'
    },
    {
      title: 'Rizos suaves y flequillo definido',
      instruction:
        'Repasá toda la melena ondulada y el flequillo con líneas fluidas de mechones internos.',
      tip: 'Soltá la presión hacia el final de cada rizo para suavizar la punta.',
      action: 'firme'
    },
    {
      title: 'Conejito tierno con moño en el cuello',
      instruction:
        'Delineá el conejito completo: sus ojitos cerrados felices, la naricita en Y, el moñito de cinta al cuello, los pelitos suaves del cuerpo, patitas y cola.',
      tip: 'Dibujá trazos cortitos e interrumpidos en el contorno para que parezca bien peludo.',
      action: 'firme'
    },
    {
      title: 'Corpiño, abrazo y moño trasero',
      instruction:
        'Repasá el cuello con puntilla, las mangas fruncidas, el moñito pequeño del pecho, los bracitos abrazando y el gran moño de la cintura atrás.',
      tip: 'Cuidá de no cruzar líneas sobre los deditos que sostienen al conejo.',
      action: 'firme'
    },
    {
      title: 'Capas de volados y puntillas del vestido',
      instruction:
        'Delineá todas las capas ondeadas, las puntillas de encaje en el ruedo y el panel central del vestido extendido sobre el suelo.',
      tip: 'Alterná pliegues grandes y ondas cortitas para que la tela se vea rica.',
      action: 'firme'
    },
    {
      title: 'Florcitas, pétalos, chispas y goma',
      instruction:
        'Agregá la florcita, los pétalos rosados, las estrellitas y puntitos flotantes alrededor, y borrá todas las guías celestes.',
      tip: 'Limpiá bien la carita del conejo y la princesita antes de pintar.',
      action: 'goma'
    },
    {
      title: 'Piel durazno suave y rubor',
      instruction:
        'Pintá suave en durazno clarito la carita, el cuello, los bracitos y los piecitos de la princesita, y sumá rubor rosado cálido en las mejillas.',
      tip: 'Aplicá el color liviano para conservar la ternura pastel.',
      action: 'color'
    },
    {
      title: 'Ojo miel brillante y sonrisita',
      instruction:
        'Coloreá el ojo abierto en miel castaña con brillos blancos limpios y pintá en coral suave la boquita sonriente.',
      tip: 'Oscurecé apenas la parte superior del iris para darle chispa.',
      action: 'color'
    },
    {
      title: 'Cabello rubio miel cálido',
      instruction:
        'Pintá la melena ondulada en rubio miel pastel dejando franjas más claritas arriba como reflejo de luz.',
      tip: 'Seguí las curvas de cada onda con el lápiz.',
      action: 'color'
    },
    {
      title: 'Tiara, moñitos y conejito crema',
      instruction:
        'Iluminá la tiara en dorado, pintá los moños del pelo y el del conejo en rosa pastel, y dejá el pelaje crema casi blanco con sombritas beige y orejitas rosadas.',
      tip: 'Un poquito de rubor suave en las mejillas del conejito lo hace aún más dulce.',
      action: 'color'
    },
    {
      title: 'Vestido menta pastel y rosa rubor',
      instruction:
        'Coloreá el corpiño y las capas externas en verde menta suave, la falda central y el gran moño de la cintura en rosa pastel dejando blancos los encajes.',
      tip: 'Combinar menta y rosa queda súper fresco y de cuento antiguo.',
      action: 'color'
    },
    {
      title: 'Pétalos, chispas y halo acogedor',
      instruction:
        'Pintá la florcita, los pétalos, las estrellitas doradas y envolvé la escena con una bruma suave de acuarela durazno y beige en el piso.',
      tip: '¡Un abrazo lleno de ternura, Oli! Tu Princesa con Conejito derrite corazones.',
      action: 'color'
    }
  ],
  strokes: []
};
