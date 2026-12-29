import type { DrawingLesson } from '../../types';

const SLUG = 'princesa-sonadora';

/** Lección P1o: Princesa Soñadora (promovida desde P1-9 · 30 micro-pasos) */
export const P1O_LESSON: DrawingLesson = {
  id: 'cuentos-princesa-sonadora',
  code: 'P1o',
  levelId: 'nivel-cuentos',
  order: 15,
  title: 'Princesa Soñadora',
  subtitle: 'Princesita dormida sobre una luna creciente dorada y un colchón de nubes lavanda',
  emoji: '💫',
  category: 'princesas',
  difficulty: 'Base',
  durationMinutes: 26,
  materials: ['Lápiz suave (HB)', 'Lápiz o fibra marrón', 'Lápices pastel (amarillo luna, lavanda, crema)', 'Goma'],
  coverImage: `./images/dibujo/cuentos/${SLUG}-paso-30.webp`,
  stepImages: Array.from({ length: 30 }, (_, i) => `./images/dibujo/cuentos/${SLUG}-paso-${i + 1}.webp`),
  steps: [
    {
      title: 'Gran arco de la luna creciente',
      instruction:
        'Con lápiz muy suave trazá dos curvas amplias a la izquierda formando una gran luna creciente gordita acostada como una cuna mágica.',
      tip: 'Dejá espacio adentro de la curva y hacia la derecha para acomodar a la princesita dormida.',
      action: 'suave'
    },
    {
      title: 'Círculo de la cabeza y cruz dormida',
      instruction:
        'Apoyá un círculo inclinado hacia la izquierda sobre la curva interna de la luna y trazá la cruz suave acompañando esa inclinación tranquila.',
      tip: 'Inclinar bastante la cabeza le da toda la ternura de estar profundamente dormida.',
      action: 'suave'
    },
    {
      title: 'Tiara, estrellita y volumen del pelo',
      instruction:
        'Marcá arriba el arco inclinado de la tiara, un circulito a la derecha para la hebilla de estrella y una curva amplia detrás para la melena ondulada.',
      tip: 'Dejá que el pelo se extienda cómodo hacia atrás como apoyado en una almohada.',
      action: 'suave'
    },
    {
      title: 'Brazos apoyados y camisón inclinado',
      instruction:
        'Trazá un óvalo cortito debajo de la mejilla para las manitos abrazando la luna y otro óvalo inclinado hacia abajo a la derecha para el camisón.',
      tip: 'El cuerpo sigue la curva suave de la luna como acurrucado.',
      action: 'suave'
    },
    {
      title: 'Piecitos descalzos y borde del camisón',
      instruction:
        'Sumá un óvalo chiquito al extremo derecho inferior para los dos pies descalzos y una línea curva marcando el vuelo del ruedo.',
      tip: 'Hacé ambos piecitos relajados y juntos asomando fuera del camisón.',
      action: 'suave'
    },
    {
      title: 'Círculos guía de la nube gigante',
      instruction:
        'Envolvé toda la parte inferior debajo de la luna y la princesita con óvalos grandes y mullidos superpuestos formando el colchón de nubes.',
      tip: '¡Escena soñada! Ahora empezá el boceto con lápiz normal.',
      action: 'suave'
    },
    {
      title: 'Contorno de la luna creciente',
      instruction:
        'Con lápiz normal definí las curvas limpias exterior e interior de la luna creciente con sus dos puntitas suaves redondeadas.',
      tip: 'Hacé el vientre de la luna bien gordito para que sostenga cómoda a la princesita.',
      action: 'normal'
    },
    {
      title: 'Mejilla apoyada y mentón dulce',
      instruction:
        'Bocetá las mejillas redonditas y el mentón tranquilo descansando casi pegado a las manos sobre la luna.',
      tip: 'Usá trazos largos y suaves sin ángulos duros.',
      action: 'normal'
    },
    {
      title: 'Flequillo suave y ondas del pelo',
      instruction:
        'Dibujá el flequillo delicado sobre la frente y toda la melena cayendo hacia atrás en rulos livianos y despeinados de sueño.',
      tip: 'Permití que un par de mechoncitos caigan suaves por delante de la luna.',
      action: 'normal'
    },
    {
      title: 'Tiara inclinada y hebilla estrella',
      instruction:
        'Bocetá el contorno base de la tiara siguiendo el ángulo de la cabecita y la estrellita de cinco puntas sujetando el pelo a la derecha.',
      tip: 'Redondeá apenitas las puntas de la estrella para que luzca dulce.',
      action: 'normal'
    },
    {
      title: 'Brazos y manitos abrazando la luna',
      instruction:
        'Trazá la manga del brazo superior doblada y las dos manitos suaves cruzándose cómodas sobre la curva de la luna.',
      tip: 'Hacé los deditos bien chiquitos y relajados.',
      action: 'normal'
    },
    {
      title: 'Camisón esponjoso de estrellas',
      instruction:
        'Bocetá el cuello fruncido, el puño con voladito y todo el vuelo amplio del camisón acomodado sobre las nubes.',
      tip: 'Un par de pliegues largos acompañan el cuerpo curvado.',
      action: 'normal'
    },
    {
      title: 'Piecitos descalzos relajados',
      instruction:
        'Dibujá el contorno suave de ambos pies descalzos apoyados cómodamente al final del camisón.',
      tip: 'Marcá los deditos con curvitas chiquitas y simples.',
      action: 'normal'
    },
    {
      title: 'Nubes mullidas a la izquierda',
      instruction:
        'Uní los círculos guía izquierdos trazando ondas grandes y algodonosas que abrazan el costado inferior de la luna.',
      tip: 'Alterná curvas grandes y medianas para un contorno esponjoso.',
      action: 'normal'
    },
    {
      title: 'Nubes inferiores bajo la luna',
      instruction:
        'Bocetá los lóbulos amplios de la nube central sosteniendo tanto la luna como el cuerpo de la princesita.',
      tip: 'Dejá que algunas curvitas entren suave hacia el centro para dar volumen.',
      action: 'normal'
    },
    {
      title: 'Nubes mullidas a la derecha',
      instruction:
        'Completá el boceto trazando los últimos algodones de nube subiendo detrás de los piecitos y la espalda.',
      tip: '¡Boceto listo! Ahora sumamos la nitidez del trazo marrón.',
      action: 'normal'
    },
    {
      title: 'Ojitos cerrados con pestañas dormidas',
      instruction:
        'Con lápiz o fibra marrón delineá ambos ojos cerrados como dos curvas suaves hacia abajo rematadas con pestañitas dormidas delicadas.',
      tip: 'Curvar un poquito hacia afuera las puntitas de las pestañas da muchísima dulzura.',
      action: 'firme'
    },
    {
      title: 'Cejas, sonrisa tranquila y rubor',
      instruction:
        'Repasá las cejas finas, la naricita mínima, la sonrisa calma y las rayitas de rubor en ambas mejillas.',
      tip: 'Parece estar teniendo el sueño más lindo del universo.',
      action: 'firme'
    },
    {
      title: 'Luna creciente con relieve suave',
      instruction:
        'Delineá firme todo el contorno de la luna creciente agregando algunas rayitas finas cerca del borde para sugerir su textura suave.',
      tip: 'No recargues el centro para que mantenga un brillo lunar limpio.',
      action: 'firme'
    },
    {
      title: 'Tiara dorada y hebilla de estrella',
      instruction:
        'Repasá la tiara con sus rulitos delicados y puntas con perlitas, y delineá bien limpia la estrellita de cinco puntas del cabello.',
      tip: 'Trabajá despacio en las curvas finitas de la corona.',
      action: 'firme'
    },
    {
      title: 'Cabello sedoso despeinado',
      instruction:
        'Delineá todo el flequillo y las ondas sueltas de la melena con líneas finas que acompañen la caída del pelo.',
      tip: 'Alivianá el lápiz al terminar cada mechón para dejar puntas aireadas.',
      action: 'firme'
    },
    {
      title: 'Camisón con puntillas, manitos y pies',
      instruction:
        'Repasá el cuello y puños fruncidos, ambas manitos apoyadas, las estrellitas muy finas del camisón, el ruedo ondeado y los dos piecitos descalzos.',
      tip: 'Marcá las estrellitas del pijama muy suaves para no recargarlo.',
      action: 'firme'
    },
    {
      title: 'Nubes algodonosas y estrellitas apoyadas',
      instruction:
        'Delineá firme toda la cama de nubes con sus curvas esponjosas y dibujá las estrellitas gorditas de cinco puntas descansando sobre ellas.',
      tip: 'Usá un trazo continuo y sereno en las nubes.',
      action: 'firme'
    },
    {
      title: 'Estrellas flotantes, brisas y goma',
      instruction:
        'Sumá las estrellas flotando en el cielo, los destellos, las espirales suaves de viento y borrá todas las guías celestes.',
      tip: 'Dejá la luna y las nubes bien limpias antes de empezar la acuarela.',
      action: 'goma'
    },
    {
      title: 'Piel durazno tibio y rubor',
      instruction:
        'Pintá suave en durazno pastel el rostro, las manitos y ambos piecitos descalzos, y difuminá un rubor rosado cálido sobre las mejillas.',
      tip: 'Un toque chiquito de rosa en la punta de los dedos da realismo dulce.',
      action: 'color'
    },
    {
      title: 'Pestañas cálidas y boquita tranquila',
      instruction:
        'Reforzá suave las pestañitas dormidas y el contorno mínimo de la sonrisa en tono rosado cálido.',
      tip: 'Mantené los tonos muy delicados para acompañar la calma del sueño.',
      action: 'color'
    },
    {
      title: 'Melena rubia crema sedosa',
      instruction:
        'Pintá todo el cabello en rubio crema pastel dejando amplias luces claras arriba y sombras miel muy suaves en las ondas inferiores.',
      tip: 'Seguí siempre el movimiento relajado de cada rulo.',
      action: 'color'
    },
    {
      title: 'Tiara y gran luna creciente dorada',
      instruction:
        'Iluminá la tiara, la hebilla estrella y toda la gran luna creciente en amarillo manteca y dorado suave con borde iluminado bien clarito.',
      tip: 'Sombreá apenitas en ocre cálido cerca de la parte inferior de la luna.',
      action: 'color'
    },
    {
      title: 'Camisón marfil con estrellitas',
      instruction:
        'Coloreá el camisón en marfil crema dejando sombritas lavanda muy suaves en los pliegues y puntitos dorados claritos en las estrellas de la tela.',
      tip: 'Usar poquitito color hace que la tela parezca suave y luminosa.',
      action: 'color'
    },
    {
      title: 'Nubes lavanda, estrellas y brisas mágicas',
      instruction:
        'Pintá la cama de nubes en blanco arriba fundiendo lavanda y durazno suave abajo, iluminá todas las estrellas en dorado y teñí las espirales de viento en lila pastel.',
      tip: '¡Buenas noches llenas de magia, Oli! Tu Princesa Soñadora parece un abrazo de luna.',
      action: 'color'
    }
  ],
  strokes: []
};
