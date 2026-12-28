import type { DrawingLesson } from '../../types';

const ANIME_MATERIALS = [
  'Lápiz celeste o HB suave',
  'Lápiz 2B y goma blanca',
  'Microfibra o marcador negro fino',
  'Lápices o marcadores de colores'
];

function animeSteps(slug: string): { coverImage: string; stepImages: string[] } {
  const base = `./images/dibujo/anime/${slug}`;
  return {
    coverImage: `${base}-paso-30.webp`,
    stepImages: Array.from({ length: 30 }, (_, i) => `${base}-paso-${i + 1}.webp`)
  };
}

/** Sección 10: Escenas y Fondos Anime — Lección A10j (promovida desde A10-10 · 30 micro-pasos) */
export const A10J_LESSON: DrawingLesson = {
  id: 'anime-mirador-mar-nubes',
  code: 'A10j',
  levelId: 'nivel-anime-escenas',
  order: 79,
  title: 'Mirador sobre Mar de Nubes',
  subtitle: 'Balcón circular de madera con banco, farol cálido, telescopio dorado y montañas asomando sobre nubes al amanecer',
  emoji: '☁️',
  category: 'anime-escenas',
  difficulty: 'Avanzado',
  durationMinutes: 27,
  materials: ANIME_MATERIALS,
  ...animeSteps('mirador-mar-nubes'),
  steps: [
    {
      title: 'Gran arco semicircular del mirador',
      instruction:
        'Con lápiz celeste suave dibujá la amplia curva en herradura del balcón ocupando el tercio inferior, abriéndose desde la pared izquierda hasta girar por delante a la derecha.',
      tip: 'Ese giro semicircular en perspectiva te hace sentir parado justo arriba de las nubes.',
      action: 'suave'
    },
    {
      title: 'Horizonte dorado y líneas de madera',
      instruction:
        'Trazá la línea suave del horizonte bien alta arriba del tercio superior y unas líneas radiales discretas sobre la terraza para ubicar los tablones del piso.',
      tip: 'Dejar tanto cielo y nubes arriba multiplica la sensación de altura y libertad.',
      action: 'suave'
    },
    {
      title: 'Pilares de piedra y poste del farol',
      instruction:
        'En el borde izquierdo encajá el bloque del muro de piedra, abajo al centro el pilar delantero derecho y detrás del banco la columna alta del farolito.',
      tip: 'Alternar madera curva con pilares de piedra le da un aire sólido y medieval de montaña.',
      action: 'suave'
    },
    {
      title: 'Caja del banco y macetas floridas',
      instruction:
        'Sobre la parte izquierda de la terraza trazá el bloque inclinado del banco de madera y tres óvalos chicos en la base para las macetas de flores.',
      tip: 'Ubicar el banco a la izquierda deja el derecho despejado para que luzca el telescopio.',
      action: 'suave'
    },
    {
      title: 'Eje del telescopio y su trípode',
      instruction:
        'A la derecha del mirador dibujá tres patitas abiertas en pirámide para el trípode y un cilindro diagonal apuntando arriba hacia el horizonte.',
      tip: 'Inclinar el tubo del telescopio hacia arriba guía la mirada hacia el amanecer y los pájaros.',
      action: 'suave'
    },
    {
      title: 'Picos de montañas y curvas de nubes',
      instruction:
        'Cerrá la base celeste marcando los triángulos suaves de las montañas lejanas a izquierda y derecha y ondas amplias para el mar de nubes por debajo.',
      tip: '¡Espectacular altura, Oli! Ya tenés el mirador listo para bocetar en grafito.',
      action: 'suave'
    },
    {
      title: 'Banco de madera con listones curvos',
      instruction:
        'Con lápiz grafito bocetá el banco acogedor con su respaldo curvo de listones verticales, apoyabrazos suaves y patas firmes apoyadas en la terraza.',
      tip: 'Asegurate de que las patitas sigan la misma inclinación que las tablas del piso.',
      action: 'normal'
    },
    {
      title: 'Telescopio de latón con trípode',
      instruction:
        'Sobre las guías derechas dibujá el telescopio clásico con sus anillos metálicos, el tubito buscador chico arriba y las tres patas de madera unidas por un soporte triangular.',
      tip: 'Alternar secciones apenas más anchas en el tubo le da pinta auténtica de explorador.',
      action: 'normal'
    },
    {
      title: 'Macetas con flores y poste del farol',
      instruction:
        'Dibujá la maceta grandota llena de flores junto a la piedra izquierda, las dos macetitas detrás del banco y el farol vintage colgando de la escuadra de madera.',
      tip: 'Enroscá una enredadera finita con hojitas y florcitas alrededor del poste del farol.',
      action: 'normal'
    },
    {
      title: 'Pilares de piedra y baranda semicircular',
      instruction:
        'Definí los sillares de piedra en los dos pilares, las molduras curvas del pasamanos de madera y el borde delantero más cercano al espectador.',
      tip: 'Hacé el pasamanos más grueso en el giro cercano abajo a la derecha para resaltar la perspectiva.',
      action: 'normal'
    },
    {
      title: 'Balaustres torneados y enredaderas',
      instruction:
        'Llená todo el arco de la baranda con palitos torneados parejos más gorditos en el medio y sumá ramitas con pequeñas flores rosadas abrazando la madera.',
      tip: 'Los balaustres más lejanos al centro se ven más delgados y juntos que los de adelante.',
      action: 'normal'
    },
    {
      title: 'Tablones radiales de la terraza',
      instruction:
        'Completá el deck dibujando las tablitas de madera con juntas cortas y vetas suaves siguiendo el semicírculo del balcón.',
      tip: 'Mantener suaves las líneas de la madera hace que banco y telescopio destaquen nítidos.',
      action: 'normal'
    },
    {
      title: 'Mar de nubes en primer plano',
      instruction:
        'Justo por debajo y alrededor de la baranda bocetá grandes bancos de nubes esponjosas superpuestas con bordes bien redondos tipo algodón.',
      tip: 'Las nubes más cercanas son más grandes y mullidas que las del medio.',
      action: 'normal'
    },
    {
      title: 'Picos montañosos entre la niebla',
      instruction:
        'Sobre el mar de nubes dibujá los picos suaves de las montañas que asoman en el flanco izquierdo, unos cerros bajitos atrás y la cumbre derecha.',
      tip: 'Marcá una sola cresta principal por montaña para dividir fácilmente la cara iluminada y la sombreada.',
      action: 'normal'
    },
    {
      title: 'Nubes altas del amanecer y horizonte',
      instruction:
        'Completá el horizonte lejano lleno de capas planas de nubes chiquitas y sumá nubes más altas y suaves abriéndose a ambos lados del cielo.',
      tip: 'Dejá el centro del cielo despejado para que el brillo del sol naciente sea protagonista.',
      action: 'normal'
    },
    {
      title: 'Aves lejanas en vuelo',
      instruction:
        'Terminá el boceto dibujando dos siluetas pequeñitas de pájaros planeando en la esquina superior derecha del cielo.',
      tip: 'Dos trazos finitos alcanzan para contar lo inmenso que es ese cielo.',
      action: 'normal'
    },
    {
      title: 'Tinta en banco y macetas floridas',
      instruction:
        'Con microfibra negra repasá firme los listones del banco de madera, las tres macetas terracota y sus flores delicadas.',
      tip: 'Cuidá los espacios chiquitos entre listones para que se vea la madera detrás.',
      action: 'firme'
    },
    {
      title: 'Tinta en telescopio y trípode',
      instruction:
        'Entintá con pulso seguro los tubos y anillos del telescopio, la horquilla de apoyo y las tres patas cruzadas del trípode.',
      tip: 'Un trazo limpio en el telescopio hace que brille precioso cuando apliques el dorado.',
      action: 'firme'
    },
    {
      title: 'Tinta en farol y enredaderas',
      instruction:
        'Repasá la columna del farolito, el brazo superior, el vidrio hexagonal del farol y las enredaderas con hojitas y flores.',
      tip: 'No remarques negro en el centro encendido de la lámpara.',
      action: 'firme'
    },
    {
      title: 'Tinta en pilares y baranda curva',
      instruction:
        'Entintá las piedras de ambos pilares, el pasamanos curvo de arriba y abajo y todos los balaustres torneados a lo largo de la herradura.',
      tip: 'Girar la hoja te ayuda a sacar las curvas largas de la baranda en un solo trazo.',
      action: 'firme'
    },
    {
      title: 'Tinta suave en tablones del piso',
      instruction:
        'Repasá muy delicado las líneas de separación de las tablas del piso y alguna grieta sutil en las piedras.',
      tip: 'No oscurezcas las tablas así se lucen las sombras largas del amanecer.',
      action: 'firme'
    },
    {
      title: 'Tinta sutil en montañas lejanas',
      instruction:
        'Sugerí con línea finísima y liviana los perfiles de los picos montañosos que asoman sobre el mar blanco.',
      tip: 'Alivianar la presión atrás crea sensación inmediata de kilómetros de distancia.',
      action: 'firme'
    },
    {
      title: 'Tinta mínima en nubes y aves',
      instruction:
        'Terminá el entintado apenas tocando el borde de algunas nubes cercanas y definiendo las dos avecitas en vuelo arriba a la derecha.',
      tip: 'Dejar el resto del cielo sin contorno negro hace el amanecer súper vaporoso.',
      action: 'firme'
    },
    {
      title: 'Goma limpia en el mirador',
      instruction:
        'Una vez seca la tinta, pasá la goma blanca por completo para borrar las guías celestes y las líneas auxiliares.',
      tip: '¡Impecable, Oli! Tu balcón sobre las nubes está listo para encenderse con colores pastel.',
      action: 'goma'
    },
    {
      title: 'Cielo del amanecer y destello central',
      instruction:
        'Pintá el cielo pasando de azul lavanda pastel arriba a rosa suave y amarillo crema radiante en el horizonte central, dejando intactas las estrellitas chiquitas.',
      tip: 'Mantené bien luminoso el medio del horizonte para imitar el sol por salir.',
      action: 'color'
    },
    {
      title: 'Montañas bañadas en luz rosada',
      instruction:
        'Coloreá la cara iluminada de cada montaña en crema durazno y su lado en sombra en gris lila pastel.',
      tip: 'Ese dúo frío y cálido en cada pico es el secreto de los paisajes anime.',
      action: 'color'
    },
    {
      title: 'Mar de nubes esponjoso',
      instruction:
        'Pintá las nubes del valle y el horizonte en blanco crema arriba con sombritas suaves lavanda y gris perla en las panzas inferiores.',
      tip: 'Sumar un toque más rosado cerca del centro refleja el amanecer sobre el mar de algodón.',
      action: 'color'
    },
    {
      title: 'Baranda, banco y piso de madera',
      instruction:
        'Coloreá la baranda, el banco y las tablas del balcón en madera miel cálida y los dos pilares de piedra en gris crema suave.',
      tip: 'Pintá franjas diagonales de sombra azulada suave proyectadas por los balaustres sobre el piso.',
      action: 'color'
    },
    {
      title: 'Telescopio dorado y farol encendido',
      instruction:
        'Pintá el telescopio en latón dorado con un brillito claro longitudinal, el trípode en madera tostada y el interior del farol en amarillo ámbar radiante.',
      tip: 'El oro del telescopio y el farol encendido hacen resaltar toda la terraza.',
      action: 'color'
    },
    {
      title: 'Flores de las macetas y toque final',
      instruction:
        'Terminá pintando las macetas terracota, las florecitas rosadas, lilas y amarillas con sus hojitas verdes, y suavizá el brillo mágico del amanecer.',
      tip: '¡Qué vista para soñar en grande, Oli! Completaste toda la colección Escenas Anime.',
      action: 'color'
    }
  ],
  strokes: []
};
