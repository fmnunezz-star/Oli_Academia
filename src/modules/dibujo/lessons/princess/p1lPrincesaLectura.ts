import type { DrawingLesson } from '../../types';

const SLUG = 'princesa-lectura';

/** Lección P1l: Princesa Lectura (promovida desde P1-6 · 30 micro-pasos) */
export const P1L_LESSON: DrawingLesson = {
  id: 'cuentos-princesa-lectura',
  code: 'P1l',
  levelId: 'nivel-cuentos',
  order: 12,
  title: 'Princesa Lectura',
  subtitle: 'Princesita sentada en un almohadón rosa con borlas doradas leyendo su libro mágico',
  emoji: '📖',
  category: 'princesas',
  difficulty: 'Intermedio',
  durationMinutes: 28,
  materials: ['Lápiz suave (HB)', 'Lápiz o fibra marrón', 'Lápices pastel (lila, rosa, dorado)', 'Goma'],
  coverImage: `./images/dibujo/cuentos/${SLUG}-paso-30.webp`,
  stepImages: Array.from({ length: 30 }, (_, i) => `./images/dibujo/cuentos/${SLUG}-paso-${i + 1}.webp`),
  steps: [
    {
      title: 'Círculo de la cabeza girada',
      instruction:
        'Con lápiz muy suave trazá el círculo de la cabeza apenas inclinado hacia adelante mirando hacia abajo a la derecha, donde va a estar el libro.',
      tip: 'Dejá bastante espacio abajo para el almohadón grande y sus borlas.',
      action: 'suave'
    },
    {
      title: 'Cruz facial, tiara y moño trasero',
      instruction:
        'Marcá la cruz curva desplazada a la derecha para la pose tres cuartos, el arco chiquito de la tiara arriba y un óvalo suave atrás para el moño lila.',
      tip: 'Mover la cruz hacia la derecha hace que mire directamente hacia las páginas.',
      action: 'suave'
    },
    {
      title: 'Melena ondulada y torso sentado',
      instruction:
        'Trazá la caída de la melena larga detrás de la espalda, el torso pequeño inclinado hacia el frente y la guía del bracito sosteniendo el libro.',
      tip: 'Incliná suavemente la espalda hacia la derecha para transmitir curiosidad.',
      action: 'suave'
    },
    {
      title: 'Rectángulos del libro abierto',
      instruction:
        'Dibujá dos rectángulos inclinados en forma de V abierta frente al pecho para ubicar las tapas y páginas del libro de cuentos.',
      tip: 'Hacé la tapa más cercana apenas más grande que la que se aleja.',
      action: 'suave'
    },
    {
      title: 'Falda amplia apoyada',
      instruction:
        'Abrí dos curvas amplias desde la cintura hacia izquierda y derecha formando el volumen sentado del vestido sobre el centro del almohadón.',
      tip: 'Redondeá la base de la falda para que acompañe la forma blandita del almohadón.',
      action: 'suave'
    },
    {
      title: 'Almohadón grande y borlas guía',
      instruction:
        'Envolvé toda la base con un óvalo ancho y mullido para el almohadón real y agregá tres circulitos en los extremos para las borlas doradas.',
      tip: '¡Escena encantadora! Ahora empezá a bocetar con lápiz normal.',
      action: 'suave'
    },
    {
      title: 'Perfil dulce de mejillas',
      instruction:
        'Con lápiz normal bocetá la curva tierna de la frente, la mejilla redondita derecha y el mentón mirando concentrada hacia el libro.',
      tip: 'La mejilla izquierda se ve más ancha y la derecha apenas más recogida.',
      action: 'normal'
    },
    {
      title: 'Flequillo suave peinado atrás',
      instruction:
        'Dibujá el flequillo partido suave sobre la frente y los mechones laterales recogidos hacia la parte de atrás de la cabeza.',
      tip: 'Acompañá el volumen de la coronilla con curvas largas y livianas.',
      action: 'normal'
    },
    {
      title: 'Ondas largas y moño lila',
      instruction:
        'Bocetá el moño de cinta atado atrás a la izquierda y toda la melena larga cayendo en ondas sedosas detrás de su hombro.',
      tip: 'Dejá que las cintas del moño cuelguen livianas sobre el cabello.',
      action: 'normal'
    },
    {
      title: 'Contorno base de la tiara',
      instruction:
        'Trazá la silueta delicada de la tiara apoyada sobre la cabeza inclinada siguiendo la misma dirección que la mirada.',
      tip: 'Mantené las puntitas bien simétricas con el eje del flequillo.',
      action: 'normal'
    },
    {
      title: 'Corpiño y manguita globo',
      instruction:
        'Dibujá el escote con voladito suave, la manguita globo fruncida en el hombro y el corpiño inclinado hacia el frente.',
      tip: 'Un par de ondas chiquitas en el borde de la manga sugieren encaje.',
      action: 'normal'
    },
    {
      title: 'Bracito y manitos sosteniendo',
      instruction:
        'Bocetá el bracito doblado adelante y ambas manitos delicadas sosteniendo con cuidado las tapas del libro abierto.',
      tip: 'Dibujá la manito izquierda apoyada en la tapa cercana y la derecha asomando al otro lado.',
      action: 'normal'
    },
    {
      title: 'Libro antiguo de cuentos',
      instruction:
        'Trazá las tapas duras, el lomo curvo en el centro y el abanico suave de las hojas abiertas en la parte superior.',
      tip: 'Curvar apenas la parte de arriba de las hojas hace que el libro parezca realmente abierto.',
      action: 'normal'
    },
    {
      title: 'Falda lila y sobrefaldón',
      instruction:
        'Bocetá los pliegues amplios del vestido cayendo sobre el almohadón, marcando el sobrefaldón lateral que descubre la tela crema del centro.',
      tip: 'Seguí las curvas del almohadón para que la tela parezca apoyada de verdad.',
      action: 'normal'
    },
    {
      title: 'Zapatitos asomando bajo el ruedo',
      instruction:
        'Dibujá las puntitas de los dos zapatitos suaves descansando debajo de la enagua crema.',
      tip: 'Mantenelos chiquitos y bien redondeados.',
      action: 'normal'
    },
    {
      title: 'Almohadón acolchado y tres borlas',
      instruction:
        'Cerrá el boceto trazando los pliegues mullidos del almohadón donde se hunde el vestido y la forma acampanada de las tres borlas.',
      tip: 'Esas arruguitas suaves hacen que el almohadón parezca súper cómodo.',
      action: 'normal'
    },
    {
      title: 'Ojitos mirando hacia el libro',
      instruction:
        'Con lápiz o fibra marrón delineá los dos ojitos brillantes mirando suavemente hacia abajo, con pestañas curvas y dos puntitos blancos en cada iris.',
      tip: 'Bajar apenas la pupila dentro del ojo logra el gesto perfecto de lectura.',
      action: 'firme'
    },
    {
      title: 'Cejas, sonrisa feliz y rubor',
      instruction:
        'Repasá las cejas arqueadas de sorpresa dulce, la naricita chiquita, la sonrisa abierta alegre y las rayitas de rubor en las mejillas.',
      tip: 'Parece estar leyendo su parte favorita del cuento.',
      action: 'firme'
    },
    {
      title: 'Tiara dorada con detalles',
      instruction:
        'Delineá la tiara real con sus rulitos delicados, perlas pequeñas y el remate central prolijo.',
      tip: 'Usá trazos firmes y pausados para cuidar las mini curvas.',
      action: 'firme'
    },
    {
      title: 'Cabello sedoso y moño lila',
      instruction:
        'Repasá toda la melena larga con líneas suaves de mechones internos y el moño de cinta atrás con sus pliegues.',
      tip: 'Alivianá el lápiz al terminar cada punta para que el pelo fluya natural.',
      action: 'firme'
    },
    {
      title: 'Libro ornamentado y páginas',
      instruction:
        'Delineá las tapas del libro agregando los delicados rulitos dorados de las esquinas, el lomo y las rayitas finas del borde de las hojas.',
      tip: 'Esos adornitos en las esquinas transforman el libro en un tomo encantado.',
      action: 'firme'
    },
    {
      title: 'Corpiño, manos y puntillas del vestido',
      instruction:
        'Repasá el corpiño, la manguita fruncida, ambas manitos y todo el vestido con sus delicadas puntillas ondeadas en el ruedo.',
      tip: 'Dibujá las puntillas como mini arcos juntitos a lo largo del borde.',
      action: 'firme'
    },
    {
      title: 'Almohadón real y flecos de borlas',
      instruction:
        'Delineá firme el almohadón acolchado con sus costuras, pliegues y los flequitos detallados de cada una de las tres borlas doradas.',
      tip: 'Cada borla lleva un nudito redondo arriba y varias rayitas sueltas abajo.',
      action: 'firme'
    },
    {
      title: 'Pétalos, destellos y goma limpia',
      instruction:
        'Sumá los pétalos flotantes, las estrellitas de cuatro puntas y puntitos alrededor, y borrá suavemente todas las guías celestes.',
      tip: 'Revisá que las páginas del libro queden bien limpias antes de pintar.',
      action: 'goma'
    },
    {
      title: 'Piel durazno cálida y rubor',
      instruction:
        'Pintá suave en durazno clarito el rostro, el cuello y ambas manitos, y difuminá un rubor rosado tibio sobre las mejillas.',
      tip: 'Dejá luz natural en la frente y la puntita de la nariz.',
      action: 'color'
    },
    {
      title: 'Ojos castaños y boquita alegre',
      instruction:
        'Coloreá ambos ojos en castaño caramelo cuidando los dos brillitos blancos y pintá la boquita feliz en coral pastel.',
      tip: 'Hacé más oscuro el borde superior del iris para darle profundidad.',
      action: 'color'
    },
    {
      title: 'Melena castaña luminosa',
      instruction:
        'Pintá toda la cabellera en castaño avellana suave dejando franjas más claritas en la coronilla y las curvas externas de las ondas.',
      tip: 'Acompañá el recorrido curvo de los mechones con cada trazo.',
      action: 'color'
    },
    {
      title: 'Tiara, moño lila y libro antiguo',
      instruction:
        'Iluminá la tiara en amarillo dorado, pintá el moño del pelo en lila pastel y coloreá la tapa del libro en ocre crema envejecido dejando más blancas las hojas.',
      tip: 'Sombrear un poquito cerca del lomo hace que las hojas se levanten.',
      action: 'color'
    },
    {
      title: 'Vestido lila lavanda y crema',
      instruction:
        'Pintá las manguitas, el corpiño y el sobrefaldón en lila pastel, el panel frontal en crema suave, los zapatitos en lila y las puntillas en blanco papel.',
      tip: 'Fundí apenitas los pliegues en lavanda más profundo para dar volumen.',
      action: 'color'
    },
    {
      title: 'Almohadón rosa, borlas y aura pastel',
      instruction:
        'Coloreá todo el almohadón en rosa pastel con sombras suaves debajo de la falda, pintá las tres borlas en dorado y sumá pétalos, estrellitas y una bruma pastel mágica.',
      tip: '¡Qué rincón tan acogedor para soñar leyendo, Oli! Te quedó maravilloso.',
      action: 'color'
    }
  ],
  strokes: []
};
