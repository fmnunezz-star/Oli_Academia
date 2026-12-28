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

/** Sección 10: Escenas y Fondos Anime — Lección A10a (promovida desde A10-1 · 30 micro-pasos) */
export const A10A_LESSON: DrawingLesson = {
  id: 'anime-picnic-cerezos-anime',
  code: 'A10a',
  levelId: 'nivel-anime-escenas',
  order: 70,
  title: 'Picnic bajo los Cerezos',
  subtitle: 'Manta a cuadros con canasta de mimbre, tetera, torta de frutillas y margaritas bajo cerezos en flor',
  emoji: '🌸',
  category: 'anime-escenas',
  difficulty: 'Avanzado',
  durationMinutes: 28,
  materials: ANIME_MATERIALS,
  ...animeSteps('picnic-cerezos-anime'),
  steps: [
    {
      title: 'Horizonte y líneas de las colinas',
      instruction:
        'Con lápiz celeste suave trazá el horizonte bajo en la mitad superior y dos curvas suaves para las colinas verdes del fondo.',
      tip: 'Ubicar el horizonte a un tercio y medio desde arriba deja muchísimo espacio para lucir la manta de picnic.',
      action: 'suave'
    },
    {
      title: 'Rombo en perspectiva de la manta',
      instruction:
        'En el centro inferior dibujá un rombo ancho inclinado para encajar la manta de cuadros apoyada sobre el pasto.',
      tip: 'Hacé el vértice delantero más abajo que los costados para que la tela parezca acostada de verdad en perspectiva.',
      action: 'suave'
    },
    {
      title: 'Caja de la canasta y arco del asa',
      instruction:
        'Sobre el lado izquierdo de la manta trazá un cajón rectangular leve en ángulo para la canasta de mimbre y un arco alto encima para el asa.',
      tip: 'Inclinar apenitas las tapas hacia el centro ayuda a darle volumen tridimensional a la canasta.',
      action: 'suave'
    },
    {
      title: 'Óvalos de la tetera, el plato y el ramo',
      instruction:
        'Al frente ubicá un círculo para la tetera, dos óvalos chiquitos para las tazas, un óvalo grande al centro para el plato y otro inclinado a la derecha para el ramo.',
      tip: 'Agrupar los elementos formando un triángulo visual hace que toda la merienda se vea equilibrada.',
      action: 'suave'
    },
    {
      title: 'Troncos guía de los cerezos laterales',
      instruction:
        'Subí el tronco grueso del cerezo principal a la izquierda, un segundo tronco más fino detrás y los dos troncos del lado derecho.',
      tip: 'Dejá que el tronco izquierdo sea más ancho que los demás para crear sensación inmediata de cercanía.',
      action: 'suave'
    },
    {
      title: 'Arcos guía de las copas en flor',
      instruction:
        'Cerrá la base celeste marcando grandes nubes curvas en ambas esquinas superiores para encajar las copas llenas de flores de cerezo y un cielo abierto en el medio.',
      tip: '¡Genial, Oli! Ya tenés el escenario completo en celeste listo para empezar el boceto a lápiz.',
      action: 'suave'
    },
    {
      title: 'Canasta de mimbre con manija y moño',
      instruction:
        'Con lápiz grafito bocetá la canasta de picnic con sus líneas tejidas de mimbre, la tela crema asomando por debajo de la tapa, la manija curva gruesa y el moño atado al frente.',
      tip: 'Curvá las rayitas del trenzado acompañando los bordes para que parezca canasta real.',
      action: 'normal'
    },
    {
      title: 'Tetera pastel y dos tacitas',
      instruction:
        'Delante de la canasta dibujá la tetera redonda con su pico curvo, tapa con perilla y asa, junto a las dos tacitas de té apoyadas sobre la manta.',
      tip: 'Dejá que la tetera tape apenas una esquina inferior de la canasta para dar profundidad.',
      action: 'normal'
    },
    {
      title: 'Plato con sándwiches y torta de frutillas',
      instruction:
        'Sobre el plato ovalado bocetá dos sándwiches triangulares a la izquierda y dos porciones de torta crema con frutillas enteras y rodajas en el relleno.',
      tip: 'Trazá primero los bordes rectos de los sándwiches y después redondeá las frutillas arriba.',
      action: 'normal'
    },
    {
      title: 'Ramo de margaritas y bordes de la manta',
      instruction:
        'A la derecha dibujá el ramo de margaritas blancas con sus tallos verdes cruzados y repasá los cuatro pliegues suaves de la manta junto a algunos pétalos caídos.',
      tip: 'Dejá que unas margaritas miren al frente y otras de costado para que el ramo se sienta vivo.',
      action: 'normal'
    },
    {
      title: 'Cuadrícula suave y flores del primer plano',
      instruction:
        'Marcá muy livianas las franjas en perspectiva de la manta y bocetá briznas de pasto, margaritas y florcitas rosadas bordeando todo el primer plano inferior.',
      tip: 'Las líneas de los cuadros siempre fugan hacia el fondo, nunca quedan totalmente horizontales.',
      action: 'normal'
    },
    {
      title: 'Tronco principal del cerezo izquierdo',
      instruction:
        'Dibujá el tronco robusto del cerezo a la izquierda con raíces firmes, corteza rugosa y ramas que se abren hacia el techo de la escena.',
      tip: 'Variar el grosor de cada rama al subir le da carácter natural al árbol.',
      action: 'normal'
    },
    {
      title: 'Copa florida izquierda y segundo árbol',
      instruction:
        'Llená las ramas superiores izquierdas de grupitos de flores de cinco pétalos y bocetá detrás el segundo cerezo con su copa más suave y pequeña.',
      tip: 'Agrupar flores en racimos grandes en vez de una por una hace el dibujo mucho más ágil.',
      action: 'normal'
    },
    {
      title: 'Cerezos del lado derecho',
      instruction:
        'Bocetá el tronco y la copa derecha enmarcando la esquina superior derecha, además del cerezo chiquito que se asoma a lo lejos en la colina.',
      tip: 'Hacé más chicas y simples las flores del árbol lejano para que no compitan con las del frente.',
      action: 'normal'
    },
    {
      title: 'Pradera, cerca de madera y pétalos en el aire',
      instruction:
        'Trazá las colinas onduladas del centro, dos tramitos de cerca de madera rústica en ambos costados y pétalos rosados flotando suave por el aire.',
      tip: 'Incliná cada pétalo suelto en una dirección distinta para sugerir una brisa primaveral.',
      action: 'normal'
    },
    {
      title: 'Montaña lejana y nubes suaves',
      instruction:
        'Completá el boceto con la silueta suave de la montaña en el centro y dos nubes esponjosas en el pedazo de cielo que dejan libre los cerezos.',
      tip: 'Usá trazos finitos y bien livianos en el horizonte para que el cielo quede súper aéreo.',
      action: 'normal'
    },
    {
      title: 'Tinta en canasta, tetera y tacitas',
      instruction:
        'Con microfibra negra repasá firme la canasta de mimbre con su asa y moño, la tetera con su pico curvo y las dos tacitas apoyadas al frente.',
      tip: 'Mantené las líneas del tejido interno un poquito más livianas que el contorno exterior.',
      action: 'firme'
    },
    {
      title: 'Tinta en merienda y ramo de margaritas',
      instruction:
        'Entintá el plato, los sándwiches triangulares, las porciones de torta con frutillas y todas las margaritas del ramo con sus tallos.',
      tip: 'Marcá firmes las frutillas y los centros de las flores para que la merienda resalte enseguida.',
      action: 'firme'
    },
    {
      title: 'Tinta en manta y flores del pasto',
      instruction:
        'Repasá los bordes ondulados de la manta de picnic, los pétalos caídos y las margaritas, florcitas y hojitas del pasto delantero.',
      tip: 'No entintes con negro los cuadros de la manta: mejor dejarlos para el color pastel suave.',
      action: 'firme'
    },
    {
      title: 'Tinta en el tronco y ramas izquierdas',
      instruction:
        'Pasá a negro firme el cerezo principal izquierdo, sus raíces apoyadas, las grietas de la corteza y las ramas que se abren arriba.',
      tip: 'Hacé líneas un poquito más finas en las vetas de la madera para que no se oscurezca de más.',
      action: 'firme'
    },
    {
      title: 'Tinta en flores de cerezo izquierdas',
      instruction:
        'Entintá los racimos de flores de cerezo que coronan el lado izquierdo dejando aire entre algunos ramilletes para que asome el cielo.',
      tip: 'No hace falta cerrar cada pétalo: sugerir los bordes exteriores mantiene el estilo anime delicado.',
      action: 'firme'
    },
    {
      title: 'Tinta en árboles derechos y cerca',
      instruction:
        'Repasá los troncos y racimos florales del lado derecho, el cerezo lejano de la colina y los palos chiquitos de la cerca de madera.',
      tip: 'Alivianá el trazo en las partes lejanas para reforzar la sensación de distancia.',
      action: 'firme'
    },
    {
      title: 'Tinta en colinas y pétalos flotando',
      instruction:
        'Terminá el entintado con las curvas suaves de la pradera, el contorno liviano de los pétalos suspendidos en el aire y un repaso sutil en las nubes.',
      tip: 'Dejá casi sin línea dura el cielo y las montañas lejanas para que después parezcan lejanísimos.',
      action: 'firme'
    },
    {
      title: 'Goma limpia sobre todo el paisaje',
      instruction:
        'Esperá a que seque bien la tinta y pasá la goma blanca por toda la hoja para borrar las guías celestes y el grafito sobrante.',
      tip: '¡Qué nitidez, Oli! Ahora tu escena de picnic quedó limpísima para empezar a pintar.',
      action: 'goma'
    },
    {
      title: 'Cielo celeste, nubes y montañas',
      instruction:
        'Pintá el cielo en celeste pastel suave dejando las nubes en blanco crema cálido, y sumá un tono azul verdoso muy liviano en la montaña lejana.',
      tip: 'Degradá el cielo apenas más claro cerca de las colinas para transmitir luz de mediodía.',
      action: 'color'
    },
    {
      title: 'Pradera verde clara y colinas',
      instruction:
        'Coloreá las colinas y el pasto en verde lima pastel más luminoso atrás y un verde oliva suave cerca de los troncos y bordes.',
      tip: 'Dejar zonas doradas claras en la loma del fondo crea un solcito primaveral hermoso.',
      action: 'color'
    },
    {
      title: 'Copas rosadas de cerezo y troncos',
      instruction:
        'Pintá todos los racimos de flores de cerezo en rosa pastel con sombras lavanda suave abajo, y rellená los troncos en marrón grisáceo cálido.',
      tip: 'Dejá los pétalos que miran hacia el cielo casi blancos para que las copas brillen.',
      action: 'color'
    },
    {
      title: 'Manta a cuadros durazno y crema',
      instruction:
        'Pintá las franjas entrecruzadas de la manta en durazno pastel y crema suave, sumando sombritas tibias debajo de la canasta, el plato y el ramo.',
      tip: 'Usá trazos largos siguiendo la perspectiva de la tela para que la manta se vea plana y real.',
      action: 'color'
    },
    {
      title: 'Canasta, tetera y merienda dulce',
      instruction:
        'Coloreá la canasta en miel dorado, la tetera y tacitas en beige rosado, los sándwiches con lechuga verde, la torta crema con frutillas rojo brillante y las margaritas blancas con centro amarillo.',
      tip: 'Esos puntitos rojos de las frutillas son el acento cálido que roba todas las miradas.',
      action: 'color'
    },
    {
      title: 'Flores del pasto, brillos y cierre',
      instruction:
        'Terminá pintando las florcitas y margaritas del primer plano, los pétalos rosados flotando y las sombras suaves bajo la canasta y los árboles.',
      tip: '¡Un picnic de película anime, Oli! Parece un cuadro listo para colgar en tu pieza.',
      action: 'color'
    }
  ],
  strokes: []
};
